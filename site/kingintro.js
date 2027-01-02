// 鱼王开场（v92）：第一次打开游戏自动播的一小段剪纸动画。海水从屏幕底下漫上来盖住小岛 → 六位信使叼着信跃过海面 →
// 最后一封信散成六片，灯塔灭了 → 潜到水下，六条影子绕着标题游 → 天亮，海水退下去，露出漂流瓶。
// 一张 2D 画布，鱼的影子用信匣里那六张小图染色再切成竖条摆动；点一下跳到下一段，右上角能跳过。kings.js 用到时才下载。
import * as SND from "./kingsound.js?v=96";
const TAU = Math.PI * 2, lerp = (a, b, k) => a + (b - a) * k, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h) => [h >> 16, (h >> 8) & 255, h & 255], mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)), css = (c, a = 1) => `rgba(${c.map(Math.round).join(",")},${a})`;
// 三种天色：傍晚、冬夜、清晨（清晨和漂流瓶那一页的颜色一样，退潮时接得上）。sea 从远到近五层
const MOOD = [
  { sky: [0xffc9a8, 0xffd9bd, 0xffe9d2], sea: [0xf6b7a4, 0xe29aa0, 0xb787a8, 0x7f79a8, 0x56699c], land: 0xc98a94, sun: 0xfff3d2, fish: 0x5a4a7c },
  { sky: [0x7f8fce, 0xa9a6dd, 0xe3c3e0], sea: [0xa7a9dc, 0x8a97d2, 0x6f86c4, 0x5674b2, 0x42629f], land: 0x7580b8, sun: 0xfffdf0, fish: 0x35477f },
  { sky: [0xffe3e4, 0xffdbdd, 0xffd3d6], sea: [0xa9dcd9, 0x97d2d0, 0x84c7c8, 0x71bdbf, 0x5fb5b8], land: 0x9cc9bd, sun: 0xfffdf0, fish: 0x2f7f86 },
].map((m) => ({ sky: m.sky.map(rgb), sea: m.sea.map(rgb), land: rgb(m.land), sun: rgb(m.sun), fish: rgb(m.fish) }));
const mood = (k) => { const i = Math.min(1, k | 0), f = k - i, a = MOOD[i], b = MOOD[i + 1]; return { sky: a.sky.map((c, j) => mix(c, b.sky[j], f)), sea: a.sea.map((c, j) => mix(c, b.sea[j], f)), land: mix(a.land, b.land, f), sun: mix(a.sun, b.sun, f), fish: mix(a.fish, b.fish, f) }; };
// 时间表（秒）：每一段从哪里开始，点一下就跳到下一个
const AT = { sea: 1.5, winter: 7, tear: 9.6, dark: 11, dive: 14.2, title: 15.2, rise: 19.6, end: 21.2 }, MARKS = [AT.winter, AT.dark, AT.dive, AT.rise];
const CAPS = [[1.9, 6.5, "从前海上没有邮局，信都是鱼送的。"], [7.5, 10.7, "有一年冬天，最后一封信没有送到。"], [11.3, 14, "从那天起，灯塔也不亮了。"]];
const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext("2d")]; };

// 信纸和撕开的六片：两列三行，撕口是锯齿
function letterArt() {
  const W = 300, H = 380, [c, g] = canvas(W, H); let x = g.createLinearGradient(0, 0, W, 0); x.addColorStop(0, "#f6e2bd"); x.addColorStop(0.12, "#fffaf0"); x.addColorStop(0.9, "#fff6e4"); x.addColorStop(1, "#f0d8b0");
  g.fillStyle = x; g.beginPath(); g.roundRect(2, 2, W - 4, H - 4, 10); g.fill(); g.strokeStyle = "#e7cda2"; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(26, 78 + i * 48); g.lineTo(W - 26, 78 + i * 48); g.stroke(); }
  g.strokeStyle = "#8d6a62"; g.lineWidth = 4; g.lineCap = "round"; for (let i = 0; i < 6; i++) { g.beginPath(); for (let s = 34; s < (i === 5 ? 170 : W - 40 - (i % 3) * 22); s += 4) { const y = 64 + i * 48 + Math.sin(s * 0.33 + i * 2) * 5 + Math.sin(s * 0.9 + i) * 3; (s / 4) % 7 < 1 ? g.moveTo(s, y) : g.lineTo(s, y); } g.stroke(); }
  g.fillStyle = "#f0668d"; g.beginPath(); g.arc(W - 56, H - 50, 20, 0, TAU); g.fill(); g.fillStyle = "#ffc1d2"; g.beginPath(); g.arc(W - 56, H - 50, 11, 0, TAU); g.fill();
  const jag = (n, s) => Array.from({ length: n + 1 }, (_, i) => (i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * (5 + ((i * 7 + s * 5) % 7)))), V = [0, 1, 2].map((r) => jag(7, r)), R = [0, 1].map((r) => jag(13, r + 3)), cut = [];
  for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) {
    const y0 = r * H / 3, y1 = y0 + H / 3, P = [], hy = (k, px) => { if (k < 0) return 0; if (k > 1) return H; const u = px / W * 13, i = Math.min(12, u | 0); return (k + 1) * H / 3 + lerp(R[k][i], R[k][i + 1], u - i); }, vx = (i) => W / 2 + V[r][i];
    const xs = (a, b) => Array.from({ length: 9 }, (_, i) => lerp(a, b, i / 8)), L = q ? W / 2 : 0, T = q ? W : W / 2;
    for (const px of xs(L, T)) P.push([px, hy(r - 1, px)]); if (!q) for (let i = 1; i < 7; i++) P.push([vx(i), lerp(y0, y1, i / 7)]); for (const px of xs(T, L)) P.push([px, hy(r, px)]); if (q) for (let i = 6; i > 0; i--) P.push([vx(i), lerp(y0, y1, i / 7)]);
    const [d, e] = canvas(W / 2 + 30, H / 3 + 30), ox = L - 15, oy = y0 - 15; e.beginPath(); P.forEach(([a, b], i) => (i ? e.lineTo(a - ox, b - oy) : e.moveTo(a - ox, b - oy))); e.closePath(); e.save(); e.clip(); e.drawImage(c, -ox, -oy); e.restore(); e.strokeStyle = "#fff"; e.lineWidth = 2; e.stroke(); cut.push({ c: d, x: (L + T) / 2 - W / 2, y: (y0 + y1) / 2 - H / 2 });
  }
  return { c, W, H, cut };
}

export async function createIntro({ host, kings, title, sub, quick = false }) {
  const imgs = await Promise.all(kings.map((id) => load(`king/${id}.webp`))), L = letterArt(), [cv, g] = canvas(2, 2); cv.className = "ki-cv"; host.prepend(cv);
  const cap = host.querySelector(".ki-cap"), head = host.querySelector(".ki-title"); head.innerHTML = [...title].map((c, i) => `<b style="--i:${i}">${c}</b>`).join("") + `<span>${sub}</span>`;
  let W = 0, H = 0, u = 0, D = 1, tint = "", fish = [];
  const resize = () => { D = Math.min(2, devicePixelRatio || 1); W = host.clientWidth; H = host.clientHeight; cv.width = Math.round(W * D); cv.height = Math.round(H * D); u = Math.min(W, H * 0.62); };
  const dye = (c) => { const k = css(c.map((v) => Math.round(v / 6) * 6)); if (k === tint) return; tint = k; fish = imgs.map((im, i) => { const [q, e] = fish[i] ? [fish[i], fish[i].getContext("2d")] : canvas(im.width, im.height); e.globalCompositeOperation = "source-over"; e.clearRect(0, 0, q.width, q.height); e.drawImage(im, 0, 0); e.globalCompositeOperation = "source-atop"; e.fillStyle = k; e.globalAlpha = 0.86; e.fillRect(0, 0, q.width, q.height); e.globalAlpha = 1; return q; }); };
  // 一条鱼：朝左画，尾巴摆得大、头几乎不动；flip 朝右
  function drawFish(i, x, y, w, rot, t, { flip = false, a = 1, load: q = null } = {}) {
    const im = fish[i], h = w * im.height / im.width, N = 24, sw = im.width / N, k = w / im.width; g.save(); g.translate(x, y); g.rotate(rot); if (flip) g.scale(-1, 1); g.globalAlpha = a;
    for (let s = 0; s < N; s++) { const v = s / N, dy = Math.sin(v * 4.2 - t * 7 - i) * h * 0.13 * (0.12 + v * v); g.drawImage(im, s * sw, 0, sw + 0.6, im.height, (s * sw) * k - w / 2, dy - h / 2, sw * k + 0.7, h); }
    if (q === "mail") mail(i === 5 ? 0 : -w * 0.52, h * (i === 4 ? -0.1 : 0.12), w * 0.2, Math.sin(t * 5 + i) * 0.16); else if (q) { g.rotate(0.3); g.drawImage(q, -w * 0.66, -h * 0.1, w * 0.24, w * 0.24 * q.height / q.width); }
    g.restore();
  }
  function mail(x, y, w, r) { const h = w * 0.68; g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = "#fffaf0"; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, w * 0.07); g.fill(); g.strokeStyle = "#e3c69a"; g.lineWidth = w * 0.05; g.beginPath(); g.moveTo(-w / 2, -h * 0.42); g.lineTo(0, h * 0.1); g.lineTo(w / 2, -h * 0.42); g.stroke(); g.fillStyle = "#f0668d"; g.beginPath(); g.arc(0, h * 0.1, w * 0.1, 0, TAU); g.fill(); g.restore(); }
  const glow = (x, y, r, c, a) => { if (a <= 0.003) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, css(c, a)); q.addColorStop(0.35, css(c, a * 0.45)); q.addColorStop(1, css(c, 0)); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  // 水花：跃出和入水各一把，全靠时间算，不存状态
  const drops = (x, y, q, n, s, c) => { if (q < 0 || q > 0.9) return; g.fillStyle = css(c, 1 - q / 0.9); for (let i = 0; i < n; i++) { const a = -Math.PI * (0.16 + 0.68 * ((i * 0.618) % 1)), v = s * (0.7 + 0.6 * ((i * 0.377) % 1)); g.beginPath(); g.arc(x + Math.cos(a) * v * q * 1.3, y + Math.sin(a) * v * q * 2.1 + s * 2.3 * q * q, s * 0.035 * (1 + i % 3) * (1 - q * 0.6), 0, TAU); g.fill(); } };
  const hz = () => H * 0.47, waveY = (j, x, t) => hz() + H * [0, 0.055, 0.13, 0.23, 0.35][j] + (Math.sin(x / u * (7.5 - j) + t * (0.5 + j * 0.16) * (j % 2 ? 1 : -1) + j * 2) * (2 + j * 2.3) + Math.sin(x / u * (3.1 - j * 0.3) + t * 0.7 + j) * (2 + j * 2)) * u / 390;
  function wave(j, t, m, sink) {
    const y = (x) => waveY(j, x, t) + sink; g.beginPath(); g.moveTo(-4, H + 4); for (let x = -4; x <= W + 8; x += 8) g.lineTo(x, y(x)); g.lineTo(W + 8, H + 4); g.closePath(); const c = m.sea[j], q = g.createLinearGradient(0, hz() + sink, 0, H); q.addColorStop(0, css(mix(c, [255, 255, 255], 0.1))); q.addColorStop(1, css(m.sea[Math.min(4, j + 1)])); g.fillStyle = q; g.fill();
    g.beginPath(); for (let x = -4; x <= W + 8; x += 8) x < 0 ? g.moveTo(x, y(x)) : g.lineTo(x, y(x)); g.strokeStyle = css([255, 255, 255], 0.5); g.lineWidth = 1.5 + j * 0.45; g.stroke();
    g.strokeStyle = css([255, 255, 255], 0.2); g.lineWidth = 2; g.lineCap = "round"; for (let i = 0; i < 4; i++) { const x = ((i * 0.29 + j * 0.17) % 1) * W + Math.sin(t * 0.5 + i + j) * 14, w = u * (0.05 + 0.03 * ((i * j) % 3)); g.beginPath(); g.moveTo(x, y(x) + 14 + j * 5); g.quadraticCurveTo(x + w / 2, y(x) + 9 + j * 5, x + w, y(x) + 14 + j * 5); g.stroke(); }
  }
  function lighthouse(t, m, lit, sink) { // 左边的小山和灯塔
    const x = W * 0.5 - u * 0.33, y = hz() + 6 + sink, s = u / 390, c = m.land, top = y - 148 * s; if (lit > 0.01) for (const a of [t * 0.55, t * 0.55 + Math.PI]) { const k = Math.cos(a), w = Math.abs(k); g.save(); g.translate(x, top); g.scale(k < 0 ? -1 : 1, 1); const q = g.createLinearGradient(0, 0, u * 0.9 * w + 1, 0); q.addColorStop(0, css([255, 244, 200], 0.75 * lit * (0.35 + 0.65 * w))); q.addColorStop(1, css([255, 244, 200], 0)); g.fillStyle = q; g.beginPath(); g.moveTo(0, -5 * s); g.lineTo(u * 0.9 * w, -56 * s); g.lineTo(u * 0.9 * w, 46 * s); g.lineTo(0, 5 * s); g.fill(); g.restore(); }
    g.fillStyle = css(mix(c, [255, 255, 255], 0.12)); g.beginPath(); g.ellipse(x + 46 * s, y + 8 * s, 92 * s, 40 * s, 0, Math.PI, TAU); g.fill(); g.fillStyle = css(c); g.beginPath(); g.ellipse(x - 12 * s, y + 8 * s, 84 * s, 58 * s, 0, Math.PI, TAU); g.fill();
    g.fillStyle = "#fffaf2"; g.beginPath(); g.moveTo(x - 17 * s, y - 42 * s); g.lineTo(x - 11 * s, top + 12 * s); g.lineTo(x + 11 * s, top + 12 * s); g.lineTo(x + 17 * s, y - 42 * s); g.fill(); g.fillStyle = "#f58aa4"; for (const [a, b] of [[0.2, 0.38], [0.58, 0.76]]) { const p = (k) => [lerp(11, 17, k) * s, lerp(top + 12 * s, y - 42 * s, k)], [w0, y0] = p(a), [w1, y1] = p(b); g.beginPath(); g.moveTo(x - w0, y0); g.lineTo(x + w0, y0); g.lineTo(x + w1, y1); g.lineTo(x - w1, y1); g.fill(); }
    g.fillStyle = css(mix([150, 158, 196], [255, 236, 170], lit)); g.fillRect(x - 9 * s, top - 9 * s, 18 * s, 21 * s); g.fillStyle = "#e8708f"; g.beginPath(); g.moveTo(x - 15 * s, top - 8 * s); g.quadraticCurveTo(x, top - 32 * s, x + 15 * s, top - 8 * s); g.fill(); g.fillRect(x - 15 * s, top + 10 * s, 30 * s, 4 * s); glow(x, top, 70 * s, [255, 240, 190], 0.9 * lit);
  }
  function boat(t, x, sink, a) { if (a <= 0) return; const s = u / 390, y = waveY(0, x, t) + sink + 2; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(Math.sin(t * 1.1) * 0.05); g.scale(s, s); g.fillStyle = "#b5756a"; g.beginPath(); g.moveTo(-26, -9); g.lineTo(26, -9); g.quadraticCurveTo(18, 7, 8, 7); g.lineTo(-12, 7); g.quadraticCurveTo(-22, 4, -26, -9); g.fill(); g.fillStyle = "#fffaf0"; g.beginPath(); g.moveTo(1, -56); g.quadraticCurveTo(26, -34, 22, -14); g.lineTo(1, -14); g.fill(); g.fillStyle = "#ffdfd2"; g.beginPath(); g.moveTo(-2, -48); g.quadraticCurveTo(-20, -30, -18, -14); g.lineTo(-2, -14); g.fill(); g.restore(); }
  const SIZE = [0.34, 0.44, 0.42, 0.44, 0.5, 0.42];

  function draw(t) {
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    // 转场：一道浪从底下涨上来盖住小岛，最后再退下去
    const edge = t < AT.sea ? lerp(H + 70, -90, ss(0, AT.sea, t)) : t > AT.rise + 0.5 ? lerp(-90, H + 90, ss(AT.rise + 0.5, AT.end, t)) : -999, rim = (x, o = 0) => edge + o + Math.sin(x / u * 6 + t * 5) * 16 + Math.sin(x / u * 13 - t * 4) * 7;
    g.save(); if (edge > -900) { g.beginPath(); g.moveTo(-4, H + 4); for (let x = -4; x <= W + 8; x += 8) g.lineTo(x, rim(x)); g.lineTo(W + 8, H + 4); g.closePath(); g.clip(); }
    const md = t < AT.rise - 0.4 ? ss(AT.winter - 0.6, AT.winter + 1.3, t) : lerp(1, 2, ss(AT.rise - 0.4, AT.rise + 0.5, t)), m = mood(md), dive = cut ? 0 : ss(AT.dive, AT.title + 0.2, t) * (1 - ss(AT.rise - 0.3, AT.rise + 0.7, t)), sink = -H * 0.95 * dive, night = clamp(1 - Math.abs(md - 1)), lit = t < AT.tear ? 1 : clamp(1 - ss(AT.tear + 0.9, AT.dark + 0.7, t) + (t < AT.dark + 0.6 ? 0.35 * Math.max(0, Math.sin(t * 23)) * ss(AT.tear + 0.9, AT.dark, t) : 0)); dye(m.fish);
    let q = g.createLinearGradient(0, 0, 0, hz() + 30); m.sky.forEach((c, i) => q.addColorStop(i / 2, css(c))); g.fillStyle = q; g.fillRect(0, 0, W, H);
    if (dive < 1) {
      const sx = W * 0.5 + u * 0.16, sy = hz() - H * lerp(0.1, 0.3, ss(0.3, 1, night)) + sink, sr = u * lerp(0.17, 0.085, night); glow(sx, sy, sr * 3.4, m.sun, 0.75); g.fillStyle = css(m.sun); g.beginPath(); g.arc(sx, sy, sr, 0, TAU); g.fill();
      if (night > 0) for (let i = 0; i < 46; i++) { const x = ((i * 0.6180339) % 1) * W, y = ((i * 0.7548 + 0.07) % 1) * hz() * 0.86 + sink; g.fillStyle = css([255, 255, 245], night * (0.45 + 0.4 * Math.sin(t * 2 + i * 1.7))); g.beginPath(); g.arc(x, y, 1 + (i % 3) * 0.55, 0, TAU); g.fill(); }
      g.fillStyle = css([255, 255, 255], 0.42); for (let i = 0; i < 4; i++) { const x = ((i * 0.31 + 0.1 + t * 0.006 * (1 + i % 2)) % 1.3 - 0.15) * W, y = hz() * (0.2 + 0.17 * i) + sink, s = u * (0.1 + 0.03 * (i % 2)); g.beginPath(); g.roundRect(x - s, y, s * 2, s * 0.3, s * 0.15); g.roundRect(x - s * 0.5, y - s * 0.2, s * 1.1, s * 0.34, s * 0.17); g.fill(); }
      lighthouse(t, m, lit, sink); boat(t, W * 0.5 + u * (0.34 - t * 0.012), sink, 1 - ss(AT.winter - 0.8, AT.winter + 0.3, t));
    }
    const sc = mix(m.sea[1], [255, 255, 255], 0.55), lx = W / 2, ly = H * 0.3, ls = u * 0.0013 * ss(AT.winter + 0.1, AT.winter + 1, t);
    for (let j = 0; j < 5; j++) {
      wave(j, t, m, sink * (1 + j * 0.05));
      if (t < AT.winter + 0.3) for (let i = j; i < 6; i += 3) { // 六位信使一条接一条跃过去
        if (j > 2) break; const t0 = 1.7 + i * 0.58, d = 1.75, k = (t - t0) / d, w = u * SIZE[i] * (0.8 + j * 0.16), x0 = W / 2 + u * (0.5 - (i % 3) * 0.1), x1 = x0 - u * 0.78, yb = hz() + H * (0.09 + j * 0.085), hgt = H * (0.25 + (i % 2) * 0.05); drops(x0, yb - 8, t - t0 - 0.16, 14, w * 0.5, sc); drops(x1, yb - 8, t - t0 - d + 0.24, 16, w * 0.55, sc); if (k <= -0.05 || k >= 1.05) continue;
        drawFish(i, lerp(x0, x1, k), yb - Math.sin(k * Math.PI) * hgt + (1 - Math.sin(clamp(k) * Math.PI)) * w * 0.3, w, lerp(0.85, -0.85, k), t, { load: "mail" });
      }
      if (t > AT.tear && t < AT.dive + 0.6) for (let i = j - 1; i < 6 && j > 0; i += 3) { // 六片各落进海里，影子跟过去接住
        if (j > 3) break; const p = L.cut[i], k = (t - AT.tear - 0.25 - i * 0.17) / 1.5, side = i % 2 ? 1 : -1, ex = W / 2 + side * u * (0.17 + (i >> 1) * 0.12), ey = hz() + H * (0.04 + j * 0.085); drops(ex, ey, (k - 0.97) * 1.5, 12, u * 0.15, sc);
        const f = (k - 0.62) / 0.75; if (f > 0 && f < 1) drawFish(i, ex + side * u * lerp(-0.14, 0.2, f), ey - Math.sin(f * Math.PI) * H * 0.07 + u * 0.03, u * SIZE[i] * 0.72, side * lerp(0.6, -0.6, f) * -1, t, { flip: side > 0, load: k > 0.98 ? p.c : null });
      }
    }
    if (ls > 0 && t < AT.dive) { // 那封信
      const sh = t > AT.tear - 0.7 && t < AT.tear ? Math.sin(t * 70) * 3.5 * ss(AT.tear - 0.7, AT.tear, t) : 0, by = Math.sin(t * 1.6) * 6; if (t < AT.tear + 0.5) glow(lx, ly, u * 0.52, [255, 246, 214], 0.8 * ss(AT.winter, AT.winter + 1, t) * (1 - ss(AT.tear, AT.tear + 0.5, t)) + 0.15);
      if (t < AT.tear) { g.save(); g.translate(lx + sh, ly + by + (1 - ss(AT.winter + 0.1, AT.winter + 1.1, t)) * H * 0.25); g.rotate(Math.sin(t * 1.2) * 0.04); g.scale(ls, ls); g.drawImage(L.c, -L.W / 2, -L.H / 2); g.restore(); }
      else L.cut.forEach((p, i) => { const k = (t - AT.tear - 0.25 - i * 0.17) / 1.5; if (k > 0.99) return; const e = clamp(k), side = i % 2 ? 1 : -1, j = (i % 3) + 1, o = ss(0, 0.3, t - AT.tear) * 16, px = lx + p.x * ls + side * o, py = ly + p.y * ls + by, ex = W / 2 + side * u * (0.17 + (i >> 1) * 0.12), ey = hz() + H * (0.04 + j * 0.085), s = ls * lerp(1, 0.55, e); glow(lerp(px, ex, e), lerp(py, ey, e * e), u * 0.13, [255, 240, 200], 0.5 * e * (1 - e) * 4); g.save(); g.translate(lerp(px, ex, e) + Math.sin(e * 7 + i) * 14 * e, lerp(py, ey, e * e)); g.rotate(side * e * 2.4 + Math.sin(e * 9 + i) * 0.3); g.scale(s * (1 - 0.5 * Math.abs(Math.sin(e * 6 + i)) * e), s); g.drawImage(p.c, -p.c.width / 2, -p.c.height / 2); g.restore(); });
      const fl = t - AT.tear; if (fl > 0 && fl < 0.5) { g.fillStyle = css([255, 252, 240], 0.75 * (1 - fl / 0.5)); g.fillRect(0, 0, W, H); }
    }
    if (night > 0.02 && dive < 1) { g.fillStyle = css([255, 255, 255], 0.9 * night); for (let i = 0; i < 54; i++) { const s = 0.5 + ((i * 0.37) % 1), x = (((i * 0.618 + Math.sin(t * 0.6 + i) * 0.015 - t * 0.012 * s) % 1 + 1) % 1) * W, y = ((i * 0.271 + t * 0.05 * s) % 1) * H; g.beginPath(); g.arc(x, y + sink * 0.6, 1.1 + s * 1.3, 0, TAU); g.fill(); } }
    if (dive > 0) { // 水下：光柱、气泡、六条影子绕着标题
      const a = ss(0.35, 1, dive); q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, css([168, 196, 240], a)); q.addColorStop(0.5, css([112, 148, 212], a)); q.addColorStop(1, css([78, 108, 180], a)); g.fillStyle = q; g.fillRect(0, 0, W, H);
      g.save(); g.globalCompositeOperation = "screen"; for (let i = 0; i < 6; i++) { const x = W * (0.02 + i * 0.19) + Math.sin(t * 0.35 + i * 2) * 26, w = u * (0.05 + 0.03 * (i % 3)); q = g.createLinearGradient(0, 0, 0, H * 0.85); q.addColorStop(0, css([255, 250, 225], 0.34 * a)); q.addColorStop(1, css([255, 250, 225], 0)); g.fillStyle = q; g.beginPath(); g.moveTo(x, -10); g.lineTo(x + w, -10); g.lineTo(x + w * 2.6 + H * 0.16, H * 0.85); g.lineTo(x + H * 0.13 - w, H * 0.85); g.fill(); } g.restore();
      const cx = W / 2, cy = H * 0.46, R = Math.min(W * 0.36, H * 0.34), ring = [...Array(6).keys()].map((i) => { const th = -i * TAU / 6 - (t - AT.dive) * 0.42; return { i, x: cx + Math.cos(th) * R, y: cy + Math.sin(th) * R * 1.28, z: Math.sin(th), d: -Math.sin(th) }; }); glow(cx, cy, u * 0.62, [255, 246, 220], 0.5 * a);
      for (const f of ring.sort((p, n) => p.z - n.z)) { const left = f.z < 0, k = Math.abs(f.z), w = u * SIZE[f.i] * 0.72, tilt = Math.atan2(Math.cos(Math.asin(clamp(f.z, -1, 1))) * Math.sign(cx - f.x) * 1.1, 0.35 + k * 1.6); drawFish(f.i, f.x, f.y, w, left ? tilt * 0.55 : tilt * 0.55, t * 0.8, { flip: !left, a: a * 0.92 }); }
      for (let i = 0; i < 26; i++) { const s = 0.4 + ((i * 0.53) % 1), y = (1 - ((i * 0.37 + t * 0.09 * (0.6 + s)) % 1)) * (H + 40) - 20, x = ((i * 0.618) % 1) * W + Math.sin(t * 1.3 + i) * 8, r = 2 + s * 4.5; g.strokeStyle = css([255, 255, 255], 0.55 * a); g.lineWidth = 1.3; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.fillStyle = css([255, 255, 255], 0.5 * a); g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.25, 0, TAU); g.fill(); }
    }
    g.restore();
    if (edge > -900) for (const [o, w, a] of [[0, 9, 0.95], [16, 4, 0.55], [30, 2.5, 0.35]]) { g.beginPath(); for (let x = -4; x <= W + 8; x += 8) x < 0 ? g.moveTo(x, rim(x, o)) : g.lineTo(x, rim(x, o)); g.strokeStyle = css([255, 255, 255], a); g.lineWidth = w; g.lineJoin = "round"; g.stroke(); }
  }

  // 声音跟着时间表走；手指还没碰过屏幕时浏览器不出声，不影响画面
  const CUES = [[0.05, () => SND.S.splash()], [1.7, () => SND.playTune(0, 12, { beat: 0.42 })], ...[0, 1, 2, 3, 4, 5].map((i) => [3.25 + i * 0.58, () => SND.S.pop()]), [AT.winter + 0.3, () => SND.playTune(12, 18, { beat: 0.44 })], [AT.tear, () => { SND.S.page(); SND.S.snap(); }], [AT.dark, () => SND.S.deep()], [AT.dive, () => SND.S.splash()], [AT.title, () => SND.S.win()], [AT.rise, () => SND.S.splash()]];
  let t = quick ? AT.dive : 0, last = 0, raf = 0, cue = 0, said = null, covered = false, cut = false, cb = {}; while (CUES[cue] && CUES[cue][0] < t) cue++;
  function text() { const c = CAPS.find(([a, b]) => t >= a && t < b), s = c ? c[2] : ""; if (s !== said) { said = s; if (s) cap.textContent = s; cap.classList.toggle("on", !!s); } head.classList.toggle("on", t > AT.title && t < AT.rise - 0.2); }
  function tick(now) { const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; t += dt; while (CUES[cue] && CUES[cue][0] <= t) { if (t - CUES[cue][0] < 0.3) CUES[cue][1](); cue++; } if (!covered && t >= AT.sea) { covered = true; cb.onCover && cb.onCover(); } if (cb.onRise && t >= AT.rise) { cb.onRise(); cb.onRise = null; } draw(t); text(); if (t >= AT.end) { cb.done(); return; } raf = requestAnimationFrame(tick); }
  // 跳段：把现在这一帧留下来，盖在上面慢慢淡掉
  const jump = (to) => { if (to <= t) return; const [c, e] = canvas(cv.width, cv.height); e.drawImage(cv, 0, 0); c.className = "ki-cv ki-old"; cv.after(c); setTimeout(() => c.remove(), 650); cut = t < AT.dive && to > AT.title; t = to; while (CUES[cue] && CUES[cue][0] < t - 0.01) cue++; };
  resize(); addEventListener("resize", resize);
  return {
    play: (o) => new Promise((done) => { cb = { ...o, done }; last = performance.now(); raf = requestAnimationFrame(tick); }),
    next() { if (t < AT.sea) return; jump(MARKS.find((m) => m > t + 0.25) ?? t); }, skip() { jump(Math.max(AT.rise, t)); },
    dispose() { cancelAnimationFrame(raf); removeEventListener("resize", resize); cv.width = cv.height = 1; }, test: { draw: (x) => { t = x; draw(x); text(); }, AT },
  };
}
