// 化石挖掘小游戏（v25 火山岛）：5×4 的土格子里埋着 2 块化石（每块占 2 格），铲子能挖 10 下。
// 挖开的格子旁边有化石的话会闪一下 ✨（提示往旁边挖）。碰到化石的任意一格就算挖到了这块；石头格要挖两下。
// window.NEST_DIG.play() → Promise<{ found }>   found：挖到几块（0..2），具体是哪块骨头由后端决定
(() => {
  let running = false;
  const C = 5, R = 4, TAPS = 10;
  function layout() {
    const cell = Array.from({ length: C * R }, () => ({ bone: -1, rock: false, dug: false, hits: 0 }));
    const idx = (c, r) => r * C + c;
    for (let b = 0; b < 2; b++) {
      for (let tries = 0; tries < 50; tries++) {
        const h = Math.random() < 0.5, c = Math.floor(Math.random() * (h ? C - 1 : C)), r = Math.floor(Math.random() * (h ? R : R - 1));
        const a = idx(c, r), z = h ? idx(c + 1, r) : idx(c, r + 1);
        if (cell[a].bone < 0 && cell[z].bone < 0) { cell[a].bone = cell[z].bone = b; break; }
      }
    }
    let rocks = 0;
    while (rocks < 3) { const i = Math.floor(Math.random() * cell.length); if (cell[i].bone < 0 && !cell[i].rock) { cell[i].rock = true; rocks++; } }
    return cell;
  }
  function play() {
    if (running) return Promise.resolve({ found: 0 });
    running = true;
    const cell = layout();
    const el = document.createElement("div");
    el.className = "mini-ov dig";
    el.innerHTML = `<div class="mini-box">
      <p class="mini-t">🦴 挖化石！闪 ✨ 的格子旁边有骨头</p>
      <div class="dig-grid">${cell.map((x, i) => `<button class="dig-c${x.rock ? " rock" : ""}" data-i="${i}"></button>`).join("")}</div>
      <p class="mini-h">🪏 还能挖 <b>${TAPS}</b> 下 · 挖到 <b class="dig-n">0</b> / 2 块</p></div>`;
    document.body.appendChild(el);
    const btns = [...el.querySelectorAll(".dig-c")], left = el.querySelector(".mini-h b"), nEl = el.querySelector(".dig-n");
    let taps = TAPS, done = false;
    const found = new Set();
    const near = (i) => {
      const c = i % C, r = Math.floor(i / C);
      for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) {
        const cc = c + dc, rr = r + dr;
        if ((dc || dr) && cc >= 0 && cc < C && rr >= 0 && rr < R) { const x = cell[rr * C + cc]; if (x.bone >= 0 && !x.dug) return true; }
      }
      return false;
    };
    const fully = (b) => cell.every((x) => x.bone !== b || x.dug);
    return new Promise((resolve) => {
      function finish() {
        if (done) return;
        done = true; running = false;
        // 没挖到的化石露一下在哪
        cell.forEach((x, i) => { if (x.bone >= 0 && !x.dug) btns[i].classList.add("miss"); });
        el.querySelector(".mini-t").textContent = found.size === 2 ? "两块都挖到了！🦴🦴" : found.size === 1 ? "挖到一块化石！🦴" : "今天运气不太好…明天再来";
        setTimeout(() => el.remove(), 1300);
        resolve({ found: found.size });
      }
      function refreshHints() {
        cell.forEach((x, i) => { if (x.dug && x.bone < 0) btns[i].classList.toggle("warm", near(i)); });
      }
      el.querySelector(".dig-grid").addEventListener("click", (e) => {
        const b = e.target.closest(".dig-c");
        if (!b || done) return;
        const i = +b.dataset.i, x = cell[i];
        if (x.dug || taps <= 0) return;
        taps--; left.textContent = taps;
        if (x.rock && x.hits === 0) { x.hits = 1; b.classList.add("cracked"); if (navigator.vibrate) try { navigator.vibrate(10); } catch {} }
        else {
          x.dug = true;
          b.classList.add("dug");
          if (x.bone >= 0) {
            b.classList.add("bone"); b.textContent = "🦴";
            found.add(x.bone); nEl.textContent = found.size;
            if (navigator.vibrate) try { navigator.vibrate([10, 30, 10]); } catch {}
          }
        }
        refreshHints();
        if ((found.size === 2 && fully(0) && fully(1)) || taps <= 0) setTimeout(finish, 350);
      });
      // 一分钟都没挖完：自动结束
      setTimeout(finish, 60000);
    });
  }
  window.NEST_DIG = { play, active: () => running };
})();
