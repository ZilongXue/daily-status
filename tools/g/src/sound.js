// 八音盒《友谊地久天长》（公版曲子）+ 几个音效，WebAudio 现场合成。第一次点屏幕之后才出声。
let ac = null, out = null, mus = null, timer = 0, muted = false, vol = 0.5;
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
// [音高（MIDI）, 拍数]；F 大调
const A = [[60, 1], [65, 1.5], [65, .5], [65, 1], [69, 1], [67, 1.5], [65, .5], [67, 1], [69, 1], [65, 1.5], [65, .5], [69, 1], [72, 1], [74, 3], [74, 1], [72, 1.5], [69, .5], [69, 1], [65, 1], [67, 1.5], [65, .5], [67, 1], [69, 1], [65, 1.5], [62, .5], [62, 1], [60, 1], [65, 3]];
const B = [[74, 1], [72, 1.5], [69, .5], [69, 1], [65, 1], [67, 1.5], [65, .5], [67, 1], [74, 1], [72, 1.5], [69, .5], [69, 1], [72, 1], [74, 3], [74, 1], [72, 1.5], [69, .5], [69, 1], [65, 1], [67, 1.5], [65, .5], [67, 1], [69, 1], [65, 1.5], [62, .5], [62, 1], [60, 1], [65, 3]];
const CH = [[41, 57, 60], [36, 55, 64], [41, 57, 60], [46, 58, 62], [41, 57, 60], [36, 55, 64], [38, 58, 65], [41, 57, 60]];
function note(f, t, d, g, type = "sine", to = mus) { const o = ac.createOscillator(), v = ac.createGain(); o.type = type; o.frequency.value = f; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + 0.008); v.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(v).connect(to); o.start(t); o.stop(t + d + 0.05); }
const bell = (m, t, g) => { note(hz(m + 12), t, 2.2, g); note(hz(m + 12) * 3.01, t, 0.5, g * 0.22); note(hz(m), t, 1.4, g * 0.3, "triangle"); };
function play() { // 一遍 = 两段；排完一遍再排下一遍
  const q = 60 / 84; let t = ac.currentTime + 0.25;
  for (const part of [A, B]) { let b = 0; part.forEach(([m, d]) => { bell(m, t + b * q + Math.random() * 0.012, 0.13); b += d; }); CH.forEach((c, i) => { const s = t + (1 + i * 4) * q; c.forEach((m, k) => { note(hz(m), s + k * 0.05, 3.4, k ? 0.028 : 0.05, "triangle"); if (k) note(hz(m + 12), s + (k + 0.5) * q, 1.2, 0.03); }); }); t += 32 * q; }
  timer = setTimeout(play, (t - ac.currentTime - 0.3) * 1000);
}
function noise(d, f, g, q = 0.7, type = "lowpass", t0 = 0, f2 = f) { const n = ac.sampleRate * d, b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain(), t = ac.currentTime + t0; s.buffer = b; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, t); fl.frequency.exponentialRampToValueAtTime(f2, t + d); v.gain.value = g; s.connect(fl).connect(v).connect(out); s.start(t); }
const level = (s = 0.4) => out && out.gain.setTargetAtTime(muted || document.hidden ? 0 : 0.8, ac.currentTime, s);
export const sound = {
  start() { if (ac) { ac.resume && ac.resume(); return; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    out = ac.createGain(); out.gain.value = 0; out.connect(ac.destination); mus = ac.createGain(); mus.gain.value = vol; mus.connect(out);
    const d = ac.createDelay(1), fb = ac.createGain(), w = ac.createGain(); d.delayTime.value = 0.36; fb.gain.value = 0.34; w.gain.value = 0.3; mus.connect(d); d.connect(fb); fb.connect(d); d.connect(w); w.connect(out);
    level(1); play(); document.addEventListener("visibilitychange", () => { level(0.1); if (!document.hidden) ac.resume(); }); },
  mute(m) { muted = m; level(0.08); },
  cue(k) { if (!ac || muted || document.hidden) return; const t = ac.currentTime;
    if (k === "fw") { noise(0.5, 700, 0.1, 0.5, "lowpass", 0.75, 120); noise(0.9, 5200, 0.018, 0.8, "bandpass", 0.95); }
    else if (k === "snap") { noise(0.05, 3200, 0.3, 1, "bandpass"); noise(0.06, 2200, 0.26, 1, "bandpass", 0.09); }
    else if (k === "pop") { note(620, t, 0.22, 0.1, "sine", out); note(930, t + 0.07, 0.3, 0.08, "sine", out); }
    else if (k === "open" || k === "glow") [72, 77, 81, 84, 89].forEach((m, i) => note(hz(m + (k === "open" ? 0 : 5)), t + i * 0.075, 1.2, 0.07, "sine", out));
    else if (k === "whoosh") { noise(2.2, 200, 0.22, 0.6, "bandpass", 0, 3600); noise(1.6, 5200, 0.03, 0.8, "bandpass", 1.5); }
    else if (k === "sail") noise(3.5, 420, 0.1, 0.4, "lowpass", 0, 900);
    else if (k === "tick") { note(520, t, 0.12, 0.1, "triangle", out); note(1040, t + 0.06, 0.25, 0.06, "sine", out); }
    else if (k === "no") { note(240, t, 0.14, 0.1, "triangle", out); note(200, t + 0.12, 0.2, 0.1, "triangle", out); }
    if (k === "soft") mus.gain.setTargetAtTime(vol * 0.6, t, 1); else if (k === "full") mus.gain.setTargetAtTime(vol, t, 1); },
};
