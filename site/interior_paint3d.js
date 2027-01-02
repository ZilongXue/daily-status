// Loaded with the cutaway. World units here are those of interior3d, independent
// of the island scale. Landscape batches skip both picking and shadow passes.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const tau = 2 * Math.PI;
const { sin, cos, abs, sqrt, max, min, hypot } = Math;
const clamp = (x) => max(0, min(1, x));
const path = (z) => 0.38 * sin(1.88 * (z - 1.8));
const lamps = [
  [-1.07, 2.35],
  [0.91, 3.87],
];
const ground = -0.314;

export function cottage({ scene, camera, paint, garden, quality, rng, own, models, L, POS }) {
  const hour = { value: new THREE.Vector2() },
    clock = { value: 0 };
  const uniforms = { hour, clock, fire: { value: 0 }, contact: { value: contacts(own, POS) } };
  L.hemiSky[0].setHex(0xc0dcff);
  L.hemiGround[0].setHex(0xe19b74);
  L.hemiSky[1].setHex(0x8c99ed);
  L.hemiGround[1].setHex(0x986892);
  L.key[1].setHex(0xcebcff);
  L.hemiI = [1.44, 1.45];
  L.keyI = [2.14, 1.27];
  L.fillI = [0.5, 0.74];
  function mesh(g, m) {
    const item = new THREE.Mesh(g, m);
    item.raycast = () => {};
    scene.add(item);
    return item;
  }
  shaft(mesh, uniforms);
  atmosphere(mesh, uniforms, rng(222));
  const backdrop = sky(mesh, own, rng);
  const meadow = gardenBed(mesh, uniforms, garden, rng(619), rng(44));
  return {
    merge: new URLSearchParams(location.search).get("style") !== "outline",
    ...interiorMaterials(models, paint, uniforms),
    porch,
    update(t, night, cooking) {
      uniforms.fire.value = 0.65 + cooking * 0.57 + 0.08 * sin(t * 13.1);
      clock.value = t;
      const dusk = paint.evening.value.x * (1 - night);
      hour.value.set(dusk, night);
      L.key[0].setHex(dusk > 0.5 ? 0xffb780 : 0xffedd0);
      backdrop(night > 0.5 ? 2 : dusk > 0.5 ? 1 : 0);
      meadow(camera, quality?.() ?? 0);
    },
  };
}

// The far shore never moves relative to the garden. Paint it just once on a
// distant vertical plane, leaving real depth for the trees and cottage.
function sky(mesh, own, rng) {
  const mat = new THREE.MeshBasicMaterial({ toneMapped: false });
  const g = new THREE.PlaneGeometry(42, 15);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, ((uv.getX(i) - 0.5) * 42) / 9.6 + 0.5, ((uv.getY(i) - 0.5) * 15) / 6 + 0.5);
  mesh(g, mat).position.set(0, 2, -7);
  const maps = [];
  return (index) => {
    if (!maps[index]) {
      const canvas = document.createElement("canvas");
      canvas.width = 960;
      canvas.height = 600;
      const c = canvas.getContext("2d"),
        random = rng(63);
      const night = index === 2;
      const tone = (d, s, n) => [d, s, n][index];
      const gradient = (y, h, a, b) => {
        const grad = c.createLinearGradient(0, y, 0, y + h);
        grad.addColorStop(0, a);
        grad.addColorStop(1, b);
        return grad;
      };
      const oval = (x, y, w, h, color) => {
        c.fillStyle = color;
        c.beginPath();
        c.ellipse(x, y, w, h, 0, 0, tau);
        c.fill();
      };
      const halo = (x, y, r, color) => {
        const grad = c.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, color);
        grad.addColorStop(1, color.slice(0, 7) + "00");
        oval(x, y, r, r, grad);
      };
      c.fillStyle = gradient(40, 270, tone("#55adfb", "#9081ea", "#232562"), tone("#cef7ff", "#ffbd86", "#786abc"));
      c.fillRect(0, 0, 960, 600);
      const sx = 376,
        sy = index === 1 ? 216 : 164;
      if (night)
        for (let i = 0; i < 240; i++) {
          const x = random() * 960,
            y = random() * 295,
            r = 0.45 + random() ** 4 * 1.7;
          halo(x, y, r * 4, "#a3e8ff88");
          oval(x, y, r, r, "#fff5db");
          if (r > 1.94) {
            oval(x, y, 0.8, 5, "#fff7ec");
            oval(x, y, 5, 0.8, "#fff7ec");
          }
        }
      halo(sx, sy, 145, tone("#fff8b991", "#ffbe41ff", "#afa1ffb8"));
      halo(sx, sy, 68, "#ffea98a9");
      c.save();
      c.beginPath();
      c.arc(sx, sy, 30, 0, tau);
      if (night) {
        c.arc(sx + 13, sy - 10, 26, 0, tau);
        c.clip("evenodd");
        c.beginPath();
        c.arc(sx, sy, 30, 0, tau);
      }
      c.fillStyle = "#fff7ce";
      c.fill();
      // reset the crescent clipping path
      c.restore();
      for (const [x, y, r] of [
        [210, 197, 1.2],
        [655, 148, 1.42],
        [524, 224, 0.65],
        [296, 246, 0.53],
        [755, 238, 1.13],
        [444, 109, 0.5],
      ]) {
        const fill = gradient(y - r * 37, r * 54, tone("#edfaff", "#fff3be", "#8279c0"), tone("#aedaff", "#ff9493", "#464897"));
        c.globalAlpha = night ? 0.23 : 0.91;
        for (const [a, b, w, h] of [
          [-42, 0, 36, 12],
          [-18, -10, 24, 20],
          [14, -14, 32, 28],
          [48, -3, 27, 15],
          [4, 4, 94, 11],
        ])
          oval(x + r * a, y + r * b, r * w, r * h, fill);
      }
      c.globalAlpha = 1;
      for (let k = 0; k < 3; k++) {
        c.beginPath();
        c.moveTo(0, 320);
        for (let i = 0; i <= 960; i++) {
          const h = 267 + 16 * k + sin(i * 0.023 + k * 1.8) * 15 + cos(i * 0.042) * 3 + cos(i * 0.004) * 17;
          c.lineTo(i, h);
        }
        c.lineTo(960, 320);
        c.fillStyle = tone(
          ["#9cd4f4", "#80bff2", "#68b3dc"],
          ["#f29c9d", "#c387a7", "#9777ad"],
          ["#55579f", "#464b90", "#363f78"],
        )[k];
        c.fill();
      }
      c.fillStyle = gradient(309, 160, tone("#a4e7ff", "#ffd987", "#5b6ebe"), tone("#318ae7", "#af84c6", "#213e84"));
      c.fillRect(0, 309, 960, 291);
      for (let i = 0; i < 1050; i++) {
        const y = 310 + random() ** 2 * 180;
        const x = i < 800 ? random() * 960 : sx + (random() - 0.5) * (62 + y - 310);
        c.globalAlpha = 0.16 + random() * 0.53;
        oval(x, y, random() * 11 + 1, random() * 0.95 + 0.25, i < 800 ? tone("#ffffff", "#ffeab8", "#8aaaee") : "#fff8cd");
      }
      // A pair of distant gulls over the inlet.
      if (!night) {
        c.globalAlpha = 0.67;
        c.lineWidth = 2.6;
        c.lineCap = "round";
        c.strokeStyle = index ? "#964f67" : "#4280ab";
        for (const [x, y, r] of [
          [481, 180, 1],
          [511, 162, 0.72],
        ]) {
          c.beginPath();
          c.moveTo(x - 13 * r, y - 6 * r);
          c.quadraticCurveTo(x - 4 * r, y - 6 * r, x, y);
          c.quadraticCurveTo(x + 4 * r, y - 9 * r, x + 13 * r, y - 10 * r);
          c.stroke();
        }
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.MirroredRepeatWrapping;
      texture.colorSpace = THREE.SRGBColorSpace;
      own.tex.push(texture);
      maps[index] = texture;
    }
    mat.map = maps[index];
  };
}

// Lighting is baked at each root. Grass shares the same colour bands, dappled
// shadows and lamp falloff as the earth between blades.
const gardenVertex = `
attribute vec3 color;
attribute float tip;
uniform float clock;
uniform vec2 hour;
varying vec3 shade;
void main(){
  vec3 p=position;
  p.x+=.024*max(0.,tip)*sin(1.7*clock+3.2*p.z+1.8*p.x);
  vec2 a=p.xz-vec2(-1.07,2.35), b=p.xz-vec2(.91,3.87);
  float light=exp(-3.7*min(dot(a,a),dot(b,b)));
  light+=.58*exp(-1.6*dot(p.xz-vec2(-.31,1.42),p.xz-vec2(-.31,1.42)));
  vec3 dusk=vec3(1.04,.69,.86)*color+vec3(.033,.009,.049);
  vec3 moon=vec3(.146,.277,.54)*color+vec3(.009,.02,.064);
  shade=mix(mix(color,dusk,hour.x),moon,hour.y);
  shade+=(hour.y+.54*hour.x)*vec3(1.,.484,.103)*(color.g+.083)*light;
  shade+=hour.y*vec3(.088,.033,.019)*smoothstep(.14,.36,color.r)*smoothstep(1.65,2.1,p.z)*(1.-smoothstep(.44,.79,abs(p.x)));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}
`;
function gardenBed(mesh, uniforms, models, random, sideRandom) {
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexShader: gardenVertex,
    fragmentShader: `varying vec3 shade;
    void main(){ gl_FragColor=vec4(shade,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,
  });
  const p = [],
    colors = [],
    tips = [],
    indices = [];
  const rgb = new THREE.Color();
  function vertex(x, y, z, color, k = 1, tip = 0) {
    p.push(x, y, z);
    tips.push(tip);
    if (typeof color === "number") rgb.setHex(color);
    else rgb.copy(color);
    rgb.multiplyScalar(k).toArray(colors, colors.length);
    return tips.length - 1;
  }
  function flush() {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute("tip", new THREE.Float32BufferAttribute(tips, 1));
    if (indices.length) geo.setIndex(indices.slice());
    p.length = colors.length = tips.length = indices.length = 0;
    return mesh(geo, mat);
  }
  const stones = [];
  for (let i = 0; i < 11; i++) {
    const z = 2.075 + 0.362 * i;
    stones.push([path(z) + 0.044 * (i % 2 ? 1 : -1), z, 0.175 + 0.055 * random()]);
  }
  const shade = new THREE.Color(),
    grass = new THREE.Color(),
    jade = new THREE.Color(0x258754),
    lime = new THREE.Color(0xabde34);
  function field(x, z) {
    const k = clamp(
      0.51 +
        0.21 * sin(x * 4 + z * 2) +
        0.25 * sin(x * 1.8 - z * 5.1) +
        0.09 * sin(11 * x + 5 * z) * cos(9 * z) +
        0.21 * (random() - 0.5),
    );
    const canopy = clamp(
      0.38 +
        0.43 * sin(1.96 * x + 2.53 * z) +
        0.17 * cos(4.13 * x + 5.7 * z) +
        0.22 * cos(8 * x) * cos(10 * z) +
        0.13 * sin(17 * x + 9 * z),
    );
    let ao = 0.74 * clamp(1 - 3 * max(0, abs(x) - 1.8, z - 1.33));
    if (abs(x) < 0.89) {
      for (const [u, v, r] of stones) ao = max(ao, 0.65 * clamp(3.7 - (hypot(x - u, 1.27 * (z - v)) * 2.52) / r));
      ao = max(ao, 0.9 * clamp((1.98 - z) * 9) * clamp((0.86 - abs(x)) * 6));
    }
    for (const [u, v] of lamps) ao = max(ao, 0.93 * clamp(1.24 - hypot(x - u, z - v) * 4.7));
    shade.setRGB(1 - 0.86 * canopy, 1 - 0.72 * canopy, 1 - 0.09 * canopy).multiplyScalar(1 - ao);
    return grass.lerpColors(jade, lime, k).multiply(shade);
  }
  const N = 96;
  for (let j = 0; j <= N; j++)
    for (let i = 0; i <= N; i++) {
      const x = (i - N / 2) * 0.063,
        z = 1.19 + j * 0.052;
      field(x, z);
      const trail = clamp((0.37 + 0.07 * random() - abs(x - path(z))) * 9);
      grass.lerp(rgb.setHex(0xf5cf8f).multiply(shade), trail);
      const a = vertex(x, ground, z, grass, 0.74 + 0.39 * random());
      if (i * j) indices.push(a, a - 1, a - N - 1, a - N - 1, a - 1, a - N - 2);
    }
  // The corners beside the cut wall are only a few pixels wide on a phone.
  const rim = vertex(-3, ground - 0.023, -5, 0x3d845d);
  vertex(3, ground - 0.023, -5, 0x39845d);
  vertex(3, ground - 0.023, 1.4, 0x93c135);
  vertex(-3, ground - 0.023, 1.4, 0x387441);
  indices.push(rim, rim + 1, rim + 2, rim, rim + 2, rim + 3);
  const scenery = [];
  const color = new THREE.Color(),
    n = new THREE.Vector3();
  function model(name, x, y, z, s, angle = 0, tint = 0xffffff) {
    if (!models?.[name]) return;
    const g = models[name].clone(),
      { position, normal, color: c } = g.attributes;
    for (const k in g.attributes) if (!["position", "normal", "color"].includes(k)) g.deleteAttribute(k);
    if (typeof s === "number") g.scale(s, s, s);
    else g.scale(...s);
    g.rotateY(angle);
    g.translate(x, y, z);
    const base = new THREE.Color(tint);
    for (let i = 0; i < c.count; i++) {
      n.fromBufferAttribute(normal, i);
      color.fromBufferAttribute(c, i).multiply(base);
      const sun = clamp(n.y * 0.63 - n.x * 0.56 + n.z * 0.26 + 0.22);
      if (name === "tree_peach") color.setRGB(0.065 + 0.26 * sun, 0.36 + 0.26 * sun, 0.064);
      if (name === "step_stone") color.multiplyScalar(0.84 + 0.15 * sin(z * 24) + 0.09 * sin(31 * position.getX(i) + z * 47));
      color.multiplyScalar(0.32 + sun);
      if (z < 0) color.lerp(rgb.setHex(0x5dadd8), z < -4 ? 0.29 : 0.088);
      c.setXYZ(i, color.r, color.g, color.b);
    }
    g.deleteAttribute("normal");
    g.setAttribute("tip", new THREE.BufferAttribute(new Float32Array(position.count), 1));
    scenery.push(g);
  }
  model("tree_peach", -2.66, ground, -3.12, 1.83, 0.7);
  model("peach_trunk", -2.66, ground, -3.12, 1.83, 0.7);
  model("pine", 2.42, ground, -3.67, 2.56, 1.94);
  model("pine", 1.54, ground, -4.5, 1.78, 1.9);
  model("pine", -1.16, ground, -4.1, 1.81, 1.7);
  for (const [x, z, r] of stones) model("step_stone", x, ground - 0.006, z, [r, 0.127, r * 0.77], random() * 0.8 - 0.4, 0xe8d8c6);
  for (const [x, z, s] of [
    [-1.89, 2.9, 0.86],
    [1.84, 2.49, 0.83],
    [-1.63, 4.9, 1.31],
    [1.7, 5.04, 1.06],
  ]) {
    model("bush_a", x, ground, z, s);
    model("mush_red", x * 0.75, ground, z - 0.19, 1.44);
    model("mush_orange", x * 0.67, ground, z - 0.05, 0.95);
  }
  // Flowers. Each petal has a cupped tip and a sunlit side.
  function drift(cx, cz, col) {
    for (let j = 0; j < 34; j++) {
      const d = 0.079 * sqrt(j),
        x = cx + 1.2 * d * cos(j * 2.4),
        z = cz + 0.76 * d * sin(j * 2.4);
      if (abs(x - path(z)) < 0.33 || (z < 1.95 && abs(x) < 0.81)) continue;
      const h = 0.106 + random() * 0.12,
        r = 0.035 + random() * 0.039;
      const y = ground + h,
        blossom = j < 12 || random() < 0.1;
      const flower = j % 4 ? col : 0xfffcee;
      field(x, z);
      const gain = 0.46 + shade.g * 0.66;
      const l = vertex(x - 0.011, ground, z, 0x32863c);
      vertex(x + 0.011, ground, z, 0x4f9836);
      vertex(x, y, z, 0xa2ce34);
      indices.push(l, l + 1, l + 2);
      for (let k = 0; k < (blossom ? 5 : 3); k++) {
        const angle = j + (k * tau) / (blossom ? 5 : 3),
          u = r * cos(angle),
          v = r * sin(angle);
        const add = (a, b, t) =>
          vertex(
            x + u * a - v * b,
            y + r * a * 0.35 - (v * a + u * b) * 0.47,
            z + v * a + u * b,
            blossom ? flower : 0x9ddc31,
            t * gain,
          );
        const i = add(0, 0, blossom ? 0.73 : 0.21);
        add(0.62, 0.4, 0.93);
        add(1, 0.23, 1.4);
        add(1, -0.21, 1.17);
        add(0.6, -0.4, 0.77);
        indices.push(i, i + 1, i + 2, i, i + 2, i + 3, i, i + 3, i + 4);
      }
      if (blossom) {
        const i = vertex(x, y + 0.026, z, 0xffdf30, 1.37);
        for (let k = 0; k < 6; k++) {
          const v = 0.39 * r * sin((k * tau) / 6);
          vertex(x + 0.39 * r * cos((k * tau) / 6), y + 0.011 - 0.41 * v, z + v, 0xff9503);
          indices.push(i, i + k + 1, i + ((k + 1) % 6) + 1);
        }
      }
    }
  }
  for (const d of [
    [-0.96, 1.78, 0xff688a],
    [1.23, 1.89, 0xffbd24],
    [-1.21, 3.11, 0xfffbef],
    [0.82, 2.84, 0xff697d],
    [-0.35, 3.63, 0xffc642],
    [1.22, 4.57, 0xffdb40],
    [-1.02, 4.56, 0xff578a],
    [0.14, 5.12, 0xfffbee],
    [-1.34, 2.18, 0xfffae0],
    [1.32, 3.37, 0xfffded],
  ])
    drift(...d);
  function modelsBatch() {
    if (!scenery.length) return;
    const batch = mergeGeometries(scenery);
    scenery.forEach((g) => g.dispose());
    scenery.length = 0;
    return mesh(batch, mat);
  }
  modelsBatch();
  flush();
  // The lateral beds are visible on wider screens. Keep them out of the
  // portrait draw list and use a sparser pass for the back of the garden.
  const frontRandom = random;
  random = sideRandom;
  const side = [];
  const W = 125,
    D = 84;
  for (let j = 0; j <= D; j++)
    for (let i = 0; i <= W; i++) {
      const x = (i - W / 2) * 0.17,
        z = 2.74 - j * 0.113;
      field(x, z);
      const a = vertex(x, ground - 0.012, z, grass, 0.81 + 0.3 * random());
      if (i * j) indices.push(a, a - 1, a - W - 1, a - W - 1, a - 1, a - W - 2);
    }
  for (const sg of [-1, 1]) {
    for (const [x, z, size] of [
      [3.72, -4.75, 1.28],
      [5.4, -5.52, 1.69],
      [6.5, -4.5, 1.17],
    ])
      model("pine", sg * x, ground, z, size, x);
    for (const [x, z, size] of [
      [2.32, -2.47, 1.42],
      [3.15, -2.6, 1.98],
      [4.4, -3.4, 1.46],
      [5.2, -3.2, 2.42],
      [3.82, 0.7, 1.13],
      [2.15, 1.1, 0.63],
    ]) {
      model("bush_a", sg * x, ground, z, size, x);
      model("mush_red", sg * (x - 0.3), ground, z + 0.32, 1.28);
    }
    for (const [x, z, col] of [
      [2.29, 0.46, 0xffca51],
      [2.77, -1.87, 0xff7d93],
      [3.48, -0.9, 0xffefdb],
      [3.15, 1.57, 0xff8395],
      [4.42, -1.84, 0xffb93e],
      [4.67, 0.28, 0xff7b96],
    ])
      drift(x * sg, z + sg * 0.19, col);
  }
  side.push(modelsBatch(), flush());
  const sideEnds = [];
  for (let pass = 0; pass < 2; pass++) {
    for (let j = 0; j < 3000; j++) {
      const x = (1.86 + random() * 3.46) * (j % 2 ? 1 : -1),
        z = 2.1 - random() * 5.6;
      field(x, z);
      for (let b = 0; b < 4; b++) {
        const u = x + 0.061 * cos(b * 2.4),
          v = z + 0.061 * sin(b * 2.4);
        vertex(u - 0.046, ground - 0.019, v, grass, 0.35);
        vertex(u + 0.046, ground - 0.019, v, grass, 0.57);
        vertex(u + (u - x), ground + 0.07 + random() * 0.13, v + (v - z), grass, 1.31, 1);
      }
    }
    sideEnds.push(tips.length);
  }
  const sideGrass = flush();
  side.push(sideGrass);
  random = frontRandom;
  // Three interleaved densities, cut only at whole-fan boundaries. The fixed
  // frontal camera sees this strip from the same angle at every quality.
  const ends = [];
  for (let lod = 0; lod < 3; lod++) {
    const step = lod === 0 ? 0.083 : 0.071;
    for (let u = -1.975; u < 1.975; u += step)
      for (let v = 1.325; v < 5.92; v += step) {
        const x = u + random() * step,
          z = v + random() * step;
        const trim = clamp((abs(x - path(z)) - 0.275) * 10);
        if (!trim || (z < 1.865 && abs(x) < 0.752)) continue;
        const h = (0.065 + 0.067 * random() + 0.026 * cos(9 * x + 4 * z)) * trim;
        field(x, z);
        for (let j = 0; j < 5; j++) {
          const ang = j * 2.4 + x * 5 + z * 3;
          const dx = 0.041 * cos(ang),
            dz = 0.041 * sin(ang);
          const w = lod ? 0.021 : 0.031;
          vertex(x + dx - w, ground - 0.012, z + dz, grass, 0.34);
          vertex(x + dx + w, ground - 0.012, z + dz, grass, 0.52);
          vertex(x + dx * 2, ground + h * (0.68 + 0.44 * random()), z + dz * 2, grass, 1.31 + 0.37 * random(), 1);
        }
      }
    ends.push(tips.length);
  }
  const blades = flush();
  blades.geometry.computeBoundingSphere();
  return (camera, q) => {
    for (const item of side) item.visible = camera.aspect > 0.48;
    sideGrass.geometry.setDrawRange(0, sideEnds[q >= 2 ? 0 : 1]);
    const distance = camera.position.distanceTo(blades.geometry.boundingSphere.center) / camera.zoom;
    blades.geometry.setDrawRange(0, distance > 24 ? 0 : ends[q >= 3 || distance > 21 ? 0 : q === 2 || distance > 18 ? 1 : 2]);
  };
}

function porch(s, rbox, cyl) {
  // Trailing strawberry vines at the ends of the light string.
  for (const sign of [-1, 1]) {
    const points = [];
    for (let j = 0; j < 20; j++) {
      const t = j / 19;
      const x = sign * (1.575 - 0.53 * (1 - t) ** 4 + 0.041 * sin(t * 11));
      const y = 1.995 - 0.49 * t * t + 0.023 * cos(12 * t);
      const z = -1.04 + 0.038 * cos(15 * t);
      points.push(new THREE.Vector3(x, y, z));
      const swing = j % 2 ? 1 : -1;
      s.add(
        new THREE.SphereGeometry(0.05, 7, 4),
        [0x538d47, 0x84b347, 0x2a9975, 0xb4ce4a][j % 4],
        [x + sign * swing * 0.048, y - 0.051, z + 0.012],
        [0.38, swing * 0.45, sign * swing * 0.81],
        [0.72, 1.32, 0.32],
      );
      if (j === 8 || j === 16) {
        for (let i = 0; i < 5; i++) {
          const a = (i * tau) / 5;
          s.add(new THREE.SphereGeometry(0.024, 6, 4), 0xffe7cd, [x + 0.034 * cos(a), y - 0.04 + 0.034 * sin(a), z + 0.05]);
        }
        s.add(new THREE.SphereGeometry(0.023, 6, 4), 0xffb51d, [x, y - 0.04, z + 0.069]);
      }
    }
    s.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 22, 0.012, 4), 0x47773f);
  }
  // Two overlapping nosings meet the first stepping stone.
  for (let j = 0; j < 2; j++) {
    const z = 1.485 + 0.26 * j,
      y = -0.089 - 0.122 * j,
      w = 1.32 + j * 0.115;
    s.add(rbox(w, 0.133, 0.254, 0.012), 0x7b4029, [0, y - 0.077, z]);
    s.add(rbox(w - 0.055, 0.018, 0.023, 0.006), 0xf6b158, [0, y - 0.035, z + 0.137]);
    s.add(rbox(w + 0.069, 0.053, 0.319, 0.013), 0xe6a263, [0, y, z]);
    for (const side of [-1, 1]) s.add(cyl(0.017, 0.018, 0.009, 8), 0xc28342, [side * w * 0.43, y, z + 0.16], [Math.PI / 2, 0, 0]);
    for (const side of [-1, 1]) s.add(cyl(0.015, 0.018, 0.01, 8), 0xffce64, [side * w * 0.43, y + 0.033, z + 0.065]);
  }
  for (const [x, z] of lamps) {
    const profile = [
      [0, 0.109, 0.108, 0x963e23],
      [0.071, 0.084, 0.068, 0xe3aa53],
      [0.097, 0.066, 0.067, 0x743823],
      [0.216, 0.12, 0.086, 0xa85c2d],
      [0.248, 0.117, 0.121, 0xf5bc50],
      [0.267, 0.092, 0.092, 0xffed95],
      [0.43, 0.142, 0.115, 0x76331f],
      [0.455, 0.165, 0.162, 0xf1ab4b],
      [0.47, 0.05, 0.169, 0xb44822],
      [0.545, 0.029, 0.046, 0xffce64],
    ];
    profile.forEach(([y, rt, rb, tint], i) => {
      const h = (profile[i + 1]?.[0] ?? 0.586) - y;
      s.add(cyl(rt, rb, h, 8), tint, [x, ground + y + h / 2, z]);
    });
    for (let k = 0; k < 4; k++) {
      const a = ((k + 0.5) * Math.PI) / 2;
      s.add(cyl(0.011, 0.012, 0.17, 6), 0x8b482d, [x + 0.094 * cos(a), ground + 0.35, z + 0.094 * sin(a)]);
    }
  }
  s.add(rbox(0.359, 0.82, 0.34, 0.01), 0xffdcad, [0.96, 2.824, -1.26]);
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 2; j++) {
      const width = i % 2 ? 0.12 : 0.24,
        w = j ? 0.37 - width : width;
      s.add(rbox(w - 0.009, 0.101, 0.36, 0.012), [0x9c4840, 0xb4513f, 0xc56746][(i + j) % 3], [
        0.96 + (j ? width : 0) + w * 0.5 - 0.185,
        2.506 + i * 0.11,
        -1.26,
      ]);
    }
  s.add(rbox(0.45, 0.11, 0.434, 0.019), 0x823632, [0.96, 3.24, -1.26]);
  s.add(rbox(0.445, 0.045, 0.428, 0.012), 0xffd694, [0.96, 3.304, -1.26]);
  s.add(rbox(0.33, 0.013, 0.33, 0.008), 0x543048, [0.96, 3.33, -1.26]);
}

// Small, room-local single-channel contact map. Coordinates are in metres and
// each footprint rotates with its prop. Sample only on the receiving surface.
function contacts(own, POS) {
  const n = 256,
    data = new Uint8Array(n * n);
  function stamp(x, z, w, d, angle, power) {
    const r = hypot(w, d),
      c = cos(angle),
      s = sin(angle);
    for (let j = max(0, Math.floor((z - r + 2) * 64)); j < min(n, (z + r + 2) * 64); j++)
      for (let i = max(0, Math.floor((x - r + 2) * 64)); i < min(n, (x + r + 2) * 64); i++) {
        const dx = (i + 0.5) / 64 - 2 - x,
          dz = (j + 0.5) / 64 - 2 - z;
        const a = (c * dx - s * dz) / w,
          b = (s * dx + c * dz) / d;
        const f = clamp(1.4 - hypot(a, b) * 1.4);
        data[j * n + i] = max(data[j * n + i], Math.round(power * 255 * f * f * (3 - 2 * f)));
      }
  }
  stamp(0.36, -0.96, 0.83, 0.52, 0, 0.86);
  for (const [[x, z, angle], w, d, power] of [
    [POS.shelf, 0.64, 0.45, 0.74],
    [POS.recipes, 0.255, 0.244, 0.77],
    [POS.stove, 0.48, 0.39, 0.91],
    [POS.aquarium, 0.696, 0.42, 0.94],
    [POS.incubator, 0.32, 0.27, 0.62],
    [POS.player, 0.4, 0.3, 0.88],
  ])
    stamp(x, z, w, d, angle, power);
  for (const [x, z] of [
    [0.3, 0.12],
    [0.36, 0.7],
  ])
    stamp(x, z, 0.264, 0.196, 0, 0.67);
  for (const [x, z] of [
    [-1.52, 1.12],
    [1.5, -0.98],
    [-0.15, 0.21],
  ])
    stamp(x, z, 0.162, 0.154, 0, 0.9);
  for (let i = 0; i < 3; i++)
    stamp(-0.2 + 0.139 * cos((i * tau) / 3 + 0.5), 0.48 + 0.139 * sin((i * tau) / 3 + 0.5), 0.075, 0.067, 0, 0.89);
  const t = new THREE.DataTexture(data, n, n, THREE.RedFormat);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  own.tex.push(t);
  return t;
}

// Preserve the Blender vertex AO and label parts while still separate, before
// the existing colour batches merge. IDs 0..15 use the shared paint layers.
function interiorMaterials(models, paint, uniforms) {
  const names = new Map(Object.entries(models).map(([key, g]) => [g, key.slice(3)]));
  const fittings = new Set(["stove", "door", "curtain", "mailbox", "aquarium", "shelf"]);
  const types = {
    floor: 16,
    wall: 3,
    tile: 1,
    trim: 0,
    sofa: 6,
    bolster: 6,
    rug: 17,
    curtain: 18,
    stone: 13,
    frame: 0,
    door: 19,
    stove: 14,
    incubator: 6,
  };
  function tag(g, source, kind) {
    const name = names.get(source),
      { position: p, color: c } = g.attributes;
    const ids = new Uint8Array(p.count);
    const brass = c.getX(0) > 0.8 && c.getY(0) > 0.52 && c.getZ(0) < 0.21;
    let type = types[name] ?? 0;
    if (!source) {
      if (brass) type = 4;
      if (c.getY(0) > c.getX(0) && c.getY(0) > c.getZ(0)) type = 12;
      if (p.getY(0) > 0.4 && p.getZ(0) > -0.24 && p.getZ(0) < 0.24) type = 14;
      if (p.getY(0) > 2 && p.getZ(0) < -0.65) type = p.getY(0) > 2.86 ? 1 : 3;
      if (p.getY(0) > 2.38 && p.getX(0) > 0.65 && p.getX(0) < 1.26) type = 2;
      if (p.getY(0) < 1.4 && p.getX(0) > 0.08 && p.getX(0) < 0.65 && p.getZ(0) < -0.92) type = 14;
      if (p.getZ(0) > 2 && c.getY(0) > 0.75) type = 20;
      if (p.getY(0) < -0.17 && p.getZ(0) < 1.32) type = 13;
      if (p.getX(0) < -1.5 && p.getY(0) > 1.38 && type !== 12) type = 14;
    }
    for (let i = 0; i < p.count; i++) {
      const r = c.getX(i),
        b = c.getZ(i),
        green = c.getY(i),
        y = p.getY(i);
      if (kind != null) { ids[i] = kind; continue; }
      let id = type;
      if (name === "plant" || name === "cactus") id = green > r ? 12 : 14;
      if (name === "recipes" && y > 0.51) id = 6;
      if (name === "shelf" && y > 0.86 && y < 1.12 && abs(p.getX(i)) < 0.31) id = 14;
      if (name === "stove" && r < 0.31 && green < 0.14 && b < 0.17) id = 5;
      if (name === "incubator") id = y < 0.32 ? 0 : y > 0.49 ? 14 : 6;
      if (fittings.has(name) && r > 0.48 && green / r > 0.509 && green / r < 0.59 && b / r < 0.155) id = 4;
      ids[i] = id;
    }
    g.setAttribute("substance", new THREE.BufferAttribute(ids, 1));
  }
  function material(mat) {
    // Opt out of the generic vertex-colour classifier in autoSurf.
    mat.userData.auto = true;
    mat.customProgramCacheKey = () => "cottage";
    mat.onBeforeCompile = (sh) => {
      paint.illuminate(sh);
      Object.assign(sh.uniforms, uniforms);
      sh.vertexShader =
        "attribute float substance; flat varying float kind; varying vec3 piece;\n" +
        sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n kind=substance;piece=position;");
      sh.fragmentShader =
        "flat varying float kind; varying vec3 piece; uniform vec2 hour; uniform float fire; uniform sampler2D contact;\n" +
        sh.fragmentShader
          .replace("#include <lights_toon_fragment>", surface + "\n#include <lights_toon_fragment>")
          .replace("#include <opaque_fragment>", roomLight + "\n#include <opaque_fragment>");
    };
  }
  return { tag, material };
}

const surface = `
vec3 roomP=cameraPosition-vViewPosition*mat3(viewMatrix);
vec3 nRoom=normal*mat3(viewMatrix);
vec3 base=diffuseColor.rgb;
float layer=kind==16.||kind==19.?0.:kind==17.||kind==18.?6.:kind==20.?14.:kind;
vec2 uvRoom=abs(nRoom.y)>.6?piece.xz:abs(nRoom.x)>.7?piece.zy:piece.xy;
if(kind==16.)uvRoom=piece.zx*vec2(.86,1.32);
else if(kind==19.||abs(piece.x)>1.66&&kind==0.)uvRoom=uvRoom.yx;
else if(layer==6.)uvRoom*=1.67;
else if(layer==3.)uvRoom*=.93;
else uvRoom*=1.31;
vec4 tex=texture(uPaint,vec3(uvRoom,layer));
float grain=tex.r-.5;
pRough=tex.a;
float amount=1.;
if(layer==0.) {
  amount=kind==16.?1.02:.56;
  base*=vec3(.86,.69,.61);
  base*=max(.43,1.+grain*(kind==16.?1.48:1.01));
  if(kind==16.){
    pPolish=.28;pRough=.39+.49*(tex.a-.48);
    base*=vec3(1.02,1.,.87);
  }
} else if(layer==1.){
  base*=vec3(.84,.33,.56)*(1.+2.1*grain);
  pRough=.36;pPolish=.39;
} else if(layer==2.){
  base*=.92+grain;
} else if(layer==3.){
  base*=vec3(.98,.84,.79)*(1.+grain*1.76);
} else if(layer==6.){
  pSheen=.23;
  base*=max(.47,1.+grain*2.91);
  base*=base.g>base.r?vec3(.52,.93,.84):vec3(.99,.72,.84);
  if(kind==18.){
    vec2 dotUV=fract(piece.xy*12.5)-.5;
    base=mix(base,vec3(1.,.847,.571),.85*(1.-smoothstep(.08,.18,length(dotUV))));
  }
  if(kind==6.&&base.g>base.r&&roomP.z<-.55){
    float seam=cos(piece.x*57.+piece.y*50.)*cos(piece.x*57.-piece.y*50.);
    base*=1.+.15*seam;
  }
  if(kind==17.){
    float band=length((piece.xz-vec2(.3,.22))*vec2(1.,1.39));
    base*=.93+.07*sin(band*121.);
    float angle=atan(piece.x-.3,(piece.z-.22)*1.39);
    float stitch=abs(band-.48-.028*cos(angle*18.));
    base=mix(base,vec3(.98,.66,.41),.76*(1.-smoothstep(.007,.021,stitch)));
    base*=vec3(1.,.7,.81);
  }
} else if(layer==4.||layer==5.){
  pMetal=layer==4.?.87:.57;
  base*=1.+grain;
  pRough=layer==4.?.255:.36;
} else if(layer==14.){
  amount=.4;pRough=.23;pPolish=.83;
  if(base.g>base.r)base*=vec3(.43,.92,.95);
  else base*=vec3(1.,.64,.65);
}else base*=.92+grain*2.;
vec3 dp=dFdx(-vViewPosition),dq=dFdy(-vViewPosition);
vec2 du=dFdx(uvRoom),dv=dFdy(uvRoom);
float orient=sign(du.x*dv.y-du.y*dv.x);
vec3 axis=dp*dv.y-dq*du.y;
axis*=orient*inversesqrt(max(1.e-18,dot(axis,axis)));
normal=normalize(normal+amount*2.*(axis*(tex.g-.502)+cross(normal,axis)*orient*(tex.b-.502)));
finishPaint(base);
diffuseColor.rgb=base;
`;
const roomLight = `
{
  vec3 p=roomP;
  float moon=hour.y,dusk=hour.x;
  float lamps=moon+.36*dusk;
  vec3 pendant=p-vec3(0.,1.98,-.86);
  vec3 nest=p-vec3(-.2,.43,.48);
  vec3 hearth=p-vec3(-1.11,.28,.82);
  float hang=1./(.67+dot(pendant,pendant)*2.22);
  float pool=exp(-dot(nest,nest)*3.5);
  float stove=exp(-dot(hearth,hearth)*5.)*fire;
  vec3 glow=vec3(1.,.427,.105)*(base+.064);
  float down=smoothstep(.13,.65,-pendant.y);
  float cone=down*(1.-smoothstep(.13,1.,length(pendant.xz)/max(.1,.43-.83*pendant.y)));
  float firelight=exp(-12.*dot(hearth,hearth))*fire;
  outgoingLight+=glow*((hang*.27+pool*.68+cone*.52)*lamps+stove*(.16+.85*lamps));
  outgoingLight+=vec3(1.,.25,.036)*firelight*(.051+.19*lamps);
  // Project the crossbars and pane openings along the light vector.
  float travel=p.z+1.2;
  vec2 pane=abs(p.xy-vec2(.36,1.30)+travel*vec2(.51,.66));
  float edge=.016+.033*max(travel,0.);
  vec2 glass=smoothstep(vec2(.01-edge),vec2(.031+edge),pane)
            *(1.-smoothstep(vec2(.282-edge),vec2(.322+edge),pane));
  float ray=glass.x*glass.y*smoothstep(.022,.24,travel);
  outgoingLight+=ray*(base+.095)*mix(vec3(.83,.52,.23),vec3(.14,.27,.61),moon)*vec3(1.+.28*dusk,1.,1.)*(1.-.56*smoothstep(.19,.33,p.y));
  if(kind==18.)outgoingLight+=base*vec3(.47,.25,.09)*(1.-moon);
  if(p.z<-1.1)outgoingLight*=1.-.24*smoothstep(1.87,2.02,p.y);
  if(kind==3.){
    float wallShade=smoothstep(1.15,1.72,abs(p.x))*.31+.24*smoothstep(1.73,2.,p.y);
    outgoingLight*=1.-wallShade;
    outgoingLight*=mix(vec3(1.),vec3(.79,.69,.88),moon);
  }
  if(kind==12.)outgoingLight+=vec3(.04,.074,.017)*(.47+moon);
  if(kind==14.){
    vec3 reflection=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
    float strip=1.-smoothstep(.05,.19,abs(reflection.x-.58*reflection.y+.39));
    outgoingLight+=vec3(.72,.86,1.)*strip*.155;
  }
  outgoingLight+=vec3(.32,.19,.074)*lamps*base*(1.-smoothstep(-.81,-.32,p.z))*(1.-smoothstep(.48,1.27,p.y));
  if(p.y<.04 && p.y>-.024){
    float ao=texture2D(contact,p.xz*.25+.5).r;
    outgoingLight*=1.-.83*ao;
  }
  if(kind==1.){
    float ridge=1.-smoothstep(.018,.14,abs(p.z+.72));
    outgoingLight*=1.-.19*smoothstep(-1.18,-.86,-abs(p.z));
    outgoingLight+=vec3(.092,.027,.014)*ridge*(1.-moon);
  }
  if(kind==20.)outgoingLight+=vec3(1.,.59,.139)*(3.5*lamps+.14);
  if(p.z>1.33) {
    float porch=1.-smoothstep(0.,1.06,abs(p.x+.04));
    outgoingLight+=lamps*glow*(.12+.91*porch);
    if(p.z<1.96)outgoingLight*=.66+.34*smoothstep(.16,.68,nRoom.y);
  }
  if(p.z<-1.14)outgoingLight+=lamps*glow*.29*(1.-smoothstep(.06,.24,abs(p.y-1.8)));
}
`;

// A depth-tested ribbon follows the same ray as the projected window.
// Each pane casts a brighter streak separated by the central mullion.
function shaft(mesh, uniforms) {
  const geo = new THREE.PlaneGeometry(1, 1);
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: `varying vec2 beam;
    void main(){
      beam=uv;
      float t=2.45*(1.-uv.y);
      vec3 p=vec3(.36,1.30,-1.15)+t*vec3(-.51,-.66,1.);
      p.x+=(uv.x-.5)*(.79+.13*t);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
    fragmentShader: `varying vec2 beam;
    uniform vec2 hour;
    void main(){
      float x=abs(beam.x-.5);
      float edge=.112*(1.-beam.y);
      float v=(1.-smoothstep(.34-edge,.41+edge,x))*(.47+.53*smoothstep(-edge,.057+edge,x));
      v*=smoothstep(.05,.9,beam.y)*(1.-smoothstep(.89,1.,beam.y));
      vec3 tint=mix(vec3(1.,.84,.53),vec3(1.,.61,.25),hour.x);
      gl_FragColor=vec4(mix(tint,vec3(.41,.66,1.),hour.y),v*(.151+.024*hour.x-.111*hour.y));
    }`,
  });
  mat.forceSinglePass = true;
  mesh(geo, mat).frustumCulled = false;
}

// One batch of soft camera-facing quads. All movement is in the vertex shader.
function atmosphere(mesh, uniforms, random) {
  const g = new THREE.BufferGeometry(),
    centers = [],
    uv = [],
    idx = [],
    types = [];
  function add(x, y, z, type, phase) {
    const i = centers.length / 3;
    for (let j = 0; j < 4; j++) {
      centers.push(x, y, z);
      types.push(type, phase);
    }
    uv.push(-1, -1, 1, -1, 1, 1, -1, 1);
    idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  for (let i = 0; i < 10; i++) add(0.96, 3.35, -1.26, 0, i / 10);
  for (const [x, z] of lamps) add(x, ground + 0.35, z + 0.13, 1, 0);
  for (let i = 0; i < 56; i++) {
    const front = i < 22;
    add(
      4.4 * random() - 2.2,
      front ? random() * 0.4 : 1.5 + random() * 3.66,
      front ? 2.11 + random() * 3.48 : -1.6 - random(),
      2,
      random(),
    );
  }
  for (let i = 0; i < 14; i++) {
    const d = random() * 1.92;
    add(0.36 - d * 0.51 + (random() - 0.5) * 0.55, 1.3 - 0.66 * d, -1.05 + d, 3, random());
  }
  g.setAttribute("position", new THREE.Float32BufferAttribute(centers, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("effect", new THREE.Float32BufferAttribute(types, 2));
  g.setIndex(idx);
  const m = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `attribute vec2 effect;
    uniform float clock;
    uniform vec2 hour;
    varying vec2 disc;
    varying vec4 tint; flat varying float mote;
    void main(){
      vec3 p=position;
      float phase=effect.y;
      float age=fract(clock*.177+phase);
      float radius=.084;
      float a=sin(clock*1.7+phase*57.);
      if(effect.x==0.){
        p.y+=age*1.36;
        p.x+=age*(.64*age+.08*a);
        radius=.043+age*.262;
        tint=vec4(mix(vec3(1.,.966,.904),vec3(.65,.72,.99),hour.y),.83*(1.-age));
      }else if(effect.x==1.){
        radius=.31;
        tint=vec4(1.,.709,.19,.29*(hour.y+.47*hour.x));
      }else{
        p.y+=.084*a;
        p.x+=.086*cos(phase*71.+clock);
        radius=effect.x==3.?.033:.046+.099*phase;
        tint=vec4(1.,.987,.73,(.45+.51*hour.y)*(.63+.35*a));
      }
      disc=uv; mote=step(1.5,effect.x);
      vec4 v=modelViewMatrix*vec4(p,1.);
      v.xy+=uv*radius;gl_Position=projectionMatrix*v;
    }`,
    fragmentShader: `varying vec4 tint; flat varying float mote;varying vec2 disc;
    void main(){
      float d=length(disc);
      float f=1.-smoothstep(.31,1.,d);
      if(mote>.5) f=.94*(1.-smoothstep(.035,.25,d))+.22*pow(max(0.,1.-d),2.);
      gl_FragColor=vec4(tint.rgb,tint.a*f);
    }`,
  });
  mesh(g, m);
}
