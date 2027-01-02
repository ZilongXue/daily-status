// v90 小岛浮现：加载好以后，小岛从海里升起来，水从崖边、草地上淌下去，镜头再推到自己的角色身边。
// 岛本身不动：海面先抬到岛顶上再放下来，镜头跟着海面走，看起来就是岛在往上浮（合批、影子、寻路都不受影响）。
// 每天第一次打开放完整的一段（约 5 秒），之后放短的（约 3 秒）；点一下屏幕就直接到角色身边。
// 前面那一段（3D 还没好时的海面和水下岛影）是 index.html 里的 #rise + style.css，只用 CSS 动画，页面正忙着建岛也不会卡。
import * as THREE from "three";

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const TOP = 6.6;                       // 海面一开始抬多高：比屋顶和后山的树都高
const UP = [0.1, 3.1], FLY = [3.0, 5.0]; // 升起来、镜头推过去（秒，完整版的时间）
const HORIZON = 0.4;                   // 海平线在画面从上往下 40% 的地方，和 #rise 里画的海平线对齐
const NOISE = `float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h1(i), h1(i+vec2(1.,0.)), f.x), mix(h1(i+vec2(0.,1.)), h1(i+1.), f.x), f.y); }`;

export function createRise({ scene, W, sky, full }) {
  const speed = full ? 1 : 1.65, END = FLY[1];
  const level = { value: W.SEA_Y + TOP }, time = { value: 0 }, fade = { value: 1 }, tint = { value: new THREE.Color(sky === "night" ? 0xa9c4f2 : sky === "day" ? 0xffffff : 0xfff0e6) };
  const root = new THREE.Group(); root.userData.dynamic = true; scene.add(root);

  // 刚出水的地面上挂着一层往下淌的水：崖壁上是一道道水帘，平地上是慢慢收干的水光
  const film = new THREE.Mesh(W.ground.geometry, new THREE.ShaderMaterial({
    uniforms: { uL: level, uT: time, uA: fade, uC: tint }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    vertexShader: "varying vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * 0.012, 1.); }",
    fragmentShader: `varying vec3 vP, vN; uniform float uL, uT, uA; uniform vec3 uC; ${NOISE}
      void main(){
        float h = vP.y - uL; if (h < 0.0) discard;
        vec3 n = normalize(vN); float steep = smoothstep(0.93, 0.7, n.y);
        vec2 t = normalize(vec2(-n.z, n.x) + 1e-4);
        float s = dot(vP.xz, t);
        float fall = vn(vec2(s * 7.0, vP.y * 0.9 + uT * 3.4)) * 0.65 + vn(vec2(s * 17.0, vP.y * 2.2 + uT * 6.0)) * 0.45;
        float pool = vn(vP.xz * 2.1 + uT * 0.35) * 0.6 + vn(vP.xz * 5.3 - uT * 0.5) * 0.45;
        float wet = mix(1.0 - smoothstep(0.0, 0.9, h), 1.0 - smoothstep(0.8, 3.4, h), steep);
        float a = mix(smoothstep(0.52, 0.8, pool) * 0.55, smoothstep(0.42, 0.66, fall) * 0.92, steep) * wet;
        a = max(a, (1.0 - smoothstep(0.0, 0.1, h)) * 0.8);
        gl_FragColor = vec4(uC, a * uA);
      }`,
  }));
  film.raycast = () => {}; film.renderOrder = 3; root.add(film);

  // 水花和水雾：沿着真实的海岸线溅起来，全靠时间算，不存状态。x 角度、y 种子、z 出生时间、w 种类（0 水珠 1 水雾 2 金色光点）
  const N = 480, BURST = 90, FOG = 70, MOTE = 60, all = N + FOG + MOTE, seed = new Float32Array(all * 4), rad = new Float32Array(all);
  const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < all; i++) {
    const a = rnd(i, 1) * Math.PI * 2, kind = i < N ? 0 : i < N + FOG ? 1 : 2;
    seed.set([a, rnd(i, 2), kind === 2 ? 1.6 + rnd(i, 3) * 1.6 : 0.5 + rnd(i, 3) * 2.5, kind], i * 4);
    if (i < BURST) { seed[i * 4 + 2] = 1.0 + rnd(i, 3) * 0.55; rad[i] = 0.4 + rnd(i, 4) * 2.2; seed[i * 4 + 3] = 0.25; continue; } // 屋顶破水那一下，中间溅得高一点
    rad[i] = W.shoreR(a) * (kind === 2 ? 0.25 + 0.75 * rnd(i, 4) : 0.9 + 0.14 * rnd(i, 4));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(all * 3), 3));
  geo.setAttribute("seed", new THREE.BufferAttribute(seed, 4)); geo.setAttribute("rad", new THREE.BufferAttribute(rad, 1));
  const px = { value: 1 };
  const spray = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms: { uL: level, uT: time, uA: fade, uC: tint, uPx: px, uNight: { value: sky === "night" ? 1 : 0 } }, transparent: true, depthWrite: false,
    vertexShader: `attribute vec4 seed; attribute float rad; uniform float uL, uT, uPx; varying float vA, vK;
      void main(){
        float life = seed.w < 0.5 ? 0.75 + seed.y * 0.5 : seed.w < 1.5 ? 1.5 : 2.2, k = (uT - seed.z) / life;
        vec2 dir = vec2(cos(seed.x), sin(seed.x)); float age = k * life, r = rad, y = uL, size;
        if (seed.w < 0.5) { float v = (2.2 + seed.y * 2.6) * (1.0 + seed.w * 1.6); r += age * (0.5 + seed.y * 1.3); y += age * v - 4.6 * age * age; size = (0.05 + 0.09 * fract(seed.y * 7.3)) * (1.0 - k * 0.5); vA = 0.95 * (1.0 - k * k); }
        else if (seed.w < 1.5) { r += age * 0.9; size = 2.2 + 2.2 * k; y += size * 0.24 + age * 0.25; vA = 0.5 * sin(clamp(k, 0.0, 1.0) * 3.1416); }
        else { y = max(uL, 0.2) + 0.4 + age * 0.9 + seed.y * 1.5; r += sin(uT * 1.3 + seed.x * 5.0) * 0.3; size = 0.11; vA = sin(clamp(k, 0.0, 1.0) * 3.1416) * (0.55 + 0.45 * sin(uT * 7.0 + seed.y * 40.0)); }
        vK = seed.w; if (k <= 0.0 || k >= 1.0) { vA = 0.0; size = 0.0; }
        vec4 mv = viewMatrix * vec4(dir.x * r, y, dir.y * r, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = size * uPx * projectionMatrix[1][1] / max(0.5, -mv.z);
      }`,
    fragmentShader: `varying float vA, vK; uniform float uA, uNight; uniform vec3 uC;
      void main(){ vec2 pc = gl_PointCoord - 0.5; if (vK > 0.5 && vK < 1.5) pc.y *= 2.1; float d = length(pc) * 2.0; if (vA <= 0.0 || d > 1.0) discard;
        float a = vK < 0.5 ? smoothstep(1.0, 0.55, d) : pow(1.0 - d, vK < 1.5 ? 1.4 : 1.8);
        gl_FragColor = vec4(vK > 1.5 ? mix(vec3(1.0, 0.86, 0.45), vec3(1.0, 0.93, 0.7), 1.0 - d) : uC, a * vA * uA * (vK > 0.5 && vK < 1.5 ? 1.0 - 0.45 * uNight : 1.0)); }`,
  }));
  spray.frustumCulled = false; spray.raycast = () => {}; spray.renderOrder = 4; root.add(spray);

  // 白天、清晨、傍晚：水雾里一道淡淡的彩虹，架在小屋后面
  let bow = null;
  if (sky !== "night") {
    bow = new THREE.Mesh(new THREE.PlaneGeometry(30, 15), new THREE.ShaderMaterial({
      uniforms: { uA: { value: 0 } }, transparent: true, depthWrite: false,
      vertexShader: "varying vec2 vU; void main(){ vU = vec2(uv.x * 2. - 1., uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `varying vec2 vU; uniform float uA; void main(){ float r = length(vU), k = (r - 0.78) / 0.17; if (k < 0.0 || k > 1.0) discard;
        vec3 c = clamp(abs(fract((1.0 - k) * 0.8 + vec3(0.0, 2.0, 1.0) / 3.0) * 6.0 - 3.0) - 1.0, 0.0, 1.0); c = mix(vec3(1.0), c * c * (3.0 - 2.0 * c), 0.62);
        gl_FragColor = vec4(c, sin(k * 3.1416) * uA * smoothstep(0.0, 0.3, vU.y)); }`,
    }));
    bow.raycast = () => {}; bow.renderOrder = 2; root.add(bow);
  }

  const save = { p: new THREE.Vector3(), q: new THREE.Quaternion(), fov: 0 }, pos = new THREE.Vector3(), look = new THREE.Vector3(), mat = new THREE.Matrix4(), q = new THREE.Quaternion();
  let t = 0, skip = null, over = false;
  const liftAt = (x) => {
    const k = clamp((x - UP[0]) / (UP[1] - UP[0])), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2.4) / 2; // 先快后慢
    return TOP * (1 - e) - 0.09 * Math.sin(clamp((x - UP[1] + 0.2) / 1.2) * Math.PI); // 到顶轻轻浮过头一点，再落回来
  };
  const api = {
    get t() { return t; },
    step(dt) { t += Math.min(0.1, dt) * speed; }, // 卡了一下就慢一点，不跳过去
    seek(x) { t = x; },
    skip() { if (skip == null && t < FLY[1] - 0.5) skip = { t, lift: liftAt(t), w: ss(FLY[0], FLY[1], t) }; },
    // 画之前换成开场镜头，画完还回去：游戏自己的镜头一直在后面照常算，推到最后正好接上
    before(camera, height) {
      const sk = skip ? clamp((t - skip.t) / (0.7 * speed)) : 0;
      let lift = liftAt(t), w = ss(FLY[0], FLY[1], t);
      if (skip) { lift = skip.lift * (1 - ss(0, 0.85, sk)); w = Math.max(w, skip.w + (1 - skip.w) * ss(0, 1, sk)); }
      over = skip ? sk >= 1 : t >= END;
      const asp = camera.aspect, tall = asp < 0.8, fov = tall ? 60 : asp < 1.3 ? 46 : 38, tan = Math.tan(fov * Math.PI / 360);
      const rise = ss(0.2, FLY[1], t), dist = (tall ? 27 : Math.min(30, 9.6 / tan)) * (1 - 0.16 * rise), az = 0.34 - 0.3 * rise, h = 2.3 + 3.4 * ss(0.6, 4.2, t);
      pos.set(Math.sin(az) * dist, W.SEA_Y + h + lift, Math.cos(az) * dist);
      // 俯仰：一开始让海平线正好在 HORIZON，之后慢慢看向岛的中间
      const pitch = Math.atan2(h, 40) + Math.atan((0.5 - HORIZON) * 2 * tan), mid = Math.atan2(h - 1.9, dist), p = pitch + (mid - pitch) * ss(0.8, 3.4, t) * 0.55;
      look.set(pos.x - Math.sin(az), pos.y - Math.tan(p), pos.z - Math.cos(az));
      save.p.copy(camera.position); save.q.copy(camera.quaternion); save.fov = camera.fov;
      q.setFromRotationMatrix(mat.lookAt(pos, look, camera.up));
      camera.position.copy(pos).lerp(save.p, w); camera.quaternion.copy(q).slerp(save.q, w);
      camera.fov = fov + (save.fov - fov) * w; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      // 场景
      const k = 1 - ss(UP[1] - 0.1, UP[1] + 0.9, t), calm = skip ? Math.min(k, 1 - ss(0.4, 1, sk)) : k;
      W.riseSea(over ? 0 : lift, over ? 0 : Math.max(calm, 0.0001), camera.position.y);
      const U = W.seaU; level.value = W.SEA_Y + lift; time.value = t; px.value = height;
      U.uGlow.value = (sky === "night" ? 0.55 : 0.34) * ss(0, 0.5, t) * (1 - ss(1.2, 2.6, t)) + 0.12 * (1 - ss(0, 0.5, t));
      const ring = (b) => { const x = (t - b) / 2.1; return x > 0 && x < 1 ? 1 - (1 - x) * (1 - x) : 0; }; U.uRing.value.set(ring(0.5), ring(1.2), ring(1.9), 0);
      fade.value = (1 - ss(FLY[0] + 0.5, FLY[1] - 0.3, t)) * (1 - sk);
      if (bow) { bow.position.set(-Math.sin(az) * 8, W.SEA_Y + lift - 0.4, -Math.cos(az) * 8); bow.rotation.y = az; bow.material.uniforms.uA.value = (sky === "day" ? 0.42 : 0.34) * ss(1.5, 2.9, t) * fade.value; }
    },
    after(camera) { camera.position.copy(save.p); camera.quaternion.copy(save.q); camera.fov = save.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); },
    get over() { return over; },
    dispose() { W.riseSea(0, 0, 0); scene.remove(root); film.material.dispose(); spray.material.dispose(); geo.dispose(); if (bow) { bow.geometry.dispose(); bow.material.dispose(); } },
  };
  return api;
}
