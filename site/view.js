// 沉浸模式（v16）：小岛铺满屏幕。竖屏时下面的面板变成可以上下拉的抽屉（平时只露出一排操作 + 标签），
// 横屏时面板放到右边一栏。选择记在这台设备上，下次打开直接是沉浸模式；手机上进入时顺便请求系统全屏（安卓 Chrome 能藏掉地址栏）。
(() => {
  const KEY = "nest.view";
  const $ = (q) => document.querySelector(q);
  const body = document.body, scene = $("#scene"), social = $("#social"), main = $("#social-main");
  if (!scene || !social || !main) return;
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const land = matchMedia("(orientation: landscape)");

  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "view-btn"; btn.id = "view-btn";
  scene.appendChild(btn);
  const handle = document.createElement("div");
  handle.className = "sheet-handle"; handle.innerHTML = "<i></i><span></span>";
  main.prepend(handle);

  let manual = null, raf = 0;
  const on = () => body.classList.contains("immersive");
  // 有面板 / 表情托盘 / 写纸条打开时抽屉自动拉起来；用户自己拉过就听用户的，直到面板开关又变了
  let diary = false, wasOpen = false;
  const wantOpen = () => (manual ? manual === "open" : diary || !!main.querySelector(".panel:not([hidden]), #tray:not([hidden]), #note-form:not([hidden])") || ($("#who-pick") && !$("#who-pick").hidden));
  // v68：现在开着哪些东西。只有它真的变了，才让"用户自己拉过"失效。以前是看到 hidden 被写了一次就算数——
  // 可 social.js 每次后台刷新（十几秒一次、对方上线、来新动态）都会重写一遍 hidden，值没变也触发，刚打开的手机就自己缩回去了
  const openKey = () => [...document.querySelectorAll("#social .panel, #tray, #note-form, #who-pick")].filter((el) => !el.hidden).map((el) => el.id).join();
  let lastOpen = openKey(), openedAt = -1e9;
  // v68：手机弹出来的那一小会儿不收点按：连点两下 📱 时，第二下会落在刚盖上来的手机 / 暗边上，等于打开又马上关掉
  // 用手指点下去的时间算，页面正卡着、点击晚到也认得出来
  const justOpened = (e) => e.timeStamp - openedAt < 400;
  // v19 游戏模式：抽屉平时完全收起（只留屏幕上的摇杆和按钮），☰ 或者打开面板时才拉起来
  function layout() {
    raf = 0;
    if (!on()) return;
    const open = wantOpen();
    body.classList.toggle("sheet-closed", !open);
    hud.querySelector("[data-hud=menu]").classList.toggle("on", open);
    if (open) body.classList.remove("tools-open");
    const opening = open && !wasOpen; wasOpen = open;
    if (opening) openedAt = performance.now();
    if (land.matches) { body.classList.remove("sheet-peek"); body.style.removeProperty("--sheet"); return; }
    body.classList.remove("sheet-peek");
    const hs = handle.querySelector("span"); if (hs.textContent !== "收起 ▾") hs.textContent = "收起 ▾"; // 不变就别写（写了会触发下面的 MutationObserver → 又 layout，一帧一帧循环下去）
    // v36 竖屏：面板不再从下面把小岛挤上去，而是一部"小手机"浮在游戏上面（岛不缩、镜头不动）
    if (body.style.getPropertyValue("--sheet") !== "0px") body.style.setProperty("--sheet", "0px");
    syncPhone(opening || !open);
  }
  const relayout = () => { if (!raf) raf = requestAnimationFrame(layout); };

  function setMode(want, user) {
    body.classList.toggle("immersive", want);
    store.set(KEY, want ? "1" : "0");
    btn.textContent = want ? "⤡" : "⛶";
    btn.title = want ? "退出游戏模式" : "全屏玩（游戏模式）";
    if (want) {
      manual = null;
      scrollTo(0, 0);
      layout();
      const de = document.documentElement;
      if (user && de.requestFullscreen && !document.fullscreenElement && matchMedia("(pointer: coarse)").matches) de.requestFullscreen({ navigationUI: "hide" }).catch(() => {});
    } else {
      body.classList.remove("sheet-peek", "sheet-closed");
      body.style.removeProperty("--sheet");
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      if (user) scene.scrollIntoView({ block: "start" });
    }
    dispatchEvent(new CustomEvent("nest:view", { detail: { immersive: want } }));
  }
  btn.addEventListener("click", () => setMode(!on(), true));

  // 抽屉：点一下把手切换；往上 / 往下划也行
  let downY = null;
  handle.addEventListener("pointerdown", (e) => { downY = e.clientY; handle.setPointerCapture(e.pointerId); });
  handle.addEventListener("pointerup", (e) => {
    if (downY == null) return;
    const dy = e.clientY - downY; downY = null;
    if (dy < -24) { manual = "open"; layout(); return; }
    closeSheet();
  });
  // 收起：顺手把打开的面板 / 托盘也关掉
  function closeSheet() {
    manual = "peek"; diary = false;
    const S = window.NEST_SOCIAL;
    if (S && S.panel && S.panel()) S.openPanel(S.panel());
    for (const id of ["tray", "note-form"]) { const el = $("#" + id); if (el && !el.classList.contains("weapons")) el.hidden = true; }
    lastOpen = openKey(); // 自己关的，不算"面板开关又变了"
    layout();
  }

  /* ---------------- v36 小岛手机：📱 打开是手机桌面（壁纸、小组件、App、Dock），点进 App 是那一页，‹ / Home 条回桌面 */
  const tabs = $("#tabs");
  if (tabs) for (const b of tabs.querySelectorAll("button")) { // "🏡 小屋" → 图标 + 名字（红点等子元素保留）
    const tn = [...b.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    if (!tn) continue;
    const m = tn.textContent.trim().match(/^(\S+)\s+(.+)$/);
    if (!m) continue;
    const ic = document.createElement("span"); ic.className = "ai"; ic.textContent = m[1];
    const lb = document.createElement("span"); lb.className = "al"; lb.textContent = m[2];
    b.replaceChild(lb, tn); b.prepend(ic);
  }
  const mk = (cls, html) => { const d = document.createElement("div"); d.className = cls; d.innerHTML = html; return d; };
  const app = (k, i, l) => `<button type="button" data-ph="${k}"><span class="ai">${i}</span><span class="al">${l}</span></button>`;
  // 状态栏：时间 · 灵动岛 · 信号电量
  const phTop = mk("ph-top", `<span class="ph-clock"></span><i class="ph-island"></i><span class="ph-sys"><i class="sig"><b></b><b></b><b></b><b></b></i><i class="bat"><b></b></i></span>`);
  const phBack = mk("ph-back", `<button type="button" aria-label="返回">‹</button><b></b><span></span>`);
  const phDate = mk("ph-date", "");
  const phApps = mk("ph-apps", [["book", "📖", "图鉴"], ["map", "🗺", "地图"], ["photo", "📷", "拍照"], ["earn", "💡", "怎么玩"], ["music", "🎵", "唱片机"], ["news", "📢", "公告"], ["exit", "↩️", "普通模式"]].map((a) => app(...a)).join(""));
  const phDock = mk("ph-dock", [["tab:bag", "🎒", "背包"], ["tab:farm", "🌱", "农场"], ["tab:dock", "🏝", "小岛"], ["diary", "📔", "日记"]].map((a) => app(...a)).join(""));
  const phHome = mk("ph-homebar", `<i></i>`);
  main.prepend(phTop);
  phTop.after(phBack);
  phBack.after(phDate);
  if (tabs) { tabs.append(...phApps.children); tabs.after(phApps); } // 和 6 个大标签排在同一个格子里
  else main.append(phApps);
  main.append(phDock, phHome);
  const phHost = tabs || phApps;
  // v52：只在文字真的变了才写。以前每次都重写 → 触发下面的 MutationObserver → 又排一次 layout → 又重写……
  // 等于手机（哪怕收着）每一帧都在改 DOM、重算样式，和 3D 抢主线程
  const setText = (el, t) => { if (el.textContent !== t) el.textContent = t; };
  let dateHtml = "";
  function tick() {
    const d = new Date();
    setText(phTop.querySelector(".ph-clock"), d.toTimeString().slice(0, 5));
    const wk = "日一二三四五六"[d.getDay()];
    const dh = `<b>${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}</b><span>${d.getMonth() + 1} 月 ${d.getDate()} 日 星期${wk}</span>`;
    if (dh !== dateHtml) { dateHtml = dh; phDate.innerHTML = dh; }
    // Dock 上的小岛也跟着亮红点
    const isl = tabs && tabs.querySelector("[data-top=dock]"), px = phDock.querySelector('[data-ph="tab:dock"]');
    if (isl && px) px.classList.toggle("dot", !!isl.querySelector(".dot:not([hidden])"));
  }
  tick(); setInterval(tick, 15000);
  let lastMode = "home:";
  // v52：手机正在弹出 / 收着的时候不做切页动画、不强制重排——以前第一次打开会同时跑机身弹出 + 整页滑入 + 图标逐个蹦，
  // 再加上一次同步重排，正好卡在动画第一帧
  function syncPhone(quiet) {
    const pan = main.querySelector(".panel:not([hidden])");
    const mode = pan ? "app" : diary ? "diary" : "home";
    const top = tabs && tabs.querySelector("button.on .al");
    setText(phBack.querySelector("b"), mode === "diary" ? "日记" : pan && pan.id === "earn" ? "怎么玩" : top ? top.textContent : "");
    const key = mode + ":" + (pan ? pan.id : "");
    if (quiet) {
      if (main.dataset.slide) { delete main.dataset.slide; main.classList.remove("ph-anim"); }
      if (key !== lastMode) { main.scrollTop = 0; lastMode = key; }
    } else if (key !== lastMode) { // 切页：进 App 从右边滑进来，回桌面从左边
      main.dataset.slide = mode === "home" ? "back" : lastMode.startsWith("home") ? "in" : "swap";
      main.classList.remove("ph-anim"); void main.offsetWidth; main.classList.add("ph-anim");
      if (mode !== "home" || lastMode !== "home:") main.scrollTop = 0;
      lastMode = key;
    }
    if (body.dataset.phone !== mode) body.dataset.phone = mode;
    tick();
  }
  function goHome() {
    const S = window.NEST_SOCIAL;
    if (diary) diary = false;
    else if (S && S.panel && S.panel()) S.openPanel(S.panel()); // 再点一次当前面板 = 收起，回到桌面
    lastOpen = openKey(); // 同上：不然刚回到桌面，下一帧手机就收起来了
    manual = "open"; layout();
  }
  phBack.querySelector("button").addEventListener("click", goHome);
  phHome.addEventListener("click", () => (body.dataset.phone === "home" ? closeSheet() : goHome()));
  const phClick = (e) => {
    const b = e.target.closest("[data-ph]"); if (!b) return;
    const S = window.NEST_SOCIAL, k = b.dataset.ph;
    if (k.startsWith("tab:")) { const t = tabs && tabs.querySelector(`[data-top=${k.slice(4)}]`); if (t) t.click(); return; }
    if (k === "book" || k === "earn") { manual = null; if (S && S.panel() !== k) S.openPanel(k); return; }
    if (k === "diary") { diary = true; manual = "open"; layout(); return; }
    closeSheet();
    if (k === "map") { const v = document.querySelector(".view-chips [data-view=top]"); if (v) v.click(); }
    if (k === "photo") { const c = $("#l-cam"); if (c) c.click(); }
    if (k === "music" && window.NEST_RECORD) window.NEST_RECORD.open();
    if (k === "news" && window.NEST_NEWS) window.NEST_NEWS.open();
    if (k === "exit") setMode(false, true);
  };
  phHost.addEventListener("click", phClick);
  phDock.addEventListener("click", phClick);
  // v52：寻宝 / 摆放这两条底栏是 position:fixed，可放在手机里面就被机身的 transform 框住了（手机收起时跟着缩没了）——挪到 body 下
  for (const id of ["edit-bar", "game-bar"]) { const el = $("#" + id); if (el) document.body.appendChild(el); }
  const dim = document.createElement("div");
  dim.className = "phone-dim";
  document.body.appendChild(dim);
  dim.addEventListener("click", (e) => { if (!justOpened(e)) closeSheet(); });
  social.addEventListener("click", (e) => { if (e.isTrusted && on() && justOpened(e)) { e.preventDefault(); e.stopPropagation(); } }, true);
  // 桌面上的"和对方"：会在岛上演出来 / 冒气泡的（送花、认错、晚安、钓鱼…），点完把手机收起来看；要接着选、接着写的留着
  const STAY = new Set(["feed", "acts", "moods", "note", "mute", "angry"]);
  main.addEventListener("click", (e) => { const b = e.target.closest("#actions [data-act]"); if (b && on() && !STAY.has(b.dataset.act)) closeSheet(); });

  /* ---------------- 游戏模式的屏幕按钮：摇杆（左下）、情境按钮（右下）、背包 / 图鉴 / ☰ */
  const hud = document.createElement("div");
  hud.className = "game-hud";
  hud.innerHTML = `<button type="button" class="hud-stat" aria-label="打开手机"><span class="hs-a"><b class="hs-season"></b><span class="hs-time"></span></span><span class="hs-b"><b>⭐ <i class="hs-star">0</i></b><b>🪙 <i class="hs-coin">0</i></b></span></button>
    <button type="button" class="tool-btn" aria-label="视角 / 拍照">📷</button>
    <div class="joy" aria-label="摇杆"><i></i></div>
    <div class="act-col" hidden></div>
    <div class="hud-row"><button type="button" data-hud="bag" title="背包">🎒</button><button type="button" data-hud="book" title="图鉴">📖</button><button type="button" data-hud="menu" title="手机">📱</button></div>`;
  scene.appendChild(hud);
  // v36 左上角常驻：季节 · 时间 · ⭐ · 🪙（不用打开面板也看得到）；右上角只留一个按钮，点开才展开视角 / 拍照 / 退出
  const SEA = { spring: ["🌸", "春"], summer: ["☀️", "夏"], autumn: ["🍁", "秋"], winter: ["❄️", "冬"] };
  function stat() {
    const day = new Date(Date.now() + 8 * 3600000), m = day.getUTCMonth() + 1;
    const se = SEA[m >= 3 && m <= 5 ? "spring" : m >= 6 && m <= 8 ? "summer" : m >= 9 && m <= 11 ? "autumn" : "winter"];
    hud.querySelector(".hs-season").textContent = `${se[0]} ${se[1]}`;
    hud.querySelector(".hs-time").textContent = new Date().toTimeString().slice(0, 5);
    const st = $("#stars"), co = $("#coins");
    hud.querySelector(".hs-star").textContent = st ? st.textContent : "0";
    hud.querySelector(".hs-coin").textContent = co ? co.textContent : "0";
  }
  stat(); setInterval(stat, 20000);
  for (const id of ["stars", "coins"]) { const el = $("#" + id); if (el) new MutationObserver(stat).observe(el, { childList: true, characterData: true, subtree: true }); }
  hud.querySelector(".hud-stat").addEventListener("click", () => { manual = "open"; layout(); });
  const toolBtn = hud.querySelector(".tool-btn");
  toolBtn.addEventListener("click", () => { const o = body.classList.toggle("tools-open"); toolBtn.textContent = o ? "✕" : "📷"; });
  addEventListener("nest:view", () => { body.classList.remove("tools-open"); toolBtn.textContent = "📷"; });
  // 展开后点了里面的按钮（地图 / 转视角除外）就收起来
  scene.addEventListener("click", (e) => { if (e.target.closest("#l-cam, .view-btn")) { body.classList.remove("tools-open"); toolBtn.textContent = "📷"; } }, true);
  // 情境按钮：走近某处，右下角冒出 1–3 个能直接做的事（v21）；状态变了（浇完水、喂完蛋）会自己刷新
  const actCol = hud.querySelector(".act-col");
  let acts = [], actSig = "", nearId = null;
  function renderActs(pulse) {
    const R = window.NEST3D;
    acts = nearId && R && R.nearActions ? R.nearActions() : [];
    const sig = acts.map((a) => a.label).join("|");
    actCol.hidden = !acts.length;
    if (sig === actSig && !pulse) return;
    actSig = sig;
    actCol.innerHTML = acts.map((a, i) => `<button type="button" class="act-btn ${i ? "small" : ""} ${pulse ? "pulse" : ""}" data-i="${i}">${a.label}</button>`).join("");
  }
  addEventListener("nest:near", (e) => { nearId = e.detail ? e.detail.id : null; actSig = ""; renderActs(true); });
  setInterval(() => { if (nearId && on()) renderActs(false); }, 1200);
  actCol.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-i]"); if (!b) return;
    const a = acts[+b.dataset.i]; if (!a) return;
    b.disabled = true;
    try { await a.use(); } finally { setTimeout(() => { actSig = ""; renderActs(false); }, 600); }
  });
  const actBtn = { get hidden() { return actCol.hidden; }, click: () => { const b = actCol.querySelector("[data-i='0']"); if (b) b.click(); } };
  hud.querySelector(".hud-row").addEventListener("click", (e) => {
    const b = e.target.closest("[data-hud]"); if (!b) return;
    const S = window.NEST_SOCIAL, k = b.dataset.hud;
    if (k === "menu") { if (wantOpen()) { if (!justOpened(e)) closeSheet(); } else { manual = "open"; layout(); } return; }
    if (S) { manual = null; if (S.panel() !== k) S.openPanel(k); }
  });
  // 摇杆：按住拖，松手停；按住期间每帧把方向交给 3D
  const joy = hud.querySelector(".joy"), knob = joy.querySelector("i");
  let jv = null, jraf = 0;
  const joyTick = () => { jraf = 0; if (!jv) return; const R = window.NEST3D; if (R && R.steer) R.steer(jv.x, jv.y); jraf = requestAnimationFrame(joyTick); };
  function joyAt(e) {
    const r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R0 = r.width / 2;
    let dx = (e.clientX - cx) / R0, dy = (e.clientY - cy) / R0;
    const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
    knob.style.transform = `translate(${dx * R0 * 0.55}px, ${dy * R0 * 0.55}px)`;
    jv = { x: dx, y: -dy };
    if (!jraf) jraf = requestAnimationFrame(joyTick);
  }
  joy.addEventListener("pointerdown", (e) => { e.preventDefault(); joy.setPointerCapture(e.pointerId); joy.classList.add("on"); joyAt(e); });
  joy.addEventListener("pointermove", (e) => { if (jv) joyAt(e); });
  const joyEnd = () => { jv = null; joy.classList.remove("on"); knob.style.transform = ""; const R = window.NEST3D; if (R && R.steer) R.steer(0, 0); };
  joy.addEventListener("pointerup", joyEnd); joy.addEventListener("pointercancel", joyEnd);
  // v26 浮动摇杆：在屏幕上任意地方按住拖，摇杆就挪到手指按下的地方（3D 那边负责走路，这里只画出来）
  addEventListener("nest:stick", (e) => {
    const d = e.detail || {};
    if (!d.on) { joy.classList.remove("float", "on"); joy.style.left = joy.style.top = ""; knob.style.transform = ""; return; }
    const r = hud.getBoundingClientRect(), R0 = joy.offsetWidth / 2 || 56;
    joy.classList.add("float", "on");
    joy.style.left = d.x0 - r.left - R0 + "px"; joy.style.top = d.y0 - r.top - R0 + "px";
    const k = (R0 * 0.55) / 56;
    knob.style.transform = `translate(${d.dx * k}px, ${d.dy * k}px)`;
  });
  // 电脑上：方向键 / WASD 也能走，空格 = 情境按钮
  const keys = new Set();
  const keyTick = () => {
    if (!keys.size || !on()) return;
    const x = (keys.has("ArrowRight") || keys.has("d") ? 1 : 0) - (keys.has("ArrowLeft") || keys.has("a") ? 1 : 0);
    const y = (keys.has("ArrowUp") || keys.has("w") ? 1 : 0) - (keys.has("ArrowDown") || keys.has("s") ? 1 : 0);
    const R = window.NEST3D; if (R && R.steer) R.steer(x, y);
    requestAnimationFrame(keyTick);
  };
  addEventListener("keydown", (e) => {
    if (!on() || /input|textarea/i.test((e.target && e.target.tagName) || "")) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(k)) { e.preventDefault(); if (!keys.size) requestAnimationFrame(keyTick); keys.add(k); }
    if (k === " " && !actBtn.hidden && !(window.NEST_REEL && window.NEST_REEL.active())) { e.preventDefault(); actBtn.click(); }
  });
  addEventListener("keyup", (e) => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; keys.delete(k); if (!keys.size) { const R = window.NEST3D; if (R && R.steer) R.steer(0, 0); } });

  const own = (n) => n && n.closest && n.closest(".ph-top, .ph-back, .ph-date, .ph-dock, .ph-homebar, .sheet-handle");
  new MutationObserver((recs) => {
    recs = recs.filter((r) => !own(r.target.nodeType === 1 ? r.target : r.target.parentElement));
    if (!recs.length) return;
    const k = openKey();
    if (k !== lastOpen) { lastOpen = k; manual = null; }
    relayout();
  }).observe(social, { attributes: true, attributeFilter: ["hidden"], subtree: true, childList: true });
  addEventListener("resize", relayout);
  land.addEventListener("change", relayout);

  window.NEST_VIEW = { set: (v) => setMode(!!v, true), immersive: on, layout: relayout, closeSheet };
  // v26：App（安卓壳 / 装到桌面的网页）每次打开直接进游戏模式；浏览器里没选过也默认游戏模式，退出过就记住
  const inApp = /NestApp\//.test(navigator.userAgent) || matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  setMode(inApp || store.get(KEY) !== "0", false);
})();
