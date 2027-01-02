// 鱼王第四章「火烧云：给王鞠躬」（v92）。平时钓鱼那根绿条的进阶版：同样是按住往上、松开往下，
// 但是线会发烫（一直按着不放，绿条就缩、就变红）；它换气时是收线的好机会；它一跃出水面，就要往下划，低头让线。
import * as THREE from "three";
import { LOOKS } from "./fishlooks.js?v=99";
import { V, clamp, lerp, ss, pick, fin, rnd, rockGeo, ribbon, createStage, ICON, J, damp, FIX } from "./kingstage.js?v=99";
import * as SND from "./kingsound.js?v=99";

export const HUOSHAO = { ...LOOKS.arapaima,
  body: { H: 0.155, D: 0.145, W: 0.13, tp: 0.48, ped: 0.5, head: 0.58, nose: 0.13, tailE: 0.7 },
  col: { side: 0x3f7466, back: 0x1f4a48, belly: 0xf3dfb4, at: 0.1, pat: [["grad", 0xff7a2c, { t: [0.34, 0.66], k: 0.85 }], ["grad", 0xf0304a, { t: [0.62, 0.98], k: 0.9 }], ["scales", 0xffe08a, { f: 17, k: 1.5, t: [0.3, 0.97] }]] },
  fin: fin(0xff6a2c, 0xffd06a, 0xd02a3a, 14), dorsal: [{ t: [0.62, 0.95], shape: "round", h: 0.12 }], anal: [{ t: [0.64, 0.95], shape: "round", h: 0.12 }], pelvic: { t: 0.5, h: 0.07 },
  tail: { shape: "round", s: 0.34, base: 0xff3a3a, edge: 0xffc850 }, pec: { s: 0.15, shape: "fan" }, eye: { sy: 0.4, r: 0.045, ring: 0xffc850 }, mouth: { y: 0.28, len: 0.07 } };

const HZ = -0.21; // 水面在屏幕上的高度
const BG = `uniform float sc,er,ht; vec3 col(vec2 uv, vec2 p){ vec2 P=p; p=p*sc+vec2(sc>1.3?.3:.02,${(-HZ).toFixed(2)}*sc-.2); float hz=-.2; vec3 c=mix(vec3(1.,.74,.42), vec3(.99,.5,.46), smoothstep(hz,.18,p.y)); c=mix(c, vec3(.53,.36,.66), smoothstep(.1,.56,p.y)); vec2 s=p-vec2(.06,-.06); float d=length(s); c+=vec3(1.,.7,.3)*exp(-d*d*7.)*.5; c=mix(c,vec3(1.,.95,.72),smoothstep(.118,.11,d));
 float cl=fbm(vec2(p.x*2.4+t*.012,p.y*9.)+2.); c=mix(c,mix(vec3(1.,.64,.52),vec3(1.,.88,.64),smoothstep(.1,.3,p.y+.1)),smoothstep(.45,.7,cl)*smoothstep(hz+.06,.1,p.y)*.75);
 float vx=p.x-.5; float hgt=.34-pow(abs(vx)+1e-4,.82)*.86+.02*vn(vec2(p.x*30.,1.)); hgt=min(hgt,.19+.012*sin(p.x*60.)); float v=smoothstep(.004,-.004,p.y-(hz+.26+hgt*.95-.19)); vec3 vc=mix(vec3(.58,.28,.4),vec3(.38,.2,.38),smoothstep(-.1,.2,p.y)); vc+=vec3(.25,.08,.02)*smoothstep(.1,-.2,vx)*.5; float lv=abs(vx+.03*sin(p.y*22.)+.016*sin(p.y*53.)); vc=mix(vc,vec3(1.,.66,.2)*(1.+er*.4),smoothstep(.02+er*.02,.008,lv-(.25-p.y)*(.02+er*.05))); c=mix(c,vc,v);
 float sm=fbm(vec2(p.x*7.-p.y*2.,p.y*7.-3.-t*.25)); vec2 q=(p-vec2(.5+.25*(p.y-.05),.23))*vec2(5.5-7.*(p.y-.05),3.6); c=mix(c,vec3(1.,.74,.6),smoothstep(1.,.2,length(q)+sm*.9-.25)*.6*smoothstep(.05,.1,p.y));
 vec2 o=p-vec2(.5,.07); c+=vec3(1.,.5,.15)*exp(-dot(o*vec2(1.,1.3),o*vec2(1.,1.3))*(110.-er*85.))*(.5+er*.9); if(er>.01){ float a=atan(o.x,o.y), rr=length(o); float j=vn(vec2(a*9.,rr*9.-t*3.2)); c=mix(c,vec3(1.,.82,.35),er*smoothstep(.62,.8,j)*smoothstep(1.05,.4,abs(a))*smoothstep(.62,.1,rr)*step(0.,o.y)); }
 if(p.y<hz){ float w=(hz-p.y); vec3 sea=mix(vec3(.99,.66,.5),vec3(.42,.38,.64),smoothstep(0.,.36,w)); float rp=vn(vec2(p.x*(9./(.15+w))+t*.5,w*90.-t*.7)); sea+=vec3(.3,.18,.1)*smoothstep(.55,.9,rp); float gl=smoothstep(.16+w*.3,.0,abs(p.x-.06)); sea+=vec3(1.,.7,.35)*gl*smoothstep(.35,.75,vn(vec2(p.x*22.,w*120.-t*1.3)))*.7; sea+=vec3(1.,.35,.1)*er*.25; c=sea; }
 c=mix(c,vec3(1.,.42,.25),ht*smoothstep(.25,.75,length(P*vec2(1.2,.9)))*.45); return c; }`;
const MARK = '<svg viewBox="0 0 64 44"><path d="M60 22C52 8 36 4 24 12 18 15 15 19 12 21 9 15 5 10 1 8c2 6 2 10 2 14s0 8-2 14c4-2 8-7 11-13 3 2 6 6 12 9 12 8 28 4 36-10z" fill="#ff6a3a"/><path d="M60 22C55 13 47 8 39 8c-3 9-3 19 0 28 8 0 16-5 21-14z" fill="#2f6f66"/><path d="M12 21C9 15 5 10 1 8c2 6 2 10 2 14s0 8-2 14c4-2 8-7 11-13z" fill="#ffc34a"/><circle cx="50" cy="18" r="3.4" fill="#2b1c1c"/><circle cx="51" cy="17" r="1.2" fill="#fff"/></svg>';

export function createDuel(o) {
  let phase = "";
  const S = createStage(o, { fov: 28, z: 6.5, icons: [ICON.heart, ICON.flame], of: 3, hud: "k4", sealColor: "#ff7a3a", bgH: 560, amb: { level: 0.06, cut: 520, soft: 0.04, gap: 400 },
    uni: { sc: { value: 1.5 }, er: { value: 0 }, ht: { value: 0 } }, frag: BG,
    light: { sky: 0xffe2d4, ground: 0xb8708a, amb: 1.6, key: 0xffe6bc, ki: 2.5, kp: [-3, 3, 4], rim: 0xff9a5a, ri: 2, rp: [2, 2, -3] },
    fit: (s) => { const tall = s.cam.aspect < 0.9; s.U.sc.value = tall ? 1.5 : 1.02; wl = HZ * 2 * s.HH; X0 = tall ? 0 : -0.2; XR = tall ? s.hw * 0.62 : 1.25; hx = tall ? -s.hw * 0.56 : -1.35; }, step, view });
  const { scene, cam, toon, U } = S; let wl = -0.7, X0 = 0, XR = 0.5, hx = -0.5;
  S.water(HZ, 0.5);
  /* 岸边的石头、自己、鱼竿 */
  const shore = new THREE.Group(); scene.add(shore); [[0, -0.02, 0.5, 0xb07a8c], [-0.48, -0.08, 0.42, 0x9a6880], [0.44, -0.16, 0.34, 0xc08a90], [-0.9, -0.16, 0.46, 0x8c5e7c]].forEach(([x, y, s, c], i) => { const m = S.mesh(rockGeo(7 + i * 5, 0.6), toon(c), shore); m.position.set(x, y - s * 0.5 + 0.13, i * -0.06); m.scale.set(s, s * 0.85, s * 0.6); }); S.above(shore, 8);
  const hero = S.hero(0.6, shore), man = { bow: 0, lean: 0 }; hero.g.position.set(0, 0.1, 0.25); S.above(hero.g, 9);
  const rodM = S.basic(0xa9643c, { side: THREE.DoubleSide }), rod = ribbon(18, 0.032, rodM), lineM = S.basic(0xffffff, { side: THREE.DoubleSide, opacity: 0.95 }), line = ribbon(24, 0.014, lineM); rod.renderOrder = 10; line.renderOrder = 9; S.keep(rod.geometry); S.keep(line.geometry); scene.add(rod, line);
  const F = S.fish(HUOSHAO, 1.3), fs = { x: 0, y: -1, psi: 0, th: 0, face: 1, vx: 0, vy: 0, gx: 0, roll: 0, air: false, nod: 0, k: 1 }; const heatG = S.glow(0xff5a2a, 1.6), breathG = S.glow(0xffe08a, 1.4);
  const rip = Array.from({ length: 5 }, () => { const m = S.mesh(new THREE.RingGeometry(0.9, 1, 60), S.basic(0xffe8d0, { opacity: 0 })); m.renderOrder = 6; m.userData.t = 9; return m; }); let ri = 0; const ripple = (x, s = 1) => { const m = rip[ri++ % 5]; m.userData.t = 0; m.userData.s = s; m.position.set(x, wl - 0.01, 0); };

  /* 绿条 */
  const bar = S.el("k4-bar", `<div class="t"><i class="z"></i><b class="lava"></b><span class="f">${MARK}</span></div><div class="p"><i></i></div><p class="n">按住收线</p>`), tr = bar.querySelector(".t"), zE = bar.querySelector(".z"), fE = bar.querySelector(".f"), pE = bar.querySelector(".p i"), lE = bar.querySelector(".lava"), nE = bar.querySelector(".n");
  const B = { zp: 0.1, zv: 0, zone: 0.32, fp: 0.5, fv: 0, ft: 0.5, nj: 0.6, prog: 0, heat: 0, ht: 0, mode: "calm", out: 0, lava: -1, on: false, jump: 0, tin: 0, speed: 0.5, in: true }; let burn = false, popped = false;
  const ZB = () => (0.3 + 0.07 * S.E + 0.025 * S.assist) * (1 - 0.34 * B.heat);
  function simBar(dt) {
    const held = S.auto ? (B.mode === "leap" ? false : B.fp > B.zp + B.zone * 0.5 && B.heat < 0.7) : S.held(); B.held = held; B.ht = held ? B.ht + dt : 0; B.zone = ZB();
    B.zv = clamp(B.zv + (held ? 2.5 : -2.15) * dt, -1.35, 1.35); B.zp += B.zv * dt; if (B.zp < 0) { B.zp = 0; B.zv = Math.max(0, B.zv); } if (B.zp > 1 - B.zone) { B.zp = 1 - B.zone; B.zv = Math.min(0, B.zv); }
    // 鱼自己乱窜；冲刺时更快，换气时慢慢浮到顶上
    const dash = B.mode === "dash"; if (B.mode === "breath") { B.ft = 0.9; } else if (B.mode === "dive") B.ft = 0.05; else { B.nj -= dt; if (B.nj <= 0) { B.ft = 0.07 + Math.random() * 0.86; B.nj = (dash ? 0.62 : 1.25 - 0.12 * B.r) * (0.7 + Math.random() * 0.7) * (1 + 0.25 * S.E); } }
    const M = B.mode === "breath" ? 0.4 : B.mode === "dive" ? 1.1 : (dash ? 0.82 : 0.42 + 0.06 * B.r) * (1 - 0.2 * S.E), want = clamp((B.ft - B.fp) * 3, -M, M); B.fv += (want - B.fv) * Math.min(1, dt * 5); B.fp = clamp(B.fp + B.fv * dt, 0.04, 0.96);
    B.in = B.fp >= B.zp - 0.02 && B.fp <= B.zp + B.zone + 0.02;
    // 线温：一直按着最烫；松一松就凉
    const up = held ? 0.06 + 0.5 * Math.min(1, Math.max(0, B.ht - 0.25) / 0.7) : -0.6; B.heat = clamp(B.heat + up * (held && dash ? 1.75 : 1) * (held ? 1 - 0.28 * S.E : 1) * dt, 0, 1.02); if (B.heat > 1) burn = true;
    if (B.mode !== "dive") { B.prog = clamp(B.prog + (B.in ? (B.mode === "breath" ? 0.27 : 0.115) * (1 + 0.15 * S.E) : -0.04) * dt, 0, 1); B.out = B.in ? 0 : B.out + dt; if (B.in) B.tin += dt; }
    if (B.lava >= 0) { B.lava += dt * 0.6; if (!popped && held && B.lava > B.zp && B.lava < B.zp + B.zone) { popped = true; B.heat = Math.min(1, B.heat + 0.3 - 0.1 * S.E); SND.S.hot(); S.cap("烫！泡泡过来时松一下手", 1.4, "hot"); lE.classList.add("pop"); setTimeout(() => { B.lava = -1; lE.classList.remove("pop"); }, 260); } else if (B.lava > 1.05) { if (!popped) { B.prog = Math.min(1, B.prog + 0.04); SND.S.bubble(2); } B.lava = -1; } }
  }
  const lash = () => { S.hud({ hearts: S.hearts - 1 }); SND.S.snap(); S.buzz(40); S.shake = 1; S.flash(0.35, "#ff8a5a"); };
  /* 一跳：它沉下去 → 冲出水面 → 低头 */
  function* leap(n, last) {
    B.mode = "dive"; B.lava = -1; nE.textContent = "它沉下去了"; S.cap("它沉下去了……要跳了", 2); SND.S.ready(); fs.gx = X0 + (fs.x > X0 ? -0.1 : 0.1) * XR; fs.mode = "dive"; yield* S.wait(0.95 + 0.25 * Math.random()); if (last) { SND.S.roar(); U.er.to = 1; S.shake = 1.2; yield* S.wait(0.5); }
    phase = "leap"; B.mode = "leap"; B.on = false; fs.air = true; const D = last ? 2.1 : 1.7, t0 = S.T, side = fs.face, x0 = fs.x, x1 = clamp(x0 + side * XR * 0.55, X0 - XR, X0 + XR * 0.8), pk = last ? 2.0 : 1.62; let ok = false, asked = false; SND.S.leap(); S.splash(x0, wl, 0.3, 30, 1.2, [0xffffff, 0xffe2c4]); ripple(x0, 1.4); S.buzz(20); S.ptr.swipe = -9;
    bar.classList.add("leap"); nE.textContent = "往下划！"; const win = 0.8 + 0.1 * S.E + 0.04 * S.assist;
    for (let t = 0; t < D; t += FIX) {
      const q = t / D, y = wl - 0.35 + pk * 4 * q * (1 - q) * 0.95, x = lerp(x0, x1, q); fs.vx = (x - fs.x) / FIX; fs.vy = (y - fs.y) / FIX; fs.x = x; fs.y = y; fs.th += (Math.atan2(fs.vy, Math.abs(fs.vx) * 2.6 + 0.6) - fs.th) * 0.1; B.jump = Math.sin(q * 3.14);
      if (!asked && q > 0.12) { asked = true; S.slow(last ? 0.2 : 0.3 - 0.04 * S.E, last ? 2.1 : 1.35 + 0.35 * S.E); S.cap(last ? "最后一跳，低头！" : "低头，让线！往下划", 3, "hot"); S.tip("down", V(X0 + 0.02, -0.55, 0.5)); }
      if (S.auto && q > 0.3) S.ptr.swipe = S.T; if (!ok && S.ptr.swipe > t0 && q < win) { ok = true; man.bow = 1.15; S.tip(null); S.slow(0.45, 0.5); SND.S.brush(n); SND.pluck(50, { v: 0.2, long: 3 }); S.sparks(x, y, 0.4, last ? 34 : 18, 0xffe08a, 1.2); S.cap(last ? "行大礼！" : pick(["好礼数！", "这一躬，漂亮", "线让出去了"]), 1.6, "good"); S.buzz([15, 30, 25]); S.flash(0.22); }
      if (Math.random() < 0.3) S.parts.add(x + J() * 0.5, y - 0.1, 0.2, { vy: -0.5, vx: J() * 0.4, size: 0.05, color: 0xffe8cc, life: 0.6, g: -3 }); yield;
    }
    S.tip(null); S.splash(fs.x, wl, 0.3, 44, 1.5, [0xffffff, 0xffe2c4]); SND.S.splash(); ripple(fs.x, 1.8); S.shake = 0.8; fs.air = false; fs.mode = null; bar.classList.remove("leap"); B.jump = 0; B.fp = 0.3; B.ft = 0.3; phase = "fight"; nE.textContent = "按住收线"; U.er.to = last ? 0.6 : 0;
    if (!ok) { lash(); S.cap("没有低头，线绷断了一截", 1.8); B.heat = Math.min(0.6, B.heat); yield* S.wait(1.1); } else { B.heat *= 0.3; yield* S.wait(0.7); } return ok;
  }
  function* fight(r) {
    phase = "fight"; Object.assign(B, { r, prog: 0, heat: 0, mode: "calm", zp: 0.3, zv: 0, fp: 0.45, ft: 0.45, nj: 1, lava: -1, out: 0, tin: 0 }); S.hud({ hudOn: true, hearts: 3 }); burn = false; U.er.to = r * 0.18; S.amb({ gap: 400 - r * 70 }); S.title(["第一跳　问好", "第二跳　上火", "第三跳　大礼"][r], ["老规矩：按住往上，松开往下", "线会发烫，别一直按着", "岩浆泡冒上来时，松一下手"][r]); bar.classList.add("on"); yield* S.wait(1.9); if (!r && o.first) S.cap("把它留在绿条里，右边的火苗就会涨", 3);
    const mids = [[], [0.5], [0.36, 0.7]][r]; let mi = 0, told = {}, seq = [["dash", "breath"], ["breath", "dash", "dash", "breath"], ["dash", "lava", "breath", "lava", "dash"]][r], i = 0, t = 0, dur = 2.6; B.on = true;
    const tell = (k, a, d = 2) => { if (!told[k] || S.E) S.cap(a, d); told[k] = 1; };
    for (;;) {
      t += FIX; if (burn) { burn = false; B.heat = 0.35; B.prog = Math.max(0, B.prog - 0.12); lash(); S.cap("线太烫，烧断了！松松手让它凉一凉", 2.2); if (S.hearts <= 0) return false; }
      if (B.out > 2.6) { B.out = 0; S.cap("线松了，快跟上它", 1.4); }
      if (t > dur) { t = 0; if (B.mode !== "calm") { B.mode = "calm"; dur = 1.5 + Math.random() * 1.1; } else { const k = seq[i++ % seq.length]; if (k === "dash") { B.mode = "dash"; dur = 1.9; B.nj = 0; SND.S.charge(); tell("dash", "它发力了！点着按，别一直按住"); fs.face *= -1; } else if (k === "breath") { B.mode = "breath"; dur = 2.5; SND.S.bubble(0); setTimeout(() => SND.S.bubble(2), 180); tell("breath", "咕噜，它上来换气了，快收线！"); } else { B.lava = 0; popped = false; lE.style.display = ""; dur = 2; SND.S.hot(); tell("lava", "岩浆泡来了，碰到绿条时松手"); } } }
      if (B.prog >= 1 || (mi < mids.length && B.prog >= mids[mi])) { const fin2 = B.prog >= 1, ok = yield* leap(r, fin2 && r === 2); if (ok && fin2) { S.hud({ pips: r + 1 }); bar.classList.remove("on"); B.on = false; return true; } if (ok) { mi++; B.prog = Math.min(0.97, B.prog + 0.08); } else { if (S.hearts <= 0) return false; B.prog = Math.max(0, B.prog - 0.2); } burn = false; t = 0; dur = 1.6; B.mode = "calm"; B.on = true; }
      if (phase === "fight" && !B.on) B.on = true; yield;
    }
  }
  function* main() {
    fs.x = X0 - XR * 0.9; fs.y = wl - 0.6; fs.mode = "far"; yield* S.wait(1.2); S.cap("湖面忽然红了一片", 1.8); ripple(X0, 1); yield* S.wait(1.1); fs.mode = "peek"; fs.gx = X0 + 0.05; S.splash(X0, wl, 0.3, 18, 0.9, [0xffffff, 0xffe2c4]); SND.S.splash(); yield* S.wait(0.9); yield* S.talk(o.meet); fs.mode = null; man.bow = 0.8; yield* S.wait(0.8);
    for (let r = o.round || 0; r < 3; r++) for (;;) { if (yield* fight(r)) { S.assist = Math.max(0, S.assist - 1); S.cap(["一跳一让。它点了点头", "它绕着你转了一圈", ""][r] || "", r < 2 ? 2 : 0.01); yield* S.wait(r < 2 ? 2 : 0.5); break; } bar.classList.remove("on"); B.on = false; phase = "rest"; fs.mode = "far"; yield* S.wait(0.8); if (!(yield* S.lose())) return S.finish({ win: false }); fs.mode = null; }
    phase = "end"; S.capOff(); S.hud({ hudOn: false }); S.amb({ gap: 480, soft: 0.05 }); U.er.to = 0.35; fs.mode = "peek"; fs.gx = X0 + 0.1; fs.face = -1; ripple(X0, 1.2); SND.playTune(24, 32, { beat: 0.32 }); yield* S.wait(1.6); yield* S.talk(o.winTalk && o.winTalk.slice(0, 1)); fs.nod = 1; man.bow = 1.15; S.cap("它也给你鞠了一躬", 2); SND.pluck(50, { v: 0.2, long: 3 }); yield* S.wait(1.9); yield* S.talk(o.winTalk && o.winTalk.slice(1));
    yield* S.giveLetter(V(fs.x - 0.45, fs.y + 0.35, 0.4)); S.finish({ win: true });
  }
  S.camAt = () => { cam.position.set(0, 0, 6.5); };
  function step(dt) {
    if (B.on && phase === "fight") simBar(dt); man.bow = Math.max(0, man.bow - dt);
    if (!fs.air) { const t = S.T; let gx, gy; if (fs.mode === "peek") { gx = fs.gx; gy = wl + 0.1 + Math.sin(t * 1.6) * 0.03; } else if (fs.mode === "dive") { gx = fs.gx; gy = wl - 0.62; } else if (fs.mode === "far") { gx = X0 - XR; gy = wl - 0.5; } else if (B.mode === "breath") { gx = fs.x + fs.face * 0.05; gy = wl + 0.04; } else { const sp = B.mode === "dash" ? 1 : 0.55; gx = X0 + XR * Math.sin(t * 0.7 * sp * 1.6 + 1) * 0.95; gy = wl - 0.42 + 0.3 * B.fp; }
      const k = fs.mode === "dive" ? 14 : B.mode === "dash" ? 9 : 4; fs.vx += ((gx - fs.x) * k - fs.vx * 2 * Math.sqrt(k) * 0.9) * dt; fs.vy += ((gy - fs.y) * k - fs.vy * 2 * Math.sqrt(k) * 0.9) * dt; fs.x += fs.vx * dt; fs.y += fs.vy * dt; if (fs.mode !== "peek" && Math.abs(fs.vx) > 0.12) fs.face = Math.sign(fs.vx); const want = fs.mode === "peek" ? 0.42 - fs.nod * 0.95 * ss(0, 0.3, nodT) * (1 - ss(1.1, 1.6, nodT)) : B.mode === "breath" ? 0.28 : clamp(fs.vy * 0.5, -0.5, 0.5); fs.th += (want - fs.th) * 5 * dt; if (fs.nod) nodT += dt; }
  }
  let nodT = 0;
  function view(g, dt) {
    const t = S.T; U.er.value = damp(U.er.value, (U.er.to || 0) * (1 + 0.12 * Math.sin(t * 9)), 2, dt); U.ht.value = damp(U.ht.value, B.on ? Math.max(0, B.heat - 0.45) * 1.6 : 0, 6, dt);
    fs.psi += ((fs.face < 0 ? Math.PI : 0) - fs.psi) * (1 - Math.exp(-dt * 8)); F.g.position.set(fs.x, fs.y, 0); F.g.rotation.set(0, fs.psi - 0.25 * Math.cos(fs.psi), fs.th); F.swim(fs.air ? 2.4 : 0.7 + Math.hypot(fs.vx, fs.vy) * 0.5); F.f.vigor = fs.air ? 1.5 : 1;
    const dash = B.on && B.mode === "dash", br = B.on && B.mode === "breath"; heatG.position.set(fs.x, fs.y, -0.1); heatG.material.opacity = damp(heatG.material.opacity, dash ? 0.7 + 0.2 * Math.sin(t * 20) : 0, 8, dt); breathG.position.set(fs.x + Math.cos(fs.psi) * 0.5, wl + 0.1, 0.1); breathG.material.opacity = damp(breathG.material.opacity, br ? 0.75 : 0, 8, dt);
    if (br && Math.random() < g * 20) S.parts.add(fs.x + Math.cos(fs.psi) * 0.6 + J() * 0.15, wl + 0.03, 0.3, { vy: 0.3, vx: J() * 0.2, size: 0.04 + Math.random() * 0.05, kind: 1, life: 0.9, g: 0.3 }); if (dash && Math.random() < g * 40) S.splash(fs.x + Math.cos(fs.psi) * 0.4, wl, 0.3, 1, 0.5, [0xffffff, 0xffd8b0]); if (U.er.value > 0.3 && Math.random() < g * 26 * U.er.value) { const a = J() * 1.2; S.parts.add((S.U.sc.value > 1.3 ? 0.14 : 0.47) * 2 * S.HH + J() * 0.06, 0.02 * 2 * S.HH + 0.25, -0.5, { vx: Math.sin(a) * 1.3, vy: 1.3 + Math.random() * 1.2, size: 0.05 + Math.random() * 0.07, color: pick([0xffd060, 0xff8a3a, 0xfff0a0]), life: 1.3, g: -1.8, drag: 0.2 }); }
    for (const m of rip) { m.userData.t += g; const q = m.userData.t / 1.5; m.material.opacity = q < 1 ? 0.75 * (1 - q) : 0; const s = (0.12 + q * 0.75) * (m.userData.s || 1); m.scale.set(s, s * 0.2, 1); }
    // 自己、鱼竿、鱼线
    const by = -S.HH * 0.72; shore.position.set(hx, by, 0.6); const bw = ss(0, 0.28, man.bow) * (1 - ss(0.95, 1.15, man.bow)); man.b = damp(man.b || 0, man.bow > 0 ? Math.max(bw, man.bow > 0.25 ? 1 : 0) : 0, 12, dt); hero.g.rotation.set(0, Math.PI - 0.5, 0); hero.g.rotation.order = "YXZ"; hero.g.rotation.x = man.b * 0.95 - (B.on && B.held ? 0.12 : 0); hero.pose(dt, 0);
    const ten = B.on ? 0.35 + (B.held ? 0.35 : 0) + B.heat * 0.2 : 0.15, mx = fs.x + Math.cos(fs.psi) * Math.cos(fs.th) * 0.62, my = fs.y + Math.sin(fs.th) * 0.62, bx = hx + 0.14, byy = by + 0.34 - man.b * 0.16, a0 = 1.02 - man.b * 0.75, LN = 0.95, pts = []; let ang = a0, px = bx, py = byy; const to = Math.atan2(my - byy, mx - bx); for (let i = 0; i < 18; i++) { pts.push({ x: px, y: py, z: 0.75 }); ang += (to - ang) * ten * 0.13 * (i / 17) * (1 - man.b * 0.8); px += Math.cos(ang) * LN / 17; py += Math.sin(ang) * LN / 17; } rod.userData.set(pts); const e = pts[17], ln = [], sag = (1 - ten) * 0.24 + man.b * 0.5; for (let i = 0; i < 24; i++) { const u = i / 23; ln.push({ x: lerp(e.x, mx, u), y: lerp(e.y, my, u) - Math.sin(u * 3.14) * sag + (B.held ? Math.sin(u * 40 + t * 60) * 0.004 * B.heat : 0), z: 0.7 }); } line.userData.set(ln); lineM.opacity = phase === "end" || fs.mode === "far" || phase === "" ? 0 : 0.95; lineM.color.setHSL(0.09 - 0.08 * B.heat, 1, 1 - 0.42 * B.heat);
    // 绿条
    const H = tr.clientHeight || 400, hsl = `hsl(${Math.round(128 - 122 * B.heat)} ${62 + 24 * B.heat}% ${58}%)`; zE.style.height = (B.zone * 100).toFixed(2) + "%"; zE.style.transform = `translate3d(0,${(-B.zp * H).toFixed(1)}px,0)`; zE.style.background = B.mode === "breath" ? "linear-gradient(#ffe48a,#ffc23e)" : hsl; fE.style.transform = `translate3d(-50%,${(-(B.fp + (fs.air ? B.jump * 0.55 + 0.6 : 0)) * H).toFixed(1)}px,0) rotate(${clamp(-B.fv * 40, -35, 35).toFixed(1)}deg) scale(${fs.air ? 1.35 : 1})`; pE.style.transform = `scaleY(${B.prog.toFixed(3)})`; bar.classList.toggle("dash", dash); bar.classList.toggle("breath", br); bar.classList.toggle("out", B.on && !B.in); lE.style.opacity = B.lava >= 0 ? 1 : 0; if (B.lava >= 0) lE.style.transform = `translate3d(-50%,${(-B.lava * H).toFixed(1)}px,0)`; bar.style.rotate = (man.b * 9).toFixed(1) + "deg"; if (B.heat > 0.75 && B.held && Math.random() < dt * 5) SND.S.hot();
  }
  S.ready(); S.run(main()); S.expose({ get phase() { return phase + ":" + B.mode; }, B, fs }); return S.api;
}
