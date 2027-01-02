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
//   king {do: 步骤 id, box?, echo?, dance?}   鱼王剧情（v82），步骤表在 site/kingdata.js，进度两个人共用
//   bedpet {kind}                             床上的宠物选哪种（两边同步）
import { ledger } from "./ledger.js";
import { FISH } from "../../site/fishdata.js";
import {
  GOODS, RECIPES, DARK_DISH, EGG_FEEDS, EGG_MIN_HOURS, INCUBATOR_SLOTS, HATCH, PETS, SHINY_P, EGG_PATTERNS,
  MOVE_IN, VISITORS, VISIT_REWARD, VOYAGE, VOYAGE_EGG_P, VOYAGE_FISH_P, EVENTS, EVENT_P, EVENT_HOURS, BOOK_MILESTONES, STARTER,
  itemTags as itemTagsFor, matchRecipe as matchRecipeFor, ISLES,
  OMIKUJI, KOI_GOLD_DAYS, KOI, PICNIC, EMA_KEEP, TEA_CEREMONY, NATIVES, NATIVE_REWARD, RESIDENT_HI, feedTag, specialFor, SPECIAL_STARS, COOK_MAX_TIMES,
  SLED, ROAST, AURORA, FOSSILS, FOSSIL_PARTS, DIG, GRILL,
  COIN_START, sellPrice, SETTLE_LUCK, COIN_SHOP,
  QMUL, qualRoll, skillLevel, XP, MACHINES, MACHINE_MAX, MACHINE_MAX_BIG, canProcess, specMatch, SITES, SITE_ORDER, FORAGE, CAFE,
  festivalOn, seasonOf, shipSlot, shipNext, QUICK_MUL,
} from "../../site/lifedata.js";
import { KINGS as KKINGS, STEPS as KSTEPS, STEP_I, ECHO_MAX } from "../../site/kingdata.js";

const H = 3600000;
const rand01 = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
const pick = (a) => a[Math.floor(rand01() * a.length)];
const randInt = (lo, hi) => lo + Math.floor(rand01() * (hi - lo + 1));
const now = () => Date.now();
const RW = { common: 10, rare: 5, epic: 1.6, legend: 0.35 };
export const fishWeight = (id) => (RW[FISH[id].rarity] || 1) * (FISH[id].w ?? 1);
function weighted(ids, mul = 0) { // v27：鱼竿 / v29：技能、灯塔。mul = 数字（老的鱼竿等级）或 { rare, legend }
  const M = typeof mul === "number" ? { rare: 1 + 0.3 * mul, legend: 1 } : mul;
  const w = (id) => fishWeight(id) * (FISH[id].rarity !== "common" ? M.rare : 1) * (FISH[id].rarity === "legend" ? M.legend : 1);
  const total = ids.reduce((a, id) => a + w(id), 0);
  let x = rand01() * total;
  for (const id of ids) if ((x -= w(id)) < 0) return id;
  return ids[0];
}
function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

// ---------------------------------------------------------------- 状态读写
function init() {
  return { v: 1, seq: 1, bag: { ...STARTER.bag }, recipes: {}, eggs: STARTER.eggs.map((p, i) => ({ id: i + 1, pattern: p, at: now(), feeds: [], inc: true })), pets: [],
    visitors: null, affinity: {}, residents: [], mailDay: null, voyage: null, miles: 0, islands: ["near"], event: null, knocked: [], claims: [], aquarium: false, bedpet: null, coins: COIN_START, ship: null, report: null, reportSeen: {}, tools: {},
    q: {}, skill: {}, machines: [], wish: {}, repaired: {}, cafe: { stage: 0, got: [] }, fest: {} };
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
// v29 品质：s.q[k] = [银星个数, 金星个数]（是 s.bag[k] 里的一部分）
const qOf = (s, k) => (s.q && s.q[k]) || [0, 0];
function setQ(s, k, sv, gd) {
  s.q ||= {};
  if (sv > 0 || gd > 0) s.q[k] = [sv, gd]; else delete s.q[k];
}
function fixQ(s, k) { // 背包里的数量变少了（老代码直接减）：先扣普通的，不够再扣银星、金星
  let [sv, gd] = qOf(s, k);
  const n = s.bag[k] || 0;
  if (sv + gd <= n) return;
  let over = sv + gd - n;
  const a = Math.min(over, sv); sv -= a; over -= a;
  gd = Math.max(0, gd - over);
  setQ(s, k, sv, gd);
}
const addBag = (s, k, n = 1, q = 0) => {
  s.bag[k] = (s.bag[k] || 0) + n;
  if (n > 0 && q) { const [sv, gd] = qOf(s, k); setQ(s, k, sv + (q === 1 ? n : 0), gd + (q === 2 ? n : 0)); }
  if (s.bag[k] <= 0) { delete s.bag[k]; if (s.q) delete s.q[k]; } else fixQ(s, k);
};
// 拿出 n 个：mode "low" 先拿普通的（做菜、喂蛋），"high" 先拿好的；minq = 至少什么品质。返回 [普通, 银, 金] 各拿了几个，不够返回 false
function take(s, k, n = 1, mode = "low", minq = 0) {
  const have = s.bag[k] || 0, [sv, gd] = qOf(s, k), cnt = [have - sv - gd, sv, gd];
  if (cnt.slice(minq).reduce((a, x) => a + x, 0) < n) return false;
  const got = [0, 0, 0];
  let left = n;
  for (const q of mode === "high" ? [2, 1, 0] : [0, 1, 2]) {
    if (q < minq || !left) continue;
    const t = Math.min(left, cnt[q]); cnt[q] -= t; got[q] += t; left -= t;
  }
  s.bag[k] = have - n;
  if (s.bag[k] <= 0) { delete s.bag[k]; if (s.q) delete s.q[k]; } else setQ(s, k, cnt[1], cnt[2]);
  return got;
}
const countQ = (s, k, minq = 0) => { const have = s.bag[k] || 0, [sv, gd] = qOf(s, k); return minq === 2 ? gd : minq === 1 ? sv + gd : have; };

// ---------------------------------------------------------------- v29 技能 / 小岛复兴的加成
function skillsOf(s, who) { s.skill ||= {}; return (s.skill[who] ||= { fish: 0, farm: 0, cook: 0 }); }
const lvOf = (s, who, k) => skillLevel(skillsOf(s, who)[k]);
function addXp(s, who, k, n) {
  const sk = skillsOf(s, who), before = skillLevel(sk[k]);
  sk[k] = (sk[k] || 0) + n;
  const after = skillLevel(sk[k]);
  return after > before ? { skill: k, lv: after } : null;
}
const fixed = (s, site) => !!(s.repaired && s.repaired[site]);
const cookLvMax = (s) => Math.max(lvOf(s, "me", "cook"), lvOf(s, "her", "cook"));
const dishBonus = (s) => { const lv = cookLvMax(s); return lv >= 6 ? 1.2 : lv >= 3 ? 1.1 : 1; };
// 一样东西放进出货箱的单价（品质、料理技能、节日都算上）
function unitPrice(s, k, q) {
  let p = sellPrice(k, FISH) * QMUL[q || 0];
  if (k.startsWith("d:")) p *= dishBonus(s);
  return Math.round(p);
}
export const bagKeyForFish = (id) => (FISH[id] && FISH[id].food ? "f:" + id : null);

// 给 index.js 用：钓到鱼 / 收菜时往背包里放东西
export async function bagTake(env, key) {
  return mutate(env, (s) => (take(s, key) ? { ok: true } : { error: "not in bag", status: 409 }));
}
export async function bagAdd(env, items) {
  return mutate(env, (s) => { for (const [k, n] of Object.entries(items)) if (k) addBag(s, k, n); return { ok: true }; });
}
// v29：钓到鱼 / 收菜时，按技能和小岛复兴的加成抽品质、加经验
//   src "fish"：items {背包 key: 1}，info.rarity
//   src "farm"：items {作物: 几块地}，每块地收 3 份（种植 3 级 +1、10 级再 +1）
export async function gain(env, who, src, items, info = {}) {
  return mutate(env, (s) => {
    const got = {}, ups = [];
    if (src === "fish") {
      const lv = lvOf(s, who, "fish");
      for (const [k, n0] of Object.entries(items)) {
        if (!k) continue;
        const n = n0 + (lv >= 8 && rand01() < 0.1 ? 1 : 0);
        const qs = [0, 0, 0];
        for (let i = 0; i < n; i++) qs[qualRoll(lv, rand01(), (fixed(s, "lighthouse") ? 0.05 : 0) + (info.reel ? 0.05 : 0), lv >= 7)]++;
        qs.forEach((c, q) => c && addBag(s, k, c, q));
        got[k] = qs;
      }
      const u = addXp(s, who, "fish", XP.fish[info.rarity] || 3); if (u) ups.push(u);
    } else if (src === "farm") {
      const lv = lvOf(s, who, "farm"), per = 3 + (lv >= 3 ? 1 : 0) + (lv >= 10 ? 1 : 0);
      let plots = 0;
      for (const [k, p] of Object.entries(items)) {
        plots += p;
        const qs = [0, 0, 0];
        for (let i = 0; i < p * per; i++) qs[qualRoll(lv, rand01(), fixed(s, "greenhouse") ? 0.05 : 0, lv >= 5)]++;
        qs.forEach((c, q) => c && addBag(s, k, c, q));
        got[k] = qs;
      }
      const u = addXp(s, who, "farm", XP.harvest * plots); if (u) ups.push(u);
    }
    return { got, ups };
  });
}
// /fish 用：稀有以上的鱼的权重倍数（鱼竿 + 钓鱼技能 + 灯塔）
export async function fishMul(env, who) {
  const { s } = await load(env);
  const t = s.tools || {}, rod = t.rod2 ? 2 : t.rod1 ? 1 : 0, lv = skillLevel(((s.skill || {})[who] || {}).fish);
  return { rare: (1 + 0.3 * rod) * (lv >= 5 ? 1.2 : 1) * (s.repaired && s.repaired.lighthouse ? 1.25 : 1), legend: lv >= 10 ? 2 : 1 };
}
// /farm 用：温室修好没有、种子打几折
export async function farmPerks(env, who) {
  const { s } = await load(env);
  const lv = who ? skillLevel(((s.skill || {})[who] || {}).farm) : 0;
  return { greenhouse: !!(s.repaired && s.repaired.greenhouse), seedMul: lv >= 7 ? 0.8 : 1 };
}

// ---------------------------------------------------------------- v27 金币：出货箱 + 每晚结算
// 出货箱里放的东西在北京时间过了零点之后的第一次读写时结算（谁先打开谁触发，两个人看到同一份报告）。
// v57：改成每个整点收一次货（s.ship.slot = 放进去时的那一班），过了这一班的第一次读写就结算。
//   老存档只有 day："2026-12-06" < "2026-12-06T13"，照样算过期。好运 / 节日仍按日期。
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
// 出货箱：s.ship = { day, slot, byq: { me: { key: [普通, 银, 金] }, her: {…} } }
function shipNorm(sh) { // v27 的老格式（items / by）→ byq
  if (sh.byq) return sh;
  const byq = { me: {}, her: {} };
  for (const w of ["me", "her"]) for (const [k, n] of Object.entries((sh.by || {})[w] || {})) byq[w][k] = [n, 0, 0];
  return { day: sh.day, slot: sh.slot, byq };
}
const shipKey = (sh) => sh.slot || sh.day;
function shipLines(s, sh) {
  const m = {};
  for (const w of ["me", "her"]) for (const [k, qs] of Object.entries(sh.byq[w] || {})) {
    const x = (m[k] ||= { key: k, n: 0, q: [0, 0, 0], sum: 0 });
    qs.forEach((c, q) => { x.n += c; x.q[q] += c; x.sum += c * unitPrice(s, k, q); });
  }
  return Object.values(m).filter((x) => x.n > 0).map((x) => ({ ...x, each: Math.round(x.sum / x.n) })).sort((a, b) => b.sum - a.sum);
}
function settleShip(s, today, fx, deps, env) {
  econ(s);
  // 咖啡馆每天的进账（最多补 3 天）
  let cafe = 0;
  const C = s.cafe && s.cafe.stage ? CAFE.stages[s.cafe.stage - 1] : null;
  if (C && C.income && s.cafe.day && s.cafe.day < today) {
    const days = Math.min(3, Math.round((Date.parse(today) - Date.parse(s.cafe.day)) / 86400000));
    cafe = C.income * days;
  }
  if (s.cafe && s.cafe.stage) s.cafe.day = today;
  const sh0 = s.ship;
  const slot = shipSlot(now());
  const sh = sh0 && shipKey(sh0) < slot ? shipNorm(sh0) : null;
  if (sh) s.ship = null;
  if (!sh && !cafe) return;
  const lines = sh ? shipLines(s, sh) : [];
  const base = lines.reduce((a, x) => a + x.sum, 0);
  const day = sh ? sh.day : today;
  const luck = luckOf(day), fest = festivalOn(day);
  const mul = luck.mul * (fest ? fest.mul : 1);
  const total = Math.round(base * mul) + cafe;
  const by = {};
  for (const w of ["me", "her"]) by[w] = sh ? Object.entries(sh.byq[w] || {}).reduce((a, [k, qs]) => a + qs.reduce((b, c, q) => b + c * unitPrice(s, k, q), 0), 0) : 0;
  s.coins += total;
  s.earned = (s.earned || 0) + total;
  s.report = { day, slot: sh ? shipKey(sh) : slot, lines, base, total, cafe, luck: luck.id === "plain" ? null : { name: luck.name, line: luck.line }, fest: fest ? { name: fest.name, emoji: fest.emoji, mul: fest.mul } : null, by };
  s.reportSeen = {};
}
function shipView(s) {
  const next = shipNext(now());
  if (!s.ship) return { items: {}, value: 0, by: { me: {}, her: {} }, lines: [], next };
  const sh = shipNorm(s.ship), lines = shipLines(s, sh);
  const by = { me: {}, her: {} };
  for (const w of ["me", "her"]) for (const [k, qs] of Object.entries(sh.byq[w] || {})) by[w][k] = qs.reduce((a, c) => a + c, 0);
  return { items: Object.fromEntries(lines.map((x) => [x.key, x.n])), value: lines.reduce((a, x) => a + x.sum, 0), by, lines, next };
}
// 从背包里拿出要卖的：q = 只拿这个品质的（不填就先拿普通的）。返回 [普通, 银, 金] 或错误
function takeForSale(s, b) {
  const n = Number.isInteger(b.n) && b.n > 0 && b.n <= 999 ? b.n : 1;
  if (typeof b.item !== "string" || !sellPrice(b.item, FISH)) return { error: "can't sell" };
  const q = [0, 1, 2].includes(b.q) ? b.q : null;
  let got;
  if (q == null) got = take(s, b.item, n);
  else { const have = q === 0 ? countQ(s, b.item) - countQ(s, b.item, 1) : q === 1 ? countQ(s, b.item, 1) - countQ(s, b.item, 2) : countQ(s, b.item, 2); if (have < n) return { error: "not in bag", status: 409 }; got = take(s, b.item, n, q === 2 ? "high" : "low", q); }
  if (!got) return { error: "not in bag", status: 409 };
  return { n, got };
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
  return Object.keys((await ledger(env)).book).length; // v65：从账本摘要里数，不再扫 catches 全表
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
// ---------------------------------------------------------------- 鱼王「鱼传尺素」（v82）
// s.king = { step 走到第几步, at, mate 搭档的名字（密文）, tries 这一位输过几次, done: { 鱼王 id: { ts, by } }, echo: { me, her } 第六章各自留下的回声, dance: { me, her } 第五章随手画的舞 }
const kingOpen = (env, ch = 0) => env.DEV === "1" || ch >= KKINGS.length || now() >= KKINGS[ch].open;
function kingOf(s) {
  const k = (s.king ||= { step: 0, at: 0, mate: null, tries: 0, done: {} });
  if (!k.done) k.done = {}; else if (k.done.ts) k.done = { niannian: k.done }; // 只有第一章的时候存的样子
  k.echo ||= {}; k.dance ||= {}; k.step = Math.max(0, Math.min(KSTEPS.length - 1, k.step | 0));
  return k;
}
function kingView(s, env, who) {
  const k = kingOf(s), q = KSTEPS[k.step], o = otherOf(who);
  return { open: kingOpen(env), step: q.id, wait: kingOpen(env, q.ch) ? 0 : KKINGS[q.ch].open, at: k.at || 0, mate: k.mate || null, tries: k.tries || 0, done: k.done, echo: k.echo[o] || null, mine: !!k.echo[who], dance: k.dance[o] || k.dance[who] || null };
}
const pairs = (L, n, lo, hi) => (Array.isArray(L) && L.length && L.length <= n && L.every((p) => Array.isArray(p) && p.length === 2 && p.every((x) => Number.isFinite(x) && x >= lo && x <= hi)) ? L.map((p) => p.map((x) => Math.round(x * 100) / 100)) : null);
// /fish 用：今天抽到大吉的人钓鱼更容易出稀有鱼
export async function omikujiBuff(env, who, day) {
  const { s } = await load(env);
  const o = s.omi && s.omi.day === day && s.omi.by[who];
  return !!(o && OMIKUJI.find((x) => x.id === o.rank && x.buff));
}

function view(s, who, extra) {
  const today = extra.today;
  return {
    king: kingView(s, extra.env, who),
    bag: s.bag, recipes: s.recipes, eggs: s.eggs, pets: s.pets,
    coins: s.coins, ship: shipView(s), tools: s.tools, earned: s.earned || 0,
    q: s.q || {}, skill: { me: skillsOf(s, "me"), her: skillsOf(s, "her") }, machines: s.machines || [], wish: s.wish || {}, repaired: s.repaired || {},
    cafe: s.cafe || { stage: 0, got: [] }, season: seasonOf(today), fest: festivalOn(today) ? { ...festivalOn(today), claimed: !!(s.fest && s.fest[festivalOn(today).id + ":" + today.slice(0, 4) + ":" + who]) } : null,
    forageToday: !!(s.forage && s.forage[who] === today), dishBonus: dishBonus(s),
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
    return view(s, who, { today, env, book: Object.keys(book).length });
  });
  return out;
}
async function bookMap(env) {
  return Object.fromEntries(Object.entries((await ledger(env)).book).map(([f, b]) => [f, b[0]])); // v65：同上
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
        // v29：菜的品质 = 用掉的食材平均品质（往下取整），料理技能有机会再升一档；4 级起两成半的机会多做一份
        let qsum = 0, qn = 0;
        for (const [k, n] of Object.entries(need)) { const g = take(s, k, n, "high"); qsum += g[1] + g[2] * 2; qn += n; }
        const clv = lvOf(s, who, "cook");
        const pond = rid !== "dark" && items.some((k) => k.startsWith("f:") && FISH[k.slice(2)] && FISH[k.slice(2)].spot === "pool");
        const key = "d:" + rid + (pond ? ":pond" : "");
        const dq = [0, 0, 0];
        let extra = 0;
        for (let i = 0; i < times; i++) {
          let q = rid === "dark" ? 0 : Math.floor(qsum / qn);
          if (rid !== "dark" && q < 2 && rand01() < (clv >= 2 ? 0.1 + 0.02 * clv : 0)) q++;
          if (rid !== "dark" && clv >= 10) q = Math.max(1, q);
          dq[q]++;
          if (rid !== "dark" && clv >= 4 && rand01() < 0.25) { dq[q]++; extra++; }
        }
        dq.forEach((c, q) => c && addBag(s, key, c, q));
        const lvUp = rid === "dark" ? null : addXp(s, who, "cook", (XP.cook[(RECIPES[rid] || { q: 1 }).q] || 2) * times);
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
        return { dish: key, recipe: rid, first, times, special, stars: (first ? 2 : 0) + special, q: dq, extra, lvUp };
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
      case "ship": { // v27：放进出货箱。v29：带品质；q = 只放这个品质的（不填就先放普通的）。v57：整点收货
        const t = takeForSale(s, b);
        if (t.error) return t;
        const { n, got } = t, slot = shipSlot(T);
        if (!s.ship || shipKey(s.ship) !== slot) s.ship = { day: today, slot, byq: { me: {}, her: {} } };
        s.ship = shipNorm(s.ship);
        const mine = (s.ship.byq[who][b.item] ||= [0, 0, 0]);
        got.forEach((c, k) => { mine[k] += c; });
        const each = Math.round(got.reduce((a, c, k) => a + c * unitPrice(s, b.item, k), 0) / n);
        return { item: b.item, n, got, each, ship: shipView(s) };
      }
      case "sell": { // v57：马上卖，当场到账，八折（不吃好运 / 节日加成）
        econ(s);
        const t = takeForSale(s, b);
        if (t.error) return t;
        const { n, got } = t;
        const gain = Math.max(1, Math.round(got.reduce((a, c, k) => a + c * unitPrice(s, b.item, k), 0) * QUICK_MUL));
        s.coins += gain;
        s.earned = (s.earned || 0) + gain;
        return { item: b.item, n, got, gain, coins: s.coins };
      }
      case "unship": { // 收货之前还能拿回来（只拿自己放的）
        if (!s.ship) return { error: "not in bin", status: 409 };
        s.ship = shipNorm(s.ship);
        const mine = s.ship.byq[who][b.item];
        const tot = mine ? mine.reduce((a, c) => a + c, 0) : 0;
        if (!tot) return { error: "not in bin", status: 409 };
        let n = Number.isInteger(b.n) && b.n > 0 ? Math.min(b.n, tot) : tot;
        const back = n;
        for (const q of [2, 1, 0]) { const t = Math.min(n, mine[q]); if (t) { mine[q] -= t; addBag(s, b.item, t, q); n -= t; } }
        if (!mine.some((c) => c)) delete s.ship.byq[who][b.item];
        return { item: b.item, n: back, ship: shipView(s) };
      }
      case "report_seen": { s.reportSeen[who] = s.report ? s.report.slot || s.report.day : true; return { ok: true }; }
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
      // ---------------- v29 加工机器
      case "mbuy": {
        const M = MACHINES[b.kind];
        if (!M) return { error: "bad machine" };
        const max = fixed(s, "warehouse") ? MACHINE_MAX_BIG : MACHINE_MAX;
        s.machines ||= [];
        if (s.machines.filter((m) => m.kind === b.kind).length >= max) return { error: "too many machines", status: 409, max };
        if (s.coins < M.price) return { error: "not enough coins", status: 402, coins: s.coins };
        s.coins -= M.price;
        const m = { id: s.seq++, kind: b.kind, item: null, q: 0, start: 0, done: 0 };
        if (M.auto) { m.start = T; m.done = T + M.hours * H; }
        s.machines.push(m);
        log(fx, "life", "mbuy:" + b.kind, M.price);
        return { machine: m, coins: s.coins };
      }
      case "mload": { // 放原料（自动挑：同一样东西先放品质好的，成品继承品质）
        const m = (s.machines || []).find((x) => x.id === b.id);
        if (!m) return { error: "no such machine", status: 404 };
        const M = MACHINES[m.kind];
        if (M.auto) return { error: "auto machine" };
        if (m.item) return { error: "machine busy", status: 409 };
        if (typeof b.item !== "string" || !canProcess(m.kind, b.item, FISH)) return { error: "can't process" };
        const q = [0, 1, 2].includes(b.q) ? b.q : null;
        const got = q == null ? take(s, b.item, 1, "high") : take(s, b.item, 1, "high", q);
        if (!got) return { error: "not in bag", status: 409 };
        const speed = (fixed(s, "warehouse") ? 0.75 : 1) * (lvOf(s, who, "cook") >= 8 ? 0.75 : 1);
        Object.assign(m, { item: b.item, q: got[2] ? 2 : got[1] ? 1 : 0, start: T, done: T + Math.round(M.hours * H * speed), by: who });
        return { machine: m };
      }
      case "mcollect": { // 收所有做好的
        const out = {}, ups = [];
        let n = 0;
        for (const m of s.machines || []) {
          if (!m.done || T < m.done) continue;
          const M = MACHINES[m.kind];
          if (M.auto) {
            for (const [k, c] of Object.entries(M.auto)) { const qs = [0, 0, 0]; for (let i = 0; i < c; i++) qs[qualRoll(lvOf(s, who, "farm"), rand01(), 0, false)]++; qs.forEach((x, q) => x && addBag(s, k, x, q)); out[k] = (out[k] || 0) + c; n += c; }
            m.start = T; m.done = T + M.hours * H * (fixed(s, "warehouse") ? 0.75 : 1);
          } else {
            if (!m.item) continue;
            const key = `p:${m.kind}:${m.item}`;
            addBag(s, key, 1, m.q);
            out[key] = (out[key] || 0) + 1; n++;
            Object.assign(m, { item: null, q: 0, start: 0, done: 0 });
          }
        }
        if (!n) return { error: "not ready", status: 409 };
        const u = addXp(s, who, "cook", XP.process * n); if (u) ups.push(u);
        log(fx, "life", "mcollect", n);
        return { got: out, n, ups };
      }
      // ---------------- v29 小岛复兴：交心愿清单
      case "wish_give": {
        const site = b.site, S0 = SITES[site];
        if (!S0) return { error: "bad site" };
        const open = SITE_ORDER.find((k) => !fixed(s, k));
        if (site !== open) return { error: "site locked", status: 409 };
        const bi = b.board, B = S0.boards[bi], sp = B && B.need[b.slot];
        if (!sp) return { error: "bad slot" };
        s.wish ||= {};
        const W = (s.wish[site] ||= S0.boards.map((x) => x.need.map(() => 0)));
        if (W[bi].every((c, i) => c >= B.need[i].n)) return { error: "already done", status: 409 };
        const left = sp.n - W[bi][b.slot];
        if (left <= 0) return { error: "already done", status: 409 };
        let gave = 0;
        if (sp.k === "coins") {
          const n = Math.min(left, s.coins, Number.isInteger(b.n) && b.n > 0 ? b.n : left);
          if (!n) return { error: "not enough coins", status: 402 };
          s.coins -= n; gave = n;
        } else {
          // 背包里能交的：按"品质刚好够"的先交（不浪费金星）
          const keys = Object.keys(s.bag).filter((k) => s.bag[k] > 0 && specMatch(sp.k, k, FISH) && countQ(s, k, sp.q || 0) > 0);
          if (b.item) { if (!keys.includes(b.item)) return { error: "not in bag", status: 409 }; keys.splice(0, keys.length, b.item); }
          for (const k of keys) {
            if (gave >= left) break;
            const t = Math.min(left - gave, countQ(s, k, sp.q || 0));
            if (t > 0 && take(s, k, t, "low", sp.q || 0)) gave += t;
          }
          if (!gave) return { error: "not in bag", status: 409 };
        }
        W[bi][b.slot] += gave;
        const boardDone = W[bi].every((c, i) => c >= B.need[i].n);
        let siteDone = false;
        if (boardDone) {
          s.coins += B.reward.coins || 0;
          if (B.reward.stars) fx.push(() => deps.mint(env, `wish:${site}:${bi}`, B.reward.stars));
          log(fx, "life", `wish:${site}:${bi}`);
          if (W.every((row, i) => row.every((c, j) => c >= S0.boards[i].need[j].n))) {
            siteDone = true;
            s.repaired ||= {}; s.repaired[site] = T;
            log(fx, "life", `repair:${site}`);
            if (S0.decor) fx.push(() => deps.grantDecor(env, S0.decor));
          }
        }
        return { site, board: bi, slot: b.slot, gave, have: W[bi][b.slot], boardDone, siteDone, reward: boardDone ? B.reward : null };
      }
      case "forage": { // 旧桥修好以后：每人每天去桥那头采一次
        if (!fixed(s, "bridge")) return { error: "site locked", status: 409 };
        s.forage ||= {};
        if (s.forage[who] === today) return { error: "already gathered", status: 409 };
        s.forage[who] = today;
        const got = {};
        for (let i = 0; i < FORAGE.n; i++) { const k = pick(FORAGE.pool); got[k] = (got[k] || 0) + 1; addBag(s, k, 1, qualRoll(lvOf(s, who, "farm"), rand01())); }
        if (rand01() < FORAGE.rareP) { const k = pick(FORAGE.rare); got[k] = (got[k] || 0) + 1; addBag(s, k); }
        return { got };
      }
      // ---------------- v29 梦想工程：海边咖啡馆
      case "cafe_give": {
        s.cafe ||= { stage: 0, got: [] };
        const st = CAFE.stages[s.cafe.stage];
        if (!st) return { error: "already done", status: 409 };
        const sp = st.need[b.slot];
        if (!sp) return { error: "bad slot" };
        if (!s.cafe.got.length) s.cafe.got = st.need.map(() => 0);
        const left = sp.n - s.cafe.got[b.slot];
        if (left <= 0) return { error: "already done", status: 409 };
        let gave = 0;
        if (sp.k === "coins") {
          const n = Math.min(left, s.coins, Number.isInteger(b.n) && b.n > 0 ? b.n : left);
          if (!n) return { error: "not enough coins", status: 402 };
          s.coins -= n; gave = n;
        } else {
          const keys = Object.keys(s.bag).filter((k) => s.bag[k] > 0 && specMatch(sp.k, k, FISH) && countQ(s, k, sp.q || 0) > 0);
          for (const k of keys) { if (gave >= left) break; const t = Math.min(left - gave, countQ(s, k, sp.q || 0)); if (t > 0 && take(s, k, t, "low", sp.q || 0)) gave += t; }
          if (!gave) return { error: "not in bag", status: 409 };
        }
        s.cafe.got[b.slot] += gave;
        let built = false;
        if (s.cafe.got.every((c, i) => c >= st.need[i].n)) {
          built = true;
          s.cafe.stage++; s.cafe.got = []; s.cafe.day = today;
          log(fx, "life", `cafe:${s.cafe.stage}`);
          fx.push(() => deps.mint(env, `cafe:${s.cafe.stage}`, 5 + s.cafe.stage * 2));
          if (s.cafe.stage === 1) fx.push(() => deps.grantDecor(env, "cafe_site"));
          if (s.cafe.stage === CAFE.stages.length) fx.push(async () => { await deps.grantDecor(env, "cafe"); await deps.grantDecor(env, "cafe_site", 0); });
        }
        return { slot: b.slot, gave, stage: s.cafe.stage, built, done: s.cafe.stage >= CAFE.stages.length };
      }
      // ---------------- v29 节日礼物（每个节日每人一次）
      case "fest_claim": {
        const f = festivalOn(today);
        if (!f) return { error: "no festival", status: 409 };
        s.fest ||= {};
        const key = f.id + ":" + today.slice(0, 4) + ":" + who;
        if (s.fest[key]) return { error: "already collected", status: 409 };
        s.fest[key] = T;
        for (const [k, n] of Object.entries(f.gift.items)) addBag(s, k, n);
        fx.push(() => deps.mint(env, `fest:${key}`, f.gift.stars));
        log(fx, "life", "fest:" + f.id);
        return { fest: f.id, items: f.gift.items, stars: f.gift.stars };
      }
      case "king": { // 鱼王剧情：一步一步往前，做过的再发一次就当没事（两个人同时点也不会乱）
        const k = kingOf(s), idx = STEP_I[b.do], q = KSTEPS[idx], done = () => kingView(s, env, who);
        if (!q || b.do === "done") return { error: "bad step" };
        const echo = pairs(b.echo, ECHO_MAX, 0, 90), dance = pairs(b.dance, 48, -1, 1); // 再玩一次也会留下新的回声和舞步
        const keep = () => { if (echo && q.ch === 5) k.echo[who] = echo; if (dance && q.ch === 4) k.dance[who] = dance; };
        if (k.step > idx) { if (q.duel && k.done[KKINGS[q.ch].id]) keep(); return { ok: true, already: true, king: done() }; }
        if (k.step < idx) return { error: "not yet", status: 409 };
        if (!kingOpen(env, q.ch)) return { error: "not open", status: 409 };
        if (here(s, who) !== q.at) return { error: "not here", status: 409 };
        if (b.do === "tea") { // 茶师借出搭档，顺手起名（密文，和宠物名字一样）
          if (typeof b.box !== "string" || !b.box || b.box.length > 400) return { error: "bad name" };
          k.mate = b.box;
        }
        keep();
        // 最后一位要两个人：先来的留下回声，等对方来拉另一头
        if (b.do === "shuangli-duel" && !k.echo[otherOf(who)]) { if (!k.echo[who]) return { error: "no echo" }; log(fx, "life", "king:echo"); return { ok: true, half: true, king: done() }; }
        k.step = idx + 1; k.at = T; k.tries = 0;
        const nx = KSTEPS[k.step]; if (nx.at !== "home" && !s.islands.includes(nx.at)) s.islands.push(nx.at); // 下一位住的岛还没去过的话，海鸥船长送一程
        let out = {};
        if (b.do === "bottle") log(fx, "life", "king:box");
        if (q.duel) {
          const w = KKINGS[q.ch]; k.done[w.id] = { ts: T, by: who };
          for (const [x, n] of Object.entries(w.reward.items)) addBag(s, x, n);
          fx.push(() => deps.mint(env, "king:" + w.id, w.reward.stars));
          log(fx, "life", "king:" + w.id);
          out = w.reward;
        }
        return { ok: true, ...out, king: done() };
      }
      case "king_try": { // 这一局没成：只记次数，下一局会宽松一点
        const k = kingOf(s);
        if (KSTEPS[k.step].duel) k.tries = Math.min(99, (k.tries || 0) + 1);
        return { ok: true, tries: k.tries };
      }
      case "debug_king": { // 本地测试 / 试玩版：跳到某一步
        if (env.DEV !== "1") return { error: "nope", status: 403 };
        if (Array.isArray(b.islands)) s.islands = b.islands.map(String);
        if (b.step in STEP_I) { const i = STEP_I[b.step]; s.king = { step: i, at: T, mate: typeof b.box === "string" ? b.box : (s.king && s.king.mate) || null, tries: 0, done: {}, echo: (s.king && s.king.echo) || {} }; for (const q of KSTEPS.slice(0, i)) if (q.duel) s.king.done[KKINGS[q.ch].id] = { ts: T, by: who }; }
        if (b.seed === null) kingOf(s).echo = {};
        if (b.seed) { const e = kingOf(s).echo; for (const w of ["me", "her"]) e[w] ||= b.seed[w]; }
        return { ok: true };
      }
      case "debug_skill": {
        if (env.DEV !== "1") return { error: "nope", status: 403 };
        const sk = skillsOf(s, who); for (const k of ["fish", "farm", "cook"]) if (b[k] != null) sk[k] = b[k];
        if (b.bag) for (const [k, n] of Object.entries(b.bag)) addBag(s, k, n[0] ?? n, n[1] || 0);
        if (b.rush) for (const m of s.machines || []) if (m.done) m.done = T - 1;
        if (b.repair) { s.repaired ||= {}; s.repaired[b.repair] = T; if (SITES[b.repair]) fx.push(() => deps.grantDecor(env, SITES[b.repair].decor)); }
        if (b.cafe != null) { s.cafe = { stage: b.cafe, got: [], day: "2000-01-01" }; }
        if (Array.isArray(b.decor)) for (const d of b.decor) fx.push(() => deps.grantDecor(env, String(d)));
        return { ok: true };
      }
      case "debug_settle": { // 本地测试：把出货箱当成昨天的，立刻结算
        if (env.DEV !== "1") return { error: "nope", status: 403 };
        if (s.ship) s.ship.slot = "2000-01-01T00";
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
