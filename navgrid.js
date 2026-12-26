// 寻路网格（v19）：整座主岛按 0.15 的格子算"能不能走 + 站在多高"，角色点哪走到哪、能上高台（木梯 / 左边的缓坡）、
// 下沙滩、过小桥、走上码头。网格分几帧在空闲时算完（手机上一次算完会卡），算好之前 ready() 是 false，调用方退回老办法。
//   buildNav({ heightAt, waterAt, SEA_Y, DOCK, BRIDGE, bridgeRot, ladder, blockers }) →
//     { ready(), walkable(x, z), nearest(p), path(from, to) → [Vector3], groundY(x, z), setBlockers(list) }
import * as THREE from "three";

const CELL = 0.15;
const STEP_MAX = 0.22; // 相邻两格的高度差超过这个就是崖，不能直接走

// o.bounds：网格范围（默认主岛 x -6.2..6.2、z -7..6.8）；o.deckAt(x, z) → y | null：额外的可走平台（桥、栈桥），优先于地形
export function buildNav(o) {
  const B = o.bounds || { x0: -6.2, z0: -7.0, x1: 6.2, z1: 6.8 };
  const X0 = B.x0, Z0 = B.z0, NX = Math.ceil((B.x1 - B.x0) / CELL), NZ = Math.ceil((B.z1 - B.z0) / CELL);
  const N = NX * NZ;
  const hy = new Float32Array(N), base = new Uint8Array(N), ok = new Uint8Array(N);
  let blockers = o.blockers || [], ready = false;
  const idx = (i, j) => j * NX + i;
  const cx = (i) => X0 + (i + 0.5) * CELL, cz = (j) => Z0 + (j + 0.5) * CELL;
  const toI = (x) => Math.floor((x - X0) / CELL), toJ = (z) => Math.floor((z - Z0) / CELL);
  const inside = (i, j) => i >= 0 && j >= 0 && i < NX && j < NZ;

  // 特殊地面：码头、小桥、木梯（地形高度管不到它们）
  const D0 = o.DOCK || { dir: new THREE.Vector3(0, 0, 1), base: new THREE.Vector3(0, 0, 999), len: 0 };
  const dDir = D0.dir, dLenSet = D0.len, dPerp = new THREE.Vector3(-dDir.z, 0, dDir.x), dLen = dLenSet || (D0.tip ? D0.tip.length() - D0.base.length() + 0.45 : 0);
  const bc = Math.cos(o.bridgeRot || 0), bs = Math.sin(o.bridgeRot || 0);
  function special(x, z) {
    if (o.deckAt) { const y = o.deckAt(x, z); if (y != null) return y; }
    const rx = x - D0.base.x, rz = z - D0.base.z;
    const t = rx * dDir.x + rz * dDir.z, w = rx * dPerp.x + rz * dPerp.z;
    if (t > -0.35 && t < dLen && Math.abs(w) < (D0.half || 0.27)) return t < 0.15 ? null : (D0.deckY ?? 0.015);
    // 桥：局部坐标的 z 是桥长方向（±0.68），x 是宽（±0.26）
    if (!o.BRIDGE) return ladderY(x, z);
    const bx = x - o.BRIDGE.x, bz = z - o.BRIDGE.z;
    const lx = bx * bc - bz * bs, lz = bx * bs + bz * bc;
    if (Math.abs(lx) < 0.24 && Math.abs(lz) < 0.78) return 0.02 + 0.1 * (1 - (lz / 0.78) ** 2);
    return ladderY(x, z);
  }
  function ladderY(x, z) {
    const L = o.ladder;
    if (L && Math.abs(x - L.x) < 0.2 && z < L.zBot + 0.25 && z > L.zTop - 0.1) {
      const k = Math.max(0, Math.min(1, (L.zBot + 0.25 - z) / (L.zBot + 0.25 - (L.zTop - 0.1))));
      return { y: k * L.top, ladder: true };
    }
    return null;
  }

  function block(i, j) {
    const x = cx(i), z = cz(j);
    for (const b of blockers) if ((x - b.x) ** 2 + (z - b.z) ** 2 < b.r * b.r) return true;
    return false;
  }
  function refreshOk() { for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const k = idx(i, j); ok[k] = base[k] && !block(i, j) ? 1 : 0; } }

  // 分批算高度：每次最多 ~8ms
  let row = 0;
  function work(deadline) {
    const t0 = performance.now();
    while (row < NZ && performance.now() - t0 < 8) {
      for (let i = 0; i < NX; i++) {
        const x = cx(i), z = cz(row), k = idx(i, row);
        const sp = special(x, z);
        if (sp != null) { hy[k] = typeof sp === "object" ? sp.y : sp; base[k] = typeof sp === "object" ? 3 : 2; continue; } // 2 = 码头 / 桥，3 = 木梯（都不看坡度）
        const h = o.heightAt(x, z);
        hy[k] = h;
        base[k] = h > o.SEA_Y + 0.14 && !o.waterAt(x, z) ? 1 : 0;
      }
      row++;
    }
    if (row < NZ) return schedule();
    // 坡度：和四邻的高度差太大就不能走（特殊地面除外）
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const k = idx(i, j);
      if (base[k] !== 1) continue;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const ni = i + di, nj = j + dj;
        if (!inside(ni, nj)) continue;
        const nk = idx(ni, nj);
        if (base[nk] === 1 && Math.abs(hy[nk] - hy[k]) > STEP_MAX) { base[k] = 0; break; }
      }
    }
    refreshOk();
    ready = true;
    if (o.onReady) o.onReady();
  }
  const schedule = () => (window.requestIdleCallback ? requestIdleCallback(work, { timeout: 200 }) : setTimeout(work, 16));
  schedule();

  const cellOk = (i, j) => inside(i, j) && ok[idx(i, j)] === 1;
  const stepOk = (a, b) => Math.abs(hy[a] - hy[b]) <= (base[a] === 3 && base[b] === 3 ? 0.5 : base[a] === 3 || base[b] === 3 ? 0.3 : STEP_MAX); // 梯子上一格高得多
  function walkable(x, z) { return ready && cellOk(toI(x), toJ(z)); }
  function nearestCell(x, z, maxR = 40) {
    const i0 = toI(x), j0 = toJ(z);
    if (cellOk(i0, j0)) return [i0, j0];
    let best = null, bd = Infinity;
    for (let r = 1; r <= maxR && !best; r++) {
      for (let di = -r; di <= r; di++) for (let dj = -r; dj <= r; dj++) {
        if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
        const i = i0 + di, j = j0 + dj;
        if (!cellOk(i, j)) continue;
        const d = (cx(i) - x) ** 2 + (cz(j) - z) ** 2;
        if (d < bd) { bd = d; best = [i, j]; }
      }
    }
    return best;
  }
  function nearest(p) {
    const c = nearestCell(p.x, p.z);
    if (!c) return null;
    if (cellOk(toI(p.x), toJ(p.z))) return new THREE.Vector3(p.x, groundY(p.x, p.z), p.z);
    return new THREE.Vector3(cx(c[0]), hy[idx(c[0], c[1])], cz(c[1]));
  }
  function groundY(x, z) {
    // 双线性插值格子中心的高度；只用能走 / 特殊地面的格子，避免被崖下的格子拉低
    const fx = (x - X0) / CELL - 0.5, fz = (z - Z0) / CELL - 0.5, i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j;
    let sum = 0, w = 0, c0 = idx(Math.max(0, Math.min(NX - 1, Math.round(fx))), Math.max(0, Math.min(NZ - 1, Math.round(fz))));
    for (const [di, dj, ww] of [[0, 0, (1 - u) * (1 - v)], [1, 0, u * (1 - v)], [0, 1, (1 - u) * v], [1, 1, u * v]]) {
      const a = i + di, b = j + dj;
      if (!inside(a, b)) continue;
      const k = idx(a, b);
      if (!base[k] || Math.abs(hy[k] - hy[c0]) > STEP_MAX) continue;
      sum += hy[k] * ww; w += ww;
    }
    return w > 0 ? sum / w : hy[c0];
  }
  // 两格之间直线能不能走（拉直路径用）
  function lineOk(a, b) {
    const ax = cx(a % NX), az = cz(Math.floor(a / NX)), bx = cx(b % NX), bz = cz(Math.floor(b / NX));
    const n = Math.ceil(Math.hypot(bx - ax, bz - az) / (CELL * 0.5));
    let prev = a;
    for (let s = 1; s <= n; s++) {
      const x = ax + (bx - ax) * s / n, z = az + (bz - az) * s / n, i = toI(x), j = toJ(z);
      if (!cellOk(i, j)) return false;
      const k = idx(i, j);
      if (!stepOk(prev, k)) return false;
      prev = k;
    }
    return true;
  }
  // A*（8 方向），返回拉直过的路径点（含高度）
  const g = new Float32Array(N), from = new Int32Array(N), seen = new Uint8Array(N);
  function path(p0, p1) {
    if (!ready) return null;
    const s = nearestCell(p0.x, p0.z, 8), e = nearestCell(p1.x, p1.z);
    if (!s || !e) return null;
    const S = idx(s[0], s[1]), E = idx(e[0], e[1]);
    seen.fill(0); g.fill(Infinity); from.fill(-1);
    const hh = (k) => Math.hypot((k % NX) - e[0], Math.floor(k / NX) - e[1]);
    // 二叉堆（按 f = g + h 取最小）
    const hk = [], hf = [];
    const push = (k, f) => { let i = hk.length; hk.push(k); hf.push(f); while (i > 0) { const pa = (i - 1) >> 1; if (hf[pa] <= hf[i]) break; [hk[pa], hk[i]] = [hk[i], hk[pa]]; [hf[pa], hf[i]] = [hf[i], hf[pa]]; i = pa; } };
    const pop = () => {
      const top = hk[0], lk = hk.pop(), lf = hf.pop();
      if (hk.length) { hk[0] = lk; hf[0] = lf; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < hk.length && hf[l] < hf[m]) m = l; if (r < hk.length && hf[r] < hf[m]) m = r; if (m === i) break; [hk[m], hk[i]] = [hk[i], hk[m]]; [hf[m], hf[i]] = [hf[i], hf[m]]; i = m; } }
      return top;
    };
    g[S] = 0; push(S, hh(S));
    let found = S === E;
    while (hk.length && !found) {
      const k = pop();
      if (k === E) { found = true; break; }
      if (seen[k]) continue;
      seen[k] = 1;
      const i = k % NX, j = Math.floor(k / NX);
      for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
        if (!di && !dj) continue;
        const ni = i + di, nj = j + dj;
        if (!cellOk(ni, nj)) continue;
        const nk = idx(ni, nj);
        if (seen[nk] || !stepOk(k, nk)) continue;
        if (di && dj && (!cellOk(i + di, j) || !cellOk(i, j + dj))) continue; // 不斜着切墙角
        const ng = g[k] + (di && dj ? 1.414 : 1);
        if (ng < g[nk]) { g[nk] = ng; from[nk] = k; push(nk, ng + hh(nk)); }
      }
    }
    if (!found) return null;
    const cells = [];
    for (let k = E; k !== -1; k = from[k]) cells.push(k);
    cells.reverse();
    // 拉直：能直线走过去的中间点都省掉
    const keep = [cells[0]];
    let a = 0;
    while (a < cells.length - 1) {
      let b = cells.length - 1;
      while (b > a + 1 && !lineOk(cells[a], cells[b])) b--;
      keep.push(cells[b]); a = b;
    }
    const pts = keep.slice(1).map((k) => new THREE.Vector3(cx(k % NX), hy[k], cz(Math.floor(k / NX))));
    // 终点用点击的原位置（如果它本身能走）
    if (pts.length && cellOk(toI(p1.x), toJ(p1.z))) pts[pts.length - 1].set(p1.x, groundY(p1.x, p1.z), p1.z);
    return pts;
  }
  function setBlockers(list) { blockers = list || []; if (ready) refreshOk(); }
  // 调试 / 测试：能走的格子数、某格的信息
  const stats = () => ({ ready, cells: N, walk: ok.reduce((a, v) => a + v, 0) });
  return { ready: () => ready, walkable, nearest, path, groundY, setBlockers, stats, CELL };
}
