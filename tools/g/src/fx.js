// 天空、海、雪、烟花、孔明灯、玻璃球。都是代码拼的，没有贴图文件。
import * as THREE from "three";
const TAU = Math.PI * 2, rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export { TAU, rnd };
export const NOISE = `float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float ns(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x), mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x), f.y); }`;

const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
export const dotTex = canvasTex(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "#fff"); g.addColorStop(0.3, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
export const heartTex = canvasTex(96, 96, (x) => { x.translate(48, 52); x.scale(2.5, 2.5); x.fillStyle = "#ff6f91"; x.beginPath(); x.moveTo(0, 12); x.bezierCurveTo(-24, -4, -11, -21, 0, -9); x.bezierCurveTo(11, -21, 24, -4, 0, 12); x.fill(); x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.ellipse(-7, -7, 3, 2, -0.7, 0, 7); x.fill(); });
export const zTex = canvasTex(64, 64, (x) => { x.font = "800 52px ui-rounded, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#dfe6ff"; x.fillText("z", 32, 30); });
export const pawTex = canvasTex(96, 96, (x) => { x.fillStyle = "#fff"; const e = (a, b, r, s, t) => { x.beginPath(); x.ellipse(a, b, r, s, t, 0, 7); x.fill(); }; e(48, 62, 20, 16, 0); e(22, 42, 8, 11, -0.4); e(39, 27, 8, 12, -0.1); e(58, 27, 8, 12, 0.1); e(75, 42, 8, 11, 0.4); });
export const glow = (color, size, opacity = 0.6) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(size); return s; };

// 礼物纸：深红底，细细的金色猫爪和小点
export const wrapTex = () => { const t = canvasTex(256, 256, (x) => { const g = x.createLinearGradient(0, 0, 256, 256); g.addColorStop(0, "#c02748"); g.addColorStop(1, "#98183a"); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const paw = (cx, cy, k, a) => { x.save(); x.translate(cx, cy); x.rotate(a); x.scale(k, k); x.fillStyle = "#f0c274"; for (const [a_, b, r, s, q] of [[0, 14, 20, 16, 0], [-26, -6, 8, 11, -0.4], [-9, -21, 8, 12, -0.1], [10, -21, 8, 12, 0.1], [27, -6, 8, 11, 0.4]]) { x.beginPath(); x.ellipse(a_, b, r, s, q, 0, 7); x.fill(); } x.restore(); };
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const cx = 32 + i * 64, cy = 32 + j * 64; if ((i + j) % 2) { x.fillStyle = "#f0c274"; x.beginPath(); x.arc(cx, cy, 3.4, 0, 7); x.fill(); } else paw(cx, cy, 0.36, (i * 3 + j) % 3 * 0.35 - 0.35); } }); t.anisotropy = 4; return t; };
// 一圈柔柔的光芒
export const rayTex = canvasTex(256, 256, (x) => { x.translate(128, 128); x.globalCompositeOperation = "lighter"; for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU + Math.sin(i * 7.3) * 0.1, w = 0.035 + 0.06 * Math.abs(Math.sin(i * 3.7)), g = x.createRadialGradient(0, 0, 8, 0, 0, 126); g.addColorStop(0, "rgba(255,255,255,.34)"); g.addColorStop(0.5, "rgba(255,255,255,.1)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; for (const k of [1, 0.6, 0.3]) { x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 126, a - w * k, a + w * k); x.fill(); } } });

/* ------------------------------------------------ 金粉：从礼物里绕着圈飘上去；散景：贴着镜头的大颗虚化雪花 */
export function makeDust(N) {
  const k = []; for (let i = 0; i < N; i++) k.push(rnd(), rnd(), rnd(0.5, 1), rnd()); const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(N * 3), 3)); geo.setAttribute("k", new THREE.Float32BufferAttribute(k, 4));
  const u = { uT: { value: 0 }, uP: { value: 1 }, uA: { value: 1 } }, m = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec4 k; uniform float uT, uP; varying float a; void main(){ float q = fract(k.x + uT*.075*(.8+.4*k.z)), arm = step(.5,k.y)*3.14159; float ang = q*9.5 + arm + uT*.25 + (k.w-.5)*.55, r = mix(.52,.16,smoothstep(0.,.25,q)) + .62*smoothstep(.15,1.,q) + (k.w-.5)*.12;
  if (k.z > .88) { ang = k.y*6.283 + uT*.2; r = .5 + k.w*.9; } vec3 p = vec3(cos(ang)*r, .42 + q*2.5, sin(ang)*r*.75); vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; a = smoothstep(0.,.08,q)*smoothstep(1.,.55,q)*(.45+.55*sin(uT*(3.+k.w*5.)+k.y*50.)); gl_PointSize = clamp(uP*(k.w*k.w*26.+9.)*3./-mv.z, 1.5, 20.); }`,
    fragmentShader: "varying float a; uniform float uA; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(mix(vec3(1.,.72,.34), vec3(1.,.95,.8), smoothstep(.6,0.,d)), smoothstep(1.,.0,d)*max(a,0.)*uA); }" })); m.frustumCulled = false; m.renderOrder = 6; return { m, u };
}
export function makeBokeh(N) {
  const p = [], k = []; for (let i = 0; i < N; i++) { p.push(rnd(-1, 1), rnd(), rnd()); k.push(rnd(0.4, 1), rnd()); } const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute("k", new THREE.Float32BufferAttribute(k, 2));
  const u = { uT: { value: 0 }, uP: { value: 1 }, uA: { value: 1 } }, m = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, depthTest: false, toneMapped: false,
    vertexShader: "attribute vec2 k; uniform float uT, uP; varying float a; void main(){ float y = fract(position.y - uT*.028*(.6+k.x)); vec4 c = vec4(position.x*1.05 + sin(uT*.22+k.y*30.)*.12, y*2.3-1.15, 0., 1.); gl_Position = c; gl_PointSize = uP*(10.+34.*k.x*k.x); a = (.10+.16*k.y)*smoothstep(0.,.2,y)*smoothstep(1.05,.45,y); }",
    fragmentShader: "varying float a; uniform float uA; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(1.,.93,.90, smoothstep(1.,.55,d)*(.65+.35*smoothstep(.4,.9,d))*a*uA); }" })); m.frustumCulled = false; m.renderOrder = 20; return { m, u };
}

/* ------------------------------------------------ 天空 + 星星 */
export function makeSky() {
  const g = new THREE.Group();
  const u = { uT: { value: 0 }, uRoom: { value: 0 }, uFlash: { value: new THREE.Color(0) }, uDawn: { value: 0 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(70, 32, 20), new THREE.ShaderMaterial({
    uniforms: u, side: THREE.BackSide, depthWrite: false, toneMapped: false,
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: NOISE + `varying vec3 d; uniform float uT, uRoom, uDawn; uniform vec3 uFlash;
void main(){ vec3 n = normalize(d); float y = n.y;
  vec3 c = mix(vec3(.50,.30,.47), vec3(.27,.20,.44), smoothstep(-.02,.14,y));
  c = mix(c, vec3(.10,.11,.32), smoothstep(.1,.42,y)); c = mix(c, vec3(.045,.06,.2), smoothstep(.4,.95,y));
  c += vec3(.42,.17,.10) * exp(-pow(abs(y-.01)*11.,1.3)) * .55;
  float a = atan(n.x, -n.z);
  float band = ns(vec2(a*3.+uT*.03, 1.)) * .22 + .34, cur = exp(-pow((y-band)*7.,2.)) * (.35+.65*ns(vec2(a*16.+uT*.12, y*2.)));
  c += mix(vec3(.05,.34,.34), vec3(.30,.16,.46), smoothstep(.2,.55,y)) * cur * .55 * smoothstep(1.9,.4,abs(a));
  if (uDawn > 0.) { vec3 m = mix(vec3(.96,.68,.50), vec3(.88,.62,.64), smoothstep(.0,.2,y)); m = mix(m, vec3(.46,.54,.82), smoothstep(.12,.7,y)); m += vec3(.30,.20,.08) * exp(-length(vec2(a*.9, (y-.03)*2.2))*2.6); c = mix(c, m, smoothstep(0., 1., uDawn*1.5 - y*.5)); } // 天亮：从海平线往上漫
  c += uFlash * smoothstep(-.1,.5,y) * .22;
  vec3 room = mix(vec3(.17,.085,.10), vec3(.085,.05,.10), smoothstep(-.35,.5,y));
  for (int i=0;i<16;i++){ float f=float(i); vec2 p = vec2(h1(vec2(f,3.))*3.-1.5, h1(vec2(f,7.))*1.1-.3); float r=.05+.07*h1(vec2(f,9.));
    float q = length(vec2(a,y)-p); vec3 w = mix(vec3(1.,.66,.34), vec3(1.,.42,.5), h1(vec2(f,5.))); room += w * smoothstep(r,r*.72,q) * (.13+.07*sin(uT*.6+f*2.)); }
  gl_FragColor = vec4(mix(c, room, uRoom) + (h1(gl_FragCoord.xy)-.5)/255.*1.5, 1.); }` }));
  dome.renderOrder = -10; g.add(dome);
  const N = 520, p = [], k = [];
  for (let i = 0; i < N; i++) { const a = rnd(TAU), y = Math.pow(Math.random(), 0.8) * 0.95 + 0.05, r = Math.sqrt(1 - y * y); p.push(Math.cos(a) * r * 66, y * 66, Math.sin(a) * r * 66); k.push(rnd(), Math.pow(Math.random(), 4) * 2.4 + 0.9); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute("k", new THREE.Float32BufferAttribute(k, 2));
  const su = { uT: u.uT, uRoom: u.uRoom, uDawn: u.uDawn, uP: { value: 1 } };
  const stars = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: su, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending,
    vertexShader: "attribute vec2 k; uniform float uT, uP; varying float a; void main(){ a = .45 + .55*sin(uT*(.6+k.x*2.)+k.x*40.); gl_PointSize = k.y*uP*1.7; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: "varying float a; uniform float uRoom, uDawn; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(vec3(1.,.95,.88), smoothstep(1.,.1,d)*a*(1.-uRoom)*(1.-uDawn)); }" }));
  stars.renderOrder = -9; stars.frustumCulled = false; g.add(stars);
  const moon = new THREE.Group(), disc = new THREE.Mesh(new THREE.CircleGeometry(2.1, 40), new THREE.MeshBasicMaterial({ color: 0xfff3d6, toneMapped: false, transparent: true, depthWrite: false }));
  const halo = glow(0xffe2b0, 15, 0.42); disc.renderOrder = -8; halo.renderOrder = -8; moon.add(halo, disc); moon.position.set(-17, 27, -52); moon.lookAt(0, 0, 0); g.add(moon);
  return { g, u, su, moon, update(t) { u.uT.value = t; const r = (1 - u.uRoom.value) * (1 - u.uDawn.value); disc.material.opacity = r; halo.material.opacity = 0.42 * r; u.uFlash.value.multiplyScalar(0.94); } };
}

/* ------------------------------------------------ 海：isles = [{x, z, shoreR}]，岸边一圈白沫；uR 把海切成一块圆（玻璃球用） */
export function makeSea(y, isles) {
  const W = 256, data = new Uint8Array(W * 4 * isles.length);
  isles.forEach((s, j) => { for (let i = 0; i < W; i++) { const v = Math.round(s.shoreR((i / W) * TAU) / 8 * 255); data.set([v, v, v, 255], (j * W + i) * 4); } });
  const tex = new THREE.DataTexture(data, W, isles.length); tex.wrapS = THREE.RepeatWrapping; tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const u = { uT: { value: 0 }, uR: { value: 200 }, tS: { value: tex }, uDawn: { value: 0 }, uF: { value: new THREE.Color(0) } };
  const m = new THREE.Mesh(new THREE.CircleGeometry(68, 64), new THREE.ShaderMaterial({ uniforms: u, toneMapped: false, transparent: true,
    vertexShader: "varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",
    fragmentShader: NOISE + `varying vec3 w; uniform float uT, uR, uDawn; uniform sampler2D tS; uniform vec3 uF;
float foam(vec2 c, float row){ vec2 d = w.xz - c; float r = length(d); if (r > 9.) return 0.; float a = atan(d.y, d.x) / ${TAU.toFixed(5)};
  float q = r - texture2D(tS, vec2(a, row)).r * 8.; float n = ns(w.xz*3.+uT*.25)*.35;
  float e = smoothstep(.30,.0,abs(q-.10+n*.4)) * .85; float f = fract(q*.9 - uT*.16); return max(e, smoothstep(.13,0.,abs(f-.5)) * smoothstep(1.5,.15,q) * step(0.,q) * (.25+n)); }
void main(){ float D = length(w.xz); if (D > uR) discard; vec3 V = normalize(cameraPosition - w);
  vec2 p = w.xz; float far = length(cameraPosition.xz - p);
  float n1 = ns(p*vec2(.9,1.7)+vec2(uT*.3,uT*.2)), n2 = ns(p*vec2(2.1,4.)-vec2(uT*.4,-uT*.25));
  float fr = pow(1.-max(V.y,0.),4.);
  vec3 c = mix(vec3(.045,.085,.23), vec3(.30,.20,.42), clamp(fr*1.05,0.,1.)); c += (n1-.5)*.045;
  float sp = smoothstep(.72,.95,n1*.55+n2*.55); c += vec3(.42,.46,.72)*sp*.34*smoothstep(46.,6.,far);
  vec2 md = normalize(vec2(-17.,-52.)); vec2 v2 = normalize(p - cameraPosition.xz); float col = pow(max(dot(md,v2),0.), 260.);
  c += vec3(1.,.82,.55) * col * (.12 + .75*smoothstep(.5,.85,n2)) * .75;
  c = mix(c, mix(vec3(.34,.46,.66), vec3(.86,.62,.58), clamp(fr*1.3,0.,1.)) + sp*.26 + (n1-.5)*.06, uDawn);
  c += uF * (.10+.35*sp);
  float fo = ${isles.map((s, j) => `foam(vec2(${s.x.toFixed(2)},${s.z.toFixed(2)}), ${((j + 0.5) / isles.length).toFixed(3)})`).reduce((a, b) => `max(${a}, ${b})`)};
  c = mix(c, vec3(.72,.80,.97), clamp(fo,0.,1.)*.75);
  c = mix(c, vec3(.60,.34,.50), (.35*smoothstep(10.,34.,far) + .65*smoothstep(28.,64.,far)) * step(60., uR) * (1.-uDawn)); c = mix(c, mix(vec3(.708,.384,.521), vec3(.97,.70,.53), uDawn), smoothstep(44.,66.,far) * step(60., uR));
  gl_FragColor = vec4(c, 1.); }` }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.renderOrder = -5;
  return { m, u, update(t) { u.uT.value = t; u.uF.value.multiplyScalar(0.94); } };
}

/* ------------------------------------------------ 雪：平时在镜头前的一个方盒里循环落；ball > 0 时在球里打转 */
export function makeSnow(N = 420) {
  const p = [], k = []; for (let i = 0; i < N; i++) { p.push(rnd(), rnd(), rnd()); k.push(rnd(0.5, 1), rnd()); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute("k", new THREE.Float32BufferAttribute(k, 2));
  const u = { uT: { value: 0 }, uP: { value: 1 }, uC: { value: new THREE.Vector3() }, uBall: { value: 0 }, uA: { value: 0.8 }, uS: { value: 0 } };
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, toneMapped: false,
    vertexShader: `attribute vec2 k; uniform float uT, uP, uBall, uS; uniform vec3 uC; varying float a;
void main(){ vec3 p = position; float s = uT*.045*k.x; 
  vec3 q = fract(vec3(p.x + sin(uT*.35+k.y*40.)*.014, p.y - s*1.2, p.z)) - .5; vec3 w = uC + q * vec3(20.,13.,20.);
  if (uBall > 0.) { float h = fract(p.y - uT*.05*k.x + uS*.35*(k.y-.35)), ang = p.x*6.283 + uT*.25*(k.y-.3) + uS*(.6+k.y); float y = (1.-h*2.); float r = sqrt(max(0.,1.-y*y))*sqrt(p.z); vec3 b = vec3(cos(ang)*r, -y, sin(ang)*r)*uBall + vec3(0.,1.1,0.); w = b; if (b.y < -.8) w.y = -99.; }
  vec4 mv = viewMatrix * vec4(w,1.); gl_Position = projectionMatrix * mv; gl_PointSize = min(uP*k.x*34./-mv.z, 9.*uP); a = smoothstep(.6,3.,-mv.z); }`,
    fragmentShader: "varying float a; uniform float uA; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(.95,.97,1., smoothstep(1.,.25,d)*a*uA); }" }));
  m.frustumCulled = false; m.renderOrder = 6;
  return { m, u };
}

/* ------------------------------------------------ 烟花：一次写一批粒子，飞行全在着色器里算 */
export function makeFireworks(CAP = 9000) {
  const mk = (n) => new THREE.BufferAttribute(new Float32Array(CAP * n), n);
  const geo = new THREE.BufferGeometry(), A = { position: mk(3), vel: mk(3), col: mk(3), k: mk(4) }; // k = 出生时刻, 寿命, 大小, 重力
  for (const n in A) { A[n].setUsage(THREE.DynamicDrawUsage); geo.setAttribute(n, A[n]); }
  const u = { uT: { value: 0 }, uP: { value: 1 } };
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 vel, col; attribute vec4 k; uniform float uT, uP; varying vec3 c; varying float a;
void main(){ float t = uT - k.x, q = t / k.y; if (t < 0. || q > 1.) { gl_Position = vec4(9.,9.,9.,1.); gl_PointSize = 0.; return; }
  vec3 p = position + vel * (1.-exp(-2.4*t))/2.4; p.y -= k.w*t*t;
  float tw = q > .55 ? .55+.45*sin(t*34.+k.z*90.) : 1.; a = (1.-smoothstep(.5,1.,q)) * tw; c = mix(vec3(1.,.97,.88), col, smoothstep(0.,.22,q));
  vec4 mv = viewMatrix * vec4(p,1.); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(uP*k.z*150./-mv.z*(1.-.4*q), 2., 34.); }`,
    fragmentShader: "varying vec3 c; varying float a; void main(){ float d = length(gl_PointCoord-.5)*2.; float g = smoothstep(1.,0.,d); gl_FragColor = vec4(c*(g*g*1.2+smoothstep(.45,.0,d)), min(1.,a*g*1.5)); }" }));
  m.frustumCulled = false; m.renderOrder = 5;
  let at = 0; const C = new THREE.Color(), lit = new Set();
  const PALS = [[0xffd27a, 0xff9d5c], [0xff8fb1, 0xffd0dc], [0x8fd3ff, 0xd9f1ff], [0xc9a7ff, 0xffb3ec], [0x9df0c8, 0xfff2a8]];
  const put = (o, v, hex, t0, life, size, grav) => { const i = at; at = (at + 1) % CAP; C.set(hex); A.position.setXYZ(i, o.x, o.y, o.z); A.vel.setXYZ(i, v[0], v[1], v[2]); A.col.setXYZ(i, C.r, C.g, C.b); A.k.setXYZW(i, t0, life, size, grav); };
  const done = () => { for (const n in A) A[n].needsUpdate = true; };
  function rocket(o, t0, from) { for (let i = 0; i < 18; i++) { const q = i / 18, x = from.x + (o.x - from.x) * q, z = from.z + (o.z - from.z) * q, y = from.y + (o.y - from.y) * (1 - (1 - q) ** 2); put({ x: x + rnd(-0.03, 0.03), y, z }, [0, -0.2, 0], 0xffd9a0, t0 + q * 0.75, 0.5, 0.9, 0.05); } return t0 + 0.75; }
  return { m, u, lit, PALS,
    burst(o, t, { n = 130, r = 3, pal = PALS[Math.floor(rnd(PALS.length))], from = null, size = 1.5 } = {}) {
      const t0 = from ? rocket(o, t, from) : t, ring = Math.random() < 0.22, tx = rnd(-0.9, 0.9);
      for (let i = 0; i < n; i++) { const y = ring ? rnd(-0.12, 0.12) : rnd(-1, 1), a = rnd(TAU), q = Math.sqrt(1 - y * y), s = r * 2.4 * (ring ? 1 : Math.random() < 0.3 ? rnd(0.3, 0.7) : rnd(0.88, 1.02)); const v = [Math.cos(a) * q * s, y * s + (ring ? Math.sin(a) * q * s * 0.75 + Math.cos(a) * tx * s * 0.5 : 0), Math.sin(a) * q * s], life = rnd(1.5, 2.4), z = size * rnd(0.85, 1.2), c = pal[i % 4 ? 0 : 1];
        for (let j = 0; j < 4; j++) put(o, v, c, t0 + j * 0.055, life - j * 0.1, z * (1 - j * 0.2), 0.3); } // 每颗后面拖三个小的，看起来是一道光
      lit.add({ t: t0, c: pal[0] }); done();
    },
    // 拼字 / 拼形状：点从中心飞到 pts（相对 o 的偏移）
    shape(o, pts, t, { hex = 0xffd27a, hex2 = 0xffb0c8, life = 3.6, size = 1.25, from = null } = {}) {
      const t0 = from ? rocket(o, t, from) : t;
      for (const p of pts) put(o, [p[0] * 2.4, p[1] * 2.4 + 0.05, (p[2] || 0) * 2.4], Math.random() < 0.72 ? hex : hex2, t0 + rnd(0.08), life * rnd(0.85, 1.05), size * rnd(0.85, 1.25), 0.02);
      lit.add({ t: t0, c: hex }); done();
    },
    update(t, onLit) { u.uT.value = t; for (const l of lit) if (t >= l.t) { lit.delete(l); onLit(C.set(l.c)); } } };
}
export function textPoints(str, width, n = 900) {
  const c = document.createElement("canvas"); c.width = 420; c.height = 130; const x = c.getContext("2d", { willReadFrequently: true });
  x.font = "800 128px ui-rounded, 'Arial Rounded MT Bold', system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(str, 210, 70, 400);
  const d = x.getImageData(0, 0, 420, 130).data, all = []; for (let j = 0; j < 130; j += 3) for (let i = 0; i < 420; i += 3) if (d[(j * 420 + i) * 4 + 3] > 120) all.push([(i - 210) / 420 * width, (65 - j) / 420 * width, rnd(-0.1, 0.1)]);
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rnd(i + 1)); [all[i], all[j]] = [all[j], all[i]]; } return all.slice(0, n);
}
export const heartPoints = (w, n = 260) => Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU, k = (w / 34) * (i % 5 ? 1 : rnd(0.3, 0.9)); return [16 * Math.sin(a) ** 3 * k, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * k + 0.1 * w, 0]; });

/* ------------------------------------------------ 孔明灯 */
export function makeLanterns(parent, max = 26) {
  const pts = [[0.001, 0.52], [0.13, 0.5], [0.21, 0.42], [0.225, 0.3], [0.19, 0.14], [0.145, 0]].map(([a, b]) => new THREE.Vector2(a, b));
  const geo = new THREE.LatheGeometry(pts, 14), P = geo.attributes.position, col = [], A = new THREE.Color(0xffc56e), B = new THREE.Color(0xe8542f), c = new THREE.Color();
  for (let i = 0; i < P.count; i++) { c.copy(A).lerp(B, Math.min(1, P.getY(i) / 0.5)); col.push(c.r, c.g, c.b); } geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false }), list = [];
  return { list, launch(from, t, settled = false, home = null) {
    if (list.length >= max) { const old = list.shift(); parent.remove(old.g); }
    const g = new THREE.Group(), halo = glow(0xff9a4a, 1.7, 0.5); halo.position.y = 0.2; g.add(new THREE.Mesh(geo, mat), halo); parent.add(g);
    const i = list.length, to = home || new THREE.Vector3(((i * 0.618) % 1 - 0.5) * 9 + rnd(-0.4, 0.4), 4.6 + ((i * 0.37) % 1) * 4.6, -4.5 - ((i * 0.53) % 1) * 7);
    list.push({ g, from: from.clone(), to, t: settled ? t - 99 : t, ph: rnd(9), rise: rnd(7, 9) });
  }, update(t) { for (const l of list) { const q = Math.min(1, (t - l.t) / l.rise), e = 1 - (1 - q) ** 2.2, s = Math.min(1, (t - l.t) * 1.6); l.g.scale.setScalar(s * 0.95);
    l.g.position.set(l.from.x + (l.to.x - l.from.x) * e * e + Math.sin(t * 0.35 + l.ph) * 0.35 * e, l.from.y + (l.to.y - l.from.y) * e + Math.sin(t * 0.5 + l.ph) * 0.12, l.from.z + (l.to.z - l.from.z) * e * e); l.g.rotation.z = Math.sin(t * 0.7 + l.ph) * 0.07; } } };
}

/* ------------------------------------------------ 玻璃 */
export const glassMat = (k = 1) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { uA: { value: k } },
  vertexShader: "varying vec3 n, v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",
  fragmentShader: `varying vec3 n, v; uniform float uA; void main(){ vec3 N = normalize(n); float f = pow(1.-abs(dot(N,normalize(v))), 2.6);
  float s = smoothstep(.965,.99,dot(N, normalize(vec3(-.55,.62,.56)))) + .5*smoothstep(.982,.995,dot(N, normalize(vec3(-.33,.79,.52)))) + .35*smoothstep(.05,.0,abs(length(N.xy-vec2(.1,-.05))-.86))*smoothstep(.1,.7,N.x-N.y*.3);
  gl_FragColor = vec4(mix(vec3(.62,.74,1.), vec3(1.), clamp(s,0.,1.)), clamp(f*.62+s*.6+.02,0.,1.)*uA); }` });
