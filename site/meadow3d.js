// Shared field in island coordinates. One texel spans about two centimetres.
// R = contact occlusion, G = canopy shade, B = lamp spill, A = grass tint.
import * as THREE from "three";

const size = 1024,
  scale = size / 20;
export const character = { value: new THREE.Vector3(50, 0, 50) };
export const evening = { value: new THREE.Vector2() };
let frost;
const field = { value: null },
  clearance = { value: null },
  clock = { value: 0 };
const clamp = (v) => Math.min(1, Math.max(0, v));
function map(n, channels) {
  const t = new THREE.DataTexture(new Uint8Array(n * n * channels), n, n, channels === 1 ? THREE.RedFormat : THREE.RGBAFormat);
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

// The first lantern sits on the stair post. Share the centres with the
// character shader so a moving face picks up light on the correct cheek.
const lampsAt = [
  [0.005, 0.913, -4.2],
  [1.42, 0.339, 1.57],
  [-0.12, 0.339, 2.98],
];
const activeLamps = { value: new THREE.Vector3(1, 1, 1) };
let updateClearance;
const poolLights = lampsAt.map((l, i) => "uActive[" + i + "]*lampPool(p-vec3(" + l.join(",") + "))").join("+");
export const mainView = { value: true };
export function actorLight(sh) {
  sh.uniforms.uMainView = mainView;
  sh.uniforms.uHour = evening;
  sh.uniforms.uActorLamps = activeLamps;
  sh.fragmentShader =
    "uniform vec3 uActorLamps; uniform bool uMainView; uniform vec2 uHour;\n" +
    sh.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
    if (uMainView && uHour.x+uHour.y>.01) {
      vec3 p=cameraPosition-vViewPosition*mat3(viewMatrix);
      vec3 n=normal*mat3(viewMatrix);
      float bounce=0.;
      ${lampsAt
        .map(
          (l, i) => `{
        vec3 lamp=vec3(${l.join(",")})-p;
        float r=dot(lamp,lamp);
        bounce+=uActorLamps[${i}]*saturate(.44+.56*dot(n,lamp)*inversesqrt(r+.001))*(1.-smoothstep(.33,3.55,r))/(.6+r);
      }`,
        )
        .join("\n")}
      vec3 gold=vec3(.77,.367,.091)*min(bounce,.69);
      outgoingLight+=diffuseColor.rgb*(uHour.y*(vec3(.131,.087,.038)+gold)
        +uHour.x*(vec3(.115,.148,.061)+.18*gold));
    }
    #include <opaque_fragment>`,
    );
}

export const fieldShader = `
uniform float uFrost;
uniform vec3 uActive;
uniform sampler2D uField;
uniform sampler2D uClear;
uniform float uBreeze;
uniform vec3 uActor;
uniform vec2 uEvening; // sunset, moon

vec2 lawnUV(vec2 xz) { return (xz+vec2(10.,12.))*.05; }
float lampPool(vec3 d){
  float r=dot(d,d);
  return (1.-smoothstep(.22,3.16,r))/(.35+2.68*r);
}
float lamplight(vec3 p){return ${poolLights}+.57*lampPool(p-vec3(-1.2,1.94,-6.61));}
vec3 shadeGround(vec3 p, vec3 color, float blade) {
  vec2 uv=lawnUV(p.xz);
  vec2 drift=vec2(sin(uBreeze*1.13+p.x*3.+p.z*1.7),cos(.71*uBreeze+p.z*2.));
  vec2 light=texture2D(uField,uv+.0029*drift).gb;
  vec3 shade=mix(vec3(.20,.37,.7),vec3(.21,.56,.96),uEvening.x);
  color*=mix(vec3(1.),vec3(.96,1.17,1.09),uEvening.x);
  float day=1.-uEvening.x-uEvening.y;
  color*=mix(vec3(1.),shade,light.x*(.96-.48*uFrost));
  color+=day*light.x*vec3(.004,.027,.015);
  color*=1.+day*(1.-light.x)*vec3(.105,.034,-.036);
  color*=1.-.20*texture2D(uClear,uv).r;
  color+=vec3(.019,.032,.047)*light.x*(1.-uEvening.y*.68);
  float lantern=light.y*(.16*uEvening.x+uEvening.y);
  color+=vec3(1.,.475,.091)*lantern*(.048+color.g*1.58+max(0.,blade)*.034);
  if(blade<0.) color*=mix(vec3(1.),vec3(.86,.59,.83),-blade*uEvening.x);
  if(blade<0. && uEvening.y>0.) {
    color-=blade*uEvening.y*vec3(.408,.125,.052)*(.071+.84*lamplight(p));
  }
  vec3 d=(p-uActor)*vec3(1.,.95,1.26);
  float contact=1.-smoothstep(.012,.23,dot(d,d));
  color*=1.-contact*.79;
  return color;
}
vec3 turf(float k) {
  return mix(vec3(.031,.249,.09),vec3(.326,.655,.058),k);
}
`;
export function bindField(sh) {
  sh.uniforms.uField = field;
  sh.uniforms.uFrost = frost;
  sh.uniforms.uActive = activeLamps;
  sh.uniforms.uEvening = evening;
  sh.uniforms.uActor = character;
  sh.uniforms.uClear = clearance;
  sh.uniforms.uBreeze = clock;
}

// Feathered elliptical footprints are independent of the realtime shadow map.
function stamp(t, channel, x, z, rx, rz, strength, core = 0, angle = 0) {
  const { width: w, data } = t.image,
    stride = data.length / (w * w);
  const k = w / 20,
    c = Math.cos(angle),
    s = Math.sin(angle);
  const cx = (x + 10) * k - 0.5,
    cz = (z + 12) * k - 0.5,
    r = Math.max(rx, rz) * k;
  const left = Math.max(0, Math.ceil(cx - r)),
    right = Math.min(w - 1, Math.floor(cx + r));
  for (let j = Math.max(0, Math.ceil(cz - r)); j <= Math.min(w - 1, cz + r); j++) {
    for (let i = left; i <= right; i++) {
      const dx = i - cx,
        dz = j - cz;
      const a = (c * dx - s * dz) / (rx * k),
        b = (s * dx + c * dz) / (rz * k);
      const f = clamp((1 - Math.sqrt(a * a + b * b)) / (1 - core));
      const offset = (j * w + i) * stride + channel;
      const opacity = strength * f * f * (3 - 2 * f);
      data[offset] = opacity < 0 ? Math.round(data[offset] * (1 + opacity)) : Math.max(data[offset], Math.round(255 * opacity));
    }
  }
}

export function placeDecor(groups) {
  const t = clearance.value;
  if (!t) return;
  t.image.data.fill(0);
  updateClearance(groups);
  for (const g of groups) {
    const r = Math.max(0.24, Math.min(1.1, 0.87 * g.userData.radius));
    stamp(t, 0, g.position.x, g.position.z, r + 0.18, r + 0.18, 1, 0.48);
  }
  t.needsUpdate = true;
}

export function plant({ env, toon, snow, noise, site, cut, heightAt, stones, rocks, ladder }) {
  frost = snow;
  let seed = 493;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const t = (field.value = map(size, 4));
  clearance.value = map(128, 1);
  // Large, connected patches of chartreuse and jade, shared by blade and soil.
  const tint = (x, z) =>
    clamp(
      0.54 +
        1.04 * (noise(0.81 * x + 1, 0.81 * z) - 0.5) +
        0.55 * (noise(x * 2.4, z * 2.4 + 5) - 0.5) +
        0.25 * (noise(x * 6, z * 6) - 0.5),
    );
  for (let j = 0; j < size; j += 4)
    for (let i = 0; i < size; i += 4) {
      const v = Math.round(255 * tint(i / scale - 10, j / scale - 12));
      for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) t.image.data[((j + b) * size + i + a) * 4 + 3] = v;
    }
  const ao = (...args) => stamp(t, 0, ...args);
  for (const m of stones) {
    const { x, z } = m.position,
      r = m.scale.x;
    ao(x + 0.023, z - 0.009, r * 1.46, r * 1.22, 0.74, 0.43, m.rotation.y);
    ao(x, z, r * 1.9, r * 1.63, 0.39, 0.31, m.rotation.y);
  }
  for (const [x, z, r] of rocks) ao(x, z, r * 1.46, r * 1.25, 0.88, 0.51);
  for (let j = 0; j <= 10; j++) ao(ladder.x - 0.49 + 0.098 * j, ladder.zBot - 0.22, 0.25, 0.47, 0.88, 0.51);
  ao(-1.07, -7.66, 2.04, 1.41, 0.84, 0.6);
  ao(-2.4, -1.32, 1.42, 1.1, 0.81, 0.37);
  ao(3.02, -1.94, 0.88, 0.77, 0.8, 0.23);
  for (const [x, z] of [
    [-3.55, -5.8],
    [-1.97, -6.8],
    [-0.34, -6.56],
  ])
    ao(x, z, 0.64, 0.34, 0.83, 0.36);

  // Group roots in metre-sized tiles once. The three blade counts share
  // the same roots and the same prefix of the ten-blade fan.
  const cells = new Map();
  const point = new THREE.Vector3();
  for (let z0 = -10.9; z0 < 6.2; z0 += 0.108)
    for (let x0 = -8.5; x0 < 8.5; x0 += 0.108) {
      const x = x0 + 0.105 * random(),
        z = z0 + 0.105 * random(),
        y = heightAt(x, z);
      if (y < -0.31 || !site(x, z, y)) continue;
      const trim = cut(x, z);
      if (!trim) continue;
      const patch = noise(x * 1.45 + 4, z * 1.45) * 0.65 + noise(x * 3, z * 3) * 0.35;
      const h = (0.39 + patch * patch * 1.75) * (0.73 + 0.57 * random());
      const a = random() * Math.PI * 2;
      const key = Math.floor(x) + 32 * Math.floor(z);
      if (!cells.has(key)) cells.set(key, { roots: [], shapes: [], box: new THREE.Box3() });
      const { roots, shapes, box } = cells.get(key);
      // Loose sprays on the strand. Use the existing sample to preserve
      // the seed sequence everywhere inland.
      const dune = clamp((-y + 0.12 * (noise(x * 3, z * 3) - 0.51)) / 0.34);
      const sizeVariation = random(),
        lean = random();
      if (sizeVariation < dune * (1.28 - 0.44 * patch)) continue;
      box.expandByPoint(point.set(x, y, z));
      roots.push(x, y - 0.012, z, h * trim * (1 - 0.24 * dune + 0.28 * dune * lean));
      shapes.push(Math.cos(a), Math.sin(a), 0.76 + 0.41 * sizeVariation, lean);
      ao(x, z, 0.123, 0.094, 0.34 * h * (1 - dune), 0.08);
    }
  // Soft foliage shadows broken up into overlapping sprays of leaves.
  for (const [x, z, r] of [
    [-1.97, 2.91, 2.22],
    [3.23, 1.31, 1.74],
    [-2.75, -0.93, 2.32],
    [2.81, -2.97, 1.63],
    [-2.58, -4.95, 1.26],
    [3.96, 4.75, 1.65],
    [-3.79, -7, 1.41],
    [4.7, -7.16, 1.68],
  ]) {
    stamp(t, 1, x, z, r * 1.25, r, 0.81, 0.41, 0.32);
    for (let k = 0; k < 36; k++) {
      const a = random() * 6.28,
        d = r * (0.41 + 0.74 * random()),
        b = 0.18 + 0.31 * random();
      const u = x + d * 1.12 * Math.cos(a),
        v = z + d * (0.77 * Math.sin(a) - 0.27 * Math.cos(a));
      stamp(t, 1, u, v, b * 1.63, b, 0.93, 0.27, 0.5);
      for (let j = 0; j < 16; j++) {
        const l = j * 2.4,
          f = b * (0.55 + random());
        stamp(
          t,
          1,
          u + f * Math.cos(l) * 1.23,
          v + f * Math.sin(l),
          0.105 + random() * 0.087,
          0.079 + random() * 0.076,
          0.44 + random() * 0.26,
          0.46,
          l,
        );
      }
    }
  }
  // Open small groups of sun flecks inside the larger moving shadows.
  let fleckSeed = 362;
  const fleck = () => (fleckSeed = (fleckSeed * 16807) % 2147483647) / 2147483647;
  for (const [cx, cz] of [
    [-0.7, -1.36],
    [-0.33, 2.74],
    [1.92, 2.64],
    [1.89, -2.87],
    [-1.2, -3.6],
  ]) {
    for (let j = 0; j < 22; j++) {
      const x = cx + fleck() * 1.72 - 0.86,
        z = cz + fleck() * 1.48 - 0.74;
      for (let i = 0; i < 3; i++)
        stamp(
          t,
          1,
          x + fleck() * 0.28,
          z + fleck() * 0.19,
          0.135 + 0.17 * fleck(),
          0.086 + 0.097 * fleck(),
          -0.8,
          0.09,
          0.41 + fleck() * 0.36,
        );
    }
  }
  // One opaque triangle per blade. Local bends and rotations differ within
  // the clump. Wind displaces tips only, leaving each base planted.
  const p = [],
    edges = [],
    shades = [];
  for (let j = 0; j < 10; j++) {
    const a = j * 2.4,
      d = 0.069 * Math.sqrt(j / 10),
      x = d * Math.cos(a),
      z = d * Math.sin(a);
    const b = a + random(),
      w = 0.026 + 0.016 * random(),
      u = w * Math.sin(b),
      v = -w * Math.cos(b);
    const h = 0.084 + random() * 0.079;
    p.push(x - u, 0, z - v, x + u, 0, z + v, x * 1.71, h, z * 1.71);
    edges.push(-u, -v, j, u, v, j, 0, 0, j);
    shades.push(0, 0, 0.65 + 0.35 * random());
  }
  const ranges = new THREE.Vector3();
  const mat = toon(0xffffff, { side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    bindField(sh);
    sh.uniforms.uSnow = snow;
    sh.uniforms.uRanges = { value: ranges };
    sh.vertexShader =
      fieldShader +
      `
      attribute vec4 root, shape;
      attribute float tip;
      attribute vec3 edge;
      uniform vec3 uRanges;
      varying vec3 vGrass, vGround; varying float vGold;
      uniform float uSnow;
    ` +
      sh.vertexShader.replace("#include <beginnormal_vertex>", "vec3 objectNormal=vec3(0.,1.,0.);").replace(
        "#include <begin_vertex>",
        `
      vec2 uv=lawnUV(root.xz);
      vec4 f=texture2D(uField,uv);
      float keep=1.-texture2D(uClear,uv).r;
      float wind=sin(1.7*uBreeze+root.x*2.+root.z*1.4)+.44*cos(2.25*uBreeze+root.z*3.);
      // Shrink outgoing blades independently, widen the survivors. Tiles
      // change draw ranges only after the outgoing triangles have collapsed.
      float d=length((modelViewMatrix*vec4(root.xyz,1.)).xyz);
      vec3 fade=smoothstep(uRanges-vec3(2.2,2.5,3.2),uRanges,vec3(d));
      float gone=edge.z<2.?fade.z:edge.z<4.?fade.y:fade.x;
      float spread=1.+.55*fade.x+.39*fade.y;
      vec3 transformed=position;
      transformed.xz+=edge.xy*(spread*(1.-gone)-1.);
      transformed.y*=1.-gone;
      transformed.xz=mat2(shape.x,shape.y,-shape.y,shape.x)*transformed.xz;
      transformed.y*=root.w*keep*(1.-.31*uSnow);
      transformed.x+=transformed.y*(.18*wind+.09+.16*shape.w);
      transformed+=root.xyz;
      vGround=transformed;
      vGold=tip*(.5+.5*shape.w)*(1.-uSnow);
      vec3 grass=mix(turf(f.a),vec3(.67,.59,.15),.72*smoothstep(.07,.34,-root.y));
      grass=mix(grass*.65,grass*vec3(1.53,1.34,.82)+vec3(.076,.048,.015),tip);
      float tufts=smoothstep(.38,.85,tip)*smoothstep(.45,.79,shape.w);
      vGrass=mix(grass*shape.z,vec3(.73,.85,1.),uSnow*(1.-.98*tufts))*mix(1.-(.83-.4*uSnow)*f.r,1.,tip);
    `,
      );
    sh.fragmentShader =
      fieldShader +
      "varying vec3 vGrass, vGround; varying float vGold;\n" +
      sh.fragmentShader
        .replace(
          "#include <opaque_fragment>",
          "outgoingLight*=mix(vec3(1.),vec3(.86,1.155,1.05),uEvening.x); outgoingLight+=uEvening.x*vec3(.42,.222,.029)*smoothstep(.28,.83,vGold); outgoingLight=shadeGround(vGround,outgoingLight,1.);\n#include <opaque_fragment>",
        )
        .replace("#include <color_fragment>", "diffuseColor.rgb=vGrass;")
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n normal=normalize(vNormal);");
  };
  const updateLights = lanterns(env, toon, ao, snow);
  understory(env, toon, random, site, cut, heightAt, ao, snow);
  // Flat, mown flecks on the verge. Only tint is modified here. There are
  // no standing blades in the stone, path or furniture exclusions.
  for (let i = 0; i < 1500; i++) {
    const x = random() * 5 - 2,
      z = random() * 8.9 - 4.6;
    const k = tint(x, z);
    const a = random() * Math.PI;
    const b = 0.21 + random() * 0.18;
    for (let j = 0; j < 3; j++) {
      const dir = a + j * 1.84;
      stamp(t, 3, x + 0.036 * Math.cos(dir), z - 0.036 * Math.sin(dir), 0.044, 0.021, clamp(k + b), 0.34, dir);
    }
  }
  const tiles = Array.from(cells.values(), ({ box, roots, shapes }) => ({
    box: box.expandByScalar(0.32),
    roots: new Float32Array(roots),
    shapes: new Float32Array(shapes),
    batch: null,
  }));
  const floats = tiles.reduce((n, tile) => n + tile.roots.length, 0);
  const batches = [10, 4, 2].map((blades) => {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p.slice(0, 9 * blades), 3));
    g.setAttribute("tip", new THREE.Float32BufferAttribute(shades.slice(0, 3 * blades), 1));
    g.setAttribute("edge", new THREE.Float32BufferAttribute(edges.slice(0, 9 * blades), 3));
    const buffer = () => new THREE.InstancedBufferAttribute(new Float32Array(floats), 4).setUsage(THREE.DynamicDrawUsage);
    const root = buffer(),
      shape = buffer();
    g.setAttribute("root", root);
    g.setAttribute("shape", shape);
    g.instanceCount = 0;
    const mesh = new THREE.Mesh(g, mat);
    mesh.frustumCulled = mesh.visible = false;
    mesh.receiveShadow = true;
    mesh.raycast = () => {};
    env.add(mesh);
    return { mesh, root, shape, end: 0, dirty: false };
  });
  const frustum = new THREE.Frustum(),
    matrix = new THREE.Matrix4();
  const eye = new THREE.Vector3();
  const cull = (camera, quality) => {
    if (quality >= 3) ranges.set(0, 0, 11.5);
    else if (quality === 2) ranges.set(0, 9.8, 14.4);
    else ranges.set(11.4, 14.7, 17.9);
    matrix.multiplyMatrices(camera.matrixWorldInverse, env.matrixWorld);
    eye.setFromMatrixPosition(matrix.invert());
    frustum.setFromProjectionMatrix(
      matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(env.matrixWorld),
    );
    let changed = false;
    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i],
        d = tile.box.distanceToPoint(eye);
      const next = d >= ranges.z || !frustum.intersectsBox(tile.box) ? null : batches[d < ranges.x ? 0 : d < ranges.y ? 1 : 2];
      if (next === tile.batch) continue;
      if (tile.batch) tile.batch.dirty = true;
      if (next) next.dirty = true;
      tile.batch = next;
      changed = true;
    }
    if (!changed) return;
    // Whole prebuilt buffers only. No per-root CPU work while moving.
    for (const tile of tiles) {
      const batch = tile.batch;
      if (!batch?.dirty) continue;
      batch.root.array.set(tile.roots, batch.end);
      batch.shape.array.set(tile.shapes, batch.end);
      batch.end += tile.roots.length;
    }
    for (const batch of batches) {
      if (!batch.dirty) continue;
      const { mesh, root, shape, end } = batch;
      mesh.visible = end > 0;
      mesh.geometry.instanceCount = end / 4;
      if (end)
        for (const attr of [root, shape]) {
          attr.clearUpdateRanges();
          attr.addUpdateRange(0, end);
          attr.needsUpdate = true;
        }
      batch.end = 0;
      batch.dirty = false;
    }
  };
  return {
    cull,
    update: (time) => {
      clock.value = time;
      updateLights();
    },
  };
}

// Three-leaf clover and five-petal florets grow in loose drifts, with fewer
// flowers near the player. A single buffer also holds the little path stones.
function understory(env, toon, random, site, cut, heightAt, ao, snow) {
  const points = [],
    colors = [],
    indices = [];
  const color = new THREE.Color();
  function vertex(x, y, z, hex, gain = 1) {
    points.push(x, y, z);
    color.setHex(hex).multiplyScalar(gain).toArray(colors, colors.length);
    return points.length / 3 - 1;
  }
  const sprig = (x, y, z, r, h, a, flower) => {
    const count = flower ? 5 : 3;
    for (let k = 0; k < count; k++) {
      const dir = a + (k * Math.PI * 2) / count,
        c = Math.cos(dir) * r,
        s = Math.sin(dir) * r;
      const tint = flower || (k === 0 ? 0x66bc54 : k === 1 ? 0x98d852 : 0x9aca44);
      const leaf = (u, v, gain) => {
        const dx = c * u - s * v,
          dz = s * u + c * v;
        return vertex(x + dx, y + h + u * r * 0.28 - dz * 0.43, z + dz, tint, gain);
      };
      const i = leaf(0.04, 0, flower ? 1 : 0.28);
      leaf(0.61, -0.42, 0.87);
      leaf(0.96, -0.27, 1);
      leaf(flower ? 1.04 : 0.87, 0, 1.16);
      leaf(0.96, 0.27, 1.14);
      leaf(0.61, 0.42, 0.9);
      for (let j = 1; j < 5; j++) indices.push(i, i + j, i + j + 1);
    }
    if (flower) {
      const m = vertex(x, y + h + 0.018, z, 0xffbe18);
      for (let k = 0; k < 7; k++) {
        const b = k * 1.0472,
          dz = r * 0.36 * Math.sin(b);
        vertex(x + r * 0.36 * Math.cos(b), y + h + 0.01 - dz * 0.43, z + dz, 0xff9b06);
        if (k) indices.push(m, m + k, m + k + 1);
      }
      const l = vertex(x - 0.007, y - 0.01, z, 0x257132);
      vertex(x + 0.007, y - 0.01, z, 0x257132);
      vertex(x, y + h, z, 0xa1d442);
      indices.push(l, l + 1, l + 2);
    }
    ao(x, z, 0.12, 0.095, 0.55);
  };
  const drifts = [
    [-0.63, 3.32, 0xfffcde],
    [-0.75, 2.73, 0xffc332],
    [1.63, 3.12, 0xff9386],
    [1.89, 2.8, 0xfffce2],
    [-0.52, -0.78, 0xfffbee],
    [-0.89, -2.42, 0xffbc67],
    [0.88, -1.94, 0xfffcdb],
    [1.61, 2.42, 0xffb842],
    [2.54, 0.78, 0xfffaf0],
    [-0.78, 1.02, 0xff9180],
    [1.37, -0.91, 0xfff7de],
    [-1.11, -0.22, 0xffd130],
    [0.96, -2.6, 0xff875e],
    [-1.13, -3.48, 0xfffaf0],
    [0.48, -4.39, 0xffb435],
    [-3.7, 1.7, 0xff805a],
    [3.6, 2.6, 0xfff7de],
    [4.8, -1.1, 0xffa127],
  ];
  for (const [cx, cz, tint] of drifts)
    for (let i = 0; i < 30; i++) {
      const a = 2.4 * i + cx,
        d = Math.sqrt(i) * (i < 10 ? 0.099 : 0.112);
      const x = cx + Math.cos(a) * d,
        z = cz + Math.sin(a) * d * 0.72,
        y = heightAt(x, z);
      if (!site(x, z, y) || cut(x, z) < 0.8) continue;
      sprig(
        x,
        y,
        z,
        i < 10 ? 0.069 - 0.004 * i + 0.008 * random() : 0.047 + 0.034 * random(),
        i < 10 ? 0.179 - 0.004 * i + 0.024 * random() : 0.084 + 0.073 * random(),
        a,
        i < 10 ? (i % 4 === 1 ? 0xfff7da : i === 7 ? 0xffb338 : tint) : 0,
      );
    }
  // Little embedded chips at the edge, in pairs and trios.
  for (let i = 0; i < 64; i++) {
    const z = -3.97 + i * 0.128;
    if (z > 3.48) break;
    const center =
      z > 0.9 ? 0.5 + (z - 1) * 0.168 : z > -0.53 ? 0.19 + (z + 0.53) * 0.21 : z > -2.23 ? 0.21 : 0.21 + (z + 2.23) * 0.312;
    const side = random() < 0.5 ? -1 : 1,
      x = center + side * (0.198 + 0.111 * random());
    if ((z > 0.51 && z < 1.62) || random() < 0.34) continue;
    for (let j = 0; j < 1 + random() * 2; j++) {
      const u = x + random() * 0.105 - 0.052,
        v = z + j * 0.067,
        r = 0.014 + random() * 0.026;
      const tint = random() < 0.5 ? 0xffde99 : 0xd59e68;
      ao(u + 0.008, v, r * 1.6, r * 1.24, 0.52, 0.38);
      const m = vertex(u - 0.18 * r, 0.027, v, tint, 1.1);
      for (let k = 0; k < 7; k++) {
        const a = k * 1.0472;
        vertex(u + r * Math.cos(a), 0.008, v + 0.82 * r * Math.sin(a), tint, 0.7 - 0.25 * Math.cos(a));
        if (k) indices.push(m, m + k, m + k + 1);
      }
    }
  }
  // Scallops and low pebbles nestled into the slope just above the tide.
  // Share the flower buffer and follow the terrain at each point on the rim.
  for (const [cx, cz, tint] of [
    [-3.71, 6.79, 0xffb48b],
    [-2.58, 6.28, 0xffedd2],
    [-1.66, 6.51, 0xffb0a0],
    [-0.42, 6.39, 0xfff2dc],
    [0.52, 6.58, 0xf69b79],
    [2.47, 6.18, 0xffede0],
    [3.72, 6.72, 0xffc087],
    [4.46, 7.26, 0xffd5bd],
  ]) {
    for (let k = 0; k < 3 + Math.floor((2 * Math.abs(cx)) % 3); k++) {
      const angle = random() * 6.28,
        r = k === 0 ? 0.077 + 0.03 * random() : 0.019 + random() * 0.031;
      const x = cx + (k ? 0.14 + 0.22 * random() : 0) * Math.cos(angle);
      const z = cz + (k ? 0.14 + 0.18 * random() : 0) * Math.sin(angle);
      const y = heightAt(x, z);
      if (y < -0.807 || y > -0.24 || Math.abs(x - 0.246 * z) < 0.56) continue;
      const shell = k === 0,
        col = shell ? tint : k % 2 ? 0xd29968 : 0xaca29a;
      const m = vertex(x, y + r * 0.56, z, col, 1.11);
      const count = shell ? 14 : 7;
      for (let j = 0; j <= count; j++) {
        const a = angle + (j * 6.283185) / count;
        const w = shell ? 0.92 + 0.46 * Math.cos(a - angle) : 1;
        const u = x + w * r * Math.cos(a),
          v = z + 0.69 * w * r * Math.sin(a);
        vertex(u, heightAt(u, v) + 0.009 + (shell ? (j % 2) * 0.016 : 0), v, col, shell ? 0.78 + (j % 2) * 0.48 : 0.57);
        if (j > 0) indices.push(m, m + j + 1, m + j);
      }
      ao(x + 0.27 * r, z - 0.09 * r, r * 1.76, r * 1.29, 0.68, 0.41);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  const m = toon(0xffffff, { side: THREE.DoubleSide, vertexColors: true });
  m.onBeforeCompile = (sh) => {
    bindField(sh);
    sh.uniforms.uSnow = snow;
    sh.vertexShader =
      fieldShader +
      "varying vec3 vPlant;\n" +
      sh.vertexShader.replace("#include <beginnormal_vertex>", "vec3 objectNormal=vec3(0.,1.,0.);").replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        transformed.y-=.25*texture2D(uClear,lawnUV(position.xz)).r;
        vPlant=transformed;`,
      );
    sh.fragmentShader =
      fieldShader +
      "uniform float uSnow; varying vec3 vPlant;\n" +
      sh.fragmentShader
        .replace(
          "#include <color_fragment>",
          "#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.94,1.),uSnow*.86);",
        )
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n normal=normalize(vNormal);")
        .replace("#include <opaque_fragment>", "outgoingLight=shadeGround(vPlant,outgoingLight,0.);\n#include <opaque_fragment>");
  };
  const mesh = new THREE.Mesh(geo, m);
  mesh.receiveShadow = true;
  mesh.raycast = () => {};
  env.add(mesh);
}

// Small copper garden lights. Revolve the profiles into one indexed mesh.
// Their illumination lives in the same field as the meadow, so there is no
// new point light loop on the other island materials.
function lanterns(env, toon, ao, snow) {
  const t = field.value;
  const p = [],
    c = [],
    glass = [],
    idx = [],
    lights = [];
  const rgb = new THREE.Color();
  for (const [x, y0, z] of lampsAt) {
    const base = y0 - 0.339;
    lights.push(x, y0, z);
    const lathe = (dx, dz, profile) => {
      let last;
      for (const [y, r, color] of profile) {
        const start = p.length / 3;
        for (let j = 0; j < 8; j++) {
          const a = ((j + 0.5) * Math.PI) / 4;
          p.push(x + dx + r * Math.cos(a), base + y, z + dz + r * Math.sin(a));
          rgb.setHex(color || 0xe8b766).toArray(c, c.length);
          // Negative pane values encode the snow profile above the brass rim.
          glass.push(!color ? 1 : y >= 0.436 ? -1 - (y - 0.436) : 0);
          if (last != null) {
            const k = (j + 1) % 8;
            idx.push(last + j, start + j, last + k, last + k, start + j, start + k);
          }
        }
        last = start;
      }
    };
    const wood = 0x7b3821,
      cap = 0xa44832,
      trim = 0xc89451,
      dark = 0x512738;
    lathe(0, 0, [
      [-0.02, 0.116, dark],
      [0.072, 0.109, wood],
      [0.095, 0.084, trim],
      [0.104, 0.062, wood],
      [0.21, 0.057, wood],
      [0.228, 0.12, dark],
      [0.26, 0.115, trim],
      [0.269, 0.089, dark],
    ]);
    lathe(0, 0, [
      [0.262, 0.088],
      [0.381, 0.092],
      [0.418, 0.079],
    ]);
    for (let j = 0; j < 4; j++)
      lathe(0.085 * Math.cos((j * Math.PI) / 2), 0.085 * Math.sin((j * Math.PI) / 2), [
        [0.26, 0.011, wood],
        [0.422, 0.011, wood],
      ]);
    lathe(0, 0, [
      [0.402, 0.09, dark],
      [0.417, 0.143, wood],
      [0.436, 0.146, trim],
      [0.449, 0.128, cap],
      [0.488, 0.074, cap],
      [0.512, 0.036, wood],
      [0.526, 0.039, trim],
      [0.551, 0.021, trim],
      [0.56, 0, trim],
    ]);
    ao(x, z, 0.28, 0.25, 0.9, 0.43);
    ao(x + 0.17, z - 0.07, 0.28, 0.113, 0.58, 0.37, 0.43);
  }
  function bakeLight() {
    for (let i = 2; i < t.image.data.length; i += 4) t.image.data[i] = 0;
    lampsAt.forEach(([x, , z], i) => {
      if (!activeLamps.value.getComponent(i)) return;
      stamp(t, 2, x, z, 1.94, 1.63, 0.73);
      stamp(t, 2, x, z, 0.9, 0.84, 1, 0.25);
    });
    stamp(t, 2, -1.18, -6.78, 2.25, 1.43, 0.83, 0.29);
    stamp(t, 2, -0.47, -4.58, 1.45, 1.58, 0.52, 0.23);
    t.needsUpdate = true;
  }
  bakeLight();
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  g.setAttribute("pane", new THREE.Float32BufferAttribute(glass, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  const mat = toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uEvening = evening;
    sh.uniforms.uSnow = snow;
    sh.vertexShader =
      "attribute float pane; varying float vLamp; uniform float uSnow;\n" +
      sh.vertexShader.replace("#include <begin_vertex>", `
        #include <begin_vertex>
        vLamp=max(-1.,pane);
        if(pane<0.){
          float r=-pane-1.;
          transformed.y+=uSnow*(.014+.048*smoothstep(0.,.05,r)-.029*smoothstep(.06,.125,r));
        }`);
    sh.fragmentShader =
      "uniform vec2 uEvening; uniform float uSnow; varying float vLamp;\n" +
      sh.fragmentShader
        .replace(
          "#include <color_fragment>",
          "#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.94,1.),uSnow*max(0.,-vLamp));",
        )
        .replace(
          "#include <opaque_fragment>",
          `
        outgoingLight+=vec3(1.,.41,.066)*(.055+1.71*uEvening.x+3.62*uEvening.y)*(.029+max(0.,vLamp));
        #include <opaque_fragment>`,
        );
  };
  const lamps = new THREE.Mesh(g, mat);
  lamps.receiveShadow = true;
  lamps.castShadow = true;
  lamps.raycast = () => {};
  env.add(lamps);
  // Small additive halos, depth-tested against actors and scenery.
  const centers = new THREE.BufferGeometry();
  centers.setAttribute("position", new THREE.Float32BufferAttribute(lights, 3));
  // A saved prop always takes precedence over a garden lamp. All three
  // profiles share an index buffer. Update only when an overlap changes.
  updateClearance = (groups) => {
    let dirty = false;
    lampsAt.forEach(([x, y, z], i) => {
      const show = groups.some((o) => Math.hypot(o.position.x - x, o.position.z - z) < o.userData.radius + 0.14) ? 0 : 1;
      if (show === activeLamps.value.getComponent(i)) return;
      activeLamps.value.setComponent(i, show);
      const count = idx.length / lampsAt.length;
      for (let j = i * count; j < (i + 1) * count; j++) g.index.array[j] = show ? idx[j] : 0;
      centers.attributes.position.setY(i, show ? y : -40);
      dirty = true;
    });
    if (dirty) {
      g.index.needsUpdate = true;
      centers.attributes.position.needsUpdate = true;
      bakeLight();
    }
  };
  const glow = new THREE.PointsMaterial({
    color: 0xff9a28,
    size: 0.78,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  glow.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace(
      "#include <project_vertex>",
      "vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); mvPosition.z+=.14; gl_Position=projectionMatrix*mvPosition;",
    );
    sh.fragmentShader = sh.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
      float falloff=max(0.,1.-2.*length(gl_PointCoord-.5));
      diffuseColor.a*=falloff*falloff;
      #include <opaque_fragment>`,
    );
  };
  const halos = new THREE.Points(centers, glow);
  halos.raycast = () => {};
  env.add(halos);
  return () => {
    glow.opacity = evening.value.x * 0.49 + evening.value.y * 0.77;
    halos.visible = glow.opacity > 0;
  };
}
// Small folded fans anchored to the existing canopy. Use the same geometry,
// material and shadow batch as the tree. Peach leaves keep the seasonal tint.
export function leafFans(g, pine) {
  if (g.userData.leafFans) return;
  g.userData.leafFans = true;
  const { position, normal, color } = g.attributes;
  const p = Array.from(position.array),
    n = Array.from(normal.array),
    c = Array.from(color.array);
  const indices = g.index ? Array.from(g.index.array) : Array.from({ length: position.count }, (_, i) => i);
  let seed = 587;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const from = new THREE.Vector3(),
    face = from.clone(),
    side = from.clone(),
    up = from.clone();
  const used = new Set();
  const cells = pine ? 6 : 10,
    limit = pine ? 44 : 352;
  for (let j = 0; j < position.count * 2 && used.size < limit; j++) {
    const i = Math.floor(rnd() * position.count);
    from.fromBufferAttribute(position, i);
    face.fromBufferAttribute(normal, i).normalize();
    if (face.y < -0.56 || (pine && (from.y < 0.38 || color.getY(i) < color.getX(i)))) continue;
    const key = Math.floor(from.x * cells) + Math.floor(from.y * cells) * 128 + Math.floor(from.z * cells) * 16384;
    if (used.has(key)) continue;
    used.add(key);
    side.set(face.z, 0, -face.x).normalize();
    up.crossVectors(face, side);
    const sun = clamp(0.39 + face.y * 0.54 - 0.29 * face.x),
      power = 0.72 + 0.42 * rnd();
    const r = pine ? 0.038 + 0.13 * sun : 0.36 + 0.68 * sun;
    const b = pine ? 0.078 : 0.49;
    const green = pine ? 0.16 + 0.22 * sun : 0.38 + 0.42 * sun;
    for (let k = 0; k < 4; k++) {
      const a = (k - 1.5) * 0.72 + (rnd() - 0.5) * 0.45;
      const dx = Math.sin(a),
        dy = -Math.cos(a);
      const length = (pine ? 0.089 : 0.128) * (0.66 + 0.43 * rnd()),
        width = length * (pine ? 0.24 : 0.36);
      const start = p.length / 3;
      const add = (f, w, h, lum) => {
        const x = dx * f * length - dy * w * width,
          y = dy * f * length + dx * w * width;
        p.push(
          from.x + x * side.x + y * up.x + h * face.x,
          from.y + y * up.y + h * face.y,
          from.z + x * side.z + y * up.z + h * face.z,
        );
        n.push(0.84 * face.x + w * side.x * 0.25, face.y + 0.37 - f * 0.28, 0.84 * face.z + w * side.z * 0.25);
        c.push(r * lum * power, green * lum * power, b * lum * power);
      };
      add(0, 0, -0.012, 0.55);
      add(0.46, -1, 0.035, 0.75);
      add(0.46, 1, 0.035, 0.93);
      add(0.65, 0, 0.054, 1.07);
      add(1, 0, 0.028, 1.3);
      indices.push(
        start,
        start + 1,
        start + 3,
        start,
        start + 3,
        start + 2,
        start + 1,
        start + 4,
        start + 3,
        start + 3,
        start + 4,
        start + 2,
      );
    }
  }
  for (const [name, data] of [
    ["position", p],
    ["normal", n],
    ["color", c],
  ])
    g.setAttribute(name, new THREE.Float32BufferAttribute(data, 3));
  g.setIndex(indices);
  g.computeBoundingSphere();
}
