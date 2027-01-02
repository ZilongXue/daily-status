"use strict";
/* 小窝的双向互动：喂食、生气模式（揍一揍 + 气消条）、认错 / 送花、留言、互动时间线。
   后端是 Cloudflare Worker（window.NEST_API，见 config.js）。留言只以密文上传（和页面数据同一把密钥）。
   依赖 app.js 里的全局：$, store, KEY, DATA, say, hearts, ago, b64e, b64d。 */

(() => {
  const API = window.NEST_API || "";
  const params = new URLSearchParams(location.search);
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (!API) return;

  const FOODS = {
    rice: { name: "一个饭团", emoji: "🍙" }, cake: { name: "一块小蛋糕", emoji: "🍰" }, tea: { name: "一杯奶茶", emoji: "🧋" },
    berry: { name: "一颗草莓", emoji: "🍓" }, noodle: { name: "一碗面", emoji: "🍜" }, veggie: { name: "一把青菜", emoji: "🥬" },
  };
  const WEAPONS = {
    fist: { name: "小拳拳", emoji: "👊", dmg: 2 }, slipper: { name: "拖鞋", emoji: "🩴", dmg: 3 },
    flick: { name: "弹脑门", emoji: "🫵", dmg: 1 }, pillow: { name: "枕头", emoji: "🛏️", dmg: 1 },
  };
  const FEEDS_PER_DAY = 6;
  // 小岛商店（价格以后端为准，这里只管名字和图标）。没有模型的装饰会用程序画的版本。
  const ITEMS = {
    flowers_bed: ["花坛", "🌷"], mushrooms: ["蘑菇丛", "🍄"], fence: ["小栅栏", "🪵"], mailbox: ["邮筒", "📮"], bench: ["长椅", "🪑"],
    lamppost: ["路灯", "🏮"], lights: ["串灯", "✨"], gifts: ["礼物堆", "🎁"], campfire: ["篝火", "🔥"], snowman: ["雪人", "⛄"],
    snow: ["下雪天", "❄️"], telescope: ["望远镜", "🔭"], swing: ["秋千", "🎠"], tent: ["帐篷", "⛺"], sakura: ["樱花树", "🌸"],
    pond: ["小池塘", "🦆"], balloon: ["热气球", "🎈"], windmill: ["风车", "🌬️"], cabin: ["小木屋", "🏡"],
    stone_lantern: ["石灯笼", "🏮"], bamboo_fence: ["竹篱笆", "🎋"], chochin_string: ["灯笼串", "🏮"], mini_torii: ["小鸟居", "⛩️"], koi_pond: ["锦鲤小池", "🎏"], // 樱花岛小卖部（v21）
    snowman_mini: ["小雪人", "⛄"], ice_lantern: ["冰灯", "🧊"], sled_mini: ["小雪橇", "🛷"], fir_lights: ["彩灯冷杉", "🎄"], igloo_mini: ["小冰屋", "🏠"], // 雪岛冬日小铺（v25）
    tiki_torch: ["提基火把", "🔥"], tiki_mask: ["提基图腾", "🗿"], palm_mini: ["小椰子树", "🌴"], lava_lamp: ["熔岩石灯", "🌋"], palm_hammock: ["椰林吊床", "🏝️"], // 火山岛提基小铺（v25）
  };
  // 远方小岛小卖部的装饰：只在岛上的小卖部卖，主岛商店里只显示已经买了的（摆放用）
  const JP_ONLY = new Set(["stone_lantern", "bamboo_fence", "chochin_string", "mini_torii", "koi_pond",
    "snowman_mini", "ice_lantern", "sled_mini", "fir_lights", "igloo_mini", "tiki_torch", "tiki_mask", "palm_mini", "lava_lamp", "palm_hammock"]);
  const REASONS = {
    welcome: "开张礼包 🎉", bed: "按时睡觉 🛏", sleep7: "睡够 7 小时 😴", green: "恢复满格 💚", regular: "作息规律 📅",
    active: "今天动起来了 🏸", streak3: "连续 3 晚按时睡 🔥", nudge: "一催就睡 🔔", feed: "今天第一次喂食 🍙",
    notes: "纸条往来 💌", calm: "和好奖励 🌈", fish: "钓鱼收获 🎣", mood: "报心情 💭",
    qa: "每日一问 📝", hunt: "岛上藏宝 🗺", derby: "钓鱼大赛 🎣", quiz: "默契考验 💞", tuck_me: "盖被子 🛏", tuck_her: "盖被子 🛏", harvest: "菜地收获 🧺", gacha: "扭蛋 🎰", recipe: "新菜谱 🍳", hatch: "孵出宠物 🐣", visit: "帮岛民 🦊", voyage: "出海归来 ⛵", typhoon: "挡住台风 🌀", parrot: "赶跑鹦鹉 🦜", whale: "鲸鱼的礼物 🐋", repair: "修好装饰 🔨", book: "图鉴奖励 📖", photo: "拍照 📷", wish: "心愿清单 📜", cafe: "咖啡馆完工 ☕", fest: "节日礼物 🎁", special: "今日特餐 🍽",
  };
  // 她报的心情、两只角色之间的小动作、钓鱼的奖池（名字和图标；概率和星星以后端为准）
  const MOODS = { happy: ["开心", "😊"], tired: ["累了", "😮‍💨"], miss: ["想你", "🥺"], angry: ["有点气", "😤"], sleepy: ["困了", "😪"] };
  const ACTS = { hug: ["抱抱", "🤗"], pat: ["摸摸头", "🫳"], kiss: ["亲一下", "😘"], highfive: ["击掌", "🙌"], poke: ["戳一戳", "👉"], ride: ["骑小马兜风", "🐴"] };
  const CATCH0 = {
    crucian: ["小鲫鱼", "🐟", "common"], clown: ["小丑鱼", "🐠", "common"], puffer: ["河豚", "🐡", "common"], shrimp: ["小虾", "🦐", "common"], boot: ["旧靴子", "🥾", "common"],
    koi: ["锦鲤", "🎏", "rare"], jelly: ["小水母", "🪼", "rare"], octopus: ["小章鱼", "🐙", "rare"], bottle: ["漂流瓶", "🍾", "rare"],
    whale: ["迷你鲸鱼", "🐳", "epic"], turtle: ["小海龟", "🐢", "epic"], chest: ["宝箱", "🎁", "epic"],
    goldkoi: ["金锦鲤", "✨", "legend"], mermaid: ["美人鱼的珍珠", "🦪", "legend"], star: ["坠落的星星", "🌟", "legend"],
  };
  // v15：60 种鱼的数据在 fishdata.js（life-ui.js 加载后挂到 window.NEST_FISH），这里按 id 查 [名字, 图标, 稀有度]
  const CATCH = new Proxy(CATCH0, { get: (t, k) => { const F = window.NEST_FISH && window.NEST_FISH[k]; return F ? [F.name, F.emoji, F.rarity] : t[k]; } });
  const RARITY = { common: ["普通", "#8d99a6"], rare: ["稀有", "#2f8fd8"], epic: ["史诗", "#9b59d0"], legend: ["传说", "#e0a000"] };
  const SWEET = ["今天也很想你 💕", "要好好吃饭哦", "等见面那天，一起去海边钓鱼吧 🎣", "你是我钓到过最好的宝贝", "早点睡，梦里见 🌙"];
  // 扭蛋款装饰 / 作物 / 小猫的衣服（名字和图标；概率、价格以后端为准）
  const GACHA_ITEMS = {
    paper_lantern: ["纸灯笼", "🏮", "common"], pinwheel: ["小风车花", "🌀", "common"], mushroom_lamp: ["蘑菇灯", "🍄", "common"], bird_house: ["小鸟屋", "🐦", "common"],
    cat_tower: ["猫爬架", "🐈", "rare"], hammock: ["吊床", "🛏", "rare"], star_lamp: ["星星灯", "🌟", "rare"],
    carousel: ["小旋转木马", "🎠", "epic"], hot_air_heart: ["爱心热气球", "💗", "epic"],
    xmas_tree: ["圣诞树", "🎄", "rare"], reindeer: ["小驯鹿", "🦌", "epic"], gingerbread: ["姜饼屋", "🏠", "rare"], snow_family: ["雪人一家", "⛄", "rare"], candy_lane: ["拐杖糖小路", "🍭", "common"],
  };
  const REVIVE_ITEMS = { greenhouse: ["温室", "🌿"], workshop: ["码头仓库", "🏚"], lighthouse: ["灯塔", "🗼"], stone_bridge: ["旧桥", "🌉"], cafe_site: ["咖啡馆工地", "🚧"], cafe: ["海边咖啡馆", "☕"] };
  const CROP_INFO = { tomato: ["小番茄", "🍅"], strawberry: ["草莓", "🍓"], carrot: ["胡萝卜", "🥕"], sunflower: ["向日葵", "🌻"], tulip: ["郁金香", "🌷"], pumpkin: ["南瓜", "🎃"], corn: ["玉米", "🌽"], watermelon: ["西瓜", "🍉"], poinsettia: ["圣诞红", "🌺"] };
  const OUTFIT_INFO = {
    santa_hat: ["圣诞帽", "🎅"], beanie: ["毛线帽", "🧶"], flower_crown: ["花环", "🌼"], beret: ["贝雷帽", "🎨"], witch_hat: ["小巫师帽", "🧙"], crown: ["小王冠", "👑"], bunny_ears: ["兔耳发箍", "🐰"],
    round_glasses: ["圆眼镜", "👓"], heart_sunglasses: ["爱心墨镜", "😎"], red_scarf: ["红围巾", "🧣"], knit_scarf: ["条纹围巾", "🧣"], bow_tie: ["领结", "🎀"],
  };
  const isXmasSeason = () => { const q = new URLSearchParams(location.search); if (q.has("xmas")) return true; const d = new Date(), md = (d.getMonth() + 1) * 100 + d.getDate(); return md >= 1120 || md <= 102; };
  const LEVELS = [[0, "小不点"], [20, "小可爱"], [50, "小伙伴"], [100, "小英雄"], [200, "小岛之王"]];
  let wallet = null, nudgedAt = 0, presence = {}, fishingNow = false, worldInfo = null, qaData = null, panel = null, seedPickFor = null;
  const WHO_KEY = "nest.who", MUTE_KEY = "nest.mute";

  let me = store.get(WHO_KEY);               // "her" | "me"
  let events = [], lastId = 0, token = null, devKey = null, started = false;
  let weapon = "fist", pendingHits = 0, hitTimer = 0, combo = 0, comboTimer = 0, posting = false;
  let pushState = "off"; // off | on | unsupported（网页推送，只给 Zilong 用）
  window.NEST_MODE = "normal";

  /* ------------------------------------------------------------ keys & api */
  const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  async function key() {
    if (KEY) return KEY;
    if (params.has("demo") && LOCAL) { // 本地演示用的假密钥
      devKey ||= await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", new TextEncoder().encode("nest-dev")), "AES-GCM", true, ["encrypt", "decrypt"]);
      return devKey;
    }
    return null;
  }
  async function getToken() {
    if (token) return token;
    const k = await key();
    if (!k) return null;
    const raw = new Uint8Array(await crypto.subtle.exportKey("raw", k));
    const tag = new TextEncoder().encode("nest-api-v1");
    const buf = new Uint8Array(raw.length + tag.length); buf.set(raw); buf.set(tag, raw.length);
    token = hex(await crypto.subtle.digest("SHA-256", buf));
    return token;
  }
  async function api(method, body, query = "") {
    const t = await getToken();
    if (!t) throw new Error("no key");
    const r = await fetch(API + "/events" + query, {
      method, headers: { authorization: "Bearer " + t, ...(body ? { "content-type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!r.ok) throw new Error("api " + r.status);
    return r.json();
  }
  async function seal(text) {
    const k = await key(), iv = crypto.getRandomValues(new Uint8Array(12));
    const k2 = await crypto.subtle.importKey("raw", await crypto.subtle.exportKey("raw", k), "AES-GCM", false, ["encrypt"]);
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k2, new TextEncoder().encode(text));
    return b64e(iv) + "." + b64e(ct);
  }
  async function open(box) {
    try {
      const [iv, ct] = box.split(".");
      const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(iv) }, await key(), b64d(ct));
      return new TextDecoder().decode(pt);
    } catch { return "（看不懂的纸条）"; }
  }
  async function post(e) {
    const r = await api("POST", { who: me, ...e });
    await poll(); // 立刻拉一次，把自己这条也拿回来
    return r;
  }

  /* ------------------------------------------------------------ sound（WebAudio 合成，无素材） */
  let ac = null;
  function sfx(kind) {
    if (store.get(MUTE_KEY) === "1") return;
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      const spec = { pop: ["sine", 520, 880, 0.12], thud: ["triangle", 180, 60, 0.18], chomp: ["square", 300, 180, 0.08], chime: ["sine", 660, 1320, 0.4] }[kind];
      o.type = spec[0]; o.frequency.setValueAtTime(spec[1], t); o.frequency.exponentialRampToValueAtTime(spec[2], t + spec[3]);
      g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + spec[3]);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + spec[3] + 0.02);
      if (kind === "chomp") setTimeout(() => sfx("pop"), 140);
    } catch {}
  }
  const buzz = (ms) => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };

  /* ------------------------------------------------------------ derived state */
  function state() {
    let anger = 0, angry = false, hits = 0;
    const now = Date.now();
    let full = 0, feedsToday = 0, flowers = 0, mood = null, moodTs = 0, asleep = false;
    const lastNight = {}, lastTuck = {};
    const today = new Date().toDateString();
    for (const e of events) {
      if (e.kind === "angry") { angry = true; anger = 100; hits = 0; }
      else if (e.kind === "hit" && angry) { const d = (WEAPONS[e.item] || WEAPONS.fist).dmg * (e.n || 1); anger -= d; hits += e.n || 1; }
      else if (e.kind === "sorry" && angry) anger -= 15;
      else if (e.kind === "flower" && angry) anger -= 25;
      else if (e.kind === "calm") { angry = false; anger = 0; }
      if (e.kind === "feed") {
        const h = (now - e.ts) / 3600000;
        full += 30 * Math.exp(-h / 8);
        if (new Date(e.ts).toDateString() === today) feedsToday++;
      }
      if (e.kind === "flower" && now - e.ts < 48 * 3600000) flowers++;
      if (e.kind === "mood") { mood = e.item; moodTs = e.ts; }
      if (e.kind === "sleep") asleep = now - e.ts < 14 * 3600000;
      if (e.kind === "sleep" || e.kind === "night") lastNight[e.who] = e;
      if (e.kind === "tuck") lastTuck[e.who] = e;
      if (e.kind === "wake") asleep = false;
    }
    if (now - moodTs > 12 * 3600000) mood = null;
    // 能不能给对方盖被子：对方 12 小时内说过晚安，我在那之后还没盖过
    const other = me === "her" ? "me" : "her";
    const n = lastNight[other];
    const canTuck = !!(n && now - n.ts < 12 * 3600000 && !(lastTuck[me] && lastTuck[me].id > n.id));
    // 晚安连击：往回数，每个北京日有人盖过被子就算一天
    const tuckDays = new Set(events.filter((e) => e.kind === "tuck").map((e) => new Date(e.ts + 8 * 3600000).toISOString().slice(0, 10)));
    let streak = 0;
    for (let d = new Date(now + 8 * 3600000); tuckDays.has(d.toISOString().slice(0, 10)) || (streak === 0 && tuckDays.has(new Date(d - 86400000).toISOString().slice(0, 10))); d = new Date(d - 86400000)) if (tuckDays.has(d.toISOString().slice(0, 10))) streak++;
    const meSaidNight = !!(lastNight[me] && now - lastNight[me].ts < 10 * 3600000);
    // 本地还没发出去的连击也算进去，气消条实时动
    if (angry && pendingHits) anger -= WEAPONS[weapon].dmg * pendingHits, hits += pendingHits;
    return { angry, anger: Math.max(0, Math.round(anger)), hits, full: Math.min(100, Math.round(full)), feedsToday, flowers: Math.min(3, flowers), mood, asleep, canTuck, streak, meSaidNight };
  }

  /* ------------------------------------------------------------ rendering */
  const root = $("#social");
  // 她的名字在加密数据里（publish.py 从 state/profile.json 加进去），代码里不出现
  const HER = () => (window.NEST && window.NEST.data && window.NEST.data.names && window.NEST.data.names.her) || "她";
  const whoName = (w) => (w === me ? "我" : w === "me" ? "他" : HER());

  function render() {
    $('[data-who="her"]').textContent = `我是${HER()} 💕`;
    if (!me) { root.hidden = false; $("#who-pick").hidden = false; $("#social-main").hidden = true; return; }
    root.hidden = false; $("#who-pick").hidden = true; $("#social-main").hidden = false;
    const s = state();
    window.NEST_MODE = s.angry && me === "her" ? "angry" : "normal";
    window.NEST3D && window.NEST3D.setAngry(s.angry);
    window.NEST3D && window.NEST3D.setFlowers(s.flowers);
    window.NEST_WHO = me; // scene3d 用：点草地时走的是谁的角色
    const herOnline = me === "her" || isOnline("her");
    window.NEST3D && window.NEST3D.setHer && window.NEST3D.setHer({ online: !!herOnline, asleep: s.asleep, mood: s.mood });
    window.NEST3D && window.NEST3D.setPresence && window.NEST3D.setPresence({ me: me === "me" || isOnline("me"), her: !!herOnline });
    // v42：恐龙在线（或者这台就是恐龙）时不睡觉；状态一变就重新算心情，恐龙马上起床/回床上
    const dinoUp = me === "me" || isOnline("me");
    if (dinoUp !== !!window.NEST_DINO_ONLINE) {
      window.NEST_DINO_ONLINE = dinoUp;
      const N = window.NEST;
      if (N && N.data && typeof moodOf === "function") { const m = moodOf(N.data); if (m !== N.mood) { N.mood = m; dispatchEvent(new Event("nest:update")); } }
    }
    $("#her-status").innerHTML = herStatus(s, herOnline);
    syncWorld();

    // 气消条
    $("#anger").hidden = !s.angry;
    if (s.angry) {
      $("#anger-fill").style.width = s.anger + "%";
      $("#anger-text").textContent = me === "her" ? `气还剩 ${s.anger}% · 已经揍了 ${s.hits} 下` : `${HER()}在生气！已经揍了你 ${s.hits} 下，气还剩 ${s.anger}%`;
    }
    // 饱腹
    $("#full-fill").style.width = s.full + "%";
    $("#full-text").textContent = s.full < 25 ? "饿饿 🥺" : s.full < 60 ? "还能吃" : "吃饱饱 😋";

    // 按钮
    const A = [];
    if (me === "her") {
      A.push(`<button data-act="feed">🍽 喂食<small>${Math.max(0, FEEDS_PER_DAY - s.feedsToday)}/${FEEDS_PER_DAY}</small></button>`);
      A.push(s.angry ? `<button data-act="calm">😌 不气了</button>` : `<button data-act="angry">😤 我生气了</button>`);
      A.push(`<button data-act="note">💌 留言</button>`);
      A.push(`<button data-act="acts">💞 互动</button>`, `<button data-act="moods">💭 心情</button>`);
      A.push(s.asleep ? `<button data-act="wake">☀️ 我醒啦</button>` : `<button data-act="sleep">🌙 晚安<small>我去睡啦</small></button>`);
      if (s.canTuck) A.push(`<button data-act="tuck">🛏 给他盖被子</button>`);
      A.push(fishBtn());
    } else {
      A.push(`<button data-act="sorry">🙇 认错</button>`, `<button data-act="flower">🌹 送花</button>`, `<button data-act="note">💌 写纸条</button>`);
      A.push(`<button data-act="acts">💞 互动</button>`, fishBtn());
      A.push(s.meSaidNight ? `<button data-act="night" disabled>🌙 已说晚安</button>` : `<button data-act="night">🌙 晚安</button>`);
      if (s.canTuck) A.push(`<button data-act="tuck">🛏 给${HER()}盖被子</button>`);
      if (pushState !== "unsupported") A.push(pushState === "on" ? `<button data-act="push-test">🔔 通知已开<small>点一下测试</small></button>` : `<button data-act="push">🔔 开启通知</button>`);
    }
    A.push(`<button data-act="mute" class="mini" title="声音">${store.get(MUTE_KEY) === "1" ? "🔇" : "🔈"}</button>`);
    A.push(`<button data-act="mat">${store.get("nest.mat") === "plain" ? "🎨 换成新画面" : "🎨 换回原画面"}<small>手机卡就用原画面</small></button>`);
    $("#actions").innerHTML = A.join("");
    renderWallet();

    // 武器栏（生气时一直显示）
    if (window.NEST_MODE === "angry") {
      $("#tray").hidden = false;
      $("#tray").className = "tray weapons";
      $("#tray").innerHTML = Object.entries(WEAPONS).map(([k, w]) => `<button data-weapon="${k}" class="${k === weapon ? "on" : ""}">${w.emoji}<small>${w.name}</small></button>`).join("") + `<p class="small muted">选好武器，点小岛上的它</p>`;
    } else if ($("#tray").classList.contains("weapons")) $("#tray").hidden = true;
  }

  function fishBtn() {
    const used = (wallet && wallet.casts && wallet.casts[me]) || 0, R = (wallet && wallet.fishRules) || { free: 3, price: 2, max: 10 };
    const sub = R.free >= 999 ? "不限竿数" : used < R.free ? `免费 ${R.free - used} 次` : used < R.max ? `⭐${R.price} 一竿` : "今天钓完啦";
    return `<button data-act="fish">🎣 码头钓鱼<small>${sub}</small></button><button data-act="fish-pool">🏞 水潭钓鱼<small>${sub}</small></button>`;
  }
  function herStatus(s, online) {
    const st = s.streak > 1 ? ` · 🌙 晚安连击 ${s.streak} 天` : "";
    if (me === "her") return (s.mood ? `你现在的心情：${MOODS[s.mood][1]} ${MOODS[s.mood][0]}` : "") + st;
    const bits = [];
    bits.push(s.asleep ? `😴 ${HER()}睡着了` : online ? `🟢 ${HER()}在岛上${rtLive() ? "（实时）" : ""}` : presence.her ? `${HER()} ${ago(new Date(presence.her).toISOString())}来过` : "");
    if (s.mood && !s.asleep) bits.push(`心情：${MOODS[s.mood][1]} ${MOODS[s.mood][0]}`);
    return bits.filter(Boolean).join(" · ") + st;
  }

  // 小日记：全部历史，按天分组；一开始有最近 200 条，"加载更早的"再往前翻（每次 200 条）
  let older = [], olderMore = false, olderLoading = false, tlOpen = false;
  const noteCache = new Map();
  const openCached = async (e) => { if (!noteCache.has(e.id)) noteCache.set(e.id, await open(e.box || "")); return noteCache.get(e.id); };
  const dayKey = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  function dayLabel(ts) {
    const d = new Date(ts), today = new Date(), y = new Date(Date.now() - 86400000);
    if (dayKey(ts) === dayKey(today)) return "今天";
    if (dayKey(ts) === dayKey(y)) return "昨天";
    return `${d.getMonth() + 1}月${d.getDate()}日 周${"日一二三四五六"[d.getDay()]}${d.getFullYear() !== today.getFullYear() ? ` · ${d.getFullYear()}` : ""}`;
  }
  async function loadOlder() {
    if (olderLoading) return;
    const oldest = (older[0] || events[0] || {}).id;
    if (!oldest) return;
    olderLoading = true;
    try {
      const r = await api("GET", null, "?before=" + oldest);
      older = (r.events || []).concat(older);
      olderMore = !!r.more;
    } catch { say("没加载出来，网络好像不太好 😢"); }
    olderLoading = false;
    renderTimeline();
  }
  async function renderTimeline() {
    const all = older.concat(events).filter((e) => !["place", "move", "seed", "spend"].includes(e.kind) && !(e.kind === "farm" && (e.item || "").startsWith("useseed"))).reverse();
    const lines = await Promise.all(all.map(async (e) => {
      const w = whoName(e.who);
      let t = "";
      if (e.kind === "feed") t = `${w}喂了${(FOODS[e.item] || {}).name || "好吃的"} ${(FOODS[e.item] || {}).emoji || ""}`;
      else if (e.kind === "angry") t = `${w}生气了 😤`;
      else if (e.kind === "hit") t = `${w}用${(WEAPONS[e.item] || WEAPONS.fist).name}揍了 ${e.n || 1} 下 ${(WEAPONS[e.item] || WEAPONS.fist).emoji}`;
      else if (e.kind === "calm") t = `${w}气消了 🌈`;
      else if (e.kind === "sorry") t = `${w}认错了 🙇`;
      else if (e.kind === "flower") t = `${w}送了一朵花 🌹`;
      else if (e.kind === "note") t = `${w}留言：「${await openCached(e)}」`;
      else if (e.kind === "star") t = `小岛收到 ${e.n} 颗星星 ⭐ · ${REASONS[(e.item || "").split(":")[0]] || "奖励"}`;
      else if (e.kind === "buy" && e.who === "sys") { const r = REVIVE_ITEMS[e.item]; if (!r) return ""; t = `小岛上出现了${r[0]} ${r[1]}`; }
      else if (e.kind === "buy") t = `${w}给小岛买了${(ITEMS[e.item] || ["新东西", "🎁"])[0]} ${(ITEMS[e.item] || ["", ""])[1]}`;
      else if (e.kind === "nudge") t = e.who === me ? `我催${me === "her" ? "他" : "她"}睡觉啦 🌙` : `${w}催你睡觉啦 🌙`;
      else if (e.kind === "mood") t = `${w}的心情：${(MOODS[e.item] || ["", "💭"])[1]} ${(MOODS[e.item] || ["说不清"])[0]}`;
      else if (e.kind === "sleep") t = `${w}去睡觉啦 😴`;
      else if (e.kind === "wake") t = `${w}醒啦 ☀️`;
      else if (e.kind === "act") t = `${w}${actText(e)}`;
      else if (e.kind === "answer") t = `${w}回答了 ${e.item.slice(5)} 的每日一问 📝`;
      else if (e.kind === "night") t = `${w}说晚安啦 🌙`;
      else if (e.kind === "tuck") t = `${w}给${e.who === me ? (me === "her" ? "他" : HER()) : "你"}盖好了被子 🛏`;
      else if (e.kind === "gacha") { const g = GACHA_ITEMS[e.item]; t = `${w}扭到了${g ? g[0] + " " + g[1] : e.item === "seeds" ? "种子包 🌱" : "星星袋 ⭐"}`; }
      else if (e.kind === "farm") { const [a, c] = (e.item || "").split(":"); const ci = CROP_INFO[c] || ["", "🌱"]; t = a === "plant" ? `${w}种下了${ci[0]} ${ci[1]}` : a === "water" ? `${w}给菜地浇了水 💧` : a === "harvest" ? `${w}收获了${ci[0]} ${ci[1]}` : ""; if (!t) return ""; }
      else if (e.kind === "wear") { const o = OUTFIT_INFO[e.item] || ["衣服", "👗"]; t = e.n ? `${w}给小猫戴上了${o[0]} ${o[1]}` : `${w}给小猫摘掉了${o[0]}`; }
      else if (e.kind === "fish") { const c = CATCH[e.item] || ["神秘的东西", "❓", "common"]; t = `${w}钓到了${c[0]} ${c[1]}${c[2] !== "common" ? `（${RARITY[c[2]][0]}）` : ""}`; }
      else if (e.kind === "hunt") { t = { hide: `${w}在小岛上藏了一个宝藏 🗺`, cancel: `${w}把宝藏收回去了`, found: `${w}挖到了宝藏 💰（${e.n} 铲）`, lost: `宝藏没被挖到，${w}赢了 🗺` }[e.item]; if (!t) return ""; }
      else if (e.kind === "dig") return "";
      else if (e.kind === "derby") { t = e.item === "start" ? `${w}发起了钓鱼大赛 🎣` : e.who === "sys" ? "钓鱼大赛打平了 🤝" : `${w}赢了钓鱼大赛 🏆`; }
      else if (e.kind === "dking") { if (e.item === "up") t = "鱼王被打累了，浮出水面 👑"; else if (e.item === "escape") t = `鱼王从${w}手里挣脱了 👑`; else { const c = CATCH[e.item] || ["鱼王", "👑"]; t = `${w}钓上了鱼王 ${c[0]} ${c[1]} 👑 +${e.n} 分`; } }
      else if (e.kind === "dfish") { if (e.item === "miss") return ""; if (e.item === "release") return ""; const c = CATCH[e.item] || ["鱼", "🐟"]; t = `${w}在钓鱼大赛钓到${c[0]} ${c[1]} +${e.n} 分`; }
      else if (e.kind === "quiz") t = `${w}交了今天的默契考验 💞`;
      else if (e.kind === "wishgrant") t = `${w}赢了一张愿望券 🎟`;
      else if (e.kind === "wish") t = `${w}写好了一个愿望 🎟`;
      else if (e.kind === "wishdone") t = `${w}兑现了一个愿望 ✅`;
      else if (e.kind === "rps") { if (e.item === "start") t = `${w}约了一局猜拳 ✊✌️✋${e.n ? "（押愿望券）" : ""}`; else return ""; }
      else if (window.NEST_LIFE) t = window.NEST_LIFE.line(e, w) || "";
      if (!t) return "";
      const today = dayKey(e.ts) === dayKey(Date.now());
      const tm = today ? ago(new Date(e.ts).toISOString()) : new Date(e.ts).toTimeString().slice(0, 5);
      return { day: dayKey(e.ts), ts: e.ts, html: `<li class="${e.who === me ? "mine" : ""}"><span>${esc(t)}</span><time>${tm}</time></li>` };
    }));
    let out = "", lastDay = null, n = 0;
    for (const l of lines) {
      if (!l) continue;
      if (l.day !== lastDay) { out += `<li class="tl-day">${dayLabel(l.ts)}</li>`; lastDay = l.day; }
      out += l.html; n++;
    }
    const canMore = older.length ? olderMore : firstMore;
    out += canMore ? `<li class="tl-more"><button type="button" data-tl="more">${olderLoading ? "加载中…" : "加载更早的日记 ↓"}</button></li>` : n ? `<li class="tl-end">—— 小窝开张的第一天 ✨ ——</li>` : "";
    $("#timeline").innerHTML = n ? out : `<li class="muted">还没有互动，${me === "her" ? "先喂它点好吃的吧" : `等${HER()}来玩`} ✨</li>`;
    $("#timeline").classList.toggle("open", tlOpen);
    const tb = $("#tl-toggle");
    if (tb) { tb.hidden = n <= 12; tb.textContent = tlOpen ? "收起" : `展开全部（${n} 条）`; }
  }
  let firstMore = false;
  function actText(e) {
    const other = e.who === "her" ? (me === "me" ? "你" : "他") : (me === "her" ? "你" : HER());
    return { hug: `抱了抱${other} 🤗`, pat: `摸了摸${other}的头 🫳`, kiss: `亲了${other}一下 😘`, highfive: `和${other}击了个掌 🙌`, poke: `戳了戳${other} 👉`, ride: "骑着小马绕岛兜风 🐴" }[e.item] || "做了点什么";
  }
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ------------------------------------------------------------ remote events → 动画 */
  async function onRemote(e) {
    if (window.NEST_LIFE) window.NEST_LIFE.remote(e);
    if (e.who === me) return;
    const R = window.NEST3D;
    const play = (k, item) => (R && R.play ? R.play(k, e.who, item) : null);
    if (e.kind === "feed") { play("feed", (FOODS[e.item] || {}).emoji) || (R && R.react("eat")); say(`${HER()}喂了你${(FOODS[e.item] || {}).name || "好吃的"} ${(FOODS[e.item] || {}).emoji || ""}`); }
    else if (e.kind === "angry") { say(`⚠️ ${HER()}生气了！快认错！`); }
    else if (e.kind === "hit") { play("hit", (WEAPONS[e.item] || WEAPONS.fist).emoji) || (R && R.react("hit")); say(`${HER()}用${(WEAPONS[e.item] || WEAPONS.fist).name}揍了你 ${e.n || 1} 下 😵`); }
    else if (e.kind === "calm") { play("hug") || (R && R.react("love")); say(`${HER()}气消了 🌈`); }
    else if (e.kind === "sorry") { play("sorry") || (R && R.react("bow")); say("他认错了：对不起 🙇"); }
    else if (e.kind === "flower") { play("flower") || (R && R.react("love")); say("他送了你一朵花 🌹"); burst(); }
    else if (e.kind === "act") { play(e.item); say(`${whoName(e.who)}${actText(e)}`); }
    else if (e.kind === "mood") { say(`${HER()}现在${(MOODS[e.item] || ["有点心情"])[0]} ${(MOODS[e.item] || ["", "💭"])[1]}`); }
    else if (e.kind === "sleep") { say(`${HER()}去睡觉啦 😴 晚安`); }
    else if (e.kind === "wake") { say(`${HER()}醒啦 ☀️`); }
    else if (e.kind === "night") { say(`他说晚安啦 🌙 给他盖个被子吧`); }
    else if (e.kind === "tuck") { play("tuck"); say(`${whoName(e.who)}给你盖好了被子 🛏 晚安～`); }
    else if (e.kind === "answer") { say(`${whoName(e.who)}回答了今天的每日一问 📝`); if (panel === "qa") loadQA(); }
    else if (e.kind === "gacha") { const g = GACHA_ITEMS[e.item]; say(`${whoName(e.who)}扭到了${g ? g[0] + " " + g[1] : "好东西"}`); }
    else if (e.kind === "farm") { const [a, c] = (e.item || "").split(":"); if (a === "water") say(`${whoName(e.who)}给菜地浇了水 💧`); if (a === "harvest") say(`${whoName(e.who)}收获了${(CROP_INFO[c] || ["菜"])[0]} 🧺`); }
    else if (e.kind === "wear") { applyWallet(); }
    else if (e.kind === "fish") {
      const c = CATCH[e.item] || ["神秘的东西", "❓", "common"];
      // 对方钓鱼时，在你这边也演一遍（结果已经定了）
      const res = { catch: e.item, rarity: c[2], stars: 0, remote: true, who: e.who };
      if (otherFishGot(res)) return; // v66 正跟着对方的真实进度演：把结果交给它
      if (R && R.fish && !R.fishing(e.who) && Date.now() - e.ts < 60000) R.fish(e.who, async () => res, { stay: true, local: false });
      else say(`${whoName(e.who)}钓到了${c[0]} ${c[1]}`);
    }
    else if (e.kind === "note") { say(`${whoName(e.who)}的纸条：「${await open(e.box || "")}」`); }
    else if (e.kind === "star") { if (!/^(fish|gacha|harvest):/.test(e.item || "")) { R && R.react("love"); say(`+${e.n} ⭐ ${REASONS[(e.item || "").split(":")[0]] || ""}`); } }
    else if (e.kind === "buy") { R && R.react("love"); say(`${whoName(e.who)}给小岛买了${(ITEMS[e.item] || ["新东西"])[0]} ${(ITEMS[e.item] || ["", "🎁"])[1]}`); }
    else if (e.kind === "nudge") { say(`🌙 ${HER()}催你睡觉啦！现在睡着就能拿 3 颗星星`); }
    else if (e.kind === "hunt" && e.item === "hide") { say(`🗺 ${whoName(e.who)}在小岛上藏了一个宝藏！去「一起玩」挖宝吧`); sfx("chime"); }
    else if (e.kind === "derby" && e.item === "start") { say(`🎣 ${whoName(e.who)}向你发起了钓鱼大赛！去「一起玩」应战`); sfx("chime"); }
    else if (e.kind === "quiz") { say(`💞 ${whoName(e.who)}交了今天的默契考验`); }
    else if (e.kind === "rps" && e.item === "start") { say(`✊ ${whoName(e.who)}约你猜拳！去「一起玩 → 猜拳」出拳`); sfx("chime"); }
    else if (e.kind === "rps" && e.item === "pick") { say(`🤫 ${whoName(e.who)}已经出好拳了`); }
    else if (e.kind === "wish") { say(`🎟 ${whoName(e.who)}写好了一个愿望，去「一起玩 → 愿望券」看看`); }
    else if (e.kind === "wishdone") { say(`✅ ${whoName(e.who)}兑现了你的愿望`); }
    else if (e.kind === "dfish" && e.item === "release") { say(`🐟 ${whoName(e.who)}把刚钓的鱼放生了，再来一竿`); }
    else if (e.kind === "dking") {
      const R2 = window.NEST3D;
      if (e.item === "up") { say(`👑 鱼王被打累了，浮出水面了！下一竿就是它，快去钓！`); sfx("chime"); }
      else if (e.item === "escape") say(`👑 鱼王从${whoName(e.who)}手里挣脱了！体力恢复了一点`);
      else {
        const res = { catch: e.item, rarity: "legend", pts: e.n, who: e.who, remote: true, king: true };
        if (R2 && R2.fish && !R2.fishing(e.who) && Date.now() - e.ts < 60000) R2.fish(e.who, async () => res, { stay: true, local: false });
        say(`👑 ${whoName(e.who)}钓上了鱼王！+${e.n} 分，小岛 +5 ⭐`); sfx("chime");
      }
      loadGames();
    }
    else if (e.kind === "dfish") {
      // 对方在钓鱼大赛里钓了一竿：在我这边也演一遍（结果已经定了）
      const res = e.item === "miss" ? { catch: null, miss: "slow", pts: 0, who: e.who } : { catch: e.item, rarity: (CATCH[e.item] || [0, 0, "common"])[2], pts: e.n, who: e.who, remote: true };
      if (R && R.fish && !R.fishing(e.who) && Date.now() - e.ts < 60000) R.fish(e.who, async () => res, { stay: true, local: false });
      else derbyToast(res, e.who);
    }
  }

  // 同一时间只跑一个拉取：发完动作自己拉一次 + 实时推送也触发一次，两个请求带着同一个 since，
  // 以前会把同一条动态追加两遍（日记里出现两条、对方那边动画也播两遍）。跑的过程中又有人要拉，就跑完再补一次。
  let polling = null, pollAgain = false;
  function poll(first) {
    if (polling) { pollAgain = true; return polling; }
    polling = (async () => {
      do { pollAgain = false; await poll0(first); first = false; } while (pollAgain);
    })().finally(() => { polling = null; });
    return polling;
  }
  async function poll0(first) {
    if (fishingNow && !first) return; // 自己钓鱼时先别拉新动态，免得结果在揭晓前就剧透
    try {
      const r = await api("GET", null, "?since=" + lastId + "&who=" + (me || ""));
      const fresh = (r.events || []).filter((e) => e.id > lastId); // 再保险一次：按 id 去重
      if (first) firstMore = !!r.more;
      if (r.presence) presence = r.presence;
      if (!fresh.length) { render(); if (first) renderTimeline(); return; }
      events = events.concat(fresh);
      lastId = fresh[fresh.length - 1].id;
      if (fresh.some((e) => ["star", "buy", "place", "fish", "gacha", "farm", "wear", "move", "seed", "spend"].includes(e.kind))) await loadWallet();
      if (!first && fresh.some((e) => ["hunt", "dig", "derby", "dfish", "dking", "quiz", "wishgrant", "wish", "wishdone", "rps"].includes(e.kind))) loadGames();
      if (!first) for (const e of fresh) await onRemote(e);
      render(); renderTimeline();
    } catch (e) {
      if (first) { $("#timeline").innerHTML = `<li class="muted">互动服务暂时连不上（${esc(String(e.message || e))}）</li>`; render(); }
    }
  }

  function headPos() {
    const p = window.NEST3D && window.NEST3D.headScreen();
    if (p) return p;
    const r = $("#scene").getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height * 0.55 };
  }
  function burst() { const p = headPos(); hearts(p.x, p.y, 24); sfx("chime"); }

  // 食物 / 武器从按钮飞到它头上
  function fly(emoji, from, then) {
    const el = document.createElement("span");
    el.className = "flyer"; el.textContent = emoji;
    const to = headPos();
    el.style.left = from.x + "px"; el.style.top = from.y + "px";
    document.body.appendChild(el);
    requestAnimationFrame(() => { el.style.transform = `translate(${to.x - from.x}px, ${to.y - from.y}px) scale(.7) rotate(20deg)`; el.style.opacity = "0.95"; });
    setTimeout(() => { el.remove(); then && then(); }, 520);
  }

  /* ------------------------------------------------------------ actions */
  const PANELS = { earn: "#earn", shop: "#shop-wrap", book: "#book", gacha: "#gacha", farm: "#farm", wardrobe: "#wardrobe", qa: "#qa", games: "#games" };
  // v21：6 个大标签，有的大标签里有两块（上面一排小切换）
  // v29：按新的循环重排：农场（种 + 加工）→ 背包（品质 / 出货）→ 小岛（心愿清单 / 咖啡馆 / 岛民 / 出海）→ 商店（金币 / 星星）
  const GROUPS = { home: [["home", "🏡 小屋"], ["wardrobe", "👗 衣柜"]], bag: [["bag", "🎒 背包"], ["skills", "📈 技能"], ["book", "📖 图鉴"]], farm: [["farm", "🌱 菜地"], ["workshop", "🛠 工坊"]],
    dock: [["revive", "🔨 复兴"], ["dream", "☕ 咖啡馆"], ["visit", "🦊 岛民"], ["voyage", "⛵ 出海"]], games: [["games", "🎮 一起玩"]],
    shop: [["coinshop", "🪙 金币店"], ["gacha", "🎰 扭蛋"], ["shop", "🛋 装饰"]], earn: [["earn", ""]] };
  const groupOf = (k) => Object.keys(GROUPS).find((g) => GROUPS[g].some(([id]) => id === k)) || null;
  function openPanel(k, fromTop) {
    // 点大标签：同一组已经开着就收起；点小切换：切过去
    panel = fromTop ? (groupOf(panel) === groupOf(k) && panel ? null : k) : panel === k ? null : k;
    for (const [id, sel] of Object.entries(PANELS)) { const el = $(sel); if (el) el.hidden = id !== panel; }
    const g = groupOf(panel);
    document.querySelectorAll("[data-top]").forEach((b) => b.classList.toggle("on", !!g && b.dataset.top === g));
    const sub = $("#subtabs");
    if (sub) {
      const list = g ? GROUPS[g] : [];
      sub.hidden = list.length < 2;
      sub.innerHTML = list.length < 2 ? "" : list.map(([id, t]) => `<button type="button" data-panel="${id}" data-sub="1" class="${id === panel ? "on" : ""}">${t}</button>`).join("");
    }
    dispatchEvent(new CustomEvent("nest:panel", { detail: { panel } }));
    if (panel === "qa") loadQA();
    if (panel === "games") { renderGames(); loadGames(); }
    renderPanels();
  }
  root.addEventListener("click", async (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    if (b.dataset.sub) { if (b.dataset.panel !== panel) openPanel(b.dataset.panel); return; }
    if (b.dataset.panel) { openPanel(b.dataset.panel, !!b.dataset.top); return; }
    if (b.dataset.who) { me = b.dataset.who; store.set(WHO_KEY, me); if (me === "me") await checkPush(); render(); renderTimeline(); startRealtime().catch(() => {}); loadGames(); return; }
    if (b.dataset.weapon) { weapon = b.dataset.weapon; render(); sfx("pop"); return; }
    if (b.dataset.doact) {
      const k = b.dataset.doact;
      $("#tray").hidden = true;
      window.NEST3D && window.NEST3D.play && window.NEST3D.play(k, me);
      sfx("pop");
      post({ kind: "act", item: k }).catch(() => say("没发出去，网络好像不太好 😢"));
      return;
    }
    if (b.dataset.mood) {
      const k = b.dataset.mood;
      $("#tray").hidden = true;
      post({ kind: "mood", item: k }).then(() => { say(`收到～ 现在是「${MOODS[k][0]}」${MOODS[k][1]}`); sfx("chime"); loadWallet(); }).catch(() => say("没发出去，网络好像不太好 😢"));
      return;
    }
    if (b.dataset.food) {
      const s = state();
      if (s.feedsToday >= FEEDS_PER_DAY) { say("今天喂太多啦，明天再来 🙅"); return; }
      const f = FOODS[b.dataset.food], r = b.getBoundingClientRect();
      $("#tray").hidden = true;
      const yum = () => { sfx("chomp"); buzz(20); say(["好吃！还要 😋", "嗷呜一口！", "最喜欢你喂的 💕", "吧唧吧唧…"][Math.floor(Math.random() * 4)]); };
      if (window.NEST3D && window.NEST3D.play) { say("端过去啦～"); window.NEST3D.play("feed", "her", f.emoji).then(yum); }
      else fly(f.emoji, { x: r.left + r.width / 2, y: r.top }, () => { window.NEST3D && window.NEST3D.react("eat"); yum(); });
      post({ kind: "feed", item: b.dataset.food }).catch(() => say("没喂上，网络好像不太好 😢"));
      return;
    }
    const act = b.dataset.act;
    if (!act || posting) return;
    if (act === "mat") {
      try { if (store.get("nest.mat") === "plain") localStorage.removeItem("nest.mat"); else localStorage.setItem("nest.mat", "plain"); } catch {}
      const u = new URL(location.href); u.searchParams.delete("mat"); location.replace(u); return;
    }
    if (act === "mute") { store.set(MUTE_KEY, store.get(MUTE_KEY) === "1" ? "0" : "1"); render(); return; }
    if (act === "push") { enablePush(); return; }

    if (act === "push-test") { pushTest(); return; }
    if (act === "feed") {
      const t = $("#tray");
      if (!t.hidden && t.classList.contains("foods")) { t.hidden = true; return; }
      t.className = "tray foods"; t.hidden = false;
      t.innerHTML = Object.entries(FOODS).map(([k, f]) => `<button data-food="${k}">${f.emoji}<small>${f.name.replace(/^一(个|块|杯|颗|碗|把)/, "")}</small></button>`).join("");
      return;
    }
    if (act === "acts" || act === "moods") {
      const t = $("#tray");
      if (!t.hidden && t.classList.contains(act)) { t.hidden = true; return; }
      t.className = "tray " + act; t.hidden = false;
      const list = act === "acts" ? Object.entries(ACTS).filter(([k]) => me === "her" || k !== "ride") : Object.entries(MOODS);
      t.innerHTML = list.map(([k, [n, e]]) => `<button data-${act === "acts" ? "doact" : "mood"}="${k}">${e}<small>${n}</small></button>`).join("");
      return;
    }
    if (act === "fish") { goFish(); return; }
    if (act === "fish-pool") { goFish("pool"); return; }
    if (act === "note") { const f = $("#note-form"); f.hidden = !f.hidden; if (!f.hidden) f.querySelector("textarea").focus(); return; }
    posting = true;
    try {
      if (act === "angry") { await post({ kind: "angry" }); say("哼！看我怎么收拾你 😤（选个武器，点它）"); sfx("thud"); }
      if (act === "calm") { await flushHits(); await post({ kind: "calm" }); window.NEST3D && window.NEST3D.react("love"); say("好啦，原谅你了 🌈"); burst(); }
      if (act === "sorry") { const P = window.NEST3D && window.NEST3D.play; P ? P("sorry", "me") : window.NEST3D && window.NEST3D.react("bow"); await post({ kind: "sorry" }); say("对不起，我错了 🙇"); }
      if (act === "flower") { const P = window.NEST3D && window.NEST3D.play; P && P("flower", "me"); await post({ kind: "flower" }); burst(); say("送你一朵小花 🌹"); }
      if (act === "sleep") { await post({ kind: "sleep" }); say("晚安 🌙 小猫趴在小马背上睡啦，等他来给你盖被子"); }
      if (act === "night") { await post({ kind: "night" }); say(`晚安 🌙 等${HER()}来给你盖被子`); }
      if (act === "tuck") { window.NEST3D && window.NEST3D.play && window.NEST3D.play("tuck", me); await post({ kind: "tuck" }); say("被子盖好啦 🛏 +1 ⭐"); sfx("chime"); loadWallet(); }
      if (act === "wake") { await post({ kind: "wake" }); say("早上好 ☀️"); burst(); }
      if (act === "nudge") {
        if (Date.now() - nudgedAt < 20 * 60000) { say("刚催过啦，给他一点时间 🌙"); }
        else { nudgedAt = Date.now(); await post({ kind: "nudge" }); say("已经催他睡觉了 🌙 他 30 分钟内睡着，小岛就能拿 3 颗星星"); sfx("chime"); }
      }
    } catch { say("没发出去，网络好像不太好 😢"); }
    posting = false;
  });

  $("#note-form").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const ta = ev.target.querySelector("textarea"), text = ta.value.trim();
    if (!text) return;
    try { await post({ kind: "note", box: await seal(text) }); ta.value = ""; ev.target.hidden = true; say("纸条寄出去了 💌"); sfx("chime"); }
    catch { say("纸条没寄出去 😢"); }
  });

  // 生气模式下点它 = 揍一下（scene3d 派发 nest:tap；2D 版点 #pet 也一样）
  function hit(x, y) {
    if (window.NEST_MODE !== "angry") return false;
    const w = WEAPONS[weapon];
    pendingHits++; combo++;
    clearTimeout(comboTimer); comboTimer = setTimeout(() => { combo = 0; $("#combo").textContent = ""; }, 1500);
    $("#combo").textContent = combo > 1 ? `${combo} 连击！` : "";
    window.NEST3D && window.NEST3D.react("hit");
    if (combo === 1 && window.NEST3D && window.NEST3D.play) window.NEST3D.play("hit", "her", w.emoji);
    if (rtLive()) RT().sendAct("hit", weapon);
    sfx("thud"); buzz(30);
    pow(x, y, w.emoji);
    say(["呜…", "我错了我错了 😭", "轻点轻点！", "痛痛痛 😵", "再也不敢了…", "饶命啊～"][Math.floor(Math.random() * 6)]);
    render();
    if (state().anger <= 0) { flushHits().then(() => post({ kind: "calm" })).then(() => { say("气全消了！抱抱 🌈"); burst(); }).catch(() => {}); return true; }
    clearTimeout(hitTimer); hitTimer = setTimeout(flushHits, 2000);
    return true;
  }
  async function flushHits() {
    clearTimeout(hitTimer);
    if (!pendingHits) return;
    const n = pendingHits; pendingHits = 0;
    try { await post({ kind: "hit", item: weapon, n }); } catch { pendingHits += n; }
  }
  function pow(x, y, emoji) {
    const el = document.createElement("span");
    el.className = "pow"; el.textContent = Math.random() < 0.5 ? emoji : ["💥", "💫", "啪！", "咚！"][Math.floor(Math.random() * 4)];
    el.style.left = x + "px"; el.style.top = y + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }
  addEventListener("nest:tap", (ev) => { if (ev.detail.what === "pet") hit(ev.detail.x, ev.detail.y); });
  addEventListener("nest:tap", (ev) => {
    if (ev.detail.what !== "decor") return;
    const [name, emoji] = ITEMS[ev.detail.item] || ["装饰", "✨"];
    say(`${emoji} ${name}：用星星换来的 ✨`);
    hearts(ev.detail.x, ev.detail.y, 6);
  });
  addEventListener("nest:tap", (ev) => {
    if (ev.detail.what === "her") {
      const s = state();
      if (me === "her") say(["喵～ 这是你哦 🐱", "小猫在等你陪它玩", "摸摸小猫 💕"][Math.floor(Math.random() * 3)]);
      else say(herStatus(s, isOnline("her")) || `这是${HER()}的小猫 🐱`);
      hearts(ev.detail.x, ev.detail.y, 6);
    }
    if (ev.detail.what === "pony") { say(["小马：咴儿～ 🐴", "小马想去兜风", "小马蹭了蹭你 💕"][Math.floor(Math.random() * 3)]); sfx("pop"); }
    if (ev.detail.what === "sea") sfx("pop");
  });
  $("#pet").addEventListener("click", (ev) => hit(ev.clientX, ev.clientY), true);
  addEventListener("pagehide", flushHits);

  /* ------------------------------------------------------------ 钓鱼：结果在后端抽；这里负责甩竿、咬钩、揭晓 */
  // 连续钓：甩完一竿人留在钓点，岛上浮出「再甩一竿 / 收竿」；点水面也能再甩，点草地或 45 秒没动就自己回家
  let paidOk = false, fishIdle = 0;
  function castsLeft() {
    const used = (wallet && wallet.casts && wallet.casts[me]) || 0, R = (wallet && wallet.fishRules) || { free: 3, price: 2, max: 10 };
    return { used, R, sub: R.free >= 999 ? "" : used < R.free ? `免费 ${R.free - used}` : used < R.max ? `⭐${R.price}` : "钓完啦" };
  }
  // v33 右下角的钓鱼按钮：一个大圆按钮随状态变（甩竿 → 等鱼 → ❗拉！），上面一个小的"收竿"
  let biteOn = false;
  // v72 展示渔获的时候（普通的鱼，没有要看的卡片）按钮就已经是"甩竿"：点一下，这条鱼马上放回去、接着甩下一竿
  let liteCatch = false, castAgain = false;
  const canSkip = () => fishingNow && liteCatch && !castAgain && !!(window.NEST3D && window.NEST3D.fishRevealing && window.NEST3D.fishRevealing());
  function skipToNext() { if (!canSkip() || !window.NEST3D.fishSkip()) return false; castAgain = true; syncFishBar(); return true; }
  function syncFishBar() {
    const R = window.NEST3D, bar = $("#fish-bar");
    if (!bar) return;
    const spot = R && R.fishSpot ? R.fishSpot() : null;
    bar.hidden = !spot;
    if (!spot) return;
    const { used, R: rules } = castsLeft(), busy = fishingNow || R.fishBusy();
    const st = biteOn ? "bite" : busy && !canSkip() ? "wait" : "idle";
    if (bar.dataset.st !== st) {
      bar.dataset.st = st;
      bar.querySelector("[data-fb=again]").innerHTML = st === "bite" ? `<span class="fb-ico">❗</span><span class="fb-lbl">拉！</span>` : st === "wait" ? `<span class="fb-ico">🫧</span><span class="fb-lbl">等鱼…</span>` : `<span class="fb-ico">🎣</span><span class="fb-lbl">甩竿</span>`;
    }
    bar.querySelector("[data-fb=again]").disabled = st === "idle" && used >= rules.max;
    bar.querySelector("[data-fb=home]").disabled = busy;
  }
  setInterval(() => { const b = $("#fish-bar"); if (b && (!b.hidden || (window.NEST3D && window.NEST3D.fishSpot && window.NEST3D.fishSpot()))) syncFishBar(); }, 250);
  const pullNow = () => { if (!biteOn) return; biteOn = false; document.querySelectorAll(".bite").forEach((x) => x.remove()); window.NEST3D && window.NEST3D.pullFish(); syncFishBar(); };
  // 咬钩时点屏幕任何地方（按钮除外）都算拉
  document.addEventListener("pointerdown", (e) => { if (biteOn && !e.target.closest("button, a, input, .reel-ov")) { e.preventDefault(); pullNow(); } }, true);
  // v66 钓鱼实时同步：甩竿 fish_on、这一竿结束 fish_end、收竿 fish_off；fish_at = 站在钓点上还没甩（对方刚打开页面时补发）
  let fishAt = null; // 我现在站在哪个钓点（主岛）："sea" / "pool" / null
  const tellFish = (kind) => { if (rtLive()) RT().sendAct(kind, fishAt); };
  // 对方那边：跟着真实进度演。鱼没定下来之前浮漂一直在水里等，不收竿就一直站在钓点
  const OF = { cur: null, next: null, off: false };
  function castOf(who, spot) {
    const c = { who, spot, done: false };
    c.res = new Promise((r) => { c.give = (v) => { if (!c.done) { c.done = true; r(v); } }; });
    return c;
  }
  const lastCast = () => OF.next || OF.cur;
  function otherFishGot(res) {
    const c = lastCast();
    if (!c || c.done || c.who !== res.who) return false;
    c.give(res); return true;
  }
  function otherFish(who, kind, spot) {
    const R = window.NEST3D;
    if (kind === "fish_on" || kind === "fish_at") {
      OF.off = false;
      const last = lastCast();
      if (last && !last.done && !last.ended && last.spot === spot) return; // 补发的，已经在演了
      if (kind === "fish_at" && last) return;
      const c = castOf(who, spot);
      if (kind === "fish_at") c.give({ error: "wait" });
      if (OF.next) OF.next.give({ error: "skip" });
      OF.next = c;
      runOtherFish();
    } else if (kind === "fish_end") { // 鱼跑了 / 断网：没有结果会来，几秒后收线
      const c = lastCast();
      if (c) { c.ended = true; setTimeout(() => c.give({ error: "miss" }), 4000); }
    } else if (kind === "fish_off") {
      OF.off = true;
      const c = lastCast();
      if (c) setTimeout(() => c.give({ error: "off" }), 1500); // 半路走开时，已经抽到的鱼结果可能还在路上
      else if (R && R.leaveDock) R.leaveDock(who);
    }
  }
  async function runOtherFish() {
    if (OF.cur || !OF.next) return;
    const c = OF.cur = OF.next; OF.next = null;
    try {
      for (let i = 0; i < 60 && !window.NEST3D; i++) await new Promise((r) => setTimeout(r, 500)); // 刚打开页面：等 3D 好了再演
      const R = window.NEST3D;
      if (R && R.castReady) await R.castReady;
      for (let i = 0; i < 40 && R && R.fishing && R.fishing(c.who); i++) await new Promise((r) => setTimeout(r, 500));
      const out = R && R.fish ? await R.fish(c.who, () => c.res, { spot: c.spot, stay: true, local: false, follow: true }) : null;
      if (!out && c.done) { const r = await c.res; if (r.catch) say(`${whoName(c.who)}钓到了${(CATCH[r.catch] || ["神秘的东西"])[0]} ${(CATCH[r.catch] || ["", "❓"])[1]}`); }
    } catch (e) { console.warn("other fish", e); }
    c.give({ error: "end" });
    OF.cur = null;
    if (OF.next) return runOtherFish();
    if (OF.off && window.NEST3D && window.NEST3D.leaveDock) window.NEST3D.leaveDock(c.who);
  }
  async function leaveFish() {
    clearTimeout(fishIdle); paidOk = false;
    if (fishAt) { tellFish("fish_off"); fishAt = null; }
    const R = window.NEST3D;
    if (R && R.leaveFish) { const p = R.leaveFish(); syncFishBar(); await p; }
    syncFishBar();
  }
  async function goFish(spot = "sea") {
    const R = window.NEST3D;
    if (fishingNow || (R && (R.fishBusy ? R.fishBusy() : R.fishing()))) { say("鱼竿还在水里呢～"); return; }
    clearTimeout(fishIdle);
    const { used, R: rules } = castsLeft();
    if (used >= rules.max) { say("今天钓了好多啦，明天再来 🎣"); await leaveFish(); return; }
    let pay = false;
    if (used >= rules.free) {
      if (wallet && wallet.balance < rules.price) { say(`今天的免费次数用完了，再钓一竿要 ${rules.price} 颗星星，星星不够哦`); return; }
      if (!paidOk && !confirm(`今天的免费次数用完了，用 ${rules.price} 颗星星再钓一竿？（这次在水边连着钓都不再问）`)) return;
      pay = paidOk = true;
    }
    const at = R && R.fishSpot ? R.fishSpot() : null;
    if (at && at !== spot) await leaveFish(); // 换钓点：先收竿
    fishingNow = true; liteCatch = castAgain = false;
    if (!spot.startsWith("far:")) { fishAt = spot; tellFish("fish_on"); }
    // 从下面的按钮点进来时页面是往下滚的：先把小岛滚回来，才看得到浮漂、点得到水面
    const sc = $("#scene").getBoundingClientRect();
    if (sc.top < -40 || sc.bottom > innerHeight + 40) $("#scene").scrollIntoView({ behavior: "smooth", block: "start" });
    say(spot === "far:snow" ? "在冰洞里放下鱼线 🎣" : spot.startsWith("far:") ? "在小岛的码头甩一竿 🎣" : at === spot ? "再甩一竿～ 🎣" : spot === "pool" ? "去水潭边钓鱼啦 🎣" : "走去码头钓鱼啦 🎣");
    syncFishBar();
    const request = async () => {
      const post = async (body) => {
        const r = await fetch(API + "/fish", { method: "POST", headers: { authorization: "Bearer " + (await getToken()), "content-type": "application/json" }, body: JSON.stringify({ who: me, ...body }) });
        const j = await r.json().catch(() => ({}));
        return r.ok ? { ...j, who: me } : { error: j.error || "api " + r.status };
      };
      const j = await post({ pay, spot, mini: !spot.startsWith("far:") });
      // v33 稀有以上：先玩拉竿小游戏，赢了再告诉后端入账
      if (j.pending) j.land = (ok, perfect) => post({ land: j.pending, ok, perfect, spot });
      return j;
    };
    try {
      const far = spot.startsWith("far:");
      const mini = (res, feed) => { const c = CATCH[res.catch] || ["", "🐟"]; biteOn = false; syncFishBar(); return import("./reelgame.js?v=94").then((m) => m.reelGame({ id: res.catch, feed, emoji: c[1], name: c[0], rarity: res.rarity, who: me, sound: (k) => window.NEST_AMBIENT && window.NEST_AMBIENT.fx(k) })); };
      const res = far && R && R.isleFish ? await R.isleFish(request) : R && R.fish ? await R.fish(me, request, { spot, stay: true, session: true, mini }) : await request();
      if (res && res.error) say("鱼跑了…（" + res.error + "）");
      else if (res && !(R && R.fish)) await reveal({ detail: res });
    } catch (e) { say("鱼跑了…网络好像不太好 😢"); }
    biteOn = false;
    if (fishAt) tellFish("fish_end");
    fishingNow = false; // v33：不等网络，马上能甩下一竿（v27 起不限竿数，次数在后台刷新）
    syncFishBar();
    loadWallet().catch(() => {}).then(() => syncFishBar());
    poll().then(() => { render(); renderTimeline(); }).catch(() => {});
    if (castsLeft().used >= rules.max) setTimeout(leaveFish, 2500);
    else if (castAgain && R && R.fishSpot && R.fishSpot() === spot) { castAgain = false; goFish(spot); }
    else fishIdle = setTimeout(leaveFish, 45000);
  }
  (() => {
    const bar = document.createElement("div");
    bar.className = "fish-bar"; bar.id = "fish-bar"; bar.hidden = true;
    bar.innerHTML = `<button type="button" data-fb="home">🏠 收竿</button><button type="button" data-fb="again" class="fb-main"></button>`;
    $("#scene").appendChild(bar);
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      if (b.dataset.fb === "again") { if (biteOn) pullNow(); else if (skipToNext()) return; else if (!fishingNow && !window.NEST3D.fishBusy()) goFish(window.NEST3D.fishSpot() || "sea"); }
      else leaveFish();
    });
  })();
  addEventListener("nest:fish-again", (ev) => { if (!fishingNow && !(window.NEST3D && window.NEST3D.fishBusy())) goFish(ev.detail.spot); });
  // v53 自己走离钓位：竿自动收起，等鱼的 45 秒计时也作废，岛上的互动按钮回来
  addEventListener("nest:fish-walkaway", (ev) => {
    clearTimeout(fishIdle); paidOk = false; biteOn = false;
    if (fishAt) { tellFish("fish_off"); fishAt = null; }
    document.querySelectorAll(".bite").forEach((x) => x.remove());
    say(ev.detail.mid ? "走开啦，先把线收回来 🎣" : "走远啦，鱼竿收起来了 🎒");
    syncFishBar();
  });
  addEventListener("nest:fish-leave", () => { if (!fishingNow) { say("收竿回家啦 🏠"); leaveFish(); } });
  addEventListener("nest:fish-miss", (ev) => { document.querySelectorAll(".bite").forEach((x) => x.remove()); biteOn = false;
    if (ev.detail.escaped && ev.detail.local !== false) { const c = CATCH[ev.detail.escaped] || ["鱼"]; say(`${c[1] || ""} ${c[0]}挣脱跑掉了…下次再来 🎣`); } if (ev.detail.pts != null || ev.detail.derby) derbyToast({ catch: null, miss: ev.detail.miss }, ev.detail.who || me); });
  // 咬钩：在浮漂上冒一个"快拉！"
  addEventListener("nest:fish-bite", (ev) => {
    sfx("pop"); buzz([40, 40, 40]);
    // v33：站在钓点连续钓时，"拉"就是右下角的大按钮（右手好按），不再在浮漂上冒小按钮
    if (!ev.detail.derby && $("#fish-bar") && !$("#fish-bar").hidden) { biteOn = true; syncFishBar(); setTimeout(() => { if (biteOn) { biteOn = false; syncFishBar(); } }, 2300); return; }
    const el = document.createElement("button");
    el.className = "bite"; el.textContent = "快拉！🎣";
    el.style.left = ev.detail.x + "px"; el.style.top = ev.detail.y + "px";
    el.onclick = () => { window.NEST3D && window.NEST3D.pullFish(); el.remove(); };
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2300);
  });
  async function reveal(ev) {
    const d = ev.detail, c = CATCH[d.catch] || ["神秘的东西", "❓", d.rarity || "common"], rar = RARITY[d.rarity || c[2]] || RARITY.common;
    document.querySelectorAll(".bite").forEach((x) => x.remove());
    if (d.pts != null) { derbyToast(d, d.who || me); sfx(d.rarity === "common" ? "pop" : "chime"); return; } // 钓鱼大赛：只弹一句，不打断
    if (d.remote) { say(`${whoName(d.who)}钓到了${c[0]} ${c[1]}${c[2] !== "common" ? `（${rar[0]}）` : ""}`); return; }
    let extra = "";
    if (d.catch === "bottle") {
      const txt = d.note && d.note.box ? await open(d.note.box) : SWEET[Math.floor(Math.random() * SWEET.length)];
      extra = `<p class="bottle">${d.note ? `瓶子里是${me === "her" ? "他" : HER()}以前写的纸条：` : "瓶子里有一张小纸条："}<br>「${esc(txt)}」</p>`;
    }
    if (d.catch === "boot") extra = `<p class="muted">……是谁的靴子啊 😂</p>`;
    const card = document.createElement("div");
    const lite = (d.rarity || c[2]) === "common" && !d.first && !d.record && !extra && !d.poolBonus && !d.q && !(d.ups || []).length;
    if (d.local !== false && d.who === me) { liteCatch = lite; setTimeout(syncFishBar, 720); }
    const atSpot = window.NEST3D && window.NEST3D.fishSpot && window.NEST3D.fishSpot();
    card.className = "catch-card r-" + (d.rarity || c[2]) + (lite ? " lite" : "");
    card.innerHTML = `<div class="cc-in"><small style="color:${rar[1]}">${"★".repeat({ common: 1, rare: 2, epic: 3, legend: 4 }[d.rarity] || 1)} ${rar[0]}</small>
      <div class="cc-emo">${(window.NEST_FISHICON && window.NEST_FISHICON.fishIcon(d.catch)) || c[1]}</div><b>${c[0]}</b>
      ${d.first ? `<p class="first">第一次钓到！收进图鉴 📖</p>` : ""}
      ${d.cm ? `<p class="muted">${d.cm} cm${d.record ? ` · <b style="color:#e0752d">新纪录！</b>` : ""}${d.bag ? " · 放进背包了 🎒" : ""}</p>` : ""}
      ${d.q ? `<p class="first">${d.q === 2 ? "🥇 金星品质！卖 1.5 倍" : "🥈 银星品质，卖 1.25 倍"}</p>` : ""}${d.n > 1 ? `<p class="first">一竿钓上来两条！</p>` : ""}${(d.ups || []).map((u) => `<p class="first">🎣 钓鱼升到 ${u.lv} 级！</p>`).join("")}
      ${d.stars ? `<p class="gain">+${d.stars} ⭐</p>` : ""}${d.pity ? `<p class="muted">（保底）</p>` : ""}${d.poolBonus ? `<p class="first">🏞 水潭的每日惊喜</p>` : ""}${extra}
      <div class="cc-btns">${lite ? "" : `<button data-cc="ok">收下</button>`}${!lite && atSpot && castsLeft().used < castsLeft().R.max ? `<button data-cc="again">🎣 再来一竿</button>` : ""}</div></div>`;
    await new Promise((r) => setTimeout(r, d.rarity === "legend" ? 1800 : 1100)); // 先看 3D 里的鱼出水，再弹卡片
    document.body.appendChild(card);
    sfx(d.rarity === "common" ? "pop" : "chime");
    if (d.rarity === "legend" || d.rarity === "epic") { const p = headPos(); hearts(p.x, p.y, 30); }
    card.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b && b.dataset.cc === "again") { card.remove(); const R = window.NEST3D; const go = () => (R.fishBusy() || fishingNow ? setTimeout(go, 150) : goFish(R.fishSpot() || "sea")); go(); return; }
      if (b || e.target === card || lite) card.remove();
    });
    setTimeout(() => card.remove(), d.catch === "bottle" ? 20000 : lite ? 3800 : 9000);
  }
  addEventListener("nest:fish-reveal", reveal);

  // 图鉴
  function renderBook() {
    if (window.NEST_LIFE && window.NEST_LIFE.renderBook) return window.NEST_LIFE.renderBook($("#book"), wallet);
    const book = (wallet && wallet.fishbook) || {};
    const ids = Object.keys(CATCH);
    const got = ids.filter((k) => book[k]).length;
    $("#book").innerHTML = `<p class="small">图鉴 ${got} / ${ids.length} · 钓到过的鱼会在浅水区游来游去</p><div class="shop">` + ids.map((k) => {
      const [n, e, r] = CATCH[k], c = book[k];
      return c ? `<div class="item book r-${r}"><span class="emo">${e}</span><b>${n}</b><small style="color:${RARITY[r][1]}">${RARITY[r][0]} · ×${c}</small></div>`
        : `<div class="item book none"><span class="emo">❔</span><b>？？？</b><small style="color:${RARITY[r][1]}">${RARITY[r][0]}</small></div>`;
    }).join("") + `</div>`;
  }

  // 给 life-ui.js（小岛生活：背包、小屋、宠物、岛民、出海、事件、相册、图鉴）用的桥
  window.NEST_SOCIAL = {
    API, me: () => me, token: getToken, seal, open, say, sfx, buzz: (p) => buzz(p), hearts: (x, y, n) => hearts(x, y, n), burst,
    wallet: () => wallet, loadWallet, poll: () => poll(), HER, whoName: (w) => whoName(w), esc, openPanel: (k) => openPanel(k), panel: () => panel,
    buyItem: async (k) => { // 樱花岛小卖部用（v21）
      const it = ITEMS[k]; if (!it) return false;
      const price = (wallet.prices || {})[k];
      if (wallet.balance < price) { say(`星星不够哦，还差 ${price - wallet.balance} 颗 ⭐`); return false; }
      if (!confirm(`用 ${price} 颗星星买「${it[0]}」吗？买了会摆到主岛上`)) return false;
      try { await post({ kind: "buy", item: k }); await loadWallet(); say(`买到了${it[0]} ${it[1]}！回主岛就能看到`); burst(); return true; } catch (e) { say("没成功，网络好像不太好 😢"); return false; }
    },
    goFish: (spot) => goFish(spot), openGroupPanel: (k) => openPanel(k, true), rtAct: (k, item) => { if (rtLive()) RT().sendAct(k, item); }, PANELS, RARITY, FOODS, GACHA_ITEMS, ITEMS, CROP_INFO,
  };
  // v21 游戏模式：走近某处，右下角直接出现能做的事（不用打开菜单）。scene3d 按交互点 id 来问这里
  window.NEST_ACTIONS = window.NEST_ACTIONS || {};
  let farmPicking = false;
  addEventListener("nest:near", () => { farmPicking = false; });
  const actBtn = (sel) => document.querySelector(`#actions [data-act="${sel}"]:not([disabled])`);
  const doAct = (k) => { window.NEST3D && window.NEST3D.play && window.NEST3D.play(k, me); sfx("pop"); post({ kind: "act", item: k }).catch(() => say("没发出去，网络好像不太好 😢")); };
  Object.assign(window.NEST_ACTIONS, {
    farm: () => {
      const F = wallet && wallet.farm;
      if (!F) return null;
      const idx = (f) => F.plots.map((p, i) => (f(p) ? i : -1)).filter((i) => i >= 0);
      const ready = idx((p) => p && p.ready), dry = idx((p) => p && !p.ready && !p.wateredToday), empty = idx((p) => !p);
      const run = async (act, list, crop) => (act === "water" ? farmAct("waterall") : act === "harvest" ? farmAct("harvestall") : act === "plant" ? farmAct("plantall", undefined, crop) : null);
      // 种菜：按钮直接换成"种什么"（有种子的排前面，其次便宜的），一次种满所有空地
      if (farmPicking && empty.length) {
        const crops = Object.entries(F.crops).filter(([, c]) => !c.season || F.xmas).sort((a, b) => ((F.seeds || {})[b[0]] || 0) - ((F.seeds || {})[a[0]] || 0) || a[1].seed - b[1].seed).slice(0, 2);
        return [...crops.map(([k, c]) => { const [n, e] = CROP_INFO[k] || [k, "🌱"], cost = Math.max(0, empty.length - ((F.seeds || {})[k] || 0)) * seedCost(F, c); return { label: `${e} 种${n} ×${empty.length}${cost ? ` 🪙${cost}` : ""}`, use: async () => { farmPicking = false; await run("plant", empty, k); } }; }),
          { label: "更多 / 返回", use: () => { farmPicking = false; openPanel("farm", true); } }];
      }
      const A = [];
      if (ready.length) A.push({ label: `🧺 收菜 ×${ready.length}`, use: () => run("harvest", ready) });
      if (dry.length) A.push({ label: `💧 浇水 ×${dry.length}`, use: () => run("water", dry) });
      if (empty.length) A.push({ label: `🌱 种菜（空地 ${empty.length}）`, use: () => { farmPicking = true; } });
      if (!A.length) A.push({ label: "🌱 今天都照顾好啦", use: () => openPanel("farm", true) });
      return A;
    },
    gacha: () => [{ label: "🎰 扭一次", use: () => spin() }],
    other: () => [{ label: "🤗 抱抱", use: () => doAct("hug") }, { label: "😘 亲亲", use: () => doAct("kiss") }, { label: "✋ 摸摸头", use: () => doAct("pat") }],
    bed: () => {
      const A = [];
      for (const [k, t] of [["tuck", "🛏 盖被子"], ["sleep", "🌙 我去睡啦"], ["night", "🌙 说晚安"], ["wake", "☀️ 我醒啦"], ["nudge", "🌙 催他睡觉"]]) if (actBtn(k)) A.push({ label: t, use: () => actBtn(k) && actBtn(k).click() });
      return A.length ? A : null;
    },
  });
  dispatchEvent(new CustomEvent("nest:social"));

  /* ------------------------------------------------------------ 网页推送（Zilong 的安卓 Chrome） */
  function idb() {
    return new Promise((ok, bad) => {
      const r = indexedDB.open("nest", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("kv");
      r.onsuccess = () => ok(r.result); r.onerror = () => bad(r.error);
    });
  }
  async function idbSet(k, v) { const d = await idb(); return new Promise((ok) => { const x = d.transaction("kv", "readwrite"); x.objectStore("kv").put(v, k); x.oncomplete = ok; x.onerror = ok; }); }
  const vapidKey = () => { const s = (window.NEST_VAPID || "").replace(/-/g, "+").replace(/_/g, "/"); return Uint8Array.from(atob(s + "=".repeat((4 - s.length % 4) % 4)), (c) => c.charCodeAt(0)); };

  async function checkPush() {
    if (!("serviceWorker" in navigator) || !("PushManager" in window) || !window.NEST_VAPID) { pushState = "unsupported"; return; }
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      pushState = reg && (await reg.pushManager.getSubscription()) && Notification.permission === "granted" ? "on" : "off";
    } catch { pushState = "off"; }
  }
  async function enablePush() {
    try {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") { say("没拿到通知权限：在浏览器设置里允许这个网站发通知再试一次"); return; }
      const reg = await navigator.serviceWorker.register("sw.js");
      await navigator.serviceWorker.ready;
      const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: vapidKey() }));
      // 给 service worker 用：令牌、解纸条的密钥、从哪条开始算"新动态"
      await idbSet("token", await getToken());
      await idbSet("key", b64e(await crypto.subtle.exportKey("raw", await key())));
      await idbSet("lastId", lastId);
      await idbSet("herName", HER());
      const r = await fetch(API + "/subscribe", { method: "POST", headers: { authorization: "Bearer " + (await getToken()), "content-type": "application/json" }, body: JSON.stringify({ who: "me", sub: sub.toJSON() }) });
      if (!r.ok) throw new Error("subscribe " + r.status);
      pushState = "on"; render();
      say("通知开好了 🔔 马上发一条测试");
      pushTest();
    } catch (e) { say("开启通知失败：" + (e.message || e)); }
  }
  async function pushTest() {
    try {
      const r = await fetch(API + "/push-test", { method: "POST", headers: { authorization: "Bearer " + (await getToken()) } });
      const j = await r.json();
      say(j.sent ? "测试推送已发出，看看手机通知栏 📱" : "没有发出去：可能需要重新开启通知");
      if (!j.sent) { pushState = "off"; render(); }
    } catch { say("测试推送失败，网络好像不太好"); }
  }

  /* ------------------------------------------------------------ 星星金库 & 商店 */
  async function loadWallet() {
    try {
      const t = await getToken();
      const r = await fetch(API + "/wallet", { headers: { authorization: "Bearer " + t } });
      if (r.ok) wallet = await r.json();
    } catch {}
    applyWallet();
    renderWallet();
  }
  function level(earned) {
    let i = 0;
    while (i + 1 < LEVELS.length && earned >= LEVELS[i + 1][0]) i++;
    return { lv: i + 1, name: LEVELS[i][1], next: LEVELS[i + 1] ? LEVELS[i + 1][0] : null };
  }
  function applyWallet() {
    const R = window.NEST3D;
    if (!wallet || !R) return;
    const shown = Object.entries(wallet.shown || {}).filter(([, v]) => v).map(([k]) => k);
    R.setDecor && R.setDecor(shown.filter((k) => k !== "snow"));
    R.setSnow && R.setSnow(shown.includes("snow"));
    R.setLevel && R.setLevel(level(wallet.earned).lv);
    R.setBook && R.setBook(wallet.fishbook || {});
    R.setDecorPos && R.setDecorPos(wallet.pos || {});
    R.setOutfits && R.setOutfits(wallet.worn || {});
    R.setFarm && R.setFarm(wallet.farm);
  }
  function renderWallet() {
    if (!wallet) return;
    $("#stars").textContent = wallet.balance;
    if ($("#coins")) $("#coins").textContent = (window.NEST_LIFE && window.NEST_LIFE.state() && window.NEST_LIFE.state().coins != null ? window.NEST_LIFE.state().coins : wallet.coins ?? 0).toLocaleString();
    const L = level(wallet.earned);
    $("#level").textContent = `Lv.${L.lv} ${L.name}` + (L.next ? ` · 再攒 ${L.next - wallet.earned} 颗升级` : " · 满级");
    $("#earn").innerHTML = `<p><b>小岛的一天怎么玩</b></p><ol class="loop-how">
      <li>🎣 钓鱼、🌱 种菜（不限次数）。技能越高，越常出 🥈 银星、🥇 金星（卖 1.25 / 1.5 倍）</li>
      <li>🛠 放进工坊加工（腌菜、熏鱼、果酱，卖价翻两三倍），或者去 🏡 小屋做成菜</li>
      <li>📦 用不完的放进出货箱，每个整点收一次货换成 🪙 金币（急用钱可以 ⚡马上卖，八折）；节日那天多卖两三成</li>
      <li>🪙 金币买鱼竿、机器、种子，钱越滚越多</li>
      <li>🔨 把东西交给「小岛复兴」的心愿清单，修好温室、仓库、灯塔、旧桥，每修好一处都有长久的加成，岛上也会出现新建筑</li>
      <li>☕ 最后两个人一起盖海边咖啡馆，盖好以后每天都有进账</li></ol>
      <p><b>⭐ 星星</b>（买装饰、衣服、扭蛋）：交完一张心愿清单、盖好咖啡馆的一期、节日礼物、新菜谱、孵出宠物、帮岛民、出海回来、钓到史诗 / 传说鱼、每日喂食和留言都会给。</p>
      <p class="muted">最近入账：${(wallet.recent || []).slice(0, 5).map((x) => `${REASONS[x.item.split(":")[0]] || x.item} +${x.n}`).join(" · ") || "还没有"}</p>`;
    renderPanels();
  }
  function renderPanels() {
    if (!wallet) return;
    if (panel === "book") renderBook();
    if (panel === "gacha") renderGacha();
    if (panel === "farm") renderFarm();
    if (panel === "wardrobe") renderWardrobe();
    if (panel !== "shop") return;
    const owned = new Set(wallet.owned || []), shown = wallet.shown || {}, prices = wallet.prices || {};
    const ids = Object.keys(ITEMS).filter((k) => prices[k] != null && (!JP_ONLY.has(k) || owned.has(k)) && (!window.NEST3D || !window.NEST3D.hasDecor || k === "snow" || window.NEST3D.hasDecor(k)));
    ids.sort((a, b) => prices[a] - prices[b]);
    // 扭蛋得到的装饰也在这里摆 / 收
    for (const k of Object.keys(GACHA_ITEMS)) if (owned.has(k)) ids.unshift(k);
    for (const k of Object.keys(REVIVE_ITEMS)) if (owned.has(k)) ids.unshift(k); // v29 修好的建筑也能挪位置
    $("#shop").innerHTML = `<div class="row" style="grid-column: 1 / -1"><button class="bigbtn" data-act="arrange" style="font-size:14px;padding:8px 14px">🛋 布置小岛</button><span class="sub">把装饰拖到喜欢的位置</span></div>` + ids.map((k) => {
      const [name, emoji] = ITEMS[k] || GACHA_ITEMS[k] || REVIVE_ITEMS[k], price = prices[k];
      if (owned.has(k)) return `<button data-place="${k}" class="item owned ${shown[k] ? "on" : ""}"><span class="emo">${emoji}</span><b>${name}</b><small>${shown[k] ? "摆着 · 点一下收起" : "收着 · 点一下摆出来"}</small></button>`;
      const can = wallet.balance >= price;
      return `<button data-buy="${k}" class="item ${can ? "" : "poor"}"><span class="emo">${emoji}</span><b>${name}</b><small>⭐ ${price}</small></button>`;
    }).join("");
  }
  root.addEventListener("click", async (ev) => {
    const b = ev.target.closest("button[data-buy], button[data-place]");
    if (!b || posting) return;
    posting = true;
    try {
      if (b.dataset.buy) {
        const k = b.dataset.buy, [name, emoji] = ITEMS[k] || OUTFIT_INFO[k];
        const price = (wallet.prices || {})[k] ?? (wallet.outfits || {})[k];
        if (wallet && wallet.balance < price) { say(`星星不够哦，还差 ${price - wallet.balance} 颗 ⭐`); }
        else if (confirm(`用 ${price} 颗星星买「${name}」吗？`)) {
          await post({ kind: "buy", item: k });
          await loadWallet();
          say(`买到了${name} ${emoji}！`); burst();
        }
      } else {
        const k = b.dataset.place, on = !(wallet.shown || {})[k];
        await post({ kind: "place", item: k, n: on ? 1 : 0 });
        await loadWallet();
      }
    } catch (e) { say("没成功，网络好像不太好 😢"); }
    posting = false;
  });

  /* ------------------------------------------------------------ 扭蛋 */
  function renderGacha() {
    const R = wallet.gachaRules || { free: 1, price: 3, max: 6 }, used = (wallet.spins || {})[me] || 0;
    const owned = new Set(wallet.owned || []);
    const sub = used < R.free ? "今天还有 1 次免费" : used < R.max ? `再扭一次 ⭐${R.price}` : "今天扭完啦，明天再来";
    const list = Object.entries(GACHA_ITEMS).filter(([, v]) => R.xmas || !["xmas_tree", "reindeer", "gingerbread", "snow_family", "candy_lane"].includes(Object.keys(GACHA_ITEMS).find((k) => GACHA_ITEMS[k] === v)));
    $("#gacha").innerHTML = `<div class="row"><button class="bigbtn" data-act="spin" ${used >= R.max ? "disabled" : ""}>🎰 扭一次</button><span class="sub">${sub}</span></div>
      ${R.xmas ? `<p class="sub">🎄 圣诞季限定款上架中：圣诞树、小驯鹿、姜饼屋、雪人一家、拐杖糖小路</p>` : ""}
      <p class="sub">会扭到小岛限定装饰、种子包或星星袋；重复的装饰自动换成 2 颗星。</p>
      <div class="shop">${list.map(([k, [n, e, r]]) => {
        const id = Object.keys(GACHA_ITEMS).find((x) => GACHA_ITEMS[x][0] === n);
        return `<div class="item book ${owned.has(id) ? "" : "none"} r-${r === "epic" ? "epic" : r === "rare" ? "rare" : "common"}"><span class="emo">${owned.has(id) ? e : "❔"}</span><b>${owned.has(id) ? n : "？？？"}</b><small style="color:${RARITY[r][1]}">${RARITY[r][0]}</small></div>`;
      }).join("")}</div>`;
  }
  let spinningNow = false;
  async function spin() {
    if (spinningNow) return;
    const R = wallet.gachaRules || { free: 1, price: 3, max: 6 }, used = (wallet.spins || {})[me] || 0;
    let pay = false;
    if (used >= R.max) { say("今天扭完啦，明天再来 🎰"); return; }
    if (used >= R.free) {
      if (wallet.balance < R.price) { say(`再扭一次要 ${R.price} 颗星星，星星不够哦`); return; }
      if (!confirm(`今天的免费次数用完了，用 ${R.price} 颗星星再扭一次？`)) return;
      pay = true;
    }
    spinningNow = true;
    try {
      const r = await fetch(API + "/gacha", { method: "POST", headers: { authorization: "Bearer " + (await getToken()), "content-type": "application/json" }, body: JSON.stringify({ who: me, pay }) });
      const j = await r.json();
      if (!r.ok) { say("扭蛋机卡住了…（" + (j.error || r.status) + "）"); spinningNow = false; return; }
      sfx("pop");
      if (window.NEST3D && window.NEST3D.gachaSpin) await window.NEST3D.gachaSpin(j);
      else gachaCard(j);
    } catch { say("扭蛋机卡住了…网络好像不太好 😢"); }
    spinningNow = false;
    await loadWallet(); await poll();
  }
  function gachaCard(d) {
    const g = GACHA_ITEMS[d.prize];
    const rar = RARITY[d.rarity] || RARITY.common;
    let title, emo, extra = "";
    if (g) { title = g[0]; emo = g[1]; extra = d.dup ? `<p class="muted">已经有啦，换成 <b>+2 ⭐</b></p>` : `<p class="first">新装饰！在商店里可以摆出来 🛋</p>`; }
    else if (d.prize === "seeds") { title = "种子包"; emo = "🌱"; extra = `<p>${(d.seeds || []).map((x) => (CROP_INFO[x] || ["", "🌱"])[1] + " " + (CROP_INFO[x] || ["种子"])[0]).join(" · ")}</p><p class="sub">去菜地种下吧</p>`; }
    else { title = "星星袋"; emo = "⭐"; extra = `<p class="gain">+${d.stars} ⭐</p>`; }
    const card = document.createElement("div");
    card.className = "catch-card r-" + (d.rarity === "common" ? "common" : d.rarity);
    card.innerHTML = `<div class="cc-in"><small style="color:${rar[1]}">${"★".repeat({ common: 1, rare: 2, epic: 3 }[d.rarity] || 1)} ${rar[0]}</small><div class="cc-emo">${emo}</div><b>${title}</b>${extra}<button>收下</button></div>`;
    document.body.appendChild(card);
    sfx(d.rarity === "common" ? "pop" : "chime");
    if (d.rarity === "epic") { const p = headPos(); hearts(p.x, p.y, 30); }
    card.addEventListener("click", (e) => { if (e.target.tagName === "BUTTON" || e.target === card) card.remove(); });
    setTimeout(() => card.remove(), 9000);
  }
  addEventListener("nest:gacha-reveal", (ev) => gachaCard(ev.detail));

  /* ------------------------------------------------------------ 菜地 */
  const coinsNow = () => { const L = window.NEST_LIFE && window.NEST_LIFE.state(); return L && L.coins != null ? L.coins : (wallet && wallet.coins) || 0; };
  const seedCost = (F, c) => Math.round(c.seed * (F.seedCoin || 10) * (F.seedMul || 1)); // 种植 7 级的 8 折由后端结账时算
  function renderFarm() {
    const F = wallet.farm;
    if (!F) { $("#farm").innerHTML = `<p class="sub">菜地还没开张</p>`; return; }
    const cells = F.plots.map((p, i) => {
      if (!p) return `<div class="farm-cell"><span class="emo">🟫</span><small>空地</small><button data-farm="pick" data-plot="${i}">种点什么</button></div>`;
      const [n, e] = CROP_INFO[p.crop] || ["作物", "🌱"];
      const emo = p.ready ? e : p.watered === 0 ? "🌰" : "🌱";
      const btn = p.ready ? `<button data-farm="harvest" data-plot="${i}">🧺 收获</button>` : p.wateredToday ? `<small>今天浇过了</small>` : `<button data-farm="water" data-plot="${i}">💧 浇水</button>`;
      return `<div class="farm-cell ${p.ready ? "ready" : ""} ${p.wilted ? "wilted" : ""}"><span class="emo">${emo}</span><small>${n} · 💧${p.watered}/${p.need}${p.wilted ? " · 蔫了，快浇水" : ""}</small>${btn}</div>`;
    });
    const nEmpty = F.plots.filter((p) => !p).length;
    if (seedPickFor === "all" ? !nEmpty : F.plots[seedPickFor]) seedPickFor = null; // 选种子的时候对方先种上了
    let pick = "";
    if (seedPickFor != null) {
      const all = seedPickFor === "all";
      pick = `<p class="sub">${all ? `${nEmpty} 块空地都种：` : `在第 ${seedPickFor + 1} 块地种：`}</p><div class="seed-pick">` + Object.entries(F.crops).filter(([k, c]) => !c.season || F.xmas).map(([k, c]) => {
        const have = (F.seeds || {})[k] || 0, [n, e] = CROP_INFO[k] || [k, "🌱"];
        const inS = F.greenhouse || !F.inSeason || F.inSeason.includes(k), days = F.greenhouse ? Math.max(1, c.days - 1) : c.days + (inS ? 0 : 1);
        const cost = Math.max(0, (all ? nEmpty : 1) - have) * seedCost(F, c);
        return `<button data-farm="${all ? "plantall" : "plant"}" data-crop="${k}" data-plot="${all ? "" : seedPickFor}" class="${inS ? "in-season" : ""}">${e}<small>${n}${inS && !F.greenhouse ? " · 当季" : ""}</small><small>${[have ? `种子 ×${have}` : "", cost ? `🪙${cost}` : ""].filter(Boolean).join(" + ")} · ${days} 天</small></button>`;
      }).join("") + `</div>`;
    }
    const nReady = F.plots.filter((p) => p && p.ready).length, nDry = F.plots.filter((p) => p && !p.ready && !p.wateredToday).length;
    const bulk = `<div class="row farm-bulk">${nReady ? `<button class="bigbtn" data-farm="harvestall">🧺 全部收获 ×${nReady}</button>` : ""}${nDry ? `<button class="bigbtn alt" data-farm="waterall">💧 全部浇水 ×${nDry}</button>` : ""}${nEmpty > 1 ? `<button class="bigbtn alt" data-farm="pickall">🌱 空地全种 ×${nEmpty}</button>` : ""}</div>${seedPickFor === "all" ? pick : ""}`;
    // v70：9 块以上分成两块菜地显示（和岛上一样），选种子的那排就在要种的那块下面
    const grids = [];
    for (let i = 0; i < cells.length; i += 9) grids.push((cells.length > 9 ? `<h4>${i ? "右边" : "左边"}的菜地</h4>` : "") + `<div class="farm-grid">${cells.slice(i, i + 9).join("")}</div>` + (typeof seedPickFor === "number" && seedPickFor >= i && seedPickFor < i + 9 ? pick : ""));
    // 老后端没有 expand：按只有一档扩地显示
    const U = F.ups || {}, P = F.upPrices || {}, X = F.expand !== undefined ? F.expand : U.plots ? null : { what: "plots", price: P.plots, add: 3, to: 9 };
    const ups = `<h4>🛠 菜地升级</h4><div class="farm-ups">
      ${X ? `<button data-farm="upgrade" data-what="${X.what}" class="${coinsNow() >= X.price ? "" : "poor"}">🟫 扩地：再开 ${X.add} 块（${F.plots.length} → ${X.to}）<small>🪙 ${X.price}</small></button>` : `<span class="done">✅ 扩到头啦，一共 ${F.plots.length} 块地</span>`}
      ${U.sprinkler ? `<span class="done">✅ 洒水器在工作：每天自动浇水</span>` : `<button data-farm="upgrade" data-what="sprinkler" class="${coinsNow() >= P.sprinkler ? "" : "poor"}">💦 洒水器：每天自动浇水<small>🪙 ${P.sprinkler}</small></button>`}</div>`;
    const SE = { spring: "🌸 春", summer: "☀️ 夏", autumn: "🍁 秋", winter: "❄️ 冬" };
    $("#farm").innerHTML = `<p class="sub">${F.season ? `现在是<b>${SE[F.season]}天</b>，当季的作物长得快${F.greenhouse ? "（温室修好了：什么季节都一样，还少浇一天）" : "，不当季的要多浇一天"}。` : ""}每块地每天浇一次水，浇够天数就能收获（每块 ${F.harvestN || 3} 份起，种植技能越高收得越多、品质越好）。两天不浇会蔫，但不会死～</p>${bulk}${grids.join("")}${ups}`;
  }
  async function farmAct(act, plot, crop, what) {
    try {
      const r = await fetch(API + "/farm", { method: "POST", headers: { authorization: "Bearer " + (await getToken()), "content-type": "application/json" }, body: JSON.stringify({ who: me, act, plot, crop, what }) });
      const j = await r.json();
      if (!r.ok) { say({ "not enough stars": "星星不够哦", "not enough coins": `金币不够哦${j.need ? `，要 🪙${j.need}` : ""}`, "already watered today": "今天已经浇过啦", "not ready": "还没长好呢", "nothing to water": "今天都浇过啦", "already bought": "已经买过啦", "expand in order": "刚刚已经变了，再看一眼～" }[j.error] || "没成功：" + j.error); if (r.status === 409) loadWallet(); return; }
      const R = window.NEST3D;
      if (window.NEST_LIFE) window.NEST_LIFE.refresh(); // v27：种子 / 升级花的是金币（在 life 里）
      // v22：一次照顾所有地 / 升级
      if (act === "waterall") { R && R.farmWater && R.farmWater(j.plots[0]); say(`给 ${j.plots.length} 块地浇好水啦 💧`); sfx("chime"); }
      const qtxt = (q) => (q && (q[1] || q[2]) ? `（${q[1] ? "🥈" + q[1] : ""}${q[2] ? " 🥇" + q[2] : ""}）` : "");
      const uptxt = (u) => (u || []).map((x) => ` · 🌱 种植升到 ${x.lv} 级！`).join("");
      if (act === "harvestall") { j.plots.forEach((i, n) => setTimeout(() => R && R.farmHarvest && R.farmHarvest(i, "✨"), n * Math.min(250, 2200 / j.plots.length))); say(`收获了 ${Object.entries(j.got).map(([k, n]) => `${(CROP_INFO[k] || ["", "🌱"])[1]}×${n}${qtxt(j.q && j.q[k])}`).join(" ")} 放进背包 🎒${uptxt(j.ups)}`); burst(); window.NEST_LIFE && window.NEST_LIFE.refresh(); }
      if (act === "plantall") { seedPickFor = null; say(`种下了 ${j.plots.length} 块${(CROP_INFO[crop] || ["种子"])[0]} 🌱${j.paid ? `（花了 🪙${j.paid}）` : ""}`); sfx("pop"); }
      if (act === "upgrade") { say(/^plots/.test(what) ? "菜地又多了 3 块 🟫" : "洒水器装好啦，以后每天自动浇水 💦"); sfx("chime"); burst(); }
      if (act === "plant") { seedPickFor = null; say(`种下了${(CROP_INFO[crop] || ["种子"])[0]} 🌱`); sfx("pop"); }
      if (act === "water") { R && R.farmWater && R.farmWater(plot); say(`浇好水啦 💧（${j.watered}/${j.need}）`); sfx("chime"); }
      if (act === "harvest") { R && R.farmHarvest && R.farmHarvest(plot, (CROP_INFO[j.crop] || ["", "🌱"])[1]); say(`收获了${(CROP_INFO[j.crop] || ["菜"])[0]}！${j.got ? `×${j.got}${qtxt(j.q)} 放进背包 🎒` : ""}${uptxt(j.ups)}`); burst(); window.NEST_LIFE && window.NEST_LIFE.refresh(); }
      await loadWallet(); await poll();
    } catch { say("没成功，网络好像不太好 😢"); }
  }

  /* ------------------------------------------------------------ 衣橱（小猫） */
  function renderWardrobe() {
    const owned = new Set(wallet.owned || []), worn = wallet.worn || {}, prices = wallet.outfits || {};
    $("#wardrobe").innerHTML = `<p class="sub">给${me === "her" ? "你的" : HER() + "的"}小猫换衣服：帽子、眼镜、围巾各能戴一件。${isXmasSeason() ? "圣诞季没戴帽子会自动戴上圣诞帽 🎅" : ""}</p><div class="shop">` +
      Object.keys(OUTFIT_INFO).filter((k) => prices[k] != null).map((k) => {
        const [n, e] = OUTFIT_INFO[k];
        if (owned.has(k)) return `<button data-wear="${k}" class="item owned ${worn[k] ? "on" : ""}"><span class="emo">${e}</span><b>${n}</b><small>${worn[k] ? "戴着 · 点一下摘掉" : "点一下戴上"}</small></button>`;
        return `<button data-buy="${k}" class="item ${wallet.balance >= prices[k] ? "" : "poor"}"><span class="emo">${e}</span><b>${n}</b><small>⭐ ${prices[k]}</small></button>`;
      }).join("") + `</div>`;
  }

  /* ------------------------------------------------------------ 每日一问 */
  async function loadQA() {
    try {
      const r = await fetch(API + "/qa", { headers: { authorization: "Bearer " + (await getToken()) } });
      if (r.ok) qaData = await r.json();
    } catch {}
    renderQA();
  }
  async function renderQA() {
    if (!qaData) { $("#qa").innerHTML = `<p class="sub">加载中…</p>`; return; }
    const other = me === "her" ? "me" : "her", otherName = me === "her" ? "他" : HER();
    const today = qaData.days.find((d) => d.day === qaData.today) || { question: "", answers: [] };
    const mine = today.answers.find((a) => a.who === me), theirs = today.answers.find((a) => a.who === other);
    let body = `<p class="qa-q">📝 ${esc(today.question)}</p>`;
    if (!mine) {
      body += `<form class="qa-form" id="qa-form"><textarea maxlength="300" rows="3" placeholder="写下你的回答（只有你们俩看得到）"></textarea><div class="row" style="margin-top:6px"><button class="bigbtn" type="submit" style="font-size:14px;padding:8px 16px">提交</button>
        <span class="sub">${theirs ? `${otherName}已经答了，你答完就能看到 👀` : "两个人都答完才能看到对方的答案"}</span></div></form>`;
    } else {
      body += `<div class="qa-a"><b>我</b>${esc(await open(mine.box))}</div>`;
      body += theirs ? `<div class="qa-a"><b>${otherName}</b>${esc(await open(theirs.box))}</div>` : `<p class="sub">等${otherName}来答～ 两个人都答完，小岛 +2 ⭐</p>`;
    }
    const past = qaData.days.filter((d) => d.day !== qaData.today && d.answers.length);
    if (past.length) {
      const rows = await Promise.all(past.map(async (d) => {
        const m = d.answers.find((a) => a.who === me), t = d.answers.find((a) => a.who === other);
        const ans = m ? `${m ? `<div class="qa-a"><b>我</b>${esc(await open(m.box))}</div>` : ""}${t ? `<div class="qa-a"><b>${otherName}</b>${esc(await open(t.box))}</div>` : ""}` : `<p class="sub">这天你没答，看不到${otherName}的答案</p>`;
        return `<details><summary>${d.day.slice(5)} · ${esc(d.question)}</summary>${ans}</details>`;
      }));
      body += `<div class="qa-hist"><p class="sub">以前的问答</p>${rows.join("")}</div>`;
    }
    $("#qa").innerHTML = body;
  }
  root.addEventListener("submit", async (ev) => {
    if (ev.target.id !== "qa-form") return;
    ev.preventDefault();
    const ta = ev.target.querySelector("textarea"), text = ta.value.trim();
    if (!text || !qaData) return;
    try { await post({ kind: "answer", item: qaData.today, box: await seal(text) }); say("回答好啦 📝"); sfx("chime"); await loadQA(); loadWallet(); }
    catch { say("没提交上，网络好像不太好 😢"); }
  });

  /* ------------------------------------------------------------ 面板里的按钮：扭蛋 / 菜地 / 衣橱 / 布置 */
  root.addEventListener("click", async (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    if (b.dataset.act === "spin") { spin(); return; }
    if (b.dataset.act === "arrange") { startArrange(); return; }
    if (b.dataset.farm) {
      const plot = +b.dataset.plot;
      if (b.dataset.farm === "pick") { seedPickFor = seedPickFor === plot ? null : plot; renderFarm(); return; }
      if (b.dataset.farm === "pickall") { seedPickFor = seedPickFor === "all" ? null : "all"; renderFarm(); return; }
      if (b.dataset.farm === "plantall") { await farmAct("plantall", undefined, b.dataset.crop); return; }
      if (["waterall", "harvestall"].includes(b.dataset.farm)) { await farmAct(b.dataset.farm); return; }
      if (b.dataset.farm === "upgrade") { const P = (wallet.farm && wallet.farm.upPrices) || {}; if (!confirm(`花 🪙${P[b.dataset.what]} 金币买${/^plots/.test(b.dataset.what) ? "扩地（再开 3 块）" : "洒水器（每天自动浇水）"}？`)) return; await farmAct("upgrade", undefined, undefined, b.dataset.what); return; }
      farmAct(b.dataset.farm, plot, b.dataset.crop);
      return;
    }
    if (b.dataset.wear) {
      const k = b.dataset.wear, on = !(wallet.worn || {})[k];
      try { await post({ kind: "wear", item: k, n: on ? 1 : 0 }); await loadWallet(); sfx("pop"); } catch { say("没换上，网络好像不太好 😢"); }
    }
  });

  /* ------------------------------------------------------------ 布置模式 */
  function startArrange() {
    const R = window.NEST3D;
    if (!R || !R.editStart) return;
    R.editStart();
    $("#edit-bar").hidden = false;
    document.getElementById("scene").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  addEventListener("nest:edit-select", (ev) => {
    const id = ev.detail.item;
    $("#edit-hint").textContent = id ? `${(ITEMS[id] || GACHA_ITEMS[id] || ["装饰"])[0]}：拖到想放的地方` : "点一件装饰，拖到想放的地方";
  });
  $("#edit-bar").addEventListener("click", async (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    const R = window.NEST3D;
    if (b.dataset.edit === "rotate") { R.editRotate(); return; }
    const changed = R.editStop();
    $("#edit-bar").hidden = true;
    if (b.dataset.edit === "cancel") { R.setDecorPos(wallet.pos || {}); return; }
    const ids = Object.keys(changed);
    if (!ids.length) return;
    try { for (const id of ids) await api("POST", { who: me, kind: "move", item: id, n: changed[id] }); say("摆好啦 🛋"); await loadWallet(); }
    catch { say("没保存上，网络好像不太好 😢"); }
  });

  /* ------------------------------------------------------------ 两座城市的天气 / 时间 + 圣诞季 */
  async function loadWorld() {
    try {
      const r = await fetch(API + "/world", { headers: { authorization: "Bearer " + (await getToken()) } });
      if (r.ok) worldInfo = await r.json();
    } catch {}
    syncWorld();
  }
  function syncWorld() {
    const R = window.NEST3D;
    if (!R || !me) return;
    R.setXmas && R.setXmas(isXmasSeason());
    if (!worldInfo || !R.setWorld) return;
    const other = me === "her" ? "me" : "her";
    const otherOnline = isOnline(other);
    R.setWorld({ mine: worldInfo[me], theirs: worldInfo[other], theirName: me === "her" ? "他" : HER(), bothOnline: !!otherOnline });
  }
  addEventListener("nest:tap", (ev) => {
    if (ev.detail.what === "gacha") { if (panel !== "gacha") openPanel("gacha"); say("扭蛋机：每天免费扭一次 🎰"); }
    if (ev.detail.what === "farm") { if (panel !== "farm") openPanel("farm"); say("菜地：记得每天浇水 💧"); }
    if (ev.detail.what === "xmas") { say(["圣诞快乐 🎄", "Merry Christmas ✨", "今年的圣诞树亮啦 🎄"][Math.floor(Math.random() * 3)]); hearts(ev.detail.x, ev.detail.y, 8); }
  });

  /* ------------------------------------------------------------ 小游戏：岛上藏宝 / 钓鱼大赛 / 默契大考验 / 愿望券 */
  let games = null, gameTab = "derby", huntMode = null, huntPick = null, quizDraft = null, derbyBusy = false, gamesSeen = null;
  const otherOf = (w) => (w === "me" ? "her" : "me");
  const otherName = () => (me === "her" ? "他" : HER());
  const BAND = { hot: ["🔥", "超烫"], warm: ["♨️", "有点暖"], cool: ["🌬", "有点凉"], cold: ["❄️", "好冷"], found: ["💰", "挖到了"] };
  const SRC = { hunt: "岛上藏宝", derby: "钓鱼大赛", rps: "石头剪刀布" };
  async function gamesApi(body) {
    const r = await fetch(API + "/games", { method: "POST", headers: { authorization: "Bearer " + (await getToken()), "content-type": "application/json" }, body: JSON.stringify({ who: me, ...body }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || "api " + r.status);
    return j;
  }
  async function loadGames() {
    if (!me || !API) return;
    try {
      const r = await fetch(API + "/games?who=" + me, { headers: { authorization: "Bearer " + (await getToken()) } });
      if (!r.ok) return;
      const prev = games;
      games = await r.json();
      gamesDiff(prev, games); // 不等动画：数据先刷新，对方的挖坑 / 开宝箱在后台演
    } catch {}
    syncGames3d();
    if (panel === "games") renderGames();
    renderHuntBar();
    syncDerbyBar();
  }
  function syncGames3d() {
    const R = window.NEST3D;
    if (R && R.setKing) { const d = games && games.derby; R.setKing(d && d.status === "live" ? d.king : null); }
    if (R && R.setGames && games) R.setGames(games, me, { me: "Zilong", her: HER() });
  }
  // 对方的新动作：在我这边演出来（挖坑、钓鱼）
  function gamesDiff(prev, cur) {
    const R = window.NEST3D;
    if (!prev || !R) return;
    const ph = prev.hunt, ch = cur.hunt;
    if (ch && ph && ch.id === ph.id) {
      const fresh = ch.digs.slice(ph.digs.length);
      const digger = otherOf(ch.hider);
      if (digger !== me && fresh.length && R.remoteDigs) {
        const last = fresh[fresh.length - 1];
        say(`${whoName(digger)}挖了一铲：${BAND[last.band][0]} ${BAND[last.band][1]}`);
        const end = ch.status !== "live" && ch.x != null ? { found: ch.status === "found", x: ch.x, z: ch.z } : null;
        R.remoteDigs(digger, fresh, end).then(() => {
          syncGames3d();
          if (end && end.found) say(`💰 ${whoName(digger)}挖到了你藏的宝藏！愿望券归${whoName(digger)}`);
          if (end && !end.found) say(`🗺 ${whoName(digger)}没找到！宝藏还在你手里，愿望券归你`);
        });
      }
    }
    const pd = prev.derby, cd = cur.derby;
    if (cd && pd && cd.id === pd.id && pd.status === "live" && cd.status === "done") derbyOver(cd);
    const pr = prev.rps, cr = cur.rps;
    if (cr && (!pr || pr.id !== cr.id || cr.rounds.length > pr.rounds.length)) playRounds(cr, pr && pr.id === cr.id ? pr.rounds.length : 0);
    const pq = prev.quiz, cq = cur.quiz;
    if (cq && pq && cq.day === pq.day && !pq.result && cq.result) { say(`💞 默契考验揭晓：${cq.result.score}/10`); sfx("chime"); if (panel !== "games") burst(); }
  }
  function derbyOver(d) {
    const R = window.NEST3D;
    const a = d.p.me.total, b = d.p.her.total;
    const msg = !d.winner ? `🎣 钓鱼大赛平局！${a} : ${b}` : `🏆 ${whoName(d.winner)}赢了钓鱼大赛！${Math.max(a, b)} : ${Math.min(a, b)}，拿到一张愿望券`;
    setTimeout(() => { say(msg); sfx("chime"); if (d.winner === me) burst(); }, 3000); // 等最后一竿的提示先说完
    setTimeout(() => { if (R && R.leaveDock) { R.leaveDock("me"); R.leaveDock("her"); } }, 3500);
  }

  function renderGames() {
    const el = $("#games");
    if (!el) return;
    if (!games) { el.innerHTML = `<p class="sub">加载中…</p>`; loadGames(); return; }
    // v21：猜拳下线；藏宝和默契一题合成「小游戏」
    const tabs = [["derby", "🎣 钓鱼大赛"], ["mini", "🎲 小游戏"], ["wish", "🎟 愿望券"]];
    if (!tabs.some(([k]) => k === gameTab)) gameTab = gameTab === "hunt" || gameTab === "quiz" ? "mini" : "derby";
    const todo = (games.wishes || []).filter((w) => (w.who === me && !w.wish) || (w.wish && !w.done && w.who !== me)).length;
    el.innerHTML = `<div class="gtabs">${tabs.map(([k, t]) => `<button type="button" data-gtab="${k}" class="${gameTab === k ? "on" : ""}">${t}${k === "wish" && todo ? `<i class="dot">${todo}</i>` : ""}</button>`).join("")}</div><div id="gbody"></div>`;
    if (gameTab === "mini") { $("#gbody").innerHTML = `<div id="g-hunt"></div><h3 class="gsec">💞 默契一题</h3><div id="g-quiz"></div>`; renderHunt(); renderQuiz(); }
    else ({ derby: renderDerby, wish: renderWish })[gameTab]();
  }

  // ---------------- 石头剪刀布（三局两胜）
  const HAND = [["✊", "石头"], ["✌️", "剪刀"], ["✋", "布"]];
  const rpsShown = new Set(); // 已经演过的局（id:序号），避免自己出拳的回包和轮询各演一遍
  let rpsQueue = Promise.resolve(), rpsBusy = false;
  function renderRps() {
    const m = games.rps, el = $("#gbody"), on = otherName();
    const live = m && m.status === "live";
    let s = "";
    if (!live) {
      if (m && m.status === "done") s += `<p class="gres">上一局：${m.wins[me]} : ${m.wins[otherOf(me)]} · ${m.winner ? (m.winner === me ? "🏆 我赢了" : `${on}赢了`) : "平局"}${m.stake === "wish" && m.winner ? " · 愿望券归" + whoName(m.winner) : ""}</p>`;
      if (m && m.status === "expired") s += `<p class="sub">上一局超过 12 小时没打完，作废了</p>`;
      s += `<p class="sub">三局两胜，两个人都出完拳才揭晓（出拳交给服务器保管，谁也偷看不到）。赢的人走过去敲输的人一下 🔨，每天第一局打完小岛 +1 ⭐。</p>
        <div class="row"><button class="bigbtn" data-rps="challenge" data-stake="none">✊ 约${on}猜拳</button><button class="bigbtn alt" data-rps="challenge" data-stake="wish">🎟 押一张愿望券</button></div>`;
    } else {
      const mine = m.myPick, theirsPicked = m.picked[otherOf(me)];
      s += `<div class="rps-score"><span>我</span><b>${m.wins[me]}</b><i>:</i><b>${m.wins[otherOf(me)]}</b><span>${on}</span></div>
        <p class="sub" style="text-align:center">第 ${m.rounds.length + 1} 局${m.stake === "wish" ? " · 🎟 押了愿望券" : ""} · ${theirsPicked ? `${on}已经出好了 🤫` : isOnline(otherOf(me)) ? `${on}还在想…` : `等${on}上线出拳`}</p>
        <div class="rps-hands">${HAND.map(([e, n], i) => `<button type="button" data-rps="pick" data-r="${i}" class="${mine === i ? "on" : ""}" ${mine != null || rpsBusy ? "disabled" : ""}><span>${e}</span><small>${n}</small></button>`).join("")}</div>
        ${mine != null ? `<p class="gres" style="text-align:center">出了${HAND[mine][1]} ${HAND[mine][0]}，等${on}…</p>` : ""}
        <div class="row" style="justify-content:center"><button class="mini-btn" data-rps="quit">认输</button></div>`;
      if (m.rounds.length) s += `<div class="ghist">${m.rounds.map((r, i) => `<div>第 ${i + 1} 局：我 ${HAND[r[me]][0]} vs ${HAND[r[otherOf(me)]][0]} ${on} · ${r.w ? (r.w === me ? "我赢" : on + "赢") : "平"}</div>`).join("")}</div>`;
    }
    const hist = (games.rpsHist || []).slice(-5).reverse();
    if (hist.length) s += `<div class="ghist"><p class="sub">最近几局（Zilong : ${HER()}）</p>${hist.map((x) => `<div>${new Date(x.id).toLocaleDateString()} · ${x.wins.me} : ${x.wins.her} · ${x.winner ? "🏆 " + whoName(x.winner) : "平局"}${x.stake === "wish" ? " 🎟" : ""}</div>`).join("")}</div>`;
    el.innerHTML = s;
  }
  // 依次演新揭晓的几局：头顶亮手势 → 说结果 → 打完了就让赢的人去敲一下
  function playRounds(m, from) {
    const R = window.NEST3D;
    for (let i = from; i < m.rounds.length; i++) {
      const key = m.id + ":" + i;
      if (rpsShown.has(key)) continue;
      rpsShown.add(key);
      const r = m.rounds[i], last = i === m.rounds.length - 1;
      rpsQueue = rpsQueue.then(async () => {
        const shown = R && R.rpsReveal ? R.rpsReveal(r) : Promise.resolve();
        await new Promise((res) => setTimeout(res, 1300)); // 手势亮出来的那一刻再说结果
        const msg = `${whoName("me")} ${HAND[r.me][0]} vs ${HAND[r.her][0]} ${whoName("her")}：${r.w ? (r.w === me ? "我赢了这局！" : whoName(r.w) + "赢了这局") : "平局，再来一次"}`;
        say(msg); sfx(r.w === me ? "chime" : "pop");
        await shown;
        if (last && m.status === "done") {
          await new Promise((res) => setTimeout(res, 900));
          const sc = `${m.wins[me]}:${m.wins[otherOf(me)]}`;
          say(!m.winner ? "打平了 🤝" : m.winner === me ? `🏆 我赢了！${sc}${m.stake === "wish" ? " · 愿望券到手 🎟" : ""}` : `${whoName(m.winner)}赢了 ${m.wins[m.winner]}:${m.wins[me]}${m.stake === "wish" ? ` · 愿望券归${whoName(m.winner)}` : ""}，准备挨敲 🔨`);
          if (m.winner === me) burst();
          if (m.winner && R && R.play) await R.play("bonk", m.winner);
          loadWallet();
        }
      });
    }
  }
  async function rpsPick(r) {
    if (rpsBusy) return;
    rpsBusy = true;
    try {
      const res = await gamesApi({ game: "rps", op: "pick", r });
      games.rps = res.rps;
      sfx("pop");
      if (res.round) playRounds(res.rps, res.rps.rounds.length - 1);
    } catch (e) { say("没出上拳（" + e.message + "）"); }
    rpsBusy = false;
    renderGames();
  }

  // ---------------- 岛上藏宝
  function renderHunt() {
    const h = games.hunt, el = $("#g-hunt") || $("#gbody");
    const live = h && h.status === "live";
    let s = "";
    if (!live) {
      if (h && h.status !== "cancel" && (h.status === "found" || h.status === "lost")) {
        const seeker = otherOf(h.hider);
        s += `<p class="gres">${h.status === "found" ? `💰 ${whoName(seeker)}用了 ${h.digs.length} 铲挖到了${whoName(h.hider)}藏的宝藏` : `🗺 ${whoName(seeker)}挖了 ${h.max} 铲也没找到，宝藏归${whoName(h.hider)}`}</p>`;
        const miss = h.status === "lost" ? nearestMiss(h) : null;
        if (miss) s += `<p class="sub">宝藏在地图上的 <b style="color:#ff2f6d">✕</b> 那里（小岛上有一根金色光柱）。离得最近的是第 ${miss.n} 铲，只差大约 ${miss.steps} 步。</p>`;
        s += huntMap(h);
        if (h.x != null && window.NEST3D && window.NEST3D.huntLook) s += `<div class="row"><button class="mini-btn" data-hunt="look">📍 在小岛上看看藏在哪</button></div>`;
      }
      s += `<p class="sub">一个人把宝箱埋在小岛上（高台、沙滩、码头都行），另一个人来挖：每一铲都会告诉你离宝藏有多近（🔥 超烫 / ♨️ 有点暖 / 🌬 有点凉 / ❄️ 好冷），挖到第 3、6 铲还有提示。一共 10 铲。<br>挖到了：挖宝的人赢一张愿望券；10 铲都没挖到：藏宝的人赢。两种结果小岛都有星星。</p>
        <div class="row"><button class="bigbtn" data-hunt="hide">🗺 藏一个宝藏给${otherName()}</button></div>`;
    } else if (h.hider === me) {
      s += `<p class="gres">宝藏藏好啦，等${otherName()}来挖 👀（已经挖了 ${h.digs.length}/${h.max} 铲）</p>${digList(h)}${huntMap(h)}`;
      s += h.digs.length ? `` : `<div class="row"><button class="mini-btn" data-hunt="cancel">不藏了</button></div>`;
    } else {
      s += `<p class="gres">${otherName()}在小岛上藏了一个宝藏！还剩 <b>${h.max - h.digs.length}</b> 铲</p>${digList(h)}${h.digs.length ? huntMap(h) : ""}
        <div class="row"><button class="bigbtn" data-hunt="seek">⛏ ${huntMode === "seek" ? "正在挖宝…" : "开始挖宝"}</button></div>`;
    }
    const hist = (games.huntHist || []).slice(-5).reverse();
    if (hist.length) s += `<div class="ghist"><p class="sub">最近几局</p>${hist.map((x) => `<div>${new Date(x.id).toLocaleDateString()} · ${whoName(x.hider)}藏 · ${x.found ? `${x.digs} 铲挖到` : "没挖到"} · 🎟 ${whoName(x.winner)}</div>`).join("")}</div>`;
    el.innerHTML = s;
  }
  function digList(h) {
    if (!h.digs.length && !h.hints.length) return "";
    return `<div class="digs">${h.digs.map((d, i) => `<span class="dig b-${d.band}">${i + 1}. ${BAND[d.band][0]} ${BAND[d.band][1]}</span>`).join("")}</div>${h.hints.map((t) => `<p class="ghint">💡 ${esc(t)}</p>`).join("")}`;
  }
  // 俯视小地图：岛的轮廓 + 地标 + 挖过的坑（按冷热上色、标序号）+ 宝藏位置（藏的人一直看得到；结束后大家都看得到）
  // 下面 = 小岛正面（码头那边），和默认镜头一致
  const MAP_K = 1.55; // v26 扩岛 / v49 再扩（和 island3d.js 的 ISLE_K 一致）
  const MAP_MARKS = [["🌳", 1.95, -1.25], ["🛏", -1.55, -0.85], ["🌊", -1.25, -3.2], ["🪵", 0.62, 3.3], ["🎰", 2.95, 1.75]].map(([e, x, z]) => [e, x * MAP_K, z * MAP_K]);
  const BAND_COL = { hot: "#ef5a3c", warm: "#f2a531", cool: "#5aa0e6", cold: "#5468c4", found: "#e0b000" };
  function huntMap(h) {
    const M = window.NEST3D && window.NEST3D.mapInfo;
    if (!M || !h) return "";
    const pts = (a) => a.map(([x, z]) => `${x.toFixed(2)},${z.toFixed(2)}`).join(" ");
    const showX = h.x != null;
    let s = `<svg class="hmap" viewBox="${-6 * MAP_K} ${-7.9 * MAP_K} ${12 * MAP_K} ${13.8 * MAP_K}" role="img" aria-label="小岛地图">`;
    s += `<polygon points="${pts(M.COAST)}" fill="#f6e0ab" stroke="#e4c88a" stroke-width=".08"/>`;
    s += `<polygon points="${pts(M.MEADOW)}" fill="#a6dc84"/><polygon points="${pts(M.UPPER)}" fill="#7fc46a" stroke="#b08a6e" stroke-width=".12"/>`;
    s += `<polyline points="${pts(M.RIVER)}" fill="none" stroke="#7cc8f0" stroke-width=".32" stroke-linecap="round"/>`;
    for (const [e, x, z] of [...MAP_MARKS, ["🏡", M.HOME.x, M.HOME.z]]) s += `<text x="${x}" y="${z}" font-size=".72" text-anchor="middle" dominant-baseline="central" opacity=".85">${e}</text>`;
    h.digs.forEach((d, i) => {
      s += `<circle cx="${d.x}" cy="${d.z}" r=".3" fill="${BAND_COL[d.band] || "#999"}" stroke="#fff" stroke-width=".07"/>`;
      s += `<text x="${d.x}" y="${d.z + 0.02}" font-size=".34" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="central">${i + 1}</text>`;
    });
    if (showX) {
      s += `<circle cx="${h.x}" cy="${h.z}" r=".55" fill="none" stroke="#ff4f8b" stroke-width=".1" stroke-dasharray=".18 .12"><animate attributeName="r" values=".45;.7;.45" dur="1.6s" repeatCount="indefinite"/></circle>`;
      s += `<path d="M${h.x - 0.28} ${h.z - 0.28}L${h.x + 0.28} ${h.z + 0.28}M${h.x + 0.28} ${h.z - 0.28}L${h.x - 0.28} ${h.z + 0.28}" stroke="#ff2f6d" stroke-width=".16" stroke-linecap="round"/>`;
    }
    s += `<text x="0" y="${5.75 * MAP_K}" font-size=".5" fill="#8a7a6a" text-anchor="middle">⬇ 正面（码头这边）</text></svg>`;
    let legend = `<div class="hmap-legend"><span style="--c:${BAND_COL.hot}">超烫</span><span style="--c:${BAND_COL.warm}">有点暖</span><span style="--c:${BAND_COL.cool}">有点凉</span><span style="--c:${BAND_COL.cold}">好冷</span>${showX ? `<span class="x">✕ 宝藏</span>` : ""}</div>`;
    return `<div class="hmap-wrap">${s}${legend}</div>`;
  }
  // 没挖到时：最近的一铲差多少（和提示里的"步"一样，1 步 = 0.5）
  function nearestMiss(h) {
    if (h.x == null || !h.digs.length) return null;
    let best = Infinity, idx = 0;
    h.digs.forEach((d, i) => { const r = Math.hypot(d.x - h.x, d.z - h.z); if (r < best) { best = r; idx = i; } });
    return { steps: Math.max(1, Math.round(best / 0.5)), n: idx + 1 };
  }
  function renderHuntBar() {
    const bar = $("#game-bar");
    if (!bar) return;
    const h = games && games.hunt;
    if (huntMode === "seek" && !(h && h.status === "live" && h.hider !== me)) stopHunt();
    if (!huntMode) { bar.hidden = true; return; }
    bar.hidden = false;
    if (huntMode === "hide") {
      bar.innerHTML = huntPick
        ? `<span>藏在这里？可以留一张纸条放进宝箱：</span><input id="hunt-note" maxlength="120" placeholder="（可选）只有${otherName()}挖到才能看到"><button type="button" data-hunt="confirm" class="primary">✓ 藏好了</button><button type="button" data-hunt="stop">取消</button>`
        : `<span>点小岛的草地，选一个藏宝的地方 🗺</span><button type="button" data-hunt="stop">取消</button>`;
    } else {
      const left = h.max - h.digs.length, last = h.digs[h.digs.length - 1];
      bar.innerHTML = `<span>点草地挖一铲 ⛏ 还剩 <b>${left}</b> 铲${last ? ` · 上一铲：${BAND[last.band][0]} ${BAND[last.band][1]}` : ""}${h.hints.length ? `<br>💡 ${esc(h.hints[h.hints.length - 1])}` : ""}</span><button type="button" data-hunt="stop">先不挖了</button>`;
    }
  }
  function startHunt(mode) {
    const R = window.NEST3D;
    if (!R || !R.setTapMode) { say("3D 小岛还没加载好，等一下再试～"); return; }
    huntMode = mode; huntPick = null;
    R.setTapMode(mode === "hide" ? onHidePick : onSeekTap);
    document.getElementById("scene").scrollIntoView({ behavior: "smooth", block: "center" });
    renderHuntBar(); if (panel === "games") renderGames();
  }
  function stopHunt() {
    const R = window.NEST3D;
    huntMode = null; huntPick = null;
    if (R && R.setTapMode) R.setTapMode(null);
    if (R && R.previewHide) R.previewHide(null);
    syncGames3d();
    renderHuntBar();
  }
  function onHidePick(p) {
    huntPick = { x: Math.round(p.x * 100) / 100, z: Math.round(p.z * 100) / 100 };
    window.NEST3D.previewHide(huntPick);
    sfx("pop");
    renderHuntBar();
  }
  let digging = false;
  async function onSeekTap(p) {
    if (digging) return;
    const R = window.NEST3D, h = games && games.hunt;
    if (!h || h.status !== "live") { stopHunt(); return; }
    digging = true;
    const x = Math.round(p.x * 100) / 100, z = Math.round(p.z * 100) / 100;
    const req = gamesApi({ game: "hunt", op: "dig", x, z });
    try {
      const r = await R.localDig(me, x, z, req);
      if (r.error) { say("这一铲没挖下去（" + r.error + "）"); }
      else {
        sfx(r.band === "found" ? "chime" : "pop"); buzz(r.band === "hot" || r.band === "found" ? [30, 40, 30] : 20);
        if (r.hint) say("💡 " + r.hint);
        games.hunt = r.hunt;
        if (r.result) {
          stopHunt();
          if (r.result.found) {
            burst();
            const note = r.hunt.box ? await open(r.hunt.box) : null;
            say(`💰 挖到啦！用了 ${r.hunt.digs.length} 铲`);
            gameCard("💰", "挖到宝藏啦！", `用了 ${r.hunt.digs.length} 铲 · 小岛 +${r.result.stars} ⭐ · 你赢了一张愿望券 🎟`, note ? `宝箱里有${otherName()}的纸条：「${note}」` : "");
          } else say(`铲子用完了…宝藏归${otherName()}啦（小岛 +${r.result.stars} ⭐）`);
          await loadGames(); loadWallet();
        }
      }
    } finally { digging = false; renderHuntBar(); if (panel === "games") renderGames(); }
  }
  async function confirmHide() {
    if (!huntPick) return;
    const R = window.NEST3D, note = ($("#hunt-note") && $("#hunt-note").value.trim()) || "";
    const spot = huntPick;
    try {
      const r = await gamesApi({ game: "hunt", op: "hide", x: spot.x, z: spot.z, box: note ? await seal(note) : undefined });
      huntMode = null; huntPick = null;
      if (R && R.setTapMode) R.setTapMode(null);
      renderHuntBar();
      games.hunt = r.hunt;
      say(`藏好啦 🤫 等${otherName()}来挖`);
      if (R && R.buryChest) await R.buryChest(me, spot.x, spot.z);
      await loadGames();
    } catch (e) { say("没藏上（" + e.message + "）"); }
  }

  // ---------------- 钓鱼大赛 2.0（v17）：选钓点、挂鱼饵、收线小游戏、组合加分、放生、合作打鱼王
  const FISHN = (f) => (CATCH[f] || ["神秘的东西", "❓"]);
  const DD = () => window.NEST_DERBY || null;
  let derbySpot = "sea", derbyBait = null, derbyRules = false;
  function baitOptions(d) {
    const D = DD(), mine = d.p[me], out = [];
    if (!D) return out;
    if (mine.free && !mine.freeUsed) { const B = D.BAITS[mine.free]; out.push({ key: "free", emoji: B.emoji, label: `${B.name}`, sub: "这场送的", bait: mine.free }); }
    for (const [k, n] of Object.entries(D.bag())) {
      if (!k.startsWith("d:") || n <= 0) continue;
      const x = D.dish(k);
      if (!x || !x.bait) continue;
      out.push({ key: k, emoji: x.emoji, label: x.name, sub: `${D.BAITS[x.bait].emoji}${D.BAITS[x.bait].name} ×${n}`, bait: x.bait });
    }
    return out;
  }
  function kingCard(d) {
    const k = d.king;
    if (!k) return "";
    const f = FISHN(k.f), pct = k.max ? Math.round((k.hp / k.max) * 100) : 0;
    const st = k.landed ? `🏆 ${k.landed === me ? "你" : whoName(k.landed)}把鱼王钓上来了！${k.cm ? k.cm + " cm · " : ""}+120 分，小岛 +5 ⭐`
      : k.up ? `浮出水面了！下一竿就是它，谁先甩谁的 —— 收线会难一点`
      : `你们俩钓上来的分数都会打掉它的体力，打空它就浮上来${k.escapes ? `（已经挣脱 ${k.escapes} 次）` : ""}`;
    return `<div class="dking ${k.up && !k.landed ? "up" : ""}"><div class="khead"><span>👑 鱼王 · ${f[1]} ${f[0]}</span><span>${k.landed ? "已钓上" : `${k.hp} / ${k.max}`}</span></div>
      ${k.landed ? "" : `<div class="khp"><i style="width:${pct}%"></i></div>`}<small>${st}</small></div>`;
  }
  function comboGrid(p) {
    const D = DD();
    if (!D) return "";
    const got = new Set(p.combos || []), prog = p.prog || {};
    return `<div class="combos">${D.COMBOS.map((c) => {
      const [n, need] = prog[c.id] || [0, 1], g = got.has(c.id);
      return `<span class="${g ? "got" : need - n === 1 ? "near" : ""}" title="${esc(c.desc)}">${c.emoji} ${c.name} +${c.pts}<small>${g ? "✓ 达成" : `${Math.min(n, need)}/${need} · ${esc(c.desc)}`}</small></span>`;
    }).join("")}</div>`;
  }
  function derbyCanRelease(d) {
    const mine = d.p[me], last = mine.casts[mine.casts.length - 1];
    return d.status === "live" && last && last.f && mine.releases > 0 && Date.now() - last.ts < 5 * 60000 && !(d.king && d.king.up && !d.king.landed && false);
  }
  function renderDerby() {
    const d = games.derby, el = $("#gbody"), lucky = FISHN(games.lucky), D = DD();
    let s = `<p class="sub">今日幸运鱼：${lucky[1]} <b>${lucky[0]}</b>（比赛里分数 ×2，平时钓到也 +2 ⭐）</p>`;
    // v22 每周赛季：按北京时间的周一到周日数胜场
    const wk = (ts) => { const d0 = new Date(ts + 8 * 3600000); const dow = (d0.getUTCDay() + 6) % 7; return Math.floor((d0.getTime() - dow * 86400000) / (7 * 86400000)); };
    const H = games.derbyHist || [], thisW = wk(Date.now());
    const tally = (w) => H.filter((x) => wk(x.id) === w).reduce((a, x) => { if (x.winner) a[x.winner]++; return a; }, { me: 0, her: 0 });
    const t0 = tally(thisW), t1 = tally(thisW - 1), lastChamp = t1.me === t1.her ? null : t1.me > t1.her ? "me" : "her";
    const kings = H.filter((x) => x.king).reduce((a, x) => { a[x.king] = (a[x.king] || 0) + 1; return a; }, {});
    s += `<div class="dseason">🏆 本周赛季 <b>Zilong ${t0.me} : ${t0.her} ${HER()}</b>${lastChamp ? ` · 上周冠军：${whoName(lastChamp)} 👑` : ""}${Object.keys(kings).length ? ` · 钓上鱼王：${Object.entries(kings).map(([w, n]) => `${whoName(w)} ×${n}`).join("、")}` : ""}</div>`;
    if (!d || d.status !== "live") {
      if (d && d.status === "done") s += `<p class="gres">上一场：Zilong ${d.p.me.total} : ${d.p.her.total} ${HER()} · ${d.winner ? `🏆 ${whoName(d.winner)}赢了` : "平局"}${d.king && d.king.landed ? ` · 👑 鱼王被${whoName(d.king.landed)}钓上来了` : d.king ? " · 鱼王跑掉了" : ""}</p>`;
      s += `<p class="sub">每人 5 竿，24 小时内打完。可以在码头或水潭钓，挂上背包里的菜当鱼饵；咬钩后按住收线，鱼一直在绿条里就能钓上更大的。
        5 条鱼凑组合有加分；两个人一起把<b>鱼王</b>的体力打空，它浮上来以后谁钓上来谁 +120 分。<br>赢的人拿一张愿望券，奖杯在岛上摆 7 天；比完小岛 +3 ⭐。</p>
        <div class="row"><button class="bigbtn" data-derby="challenge">🎣 向${otherName()}发起钓鱼大赛</button></div>`;
    } else {
      const mine = d.p[me], theirs = d.p[otherOf(me)], left = d.max - mine.casts.length, kingUp = d.king && d.king.up && !d.king.landed;
      const dot = (c) => { if (!c) return `<i></i>`; if (!c.f) return `<i class="miss" title="${c.miss === "escape" ? "挣脱了" : "跑了"}">💨</i>`;
        const two = c.fish && c.fish.length > 1; return `<i class="hit${two ? " two" : ""}" title="${(c.fish || [c]).map((x) => FISHN(x.f)[0] + " " + (x.cm || "") + "cm").join(" + ")} · ${c.pts} 分">${(c.fish || [c]).map((x) => FISHN(x.f)[1]).join("")}</i>`; };
      const row = (who, p) => `<div class="drow"><b>${who === "her" ? "🐱" : "🦖"} ${who === me ? "我" : whoName(who)}</b><span class="dots">${Array.from({ length: d.max }, (_, i) => dot(p.casts[i])).join("")}</span>
        <b class="pts">${p.total}</b></div><div class="drow"><b></b><span class="sub2">钓到 ${p.base} 分${p.combos && p.combos.length ? ` · 组合 +${p.total - p.base - (p.kingPts || 0)}（${p.combos.map((id) => (D ? D.COMBOS.find((c) => c.id === id) : { emoji: "" }).emoji).join("")}）` : ""}${p.kingPts ? ` · 👑 +${p.kingPts}` : ""}</span></div>`;
      const baits = baitOptions(d);
      if (derbyBait && !baits.some((x) => x.key === derbyBait)) derbyBait = null;
      const cur = baits.find((x) => x.key === derbyBait);
      s += kingCard(d);
      s += `<div class="derby">${row(me, mine)}${row(otherOf(me), theirs)}
        <p class="dsec">📍 钓点</p><div class="chips">${[["sea", "🌊 码头"], ["pool", "🏞 水潭"]].map(([k, t]) => `<button type="button" data-derby="spot" data-v="${k}" class="${derbySpot === k ? "on" : ""}">${t}</button>`).join("")}</div>
        <p class="dsec">🪱 鱼饵 <small class="sub">${cur && D ? esc(D.BAITS[cur.bait].desc) : "背包里做好的菜可以当鱼饵（用一次少一份）"}</small></p>
        <div class="chips"><button type="button" data-derby="bait" data-v="" class="${!derbyBait ? "on" : ""}">不挂</button>${baits.map((x) => `<button type="button" data-derby="bait" data-v="${esc(x.key)}" class="${derbyBait === x.key ? "on" : ""}">${x.emoji} ${esc(x.label)} <small>${esc(x.sub)}</small></button>`).join("")}</div>
        <p class="dsec">🎯 我的组合</p>${comboGrid(mine)}</div>
        <p class="sub">还有 ${Math.max(0, Math.round((d.until - Date.now()) / 3600000))} 小时结束 · ${theirs.casts.length >= d.max ? `${otherName()}已经钓完了` : isOnline(otherOf(me)) ? `${otherName()}在线，一起钓吧！` : `等${otherName()}上线来钓`}</p>
        <div class="row">${left > 0 || kingUp ? `<button class="bigbtn" data-derby="cast" ${derbyBusy ? "disabled" : ""}>${kingUp ? "👑 去钓鱼王！" : `🎣 甩一竿（还剩 ${left}）`}</button>` : `<span class="gres">你钓完啦，等${otherName()}～</span>`}
        ${derbyCanRelease(d) ? `<button class="mini-btn" data-derby="release" ${derbyBusy ? "disabled" : ""}>🐟 放生上一条，竿数退回（剩 ${mine.releases} 次）</button>` : ""}
        <button class="mini-btn" data-derby="quit">认输</button></div>`;
    }
    const hist = (games.derbyHist || []).slice(-5).reverse();
    if (hist.length) s += `<div class="ghist"><p class="sub">战绩（Zilong : ${HER()}）</p>${hist.map((x) => `<div>${new Date(x.id).toLocaleDateString()} · ${x.me} : ${x.her} · ${x.winner ? "🏆 " + whoName(x.winner) : "平局"}${x.king ? " · 👑" + whoName(x.king) : ""}</div>`).join("")}</div>`;
    el.innerHTML = s;
    syncDerbyBar();
  }
  // 小岛上的大赛浮条：站在水边时不用滚到下面去点
  function syncDerbyBar() {
    let bar = $("#derby-bar");
    const d = games && games.derby, R = window.NEST3D;
    const live = d && d.status === "live", atDock = R && R.fishing && (R.fishing() || derbyBusy);
    if (!bar) {
      bar = document.createElement("div"); bar.className = "derby-bar"; bar.id = "derby-bar"; bar.hidden = true;
      $("#scene").appendChild(bar);
      bar.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || b.disabled) return; const k = b.dataset.db;
        if (k === "cast") derbyCast(); else if (k === "release") derbyRelease(); else if (k === "spot") { derbySpot = derbySpot === "sea" ? "pool" : "sea"; renderGamesSafe(); } else if (k === "panel") { openPanel("games"); gameTab = "derby"; renderGames(); $("#games").scrollIntoView({ behavior: "smooth", block: "center" }); } });
    }
    if (!live || !atDock || fishingNow) { bar.hidden = true; return; }
    const mine = d.p[me], left = d.max - mine.casts.length, kingUp = d.king && d.king.up && !d.king.landed;
    if (left <= 0 && !kingUp) { bar.hidden = true; return; }
    const D = DD(), bait = derbyBait && D ? (derbyBait === "free" ? D.BAITS[mine.free] : D.BAITS[(D.dish(derbyBait) || {}).bait]) : null;
    bar.hidden = false;
    bar.innerHTML = `<button type="button" data-db="spot">${derbySpot === "sea" ? "🌊 码头" : "🏞 水潭"}<small>点一下换</small></button>
      <button type="button" data-db="cast" class="${kingUp ? "king" : ""}" ${derbyBusy ? "disabled" : ""}>${kingUp ? "👑 钓鱼王" : "🎣 甩一竿"}<small>${derbyBusy ? "钓着呢…" : `${bait ? bait.emoji + " " + bait.name + " · " : ""}还剩 ${Math.max(0, left)}`}</small></button>
      ${derbyCanRelease(d) && !derbyBusy ? `<button type="button" data-db="release">🐟 放生<small>剩 ${mine.releases} 次</small></button>` : ""}
      <button type="button" data-db="panel">🎯<small>组合</small></button>`;
  }
  function renderGamesSafe() { if (panel === "games" && gameTab === "derby") renderGames(); else syncDerbyBar(); }
  async function derbyCast() {
    const R = window.NEST3D;
    if (derbyBusy) return;
    if (fishingNow) { say("鱼竿还在水里呢～"); return; }
    const sc = $("#scene").getBoundingClientRect();
    if (sc.top < -40 || sc.bottom > innerHeight + 40) $("#scene").scrollIntoView({ behavior: "smooth", block: "start" });
    derbyBusy = true; renderGamesSafe();
    const bait = derbyBait, spot = derbySpot;
    if (bait === "free") derbyBait = null;
    const request = async () => {
      const c = await gamesApi({ game: "derby", op: "cast", spot, bait: bait || undefined });
      if (c.king) { say("👑 鱼王来了！咬钩就快拉！"); sfx("chime"); }
      if (bait && bait !== "free" && DD()) DD().refreshBag();
      return { bite: c.bite, king: c.king, reel: async (react) => {
        const h = await gamesApi({ game: "derby", op: "hook", cid: c.cid, react });
        if (h.miss) { if (h.derby) games.derby = h.derby; return { catch: null, miss: h.miss, king: h.king, derby: true, who: me }; }
        const g = window.NEST_REEL ? await window.NEST_REEL.play({ diff: h.diff, sweet: h.sweet, quick: h.quick, n: h.n, king: h.king, rod: (() => { const st = (window.NEST_LIFE && window.NEST_LIFE.state()) || {}, t = st.tools || {}, xp = ((st.skill || {})[me] || {}).fish || 0; return (t.rod2 ? 0.1 : t.rod1 ? 0.05 : 0) + (xp >= 60 ? 0.03 : 0); })() }) : { ok: true, q: 0.6, perfect: false };
        const r = await gamesApi({ game: "derby", op: "land", cid: c.cid, ok: g.ok, q: g.q, perfect: g.perfect });
        games.derby = r.derby;
        if (r.king) return r.escaped ? { catch: null, miss: "king", king: true, derby: true, who: me } : { catch: r.landed.f, rarity: "legend", pts: r.landed.pts, cm: r.landed.cm, king: true, derby: true, who: me };
        const x = r.cast;
        if (r.surfaced) setTimeout(() => { say("👑 鱼王被打累了，浮出水面了！下一竿就是它"); sfx("chime"); }, 2600);
        return x.f ? { catch: x.f, rarity: x.rarity, pts: x.pts, cm: x.cm, lucky: x.lucky, quick: x.quick, perfect: x.perfect, fish: x.fish, derby: true, who: me } : { catch: null, miss: x.miss, derby: true, who: me };
      } };
    };
    try {
      const res = R && R.fish ? await R.fish(me, request, { derby: true, stay: true, local: true, spot }) : null;
      if (!res && R && R.fish) say("鱼竿还在水里呢～");
      else if (!res && !(R && R.fish)) { const c = await request(); await new Promise((r) => setTimeout(r, c.bite)); const x = await c.reel(600); derbyToast(x, me); }
      else if (res && res.error) say("没甩出去（" + res.error + "）");
    } catch (e) { say("鱼跑了…（" + (e.message || "网络好像不太好") + "）"); }
    derbyBusy = false;
    await loadGames(); loadWallet();
    syncDerbyBar();
    const d = games.derby;
    if (d && d.status === "live" && d.p[me].casts.length >= d.max && !(d.king && d.king.up && !d.king.landed) && R && R.leaveDock) setTimeout(() => R.leaveDock(me), 2500);
  }
  async function derbyRelease() {
    if (derbyBusy) return;
    derbyBusy = true;
    try {
      const r = await gamesApi({ game: "derby", op: "release" });
      games.derby = r.derby;
      const c = FISHN(r.released);
      say(`🐟 把${c[0]} ${c[1]}放回海里了，竿数退回来，再来一竿！`); sfx("pop");
    } catch (e) { say("放生不了（" + e.message + "）"); }
    derbyBusy = false;
    await loadGames();
  }
  function derbyToast(d, who) {
    const pre = who === me ? "" : whoName(who) + " ";
    if (!d.catch) { say(`${pre}${d.miss === "early" ? "拉早了，空竿 💨" : d.miss === "king" ? "👑 鱼王挣脱了！体力恢复了一点，再把它打累" : d.miss === "escape" ? "收线没收住，鱼挣脱了 💨" : "拉慢了，鱼跑了 💨"}`); return; }
    if (d.king) { const c = FISHN(d.catch); say(`👑 ${pre}钓上了鱼王 ${c[1]} ${c[0]}！${d.cm ? d.cm + " cm · " : ""}+${d.pts} 分，小岛 +5 ⭐`); burst(); return; }
    const list = d.fish && d.fish.length > 1 ? d.fish : [{ f: d.catch, cm: d.cm }];
    say(`${pre}${list.map((x) => `${FISHN(x.f)[1]} ${FISHN(x.f)[0]}${x.cm ? " " + x.cm + "cm" : ""}`).join(" + ")} · +${d.pts} 分${d.perfect ? " 🎯完美" : ""}${d.quick ? " ⚡快手" : ""}${d.lucky ? " 🍀幸运鱼 ×2" : ""}`);
  }
  addEventListener("nest:derbydata", () => { if (games && panel === "games" && gameTab === "derby") renderGames(); });

  // ---------------- 默契大考验
  function renderQuiz() {
    const q = games.quiz, el = $("#g-quiz") || $("#gbody"), on = otherName();
    const N = q.questions.length, FULL = N * 2, blank = () => Array.from({ length: N }, () => null);
    let s = `<p class="sub">每天一道题：先选<b>你自己</b>的答案，再猜<b>${on}</b>会选什么。两个人都答了才揭晓，猜中 +1 默契。累计默契 <b>${q.total}</b>（${q.rounds} 天）</p>`;
    if (!q.mine) {
      quizDraft ||= { self: blank(), guess: blank(), day: q.day };
      if (quizDraft.day !== q.day || quizDraft.self.length !== N) quizDraft = { self: blank(), guess: blank(), day: q.day };
      s += q.questions.map((it, i) => `<div class="qz"><p class="qa-q">${i + 1}. ${esc(it.q)}</p>
        <div class="qrow"><small>我选</small>${it.opts.map((o, j) => `<button type="button" data-qz="self" data-i="${i}" data-j="${j}" class="${quizDraft.self[i] === j ? "on" : ""}">${esc(o)}</button>`).join("")}</div>
        <div class="qrow"><small>猜${on}</small>${it.opts.map((o, j) => `<button type="button" data-qz="guess" data-i="${i}" data-j="${j}" class="${quizDraft.guess[i] === j ? "on g" : ""}">${esc(o)}</button>`).join("")}</div></div>`).join("");
      const done = quizDraft.self.every((x) => x != null) && quizDraft.guess.every((x) => x != null);
      s += `<div class="row"><button class="bigbtn" data-qz="submit" ${done ? "" : "disabled"}>交卷 💞</button><span class="sub">${q.theirsDone ? `${on}已经交卷了，就等你 👀` : `${on}还没交卷`}</span></div>`;
    } else if (!q.result) {
      s += `<p class="gres">交卷啦！等${on}交卷就揭晓 ⏳</p>`;
    } else {
      const r = q.result, mine = q.mine, theirs = q.theirs;
      s += `<div class="qscore"><b>${r.score}</b><span>/${FULL} 默契</span><small>${r.same ? "你们选的一模一样 💞" : "你们选的不一样"}</small></div>`;
      s += q.questions.map((it, i) => {
        const a = mine.self[i], b = theirs.self[i], ga = mine.guess[i], gb = theirs.guess[i];
        return `<div class="qz done"><p class="qa-q">${i + 1}. ${esc(it.q)}</p>
          <div class="qrev"><span>我：<b>${esc(it.opts[a])}</b></span><span>${on}猜我：${esc(it.opts[gb])} ${gb === a ? "✅" : "❌"}</span></div>
          <div class="qrev"><span>${on}：<b>${esc(it.opts[b])}</b></span><span>我猜${on}：${esc(it.opts[ga])} ${ga === b ? "✅" : "❌"}</span></div></div>`;
      }).join("");
    }
    const hist = (q.hist || []).slice(-7).reverse().filter((x) => x.day !== q.day);
    if (hist.length) s += `<div class="ghist"><p class="sub">最近几天</p>${hist.map((x) => `<div>${x.day.slice(5)} · 默契 ${x.score}${x.same ? " · 同款 💞" : ""}</div>`).join("")}</div>`;
    el.innerHTML = s;
  }
  async function quizSubmit() {
    if (!quizDraft) return;
    try {
      const r = await gamesApi({ game: "quiz", op: "submit", self: quizDraft.self, guess: quizDraft.guess });
      games.quiz = r.quiz; quizDraft = null;
      if (r.result) { say(`💞 默契 ${r.result.score}！小岛 +${r.result.stars} ⭐`); burst(); loadWallet(); }
      else say(`交卷啦，等${otherName()}～`);
      sfx("chime"); renderGames(); syncGames3d();
    } catch (e) { say("没交上（" + e.message + "）"); }
  }

  // ---------------- 愿望券
  // v21：愿望券点一下就能用（以前要自己想、自己写，18 张只用了 1 张）
  const WISH_PRESETS = ["陪我视频打一局游戏 🎮", "请我吃一顿好吃的 🍜", "今晚早点睡 🌙", "给我写一封小信 💌", "下次见面先抱十秒 🤗", "陪我看一部电影 🎬"];
  async function renderWish() {
    const el = $("#gbody"), list = games.wishes || [];
    let s = `<p class="sub">小游戏的赢家拿到一张愿望券：写下一个愿望（比如「周末陪我看一部电影」），输的人兑现以后点「已兑现」。</p>`;
    if (!list.length) s += `<p class="gres">还没有愿望券，去玩一局吧～</p>`;
    const rows = await Promise.all(list.map(async (w) => {
      const src = SRC[(w.source || "").split(":")[0]] || "小游戏", mineW = w.who === me;
      const head = `<small>🎟 ${src} · ${new Date(w.ts).toLocaleDateString()} · ${mineW ? "我赢的" : whoName(w.who) + "赢的"}</small>`;
      if (!w.wish) return `<div class="wish">${head}${mineW ? `<div class="wish-presets">${WISH_PRESETS.map((t) => `<button type="button" data-wishpick="${esc(t)}" data-grant="${w.id}">${esc(t)}</button>`).join("")}</div>
        <form class="wish-form" data-grant="${w.id}"><input maxlength="80" placeholder="或者自己写一个给${otherName()}…" required><button type="submit">写好了</button></form>` : `<p class="sub">等${whoName(w.who)}挑愿望…</p>`}</div>`;
      const text = await open(w.wish.box);
      return `<div class="wish ${w.done ? "done" : ""}">${head}<p class="wtext">「${esc(text)}」</p>${w.done ? `<p class="sub">✅ 已兑现</p>` : mineW ? `<p class="sub">等${otherName()}兑现 ⏳</p>` : `<button type="button" class="mini-btn" data-wishdone="${w.wish.id}">✓ 我兑现了</button>`}</div>`;
    }));
    el.innerHTML = s + rows.join("");
  }

  async function onRootClick(ev) {
    const b = ev.target.closest("button");
    if (!b) return;
    if (b.dataset.gtab) { gameTab = b.dataset.gtab; renderGames(); return; }
    if (b.dataset.tl === "more") { loadOlder(); return; }
    if (b.dataset.tl === "toggle") { tlOpen = !tlOpen; renderTimeline(); return; }
    if (b.dataset.rps) {
      const k = b.dataset.rps;
      if (k === "challenge") { try { await gamesApi({ game: "rps", op: "challenge", stake: b.dataset.stake }); say(`✊ 约${otherName()}猜拳啦，三局两胜！`); sfx("chime"); await loadGames(); } catch (e) { say("没约上（" + e.message + "）"); } }
      else if (k === "pick") rpsPick(+b.dataset.r);
      else if (k === "quit") { if (!confirm("真的认输吗？")) return; try { await gamesApi({ game: "rps", op: "quit" }); await loadGames(); } catch (e) { say(e.message); } }
      return;
    }
    if (b.dataset.hunt) {
      const k = b.dataset.hunt;
      if (k === "hide") startHunt("hide");
      else if (k === "seek") startHunt("seek");
      else if (k === "stop") { stopHunt(); if (panel === "games") renderGames(); }
      else if (k === "confirm") confirmHide();
      else if (k === "look") { const h = games && games.hunt; if (h && h.x != null) { document.getElementById("scene").scrollIntoView({ behavior: "smooth", block: "center" }); window.NEST3D.huntLook(h.x, h.z); } }
      else if (k === "cancel") { try { await gamesApi({ game: "hunt", op: "cancel" }); await loadGames(); } catch (e) { say(e.message); } }
      return;
    }
    if (b.dataset.derby) {
      const k = b.dataset.derby;
      if (k === "challenge") { try { await gamesApi({ game: "derby", op: "challenge" }); say(`🎣 已经向${otherName()}发起钓鱼大赛！`); sfx("chime"); await loadGames(); } catch (e) { say("没发起成功（" + e.message + "）"); } }
      else if (k === "cast") derbyCast();
      else if (k === "release") derbyRelease();
      else if (k === "spot") { derbySpot = b.dataset.v === "pool" ? "pool" : "sea"; renderGames(); }
      else if (k === "bait") { derbyBait = b.dataset.v || null; renderGames(); }
      else if (k === "quit") { if (!confirm("真的要认输吗？对方直接赢走愿望券哦")) return; try { await gamesApi({ game: "derby", op: "quit" }); await loadGames(); } catch (e) { say(e.message); } }
      return;
    }
    if (b.dataset.qz) {
      if (b.dataset.qz === "submit") { quizSubmit(); return; }
      quizDraft[b.dataset.qz][+b.dataset.i] = +b.dataset.j;
      renderQuiz();
      return;
    }
    if (b.dataset.wishdone) {
      try { await post({ kind: "wishdone", item: b.dataset.wishdone }); say("兑现啦 ✅"); sfx("chime"); await loadGames(); } catch (e) { say("没提交上 😢"); }
    }
    if (b.dataset.wishpick) {
      if (!confirm(`就许这个愿望：「${b.dataset.wishpick}」？`)) return;
      try { await post({ kind: "wish", item: b.dataset.grant, box: await seal(b.dataset.wishpick) }); say("愿望许好啦 🎟"); sfx("chime"); await loadGames(); }
      catch { say("没许上，网络好像不太好 😢"); }
    }
  }
  root.addEventListener("click", onRootClick);
  { // v52：寻宝底栏被小岛手机挪到了 body 下（见 view.js），点击照样走这里
    const gb = $("#game-bar");
    if (gb) gb.addEventListener("click", (ev) => { if (!root.contains(gb)) onRootClick(ev); });
  }
  root.addEventListener("submit", async (ev) => {
    const f = ev.target.closest(".wish-form");
    if (!f) return;
    ev.preventDefault();
    const text = f.querySelector("input").value.trim();
    if (!text) return;
    try { await post({ kind: "wish", item: f.dataset.grant, box: await seal(text) }); say("愿望写好啦 🎟"); sfx("chime"); await loadGames(); }
    catch { say("没写上，网络好像不太好 😢"); }
  });
  function gameCard(emoji, title, line1, line2) {
    const card = document.createElement("div");
    card.className = "catch-card r-epic";
    card.innerHTML = `<div class="cc-in"><div class="cc-emo">${emoji}</div><b>${esc(title)}</b><p class="gain" style="font-size:14px">${esc(line1)}</p>${line2 ? `<p class="bottle">${esc(line2)}</p>` : ""}<button>好耶</button></div>`;
    document.body.appendChild(card);
    card.addEventListener("click", (e) => { if (e.target.tagName === "BUTTON" || e.target === card) card.remove(); });
    setTimeout(() => card.remove(), 20000);
  }

  /* ------------------------------------------------------------ 实时连接（WebSocket）：走路、在线、新动态秒级同步；断了就靠 12 秒轮询兜底 */
  const RT = () => window.NEST_RT;
  const rtLive = () => !!(RT() && RT().connected);
  function isOnline(who) {
    if (rtLive() && RT().online) return !!RT().online[who];
    return !!(presence[who] && Date.now() - presence[who] < 3 * 60000);
  }
  let rtStarted = false;
  async function startRealtime() {
    const rt = RT();
    if (!rt || !API || !me || rtStarted) return; // 还没选身份就等选了再连
    rtStarted = true;
    rt.on("ev", () => poll());
    let early = null; // 3D 还没加载好就收到的位置：先留着，好了再用
    rt.on("pos", (m) => { if (m.who === me) return; if (window.NEST3D && window.NEST3D.remoteWalk) window.NEST3D.remoteWalk(m.who, m.x, m.z); else early = m; });
    addEventListener("nest:3dready", () => {
      if (early && window.NEST3D.remoteWalk) window.NEST3D.remoteWalk(early.who, early.x, early.z);
      early = null;
      if (rtLive()) rt.sendAct("sync"); // 加载期间可能漏了对方的动作，再问一次
    });
    rt.on("act", (m) => {
      if (m.who === me || !window.NEST3D) return;
      if (m.kind === "sync") { const isle = window.NEST3D.isle && window.NEST3D.isle(); if (isle) RT().sendAct("isle", isle); RT().resendPos(); if (fishAt) tellFish(fishingNow ? "fish_on" : "fish_at"); } // 对方刚打开页面 / 重连：告诉它我在哪、是不是在钓鱼
      if (m.kind.startsWith("fish_")) otherFish(m.who, m.kind, m.item === "pool" ? "pool" : "sea");
      if (m.kind === "hit") { window.NEST3D.react("hit"); const p = headPos(); pow(p.x, p.y, (WEAPONS[m.item] || WEAPONS.fist).emoji); }
      if (m.kind === "isle" && window.NEST3D.setWhere) { // 对方坐船去了别的岛 / 回来了（v20）
        const was = window.NEST3D.where()[m.who];
        window.NEST3D.setWhere(m.who, m.item || "home");
        if (was === (m.item || "home")) return; // 只是补报，不用再说一遍
        const nm = { sakura: "樱花岛", snow: "雪岛", volcano: "火山岛" }[m.item];
        say(nm ? `⛵ ${whoName(m.who)}坐船去${nm}了` : `⛵ ${whoName(m.who)}回主岛了`);
      }
    });
    const onPresence = (m) => {
      const other = me === "her" ? "me" : "her";
      const was = !!(m.prev && m.prev[other]);
      if (m.online && !m.online[other]) otherFish(other, "fish_off");
      render();
      if (m.online && m.online[other] && !was) say(`${other === "her" ? HER() : "他"}来岛上啦 👋`);
    };
    let last = {};
    rt.on("presence", (online) => { onPresence({ online, prev: last }); last = { ...(online || {}) }; });
    rt.on("welcome", (m) => { last = { ...(m.online || {}) }; render(); });
    rt.on("open", () => { rt.sendAct("sync"); if (fishAt) tellFish(fishingNow ? "fish_on" : "fish_at"); });
    rt.on("close", () => render());
    rt.connect({ url: API.replace(/^http/, "ws") + "/rt", token: await getToken(), who: me });
  }
  addEventListener("nest:walk", (ev) => { if (RT()) RT().sendPos(ev.detail.x, ev.detail.z); }); // 没连上也记着，连上后会补发最后的位置

  /* ------------------------------------------------------------ boot：解锁后才开始 */
  async function start() {
    if (started || !(await key())) return;
    started = true;
    if (me === "me") { await checkPush(); if (pushState === "on") idbSet("herName", HER()).catch(() => {}); }
    render();
    loadWallet();
    addEventListener("nest:3dready", applyWallet);
    addEventListener("nest:castready", () => render());
    if (window.NEST3D && window.NEST3D.extrasReady) window.NEST3D.extrasReady.then(() => { applyWallet(); syncWorld(); });
    if (window.NEST3D && window.NEST3D.playReady) window.NEST3D.playReady.then(() => syncGames3d());
    addEventListener("nest:playready", () => syncGames3d());
    loadGames();
    loadWorld();
    setInterval(() => { if (!document.hidden) loadWorld(); }, 15 * 60000);
    startRealtime().catch(() => {});
    await poll(true);
    // v37：实时通道连着时，对方一有动作服务器就会推 "ev" 让这里马上拉，定时轮询只当保险（2 分钟一次）；通道断了才 12 秒一次
    let lastPoll = 0;
    const pollMaybe = () => { const rt = RT(), gap = rt && rt.connected ? 120000 : 12000; if (!document.hidden && Date.now() - lastPoll >= gap - 500) { lastPoll = Date.now(); poll(); } };
    setInterval(() => { if (Date.now() - lastPoll < 11500) return; if (RT() && RT().connected && !document.hidden) render(); pollMaybe(); }, 12000); // 不拉网络的那几次也照常按时间刷新状态（饱腹、睡觉…）
    document.addEventListener("visibilitychange", () => { if (!document.hidden) poll(); });
  }
  addEventListener("nest:update", start);
  if (window.NEST) start(); // 演示模式下页面可能已经先渲染好了
})();
