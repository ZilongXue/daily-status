// 茶道小游戏（v21 樱花岛茶屋）：在茶碗上左右来回快速划（像用茶筅打抹茶那样写"川"字），泡沫越打越满。
// 4 秒里划得越勤，泡沫越细越满。故意做得宽松：随便来回划划就能到六成以上。
// window.NEST_WHISK.play() → Promise<{ q }>   q：0..1 泡沫程度（≥0.6 算打得好）
(() => {
  let running = false;
  function play() {
    if (running) return Promise.resolve({ q: 0 });
    running = true;
    const el = document.createElement("div");
    el.className = "whisk";
    el.innerHTML = `<div class="whisk-box">
      <p class="whisk-t">🍵 来回快速划，把抹茶打出泡沫！</p>
      <div class="whisk-bowl"><div class="whisk-tea"><i class="whisk-foam"></i></div><span class="whisk-tool">🎋</span></div>
      <div class="whisk-bar"><i></i></div>
      <p class="whisk-h">剩 <b>4.0</b> 秒</p></div>`;
    document.body.appendChild(el);
    const bowl = el.querySelector(".whisk-bowl"), foam = el.querySelector(".whisk-foam"), tool = el.querySelector(".whisk-tool"), bar = el.querySelector(".whisk-bar i"), left = el.querySelector(".whisk-h b");
    let q = 0, lastX = null, dir = 0, moved = 0, t0 = performance.now(), started = false;
    const DUR = 4000;
    return new Promise((resolve) => {
      function onMove(e) {
        const r = bowl.getBoundingClientRect(), x = e.clientX;
        tool.style.left = Math.max(0, Math.min(r.width, x - r.left)) + "px";
        tool.style.top = Math.max(0, Math.min(r.height, e.clientY - r.top)) + "px";
        if (lastX != null) {
          const dx = x - lastX;
          moved += Math.abs(dx);
          const d = Math.sign(dx);
          if (d && d !== dir && moved > r.width * 0.18) { dir = d; moved = 0; q = Math.min(1, q + 0.045); if (navigator.vibrate) try { navigator.vibrate(8); } catch {} }
        }
        lastX = x;
        if (!started) { started = true; t0 = performance.now(); }
      }
      const down = (e) => { e.preventDefault(); lastX = e.clientX; bowl.setPointerCapture && bowl.setPointerCapture(e.pointerId); };
      bowl.addEventListener("pointerdown", down);
      bowl.addEventListener("pointermove", onMove);
      function frame() {
        const k = started ? (performance.now() - t0) / DUR : 0;
        foam.style.transform = `scale(${0.15 + q * 0.95})`;
        foam.style.opacity = 0.35 + q * 0.65;
        bar.style.width = q * 100 + "%";
        left.textContent = Math.max(0, (DUR * (1 - k)) / 1000).toFixed(1);
        if (k >= 1) {
          running = false;
          el.querySelector(".whisk-t").textContent = q >= 0.85 ? "细腻的泡沫！完美 ✨" : q >= 0.6 ? "打得很好 🍵" : "有点稀，不过也能喝～";
          setTimeout(() => el.remove(), 900);
          resolve({ q: Math.round(q * 100) / 100 });
          return;
        }
        requestAnimationFrame(frame);
      }
      // 8 秒都没开始划：自动结束
      setTimeout(() => { if (!started) { started = true; t0 = performance.now() - DUR; } }, 8000);
      requestAnimationFrame(frame);
    });
  }
  window.NEST_WHISK = { play, active: () => running };
})();
