// 鱼王第一章「年年：你来当鱼」（v82）。玩家拖着搭档香鱼游，身后带着钩；年年冲过来的最后一刻闪开，钩子就擦到它。
// 借用小岛的 renderer（scene3d.js 的 takeover），不另开一个 WebGL；所有逻辑按 1/120 秒固定步长算，掉帧也一样公平。
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { LOOKS } from "./fishlooks.js?v=80";
import { buildFishV2 } from "./fishv2.js?v=80";
import { swim } from "./fish3d.js?v=80";
import * as SND from "./kingsound.js?v=80";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const rnd = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const pick = (a) => a[Math.floor(Math.random() * a.length)];

/* ---------------------------------------------------------------- 年年的样子：香鱼，西瓜纹、胸口一点金、花瓣色的鳍 */
const fin = (base, edge = base, ray = base, rays = 8) => ({ base, edge, ray, rays });
const hx = (h) => { const c = new THREE.Color(h); return { r: c.r, g: c.g, b: c.b, isColor: true }; };
const DK = hx(0x2f7a46), MID = hx(0x6cc07a);
export const NIANNIAN = { ...LOOKS.streamer,
  body: { H: 0.17, D: 0.14, W: 0.115, tp: 0.38, ped: 0.34, head: 0.5, nose: 0.13 },
  col: { side: 0xa9dc9c, back: 0x3f8f54, belly: 0xfffbf0, at: 0.25, pat: [
    ["fn", null, { fn: (c, I) => {
      const w = I.t * 13 + 0.13 * Math.sin(I.sy * 9 + I.t * 5) + 0.07 * Math.sin(I.sy * 21 + I.t * 11), f = Math.abs((w - Math.floor(w)) - 0.5) * 2;
      const on = ss(0.25, 0.31, I.t) * (1 - ss(0.93, 0.97, I.t)) * ss(-0.62, -0.2, I.sy);
      c.lerp(DK, (1 - ss(0.3, 0.44, f)) * on * 0.9); return c.lerp(MID, (1 - ss(0.5, 0.72, f)) * on * 0.2); } }],
    ["dots", 0xffc93a, { at: [[0.3, -0.12, 0.05]], asp: 2.2 }]] },
  fin: fin(0xffb7c8, 0xffe4ea, 0xf08aa4, 10), dorsal: [{ t: [0.34, 0.54], shape: "sail", h: 0.17 }, { t: [0.76, 0.81], shape: "adipose", h: 0.035, base: 0xffb7c8 }],
  tail: { shape: "fork", s: 0.36 }, pec: { s: 0.15, shape: "fan" }, eye: { style: "gold", ring: 0xf0d070 }, tailAmp: 0.3 };

/* ---------------------------------------------------------------- 背景：水下 + 水面 + 粉色天空，同一个着色器，用 surf 切开 */
const NOISE = `
float h2(vec2 p){ p=fract(p*vec2(.1031,.1137)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float caus(vec2 p,float t){ float m=0.; for(int i=0;i<2;i++){ vec2 q=p*(1.+float(i)*.45)+float(i)*3.1; q+=vec2(vn(q*1.3+t*.3),vn(q*1.3+9.-t*.24))*1.2; m+=pow(1.-abs(2.*vn(q*1.6)-1.),9.); } return m*.5; }`;
const BG = `precision highp float; varying vec2 vUv; uniform float asp,t,surf,flow,scroll,glow; uniform vec3 cTop,cMid,cBot;
${NOISE}
vec3 under(vec2 uv, vec2 p){
  vec3 c=mix(cBot,cMid,smoothstep(0.,.55,uv.y)); c=mix(c,cTop,smoothstep(.5,1.,uv.y));
  vec2 o=p-vec2(.05,.95); float a=atan(o.x,-o.y); float r=.5*vn(vec2(a*9.+t*.05,1.))+.5*vn(vec2(a*23.-t*.08,4.));
  r=smoothstep(.45,.95,r)*smoothstep(-.1,1.1,uv.y); c+=.16*r*vec3(1.,1.,.94);
  c+=smoothstep(.84,1.,uv.y)*.28*caus(vec2(p.x*5.,(1.2-uv.y)*26.),t);
  if(flow>.01){ float f=vn(vec2(p.x*26.+vn(vec2(p.x*5.,p.y*2.+scroll*.6))*2.,p.y*3.2+scroll*1.9)); float g=vn(vec2(p.x*60.,p.y*6.+scroll*3.1+7.)); c+=flow*(smoothstep(.55,.95,f)*.16+smoothstep(.7,1.,g)*.12); }
  return c; }
vec3 sky(vec2 p){
  float h=p.y-surf; vec3 c=mix(vec3(1.,.84,.8),vec3(.99,.68,.77),smoothstep(.0,.45,h)); c=mix(c,vec3(.72,.7,.93),smoothstep(.45,1.1,h));
  float d=length(p-vec2(.08,surf+.36)); c=mix(c,vec3(1.,.86,.68),exp(-d*d*16.)*.75); c=mix(c,vec3(1.,.98,.9),smoothstep(.066,.061,d));
  float n=.5*vn(vec2(p.x*2.6+t*.02,h*9.))+.3*vn(vec2(p.x*6.+t*.03,h*20.+3.))+.2*vn(vec2(p.x*15.,h*40.)); c=mix(c,vec3(1.,.97,.95),smoothstep(.5,.78,n)*smoothstep(.06,.3,h)*.75);
  float m=.13+.07*sin(p.x*5.+1.)+.03*sin(p.x*13.)+.018*vn(vec2(p.x*40.,2.)); c=mix(c,vec3(.95,.62,.72),smoothstep(.006,-.006,h-m)); 
  float m2=.07+.045*sin(p.x*7.+4.)+.022*vn(vec2(p.x*46.,5.)); c=mix(c,vec3(.98,.74,.81),smoothstep(.006,-.006,h-m2)); return c; }
void main(){ vec2 p=vec2((vUv.x-.5)*asp,vUv.y-.5); float w=.006*sin(p.x*22.+t*3.)+.004*sin(p.x*41.-t*4.);
  float e=p.y-(surf+w); vec3 c; if(e>.004) c=sky(p); else { float q=surf<.5?clamp((surf-p.y)*1.4,0.,1.):0.; c=under(vec2(vUv.x,surf<.5?1.-q:vUv.y),p); }
  c=mix(c,vec3(1.,.99,.97),smoothstep(.016,.002,abs(e))*.85); c=mix(c,vec3(1.,.97,.95),glow); gl_FragColor=vec4(c,1.); }`;
const MOODS = {
  calm: { top: 0xffdfe8, mid: 0x86dcd6, bot: 0x3fa3a8, fog: 0x62bcbb, flow: 0 },
  hot: { top: 0xfff0c2, mid: 0x8fd6a8, bot: 0x3c9c86, fog: 0x69b795, flow: 0 },
  fall: { top: 0xffdbe6, mid: 0x93d9e6, bot: 0x4d9ec6, fog: 0x7cc0d9, flow: 1 },
  end: { top: 0xffd3e0, mid: 0xbfe0e2, bot: 0x6fb6bd, fog: 0x93c8cc, flow: 0 },
};

/* ---------------------------------------------------------------- 贴图和几何 */
function tex(size, draw) { const c = document.createElement("canvas"); c.width = c.height = size; draw(c.getContext("2d"), size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const softTex = () => tex(128, (x, s) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 16; i++) { const q = i / 16; g.addColorStop(q, `rgba(255,255,255,${(Math.exp(-q * q * 7) * (1 - q)).toFixed(4)})`); } x.fillStyle = g; x.fillRect(0, 0, s, s); });
function petalPath(x, r) { x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(r * 0.62, -r * 0.3, r * 0.5, -r * 0.92, r * 0.14, -r); x.lineTo(0, -r * 0.86); x.lineTo(-r * 0.14, -r); x.bezierCurveTo(-r * 0.5, -r * 0.92, -r * 0.62, -r * 0.3, 0, 0); x.closePath(); }
const flowerTex = () => tex(256, (x) => { x.translate(128, 128); const g0 = x.createRadialGradient(0, 0, 20, 0, 0, 126); g0.addColorStop(0, "rgba(255,240,245,.95)"); g0.addColorStop(1, "rgba(255,225,235,0)"); x.fillStyle = g0; x.fillRect(-128, -128, 256, 256);
  for (let i = 0; i < 5; i++) { x.save(); x.rotate(i * Math.PI * 0.4); petalPath(x, 88); const g = x.createLinearGradient(0, 0, 0, -88); g.addColorStop(0, "#ff7fa6"); g.addColorStop(0.45, "#ffb3ca"); g.addColorStop(1, "#ffe3ec"); x.fillStyle = g; x.fill(); x.lineWidth = 3; x.strokeStyle = "rgba(255,255,255,.95)"; x.stroke(); x.restore(); }
  x.fillStyle = "#ffe07a"; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(Math.cos(i * 0.7) * (i ? 16 : 0), Math.sin(i * 0.7) * (i ? 16 : 0), 5, 0, 7); x.fill(); } });
function rockGeo(seed, flat = 0.66) {
  let g = new THREE.IcosahedronGeometry(1, 5); g.deleteAttribute("uv"); g.deleteAttribute("normal"); g = mergeVertices(g, 1e-4);
  const p = g.attributes.position, R = rnd(seed), a = [...Array(7)].map(() => [V(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), 0.72 + R() * 0.2]), v = V(), n = V();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); n.copy(v).normalize(); let k = 1; for (const [d, h] of a) { const q = n.dot(d); if (q > h) k = Math.min(k, 1 - (q - h) * 0.85); } p.setXYZ(i, n.x * k * 1.18, n.y * k * flat, n.z * k); }
  g.computeVertexNormals(); return g;
}
function petalGeo() { const sh = new THREE.Shape(); sh.moveTo(0, -0.5); sh.bezierCurveTo(0.55, -0.25, 0.5, 0.35, 0.16, 0.5); sh.lineTo(0, 0.36); sh.lineTo(-0.16, 0.5); sh.bezierCurveTo(-0.5, 0.35, -0.55, -0.25, 0, -0.5); const g = new THREE.ShapeGeometry(sh, 5), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.4 * p.getX(i) ** 2); g.computeVertexNormals(); return g; }
// 一条细带子（鱼线）：每帧按点重排
function ribbon(n, width, mat) {
  const g = new THREE.BufferGeometry(), P = new Float32Array(n * 6), ix = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  g.setAttribute("position", new THREE.BufferAttribute(P, 3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(ix); const m = new THREE.Mesh(g, mat); m.frustumCulled = false;
  m.userData.set = (pts) => { for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, w = width / 2, q = pts[i]; P.set([q.x - dy / l * w, q.y + dx / l * w, q.z || 0, q.x + dy / l * w, q.y - dx / l * w, q.z || 0], i * 6); } g.attributes.position.needsUpdate = true; };
  return m;
}
// 粒子：泡泡、光点、花瓣屑都走这一个
function particles(max) {
  const g = new THREE.BufferGeometry(), pos = new Float32Array(max * 3), col = new Float32Array(max * 4), inf = new Float32Array(max * 3);
  const dyn = (a, n) => new THREE.BufferAttribute(a, n).setUsage(THREE.DynamicDrawUsage);
  g.setAttribute("position", dyn(pos, 3)); g.setAttribute("col", dyn(col, 4)); g.setAttribute("inf", dyn(inf, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { px: { value: 400 } },
    vertexShader: "attribute vec4 col; attribute vec3 inf; varying vec4 vC; varying vec3 vI; uniform float px; void main(){ vC=col; vI=inf; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=max(1.,inf.x*px/-p.z); }",
    fragmentShader: "varying vec4 vC; varying vec3 vI; void main(){ vec2 q=gl_PointCoord*2.-1.; float d=length(q),a; vec3 c=vC.rgb; if(vI.y<.5){ a=exp(-d*d*4.)*(1.-smoothstep(.8,1.,d)); } else if(vI.y<1.5){ a=smoothstep(1.,.9,d)*(.12+.75*smoothstep(.66,.92,d)); a+=smoothstep(.26,.1,length(q-vec2(-.36,-.38)))*.9; } else { float s=sin(vI.z),k=cos(vI.z); q=mat2(k,-s,s,k)*q; q.y*=1.7; q.y+=q.x*q.x*.3; a=smoothstep(.9,.8,length(q)); c*=.94+.12*q.x; } gl_FragColor=vec4(c,min(1.,a)*vC.a); }" });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 20;
  const L = Array.from({ length: max }, () => ({ life: 0 })); let at = 0; const C = new THREE.Color();
  return { o, m,
    add(x, y, z, { vx = 0, vy = 0, size = 0.05, kind = 0, color = 0xffffff, life = 1, g = 0, drag = 1.5, a = 1 } = {}) { const p = L[at]; at = (at + 1) % max; C.set(color).convertLinearToSRGB(); Object.assign(p, { x, y, z, vx, vy, size, kind, r: C.r, gg: C.g, b: C.b, life, T: life, g, drag, a, ph: Math.random() * 6 }); },
    step(dt) { let i = 0; for (const p of L) { if (p.life > 0) { p.life -= dt; const k = Math.exp(-p.drag * dt); p.vx *= k; p.vy = p.vy * k + p.g * dt; p.x += (p.vx + (p.kind === 1 ? Math.sin(p.life * 7 + p.ph) * 0.05 : 0)) * dt; p.y += p.vy * dt; const q = clamp(p.life / p.T, 0, 1); pos.set([p.x, p.y, p.z], i * 3); col.set([p.r, p.gg, p.b, p.a * Math.min(1, q * 2.5)], i * 4); inf.set([p.size * (p.kind === 0 ? 0.5 + 0.5 * q : 1), p.kind, p.ph + p.life * 4], i * 3); i++; } } g.setDrawRange(0, i); for (const k of ["position", "col", "inf"]) g.attributes[k].needsUpdate = true; } };
}

/* ================================================================ 对决 */
const Z = 6.5, FOV = 28, HH = Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * Z, FIX = 1 / 120;
// o: { renderer, ui（盖在画面上的 DOM）, easy（小猫那边宽松一点）, name（搭档的名字）, tries, first（第一次玩，带教学）, say(lines) → Promise, meet, winTalk, onEnd(r) }
export function createDuel(o) {
  const R = o.renderer, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 0.5, 0.5, 30); cam.position.set(0, 0, Z);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const trash = []; const keep = (x) => (trash.push(x), x);
  const grad = keep(new THREE.DataTexture(Uint8Array.from({ length: 32 }, (_, i) => { const x = i / 31, k = x * x * (3 - 2 * x); return Math.round(88 + 167 * k); }), 32, 1, THREE.RedFormat)); grad.minFilter = grad.magFilter = THREE.LinearFilter; grad.needsUpdate = true;
  const toon = (color, extra = {}) => keep(new THREE.MeshToonMaterial({ color, gradientMap: grad, ...extra }));
  let W = 390, H = 844, hw = HH * W / H, X = 0.66, Y = HH * 0.64, FL = -HH * 0.83;

  // 背景先画在半分辨率的贴图上，再铺满：省手机的 GPU
  const U = { asp: { value: 0.5 }, t: { value: 0 }, surf: { value: 0.8 }, flow: { value: 0 }, scroll: { value: 0 }, glow: { value: 0 }, cTop: { value: V() }, cMid: { value: V() }, cBot: { value: V() } };
  const quad = keep(new THREE.PlaneGeometry(2, 2)), fsv = "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }";
  const bgScene = new THREE.Scene(), bgM = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: U, vertexShader: fsv, fragmentShader: BG }))); bgM.frustumCulled = false; bgScene.add(bgM);
  const rt = keep(new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }));
  const back = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { m: { value: rt.texture } }, vertexShader: fsv, fragmentShader: "varying vec2 vUv; uniform sampler2D m; void main(){ gl_FragColor=vec4(texture2D(m,vUv).rgb,1.); }" }))); back.frustumCulled = false; back.renderOrder = -100; scene.add(back);
  const fog = scene.fog = new THREE.Fog(0x62bcbb, 6.3, 11);
  scene.add(new THREE.HemisphereLight(0xfff0f4, 0x6ab0a0, 1.5)); { const k = new THREE.DirectionalLight(0xfff6e8, 2.3); k.position.set(1.5, 5, 4); scene.add(k); const r = new THREE.DirectionalLight(0xffc0d4, 1.6); r.position.set(-3, 2, -3); scene.add(r); }
  const srgb = (h) => { const c = new THREE.Color(h).convertLinearToSRGB(); return V(c.r, c.g, c.b); };
  let moodTo = null; const setMood = (k, now) => { const m = MOODS[k]; moodTo = { top: srgb(m.top), mid: srgb(m.mid), bot: srgb(m.bot), fog: new THREE.Color(m.fog), flow: m.flow }; if (now) stepMood(99); };
  function stepMood(dt) { const k = 1 - Math.exp(-dt * 1.6), m = moodTo; U.cTop.value.lerp(m.top, k); U.cMid.value.lerp(m.mid, k); U.cBot.value.lerp(m.bot, k); fog.color.lerp(m.fog, k); U.flow.value += (m.flow - U.flow.value) * k; }

  // 溪底：沙子 + 石头（实例化，一种形状画一次）；两侧岩壁给逆流那一轮用
  const floor = new THREE.Group(), walls = new THREE.Group(); scene.add(floor, walls); walls.visible = false;
  const geos = [3, 14, 25, 41].map((s) => keep(rockGeo(s))), stone = toon(0xffffff), dm = new THREE.Object3D(), C = new THREE.Color();
  const wallRocks = [];
  function buildRocks() {
    for (const g of [floor, walls]) { for (const m of [...g.children]) { g.remove(m); if (m.isInstancedMesh) m.dispose(); else m.geometry.dispose(); } } wallRocks.length = 0;
    const sand = new THREE.Mesh(new THREE.PlaneGeometry(16, 7, 60, 24).rotateX(-Math.PI / 2), sandMat), p = sand.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 0.05 * Math.sin(p.getX(i) * 3 + p.getZ(i) * 2)); sand.geometry.computeVertexNormals(); sand.position.set(0, FL - 0.03, -1); floor.add(sand);
    const q = rnd(5), L = []; for (let i = 0; i < 54; i++) { const z = -2.8 + q() * 3.6, r = 0.08 + q() * q() * 0.3; L.push([(q() - 0.5) * (hw * 2.5 - z * 0.8), FL + (q() - 0.5) * 0.08 - z * 0.05, z, r, q() * 6, [0x9db8a8, 0x7fa095, 0xc2cdb8, 0x6a8f88, 0xe6d6c4, 0xf0cfc4][i % 6]]); }
    for (const s of [-1, 1]) L.push([s * hw * 0.84, FL + 0.1, -0.45, 0.34, s, 0x7fa095], [s * hw * 0.5, FL + 0.02, -0.3, 0.24, s * 2, 0x9db8a8]); // 年年藏身的大石头
    geos.forEach((g, k) => { const A = L.filter((_, i) => i % 4 === k), m = new THREE.InstancedMesh(g, stone, A.length); A.forEach(([x, y, z, r, a, c], i) => { dm.position.set(x, y, z); dm.rotation.set(0, a, 0); dm.scale.setScalar(r); dm.updateMatrix(); m.setMatrixAt(i, dm.matrix); m.setColorAt(i, C.set(c)); }); m.frustumCulled = false; floor.add(m); });
    geos.forEach((g, k) => { const m = new THREE.InstancedMesh(g, stone, 9); m.frustumCulled = false; for (let i = 0; i < 9; i++) { const s = (i + k) % 2 ? 1 : -1; wallRocks.push({ m, i, x: s * (hw + 0.1 + q() * 0.2), y: ((i * 4 + k) / 36) * 9, z: -0.9 + q() * 0.8, r: 0.24 + q() * 0.22, a: q() * 6 }); m.setColorAt(i, C.set([0x8fb2bd, 0xa9c4c4, 0x7ea3b4, 0xc9d3cc][(i + k) % 4])); } walls.add(m); });
  }
  const sandMat = toon(0xd9d8ba);

  // 两条鱼
  const SOFT = keep(softTex()), FLOWER = keep(flowerTex());
  function makeFish(look, len) { const f = buildFishV2(look, { toon }), g = new THREE.Group(); f.root.scale.setScalar(len / 0.5); g.add(f.root); g.rotation.order = "YXZ"; scene.add(g); return { f, g, len, x: 0, y: 0, z: 0, vx: 0, vy: 0, psi: 0, th: 0, face: 1, roll: 0, vig: 1, scale: 1 }; }
  const P = makeFish(LOOKS.streamer, 0.5), N = makeFish(NIANNIAN, 0.92);
  const glowS = (color, s) => { const m = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: SOFT, color, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false }))); m.scale.setScalar(s); m.renderOrder = 4; scene.add(m); return m; };
  const tailGlow = glowS(0xff5f9a, 0.85), heart = glowS(0xfff4c4, 0.8);

  // 鱼线、钩子、冲刺的路线、收缩的圈
  const lineM = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, toneMapped: false, fog: false }));
  const tailLine = ribbon(21, 0.011, lineM), rodLine = ribbon(16, 0.007, keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, side: THREE.DoubleSide, toneMapped: false, fog: false }))); tailLine.renderOrder = rodLine.renderOrder = 6; keep(tailLine.geometry); keep(rodLine.geometry); scene.add(tailLine, rodLine);
  const hook = new THREE.Group(); { const g = keep(new THREE.TorusGeometry(0.036, 0.0085, 10, 28, Math.PI * 1.25)), m = new THREE.Mesh(g, toon(0xffcf52, { emissive: 0xb07a10, emissiveIntensity: 0.5 })); m.rotation.z = Math.PI * 0.9; m.position.y = -0.03; hook.add(m); hook.position.z = 0.02; scene.add(hook); }
  const hookGlow = glowS(0xfff0a8, 0.26);
  const chain = Array.from({ length: 6 }, () => ({ x: 0, y: 0, px: 0, py: 0 })), SEG = 0.066;
  const laneM = keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: 0 }, t: { value: 0 }, hot: { value: 0 } }, vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "varying vec2 vUv; uniform float a,t,hot; void main(){ float y=abs(vUv.y-.5)*2., e=smoothstep(.0,.06,vUv.x)*smoothstep(1.,.7,vUv.x); float d=smoothstep(.34,.3,abs(fract(vUv.x*11.-t*1.6)-.5))*smoothstep(.2,.14,y); float w=smoothstep(1.,.2,y)*.3; vec3 c=mix(vec3(1.),vec3(1.,.42,.62),hot); gl_FragColor=vec4(mix(vec3(1.,.93,.95),c,d),a*e*max(w*(.8+hot*.5),d)); }" }));
  const lane = new THREE.Mesh(keep(new THREE.PlaneGeometry(1, 1)), laneM); lane.renderOrder = 5; lane.frustumCulled = false; scene.add(lane);
  const ringM = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, toneMapped: false, fog: false })), ring = new THREE.Mesh(keep(new THREE.RingGeometry(0.93, 1, 64)), ringM); ring.renderOrder = 9; scene.add(ring);
  const ring2M = ringM.clone(); keep(ring2M); const ring2 = new THREE.Mesh(keep(new THREE.RingGeometry(0.965, 1, 64)), ring2M); ring2.renderOrder = 9; scene.add(ring2);

  const parts = particles(260); scene.add(parts.o); keep(parts.m); keep(parts.o.geometry);
  const drift = new THREE.InstancedMesh(keep(petalGeo()), toon(0xffffff, { side: THREE.DoubleSide, emissive: 0xff9ab8, emissiveIntensity: 0.25 }), 26); drift.frustumCulled = false; scene.add(drift);
  const dr = Array.from({ length: 26 }, (_, i) => { drift.setColorAt(i, C.set([0xffb7cb, 0xff9dbb, 0xffd0dc][i % 3])); return { x: (Math.random() - 0.5) * 2.4, y: (Math.random() - 0.5) * 3.6, z: -1.3 + Math.random() * 1.7, s: 0.035 + Math.random() * 0.045, a: Math.random() * 6, b: Math.random() * 6, v: 0.5 + Math.random() }; });
  const notes = Array.from({ length: 14 }, () => { const s = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: FLOWER, transparent: true, depthWrite: false, toneMapped: false, fog: false }))); s.visible = false; s.renderOrder = 7; scene.add(s); return s; });
  const bumps = Array.from({ length: 6 }, (_, i) => { const g = new THREE.Group(), m = new THREE.Mesh(geos[i % 4], toon([0x8c9aa8, 0xa08f86, 0x95a396][i % 3])); m.scale.setScalar(0.19); g.add(m); const moss = new THREE.Mesh(geos[(i + 1) % 4], toon(0x86bd76)); moss.scale.set(0.165, 0.085, 0.16); moss.position.set(0, 0.068, 0.012); g.add(moss); g.visible = false; scene.add(g); return g; });
  const shelf = new THREE.Group(); { const q = rnd(9); for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, m = new THREE.Mesh(geos[i % 4], toon([0x9fb0b6, 0xb8c4bd, 0x8aa2ab][i % 3])); m.scale.setScalar(0.17 + q() * 0.14); m.position.set(s * (0.36 + i * 0.09 + q() * 0.08), -0.06 - q() * 0.1, -0.5 + q() * 0.5); m.rotation.y = q() * 6; shelf.add(m); } shelf.visible = false; scene.add(shelf); }
  // 信：裹在一个大泡泡里
  const letter = new THREE.Group(); { const b = new THREE.Sprite(keep(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, toneMapped: false, fog: false, map: keep(tex(256, (x) => { const g = x.createRadialGradient(128, 128, 40, 128, 128, 124); g.addColorStop(0, "rgba(255,255,255,.1)"); g.addColorStop(0.8, "rgba(255,240,246,.25)"); g.addColorStop(0.94, "rgba(255,255,255,.95)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.save(); x.translate(128, 132); x.rotate(-0.16); x.shadowColor = "rgba(150,90,90,.35)"; x.shadowBlur = 12; x.fillStyle = "#fffaf0"; x.fillRect(-58, -40, 116, 80); x.shadowBlur = 0; x.strokeStyle = "#e9cfae"; x.lineWidth = 3; x.strokeRect(-58, -40, 116, 80); x.beginPath(); x.moveTo(-58, -40); x.lineTo(0, 8); x.lineTo(58, -40); x.stroke(); x.translate(0, 8); for (let i = 0; i < 5; i++) { x.save(); x.rotate(i * Math.PI * 0.4); petalPath(x, 17); x.fillStyle = "#ff8fb0"; x.fill(); x.restore(); } x.restore(); x.fillStyle = "rgba(255,255,255,.9)"; x.beginPath(); x.ellipse(74, 66, 20, 10, -0.7, 0, 7); x.fill(); })) }))); b.scale.setScalar(0.62); letter.add(b); letter.visible = false; letter.position.z = 0.4; scene.add(letter); b.renderOrder = 30; }

  /* ---------------- 文字和按钮 */
  const ui = o.ui, el = (c, h = "") => { const d = document.createElement("div"); d.className = c; d.innerHTML = h; ui.appendChild(d); return d; };
  const HEART = '<svg viewBox="0 0 24 22"><path d="M12 21C5 15.5 1.5 11.6 1.5 7.2 1.5 3.9 4 1.5 7 1.5c2 0 3.9 1.1 5 2.9 1.1-1.8 3-2.9 5-2.9 3 0 5.5 2.4 5.5 5.7 0 4.4-3.5 8.3-10.5 13.8z"/></svg>';
  const PETAL = '<svg viewBox="0 0 24 24"><path d="M12 23C4 17 3 8 9.5 2L12 4.5 14.5 2C21 8 20 17 12 23z"/></svg>';
  const hud = el("k1-hud", `<div class="k1-hearts"></div><div class="k1-pips"></div>`), quit = document.createElement("button"); quit.className = "k1-quit"; quit.textContent = "先上岸"; ui.appendChild(quit);
  const cap = el("k1-cap"), big = el("k1-big"), puffN = el("k1-puff"), tagP = el("k1-tag"), tip = el("k1-tip"), flash = el("k1-flash");
  let capT = 0, puffT = 0;
  const caption = (t, d = 1.6, cls = "") => { cap.textContent = t; cap.className = "k1-cap on " + cls; capT = d; };
  const puff = (t, d = 1.1) => { puffN.textContent = t; puffN.classList.add("on"); puffT = d; };
  const title = (a, b) => { big.innerHTML = `<b>${a}</b><span>${b}</span>`; big.classList.remove("on"); void big.offsetWidth; big.classList.add("on"); };
  let hearts = 3, pips = 0, hudOn = false;
  const drawHud = () => { hud.classList.toggle("on", hudOn); hud.children[0].innerHTML = [0, 1, 2].map((i) => `<i class="${i < hearts ? "on" : ""}">${HEART}</i>`).join(""); hud.children[1].innerHTML = [0, 1, 2].map((i) => `<i class="${i < pips ? "on" : ""}">${PETAL}</i>`).join(""); hud.setAttribute("aria-label", `勇气 ${hearts}，擦中 ${pips} 次`); };
  function ask(t, d, yes, no) { return new Promise((res) => { const b = el("k1-ask", `<div><h3></h3><p></p><button class="a"></button><button class="b"></button></div>`); b.querySelector("h3").textContent = t; b.querySelector("p").textContent = d; const A = b.querySelector(".a"), B = b.querySelector(".b"); A.textContent = yes; B.textContent = no; const end = (v) => { SND.S.tap(); b.remove(); res(v); }; A.onclick = () => end(true); B.onclick = () => end(false); }); }

  /* ---------------- 操作：手指按在哪都行，搭档跟着手指移动的量走 */
  let drag = null, tx = 0, ty = -0.3, moved = 0, swipe = 0, tapped = false, control = false; const trail = [];
  const unit = () => 2 * HH / H;
  const down = (e) => { if (e.target.closest && e.target.closest("button,.k1-ask,.kg-say")) return; SND.wake(); tapped = true; drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; trail.length = 0; try { ui.setPointerCapture(e.pointerId); } catch { /* 没有也行 */ } };
  const move = (e) => { if (!drag || e.pointerId !== drag.id) return; const k = unit() * 1.4, dx = (e.clientX - drag.x) * k, dy = -(e.clientY - drag.y) * k; drag.x = e.clientX; drag.y = e.clientY; const t = performance.now(); trail.push([t, e.clientY]); while (trail.length && t - trail[0][0] > 130) trail.shift(); if (trail.length > 1 && trail[0][1] - e.clientY > 46) swipe = t; if (!control) return; moved += Math.hypot(dx, dy); tx = clamp(tx + dx, -X, X); ty = clamp(ty + dy, yLo, yHi); };
  const up = (e) => { if (drag && e.pointerId === drag.id) drag = null; };
  ui.addEventListener("pointerdown", down); ui.addEventListener("pointermove", move); ui.addEventListener("pointerup", up); ui.addEventListener("pointercancel", up);
  const keys = new Set(), kd = (e) => { if (/^Arrow/.test(e.key)) { keys.add(e.key); e.preventDefault(); if (e.key === "ArrowUp") swipe = performance.now(); } }, ku = (e) => keys.delete(e.key); addEventListener("keydown", kd); addEventListener("keyup", ku); // 电脑上用方向键也能玩
  let yLo = -1, yHi = 1;

  /* ---------------- 物理：搭档、身后的钩子、年年 */
  let T = 0, ts = 1, tsTo = 1, hold = 0, shake = 0, phase = "idle", assist = Math.min(3, Math.floor((o.tries || 0) / 2)), scrollV = 0, scroll = 0, surfY = HH + 0.6, surfTo = HH + 0.6, freeP = true;
  const E = o.easy ? 1 : 0;
  const K = { wind: () => (1 + 0.28 * E) * (1 + 0.12 * assist), lock: () => 0.3 + 0.07 * E + 0.03 * assist, speed: () => 4.9 - 0.7 * E - 0.25 * assist, hookR: () => 0.16 + 0.05 * E + 0.03 * assist, hitR: () => 0.115 - 0.02 * E - 0.008 * assist };
  function orient(a, dt, vx, vy, rate = 11) { if (Math.abs(vx) > 0.12) a.face = vx < 0 ? -1 : 1; const sp = Math.hypot(vx, vy), th = sp > 0.06 ? Math.atan2(vy, Math.max(Math.abs(vx), 0.06)) * ss(0.04, 0.5, sp) : 0, k = 1 - Math.exp(-rate * dt); a.psi += ((a.face < 0 ? Math.PI : 0) - a.psi) * k; a.th += (th - a.th) * k; }
  const headDir = (a) => { const c = Math.cos(a.psi); return [Math.cos(a.th) * c, Math.sin(a.th)]; };
  const at = (a, t) => { const [dx, dy] = headDir(a), k = (0.5 - t) * a.len; return [a.x + dx * k, a.y + dy * k]; }; // 身体中线上的点：0 鼻尖，1 尾巴尖
  function stepP(dt) {
    if (freeP) {
      const kx = (keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0), ky = (keys.has("ArrowUp") ? 1 : 0) - (keys.has("ArrowDown") ? 1 : 0);
      if (control && (kx || ky)) { tx = clamp(tx + kx * dt * 2, -X, X); ty = clamp(ty + ky * dt * 2, yLo, yHi); moved += dt * 2; }
      tx = clamp(tx, -X, X); ty = clamp(ty, yLo, yHi);
      const w = 17, ax = (tx - P.x) * w * w - 2 * 0.92 * w * P.vx, ay = (ty - P.y) * w * w - 2 * 0.92 * w * P.vy; P.vx += ax * dt; P.vy += ay * dt; const sp = Math.hypot(P.vx, P.vy), M = 5.2; if (sp > M) { P.vx *= M / sp; P.vy *= M / sp; }
      P.x += P.vx * dt; P.y += P.vy * dt;
      if (phase === "falls") orient(P, dt, P.face * 0.16 + P.vx * 0.25, 1, 9); else orient(P, dt, P.vx, P.vy);
    }
    // 钩子：从尾巴拖出去的一小段绳（Verlet）
    const [qx, qy] = at(P, 0.94), fl = phase === "falls" ? -2.6 : -0.5; chain[0].x = qx; chain[0].y = qy;
    for (let i = 1; i < 6; i++) { const c = chain[i], vx = (c.x - c.px) * 0.94, vy = (c.y - c.py) * 0.94; c.px = c.x; c.py = c.y; c.x += vx + Math.sin(T * 2 + i) * 0.00002; c.y += vy + fl * dt * dt; }
    for (let k = 0; k < 5; k++) for (let i = 1; i < 6; i++) { const a = chain[i - 1], b = chain[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-4, q = (d - SEG) / d; if (i === 1) { b.x -= dx * q; b.y -= dy * q; } else { a.x += dx * q * 0.5; a.y += dy * q * 0.5; b.x -= dx * q * 0.5; b.y -= dy * q * 0.5; } }
    if (P.spin > 0) { P.spin = Math.max(0, P.spin - dt * 1.3); P.roll = Math.sin(P.spin * 14) * P.spin * 1.2; } else P.roll *= 0.9;
  }
  const segD = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(px - ax - dx * t, py - ay - dy * t); };
  const hookGap = () => { const [ax, ay] = at(N, 0.06), [bx, by] = at(N, 0.85); let m = 9; for (let i = 3; i < 6; i++) m = Math.min(m, segD(chain[i].x, chain[i].y, ax, ay, bx, by)); return m; };
  const bodyGap = () => { const [ax, ay] = at(N, 0.02), [bx, by] = at(N, 0.6); let m = 9; for (const t of [0.15, 0.5, 0.8]) { const [x, y] = at(P, t); m = Math.min(m, segD(x, y, ax, ay, bx, by)); } return m; };
  let gx = 0, gy = 0, gk = 9, nFace = null, nAuto = true;
  function stepN(dt) {
    if (nAuto) { N.vx += ((gx - N.x) * gk - N.vx * 2 * Math.sqrt(gk) * 0.85) * dt; N.vy += ((gy - N.y) * gk - N.vy * 2 * Math.sqrt(gk) * 0.85) * dt; }
    N.x += N.vx * dt; N.y += N.vy * dt;
    if (nFace) orient(N, dt, nFace[0], nFace[1], 9); else orient(N, dt, N.vx, N.vy, 7);
    N.roll *= 0.985;
  }

  /* ---------------- 特效 */
  const J = () => Math.random() - 0.5;
  const bubbles = (x, y, n, s = 1) => { for (let i = 0; i < n; i++) parts.add(x + J() * 0.15, y + J() * 0.1, J() * 0.3, { vx: J() * 0.7 * s, vy: 0.3 + Math.random() * 0.6, size: 0.02 + Math.random() ** 2 * 0.06, kind: 1, life: 1 + Math.random() * 1.2, g: 0.5, a: 0.8 }); };
  const petals = (x, y, n, s = 1, up = 0) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (0.5 + Math.random() * 1.5) * s; parts.add(x, y, 0.2 + J() * 0.3, { vx: Math.cos(a) * v, vy: Math.sin(a) * v + up, size: 0.05 + Math.random() * 0.05, kind: 2, color: pick([0xffa3bf, 0xffc3d4, 0xff86ab]), life: 1.1 + Math.random() * 0.9, g: -0.35 }); } };
  const sparks = (x, y, n, color = 0xffe9a0, s = 1) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (0.4 + Math.random() * 1.9) * s; parts.add(x, y, 0.3, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, size: 0.05 + Math.random() * 0.07, color, life: 0.4 + Math.random() * 0.5, drag: 3 }); } };
  const splash = (x, y, n) => { for (let i = 0; i < n; i++) { const a = J() * 1.5; parts.add(x + J() * 0.25, y, 0.2 + J() * 0.3, { vx: Math.sin(a) * 1.5, vy: 1 + Math.random() * 2.2, size: 0.02 + Math.random() ** 2 * 0.07, color: pick([0xffffff, 0xffe3ea, 0xe6fbff]), kind: Math.random() < 0.3 ? 1 : 0, life: 0.8 + Math.random() * 0.6, g: -4.2, drag: 0.3 }); } };
  const slow = (k, d) => { ts = tsTo = k; hold = d; };
  const buzz = (n) => { try { navigator.vibrate && navigator.vibrate(n); } catch { /* 不支持 */ } };

  /* ---------------- 剧本：生成器，一步 = 1/120 秒 */
  function* wait(s) { for (let t = 0; t < s; t += FIX) yield; }
  function* till(f, max = 1e9) { for (let t = 0; t < max && !f(); t += FIX) yield; }
  function* promise(p) { let r, d = false; p.then((v) => { r = v; d = true; }, () => { d = true; }); yield* till(() => d); return r; }
  const goal = (x, y, k = 9) => { gx = clamp(x, -X - 0.05, X + 0.05); gy = y; gk = k; nAuto = true; };
  const face = () => { const dx = P.x - N.x, dy = P.y - N.y, l = Math.hypot(dx, dy) || 1; nFace = [dx / l, dy / l]; return nFace; };
  // 在搭档周围找一个够远的地方；竖屏上大多在上面或下面
  function away(d = 1.35) { let best = null, bs = -9; for (let i = 0; i < 14; i++) { const x = (Math.random() * 2 - 1) * X * 0.8, y = lerp(-Y * 0.82, Y, Math.random()), q = Math.hypot(x - P.x, y - P.y), s = -Math.abs(q - d) - (q < 0.9 ? 2 : 0) - 0.25 * Math.hypot(x - N.x, y - N.y); if (s > bs) { bs = s; best = [x, y]; } } return best; }
  function* lurk(hide, dur) {
    phase = "lurk"; nFace = null; const q = hide ? [P.x > 0 ? -hw * 0.72 : hw * 0.72, FL + 0.2] : away(); goal(q[0], q[1], hide ? 7 : 5); N.zTo = hide ? -1.05 : 0;
    for (let t = 0; t < dur; t += FIX) { if (t > dur * 0.45) face(); if (hide && Math.random() < 0.02) bubbles(N.x, N.y + 0.15, 1, 0.3); gy = q[1] + Math.sin(T * 2.2) * 0.05; yield; }
  }
  let aim = [1, 0], lockAt = null, laneL = 1;
  // 蓄力 → 冲。fake = 虚晃一枪。返回 "brush" | "hit" | "miss" | "fake"
  function* strike({ wind = 1, fake = false, teach = false } = {}) {
    const W1 = wind * K.wind(), L1 = K.lock(); phase = "wind"; SND.S.ready(); let locked = false; ring.userData.on = true; goal(N.x, N.y, 6);
    for (let t = 0; t < W1; t += FIX) {
      const k = t / W1; N.tg = Math.min(1, k * 1.5); ring.userData.r = lerp(0.62, 0.17, k);
      if (!locked) { aim = face(); laneL = Math.hypot(P.x - N.x, P.y - N.y); lane.userData.a = ss(0.15, 0.6, k) * 0.75; goal(N.x - aim[0] * 0.02, N.y - aim[1] * 0.02, 6); }
      if (fake && k > 0.72) { ring.userData.on = false; lane.userData.a = 0; N.tg = 0; phase = "lurk"; SND.S.puff(); puff(pick(["骗你的！", "嘿嘿。", "吓到了吧？"])); bubbles(...at(N, 0), 7); N.roll = 0.5; yield* wait(0.55); return "fake"; }
      if (!locked && t > W1 - L1) { locked = true; phase = "lock"; lockAt = [P.x, P.y]; lane.userData.hot = 1; SND.S.lock(); buzz(8); N.zTo = 0; if (teach) { caption("就是现在，往旁边闪！", 9, "hot"); tsTo = 0.16; tip.classList.add("on"); } }
      if (teach && locked && Math.hypot(P.x - lockAt[0], P.y - lockAt[1]) > 0.2) { tsTo = 1; tip.classList.remove("on"); }
      yield;
    }
    // 冲
    phase = "charge"; if (teach) tsTo = Math.max(tsTo, 0.5); SND.S.charge(); ring.userData.on = false; nAuto = false; nFace = aim; const v = K.speed(); let res = "miss", near = 9, gone = 0; const x0 = N.x, y0 = N.y, len = laneL + 1.15, hk = K.hookR(), ht = K.hitR();
    while (gone < len) {
      const e = ss(0, 0.08, gone / len + 0.02); N.vx = aim[0] * v * (0.5 + 0.5 * e); N.vy = aim[1] * v * (0.5 + 0.5 * e); N.vig = 2.4; gone = Math.hypot(N.x - x0, N.y - y0);
      if (Math.random() < 0.5) parts.add(...at(N, 0.8), -0.1, { vx: J() * 0.3, vy: J() * 0.3, size: 0.03 + Math.random() * 0.04, kind: Math.random() < 0.3 ? 1 : 0, color: 0xffe6ee, life: 0.5, a: 0.7 });
      if (res === "miss") {
        const d = bodyGap(), h = hookGap(); near = Math.min(near, h);
        if (d < ht && !(h < hk * 0.7)) { res = "hit"; onHit(teach); } else if (h < hk) { res = "brush"; onBrush(); }
      }
      if (Math.abs(N.x) > hw + 0.5 || Math.abs(N.y) > HH + 0.35) break;
      yield;
    }
    tsTo = 1; tip.classList.remove("on"); lane.userData.a = 0; lane.userData.hot = 0; N.tg = 0; N.vig = 1; phase = "rest"; nFace = null; nAuto = true; goal(clamp(N.x, -X * 0.85, X * 0.85), clamp(N.y, -Y * 0.85, Y), 7); N.near = near;
    return res;
  }
  function onBrush() { pips++; drawHud(); const c = chain[5]; slow(0.22, 0.42); SND.S.brush(pips - 1); buzz([12, 30, 18]); petals(c.x, c.y, 22, 1.1); sparks(c.x, c.y, 14); caption("擦中！", 1, "good"); N.roll = (Math.random() < 0.5 ? -1 : 1) * 0.6; heart.userData.k = 1; heart.position.set(c.x, c.y, 0.3); flashIt(0.25); }
  function onHit(free) { if (!free) hearts--; drawHud(); P.spin = 1; const k = 0.42; tx = clamp(P.x + aim[0] * k * 0.6 - aim[1] * k, -X, X); ty = clamp(P.y + aim[1] * k * 0.6 + aim[0] * k, yLo, yHi); shake = calm ? 0 : 1; SND.S.bump(); buzz(40); bubbles(P.x, P.y, 14, 1.6); caption(free ? "没关系，这一下不算" : "哎呀，被撞到了", 1.2); hud.classList.remove("ouch"); void hud.offsetWidth; hud.classList.add("ouch"); }
  const flashIt = (k) => { flash.style.transition = "none"; flash.style.opacity = k; void flash.offsetWidth; flash.style.transition = ""; flash.style.opacity = 0; };
  const YELP = ["痒！", "喂！", "谁在挠我？", "哎哟！"], HUH = ["哼。", "跑得挺快。", "这是我的石头！", "再来！"];

  function* teach() {
    caption("按住屏幕，往哪拖，" + o.name + "就往哪游", 99); tip.innerHTML = '<i class="drag"></i>'; tip.className = "k1-tip on"; moved = 0; yield* till(() => moved > 1.1, 30); tip.className = "k1-tip"; caption("它身后带着钩子。让年年擦到钩子，别让它撞到" + o.name, 3.4); yield* wait(3.5);
    for (let i = 0; i < 4 && pips < 1; i++) {
      yield* lurk(false, 1.2); caption("尾巴亮了，它要冲过来了。先别动……", 9); tip.innerHTML = '<i class="side"></i>'; const r = yield* strike({ wind: 1.5, teach: true });
      if (r === "brush") { puff(pick(YELP)); caption("就是这样！等它冲到跟前再闪", 2.4, "good"); yield* wait(2); } else if (r === "miss") { caption("躲开了，可是钩子离它太远。闪一小段就够", 2.6); yield* wait(2.4); } else yield* wait(1.6);
    }
  }
  function* spar(r) {
    hearts = 3; pips = 0; hudOn = true; drawHud(); control = true; yLo = -Y; yHi = Y; setMood(r ? "hot" : "calm"); amb && amb.set({ gap: r ? 300 : 420 });
    title(r ? "第二轮　上火了" : "第一轮　认门", r ? "它会骗你，也会连着冲两次" : "最后一刻再闪开"); yield* wait(1.9);
    if (!r && o.first && !taught) { yield* teach(); taught = true; hearts = 3; drawHud(); }
    const seq = r ? ["one", "feint", "two", "hide", "two", "feint"] : ["one"]; let i = 0;
    while (pips < 3 && hearts > 0) {
      const k = seq[i++ % seq.length]; if (k === "hide") caption("它躲到石头后面去了", 1.3);
      yield* lurk(k === "hide", (r ? 1 : 1.25) + Math.random() * 0.6 + (k === "hide" ? 0.7 : 0));
      if (k === "feint") yield* strike({ wind: 0.9, fake: true });
      let q = yield* strike({ wind: r ? 0.92 : i < 3 ? 1.15 : 1 }); react(q);
      if (k === "two" && pips < 3 && hearts > 0) { yield* wait(0.45 + 0.15 * E); q = yield* strike({ wind: 0.72 }); react(q); }
      yield* wait(q === "brush" ? 0.9 : 0.5);
    }
    phase = "idle"; N.tg = 0; return hearts > 0 || pips >= 3;
  }
  function react(q) { if (q === "brush") puff(pick(YELP)); else if (q === "miss") { puff(pick(HUH)); caption(N.near < K.hookR() + 0.16 ? "差一点点！" : "闪得太早，钩子没擦到", 1.2); } else if (q === "hit") puff(pick(["看你还敢来！", "让开让开！"])); }

  /* ---------------- 第三轮：逆流而上，跃三级瀑布 */
  const NOTE_N = 12; let items = [], noteI = 0, got = 0;
  const pathX = (s, k) => X * 0.72 * Math.sin(s * (0.95 + k * 0.18) + k * 2.1) * (0.75 + 0.25 * Math.sin(s * 0.37));
  function layout(k) {
    items = []; const y0 = scroll + HH + 0.25; for (let i = 0; i < NOTE_N; i++) { const s = i * 0.72; items.push({ kind: 0, s: y0 + s, x: pathX(s, k), i: k * NOTE_N + i }); }
    for (let i = 0; i < 3 + k; i++) { const s = 1.5 + i * (7.6 / (3 + k)), px = pathX(s, k); items.push({ kind: 1, s: y0 + s, x: px > 0 ? px - X * 1.05 : px + X * 1.05, r: 0.2 }); }
    return y0 + (NOTE_N - 1) * 0.72;
  }
  const hist = [];
  function followN(gap) { // 年年沿着搭档刚游过的路追上来
    const s = scroll + P.y - gap; let x = N.x; for (let i = hist.length - 1; i >= 0; i--) if (hist[i][0] <= s) { x = hist[i][1]; break; }
    gx = x; gy = P.y - gap; gk = 60; nAuto = true; nFace = [N.face * 0.14 + N.vx * 0.22, 1];
  }
  function drawItems() {
    let a = 0, b = 0; for (const q of items) { const y = q.s - scroll; if (y > HH + 0.5 || y < -HH - 0.5 || q.got) continue; if (!q.kind && a < notes.length) { const s = notes[a++]; s.visible = true; s.position.set(q.x, y, 0.1); s.scale.setScalar(0.21 + 0.02 * Math.sin(T * 5 + q.i)); s.material.rotation = T * 0.6 + q.i; } else if (q.kind && b < bumps.length) { const m = bumps[b++]; m.visible = true; m.position.set(q.x, y, 0); } }
    for (; a < notes.length; a++) notes[a].visible = false; for (; b < bumps.length; b++) bumps[b].visible = false;
  }
  function* falls() {
    hearts = 3; pips = 0; got = 0; hudOn = true; drawHud(); setMood("fall"); amb && amb.set({ level: 0.16, cut: 1100, soft: 0, gap: 420 }); control = true; yLo = -HH * 0.34; yHi = HH * 0.22; tx = 0; ty = -0.2;
    title("第三轮　跃瀑", "逆流往上，它会一直跟着你"); phase = "falls"; walls.visible = true; P.face = N.face = 1; hist.length = 0; items = [];
    for (let t = 0; t < 1.7; t += FIX) { scrollV = lerp(0, 1.1, ss(0, 1.6, t)); scrollStep(); hist.push([scroll + P.y, P.x]); followN(1.15); yield; }
    for (let k = 0; k < 3; k++) {
      const end = layout(k); let gap = 1.1, inv = 0; if (!k) caption("接住花瓣，绕开石头", 2);
      const V0 = (1.12 + 0.1 * k) * (E ? 0.9 : 1);
      while (scroll + P.y < end + 0.35) {
        scrollV += (V0 - scrollV) * 0.02; scrollStep(); hist.push([scroll + P.y, P.x]); if (hist.length > 400) hist.splice(0, 150); inv -= FIX;
        const [hx1, hy1] = at(P, 0.1);
        for (const q of items) { if (q.got) continue; const y = q.s - scroll; if (!q.kind) { if (Math.hypot(q.x - hx1, y - hy1) < 0.19 + 0.05 * E || Math.hypot(q.x - P.x, y - P.y) < 0.17) { q.got = true; got++; gap = Math.max(0.66, gap - 0.045); SND.pluck(SND.TUNE[q.i], { v: 0.24, long: 1.8 }); if (q.i % 4 === 0) SND.pluck([55, 52, 48, 50][(q.i / 4) % 4], { v: 0.16, long: 2.4 }); petals(q.x, y, 5, 0.6); sparks(q.x, y, 4, 0xffd6e2, 0.6); } }
          else if (inv <= 0 && (Math.hypot(q.x - hx1, y - hy1) < q.r + 0.03 || Math.hypot(q.x - P.x, y - P.y) < q.r + 0.03)) { inv = 1.3; hearts--; drawHud(); scrollV = -0.5; P.spin = 1; tx = clamp(P.x + (P.x > q.x ? 0.4 : -0.4), -X, X); gap = Math.min(1.15, gap + 0.15); shake = calm ? 0 : 0.7; SND.S.bump(); buzz(30); bubbles(P.x, P.y, 10, 1.2); hud.classList.remove("ouch"); void hud.offsetWidth; hud.classList.add("ouch"); if (hearts <= 0) { items = []; scrollV = 0; return false; } } }
        followN(gap); yield;
      }
      // 一级瀑布：圈缩到最小的那一下，往上一甩
      for (;;) {
        control = false; phase = "falls"; const x1 = P.x; swipe = 0; ring.userData.on = true; const T1 = 1.25 + 0.15 * E, win = 0.34 + 0.16 * E + 0.05 * assist; let done = false; caption(k < 2 ? "瀑布到了，圈合上时往上一甩！" : "最后一级，跳！", 9, "hot"); tip.innerHTML = '<i class="up"></i>'; tip.className = "k1-tip on"; let t0 = performance.now();
        for (let t = 0; t < T1 + win; t += FIX) { scrollV += (0.35 - scrollV) * 0.03; scrollStep(); const q = t / T1; ring.userData.r = Math.max(0.15, lerp(0.75, 0.2, q)); ring.userData.hot = Math.abs(t - T1) < win; ring2.userData.on = true; tx = lerp(x1, 0, ss(0, 0.6, t)); ty = -0.12; hist.push([scroll + P.y, P.x]); followN(0.72); if (auto && t > T1 - 0.05) swipe = performance.now(); if (swipe > t0) { if (t > T1 - win) { done = true; break; } t0 = swipe; caption("再等一下，等圈合上", 2, "hot"); } yield; }
        ring.userData.on = ring2.userData.on = false; ring.userData.hot = false; tip.className = "k1-tip";
        if (done) break;
        caption("水太急，滑下来了。再试一次", 1.8); for (let t = 0; t < 1.1; t += FIX) { scrollV += (-0.9 - scrollV) * 0.05; scrollStep(); followN(0.9); yield; }
      }
      yield* leap(k); if (k === 2) return true;
      control = true; tx = P.x; ty = -0.2; phase = "falls"; freeP = true;
    }
  }
  const scrollStep = () => { scroll += scrollV * FIX; };
  function* leap(k) {
    const last = k === 2; phase = "leap"; freeP = false; items = []; caption("", 0); cap.className = "k1-cap"; SND.S.leap(); buzz(20); surfTo = -HH * 0.42; shelf.visible = true; splash(P.x, -HH * 0.3, 10);
    const D = last ? 1.75 : 1.25, x0 = P.x, y0 = P.y, nx0 = N.x, ny0 = N.y, side = last ? 1 : k ? -1 : 1, peak = last ? 0.78 : 0.6; let hit = false; scrollV = 0; nAuto = false;
    for (let t = 0; t < D; t += FIX) {
      const q = t / D; if (t < 0.34 && Math.random() < 0.35) splash(P.x + J() * 0.2, surfY, 3);
      const arc = (u, y, h) => lerp(y, -HH * 0.62, u) + h * 4 * u * (1 - u);
      const px = x0 + side * 0.34 * q, py = arc(q, y0, peak * 1.25); P.vx = (px - P.x) / FIX; P.vy = (py - P.y) / FIX; P.x = px; P.y = py; orient(P, FIX, side * 0.55, P.vy * 0.6, 9); P.vig = 2;
      const u = clamp((q - 0.1) / 0.9, 0, 1), mx = nx0 + side * (last ? 0.3 : 0.2) * u, my = arc(u, ny0, peak * (last ? 1.5 : 1.35)); N.vx = (mx - N.x) / FIX * 0; N.vy = 0; const vy = (my - N.y) / FIX; N.x = mx; N.y = my; nFace = [side * 0.5, vy * 0.6]; N.vig = 2.2;
      if (!hit && q > 0.42) { hit = true; pips = k + 1; drawHud(); slow(last ? 0.16 : 0.3, last ? 1.5 : 0.55); const c = chain[5]; SND.S.brush(k); petals(c.x, c.y, last ? 46 : 20, last ? 1.7 : 1.1, 0.4); sparks(c.x, c.y, last ? 26 : 12); heart.userData.k = 1.4; heart.position.set(c.x, c.y, 0.3); flashIt(last ? 0.55 : 0.2); buzz(last ? [20, 40, 60] : 20); caption(last ? "钩住了！" : "擦中！", last ? 2 : 1, "good"); if (last) SND.S.win(); }
      yield;
    }
    splash(P.x, surfY, 26); splash(N.x, surfY, 34); SND.S.splash(); P.vig = N.vig = 1;
    if (last) { U.glow.to = 1; yield* wait(0.9); phase = "idle"; surfY = surfTo = HH + 0.6; shelf.visible = false; return; }
    surfTo = HH + 0.6; P.vx = P.vy = N.vx = N.vy = 0; nAuto = true; hist.length = 0; tx = P.x; ty = -0.2; freeP = true; phase = "falls"; for (let t = 0; t < 0.9; t += FIX) { scrollV = 0.9 * ss(0, 0.8, t); scrollStep(); hist.push([scroll + P.y, P.x]); followN(1.1); yield; } shelf.visible = false;
  }
  function* ending() {
    hudOn = false; drawHud(); cap.className = "k1-cap"; quit.style.display = "none"; control = false; walls.visible = false; setMood("end", true); amb && amb.set({ level: 0.05, cut: 420, soft: 0.05, gap: 480 }); scroll = 0; parts.step(9);
    freeP = true; phase = "idle"; P.x = -hw * 0.5; P.y = -0.42; tx = -hw * 0.45; ty = -0.36; P.face = 1; P.psi = 0; N.x = hw * 0.35; N.y = 0.3; N.vx = N.vy = P.vx = P.vy = 0; goal(hw * 0.12, 0.28, 4); nFace = [-1, -0.25]; N.face = -1; N.psi = Math.PI; for (const c of chain) { c.x = c.px = P.x - 0.25; c.y = c.py = P.y; }
    U.glow.to = 0; idle = true; yield* wait(1.3); if (o.winTalk) yield* promise(o.say(o.winTalk));
    const [mx, my] = at(N, 0); letter.visible = true; SND.S.bubble(1); bubbles(mx, my, 10); letter.userData.show = 1;
    for (let t = 0; t < 1.6; t += FIX) { const q = ss(0, 1.5, t); letter.position.x = lerp(mx, 0, q); letter.position.y = lerp(my, -0.02, q) + Math.sin(q * 3.1) * 0.1; letter.scale.setScalar(0.25 + 0.95 * q); yield; }
    caption("点一下泡泡", 99); tapped = false; for (let t = 0; !tapped; t += FIX) { letter.position.y = -0.02 + Math.sin(t * 2) * 0.03; if (auto && t > 1) tapped = true; yield; }
    cap.className = "k1-cap"; letter.visible = false; SND.S.cork(); petals(0, 0, 26, 1.1); bubbles(0, 0, 20, 1.5); sparks(0, 0, 12); yield* wait(0.9);
  }
  let taught = false, over = false, idle = false, amb = null, auto = false;
  function* main() {
    setMood("calm", true); P.x = tx = -hw * 0.3; P.y = ty = -0.5; N.x = hw + 0.9; N.y = 0.5; for (const c of chain) { c.x = c.px = P.x - 0.25; c.y = c.py = P.y; } N.face = -1; N.psi = Math.PI; idle = true; yLo = -Y; yHi = Y; goal(N.x, N.y);
    U.glow.value = 1; U.glow.to = 0; tagP.textContent = o.name; tagP.classList.add("on"); yield* wait(1.2); tx = -0.1; ty = -0.45; yield* wait(0.5);
    gx = X * 0.35; gy = 0.42; gk = 3.5; bubbles(hw, 0.5, 10); SND.S.charge(); yield* wait(1.3); nFace = [-1, -0.45]; yield* wait(0.3);
    if (o.meet) yield* promise(o.say(o.meet)); nFace = null; idle = false; setTimeout(() => tagP.classList.remove("on"), 2500);
    for (let r = o.round || 0; r < 3; r++) for (;;) {
      const ok = yield* (r < 2 ? spar(r) : falls()); if (ok) { assist = Math.max(0, assist - 1); control = r < 2; if (r < 2) { caption(r ? "它扭头往瀑布游去了，追！" : "年年好像有点上火了", 2); yield* lurk(false, 1.9); } break; }
      control = false; phase = "idle"; N.tg = 0; assist = Math.min(4, assist + 1); walls.visible = false; surfTo = HH + 0.6; if (r === 2) { scrollV = 0; drawItems(); } nFace = null; goal(hw * 0.4, 0.6, 5); o.onTry && o.onTry();
      yield* wait(0.9); const again = yield* promise(auto ? Promise.resolve(true) : ask(o.name + "有点累了", "歇口气再来。年年也喘着气，下一次会慢一点。", "再来一次", "先上岸")); if (!again) return finish({ win: false });
      P.spin = 0; tx = 0; ty = -0.4;
    }
    yield* ending(); finish({ win: true });
  }
  function finish(r) { if (over) return; over = true; o.onEnd(r); }
  quit.onclick = async () => { if (over || quit.busy) return; quit.busy = true; paused = true; const y = await ask("先上岸吗？", "年年会在溪口等着，随时可以再来。", "先上岸", "继续"); paused = false; quit.busy = false; if (y) finish({ win: false }); };
  let paused = false, script = main();

  /* ---------------- 每帧 */
  let acc = 0; const col = (m, k, dt) => { m.opacity += (k - m.opacity) * (1 - Math.exp(-dt * 12)); };
  function sim() { T += FIX; if (!over) script.next(); stepP(FIX); stepN(FIX); N.z += ((N.zTo || 0) - N.z) * 0.03; surfY += (surfTo - surfY) * 0.022; }
  function step(dt) { if (paused) return; if (hold > 0) { hold -= dt; if (hold <= 0) tsTo = 1; } else ts += (tsTo - ts) * (1 - Math.exp(-dt * 9)); acc += Math.min(dt, 0.05) * ts; while (acc >= FIX) { acc -= FIX; sim(); } }
  const CR = [];
  function visuals(dt) {
    const g = dt * ts; U.t.value += g; stepMood(dt); U.surf.value = surfY / (2 * HH); U.scroll.value = scroll; U.glow.value += ((U.glow.to || 0) - U.glow.value) * (1 - Math.exp(-dt * 3.2)); laneM.uniforms.t.value += g;
    for (const a of [P, N]) { const sp = Math.hypot(a.vx, a.vy); a.g.position.set(a.x, a.y, a.z); a.g.rotation.set(0, a.psi + (a === P ? 0.18 : 0.22) * Math.cos(a.psi), a.th); a.f.root.rotation.x = a.roll; a.f.vigor = lerp(a.f.vigor ?? 1, clamp(0.7 + sp * 0.3, 0.7, 1.7), 0.1); swim(a.f, T, a.vig * clamp(0.55 + sp * 0.35, 0.55, 2.2)); }
    N.g.scale.setScalar(1); const [lx, ly] = at(N, 0.9); tailGlow.position.set(lx, ly, N.z + 0.15); col(tailGlow.material, (N.tg || 0) * (0.85 + 0.15 * Math.sin(T * 24)), dt); tailGlow.scale.setScalar(0.5 + 0.5 * (N.tg || 0));
    heart.userData.k = (heart.userData.k || 0) * Math.exp(-dt * 3); heart.material.opacity = Math.min(1, heart.userData.k); heart.scale.setScalar(0.7 + (1 - Math.min(1, heart.userData.k)) * 1.3);
    // 绳子：六个点插成一条顺滑的细带
    const c = chain, pt = (i) => c[clamp(i, 0, 5)]; for (let i = 0; i < 21; i++) { const u = i / 20 * 5, k = Math.min(4, u | 0), f = u - k, a = pt(k - 1), b = pt(k), d = pt(k + 1), e = pt(k + 2), h = (p, q, r, s) => 0.5 * (2 * q + (r - p) * f + (2 * p - 5 * q + 4 * r - s) * f * f + (3 * q - p - 3 * r + s) * f * f * f); CR[i] = { x: h(a.x, b.x, d.x, e.x), y: h(a.y, b.y, d.y, e.y), z: 0.02 }; } tailLine.userData.set(CR);
    hook.position.x = c[5].x; hook.position.y = c[5].y; hook.rotation.z = Math.atan2(c[5].y - c[4].y, c[5].x - c[4].x) + Math.PI / 2; hookGlow.position.set(c[5].x, c[5].y - 0.02, 0.05); col(hookGlow.material, phase === "lock" || phase === "charge" ? 0.95 : 0.4, dt); hookGlow.scale.setScalar(phase === "lock" || phase === "charge" ? K.hookR() * 2.6 : 0.22);
    const [nx, ny] = at(P, 0.02), L = []; for (let i = 0; i < 16; i++) { const u = i / 15; L.push({ x: nx + (hw * 0.25 - nx * 0.4) * u * u, y: lerp(ny, HH + 0.3, u) - Math.sin(u * 3.14) * 0.12, z: -0.05 }); } rodLine.userData.set(L);
    // 路线、圈
    const a = laneM.uniforms.a; a.value += ((lane.userData.a || 0) - a.value) * (1 - Math.exp(-dt * 14)); laneM.uniforms.hot.value += ((lane.userData.hot || 0) - laneM.uniforms.hot.value) * (1 - Math.exp(-dt * 20)); if (phase === "wind" || phase === "lock") { const ll = laneL + 0.75; lane.scale.set(ll, 0.3, 1); lane.rotation.z = Math.atan2(aim[1], aim[0]); lane.position.set(N.x + aim[0] * (ll / 2 + 0.3), N.y + aim[1] * (ll / 2 + 0.3), -0.12); }
    ring.position.set(P.x, P.y, 0.1); ring.scale.setScalar(ring.userData.r || 0.5); ringM.color.set(phase === "lock" || ring.userData.hot ? 0xff5f8f : 0xffffff); col(ringM, ring.userData.on ? 0.95 : 0, dt); ring2.position.copy(ring.position); ring2.scale.setScalar(0.2); col(ring2M, ring2.userData.on ? 0.7 : 0, dt);
    // 漂着的花瓣、石壁、溪底
    const dv = scrollV * g; dr.forEach((p, i) => { p.y -= (0.07 * p.v) * g + (phase === "falls" ? dv : 0); p.x += Math.sin(T * 0.7 + p.a) * 0.06 * g; p.a += g * p.v; if (p.y < -HH - 0.5) { p.y = HH + 0.5; p.x = J() * 2.4; } if (p.y > HH + 0.6) p.y = -HH - 0.4; dm.position.set(p.x, p.y, p.z); dm.rotation.set(p.a, p.b + p.a * 0.6, p.a * 0.4); dm.scale.setScalar(p.s); dm.updateMatrix(); drift.setMatrixAt(i, dm.matrix); }); drift.instanceMatrix.needsUpdate = true;
    floor.position.y = -Math.max(0, scroll); floor.visible = scroll < 2.2 && surfY > HH * 0.5; if (walls.visible) { for (const w of wallRocks) { const y = ((w.y - scroll * (1 + w.z * 0.15)) % 9 + 9) % 9 - 4.5; dm.position.set(w.x, y, w.z); dm.rotation.set(0.3, w.a, 0.2); dm.scale.setScalar(surfY < HH && y > surfY - w.r * 0.9 ? 1e-4 : w.r); dm.updateMatrix(); w.m.setMatrixAt(w.i, dm.matrix); } for (const m of walls.children) m.instanceMatrix.needsUpdate = true; }
    shelf.position.y = surfY; drawItems(); if (Math.random() < g * 1.6 && surfY > HH) bubbles(J() * hw * 2, -HH * 0.8, 1, 0.3);
    if (phase === "falls" && Math.random() < g * 14) parts.add(J() * hw * 2.2, HH + 0.1, J() * 0.8, { vy: -2.6 - Math.random(), size: 0.015 + Math.random() * 0.03, kind: 1, life: 1.4, drag: 0, a: 0.5 });
    parts.step(g); shake *= Math.exp(-dt * 7); cam.position.x = Math.sin(T * 70) * 0.03 * shake; cam.position.y = Math.cos(T * 57) * 0.03 * shake;
    // 文字
    if (capT > 0 && (capT -= dt) <= 0) cap.classList.remove("on"); if (puffT > 0 && (puffT -= dt) <= 0) puffN.classList.remove("on");
    const put = (d, x, y) => { d.style.transform = `translate(${clamp((x / hw * 0.5 + 0.5) * W, 60, W - 60).toFixed(1)}px,${clamp((0.5 - y / HH * 0.5) * H, 90, H - 60).toFixed(1)}px) translate(-50%,-50%)`; }; const [ax, ay] = at(N, 0.1); put(puffN, ax, ay + 0.26); put(tagP, P.x, P.y - 0.19); put(tip, P.x, P.y); if (tip.firstChild && tip.firstChild.className === "side") tip.firstChild.style.transform = `rotate(${(-Math.atan2(aim[0], -aim[1]) * 180 / Math.PI).toFixed(0)}deg)`;
  }
  function resize() { const s = R.getSize(new THREE.Vector2()); if (s.x === W && s.y === H && rt.width > 4) return; W = s.x || 1; H = s.y || 1; hw = HH * W / H; X = Math.min(hw - 0.1, 1.5); cam.aspect = W / H; cam.updateProjectionMatrix(); U.asp.value = W / H; const k = Math.min(1, 620 / H) * 1; rt.setSize(Math.max(2, W * k | 0), Math.max(2, H * k | 0)); parts.m.uniforms.px.value = H * R.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2))); buildRocks(); }
  function draw() {
    resize(); const e = R.toneMappingExposure, ac = R.autoClear; R.toneMappingExposure = R.toneMapping === THREE.NeutralToneMapping ? 1 : -1; R.autoClear = true; // 负数 = 用 Neutral 映射（见 look3d.js 的 installTone）
    R.setRenderTarget(rt); R.render(bgScene, cam); R.setRenderTarget(null); R.render(scene, cam); R.toneMappingExposure = e; R.autoClear = ac;
  }
  resize(); setMood("calm", true); drawHud();
  return {
    frame(dt) { step(dt); visuals(dt); draw(); },
    warm: async () => { resize(); [lane, ring].forEach((m) => { m.visible = true; }); walls.visible = true; visuals(0.001); walls.visible = false; try { await R.compileAsync(scene, cam); } catch { /* 第一帧再编 */ } },
    start() { amb = SND.ambience(); },
    dispose() { over = true; amb && amb.stop(); removeEventListener("keydown", kd); removeEventListener("keyup", ku); for (const [n, f] of [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up]]) ui.removeEventListener(n, f); scene.traverse((m) => { if (m.isInstancedMesh) m.dispose(); if (m.geometry) m.geometry.dispose(); if (m.material) for (const q of [m.material].flat()) q.dispose(); }); for (const x of trash) x.dispose && x.dispose(); ui.replaceChildren(); },
    // 本地测试用：不画画面也能跑
    test: { sim, step, visuals, draw, P, N, chain, get phase() { return phase; }, get aim() { return aim; }, get state() { return { hearts, pips, scroll, assist, got, over, T }; }, get items() { return items; }, get scroll() { return scroll; }, target(x, y) { tx = x; ty = y; moved += 0.1; }, get X() { return X; }, set auto(v) { auto = v; } },
  };
}
