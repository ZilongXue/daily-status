// v33 拉竿小游戏：稀有以上的鱼咬钩、点了"拉"以后进入。
// 右手边一条竖着的水道：鱼在里面上下乱窜，按住屏幕任意地方让绿色的"网"往上浮，松开往下沉。
// 鱼在网里时进度条涨，不在就掉；涨满 = 钓到，掉光 = 跑了。全程没脱网 = 完美（+1⭐）。
// 用墙钟计时（手机掉帧时不会变慢）。返回 Promise<{ ok, perfect }>。
import { skillLevel } from "./lifedata.js?v=61";

const DIFF = { rare: 0.32, epic: 0.58, legend: 0.82 };
const NAME = { rare: "稀有", epic: "史诗", legend: "传说" };

export function reelGame({ emoji = "🐟", name = "", rarity = "rare", who = "me", sound } = {}) {
  const diff = DIFF[rarity] ?? 0.4;
  let lv = 0;
  try { const st = window.NEST_LIFE && window.NEST_LIFE.state(); lv = skillLevel(((st && st.skill && st.skill[who]) || {}).fish || 0); } catch (e) { /* 没有就 0 级 */ }
  // v54 小猫（her）那边放宽：网更长、鱼游得慢一些、少乱窜，进度涨得快掉得慢、开局多给一截；恐龙（me）保持原样
  const easy = who === "her";
  const md = easy ? diff * 0.8 : diff; // 鱼的"难"：只影响游法
  const zoneH = easy ? Math.min(0.44, 0.35 - 0.08 * diff + 0.012 * lv) : Math.min(0.38, 0.31 - 0.1 * diff + 0.012 * lv); // 网的高度（占水道的比例），钓鱼等级越高越宽
  const firstTime = !localStorage.getItem("nest.reelSeen");
  try { localStorage.setItem("nest.reelSeen", "1"); } catch (e) { /* 无痕模式 */ }

  const el = document.createElement("div");
  el.className = "reel-ov r-" + rarity;
  el.innerHTML = `<div class="reel-head"><b>${emoji} ${NAME[rarity] || ""}的鱼上钩了！</b><small>${firstTime ? "按住屏幕让绿色的网往上浮，松开往下沉，把鱼罩住" : "按住往上 · 松开往下"}</small></div>
    <div class="reel-box"><div class="reel-prog"><i></i></div><div class="reel-track"><div class="reel-zone"></div><div class="reel-fish">${emoji}</div><div class="reel-bubbles"></div></div></div>
    <div class="reel-hold">按住</div>`;
  document.body.appendChild(el);
  const track = el.querySelector(".reel-track"), zoneEl = el.querySelector(".reel-zone"), fishEl = el.querySelector(".reel-fish"), progEl = el.querySelector(".reel-prog i"), holdEl = el.querySelector(".reel-hold");
  zoneEl.style.height = zoneH * 100 + "%";

  let holding = false;
  const down = (e) => { if (e.button > 0) return; holding = true; el.classList.add("holding"); e.preventDefault(); };
  const up = () => { holding = false; el.classList.remove("holding"); };
  el.addEventListener("pointerdown", down);
  addEventListener("pointerup", up); addEventListener("pointercancel", up);
  const key = (e) => { if (e.code === "Space") { holding = e.type === "keydown"; e.preventDefault(); } };
  addEventListener("keydown", key); addEventListener("keyup", key);

  // 状态：都在 0–1（水道底部 = 0）
  let z = 0, v = 0, f = 0.5, ft = 0.5, fv = 0, nextT = 0, p = easy ? 0.38 : 0.3, perfect = true, inZone = false, lastTick = 0;
  const t0 = performance.now();
  let last = t0;
  return new Promise((resolve) => {
    const end = (ok) => {
      cancelAnimationFrame(raf);
      removeEventListener("pointerup", up); removeEventListener("pointercancel", up); removeEventListener("keydown", key); removeEventListener("keyup", key);
      el.classList.add(ok ? "won" : "lost");
      el.querySelector(".reel-head").innerHTML = ok ? `<b>${perfect ? "✨ 完美！" : "钓到啦！"}</b><small>${perfect ? "一次都没让它溜出网 · +1⭐" : ""}</small>` : `<b>它挣脱了…</b><small>下次再来</small>`;
      if (sound) sound(ok ? "win" : "lose");
      try { navigator.vibrate && navigator.vibrate(ok ? [30, 40, 60] : 120); } catch (e) { /* 不支持 */ }
      setTimeout(() => { el.remove(); resolve({ ok, perfect: ok && perfect }); }, ok ? 700 : 900);
    };
    let raf = 0;
    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000), t = (now - t0) / 1000;
      last = now;
      // 网：按住往上加速，松开受重力往下，碰到底弹一下
      v += (holding ? 2.9 : -2.4) * dt;
      v = Math.max(-1.5, Math.min(1.5, v));
      z += v * dt;
      if (z < 0) { z = 0; v = -v * 0.35; }
      if (z > 1 - zoneH) { z = 1 - zoneH; v = Math.min(0, v); }
      // 鱼：隔一会儿换一个目标点游过去；越难的鱼换得越勤、游得越快，偶尔猛地窜一下
      if (t > nextT) {
        const dart = Math.random() < md * 0.45;
        ft = dart ? (f > 0.5 ? Math.random() * 0.25 : 0.75 + Math.random() * 0.25) : Math.max(0.03, Math.min(0.97, f + (Math.random() - 0.5) * (0.4 + md * 0.8)));
        nextT = t + (dart ? 0.5 : 0.7 + Math.random() * (1.6 - md * 1.1));
      }
      const spd = 0.6 + md * 1.9;
      fv += ((ft - f) * spd * 4 - fv * 2.2) * dt; // 弹簧 + 阻尼：游过去、晃一下停住
      f = Math.max(0.02, Math.min(0.98, f + fv * dt));
      // 进度
      inZone = f >= z && f <= z + zoneH;
      if (t > 0.4) {
        p += inZone ? (0.3 - diff * 0.08) * (easy ? 1.15 : 1) * dt : -(0.17 + diff * 0.12) * (easy ? 0.8 : 1) * dt;
        if (!inZone && t > 0.8) perfect = false;
      }
      // 画
      const H = track.clientHeight;
      zoneEl.style.transform = `translateY(${-z * H}px)`;
      fishEl.style.transform = `translate(-50%, ${-f * H}px) rotate(${Math.max(-25, Math.min(25, fv * 40))}deg)`;
      progEl.style.height = Math.max(0, Math.min(1, p)) * 100 + "%";
      progEl.style.background = p < 0.3 ? "#ff7a6b" : p < 0.65 ? "#ffcf5a" : "#6fd66f";
      el.classList.toggle("in", inZone);
      holdEl.textContent = holding ? "往上拉…" : "按住";
      if (inZone && sound && now - lastTick > 140) { lastTick = now; sound("tick"); }
      if (p >= 1) return end(true);
      if (p <= 0 || t > 30) return end(false);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  });
}
