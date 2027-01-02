// Loaded on arrival only. All coordinates below are local to the volcano island.
import * as THREE from "three";
import { paint, bindSurf } from "./look3d.js?v=93";

const attr = (a, n) => new THREE.Float32BufferAttribute(a, n);
const clamp = (x) => Math.max(0, Math.min(1, x));
const size = 768,
  scale = size / 16;
const fieldGLSL = `
uniform sampler2D vGarden;
uniform float vTime;
uniform vec2 vHour;
uniform vec3 vGuest, vFriend;
vec4 garden(vec2 p) { return texture2D(vGarden,p/16.+.5); }
vec3 islandHaze(vec3 c,vec3 p) {
  float depth=smoothstep(10.6,19.,distance(p,cameraPosition));
  vec3 air=mix(vec3(.42,.59,.82),vec3(.068,.091,.24),vHour.y);
  return mix(c,air,.078*depth);
}
float foot(vec3 d) {
  d.z*=1.23;
  return 1.-smoothstep(.009,.2,dot(d,d));
}
vec3 underfoot(vec3 c, vec3 p, vec4 g) {
  float shade=g.g;
  c*=mix(vec3(1.),vec3(.28,.48,.73),shade);
  c+=vec3(.009,.023,.04)*shade;
  c*=1.+vHour.x*vec3(-.09,.17,.12);
  float light=g.b*(.022+.27*vHour.x+.69*vHour.y);
  c+=vec3(1.,.466,.098)*light*(.089+1.27*c.g+.32*c.r);
  return islandHaze(c,p)*(1.-.75*max(foot(p-vGuest),foot(p-vFriend)));
}
vec3 palmGrass(float t) {
  return mix(vec3(.015,.228,.09),vec3(.264,.65,.064),t);
}
`;

// Red stores contact occlusion, green broken shade, blue torchlight and alpha
// blade tint. Only this island owns the texture and its two moving footprints.
function gardenMap({ contacts, pavers, flames, blockers, canopyList, smooth, vnoise, mulberry }) {
  const data = new Uint8Array(size * size * 4);
  const map = new THREE.DataTexture(data, size, size);
  map.minFilter = map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  const rnd = mulberry(8571);
  function dab(channel, x, z, a, b, k, hard = 0, angle = 0) {
    const cx = (x + 8) * scale - 0.5,
      cz = (z + 8) * scale - 0.5;
    const r = Math.ceil(Math.max(a, b) * scale);
    const c = Math.cos(angle) / scale,
      s = Math.sin(angle) / scale;
    for (let j = Math.max(0, Math.ceil(cz - r)); j <= Math.min(cz + r, size - 1); j++)
      for (let i = Math.max(0, Math.ceil(cx - r)); i <= Math.min(cx + r, size - 1); i++) {
        const u = ((i - cx) * c - (j - cz) * s) / a,
          v = ((j - cz) * c + (i - cx) * s) / b;
        const d = u * u + v * v;
        if (d >= 1) continue;
        const ix = (j * size + i) * 4 + channel;
        data[ix] = Math.max(data[ix], Math.round(k * 255 * smooth(1, hard, Math.sqrt(d))));
      }
  }
  for (let j = 0; j < size; j += 2)
    for (let i = 0; i < size; i += 2) {
      const x = i / scale - 8,
        z = j / scale - 8;
      const tint = clamp(
        0.58 + 0.47 * vnoise(x * 0.91, z * 0.91) + 0.25 * vnoise(x * 2.4 + 7, z * 2.4) + 0.14 * vnoise(x * 6, z * 6 + 1),
      );
      const k = (j * size + i) * 4 + 3;
      data[k] = data[k + 4] = data[k + 4 * size] = data[k + 4 * size + 4] = Math.round(tint * 255);
    }
  for (const [x, z, r] of contacts) dab(0, x, z, r * 1.22, r * 1.12, 0.68, 0.32);
  for (const { x, z, r } of blockers) dab(0, x, z, r + 0.18, r + 0.145, 0.73, 0.34);
  for (const { x, z, r, angle } of pavers) {
    dab(0, x + 0.016, z - 0.008, r * 1.24, r * 1.71, 0.72, 0.62, angle);
    dab(0, x + 0.035, z, r * 1.55, r * 2.04, 0.45, 0.36, angle);
  }
  for (const { x, z } of flames) {
    dab(2, x, z, 1.55, 1.45, 0.76, 0.06);
    dab(2, x, z, 0.94, 0.86, 1, 0.2);
    dab(0, x, z, 0.21, 0.2, 0.94, 0.42);
  }
  dab(2, 1.68, 3.09, 1.87, 1.61, 0.87, 0.22);
  dab(2, -0.6, -0.22, 1.5, 1.31, 0.74, 0.28);
  for (const { x, z, r } of [
    ...canopyList,
    { x: -1.66, z: 3.53, r: 1.02 },
    { x: 2.36, z: 2.33, r: 1.41 },
    { x: -2.1, z: 0.27, r: 0.92 },
    { x: 3.97, z: 2.9, r: 0.92 },
    { x: -0.48, z: -1.08, r: 0.85 },
    { x: 2.66, z: -1.6, r: 0.61 },
  ]) {
    dab(1, x, z, r * 1.3, r, 0.61, 0.23);
    for (let k = 0; k < 27; k++) {
      const a = k * 2.4,
        d = r * (0.4 + rnd() * 0.82),
        u = x + Math.cos(a) * d,
        v = z + Math.sin(a) * d * 0.81;
      dab(1, u, v, 0.48, 0.31, 0.65, 0.13, 0.36);
      for (let j = 0; j < 10; j++)
        dab(
          1,
          u + 0.83 * (rnd() - 0.5),
          v + 0.61 * (rnd() - 0.5),
          0.12 + 0.11 * rnd(),
          0.057 + 0.08 * rnd(),
          0.36 + 0.43 * rnd(),
          0.28,
          a,
        );
    }
  }
  return { map, dab };
}

// The same signed distances trim the lawn in the ground shader and place
// the roots. Preserve the black cove and the clearings at the activity sites.
function groundAt({ T, deckAt, flowWidth, cove, smooth, vnoise }, x, z, y) {
  let path = 0.72;
  for (const line of T.pathLines) path = Math.min(path, line(x, z).d);
  const { d, s } = T.lava(x, z);
  const sand = Math.max(cove(x, z), smooth(-0.1, -0.43, y), smooth(3.82, 4.77, z) * smooth(1.22, 0.37, Math.abs(x - 0.35)));
  const clear = Math.min(
    T.springSD(x, z) - 0.115,
    T.pitSD(x, z) - 0.12,
    d - flowWidth(s, T.lavaAt(s).kc) - 0.13,
    T.coneInfo(x, z).r - 2.58,
    Math.hypot(x + 0.6, (z + 0.3) * 1.24) - 0.61,
    Math.hypot(x - 4.35, z + 4.15) - 0.63,
    Math.hypot(x - 5.12, (z - 0.45) * 1.4) - 0.78,
  );
  const lawn = smooth(-0.075, 0.17, clear) * (1 - smooth(0.27, 0.77, sand));
  return [path, deckAt(x, z) == null ? lawn : 0, sand, vnoise(x * 2, z * 2)];
}
function wrap(mat, key, uniforms, edit) {
  const before = mat.onBeforeCompile;
  const prev = mat.customProgramCacheKey();
  // Opt out of the automatic colour-based material guess in isles.js.
  mat.userData.auto = true;
  mat.onBeforeCompile = function (sh, renderer) {
    before.call(this, sh, renderer);
    Object.assign(sh.uniforms, uniforms);
    edit(sh);
  };
  mat.customProgramCacheKey = () => prev + "|volcano-" + key;
}

function terrain(ctx, uniforms) {
  const mesh = ctx.root.getObjectByName("vo-terrain"),
    g = mesh.geometry,
    p = g.attributes.position;
  const ground = [];
  for (let i = 0; i < p.count; i++) ground.push(...groundAt(ctx, p.getX(i), p.getZ(i), p.getY(i)));
  g.setAttribute("ground", attr(ground, 4));
  wrap(mesh.material, "sand", uniforms, (sh) => {
    bindSurf(sh);
    paint.illuminate(sh);
    sh.vertexShader =
      "attribute vec4 ground; varying vec4 vSoil; varying vec3 vPos;\n" +
      sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvSoil=ground; vPos=position;");
    sh.fragmentShader =
      fieldGLSL +
      "uniform highp sampler2DArray uSurf; varying vec4 vSoil; varying vec3 vPos;\n" +
      sh.fragmentShader
        .replace(
          "#include <lights_toon_fragment>",
          `
      vec2 p=vPos.xz;
      vec4 f=garden(p);
      vec4 grit=texture(uSurf,vec3(1.76*p,3.));
      vec4 grass=texture(uPaint,vec3(.88*p,11.));
      vec4 soil=texture(uPaint,vec3(1.29*p,10.));
      float ripple=sin(26.*p.y+6.*p.x+2.*vSoil.w+3.*soil.r);
      float grain=grit.r-.5, tip=grass.r-.5;
      float jitter=.38*tip+.036*vSoil.w+.15*grain;
      float trail=vSoil.x+jitter;
      float sand=smoothstep(.14,.71,vSoil.z+jitter);
      float shore=1.-smoothstep(-.8,-.56,vPos.y+.049*ripple+.082*grain);
      float beige=smoothstep(3.31,4.49,p.y)*(1.-smoothstep(.91,1.72,abs(p.x-.35)+jitter));
      vec3 beach=mix(vec3(.21,.171,.198),vec3(.974,.652,.303),beige);
      beach*=1.+1.44*grain+.072*ripple+.51*(soil.r-.5);
      beach*=mix(vec3(1.),vec3(.39,.42,.59),shore);
      vec3 lawn=palmGrass(f.a)*(.95+1.55*tip);
      float vegetation=smoothstep(.13,.65,vSoil.y+jitter);
      vec3 base=mix(diffuseColor.rgb*(.42+1.14*soil.r),lawn,vegetation);
      base=mix(base,beach,sand);
      base*=1.-.13*vegetation;
      float track=(1.-smoothstep(.205,.319,trail))*smoothstep(-.49,-.26,vPos.y);
      vec3 dirt=mix(vec3(.943,.685,.375),vec3(.587,.347,.153),smoothstep(.094,.27,trail));
      base=mix(base,dirt*(.59+.82*soil.r+.87*grain),track);
      diffuseColor.rgb=base*(1.-.89*f.r);
      vec2 slope=mix(mix(soil.gb,grass.gb,vegetation),grit.gb,max(sand,track));
      normal=normalize(normal+mat3(viewMatrix)*vec3((slope.x-.502)*2.,0.,(slope.y-.502)*2.+.1*sand*ripple));
      pRough=mix(.9,.29,shore);pWater=.58*shore;
      finishPaint(diffuseColor.rgb);
      #include <lights_toon_fragment>`,
        )
        .replace(
          "#include <opaque_fragment>",
          "outgoingLight=underfoot(outgoingLight,vPos,f);\n#include <opaque_fragment>",
        );
  });
}

export function finish(ctx) {
  const { reduced } = ctx;
  const field = gardenMap(ctx);
  const uniforms = {
    vTime: { value: 0 },
    vGarden: { value: field.map },
    vHour: paint.evening,
    vGuest: { value: new THREE.Vector3(30, 0, 30) },
    vFriend: { value: new THREE.Vector3(30, 0, 30) },
  };
  terrain(ctx, uniforms);
  solids(ctx, uniforms);
  leaves(ctx, uniforms);
  thatch(ctx, uniforms);
  molten(ctx);
  spring(ctx);
  const blades = plant(ctx, field, uniforms);
  return {
    ...blades,
    lightActor: (actor) => lightActor(actor, uniforms),
    update(t, dt, focus) {
      uniforms.vTime.value = reduced ? 0 : t;
      if (!focus) return;
      uniforms.vGuest.value.copy(Array.isArray(focus) ? focus[0] : focus);
      if (Array.isArray(focus)) uniforms.vFriend.value.copy(focus[1]);
      else uniforms.vFriend.value.set(30, 0, 30);
    },
  };
}

// Six static sectors. Select a prefix of each fan using the nearest possible
// point in its box. The vertex shader tapers individual blades before the cut.
function plant(ctx, field, uniforms) {
  const { toon, T, mulberry, vnoise, smooth, root, scene } = ctx;
  const rnd = mulberry(8371),
    cells = Array.from({ length: 6 }, () => ({ roots: [], box: new THREE.Box3() }));
  const meshes = [],
    point = new THREE.Vector3();
  const ranges = { value: new THREE.Vector3() },
    zoom = { value: 1 };
  for (let z0 = -6; z0 < 5.35; z0 += 0.113)
    for (let x0 = -6; x0 < 6.5; x0 += 0.113) {
      const x = x0 + rnd() * 0.1,
        z = z0 + rnd() * 0.1,
        y = T.heightAt(x, z);
      if (y < -0.34 || y > 1.12) continue;
      const [path, lawn] = groundAt(ctx, x, z, y);
      const trim = smooth(0.22, 0.37, path + 0.047 * vnoise(8 * x, 8 * z)) * lawn;
      if (trim < 0.27 || (Math.abs(x - 2) < 0.93 && Math.abs(z - 2.45 + 0.31 * (2 - x)) < 0.61)) continue;
      const patch = 0.59 + 0.32 * vnoise(1.44 * x, 1.44 * z) + 0.19 * vnoise(4 * x, 4 * z);
      const height = (0.49 + patch * patch * 1.29) * (0.83 + 0.42 * rnd()) * Math.sqrt(trim);
      const cell = cells[(x < -1.6 ? 0 : x < 2 ? 1 : 2) + (z < 0.2 ? 0 : 3)];
      cell.roots.push(x, y - 0.013, z, height);
      cell.box.expandByPoint(point.set(x, y, z));
      field.dab(0, x, z, 0.12, 0.097, Math.min(0.48, 0.33 * height));
    }
  const pos = [],
    edge = [];
  for (let j = 0; j < 9; j++) {
    const a = j * 2.4,
      d = 0.072 * Math.sqrt(j / 9),
      x = d * Math.cos(a),
      z = d * Math.sin(a);
    const w = 0.028 + 0.015 * rnd(),
      b = a + 0.64 * rnd(),
      u = w * Math.sin(b),
      v = -w * Math.cos(b);
    pos.push(x - u, 0, z - v, x + u, 0, z + v, x * 1.86, 0.085 + 0.063 * rnd(), z * 1.86);
    edge.push(-u, -v, j, u, v, j, 0, 0, j);
  }
  const mat = toon(0xffffff, { side: THREE.DoubleSide });
  wrap(mat, "grass", uniforms, (sh) => {
    sh.uniforms.ranges = ranges;
    sh.uniforms.cover = zoom;
    sh.vertexShader =
      fieldGLSL +
      `
      attribute vec3 edge;
      attribute vec4 root;
      uniform vec3 ranges;
      uniform float cover;
      varying vec3 vBlade, vPos;
    ` +
      sh.vertexShader.replace("#include <beginnormal_vertex>", "vec3 objectNormal=vec3(0.,1.,0.);").replace(
        "#include <begin_vertex>",
        `
      vec4 g=garden(root.xz);
      vec3 fade=smoothstep(ranges-vec3(2.3,2.4,2.6),ranges,vec3(length(cameraPosition-root.xyz)));
      float keep=cover*(1.-(edge.z<2.?fade.z:edge.z<4.?fade.y:fade.x));
      float tip=step(.001,position.y);
      vec3 transformed=position;
      float a=dot(root.xz,vec2(113.,423.));
      float wind=sin(vTime*1.5+2.2*root.x+root.z)+.37*sin(vTime*2.7+4.8*root.z);
      transformed.xz+=edge.xy*((1.+.45*fade.x+.53*fade.y)*keep-1.);
      transformed.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*transformed.xz;
      transformed.y*=root.w*keep;
      transformed.x+=transformed.y*(.16*wind+.19);
      transformed+=root.xyz;
      vPos=transformed;
      vec3 grass=palmGrass(g.a);
      vBlade=mix(grass*.66*(1.-.76*g.r),grass*vec3(1.57,1.29,.86)+vec3(.05,.054,.008),tip);
      vBlade*=.97+.19*sin(a+edge.z);
    `,
      );
    sh.fragmentShader =
      fieldGLSL +
      "varying vec3 vBlade,vPos;\n" +
      sh.fragmentShader
        .replace("#include <color_fragment>", "diffuseColor.rgb=vBlade;")
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal=normalize(vNormal);")
        .replace(
          "#include <opaque_fragment>",
          "outgoingLight=underfoot(outgoingLight,vPos,garden(vPos.xz));\n#include <opaque_fragment>",
        );
  });
  for (const { roots, box } of cells) {
    if (!roots.length) continue;
    const geo = new THREE.InstancedBufferGeometry();
    geo.setAttribute("position", attr(pos, 3));
    geo.setAttribute("edge", attr(edge, 3));
    geo.setAttribute("root", new THREE.InstancedBufferAttribute(new Float32Array(roots), 4));
    geo.instanceCount = roots.length / 4;
    geo.boundingBox = box.expandByScalar(0.32);
    geo.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = "vo-grass";
    mesh.raycast = () => {};
    root.add(mesh);
    meshes.push(mesh);
  }
  const flowers = plumeria(ctx, field, uniforms, zoom);
  const steam = root.getObjectByName("vo-steam").geometry;
  return {
    setupShadows() {
      flowers.castShadow = false;
      for (const m of meshes) m.castShadow = false;
      scene.onBeforeRender = (r, sc, camera) => {
        zoom.value = 1 - smooth(10.4, 13, camera.position.distanceTo(uniforms.vGuest.value));
        flowers.visible = zoom.value > 0;
        steam.setDrawRange(0, steam.attributes.position.count - (flowers.visible ? 0 : 3));
        for (const m of meshes) {
          const geo = m.geometry,
            d = geo.boundingBox.distanceToPoint(camera.position);
          m.visible = d < ranges.value.z && zoom.value > 0;
          geo.setDrawRange(0, d < ranges.value.x ? 27 : d < ranges.value.y ? 12 : 6);
        }
      };
    },
    setQuality(q) {
      if (q >= 3) ranges.value.set(0, 0, 12.5);
      else if (q === 2) ranges.value.set(0, 10.3, 14.6);
      else ranges.value.set(11.4, 14.7, 17.8);
    },
  };
}

// Plumeria clusters with curled two-tone petals, golden throats and low rosettes.
function plumeria(ctx, field, uniforms, zoom) {
  const { toon, T, root, mulberry } = ctx;
  const rnd = mulberry(561),
    pos = [],
    col = [],
    ix = [],
    off = [],
    color = new THREE.Color();
  function vertex(x, y, z, hex, k, height) {
    pos.push(x, y, z);
    color.setHex(hex).multiplyScalar(k).toArray(col, col.length);
    off.push(height);
    return off.length - 1;
  }
  const cream = 0xfff9df,
    coral = 0xff5869,
    gold = 0xffbf26;
  for (const [cx, cz, palette] of [
    [-0.48, 3.88, cream],
    [-0.86, 4.22, coral],
    [1.19, 4.1, gold],
    [1.83, 4.42, cream],
    [-0.44, 2.89, gold],
    [-1.39, 2.12, cream],
    [0.56, 2.81, coral],
    [-0.51, 2.39, cream],
    [-1.02, 1.18, coral],
    [-1.7, 0.41, gold],
    [0.36, 1.31, cream],
    [0.79, 0.97, coral],
    [-2.42, 1.55, coral],
    [-3.31, 1.05, cream],
    [-4.46, 0.18, coral],
    [-4.07, 1.53, gold],
    [-2.09, -0.57, cream],
    [-2.66, -0.09, gold],
    [-4.99, -0.67, cream],
    [-1.68, -1.28, coral],
    [1.65, -0.8, cream],
    [1.71, 0.6, gold],
    [2.94, 1.32, cream],
    [3.94, 0.15, coral],
    [4.35, 2.25, gold],
    [3.78, 3.23, cream],
    [3.09, 3.83, coral],
    [5.62, -0.69, gold],
    [3.25, -4.12, coral],
    [4.71, -3.53, cream],
    [5.18, -4.23, gold],
    [5.28, 1.82, cream],
  ])
    for (let j = 0; j < 19; j++) {
      const a = j * 2.4 + cx,
        d = Math.sqrt(j) * 0.121;
      const x = cx + Math.cos(a) * d,
        z = cz + Math.sin(a) * d * 0.76,
        y = T.heightAt(x, z);
      const [path, lawn] = groundAt(ctx, x, z, y);
      if (path < 0.29 || lawn < 0.43 || y < -0.3 || y > 1.1) continue;
      const flower = j < 9,
        tint = j === 1 || j === 6 ? cream : j === 4 ? gold : palette;
      const h = flower ? 0.153 + 0.071 * rnd() - 0.005 * j : 0.068 + 0.069 * rnd(),
        r = flower ? 0.042 + 0.032 * rnd() : 0.067 + 0.052 * rnd();
      const v = (u, w, b, c, k) => vertex(x + u, y + b - 0.52 * w, z + w, c, k, b);
      const n = flower ? 5 : 4;
      for (let k = 0; k < n; k++) {
        const angle = a + (6.2832 * k) / n,
          c = r * Math.cos(angle),
          s = r * Math.sin(angle);
        const leaf = (u, w, b, tint, gain) => v(u * c - w * s, u * s + w * c, b, tint, gain);
        const hue = flower ? tint : k % 2 ? 0x84d637 : 0x36af54;
        const start = leaf(0, 0, flower ? h : 0, flower ? 0xff9d19 : hue, flower ? 1 : 0.22);
        leaf(0.52, -0.4, h + 0.1 * r, hue, 0.77);
        leaf(0.92, -0.29, h + 0.34 * r, hue, 1);
        leaf(1.04, 0.11, h + 0.25 * r, hue, 1.18);
        leaf(0.77, 0.48, h + 0.13 * r, hue, 0.96);
        for (let l = 1; l <= 3; l++) ix.push(start, start + l, start + l + 1);
      }
      if (flower) {
        const mid = v(0, 0, h + 0.013, 0xffb914, 1.22);
        for (let k = 0; k <= 6; k++) {
          v(0.34 * r * Math.cos(k * 1.0472), 0.34 * r * Math.sin(k * 1.0472), h + 0.008, 0xff8f06, 1);
          if (k) ix.push(mid, mid + k, mid + k + 1);
        }
        const stem = v(-0.008, 0, 0, 0x287f37, 0.65);
        v(0.008, 0, 0, 0x538724, 0.77);
        v(0, 0, h, 0x87c432, 1);
        ix.push(stem, stem + 1, stem + 2);
      }
      field.dab(0, x, z, 0.117, 0.101, 0.59);
    }
  // Broken shell and stone chips on the sand and path margins.
  for (const line of T.pathLines)
    for (let d = 0.09; d < line.L; d += 0.19 + 0.19 * rnd()) {
      const p = line.at(d),
        side = rnd() < 0.5 ? -1 : 1;
      for (let j = 0; j < 3; j++) {
        const off = side * (0.168 + 0.105 * rnd()),
          x = p.x - p.tz * off + j * 0.047 * p.tx,
          z = p.z + p.tx * off + j * 0.047 * p.tz;
        const y = T.heightAt(x, z),
          r = 0.011 + 0.023 * rnd();
        if (y < -0.38 || T.waterAt(x, z) || ctx.deckAt(x, z) != null) continue;
        const tint = j === 0 ? 0xffdeac : 0xd19861;
        const m = vertex(x, y + r * 0.54, z, tint, 1.1, r * 0.54);
        for (let k = 0; k <= 6; k++) {
          const u = x + r * Math.cos(k * 1.0472),
            v = z + 0.71 * r * Math.sin(k * 1.0472);
          vertex(u, T.heightAt(u, v) + 0.004, v, tint, 0.78 - 0.24 * Math.cos(k * 1.0472), 0.004);
          if (k) ix.push(m, m + k, m + k + 1);
        }
        field.dab(0, x + r * 0.27, z, r * 1.77, r * 1.39, 0.69, 0.33);
      }
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", attr(pos, 3));
  geo.setAttribute("color", attr(col, 3));
  geo.setAttribute("lift", attr(off, 1));
  geo.setIndex(ix);
  const mat = toon(0xffffff, { side: THREE.DoubleSide, vertexColors: true });
  wrap(mat, "flowers", uniforms, (sh) => {
    sh.uniforms.cover = zoom;
    sh.vertexShader =
      "attribute float lift; uniform float cover; varying vec3 vPos;\n" +
      sh.vertexShader
        .replace("#include <beginnormal_vertex>", "vec3 objectNormal=vec3(0.,1.,0.);")
        .replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\n transformed.y-=(lift+.14)*(1.-cover); vPos=transformed;",
        );
    sh.fragmentShader =
      fieldGLSL +
      "varying vec3 vPos;\n" +
      sh.fragmentShader
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal=normalize(vNormal);")
        .replace(
          "#include <opaque_fragment>",
          "outgoingLight=underfoot(outgoingLight,vPos,garden(vPos.xz));\n#include <opaque_fragment>",
        );
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.raycast = () => {};
  mesh.name = "vo-plumeria";
  root.add(mesh);
  return mesh;
}

// Flat material IDs for existing batches. Heat is baked to the sloping banks
// against the river profile. Neither light nor material adds a draw call.
function solids(ctx, uniforms) {
  // detail.x selects 0 plain, 1 basalt, 2 wet stone, 3 leaf, 4 wood,
  // 5 paver or an oak ID from paint.board. y stores heat, zw edge UV.
  const { root, voMat, T, flowWidth, VO, groundParts, pavers, PIER, smooth, U } = ctx;
  voMat.defaultAttributeValues = { ...voMat.defaultAttributeValues, detail: [0, 0, 0, 0] };
  for (const o of root.children) {
    if (o.material !== voMat) continue;
    const g = o.geometry,
      { position: p, color: c, normal: n } = g.attributes;
    const detail = new THREE.BufferAttribute(new Float32Array(4 * p.count), 4);
    g.setAttribute("detail", detail);
    for (let i = 0; i < p.count; i += 3) {
      const red = c.getX(i),
        green = c.getY(i),
        blue = c.getZ(i);
      const rock =
        o.name === "vo-cone" ||
        (o.name === "vo-spring" && p.getZ(i) < -2.02) ||
        (blue > green * 0.95 && blue > red * 0.62 && green < 0.4);
      const leaf = green > red * 1.14 && green > blue * 1.33;
      const wood = red > green * 1.12 && green > blue * 1.2 && blue < 0.38 && red < 0.87;
      const id = rock ? (o.name === "vo-spring" ? 2 : 1) : leaf ? 3 : wood ? 4 : 0;
      for (let j = i; j < i + 3; j++) {
        const x = p.getX(j),
          y = p.getY(j),
          z = p.getZ(j);
        let heat = 0;
        if (z < -0.83 && x > -1.65 && z > -6.2) {
          const { d, s } = T.lava(x, z),
            la = T.lavaAt(s),
            w = flowWidth(s, la.kc) + 0.06 * Math.sin(s * 3.1);
          const bank = Math.max(0, d - w);
          const r = Math.hypot(bank, (y - la.y) * 0.52);
          const lava = T.lava.at(s);
          const facing = clamp(
            0.49 + (0.66 * ((lava.x - x) * n.getX(j) + (lava.z - z) * n.getZ(j))) / Math.max(0.16, d) - 0.21 * n.getY(j),
          );
          heat = (0.34 + 0.66 * facing) * smooth(0.72, 0, r) ** 2;
          const rim = Math.hypot(Math.hypot(x - VO.x, z - VO.z), y - 3.62);
          heat = Math.max(heat, 0.88 * smooth(1.24, 0.54, rim));
        }
        detail.setXY(j, id, heat);
      }
    }
    if (o.name === "vo-ground") {
      let offset = 0;
      groundParts.forEach((part, k) => {
        const count = part.attributes.position.count;
        const stone = pavers[k];
        if (stone) {
          const { x, z, r, angle } = stone,
            a = Math.cos(angle),
            b = Math.sin(angle);
          for (let i = offset; i < offset + count; i++) {
            const dx = p.getX(i) - x,
              dz = p.getZ(i) - z;
            detail.setXYZW(i, 5, 0, (dx * a - dz * b) / (0.84 * r), (dx * b + dz * a) / (1.34 * r));
          }
        } else if (part.attributes.position.getZ(0) > PIER.z0 - 0.15) {
          paint.board(part, k, true);
          const { paintUV: uv, surf } = part.attributes;
          for (let i = 0; i < count; i++) detail.setXYZW(i + offset, surf.getX(i), 0, uv.getZ(i), uv.getW(i));
        }
        offset += count;
      });
    }
  }
  wrap(voMat, "solids", uniforms, (sh) => {
    paint.illuminate(sh);
    sh.uniforms.boost = U.lava.uBoost;
    sh.vertexShader =
      "attribute vec4 detail; varying vec4 vDetail; varying vec3 vPos;\n" +
      sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvDetail=detail; vPos=position;");
    sh.fragmentShader =
      fieldGLSL +
      "uniform float boost; varying vec4 vDetail; varying vec3 vPos;\n" +
      sh.fragmentShader
        .replace(
          "#include <lights_toon_fragment>",
          `
      float kind=vDetail.x;
      vec3 N=normal*mat3(viewMatrix);
      vec3 P=vPos;
      vec3 base=diffuseColor.rgb, bump=vec3(0.);
      vec3 dx=dFdx(P),dy=dFdy(P);
      vec2 edge=vDetail.zw;
      if(kind>.5&&kind<2.5) {
        bool bath=kind>1.5;
        vec4 rock=triPaint(P,N,dx,dy,bath?13.:8.,bath?2.8:.89,bump);
        float tone=rock.r-.5;
        float wet=bath?.96:1.-smoothstep(-.79,-.43,P.y+.15*tone);
        float up=smoothstep(-.25,.82,N.y);
        base*=mix(vec3(.56,.67,.83),vec3(1.14,1.11,1.),up)*(1.+1.95*tone);
        base*=mix(vec3(1.),vec3(.47,.61,.72),wet);
        pRough=mix(.74,.235,wet);
        pWater=wet;
        if(bath) totalEmissiveRadiance+=vec3(.008,.047,.061)*wet;
        bump*=1.32-.76*wet;
        totalEmissiveRadiance+=vec3(.009,.011,.024);
      } else if(kind>2.5 && kind<3.5) {
        vec4 leaf=triPaint(P,N,dx,dy,12.,1.24,bump);
        base*=2.*leaf.r*mix(vec3(.62,.77,1.09),vec3(1.27,1.21,.95),smoothstep(-.48,.82,N.y));
        pRough=.47;pSheen=.12;
      } else if(kind>3.5 && kind<4.5 || kind>9.) {
        bool plank=kind>9.;
        vec2 uv=plank?P.xz*vec2(1.05,2.1):vec2(P.y*1.26,(P.x+P.z)*1.48);
        vec4 oak=texture(uPaint,vec3(uv,0.));
        base*=vec3(1.1,.86,.63)*(1.+1.53*(oak.r-.5));
        pRough=.56;
        if(!plank && P.z>1.36 && P.z<3.56 && P.x>.63 && P.x<3.47) {
          // Shade the bamboo just under the projecting counter and eave.
          float recess=1.-smoothstep(.018,.22,abs(P.y-.56));
          float eaves=smoothstep(.74,1.43,P.y);
          base*=1.-.31*recess-.21*eaves;
        }
        if(plank) {
          float rim=smoothstep(.77,.99,max(abs(edge.x),abs(edge.y)));
          base*=.92+.34*rim-.43*smoothstep(.945,1.,abs(edge.y));
          bump.xz=(oak.gb-.5)*1.63+.49*rim*edge;
          if(kind>20.) {
            vec2 nail=vec2((abs(edge.x)-.785)*3.7,edge.y);
            float stud=1.-smoothstep(.13,.207,length(nail));
            pMetal=.8*stud;
            base=mix(base,vec3(.35,.158,.049),stud);
            pRough-=.23*stud;
          }
        }
      } else if(kind>4.5) {
        vec4 rock=texture(uPaint,vec3(P.xz*1.87,13.));
        float bevel=smoothstep(.42,.91,length(edge));
        bump.xz=edge*bevel*.86+(rock.gb-.502)*2.1;
        base*=vec3(.84,.9,1.095)*(.97-.22*bevel+1.45*(rock.r-.5));
        pRough=.57;
      }
      normal=normalize(normal+mat3(viewMatrix)*bump);
      finishPaint(base); diffuseColor.rgb=base;
      #include <lights_toon_fragment>`,
        )
        .replace(
          "#include <opaque_fragment>",
          `
      float heat=vDetail.y;
      outgoingLight=islandHaze(outgoingLight,vPos);
      vec3 pos=vPos;
      float fire=.95+.05*sin(vTime*3.2+pos.z*8.);
      outgoingLight+=vec3(1.,.147,.012)*heat*heat*(.67+.19*vHour.y+boost)*fire;
      outgoingLight+=vec3(.15,.021,.004)*heat;
      float spill=garden(pos.xz).b*(vHour.x*.27+vHour.y);
      outgoingLight+=vec3(1.,.417,.094)*spill*(base+.051)*.34;
      if(kind>4.5)outgoingLight*=1.-.81*max(foot(pos-vGuest),foot(pos-vFriend));
      #include <opaque_fragment>`,
        );
  });
}

// Use the existing atlas coordinates. The narrow ribs catch the sun at a
// different angle on either side of the centre vein.
function leaves(ctx, uniforms) {
  for (const o of ctx.root.children) {
    if (!o.isMesh || !o.material.map || !o.material.alphaTest) continue;
    wrap(o.material, "fronds", uniforms, (sh) => {
      paint.illuminate(sh);
      sh.vertexShader =
        "varying vec3 vPos;\n" +
        sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvPos=position;");
      sh.fragmentShader =
        fieldGLSL +
        "varying vec3 vPos;\n" +
        sh.fragmentShader
          .replace(
            "#include <lights_toon_fragment>",
            `
        vec2 blade=fract(vMapUv*2.);
        float w=blade.x*2.-1.;
        float rib=1.-smoothstep(.009,.058,abs(w));
        vec4 leaf=texture(uPaint,vec3(blade*vec2(.72,1.24),12.));
        float vein=sin(54.*(blade.y+abs(w)*.22)+leaf.r);
        vec3 green=diffuseColor.rgb;
        green=mix(green,sqrt(green)*vec3(.26,.63,.39),.42);
        green=green*vec3(.83,1.06,1.42)*(.82+.33*blade.y+.74*(leaf.r-.5)+.072*vein);
        green+=vec3(.145,.201,.022)*rib;
        green*=mix(vec3(.58,.72,1.03),vec3(1.12,1.1,.84),smoothstep(.12,.97,blade.y));
        normal=normalize(normal+vec3(.35*(leaf.gb-.502)+vec2(.21*w,.095*vein),0.));
        pSheen=.23;
        pRough=.37+.13*leaf.a;
        pPolish=.49;
        #if NUM_DIR_LIGHTS>0
          float back=1.-smoothstep(-.58,.57,dot(normal,directionalLights[0].direction));
          float rim=1.-saturate(dot(normal,normalize(vViewPosition)));
          totalEmissiveRadiance+=sqrt(green)*vec3(1.,.95,.38)*directionalLights[0].color*
            (.006+.061*back+.034*rim)*(.22+.78*abs(w));
        #endif
        finishPaint(green);diffuseColor.rgb=green;
        #include <lights_toon_fragment>`,
          )
          .replace(
            "#include <opaque_fragment>",
            `
          outgoingLight+=vec3(.94,.41,.061)*garden(vPos.xz).b*(vHour.x*.33+vHour.y)*(green+.047)*.65;
          outgoingLight=islandHaze(outgoingLight,vPos);
          #include <opaque_fragment>`,
          );
    });
  }
}

// Six existing courses. Warm exposed straw ends, dark occlusion tucked
// underneath the next course, and fibre grain running down the pitch.
function thatch(ctx, uniforms) {
  const roof = ctx.root.getObjectByName("vo3_bar");
  if (!roof) return;
  wrap(roof.material, "straw", uniforms, (sh) => {
    paint.illuminate(sh);
    sh.fragmentShader =
      // Shade straw behind the existing gold silhouette when an actor
      // walks behind the eaves. Leave the stencil and camera rules alone.
      `uniform vec2 vHour;
      uniform vec3 vGuest,vFriend;
      float behindRoof(vec3 feet, vec3 toEye) {
        vec3 actor=(viewMatrix*vec4(feet+vec3(0.,.52,0.),1.)).xyz;
        vec3 ray=normalize(toEye);
        float depth=-dot(ray,actor);
        vec3 side=actor+depth*ray;
        return smoothstep(.08,.54,depth-length(toEye))*(1.-smoothstep(.085,.52,dot(side,side)));
      }
      ` +
      sh.fragmentShader.replace(
        "#include <lights_toon_fragment>",
        `
      float h=vMapUv.y;
      float u=vMapUv.x;
      float bundle=fract(66.*u+.074*sin(h*5.+u*132.));
      float fold=sin(6.2832*bundle);
      vec4 fibre=texture(uPaint, vec3(.31*h,42.*u+.016*fold,0.));
      float strand=sin(2312.*u+.63*fold+.69*h);
      float show=1.-smoothstep(1.1,3.6,fwidth(u)*368.);
      float value=.96+1.86*(fibre.r-.5)+.068*strand*show-.15*cos(6.2832*bundle);
      float end=1.-smoothstep(.04,.22,h+.09*strand*show);
      float overlap=smoothstep(.54,.91,h+.056*fold);
      vec3 straw=mix(diffuseColor.rgb,vec3(.84,.391,.074)*vColor.rgb,.56)*value;
      straw*=mix(vec3(1.),vec3(.49,.35,.35),overlap);
      straw*=mix(vec3(1.),vec3(.84,.87,1.),vHour.x);
      straw+=vec3(.18,.127,.037)*end;
      float cover=max(behindRoof(vGuest,vViewPosition),behindRoof(vFriend,vViewPosition));
      straw*=mix(vec3(1.),vec3(.32,.34,.65),cover);
      normal=normalize(normal+vec3(.34*fold+.16*show*strand,.19*end,.0)+.58*vec3(fibre.gb-.502,0.));
      pRough=.77;pSheen=.044;
      finishPaint(straw);
      diffuseColor.rgb=straw;
      totalEmissiveRadiance+=vec3(.18,.068,.011)*vHour.y*end;
      #include <lights_toon_fragment>`,
      );
  });
}

function molten({ root }) {
  const river = root.getObjectByName("vo-lava").material;
  // A bounded warp keeps the flow from shearing apart after a long session.
  // Keep the original cells and eruption control, with a hot seam around
  // each cooler slab. Blend the downstream end into the original fade.
  river.fragmentShader = river.fragmentShader.replace(
    /vec2 p = vec2\(vUv\.x[\s\S]*?(?=gl_FragColor)/,
    `
    vec2 p=vec2(vUv.x*4.25, vUv.y*4.35-uT*1.04);
    p+=.158*sin(p.yx*2.73+sin(p.xy*1.41))+.051*sin(p.yx*7.2+uT*.8);
    vec3 cc=cells(p);
    float side=abs(2.*vUv.x-1.);
    float h=hot-.28*side*side;
    float gap=.078+.28*h*h+.24*(cc.y-.5);
    float cut=cc.x-gap+.034*sin(p.y*10.-p.x*6.);
    float crust=smoothstep(-.04,.064,cut);
    float seam=1.-smoothstep(.005,.127,cc.x);
    float run=.5+.5*sin(4.*p.x+1.5*sin(p.y*1.1)+p.y*.71);
    vec3 gold=mix(vec3(1.,.212,.042),vec3(1.,.69,.086),clamp(.31*run+.42*h-.85*cut,0.,1.));
    gold=mix(gold,vec3(1.,.957,.54),.79*seam);
    vec3 charred=mix(vec3(.245,.122,.163),vec3(.53,.16,.098),cc.z*(.33+.64*hot));
    charred=mix(charred,vec3(.86,.231,.051),1.-smoothstep(.04,.21,cut));
    charred*=1.-.21*uNight;
    vec3 c=mix(gold*(1.+.13*uNight+.34*uBoost),charred,crust*(1.-.43*uBoost));
    c=mix(c,vec3(.2,.152,.215),cool*smoothstep(.08,.14,cc.x));
    `,
  );
  const flames = root.getObjectByName("vo-flames").material;
  flames.onBeforeCompile = (sh) => {
    sh.vertexShader =
      "varying float tip;\n" +
      sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\ntip=position.y;");
    sh.fragmentShader =
      "varying float tip;\n" +
      sh.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      outgoingLight=mix(vec3(2.4,1.27,.18),vec3(1.91,.067,.004),smoothstep(.012,.218,tip))+diffuseColor.rgb*.39;
      #include <opaque_fragment>`,
      );
  };
}

function spring({ root }) {
  const water = root.getObjectByName("vo-spring-water").material;
  water.fragmentShader = water.fragmentShader
    .replace(
      "if(vE>1.1)",
      `
    vec2 uv=vP*vec2(12.,21.);
    float ripple=sin(uv.y+sin(uv.x*.63+uT*1.5)+uT*1.18);
    float light=smoothstep(.69,.99,ripple)*smoothstep(-.14,.64,cos(uv.x+uT*.83));
    c=mix(c,vec3(.025,.632,.702),.36*vE);
    c+=vec3(.18,.13,.094)*light;
    c+=vec3(.064,.048,.023)*sin(uv.x*.43+uv.y*.54+.36*uT);
    if(vE>1.1)`,
    )
    .replace(
      "smoothstep(.05,.94,streak)*.62+vE-1.25",
      "clamp(smoothstep(.05,.94,streak)*.49+vE-1.23+.14*sin(uv.y*1.26+uT*4.3),.03,.97)",
    );
  const steam = root.getObjectByName("vo-steam").material;
  // The lowest group is always active. Let the original steam controls
  // layer extra puffs over the curling wisps as bathers join.
  steam.vertexShader =
    "varying vec2 wisp;\n" +
    steam.vertexShader
      .replace("0.45 + k * 1.15", "0.68 + k * 1.38")
      .replace(
        "vec3 p = position;",
        `
      wisp=vec2(aGrp<.5&&position.x<0.&&position.y<0.?1.:0.,aPh*27.+uT*2.);
      vec3 p=position;
    `,
      )
      .replace(
        "gl_PointSize = g >",
        `
      if(aH==0.) {
        wisp.x=2.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        vA=.69+.14*sin(wisp.y*.6);
        gl_PointSize=aSize*uScale/max(.2,-mv.z);
      } else gl_PointSize = g >`,
      );
  steam.fragmentShader =
    "varying vec2 wisp;\n" +
    steam.fragmentShader.replace(
      "gl_FragColor = vec4(uCol, t.a * vA * uAlpha);",
      `
    vec2 q=gl_PointCoord-.5;
    if(wisp.x>1.5) {
      float h=.5-q.y;
      q.x+=h*(.097*sin(h*9.-wisp.y)+.066*sin(h*4.+wisp.y*.48));
      float curl=1.-smoothstep(.014,.072+.09*h,abs(q.x));
      float fade=smoothstep(.02,.26,h)*(1.-smoothstep(.37,.92,h));
      gl_FragColor=vec4(mix(uCol,vec3(1.),.6),vA*curl*fade*.74);
      return;
    }
    q.x+=wisp.x*.079*sin(q.y*10.+wisp.y);
    float plume=1.-smoothstep(.027,.49,length(q*vec2(1.+1.66*wisp.x,1.)));
    vec3 sky=mix(uCol,vec3(.92,1.,.98),.52*wisp.x);
    gl_FragColor=vec4(sky,vA*uAlpha*plume*(.74+.39*wisp.x));`,
    );
}

function lightActor(actor, uniforms) {
  const seen = new Set();
  actor.traverse((o) => {
    if (!o.isMesh || o.userData.xray) return;
    for (const mat of Array.isArray(o.material) ? o.material : [o.material]) {
      if (!mat?.isMeshToonMaterial || mat.transparent || mat.side === THREE.BackSide || seen.has(mat)) continue;
      seen.add(mat);
      wrap(mat, "actor", uniforms, (sh) => {
        sh.fragmentShader =
          fieldGLSL +
          sh.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
          vec3 p=cameraPosition-vViewPosition*mat3(viewMatrix);
          vec3 n=normal*mat3(viewMatrix);
          float spill=garden(p.xz).b;
          float rim=1.-saturate(dot(normal,normalize(vViewPosition)));
          float sun=saturate(.48-.54*n.x+.25*n.y);
          vec3 key=mix(vec3(1.,.82,.51),vec3(.51,.73,1.),vHour.y);
          vec3 torch=vec3(1.,.466,.107)*spill*(.35*vHour.x+vHour.y);
          outgoingLight*=mix(vec3(1.),vec3(.87,1.,1.04),vHour.x);
          outgoingLight+=diffuseColor.rgb*(vHour.y*vec3(.15,.109,.06)
            +vHour.x*vec3(.115,.142,.059)+.39*torch+.082*sun);
          outgoingLight+=(key*.31+torch*.41)*smoothstep(.46,.93,rim)*(.45+.61*sun);
          #include <opaque_fragment>`,
          );
      });
    }
  });
}
