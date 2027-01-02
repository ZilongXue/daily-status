// 火山岛 3.0：热带火山岛 —— 后面一座冒烟的大火山（火山口发红光 + 一条熔岩河顺着右边山坡流下来、拐个弯流进海里，入海处冒白汽）、
// 左边的岩石温泉（卡皮巴拉泡澡）、中间的熔岩烧烤、右边的恐龙化石挖掘场 + 小化石馆（骨架一块块拼起来）、码头边的提基小铺、
// 熔岩河对岸的火山观景台、黑沙滩、椰子树、龟背竹、扶桑花。纹理由 tools/blender/volcano_r2.py 生成。
//
// 做法和樱花岛（sakura3d.js）一样：不动的东西"烤"成顶点色、按（描边粗细 × 能不能点）合并成十几个大网格；
// 会动的（火山烟、火把火苗、泡在温泉里的柚子）用 InstancedMesh；蒸汽 / 光晕 / 火星用 Points（蒸汽在着色器里自己飘，CPU 不用管）。
// 顶点上的 glow 属性：0..1.5 = 夜里才亮（灯串、灯泡）；≥ 2 = 一直是烫的（火把杯、烤盘裂缝），夜里更亮。setNight 只改几个 uniform。
//
//   buildVolcanoIsle({ toon, outlined, glowSprite, textSprite, SEA_Y }) → {
//     root, heightAt, waterAt, deckAt, blockers, spots, nativeRot, update(t, dt, focus?), setNight, setSpring, setSkeleton,
//     digFx, grillFx, erupt, canopy, pier, bridge, tagged, stats() }
//   buildTikiDecor(id, { toon, outlined }) → { root }：主岛上能买来摆的提基小装饰（提基火把、提基图腾、小椰子树、熔岩石灯、椰树吊床）
import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

const REDUCED = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ================================================================ 小工具（和 sakura3d 一样） */
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color(), _v2 = new THREE.Vector2(), _v = new THREE.Vector3();
const ONE = new THREE.Vector3(1, 1, 1), UPV = new THREE.Vector3(0, 1, 0);
const noRay = () => {};
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, k) => a + (b - a) * k;
const angDist = (a, b) => Math.abs(((a - b + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
// 平滑的 max（山脚和平地接得圆一点）
const smax = (a, b, k) => { const h = clamp01(0.5 + (0.5 * (a - b)) / k); return lerp(b, a, h) + k * h * (1 - h); };
function mulberry(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  const a = hash2(i, j), b = hash2(i + 1, j), c = hash2(i, j + 1), d = hash2(i + 1, j + 1);
  return (a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv) * 2 - 1;
}
const fbm = (x, y) => vnoise(x, y) * 0.6 + vnoise(x * 2.1 + 5, y * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3 + 9) * 0.1;

// 一个零件：变换 + 烤进顶点色 + glow（只留 position / normal / color / glow，方便合并）
// color：hex；(x, y, z, ny) => hex；{ face: (x, y, z, nx, ny, nz) => hex, glow?: (x, y, z, nx, ny, nz) => 数 }（按三角形上色 / 发光）；"keep"
// glow：数，或 (x, y, z) => 数（按顶点）
function part(geo, color, p = [0, 0, 0], r = 0, s = 1, glow = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  const keep = color === "keep" && g.attributes.color;
  const ao = g.attributes.ao; // v60 Blender 石头形状：烘焙的 AO，乘到代码的颜色上
  for (const k of Object.keys(g.attributes)) if (k !== "position" && k !== "normal" && !(keep && k === "color")) g.deleteAttribute(k);
  if (!g.attributes.normal) g.computeVertexNormals();
  const pos = g.attributes.position, nrm = g.attributes.normal, n = pos.count, col = keep ? g.attributes.color.array : new Float32Array(n * 3);
  const gl = new Float32Array(n);
  if (typeof glow === "function") for (let i = 0; i < n; i++) gl[i] = glow(pos.getX(i), pos.getY(i), pos.getZ(i));
  else gl.fill(glow);
  if (keep) { /* 原样 */ } else if (color && typeof color === "object" && color.face) {
    for (let i = 0; i + 2 < n; i += 3) {
      const x = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3, y = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3, z = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
      _c.setHex(color.face(x, y, z, nrm.getX(i), nrm.getY(i), nrm.getZ(i)));
      const fg = color.glow ? color.glow(x, y, z, nrm.getX(i), nrm.getY(i), nrm.getZ(i)) : null;
      for (let k = 0; k < 3; k++) { col[(i + k) * 3] = _c.r; col[(i + k) * 3 + 1] = _c.g; col[(i + k) * 3 + 2] = _c.b; if (fg != null) gl[i + k] = fg; }
    }
  } else {
    for (let i = 0; i < n; i++) {
      _c.setHex(typeof color === "function" ? color(pos.getX(i), pos.getY(i), pos.getZ(i), nrm.getY(i)) : color);
      col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b;
    }
  }
  if (ao && !keep) for (let i = 0; i < n; i++) { const k = ao.getX(i); col[i * 3] *= k; col[i * 3 + 1] *= k; col[i * 3 + 2] *= k; }
  if (!keep) g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.setAttribute("glow", new THREE.BufferAttribute(gl, 1));
  const rr = typeof r === "number" ? [0, r, 0] : r;
  if (typeof s === "number") _s.set(s, s, s); else _s.set(s[0], s[1], s[2]);
  g.applyMatrix4(_m4.compose(_p.set(p[0], p[1], p[2]), _q.setFromEuler(_e.set(rr[0], rr[1], rr[2])), _s));
  return g;
}
const merge = (list) => mergeGeometries(list, false);
// 一组零件的局部坐标：at(x, y, z, 转角, 缩放) → P(列表, geo, color, p, r, s, glow)；P.to(lx, ly, lz) 局部 → 世界
function at(x, y, z, ry = 0, sc = 1) {
  const M = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(UPV, ry), new THREE.Vector3(sc, sc, sc));
  const P = (list, geo, color, p, r, s, glow) => { const g = part(geo, color, p, r, s, glow); g.applyMatrix4(M); list.push(g); return g; };
  P.M = M;
  P.to = (lx, ly, lz) => new THREE.Vector3(lx, ly, lz).applyMatrix4(M);
  return P;
}
// 从 a 到 b 的一根棍子（圆柱）：返回 part() 要的 [中点, 欧拉角, 长度]
function stick(a, b) {
  _v.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const len = _v.length();
  _q.setFromUnitVectors(UPV, _v.normalize());
  const e = new THREE.Euler().setFromQuaternion(_q);
  return [[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [e.x, e.y, e.z], len];
}
const rod = (P, list, a, b, r0, r1, col, seg = 7, glow = 0, open = false) => { const [m, e, len] = stick(a, b); P(list, new THREE.CylinderGeometry(r1 ?? r0, r0, len, seg, 1, open), col, m, e, 1, glow); };

// 顶点色卡通材质 + 发光：glow 属性 0..1.5 → 夜里亮（× uGlow），≥ 2 → 一直烫（(glow - 2) × uHot）
// terrain = true：地形专用，glow 只当"烫"用（0..1 × uHot），免得插值时出现夜里的亮带
function glowToon(toon, U, extra = {}, terrain = false) {
  const m = toon(0xffffff, { vertexColors: true, ...extra });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uGlow = U.glow; sh.uniforms.uHot = U.hot;
    sh.vertexShader = "attribute float glow;\nvarying float vGlow;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvGlow = glow;");
    sh.fragmentShader = "uniform float uGlow;\nuniform float uHot;\nvarying float vGlow;\n" + sh.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;",
      terrain ? "vec3 totalEmissiveRadiance = emissive + vColor.rgb * vGlow * uHot;"
        : "vec3 totalEmissiveRadiance = emissive + vColor.rgb * (vGlow > 1.5 ? max(vGlow - 2.0, 0.0) * uHot : vGlow * uGlow);");
  };
  m.customProgramCacheKey = () => (terrain ? "vo-glow-t" : "vo-glow");
  return m;
}
// InstancedMesh 的描边：和 outlined() 同一个外壳材质，但按实例画
function outlineInstanced(im, outlined, th) {
  const tmp = outlined(new THREE.Mesh(im.geometry), th);
  const o = tmp.children[0];
  if (!o) return im; // 柔和画风：outlined() 不加外壳，就不画描边
  const oi = new THREE.InstancedMesh(o.geometry, o.material, im.count);
  oi.instanceMatrix = im.instanceMatrix;
  oi.raycast = noRay;
  oi.frustumCulled = false;
  im.add(oi);
  im.userData.outline = oi;
  return im;
}

// 圆润的石头：球体按噪声鼓包、压扁
// v60 Blender 模型（tools/blender/isles.py）：去这座岛时才下载，build 时塞进来；没有就用代码画的
let SHAPES = null;
const _shapeCache = {};
// 石头形状（rk_* 圆润、lv_* 一面一面的火山石）：半径 ~1、中心在原点；顶点色只有 AO → 存成 ao 属性，part() 上色后乘上去
function shapeRock(kind, r, seed, squash) {
  const name = kind + "_" + "abc"[Math.abs(Math.round(seed * 7)) % 3];
  let base = _shapeCache[name];
  if (!base) {
    const src = SHAPES[name];
    if (!src) return null;
    base = src.clone();
    const c = base.attributes.color, a = new Float32Array(c.count);
    for (let i = 0; i < c.count; i++) a[i] = c.getX(i);
    base.deleteAttribute("color");
    base.setAttribute("ao", new THREE.BufferAttribute(a, 1));
    _shapeCache[name] = base;
  }
  const g = base.clone();
  g.rotateY(seed * 2.399);
  g.scale(r, r * squash, r);
  return g;
}
function softRock(r, seed = 1, squash = 0.75, seg = 10) {
  if (SHAPES) { const m = shapeRock("rk", r, seed, squash); if (m) return m; }
  const g = new THREE.SphereGeometry(1, seg, Math.max(6, seg - 3));
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + 0.2 * vnoise(v.x * 1.7 + seed * 3.1, v.z * 1.7 + v.y * 1.3 - seed);
    p.setXYZ(i, v.x * k * r, v.y * k * r * squash, v.z * k * r);
  }
  g.deleteAttribute("uv"); g.deleteAttribute("normal");
  const m = mergeVertices(g);
  m.computeVertexNormals();
  return m;
}
// 棱角分明的火山石（低多边形，一面一面平的）
function lavaRock(r, seed = 1, squash = 0.7) {
  if (SHAPES) { const m = shapeRock("lv", r, seed, squash); if (m) return m; }
  const g = new THREE.IcosahedronGeometry(1, 0);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + 0.28 * vnoise(v.x * 2.1 + seed * 5.3, v.z * 2.1 + v.y * 1.7 + seed);
    p.setXYZ(i, v.x * k * r, Math.max(-0.3, v.y) * k * r * squash, v.z * k * r);
  }
  g.deleteAttribute("uv");
  g.computeVertexNormals();
  return g;
}
// 一片叶子：half = 上半边轮廓 [[x, y]...]（x 0→1 是叶柄到叶尖，y 是半宽，都乘 len），下半边对称。
// 做成一个"透镜"：上下两面在叶边上共用顶点、中脉鼓起 th（闭合的，能描边；比挤出体省一半三角形），
// 再弯一下：先拱起再往下垂，两边往下折（像椰子叶的小叶）
function leafGeo(half, len, { th = 0.012, arch = 0.2, droop = 0.35, fold = 0.4 } = {}) {
  const up = half.map(([x, y]) => [x * len, y * len]), NM = 4;
  const mid = Array.from({ length: NM - 1 }, (_, i) => [((NM - 1 - i) / NM) * len, 0]); // 中脉（从叶尖往回）
  const pos = [];
  for (const side of [1, -1]) {
    const poly = [[0, 0], ...up.map(([x, y]) => [x, y * side]), [len, 0], ...mid];
    const faces = THREE.ShapeUtils.triangulateShape(poly.map(([x, y]) => new THREE.Vector2(x, y)), []);
    const isMid = (i) => i > up.length + 1;
    const v3 = (i, sgn) => [poly[i][0], isMid(i) ? sgn * th : 0, -poly[i][1]];
    for (const [a, b, c] of faces) {
      // 平放时朝上的那面要逆时针（从上往下看）
      const A = v3(a, 1), B = v3(b, 1), C = v3(c, 1);
      const ny = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]);
      if (ny >= 0) pos.push(...A, ...B, ...C, ...v3(a, -1), ...v3(c, -1), ...v3(b, -1));
      else pos.push(...A, ...C, ...B, ...v3(a, -1), ...v3(b, -1), ...v3(c, -1));
    }
  }
  for (let i = 0; i < pos.length; i += 3) {
    const x = pos[i], z = pos[i + 2], u = x / len;
    pos[i + 1] += len * (arch * u - (arch + droop) * u * u) - Math.abs(z) * fold;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
// 锯齿边的长叶（椰子叶 / 蕨叶）：n 对小叶，最宽 w（相对叶长）
function serrated(n = 6, w = 0.17) {
  const half = [[0.05, 0.02]];
  for (let i = 1; i <= n; i++) {
    const u = 0.06 + (i / (n + 1)) * 0.9, ww = w * Math.sin(Math.PI * Math.pow(u, 0.8));
    half.push([u - 0.03, ww * 0.42], [u + 0.05, ww]);
  }
  half.push([0.97, 0.015]);
  return half;
}
// 龟背竹的叶子：心形 + 两边各两道深缺口
const MONSTERA = [[0.02, 0.12], [0.1, 0.3], [0.2, 0.38], [0.27, 0.2], [0.32, 0.37], [0.45, 0.36], [0.5, 0.18], [0.56, 0.31], [0.7, 0.24], [0.85, 0.12]];

// 茅草屋顶：四坡 + 檐口一圈参差的草穗裙边；按面上色（一缕一缕深浅交替），返回自带顶点色的几何体（part 用 "keep"）
function thatchRoof(A, B, H, { n = 12, R = 4, jag = 0.07, skirt = 0.1, cols = [0xe2bc6c, 0xcfa258, 0xa87c3e, 0x6a4a2a, 0xf0d48e] } = {}) {
  const pos = [], idx = [], kind = [];
  const C = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  const vtx = (x, y, z) => { pos.push(x, y, z); return pos.length / 3 - 1; };
  for (let s = 0; s < 4; s++) {
    const [ax, az] = C[s], [bx, bz] = C[(s + 1) % 4];
    const rows = [];
    for (let j = 0; j <= R + 1; j++) {
      const row = [];
      for (let u = 0; u <= n; u++) {
        const sx = ax + ((bx - ax) * u) / n, sz = az + ((bz - az) * u) / n;
        if (j === 0) { const jg = (u % 2 ? 1 : 0.25) * jag; row.push(vtx(sx * A * 1.03, -skirt - jg, sz * B * 1.03)); }
        else { const k = 1 - (j - 1) / R; row.push(vtx(sx * k * A, H * (1 - k) * (1 + 0.08 * Math.sin(k * 3.1)), sz * k * B)); }
      }
      rows.push(row);
    }
    for (let j = 0; j <= R; j++) for (let u = 0; u < n; u++) {
      const a = rows[j][u], b = rows[j][u + 1], c = rows[j + 1][u], d = rows[j + 1][u + 1];
      idx.push(a, c, d, a, d, b);
      // 一缕缕草从屋脊垂到檐口：按列深浅交替，偶尔夹一缕更浅的；裙边深一点
      const h = hash2(u * 3.1 + s * 17, j * 0.7 + s);
      const kk = j === 0 ? 2 : h > 0.86 ? 4 : (u + s) % 2;
      kind.push(kk, kk);
    }
    const ctr = vtx(0, -skirt * 0.6, 0);
    for (let u = 0; u < n; u++) { idx.push(ctr, rows[0][u], rows[0][u + 1]); kind.push(3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const ng = g.toNonIndexed();
  ng.computeVertexNormals();
  const col = new Float32Array(ng.attributes.position.count * 3);
  kind.forEach((k, f) => { _c.setHex(cols[k]); for (let v = 0; v < 3; v++) col.set([_c.r, _c.g, _c.b], (f * 3 + v) * 3); });
  ng.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return ng;
}
// 五角星（海星）
function starGeo(r = 0.1, th = 0.03) {
  const sh = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? r * 0.45 : r; i ? sh.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : sh.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  const g = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  return g;
}

/* ================================================================ 折线 / 距离（同 sakura3d） */
function polyFrom(pts, closed = true, n = 200) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), closed, "centripetal");
  return curve.getSpacedPoints(n).map((p) => [p.x, p.z]);
}
function segDist2(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz || 1;
  let t = ((px - ax) * dx + (pz - az) * dz) / L;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const ex = px - ax - dx * t, ez = pz - az - dz * t;
  return ex * ex + ez * ez;
}
function makeSDF(poly) {
  const n = poly.length, xs = Float64Array.from(poly, (p) => p[0]), zs = Float64Array.from(poly, (p) => p[1]);
  return (x, z) => {
    let d = Infinity, inside = false;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const ax = xs[j], az = zs[j], bx = xs[i], bz = zs[i];
      const s = segDist2(x, z, ax, az, bx, bz);
      if (s < d) d = s;
      if ((az > z) !== (bz > z) && x < ((bx - ax) * (z - az)) / (bz - az) + ax) inside = !inside;
    }
    d = Math.sqrt(d);
    return inside ? -d : d;
  };
}
function makeLine(poly, far = 2.5) {
  const n = poly.length, xs = Float64Array.from(poly, (p) => p[0]), zs = Float64Array.from(poly, (p) => p[1]), cum = new Float64Array(n);
  for (let i = 1; i < n; i++) cum[i] = cum[i - 1] + Math.hypot(xs[i] - xs[i - 1], zs[i] - zs[i - 1]);
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (let i = 0; i < n; i++) { x0 = Math.min(x0, xs[i]); x1 = Math.max(x1, xs[i]); z0 = Math.min(z0, zs[i]); z1 = Math.max(z1, zs[i]); }
  const res = { d: 0, s: 0 };
  const f = (x, z) => {
    if (x < x0 - far || x > x1 + far || z < z0 - far || z > z1 + far) { res.d = 99; res.s = 0; return res; }
    let best = Infinity, s = 0;
    for (let i = 1; i < n; i++) {
      const ax = xs[i - 1], az = zs[i - 1], dx = xs[i] - ax, dz = zs[i] - az, L2 = dx * dx + dz * dz || 1;
      let t = ((x - ax) * dx + (z - az) * dz) / L2;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = x - ax - dx * t, ez = z - az - dz * t, d2 = ex * ex + ez * ez;
      if (d2 < best) { best = d2; s = cum[i - 1] + (cum[i] - cum[i - 1]) * t; }
    }
    res.d = Math.sqrt(best); res.s = s;
    return res;
  };
  f.L = cum[n - 1];
  f.cum = cum;
  f.at = (s) => {
    s = Math.max(0, Math.min(f.L, s));
    let i = 1;
    while (i < n - 1 && cum[i] < s) i++;
    const k = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1), tx = xs[i] - xs[i - 1], tz = zs[i] - zs[i - 1], tl = Math.hypot(tx, tz) || 1;
    return { x: xs[i - 1] + tx * k, z: zs[i - 1] + tz * k, tx: tx / tl, tz: tz / tl };
  };
  f.poly = poly;
  return f;
}

/* ================================================================ 布局（岛自己的坐标；+z 朝默认镜头，码头在正前方） */
// 火山：中心、火山口边的高度、火山口半径（里面是熔岩池）、山脚半径
const VO = { x: 0.1, z: -4.65, H: 4.06, rim: 0.95, cr: 0.6, rb: 3.35 };
const POOL_Y = VO.H - 0.44; // 火山口里熔岩池的高度
// 海岸线：前面是宽宽的黑沙滩（码头在 x≈0.35），右后方熔岩入海的地方鼓出一块新生的熔岩三角洲
const COAST = [
  [0.4, 5.2],
  [1.97, 5.08],
  [3.07, 4.47],
  [4.23, 4.57],
  [4.86, 4.06],
  [5.08, 3.35],
  [5.85, 2.38],
  [5.92, 1.36],
  [6.52, 0.22],
  [6.2, -1.19],
  [6.5, -3.1],
  [5.95, -4.3],
  [5, -5.4],
  [3.6, -6.4],
  [1.9, -7],
  [0, -7.15],
  [-2, -6.95],
  [-3.8, -6.2],
  [-5.1, -4.9],
  [-5.9, -3.2],
  [-6.25, -1.3],
  [-5.98, 0.55],
  [-6.04, 1.97],
  [-5.46, 2.92],
  [-4.62, 4.32],
  [-4.1, 4.71],
  [-3.36, 4.47],
  [-2.58, 4.42],
  [-1.21, 5.17],
];
const cove = (x, z) => smooth(-4.94, -3.97, x) * smooth(-0.68, -1.88, x) * smooth(1.44, 3.18, z);
// 熔岩河：从火山口右前方的缺口流出来，顺着山坡冲下来，到山脚往右拐，弯弯曲曲流进右后方的海里
const LAVA = [[0.22, -4.07], [0.42, -3.56], [0.58, -2.96], [1.1, -2.28], [1.93, -2.06], [2.7, -2.24], [3.45, -2.4], [4.15, -2.72], [4.85, -3.0], [5.6, -3.15], [6.35, -3.25], [7.1, -3.35]];
// Shared by the terrain cut, molten surface, crust and navigation.
const flowWidth = (s, k) => lerp(.32, .35, k) + .22 * Math.exp(-(((s - 1.21) / .52) ** 2)) + .31 * Math.exp(-(((s - 2.75) / .7) ** 2));
const LAVA_A = Math.atan2(LAVA[0][1] - VO.z, LAVA[0][0] - VO.x); // 缺口的方向
const SPRING = { x: -3.8, z: -1.4, a: 1.05, b: 0.74, rot: 0.15 }; // 温泉（椭圆，绕 y 转一点）
const GRILL = { x: -0.6, z: -0.3, rot: 0.05 }; // 熔岩烧烤
const DIG = { x: 3.15, z: -0.5, rot: 0.06, hw: 0.78, hd: 0.5 }; // 化石挖掘坑（圆角长方形）
const MUS = { x: 5.12, z: 0.45, rot: -0.2, w: 1.62, d: 1.0 }; // 化石馆展台
const SHOP = { x: 1.99, z: 2.48, rot: -0.3, s: 1.04 }; // 提基小铺（柜台朝码头那边）
const PIER = { x: 0.35, half: 0.36, z1: 7.5 };
const LOOK = { x: 4.35, z: -4.15 }; // 熔岩河对岸的火山观景台
const PHOTO = { x: -2.6, z: 3.1 }; // 沙滩上的拍照框
const BRIDGE_NEAR = [3.85, -2.58]; // 熔岩桥大概在哪（实际位置按河道算）
// 沙土路（只是地面颜色）
const PATHS = [
  [[0.35, 4.8], [0.3, 3.6], [0.12, 2.5], [-0.18, 1.5], [-0.42, 0.75]], // 码头 → 烧烤
  [[0.1, 2.3], [-1.0, 1.8], [-2.1, 1.05], [-2.95, 0.2], [-3.45, -0.25]], // → 温泉
  [[0.05, 1.95], [1.2, 1.4], [2.2, 0.95], [3.1, 0.62], [4.1, 1.1], [4.95, 1.5]], // → 挖掘场 → 化石馆
  [[0.25, 3.45], [1.35, 3.55]], // → 小铺
  [[-0.2, 1.2], [0.55, 0.55], [1.0, -0.75], [1.9, -1.35], [2.9, -1.5], [3.75, -1.62], [4.15, -1.75]], // 烧烤右边 → 火山脚 → 熔岩桥
  [[3.55, -3.4], [3.95, -3.8], [4.3, -4.05]], // 桥北头 → 观景台
];

/* ================================================================ 地形 */
function makeTerrain(SY) {
  const coastPoly = polyFrom(COAST, true, 240);
  const coastSD = makeSDF(coastPoly);
  const lava = makeLine(polyFrom(LAVA, false, 200), 1.2);
  const pathLines = PATHS.map((p) => makeLine(polyFrom(p, false, 30), 0.6));
  // 火山：半径按角度起伏（山脊 / 冲沟），返回"有效半径"
  const coneInfo = (x, z) => {
    const dx = x - VO.x, dz = z - VO.z, a = Math.atan2(dz, dx), r0 = Math.hypot(dx, dz);
    const k = 1 + 0.05 * Math.sin(a * 7 + 0.6) + 0.03 * Math.sin(a * 12 + 2.1) + 0.05 * vnoise(Math.cos(a) * 2.3 + 7, Math.sin(a) * 2.3 + 3);
    return { r: r0 / k, a, r0, k };
  };
  function coneH(x, z) {
    const { r, a } = coneInfo(x, z);
    if (r >= VO.rb) return -9;
    let h = r > VO.rim ? VO.H * Math.pow(1 - (r - VO.rim) / (VO.rb - VO.rim), 1.6) : VO.H - 0.5 * smooth(VO.rim, VO.cr, r);
    // 火山口边参差不齐；熔岩流出去的地方有个缺口
    h += (1 - smooth(0, 0.45, Math.abs(r - VO.rim))) * 0.1 * vnoise(Math.cos(a) * 4 + 1, Math.sin(a) * 4 + 2);
    h -= 0.4 * Math.exp(-((angDist(a, LAVA_A) / 0.24) ** 2)) * smooth(VO.cr - 0.05, VO.rim, r) * (1 - smooth(VO.rim, VO.rim + 0.7, r));
    // 山坡上的起伏
    if (r > VO.rim) h += 0.07 * fbm(x * 1.4 + 3, z * 1.4) * smooth(VO.rb, VO.rb - 0.8, r) * smooth(VO.rim, VO.rim + 0.5, r);
    return h;
  }
  // A continuous apron from the foot of the cone down to the tide line.
  function baseH(x, z, dC) {
    if (dC > 0) return SY - Math.min(1.4, 0.45 * dC + 0.35 * dC * dC);
    const bay = cove(x, z);
    const width = 0.78 + 0.75 * smooth(1.7, 0.6, Math.abs(x - 0.35)) * smooth(3, 4, z);
    const rise = 0.41 * smooth(3.6, -2.82, z) * smooth(-3.1, -0.5, x) + 0.42 * smooth(-3.22, -4.22, z);
    const slope = rise - 0.12 * smooth(1.4, 4.9, z);
    const land = lerp(SY, slope + 0.035 * fbm(x * 0.6 + 2, z * 0.6), smooth(0, width, -dC));
    // The beach has a long, shallow intertidal slope and a rounded berm.
    const beach = SY + 0.84 * (1 - (1 - clamp01(-dC / 3)) ** 1.48);
    return lerp(land, beach, bay);
  }
  function landH(x, z) {
    const dC = coastSD(x, z);
    const b = baseH(x, z, dC);
    const c = coneH(x, z);
    if (c < -5) return b;
    const m = smooth(1.2, -0.15, dC); // 火山后面直接插进海里
    return smax(b, c - (1 - m) * (c - SY + 0.9), 0.22);
  }
  // 熔岩河的剖面：沿河每 0.05 采样一次 → 熔岩表面高度（只往下走）、在不在山坡上
  const NSMP = Math.ceil(lava.L / 0.05) + 1, lavaY = new Float32Array(NSMP), lavaK = new Float32Array(NSMP);
  {
    let run = POOL_Y;
    for (let i = 0; i < NSMP; i++) {
      const p = lava.at(i * 0.05), ch = coneH(p.x, p.z), kc = smooth(0.12, 0.55, ch);
      lavaK[i] = kc;
      const y = lerp(POOL_Y,landH(p.x, p.z) - lerp(0.13, 0.04, kc),smooth(.23,.54,i*.05));
      run = Math.min(run, y);
      lavaY[i] = Math.max(SY + 0.025, run);
    }
  }
  const lavaAt = (s) => { const f = Math.max(0, Math.min(NSMP - 1.001, s / 0.05)), i = Math.floor(f), k = f - i; return { y: lerp(lavaY[i], lavaY[i + 1], k), kc: lerp(lavaK[i], lavaK[i + 1], k) }; };
  // 挖掘坑：圆角长方形的距离（里面为负）
  const pitSD = (x, z) => {
    const dx = x - DIG.x, dz = z - DIG.z, c = Math.cos(DIG.rot), s = Math.sin(DIG.rot);
    const lx = dx * c - dz * s, lz = dx * s + dz * c, rr = 0.2;
    const qx = Math.abs(lx) - (DIG.hw - rr), qz = Math.abs(lz) - (DIG.hd - rr);
    return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - rr;
  };
  // 温泉：歪一点的椭圆
  const springWob = (th) => 0.05 * Math.sin(3 * th + 0.8) + 0.03 * Math.cos(5 * th);
  const springSD = (x, z) => {
    const dx = x - SPRING.x, dz = z - SPRING.z, c = Math.cos(SPRING.rot), s = Math.sin(SPRING.rot);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    return (Math.hypot(lx / SPRING.a, lz / SPRING.b) - 1 - springWob(Math.atan2(lz, lx))) * Math.min(SPRING.a, SPRING.b);
  };
  // A level excavation floor keeps the partially exposed bones at the surface.
  const digLevel = landH(DIG.x, DIG.z);
  function carve(x, z, h) {
    const dS = springSD(x, z);
    if (dS < 0.14) h = Math.min(h, -0.4 + (h + 0.4) * smooth(-0.3, 0.14, dS));
    const dP = pitSD(x, z);
    if (dP < 0.38) h = lerp(digLevel, h, smooth(0, 0.38, dP));
    if (dP < 0.04) h -= (0.3 + 0.03 * vnoise(x * 6, z * 6)) * (1 - smooth(-0.1, 0.04, dP));
    const L = lava(x, z);
    if (L.d < 0.85) {
      const kc = lavaAt(L.s).kc;
      const w = flowWidth(L.s,kc);
      h -= .38 * (1 - smooth(w-.08,w+.13,L.d));
      h += (1 - kc) * 0.07 * smooth(0.36, 0.5, L.d) * (1 - smooth(0.55, 0.85, L.d)); // 熔岩冷下来堆成的"堤"
    }
    return h;
  }
  const heightAt = (x, z) => carve(x, z, landH(x, z));
  const waterAt = (x, z) => {
    const { d, s } = lava(x, z);
    return springSD(x, z) < 0.12 || d < flowWidth(s, lavaAt(s).kc) + .08 || coneInfo(x, z).r < VO.rim + 0.1;
  };
  return { coastSD, coastPoly, lava, lavaAt, pathLines, coneInfo, coneH, landH, heightAt, waterAt, springSD, springWob, pitSD, digLevel };
}

// 火山外壳：沿等高线放样。每层有坚硬的岩帽、内缩的风化面，向下逐渐分岔成冲沟。
function basaltCone(T) {
  const pos = [], cols = [], idx = [];
  const put = (x, y, z, c) => { pos.push(x, y, z); cols.push(c.r, c.g, c.b); };
  const quad = (a, b, c, d) => idx.push(a, b, c, c, b, d);
  const N = 128, tau = Math.PI * 2;
  // 半径、高度、径向台阶、岩色。山脚接回原地形。
  const profile = [
    [0.48, 2.73, 0, 0xff631c], [0.66, 2.93, 0, 0xe7491c], [0.72, 3.06, 0, 0x9f3f36],
    [0.77, 3.29, 0, 0x583b4c], [0.82, 3.44, 0, 0x635062], [0.88, 3.47, 0, 0x857080],
    [0.99, 3.45, 0, 0x796777], [1.03, 3.39, 0, 0x52485f], [1.07, 3.19, 0, 0x50455d],
    [1.10, 3.11, -0.03, 0x493c4d], [1.14, 3.07, 0.024, 0x865453],
    [1.18, 2.99, 0.036, 0xae624d], [1.22, 2.93, 0.038, 0xa15343], [1.26, 2.86, 0, 0x764452],
    [1.32, 2.72, 0, 0x63536b], [1.47, 2.38, 0.014, 0x6b607e],
    [1.56, 2.21, -0.024, 0x554b65], [1.58, 2.17, -0.022, 0x51475f],
    [1.62, 2.12, 0.064, 0x877586], [1.66, 2.065, 0.077, 0x74647a],
    [1.72, 1.93, 0.044, 0x625770], [1.81, 1.70, -0.02, 0x584b60],
    [1.86, 1.64, -0.015, 0x834b46], [1.89, 1.59, 0.046, 0xb26852], [1.93, 1.52, 0.047, 0x985041],
    [1.99, 1.43, 0.008, 0x784a53], [2.08, 1.22, 0, 0x645772],
    [2.18, 1.03, -0.024, 0x534861], [2.25, 0.94, 0.048, 0x80758a], [2.31, 0.87, 0.056, 0x706580],
    [2.43, 0.67, 0.04, 0x635872], [2.53, 0.53, 0, 0x655771], [2.64, 0.4, 0, 0x735767],
    [2.73, 0.32, 0, 0x895451], [2.86, 0.17, 0, 0x835649]
  ];
  for (let i = 0; i < N; i++) {
    const a = tau * i / N, dx = Math.cos(a), dz = Math.sin(a);
    const k = T.coneInfo(VO.x + dx, VO.z + dz).k;
    const rim = 0.13 * Math.sin(5 * a - 0.3) + 0.09 * Math.sin(9 * a) + 0.043 * Math.cos(21 * a + 3) + 0.067 * vnoise(dx * 17, dz * 17);
    for (let j = 0; j < profile.length; j++) {
      const [r, h, step, color] = profile[j];
      const t = smooth(1, 2.6, r), fade = smooth(2.69, 2.28, r);
      const warp = a + 0.055 * Math.sin(4 * a + r * 1.6) + 0.021 * Math.sin(9 * a - r * 2);
      const fold = Math.cos(16 * warp + 0.7 * Math.sin(7 * a));
      const flute = Math.cos(32 * warp + Math.sin(11 * a + r * 3));
      const groove = smooth(0.5, -0.92, fold);
      const fissure = smooth(-0.59, -1, flute);
      const gully = groove * 0.64 + fissure * 0.36;
      const strata = Math.sin(a * 4 + r * 3) * 0.104 + 0.066 * Math.sin(8 * a - 3 * r) + 0.033 * Math.sin(17 * a + r * 4)
        + 0.09 * vnoise(dx * 9 + r, dz * 9 - r * 2) + 0.038 * vnoise(dx * 18 - r, dz * 18);
      const relief = (0.58 - gully) * (0.2 + 0.23 * t) + step * (0.72 + 0.58 * Math.sin(5 * a - r * 4) - 0.46 * groove);
      const rad = r * k + relief * fade * smooth(0.5, 1, r);
      const x = VO.x + dx * rad, z = VO.z + dz * rad;
      const { d, s } = T.lava(x, z), la = T.lavaAt(s);
      const w = flowWidth(s, la.kc) + 0.06 * Math.sin(s * 3.1);
      const bank = smooth(w - 0.055, w + 0.16, d);
      let y = h * VO.H / 3.35 + (rim * smooth(1.47, 0.9, r) + strata * smooth(0.94, 1.46, r)) * smooth(0.65, 0.85, r);
      if (fade < 1) y = lerp(T.heightAt(x, z), y, fade) + 0.065 * smooth(2.4, 2.6, r) - 0.24 * smooth(2.68, 2.86, r);
      if (bank < 1 && r > 0.65) y = lerp(la.y - 0.09, y, bank);
      const tone = 1 - 0.39 * gully - 0.06 * fissure;
      const c = new THREE.Color(color).multiply(new THREE.Color(tone + 0.04, tone, tone));
      if (j > 8 && j < 28) {
        const oxide = smooth(0.08, 0.8, groove + 0.42 * Math.cos(7 * a + r * 2));
        if ((j >= 10 && j <= 13) || (j >= 22 && j <= 25)) c.lerp(new THREE.Color(0x51465c), oxide * 0.72);
      }
      if (j >= 32) c.lerp(new THREE.Color(0x845a55), 0.55);
      if (bank < 1) c.lerp(new THREE.Color(0xc24524), (1 - bank) ** 2);
      put(x, y, z, c);
      const v = i * profile.length + j, next = ((i + 1) % N) * profile.length + j;
      if (j) quad(v - 1, next - 1, v, next);
    }
  }
  const slopeEnd = idx.length;
  // 熔岩两岸：凝固的深色熔壳，断口露出赤红色的内壁。
  for (const side of [-1, 1]) {
    const random = mulberry(572 + side);
    for (let s = 0; s < 6.35;) {
      const len = 0.115 + random() * 0.23, size = 0.078 + random() * 0.109;
      for (const u of [0, 0.16, 0.79, 1]) {
        const at = s + len * u, p = T.lava.at(at), { y, kc } = T.lavaAt(at);
        const w = flowWidth(at, kc) + 0.06 * Math.sin(at * 3.1);
        const lip = w - 0.058 + 0.057 * random(), b = u === 0 || u === 1 ? 0.39 : 1;
        const row = [[lip, -0.16, 0xc84022], [lip, 0.029, 0x9a3825], [lip + 0.046, size * b, 0x4d3542],
          [w + 0.107, size * b + 0.028, 0x6b5560], [w + 0.15, -0.13, 0x3d3341]];
        for (let j = 0; j < row.length; j++) {
          const [off, dy, color] = row[j], v = pos.length / 3, n = row.length;
          put(p.x - p.tz * off * side, y + dy, p.z + p.tx * off * side, new THREE.Color(color).multiplyScalar(0.5 + b * 0.52));
          if (u && j) {
            if (side > 0) quad(v - n - 1, v - n, v - 1, v);
            else quad(v - n - 1, v - 1, v - n, v);
          }
        }
      }
      s += len * 0.96;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  // 保留小部分断面的棱角
  const cut = geo.toNonIndexed(), soft = cut.attributes.normal.clone();
  cut.computeVertexNormals();
  const { normal: normals, color } = cut.attributes;
  // 硬岩与铁锈夹层的交界处切出分层
  for (let i = 0; i < slopeEnd; i += 6) {
    const j = (i / 6) % (profile.length - 1);
    const hard = [6, 9, 10, 12, 13, 17, 19, 21, 22, 24, 25, 27, 28].includes(j);
    const f = hard ? 0.82 : 0.34;
    const variance = 1 + 0.087 * Math.sin(1.78 * Math.floor(i / (6 * (profile.length - 1))) + 0.25 * j);
    const tint = new THREE.Color(0, 0, 0);
    for (const k of [0, 1, 2, 5]) tint.add(_c.fromBufferAttribute(color, i + k));
    tint.multiplyScalar(variance / 4);
    for (let k = i; k < i + 6; k++) {
      _c.fromBufferAttribute(color, k).lerp(tint, f);
      color.setXYZ(k, _c.r, _c.g, _c.b);
    }
  }
  for (let i = 0; i < normals.count; i++) {
    _v.fromBufferAttribute(normals, i).lerp(_p.fromBufferAttribute(soft, i), 0.62).normalize();
    normals.setXYZ(i, _v.x, _v.y, _v.z);
  }
  // 河岸归入普通岩石，避免扩大火山的点击范围
  const slope = new THREE.BufferGeometry(), banks = new THREE.BufferGeometry();
  for (const [key, attr] of Object.entries(cut.attributes)) {
    const end = slopeEnd * attr.itemSize;
    slope.setAttribute(key, new THREE.BufferAttribute(attr.array.subarray(0, end), attr.itemSize));
    banks.setAttribute(key, new THREE.BufferAttribute(attr.array.subarray(end), attr.itemSize));
  }
  return { slope, banks };
}

/* ================================================================ 颜色 */
const COL = {
  grass: [0x7ec86a, 0x72bf61, 0x8ad075, 0x67b55c], grassEdge: 0x56a058, soil: 0xbb7f58, soilD: 0x9c6648,
  sand: 0x5f5a6c, sandL: 0x716b7e, wet: 0x48434f, path: 0xebd5a2, pathD: 0xdcc08a,
  basalt: [0x625a78, 0x6e6786, 0x575070, 0x686180], rust: [0xa8594a, 0x96503f, 0xb8684f], soot: 0x4e4659,
  crust: 0x3b3139, hotRock: 0x8a3628, travertine: 0xf0e7d2, springBed: 0x86d6ca,
  strata: [0xd0a26a, 0xb5804f, 0xe0ba82, 0xa06e47],
  bone: 0xf5edd8, boneD: 0xe3d5b4, socket: 0x6a5240, iron: 0x4f4d5c,
  wood: 0xa8774f, woodD: 0x6b4a36, woodL: 0xd5ad7a, plank: [0xc49a6b, 0xb88b5d], drift: 0xc9b8a2,
  bamboo: 0xcdbd74, bambooD: 0xa9985a, rope: 0xd9c08a,
  leaf: [0x5fb34f, 0x4fa246, 0x6cc05a], leafD: 0x3d8a40, monstera: 0x3f9a55, monsteraL: 0x55b066,
  hib: [0xf0465a, 0xff7aa2, 0xff9a3c, 0xf8d24a], basaltRock: [0x5a5268, 0x4d465c, 0x665e76, 0x544c64],
};
const frondCol = (pal) => ({ face: (x, y, z, nx, ny) => (ny > 0.55 ? pal[0] : ny > 0.0 ? pal[1] : pal[2]) });
const LEAF_PALS = [[0x7ccc62, 0x5fb34f, 0x3f8a40], [0x6cc35a, 0x55a94a, 0x3a823d], [0x86d26a, 0x66b955, 0x44904a]];

/* ================================================================ Points：光晕（夜灯 / 熔岩一直亮的光）、蒸汽、火星 */
const HALO_VS = `attribute float aSize; attribute float aPhase; attribute vec3 aColor;
  uniform float uK; uniform float uT; uniform float uScale; uniform float uFlick;
  varying vec3 vC; varying float vA;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float f = 1.0 - uFlick + uFlick * (0.75 + 0.25 * sin(uT * 6.3 + aPhase * 17.0) * sin(uT * 2.3 + aPhase * 5.0));
    gl_PointSize = clamp(aSize * uScale / max(0.2, -mv.z), 0.0, 420.0) * (0.85 + 0.15 * f);
    vC = aColor; vA = uK * f;
  }`;
const HALO_FS = `uniform sampler2D uMap; varying vec3 vC; varying float vA;
  void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA); }`;
let GLOW_TEX = null, PUFF_TEX = null;
const glowTexOnce = () => (GLOW_TEX ||= makeGlowTex());
function makeGlowTex() {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
// 蒸汽团：边缘比较实的软圆（卡通一点，不是一团雾）
function puffTexOnce() {
  if (PUFF_TEX) return PUFF_TEX;
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 31);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.55, "rgba(255,255,255,0.85)"); g.addColorStop(0.8, "rgba(255,255,255,0.35)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return (PUFF_TEX = new THREE.CanvasTexture(c));
}
const scaleHook = (pts, U) => { pts.onBeforeRender = (r, s, cam) => { r.getDrawingBufferSize(_v2); U.uScale.value = (_v2.y * 0.5) / Math.tan(((cam.fov || 32) * Math.PI) / 360); }; };
function makePoints(list, tex, flick) {
  const n = list.length, pos = new Float32Array(n * 3), size = new Float32Array(n), ph = new Float32Array(n), col = new Float32Array(n * 3);
  list.forEach((h, i) => { pos.set([h.x, h.y, h.z], i * 3); size[i] = h.size; ph[i] = h.ph ?? i * 0.37; _c.setHex(h.color); col.set([_c.r, _c.g, _c.b], i * 3); });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
  g.setAttribute("aPhase", new THREE.BufferAttribute(ph, 1));
  g.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
  const U = { uMap: { value: tex }, uK: { value: 0 }, uT: { value: 0 }, uScale: { value: 500 }, uFlick: { value: flick } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: HALO_VS, fragmentShader: HALO_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const pts = new THREE.Points(g, mat);
  pts.raycast = noRay;
  pts.renderOrder = 5;
  scaleHook(pts, U);
  pts.userData.U = U;
  return pts;
}
// 蒸汽：每个点有自己的起点、相位、速度、上升高度；在着色器里循环上升、变大、淡出。aGrp 分组（温泉的浓淡由 uGrp 控制）
const STEAM_VS = `attribute float aPh; attribute float aSpd; attribute float aH; attribute float aSize; attribute float aGrp; attribute float aSpread;
  uniform float uT; uniform vec4 uGrp; uniform float uScale; uniform vec2 uWind;
  varying float vA;
  void main(){
    float k = fract(uT * aSpd + aPh);
    vec3 p = position;
    p.y += k * aH;
    p.x += sin(aPh * 23.0 + uT * 0.8) * aSpread * k + uWind.x * k * k;
    p.z += cos(aPh * 17.0 + uT * 0.7) * aSpread * k + uWind.y * k * k;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float g = aGrp < 0.5 ? uGrp.x : aGrp < 1.5 ? uGrp.y : aGrp < 2.5 ? uGrp.z : uGrp.w;
    vA = smoothstep(0.0, 0.2, k) * (1.0 - smoothstep(0.5, 1.0, k)) * g;
    gl_PointSize = g > 0.001 ? clamp(aSize * (0.45 + k * 1.15) * uScale / max(0.2, -mv.z), 0.0, 320.0) : 0.0;
  }`;
const STEAM_FS = `uniform sampler2D uMap; uniform vec3 uCol; uniform float uAlpha; varying float vA;
  void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(uCol, t.a * vA * uAlpha); }`;
// 一次性的粒子（挖到化石的土 + 闪光、烤肉的火星 + 烟、火山喷发的火星）：CPU 算，平时不画
const FX_VS = `attribute vec3 aColor; attribute float aSize; attribute float aAlpha; uniform float uScale; varying vec3 vC; varying float vA;
  void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(0.2, -mv.z), 0.0, 300.0); vC = aColor; vA = aAlpha; }`;
const FX_FS = `uniform sampler2D uMap; varying vec3 vC; varying float vA;
  void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA); }`;
function makeFx(n, tex, additive) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3).fill(-50), col = new Float32Array(n * 3), size = new Float32Array(n), alpha = new Float32Array(n);
  const A = (arr, k) => new THREE.BufferAttribute(arr, k).setUsage(THREE.DynamicDrawUsage);
  g.setAttribute("position", A(pos, 3)); g.setAttribute("aColor", A(col, 3)); g.setAttribute("aSize", A(size, 1)); g.setAttribute("aAlpha", A(alpha, 1));
  const U = { uMap: { value: tex }, uScale: { value: 500 } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: FX_VS, fragmentShader: FX_FS, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false; pts.raycast = noRay; pts.renderOrder = 6; pts.visible = false;
  scaleHook(pts, U);
  const ps = Array.from({ length: n }, () => ({ age: 1, life: 0 }));
  let live = 0;
  return {
    pts,
    // o：{ x, y, z, vx, vy, vz, g（重力）, drag, life, delay, s0, s1, c: hex, a, tw（闪烁） }
    spawn(o) {
      const p = ps.find((q) => q.age >= q.life);
      if (!p) return;
      Object.assign(p, { vx: 0, vy: 0, vz: 0, g: 0, drag: 0, s0: 0.1, s1: 0.1, a: 1, tw: 0 }, o);
      p.age = -(o.delay || 0);
      _c.setHex(o.c ?? 0xffffff); p.cr = _c.r; p.cg = _c.g; p.cb = _c.b;
      live = 1;
    },
    step(dt, t) {
      if (!live) return;
      let any = 0;
      ps.forEach((p, i) => {
        if (p.age >= p.life) { alpha[i] = 0; return; }
        p.age += dt;
        if (p.age < 0) { alpha[i] = 0; any = 1; return; }
        if (p.age >= p.life) { alpha[i] = 0; return; }
        any = 1;
        p.vy -= p.g * dt;
        const dr = Math.max(0, 1 - p.drag * dt);
        p.vx *= dr; p.vy *= dr; p.vz *= dr;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        const k = p.age / p.life;
        pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
        col[i * 3] = p.cr; col[i * 3 + 1] = p.cg; col[i * 3 + 2] = p.cb;
        size[i] = lerp(p.s0, p.s1, k);
        alpha[i] = p.a * smooth(0, 0.08, k) * (1 - smooth(0.6, 1, k)) * (p.tw ? 0.55 + 0.45 * Math.sin(t * 25 + i * 1.7) : 1);
      });
      live = any;
      pts.visible = !!any;
      for (const k of ["position", "aColor", "aSize", "aAlpha"]) g.attributes[k].needsUpdate = true;
    },
  };
}

/* ================================================================ 熔岩 / 温泉的着色器 */
const NIGHT_TINT = "vec3 nightTint(vec3 c){ return c * mix(vec3(1.0), vec3(0.36, 0.44, 0.74), uNight); }";
// 熔岩：沃罗诺伊格子 = 一块块黑壳，格子之间的裂缝 = 发光的岩浆；不受光照（白天夜里都自己发光），夜里裂缝更亮、黑壳更暗
const LAVA_COMMON = `uniform float uT; uniform float uNight; uniform float uBoost;
  vec2 h22(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
  vec3 cells(vec2 p){
    vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0; vec2 id = vec2(0.0);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y)), o = h22(i + g);
      vec2 oo = 0.5 + 0.36 * sin(uT * 0.45 + 6.2831 * o);
      vec2 r = g + oo - f; float d = dot(r, r);
      if (d < d1) { d2 = d1; d1 = d; id = i + g; } else if (d < d2) d2 = d;
    }
    return vec3(sqrt(d2) - sqrt(d1), h22(id));
  }
  // e：离裂缝多远；hot：1 = 刚冲下来几乎没结壳，0 = 冷了；sh：这块壳的明暗
  vec3 lavaCol(float e, float hot, float sh){
    float crust = smoothstep(0.06 + 0.3 * hot, 0.1 + 0.34 * hot, e) * (1.0 - 0.9 * smoothstep(0.82, 1.0, hot));
    float core = 1.0 - smoothstep(0.0, 0.05 + 0.07 * hot, e);
    vec3 molten = mix(vec3(1.0, 0.34, 0.05), vec3(1.0, 0.72, 0.18), smoothstep(0.2, 0.9, hot) * 0.6 + core * 0.4);
    molten = mix(molten, vec3(1.0, 0.95, 0.62), core * core * (0.55 + 0.4 * uBoost));
    vec3 cr = mix(vec3(0.2, 0.1, 0.14), vec3(0.32, 0.15, 0.15), step(0.5, sh)) * mix(1.0, 0.62, uNight);
    return mix(molten * (1.0 + 0.2 * uNight + 0.45 * uBoost), cr, crust);
  }`;
function lavaRiverMat(U) {
  return new THREE.ShaderMaterial({
    uniforms: U, transparent: true,
    vertexShader: "attribute float aHot; varying vec2 vUv; varying float vHot; void main(){ vUv = uv; vHot = aHot; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `varying vec2 vUv; varying float vHot; ${LAVA_COMMON}
      void main(){
        float hot = clamp(vHot, 0.0, 1.0), cool = clamp(-vHot, 0.0, 1.0);
        vec2 p = vec2(vUv.x * 5.0, vUv.y * 5.1 - uT * mix(0.2, 1.1, hot));
        vec3 cc = cells(p);
        float side = abs(vUv.x - 0.5) * 2.0;
        float h = hot * (1.0 - 0.5 * smoothstep(0.5, 1.0, side));
        vec3 c = lavaCol(cc.x, h, cc.y);
        c = mix(c, vec3(0.16, 0.13, 0.17) * mix(1.0, 0.6, uNight), cool * smoothstep(0.08, 0.14, cc.x));
        gl_FragColor = vec4(c, 1.0 - smoothstep(0.55, 1.0, cool));
      }`,
  });
}
function lavaPoolMat(U) {
  return new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `varying vec2 vP; ${LAVA_COMMON}
      void main(){
        float r = length(vP);
        float a = uT * 0.08;
        vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * vP;
        vec3 cc = cells(q * 3.4 + 7.0);
        vec3 c = lavaCol(cc.x, 0.62 - 0.3 * smoothstep(0.3, 0.75, r), cc.y);
        // 冒泡：几个地方一圈一圈亮起来
        float b = 0.0;
        for (int i = 0; i < 3; i++) { float fi = float(i); vec2 bc = vec2(sin(fi * 2.1 + floor(uT * 0.4 + fi * 0.33) * 1.7), cos(fi * 1.3 + floor(uT * 0.4 + fi * 0.33) * 2.3)) * 0.35; float k = fract(uT * 0.4 + fi * 0.33); b += (1.0 - smoothstep(0.0, 0.03, abs(length(vP - bc) - k * 0.16))) * (1.0 - k); }
        c = mix(c, vec3(1.0, 0.92, 0.55), clamp(b, 0.0, 1.0) * 0.8);
        gl_FragColor = vec4(c * (1.0 + 0.4 * uBoost), 1.0);
      }`,
  });
}
// 温泉水：乳白的松石绿（岸边浅、中间深一点）+ 慢慢晃的亮斑 + 两三处涟漪 + 岸边白边；夜里微微发光
function springMat(U, cx, cz) {
  return new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: "attribute float aEdge; varying float vE; varying vec2 vP; void main(){ vE = aEdge; vP = aEdge>1.1 ? position.xy : position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `varying float vE; varying vec2 vP; uniform float uT; uniform float uNight; ${NIGHT_TINT}
      float ring(vec2 c, float sp, float ph){ float r = length(vP - c); return step(0.86, fract(r * 3.4 - uT * sp + ph)) * (1.0 - smoothstep(0.1, 0.5, r)); }
      void main(){
        vec3 c = mix(vec3(0.7, 0.93, 0.89), vec3(0.11, 0.78, 0.81), smoothstep(0.0, 1.0, vE));
        float sh = sin(vP.x * 6.5 + uT * 0.9) * sin(vP.y * 5.5 - uT * 0.7);
        c = mix(c, vec3(0.86, 0.99, 0.96), step(0.72, sh) * 0.45 * vE);
        float rr = ring(vec2(${(cx + 0.35).toFixed(2)}, ${(cz - 0.1).toFixed(2)}), 0.45, 0.0) + ring(vec2(${(cx - 0.4).toFixed(2)}, ${(cz + 0.12).toFixed(2)}), 0.38, 0.5);
        c = mix(c, vec3(0.95, 1.0, 1.0), clamp(rr, 0.0, 1.0) * 0.4 * vE);
        c = mix(c, vec3(1.0), (1.0 - smoothstep(0.0, 0.2, vE)) * 0.8);
        if(vE>1.1) {
          float streak=sin(vP.x*57.0+sin(vP.y*7.0+uT*4.0)*.4);
          c=mix(vec3(.09,.66,.83),vec3(.87,1.,1.),smoothstep(.05,.94,streak)*.62+vE-1.25);
        }
        gl_FragColor = vec4(c * mix(vec3(1.0), vec3(0.42, 0.56, 0.68), uNight) + vec3(0.05, 0.12, 0.11) * uNight * vE, mix(0.97, 0.88, vE));
      }`,
  });
}

/* ================================================================ 小件（岛上用、主岛装饰也用） */
// 提基火把：竹竿 + 编织的小杯；返回火苗的局部高度（火苗是单独的实例）
function torchParts(P, list, h = 1.0) {
  if (SHAPES && SHAPES.vo_torch) { // Blender 火把：竹节、编织杯、绑绳、脚下火山石；杯口烧红的油还是代码画（一直发光）
    P(list, SHAPES.vo_torch, "keep", [0, 0, 0], 0, [1, h, 1]);
    P(list, new THREE.CylinderGeometry(0.075, 0.075, 0.01, 10), 0xff8a2a, [0, h + 0.128, 0], 0, 1, 2.8);
    return h + 0.14;
  }
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.4; P(list, lavaRock(0.07, i + 3, 0.7), COL.basaltRock[i % 4], [Math.cos(a) * 0.07, 0.03, Math.sin(a) * 0.07], i); }
  P(list, new THREE.CylinderGeometry(0.028, 0.034, h, 6, 1, true), COL.bamboo, [0, h / 2, 0]);
  for (const y of [0.3, 0.62]) P(list, new THREE.CylinderGeometry(0.037, 0.037, 0.025, 6, 1, true), COL.bambooD, [0, y * h, 0]);
  P(list, new THREE.CylinderGeometry(0.085, 0.05, 0.15, 8), { face: (x, y, z) => ((Math.floor((Math.atan2(z, x) + Math.PI) * 2.2 + y * 22) % 2) ? 0x8a6a3a : 0xb08a4e) }, [0, h + 0.06, 0]);
  P(list, new THREE.TorusGeometry(0.083, 0.014, 3, 9), 0x5a4028, [0, h + 0.135, 0], [Math.PI / 2, 0, 0]);
  P(list, new THREE.CylinderGeometry(0.07, 0.07, 0.01, 10), 0xff8a2a, [0, h + 0.13, 0], 0, 1, 2.8); // 杯口烧红的油
  return h + 0.14;
}
// 火苗：外焰橘红 + 内焰黄（MeshBasic，不受光照）
function flameGeo() {
  const col = (c) => (geo) => { const n = geo.attributes.position.count, a = new Float32Array(n * 3); _c.setHex(c); for (let i = 0; i < n; i++) a.set([_c.r, _c.g, _c.b], i * 3); geo.setAttribute("color", new THREE.BufferAttribute(a, 3)); return geo; };
  const strip = (g) => { g.deleteAttribute("uv"); g.deleteAttribute("normal"); return g; };
  const outer = strip(new THREE.SphereGeometry(0.075, 8, 5)); outer.scale(1, 1.0, 0.7); outer.translate(0, 0.07, 0);
  const tip = strip(new THREE.ConeGeometry(0.068, 0.17, 9, 1, true)); tip.scale(1, 1, 0.7); tip.translate(0, 0.19, 0);
  const inner = strip(new THREE.SphereGeometry(0.05, 7, 5)); inner.scale(0.85, 0.95, 1.25); inner.translate(0, 0.065, 0);
  const itip = strip(new THREE.ConeGeometry(0.044, 0.11, 8, 1, true)); itip.scale(0.85, 1, 1.25); itip.translate(0, 0.15, 0);
  return mergeGeometries([col(0xff6a1a)(outer), col(0xff7a22)(tip), col(0xffd24a)(inner), col(0xffe27a)(itip)].map((g) => g.index ? g.toNonIndexed() : g), false);
}
// 椰子树：一节一节往上收的树干（带弯）+ 一圈下垂的锯齿叶 + 几个椰子。trunk / crown：两个零件列表（树冠单独一个网格，能变透明）
function palmParts(P, trunk, crown, { h = 2.1, lean = 0.28, leanA = 0, seed = 1, nf = 7, fl = 1.0 } = {}) {
  const rr = mulberry(seed * 131 + 7), lx = Math.sin(leanA), lz = Math.cos(leanA);
  const NS = 8, pts = [];
  for (let i = 0; i <= NS; i++) { const u = i / NS, off = lean * h * u * u; pts.push([lx * off, h * u, lz * off]); }
  for (let i = 0; i < NS; i++) {
    const r0 = 0.1 * (1 - 0.32 * (i / NS)) * (h / 2.1) ** 0.5, a = pts[i], b = pts[i + 1];
    rod(P, trunk, a, [lerp(a[0], b[0], 1.08), lerp(a[1], b[1], 1.08), lerp(a[2], b[2], 1.08)], r0, r0 * 0.78, i % 2 ? 0x9c7a56 : 0x8a6a4b, 7);
  }
  const top = pts[NS];
  P(crown, new THREE.SphereGeometry(0.1, 8, 6), 0x5e9a48, [top[0], top[1] + 0.02, top[2]], 0, [1, 0.7, 1]);
  for (let k = 0; k < 3; k++) { const a = k * 2.1 + seed; P(trunk, new THREE.SphereGeometry(0.068, 6, 4), k === 1 ? 0x8a9a3a : 0x7a5232, [top[0] + Math.cos(a) * 0.085, top[1] - 0.08, top[2] + Math.sin(a) * 0.085]); }
  const pal = LEAF_PALS[seed % 3];
  for (let k = 0; k < nf; k++) {
    const a = (k / nf) * Math.PI * 2 + rr() * 0.5, len = (0.95 + rr() * 0.3) * fl;
    const g = leafGeo(serrated(6, 0.2), len, { th: 0.016, arch: 0.32, droop: 0.62 + rr() * 0.18, fold: 0.55 });
    P(crown, g, frondCol(k % 2 ? pal : LEAF_PALS[(seed + 1) % 3]), [top[0], top[1] + 0.03, top[2]], [0, a, 0.12 - rr() * 0.22]);
  }
  return top;
}
// 龟背竹：一丛心形缺口大叶子（各自朝外歪）
function monsteraParts(P, list, s = 1, seed = 1) {
  const rr = mulberry(seed * 77 + 1);
  const n = 6;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rr() * 0.6, len = (0.36 + rr() * 0.12) * s, up = 0.12 + rr() * 0.18;
    rod(P, list, [0, 0, 0], [Math.cos(a) * 0.12 * s, (0.22 + up) * s, -Math.sin(a) * 0.12 * s], 0.012 * s, 0.01 * s, 0x4f8f3e, 4, 0, true);
    P(list, leafGeo(MONSTERA, len, { th: 0.014, arch: 0.15, droop: 0.35, fold: 0.15 }), { face: (x, y, z, nx, ny) => (ny > 0.5 ? (k % 2 ? COL.monsteraL : COL.monstera) : 0x2f7a40) },
      [Math.cos(a) * 0.12 * s, (0.22 + up) * s, -Math.sin(a) * 0.12 * s], [0, a, 0.25 + rr() * 0.2]);
  }
}
// 蕨类：一圈细细的锯齿叶，弯弯地垂下来
function fernParts(P, list, s = 1, seed = 1) {
  const rr = mulberry(seed * 53 + 9);
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2 + rr() * 0.5;
    P(list, leafGeo(serrated(5, 0.16), (0.42 + rr() * 0.12) * s, { th: 0.012, arch: 0.7, droop: 0.95, fold: 0.3 }), frondCol(LEAF_PALS[(k + seed) % 3]), [0, 0.04 * s, 0], [0, a, 0.35]);
  }
}
// 扶桑花（五瓣小喇叭）+ 黄色花蕊
function hibiscusParts(P, list, x, y, z, col, s = 1, tilt = 0.4, ry = 0) {
  P(list, new THREE.ConeGeometry(0.075 * s, 0.07 * s, 5, 1, true), col, [x, y, z], [Math.PI + tilt, ry, 0]);
  P(list, new THREE.CylinderGeometry(0.008 * s, 0.008 * s, 0.07 * s, 4), 0xffe24a, [x, y + 0.03 * s, z], [tilt * 0.5, ry, 0]);
}
function hibiscusBushParts(P, list, s = 1, seed = 1) {
  const rr = mulberry(seed * 31 + 5);
  const blobs = [[0, 0.2, 0, 0.27], [0.19, 0.15, 0.07, 0.21], [-0.18, 0.14, 0.04, 0.2]];
  blobs.forEach(([x, y, z, r], i) => P(list, new THREE.SphereGeometry(r * s, 8, 5), (x2, y2, z2, ny) => (ny > 0.35 ? 0x5fae4e : ny > -0.2 ? 0x4c9a45 : 0x3c8040), [x * s, y * s, z * s], i, [1, 0.8, 1]));
  const c = COL.hib[seed % 4];
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + rr(), b = blobs[k % 3], R = b[3] * 0.92;
    hibiscusParts(P, list, (b[0] + Math.cos(a) * R * 0.75) * s, (b[1] + 0.06 + rr() * 0.08) * s, (b[2] + Math.sin(a) * R * 0.75) * s, k === 2 ? COL.hib[(seed + 1) % 4] : c, s, 0.5, a);
  }
}
// 木桶（温泉、挖掘场都用）
function bucketParts(P, list, x, y, z, s = 1, fill = 0x6a5040, ry = 0, tilt = 0) {
  P(list, new THREE.CylinderGeometry(0.11 * s, 0.09 * s, 0.17 * s, 12, 1, true), { face: (xx, yy, zz) => (Math.floor((Math.atan2(zz, xx) + 4) * 3.5) % 2 ? 0xc89a62 : 0xb5884f) }, [x, y + 0.085 * s, z], [tilt, ry, 0]);
  P(list, new THREE.CylinderGeometry(0.09 * s, 0.09 * s, 0.01, 12), fill, [x, y + 0.14 * s, z], [tilt, ry, 0]);
  P(list, new THREE.CylinderGeometry(0.09 * s, 0.09 * s, 0.01, 12), 0x8a6440, [x, y + 0.005, z], [tilt, ry, 0]);
  for (const k of [0.04, 0.13]) P(list, new THREE.TorusGeometry((0.093 + k * 0.12) * s, 0.008 * s, 3, 10), 0x4a3a32, [x, y + k * s, z], [Math.PI / 2 + tilt, 0, ry]);
}
// 提基面具（方块脸：大眼睛 + 宽嘴 + 牙）：在 P 的局部坐标里，脸朝 +z
function tikiFace(P, list, x, y, z, w = 0.2, h = 0.26, col = 0x3fa7a0, ry = 0) {
  const Q = (geo, c, p, r) => P(list, geo, c, [x + p[0] * Math.cos(ry) + p[2] * Math.sin(ry), y + p[1], z - p[0] * Math.sin(ry) + p[2] * Math.cos(ry)], [r ? r[0] : 0, ry + (r ? r[1] : 0), r ? r[2] : 0]);
  Q(new THREE.BoxGeometry(w, h, 0.1), col, [0, 0, 0]);
  Q(new THREE.BoxGeometry(w * 1.08, 0.04, 0.12), 0x5a3a2a, [0, h * 0.18, 0.01]); // 眉骨
  for (const sx of [-1, 1]) { Q(new THREE.CylinderGeometry(w * 0.16, w * 0.16, 0.03, 10), 0xfaf3e0, [sx * w * 0.23, h * 0.03, 0.05], [Math.PI / 2, 0, 0]); Q(new THREE.CylinderGeometry(w * 0.07, w * 0.07, 0.035, 8), 0x2a1d18, [sx * w * 0.23, h * 0.03, 0.06], [Math.PI / 2, 0, 0]); }
  Q(new THREE.BoxGeometry(w * 0.16, h * 0.22, 0.05), 0x5a3a2a, [0, -h * 0.12, 0.06]); // 鼻子
  Q(new THREE.BoxGeometry(w * 0.7, h * 0.2, 0.04), 0x2a1d18, [0, -h * 0.33, 0.045]); // 嘴
  for (let i = -2; i <= 2; i++) Q(new THREE.BoxGeometry(w * 0.09, h * 0.07, 0.03), 0xfaf3e0, [i * w * 0.13, -h * 0.27, 0.06]);
}
function ammoniteParts(P, list, x, y, z, s = 1, ry = 0) {
  P(list, new THREE.BoxGeometry(0.13 * s, 0.035 * s, 0.1 * s), 0x8a6440, [x, y + 0.0175 * s, z], ry);
  P(list, new THREE.CylinderGeometry(0.06 * s, 0.065 * s, 0.03 * s, 9), 0xd9ccb0, [x, y + 0.08 * s, z], [Math.PI / 2 - 0.25, ry, 0]);
  const pts = [];
  for (let i = 0; i <= 24; i++) { const a = i * 0.45, r = 0.008 + i * 0.0021; pts.push(new THREE.Vector3(Math.cos(a) * r * s, Math.sin(a) * r * s, 0)); }
  const sp = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.007 * s, 3);
  sp.rotateX(-0.25);
  P(list, sp, 0x9c7a52, [x, y + 0.08 * s, z + 0.018 * s], ry);
}

/* ================================================================ 恐龙骨架（化石馆展台上，按收集到的部位显示） */
const BONE_PARTS = ["skull", "spine", "ribs", "tail", "arms", "legs"];
// 每种恐龙的骨架点位（局部坐标：x 是身体方向，头朝 -x；y 向上，展台面 = 0；z 横向）
const SKEL = {
  trex: {
    neck: [[-0.46, 0.66], [-0.36, 0.64], [-0.26, 0.63]], back: [[-0.26, 0.63], [-0.08, 0.63], [0.1, 0.62], [0.2, 0.61]],
    tail: [[0.2, 0.61], [0.4, 0.59], [0.58, 0.53], [0.76, 0.45]], ribs: { x0: -0.24, x1: 0.06, n: 6, R0: 0.13, R1: 0.095, w: 0.85 },
    hip: [0.17, 0.57], hz: 0.085, knee: [0.08, 0.35], ankle: [0.2, 0.14], foot: [0.13, 0.035], legR: 0.03,
    sh: [-0.24, 0.52], sz: 0.07, elbow: [-0.21, 0.43], hand: [-0.29, 0.41], armR: 0.012, quad: false, skull: [-0.6, 0.66],
  },
  trike: {
    neck: [[-0.42, 0.5], [-0.33, 0.52], [-0.22, 0.54]], back: [[-0.22, 0.54], [-0.02, 0.57], [0.16, 0.56], [0.26, 0.53]],
    tail: [[0.26, 0.53], [0.45, 0.46], [0.61, 0.37], [0.76, 0.27]], ribs: { x0: -0.2, x1: 0.17, n: 7, R0: 0.17, R1: 0.14, w: 1.0 },
    hip: [0.22, 0.47], hz: 0.11, knee: [0.27, 0.27], ankle: [0.21, 0.1], foot: [0.2, 0.03], legR: 0.032,
    sh: [-0.18, 0.42], sz: 0.12, elbow: [-0.23, 0.24], hand: [-0.19, 0.03], armR: 0.028, quad: true, skull: [-0.56, 0.44],
  },
  stego: {
    neck: [[-0.6, 0.33], [-0.48, 0.38], [-0.36, 0.45]], back: [[-0.36, 0.45], [-0.14, 0.56], [0.06, 0.6], [0.22, 0.56]],
    tail: [[0.22, 0.56], [0.42, 0.48], [0.6, 0.37], [0.8, 0.27]], ribs: { x0: -0.26, x1: 0.12, n: 6, R0: 0.15, R1: 0.13, w: 0.9 },
    hip: [0.18, 0.5], hz: 0.1, knee: [0.24, 0.28], ankle: [0.18, 0.1], foot: [0.18, 0.03], legR: 0.03,
    sh: [-0.3, 0.38], sz: 0.1, elbow: [-0.33, 0.2], hand: [-0.3, 0.03], armR: 0.025, quad: true, skull: [-0.69, 0.3],
  },
};
function skeletonParts(P, list, species, have) {
  const S = SKEL[species] || SKEL.trex, H = new Set(have);
  const B = COL.bone, BD = COL.boneD;
  const bone = (a, b, r, k = 1.45) => { rod(P, list, a, b, r, r, B, 6); if (k) { P(list, new THREE.SphereGeometry(r * k, 6, 4), B, a); P(list, new THREE.SphereGeometry(r * k, 6, 4), B, b); } };
  const curve = (pts) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)));
  // 一串椎骨：沿曲线一节节的小鼓 + 上面一根小棘突
  const chain = (pts, n, r0, r1, spike = 0.05) => {
    const c = curve(pts);
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, p = c.getPointAt(u), t = c.getTangentAt(u), r = lerp(r0, r1, u);
      _q.setFromUnitVectors(UPV, t); const e = new THREE.Euler().setFromQuaternion(_q);
      P(list, new THREE.CylinderGeometry(r, r, Math.max(0.02, (c.getLength() / n) * 0.72), 6), i % 2 ? B : BD, [p.x, p.y, 0], [e.x, e.y, e.z]);
      if (spike) P(list, new THREE.BoxGeometry(0.014, spike * (1 - u * 0.6), 0.018), B, [p.x, p.y + r + spike * 0.4 * (1 - u * 0.6), 0], [0, 0, Math.atan2(t.y, t.x) * 0.5]);
    }
  };
  const spineAll = [...S.neck, ...S.back.slice(1)], spineC = curve(spineAll);
  const spineY = (x) => { let best = spineAll[0][1], bd = 9; for (let u = 0; u <= 1; u += 0.02) { const p = spineC.getPointAt(u); const d = Math.abs(p.x - x); if (d < bd) { bd = d; best = p.y; } } return best; };
  const rodTo = (x, y, z = 0) => rod(P, list, [x, 0, z], [x, y, z], 0.012, 0.012, COL.iron, 6);
  if (H.has("spine")) {
    chain(S.neck, 4, 0.03, 0.026, 0.035);
    chain(S.back, 6, 0.034, 0.032, 0.06);
    rodTo(S.back[1][0], S.back[1][1] - 0.03);
    if (species === "stego") { // 背上一排骨板（左右交错，中间最大）
      const c = curve([...S.neck.slice(1), ...S.back.slice(1), S.tail[1]]);
      const n = 9;
      for (let i = 0; i < n; i++) {
        const u = 0.06 + (i / (n - 1)) * 0.86, p = c.getPointAt(u), t = c.getTangentAt(u), k = Math.sin(Math.PI * (0.15 + u * 0.8)), hgt = 0.07 + 0.15 * k;
        const sh = new THREE.Shape();
        sh.moveTo(-hgt * 0.45, 0); sh.lineTo(-hgt * 0.32, hgt * 0.6); sh.lineTo(0, hgt); sh.lineTo(hgt * 0.38, hgt * 0.55); sh.lineTo(hgt * 0.45, 0); sh.closePath();
        const g = new THREE.ExtrudeGeometry(sh, { depth: 0.022, bevelEnabled: false });
        g.translate(0, 0, -0.011);
        P(list, g, i % 2 ? 0xeedcbc : 0xf3e6c8, [p.x, p.y + 0.02, i % 2 ? 0.018 : -0.018], [0, 0, Math.atan2(t.y, t.x) * 0.6]);
      }
    }
  }
  if (H.has("tail")) {
    chain(S.tail, 8, 0.03, 0.012, 0.04);
    const tm = S.tail[2];
    rodTo(tm[0], tm[1] - 0.02);
    if (species === "stego") { // 尾巴尖上的四根刺
      const e = S.tail[3];
      for (const [dx, sz, ang] of [[-0.06, 1, 0.5], [-0.06, -1, 0.5], [0.0, 1, 0.75], [0.0, -1, 0.75]]) rod(P, list, [e[0] + dx, e[1] + 0.01, 0], [e[0] + dx + 0.09, e[1] + 0.1, sz * 0.11 * ang], 0.014, 0.003, B, 6);
    }
  }
  if (H.has("ribs")) {
    const R = S.ribs;
    for (let i = 0; i < R.n; i++) {
      const u = i / (R.n - 1), x = lerp(R.x0, R.x1, u), rad = lerp(R.R0, R.R1, u) * (0.85 + 0.15 * Math.sin(Math.PI * u)), y = spineY(x);
      const gap = 0.55;
      P(list, new THREE.TorusGeometry(rad, 0.011, 3, 10, Math.PI * 2 - gap * 2), i % 2 ? B : BD, [x, y - rad * 0.98, 0], [0, Math.PI / 2, Math.PI / 2 + gap], [R.w, 1.1, 1]);
    }
    rodTo((R.x0 + R.x1) / 2, spineY((R.x0 + R.x1) / 2) - lerp(R.R0, R.R1, 0.5) * 2.05);
  }
  if (H.has("legs")) {
    for (const sz of [-1, 1]) {
      const z = sz * S.hz, Z = (p) => [p[0], p[1], z];
      bone(Z(S.hip), Z(S.knee), S.legR * 1.15);
      bone(Z(S.knee), Z(S.ankle), S.legR);
      bone(Z(S.ankle), Z(S.foot), S.legR * 0.75, 1.2);
      for (const tz of [-0.03, 0, 0.03]) rod(P, list, [S.foot[0], S.foot[1], z + tz * 0.5], [S.foot[0] - 0.08, 0.012, z + tz * 1.6], 0.012, 0.005, B, 5);
      // 骨盆（髂骨：扁扁的一片）
      P(list, new THREE.SphereGeometry(0.09, 10, 7), BD, [S.hip[0] + 0.01, S.hip[1] + 0.03, sz * (S.hz - 0.03)], 0, [1.1, 0.55, 0.22]);
    }
  }
  if (H.has("arms")) {
    for (const sz of [-1, 1]) {
      const z = sz * S.sz, Z = (p) => [p[0], p[1], z];
      bone(Z(S.sh), Z(S.elbow), S.armR * 1.1);
      bone(Z(S.elbow), Z(S.hand), S.armR);
      if (!S.quad) for (const dz of [-0.012, 0.012]) rod(P, list, Z(S.hand), [S.hand[0] - 0.035, S.hand[1] - 0.025, z + dz], 0.007, 0.002, B, 4);
      else P(list, new THREE.SphereGeometry(S.armR * 1.5, 8, 6), B, [S.hand[0], 0.02, z], 0, [1.3, 0.6, 1.2]);
      P(list, new THREE.SphereGeometry(0.05, 8, 6), BD, [S.sh[0] + 0.02, S.sh[1] + 0.04, sz * (S.sz - 0.02)], 0, [0.8, 1.2, 0.3]); // 肩胛骨
    }
  }
  if (H.has("skull")) {
    const [hx, hy] = S.skull, eye = (x, y, z, r) => { P(list, new THREE.SphereGeometry(r, 8, 6), COL.socket, [x, y, z], 0, [1, 1, 0.5]); };
    if (species === "trex") {
      P(list, new THREE.SphereGeometry(0.1, 12, 9), B, [hx + 0.03, hy + 0.01, 0], 0, [1.7, 0.9, 0.62]); // 头骨
      P(list, new THREE.BoxGeometry(0.2, 0.08, 0.1), B, [hx - 0.1, hy - 0.01, 0], [0, 0, 0.08]); // 上颌
      P(list, new THREE.BoxGeometry(0.24, 0.045, 0.09), BD, [hx - 0.06, hy - 0.085, 0], [0, 0, 0.2]); // 下颌（张着嘴）
      for (const sz of [-1, 1]) {
        eye(hx + 0.07, hy + 0.035, sz * 0.058, 0.026);
        eye(hx - 0.02, hy - 0.005, sz * 0.052, 0.022); // 鼻前孔
        for (let i = 0; i < 6; i++) P(list, new THREE.ConeGeometry(0.009, 0.035, 4), 0xffffff, [hx - 0.18 + i * 0.036, hy - 0.06, sz * 0.04], [Math.PI, 0, 0]);
        for (let i = 0; i < 5; i++) P(list, new THREE.ConeGeometry(0.008, 0.03, 4), 0xffffff, [hx - 0.15 + i * 0.036, hy - 0.06 - i * 0.008, sz * 0.035], [0, 0, 0.2]);
      }
      rodTo(hx + 0.04, hy - 0.08);
    } else if (species === "trike") {
      P(list, new THREE.SphereGeometry(0.1, 12, 9), B, [hx, hy, 0], 0, [1.25, 0.95, 0.85]);
      P(list, new THREE.ConeGeometry(0.06, 0.14, 8), BD, [hx - 0.14, hy - 0.05, 0], [0, 0, Math.PI / 2 + 0.5]); // 鹦鹉嘴
      // 颈盾：头后面竖起来、往后仰的一大片半圆，边上一圈小疙瘩（扇形挤出来再转到身体的横截面上）
      {
        const sh = new THREE.Shape(), R = 0.21, n = 14;
        sh.moveTo(R, 0);
        for (let i = 1; i <= n; i++) { const a = (i / n) * Math.PI, rr = R * (i % 2 ? 1.08 : 0.97); sh.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
        sh.lineTo(-R * 0.4, -0.04); sh.lineTo(R * 0.4, -0.04); sh.closePath();
        const g = new THREE.ExtrudeGeometry(sh, { depth: 0.024, bevelEnabled: false });
        g.translate(0, 0, -0.012); g.rotateY(Math.PI / 2); g.rotateZ(-0.62);
        P(list, g, { face: (x, y, z, nx) => (Math.abs(nx) > 0.6 ? B : BD) }, [hx + 0.1, hy + 0.06, 0]);
        for (const sz of [-1, 1]) P(list, new THREE.SphereGeometry(0.035, 7, 5), COL.socket, [hx + 0.14 + 0.02, hy + 0.15, sz * 0.09], 0, [0.4, 1, 1]); // 颈盾上的两个孔
      }
      for (const sz of [-1, 1]) {
        eye(hx - 0.02, hy + 0.04, sz * 0.075, 0.022);
        rod(P, list, [hx - 0.02, hy + 0.08, sz * 0.05], [hx - 0.2, hy + 0.24, sz * 0.07], 0.022, 0.004, 0xfff8e8, 7); // 两根长角
      }
      rod(P, list, [hx - 0.13, hy + 0.02, 0], [hx - 0.17, hy + 0.1, 0], 0.016, 0.003, 0xfff8e8, 6); // 鼻角
      rodTo(hx + 0.02, hy - 0.08);
    } else {
      P(list, new THREE.SphereGeometry(0.06, 10, 8), B, [hx, hy, 0], 0, [1.6, 0.8, 0.8]);
      P(list, new THREE.ConeGeometry(0.03, 0.07, 6), BD, [hx - 0.1, hy - 0.01, 0], [0, 0, Math.PI / 2 + 0.25]);
      for (const sz of [-1, 1]) eye(hx + 0.02, hy + 0.015, sz * 0.042, 0.015);
      rodTo(hx + 0.02, hy - 0.04);
    }
  }
}

/* ================================================================ 主函数 */
export function buildVolcanoIsle({ toon, outlined, glowSprite, textSprite, SEA_Y = -0.85, models = null, finish, scene } = {}) {
  SHAPES = models;
  const SY = SEA_Y;
  const T = makeTerrain(SY);
  const { heightAt, landH, waterAt } = T;
  const root = new THREE.Group();
  root.name = "volcanoIsle";
  const U = {
    glow: { value: 0 }, hot: { value: 0.6 }, ember: { value: 0.2 },
    lava: { uT: { value: 0 }, uNight: { value: 0 }, uBoost: { value: 0 } },
    water: { uT: { value: 0 }, uNight: { value: 0 } },
  };
  const voMat = glowToon(toon, U);
  const updaters = [], nightFns = [];
  const blockers = [];
  const block = (x, z, r) => blockers.push({ x: +x.toFixed(3), z: +z.toFixed(3), r: +r.toFixed(3) });
  const halos = []; // 夜里的灯晕
  const halo = (v, size = 0.9, color = 0xffb060) => halos.push({ x: v.x, y: v.y, z: v.z, size, color });
  const hots = []; // 熔岩一直亮的光晕
  const hotGlow = (x, y, z, size, color = 0xff6a20) => hots.push({ x, y, z, size, color });
  const flames = []; // 火把火苗的位置
  const steam = []; // 蒸汽发射点 { x, y, z, n, grp, h, spread, size, spd }
  const tagged = [];
  const BK = {};
  const L = (name) => (BK[name] ||= []);
  const sculpt = models?.vo2_columns;
  const G0 = at(0, 0, 0);
  const contacts = [], pavers = [];
  let contact;
  const basalt = (list, x, y, z, radius, squash, i, fallback) => {
    const rock = models?.["vo2_rock_" + "abc"[i % 3]];
    if (!rock) return fallback();
    contact(x, z, radius * 1.36);
    const geo = G0(list, rock, "keep", [x, y, z], i * 2.4, [radius, radius * squash, radius]);
    const color = geo.attributes.color;
    const f = [0.8, 1, 0.69, 0.93][i % 4];
    for (let j = 0; j < color.count; j++) color.setXYZ(j, color.getX(j) * f, color.getY(j) * f, color.getZ(j) * (f + 0.03));
  };
  const rnd = mulberry(20261128);
  const V3 = (x, z, y) => new THREE.Vector3(x, y ?? heightAt(x, z), z);

  /* ---------------- 地形网格 */
  {
    const STEP = 0.115, X0 = -6.9, X1 = 7.4, Z0 = -7.7, Z1 = 6.0;
    const nx = Math.round((X1 - X0) / STEP) + 1, nz = Math.round((Z1 - Z0) / STEP) + 1;
    const pos = new Float32Array(nx * nz * 3);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = X0 + i * STEP, z = Z0 + j * STEP, k = (j * nx + i) * 3;
      pos[k] = x; pos[k + 1] = heightAt(x, z); pos[k + 2] = z;
    }
    const idx = [], low = SY - 0.06;
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      if (pos[a * 3 + 1] < low && pos[b * 3 + 1] < low && pos[c * 3 + 1] < low && pos[d * 3 + 1] < low) continue;
      // 山腹改由等高线网格覆盖，保留池底与山脚
      if (sculpt && pos[a * 3 + 2] < VO.z + 3 && Math.abs(pos[a * 3] - VO.x) < 3) {
        const r = T.coneInfo(pos[a * 3] + STEP / 2, pos[a * 3 + 2] + STEP / 2).r;
        if (r > 0.63 && r < 2.52) continue;
      }
      if ((i + j) % 2) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    // 陡坡往外鼓一点（岩壁有起伏）
    const nrm = geo.attributes.normal;
    for (let v = 0; v < nx * nz; v++) {
      const ny = nrm.getY(v);
      if (sculpt && pos[v * 3 + 1] > 0.18) {
        const r = T.coneInfo(pos[v * 3], pos[v * 3 + 2]).r;
        if (r < 2.73 && r > 2.3) pos[v * 3 + 1] -= 0.17 * smooth(2.73, 2.54, r);
      }
      if (ny > 0.62) continue;
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
      const n = vnoise(x * 3.1 + y * 2.3, z * 3.1 - y * 1.7) * 0.5 + vnoise(x * 7 + y * 5, z * 7) * 0.25;
      const s = (0.62 - ny) * 0.14 * n;
      pos[v * 3] += nrm.getX(v) * s; pos[v * 3 + 2] += nrm.getZ(v) * s;
    }
    geo.computeVertexNormals();
    const col = new Float32Array(nx * nz * 3), glw = new Float32Array(nx * nz), c = new THREE.Color(), c2 = new THREE.Color();
    const wetSand = new THREE.Color(0x383347);
    const CONE_BANDS = [COL.basalt[0], COL.basalt[1], COL.rust[0], COL.basalt[2], COL.basalt[1], COL.basalt[3], COL.rust[1], COL.basalt[0], COL.basalt[2], COL.rust[2]];
    for (let v = 0; v < nx * nz; v++) {
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], ny = nrm.getY(v);
      const ci = T.coneInfo(x, z), lv = T.lava(x, z), ld = lv.d, dS = T.springSD(x, z), dP = T.pitSD(x, z);
      const onCone = ci.r < VO.rb - 0.25 && y > 0.18;
      let g = 0;
      if (y < SY - 0.02) c.setHex(COL.wet).lerp(c2.setHex(0x4f8f8c), clamp01((SY - y) / 0.5));
      else if (ci.r < VO.rim && y > 2.2) { // 火山口里：越往下越红越烫
        const k = smooth(VO.rim, VO.cr, ci.r);
        c.setHex(COL.soot).lerp(c2.setHex(COL.hotRock), k);
        g = k * 0.9;
      } else if (ld < 0.36 && y < T.lavaAt(lv.s).y + 0.22) { // 熔岩河两岸的槽壁：黑壳，挨着熔岩的地方烧得发红
        const k = 1 - smooth(0.18, 0.36, ld);
        c.setHex(COL.crust).lerp(c2.setHex(COL.hotRock), k);
        g = k * 0.85;
      } else if (dP < 0.03 && y < T.digLevel - 0.02) { // 挖掘坑：坑壁一层层的地层，坑底是松土
        const band = Math.floor((y - T.digLevel + 0.4) / 0.065 + vnoise(x * 4, z * 4) * 0.4);
        c.setHex(ny > 0.75 ? 0xc49563 : COL.strata[((band % 4) + 4) % 4]);
        if (ny > 0.75) c.lerp(c2.setHex(0xb08050), clamp01(vnoise(x * 9, z * 9) * 0.8 + 0.3) * 0.5);
      } else if (dS < 0.02) c.setHex(COL.springBed).lerp(c2.setHex(0x5fb8b0), smooth(0.02, -0.3, dS));
      else if (onCone) {
        // 火山：一层层的玄武岩（紫灰带蓝），夹几道锈红；低处冲沟里长出绿色
        const band = Math.floor((y + vnoise(x * 1.1, z * 1.1) * 0.18 + 0.05 * Math.sin(ci.a * 5)) / 0.36);
        c.setHex(CONE_BANDS[((band % CONE_BANDS.length) + CONE_BANDS.length) % CONE_BANDS.length]).multiplyScalar(0.96 + 0.06 * vnoise(x * 5, y * 6 + z * 3));
        if (sculpt) c.setHex(0x695a6c).lerp(c2.setHex(0x8c5952), smooth(0.53, 0.22, y));
        if (y > 2.85) c.lerp(c2.setHex(COL.soot), 0.6);
        // 山脚的冲沟里长出一片片绿（只在低处）
        const green = vnoise(x * 1.5 + 4, z * 1.5) * 0.55 + vnoise(ci.a * 6, 1.7) * 0.45 - y * 0.9 + 0.2;
        if (green > 0) c.lerp(c2.setHex(green > 0.25 ? 0x4f9a52 : 0x62a85a), Math.min(1, green * 4) * 0.95);
      } else if (ny < 0.62) {
        const band = Math.floor((y - SY) / 0.24 + vnoise(x * 1.7, z * 1.7) * 0.45);
        c.setHex(COL.basalt[((band % 4) + 4) % 4]).multiplyScalar(0.92 + 0.1 * vnoise(x * 6, y * 6 + z * 3));
      } else {
        const p = fbm(x * 0.45 + 11, z * 0.45);
        c.setHex(COL.grass[Math.max(0, Math.min(3, Math.floor((p * 0.5 + 0.5) * 4)))]);
        if (ny < 0.86) c.lerp(c2.setHex(COL.grassEdge), ((0.86 - ny) / 0.24) * 0.6);
        // 火山脚下一圈红土 + 火山灰
        const footK = smooth(VO.rb + 1.1, VO.rb - 0.1, ci.r);
        if (footK > 0) c.lerp(c2.setHex(vnoise(x * 2.5, z * 2.5) > 0.1 ? COL.soil : COL.soilD), footK * 0.75);
        const soilP = fbm(x * 0.7 + 3, z * 0.7 - 2);
        if (soilP > 0.32) c.lerp(c2.setHex(COL.soil), smooth(0.32, 0.5, soilP) * 0.55);
        // 熔岩河两边：烤焦的黑土
        if (ld < 0.9) c.lerp(c2.setHex(0x4b4048), (1 - smooth(0.35, 0.9, ld)) * 0.85);
        // 温泉边：白色的泉华 + 一圈苔绿
        if (dS < 0.5) c.lerp(c2.setHex(COL.travertine), (1 - smooth(0.05, 0.45, dS)) * 0.85);
        else if (dS < 1.1) c.lerp(c2.setHex(0x5faa62), (1 - smooth(0.5, 1.1, dS)) * 0.35);
        // 挖掘场一圈踩实的黄土
        if (dP < 0.9) c.lerp(c2.setHex(0xd0a36d), (1 - smooth(0.2, 0.9, dP + vnoise(x * 4, z * 4) * 0.12)) * 0.85);
        // 烧烤那块：深色的火山砾
        const dg = Math.hypot(x - GRILL.x, (z - GRILL.z - 0.15) * 1.2);
        if (dg < 1.15) c.lerp(c2.setHex(0x7a6a68), (1 - smooth(0.7, 1.15, dg + vnoise(x * 5, z * 5) * 0.1)) * 0.75);
        // 黑沙滩（亮晶晶的小点）
        const sk = smooth(-0.08, SY + 0.32, y);
        if (sk > 0) c.lerp(c2.setHex(vnoise(x * 13, z * 13) > 0.55 ? COL.sandL : COL.sand), sk);
        if (y < SY + 0.07) c.lerp(c2.setHex(COL.wet), 0.6);
        // 沙土路
        let dp = 9;
        for (const f of T.pathLines) dp = Math.min(dp, f(x, z).d);
        if (dp < 0.3 && y > -0.42) c.lerp(c2.setHex(dp < 0.12 ? COL.path : COL.pathD), (1 - smooth(0.16, 0.3, dp + vnoise(x * 5, z * 5) * 0.05)) * 0.92);
        // 观景台：一圈铺平的浅色碎石
        const dl = Math.hypot(x - LOOK.x, z - LOOK.z);
        if (dl < 0.95) c.lerp(c2.setHex(0xd8c9a8), (1 - smooth(0.7, 0.95, dl + vnoise(x * 6, z * 6) * 0.06)) * 0.85);
      }
      const bay = cove(x, z);
      if (bay > 0) {
        const grain = fbm(x * 12, z * 12);
        c2.setHex(0x77717c)
          .multiplyScalar(1 + 0.28 * grain)
          .lerp(wetSand, smooth(SY + 0.23, SY + 0.09, y));
        c.lerp(c2, smooth(0.26, 0.93, bay + 0.21 * grain));
      }
      if(z>3.55 && Math.abs(x-.35)<1.7) c.lerp(c2.setHex(0xffda95),smooth(1.7,.88,Math.abs(x-.35)+.14*fbm(x*5,z*4))*smooth(3.55,4.36,z));
      col[v * 3] = c.r; col[v * 3 + 1] = c.g; col[v * 3 + 2] = c.b;
      glw[v] = g;
    }
    // 接地处的暖色遮蔽，重叠取最大值
    const shade = new Float32Array(nx * nz), tint = [0.81, 0.93, 1];
    contact = (x, z, r) => {
      if (finish) contacts.push([x, z, r]);
      const u = (x - X0) / STEP, v = (z - Z0) / STEP, n = r / STEP;
      for (let j = Math.max(0, Math.floor(v - n)); j <= Math.min(v + n, nz - 1); j++) {
        for (let i = Math.max(0, Math.floor(u - n)); i <= Math.min(u + n, nx - 1); i++) {
          const a = j * nx + i, old = shade[a], k = 0.39 * smooth(n, 0.23 * n, Math.hypot(i - u, j - v));
          if (k <= old) continue;
          for (let ch = 0; ch < 3; ch++) {
            const t = tint[ch];
            col[3 * a + ch] *= (1 - k * t) / (1 - old * t);
          }
          shade[a] = k;
        }
      }
    };
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    geo.setAttribute("glow", new THREE.BufferAttribute(glw, 1));
    const mesh = new THREE.Mesh(geo, glowToon(toon, U, {}, true));
    mesh.userData.what = "isleground";
    mesh.name = "vo-terrain";
    root.add(mesh);
  }

  // Eroded basalt columns, with a separate sunlit bevel and overhanging moss lip.
  // Separate random streams keep the volcano, spray and palm shapes stable
  // as the number of shoreline formations changes.
  const coastRandom = mulberry(871);
  const mountRandom = mulberry(1711847269);
  const palmRandom = mulberry(848149069);
  function crag(x, z, r, base, top, moss, rand = coastRandom) {
    const n = 7,
      pts = [],
      colors = [],
      idx = [],
      a0 = rand() * 6,
      tilt = rand() - 0.5;
    const ring = Array.from({ length: n }, (_, i) => {
      const a = a0 + (i * Math.PI * 2) / n,
        d = 0.84 + rand() * 0.29;
      return [Math.cos(a) * d, Math.sin(a) * d, rand() * 0.1];
    });
    const tint = 0.75 + 0.48 * rand();
    const layers = [
      [base, 1.13, 0x302d40],
      [top - r * 0.32, 1, 0x494253],
      [top - r * 0.13, 1.02, 0x645867],
      [top - r * 0.035, 0.91, moss ? 0x649033 : 0x776a73],
      [top, 0.66, moss ? 0x9ac747 : 0x84777c],
      [top + 0.02, 0, moss ? 0xb0ce54 : 0x766a74],
    ];
    for (const [y, scale, c] of layers)
      for (const [u, v, d] of ring) {
        const i = pts.length / 3,
          j = i % n === n - 1 ? i - n + 1 : i + 1;
        pts.push(x + u * r * scale + tilt * (top - y) * 0.36, y + r * scale * (d + u * tilt * 0.56), z + v * r * scale);
        colors.push(...new THREE.Color(c).multiplyScalar(tint * (0.95 + d)).toArray());
        if (i >= n) {
          idx.push(i - n, i, j - n);
          if (scale) idx.push(j - n, i, j);
        }
      }
    if (base > SY) for (let i = 2; i < n; i++) idx.push(0, i - 1, i);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    G0(L("big"), g, "keep");
  }
  const gardens = [];
  // The cliff line breaks at the beaches. Heights are measured from sea level.
  const shoreGardens = [],
    tideRocks = [];
  function shelf(x, z, r, h, planted = false) {
    crag(x, z, r, SY - 0.29, SY + h, planted);
    if (h < 0.31 || z > 4.3) tideRocks.push([x, z, r]);
    if (planted) shoreGardens.push([x, SY + h, z, r * 0.82]);
    if (h > 0.14) block(x, z, r * 0.93);
  }
  // Low tongues of lava fan out from the east. Leave open sand between them.
  for (const [x, z, r, h, green] of [
    [1.68, 5.08, 0.43, 0.36, true],
    [1.73, 5.46, 0.29, 0.08],
    [2.13, 4.97, 0.57, 0.63, true],
    [2.47, 5.24, 0.41, 0.29],
    [2.78, 5.39, 0.28, 0.085],
    [3.85, 4.49, 0.57, 0.58, true],
    [4.36, 4.32, 0.71, 1.05, true],
    [4.87, 4.06, 0.46, 0.81],
    [4.57, 4.79, 0.69, 0.39],
    [5.07, 4.56, 0.36, 0.19],
    [4.81, 5.16, 0.48, 0.1],
    [5.46, 2.5, 0.44, 0.61, true],
    [5.89, 2.31, 0.68, 0.83],
    [6.27, 2.55, 0.56, 0.43],
    [6.51, 2.95, 0.41, 0.1],
    [6.38, 2.03, 0.42, 0.25],
    [6.29, 0.28, 0.69, 1.3, true],
    [6.64, 0.66, 0.46, 0.66],
    [6.87, 0.37, 0.6, 0.45],
    [7.15, 0.66, 0.35, 0.08],
    [6.43, -0.28, 0.44, 0.92, true],
    [6.72, -0.46, 0.44, 0.52],
    [6.95, -0.68, 0.3, 0.21],
    [6.22, -2.2, 0.53, 0.6],
    [6.6, -2.42, 0.41, 0.27],
    [6.97, -2.34, 0.31, 0.07],
    [5.95, -4.17, 0.52, 0.91, true],
    [5.35, -4.99, 0.59, 0.57],
    [4.13, -6.02, 0.86, 1.18, true],
    [3.47, -6.53, 0.62, 0.68],
    [3.89, -6.67, 0.49, 0.27],
    [-2.21, -6.94, 0.69, 1.14],
    [-2.84, -6.9, 0.6, 0.51],
    [-3.17, -7.13, 0.44, 0.17],
    [-5.25, -4.88, 0.72, 0.72, true],
    [-6, -2.33, 0.59, 0.63, true],
    [-6.37, -1.96, 0.44, 0.22],
    [-6.2, 0.01, 0.52, 0.37],
    [-5.94, 1.56, 0.61, 0.95, true],
    [-6.31, 1.6, 0.45, 0.53],
    [-6.77, 1.22, 0.36, 0.16],
    [-5.44, 2.48, 0.7, 1.14, true],
    [-5.98, 2.24, 0.51, 0.45],
    [-4.91, 3.32, 0.45, 0.86, true],
    [-4.59, 3.91, 0.43, 0.46],
    [-3.84, 4.72, 0.33, 0.37],
    [-4.03, 4.22, 0.42, 0.74, true],
    [-0.93, 4.93, 0.45, 0.58, true],
    [-1.26, 4.92, 0.29, 0.26],
    [-1.32, 5.17, 0.19, 0.09],
  ])
    shelf(x, z, r, h, green);
  for (const [x, z, h, r] of [
    [-2, -3.6, 2.42, 0.69],
    [-1.34, -3.14, 2.18, 0.61],
    [-0.92, -2.52, 1.37, 0.59],
    [-1.66, -2.39, 0.92, 0.55],
    [-0.32, -2.06, 0.67, 0.51],
    [-2.65, -4, 2.2, 0.72],
    [-3.4, -4.55, 1.65, 0.92],
    [1.93, -4.13, 1.78, 0.65],
    [2.36, -3.75, 1.22, 0.59],
    [2.97, -4.54, 0.84, 0.66],
    [-5.24, -3.57, 1.38, 0.71],
    [-4.65, -4.28, 1.86, 0.81],
    [-5.68, -2.8, 0.72, 0.54],
    [-6.52, -3.8, 1.03, 0.56],
    [6.93, -1.45, 0.68, 0.54],
    [7.33, -1.82, 0.12, 0.36],
  ]) {
    crag(x, z, r, SY - 0.26, h, true, mountRandom);
    gardens.push([x, h, z, r]);
    block(x, z, r * 0.94);
    for (let j = 0; j < 6; j++) {
      const a = j * 2.4,
        X = x + Math.cos(a) * r * 0.86,
        Z = z + Math.sin(a) * r * 0.86;
      if (T.lava(X, Z).d < 0.58) continue;
      const Y = h * (0.42 + mountRandom() * 0.47);
      const width = r * (0.33 + mountRandom() * 0.39);
      crag(X, Z, width, SY - 0.13, Y, j % 3 !== 0, mountRandom);
      if (Y > heightAt(X, Z) + 0.12) block(X, Z, width * 0.88);
      if (j % 3) gardens.push([X, Y, Z, r * 0.47]);
    }
  }

  // The arch runs out to sea from the western point, across the view from the pier.
  for (let i = 0; i <= 12; i++) {
    const a = (i * Math.PI) / 12,
      x = -4.65 + 0.76 * Math.cos(a),
      z = 4.81 - 0.29 * Math.cos(a);
    const h = SY + 0.74 + 1.03 * Math.sin(a);
    crag(x, z, 0.278, i === 0 || i === 12 ? SY - 0.2 : h - 0.43, h + coastRandom() * 0.11, i > 3 && i < 10);
    if (i === 5 || i === 8) shoreGardens.push([x, h, z, 0.32]);
  }
  for (const [x, z, r, h] of [
    [-5.43, 5.08, 0.34, 1.04],
    [-5.62, 5.36, 0.28, 0.43],
    [-5.27, 5.37, 0.22, 0.17],
    [-5.13, 6.03, 0.26, 0.58],
    [-4.85, 5.94, 0.17, 0.25],
    [-6.56, 4.18, 0.38, 1.3],
  ])
    shelf(x, z, r, h);
  const paving = mulberry(750899902);
  // Irregular pavers sit just above the terrain and follow its slope.
  for (const line of T.pathLines)
    for (let s = 0.18; s < line.L; s += 0.29 + paving() * 0.15) {
      const p = line.at(s),
        x = p.x + paving() * 0.12 - 0.06,
        z = p.z + paving() * 0.12 - 0.06;
      if (heightAt(x, z) < -0.13 || T.lava(x, z).d < 0.65) continue;
      const r = 0.14 + paving() * 0.07;
      const stone = G0(
        L("ground"),
        new THREE.CylinderGeometry(0.9, 1, 0.048, 7, 1, false, 0),
        [0xdebd8a, 0xeccc98, 0xcab28d, 0xe8c091][Math.floor(paving() * 4)],
        [x, 0, z],
        Math.atan2(-p.tz, p.tx) + paving() * 0.45,
        [r * 0.84, 1, r * 1.34],
      );
      const v = stone.attributes.position;
      for (let i = 0; i < v.count; i++) v.setY(i, v.getY(i) + heightAt(v.getX(i), v.getZ(i)) - 0.011);
      if (finish) pavers.push({ x, z, r, angle: Math.atan2(-p.tz, p.tx) });
      contact(x, z, r * 1.53);
    }
  /* ---------------- 浅水 + 白浪：沿真正的水线铺一圈（同 sakura3d） */
  {
    const N = 220, C0 = [0, -1.0], shore = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      let r = 10;
      for (; r > 0; r -= 0.05) if (landH(C0[0] + ca * r, C0[1] + sa * r) > SY) break;
      let lo = r, hi = r + 0.05;
      for (let k = 0; k < 10; k++) { const m = (lo + hi) / 2; if (landH(C0[0] + ca * m, C0[1] + sa * m) > SY) lo = m; else hi = m; }
      shore.push([C0[0] + ca * lo, C0[1] + sa * lo, ca, sa]);
    }
    const band = (w0, w1, a0, a1, y, rgb, rocks = []) => {
      const pos = [], col = [], idx = [];
      shore.forEach(([x, z, nx, nz]) => { pos.push(x + nx * w0, y, z + nz * w0, x + nx * w1, y, z + nz * w1); col.push(...rgb, a0, ...rgb, a1); });
      for (let i = 0; i < N; i++) { const a = i * 2, b = ((i + 1) % N) * 2; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      // Broken crests against exposed shelves share the shoreline draw call.
      for (const [x, z, r] of rocks) {
        for (let i = 0; i <= 18; i++) {
          const a = (Math.PI * i) / 9,
            k = pos.length / 3;
          for (const offset of [0.75, 1.32 + 0.1 * Math.sin(a * 5 + x)]) {
            pos.push(x + r * offset * Math.cos(a), y, z + r * offset * Math.sin(a));
            col.push(...rgb, offset < 1 ? 0.62 + 0.32 * Math.sin(a * 3 + z) : 0);
          }
          if (i) idx.push(k - 2, k, k - 1, k, k + 1, k - 1);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 4));
      g.setIndex(idx);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }));
      m.raycast = noRay;
      root.add(m);
      return m;
    };
    const shallow = band(-0.1, 1.6, 0.7, 0, SY + 0.004, [0.5, 0.84, 0.82]);
    shallow.renderOrder = 1;
    const foam = band(-0.04, 0.21, 0.74, 0, SY + 0.012, [1, 1, 1], tideRocks);
    foam.renderOrder = 2;
    updaters.push((t) => { foam.material.opacity = 0.75 + Math.sin(t * 1.3) * 0.2; foam.scale.setScalar(1 + Math.sin(t * 1.3) * 0.004); });
    nightFns.push((k) => { shallow.material.color.setRGB(1, 1, 1).lerp(_c.setHex(0x40508a), k); foam.material.color.setRGB(1, 1, 1).lerp(_c.setHex(0x8e9ccc), k); });
  }

  /* ---------------- 码头：风吹日晒的旧木板 + 两边系着粗绳的木桩 */
  PIER.y = SY + 0.4;
  PIER.z0 = 4.4;
  for (let z = 3.6; z < 6; z += 0.02) if (heightAt(PIER.x, z) < PIER.y - 0.03) { PIER.z0 = z; break; }
  const deckY = PIER.y;
  {
    const list = L("ground");
    const n = Math.round((PIER.z1 - PIER.z0 + 0.1) / 0.24);
    for (let i = 0; i < n; i++) {
      const z = PIER.z0 - 0.1 + (i + 0.5) * ((PIER.z1 - PIER.z0 + 0.1) / n);
      G0(list, new THREE.BoxGeometry(0.8 - (i % 4 === 1 ? 0.06 : 0), 0.06, 0.21), [0xbfa58a, 0xb09478, 0xc8b096][i % 3], [PIER.x + ((i % 3) - 1) * 0.014, PIER.y - 0.03, z], [0, (i % 2 - 0.5) * 0.04, 0]);
    }
    for (const sx of [-1, 1]) {
      G0(list, new THREE.BoxGeometry(0.06, 0.08, PIER.z1 - PIER.z0 + 0.1), 0x8a7058, [PIER.x + sx * 0.4, PIER.y - 0.07, (PIER.z0 + PIER.z1) / 2]);
      const posts = [];
      for (let z = PIER.z0 + 0.3; z < PIER.z1 + 0.01; z += 0.9) posts.push(Math.min(z, PIER.z1 - 0.08));
      posts.forEach((zz, i) => {
        G0(L("small"), new THREE.CylinderGeometry(0.055, 0.065, 1.95, 7, 1, true), 0x8a6e52, [PIER.x + sx * 0.43, PIER.y - 0.62 + 0.2, zz]);
        G0(L("small"), new THREE.CylinderGeometry(0.06, 0.06, 0.02, 8), 0x6a5240, [PIER.x + sx * 0.43, PIER.y + 0.37, zz]);
        G0(L("small"), new THREE.TorusGeometry(0.065, 0.016, 3, 8), COL.rope, [PIER.x + sx * 0.43, PIER.y + 0.27, zz], [Math.PI / 2, 0, 0]);
        if (i) { // 两根桩之间垂下来的绳子
          const z0 = posts[i - 1], mid = new THREE.CatmullRomCurve3([0, 0.5, 1].map((u) => new THREE.Vector3(PIER.x + sx * 0.43, PIER.y + 0.27 - Math.sin(u * Math.PI) * 0.1, lerp(z0, zz, u))));
          G0(L("small"), new THREE.TubeGeometry(mid, 8, 0.014, 4), COL.rope);
        }
      });
    }
    const hit = new THREE.Mesh(new THREE.BoxGeometry(PIER.half * 2 + 0.1, 0.04, PIER.z1 - PIER.z0 + 0.1), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.set(PIER.x, PIER.y - 0.02, (PIER.z0 + PIER.z1) / 2 - 0.05);
    hit.userData.what = "isleground";
    hit.name = "vo-pier-hit";
    root.add(hit);
    // 码头尽头一个救生圈挂在桩上
    G0(L("small"), new THREE.TorusGeometry(0.11, 0.035, 8, 16), { face: (x, y) => (Math.floor((Math.atan2(y, x) + 4) * 1.3) % 2 ? 0xf05a3c : 0xffffff) }, [PIER.x - 0.47, PIER.y + 0.12, PIER.z1 - 0.9], [0, Math.PI / 2, 0]);
  }

  /* ---------------- 熔岩河：带状网格（5 列顶点，中间略鼓）+ 火山口熔岩池 */
  const lavaF = T.lava;
  {
    const poly = lavaF.poly, cum = lavaF.cum, NA = 5;
    const pts = [], uvs = [], hot = [], ix = [];
    let rows = 0;
    // 入海的地方：一直铺到水线外面 0.8，越往外越冷（aHot 变成负数 → 冷却的黑壳 + 淡出）
    let sSea = lavaF.L;
    for (let i = 0; i < poly.length; i++) if (landH(poly[i][0], poly[i][1]) < SY + 0.02) { sSea = cum[i]; break; }
    for (let i = 0; i < poly.length; i++) {
      const s = cum[i];
      if (s > sSea + 0.85) break;
      const [x, z] = poly[i], [px, pz] = poly[Math.max(0, i - 1)], [nx2, nz2] = poly[Math.min(poly.length - 1, i + 1)];
      const tx = nx2 - px, tz = nz2 - pz, Ln = Math.hypot(tx, tz) || 1, ox = -tz / Ln, oz = tx / Ln;
      const la = T.lavaAt(s), kc = la.kc;
      const w = flowWidth(s, kc) + 0.3 * smooth(sSea - 0.4, sSea + 0.6, s) + 0.06 * Math.sin(s * 3.1);
      const sea = smooth(sSea - 0.25, sSea + 0.75, s);
      const hv = sea > 0 ? lerp(0.5, -1.0, sea) : lerp(0.61, 0.965, kc);
      for (let j = 0; j < NA; j++) {
        const u = j / (NA - 1), o = (u * 2 - 1) * w;
        pts.push(x + ox * o, la.y + 0.03 * (1 - (u * 2 - 1) ** 2), z + oz * o);
        uvs.push(u, s);
        hot.push(hv);
      }
      if (rows) { const a = (rows - 1) * NA, b = rows * NA; for (let j = 0; j < NA - 1; j++) ix.push(a + j, a + j + 1, b + j, a + j + 1, b + j + 1, b + j); }
      rows++;
      // 沿河的光晕（一直亮）
      if (i % 14 === 7 && s < sSea + 0.2) hotGlow(x, la.y + 0.15, z, lerp(1.1, 0.8, kc), 0xff6a1e);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setAttribute("aHot", new THREE.Float32BufferAttribute(hot, 1));
    geo.setIndex(ix);
    const river = new THREE.Mesh(geo, lavaRiverMat(U.lava));
    river.name = "vo-lava";
    river.renderOrder = 2;
    river.raycast = noRay;
    root.add(river);
    // A rib of basalt separates two tongues of lava and rejoins above the pool.
    const spine = [],
      colors = [],
      triangles = [];
    for (let i = 0; i <= 28; i++) {
      const k = i / 28,
        s = 0.59 + 1.14 * k,
        p = lavaF.at(s),
        y = T.lavaAt(s).y;
      const r = Math.sin(k * Math.PI) ** 0.69 * (0.166 + 0.05 * Math.sin(18 * k));
      for (const [u, h, c] of [
        [-1, -0.05, 0xff7221],
        [-0.89, 0.07, 0xbc3516],
        [-0.68, 0.15, 0x602f38],
        [-0.19, 0.24, 0x684756],
        [0.55, 0.19, 0x483647],
        [0.87, 0.065, 0xab3015],
        [1, -0.05, 0xff7721],
      ]) {
        const off = u * r + 0.076 * Math.sin(7 * k),
          v = spine.length / 3;
        spine.push(p.x - p.tz * off, y - 0.015 + h * r * 5, p.z + p.tx * off);
        colors.push(...new THREE.Color(c).multiplyScalar(0.9 + 0.15 * Math.cos(k * 24 + u)).toArray());
        if (i && v % 7) triangles.push(v - 8, v - 7, v, v - 8, v, v - 1);
      }
    }
    const ridge = new THREE.BufferGeometry();
    ridge.setAttribute("position", new THREE.Float32BufferAttribute(spine, 3));
    ridge.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    ridge.setIndex(triangles);
    ridge.computeVertexNormals();
    G0(L("cone"), ridge, "keep");
    // 入海口：一大团白汽 + 冷却的黑石头
    const m = lavaF.at(sSea + 0.1);
    for (let k = 0; k < 5; k++) steam.push({ x: m.x + (k - 2) * 0.16 * -m.tz, y: SY + 0.05, z: m.z + (k - 2) * 0.16 * m.tx, n: 4, grp: 3, h: 1.8, spread: 0.35, size: 0.75, spd: 0.17 });
    hotGlow(m.x, SY + 0.25, m.z, 1.6, 0xff7a30);
    for (let k = 0; k < 7; k++) {
      const a = k * 0.9, r = 0.45 + (k % 3) * 0.18, x = m.x + Math.cos(a) * r, z = m.z + Math.sin(a) * r;
      if (lavaF(x, z).d < 0.34) continue;
      G0(L("big"), lavaRock(0.1 + (k % 3) * 0.05, k + 40, 0.6), COL.basaltRock[k % 4], [x, Math.max(SY - 0.05, heightAt(x, z)) + 0.02, z], k);
    }
    // 火山口里的熔岩池
    const pool = new THREE.Mesh(new THREE.CircleGeometry(0.86, 32), lavaPoolMat(U.lava));
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(VO.x, POOL_Y, VO.z);
    pool.raycast = noRay;
    pool.name = "vo-crater";
    root.add(pool);
    hotGlow(VO.x, POOL_Y + 0.35, VO.z, 3.4, 0xff5a1a);
    hotGlow(VO.x, POOL_Y + 1.2, VO.z, 2.6, 0xff8a3a);
    // 山坡上两处冒白烟的喷气孔（旁边一圈黄色的硫磺）
    for (const [a, r] of [[2.4, 1.75], [-0.35, 2.05]]) {
      const ang = a, x = VO.x + Math.cos(ang) * r, z = VO.z + Math.sin(ang) * r, y = heightAt(x, z);
      steam.push({ x, y: y + 0.05, z, n: 5, grp: 3, h: 1.2, spread: 0.15, size: 0.42, spd: 0.22 });
      for (let k = 0; k < 4; k++) G0(L("cone"), lavaRock(0.06, k + 70, 0.5), k % 2 ? 0xf2d44a : 0xe0c23a, [x + Math.cos(k * 1.6) * 0.12, y + 0.01, z + Math.sin(k * 1.6) * 0.12], k);
    }
  }

  /* ---------------- 熔岩桥：一座小石拱桥（桥面能走 deckAt） */
  const BR = (() => {
    const poly = lavaF.poly;
    let best = 0, bd = 9;
    poly.forEach(([x, z], i) => { const d = Math.hypot(x - BRIDGE_NEAR[0], z - BRIDGE_NEAR[1]); if (d < bd) { bd = d; best = i; } });
    const [ax, az] = poly[Math.max(0, best - 3)], [bx, bz] = poly[Math.min(poly.length - 1, best + 3)];
    const tx = bx - ax, tz = bz - az, tl = Math.hypot(tx, tz);
    let Sx = -tz / tl, Sz = tx / tl;
    if (Sz < 0) { Sx = -Sx; Sz = -Sz; } // 桥长方向朝 +z（南头 = +u）
    const B = { x: poly[best][0], z: poly[best][1], half: 0.95, halfW: 0.3, arch: 0.2 };
    B.rot = Math.atan2(-Sz, Sx); B.c = Math.cos(B.rot); B.s = Math.sin(B.rot); B.Sx = Sx; B.Sz = Sz;
    const e1 = heightAt(B.x + Sx * (B.half + 0.12), B.z + Sz * (B.half + 0.12)), e2 = heightAt(B.x - Sx * (B.half + 0.12), B.z - Sz * (B.half + 0.12));
    B.y0 = (e1 + e2) / 2 + 0.02;
    B.grade = (e1-e2)/(2*B.half);
    B.south = new THREE.Vector3(B.x + Sx * (B.half + 0.35), 0, B.z + Sz * (B.half + 0.35));
    B.north = new THREE.Vector3(B.x - Sx * (B.half + 0.35), 0, B.z - Sz * (B.half + 0.35));
    return B;
  })();
  const archY = (u) => BR.y0 + BR.grade*u + BR.arch * (1 - (u / BR.half) ** 2);
  {
    const P = at(BR.x, 0, BR.z, BR.rot), list = L("ground"), S = L("big");
    if (models?.vo2_deck && models.vo2_bridge) {
      for (const [batch, src] of [[list, models.vo2_deck], [S, models.vo2_bridge]]) {
        const g = src.clone();
        g.applyMatrix4(new THREE.Matrix4().makeShear(BR.grade,0,0,0,0,0));
        P(batch, g, "keep", [0, BR.y0, 0]);
      }
    } else {
      const NPL = 11;
      for (let i = 0; i < NPL; i++) {
        const u = -BR.half + ((i + 0.5) / NPL) * BR.half * 2, slope = Math.atan((-2 * BR.arch * u) / (BR.half * BR.half));
        P(list, new THREE.BoxGeometry(0.17, 0.06, 0.58 - (i % 2) * 0.04), [0x7d748c, 0x8a8299, 0x6f6780][i % 3], [u, archY(u) - 0.03, 0], [0, 0, slope]);
      }
      for (const sz of [-1, 1]) {
        // 两侧的石墙：上沿顺着拱，下面是拱洞（熔岩从底下流过去）
        const sh = new THREE.Shape(), n = 16, ext = BR.half + 0.12;
        for (let i = 0; i <= n; i++) { const u = -ext + (2 * ext * i) / n; const y = archY(Math.max(-BR.half, Math.min(BR.half, u))) + 0.12; i ? sh.lineTo(u, y) : sh.moveTo(u, y); }
        for (let i = n; i >= 0; i--) { const u = -ext + (2 * ext * i) / n, k = Math.abs(u) / 0.62; sh.lineTo(u, k < 1 ? -0.32 + 0.36 * Math.sqrt(1 - k * k) : -0.32); }
        const g = new THREE.ExtrudeGeometry(sh, { depth: 0.09, bevelEnabled: false });
        P(S, g, { face: (x, y, z, nx, ny) => (ny > 0.5 ? 0x8f86a0 : Math.abs(nx) > 0.6 || Math.abs(ny) < 0.5 ? 0x6a6280 : 0x5a5370) }, [0, 0, sz * 0.32 - 0.045]);
        // 墙头一块块的压顶石
        for (let i = 0; i < 7; i++) { const u = -BR.half * 0.95 + (i / 6) * BR.half * 1.9; P(S, new THREE.BoxGeometry(0.22, 0.07, 0.13), i % 2 ? 0x9a92aa : 0x857d96, [u, archY(u) + 0.155, sz * 0.32], [0, 0, Math.atan((-2 * BR.arch * u) / (BR.half * BR.half))]); }
      }
    }
    // 南头两支火把
    for (const sz of [-1, 1]) { const w = P.to(BR.half + 0.12, 0, sz * 0.5); torch(w.x, w.z, 0.85); }
  }

  /* ---------------- 火把（各处都用） */
  function torch(x, z, s = 0.9) {
    const y = heightAt(x, z), P = at(x, y, z, x * 3.1, s);
    const fy = torchParts(P, L("small"));
    const f = P.to(0, fy, 0);
    flames.push({ x: f.x, y: f.y, z: f.z, s, ph: x * 7.3 + z * 3.1 });
    halo(new THREE.Vector3(f.x, f.y + 0.1 * s, f.z), 1.05, 0xffa040);
    block(x, z, 0.12);
  }

  /* ---------------- 火山上的大石头 + 火山口边一圈尖石（能点：vo:volcano） */
  {
    const C = L("cone");
    if (sculpt) {
      const { slope, banks } = basaltCone(T);
      G0(C, slope, "keep");
      G0(L("big"), banks, "keep");
      for (const [a, r, size] of [[1.89, 2.29, 0.69], [2.42, 1.79, 0.54], [2.79, 2.27, 0.68],
        [1.3, 1.68, 0.42], [0.34, 2.24, 0.66], [-0.35, 2.12, 0.52]]) {
        const x = VO.x + Math.cos(a) * r, z = VO.z + Math.sin(a) * r;
        G0(C, models.vo2_columns, "keep", [x, heightAt(x, z) - size * 0.12, z], Math.PI / 2 - a, size);
      }
    } else {
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2 + 0.13;
        if (angDist(a, LAVA_A) < 0.32) continue;
        const k = 1 + 0.05 * Math.sin(a * 7 + 0.6) + 0.03 * Math.sin(a * 12 + 2.1) + 0.05 * vnoise(Math.cos(a) * 2.3 + 7, Math.sin(a) * 2.3 + 3);
        const r = VO.rim * k * 1.02, x = VO.x + Math.cos(a) * r, z = VO.z + Math.sin(a) * r, s = 0.13 + ((i * 7) % 5) * 0.03;
        G0(C, lavaRock(s, i + 11, 1.25), [0x4f4760, 0x5c536e, 0x463f56][i % 3], [x, heightAt(x, z) + s * 0.25, z], i * 1.3);
      }
      // 山坡上嵌着的岩块（前半边多一点，镜头看得见）
      const outcrops = [[-0.6, 1.8, 0.28], [-1.2, 2.3, 0.24], [-1.9, 1.6, 0.3], [-2.5, 2.4, 0.26], [0.35, 2.2, 0.26], [1.35, 1.6, 0.22], [1.6, 2.5, 0.28], [2.5, 1.9, 0.26], [-2.9, 1.5, 0.22], [2.9, 2.6, 0.2], [0.2, 1.45, 0.2], [-0.95, 2.75, 0.22]];
      outcrops.forEach(([a, r, s], i) => {
        const x = VO.x + Math.cos(a + Math.PI / 2) * r, z = VO.z + Math.sin(a + Math.PI / 2) * r;
        if (lavaF(x, z).d < 0.45) return;
        G0(C, lavaRock(s, i + 21, 0.75), [COL.rust[i % 3], 0x5a5270, 0x625a76][i % 3], [x, heightAt(x, z) + s * 0.05, z], i * 2.1);
      });
    }
  }

  /* ---------------- 温泉：乳白松石绿的水 + 一圈石头 + 阶梯瀑布 + 木桶 + 小木牌 */
  const springSpots = {};
  let springExtra = null, yuzuIM = null;
  {
    const SP = at(SPRING.x, 0, SPRING.z, SPRING.rot);
    const edgePt = (phi, f = 1) => { const lx = SPRING.a * Math.cos(phi), lz = SPRING.b * Math.sin(phi), w = T.springWob(Math.atan2(lz, lx)); return [lx * (1 + w) * f, lz * (1 + w) * f]; };
    const wpt = (phi, f, extra = 0) => { const [lx, lz] = edgePt(phi, 1); const L2 = Math.hypot(lx, lz); return SP.to(lx * f + (lx / L2) * extra, 0, lz * f + (lz / L2) * extra); };
    // 水面
    const NS = 48, rings = [0, 0.45, 0.72, 0.88, 0.96, 1.0];
    const pos = [], edge = [], idx = [];
    const c0 = SP.to(0, 0, 0);
    pos.push(c0.x, -0.1, c0.z); edge.push(1);
    for (let r = 1; r < rings.length; r++) for (let i = 0; i < NS; i++) {
      const w = wpt((i / NS) * Math.PI * 2, rings[r], r === rings.length - 1 ? 0.05 : 0);
      pos.push(w.x, -0.1, w.z); edge.push(clamp01((1 - rings[r]) / 0.3));
    }
    for (let i = 0; i < NS; i++) idx.push(0, 1 + ((i + 1) % NS), 1 + i);
    for (let r = 1; r < rings.length - 1; r++) { const a0 = 1 + (r - 1) * NS, b0 = 1 + r * NS; for (let i = 0; i < NS; i++) { const i1 = (i + 1) % NS; idx.push(a0 + i, a0 + i1, b0 + i, a0 + i1, b0 + i1, b0 + i); } }
    const M = L("spring"), F = L("springFine");
    const rand = mulberry(1280912875);
    // Spring-fed shelves. Water sheets share the bath shader and its time uniform.
    for (const [x, y, z, rx, rz, drop, offset, width] of [
      [-3.32, 2.31, -3.91, 0.78, 0.56, 1.04, -0.24, 0.48],
      [-3.76, 1.27, -3.31, 0.98, 0.58, 0.65, 0.28, 0.72],
      [-3.53, 0.62, -2.66, 1.06, 0.63, 0.72, -0.19, 0.56],
    ]) {
      block(x, z, rx * 0.86);
      const sections = [
        [0, 0.945, 0.01],
        [0.014, 0.94, 0.05],
        [0.024, 0.92, 0.08],
        [0.029, 0.89, 0.11],
        [0.04, 0.85, 0.2],
        [0.02, 0.82, 0.5],
        [0.016, 0.73, 0.92],
        [0.016, 0, 1],
      ];
      const rim = [],
        colors = [],
        faces = [];
      for (let i = 0; i < 49; i++) {
        const a = (i * Math.PI) / 24,
          warp = 1 + 0.05 * Math.sin(5 * a + y) + 0.04 * Math.sin(3 * a) + 0.025 * Math.cos(11 * a);
        const dx = Math.cos(a) * rx * warp,
          dz = Math.sin(a) * rz * warp;
        const cut = dz > 0 ? smooth(width * 0.35, width * 0.63, Math.abs(dx - offset)) : 1;
        for (let j = 0; j < sections.length; j++) {
          const [dy, r, e] = sections[j];
          const v = pos.length / 3;
          pos.push(x + dx * r, y + dy * cut, z + dz * r);
          edge.push(e);
          if (i && j) idx.push(v - 9, v - 8, v, v - 9, v, v - 1);
        }
        for (const [dy, r, c] of [
          [-y - 0.14, 0.91, 0x5a4950],
          [-0.32, 0.94, 0x947661],
          [-0.22, 1, 0xc79d70],
          [-0.14, 0.99, 0xffdea0],
          [-0.08, 1.04, 0xd2ac81],
          [0.035, 1.025, 0xffeac1],
          [0.067, 0.99, 0xfff4cd],
          [0.052, 0.92, 0xffedc5],
          [-0.11, 0.9, 0xc2a987],
        ]) {
          const v = rim.length / 3;
          rim.push(x + dx * r, y + dy - (1 - cut) * 0.18, z + dz * r);
          colors.push(...new THREE.Color(c).multiplyScalar(0.84 + 0.15 * Math.cos(a * 13)).toArray());
          if (i && v % 9) faces.push(v - 10, v, v - 1, v - 10, v - 9, v);
        }
      }
      const lip = new THREE.BufferGeometry();
      lip.setAttribute("position", new THREE.Float32BufferAttribute(rim, 3));
      lip.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      lip.setIndex(faces);
      lip.computeVertexNormals();
      G0(M, lip, "keep");
      for (let j = 0; j <= 10; j++)
        for (let i = 0; i <= 16; i++) {
          const t = j / 10,
            u = i / 16 - 0.5,
            v = pos.length / 3;
          pos.push(x + offset + u * width * (0.88 + 0.26 * t), y + 0.024 - (drop + 0.05) * t * t, z + rz * (0.68 + 0.83 * t) + 0.023 * Math.cos(i * 2.6));
          edge.push(1.5 + Math.sin(i * 15) * 0.24);
          if (i && j) idx.push(v - 18, v - 17, v, v - 18, v, v - 1);
        }
      for (let j = 0; j < 14; j++)
        G0(
          M,
          new THREE.IcosahedronGeometry(0.042 + rand() * 0.055, 0),
          0xe5ffff,
          [x + offset + width * (rand() - 0.5), y - drop + 0.033, z + rz * 1.47 + rand() * 0.11],
          j,
          1,
          0.31,
        );
      steam.push({ x: x + offset, y: y - drop, z: z + rz * 1.46, n: 6, grp: 0, h: 0.84, spread: 0.25, size: 0.43, spd: 0.4 });
    }
    // 绕向：确保朝上
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aEdge", new THREE.Float32BufferAttribute(edge, 1));
    g.setIndex(idx);
    const water = new THREE.Mesh(g, springMat(U.water, SPRING.x, SPRING.z));
    water.material.depthWrite = true;
    water.material.forceSinglePass = true;
    water.material.side = THREE.DoubleSide;
    water.renderOrder = 3;
    water.userData.what = "vo:spring";
    water.name = "vo-spring-water";
    root.add(water);
    // 一圈石头：前面（玩家站的地方）和右边（卡皮巴拉趴着的地方）各留个口
    const frontPhi = Math.PI / 2, capyPhi = -0.15;
    for (let i = 0; i < 30; i++) {
      const phi = (i / 30) * Math.PI * 2 + 0.05;
      if (angDist(phi, frontPhi) < 0.3 || angDist(phi, capyPhi) < 0.22) continue;
      const back = Math.sin(phi) < -0.2, r = (back ? 0.13 : 0.085) + ((i * 7) % 5) * 0.02;
      const w = wpt(phi, 1, 0.08 + r * 0.4);
      basalt(M, w.x, heightAt(w.x, w.z) + r * 0.3, w.z, r, 0.8, i,
        () => G0(M, softRock(r, i + 3, 0.72, 7), [0x6e6680, 0x5f5872, 0x7c7490, 0x686078][i % 4], [w.x, heightAt(w.x, w.z) + r * 0.3, w.z], i * 1.1));
    }
    // 木桶 + 水瓢（前面左边的石板上）
    {
      const w = wpt(2.35, 1, 0.42), y = heightAt(w.x, w.z);
      G0(L("ground"), new THREE.CylinderGeometry(0.3, 0.32, 0.05, 12), 0xd8d0c0, [w.x, y + 0.01, w.z], 0, [1, 1, 0.8]);
      bucketParts(G0, M, w.x - 0.1, y + 0.035, w.z, 1, 0x7fd0c6);
      bucketParts(G0, M, w.x + 0.14, y + 0.035, w.z + 0.06, 0.85, 0x7fd0c6);
      bucketParts(G0, M, w.x - 0.04, y + 0.2, w.z + 0.01, 0.8, 0x7fd0c6, 0.4, 0.15);
      rod(G0, M, [w.x + 0.05, y + 0.06, w.z + 0.16], [w.x + 0.28, y + 0.05, w.z + 0.2], 0.01, 0.01, COL.woodL, 5);
      G0(M, new THREE.CylinderGeometry(0.04, 0.035, 0.05, 10), COL.woodL, [w.x + 0.03, y + 0.07, w.z + 0.15]);
      block(w.x, w.z, 0.28);
    }
    // 小木牌：♨（一个碗 + 三道冒气的波浪线）
    {
      const w = wpt(0.75, 1, 0.55), y = heightAt(w.x, w.z), P = at(w.x, y, w.z, 0.25);
      P(M, new THREE.BoxGeometry(0.05, 0.62, 0.05), COL.woodD, [0, 0.31, 0]);
      P(M, new THREE.BoxGeometry(0.34, 0.26, 0.035), 0xf3e6c8, [0, 0.62, 0.03]);
      P(M, new THREE.BoxGeometry(0.37, 0.03, 0.045), COL.woodD, [0, 0.765, 0.03]);
      P(F, new THREE.TorusGeometry(0.065, 0.014, 4, 12, Math.PI), 0xd8413c, [0, 0.585, 0.05], [0, 0, Math.PI], [1, 0.6, 1]);
      P(F, new THREE.BoxGeometry(0.15, 0.016, 0.01), 0xd8413c, [0, 0.585, 0.05]);
      for (const dx of [-0.045, 0, 0.045]) {
        const pts = []; for (let k = 0; k <= 6; k++) pts.push(new THREE.Vector3(dx + Math.sin(k * 1.1) * 0.012, 0.6 + k * 0.016, 0.05));
        P(F, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, 0.008, 4), 0xd8413c);
      }
      block(w.x, w.z, 0.12);
    }
    // 碰撞：水面以外的石头圈不挡（水本身 waterAt 走不了）
    springSpots.edge = wpt(frontPhi, 1, 0.42);
    springSpots.capy = wpt(capyPhi, 1, 0.44);
    // 泡完澡（done）：石头上两条叠好的小毛巾 + 水里漂着的几个柚子
    const extra = [], tw = [[2.0, 0.16, 0xffffff, 0xff8fae], [0.45, 0.16, 0xffffff, 0x7fc8f0]];
    tw.forEach(([phi, ex, c1, c2]) => {
      const w = wpt(phi, 1, ex), y = heightAt(w.x, w.z), P = at(w.x, y + 0.13, w.z, phi);
      P(extra, new THREE.BoxGeometry(0.24, 0.05, 0.15, 6, 1, 1), { face: (x) => (Math.abs(x) > 0.08 && Math.abs(x) < 0.1 ? c2 : c1) }, [0, 0, 0]);
      P(extra, new THREE.BoxGeometry(0.22, 0.045, 0.13, 6, 1, 1), { face: (x) => (Math.abs(x) > 0.08 && Math.abs(x) < 0.1 ? c2 : c1) }, [0.01, 0.045, 0], 0.08);
    });
    springExtra = new THREE.Mesh(merge(extra), voMat);
    outlined(springExtra, 0.01);
    springExtra.traverse((o) => { o.userData.what = "vo:spring"; });
    springExtra.visible = false;
    root.add(springExtra);
    const yg = merge([part(new THREE.SphereGeometry(0.07, 10, 8), (x, y) => (y > 0.05 ? 0xffd24a : 0xffc23a), [0, 0, 0], 0, [1, 0.88, 1]), part(new THREE.BoxGeometry(0.06, 0.008, 0.03), 0x5fae4e, [0.02, 0.065, 0], 0.4), part(new THREE.SphereGeometry(0.012, 5, 4), 0x6a8a3a, [0, 0.063, 0])]);
    yuzuIM = new THREE.InstancedMesh(yg, voMat, 6);
    yuzuIM.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    outlineInstanced(yuzuIM, outlined, 0.008);
    yuzuIM.raycast = noRay;
    yuzuIM.visible = false;
    yuzuIM.userData.spots = [[0.2, 0.3], [-0.35, 0.1], [0.45, -0.25], [-0.1, -0.3], [0.05, 0.05], [-0.55, -0.15]].map(([lx, lz]) => SP.to(lx * SPRING.a, -0.1, lz * SPRING.b));
    root.add(yuzuIM);
    // 温泉的蒸汽：三档（n = 0 / 1 / 2）
    const sR = mulberry(77);
    for (let gidx = 0; gidx < 3; gidx++) for (let i = 0; i < [8, 12, 16][gidx]; i++) {
      const a = sR() * Math.PI * 2, r = Math.sqrt(sR()) * 0.8, w = SP.to(Math.cos(a) * r * SPRING.a, 0, Math.sin(a) * r * SPRING.b);
      steam.push({ x: w.x, y: -0.08, z: w.z, n: 1, grp: gidx, h: 1.0 + gidx * 0.25 + sR() * 0.5, spread: 0.22, size: (0.45 + gidx * 0.12) + sR() * 0.25, spd: 0.13 + sR() * 0.06 });
    }
  }

  /* ---------------- 熔岩烧烤：石头垫着一块发光的熔岩石板 + 烤串架 + 原木凳 + 两支火把 */
  const grillSpots = {};
  {
    const y0 = heightAt(GRILL.x, GRILL.z), P = at(GRILL.x, y0, GRILL.z, GRILL.rot, 1.21), M = L("grill"), F = L("grillFine");
    if (models?.vo2_grill) {
      for (const dx of [-0.28, 0, 0.28]) contact(GRILL.x + dx, GRILL.z, 0.51);
      const slab = P(M, models.vo2_grill, "keep");
      const { color, glow } = slab.attributes;
      for (let i = 0; i < color.count; i++) if (color.getX(i) > 0.6) glow.setX(i, 3.1);
    } else {
      for (const [x, z, r] of [[-0.4, -0.2, 0.19], [0.42, -0.22, 0.18], [-0.4, 0.22, 0.17], [0.42, 0.2, 0.19], [0, 0.26, 0.15], [0, -0.26, 0.16]]) P(M, lavaRock(r, x * 10 + z * 7 + 5, 0.9), COL.basaltRock[Math.abs(Math.round(x * 10 + z * 10)) % 4], [x, r * 0.55, z], x + z);
      // 石板：顶面一块块黑壳 + 发光的裂缝
      const crack = (x, z) => Math.abs(vnoise(x * 6.5 + 3, z * 6.5)) < 0.13 || Math.abs(vnoise(x * 9 + 11, z * 9 - 4)) < 0.07;
      P(M, new THREE.BoxGeometry(1.08, 0.13, 0.7), 0x4a4152, [0, 0.42, 0], 0.02);
      const top = new THREE.PlaneGeometry(1.08, 0.7, 24, 15); top.rotateX(-Math.PI / 2);
      P(M, top, { face: (x, y, z) => (crack(x, z) ? 0xff8a2a : vnoise(x * 3, z * 3) > 0 ? 0x433a48 : 0x3a3240), glow: (x, y, z) => (crack(x, z) ? 3.1 : 0) }, [0, 0.4855, 0], 0.02);
    }
    // 石板上：两串烤串（彩椒 / 菠萝 / 肉 / 洋葱）+ 两根香肠
    for (const [z, ry] of [[-0.12, 0.08], [0.1, -0.06]]) {
      P(F, new THREE.CylinderGeometry(0.007, 0.007, 0.62, 4), COL.woodL, [0, 0.52, z], [0, ry, Math.PI / 2]);
      [0xd8553a, 0xf2d04a, 0x8a4a2c, 0x5aa84a, 0xf3ecdc, 0x8a4a2c, 0xd8553a].forEach((c, i) => P(M, new THREE.BoxGeometry(0.055, 0.05, 0.055), c, [-0.18 + i * 0.06, 0.52, z + Math.sin(ry) * (-0.18 + i * 0.06)], [0.3 * i, ry, 0]));
    }
    for (const x of [0.33, 0.4]) P(M, new THREE.CapsuleGeometry(0.026, 0.12, 3, 7), 0xb5553a, [x, 0.515, 0.02], [Math.PI / 2, 0, 0.2]);
    hotGlow(...P.to(0, 0.55, 0).toArray(), 1.0, 0xff7a30);
    // 烤串架（右边）：两个 Y 形木叉 + 横杆 + 竖着插的几串
    {
      const R = at(...P.to(0.82, 0, 0.12).toArray(), GRILL.rot - 0.2);
      for (const sx of [-1, 1]) { R(M, new THREE.CylinderGeometry(0.022, 0.026, 0.6, 6), COL.woodD, [sx * 0.2, 0.3, 0]); R(M, new THREE.CylinderGeometry(0.015, 0.015, 0.12, 5), COL.woodD, [sx * 0.2 - 0.03, 0.62, 0], [0, 0, 0.5]); R(M, new THREE.CylinderGeometry(0.015, 0.015, 0.12, 5), COL.woodD, [sx * 0.2 + 0.03, 0.62, 0], [0, 0, -0.5]); }
      R(M, new THREE.CylinderGeometry(0.015, 0.015, 0.5, 5), COL.wood, [0, 0.6, 0], [0, 0, Math.PI / 2]);
      for (let k = 0; k < 4; k++) {
        const x = -0.13 + k * 0.087;
        R(F, new THREE.CylinderGeometry(0.006, 0.006, 0.4, 4), COL.woodL, [x, 0.42, 0.01]);
        [[0x8a4a2c, 0xf2d04a, 0xd8553a], [0x5aa84a, 0x8a4a2c, 0xf3ecdc], [0xd8553a, 0x8a4a2c, 0x5aa84a], [0xf2d04a, 0xd8553a, 0x8a4a2c]][k].forEach((c, i) => R(M, new THREE.BoxGeometry(0.045, 0.045, 0.045), c, [x, 0.32 + i * 0.055, 0.01], [0, 0.4 * i, 0]));
      }
      const w = R.to(0, 0, 0); block(w.x, w.z, 0.22);
    }
    // 原木凳（左前方）+ 一个树墩
    {
      const w = P.to(-0.98, 0, 0.42), R = at(w.x, heightAt(w.x, w.z), w.z, GRILL.rot + 0.55);
      if (models?.vo2_log) {
        R(M, models.vo2_log, "keep", [0, 0.13, 0], [0, 0, Math.PI / 2]);
        for (const dx of [-0.28, 0, 0.28]) {
          const p = R.to(dx, 0, 0);
          contact(p.x, p.z, 0.25);
        }
      } else {
        R(M, new THREE.CylinderGeometry(0.13, 0.14, 0.82, 10), { face: (x, y, z, nx, ny) => (Math.abs(ny) > 0.7 ? 0xe8c890 : 0x8a6244) }, [0, 0.13, 0], [0, 0, Math.PI / 2]);
        for (const sx of [-1, 1]) R(F, new THREE.TorusGeometry(0.07, 0.008, 3, 12), 0xc49a6a, [sx * 0.413, 0.13, 0], [0, Math.PI / 2, 0]);
      }
      for (const sx of [-0.25, 0.25]) { const b = R.to(sx, 0, 0); block(b.x, b.z, 0.2); }
      const st = P.to(-0.72, 0, -0.42);
      if (models?.vo2_log) G0(M, models.vo2_log, "keep", [st.x, heightAt(st.x, st.z) + 0.13, st.z], 0, [1, 0.316, 1]);
      else G0(M, new THREE.CylinderGeometry(0.13, 0.15, 0.26, 10), { face: (x, y, z, nx, ny) => (ny > 0.7 ? 0xe8c890 : 0x8a6244) }, [st.x, heightAt(st.x, st.z) + 0.13, st.z]);
      block(st.x, st.z, 0.16);
    }
    for (const [x, z] of [[-0.3, 0], [0.3, 0]]) { const w = P.to(x, 0, z); block(w.x, w.z, 0.46); }
    for (const [x, z] of [[-0.75, -0.62], [0.65, -0.6]]) { const w = P.to(x, 0, z); torch(w.x, w.z, 0.95); }
    grillSpots.front = P.to(0.02, 0, 1.02);
    grillSpots.slab = P.to(0, 0.5, 0);
  }

  /* ---------------- 化石挖掘场：围绳 + 小旗 + 网格线 + 坑里露出来的骨头 + 土堆上的铲子 + 刷子、桶、筛子 */
  const digSpots = {};
  {
    const y0 = T.digLevel, P = at(DIG.x, y0, DIG.z, DIG.rot), M = L("dig"), F = L("digFine");
    const hw = DIG.hw, hd = DIG.hd, gy = (lx, lz) => { const w = P.to(lx, 0, lz); return heightAt(w.x, w.z) - y0; };
    // 木桩 + 围绳（垂下来的红白绳）+ 三角小旗
    const stakes = [[-hw - 0.12, -hd - 0.12], [0, -hd - 0.14], [hw + 0.12, -hd - 0.12], [hw + 0.14, 0], [hw + 0.12, hd + 0.12], [0, hd + 0.14], [-hw - 0.12, hd + 0.12], [-hw - 0.14, 0]];
    stakes.forEach(([x, z], i) => {
      P(M, new THREE.CylinderGeometry(0.025, 0.03, 0.42, 6), COL.woodL, [x, gy(x, z) + 0.2, z]);
      P(M, new THREE.ConeGeometry(0.03, 0.05, 6), COL.woodD, [x, gy(x, z) + 0.43, z]);
    });
    for (let i = 0; i < stakes.length; i++) {
      const [ax, az] = stakes[i], [bx, bz] = stakes[(i + 1) % stakes.length];
      const ya = gy(ax, az) + 0.36, yb = gy(bx, bz) + 0.36;
      const cv = new THREE.CatmullRomCurve3([0, 0.5, 1].map((u) => new THREE.Vector3(lerp(ax, bx, u), lerp(ya, yb, u) - Math.sin(u * Math.PI) * 0.05, lerp(az, bz, u))));
      P(F, new THREE.TubeGeometry(cv, 8, 0.009, 4), (x, y, z) => (Math.floor((x + z) * 14) % 2 ? 0xe8473a : 0xffffff));
      for (const u of [0.3, 0.7]) {
        const p = cv.getPoint(u), ry = Math.atan2(-(bz - az), bx - ax);
        P(F, new THREE.ConeGeometry(0.035, 0.07, 3), [0xf2c84a, 0x4aa8e8, 0xe8473a][(i * 2 + (u > 0.5 ? 1 : 0)) % 3], [p.x, p.y - 0.04, p.z], [Math.PI, ry, 0], [1, 1, 0.3]);
      }
    }
    // 网格线（白绳，横竖分格）
    const gl = 0.05;
    for (const x of [-hw / 2, 0, hw / 2]) P(F, new THREE.CylinderGeometry(0.005, 0.005, hd * 2 + 0.2, 4), 0xffffff, [x, gl, 0], [Math.PI / 2, 0, 0]);
    P(F, new THREE.CylinderGeometry(0.005, 0.005, hw * 2 + 0.2, 4), 0xffffff, [0, gl, 0], [0, 0, Math.PI / 2]);
    // 坑底露出来的骨头（坑底大概在 -0.3）
    const fy = -0.29, B = COL.bone;
    rod(P, M, [-0.45, fy + 0.02, -0.18], [-0.1, fy + 0.12, 0.06], 0.035, 0.03, B, 8); // 大腿骨（斜着露一截）
    P(M, new THREE.SphereGeometry(0.055, 8, 6), B, [-0.1, fy + 0.12, 0.06], 0, [1.2, 1, 1]);
    P(M, new THREE.SphereGeometry(0.05, 8, 6), B, [-0.12, fy + 0.13, 0.11], 0, [1, 1, 1]);
    for (let i = 0; i < 3; i++) P(M, new THREE.TorusGeometry(0.16 - i * 0.015, 0.014, 4, 10, Math.PI * 0.8), B, [0.2 + i * 0.1, fy, -0.12], [0, Math.PI / 2 - 0.2, 0.3]); // 肋骨（半埋）
    for (let i = 0; i < 4; i++) P(M, new THREE.CylinderGeometry(0.035, 0.035, 0.04, 8), i % 2 ? B : COL.boneD, [0.38 + i * 0.065, fy + 0.02, 0.2 - i * 0.02], [0, 0, Math.PI / 2 + 0.1]); // 一串椎骨
    P(M, new THREE.SphereGeometry(0.12, 10, 7, 0, Math.PI * 2, 0, Math.PI / 2), B, [-0.5, fy - 0.01, 0.25], 0, [1.4, 0.8, 1]); // 半个头骨
    P(F, new THREE.SphereGeometry(0.03, 6, 4), COL.socket, [-0.44, fy + 0.06, 0.34], 0, [1, 1, 0.5]);
    rod(P, M, [-0.62, fy + 0.04, 0.2], [-0.78, fy + 0.2, 0.14], 0.025, 0.004, 0xfff8e8, 6); // 一根角
    // 坑里的小旗（标出找到骨头的地方）
    for (const [x, z, c] of [[-0.3, 0.32, 0xf2c84a], [0.15, 0.2, 0x4aa8e8], [0.55, -0.3, 0xe8473a]]) {
      P(F, new THREE.CylinderGeometry(0.005, 0.005, 0.24, 4), COL.woodD, [x, fy + 0.12, z]);
      P(F, new THREE.BoxGeometry(0.07, 0.045, 0.004), c, [x + 0.035, fy + 0.21, z]);
    }
    // 土堆 + 插在上面的铲子（右后方）
    {
      const lx = hw + 0.55, lz = -hd + 0.05, yy = gy(lx, lz);
      P(M, softRock(0.38, 9, 0.45), (x, y) => (y > 0.08 ? 0xc79a66 : 0xb08055), [lx, yy + 0.02, lz]);
      P(M, softRock(0.2, 4, 0.5), 0xc08f5e, [lx - 0.25, yy + 0.01, lz + 0.18]);
      rod(P, M, [lx + 0.02, yy + 0.12, lz], [lx + 0.08, yy + 0.72, lz - 0.05], 0.016, 0.016, COL.wood, 6);
      P(M, new THREE.BoxGeometry(0.1, 0.03, 0.02), COL.woodD, [lx + 0.085, yy + 0.73, lz - 0.05]);
      P(M, new THREE.BoxGeometry(0.13, 0.16, 0.02), 0x9aa0a8, [lx + 0.005, yy + 0.08, lz + 0.005], [0, 0.3, -0.1]);
      block(P.to(lx, 0, lz).x, P.to(lx, 0, lz).z, 0.36);
    }
    // 前面右边：一个小木箱（上面摆着刷子、小铲子）+ 两个桶 + 一个靠着的筛子
    {
      const lx = hw + 0.45, lz = hd + 0.22, yy = gy(lx, lz), R = at(...P.to(lx, yy, lz).toArray(), DIG.rot + 0.3);
      R(M, new THREE.BoxGeometry(0.3, 0.2, 0.22), { face: (x, y) => (Math.floor((y + 1) * 20) % 2 ? 0xb88a58 : 0xa67a4c) }, [0, 0.1, 0]);
      R(F, new THREE.BoxGeometry(0.16, 0.012, 0.025), COL.woodL, [-0.04, 0.207, 0.04], 0.3);
      R(F, new THREE.BoxGeometry(0.05, 0.03, 0.03), 0xe8c86a, [0.06, 0.215, 0.07], 0.3);
      R(F, new THREE.BoxGeometry(0.12, 0.01, 0.018), COL.woodD, [0.02, 0.207, -0.05], -0.4);
      R(F, new THREE.BoxGeometry(0.05, 0.006, 0.035), 0xa0a8b0, [0.1, 0.207, -0.08], -0.4);
      bucketParts(R, M, 0.28, 0, 0.05, 0.9, 0xb08055);
      bucketParts(R, M, 0.22, 0, -0.2, 0.8, 0x7a6a5a);
      R(M, new THREE.TorusGeometry(0.13, 0.018, 5, 16), COL.wood, [-0.25, 0.14, -0.08], [0.3, 0.4, 0]);
      R(F, new THREE.CircleGeometry(0.12, 12), 0x8a8a7a, [-0.25, 0.14, -0.08], [0.3 - Math.PI / 2, 0.4, 0]);
      const w = R.to(0.05, 0, -0.05); block(w.x, w.z, 0.3);
    }
    // 坑和围绳都不能走进去
    for (const x of [-0.5, 0, 0.5]) { const w = P.to(x, 0, 0); block(w.x, w.z, 0.62); }
    // 点坑里任何地方都算点到挖掘场：一块看不见的点击板盖在坑口（不画，只给射线用）
    {
      const hit = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 0.2, 0.3, hd * 2 + 0.2), new THREE.MeshBasicMaterial({ visible: false }));
      hit.position.copy(P.to(0, -0.12, 0)); hit.rotation.y = DIG.rot;
      hit.userData.what = "vo:dig"; hit.name = "vo-dig-hit";
      root.add(hit);
    }
    digSpots.front = P.to(-0.12, 0, hd + 0.58);
    digSpots.trike = P.to(-hw - 0.62, 0, 0.28);
    digSpots.pit = P.to(0, -0.2, 0);
    digSpots.bone = P.to(-0.1, -0.15, 0.06);
  }

  /* ---------------- 小化石馆：木台子 + 展台（骨架在上面，setSkeleton 重建）+ 铜栏杆红绳 + 恐龙脚印木牌 */
  let skelGroup = null, skelY = 0, museumFloor;
  const musSpots = {};
  {
    const y0 = heightAt(MUS.x, MUS.z), PY = Math.max(y0, heightAt(MUS.x + 0.8, MUS.z), heightAt(MUS.x - 0.8, MUS.z)) + 0.16;
    const P = at(MUS.x, 0, MUS.z, MUS.rot, 1.17), M = L("museum"), F = L("museumFine");
    const w = MUS.w, d = MUS.d;
    museumFloor = PY*1.17;
    if (models?.vo2_museum) P(M, models.vo2_museum, "keep", [0, PY, 0]);
    else {
      P(M, new THREE.BoxGeometry(w, 0.07, d, 12, 1, 1), { face: (x) => (Math.floor((x + 2) * 6.5) % 2 ? 0xc49a6b : 0xb3895c) }, [0, PY - 0.035, 0]);
      P(M, new THREE.BoxGeometry(w + 0.04, 0.03, d + 0.04), 0x7a5236, [0, PY - 0.085, 0]);
    }
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1]]) {
      const lx = x * (w / 2 - 0.08), lz = z * (d / 2 - 0.08), wp = P.to(lx, 0, lz), gy = heightAt(wp.x, wp.z) - 0.05;
      P(M, new THREE.BoxGeometry(0.08, PY - gy, 0.08), COL.woodD, [lx, (PY + gy) / 2 - 0.05, lz]);
    }
    // 前面两级小台阶
    P(M, new THREE.BoxGeometry(0.5, 0.06, 0.16), COL.woodL, [-w / 2 + 0.45, PY - 0.1, d / 2 + 0.07]);
    // 展台：深色木底座 + 浅色沙面 + 铜边
    const PL = 0.22, pz = -0.08;
    if (!models?.vo2_museum) {
      P(M, new THREE.BoxGeometry(1.62, PL, 0.56), 0x7a5236, [0, PY + PL / 2, pz]);
      P(M, new THREE.BoxGeometry(1.66, 0.035, 0.6), 0x3f7480, [0, PY + PL + 0.017, pz]);
    }
    P(F, new THREE.BoxGeometry(1.64, 0.025, 0.012), 0xd8b04a, [0, PY + PL - 0.03, pz + 0.285]);
    skelY = PY + PL + 0.035;
    // 后面一块背板（青绿色布 + 木框 + 顶上一溜茅草），从镜头看骨架衬在上面很清楚
    {
      const bz = -d / 2 + 0.06;
      if (!models?.vo2_museum) {
        for (const sx of [-1, 1]) P(M, new THREE.BoxGeometry(0.07, 1.2, 0.07), COL.woodD, [sx * 0.86, PY + 0.6, bz]);
        P(M, new THREE.BoxGeometry(1.66, 0.74, 0.03), 0x2f6f78, [0, PY + 0.72, bz]);
        P(M, new THREE.BoxGeometry(1.78, 0.06, 0.06), COL.woodD, [0, PY + 1.1, bz]);
        P(M, new THREE.BoxGeometry(1.78, 0.05, 0.06), COL.woodD, [0, PY + 0.34, bz]);
        P(M, thatchRoof(0.95, 0.12, 0.08, { n: 10, R: 2, jag: 0.05, skirt: 0.07 }), "keep", [0, PY + 1.16, bz]);
      }
      // A fossil seal and two lamp brackets frame the growing skeleton.
      P(M, new THREE.CylinderGeometry(.215, .22, .08, 16), 0x7f3e23, [0, PY + 1.25, bz + .12], [Math.PI / 2, 0, 0]);
      P(F, new THREE.TorusGeometry(.19, .016, 5, 20), 0xffc24d, [0, PY + 1.25, bz + .174]);
      ammoniteParts(P, F, 0, PY + 1.075, bz + .19, 2.29);
      for (const side of [-1,1]) {
        const x = side * .84;
        P(M, new THREE.BoxGeometry(.064, .08, .32), 0x7a3923, [x, PY + 1.06, bz + .13]);
        P(M, new THREE.CylinderGeometry(.075, .062, .18, 8), 0xffc055, [x, PY + .91, bz + .24], 0, 1, 1.2);
        for (const y of [.81, 1.01]) P(F, new THREE.CylinderGeometry(.082, .082, .032, 8), 0x74351e, [x, PY + y, bz + .24]);
        halo(P.to(x, PY + .91, bz + .24), .86, 0xffac43);
        for (let i = 0; i < 5; i++) P(F, new THREE.BoxGeometry(.042,.042,.014), 0xffcb66, [side*(.29+.097*i), PY+1.055, bz+.051], [0,0,.785]);
      }
      // 背板上几颗小星星（金色）
      for (const [x, y] of [[-0.6, 0.95], [0.55, 0.9], [-0.1, 1.0], [0.7, 0.5], [-0.72, 0.52]]) P(F, starGeo(0.035, 0.01), 0xf2c84a, [x, PY + y, bz + 0.02], [Math.PI / 2, 0, 0]);
    }
    // 铜栏杆 + 红绒绳（前沿）
    const posts = [-0.75, 0, 0.75];
    for (const x of posts) { P(M, new THREE.CylinderGeometry(0.018, 0.022, 0.42, 7), 0xd8b04a, [x, PY + 0.21, d / 2 - 0.07]); P(M, new THREE.SphereGeometry(0.03, 8, 6), 0xe8c45a, [x, PY + 0.43, d / 2 - 0.07]); P(M, new THREE.CylinderGeometry(0.05, 0.055, 0.025, 10), 0xc8a040, [x, PY + 0.012, d / 2 - 0.07]); }
    for (let i = 0; i < posts.length - 1; i++) {
      const cv = new THREE.CatmullRomCurve3([0, 0.5, 1].map((u) => new THREE.Vector3(lerp(posts[i], posts[i + 1], u), PY + 0.38 - Math.sin(u * Math.PI) * 0.08, d / 2 - 0.07)));
      P(F, new THREE.TubeGeometry(cv, 10, 0.014, 5), 0xc8323a);
    }
    // 左边的木牌：奶油色牌子上一个恐龙脚印
    {
      const sx = -w / 2 - 0.05, sz = 0.25;
      for (const dx of [-0.17, 0.17]) P(M, new THREE.BoxGeometry(0.05, 0.9, 0.05), COL.woodD, [sx, PY - 0.1 + 0.45, sz + dx], 0);
      P(M, new THREE.BoxGeometry(0.04, 0.34, 0.46), 0xf3e6c8, [sx, PY + 0.68, sz]);
      P(M, new THREE.BoxGeometry(0.05, 0.04, 0.5), COL.woodD, [sx, PY + 0.87, sz]);
      P(F, new THREE.CylinderGeometry(0.06, 0.06, 0.01, 10), 0x6b4a36, [sx + 0.025, PY + 0.63, sz], [0, 0, Math.PI / 2], [1, 1, 0.8]);
      for (const [dy, dz, rz] of [[0.09, -0.07, 0.5], [0.12, 0, 0], [0.09, 0.07, -0.5]]) P(F, new THREE.CylinderGeometry(0.025, 0.018, 0.01, 8), 0x6b4a36, [sx + 0.025, PY + 0.63 + dy, sz + dz], [rz, 0, Math.PI / 2], [1, 1, 1.7]);
    }
    // 后面两个小盆栽
    for (const sx of [-1, 1]) {
      const R = at(...P.to(sx * (w / 2 - 0.15), PY, -d / 2 + 0.15).toArray(), sx, 1.17);
      if (models?.vo2_fern) {
        // 盆沿露出展台，根部收在陶盆内
        R(M, new THREE.CylinderGeometry(0.086, 0.072, 0.047, 10), 0xc8704a, [0, skelY - PY + 0.017, 0]);
        R(M, models.vo2_fern, "keep", [0, skelY - PY + 0.036, 0], 0, [0.36, 0.34, 0.36]);
      } else {
        R(M, new THREE.CylinderGeometry(0.1, 0.075, 0.16, 10), 0xc8704a, [0, 0.08, 0]);
        fernParts(R, M, 0.55, 3 + sx);
      }
    }
    // 骨架挂在这个组下面（展台面中心，头朝 -x）
    skelGroup = new THREE.Group();
    skelGroup.position.copy(P.to(0, skelY, pz));
    skelGroup.rotation.y = MUS.rot;
    skelGroup.scale.setScalar(1.17);
    skelGroup.name = "vo-skeleton";
    root.add(skelGroup);
    for (const x of [-0.6, 0, 0.6]) { const wp = P.to(x, 0, -0.05); block(wp.x, wp.z, 0.5); }
    { const wp = P.to(-w / 2 - 0.05, 0, 0.25); block(wp.x, wp.z, 0.22); }
    musSpots.front = P.to(-0.05, 0, d / 2 + 0.62);
    musSpots.P = P;
  }

  /* ---------------- 提基小铺：竹柜台 + 茅草顶 + 提基面具 + 贝壳串 + 彩灯串 + 冲浪板 + 水果箱；左边鹦鹉的栖木台 */
  const shopSpots = {};
  const perch = {};
  {
    contact(SHOP.x, SHOP.z, 1.6);
    const y0 = heightAt(SHOP.x, SHOP.z), SC = SHOP.s, P = at(SHOP.x, y0, SHOP.z, SHOP.rot, SC), M = L("shop"), F = L("shopFine");
    {
      // Recessed timber skirt on the downhill side.
      P(M, new THREE.BoxGeometry(1.94, .15, 1.34), 0x805036, [0, -.073, -.1]);
      // 木地台
      P(M, new THREE.BoxGeometry(2.0, 0.08, 1.4, 10, 1, 1), { face: (x) => (Math.floor((x + 2) * 5) % 2 ? 0xc49a6b : 0xb38a5e) }, [0, 0.04, -0.1]);
      // 柜台：前面一排竖竹子 + 浅色台面
      for (let i = 0; i < 15; i++) { const x = -0.77 + i * 0.11; P(M, new THREE.CylinderGeometry(0.052, 0.054, 0.54, 6, 1, true), i % 3 ? COL.bamboo : 0xbfae66, [x, 0.35, 0.36]); P(M, new THREE.CylinderGeometry(0.058, 0.058, 0.02, 6, 1, true), COL.bambooD, [x, 0.5 + (i % 2) * 0.12, 0.36]); }
      P(M, new THREE.BoxGeometry(1.74, 0.07, 0.42), COL.woodL, [0, 0.65, 0.3]);
      P(M, new THREE.BoxGeometry(1.76, 0.03, 0.44), 0xb07a48, [0, 0.61, 0.3]);
      // 四根柱子（椰树干那样一节节）
      for (const [x, z] of [[-0.9, 0.5], [0.9, 0.5], [-0.9, -0.62], [0.9, -0.62]]) for (let k = 0; k < 5; k++) P(M, new THREE.CylinderGeometry(0.05, 0.065, 0.34, 6, 1, k > 0), k % 2 ? 0x9c7a56 : 0x8a6a4b, [x, 0.17 + k * 0.32, z]);
      // 柜台后面：一面竹墙 + 架子上的瓶子
      P(M, new THREE.BoxGeometry(1.72, 1.0, 0.05, 12, 1, 1), { face: (x) => (Math.floor((x + 2) * 7) % 2 ? 0xc6b46e : 0xb3a25e) }, [0, 0.58, -0.6]);
      P(M, new THREE.BoxGeometry(1.5, 0.04, 0.21), COL.wood, [0, .86, -.43]);
      [0x4ab8a0, 0xf2a03a, 0xe8473a, 0x8ad04a, 0xf2d04a, 0x6a8ae8].forEach((c, i) => P(M, new THREE.CylinderGeometry(0.035, 0.04, 0.16 + (i % 2) * 0.04, 7), c, [-0.6 + i * 0.24, .96 + (i % 2) * 0.02, -.397]));
      // A swept ridge, six overlapping courses and a turned under eave.
      const pos = [],
        uv = [],
        idx = [],
        colors = [];
      const R = mulberry(318);
      for (let j = 0; j < 6; j++) {
        const count = 112;
        for (let i = 0; i <= count; i++) {
          const a = ((i % count) * Math.PI * 2) / count;
          // Rounded rectangle with even spacing along each side.
          const dx = Math.cos(a),
            dz = Math.sin(a),
            k = (dx ** 8 + dz ** 8) ** (-1 / 8);
          const u = dx * k,
            v = dz * k,
            rag = (i % count ? R() : 0.5) * 0.059;
          for (const [t, out, dy, light, ty] of [
            [0, -0.08, -0.045, 0.54, 0.91],
            [0, 0.008, 0, 0.96, 0.99],
            [0.24, 0, 0.011, 1.07, 0.76],
            [1, -0.05, 0.028, 1, 0.01],
          ]) {
            const f = (j + t) / 6,
              w = 1.37 - 0.58 * f,
              d = 1.04 * (1 - f) + 0.024;
            const x = w * u,
              z = d * v - 0.08;
            const y = 1.51 + 0.98 * f + 0.23 * f * f + (0.125 + 0.22 * f) * u ** 4 + dy + (rag - 0.025) * (1 - t);
            const n = pos.length / 3;
            pos.push(x + out * u, y, z + out * v);
            uv.push(i / 112, 1 - ty);
            colors.push(light, light * 0.86, light * 0.76);
            if (i && n % 4) idx.push(n - 5, n, n - 1, n - 5, n - 4, n);
          }
        }
      }
      const g = new THREE.BufferGeometry();
      for (const [key, arr] of Object.entries({ position: pos, color: colors, uv })) g.setAttribute(key, new THREE.Float32BufferAttribute(arr, key === "uv" ? 2 : 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      if (models?.vo3_bar) {
        const roof = new THREE.Mesh(g, toon(0xffffff, { map: models.vo3_bar, vertexColors: true, side: THREE.DoubleSide }));
        roof.applyMatrix4(P.M);
        roof.userData.what = "vo:shop";
        roof.name = "vo3_bar";
        tagged.push(roof);
        root.add(roof);
      } else P(M, g, 0xe8ac4f);
      const ridge = new THREE.CatmullRomCurve3(
        Array.from({ length: 13 }, (_, i) => {
          const t = (i - 6) / 6;
          return new THREE.Vector3(0.87 * t, 2.74 + 0.41 * t ** 4, -0.08);
        }),
      );
      P(M, new THREE.TubeGeometry(ridge, 28, 0.078, 8), 0x85391f);
      for (const s of [-1, 1]) {
        P(M, new THREE.SphereGeometry(0.083, 8, 6), 0xffb630, [s * 0.87, 3.15, -0.08]);
        P(M, new THREE.BoxGeometry(0.17, 1.62, 0.16), 0x793721, [s * 0.91, 0.81, 0.51]);
        for (const y of [0.17, 0.51, 1.07, 1.46])
          for (let j = 0; j < 3; j++) P(M, new THREE.CylinderGeometry(0.127, 0.127, 0.024, 10), j === 1 ? 0x9f5427 : 0xffba4c, [s * 0.91, y + j * 0.024, 0.51]);
        tikiFace(P, M, s * 0.91, 0.81, 0.591, 0.245, 0.43, s === 1 ? 0xd94425 : 0x148d91);
        tikiFace(P, M, s * 0.91, 1.29, 0.591, 0.23, 0.29, 0xec8523);
        // Pendant paper lamps with lacquer caps and tassels.
        const x = s * 1.14;
        rod(P, F, [x, 1.65, 0.71], [x, 0.84, 0.71], 0.012, 0.012, 0x76321e);
        for (const y of [0.984, 1.35]) P(M, new THREE.CylinderGeometry(0.09, 0.09, 0.051, 9), 0x762e18, [x, y, 0.71]);
        P(M, new THREE.SphereGeometry(0.143, 12, 9), 0xff5724, [x, 1.17, 0.71], 0, [1, 1.32, 1], 1.42);
        P(M, new THREE.CylinderGeometry(0.149, 0.149, 0.061, 12), 0xffdf87, [x, 1.17, 0.71], 0, 1, 1.4);
        P(M, new THREE.ConeGeometry(0.047, 0.125, 6), 0xffac2e, [x, 0.908, 0.71]);
        halo(P.to(x, 1.17, 0.72), 1.37, 0xff812e);
      }
      for (const y of [0.12, 0.59, 1.5]) P(M, new THREE.BoxGeometry(1.88, 0.074, 0.09), 0x8f3e22, [0, y, y > 1 ? 0.53 : 0.44]);
      for (let j = 0; j < 13; j++) P(F, new THREE.BoxGeometry(0.063, 0.063, 0.015), j % 2 ? 0xffdd6a : 0x27daca, [(j - 6) * 0.117, 0.59, 0.493], [0, 0, 0.785]);
      P(M, new THREE.BoxGeometry(1.85, 1.39, 0.088), 0x7b3522, [0, 0.73, -0.676]);
      P(M, new THREE.BoxGeometry(1.57, 0.69, 0.048), 0xffa53a, [0, 1.032, -0.57], 0, 1, 0.82);
      for (let j = -5; j <= 5; j++) P(F, new THREE.BoxGeometry(0.033, 0.75, 0.045), 0x8a3620, [j * 0.147, 1.033, -0.5]);
      halo(P.to(0, 1, -0.25), 2, 0xffb13f);
    }
    // The carved sun emblem projects past the front eave.
    P(M, new THREE.CylinderGeometry(0.29, 0.31, 0.1, 16), 0x643120, [0, 1.74, 0.93], [Math.PI / 2, 0, 0]);
    P(M, new THREE.TorusGeometry(0.265, 0.022, 5, 20), 0xffba38, [0, 1.74, 0.99]);
    tikiFace(P, M, 0, 1.73, 1, 0.33, 0.39, 0x1fa69e);
    for (let j = -2; j <= 2; j++)
      P(
        M,
        new THREE.SphereGeometry(0.076, 7, 5),
        [0xe33c21, 0xffb620, 0x19a780][Math.abs(j)],
        [0.17 * Math.sin(j * 0.59), 2.06 - 0.034 * j * j, 0.948],
        [0, 0, -j * 0.42],
        [1, 2.3, 0.44],
      );
    // 贝壳串 + 彩灯串（沿前檐垂下来）
    const sag = (x, y0, k) => y0 - k * (1 - (x / 0.9) ** 2);
    {
      const cv = new THREE.CatmullRomCurve3([-0.9, -0.45, 0, 0.45, 0.9].map((x) => new THREE.Vector3(x, sag(x, 1.42, 0.14), 0.58)));
      P(F, new THREE.TubeGeometry(cv, 20, 0.006, 4), 0x3a2a22);
      const lc = [0xff5a5a, 0xffd24a, 0x5ad07a, 0x5ab4ff, 0xff8ad8];
      for (let i = 0; i < 9; i++) { const x = -0.8 + i * 0.2, p = cv.getPoint((x + 0.9) / 1.8); P(M, new THREE.SphereGeometry(0.046, 6, 4), lc[i % 5], [p.x, p.y - 0.035, p.z], 0, [1, 1.3, 1], 1.2); if (i % 2 === 0) halo(P.to(p.x, p.y - 0.04, p.z), 0.42, lc[i % 5]); }
      const cv2 = new THREE.CatmullRomCurve3([-0.9, -0.45, 0, 0.45, 0.9].map((x) => new THREE.Vector3(x, sag(x, 1.3, 0.1), 0.6)));
      P(F, new THREE.TubeGeometry(cv2, 20, 0.005, 4), COL.rope);
      for (let i = 0; i < 8; i++) { const x = -0.7 + i * 0.2, p = cv2.getPoint((x + 0.9) / 1.8); P(F, new THREE.ConeGeometry(0.025, 0.05, 6), i % 2 ? 0xffd8e0 : 0xfff6ea, [p.x, p.y - 0.035, p.z], [Math.PI, 0, 0]); }
    }
    const drink = at(...P.to(0,-.18,0).toArray(),SHOP.rot,SC);
    // 柜台上：两个椰子饮料（吸管 + 小伞）+ 一个菠萝 + 调酒壶
    for (const [x, c] of [[-0.45, 0xff6a8a], [-0.2, 0x5ab4ff]]) {
      drink(M, new THREE.SphereGeometry(0.07, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), 0x7a5232, [x, 0.93, 0.32], [Math.PI, 0, 0]);
      drink(M, new THREE.CylinderGeometry(0.058, 0.058, 0.01, 10), 0xfff4e0, [x, 0.935, 0.32]);
      drink(F, new THREE.CylinderGeometry(0.006, 0.006, 0.16, 4), 0xff4a6a, [x + 0.02, 1.0, 0.32], [0, 0, -0.3]);
      drink(F, new THREE.ConeGeometry(0.06, 0.03, 8), c, [x - 0.03, 1.06, 0.31], [0, 0, 0.25]);
      drink(F, new THREE.CylinderGeometry(0.003, 0.003, 0.09, 3), 0xffffff, [x - 0.025, 1.02, 0.31], [0, 0, 0.25]);
    }
    drink(M, new THREE.SphereGeometry(0.075, 10, 8), { face: (x, y, z) => ((Math.floor(y * 40 + Math.atan2(z, x) * 3) % 2) ? 0xf2c03a : 0xd8a02a) }, [0.25, 0.94, 0.3], 0, [1, 1.3, 1]);
    for (let k = 0; k < 5; k++) drink(M, new THREE.ConeGeometry(0.02, 0.12, 4), 0x5aa84a, [0.25 + Math.cos(k * 1.26) * 0.02, 1.08, 0.3 + Math.sin(k * 1.26) * 0.02], [Math.sin(k * 1.26) * 0.4, 0, -Math.cos(k * 1.26) * 0.4]);
    drink(M, new THREE.CylinderGeometry(0.035, 0.04, 0.16, 8), 0xc8ccd4, [0.55, 0.94, 0.28]);
    drink(M, new THREE.CylinderGeometry(0.02, 0.035, 0.04, 8), 0xa8acb4, [0.55, 1.04, 0.28]);
    // 右边：靠在柱子上的冲浪板 + 两个水果箱
    P(M, new THREE.CapsuleGeometry(0.15, 0.95, 4, 12), { face: (x, y, z) => (Math.abs(x) < 0.03 ? 0xffffff : y > 0.25 ? 0xff8a3a : 0x3fb8d0) }, [-1.1, 0.65, 0.05], [0.05, -0.3, 0.22], [1, 1, 0.22]);
    {
      const R = at(...P.to(-1.1, 0, 0.72).toArray(), SHOP.rot - 0.2, SC);
      R(M, new THREE.BoxGeometry(0.36, 0.22, 0.28), { face: (x, y) => (Math.floor((y + 1) * 18) % 2 ? 0xc49a6b : 0xa67c50) }, [0, 0.11, 0]);
      R(M, new THREE.BoxGeometry(0.32, 0.18, 0.26), { face: (x, y) => (Math.floor((y + 1) * 18) % 2 ? 0xc49a6b : 0xa67c50) }, [0.04, 0.31, -0.02], 0.15);
      for (const [x, z] of [[-0.09, -0.06], [0.09, 0.03]]) R(M, new THREE.SphereGeometry(0.075, 8, 6), 0x7a5232, [x, 0.46, z]);
      for (const [x, z] of [[-0.05, 0.0], [0.11, -0.03]]) {
        R(M, new THREE.SphereGeometry(0.07, 8, 7), { face: (x2, y2, z2) => ((Math.floor(y2 * 40 + Math.atan2(z2, x2) * 3) % 2) ? 0xf2c03a : 0xd8a02a) }, [x, 0.49, z], 0, [1, 1.3, 1]);
        for (let k = 0; k < 4; k++) R(M, new THREE.ConeGeometry(0.018, 0.1, 4), 0x5aa84a, [x + Math.cos(k * 1.6) * 0.02, 0.6, z + Math.sin(k * 1.6) * 0.02], [Math.sin(k * 1.6) * 0.4, 0, -Math.cos(k * 1.6) * 0.4]);
      }
      const w = R.to(0, 0, 0); block(w.x, w.z, 0.26 * SC);
    }
    // 鹦鹉的栖木台：一截矮矮的竹圈树墩（能站上去，deckAt）+ 后面一根 T 形栖木杆 + 挂着的椰子碗
    {
      const pl = P.to(1.45, 0, 0.45);
      perch.x = pl.x; perch.z = pl.z; perch.r = 0.26; perch.y = heightAt(pl.x, pl.z) + 0.15;
      const R = at(pl.x, heightAt(pl.x, pl.z), pl.z, SHOP.rot);
      R(L("ground"), new THREE.CylinderGeometry(0.26, 0.28, 0.15, 14), { face: (x, y, z, nx, ny) => (ny > 0.7 ? 0xe0b884 : (Math.floor((Math.atan2(z, x) + 4) * 4) % 2 ? COL.bamboo : 0xb8a862)) }, [0, 0.075, 0]);
      R(L("groundFine"), new THREE.TorusGeometry(0.19, 0.008, 3, 20), 0xc49a6a, [0, 0.152, 0], [Math.PI / 2, 0, 0]);
      R(M, new THREE.CylinderGeometry(0.03, 0.035, 1.3, 7), COL.woodD, [0.1, 0.65, -0.28]);
      R(M, new THREE.CylinderGeometry(0.022, 0.022, 0.5, 6), COL.wood, [0.1, 1.28, -0.28], [0, 0, Math.PI / 2]);
      R(M, new THREE.SphereGeometry(0.06, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.6), 0x7a5232, [-0.12, 1.2, -0.28], [Math.PI, 0, 0]);
      R(F, new THREE.CylinderGeometry(0.003, 0.003, 0.08, 3), 0x3a2a22, [-0.12, 1.25, -0.28]);
      const w = R.to(0.1, 0, -0.28); block(w.x, w.z, 0.08);
    }
    // 碰撞：柜台 + 后面的小屋（玩家站在柜台前面）
    for (const [x, z, r] of [[-0.5, 0.05, 0.55], [0.5, 0.05, 0.55], [-0.55, -0.4, 0.35], [0.55, -0.4, 0.35], [0, -0.35, 0.4]]) { const w = P.to(x, 0, z); block(w.x, w.z, r * SC); }
    { const w = P.to(-1.1, 0, 0.05); block(w.x, w.z, 0.14); }
    shopSpots.front = P.to(0.0, 0, 1.12);
    shopSpots.parrot = P.to(1.45, 0, 0.45);
    // 小铺旁边一支火把
    { const w = P.to(-1.3, 0, 1.0); torch(w.x, w.z, 0.9); }
  }

  /* ---------------- 观景台（熔岩桥对岸）：一圈碎石 + 原木长凳 + 投币望远镜 + 画着火山的小木牌 */
  const lookSpots = {};
  {
    const y0 = heightAt(LOOK.x, LOOK.z), face = Math.atan2(VO.x - LOOK.x, VO.z - LOOK.z); // 朝着火山
    const P = at(LOOK.x, y0, LOOK.z, face), M = L("small");
    // 长凳（在观景点后面一点，朝火山）
    {
      const w = P.to(0.3, 0, -0.75), R = at(w.x, heightAt(w.x, w.z), w.z, face);
      R(M, new THREE.CylinderGeometry(0.1, 0.11, 0.7, 9), { face: (x, y, z, nx, ny) => (Math.abs(ny) > 0.7 ? 0xe8c890 : 0x8a6244) }, [0, 0.24, 0], [0, 0, Math.PI / 2], [1, 1, 0.75]);
      for (const sx of [-1, 1]) R(M, new THREE.CylinderGeometry(0.06, 0.07, 0.2, 7), 0x7a5a40, [sx * 0.25, 0.1, 0]);
      block(w.x, w.z, 0.3);
    }
    // 投币望远镜
    {
      const w = P.to(-0.45, 0, 0.35), R = at(w.x, heightAt(w.x, w.z), w.z, face);
      R(M, new THREE.CylinderGeometry(0.03, 0.05, 0.7, 8), 0x3fa7a0, [0, 0.35, 0]);
      R(M, new THREE.CylinderGeometry(0.09, 0.1, 0.04, 10), 0x2f8780, [0, 0.02, 0]);
      R(M, new THREE.BoxGeometry(0.16, 0.12, 0.12), 0x3fa7a0, [0, 0.76, 0]);
      for (const sx of [-1, 1]) R(M, new THREE.CylinderGeometry(0.035, 0.04, 0.22, 9), 0x2f8780, [sx * 0.04, 0.8, 0.12], [Math.PI / 2 - 0.25, 0, 0]);
      R(M, new THREE.CylinderGeometry(0.012, 0.012, 0.02, 6), 0xf2c84a, [0.085, 0.76, 0], [0, 0, Math.PI / 2]);
      block(w.x, w.z, 0.12);
    }
    // 小木牌：三角形的火山 + 红色的顶
    {
      const w = P.to(0.55, 0, 0.55), R = at(w.x, heightAt(w.x, w.z), w.z, face + Math.PI);
      R(M, new THREE.BoxGeometry(0.05, 0.6, 0.05), COL.woodD, [0, 0.3, 0]);
      R(M, new THREE.BoxGeometry(0.34, 0.24, 0.035), 0xf3e6c8, [0, 0.6, 0.03]);
      R(M, new THREE.ConeGeometry(0.1, 0.13, 3), 0x6a6280, [0, 0.58, 0.05], 0, [1, 1, 0.15]);
      R(M, new THREE.ConeGeometry(0.035, 0.04, 3), 0xf05a2a, [0, 0.63, 0.06], 0, [1, 1, 0.15], 2.6);
      block(w.x, w.z, 0.1);
    }
    { const w = P.to(-0.6, 0, -0.45); torch(w.x, w.z, 0.85); }
    lookSpots.stand = P.to(0, 0, 0);
    lookSpots.face = face;
  }

  /* ---------------- 拍照框（沙滩左边）：竹框 + 上面一串扶桑花 + 角上一只海星 */
  {
    const y0 = heightAt(PHOTO.x, PHOTO.z), P = at(PHOTO.x, y0, PHOTO.z, 0.12), M = L("small");
    for (const sx of [-1, 1]) { P(M, new THREE.CylinderGeometry(0.04, 0.045, 1.56, 7), COL.bamboo, [sx * 0.5, 0.57, 0]); for (const y of [0.4, 0.85]) P(M, new THREE.CylinderGeometry(0.05, 0.05, 0.02, 7), COL.bambooD, [sx * 0.5, y, 0]); }
    for (const y of [1.25, 0.32]) P(M, new THREE.CylinderGeometry(0.035, 0.035, 1.1, 7), COL.bamboo, [0, y, 0], [0, 0, Math.PI / 2]);
    for (let i = 0; i < 7; i++) { const x = -0.42 + i * 0.14; P(M, new THREE.SphereGeometry(0.045, 7, 5), 0x4c9a45, [x, 1.3, 0.02]); hibiscusParts(P, M, x, 1.32, 0.05, COL.hib[i % 4], 0.9, 1.1, 0); }
    P(M, starGeo(0.09, 0.025), 0xff8a5a, [0.5, 0.95, 0.05], [Math.PI / 2, 0, 0.3]);
    for (const sx of [-1, 1]) { const w = P.to(sx * 0.5, 0, 0); block(w.x, w.z, 0.1); }
  }

  /* ---------------- 各处的火把 */
  for (const [x, z] of [[-0.25, 4.35], [0.95, 4.35], [-1.45, 1.75], [-2.55, -0.55], [1.55, 0.75], [4.4, 1.9], [4.05, -1.05], [-4.85, 0.35]]) torch(x, z, 0.9);

  /* ---------------- 椰子树、龟背竹、蕨、扶桑花、火山石、海滩小东西 */
  // Curved folded ribbons. Keep the lighting normals pointed out of the crown
  // on both sides, even when looking up from the beach.
  const atlas = models?.vo3_fronds;
  const crown = [],
    thicket = [];
  function fan(batch, x, y, z, size, phase, high, rand) {
    const pos = [],
      uv = [],
      col = [],
      normals = [],
      ix = [];
    const n = high ? 6 : 2;
    for (let j = 0; j < (high ? 16 : 11); j++) {
      const a = phase + j * 2.4,
        u = Math.cos(a),
        v = Math.sin(a);
      const tier = j / (high ? 16 : 11),
        len = size * (0.98 + rand() * 0.28 - 0.51 * tier);
      const lift = size * (high ? 0.24 + 0.42 * tier : 0.46 + 0.53 * tier),
        curl = size * (high ? 0.96 - 0.81 * tier : 0.56 - 0.48 * tier);
      const tile = (high ? 0 : 2) + (j % 2),
        bend = rand() * 0.4 - 0.2;
      const color = new THREE.Color(high ? [0xb3e18b, 0xe4f89b, 0xfffaaa][Math.floor(tier * 3)] : [0x87ce86, 0xffef78, 0x75d1b8, 0xc6ee92][Math.floor(phase * 3) % 4]);
      for (let i = 0; i <= n; i++)
        for (let k = -1; k <= 1; k++) {
          const t = i / n,
            w = len * (high ? 0.193 : 0.27),
            off = k * w + bend * len * t * t;
          const b = pos.length / 3;
          pos.push(x + u * len * t - v * off, y + lift * (2 * t - t * t) - curl * t * t - Math.abs(k) * w * 0.55, z + v * len * t + u * off);
          uv.push(((tile % 2) + 0.5 + k * 0.496) / 2, 1 - (Math.floor(tile / 2) + 0.004 + t * 0.992) / 2);
          const light = (0.62 + 0.48 * t) * (k ? 0.9 : 1.1);
          col.push(color.r * light, color.g * light, color.b * light);
          normals.push(...new THREE.Vector3(u * t - v * k * 0.38, 1.16 - 0.68 * t, v * t + u * k * 0.38).normalize().toArray());
          if (i && k > -1) ix.push(b - 4, b - 3, b, b - 4, b, b - 1);
        }
    }
    const g = new THREE.BufferGeometry();
    for (const [key, a] of Object.entries({ position: pos, normal: normals, color: col, uv }))
      g.setAttribute(key, new THREE.Float32BufferAttribute(a, key === "uv" ? 2 : 3));
    g.setIndex(ix);
    batch.push(g);
  }
  function leafyMesh(batch) {
    const mat = toon(0xffffff, { map: atlas, vertexColors: true, side: THREE.DoubleSide, alphaTest: 0.38 });
    mat.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal *= faceDirection;");
    };
    mat.forceSinglePass = true;
    const m = new THREE.Mesh(merge(batch), mat);
    m.raycast = noRay;
    root.add(m);
    return m;
  }
  if (atlas) {
    const groundPlants = [], covePlants = [];
    for (const [x, z, s] of [
      [-4.43, 2.87, 0.51],
      [-5.23, 1.2, 0.79],
      [-4.09, 3.55, 0.29],
      [-1.06, 3.8, 0.31],
      [-1.34, 2.56, 0.4],
      [-3.9, 1.3, 0.68],
      [-4.85, 0.3, 0.72],
      [-2.5, 0.48, 0.44],
      [-1.66, -1.2, 0.68],
      [0.28, -1.43, 0.52],
      [2.57, -1.49, 0.36],
      [5.37, 2.72, 0.79],
      [4.25, 3.38, 0.64],
      [3.18, 4.15, 0.54],
      [2.31, 4.4, 0.44],
      [3.52, 1.7, 0.63],
      [5.73, -1.44, 0.84],
      [5.06, -4.48, 0.72],
      [3.45, -4.95, 0.62],
    ]) {
      for (let i = 0; i < 3; i++) {
        const X = x + 0.35 * Math.sin(i * 2),
          Z = z + 0.29 * Math.cos(i * 2);
        const bed = x < 0 && z > 0 ? covePlants : groundPlants;
        bed.push([X, heightAt(X, Z), Z, s * (1 - i * 0.18)]);
      }
    }
    for (const [beds, seed] of [[gardens, 1911833839], [groundPlants, 954217269], [covePlants, 412], [shoreGardens, 814]]) {
      const rand = mulberry(seed);
      for (const [x, y, z, r] of beds) {
        const phase = rand() * 6;
        fan(thicket, x, y - 0.045, z, r * 1.15, phase, false, rand);
        contact(x, z, r * 1.34);
        if (r > 0.33 && rand() < 0.65) {
          const c = [0xff3450, 0xff7030, 0xffca25, 0xff6280][Math.floor(rand() * 4)];
          for (let j = 0; j < 4; j++) {
            const a = phase + j * 2.4,
              b = r * (0.14 + rand() * 0.55);
            const X = x + Math.cos(a) * b,
              Z = z + Math.sin(a) * b,
              Y = y + r * (0.88 + rand() * 0.28) - 0.23 * b;
            rod(G0, L("small"), [x, y - 0.04, z], [X, Y, Z], 0.012, 0.008, 0x53943d, 4, 0, true);
            const size = Math.min(0.145, r * 0.215);
            if (phase > 4.95) {
              for (let k = 0; k < 4; k++) {
                const angle = a + k * 0.41,
                  reach = size * (2 - k * 0.49);
                const tip = [X + reach * Math.cos(angle), Y + size * (0.55 + k * 0.51), Z + reach * Math.sin(angle)];
                const [mid, rot, len] = stick([X, Y, Z], tip);
                G0(L("small"), new THREE.ConeGeometry(size * 0.39, len, 5), [0xe04120, 0xff6721, 0xffad16, 0xffdb29][k], mid, rot);
              }
            } else {
              const flower = at(X, Y, Z, a, size);
              for (let k = 0; k < 5; k++) {
                const t = k * Math.PI * 0.4;
                flower(
                  L("small"),
                  new THREE.IcosahedronGeometry(0.51, 0),
                  c,
                  [0.57 * Math.sin(t), 0.16 + 0.24 * Math.cos(t), 0.57 * Math.cos(t)],
                  [0, t, 0],
                  [1, 0.56, 1.23],
                );
              }
              flower(L("small"), new THREE.IcosahedronGeometry(0.31, 0), 0xffda43, [0, 0.41, 0.12]);
            }
          }
        }
      }
    }
    leafyMesh(thicket);
  }
  const canopyList = [];
  function palm(x, z, s, seed, lean = 0.28, leanA = 0) {
    const y = heightAt(x, z), P = at(x, y, z, 0, s);
    let top;
    if (models?.vo2_palm && atlas) {
      contact(x, z, 0.28 * s);
      const trunk = models.vo2_palm.clone(), p = trunk.attributes.position;
      const dx = lean * 2.1 * Math.sin(leanA), dz = lean * 2.1 * Math.cos(leanA);
      for (let i = 0; i < p.count; i++) {
        const t = (p.getY(i) / 2.1) ** 2;
        p.setXYZ(i, p.getX(i) + dx * t, p.getY(i), p.getZ(i) + dz * t);
      }
      trunk.computeVertexNormals();
      P(L("big"), trunk, "keep");
      top = [dx, 2.1, dz];
      fan(crown, ...P.to(...top).toArray(), 1.07 * s, seed * 2.39, true, palmRandom);
    } else top = palmParts(P, L("big"), L("canopy"), { h: 2.1, lean, leanA, seed, nf: 7, fl: 1.0 });
    const tw = P.to(top[0], top[1], top[2]);
    canopyList.push({ x: tw.x, z: tw.z, r: 1.15 * s, y0: tw.y - 0.5 * s });
    block(x, z, 0.15 * s);
  }
  for (const [x, z, s, seed, lean, la] of [
    [-5.15, 1.85, 1.27, 1, 0.3, -1.2], [-4.53, 2.85, 1.11, 2, 0.27, -.8], [-5.35, -2.65, 1.47, 3, 0.25, -1.9], [-2.05, -4.75, 1.13, 4, .29, -1.4],
    [5.41, 1.95, 1.35, 6, 0.46, 1.73], [5.45, -1.3, 1.29, 8, 0.28, 1.7],
    [5.05, -4.55, 0.9, 9, 0.3, 2.2], [3.55, -5.05, 1.32, 10, 0.25, 3.0], [-4.55, -4.75, 1.32, 11, 0.34, -2.4],
  ]) palm(x, z, s, seed, lean, la);
  // 龟背竹
  for (const [x, z, s, seed] of [[-5.55, -0.35, 0.9, 1], [-2.55, -2.65, 0.95, 2], [0.95, -1.75, 0.85, 3], [5.6, 0.75, 0.8, 4], [-5.35, 0.55, 0.9, 5], [-1.35, -1.85, 0.8, 7], [4.35, -3.35, 0.75, 8]]) {
    const P = at(x, heightAt(x, z), z, seed, s);
    if (models?.vo2_monstera) {
      contact(x, z, 0.36 * s);
      // 展台下的龟背竹贴地生长
      const below = Math.abs(x - MUS.x) < MUS.w / 2 && Math.abs(z - MUS.z) < MUS.d / 2;
      const sy = below ? clamp01((museumFloor - 0.09 - heightAt(x, z)) / (0.56 * s)) : 1;
      P(L("big"), models.vo2_monstera, "keep", [0, 0, 0], 0, [1, sy, 1]);
    } else monsteraParts(P, L("big"), 1, seed);
    block(x, z, 0.3 * s);
  }
  // 蕨
  for (const [x, z, s, seed] of [[-1.85, 2.85, 0.9, 1], [-3.6, 1.6, 0.85, 2], [-0.75, 3.35, 0.8, 3], [-0.6, -1.6, 0.8, 4], [5.1, 2.85, 0.8, 6], [4.8, -4.05, 0.75, 8], [0.4, -1.55, 0.7, 9], [-3.2, -2.6, 0.8, 10]]) {
    const P = at(x, heightAt(x, z), z, seed * 1.7, s);
    if (models?.vo2_fern) {
      contact(x, z, 0.35 * s);
      P(L("big"), models.vo2_fern, "keep");
    } else fernParts(P, L("big"), 1, seed);
    block(x, z, 0.22 * s);
  }
  // 扶桑花丛
  for (const [x, z, s, seed] of [[-1.25, 2.6, 0.9, 0], [-4.25, 0.25, 0.95, 2], [-0.95, -1.35, 0.85, 1], [5.55, 2.9, 0.8, 2], [-4.85, 2.65, 0.9, 3], [-2.6, 0.4, 0.75, 0], [2.6, 4.15, 0.75, 1]]) {
    const P = at(x, heightAt(x, z), z, seed * 2.1, s);
    if (models?.vo2_hibiscus) {
      contact(x, z, 0.49 * s);
      const bush = P(L("big"), models.vo2_hibiscus, "keep");
      const color = bush.attributes.color, petals = new THREE.Color(COL.hib[seed % 4]);
      for (let i = 0; i < color.count; i++) {
        const r = color.getX(i);
        if (r > color.getY(i) * 2) color.setXYZ(i, r * petals.r, r * petals.g, r * petals.b);
      }
    } else hibiscusBushParts(P, L("big"), 1, seed);
    block(x, z, 0.32 * s);
  }
  // 火山石（沙滩上、草地边、火山脚）
  for (const [x, z, r, i] of [[1.85, 4.65, 0.2, 1], [-0.75, 4.75, 0.16, 2], [4.4, 3.3, 0.22, 3], [-5.35, 1.0, 0.2, 4], [-3.0, -2.95, 0.26, 5], [2.95, -2.95, 0.22, 6], [-1.6, 3.65, 0.15, 7], [3.05, 1.3, 0.14, 8], [-5.65, -1.5, 0.24, 9], [5.85, -0.6, 0.2, 10], [1.4, 4.95, 0.13, 11], [-1.71, 4.39, 0.12, 12], [4.95, 3.8, 0.17, 13], [-1.6, -2.75, 0.24, 14]]) {
    const inset = smooth(2.9, 2.45, T.coneInfo(x, z).r);
    basalt(L("big"), x, heightAt(x, z) + r * (0.2 - 0.54 * inset), z, r, 0.82, i,
      () => G0(L("big"), lavaRock(r, i * 5, 0.72), COL.basaltRock[i % 4], [x, heightAt(x, z) + r * 0.2, z], i));
    block(x, z, r + 0.05);
  }
  // At low tide the dark sand catches bands of pale shell fragments.
  const flecks = mulberry(195);
  for (let i = 0; i < 168; i++) {
    const x = -4.05 + 2.68 * flecks(),
      z = 3.39 + 1.59 * flecks();
    const y = heightAt(x, z);
    if (y < SY + 0.03 || y > SY + 0.39 || cove(x, z) < 0.56) continue;
    const r = 0.012 + 0.046 * flecks() ** 3;
    G0(L("small"), new THREE.IcosahedronGeometry(r, 0), [0x393343, 0x433e4b, 0xb79e86, 0x9f8e86][i % 4], [x, y + 0.003, z], i, [1, 0.48, 0.8]);
  }
  // 黑沙滩上的小东西：海星、贝壳、一根漂流木
  for (const [x, z, c, k] of [[-1.05, 4.55, 0xff8a5a, 0], [2.85, 4.4, 0xff6a8a, 1], [-3.85, 3.63, 0xffb04a, 2], [4.7, 2.9, 0xff8a5a, 3]]) G0(L("small"), starGeo(0.08, 0.025), c, [x, heightAt(x, z) + 0.01, z], k * 1.3);
  for (const [x, z, k] of [[-0.35, 4.6, 0], [1.45, 4.5, 1], [-2.63, 3.56, 2], [3.6, 3.9, 3]]) G0(L("small"), new THREE.SphereGeometry(0.045, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), k % 2 ? 0xffe0e8 : 0xfff4e4, [x, heightAt(x, z), z], k, [1, 0.6, 1.2]);
  {
    const x = -2.12, z = 4.03, R = at(x, heightAt(x, z), z, -0.43);
    R(L("big"), new THREE.CylinderGeometry(0.07, 0.09, 0.76, 8), COL.drift, [0, 0.06, 0], [0, 0, Math.PI / 2]);
    R(L("big"), new THREE.CylinderGeometry(0.03, 0.045, 0.32, 6), COL.drift, [0.25, 0.13, 0.08], [0.4, 0, 0.9]);
    block(x, z, 0.25);
  }

  /* ---------------- 火山本体的碰撞：沿高度 0.42 的等高线一圈圈圆（山脚的缓坡能走，再往上就不行） */
  {
    let rmin = 9;
    const N = 40;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      let r = 1.2;
      for (; r < 4.6; r += 0.04) { const x = VO.x + ca * r, z = VO.z + sa * r; if (T.coneH(x, z) < 0.42 || T.coastSD(x, z) > -0.1) break; }
      rmin = Math.min(rmin, r);
      const rc = r - 0.36;
      block(VO.x + ca * rc, VO.z + sa * rc, 0.42);
    }
    block(VO.x, VO.z, rmin - 0.3);
    for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, r = (rmin - 0.3) * 0.95 + 0.4; block(VO.x + Math.cos(a) * r, VO.z + Math.sin(a) * r, 0.5); }
  }

  /* ---------------- 合并、描边、打标签 */
  const emit = (name, line, tag, mat = voMat) => {
    const list = BK[name];
    if (!list || !list.length) return null;
    const m = new THREE.Mesh(merge(list), mat);
    m.name = "vo-" + name;
    if (line > 0) outlined(m, line);
    if (tag) { m.traverse((o) => { o.userData.what = tag; }); tagged.push(m); }
    root.add(m);
    return m;
  };
  emit("big", 0.024);
  emit("small", 0.012);
  emit("ground", 0.014, "isleground");
  emit("groundFine", 0, "isleground");
  emit("cone", 0.026, "vo:volcano");
  // 火山本体的点击壳（看不见）：从能走的缓坡上沿（高 0.42）到火山口，点山坡 = 点火山（vo:volcano，可选）
  {
    const pts = [];
    for (let i = 0; i <= 12; i++) { const h = lerp(0.42, VO.H + 0.1, i / 12), r = VO.rim + (VO.rb - VO.rim) * (1 - Math.pow(Math.min(1, h / VO.H), 1 / 1.6)); pts.push(new THREE.Vector2(Math.max(0.3, r * 0.98), h)); }
    const hit = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide }));
    hit.position.set(VO.x, 0, VO.z);
    hit.userData.what = "vo:volcano"; hit.name = "vo-volcano-hit";
    root.add(hit);
  }
  for (const [name, tag, line] of [["spring", "vo:spring", 0.016], ["grill", "vo:grill", 0.016], ["dig", "vo:dig", 0.014], ["museum", "vo:museum", 0.016], ["shop", "vo:shop", 0.018]]) {
    emit(name, line, tag);
    emit(name + "Fine", 0, tag);
  }
  // 椰子树冠单独一个网格（角色走到树底下时变半透明）
  const canopyMesh = crown.length ? leafyMesh(crown) : emit("canopy", 0.016, null, glowToon(toon, U));
  const canopyLine = canopyMesh.children[0] ? canopyMesh.children[0].material : {}; // 柔和画风（不描边）下没有外壳子网格，以前这里直接报错、整座岛进不去
  let fadeK = 1;

  /* ---------------- 恐龙骨架：setSkeleton 时重建一个合并网格（+ 展台前沿的奖杯化石） */
  let skelMesh = null, skelKey = "";
  function setSkeleton({ species = "trex", have = [], finished = 0 } = {}) {
    const hv = (have === "all" ? BONE_PARTS : (have || []).filter((p) => BONE_PARTS.includes(p))).slice().sort();
    const fin = Math.max(0, Math.min(5, finished | 0));
    const sp = SKEL[species] ? species : "trex";
    const key = sp + "|" + hv.join(",") + "|" + fin;
    if (key === skelKey) return;
    skelKey = key;
    if (skelMesh) { skelGroup.remove(skelMesh); skelMesh.geometry.dispose(); skelMesh.traverse((o) => { if (o !== skelMesh && o.geometry) o.geometry.dispose(); }); skelMesh = null; }
    const list = [];
    const P = at(0, 0, 0);
    skeletonParts(P, list, sp, hv);
    // 奖杯化石：展台前沿（台子木板上）一排小菊石
    for (let i = 0; i < fin; i++) ammoniteParts(P, list, -0.64 + i * 0.32, 0, 0.215, 0.9, 0);
    if (!list.length) return;
    skelMesh = new THREE.Mesh(merge(list), voMat);
    outlined(skelMesh, 0.009);
    skelMesh.traverse((o) => { o.userData.what = "vo:museum"; });
    skelGroup.add(skelMesh);
  }
  tagged.push(skelGroup);

  /* ---------------- 火把火苗（InstancedMesh，每帧轻轻跳） */
  const flameIM = new THREE.InstancedMesh(flameGeo(), new THREE.MeshBasicMaterial({ vertexColors: true }), flames.length);
  flameIM.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  flameIM.raycast = noRay;
  flameIM.frustumCulled = false;
  flameIM.name = "vo-flames";
  root.add(flameIM);
  updaters.push((t) => {
    flames.forEach((f, i) => {
      const k = REDUCED ? 1 : 1 + 0.12 * Math.sin(t * 11 + f.ph) * Math.sin(t * 7.3 + f.ph * 2);
      _q.setFromEuler(_e.set(0.08 * Math.sin(t * 5 + f.ph), t * 0.5 + f.ph, 0.08 * Math.cos(t * 6 + f.ph)));
      flameIM.setMatrixAt(i, _m4.compose(_p.set(f.x, f.y, f.z), _q, _s.set(f.s * 1.2 * (1.05 - (k - 1) * 0.5), f.s * 1.2 * k * 1.1, f.s * 1.2 * (1.05 - (k - 1) * 0.5))));
    });
    flameIM.instanceMatrix.needsUpdate = true;
  });

  /* ---------------- 火山烟：一团团卡通烟球从火山口慢慢升起、往右飘；底下被火山口照成橘红色（夜里更明显） */
  const NPL = 14, NBIG = 10;
  const puffGeo = (() => {
    const g = new THREE.IcosahedronGeometry(1, 1);
    g.deleteAttribute("uv"); g.deleteAttribute("normal");
    const m = mergeVertices(g), p = m.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.16 * vnoise(v.x * 2.2 + 3, v.z * 2.2 + v.y * 1.8); p.setXYZ(i, v.x * k, v.y * k * 0.85, v.z * k); }
    m.computeVertexNormals();
    return m;
  })();
  const smokeMat = toon(0xffffff, {});
  smokeMat.onBeforeCompile = (sh) => {
    sh.uniforms.uEmber = U.ember;
    sh.vertexShader = "varying float vEm;\n" + sh.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
      vec4 ipos = instanceMatrix * vec4(position, 1.0);
      vEm = (1.0 - smoothstep(${(VO.H + 0.1).toFixed(2)}, ${(VO.H + 2.6).toFixed(2)}, ipos.y)) * clamp(0.65 - normal.y, 0.0, 1.0);`);
    sh.fragmentShader = "uniform float uEmber;\nvarying float vEm;\n" + sh.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;", "vec3 totalEmissiveRadiance = emissive + vec3(1.0, 0.4, 0.12) * uEmber * vEm;");
  };
  smokeMat.customProgramCacheKey = () => "vo-smoke";
  const smoke = new THREE.InstancedMesh(puffGeo, smokeMat, NPL + NBIG);
  smoke.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  smoke.frustumCulled = false;
  smoke.raycast = noRay;
  smoke.name = "vo-smoke";
  for (let i = 0; i < NPL + NBIG; i++) smoke.setColorAt(i, _c.setHex(i < NPL ? [0xf3eff6, 0xe6e0ec, 0xd9d2e2][i % 3] : [0xb8b0c4, 0xa69eb4, 0xc8c0d2][i % 3]));
  outlineInstanced(smoke, outlined, 0.035);
  root.add(smoke);
  let eruptT0 = -99, eruptPending = false;
  const crater = new THREE.Vector3(VO.x, VO.H - 0.1, VO.z);
  function stepSmoke(t) {
    for (let i = 0; i < NPL; i++) {
      const k = (t * 0.055 + i / NPL) % 1, ph = i * 2.39;
      const x = crater.x + Math.sin(ph) * 0.18 + k * 1.3 + k * k * 1.4, y = crater.y - 0.15 + k * 4.4, z = crater.z + Math.cos(ph) * 0.15 + k * 0.4;
      const s = (0.18 + k * 0.55) * smooth(0, 0.08, k) * (1 - smooth(0.78, 1, k)) * (0.85 + 0.15 * Math.sin(ph * 3));
      smoke.setMatrixAt(i, _m4.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(ph, t * 0.1 + ph, 0)), _s.setScalar(s)));
    }
    const ek = t - eruptT0;
    for (let i = 0; i < NBIG; i++) {
      const d = 0.55 + i * 0.14, k = (ek - d) / 4.0, ph = i * 1.7;
      if (k < 0 || k > 1) { smoke.setMatrixAt(NPL + i, _m4.compose(_p.set(0, -50, 0), _q.identity(), _s.setScalar(0.001))); continue; }
      const up = 1 - (1 - k) * (1 - k);
      const x = crater.x + Math.cos(ph) * (0.2 + up * 0.9) + up * 0.6, y = crater.y + 0.5 + up * 3.8 + Math.sin(ph) * 0.3, z = crater.z + Math.sin(ph) * (0.2 + up * 0.7);
      const s = (0.3 + up * 0.9) * smooth(0, 0.06, k) * (1 - smooth(0.75, 1, k));
      smoke.setMatrixAt(NPL + i, _m4.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(ph, ph * 2, 0)), _s.setScalar(s)));
    }
    smoke.instanceMatrix.needsUpdate = true;
  }
  updaters.push((t) => stepSmoke(t));

  /* ---------------- 泡在温泉里的柚子（done 时出现，跟着水轻轻浮） */
  updaters.push((t) => {
    if (!yuzuIM.visible) return;
    yuzuIM.userData.spots.forEach((p, i) => {
      const ox = Math.sin(t * 0.3 + i * 1.7) * 0.06, oz = Math.cos(t * 0.27 + i * 2.3) * 0.05;
      yuzuIM.setMatrixAt(i, _m4.compose(_p.set(p.x + ox, -0.1 + 0.012 + Math.sin(t * 1.6 + i) * 0.01, p.z + oz), _q.setFromEuler(_e.set(0.1 * Math.sin(t + i), i + t * 0.1, 0)), ONE));
    });
    yuzuIM.instanceMatrix.needsUpdate = true;
  });

  /* ---------------- 光晕：夜灯（夜里亮）+ 熔岩（一直亮，夜里更亮） */
  const glowTex = (glowSprite && glowSprite(0xffffff, 1).material.map) || makeGlowTex();
  const haloPts = makePoints(halos, glowTex, 1);
  haloPts.name = "vo-halos";
  root.add(haloPts);
  const hotPts = makePoints(hots, glowTex, 0.6);
  hotPts.name = "vo-hotglow";
  root.add(hotPts);

  /* ---------------- 蒸汽（温泉三档 + 熔岩入海口 + 喷气孔 + 竹管水花）：一个 Points，着色器里自己飘 */
  const steamU = { uMap: { value: puffTexOnce() }, uT: { value: 0 }, uGrp: { value: new THREE.Vector4(1, 0, 0, 1) }, uScale: { value: 500 }, uWind: { value: new THREE.Vector2(0.25, 0.05) }, uCol: { value: new THREE.Color(0xffffff) }, uAlpha: { value: 0.6 } };
  {
    // Three ribbons rise between the original puffs, sharing the points draw.
    if (finish) for (const [x,z] of [[-4.45,-1.36],[-3.94,-1.7],[-3.19,-1.43]])
      steam.push({ x, y: .32, z, n: 1, grp: 0, h: 0, spread: 0, size: .98, spd: 0 });
    const P0 = [], ph = [], spd = [], hh = [], sz = [], grp = [], spr = [];
    const sr = mulberry(4242);
    for (const e of steam) for (let i = 0; i < e.n; i++) {
      P0.push(e.x + (sr() - 0.5) * 0.12, e.y, e.z + (sr() - 0.5) * 0.12);
      ph.push(sr()); spd.push(e.spd * (0.85 + sr() * 0.3)); hh.push(e.h * (0.8 + sr() * 0.4)); sz.push(e.size * (0.8 + sr() * 0.4)); grp.push(e.grp); spr.push(e.spread);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P0, 3));
    for (const [k, a] of [["aPh", ph], ["aSpd", spd], ["aH", hh], ["aSize", sz], ["aGrp", grp], ["aSpread", spr]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, 1));
    const mat = new THREE.ShaderMaterial({ uniforms: steamU, vertexShader: STEAM_VS, fragmentShader: STEAM_FS, transparent: true, depthWrite: false });
    const pts = new THREE.Points(g, mat);
    pts.frustumCulled = false; pts.raycast = noRay; pts.renderOrder = 7; pts.name = "vo-steam";
    scaleHook(pts, steamU);
    root.add(pts);
  }

  /* ---------------- 一次性粒子：加亮（火星、闪光）/ 普通（土、烟） */
  const fxAdd = makeFx(150, glowTex, true), fxNorm = makeFx(130, puffTexOnce(), false);
  fxAdd.pts.name = "vo-fx-add"; fxNorm.pts.name = "vo-fx";
  root.add(fxAdd.pts, fxNorm.pts);
  let curT = 0;
  function digFx() {
    const c = digSpots.pit, b = digSpots.bone;
    for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, sp = 0.45 + (i % 4) * 0.18; fxNorm.spawn({ x: c.x + Math.cos(a) * 0.15, y: c.y + 0.05, z: c.z + Math.sin(a) * 0.12, vx: Math.cos(a) * sp, vy: 1.0 + (i % 3) * 0.35, vz: Math.sin(a) * sp * 0.7, g: 1.6, drag: 1.8, life: 1.2 + (i % 3) * 0.2, s0: 0.16, s1: 0.42, c: [0xc8a070, 0xb88a58, 0xd8b484][i % 3], a: 0.85, delay: (i % 4) * 0.03 }); }
    for (let i = 0; i < 12; i++) { const a = i * 2.4; fxAdd.spawn({ x: b.x + Math.cos(a) * 0.12, y: b.y + 0.05, z: b.z + Math.sin(a) * 0.12, vx: Math.cos(a) * 0.15, vy: 0.5 + (i % 4) * 0.12, vz: Math.sin(a) * 0.15, drag: 1.2, life: 1.2, s0: 0.22, s1: 0.06, c: i % 3 ? 0xfff2a0 : 0xffffff, a: 1, tw: 1, delay: 0.15 + i * 0.05 }); }
  }
  function grillFx() {
    const c = grillSpots.slab;
    for (let i = 0; i < 26; i++) {
      const a = i * 2.39, o = { x: c.x + Math.cos(a) * 0.3, y: c.y, z: c.z + Math.sin(a) * 0.2, vx: Math.cos(a) * 0.35, vy: 1.5 + (i % 5) * 0.32, vz: Math.sin(a) * 0.28, g: 2.6, drag: 0.6, life: 0.8 + (i % 4) * 0.15, delay: (i % 6) * 0.05 };
      fxNorm.spawn({ ...o, s0: 0.07, s1: 0.035, c: i % 3 ? 0xffa030 : 0xffe070, a: 1 });
      fxAdd.spawn({ ...o, s0: 0.24, s1: 0.1, c: 0xff8a30, a: 0.8 });
    }
    for (let i = 0; i < 10; i++) fxNorm.spawn({ x: c.x + (i % 3 - 1) * 0.25, y: c.y + 0.05, z: c.z + ((i * 7) % 3 - 1) * 0.12, vx: 0.1, vy: 0.6 + (i % 3) * 0.12, vz: 0, drag: 0.3, life: 2.2, s0: 0.25, s1: 0.75, c: 0xb8aebe, a: 0.8, delay: i * 0.09 });
  }
  function erupt() { eruptPending = true; }
  function stepErupt(t) {
    if (eruptPending) {
      eruptPending = false; eruptT0 = t;
      // 火星：实心的橘黄小点（白天天空上也看得见）+ 同一颗的加亮光晕（夜里很亮）
      for (let i = 0; i < 70; i++) {
        const a = i * 2.39996, sp = 1.1 + ((i * 37) % 10) / 10 * 1.6, up = 2.6 + ((i * 53) % 10) / 10 * 2.0;
        const o = { x: crater.x + Math.cos(a) * 0.25, y: crater.y + 0.1, z: crater.z + Math.sin(a) * 0.25, vx: Math.cos(a) * sp, vy: up, vz: Math.sin(a) * sp, g: 5.0, drag: 0.15, life: 1.5 + ((i * 17) % 10) / 10 * 0.9, delay: (i / 70) * 2.6 };
        fxNorm.spawn({ ...o, s0: 0.17, s1: 0.09, c: [0xffa030, 0xff6a1a, 0xffd050][i % 3], a: 1 });
        fxAdd.spawn({ ...o, s0: 0.55, s1: 0.25, c: [0xff9a30, 0xff5a10, 0xffd060][i % 3], a: 0.7 });
      }
    }
    const ek = t - eruptT0;
    U.lava.uBoost.value = ek >= 0 && ek < 4.5 ? smooth(0, 0.4, ek) * (1 - smooth(3.2, 4.5, ek)) * (0.8 + 0.2 * Math.sin(ek * 20)) : 0;
  }
  updaters.push((t, dt) => { stepErupt(t); fxAdd.step(dt, t); fxNorm.step(dt, t); });

  /* ---------------- 每帧：发光、熔岩、水、蒸汽 */
  let nightK = 0;
  let springN = 0, springDone = false;
  updaters.push((t) => {
    const flick = 0.9 + 0.06 * Math.sin(t * 7.3) * Math.sin(t * 3.1) + 0.04 * Math.sin(t * 17.0);
    const boost = U.lava.uBoost.value;
    U.glow.value = nightK * 0.95 * flick;
    U.hot.value = (0.62 + 0.55 * nightK + 0.5 * boost) * (0.95 + 0.05 * flick);
    U.ember.value = 0.12 + 0.55 * nightK + 0.8 * boost;
    U.lava.uT.value = REDUCED ? t * 0.3 : t;
    U.water.uT.value = t;
    steamU.uT.value = t;
    const hu = haloPts.userData.U;
    hu.uK.value = nightK * 1.25; hu.uT.value = t; haloPts.visible = nightK > 0.01;
    const ho = hotPts.userData.U;
    ho.uK.value = 0.42 + 0.85 * nightK + 0.8 * boost; ho.uT.value = t;
  });
  nightFns.push((k) => {
    U.lava.uNight.value = k; U.water.uNight.value = k;
    steamU.uCol.value.setHex(0xffffff).lerp(_c.setHex(0x9aa6d8), k * 0.7);
    steamU.uAlpha.value = 0.6 - 0.15 * k;
  });

  /* ---------------- 交互点 / 站位 */
  const grounded = (v) => V3(v.x, v.z);
  const spots = {
    pierTip: V3(PIER.x, PIER.z1 - 0.4, deckY),
    pierMid: V3(PIER.x, Math.min(PIER.z1 - 1.4, Math.max(PIER.z0 + 1.0, 5.85)), deckY),
    dig: grounded(digSpots.front),
    museum: grounded(musSpots.front),
    grill: grounded(grillSpots.front),
    spring: grounded(springSpots.edge),
    shop: grounded(shopSpots.front),
    natives: { parrot: V3(shopSpots.parrot.x, shopSpots.parrot.z, perch.y), capybara: grounded(springSpots.capy), trike: grounded(digSpots.trike) },
    residents: [V3(-1.85, 2.05), V3(4.15, 2.75), V3(-4.55, 1.2)],
    crater: grounded(lookSpots.stand),
    photo: V3(PHOTO.x + 0.06, PHOTO.z + 0.6),
  };
  // 岛民朝哪（rotation.y；0 = 朝 +z 镜头）：鹦鹉看着柜台前的客人，卡皮巴拉侧着身子对着温泉，三角龙站在坑边朝前
  const nativeRot = { parrot: SHOP.rot + 0.65, capybara: SPRING.rot - 1.0, trike: DIG.rot + 0.45 };

  /* ---------------- 接口 */
  function deckAt(x, z) {
    if (Math.abs(x - PIER.x) < PIER.half && z > PIER.z0 && z < PIER.z1) return deckY;
    const dx = x - BR.x, dz = z - BR.z, u = dx * BR.c - dz * BR.s, v = dx * BR.s + dz * BR.c;
    if (Math.abs(v) < BR.halfW && Math.abs(u) < BR.half) return archY(u);
    if ((x - perch.x) ** 2 + (z - perch.z) ** 2 < perch.r * perch.r) return perch.y;
    return null;
  }
  function setNight(k) { nightK = clamp01(k); for (const f of nightFns) f(nightK); }
  function update(t, dt = 1 / 60, focus) {
    curT = t;
    for (const f of updaters) f(t, dt, focus);
    let under = false;
    if (focus) for (const p of Array.isArray(focus) ? focus : [focus]) if (p && canopyList.some((c) => (p.x - c.x) ** 2 + (p.z - c.z) ** 2 < c.r * c.r)) under = true;
    fadeK += ((under ? 0.3 : 1) - fadeK) * Math.min(1, dt * 6);
    // Keep alpha testing independent of the crown opacity.
    if (crown.length) canopyMesh.material.alphaTest = .38 * fadeK;
    canopyMesh.material.opacity = canopyLine.opacity = fadeK;
    canopyMesh.material.transparent = canopyLine.transparent = fadeK < 0.99;
    canopyMesh.material.depthWrite = canopyLine.depthWrite = fadeK > 0.95;
  }
  // 温泉：n = 0 / 1 / 2 个人在泡，蒸汽一档比一档浓；done = 泡完了，石头上放两条小毛巾、水里漂着柚子
  function setSpring({ n = 0, done = false } = {}) {
    springN = Math.max(0, Math.min(2, n | 0)); springDone = !!done;
    steamU.uGrp.value.set(1, springN >= 1 || springDone ? 1 : 0, springN >= 2 || springDone ? 1 : 0, 1);
    springExtra.visible = springDone;
    yuzuIM.visible = springDone;
  }
  setSkeleton({ species: "trex", have: [], finished: 0 });
  setSpring({ n: 0 });
  setNight(0);
  update(0, 0);
  function stats() {
    let tris = 0, meshes = 0;
    const per = [];
    root.traverse((o) => {
      if ((!o.isMesh && !o.isPoints) || (o.material && o.material.visible === false)) return; // 看不见的点击板不算
      meshes++;
      const g = o.geometry, n = g.index ? g.index.count / 3 : g.attributes.position.count / 3;
      const k = o.isInstancedMesh ? n * o.count : o.isPoints ? 0 : n;
      tris += k;
      per.push([(o.name || (o.parent && o.parent.name + ">") || o.type), Math.round(k)]);
    });
    per.sort((a, b) => b[1] - a[1]);
    return { meshes, tris: Math.round(tris), blockers: blockers.length, halos: halos.length, hots: hots.length, torches: flames.length, steam: steam.reduce((a, e) => a + e.n, 0), top: per.slice(0, 14) };
  }

  const detail = finish?.({ scene, root, toon, T, U, voMat, deckAt, groundParts: BK.ground, contacts, pavers, flames, blockers, canopyList,
    VO, PIER, flowWidth, cove, vnoise, mulberry, smooth, reduced: REDUCED });
  if (detail) updaters.push(detail.update);
  return {
    ...detail,
    root, heightAt, waterAt, deckAt, blockers, spots, nativeRot,
    update, setNight, setSpring, setSkeleton, digFx, grillFx, erupt,
    canopy: canopyList.map(({ x, z, r }) => ({ x, z, r })),
    pier: { x: PIER.x, z0: PIER.z0, z1: PIER.z1, half: PIER.half, deckY },
    bridge: { x: BR.x, z: BR.z, rot: BR.rot, half: BR.half, halfW: BR.halfW, arch: BR.arch, y0: BR.y0 },
    tagged, stats,
  };
}

/* ================================================================ 主岛上能摆的提基小装饰 */
// 每件原点在地面中心，宽 ≤ 0.9、高 ≤ 1.3，≤ 6 次绘制（一个顶点色网格 + 描边 + 可能一个光晕 / 火苗）
export function buildTikiDecor(id, { toon, outlined }) {
  const root = new THREE.Group();
  root.name = "tiki-" + id;
  const list = [];
  const P = at(0, 0, 0);
  const U = { glow: { value: 0 }, hot: { value: 0.6 } };
  const mat = glowToon(toon, U);
  const glowAt = [];
  const finish = (line = 0.02) => { const m = new THREE.Mesh(merge(list), mat); outlined(m, line); root.add(m); return m; };
  // 夜灯：一个光晕小精灵（userData.night，decor3d 夜里把 intensity 设成 1.6）；anim 读它点亮光晕和灯
  const nightLight = (x, y, z, color = 0xffb060, size = 0.9) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexOnce(), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    s.position.set(x, y, z); s.scale.setScalar(size); s.raycast = noRay; s.intensity = 0; s.userData.night = true;
    root.add(s); glowAt.push(s);
  };
  let flame = null;
  const lampAnim = (t) => {
    const on = glowAt.length && glowAt[0].intensity > 0.05 ? 1 : 0;
    U.glow.value += (on * (0.85 + 0.1 * Math.sin(t * 6.1) * Math.sin(t * 2.3)) - U.glow.value) * 0.15;
    U.hot.value = 0.6 + U.glow.value * 0.6;
    for (const s of glowAt) s.material.opacity = U.glow.value * 0.85;
    if (flame) { const k = 1 + 0.12 * Math.sin(t * 11) * Math.sin(t * 7.3); flame.scale.set(1.05 - (k - 1) * 0.5, k * 1.1, 1.05 - (k - 1) * 0.5); flame.rotation.y = t * 0.6; }
  };

  if (id === "tiki_torch") {
    const fy = torchParts(P, list, 0.86);
    finish(0.016);
    flame = new THREE.Mesh(flameGeo(), new THREE.MeshBasicMaterial({ vertexColors: true }));
    flame.position.y = fy; flame.raycast = noRay;
    root.add(flame);
    nightLight(0, fy + 0.12, 0, 0xffa040, 1.0);
    root.userData.anim = lampAnim;
  } else if (id === "tiki_mask") {
    // 提基图腾：三张叠起来的脸（青、橙、红）+ 顶上一圈羽毛 + 石头底座
    P(list, lavaRock(0.22, 3, 0.45), COL.basaltRock[0], [0, 0.03, 0]);
    P(list, new THREE.CylinderGeometry(0.16, 0.18, 0.08, 8), 0x7a5236, [0, 0.1, 0]);
    P(list, new THREE.BoxGeometry(0.3, 0.95, 0.24), 0x8a6244, [0, 0.6, -0.02]);
    tikiFace(P, list, 0, 0.32, 0.08, 0.3, 0.3, 0xd8503f);
    tikiFace(P, list, 0, 0.64, 0.08, 0.3, 0.3, 0xe8873a);
    tikiFace(P, list, 0, 0.96, 0.08, 0.3, 0.28, 0x3fa7a0);
    for (let k = 0; k < 5; k++) { const a = -0.8 + k * 0.4; P(list, new THREE.ConeGeometry(0.04, 0.2, 5), [0x5aa84a, 0xf2c84a, 0xe8473a, 0xf2c84a, 0x5aa84a][k], [Math.sin(a) * 0.1, 1.17, -0.02], [0, 0, -a * 0.8], [1, 1, 0.4]); }
    finish(0.02);
  } else if (id === "palm_mini") {
    const crown = [];
    P(list, new THREE.CylinderGeometry(0.2, 0.17, 0.16, 12), 0xc8704a, [0, 0.08, 0]);
    P(list, new THREE.CylinderGeometry(0.17, 0.17, 0.02, 12), 0x6a5040, [0, 0.16, 0]);
    const Q = at(0, 0.14, 0, 0, 0.55);
    palmParts(Q, list, crown, { h: 1.9, lean: 0.22, leanA: 0.6, seed: 2, nf: 7, fl: 0.82 });
    list.push(...crown);
    finish(0.016);
  } else if (id === "lava_lamp") {
    // 熔岩石灯：几块黑火山石垒起来，中间一颗发光的熔岩芯（白天也微微发红，夜里亮）
    P(list, lavaRock(0.26, 5, 0.55), COL.basaltRock[1], [0, 0.08, 0]);
    P(list, lavaRock(0.2, 7, 0.7), COL.basaltRock[2], [0.02, 0.3, 0.01], 0.6);
    const crk = (x, y, z) => Math.abs(vnoise(x * 34 + 2, y * 30 + z * 17)) < 0.17 || Math.abs(vnoise(z * 29 - 5, y * 26 + x * 13)) < 0.12;
    P(list, new THREE.IcosahedronGeometry(0.15, 2), { face: (x, y, z) => (crk(x, y, z) ? 0xffa030 : (y > 0.03 ? 0x463c4e : 0x3a3040)), glow: (x, y, z) => (crk(x, y, z) ? 3.0 : 0) }, [0, 0.55, 0]);
    P(list, lavaRock(0.16, 9, 0.6), COL.basaltRock[0], [-0.03, 0.74, 0], 1.2);
    for (let k = 0; k < 3; k++) { const a = k * 2.1; P(list, lavaRock(0.09, k + 13, 0.7), COL.basaltRock[(k + 2) % 4], [Math.cos(a) * 0.3, 0.03, Math.sin(a) * 0.3], a); }
    finish(0.02);
    nightLight(0, 0.55, 0.05, 0xff7a30, 1.1);
    root.userData.anim = lampAnim;
  } else if (id === "palm_hammock") {
    // 椰树吊床：左边一棵往右歪的小椰子树（树冠正好罩在吊床上），右边一根提基木桩，中间挂一张红白条纹的吊床
    const crown = [];
    const Q = at(-0.32, 0, 0, 0, 0.5);
    palmParts(Q, list, crown, { h: 2.25, lean: 0.3, leanA: Math.PI / 2, seed: 4, nf: 7, fl: 0.56 });
    list.push(...crown);
    P(list, lavaRock(0.1, 3, 0.5), COL.basaltRock[1], [-0.32, 0.02, 0.05]);
    P(list, new THREE.CylinderGeometry(0.045, 0.055, 0.82, 7), 0x8a6244, [0.33, 0.41, 0]);
    tikiFace(P, list, 0.33, 0.66, 0.045, 0.1, 0.13, 0xe8873a);
    P(list, new THREE.SphereGeometry(0.05, 7, 5), 0x7a5232, [0.33, 0.85, 0]);
    const sag = (x) => 0.6 - 0.28 * (1 - (x / 0.27) ** 2);
    const N = 10, W = 0.12;
    for (let i = 0; i < N; i++) {
      const x0 = -0.24 + (i / N) * 0.48, x1 = -0.24 + ((i + 1) / N) * 0.48, xm = (x0 + x1) / 2, ang = Math.atan2(sag(x1) - sag(x0), x1 - x0);
      P(list, new THREE.BoxGeometry(0.052, 0.02, W * 2, 1, 1, 4), { face: (x, y, z) => (Math.floor((z + 1) * 22) % 2 ? 0xff6a5a : 0xfff4d8) }, [xm, sag(xm), 0], [0, 0, ang]);
    }
    for (const sz of [-1, 1]) { rod(P, list, [-0.24, sag(-0.24), sz * W], [-0.3, 0.66, 0], 0.006, 0.006, COL.rope, 4); rod(P, list, [0.24, sag(0.24), sz * W], [0.31, 0.7, 0], 0.006, 0.006, COL.rope, 4); }
    P(list, new THREE.BoxGeometry(0.13, 0.04, 0.09), 0x5ab4ff, [-0.11, sag(-0.11) + 0.03, 0], [0, 0, -0.35]); // 小枕头
    finish(0.014);
  } else {
    throw new Error("unknown tiki decor: " + id);
  }
  return { root };
}
export const TIKI_DECOR_IDS = ["tiki_torch", "tiki_mask", "palm_mini", "lava_lamp", "palm_hammock"];
