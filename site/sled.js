// 滑雪橇小游戏（v25 雪岛）：三条道从山上滑下来，左右换道 —— 吃雪花 ❄️、捡礼物 🎁，躲开松树 🌲。
// 20 秒，越滑越快。故意做得宽松：随便滑滑就有 60 分以上，认真一点能过 200。
// 点画面左边 / 右边、左右划，或者 ← → / A D 换道。
// window.NEST_SLED.play() → Promise<{ score }>
(() => {
  let running = false;
  const DUR = 20, LANES = 3;
  const ITEMS = { flake: { e: "❄️", pts: 5 }, gift: { e: "🎁", pts: 20 }, tree: { e: "🌲", pts: -15 } };
  function play() {
    if (running) return Promise.resolve({ score: 0 });
    running = true;
    const el = document.createElement("div");
    el.className = "mini-ov sled";
    el.innerHTML = `<div class="mini-box">
      <p class="mini-t">🛷 滑雪橇！吃雪花、捡礼物，躲开松树</p>
      <canvas class="sled-cv"></canvas>
      <p class="mini-h"><span class="sled-s">0 分</span> · <span class="sled-l">20</span> 秒 · 点左右 / 划动换道</p></div>`;
    document.body.appendChild(el);
    const cv = el.querySelector(".sled-cv"), ctx = cv.getContext("2d"), sEl = el.querySelector(".sled-s"), lEl = el.querySelector(".sled-l");
    const W = Math.min(300, innerWidth * 0.82), H = Math.min(420, innerHeight * 0.56), dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.scale(dpr, dpr);
    const laneX = (i) => W * (0.2 + 0.3 * i);
    let lane = 1, x = laneX(1), score = 0, t = 0, t0 = 0, last = performance.now(), crash = 0, started = false, spawnIn = 0.6, row = 0, pops = [];
    const things = [], deco = [];
    for (let i = 0; i < 10; i++) deco.push({ side: i % 2, y: (i / 10) * H, s: 0.7 + Math.random() * 0.5 });
    const move = (d) => { lane = Math.max(0, Math.min(LANES - 1, lane + d)); started = true; };
    // 输入：点左半边 / 右半边、划动、键盘
    let sx = null;
    const down = (e) => { e.preventDefault(); sx = e.clientX; };
    const up = (e) => {
      if (sx == null) return;
      const dx = e.clientX - sx, r = cv.getBoundingClientRect();
      if (Math.abs(dx) > 24) move(dx > 0 ? 1 : -1); else move(e.clientX - r.left < r.width / 2 ? -1 : 1);
      sx = null;
    };
    const kd = (e) => { if (["ArrowLeft", "KeyA"].includes(e.code)) { move(-1); e.preventDefault(); } if (["ArrowRight", "KeyD"].includes(e.code)) { move(1); e.preventDefault(); } };
    cv.addEventListener("pointerdown", down); cv.addEventListener("pointerup", up); addEventListener("keydown", kd);
    // 一排一排地出东西：大多是雪花（有时一串），偶尔礼物，松树不会把三条道都堵死
    function spawn() {
      row++;
      const free = [0, 1, 2];
      const nTree = t < 3 ? 0 : Math.random() < 0.35 + t * 0.012 ? (Math.random() < 0.25 ? 2 : 1) : 0;
      for (let k = 0; k < nTree; k++) { const i = free.splice(Math.floor(Math.random() * free.length), 1)[0]; things.push({ k: "tree", lane: i, y: -30 }); }
      if (free.length && Math.random() < 0.8) {
        const i = free[Math.floor(Math.random() * free.length)];
        const k = Math.random() < 0.1 ? "gift" : "flake";
        things.push({ k, lane: i, y: -30 });
        if (k === "flake" && Math.random() < 0.4) things.push({ k: "flake", lane: i, y: -70 });
      }
    }
    return new Promise((resolve) => {
      function end() {
        running = false;
        removeEventListener("keydown", kd);
        el.querySelector(".mini-t").textContent = score >= 200 ? `太厉害了！${score} 分 🏆` : score >= 120 ? `滑得真好！${score} 分 ✨` : `${score} 分，再来一次会更好～`;
        setTimeout(() => el.remove(), 1100);
        resolve({ score: Math.max(0, Math.round(score)) });
      }
      function frame(now) {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (started) { if (!t0) t0 = now; t = (now - t0) / 1000; } // 计时按真实时间（手机卡的时候也是 20 秒）
        const speed = (started ? 170 + t * 9 : 60) * (crash > 0 ? 0.45 : 1);
        crash = Math.max(0, crash - dt);
        x += (laneX(lane) - x) * Math.min(1, dt * 14);
        if (started) { spawnIn -= dt; if (spawnIn <= 0) { spawn(); spawnIn = Math.max(0.3, 0.5 - t * 0.008); } }
        // 画雪道
        ctx.clearRect(0, 0, W, H);
        const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#e8f2ff"); g.addColorStop(1, "#ffffff");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = "rgba(120,160,220,.25)"; ctx.lineWidth = 2; ctx.setLineDash([10, 14]); ctx.lineDashOffset = -(t * speed) % 24;
        for (const lx of [W * 0.35, W * 0.65]) { ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, H); ctx.stroke(); }
        ctx.setLineDash([]);
        // 两边的小松树（只是装饰，跟着滑动）
        ctx.font = "18px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        for (const d of deco) { d.y += speed * dt * 0.9; if (d.y > H + 20) d.y -= H + 40; ctx.globalAlpha = 0.55; ctx.font = `${16 * d.s}px serif`; ctx.fillText("🌲", d.side ? W - 10 : 10, d.y); }
        ctx.globalAlpha = 1;
        // 东西往下滚，碰到雪橇就算
        const py = H - 54;
        ctx.font = "26px serif";
        for (let i = things.length - 1; i >= 0; i--) {
          const o = things[i];
          o.y += speed * dt;
          const ox = laneX(o.lane);
          if (!o.hit && Math.abs(o.y - py) < 22 && Math.abs(ox - x) < W * 0.12) {
            o.hit = true;
            const it = ITEMS[o.k];
            score = Math.max(0, score + it.pts);
            pops.push({ x: ox, y: py - 20, s: (it.pts > 0 ? "+" : "") + it.pts, c: it.pts > 0 ? "#2f7fd8" : "#e0452d", t: 0 });
            if (o.k === "tree") { crash = 0.6; if (navigator.vibrate) try { navigator.vibrate(40); } catch {} }
            else if (navigator.vibrate) try { navigator.vibrate(6); } catch {}
          }
          if (o.y > H + 30 || (o.hit && o.k !== "tree")) { things.splice(i, 1); continue; }
          ctx.globalAlpha = o.hit ? 0.4 : 1;
          ctx.fillText(ITEMS[o.k].e, ox, o.y);
        }
        ctx.globalAlpha = 1;
        // 雪橇（撞树时晃一下）
        ctx.save(); ctx.translate(x, py); ctx.rotate(crash > 0 ? Math.sin(crash * 30) * 0.3 : (laneX(lane) - x) * 0.004);
        ctx.font = "34px serif"; ctx.fillText("🛷", 0, 0); ctx.restore();
        // 雪橇后面的雪雾
        ctx.fillStyle = "rgba(255,255,255,.8)";
        for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(x + (Math.random() - 0.5) * 20, py + 18 + Math.random() * 8, 3 + Math.random() * 3, 0, 7); ctx.fill(); }
        // 加分飘字
        ctx.font = "bold 15px system-ui";
        for (let i = pops.length - 1; i >= 0; i--) { const p = pops[i]; p.t += dt; p.y -= dt * 40; ctx.globalAlpha = Math.max(0, 1 - p.t / 0.8); ctx.fillStyle = p.c; ctx.fillText(p.s, p.x, p.y); if (p.t > 0.8) pops.splice(i, 1); }
        ctx.globalAlpha = 1;
        if (!started) { ctx.fillStyle = "rgba(40,60,90,.75)"; ctx.font = "bold 16px system-ui"; ctx.fillText("点一下左边 / 右边开始", W / 2, H * 0.4); }
        sEl.textContent = Math.round(score) + " 分";
        lEl.textContent = Math.max(0, Math.ceil(DUR - t));
        if (t >= DUR) return end();
        requestAnimationFrame(frame);
      }
      // 10 秒都没动：自动开始
      setTimeout(() => { started = true; }, 10000);
      requestAnimationFrame((n) => { last = n; frame(n); });
    });
  }
  window.NEST_SLED = { play, active: () => running };
})();
