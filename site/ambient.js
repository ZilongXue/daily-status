// v32 环境声和背景音乐：全部用 WebAudio 现场合成，不用音频素材。
//   海浪（棕噪声 + 慢慢起伏）、白天海鸥、夜里虫鸣、甩竿入水声，加一段很轻的生成式音乐（和弦垫底 + 八音盒）。
//   只在游戏模式里响；页面切到后台就静音；右上角 🔈/🔇（nest.mute）也管它。
//   浏览器要求用户先点一下才能出声，所以第一次点屏幕时才建 AudioContext。
// 用法：setAmbient({ game, sky, fishing, near })   sky = day/dawn/dusk/night，fishing = 正在钓鱼，near = 离海多近 0–1
//      ambientFx("plop" | "reel")

let ac = null, master = null, musicBus = null, natureBus = null, started = false;
let st = { game: false, sky: "day", fishing: false, near: 0.5 };
const muted = () => { try { return localStorage.getItem("nest.mute") === "1"; } catch (e) { return false; } };

function boot() {
  if (ac) return;
  try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
  natureBus = ac.createGain(); natureBus.gain.value = 1; natureBus.connect(master);
  // 音乐走一个小回声，听起来空一点
  musicBus = ac.createGain(); musicBus.gain.value = 0;
  const dl = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain(), lp = ac.createBiquadFilter();
  dl.delayTime.value = 0.42; fb.gain.value = 0.32; wet.gain.value = 0.35; lp.type = "lowpass"; lp.frequency.value = 2400;
  musicBus.connect(master); musicBus.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(wet); wet.connect(master);
  waves(); startMusic(); critters();
  started = true;
  apply();
}

/* ------------------------------------------------------------ 海浪：两层滤波噪声，音量跟着一个 6–9 秒的"呼吸"起伏 */
let waveGain = null, foamGain = null;
function noiseBuf(sec, brown) {
  const n = Math.floor(ac.sampleRate * sec), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
  // 首尾淡一下，循环时不咔哒
  const f = Math.floor(ac.sampleRate * 0.05);
  for (let i = 0; i < f; i++) { d[i] *= i / f; d[n - 1 - i] *= i / f; }
  return b;
}
function waves() {
  const mk = (brown, type, freq, q) => {
    const s = ac.createBufferSource(); s.buffer = noiseBuf(brown ? 6 : 4, brown); s.loop = true;
    const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ac.createGain(); g.gain.value = 0;
    s.connect(f).connect(g).connect(natureBus); s.start();
    return { g, f };
  };
  const low = mk(true, "lowpass", 520, 0.4), hi = mk(false, "bandpass", 1500, 0.6);
  waveGain = low.g; foamGain = hi.g;
  // 每一道浪：慢慢涌上来（2–3 秒），再退下去（3–5 秒）
  const swell = () => {
    if (!ac) return;
    const t = ac.currentTime, up = 1.8 + Math.random() * 1.2, down = 3 + Math.random() * 2, k = 0.6 + Math.random() * 0.4;
    const base = 0.05 + 0.1 * st.near, peak = (0.16 + 0.22 * st.near) * k;
    for (const [g, m] of [[waveGain, 1], [foamGain, 0.22]]) {
      g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t);
      g.gain.linearRampToValueAtTime(peak * m, t + up); g.gain.linearRampToValueAtTime(base * m, t + up + down);
    }
    hi.f.frequency.setValueAtTime(1200, t); hi.f.frequency.linearRampToValueAtTime(2200, t + up); hi.f.frequency.linearRampToValueAtTime(1100, t + up + down);
    setTimeout(swell, (up + down - 0.4) * 1000);
  };
  swell();
}

/* ------------------------------------------------------------ 海鸥（白天）/ 虫鸣（夜里） */
function gull() {
  const t = ac.currentTime + 0.05, n = 2 + Math.floor(Math.random() * 3), pan = ac.createStereoPanner ? ac.createStereoPanner() : null;
  const out = ac.createGain(); out.gain.value = 0.05 + Math.random() * 0.03;
  if (pan) { pan.pan.value = Math.random() * 1.6 - 0.8; out.connect(pan).connect(natureBus); } else out.connect(natureBus);
  for (let i = 0; i < n; i++) {
    const t0 = t + i * (0.32 + Math.random() * 0.1), o = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain();
    o.type = "sawtooth"; bp.type = "bandpass"; bp.frequency.value = 1700; bp.Q.value = 3;
    const f0 = 1500 + Math.random() * 300;
    o.frequency.setValueAtTime(f0, t0); o.frequency.linearRampToValueAtTime(f0 * 1.25, t0 + 0.05); o.frequency.exponentialRampToValueAtTime(f0 * 0.7, t0 + 0.26);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(1, t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
    o.connect(bp).connect(g).connect(out); o.start(t0); o.stop(t0 + 0.3);
  }
}
function crickets() {
  const t = ac.currentTime + 0.05, out = ac.createGain(); out.gain.value = 0.018; out.connect(natureBus);
  const f = 4200 + Math.random() * 600, bursts = 3 + Math.floor(Math.random() * 3);
  for (let b = 0; b < bursts; b++) for (let i = 0; i < 4; i++) {
    const t0 = t + b * 0.42 + i * 0.045, o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.value = f;
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(1, t0 + 0.008); g.gain.linearRampToValueAtTime(0, t0 + 0.03);
    o.connect(g).connect(out); o.start(t0); o.stop(t0 + 0.04);
  }
}
function critters() {
  const tick = () => {
    if (!ac) return;
    if (st.game && !muted() && !document.hidden) {
      if (st.sky === "night") crickets();
      else if (Math.random() < 0.55) gull();
    }
    setTimeout(tick, st.sky === "night" ? 2500 + Math.random() * 4000 : 9000 + Math.random() * 14000);
  };
  setTimeout(tick, 4000);
}

/* ------------------------------------------------------------ 音乐：慢慢换的和弦 + 稀疏的八音盒旋律（C 大调五声音阶），晚上更慢更低 */
const NOTE = (m) => 440 * Math.pow(2, (m - 69) / 12);
const PROG = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]; // Fmaj7 Em7 Dm7 Cmaj7
const PENTA = [60, 62, 64, 67, 69, 72, 74, 76, 79];
let chordI = 0, melI = 4;
function pad(notes, t, dur) {
  for (const m of notes) for (const det of [-4, 4]) {
    const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    o.type = "triangle"; o.frequency.value = NOTE(m - (st.sky === "night" ? 12 : 0)); o.detune.value = det;
    f.type = "lowpass"; f.frequency.value = 900;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.022, t + 2.2); g.gain.setValueAtTime(0.022, t + dur - 2.5); g.gain.linearRampToValueAtTime(0, t + dur + 0.5);
    o.connect(f).connect(g).connect(musicBus); o.start(t); o.stop(t + dur + 0.6);
  }
}
function bell(m, t, v = 1) {
  const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain();
  o.type = "sine"; o2.type = "sine"; o.frequency.value = NOTE(m); o2.frequency.value = NOTE(m) * 3.01; // 一点泛音，像八音盒
  const g2 = ac.createGain(); g2.gain.value = 0.18;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06 * v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0008, t + 1.8);
  o.connect(g); o2.connect(g2).connect(g); g.connect(musicBus);
  o.start(t); o2.start(t); o.stop(t + 1.9); o2.stop(t + 1.9);
}
function startMusic() {
  const bar = () => {
    if (!ac) return;
    const slow = st.sky === "night" ? 1.35 : 1, dur = 8 * slow, t = ac.currentTime + 0.1;
    if (st.game && !muted() && !document.hidden) {
      const ch = PROG[chordI % PROG.length]; chordI++;
      pad(ch, t, dur);
      // 一小节里 4–7 个音，随机走几步，偶尔停一下；音尽量落在和弦音附近
      let tt = t + 0.6;
      while (tt < t + dur - 1) {
        if (Math.random() < 0.72) {
          melI = Math.max(0, Math.min(PENTA.length - 1, melI + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)]));
          bell(PENTA[melI] + (st.sky === "night" ? -12 : 0), tt, 0.7 + Math.random() * 0.3);
        }
        tt += (0.9 + Math.random() * 0.9) * slow;
      }
    }
    setTimeout(bar, dur * 1000);
  };
  setTimeout(bar, 1500);
}

/* ------------------------------------------------------------ 一下一下的音效 */
export function ambientFx(k) {
  if (!ac || muted()) return;
  const t = ac.currentTime + 0.01;
  if (k === "plop") { // 浮漂落水：一声闷闷的"咚"，再带一点水花噪声
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.16);
    g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    o.connect(g).connect(natureBus); o.start(t); o.stop(t + 0.25);
    const s = ac.createBufferSource(); s.buffer = noiseBuf(0.3, false);
    const f = ac.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 2500;
    const g2 = ac.createGain(); g2.gain.setValueAtTime(0.06, t + 0.03); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    s.connect(f).connect(g2).connect(natureBus); s.start(t + 0.03);
  }
}

/* ------------------------------------------------------------ 状态 */
function apply() {
  if (!ac) return;
  const on = st.game && !muted() && !document.hidden, t = ac.currentTime;
  master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t);
  master.gain.linearRampToValueAtTime(on ? 1 : 0, t + (on ? 2.5 : 0.6));
  // 钓鱼时音乐让一让，海浪大一点
  musicBus.gain.setTargetAtTime(st.fishing ? 0.55 : 1, t, 1.5);
  natureBus.gain.setTargetAtTime(st.fishing ? 1.4 : 1, t, 1.5);
  if (on && ac.state === "suspended") ac.resume().catch(() => {});
}
export function setAmbient(s) {
  const prev = st;
  st = { ...st, ...s };
  if (st.game && !started) return; // 等第一次点屏幕
  if (prev.game !== st.game || prev.fishing !== st.fishing || prev.sky !== st.sky) apply();
}

const first = () => { if (st.game && !muted()) { boot(); removeEventListener("pointerdown", first, true); } };
addEventListener("pointerdown", first, true);
document.addEventListener("visibilitychange", apply);
// 🔈/🔇 是在别的模块里切的：每秒看一眼
let lastMute = muted();
setInterval(() => { const m = muted(); if (m !== lastMute) { lastMute = m; if (!m) first(); apply(); } }, 1000);
