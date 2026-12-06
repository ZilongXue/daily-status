// 鱼的小图：发布前拍好的图集（fishatlas.webp，tools/fishatlas/build.js 生成），用 CSS 背景切出一格。
// 不用现场 3D 渲染，打开图鉴、钓到鱼、翻背包都是零开销。剪影（还没钓到的）= 同一格 + CSS 滤镜压黑。
// 普通脚本（social.js）没法 import，这里顺手挂到 window.NEST_FISHICON。
import { ATLAS } from "./fishatlas.js?v=60";

const IDX = new Map(ATLAS.ids.map((id, i) => [id, i]));
export const hasFishIcon = (id) => IDX.has(id);
// 返回一段 HTML：<span class="fico ...">；cls 加在外层（比如 "emo" 让它沿用原来 emoji 位置的排版）
export function fishIcon(id, { sil = false, cls = "", title = "" } = {}) {
  const i = IDX.get(id);
  if (i == null) return "";
  const c = i % ATLAS.cols, r = Math.floor(i / ATLAS.cols);
  const x = ATLAS.cols > 1 ? (c / (ATLAS.cols - 1)) * 100 : 0, y = ATLAS.rows > 1 ? (r / (ATLAS.rows - 1)) * 100 : 0;
  return `<span class="fico${sil ? " sil" : ""}${cls ? " " + cls : ""}"${title ? ` title="${title}"` : ""} style="background-image:url(${ATLAS.url});background-size:${ATLAS.cols * 100}% ${ATLAS.rows * 100}%;background-position:${x.toFixed(4)}% ${y.toFixed(4)}%"></span>`;
}
// 背包等格子里的图标：鱼（"f:<id>" 或鱼 id）用图集，其他东西还是 emoji
export function itemIcon(key, emoji, cls = "emo") {
  const id = key && key.startsWith("f:") ? key.slice(2) : key;
  return (IDX.has(id) && fishIcon(id, { cls })) || `<span class="${cls}">${emoji}</span>`;
}
// 先把图集下载好，第一次打开图鉴时就不用等
setTimeout(() => { const pre = new Image(); pre.decoding = "async"; pre.src = ATLAS.url; }, 4000);
window.NEST_FISHICON = { fishIcon, itemIcon, hasFishIcon };
