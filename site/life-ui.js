// 小岛生活（v15）的界面：背包、小屋（做饭 / 孵蛋 / 宠物 / 信箱 / 菜谱 / 相册）、岛民、出海、突发事件、拍照、图鉴 2.0。
// 后端是 /life 和 /photos（worker/src/life.js、index.js），游戏数据和后端共用 lifedata.js / fishdata.js。
// 依赖 social.js 挂出来的 window.NEST_SOCIAL（令牌、加解密、say、钱包…）和 scene3d.js 的 window.NEST3D（3D 那一侧）。
import { FISH, FISH_IDS } from "./fishdata.js?v=85";
import * as L from "./lifedata.js?v=85";
import { fishIcon, itemIcon, hasFishIcon } from "./fishicons.js?v=85";
import * as DB from "./derbydata.js?v=85";

window.NEST_FISH = FISH;
// 钓鱼大赛 2.0 的规则（social.js 是普通脚本，不能 import，从这里拿）
window.NEST_DERBY = {
  ...DB,
  dish(key) { // 背包里的菜 → { name, emoji, bait }
    const rid = (key || "").split(":")[1];
    const r = rid === "dark" ? L.DARK_DISH : L.RECIPES[rid];
    return r ? { name: r.name, emoji: r.emoji, bait: DB.TAG_BAIT[r.tag] || null } : null;
  },
  bag: () => (life && life.bag) || {},
  refreshBag: () => refresh(),
};
dispatchEvent(new CustomEvent("nest:derbydata"));
const S = window.NEST_SOCIAL;
const R = () => window.NEST3D || {};
const $ = (q, el = document) => el.querySelector(q);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const RAR = { common: ["普通", "#8d99a6"], rare: ["稀有", "#2f8fd8"], epic: ["史诗", "#9b59d0"], legend: ["传说", "#e0a000"] };
const SPOT = { sea: "码头", pool: "瀑布水潭", "far:sakura": "樱花岛（出海）", "far:snow": "雪岛（出海）", "far:volcano": "火山岛（出海）" };
const TIME = { dawn: "清晨", day: "白天", dusk: "傍晚", night: "夜里" }, SEASON = { spring: "春", summer: "夏", autumn: "秋", winter: "冬" }, WEATHER = { rain: "下雨", snow: "下雪", clear: "晴天" };
const LIFE_KINDS = new Set(["cook", "hatch", "visit", "sail", "voyage", "evt", "claim", "photo", "fish", "dfish", "farm", "life"]);

let life = null, homeSub = "cook", pot = [], inside = false, bookTab = "all", voyPick = [], visitFocus = null, busy = false;
const thumbs = new Map(), sils = new Map();


/* ------------------------------------------------------------ 基础 */
function boot() {
  // 面板：挂到钱包下面，和原来的面板一起由 social.openPanel 管开关
  const tabs = $("#tabs"), wal = $("#wallet");
  // v21：标签按钮写在 index.html 里（6 个大标签），这里只挂面板
  for (const id of ["home", "bag", "visit", "voyage"]) wal.insertAdjacentHTML("beforeend", `<div class="panel lpanel" id="l-${id}" hidden></div>`);
  Object.assign(S.PANELS, { home: "#l-home", bag: "#l-bag", visit: "#l-visit", voyage: "#l-voyage" });
  document.querySelectorAll("[data-lpanel]").forEach((b) => b.setAttribute("data-panel", b.dataset.lpanel));
  // 场景上的浮层：事件横幅、拍照按钮、出门按钮
  const scene = $("#scene");
  scene.insertAdjacentHTML("beforeend", `<div class="l-evt" id="l-evt" hidden></div>
    <button type="button" class="l-cam" id="l-cam" title="拍照">📷</button>
    <button type="button" class="l-door" id="l-door" hidden>🚪 出门</button>`);
  document.body.insertAdjacentHTML("beforeend", `<div class="l-photo" id="l-photo" hidden></div><div class="l-modal" id="l-modal" hidden></div>`);
  $("#l-cam").addEventListener("click", startPhoto);
  $("#l-evt").addEventListener("click", () => $("#l-evt").classList.toggle("open"));
  $("#l-door").addEventListener("click", () => leaveHome());
  document.addEventListener("click", onClick, true);
  addEventListener("nest:tap", onTap);
  addEventListener("nest:isle", onIsle);
  addEventListener("nest:panel", () => setTimeout(renderAll, 0)); // v21：小切换切到岛民 / 出海 / 背包时也要画
  addEventListener("nest:home", (ev) => { inside = !!ev.detail.inside; $("#l-door").hidden = !inside; $("#l-cam").hidden = inside; $("#scene").classList.toggle("inside", inside); });
  addEventListener("nest:lifeready", () => push3d());
  addEventListener("nest:update", () => refresh());
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
  setInterval(() => { if (!document.hidden) refresh(); }, 60000);
  setInterval(tickBanner, 1000);
  // 床上的小伙伴选哪种：存到后端，两边同步（以前只存在各自的浏览器里）
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-species]")) return;
    setTimeout(() => { const k = R().species && R().species(); if (k && S.me()) { lastBed = k; api("bedpet", { kind: k }).catch(() => {}); } }, 60);
  });
  window.NEST_LIFE = { line, remote, renderBook, refresh, state: () => life, api, act, travel, itemInfo, itemIcon, modal, card, closeModal, chip, qtag, fmt, esc, errText, shipModal };
  import("./loop-ui.js?v=85").catch((e) => console.warn("loop-ui", e));
  refresh();
}
async function token() { return S.token(); }
async function api(op, body = {}) {
  const r = await fetch(S.API + "/life", { method: "POST", headers: { authorization: "Bearer " + (await token()), "content-type": "application/json" }, body: JSON.stringify({ who: S.me(), op, ...body }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || "api " + r.status), { j });
  return j;
}
let loading = null;
async function refresh() {
  if (!S.me() || loading) return loading;
  loading = (async () => {
    try {
      const r = await fetch(S.API + "/life?who=" + S.me(), { headers: { authorization: "Bearer " + (await token()) } });
      if (r.ok) { life = await r.json(); push3d(); renderAll(); syncBed(); showCoins(); maybeReport(); dispatchEvent(new Event("nest:life")); }
    } catch {}
  })().finally(() => { loading = null; });
  return loading;
}
let refTimer = 0;
const softRefresh = () => { clearTimeout(refTimer); refTimer = setTimeout(refresh, 400); };
let lastBed = null;
function syncBed() {
  if (!life.bedpet || life.bedpet === lastBed) return;
  lastBed = life.bedpet;
  if (R().species && R().species() !== life.bedpet && R().setSpecies) R().setSpecies(life.bedpet);
}
let whereReset = false;
function push3d() {
  if (life && R().setLife) R().setLife(life, S.me());
  // 上次在岛上直接关了页面：后端还记着"在樱花岛"，打开时人其实在主岛 → 说一声回家了
  if (life && life.where && S.me() && !whereReset && R().isle && !R().isle() && life.where[S.me()] && life.where[S.me()] !== "home") { whereReset = true; api("travel", { isle: "home" }).catch(() => {}); S.rtAct && S.rtAct("isle", "home"); }
  // v20：对方在哪座岛、今天采过哪些点
  if (life && life.where && R().setWhere) { const o = S.me() === "her" ? "me" : "her"; R().setWhere(o, life.where[o] || "home"); }
  if (life && R().setGathered) for (const k of Object.keys(L.ISLES)) R().setGathered(k, life.gathered || [], life.duo && life.duo[k]);
  if (life && life.sakura && R().setIsleState) for (const k of Object.keys(L.ISLES)) R().setIsleState(k, k === "sakura" ? life.sakura : { ...(life[k] || {}), away: life.sakura.away, hi: life.sakura.hi });
}
const ERR = { "not in bag": "背包里没有这个", "not what they want": "它想要的不是这个", "boat is out": "小船还在海上", "not back yet": "小船还没回来", "not ready": "还没准备好", "egg is full": "这颗蛋已经吃饱了", "pocket full": "口袋装满啦", "already braced": "这里已经加固好了", "no event": "事件已经结束了", "already": "已经摸过啦", "already done": "已经帮过它了", "already collected": "今天的信已经收过了", "busy, try again": "人有点多，再点一次", "already gathered": "今天已经捡过这里了", "already brewed": "今天你已经做过了，等对方也来一次", "not here": "不在这座岛上", "bad isle": "还没发现这座岛", "already drawn": "今天已经求过签了", "already fed": "今天已经喂过锦鲤了", "already picnicked": "今天已经野餐过了", "already wrote": "今天已经写过绘马了", "need matcha and sakura": "要 抹茶 + 樱花瓣 各一份", "nothing to tie": "没有要系的签", "roasted enough": "今天已经烤了 2 串啦，明天再来", "already watched": "今天已经看过极光啦", "already dug": "今天已经挖过啦，明天再来", "bad fish": "要一条能吃的鱼", "not enough coins": "金币不够哦", "not in bin": "出货箱里没有你放的这个", "can't sell": "这个卖不了", "already bought": "已经买过啦", "need previous": "先买上一级", "too many machines": "这种机器已经摆满啦", "machine busy": "机器还在忙", "can't process": "这台机器做不了这个", "site locked": "先把前面的地方修好", "no festival": "今天不是节日", "auto machine": "蜂箱不用放东西" };
const errText = (e) => ERR[e.message] || e.message;
async function act(op, body, ok) {
  if (busy) return null;
  busy = true;
  try { const j = await api(op, body); if (ok) await ok(j); await refresh(); S.loadWallet(); return j; }
  catch (e) { S.say("没成功：" + errText(e)); return null; }
  finally { busy = false; }
}

/* ------------------------------------------------------------ 游戏模式：走近岛民 / 小屋门口直接做事（v21） */
window.NEST_ACTIONS = window.NEST_ACTIONS || {};
Object.assign(window.NEST_ACTIONS, {
  visitor: (spot) => {
    const id = spot.split(":")[1], v = life && life.visitors.find((x) => x.id === id);
    if (!v) return null;
    const r = v.req, item = r.type === "dish" ? Object.keys(life.bag).find((x) => x.startsWith("d:" + r.recipe)) : r.type === "fish" ? "f:" + r.fish : r.good;
    const have = item && (life.bag[item] || 0) >= (r.n || 1);
    const want = r.type === "dish" ? (L.RECIPES[r.recipe] || {}).emoji : r.type === "fish" ? (FISH[r.fish] || {}).emoji : itemInfo(r.good).emoji;
    return have ? [{ label: `🎁 给它 ${want}${r.n > 1 ? "×" + r.n : ""}`, use: () => handle("give", { v: id }) }]
      : [{ label: `${want} 它想要这个（还没有）`, use: () => { visitFocus = id; S.openGroupPanel ? S.openGroupPanel("visit") : S.openPanel("visit"); renderVisit(); } }];
  },
  door: () => {
    const A = [{ label: "🚪 进屋", use: () => enterHome() }];
    const ready = life && (life.machines || []).filter((m) => m.done && Date.now() >= m.done && (m.item || (L.MACHINES[m.kind] || {}).auto)).length;
    if (ready) A.push({ label: `🛠 收工坊 ×${ready}`, use: () => act("mcollect", {}, (j) => { S.sfx("chime"); S.say(`收了 ${Object.entries(j.got).map(([k, n]) => chip(k, n)).join("、")} 🎒`); }) });
    if (life && life.mailReady) A.push({ label: "📮 收信", use: () => handle("mail", {}) });
    const egg = life && life.eggs.find((e) => e.inc && e.feeds.length < L.EGG_FEEDS);
    if (egg) A.push({ label: "🥚 喂蛋", use: () => handle("feed", { egg: egg.id }) });
    return A;
  },
  boat: () => [{ label: "⛵ 出海 · 登岛", use: () => { S.openGroupPanel ? S.openGroupPanel("voyage") : S.openPanel("voyage"); renderVoyage(); } }],
});

/* ------------------------------------------------------------ 远方小岛（v20） */
async function travel(isle) {
  if (isle !== "home") {
    if (window.NEST_VIEW && !window.NEST_VIEW.immersive()) window.NEST_VIEW.set(true); // 登岛只在游戏模式里
    if (S.panel()) S.openPanel(S.panel());
    if (!(await R().goIsle(isle))) { S.say("船没开出去…再试一次"); return; }
    push3d();
  } else await R().goHome();
  S.rtAct && S.rtAct("isle", isle);
  api("travel", { isle }).then(() => refresh()).catch((e) => S.say("没成功：" + errText(e)));
  const TODO = { sakura: "求签、喂锦鲤、茶道、赏花野餐", snow: "滑雪橇、烤棉花糖、冰洞钓鱼，晚上还能看极光", volcano: "挖化石、熔岩烧烤、泡温泉" };
  if (isle !== "home") S.say(`到${L.ISLES[isle].name}啦 ${L.ISLES[isle].emoji} 走走看：${TODO[isle] || "钓鱼、捡东西、" + L.ISLES[isle].duo.label.slice(2)}`);
}
// ---------------- 樱花岛 2.0（v21）：求签、绘马、茶屋（茶道 / 两人茶会）、锦鲤、野餐、小卖部、岛民
const fx3 = (k, a) => R().isleFx && R().isleFx(k, a);
const wantName = (w) => { if (w.includes("*")) { const [k, n] = w.split("*"); return `${itemInfo(k).emoji} ${itemInfo(k).name} ×${n}`; } return `${itemInfo(w).emoji} ${itemInfo(w).name}`; };
const bagMatches = (w) => Object.keys(life.bag).filter((k) => life.bag[k] > 0 && (w.startsWith("d:") ? k === w || k.startsWith(w + ":") : w.includes("*") ? k === w.split("*")[0] && life.bag[k] >= Number(w.split("*")[1]) : k === w));
async function sakuraAct(d) {
  const sk = life && life.sakura;
  if (!sk) return;
  if (d.act === "omikuji") {
    if (sk.omikuji) { const r = L.OMIKUJI.find((x) => x.id === sk.omikuji.rank); return omikujiCard(r, sk.omikuji.line, 0, !sk.omikuji.tied && r.tie); }
    fx3("omikuji");
    return act("omikuji", {}, async (j) => { await new Promise((r) => setTimeout(r, 900)); omikujiCard(L.OMIKUJI.find((x) => x.id === j.rank), j.line, j.stars, j.tie); });
  }
  if (d.act === "ema") return emaModal();
  if (d.act === "tea") return modal(`<h3>🍵 茶屋</h3><p class="muted">狸猫茶师在里面烧水。要做点什么？</p>
    <p><button class="bigbtn" data-l="teac">🍵 茶道：做一碗樱花薄茶</button><br><small class="muted">用掉 抹茶 ×1 + 樱花瓣 ×1（背包里：🍵×${life.bag.matcha || 0} · 🌸×${life.bag.sakura || 0}）</small></p>
    <p><button class="bigbtn alt" data-l="duo2">🫖 两人茶会</button><br><small class="muted">${life.duo && life.duo.sakura && life.duo.sakura.done ? "今天的茶会已经办过啦" : "你们俩今天各来喝一杯，都来过就有奖励"}</small></p>`);
  if (d.act === "koi") {
    return act("koi", {}, (j) => {
      fx3("koi", { gold: !!j.gold });
      if (j.gold) card("🎏", "金色锦鲤来啦！", `<p>它蹭了蹭你的手</p><p class="gain">+${j.stars} ⭐</p>${j.egg ? `<p class="first">还留下了一颗海浪花纹的蛋 🥚</p>` : ""}`);
      else S.say(`🎏 喂了锦鲤（连续 ${j.streak} 天）${j.goldTomorrow ? " · 明天金锦鲤会来！" : ` · 再坚持 ${L.KOI_GOLD_DAYS - (j.streak % L.KOI_GOLD_DAYS)} 天会有金锦鲤`} +${j.stars} ⭐`);
    });
  }
  if (d.act === "picnic") {
    if (sk.picnic[S.me()]) return S.say("今天已经野餐过啦，明天再带点好吃的来 🧺");
    const dishes = Object.keys(life.bag).filter((k) => k.startsWith("d:") && life.bag[k] > 0);
    if (!dishes.length) return S.say("背包里没有做好的菜，先去做一道再来野餐吧 🍳");
    return modal(`<h3>🧺 赏花野餐</h3><p class="muted">选一道菜带去樱花树下（越好吃星星越多${sk.picnic[S.me() === "me" ? "her" : "me"] ? "，对方今天也野餐过了，再 +3 ⭐" : "；两个人同一天都来野餐再 +3 ⭐"}）</p>
      <div class="shop">${dishes.map((k) => `<button class="item" data-l="picnic2" data-v="${k}">${itemIcon(k, itemInfo(k).emoji)}<b>${esc(itemInfo(k).name)}</b><small>×${life.bag[k]}</small></button>`).join("")}</div>`);
  }
}
// ---------------- 雪岛 2.0（v25）：滑雪橇、篝火烤棉花糖、热可可屋、看极光
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function snowAct(d) {
  const sn = life && life.snow;
  if (!sn) return;
  if (d.act === "sled") {
    const R0 = sn.sled.rec || {}, me = S.me(), o = me === "me" ? "her" : "me";
    const next = L.SLED.tiers.find(([min]) => sn.sled.best < min);
    return modal(`<h3>🛷 雪橇道</h3><p class="muted">驯鹿向导：「抓稳哦！左右换道，吃雪花、捡礼物，躲开松树。」</p>
      <p>今天你的最好成绩：<b>${sn.sled.best}</b> 分${sn.sled.otherBest ? ` · ${S.whoName(o)}今天 ${sn.sled.otherBest} 分` : ""}</p>
      <p class="small muted">纪录：${S.whoName(me)} ${R0[me] || 0} · ${S.whoName(o)} ${R0[o] || 0}（破纪录 +${L.SLED.record} ⭐）</p>
      <p class="small">${L.SLED.tiers.map(([min, st]) => `${sn.sled.best >= min ? "✅" : "⬜"} ${min} 分 +${st} ⭐`).join(" · ")}</p>
      <p><button class="bigbtn" data-l="sled2">开始滑 🛷</button></p>${next ? "" : `<p class="muted small">今天的星星都拿满啦，滑着玩、冲纪录吧</p>`}`);
  }
  if (d.act === "roast") {
    if (sn.roastLeft <= 0) return S.say("🔥 今天已经烤了 2 串啦，明天再来");
    const g = window.NEST_ROAST ? await window.NEST_ROAST.play({ kind: "mallow", label: `今天还能烤 ${sn.roastLeft} 串` }) : { q: 0.8 };
    fx3("roast");
    return act("roast", { q: g.q }, (j) => card("🍢", "烤棉花糖", `<p>${j.q >= 0.9 ? "外面焦脆、里面软软的，完美！" : j.q >= 0.75 ? "金黄金黄的，好香" : g.d > 1 ? "烤焦了一点点…不过也很甜" : "还有点生，软软的"}</p>${j.first ? `<p class="first">新菜谱！收进菜谱本 📖</p>` : ""}${j.stars ? `<p class="gain">+${j.stars} ⭐</p>` : ""}<p class="muted">放进背包了 · 今天还能烤 ${j.left} 串</p>`));
  }
  if (d.act === "cabin") {
    const x = natOf("polarbear"), N = L.NATIVES.polarbear, ok = x && !x.done ? bagMatches(x.want) : [];
    return modal(`<h3>☕ 热可可屋</h3><p class="muted">北极熊大叔的炉子烧得正旺，屋里暖烘烘的。</p>
      <p><button class="bigbtn" data-l="cabincook">🍳 借炉子做饭</button><br><small class="muted">热可可（可可豆 + 牛奶）、雪莓冰淇淋（雪莓 + 牛奶）都能在这里做</small></p>
      ${x ? (x.done ? `<p class="muted small">今天的委托已经帮大叔完成啦 ${N.emoji}</p>` : `<p class="small">${N.emoji} 大叔今天想要：<b>${wantName(x.want)}</b>${ok.length ? ok.map((k) => ` <button class="mini" data-l="native2" data-v="${k}" data-n="polarbear">给它 ${itemInfo(k).emoji}</button>`).join("") : `<span class="muted">（背包里还没有）</span>`}</p>`) : ""}`);
  }
  if (d.act === "aurora") {
    if (!d.night) return S.say("🌌 极光要等天黑才看得到～晚上再来这张长椅");
    R().skyLook && R().skyLook(8);
    fx3("aurora");
    if (sn.aurora[S.me()]) { S.say("🌌 今天已经看过啦，再多看一会儿～"); return; }
    await wait(4500);
    return act("aurora", {}, (j) => card("🌌", "极光", `<p>天上的光一圈一圈地流动…</p><p class="gain">+${j.stars} ⭐</p>${j.both ? `<p class="first">你们俩今天都看过极光了，多给 ${L.AURORA.both} ⭐</p>` : `<p class="muted small">${S.whoName(S.me() === "me" ? "her" : "me")}今天也来看的话，再 +${L.AURORA.both} ⭐</p>`}`));
  }
}
// ---------------- 火山岛 2.0（v25）：化石挖掘 + 展台、熔岩烧烤、火山口
const fossilRow = (have) => `<div class="fossil-row">${Object.entries(L.FOSSIL_PARTS).map(([k, n]) => `<span class="${have.includes(k) ? "have" : ""}">${have.includes(k) ? "🦴 " : ""}${n}</span>`).join("")}</div>`;
const spName = (id) => { const f = L.FOSSILS.find((x) => x.id === id); return f ? f.name : id; };
let craterAt = 0;
async function volcAct(d) {
  const vo = life && life.volcano;
  if (!vo) return;
  if (d.act === "dig") {
    if (vo.dug) return S.say(`🦴 今天已经挖过啦，明天再来${vo.dugOther ? "" : `（${S.whoName(S.me() === "me" ? "her" : "me")}今天还没挖）`}`);
    const g = window.NEST_DIG ? await window.NEST_DIG.play() : { found: 1 };
    fx3("dig");
    return act("dig", { found: g.found }, (j) => {
      if (j.complete) {
        fx3("erupt");
        card("🦖", `拼好了一具${spName(j.complete)}骨架！`, `<p>你们俩一起挖出来的 6 块骨头都齐了</p><p class="gain">+${j.stars} ⭐</p>${j.egg ? `<p class="first">还在骨头旁边发现了一颗火焰蛋 🥚</p>` : ""}<p class="muted small">明天展台换成：${spName(j.next)}</p>`);
      } else card("🦴", j.got.length ? `挖到了 ${j.got.map((k) => L.FOSSIL_PARTS[k]).join("、")}` : "今天没挖到", `<p class="muted">${spName(j.species)}骨架：${j.have.length} / 6</p>${fossilRow(j.have)}${j.stars ? `<p class="gain">+${j.stars} ⭐</p>` : ""}<p class="muted small">每人每天挖一次，两个人一起拼</p>`);
    });
  }
  if (d.act === "museum") {
    const F = vo.fossil, sp = L.FOSSILS.find((x) => x.id === F.species) || L.FOSSILS[0];
    return modal(`<h3>🦖 化石展台</h3><p class="muted">三角龙博士：「${F.complete ? "太壮观了！明天我们开始拼下一种。" : "每块骨头都要小心摆好…"}」</p>
      <p>现在在拼：<b>${sp.emoji} ${sp.name}</b>（${F.have.length} / 6）</p>${fossilRow(F.have)}
      <p class="small muted">已经拼好：${F.finished ? F.done.map((id) => spName(id)).join("、") : "还没有"}</p>
      <p class="small muted">拼齐一具 +${L.DIG.doneStars} ⭐ 和一颗火焰蛋 · 今天${vo.dug ? "你已经挖过了" : "你还没挖"}</p>`);
  }
  if (d.act === "grill") {
    const fish = Object.keys(life.bag).filter((k) => k.startsWith("f:") && life.bag[k] > 0 && FISH[k.slice(2)] && FISH[k.slice(2)].food);
    if (!fish.length) return S.say("🍖 背包里没有能烤的鱼，先去码头钓一条吧");
    return modal(`<h3>🍖 熔岩烧烤</h3><p class="muted">在滚烫的熔岩石上烤，只要一条鱼（烤得好 +${L.GRILL.star} ⭐）</p>
      <div class="shop">${fish.map((k) => `<button class="item" data-l="grill2" data-v="${k}">${itemIcon(k, itemInfo(k).emoji)}<b>${esc(itemInfo(k).name)}</b><small>×${life.bag[k]}</small></button>`).join("")}</div>`);
  }
  if (d.act === "crater") {
    if (Date.now() - craterAt < 6000) return;
    craterAt = Date.now(); fx3("erupt"); S.sfx && S.sfx("pop");
    return S.say("🌋 轰隆——火山打了个喷嚏");
  }
}
function omikujiCard(r, line, stars, tie) {
  card("⛩️", `${r.name}`, `<p class="omi-line">「${esc(line)}」</p>${r.buff ? `<p class="first">今天钓鱼更容易遇到稀有的鱼 🎣</p>` : ""}${stars ? `<p class="gain">+${stars} ⭐</p>` : ""}
    ${tie ? `<p><button class="mini" data-l="omitie">🪢 系在架子上化解（+${tie} ⭐）</button></p>` : ""}`);
}
async function emaModal() {
  const sk = life.sakura, list = sk.ema.slice().reverse();
  const texts = await Promise.all(list.map((e) => S.open(e.box).catch(() => "……")));
  modal(`<h3>📝 绘马架</h3><p class="muted">写一句心愿挂上去（每人每天一块，只有你们俩看得到）</p>
    ${sk.emaToday ? `<p class="muted">今天已经写过一块啦</p>` : `<textarea id="ema-text" maxlength="40" rows="2" placeholder="比如：希望我们一起去看真的樱花"></textarea><p><button class="bigbtn" data-l="ema2">挂上去 🪵</button></p>`}
    <div class="ema-list">${list.length ? list.map((e, i) => `<div class="ema ${e.who}"><small>${S.whoName(e.who)} · ${new Date(e.ts).toLocaleDateString("zh-CN", { month: "numeric", day: "numeric" })}</small><b>${esc(texts[i])}</b></div>`).join("") : `<p class="muted">还没有绘马</p>`}</div>`);
}
const SHOP_ITEMS = Object.assign({}, ...Object.values(L.ISLE_SHOPS).map((x) => x.items));
function shopModal(isle = "sakura") {
  const w = S.wallet() || {}, owned = new Set(w.owned || []), SH = L.ISLE_SHOPS[isle] || L.ISLE_SHOPS.sakura, K = L.NATIVES[SH.keeper];
  // 看店岛民今天的委托也放在这里（它站在柜台旁边，点不到也能在这里给）
  const mx = natOf(SH.keeper);
  const mk = mx && !mx.done ? bagMatches(mx.want) : [];
  const req = mx ? (mx.done ? `<p class="muted small">今天的委托已经完成啦 ${K.emoji}</p>` : `<p class="small">${K.emoji} 今天想要：<b>${wantName(mx.want)}</b>${mk.length ? mk.map((k) => ` <button class="mini" data-l="native2" data-v="${k}" data-n="${SH.keeper}">给它 ${itemInfo(k).emoji}</button>`).join("") : `<span class="muted">（背包里还没有）</span>`}</p>`) : "";
  modal(`<h3>${SH.title}</h3><p class="muted">${K.name}：「${SH.hi} 买了会摆到主岛上，可以在『商店 → 布置小岛』里挪位置。」</p>${req}
    <div class="shop">${Object.entries(SH.items).map(([k, it]) => owned.has(k) ? `<div class="item owned"><span class="emo">${it.emoji}</span><b>${it.name}</b><small>已经有了</small></div>`
      : `<button class="item ${(w.balance || 0) >= it.price ? "" : "poor"}" data-l="jpbuy" data-v="${k}" data-isle="${isle}"><span class="emo">${it.emoji}</span><b>${it.name}</b><small>⭐ ${it.price}</small></button>`).join("")}</div>`);
}
const natOf = (id) => life && life.sakura && life.sakura.natives.find((n) => n.id === id);
function nativeModal(id) {
  const N = L.NATIVES[id], x = natOf(id);
  if (!N || !x) return;
  if (x.done) return modal(`<h3>${N.emoji} ${N.name}</h3><p>「${esc(N.thanks)}」</p><p class="muted">今天的委托${x.done === S.me() ? "你" : "对方"}已经帮它完成啦</p>`);
  const ok = bagMatches(x.want);
  modal(`<h3>${N.emoji} ${N.name}</h3><p>「${esc(N.hi[new Date().getDate() % N.hi.length])}」</p><p>今天想要：<b>${wantName(x.want)}</b></p>
    ${ok.length ? `<div class="shop">${ok.map((k) => `<button class="item" data-l="native2" data-v="${k}" data-n="${id}">${itemIcon(k, itemInfo(k).emoji)}<b>${esc(itemInfo(k).name)}</b><small>给它</small></button>`).join("")}</div>`
      : `<p class="muted">背包里还没有。${x.want.startsWith("f:") ? "在码头钓钓看" : x.want.startsWith("d:") ? "去小屋做一道" : "去采集点、菜地或者出海找找"}</p>`}
    <p class="muted small">帮了它：+${L.NATIVE_REWARD.stars} ⭐ 和一份回礼，偶尔还有一颗${N.egg === "snow" ? "雪花" : N.egg === "flame" ? "火焰" : "花花"}蛋</p>`);
}
async function onIsle(ev) {
  const d = ev.detail || {};
  if (d.act === "shop") return shopModal(d.isle);
  if (d.act === "native") return nativeModal(d.id);
  if (d.act === "resident") {
    const V = L.VISITORS[d.id], I = L.ISLES[d.isle];
    return act("resident_hi", { resident: d.id }, (j) => S.say(`${V ? V.name : "岛民"}也来${I ? I.name : "这座岛"}玩啦～ 送了你 ${chip(j.gift)} +${j.stars} ⭐`));
  }
  if (["omikuji", "ema", "tea", "koi", "picnic"].includes(d.act)) return sakuraAct(d);
  if (["sled", "roast", "cabin", "aurora"].includes(d.act)) return snowAct(d);
  if (["dig", "museum", "grill", "crater"].includes(d.act)) return volcAct(d);
  if (d.act === "go") return travel(d.isle);
  if (d.act === "home") return travel("home");
  if (d.act === "fish") return S.goFish(L.ISLES[d.isle].fish);
  if (d.act === "gather") return act("gather", { node: d.node }, (j) => { S.sfx("pop"); S.say(`捡到 ${chip(j.item, j.n)} 放进背包了 🎒`); });
  if (d.act === "duo") { const D = L.ISLES[d.isle].duo; return act("duo", {}, (j) => {
    S.sfx("chime"); fx3("duo");
    if (j.both) { card(D.emoji, D.title, `<p>你们俩今天都来过了</p><p class="gain">+${j.stars} ⭐</p><p>还送了：${Object.entries(j.gift).map(([k, n]) => chip(k, n)).join(" · ")}</p>`); S.burst && S.burst(); }
    else S.say(`${D.emoji} ${D.half}，等${S.me() === "her" ? "他" : S.HER()}也来一次，就有奖励`);
  }); }
}

/* ------------------------------------------------------------ 名字 / 图标 */
export function itemInfo(k) {
  if (k.startsWith("p:")) { const p = L.productInfo(k, FISH); return { name: p.name, emoji: p.emoji, kind: "prod" }; }
  if (k.startsWith("f:")) { const f = FISH[k.slice(2)]; return f ? { name: f.name, emoji: f.emoji, kind: "fish", fish: k.slice(2) } : { name: k, emoji: "🐟", kind: "fish" }; }
  if (k.startsWith("d:")) {
    const [, id, pond] = k.split(":");
    const r = id === "dark" ? L.DARK_DISH : L.RECIPES[id];
    return { name: (r ? r.name : id) + (pond ? "·水潭" : ""), emoji: r ? r.emoji : "🍽", kind: "dish", q: r ? r.q : 0, tag: r && r.tag };
  }
  const g = L.GOODS[k];
  return g ? { name: g[0], emoji: g[1], kind: "good", cat: g[2] } : { name: k, emoji: "❔", kind: "good" };
}
// 菜谱格子的名字："tomato" → 小番茄，"#fish" → 任意一条鱼
const slotName = (x) => (x[0] === "#" ? `任意${L.GOOD_TAGS[x.slice(1)] || "东西"}` : itemInfo(x).name);
const slotEmoji = (x) => (x[0] === "#" ? ({ "#fish": "🐟", "#shell": "🦐", "#veg": "🥬", "#fruit": "🍓", "#flower": "🌼" }[x] || "❔") : itemInfo(x).emoji);
const bagLeft = () => { const b = {}; for (const [k, n] of Object.entries(life.bag)) if (!k.startsWith("d:") && n > 0) b[k] = n; return b; };
const chip = (k, n) => { const i = itemInfo(k); return `${i.emoji} ${esc(i.name)}${n > 1 ? " ×" + n : ""}`; };
const hours = (ms) => { const m = Math.max(0, Math.round(ms / 60000)); return m >= 60 ? `${Math.floor(m / 60)} 小时 ${m % 60} 分` : `${m} 分钟`; };
const petLook = (p) => { const looks = R().petLooks && R().petLooks(); const v = looks && looks[p.species] && looks[p.species].variants[p.variant]; return v ? v.name : ["一号色", "二号色", "三号色", "闪光"][p.variant]; };
// 只给图集里没有的鱼用（见 fishicons.js）。一次只拍一批：两批同时拍会抢同一个 renderer，以前会整批失败退回 ❔
let thumbQ = Promise.resolve();
const fishThumb = (ids, silhouette) => (thumbQ = thumbQ.then(async () => {
  const cache = silhouette ? sils : thumbs;
  const need = ids.filter((id) => !cache.has(id));
  if (need.length && R().fishThumbs) { try { const m = await R().fishThumbs(need, { silhouette }); for (const [k, v] of m) cache.set(k, v); } catch {} }
  return cache;
}));

/* ------------------------------------------------------------ 日记 / 对方的动作 */
function line(e, w) {
  const V = L.VISITORS, P = L.PETS;
  if (e.item === "king:box") return `${w}在码头捞起一只漂流瓶，里面有一只旧信匣 💌`;
  if (e.item === "king:niannian") return `${w}钓到了溪流之王「年年」，拿到第一片信 🌸`;
  const KING = { "king:hulu": "叫醒了冰底下的「呼噜」，拿回红手套和第二片信 🧤", "king:laogui": "陪「老归」走完了一圈，拿到第三片信 🌕", "king:huoshao": "和「火烧云」三跳三让，拿到第四片信 🔥", "king:shierzhang": "带「十二丈」舞了一段龙，拿到第五片信 🏮", "king:echo": "在同心线上留下了一段回声，等你来拉另一头 🪢", "king:shuangli": "牵起同心线，两半信合上了，灯塔也亮了 💌" }[e.item]; if (KING) return w + KING;
  if (e.kind === "cook") { if (e.item === "dark") return `${w}做出了一锅黑暗料理 🌑`; const r = L.RECIPES[e.item]; return r ? `${w}做了一道${r.name} ${r.emoji}` : ""; }
  if (e.kind === "hatch") { const p = P[e.item]; return p ? `${w}孵出了一只${p.name} ${p.emoji}${e.n === 3 ? "（闪光的！✨）" : ""}` : ""; }
  if (e.kind === "visit") { const v = V[e.item]; return v ? `${w}满足了${v.name}的心愿${e.n ? "，它决定搬到岛上住啦 🏡" : " 💝"}` : ""; }
  if (e.kind === "sail") { const d = L.VOYAGE[e.item]; return d ? `${w}派小船去${d.name}啦 ⛵` : ""; }
  if (e.kind === "voyage") { const d = L.VOYAGE[e.item]; return d ? `小船从${d.name}回来了，带回 ${e.n} 样东西 ⛵` : ""; }
  if (e.kind === "evt") {
    return { typhoon: e.n ? `台风被挡住了！${w}加固了最后一处 🌀` : `${w}加固了一处 🔨`, parrot: `${w}把偷东西的鹦鹉赶跑了 🦜`, meteor: `${w}捡完了流星碎片 🌠`, lowtide: `${w}在退潮的沙滩捡了一兜贝壳 🐚`, whale: `${w}摸了摸路过的鲸鱼 🐋` }[e.item] || "";
  }
  if (e.kind === "claim") return `图鉴集到 ${e.item} 种，领到了奖励 🎁`;
  if (e.kind === "life") { // v29
    const [k, x, y] = String(e.item || "").split(":");
    if (k === "repair" && L.SITES[x]) return `${w}把${L.SITES[x].name}修好了 ${L.SITES[x].emoji}🔨`;
    if (k === "wish" && L.SITES[x]) return `${w}交齐了${L.SITES[x].name}的「${L.SITES[x].boards[Number(y)].name}」📜`;
    if (k === "cafe") { const st = L.CAFE.stages[Number(x) - 1]; return st ? `海边咖啡馆第 ${x} 期「${st.name}」完工 ☕` : ""; }
    if (k === "mbuy" && L.MACHINES[x]) return `${w}买了一台${L.MACHINES[x].name} ${L.MACHINES[x].emoji}`;
    if (k === "fest") { const f = L.FESTIVALS.find((z) => z.id === x); return f ? `${w}领了${f.name}礼物 ${f.emoji}` : ""; }
    return "";
  }
  if (e.kind === "photo") return `${w}拍了一张照片 📷`;
  return "";
}
function remote(e) {
  if (!LIFE_KINDS.has(e.kind)) return;
  softRefresh();
  if (e.who === S.me() || Date.now() - e.ts > 120000) return;
  const w = S.whoName(e.who);
  if (e.kind === "hatch") { S.say(`🐣 ${line(e, w)}`); S.burst(); }
  else if (e.kind === "photo") { S.say(`📷 ${w}拍了一张照片，去小屋的照片墙看看`); albumDirty = true; }
  else if (["cook", "visit", "sail", "voyage", "evt", "claim"].includes(e.kind)) { const t = line(e, w); if (t) S.say(t); }
}

/* ------------------------------------------------------------ 点击 */
async function onClick(ev) {
  const b = ev.target.closest("[data-l]");
  if (b) { ev.preventDefault(); ev.stopPropagation(); await handle(b.dataset.l, b.dataset, b); return; }
  const t = ev.target.closest("[data-lpanel]");
  if (t) {
    if (t.dataset.lpanel === "home") { ev.preventDefault(); ev.stopPropagation(); if (S.panel() === "home" && inside) leaveHome(); else enterHome(); return; }
    setTimeout(renderAll, 0);
  }
}
async function handle(k, d, el) {
  const me = S.me();
  switch (k) {
    case "shipopen": shipModal(); break;
    case "closem": closeModal(); break;
    case "ship": await act("ship", { item: d.v, n: Number(d.n) || 1, q: d.q != null ? Number(d.q) : undefined }, (j) => { S.sfx("pop"); S.say(`放进出货箱：${itemInfo(j.item).emoji}×${j.n}，${pickTime(j.ship)}收货 🪙${fmt(j.each * j.n)}`); }); shipModal(); break;
    case "sell": await act("sell", { item: d.v, n: Number(d.n) || 1, q: d.q != null ? Number(d.q) : undefined }, (j) => { S.sfx("chime"); S.say(`卖掉了 ${itemInfo(j.item).emoji}×${j.n}，到手 🪙${fmt(j.gain)}`); }); shipModal(); break;
    case "unship": await act("unship", { item: d.v }, (j) => { S.say(`拿回来了 ${itemInfo(j.item).emoji}×${j.n}`); }); shipModal(); break;
    case "coinbuy": { const it = L.COIN_SHOP[d.v]; if (!it) break; if (life.coins < it.price) { S.say(`金币不够哦，还差 🪙${fmt(it.price - life.coins)}`); break; } if (!confirm(`花 🪙${fmt(it.price)} 买${it.name}？`)) break; await act("coinbuy", { what: d.v }, () => { S.sfx("chime"); card(it.emoji, it.name, `<p>${esc(it.desc)}</p>`); }); break; }
    case "sub": homeSub = d.v; renderHome(); if (R().homeFocus) R().homeFocus(d.v); break;
    case "pot": if (pot.length < 3 && countLeft(d.v) > 0) { pot.push(d.v); S.sfx("pop"); } renderHome(); break;
    case "unpot": pot.splice(Number(d.i), 1); renderHome(); break;
    case "fillgo": { const pick = L.fillRecipe(d.v, bagLeft(), FISH); if (pick) pot = pick; homeSub = "cook"; renderHome(); if (R().homeFocus) R().homeFocus("cook"); break; }
    case "fill": { const pick = L.fillRecipe(d.v, bagLeft(), FISH); if (pick) { pot = pick; S.sfx("pop"); } renderHome(); break; }
    case "cook": {
      if (pot.length < 2) { S.say("至少放两样食材进锅里"); break; }
      if (L.matchRecipe(pot, FISH) === "dark" && !confirm("这几样凑不成菜，会做成一锅黑暗料理（食材会用掉）。还要开火吗？")) break;
      R().lifeFx && R().lifeFx("cook");
      const items = pot.slice(), times = Number(d.times) || 1;
      await act("cook", { items, times }, async (j) => {
        pot = [];
        const i = itemInfo(j.dish);
        await new Promise((r) => setTimeout(r, 900));
        card(j.recipe === "dark" ? "🌑" : i.emoji, j.recipe === "dark" ? "黑暗料理……" : i.name,
          j.recipe === "dark" ? `<p class="muted">好像哪里不对……但宠物蛋不挑食（可能会孵出小黄鸭）</p>` : `${j.times > 1 || j.extra ? `<p><b>×${j.times + (j.extra || 0)} 份</b>${j.extra ? `（手艺好，多做了 ${j.extra} 份）` : ""}</p>` : ""}${j.q && (j.q[1] || j.q[2]) ? `<p>${j.q[1] ? "🥈 银星 ×" + j.q[1] + " " : ""}${j.q[2] ? "🥇 金星 ×" + j.q[2] : ""}</p>` : ""}${j.lvUp ? `<p class="first">🍳 料理升到 ${j.lvUp.lv} 级！${esc((L.SKILL_PERKS.cook[j.lvUp.lv]) || "")}</p>` : ""}${j.first ? `<p class="first">新菜谱！收进菜谱本 📖</p>` : ""}${j.special ? `<p class="first">⭐ 今日特餐！</p>` : ""}${j.stars ? `<p class="gain">+${j.stars} ⭐</p>` : ""}<p class="muted">放进背包了，可以喂蛋、送岛民、当出海的补给</p>`);
      });
      break;
    }
    case "feed": {
      // v21：菜、作物、鱼都能喂（菜放前面）
      const foods = Object.keys(life.bag).filter((x) => life.bag[x] > 0 && L.feedTag(x, FISH)).sort((a, b) => (b.startsWith("d:") - a.startsWith("d:")) || life.bag[b] - life.bag[a]);
      if (!foods.length) { S.say("背包里没有能喂的东西：去菜地收菜、钓鱼，或者做一道菜 🍳"); break; }
      modal(`<h3>喂这颗蛋吃什么？</h3><p class="muted small">菜、作物、鱼都能喂。孵出什么宠物看喂的口味：海鲜→小海豹、蔬菜→小兔、甜的→小刺猬、花→小鹿、冰的→北极狐、辣的→小火蜥、星星→星星团子、水潭的鱼→六角恐龙</p>
        <div class="shop">${foods.map((x) => `<button class="item" data-l="feed2" data-egg="${d.egg}" data-v="${x}">${itemIcon(x, itemInfo(x).emoji)}<b>${esc(itemInfo(x).name)}</b><small>${tagName(L.feedTag(x, FISH).tag)} ×${life.bag[x]}</small></button>`).join("")}</div>`);
      break;
    }
    case "feed2": closeModal(); await act("feed", { egg: Number(d.egg), dish: d.v }, (j) => { R().lifeFx && R().lifeFx("feed", { egg: Number(d.egg) }); S.say(j.ready ? "吃饱啦！可以孵化了 🐣" : `喂好了（${j.feeds}/${L.EGG_FEEDS}）${j.feeds >= L.EGG_FEEDS ? `，${hours(j.readyAt - Date.now())}后就能孵` : ""}`); }); break;
    case "hatch": {
      R().lifeFx && R().lifeFx("hatch", { egg: Number(d.egg) });
      await new Promise((r) => setTimeout(r, 1600));
      await act("hatch", { egg: Number(d.egg) }, (j) => {
        const p = L.PETS[j.pet.species];
        card(p.emoji, `${p.name}`, `<small style="color:${j.pet.variant === 3 ? "#e0a000" : "#9a857b"}">${j.pet.variant === 3 ? "✨ 闪光的！" : petLook(j.pet)}</small>
          <p class="muted">${j.both ? "你们俩都喂过它，它最喜欢你们了 💕" : "它会在岛上到处溜达"}</p><p class="gain">+3 ⭐</p>
          <button data-l="rename" data-pet="${j.pet.id}">给它起个名字</button>`);
        S.burst();
      });
      break;
    }
    case "rename": {
      const nm = prompt("给它起个名字（只有你们俩看得到）", "");
      if (!nm || !nm.trim()) break;
      const box = await S.seal(nm.trim().slice(0, 12));
      document.querySelectorAll(".catch-card").forEach((c) => c.remove());
      await act("name", { pet: Number(d.pet), box }, () => { names.delete(Number(d.pet)); S.say("名字起好啦 🏷"); });
      break;
    }
    case "mail": await act("mail", {}, (j) => card("📮", "岛民的信", j.got.map((g) => `<p>${L.VISITORS[g.from].name}：送来了 ${chip(g.good)}</p>`).join(""))); break;
    case "give": {
      const v = life.visitors.find((x) => x.id === d.v);
      if (!v) break;
      const item = v.req.type === "dish" ? Object.keys(life.bag).find((x) => x.startsWith("d:" + v.req.recipe)) : v.req.type === "fish" ? "f:" + v.req.fish : v.req.good;
      await act("give", { visitor: v.id, item }, (j) => {
        R().lifeFx && R().lifeFx("give", { visitor: v.id });
        card("💝", L.VISITORS[v.id].name, `<p>「${esc(j.thanks)}」</p><p class="gain">+${j.stars} ⭐</p><p class="muted">回礼：${chip(j.gift, j.giftN)}${j.egg ? " · 还有一颗蛋 🥚" : ""}</p>
          <p class="muted">好感 ${"💗".repeat(Math.min(j.affinity, L.MOVE_IN))}${"🤍".repeat(Math.max(0, L.MOVE_IN - j.affinity))}</p>${j.movedIn ? `<p class="first">${L.VISITORS[v.id].name}决定搬到岛上住啦 🏡 以后每天都会往信箱里塞小礼物</p>` : ""}`);
      });
      break;
    }
    case "dest": voyDest = d.v; renderVoyage(); break;
    case "travel": await travel(d.v); break;
    case "omitie": await act("omikuji_tie", {}, (j) => { fx3("omitie"); S.say(`🪢 系好了，坏运气飞走啦 +${j.stars} ⭐`); }); document.querySelectorAll(".catch-card").forEach((c) => c.remove()); break;
    case "ema2": { const t = ($("#ema-text") || {}).value || ""; if (!t.trim()) { S.say("先写点什么再挂上去～"); break; } const box = await S.seal(t.trim().slice(0, 40)); await act("ema", { box }, () => { fx3("ema"); S.say("📝 绘马挂好了"); }); emaModal(); break; }
    case "teac": {
      if ((life.bag.matcha || 0) < 1 || (life.bag.sakura || 0) < 1) { S.say("茶道要用 抹茶 ×1 + 樱花瓣 ×1，先去采一点"); break; }
      closeModal();
      const g = window.NEST_WHISK ? await window.NEST_WHISK.play() : { q: 0.6 };
      await act("teaceremony", { q: g.q }, (j) => card("🍵", "樱花薄茶", `<p>${j.q >= 0.85 ? "泡沫细得像云一样" : j.q >= 0.6 ? "香气很好" : "有点稀，不过也很好喝"}</p>${j.first ? `<p class="first">新菜谱！收进菜谱本 📖</p>` : ""}${j.stars ? `<p class="gain">+${j.stars} ⭐</p>` : ""}<p class="muted">放进背包了</p>`));
      break;
    }
    case "duo2": closeModal(); await onIsle({ detail: { act: "duo", isle: "sakura" } }); break;
    case "picnic2": closeModal(); await act("picnic", { dish: d.v }, (j) => { fx3("picnic"); card("🧺", "樱花树下的野餐", `<p>花瓣落在${esc(itemInfo("d:" + j.dish).name)}上了</p><p class="gain">+${j.stars} ⭐</p>${j.both ? `<p class="first">你们俩今天都来野餐了，多给 ${L.PICNIC.both} ⭐</p>` : ""}`); }); break;
    case "jpbuy": { if (SHOP_ITEMS[d.v] && S.buyItem && (await S.buyItem(d.v))) { fx3("shop"); shopModal(d.isle || "sakura"); } break; }
    case "sled2": {
      closeModal();
      const g = window.NEST_SLED ? await window.NEST_SLED.play() : { score: 100 };
      fx3("sled");
      const me = S.me(), o = me === "me" ? "her" : "me";
      await act("sled", { score: g.score }, (j) => card("🛷", `${j.score} 分`, `<p class="muted">今天最好 ${j.best} 分</p>${j.record ? `<p class="first">破了你的纪录！🏆</p>` : ""}${j.stars ? `<p class="gain">+${j.stars} ⭐</p>` : ""}<p class="muted small">纪录：${S.whoName(me)} ${j.rec[me] || 0} · ${S.whoName(o)} ${j.rec[o] || 0}</p>`));
      break;
    }
    case "cabincook": closeModal(); if (S.panel() !== "home") S.openPanel("home"); homeSub = "cook"; renderHome(); break;
    case "grill2": {
      closeModal();
      const g = window.NEST_ROAST ? await window.NEST_ROAST.play({ kind: "grill", label: itemInfo(d.v).name }) : { q: 0.8 };
      fx3("grill");
      await act("grill", { fish: d.v, q: g.q }, (j) => card("🐟", "熔岩烤鱼", `<p>${j.q >= 0.9 ? "外焦里嫩，滋滋冒油！" : j.q >= 0.7 ? "烤得刚刚好，好香" : g.d > 1 ? "有点焦了…但很香" : "还有点生，再烤烤就好了"}</p>${j.first ? `<p class="first">新菜谱！收进菜谱本 📖</p>` : ""}${j.stars ? `<p class="gain">+${j.stars} ⭐</p>` : ""}<p class="muted">放进背包了</p>`));
      break;
    }
    case "native2": { const N = L.NATIVES[d.n]; closeModal(); await act("native_give", { native: d.n, item: d.v }, (j) => { fx3("native", { id: d.n }); card(N.emoji, N.name, `<p>「${esc(N.thanks)}」</p><p>回礼：${chip(j.gift, j.n)}</p><p class="gain">+${j.stars} ⭐</p>${j.egg ? `<p class="first">还有一颗花花蛋 🥚</p>` : ""}`); }); break; }
    case "vdish": { const i = voyPick.indexOf(d.v); if (i >= 0) voyPick.splice(i, 1); else if (voyPick.length < 3 && countFree(d.v) > 0) voyPick.push(d.v); renderVoyage(); break; }
    case "sail": if (!voyPick.length) { S.say("至少带一道菜当补给"); break; } await act("sail", { dest: voyDest, dishes: voyPick }, () => { voyPick = []; R().lifeFx && R().lifeFx("sail"); S.say("小船出发啦 ⛵ 一路顺风"); }); break;
    case "unload": await act("unload", {}, (j) => {
      R().lifeFx && R().lifeFx("unload");
      const D = L.VOYAGE[j.dest];
      card("⛵", `从${D.name}回来啦`, `<p>${Object.entries(j.loot).map(([k, n]) => chip(k, n)).join(" · ")}</p>${j.fish ? `<p class="first">还钓到了一条${FISH[j.fish].name} ${FISH[j.fish].emoji}（${j.cm} cm）</p>` : ""}${j.egg ? `<p class="first">捡到一颗蛋 🥚</p>` : ""}
        <p class="gain">+${j.stars} ⭐</p><p class="muted">航程 ${j.miles} 海里</p>${j.found.map((f) => `<p class="first">发现了新的小岛：${L.VOYAGE[f].name} ${L.VOYAGE[f].emoji}！</p>`).join("")}`);
    }); break;
    case "claim": await act("claim", { n: Number(d.n) }, (j) => { const m = L.BOOK_MILESTONES.find((x) => x.n === j.claimed); card("🎁", `图鉴 ${j.claimed} 种`, `<p>领到了：${esc(m.text)}</p>`); S.burst(); }); break;
    case "btab": bookTab = d.v; renderBook($("#book"), S.wallet()); break;
    case "fish": fishDetail(d.v); break;
    case "close": closeModal(); break;
    case "album": openAlbum(); break;
    case "photo": viewPhoto(Number(d.id)); break;
    case "delphoto": if (confirm("删掉这张照片？删了就找不回来了")) { await delPhoto(Number(d.id)); } break;
    case "yearbook": yearbook(); break;
    case "cam": closeModal(); leaveHome().then(startPhoto); break;
    case "frame": photoFrame = d.v; renderPhotoBar(); break;
    case "pose": R().play && R().play(d.v, me); break;
    case "shoot": shoot(); break;
    case "pclose": stopPhoto(); break;
    case "psave": savePhoto(); break;
    case "pdown": downloadPhoto(); break;
    case "pretake": $("#l-modal").hidden = true; break;
    case "evtgo": evtHint(); break;
  }
}
const tagName = (t) => ({ sea: "海鲜味", land: "田园味", sweet: "甜的", flower: "花香", cold: "冰的", hot: "辣的", star: "星星味", dark: "黑暗系" }[t] || "");
const countLeft = (k) => (life.bag[k] || 0) - pot.filter((x) => x === k).length;
const countFree = (k) => (life.bag[k] || 0) - voyPick.filter((x) => x === k).length;
let voyDest = "near";

/* ------------------------------------------------------------ 3D 里点到的东西 */
async function onTap(ev) {
  const d = ev.detail || {};
  if (d.what === "house") { enterHome(); return; }
  if (d.what === "hotspot") {
    const map = { stove: "cook", incubator: "eggs", photowall: "album", aquarium: "book", shelf: "bag", mailbox: "mail", recipes: "recipes" };
    if (d.id === "door") { leaveHome(); return; }
    if (d.id === "player") { if (window.NEST_RECORD) window.NEST_RECORD.open(); return; }
    if (map[d.id] === "book") { S.openPanel("book"); return; }
    if (map[d.id] === "album") { homeSub = "album"; renderHome(); openAlbum(); return; }
    if (map[d.id]) { homeSub = map[d.id]; if (S.panel() !== "home") S.openPanel("home"); renderHome(); scrollPanel(); }
    return;
  }
  if (d.what === "visitor") { visitFocus = d.id; if (S.panel() !== "visit") S.openPanel("visit"); renderVisit(); scrollPanel(); return; }
  if (d.what === "boat") { if (S.panel() !== "voyage") S.openPanel("voyage"); renderVoyage(); scrollPanel(); return; }
  if (d.what === "lifepet") {
    const p = life && life.pets.find((x) => x.id === d.id);
    if (p) { const nm = await petName(p); S.say(`${L.PETS[p.species].emoji} ${nm}蹭了蹭你`); S.hearts(d.x, d.y, 6); R().lifeFx && R().lifeFx("petHappy", { id: p.id }); }
    return;
  }
  if (d.what === "knocked") { await act("repair", { decor: d.id }, () => { R().lifeFx && R().lifeFx("repair", { id: d.id }); S.say("扶好了 🔨 +1 ⭐"); }); return; }
  if (d.what === "evt" && life && life.event && !life.event.over) {
    const e = life.event;
    if (e.kind === "typhoon") await act("brace", { i: d.index }, (j) => { R().lifeFx && R().lifeFx("brace", { i: d.index }); S.say(j.done ? `台风挡住啦！🌀 +${j.stars} ⭐` : "加固好一处 🔨"); if (j.done) S.burst(); });
    if (e.kind === "parrot") await act("shoo", {}, (j) => { R().lifeFx && R().lifeFx("shoo", { done: j.done }); S.say(j.done ? `鹦鹉吓跑了，丢下了${j.returned ? chip(j.returned) + "（还多给了一份）" : "什么也没有"} 🦜` : `嘎！（${j.hits}/${L.EVENTS.parrot.hits}）`); });
    if (e.kind === "meteor" || e.kind === "lowtide") await act("collect", { i: d.index }, (j) => { R().lifeFx && R().lifeFx("collect", { i: d.index }); S.say(`捡到 ${chip(j.item)}（${j.got}/${j.per}）`); });
    if (e.kind === "whale") await act("whale", {}, (j) => { R().lifeFx && R().lifeFx("whale"); card("🐋", "鲸鱼喷了你一身水", `<p>它送了你：${Object.entries(j.items).map(([k, n]) => chip(k, n)).join(" · ")}</p>${j.egg ? `<p class="first">还有一颗海浪花纹的蛋 🥚</p>` : ""}<p class="gain">+${j.stars} ⭐</p>`); });
    return;
  }
  if (d.what === "pool") S.say("🏞 瀑布下的水潭：点下面的「水潭钓鱼」在这里钓，有些鱼只在这里出没");
}
function scrollPanel() { const p = document.querySelector(".lpanel:not([hidden])") || $("#book"); if (p && innerWidth < 760) setTimeout(() => p.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60); }

/* ------------------------------------------------------------ 小屋 */
async function enterHome() {
  if (S.panel() !== "home") S.openPanel("home");
  renderHome();
  if (R().enterHome) { await R().enterHome(); } else inside = true;
}
async function leaveHome() {
  if (S.panel() === "home") S.openPanel("home");
  if (R().exitHome) await R().exitHome();
  inside = false;
}
function renderAll() {
  if (!life) return;
  const p = S.panel();
  if (p === "home") renderHome();
  if (p === "bag") renderBag();
  if (p === "visit") renderVisit();
  if (p === "voyage") renderVoyage();
  if (p === "book") renderBook($("#book"), S.wallet());
  const vd = $("#l-vdot"), sd = $("#l-sdot");
  if (vd) vd.hidden = !life.visitors.some((v) => !v.done);
  if (sd) sd.hidden = !(life.voyage && Date.now() >= life.voyage.eta);
  tickBanner();
}
function renderHome() {
  const el = $("#l-home");
  if (!el || !life) return;
  // v21：相册不再单独占一个标签（点照片墙还能看）；信箱只在有岛民住下以后出现
  const tabs = [["cook", "🍳 做饭"], ["eggs", "🥚 孵蛋"], ["pets", "🐾 宠物"], ["recipes", "📖 菜谱"], ...(life.residents.length ? [["mail", `📮 信箱${life.mailReady ? " •" : ""}`]] : [])];
  if (homeSub === "album") tabs.push(["album", "📷 相册"]);
  let body = "";
  if (homeSub === "cook") body = cookView();
  if (homeSub === "eggs") body = eggsView();
  if (homeSub === "pets") body = petsView();
  if (homeSub === "recipes") body = recipesView();
  if (homeSub === "mail") body = mailView();
  if (homeSub === "album") body = albumView();
  if (homeSub === "bag") { homeSub = "cook"; body = cookView(); }
  el.innerHTML = `<div class="ltabs">${tabs.map(([k, n]) => `<button data-l="sub" data-v="${k}" class="${homeSub === k ? "on" : ""}">${n}</button>`).join("")}</div>${body}`;
  if (homeSub === "pets") fillPetNames();
  if (homeSub === "album") fillAlbum();
}
function cookView() {
  const items = Object.keys(life.bag).filter((k) => !k.startsWith("d:") && life.bag[k] > 0);
  const slots = [0, 1, 2].map((i) => pot[i] ? `<button class="slot full" data-l="unpot" data-i="${i}">${itemInfo(pot[i]).emoji}<small>${esc(itemInfo(pot[i]).name)}</small></button>` : `<span class="slot">＋</span>`).join("");
  const goods = items.filter((k) => !k.startsWith("f:")), fish = items.filter((k) => k.startsWith("f:"));
  // v18：锅里放了什么就提示能往哪道菜走；凑对了按钮直接写菜名，凑不成会先提醒
  const known = (id) => !!life.recipes[id], R0 = L.RECIPES;
  const exact = pot.length >= 2 ? L.matchRecipe(pot, FISH) : null;
  const leads = pot.length ? L.recipeLeads(pot, FISH) : [];
  // 每个方向还差的格子，用背包里剩下的东西能不能补上（能补上的排前面，格子上亮一下）
  const finish = (missing) => {
    const left = {}; for (const k of items) left[k] = countLeft(k);
    const pick = [];
    for (const m of missing) {
      const k = Object.keys(left).filter((x) => left[x] > 0 && L.itemTags(x, FISH).tags.includes(m)).sort((a, b) => left[b] - left[a])[0];
      if (!k) return null;
      left[k]--; pick.push(k);
    }
    return pick;
  };
  for (const l of leads) l.fill = l.missing.length ? finish(l.missing) : [];
  leads.sort((a, b) => (!!b.fill - !!a.fill) || a.missing.length - b.missing.length);
  const useful = new Set();
  for (const l of leads) if (l.fill) for (const m of l.missing) for (const k of items) if (countLeft(k) > 0 && L.itemTags(k, FISH).tags.includes(m)) useful.add(k);
  const cell = (k) => `<button class="item ${countLeft(k) <= 0 ? "poor" : ""} ${pot.length && useful.has(k) ? "hintme" : ""}" data-l="pot" data-v="${k}">${itemIcon(k, itemInfo(k).emoji)}<b>${esc(itemInfo(k).name)}</b><small>×${countLeft(k)}</small></button>`;
  let btn = `🔥 开火`, cls = "", hint = "";
  if (exact && exact !== "dark") { btn = known(exact) ? `🔥 做${R0[exact].name}` : `🔥 做一道新菜！`; cls = "go"; }
  else if (exact === "dark") { btn = `🌑 开火（会做成黑暗料理）`; cls = "dark"; }
  if (!pot.length) hint = `<p class="muted small">放 2–3 样东西进锅里。放进去以后，下面会提示还差什么；或者直接点「现在能做」里的菜</p>`;
  else if (leads.length) {
    const show = leads.filter((l) => l.missing.length).slice(0, 4);
    hint = show.length ? `<div class="leads"><b>往这个方向：</b>${show.map((l) => `<span class="${l.fill ? "" : "far"}">${known(l.id) ? `${R0[l.id].emoji} ${R0[l.id].name}` : "❔ 新菜"} <small>还差 ${l.missing.map(slotName).join(" + ")}${l.fill ? " ✓背包里有" : "（背包里没有）"}</small></span>`).join("")}</div>` : "";
  } else hint = `<p class="warn small">⚠️ 这几样凑不成任何菜，换一样试试（拿掉锅里的点一下就行）</p>`;
  // 现在就能做的菜（用背包里的东西）
  const bag = bagLeft();
  const can = Object.keys(R0).map((id) => ({ id, pick: L.fillRecipe(id, bag, FISH) })).filter((x) => x.pick).sort((a, b) => known(a.id) - known(b.id));
  const canRow = can.length ? `<h4>现在能做</h4><div class="cando">${can.map(({ id, pick }) => `<button data-l="fill" data-v="${id}">${known(id) ? `${R0[id].emoji} ${R0[id].name}` : `❔ <i>新菜</i>`}<small>${pick.map((k) => itemInfo(k).emoji).join("")}</small></button>`).join("")}</div>` : "";
  // v22：一次做多份（锅里的东西够做几份就给几份的按钮，最多 5）
  let maxTimes = 0;
  if (exact && exact !== "dark") { const need = {}; for (const k of pot) need[k] = (need[k] || 0) + 1; maxTimes = Math.min(L.COOK_MAX_TIMES, ...Object.entries(need).map(([k, n]) => Math.floor((life.bag[k] || 0) / n))); }
  const multi = maxTimes >= 2 ? `<button class="bigbtn alt" data-l="cook" data-times="${maxTimes}">×${maxTimes} 份</button>` : "";
  // v22：今日特餐（做出来那天每人 +3 ⭐）
  const sp = life.special, SP = sp && L.RECIPES[sp.id];
  const spRow = SP ? `<div class="special ${sp.done ? "done" : ""}"><b>⭐ 今日特餐：${SP.emoji} ${known(sp.id) ? SP.name : "神秘新菜"}</b><small>${SP.in.map((x) => `${slotEmoji(x)} ${esc(slotName(x))}`).join(" + ")}</small>
    ${sp.done ? `<span>✅ 今天做过了</span>` : L.fillRecipe(sp.id, bagLeft(), FISH) ? `<button data-l="fill" data-v="${sp.id}">🍳 放进锅里</button>` : `<span class="muted">做出来 +${L.SPECIAL_STARS} ⭐</span>`}</div>` : "";
  return `${spRow}<div class="potrow"><div class="pot">${slots}</div><button class="bigbtn ${cls}" data-l="cook" ${pot.length < 2 ? "disabled" : ""}>${btn}</button>${multi}</div>
    ${hint}${canRow}
    ${goods.length ? `<h4>食材</h4><div class="shop">${goods.map(cell).join("")}</div>` : ""}
    ${fish.length ? `<h4>鱼</h4><div class="shop">${fish.map(cell).join("")}</div>` : `<p class="muted small">钓到的鱼也能下锅（码头 / 水潭钓鱼）</p>`}
    ${!items.length ? `<p class="muted">背包空空的：去菜地收菜、钓鱼、出海，都能带回食材</p>` : ""}`;
}
function eggsView() {
  const inc = life.eggs.filter((e) => e.inc), wait = life.eggs.filter((e) => !e.inc);
  const egg = (e) => {
    const readyAt = e.at + L.EGG_MIN_HOURS * 3600000, full = e.feeds.length >= L.EGG_FEEDS, ready = full && Date.now() >= readyAt;
    const feeds = e.feeds.map((f) => `<span title="${S.whoName(f.who)}喂的">${L.RECIPES[f.dish] ? L.RECIPES[f.dish].emoji : f.dish === "dark" ? L.DARK_DISH.emoji : itemInfo(f.dish || "").emoji}</span>`).join("") + "<span class=\"muted\">○</span>".repeat(L.EGG_FEEDS - e.feeds.length);
    return `<div class="egg"><span class="emo">🥚</span><div><b>${eggName(e.pattern)}</b><div class="feeds">${feeds}</div>
      <small class="muted">${ready ? "可以孵化了！" : full ? `吃饱了，${hours(readyAt - Date.now())}后孵化` : `还要喂 ${L.EGG_FEEDS - e.feeds.length} 次${Date.now() < readyAt ? `，最早 ${hours(readyAt - Date.now())}后孵化` : ""}`}</small></div>
      ${ready ? `<button class="bigbtn" data-l="hatch" data-egg="${e.id}">🐣 孵化</button>` : full ? "" : `<button data-l="feed" data-egg="${e.id}">🍽 喂一道菜</button>`}</div>`;
  };
  return `<p class="muted small">孵蛋器里能放 ${L.INCUBATOR_SLOTS} 颗蛋。每颗喂 ${L.EGG_FEEDS} 次（菜、作物、鱼都行），放进去 ${L.EGG_MIN_HOURS} 小时后就能孵化；你们俩都喂过，出闪光宠物的机会翻倍 ✨</p>
    ${inc.length ? inc.map(egg).join("") : `<p class="muted">孵蛋器空着。蛋可以从岛民的回礼、出海、鲸鱼、图鉴奖励里得到</p>`}
    ${wait.length ? `<h4>排队中的蛋（${wait.length}）</h4><p>${wait.map((e) => eggName(e.pattern)).join("、")}</p>` : ""}`;
}
const eggName = (p) => ({ speckle: "斑点蛋", stripe: "条纹蛋", heart: "爱心蛋", star: "星星蛋", sea: "海浪蛋", flower: "花花蛋", snow: "雪花蛋", flame: "火焰蛋" }[p] || "神秘的蛋");
const names = new Map();
async function petName(p) {
  if (!p.name) return L.PETS[p.species].name;
  if (!names.has(p.id)) names.set(p.id, await S.open(p.name));
  return names.get(p.id);
}
function petsView() {
  if (!life.pets.length) return `<p class="muted">还没有宠物。去「孵蛋」喂蛋吧 🥚</p>`;
  return `<p class="muted small">最新的 ${L.PETS_ON_ISLAND} 只会在岛上溜达，其余的在小屋里睡觉。点 3D 里的它们会蹭你</p><div class="shop">${life.pets.slice().reverse().map((p) => `<div class="item"><span class="emo">${L.PETS[p.species].emoji}</span><b data-petname="${p.id}">${L.PETS[p.species].name}</b><small>${p.variant === 3 ? "✨闪光" : petLook(p)} · ${new Date(p.born).toLocaleDateString("zh-CN", { month: "numeric", day: "numeric" })}</small><button class="mini" data-l="rename" data-pet="${p.id}">改名</button></div>`).join("")}</div>`;
}
async function fillPetNames() {
  for (const el of document.querySelectorAll("[data-petname]")) { const p = life.pets.find((x) => x.id === Number(el.dataset.petname)); if (p && p.name) el.textContent = await petName(p); }
}
function recipesView() {
  const all = Object.entries(L.RECIPES);
  const got = all.filter(([k]) => life.recipes[k]).length, bag = bagLeft();
  const have = (x) => Object.keys(bag).some((k) => (L.itemTags(k, FISH) || { tags: [] }).tags.includes(x));
  return `<p class="small">菜谱 ${got} / ${all.length} · 没做过的菜也写了要什么，✓ 是背包里现在有的</p><div class="shop">${all.map(([k, r]) => {
    const g = life.recipes[k];
    const ing = r.in.map((x) => `<span class="${have(x) ? "ok" : "no"}">${slotEmoji(x)} ${esc(slotName(x))}${have(x) ? " ✓" : ""}</span>`).join(" + ");
    const can = !!L.fillRecipe(k, bag, FISH);
    return `<div class="item ${g ? "" : "none"} rec"><span class="emo">${g ? r.emoji : "❔"}</span><b>${g ? r.name : "？？？"}</b><small class="ing">${ing}</small><small>${g ? `${tagName(r.tag)} · 做过 ${g.n} 次` : "还没做过 · 第一次做 +2 ⭐"}</small>${can ? `<button class="mini" data-l="fillgo" data-v="${k}">🍳 去做</button>` : ""}</div>`;
  }).join("")}</div>`;
}
function mailView() {
  if (!life.residents.length) return `<p class="muted">还没有岛民住下来。满足同一位岛民 ${L.MOVE_IN} 次请求，它就会搬来岛上，之后每天往信箱里塞小礼物 📮</p>`;
  return `<p>住在岛上的：${life.residents.map((r) => L.VISITORS[r].name).join("、")}</p>${life.mailReady ? `<button class="bigbtn" data-l="mail">📮 收今天的信</button>` : `<p class="muted">今天的信收过了，明天再来</p>`}`;
}

/* ------------------------------------------------------------ 背包 */
function renderBag() {
  const el = $("#l-bag");
  if (!el || !life) return;
  const ks = Object.keys(life.bag).filter((k) => life.bag[k] > 0);
  const grp = { good: [], fish: [], dish: [], prod: [] };
  for (const k of ks) grp[itemInfo(k).kind].push(k);
  const cell = (k) => `<div class="item">${itemIcon(k, itemInfo(k).emoji)}<b>${esc(itemInfo(k).name)}</b><small>×${life.bag[k]}${qtag(k)}${itemInfo(k).kind === "dish" ? " · " + tagName(itemInfo(k).tag) : ""} · 🪙${price(k)}</small></div>`;
  const sh = life.ship || { items: {}, value: 0 };
  const nShip = Object.values(sh.items).reduce((a, n) => a + n, 0);
  el.innerHTML = `<div class="coin-bar"><b>🪙 ${fmt(life.coins)}</b><span class="muted small">两个人共用的金币 · 出货箱${nShip ? `里 ${nShip} 件，${pickTime(sh)}收货约 🪙${fmt(sh.value)}` : "还是空的"}</span><button data-l="shipopen">📦 出货箱</button></div>
    <p class="muted small">🥈 银星卖 1.25 倍、🥇 金星卖 1.5 倍。做成菜、放进工坊加工都更值钱；心愿清单和咖啡馆也要用到这些东西</p>
    <h4>📦 加工品</h4>${grp.prod.length ? `<div class="shop">${grp.prod.map(cell).join("")}</div>` : `<p class="muted small">在 🌱 农场 → 🛠 工坊 里买机器，蔬菜、鱼、水果放进去会变成更值钱的东西</p>`}
    <h4>🍽 做好的菜</h4>${grp.dish.length ? `<div class="shop">${grp.dish.map(cell).join("")}</div>` : `<p class="muted small">还没有，去 🏡 小屋的灶台做一道</p>`}
    <h4>🥕 食材</h4>${grp.good.length ? `<div class="shop">${grp.good.map(cell).join("")}</div>` : `<p class="muted small">菜地收成、出海、岛民回礼都会带回食材</p>`}
    <h4>🐟 鱼</h4>${grp.fish.length ? `<div class="shop">${grp.fish.map(cell).join("")}</div>` : `<p class="muted small">钓到的能吃的鱼会放进来</p>`}
    <p><button data-lpanel="home" data-panel="home">🏡 去小屋做饭</button></p>`;
}
// 品质小标签：×5 里有几个银星、金星
function qtag(k) { const q = (life && life.q && life.q[k]) || [0, 0]; return (q[0] ? ` 🥈${q[0]}` : "") + (q[1] ? ` 🥇${q[1]}` : ""); }

/* ------------------------------------------------------------ v27 金币：出货箱 + 每晚结算 + 工具店 */
const fmt = (n) => Number(n || 0).toLocaleString();
const price = (k) => L.sellPrice(k, FISH);
// v57：整点收货。"14:00" / "还有 12 分钟"（老后端没给 next 就按整点算）
function pickAt(sh) { const t = (sh && sh.next) || L.shipNext(); return new Date(t + 8 * 3600000).toISOString().slice(11, 16); }
function pickMin(sh) { const t = (sh && sh.next) || L.shipNext(); return Math.max(1, Math.ceil((t - Date.now()) / 60000)); }
function pickTime(sh) { const m = pickMin(sh); return m <= 30 ? `${m} 分钟后` : `${pickAt(sh)} `; }
function showCoins() { const c = $("#coins"); if (c && life) c.textContent = fmt(life.coins); }
function toolShop() {
  const T = life.tools || {};
  const rows = Object.entries(L.COIN_SHOP).map(([k, it]) => {
    if (T[k]) return `<div class="item done"><span class="emo">${it.emoji}</span><b>${esc(it.name)}</b><small>✅ 已经在用</small></div>`;
    const locked = it.needs && !T[it.needs];
    return `<button class="item ${life.coins >= it.price && !locked ? "" : "poor"}" data-l="coinbuy" data-v="${k}" ${locked ? "disabled" : ""}><span class="emo">${it.emoji}</span><b>${esc(it.name)}</b><small>${esc(it.desc)}</small><small>${locked ? "先买上一级" : "🪙 " + fmt(it.price)}</small></button>`;
  }).join("");
  return `<h4>🛠 工具店（金币）</h4><div class="shop">${rows}</div><p class="muted small">菜地的种子和升级（扩地、洒水器）也改用金币了，在 🌱 菜地里买</p>`;
}
function shipModal() {
  if (!life) return;
  const sh = life.ship || { items: {}, value: 0, by: { me: {}, her: {} }, lines: [] };
  const mine = (sh.by && sh.by[S.me()]) || {};
  const ks = Object.keys(life.bag).filter((k) => life.bag[k] > 0 && price(k) > 0).sort((a, b) => price(b) * life.bag[b] - price(a) * life.bag[a]);
  const binRow = (x) => `<div class="ship-row"><span>${itemInfo(x.key).emoji} ${esc(itemInfo(x.key).name)} ×${x.n}${x.q[1] ? " 🥈" + x.q[1] : ""}${x.q[2] ? " 🥇" + x.q[2] : ""}</span><span class="muted">🪙${fmt(x.sum)}</span>${mine[x.key] ? `<button data-l="unship" data-v="${x.key}" class="mini">拿回</button>` : `<small class="muted">对方放的</small>`}</div>`;
  // 每样东西按品质分开几行（普通 / 银星 / 金星），可以留着好的去交清单
  const bagRows = (k) => {
    const q = (life.q && life.q[k]) || [0, 0], cnt = [life.bag[k] - q[0] - q[1], q[0], q[1]];
    return cnt.map((n, qi) => !n ? "" : `<div class="ship-row"><span>${itemInfo(k).emoji} ${L.QICON[qi]}${esc(itemInfo(k).name)} ×${n}</span><span class="muted">🪙${Math.round(price(k) * L.QMUL[qi] * (k.startsWith("d:") ? life.dishBonus || 1 : 1))}/个</span><button data-l="ship" data-v="${k}" data-q="${qi}" data-n="1" class="mini">放 1 个</button>${n > 1 ? `<button data-l="ship" data-v="${k}" data-q="${qi}" data-n="${n}" class="mini">全放</button>` : ""}<button data-l="sell" data-v="${k}" data-q="${qi}" data-n="${n}" class="mini quick" title="马上到账，八折">⚡卖 🪙${fmt(Math.max(1, Math.round(n * Math.round(price(k) * L.QMUL[qi] * (k.startsWith("d:") ? life.dishBonus || 1 : 1)) * L.QUICK_MUL)))}</button></div>`).join("");
  };
  const fest = life.fest;
  modal(`<h3>📦 出货箱</h3>
    <p class="small">收购商每个整点来收一次货，下一班 <b>${pickAt(sh)}</b>（还有 ${pickMin(sh)} 分钟），收货前还能拿回来。急用钱就点 ⚡卖：马上到账，但只给八折。${fest ? `<br><b>${fest.emoji} 今天是${esc(fest.name)}，出货多卖 ${Math.round((fest.mul - 1) * 100)}%！</b>` : ""}</p>
    <div class="ship-sum">箱子里 <b>🪙 ${fmt(sh.value)}</b>　钱包 <b>🪙 ${fmt(life.coins)}</b></div>
    ${(sh.lines || []).length ? `<div class="ship-list">${sh.lines.map(binRow).join("")}</div>` : `<p class="muted small">箱子还是空的</p>`}
    <h4>🎒 背包里能卖的</h4>${ks.length ? `<div class="ship-list">${ks.map(bagRows).join("")}</div>` : `<p class="muted small">背包里没有能卖的东西，去钓鱼、种菜吧</p>`}
    <p><button data-l="closem">好了</button></p>`);
}
let reportShown = null;
function maybeReport() {
  const r = life && life.report;
  const rk = r && (r.slot || r.day);
  if (!r || reportShown === rk) return;
  reportShown = rk;
  const nm = (w) => (w === S.me() ? "你" : w === "her" ? "她" : "他");
  const lines = r.lines.slice(0, 8).map((x) => `<div class="ship-row"><span>${itemInfo(x.key).emoji} ${esc(itemInfo(x.key).name)} ×${x.n}${x.q && x.q[1] ? " 🥈" + x.q[1] : ""}${x.q && x.q[2] ? " 🥇" + x.q[2] : ""}</span><span>🪙${fmt(x.sum)}</span></div>`).join("") + (r.lines.length > 8 ? `<p class="muted small">……还有 ${r.lines.length - 8} 样</p>` : "");
  const who = ["me", "her"].filter((w) => r.by[w]).map((w) => `${nm(w)}卖了 🪙${fmt(r.by[w])}`).join(" · ");
  const [, m, dd] = r.day.split("-"), hh = r.slot && r.slot.length > 10 ? Number(r.slot.slice(11, 13)) : null;
  // 结算单写的是收货那一刻（这一班结束的整点）
  card(hh == null ? "🌙" : "📦", hh == null ? `${Number(m)}月${Number(dd)}日的出货结算` : `${Number(m)}月${Number(dd)}日 ${hh} 点那班的出货结算`, `<div class="ship-list">${lines}</div>${r.luck ? `<p class="first">✨ ${esc(r.luck.name)}：${esc(r.luck.line)}</p>` : ""}${r.fest ? `<p class="first">${r.fest.emoji} ${esc(r.fest.name)}：出货多卖 ${Math.round((r.fest.mul - 1) * 100)}%</p>` : ""}${r.cafe ? `<p class="first">☕ 海边咖啡馆的进账 🪙${fmt(r.cafe)}</p>` : ""}<p class="gain">+🪙 ${fmt(r.total)}</p><p class="muted small">${who}${who ? " · " : ""}钱包现在 🪙${fmt(life.coins)}</p>`);
  api("report_seen").catch(() => {});
}

/* ------------------------------------------------------------ 岛民 */
function reqText(r) {
  if (r.type === "dish") { const x = L.RECIPES[r.recipe]; return `想吃一份${x.name} ${x.emoji}`; }
  if (r.type === "fish") { const f = FISH[r.fish]; return `想看看${f.name} ${f.emoji}`; }
  return `想要 ${r.n} 份${itemInfo(r.good).name} ${itemInfo(r.good).emoji}`;
}
function have(r) {
  if (r.type === "dish") return Object.keys(life.bag).some((x) => x.startsWith("d:" + r.recipe + ":") || x === "d:" + r.recipe);
  if (r.type === "fish") return (life.bag["f:" + r.fish] || 0) > 0;
  return (life.bag[r.good] || 0) >= r.n;
}
function where(r) {
  if (r.type === "dish") { const x = L.RECIPES[r.recipe]; return `做法：${x.in.map((s) => s[0] === "#" ? "任意" + L.GOOD_TAGS[s.slice(1)] : itemInfo(s).name).join(" + ")}，去小屋做一份`; }
  if (r.type === "fish") { const f = FISH[r.fish]; return `在${SPOT[f.spot] || "海边"}钓`; }
  return "去菜地种";
}
function renderVisit() {
  const el = $("#l-visit");
  if (!el || !life) return;
  const vs = life.visitors;
  el.innerHTML = (vs.length ? vs.map((v) => {
    const V = L.VISITORS[v.id], aff = life.affinity[v.id] || 0;
    const hi = V.hi[(new Date().getDate() + v.id.length) % V.hi.length];
    return `<div class="visitor ${visitFocus === v.id ? "focus" : ""}"><b>${V.name}</b> <span class="small">${"💗".repeat(Math.min(aff, L.MOVE_IN))}${"🤍".repeat(Math.max(0, L.MOVE_IN - aff))}</span>
      <p>「${esc(hi)}」${esc(reqText(v.req))}</p>
      ${v.done ? `<p class="muted small">✅ ${S.whoName(v.done.who)}已经帮过它了</p>` : have(v.req) ? `<button class="bigbtn" data-l="give" data-v="${v.id}">💝 给它</button>` : `<p class="muted small">背包里还没有 · ${esc(where(v.req))}</p>`}</div>`;
  }).join("") : `<p class="muted">今天还没有岛民来</p>`) +
    `<p class="muted small">每天（北京时间）会有 1–3 位岛民坐船来，请求今天之内有效。同一位帮够 ${L.MOVE_IN} 次，它就搬来岛上住${life.residents.length ? `（已经住下：${life.residents.map((r) => L.VISITORS[r].name).join("、")}）` : ""}</p>`;
}

/* ------------------------------------------------------------ 出海 */
function renderVoyage() {
  const el = $("#l-voyage");
  if (!el || !life) return;
  const v = life.voyage;
  if (v) {
    const D = L.VOYAGE[v.dest], left = v.eta - Date.now(), k = Math.min(1, 1 - left / (v.eta - v.at));
    el.innerHTML = left > 0 ? `<p>⛵ 小船正在去${D.name}的路上，${hours(left)}后回来</p><div class="meter"><i style="width:${(k * 100).toFixed(0)}%"></i></div>`
      : `<p>⛵ 小船从${D.name}回来啦！</p><button class="bigbtn" data-l="unload">📦 卸货</button>`;
    return;
  }
  const dishes = Object.keys(life.bag).filter((x) => x.startsWith("d:") && life.bag[x] > 0);
  const nextIsland = Object.entries(L.VOYAGE).find(([k, d]) => d.unlock && !life.islands.includes(k));
  const isleNow = R().isle ? R().isle() : null;
  const go = Object.entries(L.ISLES).filter(([k]) => life.islands.includes(k));
  const goRow = `<h4>🏝 坐船登岛（游戏模式）</h4><div class="dests">${Object.entries(L.ISLES).map(([k, I]) => life.islands.includes(k)
    ? `<button class="dest go" data-l="travel" data-v="${isleNow === k ? "home" : k}">${I.emoji} ${isleNow === k ? "回主岛" : "去" + I.name}<small>钓那里的鱼 · 捡${Object.values(I.nodes).map((n) => itemInfo(n.item).emoji).join("")} · ${I.duo.label.slice(2)}</small></button>`
    : `<span class="dest locked">🔒 ${I.name}<small>出海航行 ${L.VOYAGE[k].unlock} 海里后发现</small></span>`).join("")}</div>`;
  el.innerHTML = `${goRow}<h4>⛵ 派小船出海（不用自己去，几个小时后带东西回来）</h4><p class="small">已航行 ${life.miles} 海里${nextIsland ? ` · 再走 ${nextIsland[1].unlock - life.miles} 海里会发现${nextIsland[1].name}` : ""}</p>
    <div class="dests">${Object.entries(L.VOYAGE).map(([k, d]) => life.islands.includes(k)
      ? `<button class="dest ${voyDest === k ? "on" : ""}" data-l="dest" data-v="${k}">${d.emoji} ${d.name}<small>${d.hours} 小时 · ${d.loot.slice(0, 3).map((g) => itemInfo(g).emoji).join("")}${d.fish ? " · 远洋鱼" : ""}</small></button>`
      : `<span class="dest locked">🔒 ？？？<small>航行 ${d.unlock} 海里后发现</small></span>`).join("")}</div>
    <h4>带上补给（1–3 道菜，越好吃带回来越多）</h4>
    ${dishes.length ? `<div class="shop">${dishes.map((x) => `<button class="item ${voyPick.includes(x) ? "on" : ""}" data-l="vdish" data-v="${x}">${itemIcon(x, itemInfo(x).emoji)}<b>${esc(itemInfo(x).name)}</b><small>×${countFree(x)}${voyPick.filter((y) => y === x).length ? ` · 带 ${voyPick.filter((y) => y === x).length}` : ""}</small></button>`).join("")}</div>` : `<p class="muted small">背包里没有菜，先去小屋做几道 🍳</p>`}
    <p><button class="bigbtn" data-l="sail" ${voyPick.length ? "" : "disabled"}>⛵ 出发去${L.VOYAGE[voyDest].name}</button></p>`;
}

/* ------------------------------------------------------------ 突发事件横幅 */
function tickBanner() {
  const el = $("#l-evt");
  if (!el) return;
  const e = life && life.event;
  if (!e || e.over || Date.now() >= e.end || Date.now() < e.start) { el.hidden = true; return; }
  let prog = "";
  if (e.kind === "typhoon") prog = `已加固 ${e.braced.filter(Boolean).length}/3`;
  if (e.kind === "parrot") prog = `${e.stolen ? `叼走了${chip(e.stolen)} · ` : ""}${e.hits}/${e.need}`;
  if (e.kind === "meteor" || e.kind === "lowtide") prog = `我捡了 ${e.got}/${e.per}`;
  if (e.kind === "whale") prog = e.pat ? "已经摸过啦" : "点它！";
  el.hidden = false;
  el.innerHTML = `<b>${e.emoji} ${esc(e.name)}</b> <span>${esc(prog)}</span><small>${esc(e.desc)} · 还剩 ${hours(e.end - Date.now())}</small>`;
}
function evtHint() {}

/* ------------------------------------------------------------ 图鉴 2.0 */
function renderBook(el, wallet) {
  if (!el) return;
  const book = (wallet && wallet.fishbook) || {}, rec = (wallet && wallet.fishrec) || {};
  const got = FISH_IDS.filter((k) => book[k]).length;
  const tabs = [["all", "全部"], ["sea", "码头"], ["pool", "水潭"], ["far", "远洋"], ["cond", "限定"]];
  const ids = FISH_IDS.filter((k) => bookTab === "all" || (bookTab === "far" ? FISH[k].spot.startsWith("far:") : bookTab === "cond" ? !!FISH[k].cond : FISH[k].spot === bookTab));
  const ms = L.BOOK_MILESTONES.map((m) => {
    const claimed = life && life.claims.includes(m.n), can = got >= m.n && !claimed;
    return `<span class="ms ${claimed ? "done" : can ? "can" : ""}">${can ? `<button data-l="claim" data-n="${m.n}">🎁 ${m.n} 种：${esc(m.text)}</button>` : `${claimed ? "✅" : "🔒"} ${m.n} 种：${esc(m.text)}`}</span>`;
  }).join("");
  el.innerHTML = `<p class="small">图鉴 <b>${got}</b> / ${FISH_IDS.length} · 两个人一起凑 · 点开看纪录和线索</p><div class="milestones">${ms}</div>
    <div class="ltabs">${tabs.map(([k, n]) => `<button data-l="btab" data-v="${k}" class="${bookTab === k ? "on" : ""}">${n}</button>`).join("")}</div>
    <div class="shop fishgrid">${ids.map((k) => {
      const F = FISH[k], c = book[k], r = RAR[F.rarity];
      return `<button class="item book ${c ? "r-" + F.rarity : "none"}" data-l="fish" data-v="${k}">${fishIcon(k, { sil: !c, cls: "fth" }) || `<img class="fth" data-fth="${k}" alt="">`}<b>${c ? esc(F.name) : "？？？"}</b><small style="color:${r[1]}">${r[0]}${c ? ` · ×${c}${rec[k] && rec[k].cm ? ` · ${rec[k].cm}cm` : ""}` : ""}</small></button>`;
    }).join("")}</div>`;
  // v60：图集里有的鱼直接用图集（零开销）；只有图集里没有的才现场 3D 拍
  const caught = ids.filter((k) => book[k] && !hasFishIcon(k)), unc = ids.filter((k) => !book[k] && !hasFishIcon(k));
  if (caught.length) fishThumb(caught, false).then((m) => fillThumbs(el, m, caught));
  if (unc.length) fishThumb(unc, true).then((m) => fillThumbs(el, m, unc));
}
function fillThumbs(el, m, ids) {
  for (const k of ids) { const img = el.querySelector(`img[data-fth="${k}"]`); if (img && m.get(k)) img.src = m.get(k); else if (img) img.replaceWith(Object.assign(document.createElement("span"), { className: "emo", textContent: S.wallet() && S.wallet().fishbook[k] ? FISH[k].emoji : "❔" })); }
}
async function fishDetail(k) {
  const F = FISH[k], w = S.wallet() || {}, c = (w.fishbook || {})[k], rec = (w.fishrec || {})[k] || {}, r = RAR[F.rarity];
  const cond = F.cond ? [F.cond.time && F.cond.time.map((x) => TIME[x]).join("/"), F.cond.season && F.cond.season.map((x) => SEASON[x]).join("/") + "天", F.cond.weather && F.cond.weather.map((x) => WEATHER[x]).join("/"), F.cond.moon && "满月夜"].filter(Boolean).join(" · ") : "随时";
  const big = fishIcon(k, { sil: !c, cls: "big" });
  const m = big ? null : await fishThumb([k], !c);
  modal(`<div class="fdetail">${big || `<img src="${m.get(k) || ""}" alt="">`}<h3>${c ? esc(F.name) : "？？？"} <small style="color:${r[1]}">${r[0]}</small></h3>
    ${c ? `<p>${esc(F.desc || "")}</p><p class="small">📍 ${SPOT[F.spot] || F.spot} · 🕒 ${cond}</p>
      <p class="small">钓到 ${c} 次${rec.cm ? ` · 最大的一条 <b>${rec.cm} cm</b>` : ""}${rec.by ? ` · 第一次是${S.whoName(rec.by)}钓到的（${new Date(rec.ts).toLocaleDateString("zh-CN")}）` : ""}${F.food ? " · 能做菜 🍳" : ""}</p>`
      : `<p class="muted">线索：${esc(F.hint || "还没人见过它")}</p><p class="small">📍 ${SPOT[F.spot] || F.spot}</p>`}
    <button data-l="close">好</button></div>`);
}

/* ------------------------------------------------------------ 弹窗 */
function card(emo, title, html) {
  const el = document.createElement("div");
  el.className = "catch-card";
  el.innerHTML = `<div class="cc-in"><div class="cc-emo">${emo}</div><b>${esc(title)}</b>${html}<button>好</button></div>`;
  document.body.appendChild(el);
  S.sfx("chime");
  el.addEventListener("click", (e) => { if ((e.target.tagName === "BUTTON" && !e.target.dataset.l) || e.target === el) el.remove(); });
}
function modal(html) { const m = $("#l-modal"); m.innerHTML = `<div class="lm-in">${html}</div>`; m.hidden = false; m.onclick = (e) => { if (e.target === m) closeModal(); }; }
function closeModal() { $("#l-modal").hidden = true; }

/* ------------------------------------------------------------ 相册 */
let album = [], albumMore = false, albumTotal = 0, albumDirty = true;
async function loadAlbum(before) {
  const r = await fetch(S.API + "/photos" + (before ? "?before=" + before : ""), { headers: { authorization: "Bearer " + (await token()) } });
  if (!r.ok) throw new Error("api " + r.status);
  const j = await r.json();
  const list = await Promise.all(j.photos.map(async (p) => ({ ...p, src: await S.open(p.thumb) })));
  album = before ? album.concat(list) : list;
  albumMore = j.more; albumTotal = j.total; albumDirty = false;
  if (R().setHomePhotos) R().setHomePhotos(album.slice(0, 6).map((p) => p.src));
}
function albumView() {
  return `<p><button class="bigbtn" data-l="cam">📷 去岛上拍一张</button> <button data-l="yearbook">📕 小岛年鉴</button></p><div class="album" id="l-album"><p class="muted">加载中…</p></div>`;
}
async function fillAlbum() {
  try { if (albumDirty || !album.length) await loadAlbum(); } catch { $("#l-album").innerHTML = `<p class="muted">相册暂时打不开</p>`; return; }
  const el = $("#l-album");
  if (!el) return;
  el.innerHTML = album.length ? album.map((p) => `<button class="ph" data-l="photo" data-id="${p.id}"><img src="${p.src}" alt=""><small>${new Date(p.ts).toLocaleDateString("zh-CN", { month: "numeric", day: "numeric" })}</small></button>`).join("") : `<p class="muted">还没有照片。点 📷 在岛上摆好姿势拍一张，会挂到小屋的照片墙上</p>`;
}
function openAlbum() { if (S.panel() !== "home") S.openPanel("home"); homeSub = "album"; renderHome(); }
async function viewPhoto(id) {
  modal(`<p class="muted">打开中…</p>`);
  try {
    const r = await fetch(S.API + "/photos?id=" + id, { headers: { authorization: "Bearer " + (await token()) } });
    const j = await r.json();
    const src = await S.open(j.full);
    modal(`<img class="phbig" src="${src}" alt=""><p class="small muted">${S.whoName(j.who)}拍的 · ${new Date(j.ts).toLocaleString("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}</p>
      <p><a class="btnlike" download="小岛-${j.id}.jpg" href="${src}">⬇️ 存到手机</a> ${j.who === S.me() ? `<button data-l="delphoto" data-id="${j.id}">🗑 删除</button>` : ""} <button data-l="close">关闭</button></p>`);
  } catch { modal(`<p>打不开这张照片</p><button data-l="close">关闭</button>`); }
}
async function delPhoto(id) {
  const r = await fetch(S.API + "/photos", { method: "POST", headers: { authorization: "Bearer " + (await token()), "content-type": "application/json" }, body: JSON.stringify({ who: S.me(), op: "del", id }) });
  if (r.ok) { closeModal(); albumDirty = true; renderHome(); S.say("删掉了"); } else S.say("删不了（只能删自己拍的）");
}
async function yearbook() {
  try { while (albumMore) await loadAlbum(album[album.length - 1].id); } catch {}
  const w = S.wallet() || {}, book = w.fishbook || {};
  const y = new Date().getFullYear();
  const fishN = Object.values(book).reduce((a, b) => a + b, 0), kinds = Object.keys(book).length;
  const dishes = Object.values(life.recipes).reduce((a, r) => a + r.n, 0);
  const helped = Object.values(life.affinity).reduce((a, b) => a + b, 0);
  const months = {};
  for (const p of album) { const d = new Date(p.ts); if (d.getFullYear() !== y) continue; (months[d.getMonth() + 1] ||= []).push(p); }
  const stat = (n, t) => `<div><b>${n}</b><small>${t}</small></div>`;
  modal(`<div class="yb"><h2>我们的小岛 · ${y}</h2>
    <div class="ybstats">${stat(fishN, "条鱼")}${stat(kinds + " / " + FISH_IDS.length, "种图鉴")}${stat(dishes, "道菜")}${stat(Object.keys(life.recipes).length, "个菜谱")}${stat(life.pets.length, "只宠物")}${stat(helped, "次帮岛民")}${stat(life.miles, "海里航程")}${stat(albumTotal, "张照片")}</div>
    ${Object.keys(months).sort((a, b) => b - a).map((m) => `<h3>${m} 月</h3><div class="album">${months[m].map((p) => `<img src="${p.src}" alt="">`).join("")}</div>`).join("") || `<p class="muted">今年还没有照片</p>`}
    <p class="noprint"><button onclick="window.print()">🖨 打印 / 存成 PDF</button> <button data-l="close">关闭</button></p></div>`);
}

/* ------------------------------------------------------------ 拍照 */
let photoFrame = "polaroid", shot = null;
const FRAMES = { none: "无边框", polaroid: "拍立得", hearts: "爱心", film: "胶片", stamp: "邮票" };
function startPhoto() {
  if (!R().snapshot) { S.say("3D 还没加载好"); return; }
  R().setPhotoMode && R().setPhotoMode(true);
  document.body.classList.add("photo-on");
  $("#l-photo").hidden = false;
  renderPhotoBar();
  $("#scene").scrollIntoView({ behavior: "smooth", block: "start" });
}
function stopPhoto() { R().setPhotoMode && R().setPhotoMode(false); document.body.classList.remove("photo-on"); $("#l-photo").hidden = true; }
function renderPhotoBar() {
  const poses = [["hug", "🤗"], ["kiss", "😘"], ["highfive", "🙌"], ["pat", "🫳"], ["ride", "🐴"]];
  $("#l-photo").innerHTML = `<div class="pbar"><div class="prow">${Object.entries(FRAMES).map(([k, n]) => `<button data-l="frame" data-v="${k}" class="${photoFrame === k ? "on" : ""}">${n}</button>`).join("")}</div>
    <div class="prow">${poses.map(([k, e]) => `<button data-l="pose" data-v="${k}">${e}</button>`).join("")}<span class="muted small">摆个姿势，拖动转镜头</span></div>
    <div class="prow"><button data-l="pclose">✕</button><button class="shutter" data-l="shoot">📸 咔嚓</button></div></div>`;
}
async function shoot() {
  const src = R().snapshot();
  if (!src) return;
  S.sfx("pop");
  const flash = document.createElement("div"); flash.className = "flash"; document.body.appendChild(flash); setTimeout(() => flash.remove(), 400);
  shot = compose(src, photoFrame);
  modal(`<img class="phbig" src="${shot.toDataURL("image/jpeg", 0.85)}" alt=""><p><button class="bigbtn" data-l="psave">💾 存进相册</button> <button data-l="pdown">⬇️ 存到手机</button> <button data-l="pretake">重拍</button></p>`);
}
function compose(src, frame) {
  const maxW = 1080, k = Math.min(1, maxW / src.width);
  const w = Math.round(src.width * k), h = Math.round(src.height * k);
  const pad = frame === "none" ? 0 : Math.round(w * 0.05), bottom = frame === "polaroid" ? Math.round(w * 0.16) : pad;
  const c = document.createElement("canvas");
  c.width = w + pad * 2; c.height = h + pad + bottom;
  const g = c.getContext("2d");
  const bg = { polaroid: "#fffdf7", hearts: "#ffd6e3", film: "#2b2522", stamp: "#fff8ec", none: "#fff" }[frame];
  g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
  g.drawImage(src, 0, 0, src.width, src.height, pad, pad, w, h);
  const date = new Date().toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" });
  g.textAlign = "center";
  if (frame === "polaroid") { g.fillStyle = "#6b5448"; g.font = `${Math.round(w * 0.045)}px "ZCOOL KuaiLe", "PingFang SC", sans-serif`; g.fillText(`我们的小岛 · ${date}`, c.width / 2, h + pad + bottom * 0.6); }
  if (frame === "hearts") { g.font = `${Math.round(pad * 0.8)}px sans-serif`; for (let i = 0; i < 14; i++) { const t = i / 14; g.fillText("💗", pad / 2 + t * (c.width - pad), pad * 0.8); g.fillText("💗", pad / 2 + t * (c.width - pad), c.height - pad * 0.2); } }
  if (frame === "film") { g.fillStyle = "#f2e8dc"; for (let x = pad; x < c.width - pad; x += pad * 0.9) { g.fillRect(x, pad * 0.25, pad * 0.45, pad * 0.5); g.fillRect(x, c.height - pad * 0.75, pad * 0.45, pad * 0.5); } }
  if (frame === "stamp") { g.fillStyle = bg; const r = pad * 0.28; for (let x = 0; x <= c.width; x += r * 3) { g.beginPath(); g.arc(x, 0, r, 0, 7); g.arc(x, c.height, r, 0, 7); g.fill(); } for (let y = 0; y <= c.height; y += r * 3) { g.beginPath(); g.arc(0, y, r, 0, 7); g.arc(c.width, y, r, 0, 7); g.fill(); } g.fillStyle = "#c9573a"; g.font = `bold ${Math.round(w * 0.035)}px sans-serif`; g.textAlign = "right"; g.fillText(date, c.width - pad * 1.5, c.height - pad * 1.4); }
  if (frame === "none") { g.fillStyle = "rgba(255,255,255,.85)"; g.font = `bold ${Math.round(w * 0.03)}px sans-serif`; g.textAlign = "right"; g.fillText(date, w - w * 0.03, h - w * 0.03); }
  return c;
}
function jpeg(c, maxW, maxLen) {
  let cv = c;
  if (c.width > maxW) { cv = document.createElement("canvas"); cv.width = maxW; cv.height = Math.round(c.height * maxW / c.width); cv.getContext("2d").drawImage(c, 0, 0, cv.width, cv.height); }
  for (let q = 0.85; q > 0.3; q -= 0.1) { const u = cv.toDataURL("image/jpeg", q); if (u.length <= maxLen) return u; }
  return cv.toDataURL("image/jpeg", 0.3);
}
async function savePhoto() {
  if (!shot || busy) return;
  busy = true;
  try {
    const full = await S.seal(jpeg(shot, 1080, Math.floor(L.PHOTO_LIMITS.full * 0.72)));
    const thumb = await S.seal(jpeg(shot, 360, Math.floor(L.PHOTO_LIMITS.thumb * 0.72)));
    const r = await fetch(S.API + "/photos", { method: "POST", headers: { authorization: "Bearer " + (await token()), "content-type": "application/json" }, body: JSON.stringify({ who: S.me(), full, thumb }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || "api " + r.status);
    closeModal(); stopPhoto(); albumDirty = true;
    S.say("存进相册了 📷 会挂在小屋的照片墙上"); S.loadWallet(); S.poll();
    loadAlbum().catch(() => {});
  } catch (e) { S.say("没存上：" + (e.message === "too many photos today" ? "今天拍太多啦" : e.message)); }
  finally { busy = false; }
}
function downloadPhoto() {
  if (!shot) return;
  const a = document.createElement("a");
  a.href = shot.toDataURL("image/jpeg", 0.9); a.download = `小岛-${new Date().toISOString().slice(0, 10)}.jpg`;
  document.body.appendChild(a); a.click(); a.remove();
}

if (S) boot(); // 放在最后：上面的 let 都初始化完了再启动
