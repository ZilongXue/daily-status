// 打包 site/g/ 的脚本：node build.mjs <装了 esbuild 和 three@0.170 的目录>
// 打成一个普通脚本，不用 importmap（QQ / 微信自带的浏览器内核可能比较旧）。
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
const dep = path.resolve(process.argv[2]), { build } = createRequire(dep + "/x.js")("esbuild"), here = path.dirname(new URL(import.meta.url).pathname), out = here + "/../../site/g";
await build({ entryPoints: [here + "/src/main.js"], bundle: true, minify: true, format: "iife", target: "es2019", outfile: out + "/g.js", charset: "utf8", legalComments: "none", logLevel: "warning",
  plugins: [{ name: "x", setup(b) {
    b.onResolve({ filter: /\?v=\d+$/ }, (a) => ({ path: path.resolve(a.resolveDir, a.path.replace(/\?.*/, "")) }));
    b.onResolve({ filter: /^three$/ }, () => ({ path: dep + "/node_modules/three/build/three.module.js", sideEffects: false }));
    b.onResolve({ filter: /^three\/addons\// }, (a) => ({ path: dep + "/node_modules/three/examples/jsm/" + a.path.slice(13), sideEffects: false }));
  } }] });
const h = (f) => createHash("sha256").update(fs.readFileSync(out + "/" + f)).digest("hex").slice(0, 8);
const ms = createHash("sha256"); for (const f of fs.readdirSync(out + "/models").sort()) ms.update(fs.readFileSync(out + "/models/" + f));
fs.writeFileSync(out + "/index.html", fs.readFileSync(here + "/src/index.html", "utf8").replace("@@CSS@@", () => fs.readFileSync(here + "/src/style.css", "utf8")).replace("@@JS@@", h("g.js")).replace("@@BIN@@", h("a.bin")).replace("@@MODELS@@", ms.digest("hex").slice(0, 8)));
console.log("g.js", fs.statSync(out + "/g.js").size);
