// 试玩版：把整个小岛打成一份不连线上后端的静态页面，后端（worker/）直接在浏览器里跑，数据库是内存里的 SQLite，存档只在这台设备。
// 给还没上线的新玩法用：在手机上打开就能玩，碰不到真实存档。不含 g/（加密页）和 data.enc.json。
//   cd tools/trial && npm i esbuild@0.24.2 sql.js@1.11.0 --no-save && node build.mjs <输出目录>
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, "../.."), OUT = path.resolve(process.argv[2] || "/tmp/trial");
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, "site"), OUT, { recursive: true, filter: (p) => !/-preview\.html$|\/site\/(g|icons)(\/|$)|data\.enc\.json$|sw\.js$|manifest\.webmanifest$/.test(p) });

const stub = { name: "cf", setup(b) { b.onResolve({ filter: /^cloudflare:workers$/ }, () => ({ path: "cf", namespace: "cf" })); b.onLoad({ filter: /.*/, namespace: "cf" }, () => ({ contents: "export class DurableObject { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }" })); } };
await build({ entryPoints: [path.join(HERE, "backend.js")], bundle: true, format: "iife", outfile: path.join(OUT, "trial-backend.js"), plugins: [stub], loader: { ".sql": "text" }, charset: "utf8", logLevel: "warning" });
const sql = process.env.SQLJS || ["node_modules/sql.js/dist/sql-asm.js"].map((p) => path.resolve(p)).find((p) => fs.existsSync(p));
fs.copyFileSync(sql, path.join(OUT, "trial-sql.js"));

// 页面里的小改动：演示身份固定打开、后端地址换成假的、去掉桌面图标和 Service Worker
const edit = (f, pairs) => { const p = path.join(OUT, f); let s = fs.readFileSync(p, "utf8"); for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(`${f}: 找不到 ${a}`); s = s.split(a).join(b); } fs.writeFileSync(p, s); };
const Q = `new URLSearchParams("?demo=green&fastshader")`;
edit("app.js", [["new URLSearchParams(location.search)", Q], [`"serviceWorker" in navigator`, "false"]]);
edit("social.js", [["new URLSearchParams(location.search)", Q], ["/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname)", "true"]]);
edit("config.js", [[`"https://api.hizilo.com"`, `"https://trial.invalid"`], [`"http://localhost:8787"`, `"https://trial.invalid"`]]);
edit("index.html", [
  [`<link rel="manifest" href="manifest.webmanifest">`, ""], [`<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">`, ""],
  ["<title>小窝</title>", `<title>小岛试玩版</title>\n<meta name="claude:search" content="A cosy 3D island fishing game running as a self-contained test build: walk around, sail to small isles, and play the first legendary fish story. Progress is kept only on this device.">`],
  [`<script src="vendor/lottie_light.min.js"></script>`, `<script src="trial-sql.js"></script>\n<script src="trial-pack.js"></script>\n<script src="trial-backend.js"></script>\n<script src="vendor/lottie_light.min.js"></script>`],
]);
// 模型和动画共一百多个小文件，合成一个 pack.txt（base64；发布时文件数有上限，也不收 .bin）；trial-backend.js 接管 fetch，从里面取
const pack = {}, parts = []; let at = 0;
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name), r = path.relative(OUT, p).split(path.sep).join("/"); if (e.isDirectory()) walk(p); else if (/\.glb$|^paint\.bin$|^vendor\/noto\/.*json$/.test(r)) { const b = fs.readFileSync(p); pack[r] = [at, b.length]; parts.push(b); at += b.length; fs.rmSync(p); } else if (/^\./.test(r)) fs.rmSync(p); } })(OUT);
fs.writeFileSync(path.join(OUT, "pack.txt"), Buffer.concat(parts).toString("base64")); fs.writeFileSync(path.join(OUT, "trial-pack.js"), `window.TRIAL_PACK=${JSON.stringify(pack)};`);
let n = 0, bytes = 0; (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else { n++; bytes += fs.statSync(p).size; } } })(OUT);
console.log(`${OUT}：${n} 个文件，${(bytes / 1e6).toFixed(1)} MB`);
