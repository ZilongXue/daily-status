// 鱼 v2（Three.js r170）：按真鱼的身体结构程序化生成。外观表在 fishlooks.js。
// 身体 = 沿鱼身扫截面（上 / 下 / 宽三条轮廓曲线，头圆尾细），花纹直接烘成顶点色；
// 鳍 = 从鳍基到鳍边的扇形网格，带鳍条和由深到浅的渐变；尾鳍、胸鳍单独成网格，swim() 能摆。
// 体型（a）：fish 一般的鱼（纺锤 / 侧扁 / 鳗 / 鲨 / 圆胖 / 方形都靠参数），flat 比目鱼（侧躺、双眼在上），
//           ray 鳐 / 魟 / 蝠鲼，horse 海马 / 叶海龙。
// 约定和 fish3d.js 一样：头朝 +x、侧面 +z，最长边 0.5，包围盒居中；返回 { root, sway, tail, fins, swims, ... }。
import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const C = (h) => new THREE.Color(h);
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const fract = (x) => x - Math.floor(x);
const PI = Math.PI;
// 细节档：hi = 手里 / 图鉴 / 水族箱；low = 海里游来游去的那些（远、小、数量多）
let DET = { nt: 64, na: 40, nu: 36, nv: 7, eye: 16 };
const DETS = { hi: { nt: 64, na: 40, nu: 36, nv: 7, eye: 24 }, low: { nt: 34, na: 20, nu: 18, nv: 4, eye: 10 } };

function curve(vals) {
  const n = vals.length - 1;
  return (t) => {
    const x = clamp01(t) * n, i = Math.min(Math.floor(x), n - 1), f = x - i;
    const p0 = vals[Math.max(i - 1, 0)], p1 = vals[i], p2 = vals[i + 1], p3 = vals[Math.min(i + 2, n)];
    return 0.5 * (2 * p1 + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (-p0 + 3 * p1 - 3 * p2 + p3) * f * f * f);
  };
}
function spline2(pts, n = 40) {
  const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0)), false, "centripetal");
  return c.getSpacedPoints(n).map((p) => [p.x, p.y]);
}
export function hash3(x, y, z) { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return fract(s); }
function worley(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  let f1 = 9, f2 = 9;
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
    const cx = ix + a, cy = iy + b, cz = iz + c;
    const d = Math.hypot(cx + hash3(cx, cy, cz) - x, cy + hash3(cy, cz, cx) - y, cz + hash3(cz, cx, cy) - z);
    if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d;
  }
  return [f1, f2];
}
// 2D 抖动网格上的随机圆点：到最近点的距离（单位 = 格子）和该点的随机数
function cellDot(x, y, seed) {
  const ix = Math.floor(x), iy = Math.floor(y);
  let best = 9, rnd = 0;
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
    const cx = ix + a, cy = iy + b;
    const px = cx + 0.15 + 0.7 * hash3(cx, cy, seed), py = cy + 0.15 + 0.7 * hash3(cy, cx, seed + 7);
    const d = Math.hypot(px - x, py - y);
    if (d < best) { best = d; rnd = hash3(cx + 3, cy + 5, seed); }
  }
  return [best, rnd];
}

function paint(g, fn) {
  const p = g.attributes.position, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const c = fn(p.getX(i), p.getY(i), p.getZ(i), i); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}
function strip(g) { for (const k of Object.keys(g.attributes)) if (k !== "position" && k !== "normal") g.deleteAttribute(k); return g; }
function solid(g, hex) { const c = C(hex); strip(g); return paint(g, () => c); }

/* ================================================================ 轮廓 */
// 参数化轮廓（身体长 L=1）：H 背高、D 腹深、W 半宽，tp 最高点位置，ped 尾柄粗细比例，
// head < 1 头更钝、> 1 更尖，tailE 尾部收窄快慢；也可以直接给 top/bot/wid 采样数组。
function profile(P) {
  if (P.top) return { top: curve(P.top), bot: curve(P.bot), wid: curve(P.wid) };
  const head = P.head ?? 0.7, te = P.tailE ?? 1.3;
  const f = (pk, pd) => (t) => t < pk ? Math.pow(Math.sin((PI / 2) * (t / pk)), head) : pd + (1 - pd) * Math.pow(Math.cos((PI / 2) * ((t - pk) / (1 - pk))), te);
  const tp = P.tp ?? 0.35, ped = P.ped ?? 0.3;
  const ft = f(tp, ped), fb = f(P.bp ?? tp, P.pedB ?? ped), fw = f(P.wp ?? Math.max(0.2, tp - 0.08), P.pedW ?? ped * 0.75);
  return { top: (t) => P.H * ft(t), bot: (t) => (P.D ?? P.H * 0.8) * fb(t), wid: (t) => (P.W ?? P.H * 0.6) * fw(t) };
}

/* ================================================================ 身体 */
function makeBody(B, colFn) {
  const PR = profile(B);
  const tn = B.nose ?? 0.12, tE = 0.97, p = B.p ?? 2, L = B.L ?? 1;
  const round = (t) => (t < tn ? Math.sqrt(1 - (1 - t / tn) ** 2) : 1) * (t > tE ? Math.sqrt(Math.max(0, 1 - ((t - tE) / (1 - tE)) ** 2)) : 1);
  const X = (t) => L / 2 - t * L;
  const bend = B.bend ? (t) => B.bend * Math.sin(t * PI * (B.bendN ?? 1.5) + (B.bendPh ?? 0)) * sstep(0.05, 0.4, t) : () => 0;
  const lift = B.arch ? (t) => B.arch * Math.sin(t * PI) : () => 0;
  const prof = (t) => { const r = round(t); return { u: PR.top(t) * r, d: PR.bot(t) * r, w: PR.wid(t) * r }; };
  const NT = Math.round((B.NT ?? 88) * DET.nt / 88), NA = DET.na, pos = [], info = [];
  for (let i = 0; i <= NT; i++) {
    const t = (1 - Math.cos(PI * i / NT)) / 2;
    const { u, d, w } = prof(t);
    const bz = bend(t), by = lift(t);
    for (let j = 0; j <= NA; j++) {
      const th = (j / NA) * PI * 2, s = Math.sin(th), c = Math.cos(th);
      const ss = Math.sign(s) * Math.abs(s) ** (2 / p), cc = Math.sign(c) * Math.abs(c) ** (2 / p);
      const y = ss >= 0 ? u * ss : d * ss;
      pos.push(X(t), y + by, w * cc + bz);
      info.push({ t, x: X(t), y, z: w * cc, sy: ss, sz: cc, H: u, D: d });
    }
  }
  const idx = [];
  for (let i = 0; i < NT; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + NA + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  let g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  paint(g, (x, y, z, i) => colFn(info[i]));
  g = mergeVertices(g, 1e-6);
  g.computeVertexNormals();
  const at = (t, sy, side = 1) => {
    const { u, d, w } = prof(t);
    const sz = Math.pow(Math.max(0, 1 - Math.abs(sy) ** p), 1 / p);
    return V(X(t), (sy >= 0 ? u * sy : d * sy) + lift(t), side * w * sz + bend(t));
  };
  return { g, prof, X, at, bend, lift, L };
}

/* ================================================================ 鳍 */
function finGeo(b0, b1, out, anchors, o = {}) {
  const A = [[0, 0], ...anchors, [1, 0]].map(([u, h]) => [b0[0] + (b1[0] - b0[0]) * u + out[0] * h, b0[1] + (b1[1] - b0[1]) * u + out[1] * h]);
  const P = spline2(A, 60);
  const Ls = [0];
  for (let i = 1; i < P.length; i++) Ls.push(Ls[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const tot = Ls[Ls.length - 1];
  const O = (u) => {
    const s = u * tot;
    let k = 1; while (k < Ls.length - 1 && Ls[k] < s) k++;
    const f = (s - Ls[k - 1]) / Math.max(1e-9, Ls[k] - Ls[k - 1]);
    return [P[k - 1][0] + (P[k][0] - P[k - 1][0]) * f, P[k - 1][1] + (P[k][1] - P[k - 1][1]) * f];
  };
  const rays = o.rays ?? 0, NU = Math.max(DET.nu, rays * (DET.nv > 5 ? 5 : 3)), NV = DET.nv;
  const base = C(o.base ?? 0xffffff), edge = C(o.edge ?? o.base ?? 0xffffff), ray = C(o.ray ?? o.base ?? 0xffffff);
  const band = o.band ? C(o.band[0]) : null, spot = o.spots ? C(o.spots[0]) : null;
  const pos = [], col = [];
  for (let i = 0; i <= NU; i++) {
    const u = i / NU, [ox, oy] = O(u);
    const bx = b0[0] + (b1[0] - b0[0]) * u, by = b0[1] + (b1[1] - b0[1]) * u;
    for (let j = 0; j <= NV; j++) {
      const v = j / NV;
      let x = bx + (ox - bx) * v, y = by + (oy - by) * v;
      if (o.spikes) {
        const k = Math.abs(Math.sin(u * PI * o.spikes.n));
        const dx = ox - bx, dy = oy - by, dl = Math.hypot(dx, dy) || 1;
        const e = o.spikes.amp * (k - 0.5) * v * v;
        x += (dx / dl) * e; y += (dy / dl) * e;
      }
      const z = (o.wave ?? 0.01) * Math.sin(u * PI * (o.waves ?? 5)) * v;
      pos.push(x, y, z);
      const c = base.clone().lerp(edge, Math.pow(v, o.fade ?? 1.3));
      if (band) c.lerp(band, 0.85 * (1 - sstep(o.band[2] ?? 0.1, (o.band[2] ?? 0.1) + 0.06, Math.abs(v - o.band[1]))));
      if (spot && v > 0.15) { const [d] = cellDot(x * o.spots[1], y * o.spots[1], 9); c.lerp(spot, 0.85 * (1 - sstep(0.18, 0.26, d))); }
      if (rays) { const r = Math.abs(fract(u * rays) - 0.5) * 2; c.lerp(ray, (1 - sstep(0.0, 0.45, r)) * 0.5 * sstep(0.05, 0.4, v)); }
      col.push(c.r, c.g, c.b);
    }
  }
  const idx = [];
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// 背鳍 / 臀鳍形状：[u, h] 锚点（u 沿鳍基，h 往外伸），s = 高度
const DORSAL = {
  round: (s) => [[0.05, 0.8 * s], [0.35, s], [0.75, 0.75 * s], [1, 0.3 * s]],
  tri: (s) => [[0.15, 0.9 * s], [0.3, s], [0.7, 0.35 * s], [1, 0.1 * s]],
  shark: (s) => [[0.25, 0.9 * s], [0.45, s], [0.6, 0.6 * s], [0.85, 0.1 * s], [1.05, 0.08 * s]],
  spiny: (s) => [[0.04, 0.9 * s], [0.4, s], [0.8, 0.8 * s], [1, 0.4 * s]],
  low: (s) => [[0.05, 0.6 * s], [0.5, s], [0.95, 0.6 * s]],
  long: (s) => [[0.02, 0.5 * s], [0.2, s], [0.8, s], [0.98, 0.5 * s]],
  sail: (s) => [[0.02, 0.9 * s], [0.15, s * 1.05], [0.6, 0.85 * s], [0.95, 0.4 * s]],
  trail: (s) => [[0.05, 0.8 * s], [0.5, s], [1.15, 1.35 * s], [1.05, 0.5 * s]],
  tall: (s) => [[0.25, 0.6 * s], [0.5, s], [0.75, 0.6 * s]],
  hook: (s) => [[0.0, 0.6 * s], [0.05, s], [0.3, 0.7 * s], [0.6, 0.25 * s], [1, 0.12 * s]],
  adipose: (s) => [[0.3, 0.8 * s], [0.7, 0.8 * s]],
};
// 尾鳍形状：[y, 往后伸] 锚点（y 是绝对高度，hb = 尾柄半高），s = 尾鳍大小
const TAIL = {
  fork: (s, hb) => [[hb, 0.25 * s], [0.75 * s, 0.95 * s], [0.62 * s, 1.02 * s], [0.12 * s, 0.5 * s], [0, 0.42 * s], [-0.12 * s, 0.5 * s], [-0.62 * s, 1.02 * s], [-0.75 * s, 0.95 * s], [-hb, 0.25 * s]],
  deep: (s, hb) => [[hb, 0.2 * s], [0.95 * s, 0.9 * s], [0.85 * s, 1.0 * s], [0.1 * s, 0.35 * s], [0, 0.3 * s], [-0.1 * s, 0.35 * s], [-0.85 * s, 1.0 * s], [-0.95 * s, 0.9 * s], [-hb, 0.2 * s]],
  crescent: (s, hb) => [[hb, 0.15 * s], [0.95 * s, 0.75 * s], [1.0 * s, 0.85 * s], [0.2 * s, 0.3 * s], [0, 0.25 * s], [-0.2 * s, 0.3 * s], [-1.0 * s, 0.85 * s], [-0.95 * s, 0.75 * s], [-hb, 0.15 * s]],
  notch: (s, hb) => [[hb, 0.2 * s], [0.55 * s, 0.85 * s], [0.45 * s, 0.95 * s], [0, 0.75 * s], [-0.45 * s, 0.95 * s], [-0.55 * s, 0.85 * s], [-hb, 0.2 * s]],
  trunc: (s, hb) => [[hb, 0.2 * s], [0.5 * s, 0.85 * s], [0.45 * s, 0.92 * s], [0, 0.88 * s], [-0.45 * s, 0.92 * s], [-0.5 * s, 0.85 * s], [-hb, 0.2 * s]],
  round: (s, hb) => [[hb, 0.2 * s], [0.45 * s, 0.7 * s], [0.25 * s, 0.95 * s], [0, 1.0 * s], [-0.25 * s, 0.95 * s], [-0.45 * s, 0.7 * s], [-hb, 0.2 * s]],
  fan: (s, hb) => [[hb, 0.15 * s], [0.65 * s, 0.75 * s], [0.55 * s, 0.95 * s], [0, 1.0 * s], [-0.55 * s, 0.95 * s], [-0.65 * s, 0.75 * s], [-hb, 0.15 * s]],
  lyre: (s, hb) => [[hb, 0.2 * s], [0.6 * s, 0.9 * s], [0.75 * s, 1.35 * s], [0.25 * s, 0.75 * s], [0, 0.6 * s], [-0.25 * s, 0.75 * s], [-0.75 * s, 1.35 * s], [-0.6 * s, 0.9 * s], [-hb, 0.2 * s]],
  hetero: (s, hb) => [[hb, 0.1 * s], [0.45 * s, 0.6 * s], [0.75 * s, 1.1 * s], [0.6 * s, 1.15 * s], [0.15 * s, 0.75 * s], [-0.05 * s, 0.55 * s], [-0.35 * s, 0.55 * s], [-0.45 * s, 0.45 * s], [-hb, 0.15 * s]],
  point: (s, hb) => [[hb, 0.3 * s], [0.25 * s, 0.75 * s], [0, 1.1 * s], [-0.25 * s, 0.75 * s], [-hb, 0.3 * s]],
  veil: (s, hb) => [[hb, 0.2 * s], [0.6 * s, 0.7 * s], [0.75 * s, 1.15 * s], [0.4 * s, 1.3 * s], [0, 1.0 * s], [-0.4 * s, 1.3 * s], [-0.75 * s, 1.15 * s], [-0.6 * s, 0.7 * s], [-hb, 0.2 * s]],
};
const PEC = {
  round: (s) => [[0.04, 0.6 * s], [0.0, s], [-0.05, 0.75 * s]],
  long: (s) => [[0.05, 0.6 * s], [0.02, 1.3 * s], [-0.04, 1.1 * s]],
  fan: (s) => [[0.07, 0.6 * s], [0.04, s], [-0.04, s], [-0.07, 0.6 * s]],
};

/* ================================================================ 眼睛 */
// 真鱼的眼睛没有眼白：一圈深色眼眶 + 有颜色的虹膜（外深内亮）+ 大黑瞳孔，瞳孔前面常拖一个小尖（无晶状体间隙）。
// 按鱼种分几类（S.eye.style）：
//   gold 金色虹膜（鲤、鲈、石斑等多数鱼）  silver 银白虹膜（沙丁、鲱、鲷、鲢）  big 大眼、瞳孔占满（金目鲷、灯笼鱼、金枪鱼）
//   bead 小黑豆眼（鲶、鳗、泥鳅、鲟）  shark 竖缝瞳孔（鲨）  ray 横向瞳孔（鳐、魟）
//   mask 眼睛藏在黑色眼带里（蝴蝶鱼）  bulge 鼓出来的眼（比目鱼、河豚）：眼眶是身体颜色、眼睛更凸
// 可单独覆盖：ring 虹膜色、pupil 瞳孔大小、rim 眼眶色、fleck 虹膜斑点（鳟、鲑）、lift 凸出程度。
const EYE_STYLES = {
  gold: { ring: 0xd9b36a, pupil: 0.56, tear: 0.2, lift: 0.15 },
  silver: { ring: 0xdfe5ea, pupil: 0.58, tear: 0.12, lift: 0.12, inner: 0x9aa6b0 },
  big: { ring: 0xc8a050, pupil: 0.72, tear: 0, lift: 0.18 },
  bead: { ring: 0x3a302a, pupil: 0.72, tear: 0, lift: 0.22, hl: 1, rimW: 0.06 },
  shark: { ring: 0x7a8a70, pupil: 0.62, slit: [0.3, 0.86], tear: 0, lift: 0.08, hl: 1, rimW: 0.06 },
  ray: { ring: 0xc8a060, pupil: 0.6, slit: [0.95, 0.42], tear: 0, lift: 0.3, hl: 1 },
  mask: { ring: 0x2a2630, inner: 0x2e2a36, pupil: 0.6, tear: 0, lift: 0.1, hl: 1, rimW: 0.04 },
  bulge: { ring: 0xd9b36a, pupil: 0.55, tear: 0.15, lift: 0.5, rimW: 0.22 },
};
const BLACK = C(0x14110f);
function eyeGeos(at, r, side, ring0, opt = {}) {
  const st = EYE_STYLES[opt.style || "gold"] || EYE_STYLES.gold;
  const ring = C(opt.ring ?? ring0 ?? st.ring);
  const out = [], m = new THREE.Matrix4(), up = !!opt.up;
  const q = new THREE.Quaternion().setFromEuler(up ? new THREE.Euler(-PI / 2 + 0.2, 0, 0) : new THREE.Euler(opt.pitch ?? 0, side * (opt.yaw ?? 0.25), 0));
  const fw = up ? V(0, 1, 0) : V(0, 0, 1).applyQuaternion(q);
  if (!up && side < 0) fw.z = -Math.abs(fw.z);
  const place = (g, lift, dx = 0, dy = 0) => {
    const p = at.clone().add(up ? V(dx, 0, -dy * side) : V(dx, dy, 0)).addScaledVector(fw, lift);
    m.compose(p, q, V(1, 1, 1));
    return g.applyMatrix4(m);
  };
  // 极点朝前（+z）的球：经线圈绕着视线一圈圈排，虹膜的放射渐变才是圆的
  const seg = DET.eye, sph = (rr, n = seg) => strip(new THREE.SphereGeometry(rr, n, n * 0.7 | 0).rotateX(PI / 2));
  const b = r * (opt.lift ?? st.lift);
  // 眼眶：薄薄一圈深色（bulge 用身体色、更宽，像鼓起的眼窝）
  const rimW = opt.rimW ?? st.rimW ?? 0.1;
  const rim = C(opt.rim ?? (st === EYE_STYLES.bulge ? 0x8a7a60 : ring.clone().lerp(BLACK, 0.75)));
  out.push(place(paint(sph(r * (1 + rimW)).scale(1, 1, 0.5), () => rim), b - r * (0.5 * rimW + 0.05)));
  // 虹膜：外圈暗、靠瞳孔一圈亮，再加一点放射纹；鳟鲑类有黑斑点
  const outer = ring.clone().lerp(BLACK, 0.45), inner = C(opt.inner ?? st.inner ?? ring.clone().lerp(C(0xffffff), 0.12)), tmp = C(0);
  const fleck = opt.fleck ?? 0;
  out.push(place(paint(sph(r).scale(1, 1, 0.5), (x, y, z) => {
    const d = Math.hypot(x, y) / r, a = Math.atan2(y, x);
    tmp.copy(inner).lerp(outer, sstep(0.45, 1, d));
    tmp.lerp(BLACK, 0.08 * (0.5 + 0.5 * Math.sin(a * 11)) * sstep(0.6, 0.95, d));
    if (y > 0.35 * r) tmp.lerp(C(0xffffff), 0.06 * sstep(0.35, 0.9, y / r)); // 上半圈受光
    if (fleck && hash3(Math.round(x / r * 5), Math.round(y / r * 5), 3) < fleck) tmp.lerp(BLACK, 0.7);
    return tmp;
  }), b));
  // 瞳孔：圆 / 竖缝（鲨）/ 横（鳐）；前方拖一个小尖
  const pr = r * (opt.pupil ?? st.pupil), sl = opt.slit ?? st.slit;
  const pg = sph(pr, seg * 0.8 | 0).scale(sl ? sl[0] : 1, sl ? sl[1] : 1, 0.5);
  const pz = b + r * 0.3;
  out.push(place(paint(pg, () => BLACK), pz, r * 0.04, 0));
  const tear = opt.tear ?? st.tear;
  if (tear) out.push(place(paint(sph(pr * 0.36, 8).scale(1.3, 0.75, 0.4), () => BLACK), pz - r * 0.03, r * 0.04 + pr * (0.75 + tear), -pr * 0.05));
  // 高光：大的一颗在前上方；第二颗小的在后下方
  out.push(place(solid(new THREE.SphereGeometry(r * 0.2, 8, 6).scale(1, 1, 0.4), 0xffffff), b + r * 0.5, r * 0.2, r * 0.26));
  if ((opt.hl ?? st.hl ?? 2) > 1) out.push(place(solid(new THREE.SphereGeometry(r * 0.09, 6, 4).scale(1, 1, 0.4), 0xffffff), b + r * 0.5, -r * 0.22, -r * 0.22));
  return out;
}

export function tube(pts, r0, r1, hex, seg = 14, rad = 7) {
  const cv = new THREE.CatmullRomCurve3(pts.map((p) => V(...p)));
  const g = new THREE.TubeGeometry(cv, seg, 1, rad, false);
  const p = g.attributes.position, c = V(), v = V();
  for (let j = 0; j <= seg; j++) {
    cv.getPointAt(j / seg, c);
    const r = typeof r0 === "function" ? r0(j / seg) : r0 + (r1 - r0) * (j / seg);
    for (let i = 0; i <= rad; i++) { const k = j * (rad + 1) + i; v.fromBufferAttribute(p, k).sub(c).multiplyScalar(r).add(c); p.setXYZ(k, v.x, v.y, v.z); }
  }
  g.computeVertexNormals();
  if (typeof hex === "function") { strip(g); return paint(g, hex); }
  return solid(g, hex);
}

/* ================================================================ 材质 */
const MAT = new WeakMap();
function mat(toon) {
  let m = MAT.get(toon);
  if (!m) { m = toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide }); m.userData.shared = true; MAT.set(toon, m); }
  return m;
}
const keep = (g) => { for (const k of Object.keys(g.attributes)) if (!["position", "normal", "color"].includes(k)) g.deleteAttribute(k); if (!g.attributes.normal) g.computeVertexNormals(); return g.index ? g : mergeVertices(g); };
const merge = (list) => mergeGeometries(list.map(keep));

/* ================================================================ 花纹 */
// col: { back, side, belly, at?, pat: [[kind, hex, opts], ...] } 或者函数 (I) => Color
// I = { t 0 鼻尖→1 尾柄, x, y, z, sy -1 腹→1 背, sz 侧面朝向 }
function colorFn(S) {
  if (typeof S.col === "function") return S.col;
  const K = S.col;
  const back = C(K.back ?? K.side), side = C(K.side), belly = C(K.belly ?? K.side);
  const a = K.at ?? 0.15;
  const pats = (K.pat || []).map(compilePat);
  const under = K.under != null ? C(K.under) : null;
  return (I) => {
    let c = I.sy >= 0 ? side.clone().lerp(back, sstep(a, a + 0.55, I.sy)) : side.clone().lerp(belly, sstep(0.05, 0.6, -I.sy));
    for (const p of pats) c = p(c, I) || c;
    if (under) c.lerp(under, sstep(0.05, -0.25, I.sz));
    return c;
  };
}
const inR = (v, r, soft = 0.04) => (r ? sstep(r[0] - soft, r[0] + soft, v) * (1 - sstep(r[1] - soft, r[1] + soft, v)) : 1);
function compilePat([kind, hex, o = {}]) {
  const col = hex != null ? C(hex) : null, k = o.k ?? 1;
  switch (kind) {
    case "bars": return (c, I) => { let m = 0; for (const [a, b] of o.at) m = Math.max(m, sstep(a - 0.008, a + 0.008, I.t) * (1 - sstep(b - 0.008, b + 0.008, I.t))); return c.lerp(col, m * inR(I.sy, o.sy) * k); };
    case "vbars": return (c, I) => { const u = (I.t - o.t[0]) / (o.t[1] - o.t[0]); if (u < 0 || u > 1) return c; const wv = o.wave ? Math.sin(I.sy * 3) * o.wave : 0; const f = Math.abs(fract(u * o.n + wv) - 0.5) * 2; return c.lerp(col, (1 - sstep(o.w - 0.08, o.w + 0.08, f)) * inR(I.sy, o.sy) * k); };
    case "hline": return (c, I) => c.lerp(col, inR(I.sy, o.y, o.soft ?? 0.03) * inR(I.t, o.t ?? [-1, 2]) * k);
    case "spots": return (c, I) => { const [d, r] = cellDot(I.x * o.f + (I.z < 0 ? 31 : 0), I.y * o.f, o.seed ?? 1); if (r > (o.p ?? 1)) return c; return c.lerp(col, (1 - sstep(o.r - 0.04, o.r + 0.04, d)) * inR(I.sy, o.sy) * inR(I.t, o.t ?? [0.04, 0.99]) * k); };
    case "ring": return (c, I) => { const [d] = cellDot(I.x * o.f, I.y * o.f, o.seed ?? 3); const m = sstep(o.r - 0.05, o.r, d) * (1 - sstep(o.r + 0.04, o.r + 0.09, d)); return c.lerp(col, m * inR(I.sy, o.sy) * k); };
    case "maze": return (c, I) => { const v = Math.sin(I.x * o.f + Math.sin(I.y * o.f * 0.8 + I.x * 3) * (o.a ?? 2)); return c.lerp(col, (1 - sstep(o.w, o.w + 0.25, Math.abs(v))) * inR(I.sy, o.sy) * inR(I.t, o.t) * k); };
    case "net": return (c, I) => { const [f1, f2] = worley(I.x * o.f, I.y * o.f, I.z * o.f * 0.5); return c.lerp(col, (1 - sstep(o.w, o.w + 0.04, f2 - f1)) * inR(I.sy, o.sy) * inR(I.t, o.t) * k); };
    case "blotch": return (c, I) => { const [f1] = worley(I.x * o.f + (o.seed ?? 5), I.y * o.f, I.z * o.f * 0.4); return c.lerp(col, (1 - sstep(o.r - 0.05, o.r + 0.05, f1)) * inR(I.sy, o.sy) * inR(I.t, o.t) * k); };
    case "grad": return (c, I) => c.lerp(col, sstep(o.t[0], o.t[1], I.t) * inR(I.sy, o.sy) * k);
    case "region": return (c, I) => c.lerp(col, inR(I.t, o.t, o.soft ?? 0.015) * inR(I.sy, o.sy, o.soft ?? 0.04) * k);
    case "lateral": return (c, I) => c.lerp(col, (1 - sstep(o.w ?? 0.03, (o.w ?? 0.03) + 0.03, Math.abs(I.sy - (o.y ?? 0) - (o.slope ?? 0) * (I.t - 0.5)))) * inR(I.t, o.t ?? [0.25, 0.97]) * k);
    case "gills": return (c, I) => { let m = 0; for (let i = 0; i < (o.n ?? 5); i++) { const t0 = o.t + i * (o.gap ?? 0.025); m = Math.max(m, 1 - sstep(0.004, 0.008, Math.abs(I.t - t0 - 0.02 * I.sy))); } return c.lerp(col, m * inR(I.sy, o.sy ?? [-0.5, 0.45]) * k); };
    case "scales": return (c, I) => { const u = I.x * o.f, v = I.y * o.f + (Math.floor(I.x * o.f) % 2 ? 0.5 : 0); const fx = fract(u) - 0.5, fy = fract(v) - 0.5; const d = Math.hypot(fx * 1.3 + 0.25, fy); return c.lerp(col, sstep(0.4, 0.5, d) * 0.5 * inR(I.t, o.t ?? [0.25, 0.95]) * inR(I.sy, o.sy) * k); };
    case "dots": return (c, I) => { let m = 0; for (const [t, sy, r] of o.at) { const dx = (I.t - t) / r, dy = (I.sy - sy) / (r * (o.asp ?? 2.5)); m = Math.max(m, 1 - sstep(0.75, 1, dx * dx + dy * dy)); } return c.lerp(col, m * k); };
    case "fn": return o.fn;
    default: return () => null;
  }
}
function gillMouth(c, I, S) {
  if (S.gill !== false) {
    const g = S.gill ?? 0.25, gt = g + 0.045 * I.sy * I.sy;
    if (Math.abs(I.t - gt) < 0.007 && Math.abs(I.sy) < 0.72) c.lerp(C(S.gillCol ?? 0x000000), 0.16);
  }
  const M = S.mouth ?? {};
  if (M !== false) {
    const len = M.len ?? 0.045, y = M.y ?? -0.15;
    if (I.t < len && Math.abs(I.sy - y) < 0.05 + I.t * 1.2 && Math.abs(I.sz) > 0.2) c.lerp(C(M.col ?? 0x3a2a2a), 0.55 * (1 - I.t / len) ** 0.5);
  }
  return c;
}

/* ================================================================ 配件 */
const EXTRAS = {
  // 须：list = [[t, sy, 长度, 下垂角], ...]
  barbels: (B, o) => { const out = []; for (const [t, sy, len, ang] of o.list) for (const s of [1, -1]) { const p = B.at(t, sy, s); out.push(tube([[p.x, p.y, p.z], [p.x - len * 0.4, p.y - len * Math.sin(ang) * 0.6, p.z + s * len * 0.4], [p.x - len * Math.cos(ang), p.y - len * Math.sin(ang), p.z + s * len * 0.6]], o.r ?? 0.008, 0.003, o.col ?? 0xc9a58a)); } return out; },
  chin: (B, o) => { const p = B.at(0.08, -0.9, 1); return [tube([[p.x, p.y, 0], [p.x - 0.02, p.y - 0.045, 0]], 0.007, 0.004, o.col ?? 0xd8c8b0)]; },
  lure: (B, o) => { const p = B.at(0.12, 1, 1); const tip = [p.x + 0.12, p.y + 0.13, 0]; return [tube([[p.x, p.y, 0], [p.x + 0.05, p.y + 0.15, 0], tip], 0.008, 0.005, o.col ?? 0x5a4a4a), solid(new THREE.SphereGeometry(0.03, 14, 10).translate(...tip), o.glow ?? 0xfff2a0)]; },
  sword: (B, o) => { const p = B.at(0, 0, 1); return [tube([[p.x - 0.02, p.y + 0.01, 0], [p.x + (o.len ?? 0.35), p.y + 0.02, 0]], o.r ?? 0.022, 0.003, o.col ?? 0x3d4d6e)]; },
  snout: (B, o) => { const p = B.at(0.02, o.y ?? 0, 1); return [tube([[p.x - 0.04, p.y, 0], [p.x + (o.len ?? 0.12), p.y + (o.dy ?? 0), 0]], o.r ?? 0.03, o.r1 ?? 0.012, o.col ?? 0x777777)]; },
  hammer: (B, o) => { const p = B.at(0.06, 0.1, 1); const w = o.w ?? 0.26; const g = new THREE.CapsuleGeometry(0.06, w * 2 - 0.12, 6, 14).rotateX(PI / 2).scale(1.0, 0.5, 1).translate(p.x, p.y - 0.005, 0); strip(g); return [paint(g, (x, y) => C(y > p.y - 0.008 ? o.col : (o.belly ?? 0xf2f4f6)))]; },
  spines: (B, o) => { const out = []; const c = C(o.col ?? 0xe8d9b0); const len = o.len ?? 0.06; for (let i = 0; i < (o.n ?? 70); i++) { const t = 0.12 + 0.75 * hash3(i, 1, 2), a = hash3(i, 3, 4) * PI * 2; const sy = Math.sin(a) * 0.95, s = Math.cos(a) >= 0 ? 1 : -1; const p = B.at(t, sy, s); const n = V(0.35, p.y - B.lift(t), p.z - B.bend(t)).normalize(); const g = new THREE.ConeGeometry(0.011, len, 5).translate(0, len / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(-n.x, n.y, n.z).normalize())); g.translate(p.x, p.y, p.z); strip(g); out.push(paint(g, () => c)); } return out; },
  scutes: (B, o) => { const out = []; const c = C(o.col ?? 0xd9d2c0); const n = o.n ?? 12; for (const sy of o.rows ?? [1, 0.1, -0.6]) for (const s of sy === 1 ? [1] : [1, -1]) for (let i = 0; i < n; i++) { const t = 0.22 + i * (0.68 / n); const p = B.at(t, sy, s); if (sy === 1) p.z = 0; const g = new THREE.ConeGeometry(0.016, 0.03, 4).translate(0, 0.012, 0); const nrm = sy === 1 ? V(0, 1, 0) : V(0, sy, s).normalize(); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), nrm)); g.translate(p.x, p.y, p.z); strip(g); out.push(paint(g, () => c)); } return out; },
  teeth: (B, o) => { const out = []; for (const s of [1, -1]) for (let i = 0; i < (o.n ?? 4); i++) { const t = 0.012 + i * 0.02; const p = B.at(t, o.y ?? -0.05, s); out.push(solid(new THREE.ConeGeometry(0.008, o.len ?? 0.03, 4).rotateZ(PI).translate(p.x, p.y + 0.008, p.z * 0.9), 0xfffdf0)); } return out; },
  wen: (B, o) => { const out = []; for (const [t, sy, dz, r] of o.puffs) { const p = B.at(t, sy, 1); out.push(solid(new THREE.SphereGeometry(r, 14, 10).translate(p.x, p.y + r * 0.5, dz), o.col)); } return out; },
  tusk: (B, o) => { const p = B.at(0.01, 0.1, 1); const n = 9, pts = []; for (let i = 0; i <= n; i++) pts.push([p.x + (o.len ?? 0.6) * i / n, p.y + 0.03 * i / n, 0]); return [tube(pts, 0.02, 0.003, (x, y, z) => C(Math.sin(Math.atan2(y - p.y, z) * 3 + x * 60) > 0 ? 0xf3ead2 : 0xd9cba6), 30, 8)]; },
  hump: (B, o) => { const p = B.at(o.t ?? 0.12, 1, 1); return [solid(new THREE.SphereGeometry(o.r ?? 0.08, 16, 12).scale(1.2, 0.8, 0.8).translate(p.x, p.y - 0.01, 0), o.col)]; },
  lips: (B, o) => { const p = B.at(0.0, o.y ?? -0.05, 1); return [solid(new THREE.TorusGeometry(o.r ?? 0.03, 0.012, 8, 16).rotateY(PI / 2).translate(p.x, p.y, 0), o.col ?? 0xe6a0a0)]; },
  plume: (B, o) => { const out = []; for (const [t, len, ang] of o.list) { const p = B.at(t, 1, 1); out.push(tube([[p.x, p.y - 0.01, 0], [p.x - len * 0.3, p.y + len * 0.6, 0], [p.x - len * Math.cos(ang), p.y + len * Math.sin(ang), 0]], 0.01, 0.003, o.col)); } return out; },
};

/* ================================================================ 组装 */
export function buildFishV2(S, { toon, lod }) {
  DET = DETS[lod] || DETS.hi;
  if (S.a === "ray") return buildRay(S, { toon });
  if (S.a === "horse") return buildHorse(S, { toon });
  const colF = colorFn(S);
  const body = makeBody(S.body, (I) => gillMouth(colF(I), I, S));
  const sway = new THREE.Group();
  const statics = [body.g];
  const F = { base: 0xdddddd, ...(S.fin || {}) };
  const fo = (f) => ({ ...F, ...f });
  const topAt = (t) => body.prof(t).u, botAt = (t) => body.prof(t).d;
  const bz = (t) => body.bend(t), by = (t) => body.lift(t);

  for (const [list, sgn, bAt, defH] of [[S.dorsal, 1, topAt, 0.12], [S.anal, -1, botAt, 0.08]]) for (const f of list || []) {
    const t0 = f.t[0], t1 = f.t[1], k = f.sink ?? 0.86;
    const g = finGeo([body.X(t0), sgn * bAt(t0) * k + by(t0)], [body.X(t1), sgn * bAt(t1) * k + by(t1)], [0, sgn], f.pts || DORSAL[f.shape || "round"](f.h ?? defH), fo(f));
    const zm = bz((t0 + t1) / 2); if (zm) g.translate(0, 0, zm);
    statics.push(g);
  }
  if (S.pelvic) {
    const f = S.pelvic, t = f.t ?? 0.42;
    for (const s of [1, -1]) {
      const g = finGeo([0.025, 0], [-0.025, 0], [0, -1], f.pts || DORSAL[f.shape || "tri"](f.h ?? 0.07), fo(f));
      const p = body.at(t, -0.8, s);
      g.applyMatrix4(new THREE.Matrix4().compose(V(p.x, p.y + 0.01, p.z * 0.6), new THREE.Quaternion().setFromEuler(new THREE.Euler(-s * 0.45, 0, 0)), V(1, 1, 1)));
      statics.push(g);
    }
  }
  const E = S.eye || {};
  const er = E.r ?? Math.min(0.1, 0.055 + 0.13 * topAt(0.3));
  const et = E.t ?? 0.12, esy = E.sy ?? 0.3, ring = E.ring;
  if (S.a === "flat") {
    const FE = { style: "bulge", ...E };
    statics.push(...eyeGeos(body.at(et, esy, 1), er, 1, ring, FE));
    statics.push(...eyeGeos(body.at(et + 0.06, esy - 0.5, 1), er, 1, ring, FE));
  } else if (S.hammerEyes) {
    for (const s of [1, -1]) { const p = body.at(0.06, 0.1, s); p.z = s * S.hammerEyes; statics.push(...eyeGeos(p, er, s, ring, { ...E, yaw: 0 })); }
  } else for (const s of [1, -1]) statics.push(...eyeGeos(body.at(et, esy, s), er, s, ring, E));
  for (const [name, o] of S.extras || []) statics.push(...EXTRAS[name](body, o));

  sway.add(new THREE.Mesh(merge(statics), mat(toon)));

  // 尾鳍
  const tail = new THREE.Group();
  const T = { shape: "fork", ...(S.tail || {}) };
  const tp = T.at ?? 0.95;
  tail.position.set(body.X(tp) + 0.015, by(tp), bz(tp));
  const hb = Math.min(topAt(tp), botAt(tp)) * 0.9;
  const tg = [];
  for (const dz of T.double ? [-1, 1] : [0]) {
    const pts = (T.pts || TAIL[T.shape](T.s ?? 0.28, hb)).map(([y, h]) => [(hb - y) / (2 * hb), h]);
    const g = finGeo([0, hb], [0, -hb], [-1, 0], pts, fo(T));
    if (dz) g.applyMatrix4(new THREE.Matrix4().makeRotationX(dz * 0.35));
    tg.push(g);
  }
  tail.add(new THREE.Mesh(merge(tg), mat(toon)));
  sway.add(tail);

  // 胸鳍
  const fins = [];
  if (S.pec !== false) {
    const f = { shape: "round", s: 0.12, ...(S.pec || {}) };
    for (const s of [1, -1]) {
      const piv = new THREE.Group();
      const p = body.at(f.t ?? 0.28, f.sy ?? -0.35, s);
      piv.position.copy(p); piv.position.z += s * 0.01;
      let m;
      if (f.wing) { // 鲨鱼那种平伸的大胸鳍
        m = new THREE.Mesh(finGeo([0.05, 0], [-0.05, 0], [0, 1], f.pts || DORSAL.shark(f.s), fo(f)), mat(toon));
        m.rotation.order = "YXZ";
        m.rotation.set(s * 1.95, s * 0.25, 0);
      } else {
        const hb2 = f.h ?? 0.03;
        m = new THREE.Mesh(finGeo([0, hb2], [0, -hb2], [-1, 0], (f.pts || PEC[f.shape](f.s)).map(([y, h]) => [(hb2 - y) / (2 * hb2), h]), fo(f)), mat(toon));
        m.rotation.set(0, s * 0.55, s * (f.tilt ?? -0.25));
      }
      piv.add(m);
      piv.userData.s = s;
      sway.add(piv);
      fins.push(piv);
    }
  }
  if (S.a === "flat") sway.rotation.x = -PI / 2 + 0.8; // 侧躺，背面朝上再往镜头歪一点
  if (T.flukes) { tail.rotation.x = PI / 2; }
  const o = finish(sway, { tail, fins, tailAmp: S.tailAmp ?? (S.body.bend ? 0.25 : 0.4), finsCustom: !!(S.pec && S.pec.wing) });
  if (S.a === "flat") { o.tailAxis = "x"; o.finsCustom = true; }
  return o;
}

// 层级：root → sway（不缩放，swim() 摆它）→ fix（缩放 + 居中）→ body（模型本体）
function finish(body, o) {
  const root = new THREE.Group(), sway = new THREE.Group(), fix = new THREE.Group();
  fix.add(body); sway.add(fix); root.add(sway);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(fix);
  const size = box.getSize(V()), ctr = box.getCenter(V());
  const k = 0.5 / Math.max(size.x, size.y, size.z);
  fix.scale.setScalar(k);
  fix.position.copy(ctr).multiplyScalar(-k);
  return { root, sway, body, eyes: [], sparkles: [], glowMats: [], swims: true, size: size.multiplyScalar(k), kind: "fish", ...o };
}

/* ---------------------------------------------------------------- 鳐 / 魟 / 蝠鲼 */
// 扁平的菱形 / 圆盘身体，眼睛在背上（蝠鲼在头两侧），尾巴一根细鞭（会摆）
function buildRay(S, { toon }) {
  const colF = colorFn(S);
  const B = { L: 1, H: S.thick ?? 0.07, D: (S.thick ?? 0.07) * 0.6, W: S.span ?? 0.6, tp: 0.4, wp: S.wp ?? 0.42, ped: 0.08, pedW: 0.04, head: S.head ?? 0.6, tailE: 1.1, nose: 0.1, ...(S.body || {}) };
  const under = C(S.under ?? 0xf6f4ee);
  const body = makeBody(B, (I) => { const c = colF(I); if (I.sy < -0.1) c.lerp(under, sstep(-0.1, -0.35, I.sy)); return c; });
  const p = body.g.attributes.position;
  for (let i = 0; i < p.count; i++) { const z = Math.abs(p.getZ(i)) / B.W; p.setX(i, p.getX(i) - (S.sweep ?? 0.25) * z * z); p.setY(i, p.getY(i) + (S.droop ?? -0.04) * z * z); }
  body.g.computeVertexNormals();
  const statics = [body.g];
  const er = S.eye?.r ?? 0.05;
  for (const s of [1, -1]) {
    const at = body.at(S.eye?.t ?? 0.16, 0.85, s);
    if (S.manta) { at.z = s * 0.17; at.y = 0.0; statics.push(...eyeGeos(at, er, s, S.eye?.ring ?? 0x5a4a3a, { style: "gold", yaw: 0.2, ...S.eye })); }
    else { at.z = s * (S.eye?.z ?? 0.09); statics.push(...eyeGeos(at, er, s, S.eye?.ring ?? 0xc9a060, { style: "ray", ...S.eye, up: true })); }
  }
  if (S.manta) for (const s of [1, -1]) statics.push(solid(new THREE.CapsuleGeometry(0.03, 0.1, 4, 10).rotateZ(PI / 2).rotateY(s * 0.3).translate(0.52, -0.01, s * 0.15), S.col.back));
  const sway = new THREE.Group();
  sway.add(new THREE.Mesh(merge(statics), mat(toon)));
  const tail = new THREE.Group();
  tail.position.set(-0.48, 0, 0);
  const tl = S.tailLen ?? 0.8, tc = C(S.col.back);
  const parts = [tube([[0, 0, 0], [-tl * 0.5, 0.01, 0], [-tl, 0.02, 0]], S.tailR ?? 0.025, 0.004, () => tc, 16, 6)];
  if (S.tailFins) for (const x of [-0.1, -0.2]) parts.push(finGeo([x + 0.04, 0.01], [x - 0.04, 0.01], [0, 1], DORSAL.tri(0.05), { base: S.col.back, edge: S.col.side }));
  tail.add(new THREE.Mesh(merge(parts), mat(toon)));
  sway.add(tail);
  sway.rotation.x = 0.8; // 背面往镜头歪，缩略图能看到背上
  return finish(sway, { tail, fins: [], tailAmp: 0.3, swayAxis: "x" });
}

/* ---------------------------------------------------------------- 海马 / 叶海龙 */
function buildHorse(S, { toon }) {
  const K = S.col, base = C(K.side), back = C(K.back ?? K.side), ring = C(K.ring ?? K.back ?? K.side);
  const pts = [[0.0, 0.3, 0], [0.04, 0.22, 0], [0.06, 0.1, 0], [0.05, -0.02, 0], [0.0, -0.12, 0], [-0.06, -0.18, 0], [-0.05, -0.25, 0], [0.0, -0.27, 0], [0.03, -0.23, 0], [0.0, -0.2, 0]];
  const rf = (u) => u < 0.1 ? 0.05 + 0.25 * u : u < 0.45 ? 0.075 : Math.max(0.008, 0.075 - (u - 0.45) * 0.13);
  const statics = [tube(pts, rf, 0, (x, y) => { const c = base.clone().lerp(back, sstep(-0.01, 0.06, x - (y > 0 ? 0.03 : 0))); if (Math.sin(y * 90) > 0.75) c.lerp(ring, 0.5); return c; }, 60, 12)];
  statics.push(tube([[0.0, 0.33, 0], [0.08, 0.35, 0], [0.16, 0.34, 0]], 0.04, 0.016, K.snout ?? K.side));
  statics.push(solid(new THREE.SphereGeometry(0.06, 14, 10).scale(1.1, 0.9, 0.85).translate(0.0, 0.34, 0), K.back ?? K.side));
  statics.push(solid(new THREE.ConeGeometry(0.025, 0.06, 6).translate(-0.02, 0.39, 0), K.back ?? K.side));
  for (const s of [1, -1]) statics.push(...eyeGeos(V(0.02, 0.35, s * 0.045), 0.028, s, K.eye ?? 0xe0a040, { yaw: 0.1, fleck: 0.25 }));
  statics.push(finGeo([-0.065, 0.05], [-0.065, -0.06], [-1, 0], [[0.2, 0.05], [0.8, 0.05]], { base: K.fin ?? 0xffffff, edge: K.fin ?? 0xffffff, ray: K.side, rays: 6 }));
  if (S.leafy) {
    const L = C(S.leafy), L2 = C(S.leafy2 ?? 0xffe08a);
    for (const [x, y, a, s] of [[0.0, 0.2, 0.6, 1], [0.04, 0.05, 0.9, 1], [0.0, -0.1, 2.4, 1], [-0.06, -0.18, 2.2, 1], [-0.02, 0.3, 1.4, 0.7], [0.03, -0.22, -0.5, 0.8], [0.07, 0.12, -0.4, 0.9]]) {
      for (const dz of [1, -1]) {
        const g = new THREE.SphereGeometry(0.06 * s, 10, 6).scale(1.5, 0.45, 0.12);
        g.rotateZ(a).rotateY(dz * 0.6).translate(x + Math.cos(a) * 0.07 * s, y + Math.sin(a) * 0.07 * s, dz * 0.03);
        strip(g);
        statics.push(paint(g, (px, py) => L.clone().lerp(L2, clamp01(0.25 * Math.sin(px * 80 + py * 60) + 0.2))));
      }
    }
  }
  const sway = new THREE.Group();
  sway.add(new THREE.Mesh(merge(statics), mat(toon)));
  sway.rotation.z = -0.15;
  return finish(sway, { tail: null, fins: [], swayAxis: "z", swayAmp: 0.5 });
}
