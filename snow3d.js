// 雪岛 2.0（v25）：手工设计的北欧小雪村 —— 后山顶上的雪橇道起点 + 看极光的长椅、山前能走上去的冰湖（冰洞钓鱼）、
// 左边的热可可小木屋 + 篝火、右边的雪松林 + 冰屋 + 堆雪人的空地、码头边的冬日小铺。小屋使用烘焙贴图，雪松使用枝叶图集。
//
// 省绘制次数的办法和樱花岛（sakura3d.js）一样：不动的东西都"烤"成顶点色、按（描边粗细 × 能不能点）合并成十几个大网格；
// 会动的（篝火火苗、烟、雪兔、雪橇、雪花、火星）用 InstancedMesh / Points。
// 夜里亮的部分（窗户、冰灯、彩灯）顶点上带一个 glow 属性，共用一个材质，setNight 只改一个 uniform；
// 极光是一个加色混合的着色器网格（几条会飘的光帘），冰面的着色器夜里也会映出极光。
//
//   buildSnowIsle({ toon, outlined, glowSprite, textSprite, SEA_Y }) → {
//     root, heightAt, waterAt, deckAt, blockers, spots, nativeRot, update(t, dt, focus?), setNight, setSnowman, auroraBoost,
//     sledRun, roast, burstSnow, canopy, pier, tagged, stats() }
//   buildWinterDecor(id, { toon, outlined }) → { root }：主岛上能买来摆的冬日小装饰（小雪人、冰灯、小雪橇、彩灯冷杉、小冰屋）
import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

const REDUCED = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ================================================================ 小工具（和 sakura3d.js 同一套） */
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color(), _v2 = new THREE.Vector2();
const ONE = new THREE.Vector3(1, 1, 1);
const noRay = () => {};
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, k) => a + (b - a) * k;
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

// 一个零件：变换 + 烤进顶点色 + glow（夜里自己发光 = 1；只留 position / normal / color / glow，方便合并）
// color：hex；(x, y, z, ny) => hex（零件自己坐标系里的位置 / 法线 y）；{ face: (x, y, z, nx, ny, nz) => hex }（按三角形上色，色块分明）
// r：[rx, ry, rz] 或一个数（绕 y 转）；s：数或 [sx, sy, sz]
function part(geo, color, p = [0, 0, 0], r = 0, s = 1, glow = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (g.attributes.paintUV) g.userData.board = g.attributes.paintUV;
  const keep = color === "keep" && g.attributes.color;
  const ao = g.attributes.ao; // v60 Blender 石头形状：烘焙的 AO，乘到代码的颜色上
  for (const k of Object.keys(g.attributes)) if (k !== "position" && k !== "normal" && !(keep && k === "color")) g.deleteAttribute(k);
  if (!g.attributes.normal) g.computeVertexNormals();
  const pos = g.attributes.position, nrm = g.attributes.normal, n = pos.count, col = keep ? g.attributes.color.array : new Float32Array(n * 3);
  if (keep) { /* 原样保留 */ } else if (color && typeof color === "object" && color.face) {
    for (let i = 0; i + 2 < n; i += 3) {
      const x = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3, y = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3, z = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
      _c.setHex(color.face(x, y, z, nrm.getX(i), nrm.getY(i), nrm.getZ(i)));
      for (let k = 0; k < 3; k++) { col[(i + k) * 3] = _c.r; col[(i + k) * 3 + 1] = _c.g; col[(i + k) * 3 + 2] = _c.b; }
    }
  } else {
    for (let i = 0; i < n; i++) {
      _c.setHex(typeof color === "function" ? color(pos.getX(i), pos.getY(i), pos.getZ(i), nrm.getY(i)) : color);
      col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b;
    }
  }
  if (ao && !keep) for (let i = 0; i < n; i++) { const k = ao.getX(i); col[i * 3] *= k; col[i * 3 + 1] *= k; col[i * 3 + 2] *= k; }
  if (!keep) g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.setAttribute("glow", new THREE.BufferAttribute(new Float32Array(n).fill(glow), 1));
  const rr = typeof r === "number" ? [0, r, 0] : r;
  if (typeof s === "number") _s.set(s, s, s); else _s.set(s[0], s[1], s[2]);
  g.applyMatrix4(_m4.compose(_p.set(p[0], p[1], p[2]), _q.setFromEuler(_e.set(rr[0], rr[1], rr[2])), _s));
  return g;
}
const merge = (list) => mergeGeometries(list, false);
// 一组零件的局部坐标：at(x, y, z, 转角, 缩放) → P(列表, geo, color, p, r, s, glow)；P.to(lx, ly, lz) 局部 → 世界
function at(x, y, z, ry = 0, sc = 1) {
  const M = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(sc, sc, sc));
  const P = (list, geo, color, p, r, s, glow) => { const g = part(geo, color, p, r, s, glow); g.applyMatrix4(M); list.push(g); return g; };
  P.M = M;
  P.to = (lx, ly, lz) => new THREE.Vector3(lx, ly, lz).applyMatrix4(M);
  return P;
}
// 翻面（法线朝里）：冰洞的内壁这种从里面看的东西
function insideOut(g) {
  const p = g.attributes.position.array, n = g.attributes.normal.array, c = g.attributes.color.array;
  for (let i = 0; i + 2 < g.attributes.position.count; i += 3) for (const arr of [p, n, c]) for (let k = 0; k < 3; k++) { const a = (i + 1) * 3 + k, b = (i + 2) * 3 + k, t = arr[a]; arr[a] = arr[b]; arr[b] = t; }
  for (let i = 0; i < n.length; i++) n[i] = -n[i];
  return g;
}

// 顶点色卡通材质 + 夜里发光：发光量 = 顶点色 × uGlow × glow 属性（暖黄的窗户发暖光、彩灯发彩光）
function glowToon(toon, uGlow, extra = {}) {
  const m = toon(0xffffff, { vertexColors: true, ...extra });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uGlow = uGlow;
    sh.vertexShader = "attribute float glow;\nvarying float vGlow;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvGlow = glow;");
    sh.fragmentShader = "uniform float uGlow;\nvarying float vGlow;\n" + sh.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;", "vec3 totalEmissiveRadiance = emissive + vColor.rgb * uGlow * vGlow;");
  };
  m.customProgramCacheKey = () => "sn-glow";
  return m;
}
// InstancedMesh 的描边：和 outlined() 同一个外壳材质，但按实例画（共用 instanceMatrix）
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
    const k = 1 + 0.17 * vnoise(v.x * 1.7 + seed * 3.1, v.z * 1.7 + v.y * 1.3 - seed);
    p.setXYZ(i, v.x * k * r, v.y * k * r * squash, v.z * k * r);
  }
  const m = mergeVertices(g);
  m.computeVertexNormals();
  return m;
}
// 半个球（雪堆、积雪、冰屋顶）
const dome = (seg = 12, rings = 5) => new THREE.SphereGeometry(1, seg, rings, 0, Math.PI * 2, 0, Math.PI / 2);
// 一层"挂着雪"的圆锥：底边一高一低像往下滴（雪松每层上面盖的雪）
function snowSkirt(r, h, n = 14, drip = 0.06, seed = 0) {
  const g = new THREE.ConeGeometry(r, h, n, 1, true);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) > 0) continue;
    const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), j = Math.round(((a + Math.PI) / (Math.PI * 2)) * n) % n;
    const d = drip * (j % 2 ? 1 : 0.25) * (0.65 + 0.7 * hash2(j, seed));
    p.setXYZ(i, x * 1.04, p.getY(i) - d, z * 1.04);
  }
  g.computeVertexNormals();
  return g;
}

/* ================================================================ 折线 / 距离 */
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
// 闭合折线的带符号距离（里面为负）；far：包围盒外面直接返回一个大概的正数（省时间）
function makeSDF(poly, far = Infinity) {
  const n = poly.length, xs = Float64Array.from(poly, (p) => p[0]), zs = Float64Array.from(poly, (p) => p[1]);
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (let i = 0; i < n; i++) { x0 = Math.min(x0, xs[i]); x1 = Math.max(x1, xs[i]); z0 = Math.min(z0, zs[i]); z1 = Math.max(z1, zs[i]); }
  return (x, z) => {
    if (x < x0 - far || x > x1 + far || z < z0 - far || z > z1 + far) return far + 1;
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
// 开折线：到线的距离 d + 最近点的弧长 s（包围盒外面直接返回"很远"）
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
  // 弧长 s 处的点和切线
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
const HILL_H = 2.05; // 后山顶（雪橇道起点、看极光的长椅那块平地）的高度
const ICE_Y = -0.1; // 冰面高度（比岸上低一点点，岸边是缓缓的雪坡）
const HOLE_R = 0.3; // 冰洞半径（不能走）
// 海岸线：前面是缓缓的雪滩（码头在 x≈0.4），后面是山崖
const COAST = [[0.4, 5.05], [2.2, 4.95], [3.9, 4.45], [5.15, 3.3], [5.85, 1.5], [6.0, -0.5], [5.85, -2.5], [5.25, -4.3], [4.1, -5.75], [2.3, -6.45], [0.2, -6.65],
  [-1.8, -6.5], [-3.7, -5.85], [-5.0, -4.6], [-5.8, -2.8], [-6.0, -0.8], [-5.9, 1.2], [-5.45, 2.9], [-4.5, 4.0], [-3.1, 4.6], [-1.3, 5.0]];
// 后山顶的平地（雪橇小屋、看极光的长椅）
const HILL = [[-3.0, -3.65], [-1.6, -3.35], [0.0, -3.25], [1.5, -3.3], [2.6, -3.6], [3.05, -4.6], [2.7, -5.6], [1.0, -6.05], [-1.0, -6.1], [-2.6, -5.7], [-3.3, -4.6]];
// 后面两个角上的雪峰（不能上去，只是背景；看极光的方向正中间是空的）
const PEAKS = [{ x: -4.35, z: -4.35, r: 2.05, h: 3.2, s: 1 }, { x: 4.4, z: -4.6, r: 1.9, h: 2.6, s: 2 }];
// 冰湖（中间，能走上去）+ 冰洞
const LAKE = [[-1.6, -0.25], [-1.3, -1.1], [-0.45, -1.6], [0.7, -1.72], [1.75, -1.42], [2.25, -0.6], [2.0, 0.3], [1.1, 0.75], [-0.1, 0.82], [-1.1, 0.5]];
const LAKE_C = { x: 0.3, z: -0.45 };
const HOLE = { x: 0.95, z: -0.5 };
// 上山的坡道：从小木屋右边斜着爬上山顶（路面是光滑的缓坡，上面横着半埋的原木台阶）
const RAMP = [[-2.45, -1.35], [-2.25, -2.15], [-1.7, -2.8], [-0.9, -3.3], [-0.15, -3.75]];
// 雪橇道：山顶起点 → 顺着右边的山坡斜着滑下来 → 停在冰湖右边的空地上
const RUN = [[1.45, -4.6], [2.05, -3.98], [2.58, -3.38], [3.19, -2.78], [3.52, -1.72], [3.31, -0.62], [2.81, 0.48]];
// 踩实的雪路（只是地面颜色）
const PATHS = [
  [[0.4, 4.75], [0.35, 3.7], [0.25, 2.55], [0.3, 1.35]], // 码头 → 冰湖前
  [[0.3, 2.6], [-0.8, 2.3], [-1.9, 1.7], [-2.75, 1.2], [-3.55, 1.0]], // → 小木屋门口
  [[-1.95, 1.7], [-2.4, 2.5], [-2.75, 2.85]], // → 篝火
  [[0.35, 3.55], [1.2, 3.45], [1.9, 3.3]], // → 冬日小铺
  [[0.3, 2.55], [1.4, 2.05], [2.6, 1.6], [3.7, 1.55]], // → 堆雪人的空地
  [[-2.75, 1.2], [-2.55, 0.1], [-2.5, -0.85], [-2.45, -1.35]], // 小木屋 → 上山的坡道
  [[2.6, 1.6], [3.0, 0.8]], // → 雪橇道终点
];
const CABIN = { x: -4.1, z: -0.55, rot: 0.32 }; // 热可可小木屋（门朝 +z 稍微偏向岛中间）
const FIRE = { x: -3.65, z: 2.65 }; // 篝火
const SHOP = { x: 2.6, z: 2.3, rot: -0.45 }; // 冬日小铺（柜台朝码头那边；企鹅站在柜台右边）
const SNOWMAN = { x: 4.45, z: 0.95, rot: -0.45 };
const IGLOO = { x: 4.95, z: -1.05, rot: -0.75 }; // 冰屋（门洞朝岛中间）
const BENCH = { x: -1.6, z: -5.35 }; // 看极光的长椅（朝后面的海）
const HUT = { x: 0.67, z: -5.6, rot: -0.235 }; // 雪橇道起点的小红屋
const PIER = { x: 0.4, half: 0.36, z1: 7.5 };

/* ================================================================ 地形 */
function makeTerrain(SY) {
  const coastPoly = polyFrom(COAST, true, 240);
  const coastSD = makeSDF(coastPoly);
  const hillSD = makeSDF(polyFrom(HILL, true, 140), 1.6);
  const lakeSD = makeSDF(polyFrom(LAKE, true, 160), 0.9);
  const ramp = makeLine(polyFrom(RAMP, false, 60), 1.4);
  const RL = ramp.L;
  const rampY = (s) => HILL_H * smooth(0.2, RL - 0.3, s);
  const run = makeLine(polyFrom(RUN, false, 90), 1.5);
  const UL = run.L;
  const runY = (s) => HILL_H * (1 - smooth(0.7, UL - 1.12, s));
  const pathLines = PATHS.map((p) => makeLine(polyFrom(p, false, 30), 0.6));
  // 不算冰湖的地形
  function landH(x, z) {
    const dC = coastSD(x, z);
    const bw = 0.62 + 0.4 * smooth(1.5, 3.8, z); // 前面雪滩宽一点，两侧和后面是矮崖
    let h = dC <= 0 ? SY + (0 - SY) * smooth(0, bw, -dC) : SY - Math.min(1.4, 0.45 * dC + 0.35 * dC * dC);
    if (z > -1.8 && dC < -0.42) {
      let path = 1;
      for (const f of pathLines) path = Math.min(path, f(x, z).d);
      const clearing = Math.min(
        Math.hypot(x - CABIN.x, z - CABIN.z) - 1.4,
        Math.hypot(x - FIRE.x, z - FIRE.z) - 0.87,
        Math.hypot(x - SHOP.x, z - SHOP.z) - 0.96,
        Math.hypot(x - IGLOO.x, z - IGLOO.z) - 1,
      );
      const drift = 0.088 + 0.139 * fbm(x * 1.2, z * 1.2) + 0.041 * Math.cos(x * 4 + z * 2);
      h += smooth(-1.8, -0.84, z) * smooth(-0.42, -1, dC) * smooth(-0.18, 0.49, clearing) * (smooth(0.14, 0.56, path) * drift - 0.028);
    }
    // 后山：平顶 + 一圈坡
    const dH = hillSD(x, z) + fbm(x * 1.1 + 4, z * 1.1) * 0.12;
    if (dH < 1.35) {
      const hill = HILL_H * (1 - smooth(0, 1.25, dH)) * smooth(0.25, -0.45, dC);
      if (hill > h) h = hill;
    }
    // 两座雪峰：圆圆的尖顶 + 起伏
    for (const P of PEAKS) {
      const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz) / P.r;
      if (d >= 1) continue;
      const n = vnoise(dx * 1.5 + P.s * 7, dz * 1.5) * 0.1 + vnoise(dx * 3.3, dz * 3.3 + P.s) * 0.04;
      const f = 0.55 * Math.pow(1 - d, 1.35) + 0.45 * (1 - d * d) ** 2;
      const ph = P.h * Math.max(0, f + n * (1 - d)) * smooth(0.35, -0.6, dC);
      if (ph > h) h = ph;
    }
    // 上山的坡道：一道缓缓的雪脊，路面那一条是光滑的斜坡
    const ri = ramp(x, z);
    if (ri.d < 1.3) {
      const r = rampY(ri.s), d = ri.d;
      const apron = r * (1 - smooth(0.5, 1.25, d));
      if (apron > h) h = apron;
      h += (r - h) * (1 - smooth(0.48, 0.7, d));
    }
    // 雪橇道：中间微微凹下去的滑道 + 两边鼓起来的雪埂
    const ui = run(x, z);
    if (ui.d < 1.4) {
      const r = runY(ui.s), d = ui.d;
      const apron = r * (1 - smooth(0.55, 1.35, d));
      if (apron > h) h = apron;
      const bk = smooth(0.1, 0.45, ui.s) * (1 - smooth(UL - 0.8, UL - 0.1, ui.s));
      const prof = d < 0.3 ? -0.045 * (1 - (d / 0.3) ** 2) : (0.21 + 0.15 * smooth(2.5, 3.85, x)) * Math.exp(-(((d - 0.45) / 0.138) ** 2));
      h += (r + prof * bk - h) * (1 - smooth(0.55, 0.72, d));
    }
    return h;
  }
  // Continuous skating route. The outflow uses horizontal sections so
  // the walk surface and the rendered edge use exactly the same profile.
  const brookX = (z) => -0.49 - 0.255 * z - 0.29 * Math.sin(1.59 * z);
  const brookW = (z) => 0.44 + 0.08 * Math.sin(3.7 * z) + 0.1 * smooth(3.8, 4.6, z);
  const brookY = (z) => ICE_Y + (SY - 0.07 - ICE_Y) * smooth(4.22, 5.18, z);
  const bank = (x, z) => Math.abs(x - brookX(z)) - brookW(z);
  const lakeK = (x, z) => smooth(0, 0.55, lakeSD(x, z));
  const heightAt = (x, z) => {
    const land = lerp(ICE_Y, landH(x, z), lakeK(x, z));
    if (z < 0.04 || z > 5.2) return land;
    const d = bank(x, z);
    return lerp(land, brookY(z), 1 - smooth(0, 0.24, d));
  };
  const waterAt = (x, z) => (x - HOLE.x) ** 2 + (z - HOLE.z) ** 2 < (HOLE_R + 0.04) ** 2;
  return { coastSD, coastPoly, hillSD, lakeSD, ramp, RL, rampY, run, UL, runY, pathLines, brookX, brookW, brookY, bank, landH, heightAt, waterAt };
}

/* ================================================================ 颜色 */
const COL = {
  snow: 0xe9f4ff, snowB: 0xadcafa, snowS: 0x8896e6, snowD: 0xb4b9dd, // 雪：亮面 / 稍暗 / 背阴（淡紫）/ 更深的阴影（白天的光会把亮面推到接近纯白）
  packed: 0x899bdb, // 踩实的雪路（偏暖的淡紫灰）
  rock: [0x8d95aa, 0x7f879c, 0x9ba3b6, 0x747c92], shingle: 0xb3b8c7, wet: 0x8e98ad,
  ice: 0xc6ecf7, iceD: 0x8ccbe2,
  wood: 0xa8724a, woodD: 0x6b4530, woodL: 0xcf9e6c, log: 0xb27c4d, log2: 0xa26e43, logEnd: 0xe9c592, bark: 0x6e4a36,
  red: 0xd8443a, redD: 0xae3329, white: 0xfaf6ee, cream: 0xf6e8cf, gold: 0xf2c14e, iron: 0x3c3a42,
  fir: 0x3f7d66, firD: 0x2f6554, firL: 0x4f9478, stone: 0xa8aebb, stoneD: 0x8a91a1,
  warm: 0xffd27a, coal: 0x2e2a30, carrot: 0xf08a2c, pink: 0xf7a6b8, teal: 0x4fa3a5, navy: 0x34508a,
};
const snowCol = (x, y, z, ny) => (ny > 0.35 ? COL.snow : ny > -0.25 ? COL.snowB : COL.snowS);
const logCol = (x, y, z, ny) => (Math.abs(ny) > 0.9 ? COL.logEnd : COL.log);
const LIGHTS = [0xff5a4e, 0xffd166, 0x5fd38a, 0x5fb4ff, 0xff9a3c, 0xf78fd0]; // 彩灯的颜色

/* ================================================================ 光晕：Points（一次绘制），尺寸跟着距离变 */
const HALO_VS = `attribute float aSize; attribute float aPhase; attribute vec3 aColor;
  uniform float uK; uniform float uT; uniform float uScale; uniform float uFlick;
  varying vec3 vC; varying float vA;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float f = 1.0 - uFlick + uFlick * (0.75 + 0.25 * sin(uT * 6.3 + aPhase * 17.0) * sin(uT * 2.3 + aPhase * 5.0));
    gl_PointSize = clamp(aSize * uScale / max(0.2, -mv.z), 0.0, 360.0) * (0.85 + 0.15 * f);
    vC = aColor; vA = uK * f;
  }`;
const HALO_FS = `uniform sampler2D uMap; varying vec3 vC; varying float vA;
  void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA); }`;
let GLOW_TEX = null;
const glowTexOnce = () => (GLOW_TEX ||= makeGlowTex());
function makeGlowTex() {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
const pointScale = (U) => (r, s, cam) => { r.getDrawingBufferSize(_v2); U.uScale.value = (_v2.y * 0.5) / Math.tan(((cam.fov || 32) * Math.PI) / 360); };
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
  pts.onBeforeRender = pointScale(U);
  pts.userData.U = U;
  return pts;
}

/* ================================================================ 着色器：冰面、极光、雪花、火星 / 雪沫 */
const NIGHT_TINT = "vec3 nightTint(vec3 c){ return c * mix(vec3(1.0), vec3(0.36, 0.44, 0.74), uNight); }";
const NOISE_GLSL = `float hn(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hn(i), hn(i + vec2(1.0, 0.0)), f.x), mix(hn(i + vec2(0.0, 1.0)), hn(i + vec2(1.0, 1.0)), f.x), f.y); }
  vec2 h22(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
  float vor(vec2 p){ vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)); float d = length(g + h22(i + g) * 0.85 - f); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
    return d2 - d1; }`;
// 冰面：浅蓝 → 中间深一点，两层裂纹、斜斜的高光带、闪光点、边上一圈积雪；夜里映出极光（uAur）
function iceMat(U, winter) {
  return new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: "attribute float aEdge; varying float vE; varying vec2 vP; void main(){ vE = aEdge; vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `varying float vE; varying vec2 vP; uniform float uT; uniform float uNight; uniform float uAur; uniform float uBoost;
      ${NIGHT_TINT}
      ${winter?.field || ""}
      ${NOISE_GLSL}
      // Project a virtual lamp below the ice onto the viewing ray. Rough
      // facets broaden its image along the view direction.
      float lamp(vec3 source, vec2 p, vec2 dir){
        float t = source.y / (source.y + max(cameraPosition.y + .1, .2));
        vec2 delta = p - mix(source.xz, cameraPosition.xz, t);
        vec2 q = vec2(dot(delta,dir)*1.8, dot(delta,vec2(-dir.y,dir.x))*6.7);
        return 1.0 / (1.0 + dot(q,q)*2.0);
      }
      void main(){
        float n = vn(vP * 2.3) * 0.6 + vn(vP * 5.1 + 3.0) * 0.4;
        ${winter?.ice || `vec3 c = mix(vec3(0.8, 0.94, 0.985), vec3(0.23, 0.69, 0.915), smoothstep(0.05, 0.95, vE + (n - 0.5) * 0.35));
        c = mix(c, vec3(0.12, 0.45, 0.76), smoothstep(0.55, 0.85, vn(vP * 1.3 + 9.0)) * 0.3 * vE); // 冰下深浅不一的暗影
        float k1 = vor(vP * 1.3), k2 = vor(vP * 3.2 + 5.0);
        float crack = (1.0 - smoothstep(0.018, 0.055, k1)) * 0.85 + (1.0 - smoothstep(0.01, 0.032, k2)) * 0.45 * step(0.42, vn(vP * 1.7));
        c = mix(c, vec3(0.96, 0.99, 1.0), clamp(crack, 0.0, 1.0) * smoothstep(0.12, 0.4, vE));
        float st = sin(dot(vP, vec2(0.75, 1.25)) * 2.6 + 0.5);
        c = mix(c, vec3(0.94, 0.99, 1.0), smoothstep(0.9, 0.985, st) * 0.5 * smoothstep(0.15, 0.5, vE)); // 高光带
        vec2 q = vP * 8.0; float h = hn(floor(q)); vec2 f = fract(q) - 0.5;
        float tw = step(0.9, h) * (1.0 - smoothstep(0.03, 0.09, length(f))) * (0.55 + 0.45 * sin(uT * 2.3 + h * 40.0)); // 闪光点
        float sn = 1.0 - smoothstep(0.06, 0.24, vE + (n - 0.5) * 0.2); // 岸边一圈积雪
        c = mix(c, vec3(0.93, 0.95, 0.99), sn);
        c = nightTint(c);`}
        if (uAur > 0.001) {
          float sp = 1.0 + uBoost * 1.5;
          float u = vP.x * 0.3 + sin(vP.y * 0.7 + uT * 0.12 * sp) * 0.35;
          float r1 = 0.5 + 0.5 * sin(u * 7.0 + uT * 0.35 * sp);
          float r2 = 0.5 + 0.5 * sin(u * 19.0 - uT * 0.6 * sp + vP.y * 0.8);
          float band = smoothstep(0.3, 1.0, r1) * (0.5 + 0.5 * r2);
          vec3 ac = mix(vec3(0.22, 1.0, 0.45), vec3(0.15, 0.85, 0.7), 0.5 + 0.5 * sin(u * 2.3 + uT * 0.1));
          ac = mix(ac, vec3(0.68, 0.42, 1.0), smoothstep(0.2, 1.0, sin(vP.y * 1.1 + u * 3.0 - uT * 0.08)) * 0.6);
          float back = 0.6 + 0.4 * smoothstep(1.2, -1.2, vP.y - ${LAKE_C.z.toFixed(2)}); // 湖的后半边亮一点
          float ice = smoothstep(0.05, 0.3, vE);
          c = mix(c, c * vec3(0.62, 0.72, 0.78), uAur * 0.7 * ice); // 夜里冰面先压暗一点，绿光才显得出来
          c += ac * uAur * (band * back * (0.81 + 0.5 * uBoost) + 0.07) * ice;
          vec2 dir = normalize(cameraPosition.xz - vP + .0001);
          float shard = vn(vec2(dot(vP,dir)*42.,vP.x*7.)+uT*.22);
          vec2 p = vP + vec2(shard-.5,n-.5)*.139;
          float gold = lamp(vec3(-.86,.64,-1.34),p,dir) + lamp(vec3(1.69,.64,-1.09),p,dir)
                     + lamp(vec3(-1.36,.62,2.48),p,dir) + lamp(vec3(-.20,.43,1.55),p,dir);
          c += vec3(1.,.57,.225)*gold*(.49+.84*shard)*ice;
        }
        c += vec3(1.0) * tw * (0.5 - 0.15 * uNight) * smoothstep(0.1, 0.3, vE);
        ${winter?.reflection || ""}
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
}
// 极光：几条竖着的光帘，下沿最亮，往上淡成青 / 紫；整体在 xz 上慢慢飘，竖着有一道道光柱在走
const AUR_VS = `attribute vec4 aA; uniform float uT; uniform float uBoost;
  varying vec2 vUV; varying float vC; varying float vPh;
  void main(){
    vec3 p = position;
    float u = aA.x, v = aA.y, ph = aA.w, sp = 1.0 + uBoost * 1.2;
    p.x += sin(u * 5.0 + uT * 0.11 * sp + ph) * 1.2;
    p.z += sin(u * 6.5 - uT * 0.15 * sp + ph * 1.7) * 1.7 + sin(u * 17.0 + uT * 0.37 * sp) * 0.3;
    p.y += sin(u * 11.0 + uT * 0.27 * sp + ph) * 0.5 * (1.0 - v) + v * v * 0.8;
    vUV = vec2(u, v); vC = aA.z; vPh = ph;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;
const AUR_FS = `uniform float uT; uniform float uK; uniform float uBoost;
  varying vec2 vUV; varying float vC; varying float vPh;
  float h1(float n){ return fract(sin(n) * 43758.5453); }
  float n1(float x){ float i = floor(x), f = fract(x); return mix(h1(i), h1(i + 1.0), f * f * (3.0 - 2.0 * f)); }
  void main(){
    float u = vUV.x, v = vUV.y, sp = 1.0 + uBoost * 1.5;
    float rays = n1(u * 72.0 + uT * 0.45 * sp + vPh * 9.0) * 0.55 + n1(u * 27.0 - uT * 0.21 * sp + vPh) * 0.45;
    rays = smoothstep(0.22, 0.95, rays);
    float edge = smoothstep(0.0, 0.05 + 0.06 * n1(u * 13.0 + vPh), v);
    float body = pow(1.0 - v, 1.5);
    float lip = exp(-v * 9.0) * (0.25 + 0.75 * smoothstep(0.35, 0.9, n1(u * 11.0 - uT * 0.12 * sp + vPh * 3.0)));
    float ends = smoothstep(0.0, 0.16, u) * smoothstep(1.0, 0.84, u);
    float pulse = 0.55 + 0.45 * sin(u * 6.0 - uT * 0.33 * sp + vPh * 2.0);
    vec3 g = vec3(0.32, 1.0, 0.6), t = vec3(0.2, 0.9, 0.95), vi = vec3(0.62, 0.36, 1.0), pk = vec3(1.0, 0.42, 0.78);
    vec3 base = mix(g, t, mod(vC, 2.0) * 0.6);
    vec3 col = mix(base, vi, smoothstep(0.28, 0.85, v));
    col = mix(col, pk, smoothstep(0.7, 1.0, v) * (0.25 + 0.5 * uBoost));
    float a = edge * (body * (0.28 + 0.72 * rays) + lip * 0.7) * ends * pulse;
    gl_FragColor = vec4(col, a * uK * (0.76 + uBoost * 0.6));
  }`;
// 雪花：一个 Points，下落、左右飘全在顶点着色器里算（不用每帧改缓冲）
const SNOW_VS = `attribute vec4 aSeed; uniform float uT; uniform float uScale; uniform float uH; uniform float uY0; uniform float uSpeed;
  varying float vA;
  void main(){
    vec3 p = position;
    float y = mod(p.y - uT * uSpeed * (0.55 + aSeed.x * 0.5), uH);
    p.y = uY0 + y;
    p.x += sin(uT * (0.5 + aSeed.y * 0.6) + aSeed.z * 6.28) * 0.28;
    p.z += cos(uT * (0.4 + aSeed.z * 0.5) + aSeed.y * 6.28) * 0.22;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp((0.045 + aSeed.w * 0.045) * uScale / max(0.2, -mv.z), 0.0, 28.0);
    vA = smoothstep(0.0, 0.6, y) * (1.0 - smoothstep(uH - 1.2, uH, y)) * smoothstep(1.5, 4.0, -mv.z);
  }`;
const SNOW_FS = `uniform float uNight; varying float vA;
  void main(){
    vec2 c = gl_PointCoord - 0.5; float r = length(c);
    float a = 1.0 - smoothstep(0.3, 0.5, r);
    vec3 col = mix(vec3(1.0), vec3(0.78, 0.85, 1.0), uNight);
    col = mix(col, col * vec3(0.8, 0.84, 0.94), smoothstep(0.18, 0.4, r)); // 外圈淡淡的灰蓝：白雪地上也看得见
    gl_FragColor = vec4(col, a * vA * 0.92);
  }`;
// 火星 / 雪沫 / 滑雪橇溅起的雪：发射时写好起点、速度、出生时间、寿命，之后全在顶点着色器里算
const FX_VS = `attribute vec3 aVel; attribute vec4 aInfo; attribute vec3 aColor;
  uniform float uT; uniform float uScale;
  varying vec3 vC; varying float vA;
  void main(){
    float age = uT - aInfo.x, k = age / aInfo.y;
    vec3 p = position + aVel * age + vec3(sin(age * 7.0 + aInfo.x * 13.0) * 0.04 * age, -0.5 * aInfo.w * age * age, 0.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float on = step(0.0, age) * step(k, 1.0);
    gl_PointSize = on * clamp(aInfo.z * (1.0 - 0.45 * k) * uScale / max(0.2, -mv.z), 0.0, 64.0);
    vC = aColor; vA = on * (1.0 - k * k);
  }`;
const FX_FS = `varying vec3 vC; varying float vA;
  void main(){ vec2 c = gl_PointCoord - 0.5; float r = length(c); float a = 1.0 - smoothstep(0.18, 0.5, r);
    gl_FragColor = vec4(mix(vC, vC * 0.82, smoothstep(0.25, 0.45, r)), a * vA); }`;

/* ================================================================ 小件（岛上用、主岛装饰也用） */
// 雪球灯（瑞典的 snölykta）：雪球一圈圈堆成小尖塔，里面一团暖光；返回光的高度
function snowLanternParts(P, list, s = 1) {
  const rows = [[0.15, 7], [0.11, 5], [0.06, 3], [0, 1]];
  const ball = new THREE.SphereGeometry(0.055, 8, 6);
  rows.forEach(([R, n], j) => {
    const y = (0.045 + j * 0.085) * s;
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + j * 0.6; P(list, ball, snowCol, [Math.cos(a) * R * s, y, Math.sin(a) * R * s], 0, s * (1 - j * 0.05)); }
  });
  P(list, new THREE.SphereGeometry(0.1, 8, 6), 0xffb84a, [0, 0.1 * s, 0], 0, [s * 1.05, s * 1.2, s * 1.05], 1.4);
  return 0.12 * s;
}
// 冰块灯：四面薄冰墙（夜里透出淡淡的蓝光）围着一根蜡烛，坐在一小堆雪上；返回火苗高度
function iceLanternParts(P, list, s = 1) {
  P(list, dome(10, 4), snowCol, [0, -0.01, 0], 0, [0.2 * s, 0.07 * s, 0.2 * s]);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.3;
    P(list, new THREE.BoxGeometry(0.2 * s, 0.28 * s, 0.035 * s, 3, 3, 1), { face: (x, y, z, nx, ny, nz) => (Math.abs(nz) > 0.5 && Math.abs(x) < 0.035 * s && Math.abs(y) < 0.05 * s ? 0xfff1c8 : Math.abs(nz) > 0.5 ? 0xcdeefa : 0xe8f8fd) }, [Math.sin(a) * 0.09 * s, 0.16 * s, Math.cos(a) * 0.09 * s], a, 1, 0.5);
  }
  P(list, new THREE.CylinderGeometry(0.035 * s, 0.035 * s, 0.1 * s, 8), COL.cream, [0, 0.1 * s, 0]);
  P(list, new THREE.SphereGeometry(0.03 * s, 7, 5), 0xffb53c, [0, 0.175 * s, 0], 0, [1, 1.6, 1], 1.4);
  return 0.18 * s;
}
// 铁艺柱灯（北欧路灯）：黑色细杆 + 带小屋顶的暖光灯箱；返回灯箱高度
function lampPostParts(P, list, h = 1.25) {
  P(list, new THREE.CylinderGeometry(0.07, 0.09, 0.1, 8), COL.iron, [0, 0.05, 0]);
  P(list, new THREE.CylinderGeometry(0.025, 0.03, h, 7), COL.iron, [0, h / 2, 0]);
  P(list, new THREE.BoxGeometry(0.15, 0.04, 0.15), COL.iron, [0, h + 0.01, 0]);
  P(list, new THREE.BoxGeometry(0.13, 0.17, 0.13), 0xffe0a0, [0, h + 0.115, 0], 0, 1, 1.2);
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P(list, new THREE.BoxGeometry(0.02, 0.18, 0.02), COL.iron, [x * 0.066, h + 0.115, z * 0.066]);
  P(list, new THREE.ConeGeometry(0.13, 0.1, 4), COL.iron, [0, h + 0.25, 0], Math.PI / 4);
  P(list, dome(8, 3), COL.snow, [0, h + 0.27, 0], 0, [0.09, 0.05, 0.09]);
  return h + 0.115;
}
// 雪松：几层绿色圆锥，每层上面盖一层往下滴的雪；h = 总高
function firParts(P, list, h = 2.2, tiers = 4, seed = 1, snowy = 1) {
  P(list, new THREE.CylinderGeometry(0.035 * h, 0.05 * h, 0.32 * h, 7), COL.bark, [0, 0.12 * h, 0]);
  for (let i = 0; i < tiers; i++) {
    const k = tiers === 1 ? 0 : i / (tiers - 1), yb = h * (0.16 + 0.62 * k * (tiers > 3 ? 1 : 0.9)), th = h * (0.37 - 0.08 * k), r = h * (0.33 - 0.19 * k);
    const fc = i % 2 ? COL.fir : COL.firL;
    P(list, new THREE.ConeGeometry(r, th, 11, 1, true), (x, y) => (y < -th * 0.3 ? COL.firD : fc), [0, yb + th / 2, 0], seed * 1.7 + i);
    if (snowy) {
      const sh = th * (0.5 + 0.12 * k), sr = (r * sh) / th;
      P(list, snowSkirt(sr, sh, 14, 0.055 * h * 0.45, seed * 7 + i), (x, y, z, ny) => (ny > 0.55 ? COL.snow : COL.snowB), [0, yb + th - sh / 2 + 0.012, 0], seed + i * 0.9);
    }
  }
  return h;
}
// 小雪橇：两条前头卷起来的滑板 + 红色座板；s = 缩放，前方 = 局部 +z
function sledParts(P, list, s = 1, o = [0, 0, 0], ry = 0) {
  const Q = (geo, col, p, r = [0, 0, 0], sc = 1) => {
    const rr = typeof r === "number" ? [0, r, 0] : r;
    const c = Math.cos(ry), sn = Math.sin(ry), x = p[0] * s, z = p[2] * s;
    P(list, geo, col, [o[0] + x * c + z * sn, o[1] + p[1] * s, o[2] - x * sn + z * c], [rr[0], rr[1] + ry, rr[2]], typeof sc === "number" ? sc * s : sc.map((v) => v * s));
  };
  for (const sx of [-1, 1]) {
    const pts = [[-0.32, 0.0], [0.16, 0.0], [0.28, 0.025], [0.35, 0.09], [0.34, 0.16], [0.27, 0.17]].map(([z, y]) => new THREE.Vector3(0, y, z));
    Q(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.017, 5), 0x7a4a30, [sx * 0.15, 0, 0]);
    for (const z of [-0.24, -0.02, 0.17]) Q(new THREE.BoxGeometry(0.028, 0.1, 0.028), 0x8a5a38, [sx * 0.15, 0.06, z]);
    Q(new THREE.BoxGeometry(0.025, 0.035, 0.5), COL.white, [sx * 0.165, 0.14, -0.04]); // 白色侧栏
  }
  for (let i = 0; i < 4; i++) Q(new THREE.BoxGeometry(0.36, 0.024, 0.105), i % 2 ? COL.red : COL.redD, [0, 0.118, -0.24 + i * 0.115]);
  Q(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 6), 0x7a4a30, [0, 0.165, 0.27], [0, 0, Math.PI / 2]); // 前面的拉杆
}
// 雪人：0 = 一小堆雪（插着小铲子），1 = 滚好的大雪球，2 = + 脑袋、眼睛、胡萝卜鼻子、腮红，3 = + 红毛线帽、围巾、树枝手、煤球扣子和笑脸
function snowmanParts(P, list, stage, trail = true) {
  if (stage === 0) {
    for (const [x, z, r, h] of [[0, 0, 0.26, 0.17], [0.17, 0.1, 0.17, 0.13], [-0.16, 0.07, 0.16, 0.11], [0.04, -0.15, 0.15, 0.12]]) P(list, dome(12, 5), snowCol, [x, -0.01, z], 0, [r, h, r]);
    P(list, new THREE.CylinderGeometry(0.014, 0.014, 0.4, 6), COL.woodD, [0.13, 0.3, -0.03], [0.12, 0, -0.32]);
    P(list, new THREE.BoxGeometry(0.035, 0.04, 0.04), COL.woodD, [0.195, 0.5, -0.005], [0.12, 0, -0.32]);
    P(list, new THREE.BoxGeometry(0.12, 0.13, 0.018), COL.red, [0.065, 0.13, -0.045], [0.12, 0, -0.32]);
    return;
  }
  // 滚雪球留下的一道浅浅的印子
  if (trail) P(list, new THREE.CircleGeometry(1, 16), 0xd2d6ec, [-0.12, 0.008, -0.62], [-Math.PI / 2, 0, 0.35], [0.2, 0.62, 1]);
  P(list, new THREE.SphereGeometry(0.36, 16, 12), snowCol, [0, 0.32, 0], 0, [1, 0.92, 1]);
  P(list, dome(14, 4), snowCol, [0, 0, 0], 0, [0.41, 0.08, 0.41]);
  if (stage === 1) return;
  P(list, new THREE.SphereGeometry(0.24, 14, 10), snowCol, [0, 0.86, 0]);
  for (const sx of [-1, 1]) {
    P(list, new THREE.SphereGeometry(0.03, 8, 6), COL.coal, [sx * 0.085, 0.925, 0.2]);
    P(list, new THREE.SphereGeometry(0.035, 8, 6), COL.pink, [sx * 0.15, 0.85, 0.165], [0, sx * 0.7, 0], [1, 0.75, 0.35]);
  }
  P(list, new THREE.ConeGeometry(0.038, 0.21, 8), COL.carrot, [0, 0.87, 0.33], [Math.PI / 2, 0, 0]);
  if (stage === 2) return;
  // 红白条纹的毛线帽 + 白边 + 绒球
  P(list, dome(14, 6), { face: (x, y) => (Math.floor(y * 4.5) % 2 ? COL.white : COL.red) }, [0, 1.03, -0.01], [-0.12, 0, 0], [0.205, 0.24, 0.205]);
  P(list, new THREE.TorusGeometry(0.2, 0.045, 6, 18), COL.white, [0, 1.035, -0.01], [Math.PI / 2 - 0.12, 0, 0]);
  P(list, new THREE.SphereGeometry(0.065, 10, 8), COL.white, [0, 1.28, -0.04]);
  // 围巾：一圈条纹 + 垂下来的一截
  P(list, new THREE.TorusGeometry(0.2, 0.06, 7, 20), { face: (x, y, z) => (Math.floor((Math.atan2(z, x) + 3.2) * 2.2) % 2 ? COL.red : COL.white) }, [0, 0.665, 0], [Math.PI / 2, 0, 0]);
  P(list, new THREE.BoxGeometry(0.1, 0.3, 0.035, 1, 4, 1), { face: (x, y) => (Math.floor((y + 0.2) * 13) % 2 ? COL.red : COL.white) }, [0.13, 0.52, 0.27], [0.35, 0, 0.18]);
  // 树枝手（带两根小叉）
  for (const sx of [-1, 1]) {
    P(list, new THREE.CylinderGeometry(0.013, 0.018, 0.46, 5), COL.bark, [sx * 0.47, 0.66, 0], [0, 0, sx * 1.05]);
    P(list, new THREE.CylinderGeometry(0.009, 0.011, 0.13, 4), COL.bark, [sx * 0.62, 0.8, 0], [0, 0, sx * 0.2]);
    P(list, new THREE.CylinderGeometry(0.008, 0.01, 0.11, 4), COL.bark, [sx * 0.66, 0.7, 0.02], [0, 0, sx * 1.9]);
  }
  // 煤球扣子 + 笑脸
  for (const [y, z] of [[0.5, 0.31], [0.38, 0.358], [0.26, 0.357]]) P(list, new THREE.SphereGeometry(0.03, 8, 6), COL.coal, [0, y, z]);
  for (let i = 0; i < 5; i++) { const x = (i - 2) * 0.045, y = 0.785 + 0.02 * ((i - 2) / 2) ** 2; P(list, new THREE.SphereGeometry(0.014, 6, 4), COL.coal, [x, y, Math.sqrt(Math.max(0, 0.0576 - x * x - (y - 0.86) ** 2)) + 0.004]); }
}
// 鼓鼓的一层雪（屋顶上的雪被）：细分的方块，顶面中间鼓起来、四边圆下去，再加一点起伏
function pillow(L, th, D, bulge = 0.05, seed = 1) {
  const g = new THREE.BoxGeometry(L, th, D, Math.max(4, Math.round(L / 0.12)), 1, Math.max(3, Math.round(D / 0.12)));
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), u = (2 * x) / L, v = (2 * z) / D;
    if (y <= 0) continue;
    const edge = (1 - Math.pow(Math.abs(u), 6)) * (1 - Math.pow(Math.abs(v), 6));
    p.setY(i, y + bulge * edge + 0.018 * vnoise(x * 6 + seed, z * 6) * edge - th * 0.35 * (1 - edge));
  }
  g.computeVertexNormals();
  return g;
}
// 积雪的两坡顶（屋脊沿 x）：深色屋面板 + 厚厚一层雪（屋脊那边白、檐口那边淡紫）+ 檐口圆圆的雪唇 + 屋脊的雪 + 几坨雪包
// y = 檐口高度，B = 屋脊到檐口的水平距离，H = 屋脊比檐口高多少，L = 屋顶长（x）；返回 { ang, eaveY, ridgeY }
function snowRoof(P, M, { y, B, H, L, roof = 0x5a3a2a, th = 0.07, snowTh = 0.1, lip = 0.075, lumps = [], icicles = null } = {}) {
  const ang = Math.atan2(H, B), sl = Math.hypot(B, H), nY = Math.cos(ang), nS = Math.sin(ang);
  for (const sz of [-1, 1]) {
    const cz = sz * (B / 2), cy = y + H / 2;
    P(M, new THREE.BoxGeometry(L, th, sl + 0.05), roof, [0, cy, cz], [sz * ang, 0, 0]);
    const o = th / 2 + snowTh / 2 - 0.01;
    P(M, pillow(L - 0.06, snowTh, sl - 0.03, snowTh * 0.45, sz * 3 + L), (x, yy, z, ny) => (ny < 0.3 ? COL.snowS : (z * sz) / (sl / 2) > 0.55 ? COL.snowB : COL.snow), [0, cy + nY * o, cz + sz * nS * o], [sz * ang, 0, 0]);
    P(M, new THREE.CylinderGeometry(lip, lip, L - 0.03, 10), snowCol, [0, y + nY * o + 0.005, sz * (B - 0.02)], [0, 0, Math.PI / 2], [1, 1, 1.2]);
    for (const [lx, f, r] of lumps) P(M, dome(9, 3), snowCol, [lx, y + H * (1 - f) + nY * (o + snowTh / 2) - 0.01, sz * B * f], [sz * ang, 0, 0], [r * 1.5, r * 0.45, r]);
    if (icicles) for (let x = -L / 2 + 0.1; x < L / 2 - 0.08; x += 0.1 + hash2(x * 13, sz + icicles.seed) * 0.08) {
      const h = 0.06 + hash2(x * 7, sz * 5 + icicles.seed) * icicles.len;
      P(icicles.list, new THREE.ConeGeometry(0.018, h, 5), 0xd4eef8, [x, y - 0.03 - h / 2, sz * (B - 0.02)], [Math.PI, 0, 0]);
    }
  }
  P(M, new THREE.CylinderGeometry(snowTh * 0.95, snowTh * 0.95, L - 0.04, 10), snowCol, [0, y + H + th / 2 + snowTh * 0.35, 0], [0, 0, Math.PI / 2]);
  return { ang, ridgeY: y + H };
}
// 达拉木马（Dalahäst）：红色木马，身上画着黄绿蓝白的鞍子花纹；原点在脚底，朝 +x
function dalaParts(P, list, s = 1) {
  const R = 0xd6352c, Q = (geo, col, p, r = 0, sc = 1) => P(list, geo, col, p.map((v) => v * s), r, typeof sc === "number" ? sc * s : sc.map((v) => v * s));
  Q(new THREE.BoxGeometry(0.42, 0.2, 0.15), R, [0, 0.32, 0]); // 身子
  Q(new THREE.BoxGeometry(0.15, 0.24, 0.13), R, [0.15, 0.13, 0]); // 前腿（一整块）
  Q(new THREE.BoxGeometry(0.15, 0.24, 0.13), R, [-0.14, 0.13, 0]); // 后腿
  Q(new THREE.BoxGeometry(0.13, 0.3, 0.13), R, [0.2, 0.47, 0], [0, 0, -0.5]); // 脖子
  Q(new THREE.BoxGeometry(0.22, 0.12, 0.12), R, [0.3, 0.6, 0], [0, 0, -0.35]); // 头
  Q(new THREE.BoxGeometry(0.05, 0.08, 0.04), R, [0.19, 0.68, 0.035], [0, 0, -0.3]);
  Q(new THREE.BoxGeometry(0.05, 0.08, 0.04), R, [0.19, 0.68, -0.035], [0, 0, -0.3]);
  Q(new THREE.BoxGeometry(0.1, 0.2, 0.06), R, [-0.25, 0.32, 0], [0, 0, 0.55]); // 尾巴
  for (const sz of [-1, 1]) {
    Q(new THREE.BoxGeometry(0.2, 0.12, 0.01), 0x2f6fb8, [-0.02, 0.32, sz * 0.077]); // 蓝鞍子
    Q(new THREE.BoxGeometry(0.2, 0.025, 0.012), COL.gold, [-0.02, 0.385, sz * 0.078]);
    Q(new THREE.BoxGeometry(0.2, 0.02, 0.012), 0x3f9a58, [-0.02, 0.265, sz * 0.078]);
    for (const x of [-0.08, -0.02, 0.04]) Q(new THREE.SphereGeometry(0.014, 6, 4), COL.white, [x, 0.32, sz * 0.083]);
    Q(new THREE.SphereGeometry(0.013, 6, 4), COL.white, [0.36, 0.62, sz * 0.062]); // 眼睛
    Q(new THREE.BoxGeometry(0.06, 0.09, 0.012), COL.gold, [0.22, 0.48, sz * 0.068], [0, 0, -0.5]); // 脖子上的花
  }
  Q(new THREE.BoxGeometry(0.03, 0.18, 0.135), 0x2a2224, [0.22, 0.5, 0], [0, 0, -0.5]); // 鬃毛
}
// 北欧小精灵（tomte）：灰袍子、大红尖帽盖住眼睛、粉鼻子、白胡子；原点在脚底，朝 +z
function tomteParts(P, list, s = 1) {
  const Q = (geo, col, p, r = 0, sc = 1) => P(list, geo, col, p.map((v) => v * s), r, typeof sc === "number" ? sc * s : sc.map((v) => v * s));
  for (const sx of [-1, 1]) Q(new THREE.SphereGeometry(0.05, 8, 6), 0x3a2a24, [sx * 0.06, 0.03, 0.03], 0, [1, 0.6, 1.4]);
  Q(new THREE.ConeGeometry(0.15, 0.3, 10), 0x7d8ba0, [0, 0.17, 0]);
  Q(new THREE.ConeGeometry(0.11, 0.17, 10), COL.white, [0, 0.25, 0.05], [0.25, 0, 0]); // 胡子
  Q(new THREE.SphereGeometry(0.035, 8, 6), 0xf3a08a, [0, 0.33, 0.1]); // 鼻子
  Q(new THREE.ConeGeometry(0.12, 0.36, 10), COL.red, [0, 0.5, -0.02], [-0.18, 0, 0]); // 帽子
  Q(new THREE.TorusGeometry(0.105, 0.025, 5, 14), 0xb8302a, [0, 0.35, 0.0], [Math.PI / 2 - 0.15, 0, 0]);
  Q(new THREE.SphereGeometry(0.035, 6, 4), COL.white, [0, 0.67, -0.09]);
}
// 冰屋：一圈圈冰砖的半球 + 门洞（里面暖暖的，夜里亮）；局部 +z = 门洞朝向；r = 半径
function iglooParts(P, list, r = 0.78) {
  const brick = { face: (x, y, z) => { const row = Math.floor((Math.asin(Math.min(1, y)) / (Math.PI / 2)) * 6), col = Math.floor(((Math.atan2(z, x) + Math.PI) / (Math.PI * 2)) * 14 + (row % 2) * 0.5); return (row + col) % 2 ? 0xf1f6fd : 0xdde8f6; } };
  P(list, new THREE.SphereGeometry(1, 28, 6, 0, Math.PI * 2, 0, Math.PI / 2), brick, [0, -0.02, 0], 0, [r, r * 0.86, r]);
  // 门洞：半圆的雪砖拱 + 里面一块暖色（夜里发光）
  const tr = r * 0.42;
  P(list, new THREE.CylinderGeometry(tr, tr, r * 0.55, 12, 1, true, -Math.PI / 2, Math.PI), { face: (x, y) => (Math.floor(y * 9) % 2 ? 0xeef4fc : 0xdce7f5) }, [0, 0, r * 0.82], [Math.PI / 2, 0, 0]);
  P(list, new THREE.CircleGeometry(tr * 0.82, 12, 0, Math.PI), 0xd89650, [0, 0.0, r * 0.82 + r * 0.2], 0, 1, 1.1);
  P(list, new THREE.TorusGeometry(tr, r * 0.05, 5, 12, Math.PI), 0xe4edf8, [0, 0, r * 0.82 + r * 0.27]);
  P(list, dome(10, 3), snowCol, [0, r * 0.86 - 0.03, 0], 0, [r * 0.35, r * 0.1, r * 0.35]);
  return { glowAt: [0, tr * 0.45, r * 1.1] };
}

/* ================================================================ 主函数 */
// Load only on a visit. The main island also imports this file for winter decor.
export async function paintedSnow(paint) {
  try {
    if (!paint.illuminate) return buildSnowIsle;
    const [{ createWinter }, ridge] = await Promise.all([
      import("./snow_paint3d.js?v=99"), import("./massif3d.js?v=99").catch(() => null),
    ]);
    return (args) => buildSnowIsle(args, (T, U) => createWinter(paint, T, U), ridge?.massif);
  } catch (e) {
    console.warn("Using original snow materials", e);
    return buildSnowIsle;
  }
}

export function buildSnowIsle({ toon, outlined, glowSprite, textSprite, SEA_Y = -0.85, models = null } = {}, winter = null, massif = null) {
  SHAPES = models;
  void textSprite;
  const SY = SEA_Y;
  const T = makeTerrain(SY);
  const { heightAt, landH, waterAt } = T;
  const root = new THREE.Group();
  root.name = "snowIsle";
  const U = { glow: { value: 0 }, ice: { uT: { value: 0 }, uNight: { value: 0 }, uAur: { value: 0 }, uBoost: { value: 0 } } };
  if (winter) {
    const extra = [
      [[-2.7,2.8],[-2.85,2.14],[-3.14,1.52],[-3.6,1.05]],
      [[1.88,3.31],[2.56,3.63],[3.22,3.49],[3.64,2.97]],
      [[-.41,-3.61],[-.52,-4.31],[.11,-4.65],[.65,-4.8]],
    ];
    // Replace the short spur to the fire with the longer arc around the seats.
    T.winterPaths = T.pathLines.filter((_, i) => i !== 2).concat(extra.map(p => makeLine(polyFrom(p, false, 30))));
  }
  const finish = winter?.(T, U);
  const snMat = glowToon(toon, U.glow);
  const updaters = [], nightFns = [];
  const blockers = [], casters = [];
  // 碰撞圈；sh = 地上烤多深的接触阴影（0 = 不要，看不见的填充圈用）
  const block = (x, z, r, sh = 1) => { blockers.push({ x: +x.toFixed(3), z: +z.toFixed(3), r }); if (sh > 0) casters.push({ x, z, r, k: sh }); };
  const ledges = [[0.3, -2.72, 0.3, 21], [1.2, -2.82, 0.24, 22], [-0.5, -2.5, 0.2, 23], [1.85, -2.95, 0.18, 24], [-1.95, -3.95, 0.22, 25]];
  let paintTerrain = null;
  const halos = []; // 夜里的灯晕 { x, y, z, size, color }
  const halo = (v, size = 0.9, color = 0xffc870) => halos.push({ x: v.x, y: v.y, z: v.z, size, color });
  const BK = {};
  const L = (name) => (BK[name] ||= []);
  const G0 = at(0, 0, 0);
  const rnd = mulberry(20261128);
  const gy = (x, z) => heightAt(x, z);
  const plank = (w, h, d, seed) => {
    const g = new THREE.BoxGeometry(w, h, d);
    return finish ? finish.board(g, seed) : g;
  };
  const atG = (x, z, ry = 0, sc = 1) => at(x, gy(x, z), z, ry, sc); // 站在地面上的一组零件

  /* ---------------- 地形网格（冰湖底下压低一点，让冰面网格盖在上面） */
  {
    const STEP = 0.11, X0 = -6.82, X1 = 6.82, Z0 = -7.2, Z1 = 6.0;
    const nx = Math.round((X1 - X0) / STEP) + 1, nz = Math.round((Z1 - Z0) / STEP) + 1;
    const pos = new Float32Array(nx * nz * 3);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = X0 + i * STEP, z = Z0 + j * STEP, k = (j * nx + i) * 3;
      const dh = Math.hypot(x - HOLE.x, z - HOLE.z);
      pos[k] = x; pos[k + 1] = heightAt(x, z) - (z > .13 ? .046 * smooth(.08,-.07,T.bank(x,z)) : 0) - 0.06 * (1 - smooth(-0.04, 0.1, T.lakeSD(x, z))) - (dh < HOLE_R + 0.12 ? 0.3 : 0); pos[k + 2] = z;
    }
    const idx = [];
    const low = SY - 0.06;
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      const ya = pos[a * 3 + 1], yb = pos[b * 3 + 1], yc = pos[c * 3 + 1], yd = pos[d * 3 + 1];
      if (ya < low && yb < low && yc < low && yd < low) continue;
      if ((i + j) % 2) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b);
    }
    const count = nx * nz;
    const level = (x, z, sea) => (sea ? SY * 0.48 : 1.075) + 0.088 * vnoise(x * 1.25, z * 1.25) + 0.033 * Math.sin(6 * x - 3 * z);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    // 只动陡坡外皮：雪檐向外卷，冰层往里收；留出坡道、滑道与栈桥
    const nrm = geo.attributes.normal;
    const drift = new Float32Array(count), layer = new Float32Array(count);
    for (let v = 0; v < count; v++) {
      const ny = nrm.getY(v);
      if (ny > 0.92) continue;
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
      const coast = y < -0.12 && T.coastSD(x, z) > -1.2;
      const k = coast ? smooth(SY + 0.02, SY + 0.26, y) * smooth(-0.12, -0.3, y) * smooth(0.35, 0.75, Math.abs(x - PIER.x))
        : smooth(0.04, 0.37, y) * smooth(0.46, 0.79, T.ramp(x, z).d) * smooth(0.52, 0.82, T.run(x, z).d);
      if (k <= 0) continue;
      const d = (y - level(x, z, coast)) / (coast ? -SY : HILL_H);
      const amount = k * smooth(0.92, 0.64, ny);
      const bulge = Math.exp(-(((d - 0.085) / 0.218) ** 2));
      const dx = (coast ? 0.078 : 0.168) * amount * (bulge - 0.17);
      pos[v * 3] += nrm.getX(v) * dx; pos[v * 3 + 2] += nrm.getZ(v) * dx;
      drift[v] = amount;
      layer[v] = d;
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, finish ? glowToon(toon, U.glow) : snMat);
    mesh.userData.what = "isleground";
    mesh.name = "sn-terrain";
    root.add(mesh);
    paintTerrain = () => {
    const col = new Float32Array(count * 3), c = new THREE.Color(), c2 = new THREE.Color();
    const sunDir = new THREE.Vector3(5, 8, 6).normalize();
    const contacts = ledges.map(([x, z, r]) => [x, gy(x, z), z, r]);
    // 东西脚下一圈淡淡的蓝紫影子（太阳在右前方，影子往左后偏一点）
    const cs = casters.map((b) => ({ x: b.x - 0.12 * b.r, z: b.z - 0.1 * b.r, r0: b.r * 0.5, r1: b.r * 1.2 + 0.06, k: b.k }));
    const shade = (x, z) => {
      let k = 0;
      for (const b of cs) { const dx = x - b.x, dz = z - b.z; if (dx > b.r1 || dx < -b.r1 || dz > b.r1 || dz < -b.r1) continue; const d = Math.hypot(dx, dz); if (d < b.r1) k = Math.max(k, (1 - smooth(b.r0, b.r1, d)) * b.k); }
      return k;
    };
    for (let v = 0; v < count; v++) {
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], ny = nrm.getY(v);
      const lit = nrm.getX(v) * sunDir.x + ny * sunDir.y + nrm.getZ(v) * sunDir.z;
      const p = fbm(x * 0.55 + 11, z * 0.55);
      if (y < SY - 0.02) c.setHex(COL.wet).lerp(c2.setHex(0x7fa9c4), clamp01((SY - y) / 0.5));
      else {
        c.setHex(COL.snowB).lerp(c2.setHex(COL.snow), smooth(-0.3, 0.32, p+y*.85));
        // 背光的坡、坑：淡淡的蓝紫
        c.lerp(c2.setHex(COL.snowS), clamp01((0.8 - lit) / 0.35) * 0.75 + clamp01((0.9 - ny) / 0.3) * 0.25);
        // 雪滩：靠海的一圈露出灰色碎石
        const sk = smooth(SY + 0.34, SY + 0.12, y + vnoise(x * 4, z * 4) * 0.05);
        if (sk > 0) c.lerp(c2.setHex(COL.shingle), sk * 0.85);
        if (y < SY + 0.07) c.lerp(c2.setHex(COL.wet), 0.7);
        // 踩实的雪路
        let dp = 9;
        for (const f of T.pathLines) dp = Math.min(dp, f(x, z).d);
        if (dp < 0.4 && y > SY + 0.2) c.lerp(c2.setHex(COL.packed), (1 - smooth(0.145, 0.36, dp + vnoise(x * 5, z * 5) * 0.05)) * 0.84);
        if (dp > .18 && dp < .5) c.lerp(c2.setHex(0xf6fbff), .64*Math.exp(-(((dp-.34)/.078)**2)));
        // 上山坡道：路面压实
        const rd = T.ramp(x, z).d;
        if (rd < 0.5) c.lerp(c2.setHex(COL.packed), (1 - smooth(0.32, 0.5, rd)) * 0.75);
        // 雪橇道：冰蓝的滑道 + 两条压出来的辙印，雪埂顶上最白
        const ru = T.run(x, z);
        if (ru.d < 0.62 && ru.s > 0.15) {
          if (ru.d < 0.3) { c.lerp(c2.setHex(0x65cdf7), 0.85); if (Math.abs(ru.d - 0.13) < 0.035) c.lerp(c2.setHex(0x549bdc), 0.7); }
          else c.lerp(c2.setHex(0xeef1f9), 1 - smooth(0.42, 0.62, ru.d));
        }
        // 冰湖岸：雪堆得厚、更白
        const dl = T.lakeSD(x, z);
        if (dl < 0.5 && dl > -0.05) c.lerp(c2.setHex(0xeceff8), (1 - smooth(0.15, 0.5, dl)) * 0.6);
        // 小木屋、篝火周围：被暖光烘得微微发黄
        const dw = Math.min(Math.hypot(x - FIRE.x, z - FIRE.z) / 1.6, Math.hypot(x - CABIN.x, z - CABIN.z - 0.9) / 2.0);
        if (dw < 1) c.lerp(c2.setHex(0xefe3d8), (1 - dw) * 0.55);
        // 篝火边被烤化了一圈（露出湿湿的深色地面）
        const df = Math.hypot(x - FIRE.x, z - FIRE.z);
        if (df < 0.55) c.lerp(c2.setHex(0x9c8f8c), (1 - smooth(0.3, 0.55, df)) * 0.8);
      }
      // 雪檐下露出蓝冰，背风处间断露出两层板岩
      if (drift[v] > 0) {
        const d = layer[v], k = drift[v], coast = y < 0;
        const pocket = vnoise(x * 1.25 + 0.53, z * 1.25) + 0.25 * vnoise(3 * x, 3 * z);
        const ledge = smooth(-0.065, 0.08, d) * smooth(0.28, 0.11, d);
        c.lerp(c2.setHex(0xeaf1fa), ledge * k);
        const ice = smooth(0.095, -0.045, d) * smooth(-0.57, -0.36, d);
        c.lerp(c2.setHex(0x98c4dd), ice * k * (0.68 + 0.3 * pocket));
        const rock = smooth(coast ? -0.08 : -0.71, 0.33, pocket) * smooth(-0.03, -0.115, d) * smooth(-0.52, -0.29, d);
        c.lerp(c2.setHex(d > -0.22 ? 0x737f99 : 0x626e89), rock * k * (coast ? 0.78 : 0.86));
      }
      if (y > SY + 0.1) { const sh = shade(x, z); if (sh > 0) c.lerp(c2.setHex(0x9195e1), sh * 0.69); }
      if (models?.sn2_ledge && z > -4.4 && z < -1.95 && y > 0.03) {
        for (const [cx, cy, cz, r] of contacts) {
          const d = Math.hypot((x - cx) * 0.76, (y - cy + r * 0.35) * 0.65, (z - cz) * 0.51) / r;
          if (d < 1.54) c.lerp(c2.setHex(0x626f8a), (1 - smooth(0.51, 1.54, d)) * 0.63);
        }
      }
      c.toArray(col, 3 * v);
    }

    // 按雪檐等高线切开坡面，沿用原来的法线；檐口上下分别着色
    const out = Array.from(pos), normals = Array.from(nrm.array), colors = Array.from(col);
    const faces = [], cuts = new Map();
    const split = (a, b, da, db) => {
      const key = Math.min(a, b) * count + Math.max(a, b);
      if (cuts.has(key)) return cuts.get(key);
      const id = out.length / 3, t = da / (da - db);
      const ice = pos[3 * a + 1] < 0 ? 0x84b9d2 : 0x718eae;
      const k = lerp(drift[a], drift[b], t);
      for (const tint of [ice, 0xd7e3f2]) {
        const rgb = c2.setHex(tint).toArray();
        for (let i = 0; i < 3; i++) {
          const mix = (arr) => lerp(arr[3 * a + i], arr[3 * b + i], t);
          out.push(mix(pos));
          normals.push(mix(nrm.array));
          colors.push(lerp(mix(col), rgb[i], k * 0.91));
        }
      }
      cuts.set(key, id);
      return id;
    };
    for (let i = 0; i < idx.length; i += 3) {
      const a = idx[i], b = idx[i + 1], c = idx[i + 2], y = pos[a * 3 + 1];
      const sea = y < 0;
      if (!(drift[a] || drift[b] || drift[c]) || (sea ? y > -0.08 : y < 0.6 || y > 1.5 || pos[a * 3 + 2] < -3.5)) {
        faces.push(a, b, c);
        continue;
      }
      const distance = (k) => pos[3 * k + 1] - level(pos[3 * k], pos[3 * k + 2], sea);
      const da = distance(a), db = distance(b), dc = distance(c);
      if ((da >= 0) === (db >= 0) && (da >= 0) === (dc >= 0)) {
        faces.push(a, b, c);
        continue;
      }
      const [u, v, w] = (db >= 0) === (dc >= 0) ? [a, b, c] : (dc >= 0) === (da >= 0) ? [b, c, a] : [c, a, b];
      const du = distance(u), p = split(u, v, du, distance(v)), q = split(u, w, du, distance(w));
      const top = du >= 0 ? 1 : 0, other = 1 - top;
      faces.push(u, p + top, q + top, p + other, v, w, p + other, w, q + other);
    }
    geo.setIndex(faces);
    geo.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute("glow", new THREE.BufferAttribute(new Float32Array(out.length / 3), 1));
    };
  }

  /* ---------------- 浅水 + 白浪：沿真正的水线（按角度从外往里找）铺一圈 */
  if (!finish) {
    const N = 200, C0 = [0, -0.7], shore = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      let r = 9;
      for (; r > 0; r -= 0.05) if (landH(C0[0] + ca * r, C0[1] + sa * r) > SY) break;
      let lo = r, hi = r + 0.05;
      for (let k = 0; k < 10; k++) { const m = (lo + hi) / 2; if (landH(C0[0] + ca * m, C0[1] + sa * m) > SY) lo = m; else hi = m; }
      shore.push([C0[0] + ca * lo, C0[1] + sa * lo, ca, sa]);
    }
    const band = (w0, w1, a0, a1, y, rgb) => {
      const pos = [], col = [], idx = [];
      shore.forEach(([x, z, nx, nz]) => {
        pos.push(x + nx * w0, y, z + nz * w0, x + nx * w1, y, z + nz * w1);
        col.push(...rgb, a0, ...rgb, a1);
      });
      for (let i = 0; i < N; i++) { const a = i * 2, b = ((i + 1) % N) * 2; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 4));
      g.setIndex(idx);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }));
      m.raycast = noRay;
      root.add(m);
      return m;
    };
    const shallow = band(-0.1, 1.5, 0.72, 0, SY + 0.004, [0.66, 0.88, 0.92]);
    shallow.renderOrder = 1;
    const foam = band(-0.06, 0.16, 0.9, 0, SY + 0.012, [1, 1, 1]);
    foam.renderOrder = 2;
    updaters.push((t) => { foam.material.opacity = 0.75 + Math.sin(t * 1.1) * 0.2; foam.scale.setScalar(1 + Math.sin(t * 1.1) * 0.004); });
    nightFns.push((k) => { shallow.material.color.setRGB(1, 1, 1).lerp(_c.setHex(0x40508a), k); foam.material.color.setRGB(1, 1, 1).lerp(_c.setHex(0x8e9ccc), k); });
  }

  /* ---------------- 码头：积雪的木板、两边挂着冰溜子，尽头一盏铁艺灯 */
  PIER.y = SY + 0.4;
  PIER.z0 = 4.4;
  for (let z = 3.6; z < 6; z += 0.02) if (heightAt(PIER.x, z) < PIER.y - 0.03) { PIER.z0 = z; break; }
  {
    const list = L("ground");
    const n = Math.round((PIER.z1 - PIER.z0 + 0.1) / 0.24);
    for (let i = 0; i < n; i++) {
      const z = PIER.z0 - 0.1 + (i + 0.5) * ((PIER.z1 - PIER.z0 + 0.1) / n);
      const thr = 0.2 + 0.16 * hash2(i, 3), side = hash2(i, 7) > 0.5 ? 1 : -1, wood = i % 2 ? 0xc49a6b : 0xb88b5d;
      G0(list, finish ? plank(.8,.06,.21,i) : new THREE.BoxGeometry(0.8, 0.06, 0.21, 8, 1, 1), finish ? wood : { face: (x, y, zz, nx, ny) => (ny > 0.5 && x * side > thr ? COL.snow : ny > 0.5 && x * side < -0.34 ? COL.snowB : wood) }, [PIER.x + ((i % 3) - 1) * 0.012, PIER.y - 0.03, z], [0, ((i % 2) - 0.5) * 0.03, 0]);
    }
    for (const sx of [-1, 1]) {
      G0(list, new THREE.BoxGeometry(0.06, 0.08, PIER.z1 - PIER.z0 + 0.1), 0x8f6a48, [PIER.x + sx * 0.4, PIER.y - 0.07, (PIER.z0 + PIER.z1) / 2]);
      // 纵梁底下挂着一排冰溜子
      for (let z = PIER.z0 + 0.15; z < PIER.z1 - 0.05; z += 0.13 + hash2(z * 9, sx) * 0.1) {
        const h = 0.06 + hash2(z * 7, sx * 3) * 0.13;
        G0(L("small"), new THREE.ConeGeometry(0.016, h, 5), 0xd4eef8, [PIER.x + sx * 0.4, PIER.y - 0.11 - h / 2, z], [Math.PI, 0, 0]);
      }
      for (let z = PIER.z0 + 0.45; z < PIER.z1 + 0.01; z += 0.85) {
        const zz = Math.min(z, PIER.z1 - 0.08);
        G0(L("small"), new THREE.CylinderGeometry(0.055, 0.065, 1.5, 8), 0x8a6446, [PIER.x + sx * 0.43, PIER.y - 0.62, zz]);
        G0(L("small"), dome(8, 3), COL.snow, [PIER.x + sx * 0.43, PIER.y + 0.13, zz], 0, [0.065, 0.05, 0.065]);
      }
    }
    // 点击用的整块桥面（看不见、不画）
    const hit = new THREE.Mesh(new THREE.BoxGeometry(PIER.half * 2 + 0.1, 0.04, PIER.z1 - PIER.z0 + 0.1), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.set(PIER.x, PIER.y - 0.02, (PIER.z0 + PIER.z1) / 2 - 0.05);
    hit.userData.what = "isleground";
    hit.name = "sn-pier-hit";
    root.add(hit);
    // 尽头：两根积雪的系船柱 + 一圈缆绳 + 铁艺灯
    for (const sx of [-1, 1]) {
      G0(L("small"), new THREE.CylinderGeometry(0.06, 0.06, 0.3, 8), 0x7a5a40, [PIER.x + sx * 0.43, PIER.y + 0.12, PIER.z1 - 0.08]);
      G0(L("small"), dome(8, 3), COL.snow, [PIER.x + sx * 0.43, PIER.y + 0.27, PIER.z1 - 0.08], 0, [0.07, 0.06, 0.07]);
    }
    G0(L("small"), new THREE.TorusGeometry(0.09, 0.025, 5, 14), 0xd9c08f, [PIER.x - 0.22, PIER.y + 0.02, PIER.z1 - 0.3], [Math.PI / 2, 0, 0]);
    const PL = at(PIER.x + 0.43, PIER.y, PIER.z1 - 0.55, 0, 0.9);
    const hy = lampPostParts(PL, L("small"), 1.1);
    halo(PL.to(0, hy, 0), 0.95);
    block(PIER.x + 0.43, PIER.z1 - 0.55, 0.12);
  }
  const deckY = PIER.y;

  /* ---------------- 冰湖：冰面着色器网格（围着冰洞一圈圈往外铺到岸边）+ 冰洞（深色的水、冰壁、碎冰） */
  {
    const NA = 120, RINGS = [0, 0.05, 0.14, 0.28, 0.45, 0.62, 0.78, 0.9, 0.97, 1.0];
    const R = [];
    for (let i = 0; i < NA; i++) {
      const a = (i / NA) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      let r = HOLE_R + 0.05;
      while (r < 4 && T.lakeSD(HOLE.x + ca * r, HOLE.z + sa * r) < 0.07) r += 0.04;
      let lo = r - 0.04, hi = r;
      for (let k = 0; k < 8; k++) { const m = (lo + hi) / 2; if (T.lakeSD(HOLE.x + ca * m, HOLE.z + sa * m) < 0.07) lo = m; else hi = m; }
      R.push(lo);
    }
    const pos = [], edge = [], idx = [];
    for (let k = 0; k < RINGS.length; k++) for (let i = 0; i < NA; i++) {
      const a = (i / NA) * Math.PI * 2, r = HOLE_R + (R[i] - HOLE_R) * RINGS[k], x = HOLE.x + Math.cos(a) * r, z = HOLE.z + Math.sin(a) * r;
      pos.push(x, ICE_Y, z);
      edge.push(clamp01(-T.lakeSD(x, z) / 0.75));
    }
    for (let k = 0; k < RINGS.length - 1; k++) for (let i = 0; i < NA; i++) {
      const i1 = (i + 1) % NA, a = k * NA + i, b = k * NA + i1, c = (k + 1) * NA + i, d = (k + 1) * NA + i1;
      idx.push(a, b, c, b, d, c);
    }
    const offset = pos.length / 3;
    for (let j = 0; j <= 90; j++) {
      const z = 0.21 + (4.99 * j) / 90;
      for (let i = 0; i <= 12; i++) {
        const u = i / 6 - 1,
          x = T.brookX(z) + u * (T.brookW(z) + 0.073);
        pos.push(x, T.brookY(z) + 0.003, z);
        edge.push(clamp01((1 - Math.abs(u)) * 1.52 + 0.6 * smooth(0.67, 0.21, z)));
        const b = offset + j * 13 + i;
        if (i && j) idx.push(b - 14, b - 1, b - 13, b - 13, b - 1, b);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aEdge", new THREE.Float32BufferAttribute(edge, 1));
    g.setIndex(idx);
    g.computeBoundingSphere();
    const ice = new THREE.Mesh(g, iceMat(U.ice, finish));
    ice.renderOrder = 1;
    ice.userData.what = "isleground";
    ice.name = "sn-ice";
    root.add(ice);
    nightFns.push((k) => { U.ice.uNight.value = k; });
    updaters.push((t) => { U.ice.uT.value = t; });
    // 冰洞：往里看的冰壁（翻面）+ 深色的水 + 一圈碎冰和雪
    const F = L("icefishFine"), M = L("icefish");
    F.push(insideOut(part(new THREE.CylinderGeometry(HOLE_R, HOLE_R * 0.96, 0.12, 22, 1, true), (x, y) => (y > 0.03 ? 0xd8f2fb : 0x8fcde4), [HOLE.x, ICE_Y - 0.06, HOLE.z])));
    F.push(part(new THREE.CircleGeometry(HOLE_R * 0.97, 22), (x, y) => (Math.hypot(x, y) > 0.22 ? 0x2f7d98 : 0x1d5872), [HOLE.x, ICE_Y - 0.075, HOLE.z], [-Math.PI / 2, 0, 0]));
    for (const [a, rr, s] of [[0.4, 0.07, 0.07], [1.25, 0.1, 0.05], [2.3, 0.06, 0.06], [3.6, 0.12, 0.045], [4.4, 0.07, 0.065], [5.5, 0.1, 0.05]]) {
      G0(M, softRock(s, 30 + a * 7, 0.5, 7), (x, y, z, ny) => (ny > 0.5 ? 0xf3f8fd : 0xbfe6f4), [HOLE.x + Math.cos(a) * (HOLE_R + rr), ICE_Y + 0.008, HOLE.z + Math.sin(a) * (HOLE_R + rr)], a * 2, [1.3, 1, 0.9]);
    }
    for (const [a, s] of [[2.8, 0.16], [3.5, 0.13], [4.1, 0.15], [-0.4, 0.12]]) G0(M, dome(10, 4), snowCol, [HOLE.x + Math.cos(a) * (HOLE_R + 0.17), ICE_Y - 0.01, HOLE.z + Math.sin(a) * (HOLE_R + 0.17)], -a, [s * 1.5, s * 0.4, s]);
  }
  // 冰钓的小摊：三脚凳、装着鱼的小铁桶、插在冰上的冰钻、小保温壶
  const iceSpots = {};
  {
    const M = L("icefish"), y = ICE_Y;
    const SP = at(HOLE.x - 0.5, y, HOLE.z - 0.42, 0.4);
    SP(M, new THREE.CylinderGeometry(0.15, 0.14, 0.05, 12), COL.red, [0, 0.32, 0]);
    SP(M, new THREE.CylinderGeometry(0.152, 0.152, 0.015, 12), COL.white, [0, 0.35, 0]);
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; SP(M, new THREE.CylinderGeometry(0.016, 0.02, 0.33, 5), COL.woodD, [Math.cos(a) * 0.09, 0.15, Math.sin(a) * 0.09], [-Math.sin(a) * 0.22, 0, Math.cos(a) * 0.22]); }
    block(HOLE.x - 0.5, HOLE.z - 0.42, 0.15);
    const BP = at(HOLE.x + 0.48, y, HOLE.z - 0.36, -0.3);
    BP(M, new THREE.CylinderGeometry(0.12, 0.1, 0.2, 12, 1, true), 0x6fa3c9, [0, 0.1, 0]);
    BP(M, new THREE.CylinderGeometry(0.1, 0.1, 0.01, 12), 0x2f6f88, [0, 0.16, 0]);
    BP(M, new THREE.TorusGeometry(0.12, 0.008, 4, 12, Math.PI), 0x8a95a5, [0, 0.2, 0], [0, 0, 0]);
    BP(M, new THREE.ConeGeometry(0.04, 0.08, 4), 0xf2a65a, [0.03, 0.2, 0.0], [0.4, 0, 0.5], [1, 1, 0.35]); // 露出来的一条鱼尾巴
    block(HOLE.x + 0.48, HOLE.z - 0.36, 0.14);
    const AP = at(HOLE.x + 0.5, y, HOLE.z + 0.3, 0.6);
    AP(M, new THREE.CylinderGeometry(0.012, 0.012, 0.55, 6), 0x9aa4b4, [0, 0.27, 0], [0.12, 0, 0.08]);
    AP(M, new THREE.CylinderGeometry(0.014, 0.014, 0.28, 6), COL.red, [0.02, 0.53, 0.035], [0.12, 0, Math.PI / 2]);
    AP(M, new THREE.CylinderGeometry(0.04, 0.012, 0.12, 6), 0x9aa4b4, [-0.005, 0.02, -0.005]);
    block(HOLE.x + 0.5, HOLE.z + 0.3, 0.09);
    // 保温壶 + 一个小杯子（放在凳子旁边）
    const TP = at(HOLE.x - 0.28, y, HOLE.z - 0.62, 0);
    TP(M, new THREE.CylinderGeometry(0.04, 0.04, 0.17, 10), COL.teal, [0, 0.085, 0]);
    TP(M, new THREE.CylinderGeometry(0.042, 0.042, 0.04, 10), COL.white, [0, 0.19, 0]);
    iceSpots.stand = new THREE.Vector3(HOLE.x - 0.62, 0, HOLE.z + 0.22);
  }
  // 湖边：几小撮雪堆 + 两丛冻住的香蒲（芦苇）；前面和左边留着空，方便走上冰面
  {
    const rim = (a, off = 0.05) => {
      let r = 0.4;
      while (r < 4 && T.lakeSD(LAKE_C.x + Math.cos(a) * r, LAKE_C.z + Math.sin(a) * r) < 0.04) r += 0.03;
      return [LAKE_C.x + Math.cos(a) * (r + off), LAKE_C.z + Math.sin(a) * (r + off)];
    };
    [[-2.15, 0.22], [-2.0, 0.14], [-1.3, 0.2], [-1.12, 0.13], [-0.55, 0.24], [-0.4, 0.15], [0.25, 0.18], [0.42, 0.13], [2.55, 0.17], [2.72, 0.12]].forEach(([a, s], i) => {
      const [x, z] = rim(a, 0.06 + s * 0.3);
      G0(L("big"), dome(12, 5), snowCol, [x, gy(x, z) - 0.02, z], -a, [s * 1.8, s * 0.45, s * 1.1]);
      block(x, z, s * 1.2, 0.35);
    });
    for (const [a, n, seed] of [[0.75, 6, 2], [2.95, 5, 3]]) {
      const [cx, cz] = rim(a, 0.12);
      for (let k = 0; k < n; k++) {
        const x = cx + (hash2(k, seed) - 0.5) * 0.36, z = cz + (hash2(seed, k) - 0.5) * 0.3, h = 0.38 + hash2(k * 3, seed) * 0.3, y = gy(x, z);
        const lean = [(hash2(k, 9) - 0.5) * 0.3, 0, (hash2(9, k) - 0.5) * 0.3];
        const RP = at(x, y, z, k * 1.3);
        RP(L("small"), new THREE.CylinderGeometry(0.007, 0.009, h, 4), 0xb59a6a, [0, h / 2, 0], lean);
        if (k % 3 !== 2) {
          RP(L("small"), new THREE.CylinderGeometry(0.024, 0.024, 0.1, 7), 0x6e4630, [lean[2] * -h, h - 0.04, lean[0] * h], lean);
          RP(L("small"), dome(6, 2), COL.snow, [lean[2] * -h, h + 0.01, lean[0] * h], lean, [0.03, 0.025, 0.03]);
        } else RP(L("small"), new THREE.ConeGeometry(0.02, h * 0.9, 3), 0xc9b58a, [0.02, h * 0.45, 0], [0.25, 0, 0.3], [1, 1, 0.25]);
      }
      block(cx, cz, 0.2, 0.3);
    }
  }

  /* ---------------- 上山的坡道：半埋的原木台阶 + 一边一排拉着绳子的小木桩 */
  {
    for (let s = 0.28; s < T.RL - 0.16; s += 0.238) {
      const p = T.ramp.at(s), y = T.rampY(s);
      const P = at(p.x, y, p.z, Math.atan2(p.tx, p.tz));
      const rise = T.rampY(s+.12)-T.rampY(s-.12);
      P(L("ground"),plank(.91,.08+rise,.25,s),0x854431,[0,-.054-rise/2,0]);
      P(L("ground"),plank(.86,.025,.186,s+2),0xb97b4e,[0,-.006,0]);
      P(L("ground"), new THREE.CylinderGeometry(0.045, 0.045, 0.92, 7), logCol, [0, -0.012, 0], [0, 0, Math.PI / 2]);
      if (models?.sn2_step) P(L("groundFine"), models.sn2_step, "keep", [0, 0, 0], Math.floor(s * 3) % 2 * Math.PI);
      else P(L("groundFine"), new THREE.BoxGeometry(0.7, 0.012, 0.05), COL.snow, [0.03, 0.03, -0.012]);
    }
    for (const side of [-1, 1]) {
      const tops = [];
      for (let s = 0.15; s < T.RL - 0.05; s += 0.62) {
        const p = T.ramp.at(s), x = p.x - p.tz * side * 0.58, z = p.z + p.tx * side * 0.58, y = Math.max(gy(x, z), T.rampY(s) - 0.25);
        G0(L("small"), new THREE.CylinderGeometry(0.041, 0.052, 0.88, 6), COL.woodD, [x, y + 0.01, z]);
        G0(L("small"), dome(6, 3), COL.snow, [x, y + 0.45, z], 0, [0.04, 0.035, 0.04]);
        tops.push(new THREE.Vector3(x, y + 0.38, z));
      }
      for (let i = 0; i < tops.length - 1; i++) {
        const a = tops[i], b = tops[i + 1], m = a.clone().lerp(b, 0.5); m.y -= 0.07;
        G0(L("small"), new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 6, 0.011, 4), 0xd9c08f);
      }
    }
  }

  /* ---------------- 山顶：雪橇道起点的小红屋 + 起点门 + 停着的雪橇；道两边插着小彩旗 */
  const sledSpots = {};
  {
    const y0 = gy(HUT.x, HUT.z);
    const P = at(HUT.x, y0, HUT.z, HUT.rot, 1.76), M = L("sled"), F = L("sledFine");
    // 北欧红色小木屋（法伦红竖木板墙 + 白色转角板 + 白框窗 + 积雪的两坡顶）
    const W = 0.95, D = 0.78, WH = 0.8, half = D / 2 + 0.02, Hr = 0.42, kk = Hr / half, B = half + 0.17;
    P(M, new THREE.BoxGeometry(W + 0.06, 0.08, D + 0.06), COL.stoneD, [0, 0.02, 0]);
    P(M, new THREE.BoxGeometry(W, WH, D, 10, 1, 8), { face: (x, y, z, nx) => (Math.floor((Math.abs(nx) > 0.5 ? z : x) * 11 + 20) % 2 ? 0xb8392f : 0xa83229) }, [0, 0.06 + WH / 2, 0]);
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P(M, new THREE.BoxGeometry(0.06, WH, 0.06), COL.white, [x * W / 2, 0.06 + WH / 2, z * D / 2]);
    const gsh = new THREE.Shape(); gsh.moveTo(-half, 0); gsh.lineTo(half, 0); gsh.lineTo(0, Hr); gsh.closePath();
    for (const sx of [-1, 1]) P(M, new THREE.ExtrudeGeometry(gsh, { depth: 0.04, bevelEnabled: false }), 0xb8392f, [sx * (W / 2 - 0.02) - 0.02, 0.06 + WH, 0], [0, Math.PI / 2, 0]);
    if (models?.sn2_roof_hut) P(M, models.sn2_roof_hut, "keep", [0, 0.06 + WH - kk * 0.17, 0]);
    else snowRoof(P, M, { y: 0.06 + WH - kk * 0.17, B, H: kk * B, L: W + 0.24, roof: 0x4a2f25, th: 0.06, snowTh: 0.09, lip: 0.06, lumps: [[0.15, 0.5, 0.1]], icicles: { list: L("small"), len: 0.08, seed: 3 } });
    // 门（白框 + 深红门 + 小心形窗）+ 侧面一扇小窗
    P(M, new THREE.BoxGeometry(0.32, 0.71, 0.03), COL.white, [-0.18, 0.06 + 0.355, D / 2 + 0.01]);
    P(M, new THREE.BoxGeometry(0.25, 0.705, 0.035), 0x7a2a22, [-0.18, 0.06 + 0.355, D / 2 + 0.015]);
    P(F, new THREE.SphereGeometry(0.02, 6, 4), COL.gold, [-0.1, 0.38, D / 2 + 0.04]);
    P(M, new THREE.BoxGeometry(0.24, 0.24, 0.03), COL.white, [0.24, 0.06 + 0.4, D / 2 + 0.01]);
    P(M, new THREE.BoxGeometry(0.18, 0.18, 0.035), COL.warm, [0.24, 0.06 + 0.4, D / 2 + 0.014], 0, 1, 1);
    P(F, new THREE.BoxGeometry(0.02, 0.18, 0.04), COL.white, [0.24, 0.06 + 0.4, D / 2 + 0.016]);
    P(F, new THREE.BoxGeometry(0.18, 0.02, 0.04), COL.white, [0.24, 0.06 + 0.4, D / 2 + 0.016]);
    halo(P.to(0.24, 0.46, D / 2 + 0.08), 0.6);
    P(M, new THREE.BoxGeometry(0.3, 0.05, 0.08), COL.white, [0.24, 0.06 + 0.26, D / 2 + 0.04]);
    P(M, dome(8, 3), snowCol, [0.24, 0.06 + 0.285, D / 2 + 0.04], 0, [0.14, 0.04, 0.04]);
    P(M,new THREE.CircleGeometry(.072,12),COL.gold,[-.18,.57,D/2+.036],0,1,1.32);
    P(F,new THREE.BoxGeometry(.012,.15,.01),COL.woodD,[-.18,.57,D/2+.04]);
    P(F,new THREE.BoxGeometry(.15,.012,.01),COL.woodD,[-.18,.57,D/2+.04]);
    halo(P.to(-.18,.57,D/2+.06),.83);
    // 门口的小旗杆（三角旗）
    P(M, new THREE.CylinderGeometry(0.016, 0.018, 1.25, 6), COL.white, [-W / 2 - 0.16, 0.62, D / 2 - 0.05]);
    P(M, new THREE.SphereGeometry(0.035, 8, 6), COL.gold, [-W / 2 - 0.16, 1.26, D / 2 - 0.05]);
    P(M, new THREE.ConeGeometry(0.09, 0.3, 3), COL.red, [-W / 2 - 0.0, 1.1, D / 2 - 0.05], [0, 0, -Math.PI / 2], [1, 1, 0.15]);
    // 靠在墙边立着的一副雪橇
    sledParts(P, M, 0.95, [W / 2 + 0.12, 0.33, 0.12], 0);
    { const w = P.to(0, 0, 0); block(w.x, w.z, 0.81); }
    { const w = P.to(-W / 2 - 0.16, 0, D / 2 - 0.05); block(w.x, w.z, 0.08); }
    // 起点门：两根红白条纹的杆子 + 一条格子横幅
    const s0 = T.run.at(0.35), ry0 = Math.atan2(s0.tx, s0.tz);
    const GP = at(s0.x, T.runY(0.35), s0.z, ry0);
    for (const sx of [-1, 1]) {
      GP(M, new THREE.CylinderGeometry(0.03, 0.035, 1.25, 7, 6), (x, y) => (Math.floor((y + 1) * 6) % 2 ? COL.red : COL.white), [sx * 0.58, 0.62, 0]);
      GP(M, new THREE.SphereGeometry(0.05, 8, 6), COL.gold, [sx * 0.58, 1.27, 0]);
      const w = GP.to(sx * 0.58, 0, 0); block(w.x, w.z, 0.08);
    }
    GP(M, new THREE.BoxGeometry(1.12, 0.2, 0.02, 10, 2, 1), { face: (x, y) => ((Math.floor((x + 1) * 9) + (y > 1.05 ? 1 : 0)) % 2 ? COL.white : COL.red) }, [0, 1.05, 0]);
    // Follow the crest of each bank. Leave the start and landing open.
    for (const side of [-1, 1]) {
      const rail = [];
      for (let i = 0; i <= 32; i++) {
        const p = T.run.at(lerp(0.78, T.UL - 0.79, i / 32));
        const x = p.x + side * 0.45 * p.tz,
          z = p.z - side * 0.45 * p.tx;
        const y = gy(x, z);
        rail.push(new THREE.Vector3(x, y + 0.116, z));
        if (!(i % 4)) {
          G0(M, new THREE.CylinderGeometry(0.042, 0.049, 0.34, 7), COL.redD, [x, y + 0.04, z]);
          G0(M, dome(7, 2), COL.snow, [x, y + 0.21, z], 0, [0.063, 0.04, 0.063]);
        }
      }
      G0(M, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail), 40, 0.047, 7), 0xe32a20);
    }
    // 道两边的小彩旗
    let fi = 0;
    for (let s = 1.2; s < T.UL - 0.6; s += 0.85) {
      const p = T.run.at(s), r = T.runY(s);
      for (const side of [-1, 1]) {
        const x = p.x - p.tz * side * 0.58, z = p.z + p.tx * side * 0.58, y = Math.max(gy(x, z), r);
        const c = [COL.red, COL.gold, 0x4f8fd8, COL.white][fi++ % 4];
        G0(L("sledFine"), new THREE.CylinderGeometry(0.018, 0.018, 0.67, 5), COL.woodD, [x, y + 0.27, z]);
        G0(L("sledFine"), new THREE.ConeGeometry(0.105, 0.25, 3), c, [x + 0.12, y + 0.53, z], [0, 0, -Math.PI / 2], [1, 1, 0.2]);
      }
    }
    sledSpots.top = (() => { const p = T.run.at(0.55); return new THREE.Vector3(p.x - p.tz * 0.85, 0, p.z + p.tx * 0.85); })();
    sledSpots.reindeer = (() => { const p = T.run.at(0.5); return new THREE.Vector3(p.x + p.tz * 1.05, 0, p.z - p.tx * 1.05); })();
  }

  /* ---------------- 看极光的长椅：朝着后面的海；毛毯、保温壶、旁边一架小望远镜和一盏雪球灯 */
  const benchSpots = {};
  {
    const y0 = gy(BENCH.x, BENCH.z);
    const P = at(BENCH.x, y0, BENCH.z, Math.PI), M = L("bench"), F = L("benchFine");
    for (const sx of [-1, 1]) {
      P(M, new THREE.BoxGeometry(0.06, 0.42, 0.06), COL.woodD, [sx * 0.5, 0.21, 0.12]);
      P(M, new THREE.BoxGeometry(0.06, 0.82, 0.06), COL.woodD, [sx * 0.5, 0.41, -0.14], [-0.12, 0, 0]);
      P(M, new THREE.BoxGeometry(0.06, 0.05, 0.36), COL.woodD, [sx * 0.5, 0.62, 0.0]);
    }
    for (let i = 0; i < 3; i++) P(M, new THREE.BoxGeometry(1.14, 0.04, 0.1), i % 2 ? COL.red : COL.redD, [0, 0.43, 0.13 - i * 0.12]);
    for (let i = 0; i < 2; i++) P(M, new THREE.BoxGeometry(1.14, 0.1, 0.035), i % 2 ? COL.red : COL.redD, [0, 0.62 + i * 0.15, -0.16 - i * 0.02], [-0.12, 0, 0]);
    P(M, new THREE.BoxGeometry(1.16, 0.05, 0.08), COL.snow, [0, 0.82, -0.185], [-0.12, 0, 0]); // 椅背顶上的雪
    P(M, dome(8, 3), COL.snow, [-0.42, 0.45, 0.05], 0, [0.12, 0.04, 0.1]);
    // 搭在椅子上的格子毛毯
    P(M, new THREE.BoxGeometry(0.4, 0.03, 0.34, 6, 1, 6), { face: (x, y, z) => ((Math.floor((x + 1) * 15) + Math.floor((z + 1) * 15)) % 2 ? 0xe8e0d0 : 0x3f6fa8) }, [0.22, 0.465, 0.03]);
    P(M, new THREE.BoxGeometry(0.4, 0.3, 0.025, 6, 4, 1), { face: (x, y) => ((Math.floor((x + 1) * 15) + Math.floor((y + 1) * 15)) % 2 ? 0xe8e0d0 : 0x3f6fa8) }, [0.22, 0.32, 0.2], [0.08, 0, 0]);
    // 保温壶 + 两个杯子
    P(M, new THREE.CylinderGeometry(0.045, 0.045, 0.2, 10), COL.red, [-0.18, 0.55, 0.06]);
    P(M, new THREE.CylinderGeometry(0.048, 0.048, 0.04, 10), COL.white, [-0.18, 0.67, 0.06]);
    for (const x of [-0.04, 0.04]) P(F, new THREE.CylinderGeometry(0.03, 0.026, 0.06, 10), COL.cream, [x, 0.48, 0.12]);
    // 小望远镜（三脚架 + 黄铜镜筒，朝着天上）
    const TP = at(...P.to(0.82, 0, 0.12).toArray(), Math.PI);
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; TP(M, new THREE.CylinderGeometry(0.012, 0.016, 0.72, 5), COL.woodD, [Math.cos(a) * 0.12, 0.34, Math.sin(a) * 0.12], [-Math.sin(a) * 0.18, 0, Math.cos(a) * 0.18]); }
    TP(M, new THREE.CylinderGeometry(0.035, 0.05, 0.5, 10), COL.gold, [0, 0.82, 0.05], [0.9, 0, 0]);
    TP(M, new THREE.CylinderGeometry(0.055, 0.055, 0.05, 10), 0x8a6a3a, [0, 0.98, 0.25], [0.9, 0, 0]);
    { const w = TP.to(0, 0, 0); block(w.x, w.z, 0.16); }
    // 雪球灯
    const LP = at(...(() => { const w = P.to(-0.82, 0, 0.1); return [w.x, gy(w.x, w.z), w.z]; })(), 0);
    halo(LP.to(0, snowLanternParts(LP, L("small"), 1), 0), 0.75);
    for (const sx of [-0.3, 0.3]) { const w = P.to(sx, 0, 0); block(w.x, w.z, 0.3); }
    { const w = P.to(-0.82, 0, 0.1); block(w.x, w.z, 0.18); }
    benchSpots.stand = P.to(0, 0, -0.62);
  }

  /* ---------------- 热可可小木屋：原木墙 + 积雪的屋顶 + 冰溜子 + 烟囱；红门、暖黄的窗户、门口的小招牌 */
  const tagged = [], cabinSpots = {};
  let chimneyTop = null;
  {
    const W = 2.0, D = 1.5, WH = 1.0, LR = 0.072;
    const y0 = gy(CABIN.x, CABIN.z);
    const P = at(CABIN.x, y0, CABIN.z, CABIN.rot), M = L("cabin"), F = L("cabinFine");
    if (models?.sn3_lodge) {
      for (const { geometry, matrix, map, paper } of models.sn3_lodge) {
        const mat = toon(0xffffff, { map });
        if (paper) {
          mat.emissive.setHex(0xff962b);
          nightFns.push(k => { mat.emissiveIntensity = 0.28 + k * 1.32; });
        }
        const mesh = new THREE.Mesh(geometry, mat);
        mesh.applyMatrix4(matrix);
        mesh.applyMatrix4(P.M);
        mesh.name = paper ? "sn3_windows" : "sn3_lodge";
        mesh.userData.what = "sn:cabin";
        root.add(mesh);
        tagged.push(mesh);
      }
      chimneyTop = P.to(-0.92, 3.74, -0.56);
      for (const dx of [-0.8, 0.8]) halo(P.to(dx, 0.93, 1.22), 1.7);
      halo(P.to(0, 2.24, 1.34), 1.4);
    } else {
      // Preserve the lodge footprint and full-height door in the procedural fallback.
      const P = at(CABIN.x, y0, CABIN.z, CABIN.rot);
      P.M.scale(new THREE.Vector3(1.18, 1.57, 1.17));
      P(M, new THREE.BoxGeometry(W + 0.12, 0.16, D + 0.12), { face: (x, y, z) => (Math.floor(x * 4 + 9) + Math.floor(z * 4 + 9)) % 2 ? COL.stoneD : COL.stone }, [0, 0.04, 0]);
      P(M, new THREE.BoxGeometry(W - 0.04, WH, D - 0.04), 0x6b4530, [0, 0.12 + WH / 2, 0]); // 墙里面填实（木头之间不透光）
      // 原木：前后墙和两侧的木头一层一层错开，四个角伸出来一截（"十字角"）
      {
        const rows = 7, dy = (WH - 0.02) / rows;
        for (let i = 0; i < rows; i++) {
          const y = 0.12 + LR + i * dy;
          const lc = (x, yy, z, ny) => (Math.abs(ny) > 0.9 ? COL.logEnd : i % 2 ? COL.log : COL.log2);
          for (const sz of [-1, 1]) P(M, new THREE.CylinderGeometry(LR, LR, W + 0.26, 8), lc, [0, y, sz * (D / 2)], [0, 0, Math.PI / 2]);
          for (const sx of [-1, 1]) P(M, new THREE.CylinderGeometry(LR, LR, D + 0.26, 8), lc, [sx * (W / 2), y + dy / 2, 0], [Math.PI / 2, 0, 0]);
        }
      }
      // 两侧山墙：红色竖木板 + 白边 + 一个小圆窗
      const top = 0.12 + WH, Hr = 0.7, half = D / 2 + LR, kk = Hr / half, B = half + 0.22, H = kk * B, ey = top - kk * 0.22, RH = top + Hr;
      const sh = new THREE.Shape(); sh.moveTo(-half, 0); sh.lineTo(half, 0); sh.lineTo(0, Hr); sh.closePath();
      for (const sx of [-1, 1]) {
        P(M, new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), COL.red, [sx * (W / 2 + 0.03) - 0.025, top, 0], [0, Math.PI / 2, 0]);
        P(F, new THREE.CylinderGeometry(0.11, 0.11, 0.06, 14), COL.white, [sx * (W / 2 + 0.07), top + 0.24, 0], [0, 0, Math.PI / 2]);
        P(F, new THREE.CylinderGeometry(0.075, 0.075, 0.07, 14), COL.warm, [sx * (W / 2 + 0.075), top + 0.24, 0], [0, 0, Math.PI / 2], 1, 1);
        for (const k of [-1, 1]) P(F, new THREE.BoxGeometry(0.03, 0.03, Math.hypot(half, Hr) + 0.02), COL.white, [sx * (W / 2 + 0.065), top + Hr / 2, (k * half) / 2], [-k * Math.atan2(Hr, half), 0, 0]);
        halo(P.to(sx * (W / 2 + 0.12), top + 0.24, 0), 0.55);
      }
      // 屋顶：两坡深色木板 + 上面厚厚一层雪（檐口圆圆地鼓出来）+ 屋脊的雪 + 几坨雪包 + 冰溜子
      const RL = W + 0.5;
      snowRoof(P, M, { y: ey, B, H, L: RL, roof: 0x5a3a2a, th: 0.08, snowTh: 0.12, lip: 0.08, lumps: [[-0.55, 0.45, 0.16], [0.2, 0.62, 0.12], [0.75, 0.38, 0.13]], icicles: { list: L("small"), len: 0.15, seed: 1 } });
      // 烟囱：石头砌的，顶上一顶雪帽
      const chx = 0.58, chz = -0.2, chy0 = top + Hr * (1 - Math.abs(chz) / half) - 0.1;
      {
        P(M, new THREE.BoxGeometry(0.28, 0.62, 0.28, 1, 4, 1), { face: (x, y) => (Math.floor((y + 1) * 6.5) % 2 ? COL.stone : COL.stoneD) }, [chx, chy0 + 0.31, chz]);
        P(M, new THREE.BoxGeometry(0.34, 0.06, 0.34), COL.stoneD, [chx, chy0 + 0.64, chz]);
        P(M, dome(10, 3), snowCol, [chx, chy0 + 0.66, chz], 0, [0.17, 0.08, 0.17]);
        P(M, new THREE.CylinderGeometry(0.07, 0.07, 0.04, 10), 0x2a2224, [chx, chy0 + 0.68, chz + 0.0]);
      }
      chimneyTop = P.to(chx, chy0 + 0.72, chz);
      // 正面：红门（白框 + 圆窗 + 花环）、两扇暖黄的窗（白框 + 红百叶 + 窗台上的小雪堆）
      const fz = D / 2 + LR + 0.01;
      {
        P(M, new THREE.BoxGeometry(0.54, 0.86, 0.04), COL.white, [0, 0.12 + 0.43, fz]);
        P(M, new THREE.BoxGeometry(0.44, 0.8, 0.05), COL.red, [0, 0.12 + 0.4, fz + 0.01]);
        for (let k = -1; k <= 1; k += 2) P(F, new THREE.BoxGeometry(0.012, 0.66, 0.055), COL.redD, [k * 0.11, 0.12 + 0.36, fz + 0.012]);
      }
      P(F, new THREE.CylinderGeometry(0.075, 0.075, 0.055, 14), COL.warm, [0, 0.12 + 0.62, fz + 0.015], [Math.PI / 2, 0, 0], 1, 1);
      P(F, new THREE.SphereGeometry(0.022, 6, 4), COL.gold, [0.15, 0.12 + 0.4, fz + 0.05]);
      P(M, new THREE.TorusGeometry(0.1, 0.035, 6, 16), 0x2f7a4c, [0, 0.12 + 0.62, fz + 0.06]);
      P(F, new THREE.SphereGeometry(0.03, 6, 4), COL.red, [0, 0.12 + 0.52, fz + 0.08], 0, [1.6, 1, 0.6]);
      for (const k of [-1, 1]) P(F, new THREE.SphereGeometry(0.018, 6, 4), COL.red, [k * 0.075, 0.12 + 0.68, fz + 0.08]);
      // 门口的台阶（半截原木）+ 门前一块小地垫
      P(M, new THREE.CylinderGeometry(0.08, 0.08, 0.62, 8), logCol, [0, 0.07, fz + 0.16], [0, 0, Math.PI / 2], [1, 1, 1.6]);
      P(F, new THREE.BoxGeometry(0.46, 0.012, 0.26, 4, 1, 1), { face: (x) => (Math.floor((x + 1) * 12) % 2 ? COL.red : COL.white) }, [0, 0.006, fz + 0.42]);
      for (const wx of [-0.62, 0.62]) {
        P(M, new THREE.BoxGeometry(0.42, 0.42, 0.04), COL.white, [wx, 0.12 + 0.55, fz]);
        P(M, new THREE.BoxGeometry(0.34, 0.34, 0.045), COL.warm, [wx, 0.12 + 0.55, fz + 0.004], 0, 1, 1);
        P(F, new THREE.BoxGeometry(0.03, 0.34, 0.05), COL.white, [wx, 0.12 + 0.55, fz + 0.008]);
        P(F, new THREE.BoxGeometry(0.34, 0.03, 0.05), COL.white, [wx, 0.12 + 0.55, fz + 0.008]);
        {
          for (const k of [-1, 1]) {
            P(M, new THREE.BoxGeometry(0.15, 0.44, 0.03), COL.red, [wx + k * 0.3, 0.12 + 0.55, fz + 0.01]);
            for (let j = 0; j < 4; j++) P(F, new THREE.BoxGeometry(0.11, 0.012, 0.035), COL.redD, [wx + k * 0.3, 0.12 + 0.4 + j * 0.1, fz + 0.012]);
          }
          P(M, new THREE.BoxGeometry(0.48, 0.06, 0.12), COL.white, [wx, 0.12 + 0.31, fz + 0.05]);
          P(M, dome(10, 3), snowCol, [wx, 0.12 + 0.34, fz + 0.05], 0, [0.23, 0.05, 0.065]);
        }
        for (const k of [-0.12, 0.05, 0.15]) P(F, new THREE.ConeGeometry(0.03, 0.08, 5), COL.fir, [wx + k, 0.12 + 0.38, fz + 0.06]);
        halo(P.to(wx, 0.12 + 0.55, fz + 0.1), 0.75);
      }
      // 门边的挂牌：一块圆木牌上画着一杯冒热气的可可
      const sy = 0.12 + 0.62;
      P(M, new THREE.BoxGeometry(0.03, 0.03, 0.22), COL.iron, [0.38, sy + 0.17, fz + 0.1]);
      for (const k of [-0.07, 0.07]) P(F, new THREE.CylinderGeometry(0.004, 0.004, 0.08, 3), COL.iron, [0.38 + k, sy + 0.12, fz + 0.2]);
      P(M, new THREE.CylinderGeometry(0.15, 0.15, 0.035, 16), COL.woodL, [0.38, sy, fz + 0.2], [Math.PI / 2, 0, 0]);
      P(F, new THREE.BoxGeometry(0.1, 0.09, 0.012), COL.white, [0.37, sy - 0.02, fz + 0.222]);
      P(F, new THREE.BoxGeometry(0.08, 0.02, 0.014), 0x7a4a30, [0.37, sy + 0.015, fz + 0.224]);
      P(F, new THREE.TorusGeometry(0.025, 0.008, 4, 8), COL.white, [0.43, sy - 0.02, fz + 0.222]);
      for (const k of [-0.02, 0.02]) P(F, new THREE.BoxGeometry(0.01, 0.05, 0.012), 0xc9b9a0, [0.37 + k, sy + 0.07, fz + 0.222], [0, 0, k * 8]);
      // 门边的壁灯
      P(M, new THREE.BoxGeometry(0.1, 0.14, 0.1), 0xffe0a0, [-0.36, 0.12 + 0.72, fz + 0.06], 0, 1, 1.2);
      P(M, new THREE.ConeGeometry(0.09, 0.07, 4), COL.iron, [-0.36, 0.12 + 0.82, fz + 0.06], Math.PI / 4);
      halo(P.to(-0.36, 0.12 + 0.72, fz + 0.12), 0.7);
      // 左边：码好的柴火堆（一个个木头圆面朝外）+ 小棚顶
      for (let r = 0; r < 4; r++) for (let k = 0; k < 5 - (r % 2); k++) P(M, new THREE.CylinderGeometry(0.065, 0.065, 0.5, 7), logCol, [-W / 2 - 0.22, 0.14 + r * 0.115, -0.5 + k * 0.135 + (r % 2) * 0.067], [Math.PI / 2, 0, 0]);
      P(M, new THREE.BoxGeometry(0.42, 0.04, 0.82), 0x5a3a2a, [-W / 2 - 0.2, 0.68, -0.23], [0, 0, 0.25]);
      P(M, new THREE.BoxGeometry(0.44, 0.06, 0.8), (x, y, z, ny) => (ny > 0.5 ? COL.snow : COL.snowS), [-W / 2 - 0.2, 0.72, -0.23], [0, 0, 0.25]);
    }
    // 墙根的积雪
    for (const [x, z, s] of [[-0.95, 0.85, 0.3], [0.98, 0.82, 0.26], [1.05, -0.4, 0.3], [-0.6, -0.85, 0.32]]) P(L("big"), dome(10, 4), snowCol, [x, 0.0, z], x, [s * 1.3, s * 0.45, s]);
    for (const [x, z, r] of [[-0.52, 0, 0.98], [0.52, 0, 0.98], [-1.24, -0.25, 0.34]]) { const w = P.to(x, 0, z); block(w.x, w.z, r); }
    if (models?.sn3_lodge) {
      for (const dx of [-1,1]) for (const dz of [-.71,.71]) {
        const v=P.to(dx,0,dz);
        block(v.x,v.z,.32);
      }
    }
    // 门左边窗下站着一个小精灵（tomte）
    {
      const w = P.to(-1.02, 0, D / 2 + 0.42), TP = atG(w.x, w.z, CABIN.rot + 0.25);
      if (models?.sn2_tomte) TP(M, models.sn2_tomte, "keep", [0, 0, 0], 0, 1.15);
      else tomteParts(TP, M, 1.15);
      block(w.x, w.z, 0.16);
    }
    cabinSpots.door = P.to(0, 0, D / 2 + 0.95);
    cabinSpots.bear = P.to(1.5, 0, D / 2 + 0.5);
  }

  /* ---------------- 篝火：一圈石头 + 搭成小帐篷的柴 + 三条原木长凳（前面、右边空着）+ 烤棉花糖的签子 */
  {
    const y0 = gy(FIRE.x, FIRE.z);
    const P = at(FIRE.x, y0, FIRE.z, 0), M = L("fire"), F = L("fireFine");
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r = 0.075 + (i % 3) * 0.012; P(M, softRock(r, 50 + i, 0.75, 8), (x, y, z, ny) => (ny > 0.6 ? 0xc9cdd8 : COL.stoneD), [Math.cos(a) * 0.32, r * 0.35, Math.sin(a) * 0.32], i); }
    P(M, new THREE.CylinderGeometry(0.25, 0.26, 0.03, 14), 0x3a2e2c, [0, 0.01, 0]);
    P(F, new THREE.CylinderGeometry(0.17, 0.2, 0.035, 12), 0xff8a3c, [0, 0.025, 0], 0, 1, 1.3); // 炭火（夜里亮）
    for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + 0.4; P(M, new THREE.CylinderGeometry(0.035, 0.04, 0.46, 7), logCol, [Math.cos(a) * 0.1, 0.17, Math.sin(a) * 0.1], [-Math.sin(a) * 0.55, 0, Math.cos(a) * 0.55]); }
    // 长凳：后面、左边、左前方（一截截原木，上面积着雪）
    for (const [a, len] of [[-Math.PI / 2 - 0.15, 1.0], [Math.PI + 0.2, 0.9], [Math.PI * 0.72, 0.75]]) {
      const bx = Math.cos(a) * 0.98, bz = Math.sin(a) * 0.98, BP = at(...P.to(bx, 0, bz).toArray(), -a + Math.PI / 2);
      BP(M, new THREE.CylinderGeometry(0.11, 0.11, len, 9), logCol, [0, 0.13, 0], [0, 0, Math.PI / 2]);
      BP(M, new THREE.BoxGeometry(len - 0.05, 0.035, 0.12), COL.snow, [0, 0.24, 0]);
      for (const k of [-0.32, 0.32]) BP(M, new THREE.BoxGeometry(0.06, 0.12, 0.16), COL.woodD, [k * len, 0.05, 0]);
      for (const u of [-len * 0.3, len * 0.3]) { const w = BP.to(u, 0, 0); block(w.x, w.z, 0.2); }
    }
    // 插在雪里斜着伸向火的棉花糖签子
    for (const [a, l] of [[0.35, 0.62], [-0.25, 0.56]]) {
      const el = 0.42, dir = new THREE.Vector3(-Math.cos(a) * Math.cos(el), Math.sin(el), -Math.sin(a) * Math.cos(el)); // 从雪里斜着伸向火
      const b = new THREE.Vector3(Math.cos(a) * 0.78, 0.0, Math.sin(a) * 0.78), rot = _e.setFromQuaternion(_q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)).toArray().slice(0, 3);
      P(F, new THREE.CylinderGeometry(0.008, 0.008, l, 4), COL.woodL, b.clone().addScaledVector(dir, l / 2).toArray(), rot);
      P(M, new THREE.CylinderGeometry(0.03, 0.03, 0.05, 8), 0xfff6ea, b.clone().addScaledVector(dir, l - 0.02).toArray(), rot);
    }
    // 火边一块平石头上温着一壶热可可（红色珐琅壶）
    P(M, new THREE.CylinderGeometry(0.14, 0.15, 0.06, 9), COL.stoneD, [-0.46, 0.03, 0.3]);
    P(M, new THREE.SphereGeometry(0.075, 10, 8), COL.red, [-0.46, 0.12, 0.3], 0, [1, 0.85, 1]);
    P(M, new THREE.CylinderGeometry(0.035, 0.045, 0.03, 8), COL.white, [-0.46, 0.185, 0.3]);
    P(M, new THREE.CylinderGeometry(0.012, 0.02, 0.09, 6), COL.red, [-0.38, 0.14, 0.3], [0, 0, 0.9]);
    P(M, new THREE.TorusGeometry(0.05, 0.008, 4, 10, Math.PI), COL.iron, [-0.46, 0.18, 0.3], [0, Math.PI / 2, 0]);
    halo(P.to(0, 0.35, 0), 2.0, 0xffa040);
    block(FIRE.x, FIRE.z, 0.48);
  }

  /* ---------------- 冬日小铺：木头小摊 + 积雪的小屋顶 + 一串彩灯 + 冷杉花环；柜台上的热饮、姜饼、毛线手套；旁边的木箱 */
  const shopSpots = {};
  {
    const P = at(SHOP.x, gy(SHOP.x, SHOP.z), SHOP.z, SHOP.rot, 1.09), M = L("shop"), F = L("shopFine");
    if (models?.sn2_market) P(M, models.sn2_market, "keep", [0, 0, 0]);
    else P(M, new THREE.BoxGeometry(1.4, 0.78, 0.56, 12, 1, 1), { face: (x) => (Math.floor((x + 1) * 9) % 2 ? 0xb5794c : 0xa66d44) }, [0, 0.39, 0]);
    P(M, new THREE.BoxGeometry(1.42, 0.12, 0.58), COL.red, [0, 0.62, 0]);
    for (let k = 0; k < 7; k++) P(F, new THREE.BoxGeometry(0.06, 0.06, 0.005), COL.white, [-0.6 + k * 0.2, 0.62, 0.293], [0, 0, Math.PI / 4]);
    if (!models?.sn2_market) {
      P(M, new THREE.BoxGeometry(1.52, 0.06, 0.72), COL.woodL, [0, 0.81, 0.03]);
      // 后墙 + 两侧半墙 + 前柱
      P(M, new THREE.BoxGeometry(1.42, 1.45, 0.06), { face: (x) => (Math.floor((x + 1) * 9) % 2 ? 0xc0875a : 0xb07a4e) }, [0, 0.72, -0.3]);
      for (const sx of [-1, 1]) {
        P(M, new THREE.BoxGeometry(0.06, 1.45, 0.62), 0xb07a4e, [sx * 0.71, 0.72, 0]);
        P(M, new THREE.BoxGeometry(0.07, 0.72, 0.07), COL.woodD, [sx * 0.71, 1.2, 0.3]);
      }
    }
    // 屋顶（前后两坡）+ 厚厚的雪
    const B = 0.6, H = 0.4, RL = 1.78, ry0 = 1.52;
    const RP = at(...P.to(0, 0, 0.03).toArray(), SHOP.rot, 1.09);
    if (models?.sn2_roof_shop) RP(M, models.sn2_roof_shop, "keep", [0, ry0, 0]);
    else snowRoof(RP, M, { y: ry0, B, H, L: RL, roof: 0x8a4e33, th: 0.06, snowTh: 0.09, lip: 0.06, lumps: [[-0.45, 0.5, 0.11], [0.5, 0.35, 0.09]], icicles: { list: L("small"), len: 0.09, seed: 5 } });
    for (const sx of [-1, 1]) {
      const g = new THREE.Shape(); g.moveTo(-B + 0.02, 0); g.lineTo(B - 0.02, 0); g.lineTo(0, H - 0.02); g.closePath();
      P(M, new THREE.ExtrudeGeometry(g, { depth: 0.04, bevelEnabled: false }), COL.cream, [sx * 0.73 - 0.02, ry0 - 0.02, 0.03], [0, Math.PI / 2, 0]);
    }
    // 招牌：红底木牌上一个白色雪花
    P(M, new THREE.BoxGeometry(0.62, 0.24, 0.04), COL.red, [0, ry0 + 0.12, 0.66], [-0.3, 0, 0]);
    P(M, new THREE.BoxGeometry(0.66, 0.28, 0.03), COL.white, [0, ry0 + 0.12, 0.64], [-0.3, 0, 0]);
    for (let k = 0; k < 3; k++) P(F, new THREE.BoxGeometry(0.17, 0.022, 0.012), COL.white, [0, ry0 + 0.12, 0.69], [-0.3, 0, (k * Math.PI) / 3]);
    // 冷杉花环 + 彩灯（顺着前檐垂下来）
    const sag = (u) => ry0 + 0.0 - 0.08 * (1 - (u / 0.82) ** 2);
    const wire = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => { const u = -0.82 + (i / 8) * 1.64; return new THREE.Vector3(u, sag(u), B + 0.0); }));
    P(M, new THREE.TubeGeometry(wire, 24, 0.045, 6), (x, y, z) => (hash2(Math.floor(x * 30), 1) > 0.5 ? COL.fir : COL.firD));
    for (let i = 0; i < 11; i++) {
      const u = -0.78 + (i / 10) * 1.56, c = LIGHTS[i % LIGHTS.length];
      P(M, new THREE.SphereGeometry(0.035, 8, 6), c, [u, sag(u) - 0.07, B + 0.03], 0, [1, 1.25, 1], 1.4);
      if (i % 3 === 1) halo(P.to(u, sag(u) - 0.07, B + 0.06), 0.42, c);
    }
    for (const u of [-0.55, 0, 0.55]) P(F, new THREE.SphereGeometry(0.04, 8, 6), COL.red, [u, sag(u) + 0.03, B + 0.04], 0, [1.4, 0.8, 0.7]);
    // 后墙上挂着的毛线手套 + 姜饼心
    for (const [x, c] of [[-0.45, COL.red], [-0.28, 0x3f6fa8], [0.32, COL.red]]) {
      P(M, new THREE.BoxGeometry(0.1, 0.13, 0.03), c, [x, 1.15, -0.26]);
      P(M, new THREE.BoxGeometry(0.035, 0.05, 0.03), c, [x + 0.055, 1.17, -0.26], [0, 0, -0.5]);
      P(F, new THREE.BoxGeometry(0.1, 0.025, 0.035), COL.white, [x, 1.09, -0.258]);
    }
    for (const x of [0.05, 0.5]) {
      P(M, new THREE.SphereGeometry(0.05, 8, 6), 0xb06a34, [x - 0.03, 1.2, -0.26], 0, [1, 1, 0.3]);
      P(M, new THREE.SphereGeometry(0.05, 8, 6), 0xb06a34, [x + 0.03, 1.2, -0.26], 0, [1, 1, 0.3]);
      P(M, new THREE.ConeGeometry(0.07, 0.08, 4), 0xb06a34, [x, 1.14, -0.26], [Math.PI, Math.PI / 4, 0], [1, 1, 0.3]);
      P(F, new THREE.TorusGeometry(0.05, 0.006, 3, 12), COL.white, [x, 1.18, -0.24]);
    }
    // 柜台上：三个红白热饮杯、一盘小饼干、一罐拐杖糖
    for (let k = 0; k < 3; k++) {
      const x = -0.5 + k * 0.13;
      P(M, new THREE.CylinderGeometry(0.045, 0.04, 0.1, 10), k % 2 ? COL.white : COL.red, [x, 0.89, 0.12]);
      P(F, new THREE.CylinderGeometry(0.038, 0.038, 0.01, 10), 0x7a4a30, [x, 0.94, 0.12]);
    }
    P(M, new THREE.CylinderGeometry(0.14, 0.12, 0.025, 14), COL.white, [0.05, 0.85, 0.14]);
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; P(F, new THREE.CylinderGeometry(0.035, 0.035, 0.015, 8), 0xc07a40, [0.05 + Math.cos(a) * 0.07, 0.87, 0.14 + Math.sin(a) * 0.07]); }
    P(M, new THREE.CylinderGeometry(0.07, 0.07, 0.16, 10), 0xd8f0f8, [0.45, 0.92, 0.0]);
    for (const [x, z] of [[-0.02, 0.0], [0.03, 0.02], [0.0, -0.03]]) P(F, new THREE.CylinderGeometry(0.008, 0.008, 0.18, 4), (xx, y) => (Math.floor((y + 1) * 30) % 2 ? COL.red : COL.white), [0.45 + x, 1.0, z]);
    const counterParts = [...M, ...F];
    // 右边：两个木箱（一个装着橘子）+ 一个箱子上的雪
    const crate = (x, y, z, s, ry, fill) => {
      if (models?.sn2_crate) {
        P(M, models.sn2_crate, "keep", [x, y, z], ry, s);
        const h = fill ? 0.63 : 0.69;
        P(M, new THREE.BoxGeometry(0.84, h, 0.84), fill ? 0x5a3a2a : COL.woodL, [x, y + s * h / 2, z], ry, s);
      } else P(M, new THREE.BoxGeometry(s, s * 0.7, s, 3, 3, 3), { face: (xx, yy, zz, nx, ny) => (ny > 0.5 ? (fill ? 0x5a3a2a : COL.woodL) : (Math.floor((yy / s + 1) * 4.5) % 2 ? COL.woodL : 0xb98652)) }, [x, y + s * 0.35, z], ry);
      if (fill) for (let k = 0; k < 6; k++) P(M, new THREE.SphereGeometry(0.055, 8, 6), 0xf39a2c, [x - 0.12 + (k % 3) * 0.12, y + s * 0.7, z - 0.06 + Math.floor(k / 3) * 0.12]);
      else P(M, dome(8, 3), COL.snow, [x, y + s * 0.7, z], ry, [s * 0.45, 0.05, s * 0.45]);
    };
    crate(1.12, 0, -0.25, 0.42, 0.2, true);
    crate(1.05, 0.3, -0.25, 0.32, -0.15, false);
    crate(1.55, 0, 0.05, 0.36, 0.5, false);
    for (const [x, z, r] of [[-0.38, -0.02, 0.5], [0.38, -0.02, 0.5], [1.12, -0.25, 0.28], [1.55, 0.05, 0.24]]) { const w = P.to(x, 0, z); block(w.x, w.z, r); }
    // Keep full headroom and lower only the counter and merchandise.
    const floor = gy(SHOP.x, SHOP.z);
    for (const g of counterParts) {
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i) - floor;
        pos.setY(i, floor + y - 0.265 * clamp01(y / 0.844) * smooth(1.54, 1.18, y));
      }
    }
    shopSpots.front = P.to(-0.2, 0, 1.0);
    shopSpots.penguin = P.to(1.1, 0, 0.55);
  }

  /* ---------------- 冰屋 + 插在雪里的一对滑雪板 */
  {
    const P = at(IGLOO.x, gy(IGLOO.x, IGLOO.z), IGLOO.z, IGLOO.rot, 1.34), M = L("big");
    let glowAt;
    if (models?.sn2_igloo) {
      const r = 0.78;
      P(M, models.sn2_igloo, "keep", [0, 0, 0], 0, r);
      P(M, new THREE.CircleGeometry(r * 0.345, 18, 0, Math.PI), 0xd89650, [0, 0, r * 1.02], 0, 1, 1.1);
      glowAt = [0, r * 0.42 * 0.45, r * 1.1];
    } else ({ glowAt } = iglooParts(P, M, 0.78));
    halo(P.to(...glowAt), 1.0, 0xffb060);
    for (const [k, c] of [[-1, COL.red], [1, 0x3f6fa8]]) P(M, new THREE.BoxGeometry(0.07, 1.05, 0.02), c, [0.95 + k * 0.05, 0.45, 0.3], [0, 0.3, k * 0.14]);
    block(IGLOO.x, IGLOO.z, 1.04);
    { const w = P.to(0, 0, 0.82); block(w.x, w.z, 0.32); }
    { const w = P.to(0.95, 0, 0.3); block(w.x, w.z, 0.12); }
  }

  /* ---------------- 雪人（四个阶段，各合成一个网格，setSnowman 切换） */
  const snowmen = [];
  {
    const y0 = gy(SNOWMAN.x, SNOWMAN.z);
    for (let st = 0; st < 4; st++) {
      const list = [];
      snowmanParts(at(SNOWMAN.x, y0, SNOWMAN.z, SNOWMAN.rot), list, st);
      const m = new THREE.Mesh(merge(list), snMat);
      m.name = "sn-snowman" + st;
      outlined(m, 0.016);
      m.traverse((o) => { o.userData.what = "sn:snowman"; });
      m.visible = st === 0;
      root.add(m);
      snowmen.push(m);
    }
    block(SNOWMAN.x, SNOWMAN.z, 0.42);
    // 旁边一小堆打雪仗用的雪球
    const P = atG(SNOWMAN.x + 0.75, SNOWMAN.z - 0.55, 0.3);
    for (const [x, y, z] of [[0, 0.06, 0], [0.12, 0.06, 0.02], [0.06, 0.06, 0.11], [0.06, 0.16, 0.04]]) P(L("small"), new THREE.SphereGeometry(0.07, 9, 7), snowCol, [x, y, z]);
  }

  /* ---------------- 树：雪松（一个网格，角色走到底下变半透明）、挂着红果的灌木、积雪的石头、海上的浮冰 */
  const canopyList = [];
  // Strata follow a common eroded footprint. Narrow ledges of blue ice
  // sit below the cornice, with deeper slate under the exposed headlands.
  const _slopeRock = new THREE.Color(0x454c71);
  const shelf = (x, z, base, rx, rz, h, seed, ice, peak = false) => {
    const deep = ice ? 0x245a96 : 0x424466,
      mid = ice ? 0x3995cb : 0x65658b;
    const floe = finish && !peak && base < SY;
    const rings = peak
      ? [
          [0, 1],
          [0.36, 0.82],
          [0.44, 0.71],
          [0.47, 0.74],
          [0.55, 0.58],
          [0.57, 0.56],
          [0.71, 0.45],
          [0.74, 0.46],
          [0.79, 0.35],
          [0.9, 0.158],
          [0.965, 0.083],
          [1, 0.045],
        ]
      : floe ? [
          // A single ice foot tucked inside a round, overhanging snow drift.
          [0, .81, deep], [.44, .837, mid], [.493, .926, COL.snow],
          [.571, .984, COL.snow], [.686, 1, COL.snow],
          [.821, .94, COL.snow], [.943, .73, COL.snow], [1, .32, COL.snow],
        ] : finish ? [
          [0, .88, deep], [.555, .887, mid],
          [.611, .96, COL.snow], [.696, 1.025, COL.snow],
          [.807, 1.021, COL.snow], [.925, .927, COL.snow],
          [.981, .723, COL.snow], [1, .413, COL.snow],
        ] : [
          [0, 0.94, deep],
          [0.4, 1, mid],
          [0.45, 0.97, ice ? 0x93e4ff : 0x8483a2],
          [0.49, 0.955, mid],
          [0.7, 0.9, ice ? 0x70d5f9 : 0x656987],
          [0.73, 0.93, 0xa6bcf0],
          [0.81, 0.965, 0xcddcff],
          [0.945, 0.78, COL.snow],
          [1, 0.43, 0xe5efff],
        ];
    const sectors = h < .24 ? 18 : z > 3 ? 32 : 22;
    const n = peak ? 56 : floe ? sectors : finish ? 14 : 12,
      pos = [],
      colors = [],
      idx = [];
    rings.forEach(([t, r, color], j) => {
      for (let i = 0; i < n; i++) {
        const a = (2 * Math.PI * i) / n + seed;
        const rib = peak ? 0.5 + 0.29 * Math.cos(6 * a + 3 * t) + 0.16 * Math.cos(11 * a - 6 * t) + 0.12 * Math.sin(3 * a + 14 * t) : 0;
        const q = floe ? r * (1 + .045 * Math.sin(3 * a + seed) + .022 * Math.cos(2 * a - seed))
          : peak ? r * (0.76 + 0.385 * rib + 0.095 * hash2(i, seed))
          : finish ? r * (.963 + .043 * hash2(i, seed) + .059 * Math.sin(3 * a + t))
          : r * (0.83 + 0.27 * hash2(i, seed) + 0.06 * Math.sin(3 * a + t * 5));
        const lift = floe ? (.049 * Math.sin(3 * a - seed) + .031 * Math.cos(a + seed)) * Math.sin(t * Math.PI)
          : (0.5 - hash2(i, seed + 3)) * (peak ? 0.17 : finish ? .055 : 0.12) * Math.sin(t * Math.PI);
        pos.push(x + rx * (q * Math.cos(a) + t * (peak ? 0.24 : 0.08) * Math.sin(seed)), base + h * (t + lift), z - rz * q * Math.sin(a));
        if (peak) {
          const snowline = 0.76 + 0.105 * Math.sin(4 * a + seed) + 0.055 * Math.sin(9 * a);
          const rock = smooth(0.18, 0.65, rib) * smooth(snowline + 0.055, snowline - 0.04, t) * (j === 4 ? 0.16 : 1);
          _c.setHex(t > 0.78 ? 0xecf6ff : 0xbcd8ff).lerp(_slopeRock, rock);
        } else _c.setHex(color);
        _c.multiplyScalar(0.78 + 0.22 * hash2(i, seed)).toArray(colors, colors.length);
        const b = j * n + i,
          d = j * n + ((i + 1) % n);
        if (j) idx.push(b - n, d - n, b, b, d - n, d);
        if (j === rings.length - 1 && i && i < n - 1) idx.push(j * n, b, d);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const rock = G0(L("big"), g, "keep");
    if (finish && !peak) rock.userData.shelf = [base, h, ice ? 1 : 0, floe];
  };
  // Broad shelves interlock at sea level. Keep both the berth and spillway clear.
  for (const [x, z, w, d, h] of [
    [-3.47, 4.29, 1.07, 0.78, 0.91],
    [-4.69, 3.56, 0.86, 0.83, 1.06],
    [-5.41, 2.46, 0.88, 1.29, 0.68],
    [-5.88, 0.64, 0.77, 1.51, 0.94],
    [-5.83, -1.57, 0.61, 1.46, 0.71],
    [-5.48, -3.18, 0.69, 1.14, 0.99],
    [-4.46, -4.88, 1.27, 0.81, 0.83],
    [-2.69, -6.13, 1.34, 0.88, 0.69],
    [-0.65, -6.49, 1.52, 0.76, 0.94],
    [1.68, -6.45, 1.22, 0.64, 0.73],
    [3.77, -5.67, 1.52, 0.82, 0.88],
    [5.26, -4.11, 0.99, 1.34, 0.98],
    [5.87, -2.04, 0.85, 1.63, 0.73],
    [5.97, -0.31, 0.77, 1.14, 1.07],
    [5.8, 1.49, 0.92, 1.17, 0.69],
    [5.05, 3.14, 1.07, 1.12, 0.98],
    [3.79, 4.29, 1.15, 0.77, 0.72],
    [2.65, 4.83, 0.74, 0.58, 0.98],
    [-1.02, 4.91, 0.73, 0.66, 0.82],
  ]) {
    const seed = x * 9 + z;
    shelf(x, z, SY - 0.09, w, d, h, seed, Math.sin(seed) > -0.68);
    if (finish) continue;
    const offset = 0.079 + 0.055 * Math.sin(z * 6);
    shelf(x * (1 + offset), z * (1 + offset), SY - 0.09, w * (0.72 + 0.22 * Math.sin(seed)), d * 0.79, h * (0.46 + 0.123 * Math.cos(seed)), seed + 4, true);
  }
  const peaks = [
    [3.87, -4.93, 1.83, 5.48, 8],
    [5.14, -3.91, 1.39, 4.59, 7],
    [-4.28, -4.72, 1.96, 4.96, 11],
  ];
  if (massif && models) root.add(massif(toon, U.ice, SY, peaks));
  else for (const [x, z, r, h, i] of peaks) {
    shelf(x, z, SY, r, r, h, i, false, true);
  }
  // A suspended lip, slanted ice chute, then a fan of frozen spray.
  for (const [x, z, r, h, i] of [
    [1.79, -2.96, 0.52, 2.53, 4],
    [0.04, -3.02, 0.5, 2.16, 7],
    [0.97, -3.15, 0.57, 2.15, 18],
    [0.38, -2.58, 0.56, 1.09, 19],
    [1.72, -2.36, 0.74, 1.75, 3],
    [-0.26, -2.52, 0.61, 1.36, 12],
    [-0.57, -2.12, 0.45, 0.78, 10],
    [1.26, -2.02, 0.44, 0.72, 2],
    [1.94, -2.63, 0.54, 1.08, 21],
    [-0.97, -2.5, 0.42, 0.81, 5],
  ]) {
    shelf(x, z, -0.23, r, 0.9 * r, h, i, i % 2 === 0);
    block(x, z, r * 0.84);
  }
  const falls = new THREE.CatmullRomCurve3(
    [
      [1.27, 2.07, -3.49],
      [1.13, 2.14, -2.92],
      [0.94, 2.01, -2.56],
      [0.78, 1.18, -2.27],
      [0.56, 0.98, -2.01],
      [0.33, 0.86, -1.9],
      [0.24, 0.06, -1.68],
      [-0.04, -0.12, -1.34],
    ].map((p) => new THREE.Vector3(...p)),
  );
  const curtain = new THREE.PlaneGeometry(1, 1, 48, 28);
  const iceColors = [],
    _pale = new THREE.Color(0xcafaff);
  falls.getPoints(28).forEach((p, j) => {
    for (let i = 0; i <= 48; i++) {
      const u = clamp01((i - 2) / 44) - 0.5,
        f = hash2(i, 4),
        t = j / 28;
      const edge = Math.max(0, Math.abs(i - 24) - 22) / 2;
      const r = 1.88 + 0.23 * Math.cos(t * 12) + 0.16 * t;
      curtain.attributes.position.setXYZ(
        49 * j + i,
        p.x + u * r * (1 - 0.34 * edge),
        p.y + 0.045 * f + 0.028 * Math.cos(i * 2 + t) - 0.46 * edge,
        p.z + 0.112 * f - 0.47 * u * u - 0.43 * edge,
      );
      _c.setHex(0x075cbb)
        .lerp(_pale, 0.032 + 0.54 * f ** 2 + 0.37 * Math.cos(t * 12) ** 8)
        .toArray(iceColors, iceColors.length);
    }
  });
  curtain.setAttribute("color", new THREE.Float32BufferAttribute(iceColors, 3));
  curtain.computeVertexNormals();
  G0(L("big"), curtain, "keep", [0, 0, 0], 0, 1, 0.35);
  for (const [x, y, z, w] of [
    [.97, 2.085, -2.43, .85],
    [0.39, 0.904, -1.758, 0.83],
    [1.73, 1.33, -1.76, 0.36],
  ]) {
    for (let i = 0; i < 13; i++) {
      const h = 0.192 + hash2(i, z) ** 1.55 * 0.807,
        dx = w * (i / 6 - 1);
      G0(
        L("big"),
        new THREE.CylinderGeometry(0.068 + 0.061 * hash2(i, y), 0.004, h, 6, 2, true),
        (x, v) => (v > 0 ? 0xd4faff : 0x4aaffb),
        [x + dx, y - h * 0.5, z + 0.04 - (x > 1.5 ? 1.1 : 0.184) * dx * dx],
        0,
        1,
        0.44,
      );
    }
  }
  for (let i = 0; i < 19; i++) {
    const x = hash2(i, 2) * 1.44 - 0.81,
      z = -1.6 + 0.28 * hash2(i, 8),
      r = 0.06 + 0.16 * hash2(i, 7);
    G0(L("big"), dome(7, 3), snowCol, [x, gy(x, z) - 0.045, z], i, [r, r * 0.84, r]);
  }
  for (let i = 0; i < 43; i++) {
    const z = 0.85 + 3.92 * hash2(i, 28),
      side = i % 2 ? 1 : -1;
    const x = T.brookX(z) + side * (T.brookW(z) + 0.1 + 0.12 * hash2(i, 16));
    if (z > 1.55 && z < 2.6) continue;
    const r = 0.05 + 0.135 * hash2(i, 2);
    shelf(x, z, gy(x, z) - r, r, r * 1.42, r * 1.6, i, false);
  }
  const atlas = models?.sn3_fir;
  const sprays = { position: [], normal: [], uv: [], color: [], index: [] };
  function spruce(x, y, z, h, seed) {
    G0(L("big"), new THREE.CylinderGeometry(0.014 * h, 0.045 * h, h * 0.92, 7, 1, true), COL.bark, [x, y + 0.37 * h, z]);
    const { position, normal, uv, color, index } = sprays;
    const levels = h < 1.6 ? 5 : 7;
    for (let j = 0; j < levels; j++) {
      const t = j / (levels - 1),
        n = Math.round(9 - 4 * t);
      for (let i = 0; i < n; i++) {
        const a = seed + j * 1.995 + (Math.PI * 2 * i) / n,
          dx = Math.sin(a),
          dz = Math.cos(a);
        const r = h * (0.374 - 0.281 * t) * (0.84 + 0.25 * hash2(a, j)),
          sheet = Math.floor(4 * hash2(j, a));
        const top = y + h * (0.43 + 0.613 * t + 0.036 * hash2(a, i));
        const start = position.length / 3;
        for (let k = 0; k <= 3; k++)
          for (let m = 0; m <= 2; m++) {
            const u = m - 1,
              v = k / 3,
              w = u * r * (0.51 + 0.27 * t);
            const d = r * (0.005 + 1.04 * v - 0.18 * u * u);
            position.push(x + dx * d + dz * w, top - h * ((0.386 - 0.167 * t) * v + 0.037 * u * u + 0.045 * Math.sin(Math.PI * v)), z + dz * d - dx * w);
            _p.set(dx + 0.49 * u * dz, 0.98 - 0.54 * v, dz - 0.49 * u * dx)
              .normalize()
              .toArray(normal, normal.length);
            uv.push(((sheet % 2) + 0.01 + 0.49 * m) / 2, (Math.floor(sheet / 2) + 0.99 - 0.98 * v) / 2);
            const c = 0.78 + 0.145 * t + 0.075 * hash2(j, i);
            color.push(c, c * 0.99, Math.min(1, c * 1.17));
            const b = start + k * 3 + m;
            if (k && m) index.push(b - 4, b - 1, b - 3, b - 3, b - 1, b);
          }
      }
    }
  }
  const fir = (x, z, h, seed, tiers = 4) => {
    const y = gy(x, z);
    if (atlas) spruce(x,y,z,h,seed);
    else firParts(atG(x, z, seed * 0.9), L("canopy"), h, tiers, seed);
    canopyList.push({ x, z, r: h * 0.36 + 0.15, y0: y + h * 0.2 });
    block(x, z, Math.max(0.18, h * 0.1), 0);
    casters.push({ x, z, r: h * 0.3, k: 0.9 });
  };
  for (const [x, z, h, seed, ti] of [
    [-4.65, -2.1, 3.48, 1], [-3.5, -2.35, 1.9, 2], [-5.45, -2.55, 2.1, 3], [-2.95, -3.35, 1.6, 4, 3], [-5.0, -3.4, 2.0, 5],
    [4.2, -2.6, 2.4, 6], [5.15, -2.15, 2.88, 7], [4.8, -3.5, 2.6, 8], [3.75, -3.75, 1.7, 9, 3], [5.68, 0.53, 1.35, 10, 3],
    [-4.96, 3.18, 2.18, 11, 3], [-2.69, -5.15, 2.42, 12, 3], [2.75, -5.4, 1.8, 13, 3], [-5.56, 0.82, 2.15, 15, 3],
    [-5.31,1.42,1.25,21],[-4.24,3.85,1.03,22],[-3.63,4.1,1.53,23],
    [4.73,3.01,2.58,24],[5.28,2.23,1.63,25],[4.18,3.58,1.37,26],
    [-3.12,-3.94,2.07,27],[-1.13,-2.5,1.86,28],[2.18,-2.52,1.12,29],
    [5.62,-1.81,1.64,30],[-5.23,-3.32,2.33,31],[-2.87,4.37,.84,32],
  ]) fir(x, z, h, seed, ti || 4);
  // Low ornamental trees share the branch atlas and the existing canopy fade.
  if (finish && atlas) for (const [x, z, h] of finish.saplings) {
    const y = gy(x, z);
    spruce(x, y, z, h, x * 7);
    canopyList.push({ x, z, r: h * .28, y0: y + h * .2 });
    casters.push({ x, z, r: h * .34, k: .94 });
  }
  // 背后贴着雪峰、看不见的小空地：整片不能走（免得角色走进树后面看不见）
  for (const [x, z] of [[-4.0, -1.75], [-4.95, -1.75], [-5.5, -2.2], [-3.95, -2.85], [4.65, -2.05], [5.5, -1.35], [4.45, -3.05], [5.3, -2.85]]) block(x, z, 0.36, 0);
  for (const [x, z, r] of [[-4.35, -4.35, 1.3], [-3.7, -3.7, 0.55], [-4.9, -3.3, 0.5], [4.4, -4.6, 1.15], [3.65, -3.3, 0.32], [3.35, -4.35, 0.36], [3.45, -5.25, 0.25], [3.5, -3.7, 0.22], [4.0, -3.15, 0.28], [-4.65, -1.75, 0.3], [-4.5, -1.35, 0.36], [-5.3, -1.6, 0.42], [-5.65, -0.95, 0.3]]) block(x, z, r, 0);
  for (let z = -2.7; z < 2.1; z += 0.45) {
    let x = 4.6;
    while (x < 6.6 && landH(x, z) > SY + 0.14) x += 0.05;
    block(x - 0.32, z, 0.36, 0);
  }
  // 积雪的灌木（小红果）
  for (const [x, z, r] of [[-2.57, 3.9, 0.28], [1.55, 4.3, 0.2], [-1.69, -1.95, 0.205], [2.5, -2.4, 0.2], [-5.05, 2.0, 0.24], [3.85, 3.2, 0.2]]) {
    const y = gy(x, z);
    if (SHAPES && SHAPES.sn_bush) { G0(L("big"), SHAPES.sn_bush, "keep", [x, y - 0.02, z], x * 4.3, r * 1.15); block(x, z, r * 0.9); continue; }
    G0(L("big"), new THREE.SphereGeometry(r, 10, 7), (x2, y2, z2, ny) => (ny > 0.45 + vnoise(x2 * 20 + x, z2 * 20) * 0.2 ? COL.snow : ny > -0.1 ? 0x4f8f68 : COL.firD), [x, y + r * 0.55, z], 0, [1, 0.75, 1]);
    for (let k = 0; k < 5; k++) { const a = k * 1.4 + x; G0(L("small"), new THREE.SphereGeometry(0.026, 6, 4), 0xd8333a, [x + Math.cos(a) * r * 0.8, y + r * 0.5, z + Math.sin(a) * r * 0.8]); }
    block(x, z, r * 0.9);
  }
  // 积雪的石头
  for (const [x, z, r, i] of [[2.15, 4.5, 0.2, 1], [-0.6, 4.6, 0.16, 2], [5.1, 1.6, 0.22, 3], [-5.4, -0.2, 0.2, 4], [3.0, -1.0, 0.18, 6], [-3.35, 3.95, 0.2, 7], [2.4, -5.8, 0.24, 8], [-2.95, -4.8, 0.2, 9]]) {
    if (models?.sn2_rock) G0(L("big"), models.sn2_rock, "keep", [x, gy(x, z) + r * 0.25, z], i, r);
    else G0(L("big"), softRock(r, i * 5, 0.75), (x2, y2, z2, ny) => (ny > 0.42 ? COL.snow : COL.rock[i % 4]), [x, gy(x, z) + r * 0.25, z], i);
    block(x, z, r + 0.05);
  }
  // 后山坡上露出来的几块大石头（顶上压着雪）
  for (const [x, z, r, i] of ledges) {
    if (models?.sn2_ledge) G0(L("big"), models.sn2_ledge, "keep", [x, gy(x, z) + r * 0.12, z], 0.23 * Math.sin(i * 4), [r * 1.3, r, r]);
    else G0(L("big"), softRock(r, i * 3, 0.7), (x2, y2, z2, ny) => (ny > 0.55 ? COL.snow : ny > 0.1 ? 0x8f97ad : 0x7a8298), [x, gy(x, z) + r * 0.12, z], i, [1.3, 1, 1]);
    block(x, z, r * 1.2);
  }
  // 海上漂着的浮冰（白顶 + 冰蓝的边）
  for (const [x, z, s, i] of [[-6.9, 1.6, 0.5, 1], [-6.3, -3.9, 0.35, 2], [6.95, -1.4, 0.55, 3], [6.35, 2.9, 0.32, 4], [-4.7, 5.7, 0.4, 5], [3.6, 6.1, 0.3, 6], [-2.6, -7.35, 0.45, 7], [2.9, -7.25, 0.38, 8], [-1.9, 6.6, 0.26, 9]]) {
    if (finish) {
      shelf(x, z, SY - .051, s, s * (.75 + (i % 3) * .15), .218, i, true);
      continue;
    }
    G0(L("big"), new THREE.CylinderGeometry(s, s * 0.92, 0.14, 7), { face: (x2, y2, z2, nx, ny) => (ny > 0.5 ? COL.snow : 0x9fd6ea) }, [x, SY + 0.03, z], i * 1.3, [1, 1, 0.75 + (i % 3) * 0.15]);
  }

  /* ---------------- 沿路的灯：雪球灯 / 冰块灯 + 码头起点和坡道口的铁艺柱灯；码头起点的路牌 */
  {
    const snowL = [[1.0, 4.15], [-.06, 2.93], [0.95, 2.9], [-.13, 1.57], [-2.25, 0.75], [2.25, 1.55], [-2.95, 1.75], [3.45, 0.3]];
    snowL.forEach(([x, z], i) => {
      const P = atG(x, z, i);
      const hy = finish ? finish.lantern(P, L("small")) : i % 2 ? iceLanternParts(P, L("small"), 1.1) : snowLanternParts(P, L("small"), 1.05);
      halo(P.to(0, hy, 0), 0.7, i % 2 ? 0xffd08a : 0xffbe6a);
      block(x, z, 0.14);
    });
    for (const [x, z] of [[-2.95, -1.45], [-0.75, -4.0], [-0.2, 4.55]]) {
      const P = atG(x, z);
      halo(P.to(0, lampPostParts(P, L("big"), 1.54), 0), 0.95);
      block(x, z, 0.11);
    }
    // 码头上岸的地方（右边）：木台子上站着一匹红色的达拉木马
    {
      const x = 1.45, z = 4.05, DP = atG(x, z, -0.55);
      DP(L("big"), new THREE.BoxGeometry(0.62, 0.16, 0.3), COL.woodL, [0, 0.08, 0]);
      DP(L("big"), new THREE.BoxGeometry(0.66, 0.05, 0.34), COL.woodD, [0, 0.165, 0]);
      DP(L("big"), dome(10, 4), snowCol, [-0.2, 0.19, 0.03], 0, [0.16, 0.06, 0.13]);
      if (models?.sn2_dala) DP(L("big"), models.sn2_dala, "keep", [0.02, 0.19, 0], 0, 1.45);
      else dalaParts(at(...DP.to(0.02, 0.19, 0).toArray(), -0.55), L("big"), 1.45);
      block(x, z, 0.36);
    }
    // 路牌：一根柱子 + 三块指向不同方向的彩色箭头板
    const SP = atG(-0.35, 4.1, 0.2), M = L("small");
    SP(M, new THREE.CylinderGeometry(0.03, 0.035, 1.0, 7), COL.woodD, [0, 0.5, 0]);
    SP(M, dome(7, 3), COL.snow, [0, 1.0, 0], 0, [0.045, 0.04, 0.045]);
    for (const [y, a, c] of [[0.88, 2.4, COL.red], [0.72, 0.55, 0x3f6fa8], [0.57, -0.9, COL.gold]]) {
      SP(M, new THREE.BoxGeometry(0.34, 0.085, 0.025), c, [Math.cos(a) * 0.15, y, -Math.sin(a) * 0.15], a);
      SP(M, new THREE.ConeGeometry(0.06, 0.08, 3), c, [Math.cos(a) * 0.35, y, -Math.sin(a) * 0.35], [Math.PI / 2, a - Math.PI / 2, 0], [1, 1, 0.3]);
    }
    block(-0.35, 4.1, 0.1);
  }

  /* ---------------- 雪地上的脚印（一对一对，顺着路走） */
  const bt = makeLine(polyFrom([[-1.1, 3.85], [-1.9, 3.4], [-2.6, 3.6], [-3.0, 3.2]], false, 30), 0.5);
  if (finish) T.pawTrail = bt;
  else {
    const foot = new THREE.CircleGeometry(0.034, 7);
    const trail = (pts, seed) => {
      const ln = makeLine(polyFrom(pts, false, 40), 0.5);
      for (let s = 0.15, k = 0; s < ln.L; s += 0.2, k++) {
        const p = ln.at(s), side = k % 2 ? 1 : -1, x = p.x - p.tz * side * 0.07, z = p.z + p.tx * side * 0.07;
        if (T.lakeSD(x, z) < 0.1 || T.bank(x,z)<.1) continue;
        G0(L("flat"), foot, 0x696da6, [x, gy(x, z) + 0.006, z], [-Math.PI / 2, 0, -Math.atan2(p.tx, p.tz) + Math.PI / 2 + (hash2(k, seed) - 0.5) * 0.3], [1, 1.55, 1]);
      }
    };
    trail([[0.55, 4.6], [0.6, 3.5], [0.45, 2.3], [0.15, 1.5]], 1);
    trail([[-0.4, 2.45], [-1.6, 1.95], [-2.45, 2.2], [-2.8, 2.75]], 2);
    trail([[0.4, 2.45], [1.6, 2.0], [2.8, 1.75], [3.6, 1.7]], 3);
    // 雪兔的小脚印（四个一组）
    for (let s = 0.1; s < bt.L; s += 0.28) {
      const p = bt.at(s), a = -Math.atan2(p.tx, p.tz) + Math.PI / 2;
      for (const [u, v] of [[0.03, 0.05], [-0.03, 0.05], [0.0, -0.03], [0.0, -0.07]]) {
        const x = p.x + p.tx * v - p.tz * u, z = p.z + p.tz * v + p.tx * u;
        G0(L("flat"), foot, 0x696da6, [x, gy(x, z) + 0.006, z], [-Math.PI / 2, 0, a], [0.45, 0.6, 1]);
      }
    }
  }

  // Frozen spray at the mouth of the brook.
  for (let i = 0; i < 9; i++) {
    const r = 0.067 + 0.108 * hash2(i, 38);
    G0(L("big"), dome(7, 3), snowCol, [-2.04 + 0.84 * Math.sin(i * 5), SY, 5 + 0.34 * hash2(i, 21)], i, [r * 1.48, r * 0.72, r]);
  }
  for (const [x, z, r, h] of [
    [-1.27, -2.29, 0.46, 1.04],
    [-1.72, -2.01, 0.37, 0.59],
    [-0.91, -2.16, 0.36, 0.78],
    [2.03, -2.33, 0.47, 1.23],
    [-2.99, -2.4, 0.46, 1.27],
    [-3.17, -1.95, 0.36, 0.8],
  ]) {
    shelf(x, z, -0.26, r, r * 0.89, h, x * 5, false);
  }
  // Silver birches and winterberry thickets at breaks in the spruce line.
  for (const [x, z, h] of [
    [-5.41, 1.76, 1.93],
    [5.02, 1.91, 2.51],
    [-2.82, -3.19, 1.94],
    [3.21, -4.92, 1.88],
    [-3.07, 4.11, 1.65],
  ]) {
    const P = atG(x, z, x * 0.61, h);
    P(
      L("big"),
      new THREE.CylinderGeometry(0.011, 0.042, 1.04, 7, 13),
      { face: (x, y, z) => (hash2(Math.floor(y * 13), Math.floor(Math.atan2(x, z) * 1.5)) > 0.809 ? 0x69586a : 0xebddce) },
      [0, 0.44, 0],
      [0.04, 0, 0.08],
    );
    for (let i = 0; i < 8; i++) {
      const a = i * 2.42,
        dx = Math.cos(a),
        dz = Math.sin(a),
        y = 0.29 + 0.077 * i,
        r = 0.22 - 0.013 * i;
      const branch = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.08 * y, y, 0.04 * y),
        new THREE.Vector3(dx * r, y + 0.063, dz * r),
        new THREE.Vector3(dx * r * 1.21, y + 0.31, dz * r * 1.21),
      );
      P(L("small"), new THREE.TubeGeometry(branch, 5, 0.009, 4), 0x78595a);
      P(L("small"), dome(7, 3), snowCol, branch.getPoint(0.55).toArray(), -a, [0.099, 0.045, 0.062]);
      for (const k of [-1, 1]) {
        P(L("small"), new THREE.CylinderGeometry(0.002, 0.007, 0.138, 4), 0x70455a, branch.getPoint(0.83).toArray(), [dx * k * 0.72, 0, dz * k * 0.72]);
        for (let j = 0; j < 3; j++) {
          const p = branch.getPoint(0.58 + 0.045 * j);
          P(L("small"), new THREE.IcosahedronGeometry(0.018), j ? 0xe72936 : 0xff5538, [p.x + k * 0.016, p.y - 0.021, p.z + 0.013 * j]);
        }
      }
    }
    block(x, z, 0.113);
  }
  const berries = mulberry(431);
  for (const [x, z, r] of [
    [-3.52, 4.06, 0.54],
    [-2.86, 3.91, 0.31],
    [-4.78, 3.47, 0.47],
    [-5.02, 1.73, 0.5],
    [4.04, 3.82, 0.47],
    [4.68, 2.92, 0.54],
    [4.84, 2.21, 0.34],
    [2.39, 4.31, 0.39],
    [1.93, 4.46, 0.28],
    [-0.91, 4.17, 0.35],
    [1.91, -1.33, 0.32],
    [-1.74, -1.32, 0.32],
    [-2.98, -2.51, 0.37],
    [1.89, -2.25, 0.29],
    [-2.28, -5.8, 0.36],
    [4.78, -0.16, 0.35],
  ]) {
    casters.push({ x, z, r: r * 1.26, k: 1 });
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4,
        d = r * Math.sqrt(i / 11) * 0.93;
      const qx = x + Math.cos(a) * d,
        qz = z + Math.sin(a) * d,
        b = r * (0.3 + 0.33 * berries());
      const qy = gy(qx, qz) + b * 0.28;
      G0(L("big"), finish ? new THREE.SphereGeometry(1, 6, 3) : new THREE.SphereGeometry(1, 7, 4), i % 3 ? 0x245853 : 0x428166, [qx, qy, qz], a, [b, b * 0.84, b * 0.71]);
      G0(L("big"), dome(finish ? 6 : 7, 3), snowCol, [qx, qy + b * 0.53, qz], a, [b * 0.92, b * 0.57, b * 0.75]);
      for (let j = 0; j < 3; j++) {
        const u = a + j * 0.44;
        G0(L("small"), finish ? new THREE.OctahedronGeometry(.034 + r * .056) : new THREE.IcosahedronGeometry(0.024 + r * 0.044), j % 2 ? 0xdb1532 : 0xff3744, [
          qx + Math.cos(u) * b * 0.71,
          qy + b * (0.44 + 0.28 * berries()),
          qz + Math.sin(u) * b * 0.66,
        ]);
      }
    }
  }
  // Catenary-style strands on the stairs, balcony, and skating side of the square.
  function garland(a, b, sag, n) {
    const control = a.clone().lerp(b, 0.5);
    control.y -= 2 * sag;
    const wire = new THREE.QuadraticBezierCurve3(a, control, b);
    G0(L("small"), new THREE.TubeGeometry(wire, n, 0.013, 4), 0x493644);
    for (let i = 0; i < n; i++) {
      const p = wire.getPoint((i + 0.5) / n);
      const col = [0xffbd37, 0xffe389, 0xff582d, 0xffdf6b][i % 4];
      p.y -= 0.041;
      G0(L("small"), new THREE.SphereGeometry(0.048, 6, 4), col, p.toArray(), 0, [0.95, 1.2, 0.95], 1.75);
      halo(p, 0.45, col);
    }
  }
  const lodge = atG(CABIN.x, CABIN.z, CABIN.rot);
  if (models?.sn3_lodge) {
    for (const s of [-1, 1]) garland(lodge.to(0, 1.89, 1.56), lodge.to(1.24 * s, 1.89, 1.56), 0.156, 6);
  }
  const rail = [
    [-2.58, -4.71],
    [-1.47, -3.77],
    [-0.39, -4.33],
  ];
  let prev;
  for (const [x, z] of rail) {
    const pt = new THREE.Vector3(x, gy(x, z) + 1.68, z);
    G0(L("big"), new THREE.CylinderGeometry(0.032, 0.05, 1.74, 7), COL.woodD, [x, pt.y - 0.82, z]);
    G0(L("small"), dome(8, 3), COL.snow, [x, pt.y + 0.03, z], 0, [0.086, 0.061, 0.086]);
    block(x, z, 0.075);
    if (prev) garland(prev, pt, 0.21, Math.round(prev.distanceTo(pt) * 4));
    prev = pt;
  }

  const shopEnd = atG(SHOP.x, SHOP.z, SHOP.rot, 1.09).to(0.81, 1.51, 0.6);
  garland(shopEnd, new THREE.Vector3(4.73, gy(4.73, 3.01) + 1.63, 3.01), 0.23, 7);
  const bridgeX = -1.01,
    bridgeZ = 2.14,
    bridgeY = (x) => 0.162 - 0.26 * (x - bridgeX) ** 2;
  // Low timber footbridge. Sample the arch in deckAt for the walking grid.
  for (let i = -6; i <= 6; i++) {
    const x = bridgeX + i * 0.113;
    G0(L("ground"), plank(0.109, 0.095, 0.72,i), i % 2 ? 0xb0673d : 0x93492e, [x, bridgeY(x) - 0.048, bridgeZ], [0, 0, -0.52 * (x - bridgeX)]);
    for (const side of [-1, 1]) {
      if (i % 3 === 0) G0(L("big"), new THREE.BoxGeometry(0.069, 0.38, 0.075), 0x9f2927, [x, bridgeY(x) + 0.108, bridgeZ + side * 0.354]);
      G0(L("big"), new THREE.BoxGeometry(0.116, 0.054, 0.085), COL.red, [x, bridgeY(x) + 0.29, bridgeZ + side * 0.354], [0, 0, -0.52 * (x - bridgeX)]);
      if (hash2(i, side) > 0.32) G0(L("big"), dome(6, 3), snowCol, [x, bridgeY(x) + 0.31, bridgeZ + side * 0.354], 0, finish ? [.127, .074, .079] : [0.087, 0.039, 0.051]);
    }
  }
  // Sun glints along the drift crests and the path edges.
  const glints = mulberry(2938),
    crystal = new THREE.OctahedronGeometry(1);
  if (!finish) for (let i = 0; i < 670; i++) {
    const x = glints() * 11 - 5.5,
      z = glints() * 6 - 1.45;
    if (T.lakeSD(x, z) < 0.08 || (z > 0.12 && T.bank(x, z) < 0.12) || T.coastSD(x, z) > -0.53) continue;
    const r = 0.008 + 0.021 * glints() ** 3;
    G0(L("flat"), crystal, 0xebfaff, [x, gy(x, z) + 0.013, z], i, [r, r * 1.34, r], 0.4);
  }
  // Low amber lamps on the far bank and on the bridge.
  for (const [x, y, z] of [
    [-.86, 0.54, -1.34],
    [1.69, 0.54, -1.09],
    [-1.35, 0.52, 2.49],
  ]) {
    const foot = z > 2 ? bridgeY(x) : gy(x, z);
    const h = y - foot - 0.12;
    G0(L("big"), new THREE.CylinderGeometry(0.045, 0.058, h, 7), COL.woodD, [x, foot + h / 2, z]);
    G0(L("big"), new THREE.CylinderGeometry(0.092, 0.08, 0.23, 7), 0xffb344, [x, y, z], 0, 1, 1.75);
    G0(L("big"), new THREE.ConeGeometry(0.152, 0.12, 7), COL.redD, [x, y + 0.16, z]);
    G0(L("big"), dome(7, 3), snowCol, [x, y + 0.18, z], 0, [0.115, 0.07, 0.115]);
    halo(new THREE.Vector3(x, y, z), 0.94, 0xffac44);
    if (z < 0) block(x, z, 0.09);
  }
  finish?.banks(T, G0, L("big"), casters);
  paintTerrain();

  /* ---------------- 合并、描边、打标签 */

  // Procedural fallback has more meshes elsewhere in the game. Batch
  // details into their parent here while preserving each distinct tap tag.
  if (!models?.sn3_lodge) {
    for (const name of Object.keys(BK)) {
      const parent = name.endsWith("Fine") ? name.slice(0, -4) : name === "small" || name === "flat" ? "big" : null;
      if (parent) {
        L(parent).push(...BK[name]);
        delete BK[name];
      }
    }
  }
  const emit = (name, line, tag, mat = snMat) => {
    const list = BK[name];
    if (!list || !list.length) return null;
    const m = new THREE.Mesh(merge(list), mat);
    if (finish && (name === "ground" || name === "big")) {
      finish.join(m.geometry, list, name);
      m.material = glowToon(toon, U.glow);
    }
    m.name = "sn-" + name;
    if (line > 0) outlined(m, line);
    if (tag) { m.traverse((o) => { o.userData.what = tag; }); tagged.push(m); }
    root.add(m);
    return m;
  };
  emit("big", 0.024);
  emit("small", 0.012);
  emit("flat", 0);
  emit("ground", 0.014, "isleground");
  emit("groundFine", 0, "isleground");
  for (const [name, tag, line] of [["cabin", "sn:cabin", 0.022], ["fire", "sn:fire", 0.016], ["shop", "sn:shop", 0.018], ["sled", "sn:sled", 0.018], ["icefish", "sn:ice", 0.014], ["bench", "sn:aurora", 0.016]]) {
    emit(name, line, tag);
    emit(name + "Fine", 0, tag);
  }
  snowmen.forEach((m) => tagged.push(m));
  // 雪松单独一个网格（材质能变半透明：角色走到树底下时看得见）
  const canopyMat = glowToon(toon, U.glow, atlas ? { map: atlas, side: THREE.DoubleSide, alphaTest: .39 } : { opacity: 1 });
  const coverage = { value: 1 };
  if (atlas) {
    // Both sides share soft outward normals. Screen-space coverage fades an
    // entire stack of cards together, so overlapping layers cannot hide a player.
    const compile = canopyMat.onBeforeCompile;
    canopyMat.customProgramCacheKey = () => "sn3_fir";
    canopyMat.onBeforeCompile = (sh) => {
      compile(sh);
      sh.uniforms.coverage = coverage;
      sh.fragmentShader = "uniform float coverage;\n" + sh.fragmentShader
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal *= faceDirection;")
        .replace("#include <alphatest_fragment>", `#include <alphatest_fragment>
          vec3 plane = normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
          float facing = abs(dot(plane,normalize(vViewPosition)));
          if (diffuseColor.a * smoothstep(.1, .36, facing) < alphaTest) discard;
          if (coverage < 1. && fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))) > coverage) discard;`);
    };
  }
  let canopyMesh;
  if (atlas) {
    const g = new THREE.BufferGeometry();
    for (const key of ["position", "normal", "color", "uv"]) {
      g.setAttribute(key, new THREE.Float32BufferAttribute(sprays[key], key === "uv" ? 2 : 3));
    }
    g.setAttribute("glow", new THREE.BufferAttribute(new Float32Array(sprays.position.length / 3), 1));
    g.setIndex(sprays.index);
    canopyMesh = new THREE.Mesh(g, canopyMat);
    canopyMesh.raycast = noRay;
    root.add(canopyMesh);
  } else canopyMesh = emit("canopy", 0.03, null, canopyMat);
  const canopyLine = canopyMesh.children[0] ? canopyMesh.children[0].material : {}; // 柔和画风（不描边）下没有外壳子网格，以前这里直接报错、整座岛进不去
  let fadeK = 1;

  /* ---------------- 篝火的火苗（InstancedMesh，不受光）+ 烟囱的烟 */
  const flameGeo = (() => {
    const prof = [];
    for (let i = 0; i <= 8; i++) { const t = i / 8; prof.push(new THREE.Vector2(Math.sin(Math.PI * Math.pow(t, 0.62)) * 0.5 * (1 - t * 0.3) + 0.001, t)); }
    const g = new THREE.LatheGeometry(prof, 8);
    const p = g.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); _c.setHex(y < 0.25 ? 0xfff1a8 : y < 0.6 ? 0xffb238 : 0xff6a2a); col.set([_c.r, _c.g, _c.b], i * 3); }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  })();
  const FL = [[0, 0, 0.36, 0.7, 0], [0.09, 0.05, 0.25, 0.5, 1.3], [-0.09, 0.04, 0.24, 0.46, 2.1], [0.02, -0.09, 0.22, 0.42, 3.4], [0.0, 0.02, 0.18, 0.4, 4.2]];
  const flames = new THREE.InstancedMesh(flameGeo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), FL.length);
  flames.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  flames.setColorAt(FL.length - 1, _c.setRGB(1, 1, 0.85));
  for (let i = 0; i < FL.length - 1; i++) flames.setColorAt(i, _c.setRGB(1, 1, 1));
  flames.raycast = noRay;
  flames.frustumCulled = false;
  root.add(flames);
  const fireY = gy(FIRE.x, FIRE.z) + 0.05;
  let roastT = -99, roastPending = false;
  const smokeN = 7;
  const smoke = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), toon(0xf2f3f8, { transparent: true, opacity: 0.72, depthWrite: false }), smokeN);
  smoke.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  smoke.raycast = noRay;
  smoke.frustumCulled = false;
  smoke.renderOrder = 4;
  root.add(smoke);
  updaters.push((t) => {
    const rk = smooth(0, 0.3, t - roastT) * (1 - smooth(2.2, 3.4, t - roastT)); // 烤棉花糖：火一下子旺起来
    FL.forEach(([x, z, w, h, ph], i) => {
      const f = REDUCED ? 1 : 0.84 + 0.2 * Math.sin(t * 9.1 + ph * 3) * Math.sin(t * 5.3 + ph * 2) + 0.06 * Math.sin(t * 17 + ph);
      const s = 1 + rk * 0.5;
      _q.setFromEuler(_e.set(Math.sin(t * 3.1 + ph) * 0.08, t * 1.4 + ph, Math.cos(t * 2.7 + ph) * 0.08));
      flames.setMatrixAt(i, _m4.compose(_p.set(FIRE.x + x, fireY, FIRE.z + z), _q, _s.set(w * s * (1.05 - f * 0.08), h * f * s * (1 + rk * 0.3), w * s)));
    });
    flames.instanceMatrix.needsUpdate = true;
    const sp = REDUCED ? 0.08 : 0.17;
    for (let i = 0; i < smokeN; i++) {
      const q = (t * sp + i / smokeN) % 1;
      const s = (0.05 + 0.12 * smooth(0, 0.6, q)) * (1 - smooth(0.7, 1, q));
      smoke.setMatrixAt(i, _m4.compose(_p.set(chimneyTop.x + q * 0.45 + Math.sin(q * 6 + i) * 0.06, chimneyTop.y + q * 1.25, chimneyTop.z - q * 0.15), _q.identity(), _s.setScalar(s)));
    }
    smoke.instanceMatrix.needsUpdate = true;
  });

  /* ---------------- 火星 / 雪沫：一个 Points，发射的时候写缓冲，动画全在着色器里 */
  const FXN = 240;
  const fx = (() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(FXN * 3), vel = new Float32Array(FXN * 3), info = new Float32Array(FXN * 4), col = new Float32Array(FXN * 3);
    for (let i = 0; i < FXN; i++) info.set([-999, 1, 0, 0], i * 4);
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aVel", new THREE.BufferAttribute(vel, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aInfo", new THREE.BufferAttribute(info, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aColor", new THREE.BufferAttribute(col, 3).setUsage(THREE.DynamicDrawUsage));
    const UU = { uT: { value: 0 }, uScale: { value: 500 } };
    const pts = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: UU, vertexShader: FX_VS, fragmentShader: FX_FS, transparent: true, depthWrite: false }));
    pts.frustumCulled = false;
    pts.raycast = noRay;
    pts.renderOrder = 7;
    pts.onBeforeRender = pointScale(UU);
    root.add(pts);
    let head = 0, dirty = false;
    return {
      U: UU,
      emit(x, y, z, vx, vy, vz, t0, life, size, grav, color) {
        const i = head; head = (head + 1) % FXN;
        pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
        vel[i * 3] = vx; vel[i * 3 + 1] = vy; vel[i * 3 + 2] = vz;
        info[i * 4] = t0; info[i * 4 + 1] = life; info[i * 4 + 2] = size; info[i * 4 + 3] = grav;
        _c.setHex(color); col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b;
        dirty = true;
      },
      flush() { if (!dirty) return; for (const k of ["position", "aVel", "aInfo", "aColor"]) g.attributes[k].needsUpdate = true; dirty = false; },
    };
  })();
  const SPARK = [0xffb040, 0xffe080, 0xff7a30, 0xfff0b0];
  let sparkAcc = 0;
  const pendingBursts = [];
  // 一团亮晶晶的雪沫：大团的白雪 + 几颗淡蓝 / 淡金的闪光往上飘
  function snowPuff(c, t, n = 36) {
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2, sp = 0.45 + rnd() * 1.0, sparkle = i % 4 === 0;
      fx.emit(c.x + Math.cos(a) * 0.15, c.y + 0.2 + rnd() * 0.35, c.z + Math.sin(a) * 0.15, Math.cos(a) * sp, (sparkle ? 1.6 : 1.1) + rnd() * 1.3, Math.sin(a) * sp, t + rnd() * 0.1,
        sparkle ? 1.2 + rnd() * 0.5 : 0.75 + rnd() * 0.45, sparkle ? 0.07 + rnd() * 0.04 : 0.1 + rnd() * 0.08, sparkle ? 0.8 : 3.0, sparkle ? (i % 8 === 0 ? 0xfff2b0 : 0x9fdcff) : i % 3 ? 0xffffff : 0xdbe8ff);
    }
  }
  updaters.push((t, dt) => {
    fx.U.uT.value = t;
    if (roastPending) {
      roastPending = false; roastT = t;
      for (let i = 0; i < 44; i++) { const a = rnd() * Math.PI * 2, sp = 0.2 + rnd() * 0.6; fx.emit(FIRE.x + Math.cos(a) * 0.1, fireY + 0.3, FIRE.z + Math.sin(a) * 0.1, Math.cos(a) * sp, 1.6 + rnd() * 1.6, Math.sin(a) * sp, t + rnd() * 0.25, 0.9 + rnd() * 0.8, 0.045 + rnd() * 0.04, 0.9, SPARK[i % 4]); }
    }
    while (pendingBursts.length) snowPuff(pendingBursts.shift(), t);
    // 平时：篝火时不时冒一颗火星
    sparkAcc += Math.min(dt, 0.1);
    const every = REDUCED ? 0.4 : 0.11;
    while (sparkAcc > every) {
      sparkAcc -= every;
      fx.emit(FIRE.x + (rnd() - 0.5) * 0.18, fireY + 0.35, FIRE.z + (rnd() - 0.5) * 0.18, (rnd() - 0.5) * 0.18, 0.45 + rnd() * 0.45, (rnd() - 0.5) * 0.18, t, 0.9 + rnd() * 0.7, 0.035 + rnd() * 0.02, -0.25, SPARK[(rnd() * 4) | 0]);
    }
  });

  /* ---------------- 雪橇：平时停在起点，sledRun() 时顺着滑道滑下来（~3 秒），在终点停一会儿再回到起点 */
  const sled = (() => {
    const list = [];
    sledParts(at(0, 0, 0), list, 1.15);
    // 雪橇上绑着一个小礼物盒
    list.push(part(new THREE.BoxGeometry(0.16, 0.12, 0.14), 0x4f9fd8, [0, 0.21, -0.12]));
    list.push(part(new THREE.BoxGeometry(0.17, 0.125, 0.03), COL.gold, [0, 0.21, -0.12]));
    const m = new THREE.Mesh(merge(list), snMat);
    outlined(m, 0.012);
    m.traverse((o) => { o.userData.what = "sn:sled"; });
    m.name = "sn-sled";
    const g = new THREE.Group();
    g.add(m);
    root.add(g);
    tagged.push(m);
    return g;
  })();
  const RUN_S0 = 0.62, RUN_S1 = T.UL - 0.35;
  const runPose = (s, roll = 0) => {
    const p = T.run.at(s), y = T.runY(s) - 0.035 * smooth(0.3, 0.6, s) * (1 - smooth(T.UL - 0.8, T.UL - 0.1, s));
    const y2 = T.runY(Math.min(T.UL, s + 0.15)), pitch = Math.atan2(y - y2, 0.15);
    sled.position.set(p.x, y, p.z);
    sled.rotation.set(0, 0, 0);
    sled.rotation.order = "YXZ";
    sled.rotation.y = Math.atan2(p.tx, p.tz);
    sled.rotation.x = pitch * 0.9;
    sled.rotation.z = roll;
  };
  runPose(RUN_S0);
  let sledT = -99, sledPending = false;
  const SLIDE = 3.0, REST = 2.2;
  updaters.push((t, dt) => {
    if (sledPending) { sledPending = false; sledT = t; }
    const a = t - sledT;
    if (a < 0 || a > SLIDE + REST + 0.8) { runPose(RUN_S0); sled.scale.setScalar(1); return; }
    if (a <= SLIDE) {
      const k = a / SLIDE, e = k * k * (1.6 - 0.6 * k); // 先慢后快、最后稍微收一点
      const s = lerp(RUN_S0, RUN_S1, e);
      const p0 = T.run.at(s), p1 = T.run.at(Math.min(T.UL, s + 0.3));
      const turn = p0.tx * p1.tz - p0.tz * p1.tx; // 弯道上往里侧压一点
      runPose(s, -turn * 3.5 + Math.sin(a * 13) * 0.03);
      sled.position.y += Math.abs(Math.sin(a * 11)) * 0.015;
      sled.scale.setScalar(1);
      if (!REDUCED && k > 0.15 && rnd() < dt * 30) {
        const p = T.run.at(s - 0.25);
        fx.emit(p.x + (rnd() - 0.5) * 0.25, T.runY(s - 0.25) + 0.05, p.z + (rnd() - 0.5) * 0.25, (rnd() - 0.5) * 0.6, 0.6 + rnd() * 0.6, (rnd() - 0.5) * 0.6, t, 0.5 + rnd() * 0.3, 0.05 + rnd() * 0.04, 2.6, rnd() < 0.3 ? 0xdbeaff : 0xffffff);
      }
      if (a + dt > SLIDE) snowPuff(sled.position, t, 16);
    } else if (a <= SLIDE + REST) {
      runPose(RUN_S1);
    } else {
      // 缩小消失，再在起点长出来
      const k = (a - SLIDE - REST) / 0.8;
      if (k < 0.5) { runPose(RUN_S1); sled.scale.setScalar(1 - k * 2); } else { runPose(RUN_S0); sled.scale.setScalar((k - 0.5) * 2); }
    }
  });

  /* ---------------- 雪兔：三只，在空地上蹦蹦跳跳（InstancedMesh + 描边） */
  {
    const W = 0xfbfcff;
    const g = merge([
      part(new THREE.SphereGeometry(0.09, 10, 8), W, [0, 0.08, 0], 0, [0.9, 0.85, 1.15]),
      part(new THREE.SphereGeometry(0.066, 10, 8), W, [0, 0.15, 0.09]),
      part(new THREE.SphereGeometry(0.028, 6, 4), W, [0, 0.1, -0.11]),
      ...[-1, 1].flatMap((sx) => [
        part(new THREE.SphereGeometry(0.022, 6, 4), W, [sx * 0.026, 0.235, 0.07], [-0.25, 0, sx * 0.18], [1, 3.0, 0.6]),
        part(new THREE.SphereGeometry(0.012, 6, 4), COL.pink, [sx * 0.026, 0.235, 0.083], [-0.25, 0, sx * 0.18], [0.8, 3.6, 0.4]),
        part(new THREE.SphereGeometry(0.012, 6, 4), COL.coal, [sx * 0.036, 0.165, 0.143]),
        part(new THREE.SphereGeometry(0.014, 6, 4), 0xf6c7d0, [sx * 0.045, 0.135, 0.13], 0, [1, 0.6, 0.4]),
      ]),
      part(new THREE.SphereGeometry(0.01, 6, 4), COL.pink, [0, 0.152, 0.155]),
    ]);
    const NB = 3;
    const im = new THREE.InstancedMesh(g, snMat, NB);
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    im.frustumCulled = false;
    im.raycast = noRay;
    outlineInstanced(im, outlined, 0.008);
    root.add(im);
    const zones = [[-1.7, 3.95, 0.7], [3.95, 2.05, 0.6], [-0.85, -4.65, 0.75]];
    const okAt = (x, z, zn) => (x - zn[0]) ** 2 + (z - zn[1]) ** 2 < zn[2] ** 2 && !waterAt(x, z) && !blockers.some((b) => (x - b.x) ** 2 + (z - b.z) ** 2 < (b.r + 0.08) ** 2);
    const B = zones.map((zn, i) => ({ zn, x: zn[0], z: zn[1], y: gy(zn[0], zn[1]), x0: zn[0], z0: zn[1], y0: 0, x1: zn[0], z1: zn[1], y1: 0, yaw: i * 2, t: 0, hop: 0, rest: 0.5 + i * 0.7, left: 0 }));
    B.forEach((b) => { b.y0 = b.y1 = b.y; });
    const step = (t, dt) => {
      B.forEach((b, i) => {
        if (b.hop > 0) {
          b.hop -= dt;
          const k = 1 - Math.max(0, b.hop) / 0.3;
          b.x = lerp(b.x0, b.x1, k); b.z = lerp(b.z0, b.z1, k); b.y = lerp(b.y0, b.y1, k) + Math.sin(k * Math.PI) * 0.1;
          if (b.hop <= 0) { b.left--; if (b.left <= 0) b.rest = 0.6 + rnd() * 2.2; else b.rest = 0.08; }
        } else if ((b.rest -= dt) <= 0) {
          if (b.left <= 0) { b.left = 2 + ((rnd() * 4) | 0); b.yaw += (rnd() - 0.5) * 2.2; }
          let tries = 0;
          for (; tries < 6; tries++) {
            const nx = b.x + Math.sin(b.yaw) * 0.22, nz = b.z + Math.cos(b.yaw) * 0.22;
            if (okAt(nx, nz, b.zn)) { b.x0 = b.x; b.z0 = b.z; b.y0 = gy(b.x, b.z); b.x1 = nx; b.z1 = nz; b.y1 = gy(nx, nz); b.hop = 0.3; break; }
            b.yaw += 1.1 + rnd();
          }
          if (tries === 6) b.rest = 0.5;
        }
        const sit = b.hop > 0 ? 0 : 1;
        _q.setFromEuler(_e.set(b.hop > 0 ? -0.25 : Math.sin(t * 2 + i) * 0.03, b.yaw, 0));
        im.setMatrixAt(i, _m4.compose(_p.set(b.x, b.y, b.z), _q, _s.set(1, 1 - sit * 0.06 + sit * Math.sin(t * 9 + i * 3) * 0.015, 1)));
      });
      im.instanceMatrix.needsUpdate = true;
    };
    step(0, 0);
    updaters.push((t, dt) => step(t, REDUCED ? dt * 0.4 : Math.min(dt, 0.1)));
  }

  /* ---------------- 雪花：一个 Points，全岛都在下 */
  {
    const N = REDUCED ? 160 : 650, H = 9;
    const pos = new Float32Array(N * 3), seed = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) {
      pos.set([(rnd() - 0.5) * 19, rnd() * H, -9.5 + rnd() * 19.5], i * 3);
      seed.set([rnd(), rnd(), rnd(), rnd()], i * 4);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4));
    const UU = { uT: { value: 0 }, uScale: { value: 500 }, uH: { value: H }, uY0: { value: SY }, uSpeed: { value: REDUCED ? 0.25 : 0.6 }, uNight: { value: 0 } };
    const pts = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: UU, vertexShader: SNOW_VS, fragmentShader: SNOW_FS, transparent: true, depthWrite: false }));
    pts.frustumCulled = false;
    pts.raycast = noRay;
    pts.renderOrder = 6;
    pts.onBeforeRender = pointScale(UU);
    pts.name = "sn-snowfall";
    root.add(pts);
    updaters.push((t) => { UU.uT.value = t; });
    nightFns.push((k) => { UU.uNight.value = k; });
  }

  /* ---------------- 极光：远处海面上方的几条光帘（加色混合、不受雾、不写深度），夜里才有 */
  const aurora = (() => {
    const CURT = [
      { x0: -18, x1: 7, z: -15.5, amp: 2.2, k: 4.2, y0: 0.9, h: 8.5, ph: 0.0 },
      { x0: -7, x1: 18, z: -18.5, amp: 2.8, k: 3.6, y0: 0.9, h: 9.5, ph: 1.7 },
      { x0: -13, x1: 13, z: -22, amp: 3.0, k: 3.0, y0: 1.6, h: 9.0, ph: 3.1 },
      { x0: -16, x1: -1, z: -12.5, amp: 1.4, k: 5.0, y0: 0.5, h: 6.0, ph: 4.4 },
      { x0: 2, x1: 15, z: -13.5, amp: 1.6, k: 4.4, y0: 0.6, h: 6.4, ph: 5.3 },
    ];
    const pos = [], aA = [], idx = [];
    CURT.forEach((c, ci) => {
      const NU = 96, NV = 7, base = pos.length / 3;
      for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
        const u = i / NU, v = Math.pow(j / NV, 1.35);
        pos.push(lerp(c.x0, c.x1, u), c.y0 + v * c.h + Math.sin(u * 3 + c.ph) * 0.7, c.z + Math.sin(u * c.k + c.ph) * c.amp);
        aA.push(u, v, ci, c.ph);
      }
      for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = base + j * (NU + 1) + i, b = a + 1, c2 = a + NU + 1, d = c2 + 1; idx.push(a, b, c2, b, d, c2); }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aA", new THREE.Float32BufferAttribute(aA, 4));
    g.setIndex(idx);
    g.computeBoundingSphere();
    const UU = { uT: { value: 0 }, uK: { value: 0 }, uBoost: { value: 0 } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: UU, vertexShader: AUR_VS, fragmentShader: AUR_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
    m.raycast = noRay;
    m.renderOrder = 3;
    m.frustumCulled = false;
    m.name = "sn-aurora";
    m.visible = false;
    root.add(m);
    return { m, U: UU };
  })();
  let boostT = -99, boostPending = false;

  /* ---------------- 夜里：灯晕（一个 Points） */
  const glowTex = (glowSprite && glowSprite(0xffffff, 1).material.map) || makeGlowTex();
  const haloPts = makePoints(halos, glowTex, 1);
  root.add(haloPts);
  let nightK = 0;
  updaters.push((t) => {
    const flick = 0.9 + 0.06 * Math.sin(t * 7.3) * Math.sin(t * 3.1) + 0.04 * Math.sin(t * 17.0);
    U.glow.value = nightK * 0.95 * flick;
    haloPts.userData.U.uK.value = nightK * (finish ? 0.91 : 1.2);
    haloPts.userData.U.uT.value = t;
    haloPts.visible = nightK > 0.01;
    // 极光：夜深（k > 0.5）才出来；auroraBoost 之后 ~8 秒更亮、飘得更快
    if (boostPending) { boostPending = false; boostT = t; }
    const b = smooth(0, 0.8, t - boostT) * (1 - smooth(6.5, 8.5, t - boostT));
    const ak = smooth(0.5, 0.85, nightK);
    aurora.U.uT.value = t; aurora.U.uBoost.value = b; aurora.U.uK.value = ak;
    aurora.m.visible = ak > 0.01;
    U.ice.uAur.value = ak; U.ice.uBoost.value = b;
  });

  /* ---------------- 交互点 / 站位 */
  const V = (x, z, y) => new THREE.Vector3(x, y ?? heightAt(x, z), z);
  const grounded = (v) => V(v.x, v.z);
  const spots = {
    pierTip: V(PIER.x, PIER.z1 - 0.4, deckY),
    pierMid: V(PIER.x, Math.min(PIER.z1 - 1.4, Math.max(PIER.z0 + 1.0, 5.85)), deckY),
    iceHole: grounded(iceSpots.stand),
    iceBob: new THREE.Vector3(HOLE.x + 0.04, ICE_Y - 0.045, HOLE.z + 0.02),
    sledTop: grounded(sledSpots.top),
    cabinDoor: grounded(cabinSpots.door),
    campfire: V(FIRE.x + 1.0, FIRE.z + 0.38),
    snowman: V(SNOWMAN.x, SNOWMAN.z),
    snowmanAt: V(SNOWMAN.x - 0.72, SNOWMAN.z + 0.55),
    aurora: grounded(benchSpots.stand),
    shop: grounded(shopSpots.front),
    natives: { penguin: grounded(shopSpots.penguin), polarbear: grounded(cabinSpots.bear), reindeer: grounded(sledSpots.reindeer) },
    residents: [V(-1.35, 3.3), V(1.55, 1.3), V(-1.65, 1.55)],
    photo: V(0.05, -4.35), // 山顶前沿：背后是雪峰和雪橇小屋，前面能看到整个小村子
  };
  // 三位岛民站着朝哪（rotation.y；0 = 朝 +z 镜头）：企鹅朝着来买东西的人，北极熊站在木屋门口朝路，驯鹿看着上山的坡道
  const nativeRot = { penguin: SHOP.rot - 0.35, polarbear: 0.55, reindeer: -0.75 };

  /* ---------------- 接口 */
  function deckAt(x, z) {
    if (Math.abs(x-bridgeX)<.737 && Math.abs(z-bridgeZ)<.36) return bridgeY(x);
    if (Math.abs(x - PIER.x) < PIER.half && z > PIER.z0 && z < PIER.z1) return deckY;
    return null;
  }
  function setNight(k) { nightK = clamp01(k); for (const f of nightFns) f(nightK); }
  function update(t, dt = 1 / 60, focus) {
    for (const f of updaters) f(t, dt);
    fx.flush();
    finish?.focus(focus);
    // 角色走到雪松底下：树变半透明（focus = 一个或几个角色位置）
    let under = false;
    if (focus) for (const p of Array.isArray(focus) ? focus : [focus]) if (p && canopyList.some((c) => (p.x - c.x) ** 2 + (p.z - c.z) ** 2 < c.r * c.r)) under = true;
    fadeK += ((under ? 0.3 : 1) - fadeK) * Math.min(1, dt * 6);
    if (atlas) { coverage.value = fadeK; return; }
    canopyMat.opacity = canopyLine.opacity = fadeK;
    canopyMat.transparent = canopyLine.transparent = fadeK < 0.99;
    canopyMat.depthWrite = canopyLine.depthWrite = fadeK > 0.95;
  }
  // 雪人：n = 滚好了几个雪球（0..2），done = 两个人一起堆好了（戴上帽子、围巾）
  function setSnowman({ n = 0, done = false } = {}) {
    const st = done ? 3 : Math.max(0, Math.min(2, n | 0));
    snowmen.forEach((m, i) => { m.visible = i === st; });
  }
  function auroraBoost() { boostPending = true; }
  function sledRun() { sledPending = true; }
  function roast() { roastPending = true; }
  function burstSnow(pos) {
    const c = pos || spots.snowman;
    pendingBursts.push(new THREE.Vector3(c.x, c.y ?? heightAt(c.x, c.z), c.z));
  }
  finish?.install(root, casters, halos, toon);
  setNight(0);
  update(0, 0);
  // 调试：网格数、三角形数（描边外壳也算），按网格排个序
  function stats() {
    let tris = 0, meshes = 0;
    const per = [];
    root.traverse((o) => {
      if (!o.isMesh && !o.isPoints) return;
      meshes++;
      const g = o.geometry, n = g.index ? g.index.count / 3 : g.attributes.position.count / 3;
      const k = o.isInstancedMesh ? n * o.count : o.isPoints ? 0 : n;
      tris += k;
      per.push([(o.name || (o.parent && o.parent.name + ">") || o.type), Math.round(k)]);
    });
    per.sort((a, b) => b[1] - a[1]);
    return { meshes, tris: Math.round(tris), blockers: blockers.length, halos: halos.length, top: per.slice(0, 14) };
  }

  return {
    root, heightAt, waterAt, deckAt, blockers, spots, nativeRot,
    snowActor: finish?.actor, setQuality: finish?.setQuality, setupShadows: finish?.setupShadows,
    update, setNight, setSnowman, auroraBoost, sledRun, roast, burstSnow,
    canopy: canopyList.map(({ x, z, r }) => ({ x, z, r })),
    pier: { x: PIER.x, z0: PIER.z0, z1: PIER.z1, half: PIER.half, deckY },
    tagged, stats,
  };
}

/* ================================================================ 主岛上能摆的冬日小装饰 */
// 每件原点在地面中心，宽 ≤ 0.9、高 ≤ 1.3，≤ 6 次绘制（一个顶点色网格 + 描边 + 可能一个光晕）
export function buildWinterDecor(id, { toon, outlined }) {
  const root = new THREE.Group();
  root.name = "sn-" + id;
  const list = [];
  const P = at(0, 0, 0);
  const uGlow = { value: 0 };
  const mat = glowToon(toon, uGlow);
  const glowAt = [];
  const finish = (line = 0.02) => {
    const m = new THREE.Mesh(merge(list), mat);
    outlined(m, line);
    root.add(m);
    return m;
  };
  // 夜灯：一个光晕小精灵，带 userData.night —— decor3d 的 update 夜里会把它的 intensity 设成 1.6、白天设成 0；
  // anim 读这个值，点亮光晕和灯（不用真的点光源）
  const nightLight = (x, y, z, color = 0xffc870, size = 0.9) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexOnce(), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    s.position.set(x, y, z);
    s.scale.setScalar(size);
    s.raycast = noRay;
    s.intensity = 0;
    s.userData.night = true;
    root.add(s);
    glowAt.push(s);
  };
  const lampAnim = (t) => {
    const on = glowAt.length && glowAt[0].intensity > 0.05 ? 1 : 0;
    uGlow.value += (on * (0.85 + 0.1 * Math.sin(t * 6.1) * Math.sin(t * 2.3)) - uGlow.value) * 0.15;
    for (const s of glowAt) s.material.opacity = uGlow.value * 0.85;
  };

  if (id === "snowman_mini") {
    snowmanParts(at(0, 0, 0, 0, 0.62), list, 3, false);
    P(list, dome(12, 4), snowCol, [0, 0, 0], 0, [0.34, 0.06, 0.34]);
    finish(0.016);
  } else if (id === "ice_lantern") {
    // 小雪堆上一盏冰块灯 + 两个小雪球
    const hy = iceLanternParts(P, list, 1.7);
    for (const [x, z, r] of [[0.3, 0.12, 0.08], [-0.28, 0.16, 0.065], [0.22, -0.24, 0.055]]) P(list, new THREE.SphereGeometry(r, 9, 7), snowCol, [x, r * 0.8, z]);
    finish(0.016);
    nightLight(0, hy, 0, 0xffc870, 0.9);
    root.userData.anim = lampAnim;
  } else if (id === "sled_mini") {
    sledParts(P, list, 1.25, [0, 0, 0], 0);
    // 绑在上面的礼物盒 + 一条叠好的红格子毯
    P(list, new THREE.BoxGeometry(0.2, 0.16, 0.18), 0x4f9fd8, [0, 0.25, -0.15]);
    P(list, new THREE.BoxGeometry(0.21, 0.165, 0.035), COL.gold, [0, 0.25, -0.15]);
    P(list, new THREE.BoxGeometry(0.035, 0.165, 0.19), COL.gold, [0, 0.25, -0.15]);
    P(list, new THREE.SphereGeometry(0.035, 8, 6), COL.gold, [0, 0.345, -0.15], 0, [1.4, 0.8, 1]);
    P(list, new THREE.BoxGeometry(0.3, 0.07, 0.2, 6, 1, 4), { face: (x, y, z) => ((Math.floor((x + 1) * 20) + Math.floor((z + 1) * 20)) % 2 ? COL.red : COL.white) }, [0, 0.2, 0.12]);
    finish(0.014);
  } else if (id === "fir_lights") {
    firParts(P, list, 1.04, 3, 4);
    // 一圈圈彩灯 + 顶上的金星星
    for (let i = 0; i < 16; i++) {
      const k = i / 16, a = k * Math.PI * 2 * 2.6, y = 0.26 + k * 0.63, r = 0.335 * (1 - k * 0.78) + 0.02;
      P(list, new THREE.SphereGeometry(0.028, 7, 5), LIGHTS[i % LIGHTS.length], [Math.cos(a) * r, y, Math.sin(a) * r], 0, 1, 1.4);
    }
    const st = new THREE.Shape();
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.045 : 0.1; i ? st.lineTo(Math.cos(a) * r, Math.sin(a) * r) : st.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    P(list, new THREE.ExtrudeGeometry(st, { depth: 0.03, bevelEnabled: false }), COL.gold, [0, 1.1, -0.015], 0, 1, 1.2);
    finish(0.014);
    nightLight(0, 0.7, 0.05, 0xffe0a0, 1.3);
    root.userData.anim = lampAnim;
  } else if (id === "igloo_mini") {
    const { glowAt: g } = iglooParts(P, list, 0.38);
    // 门口插着一面小旗
    P(list, new THREE.CylinderGeometry(0.01, 0.01, 0.5, 5), COL.woodD, [0.3, 0.25, 0.22]);
    P(list, new THREE.ConeGeometry(0.06, 0.16, 3), COL.red, [0.37, 0.44, 0.22], [0, 0, -Math.PI / 2], [1, 1, 0.2]);
    finish(0.014);
    nightLight(g[0], g[1] + 0.02, g[2], 0xffb060, 0.8);
    root.userData.anim = lampAnim;
  } else {
    throw new Error("unknown winter decor: " + id);
  }
  return { root };
}
export const WINTER_DECOR_IDS = ["snowman_mini", "ice_lantern", "sled_mini", "fir_lights", "igloo_mini"];
