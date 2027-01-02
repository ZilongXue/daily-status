import { paint } from "./look3d.js?v=83";
import { HOME } from "./scale3d.js?v=83";
// The valley floor doubles as the level building area. Elevations in world units.
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

export const SEA_Y = -0.85;
const UPPER_H = 1.5;
// v26 扩岛：整座主岛的布局（海岸线、草地、高台、河、水潭、菜地、土路……）按 ISLE_K 往外放大，
// 但坡宽、崖宽、河宽、水潭大小这些不放大，所以多出来的基本都是能走的平地。
// 其它文件里摆在主岛上的东西（小屋、床、树、装饰的固定位置……）也都乘 ISLE_K（见 kx / kv）。
// v49 再扩：1.25 → 1.55（面积约 1.5 倍），高台往后加深一截（菜地、小屋、工坊不再挤在一条窄台子上）。
export const ISLE_K = 1.55;
// v26 时在别的文件里直接写死的世界坐标（花田、小树林……）是按 1.25 摆的，乘它换算到现在的 ISLE_K
export const V26 = ISLE_K / 1.25;
const k2 = (pts) => pts.map(([x, z]) => [x * ISLE_K, z * ISLE_K]);

/* ---------------------------------------------------------------- 设计好的轮廓（x, z）；z 正方向朝默认镜头 */
const COAST = [
  [1.7,7.05],[3.4,7.53],[4.42,7.96],[5.5,7.49],[5.95,6.28],[5.8,5.24],[6.88,4.42],
  [7.65,3.92],[7.75,2.78],[8.85,1.65],[9.24,0.68],[8.68,-0.46],[8.43,-2.14],
  [7.53,-2.98],[7.18,-4.38],[7.57,-6.13],[6.97,-7.52],[5.81,-9.2],[4.5,-10.52],
  [3.05,-10.9],[1.1,-11.63],[-0.8,-11.99],[-3.44,-11.67],[-5.15,-10.55],
  [-6.61,-8.69],[-7.75,-6.52],[-7.84,-5.14],[-8.94,-4.09],[-8.72,-3.23],
  [-7.28,-2.72],[-6.49,-1.62],[-6.21,-0.28],[-6.92,1.22],[-8.07,2.24],
  [-7.34,3.39],[-6.23,3.67],[-5.55,4.89],[-4.97,6.83],[-4.05,7.74],[-2.69,7.68],[-0.93,7.22],
];
// Simplified contours for the treasure map.
const MEADOW = [[0,5.45],[3.8,5.6],[5.28,6.24],[5.45,4.87],[7.15,3.55],[7.49,2.2],
  [8.54,0.68],[7.82,-2.1],[6.64,-3.58],[6.65,-6.42],[4.58,-8.15],[-4.6,-8.43],
  [-7.2,-5.16],[-8.22,-3.8],[-6.62,-3.1],[-5.51,-1.46],[-5.28,0.56],[-6.98,2.41],
  [-5.15,3.63],[-4.23,6.53],[-2.98,5.73]];
const UPPER = [[-7,-4.44],[-5.74,-4.01],[-3.62,-5.08],[-1.94,-5.4],[-0.22,-5.58],
  [2.68,-5.47],[5.22,-3.93],[6.69,-2.79],[6.45,-6.7],[4.66,-9.43],[0.45,-10.66],
  [-3.53,-10.41],[-6.33,-7.67]];
export const FALL_TOP = { x: -1.25 * ISLE_K, z: -3.54 * ISLE_K };
export const POOL = { x: FALL_TOP.x, z: FALL_TOP.z + 0.59, r: 0.55 };
const SPRING = { x: -1.95 * ISLE_K, z: -5.45 * ISLE_K, r: 0.42 }; // 高台上的泉水小池
const RIVER = [[POOL.x, POOL.z], ...k2([[-1.95, -2.75], [-2.6, -2.35], [-3.1, -1.75], [-3.55, -1.1], [-4.1, -0.7], [-4.8, -0.45], [-5.6, -0.3], [-6.3, -0.2]])];
// 高台上的小泉眼 → 瀑布口
const CREEK = [...k2([[-1.94, -5.36], [-1.6, -4.5], [-1.4, -4.05]]), [FALL_TOP.x, FALL_TOP.z - 0.01]];
export const BRIDGE = { x: -3.1 * ISLE_K, z: -1.75 * ISLE_K };
export const FARM = { x: 2.05, z: -7.98 }; // 高台上的菜地中心（高度 = 高台顶）
export const FARM2 = { x: 2.12, z: -5.92, y: 1.12, half: 0.86 }; // 第二块菜地（扩到 9 块以上才出现）：在第一块前面，手机默认镜头里不会被房子、果树和屏幕边挡住；half = 半边长
// 圆润的石头：球体按噪声轻轻鼓包、压扁一点（和树、云一个"软"风格，不要棱角分明的多面体）
// 所有石头同一个描边粗细（世界单位），不再随石头大小 / 缩放变
export const ROCK_LINE = 0.016;
// 石头放在地上的高度：平底 + 一点点（让描边在底边也露出来）
export const rockLift = (r, squash = 0.75) => r * squash * 0.3 + ROCK_LINE;
export function softRock(r, seed = 1, squash = 0.75) {
  // v40 石头重做：以前是噪声捏的圆球（像随手涂的颜料团）。现在是"切出来的鹅卵石"：
  // 先拉成不规则的椭球，再用几刀平面削出大切面，底部削平；切面之间保留圆角（平滑法线），卡通光一照亮暗面分明
  const R = (k) => { const x = Math.sin(seed * 91.7 + k * 37.3) * 43758.5453; return x - Math.floor(x); };
  const g = mergeVertices(new THREE.IcosahedronGeometry(1, r > 0.1 ? 2 : 1));
  const p = g.attributes.position, v = new THREE.Vector3();
  const sx = 1 + (R(1) - 0.5) * 0.4, sz = 1 + (R(2) - 0.5) * 0.4;
  const cuts = [];
  for (let i = 0; i < 7; i++) {
    const th = (i / 7 + R(10 + i) * 0.12) * Math.PI * 2, ph = 0.35 + R(20 + i) * 0.85; // 切面多在侧上方
    cuts.push([new THREE.Vector3(Math.cos(th) * Math.sin(ph), Math.cos(ph), Math.sin(th) * Math.sin(ph)), 0.6 + R(30 + i) * 0.14]);
  }
  cuts.push([new THREE.Vector3((R(40) - 0.5) * 0.5, 1, (R(41) - 0.5) * 0.5).normalize(), 0.62 + R(42) * 0.12]); // 顶上一个平面
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    for (const [n, d] of cuts) { const k = v.dot(n) - d; if (k > 0) v.addScaledVector(n, -k); }
    if (v.y < -0.3) v.y = -0.3 + (v.y + 0.3) * 0.1; // y = -0.3 是底 // 底部压平，放在地上稳
    p.setXYZ(i, v.x * sx * r, v.y * r * squash, v.z * sz * r);
  }
  g.computeVertexNormals();
  // 顶点色：顶上受光偏暖偏亮、底部压暗偏冷（像手绘的石头），材质要开 vertexColors
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const t = Math.max(0, Math.min(1, (p.getY(i) / (r * squash) + 0.3) / 1.0));
    col[i * 3] = 0.72 + t * 0.4; col[i * 3 + 1] = 0.74 + t * 0.36; col[i * 3 + 2] = 0.8 + t * 0.26;
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}
// 土路：家 → 码头，家 → 床，家 → 小桥
const PATHS = [[[0.35, 0.75], [0.5, 1.6], [0.6, 2.45], [0.75, 3.4]], [[0.35, 0.75], [-0.4, 0.15], [-1.1, -0.35], [-2.0, -0.95], [-2.65, -1.35]], [[0.35, 0.75], [1.2, 0.2], [2.0, -0.2]]].map(k2);
// 面板里的俯视小地图（藏宝）和草丛避让用
export const MAP = { COAST, MEADOW, UPPER, RIVER };
export const PATH_LINES = PATHS;

/* ---------------------------------------------------------------- 小工具 */
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  const a = hash2(i, j), b = hash2(i + 1, j), c = hash2(i, j + 1), d = hash2(i + 1, j + 1);
  return (a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv) * 2 - 1;
}
const fbm = (x, y) => vnoise(x, y) * 0.6 + vnoise(x * 2.1 + 5, y * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3 + 9) * 0.1;

// 闭合样条 → 折线，带符号距离（里面为负）
function polyFrom(pts, closed = true, n = 200) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), closed, "centripetal");
  return curve.getSpacedPoints(n).map((p) => [p.x, p.z]);
}
// 点到线段距离的平方（v16：不用 Math.hypot、也不在循环里开方，地形生成快好几倍）
function segDist2(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz || 1;
  let t = ((px - ax) * dx + (pz - az) * dz) / L;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const ex = px - ax - dx * t, ez = pz - az - dz * t;
  return ex * ex + ez * ez;
}
function makeSDF(poly) {
  const n = poly.length, xs = Float64Array.from(poly, (p) => p[0]), zs = Float64Array.from(poly, (p) => p[1]);
  // 粗筛：包围盒外面直接用到包围盒的距离下界，省点算力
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
function makeLineDist(poly) {
  const n = poly.length, xs = Float64Array.from(poly, (p) => p[0]), zs = Float64Array.from(poly, (p) => p[1]);
  return (x, z) => {
    let d = Infinity;
    for (let i = 1; i < n; i++) {
      const s = segDist2(x, z, xs[i - 1], zs[i - 1], xs[i], zs[i]);
      if (s < d) d = s;
    }
    return Math.sqrt(d);
  };
}

/* ---------------------------------------------------------------- 高度 */
const coastSD = makeSDF(polyFrom(COAST));
const meadowSD = makeSDF(polyFrom(MEADOW));
const upperSD = makeSDF(polyFrom(UPPER));
const riverPoly = polyFrom(RIVER, false, 80), creekPoly = polyFrom(CREEK, false, 20);
const riverD = makeLineDist(riverPoly), creekD = makeLineDist(creekPoly);

// 草地磨痕：只在小路的包围盒内计算到各段的距离
function trailDist(points, margin) {
  const xs = points.map(p => p[0]), zs = points.map(p => p[1]);
  const x0 = Math.min(...xs) - margin, x1 = Math.max(...xs) + margin;
  const z0 = Math.min(...zs) - margin, z1 = Math.max(...zs) + margin;
  const dist = makeLineDist(points);
  return (x, z) => x < x0 || x > x1 || z < z0 || z > z1 ? Infinity : dist(x, z);
}
const pathDs = PATHS.map((p) => trailDist(polyFrom(p, false, 30), 0.56));
// 沿 home3d.js 的 STONE_PATH，再从木梯延伸到门口（避免循环引用）
const stoneD = trailDist(k2([[0.35, 0.75], [0.12, -0.35], [0.15, -1.45], [-0.15, -2.45],
  [-0.3, -3.05], [-0.3, -3.7], [-0.64, -4.25]]), 0.4);

// 不带河道的地形（河面高度也用它）
const bell = (u, v) => Math.exp(-u * u - v * v);
function landH(x, z) {
  const inland = -coastSD(x, z);
  if (inland <= 0) return SEA_Y + Math.max(-1.5, inland * (0.4 - 0.22 * inland));
  const r = Math.hypot(x, z);
  const outer = smooth(5.32, 6.95, r);
  const n = fbm(x * 0.84, z * 0.84);
  // A broad strand at the dock, pocket beaches between the spurs.
  const point = Math.max(
    smooth(4.4, 6.8, x) * smooth(5.4, 2.4, z),
    smooth(-5.4, -7.6, x),
    smooth(3.4, 5.6, x) * smooth(4.5, 6, z),
    smooth(-3, -4.7, x) * smooth(4.9, 6, z),
  );
  const strand = (1 - point) * smooth(-4, -1, z);
  const width = 1.04 + strand * (1.26 + 0.73 * smooth(2, 6, z)) + n * 0.46;
  const beach = smooth(0, width, inland);
  let h = SEA_Y * (1 - beach) * Math.max(outer, smooth(5.34, 6.12, r) * smooth(1.25, 0, inland));
  h +=
    outer *
    beach *
    (n * 0.14 +
      0.52 * bell((x - 4.92) / 1.3, (z - 5.33) / 1.65) +
      0.44 * bell((x + 6.67) / 1.54, (z - 2.85) / 1.15) +
      0.2 * bell((x + 3.99) / 1.8, (z - 5.7) / 1.2));
  if (z < 4) {
    // The east ridge bends down to the pine point. A shorter west arm folds
    // around the stream. The two blend into the orchard behind the cottage.
    const ridge =
      1.18 * bell((x - 6.04) / 1.93, (z + 4.28) / 3.6) +
      0.71 * bell((x - 7.5) / 1.54, (z - 0.06) / 2.28) +
      1.27 * bell((x + 5.73) / 2.26, (z + 5.88) / 2.85);
    const spur = ridge * smooth(4, 2, z) * smooth(5.3, 6.85, r) * smooth(0, 1.68, inland);
    const lip = smooth(2.05, 0.52, Math.abs(x - FALL_TOP.x));
    const toe = (5.03 - 0.105 * x * x + n * 0.2) * (1 - lip) + 5.26 * lip;
    const crest = 6.76 - lip * 1.27;
    const front = smooth(toe, crest, -z) * smooth(5.26, 5.63, r);
    const shelf = front * smooth(-6.7, -3.55, x) * smooth(6.65, 4.9, x) * smooth(0, 1.7 + 0.53 * smooth(-7, -10, z), inland);
    const crown =
      1.05 * bell((x + 4.4) / 1.75, (z + 8.95) / 1.76) +
      0.96 * bell((x - 0.2) / 2.72, (z + 10.41) / 1.2) +
      0.64 * bell((x - 3.75) / 1.58, (z + 9.32) / 0.9);
    const yard = smooth(0, 1.35, Math.hypot(Math.max(0, Math.abs(x - HOME.x) - 2.03), Math.max(0, Math.abs(z - HOME.z) - 1.64)));
    const plots = smooth(0, 0.8, Math.hypot(Math.max(0, Math.abs(x - 2.99) - 1.94), Math.max(0, Math.abs(z + 7.73) - 0.96)));
    h += UPPER_H * shelf + (spur * (1 - shelf) + crown * shelf);
    h += (UPPER_H - h) * (1 - plots * yard) * smooth(0, 1.15, inland);
    // Flat spring channel and waterfall sill.
    if (x < -1 && z < -5.2) {
      const channel = Math.min(creekD(x, z), Math.hypot(x - SPRING.x, z - SPRING.z) - 0.19);
      h += (UPPER_H - h) * smooth(0.87, 0.34, channel) * smooth(-5.26, -5.52, z);
    }
    const stairX = Math.abs(x + 0.3 * ISLE_K);
    const landing = smooth(2.24, 1.51, stairX) * smooth(-5.46, -6.08, z) * smooth(-7.45, -6.85, z);
    h += (UPPER_H - h) * landing;
    const stairs = smooth(1.22, 0.48, stairX) * smooth(-4.63, -5.53, z) * smooth(-6.4, -5.87, z);
    h += (UPPER_H * smooth(-5.18, -5.84, z) - h) * stairs;
    // 第二块菜地脚下的平台：高台前面低一级的小梯田，前面的菜不会挡住后面的
    const terrace = smooth(0.72, 0.06, Math.hypot(Math.max(0, Math.abs(x - FARM2.x) - FARM2.half) * (x < FARM2.x ? 1.9 : 1), Math.max(0, Math.abs(z - FARM2.z) - FARM2.half) * (z < FARM2.z ? 1.9 : 1)));
    h += (FARM2.y - h) * terrace;
    const valley = smooth(1.47, 0.46, riverD(x, z)) * smooth(-5.46, -4.98, z);
    h *= 1 - valley * smooth(0.35, 1.2, inland);
    h *= smooth(0.89, 1.55, Math.hypot(x - BRIDGE.x, z - BRIDGE.z));
  }
  return h;
}
// Grade the outlet independently of the rounded banks to avoid uphill water.
const streamLevel = (x) => -0.11 - 0.725 * smooth(-5.15, -6.28, x);
function carve(x, z, h) {
  // 水潭
  const dp = Math.hypot(x - POOL.x, z - POOL.z);
  if (dp < POOL.r + 0.35) h -= 0.42 * (1 - smooth(POOL.r * 0.6, POOL.r + 0.35, dp)) * smooth(-5.52, -5.3, z);
  // 小河：越往下游越宽
  const dr = riverD(x, z);
  const fan = smooth(-5.25, -6.46, x);
  if (dr < 0.94) {
    const channel = 1 - smooth(0.16 + 0.23 * fan, 0.42 + 0.41 * fan, dr);
    h += (Math.min(h - 0.3, streamLevel(x) - 0.19) - h) * channel;
  }
  // A low spit curls off the south bank, leaving the channel open.
  if (x < -5.85 && x > -7.55 && z > -1.3 && z < .6) {
    const bar = bell((x+6.46)/.72, (z+.32+.26*(x+6.46)**2)/.24);
    h += Math.max(0, SEA_Y-.09+.19*bar-h)*smooth(.01,.35,bar);
  }
  // 高台上的小溪
  const dk = creekD(x, z);
  if (dk < 0.45) h -= 0.18 * (1 - smooth(0.14, 0.34, dk)) * smooth(0.95, 1.35, h);
  const ds = Math.hypot(x - SPRING.x, z - SPRING.z);
  if (ds < SPRING.r + 0.25 && h > 1.2) h -= 0.22 * (1 - smooth(SPRING.r * 0.6, SPRING.r + 0.25, ds));
  return h;
}
export const heightAt = (x, z) => carve(x, z, landH(x, z));
// 小桥的朝向（和 buildWater 里摆桥用的同一个算法）：寻路网格用（v19）
export function bridgeRot() {
  const bi = riverPoly.findIndex(([x, z]) => Math.hypot(x - BRIDGE.x, z - BRIDGE.z) < 0.12);
  const [ax, az] = riverPoly[Math.max(0, bi - 2)], [bx, bz] = riverPoly[Math.min(riverPoly.length - 1, bi + 2)];
  return Math.atan2(bx - ax, bz - az) + Math.PI / 2;
}
// 水里（河、高台上的小溪、水潭、泉眼）：寻路网格用（v19）
export function waterAt(x, z) {
  if (Math.hypot(x - POOL.x, z - POOL.z) < POOL.r + 0.12) return true;
  if (Math.hypot(x - SPRING.x, z - SPRING.z) < SPRING.r + 0.08) return true;
  if (riverD(x, z) < 0.33 + 0.36*smooth(-5.25,-6.46,x)) return true;
  return creekD(x, z) < 0.18 && landH(x, z) > 1.2;
}

/* ---------------------------------------------------------------- 网格 */
const C = (h) => new THREE.Color(h);
const PAL = {
  grassShade: C(0x449e62), grassSun: C(0xa7dc53), grassTop: C(0x91ce60), grassEdge: C(0x65ad57),
  grassDamp: C(0x509e79), grassWorn: C(0xc8ad72), clover: C(0xddee98),
  path: C(0xead2a0), rock: [C(0xc79a72), C(0xdcb486), C(0xb08a6e), C(0xd1a47a), C(0xa89486)],
  sand: C(0xf6e0ab), wet: C(0xdcc38c), shallow: C(0xbfcf9e), deep: C(0x76aea6),
};

export function buildMainIsland({ material }) {
  const X0 = -7 * ISLE_K, X1 = 7 * ISLE_K, Z0 = -8.8 * ISLE_K, Z1 = 7 * ISLE_K, STEP = 0.095;
  const nx = Math.round((X1 - X0) / STEP) + 1, nz = Math.round((Z1 - Z0) / STEP) + 1;
  const pos = new Float32Array(nx * nz * 3);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = X0 + i * STEP, z = Z0 + j * STEP, k = (j * nx + i) * 3;
    pos[k] = x; pos[k + 1] = heightAt(x, z); pos[k + 2] = z;
  }
  const idx = [], DEEP = SEA_Y - 1.3; // v71：四角都在深海底的格子不画（上面的海水几乎不透明，看不见），少一大圈面
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
    if (pos[a * 3 + 1] < DEEP && pos[b * 3 + 1] < DEEP && pos[c * 3 + 1] < DEEP && pos[d * 3 + 1] < DEEP) continue;
    // 交替对角线，坡面不会出现一排排斜纹
    if ((i + j) % 2) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  // 陡坡上的顶点往外鼓一点点，岩壁就有起伏，不像一张拉伸的皮
  const nrm = geo.attributes.normal;
  for (let v = 0; v < nx * nz; v++) {
    const ny = nrm.getY(v);
    if (ny > 0.62) continue;
    const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
    const n = vnoise(x * 3.1 + y * 2.3, z * 3.1 - y * 1.7) * 0.5 + vnoise(x * 7 + y * 5, z * 7) * 0.25;
    const s = (0.62 - ny) * 0.17 * n;
    pos[v * 3] += nrm.getX(v) * s; pos[v * 3 + 2] += nrm.getZ(v) * s;
  }
  geo.computeVertexNormals();

  // 顶点色
  const lawn = paint && new Float32Array(nx * nz * 4);
  const col = new Float32Array(nx * nz * 3), snow = new Float32Array(nx * nz), c = new THREE.Color();
  for (let v = 0; v < nx * nz; v++) {
    const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], ny = nrm.getY(v);
    let sn = 0;
    if (y < SEA_Y - 0.02) {
      const d = Math.min(1, (SEA_Y - y) / 1.2);
      c.copy(PAL.wet).lerp(PAL.shallow, Math.min(1, d * 1.7)).lerp(PAL.deep, Math.max(0, d - 0.35) * 1.4);
    } else if (y < SEA_Y + 0.24 && ny > 0.55) {
      c.copy(PAL.sand);
      if (y < SEA_Y + 0.05) c.lerp(PAL.wet, 0.55);
    } else if (ny < 0.68) {
      // 岩层：按高度分带，带子边界有一点噪声；越陡越"石头"
      const band = Math.floor((y - SEA_Y) / 0.27 + vnoise(x * 1.7, z * 1.7) * 0.45);
      c.copy(PAL.rock[((band % 5) + 5) % 5]);
      const shade = 0.92 + 0.12 * vnoise(x * 6, y * 6 + z * 3);
      c.multiplyScalar(shade);
      if (ny > 0.5) c.lerp(PAL.grassEdge, (ny - 0.5) / 0.18 * 0.8); // 崖顶过渡到草
    } else {
      // 草地：大块冷暖渐变，叠一层斜着采样的小色斑，避免和网格对齐
      const patch = fbm(x * 0.55 + 11, z * 0.55);
      const mottle = vnoise(x * 2.6 + z * 1.5, z * 2.6 - x * 1.5 + 13);
      const grain = hash2(x, z);
      c.copy(PAL.grassShade).lerp(PAL.grassSun, smooth(-0.62, 0.68, patch + mottle * 0.27));
      if (y > 1.0) c.lerp(PAL.grassTop, 0.4);
      c.multiplyScalar(1 + (grain - 0.5) * 0.055);
      if (grain > 0.94) c.lerp(PAL.clover, smooth(0.94, 1, grain) * (0.22 + mottle * 0.2));

      // 崖脚、河岸和水潭边稍暗偏冷，交叠处只取较深的一层
      let shade = 0;
      if (y < 0.5 && z < -2 * ISLE_K) {
        // 看五格内的高差找崖脚，复用高度网格，不再遍历高台轮廓
        const h = v * 3 + 1, r = 5 * 3;
        const rise = Math.max(pos[h - r], pos[h + r], pos[h - r * nx], pos[h + r * nx]) - y;
        shade = smooth(0.05, UPPER_H, rise);
      }
      if (x < 0 && z < 0) {
        const bank = y > 1.0
          ? Math.min(creekD(x, z) - 0.24, Math.hypot(x - SPRING.x, z - SPRING.z) - SPRING.r)
          : Math.min(riverD(x, z) - 0.34, Math.hypot(x - POOL.x, z - POOL.z) - POOL.r);
        shade = Math.max(shade, smooth(0.62, 0.03, bank));
      }
      if (shade > 0) c.lerp(PAL.grassDamp, shade * 0.45);
      if (ny < 0.85) c.lerp(PAL.grassEdge, (0.85 - ny) / 0.17 * 0.7);
      const dune = y + patch*0.2 + mottle*0.095;
      c.lerp(PAL.sand, smooth(-0.03,-0.51,dune) * smooth(0.28,0.67,riverD(x,z))); // 草地往沙滩过渡

      // 土路两侧和踏脚石间露出斑驳的泥土，最后仍按原来的宽度和颜色铺路
      let dp = Infinity;
      if (Math.abs(y) < 0.02) {
        for (const f of pathDs) dp = Math.min(dp, f(x, z));
      }
      if (lawn) {
        lawn[4*v] = smooth(-.48,-.04,dune);
        lawn[4*v+1] = Math.min(.7, dp);
        lawn[4*v+2] = Math.min(.55, stoneD(x,z));
        lawn[4*v+3] = shade;
      }
      dp += 0.072 * mottle + 0.08 * patch;
      const wear = Math.max(smooth(0.56, 0.21, dp), smooth(0.47, 0.16, stoneD(x, z)));
      if (wear > 0) c.lerp(PAL.grassWorn, wear * (0.66 + mottle * 0.29));
      if (dp < 0.24) c.lerp(PAL.path, (1 - smooth(0.12, 0.24, dp + vnoise(x * 5, z * 5) * 0.05)) * 0.95);
      sn = 1;
    }
    col[v * 3] = c.r; col[v * 3 + 1] = c.g; col[v * 3 + 2] = c.b;
    snow[v] = sn;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  if (lawn) geo.setAttribute("lawn", new THREE.BufferAttribute(lawn, 4));
  geo.setAttribute("snowable", new THREE.BufferAttribute(snow, 1));
  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = true;

  // 海岸半径：沿每个角度从外往里找第一个高于海面的点
  // （v16）同一个角度会被问很多次（浪花、沙滩、事件），按 0.001 弧度缓存
  const shoreMemo = new Map();
  function shoreR(a) {
    const key = Math.round((((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) * 1000);
    let v = shoreMemo.get(key);
    if (v === undefined) { v = shoreScan(key / 1000); shoreMemo.set(key, v); }
    return v;
  }
  function shoreScan(a) {
    const ca = Math.cos(a), sa = Math.sin(a);
    for (let r = 9 * ISLE_K; r > 0; r -= 0.05) if (coastSD(ca * r, sa * r) < 0) {
      let lo = r, hi = r + 0.05;
      for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; if (coastSD(ca * m, sa * m) < 0) lo = m; else hi = m; }
      return lo;
    }
    return 0;
  }
  return { mesh, height: heightAt, shoreR, meadowSD, upperSD, riverD, creekD, coastSD };
}

/* ---------------------------------------------------------------- 水：瀑布、水潭、小河、小溪 */
export function buildWater({ toon, outlined, models = null }) {
  const g = new THREE.Group();
  // uNight：0 白天 .. 1 深夜（水是不受光照的自发光材质，夜里要自己压暗）
  const U = { uT: { value: 0 }, uNight: { value: 0 } };
  const NIGHT_TINT = "vec3 nightTint(vec3 c){ return c * mix(vec3(1.0), vec3(0.38, 0.46, 0.74), uNight); }";
  // 流水（v48 重做，去"塑料感"）：中间深、两岸浅的渐变 + 两层噪声扭动的柔和水纹顺流走 + 天光高光，
  // 两岸白沫跟着噪声起伏不再是一条直线；末端（aT→1）渐隐，入海口不再像一块板子插进海里，而是散开一片白沫融进海面
  const NOISE = `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.55); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`;
  const flow = (speed, alpha = 0.92, foamEdge = 0.14, yScale = 1.6, mouth = 0) => new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: "attribute float aT; varying vec2 vUv; varying float vT; void main(){ vUv = uv; vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `varying vec2 vUv; varying float vT; uniform float uT; uniform float uNight; ${NIGHT_TINT} ${NOISE}
      void main(){
        float y = vUv.y * ${yScale.toFixed(2)}, t = uT * ${speed.toFixed(2)};
        float e = min(vUv.x, 1.0 - vUv.x);
        // 中间深、岸边浅
        vec3 deep = vec3(0.16, 0.5, 0.66), shal = vec3(0.42, 0.8, 0.84);
        vec3 c = mix(shal, deep, smoothstep(0.02, 0.42, e));
        // 两层顺流的噪声：亮纹（被扭开的长条，不再是方块）
        vec2 q = vec2(vUv.x * 3.0, y * 1.2 - t);
        float w = vn(q * vec2(1.0, 0.6) + vn(q * 1.7 + 3.0) * 0.9);
        float w2 = vn(vec2(vUv.x * 6.0 + 1.3, y * 2.6 - t * 1.4) + vn(vec2(vUv.x * 4.0, y * 3.0 - t)) * 0.8);
        c = mix(c, vec3(0.62, 0.9, 0.95), smoothstep(0.58, 0.8, w) * 0.55);
        c = mix(c, vec3(0.95, 1.0, 1.0), smoothstep(0.74, 0.86, w2) * 0.8 * smoothstep(0.04, 0.2, e));
        // 天光：大块缓慢的亮斑，像倒映的天
        c += vec3(0.08, 0.1, 0.1) * smoothstep(0.55, 0.9, vn(vec2(vUv.x * 1.5, y * 0.35 - t * 0.2)));
        // 岸边白沫：宽度随噪声起伏
        float fe = ${foamEdge.toFixed(2)} * (0.55 + 0.9 * vn(vec2(y * 3.0 - t * 0.6, vUv.x * 2.0)));
        float foam = 1.0 - smoothstep(fe * 0.45, fe, e);
        c = mix(c, vec3(0.97, 1.0, 1.0), foam * 0.9);
        float a = ${alpha.toFixed(2)} * (0.82 + 0.18 * smoothstep(0.0, 0.3, e));
        ${mouth ? `// 入海口：最后一段白沫散开、整体渐隐
        float m = smoothstep(${(1 - mouth).toFixed(3)}, 1.0, vT);
        float sp = vn(vec2(vUv.x * 7.0, y * 4.0 - t * 0.8)) * vn(vec2(vUv.x * 13.0 + 5.0, y * 7.0 - t));
        c = mix(c, vec3(0.97, 1.0, 1.0), smoothstep(0.18, 0.4, sp) * m * (1.0 - m) * 3.0);
        c = mix(c, vec3(0.3, 0.66, 0.78), m * 0.5);
        a *= 1.0 - smoothstep(0.15, 0.75, m + (vn(vec2(vUv.x * 5.0, y * 3.0 - t)) - 0.5) * 0.25);
        a *= smoothstep(0.0, 0.05 + 0.4 * m, e + (vn(vec2(y * 5.0, 1.0)) - 0.5) * 0.08 * m);` : ""}
        gl_FragColor = vec4(nightTint(c), a);
      }`,
  });
  // 沿折线铺一条水面带子：y 用（没挖河道的）地形高度往下一点
  function ribbon(poly, w0, w1, yOf, mat) {
    const pts = [], uvs = [], idx = [], ts = [];
    let acc = 0;
    for (let i = 0; i < poly.length; i++) {
      const [x, z] = poly[i], [px, pz] = poly[Math.max(0, i - 1)], [nx2, nz2] = poly[Math.min(poly.length - 1, i + 1)];
      const tx = nx2 - px, tz = nz2 - pz, L = Math.hypot(tx, tz) || 1;
      const ox = -tz / L, oz = tx / L, w = (w0 + (w1 - w0) * (i / (poly.length - 1))) / 2;
      if (i) acc += Math.hypot(x - poly[i - 1][0], z - poly[i - 1][1]);
      const y = yOf(x, z, i);
      pts.push(x + ox * w, y, z + oz * w, x - ox * w, y, z - oz * w);
      uvs.push(0, acc, 1, acc);
      ts.push(i / (poly.length - 1), i / (poly.length - 1));
      if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setAttribute("aT", new THREE.Float32BufferAttribute(ts, 1));
    geo.setIndex(idx);
    const m = new THREE.Mesh(geo, mat);
    m.raycast = () => {};
    m.renderOrder = 2;
    return m;
  }
  // 入海口从哪儿开始：河道上第一个到沙滩（地面低于海面 +0.2）的点，往前多留一点
  const coastI = riverPoly.findIndex(([x, z], i) => i > 4 && landH(x, z) < SEA_Y + 0.2);
  const mouthFrac = coastI > 0 ? Math.min(0.6, 1 - coastI / (riverPoly.length - 1) + 0.06) : 0.2;
  g.add(ribbon(riverPoly, 0.75, 1.35, streamLevel, flow(0.55, 0.76, 0.14, 1.6, mouthFrac)));
  // 高台上的小溪
  g.add(ribbon(creekPoly, 0.56, 0.64, () => UPPER_H - 0.08, flow(0.8, 0.92, 0.18)));
  // 水潭
  const pool = new THREE.Mesh(new THREE.CircleGeometry(POOL.r + 0.19, 36), new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `varying vec2 vP; uniform float uT; uniform float uNight; ${NIGHT_TINT}
      void main(){
        float r = length(vP);
        vec3 c = mix(vec3(0.24, 0.6, 0.72), vec3(0.32, 0.7, 0.8), smoothstep(0.0, 0.6, r));
        float ring = step(0.82, fract(r * 3.0 - uT * 0.6)) * (1.0 - smoothstep(0.2, 0.68, r));
        c = mix(c, vec3(0.9, 0.97, 1.0), ring * 0.7 + (1.0 - smoothstep(0.52, 0.68, r)) * 0.0);
        c = mix(c, vec3(1.0), smoothstep(0.58, 0.68, r) * 0.9);
        gl_FragColor = vec4(nightTint(c), 0.87);
      }`,
  }));
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(POOL.x, -0.11, POOL.z);
  pool.raycast = () => {};
  g.add(pool);
  const rnd = (() => { let sd = 3; return () => (sd = (sd * 16807) % 2147483647) / 2147483647; })();
  const pebbleCols = [0xc9bfb3, 0xb6aa9c, 0xd8cfc3, 0xa99d90];
  // v48：有 Blender 鹅卵石（pebble_*）就用它们：一处两三颗大小不一、半埋在岸边，颜色烘在顶点色里，共用一个材质
  const PB = models && models.pebble_a ? [models.pebble_a, models.pebble_b, models.pebble_c] : null;
  const pbMat = PB && toon(0xffffff, { vertexColors: true });
  const pebble = (bx, bz, rr, yOf, k) => {
    const r = new THREE.Mesh(PB[k % 3], pbMat);
    r.position.set(bx, yOf(bx, bz) - rr * 0.12, bz);
    r.rotation.y = rnd() * 6;
    r.scale.setScalar(rr);
    r.raycast = () => {};
    g.add(r);
  };
  // 高台上的泉水小池：水面 + 一圈大小不一的圆石
  const sy = landH(SPRING.x, SPRING.z);
  const spring = new THREE.Mesh(new THREE.CircleGeometry(SPRING.r + 0.04, 28), pool.material);
  spring.rotation.x = -Math.PI / 2;
  spring.position.set(SPRING.x, sy - 0.1, SPRING.z);
  spring.scale.setScalar(0.95);
  spring.raycast = () => {};
  g.add(spring);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.3;
    if (Math.abs(((a - Math.atan2(CREEK[1][1] - SPRING.z, CREEK[1][0] - SPRING.x) + Math.PI * 3) % (Math.PI * 2)) - Math.PI) < 0.45) continue; // 出水口空着
    if (PB) { pebble(SPRING.x + Math.cos(a) * (SPRING.r + 0.06), SPRING.z + Math.sin(a) * (SPRING.r + 0.06), 0.065 + (i % 3) * 0.02, () => sy - 0.02, i); continue; }
    const r = outlined(new THREE.Mesh(softRock(0.09 + (i % 3) * 0.035, i, 0.75), toon(i % 2 ? 0xc4bab0 : 0xb1a69b, { vertexColors: true })), ROCK_LINE);
    r.position.set(SPRING.x + Math.cos(a) * (SPRING.r + 0.08), sy - 0.03, SPRING.z + Math.sin(a) * (SPRING.r + 0.08));
    r.rotation.y = i * 2; // 只绕竖轴转：压扁烤进几何体，描边才不会一边粗一边细
    g.add(r);
  }

  // 河岸：鹅卵石沿着两岸、芦苇一丛丛长在弯道和水潭边、水潭里几片荷叶
  const bank = (poly, w0, w1, every, yOf) => {
    if (PB) {
      for (let i = 1; i < poly.length - 1; i += Math.max(1, every - 1)) {
        const [x, z] = poly[i], [px, pz] = poly[i - 1], [nx2, nz2] = poly[i + 1];
        const tx = nx2 - px, tz = nz2 - pz, L = Math.hypot(tx, tz) || 1, w = (w0 + (w1 - w0) * (i / (poly.length - 1))) / 2;
        if (yOf(x, z) < SEA_Y + 0.1) continue; // 入海口那段是沙滩，不摆
        for (const side of [-1, 1]) {
          if (rnd() < 0.45) continue;
          const n = 1 + Math.floor(rnd() * 2.4);
          for (let k = 0; k < n; k++) {
            const off = w - 0.02 + rnd() * 0.14, along = (rnd() - 0.5) * 0.2;
            const bx = x - (tz / L) * off * side + (tx / L) * along, bz = z + (tx / L) * off * side + (tz / L) * along;
            pebble(bx, bz, 0.03 + rnd() * (k ? 0.025 : 0.045), yOf, i + k + (side > 0 ? 1 : 0));
          }
        }
      }
      return;
    }
    for (let i = 1; i < poly.length - 1; i += every) {
      const [x, z] = poly[i], [px, pz] = poly[i - 1], [nx2, nz2] = poly[i + 1];
      const tx = nx2 - px, tz = nz2 - pz, L = Math.hypot(tx, tz) || 1, w = (w0 + (w1 - w0) * (i / (poly.length - 1))) / 2;
      for (const side of [-1, 1]) {
        if (rnd() < 0.35) continue;
        const off = w + 0.06 + rnd() * 0.12, bx = x - (tz / L) * off * side, bz = z + (tx / L) * off * side;
        const rr = 0.045 + rnd() * 0.06;
        const r = outlined(new THREE.Mesh(softRock(rr, i * 2 + side, 0.6), toon(pebbleCols[Math.floor(rnd() * 4)], { vertexColors: true })), ROCK_LINE * 0.8);
        r.position.set(bx, yOf(bx, bz) + rockLift(rr, 0.6) - 0.012, bz);
        r.rotation.y = rnd() * 6;
        g.add(r);
      }
    }
  };
  bank(riverPoly, 0.5, 0.8, 3, (x, z) => heightAt(x, z));
  bank(creekPoly, 0.56, 0.61, 2, (x, z) => heightAt(x, z));
  // Pebble shoals near bends, with a few stones breaking the surface.
  if (PB) {
    for(const i of [6,10,13,19,24,36,40,43]) {
      const [x,z]=riverPoly[i];
      for(let j=0;j<6;j++) {
        const px=x+(rnd()-.5)*.54, pz=z+(rnd()-.5)*.55;
        if(riverD(px,pz)>.34) continue;
        pebble(px,pz,.055+.079*rnd(),(a,b)=>Math.max(heightAt(a,b),streamLevel(a)-.093),i+j);
      }
    }
  }
  for(const [dx,dz,r] of [[-.56,.35,.17],[-.47,.48,.14],[-.38,.57,.1],[.62,.22,.18],[.58,.37,.13],[.41,.54,.088],[-.66,-.15,.22]]) {
    const stone=new THREE.Mesh(softRock(r,dx*52,.78),toon(dx>0?0xb1a397:0x8c897d,{vertexColors:true}));
    paint?.assign("wet",stone.geometry);
    stone.position.set(POOL.x+dx,-.088,POOL.z+dz);
    g.add(stone);
  }
  const reedGeo = new THREE.ConeGeometry(0.018, 0.42, 4); reedGeo.translate(0, 0.21, 0);
  const reedMat = toon(0x6fae55), tipMat = toon(0x9a6a43);
  const reeds = (x, z, n) => {
    for (let i = 0; i < n; i++) {
      const r = new THREE.Mesh(reedGeo, reedMat);
      r.position.set(x + (rnd() - 0.5) * 0.25, 0, z + (rnd() - 0.5) * 0.25);
      r.position.y = heightAt(r.position.x,r.position.z) - 0.036;
      r.rotation.set((rnd() - 0.5) * 0.35, 0, (rnd() - 0.5) * 0.35);
      r.scale.y = 0.7 + rnd() * 0.6;
      if (i % 2 === 0) { // 香蒲的小棒头
        const tip = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.07, 2, 6), tipMat);
        tip.position.y = 0.38; r.add(tip);
      }
      r.raycast = () => {};
      g.add(r);
    }
  };
  for (const [x, z, n] of [[POOL.x + 0.65, POOL.z + 0.4, 6], [POOL.x - 0.54, POOL.z + 0.55, 7], [POOL.x - 1.0, POOL.z - 0.1, 4], [-3.6 * ISLE_K, -1.65 * ISLE_K, 5], [-2.75 * ISLE_K, -1.45 * ISLE_K, 4], [-5.84,-1.77,5],[-5.49,-.82,4]]) reeds(x, z, n);
  const padMat = toon(0x69ba48);
  for (const [dx, dz, s, flower] of [[0.24, 0.23, 1.26, 1], [-0.28, 0.22, 1.04, 0], [0.36, -0.05, 0.89, 0],[-.13,.42,.74,0]]) {
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.12, 14, 0.3, Math.PI * 2 - 0.6), padMat);
    pad.rotation.x = -Math.PI / 2; pad.rotation.z = dx * 9;
    pad.position.set(POOL.x + dx, -0.095, POOL.z + dz);
    pad.scale.setScalar(s);
    pad.raycast = () => {};
    g.add(pad);
    if (flower) {
      const f = new THREE.Group();
      for (let k = 0; k < 6; k++) {
        const pt = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), toon(0xffb7cf));
        pt.scale.set(0.6, 0.5, 1.2);
        const a = (k / 6) * Math.PI * 2;
        pt.position.set(Math.cos(a) * 0.04, 0.02, Math.sin(a) * 0.04);
        pt.rotation.y = -a;
        f.add(pt);
      }
      const ctr = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), toon(0xffe37a));
      ctr.position.y = 0.04; f.add(ctr);
      f.position.set(POOL.x + dx, -0.09, POOL.z + dz);
      g.add(f);
    }
  }

  // 瀑布：从高台边上往前鼓出去再落进水潭，宽 0.75、高 1.6
  const FW = 0.65, FH = UPPER_H + 0.1 + 0.11;
  const fallGeo = new THREE.PlaneGeometry(FW, FH, 6, 32);
  { const p = fallGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), k = Math.max(0, (FH / 2 - y) / FH); // 0 顶 .. 1 底
      p.setZ(i, -0.154 + 0.604 * Math.pow(k,0.31) + 0.05 * Math.sin(x * 9) * k);
      p.setY(i, UPPER_H - 0.072 - k * FH);
      p.setX(i, x * (1 + 0.3 * k));
    } }
  // Plane UVs point up. Flow and foam use distance downstream.
  const fallMat = flow(1.6, 0.94, 0.16, 4.0);
  fallMat.vertexShader = fallMat.vertexShader.replace("vUv = uv;", "vUv = vec2(uv.x, 1.0-uv.y);");
  fallMat.fragmentShader = fallMat.fragmentShader.replace("gl_FragColor", "c = mix(c, vec3(1.0), smoothstep(0.9, 0.97, vUv.y) + smoothstep(0.12, 0.0, vUv.y) * 0.9);\n        gl_FragColor");
  const fall = new THREE.Mesh(fallGeo, fallMat);
  // 朝向：沿河潭方向（从瀑布口指向水潭）
  const fdx = POOL.x - FALL_TOP.x, fdz = POOL.z - FALL_TOP.z;
  fall.position.set(FALL_TOP.x, 0, FALL_TOP.z);
  fall.rotation.y = Math.atan2(fdx, fdz);
  fall.raycast = () => {};
  fall.renderOrder = 3;
  g.add(fall);
  // 瀑布脚下的水花 + 水雾
  const foam = new THREE.InstancedMesh(new THREE.SphereGeometry(.11,8,6),
    new THREE.MeshBasicMaterial({transparent:true,opacity:.76,depthWrite:false}), 11);
  const bubble = new THREE.Matrix4();
  foam.raycast = () => {};
  foam.renderOrder = 4;
  g.add(foam);
  const foot = new THREE.Vector3(FALL_TOP.x + Math.sin(fall.rotation.y) * 0.45, -0.1, FALL_TOP.z + Math.cos(fall.rotation.y) * 0.45);
  const mistTex = (() => {
    const cv = document.createElement("canvas"); cv.width = cv.height = 64;
    const x = cv.getContext("2d"), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,0.75)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(cv);
  })();
  const mist = Array.from({ length: 4 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: mistTex, transparent: true, depthWrite: false }));
    s.userData.p = i / 4; s.raycast = () => {};
    g.add(s);
    return s;
  });

  // 小木桥（拱形），横跨小河
  const bridge = new THREE.Group();
  const wood = [0xe7ae69, 0xd28c51];
  for (let i = 0; i < 9; i++) {
    const t = (i - 4) / 4, plank = outlined(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.075, 0.179), toon(wood[i % 2])), 0.012);
    plank.position.set(0, 0.06 + 0.11 * (1 - t * t), t * 0.70);
    plank.rotation.x = t * 0.31;
    bridge.add(plank);
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const t = (i - 2) / 2, post = outlined(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.041, 0.48, 6), toon(0x814029)), 0.01);
      post.position.set(s * 0.29, 0.15 + 0.11 * (1 - t * t), t * 0.70);
      bridge.add(post);
    }
    const beam = new THREE.CatmullRomCurve3([-1, -0.5, 0, 0.5, 1].map((t) => new THREE.Vector3(s * 0.256, 0.02 + 0.11 * (1 - t * t), t * 0.748)));
    bridge.add(new THREE.Mesh(new THREE.TubeGeometry(beam, 12, 0.066, 6), toon(0x764831)));
    const rail = new THREE.CatmullRomCurve3([-1, -0.5, 0, 0.5, 1].map((t) => new THREE.Vector3(s * 0.29, 0.36 + 0.11 * (1 - t * t), t * 0.7)));
    bridge.add(outlined(new THREE.Mesh(new THREE.TubeGeometry(rail, 16, 0.034, 5), toon(0xa65431)), 0.008));
  }
  // 桥垂直于河的走向
  bridge.position.set(BRIDGE.x, -0.08, BRIDGE.z);
  bridge.rotation.y = bridgeRot();
  g.add(bridge);

  const foamCol = new THREE.Color();
  function setNight(k) {
    U.uNight.value = k;
    foamCol.setRGB(1, 1, 1).lerp(new THREE.Color(0x8e9ccc), k);
    foam.material.color.copy(foamCol);
    for (const s of mist) s.material.color.copy(foamCol);
  }
  function update(t) {
    U.uT.value = t;
    for (let i=0;i<foam.count;i++) {
      const p=(t*.84+i/foam.count)%1, a=i*2.4;
      const r=Math.sin(Math.PI*p)**.65;
      bubble.makeScale(r,r*.76,r);
      bubble.setPosition(foot.x+Math.cos(a)*(.19+p*.25),-.075+Math.sin(p*Math.PI)*.12,foot.z+Math.sin(a)*p*.26);
      foam.setMatrixAt(i,bubble);
    }
    foam.instanceMatrix.needsUpdate=true;
    mist.forEach((s, i) => {
      const p = (t * 0.25 + s.userData.p) % 1;
      s.position.set(foot.x + Math.sin(i * 2) * 0.2, 0.05 + p * 0.9, foot.z + Math.cos(i * 2) * 0.15);
      s.scale.setScalar(0.6 + p * 1.0);
      s.material.opacity = Math.sin(p * Math.PI) * 0.55;
    });
  }
  return { group: g, update, bridge, setNight };
}
