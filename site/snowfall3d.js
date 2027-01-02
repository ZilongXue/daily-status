// 下雪（v97）：雪跟着镜头走，往哪看都在下。
//   以前的雪只装在岛中心的一个小盒子里（或者只从三朵云下面落），走开几步、往海上看就没有了。
//   现在是三层套在一起的"雪盒子"：近处少而大、中间、远处又细又密。盒子跟着镜头挪，雪花自己钉在世界里
//   （位置对盒子边长取余），所以走路、转镜头时远近雪花会自然错开，也永远走不到雪的边上。
//   整场雪是一次绘制，位置全在顶点着色器里算，CPU 每帧只更新几个数。
// createSnowfall({ scene, reduced }) → { update(t, dt, { on, sky, quality, hidden }), k }
import * as THREE from "three";

const COUNT = 24000, WIDE = 13000; // 竖屏左右窄，盒子里大半在画面外，要多撒一些才一样密
// 盒子边长 / 每 16 粒里分到几粒 / 雪花大小（世界单位）/ 下落快慢（远处看着慢一点，像隔着更厚的空气）
const LAYERS = [
  { box: 13, share: 6, size: 0.1, fall: 1.0 },
  { box: 23, share: 7, size: 0.12, fall: 0.95 },
  { box: 48, share: 3, size: 0.15, fall: 0.9 },
];
const MAX_PX = 9; // 离镜头再近，一粒雪在屏幕上最多这么大（CSS 像素），不会糊成一团

const VS = `
attribute vec4 aSeed; attribute vec4 aBox;   // aBox：边长、大小、下落快慢、0~1 的稠密度门槛
uniform vec3 uCam, uDir, uOff; uniform float uT, uScale, uMaxPx, uMinPx, uK;
varying float vA, vSoft, vSpin;
void main(){
  float L = aBox.x;
  vec3 c = uCam + uDir * L * .40;
  float heavy = .72 + aSeed.w * .56;                     // 大片的落得快一点
  vec3 p = position * L + vec3(uOff.x, uOff.y * heavy * aBox.z, uOff.z);
  // 雪花不是直直落的：左右打摆，每一粒的快慢和幅度都不同
  float w = uT * (.7 + aSeed.x * 1.1) + aSeed.y * 6.283;
  p.x += sin(w) * (.10 + .22 * aSeed.z) + sin(w * .37 + aSeed.z * 9.) * .20;
  p.z += cos(w * .83) * (.08 + .20 * aSeed.x);
  vec3 r = mod(p - c, L) - L * .5;                       // 钉在世界里，只在盒子边上绕回来
  vec4 mv = viewMatrix * vec4(c + r, 1.);
  gl_Position = projectionMatrix * mv;
  float d = max(.05, -mv.z);
  float px = aBox.y * (.42 + 1.1 * aSeed.w * aSeed.w * aSeed.w) * uScale / d;
  float e = max(abs(r.x), max(abs(r.y), abs(r.z))) / (L * .5);
  vA = (1. - smoothstep(.55, 1., e)) * smoothstep(.7, 2.2, d);
  vA *= smoothstep(aBox.w - .12, aBox.w + .02, uK);      // 刚开始下时稀，慢慢变密
  vA *= mix(1., min(1., px / uMinPx), step(px, uMinPx)); // 太远的：大小不再变小，改成变淡，不闪
  vSoft = smoothstep(uMaxPx * .45, uMaxPx * 1.3, px);    // 贴近镜头的失焦，边缘更软、更透
  vA *= mix(1., .8, vSoft);
  vSpin = aSeed.y * 6.283 + uT * (aSeed.x - .5) * 1.6;
  gl_PointSize = vA < .004 ? 0. : clamp(px, uMinPx, uMaxPx);
  if (vA < .004) gl_Position = vec4(2., 2., 2., 1.);
}`;
const FS = `
uniform vec3 uLit, uShade; varying float vA, vSoft, vSpin;
void main(){
  vec2 q = gl_PointCoord - .5;
  float a = atan(q.y, q.x) + vSpin;
  float r = length(q) * (1. + .07 * sin(a * 3.) + .07 * sin(a * 5. + 1.7)); // 不是正圆，是一小团
  float m = 1. - smoothstep(mix(.30, .10, vSoft), .5, r);
  // 外圈带一点灰蓝：落在白雪地、白天空前面也看得见
  gl_FragColor = vec4(mix(uLit, uShade, smoothstep(.10, .40, r)), m * vA);
}`;
// 雪花被天光照成什么颜色：[亮面, 外圈]
const TINT = {
  day: [[1, 1, 1], [0.58, 0.7, 0.88]], dawn: [[1, 0.96, 0.95], [0.8, 0.76, 0.86]],
  dusk: [[0.98, 0.9, 0.9], [0.68, 0.62, 0.78]], night: [[0.74, 0.81, 0.98], [0.42, 0.5, 0.74]],
};

export function createSnowfall({ scene, reduced = false }) {
  const pos = new Float32Array(COUNT * 3), seed = new Float32Array(COUNT * 4), box = new Float32Array(COUNT * 4);
  const slots = LAYERS.flatMap((l) => Array(l.share).fill(l));
  for (let i = 0; i < COUNT; i++) {
    const l = slots[(i * 7) % slots.length]; // 打散开：少画一些时三层一起变少
    for (let j = 0; j < 3; j++) pos[i * 3 + j] = Math.random();
    for (let j = 0; j < 4; j++) seed[i * 4 + j] = Math.random();
    box.set([l.box, l.size, l.fall, Math.random() * 0.98], i * 4);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4));
  geo.setAttribute("aBox", new THREE.BufferAttribute(box, 4));
  const U = {
    uCam: { value: new THREE.Vector3() }, uDir: { value: new THREE.Vector3() }, uOff: { value: new THREE.Vector3() },
    uT: { value: 0 }, uScale: { value: 800 }, uMaxPx: { value: MAX_PX }, uMinPx: { value: 1.5 }, uK: { value: 0 },
    uLit: { value: new THREE.Color(1, 1, 1) }, uShade: { value: new THREE.Color(0.7, 0.8, 0.9) },
  };
  const pts = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false }));
  pts.name = "snowfall";
  pts.frustumCulled = false;
  pts.raycast = () => {};
  pts.renderOrder = 6; // 在海面、水花之后画
  pts.visible = false;
  pts.userData.dynamic = true;
  const size = new THREE.Vector2();
  let tall = 0; // 1 = 竖屏手机，0 = 横屏
  // 用真正在画的那台镜头（拍照、俯瞰、平时走路都对）
  pts.onBeforeRender = (r, s, cam) => {
    cam.getWorldPosition(U.uCam.value);
    cam.getWorldDirection(U.uDir.value);
    r.getDrawingBufferSize(size);
    U.uScale.value = (size.y * 0.5) / Math.tan(((cam.fov || 32) * Math.PI) / 360);
    const dpr = r.getPixelRatio();
    tall = Math.min(1, Math.max(0, (1.5 - size.x / size.y) / 1));
    U.uMaxPx.value = MAX_PX * dpr; U.uMinPx.value = 1.5 * dpr;
  };
  scene.add(pts);

  let k = 0, sky = "";
  const api = {
    get k() { return k; },
    points: pts,
    update(t, dt, { on, sky: want = "day", quality = 0, hidden = false }) {
      k = on ? Math.min(1, k + dt / 4) : Math.max(0, k - dt / 2.5); // 约 4 秒下起来，2.5 秒停
      pts.visible = k > 0.002 && !hidden;
      if (!pts.visible) { if (!k) U.uOff.value.set(0, 0, 0); return; }
      if (want !== sky) { sky = want; const c = TINT[sky] || TINT.day; U.uLit.value.setRGB(...c[0]); U.uShade.value.setRGB(...c[1]); }
      // 风一阵大一阵小，风大的时候雪也斜一点
      const gust = 0.5 + 0.5 * Math.sin(t * 0.23) * Math.sin(t * 0.091 + 1.3) + 0.18 * Math.sin(t * 0.71);
      const slow = reduced ? 0.3 : 1, o = U.uOff.value;
      o.x += dt * slow * (0.22 + 0.55 * gust);
      o.y -= dt * slow * 0.95;
      o.z += dt * slow * (0.1 + 0.16 * Math.sin(t * 0.13 + 2));
      U.uT.value = t;
      U.uK.value = k * (0.86 + 0.14 * gust); // 密度也跟着一阵一阵
      geo.setDrawRange(0, Math.round((WIDE + (COUNT - WIDE) * tall) * (reduced ? 0.4 : [1, 1, 0.7, 0.45][quality] ?? 1)));
    },
  };
  return api;
}
