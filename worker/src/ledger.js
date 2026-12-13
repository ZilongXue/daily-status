// v65 账本缓存：省 D1 的 rows_read（免费额度每天 500 万行）。
// 以前每次 /wallet、/farm、/life 都要把 events / catches 整表扫一遍（钱包十来条查询、菜地那条 OR 查询走不了索引），
// 两个人玩一天就读了几百万行。events 和 catches 只追加、从不改也不删，所以可以把钱包、菜地、图鉴要用的东西
// 折叠成一份摘要存在 meta('ledger')，每次只读"上次之后新加的行"（主键范围），读取量从"整表"变成"几行"。
// 摘要的结构变了就把 VER 加一，下一次请求会从头重建一遍（只扫一次全表）。
const VER = 1;
const LAST_FISH = 20; // 保底要看最近 PITY-1 竿（PITY = 15）
const bjDay = (ts = Date.now()) => new Date(ts + 8 * 3600000).toISOString().slice(0, 10);

function fresh() {
  return {
    ver: VER, ev: 0, ca: 0,
    earned: 0, spent: 0,
    buys: [], gachas: [], places: {}, moves: {}, worn: {}, recent: [], lastFish: [],
    day: {}, // { "2026-12-13": { fish: {me, her}, gacha: {me, her}, pool: {me, her} } }，只留最近 3 天
    farm: { ups: {}, seeds: {}, plots: [] },
    book: {}, // fish -> [条数, 最大 cm, 第一条的 id, ts, who]
  };
}
const bump = (L, ts, k, who) => {
  const d = (L.day[bjDay(ts)] ||= {});
  const m = (d[k] ||= {});
  m[who] = (m[who] || 0) + 1;
};

// 衣服的部位表在 index.js 里（OUTFIT_SLOT），模块加载时登记进来，免得循环引用
let outfitSlot = {};
export const setOutfitSlots = (m) => { outfitSlot = m; };

function applyEvent(L, e) {
  const k = e.kind;
  if (k === "star" && e.who === "sys") {
    L.earned += e.n || 0;
    L.recent.unshift({ ts: e.ts, item: e.item, n: e.n });
    if (L.recent.length > 30) L.recent.length = 30;
  }
  if (k === "buy" || k === "fish" || k === "gacha" || k === "spend") L.spent += e.n || 0;
  if (k === "buy") L.buys.push(e.item);
  if (k === "gacha") {
    if (e.item != null && !/^seed/.test(e.item) && !/^stars/.test(e.item) && !L.gachas.includes(e.item)) L.gachas.push(e.item);
    bump(L, e.ts, "gacha", e.who);
  }
  if (k === "fish") {
    bump(L, e.ts, "fish", e.who);
    L.lastFish.unshift(e.item);
    if (L.lastFish.length > LAST_FISH) L.lastFish.length = LAST_FISH;
  }
  if (k === "place") L.places[e.item] = e.n;
  if (k === "move") L.moves[e.item] = e.n;
  if (k === "wear") {
    const w = L.worn;
    if (e.n) { for (const x of Object.keys(w)) if (outfitSlot[x] === outfitSlot[e.item]) delete w[x]; w[e.item] = 1; }
    else delete w[e.item];
  }
  // 菜地：和以前 farmState 里按 id 顺序回放的逻辑一模一样（地块先按最多 9 块记，输出时再按有没有扩建截断）
  const F = L.farm;
  if (k === "spend" && typeof e.item === "string" && e.item.startsWith("farmup:")) F.ups[e.item.slice(7)] = e.ts;
  if (k === "seed" && e.item) F.seeds[e.item] = (F.seeds[e.item] || 0) + 1;
  if (k === "farm" && e.item) {
    const [act, crop] = e.item.split(":");
    if (act === "useseed") { if (F.seeds[crop]) F.seeds[crop]--; return; }
    const p = e.n;
    if (!(p >= 0 && p < 64)) return;
    while (F.plots.length <= p) F.plots.push(null);
    if (act === "plant") F.plots[p] = { crop, planted: e.ts, days: [], lastWater: null };
    if (act === "water" && F.plots[p]) { const d = bjDay(e.ts); if (!F.plots[p].days.includes(d)) F.plots[p].days.push(d); F.plots[p].lastWater = e.ts; }
    if (act === "harvest") F.plots[p] = null;
  }
}

function applyCatch(L, c) {
  const b = L.book[c.fish];
  if (!b) L.book[c.fish] = [1, c.cm ?? null, c.id, c.ts, c.who];
  else { b[0]++; if (c.cm != null && (b[1] == null || c.cm > b[1])) b[1] = c.cm; }
  if (c.spot === "pool") bump(L, c.ts, "pool", c.who);
}

// 每次调用：读 1 行摘要 + 新加的几行。env 对象在同一个 isolate 里会被多个请求共用，所以这里不做跨请求的内存缓存。
export const ledger = (env) => load(env);

async function load(env) {
  const row = await env.DB.prepare("SELECT v FROM meta WHERE k = 'ledger'").first();
  let L = null;
  try { L = row && JSON.parse(row.v); } catch {}
  if (!L || L.ver !== VER) L = fresh();
  const [ev, ca] = await env.DB.batch([
    env.DB.prepare("SELECT id, ts, who, kind, item, n FROM events WHERE id > ? ORDER BY id").bind(L.ev),
    env.DB.prepare("SELECT id, ts, who, fish, cm, spot FROM catches WHERE id > ? ORDER BY id").bind(L.ca),
  ]);
  const evs = ev.results || [], cas = ca.results || [];
  for (const e of evs) applyEvent(L, e);
  for (const c of cas) applyCatch(L, c);
  if (evs.length || cas.length) {
    if (evs.length) L.ev = evs[evs.length - 1].id;
    if (cas.length) L.ca = cas[cas.length - 1].id;
    const keep = new Set([bjDay(), bjDay(Date.now() - 86400000), bjDay(Date.now() - 2 * 86400000)]);
    for (const d of Object.keys(L.day)) if (!keep.has(d)) delete L.day[d];
    // 两个请求同时追，后写的可能 ev 更小：没关系，每一份都是自洽的（摘要 = 前 ev 行的结果），下次从那里接着追
    await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('ledger', ?)").bind(JSON.stringify(L)).run();
  }
  return L;
}

export const dayCount = (L, kind, who, day = bjDay()) => ((L.day[day] || {})[kind] || {})[who] || 0;

// 运行时补索引（每个 isolate 只跑一次；IF NOT EXISTS 已经有就什么都不做）。
// 部署用的 Cloudflare token 没有 D1 权限，没法在 Actions 里跑 SQL，所以放在这里。
let indexed = null;
export function ensureIndexes(env) {
  indexed ||= env.DB.batch([
    env.DB.prepare("CREATE INDEX IF NOT EXISTS events_kind_item ON events (kind, item)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS events_kind_ts ON events (kind, ts)"),
  ]).catch(() => { indexed = null; });
  return indexed;
}
