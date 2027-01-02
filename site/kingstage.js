// 鱼王对决共用的底子（v92）：借小岛的 renderer 搭一个自己的舞台，固定步长、剧本、字幕、粒子、交信都在这里。
// king1.js 只用前半截的小工具；king2–6 用 createStage()。
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { buildFishV2 } from "./fishv2.js?v=94";
import { swim } from "./fish3d.js?v=94";
import { poseChar } from "./chars3d.js?v=94";
import * as SND from "./kingsound.js?v=94";

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
export const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const rnd = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
export const pick = (a) => a[Math.floor(Math.random() * a.length)];

export const fin = (base, edge = base, ray = base, rays = 8) => ({ base, edge, ray, rays });
export const hx = (h) => { const c = new THREE.Color(h); return { r: c.r, g: c.g, b: c.b, isColor: true }; };
export const NOISE = `
float h2(vec2 p){ p=fract(p*vec2(.1031,.1137)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float caus(vec2 p,float t){ float m=0.; for(int i=0;i<2;i++){ vec2 q=p*(1.+float(i)*.45)+float(i)*3.1; q+=vec2(vn(q*1.3+t*.3),vn(q*1.3+9.-t*.24))*1.2; m+=pow(1.-abs(2.*vn(q*1.6)-1.),9.); } return m*.5; }`;
/* ---------------------------------------------------------------- 贴图和几何 */
export function tex(size, draw) { const c = document.createElement("canvas"); c.width = c.height = size; draw(c.getContext("2d"), size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export const softTex = () => tex(128, (x, s) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 16; i++) { const q = i / 16; g.addColorStop(q, `rgba(255,255,255,${(Math.exp(-q * q * 7) * (1 - q)).toFixed(4)})`); } x.fillStyle = g; x.fillRect(0, 0, s, s); });
export function petalPath(x, r) { x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(r * 0.62, -r * 0.3, r * 0.5, -r * 0.92, r * 0.14, -r); x.lineTo(0, -r * 0.86); x.lineTo(-r * 0.14, -r); x.bezierCurveTo(-r * 0.5, -r * 0.92, -r * 0.62, -r * 0.3, 0, 0); x.closePath(); }
export const flowerTex = () => tex(256, (x) => { x.translate(128, 128); const g0 = x.createRadialGradient(0, 0, 20, 0, 0, 126); g0.addColorStop(0, "rgba(255,240,245,.95)"); g0.addColorStop(1, "rgba(255,225,235,0)"); x.fillStyle = g0; x.fillRect(-128, -128, 256, 256);
  for (let i = 0; i < 5; i++) { x.save(); x.rotate(i * Math.PI * 0.4); petalPath(x, 88); const g = x.createLinearGradient(0, 0, 0, -88); g.addColorStop(0, "#ff7fa6"); g.addColorStop(0.45, "#ffb3ca"); g.addColorStop(1, "#ffe3ec"); x.fillStyle = g; x.fill(); x.lineWidth = 3; x.strokeStyle = "rgba(255,255,255,.95)"; x.stroke(); x.restore(); }
  x.fillStyle = "#ffe07a"; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(Math.cos(i * 0.7) * (i ? 16 : 0), Math.sin(i * 0.7) * (i ? 16 : 0), 5, 0, 7); x.fill(); } });
export function rockGeo(seed, flat = 0.66) {
  let g = new THREE.IcosahedronGeometry(1, 5); g.deleteAttribute("uv"); g.deleteAttribute("normal"); g = mergeVertices(g, 1e-4);
  const p = g.attributes.position, R = rnd(seed), a = [...Array(7)].map(() => [V(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), 0.72 + R() * 0.2]), v = V(), n = V();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); n.copy(v).normalize(); let k = 1; for (const [d, h] of a) { const q = n.dot(d); if (q > h) k = Math.min(k, 1 - (q - h) * 0.85); } p.setXYZ(i, n.x * k * 1.18, n.y * k * flat, n.z * k); }
  g.computeVertexNormals(); return g;
}
export function petalGeo() { const sh = new THREE.Shape(); sh.moveTo(0, -0.5); sh.bezierCurveTo(0.55, -0.25, 0.5, 0.35, 0.16, 0.5); sh.lineTo(0, 0.36); sh.lineTo(-0.16, 0.5); sh.bezierCurveTo(-0.5, 0.35, -0.55, -0.25, 0, -0.5); const g = new THREE.ShapeGeometry(sh, 5), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.4 * p.getX(i) ** 2); g.computeVertexNormals(); return g; }
// 一条细带子（鱼线）：每帧按点重排
export function ribbon(n, width, mat) {
  const g = new THREE.BufferGeometry(), P = new Float32Array(n * 6), ix = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  g.setAttribute("position", new THREE.BufferAttribute(P, 3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(ix); const m = new THREE.Mesh(g, mat); m.frustumCulled = false;
  m.userData.set = (pts) => { for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, w = width / 2, q = pts[i]; P.set([q.x - dy / l * w, q.y + dx / l * w, q.z || 0, q.x + dy / l * w, q.y - dx / l * w, q.z || 0], i * 6); } g.attributes.position.needsUpdate = true; };
  return m;
}
// 粒子：泡泡、光点、花瓣屑都走这一个
export function particles(max) {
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


/* ================================================================ 舞台 */
export const FIX = 1 / 120;
export const J = () => Math.random() - 0.5;
const FBM = "float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+7.1; a*=.5; } return s; }\n";
const FSV = "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }";
export const ICON = {
  heart: '<svg viewBox="0 0 24 22"><path d="M12 21C5 15.5 1.5 11.6 1.5 7.2 1.5 3.9 4 1.5 7 1.5c2 0 3.9 1.1 5 2.9 1.1-1.8 3-2.9 5-2.9 3 0 5.5 2.4 5.5 5.7 0 4.4-3.5 8.3-10.5 13.8z"/></svg>',
  lamp: '<svg viewBox="0 0 24 24"><path d="M6 7h12a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a2 2 0 0 1 2-2zM10 2h4v4h-4z"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 1c1 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-4 3-7 2 1 3 2 3 4 1-3 2-6 1-10z"/></svg>',
  lantern: '<svg viewBox="0 0 24 24"><path d="M9 1h6v3h1c4 2 6 4 6 8s-2 6-6 8h-1v3H9v-3H8c-4-2-6-4-6-8s2-6 6-8h1z"/></svg>',
  knot: '<svg viewBox="0 0 24 24"><path d="M12 1l5 5-2 2 2-0 6 4-6 4h-2l2 2-5 5-5-5 2-2H7l-6-4 6-4h2L7 6z"/></svg>',
};
// o：kings.js 传进来的 { renderer, ui, easy, tries, first, say, meet, winTalk, lose, hero, onTry, onEnd }
// c：{ fov, z, frag（背景 vec3 col(vec2 uv, vec2 p)）, uni, light, icons: [左边的图标, 右边的图标], of, step(dt), view(dt), fit(hw), seal(ctx) }
export function createStage(o, c) {
  const R = o.renderer, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(c.fov || 28, 0.5, 0.1, 60); scene.add(cam); cam.position.set(0, 0, c.z || 6.5);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, trash = [], keep = (x) => (trash.push(x), x);
  const grad = keep(new THREE.DataTexture(Uint8Array.from({ length: 32 }, (_, i) => { const x = i / 31, k = x * x * (3 - 2 * x); return Math.round(88 + 167 * k); }), 32, 1, THREE.RedFormat)); grad.minFilter = grad.magFilter = THREE.LinearFilter; grad.needsUpdate = true;
  const toon = (color, extra = {}) => keep(new THREE.MeshToonMaterial({ color, gradientMap: grad, ...extra }));
  const basic = (color, extra = {}) => keep(new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, toneMapped: false, fog: false, ...extra }));
  const S = { R, scene, cam, keep, toon, basic, W: 390, H: 844, HH: 1, hw: 0.5, T: 0, E: o.easy ? 1 : 0, calm, tries: o.tries || 0, auto: false, over: false, phase: "", assist: Math.min(3, Math.floor((o.tries || 0) / 2)) };
  /* 背景：画在小一号的贴图上再铺满，省手机的 GPU */
  const U = S.U = { asp: { value: 0.5 }, t: { value: 0 }, ...(c.uni || {}) }, quad = keep(new THREE.PlaneGeometry(2, 2)), bgScene = new THREE.Scene(), flat = (m) => { const q = new THREE.Mesh(quad, keep(m)); q.frustumCulled = false; return q; };
  bgScene.add(flat(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: U, vertexShader: FSV, fragmentShader: "precision highp float; varying vec2 vUv; uniform float asp,t;\n" + NOISE + FBM + c.frag + "\nvoid main(){ gl_FragColor=vec4(col(vUv,vec2((vUv.x-.5)*asp,vUv.y-.5)),1.); }" })));
  const rt = keep(new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false })); S.bgTex = rt.texture;
  const back = flat(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { m: { value: rt.texture } }, vertexShader: FSV, fragmentShader: "varying vec2 vUv; uniform sampler2D m; void main(){ gl_FragColor=vec4(texture2D(m,vUv).rgb,1.); }" })); back.renderOrder = -100; scene.add(back);
  // 水面以下再盖一层同样的水：鱼身入水处就断得干净；yy = 水面在屏幕上的高度（-.5…+.5），k = 水有多浑
  S.water = (yy, k = 0.6) => { const u = { m: { value: rt.texture }, yy: { value: yy }, k: { value: k } }, q = flat(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: u, vertexShader: FSV, fragmentShader: "varying vec2 vUv; uniform sampler2D m; uniform float yy,k; void main(){ float d=yy-(vUv.y-.5); gl_FragColor=vec4(texture2D(m,vUv).rgb,smoothstep(0.,.005,d)*mix(k,1.,smoothstep(0.,.2,d))); }" })); q.renderOrder = 5; scene.add(q); return u; };
  { const l = { sky: 0xffffff, ground: 0x8899aa, amb: 1.4, key: 0xfff6e8, ki: 2.3, kp: [1.5, 5, 4], rim: 0xffffff, ri: 1.2, rp: [-3, 2, -3], ...(c.light || {}) }; S.hemi = new THREE.HemisphereLight(l.sky, l.ground, l.amb); S.key = new THREE.DirectionalLight(l.key, l.ki); S.key.position.set(...l.kp); S.rim = new THREE.DirectionalLight(l.rim, l.ri); S.rim.position.set(...l.rp); scene.add(S.hemi, S.key, S.rim); }
  /* 小东西 */
  const SOFT = S.soft = keep(softTex());
  S.sprite = (map, s, { color = 0xffffff, a = 1, order = 8, depth = true, add = false, parent = scene } = {}) => { const m = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map, color, transparent: true, opacity: a, depthWrite: false, depthTest: depth, toneMapped: false, fog: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }))); m.scale.setScalar(s); m.renderOrder = order; parent.add(m); return m; };
  S.glow = (color, s, q = {}) => S.sprite(SOFT, s, { color, a: 0, order: 4, ...q });
  S.mesh = (geo, mat, parent = scene) => { // mat 可以直接给颜色
    const m = new THREE.Mesh(keep(geo), typeof mat === "number" ? toon(mat) : mat); parent.add(m); return m; };
  S.fish = (look, len, parent = scene, lod) => { const f = buildFishV2(look, { toon, lod }), g = new THREE.Group(); f.root.scale.setScalar(len / 0.5); g.add(f.root); g.rotation.order = "YXZ"; parent.add(g); return { f, g, len, swim: (k = 1) => swim(f, S.T, k) }; };
  // 玩家自己的小人（小猫 / 小恐龙），h = 在这个舞台里多高
  S.hero = (h, parent = scene) => { const g = new THREE.Group(); parent.add(g); if (!o.hero) return { g, pose() {} }; const m = o.hero.model; m.root.position.set(0, 0, 0); m.root.rotation.set(0, 0, 0); m.root.scale.setScalar(1); m.root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m.root); m.root.scale.setScalar(h / Math.max(0.1, b.max.y - b.min.y)); g.add(m.root); const k = h / Math.max(0.1, b.max.y - b.min.y); S.heroRoot = m.root; m.root.traverse((q) => { q.frustumCulled = false; });
    return { g, m, pose(dt, speed = 0) { if (m.rig) poseChar(m, S.T, dt, speed / k); else if (m.body) { m.body.position.y = speed > 0.1 ? Math.abs(Math.sin(S.T * 11)) * 0.12 : 0; m.body.rotation.z = speed > 0.1 ? Math.sin(S.T * 11) * 0.08 : Math.sin(S.T * 1.8) * 0.04; } } }; };
  // 画在水面那层之后（放进透明队列里排序）；玩家的小人用完要还原
  const undo = []; S.above = (obj, order) => obj.traverse((m) => { if (!m.isMesh) return; m.renderOrder = order; for (const q of [m.material].flat()) { if (!q.transparent) { undo.push(q); q.transparent = true; q.needsUpdate = true; } } });
  const parts = S.parts = particles(c.parts || 320); scene.add(parts.o); keep(parts.m); keep(parts.o.geometry); const K = c.unit || 1; // 粒子的尺寸跟着舞台大小走
  S.bubbles = (x, y, z, n, s = 1) => { for (let i = 0; i < n; i++) parts.add(x + J() * 0.15 * K, y + J() * 0.1 * K, z + J() * 0.2 * K, { vx: J() * 0.7 * s * K, vy: (0.3 + Math.random() * 0.6) * K, size: (0.02 + Math.random() ** 2 * 0.06) * K, kind: 1, life: 1 + Math.random() * 1.2, g: 0.5 * K, a: 0.8 }); };
  S.petals = (x, y, z, n, s = 1, cols = [0xffa3bf, 0xffc3d4, 0xff86ab]) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (0.5 + Math.random() * 1.5) * s * K; parts.add(x, y, z, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, size: (0.05 + Math.random() * 0.05) * K, kind: 2, color: pick(cols), life: 1.1 + Math.random() * 0.9, g: -0.35 * K }); } };
  S.sparks = (x, y, z, n, color = 0xffe9a0, s = 1) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (0.4 + Math.random() * 1.9) * s * K; parts.add(x, y, z, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, size: (0.05 + Math.random() * 0.07) * K, color, life: 0.4 + Math.random() * 0.5, drag: 3 }); } };
  S.splash = (x, y, z, n, s = 1, cols = [0xffffff, 0xe6fbff]) => { for (let i = 0; i < n; i++) { const a = J() * 1.5; parts.add(x + J() * 0.25 * K, y, z + J() * 0.3 * K, { vx: Math.sin(a) * 1.5 * s * K, vy: (1 + Math.random() * 2.2) * s * K, size: (0.02 + Math.random() ** 2 * 0.07) * K, color: pick(cols), kind: Math.random() < 0.3 ? 1 : 0, life: 0.8 + Math.random() * 0.6, g: -4.2 * K, drag: 0.3 }); } };
  // 信：裹在大泡泡里，跟着镜头
  const letter = new THREE.Group(); cam.add(letter); letter.visible = false; letter.position.z = -5; { const b = S.sprite(keep(tex(256, (x) => { const g = x.createRadialGradient(128, 128, 40, 128, 128, 124); g.addColorStop(0, "rgba(255,255,255,.1)"); g.addColorStop(0.8, "rgba(240,248,255,.25)"); g.addColorStop(0.94, "rgba(255,255,255,.95)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.save(); x.translate(128, 132); x.rotate(-0.16); x.shadowColor = "rgba(90,70,90,.35)"; x.shadowBlur = 12; x.fillStyle = "#fffaf0"; x.fillRect(-58, -40, 116, 80); x.shadowBlur = 0; x.strokeStyle = "#e9cfae"; x.lineWidth = 3; x.strokeRect(-58, -40, 116, 80); x.beginPath(); x.moveTo(-58, -40); x.lineTo(0, 8); x.lineTo(58, -40); x.stroke(); x.translate(0, 8); x.fillStyle = c.sealColor || "#ff8fb0"; x.beginPath(); x.arc(0, 0, 17, 0, 7); x.fill(); x.fillStyle = "rgba(255,255,255,.85)"; x.beginPath(); x.arc(0, 0, 6, 0, 7); x.fill(); x.restore(); x.fillStyle = "rgba(255,255,255,.9)"; x.beginPath(); x.ellipse(74, 66, 20, 10, -0.7, 0, 7); x.fill(); })), 0.62, { depth: false, order: 60, parent: letter }); void b; }

  /* 文字、按钮 */
  const ui = o.ui, el = S.el = (cls, h = "", tag = "div") => { const d = document.createElement(tag); d.className = cls; d.innerHTML = h; ui.appendChild(d); return d; };
  const [IA, IB] = c.icons || [ICON.heart, ICON.heart], N = c.of || 3, hud = el("k1-hud " + (c.hud || ""), '<div class="k1-hearts"></div><div class="k1-pips"></div>'), quit = el("k1-quit", "先上岸", "button"); quit.type = "button";
  const cap = el("k1-cap"), big = el("k1-big"), puffN = el("k1-puff"), tip = S.tipEl = el("k1-tip"), flash = el("k1-flash"); let capT = 0, puffT = 0, puffAt = null, tipAt = null;
  S.hearts = 3; S.pips = 0; S.hudOn = false; S.max = 3;
  S.hud = (p = {}) => { const was = S.hearts; Object.assign(S, p); hud.classList.toggle("on", !!S.hudOn); hud.children[0].hidden = !IA; if (IA) hud.children[0].innerHTML = Array.from({ length: S.max }, (_, i) => `<i class="${i < S.hearts ? "on" : ""}">${IA}</i>`).join(""); hud.children[1].innerHTML = Array.from({ length: N }, (_, i) => `<i class="${i < S.pips ? "on" : ""}">${IB}</i>`).join(""); if (p.hearts != null && p.hearts < was) { hud.classList.remove("ouch"); void hud.offsetWidth; hud.classList.add("ouch"); } };
  S.cap = (t, d = 1.8, cls = "") => { cap.textContent = t; cap.className = "k1-cap on " + cls; capT = d; }; S.capOff = () => { cap.className = "k1-cap"; };
  S.puff = (t, at, d = 1.3) => { puffN.textContent = t; puffN.classList.add("on"); puffT = d; if (at) puffAt = at; };
  S.title = (a, b) => { big.innerHTML = `<b>${a}</b><span>${b}</span>`; big.classList.remove("on"); void big.offsetWidth; big.classList.add("on"); };
  S.tip = (cls, at) => { tip.innerHTML = cls ? `<i class="${cls}"></i>` : ""; tip.className = "k1-tip" + (cls ? " on" : ""); tipAt = at || null; };
  S.flash = (k, col = "#fff8ee") => { flash.style.background = col; flash.style.transition = "none"; flash.style.opacity = k; void flash.offsetWidth; flash.style.transition = ""; flash.style.opacity = 0; };
  S.ask = (t, d, yes, no) => new Promise((res) => { const b = el("k1-ask", '<div><h3></h3><p></p><button class="a"></button><button class="b"></button></div>'); b.querySelector("h3").textContent = t; b.querySelector("p").textContent = d; const A = b.querySelector(".a"), B = b.querySelector(".b"); A.textContent = yes; B.textContent = no; const end = (v) => { SND.S.tap(); b.remove(); res(v); }; A.onclick = () => end(true); B.onclick = () => end(false); });
  S.buzz = (n) => { try { navigator.vibrate && navigator.vibrate(n); } catch { /* 不支持 */ } };
  const v3 = V(); S.screen = (p) => { v3.copy(p).project(cam); return [(v3.x * 0.5 + 0.5) * S.W, (0.5 - v3.y * 0.5) * S.H]; };
  const put = (d, [x, y]) => { d.style.transform = `translate(${clamp(x, 60, S.W - 60).toFixed(1)}px,${clamp(y, 90, S.H - 60).toFixed(1)}px) translate(-50%,-50%)`; };
  S.put = put;

  /* 手指：只留一根。taps = 按下过几次，dx/dy = 这一帧挪了多少像素，swipe = 最近一次往下划的时刻 */
  const P = S.ptr = { down: false, id: null, x: 195, y: 500, sx: 0, sy: 0, taps: 0, t: 0, swipe: -9, trail: [] }; S.keys = new Set();
  const free = (e) => e.target.closest && e.target.closest("button,.k1-ask,.kg-say"), loc = (e) => { const b = ui.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const down = (e) => { if (free(e) || (P.down && P.id !== e.pointerId)) return; SND.wake(); [P.x, P.y] = loc(e); P.sx = P.x; P.sy = P.y; P.down = true; P.id = e.pointerId; P.taps++; P.t = 0; P.gone = false; P.trail = []; try { ui.setPointerCapture(e.pointerId); } catch { /* 没有也行 */ } c.onDown && c.onDown(P); };
  const move = (e) => { if (P.down && e.pointerId !== P.id) return; [P.x, P.y] = loc(e); if (!P.down) return; const dx = P.x - P.sx, dy = P.y - P.sy; if (!P.gone && Math.hypot(dx, dy) > 34) { P.gone = true; const a = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]; c.onSwipe && c.onSwipe(a); } const t = performance.now(); P.trail.push([t, P.y]); while (P.trail.length && t - P.trail[0][0] > 140) P.trail.shift(); if (P.y - P.trail[0][1] > 42) P.swipe = S.T; };
  const up = (e) => { if (P.down && e.pointerId === P.id) { P.down = false; P.id = null; if (!P.gone && c.onTap) c.onTap(P); } };
  const kd = (e) => { if (/^Arrow|^Space$| /.test(e.key === " " ? "Space" : e.key) && !free({ target: document.activeElement || document.body })) { const k = e.key === " " ? "Space" : e.key; if (!S.keys.has(k)) { SND.wake(); if (k === "Space") { P.taps++; c.onKeyTap && c.onKeyTap(); } const a = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k]; if (a) { c.onSwipe && c.onSwipe(a); if (k === "ArrowDown") P.swipe = S.T; } } S.keys.add(k); e.preventDefault(); } }, ku = (e) => S.keys.delete(e.key === " " ? "Space" : e.key);
  for (const [n, f] of [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up]]) ui.addEventListener(n, f); addEventListener("keydown", kd); addEventListener("keyup", ku);
  S.held = () => P.down || S.keys.has("Space");
  const ray = new THREE.Raycaster(), pl = new THREE.Plane(), nd = new THREE.Vector2(), hit = V();
  S.onPlane = (x, y, n = V(0, 0, 1), d = 0) => { nd.set(x / S.W * 2 - 1, 1 - y / S.H * 2); ray.setFromCamera(nd, cam); pl.set(n, -d); return ray.ray.intersectPlane(pl, hit); };

  /* 剧本：生成器，一步 = 1/120 秒 */
  let ts = 1, tsTo = 1, hold = 0; S.shake = 0;
  S.slow = (k, d) => { ts = tsTo = k; hold = d; };
  S.wait = function* (s) { for (let t = 0; t < s; t += FIX) yield; };
  S.till = function* (f, max = 1e9) { for (let t = 0; t < max && !f(); t += FIX) yield; };
  S.over01 = function* (s, f) { for (let t = 0; t < s; t += FIX) { f(t / s); yield; } f(1); };
  S.promise = function* (p) { let r, d = false; p.then((v) => { r = v; d = true; }, () => { d = true; }); yield* S.till(() => d); return r; };
  S.talk = function* (lines) { if (lines && lines.length) yield* S.promise(o.say(lines)); };
  S.lose = function* () { S.assist = Math.min(4, S.assist + 1); o.onTry && o.onTry(); S.capOff(); const [a, b] = o.lose || ["歇口气", "再来一次？"]; return yield* S.promise(S.auto ? Promise.resolve(true) : S.ask(a, b, "再来一次", "先上岸")); };
  // 从 p（世界坐标）吐出一个大泡泡，里面是信；点开就结束
  S.giveLetter = function* (p) { S.hud({ hudOn: false }); quit.style.display = "none"; cam.updateMatrixWorld(); const a = cam.worldToLocal(p.clone()); a.multiplyScalar(-5 / a.z); letter.visible = true; SND.S.bubble(1); const k5 = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * 5 / 1.62; yield* S.over01(1.5, (u) => { const q = ss(0, 1, u); letter.position.set(lerp(a.x, 0, q), lerp(a.y, 0.02 * k5, q) + Math.sin(q * 3.1) * 0.12 * k5, -5); letter.scale.setScalar((0.2 + 1.05 * q) * k5); });
    S.cap("点一下泡泡", 99); const n = P.taps; for (let t = 0; P.taps === n; t += FIX) { letter.position.y = (0.02 + Math.sin(t * 2) * 0.03) * k5; if (S.auto && t > 0.6) break; yield; } S.capOff(); letter.visible = false; SND.S.cork(); S.flash(0.5); yield* S.wait(0.7); };
  S.finish = (r) => { if (S.over) return; S.over = true; o.onEnd(r); };
  let script = null, paused = false, amb = null; S.run = (g) => { script = g; };
  quit.onclick = async () => { if (S.over || quit.busy) return; quit.busy = true; paused = true; const y = await S.ask("先上岸吗？", "它会在这里等着，随时可以再来。", "先上岸", "继续"); paused = false; quit.busy = false; if (y) S.finish({ win: false }); };
  S.amb = (q) => amb && amb.set(q);

  /* 每帧 */
  let acc = 0;
  function sim() { S.T += FIX; P.t += FIX; if (!S.over && script) script.next(); c.step && c.step(FIX); }
  function step(dt) { if (paused) return; if (hold > 0) { hold -= dt; if (hold <= 0) tsTo = 1; } else ts += (tsTo - ts) * (1 - Math.exp(-dt * 9)); acc += Math.min(dt, 0.05) * ts; while (acc >= FIX) { acc -= FIX; sim(); } }
  function visuals(dt) {
    const g = dt * ts; U.t.value += g; resize(); S.camAt && S.camAt(dt); c.view && c.view(g, dt); parts.step(g); S.shake *= Math.exp(-dt * 7); if (!calm && S.shake > 0.01) { cam.position.x += Math.sin(S.T * 70) * 0.03 * S.shake * K; cam.position.y += Math.cos(S.T * 57) * 0.03 * S.shake * K; }
    if (capT > 0 && (capT -= dt) <= 0) cap.classList.remove("on"); if (puffT > 0) { if (puffAt) put(puffN, S.screen(puffAt)); if ((puffT -= dt) <= 0) puffN.classList.remove("on"); } if (tipAt) put(tip, S.screen(tipAt));
  }
  const size = new THREE.Vector2();
  function resize() { const s = R.getSize(size); if (s.x === S.W && s.y === S.H && rt.width > 4) return; S.W = s.x || 1; S.H = s.y || 1; cam.aspect = S.W / S.H; S.HH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * (c.z || 6.5); S.hw = S.HH * cam.aspect; U.asp.value = cam.aspect; const k = Math.min(1, (c.bgH || 620) / S.H); rt.setSize(Math.max(2, S.W * k | 0), Math.max(2, S.H * k | 0)); c.fit && c.fit(S); cam.updateProjectionMatrix(); parts.m.uniforms.px.value = S.H * R.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))); }
  function draw() { resize(); const e = R.toneMappingExposure, ac = R.autoClear; R.toneMappingExposure = R.toneMapping === THREE.NeutralToneMapping ? 1 : -1; R.autoClear = true; R.setRenderTarget(rt); R.render(bgScene, cam); R.setRenderTarget(null); R.render(scene, cam); R.toneMappingExposure = e; R.autoClear = ac; }
  S.ready = resize;
  S.api = { frame(dt) { step(dt); visuals(dt); draw(); }, warm: async () => { visuals(0.001); try { await R.compileAsync(scene, cam); } catch { /* 第一帧再编 */ } }, start() { amb = SND.ambience(c.amb || {}); c.start && c.start(); },
    dispose() { S.over = true; for (const q of undo) { q.transparent = false; q.needsUpdate = true; } amb && amb.stop(); c.stop && c.stop(); removeEventListener("keydown", kd); removeEventListener("keyup", ku); for (const [n, f] of [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up]]) ui.removeEventListener(n, f); if (S.heroRoot) S.heroRoot.removeFromParent(); scene.traverse((m) => { if (m.isInstancedMesh) m.dispose(); if (m.geometry) m.geometry.dispose(); if (m.material) for (const q of [m.material].flat()) q.dispose(); }); for (const x of trash) x.dispose && x.dispose(); ui.replaceChildren(); },
    test: { S, sim, step, visuals, draw } };
  S.expose = (q) => Object.defineProperties(S.api.test, Object.getOwnPropertyDescriptors(q)); // 本地测试要看的东西
  return S;
}
// 阻尼逼近
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const angTo = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
