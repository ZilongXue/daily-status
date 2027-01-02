// v37 动态合批（"刚体蒙皮"）：把一组会动的小零件（角色的头/身体/眼睛/描边、床、树、出货箱……）
// 按"渲染状态"合成几个大网格，每个零件的世界矩阵、颜色、发光、显隐每帧写进一张浮点贴图，
// 顶点着色器按零件编号取矩阵——动画、换色、眨眼、显隐都照旧，但几百次 draw call 变成几十次。
//
// 和 batch3d（静态合批）的区别：这里的零件可以动、可以变色、可以隐藏；只要求：
//   - 普通 Mesh（不是 Instanced / Skinned / 变形动画），单一材质，几何体顶点不在运行时改
//   - 材质是 MeshToon / MeshBasic（不透明；透明的只在同一个材质对象内合，比如 xray 轮廓）
//   - 没有自定义 shader（outlined() 的描边例外：合并时把"沿法线外推"烤进顶点）
// 原零件不删：移到图层 5（相机和影子都不画它），点击检测照常能点到（raycaster 要 enable(5)），
// 代码里改它的位置 / 颜色 / visible 都会每帧同步到合并网格上。
// 结构变了（加减子物体、换材质、换几何体、改渲染状态）→ 下一帧重建这一组；一组 10 秒内重建太多次就放弃合并它。
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { paint, SURF_OBC } from "./look3d.js?v=94";

export const RIGID_LAYER = 5;
const DEBUG = /[?&]perf/.test(location.search) ? (window.__rigidLog = []) : null;
const lbl = (r) => { const k = []; for (let p = r; p && k.length < 3; p = p.parent) { const n = p.name || (p.userData && (p.userData.what || p.userData.kind || p.userData.id)) || p.type; k.push(n); } return k.join('<'); };
const TEXW = 8; // 每个零件一行：0-3 矩阵列，4-6 法线矩阵列（.w = 颜色 rgb），7 = 发光 rgb
const BAD_MAPS = ["alphaMap", "aoMap", "displacementMap", "emissiveMap", "envMap", "lightMap", "normalMap", "specularMap"];
const DEFAULT_OBC = THREE.Material.prototype.onBeforeCompile;
const ZERO16 = new Float32Array(16);

// ---------------------------------------------------------------- shader 补丁
const VERT_HEAD = "attribute float rigidId;\nuniform highp sampler2D rigidTex;\nvarying vec3 vRigidCol;\nvarying vec3 vRigidEm;\n";
const VERT_MAIN = `void main() {
  int rId = int(rigidId + 0.5);
  mat4 rM = mat4(texelFetch(rigidTex, ivec2(0, rId), 0), texelFetch(rigidTex, ivec2(1, rId), 0), texelFetch(rigidTex, ivec2(2, rId), 0), texelFetch(rigidTex, ivec2(3, rId), 0));
  vec4 rN0 = texelFetch(rigidTex, ivec2(4, rId), 0), rN1 = texelFetch(rigidTex, ivec2(5, rId), 0), rN2 = texelFetch(rigidTex, ivec2(6, rId), 0);
  vRigidCol = vec3(rN0.w, rN1.w, rN2.w);
  vRigidEm = texelFetch(rigidTex, ivec2(7, rId), 0).rgb;
`;
function patch(sh, tex, lit) {
  sh.uniforms.rigidTex = tex;
  let v = VERT_HEAD + sh.vertexShader.replace("void main() {", VERT_MAIN)
    .replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed = (rM * vec4(transformed, 1.0)).xyz;");
  if (lit) v = v.replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nobjectNormal = mat3(rN0.xyz, rN1.xyz, rN2.xyz) * objectNormal;");
  sh.vertexShader = v;
  if (sh.fragmentShader.includes("#include <color_fragment>")) {
    sh.fragmentShader = "varying vec3 vRigidCol;\nvarying vec3 vRigidEm;\n" + sh.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb *= vRigidCol;")
      .replace("vec3 totalEmissiveRadiance = emissive;", "vec3 totalEmissiveRadiance = emissive + vRigidEm;");
  }
}

// ---------------------------------------------------------------- 哪些零件能合
const isOutline = (m) => m && m.userData && m.userData.outline != null;
function okMaterial(m) {
  if (!m || Array.isArray(m) || !m.visible) return false;
  if (!(m.isMeshToonMaterial || m.isMeshBasicMaterial)) return false;
  if (m.onBeforeCompile !== DEFAULT_OBC && m.onBeforeCompile !== SURF_OBC && !isOutline(m) && !m.userData.rim) return false; // 角色的轮廓光（只改片元）可以叠
  if (m.wireframe || m.alphaTest > 0 || m.clippingPlanes) return false;
  for (const k of BAD_MAPS) if (m[k]) return false;
  if (m.isMeshBasicMaterial && m.map && isOutline(m)) return false;
  return true;
}
function okMesh(o) {
  if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.userData.rigidMerged || o.userData.batched || o.userData.noRigid) return false;
  if (o.layers.mask !== 1 && o.layers.mask !== 1 << RIGID_LAYER) return false;
  if (o.morphTargetInfluences && o.morphTargetInfluences.length) return false;
  const g = o.geometry;
  if (!g || !g.attributes.position || g.morphAttributes.position) return false;
  if (g.attributes.position.usage === THREE.DynamicDrawUsage) return false;
  if (g.drawRange.start !== 0 || (g.drawRange.count !== Infinity && g.drawRange.count < (g.index ? g.index.count : g.attributes.position.count))) return false;
  if (o.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender) return false;
  return okMaterial(o.material);
}
// 决定能不能和别人合在同一次 draw call 里的全部状态（颜色 / 发光 / 显隐不在里面，它们走贴图）
const STATE = ["vertexColors", "side", "transparent", "depthTest", "depthWrite", "depthFunc", "blending", "stencilWrite", "stencilRef", "stencilFunc",
  "stencilFuncMask", "stencilWriteMask", "stencilZPass", "stencilFail", "stencilZFail", "colorWrite", "fog", "flatShading", "toneMapped",
  "polygonOffset", "polygonOffsetFactor", "polygonOffsetUnits", "premultipliedAlpha", "dithering"];
function keyOf(o) {
  const m = o.material, parts = [m.type, m.map ? m.map.uuid : "-", m.gradientMap ? m.gradientMap.uuid : "-", isOutline(m) ? "ol" : "",
    m.onBeforeCompile === SURF_OBC ? "surf" : "", m.transparent ? m.uuid : "", o.castShadow, o.receiveShadow, o.renderOrder];
  for (const k of STATE) parts.push(m[k]);
  return parts.join("|");
}

// ---------------------------------------------------------------- 管理器
export function createRigid(scene, { enabled = true, renderer = null, camera = null } = {}) {
  // v39：合批材质是新的着色器变体。以前第一次合批时在渲染里同步编译（手机上每个几百毫秒，开局卡好几秒）；
  // 现在先放在不画的图层 6 上 compileAsync（手机支持并行编译，不卡主线程），编好了再把原零件换下来。
  // 每次重建都走一遍 compileAsync：程序已经编好时它下一拍就返回（three 按参数查缓存，比自己猜变体可靠——
  // receiveShadow、贴图、顶点色、双面……任何一个不同都是新程序）。
  const groups = new Map(); // root → rec
  const frozen = new WeakSet();
  let building = false, scanAt = 0, tickN = 0;
  const stats = { roots: 0, parts: 0, draws: 0, rebuilds: 0 };

  // 加 / 减子物体 → 所在的组标脏（合并网格自己加进去时不算）
  const P = THREE.Object3D.prototype;
  for (const fn of ["add", "remove", "attach"]) {
    const orig = P[fn];
    P[fn] = function (...a) {
      const r = orig.apply(this, a);
      if (!building) for (let p = this; p; p = p.parent) { const rec = p.userData && p.userData.__rigid; if (rec) { rec.dirty = true; break; } }
      return r;
    };
  }

  // 一组：root 底下（不含已经是别的组的子树）能合的零件
  function partsOf(root) {
    const out = [];
    (function walk(o) {
      for (const c of o.children) {
        if (c.userData.__rigid && c !== root) continue;
        if (c.userData.rigidMerged) continue;
        if (okMesh(c)) out.push(c);
        walk(c);
      }
    })(root);
    return out;
  }
  const countOk = (o) => { let n = 0; o.traverse((c) => { if (okMesh(c)) n++; }); return n; };

  // 选组：从场景往下，子树里能合的零件太多（> 160）就再往下拆；>= 3 个才值得合
  function pickRoots(node, out) {
    for (const c of node.children) {
      if (!c.visible && !c.userData.__rigid) continue;
      if (c.userData.batched || c.userData.rigidMerged || c.isCamera || c.isLight) continue;
      const n = countOk(c);
      if (n < 3) continue;
      if (n > 160 && c.children.length > 1) pickRoots(c, out);
      else out.push(c);
    }
    return out;
  }

  function release(rec) {
    building = true;
    for (const m of rec.meshes) {
      m.removeFromParent();
      m.geometry.dispose();
      // A temporary batch can leave the scene during parallel compilation.
      // r170 still polls material.currentProgram until compileAsync resolves.
      if (rec.warmup) rec.warmup.then(() => m.material.dispose());
      else m.material.dispose();
      if (m.customDepthMaterial) m.customDepthMaterial.dispose();
    }
    building = false;
    for (const p of rec.parts) if (p.o.layers.mask === 1 << RIGID_LAYER) p.o.layers.mask = 1;
    if (rec.tex.value) rec.tex.value.dispose();
    rec.meshes = []; rec.parts = []; rec.gen = (rec.gen || 0) + 1; rec.pending = false;
  }

  function build(root) {
    let rec = root.userData.__rigid;
    if (rec) release(rec);
    else { rec = { root, meshes: [], parts: [], tex: { value: null }, hist: [] }; root.userData.__rigid = rec; }
    rec.dirty = false;
    root.updateMatrixWorld(true);
    const list = partsOf(root);
    rec.all = new Set(list);
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
    const rel = new THREE.Matrix4();
    const byKey = new Map();
    list.forEach((o, i) => {
      const k = keyOf(o);
      if (!byKey.has(k)) byKey.set(k, []);
      byKey.get(k).push(i);
    });
    // 只有一个零件的组合了也省不了 draw call：放回原样
    const keep = new Set();
    for (const [k, idx] of byKey) if (idx.length < 2) { byKey.delete(k); } else idx.forEach((i) => keep.add(i));
    const used = list.filter((_, i) => keep.has(i));
    const remap = new Map(used.map((o, j) => [o, j]));
    const n = Math.max(1, used.length);
    const data = new Float32Array(TEXW * 4 * n);
    const tex = new THREE.DataTexture(data, TEXW, n, THREE.RGBAFormat, THREE.FloatType);
    tex.minFilter = tex.magFilter = THREE.NearestFilter;
    tex.needsUpdate = true;
    rec.tex.value = tex;

    building = true;
    for (const [, idx] of byKey) {
      const geos = [];
      const rep = list[idx[0]];
      for (const i of idx) {
        const o = list[i];
        rel.multiplyMatrices(inv, o.matrixWorld);
        geos.push(prep(o, remap.get(o), !!(rep.material.map || rep.material.bumpMap), rep.material.isMeshToonMaterial, rel.determinant() < 0, rep.material.vertexColors));
      }
      const g = mergeGeometries(geos, false);
      geos.forEach((x) => x.dispose());
      if (!g) continue;
      const mat = rep.material.clone();
      if (mat.color) mat.color.set(0xffffff);
      if (mat.emissive) { mat.emissive.set(0x000000); mat.emissiveIntensity = 1; }
      const lit = !mat.isMeshBasicMaterial;
      const rm = rep.material;
      if (rm.onBeforeCompile === SURF_OBC) { // v71 材质细节：先套细节补丁，再套合批的
        mat.onBeforeCompile = (sh) => { SURF_OBC(sh); patch(sh, rec.tex, lit); };
        mat.customProgramCacheKey = () => "rigid-surf" + (lit ? 1 : 0);
      } else if (rm.userData.rim && !isOutline(rm)) { // 先套原来的轮廓光补丁（只改片元），再套合批的
        mat.onBeforeCompile = (sh, r) => { rm.onBeforeCompile.call(mat, sh, r); patch(sh, rec.tex, lit); };
        mat.customProgramCacheKey = () => "rigid-rim" + (lit ? 1 : 0);
      } else {
        mat.onBeforeCompile = (sh) => patch(sh, rec.tex, lit);
        mat.customProgramCacheKey = () => "rigid" + (lit ? 1 : 0);
      }
      const mesh = new THREE.Mesh(g, mat);
      mesh.userData.rigidMerged = true;
      mesh.userData.rep = rep;
      mesh.matrixAutoUpdate = false;
      mesh.castShadow = rep.castShadow; mesh.receiveShadow = rep.receiveShadow; mesh.renderOrder = rep.renderOrder;
      mesh.raycast = () => {};
      if (mesh.castShadow) {
        const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
        dm.onBeforeCompile = (sh) => patch(sh, rec.tex, false);
        dm.customProgramCacheKey = () => "rigid-depth";
        mesh.customDepthMaterial = dm;
      }
      const sync = (renderer) => update(rec, mesh, renderer.info.render.frame);
      mesh.onBeforeRender = sync;
      mesh.onBeforeShadow = sync;
      root.add(mesh);
      rec.meshes.push(mesh);
    }
    building = false;
    rec.gen = (rec.gen || 0) + 1;
    rec.pending = false;
    const cold = rec.meshes;
    if (cold.length && renderer && camera && renderer.compileAsync) {
      const gen = rec.gen;
      rec.pending = true;
      for (const m of rec.meshes) m.layers.set(6);
      rec.warmup = Promise.all(cold.map((m) => renderer.compileAsync(m, camera, scene).catch(() => {})));
      rec.warmup.then(() => {
        if (rec.gen !== gen || root.userData.__rigid !== rec) return;
        rec.pending = false;
        rec.warmup = null;
        for (const m of rec.meshes) m.layers.set(0);
        activate(rec, used, inv, rel);
      });
      stats.rebuilds++;
      return;
    }
    activate(rec, used, inv, rel);
    stats.rebuilds++;
  }
  function activate(rec, used, inv, rel) {
    rec.parts = used.map((o) => ({ o, sph: o.geometry.boundingSphere || (o.geometry.computeBoundingSphere(), o.geometry.boundingSphere), mat: o.material, geo: o.geometry, key: keyOf(o), neg: rel.multiplyMatrices(inv, o.matrixWorld).determinant() < 0, state: snap(o) }));
    for (const p of rec.parts) p.o.layers.mask = 1 << RIGID_LAYER;
    rec.frame = -1;
    rec.sphere = new THREE.Sphere();
    for (const m of rec.meshes) m.geometry.boundingSphere = rec.sphere;
    bounds(rec, inv);
  }

  const snap = (o) => { const m = o.material; return [m, o.geometry, o.castShadow, o.receiveShadow, o.renderOrder, m.map, m.transparent, m.side, m.visible === undefined ? true : 1, m.stencilWrite, m.stencilFunc, m.depthFunc, m.depthWrite, m.fog, m.flatShading, m.blending, m.onBeforeCompile, m.bumpMap]; };
  function changed(p) {
    const o = p.o, m = o.material, s = p.state;
    return s[0] !== m || s[1] !== o.geometry || s[2] !== o.castShadow || s[3] !== o.receiveShadow || s[4] !== o.renderOrder || s[5] !== m.map
      || s[6] !== m.transparent || s[7] !== m.side || s[9] !== m.stencilWrite || s[10] !== m.stencilFunc || s[11] !== m.depthFunc
      || s[12] !== m.depthWrite || s[13] !== m.fog || s[14] !== m.flatShading || s[15] !== m.blending || s[16] !== m.onBeforeCompile || s[17] !== m.bumpMap || o.layers.mask !== 1 << RIGID_LAYER;
  }

  // 每帧（影子或正式渲染之前，矩阵已经是这一帧的）把零件状态写进贴图
  const inv = new THREE.Matrix4(), rel = new THREE.Matrix4(), nm = new THREE.Matrix3();
  function update(rec, mesh, frame) {
    if (rec.root.userData.__rigid !== rec) return;
    if (rec.frame === frame) { syncOpacity(mesh); return; }
    rec.frame = frame;
    const root = rec.root, data = rec.tex.value.image.data;
    inv.copy(root.matrixWorld).invert();
    for (let i = 0; i < rec.parts.length; i++) {
      const p = rec.parts[i], o = p.o, m = o.material, b = i * TEXW * 4;
      if (changed(p)) rec.dirty = true;
      let shown = m.visible;
      for (let q = o; shown && q && q !== root; q = q.parent) if (!q.visible) shown = false;
      if (!shown || !p.o.parent) { data.set(ZERO16, b); continue; }
      rel.multiplyMatrices(inv, o.matrixWorld);
      const e = rel.elements;
      if ((rel.determinant() < 0) !== p.neg) rec.dirty = true;
      for (let k = 0; k < 16; k++) data[b + k] = e[k];
      nm.getNormalMatrix(rel);
      const n = nm.elements, c = m.color;
      data[b + 16] = n[0]; data[b + 17] = n[1]; data[b + 18] = n[2]; data[b + 19] = c.r;
      data[b + 20] = n[3]; data[b + 21] = n[4]; data[b + 22] = n[5]; data[b + 23] = c.g;
      data[b + 24] = n[6]; data[b + 25] = n[7]; data[b + 26] = n[8]; data[b + 27] = c.b;
      if (m.emissive) { const k = m.emissiveIntensity; data[b + 28] = m.emissive.r * k; data[b + 29] = m.emissive.g * k; data[b + 30] = m.emissive.b * k; }
      else { data[b + 28] = data[b + 29] = data[b + 30] = 0; }
    }
    rec.tex.value.needsUpdate = true;
    bounds(rec, inv); // 下一帧视锥剔除用（晚一帧 + 留余量）
    rec.bt = tickN;
    syncOpacity(mesh);
  }
  // 整组的包围球（root 坐标）：每个看得见的零件的包围球按它现在的矩阵放好，取并集
  const box = new THREE.Box3(), c3 = new THREE.Vector3(), rel2 = new THREE.Matrix4();
  function bounds(rec, inv) {
    box.makeEmpty();
    for (const p of rec.parts) {
      const o = p.o;
      if (!o.parent || !o.material.visible) continue;
      let shown = true;
      for (let q = o; shown && q && q !== rec.root; q = q.parent) if (!q.visible) shown = false;
      if (!shown) continue;
      rel2.multiplyMatrices(inv, o.matrixWorld);
      c3.copy(p.sph.center).applyMatrix4(rel2);
      const r = p.sph.radius * rel2.getMaxScaleOnAxis() + 0.05;
      box.expandByPoint(c3.set(c3.x - r, c3.y - r, c3.z - r)); box.expandByPoint(c3.set(c3.x + 2 * r, c3.y + 2 * r, c3.z + 2 * r));
    }
    if (box.isEmpty()) rec.sphere.set(c3.set(0, 0, 0), 0);
    else { box.getBoundingSphere(rec.sphere); rec.sphere.radius *= 1.1; }
  }
  function syncOpacity(mesh) { const r = mesh.userData.rep; if (r && mesh.material.transparent) mesh.material.opacity = r.material.opacity; }

  // 每帧在渲染前调：找新组（每 2 秒）、处理脏的组（每帧最多重建 2 组，避免一下卡太久）
  function tick(now) {
    if (!enabled) return;
    tickN++;
    // 上一帧整组被剔除了（没画就没更新包围球）：用上一帧的矩阵补算一次，免得走进画面时还被剔掉
    for (const rec of groups.values()) if (rec && rec.sphere && rec.bt !== tickN - 1 && rec.root.visible) { inv.copy(rec.root.matrixWorld).invert(); bounds(rec, inv); rec.bt = tickN - 1; }
    if (now > scanAt) {
      scanAt = now + 2000;
      for (const r of pickRoots(scene, [])) if (!groups.has(r) && !frozen.has(r)) groups.set(r, null);
      for (const [r, rec] of groups) if (!isIn(r)) { if (rec) { release(rec); delete r.userData.__rigid; } groups.delete(r); }
    }
    let budget = 2;
    for (const [r, rec] of groups) {
      if (budget <= 0) break;
      if (rec && (rec.pending || !rec.dirty)) continue;
      if (rec && !r.visible) continue; // 看不见的组等它出现再处理
      if (rec && same(rec, partsOf(r))) { rec.dirty = false; continue; } // 加减的是不相干的东西（粒子、名牌……）
      budget--;
      const hist = ((rec && rec.hist) || []).filter((t) => now - t < 10000);
      hist.push(now);
      if (hist.length > 6) { // 一直在变的东西：不合了，放回原样
        if (rec) { release(rec); delete r.userData.__rigid; }
        groups.delete(r); frozen.add(r);
        continue;
      }
      const bt0 = performance.now();
      const reason = DEBUG ? (rec ? why(rec, partsOf(r)) : 'new') : '';
      build(r);
      if (DEBUG) DEBUG.push([Math.round(now), lbl(r), reason, +(performance.now() - bt0).toFixed(1)]);
      r.userData.__rigid.hist = hist;
      groups.set(r, r.userData.__rigid);
    }
    let parts = 0, draws = 0, roots = 0;
    for (const rec of groups.values()) if (rec) { roots++; parts += rec.parts.length; draws += rec.meshes.length; }
    stats.roots = roots; stats.parts = parts; stats.draws = draws;
  }
  function same(rec, list) {
    if (list.length !== rec.all.size) return false;
    for (const o of list) if (!rec.all.has(o)) return false;
    for (const p of rec.parts) if (!p.o.parent || changed(p)) return false;
    return true;
  }
  function why(rec, list) {
    if (list.length !== rec.all.size) return 'count ' + rec.all.size + '->' + list.length;
    for (const o of list) if (!rec.all.has(o)) return 'newpart';
    for (const p of rec.parts) { if (!p.o.parent) return 'detached'; if (changed(p)) { const o = p.o, m = o.material, s = p.state; return 'changed ' + [s[0] !== m, s[1] !== o.geometry, s[2] !== o.castShadow, s[3] !== o.receiveShadow, s[4] !== o.renderOrder, s[5] !== m.map, s[6] !== m.transparent, s[7] !== m.side, 0, s[9] !== m.stencilWrite, s[10] !== m.stencilFunc, s[11] !== m.depthFunc, s[12] !== m.depthWrite, s[13] !== m.fog, s[14] !== m.flatShading, s[15] !== m.blending, o.layers.mask].map(Number).join(''); } }
    return '?';
  }
  function isIn(o) { for (let p = o; p; p = p.parent) if (p === scene) return true; return false; }

  return { tick, stats, get enabled() { return enabled; } };
}

// 一个零件的几何体：只留 position / normal（/ uv），顶点保持零件自己的坐标（矩阵每帧从贴图里取）；
// 这里只做：描边外推、镜像翻面、加零件编号
// 同一个几何体（同样的描边厚度 / 属性需求）只准备一次，重建时直接复用（角色重建从几毫秒降到不到 1 毫秒）
const prepCache = new WeakMap();
function prep(o, id, wantUv, wantNormal, neg, wantColor) {
  const outline = isOutline(o.material) ? o.material.userData.outline : 0;
  const ck = [outline, wantUv, wantNormal, neg, wantColor, o.geometry.attributes.position.version].join("|");
  let per = prepCache.get(o.geometry);
  if (!per) prepCache.set(o.geometry, (per = new Map()));
  let base = per.get(ck);
  if (!base) per.set(ck, (base = prepBase(o.geometry, outline, wantUv, wantNormal, neg, wantColor)));
  const g = new THREE.BufferGeometry();
  for (const k in base.attributes) g.setAttribute(k, base.attributes[k]);
  g.setIndex(base.index);
  g.setAttribute("rigidId", new THREE.BufferAttribute(new Float32Array(base.attributes.position.count).fill(id), 1));
  return g;
}
function prepBase(src, outline, wantUv, wantNormal, neg, wantColor) {
  const g = new THREE.BufferGeometry();
  let pos = src.attributes.position;
  if (outline) {
    const nrm = src.attributes.normal, arr = new Float32Array(pos.count * 3), v = new THREE.Vector3(), n = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      if (nrm) { n.fromBufferAttribute(nrm, i); if (n.lengthSq() > 0) v.addScaledVector(n.normalize(), outline); }
      arr[i * 3] = v.x; arr[i * 3 + 1] = v.y; arr[i * 3 + 2] = v.z;
    }
    pos = new THREE.BufferAttribute(arr, 3);
  } else pos = toF32(pos, 3);
  g.setAttribute("position", pos);
  if (wantNormal) {
    if (src.attributes.normal) g.setAttribute("normal", toF32(src.attributes.normal, 3));
    else { g.setIndex(indexOf(src)); g.computeVertexNormals(); }
  }
  if (wantUv) g.setAttribute("uv", src.attributes.uv ? toF32(src.attributes.uv, 2) : new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2));
  if (wantColor) paint?.copyUV(src, g);
  if (wantColor) { const c = src.attributes.color; g.setAttribute("color", c ? toF32(c, c.itemSize) : new THREE.BufferAttribute(new Float32Array(pos.count * 3).fill(1), 3)); g.setAttribute("surf", src.attributes.surf ? toF32(src.attributes.surf, 1) : new THREE.BufferAttribute(new Float32Array(pos.count), 1)); }
  g.setIndex(indexOf(src));
  // 镜像缩放（行列式 < 0）：正常渲染时 three 会反转正反面判断，合并后不会，所以把三角形顺序翻过来
  if (neg) flip(g);
  return g;
}
function toF32(attr, size) {
  if (attr.isInterleavedBufferAttribute || attr.normalized || !(attr.array instanceof Float32Array)) {
    const out = new Float32Array(attr.count * size);
    for (let i = 0; i < attr.count; i++) for (let k = 0; k < size; k++) out[i * size + k] = attr.getComponent(i, k);
    return new THREE.BufferAttribute(out, size);
  }
  return new THREE.BufferAttribute(attr.array.slice(0, attr.count * size), size);
}
function indexOf(src) {
  if (src.index) return new THREE.BufferAttribute(Uint32Array.from(src.index.array), 1);
  const n = src.attributes.position.count, idx = new Uint32Array(n);
  for (let i = 0; i < n; i++) idx[i] = i;
  return new THREE.BufferAttribute(idx, 1);
}
function flip(g) {
  const a = g.index.array;
  for (let i = 0; i + 2 < a.length; i += 3) { const t = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = t; }
}
