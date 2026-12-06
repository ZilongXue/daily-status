// 鱼 v2 样板（Three.js r170）：按真鱼的身体结构程序化生成。
// 身体 = 沿鱼身扫出来的截面（上 / 下 / 宽三条轮廓曲线，头圆尾细），花纹直接烘成顶点色；
// 鳍 = 从鳍基到鳍边的扇形网格，带鳍条、由深到浅的渐变；尾鳍、胸鳍单独成网格，swim() 能摆。
// 约定和 fish3d.js 一样：头朝 +x、侧面 +z，最长边约 0.5，包围盒居中；返回 { root, sway, tail, fins, swims, ... }。
import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const C = (h) => new THREE.Color(h);
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const fract = (x) => x - Math.floor(x);

// 等距采样值 → 平滑曲线（Catmull-Rom）
function curve(vals) {
  const n = vals.length - 1;
  return (t) => {
    const x = clamp01(t) * n, i = Math.min(Math.floor(x), n - 1), f = x - i;
    const p0 = vals[Math.max(i - 1, 0)], p1 = vals[i], p2 = vals[i + 1], p3 = vals[Math.min(i + 2, n)];
    return 0.5 * (2 * p1 + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (-p0 + 3 * p1 - 3 * p2 + p3) * f * f * f);
  };
}
// 平面上一串锚点 → 平滑折线（Catmull-Rom，n 段）
function spline2(pts, n = 40) {
  const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0)), false, "centripetal");
  return c.getSpacedPoints(n).map((p) => [p.x, p.y]);
}
// 稳定的伪随机
function hash3(x, y, z) { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return fract(s); }
// 3D Worley：返回 F2 - F1（越小越靠近裂缝）
function worley(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  let f1 = 9, f2 = 9;
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
    const cx = ix + a, cy = iy + b, cz = iz + c;
    const px = cx + hash3(cx, cy, cz), py = cy + hash3(cy, cz, cx), pz = cz + hash3(cz, cx, cy);
    const d = Math.hypot(px - x, py - y, pz - z);
    if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d;
  }
  return f2 - f1;
}

function paint(g, fn) {
  const p = g.attributes.position, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const c = fn(p.getX(i), p.getY(i), p.getZ(i), i); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}
function solid(g, hex) { const c = C(hex); for (const k of Object.keys(g.attributes)) if (k !== "position" && k !== "normal") g.deleteAttribute(k); return paint(g, () => c); }

/* ================================================================ 身体 */
// B: { L, top, bot, wid（等距采样，t=0 鼻尖 → t=1 尾柄）, p 截面方圆度（2 = 椭圆，越大越方）, col(info) → Color }
function makeBody(B) {
  const top = curve(B.top), bot = curve(B.bot), wid = curve(B.wid);
  const tn = B.nose ?? 0.13, tE = 0.965, p = B.p ?? 2;
  const round = (t) => {
    const a = t < tn ? Math.sqrt(1 - (1 - t / tn) ** 2) : 1;
    const b = t > tE ? Math.sqrt(Math.max(0, 1 - ((t - tE) / (1 - tE)) ** 2)) : 1;
    return a * b;
  };
  const X = (t) => B.L / 2 - t * B.L;
  const prof = (t) => { const r = round(t); return { u: top(t) * r, d: bot(t) * r, w: wid(t) * r }; };
  const NT = 110, NA = 72, pos = [], info = [];
  for (let i = 0; i <= NT; i++) {
    const t = (1 - Math.cos(Math.PI * i / NT)) / 2;
    const { u, d, w } = prof(t);
    for (let j = 0; j <= NA; j++) {
      const th = (j / NA) * Math.PI * 2;
      const s = Math.sin(th), c = Math.cos(th);
      const ss = Math.sign(s) * Math.abs(s) ** (2 / p), cc = Math.sign(c) * Math.abs(c) ** (2 / p);
      const y = ss >= 0 ? u * ss : d * ss;
      pos.push(X(t), y, w * cc);
      info.push({ t, x: X(t), y, z: w * cc, sy: ss, sz: cc, H: ss >= 0 ? u : d });
    }
  }
  const idx = [];
  for (let i = 0; i < NT; i++) for (let j = 0; j < NA; j++) {
    const a = i * (NA + 1) + j, b = a + NA + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  let g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  paint(g, (x, y, z, i) => B.col(info[i]));
  g = mergeVertices(g, 1e-6);
  g.computeVertexNormals();
  // 体表点：t 处、截面角度方向 (sy, sz)（sy ∈ [-1,1]，正 = 上）
  const at = (t, sy, side = 1) => {
    const { u, d, w } = prof(t);
    const sz = Math.pow(Math.max(0, 1 - Math.abs(sy) ** p), 1 / p);
    return V(X(t), sy >= 0 ? u * sy : d * sy, side * w * sz);
  };
  return { g, prof, X, at };
}

/* ================================================================ 鳍 */
// 鳍基 b0→b1，外缘 = 锚点 [u, h]（u 沿鳍基 0..1，可超出；h = 沿 out 方向伸出去多远），平滑后成扇形网格。
// 颜色：鳍基 base → 鳍边 edge，rays 条鳍条（ray 色），wave 让鳍面有一点起伏。
function finGeo(b0, b1, out, anchors, o = {}) {
  const A = [[0, 0], ...anchors, [1, 0]].map(([u, h]) => [b0[0] + (b1[0] - b0[0]) * u + out[0] * h, b0[1] + (b1[1] - b0[1]) * u + out[1] * h]);
  const P = spline2(A, 60);
  // 弧长参数
  const Ls = [0];
  for (let i = 1; i < P.length; i++) Ls.push(Ls[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const tot = Ls[Ls.length - 1];
  const O = (u) => {
    const s = u * tot;
    let k = 1; while (k < Ls.length - 1 && Ls[k] < s) k++;
    const f = (s - Ls[k - 1]) / Math.max(1e-9, Ls[k] - Ls[k - 1]);
    return [P[k - 1][0] + (P[k][0] - P[k - 1][0]) * f, P[k - 1][1] + (P[k][1] - P[k - 1][1]) * f];
  };
  const rays = o.rays ?? 0, NU = Math.max(40, rays * 6), NV = 8;
  const base = C(o.base ?? 0xffffff), edge = C(o.edge ?? o.base ?? 0xffffff), ray = C(o.ray ?? o.base ?? 0xffffff);
  const pos = [], col = [];
  for (let i = 0; i <= NU; i++) {
    const u = i / NU, [ox, oy] = O(u);
    const bx = b0[0] + (b1[0] - b0[0]) * u, by = b0[1] + (b1[1] - b0[1]) * u;
    for (let j = 0; j <= NV; j++) {
      const v = j / NV;
      let x = bx + (ox - bx) * v, y = by + (oy - by) * v;
      if (o.spikes) { // 硬棘：外缘一尖一凹
        const k = Math.abs(Math.sin(u * Math.PI * o.spikes.n));
        const dx = ox - bx, dy = oy - by, dl = Math.hypot(dx, dy) || 1;
        const e = o.spikes.amp * (k - 0.5) * v * v;
        x += (dx / dl) * e; y += (dy / dl) * e;
      }
      const z = (o.wave ?? 0.012) * Math.sin(u * Math.PI * (o.waves ?? 5)) * v;
      pos.push(x, y, z);
      const c = base.clone().lerp(edge, Math.pow(v, o.fade ?? 1.3));
      if (rays) { const r = Math.abs(fract(u * rays) - 0.5) * 2; c.lerp(ray, (1 - sstep(0.0, 0.45, r)) * 0.55 * sstep(0.05, 0.4, v)); }
      col.push(c.r, c.g, c.b);
    }
  }
  const idx = [];
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
    const a = i * (NV + 1) + j, b = a + NV + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* ================================================================ 眼睛 */
function eyeGeos(at, r, side, ring, opt = {}) {
  const out = [];
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, side * (opt.yaw ?? 0.25), 0));
  const place = (g, lift, dx = 0, dy = 0) => {
    m.compose(V(at.x + dx, at.y + dy, at.z + side * lift), q, V(1, 1, 1));
    return g.applyMatrix4(m);
  };
  const b = r * (opt.lift ?? 0.15);
  out.push(place(solid(new THREE.SphereGeometry(r, 20, 14).scale(1, 1, 0.5), opt.white ?? 0xfffdf8), b));
  out.push(place(solid(new THREE.SphereGeometry(r * 0.86, 20, 14).scale(1, 1, 0.5), ring), b + r * 0.12));
  out.push(place(solid(new THREE.SphereGeometry(r * 0.6, 16, 10).scale(1, 1, 0.5), 0x1e1a22), b + r * 0.3, r * 0.05, 0));
  out.push(place(solid(new THREE.SphereGeometry(r * 0.24, 10, 8).scale(1, 1, 0.4), 0xffffff), b + r * 0.5, r * 0.22, r * 0.28));
  out.push(place(solid(new THREE.SphereGeometry(r * 0.11, 8, 6).scale(1, 1, 0.4), 0xffffff), b + r * 0.5, -r * 0.2, -r * 0.24));
  return out;
}

function taperTube(pts, r0, r1, hex) {
  const curveP = new THREE.CatmullRomCurve3(pts.map((p) => V(...p)));
  const g = new THREE.TubeGeometry(curveP, 12, 1, 6, false);
  const p = g.attributes.position, c = V(), v = V();
  for (let j = 0; j <= 12; j++) {
    curveP.getPointAt(j / 12, c);
    const r = r0 + (r1 - r0) * (j / 12);
    for (let i = 0; i <= 6; i++) { const k = j * 7 + i; v.fromBufferAttribute(p, k).sub(c).multiplyScalar(r).add(c); p.setXYZ(k, v.x, v.y, v.z); }
  }
  g.computeVertexNormals();
  return solid(g, hex);
}

/* ================================================================ 材质 */
const MAT = new WeakMap();
function mat(toon) {
  let m = MAT.get(toon);
  if (!m) { m = toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide }); MAT.set(toon, m); }
  return m;
}
const keep = (g) => { for (const k of Object.keys(g.attributes)) if (!["position", "normal", "color"].includes(k)) g.deleteAttribute(k); if (!g.attributes.normal) g.computeVertexNormals(); return g.index ? g : mergeVertices(g); };
const merge = (list) => mergeGeometries(list.map(keep));

/* ================================================================ 组装 */
// 通用的明暗：背 → 体侧 → 肚皮
function shade3(back, side, belly, a = 0.15, b = 0.55) {
  const B = C(back), S = C(side), W = C(belly);
  return (I) => {
    if (I.sy >= 0) return S.clone().lerp(B, sstep(a, b + 0.3, I.sy));
    return S.clone().lerp(W, sstep(0.05, 0.6, -I.sy));
  };
}
// 鳃盖线 + 嘴线（一点点就够，鱼味立刻出来）
function gillMouth(c, I, S) {
  if (S.gill) {
    const gt = S.gill + 0.05 * I.sy * I.sy;
    if (Math.abs(I.t - gt) < 0.009 && Math.abs(I.sy) < 0.75) c.lerp(C(S.gillCol ?? 0x000000), 0.18);
  }
  if (S.mouth) {
    const { len, y, col } = S.mouth;
    if (I.t < len && Math.abs(I.y - y) < 0.006 + I.t * 0.05 && Math.abs(I.sz) > 0.15) c.lerp(C(col), 0.75 * (1 - I.t / len) ** 0.5);
  }
  return c;
}

export function buildFishV2(id, { toon }) {
  const S = SPECS[id];
  const body = makeBody({ ...S.body, col: (I) => gillMouth(S.col(I), I, S) });
  const root = new THREE.Group(), sway = new THREE.Group();
  const statics = [body.g];
  const L = S.body.L, xp = body.X(0.94);
  const topAt = (t) => body.prof(t).u, botAt = (t) => body.prof(t).d;

  // 背鳍 / 臀鳍：鳍基贴着背线 / 腹线
  for (const f of S.dorsal || []) {
    const b0 = [body.X(f.t[0]), topAt(f.t[0]) * 0.86], b1 = [body.X(f.t[1]), topAt(f.t[1]) * 0.86];
    statics.push(finGeo(b0, b1, [0, 1], f.pts, f));
  }
  for (const f of S.anal || []) {
    const b0 = [body.X(f.t[0]), -botAt(f.t[0]) * 0.86], b1 = [body.X(f.t[1]), -botAt(f.t[1]) * 0.86];
    statics.push(finGeo(b0, b1, [0, -1], f.pts, f));
  }
  // 腹鳍：一对，斜向下外
  if (S.pelvic) {
    const f = S.pelvic, t = f.t;
    for (const s of [1, -1]) {
      const g = finGeo([0.02, 0], [-0.02, 0], [0, -1], f.pts, f);
      const p = body.at(t, -0.75, s);
      g.applyMatrix4(new THREE.Matrix4().compose(V(p.x, p.y + 0.01, p.z * 0.7), new THREE.Quaternion().setFromEuler(new THREE.Euler(-s * 0.5, 0, 0)), V(1, 1, 1)));
      statics.push(g);
    }
  }
  // 眼睛
  const E = S.eye;
  for (const s of [1, -1]) statics.push(...eyeGeos(body.at(E.t, E.sy, s), E.r, s, E.ring, E));
  // 配件（须、肉瘤…）
  if (S.extras) statics.push(...S.extras(body));

  const main = new THREE.Mesh(merge(statics), mat(toon));
  sway.add(main);

  // 尾鳍（会摆）：鳍基竖在尾柄
  const tail = new THREE.Group();
  tail.position.set(xp + 0.02, 0, 0);
  const hp = Math.min(topAt(0.94), botAt(0.94));
  const T = S.tail;
  const tg = [];
  for (const dz of T.double ? [-1, 1] : [0]) {
    const hb = hp * 0.9;
    const g = finGeo([0, hb], [0, -hb], [-1, 0], T.pts.map(([y, h]) => [(hb - y) / (2 * hb), h]), T);
    if (dz) g.applyMatrix4(new THREE.Matrix4().makeRotationX(dz * 0.35));
    tg.push(g);
  }
  tail.add(new THREE.Mesh(merge(tg), mat(toon)));
  sway.add(tail);

  // 胸鳍（会扇）
  const fins = [];
  if (S.pec) {
    const f = S.pec;
    for (const s of [1, -1]) {
      const piv = new THREE.Group();
      const p = body.at(f.t, f.sy ?? -0.25, s);
      piv.position.copy(p); piv.position.z += s * 0.012;
      const hb = f.h ?? 0.03;
      const g = finGeo([0, hb], [0, -hb], [-1, 0], f.pts.map(([y, h]) => [(hb - y) / (2 * hb), h]), f);
      const m = new THREE.Mesh(g, mat(toon));
      m.rotation.set(0, s * 0.55, s * (f.tilt ?? -0.25));
      piv.add(m);
      piv.userData.s = s;
      sway.add(piv);
      fins.push(piv);
    }
  }

  // 归一：最长边 0.5，包围盒居中（套一层 fix，swim() 改 sway.position.y 不会丢掉居中偏移）
  const fix = new THREE.Group();
  fix.add(sway);
  root.add(fix);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(sway);
  const size = box.getSize(V()), ctr = box.getCenter(V());
  const k = 0.5 / Math.max(size.x, size.y, size.z);
  fix.scale.setScalar(k);
  fix.position.copy(ctr).multiplyScalar(-k);

  return { id, root, sway, body: main, tail, fins, eyes: [], sparkles: [], glowMats: [], swims: true, size: 0.5, kind: "fish", tailAmp: S.tailAmp ?? 0.4 };
}

/* ================================================================ 6 条样板 */
// 尺寸单位：身体长 L=1（不含尾鳍）。top/bot/wid 9 个采样点，从鼻尖到尾柄。
const SPECS = {
  // 锦鲤：红白（红白锦鲤），身体修长、两根小须、鳍白里透一点橘
  koi: {
    body: { L: 1, top: [0.12, 0.19, 0.225, 0.235, 0.225, 0.19, 0.14, 0.095, 0.075], bot: [0.09, 0.15, 0.18, 0.19, 0.18, 0.15, 0.11, 0.075, 0.062], wid: [0.11, 0.15, 0.16, 0.16, 0.15, 0.125, 0.09, 0.055, 0.038] },
    col: (() => {
      const base = shade3(0xfff8ef, 0xfffcf6, 0xffffff), red = C(0xe9472f), red2 = C(0xf26a3c);
      const blobs = [[0.4, 0.17, 0.11, 0.08], [0.08, 0.2, 0.2, 0.12], [-0.26, 0.12, 0.14, 0.1], [-0.05, -0.02, 0.07, 0.05]];
      return (I) => {
        const c = base(I);
        let f = 0;
        for (const [bx, by, rx, ry] of blobs) f += Math.exp(-(((I.x - bx) / rx) ** 2 + ((I.y - by) / ry) ** 2) * 1.2);
        f += 0.25 * Math.sin(I.x * 31 + I.y * 17); // 色块边缘不那么圆
        const k = sstep(0.62, 0.7, f) * sstep(-0.35, -0.05, I.sy);
        return c.lerp(red.clone().lerp(red2, clamp01(0.5 - I.sy)), k);
      };
    })(),
    gill: 0.27, gillCol: 0xc98d78, mouth: { len: 0.05, y: -0.015, col: 0xd98c7e },
    eye: { t: 0.15, sy: 0.3, r: 0.085, ring: 0xd8a25a, yaw: 0.3 },
    dorsal: [{ t: [0.36, 0.78], pts: [[0.02, 0.13], [0.2, 0.12], [0.6, 0.075], [1.0, 0.05]], base: 0xfff1e8, edge: 0xffd9c8, ray: 0xf0b49a, rays: 12 }],
    anal: [{ t: [0.74, 0.86], pts: [[0.25, 0.08], [0.9, 0.05]], base: 0xfff3ec, edge: 0xffe0d2, ray: 0xf0b49a, rays: 5 }],
    pelvic: { t: 0.5, pts: [[0.1, 0.09], [0.7, 0.06]], base: 0xfff3ec, edge: 0xffe2d6, ray: 0xf0b49a, rays: 4 },
    pec: { t: 0.27, sy: -0.4, h: 0.025, pts: [[0.04, 0.08], [0.0, 0.15], [-0.05, 0.12]], base: 0xfff3ec, edge: 0xffd6c6, ray: 0xf0b49a, rays: 6 },
    tail: { pts: [[0.1, 0.12], [0.2, 0.3], [0.17, 0.36], [0.06, 0.22], [0, 0.18], [-0.06, 0.22], [-0.17, 0.36], [-0.2, 0.3], [-0.1, 0.12]], base: 0xfff1e8, edge: 0xffd2c0, ray: 0xf0a88c, rays: 14 },
    extras: (body) => {
      const p = body.at(0.03, -0.35, 1), q = body.at(0.03, -0.35, -1);
      return [taperTube([[p.x, p.y, p.z], [p.x - 0.02, p.y - 0.035, p.z + 0.02]], 0.007, 0.003, 0xf6c3ae), taperTube([[q.x, q.y, q.z], [q.x - 0.02, q.y - 0.035, q.z - 0.02]], 0.007, 0.003, 0xf6c3ae)];
    },
  },

  // 熔岩鱼：石斑鱼的身形（大头大嘴、背上一排硬棘），黑色玄武岩鳞片里透出橙红的岩浆裂缝
  lavafish: {
    body: { L: 1, top: [0.1, 0.2, 0.25, 0.26, 0.25, 0.21, 0.15, 0.1, 0.085], bot: [0.12, 0.18, 0.2, 0.2, 0.19, 0.16, 0.12, 0.085, 0.075], wid: [0.11, 0.16, 0.17, 0.165, 0.15, 0.125, 0.09, 0.055, 0.04], nose: 0.11 },
    col: (() => {
      const base = shade3(0x2e2a30, 0x433b40, 0x6e4a3e), hot = C(0xff7a1e), core = C(0xffd257);
      return (I) => {
        const c = base(I);
        const w = worley(I.x * 9 + 3, I.y * 9 + 1, Math.abs(I.z) * 9);
        const k = 1 - sstep(0.03, 0.085, w);
        c.lerp(hot, k * 0.95 * sstep(0.95, 0.4, I.sy));
        c.lerp(core, (1 - sstep(0.0, 0.03, w)) * 0.8 * sstep(0.95, 0.4, I.sy));
        return c;
      };
    })(),
    gill: 0.3, gillCol: 0xff7a1e, mouth: { len: 0.13, y: -0.035, col: 0x18141a },
    eye: { t: 0.16, sy: 0.4, r: 0.085, ring: 0xffa53a, yaw: 0.25 },
    dorsal: [
      { t: [0.25, 0.56], pts: [[0.03, 0.1], [0.5, 0.11], [0.97, 0.07]], spikes: { n: 7, amp: 0.05 }, base: 0x3c3438, edge: 0xff6a1e, ray: 0x221d22, rays: 7, fade: 1.8 },
      { t: [0.56, 0.84], pts: [[0.1, 0.12], [0.6, 0.1], [0.98, 0.04]], base: 0x3c3438, edge: 0xff7d2e, ray: 0x221d22, rays: 9, fade: 1.8 },
    ],
    anal: [{ t: [0.66, 0.86], pts: [[0.25, 0.1], [0.85, 0.06]], base: 0x3c3438, edge: 0xff7d2e, ray: 0x221d22, rays: 6, fade: 1.6 }],
    pelvic: { t: 0.38, pts: [[0.2, 0.1], [0.7, 0.07]], base: 0x3c3438, edge: 0xff7d2e, ray: 0x221d22, rays: 4, fade: 1.6 },
    pec: { t: 0.32, sy: -0.3, h: 0.035, pts: [[0.06, 0.1], [0.0, 0.16], [-0.06, 0.1]], base: 0x3c3438, edge: 0xff8a3a, ray: 0x221d22, rays: 7, fade: 1.6 },
    tail: { pts: [[0.12, 0.1], [0.2, 0.24], [0.1, 0.27], [0, 0.27], [-0.1, 0.27], [-0.2, 0.24], [-0.12, 0.1]], base: 0x3c3438, edge: 0xff7a1e, ray: 0x221d22, rays: 12, fade: 1.6 },
  },

  // 云朵鱼：白色狮头金鱼（头顶一团云一样的肉瘤）、双尾长鳍飘飘，肚子一点天蓝
  cloud: {
    body: { L: 1, top: [0.15, 0.25, 0.3, 0.31, 0.29, 0.24, 0.16, 0.09, 0.07], bot: [0.12, 0.24, 0.3, 0.32, 0.3, 0.24, 0.15, 0.08, 0.06], wid: [0.12, 0.2, 0.23, 0.23, 0.21, 0.17, 0.11, 0.06, 0.04], nose: 0.16 },
    col: (() => { const base = shade3(0xdcefff, 0xeaf5ff, 0xb5d9fb, 0.1, 0.5); return (I) => base(I); })(),
    gill: 0.33, gillCol: 0x9fc6ee, mouth: { len: 0.04, y: -0.01, col: 0xffa0b0 },
    eye: { t: 0.17, sy: 0.0, r: 0.115, ring: 0x7fb6ee, yaw: 0.35 },
    dorsal: [{ t: [0.32, 0.8], pts: [[0.05, 0.2], [0.3, 0.26], [0.7, 0.2], [1.0, 0.08]], base: 0xffffff, edge: 0xc4e2ff, ray: 0xd6eaff, rays: 10, wave: 0.03 }],
    anal: [{ t: [0.72, 0.88], pts: [[0.3, 0.16], [0.9, 0.12]], base: 0xffffff, edge: 0xc4e2ff, ray: 0xd6eaff, rays: 5, wave: 0.02 }],
    pelvic: { t: 0.45, pts: [[0.2, 0.15], [0.7, 0.1]], base: 0xffffff, edge: 0xc4e2ff, ray: 0xd6eaff, rays: 4 },
    pec: { t: 0.32, sy: -0.35, h: 0.03, pts: [[0.05, 0.1], [0.0, 0.17], [-0.06, 0.12]], base: 0xffffff, edge: 0xc4e2ff, ray: 0xd6eaff, rays: 5 },
    tail: { double: true, pts: [[0.12, 0.15], [0.3, 0.42], [0.22, 0.58], [0.06, 0.45], [0, 0.38], [-0.08, 0.5], [-0.26, 0.6], [-0.32, 0.42], [-0.12, 0.15]], base: 0xffffff, edge: 0xbcdcff, ray: 0xd6eaff, rays: 16, wave: 0.04, waves: 3, fade: 1.1 },
    tailAmp: 0.3,
    extras: (body) => {
      // 头顶的"云"：一簇大大小小的白球，下沿带一点蓝灰阴影
      const out = [];
      const puffs = [[0.06, 0.6, 0, 0.075], [0.1, 0.85, 0.06, 0.065], [0.1, 0.85, -0.06, 0.065], [0.17, 0.98, 0, 0.08], [0.04, 0.35, 0.09, 0.05], [0.04, 0.35, -0.09, 0.05], [0.24, 0.95, 0.07, 0.06], [0.24, 0.95, -0.07, 0.06], [0.02, 0.55, 0.05, 0.05], [0.02, 0.55, -0.05, 0.05]];
      for (const [t, sy, dz, r] of puffs) {
        const p = body.at(t, sy, 1);
        const g = new THREE.SphereGeometry(r * 1.35, 16, 12);
        g.translate(p.x, p.y + r * 0.7, dz * 1.3);
        const lo = C(0xd4e6fa), hi = C(0xffffff);
        out.push(paint(g, (x, y) => lo.clone().lerp(hi, sstep(p.y - r * 0.8, p.y + r * 0.2, y))));
      }
      return out;
    },
  },

  // 西瓜鱼：鲷鱼身形，背是西瓜皮（深浅绿条纹），中间一圈白瓤，下半身红瓤 + 黑色瓜籽斑
  watermelon: {
    body: { L: 1, top: [0.12, 0.24, 0.3, 0.31, 0.29, 0.24, 0.16, 0.1, 0.075], bot: [0.09, 0.19, 0.24, 0.25, 0.23, 0.18, 0.12, 0.08, 0.065], wid: [0.09, 0.12, 0.13, 0.13, 0.12, 0.1, 0.075, 0.05, 0.035] },
    col: (() => {
      const green = C(0x4ea94a), dark = C(0x24692c), rind = C(0xeaf6cd), red = C(0xff5a6b), pink = C(0xffa0a6), seed = C(0x2a2228);
      const seeds = [[0.12, -0.06], [-0.05, -0.1], [-0.22, -0.04], [0.02, 0.02], [-0.36, -0.05], [0.22, 0.0], [-0.14, 0.03]];
      return (I) => {
        const s = I.sy;
        let c;
        if (s > 0.36) {
          const st = Math.sin(I.x * 38 + Math.sin(I.y * 30) * 0.9);
          c = green.clone().lerp(dark, sstep(0.1, 0.4, st));
          c.lerp(rind, 1 - sstep(0.36, 0.46, s));
        } else c = red.clone().lerp(pink, sstep(-0.1, -0.85, s)).lerp(rind, sstep(0.26, 0.36, s));
        for (const [sx, sy2] of seeds) {
          const dx = (I.x - sx) / 0.016, dy = (I.y - sy2) / 0.026;
          const k = dx * dx + dy * dy - (dy < 0 ? 0 : dy * 0.4);
          if (k < 1 && s < 0.3) c.lerp(seed, 1 - sstep(0.6, 1, k));
        }
        return c;
      };
    })(),
    gill: 0.29, gillCol: 0x9a2a3a, mouth: { len: 0.045, y: -0.02, col: 0xb8323f },
    eye: { t: 0.15, sy: 0.36, r: 0.088, ring: 0x6db35d, yaw: 0.28 },
    dorsal: [{ t: [0.3, 0.8], pts: [[0.04, 0.12], [0.35, 0.13], [0.75, 0.09], [1.0, 0.04]], spikes: { n: 10, amp: 0.03 }, base: 0x3f9440, edge: 0x9ed98a, ray: 0x24692c, rays: 10 }],
    anal: [{ t: [0.66, 0.86], pts: [[0.25, 0.09], [0.9, 0.05]], base: 0xff6b78, edge: 0xffc2c4, ray: 0xd9404f, rays: 6 }],
    pelvic: { t: 0.42, pts: [[0.2, 0.1], [0.7, 0.06]], base: 0xff6b78, edge: 0xffc2c4, ray: 0xd9404f, rays: 4 },
    pec: { t: 0.3, sy: -0.25, h: 0.028, pts: [[0.05, 0.09], [0.0, 0.15], [-0.05, 0.11]], base: 0xff7d88, edge: 0xffcdd0, ray: 0xd9404f, rays: 6 },
    tail: { pts: [[0.1, 0.1], [0.22, 0.27], [0.18, 0.32], [0.05, 0.2], [0, 0.17], [-0.05, 0.2], [-0.18, 0.32], [-0.22, 0.27], [-0.1, 0.1]], base: 0x4ea94a, edge: 0xb5e3a0, ray: 0x24692c, rays: 12 },
  },

  // 冰块鱼：箱鲀（真的是方形的鱼），淡冰蓝、棱角发白像结霜，身上一格一格的冰晶斑
  icecube: {
    body: { L: 1, top: [0.2, 0.28, 0.3, 0.3, 0.3, 0.29, 0.24, 0.1, 0.07], bot: [0.18, 0.26, 0.28, 0.28, 0.28, 0.27, 0.22, 0.09, 0.065], wid: [0.18, 0.27, 0.29, 0.29, 0.29, 0.28, 0.22, 0.08, 0.05], p: 5, nose: 0.12 },
    col: (() => {
      const base = shade3(0xc6ecff, 0xd8f3ff, 0xa6d6f6, 0.2, 0.6), white = C(0xffffff), deep = C(0x8fc8ee);
      return (I) => {
        const c = base(I);
        const edge = Math.min(Math.abs(I.sy), Math.abs(I.sz));
        c.lerp(white, sstep(0.55, 0.8, edge) * 0.8); // 棱角结霜
        // 六边形格子
        const u = I.x * 13, v = (I.y + (I.z > 0 ? 0 : 0.5)) * 13;
        const row = Math.floor(v / 0.866), off = row % 2 ? 0.5 : 0;
        const fx = fract(u + off) - 0.5, fy = fract(v / 0.866) - 0.5;
        const d = Math.hypot(fx, fy * 0.866);
        if (I.t > 0.18 && I.t < 0.9) c.lerp(d < 0.22 ? white : deep, d < 0.22 ? 0.55 : (sstep(0.42, 0.5, d) * 0.35));
        return c;
      };
    })(),
    mouth: { len: 0.035, y: -0.04, col: 0x5e9cc7 },
    eye: { t: 0.2, sy: 0.4, r: 0.095, ring: 0x5aa8e0, yaw: 0.15 },
    dorsal: [{ t: [0.72, 0.86], pts: [[0.2, 0.08], [0.8, 0.06]], base: 0xd8f3ff, edge: 0xffffff, ray: 0x9fd2f2, rays: 5 }],
    anal: [{ t: [0.72, 0.86], pts: [[0.2, 0.08], [0.8, 0.06]], base: 0xd8f3ff, edge: 0xffffff, ray: 0x9fd2f2, rays: 5 }],
    pec: { t: 0.38, sy: -0.1, h: 0.028, pts: [[0.05, 0.07], [0.0, 0.11], [-0.05, 0.08]], base: 0xd8f3ff, edge: 0xffffff, ray: 0x9fd2f2, rays: 5 },
    tail: { pts: [[0.09, 0.08], [0.15, 0.18], [0.06, 0.21], [-0.06, 0.21], [-0.15, 0.18], [-0.09, 0.08]], base: 0xc6ecff, edge: 0xffffff, ray: 0x9fd2f2, rays: 10 },
  },

  // 甜甜圈鱼：七彩神仙鱼（圆盘一样的真鱼），上半身是粉色糖霜 + 彩色糖针，下半身是烤得金黄的面团，红眼睛
  donut: {
    body: { L: 1, top: [0.15, 0.33, 0.41, 0.43, 0.42, 0.37, 0.26, 0.13, 0.075], bot: [0.13, 0.3, 0.38, 0.4, 0.39, 0.34, 0.24, 0.12, 0.065], wid: [0.08, 0.11, 0.115, 0.11, 0.1, 0.09, 0.07, 0.045, 0.03], nose: 0.12 },
    col: (() => {
      const dough = C(0xe8ad62), light = C(0xf7d9a2), icing = C(0xff8fbd), icing2 = C(0xffb3d3);
      const spr = [0xfff07a, 0xffffff, 0x8fe3c8, 0x8cc6ff, 0xffffff].map(C);
      const pts = [];
      for (let i = 0; i < 26; i++) pts.push([hash3(i, 1, 2) * 0.8 - 0.45, 0.08 + hash3(i, 3, 4) * 0.3, hash3(i, 5, 6) * Math.PI, spr[i % spr.length]]);
      return (I) => {
        const edge = 0.06 + 0.07 * Math.sin(I.x * 26) + 0.03 * Math.sin(I.x * 61);
        let c = dough.clone().lerp(light, sstep(-0.2, -0.9, I.sy));
        const k = sstep(edge - 0.02, edge + 0.02, I.sy);
        c.lerp(icing.clone().lerp(icing2, sstep(0.3, 0.9, I.sy)), k);
        if (k > 0.5) for (const [sx, sy, a, col] of pts) {
          const dx = I.x - sx, dy = I.y - sy;
          const u = dx * Math.cos(a) + dy * Math.sin(a), v = -dx * Math.sin(a) + dy * Math.cos(a);
          if ((u / 0.022) ** 2 + (v / 0.0065) ** 2 < 1) c = col.clone();
        }
        return c;
      };
    })(),
    gill: 0.27, gillCol: 0xb0705a, mouth: { len: 0.04, y: -0.02, col: 0xa8604c },
    eye: { t: 0.14, sy: 0.25, r: 0.09, ring: 0xe5473f, yaw: 0.3 },
    dorsal: [{ t: [0.28, 0.9], pts: [[0.0, 0.07], [0.3, 0.1], [0.75, 0.12], [1.02, 0.07]], base: 0xff9cc4, edge: 0xffd0e4, ray: 0xf27aac, rays: 16 }],
    anal: [{ t: [0.3, 0.9], pts: [[0.0, 0.06], [0.3, 0.09], [0.75, 0.11], [1.02, 0.06]], base: 0xe8ad62, edge: 0xfbe3b8, ray: 0xc98b45, rays: 16 }],
    pec: { t: 0.3, sy: -0.15, h: 0.025, pts: [[0.05, 0.08], [0.0, 0.12], [-0.05, 0.08]], base: 0xf6cf96, edge: 0xfff0d8, ray: 0xd9a060, rays: 5 },
    tail: { pts: [[0.1, 0.08], [0.17, 0.2], [0.07, 0.23], [-0.07, 0.23], [-0.17, 0.2], [-0.1, 0.08]], base: 0xe8ad62, edge: 0xfbe3b8, ray: 0xc98b45, rays: 10 },
  },
};
export const V2_IDS = Object.keys(SPECS);
