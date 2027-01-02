// 毛绒小恐龙：照着一只真实的玩偶，用 Three.js 基础几何体程序化搭出来，没有外部模型。
// 接口和 pet3d.js 的 buildPet 返回值一致：朝向 +z，站立高度约 1.5，脚在 y=0。
// 外形：淡黄绿色的梨形一坨（头身一体），半睁的困困眼、白色毡布小尖牙、
// 芥末黄的罗纹游泳圈、白肚皮、背上一串深绿色圆片背刺、小短手小短脚小短尾巴。
import * as THREE from "three";
import { hasChar, rigChar, charMap } from "./chars3d.js?v=99";

const TAU = Math.PI * 2;
const C = {
  back: new THREE.Color(0xb3cb7f), front: new THREE.Color(0xd8e99f),
  belly: 0xfffbee, spine: 0x507d43,
  seam: 0x607840, nostril: 0x71894c,
};

/* ---------------------------------------------------------------- 布料 */
// 所有纹理只画一次。眼睛和背刺保留细密的短毡纹。
let TEX;
function textures() {
  if (TEX) return TEX;
  const canvasTex = (w, h, draw, repeat = 1) => {
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    if (repeat > 1) { t.wrapS = THREE.RepeatWrapping; t.repeat.x = repeat; }
    return t;
  };
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const nap = (g, w, h) => {
    g.fillStyle = "#f6f6f6"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h / 8; i++) {
      const x = rnd() * w, y = rnd() * h;
      g.strokeStyle = rnd() < 0.5 ? "rgba(94,87,55,.085)" : "rgba(255,255,255,.8)";
      g.lineWidth = 0.65 + rnd();
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd() * 3 - 1, y + 1 + rnd() * 3); g.stroke();
    }
  };
  const felt = canvasTex(256, 128, nap);

  // 顺着布面铺短绒，肚皮上的绒簇更蓬松、弯得更卷。叠色限定在浅灰到白之间。
  const pile = (g, w, h, fluffy = false) => {
    g.fillStyle = fluffy ? "#f6f6f6" : "#eeeeee"; g.fillRect(0, 0, w, h);
    g.lineCap = "round";
    const pad = 12; // 覆盖最大的圆弧半径和笔宽
    for (let i = 0; i < w * h / (fluffy ? 10 : 7); i++) {
      const x = rnd() * w - pad, y = rnd() * h - pad;
      const r = fluffy ? 2.4 + rnd() * 2.5 : 4 + rnd() * 5;
      const dir = fluffy ? rnd() * TAU : (rnd() - 0.5) * 1.6 + (rnd() < 0.5 ? 0 : Math.PI);
      const arc = fluffy ? 0.6 + rnd() * 0.8 : 0.22 + rnd() * 0.41;
      const light = rnd() < (fluffy ? 0.65 : 0.5);
      g.strokeStyle = light ? "rgba(255,255,255,.68)" : "rgba(210,210,210,.48)";
      g.lineWidth = (fluffy ? 1.7 : 1) + rnd() * 1.5;
      // 越界的绒丝接到另一边，平铺时不露方格。
      for (let u = x; u < w + pad; u += w) for (let v = y; v < h + pad; v += h) {
        g.beginPath(); g.arc(u, v, r, dir - arc, dir + arc); g.stroke();
      }
    }
  };
  const fur = canvasTex(256, 128, pile);
  const panels = canvasTex(1024, 512, (g, w, h) => {
    g.fillStyle = g.createPattern(fur.image, "repeat"); g.fillRect(0, 0, w, h);
    // 球面正中朝前的是 u = 1/4。两侧省道和后中缝，压一条暗线，边上留一排浅针脚。
    for (const u of [0.06, 0.44, 0.75]) {
      g.save(); g.translate(w * u, 0);
      g.fillStyle = "rgba(91,85,48,.08)"; g.fillRect(-2, 0, 4, h);
      g.fillStyle = "rgba(91,85,48,.18)"; g.fillRect(-0.75, 0, 1.5, h);
      g.fillStyle = "#fff";
      for (let y = 0; y < h; y += 8) g.fillRect(2, y, 1.6, 5);
      g.restore();
    }
  });
  const patch = canvasTex(256, 256, (g, w, h) => {
    pile(g, w, h, true);
    g.translate(128, 128);
    const rim = g.createRadialGradient(0, 0, 91, 0, 0, 128);
    rim.addColorStop(0, "rgba(164,128,69,0)"); rim.addColorStop(1, "rgba(164,128,69,.26)");
    g.fillStyle = rim; g.fillRect(-128, -128, w, h);
    const shade = g.createLinearGradient(0, -88, 0, -20);
    shade.addColorStop(0, "rgba(158,98,33,.46)"); shade.addColorStop(1, "rgba(158,98,33,0)");
    g.fillStyle = shade; g.fillRect(-128, -128, w, h);
    g.setLineDash([7, 5]); g.lineCap = "round";
    for (const [r, color] of [[117, "rgba(147,112,61,.48)"], [115, "#fff"]]) {
      g.beginPath(); g.arc(0, 0, r, 0, TAU);
      g.lineWidth = 2; g.strokeStyle = color; g.stroke();
    }
  });
  // 罗纹的起伏、顶部的缎光和底部的暖阴影都烘在同一张小图里。
  const rib = canvasTex(128, 128, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    for (const [t, color] of [[0, "#f1ba26"], [0.12, "#ffda4b"], [0.155, "#ffe575"], [0.21, "#f6c736"],
      [0.4, "#cb891d"], [0.7, "#ce8816"], [0.83, "#e39c14"], [1, "#f1ba26"]]) grad.addColorStop(t, color);
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    for (const [dx, width, color] of [[0, 5, "rgba(164,90,0,.20)"], [4, 3, "rgba(255,254,210,.29)"]]) {
      g.beginPath();
      for (let x = dx - 48; x <= w + 16; x += 16) { g.moveTo(x, 0); g.lineTo(x + 32, h); }
      g.lineWidth = width; g.strokeStyle = color; g.stroke();
    }
  }, 13);
  const cheek = canvasTex(64, 64, (g) => {
    const grad = g.createRadialGradient(32, 32, 6, 32, 32, 32);
    grad.addColorStop(0, "#fff"); grad.addColorStop(0.65, "#ffffffe6"); grad.addColorStop(1, "#ffffff00");
    g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
  });

  // 眼睛是有厚度的椭圆布贴。把眼白、眼珠、眼皮和绣线画在一起，眨眼时只需换贴图。
  const eye = (up, lo, radius, closed = 0) => canvasTex(256, 208, (g, w, h) => {
    const oval = (x, y, a, b, color) => {
      g.fillStyle = color; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill();
    };
    const stroke = (color, width) => { g.strokeStyle = color; g.lineWidth = width; g.stroke(); };
    g.fillStyle = "#3e682e"; g.fillRect(0, 0, w, h);
    oval(128, 103, 120, 96, "#5a813f");
    oval(128, 105, 116, 92, "#365929");
    g.save();
    const green = g.createLinearGradient(0, 10, 0, 200);
    green.addColorStop(0, "#80a64e"); green.addColorStop(0.38, "#95b95d"); green.addColorStop(1, "#739747");
    oval(128, 104, 111, 87, green); g.clip();
    g.lineCap = "round";
    if (closed) {
      g.beginPath(); g.moveTo(60, 104 + closed * 21); g.quadraticCurveTo(128, 104 - closed * 64, 196, 104 + closed * 21);
      stroke("#3b5c2c", 15); stroke("#293e23", 9);
    } else {
      // 上下眼皮保留一点弧度，困的时候把上眼皮垂下来。
      const edge = (y, bow) => { g.moveTo(8, y + bow); g.quadraticCurveTo(128, y - bow, 248, y + bow); };
      g.save();
      g.beginPath(); edge(up, 10); g.lineTo(248, lo + 12);
      g.quadraticCurveTo(128, lo - 12, 8, lo + 12); g.closePath();
      g.fillStyle = "#fffef5"; g.fill(); g.clip();
      const y = (up + lo) / 2;
      oval(102, y, radius, radius * 1.09, "#282926");
      oval(102, y + radius * 0.61, radius * 0.55, radius * 0.23, "#464237");
      oval(102 - radius * 0.29, y - radius * 0.35, radius * 0.27, radius * 0.27, "#fff");
      g.restore();
      g.beginPath(); edge(up, 10); edge(lo, 12); stroke("#55793c", 4);
      g.setLineDash([5, 5]); g.beginPath(); edge(up - 7, 10); edge(lo + 7, 12); stroke("#b1c87b", 2);
    }
    g.restore();
    g.globalCompositeOperation = "multiply";
    g.drawImage(felt.image, 0, 0, w, h);
  });
  const eyes = {
    open: eye(94, 138, 20), half: eye(114, 142, 17), wide: eye(38, 170, 31),
    happy: eye(0, 0, 0, 1), sleep: eye(0, 0, 0, -1),
  };
  TEX = { felt, fur, panels, patch, rib, cheek, eyes };
  return TEX;
}

/* ---------------------------------------------------------------- 造型 */
// 在单位球上裁剪轮廓，同时烘入柔和的布料渐变。直接修正球面法线，避免经线接缝。
function stuffed(ws, hs, shape) {
  const g = new THREE.SphereGeometry(1, ws, hs);
  const p = g.attributes.position, v = new THREE.Vector3(), n = new THREE.Vector3(), tint = new THREE.Color();
  const colors = new THREE.BufferAttribute(new Float32Array(p.count * 3), 3);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    tint.lerpColors(C.back, C.front, (v.z + 1) / 2);
    shape(v, tint, n.copy(v));
    n.normalize();
    g.attributes.normal.setXYZ(i, n.x, n.y, n.z);
    p.setXYZ(i, v.x, v.y, v.z);
    colors.setXYZ(i, tint.r, tint.g, tint.b);
  }
  g.setAttribute("color", colors);
  return g;
}

// 同心椭圆逐圈缝合，轮廓给出半径和离底布的高度。脸和肚皮都沿玩偶表面弯曲。
function panel(segments, profile, point) {
  const positions = [], uv = [], index = [];
  const add = (x, y, lift) => {
    const p = point(x, y, lift);
    positions.push(p.x, p.y, p.z); uv.push((x + 1) / 2, (y + 1) / 2);
  };
  add(0, 0, profile[0][1]);
  for (let j = 1; j < profile.length; j++) {
    const [r, lift] = profile[j], start = 1 + (j - 1) * segments;
    for (let i = 0; i < segments; i++) {
      const t = TAU * i / segments;
      add(r * Math.cos(t), r * Math.sin(t), lift);
      const a = start + i, b = start + (i + 1) % segments;
      if (j === 1) index.push(0, a, b);
      else index.push(a - segments, a, b, a - segments, b, b - segments);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setIndex(index);
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

// 椭球表面上的点 / 法线（c = 中心，r = 半径）
const ellZ = (c, r, x, y) => c.z + r.z * Math.sqrt(Math.max(0, 1 - ((x - c.x) / r.x) ** 2 - ((y - c.y) / r.y) ** 2));
const ellN = (c, r, p) => new THREE.Vector3((p.x - c.x) / r.x ** 2, (p.y - c.y) / r.y ** 2, (p.z - c.z) / r.z ** 2).normalize();
const ZAX = new THREE.Vector3(0, 0, 1);
// 把一个平面贴片放到椭球表面（朝外，略微浮起）
function stick(obj, c, r, x, y, lift = 0.03) {
  const p = new THREE.Vector3(x, y, ellZ(c, r, x, y));
  const n = ellN(c, r, p);
  obj.position.copy(p).addScaledVector(n, lift);
  obj.quaternion.setFromUnitVectors(ZAX, n);
  return obj;
}

/* ---------------------------------------------------------------- build */
export function buildDino({ toon, outlined }) {
  const T = textures();
  const B = hasChar("dino"); // v69：身体、头、四肢、尾巴、背刺用 Blender 的带骨骼模型，这里只摆关节和布贴
  const felt = toon(0xffffff, { map: T.felt, vertexColors: true });
  const pileMat = (color, map, vertexColors = false) => toon(color, { map, vertexColors, bumpMap: map, bumpScale: 0.24 });
  const plush = pileMat(0xffffff, T.fur, true);
  const coat = pileMat(0xffffff, T.panels, true);
  const soft = (geo, mat = plush, line = 0.018) => outlined(new THREE.Mesh(geo, mat), line);
  const basic = (color) => new THREE.MeshBasicMaterial({ color });
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body);

  // ---- 上下两块共用梨形截面。最窄处藏在游泳圈内，头歪过来也能遮住接缝。
  const BC = new THREE.Vector3(0, 0.436, 0), BR = new THREE.Vector3(0.544, 0.414, 0.492);
  const HC = new THREE.Vector3(0, 0.05, 0.01), HR = new THREE.Vector3(0.5, 0.47, 0.47);
  const taper = (y) => 1 - 0.085 * y - 0.032 * y * y;
  const pear = (parent, c, r, upper) => {
    if (B) return;
    const geo = stuffed(44, 28, (p, color, n) => {
      // 游泳圈上下和布贴边缘的柔和接触阴影。
      const shade = upper ? THREE.MathUtils.smoothstep(-p.y, 0.28, 0.72) : THREE.MathUtils.smoothstep(p.y, -0.05, 0.31);
      color.multiplyScalar(1 - 0.36 * shade);
      if (upper && p.z > 0) {
        const eye = ((Math.abs(p.x) - 0.26) / 0.31) ** 2 + ((p.y - 0.44) / 0.24) ** 2;
        color.multiplyScalar(0.78 + 0.22 * THREE.MathUtils.smoothstep(eye, 0.45, 1.7));
      }
      const w = taper(p.y);
      n.y = p.y * w + (1 - p.y * p.y) * (0.085 + 0.064 * p.y);
      p.x *= w; p.z *= w;
      // 用空间坐标轻推轮廓，保持经线两端和极点重合。正面布贴下方仍是原来的曲面。
      const loose = 1 - THREE.MathUtils.smoothstep(p.z, 0.1, 0.46);
      const d = 0.006 * Math.sin(9 * p.x + 9 * p.y + 6 * p.z + (upper ? 0 : 2))
        + 0.004 * Math.sin(11 * p.x - 14 * p.y + 16 * p.z)
        + 0.003 * Math.sin(21 * p.x + 24 * p.y - 11 * p.z);
      p.addScaledVector(n, loose * d);
    });
    const m = soft(geo, coat, 0.02);
    m.scale.copy(r); m.position.copy(c); parent.add(m);
  };
  pear(body, BC, BR, false);
  const head = new THREE.Group();
  head.position.y = 0.95;
  body.add(head);
  pear(head, HC, HR, true);

  // 白肚皮贴着梨形截面绕到底部，外缘轻轻压入底布。
  const front = (c, r, x, y) => {
    const q = (y - c.y) / r.y, w = taper(q);
    return c.z + r.z * Math.sqrt(Math.max(0, w * w * (1 - q * q) - (x / r.x) ** 2));
  };
  const bib = panel(36, [[0, 0.034], [0.28, 0.033], [0.55, 0.028], [0.78, 0.02],
    [0.91, 0.014], [0.975, 0.009], [1, -0.005]], (u, v, lift) => {
    const x = u * (0.324 - 0.015 * v), y = 0.352 + v * 0.279;
    return new THREE.Vector3(x, y, front(BC, BR, x, y) + lift);
  });
  const patch = new THREE.Mesh(bib, pileMat(C.belly, T.patch));
  body.add(patch);

  // ---- 游泳圈略斜，内缘和收腰处相交
  const ring = soft(new THREE.TorusGeometry(0.504, 0.11, 16, 56), toon(0xffffff, { map: T.rib }), 0.01);
  ring.rotation.set(Math.PI / 2 + 0.062, 0.04, 0);
  ring.scale.set(1.025, 0.976, 0.97);
  ring.position.set(0, 0.64, 0);
  body.add(ring);

  // ---- 小脚保持原来的转轴。脚底压平，收一圈边，再鼓出奶油色的软垫。
  const foot = stuffed(20, 12, (p, color) => {
    if (p.y < -0.85) {
      p.x *= 1.23; p.z *= 1.23; color.setHex(0xffedbc);
    } else if (p.y < -0.65) {
      p.x *= 1.09; p.z *= 1.09; p.y = -0.59; color.setHex(0xeac583);
    } else if (p.y < -0.48) {
      p.x *= 0.92; p.z *= 0.92; color.setHex(0xa6b66a);
    }
    if (p.y < 0) p.y *= 0.5;
    else color.multiplyScalar(1 - 0.18 * p.y);
    p.z += 0.2;
  });
  const feet = [-1, 1].map((s) => {
    const f = B ? new THREE.Group() : soft(foot);
    if (!B) f.scale.set(0.17, 0.14, 0.211);
    f.position.set(s * 0.22, 0.07, 0.24);
    if (!B) f.rotation.y = s * 0.12;
    body.add(f);
    return f;
  });

  // ---- 手腕略收，手心朝前。钓竿和铲子仍装在肩膀的 pivot 上。
  const thumb = new THREE.SphereGeometry(1, 10, 6);
  const thumbMat = pileMat(0xd1e59b, T.fur);
  const arms = [-1, 1].map((s) => {
    const pivot = new THREE.Group();
    pivot.position.set(s * 0.44, 0.5, 0.1);
    const mitten = soft(stuffed(16, 12, (p, color) => {
      const w = 1 - 0.24 * p.y - 0.15 * Math.exp(-((p.y - 0.24) ** 2) * 14);
      p.x = p.x * w + s * (0.1 * (1 - p.y * p.y) + 0.23 * p.y);
      p.z *= w;
      color.multiplyScalar(1 - 0.3 * THREE.MathUtils.smoothstep(p.y, -0.3, 0.75));
    }));
    mitten.scale.set(0.122, 0.18, 0.125);
    mitten.position.set(s * 0.017, -0.124, 0.133);
    mitten.rotation.x = -0.54;
    const tip = soft(thumb, thumbMat);
    tip.scale.set(0.058, 0.068, 0.062);
    tip.position.set(-s * 0.051, -0.155, 0.249);
    if (!B) pivot.add(mitten, tip);
    pivot.rotation.z = s * 0.35;
    body.add(pivot);
    return pivot;
  });

  // ---- 软毡背刺：极轴沿厚度方向，边缘缝紧一圈。相邻圆片沿背线逐渐缩小。
  const disc = stuffed(16, 6, (p, color) => {
    color.setHex(C.spine).multiplyScalar(0.7 + 0.42 * Math.abs(p.y));
    p.y *= 1.26 - 0.26 * p.y * p.y;
  }).rotateZ(Math.PI / 2);
  const plate = (parent, y, z, size) => {
    if (B) return;
    const m = soft(disc, felt, 0.024);
    m.scale.set(size * 0.48, size, size);
    m.position.set(0, y, z);
    parent.add(m);
  };
  for (const [th, size] of [[-0.09, 0.064], [0.22, 0.076], [0.56, 0.081], [0.9, 0.081],
    [1.23, 0.078], [1.54, 0.074], [1.82, 0.068]]) {
    const q = Math.cos(th);
    plate(head, HC.y + (HR.y + 0.009) * q, HC.z - (HR.z * taper(q) + 0.009) * Math.sin(th), size);
  }
  for (const [y, size] of [[0.492, 0.065], [0.369, 0.06]]) {
    plate(body, y, -front(BC, BR, 0, y) - 0.008, size);
  }

  // ---- 短尾巴。沿 -z 逐渐变细，末梢微微翘起，圆片和尾巴共用一条曲线。
  const tail = new THREE.Group();
  tail.position.set(0, 0.2, -0.36);
  const width = (t) => 0.94 - 0.5 * t;
  const rise = (t) => -0.042 - 0.059 * t + 0.064 * t * t;
  const tailM = soft(stuffed(18, 12, (p, color, n) => {
    const t = p.y;
    // 法线随截面宽度和中心线的斜率一起变化。
    n.y = t * width(t) + 0.5 * (1 - t * t) - p.z * (0.128 * t - 0.059) / 0.154;
    p.x *= width(t);
    p.z = p.z * width(t) + rise(t) / 0.154;
    color.setHex(0xbed382).multiplyScalar(0.78 + 0.28 * t);
  }));
  tailM.scale.set(0.17, 0.277, 0.154);
  tailM.position.z = -0.166;
  tailM.rotation.x = -Math.PI / 2;
  if (!B) tail.add(tailM);
  for (const [t, size] of [[0.12, 0.052], [0.46, 0.044], [0.76, 0.035]]) {
    plate(tail, rise(t) + 0.154 * width(t) * Math.sqrt(1 - t * t) + 0.005, -0.166 - t * 0.277, size);
  }
  body.add(tail);

  // ---- 面部。沿头部半径投影布贴，保留原来动画用的局部坐标系。
  const facePanel = (anchor, w, h, segments, profile, flip = false) => {
    const inv = anchor.quaternion.clone().invert();
    const geo = panel(segments, profile, (x, y, lift) => {
      const p = new THREE.Vector3(x * w, y * h, 0).applyQuaternion(anchor.quaternion).add(anchor.position);
      p.sub(HC).divide(HR).normalize();
      const k = taper(p.y);
      p.x *= k; p.z *= k;
      p.multiply(HR).add(HC);
      p.addScaledVector(ellN(HC, HR, p), lift);
      return p.sub(anchor.position).applyQuaternion(inv);
    });
    if (flip) {
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    }
    return geo;
  };
  const eyeMat = (state) => toon(0xffffff, { map: T.eyes[state] });
  const awake = eyeMat("open"), smiling = eyeMat("happy"), asleep = eyeMat("sleep");
  const eyes = [-1, 1].map((s) => {
    const g = stick(new THREE.Group(), HC, HR, s * 0.13, 0.27, 0.035);
    g.rotateZ(s * -0.06);
    const pad = facePanel(g, 0.152, 0.121, 28, [[0, 0.024], [0.48, 0.022], [0.78, 0.015],
      [0.88, 0.012], [0.95, 0.014], [1, -0.004]], s < 0);
    const open = new THREE.Mesh(pad, awake), happy = new THREE.Mesh(pad, smiling), sleep = new THREE.Mesh(pad, asleep);
    g.add(open, happy, sleep);
    head.add(g);
    return { g, open, happy, sleep };
  });

  // 小鼻孔和浅浅的腮红
  const nostril = new THREE.SphereGeometry(1, 8, 5), thread = basic(C.nostril);
  const blushMat = new THREE.MeshBasicMaterial({ map: T.cheek, color: 0xff8793, transparent: true, opacity: 0.55, depthWrite: false });
  const blush = [-1, 1].map((s) => {
    const n = stick(new THREE.Mesh(nostril, thread), HC, HR, s * 0.053, 0.008, 0.005);
    n.scale.set(0.011, 0.017, 0.007); n.rotateZ(-s * 0.37);
    head.add(n);
    const b = stick(new THREE.Mesh(undefined, blushMat), HC, HR, s * 0.31, 0.02, 0.045);
    b.geometry = facePanel(b, 0.104, 0.065, 20, [[0, 0.005], [0.6, 0.005], [1, 0.003]]);
    head.add(b);
    return b;
  });

  // ---- 笑线下压着五片小毡牙，圆角、薄斜边，牙尖稍翘
  const MY = -0.1;
  const mouth = new THREE.Group();
  const mc = new THREE.Vector3(0, MY, ellZ(HC, HR, 0, MY) + 0.03);
  mouth.position.copy(mc);
  head.add(mouth);
  const my = (x) => MY + 0.046 * (x / 0.303) ** 2 + 0.003 * Math.cos(x * 22);
  const mpts = Array.from({ length: 17 }, (_, i) => {
    const x = 0.306 * Math.sin((i / 16 - 0.5) * Math.PI), y = my(x);
    const lift = i === 0 || i === 16 ? -0.008 : 0.008;
    return new THREE.Vector3(x, y, front(HC, HR, x, y) + lift).sub(mc);
  });
  mouth.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mpts), 32, 0.0085, 6, false), basic(C.seam)));
  const fang = (x, w, h) => {
    const shape = new THREE.Shape(), left = x - w / 2, right = x + w / 2, tip = x * 0.96;
    shape.moveTo(left + 0.006, 0);
    shape.quadraticCurveTo(left, 0, left + 0.003, -0.006);
    shape.lineTo(tip - 0.006, -h + 0.004);
    shape.quadraticCurveTo(tip, -h - 0.004, tip + 0.006, -h + 0.004);
    shape.lineTo(right - 0.003, -0.006); shape.quadraticCurveTo(right, 0, right - 0.006, 0);
    shape.closePath();
    return shape;
  };
  const teeth = new THREE.ExtrudeGeometry([
    fang(-0.226, 0.106, 0.084), fang(-0.111, 0.08, 0.058), fang(0, 0.074, 0.05),
    fang(0.111, 0.08, 0.058), fang(0.226, 0.106, 0.084),
  ], { depth: 0.005, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 1, curveSegments: 2 });
  const pos = teeth.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), dy = pos.getY(i), y = my(x) + dy;
    pos.setXYZ(i, x, y - MY, front(HC, HR, x, y) + 0.003 + dy * dy + pos.getZ(i) - mc.z);
  }
  teeth.computeVertexNormals();
  mouth.add(new THREE.Mesh(teeth, toon(0xfffef6)));
  const yawn = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: 0x6b2f2f }));
  yawn.scale.set(1.3, 1, 0.3);
  yawn.position.set(0, -0.035, 0.0);
  yawn.visible = false;
  mouth.add(yawn);

  // ---- 睡帽、鼻涕泡、汗滴
  const cap = new THREE.Group();
  const capCone = outlined(new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.6, 14), toon(0x7c8cf0)), 0.025);
  capCone.position.y = 0.28;
  const pom = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), toon(0xffffff)), 0.02);
  pom.position.set(0, 0.6, 0);
  const brim = outlined(new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.055, 6, 18), toon(0xffffff)), 0.02);
  brim.rotation.x = Math.PI / 2;
  cap.add(capCone, pom, brim);
  cap.position.set(0.08, 0.46, -0.04);
  cap.rotation.z = -0.4;
  cap.visible = false;
  head.add(cap);

  const bubble = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10),
    new THREE.MeshToonMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.7 }));
  stick(bubble, HC, HR, 0.08, -0.04, 0.09);
  bubble.visible = false;
  head.add(bubble);

  const sweat = new THREE.Group();
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), toon(0x9fd8ff));
  const dropTop = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.08, 10), toon(0x9fd8ff));
  dropTop.position.y = 0.05;
  sweat.add(drop, dropTop);
  sweat.position.set(0.42, 0.2, 0.22);
  sweat.visible = false;
  head.add(sweat);

  // open 是天生的困困眼，half 更困，wide 吓一跳。
  function setEyes(state) {
    const show = state === "open" || state === "half" || state === "wide";
    if (show) awake.map = T.eyes[state];
    for (const e of eyes) {
      e.open.visible = show;
      e.happy.visible = state === "happy";
      e.sleep.visible = state === "sleep";
    }
  }
  setEyes("open");

  const D = { root, body, head, eyes, arms, ears: [], tail, feet, blush, blushMat, mouth, yawn, cap, bubble, sweat, setEyes, height: 1.5 };
  if (B) {
    const map = charMap(T.fur, 0.45, 0.9);
    rigChar("dino", D, toon(0xffffff, { vertexColors: true, map, bumpMap: map, bumpScale: 0.24 }), { hips: [patch], chest: [ring] });
  }
  root.traverse((o) => { o.userData.what = "pet"; });
  return D;
}
