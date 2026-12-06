// 小游戏：岛上藏宝 / 钓鱼大赛 / 默契大考验，外加赢家拿到的"愿望券"。
// 游戏状态存在 meta 表（一个 key 一个 JSON），不放 events —— events 会原样发给两边的浏览器，
// 藏宝位置、对方的答案在揭晓前不能出现在那里。events 里只记"发生了什么"（给动态流和推送用）。
//
// GET  /games?who=me|her        → 全部游戏状态（按 who 过滤掉不该看到的）
// POST /games {who, game, op, ...}
//   hunt  : hide {x, z, box?} / dig {x, z} / cancel
//   derby : challenge / cast {spot, bait} / hook {cid, react} / land {cid, ok, q, perfect} / release / quit
//   quiz  : submit {self:[5], guess:[5]}
// 愿望券：赢家拿到 wishgrant（服务器发），写内容走 POST /events kind=wish（item = grant 的 id，box = 密文），
//         对方兑现后发 kind=wishdone（item = wish 的 id）。

import { FISH } from "../../site/fishdata.js";
import { RECIPES } from "../../site/lifedata.js";
import { DERBY, TAG_BAIT, FREE_BAITS, KINGS, combosOf } from "../../site/derbydata.js";
import { catchable, fishWeight } from "./life.js";

export const GAME_KINDS = ["wish", "wishdone"];

// ---------------------------------------------------------------- 工具
const now = () => Date.now();
const rand01 = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
const other = (who) => (who === "me" ? "her" : "me");
async function getMeta(env, k, dflt = null) {
  const r = await env.DB.prepare("SELECT v FROM meta WHERE k = ?").bind(k).first();
  if (!r) return dflt;
  try { return JSON.parse(r.v); } catch { return dflt; }
}
const setMeta = (env, k, v) => env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES (?, ?)").bind(k, JSON.stringify(v)).run();
async function addEvent(env, who, kind, item = null, n = null) {
  const r = await env.DB.prepare("INSERT INTO events (ts, who, kind, item, n) VALUES (?, ?, ?, ?, ?)").bind(now(), who, kind, item, n).run();
  return r.meta.last_row_id;
}
const num = (v, lo, hi) => typeof v === "number" && Number.isFinite(v) && v >= lo && v <= hi;
const r2 = (v) => Math.round(v * 100) / 100;

// ---------------------------------------------------------------- 岛上藏宝
// 坐标是小岛自己的坐标系（和 3D 场景 world 组一致）。v20 起整座岛能走的地方都能藏（网页按寻路网格挑点，这里只做范围检查）。
const HUNT_MAX = 10, FOUND_R = 0.5; // v21：地图变大，铲子 8 → 10，冷热范围放大
// v26：主岛整体放大 1.25 倍（和 site/island3d.js 的 ISLE_K 一致），地标坐标跟着乘，冷热范围也放大一点
// v49：再扩到 1.55（高台也加深了），冷热范围跟着岛一起放大
const ISLE_K = 1.55;
const BAND_K = ISLE_K / 1.25;
const BANDS = [[1.35 * BAND_K, "hot"], [2.5 * BAND_K, "warm"], [4.0 * BAND_K, "cool"], [Infinity, "cold"]];
const LANDMARKS = [
  ["大树", 1.95, -1.25], ["双人床", -1.55, -0.85], ["路灯", -2.6, 0.1], ["码头", 0.59, 2.38],
  ["扭蛋机", 2.95, 1.75], ["花瓶", 1.35, 1.45], ["瀑布", -1.25, -2.95], ["岛中心", 0, 0],
  ["小木屋", -0.6, -4.65], ["菜地", 1.3, -5.0], ["小桥", -3.1, -1.75], ["前面的沙滩", 0.2, 4.6],
].map(([n, x, z]) => [n, x * ISLE_K, z * ISLE_K]);
function huntHint(h) {
  const d = (l) => Math.hypot(l[1] - h.x, l[2] - h.z);
  const near = [...LANDMARKS].sort((a, b) => d(a) - d(b))[0];
  if (h.digs.length === 3) return `宝藏离【${near[0]}】最近`;
  if (h.digs.length === 6) return `宝藏在【${near[0]}】旁边大约 ${Math.max(1, Math.round(d(near) / 0.5))} 步`;
  return null;
}
function huntView(h, who) {
  if (!h) return null;
  const v = { id: h.id, hider: h.hider, ts: h.ts, max: h.max, status: h.status, digs: h.digs, hints: h.hints, box: h.status === "live" && who !== h.hider ? null : h.box };
  if (who === h.hider || h.status !== "live") { v.x = h.x; v.z = h.z; }
  return v;
}
async function hunt(env, b, deps) {
  const h = await getMeta(env, "hunt");
  const live = h && h.status === "live";
  if (b.op === "hide") {
    if (live) return { error: "a hunt is already live", status: 409 };
    if (!num(b.x, -7 * ISLE_K, 7 * ISLE_K) || !num(b.z, -8.2 * ISLE_K, 7 * ISLE_K) || Math.hypot(b.x, b.z) > 8.0 * ISLE_K) return { error: "bad spot", status: 400 };
    if (b.box != null && (typeof b.box !== "string" || b.box.length > 2048 || !/^[A-Za-z0-9+/=]+\.[A-Za-z0-9+/=]+$/.test(b.box))) return { error: "bad box", status: 400 };
    const id = now();
    const nh = { id, hider: b.who, x: r2(b.x), z: r2(b.z), ts: id, max: HUNT_MAX, digs: [], hints: [], status: "live", box: b.box || null };
    await setMeta(env, "hunt", nh);
    const eid = await addEvent(env, b.who, "hunt", "hide", null);
    return { ok: true, hunt: huntView(nh, b.who), eid, push: { kind: "hunt", item: "hide" } };
  }
  if (!live) return { error: "no live hunt", status: 409 };
  if (b.op === "cancel") {
    if (b.who !== h.hider || h.digs.length) return { error: "cannot cancel", status: 409 };
    h.status = "cancel";
    await setMeta(env, "hunt", h);
    const eid = await addEvent(env, b.who, "hunt", "cancel", null);
    return { ok: true, hunt: huntView(h, b.who), eid };
  }
  if (b.op === "dig") {
    if (b.who === h.hider) return { error: "hider cannot dig", status: 409 };
    if (!num(b.x, -7 * ISLE_K, 7 * ISLE_K) || !num(b.z, -7.5 * ISLE_K, 7 * ISLE_K)) return { error: "bad spot", status: 400 };
    const dist = Math.hypot(b.x - h.x, b.z - h.z);
    const found = dist <= FOUND_R;
    const band = found ? "found" : BANDS.find(([r]) => dist < r)[1];
    h.digs.push({ x: r2(b.x), z: r2(b.z), band, ts: now() });
    const hint = found ? null : huntHint(h);
    if (hint) h.hints.push(hint);
    let result = null;
    if (found || h.digs.length >= h.max) {
      h.status = found ? "found" : "lost";
      const winner = found ? b.who : h.hider;
      const stars = found ? 1 + (h.max - h.digs.length) : 2;
      await deps.mint(env, `hunt:${h.id}`, stars);
      await grantWish(env, winner, `hunt:${h.id}`);
      await pushHist(env, "hunt_hist", { id: h.id, hider: h.hider, digs: h.digs.length, found, winner });
      result = { winner, stars, found };
    }
    await setMeta(env, "hunt", h);
    const eid = await addEvent(env, b.who, "dig", band, h.digs.length);
    if (result) await addEvent(env, result.winner, "hunt", found ? "found" : "lost", h.digs.length);
    return { ok: true, band, dist: found ? 0 : null, hint, result, hunt: huntView(h, b.who), eid, push: result ? { kind: "hunt", item: found ? "found" : "lost" } : null };
  }
  return { error: "bad op", status: 400 };
}

// ---------------------------------------------------------------- 钓鱼大赛 2.0（v17）
// 每人 5 竿，24 小时内打完。规则数据在 site/derbydata.js（和网页共用）。
//   cast {spot, bait}  甩竿：服务器定"多久咬钩"，挂饵就扣背包里的菜（或者用这场送的免费饵）
//   hook {cid, react}  咬钩后拉：这时才抽鱼（快手 ≤400ms 抽两次取好的）；返回稀有度给网页定收线难度，鱼是什么先不说
//   land {cid, ok, q, perfect}  收线小游戏的结果：q 0..1 越高鱼越大；ok=false 就是鱼挣脱了
//   release            放生刚钓上的那一竿，竿数退回来（每场 2 次）
//   quit               认输
// 鱼王：两个人钓上来的分数都算对鱼王的伤害，体力打空它就浮出水面，下一竿（谁先甩谁的）就是它，钓上来 +120 分；
//       挣脱了恢复 30% 体力，要再打一遍。鱼王这一竿不占比赛的竿数。
// 状态写入用 compare-and-swap（两个人同时钓也不会互相覆盖）。
const DERBY_TTL = DERBY.ttlH * 3600000;
const PTS = DERBY.pts;
export function luckyFish(day) {
  const n = Math.floor(Date.parse(day + "T00:00:00Z") / 86400000);
  const from = Object.keys(FISH).filter((id) => (FISH[id].spot === "sea" || FISH[id].spot === "pool") && !FISH[id].cond && FISH[id].kind === "fish" && (FISH[id].rarity === "common" || FISH[id].rarity === "rare"));
  return from[((n * 7 + 3) % from.length + from.length) % from.length];
}
function pickW(list) { // [[x, w], ...]
  let t = list.reduce((a, x) => a + x[1], 0) * rand01();
  for (const x of list) if ((t -= x[1]) < 0) return x[0];
  return list[0][0];
}
function derbyRoll(spot, fe, bait) {
  if (bait === "dark") { const all = Object.keys(FISH).filter((id) => FISH[id].spot === spot); return all[Math.floor(rand01() * all.length)]; }
  const ids = Object.keys(FISH).filter((id) => catchable(id, spot, fe));
  return pickW(ids.map((id) => {
    const r = FISH[id].rarity;
    let w = fishWeight(id);
    if (bait === "sea" && r !== "common") w *= 2;
    if (bait === "star") w *= r === "epic" ? 2 : r === "legend" ? 4 : 1;
    return [id, w];
  }));
}
const RANK = { common: 0, rare: 1, epic: 2, legend: 3 };
function scoreFish(id, q, bait, lucky, spot, perfect) {
  const f = FISH[id], k = 0.75 + 0.55 * q + (bait === "sweet" ? 0.2 : 0);
  let pts = (f.kind === "item" && f.rarity === "common" ? DERBY.junkPts : PTS[f.rarity]) * (0.8 + 0.5 * q) * (bait === "sweet" ? 1.15 : 1) * (bait === "double" ? 0.6 : 1);
  if (id === lucky) pts *= 2;
  return { f: id, rarity: f.rarity, cm: Math.max(1, Math.round((f.cm || 20) * k)), pts: Math.round(pts), lucky: id === lucky, big: k >= 1.2, spot, perfect: !!perfect };
}
const castPts = (c) => c.pts || 0;
function derbyScore(d, who) {
  const p = d.p[who], base = p.casts.reduce((a, c) => a + castPts(c), 0), combos = combosOf(p.casts, FISH);
  const king = d.king && d.king.landed === who ? DERBY.kingBonus : 0;
  return { base, combos, king, total: base + combos.bonus + king };
}
function derbyView(d) {
  if (!d) return null;
  const strip = (who) => { const p = d.p[who], sc = derbyScore(d, who); return { casts: p.casts, total: sc.total, base: sc.base, combos: sc.combos.got, prog: sc.combos.prog, kingPts: sc.king, pending: !!p.pend, releases: p.releases ?? DERBY.releases, free: p.free || null, freeUsed: !!p.freeUsed }; };
  const k = d.king && { f: d.king.f, hp: Math.max(0, d.king.hp), max: d.king.max, up: !!d.king.up, landed: d.king.landed || null, cm: d.king.cm || null, escapes: d.king.escapes || 0 };
  return { id: d.id, v: d.v || 1, by: d.by, ts: d.ts, until: d.until, max: d.max, lucky: d.lucky, status: d.status, winner: d.winner ?? null, king: k, p: { me: strip("me"), her: strip("her") } };
}
async function derbyFinish(env, d, deps, force, fx) {
  if (d.status !== "live") return null;
  d.status = "done";
  const a = derbyScore(d, "me").total, b = derbyScore(d, "her").total;
  d.winner = force || (a === b ? null : a > b ? "me" : "her");
  fx.push(async () => {
    await deps.mint(env, `derby:${d.id}`, 3);
    if (d.winner) {
      await grantWish(env, d.winner, `derby:${d.id}`);
      await setMeta(env, "trophy", { who: d.winner, game: "derby", pts: Math.max(a, b), until: now() + 7 * 86400000 });
    }
    await pushHist(env, "derby_hist", { id: d.id, me: a, her: b, winner: d.winner, king: d.king ? d.king.landed || null : undefined });
    await addEvent(env, d.winner || "sys", "derby", "end", null);
  });
  return { winner: d.winner, me: a, her: b };
}
// 读 → 改 → 只有没被别人改过才写（最多重试 8 次）。fn 返回 { error } 时不写；fx 里的副作用写成功后才做
async function derbyMutate(env, deps, fn) {
  for (let i = 0; i < 8; i++) {
    const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'derby'").first();
    const raw = r ? r.v : null;
    let d = null;
    try { d = raw ? JSON.parse(raw) : null; } catch { d = null; }
    const fx = [];
    let out;
    if (d && d.status === "live" && now() > d.until) await derbyFinish(env, d, deps, null, fx); // 过期了：先结算，再照常处理这次请求
    out = await fn(d, fx);
    const nd = out && out.next !== undefined ? out.next : d;
    if (out && out.error && !fx.length) return out;
    const v = JSON.stringify(nd);
    let ok;
    if (v === raw) ok = true;
    else if (raw === null) ok = (await env.DB.prepare("INSERT OR IGNORE INTO meta (k, v) VALUES ('derby', ?)").bind(v).run()).meta.changes === 1;
    else ok = (await env.DB.prepare("UPDATE meta SET v = ? WHERE k = 'derby' AND v = ?").bind(v, raw).run()).meta.changes === 1;
    if (ok) { for (const f of fx) { const e = await f(); if (typeof e === "number" && out && !out.eid) out.eid = e; } if (out) delete out.next; return out; }
    await new Promise((res) => setTimeout(res, 20 + rand01() * 60));
  }
  return { error: "busy, try again", status: 503 };
}
async function derbyLoad(env, deps) {
  const d = await getMeta(env, "derby");
  if (d && d.status === "live" && now() > d.until) await derbyMutate(env, deps, () => ({ ok: true }));
  return getMeta(env, "derby");
}
const doneAll = (d) => d.p.me.casts.length >= d.max && d.p.her.casts.length >= d.max && !(d.king && d.king.up && !d.king.landed);
function baitOf(key) { // 背包里的菜 → 鱼饵种类
  if (!key || !key.startsWith("d:")) return null;
  const rid = key.split(":")[1];
  const tag = rid === "dark" ? "dark" : RECIPES[rid] && RECIPES[rid].tag;
  return TAG_BAIT[tag] || null;
}
async function derby(env, b, deps) {
  if (b.op === "challenge") {
    return derbyMutate(env, deps, (d) => {
      if (d && d.status === "live") return { error: "a derby is already live", status: 409 };
      const id = now(), [lo, hi] = DERBY.kingHp, hp = Math.round(lo + rand01() * (hi - lo));
      const player = () => ({ casts: [], pend: null, releases: DERBY.releases, free: pickW(FREE_BAITS), freeUsed: false });
      const nd = { v: 2, id, by: b.who, ts: id, until: id + DERBY_TTL, max: DERBY.casts, lucky: luckyFish(deps.bjDay()), status: "live",
        king: { f: KINGS[Math.floor(rand01() * KINGS.length)], hp, max: hp, up: false, landed: null, escapes: 0 },
        p: { me: player(), her: player() } };
      const out = { ok: true, derby: derbyView(nd), next: nd, push: { kind: "derby", item: "start" } };
      return out;
    }).then(async (out) => { if (out.ok) out.eid = await addEvent(env, b.who, "derby", "start", null); return out; });
  }
  // 挂饵要先从背包里扣菜（背包在 life 状态里，单独的 CAS）；后面比赛状态写失败就把菜退回去
  let baitKind = null, bagKey = null;
  if (b.op === "cast" && b.bait && b.bait !== "free") {
    baitKind = baitOf(b.bait);
    if (!baitKind) return { error: "bad bait", status: 400 };
    bagKey = b.bait;
  }
  const spot = b.spot === "pool" ? "pool" : "sea";
  const fe = b.op === "cast" ? await deps.fishEnv(b.who) : null;
  if (bagKey) { const t = await deps.bagTake(env, bagKey); if (t && t.error) return t; }
  const out = await derbyMutate(env, deps, async (d, fx) => {
    if (!d || d.status !== "live") return { error: "no live derby", status: 409 };
    const me = d.p[b.who];
    me.releases ??= DERBY.releases;
    const kingUp = d.king && d.king.up && !d.king.landed;
    if (b.op === "quit") {
      me.casts.push(...Array.from({ length: Math.max(0, d.max - me.casts.length) }, () => ({ f: null, pts: 0, quit: true, ts: now() })));
      me.pend = null;
      const result = await derbyFinish(env, d, deps, other(b.who), fx);
      return { ok: true, result, derby: derbyView(d), eid: 0 };
    }
    if (b.op === "cast") {
      if (me.casts.length >= d.max && !kingUp) return { error: "no casts left", status: 409 };
      if (me.pend && me.pend.fish) me.casts.push({ f: null, pts: 0, miss: "escape", ts: now() }); // 上一竿咬了钩没收完：算挣脱
      let bait = baitKind;
      if (b.bait === "free") { if (me.freeUsed || !me.free) return { error: "free bait used", status: 409 }; bait = me.free; me.freeUsed = true; }
      const king = !!kingUp;
      me.pend = { cid: crypto.getRandomValues(new Uint32Array(1))[0], at: now(), bite: Math.round((king ? 2200 : 1600) + rand01() * 2600), spot, bait, fe, king };
      return { ok: true, cid: me.pend.cid, bite: me.pend.bite, king, bait, used: me.casts.length, max: d.max };
    }
    if (b.op === "hook") {
      const p = me.pend;
      if (!p || p.cid !== b.cid || p.fish) return { error: "no such cast", status: 409 };
      const react = num(b.react, 0, 60000) ? Math.round(b.react) : null;
      const early = now() - p.at < p.bite - 400;
      if (early || react == null || react > 1500) {
        me.pend = null;
        const miss = early ? "early" : "slow";
        if (p.king) return { ok: true, miss, king: true, derby: derbyView(d) }; // 鱼王这一竿不占竿数
        const rec = { f: null, pts: 0, react, miss, bait: p.bait, ts: now() };
        me.casts.push(rec);
        fx.push(() => addEvent(env, b.who, "dfish", "miss", 0));
        const result = doneAll(d) ? await derbyFinish(env, d, deps, null, fx) : null;
        return { ok: true, miss, cast: rec, result, derby: derbyView(d) };
      }
      const quick = react <= 400;
      let ids;
      if (p.king) ids = [d.king.f];
      else {
        const roll = () => { let id = derbyRoll(p.spot, p.fe, p.bait); if (quick) { const alt = derbyRoll(p.spot, p.fe, p.bait); if (RANK[FISH[alt].rarity] > RANK[FISH[id].rarity]) id = alt; } return id; };
        ids = p.bait === "double" ? [roll(), roll()] : [roll()];
      }
      p.fish = ids; p.quick = quick; p.react = react; p.hookAt = now();
      const top = p.king ? "king" : ids.map((id) => FISH[id].rarity).sort((x, y) => RANK[y] - RANK[x])[0];
      return { ok: true, diff: top, n: ids.length, quick, sweet: p.bait === "sweet", king: !!p.king };
    }
    if (b.op === "land") {
      const p = me.pend;
      if (!p || p.cid !== b.cid || !p.fish) return { error: "no such cast", status: 409 };
      me.pend = null;
      const q = num(b.q, 0, 1) ? b.q : 0, perfect = !!b.perfect && b.ok;
      if (p.king) {
        if (!b.ok) {
          d.king.up = false; d.king.escapes = (d.king.escapes || 0) + 1; d.king.hp = Math.round(d.king.max * DERBY.kingRegen);
          fx.push(() => addEvent(env, b.who, "dking", "escape", 0));
          const result = doneAll(d) ? await derbyFinish(env, d, deps, null, fx) : null;
          return { ok: true, king: true, escaped: true, result, derby: derbyView(d) };
        }
        const kf = scoreFish(d.king.f, Math.max(q, 0.6), null, null, p.spot, perfect);
        d.king.landed = b.who; d.king.up = false; d.king.cm = Math.round(kf.cm * 2.2);
        fx.push(async () => {
          const e = await addEvent(env, b.who, "dking", d.king.f, DERBY.kingBonus);
          await deps.mint(env, `derbyking:${d.id}`, DERBY.kingStars);
          if (deps.onCatch) await deps.onCatch(env, b.who, d.king.f, d.king.cm, p.spot);
          return e;
        });
        const result = doneAll(d) ? await derbyFinish(env, d, deps, null, fx) : null;
        return { ok: true, king: true, landed: { f: d.king.f, cm: d.king.cm, pts: DERBY.kingBonus }, result, derby: derbyView(d) };
      }
      let rec;
      if (!b.ok) rec = { f: null, pts: 0, miss: "escape", bait: p.bait, spot: p.spot, ts: now() };
      else {
        const fish = p.fish.map((id) => scoreFish(id, q, p.bait, d.lucky, p.spot, perfect));
        const best = fish.slice().sort((x, y) => y.pts - x.pts)[0];
        rec = { f: best.f, rarity: best.rarity, cm: best.cm, pts: fish.reduce((a, x) => a + x.pts, 0), lucky: fish.some((x) => x.lucky), fish, quick: p.quick, react: p.react, q: Math.round(q * 100) / 100, perfect, bait: p.bait, spot: p.spot, ts: now() };
      }
      me.casts.push(rec);
      let surfaced = false;
      if (rec.pts && d.king && !d.king.landed && !d.king.up) {
        d.king.hp -= rec.pts;
        if (d.king.hp <= 0) { d.king.up = true; surfaced = true; }
      }
      fx.push(async () => {
        const e = await addEvent(env, b.who, "dfish", rec.f || "miss", rec.pts);
        if (surfaced) await addEvent(env, b.who, "dking", "up", 0);
        if (rec.fish && deps.onCatch) for (const x of rec.fish) await deps.onCatch(env, b.who, x.f, x.cm, x.spot);
        return e;
      });
      const result = doneAll(d) ? await derbyFinish(env, d, deps, null, fx) : null;
      return { ok: true, cast: rec, surfaced, used: me.casts.length, max: d.max, result, derby: derbyView(d) };
    }
    if (b.op === "debug_king" && deps.dev) { d.king.hp = Math.min(d.king.hp, b.hp ?? 5); return { ok: true, derby: derbyView(d) }; }
    if (b.op === "release") {
      const last = me.casts[me.casts.length - 1];
      if (me.pend) return { error: "still fishing", status: 409 };
      if (!last || !last.f || last.released) return { error: "nothing to release", status: 409 };
      if (me.releases <= 0) return { error: "no releases left", status: 409 };
      if (now() - last.ts > 5 * 60000) return { error: "too late", status: 409 };
      me.casts.pop(); me.releases--;
      if (d.king && !d.king.landed) { d.king.hp += last.pts; if (d.king.up && d.king.hp > 0) d.king.up = false; }
      fx.push(() => addEvent(env, b.who, "dfish", "release", -last.pts));
      return { ok: true, released: last.f, derby: derbyView(d) };
    }
    return { error: "bad op", status: 400 };
  });
  if (bagKey && out && out.error) await deps.bagAdd(env, { [bagKey]: 1 }).catch(() => {}); // 没甩出去：菜退回背包
  return out;
}

// ---------------------------------------------------------------- 默契大考验
// 每天 5 道选择题（按北京时间的日期固定），每人先选自己的答案，再猜对方会选什么。
// 两人都交卷才揭晓：猜中对方一题 +1，满分 10。答案存在 meta 里，交卷前对方拿不到。
const QUIZ = [
  ["周末最理想的早上是？", ["睡到自然醒", "早起去吃早餐", "赖床刷手机", "起来运动一下"]],
  ["突然多出一天假，你会？", ["在家躺平", "出门逛街", "约朋友吃饭", "说走就走去旅行"]],
  ["吵架以后你更希望对方？", ["马上来哄", "先让我冷静一下", "直接抱抱", "认真讲清楚道理"]],
  ["最想一起去的地方？", ["海边", "雪山", "热闹的大城市", "安静的小镇"]],
  ["奶茶甜度你一般点？", ["全糖", "七分糖", "三分糖", "不要糖"]],
  ["最喜欢的约会方式？", ["一起吃好吃的", "看电影", "逛街压马路", "宅家打游戏"]],
  ["火锅锅底选？", ["牛油麻辣", "鸳鸯锅", "番茄锅", "菌汤锅"]],
  ["收到礼物最开心的是？", ["手写的信", "想要很久的东西", "意外的小惊喜", "一起体验的活动"]],
  ["心情不好时最想？", ["一个人待着", "找人聊天", "吃顿好的", "睡一觉"]],
  ["最想养的宠物？", ["猫", "狗", "兔子", "仓鼠"]],
  ["旅行时你是哪种人？", ["做好详细攻略", "大概有个计划", "走到哪算哪", "跟着对方走"]],
  ["更喜欢哪个季节？", ["春天", "夏天", "秋天", "冬天"]],
  ["晚上几点睡最舒服？", ["11 点前", "12 点左右", "1 点左右", "2 点以后"]],
  ["最拿手的一件事？", ["做饭", "收拾整理", "安慰人", "找好吃的"]],
  ["拍照时你更喜欢？", ["拍别人", "被拍", "自拍", "拍风景"]],
  ["最受不了对方哪种行为？", ["不回消息", "迟到", "敷衍", "乱花钱"]],
  ["一起看电影选？", ["爱情片", "喜剧片", "恐怖片", "动画片"]],
  ["点外卖最常点？", ["米饭快餐", "麻辣烫/面", "汉堡炸鸡", "轻食沙拉"]],
  ["更想住在？", ["市中心的公寓", "郊区带院子的房子", "海边", "山里"]],
  ["遇到难题你会？", ["自己硬扛", "马上问人", "先放一放", "上网查"]],
  ["最想一起学的东西？", ["做饭", "跳舞", "一门外语", "一种乐器"]],
  ["生日最想怎么过？", ["两个人安静过", "一群朋友热闹过", "出去旅行", "收到惊喜就好"]],
  ["你觉得自己更像？", ["小猫", "小狗", "小熊", "小兔子"]],
  ["零食首选？", ["薯片", "巧克力", "辣条", "水果"]],
  ["表达喜欢的方式更像？", ["说出来", "做行动", "送东西", "黏在一起"]],
  ["假期睡懒觉能睡到？", ["9 点", "11 点", "下午 1 点", "看心情"]],
  ["一起出门你负责？", ["规划路线", "拍照", "找吃的", "拎包"]],
  ["下雨天最想做什么？", ["在家听雨", "睡觉", "看剧", "出去踩水"]],
  ["最怕的东西？", ["虫子", "黑", "打针", "高处"]],
  ["理想中的晚饭？", ["自己做", "下馆子", "点外卖", "随便吃点"]],
  ["和对方视频时你更常在？", ["床上", "书桌前", "沙发上", "路上"]],
  ["最想收到对方哪句话？", ["我想你了", "辛苦了", "我在呢", "你最棒"]],
  ["压力大的时候会？", ["疯狂吃东西", "刷手机", "运动", "找人倾诉"]],
  ["你更像早鸟还是夜猫？", ["早鸟", "夜猫", "看情况", "都不是，一直困"]],
  ["喜欢的天气？", ["大晴天", "阴天", "下雨", "下雪"]],
  ["生气时你通常会？", ["不说话", "直接说出来", "哭", "过一会儿就好"]],
  ["如果中了一百万？", ["存起来", "去旅行", "买房", "给家人"]],
  ["网购时你是？", ["看到就买", "加购物车等打折", "比价很久", "很少网购"]],
  ["更喜欢哪种见面方式？", ["机场接机", "约在餐厅", "直接到对方家", "给对方一个惊喜"]],
  ["最喜欢的颜色系？", ["粉色系", "蓝色系", "绿色系", "黑白灰"]],
  ["朋友聚会时你是？", ["气氛担当", "安静吃饭", "负责拍照", "照顾大家"]],
  ["最想一起完成的事？", ["一起旅行", "一起养宠物", "一起装修小家", "一起做顿大餐"]],
];
function quizFor(day) {
  const n = Math.floor(Date.parse(day + "T00:00:00Z") / 86400000);
  // v21：每天 1 道（按天轮换）
  const start = (((n * 7) % QUIZ.length) + QUIZ.length) % QUIZ.length;
  return Array.from({ length: QUIZ_N }, (_, i) => (start + i * 3) % QUIZ.length);
}
const QUIZ_N = 1;
const validPicks = (a) => Array.isArray(a) && a.length === QUIZ_N && a.every((x) => Number.isInteger(x) && x >= 0 && x <= 3);
function quizScore(a, b) {
  let s = 0, same = 0;
  for (let i = 0; i < Math.min(a.self.length, b.self.length); i++) {
    if (a.guess[i] === b.self[i]) s++;
    if (b.guess[i] === a.self[i]) s++;
    if (a.self[i] === b.self[i]) same++;
  }
  return { score: s, same };
}
async function quizState(env, who, deps) {
  const day = deps.bjDay();
  const qs = quizFor(day);
  const mine = await getMeta(env, `quiz:${day}:${who}`);
  const theirs = await getMeta(env, `quiz:${day}:${other(who)}`);
  const both = !!(mine && theirs);
  const hist = await getMeta(env, "quiz_hist", []);
  return {
    day, questions: qs.map((i) => ({ q: QUIZ[i][0], opts: QUIZ[i][1] })),
    mine, theirsDone: !!theirs, theirs: mine ? theirs : null,
    result: both ? quizScore(who === "me" ? mine : theirs, who === "me" ? theirs : mine) : null,
    total: hist.reduce((a, h) => a + h.score, 0), rounds: hist.length, hist: hist.slice(-14),
  };
}
async function quiz(env, b, deps) {
  if (b.op !== "submit") return { error: "bad op", status: 400 };
  if (!validPicks(b.self) || !validPicks(b.guess)) return { error: "bad picks", status: 400 };
  const day = deps.bjDay();
  if (await getMeta(env, `quiz:${day}:${b.who}`)) return { error: "already submitted", status: 409 };
  await setMeta(env, `quiz:${day}:${b.who}`, { self: b.self, guess: b.guess, ts: now() });
  const eid = await addEvent(env, b.who, "quiz", day, null);
  const theirs = await getMeta(env, `quiz:${day}:${other(b.who)}`);
  let result = null;
  if (theirs) {
    const mine = { self: b.self, guess: b.guess };
    const r = quizScore(b.who === "me" ? mine : theirs, b.who === "me" ? theirs : mine);
    const stars = 1 + r.score; // v21：一题，两个人都猜中 +3
    await deps.mint(env, `quiz:${day}`, stars);
    await pushHist(env, "quiz_hist", { day, score: r.score, same: r.same }, 400);
    result = { ...r, stars };
  }
  return { ok: true, eid, result, quiz: await quizState(env, b.who, deps), push: { kind: "quiz", item: result ? "done" : "submit" } };
}

// ---------------------------------------------------------------- 石头剪刀布（三局两胜）
// 出拳先交给服务器保管，两个人都出了才揭晓这一局（谁也偷看不到）。平局不算，重来。
// 发起时可以押一张愿望券（赢的人拿）。每天第一场打完小岛 +1 ⭐。12 小时没打完就作废。
const RPS_TTL = 12 * 3600000, RPS_WIN = 2;
const beats = (a, b) => (b - a + 3) % 3 === 1; // 0 石头 1 剪刀 2 布
function rpsView(m, who) {
  if (!m) return null;
  return { id: m.id, by: m.by, ts: m.ts, until: m.until, stake: m.stake, status: m.status, winner: m.winner ?? null, rounds: m.rounds, wins: m.wins,
    picked: { me: m.picks.me != null, her: m.picks.her != null }, myPick: m.picks[who] };
}
async function rpsLoad(env) {
  const m = await getMeta(env, "rps");
  if (m && m.status === "live" && now() > m.until) { m.status = "expired"; await setMeta(env, "rps", m); }
  return m;
}
async function rps(env, b, deps) {
  const m = await rpsLoad(env);
  const live = m && m.status === "live";
  if (b.op === "challenge") {
    if (live) return { error: "a match is already live", status: 409 };
    const id = now();
    const nm = { id, by: b.who, ts: id, until: id + RPS_TTL, stake: b.stake === "wish" ? "wish" : "none", picks: { me: null, her: null }, rounds: [], wins: { me: 0, her: 0 }, status: "live" };
    await setMeta(env, "rps", nm);
    const eid = await addEvent(env, b.who, "rps", "start", nm.stake === "wish" ? 1 : 0);
    return { ok: true, rps: rpsView(nm, b.who), eid, push: { kind: "rps", item: "start" } };
  }
  if (!live) return { error: "no live match", status: 409 };
  if (b.op === "quit") {
    m.status = "done"; m.winner = other(b.who);
    await rpsFinish(env, m, deps);
    await setMeta(env, "rps", m);
    return { ok: true, rps: rpsView(m, b.who), eid: 0 };
  }
  if (b.op !== "pick") return { error: "bad op", status: 400 };
  if (!(Number.isInteger(b.r) && b.r >= 0 && b.r <= 2)) return { error: "bad pick", status: 400 };
  if (m.picks[b.who] != null) return { error: "already picked", status: 409 };
  m.picks[b.who] = b.r;
  let round = null;
  if (m.picks.me != null && m.picks.her != null) {
    const a = m.picks.me, c = m.picks.her;
    round = { me: a, her: c, w: a === c ? null : beats(a, c) ? "me" : "her", ts: now() };
    m.rounds.push(round);
    if (round.w) m.wins[round.w]++;
    m.picks = { me: null, her: null };
    if (m.wins.me >= RPS_WIN || m.wins.her >= RPS_WIN || m.rounds.length >= 15) {
      m.status = "done";
      m.winner = m.wins.me === m.wins.her ? null : m.wins.me > m.wins.her ? "me" : "her";
      await rpsFinish(env, m, deps);
    }
  }
  await setMeta(env, "rps", m);
  const eid = await addEvent(env, b.who, "rps", round ? (m.status === "done" ? "end" : "round") : "pick", null);
  return { ok: true, round, rps: rpsView(m, b.who), eid };
}
async function rpsFinish(env, m, deps) {
  const day = deps.bjDay();
  await deps.mint(env, `rps:${day}`, 1);
  if (m.winner && m.stake === "wish") await grantWish(env, m.winner, `rps:${m.id}`);
  await pushHist(env, "rps_hist", { id: m.id, wins: m.wins, winner: m.winner ?? null, stake: m.stake });
}

// ---------------------------------------------------------------- 愿望券 / 历史
async function grantWish(env, who, source) { await addEvent(env, who, "wishgrant", source, null); }
async function pushHist(env, k, rec, keep = 30) {
  const h = await getMeta(env, k, []);
  h.push(rec);
  await setMeta(env, k, h.slice(-keep));
}
async function wishes(env) {
  const { results } = await env.DB.prepare("SELECT id, ts, who, kind, item, box FROM events WHERE kind IN ('wishgrant', 'wish', 'wishdone') ORDER BY id").all();
  const grants = [];
  const byGrant = {};
  for (const r of results) {
    if (r.kind === "wishgrant") { const g = { id: r.id, ts: r.ts, who: r.who, source: r.item, wish: null, done: null }; grants.push(g); byGrant[r.id] = g; }
    else if (r.kind === "wish") { const g = byGrant[Number(r.item)]; if (g && !g.wish) g.wish = { id: r.id, ts: r.ts, box: r.box }; }
  }
  for (const r of results) if (r.kind === "wishdone") { const g = grants.find((x) => x.wish && x.wish.id === Number(r.item)); if (g) g.done = { ts: r.ts, who: r.who }; }
  return grants.reverse().slice(0, 40);
}
// POST /events 里 wish / wishdone 的额外校验（index.js 调用）
export async function checkWishEvent(env, e) {
  if (e.kind === "wish") {
    if (!/^\d+$/.test(e.item || "") || !e.box) return "bad wish";
    const g = await env.DB.prepare("SELECT who FROM events WHERE id = ? AND kind = 'wishgrant'").bind(Number(e.item)).first();
    if (!g || g.who !== e.who) return "not your coupon";
    if (await env.DB.prepare("SELECT 1 FROM events WHERE kind = 'wish' AND item = ?").bind(e.item).first()) return "already written";
  }
  if (e.kind === "wishdone") {
    if (!/^\d+$/.test(e.item || "")) return "bad wish";
    const w = await env.DB.prepare("SELECT who FROM events WHERE id = ? AND kind = 'wish'").bind(Number(e.item)).first();
    if (!w || w.who === e.who) return "not yours to fulfil";
    if (await env.DB.prepare("SELECT 1 FROM events WHERE kind = 'wishdone' AND item = ?").bind(e.item).first()) return "already done";
  }
  return null;
}

// ---------------------------------------------------------------- 入口
export async function gamesGet(env, who, deps) {
  const trophy = await getMeta(env, "trophy");
  return {
    now: now(),
    hunt: huntView(await getMeta(env, "hunt"), who),
    huntHist: await getMeta(env, "hunt_hist", []),
    derby: derbyView(await derbyLoad(env, deps)),
    derbyHist: await getMeta(env, "derby_hist", []),
    lucky: luckyFish(deps.bjDay()),
    quiz: await quizState(env, who, deps),
    rps: rpsView(await rpsLoad(env), who),
    rpsHist: await getMeta(env, "rps_hist", []),
    wishes: await wishes(env),
    trophy: trophy && trophy.until > now() ? trophy : null,
  };
}
export async function gamesPost(env, b, deps) {
  if (b.game === "hunt") return hunt(env, b, deps);
  if (b.game === "derby") return derby(env, b, deps);
  if (b.game === "quiz") return quiz(env, b, deps);
  if (b.game === "rps") return rps(env, b, deps);
  return { error: "bad game", status: 400 };
}
