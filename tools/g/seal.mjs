// 把文案 + 字体加密成 site/g/a.bin。文案原文和钥匙都不进仓库（仓库是公开的）。
//   node seal.mjs 文案.json 字体目录 钥匙文件     钥匙文件不存在就新建一把
// 换了新钥匙要同时改 worker/src/gift.js 里的 TOKEN_HASH（脚本会打印）。
import fs from "node:fs";
import { webcrypto as C, createHash } from "node:crypto";
const [src, fonts, keyFile] = process.argv.slice(2), te = new TextEncoder();
if (!fs.existsSync(keyFile)) {
  const abc = "abcdefghjkmnpqrstuvwxyz23456789"; let k = "";
  while (k.length < 24) { const b = C.getRandomValues(new Uint8Array(1))[0]; if (b < 248) k += abc[b % 31]; }
  fs.writeFileSync(keyFile, k + "\n");
}
const key = fs.readFileSync(keyFile, "utf8").trim();
const sha = (s) => createHash("sha256").update(s).digest("hex");
const aes = await C.subtle.importKey("raw", await C.subtle.digest("SHA-256", te.encode("g1|" + key)), "AES-GCM", false, ["encrypt"]);
const f = (n) => fs.readFileSync(`${fonts}/${n}.woff2`).toString("base64");
const body = te.encode(JSON.stringify({ text: JSON.parse(fs.readFileSync(src, "utf8")), fonts: { kai: f("kai"), title: f("title"), latin: f("latin") } }));
const iv = C.getRandomValues(new Uint8Array(12));
const ct = new Uint8Array(await C.subtle.encrypt({ name: "AES-GCM", iv }, aes, body));
fs.mkdirSync(new URL("../../site/g/", import.meta.url), { recursive: true });
fs.writeFileSync(new URL("../../site/g/a.bin", import.meta.url), Buffer.concat([iv, ct]));
console.log("a.bin", ct.length + 12, "字节；TOKEN_HASH =", sha(sha("g1-api|" + key)));
