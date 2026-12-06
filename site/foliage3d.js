// v37 蓬松树冠：每个树冠是一团实心的"芯"（低多边形球，不描边）+ 外面一层朝镜头的叶簇卡片。
// 卡片的法线按"从树冠中心往外"算（不是卡片自己的朝向），所以整团叶子的明暗像一颗软软的云朵：
// 向阳面亮、背面和底下暗，边缘是一圈圈叶子形状的剪影，风吹时轻轻晃。
// 所有树的叶片放在同一个 InstancedMesh 里（一次绘制）。
import * as THREE from "three";

let leafTex = null;
function leafTexture() {
  if (leafTex) return leafTex;
  const S = 128, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  // v40 一团由几十片小尖叶拼成的叶簇：近看能看清一片片叶子和叶尖剪影（以前是扇贝形圆片，近看像色块）。
  // 每片叶子左上亮、右下暗（像被太阳照着），边上一道细深色边，叶子之间分得清
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = "#c8c8c8";
  g.beginPath(); g.arc(S / 2, S / 2, S * 0.3, 0, Math.PI * 2); g.fill();
  const leaf = (x, y, a, len, w) => {
    g.save(); g.translate(x, y); g.rotate(a);
    g.beginPath(); g.moveTo(-len / 2, 0);
    g.quadraticCurveTo(0, -w, len / 2, 0);
    g.quadraticCurveTo(0, w, -len / 2, 0);
    const k = Math.round(220 + 35 * Math.max(0, Math.min(1, 1 - ((x - S * 0.35) + (y - S * 0.3)) / (S * 0.75))) - rnd() * 16);
    g.fillStyle = `rgb(${k},${k},${k})`; g.fill();
    g.strokeStyle = "rgba(140,140,140,.85)"; g.lineWidth = S * 0.008; g.stroke();
    g.restore();
  };
  for (let i = 0; i < 70; i++) {
    const rr = S * 0.4 * Math.sqrt((i + 0.5) / 70), th = i * 2.39996 + rnd() * 0.3;
    const x = S / 2 + Math.cos(th) * rr, y = S / 2 + Math.sin(th) * rr;
    leaf(x, y, (rr > S * 0.3 ? th : 0) + Math.PI * 0.5 + (rnd() - 0.5) * 2.2, S * (0.13 + rnd() * 0.05), S * 0.045); // 里面的叶子方向乱一点，外圈朝外长出叶尖
  }
  leafTex = new THREE.CanvasTexture(c);
  leafTex.colorSpace = THREE.SRGBColorSpace;
  leafTex.generateMipmaps = true;
  leafTex.minFilter = THREE.LinearMipmapLinearFilter;
  return leafTex;
}

// clusters：[{ c: Vector3（父物体坐标里的树冠团中心）, r: 半径, cols: [底色, 亮色] }]
export function createFoliage({ toon, parent, snowU, max = 4000 }) {
  const timeU = { value: 0 };
  const mat = toon(0xffffff, { map: leafTexture(), alphaTest: 0.5, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = timeU;
    sh.uniforms.uSnow = snowU || { value: 0 };
    sh.vertexShader = "uniform float uTime;\nattribute vec3 aN;\nattribute float aRot;\nvarying float vUp;\n" + sh.vertexShader
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = aN;\n#ifdef USE_TANGENT\nvec3 objectTangent = vec3(1.,0.,0.);\n#endif")
      .replace("#include <project_vertex>", `
        vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.);
        float s = length(instanceMatrix[0].xyz);
        vec3 wc = (instanceMatrix * vec4(0., 0., 0., 1.)).xyz;
        float sway = sin(uTime * 1.3 + wc.x * 0.9 + wc.z * 0.7) * 0.6 + sin(uTime * 2.7 + wc.y * 3.0) * 0.4;
        float ang = aRot + sway * 0.12;
        vec2 q = position.xy * s;
        q = vec2(cos(ang) * q.x - sin(ang) * q.y, sin(ang) * q.x + cos(ang) * q.y);
        mvPosition.xy += q + vec2(sway * 0.025 * s * 4.0, 0.);
        mvPosition.z += 0.04 * s; // 稍微往镜头挪一点，压住里面的芯
        gl_Position = projectionMatrix * mvPosition;
        vUp = aN.y;`);
    sh.fragmentShader = "uniform float uSnow;\nvarying float vUp;\n" + sh.fragmentShader.replace("#include <color_fragment>",
      "#include <color_fragment>\n diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.94, 0.97, 1.0), uSnow * smoothstep(0.62, 0.8, vUp) * 0.9);");  // v40 积雪只盖最上面那一层，像帽子，不再一团灰白碎点
  };
  mat.customProgramCacheKey = () => "foliage-v2";
  const geo = new THREE.PlaneGeometry(1, 1);
  const aN = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
  const aRot = new THREE.InstancedBufferAttribute(new Float32Array(max), 1);
  geo.setAttribute("aN", aN); geo.setAttribute("aRot", aRot);
  const mesh = new THREE.InstancedMesh(geo, mat, max);
  mesh.count = 0;
  mesh.frustumCulled = false; // 叶片在 shader 里摆位置，包围盒不准
  mesh.raycast = () => {};
  mesh.userData.noShadow = true; mesh.userData.dynamic = true;
  parent.add(mesh);
  const m4 = new THREE.Matrix4(), col = new THREE.Color(), tmp = new THREE.Color(), up = new THREE.Vector3(), n = new THREE.Vector3(), p = new THREE.Vector3();
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const GOLD = Math.PI * (3 - Math.sqrt(5));
  // 往一个树冠团上贴叶片：斐波那契球面均匀铺，底下少铺（看不到），法线往上偏一点（顶上更亮）
  function cluster(c, r, cols, density = 1) {
    const N = Math.max(9, Math.round(r * r * 95 * density)); // v40：更密，盖住里面的芯
    const c0 = new THREE.Color(cols[0]), c1 = new THREE.Color(cols[1]);
    for (let i = 0; i < N && mesh.count < max; i++) {
      const y = 1 - (i + 0.5) / N * 1.75; // 1 → -0.75：底部留空
      const rr = Math.sqrt(Math.max(0, 1 - y * y)), th = i * GOLD + rnd() * 0.4;
      n.set(Math.cos(th) * rr, y, Math.sin(th) * rr);
      p.copy(c).addScaledVector(n, r * (0.84 + rnd() * 0.14));
      const s = r * (0.85 + rnd() * 0.3);
      m4.makeScale(s, s, s).setPosition(p);
      mesh.setMatrixAt(mesh.count, m4);
      up.copy(n).setY(n.y + 0.35).normalize();
      aN.setXYZ(mesh.count, up.x, up.y, up.z);
      aRot.setX(mesh.count, rnd() * Math.PI * 2);
      const k = Math.min(1, Math.max(0, n.y * 0.75 + 0.42 + (rnd() - 0.5) * 0.12)); // 明暗跟着团块走，少一点随机，整团才干净
      col.copy(c0).lerp(c1, k);
      tmp.setHSL(0, 0, 0); col.offsetHSL((rnd() - 0.5) * 0.02, 0, (rnd() - 0.5) * 0.05);
      mesh.setColorAt(mesh.count, col);
      mesh.count++;
    }
    mesh.instanceMatrix.needsUpdate = true; aN.needsUpdate = true; aRot.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }
  return { mesh, cluster, tick: (t) => { timeU.value = t; } };
}

// 叶片的底色 / 亮色：同一个绿，暗面压一点亮度、亮面提亮加饱和（不往白里调，免得发灰）
export function leafCols(c) {
  // v40：暗面往青蓝偏（冷）、亮面往黄绿偏（暖），像手绘的冷暖对比，不再只是"深绿 / 浅绿"
  const a = new THREE.Color(c).offsetHSL(0.045, 0.02, -0.1), b = new THREE.Color(c).offsetHSL(-0.05, 0.14, 0.1);
  return [a.getHex(), b.getHex()];
}

// 树冠的芯：低多边形、不描边、比叶片暗一点，填住叶片之间的缝；会投影
export function canopyCore(toon, r, color) {
  const g = new THREE.IcosahedronGeometry(r * 0.8, 1);
  const m = new THREE.Mesh(g, toon(new THREE.Color(color).offsetHSL(0.05, 0.0, -0.15).getHex())); // v40：和叶子的冷暗面同色，缝里看起来是树冠深处
  m.scale.y = 0.9;
  return m;
}
