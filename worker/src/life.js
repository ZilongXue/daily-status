// 小岛生活（v15）：背包、料理、宠物蛋、岛民来访、出海、突发事件、图鉴奖励。
// 状态是 meta 表里的一行 JSON（k = 'life'），两个人共用一份。写的时候做 compare-and-swap（UPDATE … WHERE v = 旧值），
// 两个人同时操作也不会互相覆盖；副作用（发星星、写 events、写 catches）只在写成功以后才执行，重试不会重复发。
// 游戏数据（菜谱、岛民、出海、事件）在 site/lifedata.js，鱼在 site/fishdata.js，和网页共用。
//
// GET  /life?who=me|her  → 状态
// POST /life {who, op, ...}
//   cook {items:[2–3 个背包 id]}              做菜（背包 id：食材 "tomato"、鱼 "f:koi"、菜 "d:sushi" / "d:sushi:pond"）
//   feed {egg, dish}  / hatch {egg}           喂蛋 / 孵化
//   name {pet, box}                           给宠物起名（密文）
//   give {visitor, item}                      满足岛民的请求
//   mail                                      收住在岛上的岛民今天送的礼物
//   sail {dest, dishes:[1–3]} / unload        出海 / 船回来了卸货
//   brace {i} / repair {decor} / shoo / collect {i} / whale    突发事件
//   claim {n}                                 领图鉴奖励
//   bedpet {kind}                             床上的宠物选哪种（两边同步）
import { FISH } from "../../site/fishdata.js";
import {
  GOODS, RECIPES, DARK_DISH, EGG_FEEDS, EGG_MIN_HOURS, INCUBATOR_SLOTS, HATCH, PETS, SHINY_P, EGG_PATTERNS,
  MOVE_IN, VISITORS, VISIT_REWARD, VOYAGE, VOYAGE_EGG_P, VOYAGE_FISH_P, EVENTS, EVENT_P, EVENT_HOURS, BOOK_MILESTONES, STARTER,
  itemTags as itemTagsFor, matchRecipe as matchRecipeFor, ISLES,
  OMIKUJI, KOI_GOLD_DAYS, KOI, PICNIC, EMA_KEEP, TEA_CEREMONY, NATIVES, NATIVE_REWARD, RESIDENT_HI, feedTag, specialFor, SPECIAL_STARS, COOK_MAX_TIMES,
  SLED, ROAST, AURORA, FOSSILS, FOSSIL_PARTS, DIG, GRILL,
  COIN_START, sellPrice, SETTLE_LUCK, COIN_SHOP,
} from "../../site/lifedata.js";

const H = 3600000;
const rand01 = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
const pick = (a) => a[Math.floor(rand01() * a.length)];
const randInt = (lo, hi) => lo + Math.floor(rand01() * (hi - lo + 1));
const now = () => Date.now();
const RW = { common: 10, rare: 5, epic: 1.6, legend: 0.35 };
export const fishWeight = (id) => (RW[FISH[id].rarity] || 1) * (FISH[id].w ?? 1);
function weighted(ids, rod = 0) { // v27：rod = 鱼竿等级，稀有以上的权重每级 +30%
  const w = (id) => fishWeight(id) * (rod && FISH[id].rarity !== "common" ? 1 + 0.3 * rod : 1);
  const total = ids.reduce((a, id) => a + w(id), 0);
  let x = rand01() * total;
  for (const id of ids) if ((x -= w(id)) < 0) return id;
  return ids[0];
}
function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

// ---------------------------------------------------------------- 状态读写
function init() {
  return { v: 1, seq: 1, bag: { ...STARTER.bag }, recipes: {}, eggs: STARTER.eggs.map((p, i) => ({ id: i + 1, pattern: p, at: now(), feeds: [], inc: true })), pets: [],
    visitors: null, affinity: {}, residents: [], mailDay: null, voyage: null, miles: 0, islands: ["near"], event: null, knocked: [], claims: [], aquarium: false, bedpet: null, coins: COIN_START, ship: null, report: null, reportSeen: {}, tools: {} };
}
async function load(env) {
  const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'life'").first();
  if (!r) { const s = init(); s.seq = 2; return { raw: null, s }; }
  return { raw: r.v, s: JSON.parse(r.v) };
}
async function save(env, raw, s) {
  const v = JSON.stringify(s);
  if (v === raw) return true; // 没变就不写
  if (raw === null) return (await env.DB.prepare("INSERT OR IGNORE INTO meta (k, v) VALUES ('life', ?)").bind(v).run()).meta.changes === 1;
  return (await env.DB.prepare("UPDATE meta SET v = ? WHERE k = 'life' AND v = ?").bind(v, raw).run()).meta.changes === 1;
}
// fn(s, fx) 改 s；要在写成功后才做的事 push 进 fx（async 函数）。返回 { error } 时不写。
export async function mutate(env, fn) {
  for (let i = 0; i < 8; i++) {
    const { raw, s } = await load(env);
    const fx = [];
    const out = await fn(s, fx);
    if (out && out.error) return out;
    if (await save(env, raw, s)) { for (const f of fx) await f(); return out; }
    await new Promise((r) => setTimeout(r, 20 + rand01() * 60));
  }
  return { error: "busy, try again", status: 503 };
}
const addBag = (s, k, n = 1) => { s.bag[k] = (s.bag[k] || 0) + n; if (s.bag[k] <= 0) delete s.bag[k]; };
const take = (s, k, n = 1) => { if ((s.bag[k] || 0) < n) return false; addBag(s, k, -n); return true; };
export const bagKeyForFish = (id) => (FISH[id] && FISH[id].food ? "f:" + id : null);

// 给 index.js 用：钓到鱼 / 收菜时往背包里放东西
export async function bagTake(env, key) {
  return mutate(env, (s) => (take(s, key) ? { ok: true } : { error: "not in bag", status: 409 }));
}
export async function bagAdd(env, items) {
  return mutate(env, (s) => { for (const [k, n] of Object.entries(items)) if (k) addBag(s, k, n); return { ok: true }; });
}

// ---------------------------------------------------------------- v27 金币：出货箱 + 每晚结算
// 出货箱里放的东西在北京时间过了零点之后的第一次读写时结算（谁先打开谁触发，两个人看到同一份报告）。
const luckOf = (day) => {
  const total = SETTLE_LUCK.reduce((a, x) => a + x.w, 0);
  let x = ((fnv(day + "luck") % 10000) / 10000) * total;
  for (const l of SETTLE_LUCK) if ((x -= l.w) < 0) return l;
  return SETTLE_LUCK[SETTLE_LUCK.length - 1];
};
function econ(s) {
  if (s.coins == null) s.coins = COIN_START; // v27 以前的老存档：第一次进来送启动资金
  s.tools ||= {};
  s.reportSeen ||= {};
}
function settleShip(s, today, fx, deps, env) {
  econ(s);
  const sh = s.ship;
  if (!sh || sh.day >= today) return;
  s.ship = null;
  const keys = Object.keys(sh.items).filter((k) => sh.items[k] > 0);
  if (!keys.length) return;
  const lines = keys.map((k) => ({ key: k, n: sh.items[k], each: sellPrice(k, FISH), sum: sellPrice(k, FISH) * sh.items[k] })).sort((a, b) => b.sum - a.sum);
  const base = lines.reduce((a, x) => a + x.sum, 0);
  const luck = luckOf(sh.day);
  const total = Math.round(base * luck.mul);
  const by = {};
  for (const w of ["me", "her"]) by[w] = Object.entries(sh.by[w] || {}).reduce((a, [k, n]) => a + sellPrice(k, FISH) * n, 0);
  s.coins += total;
  s.earned = (s.earned || 0) + total;
  s.report = { day: sh.day, lines, base, total, luck: luck.id === "plain" ? null : { name: luck.name, line: luck.line }, by };
  s.reportSeen = {};
}
function shipView(s) {
  const sh = s.ship;
  if (!sh) return { items: {}, value: 0, by: { me: {}, her: {} } };
  return { items: sh.items, value: Object.entries(sh.items).reduce((a, [k, n]) => a + sellPrice(k, FISH) * n, 0), by: sh.by };
}
// 给 index.js 用：菜地买种子 / 升级花金币
export async function coinSpend(env, n, today) {
  return mutate(env, (s) => {
    settleShip(s, today);
    if (s.coins < n) return { error: "not enough coins", status: 402, coins: s.coins, need: n };
    s.coins -= n;
    return { ok: true, coins: s.coins };
  });
}
export async function rodLevel(env) {
  const { s } = await load(env);
  const t = s.tools || {};
  return t.rod2 ? 2 : t.rod1 ? 1 : 0;
}
export async function coinsNow(env) {
  const { s } = await load(env);
  return s.coins == null ? COIN_START : s.coins;
}

// ---------------------------------------------------------------- 料理
const itemTags = (k) => itemTagsFor(k, FISH);
const matchRecipe = (items) => matchRecipeFor(items, FISH);
export const dishInfo = (key) => {
  const [, id, pond] = key.split(":");
  const r = id === "dark" ? DARK_DISH : RECIPES[id];
  return r ? { id, name: r.name, emoji: r.emoji, tag: r.tag, q: r.q, pond: pond === "pond" } : null;
};

// ---------------------------------------------------------------- 岛民
function makeVisitors(s, day, book) {
  const dow = new Date(Date.parse(day + "T12:00:00+08:00")).getUTCDay();
  const n = dow === 0 || dow === 6 ? randInt(2, 3) : randInt(1, 2);
  let pool = Object.keys(VISITORS).filter((v) => !s.residents.includes(v));
  if (pool.length < n) pool = Object.keys(VISITORS);
  const list = [];
  while (list.length < n && pool.length) {
    const id = pool.splice(Math.floor(rand01() * pool.length), 1)[0];
    const V = VISITORS[id];
    const type = pick(["dish", "dish", "fish", "goods"]);
    let req;
    if (type === "dish") {
      // 只要求现在弄得到食材的菜：菜地 + 已解锁的出海地点 + 背包里已经有的
      const avail = new Set(["tomato", "carrot", "pumpkin", "strawberry", "sunflower", "tulip", ...Object.keys(STARTER.bag), ...Object.keys(s.bag).filter((k) => !k.includes(":"))]);
      for (const k of s.islands) for (const g of VOYAGE[k].loot) avail.add(g);
      const cats = new Set([...avail].map((g) => "#" + (GOODS[g] || [])[2]).concat(["#fish", "#shell"]));
      const feasible = (r) => r.in.every((x) => (x[0] === "#" ? cats.has(x) : avail.has(x)));
      const liked = Object.entries(RECIPES).filter(([, r]) => V.likes.includes(r.tag) && feasible(r));
      const known = liked.filter(([k]) => s.recipes[k]);
      const easy = (known.length ? known : liked.filter(([, r]) => r.q <= 2));
      const src = easy.length ? easy : Object.entries(RECIPES).filter(([, r]) => r.q === 1 && feasible(r));
      req = { type: "dish", recipe: pick(src)[0] };
    } else if (type === "fish") {
      const caught = Object.keys(book).filter((f) => FISH[f] && FISH[f].food && (FISH[f].spot === "sea" || FISH[f].spot === "pool") && FISH[f].rarity !== "legend");
      const easy = Object.keys(FISH).filter((f) => FISH[f].food && FISH[f].spot === "sea" && FISH[f].rarity === "common" && !FISH[f].cond);
      req = { type: "fish", fish: pick(caught.length ? caught : easy) };
    } else {
      req = { type: "goods", good: pick(["tomato", "carrot", "pumpkin", "strawberry", "sunflower", "tulip"]), n: 2 };
    }
    list.push({ id, req, done: null });
  }
  s.visitors = { day, list };
}
function reqOk(req, item) {
  if (req.type === "dish") return item.startsWith("d:") && item.split(":")[1] === req.recipe;
  if (req.type === "fish") return item === "f:" + req.fish;
  if (req.type === "goods") return item === req.good;
  return false;
}

// ---------------------------------------------------------------- 突发事件
export function eventFor(day) {
  if ((fnv(day + "evt") % 1000) / 1000 >= EVENT_P) return null;
  const kinds = Object.entries(EVENTS);
  const total = kinds.reduce((a, [, e]) => a + e.w, 0);
  let x = ((fnv(day + "kind") % 10000) / 10000) * total, kind = kinds[0][0];
  for (const [k, e] of kinds) if ((x -= e.w) < 0) { kind = k; break; }
  const start = Date.parse(day + "T09:00:00+08:00") + (fnv(day + "hour") % 11) * H;
  return { key: day, kind, start, end: start + EVENT_HOURS * H };
}
function settleEvent(s, deps, fx) {
  const t = now(), today = deps.bjDay(), yday = deps.bjDay(t - 86400000);
  // 结束了的事件：收尾
  if (s.event && !s.event.over && t >= s.event.end) {
    const e = s.event;
    e.over = true;
    if (e.kind === "typhoon" && e.braced.some((b) => !b)) s.damage = (s.damage || 0) + 1; // 吹倒几件装饰在 settle 外面挑（需要钱包），见 knockDecor
    if (e.kind === "parrot" && !e.returned) e.lost = e.stolen || null;
  }
  // 现在应该在进行中的事件
  const cur = [eventFor(yday), eventFor(today)].find((e) => e && t >= e.start && t < e.end);
  const forced = s.forceEvent && t < s.forceEvent.end ? s.forceEvent : null;
  const want = forced || cur;
  if (want && (!s.event || s.event.key !== want.key)) {
    const e = { key: want.key, kind: want.kind, start: want.start, end: want.end, by: [] };
    if (want.kind === "typhoon") e.braced = [null, null, null];
    if (want.kind === "parrot") {
      e.hits = 0;
      const goods = Object.keys(s.bag).filter((k) => !k.startsWith("d:") && !k.startsWith("f:"));
      const any = Object.keys(s.bag);
      const k = goods.length ? pick(goods) : any.length ? pick(any) : null;
      if (k) take(s, k);
      e.stolen = k;
    }
    if (want.kind === "meteor" || want.kind === "lowtide") e.got = { me: 0, her: 0 };
    if (want.kind === "whale") e.pat = { me: false, her: false };
    s.event = e;
  }
}
function eventView(s, who) {
  const e = s.event;
  if (!e) return null;
  const E = EVENTS[e.kind];
  return { key: e.key, kind: e.kind, name: E.name, emoji: E.emoji, desc: E.desc, start: e.start, end: e.end, over: !!e.over || now() >= e.end,
    braced: e.braced, hits: e.hits, need: E.hits, stolen: e.stolen, returned: !!e.returned, lost: e.lost,
    got: e.got ? e.got[who] : undefined, per: E.per, pat: e.pat ? e.pat[who] : undefined, by: e.by };
}

// ---------------------------------------------------------------- 视图
async function bookCount(env) {
  const r = await env.DB.prepare("SELECT COUNT(DISTINCT fish) AS n FROM catches").first();
  return r ? r.n : 0;
}
// ---------------------------------------------------------------- 樱花岛 2.0（v21）
const dayN = (day) => Math.floor(Date.parse(day + "T00:00:00Z") / 86400000);
// 今天哪位（已经搬来的）岛民去哪座岛玩：每座岛最多一位，按日期固定
function residentsAway(s, day) {
  const out = {}, rs = s.residents || [];
  if (!rs.length) return out;
  const isles = Object.keys(ISLES);
  isles.forEach((k, i) => {
    const h = fnv(day + ":" + k);
    if (h % 3 === 0) return; // 大约三分之一的日子这座岛没人去
    const r = rs[(h >> 3) % rs.length];
    if (!Object.values(out).includes(r)) out[k] = r;
  });
  return out;
}
// 樱花岛岛民今天的委托（按日期固定）
function nativesToday(s, day) {
  if (!s.natives || s.natives.day !== day) s.natives = { day, list: {} };
  const list = s.natives.list;
  for (const [id, n] of Object.entries(NATIVES)) if (!list[id]) list[id] = { want: n.wants[fnv(day + id) % n.wants.length], done: null }; // v25 新来的岛民当天也补上
  return list;
}
function wantOk(want, item) {
  if (want.startsWith("d:")) return item === want || item.startsWith(want + ":");
  if (want.includes("*")) return item === want.split("*")[0];
  return item === want;
}
const wantN = (want) => (want.includes("*") ? Number(want.split("*")[1]) : 1);
function sakuraView(s, who, today) {
  const omi = s.omi && s.omi.day === today ? s.omi.by[who] || null : null;
  const k = s.koiS || {};
  return {
    omikuji: omi, koi: { streak: k.streak || 0, fed: !!(k.fed && k.fed[who] === today), gold: k.goldDay === today && !(k.goldGot && k.goldGot[who] === today) },
    picnic: s.pic && s.pic.day === today ? { me: !!s.pic.by.me, her: !!s.pic.by.her } : { me: false, her: false },
    ema: (s.ema || []).map((e) => ({ id: e.id, who: e.who, box: e.box, ts: e.ts })), emaToday: !!(s.emaDay && s.emaDay[who] === today),
    natives: Object.entries(nativesToday(s, today)).map(([id, x]) => ({ id, want: x.want, done: x.done })),
    away: residentsAway(s, today), hi: s.resHi && s.resHi.day === today ? Object.keys(s.resHi.by).filter((x) => x.startsWith(who + ":")).map((x) => x.slice(who.length + 1)) : [],
  };
}
// ---------------------------------------------------------------- 雪岛 / 火山岛 2.0（v25）
const here = (s, who) => (s.where && s.where[who]) || "home";
const clampQ = (q) => (typeof q === "number" && q >= 0 && q <= 1 ? q : 0);
const otherOf = (who) => (who === "me" ? "her" : "me");
function noteRecipe(s, rid, who, T) {
  const r = s.recipes[rid], first = !r;
  s.recipes[rid] = { n: (r ? r.n : 0) + 1, by: r ? r.by : who, ts: r ? r.ts : T };
  return first;
}
function fossilState(s) { return (s.fossil ||= { i: 0, have: [], done: [] }); }
function snowView(s, who, today) {
  const sl = s.sled || {}, by = sl.day === today ? sl.by || {} : {};
  return {
    sled: { best: (by[who] && by[who].best) || 0, otherBest: (by[otherOf(who)] && by[otherOf(who)].best) || 0, rec: sl.rec || {} },
    roastLeft: ROAST.perDay - ((s.roast && s.roast.day === today && s.roast.by[who]) || 0),
    aurora: s.aur && s.aur.day === today ? { me: !!s.aur.by.me, her: !!s.aur.by.her } : { me: false, her: false },
  };
}
function volcView(s, who, today) {
  const F = s.fossil || { i: 0, have: [], done: [] };
  return {
    // 今天刚拼好一具：展台上先摆着拼好的那具，明天再换下一种
    fossil: F.lastDay === today && !F.have.length ? { species: F.lastSp, have: Object.keys(FOSSIL_PARTS), finished: F.done.length, done: F.done, complete: true }
      : { species: FOSSILS[F.i % FOSSILS.length].id, have: F.have, finished: F.done.length, done: F.done },
    dug: !!(s.dig && s.dig.day === today && s.dig.by[who]),
    dugOther: !!(s.dig && s.dig.day === today && s.dig.by[otherOf(who)]),
  };
}
// /fish 用：今天抽到大吉的人钓鱼更容易出稀有鱼
export async function omikujiBuff(env, who, day) {
  const { s } = await load(env);
  const o = s.omi && s.omi.day === day && s.omi.by[who];
  return !!(o && OMIKUJI.find((x) => x.id === o.rank && x.buff));
}

function view(s, who, extra) {
  const today = extra.today;
  return {
    bag: s.bag, recipes: s.recipes, eggs: s.eggs, pets: s.pets,
    coins: s.coins, ship: shipView(s), tools: s.tools, earned: s.earned || 0,
    report: s.report && !s.reportSeen[who] ? s.report : null,
    visitors: s.visitors && s.visitors.day === today ? s.visitors.list : [], affinity: s.affinity, residents: s.residents,
    mailReady: s.residents.length > 0 && s.mailDay !== today,
    voyage: s.voyage, miles: s.miles, islands: s.islands, event: eventView(s, who), knocked: s.knocked,
    claims: s.claims, aquarium: s.aquarium, bedpet: s.bedpet, book: extra.book, now: now(),
    where: s.where || { me: "home", her: "home" },
    sakura: sakuraView(s, who, today),
    snow: snowView(s, who, today), volcano: volcView(s, who, today),
    special: { id: specialFor(today), done: !!(s.special && s.special.day === today && s.special.by[who]) },
    gathered: s.gather && s.gather.day === today ? Object.keys(s.gather.taken).filter((k) => k.startsWith(who + ":")).map((k) => k.slice(who.length + 1)) : [],
    duo: Object.fromEntries(Object.keys(ISLES).map((k) => { const d = s.duo && s.duo.day === today && s.duo.isles[k]; return [k, { me: !!(d && d.by.me), her: !!(d && d.by.her), done: !!(d && d.done) }]; })),
  };
}
// 某人现在在哪座岛（/fish 判断能不能钓远方的鱼）
export async function whereOf(env, who) {
  const { s } = await load(env);
  return (s.where && s.where[who]) || "home";
}
async function knockDecor(s, deps, env) {
  if (!s.damage) return;
  s.damage = 0;
  const shown = await deps.shownDecor(env);
  const out = [];
  while (out.length < 2 && shown.length) out.push(shown.splice(Math.floor(rand01() * shown.length), 1)[0]);
  s.knocked = [...new Set([...s.knocked, ...out])];
}
export async function lifeGet(env, who, deps) {
  const today = deps.bjDay();
  const book = await bookMap(env);
  const out = await mutate(env, async (s, fx) => {
    settleEvent(s, deps);
    settleShip(s, today, fx, deps, env);
    await knockDecor(s, deps, env);
    if (!s.visitors || s.visitors.day !== today) makeVisitors(s, today, book);
    return view(s, who, { today, book: Object.keys(book).length });
  });
  return out;
}
async function bookMap(env) {
  const { results } = await env.DB.prepare("SELECT fish, COUNT(*) AS c FROM catches GROUP BY fish").all();
  return Object.fromEntries(results.map((x) => [x.fish, x.c]));
}

// ---------------------------------------------------------------- 操作
export async function lifePost(env, b, deps) {
  const who = b.who, today = deps.bjDay();
  const book = b.op === "claim" ? await bookMap(env) : {};
  const log = (fx, kind, item, n = null) => fx.push(() => deps.addEvent(env, who, kind, item, n));
  const res = await mutate(env, async (s, fx) => {
    settleEvent(s, deps, fx);
    settleShip(s, today, fx, deps, env);
    await knockDecor(s, deps, env);
    const T = now();
    switch (b.op) {
      case "cook": {
        const items = b.items;
        if (!Array.isArray(items) || items.length < 2 || items.length > 3 || items.some((k) => typeof k !== "string")) return { error: "bad items" };
        const times = Number.isInteger(b.times) && b.times >= 1 && b.times <= COOK_MAX_TIMES ? b.times : 1; // v22：一次做好几份
        const need = {};
        for (const k of items) need[k] = (need[k] || 0) + times;
        for (const [k, n] of Object.entries(need)) if ((s.bag[k] || 0) < n) return { error: "not in bag", status: 409, item: k };
        const rid = matchRecipe(items);
        for (const [k, n] of Object.entries(need)) take(s, k, n);
        const pond = rid !== "dark" && items.some((k) => k.startsWith("f:") && FISH[k.slice(2)] && FISH[k.slice(2)].spot === "pool");
        const key = "d:" + rid + (pond ? ":pond" : "");
        addBag(s, key, times);
        const first = rid !== "dark" && !s.recipes[rid];
        if (rid !== "dark") s.recipes[rid] = { n: (s.recipes[rid] ? s.recipes[rid].n : 0) + times, by: s.recipes[rid] ? s.recipes[rid].by : who, ts: s.recipes[rid] ? s.recipes[rid].ts : T };
        log(fx, "cook", rid, times);
        if (first) fx.push(() => deps.mint(env, `recipe:${rid}`, 2));
        // 今日特餐：每人每天第一次做出来 +3 ⭐
        let special = 0;
        if (rid === specialFor(today)) {
          if (!s.special || s.special.day !== today) s.special = { day: today, by: {} };
          if (!s.special.by[who]) { s.special.by[who] = T; special = SPECIAL_STARS; fx.push(() => deps.mint(env, `special:${today}:${who}`, SPECIAL_STARS)); }
        }
        return { dish: key, recipe: rid, first, times, special, stars: (first ? 2 : 0) + special };
      }
      case "feed": {
        const egg = s.eggs.find((e) => e.id === b.egg && e.inc);
        if (!egg) return { error: "no such egg", status: 404 };
        if (egg.feeds.length >= EGG_FEEDS) return { error: "egg is full", status: 409 };
        const d = typeof b.dish === "string" ? feedTag(b.dish, FISH) : null; // v21：菜、作物、鱼都能喂
        if (!d || !take(s, b.dish)) return { error: "no such dish", status: 409 };
        egg.feeds.push({ who, tag: d.tag, pond: d.pond, dish: d.id, ts: T });
        return { egg: egg.id, feeds: egg.feeds.length, ready: egg.feeds.length >= EGG_FEEDS && T - egg.at >= EGG_MIN_HOURS * H, readyAt: egg.at + EGG_MIN_HOURS * H };
      }
      case "hatch": {
        const i = s.eggs.findIndex((e) => e.id === b.egg && e.inc);
        if (i < 0) return { error: "no such egg", status: 404 };
        const egg = s.eggs[i];
        if (egg.feeds.length < EGG_FEEDS || T - egg.at < EGG_MIN_HOURS * H) return { error: "not ready", status: 409, readyAt: egg.at + EGG_MIN_HOURS * H };
        const cnt = {};
        for (const f of egg.feeds) { cnt[f.tag] = (cnt[f.tag] || 0) + 1; if (f.pond) cnt.pond = (cnt.pond || 0) + 1; }
        const PRI = ["star", "pond", "cold", "hot", "flower", "sweet", "sea", "land", "dark"];
        let best = "dark";
        for (const t of PRI) if ((cnt[t] || 0) > (cnt[best] || 0)) best = t;
        if (egg.pattern === "star" && !cnt.dark) best = "star"; // 星星花纹的蛋（图鉴奖励）一定孵星星团子
        const species = HATCH[best] || "duckling";
        const both = new Set(egg.feeds.map((f) => f.who)).size >= 2;
        const shiny = rand01() < SHINY_P * (both ? 2 : 1);
        const pet = { id: s.seq++, species, variant: shiny ? 3 : randInt(0, 2), born: T, by: [...new Set(egg.feeds.map((f) => f.who))], egg: egg.pattern };
        s.pets.push(pet);
        s.eggs.splice(i, 1);
        const next = s.eggs.find((e) => !e.inc);
        if (next) { next.inc = true; next.at = T; }
        log(fx, "hatch", species, pet.variant);
        fx.push(() => deps.mint(env, `hatch:${pet.id}`, 3));
        return { pet, both };
      }
      case "name": {
        const p = s.pets.find((x) => x.id === b.pet);
        if (!p) return { error: "no such pet", status: 404 };
        if (typeof b.box !== "string" || b.box.length > 400 || !/^[A-Za-z0-9+/=]+\.[A-Za-z0-9+/=]+$/.test(b.box)) return { error: "bad name" };
        p.name = b.box;
        return { ok: true };
      }
      case "give": {
        if (!s.visitors || s.visitors.day !== today) return { error: "no visitors", status: 409 };
        const v = s.visitors.list.find((x) => x.id === b.visitor);
        if (!v) return { error: "no such visitor", status: 404 };
        if (v.done) return { error: "already done", status: 409 };
        const item = String(b.item || "");
        if (!reqOk(v.req, item)) return { error: "not what they want", status: 409 };
        const n = v.req.n || 1;
        if (!take(s, item, n)) return { error: "not in bag", status: 409 };
        const V = VISITORS[v.id];
        const [lo, hi] = VISIT_REWARD[v.req.type];
        const stars = randInt(lo, hi) + (v.req.type === "dish" ? (RECIPES[v.req.recipe] || { q: 1 }).q - 1 : 0);
        const gift = pick(V.gift);
        const giftN = randInt(1, 2);
        addBag(s, gift, giftN);
        let egg = null;
        if (rand01() < 0.2) { egg = pick(EGG_PATTERNS.filter((p) => p !== "star")); addEgg(s, egg); }
        s.affinity[v.id] = (s.affinity[v.id] || 0) + 1;
        const movedIn = s.affinity[v.id] >= MOVE_IN && !s.residents.includes(v.id);
        if (movedIn) s.residents.push(v.id);
        v.done = { who, ts: T };
        log(fx, "visit", v.id, movedIn ? 1 : 0);
        fx.push(() => deps.mint(env, `visit:${today}:${v.id}`, stars));
        return { visitor: v.id, stars, gift, giftN, egg, affinity: s.affinity[v.id], movedIn, thanks: V.thanks };
      }
      case "mail": {
        if (!s.residents.length) return { error: "no residents", status: 409 };
        if (s.mailDay === today) return { error: "already collected", status: 409 };
        s.mailDay = today;
        const got = s.residents.map((r) => ({ from: r, good: pick(VISITORS[r].gift) }));
        for (const g of got) addBag(s, g.good);
        return { got };
      }
      case "sail": {
        if (s.voyage) return { error: "boat is out", status: 409 };
        const D = VOYAGE[b.dest];
        if (!D || !s.islands.includes(b.dest)) return { error: "bad destination" };
        const dishes = b.dishes;
        if (!Array.isArray(dishes) || dishes.length < 1 || dishes.length > 3) return { error: "bring 1–3 dishes" };
        const need = {};
        for (const k of dishes) { if (typeof k !== "string" || !k.startsWith("d:")) return { error: "bad dish" }; need[k] = (need[k] || 0) + 1; }
        for (const [k, n] of Object.entries(need)) if ((s.bag[k] || 0) < n) return { error: "not in bag", status: 409, item: k };
        for (const [k, n] of Object.entries(need)) take(s, k, n);
        const q = dishes.reduce((a, k) => a + Math.max(0.5, (dishInfo(k) || { q: 0 }).q), 0);
        s.voyage = { dest: b.dest, at: T, eta: T + D.hours * H, q, by: who, dishes };
        log(fx, "sail", b.dest, dishes.length);
        return { voyage: s.voyage };
      }
      case "unload": {
        const v = s.voyage;
        if (!v) return { error: "no voyage", status: 409 };
        if (T < v.eta) return { error: "not back yet", status: 409, eta: v.eta };
        const D = VOYAGE[v.dest];
        const n = Math.min(9, 2 + Math.round(v.q));
        const loot = {};
        for (let i = 0; i < n; i++) { const g = pick(D.loot); loot[g] = (loot[g] || 0) + 1; addBag(s, g); }
        let egg = null, fish = null, cm = null;
        if (rand01() < VOYAGE_EGG_P + 0.03 * v.q) { egg = pick(EGG_PATTERNS.filter((p) => p !== "star")); addEgg(s, egg); }
        if (D.fish && rand01() < VOYAGE_FISH_P) {
          const ids = Object.keys(FISH).filter((f) => FISH[f].spot === D.fish);
          if (ids.length) {
            fish = weighted(ids);
            cm = sizeOf(fish);
            const k = bagKeyForFish(fish);
            if (k) addBag(s, k);
            const sailor = v.by;
            fx.push(() => env.DB.prepare("INSERT INTO catches (ts, who, fish, cm, spot) VALUES (?, ?, ?, ?, ?)").bind(T, sailor, fish, cm, D.fish).run());
          }
        }
        const before = s.islands.slice();
        s.miles += D.miles;
        for (const [k, d] of Object.entries(VOYAGE)) if (d.unlock && s.miles >= d.unlock && !s.islands.includes(k)) s.islands.push(k);
        const found = s.islands.filter((k) => !before.includes(k));
        s.voyage = null;
        log(fx, "voyage", v.dest, n);
        fx.push(() => deps.mint(env, `voyage:${v.at}`, 2));
        return { dest: v.dest, loot, egg, fish, cm, miles: s.miles, found, stars: 2 };
      }
      case "brace": case "shoo": case "collect": case "whale": {
        const e = s.event;
        if (!e || e.over || T >= e.end || T < e.start) return { error: "no event", status: 409 };
        if (!e.by.includes(who)) e.by.push(who);
        if (b.op === "brace" && e.kind === "typhoon") {
          const i = b.i;
          if (!(Number.isInteger(i) && i >= 0 && i < e.braced.length)) return { error: "bad spot" };
          if (e.braced[i]) return { error: "already braced", status: 409 };
          e.braced[i] = who;
          const done = e.braced.every(Boolean);
          let stars = 0;
          if (done) {
            const both = new Set(e.braced).size >= 2;
            stars = 5 + (both ? 3 : 0);
            fx.push(() => deps.mint(env, `typhoon:${e.key}`, stars));
            e.over = true; e.saved = true;
          }
          log(fx, "evt", "typhoon", done ? 1 : 0);
          return { braced: e.braced, done, stars };
        }
        if (b.op === "shoo" && e.kind === "parrot") {
          e.hits++;
          const done = e.hits >= EVENTS.parrot.hits;
          if (done) {
            if (e.stolen) addBag(s, e.stolen, 2);
            e.returned = true; e.over = true;
            fx.push(() => deps.mint(env, `parrot:${e.key}`, 2));
            log(fx, "evt", "parrot", 1);
          }
          return { hits: e.hits, done, returned: done ? e.stolen : null };
        }
        if (b.op === "collect" && (e.kind === "meteor" || e.kind === "lowtide")) {
          const per = EVENTS[e.kind].per;
          if (e.got[who] >= per) return { error: "pocket full", status: 409 };
          e.got[who]++;
          let item;
          if (e.kind === "meteor") item = "starbit";
          else item = rand01() < 0.1 ? "pearl" : pick(["clam", "clam", "kelp", "salt"]);
          addBag(s, item);
          if (e.got[who] === per) log(fx, "evt", e.kind, per);
          return { item, got: e.got[who], per };
        }
        if (b.op === "whale" && e.kind === "whale") {
          if (e.pat[who]) return { error: "already", status: 409 };
          e.pat[who] = true;
          let egg = null;
          const items = { pearl: 1, clam: 2, kelp: 1 };
          if (rand01() < 0.3) { egg = "sea"; addEgg(s, "sea"); }
          for (const [k, n] of Object.entries(items)) addBag(s, k, n);
          fx.push(() => deps.mint(env, `whale:${e.key}:${who}`, 2));
          log(fx, "evt", "whale", 1);
          return { items, egg, stars: 2 };
        }
        return { error: "wrong event" };
      }
      case "repair": {
        if (!s.knocked.includes(b.decor)) return { error: "not broken", status: 409 };
        s.knocked = s.knocked.filter((d) => d !== b.decor);
        fx.push(() => deps.mint(env, `repair:${T}`, 1));
        return { knocked: s.knocked, stars: 1 };
      }
      case "claim": {
        const m = BOOK_MILESTONES.find((x) => x.n === b.n);
        if (!m) return { error: "bad milestone" };
        if (s.claims.includes(m.n)) return { error: "already claimed", status: 409 };
        if (Object.keys(book).length < m.n) return { error: "not yet", status: 409 };
        s.claims.push(m.n);
        const r = m.reward;
        if (r.egg) addEgg(s, r.egg);
        if (r.aquarium) s.aquarium = true;
        if (r.stars) fx.push(() => deps.mint(env, `book:${m.n}`, r.stars));
        if (r.pet) s.pets.push({ id: s.seq++, species: r.pet, variant: 3, born: T, by: ["me", "her"], egg: "star" });
        log(fx, "claim", String(m.n));
        return { claimed: m.n, reward: r };
      }
      case "travel": { // 坐船去远方小岛 / 回家（v20）
        const isle = b.isle;
        if (isle !== "home" && !(ISLES[isle] && s.islands.includes(isle))) return { error: "bad isle", status: 400 };
        s.where = { me: "home", her: "home", ...(s.where || {}) };
        if (s.where[who] === isle) return { ok: true, where: s.where };
        s.where[who] = isle;
        if (isle !== "home") log(fx, "life", "travel:" + isle);
        return { ok: true, where: s.where };
      }
      case "omikuji": { // 求签（每人每天一次）
        if (((s.where && s.where[who]) || "home") !== "sakura") return { error: "not here", status: 409 };
        if (!s.omi || s.omi.day !== today) s.omi = { day: today, by: {} };
        if (s.omi.by[who]) return { error: "already drawn", status: 409 };
        let x = rand01() * OMIKUJI.reduce((a, o) => a + o.w, 0), r = OMIKUJI[0];
        for (const o of OMIKUJI) if ((x -= o.w) < 0) { r = o; break; }
        const line = r.lines[Math.floor(rand01() * r.lines.length)];
        s.omi.by[who] = { rank: r.id, line, tied: false };
        if (r.stars) fx.push(() => deps.mint(env, `omikuji:${who}:${today}`, r.stars));
        log(fx, "life", "omikuji:" + r.id);
        return { rank: r.id, name: r.name, line, stars: r.stars, buff: !!r.buff, tie: r.tie || 0 };
      }
      case "omikuji_tie": { // 末吉 / 凶：系在架子上化解
        const o = s.omi && s.omi.day === today && s.omi.by[who], r = o && OMIKUJI.find((x) => x.id === o.rank);
        if (!o || !r || !r.tie || o.tied) return { error: "nothing to tie", status: 409 };
        o.tied = true;
        fx.push(() => deps.mint(env, `omikuji_tie:${who}:${today}`, r.tie));
        return { stars: r.tie };
      }
      case "koi": { // 喂锦鲤：每人每天一次；两人里有人喂就算今天喂过，连续 7 天金锦鲤出现
        if (((s.where && s.where[who]) || "home") !== "sakura") return { error: "not here", status: 409 };
        const k = (s.koiS ||= { streak: 0, last: null, fed: {}, goldDay: null, goldGot: {} });
        if (k.goldDay === today && !(k.goldGot[who] === today)) { // 金锦鲤在：这次是去摸它
          k.goldGot[who] = today;
          fx.push(() => deps.mint(env, `koigold:${who}:${today}`, KOI.goldStars));
          const egg = rand01() < KOI.goldEggP;
          if (egg) addEgg(s, "sea");
          log(fx, "life", "koi:gold");
          return { gold: true, stars: KOI.goldStars, egg };
        }
        if (k.fed[who] === today) return { error: "already fed", status: 409 };
        k.fed[who] = today;
        if (k.last !== today) {
          const yday = deps.bjDay(T - 86400000);
          k.streak = k.last === yday ? k.streak + 1 : 1;
          k.last = today;
          if (k.streak > 0 && k.streak % KOI_GOLD_DAYS === 0) k.goldDay = deps.bjDay(T + 86400000); // 第二天金锦鲤来
        }
        fx.push(() => deps.mint(env, `koi:${who}:${today}`, KOI.stars));
        return { streak: k.streak, stars: KOI.stars, goldTomorrow: k.goldDay > today };
      }
      case "picnic": { // 赏花野餐：带一道菜
        if (((s.where && s.where[who]) || "home") !== "sakura") return { error: "not here", status: 409 };
        if (typeof b.dish !== "string" || !b.dish.startsWith("d:")) return { error: "bad dish" };
        if (!s.pic || s.pic.day !== today) s.pic = { day: today, by: {}, both: false };
        if (s.pic.by[who]) return { error: "already picnicked", status: 409 };
        if (!take(s, b.dish)) return { error: "not in bag", status: 409 };
        const d = dishInfo(b.dish);
        s.pic.by[who] = d.id;
        let stars = PICNIC.stars + Math.max(0, (d.q || 0) - 1);
        const both = !!(s.pic.by.me && s.pic.by.her) && !s.pic.both;
        if (both) { s.pic.both = true; stars += PICNIC.both; }
        fx.push(() => deps.mint(env, `picnic:${who}:${today}`, stars));
        log(fx, "life", "picnic:" + d.id);
        return { stars, both, dish: d.id };
      }
      case "ema": { // 绘马：写一句心愿（密文），每人每天一块
        if (((s.where && s.where[who]) || "home") !== "sakura") return { error: "not here", status: 409 };
        if (typeof b.box !== "string" || b.box.length > 900 || !/^[A-Za-z0-9_\-.]+$/.test(b.box)) return { error: "bad box" };
        s.emaDay ||= {};
        if (s.emaDay[who] === today) return { error: "already wrote", status: 409 };
        s.emaDay[who] = today;
        s.ema = [...(s.ema || []), { id: s.seq++, who, box: b.box, ts: T }].slice(-EMA_KEEP);
        log(fx, "life", "ema");
        return { ok: true };
      }
      case "teaceremony": { // 茶道小游戏：用一份抹茶 + 一份樱花瓣，做一碗樱花薄茶
        if (((s.where && s.where[who]) || "home") !== "sakura") return { error: "not here", status: 409 };
        const q = typeof b.q === "number" && b.q >= 0 && b.q <= 1 ? b.q : 0;
        if ((s.bag.matcha || 0) < 1 || (s.bag.sakura || 0) < 1) return { error: "need matcha and sakura", status: 409 };
        take(s, "matcha"); take(s, "sakura");
        addBag(s, "d:usucha");
        const first = !s.recipes.usucha;
        s.recipes.usucha = { n: (s.recipes.usucha ? s.recipes.usucha.n : 0) + 1, by: s.recipes.usucha ? s.recipes.usucha.by : who, ts: s.recipes.usucha ? s.recipes.usucha.ts : T };
        const stars = (q >= TEA_CEREMONY.good ? TEA_CEREMONY.star : 0) + (first ? 2 : 0);
        if (stars) fx.push(() => deps.mint(env, `teac:${who}:${T}`, stars));
        log(fx, "cook", "usucha");
        return { dish: "d:usucha", q, stars, first };
      }
      case "native_give": { // 樱花岛岛民的委托
        const N = NATIVES[b.native];
        if (!N || ((s.where && s.where[who]) || "home") !== N.isle) return { error: "not here", status: 409 };
        const x = nativesToday(s, today)[b.native];
        if (x.done) return { error: "already done", status: 409 };
        if (typeof b.item !== "string" || !wantOk(x.want, b.item)) return { error: "not what they want", status: 409 };
        if (!take(s, b.item, wantN(x.want))) return { error: "not in bag", status: 409 };
        x.done = who;
        const g = pick(N.gift);
        addBag(s, g, 2);
        const egg = rand01() < NATIVE_REWARD.eggP;
        if (egg) addEgg(s, N.egg || "flower");
        fx.push(() => deps.mint(env, `native:${b.native}:${today}`, NATIVE_REWARD.stars));
        log(fx, "life", "native:" + b.native);
        return { stars: NATIVE_REWARD.stars, gift: g, n: 2, egg };
      }
      case "resident_hi": { // 去别的岛玩的主岛岛民：打个招呼
        const isle = (s.where && s.where[who]) || "home", away = residentsAway(s, today);
        if (away[isle] !== b.resident) return { error: "not here", status: 409 };
        if (!s.resHi || s.resHi.day !== today) s.resHi = { day: today, by: {} };
        const key = who + ":" + b.resident;
        if (s.resHi.by[key]) return { error: "already done", status: 409 };
        s.resHi.by[key] = T;
        const g = pick(VISITORS[b.resident].gift);
        addBag(s, g, 1);
        fx.push(() => deps.mint(env, `reshi:${key}:${today}`, RESIDENT_HI.stars));
        return { stars: RESIDENT_HI.stars, gift: g };
      }
      case "sled": { // 雪岛：滑雪橇小游戏（按当天最好成绩给星，破个人纪录 +2）
        if (here(s, who) !== "snow") return { error: "not here", status: 409 };
        const score = typeof b.score === "number" && isFinite(b.score) ? Math.max(0, Math.min(SLED.maxScore, Math.round(b.score))) : 0;
        if (!s.sled || s.sled.day !== today) s.sled = { day: today, by: {}, rec: (s.sled && s.sled.rec) || {} };
        const m = (s.sled.by[who] ||= { best: 0, paid: 0, recDay: false });
        m.best = Math.max(m.best, score);
        const tier = SLED.tiers.reduce((a, [min, st]) => (m.best >= min ? st : a), 0);
        let stars = 0, record = false;
        if (tier > m.paid) { const add = tier - m.paid, k = tier; m.paid = tier; stars += add; fx.push(() => deps.mint(env, `sled:${who}:${today}:${k}`, add)); }
        const rec = s.sled.rec[who] || 0;
        if (score > rec) {
          s.sled.rec[who] = score;
          if (rec > 0 && !m.recDay) { m.recDay = true; record = true; stars += SLED.record; fx.push(() => deps.mint(env, `sledrec:${who}:${today}`, SLED.record)); }
        }
        log(fx, "life", "sled:" + score);
        return { score, best: m.best, tier, stars, record, rec: s.sled.rec };
      }
      case "roast": { // 雪岛：篝火烤棉花糖（每人每天 2 串）
        if (here(s, who) !== "snow") return { error: "not here", status: 409 };
        if (!s.roast || s.roast.day !== today) s.roast = { day: today, by: {} };
        const n = s.roast.by[who] || 0;
        if (n >= ROAST.perDay) return { error: "roasted enough", status: 409 };
        s.roast.by[who] = n + 1;
        const q = clampQ(b.q);
        addBag(s, "d:mallow");
        const first = noteRecipe(s, "mallow", who, T);
        const good = q >= ROAST.good ? ROAST.star : 0;
        if (good) fx.push(() => deps.mint(env, `roast:${who}:${today}:${n}`, good));
        if (first) fx.push(() => deps.mint(env, "recipe:mallow", 2));
        log(fx, "cook", "mallow");
        return { dish: "d:mallow", q, stars: good + (first ? 2 : 0), first, left: ROAST.perDay - n - 1 };
      }
      case "grill": { // 火山岛：熔岩石上烤一条鱼
        if (here(s, who) !== "volcano") return { error: "not here", status: 409 };
        const f = typeof b.fish === "string" && b.fish.startsWith("f:") ? FISH[b.fish.slice(2)] : null;
        if (!f || !f.food) return { error: "bad fish" };
        if (!take(s, b.fish)) return { error: "not in bag", status: 409 };
        const q = clampQ(b.q);
        addBag(s, "d:lava_fish");
        const first = noteRecipe(s, "lava_fish", who, T);
        const good = q >= GRILL.good ? GRILL.star : 0;
        if (good) fx.push(() => deps.mint(env, `grill:${who}:${T}`, good));
        if (first) fx.push(() => deps.mint(env, "recipe:lava_fish", 2));
        log(fx, "cook", "lava_fish");
        return { dish: "d:lava_fish", q, stars: good + (first ? 2 : 0), first };
      }
      case "aurora": { // 雪岛：看极光（每人每天一次；两个人同一天都看过再 +3）
        if (here(s, who) !== "snow") return { error: "not here", status: 409 };
        if (!s.aur || s.aur.day !== today) s.aur = { day: today, by: {}, both: false };
        if (s.aur.by[who]) return { error: "already watched", status: 409 };
        s.aur.by[who] = T;
        let stars = AURORA.stars;
        const both = !!(s.aur.by.me && s.aur.by.her) && !s.aur.both;
        if (both) { s.aur.both = true; stars += AURORA.both; }
        fx.push(() => deps.mint(env, `aurora:${who}:${today}`, stars));
        log(fx, "life", both ? "aurora:both" : "aurora");
        return { stars, both };
      }
      case "dig": { // 火山岛：化石挖掘（每人每天一次，最多挖出 2 块；两个人一起拼骨架）
        if (here(s, who) !== "volcano") return { error: "not here", status: 409 };
        if (!s.dig || s.dig.day !== today) s.dig = { day: today, by: {} };
        if (s.dig.by[who]) return { error: "already dug", status: 409 };
        s.dig.by[who] = T;
        const found = Math.max(0, Math.min(DIG.maxFind, Math.floor(Number(b.found) || 0)));
        const F = fossilState(s), sp = FOSSILS[F.i % FOSSILS.length];
        const missing = Object.keys(FOSSIL_PARTS).filter((p) => !F.have.includes(p)), got = [];
        for (let k = 0; k < found && missing.length; k++) got.push(missing.splice(Math.floor(rand01() * missing.length), 1)[0]);
        F.have.push(...got);
        let stars = got.length * DIG.partStars, complete = null, egg = false;
        if (F.have.length >= Object.keys(FOSSIL_PARTS).length) {
          complete = sp.id; F.done.push(sp.id); F.i++; F.have = []; F.lastDay = today; F.lastSp = sp.id;
          stars += DIG.doneStars; addEgg(s, "flame"); egg = true;
          log(fx, "life", "fossil:" + sp.id);
        } else if (got.length) log(fx, "life", "dig:" + got.length);
        if (stars) fx.push(() => deps.mint(env, `dig:${who}:${today}`, stars));
        return { got, species: sp.id, complete, stars, egg, next: FOSSILS[F.i % FOSSILS.length].id, have: F.have };
      }
      case "debug_isles": {
        if (env.DEV !== "1") return { error: "nope", status: 403 };
        if (b.reset) { s.omi = null; s.pic = null; s.emaDay = {}; s.natives = null; s.resHi = null; s.gather = null; s.duo = null; if (s.koiS) s.koiS.fed = {}; }
        if (b.reset) { s.roast = null; s.aur = null; s.dig = null; if (s.sled) s.sled = { day: null, by: {}, rec: s.sled.rec || {} }; }
        if (b.bones) { const F = fossilState(s); F.have = Object.keys(FOSSIL_PARTS).slice(0, 5); }
        for (const k of Object.keys(ISLES)) if (!s.islands.includes(k)) s.islands.push(k);
        if (b.gold) { s.koiS ||= { streak: 0, last: null, fed: {}, goldDay: null, goldGot: {} }; s.koiS.goldDay = today; }
        if (b.resident && VISITORS[b.resident] && !s.residents.includes(b.resident)) s.residents.push(b.resident);
        return { ok: true, islands: s.islands };
      }
      case "gather": {
        const isle = (s.where && s.where[who]) || "home", I = ISLES[isle], node = I && I.nodes[b.node];
        if (!node) return { error: "not here", status: 409 };
        if (!s.gather || s.gather.day !== today) s.gather = { day: today, taken: {} };
        const key = who + ":" + b.node;
        if (s.gather.taken[key]) return { error: "already gathered", status: 409 };
        s.gather.taken[key] = T;
        addBag(s, node.item, node.n);
        return { item: node.item, n: node.n };
      }
      case "duo": { // 两个人一起做的事：泡茶 / 堆雪人 / 泡温泉（各做一次，都做过就有奖励）
        const isle = (s.where && s.where[who]) || "home", I = ISLES[isle];
        if (!I || !I.duo) return { error: "not here", status: 409 };
        if (!s.duo || s.duo.day !== today) s.duo = { day: today, isles: {} };
        const d = (s.duo.isles[isle] ||= { by: {}, done: false });
        if (d.by[who]) return { error: "already brewed", status: 409 };
        d.by[who] = T;
        const both = !!(d.by.me && d.by.her);
        if (both && !d.done) {
          d.done = true;
          for (const [k, n] of Object.entries(I.duo.gift)) addBag(s, k, n);
          fx.push(() => deps.mint(env, `duo:${isle}:${today}`, I.duo.stars));
          log(fx, "life", "duo:" + isle + ":done");
        } else log(fx, "life", "duo:" + isle);
        return { isle, both, stars: both ? I.duo.stars : 0, gift: both ? I.duo.gift : null };
      }
      case "ship": { // v27：放进出货箱（今晚结算）
        const n = Number.isInteger(b.n) && b.n > 0 && b.n <= 999 ? b.n : 1;
        if (typeof b.item !== "string" || !sellPrice(b.item, FISH)) return { error: "can't sell" };
        if (!take(s, b.item, n)) return { error: "not in bag", status: 409 };
        if (!s.ship || s.ship.day !== today) s.ship = { day: today, items: {}, by: { me: {}, her: {} } };
        s.ship.items[b.item] = (s.ship.items[b.item] || 0) + n;
        s.ship.by[who][b.item] = (s.ship.by[who][b.item] || 0) + n;
        return { item: b.item, n, each: sellPrice(b.item, FISH), ship: shipView(s) };
      }
      case "unship": { // 今天放进去的还能拿回来（只拿自己放的）
        const mine = s.ship && s.ship.by[who] ? s.ship.by[who][b.item] || 0 : 0;
        if (!mine) return { error: "not in bin", status: 409 };
        const n = Number.isInteger(b.n) && b.n > 0 ? Math.min(b.n, mine) : mine;
        s.ship.by[who][b.item] -= n; if (!s.ship.by[who][b.item]) delete s.ship.by[who][b.item];
        s.ship.items[b.item] -= n; if (!s.ship.items[b.item]) delete s.ship.items[b.item];
        addBag(s, b.item, n);
        return { item: b.item, n, ship: shipView(s) };
      }
      case "report_seen": { s.reportSeen[who] = s.report ? s.report.day : true; return { ok: true }; }
      case "coinbuy": { // 金币商店：工具
        const it = COIN_SHOP[b.what];
        if (!it) return { error: "bad item" };
        if (s.tools[b.what]) return { error: "already bought", status: 409 };
        if (it.needs && !s.tools[it.needs]) return { error: "need previous", status: 409 };
        if (s.coins < it.price) return { error: "not enough coins", status: 402, coins: s.coins };
        s.coins -= it.price;
        s.tools[b.what] = T;
        log(fx, "life", "coinbuy:" + b.what, it.price);
        return { what: b.what, coins: s.coins };
      }
      case "debug_settle": { // 本地测试：把出货箱当成昨天的，立刻结算
        if (env.DEV !== "1") return { error: "nope", status: 403 };
        if (s.ship) s.ship.day = "2000-01-01";
        settleShip(s, today, fx, deps, env);
        if (b.coins) s.coins += b.coins;
        return { ok: true, report: s.report };
      }
      case "bedpet": {
        if (typeof b.kind !== "string" || !/^[a-z]{2,12}$/.test(b.kind)) return { error: "bad kind" };
        s.bedpet = b.kind;
        return { ok: true };
      }
      case "debug_event": {
        if (env.DEV !== "1" || !EVENTS[b.kind]) return { error: "nope", status: 403 };
        s.forceEvent = { key: "dbg" + T, kind: b.kind, start: T, end: T + 2 * H };
        s.event = null;
        settleEvent(s, deps, fx);
        return { ok: true };
      }
      case "debug_end": { // 本地测试：当前事件立刻结束
        if (env.DEV !== "1" || !s.event) return { error: "nope", status: 403 };
        s.event.end = T - 1; if (s.forceEvent) s.forceEvent.end = T - 1;
        return { ok: true };
      }
      case "debug_rush": { // 本地测试：蛋和船立刻就绪
        if (env.DEV !== "1") return { error: "nope", status: 403 };
        for (const e of s.eggs) e.at -= EGG_MIN_HOURS * H;
        if (s.voyage) s.voyage.eta = T - 1;
        return { ok: true };
      }
      default: return { error: "bad op" };
    }
  });
  return res;
}
function addEgg(s, pattern) {
  const inc = s.eggs.filter((e) => e.inc).length < INCUBATOR_SLOTS;
  s.eggs.push({ id: s.seq++, pattern, at: now(), feeds: [], inc });
}

// ---------------------------------------------------------------- 钓鱼用到的：条件、尺寸
export function sizeOf(id) {
  const base = (FISH[id] && FISH[id].cm) || 20;
  const k = 0.75 + rand01() * 0.6 + (rand01() < 0.05 ? 0.35 : 0); // 偶尔来一条特别大的
  return Math.max(1, Math.round(base * k));
}
const SEASON = (m) => (m >= 3 && m <= 5 ? "spring" : m >= 6 && m <= 8 ? "summer" : m >= 9 && m <= 11 ? "autumn" : "winter");
const TOD = (h) => (h >= 5 && h < 8 ? "dawn" : h >= 8 && h < 17 ? "day" : h >= 17 && h < 19 ? "dusk" : "night");
function fullMoon(t) {
  const age = (((t - Date.UTC(2000, 0, 6, 18, 14)) / 86400000) % 29.530588 + 29.530588) % 29.530588;
  return age > 13.3 && age < 16.3;
}
// 某人此刻的"钓鱼环境"：当地时段、季节、天气、满月（用 /world 缓存的城市时区和天气）
export function fishEnv(w, who, t = now()) {
  const c = w && w[who];
  const off = c ? c.offset : 8 * 60;
  const d = new Date(t + off * 60000);
  const kind = c ? c.kind : "clear";
  return { time: TOD(d.getUTCHours()), season: SEASON(d.getUTCMonth() + 1), weather: kind === "rain" || kind === "storm" ? "rain" : kind === "snow" ? "snow" : "clear", moon: fullMoon(t) ? "full" : "" };
}
export function catchable(id, spot, env) {
  const f = FISH[id];
  if (!f || f.spot !== spot) return false;
  const c = f.cond;
  if (!c) return true;
  if (c.time && !c.time.includes(env.time)) return false;
  if (c.season && !c.season.includes(env.season)) return false;
  if (c.weather && !c.weather.includes(env.weather)) return false;
  if (c.moon && env.moon !== c.moon) return false;
  return true;
}
export { weighted as rollWeighted };
