// v86 更新公告：新版本第一次打开时弹一次（每台设备各记各的），平时点手机桌面的 📢 或者「怎么玩」旁边的「公告」再看。
// 内容在 newsdata.js。只在刚打开的头一分钟里、手上没别的事时才弹；错过了就只亮红点，不打断人玩。
import { NEWS } from "./newsdata.js?v=97";
import { ambientState } from "./ambient.js?v=97";

const KEY = "nest.news", PAGE = 4;
const $ = (q, el = document) => el.querySelector(q);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const LIST = [...NEWS].sort((a, b) => b.v - a.v), TOP = LIST[0].v;
let memo = null; // 无痕模式存不下来时，至少这次打开不重复弹
const seen = () => { if (memo != null) return memo; try { return +localStorage.getItem(KEY) || 0; } catch { return 0; } };
const markSeen = () => { memo = TOP; try { localStorage.setItem(KEY, TOP); } catch { /* 无痕模式 */ } dots(); };
// 第一次见到公告的设备：只把最新一条算新的，不然满屏都是"新"
const isNew = (n, from) => (from ? n.v > from : n.v === TOP);

let ui = null, back = null;
function open() {
  if (ui) return;
  const from = seen();
  let shown = Math.max(PAGE, LIST.filter((n) => isNew(n, from)).length);
  back = document.activeElement;
  ui = document.createElement("div");
  ui.className = "news-ov";
  ui.innerHTML = `<div class="news" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="news-t"><div class="news-top"><h2 id="news-t">小岛公告</h2></div><div class="news-list" tabindex="-1"></div><div class="news-foot"><button type="button" data-n="close">知道啦</button></div></div>`;
  const paint = () => {
    $(".news-list", ui).innerHTML = LIST.slice(0, shown).map((n) => {
      const [, m, d] = n.date.split("-");
      return `<section><p class="news-d">${+m} 月 ${+d} 日${isNew(n, from) ? "<b>新</b>" : ""}</p><h3>${esc(n.title)}</h3><ul>${n.items.map(([i, t, s]) => `<li><i aria-hidden="true">${i}</i><div><b>${esc(t)}</b><span>${esc(s)}</span></div></li>`).join("")}</ul></section>`;
    }).join("") + (shown < LIST.length ? `<button type="button" class="news-more" data-n="more">看更早的</button>` : "");
  };
  paint();
  ui.addEventListener("click", (e) => {
    const b = e.target.closest("[data-n]");
    if (e.target === ui || (b && b.dataset.n === "close")) close();
    else if (b) { shown += PAGE; paint(); $(".news-list", ui).focus({ preventScroll: true }); }
  });
  ui.addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Escape") close(); }); // 别让空格、方向键传到岛上去
  document.body.appendChild(ui);
  $(".news", ui).focus({ preventScroll: true });
  markSeen();
}
function close() {
  if (!ui) return;
  ui.remove(); ui = null;
  if (back && back.isConnected && back.focus) back.focus({ preventScroll: true });
  if (waiting) settle();
}

/* 入口上的红点 */
function dots() {
  const on = seen() < TOP;
  for (const b of document.querySelectorAll('[data-ph="news"], [data-news]')) {
    let d = $(".dot", b);
    if (on && !d) { d = document.createElement("i"); d.className = "dot"; b.append(d); }
    if (!on && d) d.remove();
  }
}
dots();
document.addEventListener("click", (e) => { if (e.target.closest("[data-news]")) open(); });

/* 自动弹出：进了门、选好了身份、小岛出来了、出货结算单之类的都关掉了，再弹 */
export const BUSY = ".l-modal:not([hidden]), .l-photo:not([hidden]), .catch-card, .reel, .reel-ov, .rec-ov, .mini-ov, .whisk, #nest-in";
function free() {
  const app = $("#app"), sc = $("#scene"), b = document.body.classList;
  if (document.hidden || !app || app.hidden || !sc || sc.classList.contains("loading3d") || sc.classList.contains("rising")) return false;
  if (!window.NEST_SOCIAL || !window.NEST_SOCIAL.me()) return false;
  if (b.contains("king-on") || b.contains("king-story") || (b.contains("immersive") && !b.contains("sheet-closed")) || ambientState().fishing) return false;
  return !document.querySelector(BUSY);
}
// 和鱼王开场动画的约定：公告先弹，关掉（或者确定不弹）以后它再播。还没定下来之前 NEST_NEWS_BUSY 一直是 true
let waiting = LIST.some((n) => !n.quiet && n.v > seen());
function settle() { waiting = false; window.NEST_NEWS_BUSY = false; dispatchEvent(new Event("nest:news-closed")); }
window.NEST_NEWS_BUSY = waiting;
if (waiting) {
  let t0 = 0, calm = 0; // 从小岛出来那一刻开始算：输暗号、加载、播鱼王开场的时间都不算
  const timer = setInterval(() => {
    const app = $("#app"), b = document.body.classList;
    if (!app || app.hidden || $("#scene").matches(".loading3d, .rising")) return; // v90：小岛还在往上浮
    if (b.contains("king-on") || b.contains("king-story")) { t0 = calm = 0; return; }
    t0 ||= Date.now();
    const age = Date.now() - t0;
    if (ui || seen() >= TOP || age > 60000) { clearInterval(timer); if (!ui) settle(); return; } // 自己先点开看了：等关掉时再 settle
    const life = window.NEST_LIFE && window.NEST_LIFE.state && window.NEST_LIFE.state(); // 出货结算单要等它，让结算单先弹
    calm = free() && (life || age > 12000) ? calm + 1 : 0;
    if (calm >= 3) { clearInterval(timer); open(); }
  }, 400);
}

window.NEST_NEWS = { open, close };
