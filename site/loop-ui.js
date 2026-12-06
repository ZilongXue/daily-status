// v29 核心循环的界面：技能、工坊（加工机器）、小岛复兴（心愿清单）、海边咖啡馆、金币店、节日礼物。
// 状态都在 /life（worker/src/life.js），这里只画面板、发操作。life-ui.js 拉到新状态时会发 "nest:life"。
import { FISH } from "./fishdata.js?v=57";
import * as L from "./lifedata.js?v=57";

const S = window.NEST_SOCIAL, N = window.NEST_LIFE;
const $ = (q, el = document) => el.querySelector(q);
const { esc, fmt, itemInfo } = N;
const life = () => N.state();
const PANELS = { skills: "#l-skills", workshop: "#l-workshop", revive: "#l-revive", dream: "#l-dream", coinshop: "#l-coinshop" };
const other = () => (S.me() === "me" ? "her" : "me");
const hm = (ms) => { const m = Math.max(0, Math.ceil(ms / 60000)); return m >= 60 ? `${Math.floor(m / 60)} 小时${m % 60 ? ` ${m % 60} 分` : ""}` : `${m} 分钟`; };

function boot() {
  const wal = $("#wallet");
  for (const [id, sel] of Object.entries(PANELS)) {
    if (!$(sel)) wal.insertAdjacentHTML("beforeend", `<div class="panel lpanel" id="${sel.slice(1)}" hidden></div>`);
    S.PANELS[id] = sel;
  }
  addEventListener("nest:panel", () => setTimeout(render, 0));
  addEventListener("nest:life", render);
  setInterval(() => { if (!document.hidden && S.panel() === "workshop") render(); }, 30000);
  document.addEventListener("click", onClick, true);
  // 打开页面时如果已经停在这几个面板上（比如刚升级完），补画一次
  if (S.panel() && PANELS[S.panel()]) { const k = S.panel(); S.openPanel(k); S.openPanel(k); }
  render();
}

function render() {
  festChip();
  const p = S.panel(), st = life();
  if (!st || !PANELS[p]) return;
  const el = $(PANELS[p]);
  if (!el) return;
  el.hidden = false;
  el.innerHTML = { skills: skillsHtml, workshop: workshopHtml, revive: reviveHtml, dream: dreamHtml, coinshop: coinshopHtml }[p](st);
}

/* ------------------------------------------------------------ 节日 */
function festChip() {
  const st = life(), head = $(".wallet-head");
  if (!head) return;
  let b = $("#fest-chip");
  const f = st && st.fest;
  if (!f || f.claimed) { if (b) b.remove(); return; }
  if (!b) { head.insertAdjacentHTML("beforeend", `<button type="button" class="mini fest-chip" id="fest-chip" data-loop="fest"></button>`); b = $("#fest-chip"); }
  b.textContent = `${f.emoji} ${f.name}礼物`;
}

/* ------------------------------------------------------------ 技能 */
function skillRow(xp, k) {
  const lv = L.skillLevel(xp), lo = L.SKILL_XP[lv], hi = L.SKILL_XP[Math.min(10, lv + 1)];
  const frac = lv >= 10 ? 1 : (xp - lo) / (hi - lo);
  const P = L.SKILL_PERKS[k], next = Object.keys(P).map(Number).find((n) => n > lv);
  const got = Object.keys(P).map(Number).filter((n) => n <= lv);
  return `<div class="skill-row"><div class="skill-top"><b>${L.SKILLS[k].emoji} ${L.SKILLS[k].name}</b><span>Lv.${lv}</span><small class="muted">${lv >= 10 ? "满级" : `${xp - lo} / ${hi - lo}`}</small></div>
    <div class="meter"><i style="width:${Math.round(frac * 100)}%"></i></div>
    <small class="muted">${next ? `${next} 级：${esc(P[next])}` : "全部解锁啦"}${got.length ? ` · 已有：${got.map((n) => esc(P[n])).join("、")}` : ""}</small></div>`;
}
function skillsHtml(st) {
  const mine = st.skill[S.me()] || {}, theirs = st.skill[other()] || {};
  return `<p class="muted small">每个人有自己的三条技能，做对应的事涨经验。等级越高，越常出 🥈 银星、🥇 金星，也会解锁新本事。分工合作更快哦</p>
    <h4>${S.me() === "her" ? "你" : "你"}的技能</h4>${["fish", "farm", "cook"].map((k) => skillRow(mine[k] || 0, k)).join("")}
    <h4>${esc(S.whoName(other()))}的技能</h4>${["fish", "farm", "cook"].map((k) => { const lv = L.skillLevel(theirs[k] || 0); return `<span class="chip">${L.SKILLS[k].emoji} ${L.SKILLS[k].name} Lv.${lv}</span>`; }).join(" ")}
    <p class="muted small">经验：钓到普通鱼 +3、稀有 +6、史诗 +12、传说 +25；每收一块地 +4；做一道菜 +2～9；从工坊收一件加工品 +3（算料理）</p>`;
}

/* ------------------------------------------------------------ 工坊 */
function workshopHtml(st) {
  const ms = st.machines || [], T = Date.now();
  const max = st.repaired && st.repaired.warehouse ? L.MACHINE_MAX_BIG : L.MACHINE_MAX;
  const ready = ms.filter((m) => m.done && T >= m.done && (m.item || L.MACHINES[m.kind].auto)).length;
  const card = (m) => {
    const M = L.MACHINES[m.kind];
    let body;
    if (M.auto) body = T >= m.done ? `<b class="ok">🍯 蜂蜜好了</b>` : `<small>下一批：${hm(m.done - T)}</small><div class="meter"><i style="width:${Math.round((T - m.start) / (m.done - m.start) * 100)}%"></i></div>`;
    else if (!m.item) body = `<button class="mini" data-loop="mpick" data-id="${m.id}">放东西进去</button>`;
    else {
      const out = `p:${m.kind}:${m.item}`;
      body = T >= m.done ? `<b class="ok">${itemInfo(out).emoji} ${esc(itemInfo(out).name)}${L.QICON[m.q]} 好了</b>`
        : `<small>${esc(itemInfo(out).name)}${L.QICON[m.q]} · 还要 ${hm(m.done - T)}</small><div class="meter"><i style="width:${Math.round((T - m.start) / (m.done - m.start) * 100)}%"></i></div>`;
    }
    return `<div class="mach ${m.done && T >= m.done ? "ready" : ""}"><span class="emo">${M.emoji}</span><b>${M.name}</b>${body}</div>`;
  };
  const buy = Object.entries(L.MACHINES).map(([k, M]) => {
    const n = ms.filter((m) => m.kind === k).length, full = n >= max;
    return `<button class="item ${!full && st.coins >= M.price ? "" : "poor"}" data-loop="mbuy" data-k="${k}" ${full ? "disabled" : ""}><span class="emo">${M.emoji}</span><b>${M.name}</b><small>${esc(M.desc)}</small><small>${full ? `已经 ${n} 台（最多 ${max}）` : `🪙 ${fmt(M.price)} · 有 ${n} 台`}</small></button>`;
  }).join("");
  return `<p class="muted small">机器摆在工坊里，放进原料就开始做，到点了来收。成品和原料一样有品质（金星胡萝卜腌出来就是金星腌菜），卖价是原料的两三倍，心愿清单和咖啡馆也要用。</p>
    ${ready ? `<p><button class="bigbtn" data-loop="mcollect">✨ 全部收取 ×${ready}</button></p>` : ""}
    ${ms.length ? `<div class="mach-grid">${ms.map(card).join("")}</div>` : `<p class="muted">还没有机器。先买一个腌菜坛试试？</p>`}
    <h4>🛒 买机器（金币）</h4><div class="shop">${buy}</div>
    ${st.repaired && st.repaired.warehouse ? `<p class="muted small">🏚 仓库修好了：每种机器最多 5 台，加工快 25%</p>` : `<p class="muted small">修好「小岛复兴」里的码头仓库以后，每种机器能买到 5 台，加工也会更快</p>`}`;
}
function pickModal(id) {
  const st = life(), m = (st.machines || []).find((x) => x.id === id);
  if (!m) return;
  const ks = Object.keys(st.bag).filter((k) => st.bag[k] > 0 && L.canProcess(m.kind, k, FISH));
  const rows = ks.flatMap((k) => {
    const q = (st.q && st.q[k]) || [0, 0], cnt = [st.bag[k] - q[0] - q[1], q[0], q[1]];
    return cnt.map((n, qi) => (n ? `<button class="item" data-loop="mload" data-id="${id}" data-v="${k}" data-q="${qi}"><span class="emo">${itemInfo(k).emoji}</span><b>${L.QICON[qi]}${esc(itemInfo(k).name)}</b><small>×${n} → 🪙${fmt(Math.round(L.sellPrice(`p:${m.kind}:${k}`, FISH) * L.QMUL[qi]))}</small></button>` : ""));
  }).join("");
  const M = L.MACHINES[m.kind];
  N.modal(`<h3>${M.emoji} ${M.name}</h3><p class="muted small">能放：${M.takes}。${M.hours} 小时左右做好。</p>${rows ? `<div class="shop">${rows}</div>` : `<p class="muted">背包里没有能放进去的东西</p>`}<p><button data-l="closem">算了</button></p>`);
}

const collect = () => N.act("mcollect", {}, (j) => { S.sfx("chime"); S.burst && S.burst(); S.say(`收了 ${Object.entries(j.got).map(([k, n]) => N.chip(k, n)).join("、")} 放进背包 🎒${(j.ups || []).map((u) => ` · 🍳 料理升到 ${u.lv} 级！`).join("")}`); });

/* ------------------------------------------------------------ 清单（小岛复兴 / 咖啡馆共用） */
// 交完以后的庆祝：修好一处 / 交齐一张 / 咖啡馆盖好一期。返回 true = 已经说过了
function giveMsg(isCafe, j) {
  if (isCafe && j.built) {
    const C = L.CAFE.stages[j.stage - 1];
    N.card("☕", j.done ? "海边咖啡馆开张啦！" : `咖啡馆第 ${j.stage} 期「${C.name}」完工！`, `<p>${j.done ? "岛民们都来了，以后每天都有进账" : C.income ? `从今天起每天进账 🪙${fmt(C.income)}` : "地基打好了，岛上已经能看到工地啦"}</p><p class="gain">+${5 + j.stage * 2} ⭐</p>`);
    S.burst && S.burst();
    return true;
  }
  if (!isCafe && j.siteDone) {
    const S0 = L.SITES[j.site];
    N.card(S0.emoji, `${S0.name}修好啦！`, `<p>${esc(S0.perk)}</p><p class="gain">+🪙${fmt(j.reward.coins)}${j.reward.stars ? ` +${j.reward.stars} ⭐` : ""}</p><p class="muted small">回到小岛上看看，新的${S0.name}已经立起来了</p>`);
    S.burst && S.burst();
    return true;
  }
  if (!isCafe && j.boardDone) { N.card("📜", "清单交齐啦！", `<p class="gain">+🪙${fmt(j.reward.coins)}${j.reward.stars ? ` +${j.reward.stars} ⭐` : ""}</p>`); return true; }
  return false;
}
// 现在能交的格子（不含金币格：金币要自己决定投多少）
function giveList(st, which) {
  const out = [];
  if (!st) return out;
  if (which !== "cafe") {
    const open = L.SITE_ORDER.find((k) => !(st.repaired || {})[k]);
    if (open) {
      const S0 = L.SITES[open], W = (st.wish && st.wish[open]) || [];
      S0.boards.forEach((B, bi) => B.need.forEach((sp, i) => { const have = (W[bi] || [])[i] || 0; if (sp.k !== "coins" && have < sp.n && canGive(st, sp) > 0) out.push({ op: "wish_give", body: { site: open, board: bi, slot: i } }); }));
    }
  }
  if (which !== "wish" && st.cafe && st.cafe.stage < L.CAFE.stages.length) {
    const stg = L.CAFE.stages[st.cafe.stage], got = st.cafe.got || [];
    stg.need.forEach((sp, i) => { if (sp.k !== "coins" && (got[i] || 0) < sp.n && canGive(st, sp) > 0) out.push({ op: "cafe_give", body: { slot: i } }); });
  }
  return out;
}
// 走到告示板 / 咖啡馆跟前：一口气把能交的都交了（每格交到够数为止）
let giving = false;
async function giveAll(which) {
  if (giving) return;
  const list = giveList(life(), which);
  if (!list.length) return S.say("背包里暂时没有清单上要的东西");
  giving = true;
  let n = 0, said = false;
  try {
    for (const x of list) {
      try { const j = await N.api(x.op, x.body); n += j.gave || 0; said = giveMsg(x.op === "cafe_give", j) || said; } catch (e) { /* 前面交的可能已经把东西用掉了，跳过这一格 */ }
    }
  } finally { giving = false; }
  await N.refresh();
  S.sfx("pop");
  if (!said) S.say(n ? `交了 ${n} 个 📜 清单又近了一步` : "没交上…再看看清单");
}
function canGive(st, sp) {
  if (sp.k === "coins") return st.coins;
  let n = 0;
  for (const k of Object.keys(st.bag)) {
    if (!(st.bag[k] > 0) || !L.specMatch(sp.k, k, FISH)) continue;
    const q = (st.q && st.q[k]) || [0, 0];
    n += sp.q === 2 ? q[1] : sp.q === 1 ? q[0] + q[1] : st.bag[k];
  }
  return n;
}
function slotHtml(st, sp, have, data) {
  const nm = L.specName(sp, FISH), done = have >= sp.n, can = canGive(st, sp);
  const amt = sp.k === "coins" ? `🪙${fmt(have)} / ${fmt(sp.n)}` : `${have} / ${sp.n}`;
  return `<div class="wish-slot ${done ? "done" : ""}"><span class="emo">${nm.emoji}</span><span class="wish-name">${esc(nm.name)}</span><span class="wish-amt">${amt}</span>
    ${done ? `<span class="ok">✅</span>` : can ? `<button class="mini" ${data}>${sp.k === "coins" ? "投入" : `交 ${Math.min(can, sp.n - have)}`}</button>` : `<small class="muted">还没有</small>`}
    <div class="meter"><i style="width:${Math.min(100, Math.round(have / sp.n * 100))}%"></i></div></div>`;
}

/* ------------------------------------------------------------ 小岛复兴 */
function reviveHtml(st) {
  const rep = st.repaired || {}, open = L.SITE_ORDER.find((k) => !rep[k]);
  const doneList = L.SITE_ORDER.filter((k) => rep[k]).map((k) => {
    const S0 = L.SITES[k];
    return `<div class="site done"><b>${S0.emoji} ${S0.name} ✅</b><small>${esc(S0.perk)}</small>${k === "bridge" ? (st.forageToday ? `<small class="muted">今天已经去桥那头采过了</small>` : `<button class="mini" data-loop="forage">🧺 去桥那头采东西</button>`) : ""}</div>`;
  }).join("");
  let cur = "";
  if (open) {
    const S0 = L.SITES[open], W = (st.wish && st.wish[open]) || S0.boards.map((b) => b.need.map(() => 0));
    cur = `<div class="site cur"><h4>${S0.emoji} ${S0.name}</h4><p class="muted small">现在是${esc(S0.broken)}。三张清单都交齐就能修好：<b>${esc(S0.perk)}</b>，岛上也会出现新的${S0.name}。</p>
      ${S0.boards.map((B, bi) => {
        const bdone = B.need.every((sp, i) => (W[bi][i] || 0) >= sp.n);
        return `<div class="wish-board ${bdone ? "done" : ""}"><div class="wish-head"><b>📜 ${esc(B.name)}</b><small>${bdone ? "✅ 交齐了" : `奖励 🪙${fmt(B.reward.coins)}${B.reward.stars ? ` +${B.reward.stars}⭐` : ""}`}</small></div>
          ${B.need.map((sp, i) => slotHtml(st, sp, W[bi][i] || 0, `data-loop="wish" data-site="${open}" data-b="${bi}" data-s="${i}"`)).join("")}</div>`;
      }).join("")}</div>`;
  } else cur = `<p class="first">🎉 小岛上坏掉的地方都修好啦！</p>`;
  const locked = L.SITE_ORDER.filter((k) => !rep[k] && k !== open).map((k) => `<span class="chip muted">🔒 ${L.SITES[k].emoji} ${L.SITES[k].name}</span>`).join(" ");
  return `${festHtml(st)}<p class="muted small">岛上有四处坏掉的地方，按顺序修。交东西的时候先交品质刚好够的，金星的会留到需要金星的格子。</p>
    ${doneList}${cur}${locked ? `<p class="small">之后要修：${locked}</p>` : ""}`;
}
function festHtml(st) {
  const f = st.fest;
  if (f) return `<div class="fest"><b>${f.emoji} 今天是${esc(f.name)}！</b><small>出货多卖 ${Math.round((f.mul - 1) * 100)}%</small>${f.claimed ? `<small class="muted">礼物领过啦</small>` : `<button class="mini" data-loop="fest">🎁 领节日礼物</button>`}</div>`;
  const nx = L.nextFestival(new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10));
  const se = L.SEASONS[st.season] || {};
  return `<p class="muted small">${se.emoji || ""} 现在是${se.name || ""}天${nx ? ` · 下一个节日：${nx.emoji} ${nx.name}（${nx.in} 天后）` : ""}</p>`;
}

/* ------------------------------------------------------------ 海边咖啡馆 */
function dreamHtml(st) {
  const C = L.CAFE, c = st.cafe || { stage: 0, got: [] }, n = C.stages.length;
  const steps = C.stages.map((x, i) => `<span class="cafe-step ${i < c.stage ? "done" : i === c.stage ? "cur" : ""}">${i < c.stage ? "✅" : i + 1} ${esc(x.name)}</span>`).join("");
  const income = c.stage ? C.stages[c.stage - 1].income : 0;
  let body;
  if (c.stage >= n) body = `<p class="first">☕ 咖啡馆开张啦！岛民天天来坐，每天进账 🪙${fmt(income)}（零点结算时一起入账）</p>`;
  else {
    const stg = C.stages[c.stage], got = c.got && c.got.length ? c.got : stg.need.map(() => 0);
    body = `<div class="wish-board"><div class="wish-head"><b>第 ${c.stage + 1} 期：${esc(stg.name)}</b><small>${stg.income ? `盖好以后每天 +🪙${fmt(stg.income)}` : "打好地基才能往上盖"}</small></div>
      ${stg.need.map((sp, i) => slotHtml(st, sp, got[i] || 0, `data-loop="cafe" data-s="${i}"`)).join("")}</div>`;
  }
  return `<p class="muted small">你们俩一起盖的大工程。分 ${n} 期，每期要一笔金币和一些物资，可以慢慢攒、一点一点交。盖到第二期起每天都有进账，全部盖完岛上会出现一家海边咖啡馆。</p>
    <div class="cafe-steps">${steps}</div>${income && c.stage < n ? `<p class="small">现在每天进账 🪙${fmt(income)}</p>` : ""}${body}`;
}

/* ------------------------------------------------------------ 金币店 */
function coinshopHtml(st) {
  const T = st.tools || {};
  const rods = Object.entries(L.COIN_SHOP).map(([k, it]) => {
    if (T[k]) return `<div class="item done"><span class="emo">${it.emoji}</span><b>${esc(it.name)}</b><small>✅ 已经在用</small></div>`;
    const locked = it.needs && !T[it.needs];
    return `<button class="item ${st.coins >= it.price && !locked ? "" : "poor"}" data-l="coinbuy" data-v="${k}" ${locked ? "disabled" : ""}><span class="emo">${it.emoji}</span><b>${esc(it.name)}</b><small>${esc(it.desc)}</small><small>${locked ? "先买上一级" : "🪙 " + fmt(it.price)}</small></button>`;
  }).join("");
  return `<div class="coin-bar"><b>🪙 ${fmt(st.coins)}</b><span class="muted small">金币靠出货箱赚，用来买让小岛更能赚钱的东西</span></div>
    <h4>🎣 鱼竿</h4><div class="shop">${rods}</div>
    <h4>🛠 加工机器</h4><p class="small">腌菜坛 🪙1,200 · 熏鱼架 🪙1,500 · 果酱锅 🪙2,000 · 蜂箱 🪙3,000 <button class="mini" data-panel="workshop">去工坊买</button></p>
    <h4>🌱 菜地</h4><p class="small">种子、扩地（🪙800）、洒水器（🪙1,500）都在菜地里买 <button class="mini" data-panel="farm">去菜地</button></p>
    <p class="muted small">装饰、衣服、扭蛋用的是 ⭐ 星星，在旁边的「扭蛋」「装饰」里</p>`;
}

/* ------------------------------------------------------------ 点击 */
async function onClick(ev) {
  const b = ev.target.closest("[data-loop]");
  if (!b) return;
  ev.preventDefault(); ev.stopPropagation();
  const d = b.dataset, st = life();
  switch (d.loop) {
    case "mbuy": {
      const M = L.MACHINES[d.k];
      if (st.coins < M.price) return S.say(`金币不够哦，还差 🪙${fmt(M.price - st.coins)}`);
      if (!confirm(`花 🪙${fmt(M.price)} 买一台${M.name}？`)) return;
      return N.act("mbuy", { kind: d.k }, () => { S.sfx("chime"); S.say(`${M.emoji} ${M.name}装好啦${M.auto ? "，36 小时后来收蜂蜜" : "，点「放东西进去」开工"}`); });
    }
    case "mpick": return pickModal(Number(d.id));
    case "mload": N.closeModal(); return N.act("mload", { id: Number(d.id), item: d.v, q: Number(d.q) }, (j) => { S.sfx("pop"); S.say(`开工啦，${hm(j.machine.done - Date.now())}后来收`); });
    case "mcollect": return collect();
    case "wish": case "cafe": {
      const isCafe = d.loop === "cafe";
      let n;
      const sp = isCafe ? L.CAFE.stages[st.cafe.stage].need[Number(d.s)] : L.SITES[d.site].boards[Number(d.b)].need[Number(d.s)];
      if (sp.k === "coins") {
        const have = isCafe ? (st.cafe.got[Number(d.s)] || 0) : ((st.wish[d.site] || [])[Number(d.b)] || [])[Number(d.s)] || 0;
        const left = sp.n - have, dflt = Math.min(left, st.coins);
        const a = prompt(`投入多少金币？（还差 ${left}，钱包里有 ${st.coins}）`, String(dflt));
        n = Math.floor(Number(a));
        if (!(n > 0)) return;
      }
      const body = isCafe ? { slot: Number(d.s), n } : { site: d.site, board: Number(d.b), slot: Number(d.s), n };
      return N.act(isCafe ? "cafe_give" : "wish_give", body, (j) => { S.sfx("pop"); if (!giveMsg(isCafe, j)) S.say(`交了 ${sp.k === "coins" ? "🪙" + fmt(j.gave) : j.gave + " 个"} 📜`); });
    }
    case "forage": return N.act("forage", {}, (j) => { S.sfx("pop"); S.say(`在桥那头采到了 ${Object.entries(j.got).map(([k, n]) => N.chip(k, n)).join("、")} 🧺`); });
    case "fest": return N.act("fest_claim", {}, (j) => { const f = st.fest || {}; N.card(f.emoji || "🎁", `${f.name || "节日"}快乐！`, `<p>${Object.entries(j.items).map(([k, n]) => N.chip(k, n)).join(" · ")}</p><p class="gain">+${j.stars} ⭐</p>`); S.burst && S.burst(); });
  }
}

/* ------------------------------------------------------------ v30：岛上的出货箱 / 工坊 / 告示板 / 咖啡馆（loop3d.js 摆的实物） */
const openPanel = (k) => (S.openGroupPanel ? S.openGroupPanel(k) : S.openPanel(k));
window.NEST_LOOP = {
  open: (id) => ({ shipbin: () => N.shipModal(), workshop: () => openPanel("workshop"), wishboard: () => openPanel("revive"), cafe: () => openPanel("dream") }[id] || (() => {}))(),
  giveable: (st) => giveList(st, "wish").length,
};
window.NEST_ACTIONS = window.NEST_ACTIONS || {};
Object.assign(window.NEST_ACTIONS, {
  shipbin: () => {
    const st = life(), v = (st && st.ship && st.ship.value) || 0;
    const at = new Date(((st && st.ship && st.ship.next) || L.shipNext()) + 8 * 3600000).toISOString().slice(11, 16);
    return [{ label: v ? `📦 放东西（${at} 收 🪙${fmt(v)}）` : "📦 出货箱：放东西 / 马上卖", use: () => N.shipModal() }];
  },
  workshop: () => {
    const st = life();
    if (!st) return null;
    const T = Date.now(), ms = st.machines || [], A = [];
    const ready = ms.filter((m) => m.done && T >= m.done && (m.item || L.MACHINES[m.kind].auto)).length;
    if (ready) A.push({ label: `✨ 收成品 ×${ready}`, use: collect });
    const idle = ms.filter((m) => !m.item && !L.MACHINES[m.kind].auto && Object.keys(st.bag).some((k) => st.bag[k] > 0 && L.canProcess(m.kind, k, FISH)));
    if (idle.length) A.push({ label: `${L.MACHINES[idle[0].kind].emoji} 放原料${idle.length > 1 ? `（空着 ${idle.length} 台）` : ""}`, use: () => pickModal(idle[0].id) });
    A.push({ label: ms.length ? "🛠 看看工坊" : "🛠 买一台机器", use: () => openPanel("workshop") });
    return A;
  },
  wishboard: () => {
    const st = life();
    if (!st) return null;
    const n = giveList(st, "wish").length, A = [];
    if (n) A.push({ label: `📜 交清单（${n} 格能交）`, use: () => giveAll("wish") });
    A.push({ label: "📜 看小岛复兴清单", use: () => openPanel("revive") });
    if (st.cafe && st.cafe.stage === 0) A.push({ label: "☕ 咖啡馆工程", use: () => openPanel("dream") });
    return A;
  },
  cafe: () => {
    const st = life();
    if (!st || !st.cafe) return null;
    const n = giveList(st, "cafe").length, A = [];
    if (n) A.push({ label: `☕ 交材料（${n} 格能交）`, use: () => giveAll("cafe") });
    A.push({ label: st.cafe.stage >= L.CAFE.stages.length ? "☕ 坐一会儿" : "☕ 咖啡馆进度", use: () => openPanel("dream") });
    return A;
  },
});

boot();
