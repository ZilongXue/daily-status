// 烤东西小游戏（v25）：雪岛篝火烤棉花糖 / 火山岛熔岩石烤鱼。按住烤，颜色到"金黄"那一段时松手。
// 按住时火候一点点往上走（每次快慢有一点点不同）；松手就算烤好了。超过太多会烤焦（自动结束）。
// window.NEST_ROAST.play({ kind: "mallow" | "grill", label }) → Promise<{ q, d }>   q：0..1 烤得好不好（≥0.75 金黄）
(() => {
  let running = false;
  const ZONE = [0.6, 0.88], BURN = 1.25;
  // 火候 d → 颜色（生 → 金黄 → 焦）
  const STOPS = { mallow: [[0, "#fffaf2"], [0.45, "#f8e7c4"], [0.74, "#e6a84a"], [0.95, "#9a5a26"], [1.2, "#2d211c"]], grill: [[0, "#9fc3d6"], [0.45, "#c9b48a"], [0.74, "#d08a3a"], [0.95, "#7a4320"], [1.2, "#221813"]] };
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  function colorAt(kind, d) {
    const S = STOPS[kind] || STOPS.mallow;
    for (let i = 1; i < S.length; i++) if (d <= S[i][0]) { const [a, ca] = S[i - 1], [b, cb] = S[i], k = (d - a) / (b - a), A = hex(ca), B = hex(cb); return `rgb(${A.map((v, j) => Math.round(v + (B[j] - v) * k)).join(",")})`; }
    return S[S.length - 1][1];
  }
  function quality(d) {
    if (d >= ZONE[0] && d <= ZONE[1]) return 0.75 + 0.25 * (1 - Math.abs(d - 0.74) / 0.14);
    if (d < ZONE[0]) return Math.max(0.1, (d / ZONE[0]) * 0.6);
    return Math.max(0, 0.6 - (d - ZONE[1]) * 1.6);
  }
  function play(o = {}) {
    if (running) return Promise.resolve({ q: 0, d: 0 });
    running = true;
    const kind = o.kind === "grill" ? "grill" : "mallow";
    const el = document.createElement("div");
    el.className = "mini-ov roast " + kind;
    el.innerHTML = `<div class="mini-box">
      <p class="mini-t">${kind === "grill" ? "🍖 按住烤鱼，金黄的时候松手！" : "🔥 按住烤棉花糖，金黄的时候松手！"}</p>
      <div class="roast-stage"><div class="roast-stick"><i class="roast-food"></i></div><div class="roast-fire">${kind === "grill" ? "🪨" : "🔥"}</div></div>
      <div class="roast-bar"><b style="left:${ZONE[0] / BURN * 100}%;width:${(ZONE[1] - ZONE[0]) / BURN * 100}%"></b><i></i></div>
      <button class="roast-btn">按住烤 🔥</button>
      <p class="mini-h">${o.label ? o.label + " · " : ""}松手就烤好了</p></div>`;
    document.body.appendChild(el);
    const food = el.querySelector(".roast-food"), stick = el.querySelector(".roast-stick"), mark = el.querySelector(".roast-bar i"), btn = el.querySelector(".roast-btn"), title = el.querySelector(".mini-t");
    let hold = false, d = 0, held = false, done = false, last = performance.now();
    const rate = 0.36 * (0.88 + Math.random() * 0.24); // 每秒火候（大约 2 秒到金黄）
    return new Promise((resolve) => {
      function finish() {
        if (done) return;
        done = true; running = false;
        removeEventListener("pointerup", up); removeEventListener("pointercancel", up); removeEventListener("keydown", kd); removeEventListener("keyup", ku);
        const q = Math.round(quality(d) * 100) / 100;
        title.textContent = d > BURN - 0.01 ? "烤焦啦…不过还能吃 😅" : q >= 0.9 ? "完美的金黄色！✨" : q >= 0.75 ? "烤得刚刚好 😋" : d < ZONE[0] ? "还有点生…" : "有点焦了～";
        btn.disabled = true;
        setTimeout(() => el.remove(), 1000);
        resolve({ q, d: Math.round(d * 100) / 100 });
      }
      const down = (e) => { if (done) return; e.preventDefault(); hold = held = true; btn.classList.add("on"); };
      const up = () => { if (!hold) return; hold = false; btn.classList.remove("on"); if (held) finish(); };
      const kd = (e) => { if (e.code === "Space" && !e.repeat) { down(e); } }, ku = (e) => { if (e.code === "Space") up(); };
      btn.addEventListener("pointerdown", down); el.querySelector(".roast-stage").addEventListener("pointerdown", down);
      addEventListener("pointerup", up); addEventListener("pointercancel", up); addEventListener("keydown", kd); addEventListener("keyup", ku);
      function frame(now) {
        if (done) return;
        const dt = Math.min(0.2, (now - last) / 1000); last = now; // 火候按真实时间走
        if (hold) d += dt * rate * (1 + 0.25 * Math.sin(now / 170)); // 火苗忽大忽小
        food.style.background = colorAt(kind, d);
        food.style.boxShadow = d > 0.6 ? `0 0 ${Math.min(14, (d - 0.6) * 30)}px rgba(255,140,40,.6)` : "none";
        stick.style.transform = hold ? `translateY(10px) rotate(${Math.sin(now / 90) * 3}deg)` : "none";
        mark.style.left = Math.min(100, (d / BURN) * 100) + "%";
        if (d >= BURN) return finish();
        requestAnimationFrame(frame);
      }
      // 12 秒都没按：自动结束（算生的）
      setTimeout(() => { if (!held) finish(); }, 12000);
      requestAnimationFrame((n) => { last = n; frame(n); });
    });
  }
  window.NEST_ROAST = { play, active: () => running };
})();
