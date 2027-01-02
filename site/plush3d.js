// Recut the same patterns at toy scale. All measurements here are in the kit's bind pose.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { paint } from "./look3d.js?v=99";

const V = (...a) => new THREE.Vector3(...a);
const { sin, cos, PI, abs, max, min } = Math;
const clamp = (x) => min(1, max(0, x));
const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const FUR = 1,
  DOWN = 2,
  SKIN = 3,
  KNIT = 4,
  LINEN = 5,
  WOOD = 6,
  THREAD = 7,
  INK = 8,
  EYE = 9,
  GOLD = 10,
  STAR = 11,
  ICE = 12;
const bird = new Set(["duckling", "gull", "owl", "penguin", "parrot"]);
const bare = new Set(["salamander", "axolotl", "frog", "tortoise", "trike"]);
const cache = new WeakMap();

function random(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

// A single wrapping tile. Short, overlapping fibres follow the longer locks.
// Other channels carry flecks, loops of yarn and grain.
function swatch() {
  const n = 256,
    rng = random(3127),
    tile = new Uint8ClampedArray(n * n * 4);
  const wave = (x, count) => sin((x * 2 * PI * count) / n);
  const pixel = (x, y) => ((x & 255) + (y & 255) * n) * 4;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = pixel(x, y);
      const fleck = (rng() + rng() - 1) * 75;
      const u = x + wave(y, 2) * 3 + wave(x + y, 4) * 2;
      tile[i] = 128 + 16 * wave(u, 9) + 12 * wave(u + y, 6);
      tile[i + 1] = 128 + fleck;
      const v = y - abs((x % 16) - 8) * 0.88;
      tile[i + 2] = 133 + 39 * wave(v, 16) - 30 * cos((x * PI) / 4) + fleck * 0.46;
      tile[i + 3] = 128 + 30 * wave(u, 8) + 12 * wave(u, 46) + fleck * 0.32;
    }
  for (let i = 0; i < 26000; i++) {
    const x = rng() * n,
      y = rng() * n,
      len = 3 + rng() * 12;
    const curl = 0.32 * wave(x + y, 4) + 0.72 * (rng() - 0.5);
    const l = (rng() - 0.5) * 135;
    for (let j = 0; j < len; j++) {
      const k = pixel(x + curl * j, y + j);
      tile[k] += l * sin((j / len) * PI);
    }
  }
  const map = new THREE.DataTexture(new Uint8Array(tile.buffer), n, n);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

let cloth, stencil;
function material() {
  if (cloth) return cloth;
  const map = swatch();
  cloth = new THREE.MeshLambertMaterial({ vertexColors: true });
  cloth.onBeforeCompile = (sh) => {
    paint.actorLight(sh);
    sh.uniforms.plushMap = { value: map };
    sh.uniforms.timeTint = paint.evening;
    const vary = `varying vec3 vRest, vBlend; varying vec4 vFinish;\n`;
    sh.vertexShader =
      vary +
      "attribute vec4 finish;\n" +
      sh.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      vRest = position * finish.y;
      vBlend = abs(normal);
      vFinish = finish;`,
      );
    sh.fragmentShader =
      vary +
      `
      uniform sampler2D plushMap;
      uniform vec2 timeTint;
    ` +
      sh.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      float kind = vFinish.x;
      vec3 w = vBlend*vBlend;
      w *= w;
      w /= max(.00001, w.x+w.y+w.z);
      vec3 p = vRest * (abs(kind-4.) < .5 ? 3.6 : 1.42);
      vec4 nap = texture2D(plushMap, p.zy)*w.x + texture2D(plushMap, p.xz)*w.y
               + texture2D(plushMap, p.xy)*w.z - .5;
      float fuzz = nap.r * .71 + nap.g*.32;
      float relief = abs(kind-2.) < .5 ? .68*fuzz : (kind < 2.5 || kind > 11.5) ? fuzz : kind < 3.5 ? .12*nap.g :
                     kind < 4.5 ? nap.b*1.56 : kind < 5.5 ? .84*nap.g+.36*nap.b :
                     kind < 6.5 ? nap.a*1.25 : kind < 7.5 ? .3*cos(720.*(p.x+.3*p.y)) : 0.;
      if (abs(kind-2.)<.5) {
        vec2 feather = vRest.xy*vec2(14.,20.);
        float x = fract(feather.x + .5*floor(feather.y))-.5;
        float line = abs(fract(feather.y)-.19-x*x*1.3);
        relief -= .14*(1.-smoothstep(.01,.13,line))*(1.-smoothstep(.36,.5,abs(x)));
      }
      float flush = length(vFinish.zw);
      if(flush < 1.5 && (kind < 7.5 || kind > 10.5)) {
        diffuseColor.rgb = mix(diffuseColor.rgb,vec3(1.,.19,.265),.73*(1.-smoothstep(.27,1.5,flush)));
        vec2 st = vFinish.zw;
        st.x -= .24*st.y;
        st.x = abs(st.x)-.18;
        diffuseColor.rgb += .38*(1.-smoothstep(.55,1.,length(st*vec2(11.,3.6))));
      }
      diffuseColor.rgb *= 1.+relief;
    `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
      vec3 viewDir = normalize(vViewPosition);
      float edge = 1.-abs(dot(normal,viewDir));
      float sheen = edge*edge * (.58+.42*normal.y);
      vec3 rim = mix(vec3(1.,.74,.47),vec3(.55,.72,1.),timeTint.y);
      vec3 albedo = diffuseColor.rgb;
      outgoingLight = outgoingLight * .85 + albedo*(.22+.10*timeTint.y);
      outgoingLight += rim * sheen * (.18 + .42*sqrt(albedo)) * (kind < 2.5 ? 1. : .54);
      // Keep the texture of pale coats in the lamp pools below bloom.
      float peak = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
      float hot = max(peak - .32, 0.);
      outgoingLight *= 1. - timeTint.y * (hot - hot/(1.+hot*2.25)) / max(peak, .001);

      if (kind > 7.5 && kind < 9.5) outgoingLight = albedo;
      if (abs(kind-9.)<.5) {
        vec2 uv = vFinish.yz;
        float r = length(uv);
        vec3 iris = vColor.rgb;
        outgoingLight = vec3(.022,.011,.025) + iris*smoothstep(.46,.82,r)*(1.-smoothstep(.85,.99,r))*(.45-.51*uv.y);
        outgoingLight += vec3(.082,.076,.14)*smoothstep(.24,.87,uv.y);
        outgoingLight += 1.45*(1.-smoothstep(.238,.33,length(uv-vec2(-.32,.39))));
        outgoingLight += .96*(1.-smoothstep(.085,.16,length(uv-vec2(.38,-.32))));
      }
      if (kind > 11.5) {
        outgoingLight = mix(outgoingLight,albedo,vFinish.z);
      } else if (kind > 10.5) {
        outgoingLight = outgoingLight*.72 + albedo*.34;
        float stitch = abs(vRest.z-.099);
        float a = atan(vRest.y-.5,vRest.x);
        float stepY = max(stitch*160.,1.4*sin(56.*a));
        outgoingLight += vec3(.42,.32,.17)*(1.-smoothstep(.32,1.,stepY));
      } else if (kind > 9.5 || abs(kind-3.) < .5) {
        float gloss = pow(max(0.,dot(normal,normalize(vec3(-.46,.55,.76)))),24.);
        outgoingLight += (kind > 9.5 ? .65 : .14)*gloss*rim;
      }
      #include <opaque_fragment>
    `,
        );
  };
  return cloth;
}

function surface(id, o, g) {
  if (o.finish) return o.finish;
  if (id === "starpuff" && o.skin) return STAR;
  const { color, bone } = o;
  if (o.layer === "face") return INK;
  if (
    o.bone === "head" &&
    o.m &&
    o.m.elements[14] > 0.23 &&
    abs(o.m.elements[12]) < 0.001 &&
    [
      0x3b2a26, 0x3b2c30, 0x4a2f2a, 0x3d2a24, 0x2f2a34, 0x4b3029, 0x4a3036, 0x36406e, 0x4a3530, 0x2e2220, 0x3a2f5c, 0x5a5288, 0x34303a, 0x2e2620,
      0x2f4a6e, 0xff8aa6,
    ].includes(color)
  )
    return THREAD;
  if ((id === "piglet" && o.m?.elements[13] > 0.83) || (id === "polarbear" && color === 0x4c7db8)) return KNIT;
  if (id === "otter" && color === 0xffb6a8) return SKIN;
  if (bone === "bell" || [0xffcf4a, 0xffcc3d, 0xffd54a].includes(color)) return GOLD;
  if ([0xc8915f, 0x9a6a43, 0xd9a873].includes(color) || bone === "brush") return WOOD;
  if (bone === "pom" || bone === "yuzu") return FUR;
  if (
    (id === "penguin" && bone === "head" && (o.part || g.type === "TorusGeometry")) ||
    (id === "polarbear" && (bone === "body" || g.type === "TorusGeometry")) ||
    (id === "frog" && (color === 0xf2c14e || color === 0xb5475f)) ||
    (id === "reindeer" && (g.type === "TorusGeometry" || g.type === "BoxGeometry"))
  )
    return KNIT;
  if (
    o.part ||
    g.type === "BoxGeometry" ||
    g.type === "TorusGeometry" ||
    (id === "kitsune" && bone === "body") ||
    (id === "gull" && o.m?.elements[13] > 0.85)
  )
    return LINEN;
  if (bird.has(id)) {
    if (bone === "mouth" || bone.startsWith("leg") || o.m?.elements[14] > 0.23 || (id === "penguin" && bone === "body")) return SKIN;
    return DOWN;
  }
  return bare.has(id) ? SKIN : FUR;
}

// Keep the forehead round. Fuller cheeks and a shallow flat under the chin.
function shape(g, id, o) {
  const { position: p, normal: n } = g.attributes;
  const leg = o.bone?.startsWith("leg"),
    arm = o.bone?.startsWith("arm");
  const c = V().setFromMatrixPosition(o.m),
    r = V().setFromMatrixScale(o.m);
  const head = o.bone === "head" && !o.part && r.x >= 0.25 && abs(c.x) < 0.01 && r.y > 0.18;
  const limb = arm && r.y > 0.086 && abs(c.x) > 0.19 && c.z < 0.1;
  const sole = leg && c.y < 0.075 && r.x >= 0.05;
  const extend = id === "seal" && arm;
  const ear = id === "fawn" && o.bone.startsWith("ear");
  const cap = id === "capybara" && o.bone.startsWith("ear");
  const chest =
    o.bone === "body" &&
    !o.part &&
    r.y > 0.18 &&
    abs(c.x) < 0.01 &&
    ["duckling", "seal", "otter", "bunny", "arcticfox", "piglet", "squirrel"].includes(id);
  if (chest || o.taper || cap || head || limb || extend || ear || sole) {
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      if (head) {
        const f = 1 - 0.135 * y * smooth(0.9 - z);
        x *= f;
        n.setY(i, n.getY(i) + 0.135 * x * x * smooth(0.9 - z));
      }
      if (chest) {
        const a = smooth((y - 0.22) * 1.6);
        x *= 1 + 0.17 * a;
        z *= 1 + 0.13 * a;
        if (z > 0 && id === "seal") z += 0.08 * a;
        n.setY(i, n.getY(i) - 0.29 * a);
      }
      if (sole) {
        x *= 1.07;
        z *= 1.06;
        if (y > 0) y *= 1.48;
      }
      if (limb) {
        x = (1.14 + 0.17 * max(0, y)) * x - Math.sign(c.x) * 0.85 * smooth(y + 0.2);
        y *= 1.12;
      }
      if (extend) {
        const inner = max(0, -Math.sign(c.x) * x);
        y += 2.5 * inner;
        x *= 1 + 0.28 * inner;
      }
      if (o.taper) {
        x *= 1 - 0.51 * y;
        z *= 1 - 0.48 * y;
        n.setY(i, n.getY(i) + 0.44 * (1 - y * y));
      }
      if (cap) {
        x -= Math.sign(c.x) * 0.44;
        y -= 0.39;
      }
      if (ear) x -= Math.sign(c.x) * 0.21;
      p.setXYZ(i, x, y, z);
    }
  }
  return head;
}

function iris(id) {
  if (["owl", "kitsune", "trike", "frog"].includes(id)) return 0xefa03d;
  if (["seal", "penguin", "arcticfox", "gull", "polarbear"].includes(id)) return 0x4b91b6;
  if (["starpuff", "bunny", "axolotl", "piglet"].includes(id)) return 0xac689a;
  return 0xb67349;
}

function pattern(Kit, id, spec) {
  return new (class extends Kit {
    cyl(c, rt, rb, h, color, bone, o = {}) {
      if (id === "trike" && color === 0x7e5236) {
        rt = 0.208;
        rb = 0.212;
      }
      return super.cyl(c, rt, rb, h, color, bone, o);
    }
    ball(c, r, color, bone, o = {}) {
      if (id === "trike" && color === 0xf1e1b4) return super.ball(c, r, color, bone, o);
      if (id === "gull" && color === 0xffcf4a && bone === "body") c = [c[0], c[1], c[1] < 0.26 ? 0.186 : 0.206];
      if (id === "fawn" && bone.startsWith("ear")) {
        c = [c[0] * 0.9, c[1] - 0.029, c[2] + 0.018];
        o = { ...o, rot: [0.08, -Math.sign(c[0]) * 0.21, -Math.sign(c[0]) * 0.15] };
      }
      if (bone === "tail" && curves[id]) return this;
      if (id === "owl" && color === 0xf5e6cc) c = [c[0], c[1], 0.201];
      const size = typeof r === "number" ? r : max(...r);
      const [ws, hs] = size >= 0.23 ? [26, 18] : size >= 0.14 ? [16, 11] : size >= 0.08 ? [13, 9] : size >= 0.04 ? [11, 7] : [8, 5];
      return super.ball(c, r, color, bone, { ...o, ws: min(ws, o.ws || 18), hs: min(hs, o.hs || 12) });
    }
    cone(c, r, h, color, bone, o = {}) {
      if (
        bone.startsWith("ear") ||
        id === "squirrel" ||
        (id === "piglet" && bone === "head") ||
        (id === "gull" && bone !== "body") ||
        id === "duckling" ||
        (id === "arcticfox" && bone === "head")
      ) {
        const inner = o.out === false,
          scale = o.scl || [1, 1, 1];
        const thick = inner ? 1.3 : 1;
        return super.ball(c, [r * scale[0] * 0.8, h * 0.56, r * scale[2] * 0.8 * thick], color, bone, {
          ...o,
          taper: true,
          finish: inner ? LINEN : id === "gull" ? SKIN : bird.has(id) ? DOWN : FUR,
          ws: 12,
          hs: 8,
        });
      }
      return super.cone(c, r, h, color, bone, o);
    }
    torus(c, r, t, color, bone, o = {}) {
      if (id === "owl" && bone === "head") c = [c[0], c[1], 0.294];
      return super.torus(c, r, t, color, bone, o);
    }
    add(g, o) {
      // Round off the quills in the same frame as the original cone.
      if (id === "hedgehog" && g.type === "ConeGeometry") {
        const P = g.attributes.position;
        const peak = V().fromBufferAttribute(P, 0),
          base = V(),
          segments = g.parameters.radialSegments;
        for (let j = 0; j < segments; j++) base.add(V().fromBufferAttribute(P, segments + 1 + j));
        base.multiplyScalar(1 / segments);
        const axis = peak.clone().sub(base).normalize();
        g = new THREE.LatheGeometry(
          [
            [0.066, -0.025],
            [0.065, 0.048],
            [0.032, 0.121],
            [0, 0.15],
          ].map(([x, y]) => new THREE.Vector2(x, y)),
          5,
        );
        g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), axis));
        g.translate(base.x, base.y, base.z);
      }
      if (o.m && o.bone?.startsWith("arm") && g.type === "SphereGeometry") {
        const m = o.m.elements;
        if (m[13] > 0.25 && abs(m[12]) > 0.19 && m[14] < 0.1 && abs(m[5]) > 0.085) {
          const joint = this.idx[o.bone];
          const [x, y] = this.bones[joint].p;
          o.skin = (p) => [joint, 0, 0.86 * smooth((p.y - y + 0.075) * 12) * smooth((abs(x) - abs(p.x) + 0.07) * 10)];
        }
      }
      const head = g.type === "SphereGeometry" && o.m && shape(g, id, o);
      const kind = surface(id, o, g);
      super.add(g, o);
      // Tuck the rear brim against the sloping frill.
      if (id === "trike" && (o.color === 0xf1e1b4 || o.color === 0x7e5236)) {
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const edge = -0.12 - (p.getY(i) - 0.85) * 0.73;
          if (p.getZ(i) < edge) p.setZ(i, edge + 0.16 * (p.getZ(i) - edge));
        }
      }
      const part = this.parts.at(-1);
      part.kind = kind;
      part.bone = o.bone;
      part.head = head || kind === STAR;
      part.solid = g.type === "SphereGeometry" && !o.part && o.m && o.layer !== "face";
      const a = g.attributes;
      // Surface, inverse model scale and blush coordinates. Eyes use local disc UVs.
      const data = new THREE.BufferAttribute(new Float32Array(a.position.count * 4), 4);
      for (let i = 0; i < data.count; i++) data.setXYZW(i, kind, 1 / spec.S, 5, 5);
      g.setAttribute("finish", data);
      return this;
    }
    decal(e, d, g, color, bone, o = {}) {
      if (id === "tortoise" && bone === "body" && g.type === "PlaneGeometry") g = new THREE.PlaneGeometry(0.185, 0.012, 10);
      if (id === "bunny" && spec.v.nose === color) o = { ...o, finish: THREAD };
      if (id === "owl" && bone.startsWith("eye")) e = { ...e, c: [e.c[0], e.c[1], 0.201] };
      if (id === "capybara" && bone.startsWith("eye")) {
        d = [d[0], d[1] + 0.023, d[2]];
        o = { ...o, lift: o.lift + 0.005 };
      }
      if (id === "owl" && bone === "head" && o.lift === 0.004) {
        const side = Math.sign(d[0]);
        e = { c: [side * 0.11, 0.75, 0.201], r: [0.13, 0.13, 0.07] };
        d = [side * 0.065, -0.063, 0.053];
        return super.decal(e, d, g, 0xff9c98, bone, { finish: LINEN, lift: 0.006 });
      }
      if (id === "bear" && (bone === "mouth" || color === 0x5a3640)) {
        e = { c: [0, 0.665, 0.2], r: [0.12, 0.085, 0.09] };
        d = [0, -0.29, 1];
      }
      if (id === "fawn" && (bone === "mouth" || color === 0x5a3640)) {
        e = { c: [0, 0.6, 0.35], r: [0.12, 0.085, 0.1] };
        d = [0, -0.26, 1];
      }
      if (id === "bunny" && (bone === "mouth" || color === 0x5a3640)) o = { ...o, lift: o.lift + 0.035 };
      if (bone === "eyeO" && id !== "capybara" && g.type === "CircleGeometry") {
        if (color !== 0x2b2230) return this;
        g.computeBoundingBox();
        const { x, y } = g.boundingBox.max;
        const disk = new THREE.RingGeometry(0.0001, 1, 24, 3);
        const uv = disk.attributes.position.clone();
        disk.scale(x * 1.05, y * 1.04, 1);
        super.decal(e, d, disk, iris(id), bone, { ...o, lift: 0.007, finish: EYE });
        const a = this.parts.at(-1).g.attributes;
        for (let i = 0; i < uv.count; i++) {
          const u = uv.getX(i),
            v = uv.getY(i),
            h = 0.012 * (1 - u * u - v * v);
          a.finish.setXYZ(i, EYE, u, v);
          const q = V().fromBufferAttribute(a.position, i).addScaledVector(V().fromBufferAttribute(a.normal, i), h);
          a.position.setXYZ(i, q.x, q.y, q.z);
        }
        return this;
      }
      if (bone === "head" && o.lift === 0.004 && g.type === "CircleGeometry" && abs(d[0]) > 0.14) {
        g.computeBoundingBox();
        const r = g.boundingBox.max;
        for (const part of this.parts) {
          if (!part.head && !(part.bone === "head" && !part.solid && part.layer === "main")) continue;
          const { position: p, finish: f } = part.g.attributes;
          for (let i = 0; i < p.count; i++) {
            if (p.getZ(i) < e.c[2]) continue;
            f.setZ(i, (abs(p.getX(i)) - abs(d[0])) / (r.x * 0.94));
            f.setW(i, (p.getY(i) - e.c[1] - d[1]) / (r.y * 1.22));
          }
        }
        return this;
      }
      if (color === 0x5a3640 || bone === "eyeH" || bone === "eyeC") {
        if (id !== "axolotl") g.scale(1.25, 1.25, 1);
        o = { ...o, lift: max(o.lift, 0.007), finish: THREAD };
      }
      return super.decal(e, d, g, color, bone, o);
    }
  })();
}

// Contact shade is baked once, before the bones move. Thin fabric panels
// pick up the same shadows as the body underneath.
function shade(parts) {
  const occluders = [];
  for (const { g, solid } of parts) {
    if (!solid) continue;
    g.computeBoundingBox();
    const r = g.boundingBox.getSize(V()).multiplyScalar(0.5);
    if (max(r.x, r.y, r.z) < 0.067) continue;
    occluders.push({ g, r, c: g.boundingBox.getCenter(V()) });
  }
  const p = V(),
    n = V(),
    d = V();
  for (const { g, kind } of parts) {
    if (kind === INK || kind === EYE) continue;
    const { position, normal, color } = g.attributes;
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(position, i);
      n.fromBufferAttribute(normal, i);
      let shade = 0;
      for (const o of occluders) {
        if (o.g === g) continue;
        d.subVectors(o.c, p);
        const facing = d.dot(n);
        if (facing < -0.1) continue;
        const r = d.divide(o.r).length();
        shade += smooth((1.62 - r) * 1.5) * smooth((facing + 0.1) * 4.5);
      }
      const k = 1 - 0.39 * min(1, shade) - 0.13 * smooth((0.18 - p.y) * 6);
      color.setXYZ(i, color.getX(i) * k, color.getY(i) * k * k ** 0.22, color.getZ(i) * k);
    }
  }
}

// Scatter tapered tufts on the actual surface, copying the coat normals and
// weights. The tips share the lighting of their roots, even in silhouette.
function pile(k, id, limit) {
  const budget = min(2050, limit - k.parts.reduce((s, p) => s + p.g.index.count / 3, 0));
  if (budget < 1 || bare.has(id) || id === "starpuff") return;
  const rng = random(134),
    a = V(),
    b = V(),
    c = V(),
    t = V(),
    n = V(),
    p = V(),
    col = V();
  const pos = [],
    norm = [],
    rgb = [],
    joints = [],
    weights = [];
  let total = 0;
  const patches = [];
  for (const part of k.parts) {
    if (
      part.bone?.startsWith("leg") ||
      part.kind > DOWN ||
      !part.bone ||
      (!part.solid && part.bone !== "tail" && part.bone !== "pom" && !part.bone.startsWith("ear"))
    )
      continue;
    const g = part.g,
      P = g.attributes.position;
    for (let i = 0; i < g.index.count; i += 3) {
      const [u, v, w] = [g.index.getX(i), g.index.getX(i + 1), g.index.getX(i + 2)];
      a.fromBufferAttribute(P, u);
      b.fromBufferAttribute(P, v).sub(a);
      c.fromBufferAttribute(P, w).sub(a);
      if (part.head && a.z > 0 && g.attributes.normal.getZ(u) > 0.46) continue;
      const area = b.cross(c).length();
      if (area < 1e-6) continue;
      total += area * (part.head ? 2 : 1);
      patches.push({ part, u, v, w, total });
    }
  }
  let j = 0;
  for (let i = 0; i < budget && total > 0; i++) {
    const x = (total * (i + rng())) / budget;
    while (patches[j].total < x) j++;
    const { part, u, v, w } = patches[j],
      attr = part.g.attributes;
    const f = Math.sqrt(rng()),
      h = rng() * f;
    const sample = (dst, A) =>
      dst
        .fromBufferAttribute(A, u)
        .multiplyScalar(1 - f)
        .addScaledVector(a.fromBufferAttribute(A, v), h)
        .addScaledVector(b.fromBufferAttribute(A, w), f - h);
    sample(p, attr.position);
    sample(n, attr.normal).normalize();
    sample(col, attr.color).multiplyScalar(0.93 + rng() * 0.16);
    const size = (part.kind === DOWN ? 0.012 : part.bone === "tail" ? 0.019 : 0.012) * (0.52 + 0.67 * rng());
    t.set(rng() - 0.5, rng() - 0.5, rng() - 0.5)
      .cross(n)
      .normalize()
      .multiplyScalar(size * 0.25);
    p.addScaledVector(n, -0.002);
    a.copy(p).add(t);
    b.copy(p).sub(t);
    c.copy(p).addScaledVector(n, size);
    c.y -= size * 0.44;
    c.x += size * (rng() - 0.5);
    const W = attr.skinWeight;
    const weight = W.getX(u) * (1 - f) + W.getX(v) * h + W.getX(w) * (f - h);
    for (const q of [a, b, c]) {
      pos.push(q.x, q.y, q.z);
      norm.push(n.x, n.y, n.z);
      rgb.push(col.x, col.y, col.z);
      joints.push(k.idx[part.bone]);
      weights.push(weight);
    }
  }
  if (!pos.length) return;
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3));
  k.add(g, { finish: FUR });
  g.setAttribute("color", new THREE.Float32BufferAttribute(rgb, 3));
  joints.forEach((b, i) => {
    g.attributes.skinIndex.setX(i, b);
    g.attributes.skinWeight.setXY(i, weights[i], 1 - weights[i]);
  });
}

// One swept profile for each curled tail. The base stays tucked inside the
// body at full wag. Keep the salamander tip on the flame pivot.
const curves = {
  squirrel: [
    [0.01, 0.19, -0.11],
    [0.1, 0.24, -0.315],
    [0.185, 0.45, -0.38],
    [0.24, 0.69, -0.31],
    [0.195, 0.81, -0.215],
    [0.133, 0.81, -0.14],
  ],
  arcticfox: [
    [0.02, 0.16, -0.155],
    [0.09, 0.155, -0.31],
    [0.24, 0.21, -0.24],
    [0.302, 0.32, -0.12],
    [0.28, 0.425, -0.07],
  ],
  salamander: [
    [0, 0.17, -0.26],
    [0.05, 0.17, -0.42],
    [0.17, 0.17, -0.45],
    [0.3, 0.2, -0.37],
    [0.4, 0.31, -0.24],
  ],
};
function tail(k, id, v, sweep) {
  const [base, tip] = id === "squirrel" ? [0xd9884a, 0xf1cc9d] : id === "arcticfox" ? [v.fur, v.tip] : [v.body, v.crest];
  const c = new THREE.Color(base),
    end = new THREE.Color(tip),
    ink = new THREE.Color();
  const r = id === "squirrel" ? 0.152 : 0.117;
  sweep(
    k,
    curves[id],
    (u) => (id === "salamander" ? 0.105 - 0.074 * u : r * (0.57 + 0.43 * sin(PI * u)) * min(1, Math.sqrt((1 - u) * 4))),
    (u) => ink.lerpColors(c, end, smooth((u - 0.59) * 4.7)),
    "tail",
    26,
    14,
  );
}

// Small areas at the shoulder, hip and ankle share weight with the torso.
function pads(k, id, v) {
  for (const s of [-1, 1]) {
    const leg = s < 0 ? "legL" : "legR",
      arm = s < 0 ? "armL" : "armR";
    if (id === "owl" || id === "parrot")
      k.ball([s * 0.09, 0.07, 0.045], [0.043, 0.069, 0.047], id === "owl" ? 0xf2a64a : 0x6f6870, leg, { finish: SKIN });
    if (id === "salamander" || id === "axolotl") {
      for (const [front, z] of [
        [true, 0.057],
        [false, -0.22],
      ]) {
        const bone = "leg" + (front ? "F" : "B") + (s < 0 ? "L" : "R");
        k.ball([s * 0.145, 0.122, z], [0.057, 0.111, 0.057], v.body, bone, {
          rot: [0, 0, s * 0.76],
          skin: (p) => [k.idx[bone], 0, smooth((p.y - 0.075) / 0.1)],
        });
      }
    }
    if (["bunny", "arcticfox", "hedgehog"].includes(id)) {
      for (const front of [false, true]) {
        const bone = "leg" + (front ? "F" : "B") + (s < 0 ? "L" : "R"),
          origin = k.bones[k.idx[bone]].p;
        k.ball([origin[0] * 0.96, 0.126, origin[2]], [0.063, 0.098, 0.066], v.fur || v.face, bone, {
          skin: (p) => [k.idx[bone], 0, smooth((p.y - 0.095) / 0.11)],
        });
      }
    }
    if (["otter", "squirrel", "bear", "bunny", "arcticfox", "maneki", "hedgehog"].includes(id)) {
      const front = v ? "legF" + (s < 0 ? "L" : "R") : leg;
      const [x, , z] = k.bones[k.idx[front]].p;
      const y = v ? 0.009 : 0.006;
      k.ball([x, y, z + 0.034], [0.035, 0.011, 0.027], 0xf49e9c, front, { finish: LINEN });
      for (let i = -1; i <= 1; i++)
        k.ball([x + i * 0.022, y + 0.012, z + 0.074 - abs(i) * 0.008], [0.011, 0.012, 0.013], 0xffb7b1, front, { finish: LINEN, ws: 6, hs: 4 });
    }
    if (id === "otter" || id === "capybara") {
      const cap = id === "capybara";
      k.ball(
        cap ? [s * 0.164, 0.837, -0.08] : [s * 0.216, 0.83, 0.014],
        [0.029, 0.028, 0.012],
        0xe79d89,
        cap ? (s < 0 ? "earL" : "earR") : "head",
        { finish: LINEN },
      );
    }
    if (id === "gull" || id === "owl" || id === "duckling") {
      const owl = id === "owl",
        duck = id === "duckling";
      const x = duck ? 0.35 : owl ? 0.321 : 0.292,
        y = duck ? 0.216 : owl ? 0.26 : 0.218;
      for (let i = -1; i <= 1; i++)
        k.ball(
          [s * (x - abs(i) * 0.008), y + i * 0.012, i * 0.055 - 0.018],
          [0.032, 0.08, 0.042],
          duck ? v.wing : owl ? 0x896449 : 0x758499,
          arm,
          { rot: [0.26 + i * 0.13, 0, s * 0.27], ws: 9, hs: 6 },
        );
    }
  }
}

// Follow the cut edge of each garment with cord or running stitches.
function trim(k, id) {
  const milk = 0xfff3dc,
    rose = 0xef6686,
    brass = 0xffbd38;
  function seam(bone, points, color, width, dashes = 0) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => V(...p)));
    const g = new THREE.TubeGeometry(curve, dashes ? dashes * 2 : max(points.length * 2, 12), width, 4, false);
    if (dashes) {
      const indices = g.index.array;
      g.setIndex(Array.from(indices).filter((x, i) => Math.floor(i / 24) % 2 === 0));
    }
    k.add(g, { color, bone, finish: LINEN });
  }
  const belt = (y, x, z) =>
    Array.from({ length: 17 }, (_, i) => {
      const t = (i / 8 - 1) * PI;
      return [x * sin(t), y, z * cos(t)];
    });
  if (id === "bear") {
    seam("body", belt(0.377, 0.28, 0.25), rose, 0.015);
    seam("body", belt(0.377, 0.293, 0.263), milk, 0.0035, 46);
    for (const s of [-1, 1]) {
      seam(
        "body",
        [
          [s * 0.099, 0.508, 0.164],
          [s * 0.122, 0.45, 0.194],
          [s * 0.14, 0.381, 0.214],
        ],
        milk,
        0.005,
        5,
      );
      k.ball([s * 0.1, 0.463, 0.201], 0.017, brass, "body");
      k.ball([s * 0.057, 0.38, -0.256], [0.064, 0.039, 0.023], rose, "body", { rot: [0, 0, s * 0.28], finish: LINEN });
      seam(
        "body",
        [
          [s * 0.02, 0.38, -0.26],
          [s * 0.05, 0.33, -0.251],
          [s * 0.068, 0.25, -0.225],
        ],
        rose,
        0.016,
      );
    }
    k.ball([0, 0.378, -0.277], 0.029, 0xff9bad, "body", { finish: LINEN });
    seam(
      "body",
      [
        [-0.148, 0.11, 0.112],
        [0, 0.11, 0.178],
        [0.148, 0.11, 0.112],
      ],
      milk,
      0.005,
      13,
    );
  }
  if (id === "gull") {
    seam(
      "head",
      belt(0.922, 0.213, 0.204).map(([x, y, z]) => [x, y + z * 0.12, z - 0.01]),
      brass,
      0.006,
    );
    k.torus([0, 0.911, 0.222], 0.032, 0.006, 0xf5a938, "head", { rs: 4, ts: 16, finish: GOLD });
    k.ball([0, 0.911, 0.222], [0.028, 0.028, 0.007], 0x324267, "head", { finish: LINEN });
    seam(
      "head",
      [
        [0, 0.93, 0.23],
        [0, 0.91, 0.23],
        [0, 0.892, 0.23],
      ],
      milk,
      0.004,
    );
    seam(
      "head",
      [
        [-0.016, 0.905, 0.23],
        [0, 0.893, 0.23],
        [0.016, 0.905, 0.23],
      ],
      milk,
      0.004,
    );
    for (const s of [-1, 1]) {
      seam(
        "body",
        [
          [s * 0.081, 0.451, 0.167],
          [s * 0.094, 0.31, 0.202],
          [s * 0.087, 0.17, 0.176],
          [s * 0.05, 0.086, 0.114],
        ],
        brass,
        0.006,
      );
    }
  }
  if (id === "piglet") {
    seam(
      "head",
      belt(0.876, 0.186, 0.186).map(([x, y, z]) => [x, y + 0.1 * z, z - 0.018]),
      rose,
      0.005,
      34,
    );
    for (const s of [-1, 1])
      k.ball([s * 0.043, 0.428, 0.19], [0.05, 0.036, 0.023], 0xff5358, "body", { rot: [0.24, 0, s * 0.3], finish: LINEN });
    k.ball([0, 0.425, 0.213], 0.027, 0xd73a49, "body", { finish: KNIT });
  }
  if (id === "frog") {
    const at = (x, y, z) =>
      V(x, y, z)
        .applyEuler(new THREE.Euler(-0.25, 0.25, 0.1))
        .add(V(-0.03, 0.3, 0.24))
        .toArray();
    seam("armL", [at(-0.055, 0.08, 0.009), at(-0.055, 0, 0.009), at(-0.055, -0.08, 0.009)], brass, 0.004);
    seam("armL", [at(-0.032, -0.052, 0.009), at(0.01, -0.052, 0.009), at(0.05, -0.052, 0.009)], milk, 0.003);
    for (let i = 0; i < 5; i++) {
      const a = i * PI * 0.4;
      k.ball(at(0.014 + cos(a) * 0.019, 0.021 + sin(a) * 0.019, 0.011), 0.012, milk, "armL", { ws: 6, hs: 4, finish: LINEN });
    }
    k.ball(at(0.014, 0.021, 0.017), 0.013, brass, "armL");
    k.box(at(0.041, -0.093, 0), [0.02, 0.04, 0.01], rose, "armL", { rot: [-0.25, 0.25, 0.1] });
  }
  if (id === "squirrel") {
    seam(
      "body",
      [
        [0.15, 0.193, 0.19],
        [0.22, 0.193, 0.152],
        [0.28, 0.193, 0.116],
      ],
      milk,
      0.003,
      7,
    );
    for (const s of [-1, 1])
      k.ball([s * 0.151, 0.917, 0.014], [0.022, 0.043, 0.016], 0xffb592, "head", { rot: [0, 0, -s * 0.23], finish: LINEN });
  }
  if (id === "trike") {
    seam(
      "head",
      belt(0.936, 0.213, 0.213).slice(4, 13).map(([x, y, z]) => [x, y + 0.408 * z, z * 0.913 - 0.111]),
      milk,
      0.004,
      17,
    );
    for (const s of [-1, 1])
      seam(
        "body",
        [
          [s * 0.097, 0.46, 0.156],
          [s * 0.123, 0.32, 0.191],
          [s * 0.105, 0.154, 0.165],
        ],
        milk,
        0.004,
        10,
      );
  }
  if (id === "arcticfox") {
    for (const s of [-1, 1])
      seam(
        "head",
        [
          [0, 0.503, 0.403],
          [s * 0.019, 0.485, 0.392],
          [s * 0.04, 0.498, 0.378],
        ],
        0x583137,
        0.005,
      );
  }
}

function cut(spec, id, build, Kit, sweep) {
  const k = pattern(Kit, id, spec);
  build(k, spec.v);
  if (curves[id]) {
    tail(k, id, spec.v, sweep);
    if (id === "arcticfox" && spec.shiny) {
      const a = k.parts.at(-1).g.attributes;
      for (let i = 0; i < a.position.count; i++) {
        const y = a.position.getY(i);
        a.finish.setX(i, ICE).setZ(i, smooth((y - 0.28) * 9));
      }
    }
  }
  pads(k, id, spec.v);
  trim(k, id);
  shade(k.parts);
  pile(k, id, spec.v ? 6900 : 8800);
  const merge = (layer) => {
    const g = mergeGeometries(k.parts.filter((p) => p.layer === layer).map((p) => p.g));
    g.scale(spec.S, spec.S, spec.S);
    g.computeBoundingSphere();
    return g;
  };
  return { main: merge("main"), face: merge("face") };
}

export function dress(inst, spec, id, build, Kit, sweep) {
  if (!cache.has(spec)) cache.set(spec, cut(spec, id, build, Kit, sweep));
  const geo = cache.get(spec);
  let mat = material();
  if (inst.main.material.stencilWrite) {
    if (!stencil) {
      stencil = mat.clone();
      stencil.onBeforeCompile = mat.onBeforeCompile;
      const old = inst.main.material;
      for (const field of ["stencilWrite", "stencilRef", "stencilFunc", "stencilZPass"]) stencil[field] = old[field];
    }
    mat = stencil;
  }
  for (const mesh of [inst.main, inst.face]) {
    mesh.geometry = mesh === inst.main ? geo.main : geo.face;
    mesh.material = mat;
    for (const child of mesh.children) if (child.userData.xray) child.geometry = mesh.geometry;
  }
  inst.line?.removeFromParent();
}
