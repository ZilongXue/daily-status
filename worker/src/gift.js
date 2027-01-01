// /gift：独立页面 site/g/ 的小清单。内容全是页面自己加密的密文，这里只管存。
// 认证不用小窝的令牌，用从链接里那把钥匙派生的另一个令牌（下面只有它的 sha256），所以没登录也能存；
// 反过来，这个令牌除了 /gift 什么都碰不了。
// GET  /gift                       → { ticks: {"0": 1, …}, wishes: [{ id, box, t }] }
// POST /gift {op:"tick", i, on}    勾 / 取消自带的第 i 条
// POST /gift {op:"add", box}       加一条（密文），返回 { id }
// POST /gift {op:"mark", id, on}   勾 / 取消自己加的
// POST /gift {op:"del", id}        删掉自己加的
// 存在 meta 表里，键是 g27:…（主键范围查询，只读用到的那几行）。
const TOKEN_HASH = "78794edce6abfdcbfc107ca9822b73ce6e219d115afba4ecf7bfe43e10e3a08d";
const MAX_WISHES = 60, MAX_BOX = 900;
const P = "g27:";

export async function giftAuthorized(req, sha256hex) {
  const m = /^Bearer ([0-9a-f]{64})$/.exec(req.headers.get("authorization") || "");
  return !!m && (await sha256hex(m[1])) === TOKEN_HASH;
}
const rows = async (env, p) => (await env.DB.prepare("SELECT k, v FROM meta WHERE k >= ? AND k < ? ORDER BY k").bind(P + p, P + p + "~").all()).results;
const put = (env, k, v) => env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES (?, ?)").bind(P + k, v).run();

export async function giftGet(env) {
  const ticks = {}, wishes = [];
  for (const { k, v } of await rows(env, "")) {
    if (k.startsWith(P + "t:")) ticks[k.slice(P.length + 2)] = +v;
    else if (k.startsWith(P + "w:")) { const w = JSON.parse(v); wishes.push({ id: k.slice(P.length + 2), box: w.box, t: w.t ? 1 : 0 }); }
  }
  return { ticks, wishes };
}
export async function giftPost(env, b) {
  const on = b.on ? 1 : 0;
  if (b.op === "tick") {
    if (!Number.isInteger(b.i) || b.i < 0 || b.i > 30) return { error: "bad item" };
    await put(env, "t:" + b.i, String(on));
    return { ok: true };
  }
  if (b.op === "add") {
    if (typeof b.box !== "string" || b.box.length > MAX_BOX || !/^[A-Za-z0-9+/=]+\.[A-Za-z0-9+/=]+$/.test(b.box)) return { error: "bad box" };
    if ((await rows(env, "w:")).length >= MAX_WISHES) return { error: "full", status: 409 };
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    await put(env, "w:" + id, JSON.stringify({ box: b.box, t: 0 }));
    return { id };
  }
  if (b.op === "mark" || b.op === "del") {
    if (typeof b.id !== "string" || !/^[a-z0-9]{6,20}$/.test(b.id)) return { error: "bad id" };
    const k = P + "w:" + b.id;
    if (b.op === "del") { await env.DB.prepare("DELETE FROM meta WHERE k = ?").bind(k).run(); return { ok: true }; }
    const row = await env.DB.prepare("SELECT v FROM meta WHERE k = ?").bind(k).first();
    if (!row) return { error: "gone", status: 404 };
    await put(env, "w:" + b.id, JSON.stringify({ ...JSON.parse(row.v), t: on }));
    return { ok: true };
  }
  return { error: "bad op" };
}
