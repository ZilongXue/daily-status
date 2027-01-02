// v84 唱片机：小屋里点留声机（或者手机桌面的 🎵）打开。自带六张唱片（music/*.mp3，谱子在 tools/music/compose.py），
// 也能放自己手机里的歌——歌只存在这台设备的 IndexedDB 里，不上传、不进仓库。
//   出了屋子、坐船去别的岛都接着放；放唱片时 ambient.js 的八音盒让位，海浪和虫鸣还在。
//   🔇 静音、切到后台、鱼王对决时先停住，回来接着放。
// v93 贴链接：B 站 / 网易云的链接用它们官方的网页播放器放（一个小窗，iframe）。跨站的播放器我们管不了暂停和进度，
//   只能开和关；关上播放器时小窗缩到左上角接着放（不能把 iframe 搬家，一搬就重新加载，所以整个 .rec-ov 变成小窗）。
// 用一个 <audio> 放：点下去的那一刻先放一圈"落针"的沙沙声（手机只认手指点下去那一刻的 play），歌下载好了再换上去。
// 状态变了发 nest:record 事件，life3d 让留声机转起来。
import { setRecord, ambientState } from "./ambient.js?v=93";

const V = new URL(import.meta.url).search;
const $ = (q, el = document) => el.querySelector(q);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* 无痕模式 */ } } };
const say = (t) => (ui ? note(t) : window.NEST_SOCIAL && window.NEST_SOCIAL.say && window.NEST_SOCIAL.say(t)); // 播放器开着就写在它下面，不然让小伙伴说

/* ------------------------------------------------------------ 唱片 */
const flake = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
const RECORDS = [
  { id: "seaside", name: "海边的下午", by: "小窝原创 · 吉他和颤音琴", label: "#ff9d7a", art: `<rect width="100" height="100" fill="#ffd9a8"/><circle cx="66" cy="42" r="20" fill="#ff8f6b"/><path d="M0 58q12-7 25 0t25 0 25 0 25 0v42H0z" fill="#6cc6d6"/><path d="M0 72q12-7 25 0t25 0 25 0 25 0v28H0z" fill="#3fa3bd"/><path d="M0 86q12-6 25 0t25 0 25 0 25 0v14H0z" fill="#fff3dc"/><path d="M20 30q5-6 9 0 4-6 9 0M36 18q4-5 7 0 3-5 7 0" fill="none" stroke="#8a5a4a" stroke-width="2.4" stroke-linecap="round"/>` },
  { id: "hearth", name: "炉火旁", by: "小窝原创 · 钢琴圆舞曲", label: "#f2a03d", art: `<rect width="100" height="100" fill="#8c3f3f"/><path d="M14 100V40q0-22 36-22t36 22v60z" fill="#5c2730"/><path d="M50 30c4 16 22 22 22 42a22 20 0 0 1-44 0c0-12 8-16 10-26 6 4 8 8 8 12 4-8 6-16 4-28z" fill="#ff8a3c"/><path d="M51 54c2 9 11 12 11 22a12 11 0 0 1-24 0c0-8 6-9 7-15 3 2 5 4 5 7 1-5 2-8 1-14z" fill="#ffd66b"/><path d="M24 92h52" stroke="#c98a58" stroke-width="7" stroke-linecap="round"/>` },
  { id: "snow", name: "落雪", by: "小窝原创 · 钢片琴和竖琴", label: "#8fb4e8", art: `<rect width="100" height="100" fill="#a9c6ee"/><path d="M0 74q26-20 52-6t48-8v40H0z" fill="#dfeafb"/><path d="M0 86q34-12 60-3t40-3v20H0z" fill="#fff"/><path d="M70 72l-13 0 7-11h-5l8-12h-4l7-12 7 12h-4l8 12h-5l7 11z" fill="#4f8f86"/>${[[16, 20, 3.5], [36, 34, 2.5], [54, 14, 3], [84, 24, 3.5], [24, 52, 3], [46, 50, 2], [90, 46, 2.2], [8, 40, 2]].map((f) => flake(...f)).join("")}` },
  { id: "goodnight", name: "晚安，小岛", by: "小窝原创 · 吉他摇篮曲", label: "#c9b6ff", art: `<rect width="100" height="100" fill="#333a6e"/><path d="M62 16a22 22 0 1 0 18 34 18 18 0 0 1-18-34z" fill="#ffe9a8"/><path d="M0 76h100v24H0z" fill="#232a55"/><path d="M14 76q16-20 38 0z" fill="#56699c"/><path d="M58 84h26M64 91h15" stroke="#ffe9a8" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>${[[20, 22, 1.8], [36, 38, 1.4], [14, 48, 1.3], [90, 22, 1.5], [44, 16, 1.2]].map((f) => flake(...f)).join("")}` },
  { id: "canon", name: "卡农", by: "帕赫贝尔 · 钢琴、吉他、钢片琴", label: "#9fd8c4", art: `<rect width="100" height="100" fill="#dff1e4"/><g fill="none" stroke-width="9"><circle cx="38" cy="42" r="19" stroke="#ff9fb4"/><circle cx="62" cy="42" r="19" stroke="#ffcf6b"/><circle cx="50" cy="62" r="19" stroke="#6fc2ae"/><path d="M47.6 25.6a19 19 0 0 1 9.4 16" stroke="#ff9fb4"/></g>` },
  { id: "prelude", name: "C 大调前奏曲", by: "巴赫 · 钢琴", label: "#e8708e", art: `<rect width="100" height="100" fill="#f6dfe2"/><path d="M14 42l14-7 14-7 14-8 14-7" fill="none" stroke="#e8a3b2" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><g fill="#d8587a"><circle cx="14" cy="44" r="5"/><circle cx="29" cy="37" r="5"/><circle cx="44" cy="29" r="5"/><circle cx="59" cy="21" r="5"/><circle cx="74" cy="13" r="5"/></g><path d="M0 60h100v40H0z" fill="#fffaf2"/><path d="M20 60v40M40 60v40M60 60v40M80 60v40" stroke="#e3cfd0" stroke-width="2"/><path d="M14 60h12v23H14zM34 60h12v23H34zM74 60h12v23H74z" fill="#4a3a48"/>` },
];
const ownArt = (r) => { let h = 0; for (const c of r.name) h = (h * 31 + c.codePointAt(0)) % 360; r.label = `hsl(${h} 70% 72%)`; return `<rect width="100" height="100" fill="hsl(${h} 70% 82%)"/><circle cx="82" cy="16" r="34" fill="hsl(${(h + 40) % 360} 80% 88%)"/><path d="M38 70V34l30-7v36" fill="none" stroke="#fffdf8" stroke-width="6" stroke-linejoin="round"/><ellipse cx="30" cy="71" rx="10" ry="8" fill="#fffdf8"/><ellipse cx="60" cy="64" rx="10" ry="8" fill="#fffdf8"/>`; };
const art = (r) => `<svg viewBox="0 0 100 100" aria-hidden="true">${r.art}</svg>`;

/* ------------------------------------------------------------ 自己的歌：信息和文件分两张表，列清单时不用把歌都读出来 */
let own = [], dbP = null;
const db = () => (dbP ||= new Promise((ok, no) => {
  const r = indexedDB.open("nest-music", 1);
  r.onupgradeneeded = () => { r.result.createObjectStore("info", { keyPath: "id" }); r.result.createObjectStore("file"); };
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
}).catch((e) => { dbP = null; throw e; }));
const req = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const write = async (fn) => { const t = (await db()).transaction(["info", "file"], "readwrite"); fn(t.objectStore("info"), t.objectStore("file")); await new Promise((ok, no) => { t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); }); };
const SITES = { bili: "B 站", ne: "网易云" };
const dress = (x) => { const r = { ...x, own: true, by: x.link ? `${SITES[x.link.site]} · 贴的链接` : "自己的歌 · 只在这台设备上" }; r.art = ownArt(r); return r; };
const ownP = db().then((d) => req(d.transaction("info").objectStore("info").getAll())).then((l) => { own = l.map(dress); }).catch(() => {});
const all = () => [...RECORDS, ...own];

/* ------------------------------------------------------------ 放 */
const el = new Audio(); el.preload = "auto";
let cur = null, playing = false, loading = false, ready = false, held = false, token = 0, url = null, inside = false;
let one = false;
try { const s = JSON.parse(store.get("nest.record") || "{}"); one = !!s.one; cur = s.id || null; } catch { /* 存坏了就当没有 */ }
const rec = () => all().find((r) => r.id === cur) || RECORDS[0];
const muted = () => store.get("nest.mute") === "1";
const save = () => store.set("nest.record", JSON.stringify({ id: cur, one }));

// 落针：1.2 秒的沙沙声，偶尔一声轻轻的"啪"
const needle = (() => {
  const sr = 16000, n = sr * 1.2, b = new DataView(new ArrayBuffer(44 + n * 2)), w = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF"); b.setUint32(4, 36 + n * 2, true); w(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, sr, true); b.setUint32(28, sr * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, "data"); b.setUint32(40, n * 2, true);
  let lp = 0, pop = 0;
  for (let i = 0; i < n; i++) {
    lp += ((Math.random() * 2 - 1) - lp) * 0.3;
    if (Math.random() < 9 / sr) pop = (Math.random() < 0.5 ? -1 : 1) * (0.1 + Math.random() * 0.25);
    b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, lp * 0.05 + pop)) * 32767, true);
    pop *= -0.72;
  }
  return URL.createObjectURL(new Blob([b.buffer], { type: "audio/wav" }));
})();

// 自己的歌一般录得比自带的响一倍，收一点；出了屋子轻一点，钓鱼时再让一让（iPhone 不让网页改音量，那边就按原样放）
const wantVol = () => (rec().own ? 0.5 : 1) * (inside ? 1 : 0.75) * (ambientState().fishing ? 0.55 : 1);
const isLink = () => !!rec().link;
function emit() {
  setRecord(playing && !held);
  dispatchEvent(new CustomEvent("nest:record", { detail: now() }));
  paint();
}
const now = () => ({ playing: playing && !held, name: rec().name });
const blocked = () => muted() || document.hidden || document.body.classList.contains("king-on");

async function fetchSong(r) {
  if (r.own) { const f = await req((await db()).transaction("file").objectStore("file").get(r.id)); if (!f) throw new Error("gone"); return new Blob([f.buf], { type: f.type }); }
  const res = await fetch(`music/${r.id}.mp3${V}`); // 整首拿下来再放：service worker 能缓存，断网也能听
  if (!res.ok) throw new Error("http " + res.status);
  return res.blob();
}
const unmute = () => { if (muted()) { store.set("nest.mute", "0"); say("小岛的声音是关着的，已经顺手打开了 🔈"); } };
async function play(id) { // 必须在点击里直接调用
  unmute();
  const my = ++token, t0 = performance.now();
  cur = id || rec().id; save();
  if (isLink()) { el.pause(); loading = ready = held = false; playing = true; if (!ui) open(); mount(rec().link); emit(); tick(); return; }
  unmount();
  playing = loading = true; ready = held = false;
  el.loop = true; el.src = needle; el.volume = 0.6;
  el.play().catch(() => {});
  emit();
  try {
    const blob = await fetchSong(rec());
    await new Promise((ok) => setTimeout(ok, Math.max(0, 900 - (performance.now() - t0))));
    if (my !== token) return;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob);
    el.loop = false; el.src = url; el.volume = wantVol();
    loading = false; ready = true;
    if (playing && !held) await el.play();
  } catch (e) {
    if (my !== token || (e && e.name === "AbortError")) return;
    stop(); ready = false;
    say(rec().own ? "这首歌放不出来，删掉重新加一次试试" : "唱片没拿下来，网络好一点再试试");
  }
  if (my === token) emit();
}
function stop() { playing = loading = false; el.pause(); unmount(); emit(); if (ui && ui.classList.contains("mini")) destroy(); }
function toggle() {
  if (playing) { if (loading) token++; stop(); return; }
  if (!ready) { play(); return; }
  unmute();
  playing = true; held = false; el.volume = wantVol(); el.play().catch(() => stop()); emit();
}
// 自动接着放时跳过贴的链接：没有手指点那一下，别家的播放器多半不肯自己响
function step(d, auto) { const l = all().filter((r) => !auto || !r.link || r.id === rec().id), i = l.findIndex((r) => r.id === rec().id); play(l[(i + d + l.length) % l.length].id); }
el.addEventListener("ended", () => { if (!ready || !playing) return; if (one) { el.currentTime = 0; el.play().catch(stop); } else step(1, true); });
function sync() {
  if (!playing) return;
  if (isLink()) { if (muted() || document.body.classList.contains("king-on")) stop(); return; } // 别家的播放器没法暂停，只能关掉
  const h = blocked();
  if (h !== held) { held = h; if (h) el.pause(); else el.play().catch(stop); emit(); }
  if (ready && !held) { const w = wantVol(), d = w - el.volume; if (Math.abs(d) > 0.01) el.volume = Math.max(0, Math.min(1, el.volume + Math.max(-0.15, Math.min(0.15, d)))); }
}
setInterval(sync, 300);
document.addEventListener("visibilitychange", sync);
addEventListener("nest:home", (e) => { inside = !!e.detail.inside; });

/* ------------------------------------------------------------ 播放器 */
const I = {
  play: `<svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>`,
  pause: `<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4.4" height="14" rx="1.6"/><rect x="13.6" y="5" width="4.4" height="14" rx="1.6"/></svg>`,
  stop: `<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2.4"/></svg>`,
  next: `<svg viewBox="0 0 24 24"><path d="M5 6.2v11.6a1 1 0 0 0 1.55.83L15 13v4.8a1.2 1.2 0 0 0 1.2 1.2h.6a1.2 1.2 0 0 0 1.2-1.2V6.2A1.2 1.2 0 0 0 16.800 5h-.6A1.2 1.2 0 0 0 15 6.2V11L6.550 5.370A1 1 0 0 0 5 6.200z"/></svg>`,
};
const APP_OLD = /NestApp\/1\b/.test(navigator.userAgent); // 旧版安卓 App 没接文件选择器，点了没反应
let ui = null, askDel = null, seeking = false, adding = false;
const NOTE = "加的歌和链接只存在这台设备上，不会上传；想让对方也听到，要在对方的手机上也加一次。";
const mmss = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "–:––");
function open() {
  if (ui) { ui.classList.remove("mini"); return; }
  ui = document.createElement("div");
  ui.className = "rec-ov";
  ui.innerHTML = `<div class="rec" role="dialog" aria-label="唱片机">
    <button type="button" class="rec-x" data-r="close" aria-label="关上">×</button>
    <div class="rec-deck"><div class="rec-plate"><div class="rec-disc"><i></i></div></div><svg class="rec-arm" viewBox="0 0 60 120" aria-hidden="true"><circle cx="44" cy="14" r="11" fill="#e9b24c"/><circle cx="44" cy="14" r="5" fill="#fff0c9"/><path d="M44 14v56L26 98" fill="none" stroke="#e9b24c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="15" y="92" width="14" height="20" rx="4" transform="rotate(32 22 102)" fill="#6a4a5a"/></svg><div class="rec-cover"></div><div class="rec-win" hidden></div><div class="rec-strip"><button type="button" data-r="grow" aria-label="打开唱片机"></button><button type="button" data-r="stop" aria-label="关掉">×</button></div></div>
    <div class="rec-info"><b></b><small></small></div>
    <div class="rec-bar"><span data-t="a">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="进度"><span data-t="b">–:––</span></div>
    <div class="rec-ctl"><button type="button" class="rec-one" data-r="one"></button><button type="button" class="prev" data-r="prev" aria-label="上一张">${I.next}</button><button type="button" class="big" data-r="toggle"></button><button type="button" data-r="next" aria-label="下一张">${I.next}</button><button type="button" class="rec-add" data-r="add" aria-expanded="false">＋ 加歌</button></div>
    <form class="rec-form" hidden>
      <label class="rec-file">选手机里的歌（mp3、m4a）<input type="file" accept="audio/*,.mp3,.m4a,.aac,.wav,.flac,.ogg" multiple></label>
      <textarea rows="2" aria-label="B 站或网易云的链接" placeholder="或者贴 B 站、网易云的分享链接"></textarea>
      <div><input type="text" maxlength="40" aria-label="名字" placeholder="名字（可以不填）"><button type="submit">加上</button></div>
    </form>
    <div class="rec-list"></div>
    <p class="rec-note">${NOTE}</p></div>`;
  document.body.appendChild(ui);
  ui.addEventListener("click", onClick);
  const bar = $("input[type=range]", ui), file = $("input[type=file]", ui);
  bar.addEventListener("input", () => { seeking = true; $("[data-t=a]", ui).textContent = mmss((bar.value / 1000) * el.duration); });
  bar.addEventListener("change", () => { seeking = false; if (ready && isFinite(el.duration)) el.currentTime = (bar.value / 1000) * el.duration; tick(); });
  file.addEventListener("click", (e) => { if (APP_OLD) { e.preventDefault(); note("现在装的 App 还选不了文件，要换成新版 App。先用手机浏览器打开小窝也能加歌。"); } });
  file.addEventListener("change", () => { const l = [...file.files]; file.value = ""; addSongs(l); });
  $(".rec-form", ui).addEventListener("submit", (e) => { e.preventDefault(); addLink(); });
  paint(); tick();
  ownP.then(() => paint());
}
function destroy() { if (ui) ui.remove(); ui = null; askDel = null; seeking = adding = false; }
function close() { if (ui && playing && isLink()) { adding = false; askDel = null; paint(); ui.classList.add("mini"); } else destroy(); }

// 官方播放器的小窗。尺寸固定、整体缩放，缩成小窗时里面不会重新排版
const FRAME = {
  bili: (l) => [`https://player.bilibili.com/player.html?isOutside=true&${l.id.startsWith("BV") ? "bvid" : "aid"}=${l.id}&p=${l.p || 1}&autoplay=1&danmaku=0`, 360, 203],
  ne: (l) => [`https://music.163.com/outchain/player?type=${l.type}&id=${l.id}&auto=1&height=${l.type === 2 ? 66 : 90}`, 330, l.type === 2 ? 86 : 110],
};
function mount(link) {
  const win = $(".rec-win", ui), [src, w, h] = FRAME[link.site](link), f = document.createElement("iframe");
  f.src = src; f.title = `${SITES[link.site]}播放器`; f.allow = "autoplay; encrypted-media; fullscreen"; f.allowFullscreen = true;
  f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation allow-forms"); // 不让它把整个小窝跳走
  f.width = w; f.height = h;
  ui.style.setProperty("--fw", w); ui.style.setProperty("--fh", h);
  win.replaceChildren(f); win.hidden = false; ui.classList.add("link"); $(".rec", ui).scrollTop = 0;
}
function unmount() { if (!ui) return; const win = $(".rec-win", ui); win.replaceChildren(); win.hidden = true; ui.classList.remove("link"); }
const note = (t) => { const p = ui && $(".rec-note", ui); if (p) { p.textContent = t; p.classList.add("hot"); p.scrollIntoView({ block: "nearest" }); } };
function onClick(e) {
  if (e.target === ui) return close();
  const b = e.target.closest("[data-r]"); if (!b) return;
  const k = b.dataset.r, id = b.dataset.id;
  if (k !== "del") askDel = null;
  if (k === "close") close();
  if (k === "grow") open();
  if (k === "stop") stop();
  if (k === "add") { adding = !adding; paint(); if (adding) $(".rec-form", ui).scrollIntoView({ block: "nearest" }); }
  if (k === "toggle") toggle();
  if (k === "next") step(1);
  if (k === "prev") step(-1);
  if (k === "one") { one = !one; save(); paint(); }
  if (k === "pick") { if (id === rec().id && (playing || ready)) toggle(); else play(id); }
  if (k === "del") { if (askDel === id) { askDel = null; drop(id); } else { askDel = id; paint(); } }
}
function paint() {
  if (!ui) return;
  const r = rec(), on = playing && !held;
  ui.classList.toggle("on", on);
  $(".rec-info b", ui).textContent = r.name;
  $(".rec-info small", ui).textContent = loading ? "正在放上唱片…" : playing && r.link ? r.link.site === "ne" ? "如果时长一直是 00:00，就是网易云不让在外面放" : "没自动响的话，在小窗里点一下播放" : r.by;
  $(".rec-disc", ui).style.setProperty("--lb", r.label);
  const cv = $(".rec-cover", ui); if (cv.dataset.id !== r.id) { cv.dataset.id = r.id; cv.innerHTML = art(r); }
  const t = $("[data-r=toggle]", ui); t.innerHTML = playing ? (r.link ? I.stop : I.pause) : I.play; t.setAttribute("aria-label", playing ? (r.link ? "关掉" : "暂停") : "播放");
  $(".rec-bar", ui).hidden = !!r.link;
  $("[data-r=grow]", ui).textContent = `⤢ ${r.name}`;
  $(".rec-form", ui).hidden = !adding; $("[data-r=add]", ui).setAttribute("aria-expanded", adding);
  $("[data-r=one]", ui).textContent = one ? "单曲循环" : "顺序播放";
  $("[data-r=one]", ui).classList.toggle("sel", one);
  $(".rec-list", ui).innerHTML = all().map((x) => `<div class="rec-it ${x.id === r.id ? "sel" : ""}"><button type="button" data-r="pick" data-id="${x.id}">${art(x)}<span>${esc(x.name)}</span></button>${x.own ? `<button type="button" class="rec-del ${askDel === x.id ? "ask" : ""}" data-r="del" data-id="${x.id}" aria-label="删掉 ${esc(x.name)}">${askDel === x.id ? "删掉？" : "×"}</button>` : ""}</div>`).join("");
}
function tick() {
  if (!ui || seeking) return;
  const d = ready ? el.duration : NaN, c = ready ? el.currentTime : 0;
  $("[data-t=a]", ui).textContent = mmss(c); $("[data-t=b]", ui).textContent = mmss(d);
  const bar = $("input[type=range]", ui); bar.disabled = !isFinite(d); bar.value = isFinite(d) && d ? (c / d) * 1000 : 0; bar.style.setProperty("--p", bar.value / 10 + "%");
}
el.addEventListener("timeupdate", tick);
el.addEventListener("loadedmetadata", tick);

/* ------------------------------------------------------------ 加歌 / 删歌 */
// 先试着打开一下：音乐 App 里下载的歌多半加了密（.ncm、.qmc 之类），放不出来就直说
const canPlay = (f) => new Promise((ok) => {
  const a = new Audio(), u = URL.createObjectURL(f), end = (v) => { clearTimeout(tm); a.removeAttribute("src"); URL.revokeObjectURL(u); ok(v); }, tm = setTimeout(() => end(false), 8000);
  a.preload = "metadata"; a.onloadedmetadata = () => end(a.duration > 0); a.onerror = () => end(false); a.src = u; a.load();
});
async function addSongs(files) {
  let first = null;
  for (const f of files) {
    const name = f.name.replace(/\.[^.]+$/, "").trim() || "一首歌";
    if (!(await canPlay(f))) { note(`「${name}」打不开。音乐 App 里下载的歌常常加了密，换成普通的 mp3 或 m4a 就行。`); continue; }
    const x = { id: "own-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, at: Date.now() };
    try { const buf = await f.arrayBuffer(); await write((i, d) => { i.put(x); d.put({ buf, type: f.type || "audio/mpeg" }, x.id); }); }
    catch { note(`「${name}」没存下来，可能是手机空间不够，或者开着无痕模式。`); continue; }
    own.push(dress(x)); first ||= x.id;
  }
  if (!first) return;
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); // 请浏览器别在空间紧张时清掉
  adding = false; paint();
  play(first);
}
// 贴的链接：B 站认 BV 号 / av 号，网易云认单曲、歌单、专辑。App 里分享出来的是短链接（b23.tv / 163cn.tv），
// 浏览器跨站查不了它指向哪，请后端跟一下跳转（POST /link）
function parseLink(s) {
  const bv = s.match(/\bBV[0-9A-Za-z]{10}\b/), av = s.match(/bilibili\.com\/video\/av(\d+)/i), p = s.match(/[?&]p=(\d{1,4})\b/);
  if (bv || av) return { site: "bili", id: bv ? bv[0] : av[1], p: p ? +p[1] : 1 };
  const ne = s.match(/music\.163\.com\/\S*?(song|playlist|album)(?:\/|\?(?:[^\s#]*?&)?id=)(\d+)/);
  return ne ? { site: "ne", type: { song: 2, playlist: 0, album: 1 }[ne[1]], id: ne[2] } : null;
}
const titleOf = (s) => { // 分享文字里带的名字：【标题-哔哩哔哩】、分享某某的单曲《歌名》
  const m = s.match(/【(.+?)(?:[-_]哔哩哔哩)?】/) || s.match(/《(.+?)》/); return m ? m[1].trim() : ""; };
async function addLink() {
  const box = $(".rec-form textarea", ui), nameEl = $(".rec-form input[type=text]", ui), btn = $(".rec-form [type=submit]", ui), text = box.value.trim();
  let link = parseLink(text);
  const short = !link && text.match(/https?:\/\/(?:b23\.tv|163cn\.tv)\/[0-9A-Za-z]+/);
  if (short) {
    btn.disabled = true; btn.textContent = "查链接…";
    try {
      const S = window.NEST_SOCIAL, r = await fetch(S.API + "/link", { method: "POST", headers: { authorization: "Bearer " + (await S.token()), "content-type": "application/json" }, body: JSON.stringify({ url: short[0] }) });
      link = r.ok ? parseLink((await r.json()).url || "") : null;
    } catch { link = null; }
    btn.disabled = false; btn.textContent = "加上";
    if (!link) return note("这个短链接没查到指向哪里。在浏览器里打开它，再把地址栏里的长链接贴过来就行。");
  }
  if (!link) return note("没认出来。B 站要视频链接，网易云要单曲、歌单或专辑的链接。");
  const x = { id: "own-" + Date.now().toString(36), name: (nameEl.value.trim() || titleOf(text) || `${SITES[link.site]} ${link.id}`).slice(0, 60), at: Date.now(), link };
  try { await write((i) => i.put(x)); } catch { return note("没存下来，可能是手机空间不够，或者开着无痕模式。"); }
  own.push(dress(x)); box.value = nameEl.value = "";
  adding = false; paint();
  const p = ui && $(".rec-note", ui); if (p) { p.textContent = NOTE; p.classList.remove("hot"); }
  play(x.id);
}
async function drop(id) {
  const was = rec().id === id;
  try { await write((i, d) => { i.delete(id); d.delete(id); }); } catch { note("没删掉，再试一次"); return; }
  own = own.filter((r) => r.id !== id);
  if (was) { token++; ready = false; cur = RECORDS[0].id; save(); stop(); tick(); } else paint();
}

window.NEST_RECORD = { open, close, toggle, now, parseLink };
