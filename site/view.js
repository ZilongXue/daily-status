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
  const wantOpen = () => (manual ? manual === "open" : !!main.querySelector(".panel:not([hidden]), #tray:not([hidden]), #note-form:not([hidden])") || ($("#who-pick") && !$("#who-pick").hidden));
  // v19 游戏模式：抽屉平时完全收起（只留屏幕上的摇杆和按钮），☰ 或者打开面板时才拉起来
  function layout() {
    raf = 0;
    if (!on()) return;
    const open = wantOpen();
    body.classList.toggle("sheet-closed", !open);
    hud.querySelector("[data-hud=menu]").classList.toggle("on", open);
    if (land.matches) { body.classList.remove("sheet-peek"); body.style.removeProperty("--sheet"); return; }
    body.classList.remove("sheet-peek");
    handle.querySelector("span").textContent = "收起 ▾";
    body.style.setProperty("--sheet", open ? Math.max(200, Math.min(Math.round(innerHeight * 0.58), innerHeight - 160)) + "px" : "0px");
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
    manual = "peek";
    const S = window.NEST_SOCIAL;
    if (S && S.panel && S.panel()) S.openPanel(S.panel());
    for (const id of ["tray", "note-form"]) { const el = $("#" + id); if (el && !el.classList.contains("weapons")) el.hidden = true; }
    layout();
  }

  /* ---------------- 游戏模式的屏幕按钮：摇杆（左下）、情境按钮（右下）、背包 / 图鉴 / ☰ */
  const hud = document.createElement("div");
  hud.className = "game-hud";
  hud.innerHTML = `<div class="joy" aria-label="摇杆"><i></i></div>
    <div class="act-col" hidden></div>
    <div class="hud-row"><button type="button" data-hud="bag" title="背包">🎒</button><button type="button" data-hud="book" title="图鉴">📖</button><button type="button" data-hud="menu" title="更多">☰</button></div>`;
  scene.appendChild(hud);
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
    if (k === "menu") { if (wantOpen()) closeSheet(); else { manual = "open"; layout(); } return; }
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

  new MutationObserver((recs) => {
    if (recs.some((r) => r.type === "attributes" && r.target.matches(".panel, #tray, #note-form, #who-pick"))) manual = null;
    relayout();
  }).observe(social, { attributes: true, attributeFilter: ["hidden"], subtree: true, childList: true });
  addEventListener("resize", relayout);
  land.addEventListener("change", relayout);

  window.NEST_VIEW = { set: (v) => setMode(!!v, true), immersive: on, layout: relayout, closeSheet };
  // v26：App（安卓壳 / 装到桌面的网页）每次打开直接进游戏模式；浏览器里没选过也默认游戏模式，退出过就记住
  const inApp = /NestApp\//.test(navigator.userAgent) || matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  setMode(inApp || store.get(KEY) !== "0", false);
})();
