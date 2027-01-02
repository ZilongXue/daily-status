// 查更新公告有没有跟上这次的版本：node tools/news/check.mjs（PR 上由 .github/workflows/news.yml 自动跑）
import { readFileSync } from "node:fs";
const root = new URL("../../site/", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");
const src = readFileSync(new URL("newsdata.js", root), "utf8");
const { NEWS, COVERED } = await import("data:text/javascript;base64," + Buffer.from(src).toString("base64"));
const bad = [], site = new Set([...html.matchAll(/\?v=(\d+)/g)].map((m) => +m[1]));
if (site.size !== 1) bad.push(`index.html 里的 ?v= 不统一：${[...site].join("、")}`);
const now = Math.max(...site);
if (COVERED !== now) bad.push(`全站是 v${now}，更新公告只写到 v${COVERED}。在 site/newsdata.js 的 NEWS 最前面补一条，再把 COVERED 改成 ${now}（玩家看不出变化就只改 COVERED）。`);
NEWS.forEach((n, i) => {
  const at = `v${n.v}「${n.title}」`;
  if (!(n.v <= COVERED)) bad.push(`${at} 的版本号比 COVERED（${COVERED}）还大`);
  if (i && !(n.v < NEWS[i - 1].v)) bad.push(`${at} 要排在更新的版本后面，版本号也不能重复`);
  if (!/^\d{4}-\d\d-\d\d$/.test(n.date)) bad.push(`${at} 的日期要写成 2027-01-02 这样`);
  if (!n.title || !n.items?.length || n.items.some((x) => x.length !== 3 || x.some((s) => !s))) bad.push(`${at} 缺标题或内容（每条是 [图标, 小标题, 说明]）`);
});
if (bad.length) { for (const b of bad) console.log(`::error::${b}`); process.exit(1); }
console.log(`更新公告已跟上 v${now}，共 ${NEWS.length} 条`);
