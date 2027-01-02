// 樱花岛 2.0（v21）：手工设计的日式小岛 —— 后山上的神社 + 千本鸟居、左边的茶屋 + 枯山水、中间的锦鲤池 + 小溪 + 太鼓桥、
// 右边的竹林 + 竹篱笆、码头边的小卖部（屋台）、赏花大樱树 + 红毯 + 野点伞。全部程序生成，没有外部素材。
//
// 省绘制次数的办法（和 events3d 的远岛一样）：不动的东西都"烤"成顶点色、按（描边粗细 × 能不能点）合并成十几个大网格；
// 会动的（花瓣、锦鲤、竹子、萤火虫、灯晕）用 InstancedMesh / Points。整座岛 ~60 次绘制。
// 夜里亮的部分（灯笼纸、障子、石灯笼的火袋）在顶点上带一个 glow 属性，共用一个材质，setNight 只改一个 uniform。
//
//   buildSakuraIsle({ toon, outlined, glowSprite, textSprite, SEA_Y }) → {
//     root, heightAt, waterAt, deckAt, blockers, spots, nativeRot, update(t, dt, focus?), setNight, setKoi, feedKoi, setPicnic,
//     setEmaCount, setOmikujiTied, burstPetals, canopy, pier, bridge, stats() }
//   buildJapanDecor(id, { toon, outlined }) → { root }：主岛上能买来摆的日式小装饰（石灯笼、小鸟居、竹篱笆、灯笼串、小锦鲤池）
import * as THREE from "three";
import { cullStrips, staticShadow } from "./static3d.js?v=82";
import { mergeGeometries, mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { createFoliage } from "./foliage3d.js?v=82";

const REDUCED = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ================================================================ 小工具 */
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
  const keep = color === "keep" && g.attributes.color; // 几何体自己已经带了顶点色（瓦垄等）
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

// 顶点色卡通材质 + 夜里发光：发光量 = 顶点色 × uGlow × glow 属性（灯笼纸是红的就发红光，障子是米白的就发暖白光）
function glowToon(toon, uGlow, extra = {}) {
  const m = toon(0xffffff, { vertexColors: true, ...extra });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uGlow = uGlow;
    sh.vertexShader = "attribute float glow;\nvarying float vGlow;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvGlow = glow;");
    sh.fragmentShader = "uniform float uGlow;\nvarying float vGlow;\n" + sh.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;", "vec3 totalEmissiveRadiance = emissive + vColor.rgb * uGlow * vGlow;");
  };
  m.customProgramCacheKey = () => "sk-glow";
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
function setInstCount(im, n) { im.count = n; if (im.userData.outline) im.userData.outline.count = n; }

// 圆润的石头：球体按噪声鼓包、压扁（和主岛 softRock 一个风格）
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

// 歇山顶（入母屋）的下半截：四坡出檐，坡面上陡下缓（"反り"），四个角往上翘；带一点檐口厚度
// cols = [瓦垄 A, 瓦垄 B, 檐口, 底面]：给了就按面上色（一垄一垄色块分明），返回的几何体自带顶点色（part 用 "keep"）
function hipRoof(A, B, H, { curl = 0.1, sori = 1.6, th = 0.06, n = 6, R = 5, cols = null } = {}) {
  const pos = [], idx = [], kind = [];
  const C = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  const vtx = (x, y, z) => { pos.push(x, y, z); return pos.length / 3 - 1; };
  const hAt = (sx, sz, k) => H * Math.pow(1 - k, sori) + curl * Math.pow(Math.min(Math.abs(sx), Math.abs(sz)), 3) * k * k;
  for (let s = 0; s < 4; s++) {
    const [ax, az] = C[s], [bx, bz] = C[(s + 1) % 4];
    const grid = [];
    for (let j = 0; j <= R; j++) {
      const k = 1 - j / R, row = [];
      for (let u = 0; u <= n; u++) { const sx = ax + ((bx - ax) * u) / n, sz = az + ((bz - az) * u) / n; row.push(vtx(sx * k * A, hAt(sx, sz, k), sz * k * B)); }
      grid.push(row);
    }
    for (let j = 0; j < R; j++) for (let u = 0; u < n; u++) {
      const a = grid[j][u], b = grid[j][u + 1], c = grid[j + 1][u], d = grid[j + 1][u + 1];
      idx.push(a, c, d, a, d, b); kind.push(u % 2, u % 2);
    }
    const top = [], bot = [], bot2 = [];
    for (let u = 0; u <= n; u++) {
      const sx = ax + ((bx - ax) * u) / n, sz = az + ((bz - az) * u) / n, y = hAt(sx, sz, 1);
      top.push(vtx(sx * A, y, sz * B)); bot.push(vtx(sx * A, y - th, sz * B)); bot2.push(vtx(sx * A, y - th, sz * B));
    }
    for (let u = 0; u < n; u++) { idx.push(top[u], bot[u + 1], bot[u], top[u], top[u + 1], bot[u + 1]); kind.push(2, 2); }
    const ctr = vtx(0, -th * 0.4, 0);
    for (let u = 0; u < n; u++) { idx.push(ctr, bot2[u], bot2[u + 1]); kind.push(3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (!cols) return g;
  const ng = g.toNonIndexed(), col = new Float32Array(ng.attributes.position.count * 3);
  kind.forEach((k, f) => { _c.setHex(cols[k]); for (let v = 0; v < 3; v++) col.set([_c.r, _c.g, _c.b], (f * 3 + v) * 3); });
  ng.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return ng;
}
// 歇山顶的上半截：两坡顶（沿 x 方向的屋脊），截面上陡下缓；山墙那头是平的
function gableRoof(B, H, L, { sori = 1.45, th = 0.06, n = 10, steps = 6 } = {}) {
  const top = [];
  for (let i = 0; i <= n; i++) { const z = -B + (2 * B * i) / n; top.push([z, H * Math.pow(1 - Math.abs(z) / B, sori)]); }
  const sh = new THREE.Shape();
  sh.moveTo(top[0][0], top[0][1]);
  for (let i = 1; i <= n; i++) sh.lineTo(top[i][0], top[i][1]);
  for (let i = n; i >= 0; i--) sh.lineTo(top[i][0], top[i][1] - th);
  const g = new THREE.ExtrudeGeometry(sh, { depth: L, bevelEnabled: false, steps });
  g.translate(0, 0, -L / 2);
  g.rotateY(Math.PI / 2);
  return g;
}
// 两坡顶按"一垄一垄"上色：沿屋脊方向每段换一个颜色；山墙截面用檐口色，底面用深色
const stripeCol = (L, steps, [c1, c2, ce, cu]) => ({ face: (x, y, z, nx, ny) => (Math.abs(nx) > 0.8 ? ce : ny < -0.3 ? cu : Math.floor((x + L / 2) / (L / steps) + 1e-4) % 2 ? c1 : c2) });
// 山花（三角墙）：贴着两坡顶的截面，往里缩一点
function gablePanel(B, H, { sori = 1.45, th = 0.06, n = 10 } = {}) {
  const sh = new THREE.Shape();
  sh.moveTo(-B * 0.86, 0);
  for (let i = 1; i < n; i++) { const z = -B * 0.86 + (1.72 * B * i) / n; sh.lineTo(z, Math.max(0, H * Math.pow(1 - Math.abs(z) / B, sori) - th - 0.012)); }
  sh.lineTo(B * 0.86, 0);
  return new THREE.ShapeGeometry(sh);
}
// 整个歇山顶：下面四坡 + 上面两坡（坐在四坡的坡面上）+ 两头的山花；返回屋脊高度
function irimoyaParts(P, list, o) {
  const sori = o.sori ?? 1.6, steps = o.steps ?? 8;
  P(list, hipRoof(o.A, o.B, o.H, { curl: o.curl ?? 0.1, sori, th: o.th ?? 0.07, n: o.n ?? 8, cols: o.cols }), "keep", [0, o.y, 0]);
  const gy = o.H * Math.pow(1 - o.B2 / o.B, sori) - 0.012;
  P(list, gableRoof(o.B2, o.H2, o.L2, { th: o.th ?? 0.07, steps }), stripeCol(o.L2, steps, o.cols), [0, o.y + gy, 0]);
  for (const sx of [-1, 1]) P(list, gablePanel(o.B2, o.H2, { th: o.th ?? 0.07 }), o.panel, [sx * (o.L2 / 2 - 0.035), o.y + gy, 0], (sx * Math.PI) / 2);
  return o.y + gy + o.H2;
}
// 鸟居的笠木：两头往上翘的黑横梁
function kasagiGeo(L, lift = 0.075) {
  const g = new THREE.BoxGeometry(L, 0.085, 0.13, 10, 1, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) / (L / 2); p.setY(i, p.getY(i) + lift * Math.pow(Math.abs(u), 3)); }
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
// 闭合折线的带符号距离（里面为负）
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
const HILL_H = 1.66; // 后山顶（神社那块平地）的高度
// 海岸线：前面是缓缓的沙滩（码头在 x≈0.55），左前方小溪入海处有个小湾
const COAST = [
  [0.55, 5.15], [1.58, 5.26], [2.06, 5.48], [2.56, 5.12], [3.31, 4.61], [4.04, 4.54],
  [4.94, 4.84], [5.22, 4.25], [5.02, 3.77], [5.62, 2.78], [6.13, 2.21], [5.97, 1.26],
  [5.68, 0.62], [6.22, -0.68], [6.34, -1.8], [5.74, -2.65], [5.22, -4.33],
  [4.08, -5.46], [2.98, -5.67], [1.94, -6.44], [0.2, -6.55], [-1.93, -6.54],
  [-3.82, -5.64], [-4.55, -4.32], [-5.56, -3.89], [-6.01, -2.5], [-5.86, -0.9],
  [-6.25, 0.04], [-5.91, 1.36], [-5.94, 2.14], [-6.03, 3.19], [-5.83, 4.14],
  [-5.15, 4.64], [-4.47, 4.43], [-3.82, 4.73], [-3.12, 4.62], [-2.27, 5.06], [-1.44, 5.16], [-0.77, 4.97],
];
// 千本鸟居：从池子后面的鸟居口出发，斜着沿山坡前面的一道山脊爬上山顶（从镜头看是一排斜着的红门）
const TORII_PATH = [
  [0.09, -0.54],
  [0.63, -0.9],
  [1.11, -1.42],
  [1.12, -1.92],
  [0.76, -2.51],
  [-0.1, -3.21],
];
// Front edges of the three shelves, ordered from stream to shrine.
const shelf = (i, x) =>
  [-0.94, -1.93, -2.94][i] -
  (0.89 - i * 0.39) * smooth(-1.45, -2.7, x) -
  0.12 * Math.max(0, Math.abs(x) - 1.8) ** 2 +
  0.11 * Math.cos(2 * x + i) +
  0.1 * Math.sin(x * 1.45);
const cove = (x, z) => smooth(3.25, 4.1, z) * smooth(1.48, 0.49, Math.abs(x - 3.53));
const beach = (x, z) => Math.max(cove(x, z), smooth(3.4, 4.45, z) * smooth(1.75, 1.08, Math.abs(x - 0.58)));
const cape = (x, z) => smooth(-3.66, -5.13, x) * smooth(1.65, 3.85, z);
// 锦鲤池（葫芦形）+ 从池子流进左前方海里的小溪
const FALL_X = [-1.14, -1.37, -1.08];
const POND = { x: -1.05, z: 0.25 };
const pondR = (a) => 0.88 + 0.18 * Math.cos(2 * a) + 0.07 * Math.sin(3 * a + 1.2) + 0.04 * Math.cos(5 * a);
const pondSD = (x, z) => { const dx = x - POND.x, dz = z - POND.z; return Math.hypot(dx, dz) - pondR(Math.atan2(dz, dx)); };
const STREAM = [[-1.75, 0.85], [-2.1, 1.55], [-2.15, 2.3], [-2.4, 3.1], [-2.8, 3.85], [-3.1, 4.6], [-3.35, 5.4]];
// 土路（只是地面颜色）
const PATHS = [
  [[0.55, 4.7], [0.5, 3.5], [0.44, 2.4], [0.72, 1.4], [0.69, 0.56], [0.09, -0.54]], // 码头 → 岛中间
  [[0.52, 2.55], [-0.3, 2.55], [-1.15, 2.4]], // → 太鼓桥东头
  [[0.5, 3.4], [1.6, 3.55], [2.7, 3.55], [3.35, 3.75]], // → 小卖部
  [[0.66, 1.6], [1.3, 2.15]], // → 野餐垫
  [[-3.13, 2.2], [-3.18, 1.3], [-2.93, 0.38]], // 太鼓桥西头 → 茶屋
  [[0.55, -0.45], [1.5, -1.0], [2.6, -1.45], [3.4, -1.9], [4.2, -2.65]], // → 竹林小径
];
const TEA = { x: -3.93, z: -1.43, rot: 0.2 }; // 茶屋（门朝 +z 稍微偏向岛中间）
const ZEN = { x: -4.25, z: 1.2, rot: 0.2, w: 1.5, d: 1.1 }; // 枯山水
const SHRINE = { x: -0.1, z: -5.05 };
// sk3_tree — local +Z faces the beach. A scaffold supports individual sprays,
// each with a shared lighting normal field across the cutout bouquets.
function cherryTree(big, seed) {
  const random = mulberry(935 + seed),
    tau = 2 * Math.PI;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const radial = (angle, y, radius) => V(radius * Math.cos(angle), y, radius * Math.sin(angle));
  const bark = [],
    bn = [],
    bc = [],
    bi = [];
  const pos = [],
    normals = [],
    colors = [],
    uv = [],
    indices = [];
  // Sweep [x, y, z, radius] rings along each branch, transporting the radial
  // axis to keep the bark ridges continuous around bends.
  function limb(points, sides) {
    const axis = points.map(([x, y, z]) => V(x, y, z));
    let u = V(0, 0, 1);
    axis.forEach((p, i) => {
      const tangent = axis[Math.min(axis.length - 1, i + 1)]
        .clone()
        .sub(axis[Math.max(0, i - 1)])
        .normalize();
      if (Math.abs(u.dot(tangent)) > 0.985) u = V(1, 0, 0);
      const v = tangent.clone().cross(u).normalize();
      u = v.clone().cross(tangent).normalize();
      const base = bark.length / 3;
      for (let j = 0; j < sides; j++) {
        const a = (tau * j) / sides + i * 0.087 + 0.076 * Math.sin(i * 1.7);
        const n = u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v, Math.sin(a));
        const ridge = 0.09 * Math.cos(a * 5) + 0.05 * Math.sin(a * 3 + i * 0.5);
        bark.push(
          ...p
            .clone()
            .addScaledVector(n, points[i][3] * (1 + ridge))
            .toArray()
        );
        bn.push(...n.toArray());
        const c = new THREE.Color(0x92553e).lerp(new THREE.Color(0x5c323b), 0.28 + 0.18 * Math.sin(a * 4));
        bc.push(...c.multiplyScalar((1 + ridge * 2.45) * (0.68 + 0.32 * smooth(-0.04, 0.52, p.y))).toArray());
        if (i) {
          const k = base + j,
            l = base + ((j + 1) % sides);
          bi.push(k - sides, l - sides, k, k, l - sides, l);
        }
      }
    });
  }
  limb(
    [
      [0, -0.19, 0, 0.46],
      [0, 0.04, 0, 0.39],
      [0.04, 0.32, 0, 0.3],
      [0.21, 0.73, 0.05, 0.25],
      [0.22, 1, 0.09, 0.24],
      [0.1, 1.25, 0.08, 0.215],
      [-0.21, 1.56, 0.04, 0.19],
      [-0.32, 1.85, 0, 0.174],
      [-0.29, 2.06, -0.04, 0.166],
      [0.04, 2.51, -0.16, 0.126],
      [0.12, 2.84, -0.15, 0.11],
      [-0.14, 3.25, -0.06, 0.092],
      [-0.33, 3.62, -0.14, 0.063],
      [-0.22, 4.19, -0.21, 0.028]
    ],
    big ? 16 : 9
  );
  for (let i = 0; i < 8; i++) {
    const a = (tau * i) / 8,
      r = 0.56 + 0.28 * random();
    const root = (d, h, w, bend) => [...radial(a + bend, h, d * r).toArray(), w];
    limb(
      [[0.12, 0.59, 0.03, 0.164], root(0.33, 0.25, 0.155, 0.16), root(0.64, 0.066, 0.119, 0), root(0.9, 0.016, 0.06, -0.15), root(1.1, -0.075, 0.018, 0.05)],
      big ? 9 : 5
    );
  }
  function bouquet(center, width, outward, shade, tile) {
    const facing = outward
      .clone()
      .add(radial(random() * tau, random() * 1.6 - 0.8, tile === 3 ? 0.36 : 0.85))
      .normalize();
    const right = facing
      .clone()
      .cross(V(0, 1, 0))
      .normalize()
      .applyAxisAngle(facing, random() * tau);
    const up = facing.clone().cross(right);
    const base = pos.length / 3;
    for (const [x, y] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1]
    ]) {
      const delta = right.clone().multiplyScalar(x).addScaledVector(up, y);
      pos.push(
        ...center
          .clone()
          .addScaledVector(delta, width * 0.5)
          .toArray()
      );
      const n = outward.clone().addScaledVector(delta, 0.48);
      n.y = n.y * 0.23 + 0.99;
      normals.push(...n.normalize().toArray());
      const light = clamp01(shade + delta.y * 0.18);
      const c = new THREE.Color(0xe66090).lerp(new THREE.Color(0xffadc4), Math.min(1, light * 2));
      c.lerp(new THREE.Color(0xfff9ef), Math.max(0, light * 2 - 1));
      colors.push(...c.toArray());
      uv.push(((tile % 2) + (x + 1) * 0.5) * 0.5, 1 - (Math.floor(tile / 2) + (1 - y) * 0.5) * 0.5);
    }
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  // The first three atlas tiles fill the tuft. The last is an open spray.
  const sprinkle = mulberry(seed + 474);
  function tuft(p, r, tint, count) {
    for (let j = 0; j < count; j++) {
      const h = ((j + 0.5) * 2) / count - 1,
        dir = radial(j * 2.4, h, Math.sqrt(1 - h * h));
      const offset = dir.clone().multiplyScalar(r * (0.4 + random() * 0.42));
      offset.y *= 0.42;
      bouquet(p.clone().add(offset), r * (1.62 + random() * 0.59), dir, tint + 0.48 * h + 0.16 * (random() - 0.5), Math.floor(random() * 3));
    }
    if (big)
      for (let j = 0; j < 11; j++) {
        const h = sprinkle() * 1.6 - 0.6;
        const dir = radial(j * 2.4, h, Math.sqrt(1 - h * h));
        const offset = dir.clone().multiplyScalar(r * (1.12 + sprinkle() * 0.34));
        offset.y *= 0.64;
        const p0 = p.clone().add(offset);
        const w = 0.118 + sprinkle() * 0.081;
        bouquet(p0, w, dir, tint + 0.24 * h + 0.14, 3);
      }
  }
  // The last segment supports a fan of smaller twigs. Each tip carries
  // a flattened tuft. Only outer twigs bear hanging sprays.
  function pad(path, size, tint, trails = 0) {
    limb(path, big ? 8 : 5);
    const center = V(...path.at(-1)),
      fork = V(...path.at(-2));
    const phase = random() * tau;
    const count = big ? 10 : 6;
    for (let i = 0; i < count; i++) {
      const a = i * 2.4 + phase,
        d = Math.sqrt(i / count);
      const p = center.clone().add(radial(a, size * (0.12 - 0.12 * d + random() * 0.135), size * d * 0.82));
      const middle = fork
        .clone()
        .lerp(p, 0.55)
        .add(V(0.06, -0.084, 0.04));
      limb(
        [
          [...fork.toArray(), 0.041],
          [...middle.toArray(), 0.027],
          [...p.toArray(), 0.009]
        ],
        big ? 5 : 3
      );
      tuft(p, size * (0.27 + random() * 0.115), tint + 0.17 * (1 - d) + random() * 0.22 - 0.11, big ? 21 : 14);
      if (big && i >= count - trails) {
        const tip = p.clone().add(radial(a, -0.31 - 0.39 * random(), size * 0.33));
        const joint = p
          .clone()
          .lerp(tip, 0.44)
          .add(radial(a, 0, 0.067));
        limb(
          [
            [...p.toArray(), 0.014],
            [...joint.toArray(), 0.01],
            [...tip.toArray(), 0.003]
          ],
          4
        );
        for (let j = 0; j < 9; j++) {
          const t = j / 8;
          bouquet(joint.clone().lerp(tip, t), 0.295 - 0.14 * t, radial(a + 2.4 * j, 0, 1), tint - 0.12 + random() * 0.28, 3);
        }
      }
    }
  }
  pad([[-0.22, 3.54, -0.12, 0.09], [-0.22, 3.83, -0.19, 0.062], [-0.14, 4.12, -0.22, 0.03]], 1.04, 0.69);
  pad([[-0.26, 3.54, -0.14, 0.065], [-0.68, 3.61, -0.06, 0.047], [-0.92, 3.88, 0.04, 0.02]], 0.57, 0.38);
  pad([[0.1, 2.79, -0.15, 0.117], [0.49, 3.05, -0.29, 0.09], [0.95, 3.19, -0.32, 0.069], [1.28, 3.51, -0.38, 0.026]], 0.84, 0.54, 2);
  pad([[-0.12, 3.16, -0.07, 0.08], [-0.16, 3.28, 0.44, 0.06], [0.04, 3.52, 0.78, 0.03]], 0.57, 0.45, 2);
  pad([[-0.28, 2.04, -0.03, 0.127], [-0.69, 2.35, -0.14, 0.093], [-1.02, 2.43, -0.15, 0.075], [-1.12, 2.96, -0.17, 0.03]], 0.63, 0.68, 2);
  pad([[-0.99, 2.42, -0.15, 0.067], [-1.27, 2.51, 0.26, 0.05], [-1.32, 2.71, 0.43, 0.02]], 0.47, 0.32, 2);
  pad([[0.09, 1.22, 0.06, 0.166], [0.62, 1.78, 0.18, 0.13], [1.09, 1.91, 0.21, 0.098], [1.41, 2.17, 0.34, 0.068], [1.56, 2.36, 0.29, 0.028]], 0.64, 0.44, 3);
  pad([[1.05, 1.9, 0.21, 0.08], [1.17, 2.27, -0.32, 0.063], [1.27, 2.44, -0.64, 0.02]], 0.54, 0.32);
  pad([[0.58, 1.73, 0.18, 0.093], [0.61, 2.26, 0.67, 0.066], [0.47, 2.46, 0.89, 0.045], [0.92, 2.84, 1.13, 0.02]], 0.55, 0.65, 3);
  pad([[-0.29, 1.91, 0, 0.092], [-0.54, 2.25, 0.49, 0.074], [-0.84, 2.38, 0.86, 0.044], [-0.61, 2.58, 1.19, 0.02]], 0.59, 0.46, 2);
  pad([[-0.3, 2, -0.05, 0.11], [-0.32, 2.16, -0.71, 0.081], [-0.57, 2.49, -1.29, 0.026]], 0.73, 0.47);
  pad([[0.01, 2.51, -0.16, 0.088], [0.32, 2.72, -0.87, 0.057], [0.52, 3.1, -1.24, 0.021]], 0.74, 0.54);

  if (big) {
    // Raise the rear layer above the distant hillside trees in the beach view.
    pad([[-0.32, 3.57, -0.13, 0.073], [-0.58, 3.93, -0.45, 0.053], [-0.64, 4.34, -0.68, 0.02]], 0.57, 0.59, 1);
    pad([[0.58, 3.1, -0.28, 0.058], [0.86, 3.31, 0.18, 0.038], [0.91, 3.5, 0.44, 0.014]], 0.38, 0.35, 2);
  }

  function mesh(vertices, normals, colors, indices) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.setIndex(indices);
    if (!big) g.scale(0.5, 0.54, 0.5);
    return g;
  }
  const crown = mesh(pos, normals, colors, indices);
  crown.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  crown.setAttribute("glow", new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3), 1));
  return { trunk: mesh(bark, bn, bc, bi), crown };
}

const BIG_TREE = { x: 2.55, z: 0.3 };
const MAT = { x: 2.0, z: 2.25, rot: -0.12, w: 1.3, d: 0.95 }; // 野餐红毯（一半露在大树冠外面，镜头看得见）
const SHOP = { x: 3.75, z: 2.85, rot: -0.35 }; // 小卖部（柜台朝码头那边；招财猫站在柜台后面看店）
const PIER = { x: 0.55, half: 0.36, z1: 7.5 };
const BRIDGE_AT = { x: -2.15, z: 2.3, half: 0.95, halfW: 0.58, arch: 0.42, y0: 0.03 };

/* ================================================================ 地形 */
function makeTerrain(SY) {
  const coastPoly = polyFrom(COAST, true, 240);
  const coastSD = makeSDF(coastPoly);
  const tor = makeLine(polyFrom(TORII_PATH, false, 60), 2.2);
  const TL = tor.L;
  const stream = makeLine(polyFrom(STREAM, false, 70), 1.0);
  const pathLines = PATHS.map((p) => makeLine(polyFrom(p, false, 30), 0.6));
  const ramp = (s) => HILL_H * clamp01((s - 0.14) / (TL - 0.33));
  function landH(x, z) {
    const d = -coastSD(x, z);
    if (d < 0) return SY - Math.min(1.4, -0.6 * d);
    const low = cape(x, z);
    const base = smooth(0, 0.32 + 0.78 * beach(x, z) + 0.51 * low, d);
    let h = 0;
    for (let i = 0; i < 3; i++) {
      const side = Math.abs(x) - (5.6 - i * 1.06);
      h += (HILL_H / 3) * smooth(0.16, -0.16, Math.max(side, z - shelf(i, x)));
    }
    const { s, d: dist } = tor(x, z);
    if (dist < 0.89) h = lerp(ramp(s), h, smooth(0.51, 0.89, dist));
    // Windward ridge, sheltered western spur and the long fall to the two beaches.
    const ridge = smooth(4.85, 5.87, x) * smooth(3.7, 0.6, z) + smooth(-4.9, -6.4, z) * smooth(1.95, 3.3, Math.abs(x));
    h += ridge * (0.56 + 0.21 * fbm(x * 1.4, z)) - 0.41 * low;
    h += 0.09 * smooth(0.84, 0.15, Math.hypot(x - 2.09, z - 4.53));
    // Keep the pond, bridge landings and building pads level as the approach falls away.
    h += 0.1 * smooth(0.05, 0.64, x) * smooth(2.45, 1.24, x) * smooth(-0.82, -0.03, z) * smooth(2.51, 0.17, z) * smooth(0.5, 0.93, dist);
    const downhill = smooth(1.95, 4.95, z);
    const meadow = smooth(0.38, 1.58, Math.abs(x - 0.53)) * smooth(2.4, 1.7, Math.abs(x - 0.53));
    h -= downhill * (0.14 + 0.1 * meadow) * (1 - smooth(1.7, 2.65, x)) * smooth(-3.35, -2.5, x);
    h -= 0.21 * smooth(3.56, 4.67, z) * cove(x, z);
    return lerp(SY, h, base);
  }
  function carve(x, z, h) {
    const dP = pondSD(x, z);
    if (dP < 0.2) h = Math.min(h, -0.42 + (h + 0.42) * smooth(-0.32, 0.14, dP));
    const dS = stream(x, z).d;
    if (dS < 0.5) h -= 0.3 * (1 - smooth(0.14, 0.42, dS));
    return h;
  }
  const heightAt = (x, z) => carve(x, z, landH(x, z));
  const waterAt = (x, z) => (z > -3.34 && z < -0.26 && FALL_X.some((cx, i) => Math.abs(x - cx) < 0.35 && Math.abs(z - shelf(i, cx) - 0.22) < 0.59)) || pondSD(x, z) < 0.16 || (stream(x, z).d < 0.36 && landH(x, z) > SY - 0.05);
  return { coastSD, coastPoly, tor, TL, ramp, stream, pathLines, landH, heightAt, waterAt };
}

/* ================================================================ 颜色 */
const COL = {
  grass: [0x9fd57c, 0x93cd71, 0xa9db86, 0x8ac56a], grassEdge: 0x6fae5a, moss: 0x7dbb62, gravel: 0xe8d9b8, gravelW: 0xf0ebe0, corridor: 0xd8cfbf,
  sand: 0xf5e2b0, wet: 0xdcc597, rock: [0xc9bba5, 0xb8a993, 0xd3c6b1, 0xa99a86], pondBed: 0x3e7d7a, streamBed: 0x5f9c92, petal: 0xf6c4d4,
  red: 0xef5a43, redD: 0xd84a38, black: 0x37302f, white: 0xfbf6ec, paper: 0xfff4dc, woodD: 0x5d4334, wood: 0xa8774f, woodL: 0xd5ad7a,
  hinoki: 0xe2c08a, stone: 0xcfc8bd, stoneD: 0xb6ada2, cypress: 0x6a4a3e, cypressL: 0x93705a, tile: 0x5d677c, tileD: 0x4c5568, tileL: 0x6a748a,
  indigo: 0x3e5d91, straw: 0xe6d08f, gold: 0xf2c14e, felt: 0xd9434c, plaster: 0xeadcc0, leaf: 0x5f9e55, leafL: 0x76b866,
};
const PINKS = [[0xffcfe0, 0xffb0ca, 0xec92b2], [0xffc6da, 0xffa6c2, 0xe98aaa], [0xffd8e6, 0xffbad0, 0xf09cb9], [0xffe2ec, 0xffc4d6, 0xf2a6c0]];
const canopyCol = (pal) => (x, y, z, ny) => (ny > 0.42 ? pal[0] : ny > -0.25 ? pal[1] : pal[2]);

/* ================================================================ 光晕 / 萤火虫：Points（一次绘制），尺寸跟着距离变 */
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
  pts.onBeforeRender = (r, s, cam) => { r.getDrawingBufferSize(_v2); U.uScale.value = (_v2.y * 0.5) / Math.tan(((cam.fov || 32) * Math.PI) / 360); };
  pts.userData.U = U;
  return pts;
}

/* ================================================================ 水 */
const NIGHT_TINT = "vec3 nightTint(vec3 c){ return c * mix(vec3(1.0), vec3(0.36, 0.44, 0.74), uNight); }";
// 流水（和主岛小河同一个画法）：松石绿 + 顺着水流走的短白线 + 两岸白边
function flowMat(U, speed, alpha = 0.9, foamEdge = 0.16, yScale = 1.6) {
  return new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `varying vec2 vUv; uniform float uT; uniform float uNight; ${NIGHT_TINT}
      void main(){
        float y = vUv.y * ${yScale.toFixed(2)};
        float lane = floor(vUv.x * 4.0), h = fract(sin(lane * 91.7 + 3.1) * 4375.85);
        float s = fract(y * (0.8 + h * 0.6) - uT * ${speed.toFixed(2)} * (0.8 + h * 0.5) + h * 7.0);
        float dash = smoothstep(0.0, 0.06, s) * (1.0 - smoothstep(0.16, 0.26, s));
        dash *= 1.0 - smoothstep(0.1, 0.32, abs(fract(vUv.x * 4.0) - 0.5));
        float wave = 0.5 + 0.5 * sin(y * 2.3 - uT * ${(speed * 2.2).toFixed(2)} + vUv.x * 5.0);
        vec3 c = mix(vec3(0.24, 0.62, 0.72), vec3(0.36, 0.76, 0.84), step(0.5, wave) * 0.7 + 0.15);
        c = mix(c, vec3(0.93, 0.99, 1.0), dash * 0.8);
        float e = min(vUv.x, 1.0 - vUv.x);
        c = mix(vec3(0.97, 1.0, 1.0), c, smoothstep(0.0, ${foamEdge.toFixed(2)}, e));
        gl_FragColor = vec4(nightTint(c), ${alpha.toFixed(2)});
      }`,
  });
}
// 锦鲤池的水面：中间浅一点能看见鱼，靠岸一圈白边，两三处涟漪
function pondMat(U) {
  return new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: "attribute float aEdge; varying float vE; varying vec2 vP; void main(){ vE = aEdge; vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `varying float vE; varying vec2 vP; uniform float uT; uniform float uNight; ${NIGHT_TINT}
      float ring(vec2 c, float sp, float ph){ float r = length(vP - c); return step(0.86, fract(r * 3.2 - uT * sp + ph)) * (1.0 - smoothstep(0.12, 0.6, r)); }
      void main(){
        vec3 c = mix(vec3(0.42, 0.78, 0.84), vec3(0.2, 0.55, 0.64), smoothstep(0.0, 1.0, vE));
        float rr = ring(vec2(${(POND.x + 0.35).toFixed(2)}, ${(POND.z - 0.05).toFixed(2)}), 0.5, 0.0) + ring(vec2(${(POND.x - 0.55).toFixed(2)}, ${(POND.z + 0.2).toFixed(2)}), 0.42, 0.4);
        c = mix(c, vec3(0.9, 0.98, 1.0), clamp(rr, 0.0, 1.0) * 0.45 * vE);
        float foam = 1.0 - smoothstep(0.0, 0.2, vE);
        c = mix(c, vec3(1.0), foam * 0.85);
        gl_FragColor = vec4(nightTint(c), mix(0.92, 0.58, smoothstep(0.15, 0.7, vE)));
      }`,
  });
}

/* ================================================================ 小件（岛上用、主岛装饰也用） */
// 按截面放样，颜色和法线共用，最后仍进原来的合批
function surface() {
  const xyz = [], rgb = [], ix = [];
  const vertex = (x, y, z, col, k = 1) => {
    _c.setHex(col);
    rgb.push(_c.r * (0.15 + k * 0.85), _c.g * k, _c.b * k);
    xyz.push(x, y, z);
    return xyz.length / 3 - 1;
  };
  const quad = (a, b, c, d) => ix.push(a, b, c, a, c, d);
  const strip = (a, b, loop = false) => {
    for (let j = loop ? 0 : 1; j < b.length; j++) {
      const i = (j + b.length - 1) % b.length;
      quad(a[i], a[j], b[j], b[i]);
    }
  };
  const mesh = () => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(xyz, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(rgb, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    return g;
  };
  return { vertex, quad, strip, ix, mesh };
}

// 柱、灯笼和石座，截面按从下到上排列
function turned(n, profile, base, phase = 0) {
  const g = surface();
  let prev;
  for (const [y, r, c = base, ao = 1, curl = 0] of profile) {
    const row = Array.from({ length: n }, (_, i) => {
      const a = phase + i * Math.PI * 2 / n;
      return g.vertex(Math.sin(a) * r, y + (i % 2 ? 0 : curl), Math.cos(a) * r, c, ao);
    });
    if (prev) g.strip(prev, row, true);
    prev = row;
  }
  return g.mesh();
}

// 弯梁，截面四边倒角
function beam(w, h, d, color, bevel, lift = () => 0, steps = 1) {
  const g = surface(), b = Math.min(bevel, h * 0.38, d * 0.38), y = h / 2, z = d / 2;
  const profile = [[y - b, z], [b - y, z], [-y, z - b], [-y, b - z], [b - y, -z], [y - b, -z], [y, b - z], [y, z - b]];
  let prev;
  for (let i = 0; i <= steps; i++) {
    const x = w * (i / steps - 0.5);
    const row = profile.map(([v, u]) => g.vertex(x, v + lift(x), u, color, v < 0 ? 0.87 : 1));
    if (prev) g.strip(prev, row, true);
    if (i === 0 || i === steps) {
      const end = profile.map(([v, u]) => g.vertex(x, v + lift(x), u, color, 0.92));
      if (!i) end.reverse();
      for (let j = 2; j < end.length; j++) g.ix.push(end[0], end[j - 1], end[j]);
    }
    prev = row;
  }
  return g.mesh();
}

function gate(P, list, h) {
  const k = h / 1.62, black = 0x3f3434;
  for (const s of [-1, 1]) {
    const x = s * 0.55;
    P(list, turned(10, [[-0.105, 0.115], [0.034, 0.115], [0.062, 0.097], [0.063, 0.074]], 0xc1b7a8), "keep", [x, 0, 0]);
    P(list, turned(10, [[0.048, 0.085], [0.07, 0.094], [0.09, 0.088], [0.175, 0.08], [0.186, 0.086], [0.201, 0.078],
      [0.201, 0.071, COL.redD], [0.25, 0.071, COL.red], [1.13, 0.062, COL.red], [1.21, 0.062, COL.redD], [1.32, 0.062, COL.red], [1.43, 0.062, COL.redD], [1.43, 0.084], [1.46, 0.092]], black),
      "keep", [x - s * 0.014, 0, 0], [0, 0, s * 0.029], [1, k, 1]);
    P(list, beam(0.034, 0.105, 0.084, 0xac3e2c, 0.006), "keep", [s * 0.595, 1.21 * k, 0]);
  }
  P(list, beam(1.39, 0.084, 0.074, COL.red, 0.009), "keep", [0, 1.2 * k, 0]);
  P(list, beam(0.115, 0.208 * k, 0.072, COL.redD, 0.01), "keep", [0, 1.335 * k, 0]);
  P(list, beam(0.092, 0.147, 0.016, black, 0.005), "keep", [0, 1.334 * k, 0.04]);
  for (const y of [1.30, 1.36]) P(list, new THREE.BoxGeometry(0.029, 0.029, 0.006), COL.gold, [0, y * k, 0.05], [0, 0, 0.785]);
  const lift = (x) => k * 0.085 * (x / 0.84) ** 4;
  for (const [w, y, height, d, c] of [[1.52, 1.46, 0.083, 0.133, COL.red], [1.61, 1.508, 0.024, 0.162, 0x9b6242], [1.68, 1.558, 0.086, 0.192, black]]) {
    P(list, beam(w, height * k, d, c, 0.01, lift, 10), "keep", [0, y * k, 0]);
  }
}

// 春日灯笼的莲座、六角反檐；行灯的腰框
function gardenLamp(P, list, scale, stone) {
  const put = (g, x, y, z, r = 0) => P(list, g, "keep", [x * scale, y * scale, z * scale], r, scale);
  if (stone) {
    const S = 0xd4ccbc, D = 0xbcb5a8;
    put(turned(8, [[-0.056, 0.18, D, 0.74], [0.05, 0.19], [0.074, 0.176], [0.078, 0.142, D], [0.099, 0.14], [0.135, 0.089], [0.14, 0.063, D], [0.162, 0.059], [0.265, 0.052],
      [0.275, 0.068], [0.295, 0.069], [0.305, 0.052], [0.415, 0.055, D], [0.425, 0.094], [0.482, 0.157], [0.504, 0.157], [0.516, 0.135], [0.516, 0.073, D]], S), 0, 0, 0);
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      P(list, new THREE.BoxGeometry(0.034, 0.16, 0.032), S, [0.098 * Math.cos(a) * scale, 0.585 * scale, 0.098 * Math.sin(a) * scale], -a, scale);
    }
    put(turned(12, [[0.65, 0.063], [0.65, 0.13], [0.669, 0.15], [0.663, 0.222, D, 0.86, 0.026], [0.687, 0.235, S, 1, 0.03],
      [0.706, 0.155, D, 1, 0.009], [0.741, 0.092], [0.779, 0.055], [0.789, 0.065], [0.805, 0.043], [0.81, 0.03], [0.838, 0.05], [0.866, 0.04], [0.902, 0.001]], S), 0, 0, 0);
    P(list, new THREE.CylinderGeometry(0.083, 0.083, 0.14, 6), 0xfff0c4, [0, 0.585 * scale, 0], 0, scale, 1.15);
    return 0.585 * scale;
  }
  const D = 0x604132, W = 0x895939;
  put(turned(8, [[-0.04, 0.069], [0.046, 0.069], [0.06, 0.054], [0.061, 0.03]], COL.stoneD), 0, 0, 0);
  put(beam(0.606, 0.061, 0.061, D, 0.007), 0, 0.34, 0, [0, 0, Math.PI / 2]);
  for (const [y, w, h, c] of [[0.592, 0.11, 0.061, W], [0.633, 0.25, 0.032, D], [0.66, 0.204, 0.025, W], [0.867, 0.208, 0.023, W]]) put(beam(w, h, w, c, 0.005), 0, y, 0);
  for (const x of [-0.091, 0.091]) for (const z of [-0.091, 0.091]) P(list, new THREE.BoxGeometry(0.024, 0.217, 0.024), D, [x, 0.765, z]);
  for (const z of [-0.085, 0.085]) for (const y of [0.71, 0.825]) P(list, new THREE.BoxGeometry(0.18, 0.009, 0.012), W, [0, y, z]);
  put(turned(8, [[0.866, 0.089], [0.877, 0.156, D, 1, 0.018], [0.893, 0.159, D, 1, 0.019], [0.921, 0.091], [0.967, 0.035], [0.97, 0.021, W], [0.992, 0.027, W], [1.008, 0.001, W]], 0x503930, Math.PI / 4), 0, 0, 0);
  P(list, new THREE.BoxGeometry(0.165, 0.2, 0.165), COL.paper, [0, 0.765, 0], 0, 1, 1);
  return 0.76;
}

// 入母屋：四面逐层搭接，上段收成两坡。瓦面做出筒瓦、板瓦和滴水
function templeRoof(P, M, F, tea) {
  const A = tea ? 1.47 : 1.14, B = tea ? 1.36 : 1, L = tea ? 1 : 0.72;
  const Y = tea ? 1.74 : 1.42, H = tea ? 0.68 : 0.574, top = Y + H;
  const hip = tea ? 4 : 5, rows = tea ? 10 : 13, curl = tea ? 0.119 : 0.145;
  const dark = tea ? 0x454e62 : 0x563527, timber = tea ? 0x694631 : 0xae4831;
  const base = tea ? 0x687690 : 0x795342;
  const roof = surface(), rand = mulberry(tea ? 152 : 36);
  // 四面各自的横向坐标、进深
  const point = (side, u, v) => {
    const t = Math.min(1, v / hip), x = lerp(A, L, t), z = B * (1 - v / rows);
    const y = Y + H * (v / rows) ** 2.08 + curl * Math.abs(u) ** 4 * (1 - t) ** 2;
    return [[x * u, y, z], [x, y, -z * u], [-x * u, y, -z], [-x, y, z * u]][side];
  };
  for (let side = 0; side < 4; side++) {
    const n = tea ? (side % 2 ? 16 : 18) : (side % 2 ? 10 : 14), count = side % 2 ? hip : rows;
    const put = (u, v, height, color, k) => {
      const [x, y, z] = point(side, u, v);
      return roof.vertex(x, y + height, z, color, k);
    };
    for (let j = 0; j < count; j++) {
      const row = [], edge = [], back = [];
      const samples = tea ? 4 : 1;
      const bark = (j % 3 === 0 ? 0x7a5545 : 0x73503f);
      for (let i = 0; i <= n * samples; i++) {
        const u = i * 2 / (n * samples) - 1;
        const dy = tea ? [0.039, 0.005, 0, 0.005][i % samples] : 0;
        const c = tea ? base : bark, k = 0.89 + 0.11 * rand();
        const r = tea ? 0.017 : 0.011;
        edge.push(put(u, j, dy - r, dark, 0.85));
        row.push(put(u, j, dy, c, k));
        back.push(put(u, j + 1, dy - r, c, k * 0.76));
      }
      roof.strip(edge, row);
      roof.strip(row, back);
    }
    // 叠檐和檐下的椽尾
    let prev;
    const fascia = tea ? [[-0.098, 0x513827], [-0.068, 0x865539], [-0.057, dark], [-0.032, dark], [0.01, base]]
      : [[-0.115, 0x673924], [-0.094, 0xbe8351], [-0.078, 0x784431], [-0.058, 0x996245], [-0.037, 0xb7855d], [-0.022, 0x714433], [0, 0x99664a]];
    for (const [dy, c] of fascia) {
      const row = Array.from({ length: n + 1 }, (_, i) => put(i * 2 / n - 1, 0, dy, c, 1));
      if (prev) roof.strip(prev, row);
      prev = row;
    }
    const soffit = (v) => Array.from({ length: n + 1 }, (_, i) => put(1 - i * 2 / n, v, fascia[0][0], timber, 0.76));
    roof.strip(soffit(0), soffit(hip));
    if (!(side % 2)) roof.strip(soffit(hip), soffit(rows));
    for (let i = 1; i < n; i++) {
      const [x, y, z] = point(side, i * 2 / n - 1, 0);
      const R = side * Math.PI / 2;
      const atEdge = (dy, d) => [x + d * Math.sin(R), y + dy, z + d * Math.cos(R)];
      if (tea) {
        P(F, new THREE.CircleGeometry(0.037, 9), dark, atEdge(0.002, 0.014), R);
        P(F, new THREE.CircleGeometry(0.022, 9), 0x8591a3, atEdge(0.002, 0.019), R);
      }
      if (i % 2 === 0) continue;
      P(F, new THREE.BoxGeometry(0.047, 0.044, 0.29), tea ? 0x876347 : 0xc1583a, atEdge(tea ? -0.108 : -0.124, -0.175), R);
      P(F, new THREE.BoxGeometry(0.046, 0.041, 0.012), tea ? 0xc49972 : 0xffe6ba, atEdge(tea ? -0.108 : -0.124, -0.03), R);
    }
  }
  P(M, roof.mesh(), "keep");
  const rib = (pts, r, c, steps) => P(M, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), steps, r, tea ? 8 : 6), c);
  for (const s of [-1, 1]) {
    // 破风板包住山花两边
    const wall = surface(), eave = point(0, 1, hip)[1] - 0.105;
    const band = (z, y, c) => wall.vertex(s * (L - 0.031), y, z, c);
    let prev;
    for (let i = hip - rows; i <= rows - hip; i++) {
      const [, y, z] = point(0, 1, rows - Math.abs(i));
      const row = [band(z * Math.sign(i), eave, COL.plaster), band(z * Math.sign(i), y - 0.035, COL.white)];
      if (prev) s > 0 ? wall.strip(prev, row) : wall.strip(row, prev);
      prev = row;
    }
    P(M, wall.mesh(), "keep");
    P(M, beam(2 * point(0, 1, hip)[2], 0.057, 0.066, timber, 0.006), "keep", [s * L, eave + 0.052, 0], Math.PI / 2);
    P(M, new THREE.BoxGeometry(0.077, top - eave, 0.06), timber, [s * L, (top + eave) / 2, 0]);
    for (const q of [-1, 1]) {
      const pts = Array.from({ length: rows + 1 }, (_, i) => {
        const [x, y, z] = point(0, 1, i);
        return new THREE.Vector3(x * s, y + (tea ? 0.03 : 0), z * q);
      });
      P(F, new THREE.CircleGeometry(tea ? 0.056 : 0.024, 9), dark, pts[0].toArray(), Math.atan2(s, q));
      rib(pts.slice(0, hip + 1), tea ? 0.056 : 0.023, tea ? 0x56647e : 0x93664b, hip + 1);
      rib(pts.slice(hip), tea ? 0.052 : 0.039, dark, rows - hip);
      rib(pts.slice(hip).map(p => p.clone().add(new THREE.Vector3(0, -0.054, 0))), 0.031, tea ? 0x746150 : 0xe4ad55, rows - hip);
    }
  }
  P(M, beam(L * 2 + 0.19, 0.104, 0.145, dark, 0.016), "keep", [0, top + 0.015, 0]);
  if (tea) {
    for (let i = -6; i <= 6; i++) P(M, new THREE.CylinderGeometry(0.079, 0.073, 0.172, 10), i % 2 ? 0x65738a : 0x5d6a83, [i * 0.165, top + 0.063, 0], [0, 0, Math.PI / 2]);
    for (const s of [-1, 1]) {
      P(M, beam(0.115, 0.24, 0.216, dark, 0.034), "keep", [s * 1.09, top + 0.057, 0]);
      P(F, new THREE.CylinderGeometry(0.079, 0.079, 0.025, 12), 0x79869a, [s * 1.146, top + 0.052, 0], [0, 0, Math.PI / 2]);
    }
  } else {
    P(M, beam(1.68, 0.022, 0.155, 0xb58150, 0.004), "keep", [0, top + 0.061, 0]);
    for (const s of [-1, 1]) for (const q of [-1, 1]) {
      const a = q * 0.68;
      for (const [h, y, c] of [[0.36, 0.13, dark], [0.074, 0.289, COL.gold]]) {
        P(M, beam(0.058, h, 0.05, c, 0.009), "keep", [s * 0.774 + q * 0.019, top + y, Math.tan(a) * (y - 0.09)], [a, 0, 0]);
      }
    }
    for (const x of [-0.4, 0, 0.4]) {
      P(M, new THREE.CylinderGeometry(0.054, 0.054, 0.265, 12), dark, [x, top + 0.119, 0], [Math.PI / 2, 0, 0]);
      for (const s of [-1, 1]) P(M, new THREE.CylinderGeometry(0.056, 0.056, 0.04, 12), COL.gold, [x, top + 0.119, 0.122 * s], [Math.PI / 2, 0, 0]);
    }
  }
}

// 屋台：错缝小木瓦
function shopRoof(P, M) {
  const rand = mulberry(147);
  for (const s of [-1, 1]) {
    const y = (t) => 1.6 + 0.26 * t ** 1.45;
    for (let j = 0; j < 5; j++) {
      const h = y((j + 1) / 5) - y(j / 5);
      P(M, new THREE.BoxGeometry(1.61, 0.032, Math.hypot(0.104, h) + 0.014), 0x744128, [0, y(j / 5) + h / 2 - 0.021, 0.01 + s * (0.468 - j * 0.104)], [s * Math.atan2(h, 0.104), 0, 0]);
      for (let i = 0; i < 10 + j % 2; i++) {
        const a = Math.max(0, i - 0.5 * (j % 2)), b = Math.min(10, a + (j % 2 && !i ? 0.5 : 1));
        const c = [0x9e5c3c, 0xa56442, 0x975636, 0x8e5137][Math.floor(rand() * 4)];
        P(M, new THREE.BoxGeometry((b - a) * 0.162 - 0.003, 0.029, Math.hypot(0.104, h) + 0.018), c,
          [(a + b - 10) * 0.081, y(j / 5) + h / 2, 0.01 + s * (0.472 - j * 0.104 + 0.007 * rand())], [s * Math.atan2(h - 0.011, 0.104), 0, 0]);
      }
    }
    P(M, beam(1.63, 0.051, 0.054, 0x79432f, 0.008), "keep", [0, 1.57, 0.01 + 0.495 * s]);
    P(M, gablePanel(0.52, 0.26, { th: 0.06 }), COL.woodL, [s * 0.76, 1.6, 0.01], s * Math.PI / 2);
  }
  P(M, beam(1.72, 0.075, 0.104, 0x603824, 0.013), "keep", [0, 1.87, 0.01]);
}

// 卵石：底部收暗，水边一圈苔色
function riverStone(seed, c, moss) {
  const g = surface(), n = 9, base = new THREE.Color(c);
  let prev;
  for (const [h, r, k] of [[-0.78, 0.58, 0.58], [-0.34, 0.96, 0.69], [0.23, 1, 0.92], [0.73, 0.78, 0.99], [0.94, 0.38, 1]]) {
    const row = Array.from({ length: n }, (_, i) => {
      const a = i * Math.PI * 2 / n, R = r * (0.93 + 0.13 * hash2(i, seed));
      const green = moss ? 0.58 * smooth(0.06, 0.68, Math.sin(a + seed) - 0.85 * h) : 0;
      const color = _c.copy(base).lerp(new THREE.Color(0x819350), green);
      return g.vertex(R * Math.sin(a) + h * 0.09, h + 0.074 * Math.cos(a * 2 + seed), R * Math.cos(a) * 0.9, color.getHex(), k);
    });
    if (prev) g.strip(prev, row, true);
    prev = row;
  }
  for (let i = 2; i < n; i++) g.ix.push(prev[0], prev[i - 1], prev[i]);
  return g.mesh();
}

// 细枝上交错生叶，叶面中脊隆起
function bambooSpray() {
  const g = surface();
  for (const [angle, length, drop] of [[0, 0.31, 0], [2.28, 0.19, 0.04], [-1.95, 0.23, -0.045]]) {
    const put = (x, y, z, c) => g.vertex(x * Math.cos(angle) - z * Math.sin(angle), y, x * Math.sin(angle) + z * Math.cos(angle), c);
    const stem = 0x599245;
    g.quad(put(0, 0, 0, stem), put(length, 0.091, 0, stem), put(length, 0.097, 0, stem), put(0, 0.013, 0, stem));
    for (let i = 0; i < 3; i++) {
      const f = 0.45 + i * 0.27, a = [-0.87, 0.79, -0.21][i], l = 0.26 + (i === 2 ? 0.07 : 0);
      const leaf = (d, y, s, c) => put(f * length + d * Math.cos(a) - s * Math.sin(a), f * 0.095 + y + 0.26 * s + drop * d, s * Math.cos(a) + d * Math.sin(a), c);
      const start = leaf(0, 0, 0, 0x438045), tip = leaf(l, -0.091 - i * 0.034, 0, 0xa9d862);
      const left = leaf(l * 0.38, 0.006, -0.04, 0x49934f), mid = leaf(l * 0.39, 0.026, 0, 0x8bbe55), right = leaf(l * 0.38, -0.006, 0.04, 0x56a254);
      const end = leaf(l * 0.78, -0.035 - i * 0.021, 0, 0x79b349);
      g.ix.push(start, mid, left, start, right, mid, left, mid, end, mid, right, end, left, end, tip, end, right, tip);
    }
  }
  return g.mesh();
}

// 和伞：纸面与伞骨共用倾角
function parasol() {
  const g = surface(), n = 28;
  let prev;
  for (const [r, y, c] of [[0.001, 0.15, 0xac3036], [0.13, 0.125, 0xca353f], [0.64, -0.039, 0xe44450], [0.85, -0.115, 0xe94f56], [0.864, -0.12, 0xf8af7c], [0.88, -0.125, 0xffce92], [0.883, -0.126, 0xd43842], [0.95, -0.15, 0xdd3844], [0.95, -0.171, 0xb33037]]) {
    const row = Array.from({ length: n * 2 }, (_, i) => {
      const a = -i * Math.PI / n, sag = (i % 2) * 0.012 * r;
      return g.vertex(Math.sin(a) * r, y - sag, Math.cos(a) * r, c, i % 2 ? 0.87 : 1);
    });
    if (prev) g.strip(prev, row, true);
    prev = row;
  }
  for (let i = 0; i < n; i++) {
    const a = i * 2 * Math.PI / n;
    const put = (d, s, h) => g.vertex(d * Math.sin(a) + s * Math.cos(a), h, d * Math.cos(a) - s * Math.sin(a), 0xcb343c);
    const row = (d, h) => [put(d, 0.005, h), put(d, -0.005, h)];
    const bend = row(0.64, -0.034);
    g.strip(row(0.09, 0.138), bend);
    g.strip(bend, row(0.95, -0.146));
    const inner = g.vertex(0, 0.115, 0, 0xff8183);
    g.ix.push(inner, prev[i * 2], prev[(i * 2 + 2) % prev.length]);
  }
  return g.mesh();
}

// 石灯笼（春日式）：P(列表…) 局部坐标里画，原点在地面
function toroParts(P, list, s = 1) {
  if (SHAPES && SHAPES.sk_toro) { // Blender 石灯笼（蕨手笠、竿上中节、青苔）；火袋里发光的芯还是代码画
    P(list, SHAPES.sk_toro, "keep", [0, 0, 0], 0, s);
    P(list, new THREE.CylinderGeometry(0.082 * s, 0.082 * s, 0.13 * s, 6), 0xfff0c4, [0, 0.585 * s, 0], 0, 1, 1.15);
    return 0.585 * s;
  }
  const S = COL.stone, D = COL.stoneD;
  P(list, new THREE.CylinderGeometry(0.17 * s, 0.19 * s, 0.07 * s, 6), D, [0, 0.035 * s, 0]);
  P(list, new THREE.CylinderGeometry(0.12 * s, 0.15 * s, 0.06 * s, 6), S, [0, 0.1 * s, 0]);
  P(list, new THREE.CylinderGeometry(0.055 * s, 0.065 * s, 0.32 * s, 8), S, [0, 0.29 * s, 0]);
  P(list, new THREE.CylinderGeometry(0.15 * s, 0.1 * s, 0.07 * s, 6), D, [0, 0.48 * s, 0]);
  P(list, new THREE.CylinderGeometry(0.095 * s, 0.095 * s, 0.15 * s, 6), 0xfff0c4, [0, 0.585 * s, 0], 0, 1, 1.15); // 火袋（夜里亮）
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.52; P(list, new THREE.BoxGeometry(0.04 * s, 0.15 * s, 0.04 * s), S, [Math.cos(a) * 0.095 * s, 0.585 * s, Math.sin(a) * 0.095 * s], -a); }
  P(list, new THREE.CylinderGeometry(0.05 * s, 0.23 * s, 0.11 * s, 6), D, [0, 0.715 * s, 0]); // 笠
  P(list, new THREE.SphereGeometry(0.05 * s, 8, 6), S, [0, 0.8 * s, 0], 0, [1, 1.25, 1]); // 宝珠
  return 0.585 * s; // 火袋高度（放光晕）
}
// 木头柱灯（行灯）
function andonParts(P, list) {
  if (SHAPES && SHAPES.sk_andon) { // Blender 木架 + 屋顶；纸罩（夜里亮）还是代码画
    P(list, SHAPES.sk_andon, "keep");
    P(list, new THREE.BoxGeometry(0.165, 0.2, 0.165), COL.paper, [0, 0.765, 0], 0, 1, 1);
    return 0.76;
  }
  P(list, new THREE.BoxGeometry(0.06, 0.62, 0.06), COL.woodD, [0, 0.31, 0]);
  P(list, new THREE.BoxGeometry(0.22, 0.03, 0.22), COL.woodD, [0, 0.635, 0]);
  P(list, new THREE.BoxGeometry(0.17, 0.21, 0.17), COL.paper, [0, 0.76, 0], 0, 1, 1);
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P(list, new THREE.BoxGeometry(0.025, 0.23, 0.025), COL.woodD, [x * 0.088, 0.76, z * 0.088]);
  P(list, new THREE.ConeGeometry(0.17, 0.1, 4), COL.woodD, [0, 0.92, 0], Math.PI / 4);
  P(list, new THREE.SphereGeometry(0.022, 6, 4), COL.woodD, [0, 0.975, 0]);
  return 0.76;
}
// 红灯笼（提灯）：中心在 (x, y, z)
function chochinParts(P, list, x, y, z, s = 1, col = 0xe8473a) {
  P(list, new THREE.SphereGeometry(0.1 * s, 12, 9), col, [x, y, z], 0, [1, 1.2, 1], 1);
  P(list, new THREE.CylinderGeometry(0.055 * s, 0.058 * s, 0.03 * s, 10), COL.black, [x, y + 0.12 * s, z]);
  P(list, new THREE.CylinderGeometry(0.058 * s, 0.055 * s, 0.03 * s, 10), COL.black, [x, y - 0.12 * s, z]);
  P(list, new THREE.CylinderGeometry(0.006, 0.006, 0.09 * s, 4), COL.black, [x, y + 0.18 * s, z]);
}
// 明神鸟居：w = 两根柱子的间距，h = 高
function toriiParts(P, list, w = 1.1, h = 1.62) {
  for (const sx of [-1, 1]) {
    P(list, new THREE.CylinderGeometry(0.06, 0.072, h - 0.12, 8, 1, true), COL.red, [(sx * w) / 2, (h - 0.12) / 2, 0], [0, 0, sx * 0.035]);
    P(list, new THREE.CylinderGeometry(0.088, 0.095, 0.13, 8), COL.black, [(sx * w) / 2, 0.065, 0]);
  }
  const k = h / 1.62;
  P(list, new THREE.BoxGeometry(w * 1.26, 0.075 * k, 0.07), COL.red, [0, h - 0.42 * k, 0]); // 贯
  P(list, new THREE.BoxGeometry(0.07, 0.17 * k, 0.06), COL.red, [0, h - 0.29 * k, 0]); // 额束
  P(list, new THREE.BoxGeometry(w * 1.36, 0.075 * k, 0.1), COL.red, [0, h - 0.16 * k, 0]); // 岛木
  P(list, kasagiGeo(w * 1.52, 0.075 * k), COL.black, [0, h - 0.08 * k, 0]); // 笠木（两头翘）
}
// 四目垣（竹篱笆）：沿着 (ax, az) → (bx, bz)，地面高度 yOf
function fenceParts(list, ax, az, bx, bz, yOf, { posts = true } = {}) {
  const L = Math.hypot(bx - ax, bz - az), ry = Math.atan2(-(bz - az), bx - ax);
  const P = at(ax, 0, az, ry);
  const y0 = yOf(ax, az), y1 = yOf(bx, bz);
  const Y = (u) => lerp(y0, y1, u / L);
  const BAM = 0xc9c27a, BAM2 = 0xb3ac68;
  const np = Math.max(1, Math.round(L / 0.6));
  if (posts) for (let i = 0; i <= np; i++) { const u = (i / np) * L; P(list, new THREE.CylinderGeometry(0.035, 0.038, 0.78, 7), BAM2, [u, Y(u) + 0.39, 0]); P(list, new THREE.CylinderGeometry(0.04, 0.04, 0.02, 7), 0x8f8a55, [u, Y(u) + 0.78, 0]); }
  for (const hy of [0.22, 0.45, 0.66]) {
    const g = new THREE.CylinderGeometry(0.016, 0.016, L, 6);
    P(list, g, BAM, [L / 2, (y0 + y1) / 2 + hy, 0.03], [0, 0, Math.PI / 2 + Math.atan2(y1 - y0, L)]);
  }
  const ns = Math.max(2, Math.round(L / 0.16));
  for (let i = 1; i < ns; i++) { const u = (i / ns) * L; P(list, new THREE.CylinderGeometry(0.013, 0.013, 0.66, 5), i % 2 ? BAM : BAM2, [u, Y(u) + 0.38, -0.01]); }
  // 黑棕绳结
  for (let i = 0; i <= np; i++) { const u = (i / np) * L; P(list, new THREE.BoxGeometry(0.05, 0.03, 0.05), 0x3a2a22, [u, Y(u) + 0.45, 0.03]); }
}

/* ================================================================ 主函数 */
// Also imported by the main island for the small shop decorations. Only
// entering Sakura with the paint library available needs the garden module.
let gardenPaint;
export async function loadGarden() {
  gardenPaint = await import("./sakura_paint3d.js?v=82").catch(() => null);
}
export function buildSakuraIsle({ toon, outlined, glowSprite, textSprite, SEA_Y = -0.85, models = null } = {}) {
  SHAPES = models;
  const detail = !!(models?.sk3_tree || models?.sk2_crown);
  const shrine = models?.sk3_shrine;
  const toro = detail ? (P, list, scale) => gardenLamp(P, list, scale, true) : toroParts;
  const andon = detail ? (P, list) => gardenLamp(P, list, 1, false) : andonParts;
  // 岛内的木料、板缝，保留旧版零件作后备
  const board = (P, list, w, h, d, c, p, rot = 0) => {
    if (detail) P(list, beam(w, h, d, c, 0.008), "keep", p, rot);
    else P(list, new THREE.BoxGeometry(w, h, d), c, p, rot);
  };
  const porch = (P, list, width, depth, y, z, count) => {
    const w = width / count;
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * w - width * 0.5;
      const c = [0xc79161, 0xd2a272, 0xcc9969, 0xd8a772, 0xcb9968][i % 5];
      P(list, beam(depth, 0.06, w - 0.004, c, 0.006), "keep", [x, y, z], Math.PI / 2);
    }
    board(P, list, width - 0.04, 0.059, 0.072, 0x825234, [0, y - 0.054, z + depth * 0.5 - 0.065]);
  };
  const lantern = (P, list, x, y, z, size, c, hookY) => {
    if (!detail) return chochinParts(P, list, x, y, z, size, c);
    const rows = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 8 - 1;
      rows.push([0.112 * t, 0.1 * Math.sqrt(1 - 0.72 * t * t) + (i % 2) * 0.004, c, (i % 2 ? 1 : 0.77) - t * t * 0.12]);
    }
    P(list, turned(12, rows, c), "keep", [x, y, z], 0, size, 1);
    for (const k of [-1, 1]) P(list, new THREE.CylinderGeometry(0.055 * size, 0.058 * size, 0.03 * size, 10), COL.black, [x, y + k * 0.12 * size, z]);
    const hook = hookY - y - 0.12 * size;
    P(list, new THREE.CylinderGeometry(0.006, 0.006, hook, 5), COL.black, [x, y + 0.12 * size + hook / 2, z]);
  };
  const SY = SEA_Y;
  const T = makeTerrain(SY);
  const { heightAt, landH, waterAt } = T;
  function walkHeight(x, z) {
    // Match the overlapping stone treads in sakura_shrine_r2.py, highest first.
    if (shrine && Math.abs(x - SHRINE.x) <= 0.585) {
      for (let i = 2; i >= 0; i--) {
        if (Math.abs(x - SHRINE.x) <= 0.585 - 0.0225 * i && Math.abs(z - SHRINE.z - 1.615 + 0.127 * i) <= 0.075)
          return HILL_H + 0.0825 + 0.082 * i;
      }
    }
    return heightAt(x, z);
  }
  const root = new THREE.Group();
  root.name = "sakuraIsle";
  const U = { glow: { value: 0 }, water: { uT: { value: 0 }, uNight: { value: 0 } } };
  const skMat = glowToon(toon, U.glow);
  const updaters = [], nightFns = [];
  const blockers = [];
  const block = (x, z, r) => blockers.push({ x: +x.toFixed(3), z: +z.toFixed(3), r });
  const halos = []; // 夜里的灯晕 { x, y, z, size, color }
  const halo = (v, size = 0.9, color = 0xffc870) => halos.push({ x: v.x, y: v.y, z: v.z, size, color });
  // 合并网格的"桶"：名字 → 零件列表
  const BK = {};
  const L = (name) => (BK[name] ||= []);
  const G0 = at(0, 0, 0); // 世界坐标直接放
  const rnd = mulberry(20261128);

  /* ---------------- 地形网格 */
  const stone = (P, list, r, seed, sq, c, p, rot = 0, moss = false) => {
    if (detail) P(list, riverStone(seed, c, moss), "keep", p, rot, [r, r * sq, r]);
    else P(list, softRock(r, seed, sq, moss ? 8 : 10), c, p, rot);
  };
  const terrain = buildTerrainMesh();
  // 根部和柱础接地处烘一点暖色遮蔽
  const contacts = [];
  const contact = (x, z, radius) => contacts.push({ x, z, radius });
  if (detail) {
    const gravel = surface(), rand = mulberry(951);
    for (const path of T.pathLines) for (let s = 0.05; s < path.L; s += rand() * 0.115 + 0.04) {
      const p = path.at(s);
      const d = (rand() < 0.5 ? -1 : 1) * (0.14 + rand() * 0.13);
      for (let k = 0; k < 3; k++) {
        const x = p.x + p.tz * d + 0.097 * (rand() - 0.5), z = p.z - p.tx * d + 0.097 * (rand() - 0.5);
        const y = heightAt(x, z);
        if (Math.abs(y) > 0.013 || T.tor(x, z).d < 0.53) continue;
        const r = (0.013 + rand() * 0.025) * (1 - k * 0.21);
        const c = [0xc2ab85, 0xd5bd98, 0xebe1bf, 0xf2dbab][Math.floor(rand() * 4)];
        const a = gravel.vertex(x, y + 0.012, z, c);
        for (let j = 0; j < 5; j++) {
          const t = 2 * Math.PI * j / 5 + s;
          gravel.vertex(x + r * Math.sin(t), y - 0.002, z + 0.72 * r * Math.cos(t), c, 0.8);
          gravel.ix.push(a, a + 1 + j, a + 1 + (j + 1) % 5);
        }
      }
    }
    G0(L("groundFine"), gravel.mesh(), "keep");
    // Flat, staggered stepping stones on the two main approaches.
    for (const path of T.pathLines.slice(0, 2)) {
      for (let s = 0.75; s < path.L - 0.24; s += 0.38) {
        const { x, z, tx, tz } = path.at(s);
        const y = heightAt(x, z);
        if (Math.abs(y) > 0.19 || T.tor(x,z).d < 0.56) continue;
        const offset = 0.069 * (Math.round(s/0.38)%2 ? -1 : 1);
        const p = [x + offset*tz, y - 0.026, z - offset*tx];
        G0(L("ground"),new THREE.CylinderGeometry(0.17,0.19,0.081,8),
          rand() > 0.5 ? 0xcdbca2 : 0xdfcdb1, p, Math.atan2(tx,tz)+rand()*0.43,[1.27,1,0.9]);
        contact(p[0], p[2], 0.33);
      }
    }
  }
  function buildTerrainMesh() {
    const STEP = 0.11, X0 = -6.82, X1 = 6.82, Z0 = detail ? -7.48 : -7.15, Z1 = 6.0;
    const nx = Math.round((X1 - X0) / STEP) + 1, nz = Math.round((Z1 - Z0) / STEP) + 1;
    const pos = new Float32Array(nx * nz * 3);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = X0 + i * STEP, z = Z0 + j * STEP, k = (j * nx + i) * 3;
      pos[k] = x; pos[k + 1] = heightAt(x,z);
      // Recess the underlying slope. Navigation follows the mean tread height.
      const {d,s} = T.tor(x,z);
      pos[k + 1] -= 0.12*smooth(0.57,0.38,d)*smooth(0,0.16,s)*smooth(T.TL,T.TL-0.17,s); pos[k + 2] = z;
    }
    const idx = [];
    const low = SY - 0.06;
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      const ya = pos[a * 3 + 1], yb = pos[b * 3 + 1], yc = pos[c * 3 + 1], yd = pos[d * 3 + 1];
      if (ya < low && yb < low && yc < low && yd < low) continue; // 海面以下看不见，省掉
      if ((i + j) % 2) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b);
    }
    // 岛背面落海处的阶梯稍作平滑
    if (detail) for (let pass = 0; pass < 3; pass++) {
      const copy = pos.slice();
      for (let j = 1; j < nz - 1; j++) for (let i = 1; i < nx - 1; i++) {
        const k = (j * nx + i) * 3 + 1;
        if (copy[k - 1] < -5.5 || copy[k + 1] > -3.4 || T.coastSD(copy[k - 1], copy[k + 1]) < 0.23) continue;
        let sum = 0;
        for (const m of [-3, 3, -nx * 3, nx * 3]) sum += copy[k + m];
        pos[k] = 0.44 * copy[k] + 0.14 * sum;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    // 陡坡上的顶点往外鼓一点，岩壁有起伏
    const nrm = geo.attributes.normal;
    if (!detail) for (let v = 0; v < nx * nz; v++) {
      const ny = nrm.getY(v);
      if (ny > 0.62) continue;
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
      const n = vnoise(x * 3.1 + y * 2.3, z * 3.1 - y * 1.7) * 0.5 + vnoise(x * 7 + y * 5, z * 7) * 0.25;
      const s = (0.62 - ny) * 0.16 * n;
      pos[v * 3] += nrm.getX(v) * s; pos[v * 3 + 2] += nrm.getZ(v) * s;
    }
    if (!detail) geo.computeVertexNormals();
    const col = new Float32Array(nx * nz * 3), c = new THREE.Color(), c2 = new THREE.Color();
    const tea = new THREE.Vector2(TEA.x, TEA.z);
    for (let v = 0; v < nx * nz; v++) {
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], ny = nrm.getY(v);
      const dP = pondSD(x, z), dS = T.stream(x, z).d;
      if (y < SY - 0.02) c.setHex(COL.wet).lerp(c2.setHex(0x9fc9b0), clamp01((SY - y) / 0.5));
      else if (dP < 0.02) c.setHex(COL.pondBed).lerp(c2.setHex(0x6fae8f), smooth(-0.05, 0.02, dP));
      else if (dS < 0.3 && y < -0.08) c.setHex(COL.streamBed);
      else if (detail && ny < 0.68 && T.tor(x, z).d > 0.52) {
        const edge = y > 0 ? smooth(0.25, 0.035, y) : smooth(-0.24, -0.045, y);
        c.setHex(beach(x,z)>0.5 ? COL.sand : 0x897f78).lerp(c2.setHex(COL.grassEdge), edge);
      } else if (!detail && ny < 0.64) {
        const band = Math.floor((y - SY) / 0.26 + vnoise(x * 1.7, z * 1.7) * 0.45);
        c.setHex(COL.rock[((band % 4) + 4) % 4]).multiplyScalar(0.93 + 0.1 * vnoise(x * 6, y * 6 + z * 3));
        if (ny > 0.5) c.lerp(c2.setHex(COL.grassEdge), ((ny - 0.5) / 0.14) * 0.8);
      } else {
        const p = fbm(x * 0.45 + 11, z * 0.45);
        c.setHex(COL.grass[Math.max(0, Math.min(3, Math.floor((p * 0.5 + 0.5) * 4)))]);
        if (cape(x, z) > 0) c.lerp(c2.setHex(0x7db147), cape(x, z));
        if (y > 1.0) c.lerp(c2.setHex(0xb2df8c), 0.35);
        if (ny < 0.86) c.lerp(c2.setHex(COL.grassEdge), ((0.86 - ny) / 0.22) * 0.6);
        // 茶屋周围的苔藓、池边的深绿
        const dt = Math.hypot(x - tea.x, z - tea.y);
        if (dt < 2.6) c.lerp(c2.setHex(COL.moss), (1 - smooth(1.4, 2.6, dt)) * 0.55);
        if (dP < 0.45) c.lerp(c2.setHex(0x74b45c), (1 - smooth(0.05, 0.45, dP)) * 0.7);
        // 大樱树底下落了一地花瓣
        const db = Math.hypot(x - BIG_TREE.x, z - BIG_TREE.z);
        if (db < 2.3) { const k = (1 - smooth(0.8, 2.3, db)) * (0.55 + 0.45 * (vnoise(x * 5, z * 5) > 0.1 ? 1 : 0.3)); c.lerp(c2.setHex(COL.petal), k * 0.75); }
        // 沙滩
        const sk = detail ? smooth(-0.045, SY + 0.36, y) : smooth(-0.1, SY + 0.32, y);
        if (sk > 0) c.lerp(c2.setHex(COL.sand), Math.max(sk * beach(x, z), cove(x, z) * smooth(-0.06, -0.27, y)));
        if (y < SY + 0.07) c.lerp(c2.setHex(COL.wet), 0.6);
        // 土路 / 鸟居参道 / 山顶白砂
        let dp = 9;
        for (const f of T.pathLines) dp = Math.min(dp, f(x, z).d);
        if (detail && dp < 0.35 && y < 0.05 && y > -0.4) {
          const d = dp + vnoise(x * 5, z * 5) * 0.048;
          c.lerp(c2.setHex(0xb4c575), 0.76 * smooth(0.34, 0.19, d));
          c.lerp(c2.setHex(0xe6cc9d).multiplyScalar(0.99 + 0.058 * fbm(x * 7, z * 7)), smooth(0.265, 0.152, d));
        } else if (dp < 0.3 && y < 0.05 && y > -0.4) c.lerp(c2.setHex(COL.gravel), (1 - smooth(0.16, 0.3, dp + vnoise(x * 5, z * 5) * 0.05)) * 0.92);
        const tc = T.tor(x, z).d;
        if (tc < 0.62) c.lerp(c2.setHex(COL.corridor), (1 - smooth(0.42, 0.62, tc)) * 0.9);
        if (y > HILL_H - 0.03) {
          const ds = Math.hypot((x - SHRINE.x) / 2.6, (z - SHRINE.z - 0.45) / 1.45);
          if (ds < 1) c.lerp(c2.setHex(COL.gravelW), (1 - smooth(0.82, 1, ds)) * 0.95);
        }
      }
      col[v * 3] = c.r; col[v * 3 + 1] = c.g; col[v * 3 + 2] = c.b;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    geo.setAttribute("glow", new THREE.BufferAttribute(new Float32Array(nx * nz), 1));

    const mesh = new THREE.Mesh(geo, skMat);
    mesh.userData.what = "isleground";
    mesh.name = "sk-terrain";
    root.add(mesh);
    return mesh;
  }

  // Broad basalt shoulders, with smaller stone courses along the garden levels.
  {
    const rand = mulberry(532),
      g = surface();
    function slab(x, z, y, w, h, d, angle, c, moss = false) {
      const ca = Math.cos(angle),
        sa = Math.sin(angle),
        tilt = rand() * 0.28 - 0.14;
      const profile = [
        [0, 0.89, 0.63],
        [0.12, 1, 0.78],
        [0.83, 0.98, 0.91],
        [0.97, 0.88, 1],
        [1, 0.65, 1],
      ];
      const roundness = 0.54 + rand() * 0.61;
      const square = (t) => Math.sign(t) * Math.abs(t) ** roundness;
      const rim = Array.from({ length: 10 }, (_, j) => {
        const a = ((j + 0.35) * Math.PI) / 5,
          k = 0.85 + rand() * 0.28;
        return [square(Math.sin(a)) * w * k, square(Math.cos(a)) * d * k];
      });
      let prev;
      for (const [t, r, k] of profile) {
        const row = rim.map(([u, v]) =>
          g.vertex(x + (ca * u - sa * v) * r, y + h * (t - 1) + tilt * u, z + (sa * u + ca * v) * r, moss && t > 0.93 ? 0x77a54d : c, k),
        );
        if (prev) g.strip(prev, row, true);
        prev = row;
      }
      const a = g.vertex(x, y, z, moss ? 0xa0cd5c : c);
      for (let j = 0; j < 10; j++) g.ix.push(a, prev[j], prev[(j + 1) % 10]);
    }
    const colors = [0x807779, 0x92857b, 0x756e71, 0x978d82, 0x827c7a];
    const tone = () => colors[Math.floor(rand() * colors.length)];
    const rim = makeLine(T.coastPoly);
    for (let s = 0; s < rim.L;) {
      const { x, z, tx, tz } = rim.at(s);
      const exposed = z < -1 || (x > 5 && z < 3);
      const w = 0.28 + rand() * (exposed ? 0.58 : 0.34);
      s += w * (exposed ? 1.35 : 1.65);
      if (beach(x, z) > 0.55 || T.stream(x, z).d < w + 0.25) continue;
      const a = Math.atan2(tz, tx),
        low = cape(x, z);
      const top = landH(x + tz * 0.43, z - tx * 0.43);
      let y = top + (exposed ? 0.15 : -0.1) - rand() * (exposed ? 0.45 : 0.69);
      if (low > 0.35) y = SY + 0.18 * rand();
      if (x > 1.7 && x < 2.5 && z > 4.8) y = 0.04 - 0.18 * rand();
      for (let j = 0; y > SY; j++) {
        const h = Math.min(0.35 + rand() * 0.85, y - SY + 0.14);
        const shift = 0.07 * j;
        slab(x - tz * shift, z + tx * shift, y, w, h, 0.24 + rand() * 0.23, a, tone(), !j && rand() < 0.48);
        y -= h * 0.9;
      }
      if (exposed && rand() < 0.6) {
        const rise = 0.15 + rand() * 1.05;
        slab(x - tz * 0.41, z + tx * 0.41, SY + rise, w * 0.72, rise + 0.16, 0.34, a, tone(), rise > 0.95);
      }
    }
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        for (let x = -5.4 + i * 1.06 + rand() * 0.4; x < 5.4 - i * 1.06;) {
          const w = 0.22 + rand() * 0.19,
            z = shelf(i, x);
          const y = ((i + (j + 1) / 3) * HILL_H) / 3;
          if (T.coastSD(x, z) < -0.26 && T.tor(x, z).d > 0.65 + w && Math.abs(x - FALL_X[i]) > 0.24 + w)
            slab(x, z + 0.025, y, w, 0.34, 0.18 + rand() * 0.09, Math.atan((shelf(i, x + 0.1) - shelf(i, x - 0.1)) * 5), tone(), j === 2 && rand() < 0.45);
          x += 1.82 * w;
        }
      }
    // Anchor the grass on either side of the inlet.
    slab(2.19, 5.26, -0.015, 0.39, 0.92, 0.29, -0.39, tone(), true);
    slab(2.38, 5.08, -0.35, 0.33, 0.64, 0.22, -0.54, tone());
    slab(4.89, 4.46, 0.01, 0.46, 0.94, 0.35, 0.48, tone(), true);
    // Outlying stacks, one carrying a small votive lantern.
    const stacks = [
      [3.84, 5.58, 0.37, 1.14],
      [5.86, 4.15, 0.32, 0.77],
      [-4.05, 5.49, 0.27, 0.53],
    ];
    for (const [x, z, r, h] of stacks) {
      slab(x, z, SY + h, r, h + 0.16, r * 0.88, rand(), tone(), true);
      slab(x + 0.18, z + 0.18, SY + 0.18, r * 1.04, 0.32, r, rand(), tone());
      slab(x - 0.16, z + 0.045, SY + h * 0.57, r * 0.84, h * 0.57 + 0.1, r, rand(), tone());
    }
    const [lx, lz, , lh] = stacks[0];
    const lamp = at(lx, SY + lh - 0.014, lz, -0.28, 0.8);
    halo(lamp.to(0, toro(lamp, L("small"), 1), 0), 0.64);
    // Small fans of shingle at the ends of the crescent.
    for (let i = 0; i < 25; i++) {
      const x = (i % 2 ? 2.96 : 4.13) + (rand() - 0.5) * 0.58;
      const z = 4.6 + 0.26 * (x - 3.55) ** 2 - rand() * 0.36;
      const r = 0.033 + rand() ** 3 * 0.092;
      slab(x, z, heightAt(x, z) + r * 0.38, r, r * 1.38, r * 0.77, rand() * 3, tone());
    }
    G0(L("ground"), g.mesh(), "keep");
  }
  /* ---------------- 浅水 + 白浪：沿真正的水线（按角度从外往里找）铺一圈 */
  if (!gardenPaint) {
    const N = 200, C0 = [0, -0.6], shore = [];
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
    const shallow = band(-0.1, 1.6, 0.7, 0, SY + 0.004, [0.62, 0.88, 0.84]);
    shallow.renderOrder = 1;
    const foam = band(-0.06, 0.16, 0.85, 0, SY + 0.012, [1, 1, 1]);
    foam.renderOrder = 2;
    updaters.push((t) => { foam.material.opacity = 0.75 + Math.sin(t * 1.3) * 0.2; foam.scale.setScalar(1 + Math.sin(t * 1.3) * 0.004); });
    nightFns.push((k) => { shallow.material.color.setRGB(1, 1, 1).lerp(_c.setHex(0x40508a), k); foam.material.color.setRGB(1, 1, 1).lerp(_c.setHex(0x8e9ccc), k); });
  }

  /* ---------------- 码头（栈桥）：从沙滩伸到 z ≈ 7.5 */
  PIER.y = SY + 0.4;
  PIER.z0 = 4.4;
  for (let z = 3.6; z < 6; z += 0.02) if (heightAt(PIER.x, z) < PIER.y - 0.03) { PIER.z0 = z; break; }
  {
    const Pg = G0, list = L("ground");
    const n = Math.round((PIER.z1 - PIER.z0 + 0.1) / 0.24);
    for (let i = 0; i < n; i++) {
      const z = PIER.z0 - 0.1 + (i + 0.5) * ((PIER.z1 - PIER.z0 + 0.1) / n);
      Pg(list, new THREE.BoxGeometry(0.8, 0.06, 0.21), i % 2 ? 0xc49a6b : 0xb88b5d, [PIER.x + (i % 3 - 1) * 0.012, PIER.y - 0.03, z], [0, (i % 2 - 0.5) * 0.03, 0]);
    }
    // 两边的纵梁 + 木桩
    for (const sx of [-1, 1]) {
      Pg(list, new THREE.BoxGeometry(0.06, 0.08, PIER.z1 - PIER.z0 + 0.1), 0x8f6a48, [PIER.x + sx * 0.4, PIER.y - 0.07, (PIER.z0 + PIER.z1) / 2]);
      for (let z = PIER.z0 + 0.45; z < PIER.z1 + 0.01; z += 0.85) {
        const zz = Math.min(z, PIER.z1 - 0.08);
        Pg(L("small"), new THREE.CylinderGeometry(0.055, 0.065, 1.5, 8), 0x8a6446, [PIER.x + sx * 0.43, PIER.y - 0.62, zz]);
      }
    }
    // 点击用的整块桥面（看不见、不画）：木板之间有缝，射线可能从缝里漏下去
    const hit = new THREE.Mesh(new THREE.BoxGeometry(PIER.half * 2 + 0.1, 0.04, PIER.z1 - PIER.z0 + 0.1), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.set(PIER.x, PIER.y - 0.02, (PIER.z0 + PIER.z1) / 2 - 0.05);
    hit.userData.what = "isleground";
    hit.name = "sk-pier-hit";
    root.add(hit);
    // 尽头两根系船柱 + 一盏柱灯
    for (const sx of [-1, 1]) G0(L("small"), new THREE.CylinderGeometry(0.06, 0.06, 0.3, 8), 0x7a5a40, [PIER.x + sx * 0.43, PIER.y + 0.12, PIER.z1 - 0.08]);
    const PL = at(PIER.x + 0.43, PIER.y, PIER.z1 - 1.1, 0, 1.42);
    const hy = andon(PL, L("small"));
    halo(PL.to(0, hy, 0), 0.9);
    block(PIER.x + 0.43, PIER.z1 - 1.1, 0.12);
  }
  const deckY = PIER.y;

  /* ---------------- 小溪 + 太鼓桥 */
  const streamPoly = T.stream.poly;
  // 桥的朝向：垂直于溪水
  {
    let best = 0, bd = 9;
    streamPoly.forEach(([x, z], i) => { const d = Math.hypot(x - BRIDGE_AT.x, z - BRIDGE_AT.z); if (d < bd) { bd = d; best = i; } });
    const [ax, az] = streamPoly[Math.max(0, best - 2)], [bx, bz] = streamPoly[Math.min(streamPoly.length - 1, best + 2)];
    const tx = bx - ax, tz = bz - az, tl = Math.hypot(tx, tz);
    const Sx = -tz / tl, Sz = tx / tl; // 桥长方向
    BRIDGE_AT.x = streamPoly[best][0]; BRIDGE_AT.z = streamPoly[best][1];
    BRIDGE_AT.rot = Math.atan2(-Sz, Sx);
    BRIDGE_AT.c = Math.cos(BRIDGE_AT.rot); BRIDGE_AT.s = Math.sin(BRIDGE_AT.rot);
  }
  const BR = BRIDGE_AT;
  const archY = (u) => BR.y0 + BR.arch * (1 - (u / BR.half) ** 2);
  {
    const P = at(BR.x, 0, BR.z, BR.rot), list = L("ground"), fine = L("groundFine");
    P.M.scale(new THREE.Vector3(1, 1, 1.96));
    // 桥面木板（沿拱）
    const NPL = detail ? 15 : 13;
    for (let i = 0; i < NPL; i++) {
      const u = -BR.half + ((i + 0.5) / NPL) * BR.half * 2, slope = Math.atan((-2 * BR.arch * u) / (BR.half * BR.half));
      if (detail) {
        const width = 2 * BR.half / (NPL * Math.cos(slope));
        const plank = beam(0.615, 0.052, width - 0.004, [0xd5a372, 0xc99866, 0xc38f5f, 0xd2a473][i % 4], 0.007).rotateY(Math.PI / 2);
        P(list, plank, "keep", [u, archY(u) - 0.025, 0], [0, 0, slope]);
        for (const s of [-1, 1]) P(fine, new THREE.CircleGeometry(0.009, 6), 0x795435, [u, archY(u) + 0.002, s * 0.245], [-Math.PI / 2, -slope, 0]);
      } else {
        P(list, new THREE.BoxGeometry(0.16, 0.05, 0.62), i % 2 ? 0xc89c6c : 0xbb8f60, [u, archY(u) - 0.025, 0], [0, 0, slope]);
      }
    }
    // 两侧的红拱梁（截面是拱形带子）
    for (const sz of [-1, 1]) {
      if (detail) {
        const rise = (x) => archY(Math.max(-BR.half, Math.min(BR.half, x)));
        const z = sz * 0.31;
        for (const [y, h, d, c, w] of [[-0.082, 0.15, 0.074, COL.redD, 2.02], [-0.009, 0.042, 0.078, COL.red, 2.02], [0.14, 0.034, 0.034, 0xc43f2f, 1.8], [0.308, 0.057, 0.063, COL.red, 1.83]]) {
          P(list, beam(w, h, d, c, 0.009, rise, 18), "keep", [0, y, z]);
        }
        for (let i = -3; i <= 3; i++) {
          const u = i * BR.half * 0.92 / 3, end = Math.abs(i) === 3;
          const profile = [[-0.075, 0.041], [0.014, 0.041], [0.024, 0.032], [0.263, 0.029], [0.276, 0.035], [0.337, 0.034]];
          if (end) profile.push([0.341, 0.051, COL.woodD], [0.36, 0.048, COL.woodD], [0.366, 0.036, COL.gold], [0.406, 0.048, COL.gold], [0.437, 0.029, COL.gold], [0.462, 0.002, COL.gold]);
          P(list, turned(8, profile, COL.red), "keep", [u, archY(u), z]);
        }
      } else {
        const sh = new THREE.Shape(), n = 16, ext = BR.half + 0.08;
        for (let i = 0; i <= n; i++) { const u = -ext + (2 * ext * i) / n; const y = archY(Math.max(-BR.half, Math.min(BR.half, u))) - 0.02; i ? sh.lineTo(u, y) : sh.moveTo(u, y); }
        for (let i = n; i >= 0; i--) { const u = -ext + (2 * ext * i) / n; sh.lineTo(u, archY(Math.max(-BR.half, Math.min(BR.half, u))) - 0.16); }
        const g = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false });
        P(list, g, COL.red, [0, 0, sz * 0.31 - 0.025]);
        // 栏杆：红柱子 + 金色宝珠头 + 扶手
        for (let i = 0; i <= 6; i++) {
          const u = -BR.half * 0.92 + (i / 6) * BR.half * 1.84;
          P(list, new THREE.CylinderGeometry(0.028, 0.03, 0.36, 7), COL.red, [u, archY(u) + 0.16, sz * 0.31]);
          if (i === 0 || i === 6) P(list, new THREE.SphereGeometry(0.045, 10, 8), COL.gold, [u, archY(u) + 0.37, sz * 0.31], 0, [1, 1.25, 1]);
        }
        const rail = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => { const u = -BR.half * 0.92 + (i / 8) * BR.half * 1.84; return new THREE.Vector3(u, archY(u) + 0.32, sz * 0.31); }));
        P(list, new THREE.TubeGeometry(rail, 20, 0.025, 6), COL.red);
        const rail2 = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => { const u = -BR.half * 0.92 + (i / 8) * BR.half * 1.84; return new THREE.Vector3(u, archY(u) + 0.15, sz * 0.31); }));
        P(fine, new THREE.TubeGeometry(rail2, 20, 0.014, 5), COL.redD);
      }
      // 水里的桥墩
      for (const u of [-0.45, 0.45]) P(list, new THREE.CylinderGeometry(0.04, 0.045, 0.5, 7), COL.woodD, [u, archY(u) - 0.35, sz * 0.24]);
    }
  }

  /* ---------------- 千本鸟居 + 石板参道 */
  {
    const n = 2, s0 = 0.4, s1 = T.TL - 1.96;
    for (let i = 0; i < n; i++) {
      const s = s0 + ((s1 - s0) * i) / (n - 1), p = T.tor.at(s), y = T.ramp(s);
      const ry = Math.atan2(p.tx, p.tz); // 局部 +z 顺着路
      const P = at(p.x, y, p.z, ry);
      P.M.scale(new THREE.Vector3(1.14, 1, 1));
      const height = 1.94 + (i === 0 ? 0.08 : 0);
      if (detail) gate(P, L("big"), height);
      else toriiParts(P, L("big"), 1.1, height);
      for (const sx of [-1, 1]) {
        const w = P.to(sx * 0.55, 0, 0);
        // Extend the footing down to the slope on the outside of the turn.
        const depth = 0.24 + Math.max(0, y - heightAt(w.x, w.z));
        G0(L("big"), new THREE.CylinderGeometry(0.124, 0.15, depth, 10), COL.stoneD,
          [w.x, y - depth / 2, w.z]);
        block(w.x, w.z, 0.13);
        contact(w.x, w.z, 0.24);
      }
    }
    const count = 22;
    for (let i = 0; i < count; i++) {
      // Fan each tread between the normal sections at its two ends.
      const a = T.tor.at((i * T.TL) / count),
        b = T.tor.at(((i + 1) * T.TL) / count);
      const y = T.ramp(((i + 0.5) * T.TL) / count);
      for (const side of [-1, 0, 1]) {
        const depth = T.TL / count,
          width = side ? 0.13 : 0.98;
        const g = beam(width, 0.32, depth, side ? 0xaca197 : i % 2 ? 0xcac3bb : 0xe3d7c7, 0.012);
        const pos = g.attributes.position;
        for (let j = 0; j < pos.count; j++) {
          const u = pos.getX(j) + side * 0.55,
            t = 0.5 + pos.getZ(j) / depth;
          pos.setXYZ(j, lerp(a.x + u * a.tz, b.x + u * b.tz, t), y + pos.getY(j) - (side ? 0.06 : 0.145), lerp(a.z - u * a.tx, b.z - u * b.tx, t));
        }
        g.computeVertexNormals();
        G0(L("ground"), g, "keep");
      }
    }
    const end = T.tor.at(T.TL);
    for (let z = end.z - 0.28; z > SHRINE.z + (shrine ? 1.7 : 0.95); z -= 0.28) {
      const x = lerp(end.x, SHRINE.x, clamp01((end.z - z) / 0.6));
      G0(L("ground"), new THREE.BoxGeometry(0.62, 0.05, 0.24), Math.round(z * 3.6) % 2 ? 0xe2dbd0 : 0xd2cabe, [x, HILL_H + 0.012, z]);
    }
  }

  /* ---------------- 神社（本殿）：入母屋顶 + 朱红柱子 + 白墙 + 注连绳 */
  const shrineSpots = { front: new THREE.Vector3(SHRINE.x, 0, SHRINE.z + 1.82) };
  const tagged = [], casters = new Set();
  if (shrine) {
    const base = new THREE.Vector3(SHRINE.x, HILL_H, SHRINE.z);
    for (const { geometry, matrix, map, paper } of shrine) {
      const mat = toon(0xffffff, { map });
      if (paper) {
        mat.onBeforeCompile = (sh) => {
          sh.uniforms.uGlow = U.glow;
          sh.fragmentShader = "uniform float uGlow;\n" + sh.fragmentShader.replace(
            "vec3 totalEmissiveRadiance = emissive;",
            "vec3 totalEmissiveRadiance = emissive + vec3(1.85, 0.71, 0.16) * uGlow;");
        };
        mat.customProgramCacheKey = () => "sk3_shrine";
      }
      // Add 32 cm to the 0.958 m door, keeping the plinth and total roof height.
      const shell = geometry.clone();
      // Decode packed shorts before applying the GLB's world transform.
      for (const key of ["position", "normal"]) {
        const source = geometry.attributes[key];
        const values = new THREE.BufferAttribute(new Float32Array(source.count * 3), 3);
        for (let i = 0; i < source.count; i++) values.setXYZ(i, source.getX(i), source.getY(i), source.getZ(i));
        shell.setAttribute(key, values);
      }
      shell.applyMatrix4(matrix);
      const pos = shell.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        pos.setY(i, y + 0.32 * clamp01((y - 0.47) / 0.96) - 0.32 * clamp01((y - 1.65) / 1.65));
      }
      shell.computeBoundingSphere();
      const mesh = new THREE.Mesh(shell, mat);
      mesh.position.add(base);
      mesh.name = paper ? "sk3_shrine_paper" : "sk3_shrine";
      if (!paper) casters.add(mesh);
      mesh.userData.what = "sk:shrine";
      root.add(mesh);
      tagged.push(mesh);
    }
    for (const s of [-1, 1]) {
      halo(new THREE.Vector3(base.x + s * 0.73, base.y + 1.23, base.z + 0.91), 1.32);
      halo(new THREE.Vector3(base.x + s * 1.13, base.y + 1.47, base.z + 1.14), 0.76);
    }
    // Keep walkers off the raised terrace, leaving the stair approach free.
    for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) {
      block(base.x + i * 0.48, base.z - 0.12 + j * 0.53, 0.451);
    }
  } else {
    const y0 = heightAt(SHRINE.x, SHRINE.z);
    const P = at(SHRINE.x, y0, SHRINE.z), M = L("shrine"), F = L("shrineFine");
    P.M.scale(new THREE.Vector3(1.19, 1.0, 1.06));
    P(M, new THREE.BoxGeometry(2.0, 0.5, 1.7), 0xd6cfc3, [0, -0.09, 0]); // 石台
    board(P, M, 2.08, 0.05, 1.78, 0xc4bcb0, [0, 0.165, 0]);
    for (const [x, z] of [[-0.7, -0.55], [0.7, -0.55], [-0.7, 0.55], [0.7, 0.55], [0, -0.55], [0, 0.55]]) P(M, new THREE.BoxGeometry(0.08, 0.22, 0.08), COL.woodD, [x, 0.29, z]);
    P(M, new THREE.BoxGeometry(1.62, 0.08, 1.36), COL.wood, [0, 0.42, 0]); // 地板
    if (detail) porch(P, M, 1.62, 0.32, 0.43, 0.8, 13);
    else P(M, new THREE.BoxGeometry(1.62, 0.06, 0.32), 0xb88a5e, [0, 0.43, 0.8]); // 前廊
    for (let i = 0; i < 3; i++) board(P, M, 0.62, 0.06, 0.13, 0xb88a5e, [0, 0.2 + i * 0.075, 1.12 - i * 0.1]); // 木台阶
    for (const sx of [-1, 1]) P(M, new THREE.BoxGeometry(0.05, 0.3, 0.36), COL.red, [sx * 0.33, 0.33, 1.02], [0.55, 0, 0]); // 台阶扶手（斜）
    // 柱子 + 白墙
    for (const [x, z] of [[-0.72, -0.56], [0.72, -0.56], [-0.72, 0.56], [0.72, 0.56], [-0.24, 0.56], [0.24, 0.56], [-0.72, 0], [0.72, 0]]) {
      if (detail) {
        P(M, turned(10, [[0.45, 0.071], [0.50, 0.07], [0.51, 0.054, COL.gold], [0.525, 0.054, COL.redD], [0.61, 0.052, COL.red], [1.14, 0.05, COL.red], [1.27, 0.05, COL.redD]], 0x644035), "keep", [x, 0, z]);
        board(P, M, 0.136, 0.045, 0.13, COL.redD, [x, 1.248, z]);
        board(P, M, 0.103, 0.052, 0.24, COL.red, [x, 1.292, z]);
        P(F, new THREE.BoxGeometry(0.074, 0.036, 0.012), COL.hinoki, [x, 1.292, z + Math.sign(z) * 0.121]);
      } else P(M, new THREE.CylinderGeometry(0.05, 0.052, 0.96, 10), COL.red, [x, 0.92, z]);
    }
    if (detail) {
      for (const z of [-0.55, 0.55]) board(P, M, 1.53, 0.044, 0.061, COL.redD, [0, 0.485, z]);
      for (const x of [-0.48, 0.48]) for (const k of [-1, 1]) P(F, new THREE.BoxGeometry(0.012, 0.224, 0.018), COL.redD, [x + k * 0.04, 0.9, 0.547]);
    }
    P(M, new THREE.BoxGeometry(1.4, 0.82, 1.06), COL.white, [0, 0.86, -0.02]);
    // 正面的格子门（深色木格）
    P(M, new THREE.BoxGeometry(0.42, 0.6, 0.03), 0x7a4a36, [0, 0.78, 0.52]);
    for (let i = -2; i <= 2; i++) P(F, new THREE.BoxGeometry(0.018, 0.58, 0.04), 0x4a2f25, [i * 0.08, 0.78, 0.53]);
    for (let j = 0; j < 4; j++) P(F, new THREE.BoxGeometry(0.41, 0.016, 0.04), 0x4a2f25, [0, 0.54 + j * 0.16, 0.53]);
    // 两侧的窗格（白底红框）
    for (const sx of [-1, 1]) { P(M, new THREE.BoxGeometry(0.3, 0.3, 0.03), COL.red, [sx * 0.48, 0.9, 0.52]); P(M, new THREE.BoxGeometry(0.22, 0.22, 0.035), COL.paper, [sx * 0.48, 0.9, 0.525], 0, 1, 0.7); }
    // 长押（红横梁）+ 斗栱（柱头上的金色小方块）
    board(P, M, 1.56, 0.07, 0.08, COL.red, [0, 1.3, 0.56]);
    board(P, M, 1.56, 0.07, 0.08, COL.red, [0, 1.3, -0.56]);
    for (const sx of [-1, 1]) P(M, new THREE.BoxGeometry(0.08, 0.07, 1.2), COL.red, [sx * 0.72, 1.3, 0]);
    for (const [x, z] of [[-0.72, -0.56], [0.72, -0.56], [-0.72, 0.56], [0.72, 0.56], [-0.24, 0.56], [0.24, 0.56]]) P(M, new THREE.BoxGeometry(0.11, 0.08, 0.11), COL.gold, [x, 1.38, z]);
    // 屋顶：桧皮葺（深棕，檐口一圈浅色），四角起翘
    if (detail) {
      templeRoof(P, M, F, false);
    } else {
      const RY = 1.42;
      const top = irimoyaParts(P, M, { y: RY, A: 1.14, B: 1.0, H: 0.44, curl: 0.15, sori: 1.7, th: 0.1, B2: 0.62, H2: 0.5, L2: 1.44, steps: 6, cols: [COL.cypress, 0x734f42, COL.cypressL, 0x8c5a44], panel: COL.white });
      for (const sx of [-1, 1]) P(M, new THREE.BoxGeometry(0.04, 0.05, 1.0), COL.gold, [sx * 0.7, top - 0.5 + 0.03, 0]); // 山花下面的金边
      P(M, new THREE.BoxGeometry(1.62, 0.1, 0.13), 0x4e362c, [0, top + 0.02, 0]); // 屋脊
      // 千木（两头交叉的木板）+ 坚鱼木（屋脊上的三根小圆木）
      for (const sx of [-1, 1]) for (const k of [-1, 1]) P(M, new THREE.BoxGeometry(0.05, 0.34, 0.045), 0x4e362c, [sx * 0.77, top + 0.15, k * 0.06], [k * 0.5, 0, 0]);
      for (const x of [-0.4, 0, 0.4]) P(M, new THREE.CylinderGeometry(0.045, 0.045, 0.2, 8), 0x4e362c, [x, top + 0.1, 0], [Math.PI / 2, 0, 0]);
      for (const x of [-0.4, 0, 0.4]) for (const k of [-1, 1]) P(M, new THREE.CylinderGeometry(0.047, 0.047, 0.025, 8), COL.gold, [x, top + 0.1, k * 0.1], [Math.PI / 2, 0, 0]);
    }
    // 注连绳（粗草绳）+ 纸垂（白色闪电形纸条）
    const rope = new THREE.CatmullRomCurve3([[-0.62, 1.2], [-0.3, 1.11], [0, 1.09], [0.3, 1.11], [0.62, 1.2]].map(([x, y]) => new THREE.Vector3(x, y, 0.66)));
    P(M, new THREE.TubeGeometry(rope, 24, 0.04, 8), (x) => (Math.floor(x * 14) % 2 ? COL.straw : 0xd3bb78));
    for (const x of [-0.42, -0.14, 0.14, 0.42]) {
      const yy = rope.getPoint(clamp01((x + 0.62) / 1.24)).y - 0.04;
      for (let k = 0; k < 4; k++) P(F, new THREE.BoxGeometry(0.055, 0.06, 0.008), 0xffffff, [x + (k % 2 ? 0.025 : -0.005), yy - 0.035 - k * 0.055, 0.69], [0, 0, k % 2 ? -0.3 : 0.3]);
    }
    // 铃铛 + 红白铃绳；香油钱箱
    P(M, new THREE.SphereGeometry(0.075, 12, 9), COL.gold, [0, 1.24, 0.8]);
    P(F, new THREE.CylinderGeometry(0.022, 0.022, 0.62, 6, 10), (x, y) => (Math.floor(y * 16 + 20) % 2 ? 0xe8473a : 0xffffff), [0, 0.86, 0.82]);
    board(P, M, 0.5, 0.24, 0.26, 0x7a4a36, [0, 0.29, 1.35]);
    P(M, new THREE.BoxGeometry(0.54, 0.03, 0.3), 0x5a3626, [0, 0.42, 1.35]);
    for (let i = -2; i <= 2; i++) P(F, new THREE.BoxGeometry(0.03, 0.012, 0.24), 0x3a2418, [i * 0.09, 0.44, 1.35]);
    P(F, new THREE.BoxGeometry(0.28, 0.06, 0.005), 0xffffff, [0, 0.33, 1.482]);
    if (detail) {
      for (const x of [-0.225, 0.225]) board(P, M, 0.044, 0.245, 0.03, COL.wood, [x, 0.29, 1.478]);
      board(P, M, 0.54, 0.036, 0.288, 0x956342, [0, 0.204, 1.35]);
      for (const s of [-1, 1]) board(P, F, 0.45, 0.016, 0.02, 0x845235, [s * 0.477, 0.687, 0.536]);
    }
    // The fallback lattice door also needs 1.28 m of clearance.
    for (const g of [...M, ...F]) {
      const p = g.attributes.position;
      for (let i=0; i<p.count; i++) {
        const y=p.getY(i);
        p.setY(i,y+0.68*clamp01((y-y0-0.48)/0.6));
      }
    }
    // 屋檐下两个白灯笼
    for (const sx of [-1, 1]) { lantern(P, M, sx * 0.62, 1.75, 0.82, 0.85, 0xfff2dc, 2.02); halo(P.to(sx * 0.62, 1.75, 0.82), 0.75); }
    block(SHRINE.x, SHRINE.z, 1.02);
    block(SHRINE.x - 0.55, SHRINE.z + 0.35, 0.75);
    block(SHRINE.x + 0.55, SHRINE.z + 0.35, 0.75);
    block(SHRINE.x, SHRINE.z + 1.32, 0.3); // 钱箱
  }

  /* ---------------- 山顶：狛犬、石灯笼、求签处、绑签架、绘马架 */
  {
    const Y = HILL_H;
    // 狛犬：一左一右朝着参道
    for (const side of [-1, 1]) {
      const x = SHRINE.x + side * (shrine ? 0.84 : 0.78);
      const z = shrine ? SHRINE.z + 1.122 : -3.72, ry = -side * (shrine ? 0.16 : 0.9);
      const P = at(x, shrine ? Y + 0.25 : heightAt(x, z), z, ry, shrine ? 0.75 : 1), B = L("big");
      if (models?.sk2_komainu) {
        P(B, models.sk2_komainu, "keep");
      } else {
        P(B, new THREE.BoxGeometry(0.34, 0.26, 0.34), COL.stoneD, [0, 0.13, 0]);
        P(B, new THREE.BoxGeometry(0.38, 0.05, 0.38), 0xc4bcb0, [0, 0.285, 0]);
        P(B, new THREE.SphereGeometry(0.13, 10, 7), COL.stone, [0, 0.42, -0.03], 0, [1, 1.1, 1.15]);
        P(B, new THREE.SphereGeometry(0.13, 10, 7), 0xc2baae, [0, 0.62, 0.0], 0, [1.12, 1.05, 0.85]); // 鬃毛
        P(B, new THREE.SphereGeometry(0.1, 10, 7), COL.stone, [0, 0.63, 0.07]);
        P(B, new THREE.SphereGeometry(0.05, 8, 6), 0xdad3c9, [0, 0.6, 0.16], 0, [1.2, 0.9, 1]); // 鼻子
        for (const sx of [-1, 1]) {
          P(B, new THREE.SphereGeometry(0.035, 8, 6), 0xc2baae, [sx * 0.08, 0.72, 0.03]); // 耳
          P(B, new THREE.CylinderGeometry(0.035, 0.04, 0.18, 7), COL.stone, [sx * 0.07, 0.38, 0.1]); // 前腿
          P(L("small"), new THREE.SphereGeometry(0.018, 6, 4), 0x3a2a25, [sx * 0.045, 0.66, 0.155]); // 眼
        }
        P(B, new THREE.SphereGeometry(0.07, 8, 6), 0xc2baae, [0, 0.55, -0.17]); // 尾巴卷
      }
      block(x, z, 0.24);
    }
    // 神社前一对石灯笼
    for (const side of [-1, 1]) {
      const x = SHRINE.x + side * (shrine ? 1.36 : 1.25);
      const z = shrine ? -4.01 : -4.25, P = at(x, shrine ? Y + 0.25 : heightAt(x, z), z, 0, shrine ? 0.79 : 1.15);
      const hy = toro(P, L("big"), 1);
      halo(P.to(0, hy, 0), 0.8);
      block(x, z, 0.22);
    }
    // 求签处：架子上一个红色六角签筒
    const OM = { x: shrine ? -2.22 : -2.0, z: -3.9 };
    {
      const P = at(OM.x, heightAt(OM.x, OM.z), OM.z, 0.15), M = L("omikuji"), F = L("omikujiFine");
      for (const [x, z] of [[-0.18, -0.12], [0.18, -0.12], [-0.18, 0.12], [0.18, 0.12]]) P(M, new THREE.BoxGeometry(0.05, 0.52, 0.05), COL.woodD, [x, 0.26, z]);
      P(M, new THREE.BoxGeometry(0.48, 0.06, 0.36), COL.wood, [0, 0.54, 0]);
      P(M, new THREE.CylinderGeometry(0.12, 0.12, 0.34, 6), COL.redD, [0, 0.74, 0]);
      P(M, new THREE.CylinderGeometry(0.125, 0.125, 0.03, 6), COL.gold, [0, 0.92, 0]);
      P(F, new THREE.CylinderGeometry(0.02, 0.02, 0.01, 8), 0x2a1a14, [0, 0.94, 0]);
      P(F, new THREE.BoxGeometry(0.11, 0.2, 0.005), 0xffffff, [0, 0.75, 0.106]);
      P(F, new THREE.BoxGeometry(0.06, 0.012, 0.006), 0xe8473a, [0, 0.8, 0.11]);
      P(F, new THREE.BoxGeometry(0.06, 0.012, 0.006), 0x2a1a14, [0, 0.72, 0.11]);
      // 小招牌
      P(M, new THREE.BoxGeometry(0.03, 0.4, 0.03), COL.woodD, [0.3, 0.2, 0.1]);
      P(M, new THREE.BoxGeometry(0.2, 0.26, 0.02), COL.white, [0.3, 0.52, 0.1]);
      P(F, new THREE.BoxGeometry(0.04, 0.16, 0.006), 0xe8473a, [0.3, 0.52, 0.112]);
      block(OM.x, OM.z, 0.32);
    }
    // 绑签的绳架（神签不好就系在这儿）
    const RK = { x: -2.45, z: -4.65, ry: 0.55 };
    const slotsOmi = [];
    {
      const P = at(RK.x, heightAt(RK.x, RK.z), RK.z, RK.ry), M = L("omikuji");
      for (const sx of [-1, 1]) { P(M, new THREE.CylinderGeometry(0.04, 0.045, 1.0, 8), COL.woodD, [sx * 0.45, 0.5, 0]); P(M, new THREE.SphereGeometry(0.05, 8, 6), COL.woodD, [sx * 0.45, 1.02, 0]); }
      P(M, new THREE.BoxGeometry(1.02, 0.05, 0.06), COL.woodD, [0, 0.96, 0]);
      for (const y of [0.52, 0.7, 0.86]) P(M, new THREE.CylinderGeometry(0.013, 0.013, 0.9, 5), COL.straw, [0, y, 0], [0, 0, Math.PI / 2]);
      for (let i = 0; i < 10; i++) { const row = i % 3, k = Math.floor(i / 3); slotsOmi.push(P.to(-0.34 + k * 0.22 + row * 0.07, [0.52, 0.7, 0.86][row] - 0.035, 0.012)); }
      block(RK.x + Math.cos(RK.ry) * 0.42, RK.z - Math.sin(RK.ry) * 0.42, 0.14);
      block(RK.x - Math.cos(RK.ry) * 0.42, RK.z + Math.sin(RK.ry) * 0.42, 0.14);
      block(RK.x, RK.z, 0.18);
    }
    shrineSpots.omikuji = new THREE.Vector3(OM.x + 0.08, 0, OM.z + 0.55);
    shrineSpots.slotsOmi = slotsOmi;
    // 绘马架：两根柱子 + 两道横木 + 小屋顶
    const EM = { x: shrine ? 2.32 : 1.95, z: shrine ? -3.88 : -4.0 };
    const slotsEma = [];
    {
      const P = at(EM.x, heightAt(EM.x, EM.z), EM.z, -0.15), M = L("ema");
      for (const sx of [-1, 1]) { P(M, new THREE.BoxGeometry(0.07, 1.12, 0.07), COL.woodD, [sx * 0.48, 0.56, 0]); P(M, new THREE.BoxGeometry(0.14, 0.06, 0.14), COL.stoneD, [sx * 0.48, 0.03, 0]); }
      for (const y of [0.58, 0.88]) P(M, new THREE.BoxGeometry(1.06, 0.045, 0.05), COL.wood, [0, y, 0]);
      P(M, gableRoof(0.24, 0.14, 1.24, { th: 0.04 }), (x, y, z, ny) => (ny < -0.3 ? COL.woodD : COL.cypress), [0, 1.12, 0]);
      P(M, new THREE.BoxGeometry(1.26, 0.05, 0.06), 0x4e362c, [0, 1.26, 0]);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) slotsEma.push({ p: P.to(-0.4 + i * 0.16, [0.88, 0.58][r] - 0.085, 0.05), ry: -0.15 });
      block(EM.x + 0.46, EM.z + 0.07, 0.14);
      block(EM.x - 0.46, EM.z - 0.07, 0.14);
      block(EM.x, EM.z, 0.2);
    }
    shrineSpots.ema = new THREE.Vector3(EM.x - (shrine ? 0.29 : 0.06), 0, EM.z + 0.48);
    shrineSpots.slotsEma = slotsEma;
  }

  /* ---------------- 茶屋：抬高的木地板 + 缘侧 + 障子 + 暖帘 + 瓦顶；旁边枯山水、踏脚石、蹲踞 */
  const teaSpots = {};
  {
    const P = at(TEA.x, 0, TEA.z, TEA.rot, 1.27), M = L("tea"), F = L("teaFine");
    const W = 2.1, D = 1.4, FY = 0.32, WH = 1.18;
    // 柱础 + 地板下面一圈深色
    for (const x of [-1.05, -0.35, 0.35, 1.05]) for (const z of [-0.7, 0.7]) P(M, new THREE.SphereGeometry(0.09, 8, 6), COL.stoneD, [x, 0.02, z], 0, [1, 0.5, 1]);
    P(M, new THREE.BoxGeometry(W - 0.06, FY - 0.06, D - 0.06), 0x5a4436, [0, FY / 2 - 0.02, 0]);
    P(M, new THREE.BoxGeometry(W + 0.04, 0.07, D + 0.04), COL.wood, [0, FY - 0.035, 0]);
    // 缘侧（前面的木廊）：一条条木板
    if (detail) porch(P, M, W + 0.14, 0.5, FY - 0.04, D / 2 + 0.25, 17);
    else P(M, new THREE.BoxGeometry(W + 0.14, 0.06, 0.5, 16, 1, 1), { face: (x) => (Math.floor((x + 2) * 7) % 2 ? 0xd2a877 : 0xc39a6a) }, [0, FY - 0.04, D / 2 + 0.25]);
    for (const x of [-1.0, 0, 1.0]) board(P, M, 0.06, FY - 0.07, 0.06, COL.woodD, [x, (FY - 0.07) / 2, D / 2 + 0.44]);
    // 柱子 + 横梁
    for (const x of [-1.05, -0.35, 0.35, 1.05]) for (const z of [-0.7, 0.7]) board(P, M, 0.075, WH + 0.2, 0.075, COL.woodD, [x, FY + (WH + 0.2) / 2, z]);
    for (const x of [-1.05, 1.05]) board(P, M, 0.075, WH + 0.2, 0.075, COL.woodD, [x, FY + (WH + 0.2) / 2, 0]);
    P(M, new THREE.BoxGeometry(W + 0.06, 0.07, 0.08), COL.woodD, [0, FY + WH + 0.02, D / 2]); // 鸭居
    P(M, new THREE.BoxGeometry(W + 0.06, 0.06, 0.08), COL.woodD, [0, FY + WH + 0.2, D / 2]);
    if (detail) {
      for (const x of [-1, 0, 1]) P(M, turned(8, [[-0.04, 0.093], [0.053, 0.085], [0.069, 0.053], [0.07, 0.02]], COL.stoneD), "keep", [x, 0, 1.14]);
      board(P, M, 2.19, 0.046, 0.054, 0x805338, [0, 0.334, 0.733]);
      board(P, M, 2.17, 0.086, 0.094, 0x744b34, [0, 1.57, 0.72]);
      for (const x of [-1.05, -0.35, 0.35, 1.05]) {
        board(P, M, 0.113, 0.062, 0.16, COL.wood, [x, 1.497, 0.713]);
        board(P, M, 0.079, 0.085, 0.42, COL.woodD, [x, 1.568, 0.82]);
      }
    }
    // 正面：障子（米白纸 + 深色木格）；中间一扇拉开了，挂着暖帘
    const paneX = [-0.78, -0.26, 0.26, 0.78];
    paneX.forEach((x, i) => {
      if (i === 2) return; // 开着的那扇（滑到右边那扇后面）
      if (detail) {
        const z = D / 2 + (i === 3 ? 0.035 : 0);
        // 障子纸微微内凹，框边暖灰
        const paper = surface();
        let prev;
        for (const v of [0, 0.045, 0.20, 0.5, 0.89, 0.96, 1]) {
          const row = [-0.252, -0.214, 0, 0.214, 0.252].map(u => paper.vertex(x + u, FY + v * WH, z - 0.018, COL.paper, 1 - 0.25 * (Math.abs(u) / 0.252) ** 10 - 0.2 * Math.abs(2 * v - 1) ** 8));
          if (prev) paper.strip(prev, row);
          prev = row;
        }
        P(M, paper.mesh(), "keep", [0, 0, 0], 0, 1, 0.75);
        board(P, F, 0.49, 0.087, 0.036, 0x8d5f40, [x, FY + 0.076, z]);
        for (const side of [-1, 1]) P(F, new THREE.BoxGeometry(0.013, 0.96, 0.025), COL.wood, [x + 0.221 * side, FY + 0.6, z + 0.007]);
      } else P(M, new THREE.BoxGeometry(0.5, WH - 0.04, 0.03), COL.paper, [x, FY + WH / 2, D / 2 - 0.02 + (i === 3 ? 0.035 : 0)], 0, 1, 0.75);
      P(F, new THREE.BoxGeometry(0.52, 0.035, 0.045), COL.woodD, [x, FY + 0.03, D / 2 - 0.01 + (i === 3 ? 0.035 : 0)]);
      for (const k of [-1, 1]) P(F, new THREE.BoxGeometry(0.03, WH - 0.04, 0.045), COL.woodD, [x + k * 0.245, FY + WH / 2, D / 2 - 0.01 + (i === 3 ? 0.035 : 0)]);
      for (let k = 1; k < 3; k++) P(F, new THREE.BoxGeometry(0.014, WH - 0.1, 0.04), 0x6b4b38, [x - 0.25 + k * 0.167, FY + WH / 2, D / 2 - 0.005 + (i === 3 ? 0.035 : 0)]);
      for (let k = 1; k < 6; k++) P(F, new THREE.BoxGeometry(0.48, 0.014, 0.04), 0x6b4b38, [x, FY + k * (WH / 6), D / 2 - 0.005 + (i === 3 ? 0.035 : 0)]);
    });
    P(M, new THREE.BoxGeometry(0.5, WH - 0.04, 0.03), 0x4a3a30, [0.26, FY + WH / 2, D / 2 - 0.12]); // 门里面暗暗的
    P(M, new THREE.BoxGeometry(0.44, 0.04, 0.42), 0xd7c48a, [0.26, FY + 0.01, D / 2 - 0.3]); // 榻榻米一角
    // 暖帘（藏青，三片，中间一个白圆家纹）
    for (let k = -1; k <= 1; k++) P(M, new THREE.BoxGeometry(0.155, 0.178, 0.012), COL.indigo, [0.26 + k * 0.165, FY + WH - 0.089, D / 2 + 0.035], [0, 0, k * -0.03]);
    P(F, new THREE.CylinderGeometry(0.05, 0.05, 0.006, 14), 0xffffff, [0.26, FY + WH - 0.091, D / 2 + 0.043], [Math.PI / 2, 0, 0]);
    P(M, new THREE.CylinderGeometry(0.012, 0.012, 0.56, 5), COL.woodD, [0.26, FY + WH + 0.0, D / 2 + 0.035], [0, 0, Math.PI / 2]);
    // 侧墙 / 后墙：土墙 + 下面一截木护板；右侧墙上一个圆窗（茶室的"丸窓"）
    for (const sx of [-1, 1]) {
      P(M, new THREE.BoxGeometry(0.03, WH, D - 0.08), COL.plaster, [sx * (W / 2 - 0.02), FY + WH / 2, 0]);
      P(M, new THREE.BoxGeometry(0.04, 0.34, D - 0.06), 0x8a6447, [sx * (W / 2 - 0.01), FY + 0.17, 0]);
    }
    P(M, new THREE.BoxGeometry(W - 0.08, WH, 0.03), COL.plaster, [0, FY + WH / 2, -D / 2 + 0.02]);
    P(M, new THREE.BoxGeometry(W - 0.06, 0.34, 0.04), 0x8a6447, [0, FY + 0.17, -D / 2 + 0.01]);
    P(M, new THREE.CylinderGeometry(0.24, 0.24, 0.04, 22), COL.paper, [W / 2 + 0.005, FY + 0.72, 0.05], [0, 0, Math.PI / 2], 1, 0.9);
    P(M, new THREE.TorusGeometry(0.25, 0.03, 6, 24), COL.woodD, [W / 2 + 0.02, FY + 0.72, 0.05], [0, Math.PI / 2, 0]);
    for (const k of [-1, 0, 1]) P(F, new THREE.BoxGeometry(0.012, 0.46 * Math.sqrt(1 - (k * 0.33) ** 2), 0.014), 0x8f8a55, [W / 2 + 0.03, FY + 0.72, 0.05 + k * 0.12]);
    // 屋顶：瓦葺（灰蓝，一列列瓦垄）+ 歇山的山花 + 屋脊和鬼瓦
    if (detail) {
      templeRoof(P, M, F, true);
    } else {
      const RY = FY + WH + 0.24;
      const top = irimoyaParts(P, M, { y: RY, A: W / 2 + 0.42, B: D / 2 + 0.66, H: 0.5, curl: 0.11, sori: 1.55, th: 0.07, n: 14, B2: 0.8, H2: 0.55, L2: W - 0.1, steps: 10, cols: [COL.tile, COL.tileL, COL.tileD, 0x4a3a30], panel: COL.plaster });
      for (const sx of [-1, 1]) for (const k of [0.25, 0.5]) P(F, new THREE.BoxGeometry(0.012, 0.012, 0.8 * 1.5 * (1 - k)), COL.woodD, [sx * ((W - 0.1) / 2 - 0.025), top - 0.55 + 0.55 * k * 0.9, 0]); // 山花上的木格
      P(M, new THREE.BoxGeometry(W + 0.06, 0.12, 0.16), COL.tileD, [0, top + 0.01, 0]);
      for (const sx of [-1, 1]) P(M, new THREE.BoxGeometry(0.14, 0.22, 0.2), COL.tileD, [sx * (W / 2 + 0.04), top + 0.06, 0]);
    }
    // 屋檐下的提灯
    lantern(P, M, -1.0, FY + WH - 0.05, D / 2 + 0.42, 0.9, 0xe8473a, 1.67);
    halo(P.to(-1.0, FY + WH - 0.05, D / 2 + 0.42), 0.8, 0xffa860);
    // 门口的大踏脚石（脱鞋石）
    P(L("ground"), new THREE.CylinderGeometry(0.26, 0.28, 0.14, 12), 0xc7bfb2, [0.26, 0.06, D / 2 + 0.72], 0, [1, 1, 0.7]);
    // 碰撞：主体 + 缘侧
    for (const [x, z, r] of [[-0.62, 0.1, 0.98], [0.62, 0.1, 0.98], [0, 0.5, 0.82]]) { const w = P.to(x, 0, z); block(w.x, w.z, r); }
    teaSpots.door = P.to(0.26, 0, D / 2 + 1.12);
    teaSpots.tanuki = P.to(1.4, 0, D / 2 + 0.17);
    // 蹲踞（洗手的石钵 + 竹水管）放在茶屋右前方
    const TP = at(...(() => { const w = P.to(1.55, 0, 0.0); return [w.x, heightAt(w.x, w.z), w.z]; })(), TEA.rot);
    TP(L("big"), softRock(0.2, 7, 0.8), COL.stoneD, [0, 0.1, 0]);
    TP(L("small"), new THREE.CylinderGeometry(0.1, 0.1, 0.02, 14), 0x4f9fb0, [0, 0.245, 0]);
    TP(L("small"), new THREE.CylinderGeometry(0.025, 0.025, 0.5, 7), 0x9fbf6a, [0.22, 0.4, -0.05], [0, 0, 0.0]);
    TP(L("small"), new THREE.CylinderGeometry(0.02, 0.02, 0.36, 7), 0x9fbf6a, [0.06, 0.62, -0.05], [0, 0, Math.PI / 2 - 0.15]);
    TP(L("small"), new THREE.SphereGeometry(0.035, 6, 4), 0x3a2a22, [0.22, 0.62, -0.05]);
    { const w = TP.to(0, 0, 0); block(w.x, w.z, 0.3); }
  }
  // 茶屋前面的踏脚石：太鼓桥西头 → 茶屋门口
  {
    const ends = [-1, 1].map((k) => new THREE.Vector3(k * (BR.half + 0.22), 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), BR.rot).add(new THREE.Vector3(BR.x, 0, BR.z)));
    const bw = ends[0].x < ends[1].x ? ends[0] : ends[1];
    const pts = [[bw.x, bw.z], [bw.x - 0.25, bw.z - 0.75], [-3.15, 0.9], [teaSpots.door.x + 0.05, teaSpots.door.z + 0.15]];
    let si = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1], Ln = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(Ln / 0.32));
      for (let k = 0; k < n; k++) {
        const t = k / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t, side = si % 2 ? 1 : -1, ox = (-(bz - az) / Ln) * side * 0.07, oz = ((bx - ax) / Ln) * side * 0.07;
        const r = 0.13 + ((si * 37) % 10) / 170;
        G0(L("ground"), new THREE.CylinderGeometry(r, r * 1.06, 0.05, 11), [0xe2dacd, 0xd5ccbe, 0xeae3d8][si % 3], [x + ox, heightAt(x + ox, z + oz) + 0.012, z + oz], si * 1.3, [1, 1, 0.8]);
        si++;
      }
    }
  }

  /* ---------------- 枯山水：白砂 + 三块石头 + 围着石头的同心纹 + 直纹 */
  {
    const P = at(ZEN.x, 0, ZEN.z, ZEN.rot), M = L("small"), F = L("flat");
    const hw = ZEN.w / 2, hd = ZEN.d / 2;
    P(M, new THREE.BoxGeometry(ZEN.w, 0.05, ZEN.d), 0xf3ecdc, [0, 0.025, 0]);
    for (const sz of [-1, 1]) P(M, new THREE.BoxGeometry(ZEN.w + 0.12, 0.09, 0.06), 0x9c958a, [0, 0.045, sz * (hd + 0.03)]);
    for (const sx of [-1, 1]) P(M, new THREE.BoxGeometry(0.06, 0.09, ZEN.d), 0x9c958a, [sx * (hw + 0.03), 0.045, 0]);
    const rocks = [[-0.38, -0.12, 0.2, 1.1], [0.24, 0.2, 0.13, 0.9], [0.5, -0.26, 0.09, 0.8]];
    rocks.forEach(([x, z, r, sq], i) => {
      P(L("big"), softRock(r, 11 + i, sq), [0xa39b90, 0x948c82, 0xb0a89c][i], [x, 0.05 + r * sq * 0.45, z], i * 1.7);
      P(M, new THREE.SphereGeometry(r * 1.25, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0x7fb765, [x, 0.035, z], 0, [1, 0.25, 1]); // 石脚的苔
      if (!gardenPaint) for (let k = 1; k <= 3; k++) {
        const R = r * 1.25 + k * 0.07;
        P(F, new THREE.TorusGeometry(R, 0.012, 3, 30), 0xe4dac4, [x, 0.052, z], [Math.PI / 2, 0, 0], [1, 1, 0.6]);
      }
    });
    if (!gardenPaint) for (let z = -hd + 0.06; z < hd - 0.03; z += 0.07) {
      // 一条直纹，碰到石头的同心纹就断开
      let segs = [[-hw + 0.04, hw - 0.04]];
      for (const [x, rz, r] of rocks) {
        const R = r * 1.25 + 0.24, dz = Math.abs(z - rz);
        if (dz >= R) continue;
        const half = Math.sqrt(R * R - dz * dz);
        segs = segs.flatMap(([a, b]) => { const o = []; if (x - half > a) o.push([a, Math.min(b, x - half)]); if (x + half < b) o.push([Math.max(a, x + half), b]); return o; });
      }
      for (const [a, b] of segs) if (b - a > 0.05) P(F, new THREE.BoxGeometry(b - a, 0.014, 0.016), 0xe4dac4, [(a + b) / 2, 0.052, z]);
    }
    for (const [x, z, r] of [[-0.5, 0, 0.6], [0.2, 0, 0.6], [0.62, 0, 0.42]]) { const w = P.to(x, 0, z); block(w.x, w.z, r); }
  }

  /* ---------------- 锦鲤池：水面、池边石、睡莲、雪见灯笼、惊鹿（会"咚"地点头的竹筒） */
  const pondW = new THREE.Group();
  {
    const NS = 56, rings = [0, 0.4, 0.68, 0.84, 0.94, 1.0];
    const pos = [], edge = [], idx = [];
    pos.push(POND.x, -0.1, POND.z); edge.push(1);
    for (let r = 1; r < rings.length; r++) for (let i = 0; i < NS; i++) {
      const a = (i / NS) * Math.PI * 2, R = pondR(a) * rings[r] + (r === rings.length - 1 ? 0.04 : 0);
      pos.push(POND.x + Math.cos(a) * R, -0.1, POND.z + Math.sin(a) * R);
      edge.push(clamp01((1 - rings[r]) / 0.32));
    }
    for (let i = 0; i < NS; i++) idx.push(0, 1 + ((i + 1) % NS), 1 + i);
    for (let r = 1; r < rings.length - 1; r++) {
      const a0 = 1 + (r - 1) * NS, b0 = 1 + r * NS;
      for (let i = 0; i < NS; i++) { const i1 = (i + 1) % NS; idx.push(a0 + i, a0 + i1, b0 + i, a0 + i1, b0 + i1, b0 + i); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aEdge", new THREE.Float32BufferAttribute(edge, 1));
    g.setIndex(idx);
    const water = new THREE.Mesh(g, pondMat(U.water));
    water.renderOrder = 3;
    water.userData.what = "sk:koi";
    root.add(water);
    // 小溪的水面：从池边一直流到海
    const ribbon = (poly, w0, w1, yOf, mat) => {
      const pts = [], uvs = [], ix = [];
      let acc = 0, previousY = -Infinity;
      for (let i = 0; i < poly.length; i++) {
        const [x, z] = poly[i], [px, pz] = poly[Math.max(0, i - 1)], [nx2, nz2] = poly[Math.min(poly.length - 1, i + 1)];
        const tx = nx2 - px, tz = nz2 - pz, Ln = Math.hypot(tx, tz) || 1, ox = -tz / Ln, oz = tx / Ln, w = (w0 + (w1 - w0) * (i / (poly.length - 1))) / 2;
        if (i) acc += Math.hypot(x - poly[i - 1][0], z - poly[i - 1][1]);
        const y = yOf(x, z, i);
        const drop = Math.max(0, previousY - y);
        // Bow the current over the lip and round it down at both edges.
        for (let j = 0; j <= 12; j++) {
          const t = j / 6 - 1, edge = t ** 6;
          const swell = (1 - t*t) * (0.04 + 0.012 * Math.sin(t * 13 + acc));
          pts.push(x - ox*w*t, y + swell - edge*0.055, z - oz*w*t + Math.min(0.1,drop*0.35)*(1-edge));
          uvs.push(j/12, acc);
          if (i && j) {
            const a = (i-1)*13+j-1;
            ix.push(a,a+13,a+1,a+1,a+13,a+14);
          }
        }
        previousY = y;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(ix);
      const m = new THREE.Mesh(geo, mat);
      m.raycast = noRay;
      m.renderOrder = 2;
      return m;
    };
    const sp = streamPoly.filter(([x, z]) => pondSD(x, z) > -0.12 && z < 4.84);
    const streamY = (x, z) => Math.max(SY + 0.015, Math.min(-0.11, landH(x, z) - 0.12));
    root.add(ribbon(sp, 0.56, 0.76, streamY, gardenPaint?.stream(U.water) || flowMat(U.water, 0.55, 0.9)));
    const foam = (x,y,z,w) => {
      const puff = new THREE.SphereGeometry(1, 9, 6);
      for (let k=0;k<23;k++) {
        const a = k*2.4, r = 0.042 + 0.055 * (0.5 + Math.sin(k*7)*0.5);
        G0(L("koi"), puff, k%3 ? 0xf3ffff : 0xc2f6fb,
          [x+w*Math.cos(a)*Math.sqrt(k/23), y+0.03+0.03*Math.cos(3*a), z+0.14*Math.sin(a)], a, [r*1.46,r*.78,r*1.22], .21);
      }
    };
    foam(-3.11, SY + 0.024, 4.66, 0.38);
    foam(-3.16, SY, 4.8, 0.26);
    for (const [x,z,r] of [[-3.55,4.51,.22],[-3.62,4.78,.15],[-2.62,4.74,.23],[-2.73,4.89,.12]]) {
      stone(G0,L("big"),r,x,0.88,0x928882,[x,SY+.05,z],z,true);
    }
    // Each lip rolls into a short plunge and widens into a pool below.
    const flow = new THREE.ShaderMaterial({
      uniforms: U.water,
      vertexShader: `varying vec2 vUv;
            void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec2 vUv; uniform float uT; uniform float uNight;
            ${NIGHT_TINT}
            void main(){
              float u=vUv.x, v=vUv.y;
              float a=u*47.+sin(v*9.-uT*3.)*0.36;
              float streak=sin(a)*0.21+sin(a*2.83)*0.09+sin(a*0.39)*0.26;
              float ripple=sin(v*12.-uT*9.+streak*5.+sin(a*0.36));
              float foam=smoothstep(0.51,0.72,v+0.032*ripple);
              float edge=1.-smoothstep(0.01,0.13,min(u,1.-u));
              float light=0.28+streak*0.34+0.12*ripple+0.25*foam;
              vec3 c=mix(vec3(0.16,0.57,0.71),vec3(0.76,0.97,1.),light);
              float glint=smoothstep(0.48,0.6,streak+0.31*ripple);
              c=mix(c,vec3(0.96,1.,1.),max(edge,glint*0.81));
              gl_FragColor=vec4(nightTint(c),1.);
            }`,
    });
    flow.side = THREE.DoubleSide;
    for (let i = 0; i < 3; i++) {
      const h = HILL_H / 3,
        cx = FALL_X[i],
        z = shelf(i, cx),
        end = i ? shelf(i - 1, -1.18) - 0.27 : -0.2;
      const rows = [
        [-0.31, h + 0.02],
        [-0.1, h + 0.04],
        [0.04, h + 0.025],
        [0.16, h - 0.04],
        [0.22, h - 0.18],
        [0.29, h * 0.42],
        [0.34, 0.06],
        [0.46, 0.034],
        [end - z, i ? 0.02 : -0.115],
      ];
      const poly = rows.map(([dz]) => [cx, z + dz]);
      // Frame the lip and splash pool with mossy ledges.
      for (const sign of [-1, 1]) {
        for (const [dx, dz, r, dy] of [
          [0.34, 0.02, 0.21, h - 0.17],
          [0.41, 0.26, 0.19, 0.13],
          [0.34, 0.52, 0.135, 0.055],
        ]) {
          const x = cx + sign * dx;
          stone(G0, L("big"), r, 15 + i * 7 + dz * 10 + sign, 1.12, 0x847d77, [x, i * h + dy, z + dz], i + dx, true);
        }
      }
      root.add(ribbon(poly, [0.56, 0.42, 0.35][i], 0.7, (_, __, j) => i * h + rows[j][1], flow));
      foam(cx,i*h+0.052,z+0.39,0.31);
    }
    nightFns.push((k) => { U.water.uNight.value = k; });
    updaters.push((t) => { U.water.uT.value = t; });

    // 池边石：一圈大小不一的圆石（出水口、喂鱼的地方空着）
    const M = L("koi");
    const outA = Math.atan2(0.85 - POND.z, -1.75 - POND.x), feedA = Math.atan2(1.0, 0.18);
    const angDist = (a, b) => Math.abs(((a - b + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
    for (let i = 0; i < 30; i++) {
      const a = (i / 30) * Math.PI * 2 + 0.07;
      if (angDist(a, -1.68) < 0.39 || angDist(a, outA) < 0.38 || angDist(a, feedA) < 0.22) continue;
      const R = pondR(a) + 0.06, x = POND.x + Math.cos(a) * R, z = POND.z + Math.sin(a) * R, r = 0.08 + ((i * 7) % 5) * 0.022;
      contact(x, z, r * 1.46);
      stone(G0, M, r, i + 3, 0.7, [0xc4bab0, 0xb1a69b, 0xd0c7bc, 0xa99e93][i % 4], [x, heightAt(x, z) + r * 0.25 - 0.02, z], i * 1.1, true);
    }
    // 几块大一点的景石
    for (const [a, r] of [[-0.55, 0.22], [2.55, 0.2]]) {
      const R = pondR(a) + 0.2, x = POND.x + Math.cos(a) * R, z = POND.z + Math.sin(a) * R;
      stone(G0, M, r, a * 9, 0.85, 0xa89d92, [x, heightAt(x, z) + r * 0.35, z], a * 3);
      block(x, z, r + 0.08);
    }
    // 喂鱼的地方：一块平平的大石板伸到水边
    const fx = POND.x + Math.cos(feedA) * (pondR(feedA) + 0.06), fz = POND.z + Math.sin(feedA) * (pondR(feedA) + 0.06);
    G0(L("ground"), new THREE.CylinderGeometry(0.26, 0.28, 0.08, 12), 0xd5ccbe, [fx, heightAt(fx, fz) + 0.01, fz], feedA, [1, 1, 0.75]);
    teaSpots.feed = new THREE.Vector3(POND.x + Math.cos(feedA) * (pondR(feedA) + 0.42), 0, POND.z + Math.sin(feedA) * (pondR(feedA) + 0.42));
    teaSpots.feedIn = new THREE.Vector3(POND.x + Math.cos(feedA) * (pondR(feedA) - 0.32), -0.16, POND.z + Math.sin(feedA) * (pondR(feedA) - 0.32));
    // 睡莲叶 + 两朵莲花
    const padPos = [[0.45, 0.62, 1], [0.62, 2.2, 0.85], [0.35, 3.6, 0.9], [0.7, 4.4, 0.75], [0.55, 5.4, 0.8], [0.2, 1.6, 0.7]];
    padPos.forEach(([f, a, s], i) => {
      const R = pondR(a) * f, x = POND.x + Math.cos(a) * R, z = POND.z + Math.sin(a) * R;
      G0(L("small"), new THREE.CylinderGeometry(0.13 * s, 0.13 * s, 0.012, 16, 1, false, 0.3, Math.PI * 2 - 0.6), i % 2 ? 0x6cc06a : 0x5fb35e, [x, -0.085, z], a * 2);
      if (i === 0 || i === 3) {
        for (let k = 0; k < 6; k++) { const pa = (k / 6) * Math.PI * 2; G0(L("small"), new THREE.SphereGeometry(0.04, 8, 6), 0xffb7cf, [x + Math.cos(pa) * 0.04, -0.06, z + Math.sin(pa) * 0.04], -pa, [0.6, 0.5, 1.2]); }
        G0(L("small"), new THREE.SphereGeometry(0.022, 8, 6), 0xffe37a, [x, -0.045, z]);
      }
    });
    // 雪见灯笼：三条腿、大大的笠，站在池子左边的石头上
    {
      const a = 2.85, R = pondR(a) + 0.12, x = POND.x + Math.cos(a) * R, z = POND.z + Math.sin(a) * R, y = heightAt(x, z);
      const P = at(x, y, z, 0.3), B = L("big");
      for (let k = 0; k < 3; k++) { const la = (k / 3) * Math.PI * 2; P(B, new THREE.CylinderGeometry(0.03, 0.035, 0.38, 6), COL.stone, [Math.cos(la) * 0.13, 0.18, Math.sin(la) * 0.13], [-Math.sin(la) * 0.3, 0, Math.cos(la) * 0.3]); }
      P(B, new THREE.CylinderGeometry(0.14, 0.14, 0.04, 6), COL.stoneD, [0, 0.38, 0]);
      P(B, new THREE.CylinderGeometry(0.1, 0.1, 0.13, 6), 0xfff0c4, [0, 0.46, 0], 0, 1, 1.15);
      if (detail) {
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          P(B, new THREE.BoxGeometry(0.036, 0.14, 0.036), COL.stone, [0.108 * Math.sin(a), 0.46, 0.108 * Math.cos(a)], a);
        }
        P(B, turned(18, [[0.509, 0.088], [0.516, 0.14], [0.5, 0.315, COL.stoneD, 0.79], [0.52, 0.339], [0.539, 0.323], [0.56, 0.205, COL.stoneD], [0.62, 0.087], [0.632, 0.048], [0.664, 0.055], [0.691, 0.044], [0.727, 0.001]], COL.stone), "keep");
      } else {
        P(B, new THREE.CylinderGeometry(0.05, 0.34, 0.11, 6), COL.stoneD, [0, 0.58, 0]);
        P(B, new THREE.SphereGeometry(0.05, 8, 6), COL.stone, [0, 0.66, 0], 0, [1, 1.2, 1]);
      }
      halo(P.to(0, 0.46, 0), 0.8);
      block(x, z, 0.3);
    }
    // 惊鹿：竹筒蓄满水就"咚"一下点头
    {
      const a = -1.9, R = pondR(a) + 0.3, x = POND.x + Math.cos(a) * R, z = POND.z + Math.sin(a) * R, y = heightAt(x, z);
      const ry = Math.atan2(-Math.cos(a), -Math.sin(a)); // 竹筒朝着池子
      const P = at(x, y, z, ry), B = L("small");
      for (const sx of [-1, 1]) P(B, new THREE.CylinderGeometry(0.025, 0.028, 0.42, 7), 0xb8b26a, [sx * 0.07, 0.21, 0]);
      P(B, new THREE.CylinderGeometry(0.02, 0.02, 0.62, 7), 0x9fbf6a, [0, 0.52, -0.22], [Math.PI / 2 - 0.3, 0, 0]); // 引水的竹管
      P(L("big"), softRock(0.12, 5, 0.6), COL.stoneD, [0, 0.03, 0.32]);
      const tube = new THREE.Mesh(merge([
        part(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 9), 0x9fc96b, [0, 0, 0], [Math.PI / 2, 0, 0]),
        part(new THREE.CylinderGeometry(0.046, 0.046, 0.03, 9), 0x7fa552, [0, 0, -0.05], [Math.PI / 2, 0, 0]),
      ]), skMat);
      outlined(tube, 0.012);
      const piv = new THREE.Group();
      piv.position.copy(P.to(0, 0.3, 0));
      piv.rotation.order = "YXZ";
      piv.rotation.y = ry;
      piv.add(tube);
      tube.position.z = 0.06;
      root.add(piv);
      block(x, z, 0.22);
      updaters.push((t) => {
        const T9 = 6.5, k = (t % T9) / T9;
        // 慢慢蓄水往前倾 → 一下子倒掉 → 弹回来
        let ang = k < 0.85 ? lerp(-0.42, 0.05, k / 0.85) : k < 0.88 ? lerp(0.05, 0.5, (k - 0.85) / 0.03) : lerp(0.5, -0.42, smooth(0.88, 1, k)) + Math.sin((k - 0.88) * 60) * 0.06 * (1 - k) * 8;
        piv.rotation.x = ang;
      });
    }
  }

  /* ---------------- 树：赏花大樱树、几棵小樱树、松树、杜鹃球、石头 */
  const canopyList = [];
  const petalSrc = [];
  const atlas = models?.sk3_tree;
  const sculpted = atlas || (detail && models.sk2_trunk && models.sk2_bloom && models.sk2_bough);
  const bloom = sculpted ? null : createFoliage({ toon, parent: root, max: 1400 });
  if (bloom) updaters.push((t) => bloom.tick(t));
  function sakura(x, z, s, seed, big) {
    const y = heightAt(x, z), rr = mulberry(seed * 977 + 3);
    contact(x, z, (big ? 0.63 : 0.32) * s);
    const P = at(x, y, z, big && atlas ? 0 : seed * 1.3, s), TB = L("big"), CB = L("canopy");
    if (sculpted) {
      const tree = atlas && cherryTree(big, seed);
      const trunk = P(TB, tree ? tree.trunk : big ? models.sk2_trunk : models.sk2_bough, "keep");
      // 山坡上的根沿坡面扎进地里
      const roots = trunk.attributes.position;
      const steep = y > 0.1 && y < HILL_H - 0.1;
      if (steep) {
        G0(TB, riverStone(seed, 0xb0a288, true), "keep", [x, y - 0.345, z], 0.48, [0.33, 0.36, 0.344]);
        G0(TB, riverStone(seed + 1, 0xcfbfa2, true), "keep", [x - 0.208, y - 0.234, z + 0.044], 1.6, [0.154, 0.182, 0.16]);
      }
      if (!big) for (let i = 0; i < roots.count; i++) {
        const t = smooth(0.35 * s, 0, roots.getY(i) - y);
        if (t > 0) {
          const dy = heightAt(roots.getX(i), roots.getZ(i)) - y;
          roots.setY(i, roots.getY(i) + t * (Math.max(steep ? -0.113 : -0.16, Math.min(dy, 0.14)) - 0.022));
        }
      }
      if (tree) CB.push(tree.crown.applyMatrix4(P.M));
      const crown = tree ? tree.crown : P(CB, big ? models.sk2_crown : models.sk2_bloom, "keep");
      const tint = new THREE.Color(seed % 3 === 2 ? 0xf897b4 : 0xffe1eb);
      const color = crown.attributes.color;
      if (!big) for (let i = 0; i < color.count; i++) {
        _c.fromBufferAttribute(color, i);
        if (seed === 29) _c.setRGB(_c.r, _c.g * 0.14, _c.b * 0.07);
        else if (seed === 11 || seed === 19) _c.setRGB(_c.r, _c.g * 0.45, _c.b * 0.63);
        else _c.lerp(tint, seed === 13 || seed === 23 ? 0.46 : 0.12);
        color.setXYZ(i, _c.r, _c.g, _c.b);
      }
    } else {
      const BARK = 0x7b5244, BARKD = 0x664235;
      if (big) {
        P(TB, new THREE.CylinderGeometry(0.26, 0.42, 0.4, 12), BARKD, [0, 0.2, 0]);
        P(TB, new THREE.CylinderGeometry(0.2, 0.27, 1.1, 12), BARK, [0.04, 0.9, 0], [0, 0, -0.06]);
        P(TB, new THREE.CylinderGeometry(0.15, 0.2, 0.7, 11), BARK, [0.1, 1.72, 0.02], [0.04, 0, -0.12]);
      } else {
        P(TB, new THREE.CylinderGeometry(0.11, 0.17, 0.95, 9), BARK, [0, 0.47, 0], [0, 0, -0.06]);
      }
      const nb = big ? 6 : 3, bl = big ? 1.25 : 0.62, by = big ? 1.75 : 0.85;
      for (let i = 0; i < nb; i++) {
        const a = (i / nb) * Math.PI * 2 + rr() * 0.6, tilt = big ? 0.95 : 0.75, ca = Math.cos(a), sa = Math.sin(a);
        P(TB, new THREE.CylinderGeometry(big ? 0.05 : 0.03, big ? 0.1 : 0.055, bl, 7), BARK, [ca * Math.sin(tilt) * bl * 0.5, by + Math.cos(tilt) * bl * 0.5, sa * Math.sin(tilt) * bl * 0.5], [sa * tilt, 0, -ca * tilt]);
      }
      const blobs = [];
      if (big) {
        blobs.push([0, 3.4, 0, 0.82]);
        for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3; blobs.push([Math.cos(a) * 0.85, 3.0 + rr() * 0.2, Math.sin(a) * 0.85, 0.66]); }
        for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2; blobs.push([Math.cos(a) * 1.4, 2.5 + rr() * 0.22, Math.sin(a) * 1.4, 0.5 + rr() * 0.07]); }
        for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.6; blobs.push([Math.cos(a) * 0.6, 2.5, Math.sin(a) * 0.6, 0.52]); }
      } else {
        blobs.push([0, 1.95, 0, 0.6]);
        for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 + rr(); blobs.push([Math.cos(a) * 0.55, 1.6 + rr() * 0.2, Math.sin(a) * 0.55, 0.44 + rr() * 0.06]); }
      }
      blobs.forEach(([bx, by2, bz, r], i) => {
        const pal = PINKS[(i + seed) % 4];
        P(CB, new THREE.SphereGeometry(r * 0.86, big ? 12 : 10, big ? 9 : 7), canopyCol(pal), [bx, by2, bz], 0, [1, 0.82, 1]);
        bloom.cluster(P.to(bx, by2, bz), r * s, [pal[2], pal[0]], 0.72);
      });
    }
    const cr = (big ? 1.95 : 1.05) * s;
    canopyList.push({ x, z, r: cr, y0: y + (big ? 2.0 : 1.35) * s });
    petalSrc.push({ x, z, r: cr * 0.8, y: y + (big ? 2.4 : 1.5) * s, w: big ? 4 : 1 });
    block(x, z, (big ? 0.42 : 0.2) * s);
  }
  sakura(BIG_TREE.x, BIG_TREE.z, 0.92, 3, true);
  for (const [x,z,s,seed] of [[-5.07,-3.17,1.27,8],[-3.97,-4.38,1.17,11],[-5,2.48,0.68,13],[-2.74,-4.79,0.89,19],[2.81,-5.15,0.88,23],[4.59,-3.33,1.26,29]]) sakura(x,z,s,seed,false);
  // 松树：弯弯的树干 + 一层层扁扁的松针团
  function pine(x, z, s, seed, lean = 0) {
    const P = at(x, heightAt(x, z), z, seed, s), B = L("big");
    if (lean) P.M.multiply(new THREE.Matrix4().makeRotationZ(lean));
    if (SHAPES && SHAPES.sk_pine) { P(B, SHAPES.sk_pine, "keep"); block(x, z, 0.18 * s); return; }
    P(B, new THREE.CylinderGeometry(0.08, 0.13, 0.8, 8), 0x7a5a48, [0.05, 0.4, 0], [0, 0, -0.18]);
    P(B, new THREE.CylinderGeometry(0.06, 0.08, 0.7, 8), 0x7a5a48, [0.25, 1.05, 0], [0, 0, 0.35]);
    P(B, new THREE.CylinderGeometry(0.03, 0.05, 0.6, 6), 0x7a5a48, [-0.12, 1.05, 0.1], [0.3, 0, 0.9]);
    const pad = (ny) => (ny > 0.4 ? 0x6fae6a : ny > -0.2 ? 0x579a5c : 0x447f4c);
    for (const [px, py, pz, r] of [[0.15, 1.45, 0, 0.42], [-0.4, 1.2, 0.15, 0.32], [0.45, 1.05, -0.12, 0.3], [0.08, 1.75, 0.02, 0.28]]) P(B, new THREE.SphereGeometry(r, 10, 6), (x2, y2, z2, ny) => pad(ny), [px, py, pz], 0, [1, 0.38, 0.85]);
    block(x, z, 0.18 * s);
  }
  pine(-4.94, 3.97, 0.78, 0, 0.25);
  pine(-3,-3.35,1.15,2); pine(3.39,-3.68,0.91,3); pine(5.29,1.42,0.95,1);
  // 杜鹃球（修剪成圆团的灌木，开着粉花）
  const azalea = (x, z, r) => {
    const y = heightAt(x, z);
    contact(x, z, r * 1.25);
    const shrub = models?.sk2_azalea || models?.sk_azalea;
    if (shrub) { G0(L("big"), shrub, "keep", [x, y - 0.02, z], x * 5.1, r * 0.95); if (r > 0.2) block(x, z, r * 0.9); return; }
    G0(L("big"), new THREE.SphereGeometry(r, 10, 7), (x2, y2, z2, ny) => (vnoise(x2 * 22 + x * 3, z2 * 22 + y2 * 9) > 0.25 && ny > -0.2 ? 0xff9fc0 : ny > 0.3 ? 0x7dbd66 : 0x63a453), [x, y + r * 0.55, z], 0, [1, 0.72, 1]);
    if (r > 0.2) block(x, z, r * 0.9);
  };
  for (const [x, z, r] of [[-2.55, -2.45, 0.32], [-2.05, -2.0, 0.24], [3.55, 1.45, 0.24], [-2.55, 0.75, 0.22], [1.4, 4.35, 0.22], [-0.3, 4.1, 0.2], [-4.95, -0.2, 0.3], [-4.6, -4.0, 0.3], [0.35, -1.75, 0.24]]) azalea(x, z, r);
  // 石头
  for (const [x, z, r, i] of [[1.85, 4.62, 0.22, 1], [-0.45, 4.7, 0.17, 2], [4.4, 3.2, 0.2, 3], [5.0, -2.0, 0.25, 4], [-5.1, 1.9, 0.2, 5], [-3.7, -3.6, 0.24, 6], [3.6, -4.6, 0.26, 7], [-1.6, 3.5, 0.16, 8], [3.15, -0.15, 0.16, 9]]) {
    stone(G0, L("big"), r, i * 5, 0.7, COL.rock[i % 4], [x, heightAt(x, z) + r * 0.25, z], i);
    block(x, z, r + 0.05);
  }

  // Low clipped hedges with clustered florets and narrow grass leaves.
  {
    const random = mulberry(487),
      grass = surface(),
      M = L("big");
    const leaf = new THREE.IcosahedronGeometry(1, 1);
    leaf.computeVertexNormals();
    // The hedge bases sit below the turf. Keep the rim for sloping beds.
    const top = [], p = leaf.attributes.position;
    for (let i = 0; i < p.count; i += 3) {
      if (Math.max(p.getY(i), p.getY(i + 1), p.getY(i + 2)) > -0.4) top.push(i, i + 1, i + 2);
    }
    leaf.setIndex(top);
    // Five lobed petals around a warm centre. Rotate the blooms toward the edge of each plant.
    const flower = surface();
    const center = flower.vertex(0, 0, 0, 0xffffff);
    for (let k = 0; k < 20; k++) {
      const a = (k * Math.PI) / 10,
        r = [0.62, 0.94, 1, 0.94][k % 4];
      flower.vertex(r * Math.sin(a), r * 0.45, r * Math.cos(a), 0xffffff);
      flower.ix.push(center, k + 1, ((k + 1) % 20) + 1);
    }
    const floret = flower.mesh();
    function bed(x, z, r, tint) {
      const y = heightAt(x, z);
      contact(x, z, r * 1.58);
      for (let k = 0; k < 5; k++) {
        const a = k * 2.4,
          d = k ? r * 0.62 : 0;
        const w = r * (k ? 0.39 + 0.22*random() : 0.82);
        G0(
          M,
          leaf,
          (u, v) => (v > 0.3 ? (k % 2 ? 0x8ec445 : 0x71af47) : v > -0.25 ? 0x50933f : 0x357558),
          [x + d * Math.cos(a), y + w * 0.29, z + d * Math.sin(a)],
          a,
          [w, w * 0.85, w],
        );
      }
      const flowers = 9 + Math.floor(16 * random());
      const centerAngle = random() * 6.28;
      if (tint)
        for (let k = 0; k < flowers; k++) {
          const a = k * 2.4 + centerAngle,
            d = r * Math.sqrt(k / flowers) * (0.76 + 0.13*random()),
            w = r * (0.14 + 0.14 * random());
          const light = new THREE.Color(tint).lerp(new THREE.Color(0xffe9e0), random() * 0.32).getHex();
          G0(
            M,
            floret,
            (u, v) => (v < 0.1 ? 0xffb555 : v > 0.34 ? light : tint),
            [x + d * Math.cos(a), y + r * (0.88 - (0.37 * k) / flowers), z + d * Math.sin(a)],
            [0, -a, -0.15 - (0.86 * k) / flowers],
            w,
          );
        }
      if (r > 0.24) block(x, z, r * 0.87);
      for (let j = 0; j < 10; j++) {
        const a = j * 2.4,
          px = x + Math.cos(a) * r,
          pz = z + Math.sin(a) * r,
          py = heightAt(px, pz);
        if (Math.abs(py - y) > 0.14) continue;
        for (let k = 0; k < 7; k++) {
          const b = k * 2.4 + j,
            dx = Math.cos(b),
            dz = Math.sin(b),
            h = 0.08 + random() * 0.18;
          const v = grass.vertex(px - dz * 0.036, py - 0.025, pz + dx * 0.036, 0x488832);
          grass.vertex(px + dx * 0.1, py + h, pz + dz * 0.1, k % 2 ? 0xd3e965 : 0xa1d33d);
          grass.vertex(px + dz * 0.036, py - 0.025, pz - dx * 0.036, 0x68a038);
          grass.ix.push(v, v + 1, v + 2, v, v + 2, v + 1);
        }
      }
    }
    const colors = [0, 0xff558f, 0xffb0cf, 0xab7ffc, 0x60acf9, 0xf43456, 0xffdf7e];
    for (const [x, z, r, c] of [
      [-5.31, 1.7, 0.34, 1],
      [-5.28, 2.69, 0.42, 3],
      [-4.82, 3.27, 0.35, 1],
      [-4.44, 3.54, 0.32, 2],
      [-4.12, 3.96, 0.33, 0],
      [-3.73, 4.14, 0.26, 4],
      [-3.68, 2.87, 0.26, 6],
      [-3.32, 3.61, 0.23, 0],
      [-2.18, 3.77, 0.28, 0],
      [-2.11, 4.41, 0.42, 3],
      [-1.57, 4.53, 0.36, 0],
      [-1.36, 4.16, 0.3, 1],
      [-0.94, 4.46, 0.24, 0],
      [2.09, 4.51, 0.26, 0],
      [2.44, 4.32, 0.21, 5],
      [1.86, 4.84, 0.21, 0],
      [4.4, 3.57, 0.34, 3],
      [4.8, 3.2, 0.3, 1],
      [5.16, 2.73, 0.4, 0],
      [5.31, 2.1, 0.32, 6],
      [4.86, 1.57, 0.34, 2],
      [4.54, 1.31, 0.45, 1],
      [5.32, 0.74, 0.36, 0],
      [4.09, 0.92, 0.3, 3],
      [3.4, 0.83, 0.23, 2],
      [1.88, 0.53, 0.25, 1],
      [-2.43, 1.26, 0.21, 1],
      [-1.66, 1.54, 0.21, 0],
      [-0.24, 1.07, 0.19, 3],
      [-5.03, -0.43, 0.4, 4],
      [-5.33, -0.9, 0.43, 1],
      [-2.19, -1.64, 0.32, 3],
      [-1.87, -1.33, 0.32, 2],
      [-0.56, -1.23, 0.32, 5],
      [-0.32, -1.56, 0.3, 1],
      [-2.77, -3.07, 0.42, 0],
      [-2.27, -2.61, 0.49, 1],
      [-1.86, -2.38, 0.31, 5],
      [-0.67, -2.31, 0.35, 3],
      [-0.3, -2.35, 0.29, 2],
      [-3.41, -3.74, 0.43, 2],
      [-2.53, -3.59, 0.33, 1],
      [2.39, -3.6, 0.4, 5],
      [2.88, -3.57, 0.38, 0],
      [2.22, -2.42, 0.43, 3],
      [2.67, -2.51, 0.31, 1],
      [3.84, -2.98, 0.44, 2],
      [4.33, -2.82, 0.41, 1],
    ])
      bed(x, z, r, colors[c]);
    G0(M, grass.mesh(), "keep");
  }
  /* ---------------- 竹林 + 竹篱笆 */
  const bamboo = [];
  {
    const clusters = [[4.65, -1.58, 5], [5.24, -0.45, 5], [5.1, -2.31, 4]];
    const tor = T.pathLines[5];
    for (const [cx, cz, n] of clusters) {
      for (let i = 0; i < n; i++) {
        const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.42, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
        if (tor(x, z).d < 0.45) continue;
        bamboo.push({ x, z, y: heightAt(x, z) - 0.03, hs: 0.6 + rnd() * 0.24, lx: (rnd() - 0.5) * 0.1, lz: (rnd() - 0.5) * 0.1, ph: rnd() * 6.3 });
      }
      block(cx, cz, 0.5);
    }
    // 篱笆：竹林前面一道，留个口给小路
    const yOf = (x, z) => heightAt(x, z);
    const fl = L("small");
    fenceParts(fl, 2.95, 0.2, 3.05, -0.8, yOf);
    fenceParts(fl, 3.05, -0.8, 3.2, -1.45, yOf);
    fenceParts(fl, 3.45, -2.35, 3.15, -3.25, yOf);
    for (const [ax, az, bx, bz] of [[2.95, 0.2, 3.05, -0.8], [3.05, -0.8, 3.2, -1.45], [3.45, -2.35, 3.15, -3.25]]) {
      const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.18);
      for (let i = 0; i <= n; i++) block(lerp(ax, bx, i / n), lerp(az, bz, i / n), 0.1);
    }
    // 竹林里（小路以外）整片都走不进去：补一层碰撞圈，免得竹丛之间留下走不到的小空地
    const bpath = T.pathLines[5];
    for (let x = 3.3; x < 6.3; x += 0.36) for (let z = -4.9; z < 2.3; z += 0.36) {
      if ((z > 0.5 && x < 4.5) || (z > 1.65 && x < 5.2)) continue;
      if (bpath(x, z).d < 0.62 || heightAt(x, z) < SY + 0.1) continue;
      if (blockers.some((b) => (x - b.x) ** 2 + (z - b.z) ** 2 < (b.r * 0.85) ** 2)) continue;
      block(x, z, 0.3);
    }
    for (const [x, z] of [[5.72, -1.3], [5.8, -0.8], [5.82, -0.3], [5.7, -1.8]]) block(x, z, 0.32); // 竹林背后贴着海岸的一窄条
    // 竹林小路边一盏石灯笼
    const P = at(3.0, heightAt(3.0, -1.85), -1.85, 0, 1.56);
    halo(P.to(0, toro(P, L("big"), 1), 0), 0.75);
    block(3.0, -1.85, 0.18);
  }

  /* ---------------- 小卖部（屋台）：木推车 + 小屋顶 + 暖帘 + 红灯笼 + 一排团子 */
  const shopSpots = {};
  {
    const P = at(SHOP.x, 0, SHOP.z, SHOP.rot, 1.2), M = L("shop"), F = L("shopFine");
    if (detail) {
      for (let i = 0; i < 5; i++) board(P, M, 1.3, 0.1, 0.6, [0xb47a4b, 0xc8905e, 0xbe8251][i % 3], [0, 0.16 + 0.1 * i, 0]);
      for (const x of [-0.596, 0.596]) board(P, M, 0.5, 0.062, 0.036, 0x805338, [x, 0.36, 0.306], [0, 0, Math.PI / 2]);
    } else P(M, new THREE.BoxGeometry(1.3, 0.5, 0.6, 1, 5, 1), { face: (x, y) => (Math.floor((y + 1) * 9) % 2 ? 0xc08b5a : 0xb07c4e) }, [0, 0.36, 0]);
    board(P, M, 1.42, 0.06, 0.72, COL.woodL, [0, 0.64, 0.02]);
    // 车轮
    for (const sx of [-1, 1]) {
      P(M, new THREE.CylinderGeometry(0.28, 0.28, 0.06, 18), 0x6b4a36, [sx * 0.69, 0.28, -0.05], [0, 0, Math.PI / 2]);
      P(M, new THREE.CylinderGeometry(0.07, 0.07, 0.09, 10), 0x4a3226, [sx * 0.69, 0.28, -0.05], [0, 0, Math.PI / 2]);
      for (let k = 0; k < 4; k++) P(F, new THREE.BoxGeometry(0.075, 0.48, 0.03), 0x8a6447, [sx * 0.725, 0.28, -0.05], [k * Math.PI / 4, 0, 0]);
    }
    // 柱子 + 小屋顶
    for (const [x, z] of [[-0.66, -0.28], [0.66, -0.28], [-0.66, 0.3], [0.66, 0.3]]) board(P, M, 0.06, 0.95, 0.06, COL.woodD, [x, 1.14, z]);
    if (detail) {
      shopRoof(P, M);
    } else {
      P(M, gableRoof(0.52, 0.26, 1.62, { th: 0.06, steps: 8 }), stripeCol(1.62, 8, [0x9b5a3c, 0x8a4e33, 0x6b4030, 0x5a3a2a]), [0, 1.6, 0.01]);
      for (const sx of [-1, 1]) P(M, gablePanel(0.52, 0.26, { th: 0.06 }), COL.woodL, [sx * 0.76, 1.6, 0.01], sx * Math.PI / 2);
      P(M, new THREE.BoxGeometry(1.72, 0.07, 0.09), 0x5a3a2a, [0, 1.87, 0.01]);
    }
    // 暖帘：红底四片，白字一样的小方块
    for (let k = 0; k < 4; k++) {
      P(M, new THREE.BoxGeometry(0.31, 0.3, 0.012), 0xc8413c, [-0.48 + k * 0.32, 1.42, 0.34]);
      P(F, new THREE.BoxGeometry(0.09, 0.09, 0.006), 0xffffff, [-0.48 + k * 0.32, 1.42, 0.348]);
    }
    P(M, new THREE.CylinderGeometry(0.014, 0.014, 1.4, 5), COL.woodD, [0, 1.58, 0.34], [0, 0, Math.PI / 2]);
    // 两个红灯笼
    for (const sx of [-1, 1]) { lantern(P, M, sx * 0.62, 1.12, 0.42, 1, 0xe8473a, 1.58); halo(P.to(sx * 0.62, 1.12, 0.42), 0.9, 0xffa050); }
    // 柜台上：三串团子、小茶壶、一叠小盘子
    for (let k = 0; k < 3; k++) {
      const x = -0.42 + k * 0.1;
      P(F, new THREE.CylinderGeometry(0.006, 0.006, 0.26, 4), COL.woodL, [x, 0.8, 0.12], [0, 0, 0.25]);
      [0xffb7cf, 0xffffff, 0x9fd27a].forEach((c, j) => P(M, new THREE.SphereGeometry(0.035, 8, 6), c, [x + 0.03 - j * 0.02, 0.73 + j * 0.065, 0.12]));
    }
    P(M, new THREE.SphereGeometry(0.08, 10, 8), 0x5f7f6a, [0.25, 0.74, 0.05], 0, [1, 0.85, 1]);
    P(M, new THREE.CylinderGeometry(0.015, 0.02, 0.1, 6), 0x5f7f6a, [0.34, 0.76, 0.05], [0, 0, -0.9]);
    P(M, new THREE.CylinderGeometry(0.03, 0.03, 0.02, 8), 0x4a3a30, [0.25, 0.82, 0.05]);
    for (let k = 0; k < 3; k++) P(M, new THREE.CylinderGeometry(0.07, 0.06, 0.018, 12), 0xffffff, [0.48, 0.68 + k * 0.02, 0.1]);
    // Lower the counter and its display together, keeping full headroom.
    for (const g of [...M, ...F]) {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i);
        p.setY(i, y - 0.22 * clamp01(y / 0.79) * smooth(1.34, 1.12, y));
      }
    }
    // 旁边一个酒桶 + 一个小木箱
    { const w = P.to(0.98, 0, -0.18), y = heightAt(w.x, w.z), BP = at(w.x, y, w.z, SHOP.rot);
      BP(M, new THREE.CylinderGeometry(0.17, 0.17, 0.36, 14), { face: (x, yy) => (Math.abs(yy) > 0.1 && Math.abs(yy) < 0.14 ? 0x3a2a22 : 0xd9b27c) }, [0, 0.18, 0]);
      BP(M, new THREE.CylinderGeometry(0.175, 0.175, 0.03, 14), 0x3a2a22, [0, 0.36, 0]);
      BP(M, new THREE.BoxGeometry(0.2, 0.13, 0.04), 0xffffff, [0, 0.2, 0.16]);
      BP(F, new THREE.BoxGeometry(0.06, 0.06, 0.006), 0xe8473a, [0, 0.2, 0.182]);
      BP(M, new THREE.BoxGeometry(0.26, 0.2, 0.22), COL.wood, [0.05, 0.1, -0.32], 0.3);
      block(w.x, w.z, 0.22); }
    for (const [x, z, r] of [[-0.35, 0, 0.52], [0.35, 0, 0.52]]) { const w = P.to(x, 0, z); block(w.x, w.z, r); }
    shopSpots.front = P.to(-0.05, 0, 0.95);
    shopSpots.maneki = P.to(0, 0.175, -0.57);
    board(P,M,0.52,0.175,0.48,COL.wood,[0,0.0875,-0.57]); // 柜台后面
  }

  /* ---------------- 野餐：红毯 + 野点伞（+ setPicnic 打开时的便当、茶具） */
  let picnicFood = null;
  const matSpot = {};
  {
    const P = at(MAT.x, heightAt(MAT.x, MAT.z), MAT.z, MAT.rot), M = L("picnic"), F = L("picnicFine");
    P(M, new THREE.BoxGeometry(MAT.w, 0.025, MAT.d), COL.felt, [0, 0.016, 0]);
    P(F, new THREE.BoxGeometry(MAT.w - 0.08, 0.004, 0.025), 0xf3d27a, [0, 0.03, MAT.d / 2 - 0.05]);
    P(F, new THREE.BoxGeometry(MAT.w - 0.08, 0.004, 0.025), 0xf3d27a, [0, 0.03, -MAT.d / 2 + 0.05]);
    // 野点伞：插在毯子右后方，往毯子那边歪
    const px = MAT.w / 2 + 0.25, pz = -MAT.d / 2 + 0.05, lean = 0.16;
    const PU = at(...P.to(px, 0, pz).toArray(), MAT.rot);
    PU(M, new THREE.CylinderGeometry(0.022, 0.025, 1.85, 7), 0x6b4a36, [-Math.sin(lean) * 0.92, 0.92, 0], [0, 0, lean]);
    const top = [-Math.sin(lean) * 1.8, 1.8];
    if (detail) {
      PU(M, parasol(), "keep", [top[0], top[1], 0], [0, 0, lean]);
      PU(M, turned(12, [[0.08, 0.03], [0.15, 0.081], [0.18, 0.08], [0.19, 0.041, COL.gold], [0.216, 0.039], [0.22, 0.001]], COL.woodD), "keep", [top[0], top[1], 0], [0, 0, lean]);
    } else {
      PU(M, new THREE.ConeGeometry(0.95, 0.3, 28, 1, true), (x, y, z, ny) => (ny > 0 ? 0xe0414b : 0xf07a7f), [top[0], top[1], 0], [0, 0, lean]);
      PU(M, new THREE.CylinderGeometry(0.95, 0.95, 0.03, 28, 1, true), 0xc83440, [top[0] - Math.sin(lean) * -0.15, top[1] - 0.15, 0], [0, 0, lean]);
      PU(M, new THREE.SphereGeometry(0.05, 8, 6), COL.woodD, [top[0] - Math.sin(lean) * 0.18, top[1] + 0.17, 0]);
      for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; PU(F, new THREE.BoxGeometry(0.9, 0.012, 0.012), 0xffd0d0, [top[0] + Math.cos(a) * 0.45, top[1] - 0.1, Math.sin(a) * 0.45], [0, -a, -0.32 + lean]); }
    }
    { const w = PU.to(0, 0, 0); block(w.x, w.z, 0.1); }
    matSpot.edge = P.to(-0.2, 0, MAT.d / 2 - 0.12);
    // 便当（两层漆盒）+ 茶壶 + 茶杯 + 樱饼 —— 先合成一个网格，开关 visible
    const food = [];
    const FP = at(...P.to(0.05, 0.03, -0.05).toArray(), MAT.rot);
    FP(food, new THREE.BoxGeometry(0.3, 0.1, 0.3), (x, y) => (y > 0.03 ? 0xc0392b : 0x2b2224), [-0.12, 0.05, 0]);
    FP(food, new THREE.BoxGeometry(0.3, 0.08, 0.3), (x, y) => (y > 0.02 ? 0xc0392b : 0x2b2224), [0.24, 0.04, 0.06], 0.4);
    FP(food, new THREE.BoxGeometry(0.26, 0.02, 0.26), 0xfff6e8, [-0.12, 0.1, 0]);
    // 饭团 / 玉子烧 / 小香肠 / 西兰花
    for (const [x, z] of [[-0.2, -0.06], [-0.12, -0.06]]) { FP(food, new THREE.ConeGeometry(0.045, 0.06, 3), 0xffffff, [x, 0.14, z], [0, 0.4, 0]); FP(food, new THREE.BoxGeometry(0.05, 0.03, 0.012), 0x2b3a2b, [x, 0.125, z + 0.022]); }
    FP(food, new THREE.BoxGeometry(0.08, 0.035, 0.05), 0xffd35a, [-0.04, 0.125, -0.05]);
    for (const [x, z, c] of [[-0.18, 0.06, 0xff7a5a], [-0.1, 0.07, 0x6fbf4a], [-0.02, 0.06, 0xffb7cf]]) FP(food, new THREE.SphereGeometry(0.03, 8, 6), c, [x, 0.125, z]);
    FP(food, new THREE.SphereGeometry(0.075, 12, 9), 0x6d8f74, [0.3, 0.075, -0.25], 0, [1, 0.85, 1]);
    FP(food, new THREE.CylinderGeometry(0.014, 0.02, 0.09, 6), 0x6d8f74, [0.39, 0.1, -0.25], [0, 0, -0.9]);
    FP(food, new THREE.TorusGeometry(0.05, 0.01, 6, 12, Math.PI), 0x3a2a25, [0.3, 0.15, -0.25], [0, Math.PI / 2, 0]);
    for (const [x, z] of [[0.1, -0.3], [0.46, -0.1]]) { FP(food, new THREE.CylinderGeometry(0.04, 0.032, 0.055, 12), 0xf6f0e4, [x, 0.03, z]); FP(food, new THREE.CylinderGeometry(0.034, 0.034, 0.005, 12), 0x8fc25a, [x, 0.055, z]); }
    for (const [x, z] of [[0.24, 0.06], [0.3, 0.12]]) { FP(food, new THREE.CylinderGeometry(0.035, 0.035, 0.05, 10), 0xffb3c8, [x, 0.1, z], [Math.PI / 2, 0, 0.3]); FP(food, new THREE.BoxGeometry(0.06, 0.004, 0.07), 0x5f9e55, [x, 0.125, z]); }
    picnicFood = new THREE.Mesh(merge(food), skMat);
    outlined(picnicFood, 0.008);
    picnicFood.traverse((o) => { o.userData.what = "sk:picnic"; });
    picnicFood.visible = false;
    root.add(picnicFood);
  }

  /* ---------------- 沿路的灯：木柱灯 + 入口的一对石灯笼 */
  {
    for (const [x, z] of [[1.05, 4.05], [0.07, 1.6], [-1.08, 3.16], [1.15, 0.14]]) {
      const P = at(x, heightAt(x, z), z, 0.3);
      P.M.scale(new THREE.Vector3(1.14, 1.44, 1.14));
      contact(x, z, 0.18);
      const hy = andon(P, L("small"));
      halo(P.to(0, hy, 0), 0.85);
      block(x, z, 0.12);
    }
    const s0 = T.tor.at(0.0);
    for (const sx of [-1, 1]) {
      const x = s0.x - s0.tz * sx * 0.74, z = s0.z + s0.tx * sx * 0.74;
      const P = at(x, heightAt(x, z), z, 0);
      P.M.scale(new THREE.Vector3(1.14, 1.56, 1.14));
      halo(P.to(0, toro(P, L("big"), 1), 0), 0.8);
      block(x, z, 0.2);
    }
  }

  if (detail) {
    const { position, color } = terrain.geometry.attributes;
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), z = position.getZ(i);
      let occ = 0;
      for (const a of contacts) {
        if (Math.abs(x - a.x) > a.radius || Math.abs(z - a.z) > a.radius) continue;
        const r2 = ((x - a.x) ** 2 + (z - a.z) ** 2) / (a.radius * a.radius);
        occ = Math.max(occ, smooth(1, 0.05, r2));
      }
      if (occ) color.setXYZ(i, color.getX(i) * (1 - 0.18 * occ), color.getY(i) * (1 - 0.21 * occ), color.getZ(i) * (1 - 0.23 * occ));
    }
  }

  /* ---------------- 合并、描边、打标签 */
  const emit = (name, line, tag, mat = skMat) => {
    const list = BK[name];
    if (!list || !list.length) return null;
    const m = new THREE.Mesh(merge(list), mat);
    m.name = "sk-" + name;
    if (line > 0) { outlined(m, line); casters.add(m); }
    if (tag) { m.traverse((o) => { o.userData.what = tag; }); tagged.push(m); }
    root.add(m);
    return m;
  };
  // Fine details share the parent material and tap target in the soft style.
  const bigMesh = emit("big", 0.026);
  if (!bigMesh.children.length) {
    for (const key of Object.keys(BK)) if (key.endsWith("Fine") && BK[key.slice(0, -4)]) {
      BK[key.slice(0, -4)].push(...BK[key]);
      delete BK[key];
    }
  }
  emit("small", 0.012);
  emit("flat", 0);
  const groundMesh = emit("ground", 0.014, "isleground");
  emit("groundFine", 0, "isleground");
  for (const [name, tag, line] of [["shrine", "sk:shrine", 0.024], ["omikuji", "sk:omikuji", 0.014], ["ema", "sk:ema", 0.016], ["tea", "sk:tea", 0.024], ["koi", "sk:koi", 0.016], ["picnic", "sk:picnic", 0.016], ["shop", "sk:shop", 0.02]]) {
    emit(name, line, tag);
    emit(name + "Fine", 0, tag);
  }
  // 树冠单独一个网格（材质能变半透明：角色走到树底下时看得见）
  const canopyMat = glowToon(toon, U.glow, atlas ? { map: atlas, side: THREE.DoubleSide, alphaTest: .39 } : { opacity: 1 });
  const coverage = { value: 1 };
  if (atlas) {
    // Both sides share soft outward normals. Screen-space coverage fades an
    // entire stack of cards together, so overlapping layers cannot hide a player.
    const compile = canopyMat.onBeforeCompile;
    canopyMat.customProgramCacheKey = () => "sk3_tree";
    canopyMat.onBeforeCompile = (sh) => {
      compile(sh);
      sh.uniforms.coverage = coverage;
      sh.fragmentShader = "uniform float coverage;\n" + sh.fragmentShader
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal *= faceDirection;")
        .replace("#include <alphatest_fragment>", `#include <alphatest_fragment>
          vec3 plane = normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
          float facing = abs(dot(plane,normalize(vViewPosition)));
          if (diffuseColor.a * smoothstep(.31, .68, facing) < alphaTest) discard;
          ${gardenPaint?.coverage ?? "if (coverage < 1. && fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))) > coverage) discard;"}`);
    };
  }
  const canopyMesh = emit("canopy", 0.034, null, canopyMat);
  if (atlas) canopyMesh.raycast = noRay;
  const canopyLine = canopyMesh.children[0] ? canopyMesh.children[0].material : {}; // 柔和画风（不描边）下没有外壳子网格，以前这里直接报错、整座岛进不去
  // Keep whole quads and spread each density across every tree. No rebuild
  // when adaptive quality changes, and the fade shader still covers all cards.
  const cards = canopyMesh.geometry;
  const levels = [];
  if (atlas) {
    const src = cards.index.array, order = new src.constructor(src.length);
    let end = 0;
    for (const residue of [0, 4, 2, 6, 1, 5, 3, 7]) {
      for (let i = residue * 6; i < src.length; i += 48) {
        order.set(src.subarray(i, i + 6), end);
        end += 6;
      }
      levels.push(end);
    }
    cards.index.array = order;
  }
  const garden = gardenPaint?.garden({ root, terrain, T, skMat, toon, halos, contacts, canopyList, canopyMat,
    noise: vnoise, rng: mulberry, pondSD, beach, U, pier: PIER, mat: MAT, zen: ZEN, seaY: SY, reduced: REDUCED });
  let visibleCards = levels[7];
  function setQuality(q = 0) {
    garden?.quality(q);
    if (atlas) { visibleCards = levels[7 - q]; cards.setDrawRange(0, visibleCards); }
  }
  function setupShadows(sun) {
    cullStrips(terrain);
    root.traverse(o => {
      if (!o.castShadow) return;
      if (o === canopyMesh && atlas) {
        o.onBeforeShadow = () => cards.setDrawRange(0, levels[2]);
        o.onAfterShadow = () => cards.setDrawRange(0, visibleCards);
      } else if (casters.has(o)) {
        staticShadow(o, sun, o.name === "sk3_shrine" ? 0 : 0.00035);
        if (o === bigMesh || o === groundMesh) cullStrips(o);
      } else if (o.name !== "sk-bamboo") o.castShadow = false;
    });
  }
  let fadeK = 1;

  /* ---------------- 绘马（InstancedMesh，0..12 块）+ 求签纸条（0..10 条） */
  const emaIM = (() => {
    const sh = new THREE.Shape();
    sh.moveTo(-0.07, -0.05); sh.lineTo(0.07, -0.05); sh.lineTo(0.07, 0.025); sh.lineTo(0, 0.06); sh.lineTo(-0.07, 0.025); sh.closePath();
    const g = merge([
      part(new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }), COL.hinoki, [0, 0, -0.006]),
      part(new THREE.CircleGeometry(0.026, 12), 0xe8473a, [0, -0.005, 0.0075]),
      part(new THREE.BoxGeometry(0.018, 0.035, 0.016), 0xd9343a, [0, 0.07, 0]),
    ]);
    const im = new THREE.InstancedMesh(g, skMat, 12);
    const tints = [0xffffff, 0xfff0e0, 0xffe8f0, 0xf0f8ff, 0xfffbe8];
    shrineSpots.slotsEma.forEach((s, i) => {
      im.setMatrixAt(i, _m4.compose(s.p, _q.setFromEuler(_e.set(0.05 * Math.sin(i * 3), s.ry, 0.12 * Math.sin(i * 7.3))), ONE));
      im.setColorAt(i, _c.setHex(tints[i % tints.length]));
    });
    outlineInstanced(im, outlined, 0.006);
    setInstCount(im, 0);
    im.visible = false;
    im.traverse((o) => { o.userData.what = "sk:ema"; });
    root.add(im);
    return im;
  })();
  const omiIM = (() => {
    const g = merge([part(new THREE.BoxGeometry(0.026, 0.07, 0.006), 0xffffff, [0, -0.035, 0]), part(new THREE.SphereGeometry(0.016, 6, 4), 0xf4efe6, [0, 0.004, 0], 0, [1.3, 0.8, 0.8])]);
    const im = new THREE.InstancedMesh(g, skMat, 10);
    shrineSpots.slotsOmi.forEach((p, i) => im.setMatrixAt(i, _m4.compose(p, _q.setFromEuler(_e.set(0, 0.55 + Math.sin(i) * 0.2, Math.sin(i * 2.7) * 0.15)), ONE)));
    im.count = 0;
    im.visible = false;
    im.traverse((o) => { o.userData.what = "sk:omikuji"; });
    root.add(im);
    return im;
  })();

  /* ---------------- 竹子：竹竿（带描边）+ 竹叶（一簇簇细长的叶片） */
  {
    const SEG = 5, H = 3.2, segH = H / SEG, sp = [];
    if (detail) {
      const rings = [[0, 0.044, 0x609443]];
      for (let i = 1; i <= SEG; i++) {
        const y = segH * i, r = 0.044 - i * 0.004;
        rings.push([y - 0.08, r, 0x91c867], [y - 0.011, r + 0.008, 0x57853e], [y + 0.005, r + 0.008, 0xc3db77], [y + 0.016, r, 0x89bf56]);
      }
      sp.push(part(turned(6, rings, 0x85bf5a), "keep"));
    } else {
      for (let i = 0; i < SEG; i++) {
        const r0 = 0.044 - i * 0.004, r1 = r0 - 0.004;
        sp.push(part(new THREE.CylinderGeometry(r1, r0, segH, 6, 1, true), i % 2 ? 0x93c96f : 0x86c064, [0, segH * (i + 0.5), 0]));
        sp.push(part(new THREE.CylinderGeometry(r1 + 0.009, r1 + 0.009, 0.035, 6, 1, true), 0x6a9c4c, [0, segH * (i + 1), 0]));
      }
    }
    const stalkGeo = merge(sp);
    const NB = bamboo.length;
    const stalks = new THREE.InstancedMesh(stalkGeo, skMat, NB);
    stalks.name = "sk-bamboo";
    stalks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    stalks.frustumCulled = false;
    bamboo.forEach((b, i) => stalks.setColorAt(i, _c.setRGB(0.9 + (i % 3) * 0.05, 0.95 + (i % 2) * 0.05, 0.82 + (i % 4) * 0.05)));
    outlineInstanced(stalks, outlined, 0.012);
    root.add(stalks);
    // 叶簇
    let tuftGeo;
    if (detail) {
      tuftGeo = part(bambooSpray(), "keep");
    } else {
      const blade = new THREE.BufferGeometry();
      blade.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 0.12, 0.012, 0.045, 0.36, 0, 0, 0, 0, 0, 0.36, 0, 0, 0.12, 0.012, -0.045], 3));
      blade.computeVertexNormals();
      const bl = [];
      for (let k = 0; k < 7; k++) bl.push(part(blade, (x) => (x > 0.2 ? 0x8fd06a : 0x5fa84a), [0, 0, 0], [0, (k / 7) * Math.PI * 2 + k * 0.4, -0.35 - (k % 3) * 0.18], 0.9 + (k % 2) * 0.25));
      tuftGeo = merge(bl);
    }
    const leafMat = toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide });
    const tufts = [];
    bamboo.forEach((b, i) => { for (const [h, s] of [[0.62, 0.8], [0.8, 1.0], [0.96, 1.15]]) tufts.push({ i, h: h * H * b.hs, ry: rnd() * 6.3, s: s * (0.9 + rnd() * 0.3) }); });
    const leaves = new THREE.InstancedMesh(tuftGeo, leafMat, tufts.length);
    leaves.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    leaves.frustumCulled = false;
    leaves.raycast = noRay;
    root.add(leaves);
    stalks.raycast = noRay;
    const mS = new THREE.Matrix4(), mL = new THREE.Matrix4(), sc = new THREE.Vector3(), pp = new THREE.Vector3();
    const qs = bamboo.map(() => new THREE.Quaternion());
    const stepBamboo = (t) => {
      bamboo.forEach((b, i) => {
        const w = REDUCED ? 0 : 0.022;
        qs[i].setFromEuler(_e.set(b.lx + w * Math.sin(t * 0.9 + b.ph), 0, b.lz + w * Math.sin(t * 0.7 + b.ph * 1.7)));
        stalks.setMatrixAt(i, mS.compose(pp.set(b.x, b.y, b.z), qs[i], sc.set(1, b.hs, 1)));
      });
      tufts.forEach((f, k) => {
        const b = bamboo[f.i];
        mS.compose(pp.set(b.x, b.y, b.z), qs[f.i], ONE);
        mL.compose(_p.set(0, f.h, 0), _q.setFromEuler(_e.set(0, f.ry, 0)), sc.setScalar(f.s));
        leaves.setMatrixAt(k, mS.multiply(mL));
      });
      stalks.instanceMatrix.needsUpdate = true;
      leaves.instanceMatrix.needsUpdate = true;
    };
    stepBamboo(0);
    let bt = 0;
    updaters.push((t) => { if (REDUCED || Math.abs(t - bt) < 1 / 30) return; bt = t; stepBamboo(t); });
  }

  /* ---------------- 锦鲤 */
  const koiCol = (x, y, z) => { // 红白（纹样按位置随机一块块）
    const k = vnoise(z * 30 + 3, x * 30) + (y > 0.02 ? 0.25 : -0.4);
    return k > 0.15 ? 0xf0582e : 0xfffaf2;
  };
  const koiGeo = merge([
    part(new THREE.SphereGeometry(0.07, 12, 8), koiCol, [0, 0, 0], 0, [1, 0.55, 2.3]),
    part(new THREE.ConeGeometry(0.055, 0.13, 6), 0xffe2d0, [0, 0, -0.2], [-Math.PI / 2, 0, 0], [1, 1, 0.25]),
    part(new THREE.SphereGeometry(0.03, 6, 4), 0xfff2e8, [0.06, -0.01, 0.06], 0, [1, 0.25, 1.4]),
    part(new THREE.SphereGeometry(0.03, 6, 4), 0xfff2e8, [-0.06, -0.01, 0.06], 0, [1, 0.25, 1.4]),
  ]);
  const NKOI = 7;
  const koi = new THREE.InstancedMesh(koiGeo, skMat, NKOI);
  koi.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  koi.raycast = noRay;
  koi.frustumCulled = false;
  const KOI_TINT = [0xffffff, 0xffb46a, 0xffffff, 0xffe08a, 0x7a7a88, 0xffd0b8, 0xffffff];
  KOI_TINT.forEach((c, i) => koi.setColorAt(i, _c.setHex(c)));
  root.add(koi);
  const goldKoi = new THREE.Mesh(koiGeo, toon(0xffd34d, { emissive: 0xffa500, emissiveIntensity: 0.45 }));
  goldKoi.scale.setScalar(1.15);
  goldKoi.visible = false;
  goldKoi.raycast = noRay;
  root.add(goldKoi);
  const koiState = Array.from({ length: NKOI + 1 }, (_, i) => ({ ph: i * 0.9, sp: 0.22 + (i % 3) * 0.06, rx: 0.42 + (i % 4) * 0.1, rz: 0.22 + (i % 3) * 0.07, dir: i % 2 ? 1 : -1, ox: ((i % 3) - 1) * 0.15, oz: ((i % 2) - 0.5) * 0.12, pos: new THREE.Vector3(POND.x, -0.16, POND.z), yaw: 0 }));
  let fedT = -99, fedLast = false, fedPending = false, burstPending = null;
  const feedIn = teaSpots.feedIn;
  function stepKoi(t, dt) {
    const fk = clamp01((t - fedT) / 1.5) * (1 - smooth(18, 22, t - fedT));
    koiState.forEach((s, i) => {
      const a = t * s.sp * s.dir + s.ph;
      let x = POND.x - 0.1 + s.ox + Math.cos(a) * s.rx, z = POND.z + s.oz + Math.sin(a) * s.rz;
      if (fk > 0) {
        const b = t * 1.6 + i * 0.9, r = 0.1 + (i % 3) * 0.06;
        x = lerp(x, feedIn.x + Math.cos(b) * r, fk); z = lerp(z, feedIn.z + Math.sin(b) * r * 0.7, fk);
      }
      const px = s.pos.x, pz = s.pos.z;
      s.pos.x += (x - px) * Math.min(1, dt * 2.5); s.pos.z += (z - pz) * Math.min(1, dt * 2.5);
      const vx = s.pos.x - px, vz = s.pos.z - pz;
      if (vx * vx + vz * vz > 1e-8) s.yaw = Math.atan2(vx, vz);
      s.pos.y = -0.16 + Math.sin(t * 1.3 + i) * 0.012 + fk * 0.04;
      _q.setFromEuler(_e.set(-fk * 0.25, s.yaw + Math.sin(t * 7 + i) * 0.12, 0));
      if (i < NKOI) koi.setMatrixAt(i, _m4.compose(s.pos, _q, ONE));
      else { goldKoi.position.copy(s.pos); goldKoi.quaternion.copy(_q); }
    });
    koi.instanceMatrix.needsUpdate = true;
  }
  updaters.push((t, dt) => stepKoi(t, dt));

  /* ---------------- 花瓣：平时从各棵樱花树上飘下来，野餐时在一个点卷起一阵花瓣风 */
  const NPA = REDUCED ? 24 : 70, NBU = REDUCED ? 0 : 40;
  const petalGeo = new THREE.BufferGeometry(); // 一片花瓣：中间微微折起来的小菱形（4 个三角形）
  petalGeo.setAttribute("position", new THREE.Float32BufferAttribute([-0.045, 0, 0, 0, 0.008, 0.032, 0.045, 0, 0, -0.045, 0, 0, 0.045, 0, 0, 0, 0.008, -0.032, 0, 0.008, 0.032, 0.045, 0, 0, 0, 0.016, 0, 0, 0.016, 0, -0.045, 0, 0, 0, 0.008, 0.032], 3));
  petalGeo.computeVertexNormals();
  const petals = new THREE.InstancedMesh(petalGeo, toon(gardenPaint ? 0xff9fbf : 0xffc4d8, { side: THREE.DoubleSide, emissive: 0xff9fc0, emissiveIntensity: 0.15 }), NPA + NBU);
  petals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  petals.frustumCulled = false;
  petals.raycast = noRay;
  root.add(petals);
  const wsum = petalSrc.reduce((a, s) => a + s.w, 0);
  const pickSrc = () => { let r = rnd() * wsum; for (const s of petalSrc) { r -= s.w; if (r <= 0) return s; } return petalSrc[0]; };
  const respawn = (p, t, first) => {
    const s = pickSrc(), a = rnd() * 6.3, r = Math.sqrt(rnd()) * s.r;
    p.x = s.x + Math.cos(a) * r; p.z = s.z + Math.sin(a) * r; p.y = s.y + (first ? -rnd() * 2 : rnd() * 0.5);
    const lx = p.x + 0.6, lz = p.z + 0.2; // 大概落在哪（顺风飘一段）：水面上就浮在水面
    p.gy = Math.max(SY + 0.01, waterAt(lx, lz) ? -0.085 : heightAt(lx, lz) + 0.015); p.vy = 0.2 + rnd() * 0.15; p.ph = rnd() * 6.3; p.rest = 0; p.t0 = t;
  };
  const pst = Array.from({ length: NPA }, () => { const p = {}; respawn(p, 0, true); return p; });
  const burst = Array.from({ length: NBU }, (_, i) => ({ on: false, t0: 0, a: (i / NBU) * Math.PI * 2, r: 0.3 + (i % 5) * 0.1, h: 0.4 + (i % 7) * 0.15, c: new THREE.Vector3() }));
  const sc0 = new THREE.Vector3(1, 1, 1), sc1 = new THREE.Vector3(0, 0, 0);
  function stepPetals(t, dt) {
    for (let i = 0; i < NPA; i++) {
      const p = pst[i];
      if (p.rest > 0) { p.rest -= dt; if (p.rest <= 0) respawn(p, t, false); petals.setMatrixAt(i, _m4.compose(_p.set(p.x, p.gy, p.z), _q.setFromEuler(_e.set(0, p.ph, 0)), _s.setScalar(Math.min(1, p.rest)))); continue; }
      p.y -= p.vy * dt;
      p.x += (0.12 + Math.sin(t * 0.7 + p.ph) * 0.18) * dt;
      p.z += (0.04 + Math.cos(t * 0.9 + p.ph * 1.3) * 0.14) * dt;
      if (p.y <= p.gy) { p.y = p.gy; p.rest = 1.6 + rnd() * 1.5; }
      petals.setMatrixAt(i, _m4.compose(_p.set(p.x, p.y, p.z), _q.setFromEuler(_e.set(Math.sin(t * 2 + i) * 0.9, t + i, Math.cos(t * 1.7 + i) * 0.7)), sc0));
    }
    for (let i = 0; i < NBU; i++) {
      const b = burst[i], k = (t - b.t0) / 3.4;
      if (!b.on || k > 1 || k < 0) { if (k > 1) b.on = false; petals.setMatrixAt(NPA + i, _m4.compose(_p.set(0, -50, 0), _q.identity(), sc1)); continue; }
      const a = b.a + k * 7, r = b.r * (0.4 + k * 1.6), y = b.c.y + 0.1 + Math.sin(k * Math.PI) * b.h * 2.2 - k * 0.2;
      petals.setMatrixAt(NPA + i, _m4.compose(_p.set(b.c.x + Math.cos(a) * r, y, b.c.z + Math.sin(a) * r), _q.setFromEuler(_e.set(t * 3 + i, t * 2, i)), _s.setScalar(1.15 * (k > 0.85 ? (1 - k) / 0.15 : 1))));
    }
    petals.instanceMatrix.needsUpdate = true;
  }
  updaters.push((t, dt) => stepPetals(t, dt));

  /* ---------------- 夜里：灯晕 + 萤火虫（各一个 Points） */
  const glowTex = (glowSprite && glowSprite(0xffffff, 1).material.map) || makeGlowTex();
  const haloPts = makePoints(halos, glowTex, 1);
  root.add(haloPts);
  const NFF = REDUCED ? 8 : 26;
  const ffBase = [];
  const ffZones = [[POND.x, POND.z, 1.4, 0.25], [-2.3, 2.6, 0.9, 0.2], [4.2, -2.2, 1.3, 0.6], [-4.1, -0.3, 1.2, 0.3], [-1.9, -2.0, 0.9, 0.4]];
  for (let i = 0; i < NFF; i++) { const zn = ffZones[i % ffZones.length], a = rnd() * 6.3, r = Math.sqrt(rnd()) * zn[2]; ffBase.push({ x: zn[0] + Math.cos(a) * r, z: zn[1] + Math.sin(a) * r, y: 0.35 + rnd() * 0.9 + zn[3], ph: rnd() * 6.3, size: 0.16 + rnd() * 0.08, color: i % 3 ? 0xd8ff7a : 0xfff0a0 }); }
  ffBase.forEach((f) => { f.y += Math.max(0, heightAt(f.x, f.z)); });
  const flies = makePoints(ffBase, glowTex, 1);
  flies.frustumCulled = false;
  flies.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
  root.add(flies);
  let nightK = 0;
  updaters.push((t) => {
    const flick = 0.9 + 0.06 * Math.sin(t * 7.3) * Math.sin(t * 3.1) + 0.04 * Math.sin(t * 17.0);
    U.glow.value = nightK * 0.95 * flick;
    haloPts.userData.U.uK.value = nightK * 1.25;
    haloPts.userData.U.uT.value = t;
    haloPts.visible = nightK > 0.01;
    const fu = flies.userData.U;
    fu.uK.value = smooth(0.35, 0.9, nightK);
    fu.uT.value = t * 0.6;
    flies.visible = fu.uK.value > 0.01;
    if (flies.visible) {
      const pa = flies.geometry.attributes.position;
      ffBase.forEach((f, i) => pa.setXYZ(i, f.x + Math.sin(t * 0.37 + f.ph) * 0.35, f.y + Math.sin(t * 0.8 + f.ph * 2) * 0.18, f.z + Math.cos(t * 0.29 + f.ph) * 0.35));
      pa.needsUpdate = true;
    }
  });

  /* ---------------- 交互点 / 站位 */
  const V = (x, z, y) => new THREE.Vector3(x, y ?? heightAt(x, z), z);
  const grounded = (v) => V(v.x, v.z);
  const spots = {
    pierTip: V(PIER.x, PIER.z1 - 0.4, deckY),
    pierMid: V(PIER.x, Math.min(PIER.z1 - 1.4, Math.max(PIER.z0 + 1.0, 5.85)), deckY),
    omikuji: grounded(shrineSpots.omikuji),
    ema: grounded(shrineSpots.ema),
    shrine: grounded(shrineSpots.front),
    teaDoor: grounded(teaSpots.door),
    koiFeed: grounded(teaSpots.feed),
    picnic: grounded(matSpot.edge),
    shop: grounded(shopSpots.front),
    natives: { kitsune: V(SHRINE.x + (shrine ? 2.14 : 1.6), -5.3), tanuki: grounded(teaSpots.tanuki), maneki: shopSpots.maneki },
    residents: [V(2.34, -1.54), V(-0.6, 3.2), V(-4.65, 2.35)],
    photo: V(-1.18, -3.55), // 山顶前沿：背后是神社，前面能看到整座岛和海
  };
  // 三位岛民站着朝哪（rotation.y；0 = 朝 +z 镜头）：狐狸巫女看着参道，狸猫朝茶屋门口，招财猫在柜台后面朝客人
  const nativeRot = { kitsune: -0.2, tanuki: TEA.rot + 0.5, maneki: SHOP.rot };

  /* ---------------- 接口 */
  function deckAt(x, z) {
    if (Math.abs(x - PIER.x) < PIER.half && z > PIER.z0 && z < PIER.z1) return deckY;
    const dx = x - BR.x, dz = z - BR.z, u = dx * BR.c - dz * BR.s, v = dx * BR.s + dz * BR.c;
    if (Math.abs(v) < BR.halfW && Math.abs(u) < BR.half) return archY(u);
    return null;
  }
  function setNight(k) { nightK = clamp01(k); for (const f of nightFns) f(nightK); }
  let nativesSized = false;
  function update(t, dt = 1 / 60, focus) {
    // moduleLand attaches the three natives as siblings after construction.
    if (!nativesSized && root.parent) {
      const natives = root.parent.children.filter(o => o.userData.what === "islenpc" && o.userData.id.startsWith("native:"));
      if (natives.length) {
        for (const o of natives) o.scale.multiplyScalar(0.8);
        nativesSized = true;
      }
    }
    // 喂鱼 / 花瓣风在下一帧才按当前时间开始（在第一次 update 之前调用也不会丢）
    if (fedPending) { fedT = t; fedPending = false; }
    if (burstPending) { const c = burstPending; burstPending = null; burst.forEach((b, i) => { b.on = true; b.t0 = t + (i % 8) * 0.04; b.c.copy(c); }); }
    garden?.follow(focus);
    for (const f of updaters) f(t, dt);
    // 角色走到树冠底下：树冠变半透明（focus = 一个或几个角色位置）
    let under = false;
    if (focus) for (const p of Array.isArray(focus) ? focus : [focus]) if (p && canopyList.some((c) => (p.x - c.x) ** 2 + (p.z - c.z) ** 2 < c.r * c.r)) under = true;
    fadeK += ((under ? 0.3 : 1) - fadeK) * Math.min(1, dt * 6);
    if (atlas) { coverage.value = fadeK > .99 ? 1 : fadeK; return; }
    // 切换透明模式时刷新着色器，否则 OPAQUE 仍会强制 alpha = 1
    if (canopyMat.transparent !== (fadeK < 0.99)) {
      canopyMat.needsUpdate = true;
      if (canopyMesh.children.length) canopyLine.needsUpdate = true;
      if (bloom) bloom.mesh.material.needsUpdate = true;
    }
    canopyMat.opacity = canopyLine.opacity = fadeK;
    canopyMat.transparent = canopyLine.transparent = fadeK < 0.99;
    canopyMat.depthWrite = canopyLine.depthWrite = fadeK > 0.95;
    if (bloom) { bloom.mesh.material.opacity = fadeK; bloom.mesh.material.transparent = fadeK < 0.99; bloom.mesh.material.depthWrite = fadeK > 0.95; }
  }
  function feedKoi() { fedPending = true; } // 锦鲤游到喂食点附近转圈，~20 秒后散开
  function setKoi({ fed, gold } = {}) {
    if (fed && !fedLast) feedKoi();
    fedLast = !!fed;
    goldKoi.visible = !!gold;
  }
  function setPicnic(on) { picnicFood.visible = !!on; }
  function setEmaCount(n) { n = Math.max(0, Math.min(12, n | 0)); setInstCount(emaIM, n); emaIM.visible = n > 0; }
  function setOmikujiTied(n) { n = Math.max(0, Math.min(10, n | 0)); omiIM.count = n; omiIM.visible = n > 0; }
  function burstPetals(pos) {
    const c = pos || spots.picnic;
    burstPending = new THREE.Vector3(c.x, c.y ?? heightAt(c.x, c.z), c.z);
  }
  setNight(0);
  update(0, 0);
  // 调试：网格数、三角形数（描边外壳也算），按网格排个序
  function stats() {
    let tris = 0, meshes = 0;
    const per = [];
    root.traverse((o) => {
      if (!o.isMesh && !o.isPoints) return;
      meshes++;
      const g = o.geometry, n = Math.min(g.drawRange.count, g.index ? g.index.count : g.attributes.position.count) / 3;
      const k = o.isInstancedMesh ? n * o.count : o.isPoints ? 0 : n;
      tris += k;
      per.push([(o.name || (o.parent && o.parent.name + ">") || o.type), Math.round(k)]);
    });
    per.sort((a, b) => b[1] - a[1]);
    return { meshes, tris: Math.round(tris), blockers: blockers.length, halos: halos.length, bamboo: bamboo.length, top: per.slice(0, 14) };
  }

  return {
    root, beforeRender: garden?.render, setupShadows, setQuality, heightAt: walkHeight, waterAt, deckAt, blockers, spots, nativeRot,
    update, setNight, setKoi, feedKoi, setPicnic, setEmaCount, setOmikujiTied, burstPetals,
    canopy: canopyList.map(({ x, z, r }) => ({ x, z, r })),
    pier: { x: PIER.x, z0: PIER.z0, z1: PIER.z1, half: PIER.half, deckY },
    bridge: { x: BR.x, z: BR.z, rot: BR.rot, half: BR.half, halfW: BR.halfW, arch: BR.arch },
    tagged, stats,
  };
}

/* ================================================================ 主岛上能摆的日式小装饰 */
// 每件原点在地面中心，宽 ≤ 0.9、高 ≤ 1.3，≤ 6 次绘制（一个顶点色网格 + 描边 + 可能一个光晕 / 一条小鱼）
export function buildJapanDecor(id, { toon, outlined }) {
  const root = new THREE.Group();
  root.name = "jp-" + id;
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
  // anim 读这个值，点亮光晕和灯纸（不用真的点光源：主岛上多摆几盏也不会让所有材质重新编译）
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

  if (id === "stone_lantern") {
    const hy = toroParts(P, list, 1.4);
    finish(0.022);
    nightLight(0, hy, 0);
    root.userData.anim = lampAnim;
  } else if (id === "mini_torii") {
    toriiParts(P, list, 0.57, 1.12);
    for (const sx of [-1, 1]) P(list, new THREE.BoxGeometry(0.16, 0.05, 0.16), COL.stoneD, [sx * 0.285, 0.025, 0]);
    // 一条小小的注连绳
    const rope = new THREE.CatmullRomCurve3([[-0.28, 0.82], [0, 0.76], [0.28, 0.82]].map(([x, y]) => new THREE.Vector3(x, y, 0.05)));
    P(list, new THREE.TubeGeometry(rope, 12, 0.02, 6), COL.straw);
    for (const x of [-0.12, 0.12]) for (let k = 0; k < 3; k++) P(list, new THREE.BoxGeometry(0.035, 0.04, 0.006), 0xffffff, [x + (k % 2 ? 0.015 : 0), 0.73 - k * 0.04, 0.07], [0, 0, k % 2 ? -0.3 : 0.3]);
    finish(0.018);
  } else if (id === "bamboo_fence") {
    fenceParts(list, -0.4, 0, 0.4, 0, () => 0);
    finish(0.01);
  } else if (id === "chochin_string") {
    for (const sx of [-1, 1]) { P(list, new THREE.CylinderGeometry(0.03, 0.035, 1.18, 7), COL.woodD, [sx * 0.4, 0.59, 0]); P(list, new THREE.SphereGeometry(0.04, 8, 6), COL.woodD, [sx * 0.4, 1.2, 0]); }
    const sag = (x) => 1.1 - 0.12 * (1 - (x / 0.4) ** 2);
    const rope = new THREE.CatmullRomCurve3([-0.4, -0.2, 0, 0.2, 0.4].map((x) => new THREE.Vector3(x, sag(x), 0)));
    P(list, new THREE.TubeGeometry(rope, 16, 0.008, 4), 0x3a2a22);
    [-0.22, 0, 0.22].forEach((x, i) => chochinParts(P, list, x, sag(x) - 0.2, 0, 0.8, [0xe8473a, 0xfff2dc, 0xe8473a][i]));
    finish(0.012);
    nightLight(0, 0.93, 0.05, 0xffa860, 1.1);
    root.userData.anim = lampAnim;
  } else if (id === "koi_pond") {
    // 圆圆的小池子：一圈石头 + 水面 + 一片睡莲 + 两条锦鲤
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, r = 0.06 + (i % 3) * 0.018; P(list, softRock(r, i, 0.7, 8), [0xc4bab0, 0xb1a69b, 0xd0c7bc][i % 3], [Math.cos(a) * 0.35, r * 0.3, Math.sin(a) * 0.35], i); }
    P(list, new THREE.CylinderGeometry(0.36, 0.36, 0.03, 24), COL.pondBed, [0, 0.0, 0]);
    P(list, new THREE.CylinderGeometry(0.09, 0.09, 0.01, 14, 1, false, 0.3, Math.PI * 2 - 0.6), 0x6cc06a, [0.15, 0.062, -0.12], 1);
    for (let k = 0; k < 5; k++) { const pa = (k / 5) * Math.PI * 2; P(list, new THREE.SphereGeometry(0.03, 8, 6), 0xffb7cf, [0.15 + Math.cos(pa) * 0.03, 0.08, -0.12 + Math.sin(pa) * 0.03], -pa, [0.6, 0.5, 1.2]); }
    finish(0.014);
    const water = new THREE.Mesh(new THREE.CircleGeometry(0.34, 28), new THREE.MeshToonMaterial({ color: 0x6cc7d4, gradientMap: mat.gradientMap, transparent: true, opacity: 0.62, depthWrite: false }));
    water.rotation.x = -Math.PI / 2; water.position.y = 0.055; water.renderOrder = 2;
    root.add(water);
    const fishGeo = merge([
      part(new THREE.SphereGeometry(0.035, 10, 6), (x, y, z) => (vnoise(z * 60, x * 60) + (y > 0 ? 0.3 : -0.4) > 0.15 ? 0xf0582e : 0xfffaf2), [0, 0, 0], 0, [1, 0.55, 2.3]),
      part(new THREE.ConeGeometry(0.03, 0.07, 6), 0xffe2d0, [0, 0, -0.1], [-Math.PI / 2, 0, 0], [1, 1, 0.25]),
    ]);
    const fish = new THREE.InstancedMesh(fishGeo, mat, 2);
    fish.setColorAt(0, _c.setHex(0xffffff)); fish.setColorAt(1, _c.setHex(0xffc070));
    root.add(fish);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3();
    root.userData.anim = (t) => {
      for (let i = 0; i < 2; i++) {
        const dir = i ? -1 : 1, a = t * (0.5 + i * 0.15) * dir + i * 2, r = 0.14 + i * 0.07;
        p.set(Math.cos(a) * r, 0.03, Math.sin(a) * r);
        q.setFromEuler(e.set(0, Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir) + Math.sin(t * 7 + i) * 0.12, 0)); // 顺着游的方向
        fish.setMatrixAt(i, m4.compose(p, q, ONE));
      }
      fish.instanceMatrix.needsUpdate = true;
    };
    root.userData.anim(0);
  } else {
    throw new Error("unknown japan decor: " + id);
  }
  return { root };
}
export const JAPAN_DECOR_IDS = ["stone_lantern", "mini_torii", "bamboo_fence", "chochin_string", "koi_pond"];
