// 图鉴鱼图的图集：在游戏页里用真正的 3D 模型把每条鱼拍一张，拼成一张 webp（site/fishatlas.webp）
// + 索引（site/fishatlas.js）。游戏里图鉴、钓到鱼的卡片、背包等直接用这张图，不再现场拍。
// 改了鱼的外观（fishv2.js / fishlooks.js / fishgen3d.js / fish3d.js）或 fishdata.js 加了鱼，就重跑一次：
//   node tools/fishatlas/build.js
// 需要 playwright（云端环境自带）。没进图集的鱼，游戏里会退回现场拍。
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const SITE = path.join(__dirname, "../../site");
const CELL = 160;
const MIME = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".webp": "image/webp", ".glb": "model/gltf-binary", ".css": "text/css", ".webmanifest": "application/json" };
const srv = http.createServer((req, res) => {
  const p = path.join(SITE, decodeURIComponent(req.url.split("?")[0]));
  fs.readFile(p, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" }); res.end(d); });
}).listen(0);
(async () => {
  const port = srv.address().port;
  const b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  const p = await b.newPage({ viewport: { width: 420, height: 860 } });
  p.on("pageerror", (e) => console.log("page error:", e.message));
  await p.goto(`http://localhost:${port}/index.html?demo`);
  await p.waitForFunction(() => window.NEST3D && window.NEST3D.fishThumbs, null, { timeout: 120000 });
  await p.evaluate(() => window.NEST3D.lifeReady); // 拍鱼的代码在 life3d 里，机器忙的时候要等一会儿
  await p.waitForTimeout(3000);
  const out = await p.evaluate(async (CELL) => {
    const ver = (performance.getEntriesByType("resource").map((e) => e.name).join(" ").match(/fishdata\.js\?v=(\d+)/) || [])[1];
    const { FISH_IDS } = await import("./fishdata.js?v=" + ver);
    const m = await window.NEST3D.fishThumbs(FISH_IDS, { size: CELL });
    const ids = FISH_IDS.filter((id) => m.get(id));
    const cols = Math.ceil(Math.sqrt(ids.length)), rows = Math.ceil(ids.length / cols);
    const cv = document.createElement("canvas");
    cv.width = cols * CELL; cv.height = rows * CELL;
    const g = cv.getContext("2d");
    for (let i = 0; i < ids.length; i++) {
      const img = new Image(); img.src = m.get(ids[i]); await img.decode();
      g.drawImage(img, (i % cols) * CELL, Math.floor(i / cols) * CELL, CELL, CELL);
    }
    return { ids, cols, rows, ver, webp: cv.toDataURL("image/webp", 0.86) };
  }, CELL);
  if (!out.ids.length) throw new Error("一条鱼都没拍到，图集没动");
  fs.writeFileSync(path.join(SITE, "fishatlas.webp"), Buffer.from(out.webp.split(",")[1], "base64"));
  fs.writeFileSync(path.join(SITE, "fishatlas.js"),
    `// 自动生成：node tools/fishatlas/build.js（别手改）。图鉴鱼图图集的索引，图在 fishatlas.webp。\n` +
    `export const ATLAS = ${JSON.stringify({ url: `fishatlas.webp?v=${out.ver}`, cell: CELL, cols: out.cols, rows: out.rows, ids: out.ids })};\n`);
  console.log(`fishatlas: ${out.ids.length} fish, ${out.cols}x${out.rows}, ${fs.statSync(path.join(SITE, "fishatlas.webp")).size} bytes`);
  await b.close(); srv.close();
})();
