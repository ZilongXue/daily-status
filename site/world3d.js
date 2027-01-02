import { snowCaps } from "./snowcaps3d.js?v=99";
import { cullStrips } from "./static3d.js?v=99";
import { TREE, nearHome } from "./scale3d.js?v=99";
// 小岛的"世界"：地形（草地 + 岩层 + 沙滩）、海、瀑布、草丛、远处的小岛、云、蝴蝶 / 海鸥 / 萤火虫 / 跳出水的小鱼、钓鱼码头。
// 全部程序生成，没有外部模型。scene3d.js 负责小伙伴和互动，这里只管环境。
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { buildMainIsland, buildWater, heightAt as mainHeight, POOL, PATH_LINES, softRock, ROCK_LINE, rockLift, ISLE_K, V26, FARM, FARM2 } from "./island3d.js?v=99";
const K = ISLE_K; // v26 扩岛：主岛上固定摆放的东西都乘它
import { buildHome, glowSprite, STONE_PATH, LADDER, season } from "./home3d.js?v=99";
import { cloudGeometry } from "./weather3d.js?v=99";
import { createFoliage, canopyCore, leafCols } from "./foliage3d.js?v=99";
import { CLASSIC, paint, lagoon, tagSurf, SURF_GLSL, bindSurf, surfReady, MOOD, WET, bindWet, wetLight } from "./look3d.js?v=99";

// 二维值噪声（草丛成片、石头摆放用）
const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise2(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function segD(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(px - ax - dx * t, pz - az - dz * t);
}
const lineD = (x, z, pts) => { let d = Infinity; for (let i = 0; i < pts.length - 1; i++) d = Math.min(d, segD(x, z, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1])); return d; };

export const SEA_Y = -0.85;   // 海面高度（草地表面是 y = 0）
export const ISLAND_R = 3.25 * ISLE_K; // 草地的最小半径（装饰的位置都按这个算）

// 码头：从岛的正前方偏右伸进海里。钓鱼的小伙伴站在 DOCK.tip，朝 DOCK.dir 看。
const DOCK_A = Math.atan2(3.05, 0.75); // 角度（从 +x 量起）
const DOCK_DIR = new THREE.Vector3(Math.cos(DOCK_A), 0, Math.sin(DOCK_A));
export const DOCK = {
  dir: DOCK_DIR,
  base: DOCK_DIR.clone().multiplyScalar(2.45 * ISLE_K),
  tip: DOCK_DIR.clone().multiplyScalar(6.2 * ISLE_K),
  bobber: DOCK_DIR.clone().multiplyScalar(6.2 * ISLE_K + 1.7).setY(SEA_Y),
};

// v26 花田（正面偏左的一小块平地）
export const FIELD = { x: -0.85 * V26, z: 3.9 * V26, w: 1.4, d: 0.8 };

const angDist = (a, b) => Math.abs(((a - b + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
const bump = (d, w) => Math.max(0, 1 - (d / w) ** 2);

// 一维循环噪声：给岛的边缘一点起伏
const hash1 = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
function rimNoise(a, seed = 0) {
  let v = 0, amp = 1, tot = 0;
  for (const f of [3, 7, 13]) {
    const x = (a / (Math.PI * 2)) * f, i = Math.floor(x), u = x - i, s = u * u * (3 - 2 * u);
    v += amp * (hash1((i % f) + seed * 31 + f) * (1 - s) + hash1(((i + 1) % f) + seed * 31 + f) * s);
    tot += amp; amp *= 0.5;
  }
  return v / tot; // 0..1
}
// 把圆柱的侧面按角度往外推（只往外推，保证草地半径 ≥ ISLAND_R）
function wobble(geo, amt, seed, rMin = 0.5) {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
    if (r < rMin) continue;
    const k = 1 + amt * rimNoise(Math.atan2(z, x) + Math.PI, seed);
    p.setX(i, x * k); p.setZ(i, z * k);
  }
  geo.computeVertexNormals();
  return geo;
}


/* ---------------------------------------------------------------- 高度场小岛
   一整块连续的地形：中间是平的草地（y = H），往外先是一段坡（缓坡是草，陡崖是一层层岩石），
   再是沙滩，然后慢慢没入浅水。海岸线按角度起伏，所以不是一个规整的圆。 */
const C3 = (h) => new THREE.Color(h);
const PAL = {
  grass: [C3(0x9ad978), C3(0x8ccf6c), C3(0xa6e084)], grassDark: C3(0x74bd5f),
  strata: [C3(0xcf9a6a), C3(0xe6bd88), C3(0xb69a86), C3(0xd9a877)],
  sand: C3(0xf7e2ae), wet: C3(0xe3c98f), shallow: C3(0xbfcf9e), deep: C3(0x6fa8a0),
};
export function makeIsland({ R0, H = 0, seed = 1, cliff = () => 0, wob = 0.14, slope = [1.35, 0.32], beach = [0.75, 0.12], rMax = 9, segs = 160, grassy = 1 }) {
  const beachY = SEA_Y + 0.1;
  const edge = (a) => R0 * (1 + wob * rimNoise(a + Math.PI, seed));
  function height(r, a) {
    const e = edge(a), c = cliff(a);
    if (r <= e) return H;
    const w = slope[0] + (slope[1] - slope[0]) * c;
    const x = (r - e) / w;
    if (x < 1) {
      const s = c > 0.5 ? Math.pow(x, 0.75 + 0.5 * (1 - c)) * (1.1 - 0.1 * x) : x * x * (3 - 2 * x);
      const bumpy = c * 0.05 * Math.sin(a * 37 + r * 9) * Math.sin(x * Math.PI);
      return H + (beachY - H) * Math.min(1, s) + bumpy;
    }
    const bw = beach[0] + (beach[1] - beach[0]) * c, r2 = r - e - w;
    if (r2 < bw) return beachY - r2 * 0.14;
    const r3 = r2 - bw;
    return Math.max(SEA_Y - 1.4, beachY - bw * 0.14 - r3 * 0.5 - r3 * r3 * 0.12);
  }
  // 环：中间稀，海岸附近密，远处再稀
  const rings = [];
  for (let r = 0.0; r < R0 * 0.8; r += 0.45) rings.push(r);
  for (let r = R0 * 0.8; r < R0 * (1 + wob) + slope[0] + beach[0] + 1.2; r += 0.07) rings.push(r);
  for (let r = rings[rings.length - 1] + 0.3; r <= rMax; r += 0.5) rings.push(r);
  const pos = [], col = [], snow = [], idx = [];
  const tmpC = new THREE.Color();
  for (let i = 0; i < rings.length; i++) {
    const r = rings[i];
    const n = i === 0 ? 1 : segs;
    for (let k = 0; k < n; k++) {
      const a = (k / segs) * Math.PI * 2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r, y = height(r, a);
      pos.push(x, y, z);
      // 颜色：按高度和陡峭程度
      const e = edge(a), c = cliff(a);
      let sn = 0;
      if (y >= H - 0.02 && r <= e + 0.05) {
        const v = rimNoise(a * 3 + r * 0.7, seed + 7);
        tmpC.copy(PAL.grass[Math.floor(v * 2.99)]);
        if (grassy < 1) tmpC.lerp(PAL.sand, 1 - grassy);
        sn = 1;
      } else if (y > beachY + 0.04) {
        const depth = (H - y) / Math.max(0.01, H - beachY); // 0 顶 .. 1 底
        if (c > 0.45) {
          const band = Math.floor((H - y) / 0.2 + rimNoise(a * 4, seed + 3) * 0.8);
          tmpC.copy(PAL.strata[((band % 4) + 4) % 4]);
          if (depth < 0.08) tmpC.copy(PAL.grassDark); // 崖顶一圈草皮边
        } else {
          tmpC.copy(PAL.grassDark).lerp(PAL.grass[0], 0.4);
          tmpC.lerp(PAL.sand, Math.max(0, (depth - 0.6) / 0.4));
          sn = 1 - depth;
        }
        if (grassy < 1 && c <= 0.45) tmpC.lerp(PAL.sand, 1 - grassy);
      } else if (y > SEA_Y - 0.02) {
        tmpC.copy(PAL.sand);
      } else {
        const d = Math.min(1, (SEA_Y - y) / 1.0);
        tmpC.copy(PAL.wet).lerp(PAL.shallow, Math.min(1, d * 1.6)).lerp(PAL.deep, Math.max(0, d - 0.4));
      }
      col.push(tmpC.r, tmpC.g, tmpC.b);
      snow.push(sn);
    }
  }
  // 三角形
  const start = (i) => (i === 0 ? 0 : 1 + (i - 1) * segs);
  for (let k = 0; k < segs; k++) idx.push(0, start(1) + ((k + 1) % segs), start(1) + k);
  for (let i = 1; i < rings.length - 1; i++) {
    const a0 = start(i), b0 = start(i + 1);
    for (let k = 0; k < segs; k++) {
      const k1 = (k + 1) % segs;
      idx.push(a0 + k, a0 + k1, b0 + k, a0 + k1, b0 + k1, b0 + k);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute("snowable", new THREE.Float32BufferAttribute(snow, 1));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  // 海岸线：每个角度上地形穿过海面的半径（给海面的白浪用）
  function shoreR(a) {
    let lo = 0, hi = rMax;
    for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (height(m, a) > SEA_Y) lo = m; else hi = m; }
    return lo;
  }
  return { geo, height, edge, shoreR };
}

// 地形材质：顶点色 + 卡通光照 + 下雪时草地部分变白。
// 陡坡（岩壁）的颜色不用顶点色：网格是 0.085 一格的高度场，一面崖只有两三个顶点高，顶点色会被拉成一条条竖纹。
// 改成在像素里按"世界高度"算水平的岩层：一层一层颜色交替，每层底下一道暗缝、顶上一道亮边，边界带一点噪声起伏。
// v71：草地 / 泥土 / 沙子叠一张斑驳的细节图，岩壁叠石头纹理（look3d.js），小路和崖脚更像真的土和石头
const ROCK = [0x908175, 0xb2a08b, 0x968477, 0xb49c89, 0x837b78].map((h) => new THREE.Color(h));
function terrainMaterial(toon, snowU, library = null, beach = null) {
  const m = toon(0xffffff, { vertexColors: true });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uSnow = snowU;
    sh.uniforms.uRock = { value: ROCK };
    if (surfReady()) bindSurf(sh);
    sh.vertexShader = "attribute float snowable;\nvarying float vSnow;\nvarying vec3 vWPos;\nvarying vec3 vWN;\n" + sh.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\nvSnow = snowable;\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvWN = normalize(mat3(modelMatrix) * objectNormal);");
    sh.fragmentShader = `uniform float uSnow; uniform vec3 uRock[5];
varying float vSnow; varying vec3 vWPos; varying vec3 vWN;
float th(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float tn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(th(i), th(i + vec2(1.0, 0.0)), f.x), mix(th(i + vec2(0.0, 1.0)), th(i + vec2(1.0, 1.0)), f.x), f.y); }
` + (surfReady() ? SURF_GLSL + "#define SURF_ON\n" : "") + sh.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
vec3 surfBump = vec3( 0.0 );
{
  float rockK = smoothstep(0.7, 0.56, normalize(vWN).y) * smoothstep(${(SEA_Y + 0.12).toFixed(2)}, ${(SEA_Y + 0.3).toFixed(2)}, vWPos.y);
  if (rockK > 0.001) {
    float b = (vWPos.y - ${SEA_Y.toFixed(2)}) / 0.27 + tn(vWPos.xz * 1.6) * 0.55 + tn(vWPos.xz * 5.0) * 0.12;
    float band = floor(b), f = fract(b);
    int bi = int(mod(band, 5.0));
    vec3 rc = uRock[0];
    if (bi == 1) rc = uRock[1]; else if (bi == 2) rc = uRock[2]; else if (bi == 3) rc = uRock[3]; else if (bi == 4) rc = uRock[4];
    rc *= 0.93 + 0.12 * tn(vec2(vWPos.x * 4.0 + vWPos.z * 3.0, vWPos.y * 7.0));
    rc *= mix(0.74, 1.0, smoothstep(0.0, 0.1, f));   // 每层底下的暗缝
    rc = mix(rc, rc * 1.12, smoothstep(0.86, 0.95, f)); // 每层顶上的亮边
    ${library ? `rc *= mix(vec3(.94,.96,1.034),vec3(1.08,1.035,.97),smoothstep(.08,.88,f));
    rc *= 1.0-.11*(1.-smoothstep(.0,.17,f));` : ""}
    diffuseColor.rgb = mix(diffuseColor.rgb, rc, rockK);
  }
  ${library ? library.ground : `
  #ifdef SURF_ON
  float green = smoothstep(0.02, 0.2, diffuseColor.g - diffuseColor.r);   // 草地细节轻一点，露土的地方重一点
  if (rockK > 0.5) { vec4 sD = surfDetail(vWPos, normalize(vWN), 0.0, 0.62); diffuseColor.rgb *= sD.a; surfBump = sD.rgb * 1.5; }
  else {
    vec3 gp = vWPos * 0.7;
    vec3 t = texture(uSurf, vec3(gp.xz, 3.0)).rgb, t2 = texture(uSurf, vec3(gp.zx * 0.23 + 0.37, 3.0)).rgb;
    diffuseColor.rgb *= mix(1.0, t.r * 1.992, mix(1.15, 0.8, green)) * mix(1.0, t2.r * 1.992, 0.75);
    surfBump = vec3(t.g - 0.502, 0.0, t.b - 0.502) * mix(2.2, 1.0, green);
  }
  #endif
`}
}
${library ? `float dust = uSnow * vSnow * smoothstep(-.50,-.09,vWPos.y);
float track = 1.-smoothstep(.16,.34,min(vLawn.y,vLawn.z));
diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.76,.865,1.)*(.96+.08*diffuseColor.g),dust*(.96-.29*track));` :
"diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.94, 0.96, 1.0), uSnow * vSnow);"}`).replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n normal = normalize(normal + mat3(viewMatrix) * surfBump * (1.0 - uSnow * vSnow * 0.7));");
    library?.terrain(sh);
    beach?.terrain(sh);
    if (MOOD) { // 湿地面：露土的小路积一点水洼，草地只是暗一些
      bindWet(sh);
      sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>", `{
  float soil = 1.0 - smoothstep(-0.02, 0.06, diffuseColor.g - diffuseColor.r);
  float pud = smoothstep(0.52, 0.66, tn(vWPos.xz * 1.5 + 3.7) * 0.75 + tn(vWPos.xz * 5.0) * 0.25) * soil;
  ${wetLight("normalize(vWN)", "0.25 + soil * 0.5 + pud * 3.0")}
}
#include <opaque_fragment>`);
    }
  };
  m.customProgramCacheKey = () => "terrain-strata-v71" + MOOD + (library ? "|paint" : "");
  return m;
}

const SEASON = season();
export function createWorld({ scene, world, toon, outlined, tag, models = null }) {
  const env = new THREE.Group();
  world.add(env);
  const updaters = [];
  const mk = (geo, color, line = 0.03, extra) => outlined(new THREE.Mesh(geo, toon(color, extra)), line);
  // v41：Blender 模型（顶点色里已经烘焙了暗部）。材质色 = 白，合批时和顶点色相乘
  const trees = [];
  const modelMat = models ? toon(0xffffff, { vertexColors: true }) : null;
  const model = (name, cast = true) => { const m = new THREE.Mesh(models[name], modelMat); m.castShadow = cast; m.receiveShadow = true; return m; };
  const ROCKS = ["rock_a", "rock_b", "rock_c"];
  // 石头：模型是半径 1、平底在 y = 0；r = 半径，squash = 压扁程度（和以前 softRock 一样）
  const rockM = (r, seed, squash = 0.75) => { const m = model(ROCKS[Math.abs(Math.round(seed * 7)) % 3], r > 0.12); m.scale.set(r, r * squash * 1.3, r); return m; };

  /* ------------------------------------------------------------ 地形 */
  // decor3d 下雪时会把 top.material.color 往白色插值；这里用一个"代理"颜色接住它，反推出积雪比例
  const GRASS0 = new THREE.Color(0x9ad978), SNOWC = new THREE.Color(0xf3f7ff);
  const top = { material: { color: GRASS0.clone() } };
  const snowU = { value: 0 };
  if (!paint) updaters.push(() => { snowU.value = Math.max(0, Math.min(1, (top.material.color.r - GRASS0.r) / (SNOWC.r - GRASS0.r))); });
  const beach = paint && models && lagoon?.createLagoon(paint.evening, snowU, MOOD);
  const isl = buildMainIsland({ material: terrainMaterial(toon, snowU, paint, beach) });
  const ground = isl.mesh;
  cullStrips(ground);
  env.add(tag(ground, "ground"));
  // 沙滩：几小堆大小不一的圆石（不是一圈等距的碎石），几枚贝壳、海星，两根浮木。都顺着真实的海岸线摆，避开码头和河口。
  const shellCols = [0xffc4d0, 0xfff1e0, 0xffd9a8];
  const onBeach = (a, inset) => {
    const r = isl.shoreR(a) - inset, x = Math.cos(a) * r, z = Math.sin(a) * r, y = mainHeight(x, z);
    if (angDist(a, DOCK_A) < 0.2 || isl.riverD(x, z) < 0.8 || y > SEA_Y + 0.3) return null;
    return { x, y, z };
  };
  const rockCols = [0xa9b1bb, 0x9ca2ad, 0xbcc1c8]; // v40：沙滩上用偏冷的灰石头，和暖沙子拉开
  [1.1, 2.02, 1.73, 2.83, 0.64].forEach((a0, gi) => { // 5 小堆，每堆 2–3 块
    for (let k = 0; k < 2 + (gi % 2); k++) {
      const p = onBeach(a0 + k * 0.038, 0.22 + k * 0.094);
      if (!p) continue;
      const r = (k === 0 ? 0.17 : 0.09) + hash1(gi * 5 + k) * 0.06;
      const m = models ? rockM(r, gi * 3 + k) : mk(softRock(r, gi * 3 + k), rockCols[(gi + k) % 3], ROCK_LINE, { vertexColors: true });
      m.position.set(p.x, p.y + (models ? -0.01 : rockLift(r)), p.z);
      m.rotation.y = gi + k;
      env.add(m);
    }
  });
  [1.5, 2.8, 3.9, 5.1, 6.0].forEach((a, i) => { // 贝壳
    const p = onBeach(a, 0.5);
    if (!p) return;
    const m = mk(new THREE.ConeGeometry(0.07, 0.06, 7), shellCols[i % 3], 0.015);
    m.position.set(p.x, p.y + 0.03, p.z);
    m.rotation.set(0.3, a * 3, 0.2);
    env.add(m);
  });
  const starShape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? 0.045 : 0.11;
    if (i) starShape.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else starShape.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  const starGeo = new THREE.ExtrudeGeometry(starShape, { depth: 0.025, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 }).rotateX(-Math.PI / 2);
  [[1.79, 0.43, 0xff8a58], [1.13, 0.67, 0xffb36b], [2.03, 0.51, 0xff8fa3]].forEach(([a, inset, c]) => { // 海星
    const p = onBeach(a, inset);
    if (!p) return;
    const m = mk(starGeo, c, 0.012);
    m.position.set(p.x, p.y + 0.005, p.z);
    m.rotation.y = a * 2;
    env.add(m);
  });
  [[1.89, 0.62, 0.78], [1.07, 0.51, 0.56]].forEach(([a, inset, L], i) => { // 浮木
    const p = onBeach(a, inset);
    if (!p) return;
    const log = mk(new THREE.CapsuleGeometry(0.055, L, 4, 8), 0xb9a48c, 0.015);
    log.rotation.set(Math.PI / 2, 0, a + 0.29 - i*0.63);
    log.position.set(p.x, p.y + 0.05, p.z);
    const twig = mk(new THREE.CylinderGeometry(0.02, 0.025, 0.2, 5), 0xa8937a, 0.008);
    twig.position.set(0.04, 0.1 - L * 0.3, 0); twig.rotation.z = -0.9;
    log.add(twig);
    env.add(log);
  });
  // 海里几块大圆石（有的半露出水面），两块顶上长了苔藓
  for (const [x, z, s, moss] of [[-5.9, -2.2, 0.5, 1], [-5.4, -3.6, 0.32, 0], [4.9, -4.6, 0.45, 1], [5.8, -3.2, 0.3, 0], [-4.2, 3.9, 0.35, 0]].map(([x, z, ...r]) => [x * K, z * K, ...r])) {
    const m = models ? rockM(s, x * 3, 0.9) : mk(softRock(s, x * 3, 0.72), 0xa9adb3, ROCK_LINE * 1.3, { vertexColors: true });
    m.position.set(x, SEA_Y + (models ? -s * 0.25 : s * 0.12), z);
    m.rotation.y = x;
    env.add(m);
  }

  const obstacles = [];
  // Low daisies. Five cupped petals and a pollen disc share a single mesh.
  const vertices = [], colors = [], faces = [];
  const flowerPoint = (x,y,z,c) => {
    vertices.push(x,y,z);
    colors.push(c.r,c.g,c.b);
    return vertices.length/3-1;
  };
  const stems = new THREE.Color(0x589743), pollen = new THREE.Color(0xffb82d);
  const petals = [0xfff9df,0xffdc5d,0xfa786c,0xe2baff].map(c=>new THREE.Color(c));
  const drifts = [
    [-4.83,1.85,16],[-3.36,3.91,19],[2.94,4.33,24],[4.15,3.89,14],
    [1.72,-3.45,23],[1.03,-3.8,16],[4.38,-3.09,18],[-3.83,-2.67,11],
    [-5.59,-4.36,14],[-6.27,-2.56,12],[5.93,2.56,14],[-2.45,1.41,12]
  ];
  drifts.forEach(([cx, cz, count], j) => {
    for (let i = 0; i < count * 1.48; i++) {
      const seed = i * 139 + j * 879,
        a = seed * 2.4,
        d = hash1(seed + 2);
      const x = cx + Math.cos(a) * d * 0.89,
        z = cz + Math.sin(a) * d * 0.53;
      const y = mainHeight(x, z),
        r = 0.048 + 0.043 * hash1(seed + 7),
        h = 0.13 + 0.15 * hash1(seed + 1);
      if (
        isl.riverD(x, z) < 0.5 ||
        y < -0.28 ||
        Math.abs(mainHeight(x, z + 0.1) - y) > 0.09 ||
        Math.abs(mainHeight(x + 0.1, z) - y) > 0.09 ||
        lineD(x, z, STONE_PATH) < 0.47
      )
        continue;
      const tint = petals[(i % 4 ? j : j + 1) % 4];
      const centre = flowerPoint(x, y + h + 0.024, z, pollen);
      for (let k = 0; k < 5; k++) {
        const angle = a + (k * 2 * Math.PI) / 5;
        const tip = (offset, length, rise, c) => {
          const u = Math.cos(angle + offset) * r * length,
            v = Math.sin(angle + offset) * r * length;
          return flowerPoint(x + u, y + h + rise - v * 0.51, z + v, c);
        };
        const l = tip(-0.62, 0.36, 0.005, pollen),
          b = tip(0.637, 0.36, 0.005, pollen);
        const l1 = tip(-0.45, 0.84, 0.018, tint),
          mid = tip(0, 1.09, 0.024, tint),
          r1 = tip(0.45, 0.84, 0.018, tint);
        faces.push(centre, b, l, l, b, l1, l1, b, mid, mid, b, r1);
      }
      const foot = flowerPoint(x, y - 0.025, z, stems);
      const leaf = flowerPoint(x + 0.074 * Math.cos(a), y + h * 0.64, z + 0.06 * Math.sin(a), stems);
      const mid = flowerPoint(x, y + h * 0.41, z, stems);
      faces.push(foot, mid, leaf, foot, leaf, mid);
      const l = flowerPoint(x - 0.013, y + h, z, stems),
        b = flowerPoint(x + 0.013, y + h, z, stems);
      faces.push(foot, b, l, foot, l, b);
    }
  });
  // Three cupped leaflets per clover, also used along trailing cliff runners.
  const leafGreen = new THREE.Color();
  function leaflet(x,y,z,a,r,drop) {
    const u=Math.cos(a)*r,v=Math.sin(a)*r;
    const base=flowerPoint(x,y,z,leafGreen.setHex(0x378354));
    for (const [d,w] of [[.45,-.44],[.91,-.36],[1,0],[.91,.36],[.45,.44]]) {
      const k=flowerPoint(x+u*d-v*w,y+r*(.24*Math.abs(w)+d*drop),z+v*d+u*w,
        leafGreen.setHex(d>.7 ? 0x99d455 : 0x62b444));
      if(k>base+1) faces.push(base,k,k-1,base,k-1,k);
    }
  }
  for (const [x,z] of [[-3.7,3.69],[-2.42,1.42],[1.36,-2.42],[3.43,4.25],[3.11,3.99],[-4.46,1.81],[4.3,-3.4],[-.89,3.48]]) {
    for(let k=0;k<29;k++) {
      const a=k*2.4,d=.54*hash1(k+x), px=x+d*Math.sin(a),pz=z+d*Math.cos(a);
      for(let j=0;j<3;j++) leaflet(px,mainHeight(px,pz)+.024,pz,a+j*2.094,.06+.069*hash1(k+z),.31);
    }
  }

  // Broken outcrops. Each mass has a buried foot, a tilted crown and an
  // irregular moss line. Satellite stones follow the local slope.
  function outcrop(x, z, r, rise, seed, moss = true) {
    if (r > 0.34) obstacles.push({ x, z, r: r * 0.79 });
    const src = models?.["rk_" + "abc"[seed % 3]];
    const g = src ? src.clone().scale(r, r, r) : softRock(r, seed, 1);
    const p = g.attributes.position,
      tint = g.attributes.color;
    const base = Math.max(SEA_Y, mainHeight(x, z));
    const dark = new THREE.Color(0x504e5d),
      pale = new THREE.Color(0xa39185);
    const green = new THREE.Color(seed % 2 ? 0x95bf52 : 0x80b568);
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / r,
        v = p.getZ(i) / r,
        t = p.getY(i) / r;
      const k = t + 0.1 * Math.sin(6 * u + seed) + 0.09 * Math.cos(4 * v);
      const c = dark.clone().lerp(pale, Math.max(0, 0.36 + t * 0.86));
      if (moss) c.lerp(green, Math.min(1, Math.max(0, (k - 0.33) * 5)));
      c.multiplyScalar(tint.getX(i) * (0.89 + hash1(i + seed) * 0.19));
      tint.setXYZ(i, c.r, c.g, c.b);
      p.setY(i, (t < 0 ? t * 1.9 : t) * rise + u * 0.13 * r);
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(tagSurf("rock_bank", g), toon(0xffffff, { vertexColors: true }));
    m.position.set(x, base - rise * 0.16, z);
    m.rotation.y = seed * 2.3;
    m.castShadow = m.receiveShadow = true;
    env.add(m);
  }
  const crags = [
    [-2.88,-5.21,0.63,0.81],[-3.45,-5.17,0.62,0.44],[-3.84,-4.8,0.49,0.51],
    [-4.44,-4.55,0.43,0.32],[-1.28,-5.34,0.37,0.56],[-2.82,-5.52,0.59,0.61],[-3.67,-5.43,0.59,0.55],[0.48,-5.46,0.47,0.52],[0.79,-5.38,0.45,0.41],
    // Low, partially buried meadow stones leave furniture pads open.
    [-4.10,4.08,.32,.22],[3.62,4.46,.37,.27],[-5.44,1.91,.27,.19],
    [4.81,-3.44,.44,.29],
  ];
  crags.forEach(([x,z,r,h],i) => outcrop(x,z,r,h,i+3));

  // A stack of broad sedimentary shelves with offset seams and rounded lips.
  // The long axis follows the shore. The bottom course extends into the seabed.
  const rockShelves = [];
  function ledge(x,z,width,depth,top,angle,seed) {
    const pos = [], col = [], idx = [], sides = 16;
    const trails = [];
    const layers = Math.max(2,Math.ceil((top-SEA_Y)/.53));
    const stone = new THREE.Color(), moss = new THREE.Color(0x8db953);
    for (let level=0;level<layers;level++) {
      const shade = [0x847878,0xa08b7e,0x8a8081,0xbaa08b][(level+seed)%4];
      const f = level/layers, step = (top-SEA_Y)/layers;
      const rings = [[0,.89,.62],[.16,.99,.88],[.68,1,1],[.96,.93,1.08],[1,.75,1.03],[1.02,0,1]];
      rings.forEach(([t,scale,light],j)=>{
        for(let k=0;k<sides;k++) {
          const a=k*2*Math.PI/sides, r=scale*(1-.26*f)*(.91+.14*hash1(seed*41+k)+.08*Math.cos(a*3+level));
          const u=r*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.7, v=r*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.7;
          const y=SEA_Y+(level+t)*step+(.12+.095*Math.sin(seed))*u+.08*v+(j===0 ? level===0 ? -.68 : -.09 : 0);
          const n=pos.length/3;
          pos.push(width*(u+.09*Math.sin(seed+level)), y, depth*(v-.27*f));
          // Trace the exposed lip down through each actual course.
          if (seed>=9 && k>=2 && k<=6 && j>0 && j<5) {
            const [dx,dy,dz]=pos.slice(-3);
            (trails[k] ||= []).push(new THREE.Vector3(dx,dy,dz+.023)
              .applyAxisAngle(new THREE.Vector3(0,1,0),angle).add(new THREE.Vector3(x,0,z)));
          }
          stone.setHex(shade).lerp(moss, level===layers-1 ? (j>=4 ? .86 : j===3 ? .08+.68*hash1(seed+k) : 0) : 0);
          stone.multiplyScalar(light*(.89+.16*hash1(k+seed))).toArray(col,n*3);
          if(j) {
            const m=k===sides-1?n-sides+1:n+1;
            idx.push(n-sides,n,m-sides,m-sides,n,m);
          }
        }
      });
    }
    trails.forEach((path,k)=>{
      if(hash1(seed*13+k)<.36) return;
      const curve=new THREE.CatmullRomCurve3(path.reverse());
      const length=.29+.51*hash1(seed+k*7);
      for(let j=0;j<length*22;j++) {
        const v=curve.getPointAt(j/22);
        const dir=angle+(j%2 ? .49 : 2.65);
        leaflet(v.x,v.y,v.z,dir,.158*(1-j/30),-.72);
        leaflet(v.x,v.y,v.z,dir+.49,.104*(1-j/30),-1);
      }
    });
    const g=new THREE.BufferGeometry();
    g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
    g.setAttribute("color",new THREE.Float32BufferAttribute(col,3));
    g.setIndex(idx);g.computeVertexNormals();
    const m=new THREE.Mesh(tagSurf("cliff_shelf",g),toon(0xffffff,{vertexColors:true}));
    m.rotation.y=angle;m.position.set(x,0,z);
    m.receiveShadow=m.castShadow=true;
    env.add(m);
    rockShelves.push(m);
    m.updateWorldMatrix(true,false);
    obstacles.push({x,z,r:depth*.75});
  }
  const shelves = [
    [-8.12,-3.62,1.13,.87,.18,.14],[-7.51,-3.21,.72,.52,-.25,.25],
    [-7.36,2.49,1.12,.86,.16,-.77],[-7.81,2.91,.79,.7,-.24,-.35],
    [-4.47,6.38,1.16,.71,.02,1.08],[-4.01,7.27,.82,.61,-.39,.32],
    [5.51,6.07,1.04,.81,.06,1.49],[5.53,6.96,.86,.66,-.26,.98],
    [8.58,1.24,1.36,.96,.47,1.18],
    [8.29,2.06,.89,.81,-.18,.89],[8.29,-1.57,1.18,.71,.06,1.81],
    [6.9,-4.12,.83,.72,.1,1.1],[7.06,-6.15,1.44,.73,.92,1.76],
    [6.48,-7.63,1.22,.77,.35,2.32],[5.36,-9.15,1.29,.82,.94,2.61],
    [3.65,-10.05,1.45,.84,.5,2.82],[2.12,-10.72,.95,.58,-.21,2.98],
    [-.84,-11.32,1.57,.91,.99,3.29],[-2.21,-11.52,.96,.73,.17,3.03],
    [-4.73,-10.14,1.25,.74,.64,3.99],[-6.35,-8.16,1.13,.82,.42,4.23]
  ];
  shelves.forEach((args,i)=>ledge(...args,i));

  const blooms = new THREE.BufferGeometry();
  blooms.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  blooms.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  blooms.setIndex(faces);
  blooms.computeVertexNormals();
  const daisies = new THREE.Mesh(blooms, toon(0xffffff, { vertexColors: true }));
  daisies.receiveShadow = true;
  env.add(daisies);

  // Banks of flowering shrubs gather on the moist side of each outcrop.
  if (models?.sk2_azalea) {
    tagSurf("bush_flowers",models.sk2_azalea);
    for (const [x,z,r] of [
      [-3.48,-5.51,.39],[-3.81,-4.69,.34],[-4.5,-4.27,.45],[-5.14,-3.97,.36],
      [-5.93,-3.22,.36],[-6.6,-3.42,.49],[-6.97,-3.4,.38],[-6.23,-2.04,.31],
      [0.41,-5.42,.39],[0.96,-5.56,.35],[3.62,-5.02,.33],[4.19,-4.33,.49],
      [5.2,-4.07,.36],[6.31,-2.46,.51],[7.31,.51,.45],[7.19,1.5,.52],
      [6.89,1.85,.39],[5.52,5.41,.48],[5.07,5.83,.37], [4.69,5.99,.41],
      [-4.81,5.51,.44],[-4.45,6.19,.49],[-6.46,2.24,.42],[-6.99,2.32,.54],
      [-7.35,-4.1,.38],[-6.13,-6.45,.56],[-5.41,-6.6,.33]
    ]) {
      const m = model("sk2_azalea");
      if (paint) trees.push(m);
      m.position.set(x,mainHeight(x,z)-r*0.16,z);
      m.scale.set(r*1.13,r,r); m.rotation.y=x*3.1;
      env.add(m);
    }
  }

  // 雾：远处的小岛有点空气感（颜色跟天色走）
  // v71：起雾的地方往前提，对面的岛明显淡下去，前后分得开
  scene.fog = new THREE.Fog(0xc4e9ff, (CLASSIC ? 24 : 12) * K, (CLASSIC ? 46 : 40) * K);

  /* ------------------------------------------------------------ 海 */
  // Signed distance in island coordinates. Unlike a polar radius, this
  // stays continuous across sheltered bays and the backs of headlands.
  // Pack into two normalized bytes so filtering needs no float extension.
  const size = 384, shoreData = new Uint8Array(size * size * 2);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const x = ((i + 0.5) / size - 0.5) * 36, z = ((j + 0.5) / size - 0.5) * 36;
    const d = Math.round(65535 * THREE.MathUtils.clamp((isl.coastSD(x, z) + 2) / 10, 0, 1));
    const k = (j * size + i) * 2;
    shoreData[k] = d >> 8;
    shoreData[k + 1] = d & 255;
  }
  const shoreTex = new THREE.DataTexture(shoreData, size, size, THREE.RGFormat);
  shoreTex.minFilter = shoreTex.magFilter = THREE.LinearFilter;
  shoreTex.needsUpdate = true;
  // 太阳 / 月亮在天上的"画面位置"（低低地挂在天边），海面上的倒影光带、天空里的日月都用它
  const SUN_DIR = new THREE.Vector3(-0.42, 0.26, -1).normalize();
  const SUN_EL = { day: 0.42, dawn: 0.09, dusk: 0.08, night: 0.12 }; // 日月离海平线多高（弧度）
  let sunEl = 0.25, sunAz = Math.atan2(SUN_DIR.x, -SUN_DIR.z);
  const seaU = {
    uT: { value: 0 }, uShore: { value: shoreTex }, uMouth: { value: new THREE.Vector2(-6.29, -1.1) }, // 溪水入海口：这里不画白浪
    uShallow: { value: new THREE.Color(0x7ce6d8) }, uDeep: { value: new THREE.Color(0x3d9ee6) },
    uFoam: { value: new THREE.Color(0xffffff) }, uFar: { value: new THREE.Color(0xbfe8ff) },
    uSunDir: { value: SUN_DIR }, uSpec: { value: new THREE.Color(0xfff6d8) }, uSpecK: { value: 0.6 }, uGlint: { value: 0.7 },
    uCamAz: { value: 0 }, uNear: { value: 0 },
    // v94 小岛浮现（rise3d.js）：平时 uRise = 0，下面那段不算。uLevel = 现在的海面高度，uH = 地形高度图
    uRise: { value: 0 }, uLevel: { value: SEA_Y }, uH: { value: null }, uGlow: { value: 0 }, uRing: { value: new THREE.Vector4() },
  };
  // [浅水, 深水, 远处(=天边), 倒影颜色, 倒影强度, 闪点强度, 浪花]
  const SEA_COLS = {
    dawn: [0x8fded2, 0x5a92d6, 0xffd9c2, 0xffd2a8, 0.75, 0.5, 0xffffff], day: [0x7ce6d8, 0x3d9ee6, 0xc4e9ff, 0xfff6d8, 0.55, 0.65, 0xffffff],
    dusk: [0x86c4cc, 0x4f6fb0, 0xffc1a8, 0xffb07a, 0.85, 0.35, 0xfff0e6], night: CLASSIC ? [0x245c78, 0x13244c, 0x26305e, 0xdfe6ff, 0.7, 0.1, 0x7f8cc0] : [0x3e84a4, 0x335a96, 0x3a4a86, 0xdfe6ff, 0.7, 0.1, 0x93a4d4], // v75：夜里的海不再是黑的
    ...(MOOD && { // 西雅图：海湾的蓝，清亮一点
      dawn: [0x9cdcd8, 0x6a9ed0, 0xffe2d4, 0xffdcc0, 0.6, 0.4, 0xffffff], day: [0x92e2d8, 0x4a9dcc, 0xd8effa, 0xffffff, 0.5, 0.6, 0xffffff],
      dusk: [0x9ccad8, 0x6a86be, 0xffd2c6, 0xffc4a0, 0.7, 0.35, 0xfff2ec], night: [0x4488a8, 0x3a629c, 0x4c5f9a, 0xdfe6ff, 0.6, 0.1, 0x93a4d4],
    }),
  };
  const sea = new THREE.Mesh(new THREE.CircleGeometry(48, 96), new THREE.ShaderMaterial({
    uniforms: seaU, transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vP; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.); vP = w.xz; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `
      varying vec2 vP; varying vec3 vW; uniform float uT; uniform sampler2D uShore; uniform vec2 uMouth; uniform vec3 uShallow, uDeep, uFoam, uFar;
      uniform vec3 uSunDir, uSpec; uniform float uSpecK, uGlint, uCamAz, uNear, uRise, uLevel, uGlow; uniform sampler2D uH; uniform vec4 uRing;
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      // 一格里一道细细的横向短线（长度、位置随机，慢慢一闪一闪）；thr 越小线越多
      float dashes(vec2 g, float thr, float tt){
        vec2 cell = floor(g), f = fract(g) - 0.5;
        float rn = hh(cell), life = 0.5 + 0.5 * sin(tt * (0.8 + rn * 1.5) + rn * 40.0);
        float len = (0.18 + 0.22 * hh(cell + 3.1)) * life * step(thr, rn);
        return (1.0 - smoothstep(0.05, 0.11, abs(f.y + (hh(cell + 5.7) - 0.5) * 0.5))) * (1.0 - smoothstep(len - 0.06, len, abs(f.x + (rn - 0.5) * 0.4)));
      }
      void main(){
        float r = length(vP), a = atan(vP.y, vP.x);
        float n = sin(vP.x*1.3 + uT*0.7)*0.5 + sin(vP.y*1.6 - uT*0.55)*0.5;
        vec2 coast = texture2D(uShore, vP / 36.0 + 0.5).rg;
        float d = dot(coast, vec2(256.0, 1.0)) * (10.0 / 257.0) - 2.0;
        float aa = max(0.027, 0.7 * fwidth(d)), churn = 0.0;
        if (uRise > 0.0) { // 小岛还没完全升起来：水有多深按"海面 - 地形"算，白浪跟着水面一路往下退
          vec2 hq = texture2D(uH, vP / 36.0 + 0.5).rg;
          float wd = uLevel - (dot(hq, vec2(256.0, 1.0)) * (10.0 / 257.0) - 2.5);
          churn = sin(vP.x*3.1 + uT*2.3) * sin(vP.y*3.7 - uT*1.9) * 0.5 + sin(vP.x*7.3 - uT*3.1 + vP.y*2.0) * sin(vP.y*6.1 + uT*2.7) * 0.5;
          float d2 = wd * 1.5 + churn * 0.16 * step(0.0, wd);
          d = mix(d, min(d2, 3.1 + 0.5 * n), uRise); aa = max(aa, 0.05 * uRise);
        }
        float depth = clamp((d + n*0.35) / 5.0, 0., 1.);
        depth = mix(depth, (floor(depth*5.) + smoothstep(.22,.78,fract(depth*5.))) / 5., .58);             // 卡通色阶
        vec3 col = mix(uShallow, uDeep, depth);
        float edge = 0.18 + 0.07*sin(a*9.0 + uT*1.4) + 0.04*sin(a*23.0 - uT) + uRise * 0.16;
        float mouth = smoothstep(.23,.83,length((vP-uMouth)*vec2(.8,1.)));
        float foam = (1.0 - smoothstep(edge-aa,edge+aa,d)) * smoothstep(-.13,.02,d) * mouth * .91; // 贴着沙滩的白浪
        // 第二道浅浪线：离岸一点、跟着呼吸一进一退
        float ph = 0.5 + 0.5 * sin(uT * 0.8);
        float foam2 = (1.0 - smoothstep(.01,.045+aa, abs(d - 0.34 - ph * 0.22 - 0.05 * sin(a * 13.0 + uT)))) * (0.35 + 0.4 * (1.0 - ph));
        // v32 小波纹：和画面水平方向平行的一道道短线（像手绘的水纹），每道慢慢出现、消失；远处淡掉免得闪
        float ca = cos(uCamAz), sa = sin(uCamAz);
        vec2 q = vec2(vP.x * ca - vP.y * sa, vP.x * sa + vP.y * ca);   // 转到"画面水平 = x"
        q += vec2(uT * 0.08, uT * 0.03);
        float wav = dashes(q * vec2(0.9, 2.4), 0.45, uT);
        float camD = length(vW.xz - cameraPosition.xz);
        wav *= (1.0 - smoothstep(8.0 + uNear * 4.0, 18.0 + uNear * 6.0, camD)) * step(0.3, d);
        col = mix(col, uFoam, wav * 0.22 * (0.5 + 0.5 * uGlint));
        col = mix(col, uFoam, max(foam, foam2 * mouth));
        if (uRise > 0.0) { // 水底透上来的光，和一圈圈推出去的浪
          float near = exp(-r * r / 46.0);
          col += (uShallow * 0.75 + uSpec * 0.25) * uGlow * near * (0.55 + 0.45 * abs(churn));
          vec3 rr = abs(r + churn * 0.22 - uRing.xyz * 15.0);
          vec3 rw = (1.0 - smoothstep(vec3(0.05), vec3(0.26), rr)) * (1.0 - uRing.xyz) * step(0.001, uRing.xyz);
          col = mix(col, uFoam, clamp((rw.x + rw.y + rw.z) * uRise * 0.75, 0.0, 0.85));
        }
        // 日 / 月的倒影：一条朝着日月、碎成一片片的光带（宽一点的柔光 + 闪烁的亮片）
        vec3 nw = normalize(vec3(cos(vP.x*2.3 + uT*1.2)*0.2 + cos(vP.y*3.1 - uT*0.8)*0.14 + cos(vP.x*7.1 - uT*2.1)*0.07, 1.0, cos(vP.y*2.1 + uT)*0.2 + cos((vP.x+vP.y)*2.7 - uT*1.3)*0.12 + cos(vP.y*6.3 + uT*1.7)*0.07));
        vec3 V = normalize(vW - cameraPosition), R = reflect(V, nw);
        float sd = max(dot(R, uSunDir), 0.0);
        float soft = pow(sd, 14.0);
        float tw = dashes(q * vec2(1.3, 4.5) + vec2(0.0, uT * 0.05), 0.25, uT * 2.5);
        // 倒影光带：从日月正下方的海平线一直铺到镜头跟前（宽度按真实距离算，近处宽、远处窄成一条线）
        vec2 hv = vW.xz - cameraPosition.xz, sh = normalize(uSunDir.xz);
        float along = dot(hv, sh), lat = abs(hv.x * sh.y - hv.y * sh.x);
        float wid = 0.9 + along * 0.05;
        float column = step(0.0, along) * (1.0 - smoothstep(wid * 0.55, wid, lat + 0.25 * sin(along * 1.7 + uT * 1.3))) * (0.55 + 0.45 * smoothstep(0.0, 0.5, uSunDir.y < 0.3 ? 1.0 : 0.3));
        float sparkle = tw * max(step(0.5, pow(sd, 40.0) * 1.3), column) * step(0.0, d);
        col += uSpec * column * 0.18 * uSpecK * step(0.0, d);
        col = mix(col, uFar, smoothstep(14.0, 40.0, r) * 0.75);
        col += uSpec * soft * 0.16 * uSpecK;
        col = mix(col, uSpec, sparkle * uSpecK);
        float a0 = max(foam, mix(0.42, 1.0, smoothstep(0.0, 1.18, d)));
        gl_FragColor = vec4(col, max(sparkle * uSpecK, (1.0 - smoothstep(30.0, 46.0, r)) * a0));
      }`,
  }));
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = SEA_Y;
  sea.renderOrder = 1;
  const backdropMaterial = sea.material;
  beach?.apply(sea, DOCK);
  env.add(tag(sea, "sea"));
  updaters.push((t) => { seaU.uT.value = t; });

  /* ------------------------------------------------------------ 瀑布、水潭、小河、小桥（island3d.js） */
  const water = buildWater({ toon, outlined, models });
  env.add(water.group);
  updaters.push((t) => water.update(t));

  /* ------------------------------------------------------------ 高台上的树 */
  // v37 蓬松树：树干 + 两根枝杈，树冠是几团"芯" + 外面一层叶簇卡片（foliage3d，所有树一次绘制）
  const foliage = createFoliage({ toon, parent: env, snowU });
  updaters.push((t) => foliage.tick(t));
  // v39：大树、松树在草地上投影（只有实心的树干和树冠芯投，叶片卡片和描边不投；合批后影子只多一次绘制）
  const casts = (g) => g.traverse((m) => { if (m.isMesh && m.material.side !== THREE.BackSide && !m.material.transparent) m.castShadow = true; });
  const dim = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();
  const roundTree = (r, c1, c2) => {
    const g = new THREE.Group();
    const tr = mk(new THREE.CylinderGeometry(0.06, 0.12, 0.75, 8), 0x7d5236, 0.02);
    tr.position.y = 0.37;
    g.add(tr);
    for (const [a, len] of [[0.7, 0.32], [-0.8, 0.28]]) {
      const b = mk(new THREE.CylinderGeometry(0.025, 0.045, len, 6), 0x7d5236, 0.012);
      b.position.set(Math.sin(a) * len * 0.45, 0.62 + len * 0.3, 0); b.rotation.z = -a; g.add(b);
    }
    g.userData.clusters = [];
    for (const [dx, dy, dz, rr, c] of [[0, 0.95, 0, r, c1], [r * 0.62, 0.8, r * 0.2, r * 0.72, c2], [-r * 0.58, 0.82, r * 0.15, r * 0.7, c2], [0.05, 1.25, -r * 0.3, r * 0.66, c1], [-0.1, 0.85, r * 0.55, r * 0.6, c1]]) {
      const m = canopyCore(toon, rr, c);
      m.position.set(dx, dy, dz);
      g.add(m);
      g.userData.clusters.push([new THREE.Vector3(dx, dy, dz), rr, leafCols(c)]);
    }
    return g;
  };
  // 树放好位置以后，把它的树冠团换算到 env 坐标，铺叶片
  const leafify = (t) => {
    if (paint && models) trees.push(t);
    if (!t.userData.clusters) return;
    t.updateWorldMatrix(true, false); env.updateWorldMatrix(true, false);
    const inv = new THREE.Matrix4().copy(env.matrixWorld).invert(), m = new THREE.Matrix4().multiplyMatrices(inv, t.matrixWorld);
    const sc = new THREE.Vector3().setFromMatrixScale(m).x;
    for (const [c, r, cols] of t.userData.clusters) foliage.cluster(c.clone().applyMatrix4(m), r * sc, cols);
  };
  const pine = (h, c) => {
    const g = new THREE.Group();
    const tr = mk(new THREE.CylinderGeometry(0.05, 0.08, 0.3, 6), 0x8a5a3b, 0.015);
    tr.position.y = 0.15; g.add(tr);
    // v37：四层，每层下沿一圈锯齿往下垂，下面的层暗、上面亮
    for (let i = 0; i < 4; i++) {
      const r0 = 0.46 - i * 0.09, hh = h * (0.4 - i * 0.03);
      const geo = new THREE.ConeGeometry(r0, hh, 14, 1);
      const pos = geo.attributes.position;
      for (let v = 0; v < pos.count; v++) {
        if (pos.getY(v) > -hh / 2 + 1e-4) continue;
        const a = Math.atan2(pos.getZ(v), pos.getX(v)), k = Math.round(((a + Math.PI) / (Math.PI * 2)) * 14) % 2 ? 0.8 : 1.05;
        pos.setX(v, pos.getX(v) * k); pos.setZ(v, pos.getZ(v) * k); pos.setY(v, pos.getY(v) - (k > 1 ? 0.06 : 0));
      }
      geo.computeVertexNormals();
      const cn = mk(geo, new THREE.Color(c).multiplyScalar(0.78 + i * 0.1).getHex(), 0.022);
      cn.position.y = 0.32 + i * h * 0.2; cn.rotation.y = i * 0.7; g.add(cn);
    }
    return g;
  };
  const MOOD_PINES = [[-2.48, -6.18, "p", 0.9], [0.76, -6.48, "p", 1.1], [1.72, -6.13, "p", 0.9], [-3.3, -4.6, "p", 0.85]].map(([x, z, k, s]) => [x * K, z * K, k, s]);
  // The cap stone can stand above the sampled terrain at the headlands.
  const down = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(0,-1,0));
  for (const [x, z, kind, s] of [[-2.55, -4.4, "r", 1.0], [-2.17, -6.38, "r", 1.05], [2.75, -5.9, "r", 0.85], [-3.2, -5.25, "p", 1.0],
    [2.26, -6.04, "p", 1.1], [3.12, -5.78, "p", 0.9], [-2.75, -6.1, "r", 0.8],[-4.43,-3.04,"p",1.08],[-4.09,-3.63,"r",0.91],
    [4.02,-2.13,"p",1.12],[4.86,-0.3,"p",1.38],[4.55,0.47,"p",0.94],[5.15,0.72,"p",0.65],[3.28,3.58,"p",0.87],[-4.52,1.74,"r",0.7],
    [-1.76,-6.56,"p",1.04],[0.22,-6.54,"p",1.13]].map(([x, z, ...r]) => [x * K, z * K, ...r]).concat(MOOD ? MOOD_PINES : []).map(([x, z, k, s], i) => [x, z, MOOD && i !== 1 ? "p" : k, MOOD ? s * (1.25 + 0.35 * hash1(i * 2.3)) : s])) {
    const SEASON_TREE = { autumn: [[0xe9a03b, 0xf2c14e], [0xd9673a, 0xef8a4a]], spring: [[0xf7a8c4, 0xffc4d8]] }[SEASON];
    const tint = kind === "r" && SEASON_TREE && (x * 7 + z * 3) % 2 < 1.1 ? SEASON_TREE[Math.abs(Math.round(x)) % SEASON_TREE.length] : null;
    const t = models && !tint ? model(kind === "r" ? ["tree_a", "tree_b", "tree_c"][Math.abs(Math.round(x * 3 + z)) % 3] : "pine")
      : kind === "r" ? roundTree(0.48, tint ? tint[0] : 0x5cb86d, tint ? tint[1] : 0x6fcf86) : pine(1.3, 0x4fa86a);
    // Seat the trunk on the downhill side, including the taller Seattle pines.
    const y = mainHeight(x, z),
      foot = 0.13 * s;
    const low = Math.min(y, mainHeight(x - foot, z), mainHeight(x + foot, z), mainHeight(x, z - foot), mainHeight(x, z + foot));
    down.ray.origin.set(x, 4, z);
    const cap = down.intersectObjects(rockShelves, false)[0];
    t.position.set(x, Math.max(y - 0.24, low - 0.035, cap ? cap.point.y - .08 : -Infinity), z);
    obstacles.push({ x, z, r: 0.22 * s });
    t.scale.setScalar(s * TREE);
    t.rotation.y = x * 3;
    casts(t);
    env.add(t);
    leafify(t);
  }

  /* ------------------------------------------------------------ 高台上的小木屋 + 木梯 + 踏脚石（home3d.js） */
  const home = buildHome({ toon, outlined, heightAt: mainHeight, tag, models });
  env.add(home.root);
  const caps = paint && models?.cabin?.userData.atlas ? snowCaps(world, home.roofSupports, snowU, paint.evening) : null;
  if (caps) updaters.push(caps.update);
  updaters.push((t, dt) => home.update(t, dt));

  /* ------------------------------------------------------------ 码头 */
  const dock = new THREE.Group();
  const len = DOCK.tip.length() - DOCK.base.length() + 0.5;
  // v41 木板：不描边以后木板之间分不清、显得平，所以给木板画一张木纹贴图（深色板边 + 几道木纹 + 钉子），
  // 每块颜色略不同、高低略不齐；所有木板合成一个网格（一次绘制）
  // v44：木板下面的结构（纵梁、带青苔和绳圈的桩、斜撑）和尽头的绳卷、小木桶、灯杆用 Blender 做的模型
  if (models && models.dock) dock.add(model("dock"));
  {
    const c = document.createElement("canvas"); c.width = 256; c.height = 64;
    const g = c.getContext("2d");
    g.fillStyle = "#d9b48a"; g.fillRect(0, 0, 256, 64);
    let sd = 5; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 9; i++) { // 木纹：横向的波浪细线
      const y0 = 6 + r() * 52, a = 1.5 + r() * 3, f = 0.02 + r() * 0.03, ph = r() * 6;
      g.strokeStyle = `rgba(120,78,44,${0.18 + r() * 0.2})`; g.lineWidth = 1 + r() * 1.5;
      g.beginPath(); for (let x = 0; x <= 256; x += 8) g.lineTo(x, y0 + Math.sin(x * f + ph) * a); g.stroke();
    }
    g.fillStyle = "rgba(110,70,40,.45)"; g.beginPath(); g.ellipse(70 + r() * 120, 20 + r() * 24, 7, 4, 0, 0, Math.PI * 2); g.fill(); // 木节
    const eg = (x0, y0, x1, y1) => g.createLinearGradient(x0, y0, x1, y1);
    let gr = eg(0, 0, 0, 64); gr.addColorStop(0, "rgba(255,240,215,.45)"); gr.addColorStop(0.12, "rgba(255,240,215,0)"); gr.addColorStop(0.82, "rgba(90,55,30,0)"); gr.addColorStop(1, "rgba(90,55,30,.75)");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 64); // 上沿亮、下沿暗：木板之间有缝
    gr = eg(0, 0, 256, 0); gr.addColorStop(0, "rgba(90,55,30,.55)"); gr.addColorStop(0.04, "rgba(90,55,30,0)"); gr.addColorStop(0.96, "rgba(90,55,30,0)"); gr.addColorStop(1, "rgba(90,55,30,.55)");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 64);
    g.fillStyle = "#6b5a4a"; for (const x of [14, 242]) for (const y of [22, 42]) { g.beginPath(); g.arc(x, y, 2.6, 0, Math.PI * 2); g.fill(); } // 钉子
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const geos = [], m4 = new THREE.Matrix4(), tint = [[1, 1, 1], [0.92, 0.88, 0.84], [1.04, 1.0, 0.95], [0.96, 0.93, 0.9]];
    for (let i = 0; i < Math.round(len / 0.24); i++) {
      const b = new THREE.BoxGeometry(0.62, 0.07, 0.21);
      b.applyMatrix4(m4.makeRotationZ((hash1(i) - 0.5) * 0.04).setPosition(0, -0.02 + (hash1(i + 9) - 0.5) * 0.012, 0.12 + i * 0.24));
      const t = tint[Math.floor(hash1(i * 3.3) * 4)], n = b.attributes.position.count;
      b.setAttribute("color", new THREE.BufferAttribute(new Float32Array(Array.from({ length: n * 3 }, (_, k) => t[k % 3])), 3));
      geos.push(b);
    }
    const planks = new THREE.Mesh(mergeGeometries(geos), toon(0xffffff, { map: tex, vertexColors: true }));
    planks.receiveShadow = true;
    dock.add(planks);
  }
  const postZ = []; for (let z = 0.5; z < len - 0.6; z += 1.1) postZ.push(z); postZ.push(len - 0.1); // v26：码头变长，柱子按间距排
  if (!(models && models.dock)) for (const s of [-1, 1]) for (const z of postZ) {
    const post = mk(new THREE.CylinderGeometry(0.05, 0.06, 1.6, 7), 0x9a6f4a, 0.015);
    post.position.set(s * 0.3, -0.75, z);
    dock.add(post);
  }
  const lantern = new THREE.Group(); // 码头尽头的小灯笼，晚上亮
  const lPole = mk(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 6), 0x7a5a3e, 0.012);
  lPole.position.y = 0.27;
  const lBox = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe2a0 }));
  lBox.position.y = 0.58;
  const lLight = new THREE.PointLight(CLASSIC ? 0xffc870 : 0xff9a45, 0, CLASSIC ? 3 : 4.5, 1.6);
  lLight.position.y = 0.6;
  const lGlow = glowSprite(0xffc870, 1.1);
  lGlow.position.y = 0.58;
  lBox.userData.dynamic = true;
  lantern.add(...(models && models.dock ? [] : [lPole]), lBox, lLight, lGlow);
  lantern.position.set(0.3, 0, len - 0.1);
  dock.add(lantern);
  dock.position.copy(DOCK.base);
  dock.rotation.y = Math.atan2(DOCK.dir.x, DOCK.dir.z);
  env.add(tag(dock, "dock"));

  /* ------------------------------------------------------------ 草丛（实例化，跟着风摆） */
  // Shared keep-outs for the model grass and the continuous lawn.
  function clearSite(x, z, h) {
    if (h < -0.64 || Math.abs(mainHeight(x + 0.12, z) - h) > 0.11 || Math.abs(mainHeight(x, z + 0.12) - h) > 0.11) return false;
    return isl.riverD(x, z) >= 0.65 && Math.hypot(x - POOL.x, z - POOL.z) >= 1;
  }
  function meadowSite(x, z) {
    return (
      lineD(x, z, STONE_PATH) >= 0.49 &&
      !PATH_LINES.some((pl) => lineD(x, z, pl) < 0.3) &&
      !nearHome(x, z, 0.62) &&
      !(Math.abs(x - LADDER.x) < 0.62 && z < -4 && z > -6.4) &&
      Math.hypot(x - 0.35 * K, z - 0.75 * K) >= 0.7 &&
      Math.hypot(x + 1.55 * K, z + 0.85 * K) >= 1.3 &&
      (Math.abs(x - FIELD.x) >= FIELD.w / 2 + 0.25 || Math.abs(z - FIELD.z) >= FIELD.d / 2 + 0.25)
    );
  }
  function offFarm(x, z) {
    return (
      Math.hypot(Math.max(0, Math.abs(x - FARM.x) - 0.85), Math.max(0, Math.abs(z - FARM.z) - 0.85)) >= 0.15 &&
      Math.hypot(Math.max(0, Math.abs(x - FARM2.x) - FARM2.half), Math.max(0, Math.abs(z - FARM2.z) - FARM2.half)) >= 0.15
    );
  }
  const meadow = paint?.plant({
    env,
    toon,
    snow: snowU,
    noise: vnoise2,
    heightAt: mainHeight,
    site(x, z, h) {
      if (!clearSite(x, z, h) || isl.creekD(x, z) < 0.38 || !offFarm(x, z)) return false;
      if (Math.abs(x - LADDER.x) < 0.6 && z < -4.076 && z > -5.95) return false;
      if (z > DOCK.base.z - 0.11 && Math.abs(x * DOCK.dir.z - z * DOCK.dir.x) < 0.51) return false;
      if (Math.hypot(x + 1.55 * K, z + 0.85 * K) < 1.18) return false;
      if (Math.abs(x - FIELD.x) < FIELD.w / 2 + 0.2 && Math.abs(z - FIELD.z) < FIELD.d / 2 + 0.2) return false;
      return !nearHome(x, z, -0.16);
    },
    cut(x, z) {
      let d = Infinity;
      if (z > -0.94) for (const line of PATH_LINES) d = Math.min(d, lineD(x, z, line) - 0.223);
      if (z < 1.12 && Math.abs(x) < 1.8) {
        d = Math.min(d, lineD(x, z, STONE_PATH) - 0.206);
        for (const m of home.stones) d = Math.min(d, Math.hypot(x - m.position.x, z - m.position.z) - m.scale.x * 0.98);
      }
      if (z < -5.55) d = Math.min(d, Math.hypot(x - 0.47, z + 6.47) - 0.43);
      if (d < 0) return 0;
      return Math.min(z < -5.5 ? 0.81 : 1, 0.43 + 3.27 * d);
    },
    stones: home.stones,
    ladder: home.ladder,
    rocks: crags,
  });
  if (meadow) updaters.push(meadow.update);
  const camP = new THREE.Vector3(),
    fr = new THREE.Frustum();
  const cullBlades = meadow ? meadow.cull : modelGrass();
  let cullTulips;
  function cullGrass(camera, quality) {
    camera.updateMatrixWorld();
    cullTulips(camera);
    camera.getWorldPosition(camP);
    if (!CLASSIC) {
      // Keep the fog beyond the player, including when the camera pulls back.
      const dist = camP.length();
      scene.fog.near = meadow ? Math.max(9.6, 1.26 * dist - 2.4) : Math.max(12 * K, dist + 4 * K);
      scene.fog.far = scene.fog.near + (meadow ? 55 : 28 * K);
      scene.fog.near *= 1 - 0.35 * overcast; // 下雪天看不远
      scene.fog.far *= 1 - 0.42 * overcast;
    }
    cullBlades(camera, quality);
  }

  function modelGrass() {
    // v37：草叶是一条弯弯的、越往上越细的叶片（4 段），一丛 5 片往外散开；根部暗、叶尖亮，和地面接得上
    const blade = (() => {
      const g = new THREE.BufferGeometry(), P = [], I = [], SEG = 4, H = 0.27, W0 = 0.05;
      for (let i = 0; i <= SEG; i++) {
        const k = i / SEG, w = W0 * (1 - k) * (1 - k * 0.15), y = H * k, bend = 0.09 * k * k;
        P.push(-w / 2, y, bend, w / 2, y, bend);
        if (i < SEG) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      }
      g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
      // 法线统一朝上偏外，草丛整体受光更柔和，不会一片亮一片黑
      const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setXYZ(i, 0, 0.85, 0.5);
      return g;
    })();
    const tuftGeo = mergeGeometries([0, 1, 2, 3, 4].map((i) => {
      const g = blade.clone(); const a = (i / 5) * Math.PI * 2 + (i % 2) * 0.4;
      g.rotateX(-0.12 - (i % 3) * 0.08); g.rotateY(a); g.scale(1, 0.75 + ((i * 37) % 5) * 0.1, 1);
      return g;
    }));
    const grassMat = toon(0xffffff, { side: THREE.DoubleSide });
    const windU = { value: 0 };
    grassMat.onBeforeCompile = (sh) => {
      sh.uniforms.uWind = windU;
      sh.uniforms.uSnow = snowU;
      sh.fragmentShader = "uniform float uSnow;\nvarying float vH;\n" + sh.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n normal = normalize(vNormal); // 正反面都朝上受光").replace("#include <color_fragment>",
        "#include <color_fragment>\n diffuseColor.rgb *= mix(0.6, 1.12, smoothstep(0.0, 1.0, vH));\n diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.22, 1.15, 0.72), vH * vH * 0.55);\n diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.96, 1.0), uSnow * (0.4 + 0.6 * vH));");
      // v41：草叶的法线一律朝上（和地面一样受光）。以前用叶片自己的弯曲法线，柔和光一照一条亮一条暗，像塑料片
      sh.vertexShader = "uniform float uWind;\nvarying float vH;\n" + sh.vertexShader.replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(0.0, 1.0, 0.0);\n#ifdef USE_TANGENT\nvec3 objectTangent = vec3(1.0, 0.0, 0.0);\n#endif").replace("#include <begin_vertex>", `#include <begin_vertex>
        vH = clamp(position.y / 0.3, 0., 1.);
        vec3 ip = vec3(0.);
        #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
        #endif
        float hh = max(position.y, 0.) * 4.0;
        transformed.x += sin(uWind*1.9 + ip.x*1.7 + ip.z*1.1) * hh*hh * 0.035;
        transformed.z += cos(uWind*1.5 + ip.z*1.9) * hh*hh * 0.02;`);
    };
    const TUFTS = 1730;
    // v47：草丛换成 Blender 做的 6 片叶（长短宽窄不一、带一点扭、往外弯），面数和原来差不多
    // v71：草叶的法线一律朝上，叶片中间那条弯曲的棱看不出来，只留两边和叶尖：一丛 216 面 → 近处 108、远处 36，
    // 画面外的草丛不画。近 / 远各一个 InstancedMesh，镜头动了才重新分（cullGrass）
    const nearGeo = grassLite(models && models.grass_tuft, [0, 1, 2, 3, 4]) || tuftGeo, farGeo = grassLite(models && models.grass_tuft, [0, 2]) || tuftGeo;
    const grass = new THREE.InstancedMesh(nearGeo, grassMat, TUFTS), grassFar = new THREE.InstancedMesh(farGeo, grassMat, TUFTS);
    const tuftM = new Float32Array(TUFTS * 16), tuftC = new Float32Array(TUFTS * 3), tc = new THREE.Color();
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
    const gc = [0x63b45a, 0x72c264, 0x84cc6c, 0x58a852, 0x8fd073].map((c) => new THREE.Color(c));
    let n = 0, seed = 1;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    // Reserve a few tufts for windblown patches on the upper beach.
    const dunes = [[-3.14,5.62],[-3.82,5.89],[-1.96,5.71],[0.12,5.79],
      [2.96,5.38],[3.55,5.75],[4.23,5.92],[-5.26,2.29],[-5.58,1.57]];
    while (n < TUFTS) {
      const dune = n < 108,
        centre = dunes[Math.floor(rnd() * dunes.length)];
      const x = dune ? centre[0] + (rnd() - 0.5) * 0.78 : (-5.6 + rnd() * 11.2) * K;
      const z = dune ? centre[1] + (rnd() - 0.5) * 0.39 : (-7.1 + rnd() * 11.6) * K;
      const h = mainHeight(x, z);
      if (!clearSite(x,z,h)) continue;
      // 成片地长：噪声低的地方空着（草坪），高的地方一丛挨一丛；小路、踏脚石、小木屋周围不长
      const clump = vnoise2(x * 0.9 + 3, z * 0.9 - 1) * 0.75 + vnoise2(x * 2.3, z * 2.3) * 0.25;
      if (!dune && (clump < 0.40 || (clump < 0.54 && rnd() < 0.5))) continue;
      if (!meadowSite(x,z)) continue;
      ps.set(x, h - 0.014, z);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.3);
      const s = 0.61 + rnd() * 0.61;
      sc.set(s, s * (0.86 + rnd() * 0.68), s);
      // v70：两块菜地里不长草（以前会从土里穿出来）。放在随机数都用完以后再跳过，别处的草位置不变
      if (!offFarm(x,z)) continue;
      m4.compose(ps, q, sc).toArray(tuftM, n * 16);
      tc.copy(gc[n % gc.length]);
      if (!CLASSIC) {
        // 跟着地面的明暗走：一片一片深浅不同，不再是均匀的一层绿
        const k = Math.max(0, Math.min(1, vnoise2(x * 0.55 + 11, z * 0.55) * 0.7 + rnd() * 0.3));
        tc.multiplyScalar(0.62 + k * 0.45);
        tc.r *= 0.92 + k * 0.3;
      }
      if (dune || h < -0.19) tc.lerp(new THREE.Color(0xe0cd70), 0.56);
      tc.toArray(tuftC, n * 3);
      n++;
    }
    for (const g of [grass, grassFar]) {
      g.receiveShadow = true; g.frustumCulled = false; g.raycast = () => {}; g.count = 0;
      g.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      g.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(TUFTS * 3), 3).setUsage(THREE.DynamicDrawUsage);
      env.add(g);
    }
    const cullPos = new THREE.Vector3(1e9, 0, 0), cullQ = new THREE.Quaternion(), camQ = new THREE.Quaternion(), sph = new THREE.Sphere(new THREE.Vector3(), 1.1);
    let cullProj = 0;
    const NEAR_GRASS = 11;
    updaters.push((t) => { windU.value = t; });
    return camera => {
      camera.getWorldQuaternion(camQ);
      const pr = camera.projectionMatrix.elements[0] + camera.projectionMatrix.elements[5] * 7;
      if (camP.distanceToSquared(cullPos) < 0.09 && camQ.angleTo(cullQ) < 0.03 && Math.abs(pr - cullProj) < 1e-3) return; // 包围球留了余量，小动不用重分
      cullPos.copy(camP); cullQ.copy(camQ); cullProj = pr;
      env.updateWorldMatrix(true, false);
      fr.setFromProjectionMatrix(m4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(env.matrixWorld));
      env.worldToLocal(camP);
      let a = 0, b = 0;
      for (let i = 0; i < n; i++) {
        const o = i * 16;
        sph.center.set(tuftM[o + 12], tuftM[o + 13], tuftM[o + 14]);
        if (!fr.intersectsSphere(sph)) continue;
        const near = sph.center.distanceToSquared(camP) < NEAR_GRASS * NEAR_GRASS, g = near ? grass : grassFar, j = near ? a++ : b++;
        const M = g.instanceMatrix.array, C = g.instanceColor.array;
        for (let k = 0; k < 16; k++) M[j * 16 + k] = tuftM[o + k];
        C[j * 3] = tuftC[i * 3]; C[j * 3 + 1] = tuftC[i * 3 + 1]; C[j * 3 + 2] = tuftC[i * 3 + 2];
      }
      for (const [g, c] of [[grass, a], [grassFar, b]]) {
        g.count = c; g.visible = c > 0;
        for (const [at, s] of [[g.instanceMatrix, 16], [g.instanceColor, 3]]) { at.clearUpdateRanges(); at.addUpdateRange(0, c * s); at.needsUpdate = true; }
      }
    };
  }


  /* ------------------------------------------------------------ 小灌木 */
  for (const [x, z, s] of [[-3.72, 0.8, 0.95], [3.6, -0.6, 0.8], [-1.35, 3.1, 0.8], [2.1, 2.9, 0.7], [-2.5, -3.9, 0.85], [-1.87, -3.94, 0.7], [2.85, -4.05, 0.7], [3.3, -2.2, 0.6]].map(([x, z, r]) => [x * K, z * K, r])) {
    const b = new THREE.Group();
    b.userData.clusters = [];
    if (models) b.add(model(Math.round(x * 5) % 2 ? "bush_a" : "bush_b"));
    else for (const [dx, dy, dz, r, c] of [[0, 0.2, 0, 0.3, 0x5fae5f], [0.24, 0.14, 0.06, 0.22, 0x6fc06a], [-0.2, 0.13, 0.08, 0.2, 0x58a85a]]) {
      const m = canopyCore(toon, r, c);
      m.position.set(dx, dy, dz);
      b.add(m);
      b.userData.clusters.push([new THREE.Vector3(dx, dy, dz), r, leafCols(c)]);
    }
    b.position.set(x, mainHeight(x, z)-0.045, z); b.scale.setScalar(s);
    b.rotation.y = Math.atan2(x, z);
    env.add(b);
    leafify(b);
  }

  /* ------------------------------------------------------------ v26 扩岛新加：花田（正面偏左）+ 小树林（右边沿着草地边） */
  // 花田：一小块翻过的土，四排郁金香（一排一个颜色），旁边一块小木牌。茎和花各一个 InstancedMesh。
  {
    const f = new THREE.Group();
    const soilGeo = new THREE.CircleGeometry(1, 28);
    paint?.assign("soil", soilGeo);
    if (paint) soilGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(soilGeo.attributes.position.count * 3).fill(1), 3)); // 没有顶点色的话，合批之前那几秒整块土是黑的
    const soil = new THREE.Mesh(soilGeo, paint ? toon(0x98613d, { vertexColors: true }) : toon(0xb98e63));
    soil.rotation.x = -Math.PI / 2; soil.scale.set(FIELD.w / 2 + 0.12, FIELD.d / 2 + 0.12, 1); soil.position.y = 0.006;
    soil.receiveShadow = true;
    f.add(soil);
    const ROWS = [0xff8fb3, 0xffd166, 0xfff4ea, 0xc39bff], PER = 8;
    const stemG = new THREE.CylinderGeometry(0.012, 0.014, 0.22, 5); stemG.translate(0, 0.11, 0);
    const cupG = new THREE.SphereGeometry(0.06, 9, 7, 0, Math.PI * 2, 0, Math.PI * 0.62); cupG.scale(1, 1.25, 1); cupG.translate(0, 0.25, 0);
    const leafG = new THREE.SphereGeometry(0.05, 6, 5); leafG.scale(0.45, 1.5, 0.2); leafG.translate(0, 0.07, 0.02);
    const n = ROWS.length * PER;
    // v47：有 Blender 郁金香（三内三外六片杯形花瓣、两片长叶）就用它
    const TM = models && models.tu_cup ? models : null, vc = TM ? { vertexColors: true } : undefined;
    const stems = new THREE.InstancedMesh(TM ? TM.tu_stem : stemG, toon(0x5fae55, vc), n), cups = new THREE.InstancedMesh(TM ? TM.tu_cup : cupG, toon(0xffffff, vc), n), lvs = new THREE.InstancedMesh(TM ? TM.tu_leaf : leafG, toon(0x6fbf5e, vc), n);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), ps = new THREE.Vector3(), sc = new THREE.Vector3(), cc = new THREE.Color();
    let i = 0;
    ROWS.forEach((col, r) => {
      for (let k = 0; k < PER; k++) {
        const x = -FIELD.w / 2 + 0.12 + (k + (r % 2) * 0.5) * ((FIELD.w - 0.3) / PER), z = -FIELD.d / 2 + 0.12 + r * ((FIELD.d - 0.24) / (ROWS.length - 1));
        const j = hash1(i * 7.3), s2 = 0.85 + j * 0.35;
        ps.set(x, 0, z); e.set((j - 0.5) * 0.2, j * 6.3, (hash1(i + 3) - 0.5) * 0.2); q.setFromEuler(e); sc.set(s2, s2, s2);
        m4.compose(ps, q, sc);
        stems.setMatrixAt(i, m4); cups.setMatrixAt(i, m4); lvs.setMatrixAt(i, m4);
        cups.setColorAt(i, cc.setHex(col).offsetHSL(0, 0, (j - 0.5) * 0.06));
        i++;
      }
    });
    for (const im of [stems, cups, lvs]) { im.castShadow = false; im.computeBoundingSphere(); f.add(im); }
    // 小木牌
    const post = mk(new THREE.CylinderGeometry(0.025, 0.03, 0.45, 6), 0x9a6f4a, 0.012);
    post.position.set(FIELD.w / 2 + 0.22, 0.22, FIELD.d / 2 - 0.05);
    const board = mk(new THREE.BoxGeometry(0.34, 0.2, 0.04), 0xe8c79a, 0.015);
    board.position.set(FIELD.w / 2 + 0.22, 0.42, FIELD.d / 2 - 0.02); board.rotation.y = -0.25;
    const tulip = mk(new THREE.SphereGeometry(0.045, 8, 6), 0xff8fb3, 0.01);
    tulip.position.set(0, 0.0, 0.03); board.add(tulip);
    f.add(post, board);
    f.position.set(FIELD.x, 0, FIELD.z);
    f.rotation.y = -0.12;
    env.add(tag(f, "field"));
    // Each tulip has three meshes sharing one transform. Keep source arrays
    // intact so the next camera can restore every stem and its petal colour.
    const parts = [stems, cups, lvs];
    const matrices = stems.instanceMatrix.array.slice(), colours = cups.instanceColor.array.slice();
    const bounds = new THREE.Sphere(new THREE.Vector3(), .32);
    let previous = null;
    cullTulips = camera => {
      f.updateWorldMatrix(true, false);
      fr.setFromProjectionMatrix(m4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(f.matrixWorld));
      let mask = 0;
      for (let j = 0; j < n; j++) {
        bounds.center.fromArray(matrices, j * 16 + 12);
        bounds.center.y += .17;
        if (fr.intersectsSphere(bounds)) mask |= 1 << j;
      }
      if (mask === previous) return;
      previous = mask;
      let count = 0;
      for (let j = 0; j < n; j++) if (mask & (1 << j)) {
        m4.fromArray(matrices, j * 16);
        for (const part of parts) part.setMatrixAt(count, m4);
        cups.setColorAt(count++, cc.fromArray(colours, j * 3));
      }
      cups.instanceColor.needsUpdate = true;
      for (const part of parts) {
        part.frustumCulled = false;
        part.count = count;
        part.visible = count > 0;
        part.instanceMatrix.needsUpdate = true;
      }
    };
  }
  // 小树林：右边草地边上一排圆树 + 两棵松树，树下几朵蘑菇、一截树桩（不能走进去，见 scene3d navBlockers）
  const GROVE = [[4.45, -2.05, "r", 0.95], [4.85, -1.3, "p", 1.0], [4.4, -0.55, "r", 1.05], [4.85, 0.2, "r", 0.85], [4.5, 0.95, "p", 0.9], [3.95, -1.45, "r", 0.75]]
    .map(([x, z, k, s], i) => [x * V26, z * V26, MOOD && i !== 2 ? "p" : k, MOOD ? s * (1.15 + 0.3 * hash1(i * 4.1)) : s]);
  {
    const SEASON_TREE = { autumn: [0xe9a03b, 0xf2c14e], spring: [0xf7a8c4, 0xffc4d8] }[SEASON];
    const g = new THREE.Group();
    GROVE.forEach(([x, z, kind, s2], i) => {
      const t = models && !(SEASON_TREE && i % 2) ? model(kind === "r" ? ["tree_b", "tree_a", "tree_c"][i % 3] : "pine")
        : kind === "r" ? roundTree(0.5, SEASON_TREE && i % 2 ? SEASON_TREE[0] : 0x5cb86d, SEASON_TREE && i % 2 ? SEASON_TREE[1] : 0x6fcf86) : pine(1.35, 0x4fa86a);
      t.position.set(x, mainHeight(x, z) - 0.03, z);
      t.scale.setScalar(s2 * 1.1 * TREE);
      t.rotation.y = i * 1.7;
      casts(t);
      g.add(t);
    });
    env.add(g); GROVE.length && g.children.forEach(leafify); g.removeFromParent();
    if (models && models.stump) { // v54：Blender 树桩（外扩的根、年轮、青苔）和蘑菇丛
      const vc = toon(0xffffff, { vertexColors: true });
      const st = new THREE.Mesh(models.stump, vc);
      st.position.set(4.05 * V26, mainHeight(4.05 * V26, -0.15 * V26) - 0.01, -0.15 * V26); st.rotation.y = 0.6; st.scale.setScalar(1.1);
      g.add(st);
      [[4.2, -1.75, "mush_red", 0.4], [4.6, 0.55, "mush_orange", 2.2], [4.15, -0.95, "mush_red", 4.1], [4.3, -0.05, "mush_orange", 1.2]].forEach(([x, z, n, r]) => {
        const m = new THREE.Mesh(models[n], vc);
        m.position.set(x * V26, mainHeight(x * V26, z * V26) - 0.005, z * V26); m.rotation.y = r; m.scale.setScalar(1.15);
        g.add(m);
      });
    } else {
    const stump = mk(new THREE.CylinderGeometry(0.17, 0.2, 0.2, 10), 0x9a6a43, 0.02);
    const ring = mk(new THREE.CylinderGeometry(0.14, 0.14, 0.01, 10), 0xe2b98a, 0.006);
    ring.position.y = 0.105; stump.add(ring);
    stump.position.set(4.05 * V26, 0.1, -0.15 * V26);
    g.add(stump);
    for (const [x, z, c] of [[4.2, -1.75, 0xff6f6f], [4.6, 0.55, 0xffa36b], [4.15, -0.95, 0xff6f6f]]) {
      const cap = mk(new THREE.SphereGeometry(0.07, 9, 6, 0, Math.PI * 2, 0, Math.PI / 2), c, 0.012);
      const st2 = mk(new THREE.CylinderGeometry(0.025, 0.03, 0.07, 6), 0xfff4e6, 0.008);
      st2.position.y = 0.035; cap.position.y = 0.065; st2.add(cap);
      st2.position.set(x * V26, 0, z * V26);
      g.add(st2);
    }
    }
    env.add(tag(g, "grove"));
  }

  /* ------------------------------------------------------------ 远处的小岛：灯塔岛、椰子树岛、远山岛、小礁石（同一个地形生成器） */
  const islet = (x, z, opts) => {
    const it = makeIsland({ segs: 72, rMax: opts.R0 + 3.2, ...opts });
    const g = new THREE.Group();
    const m = new THREE.Mesh(it.geo, terrainMaterial(toon, snowU));
    m.raycast = () => {};
    g.add(m);
    // 白浪圈
    const sr = it.shoreR(0.3), foam = new THREE.Mesh(new THREE.RingGeometry(sr - 0.05, sr + 0.16, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false }));
    foam.rotation.x = -Math.PI / 2; foam.position.y = SEA_Y + 0.015;
    foam.raycast = () => {};
    g.add(foam);
    updaters.push((t) => { foam.material.opacity = 0.45 + Math.sin(t * 1.3 + x) * 0.2; foam.scale.setScalar(1 + Math.sin(t * 1.3 + x) * 0.03); });
    g.position.set(x, 0, z);
    g.userData = { it, topY: opts.H };
    env.add(g);
    return g;
  };
  const cone = (r, h, c) => mk(new THREE.ConeGeometry(r, h, 9), c, 0.02);
  // 灯塔岛：岩石小岛，崖很陡
  const lh = islet(-9.5 * K, -7.5 * K, { R0: 1.5, H: SEA_Y + 1.15, seed: 11, cliff: () => 0.75, wob: 0.18, slope: [0.9, 0.35], beach: [0.5, 0.2] });
  const tower = new THREE.Group();
  [0xffffff, 0xff7b8a, 0xffffff, 0xff7b8a].forEach((c, i) => {
    const seg = mk(new THREE.CylinderGeometry(0.3 - i * 0.035, 0.34 - i * 0.035, 0.4, 16), c, 0.02);
    seg.position.y = 0.2 + i * 0.4;
    tower.add(seg);
  });
  const lampHouse = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.26, 12), new THREE.MeshBasicMaterial({ color: 0xfff1b8 }));
  lampHouse.position.y = 1.73;
  const roof = mk(new THREE.ConeGeometry(0.3, 0.32, 14), 0xff7b8a, 0.02);
  roof.position.y = 2.02;
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.6, 5, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1b8, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }));
  beam.rotation.z = Math.PI / 2; beam.position.x = 2.5;
  const beamPivot = new THREE.Group();
  beamPivot.position.y = 1.73; beamPivot.add(beam);
  const hut = mk(new THREE.BoxGeometry(0.45, 0.35, 0.4), 0xfff3e0, 0.02);
  hut.position.set(0.5, 0.17, 0.15);
  const hutRoof = mk(new THREE.ConeGeometry(0.38, 0.28, 4), 0x6f9fd8, 0.02);
  hutRoof.position.set(0.5, 0.48, 0.15); hutRoof.rotation.y = Math.PI / 4;
  const lhGlow = glowSprite(0xfff1b8, 2.2);
  lhGlow.position.y = 1.73;
  lampHouse.userData.dynamic = true;
  tower.add(lampHouse, roof, beamPivot, hut, hutRoof, lhGlow);
  tower.position.y = lh.userData.topY;
  lh.add(tower);
  for (const [dx, dz] of [[-0.8, 0.4], [-0.5, -0.8]]) { const tr = cone(0.28, 0.7, 0x4fae6a); tr.position.set(dx, lh.userData.topY + 0.35, dz); lh.add(tr); }

  // 椰子树岛：平平的沙洲，两棵椰子树 + 一把小伞
  const palmIs = islet(10.5 * K, -4.5 * K, { R0: 1.3, H: SEA_Y + 0.38, seed: 21, wob: 0.2, slope: [1.0, 1.0], beach: [0.9, 0.9], grassy: 0.25 });
  const makePalm = (lean) => {
    const palm = new THREE.Group();
    for (let i = 0; i < 7; i++) {
      const seg = mk(new THREE.CylinderGeometry(0.06, 0.075, 0.22, 7), 0xb9895a, 0.015);
      seg.position.set(i * i * 0.008 * lean, 0.11 + i * 0.2, 0);
      palm.add(seg);
    }
    const crownX = 36 * 0.008 * lean;
    for (let i = 0; i < 7; i++) {
      const leaf = mk(new THREE.SphereGeometry(0.45, 10, 6), i % 2 ? 0x5fbf6a : 0x4fae5f, 0.02);
      leaf.scale.set(1, 0.1, 0.32);
      const a = (i / 7) * Math.PI * 2;
      leaf.position.set(crownX + Math.cos(a) * 0.36, 1.35, Math.sin(a) * 0.36);
      leaf.rotation.set(0, -a, -0.4);
      palm.add(leaf);
    }
    for (let i = 0; i < 3; i++) {
      const c = mk(new THREE.SphereGeometry(0.07, 8, 6), 0x8a5a3b, 0.012);
      c.position.set(crownX + (i - 1) * 0.08, 1.24, (i % 2) * 0.08 - 0.04);
      palm.add(c);
    }
    return palm;
  };
  const p1 = makePalm(1); p1.position.set(-0.3, palmIs.userData.topY, 0.1);
  const p2 = makePalm(-1); p2.position.set(0.45, palmIs.userData.topY, -0.35); p2.scale.setScalar(0.8); p2.rotation.y = 2;
  const umb = new THREE.Group();
  const stick = mk(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 6), 0xffffff, 0.01);
  stick.position.y = 0.3;
  const shade = mk(new THREE.ConeGeometry(0.4, 0.18, 10), 0xff8fab, 0.015);
  shade.position.y = 0.62;
  umb.add(stick, shade);
  umb.position.set(0.5, palmIs.userData.topY, 0.6);
  umb.rotation.z = 0.15;
  palmIs.add(p1, p2, umb);

  // 远山岛：远处一座大一点的绿岛，有小山和一排树（雾让它有距离感）
  const far = islet(4 * K, -15.5 * K, { R0: 3.0, H: SEA_Y + 1.4, seed: 31, cliff: (a) => 0.3 + 0.5 * bump(angDist(a, Math.PI / 2), 1.2), wob: 0.25, slope: [1.6, 0.5], beach: [0.8, 0.3] });
  const hill = mk(new THREE.SphereGeometry(1.7, 20, 14), MOOD ? 0x6fb07c : 0x8fd072, 0.03);
  hill.scale.set(1.2, 0.75, 1); hill.position.set(-0.6, far.userData.topY, -0.8);
  const hill2 = mk(new THREE.SphereGeometry(1.1, 18, 12), MOOD ? 0x7cba84 : 0x9ad978, 0.03);
  hill2.scale.set(1.1, 0.8, 1); hill2.position.set(1.4, far.userData.topY, -0.2);
  far.add(hill, hill2);
  if (MOOD) for (let i = 0; i < 46; i++) { // 整座山长满针叶树
    const a = hash1(i * 1.7) * Math.PI * 2, r = Math.sqrt(hash1(i * 3.3)) * 1.75, h = 0.7 + hash1(i * 5.1) * 0.7;
    const e = 1 - ((Math.cos(a) * r) / 2.04) ** 2 - ((Math.sin(a) * r) / 1.7) ** 2;
    const tr = cone(0.22 + hash1(i) * 0.12, h, [0x3f8f6a, 0x4ea077, 0x378060][i % 3]);
    tr.position.set(-0.6 + Math.cos(a) * r, far.userData.topY + 1.275 * Math.sqrt(Math.max(0, e)) + h * 0.35, -0.8 + Math.sin(a) * r);
    far.add(tr);
  }
  for (let i = 0; i < 9; i++) {
    const a = 0.9 + i * 0.35, r = 2.2;
    const tr = cone(0.3 + hash1(i) * 0.15, 0.9 + hash1(i + 2) * 0.5, MOOD ? 0x4ea077 : i % 2 ? 0x4fae6a : 0x5fbf6a);
    tr.position.set(Math.cos(a) * r, far.userData.topY + 0.4, Math.sin(a) * r);
    far.add(tr);
  }

  // 小礁石，上面站一只海鸥
  const reef = islet(7.0 * K, 7.0 * K, { R0: 0.45, H: SEA_Y + 0.5, seed: 41, cliff: () => 0.8, wob: 0.3, slope: [0.4, 0.25], beach: [0.2, 0.1] });
  const perch = makeGull(mk);
  perch.userData.dynamic = true; // 偶尔扇一下翅膀，别被合批冻住
  perch.position.y = reef.userData.topY + 0.05;
  perch.scale.setScalar(0.9);
  reef.add(perch);

  /* ------------------------------------------------------------ 天空：一个大球罩住整个场景（渐变 + 日月 + 夜里的星星）
     天边的颜色 = 海的远处颜色 = 雾的颜色，海和天在天边接上，看不到"海的圆边"。 */
  const skyU = {
    uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uHor: { value: new THREE.Color() },
    uSunDir: { value: SUN_DIR }, uDiskC: { value: new THREE.Color() }, uGlowC: { value: new THREE.Color() },
    uDisk: { value: 0.9992 }, uMoon: { value: 0 }, uStars: { value: 0 }, uT: { value: 0 }, uCloud: { value: 0.6 }, uDip: { value: 0 }, uRidge: { value: CLASSIC ? 0 : 1 },
  };
  const SKY_COLS = { // 顶、中、（天边取 SEA_COLS 的远处色）、日月、光晕、日月大小
    day: [0x5aaeef, 0x9dd4ff, 0xfff8dc, 0xfff1c0, 0.9994],
    dawn: [0x8aa0dc, 0xf3b9ae, 0xffe6b8, 0xffc49a, 0.9994],
    dusk: [0x5560b4, 0xe8a4a6, 0xffc48a, 0xff9a6b, 0.9994],
    night: [0x0b1032, 0x1a2156, 0xfdf6d8, 0x8f9ad8, 0.9993],
    ...(MOOD && {
      dawn: [0x8cb0e4, 0xf6ccc4, 0xffe6b8, 0xffc49a, 0.9994], day: [0x58aeec, 0xa6daf8, 0xfff8dc, 0xfff1c0, 0.9994],
      dusk: [0x7c8cd4, 0xf2b8c0, 0xffd0a0, 0xffa888, 0.9994], night: [0x1a2760, 0x34478c, 0xfdf6d8, 0x8f9ad8, 0.9993],
    }),
  };
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(56, 40, 20), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: `varying vec3 vW; uniform vec3 uTop, uMid, uHor, uSunDir, uDiskC, uGlowC; uniform float uDisk, uMoon, uStars, uT, uCloud, uDip, uRidge;
      float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
${MOOD ? `
      float v2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(h3(vec3(i, 9.1)), h3(vec3(i + vec2(1.0, 0.0), 9.1)), f.x), mix(h3(vec3(i + vec2(0.0, 1.0), 9.1)), h3(vec3(i + vec2(1.0), 9.1)), f.x), f.y); }
      float fb(vec2 p){ return v2(p) * 0.5 + v2(p * 2.1 + 3.0) * 0.27 + v2(p * 4.3 + 7.0) * 0.15 + v2(p * 9.0) * 0.08; }
      // 一排针叶树的剪影：每格一棵，高矮不一
      float firs(float az, float n){ float x = az * n, c = floor(x), f = abs(fract(x) - 0.5) * 2.0; return (1.0 - f) * (0.35 + 0.65 * h3(vec3(c, n, 2.0))); }` : ""}
      void main(){
        vec3 d = normalize(vW - cameraPosition);
        float h = d.y + uDip; // 海面是一块有边的圆盘，镜头越高、海的边缘越往下沉，天边的颜色跟着它走
        vec3 c = mix(uHor, uMid, smoothstep(-0.01, 0.16, h));
        c = mix(c, uTop, smoothstep(0.16, 0.62, h));
        float sd = dot(d, uSunDir);
        c += uGlowC * pow(max(sd, 0.0), 14.0) * 0.3 + uGlowC * pow(max(sd, 0.0), 120.0) * 0.3;
        // v32 天边几缕薄云：被日月那边照亮（傍晚是橘粉色的）
        float az = atan(d.z, d.x);
        float ac = az + h * 4.0; // 斜着拉开，窄屏上不会露出一条竖直的边
        float cl = sin(ac * 7.0 + 1.3) * 0.5 + sin(ac * 13.0 - 0.7) * 0.3 + sin(ac * 29.0 + 2.1) * 0.2;
        float band = smoothstep(0.25, 0.75, cl) * smoothstep(0.012, 0.05, h) * (1.0 - smoothstep(0.07, 0.16, h + 0.03 * sin(az * 5.0)));
        // v71：高处那层边缘打散成一缕一缕（以前是一块四四方方的色块），颜色也不会比天还暗
        float band2 = smoothstep(0.35, 1.2, sin((az + h * 3.5) * 5.0 - 2.0) * 0.6 + sin((az + h * 3.5) * 17.0) * 0.4 + 0.45 * sin(h * 70.0 + az * 9.0)) * smoothstep(0.08, 0.15, h + 0.025 * sin(az * 23.0)) * (1.0 - smoothstep(0.13, 0.24, h + 0.03 * sin(az * 11.0 + 1.0)));
        vec3 cc = mix(mix(uMid, vec3(1.0), 0.35), uGlowC, clamp(pow(max(sd, 0.0), 2.0) * 1.2, 0.0, 1.0));
        cc = max(cc, c * 1.05 + 0.03);
        c = mix(c, cc, (band * 0.75 + band2 * 0.45) * uCloud);
        float disk = smoothstep(uDisk - 0.00025, uDisk, sd);
        // 月牙：再挖掉一个错开一点的圆
        float bite = smoothstep(uDisk - 0.00025, uDisk, dot(d, normalize(uSunDir + vec3(0.016, 0.012, 0.0)))) * uMoon;
        c = mix(c, uDiskC, disk * (1.0 - bite));
        // v71 天边两层淡淡的远山，山脚化在雾里（直接画在天空里，不多一次绘制）
        ${MOOD ? `{
          // 一团团散开的白云，慢慢飘，云底带一点蓝灰
          vec2 cp = d.xz / (max(h, 0.0) + 0.2);
          float n = fb(cp * 1.3 + vec2(uT * 0.006, 0.0)), n2 = fb(cp * 1.3 + vec2(uT * 0.006, 0.0) + uSunDir.xz * 0.16);
          float cov = smoothstep(0.47, 0.66, n) * smoothstep(0.03, 0.11, h) * (0.9 - 0.6 * uMoon);
          vec3 white = mix(mix(uMid, vec3(1.0), 0.88), uMid, uMoon) + uGlowC * 0.10 * (1.0 - uMoon);
          c = mix(c, mix(white, mix(uTop, white, 0.62), smoothstep(-0.02, 0.14, n2 - n + 0.06)), cov);
          // 远处的雪山：宽宽的一座，雪顶浮在雾上面
          float mx = (az + 1.5) / 0.2, am = abs(mx);
          float mh = 0.098 * exp(-am * 1.25) * (1.0 - 0.10 * smoothstep(0.1, 0.0, am)) - 0.004 + (v2(vec2(az * 60.0, 1.0)) - 0.5) * 0.007 * smoothstep(0.03, 0.3, am) ;
          float rib = fb(vec2(az * 46.0 + h * 30.0 * clamp(mx * 5.0, -1.0, 1.0), h * 26.0));
          float snow = smoothstep(0.018, 0.045, h + (rib - 0.5) * 0.05);
          vec3 rock = mix(uTop, uMid, 0.45) * 0.86, sn = mix(mix(uMid, vec3(1.0), 0.86), vec3(0.50, 0.57, 0.80), uMoon);
          sn = mix(sn, mix(uTop, sn, 0.5), smoothstep(0.42, 0.62, rib + 0.12 * clamp(mx * 5.0, -1.0, 1.0)) * 0.7);
          sn = mix(sn, uGlowC, 0.16 * (1.0 - uMoon));
          vec3 mt = mix(rock, sn, snow);
          c = mix(c, mt, smoothstep(0.0, 0.0022, mh - h) * smoothstep(0.008, 0.045, h) * 0.92);
          // 三层针叶林的山脊，越远越淡，山脚化在雾里
          for (int i = 0; i < 3; i++) {
            float k = float(i);
            float rr = 0.030 - k * 0.009 + 0.010 * sin(az * (3.0 + k) + 1.0 + k * 2.3) + 0.005 * sin(az * (11.0 + k * 3.0) + k) + firs(az + k, 120.0 - k * 26.0) * (0.0035 + 0.0022 * k);
            vec3 hill = mix(uHor, mix(uTop * 0.8, vec3(0.30, 0.56, 0.48), 0.25 + k * 0.2) * (1.0 - 0.5 * uMoon), 0.36 + k * 0.2);
            c = mix(c, hill, smoothstep(0.0, 0.0012, rr - h) * smoothstep(-0.016 + k * 0.002, 0.016, h));
          }
          float mist = fb(vec2(az * 7.0 + uT * 0.01, h * 40.0));
          c = mix(c, uHor, smoothstep(0.3, 0.7, mist) * 0.6 * (1.0 - smoothstep(0.006, 0.034, h)));
        }` : ""}
        if (${MOOD ? "false && " : ""}uRidge > 0.0 && h < 0.2) {
          float r1 = 0.036 + 0.022 * sin(az * 3.0 + 0.6) + 0.011 * sin(az * 8.0 + 2.0) + 0.007 * sin(az * 19.0) + 0.003 * sin(az * 47.0 + 1.0);
          float r2 = 0.020 + 0.017 * sin(az * 4.0 + 3.4) + 0.008 * sin(az * 11.0 + 0.4) + 0.006 * sin(az * 27.0 + 2.0) + 0.002 * sin(az * 61.0);
          vec3 hill = mix(uMid, uTop, 0.5) * 0.9;
          c = mix(c, mix(mix(uHor, hill, 0.34), c * 0.82, uMoon), smoothstep(0.0, 0.004, r1 - h) * smoothstep(-0.012, 0.05, h));
          c = mix(c, mix(mix(uHor, hill, 0.62), c * 0.7, uMoon), smoothstep(0.0, 0.004, r2 - h) * smoothstep(-0.016, 0.04, h));
          float mist = 0.5 + 0.5 * sin(az * 6.0 + uT * 0.03) * sin(az * 15.0 - uT * 0.02);
          c = mix(c, uHor, (0.35 + 0.4 * mist) * (1.0 - 0.7 * uMoon) * (1.0 - smoothstep(0.0, 0.035, h)));
        }
        // 星星：方向空间里分格子，少数格子里有一颗，一闪一闪；越靠近天边越淡
        if (uStars > 0.01) {
          vec3 g = d * 90.0, cell = floor(g);
          float r = h3(cell);
          if (r > 0.985) {
            vec3 ctr = cell + 0.5 + (vec3(h3(cell + 1.3), h3(cell + 2.7), h3(cell + 4.1)) - 0.5) * 0.6;
            float st = smoothstep(0.22, 0.0, length(g - ctr)) * (0.6 + 0.4 * sin(uT * (1.5 + r * 20.0) + r * 50.0));
            c += vec3(1.0, 0.97, 0.88) * st * uStars * smoothstep(0.04, 0.25, h) * (1.0 - disk);
          }
        }
        gl_FragColor = vec4(c, 1.0); // 和海、雾一样不做色彩空间转换，天边才接得上
      }`,
  }));
  skyDome.renderOrder = -10;
  skyDome.frustumCulled = false;
  skyDome.raycast = () => {};
  skyDome.userData.dynamic = true;
  env.add(skyDome);
  updaters.push((t) => { skyU.uT.value = t; });

  /* ------------------------------------------------------------ 云：蓬松的一整团（和天气里的云同一个生成器），远远地绕着岛飘 */
  const clouds = new THREE.Group();
  // v32：不吃雾（以前远处的云被雾糊成一团团色块），抬高、放远、放大，低机位时像天边一排积云
  const cloudMat = toon(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.25, fog: false });
  for (let i = 0; i < 9; i++) {
    const c = new THREE.Mesh(cloudGeometry(i + 3, 1), cloudMat);
    c.raycast = () => {};
    const a = (i / 9) * Math.PI * 2 + 0.4, R = 24 + (i % 3) * 5;
    c.position.set(Math.cos(a) * R, 6.5 + (i % 3) * 1.6, Math.sin(a) * R);
    c.lookAt(0, c.position.y, 0);
    c.scale.set(2.4 + (i % 2) * 1.1, 1.6 + (i % 3) * 0.3, 2.4);
    c.userData.full = c.scale.clone();
    clouds.add(c);
  }
  clouds.userData.dynamic = true;
  if (MOOD) clouds.scale.setScalar(0); // 已经是满天的云，不要一团一团的积云
  env.add(clouds);
  let fogBanks = null, riseLift = 0;
  // 贴着海面的薄雾：几团又宽又扁的柔光片，绕着岛慢慢漂
  const fogMat = [];
  if (MOOD) {
    const cv = document.createElement("canvas"); cv.width = 256; cv.height = 64;
    const g = cv.getContext("2d");
    for (let i = 0; i < 26; i++) {
      const x = 40 + hash1(i * 3.1) * 176, y = 26 + hash1(i * 5.7) * 16, r = 14 + hash1(i * 7.3) * 14;
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,255,255,.2)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr; g.fillRect(0, 0, 256, 64);
    }
    const tex = new THREE.CanvasTexture(cv), banks = new THREE.Group();
    for (let i = 0; i < 12; i++) {
      const mt = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, opacity: 0.6 });
      const s = new THREE.Sprite(mt), a = (i / 12) * Math.PI * 2, R = 15 + (i % 3) * 4;
      s.scale.set(13 + (i % 3) * 3, 1.5 + (i % 2) * 0.6, 1); s.position.set(Math.cos(a) * R, SEA_Y + 0.55 + (i % 3) * 0.25, Math.sin(a) * R);
      s.raycast = () => {}; s.renderOrder = 2; fogMat.push(mt); banks.add(s); // 海是半透明的（renderOrder 1），雾要画在它后面
    }
    banks.userData.dynamic = true; env.add(banks); fogBanks = banks;
    for (let i = 0; i < 5; i++) { // 林子里的几缕
      const mt = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, opacity: 0.35 });
      const s = new THREE.Sprite(mt), x = (-3 + i * 1.5) * K, z = (-6.9 - (i % 2) * 0.7) * K;
      s.scale.set(6.5, 1.1, 1); s.position.set(x, Math.max(0, mainHeight(x, -6.2 * K)) + 0.55 + (i % 2) * 0.35, z); s.raycast = () => {}; s.userData.dynamic = true; s.renderOrder = 2;
      fogMat.push(mt); env.add(s); updaters.push((t) => { s.position.x = x + Math.sin(t * 0.07 + i * 2) * 0.9; });
    }
    updaters.push((t, dt) => { banks.rotation.y += dt * 0.006; });
  }
  updaters.push((t, dt) => { clouds.rotation.y += dt * 0.012; });

  /* ------------------------------------------------------------ 海鸥（白天绕圈） */
  const gulls = [0, 1].map((i) => { const g = makeGull(mk); g.userData.i = i; g.userData.dynamic = true; env.add(g); return g; });
  /* ------------------------------------------------------------ 蝴蝶（白天） */
  const flyCols = [0xffa6c9, 0xffe17a, 0xb9a7ff];
  const butterflies = flyCols.map((c, i) => {
    const b = new THREE.Group();
    const wingGeo = new THREE.CircleGeometry(0.09, 10);
    wingGeo.scale(1, 1.25, 1);
    const wings = [-1, 1].map((s) => {
      const piv = new THREE.Group();
      const w = new THREE.Mesh(wingGeo, toon(c, { side: THREE.DoubleSide }));
      w.position.x = s * 0.085;
      piv.add(w);
      b.add(piv);
      return piv;
    });
    const bod = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.08, 3, 6), toon(0x4a2f25));
    bod.rotation.x = Math.PI / 2;
    b.add(bod);
    b.userData = { wings, i, dynamic: true };
    env.add(b);
    return b;
  });
  /* ------------------------------------------------------------ 萤火虫（晚上） */
  const FF = 26;
  const ffGeo = new THREE.BufferGeometry();
  ffGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(FF * 3), 3));
  const glowTex = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 32;
    const x = c.getContext("2d"), g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(255,255,220,1)"); g.addColorStop(0.35, "rgba(230,255,140,0.8)"); g.addColorStop(1, "rgba(200,255,120,0)");
    x.fillStyle = g; x.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(c);
  })();
  const fireflies = new THREE.Points(ffGeo, new THREE.PointsMaterial({ size: 0.22, map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  fireflies.raycast = () => {};
  env.add(fireflies);
  const ffSeed = Array.from({ length: FF }, (_, i) => [hash1(i) * 6.3, 0.8 + hash1(i + 50) * 2.6, 0.2 + hash1(i + 90) * 1.3, 0.3 + hash1(i + 7) * 0.6]);

  /* ------------------------------------------------------------ 偶尔跳出水面的小鱼 */
  const jumper = new THREE.Group();
  const jb = mk(new THREE.SphereGeometry(0.12, 10, 8), 0xff9a6b, 0.015);
  jb.scale.set(1.5, 0.9, 0.7);
  const jt = mk(new THREE.ConeGeometry(0.09, 0.14, 4), 0xff9a6b, 0.012);
  jt.rotation.z = Math.PI / 2; jt.position.x = -0.2;
  jumper.add(jb, jt);
  jumper.visible = false;
  env.add(jumper);
  const ripple = new THREE.Mesh(new THREE.RingGeometry(0.15, 0.22, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false }));
  ripple.rotation.x = -Math.PI / 2;
  ripple.visible = false;
  env.add(ripple);
  let jumpAt = 4, jumpFrom = new THREE.Vector3(), jumpTo = new THREE.Vector3();
  const JUMP = 1.1;

  /* ------------------------------------------------------------ 每帧 */
  let sky = "day", overcast = 0;
  // 下雪天的天（v97）：[顶, 中, 天边 = 雾 = 海的远处, 海的浅处, 海的深处]。太阳和云藏起来，整片天灰白，远处化进雪里
  const SNOW_SKY = {
    day: [0xc4d0df, 0xd9e2ed, 0xe9eff5, 0x9cc9cf, 0x6a93b4], dawn: [0xb3b4cc, 0xd2c8d2, 0xe6dbdc, 0x9fc3c8, 0x7590b4],
    dusk: [0x77799c, 0x9c92ac, 0xb8a8b4, 0x7d9fb0, 0x5a6c96], night: [0x232c4e, 0x313c62, 0x455176, 0x3c6c88, 0x304c7c],
  };
  const snowC = new THREE.Color();
  function applyOvercast() {
    if (!overcast) return;
    const [top, mid, hor, sh, dp] = SNOW_SKY[sky] || SNOW_SKY.day, k = overcast;
    const to = (c, hex, a = 1) => c.lerp(snowC.setHex(hex), k * a);
    to(skyU.uTop.value, top); to(skyU.uMid.value, mid); to(skyU.uHor.value, hor); to(scene.fog.color, hor);
    to(seaU.uFar.value, hor); to(seaU.uShallow.value, sh, 0.7); to(seaU.uDeep.value, dp, 0.7);
    to(skyU.uDiskC.value, mid); skyU.uGlowC.value.multiplyScalar(1 - k); skyU.uStars.value *= 1 - k; skyU.uCloud.value *= 1 - k;
    seaU.uSpecK.value *= 1 - 0.75 * k; seaU.uGlint.value *= 1 - 0.8 * k;
  }
  function setOvercast(k) { if (k === overcast) return; overcast = k; setSky(sky); for (const c of clouds.children) { c.visible = k < 0.98; c.scale.copy(c.userData.full).multiplyScalar(Math.max(0.01, 1 - k)); } }
  function setSky(k) {
    sky = k;
    const [s, d, f, spc, spk, gl, fo] = SEA_COLS[k] || SEA_COLS.day;
    seaU.uShallow.value.setHex(s); seaU.uDeep.value.setHex(d); seaU.uFar.value.setHex(f);
    seaU.uSpec.value.setHex(spc); seaU.uSpecK.value = spk; seaU.uGlint.value = gl; seaU.uFoam.value.setHex(fo);
    water.setNight(k === "night" ? 1 : k === "dusk" ? 0.35 : k === "dawn" ? 0.15 : 0);
    scene.fog.color.setHex(f);
    const [top, mid, dc, gc, dk] = SKY_COLS[k] || SKY_COLS.day;
    skyU.uTop.value.setHex(top); skyU.uMid.value.setHex(mid); skyU.uHor.value.setHex(f);
    skyU.uDiskC.value.setHex(dc); skyU.uGlowC.value.setHex(gc); skyU.uDisk.value = dk;
    skyU.uMoon.value = k === "night" ? 1 : 0;
    skyU.uCloud.value = k === "night" ? 0.35 : k === "day" ? 0.55 : 0.9;
    sunEl = SUN_EL[k] || SUN_EL.day; aimSun();
    skyU.uStars.value = k === "night" ? 1 : k === "dusk" ? 0.25 : 0;
    cloudMat.color.setHex(k === "night" ? 0x8c94c8 : k === "dusk" ? 0xffd6c8 : 0xffffff);
    cloudMat.emissive.setHex(k === "night" ? 0x2a3060 : 0xffffff);
    cloudMat.emissiveIntensity = k === "night" ? 0.3 : CLASSIC ? 0.22 : 0.7;
    home.setNight(k === "night" ? 1 : k === "dusk" ? 0.7 : k === "dawn" ? 0.35 : 0);
    if (MOOD) { for (const m of fogMat) m.color.setHex(f).multiplyScalar(k === "night" ? 1.2 : 1.5); WET.sky.value.setHex(mid).multiplyScalar(1.25); }
    applyOvercast();
  }
  function update(t, dt) {
    for (const u of updaters) u(t, dt);
    const night = sky === "night", day = !night;
    // 灯塔 / 码头灯
    beam.visible = night || sky === "dusk";
    beamPivot.rotation.y = t * 0.8;
    lLight.intensity = night ? 2.2 : sky === "dusk" ? 1 : 0;
    lBox.material.color.setHex(night || sky === "dusk" ? 0xffd27a : 0xf3eee0);
    lampHouse.material.color.setHex(night ? 0xfff1b8 : 0xf6f1e4);
    const glowK = night ? 1 : sky === "dusk" ? 0.55 : 0;
    lGlow.material.opacity = glowK * (0.8 + Math.sin(t * 2.3) * 0.08);
    lhGlow.material.opacity = glowK * 0.9;
    // 海鸥
    gulls.forEach((g) => {
      g.visible = day;
      if (!day) return;
      const a = t * 0.22 + g.userData.i * 3, R = (6 + g.userData.i * 1.5) * K;
      const lift = g.userData.i ? 0 : 1.9 * Math.max(0, -Math.sin(a)) ** 2; // 里圈那只绕到屋后时慢慢抬高，从屋顶和树上面飞过去（v77 的房子变大了，原来的高度会穿进去）
      g.position.set(Math.cos(a) * R, 3.2 + g.userData.i * 0.6 + lift + riseLift + Math.sin(t * 0.7) * 0.2, Math.sin(a) * R);
      g.rotation.set(0, -a - Math.PI / 2, Math.sin(t) * 0.15); // 嘴在 +x：-a 只是朝圈外，再转 90° 才是沿着圈往前飞（v78 以前是横着飞，半圈看着像倒飞）
      g.userData.wings.forEach((w, s) => { w.rotation.x = (s ? 1 : -1) * Math.sin(t * 6 + g.userData.i) * 0.5; });
    });
    perch.userData.wings.forEach((w, s) => { w.rotation.x = (s ? 1 : -1) * (Math.sin(t * 0.5) > 0.96 ? Math.sin(t * 20) * 0.6 : 0.1); });
    // 蝴蝶
    butterflies.forEach((b) => {
      b.visible = sky !== "night";
      if (!b.visible) return;
      const i = b.userData.i, a = t * 0.35 + i * 2.1;
      const r = (1.6 + Math.sin(t * 0.5 + i) * 0.9) * K;
      b.position.set(Math.cos(a) * r, 0.7 + Math.sin(t * 1.3 + i) * 0.3, Math.sin(a * 1.3) * r);
      b.rotation.y = -a;
      const f = Math.sin(t * 18 + i) * 1.0;
      b.userData.wings[0].rotation.y = f; b.userData.wings[1].rotation.y = -f;
    });
    // 萤火虫
    fireflies.visible = night || sky === "dusk";
    if (fireflies.visible) {
      const p = ffGeo.attributes.position;
      ffSeed.forEach(([a0, r, y, sp], i) => {
        const a = a0 + t * sp * 0.3;
        p.setXYZ(i, Math.cos(a) * r * K + Math.sin(t * sp + i) * 0.2, y + Math.sin(t * sp * 1.7 + i) * 0.25, Math.sin(a) * r * K);
      });
      p.needsUpdate = true;
      fireflies.material.opacity = (night ? 1 : 0.5) * (0.75 + Math.sin(t * 3) * 0.25);
    }
    // 跳鱼
    if (t > jumpAt && !jumper.visible) {
      const a = Math.random() * Math.PI * 2, r = (5 + Math.random() * 3) * K + 0.5;
      jumpFrom.set(Math.cos(a) * r, SEA_Y, Math.sin(a) * r);
      jumpTo.set(Math.cos(a + 0.18) * r, SEA_Y, Math.sin(a + 0.18) * r);
      jumper.visible = true; jumper.userData.t0 = t;
    }
    if (jumper.visible) {
      const k = (t - jumper.userData.t0) / JUMP;
      if (k >= 1) { jumper.visible = false; jumpAt = t + 5 + Math.random() * 8; ripple.visible = true; ripple.userData.t0 = t; ripple.position.copy(jumpTo).setY(SEA_Y + 0.01); }
      else {
        jumper.position.lerpVectors(jumpFrom, jumpTo, k);
        jumper.position.y = SEA_Y + Math.sin(k * Math.PI) * 0.9;
        const dir = new THREE.Vector3().subVectors(jumpTo, jumpFrom);
        jumper.rotation.set(0, Math.atan2(-dir.z, dir.x), Math.cos(k * Math.PI) * 0.9);
      }
    }
    if (ripple.visible) {
      const k = (t - ripple.userData.t0) / 1.2;
      ripple.visible = k < 1;
      ripple.scale.setScalar(1 + k * 3);
      ripple.material.opacity = 1 - k;
    }
  }

  // 在海面某处打一圈水花（点海、鱼咬钩时用）
  const splashes = [];
  function splash(p, big = 1, y = SEA_Y) { // y：水面高度（水潭比海高）
    const r = new THREE.Mesh(new THREE.RingGeometry(0.13, 0.17, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false }));
    r.rotation.x = -Math.PI / 2;
    r.position.set(p.x, y + 0.02, p.z);
    r.userData = { t0: performance.now(), big };
    env.add(r);
    splashes.push(r);
  }
  updaters.push(() => {
    const now = performance.now();
    for (let i = splashes.length - 1; i >= 0; i--) {
      const r = splashes[i], k = (now - r.userData.t0) / 900;
      if (k >= 1) { env.remove(r); r.geometry.dispose(); r.material.dispose(); splashes.splice(i, 1); continue; }
      r.scale.setScalar(1 + (1 - (1 - k) * (1 - k)) * 3.4 * r.userData.big); // 刚溅开时快，后面慢慢散
      r.material.opacity = 0.85 * (1 - k) * (1 - k);
    }
  });

  // 对面那座岛 = 对方的城市（extras3d 往上面加天气、灯、标牌）
  const farInfo = { group: far, center: new THREE.Vector3(4 * K, 0, -15.5 * K), topY: far.userData.topY, mesh: far.children[0], radius: 3.4 };
  if (paint && models) {
    // Reserve only the parts being replaced. The gull, petals and weather keep running.
    const pending = [];
    let install;
    function stage(kind, root, props, extra) {
      const [land, foam] = root.children;
      const entry = { kind, root, land, foam, props, top: root.userData.topY, ...extra };
      if (install) return install(entry);
      root.userData.dynamic = true;
      for (const part of [land, ...props]) part.traverse(o => { o.userData.noRigid = true; });
      pending.push(entry);
    }
    stage("pine", far, far.children.slice(2));
    stage("palm", palmIs, palmIs.children.slice(2));
    stage("light", lh, lh.children.slice(2), { beamPivot, beam, glow: lhGlow });
    stage("reef", reef, [], { perch });
    farInfo.visit = (kind, f) => {
      const props = f.root.children.slice(2);
      stage(kind, f.root, kind === "volcano" ? props : props.slice(0, 1), { top: f.top });
    };
    farInfo.load = async () => {
      const module = await import("./horizon3d.js?v=99").catch(() => null);
      install = entry => {
        try { module?.upgrade(entry, toon, snowU, seaU.uT); }
        catch (e) { console.warn("islet", e); }
      };
      for (const entry of pending.splice(0)) {
        entry.root.userData.dynamic = false;
        for (const part of [entry.land, ...entry.props]) part.traverse(o => { o.userData.noRigid = false; });
        install(entry);
      }
    };
  }
  // v26：游戏模式镜头往下看，背景只有海，这圈云只会飘到岛上面挡住小屋，所以游戏模式里不画
  function cloudsFor(show) { clouds.visible = show; }
  // v32：镜头朝哪边，日月就挂在那边天上偏一点（傍晚太阳贴着海平线），海面倒影光带才看得到
  let dip = 0;
  function aimSun() { const el = sunEl - dip, ce = Math.cos(el); SUN_DIR.set(Math.sin(sunAz) * ce, Math.sin(el), -Math.cos(sunAz) * ce); }
  function setView(camAz, near, sunWant, k = 1, camY = 5) {
    seaU.uCamAz.value = camAz; seaU.uNear.value = near ? 1 : 0;
    dip = Math.atan2(Math.max(0, camY - SEA_Y), 40); skyU.uDip.value = Math.sin(dip); if (sunWant == null) aimSun();
    if (sunWant != null) { const dd = Math.atan2(Math.sin(sunWant - sunAz), Math.cos(sunWant - sunAz)); sunAz += dd * k; aimSun(); }
  }
  // v94 小岛浮现：岛不动，把海面抬到岛顶上再慢慢放下来（镜头跟着海面走，看起来就是岛从海里升起来）。
  // lift = 海面比平时高多少；k = 1 按地形算水深，0 = 平时的海
  function riseSea(lift, k, camY) {
    riseLift = clouds.position.y = lift;
    if (k > 0 && !seaU.uH.value) {
      const S = 128, data = new Uint8Array(S * S * 2);
      for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
        const v = Math.round(65535 * THREE.MathUtils.clamp((mainHeight(((i + 0.5) / S - 0.5) * 36, ((j + 0.5) / S - 0.5) * 36) + 2.5) / 10, 0, 1)), o = (j * S + i) * 2;
        data[o] = v >> 8; data[o + 1] = v & 255;
      }
      const tex = new THREE.DataTexture(data, S, S, THREE.RGFormat);
      tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true; seaU.uH.value = tex;
    }
    sea.position.y = seaU.uLevel.value = SEA_Y + lift;
    sea.material.depthWrite = k > 0; // 水下的瀑布、雾气别透过海面画出来
    seaU.uRise.value = k;
    if (fogBanks) fogBanks.position.y = lift;
    if (k > 0) { dip = Math.atan2(Math.max(0, camY - lift - SEA_Y), 40); skyU.uDip.value = Math.sin(dip); aimSun(); }
    else if (seaU.uH.value) { seaU.uH.value.dispose(); seaU.uH.value = null; }
  }
  // 外岛用的远景：同一片天空和海的材质（天色、雾、海浪都跟着主岛走），海岸线换成那座岛自己的
  // heightAt：那座岛的地面高度。先沿网格线插值出岸线上的点，再给每个像素算到岸线的带符号距离（陆地为负），和主岛同一种编码
  function backdrop(heightAt) {
    const R = 13, step = 0.2, n = Math.round(2 * R / step) + 1, H = new Float32Array(n * n), pts = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) H[j * n + i] = heightAt(i * step - R, j * step - R) - SEA_Y;
    const cross = (a, b, x, z, dx, dz) => { if (a < 0 !== b < 0) { const k = a / (a - b) * step; pts.push(x + dx * k, z + dz * k); } };
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) {
      const x = i * step - R, z = j * step - R, h = H[j * n + i];
      cross(h, H[j * n + i + 1], x, z, 1, 0); cross(h, H[(j + 1) * n + i], x, z, 0, 1);
    }
    const S = 192, data = new Uint8Array(S * S * 2);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const x = ((i + 0.5) / S - 0.5) * 36, z = ((j + 0.5) / S - 0.5) * 36;
      let d2 = 64; // 8 米外都一样深
      for (let k = 0; k < pts.length; k += 2) { const dx = pts[k] - x, dz = pts[k + 1] - z, q = dx * dx + dz * dz; if (q < d2) d2 = q; }
      const dry = Math.abs(x) < R && Math.abs(z) < R && heightAt(x, z) > SEA_Y;
      const v = Math.round(65535 * THREE.MathUtils.clamp((Math.sqrt(d2) * (dry ? -1 : 1) + 2) / 10, 0, 1)), o = (j * S + i) * 2;
      data[o] = v >> 8; data[o + 1] = v & 255;
    }
    const tex = new THREE.DataTexture(data, S, S, THREE.RGFormat);
    tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
    const sky2 = new THREE.Mesh(skyDome.geometry, skyDome.material);
    sky2.renderOrder = -10; sky2.frustumCulled = false; sky2.raycast = () => {};
    const m = backdropMaterial.clone(); m.uniforms = { ...seaU, uShore: { value: tex }, uMouth: { value: new THREE.Vector2(99, 99) } };
    const sea2 = new THREE.Mesh(sea.geometry, m);
    sea2.rotation.copy(sea.rotation); sea2.position.copy(sea.position); sea2.renderOrder = 1;
    return { sky: sky2, sea: sea2 };
  }
  return { backdrop, obstacles, caps, trees, foliage, cull: cullGrass, top, ground, sea, dock, env, update, setSky, setOvercast, splash, SEA_Y, heightAt: mainHeight, far: farInfo, home, cloudsFor, setView, field: FIELD, grove: GROVE, snowU, shoreR: isl.shoreR, riseSea, seaU };
}

// Blender 的草丛（flowers.py）：每片叶子 16 个点 = 5 排 × 3 列 + 叶尖。只取左右两列的若干排，拼成一条带子
function grassLite(geo, rows) {
  const p = geo && geo.attributes.position;
  if (!p || p.count % 16) return null;
  const P = [], I = [];
  for (let b = 0; b < p.count; b += 16) {
    const s = P.length / 3, put = (i) => P.push(p.getX(b + i), p.getY(b + i), p.getZ(b + i));
    rows.forEach((r, k) => { put(r * 3); put(r * 3 + 2); if (k) { const a = s + k * 2 - 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } });
    put(15);
    const a = s + rows.length * 2 - 2; I.push(a, a + 2, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I);
  g.setAttribute("normal", new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  return g;
}

function makeGull(mk) {
  const g = new THREE.Group();
  const body = mk(new THREE.SphereGeometry(0.12, 10, 8), 0xffffff, 0.015);
  body.scale.set(1.5, 0.9, 0.9);
  const head = mk(new THREE.SphereGeometry(0.08, 10, 8), 0xffffff, 0.015);
  head.position.set(0.17, 0.07, 0);
  const beak = mk(new THREE.ConeGeometry(0.025, 0.08, 6), 0xffb23d, 0.01);
  beak.rotation.z = -Math.PI / 2; beak.position.set(0.27, 0.06, 0);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 4), new THREE.MeshBasicMaterial({ color: 0x222222 }));
  eye.position.set(0.21, 0.1, 0.06);
  const eye2 = eye.clone(); eye2.position.z = -0.06;
  g.add(body, head, beak, eye, eye2);
  const wings = [1, -1].map((s) => {
    const piv = new THREE.Group();
    const w = mk(new THREE.BoxGeometry(0.16, 0.025, 0.3), 0xf2f4f8, 0.012);
    w.position.z = s * 0.15;
    piv.add(w);
    piv.position.set(-0.02, 0.05, s * 0.05);
    g.add(piv);
    return piv;
  });
  g.userData.wings = wings;
  return g;
}
