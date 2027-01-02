// 鱼王「鱼传尺素」（v82）：漂流瓶 → 信匣 → 线索 → 搭档 → 水下对决 → 交信。剧情文字在 kingdata.js，对决在 king1.js。
// 和小岛的接口只有三个：scene3d.js 每帧调 tick()、取 spots()；life-ui.js 的 /life 里带着 king 这一段进度。
import { KINGS, TODO, GOAL, SCENTS, TALK, MATE_NAMES, STEPS } from "./kingdata.js?v=82";
import * as SND from "./kingsound.js?v=82";

const LIFE = () => window.NEST_LIFE, S = () => window.NEST_SOCIAL, R = () => window.NEST3D;
const K = () => { const s = LIFE() && LIFE().state(); return s && s.king; };
const on = () => { const k = K(); return !!(k && k.open); };
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* 无痕模式 */ } } };
let mate = ""; // 搭档的名字（解密后）
let mateBox = null, playing = false;
async function readMate() { const k = K(); if (!k || !k.mate || k.mate === mateBox) return; mateBox = k.mate; try { mate = (await S().open(k.mate)) || "小西瓜"; } catch { mate = "小西瓜"; } }

/* ---------------------------------------------------------------- 样式、弹层、对话 */
let css = null;
const style = () => css ||= new Promise((ok) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "king.css?v=82"; l.onload = ok; l.onerror = ok; document.head.appendChild(l); });
async function layer(cls, html) { await style(); const d = document.createElement("div"); d.className = "kg kg-layer " + cls; d.innerHTML = html; document.body.appendChild(d); return d; }
const drop = (d, ms = 260) => { d.classList.add("bye"); setTimeout(() => d.remove(), ms); };
// 一句一句说；点一下先把这句说完，再点下一句
export async function say(lines, host) {
  const own = !host; if (own) host = await layer("talk", "");
  const w = document.createElement("div"); w.className = "kg-say"; w.innerHTML = '<div role="dialog" aria-live="polite"><b></b><span></span><i class="next"></i></div>'; host.appendChild(w);
  const nm = w.querySelector("b"), tx = w.querySelector("span"), nx = w.querySelector(".next");
  const fill = (t) => t.replaceAll("{搭档}", mate || "搭档");
  await new Promise((done) => {
    let i = -1, full = "", n = 0, id = 0;
    const next = () => { i++; if (i >= lines.length) { clearInterval(id); w.remove(); return done(); } const [who, t] = lines[i]; nm.textContent = who; nm.hidden = !who; full = [...fill(t)]; n = 0; nx.classList.remove("on"); clearInterval(id); id = setInterval(() => { n++; tx.textContent = full.slice(0, n).join(""); if (n >= full.length) { clearInterval(id); nx.classList.add("on"); } }, 32); };
    w.addEventListener("click", (e) => { e.stopPropagation(); SND.wake(); if (n < full.length) { n = full.length; clearInterval(id); tx.textContent = full.join(""); nx.classList.add("on"); } else { SND.S.tap(); next(); } });
    next();
  });
  if (own) host.remove();
}
const king = async (d, body = {}) => { const r = await LIFE().api("king", { do: d, ...body }); await LIFE().refresh(); return r; };
const oops = (e) => { const m = { "not here": "要先走到那里才行", "not yet": "前面还有一步没做完", "not open": "还没到时候" }[e.message]; S().say(m || "没成功，网络好像不太好"); LIFE().refresh(); };
let busy = false; const once = (f) => async () => { if (busy || playing) return; busy = true; try { SND.wake(); await f(); } catch (e) { console.warn("king", e); oops(e); } finally { busy = false; } };

/* ---------------------------------------------------------------- 漂流瓶 */
const BOTTLE = `<svg viewBox="0 0 220 380" class="bt"><defs><linearGradient id="kgg" x1="0" x2="1"><stop offset="0" stop-color="#bfe9df" stop-opacity=".92"/><stop offset=".28" stop-color="#f2fffb" stop-opacity=".62"/><stop offset=".7" stop-color="#9fdccf" stop-opacity=".6"/><stop offset="1" stop-color="#6fbdb0" stop-opacity=".9"/></linearGradient><linearGradient id="kgp" x1="0" x2="1"><stop offset="0" stop-color="#efd7b0"/><stop offset=".45" stop-color="#fff6e2"/><stop offset="1" stop-color="#e2c191"/></linearGradient><linearGradient id="kgc" x1="0" x2="1"><stop offset="0" stop-color="#b98252"/><stop offset=".5" stop-color="#e0ad7a"/><stop offset="1" stop-color="#a26d42"/></linearGradient></defs>
<g class="paper"><rect x="78" y="170" width="64" height="150" rx="14" fill="url(#kgp)"/><ellipse cx="110" cy="172" rx="32" ry="10" fill="#f8e6c6"/><path d="M110 172m-20 0a20 6 0 1 0 40 0a14 4 0 1 0-28 0" fill="none" stroke="#d3ae7c" stroke-width="2.5"/><path d="M76 236q34 12 68 0v13q-34 12-68 0z" fill="#ff8fae"/><circle cx="110" cy="248" r="11" fill="#f26c92"/><circle cx="110" cy="248" r="6" fill="#ffb9cc"/></g>
<path d="M84 44h52v66c0 20 46 34 46 78v144c0 22-14 34-34 34H72c-20 0-34-12-34-34V188c0-44 46-58 46-78z" fill="url(#kgg)" stroke="#fff" stroke-width="4"/><path d="M56 196c2-26 24-38 36-52" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".9"/><path d="M56 222v84" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"/><path d="M164 214v104" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/><rect x="77" y="38" width="66" height="18" rx="9" fill="#dff6f0" stroke="#fff" stroke-width="4"/>
<g class="cork"><path d="M88 8h44l-4 44H92z" fill="url(#kgc)"/><ellipse cx="110" cy="9" rx="22" ry="7" fill="#ecc193"/><circle cx="102" cy="26" r="2" fill="#8f5f38"/><circle cx="118" cy="35" r="2.4" fill="#8f5f38"/></g></svg>`;
async function bottle() {
  const d = await layer("bottle", `<div class="sea"></div><p class="lead">瓶子里卷着一张纸，还有个小木盒</p><button class="bwrap" aria-label="拔开瓶塞">${BOTTLE}</button><p class="tap">点一下，拔开瓶塞</p><article class="kg-note" hidden><p>代收。</p><p>收件人住在岛上，<br>寄件人还在路上。</p><button class="kg-btn">打开木盒</button></article>`);
  await new Promise((ok) => d.querySelector(".bwrap").addEventListener("click", ok, { once: true })); SND.wake(); SND.S.cork(); d.classList.add("open"); await wait(850); SND.S.page(); SND.playTune(0, 4, { beat: 0.34 });
  d.querySelector(".kg-note").hidden = false; await new Promise((ok) => d.querySelector(".kg-btn").addEventListener("click", ok, { once: true })); SND.S.tap();
  try { await king("bottle"); } catch (e) { drop(d); throw e; } drop(d); await box(true);
}

/* ---------------------------------------------------------------- 信匣 */
const SCALE = '<svg viewBox="0 0 40 44"><path d="M20 2C32 6 38 16 36 28 33 38 26 42 20 42S7 38 4 28C2 16 8 6 20 2z" fill="#9fdb93" stroke="#fff" stroke-width="2.5"/><path d="M9 17l5 4 6-5 6 5 5-4M7 28l7 4 6-5 6 5 7-4" fill="none" stroke="#2f7a46" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const halfLetter = (k) => `<div class="half"><span>${esc(k.left)}</span></div>`;
// 下一步该走到哪：在主岛先去码头坐船，在别的岛先回主岛，到了樱花岛直接走到跟前
function way(k) {
  if (!R() || !R().isle || !GOAL[k.step]) return null; const at = R().isle();
  if (k.step === "bottle") return at ? "isle:home" : "king:bottle"; if (!at) return "boat"; if (at !== "sakura") return "isle:home";
  return { fox: "isle:native:kitsune", tea: "isle:native:tanuki", mate: k.haveMate ? "king:mouth" : "isle:fish", duel: "king:mouth", scent: "king:" + Object.keys(SCENTS).find((x) => !k.scent.includes(x)) }[k.step];
}
function walk() { const k = K(), w = k && way(k); if (!w || playing) return; SND.wake(); SND.S.tap(); R().goSpot(w); if (w === "boat") S().say("到船边点“出海”，坐船去樱花岛 ⛵"); }
async function box(fresh) {
  const k = K(); if (!k) return; await readMate(); const done = STEPS.indexOf(k.step) >= 6, t = TODO[k.step];
  const clue = k.step === "mate" && k.haveMate ? { who: "狸猫茶师", text: "香鱼请到了！带它去溪口，给它起个名字吧。", plain: "在樱花岛往溪口走，就是西瓜味最浓的地方。" } : t;
  const d = await layer("box", `<div class="bx" role="dialog" aria-label="信匣"><button class="x" aria-label="关上信匣">✕</button><h2>鱼传尺素</h2><p class="sub">${done ? "六片信，找到一片" : "六格，都还空着"}</p>
    <div class="slots">${KINGS.map((q, i) => { const live = i === 0 && STEPS.indexOf(k.step) >= 2, got = i === 0 && done; return `<button class="sl ${got ? "got" : live ? "live" : ""}" data-i="${i}" ${i && !got ? "disabled" : ""}>${got ? `<img src="king/niannian.webp" alt="年年"><b>${q.name}</b><i class="seal">${SCALE}</i>` : `<span class="sil" style="-webkit-mask-image:url(king/${i ? q.id : "niannian"}.webp);mask-image:url(king/${i ? q.id : "niannian"}.webp)"></span><b>${live ? q.name : "？"}</b>`}</button>`; }).join("")}</div>
    <div class="clue">${done ? `${halfLetter(KINGS[0])}<p class="q">另外半句，还在别的信使那里。</p><div class="row"><button class="kg-btn" data-a="again">再去找年年玩</button><button class="ghost" data-a="tune">听听这段旋律</button></div><p class="still">下一位的线索还没漂到。</p>`
      : `${clue.who ? `<b>${clue.who}说</b>` : ""}<p>${esc(clue.text)}</p>${k.step === "scent" ? `<p class="n">闻到了 ${k.scent.length} / 3 处</p>` : ""}<button class="ghost" data-a="plain">说明白一点</button>${way(k) ? '<button class="ghost go" data-a="go">走过去</button>' : ""}`}</div></div>`);
  if (fresh) d.classList.add("fresh"); SND.S.page();
  return new Promise((ok) => d.addEventListener("click", (e) => {
    const a = e.target.closest("[data-a]"), i = e.target.closest("[data-i]");
    if (a && a.dataset.a === "plain") { SND.S.tap(); const p = document.createElement("p"); p.className = "plain"; p.textContent = clue.plain; a.replaceWith(p); return; }
    if (a && a.dataset.a === "go") { SND.S.tap(); drop(d); ok(); walk(); return; }
    if (a && a.dataset.a === "tune") { SND.wake(); SND.playTune(0, 12); return; }
    if (a && a.dataset.a === "again") { drop(d); ok(); setTimeout(() => { busy = false; once(duel)(); }, 0); return; }
    if (i && done && i.dataset.i === "0") { SND.S.tap(); drop(d); ok(letterCard(false)); return; }
    if (e.target === d || e.target.closest(".x")) { SND.S.page(); drop(d); ok(); }
  }));
}
// 第一片信
async function letterCard(first, r) {
  const d = await layer("letter", `<div class="glow"></div><article class="pc"><span class="pet"></span><p>樱花我没<br>等到开</p></article><p class="l1">${first ? "这是从中间撕开的半封信" : "年年送来的半封信"}</p>${first && r && r.stars ? `<p class="l2">⭐ +${r.stars}　🍵 抹茶粉 ×2　🌸 樱花瓣 ×2</p>` : ""}<button class="kg-btn">放进信匣</button>`);
  SND.playTune(0, 12, { beat: 0.34 }); await new Promise((ok) => d.querySelector("button").addEventListener("click", ok, { once: true })); SND.S.page(); drop(d); if (!first) return box();
}

/* ---------------------------------------------------------------- 线索：闻一闻、请搭档 */
const scent = (at) => once(async () => { const q = SCENTS[at], r = await king("scent", { at }); SND.S.bubble(q.k); await say([[q.at, q.text], ...(r.king.step === "tea" ? [["", "住在溪口的，一定不是普通的鱼。回去问问岛上的人吧。"]] : [])]); });
const fox = once(async () => { await say(TALK.fox); await king("fox"); SND.playTune(0, 4); S().say("信匣里多了一条线索 💌"); });
const tea = once(async () => { await say(TALK.tea); await king("tea"); SND.playTune(4, 8); S().say("去码头请一条香鱼吧 🎣"); });
async function nameMate() {
  const d = await layer("name", `<div class="nm"><h3>给搭档起个名字</h3><p>这条香鱼胆子不小，愿意跟你去会会溪口那一位。</p><input maxlength="6" placeholder="小西瓜" aria-label="搭档的名字" autocomplete="off"><div class="sg">${MATE_NAMES.map((n) => `<button type="button">${n}</button>`).join("")}</div><button class="kg-btn">就叫这个</button></div>`);
  const f = d.querySelector(".nm"), i = f.querySelector("input"); f.querySelector(".sg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { i.value = b.textContent; SND.S.tap(); } });
  const name = await new Promise((ok) => { const go = () => ok((i.value.trim() || i.placeholder).slice(0, 6)); f.querySelector(".kg-btn").addEventListener("click", go); i.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); go(); } }); d.addEventListener("click", (e) => { if (e.target === d) ok(null); }); });
  if (!name) { drop(d); return false; }
  try { await king("mate", { box: await S().seal(name) }); } finally { drop(d); } mate = name; SND.S.bubble(3); return true;
}
const mouth = once(async () => { const k = K(); if (k.step === "mate") { if (!(await nameMate())) return; } await readMate(); await duel(); });

/* ---------------------------------------------------------------- 水下对决 */
async function duel() {
  if (playing) return; playing = true; await readMate(); const replay = K() && K().step === "done";
  const veil = await layer("veil", `<p>${esc(mate || "搭档")}下水了</p>`), ui = document.createElement("div"); ui.className = "k1 kg"; let D = null, r = { win: false };
  try {
    await wait(320); const [{ createDuel }] = await Promise.all([import("./king1.js?v=82"), document.fonts && document.fonts.load ? Promise.race([document.fonts.load('20px "King Kai"', "年年"), wait(1500)]).catch(() => {}) : 0]);
    if (window.NEST_VIEW && window.NEST_VIEW.closeSheet && window.NEST_VIEW.immersive()) window.NEST_VIEW.closeSheet();
    document.body.classList.add("king-on"); document.body.appendChild(ui); await wait(60); dispatchEvent(new Event("resize")); await wait(60);
    r = await new Promise((ok, no) => {
      try {
        D = createDuel({ renderer: R().kit().renderer, ui, easy: S().me() === "her", name: mate || "搭档", tries: (K() && K().tries) || 0, first: !store.get("nest.king1.taught"), say: (l) => say(l, ui), meet: replay ? [["年年", "又是你们！来，再比一次。"]] : TALK.meet, winTalk: replay ? [["年年", "还是你厉害。信早就给你了，这个泡泡送你玩。"]] : TALK.win, onTry: () => { LIFE().api("king_try").catch(() => {}); store.set("nest.king1.taught", "1"); }, onEnd: ok });
        if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__king1 = D; // 本地测试用
      } catch (e) { no(e); return; }
      D.warm().then(() => { let bad = 0; R().takeover((dt) => { try { D.frame(dt); bad = 0; } catch (e) { if (++bad > 3) no(e); } }); D.start(); drop(veil, 500); }, no);
    });
    if (r.win) store.set("nest.king1.taught", "1");
  } catch (e) { console.warn("king duel", e); S().say("水下的画面没打开，等会儿再试一次"); }
  const out = await layer("veil in", ""); await wait(380);
  R().takeover(null); if (D) D.dispose(); ui.remove(); veil.remove(); document.body.classList.remove("king-on"); dispatchEvent(new Event("resize")); playing = false;
  if (r.win && !replay) {
    let j = null; for (let i = 0; i < 4 && !j; i++) { try { j = await king("win"); } catch (e) { if (i === 3) { store.set("nest.king1.won", "1"); S().say("信收好了，联网以后会补记上"); } else await wait(900 * (i + 1)); } } // 好不容易赢了，网络抖一下也不能白打
    S().loadWallet && S().loadWallet(); const L = letterCard(true, j || {}); drop(out, 500); await L; await box(); S().burst && S().burst(); S().say(`${mate}住进了锦鲤池，有空去看看它`);
  } else drop(out, 500);
}

/* ---------------------------------------------------------------- 岛上的东西：瓶子、香气、池里的搭档 */
const P = { home: null, sakura: null }; let T3 = null, parts = null, hideAt = 0;
const loadKit = () => parts ||= Promise.all([import("three"), import("./fishv2.js?v=82"), import("./fishlooks.js?v=82"), import("./fish3d.js?v=82")]).then((m) => { T3 = m; });
function near(nav, x, z) { let best = null, bd = 9; for (let r = 0; r <= 1.4 && !best; r += 0.12) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; if (nav.walkable(px, pz)) { const d = r; if (d < bd) { bd = d; best = [px, pz]; } } } const q = best || [x, z]; return { x: q[0], y: nav.groundY(q[0], q[1]) || 0, z: q[1] }; }
const AIR = { pond: [-0.15, 1.35], bridge: [-1.35, 2.75], mouth: [-3.4, 3.7] }, WATER = { pond: [-0.75, 0.75], bridge: [-2.2, 1.9], mouth: [-2.85, 3.95] };
function buildHome(k) {
  const [THREE] = T3, g = new THREE.Group(), glass = new THREE.MeshToonMaterial({ color: 0x8fdcc8, transparent: true, opacity: 0.6, depthWrite: false });
  const prof = [[0, 0], [0.085, 0], [0.1, 0.02], [0.1, 0.2], [0.085, 0.25], [0.04, 0.3], [0.036, 0.37], [0.046, 0.375], [0.046, 0.395]].map(([a, b]) => new THREE.Vector2(a, b));
  const b = new THREE.Mesh(new THREE.LatheGeometry(prof, 22), glass), c = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.07, 14), k.toon(0xc98f5c)), p = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.19, 14), k.toon(0xfff0d0)), r = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.03, 14), k.toon(0xff7f9f)); c.position.y = 0.41; p.position.y = 0.115; r.position.y = 0.12;
  const v = new THREE.Group(); v.add(p, r, c, b); v.position.y = -0.16; const tilt = new THREE.Group(); tilt.add(v); g.add(tilt); g.scale.setScalar(1.9); const gl = k.glowSprite(0xffd58a, 1.9); gl.renderOrder = -1; gl.position.y = 0.05; g.add(gl); g.traverse((m) => { m.raycast = () => {}; m.userData.dynamic = true; m.userData.noShadow = true; });
  const beam = k.glowSprite(0xffe3a0, 1); beam.scale.set(0.75, 4.2, 1); beam.position.y = 1.5; g.add(beam); const up = Array.from({ length: 7 }, (_, i) => { const s = k.glowSprite(0xffe08a, 0.16); s.userData.p = i / 7; g.add(s); return s; });
  const D = k.DOCK, side = new THREE.Vector3(D.dir.z, 0, -D.dir.x); if (side.x + side.z < 0) side.negate(); const at = D.tip.clone().addScaledVector(D.dir, -2.55); g.position.copy(at).addScaledVector(D.dir, 0.32).addScaledVector(side, 0.9).setY(k.SEA_Y); k.world.add(g);
  return { g, tilt, gl, beam, up, at: at.clone().setY(0), y: k.SEA_Y };
}
function buildSakura(k) {
  const [THREE, { buildFishV2 }, { LOOKS }] = T3, root = k.isle.root, nav = k.isle.nav, out = { root, puffs: [], at: {} };
  for (const id of Object.keys(SCENTS)) {
    const q = near(nav, ...AIR[id]); out.at[id] = new THREE.Vector3(q.x, q.y, q.z); const list = []; const n = 4 + SCENTS[id].k * 3;
    for (let i = 0; i < n; i++) { const s = k.glowSprite(i % 3 ? 0xb9f08e : 0xffc2d2, 0.34); s.material.blending = THREE.NormalBlending; s.userData.p = i / n; s.userData.a = i * 2.4; root.add(s); list.push(s); } out.puffs.push({ id, list, x: WATER[id][0], z: WATER[id][1], y: Math.min(q.y, 0) - 0.02 });
  }
  const f = buildFishV2(LOOKS.streamer, { toon: k.toon, lod: "lo" }); const g = new THREE.Group(); f.root.scale.setScalar(0.62); g.add(f.root); g.visible = false; g.traverse((m) => { m.raycast = () => {}; }); root.add(g); out.mate = { f, g }; return out;
}
function tick(t, dt) {
  if (!on() || playing) return; const k = K(), kind = R().isle(); if (!T3) { loadKit(); return; }
  if (!kind) {
    if (k.step === "bottle" && !P.home && !R().kit().isle) P.home = buildHome(R().kit());
    const h = P.home; if (h) { h.g.visible = k.step === "bottle"; if (h.g.visible) { h.g.position.y = h.y + Math.sin(t * 1.5) * 0.04; h.tilt.rotation.set(0.35 + Math.sin(t * 1.1) * 0.12, t * 0.15, 0.3 + Math.sin(t * 1.35) * 0.14); h.gl.material.opacity = 0.26 + 0.14 * Math.sin(t * 2.4); h.beam.material.opacity = 0.34 + 0.12 * Math.sin(t * 1.7); for (const s of h.up) { const u = (t * 0.22 + s.userData.p) % 1, a = s.userData.p * 25 + t * 0.5; s.position.set(Math.cos(a) * 0.2, 0.1 + u * 1.9, Math.sin(a) * 0.2); s.material.opacity = Math.sin(u * 3.14) * 0.95; } } }
  } else if (kind === "sakura") {
    const kit = R().kit(); if (!kit.isle || !kit.isle.nav.ready()) return; if (!P.sakura || P.sakura.root !== kit.isle.root) P.sakura = buildSakura(kit);
    const s = P.sakura, later = STEPS.indexOf(k.step) > 2; for (const q of s.puffs) { const show = k.step === "scent" || (later && q.id === "mouth"); for (const p of q.list) { p.visible = show; if (!show) continue; const u = (t * 0.16 + p.userData.p) % 1, a = p.userData.a + t * 0.25; p.position.set(q.x + Math.cos(a) * (0.16 + u * 0.3), q.y + 0.08 + u * 1.05, q.z + Math.sin(a) * (0.16 + u * 0.22)); p.scale.setScalar(0.16 + u * 0.34); p.material.opacity = Math.sin(u * 3.14) * (0.3 + 0.16 * (SCENTS[q.id].k)) * (k.scent.includes(q.id) && !later ? 0.35 : 1); } }
    const m = s.mate; m.g.visible = k.step === "done"; if (m.g.visible) { const a = t * 0.42; m.g.position.set(-1.05 + Math.cos(a) * 0.62, -0.13 + Math.sin(t * 0.9) * 0.012, 0.22 + Math.sin(a) * 0.36); m.g.rotation.y = -Math.atan2(Math.cos(a) * 0.36, -Math.sin(a) * 0.62); T3[3].swim(m.f, t, 0.8); }
  }
}
function spots(kind) {
  if (!on() || !T3) return []; const k = K(), L = [];
  if (kind === "home" && k.step === "bottle" && P.home) L.push({ id: "king:bottle", at: P.home.at, r: 0.85, label: "🍾 捞起漂流瓶", use: once(bottle) });
  if (kind === "sakura" && P.sakura && P.sakura.root === (R().kit().isle || {}).root) {
    const A = P.sakura.at; if (k.step === "scent") { for (const id of Object.keys(SCENTS)) if (!k.scent.includes(id)) L.push({ id: "king:" + id, at: A[id], r: 0.8, label: SCENTS[id].label, use: scent(id) }); }
    else if ((k.step === "mate" && k.haveMate) || k.step === "duel" || k.step === "done") L.push({ id: "king:mouth", at: A.mouth, r: 0.9, label: k.step === "mate" ? "🐟 放香鱼下水" : k.step === "duel" ? `🐟 带${mate || "搭档"}去会年年` : "🐟 再找年年玩", use: mouth });
  }
  return L;
}
// 狐狸巫女 / 狸猫茶师：轮到它们的时候，信匣的事排在第一个按钮
const ask = (id, step, label, f) => { window.NEST_ACTIONS = window.NEST_ACTIONS || {}; window.NEST_ACTIONS["isle:native:" + id] = () => (on() && K().step === step ? [{ label, use: f }, { label: "💬 聊点别的", use: () => dispatchEvent(new CustomEvent("nest:isle", { detail: { isle: "sakura", act: "native", id } })) }] : null); };
ask("kitsune", "fox", "💌 给它看信匣", fox); ask("tanuki", "tea", "💌 打听溪口的鱼", tea);

/* ---------------------------------------------------------------- 入口：右上角 💌、手机里的图标 */
const openBox = once(() => box());
let seen = store.get("nest.king.seen") || "", hinted = false;
function entry() {
  if (!on()) return; const k = K(), show = k.step !== "bottle", sig = k.step + (k.haveMate ? "+" : "") + k.scent.length; readMate();
  const hud = document.querySelector(".game-hud"); let b = document.getElementById("kg-hud");
  if (show && hud && !b) { b = document.createElement("button"); b.type = "button"; b.id = "kg-hud"; b.textContent = "💌"; b.title = "信匣"; b.setAttribute("aria-label", "信匣"); hud.appendChild(b); b.addEventListener("click", () => { seen = b.dataset.sig; store.set("nest.king.seen", seen); b.classList.remove("dot"); openBox(); }); style(); }
  if (b) { b.hidden = !show; b.dataset.sig = sig; b.classList.toggle("dot", seen !== sig && k.step !== "done"); }
  let g = document.getElementById("kg-goal"); if (hud && !g) { g = document.createElement("button"); g.type = "button"; g.id = "kg-goal"; g.addEventListener("click", walk); hud.appendChild(g); style(); }
  if (g) { const t = GOAL[k.step]; g.hidden = !t; if (t) g.innerHTML = `<i>${k.step === "bottle" ? "🍾" : "🐟"}</i><span>${k.step === "mate" && k.haveMate ? "带香鱼去溪口" : t}${k.step === "scent" ? ` ${k.scent.length}/3` : ""}</span><b>过去</b>`; }
  const apps = document.querySelector(".ph-apps"); if (show && apps && !document.getElementById("kg-app")) { const a = document.createElement("button"); a.type = "button"; a.id = "kg-app"; a.innerHTML = '<span class="ai">💌</span><span class="al">信匣</span>'; a.addEventListener("click", (e) => { e.stopPropagation(); if (window.NEST_VIEW && window.NEST_VIEW.closeSheet) window.NEST_VIEW.closeSheet(); openBox(); }); apps.appendChild(a); }
  if (k.step === "bottle" && !hinted && R() && R().lifeReady) { hinted = true; R().lifeReady.then(() => setTimeout(() => S().say("码头边好像漂来了什么东西，闪闪的"), 2600)); }
  if (k.step === "duel" && store.get("nest.king1.won")) { store.set("nest.king1.won", ""); king("win").catch(() => store.set("nest.king1.won", "1")); }
}
addEventListener("nest:life", entry); setTimeout(entry, 3000);
// 刚钓上来的香鱼要等进度刷新才认得；在樱花岛上、轮到请搭档时勤快一点
setInterval(() => { const k = K(); if (!document.hidden && !playing && k && k.open && k.step === "mate" && !k.haveMate && R() && R().isle && R().isle() === "sakura") LIFE().refresh(); }, 7000);
window.NEST_KINGS = { tick, spots, box: openBox, duel: once(duel), say };
