// v71 主岛的新光影和质感（造型不变）。分四块：
//   1. 受光曲线 + 色调：背光面压得更深，暗部偏冷、亮部偏暖。写在材质的色调映射里，不多一遍全屏
//   2. 材质细节：石头 / 木头 / 树叶 / 泥土四张平铺图，按世界坐标三向投影，模型不用展 UV
//   3. 泛光：灯、窗户、月亮外面一圈柔光，只在 1/4 分辨率上算
//   4. 每个时段的灯光表
// 外岛和小木屋室内还是原来的样子（setLook(true)），等主岛定稿再推过去。?look=classic 切回旧画面。
import * as THREE from "three";

// 记在这台设备上：?look=classic 打开一次以后都是旧画面，?look=new 换回来（万一哪台手机跑不动，先退回去用）
export const CLASSIC = (() => {
  const q = new URLSearchParams(location.search).get("look");
  try {
    if (q === "classic") localStorage.setItem("nest.look", "classic"); else if (q) localStorage.removeItem("nest.look");
    return (q || localStorage.getItem("nest.look")) === "classic";
  } catch { return q === "classic"; }
})();

const query = new URLSearchParams(location.search);
// 新画面（材质库 + 草地 + 光影，paint3d.js / meadow3d.js）默认打开。操作栏的 🎨 按钮或 ?mat=plain 换回原画面，记在这台设备上；?mat=pbr 换回来
const PLAIN = (() => {
  const q = query.get("mat");
  try {
    if (q === "plain") localStorage.setItem("nest.mat", "plain"); else if (q) localStorage.removeItem("nest.mat");
    return (q || localStorage.getItem("nest.mat")) === "plain";
  } catch { return q === "plain"; }
})();
export const PBR = !CLASSIC && !PLAIN && !query.has("nomodels");
export let paint = null, lagoon = null;

// 环境基调试验：?mood=seattle = 西雅图的夏天（蓝天白云、雪山、海湾薄雾、针叶林、雨后的湿地面）；不带参数时和原来完全一样
export const MOOD = !CLASSIC && new URLSearchParams(location.search).get("mood") === "seattle" ? "seattle" : "";
// 湿地面：k = 多湿（0–1），sky = 映在水里的天光（线性）
export const WET = { k: { value: 0.16 }, sky: { value: new THREE.Color(0xb9c6d0) } };
const WET_HEAD = "uniform float uWet; uniform vec3 uWetSky;\n";
export const wetLight = (n, puddle) => `float wetUp = smoothstep( 0.55, 0.95, ${n}.y ) * uWet;
  outgoingLight *= 1.0 - 0.3 * wetUp;
  float wetF = 0.08 + 0.92 * pow( 1.0 - clamp( dot( normalize( vViewPosition ), normalize( vNormal ) ), 0.0, 1.0 ), 2.5 );
  outgoingLight = mix( outgoingLight, uWetSky, clamp( wetUp * wetF * ( ${puddle} ), 0.0, 0.85 ) );
`;
export function bindWet(sh) { sh.uniforms.uWet = WET.k; sh.uniforms.uWetSky = WET.sky; sh.fragmentShader = WET_HEAD + sh.fragmentShader; }

/* ---------------------------------------------------------------- 1. 受光曲线、色调 */
const curve = (lo) => Uint8Array.from({ length: 32 }, (_, i) => { const x = i / 31, k = x * x * (3 - 2 * x); return Math.round(lo + (255 - lo) * k); });
const CURVE_OLD = curve(120), CURVE_NEW = curve(72); // 数字 = 完全背光的地方还剩多少主光（/255）
export function softGradient() {
  const g = new THREE.DataTexture(curve(CLASSIC ? 120 : 72), 32, 1, THREE.RedFormat);
  g.minFilter = g.magFilter = THREE.LinearFilter;
  g.needsUpdate = true;
  return g;
}

// 自定义色调映射。曝光是负数 = 用旧的 Neutral 映射：外岛 / 室内 / 主岛共用同一套着色器，切换时不用重编。
export function installTone(renderer) {
  if (CLASSIC) { renderer.toneMapping = THREE.NeutralToneMapping; return; }
  const src = THREE.ShaderChunk.tonemapping_pars_fragment, old = "vec3 CustomToneMapping( vec3 color ) { return color; }";
  if (!src.includes(old)) { renderer.toneMapping = THREE.NeutralToneMapping; return; }
  THREE.ShaderChunk.tonemapping_pars_fragment = src.replace(old, `vec3 CustomToneMapping( vec3 color ) {
	if ( toneMappingExposure < 0.0 ) return NeutralToneMapping( - color );
	color *= toneMappingExposure;
	color = clamp( ( color * ( 2.51 * color + 0.03 ) ) / ( color * ( 2.43 * color + 0.59 ) + 0.14 ), 0.0, 1.0 );
	float l = dot( color, vec3( 0.3, 0.6, 0.1 ) );
	return color * mix( vec3( 0.86, 0.94, 1.14 ), vec3( 1.07, 1.01, 0.89 ), smoothstep( 0.03, 0.5, l ) );
}`);
  renderer.toneMapping = THREE.CustomToneMapping;
}

// 主岛（新）和外岛 / 室内（旧）之间切换；每次画之前调，没变化就什么都不做
export function createLook(renderer, grad) {
  let classic = null, exp = 1, expOld = 1;
  const apply = () => { renderer.toneMappingExposure = CLASSIC ? expOld : classic ? -expOld : exp; };
  return {
    exposure(now, old) { exp = now; expOld = old; apply(); },
    set(old) {
      if (CLASSIC || old === classic) return;
      classic = old;
      grad.image.data.set(old ? CURVE_OLD : CURVE_NEW); grad.needsUpdate = true;
      apply();
    },
  };
}

/* ---------------------------------------------------------------- 2. 材质细节 */
export const SURF = { none: 0, stone: 1, wood: 2, leaf: 3, grit: 4 };
const surfU = { value: null };
export const surfReady = () => !!surfU.value;

// detail.webp 是 2×2 拼图（tools/textures/detail.py），拆成 4 层数组贴图。失败就没有细节，其他照常
export async function loadSurf(v = "") {
  if (CLASSIC) return;
  try {
    const img = new Image();
    img.src = "detail.webp" + v;
    await img.decode();
    const S = img.width / 2, c = document.createElement("canvas");
    c.width = c.height = S * 2;
    const x = c.getContext("2d", { willReadFrequently: true });
    x.drawImage(img, 0, 0);
    const data = new Uint8Array(S * S * 4 * 4);
    for (let i = 0; i < 4; i++) data.set(x.getImageData((i % 2) * S, (i >> 1) * S, S, S).data, i * S * S * 4);
    const t = new THREE.DataArrayTexture(data, S, S, 4);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = true; t.anisotropy = 2; t.needsUpdate = true;
    surfU.value = t;
    if (PBR) {
      try {
        const lib = await import("./paint3d.js?v=99");
        [, lagoon] = await Promise.all([lib.load(v), import("./lagoon3d.js?v=99").catch(() => null)]);
        paint = lib;
      } catch (e) { console.warn("Using original materials", e); }
    }
  } catch (e) { console.warn("detail", e); }
}

// surfDetail(世界坐标, 世界法线, 第几层, 每单位平铺几次) → rgb = 世界空间里法线要偏多少，a = 明暗倍率
export const SURF_GLSL = `
uniform highp sampler2DArray uSurf;
vec4 surfDetail( vec3 p, vec3 n, float layer, float s ) {
  vec3 w = pow( abs( n ), vec3( 6.0 ) ); w /= w.x + w.y + w.z;
  p *= s;
  vec3 dx = dFdx( p ), dy = dFdy( p );   // 导数先在分支外面算好
  vec4 r = vec4( 0.0 );
  if ( w.x > 0.04 ) { vec3 t = textureGrad( uSurf, vec3( p.zy, layer ), dx.zy, dy.zy ).rgb; r += w.x * vec4( 0.0, t.b - 0.502, t.g - 0.502, t.r ); }
  if ( w.y > 0.04 ) { vec3 t = textureGrad( uSurf, vec3( p.xz, layer ), dx.xz, dy.xz ).rgb; r += w.y * vec4( t.g - 0.502, 0.0, t.b - 0.502, t.r ); }
  if ( w.z > 0.04 ) { vec3 t = textureGrad( uSurf, vec3( p.xy, layer ), dx.xy, dy.xy ).rgb; r += w.z * vec4( t.g - 0.502, t.b - 0.502, 0.0, t.r ); }
  return vec4( r.rgb * 2.0, r.a * 1.992 );
}
`;
export function bindSurf(sh) { sh.uniforms.uSurf = surfU; }

// 顶点属性 surf = 这个顶点是什么材质（SURF）；没有这个属性的模型读到 0，等于没有细节
export function SURF_OBC(sh) {
  bindSurf(sh);
  sh.vertexShader = "attribute float surf;\nflat varying float vSurf;\nvarying vec3 vSurfP;\nvarying vec3 vSurfN;\n" + sh.vertexShader.replace("#include <project_vertex>",
    "#include <project_vertex>\nvSurf = surf;\nvSurfP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;\nvSurfN = inverseTransformDirection( transformedNormal, viewMatrix );");
  sh.fragmentShader = "flat varying float vSurf;\nvarying vec3 vSurfP;\nvarying vec3 vSurfN;\n" + SURF_GLSL + sh.fragmentShader
    .replace("#include <color_fragment>", `#include <color_fragment>
vec3 surfBump = vec3( 0.0 );
if ( vSurf > 0.5 ) {
  float sK = floor( vSurf + 0.5 );
  vec4 sD = surfDetail( vSurfP, normalize( vSurfN ), sK - 1.0, sK < 1.5 ? 0.62 : sK < 2.5 ? 1.1 : sK < 3.5 ? 0.6 : 0.8 );
  diffuseColor.rgb *= mix( 1.0, sD.a, sK < 1.5 ? 1.15 : sK < 2.5 ? 0.85 : sK < 3.5 ? 1.5 : 0.8 );
  surfBump = sD.rgb * ( sK < 1.5 ? 1.5 : sK < 2.5 ? 0.9 : sK < 3.5 ? 0.8 : 0.9 );
}`)
    .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nif ( vSurf > 0.5 ) normal = normalize( normal + mat3( viewMatrix ) * surfBump );");
  paint?.surface(sh);
  if (MOOD) { bindWet(sh); sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>", "{\n" + wetLight("normalize( vSurfN )", "vSurf > 0.5 && vSurf < 2.5 ? 0.9 : 0.25") + "}\n#include <opaque_fragment>"); }
}
const DEFAULT_OBC = THREE.Material.prototype.onBeforeCompile;
// 别的模块拿到材质后可能再换成自己的 onBeforeCompile，这时缓存键要跟着变，不能还叫 surf
export function surfMaterial(m) {
  if (!surfU.value || m.onBeforeCompile !== DEFAULT_OBC) return m;
  m.onBeforeCompile = SURF_OBC;
  m.customProgramCacheKey = function () { return this.onBeforeCompile === SURF_OBC ? "surf" : this.onBeforeCompile.toString(); };
  return m;
}

// 模型每个顶点是什么材质：先看模型名，混着几种材料的再看顶点颜色（棕 = 木头，灰 = 石头，绿 / 粉 = 叶子）
const KIND = [
  [/^(tree_peach)$/, () => SURF.leaf], [/^(peach_trunk|dock|stump|ladder_.*)$/, () => SURF.wood],
  [/^(tree_[abc]|pine|bush_.*)$/, (h, s) => (h > 0.14 && h < 0.5 ? SURF.leaf : SURF.wood)],
  [/^(rock_.*|cliff_.*|step_stone)$/, (h, s) => (h > 0.17 && h < 0.45 && s > 0.25 ? SURF.leaf : SURF.stone)],
  [/^(cabin|bin_.*|wishboard|ws_sign|bed)$/, (h, s, l) => (s < 0.16 ? (l < 0.62 ? SURF.stone : SURF.none) : h > 0.03 && h < 0.125 && l < 0.66 ? SURF.wood : SURF.none)],
];
export function tagSurf(name, geo) {
  if (paint?.assign(name, geo)) return geo;
  const rule = KIND.find(([re]) => re.test(name));
  if (!rule || !surfU.value || !geo.attributes.color) return geo;
  const n = geo.attributes.position.count, col = geo.attributes.color, a = new Float32Array(n), c = new THREE.Color(), hsl = {};
  for (let i = 0; i < n; i++) { c.setRGB(col.getX(i), col.getY(i), col.getZ(i)).getHSL(hsl); a[i] = rule[1](hsl.h, hsl.s, hsl.l); }
  geo.setAttribute("surf", new THREE.BufferAttribute(a, 1));
  return geo;
}

// 外岛 / 室内：零件是几百块合在一起的，没有 surf 属性，改成在像素里按顶点颜色猜材质（灰 = 石头，棕 = 木头，绿 = 草叶，亮白 = 细颗粒）。
// 接在材质原来的 onBeforeCompile 后面，不用改各岛自己的模块。场景搭好以后调一次
function AUTO_OBC(sh, indoor) {
  bindSurf(sh);
  sh.vertexShader = "varying vec3 vSurfP;\nvarying vec3 vSurfN;\n" + sh.vertexShader.replace("#include <project_vertex>",
    `#include <project_vertex>
{ vec4 sp = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  sp = instanceMatrix * sp;
#endif
  vSurfP = ( modelMatrix * sp ).xyz; vSurfN = inverseTransformDirection( transformedNormal, viewMatrix ); }`);
  sh.fragmentShader = "varying vec3 vSurfP;\nvarying vec3 vSurfN;\n" + SURF_GLSL + sh.fragmentShader
    .replace("#include <color_fragment>", `#include <color_fragment>
vec3 surfBump = vec3( 0.0 );
{
  vec3 sc = sqrt( clamp( diffuseColor.rgb, 0.0, 1.0 ) ), sn = normalize( vSurfN );
  float hi = max( sc.r, max( sc.g, sc.b ) ), lo = min( sc.r, min( sc.g, sc.b ) ), sat = ( hi - lo ) / max( hi, 0.001 );
  float layer = 3.0, sz = 0.7, amt = 0.0, bmp = 0.0;
  if ( sc.g > sc.r + 0.015 && sc.g > sc.b + 0.03 ) { ${indoor ? "" : "if ( sn.y > 0.75 ) { amt = 0.85; bmp = 1.0; } else { layer = 2.0; sz = 0.9; amt = 1.1; bmp = 0.7; }"} }
  else if ( sat < 0.2 && hi < 0.86 ) { layer = 0.0; sz = 0.62; amt = 0.95; bmp = 1.3; }
  else if ( sat < 0.16 ) { ${indoor ? "" : "amt = 0.16; bmp = 0.6; diffuseColor.rgb *= vec3( 1.06, 1.12, 1.22 );"} } // 雪、白墙：新色调偏暖，补一点冷白
  else if ( sc.r > sc.g && sc.g > sc.b && sat < 0.72 && hi < 0.88 ) { layer = 1.0; sz = 1.1; amt = 0.8; bmp = 0.8; }
  if ( amt > 0.0 ) { vec4 sD = surfDetail( vSurfP, sn, layer, sz ); diffuseColor.rgb *= mix( 1.0, sD.a, amt ); surfBump = sD.rgb * bmp; }
}`)
    .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal = normalize( normal + mat3( viewMatrix ) * surfBump );");
  if (MOOD) { bindWet(sh); sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>", "{\n" + wetLight("normalize( vSurfN )", "0.4") + "}\n#include <opaque_fragment>"); }
}
// indoor：室内的绿色是布和漆，不是草叶，不加叶子纹理
export function autoSurf(root, skip = () => false, indoor = false) {
  if (!surfU.value) return;
  root.traverse((o) => {
    const m = o.material;
    if (!o.isMesh || !m || !m.isMeshToonMaterial || !m.vertexColors || m.map || m.transparent || !o.geometry.attributes.color || m.userData.auto || skip(o)) return;
    const prev = m.onBeforeCompile === DEFAULT_OBC || m.onBeforeCompile === SURF_OBC ? null : m.onBeforeCompile, key = prev ? m.customProgramCacheKey() : "";
    m.userData.auto = true;
    m.onBeforeCompile = function (sh, r) { if (prev) prev.call(m, sh, r); AUTO_OBC(sh, indoor); };
    m.customProgramCacheKey = () => (indoor ? "auto-in|" : "auto|") + key;
  });
}
// 不动的大件投影子、接影子；太薄的、半透明的、背面壳不投
export function castAll(root, skip = () => false) {
  root.traverse((o) => {
    const m = o.material;
    if (!o.isMesh || !m || Array.isArray(m) || skip(o)) return;
    if (!m.isMeshToonMaterial) return;
    o.receiveShadow = true;
    o.castShadow = !m.transparent && m.side !== THREE.BackSide;
  });
}

/* ---------------------------------------------------------------- 3. 泛光 */
const QV = "varying vec2 v; void main(){ v = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }";
const pass = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: QV, fragmentShader: "varying vec2 v; uniform sampler2D t; uniform vec2 px;\n" + frag,
  uniforms: { t: { value: null }, px: { value: new THREE.Vector2() }, ...uniforms }, depthTest: false, depthWrite: false, toneMapped: false });

export function createBloom(renderer) {
  const size = new THREE.Vector2(), mips = [];
  let main = null;
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene();
  quad.frustumCulled = false; qs.add(quad); qs.matrixWorldAutoUpdate = false;
  const TAP4 = "vec3 c = ( texture2D( t, v + px * vec2( -1.0, -1.0 ) ).rgb + texture2D( t, v + px * vec2( 1.0, -1.0 ) ).rgb + texture2D( t, v + px * vec2( -1.0, 1.0 ) ).rgb + texture2D( t, v + px * vec2( 1.0, 1.0 ) ).rgb ) * 0.25;";
  const bright = pass(`uniform float th; void main(){ ${TAP4} float l = max( c.r, max( c.g, c.b ) ); gl_FragColor = vec4( c * smoothstep( th, min( th + 0.3, 1.0 ), l ), 1.0 ); }`, { th: { value: 0.8 } });
  const down = pass(`void main(){ ${TAP4} gl_FragColor = vec4( c, 1.0 ); }`);
  // 往上放大时叠加：九点帐篷滤波，边缘是软的
  const up = pass(`void main(){ vec3 c = texture2D( t, v ).rgb * 4.0;
    c += ( texture2D( t, v + px * vec2( 1.0, 0.0 ) ).rgb + texture2D( t, v - px * vec2( 1.0, 0.0 ) ).rgb + texture2D( t, v + px * vec2( 0.0, 1.0 ) ).rgb + texture2D( t, v - px * vec2( 0.0, 1.0 ) ).rgb ) * 2.0;
    c += texture2D( t, v + px ).rgb + texture2D( t, v - px ).rgb + texture2D( t, v + px * vec2( 1.0, -1.0 ) ).rgb + texture2D( t, v + px * vec2( -1.0, 1.0 ) ).rgb;
    gl_FragColor = vec4( c / 16.0, 1.0 ); }`);
  up.blending = THREE.AdditiveBlending; up.transparent = true;
  const final = pass("uniform sampler2D b; uniform float k; const vec3 tint = vec3( 1.12, 0.92, 0.7 ); void main(){ vec3 c = texture2D( t, v ).rgb, g = texture2D( b, v ).rgb * k; gl_FragColor = vec4( c + g * tint * ( 1.0 - c * 0.75 ), 1.0 ); }", { b: { value: null }, k: { value: 0.5 } });

  function dispose() { if (main) main.dispose(); for (const m of mips) m.dispose(); main = null; mips.length = 0; }
  function resize(w, h) {
    dispose();
    main = new THREE.WebGLRenderTarget(w, h, { samples: 4, stencilBuffer: true, generateMipmaps: false, resolveDepthBuffer: false, resolveStencilBuffer: false });
    // three 只在"直接画到屏幕"时在材质里做色调映射和 sRGB 转换；标成 XR 目标，画进贴图也照做。
    // 这样材质用的还是同一套着色器（开关泛光不用重编），8 位贴图就够，天空 / 海这些直接写 sRGB 的着色器也不用改。
    main.isXRRenderTarget = true;
    main.texture.colorSpace = THREE.SRGBColorSpace;
    main.texture.internalFormat = "RGBA8"; // 不要 SRGB8_ALPHA8：里面存的已经是 sRGB，采样时别再转一次
    for (let i = 0, d = 4; i < 4; i++, d *= 2) mips.push(new THREE.WebGLRenderTarget(Math.max(1, Math.round(w / d)), Math.max(1, Math.round(h / d)), { depthBuffer: false, generateMipmaps: false }));
  }
  function draw(mat, src, dst, k = 1) {
    mat.uniforms.t.value = src.texture; mat.uniforms.px.value.set(k / src.width, k / src.height);
    quad.material = mat; renderer.setRenderTarget(dst); renderer.render(qs, cam);
  }
  return {
    dispose,
    render(scene, camera, strength, threshold) {
      renderer.getDrawingBufferSize(size);
      if (!main || main.width !== size.x || main.height !== size.y) resize(size.x, size.y);
      const info = renderer.info, auto = info.autoReset, ac = renderer.autoClear;
      info.reset(); info.autoReset = false; // ?perf 里的绘制次数把这几遍都算上
      renderer.setRenderTarget(main); renderer.render(scene, camera);
      bright.uniforms.th.value = threshold;
      draw(bright, main, mips[0]);
      for (let i = 1; i < mips.length; i++) draw(down, mips[i - 1], mips[i]);
      renderer.autoClear = false;
      for (let i = mips.length - 1; i > 0; i--) draw(up, mips[i], mips[i - 1]);
      renderer.autoClear = ac;
      final.uniforms.b.value = mips[0].texture; final.uniforms.k.value = strength;
      draw(final, main, null);
      info.autoReset = auto;
    },
  };
}

/* ---------------------------------------------------------------- 4. 灯光表 */
// 主光从侧面打过来（以前在镜头背后，正面打光最显平），天光偏冷，补光只留一点
export const SUN_POS = CLASSIC ? [5, 8, 6] : [-8, 7, 3.6];
export const SKY_OLD = {
  dawn: { hemi: [0xffd9cc, 0x7a8098, 1.0], sun: [0xffc08e, 2.6], lamp: 0.5, fill: 0.3, rim: [0xffd2b0, 0.32], exp: 1.1, shadow: 1 },
  day: { hemi: [0xcfe4ff, 0x7f9478, 1.0], sun: [0xfff0d6, 3.1], lamp: 0, fill: 0.2, rim: [0xfff6e2, 0.26], exp: 1.12, shadow: 1 },
  // 黄昏：太阳金橙、天光偏薰衣草紫，阴影里是紫的，亮面是暖的（不再整片橘红）
  dusk: { hemi: [0xb9a6dc, 0x584c70, 0.95], sun: [0xffb072, 2.7], lamp: 1.8, fill: 0.22, rim: [0xffb98a, 0.42], exp: 1.06, shadow: 0.8 },
  // 夜：月光冷蓝、整体压暗，靠灯、窗户、萤火虫点亮
  night: { hemi: [0x56609c, 0x1a2034, 0.66], sun: [0xaebbe6, 0.85], lamp: 4.2, fill: 0.26, rim: [0x9fb6ff, 0.46], exp: 1.0, shadow: 0.3 },
};
// bloom: [强度, 多亮才算]
// v75：用户觉得 v71 偏暗，整体提亮：曝光、天光都加一档，影子淡一点，夜里看得清
export const SKY = CLASSIC ? SKY_OLD : {
  dawn: { hemi: [0xd6c8ea, 0x77747e, 1.3], sun: [0xffc49e, 3.2], lamp: 0.6, fill: 0.2, rim: [0xffd2b0, 0.28], exp: 0.8, shadow: 0.8, bloom: [0.26, 0.9] },
  day: { hemi: [0xb8d2ff, 0x74805e, 1.45], sun: [0xfff2dc, 4.0], lamp: 0, fill: 0.2, rim: [0xfff6e2, 0.2], exp: 0.64, shadow: 0.8, bloom: [0.14, 0.95] },
  dusk: { hemi: [0xb4a4de, 0x655676, 1.3], sun: [0xffab78, 3.4], lamp: 1.6, fill: 0.2, rim: [0xffb98a, 0.32], exp: 0.78, shadow: 0.75, bloom: [0.36, 0.84] },
  night: { hemi: [0x6480dc, 0x2a3566, 0.95], sun: [0x8ba8ff, 1.7], lamp: 4.0, fill: 0.26, rim: [0x9fb6ff, 0.32], exp: 1.02, shadow: 0.6, bloom: [0.36, 0.7] },
};

// 西雅图（夏天放晴那种）：空气通透，天光更亮更干净，影子软
if (MOOD) Object.assign(SKY, {
  dawn: { ...SKY.dawn, hemi: [0xdcd4ee, 0x7c8084, 1.45], sun: [0xffd2b8, 3.1], exp: 0.84, shadow: 0.7 },
  day: { ...SKY.day, hemi: [0xc8e0ff, 0x7c8c74, 1.65], sun: [0xfff6e6, 3.9], exp: 0.66, shadow: 0.7 },
  dusk: { ...SKY.dusk, hemi: [0xc4b6e6, 0x706680, 1.5], sun: [0xffb898, 3.1], lamp: 2.2, exp: 0.8, shadow: 0.65 },
  night: { ...SKY.night, hemi: [0x7490dc, 0x303e68, 1.15], exp: 1.06, shadow: 0.5 },
});
