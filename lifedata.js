// 小岛生活（v15）的游戏数据：背包里的东西、菜谱、宠物蛋、岛民、出海、突发事件、图鉴奖励。
// 纯数据，没有 import —— 网页和后端（worker/src/life.js）共用这一份；概率和奖励以后端为准。

// ---------------------------------------------------------------- 食材（鱼以外的东西）
// [名字, 图标, 分类]。分类用来配菜谱（菜谱里写 "#veg" 表示任意蔬菜）。
export const GOODS = {
  // 菜地
  tomato: ["小番茄", "🍅", "veg"], carrot: ["胡萝卜", "🥕", "veg"], pumpkin: ["南瓜", "🎃", "veg"], corn: ["玉米", "🌽", "veg"], watermelon: ["西瓜", "🍉", "fruit"],
  strawberry: ["草莓", "🍓", "fruit"], sunflower: ["葵花籽", "🌻", "grain"], tulip: ["郁金香", "🌷", "flower"], poinsettia: ["圣诞红", "🌺", "flower"],
  // 出海 / 岛民送的
  rice: ["大米", "🍚", "grain"], salt: ["海盐", "🧂", "spice"], kelp: ["海带", "🌿", "sea"], clam: ["花蛤", "🐚", "sea"],
  honey: ["蜂蜜", "🍯", "sweet"], milk: ["牛奶", "🥛", "dairy"],
  sakura: ["樱花瓣", "🌸", "flower"], matcha: ["抹茶粉", "🍵", "spice"],
  snowberry: ["雪莓", "🫐", "fruit"], chili: ["火山辣椒", "🌶️", "spice"], cocoa: ["可可豆", "🫘", "sweet"],
  // 突发事件
  starbit: ["星星碎片", "✨", "magic"], pearl: ["珍珠", "🫧", "magic"],
};
export const GOOD_TAGS = { veg: "蔬菜", fruit: "水果", grain: "谷物", flower: "花", sea: "海货", sweet: "甜的", dairy: "奶", spice: "调料", magic: "魔法材料", fish: "鱼", shell: "虾蟹贝" };

// ---------------------------------------------------------------- 菜谱
// in：2–3 个格子，每格是具体 id，或 "#分类"（"#fish" = 任意能吃的鱼，"#shell" = 虾蟹贝）。顺序无所谓。
// tag：给宠物蛋的"口味"（决定孵出什么）。q：好吃程度 1–3（出海补给、岛民的报酬会用到）。
export const RECIPES = {
  fish_soup: { name: "番茄鱼汤", emoji: "🍲", in: ["tomato", "#fish"], tag: "sea", q: 1 },
  salt_fish: { name: "盐烤鱼", emoji: "🐟", in: ["#fish", "salt"], tag: "sea", q: 1 },
  sushi: { name: "寿司", emoji: "🍣", in: ["rice", "#fish"], tag: "sea", q: 2 },
  kelp_soup: { name: "海带汤", emoji: "🥣", in: ["kelp", "salt"], tag: "sea", q: 1 },
  seafood_pot: { name: "海鲜锅", emoji: "🥘", in: ["#shell", "#shell", "kelp"], tag: "sea", q: 3 },
  fried_rice: { name: "虾仁炒饭", emoji: "🍛", in: ["rice", "#shell", "carrot"], tag: "sea", q: 2 },
  clam_soup: { name: "花蛤汤", emoji: "🍜", in: ["clam", "salt"], tag: "sea", q: 1 },
  salad: { name: "田园沙拉", emoji: "🥗", in: ["#veg", "#veg"], tag: "land", q: 1 },
  pumpkin_soup: { name: "南瓜浓汤", emoji: "🥣", in: ["pumpkin", "milk"], tag: "land", q: 2 },
  carrot_cake: { name: "胡萝卜蛋糕", emoji: "🍰", in: ["carrot", "milk", "honey"], tag: "land", q: 3 },
  onigiri: { name: "饭团", emoji: "🍙", in: ["rice", "salt"], tag: "land", q: 1 },
  fruit_bowl: { name: "水果捞", emoji: "🍧", in: ["#fruit", "#fruit"], tag: "sweet", q: 1 },
  strawberry_milk: { name: "草莓牛奶", emoji: "🥤", in: ["strawberry", "milk"], tag: "sweet", q: 2 },
  cookie: { name: "葵花籽饼干", emoji: "🍪", in: ["sunflower", "honey"], tag: "sweet", q: 2 },
  chocolate: { name: "手工巧克力", emoji: "🍫", in: ["cocoa", "honey"], tag: "sweet", q: 2 },
  hot_cocoa: { name: "热可可", emoji: "☕", in: ["cocoa", "milk"], tag: "sweet", q: 2 },
  flower_tea: { name: "花草茶", emoji: "🫖", in: ["#flower", "honey"], tag: "flower", q: 1 },
  sakura_mochi: { name: "樱花团子", emoji: "🍡", in: ["sakura", "rice"], tag: "flower", q: 2 },
  matcha_latte: { name: "抹茶拿铁", emoji: "🍵", in: ["matcha", "milk"], tag: "flower", q: 2 },
  snow_icecream: { name: "雪莓冰淇淋", emoji: "🍨", in: ["snowberry", "milk"], tag: "cold", q: 2 },
  snow_parfait: { name: "雪山芭菲", emoji: "🍨", in: ["snowberry", "#fruit", "honey"], tag: "cold", q: 3 },
  hotpot: { name: "火山麻辣锅", emoji: "🌶️", in: ["chili", "#fish", "#veg"], tag: "hot", q: 3 },
  spicy_shell: { name: "香辣小海鲜", emoji: "🦀", in: ["chili", "#shell"], tag: "hot", q: 2 },
  star_candy: { name: "星星糖", emoji: "🍬", in: ["starbit", "honey"], tag: "star", q: 2 },
  star_soup: { name: "星光汤", emoji: "💫", in: ["starbit", "#fish", "milk"], tag: "star", q: 3 },
  pearl_pudding: { name: "珍珠布丁", emoji: "🍮", in: ["pearl", "milk", "honey"], tag: "star", q: 3 },
  xmas_cookie: { name: "圣诞花饼干", emoji: "🎄", in: ["poinsettia", "sunflower"], tag: "flower", q: 2 },
  usucha: { name: "樱花薄茶", emoji: "🍵", in: ["matcha", "sakura"], tag: "flower", q: 2 }, // 樱花岛茶屋的茶道也能做（v21）
  mallow: { name: "烤棉花糖", emoji: "🍢", in: ["honey", "milk"], tag: "cold", q: 2 }, // 雪岛篝火上也能烤（v25）
  lava_fish: { name: "熔岩烤鱼", emoji: "🐟", in: ["#fish", "chili", "salt"], tag: "hot", q: 3 }, // 火山岛熔岩石上只要一条鱼（v25）
  // v22 新菜：把背包里囤着的作物、河豚、星星碎片用掉
  pumpkin_pie: { name: "南瓜派", emoji: "🥧", in: ["pumpkin", "honey"], tag: "sweet", q: 2 },
  veg_stew: { name: "蔬菜炖锅", emoji: "🍲", in: ["#veg", "#veg", "#veg"], tag: "land", q: 2 },
  strawberry_cake: { name: "草莓蛋糕", emoji: "🎂", in: ["strawberry", "milk", "honey"], tag: "sweet", q: 3 },
  corn_soup: { name: "玉米浓汤", emoji: "🌽", in: ["corn", "milk"], tag: "land", q: 2 },
  grilled_corn: { name: "烤玉米", emoji: "🌽", in: ["corn", "salt"], tag: "land", q: 1 },
  melon_juice: { name: "西瓜汁", emoji: "🍉", in: ["watermelon", "honey"], tag: "sweet", q: 1 },
  melon_ice: { name: "西瓜冰", emoji: "🍧", in: ["watermelon", "snowberry"], tag: "cold", q: 2 },
  puffer_pot: { name: "河豚番茄锅", emoji: "🥘", in: ["puffer", "tomato", "carrot"], tag: "sea", q: 3 },
  star_berry: { name: "星星草莓", emoji: "🍓", in: ["starbit", "strawberry"], tag: "star", q: 2 },
  xmas_star: { name: "圣诞星光糖", emoji: "🌟", in: ["poinsettia", "starbit"], tag: "star", q: 2 },
  sunflower_bread: { name: "葵花籽面包", emoji: "🍞", in: ["sunflower", "rice", "honey"], tag: "land", q: 3 },
};
export const DARK_DISH = { id: "dark", name: "黑暗料理", emoji: "🌑", tag: "dark", q: 0 };

// 配菜规则（网页和后端共用；FISH 由调用方传进来，这个文件不 import 别的）
// 每样东西有哪些"标签"：具体 id + 分类（#veg / #fish / #shell …）
export function itemTags(k, FISH) {
  if (k.startsWith("f:")) {
    const f = FISH[k.slice(2)];
    if (!f) return null;
    return { tags: [k.slice(2), f.food === "shell" ? "#shell" : f.food === "fish" ? "#fish" : "#inedible"], pond: f.spot === "pool" };
  }
  if (k.startsWith("d:")) return { tags: ["#dish"] };
  if (k.startsWith("p:")) return { tags: ["#product"] };
  const g = GOODS[k];
  return g ? { tags: [k, "#" + g[2]] } : null;
}
// items 能不能一一对上菜谱的格子（full：格子要正好用完；否则 items 只要能放进一部分格子）→ 没对上的格子
function fitSlots(slots, info) {
  const used = new Array(slots.length).fill(false);
  const go = (i) => {
    if (i === info.length) return true;
    for (let j = 0; j < slots.length; j++) {
      if (used[j] || !info[i].tags.includes(slots[j])) continue;
      used[j] = true;
      if (go(i + 1)) return true;
      used[j] = false;
    }
    return false;
  };
  return go(0) ? slots.filter((_, j) => !used[j]) : null;
}
// 锅里正好是这些 → 哪道菜（对不上就是黑暗料理）；具体食材多的菜谱优先
export function matchRecipe(items, FISH) {
  const info = items.map((k) => itemTags(k, FISH));
  if (info.some((x) => !x)) return null;
  const cands = Object.entries(RECIPES).filter(([, r]) => r.in.length === items.length)
    .sort((a, b) => b[1].in.filter((x) => x[0] !== "#").length - a[1].in.filter((x) => x[0] !== "#").length);
  for (const [id, r] of cands) { const left = fitSlots(r.in, info); if (left && !left.length) return id; }
  return "dark";
}
// 锅里放了一部分 → 还能往哪些菜走，各自还差哪几格（给网页提示用）
export function recipeLeads(items, FISH) {
  const info = items.map((k) => itemTags(k, FISH));
  if (info.some((x) => !x)) return [];
  const out = [];
  for (const [id, r] of Object.entries(RECIPES)) {
    if (items.length > r.in.length) continue;
    const left = fitSlots(r.in, info);
    if (left) out.push({ id, missing: left });
  }
  return out.sort((a, b) => a.missing.length - b.missing.length);
}
// 用背包里的东西凑这道菜：返回放进锅里的具体东西（凑不齐返回 null）。分类格子优先用数量多的
export function fillRecipe(id, bag, FISH) {
  const r = RECIPES[id];
  if (!r) return null;
  const left = { ...bag }, pick = [];
  const slots = r.in.slice().sort((a, b) => (a[0] === "#") - (b[0] === "#")); // 先填具体的
  for (const sl of slots) {
    const ks = Object.keys(left).filter((k) => left[k] > 0 && !k.startsWith("d:") && (itemTags(k, FISH) || { tags: [] }).tags.includes(sl)).sort((a, b) => left[b] - left[a]);
    if (!ks.length) return null;
    left[ks[0]]--; pick.push(ks[0]);
  }
  return pick;
}

// 用了水潭里的鱼做菜，额外带 "pond" 口味（孵六角恐龙）
// ---------------------------------------------------------------- 宠物蛋
// 喂 3 次菜就能孵；孵什么看喂过的口味里哪个最多（平手或没有 → 小黄鸭）。两个人都喂过，闪光概率翻倍。
export const EGG_FEEDS = 2, EGG_MIN_HOURS = 4, INCUBATOR_SLOTS = 2; // v21：喂 2 次、4 小时（以前 3 次、12 小时，没人喂）
export const HATCH = { sea: "seal", land: "bunny", sweet: "hedgehog", flower: "fawn", cold: "arcticfox", hot: "salamander", star: "starpuff", pond: "axolotl", dark: "duckling" };
export const PETS = {
  seal: { name: "小海豹", emoji: "🦭" }, bunny: { name: "小兔", emoji: "🐰" }, hedgehog: { name: "小刺猬", emoji: "🦔" },
  fawn: { name: "小鹿", emoji: "🦌" }, arcticfox: { name: "北极狐", emoji: "🦊" }, salamander: { name: "小火蜥", emoji: "🦎" },
  starpuff: { name: "星星团子", emoji: "⭐" }, axolotl: { name: "六角恐龙", emoji: "🩷" }, duckling: { name: "小黄鸭", emoji: "🐥" },
};
export const SHINY_P = 0.05;
export const EGG_PATTERNS = ["speckle", "stripe", "heart", "star", "sea", "flower", "snow", "flame"];
export const PETS_ON_ISLAND = 6; // 岛上最多同时出来逛的宠物，其余在小屋里睡觉

// ---------------------------------------------------------------- 岛民来访
// 每天（北京时间）来 1–2 位（周末 2–3 位），各带一个请求。好感满 MOVE_IN 就搬到岛上住，之后每天往信箱里塞一样小礼物。
export const MOVE_IN = 5;
export const VISITORS = {
  gull: { name: "海鸥船长", likes: ["sea"], hi: ["哟！今天的风正好～", "我在海上漂了三天，馋死啦"], thanks: "好吃！下次出海我给你们带好东西", gift: ["kelp", "salt", "clam"] },
  tortoise: { name: "龟爷爷", likes: ["land"], hi: ["慢慢来，不着急…", "年纪大了，就想吃口热乎的"], thanks: "好孩子，好孩子", gift: ["rice", "honey"] },
  otter: { name: "水獭小哥", likes: ["sea", "fish"], hi: ["你们这儿的鱼看起来很肥嘛！", "我能摸摸你的鱼竿吗"], thanks: "嘿嘿，这个我要藏起来慢慢吃", gift: ["clam", "pearl"] },
  bear: { name: "熊妈妈", likes: ["sweet"], hi: ["家里的小熊想吃点甜的", "蜂蜜……有蜂蜜的味道吗？"], thanks: "小熊一定开心坏了", gift: ["honey", "milk"] },
  frog: { name: "青蛙诗人", likes: ["flower"], hi: ["呱，今天的云像一首诗", "我在找灵感…和点心"], thanks: "呱！我要为它写一首诗", gift: ["tulip", "sakura"] },
  squirrel: { name: "松鼠邮差", likes: ["sweet", "land"], hi: ["有你们的信～啊不对，我是来要吃的", "送了一上午信，饿扁了"], thanks: "下次的信我第一个送你们家！", gift: ["sunflower", "cocoa"] },
  piglet: { name: "小猪厨师", likes: ["hot", "sea"], hi: ["听说你们小屋的锅很好用？", "让我尝尝你们的手艺！"], thanks: "这火候…可以出师了！", gift: ["chili", "salt", "rice"] },
  owl: { name: "猫头鹰博士", likes: ["star", "cold"], hi: ["我在研究这片海的鱼类", "夜里的岛很安静，适合思考"], thanks: "很有研究价值，谢谢", gift: ["starbit", "snowberry"] },
};
// 请求种类：dish（某道菜，或某种口味的任意菜）/ fish（某种鱼，可能要求尺寸）/ goods（2 份某样食材）
export const VISIT_REWARD = { dish: [4, 7], fish: [3, 6], goods: [2, 4] };

// ---------------------------------------------------------------- 出海
// 每次带 1–3 道菜当补给（好吃程度加起来越高，带回的东西越多）。同一时间只有一条船在外面。
export const VOYAGE = {
  near: { name: "近海", emoji: "🌊", hours: 3, miles: 10, loot: ["kelp", "clam", "salt", "rice", "honey"], fish: [] },
  sakura: { name: "樱花岛", emoji: "🌸", hours: 6, miles: 20, unlock: 30, loot: ["sakura", "matcha", "rice", "honey", "strawberry"], fish: "far:sakura" },
  snow: { name: "雪岛", emoji: "❄️", hours: 6, miles: 20, unlock: 80, loot: ["milk", "snowberry", "honey"], fish: "far:snow" },
  volcano: { name: "火山岛", emoji: "🌋", hours: 6, miles: 25, unlock: 150, loot: ["chili", "cocoa", "salt"], fish: "far:volcano" },
};
export const VOYAGE_EGG_P = 0.15, VOYAGE_FISH_P = 0.4;

// ---------------------------------------------------------------- 突发事件
// 每天（北京时间）大约六成的日子会有一件，北京时间 9 点到 19 点之间开始，持续 14 小时（两边的白天都能碰上）。
export const EVENTS = {
  typhoon: { name: "台风来了", emoji: "🌀", w: 2, spots: 3, desc: "快把三处松动的地方加固好！两个人都动手有额外奖励" },
  parrot: { name: "偷东西的鹦鹉", emoji: "🦜", w: 2, hits: 5, desc: "它叼走了背包里的东西！点它 5 下让它还回来" },
  meteor: { name: "流星雨", emoji: "🌠", w: 2, per: 5, desc: "星星碎片掉在岛上了，每人能捡 5 颗" },
  lowtide: { name: "大退潮", emoji: "🐚", w: 2.5, per: 6, desc: "沙滩上露出好多贝壳，每人能捡 6 个" },
  whale: { name: "鲸鱼路过", emoji: "🐋", w: 1.5, desc: "一头大鲸鱼游到了码头边，摸摸它（每人一次）" },
};
export const EVENT_P = 0.6, EVENT_HOURS = 14;

// ---------------------------------------------------------------- 图鉴奖励（两个人一起凑）
export const BOOK_MILESTONES = [
  { n: 10, reward: { egg: "sea" }, text: "一颗海浪花纹的蛋" },
  { n: 20, reward: { aquarium: 1 }, text: "小屋里的水族箱" },
  { n: 30, reward: { stars: 20 }, text: "20 颗星星" },
  { n: 40, reward: { egg: "star" }, text: "一颗星星花纹的蛋" },
  { n: 50, reward: { stars: 50 }, text: "50 颗星星" },
  { n: 60, reward: { pet: "starpuff" }, text: "一只闪光的星星团子" },
  { n: 80, reward: { stars: 80 }, text: "80 颗星星" }, // v50：图鉴扩到 137 种
  { n: 100, reward: { stars: 100 }, text: "100 颗星星" },
  { n: 120, reward: { stars: 150 }, text: "150 颗星星" },
];

// ---------------------------------------------------------------- 开局
export const STARTER = { bag: { rice: 3, salt: 3, milk: 2, honey: 2 }, eggs: ["speckle"] };
export const PHOTO_LIMITS = { thumb: 60000, full: 700000, perDay: 30 };

// ---------------------------------------------------------------- 喂蛋（v21：菜、作物、鱼都能喂）
// 喂进去的东西是什么"口味"：菜按菜谱的口味；鱼是海鲜（水潭的鱼额外带 pond）；作物 / 食材按分类
export function feedTag(key, FISH) {
  if (key.startsWith("d:")) { const [, id, pond] = key.split(":"); const r = id === "dark" ? DARK_DISH : RECIPES[id]; return r ? { tag: r.tag, pond: pond === "pond", id } : null; }
  if (key.startsWith("f:")) { const f = FISH[key.slice(2)]; return f && f.food ? { tag: "sea", pond: f.spot === "pool", id: key } : null; }
  const g = GOODS[key];
  if (!g) return null;
  const SPECIAL = { snowberry: "cold", chili: "hot", matcha: "flower", salt: "sea" };
  const BY_CAT = { veg: "land", grain: "land", fruit: "sweet", sweet: "sweet", dairy: "sweet", flower: "flower", sea: "sea", spice: "land", magic: "star" };
  return { tag: SPECIAL[key] || BY_CAT[g[2]] || "land", pond: false, id: key };
}

// ---------------------------------------------------------------- 能登岛的远方小岛（v20）
// 出海发现过的岛，在游戏模式里可以坐船过去。每个采集点每人每天采一次；
// duo：每座岛一个两人一起做的事（泡茶 / 堆雪人 / 泡温泉），两个人各做一次（不用同时在线），都做过就有奖励。
export const ISLES = {
  sakura: {
    name: "樱花岛", emoji: "🌸", fish: "far:sakura",
    nodes: { petal1: { item: "sakura", n: 2, label: "🌸 捡花瓣" }, petal2: { item: "sakura", n: 2, label: "🌸 捡花瓣" }, matcha: { item: "matcha", n: 1, label: "🍵 采抹茶" } },
    duo: { label: "🍵 泡茶", emoji: "🍵", half: "泡好了一杯", title: "两个人的花草茶泡好啦", stars: 3, gift: { sakura: 2, matcha: 1 } },
  },
  snow: {
    name: "雪岛", emoji: "❄️", fish: "far:snow",
    nodes: { berry1: { item: "snowberry", n: 2, label: "🫐 摘雪莓" }, berry2: { item: "snowberry", n: 2, label: "🫐 摘雪莓" }, milk: { item: "milk", n: 1, label: "🥛 拿牛奶" } },
    duo: { label: "⛄ 滚雪球", emoji: "⛄", half: "滚好了一个雪球", title: "雪人堆好啦", stars: 3, gift: { snowberry: 2, milk: 1 } },
  },
  volcano: {
    name: "火山岛", emoji: "🌋", fish: "far:volcano",
    nodes: { chili1: { item: "chili", n: 2, label: "🌶️ 摘辣椒" }, chili2: { item: "chili", n: 2, label: "🌶️ 摘辣椒" }, cocoa: { item: "cocoa", n: 1, label: "🫘 捡可可豆" } },
    duo: { label: "♨️ 泡温泉", emoji: "♨️", half: "泡了一会儿温泉", title: "一起泡过温泉啦", stars: 3, gift: { chili: 1, cocoa: 2 } },
  },
};

// ---------------------------------------------------------------- 做饭（v22）
// 今日特餐：每天（北京时间）一道，做出来那天每人 +3 ⭐；一次最多做 5 份
export const SPECIAL_STARS = 3, COOK_MAX_TIMES = 5;
export function specialFor(day) {
  let h = 2166136261; for (let i = 0; i < day.length; i++) { h ^= day.charCodeAt(i); h = Math.imul(h, 16777619); }
  const ids = Object.keys(RECIPES);
  return ids[(h >>> 0) % ids.length];
}

// ---------------------------------------------------------------- 樱花岛 2.0（v21）
// 求签：每人每天一次。大吉那天钓鱼更容易出稀有以上的鱼；末吉、凶可以把签系在架子上"化解"，再拿一点星星。
export const OMIKUJI = [
  { id: "daikichi", name: "大吉", w: 12, stars: 3, buff: true, lines: ["今天钓鱼会遇到好东西 🎣", "想见的人马上就会出现", "做什么菜都好吃"] },
  { id: "chukichi", name: "中吉", w: 18, stars: 2, lines: ["慢慢来，好事在后头", "今天适合一起散步", "多喝水，早点睡"] },
  { id: "shokichi", name: "小吉", w: 22, stars: 1, lines: ["小小的幸运藏在菜地里", "给对方发一句晚安吧", "今天的风很温柔"] },
  { id: "kichi", name: "吉", w: 22, stars: 1, lines: ["平平稳稳就是福", "去喂喂锦鲤", "适合吃甜的"] },
  { id: "suekichi", name: "末吉", w: 16, stars: 0, tie: 1, lines: ["好运还在路上，先系在架子上吧", "耐心一点会有回报"] },
  { id: "kyo", name: "凶", w: 10, stars: 0, tie: 2, lines: ["别担心，系在架子上就化解了", "今天小心别摔跤（也别吵架）"] },
];
export const OMIKUJI_BUFF = 1.6;          // 大吉：稀有以上的鱼权重 ×1.6（当天、抽到的人）
export const KOI_GOLD_DAYS = 7;           // 连续喂锦鲤 7 天，金锦鲤会出现一天
export const KOI = { stars: 1, goldStars: 5, goldEggP: 0.5 };
export const PICNIC = { stars: 2, both: 3 }; // 赏花野餐：带一道菜去，+2（菜越好吃越多），两个人同一天都野餐过再 +3
export const EMA_KEEP = 12;
export const TEA_CEREMONY = { good: 0.6, star: 1 }; // 茶道：打得好（≥0.6）多 +1 ⭐
// 樱花岛自己的岛民：每天一个小委托
export const NATIVES = {
  kitsune: { name: "狐狸巫女", emoji: "🦊", isle: "sakura", hi: ["欢迎来参拜～", "今天也要好好许愿哦"], thanks: "谢谢！愿神明保佑你们", wants: ["d:sakura_mochi", "d:flower_tea", "d:usucha", "sakura*2"], gift: ["sakura", "matcha", "honey"] },
  tanuki: { name: "狸猫茶师", emoji: "🦝", isle: "sakura", hi: ["来喝杯茶吗？", "茶要慢慢喝才香"], thanks: "好东西！下次请你喝茶", wants: ["matcha*1", "f:petal", "f:dango", "d:matcha_latte"], gift: ["matcha", "rice", "milk"] },
  maneki: { name: "招财猫", emoji: "🐱", isle: "sakura", hi: ["欢迎光临～", "招财进宝！"], thanks: "生意兴隆！这个送你", wants: ["honey*2", "strawberry*2", "rice*2", "d:onigiri"], gift: ["strawberry", "honey", "sakura"] },
  // 雪岛（v25）
  penguin: { name: "企鹅店长", emoji: "🐧", isle: "snow", egg: "snow", hi: ["欢迎来冬日小铺～", "外面好冷，进来看看吧"], thanks: "谢谢！这个送你暖暖手", wants: ["f:icecube", "f:glassfish", "d:sushi", "salt*2"], gift: ["snowberry", "milk", "salt"] },
  polarbear: { name: "北极熊大叔", emoji: "🐻‍❄️", isle: "snow", egg: "snow", hi: ["来杯热可可吧", "炉子刚生好火"], thanks: "好孩子！带点回去喝", wants: ["d:hot_cocoa", "honey*2", "d:snow_icecream", "d:fish_soup"], gift: ["milk", "honey", "snowberry"] },
  reindeer: { name: "驯鹿向导", emoji: "🦌", isle: "snow", egg: "snow", hi: ["要滑雪橇吗？抓稳哦", "山顶的风景最好"], thanks: "呦呦！这个给你", wants: ["carrot*2", "d:salad", "snowberry*2", "d:snow_parfait"], gift: ["snowberry", "carrot", "milk"] },
  // 火山岛（v25）
  parrot: { name: "鹦鹉老板", emoji: "🦜", isle: "volcano", egg: "flame", hi: ["阿罗哈！欢迎光临", "今天的椰子特别甜"], thanks: "太棒啦！拿着拿着", wants: ["corn*2", "d:fruit_bowl", "watermelon*1", "sunflower*2"], gift: ["chili", "cocoa", "watermelon"] },
  capybara: { name: "水豚", emoji: "🦫", isle: "volcano", egg: "flame", hi: ["……泡温泉真舒服……", "要一起泡吗……"], thanks: "……谢谢……送你……", wants: ["d:melon_juice", "watermelon*1", "d:hot_cocoa", "pumpkin*1"], gift: ["cocoa", "honey", "pumpkin"] },
  trike: { name: "三角龙博士", emoji: "🦕", isle: "volcano", egg: "flame", hi: ["今天也挖到好东西了吗？", "化石可是很娇气的"], thanks: "有了这个，研究又能前进一步！", wants: ["d:hotpot", "chili*2", "d:spicy_shell", "f:lavafish"], gift: ["chili", "cocoa", "starbit"] },
};
export const NATIVE_REWARD = { stars: 2, eggP: 0.12 };
export const RESIDENT_HI = { stars: 1 }; // 主岛搬来的岛民去别的岛玩：每人每天打招呼一次
// 樱花岛小卖部：日式装饰（买了摆在主岛上）
export const JP_SHOP = {
  stone_lantern: { name: "石灯笼", emoji: "🏮", price: 12 },
  bamboo_fence: { name: "竹篱笆", emoji: "🎋", price: 10 },
  chochin_string: { name: "灯笼串", emoji: "🏮", price: 15 },
  mini_torii: { name: "小鸟居", emoji: "⛩️", price: 20 },
  koi_pond: { name: "锦鲤小池", emoji: "🎏", price: 25 },
};

// ---------------------------------------------------------------- 雪岛 2.0（v25）
// 滑雪橇：按当天最好成绩给星（每档只给一次），破个人纪录再 +2（每天一次）
export const SLED = { tiers: [[60, 1], [120, 2], [200, 3]], record: 2, maxScore: 999 };
// 篝火烤棉花糖：每人每天 2 串，烤得金黄（q ≥ 0.75）+1 ⭐
export const ROAST = { perDay: 2, good: 0.75, star: 1 };
// 看极光：夜里才有；每人每天 +1 ⭐，两个人同一天都看过再 +3
export const AURORA = { stars: 1, both: 3 };
// 冬日小铺（企鹅店长）：北欧风装饰，买了摆在主岛上
export const SNOW_SHOP = {
  snowman_mini: { name: "小雪人", emoji: "⛄", price: 12 },
  ice_lantern: { name: "冰灯", emoji: "🧊", price: 10 },
  sled_mini: { name: "小雪橇", emoji: "🛷", price: 15 },
  fir_lights: { name: "彩灯冷杉", emoji: "🎄", price: 20 },
  igloo_mini: { name: "小冰屋", emoji: "🏠", price: 25 },
};

// ---------------------------------------------------------------- 火山岛 2.0（v25）
// 化石挖掘：每人每天挖一次，最多挖出 2 块；两个人一起拼一具骨架（6 块），拼齐换下一种
export const FOSSIL_PARTS = { skull: "头骨", spine: "脊椎", ribs: "肋骨", tail: "尾巴", arms: "前腿", legs: "后腿" };
export const FOSSILS = [
  { id: "trex", name: "霸王龙", emoji: "🦖" },
  { id: "trike", name: "三角龙", emoji: "🦕" },
  { id: "stego", name: "剑龙", emoji: "🦕" },
];
export const DIG = { perDay: 1, maxFind: 2, doneStars: 10, partStars: 1 };
// 熔岩烧烤：用一条鱼（或虾蟹贝），烤得好（q ≥ 0.7）+1 ⭐
export const GRILL = { good: 0.7, star: 1 };
// 提基小铺（鹦鹉老板）：热带风装饰
export const VOLC_SHOP = {
  tiki_torch: { name: "提基火把", emoji: "🔥", price: 10 },
  tiki_mask: { name: "提基图腾", emoji: "🗿", price: 15 },
  palm_mini: { name: "小椰子树", emoji: "🌴", price: 12 },
  lava_lamp: { name: "熔岩石灯", emoji: "🌋", price: 20 },
  palm_hammock: { name: "椰林吊床", emoji: "🏝️", price: 25 },
};
// 每座岛的小卖部 + 看店的岛民（看店的委托也放在小卖部界面里）
export const ISLE_SHOPS = {
  sakura: { title: "🏮 小卖部", keeper: "maneki", items: JP_SHOP, hi: "都是从京都进的好货喵～" },
  snow: { title: "🏪 冬日小铺", keeper: "penguin", items: SNOW_SHOP, hi: "都是北边小镇手工做的～" },
  volcano: { title: "🏝 提基小铺", keeper: "parrot", items: VOLC_SHOP, hi: "阿罗哈！热带好货，样样都有！" },
};


// ---------------------------------------------------------------- v27 金币经济：出货箱 + 每晚结算（第一期）
// 金币是两个人共用的钱包（存在 life 状态里），靠出货赚，买种子、工具、菜地升级；星星继续用来买装饰和衣服。
export const COIN_START = 300; // 第一次打开就有的启动资金
const GOOD_PRICE = { pumpkin: 36, watermelon: 48, corn: 24, poinsettia: 30, pearl: 150, starbit: 90, honey: 30, milk: 22, cocoa: 28, matcha: 26, sakura: 20, snowberry: 26, chili: 24 };
const TAG_PRICE = { veg: 14, fruit: 20, grain: 12, flower: 16, sea: 12, sweet: 24, dairy: 20, spice: 14, magic: 80 };
const FISH_PRICE = { common: 18, rare: 45, epic: 130, legend: 420 };
const DISH_PRICE = { 0: 6, 1: 55, 2: 95, 3: 170 };
// 背包里一样东西卖多少金币：鱼按稀有度，菜按好吃程度（水潭鱼做的菜贵两成），食材按种类
export function sellPrice(key, FISH) {
  if (key.startsWith("p:")) { const p = productOf(key); const M = p && MACHINES[p.kind]; return M && M.mul ? Math.round(sellPrice(p.input, FISH) * M.mul) : 0; }
  if (key.startsWith("f:")) { const f = FISH[key.slice(2)]; return f ? FISH_PRICE[f.rarity] || 18 : 0; }
  if (key.startsWith("d:")) {
    const [, id, pond] = key.split(":");
    const r = id === "dark" ? DARK_DISH : RECIPES[id];
    const base = r ? DISH_PRICE[r.q] ?? 55 : 0;
    return pond ? Math.round(base * 1.2) : base;
  }
  const g = GOODS[key];
  return g ? GOOD_PRICE[key] ?? TAG_PRICE[g[2]] ?? 12 : 0;
}
// 结算时的小惊喜（按日期固定，两个人看到的一样）
export const SETTLE_LUCK = [
  { id: "tip", w: 3, name: "收购商心情好", line: "今天的货多给一成小费", mul: 1.1 },
  { id: "rush", w: 1, name: "镇上在办市集", line: "今天的货多卖两成", mul: 1.2 },
  { id: "plain", w: 6, name: "", line: "", mul: 1 },
];
// 金币商店（第一期：工具）。rod = 鱼竿：每级稀有以上的鱼权重 +30%，钓鱼大赛收线绿条宽一点
export const COIN_SHOP = {
  rod1: { name: "竹鱼竿", emoji: "🎋", price: 800, desc: "稀有以上的鱼更容易上钩（+30%），比赛收线绿条宽一点", needs: null },
  rod2: { name: "碳素鱼竿", emoji: "🎣", price: 2500, desc: "稀有以上再多 30%，比赛收线绿条再宽一点", needs: "rod1" },
};
export const ROD_ZONE = [0, 0.05, 0.1]; // 鱼竿等级 → 收线绿条加宽
// 菜地在 v27 起用金币：种子价 = 原来星星价 × 10，升级见 worker 的 FARM_UPS
export const SEED_COIN = 10;
// v57：出货箱不再一天收一次，改成每个整点来收货（北京时间），收完照样出结算单；
// 等不及的话在箱子边"马上卖"，当场到账但只给八折，也不吃当天的好运 / 节日加成。
export const SHIP_EVERY_H = 1;
export const QUICK_MUL = 0.8;
// 某个时刻属于哪一班收货："2026-12-06T13"（北京时间，按 SHIP_EVERY_H 往下取整）
export const shipSlot = (ts = Date.now()) => { const d = new Date(ts + 8 * 3600000), h = Math.floor(d.getUTCHours() / SHIP_EVERY_H) * SHIP_EVERY_H; return d.toISOString().slice(0, 11) + String(h).padStart(2, "0"); };
// 下一班收货的时间（毫秒）
export const shipNext = (ts = Date.now()) => { const P = SHIP_EVERY_H * 3600000; return Math.floor((ts + 8 * 3600000) / P) * P + P - 8 * 3600000; };

// ================================================================ v29 核心循环（第二～四期）
// 品质 → 加工升值 → 出货箱换金币 → 买工具 / 机器 → 交心愿清单修好小岛 → 一起盖海边咖啡馆。
// ---------------------------------------------------------------- 品质：普通 / 银星 / 金星（背包里另记每样东西有几个银星、金星）
export const QMUL = [1, 1.25, 1.5];
export const QNAME = ["普通", "银星", "金星"];
export const QICON = ["", "🥈", "🥇"];
// 技能等级 lv、额外加成 bonus（加在金星率上）→ 这一份是什么品质。r = 0–1 的随机数
export function qualRoll(lv, r, bonus = 0, goldPerk = false) {
  let gold = 0.02 + 0.015 * lv + bonus;
  if (goldPerk) gold *= 2;
  const silver = 0.12 + 0.03 * lv;
  return r < gold ? 2 : r < gold + silver ? 1 : 0;
}

// ---------------------------------------------------------------- 技能：钓鱼 / 种植 / 料理，每人各自的，每条 10 级
export const SKILLS = { fish: { name: "钓鱼", emoji: "🎣" }, farm: { name: "种植", emoji: "🌱" }, cook: { name: "料理", emoji: "🍳" } };
export const SKILL_XP = [0, 20, 60, 120, 200, 320, 480, 700, 1000, 1400, 2000]; // 到第 n 级要的累计经验
export function skillLevel(xp) { let lv = 0; while (lv < 10 && (xp || 0) >= SKILL_XP[lv + 1]) lv++; return lv; }
export const SKILL_PERKS = {
  fish: { 2: "银星鱼更常见", 3: "钓鱼大赛收线绿条更宽", 5: "稀有以上的鱼 +20%", 7: "金星鱼翻倍", 8: "一成的机会一竿两条", 10: "传说鱼 ×2" },
  farm: { 2: "银星菜更常见", 3: "每块地多收 1 份", 5: "金星菜翻倍", 7: "种子 8 折", 10: "每块地再多收 1 份" },
  cook: { 2: "菜更容易升一档品质", 3: "菜卖价 +10%", 4: "两成半的机会多做一份", 6: "菜卖价 +20%", 8: "加工机器快 25%", 10: "做的菜至少银星" },
};
export const XP = { fish: { common: 3, rare: 6, epic: 12, legend: 25 }, harvest: 4, cook: [2, 4, 6, 9], process: 3 };
export const perk = (lv, n) => lv >= n;

// ---------------------------------------------------------------- 加工机器（金币买，放进原料，真实时间出货）
export const MACHINES = {
  jar: { name: "腌菜坛", emoji: "🫙", price: 1200, hours: 8, mul: 2.5, takes: "蔬菜", desc: "蔬菜放进去，8 小时后变成腌菜（卖价约 2.5 倍）" },
  smoker: { name: "熏鱼架", emoji: "🔥", price: 1500, hours: 4, mul: 2.2, takes: "鱼、虾蟹贝", desc: "鱼放上去，4 小时后变成熏鱼（卖价约 2.2 倍）" },
  jam: { name: "果酱锅", emoji: "🍯", price: 2000, hours: 12, mul: 2.8, takes: "水果、花", desc: "水果或花放进去，12 小时后熬成果酱（卖价约 2.8 倍）" },
  hive: { name: "蜂箱", emoji: "🐝", price: 3000, hours: 36, takes: "不用放东西", desc: "放在花田边，每 36 小时自己产 3 罐蜂蜜", auto: { honey: 3 } },
};
export const MACHINE_MAX = 3, MACHINE_MAX_BIG = 5; // 每种最多几台（修好仓库以后 5 台）
// 这样东西能不能放进这台机器
export function canProcess(kind, key, FISH) {
  if (kind === "smoker") { const f = key.startsWith("f:") && FISH[key.slice(2)]; return !!(f && f.food); }
  const g = GOODS[key];
  if (!g) return false;
  if (kind === "jar") return g[2] === "veg";
  if (kind === "jam") return g[2] === "fruit" || g[2] === "flower";
  return false;
}
// 加工品的 key："p:jar:carrot"、"p:smoker:f:koi"
export function productOf(key) {
  if (!key.startsWith("p:")) return null;
  const i = key.indexOf(":", 2);
  return { kind: key.slice(2, i), input: key.slice(i + 1) };
}
export function productInfo(key, FISH) {
  const p = productOf(key);
  if (!p) return null;
  const nm = p.input.startsWith("f:") ? (FISH[p.input.slice(2)] || {}).name || "鱼" : (GOODS[p.input] || [p.input])[0];
  const cat = (GOODS[p.input] || [])[2];
  const name = p.kind === "jar" ? "腌" + nm : p.kind === "smoker" ? "熏" + nm : p.kind === "jam" ? nm + (cat === "flower" ? "花酱" : "果酱") : nm;
  return { name, emoji: (MACHINES[p.kind] || {}).emoji || "📦", kind: p.kind, input: p.input };
}

// ---------------------------------------------------------------- 清单里的一格：{ k, n, q }
// k：具体 id（"carrot"、"d:sushi"、"f:koi"）/ "#veg" 等分类 / "f@rare" 某稀有度以上的鱼 / "d@2" 好吃程度 ≥2 的菜 /
//    "p:jar" 某种加工品 / "p:*" 任意加工品 / "coins" 金币。q：最低品质
const RANK = { common: 0, rare: 1, epic: 2, legend: 3 };
export function specMatch(k, key, FISH) {
  if (k === key) return true;
  if (k === "coins") return false;
  if (k.startsWith("d:")) return key === k || key.startsWith(k + ":");
  if (k.startsWith("f@")) { const f = key.startsWith("f:") && FISH[key.slice(2)]; return !!(f && f.food && RANK[f.rarity] >= RANK[k.slice(2)]); }
  if (k.startsWith("d@")) { if (!key.startsWith("d:")) return false; const r = RECIPES[key.split(":")[1]]; return !!(r && r.q >= Number(k.slice(2))); }
  if (k === "p:*") return key.startsWith("p:");
  if (k.startsWith("p:")) return key.startsWith(k + ":");
  if (k[0] === "#") {
    if (k === "#fish" || k === "#shell") { const f = key.startsWith("f:") && FISH[key.slice(2)]; return !!(f && f.food === k.slice(1)); }
    const g = GOODS[key]; return !!(g && "#" + g[2] === k);
  }
  return false;
}
export function specName(sp, FISH) {
  const k = sp.k;
  const NAMES = { "#veg": ["任意蔬菜", "🥬"], "#fruit": ["任意水果", "🍓"], "#flower": ["任意花", "🌷"], "#fish": ["任意鱼", "🐟"], "#shell": ["任意虾蟹贝", "🦐"],
    "f@rare": ["稀有以上的鱼", "🐠"], "f@epic": ["史诗以上的鱼", "🐬"], "f@legend": ["传说鱼", "🐉"], "d@2": ["好吃的菜（★★ 以上）", "🍱"], "d@3": ["大餐（★★★）", "🍱"],
    "p:jar": ["任意腌菜", "🫙"], "p:smoker": ["任意熏鱼", "🔥"], "p:jam": ["任意果酱", "🍯"], "p:*": ["任意加工品", "📦"], coins: ["金币", "🪙"] };
  let [name, emoji] = NAMES[k] || [];
  if (!name) {
    if (k.startsWith("d:")) { const r = RECIPES[k.slice(2)]; [name, emoji] = r ? [r.name, r.emoji] : [k, "🍽"]; }
    else if (k.startsWith("f:")) { const f = FISH[k.slice(2)]; [name, emoji] = f ? [f.name, f.emoji] : [k, "🐟"]; }
    else { const g = GOODS[k]; [name, emoji] = g ? [g[0], g[1]] : [k, "❔"]; }
  }
  return { name: (sp.q ? QNAME[sp.q] + " " : "") + name, emoji };
}

// ---------------------------------------------------------------- 小岛复兴：四处坏掉的地方，每处三张清单，按顺序修
export const SITES = {
  greenhouse: { name: "温室", emoji: "🌿", broken: "玻璃碎了一地、藤蔓爬满的旧温室", perk: "作物少浇一天就能收，不当季的作物也照常长，金星菜更常见", decor: "greenhouse",
    boards: [
      { name: "菜园清单", reward: { coins: 400, stars: 3 }, need: [{ k: "carrot", n: 5 }, { k: "tomato", n: 5 }, { k: "strawberry", n: 3 }, { k: "sunflower", n: 3 }] },
      { name: "花匠清单", reward: { coins: 600, stars: 3 }, need: [{ k: "tulip", n: 5 }, { k: "pumpkin", n: 2 }, { k: "corn", n: 3 }, { k: "#veg", n: 3, q: 1 }] },
      { name: "厨房清单", reward: { coins: 1000, stars: 5 }, need: [{ k: "d:salad", n: 2 }, { k: "d:veg_stew", n: 1 }, { k: "p:jar", n: 2 }, { k: "#fruit", n: 1, q: 2 }] },
    ] },
  warehouse: { name: "码头仓库", emoji: "🏚", broken: "屋顶漏雨、门板歪掉的码头仓库", perk: "每种机器能买到 5 台，加工快 25%", decor: "workshop",
    boards: [
      { name: "腌货清单", reward: { coins: 800, stars: 3 }, need: [{ k: "p:jar", n: 3 }, { k: "p:smoker", n: 3 }, { k: "rice", n: 5 }, { k: "salt", n: 5 }] },
      { name: "甜货清单", reward: { coins: 1000, stars: 3 }, need: [{ k: "p:jam", n: 3 }, { k: "honey", n: 5 }, { k: "milk", n: 3 }, { k: "kelp", n: 3 }] },
      { name: "好货清单", reward: { coins: 1500, stars: 5 }, need: [{ k: "p:*", n: 3, q: 1 }, { k: "p:smoker", n: 1, q: 2 }, { k: "pearl", n: 1 }, { k: "coins", n: 3000 }] },
    ] },
  lighthouse: { name: "灯塔", emoji: "🗼", broken: "灯罩碎了、好多年没亮过的老灯塔", perk: "稀有以上的鱼 +25%，金星鱼更常见", decor: "lighthouse",
    boards: [
      { name: "渔获清单", reward: { coins: 1000, stars: 3 }, need: [{ k: "#fish", n: 8 }, { k: "#shell", n: 3 }, { k: "f@rare", n: 2 }, { k: "d:sushi", n: 1 }] },
      { name: "守夜清单", reward: { coins: 1500, stars: 4 }, need: [{ k: "f@rare", n: 2, q: 1 }, { k: "f@epic", n: 1 }, { k: "p:smoker", n: 3 }, { k: "d:fish_soup", n: 2 }] },
      { name: "灯火清单", reward: { coins: 2500, stars: 6 }, need: [{ k: "f@epic", n: 1, q: 1 }, { k: "f@legend", n: 1 }, { k: "starbit", n: 2 }, { k: "d@3", n: 2 }] },
    ] },
  bridge: { name: "旧桥", emoji: "🌉", broken: "断成两截、通往小树林深处的旧木桥", perk: "每人每天能去桥那头采一次东西（偶尔有珍珠、星星碎片）", decor: "stone_bridge",
    boards: [
      { name: "木料清单", reward: { coins: 1500, stars: 3 }, need: [{ k: "d@2", n: 3 }, { k: "p:jam", n: 2 }, { k: "pumpkin", n: 3, q: 1 }, { k: "sakura", n: 3 }] },
      { name: "远方清单", reward: { coins: 2000, stars: 4 }, need: [{ k: "snowberry", n: 3 }, { k: "chili", n: 3 }, { k: "cocoa", n: 3 }, { k: "matcha", n: 2 }] },
      { name: "通桥清单", reward: { coins: 3000, stars: 8 }, need: [{ k: "d@3", n: 2, q: 1 }, { k: "p:*", n: 2, q: 2 }, { k: "pearl", n: 2 }, { k: "coins", n: 5000 }] },
    ] },
};
export const SITE_ORDER = ["greenhouse", "warehouse", "lighthouse", "bridge"];
export const FORAGE = { n: 3, pool: ["honey", "milk", "rice", "kelp", "clam", "strawberry", "sakura", "snowberry", "cocoa", "chili", "matcha"], rare: ["pearl", "starbit"], rareP: 0.15 };

// ---------------------------------------------------------------- 梦想工程：两个人一起盖的海边咖啡馆（分 5 期，每期要金币 + 物资）
export const CAFE = {
  name: "海边咖啡馆", emoji: "☕",
  stages: [
    { name: "打地基", need: [{ k: "coins", n: 3000 }, { k: "#veg", n: 10 }, { k: "#fish", n: 10 }], income: 0 },
    { name: "搭木屋", need: [{ k: "coins", n: 6000 }, { k: "p:jar", n: 5 }, { k: "honey", n: 5 }], income: 100 },
    { name: "摆桌椅", need: [{ k: "coins", n: 10000 }, { k: "p:jam", n: 5 }, { k: "d@2", n: 5 }], income: 220 },
    { name: "装厨房", need: [{ k: "coins", n: 16000 }, { k: "p:smoker", n: 5 }, { k: "d@3", n: 3 }, { k: "milk", n: 5 }], income: 380 },
    { name: "开张！", need: [{ k: "coins", n: 25000 }, { k: "d@3", n: 5, q: 1 }, { k: "p:*", n: 5, q: 1 }, { k: "pearl", n: 2 }], income: 600 },
  ],
};

// ---------------------------------------------------------------- 季节（北京时间的月份）和节日
export const SEASONS = {
  spring: { name: "春", emoji: "🌸", crops: ["strawberry", "tulip", "carrot", "tomato"] },
  summer: { name: "夏", emoji: "☀️", crops: ["watermelon", "corn", "sunflower", "tomato"] },
  autumn: { name: "秋", emoji: "🍁", crops: ["pumpkin", "corn", "carrot", "sunflower"] },
  winter: { name: "冬", emoji: "❄️", crops: ["carrot", "pumpkin", "poinsettia", "tulip"] },
};
export function seasonOf(day) { const m = Number(day.slice(5, 7)); return m >= 3 && m <= 5 ? "spring" : m >= 6 && m <= 8 ? "summer" : m >= 9 && m <= 11 ? "autumn" : "winter"; }
export const OFF_SEASON_DAYS = 1; // 不当季：多浇 1 天（修好温室就没有这个限制）
// 节日：days 是 "MM-DD"（每年），dates 是具体日期（农历节日）。mul = 当天出货的加成；gift = 每人领一次
export const FESTIVALS = [
  { id: "solstice", name: "冬至", emoji: "🥟", days: ["12-21", "12-22"], mul: 1.2, gift: { stars: 5, items: { rice: 3, salt: 2 } } },
  { id: "xmas", name: "圣诞节", emoji: "🎄", days: ["12-24", "12-25", "12-26"], mul: 1.3, gift: { stars: 8, items: { poinsettia: 3, milk: 2 } } },
  { id: "newyear", name: "新年", emoji: "🎆", days: ["12-31", "01-01"], mul: 1.3, gift: { stars: 8, items: { honey: 3, starbit: 1 } } },
  { id: "spring", name: "春节", emoji: "🧧", dates: ["2027-02-05", "2027-02-06", "2027-02-07", "2027-02-08", "2028-01-25", "2028-01-26", "2028-01-27", "2028-01-28"], mul: 1.5, gift: { stars: 12, items: { rice: 5, pearl: 1 } } },
  { id: "valentine", name: "情人节", emoji: "💝", days: ["02-14"], mul: 1.2, gift: { stars: 10, items: { strawberry: 3, cocoa: 3 } } },
  { id: "sakura", name: "樱花祭", emoji: "🌸", days: ["04-01", "04-02", "04-03", "04-04", "04-05"], mul: 1.2, gift: { stars: 6, items: { sakura: 5, matcha: 2 } } },
  { id: "summer", name: "夏日祭", emoji: "🎐", days: ["08-01", "08-02", "08-03", "08-04", "08-05"], mul: 1.2, gift: { stars: 6, items: { watermelon: 3, honey: 2 } } },
  { id: "harvest", name: "丰收节", emoji: "🎃", days: ["10-01", "10-02", "10-03", "10-04", "10-05", "10-06", "10-07"], mul: 1.3, gift: { stars: 6, items: { pumpkin: 3, corn: 3 } } },
];
export function festivalOn(day) { return FESTIVALS.find((f) => (f.days && f.days.includes(day.slice(5))) || (f.dates && f.dates.includes(day))) || null; }
export function nextFestival(day) {
  for (let i = 1; i <= 120; i++) { const d = new Date(Date.parse(day + "T12:00:00Z") + i * 86400000).toISOString().slice(0, 10); const f = festivalOn(d); if (f) return { ...f, day: d, in: i }; }
  return null;
}
