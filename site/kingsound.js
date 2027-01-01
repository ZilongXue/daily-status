// 鱼王剧情的声音（v82）：全部现场合成，不下载音频。八音盒 + 水声 + 几个小音效，跟着游戏的静音开关走
let ctx = null, out = null, echo = null, water = null;
const muted = () => { try { return localStorage.getItem("nest.mute") === "1"; } catch { return false; } };
export function wake() { // 要在手指点下去的那一刻调用，手机才肯出声
  if (!ctx) {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
    try { ctx = new A(); } catch { return null; }
    out = ctx.createGain(); out.gain.value = 0.55; out.connect(ctx.destination);
    echo = ctx.createDelay(1); echo.delayTime.value = 0.27;
    const fb = ctx.createGain(), lp = ctx.createBiquadFilter(); fb.gain.value = 0.28; lp.type = "lowpass"; lp.frequency.value = 2400;
    echo.connect(lp); lp.connect(fb); fb.connect(echo); lp.connect(out);
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}
const ok = () => ctx && !muted();
export const hz = (n) => 440 * 2 ** ((n - 69) / 12);
// 八音盒的一个音
export function pluck(n, { v = 0.2, at = 0, long = 1.5 } = {}) {
  if (!ok()) return;
  const t = ctx.currentTime + at, g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0005, t + long);
  g.connect(out); g.connect(echo);
  for (const [k, a] of [[1, 1], [2, 0.28], [4.02, 0.12]]) { const o = ctx.createOscillator(), q = ctx.createGain(); o.frequency.value = hz(n) * k; q.gain.value = a; o.connect(q); q.connect(g); o.start(t); o.stop(t + long + 0.05); if (k === 1) o.onended = () => g.disconnect(); }
}
function sweep(f0, f1, dur, { v = 0.15, type = "sine", at = 0 } = {}) {
  if (!ok()) return;
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
}
let NB = null;
function noise(dur, f0, f1, v, q = 1, at = 0) {
  if (!ok()) return;
  if (!NB) { NB = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = ctx.currentTime + at, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = NB; s.loop = true; f.type = "bandpass"; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(0.05, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
  s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + dur + 0.05);
}
export const S = {
  tap: () => pluck(79, { v: 0.08, long: 0.4 }),
  page: () => noise(0.22, 2600, 900, 0.1, 0.7),
  bubble: (k = 0) => sweep(320 + k * 60, 760 + k * 90, 0.11, { v: 0.1 }),
  charge: () => noise(0.42, 500, 1900, 0.3, 1.1),
  ready: () => sweep(260, 520, 0.5, { v: 0.05, type: "triangle" }),
  lock: () => pluck(88, { v: 0.12, long: 0.5 }),
  brush: (k = 0) => [74, 79, 83, 86].forEach((n, i) => pluck(n + k * 2, { v: 0.2, at: i * 0.055 })),
  bump: () => { sweep(190, 70, 0.22, { v: 0.35 }); noise(0.2, 900, 300, 0.16); },
  puff: () => noise(0.16, 700, 1500, 0.14, 2),
  splash: () => { noise(0.9, 2600, 700, 0.4, 0.5); noise(0.3, 900, 2600, 0.2, 0.6); },
  leap: () => { noise(0.5, 700, 3200, 0.3, 0.7); [67, 71, 74, 79, 83].forEach((n, i) => pluck(n, { v: 0.14, at: i * 0.07 })); },
  cork: () => { sweep(220, 900, 0.07, { v: 0.3 }); noise(0.12, 1600, 500, 0.1); },
  win: () => [67, 71, 74, 79, 83, 86, 91].forEach((n, i) => pluck(n, { v: 0.2, at: i * 0.1, long: 2.2 })),
};
// 第一片信对应的旋律（一共六段，凑齐六位鱼王才是完整的一首）；停在半句上
export const TUNE = [74, 76, 79, 81, 83, 81, 79, 76, 74, 79, 81, 79, /**/ 74, 76, 79, 81, 83, 86, 83, 81, 79, 81, 83, 81, /**/ 83, 86, 88, 86, 83, 81, 79, 81, 83, 81, 79, 86];
export function playTune(from = 0, to = 12, { v = 0.16, beat = 0.3 } = {}) { TUNE.slice(from, to).forEach((n, i) => { pluck(n, { v, at: i * beat, long: 1.8 }); if (i % 4 === 0) pluck([55, 52, 48, 50][(i / 4 + from / 12) % 4 | 0], { v: v * 0.7, at: i * beat, long: 2.4 }); }); }
// 水声 + 很轻的分解和弦；返回停掉的函数
export function ambience({ level = 0.05 } = {}) {
  if (!ctx) return { set() {}, stop() {} };
  if (!NB) noise(0.01, 400, 400, 0.0006);
  if (!NB) { NB = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = NB; s.loop = true; f.type = "lowpass"; f.frequency.value = 420; g.gain.value = 0;
  s.connect(f); f.connect(g); g.connect(out); s.start();
  const apply = () => g.gain.setTargetAtTime(muted() ? 0 : level, ctx.currentTime, 0.4); apply();
  const CH = [[55, 62, 67, 71], [52, 59, 64, 71], [48, 55, 64, 67], [50, 57, 62, 69]];
  let i = 0, soft = 0.045, gap = 420;
  let id = 0; const tick = () => { const c = CH[(i >> 3) % 4]; pluck(c[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]], { v: soft, long: 1.6 }); i++; if (i % 8 === 0) apply(); id = setTimeout(tick, gap); }; tick();
  return { set(o) { if (o.level != null) { level = o.level; apply(); } if (o.cut) f.frequency.setTargetAtTime(o.cut, ctx.currentTime, 0.3); if (o.soft != null) soft = o.soft; if (o.gap) gap = o.gap; }, stop() { clearTimeout(id); g.gain.setTargetAtTime(0, ctx.currentTime, 0.25); setTimeout(() => { try { s.stop(); g.disconnect(); } catch { /* 已经停了 */ } }, 1500); } };
}
