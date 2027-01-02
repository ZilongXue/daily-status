// 鱼王第六章「来来和回回：一来一回」（v92）。一根线，两头人：对方拉你就松，对方松你就拉。
// 三段：跟着回回学喘气、换你来领（录下来给对方当回声）、跟着对方留下的回声走。最后灯塔亮起来，六位鱼王都来送信。
import * as THREE from "three";
import { LOOKS } from "./fishlooks.js?v=95";
import { V, clamp, lerp, ss, pick, fin, createStage, ICON, J, damp, FIX } from "./kingstage.js?v=95";
import { ECHO0, ECHO_MAX } from "./kingdata.js?v=95";
import { NIANNIAN } from "./king1.js?v=95";
import { HULU } from "./king2.js?v=95";
import { LAOGUI } from "./king3.js?v=95";
import { HUOSHAO } from "./king4.js?v=95";
import * as SND from "./kingsound.js?v=95";

const veil = { shape: "veil", s: 0.36, wave: 0.04, waves: 3 }, KB = { H: 0.15, D: 0.13, W: 0.105 };
export const LAILAI = { ...LOOKS.koi, body: { ...LOOKS.koi.body, ...KB },
  col: { side: 0xff5a3c, back: 0xe8331f, belly: 0xfff3ea, at: 0.3, pat: [["dots", 0xfffaf2, { at: [[0.08, 0.3, 0.06], [0.47, 0.35, 0.07], [0.8, 0.2, 0.07]], asp: 6, wob: 0.2 }], ["scales", 0xffb090, { f: 22, k: 0.9 }]] },
  fin: fin(0xff7a5a, 0xffe4d8, 0xe8432a, 14), tail: veil, dorsal: [{ t: [0.34, 0.7], shape: "sail", h: 0.15 }], pec: { s: 0.2, shape: "fan" }, pelvic: { t: 0.5, h: 0.12 } };
export const HUIHUI = { ...LOOKS.goldkoi, body: { ...LOOKS.goldkoi.body, ...KB },
  col: { side: 0xfffaf0, back: 0xfff0cf, belly: 0xffffff, at: 0.3, pat: [["dots", 0xffc23a, { at: [[0.1, 0.9, 0.07], [0.42, 0.95, 0.1], [0.72, 0.9, 0.07]], asp: 6, wob: 0.2 }], ["scales", 0xf0cf80, { f: 22, k: 1 }]] },
  fin: fin(0xfff4dc, 0xffffff, 0xf0cc80, 14), tail: veil, dorsal: [{ t: [0.34, 0.7], shape: "sail", h: 0.15 }], pec: { s: 0.2, shape: "fan" }, pelvic: { t: 0.5, h: 0.12 } };

const BG = `uniform float ng,lamp; vec3 col(vec2 uv, vec2 p){ float y=p.y-.02*ng; float b=mix(.018*sin(p.x*9.+t*.4),0.,ng), d=smoothstep(b-.002,b+.002,y);
 vec3 up=mix(vec3(1.,.72,.55),vec3(.62,.5,.8),smoothstep(0.,.5,y)); up+=.14*caus(p*7.,t)*vec3(1.,.9,.8)*(1.-ng);
 vec3 dn=mix(vec3(.12,.42,.56),vec3(.3,.7,.74),smoothstep(-.5,0.,y)); dn+=.17*caus(p*7.+9.,t)*(1.-.5*ng);
 vec3 sk=mix(vec3(.96,.6,.62),vec3(.34,.3,.66),smoothstep(0.,.3,y)); sk=mix(sk,vec3(.2,.22,.52),smoothstep(.2,.5,y)); vec2 g=p*38., q=floor(g); float h=h2(q+3.); sk+=step(.93,h)*smoothstep(.16,.0,length(fract(g)-.5-.3*vec2(h2(q+7.)-.5,h2(q+11.)-.5)))*(.6+.4*sin(t*2.+h*90.))*smoothstep(.1,.25,y);
 vec3 se=mix(vec3(.16,.22,.5),vec3(.55,.42,.68),smoothstep(-.5,0.,y)); float r=sin((p.y+.01*vn(p*6.))*130.+t*.8+vn(p*5.+t*.1)*5.)*.5+.5; se+=pow(r,6.)*smoothstep(.45,.9,vn(vec2(p.x*8.-t*.1,p.y*26.)))*vec3(.5,.45,.7)*.7; se+=lamp*pow(r,3.)*vec3(1.,.75,.4)*exp(-pow(abs(p.x-.37*asp*.5-.02)*(13.-10.*(-p.y)),2.))*.55*smoothstep(-.5,-.05,p.y);
 up=mix(up,sk,ng); dn=mix(dn,se,ng); vec3 c=mix(dn,up,d); c+=vec3(1.,.95,.85)*smoothstep(.006,0.,abs(y-b))*(.55-.35*ng); return c; }`;

const A = 0.2, SP = 0.36; // 波的高度、往左滑的速度
// 对方拉的那些段落，变成一条 0→1 的曲线；我这头正好反过来
const pulls = (L) => (t) => { let k = 0; for (const [s, d] of L) k = Math.max(k, ss(s - 0.15, s + 0.38, t) * (1 - ss(s + d - 0.15, s + d + 0.38, t))); return k; };
// 把一段按下去的记录收拾干净：太短的去掉，挨太近的并起来
export function tidy(L) { const r = []; for (const [s, d] of L) { const p = r[r.length - 1]; if (p && s - (p[0] + p[1]) < 0.35) p[1] = s + d - p[0]; else r.push([s, d]); } const q = r.filter((x) => x[1] >= 0.25); if (!q.length) return null; const o = q[0][0] - 0.8; return q.slice(0, ECHO_MAX).map(([s, d]) => [+(s - o).toFixed(2), +clamp(d, 0.3, 4).toFixed(2)]); }

export function createDuel(o) {
  let phase = "";
  const S = createStage(o, { fov: 28, z: 6.5, icons: [ICON.heart, ICON.knot], of: 3, hud: "k6", sealColor: "#ff6a5a", amb: { level: 0.05, cut: 520, soft: 0.03, gap: 480 }, parts: 460,
    uni: { ng: { value: 0 }, lamp: { value: 0 } }, frag: BG, light: { sky: 0xfff0e4, ground: 0x7fa0c8, amb: 1.6, key: 0xfff2dc, ki: 2, kp: [1, 3, 5], rim: 0xffb0a0, ri: 1.2 }, step, view });
  const { scene, toon, U } = S, L = 0.74; let nx = -0.16;
  /* 两条鱼 */
  const fs = [S.fish(LAILAI, L), S.fish(HUIHUI, L)].map((F, i) => ({ F, up: i ? -1 : 1, k: 0, x: 0, y: 0, r: 0, off: 1, sp: 1 })); const halo = [0xffc070, 0xfff0c0].map((c) => S.glow(c, 1.3, { order: 1 }));
  const body = (q, t) => { const u = q.up; q.x = nx - u * 0.27 + Math.sin(t * 0.7 + (u > 0 ? 0 : 2)) * 0.02 - u * q.off * (S.hw + 1.1); q.y = u * (0.56 + 0.14 * q.k + 0.02 * Math.sin(t * 1.3 + u)); q.r = (u > 0 ? -0.34 : Math.PI - 0.34) + 0.5 * q.k; };
  const mouth = (q) => [q.x + Math.cos(q.r) * L * 0.49, q.y + Math.sin(q.r) * L * 0.49];
  /* 线：一条会呼吸的波，中间一颗结 */
  const N = 130, wave = S.keep(ribbon2(N, scene)), past = S.keep(ribbon2(N, scene)), fillG = S.keep(new THREE.BufferGeometry()), fP = new Float32Array(N * 6), fC = new Float32Array(N * 8); { const ix = []; for (let i = 0; i < N - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } fillG.setIndex(ix); fillG.setAttribute("position", new THREE.BufferAttribute(fP, 3)); fillG.setAttribute("color", new THREE.BufferAttribute(fC, 4)); const m = new THREE.Mesh(fillG, S.basic(0xffffff, { vertexColors: true, side: THREE.DoubleSide, depthTest: false })); m.frustumCulled = false; m.renderOrder = 6; scene.add(m); S.fillM = m; }
  const th = [0, 1].map((i) => { const m = new THREE.Mesh(S.keep(new THREE.CylinderGeometry(0.009, 0.009, 1, 8)), S.basic(i ? 0xfff4d0 : 0xffd9a8, { depthTest: false })); m.renderOrder = 9; scene.add(m); return m; });
  const knot = new THREE.Group(); scene.add(knot); knot.position.z = 0.3; const km = toon(0xff5a48, { emissive: 0xff3a20, emissiveIntensity: 0.25 }); for (const [x, y, r] of [[0, 0, 0], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]]) { const b = S.mesh(new THREE.TorusGeometry(x || y ? 0.026 : 0.034, 0.012, 12, 24), km, knot); b.position.set(x * 0.04, y * 0.04, x || y ? 0 : 0.01); void r; } knot.rotation.z = 0.785; knot.traverse((m) => { if (m.isMesh) m.renderOrder = 12; }); const kg = S.glow(0xffd070, 0.7, { order: 8, depth: false });
  const mark = S.mesh(new THREE.RingGeometry(0.1, 0.118, 40), S.basic(0xffffff, { opacity: 0, depthTest: false })); mark.renderOrder = 11; const markT = S.el("k6-m", "一起松手");
  /* 灯塔和小屋（最后才亮相） */
  const isle = new THREE.Group(); scene.add(isle); isle.visible = false; const warm = toon(0xffe6a0, { emissive: 0xffc860, emissiveIntensity: 0 }), white = toon(0xfff6ec), red = toon(0xff6a5c); { const hill = S.mesh(new THREE.SphereGeometry(0.42, 40, 20, 0, 6.3, 0, 1.57), toon(0x7ab890), isle); hill.scale.set(1.25, 0.34, 0.5); for (let i = 0; i < 4; i++) { const r0 = 0.075 - i * 0.008, m = S.mesh(new THREE.CylinderGeometry(r0 - 0.008, r0, 0.13, 28), i % 2 ? red : white, isle); m.position.set(0.12, 0.17 + i * 0.13, 0); } const top = S.mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.07, 20), warm, isle); top.position.set(0.12, 0.665, 0); const cap = S.mesh(new THREE.ConeGeometry(0.056, 0.06, 24), red, isle); cap.position.set(0.12, 0.73, 0); const rim = S.mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.016, 24), white, isle); rim.position.set(0.12, 0.627, 0);
    const h = S.mesh(new THREE.BoxGeometry(0.2, 0.12, 0.12), toon(0xffe0c4), isle); h.position.set(-0.17, 0.19, 0.05); const rf = S.mesh(new THREE.CylinderGeometry(0.0, 0.16, 0.09, 4), toon(0xe8735c), isle); rf.rotation.y = 0.785; rf.position.set(-0.17, 0.295, 0.05); rf.scale.set(1, 1, 0.75); for (const x of [-0.045, 0.045]) { const w = S.mesh(new THREE.PlaneGeometry(0.046, 0.052), warm, isle); w.position.set(-0.17 + x, 0.195, 0.113); } }
  const lg = S.glow(0xffe2a0, 1.1, { order: 7 }), wg = S.glow(0xffc870, 0.45, { order: 7 }); const beamG = S.keep(new THREE.BufferGeometry()); beamG.setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, 0.012, 0, 0, -0.012, 0, 3.4, 0.42, 0, 3.4, -0.42, 0]), 3)); beamG.setAttribute("color", new THREE.BufferAttribute(new Float32Array([1, 0.9, 0.62, 0.75, 1, 0.9, 0.62, 0.75, 1, 0.9, 0.62, 0, 1, 0.9, 0.62, 0]), 4)); beamG.setIndex([0, 1, 2, 1, 3, 2]); const beams = [0, 1].map(() => { const m = new THREE.Mesh(beamG, S.basic(0xffffff, { vertexColors: true, side: THREE.DoubleSide, opacity: 0 })); m.renderOrder = 2; m.frustumCulled = false; scene.add(m); return m; });
  const LX = () => S.hw * 0.37, sea = S.water(-9, 0.45);
  const kings = [[NIANNIAN, 0.5], [HULU, 0.78], [LAOGUI, 0.8], [HUOSHAO, 0.74], [LOOKS.rainbow, 1.05]].map(([k, l]) => { const F = S.fish(k, l, scene, 1); F.g.visible = false; return { F, t: -1 }; });

  /* 状态 */
  let T = 0, total = 9, partner = null, h = 0, was = false, p = 0, err = 0, strain = 0, mode = "", good = 0, seen = 0, tune = 0, lastP = 0, slackT = 0, flatK = 0, lead = null, mid = 1, heart = 0; const hist = [];
  const want = (t) => { if (!partner) return 0.5; const e = total; return t > e ? lerp(1 - partner(e), 0.5, ss(0, 0.5, t - e)) : 1 - partner(t); };
  const note = (lo) => { const n = SND.TUNE[24 + tune++ % 12]; SND.pluck(lo ? n - 24 : n, { v: lo ? 0.13 : 0.2, long: 1.8 }); };
  function step(dt) {
    const held = mode === "play" || mode === "lead" ? (S.auto ? (mode === "lead" ? Math.sin(T * 1.9) > 0.1 : want(T + 0.2) > 0.5) : S.held()) : false; S.hold = held;
    if (held && !was) { S.buzz(10); note(0); } was = held; if (mode) T += dt;
    h += clamp((held ? 1 : 0) - h, -2.2 * dt, 2.2 * dt); const H = ss(0, 1, h);
    if (mode === "lead") { lead.push(held ? 1 : 0); p += clamp((h < 0.5 && T > 0.6 ? 1 : 0) - p, -2.2 * dt, 2.2 * dt); } else if (mode === "play") p = partner(T); else p = damp(p, 0, 4, dt);
    if (p > 0.5 && lastP <= 0.5) note(1); lastP = p; const y = mode === "lead" || mode === "play" ? A * (2 * H - 1) : 0; mid = damp(mid, mode ? 0 : 1, 6, dt); S.by = lerp(y, 0, mid);
    err = mode === "play" && T < total ? Math.abs(H - want(T)) : 0; if (mode === "play" && T < total) { seen += dt; const lim = 0.45 + 0.12 * S.E; if (err < lim) { good += dt; strain = Math.max(0, strain - dt * 0.9); } else strain += dt * (1 - 0.3 * S.E) / (1 + 0.15 * S.assist); }
    S.both = mode === "play" && H > 0.6 && p > 0.6; S.none = mode === "play" && H < 0.4 && p < 0.4 && T < total;
    if (mode) { hist.push(S.by); if (hist.length > 700) hist.shift(); } heart = Math.max(0, heart - dt);
  }
  const love = (n = 26) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283, x = 16 * Math.sin(a) ** 3, y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); S.parts.add(nx, S.by, 0.3, { vx: x * 0.07, vy: y * 0.07, size: 0.1, color: i % 2 ? 0xffb0a0 : 0xffe6a8, life: 1.3, drag: 2 }); } };
  const begin = (m) => { mode = m; T = 0; hist.length = 0; strain = good = seen = 0; h = 0; was = false; };
  function* follow(r, LST, cap) {
    partner = pulls(LST); const e = LST[LST.length - 1]; total = e[0] + e[1] + 1.5; S.hud({ hudOn: true, hearts: 3 }); S.title(...cap); yield* S.wait(1.5); begin("play"); T = -1.1; phase = "play"; let t1 = 0, said = 0, out = 0, rel = 0; if (S.tries < 1 && r === 0) S.cap("波往上走就按住，往下走就松开", 4);
    while (T < total + 0.75) {
      if (strain > 0.8) { strain = -0.6; S.hud({ hearts: S.hearts - 1 }); S.shake = 0.5; S.buzz(30); SND.S.bump(); S.cap(S.both ? "两头都在拉，线绷紧了" : "两头都松了，线掉下去了", 1.8); if (S.hearts <= 0) { mode = ""; phase = "rest"; return false; } }
      if (!said && T > total * 0.5 && good / seen > 0.8) { said = 1; S.puff(pick(["对，就这样", "好稳呀"]), V(nx, 0.95, 0.3)); }
      if (T > total - 0.55 && S.hold) t1 = 1; if (t1 && !S.hold && !out && T > total - 0.55) { out = 1; rel = Math.abs(T - total); S.both = false; if (rel < 0.42) { love(30); SND.S.brush(0); SND.S.brush(-5); S.buzz(25); S.cap("一起松手！", 1.4, "good"); heart = 1.2; } } yield;
    }
    mode = ""; phase = "rest"; partner = null; S.hud({ pips: r + 1 }); if (rel >= 0.42 || !out) { love(14); S.cap(good / seen > 0.85 ? "一来一回，刚刚好" : "慢慢就合拍了", 1.4, "good"); } SND.S.win(); yield* S.wait(1.7); return true;
  }
  function* leading() { // 换你来领：怎么拉都行，录下来
    partner = null; lead = []; S.hud({ hudOn: true, hearts: 3 }); S.title("第二段　换你来领", "想什么时候拉，就什么时候拉"); yield* S.wait(1.6); begin("lead"); phase = "lead"; S.cap("它会跟着你，按你喜欢的节奏来", 3); let n = 0, pv = 0, idle = 0;
    while (T < 24) { const q = lead[lead.length - 1]; if (q && !pv) { n++; idle = 0; if (n === 4) S.puff("跟上啦", V(nx, -0.9, 0.3)); } pv = q; idle += FIX; if (idle > 3.2) { S.cap(q ? "松开，让它也拉一下" : "按住拉一下试试", 1.6); idle = 0.8; } if (T > 15 && n >= 6 && !q) break; yield; }
    const raw = []; lead.forEach((q, i) => { if (q && !lead[i - 1]) raw.push([i * FIX, 0]); if (q) raw[raw.length - 1][1] += FIX; }); S.echo = tidy(raw); mode = ""; phase = "rest"; S.hud({ pips: 2 }); love(26); SND.S.win(); S.cap("这段记下来了，留给" + (o.other || "对方"), 1.8, "good"); yield* S.wait(1.9);
  }
  function* finale() {
    phase = "end"; yield* S.over01(1.6, (u) => { for (const q of fs) q.off = -ss(0, 1, u) * 1.1; }); for (const q of fs) q.F.g.visible = false; S.still = true; isle.visible = true; yield* S.over01(1.8, (u) => { U.ng.value = ss(0, 1, u); isle.position.y = lerp(-0.9, 0.06, ss(0.2, 1, u)); }); sea.yy.value = 0.02; yield* S.wait(0.3); S.cap("灯塔亮了", 2.4); SND.S.deep(); SND.pluck(86, { v: 0.2, long: 3 }); S.lampOn = 1; yield* S.wait(1.3);
    SND.playTune(0, 36, { beat: 0.26 }); const all = [...kings, { F: fs[0].F, t: -1, two: 1 }, { F: fs[1].F, t: -1, two: 1 }]; for (let i = 0; i < all.length; i++) { const k = all[i]; k.t = 0; k.x = ((i % 3) - 1) * S.hw * 0.42; k.d = i % 2 ? -1 : 1; if (i === 6) { k.x = -0.1; k.d = 1; } if (i === 5) { k.x = 0.1; k.d = -1; } SND.S.splash(); S.jump = all; if (i > 0) burst(J() * S.hw * 1.5, lerp(0.5, 1.3, Math.random())); yield* S.wait(i === 5 ? 0.12 : 0.85); }
    for (let i = 0; i < 6; i++) { burst(J() * S.hw * 1.7, lerp(0.45, 1.35, Math.random())); yield* S.wait(0.32); }
  }
  const burst = (x, y) => { SND.S.firework(); const c = pick([0xffd060, 0xff7f9a, 0x8fe3ff, 0xc9a0ff, 0xffa05a]); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, v = 0.9 + (i % 2) * 0.35; S.parts.add(x, y, -0.2, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, size: 0.09, color: i % 3 ? c : 0xffffff, life: 1.1, drag: 2.2, g: -0.35 }); } };
  function* main() {
    phase = "in"; S.cap("线的两头，一起动了一下", 1.8); yield* S.over01(1.7, (u) => { for (const q of fs) q.off = 1 - ss(0, 1, u); }); for (const q of fs) q.off = 0; yield* S.talk(o.meet);
    const tries = function* (r, LST, cap) { for (;;) { if (yield* follow(r, LST, cap)) { S.assist = Math.max(0, S.assist - 1); return true; } S.cap("线松开了……", 1.4); yield* S.wait(0.7); if (!(yield* S.lose())) return false; } };
    if ((o.round || 0) < 1 && !(yield* tries(0, [[0.9, 1.2], [3.3, 1.2], [5.7, 1.2], [8.1, 1.2]], ["第一段　学喘气", "它拉你就松，它松你就拉"]))) return S.finish({ win: false });
    if ((o.round || 0) < 2) yield* leading();
    const E = o.echo && o.echo.length > 2 ? o.echo : ECHO0; if (!(yield* tries(2, E, ["第三段　" + (o.echo ? "回声" : "一起"), o.echo ? `这是${o.other || "对方"}留在线上的拉法` : "快一点，慢一点，都跟上它"]))) return S.finish({ win: false, echo: S.echo });
    S.hud({ hudOn: false }); S.capOff(); if (!o.final) { yield* S.talk(o.half); return S.finish({ win: true, echo: S.echo }); }
    yield* S.talk(o.winTalk); yield* finale(); yield* S.giveLetter(V(nx, 0.1, 0.3)); S.finish({ win: true, final: true, echo: S.echo });
  }
  const WP = Array.from({ length: N }, () => ({ x: 0, y: 0, z: 0.1 })), HP = Array.from({ length: N }, () => ({ x: 0, y: 0, z: 0.12 }));
  function view(g, dt) {
    const t = S.T; nx = S.hw > 1.2 ? -0.5 : -0.16; fs.forEach((q, i) => { if (S.still) return; q.k = damp(q.k, i ? p : ss(0, 1, h), 9, dt); body(q, t); q.F.g.position.set(q.x, q.y, 0); q.F.g.rotation.set(i ? Math.PI : 0, 0, 0); q.F.g.rotation.order = "ZYX"; q.F.g.rotation.z = q.r; if (i) q.F.g.rotation.x = Math.PI; q.F.swim(0.8 + q.k * 1.1); halo[i].position.set(q.x, q.y, -0.4); halo[i].material.opacity = 0.28 * q.k; if (q.k > 0.5 && Math.random() < g * 9) S.bubbles(q.x + J() * 0.5, q.y - 0.1, 0.1, 1, 0.3); });
    const vis = S.still || phase === "in" ? 0 : 1; flatK = damp(flatK, vis, 5, dt); const x1 = S.hw + 0.1, y0 = S.by || 0, bad = S.both ? 1 : 0;
    for (let i = 0; i < N; i++) { const x = lerp(nx, x1, i / (N - 1)), tt = T + (x - nx) / SP, w = mode === "play" ? A * (2 * clamp(want(tt), 0, 1) - 1) * ss(-1.1, -0.5, tt) : mode === "lead" ? 0 : lerp(y0, 0, 1); WP[i].x = x; WP[i].y = w; const u = w / A, a = mode === "play" ? (u > 0 ? 0.8 : 0.5) * Math.abs(u) * (1 - 0.4 * i / N) * flatK : 0; fP.set([x, 0, 0.05, x, w, 0.05], i * 6); const c = u > 0 ? [1, 0.3, 0.2] : [0.95, 0.99, 1]; fC.set([...c, a * 0.25, ...c, a], i * 8); } fillG.attributes.position.needsUpdate = fillG.attributes.color.needsUpdate = true;
    wave.set(WP, 0.022); wave.m.material.opacity = (mode === "play" ? 0.95 : 0.5) * flatK; const x0 = -S.hw - 0.1; for (let i = 0; i < N; i++) { const x = lerp(nx, x0, i / (N - 1)), j = hist.length - 1 - Math.round((nx - x) / SP / FIX); HP[i].x = x; HP[i].y = (j >= 0 ? hist[j] : 0) * 1 + (bad ? Math.sin(t * 70 + i) * 0.008 : 0); } past.set(HP, 0.03); past.m.material.opacity = 0.95 * flatK; past.m.material.color.setHex(bad ? 0xff6a5a : S.none ? 0xc8d4e0 : 0xffd27a);
    fs.forEach((q, i) => { const [mx, my] = mouth(q), l = Math.hypot(mx - nx, my - y0), m = th[i]; m.visible = !S.still; m.position.set((mx + nx) / 2, (my + y0) / 2, 0.2); m.scale.set(1, l, 1); m.rotation.z = Math.atan2(my - y0, mx - nx) - Math.PI / 2; m.material.color.setHex(bad ? 0xff7a6a : i ? 0xfff4d0 : 0xffe0b0); });
    knot.visible = !S.still; knot.position.set(nx + (bad ? Math.sin(t * 60) * 0.008 : 0), y0, 0.3); knot.rotation.z = 0.785 + Math.sin(t * 2) * 0.1; knot.scale.setScalar(1.15 + 0.25 * heart + (S.hold ? 0.12 : 0)); kg.position.set(nx, y0, 0.25); const ok = mode === "play" && err < 0.4; kg.material.opacity = damp(kg.material.opacity, S.still ? 0 : ok ? 0.85 : 0.3, 8, dt); kg.scale.setScalar(0.6 + 0.4 * heart); if (ok && mode === "play" && Math.random() < g * 16) S.parts.add(nx + J() * 0.05, y0 + J() * 0.05, 0.3, { vx: -0.35, vy: J() * 0.2, size: 0.07, color: 0xffe09a, life: 0.9 });
    const mx = nx + (total - T) * SP, on = mode === "play" && mx < S.hw + 0.1 && mx > nx - 0.25; mark.material.opacity = damp(mark.material.opacity, on ? 0.95 : 0, 12, dt); markT.classList.toggle("on", on); if (on) { mark.position.set(mx, A, 0.3); mark.scale.setScalar(1 + 0.12 * Math.sin(t * 7)); const q = S.screen(V(mx, A + 0.2, 0.3)); markT.style.transform = `translate(${clamp(q[0], 50, S.W - 46).toFixed(1)}px,${q[1].toFixed(1)}px) translate(-50%,-50%)`; }
    /* 结尾 */
    if (isle.visible) { isle.position.x = LX(); U.lamp.value = damp(U.lamp.value, S.lampOn || 0, 1.6, dt); const k = U.lamp.value; warm.emissiveIntensity = k * 0.9; const lx = LX() + 0.12, ly = isle.position.y + 0.665; lg.position.set(lx, ly, 0.1); lg.material.opacity = k; lg.scale.setScalar(1 + 0.06 * Math.sin(t * 3)); wg.position.set(LX() - 0.17, isle.position.y + 0.19, 0.2); wg.material.opacity = k * 0.8; beams.forEach((b, i) => { const a = t * 0.55 + i * Math.PI, c = Math.cos(a); b.position.set(lx, ly, -0.5); b.scale.set(Math.abs(c) < 0.05 ? 0.05 : c, 1, 1); b.rotation.z = 0.16 * (c > 0 ? 1 : -1); b.material.opacity = k * (0.35 + 0.35 * Math.abs(c)); }); }
    if (S.jump) for (const k of S.jump) { if (k.t < 0) continue; k.t += g; const u = k.t / 1.5, x = k.x + k.d * (u - 0.5) * 0.75, y = -0.35 + 4 * u * (1 - u) * (k.two ? 1.05 : 0.95); k.F.g.visible = u < 1; if (!k.F.g.visible) continue; k.F.g.position.set(x, y, 0.3); k.F.g.rotation.order = "ZYX"; k.F.g.rotation.set(0, k.d > 0 ? 0 : Math.PI, Math.atan2(4 * (1 - 2 * u) * 0.95, 0.75) * k.d * 0.8); k.F.swim(1.6); if (!k.a && y > 0.05) { k.a = 1; S.splash(x, 0.03, 0.35, 18, 0.55); } if (k.a === 1 && u > 0.5 && y < 0.03) { k.a = 2; S.splash(x, 0.03, 0.35, 22, 0.6); } }
    if (!S.still && Math.random() < g * 2.5) S.bubbles(J() * S.hw * 2, J() * S.HH * 2, -0.5, 1, 0.3);
  }
  S.ready(); S.run(main()); S.expose({ get phase() { return phase; }, want, get T() { return T; }, get mode() { return mode; }, get rate() { return good / seen; }, get echo() { return S.echo; } }); return S.api;
  function ribbon2(n, parent) { const g = new THREE.BufferGeometry(), P = new Float32Array(n * 6), ix = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(ix); g.setAttribute("position", new THREE.BufferAttribute(P, 3)); const m = new THREE.Mesh(g, S.basic(0xfffaea, { side: THREE.DoubleSide, depthTest: false })); m.frustumCulled = false; m.renderOrder = 7; parent.add(m); return { m, dispose: () => g.dispose(), set(q, w) { w /= 2; for (let i = 0; i < n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1; P.set([q[i].x - dy / l * w, q[i].y + dx / l * w, q[i].z, q[i].x + dy / l * w, q[i].y - dx / l * w, q[i].z], i * 6); } g.attributes.position.needsUpdate = true; } }; }
}
