// 鱼王第三章「老归：听漂」（v92）。月圆的水潭，界面几乎都收起来：虫子还在叫、水纹往外散是假的；虫声停了、水纹往里收才是它。
// 提对了两次，再提着灯笼沿着水潭陪它走两圈：它走你走，它停你停。
import * as THREE from "three";
import { LOOKS } from "./fishlooks.js?v=94";
import { V, clamp, lerp, ss, pick, fin, rnd, rockGeo, ribbon, createStage, ICON, J, damp, angTo, NOISE, FIX } from "./kingstage.js?v=94";
import * as SND from "./kingsound.js?v=94";

export const LAOGUI = { ...LOOKS.moonfish,
  body: { H: 0.125, D: 0.1, W: 0.125, head: 0.85, tp: 0.34, ped: 0.2, nose: 0.12 },
  col: { side: 0x9db3d0, back: 0x6a84aa, belly: 0xf6f3ea, at: 0.0, pat: [["spots", 0xdfe9f6, { f: 26, r: 0.1, p: 0.35, sy: [-0.1, 0.9] }]] },
  fin: fin(0x88a0c2, 0xc9d9ec, 0x6a82a4, 8), dorsal: [{ t: [0.76, 0.88], shape: "tri", h: 0.1 }], anal: [{ t: [0.78, 0.89], shape: "tri", h: 0.07 }], pelvic: { t: 0.64, h: 0.07 },
  pec: { wing: true, t: 0.25, sy: -0.6, s: 0.15 }, tail: { shape: "hetero", s: 0.34 }, eye: { r: 0.035, t: 0.16, sy: 0.35, ring: 0xcfdcec },
  extras: [["scutes", { n: 13, col: 0xf6eed8 }], ["barbels", { list: [[0.06, -0.8, 0.07, 1.2], [0.085, -0.85, 0.06, 1.35]], col: 0xe8dfcb, r: 0.006 }]] };

const RP = 2.25; // 水潭半径
const POOLF = `varying vec2 vUv; uniform float t,moon,hush; uniform vec2 mp; uniform vec4 rg[6]; ${NOISE}
void main(){ vec2 p=(vUv-.5)*2.*${(RP + 0.15).toFixed(2)}; float r=length(p); float h=0.; for(int i=0;i<6;i++){ if(rg[i].w==0.) continue; float a=rg[i].z, d=distance(p,rg[i].xy); float R=rg[i].w>0.? a*1.1 : max(0.,1.5-a*.8); float e=exp(-pow((d-R)*6.5,2.))+.55*exp(-pow((d-R+.26)*7.,2.))+.3*exp(-pow((d-R+.5)*8.,2.)); h+=e*(rg[i].w>0.? max(0.,1.-a*.55) : smoothstep(0.,.3,a)*smoothstep(1.9,1.3,a)); }
 float n=vn(p*2.4+vec2(t*.12,-t*.09))-.5; vec3 c=mix(vec3(.24,.44,.74),vec3(.1,.22,.5),smoothstep(0.,2.2,r)); c+=.1*caus(p*.8,t*.6)*vec3(.7,.9,1.);
 vec2 m=(p-mp)+vec2(n*.16+h*.1,n*.05+h*.12); m.y*=1.02; float d=length(m); c+=vec3(.66,.82,1.)*exp(-d*d*1.1)*.5*moon; float disc=smoothstep(.62,.585,d); vec3 mc=vec3(1.,.97,.84)-.1*smoothstep(.5,.7,vn(m*4.+7.))*vec3(1.,.9,.6); c=mix(c,mc,disc*moon); float gl=smoothstep(.5,.75,vn(vec2(p.x*5.,p.y*16.+t*.5)))*exp(-pow((p.x-mp.x)*1.5,2.)); c+=vec3(.9,.95,1.)*gl*.28*moon;
 c+=vec3(.72,.86,1.)*h*.62; float al=mix(.74,.9,disc*moon); al=max(al,h*.9); gl_FragColor=vec4(c,al*smoothstep(${(RP + 0.14).toFixed(2)},${(RP + 0.06).toFixed(2)},r)); }`;

export function createDuel(o) {
  let phase = "", lift = false; const rings = Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 0, 0));
  const S = createStage(o, { fov: 30, z: 12, unit: 1.6, icons: [ICON.moon, ICON.lamp], of: 3, hud: "k3", sealColor: "#7fa4e0", amb: { level: 0.025, cut: 260, soft: 0, gap: 900 },
    frag: "vec3 col(vec2 uv, vec2 p){ return mix(vec3(.2,.34,.5),vec3(.28,.42,.66),uv.y); }",
    light: { sky: 0xc4d8ff, ground: 0x54709e, amb: 1.5, key: 0xf0f5ff, ki: 2.1, kp: [1.5, 6, -2], rim: 0x9ac4ff, ri: 1.1, rp: [-4, 3, 4] },
    fit: (s) => { const f = 2 * Math.tan(s.cam.fov * Math.PI / 360); dist = Math.max(6.15 / (f * Math.min(1.1, s.cam.aspect)), 8.4 / f); }, step, view, start: () => { cr = SND.crickets(); }, stop: () => { cr && cr.stop(); } });
  const { scene, cam, toon } = S, R = rnd(23); let dist = 12, cr = null, hush = 0, hushTo = 0;
  /* 草地、石头圈、小花 */
  const grass = S.mesh(new THREE.RingGeometry(RP - 0.1, 26, 90, 14).rotateX(-Math.PI / 2), toon(0xffffff, { vertexColors: true })); { const p = grass.geometry.attributes.position, c = new Float32Array(p.count * 3), a = new THREE.Color(0x6fae94), b = new THREE.Color(0x4a8a8c), k = new THREE.Color(0x8cc49a), q = new THREE.Color(); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); p.setY(i, r < RP + 0.05 ? -0.35 : 0.06 + 0.05 * Math.sin(x * 1.3) * Math.cos(z * 1.1)); q.copy(r < 5 ? k : a).lerp(r < 5 ? a : b, r < 5 ? (r - RP) / 2.8 : Math.min(1, (r - 5) / 9)); q.multiplyScalar(0.99 + R() * 0.02); c.set([q.r, q.g, q.b], i * 3); } grass.geometry.setAttribute("color", new THREE.BufferAttribute(c, 3)); grass.geometry.computeVertexNormals(); }
  const bed = S.mesh(new THREE.CircleGeometry(RP + 0.1, 50).rotateX(-Math.PI / 2), S.keep(new THREE.MeshBasicMaterial({ color: 0x1c3f78, toneMapped: false }))); bed.position.y = -1;
  const geos = [3, 14, 25].map((s) => S.keep(rockGeo(s, 0.62))), q0 = new THREE.Object3D(), C = new THREE.Color(), inst = (g, m, list) => { const I = new THREE.InstancedMesh(g, m, list.length); list.forEach(([x, y, z, sx, sy, a, c], i) => { q0.position.set(x, y, z); q0.rotation.set(0, a || 0, 0); q0.scale.set(sx, sy || sx, sx); q0.updateMatrix(); I.setMatrixAt(i, q0.matrix); if (c != null) I.setColorAt(i, C.set(c)); }); I.frustumCulled = false; scene.add(I); return I; };
  { const L = Array.from({ length: 33 }, (_, i) => { const a = i / 33 * 6.283 + J() * 0.05, r = RP + 0.1 + R() * 0.07; return [Math.cos(a) * r, 0.02, Math.sin(a) * r, 0.19 + R() * 0.1, 0, R() * 6, [0xa9bcd6, 0x8fa5c4, 0xbccbe0, 0x9db2cc][i % 4]]; }); geos.forEach((g, k) => inst(g, toon(0xffffff), L.filter((_, i) => i % 3 === k)));
    const moss = S.keep(new THREE.SphereGeometry(1, 12, 8)); inst(moss, toon(0xffffff), L.filter((_, i) => i % 2).map(([x, , z, s], i) => [x, 0.12, z, s * 0.62, s * 0.24, 0, [0x7cc08c, 0x93d09a][i % 2]]));
    const bush = []; for (let i = 0; i < 90; i++) { const a = R() * 6.283, r = 4.6 + R() * 9; if (Math.sin(a) * r > 2 && Math.abs(Math.cos(a) * r) < 2.2 && r < 6) continue; bush.push([Math.cos(a) * r, 0.1, Math.sin(a) * r, 0.3 + R() * 0.5, 0.25 + R() * 0.35, 0, [0x5a9f8a, 0x6cb094, 0x4c9086][i % 3]]); } inst(moss, toon(0xffffff), bush);
    const cone = S.keep(new THREE.ConeGeometry(1, 2, 12).translate(0, 1, 0)), tr = []; for (let i = 0; i < 26; i++) { const a = Math.PI + (i / 25) * Math.PI + J() * 0.12, r = 7.5 + R() * 5; tr.push([Math.cos(a) * r, 0.2, Math.sin(a) * r, 0.8 + R() * 0.6, 1 + R() * 0.7, 0, [0x3f7f84, 0x4a8d8c, 0x387278][i % 3]]); } inst(cone, toon(0xffffff), tr); }
  const N = 36, fl = []; { const pg = S.keep(new THREE.SphereGeometry(0.05, 10, 8)), L = []; for (let i = 0; i < N; i++) { const a = i / N * 6.283, r = RP + 0.98 + (i % 3) * 0.13; fl.push({ a, r, k: 0 }); for (let j = 0; j < 5; j++) L.push([Math.cos(a) * r + Math.cos(j * 1.257) * 0.055, 0.2, Math.sin(a) * r + Math.sin(j * 1.257) * 0.055, 1, 0.5, 0, 0x9fb4d8]); } fl.I = inst(pg, toon(0xffffff, { emissive: 0x556688, emissiveIntensity: 0.25 }), L); inst(pg, toon(0xffe07a, { emissive: 0xffc040, emissiveIntensity: 0.5 }), fl.map((f) => [Math.cos(f.a) * f.r, 0.22, Math.sin(f.a) * f.r, 0.7])); }
  const lotus = []; for (const [a, r, s] of [[2.5, 1.55, 0.42], [2.9, 1.8, 0.28], [0.35, 1.78, 0.34], [-0.5, 1.9, 0.26], [-2.5, 1.75, 0.36]]) { const m = S.mesh(new THREE.CircleGeometry(s, 30, 0.25, 5.85).rotateX(-Math.PI / 2), toon(0x6fbf9a, { side: THREE.DoubleSide })); m.position.set(Math.cos(a) * r, 0.02, Math.sin(a) * r); m.rotation.y = a * 3; m.renderOrder = 4; m.userData.b = [m.position.x, m.position.z]; lotus.push(m); }
  { const g = new THREE.Group(); for (let i = 0; i < 6; i++) { const p = S.mesh(new THREE.SphereGeometry(0.1, 12, 8), toon(0xffd3e4, { emissive: 0xff9ac0, emissiveIntensity: 0.25 }), g); p.scale.set(0.55, 1, 0.3); p.position.set(Math.cos(i * 1.047) * 0.07, 0.1, Math.sin(i * 1.047) * 0.07); p.rotation.set(Math.sin(i * 1.047) * 0.6, -i * 1.047, -Math.cos(i * 1.047) * 0.6); } g.position.y = 0.03; lotus[0].add(g); }
  const reeds = new THREE.Group(); for (const [a, n] of [[-2.1, 5], [-1.1, 4], [3.1, 4]]) for (let i = 0; i < n; i++) { const r = RP + 0.35 + R() * 0.25, b = a + J() * 0.24, h = 0.8 + R() * 0.5, s = S.mesh(new THREE.CylinderGeometry(0.014, 0.022, h, 6), 0x7fbf8a, reeds); s.position.set(Math.cos(b) * r, h / 2, Math.sin(b) * r); const c = S.mesh(new THREE.CapsuleGeometry(0.045, 0.14, 6, 10), 0xb98a66, reeds); c.position.set(Math.cos(b) * r, h, Math.sin(b) * r); } scene.add(reeds);
  /* 水面 */
  const PU = { t: S.U.t, moon: { value: 1 }, hush: { value: 0 }, mp: { value: new THREE.Vector2(0.15, 0.72) }, rg: { value: rings } };
  const pool = S.mesh(new THREE.CircleGeometry(RP + 0.15, 70).rotateX(-Math.PI / 2), S.keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: PU, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: POOLF }))); pool.renderOrder = 3; let rk = 0;
  const ring = (x, z, out = true) => { rings[rk].set(x, -z, 0.001, out ? 1 : -1); rk = (rk + 1) % 6; };
  const aura = S.glow(0xbfd8ff, 3.2, { order: 5 }); aura.position.set(0.15, 0.1, -0.72);
  // 浮漂、鱼线、老归、自己
  const bob = new THREE.Group(); { const a = S.mesh(new THREE.SphereGeometry(0.11, 26, 18, 0, 7, 0, 1.57), toon(0xff5a4a, { emissive: 0xff4030, emissiveIntensity: 0.3 }), bob), b = S.mesh(new THREE.SphereGeometry(0.11, 26, 18, 0, 7, 1.57, 1.57), 0xffffff, bob), c = S.mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 8), 0xffd060, bob); c.position.y = 0.2; void a; void b; bob.scale.setScalar(1.45); scene.add(bob); } const B = { x: 0, z: 0.42, y: 0, v: 0, tx: 0, tilt: 0, sink: 0, on: true };
  const lineM = S.basic(0xffffff, { opacity: 0.75, side: THREE.DoubleSide }), line = ribbon(18, 0.016, lineM); line.renderOrder = 7; S.keep(line.geometry); scene.add(line);
  const F = S.fish(LAOGUI, 2.5), fs = { a: 2, r: 1.1, y: -0.75, sp: 0, dir: 1, yaw: 0, pitch: 0, show: 0, free: null };
  { const gr = [0x7cc08a, 0x9ad296, 0x5fa884], sg = S.keep(new THREE.SphereGeometry(1, 8, 6)), b = F.f.body; for (let i = 0; i < 46; i++) { const t = 0.3 + R() * 0.38, e = Math.sin((t - 0.3) / 0.38 * 3.14), a = (R() - 0.5) * 1.5 * e, m = new THREE.Mesh(sg, toon(gr[i % 3])), s = 0.014 + R() * 0.014; m.scale.set(s, s * 0.6, s); m.position.set(0.5 - t, 0.112 * Math.cos(a) * (0.9 + 0.1 * e), 0.1 * Math.sin(a)); b.add(m); } for (let i = 0; i < 9; i++) { const g = new THREE.Group(); for (let j = 0; j < 5; j++) { const p = new THREE.Mesh(sg, toon(0xffffff, { emissive: 0xbcd4ff, emissiveIntensity: 0.4 })); p.scale.set(0.012, 0.006, 0.009); p.position.set(Math.cos(j * 1.257) * 0.013, 0, Math.sin(j * 1.257) * 0.013); g.add(p); } const c = new THREE.Mesh(sg, toon(0xffe07a, { emissive: 0xffd050, emissiveIntensity: 0.6 })); c.scale.setScalar(0.007); c.position.y = 0.005; g.add(c); const t = 0.34 + R() * 0.3, a = (R() - 0.5) * 1.1; g.position.set(0.5 - t, 0.13 * Math.cos(a), 0.11 * Math.sin(a)); g.rotation.x = a; b.add(g); } }
  const hero = S.hero(1.0), H = { a: Math.PI / 2, r: RP + 0.62, sp: 0, still: 0 }; const lan = new THREE.Group(); { const b = S.mesh(new THREE.SphereGeometry(0.13, 20, 14), toon(0xffe3a0, { emissive: 0xffb848, emissiveIntensity: 0.9 }), lan); b.scale.y = 1.15; for (const e of [-1, 1]) { const c = S.mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.04, 14), 0xa9744a, lan); c.position.y = e * 0.15; } scene.add(lan); } const lg = S.glow(0xffc870, 2.2, { order: 6 }), beam = S.glow(0xffd890, 2.6, { order: 5, depth: false });
  const ff = Array.from({ length: 30 }, (_, i) => { const s = S.glow(0xf8f6a0, 0.16, { order: 9 }); s.userData = { a: R() * 6.283, r: RP * 0.3 + R() * 3.4, y: 0.35 + R() * 1.1, p: R() * 6.28, v: 0.4 + R() * 0.8, i }; return s; });

  /* 第一段：听漂 */
  const near = () => [B.x + J() * 0.2, B.z + J() * 0.1];
  function* peck() { const n = 2 + Math.floor(Math.random() * 2); for (let i = 0; i < n; i++) { B.v = -1.9; SND.S.nibble(); const [x, z] = near(); ring(x, z); yield* S.wait(0.3); } yield* S.wait(0.5); }
  function* drift() { const d = Math.random() < 0.5 ? -1 : 1; ring(B.x - d * 0.5, B.z); SND.S.bubble(); B.tx = d * 0.55; yield* S.wait(1.1); B.tx = 0; yield* S.wait(0.8); }
  function* duck() { B.v = -3.6; SND.S.nibble(); const [x, z] = near(); ring(x, z); yield* S.wait(0.2); ring(x, z); yield* S.wait(0.9); }
  function* quiet() { hushTo = 0.9; yield* S.wait(0.7); const [x, z] = near(); ring(x, z); B.v = -1.6; yield* S.wait(0.5); hushTo = 0; yield* S.wait(0.7); }
  const FAKE = { peck: [peck, "虫子还在叫，水纹往外散，是小鱼在闹"], drift: [drift, "只是风推了一下"], duck: [duck, "沉得太快，又弹起来了，不是它"], quiet: [quiet, "虫子歇了口气，可水纹还是往外散"] };
  // 返回 "ok" | "early" | "late"
  function* watch(g) { const it = g(); for (;;) { if (lift) return "early"; if (it.next().done) return "pass"; yield; } }
  function* real(teach) {
    hushTo = 1; yield* till2(0.75); if (lift) return "early"; if (teach) S.cap("虫声停了……", 3);
    const T1 = 2.3 + 0.7 * S.E + 0.15 * S.assist, n0 = S.ptr.taps; void n0; let r = 0; SND.S.deep(); for (let t = 0; t < T1; t += FIX) { if (t >= r) { ring(B.x, B.z, false); r += 0.55; } B.sink = ss(0, T1 * 0.85, t); if (teach && t > 0.5 && t < 0.52) { S.cap("水纹往里收，就是现在，点一下提竿！", 4, "hot"); S.slow(0.35, 3); } if (S.auto && t > 0.8) lift = true; if (lift) return "ok"; yield; }
    return "late";
  }
  function* till2(s) { for (let t = 0; t < s && !lift; t += FIX) yield; }
  let tt = 0;
  function* listen(k) {
    phase = "listen"; S.hud({ hudOn: true, hearts: 3 }); B.on = true; B.sink = 0; PU.moon.to = k ? 0.35 : 1; S.title(k ? "第二次　云来了" : "第一次　听漂", k ? "月亮躲起来了，只能靠听" : "看见浮漂动，先别急"); yield* S.wait(2.2);
    let fails = 0; const kinds = k ? ["quiet", "duck", "drift", "quiet", "peck", "duck"] : ["peck", "drift", "peck", "duck"]; let i = Math.floor(Math.random() * 2);
    for (;;) {
      const nf = o.first && !k && !fails ? 2 : 1 + Math.floor(Math.random() * (k ? 3 : 2)); lift = false; let res = "pass";
      for (let n = 0; n < nf && res === "pass"; n++) { hushTo = 0; yield* till2(1 + Math.random() * 1.4); if (lift) { res = "early"; break; } const f = FAKE[kinds[i++ % kinds.length]]; res = yield* watch(f[0]); if (res === "pass" && ((o.first && !k) || S.E)) S.cap(f[1], 2); }
      if (res === "pass") { yield* till2(1 + Math.random() * 1.3); res = lift ? "early" : yield* real(o.first && !k && !taught); }
      B.sink = res === "ok" ? 1 : 0; lift = false;
      if (res === "ok") { taught = true; phase = "hooked"; S.slow(0.3, 0.5); S.buzz([20, 40, 60]); SND.S.brush(k); S.splash(B.x, 0.1, B.z, 24, 0.9); S.sparks(B.x, 0.3, B.z, 16, 0xdfeaff); ring(B.x, B.z); ring(B.x, B.z + 0.1); S.cap("是它！", 1.6, "good"); S.hud({ pips: k + 1 }); hushTo = 0; fs.show = 1; yield* S.wait(1.6); return true; }
      if (res === "late") { S.cap("它轻轻松开，又走远了", 2); hushTo = 0; SND.S.bubble(); } else { fails++; S.hud({ hearts: S.hearts - 1 }); hushTo = 0; B.v = -2.4; SND.S.splash(); S.splash(B.x, 0.1, B.z, 12, 0.6); ring(B.x, B.z); ring(B.x + 0.1, B.z); S.cap(pick(["太早了，惊动了水面", "不是它，是小鱼", "再等等，听虫子"]), 2); }
      yield* S.wait(1.4); if (S.hearts <= 0) return false;
    }
  }
  let taught = !o.first;
  /* 第二段：陪它走 */
  function* walk() {
    phase = "walk"; S.hud({ hudOn: true, hearts: 3 }); PU.moon.to = 1; B.on = false; S.title("第三次　陪它走", "它走你走，它停你停"); fs.show = 1; fs.a = H.a + 0.35; fs.r = 1.35; fs.free = null; fs.dir = 1; yield* S.wait(2); S.cap("手指沿着水潭边划，提着灯陪它走", 3.2); S.tip(null);
    for (const f of fl) f.k = 0; let done = 0, lost = 0, note = 0, warned = 0; const LAP = 6.283 * (S.E ? 1.5 : 1.85), TOL = 0.62 + 0.2 * S.E + 0.06 * S.assist; gauge.classList.add("on"); let next = 4.2, mode = "go", mt = 0, V0 = 0.62;
    while (done < LAP) {
      mt += FIX; if (mode === "go") { fs.want = fs.dir * (V0 + 0.22 * Math.sin(mt * 0.8) + 0.16 * done / LAP); if (mt > next) { mt = 0; mode = "slow"; SND.S.deep(); hushTo = 1; S.cap("它停下来听了，别动", 2, ""); } }
      else if (mode === "slow") { fs.want *= 0.985; if (mt > 0.75) { mode = "stop"; mt = 0; H.moved = 0; H.warn = false; ring(Math.cos(fs.a) * fs.r, Math.sin(fs.a) * fs.r, false); } }
      else { fs.want = 0; const lim = 0.34 + 0.16 * S.E; if (H.moved > lim && !H.warn) { H.warn = true; S.hud({ hearts: S.hearts - 1 }); SND.S.splash(); S.buzz(30); ring(Math.cos(fs.a) * fs.r, Math.sin(fs.a) * fs.r); ring(Math.cos(fs.a) * fs.r, Math.sin(fs.a) * fs.r); S.cap("沙沙的脚步声，它吓了一跳", 1.8); if (S.hearts <= 0) break; } if (mt > 1.5) { mode = "go"; mt = 0; hushTo = 0; next = 3.4 + Math.random() * 2.6; if (done > LAP * 0.3 && Math.random() < 0.6) { fs.dir *= -1; S.cap("它掉头了", 1.4); } } }
      const off = angTo(fs.a, H.a), ok = Math.abs(off) < TOL; H.ok = ok; if (S.auto) S.target = mode === "stop" ? H.a : fs.a;
      if (ok) { lost = 0; if (mode === "go") { done += Math.abs(fs.sp) * FIX; const i = ((Math.round(fs.a / 6.283 * N) % N) + N) % N; for (const d of [0, 1, N - 1]) fl[(i + d) % N].on = true; if (done / LAP * 24 > note) { SND.pluck(SND.TUNE[12 + (note % 12)], { v: 0.17, long: 2.2 }); if (note % 4 === 0) SND.pluck([43, 48, 45, 50][(note / 4) % 4], { v: 0.13, long: 3 }); note++; } } } else { lost += FIX; fs.want *= 0.4; if (lost > 1.1 && warned <= 0) { warned = 3; S.cap("离得太远，它听不见你了", 1.6); } if (lost > 3.4 + S.E) { lost = 0; S.hud({ hearts: S.hearts - 1 }); SND.S.bubble(); if (S.hearts <= 0) break; } } warned -= FIX;
      gauge.style.setProperty("--k", clamp(done / LAP, 0, 1)); yield;
    }
    gauge.classList.remove("on"); hushTo = 0; fs.want = 0; if (S.hearts <= 0) return false; S.hud({ pips: 3 }); SND.S.win(); S.cap("它认得你的脚步声了", 2.2, "good"); return true;
  }
  const gauge = S.el("k3-g", "<i></i>");
  function* main() {
    PU.moon.value = PU.moon.to = 1; fs.show = 0; camTo = { p: 0, k: 0.72, z: -0.4 }; camNow = { ...camTo }; yield* S.wait(1.4); yield* S.talk(o.meet); camTo = { p: 1, k: 1, z: 0 }; yield* S.wait(0.8);
    for (let k = o.round || 0; k < 3; k++) for (;;) { if (yield* (k < 2 ? listen(k) : walk())) { S.assist = Math.max(0, S.assist - 1); if (k === 0) { S.cap("线一松，它又沉下去了。它想再听听", 2.2); fs.show = 0; B.sink = 0; yield* S.wait(2.2); } break; } phase = "rest"; fs.show = 0; if (!(yield* S.lose())) return S.finish({ win: false }); lift = false; }
    /* 结尾：它靠到岸边，慢慢浮上来 */
    phase = "end"; S.capOff(); S.hud({ hudOn: false }); B.on = false; const a = H.a, px = Math.cos(a), pz = Math.sin(a); camTo = { p: 0.1, k: 0.66, z: 0.35, a }; fs.free = { x: px * 0.35 - pz * 0.5, z: pz * 0.35 + px * 0.5, yaw: -a + 0.55 }; fs.up = true; reeds.visible = false; for (let i = 0; i < 3; i++) { ring(px * 0.7, pz * 0.7); yield* S.wait(0.55); } SND.S.deep(); S.splash(px * 0.9, 0.1, pz * 0.9, 14, 0.5); for (const f of fl) f.on = true; yield* S.wait(1.4);
    yield* S.talk(o.winTalk && o.winTalk.slice(0, 2)); SND.playTune(12, 24, { beat: 0.34 }); yield* S.talk(o.winTalk && o.winTalk.slice(2)); yield* S.giveLetter(V(fs.free.x + px * 0.6, 0.5, fs.free.z + pz * 0.6)); S.finish({ win: true });
  }
  let camTo = { p: 1, k: 1, z: 0, a: Math.PI / 2 }, camNow = { ...camTo };
  S.camAt = (dt) => { for (const k of ["p", "k", "z"]) camNow[k] = damp(camNow[k], camTo[k], 1.6, dt); camNow.a = (camNow.a ?? Math.PI / 2) + angTo(camNow.a ?? Math.PI / 2, camTo.a ?? Math.PI / 2) * (1 - Math.exp(-1.6 * dt)); const c = camNow, e = lerp(0.62, 1.12, c.p), d = dist * c.k, y = 0.25; cam.position.set(Math.cos(c.a) * Math.cos(e) * d, y + Math.sin(e) * d, Math.sin(c.a) * Math.cos(e) * d + c.z); cam.lookAt(0, y, c.z); };
  let taps = 0;
  function step(dt) {
    if (S.ptr.taps !== taps) { taps = S.ptr.taps; if (phase === "listen") lift = true; }
    // 浮漂：弹簧
    B.v += ((-B.y) * 90 - B.v * 5) * dt; B.y += B.v * dt; B.x += (B.tx - B.x) * 1.6 * dt; for (const r of rings) if (r.w) { r.z += dt; if (r.z > 1.95) r.w = 0; } hush += (hushTo - hush) * 3.2 * dt;
    // 人：往手指的方位走
    if (phase === "walk") { let to = null; if (S.target != null) to = S.target; else if (S.ptr.down) { const h = S.onPlane(S.ptr.x, S.ptr.y, V(0, 1, 0), 0); if (h && Math.hypot(h.x, h.z) > 0.5) to = Math.atan2(h.z, h.x); } const kx = (S.keys.has("ArrowLeft") ? 1 : 0) - (S.keys.has("ArrowRight") ? 1 : 0); let v = 0; if (kx) v = kx * 1.3 * (Math.sin(H.a) > -0.2 ? 1 : 1); else if (to != null) { const d = angTo(H.a, to); v = Math.abs(d) < 0.03 ? 0 : clamp(d * 5, -1.35, 1.35); } H.sp += (v - H.sp) * 9 * dt; H.a += H.sp * dt; H.moved = (H.moved || 0) + Math.abs(H.sp) * dt; S.target = null; } else H.sp *= 0.95;
    fs.sp += ((phase === "walk" ? fs.want || 0 : 0.28) - fs.sp) * 2.2 * dt; if (!fs.free) fs.a += fs.sp * dt;
  }
  function view(g, dt) {
    const t = S.T; PU.moon.value = damp(PU.moon.value, PU.moon.to ?? 1, 1.3, dt); aura.material.opacity = 0.25 * PU.moon.value; if (cr) cr.level(1 - hush); for (const s of ff) { const u = s.userData; u.a += g * 0.06 * u.v; s.position.set(Math.cos(u.a) * u.r + Math.sin(t * u.v + u.p) * 0.3, u.y + Math.sin(t * 0.9 * u.v + u.p) * 0.2, Math.sin(u.a) * u.r); s.material.opacity = Math.max(0, 0.55 + 0.5 * Math.sin(t * 2.2 * u.v + u.p)) * (1 - 0.94 * hush); s.scale.setScalar(0.3); }
    for (const m of lotus) { m.position.x = m.userData.b[0] + Math.sin(t * 0.5 + m.userData.b[1]) * 0.03; m.position.y = 0.02 + Math.sin(t + m.userData.b[0]) * 0.008; }
    bob.visible = B.on; bob.position.set(B.x, 0.03 + B.y * 0.35 - B.sink * 0.3 + Math.sin(t * 1.7) * 0.012, B.z); bob.rotation.z = (B.tx - B.x) * 0.5 + B.y * 0.8 + Math.sin(t * 1.3) * 0.05; bob.children.forEach((m) => { m.material.transparent = true; m.material.opacity = 1 - B.sink * 0.55; });
    // 老归
    if (fs.free) { const k = 1 - Math.exp(-1.5 * dt); F.g.position.x += (fs.free.x - F.g.position.x) * k; F.g.position.z += (fs.free.z - F.g.position.z) * k; fs.y += ((fs.up ? 0.1 : -0.6) - fs.y) * (1 - Math.exp(-0.9 * dt)); fs.yaw += angTo(fs.yaw, fs.free.yaw) * k; fs.pitch = damp(fs.pitch, 0.1, 1.5, dt); } else { F.g.position.x = Math.cos(fs.a) * fs.r; F.g.position.z = Math.sin(fs.a) * fs.r; fs.y = damp(fs.y, fs.show ? -0.42 : -0.86, 1.4, dt); const s = Math.abs(fs.sp) > 0.03 ? Math.sign(fs.sp) : Math.sign(fs.dir), want = -fs.a - s * Math.PI / 2; fs.yaw += angTo(fs.yaw, want) * (1 - Math.exp(-3 * dt)); }
    F.g.position.y = fs.y + Math.sin(t * 0.9) * 0.025; F.g.rotation.set(0, fs.yaw, fs.pitch); F.swim(0.4 + Math.abs(fs.sp) * 0.9); F.f.vigor = 0.8; pool.renderOrder = 3;
    // 自己提着灯笼
    hero.g.position.set(Math.cos(H.a) * H.r, 0.08, Math.sin(H.a) * H.r); const mv = Math.abs(H.sp) > 0.12, face = mv ? Math.atan2(-Math.sin(H.a) * Math.sign(H.sp), Math.cos(H.a) * Math.sign(H.sp)) : Math.atan2(-Math.cos(H.a), -Math.sin(H.a)); hero.g.rotation.y += angTo(hero.g.rotation.y, face) * (1 - Math.exp(-9 * dt)); hero.pose(dt, Math.abs(H.sp) * H.r * 0.9);
    const lx = Math.cos(H.a + 0.16) * (H.r - 0.22), lz = Math.sin(H.a + 0.16) * (H.r - 0.22); lan.position.set(lx, 0.62 + Math.sin(t * 2.2) * 0.02, lz); lan.rotation.z = Math.sin(t * 2.2) * 0.1 + H.sp * 0.15; lg.position.copy(lan.position); lg.material.opacity = 0.62 + 0.06 * Math.sin(t * 8); beam.position.set(Math.cos(H.a) * 1.5, 0.05, Math.sin(H.a) * 1.5); beam.material.opacity = damp(beam.material.opacity, phase === "walk" ? (H.ok ? 0.5 : 0.18) : 0.12, 6, dt);
    { // 鱼线：灯笼杆 → 浮漂 / 老归嘴边
      const wx = B.on ? bob.position.x : F.g.position.x + Math.cos(fs.yaw) * 1.05, wz = B.on ? bob.position.z : F.g.position.z - Math.sin(fs.yaw) * 1.05, wy = B.on ? bob.position.y + 0.2 : 0.02, P = []; lineM.opacity = phase === "end" ? 0 : B.on || phase === "walk" ? 0.75 : 0; for (let i = 0; i < 18; i++) { const u = i / 17, sag = Math.sin(u * 3.14) * (B.on ? 0.16 : 0.08); P.push({ x: lerp(lx, wx, u), y: lerp(0.95, wy, u) - sag, z: lerp(lz, wz, u) }); } line.userData.set(P); lineM.color.set(phase === "walk" && !H.ok ? 0xffb0a0 : 0xffffff); }
    if (fl.I) { let ch = false; fl.forEach((f, i) => { const k = damp(f.k, f.on ? 1 : 0, 4, dt); if (Math.abs(k - f.k) > 0.001) { f.k = k; ch = true; C.set(0x9fb4d8).lerp(new THREE.Color(0xfffff4), k); for (let j = 0; j < 5; j++) fl.I.setColorAt(i * 5 + j, C); if (k > 0.1 && Math.random() < 0.08) S.parts.add(Math.cos(f.a) * f.r, 0.3, Math.sin(f.a) * f.r, { vy: 0.5, vx: J() * 0.2, size: 0.1, color: 0xfff4c0, life: 1.2, drag: 0.5 }); } }); if (ch) fl.I.instanceColor.needsUpdate = true; if (phase === "walk" && !fl.was) { fl.was = true; } }
  }
  S.ready(); S.run(main()); S.expose({ get phase() { return phase; }, H, fs, B }); return S.api;
}
