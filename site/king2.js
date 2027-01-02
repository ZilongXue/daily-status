// 鱼王第二章「呼噜：冰上挪灯」（v92）。从上往下看冰湖：放一盏灯，它就朝着光游，碰到东西才停；不计时，慢慢想。
import * as THREE from "three";
import { LOOKS } from "./fishlooks.js?v=94";
import { V, clamp, lerp, ss, pick, fin, rnd, tex, rockGeo, createStage, ICON, J, damp, angTo, NOISE } from "./kingstage.js?v=94";
import * as SND from "./kingsound.js?v=94";

export const HULU = { ...LOOKS.sleeper,
  body: { H: 0.17, D: 0.17, W: 0.18, tp: 0.36, ped: 0.24, head: 0.36, nose: 0.14, tailE: 1.0 },
  col: { side: 0xa6bdd4, back: 0x84a2c2, belly: 0xe6eef5, at: 0.05, pat: [["spots", 0xdcebf7, { f: 15, r: 0.13, p: 0.42, sy: [0.15, 1.1] }], ["gills", 0x56708c, { t: 0.245, n: 5, gap: 0.016, sy: [-0.45, 0.3] }]] },
  fin: fin(0x7f9ab6, 0xb9cfe2, 0x6a86a4, 0), dorsal: [{ t: [0.44, 0.57], shape: "round", h: 0.1 }, { t: [0.68, 0.76], shape: "round", h: 0.06 }],
  gill: false, pec: { wing: true, t: 0.3, sy: -0.55, s: 0.17 }, pelvic: { t: 0.66, h: 0.05 }, tail: { shape: "hetero", s: 0.3 },
  mouth: { y: -0.42, len: 0.055, col: 0x4a5c70 }, eye: { r: 0.04, t: 0.1, sy: 0.18, ring: 0x9ad0e0 } };
// 那只红手套
export function mitten(S) {
  const g = new THREE.Group(), wh = S.toon(0xfff8f0), kt = S.keep(tex(256, (x) => { x.fillStyle = "#f4574e"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "rgba(150,20,30,.28)"; x.lineWidth = 3; for (let a = 0; a < 256; a += 16) for (let b = 0; b < 256; b += 12) { x.beginPath(); x.moveTo(a, b); x.lineTo(a + 8, b + 9); x.lineTo(a + 16, b); x.stroke(); } })), km = S.toon(0xffffff, { map: kt });
  const palm = S.mesh(new THREE.CapsuleGeometry(0.075, 0.07, 10, 24), km, g); palm.scale.set(1.1, 1.05, 0.62); palm.position.y = 0.1;
  const th = S.mesh(new THREE.CapsuleGeometry(0.03, 0.045, 8, 16), km, g); th.position.set(0.088, 0.085, 0); th.rotation.z = -0.75; th.scale.z = 0.8;
  const cuff = S.mesh(new THREE.TorusGeometry(0.07, 0.026, 12, 32), wh, g); cuff.rotation.x = Math.PI / 2; cuff.scale.set(1.12, 0.72, 1.1); cuff.position.y = 0.005;
  const fl = S.keep(tex(128, (x) => { x.translate(64, 64); x.strokeStyle = "#fff"; x.lineWidth = 8; x.lineCap = "round"; for (let i = 0; i < 6; i++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 50); x.moveTo(0, 31); x.lineTo(12, 43); x.moveTo(0, 31); x.lineTo(-12, 43); x.stroke(); } }));
  for (const s of [1, -1]) { const m = S.mesh(new THREE.PlaneGeometry(0.1, 0.1), S.keep(new THREE.MeshBasicMaterial({ map: fl, transparent: true })), g); m.position.set(0, 0.105, s * 0.0505); m.rotation.y = s < 0 ? Math.PI : 0; }
  return g;
}

/* 关卡：# 冰柱，<>^v 暗流，S 它睡着的地方，O 冰洞；best 是最少几步（广搜算的） */
const W = 6, H = 7, D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], ARROW = { ">": 0, "<": 1, v: 2, "^": 3 };
export const LEVELS = [
  { name: "第一局　醒一醒", sub: "它朝着光游，碰到东西才停", best: 4, maps: [["#..#..", ".....#", ".S...#", "......", ".##O..", "......", "..#..."], ["..##..", ".O..#.", "....#.", ".#....", "....S.", "......", "....##"], ["..#..#", "..S..#", "......", ".....#", ".O.#..", "......", "..#..."]] },
  { name: "第二局　暗流", sub: "箭头上的水会把它带走", best: 5, maps: [["..<...", "<.O...", "......", "#..#.<", "..#..S", "......", "..##.."], [".....#", ".#....", "..O.#.", "..#>v.", "S.>^..", "..#...", "......"], [".#....", "...#v>", "..##O.", "....#>", "......", ".S..#.", "......"]] },
  { name: "第三局　呼噜包", sub: "它趴过的地方会鼓起来，回不去了", best: 6, bump: true, maps: [["......", "....#.", ">....#", "...#.^", ".S.#.O", "...#.#", "......"], ["##.#..", "......", "..S..<", "......", ".....#", "...v.O", "...<.."], ["....>.", "......", ".#..O.", ".##.#.", "^.....", "......", "..S..#"]] },
];
export function slide(g, bumps, x, y, d) { const p = [[x, y]]; for (let n = 0; n < 40; n++) { const nx = x + D4[d][0], ny = y + D4[d][1], c = nx < 0 || ny < 0 || nx >= W || ny >= H ? "#" : g[ny][nx]; if (c === "#" || bumps.has(nx + ny * W)) return { x, y, p }; x = nx; y = ny; p.push([x, y]); if (c === "O") return { x, y, p, win: true }; if (c in ARROW) d = ARROW[c]; } return { x, y, p }; }
export function solve(g, x0, y0, b0, grow) { let q = [[x0, y0, b0, []]]; const seen = new Set(); for (let n = 0; q.length && n < 9000;) { const nq = []; for (const [x, y, b, m] of q) for (let d = 0; d < 4; d++) { n++; const r = slide(g, b, x, y, d); if (r.p.length < 2) continue; const mm = [...m, d]; if (r.win) return mm; let bb = b; if (grow) { bb = new Set(b); bb.add(x + y * W); } const k = r.x + r.y * W + (grow ? ":" + [...bb].sort((a, c) => a - c).join() : ""); if (seen.has(k)) continue; seen.add(k); nq.push([r.x, r.y, bb, mm]); } q = nq; } return null; }

const WATERF = `varying vec2 vUv; uniform float t; ${NOISE} void main(){ vec2 p=vUv*vec2(6.6,7.6); vec3 c=mix(vec3(.16,.42,.62),vec3(.3,.62,.78),vn(p*.6+t*.05)); c+=.22*caus(p*.9,t)*vec3(.7,1.,1.); gl_FragColor=vec4(c,1.); }`;
const ICEF = `varying vec2 vUv; uniform float t; uniform vec3 au; ${NOISE}
void main(){ vec2 p=vUv*vec2(6.6,7.6)-vec2(.3), c=fract(p)-.5, id=floor(p); float in1=step(0.,p.x)*step(p.x,6.)*step(0.,p.y)*step(p.y,7.);
 vec2 q=abs(c)-.36; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.08; float cell=smoothstep(.012,-.012,d), edge=smoothstep(.022,.0,abs(d+.01));
 float n=vn(p*1.7+3.), m=vn(p*4.3+9.); float cr=pow(1.-abs(2.*n-1.),34.)*.8+pow(1.-abs(2.*m-1.),40.)*.35;
 float a=vn(vec2(p.x*.5+t*.05,p.y*.28-t*.03))*vn(vec2(p.x*1.1-t*.04,p.y*.3+4.)); vec3 k=vec3(.78,.93,1.)+au*smoothstep(.2,.6,a)*.5;
 float al=.13+.16*cell*in1+.34*edge*in1+.5*cr+.3*smoothstep(.2,.6,a)*.6; gl_FragColor=vec4(k,min(.8,al)); }`;

export function createDuel(o) {
  let L = null, wantDir = -1; const lids = [];
  const S = createStage(o, { fov: 30, z: 14, unit: 2.2, icons: [null, ICON.lamp], of: 3, hud: "k2", sealColor: "#f4574e", amb: { level: 0.03, cut: 300, soft: 0.04, gap: 520 },
    frag: "vec3 col(vec2 uv, vec2 p){ return mix(vec3(.72,.84,.95),vec3(.9,.95,1.),uv.y); }",
    light: { sky: 0xdfeaff, ground: 0xb4c4f0, amb: 1.5, key: 0xffecd6, ki: 1.75, kp: [-5, 6, 1.5], rim: 0xa8d8ff, ri: 0.5, rp: [5, 2, -4] },
    fit: (s) => { const a = s.cam.aspect; dist = Math.max(7.5 / (2 * Math.tan(s.cam.fov * Math.PI / 360) * Math.min(a, 1.1)), 12.4 / (2 * Math.tan(s.cam.fov * Math.PI / 360))); },
    onTap: (p) => { if (phase !== "turn") return; const h = S.onPlane(p.x, p.y, V(0, 1, 0), 0); if (h) choose(h.x, h.z); }, onSwipe: (d) => { if (phase === "turn" && S.keys.size) wantDir = D4.findIndex((q) => q[0] === d[0] && q[1] === d[1]); }, step, view });
  const { scene, cam, toon } = S; let dist = 15, phase = "";
  const X = (i) => i - 2.5, Zc = (j) => j - 3, R = rnd(11);
  const w = S.mesh(new THREE.PlaneGeometry(7.6, 9.4).rotateX(-Math.PI / 2), S.keep(new THREE.ShaderMaterial({ uniforms: { t: S.U.t }, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: WATERF }))); w.position.y = -0.85;
  const ice = S.mesh(new THREE.PlaneGeometry(6.6, 7.6).rotateX(-Math.PI / 2), S.keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: S.U.t, au: { value: V(-0.5, 0.25, -0.1) } }, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: ICEF }))); ice.renderOrder = 3;
  // 雪岸：一大片雪，中间挖一个圆角的湖
  { const sh = new THREE.Shape().moveTo(-20, -24).lineTo(20, -24).lineTo(20, 24).lineTo(-20, 24).lineTo(-20, -24), h = new THREE.Path(), a = 3.12, b = 3.62, r = 0.7; h.moveTo(-a + r, -b).lineTo(a - r, -b).quadraticCurveTo(a, -b, a, -b + r).lineTo(a, b - r).quadraticCurveTo(a, b, a - r, b).lineTo(-a + r, b).quadraticCurveTo(-a, b, -a, b - r).lineTo(-a, -b + r).quadraticCurveTo(-a, -b, -a + r, -b); sh.holes.push(h);
    const m = S.mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.1, bevelSize: 0.16, bevelThickness: 0.16, bevelSegments: 5, curveSegments: 10 }).rotateX(-Math.PI / 2), [toon(0xf3f6ff), toon(0x9ccdec)]); m.position.y = -1.12;
    const lump = S.keep(new THREE.SphereGeometry(1, 22, 14)), lm = toon(0xfafcff), I = new THREE.InstancedMesh(lump, lm, 40), q = new THREE.Object3D(); for (let i = 0; i < 40; i++) { const t = i / 40 * 6.283, c = Math.cos(t), s = Math.sin(t), e = Math.max(Math.abs(c) / 3.55, Math.abs(s) / 4.05); q.position.set(c / e + J() * 0.25, 0.06, s / e + J() * 0.25); const k = 0.3 + R() * 0.28; q.scale.set(k, k * 0.62, k); q.updateMatrix(); I.setMatrixAt(i, q.matrix); } I.frustumCulled = false; scene.add(I); }
  { for (let i = 0; i < 9; i++) for (const e of [-1, 1]) { const f = S.mesh(new THREE.CircleGeometry(0.075, 14).rotateX(-Math.PI / 2), S.basic(0xb4c6ea, { opacity: 0.8 })); f.position.set(-0.55 - i * 0.34 + e * 0.02, 0.165, -4.6 + i * 0.05 + e * 0.1 - 0.25 * Math.sin(i * 0.6)); f.scale.z = 0.7; f.renderOrder = 2; } }
  const tree = (x, z, s) => { const g = new THREE.Group(); const tr = S.mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.4, 8), 0x9a7358, g); tr.position.y = 0.2; for (let i = 0; i < 3; i++) { const c = S.mesh(new THREE.ConeGeometry(0.62 - i * 0.15, 0.72, 12), [0x5fa58d, 0x6db79b, 0x7dc6a8][i], g); c.position.y = 0.62 + i * 0.4; const n = S.mesh(new THREE.ConeGeometry(0.46 - i * 0.12, 0.36, 12), 0xffffff, g); n.position.y = 0.84 + i * 0.4; } g.position.set(x, 0.1, z); g.scale.setScalar(s); scene.add(g); return g; };
  for (const [x, z, s] of [[-2.9, -5.3, 1.25], [2.5, -5.5, 1.35], [3.5, -4.9, 0.9], [-4.6, -3.4, 1.3], [4.7, -2.2, 1.2], [-4.8, 1.6, 1.15], [4.8, 2.8, 1.3], [-6.4, -0.6, 1.5], [6.6, -5, 1.5], [6.4, 0.6, 1.1], [-6.2, 4.4, 1.3], [-6.8, -5.6, 1.6], [7.6, 3.6, 1.4], [-8.4, 2, 1.4], [9, -2, 1.5], [-9.4, -3, 1.6]]) tree(x, z, s);
  const hero = S.hero(1.25); hero.g.position.set(-0.55, 0.14, -4.75);
  // 火堆上的热可可
  const pot = new THREE.Group(); { for (let i = 0; i < 5; i++) { const l = S.mesh(new THREE.CapsuleGeometry(0.07, 0.4, 6, 10), 0x9a6b4a, pot); l.rotation.set(0, i * 1.257, 1.25); l.position.set(Math.cos(i * 1.257) * 0.12, 0.08, -Math.sin(i * 1.257) * 0.12); } const p = S.mesh(new THREE.CylinderGeometry(0.26, 0.22, 0.34, 24), 0xff7f6e, pot); p.position.y = 0.5; const c = S.mesh(new THREE.CircleGeometry(0.23, 24).rotateX(-Math.PI / 2), 0x8a5236, pot); c.position.y = 0.675; for (const s of [-1, 1]) { const h = S.mesh(new THREE.TorusGeometry(0.07, 0.022, 8, 16), 0xffd9a0, pot); h.position.set(s * 0.28, 0.55, 0); } pot.position.set(0.6, 0.14, -4.75); scene.add(pot); }
  const fire = S.glow(0xffb45a, 1.5, { parent: pot }); fire.position.y = 0.25;
  // 冰洞、灯、箭头、冰柱
  const hole = new THREE.Group(), dark = S.mesh(new THREE.CircleGeometry(0.4, 40).rotateX(-Math.PI / 2), S.keep(new THREE.MeshBasicMaterial({ color: 0x1f6f9c, toneMapped: false })), hole); dark.position.y = 0.02; const rim = S.mesh(new THREE.TorusGeometry(0.42, 0.085, 12, 44).rotateX(-Math.PI / 2), 0xffffff, hole); rim.position.y = 0.04; rim.scale.y = 0.8; const hg = S.glow(0xffd58a, 1.9, { parent: hole }); hg.position.y = 0.3; scene.add(hole);
  const lamp = new THREE.Group(); { const b = S.mesh(new THREE.BoxGeometry(0.34, 0.36, 0.34), toon(0xdff4ff, { transparent: true, opacity: 0.7, emissive: 0xffb84a, emissiveIntensity: 0.55 }), lamp); b.position.y = 0.2; const c = S.mesh(new THREE.SphereGeometry(0.1, 16, 12), S.keep(new THREE.MeshBasicMaterial({ color: 0xfff0b0, toneMapped: false })), lamp); c.position.y = 0.19; const t = S.mesh(new THREE.BoxGeometry(0.4, 0.07, 0.4), 0xffffff, lamp); t.position.y = 0.41; scene.add(lamp); lamp.visible = false; }
  const lg = S.glow(0xffc35a, 2.6, { parent: lamp }); lg.position.y = 0.25; lg.material.opacity = 0.75;
  const chev = S.keep(tex(128, (x) => { x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = 15; x.lineCap = x.lineJoin = "round"; for (const a of [24, 66]) { x.beginPath(); x.moveTo(a, 32); x.lineTo(a + 34, 64); x.lineTo(a, 96); x.stroke(); } }));
  const pool = { pillar: [], arrow: [], bump: [], dot: [] };
  const pillar = () => { const g = new THREE.Group(); for (const [x, z, r, h, c] of [[0, 0, 0.27, 0.95, 0xa9dcf5], [0.2, 0.14, 0.17, 0.58, 0xc4eafb], [-0.2, 0.1, 0.15, 0.46, 0xbde4f8]]) { const m = S.mesh(new THREE.CylinderGeometry(r * 0.42, r, h, 6), toon(c, { emissive: 0x4a9ccc, emissiveIntensity: 0.25 }), g); m.position.set(x, h / 2, z); m.rotation.y = x * 5; const t = S.mesh(new THREE.ConeGeometry(r * 0.46, r * 0.7, 6), 0xffffff, g); t.position.set(x, h + r * 0.3, z); t.rotation.y = x * 5; } const s = S.mesh(new THREE.SphereGeometry(0.4, 18, 10), 0xffffff, g); s.scale.y = 0.22; scene.add(g); return g; };
  const arrow = () => { const m = S.mesh(new THREE.PlaneGeometry(0.72, 0.72).rotateX(-Math.PI / 2), S.basic(0x2f86c4, { map: chev, opacity: 0.9 })); m.renderOrder = 5; m.position.y = 0.03; return m; };
  const bumpM = () => { const g = new THREE.Group(), m = S.mesh(new THREE.SphereGeometry(0.4, 26, 14, 0, 7, 0, 1.57), toon(0xcdeefc, { emissive: 0x5aa8d0, emissiveIntensity: 0.2 }), g); m.scale.y = 0.72; const c = S.mesh(new THREE.SphereGeometry(0.2, 18, 10, 0, 7, 0, 1.57), 0xffffff, g); c.position.y = 0.2; c.scale.y = 0.55; scene.add(g); return g; };
  const dot = () => { const s = S.sprite(S.soft, 0.3, { color: 0xffffff, a: 0.9, order: 6 }); return s; };
  const take = (k, mk, i) => pool[k][i] || (pool[k][i] = mk());
  for (let i = 0; i < 12; i++) take("dot", dot, i).visible = false;
  const ends = [0, 1, 2, 3].map(() => { const m = S.mesh(new THREE.RingGeometry(0.27, 0.34, 40).rotateX(-Math.PI / 2), S.basic(0xfff3c0, { opacity: 0 })); m.position.y = 0.035; m.renderOrder = 6; return m; });

  // 呼噜
  const F = S.fish(HULU, 2.45), fs = { x: 0, z: 0, y: -0.55, yaw: 0, pitch: 0, v: 0, roll: 0 }; const mit = mitten(S); mit.scale.setScalar(1.15); mit.position.set(0.5 - 0.5, 0.15, 0); mit.rotation.set(0.35, 0.2, 0.2); F.f.body.add(mit);
  for (const s of [1, -1]) { const m = S.mesh(new THREE.SphereGeometry(0.031, 20, 12, 0, 7, 0, 1.57), 0x7f9bb8, F.f.body); m.position.set(0.5 - 0.13, 0.034, s * 0.112); m.rotation.x = s * 0.9; lids.push(m); }
  const zt = S.keep(tex(128, (x) => { x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = 5; x.fillStyle = "rgba(255,255,255,.22)"; x.beginPath(); x.arc(64, 64, 54, 0, 7); x.fill(); x.stroke(); x.lineWidth = 9; x.lineJoin = x.lineCap = "round"; x.beginPath(); x.moveTo(44, 46); x.lineTo(84, 46); x.lineTo(44, 84); x.lineTo(84, 84); x.stroke(); })), zs = Array.from({ length: 4 }, () => { const s = S.sprite(zt, 0.3, { a: 0, order: 12, depth: false }); s.userData.t = -1; return s; });
  const snore = () => { const z = zs.find((q) => q.userData.t < 0); if (!z) return; z.userData.t = 0; z.userData.p = [fs.x + Math.cos(fs.yaw) * 0.8, 0.2, fs.z - Math.sin(fs.yaw) * 0.8]; SND.S.snore && SND.S.snore(); };
  const snow = Array.from({ length: 46 }, () => ({ x: J() * 12, y: Math.random() * 5, z: J() * 13, s: 0.5 + Math.random() })), snowG = new THREE.InstancedMesh(S.keep(new THREE.SphereGeometry(0.03, 10, 8)), S.keep(new THREE.MeshBasicMaterial({ color: 0xffffff })), 46), q0 = new THREE.Object3D(); snowG.frustumCulled = false; scene.add(snowG);

  /* 底下一排：退一步、灯、提示 */
  const bar = S.el("k2-bar", '<button type="button" class="u">退一步</button><p><i></i><b></b></p><button type="button" class="h">问大叔</button>'); bar.querySelector(".u").onclick = () => undo(); bar.querySelector(".h").onclick = () => hint();
  const drawBar = () => { bar.classList.toggle("on", phase === "turn" || phase === "swim"); bar.querySelector("b").textContent = "× " + Math.max(0, L ? L.lamps : 0); bar.querySelector(".u").disabled = !L || !L.hist.length; bar.querySelector(".h").hidden = !(L && (S.E || L.fails || S.assist)); bar.querySelector("p").classList.toggle("low", !!L && L.lamps <= 2); };

  function load(k, n) {
    const def = LEVELS[k], g = def.maps[n % def.maps.length]; let sx = 0, sy = 0, hx = 0, hy = 0, pi = 0, ai = 0; g.forEach((r, y) => [...r].forEach((c, x) => { if (c === "S") { sx = x; sy = y; } if (c === "O") { hx = x; hy = y; } if (c === "#") { const m = take("pillar", pillar, pi++); m.visible = true; m.position.set(X(x), 0, Zc(y)); m.rotation.y = (x * 3 + y) % 6; m.scale.setScalar(0.94 + ((x + y * 2) % 3) * 0.06); } if (c in ARROW) { const m = take("arrow", arrow, ai++); m.visible = true; m.position.set(X(x), 0.03, Zc(y)); m.rotation.y = [0, Math.PI, -Math.PI / 2, Math.PI / 2][ARROW[c]]; m.userData.d = ARROW[c]; m.userData.c = [X(x), Zc(y)]; } }));
    for (; pi < pool.pillar.length; pi++) pool.pillar[pi].visible = false; for (; ai < pool.arrow.length; ai++) pool.arrow[ai].visible = false; for (const b of pool.bump) { b.visible = false; b.userData.on = false; }
    hole.position.set(X(hx), 0, Zc(hy)); L = { k, def, g, sx, sy, hx, hy, x: sx, y: sy, bumps: new Set(), hist: [], lamps: def.best + (S.E ? 4 : 2) + S.assist, fails: 0 }; reset(); fs.x = X(sx); fs.z = Zc(sy);
  }
  const reset = () => { Object.assign(L, { x: L.sx, y: L.sy, bumps: new Set(), hist: [], lamps: L.def.best + (S.E ? 4 : 2) + Math.min(3, L.fails + S.assist) }); drawBar(); syncBumps(); };
  const syncBumps = () => { const A = [...L.bumps]; A.forEach((c, i) => { const b = take("bump", bumpM, i); if (!b.userData.on) { b.userData.on = true; b.userData.k = 0; } b.visible = true; b.position.set(X(c % W), 0, Zc(Math.floor(c / W))); }); for (let i = A.length; i < pool.bump.length; i++) { pool.bump[i].visible = false; pool.bump[i].userData.on = false; } };
  function undo() { if (phase !== "turn" || !L.hist.length) return; const h = L.hist.pop(); L.x = h.x; L.y = h.y; L.bumps = h.b; L.lamps++; fs.x = X(L.x); fs.z = Zc(L.y); SND.S.puff(); syncBumps(); drawBar(); }
  let hintD = -1; function hint() { if (phase !== "turn") return; const m = solve(L.g, L.x, L.y, L.bumps, L.def.bump); if (!m) { S.cap("北极熊大叔摇摇头：这样走不通了，退一步吧", 2.6); return; } hintD = m[0]; S.cap("北极熊大叔指了指" + ["右边", "左边", "下面", "上面"][hintD], 2); SND.pluck(79, { v: 0.1 }); }
  function choose(wx, wz) { const dx = wx - X(L.x), dz = wz - Zc(L.y); if (Math.hypot(dx, dz) < 0.45) { S.puff(pick(["呼……", "再睡五分钟……", "嗯？"]), V(fs.x, 0.9, fs.z)); SND.S.bubble(); return; } const ax = Math.abs(dx), az = Math.abs(dz); if (Math.min(ax, az) > 0.75 && Math.max(ax, az) < Math.min(ax, az) * 1.9) { S.cap("它只看得见正前后左右的光", 1.6); SND.S.bump(); return; } wantDir = ax > az ? (dx > 0 ? 0 : 1) : dz > 0 ? 2 : 3; }

  function* turnTo(yaw, t = 0.34) { const a = fs.yaw, d = angTo(a, yaw); yield* S.over01(t * (0.5 + Math.abs(d) / 3.2), (u) => { fs.yaw = a + d * ss(0, 1, u); }); }
  const YAW = [0, Math.PI, -Math.PI / 2, Math.PI / 2];
  function* move(d) {
    const r = slide(L.g, L.bumps, L.x, L.y, d); hintD = -1; if (r.p.length < 2) { S.cap("这边贴着冰，放不下灯", 1.4); SND.S.bump(); return false; }
    phase = "swim"; L.hist.push({ x: L.x, y: L.y, b: new Set(L.bumps) }); L.lamps--; drawBar(); const P = r.p, first = P.findIndex((q, i) => i && (q[0] !== P[0][0] && q[1] !== P[0][1])), lit = P[first > 0 ? first - 1 : P.length - 1];
    lamp.position.set(X(lit[0]), 0, Zc(lit[1])); lamp.visible = true; lamp.userData.k = 0; SND.S.lamp(); S.sparks(lamp.position.x, 0.4, lamp.position.z, 9, 0xffe0a0, 0.6); if (r.win) lamp.visible = false;
    if (L.def.bump) { const c = L.x + L.y * W; L.bumps.add(c); }
    yield* turnTo(YAW[d]); if (L.def.bump) { syncBumps(); SND.S.pop(); }
    let sp = 0, i = 0, dist0 = 0; const V0 = 5.2;
    while (i < P.length - 1) { const [ax, ay] = P[i], [bx, by] = P[i + 1], ex = X(bx), ez = Zc(by), left = P.length - 1 - i; sp = Math.min(V0, sp + 11 / 120); if (left === 1) sp = Math.max(1.6, Math.min(sp, 2 + Math.hypot(ex - fs.x, ez - fs.z) * 4)); const dd = D4.findIndex((q) => q[0] === Math.sign(bx - ax) && q[1] === Math.sign(by - ay)); fs.yaw += angTo(fs.yaw, YAW[dd]) * 0.09; const dx = ex - fs.x, dz = ez - fs.z, l = Math.hypot(dx, dz), st = sp / 120; fs.v = sp; dist0 += st; if (l <= st) { fs.x = ex; fs.z = ez; i++; const c = L.g[by][bx]; if (c in ARROW) { SND.S.puff(); S.bubbles(ex, 0.1, ez, 6, 0.8); } if (lamp.visible && bx === lit[0] && by === lit[1]) { lamp.visible = false; S.sparks(ex, 0.3, ez, 8, 0xffd080, 0.6); SND.pluck(67 + Math.min(12, i * 2), { v: 0.12 }); } } else { fs.x += dx / l * st; fs.z += dz / l * st; } if (Math.random() < 0.12) S.bubbles(fs.x - Math.cos(fs.yaw) * 0.8, 0.05, fs.z + Math.sin(fs.yaw) * 0.8, 1, 0.3); yield; }
    lamp.visible = false; fs.v = 0; L.x = r.x; L.y = r.y; if (r.win) return true;
    SND.S.bump(); S.shake = 0.35; fs.bonk = 1; for (let k = 0; k < 6; k++) S.parts.add(fs.x + Math.cos(fs.yaw) * 0.9 + J() * 0.4, 0.9, fs.z - Math.sin(fs.yaw) * 0.9 + J() * 0.4, { vx: J(), vy: 0.5, size: 0.12, color: 0xffffff, life: 0.8, g: -3 }); snore(); yield* S.wait(0.12); return false;
  }
  function* play(k, n) {
    load(k, n); phase = "show"; drawBar(); S.hud({ hudOn: true }); S.title(L.def.name, L.def.sub); yield* S.wait(2); fs.show = 0;
    if (k === 0 && o.first) S.cap("点它前后左右的冰面，放一盏灯", 4); else if (k === 2) S.cap("这回它趴过的地方都会鼓包，先想好再放", 3);
    for (;;) {
      phase = "turn"; drawBar(); wantDir = -1; let idle = 0; while (wantDir < 0) { idle += 1 / 120; if (S.auto) { const m = solve(L.g, L.x, L.y, L.bumps, L.def.bump); wantDir = m ? m[0] : 0; } if (Math.random() < 0.0028) snore(); if (idle > 24) { idle = 0; snore(); S.cap("不着急，慢慢想", 1.6); } yield; }
      if (yield* move(wantDir)) return true;
      if (o.first && k === 0 && L.hist.length === 1) S.cap("游起来就停不住，碰到东西才停", 2.6);
      if (L.lamps <= 0) { L.fails++; phase = "show"; drawBar(); S.assist = Math.min(4, S.assist + 1); o.onTry && o.onTry(); S.cap("灯用完了。它打了个哈欠，又游回去睡了", 2.6); yield* S.wait(1.2); S.flash(0.6, "#eaf6ff"); reset(); fs.x = X(L.x); fs.z = Zc(L.y); yield* S.wait(0.6); }
      else if (!solve(L.g, L.x, L.y, L.bumps, L.def.bump)) { S.cap("好像走进死胡同了，可以退一步", 2.2); bar.querySelector(".u").classList.add("blink"); } else bar.querySelector(".u").classList.remove("blink");
    }
  }
  function* arrive(k) { // 到洞口了
    phase = "win"; drawBar(); S.hud({ pips: k + 1 }); SND.S.brush(k); S.buzz([12, 30, 18]); S.slow(0.45, 0.5); S.splash(hole.position.x, 0.1, hole.position.z, 22, 0.8); S.sparks(hole.position.x, 0.5, hole.position.z, 20); S.cap(["它闻到热可可了", "又近了一点", "就是这个洞！"][k], 1.8, "good"); yield* S.over01(0.9, (u) => { fs.y = -0.55 + Math.sin(u * 3.14) * 0.34; }); S.puff(pick(["好香……", "嗯……再往前一点？", "有光……"]), V(fs.x, 1.1, fs.z), 1.6); yield* S.wait(1.1);
  }
  function* main() {
    const seed = Math.floor(Math.random() * 3); load(0, seed); camTo = { p: 0.16, k: 0.42, x: fs.x, z: fs.z }; camNow = { ...camTo }; fs.yaw = -0.5; yield* S.wait(0.5); snore(); yield* S.wait(1); snore(); yield* S.wait(0.8); yield* S.talk(o.meet && o.meet.slice(0, 1)); snore(); camTo = { p: 1, k: 1, x: 0, z: 0 }; yield* S.wait(1); yield* S.talk(o.meet && o.meet.slice(1));
    for (let k = o.round || 0; k < 3; k++) { if (k) { S.flash(0.9, "#eef8ff"); SND.S.page(); ice.material.uniforms.au.value.set(...[[-0.5, 0.25, -0.1], [-0.35, 0.05, 0.3], [0.1, -0.1, 0.4]][k]); } yield* play(k, seed + k + (S.tries || 0)); yield* arrive(k); }
    /* 结尾：从洞口探出头来 */
    phase = "end"; drawBar(); S.hud({ hudOn: false }); S.capOff(); const hp = hole.position; camTo = { p: 0.25, k: 0.5, x: hp.x, z: hp.z - 0.3 }; yield* turnTo(-Math.PI / 2, 0.5); S.splash(hp.x, 0.1, hp.z, 26, 1); SND.S.splash(); for (const l of lids) l.visible = false;
    fs.end = true; yield* S.over01(1.1, (u) => { const q = ss(0, 1, u); fs.pitch = q * 1.05; fs.y = lerp(-0.55, -0.35, q); fs.x = lerp(fs.x, hp.x, 0.06); fs.z = lerp(fs.z, hp.z - 0.42, 0.06); hole.scale.setScalar(1 + q * 0.75); });
    yield* S.wait(0.4); yield* S.talk(o.winTalk && o.winTalk.slice(0, 1)); S.sparks(hp.x, 1, hp.z, 14, 0xffe0b0, 0.6); SND.playTune(0, 4); yield* S.talk(o.winTalk && o.winTalk.slice(1));
    if (o.winTalk && o.winTalk.length > 1) { F.f.body.updateWorldMatrix(true, false); const a = mit.getWorldPosition(V()), g = mitten(S); g.scale.setScalar(2.6); scene.add(g); mit.visible = false; SND.S.brush(1); const b = V(hp.x, 1.5, hp.z + 0.9); yield* S.over01(1.3, (u) => { g.position.lerpVectors(a, b, ss(0, 1, u)); g.position.y += Math.sin(u * 3.14) * 0.6; g.rotation.set(-0.4, u * 6.28, 0); if (Math.random() < 0.2) S.sparks(g.position.x, g.position.y, g.position.z, 1, 0xffffff, 0.4); }); yield* S.wait(0.6); yield* S.over01(0.4, (u) => g.scale.setScalar(2.6 * (1 - u) + 0.01)); g.visible = false; }
    yield* S.giveLetter(V(fs.x, 0.7, fs.z + 0.4)); S.finish({ win: true });
  }
  let camTo = { p: 1, k: 1, x: 0, z: 0 }, camNow = { ...camTo };
  S.camAt = (dt) => { for (const k in camTo) camNow[k] = damp(camNow[k], camTo[k], 2.2, dt); const c = camNow, el = lerp(0.72, 1.18, c.p), d = dist * c.k, oz = -0.42 * ss(0.5, 1, c.k); cam.position.set(c.x, Math.sin(el) * d, c.z + oz + Math.cos(el) * d); cam.lookAt(c.x, 0, c.z + oz); };
  function step() {}
  function view(g, dt) {
    const t = S.T; for (const a of pool.arrow) if (a.visible) { const d = D4[a.userData.d], k = ((t * 0.5) % 1) * 0.24 - 0.12; a.position.x = a.userData.c[0] + d[0] * k; a.position.z = a.userData.c[1] + d[1] * k; a.material.opacity = 0.62 + 0.3 * Math.sin(t * 4); }
    for (const b of pool.bump) if (b.visible) { b.userData.k = damp(b.userData.k || 0, 1, 7, dt); const k = b.userData.k; b.scale.set(k, k * (1 + 0.04 * Math.sin(t * 2.4 + b.position.x)), k); }
    if (lamp.visible) { lamp.userData.k = damp(lamp.userData.k || 0, 1, 12, dt); lamp.scale.setScalar(lamp.userData.k); lg.material.opacity = 0.62 + 0.12 * Math.sin(t * 9); }
    hg.material.opacity = 0.42 + 0.12 * Math.sin(t * 2.6); fire.material.opacity = 0.7 + 0.15 * Math.sin(t * 13) * Math.sin(t * 7); if (Math.random() < g * 3) S.parts.add(hole.position.x + J() * 0.3, 0.25, hole.position.z + J() * 0.2, { vy: 0.5, vx: J() * 0.2, size: 0.26, color: 0xffffff, life: 1.4, a: 0.35, drag: 0.4 }); if (Math.random() < g * 3) S.parts.add(pot.position.x + J() * 0.2, 0.9, pot.position.z, { vy: 0.6, vx: J() * 0.2, size: 0.3, color: 0xffffff, life: 1.2, a: 0.4, drag: 0.4 });
    // 放在这边会游到哪
    const show = phase === "turn", all = show && (S.E || L.k === 0), press = show && S.ptr.down ? S.onPlane(S.ptr.x, S.ptr.y, V(0, 1, 0), 0) : null; let pd = -1; if (press) { const dx = press.x - X(L.x), dz = press.z - Zc(L.y); if (Math.hypot(dx, dz) > 0.45) pd = Math.abs(dx) > Math.abs(dz) ? (dx > 0 ? 0 : 1) : dz > 0 ? 2 : 3; } let di = 0;
    for (let d = 0; d < 4; d++) { const m = ends[d], on = show && (all || pd === d || hintD === d), r = on ? slide(L.g, L.bumps, L.x, L.y, d) : null, ok = r && r.p.length > 1; m.material.opacity = damp(m.material.opacity, ok ? (pd === d || hintD === d ? 0.95 : 0.55) : 0, 14, dt); if (ok) { m.position.x = X(r.x); m.position.z = Zc(r.y); m.scale.setScalar(1 + 0.06 * Math.sin(t * 5)); m.material.color.set(hintD === d ? 0xffb03a : 0xfff3c0); if (pd === d || hintD === d) for (let i = 1; i < r.p.length && di < 12; i++) { const s = pool.dot[di++]; s.visible = true; s.position.set(X(r.p[i][0]), 0.06, Zc(r.p[i][1])); s.material.opacity = 0.5 + 0.4 * Math.sin(t * 8 - i); } } }
    for (; di < pool.dot.length; di++) pool.dot[di].visible = false;
    fs.bonk = (fs.bonk || 0) * Math.exp(-dt * 6); const bk = fs.end ? 0 : 0.5 + fs.bonk * 0.12; F.g.position.set(fs.x - Math.cos(fs.yaw) * bk, fs.y + Math.sin(t * 1.3) * 0.03, fs.z + Math.sin(fs.yaw) * bk); F.g.rotation.set(0, fs.yaw, fs.pitch + Math.sin(t * 1.3) * 0.02); F.swim(0.35 + fs.v * 0.3); F.f.vigor = 0.5 + Math.min(1, fs.v * 0.25); { const k = 1 + 0.015 * Math.sin(t * 1.3); F.g.scale.set(k, k, k * 1.2); } F.g.renderOrder = fs.end ? 9 : 0;
    for (const z of zs) { const u = z.userData; if (u.t < 0) { z.material.opacity = 0; continue; } u.t += g; if (u.t > 2.4) { u.t = -1; continue; } const k = u.t / 2.4; z.position.set(u.p[0] + Math.sin(u.t * 3) * 0.1 + k * 0.3, u.p[1] + k * 1.3, u.p[2] - k * 0.5); z.scale.setScalar(0.22 + k * 0.42); z.material.opacity = Math.min(1, (1 - k) * 3) * 0.95; }
    hero.pose(dt, 0); hero.g.rotation.y = Math.atan2(fs.x - hero.g.position.x, fs.z - hero.g.position.z) * 0.6; snow.forEach((p, i) => { p.y -= g * 0.55 * p.s; p.x += Math.sin(t * 0.6 + i) * g * 0.16; if (p.y < 0) { p.y = 5; p.x = J() * 12; p.z = J() * 13; } q0.position.set(p.x, p.y, p.z); q0.scale.setScalar(p.s); q0.updateMatrix(); snowG.setMatrixAt(i, q0.matrix); }); snowG.instanceMatrix.needsUpdate = true;
  }
  S.ready(); S.run(main()); S.expose({ get L() { return L; }, get phase() { return phase; }, fs, choose: (d) => { wantDir = d; } }); return S.api;
}
