// 试玩版的后端：真的 worker 代码 + 内存 SQLite（sql.js），拦下页面发给 https://trial.invalid 的请求。
import worker from "../../worker/src/index.js";
import schema from "../../worker/schema.sql";

const KEY = "nest.trial.db2", API = "https://trial.invalid";
const b64 = (u) => { let s = ""; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* 存不下就只在内存里 */ } }, del: (k) => { try { localStorage.removeItem(k); } catch { /* 没有就算了 */ } } };
const sha = async (buf) => new Uint8Array(await crypto.subtle.digest("SHA-256", buf));
const hex = (u) => [...u].map((b) => b.toString(16).padStart(2, "0")).join("");

let saveT = 0;
function d1(db) {
  const save = () => { clearTimeout(saveT); saveT = setTimeout(() => store.set(KEY, b64(db.export())), 600); };
  const mk = (sql, args = []) => {
    const rows = () => { const st = db.prepare(sql), out = []; try { st.bind(args.map((x) => (x === undefined ? null : x))); while (st.step()) out.push(st.getAsObject()); } finally { st.free(); } return out; };
    const exec = () => { const results = rows(), changes = db.getRowsModified(), last = db.exec("SELECT last_insert_rowid()")[0]; if (!/^\s*select/i.test(sql)) save(); return { success: true, results, meta: { changes, last_row_id: last ? last.values[0][0] : 0 } }; };
    return { bind: (...a) => mk(sql, a), all: async () => exec(), run: async () => exec(), first: async (c) => { const r = exec().results[0]; return r ? (c ? r[c] : r) : null; }, raw: async () => exec().results.map((r) => Object.values(r)), exec };
  };
  return { prepare: (sql) => mk(sql), batch: async (list) => list.map((s) => s.exec()), exec: async (sql) => { db.exec(sql); save(); } };
}

const ready = (async () => {
  const SQL = await window.initSqlJs({});
  const old = store.get(KEY);
  let db = null;
  if (old) try { db = new SQL.Database(unb64(old)); } catch { db = null; }
  const fresh = !db;
  if (fresh) { db = new SQL.Database(); db.exec(schema); }
  const key = await sha(new TextEncoder().encode("nest-dev")), tag = new TextEncoder().encode("nest-api-v1"), raw = new Uint8Array(key.length + tag.length);
  raw.set(key); raw.set(tag, key.length);
  const token = hex(await sha(raw));
  const env = { DB: d1(db), DEV: "1", ACCESS_HASH: hex(await sha(new TextEncoder().encode(token))), SYS_HASH: hex(await sha(new TextEncoder().encode("a".repeat(64)))), ALLOWED_ORIGINS: location.origin,
    ROOM: { idFromName: () => "x", get: () => ({ fetch: async () => new Response("ok") }) } };
  const call = (p, init = {}) => worker.fetch(new Request(API + p, { ...init, headers: { authorization: "Bearer " + token, "content-type": "application/json", "x-nest-sys": "a".repeat(64), ...(init.headers || {}) } }), env, { waitUntil: (p2) => Promise.resolve(p2).catch(() => {}) });
  window.NEST_TRIAL = { call, post: (p, b) => call(p, { method: "POST", body: JSON.stringify(b) }).then((r) => r.json()), reset: () => { clearTimeout(saveT); saveT = -1; store.del(KEY); location.reload(); } };
  if (fresh) {
    for (let i = 1; i <= 5; i++) await window.NEST_TRIAL.post("/mint", { item: "seed" + i, n: 20 });
    // 试玩用的起点：三座岛都去过，背包里有点东西
    await window.NEST_TRIAL.post("/life", { who: "me", op: "debug_king", islands: ["near", "sakura", "snow", "volcano"] });
  }
  // 一个人也能把第六章玩完：对方的回声先替你留一段（换成小猫那一边也一样）
  const E = [[0.8, 1.2], [3.2, 0.9], [5.3, 1.5], [8.1, 0.7], [9.9, 0.7], [11.7, 1.6], [14.6, 0.8]];
  await window.NEST_TRIAL.post("/life", { who: "me", op: "debug_king", seed: { me: E, her: E } });
  return { env, call };
})();

const real = window.fetch.bind(window);
let pack = null;
window.fetch = async (input, init) => {
  { // 模型、动画：从 pack.txt 里切出来
    const u = new URL(typeof input === "string" ? input : input.url || String(input), document.baseURI), k = Object.keys(window.TRIAL_PACK || {}).find((x) => u.pathname.endsWith("/" + x));
    if (k) { const buf = await (pack ||= real(new URL("pack.txt", document.baseURI)).then((r) => r.text()).then((t) => { const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; })), [at, n] = window.TRIAL_PACK[k]; return new Response(buf.slice(at, at + n), { headers: { "content-type": k.endsWith(".json") ? "application/json" : "model/gltf-binary" } }); }
  }
  const url = typeof input === "string" ? input : input.url;
  if (!url.startsWith(API)) return real(input, init);
  const { env } = await ready;
  return worker.fetch(new Request(url, init), env, { waitUntil: (p) => Promise.resolve(p).catch(() => {}) });
};
// 实时房间在试玩版里没有；网页框里 confirm 用不了，直接当作同意
window.WebSocket = class { constructor() { this.readyState = 0; } addEventListener() {} removeEventListener() {} send() {} close() {} };
window.confirm = () => true;
if (!store.get("nest.who")) store.set("nest.who", "me");
if (store.get("nest.view") == null) store.set("nest.view", "1");
