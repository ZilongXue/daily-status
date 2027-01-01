// 雪夜小岛：小猫在家，小恐龙在海那边；信读到哪一段，他们就演到哪一段。
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { loadChars, tickChars } from "../../../site/chars3d.js";
import { buildKitten } from "../../../site/her3d.js";
import { buildDino } from "../../../site/dino3d.js";
import { attachOutfit } from "../../../site/outfit3d.js";
import { loadModels } from "../../../site/models3d.js";
import { makeIsland, SEA_Y } from "../../../site/world3d.js";
import { buildBoat } from "../../../site/critters3d.js";
import { softGradient, installTone, createBloom } from "../../../site/look3d.js";
import { makeSky, makeSea, makeSnow, makeFireworks, makeLanterns, textPoints, heartPoints, glassMat, glow, heartTex, zTex, dotTex, pawTex, wrapTex, rayTex, makeDust, makeBokeh, NOISE, rnd, TAU } from "./fx.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), lerp = (a, b, k) => a + (b - a) * k, clamp01 = (x) => Math.min(1, Math.max(0, x)), ease = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const lerpA = (a, b, k) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + d * k; };

export async function createStage(canvas, { reduced = false, ver = "" } = {}) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance", stencil: true });
  R.debug.checkShaderErrors = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  installTone(R); R.toneMappingExposure = 0.86; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  let dpr = Math.min(devicePixelRatio || 1, 2);
  const bloom = createBloom(R), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 160);
  const grad = softGradient(); grad.image.data.forEach((v, i, a) => { a[i] = Math.round(70 + v * 185 / 255); });
  const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: grad, ...extra }), outlined = (m) => m, deps = { toon, outlined };

  /* ---------------- 光 */
  const hemi = new THREE.HemisphereLight(0x5f70d8, 0x3a2c5c, 0.72), moonL = new THREE.DirectionalLight(0x93a8ff, 1.15), key = new THREE.DirectionalLight(0xffb98a, 0.62), fw = new THREE.DirectionalLight(0xffffff, 0);
  moonL.position.set(-7, 11, 4); moonL.castShadow = true; moonL.shadow.mapSize.set(1024, 1024); moonL.shadow.normalBias = 0.03; moonL.shadow.radius = 5;
  Object.assign(moonL.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 }); key.position.set(4, 3.2, 8); fw.position.set(0, 9, 3);
  scene.add(hemi, moonL, key, fw);

  /* ---------------- 场景 */
  const sky = makeSky(), snow = makeSnow(reduced ? 160 : 420), F = makeFireworks(); scene.add(sky.g, snow.m, F.m);
  const world = new THREE.Group(); scene.add(world);
  // 朝上的面落一层雪
  const snowy = (m, amt = 1) => { m.onBeforeCompile = (sh) => {
    sh.vertexShader = "varying vec3 vWN; varying vec3 vWP;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvWN = normalize(mat3(modelMatrix) * objectNormal); vWP = (modelMatrix * vec4(transformed, 1.)).xyz;");
    sh.fragmentShader = "varying vec3 vWN; varying vec3 vWP;\n" + sh.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
{ float n = sin(vWP.x*9.+vWP.y*5.)*sin(vWP.z*8.-vWP.x*3.)*.10; float s = smoothstep(.42,.66,normalize(vWN).y+n) * ${amt.toFixed(2)}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.60,.67,.90), s); }`); };
    m.customProgramCacheKey = () => "snowy" + amt; return m; };
  const HIS = V(10.5, 0, -19);
  const CUT = { value: 99 }, SNT = { value: 0 };
  const isle = (o) => { const I = makeIsland(o), c = I.geo.attributes.color, sn = I.geo.attributes.snowable, p = I.geo.attributes.position, w = new THREE.Color(0xb9c4e6), x = new THREE.Color();
    for (let i = 0; i < c.count; i++) { x.fromBufferAttribute(c, i); const y = p.getY(i); x.lerp(w, Math.max(sn.getX(i) * 0.94, y > SEA_Y + 0.12 ? 0.72 : 0)); c.setXYZ(i, x.r, x.g, x.b); }
    const mt = toon(0xffffff, { vertexColors: true }); mt.onBeforeCompile = (sh) => { sh.uniforms.uCut = CUT; // 进玻璃球时切掉球外面的海底
      sh.uniforms.uT = SNT; sh.vertexShader = "varying float vR; varying vec3 vP; varying vec3 vMv;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvR = length(transformed.xz); vP = transformed; vMv = (modelViewMatrix * vec4(transformed, 1.)).xyz;");
      // 雪面：大块起伏的明暗 + 细雪粒，走动时会一闪一闪
      sh.fragmentShader = NOISE + "varying float vR; varying vec3 vP; varying vec3 vMv; uniform float uCut, uT;\n" + sh.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
if (vR > uCut) discard; float snw = smoothstep(${(SEA_Y + 0.14).toFixed(2)}, ${(SEA_Y + 0.3).toFixed(2)}, vP.y);
{ float e = .12; vec2 q = vP.xz * vec2(.9, 1.5) + 7.; float h0 = ns(q) + .5*ns(q*2.3), hx = ns(q+vec2(e,0.)) + .5*ns((q+vec2(e,0.))*2.3), hz = ns(q+vec2(0.,e)) + .5*ns((q+vec2(0.,e))*2.3);
  float sh = dot(vec2(h0-hx, h0-hz)/e, normalize(vec2(-.8,.55))); diffuseColor.rgb *= 1. + snw * clamp(sh*.30, -.24, .24); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(.86,.90,1.10), snw*smoothstep(.5,1.2,h0)*.5); }`)
        .replace("#include <opaque_fragment>", `{ vec2 g = vP.xz*34.; vec2 id = floor(g); float k = h1(id); vec2 o = vec2(h1(id+3.1), h1(id+9.7))*.6+.2; float tw = pow(.5+.5*sin(uT*(.5+k*1.6) + k*90. + dot(normalize(vMv), vec3(40.,60.,20.))), 14.); outgoingLight += snw * step(.90, k) * smoothstep(.22, .0, length(fract(g)-o)) * tw * vec3(1.5,1.45,1.6) * smoothstep(16.,5.,-vMv.z); }\n#include <opaque_fragment>`); };
    const m = new THREE.Mesh(I.geo, mt); m.receiveShadow = true; I.m = m; return I; };
  const home = isle({ R0: 3.95, seed: 3, wob: 0.06, slope: [0.95, 0.4], beach: [0.45, 0.2], rMax: 7.4, segs: 120 }), far = isle({ R0: 1.7, seed: 8, wob: 0.12, slope: [0.9, 0.4], beach: [0.5, 0.2], rMax: 5, segs: 80 });
  far.m.position.copy(HIS); world.add(home.m, far.m);
  const sea = makeSea(SEA_Y, [{ x: 0, z: 0, shoreR: home.shoreR }, { x: HIS.x, z: HIS.z, shoreR: far.shoreR }]); world.add(sea.m);
  const ground = (x, z) => home.height(Math.hypot(x, z), Math.atan2(z, x));

  const [M] = await Promise.all([loadModels(["cabin", "pine", "bush_a", "rock_a", "stump"], ver), loadChars(ver)]);
  const vc = snowy(toon(0xffffff, { vertexColors: true })), hisG = new THREE.Group(); hisG.position.copy(HIS); world.add(hisG);
  const put = (n, x, z, s, ry = 0, parent = world, y = null) => { const m = new THREE.Mesh(M[n], vc); m.position.set(x, y ?? (parent === world ? ground(x, z) : 0) - 0.02, z); m.scale.setScalar(s); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const CS = 2.05, CR = 0.16, cabin = new THREE.Group(); cabin.position.set(-0.85, -0.02, -2.3); cabin.rotation.y = CR; cabin.scale.setScalar(CS); world.add(cabin); put("cabin", 0, 0, 1, 0, cabin, 0.02);
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffb45e }), windows = [];
  for (const [x, y, z, ry] of [[0.22, 0.48, 0.42, 0], [0.51, 0.48, 0, Math.PI / 2]]) { const g = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.04), winMat), h = glow(0xffa850, 0.8, 0.5); g.position.set(x, y, z); g.rotation.y = ry; h.position.set(x + (ry ? 0.1 : 0), y, z + (ry ? 0 : 0.1)); cabin.add(g, h); windows.push(h); }
  const porch = new THREE.PointLight(0xff9040, 3, 6, 1.5); porch.position.set(-0.1, 0.62, 0.85); cabin.add(porch);
  for (const [x, z, s] of [[-3.15, -0.75, 1.35], [-2.65, -2.45, 1.85], [0.75, -3.3, 1.95], [1.55, -2.75, 1.5], [3.2, -1.55, 1.35], [3.45, -0.2, 0.95]]) put("pine", x, z, s, x * 7);
  put("bush_a", -2.55, 0.1, 0.95, 1); put("bush_a", 1.1, -1.25, 0.8, 2); put("rock_a", 3.3, 0.85, 0.28, 1); put("rock_a", -3.4, 1.2, 0.32, 2); put("rock_a", -2.3, 3.0, 0.22, 4);
    // 挂彩灯的树
  const tree = put("pine", 2.1, -1.2, 2.0, 0.6), bulbs = [], bulbN = 46, bCol = [0xffc44d, 0xff6f8e, 0x7fd0ff, 0x9df0a8, 0xffa35c];
  for (let i = 0; i < bulbN; i++) { const q = i / bulbN, a = q * 5.2 * TAU, y = 0.5 + q * 1.1, r = (1.68 - y) * 0.43 + 0.05, b = new THREE.Mesh(bulbs.geo ||= new THREE.SphereGeometry(0.026, 8, 6), new THREE.MeshBasicMaterial({ color: bCol[i % 5] })); b.position.set(Math.cos(a) * r, y, Math.sin(a) * r); b.userData.c = new THREE.Color(bCol[i % 5]); tree.add(b); bulbs.push(b); }
  const starTop = new THREE.Mesh((() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + Math.PI / 2, r = i % 2 ? 0.055 : 0.125; s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }); })(), new THREE.MeshBasicMaterial({ color: 0xffd76a })); starTop.position.y = 1.76; tree.add(starTop); const starGlow = glow(0xffc860, 0.9, 0.5); starGlow.position.y = 1.76; tree.add(starGlow);
  let treeOn = 0.35, treeWant = 0.35;
  // 对面小岛：一棵树、一盏灯、一台电脑
  put("pine", -0.75, -0.7, 1.1, 1, hisG); put("pine", 0.7, -0.95, 0.85, 3, hisG); put("rock_a", 1.25, 0.2, 0.25, 1, hisG); put("stump", 0.16, 0.66, 1.25, 0, hisG);
  const lap = new THREE.Group(); lap.add(new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.025, 0.3), toon(0xc9cede))); const lid = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.3, 0.02), toon(0xdfe3f0)); lid.position.set(0, 0.14, 0.18); lid.rotation.x = 0.3; lap.add(lid);
  const heartLogo = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex, transparent: true })); heartLogo.scale.setScalar(0.13); heartLogo.position.set(0, 0.15, 0.24); lap.add(heartLogo); lap.position.set(0.16, 0.3, 0.72); hisG.add(lap);
  const lapL = new THREE.PointLight(0x8fc4ff, 0.7, 2.2, 1.4); lapL.position.set(0.16, 0.62, 0.62); hisG.add(lapL); const hisLamp = glow(0xffb060, 1.6, 0.5); hisLamp.position.set(-0.55, 0.95, 0.35); const hisL = new THREE.PointLight(0xff9848, 0.7, 4, 1.5); hisL.position.set(-0.55, 1.1, 0.7); hisG.add(hisLamp, hisL);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.95, 8), toon(0x6b4a3a)); pole.position.set(-0.55, 0.47, 0.35); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), winMat); bulb.position.set(-0.55, 0.95, 0.35); hisG.add(pole, bulb);
  // 烟囱的烟
  const smoke = Array.from({ length: 5 }, (_, i) => { const s = glow(0xbfc4e6, 0.3, 0.2); s.material.blending = THREE.NormalBlending; s.userData.p = i / 5; world.add(s); return s; });
  const chim = V(0.28, 1.56, -0.12).multiplyScalar(CS).applyAxisAngle(V(0, 1, 0), CR).add(cabin.position);

  /* ---------------- 礼物盒 */
  const candles_ = {};
  const GIFT = V(0.42, 0, 1.6), gift = new THREE.Group(), giftLid = new THREE.Group(), paper = wrapTex(), wrap = new THREE.MeshPhongMaterial({ map: paper, specular: 0x6a3038, shininess: 30, emissive: 0x3a0812 }), satin = new THREE.MeshPhongMaterial({ color: 0xe9b45c, specular: 0xfff0cc, shininess: 46, emissive: 0x3a2008, side: THREE.DoubleSide });
  const GW = 0.72, GH = 0.52, rb = (w, h, d, rad, m, y, to_ = gift) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, rad), m); o.position.y = y; o.castShadow = o.receiveShadow = true; to_.add(o); return o; };
  rb(GW, GH, GW, 0.03, wrap, GH / 2); rb(0.13, GH, GW + 0.016, 0.006, satin, GH / 2 + 0.002); rb(GW + 0.016, GH, 0.13, 0.006, satin, GH / 2 + 0.002);
  const seam = rb(GW - 0.05, 0.1, GW - 0.05, 0.01, new THREE.MeshBasicMaterial({ color: 0xffdc96, toneMapped: false }), GH + 0.03); seam.castShadow = false; // 盒缝里透出来的光
  rb(GW + 0.09, 0.15, GW + 0.09, 0.035, wrap, 0.075, giftLid); rb(0.13, 0.152, GW + 0.106, 0.006, satin, 0.077, giftLid); rb(GW + 0.106, 0.152, 0.13, 0.006, satin, 0.077, giftLid);
  // 缎带蝴蝶结：沿曲线铺一条有宽度的带子
  const ribbon = (pts, w, taper = 0.35) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), N = 28, P = [], I = []; for (let i = 0; i <= N; i++) { const q = i / N, p = c.getPointAt(q), k = w / 2 * (taper < 0 ? 1 : lerp(taper, 1, Math.sin(Math.PI * q))); P.push(p.x, p.y, p.z - k, p.x, p.y, p.z + k); if (i < N) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, satin); m.castShadow = true; return m; };
  { const bow = new THREE.Group(); bow.position.y = 0.155; const loop = [[0, 0.02, 0], [0.1, 0.13, 0], [0.24, 0.2, 0], [0.34, 0.15, 0], [0.31, 0.05, 0], [0.16, 0.02, 0], [0, 0.02, 0]], tail = [[0, 0.03, 0], [0.16, 0.05, 0.03], [0.32, 0.02, 0.06], [0.44, -0.1, 0.09], [0.5, -0.27, 0.1]];
    for (const [ry, k] of [[0.5, 1], [Math.PI + 0.1, 1], [-0.75, 0.78], [Math.PI - 1.25, 0.78]]) { const m = ribbon(loop, 0.15); m.rotation.y = ry; m.scale.setScalar(k); m.position.y = k < 1 ? 0.035 : 0; bow.add(m); }
    for (const ry of [-1.15, Math.PI + 1.3]) { const m = ribbon(tail, 0.1, -1); m.rotation.y = ry; m.scale.setScalar(0.92); bow.add(m); } const knot = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 12), satin); knot.scale.set(1.15, 0.85, 1.15); knot.position.y = 0.06; knot.castShadow = true; bow.add(knot); giftLid.add(bow); }
  const LIDY = GH; giftLid.position.y = LIDY; gift.add(giftLid); gift.position.copy(GIFT); gift.rotation.y = -0.42; world.add(gift);
  // 开场的排场：礼物背后的柔光、绕着往上飘的金粉、雪地上的烛灯和一串脚印、远处的薄雾
  const show = new THREE.Group(); world.add(show); let showOn = 1, showWant = 1;
  const rays = new THREE.Sprite(new THREE.SpriteMaterial({ map: rayTex, color: 0xffc987, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); rays.position.copy(GIFT).add(V(0, 0.75, -0.6)); show.add(rays);
  const halo = glow(0xffb060, 2.6, 0); halo.position.copy(rays.position); show.add(halo); const leak = glow(0xffd890, 1.5, 0); leak.position.copy(GIFT).add(V(0, GH + 0.04, 0.2)); show.add(leak);
  const dust = makeDust(reduced ? 90 : 300); dust.m.position.copy(GIFT); show.add(dust.m);
  const bokeh = makeBokeh(reduced ? 0 : 22); scene.add(bokeh.m);
  const flat = (map, size, color, op, blend = THREE.NormalBlending) => { const m = new THREE.Mesh(flat.g ||= new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map, color, transparent: true, opacity: op, depthWrite: false, blending: blend })); m.scale.setScalar(size); m.renderOrder = 1; return m; };
  const candles = [[-1.12, 2.3, 1], [1.16, 2.35, 1.05], [-1.35, 0.75, 1], [2.3, 0.75, 1]].map(([x, z, k], i) => { const g = new THREE.Group(); g.position.set(x, ground(x, z), z); g.scale.setScalar(k);
    const brass = candles_.brass ||= new THREE.MeshPhongMaterial({ color: 0xc98f4a, specular: 0xffe0a8, shininess: 40 }), cyl = (a, b, h, y, m) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, 20), m); o.position.y = y; g.add(o); return o; };
    cyl(0.115, 0.125, 0.035, 0.018, brass).castShadow = true; cyl(0.1, 0.11, 0.03, 0.27, brass); cyl(0.03, 0.095, 0.06, 0.315, brass); cyl(0.045, 0.045, 0.09, 0.08, candles_.wax ||= new THREE.MeshBasicMaterial({ color: 0xffe2b4 })); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 6, 18), brass); ring.position.y = 0.37; g.add(ring);
    const gl = cyl(0.1, 0.11, 0.22, 0.145, candles_.glass ||= new THREE.MeshPhongMaterial({ color: 0xffc987, transparent: true, opacity: 0.22, specular: 0xffffff, shininess: 90, depthWrite: false })); gl.renderOrder = 4;
    const fl = new THREE.Mesh(candles_.fl ||= new THREE.SphereGeometry(0.022, 10, 8), candles_.fm ||= new THREE.MeshBasicMaterial({ color: 0xfff0b8, toneMapped: false })); fl.scale.y = 1.9; fl.position.y = 0.165; const h = glow(0xffa04a, 0.75, 0.6); h.position.y = 0.17; const pool = flat(dotTex, 1.9, 0xff9a4a, 0.42, THREE.AdditiveBlending); pool.position.y = 0.012; g.add(fl, h, pool); world.add(g); return { g, fl, h, pool, p: i * 1.7 }; });
  for (let i = 0; i < 9; i++) { const q = i / 8, x = lerp(-0.35, -0.42, q) + Math.sin(q * 3.4) * -0.42 + (i % 2 ? 0.075 : -0.075), z = lerp(3.95, 2.12, q), m = flat(pawTex, 0.16, 0x4a55a0, 0.62); m.position.set(x, ground(x, z) + 0.008, z); m.rotation.y = -0.15 + Math.cos(q * 3.4) * 0.35; show.add(m); m.userData.op = 0.62; (show.userData.paws ||= []).push(m); }
  const mists = [[-3.6, 0.1, -5.5, 9, 0.34], [3.4, 0.0, -6.5, 10, 0.32], [0, -0.1, -9, 15, 0.34]].map(([x, y, z, k, o]) => { const m = glow(0xb06a92, 1, o); m.material.blending = THREE.NormalBlending; m.scale.set(k, k * 0.2, 1); m.position.set(x, SEA_Y + 0.35 + y, z); m.renderOrder = -4; m.userData = { x, o }; world.add(m); return m; });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.3, 1.9, 24, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { a: { value: 0 } }, vertexShader: "varying float y; void main(){ y = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }", fragmentShader: "varying float y; uniform float a; void main(){ gl_FragColor = vec4(1.,.82,.5, a*(1.-y)*(1.-y)*(1.-y)*.5); }" })); beam.position.y = 1.4; gift.add(beam);
  const giftL = new THREE.PointLight(0xffc070, 0, 4, 1.4); giftL.position.y = 0.9; gift.add(giftL);
  const envl = new THREE.Group(); { const pm = toon(0xfff3e2, { side: THREE.DoubleSide, emissive: 0x2c1c12 }); envl.add(new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.34), pm)); const fl = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([V(-0.25, 0.17, 0.006), V(0, -0.03, 0.012), V(0.25, 0.17, 0.006)]).setIndex([0, 1, 2]), new THREE.MeshBasicMaterial({ color: 0xeebd9a })); envl.add(fl); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex })); h.scale.setScalar(0.13); h.position.set(0, -0.02, 0.03); envl.add(h); envl.visible = false; world.add(envl); }

  /* ---------------- 迷你玻璃球（藏着的那个） */
  const mini = new THREE.Group(); mini.position.set(1.72, 0, 1.28); { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.13, 24), toon(0x8a5a3c)); b.position.y = 0.065; const c = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 8, 0, TAU, 0, 1.5), toon(0xf1f5ff)); c.position.y = 0.11; c.scale.y = 0.5; const t = new THREE.Mesh(M.pine, vc); t.scale.setScalar(0.125); t.position.set(0.02, 0.15, 0); const g = new THREE.Mesh(new THREE.SphereGeometry(0.235, 28, 20), glassMat()); g.position.y = 0.31; g.renderOrder = 7; b.castShadow = true; const gl = glow(0xa8d8ff, 1.3, 0); gl.position.y = 0.32; mini.add(b, c, t, g, gl); mini.userData = { gl }; } world.add(mini);
  let miniOn = false, miniLoud = false, miniK = 0;

  /* ---------------- 大玻璃球：彩蛋里整座岛都装在里面 */
  const BALL = 6.1, globe = new THREE.Group(); { const g = new THREE.Mesh(new THREE.SphereGeometry(BALL, 64, 48), glassMat()); g.position.y = 1.1; g.renderOrder = 8;
    const wood = toon(0x9a5a34, { emissive: 0x4a2012 }), prof = [[0, -3.2], [6.15, -3.2], [6.3, -3.05], [6.22, -2.75], [5.8, -2.5], [5.72, -1.45], [5.9, -1.2], [5.86, -0.98], [5.62, -0.86]].map(([a, b]) => new THREE.Vector2(a, b));
    const base = new THREE.Mesh(new THREE.LatheGeometry(prof, 72), wood); base.material.side = THREE.DoubleSide; const ring = new THREE.Mesh(new THREE.TorusGeometry(5.72, 0.09, 10, 80), toon(0xffd27d, { emissive: 0x6a4418 })); ring.rotation.x = Math.PI / 2; ring.position.y = -0.88;
    const plate = new THREE.Group(); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex })); h.scale.setScalar(0.85); h.position.set(0, -1.95, 6.1); plate.add(h);
    const table = new THREE.Mesh(new THREE.CircleGeometry(26, 48), new THREE.ShaderMaterial({ transparent: true, toneMapped: false, uniforms: { uA: { value: 1 } }, vertexShader: "varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "varying vec2 p; uniform float uA; void main(){ float r = length(p); vec3 c = mix(vec3(.34,.17,.13), vec3(.15,.075,.095), smoothstep(4.,19.,r)); c *= 1.-.55*smoothstep(7.5,4.4,r); c *= .94+.06*sin(p.y*5.+sin(p.x*.6)*1.5); gl_FragColor = vec4(c, smoothstep(26.,15.,r)*uA); }" })); table.rotation.x = -Math.PI / 2; table.position.y = -3.2; table.renderOrder = -6;
    globe.add(table, base, ring, plate, g); globe.visible = false; world.add(globe); }

  /* ---------------- 角色 */
  const actor = (m, s) => { m.root.scale.setScalar(s); m.root.traverse((o) => { if (o.isMesh && !o.material.transparent) o.castShadow = true; }); return { m, s, to: null, speed: 1.5, face: 0, act: "idle", t0: 0, look: null, hopY: 0, blink: 2, seat: null, done: null }; };
  const cat = actor(buildKitten(deps), 0.7), dino = actor(buildDino(deps), 0.86);
  const crown = attachOutfit(cat.m, "crown", deps);
  world.add(cat.m.root, dino.m.root);
  const boat = { root: new THREE.Group() }; { const src = buildBoat(deps).root.children[0].children[0], g = src.geometry.index ? src.geometry.toNonIndexed() : src.geometry.clone(), P = g.attributes.position, n = P.count, id = new Map(), up = [], top = [];
    // 按连在一起的面分块，最高点超过船舷太多的整块去掉
    const find = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, vid = []; for (let i = 0; i < n; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map((v) => Math.round(v * 2e3)).join(); if (!id.has(k)) { id.set(k, up.length); up.push(up.length); } vid.push(id.get(k)); }
    for (let i = 0; i < n; i += 3) { up[find(vid[i])] = find(vid[i + 1]); up[find(vid[i + 1])] = find(vid[i + 2]); } for (let i = 0; i < n; i++) { const f = find(vid[i]); top[f] = Math.max(top[f] ?? -9, P.getY(i)); }
    const keep = []; for (let i = 0; i < n; i += 3) if (top[find(vid[i])] < 0.3) keep.push(i, i + 1, i + 2); g.setIndex(keep);
    const hull = new THREE.Mesh(g, src.material); hull.scale.set(2.5, 2.3, 3.3); hull.castShadow = true; boat.root.add(hull);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.72, 8), toon(0x7a4d35)); pole.position.set(-0.98, 0.76, 0); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffc46a })), h = glow(0xffa850, 1.2, 0.5), l = new THREE.PointLight(0xffa050, 0.9, 3, 1.5); for (const o of [bulb, h, l]) o.position.set(-0.98, 1.16, 0); boat.root.add(pole, bulb, h, l); world.add(boat.root); }
  // 靠岸：船头顶上沙滩，人从船头跳到沙滩上，不经过码头
  const LA = 0.52, LD = V(Math.cos(LA), 0, Math.sin(LA)), SH = home.shoreR(LA), BEACH = LD.clone().multiplyScalar(SH + 0.98).setY(SEA_Y + 0.03), LAND = LD.clone().multiplyScalar(SH - 0.62);
  const SAIL = new THREE.CatmullRomCurve3([V(HIS.x - 2.9, SEA_Y + 0.03, HIS.z + 3.0), V(6.6, SEA_Y + 0.03, -11.5), V(8.6, SEA_Y + 0.03, -5), V(8.9, SEA_Y + 0.03, 1.2), LD.clone().multiplyScalar(SH + 2.6).setY(SEA_Y + 0.03), BEACH], false, "centripetal");
  let sail = { q: 0, on: false, t0: 0 };
  const MEET = V(0.4, 0, 1.6), HOME_CAT = V(-0.5, 0, 1.78), DESK = V(HIS.x + 0.16, 0, HIS.z + 0.02);

  const puffs = []; const puff = (map, at, o = {}) => { let s = puffs.find((x) => !x.visible); if (!s) { if (puffs.length > 90) return; s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false })); s.renderOrder = 7; puffs.push(s); world.add(s); } s.material.map = map; s.material.needsUpdate = true; s.visible = true; s.userData = { t0: T, at: at.clone(), dx: rnd(-0.3, 0.3), dz: rnd(-0.1, 0.25), life: 1.5, size: 0.2, up: 0.8, ...o }; };
  const headOf = (a) => a.m.head.getWorldPosition(V()).add(V(0, 0.34, 0));
  const hearts = (a, n = 6) => { for (let i = 0; i < n; i++) at(i * 0.13, () => puff(heartTex, headOf(a).add(V(rnd(-0.25, 0.25), 0, 0.15)), { size: rnd(0.14, 0.26) })); };

  /* ---------------- 时间线：换段落时没演完的全部作废 */
  let T = 0, seq = 0; const jobs = [], waits = [];
  const at = (d, fn) => jobs.push({ t: T + d, fn, seq });
  const set = (a, act, face) => { if (a.act !== act) { a.act = act; a.t0 = T; } if (face !== undefined) a.face = face; };
  const go = (a, p, speed = 1.6, done = null) => { a.to = p.clone(); a.speed = speed; a.done = done; };
  const faceTo = (a, p) => Math.atan2(p.x - a.m.root.position.x, p.z - a.m.root.position.z);

  /* ---------------- 镜头：w / h = 画面里至少要装下多宽多高（世界单位），按可见区域算距离 */
  const shots = {
    open: { at: V(0.02, 0.78, 1.5), w: 2.95, h: 2.5, az: 0.06, el: 0.15, f: 46 },
    cat: { at: V(0.0, 0.85, 1.2), w: 3.0, h: 2.35, az: -0.12, el: 0.12 },
    sky: { at: V(0.1, 2.75, 0), w: 6.2, h: 6.2, az: 0.03, el: -0.02 },
    his: { at: V(HIS.x + 0.1, 0.85, HIS.z + 0.2), w: 3.2, h: 2.5, az: -0.32, el: 0.13 },
    nap: { at: V(-0.6, 0.55, 1.6), w: 2.4, h: 1.75, az: 0.08, el: 0.24 },
    both: { at: V(0.25, 0.8, 1.45), w: 2.9, h: 2.2, az: 0.06, el: 0.11 },
    near: { at: V(0.2, 0.78, 1.5), w: 2.3, h: 1.85, az: -0.14, el: 0.08 },
    home: { at: V(0.1, 1.15, 0.1), w: 5.2, h: 3.7, az: 0.2, el: 0.17 },
    wide: { at: V(0.3, 1.7, 0), w: 8.2, h: 6.4, az: 0.12, el: 0.16 },
    list: { at: V(0.15, 3.2, 0), w: 6.4, h: 7.4, az: -0.05, el: 0.03 },
    globe: { at: V(0, 0.1, 0), w: 13.4, h: 12.8, az: 0.16, el: 0.15 },
  };
  const camS = { at: shots.open.at.clone(), w: 4.6, h: 4, az: 0.45, el: 0.3, f: 46 }; let shot = { ...shots.open }, camK = 1.6;
  const to = (n, k = 1.6, o = {}) => { dive = null; shot = { ...shots[n], ...o }; camK = k; follow = null; };
  const snapCam = () => { camS.at.copy(shot.at); for (const n of ["w", "h", "az", "el"]) camS[n] = shot[n]; camS.f = shot.f || 30; }; // 直接切镜头
  let camD = 10, dive = null, dawn = 0, dawnWant = 0;
  let follow = null, W = 1, H = 1, pad = { l: 0, r: 0, t: 0, b: 0 }; const padS = { l: 0, r: 0, t: 0, b: 0 };
  function camera(dt) {
    const k = 1 - Math.exp(-dt * camK), kp = 1 - Math.exp(-dt * 3.2); if (follow) follow();
    camS.at.lerp(shot.at, k); for (const n of ["w", "h", "az", "el"]) camS[n] = lerp(camS[n], shot[n], k); camS.f = lerp(camS.f, shot.f || 30, k); if (Math.abs(cam.fov - camS.f) > 0.01) { cam.fov = camS.f; cam.updateProjectionMatrix(); } for (const n in padS) padS[n] = lerp(padS[n], pad[n], kp);
    const vw = Math.max(0.2, 1 - padS.l - padS.r), vh = Math.max(0.2, 1 - padS.t - padS.b), tan = Math.tan(cam.fov * Math.PI / 360);
    let d = Math.max(camS.h / vh / (2 * tan), camS.w / vw / (2 * tan * cam.aspect)); if (dive) d = dive.dist(d); const az = camS.az + (reduced ? 0 : Math.sin(T * 0.13) * 0.05), el = camS.el + (reduced ? 0 : Math.sin(T * 0.17) * 0.012);
    cam.position.set(camS.at.x + Math.sin(az) * Math.cos(el) * d, camS.at.y + Math.sin(el) * d, camS.at.z + Math.cos(az) * Math.cos(el) * d);
    camD = d; cam.position.y = Math.max(cam.position.y, 0.25); cam.lookAt(camS.at);
    cam.setViewOffset(W, H, W * (padS.r - padS.l) / 2, H * (padS.b - padS.t) / 2, W, H);
    snow.u.uC.value.copy(camS.at).lerp(cam.position, 0.45);
  }

  /* ---------------- 姿势 */
  function pose(a, other, t, dt) {
    const m = a.m, s = t - a.t0, cat_ = a === cat, k = 1 - Math.exp(-dt * 9), p = { y: 0, rx: 0, ry: 0, rz: Math.sin(t * 1.7 + (cat_ ? 0 : 2)) * 0.035, sy: 1 + Math.sin(t * 3.2) * 0.012, arms: [[0.25, 0], [0.25, 0]], hx: 0, hz: Math.sin(t * 0.8) * 0.05, hy: Math.sin(t * 0.45 + (cat_ ? 0 : 1)) * 0.18, eyes: "open", blush: 0.5, tail: 2 };
    const hop = (every, h) => { const q = (s % every) / 0.45; return q < 1 ? Math.sin(q * Math.PI) * h : 0; };
    switch (a.act) {
      case "wait": p.y = hop(2.6, 0.14); p.hy = 0.35 + Math.sin(t) * 0.15; p.arms = [[0.5, -0.5], [0.5, -0.5]]; p.tail = 5; break; // 小猫盯着礼物
      case "tapg": p.arms = [[0.4, -0.5], [0.9, -1.25 + Math.sin(t * 9) * 0.22]]; p.rx = 0.1; p.hx = 0.1; p.hy = 0.3; p.eyes = "wide"; p.blush = 0.7; p.tail = 7; break; // 拍拍盒子
      case "peep": p.arms = [[0.6, -1.0], [0.9, -1.3]]; p.rx = 0.16 + Math.sin(t * 2) * 0.03; p.hx = 0.05; p.hy = 0.4; p.hz = 0.16; p.eyes = "wide"; p.blush = 0.8; p.tail = 5; break; // 凑近盒缝偷看
      case "cheer": p.y = hop(0.62, 0.3); p.arms = [[2.5 + Math.sin(t * 12) * 0.2, 0], [2.5 - Math.sin(t * 12) * 0.2, 0]]; p.eyes = "happy"; p.blush = 0.9; p.hx = -0.12; p.tail = 8; break;
      case "up": p.hx = -0.34; p.eyes = "wide"; p.arms = [[0.5, -0.7], [0.5, -0.7]]; p.blush = 0.8; break;
      case "wave": p.arms[1] = [2.45 + Math.sin(t * 9) * 0.35, 0]; p.eyes = "happy"; p.hz = 0.1; p.tail = 6; break;
      case "type": { p.rx = 0.1; p.hx = 0.12 + Math.sin(t * 2) * 0.03; const q = t * 15; p.arms = [[0.35, -1.25 + Math.sin(q) * 0.16], [0.35, -1.25 - Math.sin(q) * 0.16]]; p.hy = Math.sin(t * 0.9) * 0.12; break; }
      case "nap": p.rz = Math.PI / 2 - 0.06; p.y = 0.43 + Math.sin(t * 1.5) * 0.012; p.sy = 1 + Math.sin(t * 1.5) * 0.018; p.arms = [[0.4, -1.1], [0.5, -0.9]]; p.hz = 0.05; p.hy = 0; p.eyes = "sleep"; p.blush = 0.75; p.tail = 0.6; break;
      case "miss": p.arms = [[0.7, -1.0], [0.7, -1.0]]; p.eyes = "wide"; p.y = hop(1.3, 0.12); p.tail = 6; break;
      case "hug": p.rx = 0.14; p.arms = [[1.25, -1.0], [1.25, -1.0]]; p.eyes = "happy"; p.blush = 1; p.sy = 1 + Math.sin(t * 5) * 0.012; p.hy = 0; break;
      case "posA": p.arms = cat_ ? [[0.3, 0], [2.5, 0]] : [[2.5, 0], [0.3, 0]]; p.hz = cat_ ? 0.16 : -0.16; p.eyes = "happy"; p.rz = cat_ ? 0.07 : -0.07; p.hy = 0; p.blush = 0.9; break;
      case "posB": p.y = hop(0.9, 0.24); p.arms = [[2.4, 0], [2.4, 0]]; p.eyes = "happy"; p.hy = 0; break;
      case "pat": p.arms[cat_ ? 1 : 0] = [1.95, -0.75 + Math.sin(t * 7) * 0.2]; p.rx = 0.06; p.eyes = "happy"; p.hx = 0.12; p.hy = 0; break;
      case "petted": p.hx = 0.14; p.hz = Math.sin(t * 7) * 0.05; p.eyes = "happy"; p.blush = 1; p.sy = 0.97 + Math.sin(t * 7) * 0.012; p.hy = 0; p.tail = 4; break;
      case "lean": p.rz = (cat_ ? -1 : 1) * (0.13 + Math.sin(t * 1.1) * 0.012); p.hz = (cat_ ? -1 : 1) * 0.2; p.eyes = "sleep"; p.blush = 0.95; p.hy = 0; p.arms = [[0.3, -0.35], [0.3, -0.35]]; p.sy = 1 + Math.sin(t * 1.5) * 0.014; break;
      case "kiss": { const q = clamp01(s / 0.5); p.rx = 0.2 * q; p.eyes = "happy"; p.blush = 1; p.arms = [[0.7, -0.9], [0.7, -0.9]]; p.hy = 0; break; }
      case "leap": p.arms = [[2.3, 0], [2.3, 0]]; p.eyes = "happy"; p.hx = -0.1; break;
      case "run": p.arms = [[1.3, -0.9], [1.3, -0.9]]; p.eyes = "happy"; p.hx = -0.05; p.hy = 0; break;
      case "row": p.arms = [[0.5, -0.9], [0.5, -0.9]]; p.eyes = "happy"; p.hx = -0.05; break;
    }
    if (a.look) { const q = m.body.worldToLocal(a.look.clone()); p.hy = Math.max(-0.8, Math.min(0.8, Math.atan2(q.x, q.z))); }
    const b = m.body; b.position.y = lerp(b.position.y, p.y, a.act === "cheer" || a.act === "posB" ? 1 : k); b.rotation.x = lerp(b.rotation.x, p.rx, k); b.rotation.z = lerp(b.rotation.z, p.rz, k); b.scale.y = lerp(b.scale.y, p.sy, k);
    m.arms.forEach((o, i) => { const sg = i ? 1 : -1; o.rotation.z = lerp(o.rotation.z, sg * p.arms[i][0], k); o.rotation.x = lerp(o.rotation.x, p.arms[i][1], k); });
    m.head.rotation.y = lerp(m.head.rotation.y, p.hy, k * 0.6); m.head.rotation.x = lerp(m.head.rotation.x, p.hx, k); m.head.rotation.z = lerp(m.head.rotation.z, p.hz, k);
    let eyes = p.eyes; if (eyes === "open" && t > a.blink) { eyes = "sleep"; if (t > a.blink + 0.13) a.blink = t + rnd(2, 5); } m.setEyes(eyes);
    if (m.blushMat) m.blushMat.opacity = lerp(m.blushMat.opacity, p.blush, k); if (m.tail) m.tail.rotation.y = Math.sin(t * p.tail) * 0.3;
    if (cat_) { m.cap.visible = a.act === "nap"; crown.root.visible = a.act !== "nap" && crownOn; m.bubble.visible = a.act === "nap"; if (m.bubble.visible) m.bubble.scale.setScalar(0.4 + Math.sin(((t * 0.45) % 1) * Math.PI) * 1.1); }
  }
  let crownOn = false;
  function move(a, dt) {
    const r = a.m.root; if (a.seat) { a.seat(r); return; }
    if (a.to) { const dx = a.to.x - r.position.x, dz = a.to.z - r.position.z, d = Math.hypot(dx, dz), st = Math.min(d, a.speed * dt); if (d < 0.02) { a.to = null; const f = a.done; a.done = null; f && f(); } else { r.position.x += dx / d * st; r.position.z += dz / d * st; r.rotation.y = lerpA(r.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-dt * 9)); } }
    else r.rotation.y = lerpA(r.rotation.y, a.face, 1 - Math.exp(-dt * 7));
    const far_ = r.position.z < -12; r.position.y = far_ ? 0 : ground(r.position.x, r.position.z);
  }
  const place = (a, p, face = 0) => { a.seat = null; a.to = null; a.done = null; a.m.root.position.copy(p); a.face = face; a.m.root.rotation.y = face; };
  // 两个人并排：没来得及演完坐船就直接到
  function together(gap = 0.47, mid = 0.16, z = 1.5) {
    gap = Math.max(gap, 0.43);
    if (!sail.done) { sail = { q: 1, on: false, done: true }; place(dino, V(mid + gap, 0, z)); }
    dino.seat = null; dino.m.root.rotation.x = dino.m.root.rotation.z = 0; gift.visible = false; cat.look = dino.look = null;
    go(cat, V(mid - gap, 0, z), 2.4); go(dino, V(mid + gap, 0, z), 2.4); cat.face = dino.face = 0;
  }
  function boom(n = 5, o = {}) { for (let i = 0; i < n; i++) at(i * rnd(0.35, 0.6), () => { const wd = Math.min(5.5, 2.2 + 2.6 * (W / H)), z = rnd(-12, -7), x = (i % 2 ? 1 : -1) * rnd(0.3, wd); F.burst(V(x, rnd(5.2, 8.6), z), T, { from: V(x * 0.8, SEA_Y, z), r: rnd(2, 3.1), ...o }); cue("fw"); }); }
  const skyAt = (y, d = 9) => V(shot.at.x - Math.sin(shot.az) * d, y, shot.at.z - Math.cos(shot.az) * d); // 镜头正前方的天上
  const nine = textPoints("2027", 7.4), heartP = heartPoints(4.4);
  let cue = () => {};

  const BEATS = {
    open() { to("open", 1.3); showWant = 1; place(cat, HOME_CAT, 0.55); place(dino, DESK, 0); set(dino, "type");
      const loop = () => { set(cat, "peep", 1.05); at(3.4, () => set(cat, "tapg", 0.95)); at(5.6, () => { set(cat, "wave", 0.12); hearts(cat, 2); }); at(8, () => set(cat, "wait", 0.5)); at(10.5, loop); }; set(cat, "wave", 0.12); at(2.4, loop); },
    unwrap() { to("open", 2, { w: 3.1, h: 2.7 }); set(cat, "up", 0.5); showWant = 0; gift.userData.open = T; cue("open"); at(0.35, () => F.burst(V(GIFT.x, 1.0, GIFT.z), T, { n: 120, r: 1.3, size: 0.55, pal: [0xffd27a, 0xffb0c8] })); at(0.3, () => { envl.visible = true; envl.userData.t0 = T; }); at(1.2, () => boom(2)); },
    hello() { envl.visible = false; showWant = 0; to("cat"); crownOn = true; cue("pop"); set(cat, "wave", 0); puffs.length < 30 && hearts(cat, 3); gift.userData.gone = T; },
    cheer() { to("sky", 1.4); set(cat, "cheer", 0); boom(8); at(5, () => set(cat, "up")); },
    made() { to("his", 0.95); set(dino, "type", 0); at(3.2, () => { set(dino, "wave"); hearts(dino, 4); }); at(7.5, () => set(dino, "type")); set(cat, "idle", 0); },
    nap() { to("nap", 1.5); set(cat, "nap", 0); cat.to = null; if (!sail.done) place(dino, DESK, 0), set(dino, "type"); },
    sail() {
      if (sail.done) return BEATS.near();
      sail = { q: 0, on: true, t0: T, dur: 10.5 }; dino.to = null; dino.seat = (r) => { const p = boat.root.position; const c = Math.cos(boat.root.rotation.y), n = Math.sin(boat.root.rotation.y); r.position.set(p.x - c * 0.16, p.y + 0.2, p.z + n * 0.16); r.rotation.order = "YXZ"; r.rotation.set(-boat.root.rotation.z, boat.root.rotation.y + Math.PI / 2, boat.root.rotation.x); }; set(dino, "row"); // 跟着船一起轻轻晃
      set(cat, "miss"); go(cat, V(MEET.x - 0.25, 0, MEET.z), 1.4); cat.face = 1.0; cue("sail");
      shot = { ...shots.his }; camK = 5; let first = true; follow = () => { const q = sail.q, p = boat.root.position, e = ease((q - 0.55) / 0.4); shot.at = V(p.x, 0.35, p.z).lerp(V(3.5, 0.5, 1.75), e); shot.w = lerp(3.7, 6.0, e); shot.at.x = Math.max(shot.at.x, p.x - shot.w * 0.25); shot.h = lerp(2.9, 3.3, e); shot.el = lerp(0.17, 0.2, e); shot.az = lerp(0.5, 0.06, ease((q - 0.35) / 0.55)); if (first) { first = false; snapCam(); } };
      at(10.5, () => { const r = dino.m.root, a = r.position.clone(), b = LAND.clone().setY(ground(LAND.x, LAND.z)), t0 = T; sail.on = false; sail.done = true; set(dino, "leap"); cue("pop"); cat.look = null;
        dino.seat = (o) => { const q = clamp01((T - t0) / 0.75); o.rotation.x *= 0.8; o.rotation.z *= 0.8; if (q >= 1) o.rotation.x = o.rotation.z = 0; o.position.lerpVectors(a, b, q); o.position.y += Math.sin(q * Math.PI) * 0.75; o.rotation.y = lerpA(o.rotation.y, Math.atan2(MEET.x - b.x, MEET.z - b.z), 0.15); if (q >= 1) { dino.seat = null; follow = null; to("near", 1.1, { at: V(MEET.x, 0.8, MEET.z), w: 2.9, h: 2.1, az: 0.02 }); set(dino, "run"); go(dino, V(MEET.x + 0.45, 0, MEET.z + 0.02), 2.3, () => { set(cat, "hug", 1.25); set(dino, "hug", -1.35); cue("pop"); hearts(cat, 7); hearts(dino, 5); boom(3); }); go(cat, V(MEET.x - 0.43, 0, MEET.z), 1.5); cat.face = 1.25; } }; });
    },
    near() { together(); to("near"); set(cat, "hug", 1.3); set(dino, "hug", -1.3); hearts(cat, 5); },
    photo() { together(0.45); to("both", 1.8); set(cat, "posA", 0.06); set(dino, "posA", -0.06); at(2.3, () => snap()); at(3.6, () => { set(cat, "posB"); set(dino, "posB"); }); at(4.75, () => snap()); at(6, () => { set(cat, "idle"); set(dino, "idle"); }); },
    home() { together(0.5, 0.15, 1.2); to("home", 1.1); treeWant = 1; set(cat, "idle", -2.5); set(dino, "idle", 2.7); cue("glow"); at(4.2, () => { cat.face = 0.9; dino.face = -0.9; set(cat, "hug"); set(dino, "idle"); hearts(dino, 4); }); },
    stars() { together(0.46, 0.15, 1.4); to("sky", 1.0, { h: 7, at: V(0, 3.1, 0) }); set(cat, "up", -2.9); set(dino, "up", 2.9); starT = T + 0.9; at(0.8, () => cons.position.copy(skyAt(6.1))); for (let i = 0; i < 5; i++) at(0.6 + i * 1.3, () => shoot()); },
    pat() { together(0.43, 0.2, 1.55); to("near", 1.5); set(cat, "petted", 0.35); set(dino, "pat", -0.75); hearts(cat, 9); at(2.4, () => hearts(cat, 6)); },
    quiet() { together(0.34, 0.15, 1.5); to("both", 0.8); set(cat, "idle", 0.12); set(dino, "idle", -0.12); cue("soft"); },
    together() { together(0.31, 0.15, 1.5); to("home", 0.35, { w: 4.4, h: 3.0 }); set(cat, "lean", 0); set(dino, "lean", 0); },
    year() { together(0.42); to("sky", 1.5, { at: V(0, 3.2, 0), w: 7.6, h: 7.0 }); set(cat, "cheer", 0); set(dino, "cheer", 0); at(0.5, () => year()); at(3.4, () => boom(6, { r: 2 })); },
    love() { together(0.33, 0.15, 1.55); to("near", 1.6); set(cat, "kiss", 0.8); set(dino, "petted", -1.1); hearts(cat, 9); hearts(dino, 9); at(0.9, () => { F.shape(skyAt(6.4), heartP, T, { hex: 0xff6f91, hex2: 0xffc2d4, from: V(0, SEA_Y, -9) }); cue("fw"); }); at(4, () => { set(cat, "idle", 0.1); set(dino, "idle", -0.1); }); },
    list() { together(0.42, 0.15, 1.5); to("list", 1.1); set(cat, "idle", 0); set(dino, "idle", 0); treeWant = 1; miniOn = true; },
    end() { together(0.52, 0.15, 1.5); to("both", 1.2, { w: 3.5, h: 2.7 }); set(cat, "petted", 0.7); set(dino, "wave", -0.5); miniOn = true; treeWant = 1; },
    yes() { together(0.42); to("sky", 1.3, { at: V(0, 3.1, 0), w: 7.6, h: 6.9 }); set(cat, "cheer", 0); set(dino, "cheer", 0); at(0.3, () => year()); at(3.2, () => boom(4)); at(6.4, () => boom(8)); hearts(cat, 9); at(4.9, () => { F.shape(skyAt(6.2), heartP, T, { hex: 0xff6f91, hex2: 0xffc2d4, from: V(0, SEA_Y, -9) }); }); at(9, () => { to("home", 0.5, { w: 4.6, h: 3.4 }); set(cat, "lean", 0); set(dino, "lean", 0); together(0.31, 0.15, 1.5); miniLoud = true; }); },
    // 穿进玻璃球：先往后一收、雪转起来，再冲进玻璃里；里面天亮了
    dive({ hit, done } = {}) {
      at(4.1, () => done && done());
      const t0 = T, d0 = camD; let crossed = false; to("globe", 2.2); ballWant = 1; cue("whoosh"); set(cat, "wave", 0); set(dino, "wave", 0); const C = V(0, 1.1, 0);
      dive = { dist() { const q = T - t0, a = ease(q / 0.7), b = clamp01((q - 0.5) / 1.6), c = ease((q - 1.9) / 2.6); return lerp(lerp(d0, d0 * 1.07, a), 4.3, b * b * (3 - 2 * b)) + c * 3.4; } };
      follow = () => { const q = T - t0, b = ease((q - 0.5) / 1.3), c = ease((q - 1.7) / 3); snow.u.uS.value = Math.min(q, 2.2) ** 2 * 1.5; shot.at = V(0.1, lerp(0.1, 1.15, b) + c * 0.55, lerp(0, 0.5, b)); shot.f = lerp(30, 64, b) - c * 16; shot.az = 0.16 - b * 0.25 + c * 0.75; shot.el = 0.15 + b * 0.02 + c * 0.1; camK = 5;
        if (!crossed && cam.position.distanceTo(C) < BALL + 0.25) { crossed = true; ball = 0.1; ballWant = 0; dawnWant = 1; cue("open"); hit && hit(); set(cat, "cheer", 0.2); set(dino, "cheer", 0.2); at(0.5, () => { hearts(cat, 8); hearts(dino, 6); }); } };
    },
    cozy() { dawn = dawnWant = 0; snow.u.uS.value = 0; together(0.31, 0.15, 1.5); to("home", 0.8, { w: 4.6, h: 3.4 }); set(cat, "lean", 0); set(dino, "lean", 0); boom(3); },
    egg() { to("globe", 0.85); ballWant = 1; set(cat, "wave", 0); set(dino, "wave", 0); cue("soft"); },
    eggOut() { ballWant = 0; },
  };
  function year() { F.shape(skyAt(6.5), nine, T, { life: 4.6, size: 1.05, from: V(0, SEA_Y, -9) }); cue("fw"); }
  let ball = 0, ballWant = 0, starT = -99;
  // 天上连成一颗心的星座
  const cons = new THREE.Group(), cP = Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * TAU; return V(16 * Math.sin(a) ** 3 * 0.1, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.1, 0); });
  const cLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([...cP, cP[0]]), new THREE.LineBasicMaterial({ color: 0xcfe0ff, transparent: true, opacity: 0, toneMapped: false })), cStars = cP.map((p) => { const s = glow(0xeaf2ff, 0.6, 0); s.position.copy(p); cons.add(s); return s; }); cons.add(cLine); cons.position.set(0, 6.1, -9); scene.add(cons);
  const shooters = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.05), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { a: { value: 0 } }, vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "varying vec2 v; uniform float a; void main(){ gl_FragColor=vec4(1.,.96,.88, a*v.x*v.x*smoothstep(1.,.0,abs(v.y-.5)*2.)); }" })); m.visible = false; scene.add(m); return m; });
  function shoot() { const m = shooters.find((x) => !x.visible); if (!m) return; m.visible = true; const x = rnd(-9, -1), y = rnd(8, 12.5); m.userData = { t0: T, x, y }; m.rotation.z = -0.5; }

  const lan = makeLanterns(world); let flash = null, onSnap = null, wantSnap = 0;
  function snap() { cue("snap"); wantSnap = 1; }

  /* ---------------- 每帧 */
  const clock = new THREE.Clock(); let running = true, slow = 0, frames = 0;
  function step(dt, dry = false) {
    T += dt; frames++;
    for (let i = jobs.length - 1; i >= 0; i--) if (jobs[i].seq !== seq) jobs.splice(i, 1); for (const j of jobs.filter((x) => T >= x.t)) { jobs.splice(jobs.indexOf(j), 1); j.fn(); }
    const t = T;
    dawn += Math.sign(dawnWant - dawn) * Math.min(Math.abs(dawnWant - dawn), dt / 2.1); { const e = ease(dawn); sky.u.uDawn.value = sea.u.uDawn.value = e; hemi.color.setRGB(lerp(0.115, 1, e), lerp(0.162, 0.82, e), lerp(0.686, 0.78, e)); hemi.intensity = lerp(0.72, 0.85, e); key.intensity = lerp(0.62, 1.05, e); moonL.intensity = 1.15 * (1 - e * 0.55); }
    sky.update(t); sea.update(t); snow.u.uT.value = t; F.update(t, (c) => { fw.color.copy(c); fw.intensity = 1.1; sky.u.uFlash.value.copy(c); sea.u.uF.value.copy(c); }); fw.intensity *= Math.exp(-dt * 3.2);
    // 船
    { const q = sail.on ? ease(sail.q = clamp01((t - sail.t0) / sail.dur)) * 0.999 : sail.done ? 0.999 : 0, d = SAIL.getTangentAt(q), b = boat.root; b.position.copy(SAIL.getPointAt(q)); b.position.y += Math.sin(t * 1.6) * 0.025; b.rotation.order = "YXZ"; b.rotation.set(Math.sin(t * 1.1) * 0.035, -Math.atan2(d.z, d.x), Math.sin(t * 1.4) * 0.03 + (sail.done ? 0.05 : 0));
      if (sail.on && sail.q > 0.04 && sail.q < 0.96 && Math.floor(t * 9) !== Math.floor((t - dt) * 9)) for (const s of [-1, 1]) puff(dotTex, V(b.position.x - d.x * 1.0 - d.z * s * 0.28, SEA_Y + 0.05, b.position.z - d.z * 1.0 + d.x * s * 0.28), { size: 0.5, up: 0, life: 1.9, dx: -d.z * s * 0.5, dz: d.x * s * 0.5, a: 0.42, flat: true }); }
    move(cat, dt); move(dino, dt); for (const a of [cat, dino]) if (a.seat && a.m.rig) { a.m.rig.last.copy(a.m.root.position); a.m.rig.speed = 0; } // 坐船、跳下船时是被带着走的，脚不迈步
    tickChars(t, dt); pose(cat, dino, t, dt); pose(dino, cat, t, dt);
    if (cat.act === "nap" && Math.floor(t * 1.1) !== Math.floor((t - dt) * 1.1)) puff(zTex, headOf(cat).add(V(-0.1, -0.1, 0.2)), { size: 0.24, up: 0.9, life: 2.4, dx: 0.35, dz: 0 });
    for (const s of puffs) { if (!s.visible) continue; const u = s.userData, q = (t - u.t0) / u.life; if (q >= 1) { s.visible = false; continue; } s.position.set(u.at.x + u.dx * q + Math.sin(q * 9 + u.dx * 20) * 0.03, u.at.y + u.up * q, u.at.z + u.dz * q); s.material.opacity = Math.min(1, q * 8) * (1 - q * q) * (u.a || 1); if (u.flat) s.scale.set(u.size * (0.6 + q * 1.4), u.size * (0.16 + q * 0.3), 1); else s.scale.setScalar(u.size * (0.5 + Math.min(1, q * 5) * 0.5)); }
    // 礼物
    const go_ = gift.userData.open, gone = gift.userData.gone;
    if (!go_) { const c = (t + 1.1) % 5.2, q = c / 0.7, w = q < 1 ? Math.sin(q * Math.PI * 4) * (1 - q) : 0, br = 0.5 + 0.5 * Math.sin(t * 1.5); gift.rotation.z = w * 0.035; giftLid.position.y = LIDY + 0.022 + br * 0.03 + Math.abs(w) * 0.06; giftLid.rotation.z = Math.sin(t * 1.5 + 0.6) * 0.018 + w * 0.05; giftL.intensity = 0.55 + br * 0.3; leak.material.opacity = 0.1 + br * 0.08 + Math.abs(w) * 0.2; }
    else { const q = t - go_; gift.rotation.z = 0; leak.material.opacity *= 0.95; giftLid.position.set(q * 0.5, LIDY + q * 2.6 - q * q * 1.9, -q * 0.3); giftLid.rotation.set(-q * 2, 0, -q * 3); giftLid.visible = q < 1.7; beam.material.uniforms.a.value = ease(q * 4) * (gone ? 1 - ease((t - gone) * 1.2) : 1); giftL.intensity = 3 * beam.material.uniforms.a.value; if (gone && t - gone > 1) gift.scale.setScalar(Math.max(0.001, 1 - ease((t - gone - 1) * 2))); }
    if (envl.visible) { const q = Math.min(1, (t - envl.userData.t0) / 1.5), e = ease(q); envl.position.set(GIFT.x, 0.5, GIFT.z).lerp(V().lerpVectors(cam.position, camS.at, 0.45), e * e); envl.position.y += Math.sin(q * Math.PI) * 0.5; envl.quaternion.copy(cam.quaternion); envl.rotateZ(Math.sin(q * 7) * 0.25 * (1 - q)); envl.rotateY((1 - e) * 5); envl.scale.setScalar(0.5 + e * 1.1); }
    { SNT.value = t; showOn = lerp(showOn, showWant, 1 - Math.exp(-dt * 1.6)); show.visible = showOn > 0.01; dust.u.uT.value = t; dust.u.uA.value = showOn; rays.material.opacity = 0.2 * showOn; rays.material.rotation = t * 0.05; rays.scale.setScalar(3.7 + Math.sin(t * 0.8) * 0.12); halo.material.opacity = 0.12 * showOn; for (const m of show.userData.paws) m.material.opacity = m.userData.op * showOn;
      bokeh.u.uT.value = t; bokeh.u.uA.value = ball > 0.02 ? 0 : 0.35 + 0.65 * showOn; bokeh.m.position.copy(cam.position); bokeh.m.quaternion.copy(cam.quaternion);
      for (const c of candles) { const f = 0.86 + 0.09 * Math.sin(t * 7.3 + c.p) + 0.05 * Math.sin(t * 17 + c.p * 3); c.fl.scale.y = 1.9 * f; c.h.material.opacity = 0.55 * f; c.pool.material.opacity = 0.36 * f; } for (const m of mists) { m.position.x = m.userData.x + Math.sin(t * 0.07 + m.userData.x) * 0.7; m.material.opacity = ball > 0.02 ? 0 : m.userData.o * (1 - ease(Math.hypot(camS.at.x, camS.at.z - 1) / 1.5 - 1)); } }
    // 灯
    treeOn = lerp(treeOn, treeWant, 1 - Math.exp(-dt * 0.9)); bulbs.forEach((b, i) => { const on = i / bulbN < treeOn * 1.05 ? 0.72 + 0.5 * Math.sin(t * 2.4 + i * 1.9) : 0.12; b.material.color.copy(b.userData.c).multiplyScalar(Math.max(0.1, on)); }); starGlow.material.opacity = 0.18 + 0.4 * treeOn + Math.sin(t * 2) * 0.05;
    windows.forEach((w, i) => { w.material.opacity = (0.38 + 0.24 * treeOn) + Math.sin(t * 3.1 + i) * 0.03; }); porch.intensity = (2.2 + 2.2 * treeOn) * (1 - 0.7 * ease(dawn));
    for (const s of smoke) { const q = (t * 0.13 + s.userData.p) % 1; s.position.set(chim.x + Math.sin(q * 5 + 1) * 0.1 + q * 0.5, chim.y + q * 1.5, chim.z); s.scale.setScalar(0.25 + q * 0.7); s.material.opacity = Math.sin(q * Math.PI) * 0.2; }
    lapL.intensity = 0.7 + Math.sin(t * 7) * 0.1;
    lan.update(t);
    { const q = t - starT, a = starT > 0 && q > 0 ? Math.min(1, q * 0.5) * (1 - ease((q - 9) / 2)) : 0; cons.visible = a > 0.001; cLine.material.opacity = a * 0.55; cLine.geometry.setDrawRange(0, Math.floor(clamp01(q / 3.6) * 12) + 1); cStars.forEach((s, i) => { s.material.opacity = a * clamp01(q * 3 - i) * (0.8 + Math.sin(t * 4 + i * 2) * 0.2); }); }
    for (const m of shooters) if (m.visible) { const q = (t - m.userData.t0) / 1.1; if (q > 1) { m.visible = false; continue; } m.position.set(m.userData.x + q * 11, m.userData.y - q * 6, -16); m.material.uniforms.a.value = Math.sin(q * Math.PI); }
    { const q = miniOn ? Math.pow(Math.max(0, Math.sin(t * (miniLoud ? 2.6 : 1.5))), 3) : 0; mini.userData.gl.material.opacity = q * (miniLoud ? 0.95 : 0.6); mini.position.y = miniLoud ? Math.abs(Math.sin(t * 2.6)) * 0.1 : 0; }
    // 玻璃球
    ball += Math.sign(ballWant - ball) * Math.min(Math.abs(ballWant - ball), dt / 2.6); const e = ease(ball), inB = ball > 0.02; globe.visible = inB; sky.u.uRoom.value = ease(ball * 1.35); sea.u.uR.value = inB ? lerp(60, Math.sqrt(BALL * BALL - (1.1 - SEA_Y) ** 2) - 0.02, Math.min(1, ease(ball * 1.8))) : 200; CUT.value = sea.u.uR.value; far.m.visible = hisG.visible = ball < 0.3; boat.root.visible = ball < 0.3; lan.list.forEach((l) => { l.g.visible = ball < 0.4; }); snow.u.uBall.value = ball > 0.45 ? BALL * 0.93 : 0; snow.u.uA.value = ball > 0.45 ? ease((ball - 0.45) * 3) : 0.8 * (1 - ease(ball * 2.4)); mini.visible = miniOn && ball < 0.3; if (mini.visible) { miniK = lerp(miniK, 1, 1 - Math.exp(-dt * 4)); const u = ease(ball / 0.26); mini.position.y += u * 1.5; mini.scale.setScalar(Math.max(0.01, miniK) * (1 + u * 1.9)); mini.rotation.y = u * 4; mini.userData.gl.material.opacity = Math.max(mini.userData.gl.material.opacity, u); } if (globe.visible) { globe.scale.setScalar(1); globe.children[4].material.uniforms.uA.value = e; globe.children[0].material.uniforms.uA.value = e; for (const i of [1, 2, 3]) globe.children[i].visible = ball > 0.25; F.m.visible = ball < 0.3; }  else F.m.visible = true;
    camera(dt);
    if (dry) return;
    bloom.render(scene, cam, 0.5, 0.8);
    if (wantSnap) { wantSnap = 0; if (onSnap) { try { const vh = H * (1 - pad.t - pad.b), vw = W * (1 - pad.l - pad.r), s = Math.min(vh, vw) * 0.94, c = document.createElement("canvas"); c.width = c.height = 360; c.getContext("2d").drawImage(canvas, (W * pad.l + (vw - s) / 2) * dpr, (H * pad.t + (vh - s) / 2) * dpr, s * dpr, s * dpr, 0, 0, 360, 360); onSnap(c); } catch (e) { /* 截不了就只闪一下 */ } } }
  }
  function loop() { if (!running) return; const raw = clock.getDelta(); step(Math.min(0.05, raw)); // 跑不动就降分辨率
    if (frames > 40) { slow = slow * 0.95 + (raw > 0.034 ? 0.05 : 0); if (slow > 0.6 && dpr > 1) { dpr = Math.max(1, dpr - 0.5); slow = 0; frames = 0; resize(); } } }
  function resize() { W = innerWidth; H = innerHeight; R.setPixelRatio(dpr); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); const px = R.getPixelRatio() * Math.min(1.25, Math.max(0.8, H / 800)); sky.su.uP.value = snow.u.uP.value = F.u.uP.value = dust.u.uP.value = bokeh.u.uP.value = px; }
  addEventListener("resize", resize); resize(); BEATS.open();
  const ray = new THREE.Raycaster(), P2 = new THREE.Vector2();
  const near2 = (o, x, y, r, dy = 0) => { const p = o.getWorldPosition(V()).add(V(0, dy, 0)).project(cam); return p.z < 1 && Math.hypot((p.x * 0.5 + 0.5) * W - x, (0.5 - p.y * 0.5) * H - y) < r; };
  document.addEventListener("visibilitychange", () => { clock.getDelta(); });
  return {
    start() { R.setAnimationLoop(loop); }, step, get T() { return T; },
    beat(n, o) { if (BEATS[n]) { seq++; BEATS[n](o); } },
    pad(p) { pad = { l: 0, r: 0, t: 0, b: 0, ...p }; }, snapPad() { Object.assign(padS, pad); },
    lantern(settled = false) { const a = (Math.random() < 0.5 ? cat : dino).m.root.position; lan.launch(V(a.x + 0.2, 1.2, a.z - 0.2), T, settled); },
    tap(x, y) { if (miniOn && ball === 0 && near2(mini, x, y, 46, 0.3)) return "globe"; for (const a of [cat, dino]) if (near2(a.m.root, x, y, 60, 0.6)) { hearts(a, 4); return a === cat ? "cat" : "dino"; } return null; },
    miniAt() { const p = mini.getWorldPosition(V()).add(V(0, 0.3, 0)).project(cam); return { x: (p.x * 0.5 + 0.5) * W, y: (0.5 - p.y * 0.5) * H }; },
    loud() { miniLoud = true; }, quietMini() { miniLoud = false; },
    boom: (n) => boom(n), on(o) { if (o.cue) cue = o.cue; if (o.snap) onSnap = o.snap; },
    debug: { cam, scene, R, cat, dino, camS, shots },
  };
}
