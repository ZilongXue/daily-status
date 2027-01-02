// v95 自动换上新版本：存到手机主屏幕 / Mac 程序坞的小窝会在后台一直活着，以前要先退掉后台再进，才能拿到新代码。
//   什么时候问：切回来、点回这个窗口、网络恢复，还有开着的时候每 10 分钟一次。问的就是首页本身，看里面的 ?v= 是几，不用另外维护版本文件。
//   什么时候换：离开（没碰过屏幕）超过 1 分钟再回来，或者开着但 3 分钟没动，就自己重新加载。
//   不打断人：正在玩的时候只在上面冒一个小条，点了才换；钓鱼、小游戏、弹窗、写到一半的字、正在放歌、没勾「记住这台设备」时都不自动换。
import { BUSY } from "./news.js?v=97";
import { ambientState } from "./ambient.js?v=97";

const MINE = +new URL(import.meta.url).searchParams.get("v") || 0;
const AWAY = 60e3, IDLE = 180e3, EVERY = 600e3, SHOW = 20e3, KEY_TRY = "nest.update";
let latest = MINE, touched = Date.now(), asked = Date.now(), asking = null, going = false, pill = null, pillT = 0;

for (const t of ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"]) addEventListener(t, (e) => {
  if (t === "pointermove" && e.pointerType === "mouse" && !document.hasFocus()) return; // 电脑上鼠标只是路过没激活的窗口，不算在玩
  touched = Date.now();
}, { capture: true, passive: true });

const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
async function ask() {
  asked = Date.now();
  for (const wait of [0, 1500, 4000]) { // 手机刚切回来那一下网络常常还没醒，多试两次
    if (wait) await sleep(wait);
    try {
      const r = await fetch("./", { cache: "no-store" });
      const m = r.ok && /update\.js\?v=(\d+)/.exec(await r.text());
      if (m) { latest = +m[1]; return; }
    } catch { /* 断网：下次再问 */ }
  }
}
const check = () => (asking ||= ask().finally(() => { asking = null; }));

// 同一个版本 10 分钟内只自动试一次：万一重新加载后拿到的还是旧的，不会来回刷
const tried = () => { try { const t = JSON.parse(sessionStorage.getItem(KEY_TRY) || "{}"); return t.v === latest && Date.now() - t.at < EVERY; } catch { return true; } };
const fresh = () => latest > MINE && !going && !tried();

const typing = () => [...document.querySelectorAll("textarea, input:not([type=range]):not([type=checkbox]):not([type=file])")].some((x) => x.value && x.getClientRects().length);
const inGame = () => document.body.matches(".king-on, .king-story, .photo-on") || ambientState().fishing || !!document.querySelector(BUSY + ", .scene.loading3d, .scene.rising, .news-ov, .edit-bar:not([hidden])");
/* global KEY, BLOB, KEY_PREFIX, store */ // app.js 的全局变量
const remembered = () => !KEY || !!(BLOB && store.get(KEY_PREFIX + BLOB.salt)); // 没记住暗号的设备，重新加载就要再输一遍
const music = () => !!(window.NEST_RECORD && window.NEST_RECORD.now().playing); // 重新加载后浏览器不许自己接着放
const safe = () => !document.hidden && !inGame() && !typing() && !music() && remembered();

function swap() {
  if (going) return;
  try { sessionStorage.setItem(KEY_TRY, JSON.stringify({ v: latest, at: Date.now() })); } catch { /* 无痕模式 */ }
  going = true;
  show("正在换上新版本…");
  setTimeout(() => location.reload(), 450);
}
function show(text) {
  if (!pill) {
    pill = document.createElement("button");
    pill.type = "button"; pill.className = "upd"; pill.setAttribute("aria-live", "polite");
    pill.addEventListener("click", swap);
    document.body.appendChild(pill);
  }
  pill.textContent = text;
  clearTimeout(pillT);
  if (!going) pillT = setTimeout(hide, SHOW); // 不理它就自己收起来，10 分钟后再提醒
}
function hide() { clearTimeout(pillT); if (pill && !going) { pill.remove(); pill = null; } }
function offer() { if (!document.hidden && !inGame()) show("小岛有新版本，点一下换上"); }

async function back() {
  if (document.hidden || going) return;
  const t0 = Date.now(), away = t0 - touched;
  if (away < AWAY && t0 - asked < AWAY) return; // 来回切得很勤，不用每次都问
  await check();
  if (!fresh()) return;
  if (away >= AWAY && (touched <= t0 || Date.now() - t0 < 5000) && safe()) swap(); else offer();
}
document.addEventListener("visibilitychange", back);
addEventListener("focus", back);
addEventListener("pageshow", (e) => { if (e.persisted) back(); });
addEventListener("online", back);

setInterval(async () => {
  if (document.hidden || going) return;
  if (Date.now() - asked >= EVERY) { await check(); if (fresh()) offer(); }
  if (fresh() && Date.now() - touched >= IDLE && safe()) swap();
  if (pill && !going && inGame()) hide();
}, 15e3);
