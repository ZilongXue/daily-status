// 鱼王第五章「十二丈：舞龙」（v92）。手指拖着龙珠走，长长的身子沿着你走过的路线游；穿过一盏盏灯笼，别撞到自己。
// 身子是一整条网格，在顶点着色器里沿着路线弯（路线存成一张 128×1 的小贴图），手机上也就一次绘制。
import * as THREE from "three";
import { LOOKS } from "./fishlooks.js?v=97";
import { buildFishV2 } from "./fishv2.js?v=97";
import { V, clamp, lerp, ss, pick, fin, hx, rnd, ribbon, createStage, ICON, J, damp, angTo, FIX } from "./kingstage.js?v=97";
import * as SND from "./kingsound.js?v=97";

export const SHIER = { ...LOOKS.rainbow,
  body: { H: 0.026, D: 0.022, W: 0.015, tp: 0.1, ped: 0.22, head: 0.5, NT: 300, nose: 0.03 },
  col: { side: 0xe6eefb, back: 0xb8cae6, belly: 0xffffff, pat: [["fn", null, { fn: (c, I) => { const w = I.t * 46 + I.sy * 0.55, f = Math.abs((w - Math.floor(w)) - 0.5) * 2; return c.lerp(hx(0x86a2cc), (1 - ss(0.1, 0.28, f)) * 0.5 * ss(0.05, 0.08, I.t) * (1 - ss(0.5, 0.95, Math.abs(I.sy)))); } }]] },
  fin: fin(0xff3d4e, 0xff9a8a, 0xd0203a, 60), dorsal: [{ t: [0.035, 0.985], shape: "long", h: 0.022, sink: 0.9 }], pelvic: null, pec: { t: 0.05, s: 0.02, h: 0.006, base: 0xff3d4e },
  eye: { r: 0.02, t: 0.018, ring: 0xffe08a }, extras: [], mouth: { len: 0.02 } };

const BG = `uniform float lit;
float gl(vec2 p, float s, float q){ float w=vn(vec2(p.x*3.+s,p.y*5.-q*.25))*1.6; float r=sin((p.y+.012*w)*120.+w*3.+s+q*.5)*.5+.5; return pow(r,6.)*smoothstep(.5,.9,vn(vec2(p.x*9.+s*2.+w*.6+q*.12,p.y*26.+w-q*.2))); }
vec3 col(vec2 uv, vec2 p){ vec3 c=mix(vec3(.12,.2,.52),vec3(.27,.3,.7),uv.y+.18*(fbm(p*3.+t*.04)-.5));
 c+=vec3(.34,.44,.75)*gl(p,0.,t)*.5; c+=vec3(1.,.45,.36)*(.16+.5*lit)*gl(p*.93+.2,7.,t*.9); c+=vec3(1.,.76,.38)*lit*.42*gl(p*1.1-.3,13.,t*1.1); c+=vec3(.5,.1,.22)*lit*.3*smoothstep(.9,.1,length(p*vec2(1.3,1.)));
 c+=.07*caus(p*5.,t)*vec3(.6,.8,1.); return c; }`;
const DS = 0.03, NP = 128; // 路线每隔 0.03 取一点

export function createDuel(o) {
  let phase = "";
  const S = createStage(o, { fov: 28, z: 6.5, icons: [ICON.heart, ICON.lantern], of: 3, hud: "k5", sealColor: "#ff4a3c", amb: { level: 0.05, cut: 380, soft: 0.025, gap: 500 }, parts: 420,
    uni: { lit: { value: 0 } }, frag: BG, light: { sky: 0xdfe4ff, ground: 0x8a6aa6, amb: 1.7, key: 0xfff0dc, ki: 2, kp: [1, 2, 5], rim: 0xff8a7a, ri: 1, rp: [-3, 2, 2] },
    fit: (s) => { X = Math.min(s.hw - 0.14, 1.9); Y1 = s.HH * 0.72; Y0 = -s.HH * 0.78; }, step, view });
  const { scene, toon, U } = S; let X = 0.6, Y0 = -1.2, Y1 = 1.1;
  /* 龙身 */
  const data = new Float32Array(NP * 4), pt = S.keep(new THREE.DataTexture(data, NP, 1, THREE.RGBAFormat, THREE.FloatType)), du = { path: { value: pt }, len: { value: 1.5 }, th: { value: 3.3 }, lit: { value: 0 }, tt: { value: 0 }, hurt: { value: 0 } };
  const src = buildFishV2(SHIER, { toon }), geo = S.keep(src.body.children.find((m) => m.isMesh && m.geometry.attributes.position.count > 1000).geometry), dm = toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide });
  dm.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, du); sh.vertexShader = `uniform sampler2D path; uniform float len,th,tt; varying float vU; vec4 at(float s){ float i=clamp(s/${DS},0.,${NP - 2}.); int a=int(floor(i)); return mix(texelFetch(path,ivec2(a,0),0),texelFetch(path,ivec2(a+1,0),0),fract(i)); }\n` + sh.vertexShader.replace("#include <beginnormal_vertex>", "float u0=.5-position.x; vec4 pa=at(u0*len); vec2 tg=normalize(pa.zw), nn=vec2(-tg.y,tg.x); vec3 objectNormal=vec3(tg*normal.x+nn*normal.y,normal.z);").replace("#include <begin_vertex>", "vU=u0; float wv=sin(u0*16.-tt*6.)*.018*smoothstep(.0,.3,u0); vec3 transformed=vec3(pa.xy+nn*(position.y*th+wv)-tg*(min(u0,0.)*len+max(0.,u0*len-float(" + (NP - 2) * DS + "))),position.z*th);"); sh.fragmentShader = "uniform float lit,hurt,tt; varying float vU;\n" + sh.fragmentShader.replace("#include <emissivemap_fragment>", "float seg=smoothstep(lit+.015,lit-.015,vU); totalEmissiveRadiance+=vec3(1.,.5,.14)*seg*(.34+.16*sin(vU*60.-tt*7.))+vec3(1.,.25,.25)*hurt*(.4+.4*sin(tt*26.));"); };
  const body = new THREE.Mesh(geo, dm); body.frustumCulled = false; body.position.z = 0.02; scene.add(body);
  const crest = Array.from({ length: 5 }, (_, i) => { const r = ribbon(10, 0.018 - i * 0.002, S.basic(i % 2 ? 0xff7a72 : 0xff3d4e, { side: THREE.DoubleSide })); r.renderOrder = 6; S.keep(r.geometry); scene.add(r); return r; });
  const trail = []; const H = { x: 0, y: -2.2, a: 1.57, v: 0, len: 1.5, L: 1.5, hurt: 0, dark: false };
  const at = (s) => { const i = clamp(s / DS, 0, trail.length - 2), k = i | 0, a = trail[k], b = trail[k + 1]; return [lerp(a[0], b[0], i - k), lerp(a[1], b[1], i - k)]; };
  const fillTrail = (x, y, a) => { trail.length = 0; for (let i = 0; i < NP + 2; i++) trail.push([x - Math.cos(a) * i * DS, y - Math.sin(a) * i * DS + Math.sin(i * 0.12) * 0.05 * Math.min(1, i / 10)]); }; fillTrail(0, -2.2, 1.57);
  /* 龙珠、灯笼、纸船 */
  const pearl = new THREE.Group(); S.mesh(new THREE.SphereGeometry(0.075, 28, 20), toon(0xfff0b8, { emissive: 0xffc850, emissiveIntensity: 0.9 }), pearl); scene.add(pearl); const pg = S.glow(0xffd070, 0.85, { order: 5 }), P = { x: 0, y: -0.6, tx: 0, ty: -0.6 };
  const lanG = (() => { const g = new THREE.SphereGeometry(0.5, 32, 18), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), q = 1 + 0.04 * Math.abs(Math.cos(a * 6)); p.setX(i, p.getX(i) * q); p.setZ(i, p.getZ(i) * q); } g.scale(1, 0.82, 1); g.computeVertexNormals(); return S.keep(g); })(), capG = S.keep(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 20)), tasG = S.keep(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 5)), gold = toon(0xffd060, { emissive: 0xc08020, emissiveIntensity: 0.5 });
  const lans = Array.from({ length: 7 }, () => { const g = new THREE.Group(), m = toon(0xff5a4c, { emissive: 0xff4a28, emissiveIntensity: 0.05 }); g.add(new THREE.Mesh(lanG, m)); for (const e of [1, -1]) { const c = new THREE.Mesh(capG, gold); c.position.y = e * 0.42; g.add(c); } for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(tasG, gold); t.position.set((i - 2) * 0.05, -0.66, 0); g.add(t); } g.scale.setScalar(0.25); g.position.z = 0.16; scene.add(g); const q = S.glow(0xff8a4a, 1, { order: 3 }); return { g, m, q, on: 0, k: 0, x: 0, y: 9, ph: Math.random() * 6, live: false }; });
  const ring = S.mesh(new THREE.RingGeometry(0.92, 1, 56), S.basic(0xffe9a0, { opacity: 0, depthTest: false })); ring.renderOrder = 9; const dots = Array.from({ length: 9 }, () => S.sprite(S.soft, 0.1, { color: 0xffe9b0, a: 0, order: 6, depth: false }));
  const boats = [0, 1].map((i) => { const g = new THREE.Group(), w = toon(0xfffaf0, { side: THREE.DoubleSide }), sh = (pts, c) => { const s = new THREE.Shape(); pts.forEach(([x, y], k) => (k ? s.lineTo(x, y) : s.moveTo(x, y))); const m = S.mesh(new THREE.ShapeGeometry(s), c || w, g); return m; }; sh([[-0.26, 0.05], [0.26, 0.05], [0.15, -0.11], [-0.15, -0.11]]); const t = sh([[-0.13, 0.05], [0.13, 0.05], [0, 0.24]], toon(0xffe6cf, { side: THREE.DoubleSide })); t.position.z = -0.01; const c = S.mesh(new THREE.CircleGeometry(0.035, 16), S.keep(new THREE.MeshBasicMaterial({ color: 0xff7f9f, toneMapped: false })), g); c.position.set(0, -0.03, 0.01); const q = S.glow(0xfff0c0, 0.8, { order: 3, parent: g }); q.material.opacity = 0.35; g.position.z = 0.12; g.visible = false; scene.add(g); return { g, x: 0, y: 0, d: i ? -1 : 1, hit: 0 }; });
  const beatEl = S.el("k5-b", "<i>咚</i><i>咚</i><i>锵</i>"); let beat = 0, bt = 0, layers = 0;

  let drag = null; // 相对拖动：手指不挡住龙珠
  function control(dt) { const q = S.ptr; if (q.down) { if (drag && drag.id === q.id) { const k = 2 * S.HH / S.H * 1.3; P.tx += (q.x - drag.x) * k; P.ty -= (q.y - drag.y) * k; } drag = { id: q.id, x: q.x, y: q.y }; } else drag = null; const kx = (S.keys.has("ArrowRight") ? 1 : 0) - (S.keys.has("ArrowLeft") ? 1 : 0), ky = (S.keys.has("ArrowUp") ? 1 : 0) - (S.keys.has("ArrowDown") ? 1 : 0); P.tx += kx * 1.7 * dt; P.ty += ky * 1.7 * dt; P.tx = clamp(P.tx, -X, X); P.ty = clamp(P.ty, Y0, Y1); }
  const go = (x, y) => { P.tx = x; P.ty = y; };
  function step(dt) {
    if (phase === "play" || phase === "free") control(dt); else drag = null; P.x += (P.tx - P.x) * (1 - Math.exp(-14 * dt)); P.y += (P.ty - P.y) * (1 - Math.exp(-14 * dt));
    const dx = P.x - H.x, dy = P.y - H.y, d = Math.hypot(dx, dy), M = (H.max || 1.35) * (1 - 0.12 * S.E), want = clamp((d - 0.17) * 3.4, 0, M); H.v += (want - H.v) * 5 * dt; if (d > 0.05) H.a += clamp(angTo(H.a, Math.atan2(dy, dx)) * 9, -6.2, 6.2) * dt * Math.min(1, H.v * 2 + 0.15); H.x += Math.cos(H.a) * H.v * dt; H.y += Math.sin(H.a) * H.v * dt;
    for (let n = 0; n < 6; n++) { const q = trail[0], l = Math.hypot(H.x - q[0], H.y - q[1]); if (l < DS) break; trail.unshift([q[0] + (H.x - q[0]) / l * DS, q[1] + (H.y - q[1]) / l * DS]); trail.length = NP + 2; }
    H.len += (H.L - H.len) * 1.5 * dt; H.hurt = Math.max(0, H.hurt - dt); bt += dt; const BT = 0.46; if (bt > BT) { bt -= BT; beat = (beat + 1) % 4; if (layers > 0) { if (beat < 2) { SND.S.drum(0); if (layers > 3 && beat === 1) setTimeout(() => SND.S.drum(1), BT * 500); } if (beat === 2) { layers > 1 ? SND.S.gong() : SND.S.drum(1); } if (layers > 2 && beat === 3) SND.S.drum(1); } if (beat < 3) { beatEl.children[beat].classList.remove("hit"); void beatEl.offsetWidth; beatEl.children[beat].classList.add("hit"); } }
  }
  const ouch = (t) => { if (H.hurt > 0) return false; H.hurt = 1.7; S.hud({ hearts: S.hearts - 1 }); SND.S.bump(); S.buzz(35); S.shake = 0.8; S.cap(t, 1.5); S.bubbles(H.x, H.y, 0.3, 12, 1.2); return true; };
  // 灯笼的位置：离上一盏远一点，别太靠边
  function spot(px, py, used) { let best = [0, 0], bs = -9; for (let i = 0; i < 24; i++) { const x = (Math.random() * 2 - 1) * X * 0.86, y = lerp(Y0 + 0.2, Y1 - 0.15, Math.random()), d = Math.hypot(x - px, y - py); let s = -Math.abs(d - 1.15); for (const u of used) s -= Math.max(0, 0.55 - Math.hypot(x - u[0], y - u[1])) * 3; if (s > bs) { bs = s; best = [x, y]; } } return best; }
  let target = -1;
  function* dance(r) {
    const N = r ? 7 : 5; S.hud({ hudOn: true, hearts: 3 }); layers = 0; H.L = (r ? 2.0 : 1.5) * (1 - 0.12 * S.E); H.max = r ? 1.5 : 1.32; du.lit.to = 0; U.lit.to = 0; S.title(r ? "第二段　过船" : "第一段　点灯", r ? "身子更长了，小心纸船" : "拖着龙珠，带它穿过灯笼"); const used = []; let px = P.x, py = P.y; for (let i = 0; i < 7; i++) { const l = lans[i]; l.live = i < N; l.on = 0; if (!l.live) continue; const q = spot(px, py, used); used.push(q); [px, py] = q; l.x = q[0]; l.y = q[1]; l.k = 0; }
    boats.forEach((b, i) => { b.g.visible = !!r; b.x = (i ? 1 : -1) * (S.hw + 0.4); b.y = i ? 0.45 : -0.35; }); yield* S.wait(1.7); beatEl.classList.add("on"); phase = "play"; if (!r && o.first) { S.cap("按住屏幕拖，龙珠往哪，它就往哪", 3.4); }
    for (target = 0; target < N;) {
      const l = lans[target]; if (S.auto) go(l.x, l.y);
      if (Math.hypot(H.x - l.x, H.y - l.y) < 0.2 + 0.05 * S.E) { const g = beat === 2; l.on = 1; target++; layers = Math.min(5, layers + 1); du.lit.to = target / N; U.lit.to = target / N; H.L += r ? 0.15 : 0.16; SND.S.brush(0); SND.pluck(SND.TUNE[24 + (target - 1 + r * 5) % 12], { v: 0.2, long: 2 }); S.sparks(l.x, l.y, 0.4, g ? 26 : 14, 0xffc060); S.petals(l.x, l.y, 0.4, 8, 0.8, [0xff7a5a, 0xffc060]); S.buzz(12); if (g) S.cap("正踩在锣点上！", 1, "good"); else if (target === 3) S.puff(pick(["痛快！", "再来一盏！"]), V(H.x, H.y + 0.25, 0.3)); }
      // 撞到自己：从脖子后面一段开始算，慢慢游的时候不算
      if (!S.auto && H.v > 0.35 && H.hurt <= 0) for (let s = 0.62; s < H.len - 0.1; s += 0.06) { const [x, y] = at(s); if (Math.hypot(H.x + Math.cos(H.a) * 0.03 - x, H.y + Math.sin(H.a) * 0.03 - y) < 0.082 - 0.02 * S.E - 0.008 * S.assist) { ouch("哎呀，碰到自己了"); break; } }
      if (r && !S.auto) for (const b of boats) if (Math.hypot(H.x - b.x, H.y - b.y) < 0.2 - 0.03 * S.E && ouch("撞到纸船了，船上还有信呢")) { b.hit = 1; b.d *= -1; }
      if (S.hearts <= 0) { phase = "rest"; layers = 0; target = -1; return false; } yield;
    }
    target = -1; S.hud({ pips: r + 1 }); SND.S.win(); S.cap(r ? "整条龙都亮了" : "一盏不落", 1.8, "good"); phase = "rest"; yield* S.wait(1.6); return true;
  }
  const path = [];
  function* free() { // 散场舞：随便画
    S.hud({ hudOn: true, hearts: 3 }); boats.forEach((b) => { b.g.visible = false; }); for (const l of lans) l.live = l.on = 1; H.L = 2.9; H.max = 2.1; du.lit.to = 1.1; U.lit.to = 1; layers = 5; S.title("散场舞", "随便画，它都跟着你"); yield* S.wait(1.6); beatEl.classList.add("on"); phase = "free"; S.cap("画什么都行，画完它要飞一次", 2.6); const D = 11, x0 = P.x; void x0; let n = -1, moved = 0, lx = P.x, ly = P.y;
    for (let t = 0; t < D; t += FIX) { if (S.auto) go(X * 0.8 * Math.sin(t * 1.7), 0.1 + 0.75 * Math.sin(t * 3.4) * 0.8); moved += Math.hypot(P.x - lx, P.y - ly); lx = P.x; ly = P.y; const i = Math.floor(t / 0.28); if (i !== n) { n = i; path.push([+(P.x / X).toFixed(2), +((P.y - Y0) / (Y1 - Y0)).toFixed(2)]); } if (Math.random() < H.v * 0.16) S.parts.add(H.x + J() * 0.1, H.y + J() * 0.1, 0.1, { size: 0.14, color: pick([0xffd070, 0xff9a5a, 0xfff0b0]), life: 2.4, a: 0.9, drag: 1 }); if (beat === 2 && bt < FIX && H.v > 0.4) burst(J() * X * 1.6, lerp(0.1, Y1, Math.random())); if (t > 6 && moved < 1.2) S.cap("随便拖一拖，它等着你呢", 1); yield; }
    phase = "fly"; S.hud({ pips: 3 }); S.cap("要飞了！", 1.6, "good"); H.max = 2.2; go(-X * 0.5, Y0 + 0.3); yield* S.wait(0.9); SND.S.leap(); S.splash(H.x, H.y, 0.3, 40, 1.4, [0xffffff, 0xffd8a0]); H.max = 3.4; go(X * 0.5, 0.1); yield* S.wait(0.45); go(-X * 0.4, 0.9); yield* S.wait(0.4); go(0.1, S.HH + 2.6); SND.S.win(); for (let i = 0; i < 9; i++) { burst(J() * X * 2, lerp(-0.1, Y1 + 0.2, Math.random())); yield* S.wait(0.24); } layers = 0; beatEl.classList.remove("on");
  }
  const burst = (x, y) => { SND.S.firework(); const c = pick([0xffd060, 0xff7f9a, 0x8fe3ff, 0xc9a0ff, 0xffa05a]); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, v = 0.9 + (i % 2) * 0.35; S.parts.add(x, y, -0.2, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, size: 0.09, color: i % 3 ? c : 0xffffff, life: 1.1, drag: 2.2, g: -0.35 }); } };
  function* main() {
    for (const l of lans) { l.live = false; } fillTrail(-S.hw - 1, 0.9, 0); H.x = -S.hw - 1; H.y = 0.9; H.a = 0; P.x = P.tx = 0; P.y = P.ty = -0.9; H.L = H.len = 2.4; phase = "in"; yield* S.wait(0.9); S.cap("海面下掠过一道银线", 1.8); H.max = 1.5; go(X * 0.7, 0.8); yield* S.wait(1.4); go(-X * 0.5, 0.2); yield* S.wait(1.2); go(0, -0.25); yield* S.wait(1.1); yield* S.talk(o.meet);
    for (let r = o.round || 0; r < 2; r++) for (;;) { if (yield* dance(r)) { S.assist = Math.max(0, S.assist - 1); break; } beatEl.classList.remove("on"); S.cap("身子打结了……", 1.6); yield* S.wait(0.9); if (!(yield* S.lose())) return S.finish({ win: false }); }
    yield* free(); phase = "end"; S.hud({ hudOn: false }); S.capOff(); for (const l of lans) { l.y = lerp(0.35, Y1 + 0.15, (lans.indexOf(l) % 3) / 2); l.x = ((lans.indexOf(l) + 0.5) / 7 * 2 - 1) * X; } H.L = 2.3; fillTrail(-S.hw - 0.6, -0.5, 0); H.x = -S.hw - 0.6; H.y = -0.5; H.a = 0; H.max = 1.2; P.x = P.tx = X * 0.4; P.y = P.ty = -0.05; yield* S.wait(1.5); go(X * 0.55, 0.05); yield* S.wait(0.8); yield* S.talk(o.winTalk); SND.playTune(24, 36, { beat: 0.3 }); yield* S.giveLetter(V(H.x, H.y, 0.3)); S.finish({ win: true, dance: path.slice(0, 40) });
  }
  function view(g, dt) {
    const t = S.T; du.tt.value = t; du.len.value = H.len; du.lit.value = damp(du.lit.value, du.lit.to || 0, 3, dt); du.hurt.value = H.hurt > 0 ? Math.min(1, H.hurt) : 0; U.lit.value = damp(U.lit.value, U.lit.to || 0, 2, dt);
    { let px = H.x, py = H.y, acc = 0, k = 0; for (let i = 0; i < NP; i++) { const a = i === 0 ? [H.x, H.y] : trail[i - 1] || trail[trail.length - 1]; const b = trail[Math.min(trail.length - 1, i + 1)], f = trail[Math.max(0, i - 2)]; void px; void py; void acc; void k; let dx = f[0] - b[0], dy = f[1] - b[1]; if (i < 2) { dx = Math.cos(H.a); dy = Math.sin(H.a); } const l = Math.hypot(dx, dy) || 1; data.set([a[0], a[1], dx / l, dy / l], i * 4); } pt.needsUpdate = true; }
    const ca = Math.cos(H.a), sa = Math.sin(H.a); crest.forEach((r, i) => { const L = [], bx = H.x - ca * (0.07 + i * 0.022) - sa * 0.05, by = H.y - sa * (0.07 + i * 0.022) + ca * 0.05, ln = 0.34 - i * 0.03; for (let j = 0; j < 10; j++) { const u = j / 9, w = Math.sin(t * 5 - u * 4 + i) * 0.05 * u, out = ln * (0.75 * u - 0.25 * u * u), bk = ln * u * u * (0.5 + H.v * 0.35); L.push({ x: bx - sa * (out + w) - ca * bk, y: by + ca * (out + w) - sa * bk, z: 0.14 }); } r.userData.set(L); });
    pearl.position.set(P.x, P.y, 0.3); pearl.visible = phase !== "fly"; pg.position.set(P.x, P.y, 0.2); pg.material.opacity = pearl.visible ? 0.8 + 0.1 * Math.sin(t * 7) : 0; pg.scale.setScalar(0.85 + 0.06 * Math.sin(t * 5)); if (pearl.visible && Math.random() < g * 12) S.parts.add(P.x + J() * 0.06, P.y + J() * 0.06, 0.2, { size: 0.06, color: 0xffe29a, life: 0.8, vy: -0.1 });
    lans.forEach((l, i) => { l.k = damp(l.k, l.live ? 1 : 0, 5, dt); l.g.visible = l.k > 0.02; const cur = i === target, s = (0.25 + (cur ? 0.025 * Math.sin(t * 6) : 0)) * l.k; l.g.scale.setScalar(s); l.g.position.x = l.x; l.g.position.y = l.y + Math.sin(t * 1.1 + l.ph) * 0.02; l.g.rotation.z = Math.sin(t * 1.3 + l.ph) * 0.08; l.m.emissiveIntensity = damp(l.m.emissiveIntensity, l.on ? 0.85 : cur ? 0.4 : 0.02, 6, dt); l.m.color.set(l.on || cur ? 0xff5a4c : 0xb76a7c); l.q.position.set(l.x, l.y, 0.02); l.q.material.opacity = damp(l.q.material.opacity, (l.on ? 0.75 : cur ? 0.45 : 0) * l.k, 5, dt); });
    const c = lans[target]; ring.material.opacity = damp(ring.material.opacity, c ? 0.9 : 0, 8, dt); if (c) { ring.position.set(c.x, c.y, 0.3); ring.scale.setScalar(0.26 + 0.05 * ((t * 1.4) % 1)); } dots.forEach((d, i) => { d.material.opacity = c ? (0.35 + 0.35 * Math.sin(t * 6 - i)) * (S.E || target < 2 ? 1 : 0.5) : 0; if (c) { const u = (i + 1) / 10; d.position.set(lerp(P.x, c.x, u), lerp(P.y, c.y, u) + Math.sin(u * 3.14) * 0.06, 0.2); } });
    for (const b of boats) { if (!b.g.visible) continue; b.x += b.d * g * (0.17 - 0.04 * S.E); if (b.x > S.hw + 0.5) b.d = -1; if (b.x < -S.hw - 0.5) b.d = 1; b.hit *= Math.exp(-dt * 2); b.g.position.set(b.x, b.y + Math.sin(t * 1.4 + b.y * 5) * 0.03, 0.12); b.g.rotation.z = Math.sin(t * 1.7 + b.y) * 0.1 + b.hit * Math.sin(t * 20) * 0.4; b.g.scale.set(b.d * 1.05, 1.05, 1.05); }
    if (Math.random() < g * 2) S.bubbles(J() * S.hw * 2, J() * S.HH * 2, -0.3, 1, 0.3);
  }
  S.ready(); S.run(main()); S.expose({ get phase() { return phase; }, H, P, lans, boats, get target() { return target; }, go, at, get X() { return X; } }); return S.api;
}
