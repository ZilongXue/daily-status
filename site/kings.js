// 鱼王「鱼传尺素」（v92）：漂流瓶 → 信匣 → 六位鱼王（问一句、比一场、交半封信）→ 两半信合上。剧情文字和步骤表在 kingdata.js，六场对决在 king1–6.js。
// 和小岛的接口只有三个：scene3d.js 每帧调 tick()、取 spots()；life-ui.js 的 /life 里带着 king 这一段进度。
import { KINGS, STEPS, STEP_I, TODO, GOAL, TALK, LOSE, MATE_NAMES, ECHO0 } from "./kingdata.js?v=99";
import * as SND from "./kingsound.js?v=99";

const LIFE = () => window.NEST_LIFE, S = () => window.NEST_SOCIAL, R = () => window.NEST3D;
const K = () => { const s = LIFE() && LIFE().state(); return s && s.king; };
const on = () => { const k = K(); return !!(k && k.open); };
const step = () => STEPS[STEP_I[K().step]] || STEPS[0], now = (id) => on() && K().step === id; // 现在走到哪
const won = (id) => !!(K() && K().done && K().done[id]), count = () => KINGS.filter((q) => won(q.id)).length;
const other = () => S().whoName(S().me() === "her" ? "me" : "her"), waiting = () => K().step === "shuangli-duel" && K().mine && !K().echo; // 回声留好了，等对方来
const fill = (t) => t.replaceAll("{搭档}", mate || "搭档").replaceAll("{对方}", other());
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* 无痕模式 */ } } };
let mate = ""; // 搭档的名字（解密后）
let mateBox = null, playing = false;
async function readMate() { const k = K(); if (!k || !k.mate || k.mate === mateBox) return; mateBox = k.mate; try { mate = (await S().open(k.mate)) || "小西瓜"; } catch { mate = "小西瓜"; } }

/* ---------------------------------------------------------------- 样式、弹层、对话 */
let css = null;
const style = () => css ||= new Promise((ok) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "king.css?v=99"; l.onload = ok; l.onerror = ok; document.head.appendChild(l); });
async function layer(cls, html) { await style(); const d = document.createElement("div"); d.className = "kg kg-layer " + cls; d.innerHTML = html; document.body.appendChild(d); return d; }
const drop = (d, ms = 260) => { d.classList.add("bye"); setTimeout(() => d.remove(), ms); };
// 一句一句说；点一下先把这句说完，再点下一句
export async function say(lines, host) {
  const own = !host; if (own) host = await layer("talk", "");
  const w = document.createElement("div"); w.className = "kg-say"; w.innerHTML = '<div role="dialog" aria-live="polite"><b></b><span></span><i class="next"></i></div>'; host.appendChild(w);
  const nm = w.querySelector("b"), tx = w.querySelector("span"), nx = w.querySelector(".next");
  await new Promise((done) => {
    let i = -1, full = "", n = 0, id = 0;
    const next = () => { i++; if (i >= lines.length) { clearInterval(id); w.remove(); return done(); } const [who, t] = lines[i]; nm.textContent = who; nm.hidden = !who; full = [...fill(t)]; n = 0; nx.classList.remove("on"); clearInterval(id); id = setInterval(() => { n++; tx.textContent = full.slice(0, n).join(""); if (n >= full.length) { clearInterval(id); nx.classList.add("on"); } }, 32); };
    w.addEventListener("click", (e) => { e.stopPropagation(); SND.wake(); if (n < full.length) { n = full.length; clearInterval(id); tx.textContent = full.join(""); nx.classList.add("on"); } else { SND.S.tap(); next(); } });
    next();
  });
  if (own) host.remove();
}
const king = async (d, body = {}) => { const r = await LIFE().api("king", { do: d, ...body }); await LIFE().refresh(); return r; };
const oops = (e) => { const m = { "not here": "要先走到那里才行", "not yet": "前面还有一步没做完" }[e.message]; S().say(m || "没成功，网络好像不太好"); LIFE().refresh(); };
let busy = false; const once = (f) => async () => { if (busy || playing) return; busy = true; try { SND.wake(); await f(); } catch (e) { console.warn("king", e); oops(e); } finally { busy = false; } };

/* ---------------------------------------------------------------- 漂流瓶 */
const BOTTLE = `<svg viewBox="0 0 220 380" class="bt"><defs><linearGradient id="kgg" x1="0" x2="1"><stop offset="0" stop-color="#bfe9df" stop-opacity=".92"/><stop offset=".28" stop-color="#f2fffb" stop-opacity=".62"/><stop offset=".7" stop-color="#9fdccf" stop-opacity=".6"/><stop offset="1" stop-color="#6fbdb0" stop-opacity=".9"/></linearGradient><linearGradient id="kgp" x1="0" x2="1"><stop offset="0" stop-color="#efd7b0"/><stop offset=".45" stop-color="#fff6e2"/><stop offset="1" stop-color="#e2c191"/></linearGradient><linearGradient id="kgc" x1="0" x2="1"><stop offset="0" stop-color="#b98252"/><stop offset=".5" stop-color="#e0ad7a"/><stop offset="1" stop-color="#a26d42"/></linearGradient></defs>
<g class="paper"><rect x="78" y="170" width="64" height="150" rx="14" fill="url(#kgp)"/><ellipse cx="110" cy="172" rx="32" ry="10" fill="#f8e6c6"/><path d="M110 172m-20 0a20 6 0 1 0 40 0a14 4 0 1 0-28 0" fill="none" stroke="#d3ae7c" stroke-width="2.5"/><path d="M76 236q34 12 68 0v13q-34 12-68 0z" fill="#ff8fae"/><circle cx="110" cy="248" r="11" fill="#f26c92"/><circle cx="110" cy="248" r="6" fill="#ffb9cc"/></g>
<path d="M84 44h52v66c0 20 46 34 46 78v144c0 22-14 34-34 34H72c-20 0-34-12-34-34V188c0-44 46-58 46-78z" fill="url(#kgg)" stroke="#fff" stroke-width="4"/><path d="M56 196c2-26 24-38 36-52" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".9"/><path d="M56 222v84" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"/><path d="M164 214v104" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/><rect x="77" y="38" width="66" height="18" rx="9" fill="#dff6f0" stroke="#fff" stroke-width="4"/>
<g class="cork"><path d="M88 8h44l-4 44H92z" fill="url(#kgc)"/><ellipse cx="110" cy="9" rx="22" ry="7" fill="#ecc193"/><circle cx="102" cy="26" r="2" fill="#8f5f38"/><circle cx="118" cy="35" r="2.4" fill="#8f5f38"/></g></svg>`;
async function bottle(under) {
  const d = await layer("bottle", `<div class="sea"></div><button class="ki-skip">等会儿再开</button><p class="lead">今天，码头漂来一只瓶子</p><button class="bwrap" aria-label="拔开瓶塞">${BOTTLE}</button><p class="tap">点一下，拔开瓶塞</p><article class="kg-note" hidden><p>代收。</p><p>收件人住在岛上，<br>寄件人还在路上。</p><button class="kg-btn">打开木盒</button></article>`);
  if (under) under(); const go = await new Promise((ok) => { d.querySelector(".bwrap").addEventListener("click", () => ok(true), { once: true }); d.querySelector(".ki-skip").addEventListener("click", () => ok(false), { once: true }); });
  if (!go) { drop(d); S().say("瓶子先放在码头，随时可以去捞"); return; } d.querySelector(".ki-skip").remove(); SND.wake(); SND.S.cork(); d.classList.add("open"); await wait(850); SND.S.page(); SND.playTune(0, 4, { beat: 0.34 });
  d.querySelector(".kg-note").hidden = false; await new Promise((ok) => d.querySelector(".kg-btn").addEventListener("click", ok, { once: true })); SND.S.tap();
  try { await king("bottle"); } catch (e) { drop(d); throw e; } drop(d); await box(true);
}

/* ---------------------------------------------------------------- 开场：第一次打开游戏自动播（kingintro.js），瓶子直接送到面前 */
const introKey = () => "nest.king.intro." + S().me(), introSeen = () => !!(K().intro || store.get(introKey()));
async function intro(replay) {
  const k = K(), fresh = k.step === "bottle", d = document.createElement("div"); d.className = "kg kg-layer intro"; d.innerHTML = '<p class="ki-cap" aria-live="polite"></p><div class="ki-title"></div><button class="ki-skip">跳过</button>'; document.body.classList.add("king-story");
  let I = null, next = null; const kai = document.fonts && document.fonts.load;
  try {
    const [m] = await Promise.all([import("./kingintro.js?v=99"), style().then(() => (kai ? Promise.race([document.fonts.load('20px "King Kai"', "鱼传"), wait(2500)]) : 0)).catch(() => {})]);
    document.body.appendChild(d); I = await m.createIntro({ host: d, kings: KINGS.map((q) => q.id), title: "鱼传尺素", sub: "六位鱼王，六片信" });
    store.set(introKey(), "1"); if (!k.intro) LIFE().api("king_intro").catch(() => {});
    d.addEventListener("pointerdown", () => SND.wake()); d.addEventListener("click", (e) => { if (e.target.closest(".ki-skip")) I.skip(); else I.next(); });
    if (window.NEST_VIEW && window.NEST_VIEW.closeSheet && window.NEST_VIEW.immersive()) window.NEST_VIEW.closeSheet();
    // 浪盖住屏幕以后小岛先停着；天亮、退潮之前把瓶子那一页垫在下面
    await I.play({ onCover: () => R().takeover(() => {}), onRise: () => { R().takeover(null); d.querySelector(".ki-skip").hidden = true; if (fresh) next = new Promise((ok, no) => { bottle(() => {}).then(ok, no); }); } });
  } catch (e) { console.warn("king intro", e); } finally { R().takeover(null); if (I) I.dispose(); d.remove(); document.body.classList.remove("king-story"); }
  if (next) await next; else if (!replay && !fresh && K().step !== "done") await box();
}
// 什么时候能自动播：在游戏画面里、小岛已经画好、没有公告和别的弹窗、没在钓鱼或对决
const calm = () => !busy && !playing && !document.hidden && !window.NEST_NEWS_BUSY && window.NEST_VIEW && window.NEST_VIEW.immersive() && !document.querySelector(".scene.rising, .scene.loading3d, .news-ov, .kg-layer, .l-modal:not([hidden]), .l-photo:not([hidden])") && !(R().fishBusy && R().fishBusy()) && document.body.classList.contains("sheet-closed");
let waitingIntro = false;
async function autoIntro() {
  if (waitingIntro || !on() || K().step === "done" || introSeen() || !R() || !R().lifeReady) return; waitingIntro = true; await R().lifeReady; let n = 0;
  while (!introSeen()) { n = calm() ? n + 1 : 0; if (n > 2) return playIntro(); await wait(600); } // 一次打开最多自动播一回
}

/* ---------------------------------------------------------------- 信匣 */
const SCALE = '<svg viewBox="0 0 40 44"><path d="M20 2C32 6 38 16 36 28 33 38 26 42 20 42S7 38 4 28C2 16 8 6 20 2z" fill="#9fdb93" stroke="#fff" stroke-width="2.5"/><path d="M9 17l5 4 6-5 6 5 5-4M7 28l7 4 6-5 6 5 7-4" fill="none" stroke="#2f7a46" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// 带我过去：同一座岛上走过去；隔着海就直接坐船，到了接着走
const SPOT = { bottle: "king:bottle", tea: "isle:native:tanuki", duel: "king:mouth", hulu: "isle:native:polarbear", "hulu-duel": "king:ice", laogui: "king:turtle", "laogui-duel": "king:pool", huoshao: "isle:native:parrot", "huoshao-duel": "king:lake", shierzhang: "king:gull", "shierzhang-duel": "king:dock", shuangli: "king:turtle", "shuangli-duel": "king:dock" };
const ISLE = { sakura: "樱花岛", snow: "雪岛", volcano: "火山岛" };
async function walk() {
  const k = K(), w = k && !waiting() && SPOT[k.step]; if (!w || playing || walk.on) return; walk.on = true; SND.wake(); SND.S.tap();
  try { const at = R().isle(), to = step().at === "home" ? null : step().at; if (at !== to) { if (at) await LIFE().travel("home"); if (to) await LIFE().travel(to); await wait(300); } for (let i = 0; i < 24 && !R().spots().some((q) => q.id === w); i++) await wait(150); R().goSpot(w); } finally { walk.on = false; }
}
async function box(fresh) {
  const k = K(); if (!k) return; await readMate(); const q = step(), done = k.step === "done", t = TODO[k.step], n = count(), N = ["", "一", "两", "三", "四", "五", "六"], here = R().isle() || "home";
  const d = await layer("box", `<div class="bx" role="dialog" aria-label="信匣"><button class="x" aria-label="关上信匣">✕</button><h2>鱼传尺素</h2><p class="sub">${done ? "六片信，都在这里了" : `第${N[q.ch + 1]}章，${n ? `六片信找到${N[n]}片` : "六格都还空着"}`}</p>
    <div class="slots">${KINGS.map((w, i) => { const got = won(w.id), live = !got && i === q.ch && k.step !== "bottle", m = `-webkit-mask-image:url(king/${w.id}.webp);mask-image:url(king/${w.id}.webp)`; return `<button class="sl ${got ? "got" : live ? "live" : ""}" data-i="${i}" ${got ? "" : "disabled"}>${got ? `<img src="king/${w.id}.webp" alt=""><b>${w.name}</b><i class="seal">${SCALE}</i>` : `<span class="sil" style="${m}"></span><b>${live ? w.name : "？"}</b>`}</button>`; }).join("")}</div>
    <div class="clue">${done ? '<p class="c">信合上了，灯塔也亮着。</p><button class="kg-btn" data-a="full">再读整封信</button><p class="q">点上面的鱼王，可以再去找它玩。</p>'
      : waiting() ? `<p class="c">你的回声已经留在线上了。</p><p class="q">等${esc(other())}来拉另一头，两半信就合上。</p>`
      : `${t.who ? `<b>${t.who}说</b>` : ""}<p>${esc(fill(t.text))}</p><button class="kg-btn go" data-a="go">${here === q.at ? "现在过去" : q.at === "home" ? "坐船回家" : "坐船去" + ISLE[q.at]}</button>`}<button class="re" data-a="intro">重看开场</button></div></div>`);
  if (fresh) d.classList.add("fresh"); SND.S.page();
  return new Promise((ok) => d.addEventListener("click", (e) => {
    const a = e.target.closest("[data-a]"), i = e.target.closest("[data-i]");
    if (a && a.dataset.a === "go") { SND.S.tap(); drop(d); ok(); walk(); return; }
    if (a && a.dataset.a === "intro") { SND.S.tap(); drop(d); ok(intro(true)); return; }
    if (a && a.dataset.a === "full") { drop(d); ok(fullLetter(false)); return; }
    if (i && won(KINGS[i.dataset.i].id)) { SND.S.tap(); drop(d); ok(letterCard(+i.dataset.i)); return; }
    if (e.target === d || e.target.closest(".x")) { SND.S.page(); drop(d); ok(); }
  }));
}
// 半封信：第一次拿到（r 是奖励），或者从信匣里翻出来看
const gains = (r) => [`⭐ +${r.stars}`, ...Object.entries(r.items || {}).map(([x, n]) => { const q = LIFE().itemInfo(x); return q ? `${q.emoji || ""} ${q.name} ×${n}` : ""; }).filter(Boolean)].join("　");
async function letterCard(i, r) {
  const w = KINGS[i], d = await layer("letter", `<div class="glow"></div><article class="pc"><p>${esc(w.left)}</p><img src="king/${w.id}.webp" alt=""></article><p class="l1">${!r ? `${w.name}送来的半封信` : i ? "又找到半封信" : "这是从中间撕开的半封信"}</p>${r && r.stars ? `<p class="l2">${gains(r)}</p>` : ""}<button class="kg-btn" data-a="ok">放进信匣</button>${r ? "" : `<button class="ghost" data-a="again">再去找${w.name}玩</button>`}`);
  SND.playTune(Math.min(i * 6, 30), Math.min(i * 6, 30) + 6, { beat: 0.34 });
  const a = await new Promise((ok) => d.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) ok(b.dataset.a); })); SND.S.page(); drop(d); if (r) return;
  if (a === "again") setTimeout(() => { busy = false; once(() => duel(w.id))(); }, 0); else return box();
}
// 两半信合上：右半边一句一句亮起来，六段旋律第一次连成完整的一首
async function fullLetter(first) {
  const d = await layer("letter full", `<div class="glow"></div><article class="fl">${KINGS.map((w) => `<p><span>${esc(w.left)}<em>，</em></span><span class="r">${esc(w.right.slice(1))}</span></p>`).join("")}<i class="tear"></i></article><button class="kg-btn" ${first ? 'style="visibility:hidden"' : ""}>${first ? "收好这封信" : "放回信匣"}</button>`);
  const L = [...d.querySelectorAll(".r")], b = d.querySelector(".kg-btn");
  if (first) { await wait(900); d.querySelector(".fl").classList.add("join"); SND.S.brush(0); await wait(900); SND.playTune(0, 36, { beat: 0.3 }); for (const x of L) { x.classList.add("on"); x.parentNode.classList.add("on"); await wait(1800); } b.style.visibility = ""; } else { L.forEach((x) => { x.classList.add("on"); x.parentNode.classList.add("on"); }); d.querySelector(".fl").classList.add("join"); SND.playTune(0, 36, { beat: 0.3 }); }
  await new Promise((ok) => b.addEventListener("click", ok, { once: true })); SND.S.page(); drop(d); if (!first) return box();
}

/* ---------------------------------------------------------------- 狸猫茶师：说清楚怎么钓，借搭档，起名字 */
const tea = once(async () => { await say(TALK.tea); if (await nameMate()) { SND.playTune(0, 4); S().say(`${mate}准备好了，去溪口吧`); } });
// 其他几位：听完就往下走一步
const talk = (id) => once(async () => { await say(TALK[id]); await king(id); SND.playTune(12, 16); S().say(fill(GOAL[K().step])); });
async function nameMate() {
  const d = await layer("name", `<div class="nm"><h3>给搭档起个名字</h3><p>这条香鱼胆子不小，愿意跟你去会会溪口那一位。</p><input maxlength="6" placeholder="小西瓜" aria-label="搭档的名字" autocomplete="off"><div class="sg">${MATE_NAMES.map((n) => `<button type="button">${n}</button>`).join("")}</div><button class="kg-btn">就叫这个</button></div>`);
  const f = d.querySelector(".nm"), i = f.querySelector("input"); f.querySelector(".sg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { i.value = b.textContent; SND.S.tap(); } });
  const name = await new Promise((ok) => { const go = () => ok((i.value.trim() || i.placeholder).slice(0, 6)); f.querySelector(".kg-btn").addEventListener("click", go); i.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); go(); } }); d.addEventListener("click", (e) => { if (e.target === d) ok(null); }); });
  if (!name) { drop(d); return false; }
  try { await king("tea", { box: await S().seal(name) }); } finally { drop(d); } mate = name; SND.S.bubble(3); return true;
}

/* ---------------------------------------------------------------- 对决 */
const VEIL = { niannian: "{搭档}下水了", hulu: "冰灯点上了", laogui: "嘘，坐下来听", huoshao: "湖面在冒泡", shierzhang: "龙珠亮起来了", shuangli: "牵好你这一头" };
// 再玩一次时，赢了以后说的话
const BYE = { niannian: [["年年", "还是你厉害。信早就给你了，这个泡泡送你玩。"]], hulu: [["呼噜", "嗯……这次睡得真香。下回还给我点灯。"]], laogui: [["老归", "月亮圆的时候，再来陪我走走。"]], huoshao: [["火烧云", "礼数一点没忘，好！"]], shierzhang: [["十二丈", "这一段比上次还好看！"]], shuangli: [["来来", "还是你拉得稳。"], ["回回", "稳。"]] };
let hero = null; const getHero = async () => (hero ||= { model: (await R().kit().hero()).model }); // 自己的小人，只做一次
async function duel(id) {
  if (playing) return; playing = true; await readMate(); const ix = KINGS.findIndex((q) => q.id === id), sid = STEPS.find((q) => q.ch === ix && q.duel).id, replay = won(id), k0 = K(), final = id === "shuangli" && (!!k0.echo || replay);
  const veil = await layer("veil", `<p>${esc(fill(VEIL[id]))}</p>`), ui = document.createElement("div"); ui.className = "k1 kg"; let D = null, r = { win: false }; const tk = "nest.king.taught." + id;
  try {
    await wait(320); const [{ createDuel }, me] = await Promise.all([import(`./king${ix + 1}.js?v=99`), ix > 0 && ix < 4 ? getHero() : null, document.fonts && document.fonts.load ? Promise.race([document.fonts.load('20px "King Kai"', "年年"), wait(1500)]).catch(() => {}) : 0]);
    if (window.NEST_VIEW && window.NEST_VIEW.closeSheet && window.NEST_VIEW.immersive()) window.NEST_VIEW.closeSheet();
    document.body.classList.add("king-on"); document.body.appendChild(ui); await wait(60); dispatchEvent(new Event("resize")); await wait(60);
    r = await new Promise((ok, no) => {
      try {
        D = createDuel({ renderer: R().kit().renderer, ui, hero: me, easy: S().me() === "her", name: mate || "搭档", other: other(), tries: replay ? 1 : k0.tries || 0, first: !store.get(tk), echo: k0.echo, final, half: TALK.half, say: (l) => say(l, ui), meet: replay ? TALK.again[id] : TALK.meet[id], winTalk: replay ? BYE[id] : TALK.win[id], lose: LOSE[id].map(fill), onTry: () => { if (!replay) LIFE().api("king_try").catch(() => {}); store.set(tk, "1"); }, onEnd: ok });
        if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__king1 = D; // 本地测试用
      } catch (e) { no(e); return; }
      D.warm().then(() => { let bad = 0; R().takeover((dt) => { try { D.frame(dt); bad = 0; } catch (e) { if (++bad > 3) no(e); } }); D.start(); drop(veil, 500); }, no);
    });
    if (r.win) store.set(tk, "1");
  } catch (e) { console.warn("king duel", e); S().say("水下的画面没打开，等会儿再试一次"); }
  const out = await layer("veil in", ""); await wait(380);
  R().takeover(null); if (D) D.dispose(); ui.remove(); veil.remove(); document.body.classList.remove("king-on"); dispatchEvent(new Event("resize")); playing = false;
  const more = { ...(id === "shuangli" && r.win ? { echo: r.echo || ECHO0 } : {}), ...(r.dance ? { dance: r.dance } : {}) };
  if (!r.win || replay) { drop(out, 500); if (r.win && (more.echo || more.dance)) king(sid, more).catch(() => {}); return; }
  let j = null; for (let i = 0; i < 4 && !j; i++) { try { j = await king(sid, more); } catch (e) { if (i === 3) { store.set("nest.king.won", JSON.stringify([sid, more])); S().say("信收好了，联网以后会补记上"); } else await wait(900 * (i + 1)); } } // 好不容易赢了，网络抖一下也不能白打
  if (j && j.half) { drop(out, 500); S().burst && S().burst(); S().say(`回声留好了，等${other()}来拉另一头`); return; }
  S().loadWallet && S().loadWallet(); const L = ix === 5 ? fullLetter(true) : letterCard(ix, j || {}); drop(out, 500); await L;
  if (ix === 5) { await say(TALK.truth); S().burst && S().burst(); S().say("信纸的背面还空着，留给你们"); } else { await box(); S().burst && S().burst(); if (!ix) S().say(`${mate}住进了锦鲤池，有空去看看它`); }
}

/* ---------------------------------------------------------------- 岛上的东西：瓶子、冒出来的香气和光、水潭边的龟爷爷、码头的灯笼 */
const P = { home: null, isle: null }; let T3 = null, parts = null;
const loadKit = () => parts ||= Promise.all([import("three"), import("./fishv2.js?v=99"), import("./fishlooks.js?v=99"), import("./fish3d.js?v=99"), import("./critters3d.js?v=99"), import("./island3d.js?v=99")]).then((m) => { T3 = m; });
function near(nav, x, z) { let best = null, bd = 9; for (let r = 0; r <= 1.4 && !best; r += 0.12) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; if (nav.walkable(px, pz)) { const d = r; if (d < bd) { bd = d; best = [px, pz]; } } } const q = best || [x, z]; return { x: q[0], y: nav.groundY(q[0], q[1]) || 0, z: q[1] }; }
const MOUTH = [-3.4, 3.7], WATER = [-2.85, 3.95]; // 溪口：站的地方、水面冒香气的地方
function buildBottle(k) {
  const [THREE] = T3, g = new THREE.Group(), glass = new THREE.MeshToonMaterial({ color: 0x8fdcc8, transparent: true, opacity: 0.6, depthWrite: false });
  const prof = [[0, 0], [0.085, 0], [0.1, 0.02], [0.1, 0.2], [0.085, 0.25], [0.04, 0.3], [0.036, 0.37], [0.046, 0.375], [0.046, 0.395]].map(([a, b]) => new THREE.Vector2(a, b));
  const b = new THREE.Mesh(new THREE.LatheGeometry(prof, 22), glass), c = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.07, 14), k.toon(0xc98f5c)), p = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.19, 14), k.toon(0xfff0d0)), r = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.03, 14), k.toon(0xff7f9f)); c.position.y = 0.41; p.position.y = 0.115; r.position.y = 0.12;
  const v = new THREE.Group(); v.add(p, r, c, b); v.position.y = -0.16; const tilt = new THREE.Group(); tilt.add(v); g.add(tilt); g.scale.setScalar(1.9); const gl = k.glowSprite(0xffd58a, 1.9); gl.renderOrder = -1; gl.position.y = 0.05; g.add(gl); g.traverse((m) => { m.raycast = () => {}; m.userData.dynamic = true; m.userData.noShadow = true; });
  const beam = k.glowSprite(0xffe3a0, 1); beam.scale.set(0.75, 4.2, 1); beam.position.y = 1.5; g.add(beam); const up = Array.from({ length: 7 }, (_, i) => { const s = k.glowSprite(0xffe08a, 0.16); s.userData.p = i / 7; g.add(s); return s; });
  const D = k.DOCK, side = new THREE.Vector3(D.dir.z, 0, -D.dir.x); if (side.x + side.z < 0) side.negate(); const at = D.tip.clone().addScaledVector(D.dir, -2.55); g.position.copy(at).addScaledVector(D.dir, 0.32).addScaledVector(side, 0.9).setY(k.SEA_Y); k.world.add(g);
  return { g, tilt, gl, beam, up, at: at.clone().setY(0), y: k.SEA_Y };
}
const quiet = (g) => { g.traverse((m) => { m.raycast = () => {}; m.userData.dynamic = true; m.userData.noShadow = true; }); return g; };
// 水面上冒的一小股香气 / 光：告诉你鱼王就在这里
function puffs(kit, root, x, y, z, cols) {
  const L = Array.from({ length: 13 }, (_, i) => { const s = kit.glowSprite(cols[i % 3 ? 0 : 1], 0.34); s.material.blending = T3[0].NormalBlending; s.renderOrder = 6; root.add(quiet(s)); return s; });
  return (t, show) => L.forEach((p, i) => { p.visible = show; if (!show) return; const u = (t * 0.16 + i / 13) % 1, a = i * 2.4 + t * 0.25; p.position.set(x + Math.cos(a) * (0.16 + u * 0.3), y + 0.08 + u * 1.05, z + Math.sin(a) * (0.16 + u * 0.22)); p.scale.setScalar(0.16 + u * 0.34); p.material.opacity = Math.sin(u * 3.14) * 0.78; });
}
const fishy = (kit, root, look, s) => { const f = T3[1].buildFishV2(look, { toon: kit.toon, lod: "lo" }), g = new T3[0].Group(); f.root.scale.setScalar(s); g.add(f.root); g.visible = false; quiet(g); root.add(g); return { f, g }; };
const circle = (q, t, x, y, z, a, rx, rz) => { q.g.position.set(x + Math.cos(a) * rx, y + Math.sin(t * 0.9 + rx) * 0.012, z + Math.sin(a) * rz); q.g.rotation.y = -Math.atan2(Math.cos(a) * rz, -Math.sin(a) * rx); T3[3].swim(q.f, t, 0.8); };
function npc(kit, id, x, z, look) { const v = T3[4].buildVisitor(id, { toon: kit.toon, outlined: kit.outlined }); const q = near(kit.nav, x, z); v.root.position.set(x, q.y, z); v.root.rotation.y = Math.atan2(look.x - x, look.z - z); quiet(v.root); v.root.visible = false; kit.world.add(v.root); return v; }
function buildHome(kit) {
  const [THREE] = T3, W = kit.world, { POOL } = T3[5], D = kit.DOCK, side = new THREE.Vector3(D.dir.z, 0, -D.dir.x); if (side.x + side.z < 0) side.negate();
  const on3 = (b, a) => { const v = D.tip.clone().addScaledVector(D.dir, -b).addScaledVector(side, a), q = near(kit.nav, v.x, v.z); return new THREE.Vector3(q.x, q.y, q.z); }, h = { bottle: null };
  const a = near(kit.nav, POOL.x + 0.35, POOL.z + 1.05); h.pool = new THREE.Vector3(a.x, a.y, a.z); const b = near(kit.nav, a.x - 0.72, a.z + 0.12); h.turtle = npc(kit, "tortoise", b.x, b.z, h.pool); h.turtle.root.scale.setScalar(1.35);
  h.dock = on3(0.15, 0); h.talk = on3(2.85, 0); const g = D.tip.clone().addScaledVector(D.dir, -2.75).addScaledVector(side, 0.6); h.gull = npc(kit, "gull", g.x, g.z, h.talk.clone().addScaledVector(D.dir, 0.8));
  { const y = h.talk.y + 0.3, pile = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, y - kit.SEA_Y + 0.9, 12), kit.toon(0x8a6446)), top = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.05, 12), kit.toon(0xc79a6c)); pile.position.y = -(y - kit.SEA_Y + 0.9) / 2; h.pile = new THREE.Group(); h.pile.add(pile, top); h.pile.position.set(g.x, y, g.z); quiet(h.pile); W.add(h.pile); h.gull.root.position.y = y + 0.025; } // 海鸥船长站在木桩上
  h.pp = puffs(kit, W, POOL.x, -0.1, POOL.z, [0xfff2c0, 0xcfe2ff]); const o = D.tip.clone().addScaledVector(D.dir, 0.9); h.dp = puffs(kit, W, o.x, kit.SEA_Y, o.z, [0xffb070, 0xff8f86]);
  // 灯笼串：两根竹竿、一条绳、七只灯笼（实例化，只多四次绘制）
  const G = (h.lan = new THREE.Group()), A = D.tip.clone().addScaledVector(D.dir, -0.25).addScaledVector(side, -0.62).setY(1.75), B = D.tip.clone().addScaledVector(D.dir, -3.6).addScaledVector(side, -0.62).setY(1.75), at = (u) => A.clone().lerp(B, u).setY(1.75 - 0.42 * 4 * u * (1 - u)), pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.036, 2.5, 8), kit.toon(0x9cc06a), 2), M = new THREE.Matrix4();
  [A, B].forEach((p, i) => pole.setMatrixAt(i, M.makeTranslation(p.x, 0.52, p.z))); const rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => at(i / 11))), 24, 0.01, 5), kit.toon(0x8a5a3b)); const N = 7, ball = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 18, 12), (h.lm = kit.toon(0xff5a48, { emissive: 0xff3a1c, emissiveIntensity: 0.45 })), N), cap = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.035, 12), kit.toon(0xffcf5a), N * 2); h.lg = [];
  for (let i = 0; i < N; i++) { const p = at((i + 0.5) / N); ball.setMatrixAt(i, M.makeScale(1, 0.84, 1).setPosition(p.x, p.y - 0.17, p.z)); cap.setMatrixAt(i * 2, M.makeTranslation(p.x, p.y - 0.045, p.z)); cap.setMatrixAt(i * 2 + 1, M.makeTranslation(p.x, p.y - 0.295, p.z)); const q = kit.glowSprite(0xff9a50, 0.75); q.position.set(p.x, p.y - 0.17, p.z); G.add(q); h.lg.push(q); }
  for (const m of [pole, ball, cap]) { m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; } G.add(pole, rope, ball, cap); quiet(G); G.visible = false; W.add(G);
  // 十二丈还在海面上跳对方（或者自己）画的那一段
  h.dance = Array.from({ length: 18 }, (_, i) => { const q = kit.glowSprite(i ? 0xffb060 : 0xfff0b0, i ? 0.62 - i * 0.022 : 0.95); q.visible = false; q.renderOrder = 6; W.add(quiet(q)); return q; }); h.sea = (x, y) => D.tip.clone().addScaledVector(D.dir, 1.3 + y * 2.6).addScaledVector(side, x * 2).setY(kit.SEA_Y + 0.3);
  h.koi = [T3[2].LOOKS.koi, T3[2].LOOKS.goldkoi].map((l) => fishy(kit, W, l, 0.42)); h.pc = [POOL.x, POOL.z]; return h;
}
function buildIsle(kit, kind) {
  const [THREE, , { LOOKS }] = T3, { root, nav } = kit.isle, v = (q) => new THREE.Vector3(q.x, q.y, q.z), o = { root, kind };
  if (kind === "sakura") { const q = near(nav, ...MOUTH); o.at = v(q); o.puff = puffs(kit, root, WATER[0], Math.min(q.y, 0) - 0.02, WATER[1], [0xb9f08e, 0xffc2d2]); o.mate = fishy(kit, root, LOOKS.streamer, 0.62); }
  else { const w = R().spots().find((q) => q.id === (kind === "snow" ? "isle:fish" : "isle:spring")); if (!w) return null; const c = kind === "snow" && kit.isle.bob ? kit.isle.bob : w; const q = near(nav, w.x + 0.42, w.z + 0.3); o.at = v(q); const k = kind === "snow" ? [0xffffff, 0x9fd8ff] : [0xffb066, 0xffe08a]; o.puff = puffs(kit, root, c.x, (c.y || 0) + 0.02, c.z, k); }
  return o;
}
const between = (a, b) => { const i = STEP_I[K().step]; return i >= STEP_I[a] && i <= STEP_I[b]; };
function tick(t, dt) {
  if (!on() || playing) return; const k = K(), kind = R().isle(), kit = R().kit(); if (!T3) { loadKit(); return; }
  if (!kind) {
    if (kit.isle || !kit.nav.ready()) return; const h = (P.home ||= buildHome(kit)); if (k.step === "bottle" && !h.bottle) h.bottle = buildBottle(kit);
    const b = h.bottle; if (b) { b.g.visible = k.step === "bottle"; if (b.g.visible) { b.g.position.y = b.y + Math.sin(t * 1.5) * 0.04; b.tilt.rotation.set(0.35 + Math.sin(t * 1.1) * 0.12, t * 0.15, 0.3 + Math.sin(t * 1.35) * 0.14); b.gl.material.opacity = 0.26 + 0.14 * Math.sin(t * 2.4); b.beam.material.opacity = 0.34 + 0.12 * Math.sin(t * 1.7); for (const s of b.up) { const u = (t * 0.22 + s.userData.p) % 1, a = s.userData.p * 25 + t * 0.5; s.position.set(Math.cos(a) * 0.2, 0.1 + u * 1.9, Math.sin(a) * 0.2); s.material.opacity = Math.sin(u * 3.14) * 0.95; } } }
    for (const [v, s] of [[h.turtle, between("laogui", "laogui-duel") || between("shuangli", "shuangli-duel")], [h.gull, between("shierzhang", "shierzhang-duel")]]) { v.root.visible = s; if (s) v.update(t, dt, "idle"); } h.pile.visible = h.gull.root.visible;
    h.pp(t, now("laogui-duel")); h.dp(t, now("shierzhang-duel") || (now("shuangli-duel") && !waiting()));
    h.lan.visible = STEP_I[k.step] >= STEP_I["shierzhang-duel"]; if (h.lan.visible) h.lg.forEach((q, i) => { q.material.opacity = 0.5 + 0.12 * Math.sin(t * 2 + i); });
    const L = won("shierzhang") && k.dance && k.dance.length > 5 ? k.dance : null; h.dance.forEach((q, i) => { q.visible = !!L; if (!L) return; const n = L.length, u = ((t * 2.2 - i * 0.42) % n + n) % n, j = u | 0, f = u - j, a = L[j], c = L[(j + 1) % n]; q.position.copy(h.sea(a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f)); q.material.opacity = 0.5 - i * 0.026; });
    h.koi.forEach((q, i) => { q.g.visible = k.step === "done"; if (q.g.visible) circle(q, t, h.pc[0], -0.1, h.pc[1], t * 0.5 + i * Math.PI, 0.3, 0.26); });
  } else {
    if (!kit.isle || !kit.isle.nav.ready()) return; if (!P.isle || P.isle.root !== kit.isle.root) P.isle = buildIsle(kit, kind); const s = P.isle; if (!s) return;
    s.puff(t, kind === "sakura" ? k.step !== "bottle" : now(kind === "snow" ? "hulu-duel" : "huoshao-duel"));
    if (s.mate) { s.mate.g.visible = won("niannian"); if (s.mate.g.visible) circle(s.mate, t, -1.05, -0.13, 0.22, t * 0.42, 0.62, 0.36); }
  }
}
const fight = Object.fromEntries(KINGS.map((q) => [q.id, once(() => duel(q.id))])), hear = { laogui: talk("laogui"), shierzhang: talk("shierzhang"), shuangli: talk("shuangli") };
function spots(kind) {
  if (!on() || !T3) return []; const L = [], h = P.home, s = P.isle, add = (id, at, r, label, use) => L.push({ id, at, r, label, use });
  if (kind === "home" && h) {
    if (now("bottle") && h.bottle) add("king:bottle", h.bottle.at, 0.85, "🍾 捞起漂流瓶", once(() => bottle()));
    for (const id of ["laogui", "shuangli"]) if (now(id)) add("king:turtle", h.pool, 1, "💌 听龟爷爷说", hear[id]);
    if (now("shierzhang")) add("king:gull", h.talk, 1, "💌 找海鸥船长", hear.shierzhang);
    if (now("laogui-duel")) add("king:pool", h.pool, 1, "🌕 坐下来听漂", fight.laogui);
    if (now("shierzhang-duel")) add("king:dock", h.dock, 0.8, "🏮 举起龙珠", fight.shierzhang);
    if (now("shuangli-duel") && !waiting()) add("king:dock", h.dock, 0.8, "🪢 牵起同心线", fight.shuangli);
  } else if (s && s.kind === kind && s.root === (R().kit().isle || {}).root) {
    if (kind === "sakura" && (now("duel") || won("niannian"))) add("king:mouth", s.at, 0.9, now("duel") ? `🐟 带${mate || "搭档"}去会年年` : "🐟 再找年年玩", fight.niannian);
    if (now("hulu-duel") && kind === "snow") add("king:ice", s.at, 0.9, "🏮 放冰灯，叫醒呼噜", fight.hulu);
    if (now("huoshao-duel") && kind === "volcano") add("king:lake", s.at, 1, "🔥 去会火烧云", fight.huoshao);
  }
  return L;
}
// 轮到这位岛民的时候，信匣的事排在第一个按钮
const ask = (isle, id, step, f) => { window.NEST_ACTIONS = window.NEST_ACTIONS || {}; window.NEST_ACTIONS["isle:native:" + id] = () => (now(step) ? [{ label: "💌 给它看信匣", use: f }, { label: "💬 聊点别的", use: () => dispatchEvent(new CustomEvent("nest:isle", { detail: { isle, act: "native", id } })) }] : null); };
ask("sakura", "tanuki", "tea", tea); ask("snow", "polarbear", "hulu", talk("hulu")); ask("volcano", "parrot", "huoshao", talk("huoshao"));

/* ---------------------------------------------------------------- 入口：右上角 💌、手机里的图标 */
const openBox = once(() => (K().step === "bottle" ? (introSeen() ? bottle() : intro()) : box())), playIntro = once(() => intro());
let seen = store.get("nest.king.seen") || "";
function entry() {
  if (!on()) return; const k = K(), sig = k.step; if (k.mate && k.mate !== mateBox) readMate().then(entry);
  const hud = document.querySelector(".game-hud"); let b = document.getElementById("kg-hud");
  if (hud && !b) { b = document.createElement("button"); b.type = "button"; b.id = "kg-hud"; b.textContent = "💌"; b.title = "信匣"; b.setAttribute("aria-label", "信匣"); hud.appendChild(b); b.addEventListener("click", () => { seen = b.dataset.sig; store.set("nest.king.seen", seen); b.classList.remove("dot"); openBox(); }); style(); }
  if (b) { b.dataset.sig = sig; b.classList.toggle("dot", seen !== sig && k.step !== "done"); }
  let g = document.getElementById("kg-goal"); if (hud && !g) { g = document.createElement("button"); g.type = "button"; g.id = "kg-goal"; g.addEventListener("click", walk); hud.appendChild(g); style(); }
  if (g) { const w8 = waiting(), t = w8 ? "等{对方}来拉另一头" : GOAL[k.step]; g.hidden = !t; g.classList.toggle("wait", w8); if (t) g.innerHTML = `<i>${k.step === "bottle" ? "🍾" : step().duel ? "🐟" : "💌"}</i><span>${esc(fill(t))}</span><b>过去</b>`; }
  // 手机桌面上的「鱼王」：和别的图标排在一起，角上写着找到几位，点开就是信匣
  const ex = document.querySelector('#tabs [data-ph="exit"]'); let a = document.getElementById("kg-app");
  if (ex && !a) { a = document.createElement("button"); a.type = "button"; a.id = "kg-app"; a.dataset.ph = "king"; a.innerHTML = '<span class="ai"><img src="king/niannian.webp" alt=""></span><span class="al">鱼王</span><i></i>'; a.addEventListener("click", (e) => { e.stopPropagation(); if (window.NEST_VIEW && window.NEST_VIEW.closeSheet) window.NEST_VIEW.closeSheet(); openBox(); }); ex.before(a); style(); }
  if (a) a.lastElementChild.textContent = k.step === "done" ? "✓" : count() + "/6";
  autoIntro();
  const w = store.get("nest.king.won"); if (w) { let a = null; try { a = JSON.parse(w); } catch { /* 坏了就算了 */ } store.set("nest.king.won", ""); if (a && a[0] === k.step) king(a[0], a[1]).catch(() => store.set("nest.king.won", w)); }
}
addEventListener("nest:life", entry); setTimeout(entry, 3000);
window.NEST_KINGS = { intro: playIntro, tick, spots, box: openBox, duel: (id) => fight[id || "niannian"](), say };
