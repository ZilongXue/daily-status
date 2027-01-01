// 页面流程：开场 → 信 → 清单 → 组队；清单起，岛上藏着一个玻璃球（彩蛋）。
// 文案全在加密的 a.bin 里，钥匙在链接 # 后面（浏览器不会把 # 后面的内容发给服务器）。
import { createStage } from "./stage.js";
import { sound } from "./sound.js";
const $ = (s, r = document) => r.querySelector(s), ui = $("#ui"), body = document.body, te = new TextEncoder(), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 隐私模式 */ } } };
const PAW = '<svg viewBox="0 0 96 96" aria-hidden="true"><g fill="currentColor"><ellipse cx="48" cy="62" rx="20" ry="16"/><ellipse cx="22" cy="42" rx="8" ry="11" transform="rotate(-23 22 42)"/><ellipse cx="39" cy="27" rx="8" ry="12" transform="rotate(-6 39 27)"/><ellipse cx="58" cy="27" rx="8" ry="12" transform="rotate(6 58 27)"/><ellipse cx="75" cy="42" rx="8" ry="11" transform="rotate(23 75 42)"/></g></svg>';
// 趴在信纸上沿偷看的小猫
const PEEK = '<svg class="peek" viewBox="0 0 92 58" aria-hidden="true"><g class="head"><path d="M16 30 L15 7 Q16 3 20 6 L34 16 Z M76 30 L77 7 Q76 3 72 6 L58 16 Z" fill="#f2cf9f"/><path d="M19 22 L19 11 L28 17 Z M73 22 L73 11 L64 17 Z" fill="#ff9fb0"/><path d="M12 62 Q8 14 46 13 Q84 14 80 62 Z" fill="#fff3dd"/><path d="M40 13 Q46 27 52 13 Z" fill="#f2cf9f"/><g class="lid" fill="#4a2f3b"><ellipse cx="31" cy="36" rx="5" ry="6.4"/><ellipse cx="61" cy="36" rx="5" ry="6.4"/><circle cx="33" cy="33.5" r="1.9" fill="#fff"/><circle cx="63" cy="33.5" r="1.9" fill="#fff"/></g><ellipse cx="22" cy="45" rx="5.5" ry="3.2" fill="#ffb3bd"/><ellipse cx="70" cy="45" rx="5.5" ry="3.2" fill="#ffb3bd"/><path d="M43.6 42 h4.8 l-2.4 2.8 z" fill="#e8788a"/></g><g fill="#fff8ea" stroke="#eccfae" stroke-width="1.2"><path d="M13 58 V50 Q13 43 21 43 Q29 43 29 50 V58 Z M63 58 V50 Q63 43 71 43 Q79 43 79 50 V58 Z"/><path d="M19 52 v5 M23 52 v5 M69 52 v5 M73 52 v5" fill="none"/></g></svg>';
const el = (html) => { const d = document.createElement("template"); d.innerHTML = html.trim(); return d.content.firstElementChild; }, txt = (n, s) => { n.textContent = s; return n; };
const chars = (s) => window.Intl && Intl.Segmenter ? [...new Intl.Segmenter("zh", { granularity: "grapheme" }).segment(s)].map((x) => x.segment) : s.match(/❤️|[\uD800-\uDBFF][\uDC00-\uDFFF]|[^]/g);

/* ------------------------------------------------ 3D：慢慢加载，没好之前 / 起不来时页面照常能看 */
let S = null, lastBeat = "open", lastPad = {}, pendingLanterns = 0;
const wide = () => innerWidth > innerHeight && innerWidth >= 700;
const stage = {
  beat(n, o) { lastBeat = n; if (S) S.beat(n, o); }, pad(n) { lastPad = n; if (S) S.pad(padOf(n)); },
  lantern(settled) { if (S) S.lantern(settled); else pendingLanterns++; }, loud() { S && S.loud(); }, quietMini() { S && S.quietMini(); }, tap(x, y) { return S ? S.tap(x, y) : null; },
};
const padOf = (n) => { const w = wide(), sheet = w ? { r: Math.min(0.48, (Math.min(innerWidth * 0.44, 560) + innerWidth * 0.04) / innerWidth) } : null;
  return { open: { t: w ? 0.44 : 0.47, b: 0.13 }, letter: sheet || { b: 0.52, t: 0.03 }, list: sheet || { b: 0.66 }, end: { b: w ? 0.5 : 0.46, t: 0.04 }, ok: { b: w ? 0.42 : 0.34 }, egg: { b: 0.26, t: 0.03 } }[n] || {}; };
addEventListener("resize", () => stage.pad(lastPad));
async function loadStage() {
  try {
    if (/[?&]flat/.test(location.search)) throw new Error("flat");
    const probe = document.createElement("canvas").getContext("webgl2"); if (!probe) throw new Error("no webgl2"); const lose = probe.getExtension("WEBGL_lose_context"); lose && lose.loseContext();
    const s = await createStage($("#c"), { reduced: REDUCED, ver: window.G.models }); S = s; window.STAGE = s;
    s.on({ cue: sound.cue, snap: polaroid }); s.pad(padOf(lastPad)); s.snapPad(); if (lastBeat !== "open") { s.beat("hello"); s.beat(lastBeat); } while (pendingLanterns-- > 0) s.lantern(true);
    s.start(); body.classList.add("ready");
    $("#c").addEventListener("webglcontextlost", () => { S = null; body.classList.remove("ready"); body.classList.add("flat"); });
  } catch (e) { console.warn("3d", e); body.classList.add("flat"); }
}
let nPola = 0;
function polaroid(c) { const f = $("#flash"); f.classList.remove("on"); void f.offsetWidth; f.classList.add("on"); const p = document.createElement("div"); p.className = "pola"; p.style.setProperty("--r", (nPola % 2 ? 7 : -8) + "deg"); const w = wide(); p.style.left = (nPola % 2 ? (w ? 31 : 56) : (w ? 5 : 5)) + "%"; p.style.top = (nPola % 2 ? (w ? 12 : 9) : (w ? 50 : 6)) + "%"; nPola++; p.append(c); $("#photos").append(p); setTimeout(() => p.remove(), 6200); }

/* ------------------------------------------------ 换页 */
let cur = null;
function show(name, node) { const old = cur; if (old) { old.classList.remove("in"); old.inert = true; setTimeout(() => old.remove(), 700); } cur = node; node.classList.add(name.split(" ")[0]); ui.append(node); body.dataset.s = name; stage.pad(name); requestAnimationFrame(() => requestAnimationFrame(() => node.classList.add("in"))); return node; }

/* ------------------------------------------------ 钥匙、解密、存清单 */
let X = null, aes = null, token = "";
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""), sha = (s) => crypto.subtle.digest("SHA-256", te.encode(s));
const b64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u))), unb = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? "http://localhost:8787" : "https://api.hizilo.com";
const KEY_RE = /[a-z0-9]{24}/;
function findKeys() { const q = new URLSearchParams(location.search).get("k"); return [location.hash, q, store.get("nest.g1.key")].map((s) => (KEY_RE.exec(s || "") || [])[0]).filter(Boolean); }
async function unlock(k, bin) {
  const a = await crypto.subtle.importKey("raw", await sha("g1|" + k), "AES-GCM", false, ["encrypt", "decrypt"]);
  const d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: bin.slice(0, 12) }, a, bin.slice(12))));
  aes = a; token = hex(await sha("g1-api|" + k)); store.set("nest.g1.key", k); X = d.text;
  await Promise.race([wait(2500), Promise.all(Object.entries(d.fonts).map(async ([n, s]) => { try { const f = new FontFace("g-" + n, unb(s).buffer); await f.load(); document.fonts.add(f); } catch (e) { /* 用系统字体 */ } }))]);
}
const seal = async (s) => { const iv = crypto.getRandomValues(new Uint8Array(12)); return b64(iv) + "." + b64(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes, te.encode(s))); };
const unseal = async (box) => { const [iv, ct] = box.split("."); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb(iv) }, aes, unb(ct))); };
async function api(b) { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); try { const r = await fetch(API + "/gift", { method: b ? "POST" : "GET", headers: { authorization: "Bearer " + token, ...(b ? { "content-type": "application/json" } : {}) }, body: b && JSON.stringify(b), signal: c.signal }); if (!r.ok) { const e = new Error("api " + r.status); e.code = r.status; throw e; } return r.json(); } finally { clearTimeout(t); } }
// 清单：先改本机，再排队发给后端；没网就留着，下次打开补发
let L = { ticks: {}, wishes: [], q: [] }; try { L = { ...L, ...JSON.parse(store.get("nest.g1.list") || "{}") }; } catch (e) { /* 坏了就从头来 */ }
const save = () => store.set("nest.g1.list", JSON.stringify(L)); let flushing = null, onList = () => {}, offline = false;
const flush = () => flushing ||= (async () => { await null; try { while (L.q.length) { const b = { ...L.q[0] }, tmp = b.tmp; delete b.tmp; try { const r = await api(b); if (b.op === "add") { const w = L.wishes.find((x) => x.id === tmp); if (w) w.id = r.id; L.q.forEach((x) => { if (x.id === tmp) x.id = r.id; }); } } catch (e) { if (!e.code || e.code >= 500 || e.code === 401) throw e; } L.q.shift(); save(); } offline = false; } catch (e) { offline = true; } finally { flushing = null; } onList(); })();
const send = (b) => { L.q.push(b); save(); return flush(); };
async function pull() { await flush(); if (offline) return; try { const r = await api(); if (L.q.length) return; const ws = []; for (const w of r.wishes) { try { ws.push({ id: w.id, s: await unseal(w.box), t: w.t }); } catch (e) { /* 解不开的不显示 */ } } if (L.q.length) return; L.ticks = r.ticks; L.wishes = ws; save(); onList(); } catch (e) { offline = true; } }

/* ------------------------------------------------ 01 开场 */
function opening() {
  const o = X.open, n = el(`<section><div><h1 class="up"></h1><h2 class="up"></h2><div class="ticket up"><span></span><span></span></div></div><button class="btn" type="button"></button></section>`);
  txt($("h1", n), o.en); txt($("h2", n), o.zh); const sp = n.querySelectorAll(".ticket span"); txt(sp[0], o.lines[0]); txt(sp[1], o.lines[1]); const b = txt($(".btn", n), o.button);
  show("open", n); b.addEventListener("click", async () => { b.disabled = true; sound.start(); $("#mute").hidden = false; stage.beat("unwrap"); n.classList.remove("in"); await wait(S ? 2100 : 500); letter(); }, { once: true });
}
/* ------------------------------------------------ 02 信 */
function letter() {
  const L2 = X.letter, n = el(`<section><div class="sheet">${PEEK}<div class="scroll" tabindex="0"><h2></h2></div><div class="foot"><div class="trail" aria-hidden="true">${L2.paras.map(() => PAW).join("")}</div><button class="more" type="button"></button></div></div></section>`);
  const box = $(".scroll", n), more = $(".more", n), paws = n.querySelectorAll(".trail svg"); txt($("h2", n), L2.title); txt(more, X.ui.tap);
  let i = -1, busyTill = 0, lastP = null, timer = 0, shownAt = 0;
  const write = (s, cls) => { const p = document.createElement("p"); if (cls) p.className = cls; p.setAttribute("aria-label", s); chars(s).forEach((c, k) => { const e = document.createElement("span"); e.className = "ch"; e.style.setProperty("--i", k); e.textContent = c; e.setAttribute("aria-hidden", "true"); p.append(e); }); box.append(p); const ms = chars(s).length * 46 + 500; return [p, ms]; };
  const scroll = (p) => { const y = Math.max(0, p.offsetTop - box.offsetTop - Math.max(24, (box.clientHeight - p.offsetHeight) * 0.4)); box.scrollTo({ top: y, behavior: REDUCED ? "auto" : "smooth" }); };
  const settle = () => { clearTimeout(timer); busyTill = 0; lastP && lastP.classList.add("all"); if (i < L2.paras.length - 1) { more.classList.add("idle"); } else { const b = el('<button class="btn" type="button"></button>'); txt(b, X.ui.next); b.addEventListener("click", (e) => { e.stopPropagation(); list(); }); more.replaceWith(b); } };
  const next = () => {
    const now = performance.now(); if (now - shownAt < 350) return; if (busyTill) { settle(); return; } if (i >= L2.paras.length - 1) return;
    i++; shownAt = now; const p = L2.paras[i]; paws[i].classList.add("on"); more.classList.remove("idle"); stage.beat(p.beat); let [node, ms] = write(p.t); lastP = node;
    if (i === L2.paras.length - 1) { const [s] = write(L2.sign, "sign"); s.style.setProperty("animation-delay", "1s"); s.querySelectorAll(".ch").forEach((c, k) => c.style.setProperty("--i", k + 20)); ms += 1100; const a = node; lastP = { classList: { add: (c) => { a.classList.add(c); s.classList.add(c); } } }; scroll(s); } else scroll(node);
    busyTill = now + ms; timer = setTimeout(settle, ms);
  };
  let down = null; n.addEventListener("pointerdown", (e) => { down = [e.clientX, e.clientY]; }); n.addEventListener("click", (e) => { if (e.target.closest(".btn")) return; if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 12) return; next(); });
  box.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); next(); } });
  n.classList.add("tapall"); n.style.pointerEvents = "auto"; stage.beat("hello"); show("letter", n); setTimeout(() => cur === n && i < 0 && next(), 1700);
}
/* ------------------------------------------------ 03 清单 */
let lanternsUp = false, eggSeen = false;
function list() {
  const q = X.list, n = el(`<section><div class="sheet">${PEEK}<div class="scroll"><h2></h2><p class="en"></p><ul></ul><div class="slot"></div><p class="note" role="status"></p></div><div class="foot"><span></span><button class="btn go" type="button"></button></div></div></section>`), ul = $("ul", n), slot = $(".slot", n);
  txt($("h2", n), q.title); txt($(".en", n), q.en); txt($(".go", n), X.ui.toEnd).addEventListener("click", ending);
  const row = (s, on, fn, del) => { const li = document.createElement("li"), b = el(`<button class="wish" type="button" role="checkbox"><span class="box">${PAW}</span><span class="t"></span></button>`); txt($(".t", b), s); b.setAttribute("aria-checked", !!on); b.addEventListener("click", () => { const v = b.getAttribute("aria-checked") !== "true"; b.setAttribute("aria-checked", v); sound.cue("tick"); if (v) stage.lantern(); fn(v); }); li.append(b); if (del) { const d = el('<button class="del" type="button">×</button>'); d.setAttribute("aria-label", X.ui.del); d.addEventListener("click", del); li.append(d); } ul.append(li); };
  const draw = () => { ul.textContent = ""; q.items.forEach((s, i) => row(s, L.ticks[i], (v) => { L.ticks[i] = v ? 1 : 0; send({ op: "tick", i, on: v }); }));
    L.wishes.forEach((w) => row(w.s, w.t, (v) => { w.t = v ? 1 : 0; send({ op: "mark", id: w.id, on: v }); }, () => { L.wishes = L.wishes.filter((x) => x !== w); send({ op: "del", id: w.id }); draw(); }));
    const li = document.createElement("li"), b = el('<button class="wish soft" type="button"><span class="box"></span><span class="t"></span></button>'); txt($(".t", b), q.more); b.addEventListener("click", form); li.append(b); ul.append(li); txt($(".note", n), offline && L.q.length ? X.ui.offline : ""); };
  const plus = () => { slot.textContent = ""; const b = txt(el('<button class="add" type="button"></button>'), q.add); b.addEventListener("click", form); slot.append(b); };
  function form() { slot.textContent = ""; const f = el('<form class="form"><input maxlength="60" enterkeyhint="done" autocomplete="off"><button class="btn" type="submit"></button></form>'), inp = $("input", f); inp.placeholder = X.ui.ph; inp.setAttribute("aria-label", X.ui.ph); txt($("button", f), X.ui.save); slot.append(f); inp.focus(); f.scrollIntoView({ block: "center" });
    f.addEventListener("submit", async (e) => { e.preventDefault(); const s = inp.value.trim(); if (!s) { plus(); return; } const tmp = "tmp" + Date.now().toString(36); L.wishes.push({ id: tmp, s, t: 0 }); save(); sound.cue("pop"); stage.lantern(); inp.blur(); scrollTo(0, 0); plus(); draw(); $(".scroll", n).scrollTo({ top: 1e5, behavior: "smooth" }); send({ op: "add", box: await seal(s), tmp }); }); }
  plus(); draw(); onList = () => cur === n && draw(); stage.beat("list"); sound.cue("full"); if (!lanternsUp) { lanternsUp = true; const k = Object.values(L.ticks).filter(Boolean).length + L.wishes.length; for (let i = 0; i < Math.min(12, k); i++) stage.lantern(true); }
  show("list", n); hot(n); pull();
}
/* ------------------------------------------------ 05 组队 */
function ending() {
  warm(); const e = X.end, n = el('<section><div class="win" role="dialog"><h2></h2><p></p><p></p><button class="btn" type="button"></button><button class="no" type="button" aria-disabled="true"></button></div></section>'), p = n.querySelectorAll("p");
  txt($("h2", n), e.en); txt(p[0], e.lines[0]); txt(p[1], e.lines[1]); txt($(".btn", n), e.yes).addEventListener("click", success, { once: true });
  const no = txt($(".no", n), e.no); no.addEventListener("click", () => { no.classList.remove("shake"); void no.offsetWidth; no.classList.add("shake"); sound.cue("no"); });
  stage.beat("end"); show("end", n); hot(n);
}
function success(quick) {
  const e = X.end, n = el('<section><h2></h2><p class="l1"></p><div class="lines late"><p></p><p></p></div><div class="row late"><button class="btn" type="button"></button><button class="ghost" type="button"></button></div></section>'), ps = n.querySelectorAll(".lines p"), late = n.querySelectorAll(".late");
  txt($("h2", n), e.ok); txt($(".l1", n), e.okLine); txt(ps[0], e.last[0]); txt(ps[1], e.last[1]); late[1].inert = true;
  txt($(".btn", n), X.ui.home).addEventListener("click", () => egg(true)); txt($(".ghost", n), X.ui.again).addEventListener("click", () => location.reload());
  stage.beat(quick === true ? "cozy" : "yes"); quick === true || sound.cue("open"); sound.cue("full"); show("ok", n); hot(n);
  setTimeout(() => late[0].classList.add("on"), quick === true ? 300 : REDUCED ? 1500 : 5200); setTimeout(() => { late[1].classList.add("on"); late[1].inert = false; if (eggSeen) stage.quietMini(); }, quick === true ? 600 : REDUCED ? 2500 : 8000);
}
/* ------------------------------------------------ 04 彩蛋：点岛上那个一闪一闪的玻璃球 */
function hot(n) { if (S || !body.classList.contains("flat")) return; const b = el('<button class="spark" type="button" aria-label="✨"><i></i></button>'); b.addEventListener("click", egg); n.append(b); }
let dn = null; document.addEventListener("pointerdown", (e) => { dn = [e.clientX, e.clientY]; });
document.addEventListener("pointerup", (e) => { if (!/^(list|end|ok)$/.test(body.dataset.s) || (e.target.closest && e.target.closest("button, .sheet, .win, form")) || !dn || Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 14) return; const w = stage.tap(e.clientX, e.clientY); if (w === "globe") egg(); else if (w) sound.cue("pop"); });
// home：点「回小岛」时还没看过，就先完整放一遍，放完自己接着回
// 转场：镜头冲进玻璃球，里面天亮，亮到和小岛页面同一个底色再换页；小岛页面看到 nest.in 这个记号，就从同一个底色里用玻璃球把画面展开
let leaving = false;
function leave() {
  if (leaving) return; leaving = true; const go = () => { body.classList.add("leave"); setTimeout(() => { try { sessionStorage.setItem("nest.in", Date.now()); } catch (e) { /* 没有就普通打开 */ } location.href = "../"; }, 950); };
  cur && cur.classList.remove("in"); if (!S || REDUCED) { go(); return; } stage.pad("none"); let went = false; const once = () => { if (!went) { went = true; go(); } };
  stage.beat("dive", { hit() { const f = $("#flash"); f.classList.remove("on"); void f.offsetWidth; f.classList.add("on"); }, done: once }); setTimeout(once, 9000);
}
addEventListener("pageshow", (e) => { if (!e.persisted) return; leaving = false; body.classList.remove("leave"); again(); });
// 快回去了：先在后台把小岛页面要用的文件取好，换页时就不用等
let warmed = false;
async function warm() {
  if (warmed || (navigator.connection && navigator.connection.saveData)) return; warmed = true; const seen = new Set(), q = [], root = new URL("../", location.href), add = (u) => { const a = new URL(u, root); if (a.origin === root.origin && !seen.has(a.href)) { seen.add(a.href); q.push(a.href); } };
  try { const h = await (await fetch(root.href)).text(); for (const m of h.matchAll(/(?:src|href)="([^"#]+\.(?:js|css)\?v=\d+)"/g)) add(m[1]); add("vendor/three.module.min.js"); } catch (e) { return; }
  const one = async () => { while (q.length) { const u = q.shift(); try { const r = await fetch(u); if (!/\.js/.test(u) || /vendor/.test(u)) { await r.arrayBuffer(); continue; } const s = await r.text(); for (const m of s.matchAll(/from "(\.\/[\w-]+\.js\?v=\d+)"/g)) add(m[1]); if (/three\/addons/.test(s)) for (const m of s.matchAll(/from "three\/addons\/([^"]+)"/g)) add("vendor/addons/" + m[1]); if (/\/models3d\.js/.test(u)) { const v = new URL(u).search; for (const m of ((/const NAMES = \[([^\]]+)\]/.exec(s) || [])[1] || "").matchAll(/"(\w+)"/g)) add(`models/${m[1]}.glb${v}`); } } catch (e) { /* 取不到就算了，换页时再取 */ } } };
  await Promise.all([one(), one(), one()]); window.WARM = seen.size;
}
function egg(home) {
  if (body.dataset.s === "egg") return; home = home === true; const brief = home && eggSeen; eggSeen = true; stage.quietMini(); const back = body.dataset.s, n = el('<section><button class="hit" type="button"></button></section>'); $(".hit", n).setAttribute("aria-label", X.ui.next); X.egg.forEach((s) => n.append(txt(document.createElement("p"), s)));
  const ps = [...n.querySelectorAll("p")]; let k = 0, done = false; const tick = () => { if (k < ps.length) ps[k++].classList.add("on"); else if (!done) { done = true; if (home) { clearInterval(t); setTimeout(leave, 1600); } } }, t0 = setTimeout(() => { tick(); t = setInterval(tick, 2300); }, REDUCED ? 400 : 2400); let t = 0;
  $(".hit", n).addEventListener("click", () => { if (!done) { if (k) tick(); return; } if (home) return; clearTimeout(t0); clearInterval(t); stage.beat("eggOut"); sound.cue("full"); ({ list, end: ending, ok: again }[back] || list)(); });
  stage.beat("egg"); show("egg", n); if (brief) { clearTimeout(t0); k = ps.length; done = true; setTimeout(leave, S && !REDUCED ? 2700 : 300); }
}
function again() { success(true); }
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.GO = { letter, list, ending, success, egg }; // 本地调试直接跳页

/* ------------------------------------------------ 起 */
const ICON = (off) => `<svg viewBox="0 0 24 24" fill="none" stroke="#fff3dc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="#fff3dc"/>${off ? '<path d="M16 9.5l5 5M21 9.5l-5 5"/>' : '<path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>'}</svg>`;
{ const m = $("#mute"); let off = false; m.innerHTML = ICON(false); m.addEventListener("click", () => { off = !off; sound.mute(off); m.innerHTML = ICON(off); m.setAttribute("aria-label", off ? "打开声音" : "关掉声音"); }); }
function lost(bin, msg) { body.classList.remove("loading"); const n = el('<section class="lost"><p></p><form class="form"><input autocomplete="off" aria-label="链接"><button class="btn" type="submit">打开</button></form></section>'); txt($("p", n), msg); show("lost", n);
  $("form", n).addEventListener("submit", async (e) => { e.preventDefault(); const k = (KEY_RE.exec(($("input", n).value.split("#")[1] || $("input", n).value)) || [])[0]; try { await unlock(k, bin); } catch (x) { txt($("p", n), "这条链接打不开，再核对一下是不是完整的。"); return; } begin(); }); }
function begin() { body.classList.remove("loading"); loadStage(); opening(); }
(async () => {
  let bin = null;
  for (const ms of [0, 1200, 3000]) { await wait(ms); try { const r = await fetch(window.G.bin); if (r.ok) { bin = new Uint8Array(await r.arrayBuffer()); break; } } catch (e) { /* 再试 */ } }
  if (!bin) { body.classList.remove("loading"); const n = el('<section class="lost"><p>网络有点慢，没打开。</p><button class="btn" type="button">再试一次</button></section>'); $("button", n).addEventListener("click", () => location.reload()); show("lost", n); return; }
  for (const k of findKeys()) { try { await unlock(k, bin); begin(); return; } catch (e) { /* 试下一把 */ } }
  lost(bin, "链接好像没复制完整。把收到的整条链接贴在这里：");
})();
