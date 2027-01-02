import { ACTOR, KITTEN_SCALE, TREE, LAMP_HEIGHT } from "./scale3d.js?v=99";
// 小窝的 3D 浮空小岛（Three.js r170）。加载失败或 WebGL 不可用时什么都不做，页面保留 2D 版。
// 和 app.js 的约定：app.js 把数据放在 window.NEST 并派发 "nest:update"；
// 这里点到东西时派发 "nest:tap" {what, x, y}，换小伙伴时派发 "nest:species" {kind}。
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { buildPet, SPECIES } from "./pet3d.js?v=99";
import { buildDino } from "./dino3d.js?v=99";
import { createDecor, encodePos } from "./decor3d.js?v=99";
import { createWorld, ISLAND_R, SEA_Y, DOCK } from "./world3d.js?v=99";
import { createFoliage, canopyCore, leafCols } from "./foliage3d.js?v=99";
import { setAmbient, ambientFx } from "./ambient.js?v=99";
import { MAP, POOL, BRIDGE, FARM, waterAt, bridgeRot, ISLE_K, V26 } from "./island3d.js?v=99";
const K = ISLE_K; // v26 扩岛：主岛上固定摆放的东西都乘它
import { buildNav } from "./navgrid.js?v=99";
import { createBatcher } from "./batch3d.js?v=99";
import { loadChars, tickChars, dropChar } from "./chars3d.js?v=99";
import { loadIsleModels, loadModels, ISLE_EXTRA } from "./models3d.js?v=99";
import { createRigid, RIGID_LAYER } from "./rigid3d.js?v=99";
import { glowSprite, season, HOME } from "./home3d.js?v=99";
import { CLASSIC, MOOD, paint, SKY, SKY_OLD, SUN_POS, softGradient, installTone, createLook, createBloom, loadSurf, surfMaterial, tagSurf, autoSurf, castAll } from "./look3d.js?v=99"; // v71 主岛新光影

const KINDS = { dino: "小恐龙", ...Object.fromEntries(Object.entries(SPECIES).map(([k, v]) => [k, v.name])) };

const params = new URLSearchParams(location.search);
const sceneEl = document.getElementById("scene");
const host = document.getElementById("scene3d");
if (params.has("flat") || !host) throw new Error("3D disabled");

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const PIXEL = 3; // 像素模式下，一个渲染像素 = 3 个 CSS 像素
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
let pixelMode = store.get("nest.pixel") === "px";

// 毛绒凹凸贴图（bumpMap）用屏幕导数算法线。有些安卓 GPU 上导数是 0，normalize(0) 得到 NaN，
// 整只角色就被画成全黑。换成安全版：算不出来就退回原来的法线（只是少了一点毛绒质感）。
{
  const src = THREE.ShaderChunk.bumpmap_pars_fragment;
  const a = src.indexOf("vec3 perturbNormalArb");
  const b = src.indexOf("}", src.indexOf("return normalize", a)) + 1;
  if (a >= 0 && b > a) THREE.ShaderChunk.bumpmap_pars_fragment = src.slice(0, a) + `vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 dx = dFdx( surf_pos.xyz ) * 1000.0;
		vec3 dy = dFdy( surf_pos.xyz ) * 1000.0;
		float lx = dot( dx, dx ), ly = dot( dy, dy );
		if ( !( lx > 1e-8 ) || !( ly > 1e-8 ) ) return surf_norm;
		vec3 vSigmaX = dx * inversesqrt( lx );
		vec3 vSigmaY = dy * inversesqrt( ly );
		vec3 R1 = cross( vSigmaY, surf_norm );
		vec3 R2 = cross( surf_norm, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		vec3 n = abs( fDet ) * surf_norm - vGrad;
		float ln = dot( n, n );
		if ( !( ln > 1e-8 ) ) return surf_norm;
		return n * inversesqrt( ln );
	}` + src.slice(b);
}

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power", stencil: true }); // stencil：角色被挡住时透出轮廓（v18）
// 线上不查着色器编译日志（查日志会逼 GPU 当场编完，手机上加载时一卡一卡的）；本地开发照查
renderer.debug.checkShaderErrors = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !new URLSearchParams(location.search).has("fastshader");
renderer.setClearColor(0x000000, 0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// 色调映射在每个材质的着色器里做，不多一遍全屏（v39 Neutral；v71 主岛换成对比更强、冷暖分开的曲线，见 look3d.js）
installTone(renderer);
renderer.toneMappingExposure = 1;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
camera.layers.enable(2); // 图层 2 = 头顶的天气云（游戏模式里关掉）
camera.position.set(0, 6.2, 14.5);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.6, -0.7);
controls.enablePan = false;
controls.enableZoom = false;
controls.enableDamping = true;
controls.minPolarAngle = controls.maxPolarAngle = 1.13; // 转盘：只能左右转
controls.autoRotate = !REDUCED;
controls.autoRotateSpeed = 0.5;
renderer.domElement.style.touchAction = "pan-y"; // 竖着划照常滚动页面，横着划转小岛
let resumeTimer = 0;
controls.addEventListener("start", () => { controls.autoRotate = false; clearTimeout(resumeTimer); });
controls.addEventListener("end", () => { resumeTimer = setTimeout(() => { if (userZoom > 0.98 && !viewTarget && !topDown) controls.autoRotate = !REDUCED; }, 6000); });

/* ---------------------------------------------------------------- materials */
// v41 画风：不描边 + 柔和明暗（用户选的，像动森；描边卡通近看像简笔画）。?style=outline 可以切回旧画风对比
const SOFT = new URLSearchParams(location.search).get("style") !== "outline";
const grad = SOFT
  ? softGradient()
  : new THREE.DataTexture(new Uint8Array([110, 185, 255]), 3, 1, THREE.RedFormat);
grad.minFilter = grad.magFilter = SOFT ? THREE.LinearFilter : THREE.NearestFilter;
grad.needsUpdate = true;
// v71：带顶点色的实心材质顺便挂上石头 / 木头 / 树叶细节（只有标了 surf 属性的模型看得到）
const toon = (color, extra = {}) => {
  const m = new THREE.MeshToonMaterial({ color, gradientMap: grad, ...extra });
  return extra.vertexColors && !extra.map && !extra.emissive && !extra.transparent && !extra.side ? surfMaterial(m) : m;
};
const lookSet = createLook(renderer, grad);
const OUTLINE = 0x4a2f25;

// 描边网格按几何体缓存（v16）：同一个几何体（树叶、石头、栏杆…）只合并一次顶点
const outlineGeo = new WeakMap();
function outlined(mesh, thickness = 0.04) {
  if (SOFT) return mesh;
  let m = outlineGeo.get(mesh.geometry);
  if (!m) {
    const g = mesh.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (k !== "position") g.deleteAttribute(k);
    m = mergeVertices(g, 1e-4);
    m.computeVertexNormals();
    outlineGeo.set(mesh.geometry, m);
  }
  const mat = new THREE.MeshBasicMaterial({ color: OUTLINE, side: THREE.BackSide });
  mat.userData.outline = thickness; // batch3d 合批时要用
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.thickness = { value: thickness };
    sh.vertexShader = "uniform float thickness;\n" + sh.vertexShader.replace(
      "#include <begin_vertex>", "#include <begin_vertex>\ntransformed += normalize(normal) * thickness;");
  };
  const o = new THREE.Mesh(m, mat);
  o.raycast = () => {};
  mesh.add(o);
  return mesh;
}

/* ---------------------------------------------------------------- island */
const world = new THREE.Group();
scene.add(world);
const tappables = [];
const tag = (obj, what) => { obj.traverse((o) => { o.userData.what = what; }); tappables.push(obj); return obj; };
// v41：先加载 Blender 做的树 / 石头（?nomodels 用回代码拼的，方便对比）
const charsReady = params.has("nomodels") ? null : loadChars("?v=99").catch((e) => console.warn("chars", e)); // v69 角色（失败就退回代码拼的）
const [ISLE_MODELS] = await Promise.all([
  params.has("nomodels") ? null : loadIsleModels("?v=99").catch((e) => { console.warn("models", e); return null; }),
  loadSurf("?v=99"),
]);
if (ISLE_MODELS) for (const n in ISLE_MODELS) tagSurf(n, ISLE_MODELS[n]);
await charsReady;
const W = createWorld({ scene, world, toon, outlined, tag, models: ISLE_MODELS });
{ const sp = W.splash; W.splash = (...a) => { sp(...a); ambientFx("plop"); }; } // v32：浮漂落水 / 点海面时"咚"一声
// 寻路网格（v19）：空闲时分批算好；算好之前角色还是老办法（中间那块平地上直线走）
const LADDER_INFO = W.home && W.home.ladder ? { ...W.home.ladder, top: W.heightAt(W.home.ladder.x, W.home.ladder.zTop) } : null;
const nav = buildNav({ heightAt: W.heightAt, waterAt, SEA_Y, DOCK, BRIDGE, bridgeRot: bridgeRot(), ladder: LADDER_INFO, blockers: [], bounds: { x0: -6.2 * K, z0: -7.9 * K, x1: 6.2 * K, z1: 6.8 * K } });
// 风景里不动的小东西合批（?nobatch 关掉，排查用）；减少动态效果的设置下什么都不动，也就不用合
const batcher = createBatcher(W.env, { enabled: !params.has("nobatch") && !REDUCED });
// v37 会动的东西（角色、床、树、出货箱……）也合批：零件矩阵每帧写贴图，几百次 draw call → 几十次（?norigid 关掉对比）
const rigid = createRigid(scene, { enabled: !params.has("norigid"), renderer, camera });
const top = W.top;

// 规律树：一团一团蓬松的树冠，挂几个小桃子
const tree = new THREE.Group();
const trunk = outlined(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.19, 0.95, 9), toon(0x8a5a3b)), 0.03);
trunk.position.y = 0.47;
const branch = outlined(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.5, 7), toon(0x8a5a3b)), 0.025);
branch.position.set(0.18, 0.85, 0.05); branch.rotation.z = -0.8;
// 规律树跟着季节换装：春天粉色花、夏天绿、秋天红黄、冬天深绿；春秋还会飘花瓣 / 落叶
const SEASON = season();
const LEAF = {
  spring: [0xf7a8c4, 0xffc4d8, 0xf093b5, 0xffd6e4], summer: [0x58b873, 0x6fcf86, 0x4fae6a, 0x7fd88e],
  autumn: [0xf0a03c, 0xe8743b, 0xf6c453, 0xd95d39], winter: [0x4f9a6a, 0x5aa676, 0x478f60, 0x63ad7c],
}[SEASON];
const leaves = [[0, 1.35, 0, 0.62], [0.42, 1.2, 0.18, 0.45], [-0.4, 1.22, 0.1, 0.47], [0.05, 1.25, -0.4, 0.48],
  [0.1, 1.75, 0.05, 0.47], [-0.22, 1.6, 0.32, 0.36], [0.3, 1.58, -0.22, 0.36], [0.02, 2.08, 0, 0.3]].map(([x, y, z, r], i) => {
  // v37：树冠的"芯"不描边，外面铺一层叶簇卡片（foliage3d），看起来是蓬松的一团
  const m = canopyCore(toon, r, LEAF[i % LEAF.length]);
  m.position.set(x, y, z);
  return m;
});
const treeFoliage = createFoliage({ toon, parent: tree, snowU: W.snowU, max: 700 });
leaves.forEach((m, i) => { const c = LEAF[i % LEAF.length]; treeFoliage.cluster(m.position, [0.62, 0.45, 0.47, 0.48, 0.47, 0.36, 0.36, 0.3][i], leafCols(c), 1.15); });
const peaches = [[0.45, 1.0, 0.45], [-0.5, 1.05, 0.38], [0.2, 1.45, 0.55], [-0.15, 1.95, 0.32]].map(([x, y, z]) => {
  const pch = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), toon(0xffa3a3)), 0.015);
  pch.position.set(x, y, z);
  return pch;
});
// v41：有 Blender 模型就用它（灰度顶点色 × 季节色），桃子沿着方向贴到新树冠表面上
const PEACH_M = ISLE_MODELS && ISLE_MODELS.tree_peach;
if (PEACH_M) {
  const pm = new THREE.Mesh(PEACH_M, toon(new THREE.Color(LEAF[0]).lerp(new THREE.Color(LEAF[1]), 0.5).offsetHSL(-0.02, 0.22, 0.12).getHex(), { vertexColors: true }));
  const pt = new THREE.Mesh(ISLE_MODELS.peach_trunk, toon(0xffffff, { vertexColors: true }));
  for (const m of [pm, pt]) { m.castShadow = true; m.receiveShadow = true; }
  tree.add(pm, pt);
  treeFoliage.mesh.visible = false;
  const rc = new THREE.Raycaster(), ctr = new THREE.Vector3(0, 1.45, 0), dir = new THREE.Vector3();
  pm.updateMatrixWorld(true);
  for (const pch of peaches) {
    dir.copy(pch.position).sub(ctr).normalize();
    rc.set(ctr.clone().addScaledVector(dir, 3), dir.clone().negate());
    const hit = rc.intersectObject(pm, false)[0];
    if (hit) pch.position.copy(hit.point).addScaledVector(dir, 0.03);
  }
  tree.add(...peaches);
} else tree.add(trunk, branch, ...leaves, ...peaches);
tree.scale.setScalar(TREE);
tree.position.set(1.95 * K, 0, -1.25 * K);
world.add(tag(tree, "tree"));
let treeWind;
function loadTrees() {
  const old = tree.children.filter(m => m.geometry === PEACH_M || m.geometry === ISLE_MODELS.peach_trunk);
  // Keep the originals pickable and out of both batchers until the swap.
  const reserve = pending => {
    for (const root of [...W.trees, ...old]) root.traverse(o => {
      o.userData.dynamic = o.userData.noRigid = pending;
    });
  };
  reserve(true);
  import("./woodland3d.js?v=99")
    .then(m => m.plantTrees({ W, tree, peaches, old, models: ISLE_MODELS, season: SEASON, toon, renderer, scene, camera, quality: () => quality }))
    .then(result => { treeWind = result; })
    .catch(() => reserve(false));
}
// 飘落的叶子 / 花瓣（一个 InstancedMesh）：从树冠里出来，左右飘着落到草地上，再从头来
const falling = (() => {
  if (SEASON !== "autumn" && SEASON !== "spring") return null;
  const N = 12, geo = new THREE.SphereGeometry(0.05, 6, 4).scale(1, 0.25, 0.7);
  const im = new THREE.InstancedMesh(geo, toon(0xffffff, { side: THREE.DoubleSide }), N);
  const c = new THREE.Color();
  for (let i = 0; i < N; i++) im.setColorAt(i, c.setHex(LEAF[i % LEAF.length]));
  im.raycast = () => {};
  im.frustumCulled = false;
  world.add(im);
  const seeds = Array.from({ length: N }, (_, i) => ({ p: i / N, a: i * 2.4, r: 0.2 + ((i * 37) % 10) / 18, sp: 0.07 + ((i * 13) % 7) / 100 }));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), pos = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1);
  return (t) => {
    seeds.forEach((s, i) => {
      const k = (t * s.sp + s.p) % 1, y = 1.7 * TREE * (1 - k);
      pos.set(tree.position.x + Math.cos(s.a + k * 2) * s.r * TREE * (1 + k) + Math.sin(t * 1.3 + i) * 0.15, y + 0.02, tree.position.z + Math.sin(s.a + k * 2) * s.r * TREE * (1 + k));
      e.set(Math.sin(t * 2 + i) * 0.8, t + i, Math.cos(t * 1.7 + i) * 0.6);
      sc.setScalar(k > 0.92 ? (1 - k) / 0.08 : 1);
      im.setMatrixAt(i, m4.compose(pos, q.setFromEuler(e), sc));
    });
    im.instanceMatrix.needsUpdate = true;
  };
})();

// 双人床（v26）：两个人睡一张。床头朝 -x，宽度方向是 z：恐龙睡 -z 那半边，小猫睡 +z 那半边。
// 圆润软乎的样子：圆角木床架 + 鼓鼓的被子（翻折的白边、几颗小爱心）+ 两个蓬松枕头 + 云朵形床头（中间一颗爱心，顶上挂一串小灯）+ 床下一块椭圆小地毯
const bed = new THREE.Group();
const BED_W = 1.72;
// 圆角方块：球按超椭球压成方的（e 越小越方），软乎乎的卡通感
function puffBox(w, h, d, e = 0.28, seg = 20) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7));
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = (v) => Math.sign(v) * Math.pow(Math.abs(v), e);
    p.setXYZ(i, f(x) * w / 2, f(y) * h / 2, f(z) * d / 2);
  }
  g.computeVertexNormals();
  return g;
}
const WOOD = 0xe3ab74, WOOD2 = 0xf2c592;
const rug = new THREE.Mesh(new THREE.CircleGeometry(1, 32), toon(0xffe2b8));
rug.rotation.x = -Math.PI / 2; rug.scale.set(1.35, 1.2, 1); rug.position.y = 0.008; rug.receiveShadow = true;
const rugEdge = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 32), toon(0xffc99a));
rugEdge.rotation.x = -Math.PI / 2; rugEdge.scale.set(1.35, 1.2, 1); rugEdge.position.y = 0.01;
const frame = outlined(new THREE.Mesh(puffBox(2.02, 0.3, BED_W + 0.06, 0.22), toon(WOOD)), 0.03);
frame.position.y = 0.17;
const mattress = outlined(new THREE.Mesh(puffBox(1.86, 0.2, BED_W - 0.08, 0.3), toon(0xfff8ee)), 0.025);
mattress.position.y = 0.38;
const blanket = outlined(new THREE.Mesh(puffBox(1.22, 0.2, BED_W - 0.02, 0.34), toon(0xffb7c9)), 0.025);
blanket.position.set(0.36, 0.47, 0);
const fold = outlined(new THREE.Mesh(puffBox(0.2, 0.22, BED_W, 0.4), toon(0xfff3f6)), 0.02); // 被子翻过来的白边
fold.position.set(-0.27, 0.49, 0);
const pillowL = outlined(new THREE.Mesh(puffBox(0.42, 0.18, 0.66, 0.42), toon(0xd6e9ff)), 0.025);
pillowL.position.set(-0.64, 0.53, -0.4); pillowL.rotation.z = 0.12;
const pillowR = outlined(new THREE.Mesh(puffBox(0.42, 0.18, 0.66, 0.42), toon(0xffe0ea)), 0.025);
pillowR.position.set(-0.64, 0.53, 0.4); pillowR.rotation.z = 0.12;
// 云朵床头：底边平，顶上三个圆鼓包（中间最高）
const cloudShape = (() => {
  const W2 = BED_W / 2 + 0.04, sh = new THREE.Shape();
  sh.moveTo(-W2, 0); sh.lineTo(-W2, 0.55);
  sh.absarc(-W2 + 0.3, 0.55, 0.3, Math.PI, Math.PI * 0.25, true);
  sh.absarc(0, 0.72, 0.42, Math.PI * 0.85, Math.PI * 0.15, true);
  sh.absarc(W2 - 0.3, 0.55, 0.3, Math.PI * 0.75, 0, true);
  sh.lineTo(W2, 0); sh.lineTo(-W2, 0);
  return sh;
})();
const hbGeo = new THREE.ExtrudeGeometry(cloudShape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 16 });
hbGeo.translate(0, 0, -0.06);
const headboard = outlined(new THREE.Mesh(hbGeo, toon(WOOD2)), 0.03);
headboard.rotation.y = Math.PI / 2; headboard.position.set(-0.98, 0.12, 0);
const heartShape = (() => { const h = new THREE.Shape(); h.moveTo(0, -0.5); h.bezierCurveTo(-0.15, -0.3, -0.55, -0.1, -0.5, 0.2); h.bezierCurveTo(-0.45, 0.5, -0.05, 0.5, 0, 0.25); h.bezierCurveTo(0.05, 0.5, 0.45, 0.5, 0.5, 0.2); h.bezierCurveTo(0.55, -0.1, 0.15, -0.3, 0, -0.5); return h; })();
const heartGeo = new THREE.ExtrudeGeometry(heartShape, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
const bedHeart = outlined(new THREE.Mesh(heartGeo, toon(0xff7d9c)), 0.015);
bedHeart.scale.setScalar(0.3); bedHeart.rotation.y = Math.PI / 2;
bedHeart.position.set(-0.9, 0.8, 0); // 床头正中、云朵最高的那块上
const footboard = outlined(new THREE.Mesh(puffBox(0.12, 0.36, BED_W + 0.06, 0.3), toon(WOOD2)), 0.025);
footboard.position.set(0.98, 0.3, 0);
// v56：有 Blender 床（tools/blender/bed.py：圆角床架 + 小圆脚、绗缝床垫、垂下床沿的绗缝被子、蓬松枕头、云朵床头 + 爱心浮雕）就用它，地毯和小灯串仍是代码
const BED_M = ISLE_MODELS && ISLE_MODELS.bed;
if (BED_M) { const m = new THREE.Mesh(BED_M, toon(0xffffff, { vertexColors: true })); m.castShadow = true; m.receiveShadow = true; bed.add(rug, rugEdge, m); }
else bed.add(rug, rugEdge, frame, mattress, blanket, fold, pillowL, pillowR, headboard, bedHeart, footboard);
if (!BED_M) for (const z of [-1, 1]) { // 床尾两颗圆球
  const knob = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 9), toon(WOOD)), 0.015);
  knob.position.set(0.98, 0.52, z * (BED_W / 2 + 0.02)); bed.add(knob);
}
if (!BED_M) for (const [x, z, s] of [[0.62, -0.42, 1], [0.2, 0.5, 0.85], [0.78, 0.36, 0.7], [0.38, -0.05, 0.75]]) { // 被子上的小爱心花纹
  const h = new THREE.Mesh(new THREE.ShapeGeometry(heartShape), toon(0xfff3f6));
  h.scale.setScalar(0.13 * s); h.rotation.set(-Math.PI / 2, 0, Math.PI / 2 + x);
  h.position.set(x, 0.575, z);
  bed.add(h);
}
// 床头顶上沿着云朵挂一串小灯（晚上 bedBulbMat 亮）
const bedBulbMat = new THREE.MeshBasicMaterial({ color: 0xffe2a0 });
{
  const pts = cloudShape.getSpacedPoints(60).filter((p) => p.y > 0.5);
  const step = Math.max(1, Math.floor(pts.length / 13));
  const g = new THREE.SphereGeometry(0.035, 6, 5), use = pts.filter((_, i) => i % step === 0);
  const im = new THREE.InstancedMesh(g, bedBulbMat, use.length), m4 = new THREE.Matrix4();
  use.forEach((p, i) => im.setMatrixAt(i, m4.makeTranslation(-0.98, 0.12 + p.y + 0.06, p.x))); // 床头转了 90°：形状的 x → 床的 z
  im.userData.noShadow = true;
  bed.add(im);
}
bed.scale.setScalar(ACTOR);
bed.position.set(-1.55 * K, 0, -0.85 * K);
bed.rotation.y = -Math.PI / 2 + 0.3; // v26：床头朝后（靠着瀑布那边），默认镜头从床尾看过去，两个人的脸都看得见
// 床上两个人的位置（世界坐标，相对 world）：side -1 = 恐龙那半边，+1 = 小猫那半边
const BED_SLOT_Z = 0.42;
function bedSlot(side, along = 0.45, y = 0.5) {
  return bed.position.clone().add(new THREE.Vector3(along, y, side * BED_SLOT_Z).multiplyScalar(ACTOR).applyAxisAngle(new THREE.Vector3(0, 1, 0), bed.rotation.y));
}
world.add(tag(bed, "bed"));

// 床头小灯：晚上亮
const lamp = new THREE.Group();
const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 6), toon(0x6b5446));
pole.position.y = 0.45;
const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe9a8 }));
bulb.position.y = 0.98;
const lampLight = new THREE.PointLight(CLASSIC ? 0xffc870 : 0xff9a45, 0, CLASSIC ? 4 : 5.5, 1.5);
lampLight.position.y = 1.0;
const bedGlow = glowSprite(0xffc870, 1.3);
bedGlow.position.y = 0.98;
lamp.add(pole, bulb, lampLight, bedGlow);
lamp.scale.setScalar(LAMP_HEIGHT / 1.14);
lamp.position.set(-2.6 * K, 0, 0.1 * K);
world.add(lamp);
if (paint && ISLE_MODELS) requestAnimationFrame(() => {
  import("./lantern3d.js?v=99").then(({ lantern }) => {
    const post = lantern(toon, W.snowU);
    lamp.remove(pole, bulb).add(post);
  }).catch(() => {});
});

// 花：今天的活动量，开花数 = strain（0–21）
// 21 朵花 × 8 个零件，原来每个零件画一次（168 次）。现在零件只当"骨架"算位置，
// 真正画的是 4 个 InstancedMesh（茎 / 花瓣 / 花心 / 花苞），一共 4 次。
const flowers = new THREE.Group();
// v47：花的零件换成 Blender 做的（弯弯的花瓣带纹理、颗粒花心、带萼片的花苞、带两片叶子的茎；灰度顶点色 × 颜色）
const FL_M = ISLE_MODELS && ISLE_MODELS.fl_petal ? ISLE_MODELS : null;
const PETALS = [0xff8fab, 0xffd166, 0xc3a6ff, 0xff9e7a, 0x8fd3ff, 0xffffff];
const flowerList = [];
const flowerRig = new THREE.Group(); // 不加进场景，只用来算矩阵（和 flowers 同一个坐标系）
const fParts = { stem: [], petal: [], heart: [], bud: [] };
// 7 簇、每簇 3 朵，散在草地上（避开路、家和床），比排成一圈自然
const FLOWER_CLUSTERS = [[-1.0, 2.2], [1.75, 1.75], [3.0, 0.2], [-2.95, -0.3], [-0.3, -1.55], [2.6, -1.6], [-2.05, 2.65]].map(([x, z]) => [x * K, z * K]);
for (let i = 0; i < 21; i++) {
  const [cx, cz] = FLOWER_CLUSTERS[i % 7], k = Math.floor(i / 7);
  const ang = k * 2.1 + i * 0.7, rr = 0.12 + k * 0.13;
  const f = new THREE.Group();
  const stem = new THREE.Object3D();
  stem.position.y = 0.17;
  fParts.stem.push(stem);
  const bloom = new THREE.Group();
  for (let k = 0; k < 5; k++) {
    const p = new THREE.Object3D();
    const pa = (k / 5) * Math.PI * 2;
    p.position.set(Math.cos(pa) * 0.09, 0, Math.sin(pa) * 0.09);
    if (FL_M) p.rotation.set(0.12 * (k % 2), -pa, 0); // v47 Blender 花瓣：尖朝外，交错一点高低
    else p.scale.set(1, 0.5, 1);
    p.userData.color = PETALS[i % PETALS.length];
    bloom.add(p);
    fParts.petal.push(p);
  }
  const heart = new THREE.Object3D();
  heart.position.y = 0.02;
  bloom.add(heart);
  fParts.heart.push(heart);
  bloom.position.y = 0.38;
  const bud = new THREE.Object3D();
  bud.position.y = 0.36;
  fParts.bud.push(bud);
  f.add(stem, bloom, bud);
  f.position.set(cx + Math.cos(ang) * rr, 0, cz + Math.sin(ang) * rr);
  f.scale.setScalar(0.85 + ((i * 37) % 10) / 25);
  f.userData.phase = Math.random() * Math.PI * 2;
  flowerRig.add(f);
  flowerList.push({ f, bloom, bud, open: 0, target: 0 });
}
const flowerMeshes = [
  ["stem", new THREE.CylinderGeometry(0.025, 0.03, 0.34, 5), 0x3f9a55],
  ["petal", new THREE.SphereGeometry(0.075, 8, 6), 0xffffff],
  ["heart", new THREE.SphereGeometry(0.05, 8, 6), 0xffe37a],
  ["bud", new THREE.SphereGeometry(0.07, 8, 6), 0x5fae5f],
].map(([k, geo, col]) => {
  const list = fParts[k];
  const blend = FL_M && FL_M["fl_" + k];
  const im = new THREE.InstancedMesh(blend || geo, toon(col, blend ? { vertexColors: true } : undefined), list.length);
  im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  if (k === "petal") { const c = new THREE.Color(); list.forEach((p, i) => im.setColorAt(i, c.setHex(p.userData.color))); }
  im.frustumCulled = false;
  im.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.3, 0.4 * K), 4.2 * K); // 点击检测用：盖住所有花簇
  flowers.add(im);
  return { im, list };
});

// Compact whole blooms together so a swaying petal never pops at a screen edge.
const flowerFrustum = new THREE.Frustum(), flowerVP = new THREE.Matrix4();
const flowerBound = new THREE.Sphere(new THREE.Vector3(), 0.65), petalColor = new THREE.Color();
function syncFlowers(cam) {
  flowers.updateWorldMatrix(true, false);
  flowerVP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(flowers.matrixWorld);
  flowerFrustum.setFromProjectionMatrix(flowerVP);
  for (const { f } of flowerList) {
    flowerBound.center.copy(f.position);
    flowerBound.center.y += 0.25;
    f.visible = flowerFrustum.intersectsSphere(flowerBound);
  }
  flowerRig.updateMatrixWorld(true);
  for (const { im, list } of flowerMeshes) {
    let count = 0;
    for (const o of list) {
      const flower = o.parent.parent === flowerRig ? o.parent : o.parent.parent;
      if (!flower.visible || !o.visible) continue;
      if (im.instanceColor) im.setColorAt(count, petalColor.setHex(o.userData.color));
      im.setMatrixAt(count++, o.matrixWorld);
    }
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.count = count;
    im.visible = count > 0;
    im.instanceMatrix.needsUpdate = true;
  }
}
world.add(tag(flowers, "flowers"));

// 电量水晶：恢复
const crystalMat = toon(0xf4b33a, { emissive: 0xf4b33a, emissiveIntensity: 0.55 });
const crystal = outlined(new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), crystalMat), 0.03);
crystal.scale.y = 1.5;
const crystalLight = new THREE.PointLight(0xf4b33a, 2.5, 3.5, 1.5);
const crystalWrap = new THREE.Group();
crystalWrap.add(crystal, crystalLight);
crystalWrap.scale.setScalar(ACTOR);
world.add(tag(crystalWrap, "crystal"));

// 他送的花：插在小花瓶里，48 小时内最多 3 枝
const vase = new THREE.Group();
const pot = outlined(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.34, 12), toon(0x9fd3ff)), 0.025);
pot.position.y = 0.17;
vase.add(pot);
const roses = [-0.09, 0.0, 0.09].map((x, i) => {
  const r = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.5, 5), toon(0x3f9a55));
  stem.position.y = 0.25;
  const bloom = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), toon(i === 1 ? 0xff4d6d : 0xff7a93)), 0.02);
  bloom.position.y = 0.52;
  bloom.scale.set(1, 0.85, 1);
  r.add(stem, bloom);
  r.position.set(x, 0.2, 0);
  r.rotation.z = -x * 2.5;
  r.visible = false;
  vase.add(r);
  return r;
});
vase.position.set(1.35 * K, 0, 1.45 * K);
vase.visible = false;
world.add(tag(vase, "gift"));

function makeBandage() {
  const g = new THREE.Group();
  const a = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.02), toon(0xffe4c9));
  const b = a.clone(); b.rotation.z = Math.PI / 2;
  g.add(a, b);
  g.position.set(0.24, 0.3, 0.36);
  g.rotation.set(-0.5, 0.45, 0.6);
  g.visible = false;
  return g;
}

/* ---------------------------------------------------------------- sprites: Zzz, sparkles, hearts */
function textSprite(text, color, size = 64) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  g.font = `800 ${size * 0.8}px ui-rounded, system-ui, sans-serif`;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = size * 0.1; g.strokeStyle = "#ffffff"; g.strokeText(text, size / 2, size / 2);
  g.fillStyle = color; g.fillText(text, size / 2, size / 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
  s.raycast = () => {};
  return s;
}
const zzz = [0, 1, 2].map(() => { const s = textSprite("Z", "#6f7ad6"); s.visible = false; world.add(s); return s; });
const sparks = Array.from({ length: 7 }, () => { const s = textSprite("✦", "#ffc93c"); s.visible = false; world.add(s); return s; });
const floatHearts = Array.from({ length: 6 }, () => { const s = textSprite("♥", "#ff6b8b"); s.visible = false; s.userData.t0 = -10; world.add(s); return s; });

/* ---------------------------------------------------------------- lights */
const hemi = new THREE.HemisphereLight(0xdff3ff, 0x6f8f5a, 1.6);
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(...SUN_POS);
// Centre the shadow map slightly towards the high ground, keeping the sun angle.
sun.target.position.z = -1.62;
sun.position.add(sun.target.position);
scene.add(sun.target);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -7 * K, right: 7 * K, top: 7 * K, bottom: -7 * K, near: 1, far: 34 });
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.bias = paint ? -.00055 : -0.0015;
sun.shadow.normalBias = paint ? .013 : 0.02;
// 影子：小伙伴、树、床、装饰投影（描边、草、花这些小东西不投，省性能）
function castShadows() {
  for (const o of [tree, bed, ...(pet ? [pet.root] : []), ...extraCasters, ...castActors]) o.traverse((m) => {
    if (m.isMesh && !m.material.side && !m.userData.noShadow && !m.material.transparent) m.castShadow = true; // 描边是 BackSide（side=1），不投影；透明的也不投
  });
  for (const o of [...(pet ? [pet.root] : []), ...castActors]) addRim(o);
}
// 角色的轮廓光：侧面和背光的边缘亮一圈，让小伙伴从草地上"跳"出来（颜色跟天色走）
const RIM = { color: { value: new THREE.Color(0xfff2d8) }, k: { value: 0.32 } };
function addRim(root) {
  root.traverse((m) => {
    if (!m.isMesh) return;
    for (const mat of Array.isArray(m.material) ? m.material : [m.material]) {
      if (!mat || !mat.isMeshToonMaterial || mat.userData.rim || mat.transparent || mat.side === THREE.BackSide) continue;
      mat.userData.rim = true;
      const prev = mat.onBeforeCompile, prevKey = mat.customProgramCacheKey;
      mat.onBeforeCompile = function (sh, r) {
        prev.call(this, sh, r);
        paint?.actorLight(sh);
        sh.uniforms.uRimC = RIM.color; sh.uniforms.uRimK = RIM.k;
        sh.fragmentShader = "uniform vec3 uRimC; uniform float uRimK;\n" + sh.fragmentShader.replace("#include <opaque_fragment>",
          "float rimF = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);\noutgoingLight += uRimC * uRimK * smoothstep(0.55, 0.85, rimF);\n#include <opaque_fragment>");
      };
      mat.customProgramCacheKey = function () { return prevKey.call(this) + "|rim"; };
      mat.needsUpdate = true;
    }
  });
}
const extraCasters = [], castActors = [];
const fill = new THREE.DirectionalLight(0xffffff, 0.6); // 跟着相机的柔光，夜里也看得清脸
fill.position.set(0, 0.4, 1);
camera.add(fill);
scene.add(hemi, sun, camera);
// 点光源数量固定（v16）：three.js 按"场景里有几盏点光"编译着色器，后来多一盏灯（钓鱼的光、装饰灯、夜里的灯）
// 所有材质都得重编一遍，手机上一卡好几秒。所以先摆几盏不亮的占位灯，真灯亮起来就熄掉一盏占位，总数不变。
const LIGHT_BUDGET = 7;
const spareLights = Array.from({ length: LIGHT_BUDGET }, () => {
  const l = new THREE.PointLight(0x000000, 0, 0.01, 2);
  l.position.set(0, -60, 0); l.userData.spare = true;
  scene.add(l);
  return l;
});
function balanceLights() {
  let real = 0;
  scene.traverseVisible((o) => { if (o.isPointLight && !o.userData.spare) real++; });
  for (let i = 0; i < LIGHT_BUDGET; i++) spareLights[i].visible = i < LIGHT_BUDGET - real;
}
// 新模块（小岛生活、扭蛋菜地、小游戏）加进来以后，先停画几帧，在后台把它们的着色器编好（手机支持并行编译时界面不卡），最多停 3 秒
let warming = false, joyActive = false;
// （自己轮询而不用 renderer.compileAsync：它在编译途中有材质被释放时会在定时器里抛错，而且永远不 resolve）
function compileQuiet() {
  let mats;
  try { mats = renderer.compile(scene, camera); } catch (e) { return Promise.resolve(); }
  if (!mats || !renderer.extensions.has("KHR_parallel_shader_compile")) return Promise.resolve();
  return new Promise((res) => {
    const tick = () => {
      let pending = 0;
      mats.forEach((m) => { const pr = renderer.properties.get(m).currentProgram; if (pr && pr.isReady && !pr.isReady()) pending++; });
      if (pending) setTimeout(tick, 16); else res();
    };
    tick();
  });
}
function warmUp(max = 3000) {
  warming = true;
  balanceLights();
  return Promise.race([compileQuiet(), new Promise((r) => setTimeout(r, max))]).then(() => { warming = false; });
}
// v90 小岛浮现：加载好以后岛从海里升起来（rise3d.js）。演的时候别的模块先等着（riseDone），免得一边演一边卡
import { createRise } from "./rise3d.js?v=99"; // 写在这里而不是文件最上面：上面那一排每次改版本号都变，几个 PR 合并时容易丢
import { createSnowfall } from "./snowfall3d.js?v=99";
const riseEl = document.getElementById("rise");
let rise = null, riseEnd = null, risePre = null;
const riseDone = new Promise((r) => { riseEnd = r; });
function startRise() {
  const want = params.get("rise"); // ?rise=0 不播，full / short 指定长短（平时：每天第一次完整，之后短的）
  const day = new Date().toDateString(), full = want === "full" || (want !== "short" && store.get("nest.rise") !== day);
  if (want !== "0" && !REDUCED && !document.getElementById("nest-in")) { // 从礼物页过来时已经有玻璃球转场了，不叠两段
    try { rise = createRise({ scene, W, sky: skyKind, full }); rise.before(camera, 800); rise.after(camera); store.set("nest.rise", day); } catch (e) { console.warn("rise", e); rise = null; }
  }
}
function endRise() {
  if (rise) { rise.dispose(); rise = null; }
  sceneEl.classList.remove("rising"); riseEl?.remove(); riseEnd();
}
// 先盖着加载画面画几帧（贴图上传、影子都在这几帧里），角色到齐、画面稳了再揭开
function drawRise(gap, now) {
  if (isleNow || edit || (life3d && life3d.inside())) { endRise(); drawMain(); return; }
  risePre ||= { at: now, n: 0, cast: false };
  if (!risePre.go) {
    if (!risePre.n++) castReady.finally(() => { risePre.cast = true; });
    if ((risePre.n > 4 && gap < 70 && risePre.cast) || now - risePre.at > 1800) { risePre.go = now; riseEl?.classList.add("out"); }
  } else if (!(PERF && window.__riseAt != null)) { rise.step(gap / 1000); if (now - risePre.go > 9000) rise.skip(); } // 手机实在太慢就别演完了
  if (PERF && window.__riseAt != null) { riseEl?.classList.add("out"); rise.seek(window.__riseAt); } // 截图用：停在某一刻
  qGrace = now + 3000;
  rise.before(camera, renderer.domElement.height);
  for (const m of xrayMats) m.visible = false;
  drawMain();
  for (const m of xrayMats) m.visible = true;
  rise.after(camera);
  if (rise.over) endRise();
}
riseEl?.addEventListener("pointerdown", () => { if (rise) rise.skip(); });
addEventListener("keydown", () => { if (rise) rise.skip(); });
const idle = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(() => r(), { timeout: 800 }) : setTimeout(r, 120)));

// 光：主光（太阳 / 月亮）暖、天光冷，夜里整体压暗，靠灯、窗户和萤火虫点亮。各时段的数值在 look3d.js 的 SKY 表里
// 外岛还用旧灯光：主岛的灯每帧照旧算，这里另存一份旧数值给 isle.syncLights
const oldLight = { hemi: new THREE.HemisphereLight(), sun: new THREE.DirectionalLight(), fill: new THREE.DirectionalLight(), fog: new THREE.Fog(0xffffff, 24 * K, 46 * K) };
function hisHour(d) {
  const m = /^([+-])(\d\d):(\d\d)$/.exec((d && d.tz) || "+00:00");
  const off = m ? (m[1] === "-" ? -1 : 1) * (+m[2] * 60 + +m[3]) : 0;
  const t = new Date(Date.now() + off * 60000);
  return t.getUTCHours() + t.getUTCMinutes() / 60;
}
const localHour = () => { const t = new Date(); return t.getHours() + t.getMinutes() / 60; };
let skyKind = "day";
const lightBase = { hemi: 1.2, sun: 2.75, shadow: 0.8 }, dimNow = { k: 0 }, STORM_FOG = new THREE.Color(0x5d6878);
let fogBase = null;
let snowItem = false, greyNow = 0;
const snowfall = createSnowfall({ scene, reduced: REDUCED });
// 台风压暗 + 雪天的柔光：太阳弱、影子淡，天光和雪地的反光补上来
function light() {
  hemi.intensity = lightBase.hemi * (1 - 0.4 * dimNow.k) * (1 + 0.18 * greyNow);
  sun.intensity = lightBase.sun * (1 - 0.65 * dimNow.k) * (1 - 0.55 * greyNow);
  sun.shadow.intensity = lightBase.shadow * (1 - 0.55 * greyNow);
}
function applySky(h) {
  const k = h >= 5 && h < 7.5 ? "dawn" : h >= 7.5 && h < 17 ? "day" : h >= 17 && h < 19.5 ? "dusk" : "night";
  skyKind = k;
  paint?.evening.value.set(k === "dusk" || k === "dawn" ? 1 : 0, k === "night" ? 1 : 0);
  if (paint && !MOOD) {
    sun.position.set(...SUN_POS);
    if (k === "dusk") sun.position.y = 4.55;
    sun.position.add(sun.target.position);
  }
  const old = SKY[k];
  const s = paint && !MOOD ? { ...SKY[k], ...paint.sky[k] } : SKY[k];
  lookSet.exposure(s.exp, SKY_OLD[k].exp);
  oldLight.hemi.color.setHex(old.hemi[0]); oldLight.hemi.groundColor.setHex(old.hemi[1]); oldLight.sun.color.setHex(old.sun[0]); oldLight.fill.intensity = old.fill;
  // v40：月光的影子又大又糊（夜里地上一团团灰影），夜里只留很淡的一点；黄昏的长影子也收一点
  sun.shadow.intensity = s.shadow;
  host.dataset.sky = k; // CSS 里的调色层（暗角 + 时段色调）
  W.setSky(k);
  hemi.color.setHex(s.hemi[0]); hemi.groundColor.setHex(s.hemi[1]); hemi.intensity = s.hemi[2];
  sun.color.setHex(s.sun[0]); sun.intensity = s.sun[1];
  lightBase.hemi = s.hemi[2]; lightBase.sun = s.sun[1]; lightBase.shadow = s.shadow;
  lampLight.intensity = s.lamp;
  fill.intensity = s.fill;
  RIM.color.value.setHex(s.rim[0]); RIM.k.value = s.rim[1];
  bedGlow.material.opacity = s.lamp > 1 ? (k === "night" ? 0.9 : 0.5) : 0;
  light();
  bulb.material.color.setHex(s.lamp > 1 ? 0xffe08a : 0xf3eee0);
  bedBulbMat.color.setHex(s.lamp > 1 ? 0xffd77a : 0xf6ecd8); // 床顶的小灯串：晚上亮
}

/* ---------------------------------------------------------------- pet */
let pet = null;
let kind = KINDS[store.get("nest.species")] ? store.get("nest.species") : "dino"; // 默认是她送的小恐龙
const PET_SCALE = 0.88 * ACTOR; // 和岛上的东西比例协调（大约齐到小木屋的门）；互动时镜头会拉近
const home = new THREE.Vector3(0.35 * K, 0, 0.75 * K);
const walkTo = home.clone();
let arriveCb = null, faceFn = null, dinoPath = null, dinoSpd = 0.3;
// 小恐龙去某处：有网格就寻路（能上高台、过桥），没有就直线
function dinoGoal(p) {
  const path = pet && nav.ready() ? nav.path(pet.root.position, p) : null;
  dinoPath = path && path.length ? path : null;
  walkTo.copy(dinoPath ? dinoPath[0] : p);
}

function setSpecies(k) {
  if (pet) {
    dropChar(pet);
    world.remove(pet.root);
    pet.root.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    const i = tappables.indexOf(pet.root);
    if (i >= 0) tappables.splice(i, 1);
  }
  kind = KINDS[k] ? k : "dino";
  store.set("nest.species", kind);
  pet = kind === "dino" ? buildDino({ toon, outlined }) : buildPet(kind, { toon, outlined });
  pet.bandage = makeBandage();
  pet.bandage.visible = angry;
  pet.head.add(pet.bandage);
  pet.root.position.copy(walkTo);
  world.add(pet.root);
  tappables.push(pet.root);
  placePet(true);
  castShadows();
  if (typeof xray === "function") xray(pet.root, 0xffe08a);
  document.querySelectorAll("[data-species]").forEach((b) => b.classList.toggle("on", b.dataset.species === kind));
  dispatchEvent(new CustomEvent("nest:species", { detail: { kind } }));
}

const GACHA_IDS = new Set(["paper_lantern", "pinwheel", "mushroom_lamp", "bird_house", "cat_tower", "hammock", "star_lamp", "carousel", "hot_air_heart",
  "xmas_tree", "reindeer", "gingerbread", "snow_family", "candy_lane"]);
// 远方小岛小卖部的装饰：哪件在哪个模块里（v21 日式 / v25 北欧冬日、提基）
const ISLE_DECOR = {
  stone_lantern: "jp", bamboo_fence: "jp", chochin_string: "jp", mini_torii: "jp", koi_pond: "jp",
  snowman_mini: "snow", ice_lantern: "snow", sled_mini: "snow", fir_lights: "snow", igloo_mini: "snow",
  tiki_torch: "tiki", tiki_mask: "tiki", palm_mini: "tiki", lava_lamp: "tiki", palm_hammock: "tiki",
};
async function buildIsleDecor(id) {
  const k = ISLE_DECOR[id];
  if (k === "jp") return (await import("./sakura3d.js?v=99")).buildJapanDecor(id, { toon, outlined });
  if (k === "snow") return (await import("./snow3d.js?v=99")).buildWinterDecor(id, { toon, outlined });
  return (await import("./volcano3d.js?v=99")).buildTikiDecor(id, { toon, outlined });
}
const REVIVE = new Set(["greenhouse", "workshop", "lighthouse", "stone_bridge", "cafe_site", "cafe"]); // v29 小岛复兴 / 咖啡馆
const decor = createDecor({ world, toon, outlined, tag, tree, top, leaves, snowU: paint && W.snowU, getPet: () => pet, extra: {
  has: (id) => GACHA_IDS.has(id) || !!ISLE_DECOR[id] || REVIVE.has(id),
  build: async (id) => (REVIVE.has(id) ? (await import("./revive3d.js?v=99")).buildReviveDecor(id, { toon, outlined, paint, snow: W.snowU })
    : ISLE_DECOR[id] ? buildIsleDecor(id) : (await import("./gacha3d.js?v=99")).buildGachaDecor(id, { toon, outlined })),
} });

/* ---------------------------------------------------------------- state from data */
let mood = "chill";

function update() {
  const N = window.NEST;
  if (!N || !N.data) return;
  const d = N.data;
  const prev = mood;
  mood = N.mood || "chill";
  // v28：没有手环数据了，水晶固定成淡紫色，花全开
  const rec = 85;
  const c = 0xa98bff;
  crystalMat.color.setHex(c); crystalMat.emissive.setHex(c); crystalLight.color.setHex(c);
  const k = (0.65 + 0.75 * (rec / 100)) * 0.7;
  crystal.scale.set(k, k * 1.5, k);
  crystalLight.intensity = 1 + 3 * (rec / 100);
  // 没有活动数据（被藏起来了）时，花只是装饰
  const n = 21;
  flowerList.forEach((x, i) => { x.target = i < n ? 1 : 0; });
  applySky(localHour());
  if (prev !== mood) placePet();
}
addEventListener("nest:update", update);
setInterval(() => applySky(localHour()), 60000);

const UP = new THREE.Vector3(0, 1, 0);
// 躺姿：头朝枕头（床的 -x），脸朝上偏向一侧；镜头转到另一边时它会翻个身，让你总能看到脸
const lie = (side) => {
  const y = new THREE.Vector3(-1, 0, 0), z = new THREE.Vector3(0, 0.8, 0.6 * side).normalize();
  const x = new THREE.Vector3().crossVectors(y, z).normalize();
  z.crossVectors(x, y).normalize();
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
};
const LIE = { 1: lie(1), [-1]: lie(-1) };
let lieSide = 1;
const bedQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), bed.rotation.y);

function placePet(force) {
  if (!pet) return;
  const sleeping = mood === "sleep";
  pet.cap.visible = sleeping;
  pet.bubble.visible = sleeping;
  pet.sweat.visible = mood === "tired";
  if (sleeping) {
    // 侧躺在床上：头朝枕头（床的 -x），脸朝上偏向床外侧
    pet.root.position.copy(bedSlot(-1));
    pet.root.quaternion.copy(bedQ).multiply(LIE[lieSide]);
    pet.root.scale.setScalar(0.62 * ACTOR);
  } else if (force || pet.root.scale.x !== PET_SCALE) {
    pet.root.position.copy(walkTo);
    pet.root.rotation.set(0, 0, 0);
    pet.root.scale.setScalar(PET_SCALE);
  }
}

/* ---------------------------------------------------------------- interaction */
const ray = new THREE.Raycaster();
ray.layers.enable(RIGID_LAYER); // v37 动态合批后原零件在图层 5，点击照样要点得到
const ndc = new THREE.Vector2();
const pointer = { x: 0, y: 0, active: false, last: 0 };
let downAt = null, holdTimer = 0, holding = false, holdHeartTimer = 0;
let react = { kind: "", t0: -10, dir: 1 };
let angry = false;
const REACT_DUR = { eat: 1.6, bow: 1.9, hit: 0.6, love: 1.6 };

function pick(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  let hit = ray.intersectObjects(tappables, true)[0];
  const boatHit = life3d?.pickBoat(ray);
  if (boatHit && (!hit || boatHit.distance < hit.distance)) hit = boatHit;
  // Keep direct prop hits. On a miss give each visible actor a 44 CSS px target.
  if (edit || mapMode || (hit && !["ground", "beach", "sea"].includes(hit.object.userData.what))) return hit;
  let best = 22;
  for (const actor of [pet, cast?.kitten, cast?.pony]) {
    if (!actor?.root.visible || !actor.root.parent) continue;
    const point = actor.head.getWorldPosition(new THREE.Vector3()).lerp(actor.root.getWorldPosition(new THREE.Vector3()), 0.24);
    const p = point.clone().project(camera);
    if (Math.abs(p.z) > 1) continue;
    const d = Math.hypot((p.x - ndc.x) * r.width, (p.y - ndc.y) * r.height) / 2;
    if (d < best) { best = d; hit = { object: actor.root, point }; }
  }
  return hit;
}
function screenOf(v) {
  const p = v.clone().project(camera), r = renderer.domElement.getBoundingClientRect();
  return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height };
}
function headWorld() { return pet.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.22 * ACTOR, 0)); }

renderer.domElement.addEventListener("pointermove", (e) => {
  if (edit && edit.drag) { editMove(e); return; }
  const r = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  pointer.active = true; pointer.last = performance.now();
  if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 8) { clearTimeout(holdTimer); stopHold(); }
});
renderer.domElement.addEventListener("pointerleave", () => { pointer.active = false; });
renderer.domElement.addEventListener("pointerdown", (e) => {
  if (edit) { editDown(e); return; }
  if (touches.size > 1) return; // v44：第二根手指不算点按
  downAt = [e.clientX, e.clientY];
  const r = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  pointer.active = true; pointer.last = performance.now();
  const hit = pick(e);
  if (hit && hit.object.userData.what === "pet") {
    holdTimer = setTimeout(() => { holding = true; holdHeartTimer = 0; dispatchEvent(new CustomEvent("nest:tap", { detail: { what: "pet-hold", ...screenOf(headWorld()) } })); }, 450);
  }
});
function stopHold() { holding = false; }

// 缩放（v16）：双指捏 / 滚轮（沉浸模式里，或者触控板捏合）把镜头拉近；拉近以后镜头跟着自己的角色走
let userZoom = 1;
const ZOOM_MIN = 0.38, ZOOM_MAX = 1.2;
const touches = new Map();
let pinch = null;
const setZoom = (z) => { userZoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z)); if (userZoom < 0.98) { controls.autoRotate = false; clearTimeout(resumeTimer); } };
// v44/v46 游戏模式双摇杆（手游标准操作）：屏幕左半边按下拖 = 浮动摇杆走路，右半边按下拖 = 转视角（左右转身、上下抬头低头），
// 两只手可以同时用。哪根手指干什么在按下时按左右半边定死，不会因为先后顺序把摇杆弹到右手下面。
// 一边已经有手指占着时，同一边再按的那根改当另一种用。两根手指同时按下、一起动 = 捏合缩放 + 两指一起挪转视角。
// 手动转过以后，走路时"自动转到身后"先停 2.5 秒，再慢慢恢复。单指点按（不拖）照旧是点按交互。
let look = null, lookAt = 0, pitchAdj = 0;
const LOOK_YAW = Math.PI * 1.15, LOOK_PITCH = 1.6; // 拖过一整个屏幕宽 ≈ 转 207°；拖过一整个屏幕高 ≈ 抬 / 低 92°
const lookOk = () => gameOn() && !edit && !mapMode && !(life3d && life3d.inside()) && !document.body.classList.contains("photo-on");
function lookBy(dx, dy) {
  const w = host.clientWidth || 400, h = host.clientHeight || 700;
  gameYaw -= (dx / w) * LOOK_YAW; // 往右拖 = 往右看
  pitchAdj = Math.max(-0.45, Math.min(0.22, pitchAdj - (dy / h) * LOOK_PITCH)); // 往上拖 = 抬头往远处看（镜头放低）
  lookAt = performance.now();
  viewTarget = null; if (followWho) { followWho = null; syncViewBtns(null); }
}
const STICK_R = 56; // 拖多远算推满（像素）
let dragPan = null, stick = null;
renderer.domElement.addEventListener("pointerdown", (e) => {
  touches.set(e.pointerId, [e.clientX, e.clientY]);
  if (!lookOk()) { // 普通模式：双指捏缩放 + 两指一起挪平移
    if (touches.size === 2) {
      const [a, b] = [...touches.values()];
      pinch = { d0: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, z0: userZoom, c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], game: false, mode: "two" };
      clearTimeout(holdTimer); stopHold(); downAt = null;
    }
    return;
  }
  if (e.pointerType === "mouse") { if (e.button === 0 && !e.shiftKey) dragPan = { id: e.pointerId, x0: e.clientX, y0: e.clientY, on: false }; return; } // 电脑：左键拖走路，右键拖转视角
  if (touches.size > 1) { clearTimeout(holdTimer); stopHold(); downAt = null; }
  if (pinch) return;
  const r = renderer.domElement.getBoundingClientRect();
  const right = e.clientX > r.left + r.width / 2;
  const asLook = () => { look = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, on: false }; };
  const asMove = () => { dragPan = { id: e.pointerId, x0: e.clientX, y0: e.clientY, on: false }; };
  if (right ? !look : !dragPan) (right ? asLook : asMove)();
  else if (right ? !dragPan : !look) (right ? asMove : asLook)();
  // 两根手指都刚按下、都还没开始拖：先当成可能的捏合，等动起来再分
  if (touches.size === 2 && !(dragPan && dragPan.on) && !(look && look.on)) {
    const [a, b] = [...touches.values()];
    pinch = { d0: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, z0: userZoom, c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], game: true, mode: null, p0: new Map(touches) };
  }
}, true);
renderer.domElement.addEventListener("pointermove", (e) => {
  if (!touches.has(e.pointerId)) return;
  touches.set(e.pointerId, [e.clientX, e.clientY]);
  if (pinch && !pinch.mode && touches.size === 2) {
    // 只有一根在动 = 各干各的（摇杆 / 转视角）；两根一起动 = 捏合 / 两指转
    const mv = [...pinch.p0].map(([id, p0]) => { const q = touches.get(id) || p0; return Math.hypot(q[0] - p0[0], q[1] - p0[1]); });
    if (Math.max(...mv) < 10) return;
    if (Math.min(...mv) < 5) pinch = null;
    else { pinch.mode = "two"; dragPan = null; look = null; endStick(); }
  }
  if (pinch && pinch.mode && touches.size >= 2) {
    const [a, b] = [...touches.values()];
    setZoom(pinch.z0 * pinch.d0 / (Math.hypot(a[0] - b[0], a[1] - b[1]) || 1));
    // 两指一起挪 = 平移镜头（游戏模式里 = 转视角）
    const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (pinch.game) lookBy(c[0] - pinch.c[0], c[1] - pinch.c[1]); else panBy(c[0] - pinch.c[0], c[1] - pinch.c[1]);
    pinch.c = c;
    return;
  }
  if (look && look.id === e.pointerId && !pinch) {
    if (!look.on) {
      if (Math.hypot(e.clientX - look.x0, e.clientY - look.y0) < 8) return;
      look.on = true; clearTimeout(holdTimer); stopHold(); downAt = null;
    }
    lookBy(e.clientX - look.x, e.clientY - look.y); look.x = e.clientX; look.y = e.clientY;
  }
});
renderer.domElement.addEventListener("pointermove", (e) => {
  if (!dragPan || dragPan.id !== e.pointerId || pinch) return;
  const dx = e.clientX - dragPan.x0, dy = e.clientY - dragPan.y0;
  if (!dragPan.on && Math.hypot(dx, dy) < 10) return;
  if (!dragPan.on) { dragPan.on = true; clearTimeout(holdTimer); stopHold(); downAt = null; }
  const l = Math.hypot(dx, dy), k = l > STICK_R ? STICK_R / l : 1;
  stick = { x: (dx * k) / STICK_R, y: -(dy * k) / STICK_R };
  dispatchEvent(new CustomEvent("nest:stick", { detail: { on: true, x0: dragPan.x0, y0: dragPan.y0, dx: dx * k, dy: dy * k } }));
});
function endStick() {
  if (!stick) return;
  stick = null;
  steer(0, 0);
  dispatchEvent(new CustomEvent("nest:stick", { detail: { on: false } }));
}
addEventListener("pointerup", (e) => { if (dragPan && dragPan.id === e.pointerId) { dragPan = null; endStick(); } });
addEventListener("pointercancel", (e) => { if (dragPan && dragPan.id === e.pointerId) { dragPan = null; endStick(); } });
addEventListener("nest:view", () => { dragPan = null; look = null; pinch = null; endStick(); });
// 鼠标右键 / Shift + 左键拖 = 平移（电脑上）
let mousePan = null;
renderer.domElement.addEventListener("contextmenu", (e) => e.preventDefault());
renderer.domElement.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse" && (e.button === 2 || e.shiftKey)) { mousePan = [e.clientX, e.clientY]; controls.enabled = false; downAt = null; }
}, true);
addEventListener("pointermove", (e) => { if (mousePan) { const dx = e.clientX - mousePan[0], dy = e.clientY - mousePan[1]; if (lookOk()) lookBy(dx, dy); else panBy(dx, dy); mousePan = [e.clientX, e.clientY]; } }); // v44：游戏模式里右键拖 = 转视角
addEventListener("pointerup", () => { if (mousePan) { mousePan = null; if (!edit) controls.enabled = true; } });
const liftTouch = (e) => {
  touches.delete(e.pointerId);
  if (look && look.id === e.pointerId) { if (look.on) { lookAt = performance.now(); downAt = null; } look = null; }
  if (pinch) { downAt = null; if (touches.size < 2) pinch = null; }
};
renderer.domElement.addEventListener("pointerup", liftTouch, true);
renderer.domElement.addEventListener("pointercancel", liftTouch, true);
renderer.domElement.addEventListener("wheel", (e) => {
  if (!e.ctrlKey && !document.body.classList.contains("immersive")) return; // 普通模式下滚轮照常滚页面
  e.preventDefault();
  setZoom(userZoom * Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)));
}, { passive: false });
// 视角（v17）：viewTarget = 用户自己挪到 / 双击飞到的看点（null = 看岛中心）；tiltReq = 想要的俯仰角（越小越俯视）；
// topDown = 挖宝时自动俯视；follow = 镜头跟着自己的角色
let findAt = 0, viewTarget = null, tiltReq = null, topDown = false, followMe = false, followWho = null, tiltBase = 1.13;
const ISLAND_PAN = 5.6 * K;
function panBy(dx, dy) {
  const h = host.clientHeight || 400;
  const dist = camera.position.distanceTo(controls.target);
  const k = (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / h; // 每个像素对应多少米
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).setY(0).normalize();
  const fwd = new THREE.Vector3(-right.z, 0, right.x); // 屏幕"往上"在地面上的方向
  const base = (viewTarget || controls.target).clone();
  base.addScaledVector(right, -dx * k).addScaledVector(fwd, -dy * k * 1.4);
  const flat = new THREE.Vector2(base.x - baseTarget.x, base.z - baseTarget.z);
  if (flat.length() > ISLAND_PAN) flat.setLength(ISLAND_PAN);
  viewTarget = new THREE.Vector3(baseTarget.x + flat.x, 0.35, baseTarget.z + flat.y);
  followMe = false; followWho = null; lastPanAt = performance.now();
  controls.autoRotate = false; clearTimeout(resumeTimer);
}
// 俯仰范围：沉浸模式 / 电脑上可以上下拖调俯仰；普通模式手机上竖着划是滚页面，所以锁住（俯视按钮、挖宝时例外）
function tiltFree() { return document.body.classList.contains("immersive") || matchMedia("(pointer: fine)").matches; }
function applyPolar() {
  if (gameOn() && !topDown) { controls.minPolarAngle = 0.25; controls.maxPolarAngle = 1.3; return; }
  if (topDown) { controls.minPolarAngle = 0.3; controls.maxPolarAngle = tiltFree() ? 1.25 : 0.42; return; }
  if (tiltFree()) { controls.minPolarAngle = 0.3; controls.maxPolarAngle = 1.25; }
  else if (tiltReq != null) { controls.minPolarAngle = Math.min(tiltBase, tiltReq); controls.maxPolarAngle = Math.max(tiltBase, tiltReq); }
  else controls.minPolarAngle = controls.maxPolarAngle = tiltBase;
}
function setView(kind) {
  followWho = null;
  if (kind === "all") { viewTarget = null; followMe = false; setZoom(1); tiltReq = tiltBase; topDown = false; }
  if (kind === "top") { viewTarget = null; followMe = false; setZoom(0.95); tiltReq = 0.36; topDown = true; }
  if (kind === "me") { viewTarget = null; followMe = true; setZoom(0.55 * ACTOR); tiltReq = Math.min(tiltBase, 0.95); topDown = false; }
  applyPolar();
  controls.autoRotate = false; clearTimeout(resumeTimer);
  if (kind === "all") resumeTimer = setTimeout(() => { controls.autoRotate = !REDUCED; }, 5000);
  syncViewBtns(kind);
}
function flyTo(p) {
  viewTarget = new THREE.Vector3(p.x, Math.max(0.35, p.y || 0), p.z);
  followMe = false; followWho = null;
  if (userZoom > 0.62) setZoom(0.55 * ACTOR);
  controls.autoRotate = false; clearTimeout(resumeTimer);
  syncViewBtns(null);
}
addEventListener("nest:view", () => applyPolar());
let tapMode = null, lastTap = null;
const tapPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function groundPoint(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  // 先打真实地形（岛后面高低不平，按 y=0 平面算会偏），打不到再用平面
  groundMeshes ||= tappables.filter((o) => o.userData.what === "ground");
  const th = ray.intersectObjects(groundMeshes, true)[0];
  if (th) return world.worldToLocal(th.point.clone());
  const hit = new THREE.Vector3();
  if (!ray.ray.intersectPlane(tapPlane, hit)) return null;
  return world.worldToLocal(hit);
}
let groundMeshes = null;
addEventListener("pointerup", () => { clearTimeout(holdTimer); if (holding) { stopHold(); downAt = null; } });
renderer.domElement.addEventListener("pointerup", (e) => {
  if (edit) { editUp(); return; }
  if (!downAt || holding) return;
  const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 8;
  downAt = null;
  if (life3d && life3d.inside()) { if (!moved) life3d.tapInside(e); return; }
  if (moved) return;
  if (isleNow) { // 岛上：拉竿 / 点交互物体走过去 / 点地面走过去
    if (isleNow.pull()) return;
    const r = renderer.domElement.getBoundingClientRect();
    const h = isleNow.tap(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    if (!h) return;
    if (h.spot) { goToSpot(h.spot); return; }
    if (h.ground) {
      if (mapMode) { mapMode = false; syncViewBtns(null); }
      const q = isleNow.nav.nearest(h.ground) || h.ground;
      isleNow.walkMe(q);
      dispatchEvent(new CustomEvent("nest:walk", { detail: { x: q.x, z: q.z } }));
    }
    return;
  }
  if (cast && cast.pull()) return;
  // 双击：镜头飞过去（拉近看那一块）
  const nowT = performance.now();
  if (lastTap && nowT - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 36 && !tapMode) {
    lastTap = null;
    const gp = groundPoint(e);
    if (gp) flyTo(gp);
    return;
  }
  lastTap = { t: nowT, x: e.clientX, y: e.clientY };
  if (tapMode) { // 小游戏（藏宝）：点到哪就是岛上能走的哪一点（v20 起高台、沙滩也能藏），不管点中的是树还是装饰
    const p = groundPoint(e);
    if (p) tapMode(walkable(p), { x: e.clientX, y: e.clientY });
    return;
  }
  const hit = pick(e);
  // 连续钓：站在钓点上时，点水面（码头前的海 / 水潭里）= 再甩一竿；点草地 = 收竿回家
  const spot = cast && cast.localSpot();
  if (spot) {
    const gp = spot === "pool" ? groundPoint(e) : null;
    const wantCast = spot === "sea" ? hit && (hit.object.userData.what === "sea" || hit.object.userData.what === "beach")
      : gp && Math.hypot(gp.x - POOL.x, gp.z - POOL.z) < POOL.r + 0.5;
    if (wantCast) {
      W.splash(gp || world.worldToLocal(hit.point.clone()));
      dispatchEvent(new CustomEvent("nest:fish-again", { detail: { spot, x: e.clientX, y: e.clientY } }));
      return;
    }
  }
  if (gameTap(hit)) return;
  if (life3d && life3d.tap(hit, e, ray)) return;
  if (loop3d && loop3d.tap(hit)) return;
  if (!hit) return;
  const what = hit.object.userData.what;
  if (spot && what === "ground") { if (!cast.localBusy()) dispatchEvent(new CustomEvent("nest:fish-leave")); return; }
  if (what === "gacha" || what === "farm" || what === "xmas") { dispatchEvent(new CustomEvent("nest:tap", { detail: { what, x: e.clientX, y: e.clientY } })); return; }
  if (what === "her" || what === "pony") {
    const at = what === "her" ? cast.kittenScreen() : { x: e.clientX, y: e.clientY };
    dispatchEvent(new CustomEvent("nest:tap", { detail: { what, ...at } }));
    return;
  }
  if (what === "beach" && gameOn() && nav.ready() && (window.NEST_WHO === "her" || mood !== "sleep")) { // 游戏模式：沙滩也能走
    const p = walkable(world.worldToLocal(hit.point.clone()));
    if (window.NEST_WHO === "her") { if (cast) cast.walkHer(p); } else dinoGoal(p);
    dispatchEvent(new CustomEvent("nest:walk", { detail: { x: p.x, z: p.z } }));
    return;
  }
  if (what === "sea" || what === "beach") {
    W.splash(world.worldToLocal(hit.point.clone()));
    dispatchEvent(new CustomEvent("nest:tap", { detail: { what: "sea", x: e.clientX, y: e.clientY } }));
    return;
  }
  if (what === "ground") {
    // 谁在看，点草地就让谁的角色走过去：她是小猫，他是小恐龙；位置实时发给对方
    const herSide = window.NEST_WHO === "her" && cast;
    if (!herSide && mood === "sleep") { dispatchEvent(new CustomEvent("nest:tap", { detail: { what: "ground-sleep", x: e.clientX, y: e.clientY } })); return; }
    const p = walkable(world.worldToLocal(hit.point.clone()));
    if (herSide) cast.walkHer(p); else dinoGoal(p);
    dispatchEvent(new CustomEvent("nest:walk", { detail: { x: p.x, z: p.z } }));
    return;
  }
  if (what === "pet") {
    const kinds = window.NEST_MODE === "angry" ? ["hit"] : mood === "sleep" ? ["stir"] : ["jump", "wave", "blush", "spin"];
    react = { kind: kinds[Math.floor(Math.random() * kinds.length)], t0: clock.elapsedTime };
    const h = screenOf(headWorld());
    dispatchEvent(new CustomEvent("nest:tap", { detail: { what: "pet", react: react.kind, x: h.x, y: h.y } }));
    return;
  }
  dispatchEvent(new CustomEvent("nest:tap", { detail: { what, item: hit.object.userData.item, x: e.clientX, y: e.clientY } }));
});

// 草地上能走到的点：限制在平地上（不进河、不上崖、不下海），超出就往岛中心收
// 不能走进去的东西（寻路网格用）：树、床、路灯、花瓶、扭蛋机、小木屋、摆出来的装饰
function navBlockers() {
  const list = [...W.obstacles, { x: tree.position.x, z: tree.position.z, r: 0.5 }, { x: bed.position.x, z: bed.position.z, r: 0.8 * ACTOR }, { x: lamp.position.x, z: lamp.position.z, r: 0.16 }, { x: vase.position.x, z: vase.position.z, r: 0.2 },
    { x: 2.95 * K, z: 1.75 * K, r: 0.42 }, ...[-0.45, 0, 0.45].flatMap(dx => [-0.35, 0.06, 0.47].map(dz =>
      ({ x: HOME.x + dx * HOME.s, z: HOME.z + dz * HOME.s, r: 0.34 * HOME.s }))),
    { x: HOME.x + 0.73 * HOME.s, z: HOME.z, r: 0.39 }, // woodshed
    { x: FARM.x, z: FARM.z, r: 0.9 },
    ...(W.grove || []).map(([x, z]) => ({ x, z, r: 0.32 })), { x: 4.05 * V26, z: -0.15 * V26, r: 0.2 }]; // v26：小树林的树和树桩 // 最后一个：菜地（站在边上照顾，别踩上去）
  for (const g of decor.groups()) if (g.visible && g.parent) list.push(...decor.blockers(g));
  if (loop3d) list.push(...loop3d.blockers());
  const f2 = extras && extras.farm2(); if (f2) list.push(...f2.blockers); // v70：第二块菜地
  return list;
}
let navSig = "";
function syncNavBlockers() {
  const list = navBlockers(), sig = list.map((b) => b.x.toFixed(1) + b.z.toFixed(1)).join();
  if (sig !== navSig) { navSig = sig; nav.setBlockers(list); }
}
// 中间那块平地上的点（藏宝用）
function flatSpot(p) {
  p.y = 0;
  if (p.length() > 3.3 * K) p.setLength(3.3 * K);
  for (let i = 0; i < 12 && Math.abs(W.heightAt(p.x, p.z)) > 0.02; i++) p.multiplyScalar(0.88);
  return p;
}
function walkable(p) {
  if (nav.ready()) { const q = nav.nearest(p); if (q) return q; }
  p.y = 0;
  if (p.length() > 3.3 * K) p.setLength(3.3 * K);
  for (let i = 0; i < 12 && Math.abs(W.heightAt(p.x, p.z)) > 0.02; i++) p.multiplyScalar(0.88);
  return p;
}

/* ---------------------------------------------------------------- loop */
const clock = new THREE.Clock();
const portrait = matchMedia("(orientation: portrait)"), bodyCl = document.body.classList;
const phoneOpen = () => bodyCl.contains("immersive") && !bodyCl.contains("sheet-closed") && portrait.matches;
let phoneWas = false, phoneAt = 0;
let visible = true, last = 0, nextAt = 0, blinkAt = 2, lastT = 0, yawnAt = 6;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);

function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  if (!w || !h) return;
  renderer.setPixelRatio(pixelMode ? 1 / PIXEL : Math.min(devicePixelRatio || 1, QUALITY[quality].dpr));
  renderer.setSize(w, h);
  renderer.domElement.style.imageRendering = pixelMode ? "pixelated" : "auto";
  camera.aspect = w / h;
  if (life3d) life3d.resizeInterior();
  // 让整座岛横向、纵向都放得下：宽屏看高度，竖长屏看宽度；竖长屏（沉浸模式竖着拿）镜头抬高一点，岛在画面里更"立"
  const aspect = w / h, tan = Math.tan(THREE.MathUtils.degToRad(VIEW_FOV / 2)); // 看全岛的距离总按普通视角算（游戏模式是广角）
  const tall = aspect < 0.8;
  baseDist = Math.max(9.2 * K / (2 * tan), (tall ? 10.6 : 11.2) * K / (2 * tan * aspect));
  tiltBase = tall ? 0.98 : 1.13;
  applyPolar();
  narrow = w < 500;
  // v34：游戏模式的镜头距离由 gameCamera 管；以前自适应画质一切换就调 resize，镜头会"嗖"地一下拉到看全岛的远处再飞回来
  if (!document.body.classList.contains("immersive")) {
    const off = camera.position.clone().sub(controls.target).setLength(baseDist);
    camera.position.copy(controls.target).add(off);
  }
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(host);

const tmp = new THREE.Vector3();
const tmpQ = new THREE.Quaternion();
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

function animate(t, dt) {
  if (stick) steer(stick.x, stick.y); // v26 浮动摇杆：按住不动也一直往那个方向走
  W.update(t, dt);
  treeFoliage.tick(t);
  if (treeWind) treeWind.value = t;
  { // v32 环境声：游戏模式里有海浪 / 海鸥 / 虫鸣 / 轻音乐，钓鱼时海浪大一点
    const mp = myPos(), ff = cast && !isleNow ? cast.fishFocus() : null;
    setAmbient({ game: gameOn() && !(life3d && life3d.inside()), sky: skyKind, fishing: !!ff, near: mp ? Math.max(0.2, Math.min(1, (Math.hypot(mp.x, mp.z) - 3) / 5)) : 0.5 });
  }
  if (W.cloudsFor) W.cloudsFor(true); // v32：第三人称镜头看得到天，云一直在
  if (W.setView) { // 海面水纹朝向画面水平；日月慢慢挂到镜头前方偏右的天上（游戏模式）
    const off = camera.position.clone().sub(controls.target), th = Math.atan2(off.x, off.z);
    const f = off.clone().negate().setY(0).normalize().addScaledVector(new THREE.Vector3(Math.cos(th), 0, -Math.sin(th)), 0.1); // 竖屏左右只看得到 ±12°，日月放在正前方偏右一点
    W.setView(th, gameOn(), gameOn() ? Math.atan2(f.x, -f.z) : null, damp(0.6, dt), camera.position.y);
  }
  if (falling) falling(t);
  if (cast) cast.update(t, dt, skyKind, world.worldToLocal(camera.getWorldPosition(new THREE.Vector3())));
  if (extras) extras.update(t, dt);
  if (play) play.update(t, dt);
  // 下雪：商店的"下雪天"、真实天气、圣诞季都走这里。雪、积雪、天色一起变（v97）
  const snowing = snowItem || !!(extras && extras.snowing());
  decor.setSnow(snowing);
  snowfall.update(t, dt, { on: snowing, sky: skyKind, quality, hidden: !!isleNow });
  const grey = isleNow ? 0 : snowfall.k; // 外岛有自己的天，主岛的雪天不带过去
  if (grey !== greyNow) { greyNow = grey; W.setOvercast(grey); if (fogBase) fogBase.copy(scene.fog.color); light(); }
  if (life3d) {
    life3d.update(t, dt);
    if (loop3d) loop3d.update(t, dt);
    const dim = life3d.skyDim(); // 台风天整体压暗
    if (dim || dimNow.k) { dimNow.k += (dim - dimNow.k) * Math.min(1, dt * 1.5); if (Math.abs(dimNow.k) < 0.002) dimNow.k = 0; light(); if (scene.fog) { if (!fogBase) fogBase = scene.fog.color.clone(); scene.fog.color.copy(fogBase).lerp(STORM_FOG, dimNow.k); } }
    else if (fogBase) { scene.fog.color.copy(fogBase); fogBase = null; }
    if (W.sea.material.uniforms.uStorm) W.sea.material.uniforms.uStorm.value = dimNow.k;
  }
  decor.update(t, dt, skyKind === "night" || skyKind === "dusk");
  if (!pet) return;
  const P = pet, sleep = mood === "sleep";
  const since = t - react.t0;

  // ---- 走路（点草地它会跑过去）
  let walking = false;
  if (!sleep) {
    tmp.subVectors(walkTo, P.root.position); tmp.y = 0;
    let dist = tmp.length();
    // 路径上的中间点：到了就换下一个
    while (dist <= 0.08 && dinoPath && dinoPath.length > 1) { dinoPath.shift(); walkTo.copy(dinoPath[0]); tmp.subVectors(walkTo, P.root.position); tmp.y = 0; dist = tmp.length(); }
    if (dist <= 0.05 && dinoPath) dinoPath = null;
    if (nav.ready() && P.root.parent === world) P.root.position.y += (nav.groundY(P.root.position.x, P.root.position.z) - P.root.position.y) * Math.min(1, dt * 14);
    if (dist > 0.05) {
      walking = true;
      // v23：起步慢慢加速、转身按时间平滑（以前一下子满速、按帧转身）
      dinoSpd += ((mood === "tired" ? 0.8 : joyActive ? 1.9 : 1.55) - dinoSpd) * Math.min(1, dt * 7);
      const step = Math.min(dist, dt * dinoSpd);
      P.root.position.addScaledVector(tmp.normalize(), step);
      const yaw = Math.atan2(tmp.x, tmp.z);
      P.root.rotation.y = lerpAngle(P.root.rotation.y, yaw, 1 - Math.exp(-dt * 12));
    } else {
      dinoSpd = 0.3;
      if (arriveCb) { const cb = arriveCb; arriveCb = null; cb(); }
      // 停下来以后慢慢转向镜头（演互动时转向对方）
      const f = faceFn && faceFn();
      const toT = f ? f.clone().sub(P.root.position) : world.worldToLocal(camera.getWorldPosition(new THREE.Vector3())).sub(P.root.position);
      P.root.rotation.y = lerpAngle(P.root.rotation.y, Math.atan2(toT.x, toT.z), f ? 0.12 : 0.04);
    }
  }

  // ---- 身体
  let y = 0, sx = 1, sy = 1, rz = 0, rx = 0, ry = 0;
  if (sleep) {
    const b = Math.sin(t * 1.6) * 0.5 + 0.5;
    sy = 0.97 + b * 0.04; sx = 1 + b * 0.02;
  } else if (walking && P.rig) {
    // v69：走路由骨骼动画来（chars3d.js），不再整个身子蹦
  } else if (walking) {
    y = Math.abs(Math.sin(t * 11 / ACTOR)) * 0.13;
    rz = Math.sin(t * 11 / ACTOR) * 0.08;
  } else if (mood === "tired") {
    const b = Math.sin(t * 1.4) * 0.5 + 0.5;
    sy = 0.93 + b * 0.04; sx = 1.02 + b * 0.02; rx = 0.1;
  } else if (mood === "happy") {
    // v47：开心时不再原地一直蹦（用户嫌多余），改成轻轻左右晃 + 呼吸，比平时稍微欢快一点
    rz = Math.sin(t * 2.2) * 0.07;
    sy = 1 + Math.sin(t * 4.4) * 0.02; sx = 1 - Math.sin(t * 4.4) * 0.008;
  } else {
    rz = Math.sin(t * 1.8) * 0.05;
    sy = 1 + Math.sin(t * 3.6) * 0.015;
  }
  // 生气模式：低着头、身子缩一点（她在气头上）
  if (angry && !sleep) { rx += 0.14; sy *= 0.95; }
  // 点它 / 互动的反应
  const dur = REACT_DUR[react.kind] || 1.2;
  if (since < dur) {
    const k = since / dur;
    if (react.kind === "eat") { const c = Math.abs(Math.sin(since * 14)); sy *= 1 - c * 0.06; sx *= 1 + c * 0.03; y += 0.04; }
    if (react.kind === "hit") { const h = 1 - k; sx *= 1 + 0.35 * h; sy *= 1 - 0.3 * h; rz += react.dir * 0.55 * h; y += Math.sin(k * Math.PI) * 0.15; }
    if (react.kind === "bow") { rx += 0.75 * Math.sin(Math.min(1, since / 0.45) * Math.PI / 2) * (since < 1.4 ? 1 : (dur - since) / (dur - 1.4)); }
    if (react.kind === "love") { y += Math.abs(Math.sin(since * 6)) * 0.25; }
    if (react.kind === "jump") { y += Math.sin(Math.min(1, since / 0.6) * Math.PI) * 0.9; }
    if (react.kind === "spin") { y += Math.sin(Math.min(1, since / 0.7) * Math.PI) * 0.5; ry = ease(since / 0.7) * Math.PI * 2; }
    if (react.kind === "blush") { rz += Math.sin(k * Math.PI * 3) * 0.12; }
    if (react.kind === "stir") { sy *= 1 + Math.sin(k * Math.PI * 4) * 0.04; }
  }
  if (holding) { rz += Math.sin(t * 7) * 0.08; sy *= 0.96; }
  P.body.position.y = y;
  P.body.scale.set(sx, sy, sx);
  P.body.rotation.set(rx, ry, rz);

  // ---- 头：看向手指 / 鼠标（2 秒没动就看镜头）
  let yawT = 0, pitchT = 0;
  if (!sleep) {
    if (pointer.active && performance.now() - pointer.last < 2500) {
      ndc.set(pointer.x, pointer.y);
      ray.setFromCamera(ndc, camera);
      const target = ray.ray.at(camera.position.distanceTo(P.root.getWorldPosition(tmp)) * 0.85, new THREE.Vector3());
      const local = P.body.worldToLocal(target).sub(P.head.position);
      yawT = Math.max(-0.7, Math.min(0.7, Math.atan2(local.x, local.z)));
      pitchT = Math.max(-0.35, Math.min(0.35, -Math.atan2(local.y, Math.hypot(local.x, local.z))));
    } else {
      yawT = idleLook(t);
    }
  }
  if (holding) { pitchT = 0.15; }
  P.head.rotation.y = lerp(P.head.rotation.y, yawT, 0.12);
  P.head.rotation.x = lerp(P.head.rotation.x, pitchT, 0.12);
  P.head.rotation.z = holding ? Math.sin(t * 5) * 0.18 : (mood === "chill" ? Math.sin(t * 0.9) * 0.08 : 0);

  // ---- 表情
  let eyes = "open";
  if (sleep) eyes = since < 0.8 && react.kind === "stir" ? "half" : "sleep";
  else if (holding || mood === "happy") eyes = "happy";
  else if (mood === "tired") eyes = "half";
  else if (angry) eyes = "half";
  if (since < dur && !sleep) {
    if (react.kind === "hit") eyes = since < 0.25 ? "wide" : "sleep";
    else if (react.kind === "bow") eyes = "sleep";
    else eyes = since < 0.35 && react.kind !== "eat" && react.kind !== "love" ? "wide" : "happy";
  }
  if (!sleep && eyes !== "happy" && t > blinkAt) { eyes = "sleep"; if (t > blinkAt + 0.13) blinkAt = t + 2 + Math.random() * 3.5; }
  // 累的时候偶尔打哈欠
  let yawning = false;
  if (mood === "tired" && !holding) {
    if (t > yawnAt) { yawning = true; eyes = "sleep"; if (t > yawnAt + 1.6) yawnAt = t + 6 + Math.random() * 6; }
  }
  P.setEyes(eyes);
  P.yawn.visible = yawning;
  if (react.kind === "eat" && since < dur) { P.yawn.visible = true; P.yawn.scale.setScalar(0.3 + Math.abs(Math.sin(since * 14)) * 0.9); }
  if (yawning) P.yawn.scale.setScalar(0.6 + Math.sin(Math.min(1, (t - yawnAt) / 1.6) * Math.PI) * 0.8);
  P.blushMat.opacity = holding || (react.kind === "blush" && since < 2) ? 0.95 : 0.55;

  // ---- 手、耳朵、尾巴
  const waving = react.kind === "wave" && since < 1.6;
  P.arms.forEach((a, i) => {
    const s = i ? 1 : -1;
    const base = s * (kind === "cat" ? 0.25 : 0.35);
    if (waving && i === 1) a.rotation.z = 2.4 + Math.sin(t * 14) * 0.4;
    else if (mood === "happy" && !sleep && walking) a.rotation.z = base + s * (0.3 + Math.sin(t * 8 + i) * 0.25);
    else if (mood === "happy" && !sleep) a.rotation.z = lerp(a.rotation.z, base + s * (0.12 + Math.sin(t * 2.2 + i) * 0.06), 0.15); // 站着：手轻轻摆
    else a.rotation.z = lerp(a.rotation.z, base, 0.2);
  });
  P.ears.forEach((e, i) => {
    const twitch = Math.sin(t * 0.7 + i * 2) > 0.97 ? 0.25 : 0;
    e.rotation.x = mood === "tired" || sleep ? 0.35 : -twitch;
  });
  const wag = mood === "happy" || holding ? 7 : 2.2;
  P.tail.rotation.y = Math.sin(t * wag) * (sleep ? 0.08 : 0.35);

  // ---- 鼻涕泡、汗滴
  if (sleep) {
    const camLocal = bed.worldToLocal(camera.getWorldPosition(new THREE.Vector3()));
    if (Math.abs(camLocal.z) > 1.5) lieSide = camLocal.z > 0 ? 1 : -1;
    P.root.quaternion.slerp(tmpQ.copy(bedQ).multiply(LIE[lieSide]), 0.04);
    const b = (t * 0.45) % 1;
    const popped = react.kind === "stir" && since < 1.5;
    P.bubble.visible = !popped;
    P.bubble.scale.setScalar(0.4 + Math.sin(b * Math.PI) * 1.2);
  }
  P.sweat.visible = (mood === "tired" || angry) && !sleep;
  if (P.sweat.visible) P.sweat.position.y = 0.2 + Math.sin(t * 2.5) * 0.03;

  // ---- 水晶
  const head = headWorld();
  world.worldToLocal(head);
  crystalWrap.visible = !gameOn(); // v32：游戏模式里头顶不挂水晶（以前是手环电量，现在只是装饰）
  crystalWrap.position.set(head.x - 0.1, head.y + (sleep ? 0.55 : 0.68) * ACTOR + Math.sin(t * 2) * 0.06, head.z - 0.16);
  crystal.rotation.y = t * 1.2;

  // ---- 花
  for (const x of flowerList) {
    x.open += (x.target - x.open) * 0.05;
    x.bloom.scale.setScalar(Math.max(0.001, x.open));
    x.bud.visible = x.open < 0.5;
    x.f.rotation.z = Math.sin(t * 1.5 + x.f.userData.phase) * 0.08;
  }


  // ---- Zzz / 星星 / 爱心
  zzz.forEach((s, i) => {
    s.visible = sleep;
    if (!sleep) return;
    const p = (t * 0.32 + i / 3) % 1;
    s.position.set(head.x + 0.2 + p * 0.4, head.y + 0.2 + p * 0.8, head.z + 0.07);
    s.material.opacity = Math.sin(p * Math.PI);
    s.scale.setScalar((0.15 + p * 0.17) * ACTOR);
  });
  sparks.forEach((s, i) => {
    s.visible = mood === "happy";
    if (!s.visible) return;
    const a = t * 0.8 + (i / sparks.length) * Math.PI * 2;
    s.position.set(P.root.position.x + Math.cos(a) * 0.75, 0.3 + (i % 3) * 0.3 + Math.sin(t * 2 + i) * 0.07, P.root.position.z + Math.sin(a) * 0.75);
    const tw = Math.sin(t * 4 + i * 1.7) * 0.5 + 0.5;
    s.material.opacity = tw; s.scale.setScalar(0.11 + tw * 0.1);
  });
  if ((holding || (react.kind === "love" && since < dur)) && t - holdHeartTimer > 0.35) {
    holdHeartTimer = t;
    const s = floatHearts.find((h) => t - h.userData.t0 > 1.4);
    if (s) { s.userData.t0 = t; s.userData.dx = (Math.random() - 0.5) * 0.6; }
  }
  floatHearts.forEach((s) => {
    const p = (t - s.userData.t0) / 1.4;
    s.visible = p >= 0 && p < 1;
    if (!s.visible) return;
    s.position.set(head.x + s.userData.dx * 0.65, head.y + 0.25 + p * 0.6, head.z + 0.13);
    s.material.opacity = Math.sin(p * Math.PI);
    s.scale.setScalar(0.15 + p * 0.08);
  });
}
function lerpAngle(a, b, k) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * k;
}

let takeover = null; // v92 鱼王对决：借用这个 renderer 画自己的场景，小岛先停着
function loop(now) {
  requestAnimationFrame(loop);
  if (takeover) { if (document.hidden || now < nextAt - 2) return; nextAt = Math.max(nextAt + 1000 / 60, now - 1000 / 60); const d = (now - last) / 1000; last = now; qGrace = now + 1500; lastT = clock.getElapsedTime(); takeover(Math.min(0.05, d)); return; }
  if (!visible || document.hidden) return;
  // v37：以前"最多 45fps"是隔帧跳——60Hz 手机上实际只有 30fps、120Hz 上 40fps 还忽快忽慢。
  // 现在按 60fps 的节拍取帧：60Hz 屏每帧都画，120Hz 隔一帧画一次，90Hz 三帧画两帧（平均 60）。
  if (!PERF_MAX) {
    if (now < nextAt - 2) return;
    nextAt = Math.max(nextAt + 1000 / 60, now - 1000 / 60);
  }
  // v52 小岛手机（竖屏游戏模式）：开 / 合的那 0.4 秒 3D 先停一停，动画独占主线程和 GPU；开着的时候 3D 在后面降到 20fps
  //（手机挡住了大半个画面，旁边一圈压暗了），滑动、切页才跟得上 120Hz 的屏
  const ph = phoneOpen();
  if (ph !== phoneWas) { phoneWas = ph; phoneAt = now; }
  if (phoneAt && now - phoneAt < 420) { qGrace = now + 1500; return; }
  if (ph && now - last < 1000 / 20) return;
  if (window.NEST_REEL && window.NEST_REEL.active() && now - last < 1000 / 31) return; // 收线小游戏时 3D 降到 30fps，把手机让给小游戏（v72：以前 12fps，后面的海和角色一卡一卡的）
  if (ph || (window.NEST_REEL && window.NEST_REEL.active())) qGrace = now + 1500; // 故意降帧的时候别让自动画质以为"扛不住"而降档
  const gap = now - last;
  last = now;
  const t = clock.getElapsedTime();
  const dt = Math.min(0.1, t - lastT);
  lastT = t;
  if (warming) return; // 正在后台编新着色器：这几帧先不画
  if (window.NEST_KINGS) window.NEST_KINGS.tick(t, dt); // v92：漂流瓶、香气、锦鲤池里的搭档
  if (life3d && life3d.inside()) { if (CLASSIC) lookSet.set(true); life3d.renderInside(t, dt); adapt(gap, now); return; } // 在小木屋里：只画室内
  const c0 = performance.now();
  animate(REDUCED ? 0 : t, dt);
  if (!rise) batcher.tick(t);
  focusCamera();
  controls.update();
  const c1 = performance.now();
  balanceLights();
  if (!isleNow && batcher.done) rigid.tick(now); // 等静态合批先做完，免得两边抢同一批零件
  if (!REDUCED) tickChars(t, dt); // v69：角色的骨骼动画
  if (isleNow) { // 在远方小岛上：只画那座岛（v20）
    isleNow.update(t, dt, camera.getWorldPosition(new THREE.Vector3()));
    oldLight.hemi.intensity = SKY[skyKind].hemi[2] * (hemi.intensity / lightBase.hemi); oldLight.sun.intensity = SKY[skyKind].sun[1] * (sun.intensity / lightBase.sun); // 台风压暗照样跟着走
    oldLight.fog.color.copy(scene.fog.color);
    const S = CLASSIC || paint ? oldLight : { hemi, sun, fill, fog: scene.fog };
    isleNow.syncLights({ hemi: S.hemi, sun: S.sun, fill: S.fill, fog: S.fog, quality, shadow: QUALITY[quality].shadow, shadowK: SKY[skyKind].shadow, night: skyKind === "night" ? 1 : skyKind === "dusk" ? 0.4 : 0 });
    camera.updateMatrixWorld();
    const exposure = renderer.toneMappingExposure;
    if (paint) renderer.toneMappingExposure = SKY[skyKind].exp;
    drawMain(isleNow.scene);
    renderer.toneMappingExposure = exposure;
  } else if (rise) drawRise(gap, now);
  else drawMain();
  syncTags();
  syncNear();
  if (PERF) perfTick(gap, c1 - c0, performance.now() - c1);
  adapt(gap, now);
}

// 自动画质：连续两段（每段 3 秒）实际帧率低于 24，就降一档。只降不升（避免来回跳）；
// 记在本机，下次打开从"上次那档往回升一档"开始，重新试一下。像素模式是用户自己选的，不管。
const QUALITY = [
  { dpr: 2, shadow: 2048, bloom: true },
  { dpr: 1.5, shadow: 1536, bloom: true },
  { dpr: 1.25, shadow: 1024, bloom: true },
  { dpr: 1, shadow: 0, bloom: false },
];
// 画主岛（v71）：开着泛光就先画进贴图再合成，最低档 / 像素模式 / ?nobloom 直接画到屏幕，颜色一样只是没有光晕
const bloom = CLASSIC || params.has("nobloom") ? null : createBloom(renderer);
// Use the actual render camera for overview, photos and normal play.
if (paint) scene.onBeforeRender = (r, sc, cam) => {
  W.cull(cam, quality);
  syncFlowers(cam);
};
function drawMain(sc = scene, cam = camera) {
  lookSet.set(false);
  if (paint) {
    paint.mainView.value = sc === scene;
    if (sc === scene && pet) paint.character.value.copy(pet.root.position);
  } else if (sc === scene) {
    W.cull(cam);
    syncFlowers(cam);
  }
  const b = SKY[skyKind].bloom;
  if (bloom && b && QUALITY[quality].bloom && !pixelMode) bloom.render(sc, cam, b[0], b[1]);
  else renderer.render(sc, cam);
}
// 小木屋室内（v75）：灯光不跟天色走，用自己的曝光
function drawInside(sc, cam) {
  if (paint) paint.mainView.value = false;
  lookSet.set(false);
  const e = renderer.toneMappingExposure; renderer.toneMappingExposure = 0.8;
  if (bloom && QUALITY[quality].bloom && !pixelMode) bloom.render(sc, cam, 0.26, 0.86); else renderer.render(sc, cam);
  renderer.toneMappingExposure = e;
}
let quality = Math.max(0, Math.min(QUALITY.length - 1, (parseInt(store.get("nest.q"), 10) || 0) - 1));
if (params.has("q")) quality = Math.max(0, Math.min(QUALITY.length - 1, parseInt(params.get("q"), 10) || 0));
let qWin = { n: 0, t0: 0, bad: 0 }, qGrace = performance.now() + 6000;
function applyQuality(doResize = true) {
  const q = QUALITY[quality];
  if (q.shadow) {
    sun.castShadow = true;
    if (sun.shadow.mapSize.x !== q.shadow) {
      sun.shadow.mapSize.set(q.shadow, q.shadow);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    }
  } else sun.castShadow = false;
  if (doResize) resize();
}
let qGood = 0, qUpAt = 0, qNoUp = false;
function adapt(gap, now) {
  if (pixelMode || PERF_MAX || params.has("q")) return;
  if (gap > 250 || now < qGrace) { qWin = { n: 0, t0: now, bad: qWin.bad }; return; } // 刚回到页面 / 刚加载（编译 shader）不算
  if (!qWin.t0) qWin.t0 = now;
  qWin.n++;
  if (now - qWin.t0 < 3000) return;
  const fps = (qWin.n * 1000) / (now - qWin.t0);
  qWin.bad = fps < 24 ? qWin.bad + 1 : 0;
  qGood = fps >= 52 ? qGood + 1 : 0;
  qWin.n = 0; qWin.t0 = now;
  if (qWin.bad >= 2 && quality < QUALITY.length - 1) {
    if (now - qUpAt < 30000) qNoUp = true; // 刚升上去就扛不住：这次打开不再往上升
    quality++; qWin.bad = 0; qGood = 0; qGrace = now + 4000;
    store.set("nest.q", String(quality));
    applyQuality();
  } else if (qGood >= 4 && quality > 0 && !qNoUp) {
    // v37：以前只降不升（降到低档就一直低）。现在连续 12 秒稳在 52fps 以上就升一档，升了扛不住会再降回来
    quality--; qGood = 0; qUpAt = now; qGrace = now + 4000;
    store.set("nest.q", String(quality + 1));
    applyQuality();
  }
}
if (quality) applyQuality(false); // 上次在这台设备上降过档（尺寸等文件末尾的 resize() 统一设）

// ?perf：右上角显示帧率 / 绘制次数 / 三角形数（?perf=max 不限 45fps，看极限）。平时不开，零开销。
const PERF = params.has("perf"), PERF_MAX = params.get("perf") === "max";
if (PERF) { window.__scene = scene; window.__nav = nav; window.__renderer = renderer; window.__camera = camera; window.__controls = controls; window.__THREE = THREE; window.__isle = () => isleNow; window.__snow = snowfall; window.__go = (id) => goToSpot(id); window.__spots = () => hotspots().map((h) => [h.id, +h.at.x.toFixed(2), +h.at.z.toFixed(2)]); window.__pet = () => pet; window.__me = () => { const p = myLocal(); return p && [+p.x.toFixed(2), +p.z.toFixed(2)]; }; } // 只在 ?perf 下暴露，方便在控制台拆分开销
let perfBox = null, perfAcc = { n: 0, gap: 0, js: 0, rd: 0 };
function perfTick(gap, js, rd) {
  const a = perfAcc;
  a.n++; a.gap += gap; a.js += js; a.rd += rd;
  if (a.n < 30) return;
  const i = renderer.info, m = { meshes: 0, visible: 0 };
  scene.traverse((o) => { if (o.isMesh || o.isPoints || o.isSprite || o.isLine) { m.meshes++; if (o.visible) m.visible++; } });
  window.__perf = {
    fps: +(1000 / (a.gap / a.n)).toFixed(1), jsMs: +(a.js / a.n).toFixed(2), renderCpuMs: +(a.rd / a.n).toFixed(2),
    calls: i.render.calls, tris: i.render.triangles, programs: i.programs.length,
    geometries: i.memory.geometries, textures: i.memory.textures, objects: m.meshes,
    px: [renderer.domElement.width, renderer.domElement.height], dpr: renderer.getPixelRatio(), quality, batch: batcher.stats, rigid: { ...rigid.stats },
  };
  if (!perfBox) { perfBox = document.createElement("pre"); perfBox.style.cssText = "position:absolute;top:6px;right:6px;margin:0;padding:4px 6px;font:10px/1.3 monospace;background:#0009;color:#fff;border-radius:6px;pointer-events:none;z-index:5"; host.appendChild(perfBox); }
  const p = window.__perf;
  perfBox.textContent = `${p.fps} fps  js ${p.jsMs}ms  render ${p.renderCpuMs}ms\ncalls ${p.calls}  tris ${(p.tris / 1000).toFixed(0)}k\nprog ${p.programs}  geo ${p.geometries}  tex ${p.textures}  obj ${p.objects}\nq${quality} dpr ${p.dpr}  batch ${p.batch ? p.batch.meshes + "→" + p.batch.draws : "…"}  rigid ${p.rigid.parts}→${p.rigid.draws}`;
  perfAcc = { n: 0, gap: 0, js: 0, rd: 0 };
}

// 镜头：平时是全景慢慢转；钓鱼时转到码头的斜侧面；两只角色互动 / 扭蛋 / 浇水时推近成特写，结束后再慢慢退回去
const DOCK_VIEW = Math.atan2(-DOCK.dir.z + 0.7 * DOCK.dir.x, DOCK.dir.x + 0.7 * DOCK.dir.z);
const baseTarget = controls.target.clone(), dockTarget = DOCK.base.clone().lerp(DOCK.tip, 0.55).setY(0.2), poolTarget = new THREE.Vector3(POOL.x, 0.35, POOL.z);
let baseDist = 16, narrow = false, focusReq = null, wasActive = false;
function setFocus(get, dist = 7.5, sec = 0) {
  focusReq = { get: typeof get === "function" ? get : () => get, dist, until: sec ? performance.now() + sec * 1000 : Infinity };
}
function clearFocus() { focusReq = null; }
// 游戏模式（v19，全屏时）：镜头像《动森》——从固定方向斜俯视、跟着自己的角色；单指拖看看别处，松手 3.5 秒后回到自己身上；
// 双指捏远近，↺ ↻ 每次转 45°，🗺 看全岛。钓鱼、互动、事件可以临时借用镜头，结束后回到自己身上。
const gameOn = () => document.body.classList.contains("immersive");
const GAME_DIST = 31, GAME_PH = 0.86; // 默认距离 = 31 × 0.55 ≈ 17：角色大约占屏幕高度的 1/8
let gameYaw = 0, mapMode = false, lastPanAt = 0;
function myActor() {
  if (isleNow) return isleNow.me.root;
  if (window.NEST_WHO === "her") return cast ? cast.kitten.root : null;
  return pet ? pet.root : null;
}
function myPos() { const a = myActor(); return a ? a.getWorldPosition(new THREE.Vector3()) : null; }
// v23 镜头手感（往《动森》靠）：
//   - 所有过渡按时间做阻尼（以前按帧，手机掉帧时又慢又顿）；
//   - 互动 / 事件 / 钓鱼不再大幅推近：最多近 18%，中心挪过去就好；
//   - 镜头往角色前方多看一点（角色在画面偏下），走起来再往前带一点；
//   - 拉近时视角放低（像站在旁边看），拉远时更俯视；
//   - 单指拖动看别处：一走路马上回来，不走 2.5 秒后回来。
let camLast = 0;
const camVel = new THREE.Vector3(), camPrevMe = new THREE.Vector3();
const damp = (rate, dt) => 1 - Math.exp(-rate * dt);
let skyReq = null; // v25：雪岛看极光时，镜头抬起来看几秒天空
function skyLook(sec = 7) { skyReq = { until: performance.now() + sec * 1000 }; controls.maxPolarAngle = 1.7; }
// v31 第三人称：广角（48°）+ 离角色近（默认 ~9）+ 低机位（默认俯角 ~25°，能看到海平线和天空），
// 镜头慢慢转到角色走的方向后面（往镜头这边走时不转，免得画面翻过来），前面有高台 / 山坡挡着就自动抬高。
// 双指捏：拉近 = 更低更像站在旁边，拉远 = 越来越俯视（最远接近以前的斜俯视）。
const TP_FOV = 48, VIEW_FOV = 32;
// v47 待机：头慢慢小幅摆，大约每 8 秒往一边张望一下（左右轮流）
function idleLook(t, amp = 0.15) {
  const c = t % 8, side = Math.floor(t / 8) % 2 ? 1 : -1;
  const g = c > 5 && c < 7 ? Math.sin(((c - 5) / 2) * Math.PI) : 0;
  return Math.sin(t * 0.4) * amp + side * 0.55 * g * g;
}
window.NEST_IDLE_LOOK = idleLook;
function tpParams() {
  const zk = Math.max(0, Math.min(1, (userZoom - ZOOM_MIN) / (ZOOM_MAX - ZOOM_MIN)));
  return { dist: (8 + 16 * Math.pow(zk, 1.2)) * (ACTOR + (1 - ACTOR) * zk ** 3), ph: Math.PI / 2 - (0.3 + 0.5 * zk), zk };
}
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// 角色身后那条线上地形最高处要多高的仰角才能越过去
function clearPh(t, th, dist, ph) {
  if (isleNow) return ph;
  let elev = Math.PI / 2 - ph;
  const sx = Math.sin(th), sz = Math.cos(th);
  for (let i = 1; i <= 10; i++) {
    const d = (dist * Math.cos(elev) * i) / 10, h = W.heightAt(t.x + sx * d, t.z + sz * d);
    const need = Math.atan2(h + 0.5 - t.y, d);
    if (need > elev) elev = need;
  }
  return Math.PI / 2 - Math.min(elev, 1.25);
}
let snowSet = -1;
function setFov(want, dt) {
  const sk = want === TP_FOV ? 0.7 : 1;
  if (sk !== snowSet) { snowSet = sk; import("./weather3d.js?v=99").then((m) => m.setSnowScale(snowSet)).catch(() => {}); }
  if (Math.abs(camera.fov - want) < 0.05) { if (camera.fov !== want) { camera.fov = want; camera.updateProjectionMatrix(); } return; }
  camera.fov += (want - camera.fov) * damp(3, dt);
  camera.updateProjectionMatrix();
}
function gameCamera(ff) {
  const now = performance.now(), dt = Math.min(0.1, camLast ? (now - camLast) / 1000 : 1 / 45);
  camLast = now;
  const tp = tpParams();
  let wantT, wantD = tp.dist, wantPh = tp.ph, rate = 5, fov = TP_FOV, clear = true;
  const m = myPos();
  if (m) { if (camPrevMe.lengthSq()) camVel.lerp(m.clone().sub(camPrevMe).divideScalar(Math.max(dt, 1e-3)).setY(0), damp(3, dt)); camPrevMe.copy(m); }
  if (camVel.length() > 4) camVel.setLength(4); // 传送（坐船、进出屋）别把镜头甩飞
  const fwd = new THREE.Vector3(-Math.sin(gameYaw), 0, -Math.cos(gameYaw)); // 屏幕"往上"在地面上的方向
  const moving = camVel.length() > 0.25;
  if (skyReq && now > skyReq.until) { skyReq = null; applyPolar(); }
  if (skyReq && m) { wantT = m.clone().addScaledVector(fwd, 2.5).add(new THREE.Vector3(0, 1.2, 0)); wantPh = 1.35; wantD = 13; rate = 2.2; fov = VIEW_FOV; clear = false; } // 看极光
  else if (mapMode) { wantT = baseTarget; wantD = baseDist * 0.82; wantPh = 0.5; rate = 3; fov = VIEW_FOV; clear = false; }
  else if (ff) { // v32 钓鱼：从人的侧后方、低低地朝水面和天边看（日月挂在前方，倒影光带朝着镜头铺过来），人在画面左下角
    const bob = ff === "pool" ? poolTarget.clone() : DOCK.bobber.clone();
    const out = m ? bob.clone().sub(m).setY(0) : DOCK.dir.clone().setY(0);
    if (out.lengthSq() < 1e-4) out.copy(DOCK.dir).setY(0);
    out.normalize();
    if (!(look && look.on) && now - lookAt > 2500) gameYaw = lerpAngle(gameYaw, Math.atan2(-out.x, -out.z) + 0.3, damp(1.2, dt));
    const sea = ff !== "pool";
    wantT = m ? m.clone().addScaledVector(out, sea ? 3.5 : 1.6) : bob;
    wantT.y = m ? m.y + (sea ? 1.3 : 0.9) : 0.3;
    wantD = sea ? 12.5 : 8; wantPh = sea ? 1.36 : 1.15; rate = 2.5; clear = !sea;
  } else if (focusReq && focusReq.get()) { // 互动 / 事件：中心挪过去
    const p = focusReq.get(); wantT = new THREE.Vector3(p.x, Math.max(0.5, p.y + 0.3), p.z); wantD = tp.dist * 1.05; rate = 3.5;
  } else if (viewTarget && !moving && now - lastPanAt < 2500) wantT = viewTarget;
  else if (followWho && followWho !== (window.NEST_WHO === "her" ? "her" : "me") && !moving && now - findAt < 6000) { const k = followWho === "her" ? cast && cast.kittenHead() : pet && headWorld(); wantT = k ? new THREE.Vector3(k.x, Math.max(0.5, k.y), k.z) : baseTarget; }
  else {
    // v42：游戏模式里"找对方"只看一会儿（6 秒或自己一走动），之后镜头回到自己身上，不再一直钉在对方那儿
    if (followWho) { followWho = null; syncViewBtns(null); }
    viewTarget = null;
    // 看向角色头顶稍前一点：角色在画面中间偏下，前方留出空间
    wantT = m ? m.clone().add(new THREE.Vector3(0, (1.1 + 0.4 * tp.zk) * ACTOR, 0)).addScaledVector(fwd, (0.9 + 1.6 * tp.zk) * ACTOR).addScaledVector(camVel, 0.22) : baseTarget;
    // 慢慢转到走路方向的后面；v44：手动转过视角（或手指还按着在转）就先不自动转，2.5 秒后再在 1.5 秒里慢慢恢复
    const yieldK = look && look.on ? 0 : Math.max(0, Math.min(1, (now - lookAt - 2500) / 1500));
    if (moving && m && yieldK > 0) {
      const d = wrapA(Math.atan2(camVel.x, camVel.z) + Math.PI - gameYaw);
      if (Math.abs(d) < 2.3) gameYaw += d * damp(0.7, dt) * Math.min(1, camVel.length() / 1.5) * yieldK;
    }
  }
  if (!ff && !mapMode && !skyReq) wantPh = Math.max(0.3, Math.min(1.45, wantPh + pitchAdj)); // v44 手动抬头 / 低头
  setFov(fov, dt);
  controls.autoRotate = false;
  const off = camera.position.clone().sub(controls.target);
  let r = off.length(), ph = Math.acos(Math.max(-1, Math.min(1, off.y / r))), th = Math.atan2(off.x, off.z);
  th = lerpAngle(th, gameYaw, damp(5, dt));
  controls.target.lerp(wantT, damp(rate, dt));
  r += (wantD - r) * damp(3.5, dt);
  if (clear) wantPh = clearPh(controls.target, th, r, wantPh);
  ph += (wantPh - ph) * damp(wantPh < ph ? 6 : 3.5, dt); // 要抬高（躲地形）时快一点
  camera.position.copy(controls.target).add(new THREE.Vector3(Math.sin(ph) * Math.sin(th), Math.cos(ph), Math.sin(ph) * Math.cos(th)).multiplyScalar(r));
}
function enterGame(on) {
  controls.enableRotate = !on;
  mapMode = false; viewTarget = null; followWho = null; topDown = false; tiltReq = null; pitchAdj = 0; look = null;
  if (on) { setZoom(0.62); controls.autoRotate = false; } // v31：第三人称，默认离角色 ~9
  else { setZoom(1); resumeTimer = setTimeout(() => { controls.autoRotate = !REDUCED; }, 3000); }
  applyPolar();
  syncViewBtns(null);
  sceneEl.classList.toggle("game", on);
  if (on) camera.layers.disable(2); else camera.layers.enable(2);
}
addEventListener("nest:view", (e) => { const on = !!(e.detail && e.detail.immersive); enterGame(on); if (!on && isleNow) dispatchEvent(new CustomEvent("nest:isle", { detail: { act: "home", isle: isleNow.kind } })); });
function focusCamera() {
  const ff = cast && !isleNow ? cast.fishFocus() : null, fishing = !!ff;
  if (focusReq && performance.now() > focusReq.until) focusReq = null;
  if (edit) { wasActive = true; return; }
  if (gameOn() && !topDown) { gameCamera(ff); return; }
  setFov(VIEW_FOV, 0.1);
  let wantT = baseTarget, wantD = baseDist, wantTh = null;
  if (ff === "pool") { wantT = poolTarget; wantD = baseDist * 0.62; }
  else if (fishing) { wantT = dockTarget; wantD = baseDist * 0.8; wantTh = DOCK_VIEW; }
  else if (focusReq) {
    const p = focusReq.get();
    if (p) { wantT = new THREE.Vector3(p.x, Math.max(0.35, p.y), p.z); wantD = Math.max(focusReq.dist * (narrow ? 1.3 : 1) * 1.6, baseDist * 0.45); } // v23：互动特写别推得太近
  }
  let follow = false;
  if (!fishing && !focusReq) {
    wantD = baseDist * userZoom;
    if (viewTarget) { wantT = viewTarget; follow = true; }
    // 拉近了（或者点了"跟着我"）：镜头跟着自己的角色（他是小恐龙，她是小猫），越近跟得越紧
    else if (userZoom < 0.8 || followMe) {
      const who = followWho || (window.NEST_WHO === "her" ? "her" : "me");
      const k = who === "her" ? cast && cast.kittenHead() : pet && pet.root.getWorldPosition(new THREE.Vector3());
      if (k) { follow = true; wantT = new THREE.Vector3(k.x, Math.max(0.42, k.y - 0.25), k.z).lerp(baseTarget, followMe ? 0 : Math.max(0, (userZoom - 0.4) / 0.4) * 0.5); }
    }
  }
  const active = fishing || !!focusReq || follow;
  if (active) { controls.autoRotate = false; clearTimeout(resumeTimer); }
  const off = camera.position.clone().sub(controls.target);
  let r = off.length();
  let ph = Math.acos(Math.max(-1, Math.min(1, off.y / r)));
  if (tiltReq != null) { ph += (tiltReq - ph) * 0.06; if (Math.abs(ph - tiltReq) < 0.004) { ph = tiltReq; tiltReq = null; applyPolar(); } }
  ph = Math.max(controls.minPolarAngle, Math.min(controls.maxPolarAngle, ph));
  let th = Math.atan2(off.x, off.z);
  if (wantTh != null) th = lerpAngle(th, wantTh, 0.03);
  controls.target.lerp(wantT, active ? 0.07 : 0.035);
  r += (wantD - r) * (active ? 0.07 : 0.035);
  camera.position.copy(controls.target).add(new THREE.Vector3(Math.sin(ph) * Math.sin(th), Math.cos(ph), Math.sin(ph) * Math.cos(th)).multiplyScalar(r));
  if (wasActive && !active && userZoom > 0.98 && !viewTarget && !topDown) resumeTimer = setTimeout(() => { controls.autoRotate = !REDUCED; }, 4000);
  wasActive = active;
}

/* ---------------------------------------------------------------- 视角按钮：全景 / 俯视 / 跟着我 */
const viewBox = document.createElement("div");
viewBox.className = "view-chips";
viewBox.innerHTML = `<button type="button" data-view="all" title="全景">🏝</button><button type="button" data-view="top" title="俯视 / 地图">🗺</button><button type="button" data-view="me" title="跟着我">🎯</button><button type="button" data-view="find" title="找对方">🔍</button><button type="button" data-view="rotl" title="向左转">↺</button><button type="button" data-view="rotr" title="向右转">↻</button>`;
sceneEl.appendChild(viewBox);
viewBox.addEventListener("click", (e) => {
  const b = e.target.closest("[data-view]"); if (!b) return;
  const k = b.dataset.view;
  if (k === "find") findWho(window.NEST_WHO === "her" ? "me" : "her");
  else if (k === "rotl" || k === "rotr") gameYaw += (k === "rotl" ? -1 : 1) * Math.PI / 4;
  else if (k === "top" && gameOn()) { mapMode = !mapMode; viewTarget = null; followWho = null; syncViewBtns(mapMode ? "top" : null); }
  else setView(k);
});
function syncViewBtns(k) { viewBox.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.view === k)); }

/* ---------------------------------------------------------------- buttons */
const btn = document.getElementById("px-toggle");
function syncBtn() { if (btn) btn.textContent = pixelMode ? "像素" : "高清"; }
if (btn) btn.addEventListener("click", () => { pixelMode = !pixelMode; store.set("nest.pixel", pixelMode ? "px" : "hd"); syncBtn(); resize(); });
syncBtn();
document.querySelectorAll("[data-species]").forEach((b) => b.addEventListener("click", () => {
  if (b.dataset.species === kind) return;
  setSpecies(b.dataset.species);
  react = { kind: "jump", t0: clock.elapsedTime };
}));

/* ---------------------------------------------------------------- 她的小猫 + 小马、钓鱼（cast3d.js，加载失败也不影响别的） */
let lastHer = null;
let cast = null, extras = null, play = null, life3d = null, loop3d = null, lastLife = null, lastBook = {};
const dinoApi = {
  root: () => pet.root, parts: () => pet, scale: () => PET_SCALE, home: () => home.clone(),
  sleeping: () => mood === "sleep",
  react: (k) => { react = { kind: k, t0: clock.elapsedTime, dir: Math.random() < 0.5 ? -1 : 1 }; },
  face: (fn) => { faceFn = fn; },
  go: (p) => new Promise((res) => {
    if (mood === "sleep") { res(); return; }
    dinoGoal(p); arriveCb = res;
  }),
};
const castReady = import("./cast3d.js?v=99").then(({ createCast }) => {
  cast = createCast({ world, toon, outlined, tag, W, DOCK, SEA_Y, dino: dinoApi, textSprite, screenOf, setFocus, clearFocus, nav, precompile: (o) => { try { renderer.compileAsync(o, camera, scene).catch(() => {}); } catch (e) { /* 编不了就到时候再编 */ } }, bed: { root: bed, slot: bedSlot } });
  if (lastHer) cast.setState(lastHer); // 场景加载好之前就收到的在线 / 睡觉状态，别丢
  castActors.push(cast.kitten.root, cast.pony.root);
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__cast = cast; // 本地测试用
  castShadows();
  setTimeout(() => dispatchEvent(new Event("nest:castready")), 0); // social.js 马上把在线 / 睡觉状态喂进来，免得小猫先往床上走
  return cast;
}).catch((e) => { console.warn("cast3d", e); return null; });

/* ---------------------------------------------------------------- v18 找人：名牌、透视轮廓、屏幕边上的箭头、「找她」 */
// 透视轮廓：角色本体写模板值 1（而且排在别的不透明物体之后画，所以只有真正露出来的像素才写）；
// 再给最大的几块身体挂一层"只在被挡住的地方画"的半透明色块（深度比别人远 + 模板不是 1）
const xrayMats = [];
function xray(root, color) {
  const meshes = [];
  root.traverse((o) => {
    if (o.userData.xray) return;
    if (!o.isMesh || !o.material || o.material.side === THREE.BackSide) return;
    for (const m of [].concat(o.material)) Object.assign(m, { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp });
    o.renderOrder = 5;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    meshes.push(o);
  });
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5, depthWrite: false, depthFunc: THREE.GreaterDepth, fog: false,
    stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilWriteMask: 0 });
  xrayMats.push(mat); // v90：小岛还在水下时不画，不然会透过海面看到两个人的影子
  const wr = (o) => { const sc = new THREE.Vector3(); o.getWorldScale(sc); return o.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z); };
  meshes.sort((a, b) => wr(b) - wr(a)).slice(0, 8).forEach((o) => {
    if (o.children.some((c) => c.userData.xray)) return;
    const x = o.isSkinnedMesh ? new THREE.SkinnedMesh(o.geometry, mat) : new THREE.Mesh(o.geometry, mat);
    if (o.isSkinnedMesh) { x.bind(o.skeleton, o.bindMatrix); x.boundingSphere = o.boundingSphere; }
    x.userData.xray = true; x.renderOrder = 6; x.raycast = () => {};
    o.add(x);
  });
}
if (pet) xray(pet.root, 0xffe08a);
castReady.then((c) => { if (c) xray(c.kitten.root, 0xffb3cf); });

const tagBox = document.createElement("div");
tagBox.className = "who-tags";
sceneEl.appendChild(tagBox);
const tagEls = {};
for (const w of ["me", "her"]) {
  const el = document.createElement("button");
  el.type = "button"; el.className = "who-tag"; el.dataset.tag = w;
  el.innerHTML = `<b></b><small></small><i></i>`;
  el.addEventListener("click", (e) => { e.stopPropagation(); findWho(w); });
  tagBox.appendChild(el); tagEls[w] = el;
}
let presence = { me: true, her: false }, tagW = 0, tagH = 0;
const herName = () => (window.NEST && window.NEST.data && window.NEST.data.names && window.NEST.data.names.her) || "她";
function actorHead(w) {
  if (isleNow) {
    if (w === viewerWho()) return isleNow.headOf(isleNow.me);
    return isleNow.other ? isleNow.headOf(isleNow.other) : null;
  }
  if (whereOf(w) !== "home") return null;
  if (w === "her") return cast ? cast.kittenHead() : null;
  return pet ? headWorld() : null;
}
function actorStatus(w) {
  if (w === "her") {
    if (!cast) return "";
    if (cast.fishing("her")) return "🎣 钓鱼中";
    const st = cast.herState();
    if (!presence.her) return "💤 不在岛上";
    if (st.asleep) return "😴 睡着了";
    return "🟢 在岛上";
  }
  if (cast && cast.fishing("me")) return "🎣 钓鱼中";
  if (mood === "sleep") return "😴 睡着了";
  if (!presence.me) return "💤 不在岛上";
  return "🟢 在岛上";
}
function syncTags() {
  const viewer = window.NEST_WHO === "her" ? "her" : "me";
  const hide = !!(life3d && life3d.inside()) || !!edit;
  tagBox.hidden = hide;
  if (hide) return;
  tagW = host.clientWidth; tagH = host.clientHeight;
  for (const w of ["me", "her"]) {
    const el = tagEls[w], h = actorHead(w);
    const away = w !== viewer && whereOf(w) !== (isleNow ? isleNow.kind : "home");
    if (away) { // 对方在别的岛上：左上角挂一个"在樱花岛"的小牌子，点了可以坐船去找
      el.hidden = false; el.classList.add("edge", "away"); el.classList.remove("self");
      el.querySelector("b").textContent = (w === "her" ? "🐱 " : "🦖 ") + ({ sakura: "樱花岛", snow: "雪岛", volcano: "火山岛", home: "主岛" }[whereOf(w)] || "");
      el.querySelector("small").textContent = "";
      el.style.transform = `translate(14px, ${Math.round(tagH * 0.16)}px)`;
      continue;
    }
    el.classList.remove("away");
    if (!h) { el.hidden = true; continue; }
    const self = w === viewer;
    if (self && gameOn() && !isleNow) { el.hidden = true; continue; } // v32：第三人称里自己就在画面中间，不挂"我"
    el.hidden = false;
    const p = h.clone().project(camera);
    let x = (p.x + 1) / 2 * tagW, y = (1 - p.y) / 2 * tagH;
    const behind = p.z > 1, m = 26, top = 60;
    const off = behind || x < m || x > tagW - m || y < top || y > tagH - 40;
    el.classList.toggle("edge", off);
    el.classList.toggle("self", self);
    el.querySelector("b").textContent = off ? (w === "her" ? "🐱" : "🦖") : self ? "我" : w === "her" ? herName() : "Zilong";
    el.querySelector("small").textContent = off || self ? "" : actorStatus(w);
    if (off) {
      // 夹到屏幕边上，箭头指向角色所在的方向
      let dx = x - tagW / 2, dy = y - tagH / 2;
      if (behind) { dx = -dx; dy = -dy; }
      const k = Math.min((tagW / 2 - m) / Math.abs(dx || 1e-6), (tagH / 2 - top) / Math.abs(dy || 1e-6));
      x = tagW / 2 + dx * k; y = tagH / 2 + dy * k;
      el.style.setProperty("--a", Math.atan2(dy, dx) + "rad");
    }
    el.style.transformOrigin = "bottom center";
    el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px) translate(-50%, ${off ? "-50%" : "-100%"}) scale(${off ? 1 : ACTOR})`;
  }
}
// 「找她 / 找他」：镜头飞过去并跟着那个角色
function findWho(w) {
  const mine = isleNow ? isleNow.kind : "home";
  if (w !== viewerWho() && whereOf(w) !== mine) {
    const name = { sakura: "樱花岛", snow: "雪岛", volcano: "火山岛", home: "主岛" }[whereOf(w)];
    if (confirm(`${w === "her" ? herName() : "他"}在${name}，坐船过去找${w === "her" ? "她" : "他"}？`)) {
      if (!gameOn() && window.NEST_VIEW) window.NEST_VIEW.set(true);
      dispatchEvent(new CustomEvent("nest:isle", { detail: { act: whereOf(w) === "home" ? "home" : "go", isle: whereOf(w) } }));
    }
    return;
  }
  if (gameOn() && followWho === w && w !== viewerWho()) { followWho = null; syncViewBtns(null); return; } // 再点一次 🔍 就回到自己
  followWho = w; findAt = performance.now();
  viewTarget = null; followMe = true;
  setZoom(0.55 * ACTOR);
  controls.autoRotate = false; clearTimeout(resumeTimer);
  syncViewBtns(w === (window.NEST_WHO === "her" ? "her" : "me") ? "me" : "find");
}

/* ---------------------------------------------------------------- v20 远方小岛：坐船过去换场景 */
let isleNow = null;
const isleCache = {}, isleState = {}, where = { me: "home", her: "home" };
const viewerWho = () => (window.NEST_WHO === "her" ? "her" : "me");
const otherWho = () => (viewerWho() === "her" ? "me" : "her");
async function makeModel(who) {
  if (who === "her") { const { buildKitten } = await import("./her3d.js?v=99"); return { model: buildKitten({ toon, outlined }), scale: KITTEN_SCALE }; }
  return { model: kind === "dino" ? buildDino({ toon, outlined }) : buildPet(kind, { toon, outlined }), scale: PET_SCALE };
}
function fadeIsle(text) {
  let el = document.getElementById("isle-fade");
  if (!el) { el = document.createElement("div"); el.id = "isle-fade"; el.className = "isle-fade"; sceneEl.appendChild(el); }
  el.textContent = text; el.classList.add("on");
  return { done: () => setTimeout(() => el.classList.remove("on"), 250) };
}
async function goIsle(k) {
  if (isleNow && isleNow.kind === k) return true;
  const f = fadeIsle(`⛵ 正在开往${k === "sakura" ? "樱花岛" : k === "snow" ? "雪岛" : "火山岛"}…`);
  try {
    if (!isleCache[k]) {
      // 每座岛自己的场景模块（v21 樱花岛、v25 雪岛 / 火山岛）；加载失败就退回天边模型放大
      const MOD = { sakura: "./sakura3d.js?v=99", snow: "./snow3d.js?v=99", volcano: "./volcano3d.js?v=99" };
      const [{ createIsle }, crit, mod] = await Promise.all([import("./isles.js?v=99"), import("./critters3d.js?v=99"), MOD[k] ? import(MOD[k]).catch((e) => { console.warn("isle module", k, e); return null; }) : null]);
      if (paint && mod?.loadGarden) await mod.loadGarden();
      const mine = await makeModel(viewerWho());
      // v60 这座岛自己的 Blender 模型（石头形状、松树、灯、灌木、火把）；下载失败就用代码画的
      const extra = ISLE_MODELS && ISLE_EXTRA[k] ? await loadModels(ISLE_EXTRA[k], "?v=99").catch((e) => { console.warn("isle models", k, e); return null; }) : null;
      const NPC = { kitsune: "狐狸巫女", tanuki: "狸猫茶师", maneki: "招财猫", penguin: "企鹅店长", polarbear: "北极熊大叔", reindeer: "驯鹿向导", parrot: "鹦鹉老板", capybara: "水豚", trike: "三角龙博士" };
      isleCache[k] = createIsle(k, { look: CLASSIC ? null : { backdrop: W.backdrop, autoSurf, castAll, sunPos: SUN_POS }, toon, outlined, SEA_Y, glowSprite, textSprite, screenOf, buildBoat: crit.buildBoat, makeMe: () => mine.model, meScale: mine.scale,
        volcanoPaint: k === "volcano" && paint ? await import("./volcano_paint3d.js?v=99").catch(() => null) : null,
        models: extra, buildSakuraIsle: mod && mod.buildSakuraIsle, buildSnowIsle: k === "snow" && paint && mod?.paintedSnow ? await mod.paintedSnow(paint) : mod && mod.buildSnowIsle, buildVolcanoIsle: mod && mod.buildVolcanoIsle,
        buildVisitor: crit.buildVisitor, npcName: (id) => NPC[id] || (crit.VISITOR_LOOKS[id] || {}).name });
      if (isleState[k]) isleCache[k].setState(isleState[k]);
    }
    await new Promise((r) => setTimeout(r, 900));
    isleNow = isleCache[k];
    isleNow.me.root.position.copy(isleNow.PIER_TIP);
    xray(isleNow.me.root, viewerWho() === "her" ? 0xffb3cf : 0xffe08a);
    await syncIsleOther();
    where[viewerWho()] = k;
    mapMode = false; viewTarget = null; followWho = null;
    camera.position.copy(isleNow.PIER_TIP).add(new THREE.Vector3(0, 9, 14)); controls.target.copy(isleNow.PIER_TIP);
    nearSpot = null; dispatchEvent(new CustomEvent("nest:near", { detail: null }));
    dispatchEvent(new CustomEvent("nest:islechange", { detail: { isle: k } }));
  } catch (e) { console.warn("isle", e); f.done(); return false; }
  f.done();
  return true;
}
async function goHome() {
  if (!isleNow) return;
  const f = fadeIsle("⛵ 回主岛啦…");
  await new Promise((r) => setTimeout(r, 700));
  isleNow = null;
  where[viewerWho()] = "home";
  // 回到主岛：从码头走上岸
  const land = DOCK.base.clone().addScaledVector(DOCK.dir, 1.2);
  if (viewerWho() === "her") { if (cast) { cast.kitten.root.position.copy(land); cast.walkHer(walkable(DOCK.base.clone().addScaledVector(DOCK.dir, -0.6))); } }
  else if (pet) { pet.root.position.copy(land); dinoGoal(walkable(home.clone())); }
  camera.position.copy(land).add(new THREE.Vector3(0, 9, 14)); controls.target.copy(land);
  nearSpot = null; dispatchEvent(new CustomEvent("nest:near", { detail: null }));
  syncAway();
  dispatchEvent(new CustomEvent("nest:islechange", { detail: { isle: null } }));
  f.done();
}
// 对方在不在我这座岛：在的话岛上放一个它的小人；主岛上，对方出门了就把它的角色藏起来
async function syncIsleOther() {
  if (!isleNow) return;
  const o = otherWho(), here = whereOf(o) === isleNow.kind;
  if (here && !isleNow.other) { const m = await makeModel(o); if (isleNow && where[o] === isleNow.kind && !isleNow.other) { isleNow.setOther(m.model, m.scale); xray(m.model.root, o === "her" ? 0xffb3cf : 0xffe08a); } }
  if (!here && isleNow.other) isleNow.setOther(null);
}
// 对方不在线就当它在主岛睡觉（关掉页面时没来得及说"回家"）
const whereOf = (w) => (w === viewerWho() ? where[w] : presence[w] ? where[w] : "home");
function syncAway() {
  const herAway = whereOf("her") !== "home", meAway = whereOf("me") !== "home";
  if (cast) { cast.kitten.root.visible = !herAway; }
  if (pet) pet.root.visible = !meAway || viewerWho() === "me";
}
function setWhere(who, k) {
  if (who !== "me" && who !== "her") return;
  const v = k && k !== "home" ? k : "home";
  if (who === viewerWho()) return; // 自己在哪以本机为准
  if (where[who] === v) return;
  where[who] = v;
  remoteAt[who] = null; // 换了岛，旧坐标作废，等对方报新位置
  syncAway();
  syncIsleOther();
}

/* ---------------------------------------------------------------- v66 位置同步 */
// 收：对方最后报来的位置先记下来，等 3D / 寻路网格加载好、手上的互动 / 钓鱼演完了再用（以前这些时候收到的直接丢了）
const remoteAt = { me: null, her: null }, remotePlaced = { me: false, her: false };
function applyRemote() {
  const who = otherWho(), L = remoteAt[who];
  if (!L || !L.todo || !presence[who]) return;
  if (where[who] !== "home") {
    if (isleNow && where[who] === isleNow.kind && isleNow.other) { L.todo = false; isleNow.walkOther(L.x, L.z); }
    return;
  }
  if (isleNow || !nav.ready() || !cast || !pet) return;
  const her = who === "her", first = !remotePlaced[who];
  if (her ? !cast.herFree() : mood === "sleep" || cast.fishing("me")) return;
  L.todo = false; remotePlaced[who] = true;
  if (first && her && cast.herState().asleep) return; // 打开页面时对方在睡觉：留在床上
  const p = walkable(new THREE.Vector3(L.x, 0, L.z)), at = her ? cast.kitten.root.position : pet.root.position;
  if (first) {
    if (her) cast.placeHer(p);
    else { dinoPath = null; walkTo.copy(p).setY(0); pet.root.position.copy(p); }
  } else if (Math.hypot(at.x - p.x, at.z - p.z) > 0.2 || (her ? cast.herWalking() : walkTo.distanceTo(p) > 0.2)) { if (her) cast.walkHer(p); else dinoGoal(p); }
}
// 发：我的角色停稳了，但停的地方和上次告诉对方的不一样（钓完鱼、互动完、刚打开页面、下船……），补报一次
let mySent = null, myPrev = null, myStill = 0;
addEventListener("nest:walk", (e) => { mySent = { x: e.detail.x, z: e.detail.z }; });
addEventListener("nest:islechange", () => { mySent = myPrev = null; myStill = 0; });
function reportMe() {
  if (!window.NEST_WHO || document.hidden || !nav.ready() || !cast || (life3d && life3d.inside())) return;
  if (!isleNow) { const h = cast.herState(); if (viewerWho() === "her" ? h.asleep || h.inBed || h.riding : mood === "sleep") return; }
  const p = myLocal();
  if (!p) return;
  myStill = myPrev && Math.hypot(p.x - myPrev.x, p.z - myPrev.z) < 0.03 ? myStill + 1 : 0;
  myPrev = p;
  if (myStill < 2 || (mySent && Math.hypot(p.x - mySent.x, p.z - mySent.z) < 0.15)) return;
  dispatchEvent(new CustomEvent("nest:walk", { detail: { x: p.x, z: p.z } }));
}
setInterval(() => { applyRemote(); reportMe(); }, 500);

/* ---------------------------------------------------------------- v19 游戏模式：交互点、情境按钮、摇杆 */
// 交互点：角色走进半径，右下角的大按钮就变成能做的事（像《动森》的 A 键）。use() 发的事件和直接点 3D 物体一样，原来的处理照用
const tapEvt = (detail) => dispatchEvent(new CustomEvent("nest:tap", { detail: { x: innerWidth / 2, y: innerHeight / 2, ...detail } }));
const FARM_AT = new THREE.Vector3(FARM.x, 0, FARM.z);
FARM_AT.y = W.heightAt(FARM_AT.x, FARM_AT.z);
function hotspots() {
  const extra = window.NEST_KINGS ? window.NEST_KINGS.spots(isleNow ? isleNow.kind : "home") : []; // v92 鱼王剧情的交互点
  if (isleNow) return [...extra, ...isleNow.hotspots()];
  const L = [...extra,
    { id: "dock", at: DOCK.tip.clone().addScaledVector(DOCK.dir, -0.8), r: 1.1, label: "🎣 钓鱼", use: () => window.NEST_SOCIAL && window.NEST_SOCIAL.goFish("sea") },
    { id: "boat", at: DOCK.tip.clone().addScaledVector(DOCK.dir, -1.67), r: 0.65, label: "⛵ 出海", use: () => tapEvt({ what: "boat" }) },
    { id: "pool", at: new THREE.Vector3(POOL.x, 0, POOL.z), r: POOL.r + 0.95, label: "🎣 水潭钓鱼", use: () => window.NEST_SOCIAL && window.NEST_SOCIAL.goFish("pool") },
    { id: "farm", at: FARM_AT, r: 1.5, label: "🌱 菜地", use: () => tapEvt({ what: "farm" }) },
    { id: "gacha", at: new THREE.Vector3(2.95 * K, 0, 1.75 * K), r: 0.95, label: "🎰 扭蛋", use: () => tapEvt({ what: "gacha" }) },
    { id: "bed", at: bed.position.clone(), r: 0.95, label: "🛏 双人床", use: () => tapEvt({ what: "bed" }) },
    ...(W.field ? [{ id: "field", at: new THREE.Vector3(W.field.x, 0, W.field.z), r: 1.0, label: "🌷 闻闻花", use: () => tapEvt({ what: "field" }) }] : []),
    ...(W.grove && W.grove.length ? [{ id: "grove", at: new THREE.Vector3(4.15 * V26, 0, -0.6 * V26), r: 1.1, label: "🌲 林间散步", use: () => tapEvt({ what: "grove" }) }] : []),
    { id: "tree", at: tree.position.clone(), r: 0.95, label: "🌳 摇一摇", use: () => { tapEvt({ what: "tree" }); W.splash && 0; } },
  ];
  if (W.home && W.home.door) { const d = W.home.door.clone().add(new THREE.Vector3(Math.sin(HOME.rotY), 0, Math.cos(HOME.rotY)).multiplyScalar(0.3)); d.y = W.heightAt(d.x, d.z); L.push({ id: "door", at: d, r: 0.8, label: "🚪 进屋", use: () => tapEvt({ what: "house" }) }); }
  if (loop3d) L.push(...loop3d.spots());
  const f2 = extras && extras.farm2(); if (f2) L.push({ id: "farm", at: f2.at, r: 1.5, label: "🌱 菜地", use: () => tapEvt({ what: "farm" }) }); // v70：第二块菜地，和第一块是同一个交互点
  if (life3d && life3d.visitorSpots) for (const v of life3d.visitorSpots()) L.push({ id: "visitor:" + v.id, at: v.at, r: 0.85, label: "🎁 岛民", use: () => tapEvt({ what: "visitor", id: v.id }) });
  // 对方的角色：互动
  const otherHer = window.NEST_WHO !== "her";
  const o = otherHer ? cast && cast.kitten.root.getWorldPosition(new THREE.Vector3()) : pet && pet.root.getWorldPosition(new THREE.Vector3());
  if (o && whereOf(otherWho()) === "home") L.push({ id: "other", at: world.worldToLocal(o), r: 1.0, label: "💞 互动", use: () => { const b = document.querySelector('[data-act="acts"]'); if (b) b.click(); } });
  return L;
}
let nearSpot = null, wantSpot = null;
const myLocal = () => { const m = myActor(); if (!m) return null; return isleNow ? m.position.clone() : world.worldToLocal(m.getWorldPosition(new THREE.Vector3())); };
function nearestSpot() {
  const p = myLocal();
  if (!p || (life3d && life3d.inside())) return null;
  let best = null, bd = Infinity;
  for (const h of hotspots()) {
    if (Math.abs((h.at.y || 0) - p.y) > 0.8) continue;
    const d = Math.hypot(h.at.x - p.x, h.at.z - p.z);
    if (d < h.r && d < bd) { bd = d; best = h; }
  }
  return best;
}
// 游戏模式里点交互物体 = 走过去（到了按钮自己冒出来），不直接开面板
const SPOT_OF = { shipbin: "shipbin", workshop: "workshop", wishboard: "wishboard", gacha: "gacha", farm: "farm", house: "door", boat: "boat", bed: "bed", tree: "tree", dock: "dock", pool: "pool", field: "field", grove: "grove" };
function goToSpot(id) {
  const h = hotspots().find((x) => x.id === id);
  if (!h) return false;
  if (isleNow) { // 岛上：走到交互点旁边能走的地方
    const N = isleNow.nav, at = h.at;
    let p = N.ready() && N.walkable(at.x, at.z) ? at.clone() : null;
    for (let rr = 0.45; !p && rr <= 1.2; rr += 0.25) for (let i = 0; i < 12 && !p; i++) { const a = (i / 12) * Math.PI * 2, q = new THREE.Vector3(at.x + Math.cos(a) * rr, 0, at.z + Math.sin(a) * rr); if (N.walkable(q.x, q.z)) p = q; }
    p = p || (N.nearest(at) || at.clone());
    isleNow.walkMe(p);
    dispatchEvent(new CustomEvent("nest:walk", { detail: { x: p.x, z: p.z } }));
    wantSpot = id; mapMode = false; viewTarget = null; syncViewBtns(null);
    return true;
  }
  // 站的位置：交互点本身能走就站上去；不能（树、扭蛋机这种实心的）就在它周围找一圈和它同一层、离自己近的能走的点
  const mp = myLocal() || h.at;
  let p = null;
  const at = h.at, ay = at.y || 0, same = (q) => Math.abs(nav.groundY(q.x, q.z) - ay) < 0.5;
  if (nav.ready()) {
    if (nav.walkable(at.x, at.z) && same(at)) p = new THREE.Vector3(at.x, 0, at.z);
    for (let rr = 0.45; !p && rr <= Math.min(1.3, h.r); rr += 0.25) {
      let best = null, bd = Infinity;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2, q = new THREE.Vector3(at.x + Math.cos(a) * rr, 0, at.z + Math.sin(a) * rr);
        if (!nav.walkable(q.x, q.z) || !same(q)) continue;
        const d = q.distanceTo(new THREE.Vector3(mp.x, 0, mp.z));
        if (d < bd) { bd = d; best = q; }
      }
      p = best;
    }
  }
  p = p ? walkable(p) : walkable(at.clone());
  if (window.NEST_WHO === "her") { if (cast) cast.walkHer(p); } else if (mood !== "sleep") dinoGoal(p);
  dispatchEvent(new CustomEvent("nest:walk", { detail: { x: p.x, z: p.z } }));
  wantSpot = id; mapMode = false; viewTarget = null; syncViewBtns(null);
  return true;
}
function gameTap(hit) {
  if (!gameOn() || !hit) return false;
  const what = hit.object.userData.what;
  if (mapMode) { // 地图上：点到交互点附近就去那里，否则走到点的地方；然后回到跟随镜头
    const lp = world.worldToLocal(hit.point.clone());
    let best = null, bd = Infinity;
    for (const h of hotspots()) { const d = Math.hypot(h.at.x - lp.x, h.at.z - lp.z); if (d < Math.max(h.r, 1.0) && d < bd) { bd = d; best = h; } }
    if (SPOT_OF[what]) best = hotspots().find((h) => h.id === SPOT_OF[what]) || best;
    if (best) return goToSpot(best.id);
    mapMode = false; syncViewBtns(null);
    const p = walkable(lp);
    if (window.NEST_WHO === "her") { if (cast) cast.walkHer(p); } else if (mood !== "sleep") dinoGoal(p);
    dispatchEvent(new CustomEvent("nest:walk", { detail: { x: p.x, z: p.z } }));
    return true;
  }
  if (what === "visitor") { const id = hit.object.userData.item || hit.object.userData.id; const sp = (life3d && life3d.visitorSpots ? life3d.visitorSpots() : []).find((v) => !id || v.id === id); if (sp) return goToSpot("visitor:" + sp.id); return false; }
  if (SPOT_OF[what]) return goToSpot(SPOT_OF[what]);
  return false;
}
// 摇杆：屏幕方向 → 地面方向（按当前镜头朝向换算）
let joySent = 0;
// 松开摇杆：就地停下（以前会再往前滑半步）
function stopMe() {
  const p = myLocal();
  if (!p) return;
  if (isleNow) isleNow.steer(p, false);
  else if (window.NEST_WHO === "her") { if (cast) cast.steerHer(p, false); }
  else { dinoPath = null; walkTo.copy(p).setY(0); }
  dispatchEvent(new CustomEvent("nest:walk", { detail: { x: p.x, z: p.z } }));
}
function steer(vx, vy) {
  const was = joyActive;
  joyActive = !!(vx || vy);
  if (!joyActive) { if (was) stopMe(); return; }
  const p = myLocal();
  if (!p) return;
  if (window.NEST_WHO !== "her" && mood === "sleep") return;
  const th = Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
  const right = new THREE.Vector3(Math.cos(th), 0, -Math.sin(th)), fwd = new THREE.Vector3(-Math.sin(th), 0, -Math.cos(th));
  const dir = right.multiplyScalar(vx).add(fwd.multiplyScalar(vy));
  const len = Math.min(1, dir.length());
  if (len < 0.15) return;
  dir.normalize();
  let to = null;
  const N = isleNow ? isleNow.nav : nav;
  for (const a of [0, 0.5, -0.5, 1.0, -1.0]) { // 正前方走不了就稍微偏一点（贴着墙滑过去）
    const d = dir.clone().applyAxisAngle(UP, a), q = p.clone().addScaledVector(d, 0.45);
    if (!N.ready() || N.walkable(q.x, q.z)) { to = q; break; }
  }
  if (!to) return;
  if (isleNow) { isleNow.steer(to, len > 0.7); viewTarget = null; mapMode = false; const now = performance.now(); if (now - joySent > 350) { joySent = now; dispatchEvent(new CustomEvent("nest:walk", { detail: { x: to.x, z: to.z } })); } return; }
  if (window.NEST_WHO === "her") { if (cast) cast.steerHer(to, len > 0.7); }
  else { dinoPath = null; walkTo.copy(to).setY(0); }
  viewTarget = null; mapMode = false;
  const now = performance.now();
  if (now - joySent > 350) { joySent = now; dispatchEvent(new CustomEvent("nest:walk", { detail: { x: to.x, z: to.z } })); }
}
// 每帧：最近的交互点变了就通知界面
function syncNear() {
  const h = gameOn() ? nearestSpot() : null;
  const id = h ? h.id : null;
  if (id !== (nearSpot && nearSpot.id)) {
    nearSpot = h;
    dispatchEvent(new CustomEvent("nest:near", { detail: h ? { id: h.id, label: h.label, arrived: wantSpot === h.id } : null }));
    if (h && wantSpot === h.id) wantSpot = null;
  }
}

/* ---------------------------------------------------------------- 布置模式：点一件装饰选中，拖到草地上任意位置，↻ 转 45° */
let edit = null;
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const selRing = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.68, 40), new THREE.MeshBasicMaterial({ color: 0xff7aa2, transparent: true, opacity: 0.85, depthWrite: false }));
selRing.rotation.x = -Math.PI / 2;
selRing.visible = false;
selRing.raycast = () => {};
world.add(selRing);
function editSelect(g) {
  edit.sel = g;
  selRing.visible = !!g;
  if (g) selRing.position.set(g.position.x, g.position.y + 0.03, g.position.z);
  dispatchEvent(new CustomEvent("nest:edit-select", { detail: { item: g ? g.userData.item : null } }));
}
function editDown(e) {
  const hit = pick(e);
  const g = hit && hit.object.userData.what === "decor" ? decor.group(hit.object.userData.item) : null;
  if (g) { editSelect(g); edit.drag = true; g.userData.editing = true; controls.enabled = false; }
  else editSelect(null);
}
function editMove(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const p = ray.ray.intersectPlane(groundPlane, new THREE.Vector3());
  if (!p) return;
  world.worldToLocal(p);
  // 只能放在草地平地上（不能放进河里、崖上、海里）
  if (Math.abs(W.heightAt(p.x, p.z)) > 0.02 || Math.hypot(p.x, p.z) > 4.2 * V26) return;
  edit.sel.userData.savedAnchor = null;
  edit.sel.position.set(p.x, W.heightAt(p.x, p.z), p.z);
  selRing.position.set(p.x, edit.sel.position.y + 0.03, p.z);
  edit.changed[edit.sel.userData.item] = true;
}
function editUp() { if (edit) { paint?.placeDecor(decor.groups()); edit.drag = false; controls.enabled = true; } }

/* ---------------------------------------------------------------- 给 social.js 用的接口 */
window.NEST3D = {
  react(k) { react = { kind: k, t0: clock.elapsedTime, dir: Math.random() < 0.5 ? -1 : 1 }; },
  setAngry(on) { angry = !!on; if (pet && pet.bandage) pet.bandage.visible = angry; },
  setFlowers(n) { vase.visible = n > 0; roses.forEach((r, i) => { r.visible = i < n; }); },
  headScreen() { return pet ? screenOf(headWorld()) : null; },
  setDecor: (list) => paint ? decor.setDecor(list).then(() => paint.placeDecor(decor.groups())) : decor.setDecor(list),
  setSnow: (on) => { snowItem = !!on; },
  setLevel: (n) => decor.setLevel(n),
  hasDecor: (id) => decor.has(id),
  castReady,
  play: (kind, who, item) => (cast ? cast.play(kind, who, item) : Promise.resolve()),
  setHer: (st) => { lastHer = st; if (cast) cast.setState(st); },
  fish: (who, request, opts) => (cast ? cast.fish(who, request, opts) : opts && opts.derby ? Promise.resolve(null) : request()),
  leaveDock: (who) => cast && cast.leaveDock(who),
  pullFish: () => (isleNow ? isleNow.pull() : cast && cast.pull()),
  setKing: (k) => cast && cast.setKing(k),
  setPresence: (p) => { const was = JSON.stringify(presence); presence = { ...presence, ...p }; if (!presence[otherWho()]) remoteAt[otherWho()] = null; if (JSON.stringify(presence) !== was) { syncAway(); syncIsleOther(); } },
  spots: () => hotspots().map((h) => ({ id: h.id, x: h.at.x, y: h.at.y || 0, z: h.at.z })), // 测试用
  takeover: (f) => { takeover = f; last = performance.now(); }, kit: () => ({ renderer, toon, glowSprite, world, isle: isleNow, DOCK, SEA_Y, nav, heightAt: W.heightAt, outlined, hero: () => makeModel(viewerWho()) }), goSpot: (id) => goToSpot(id), // v92 鱼王
  // 远方小岛（v20）
  goIsle, goHome, isle: () => (isleNow ? isleNow.kind : null), setWhere, where: () => ({ ...where }),
  setGathered: (k, list, duo) => { if (isleCache[k]) { isleCache[k].setGathered(list || []); isleCache[k].setDuo(duo || {}); } },
  isleFish: (request) => (isleNow ? isleNow.fish(request) : request()),
  // 樱花岛 2.0（v21）：岛上的状态（绘马数、求签、锦鲤、野餐、串门的岛民）和小特效
  setIsleState: (k, st) => { isleState[k] = st; if (isleCache[k] && isleCache[k].setState) isleCache[k].setState(st); },
  isleFx: (k, a) => { if (isleNow && isleNow.fx) isleNow.fx(k, a); },
  skyLook: (sec) => skyLook(sec),
  // 游戏模式（v19）
  steer, useNear: () => { if (nearSpot) nearSpot.use(); return !!nearSpot; }, near: () => nearSpot && { id: nearSpot.id, label: nearSpot.label },
  // v21：走近以后能做的事（social / life-ui 按交互点 id 提供，比如菜地 = 收菜 / 浇水 / 种菜）；没有就用交互点自己的那一个
  nearActions: () => {
    if (!nearSpot) return [];
    const P = window.NEST_ACTIONS || {}, f = P[nearSpot.id] || P[nearSpot.id.split(":")[0]];
    let A = null;
    try { A = f ? f(nearSpot.id) : null; } catch (e) { A = null; }
    return (A && A.length ? A : [{ label: nearSpot.label, use: nearSpot.use }]).slice(0, 3);
  },
  rotateView: (dir) => { gameYaw += dir * Math.PI / 4; },
  mapView: (on) => { mapMode = on == null ? !mapMode : !!on; viewTarget = null; return mapMode; },
  navReady: () => nav.ready(), navStats: () => nav.stats(), navProbe: (x, z) => ({ ok: nav.walkable(x, z), y: +nav.groundY(x, z).toFixed(3), h: +W.heightAt(x, z).toFixed(3) }), navPath: (a, b) => { const r = nav.path(new THREE.Vector3(a[0], 0, a[1]), new THREE.Vector3(b[0], 0, b[1])); return r && r.map((v) => [+v.x.toFixed(2), +v.y.toFixed(2), +v.z.toFixed(2)]); },
  findWho: (w) => findWho(w),
  fishSpot: () => (cast ? cast.localSpot() : null),
  fishBusy: () => !!(cast && cast.localBusy()),
  fishRevealing: () => !!(cast && !isleNow && cast.revealing()), fishSkip: () => !!(cast && cast.skipReveal()),
  leaveFish: () => (cast ? cast.leaveLocal() : Promise.resolve()),
  fishing: (actor) => !!(cast && cast.fishing(actor)),
  setBook: (b) => { lastBook = b || {}; if (cast) cast.setBook(b); },
  // v15 小岛生活：宠物 / 岛民 / 小船 / 突发事件 / 远方小岛 / 小木屋室内 / 拍照
  lifeReady: castReady.then(() => riseDone).then(() => warmUp()).then(idle).then(async () => {
    try {
      const { createLife3D } = await import("./life3d.js?v=99");
      life3d = createLife3D({ look: CLASSIC ? null : { autoSurf, castAll, draw: drawInside, shadows: () => QUALITY[quality].shadow > 0 }, scene, world, camera, renderer, controls, toon, outlined, W, DOCK, SEA_Y, decor, screenOf, setFocus, clearFocus, walkable, textSprite,
        room: { garden: ISLE_MODELS, quality: () => quality },
        isNight: () => skyKind === "night", bookIds: () => Object.keys(lastBook) });
      try { // v30：出货箱 / 工坊机器 / 心愿告示板 摆到岛上
        const { createLoop3D } = await import("./loop3d.js?v=99");
        loop3d = createLoop3D({ world, toon, outlined, W, DOCK, textSprite, decor, walkable, models: ISLE_MODELS, addTappable: (o) => tappables.push(o) });
        if (lastLife) loop3d.setState(lastLife);
      } catch (e) { console.warn("loop3d", e); }
      castShadows();
      if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__life3d = life3d; // 本地测试用
      await warmUp();
      dispatchEvent(new CustomEvent("nest:lifeready"));
    } catch (e) { console.warn("life3d", e); }
    return life3d;
  }),
  setLife: (s, who) => { lastLife = s; if (loop3d) loop3d.setState(s); return life3d && life3d.setState(s, who); },
  enterHome: () => (life3d ? life3d.enter() : Promise.resolve()),
  exitHome: () => (life3d ? life3d.exit() : undefined),
  lifeFx: (k, d) => life3d && life3d.fx(k, d),
  homeFocus: (id) => life3d && life3d.homeFocus(id),
  setHomePhotos: (urls) => life3d && life3d.setHomePhotos(urls),
  fishThumbs: (ids, opts) => (life3d ? life3d.fishThumbs(ids, opts) : Promise.resolve(new Map())),
  petLooks: () => life3d && life3d.petLooks(),
  setPhotoMode: (on) => life3d && life3d.setPhotoMode(on),
  snapshot: () => (life3d ? life3d.snapshot(() => { if (life3d.inside()) life3d.renderInside(clock.getElapsedTime(), 0); else drawMain(); }) : null),
  setSpecies: (k) => { if (k && k !== kind && KINDS[k]) setSpecies(k); },
  species: () => kind,
  // 第五版：扭蛋 / 菜地 / 圣诞 / 换装 / 天气 / 布置
  extrasReady: castReady.then(async (c) => {
    await window.NEST3D.lifeReady; await idle(); // 一个一个来，别挤在同一帧里初始化
    try {
      const { createExtras } = await import("./extras3d.js?v=99");
      extras = await createExtras({ world, toon, outlined, tag, tappables, W, cast: c, dino: dinoApi, textSprite, screenOf, setFocus, clearFocus });
      await warmUp();
    } catch (e) { console.warn("extras", e); }
    return extras;
  }),
  gachaSpin: (r) => (extras ? extras.gachaSpin(r) : (dispatchEvent(new CustomEvent("nest:gacha-reveal", { detail: r })), Promise.resolve())),
  setFarm(st) { if (extras) { extras.setFarm(st); syncNavBlockers(); } },
  farmWater: (i) => (extras ? extras.farmWater(i) : Promise.resolve()),
  farmHarvest: (i, emoji) => (extras ? extras.farmHarvest(i, emoji) : Promise.resolve()),
  setXmas: (on) => extras && extras.setXmas(on),
  setOutfits: (m) => extras && extras.setOutfits(m),
  setWorld: (st) => extras && extras.setWorld(st),
  setDecorPos: (m) => { decor.setPositions(m); paint?.placeDecor(decor.groups()); },
  // 小游戏：藏宝 / 钓鱼大赛 / 默契罐
  playReady: castReady.then(async (c) => {
    if (!c) return null;
    await window.NEST3D.extrasReady; await idle();
    try {
      const { createPlay } = await import("./play3d.js?v=99");
      play = createPlay({ world, toon, outlined, W, cast: c, dino: dinoApi, setFocus, clearFocus, DOCK });
      castShadows();
      await warmUp();
      dispatchEvent(new CustomEvent("nest:playready")); // 游戏状态可能比这里先到，让 social.js 再同步一次
    } catch (e) { console.warn("play3d", e); }
    return play;
  }),
  setGames: (g, me, names) => play && play.setGames(g, me, names),
  setTapMode(fn) {
    const was = !!tapMode;
    tapMode = fn || null;
    if (fn && !was) setView("top"); // 挖宝：自动转成俯视，整片草地都看得到
    else if (!fn && was) setView("all");
  },
  setView,
  localDig: (who, x, z, resultP) => (play ? play.localDig(who, x, z, resultP) : resultP),
  digAt: (who, x, z) => (play ? play.digAt(who, x, z) : Promise.resolve()),
  rpsReveal: (round) => (play ? play.rpsReveal(round) : Promise.resolve()),
  remoteDigs: (who, list, end) => (play ? play.remoteDigs(who, list, end) : Promise.resolve()),
  revealChest: (x, z, o) => (play ? play.revealChest(x, z, o) : Promise.resolve()),
  buryChest: (who, x, z) => (play ? play.buryChest(who, x, z) : Promise.resolve()),
  previewHide: (p) => play && play.previewHide(p),
  huntLook: (x, z) => play && play.lookAt(x, z),
  mapInfo: { ...MAP, HOME },
  screenAt: (x, y, z) => screenOf(world.localToWorld(new THREE.Vector3(x, y, z))), // 小岛坐标 → 屏幕坐标
  editStart() { edit = { sel: null, drag: false, changed: {} }; controls.autoRotate = false; },
  editRotate() { if (edit && edit.sel) { edit.sel.rotation.y += Math.PI / 4; edit.changed[edit.sel.userData.item] = true; } },
  editStop() {
    if (!edit) return {};
    const out = {};
    for (const id of Object.keys(edit.changed)) {
      const g = decor.group(id);
      if (g) {
        const { x, z } = g.userData.savedAnchor || g.position;
        out[id] = encodePos(x, z, g.rotation.y);
        g.userData.editing = false;
      }
    }
    for (const g of decor.groups()) g.userData.editing = false;
    edit = null; selRing.visible = false; controls.enabled = true;
    resumeTimer = setTimeout(() => { controls.autoRotate = !REDUCED; }, 3000);
    return out;
  },
  editing: () => !!edit,
  // 对方的角色走到某处（实时同步来的）
  remoteWalk(who, x, z) {
    if (who === viewerWho()) return;
    const L = remoteAt[who];
    if (L && Math.hypot(L.x - x, L.z - z) < 0.01 && !L.todo) return; // 重连时的重复补发
    remoteAt[who] = { x, z, todo: true };
    applyRemote();
  },
};

/* ---------------------------------------------------------------- boot */
setSpecies(kind);
update();
resize();
// 先在后台把着色器编好再开始画（手机支持并行编译时不卡界面），最多等 4 秒
startRise();
balanceLights();
warmUp(6000).then(() => {
  requestAnimationFrame(loop);
  if (paint && PEACH_M) requestAnimationFrame(loadTrees);
  if (W.far.load) requestAnimationFrame(W.far.load);
  sceneEl.classList.add("has3d");
  if (rise) { sceneEl.classList.add("rising"); setTimeout(() => riseEnd(), 12000); } // 页面滚走了、动画停着时，别让后面的模块一直等
  else endRise();
  sceneEl.classList.remove("loading3d");
});
decor.loadCatalog().finally(() => dispatchEvent(new Event("nest:3dready")));
syncNavBlockers();
setInterval(() => { extraCasters.length = 0; world.children.forEach((c) => { if (c.userData.item) extraCasters.push(c); }); castShadows(); syncNavBlockers(); }, 3000);
setTimeout(() => document.getElementById("hint")?.classList.add("gone"), 9000);
// v26 修：view.js 比这个模块先跑，打开页面时直接是游戏模式的那次 nest:view 这里收不到，
// 以前一进来镜头还是普通模式的远景、能乱转、头顶的云也在——这里补一次
if (gameOn()) enterGame(true);
