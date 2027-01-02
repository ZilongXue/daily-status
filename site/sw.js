// 小窝的推送接收器（service worker）。后端发来的推送不带内容，
// 这里自己去 /events 拿她的新动态、生成通知文字；纸条用和页面同一把密钥在本机解密。
const API = "https://api.hizilo.com";
const FOODS = { rice: "一个饭团 🍙", cake: "一块小蛋糕 🍰", tea: "一杯奶茶 🧋", berry: "一颗草莓 🍓", noodle: "一碗面 🍜", veggie: "一把青菜 🥬" };
const WEAPONS = { fist: "小拳拳 👊", slipper: "拖鞋 🩴", flick: "弹脑门 🫵", pillow: "枕头 🛏️" };

function db() {
  return new Promise((ok, bad) => {
    const r = indexedDB.open("nest", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => bad(r.error);
  });
}
async function get(k) { const d = await db(); return new Promise((ok) => { const r = d.transaction("kv").objectStore("kv").get(k); r.onsuccess = () => ok(r.result); r.onerror = () => ok(undefined); }); }
async function set(k, v) { const d = await db(); return new Promise((ok) => { const t = d.transaction("kv", "readwrite"); t.objectStore("kv").put(v, k); t.oncomplete = ok; t.onerror = ok; }); }

const b64d = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function openNote(box, rawKey) {
  try {
    const [iv, ct] = box.split(".");
    const key = await crypto.subtle.importKey("raw", b64d(rawKey), "AES-GCM", false, ["decrypt"]);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(iv) }, key, b64d(ct)));
  } catch { return null; }
}

async function line(e, rawKey, n) {
  if (e.kind === "feed") return `${n}喂了你${FOODS[e.item] || "好吃的"}`;
  if (e.kind === "angry") return `⚠️ ${n}生气了！快去小窝哄哄她`;
  if (e.kind === "hit") return `${n}用${WEAPONS[e.item] || "小拳拳 👊"}揍了你 ${e.n || 1} 下 😵`;
  if (e.kind === "calm") return `${n}气消了 🌈`;
  if (e.kind === "nudge") return `🌙 ${n}催你睡觉啦！30 分钟内睡着，小岛就能拿 3 颗星星`;
  if (e.kind === "buy") return `${n}用星星给小岛买了新装饰 🎁`;
  if (e.kind === "mood") return `${n}现在的心情：${{ happy: "开心 😊", tired: "累了 😮‍💨", miss: "想你 🥺", angry: "有点气 😤", sleepy: "困了 😪" }[e.item] || "💭"}`;
  if (e.kind === "sleep") return `${n}说晚安啦 🌙 去给她盖个被子吧`;
  if (e.kind === "answer") return `📝 ${n}回答了今天的每日一问，你也去答吧（答完才能看到她的答案）`;
  if (e.kind === "tuck") return `🛏 ${n}给你盖好了被子，晚安～`;
  if (e.kind === "gacha") return `🎰 ${n}扭到了一个史诗级的宝贝！`;
  if (e.kind === "wake") return `${n}醒啦 ☀️`;
  if (e.kind === "act") return `${n}${{ hug: "抱了抱你 🤗", pat: "摸了摸你的头 🫳", kiss: "亲了你一下 😘", highfive: "和你击了个掌 🙌", poke: "戳了戳你 👉", ride: "骑着小马绕岛兜风 🐴" }[e.item] || "来岛上找你玩了"}`;
  if (e.kind === "fish") return `🎣 ${n}钓到了${{ koi: "锦鲤", jelly: "小水母", octopus: "小章鱼", bottle: "一个漂流瓶", whale: "迷你鲸鱼", turtle: "小海龟", chest: "宝箱", goldkoi: "金锦鲤！", mermaid: "美人鱼的珍珠！", star: "一颗坠落的星星！" }[e.item] || "好东西"}`;
  if (e.kind === "hunt") return { hide: `🗺 ${n}在小岛上藏了一个宝藏，快去挖！`, found: `💰 ${n}挖到了你藏的宝藏！`, lost: `🗺 你没找到${n}藏的宝藏～ 宝藏归${n}啦` }[e.item] || null;
  if (e.kind === "derby") return e.item === "start" ? `🎣 ${n}向你发起了钓鱼大赛！` : null;
  if (e.kind === "rps") return e.item === "start" ? `✊ ${n}约你猜拳！三局两胜` : null;
  if (e.kind === "quiz") return `💞 ${n}交了今天的默契大考验，你也来答吧`;
  if (e.kind === "wish") return `🎟 ${n}写好了一张愿望券，记得兑现哦`;
  if (e.kind === "wishdone") return `✅ ${n}兑现了你的愿望券`;
  if (e.kind === "hatch") return `🐣 ${n}孵出了一只新宠物！`;
  if (e.kind === "photo") return `📷 ${n}在小岛上拍了一张照片`;
  if (e.kind === "visit") return `🦊 ${n}帮岛民完成了心愿`;
  if (e.kind === "voyage" || e.kind === "sail") return e.kind === "sail" ? `⛵ ${n}派小船出海了` : `⛵ 小船回来了，带回了好多东西`;
  if (e.kind === "evt") return { typhoon: `🌀 台风来了！${n}正在加固小岛，快来帮忙`, parrot: `🦜 ${n}在赶偷东西的鹦鹉`, meteor: `🌠 小岛下流星雨了`, lowtide: `🐚 退潮了，沙滩上好多贝壳`, whale: `🐋 鲸鱼游到码头边了！` }[e.item] || null;
  if (e.kind === "cook") return `🍳 ${n}在小屋做了一道菜`;
  if (e.kind === "claim") return `📖 图鉴解锁了新奖励`;
  if (e.kind === "note") { const t = rawKey && e.box ? await openNote(e.box, rawKey) : null; return t ? `${n}的纸条：「${t}」` : `${n}给你留了一张纸条 💌`; }
  return null;
}

async function onPush() {
  let title = "小窝", body = "推送已开启 🎉 她在小窝里有动作时会通知你";
  try {
    const [token, rawKey, last, herName] = await Promise.all([get("token"), get("key"), get("lastId"), get("herName")]);
    const n = herName || "她";
    const r = await fetch(`${API}/events?since=${last || 0}`, { headers: { authorization: "Bearer " + token } });
    const { events = [] } = await r.json();
    if (events.length) await set("lastId", events[events.length - 1].id);
    const lines = (await Promise.all(events.filter((e) => e.who === "her").map((e) => line(e, rawKey, n)))).filter(Boolean);
    if (lines.length) {
      const angry = lines.some((l) => l.startsWith("⚠️"));
      title = angry ? `小窝 · ${n}生气了 😤` : "小窝";
      body = lines.slice(-4).join("\n");
    }
  } catch {
    body = "小窝有新动态，点开看看";
  }
  return self.registration.showNotification(title, { body, tag: "nest", renotify: true, data: { url: self.registration.scope } });
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("nest-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

// ---------------------------------------------------------------- 离线缓存（v24）
// 第二次打开不再重新下载 4–5MB 的代码和模型：
//   - 页面本身、数据（data.enc.json）、config.js：网络优先，断网时用缓存；
//   - 其他同源静态文件（代码、vendor/、图标…）：先给缓存、后台再去更新（走浏览器的 HTTP 缓存，没变就是 304，很省流量），
//     这样就算哪次发布忘了改 ?v= 版本号，下一次打开也会是新的；
//   - 别的域名（后端 API 等）一律不碰。
const CACHE = "nest-v1";
const FRESH = /(\/|index\.html|data\.enc\.json|config\.js|manifest\.webmanifest)$/;
async function networkFirst(req) {
  const c = await caches.open(CACHE);
  // v89：打开页面时一定问一声服务器有没有新的（没变是 304）。以前会用浏览器自己存的那份，发布后 10 分钟内打开还是旧版
  const ask = req.mode === "navigate" ? fetch(req, { cache: "no-cache" }).catch(() => fetch(req)) : fetch(req);
  try { const r = await ask; if (r.ok) c.put(req, r.clone()); return r; }
  catch (e) { const hit = await c.match(req, { ignoreSearch: req.mode === "navigate" }); if (hit) return hit; throw e; }
}
// v37：以前每次打开都在后台把 50 个文件全部重新请求一遍（手机刚打开时和 API 抢网络）。
// 现在缓存里的副本 6 小时内直接用、不再去问；超过 6 小时才在后台更新一次（忘了改 ?v= 也最多旧 6 小时）。
// 换了 ?v= 的新文件存进来时，顺手删掉同一路径的旧版本，缓存不再越积越大。
const REVALIDATE_MS = 6 * 3600 * 1000;
async function staleWhileRevalidate(req, ev) {
  const c = await caches.open(CACHE), hit = await c.match(req);
  const refresh = () => fetch(req).then((r) => {
    if (r.ok) ev.waitUntil(c.put(req, r.clone()).then(() => prune(c, req.url)));
    return r;
  }).catch(() => null);
  if (hit) {
    const at = Date.parse(hit.headers.get("date") || "") || 0;
    if (Date.now() - at > REVALIDATE_MS) ev.waitUntil(refresh());
    return hit;
  }
  return (await refresh()) || fetch(req);
}
async function prune(c, url) {
  const u = new URL(url);
  if (!u.search) return;
  for (const k of await c.keys()) {
    const o = new URL(k.url);
    if (o.pathname === u.pathname && o.search !== u.search) await c.delete(k);
  }
}
self.addEventListener("fetch", (ev) => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/sw.js") || req.cache === "no-store") return; // no-store：查新版本（update.js）和拉数据，都只要最新的，不存
  if (req.mode === "navigate" || FRESH.test(url.pathname)) { ev.respondWith(networkFirst(req)); return; }
  ev.respondWith(staleWhileRevalidate(req, ev));
});
self.addEventListener("push", (e) => e.waitUntil(onPush()));
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const open = all.find((c) => c.url.startsWith(self.registration.scope));
    if (open) return open.focus();
    return self.clients.openWindow(e.notification.data.url);
  })());
});
