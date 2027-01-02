// The hull stays rigid. The boom swings out over the water at the main dock.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { loadModels } from "./models3d.js?v=94";
import { SURF_OBC, paint } from "./look3d.js?v=94";
import { glowSprite } from "./home3d.js?v=94";

let source, patch, foam;
const { sin, cos, PI } = Math;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const attribute = (n, size) => new THREE.BufferAttribute(new Float32Array(n * size), size);

// The same stitched appliqué on both faces. Mipmaps keep the stitches quiet on phones.
function sailcloth() {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 512;
  const c = canvas.getContext("2d");
  c.translate(0, 512);
  c.scale(1, -1);
  c.fillStyle = "#fff9e9";
  c.fillRect(0, 0, 384, 512);
  function line(x, y, u, v, color, w, dash = []) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.strokeStyle = color;
    c.lineWidth = w;
    c.setLineDash(dash);
    c.stroke();
  }
  for (const h of [47, 178, 315, 436]) {
    line(0, h, 384, h, "#dcb899", 4);
    line(0, h + 3, 384, h + 3, "white", 2);
    line(0, h - 4, 384, h - 4, "#ddae86", 1.5, [4, 4]);
  }
  for (const [x, y, u, v] of [
    [0, 0, 0, 512],
    [380, 0, 14, 512],
    [0, 0, 384, 0],
  ]) {
    line(x, y, u, v, "#ffc5ad", 26);
    line(x, y, u, v, "#fa7086", 18);
    line(x, y, u, v, "#fff8cf", 13, [3, 5]);
  }
  line(0, 28, 384, 28, "#ff8da3", 13);
  for (const x of [56, 123, 190, 257]) {
    c.fillStyle = "#d8985b";
    c.beginPath();
    c.arc(x, 66, 5, 0, PI * 2);
    c.fill();
    line(x, 66, x - 5, 48, "#bb694e", 3);
    line(x, 66, x + 4, 48, "#f29188", 3);
  }
  c.translate(132, 162);
  c.scale(0.94, 1.01);
  const heart = new Path2D("M0 -73 C-15 -48 -88 -15 -78 33 C-71 74 -25 82 0 49 C26 82 73 71 78 33 C88 -12 19 -49 0 -73 Z");
  c.setLineDash([]);
  c.strokeStyle = "#d58576";
  c.lineWidth = 5;
  c.stroke(heart);
  const red = c.createLinearGradient(0, -72, 0, 76);
  red.addColorStop(0, "#df154f");
  red.addColorStop(1, "#ff538e");
  c.fillStyle = red;
  c.fill(heart);
  c.scale(0.88, 0.88);
  c.setLineDash([5, 5]);
  c.strokeStyle = "#ffcabf";
  c.lineWidth = 2.5;
  c.stroke(heart);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function material(toon, snow) {
  const mat = toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    SURF_OBC(sh);
    sh.uniforms.uPatch = { value: (patch ??= sailcloth()) };
    sh.uniforms.uCover = snow;
    sh.vertexShader =
      "attribute float part; flat varying float vPart; varying vec3 vBoat;\n" +
      sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvPart=part; vBoat=position;");
    sh.fragmentShader =
      "flat varying float vPart; varying vec3 vBoat; uniform sampler2D uPatch; uniform float uCover;\n" +
      sh.fragmentShader
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
      if (vPart==10. && uCover>0.) {
        float powder=smoothstep(.63,.98,vSurfN.y)*uCover*smoothstep(.082,.155,vBoat.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,1.),.79*powder);
      }
      if (vPart==44.) {
        vec2 uv=vPaint.zw;
        float fold=sin(27.*uv.y+4.*uv.x);
        float pleat=cos(58.*uv.x+6.*uv.y);
        diffuseColor.rgb *= texture(uPatch,uv).rgb*(.968+.046*fold+.075*pleat*exp(-9.*uv.y));
      }
      if (vPart==42.) {
        float s=sin(vBoat.z*164.);
        float stripe=smoothstep(-.15,.15,s);
        if (vBoat.x>-.12) stripe=.5*(stripe+smoothstep(-.14,.14,cos(vBoat.x*182.)));
        diffuseColor.rgb*=mix(vec3(1.,.12,.21),vec3(1.),stripe);
      }`,
        )
        .replace(
          "#include <opaque_fragment>",
          `
      float lit=.64*uEvening.x+uEvening.y;
      if (vPart==45.) outgoingLight+=vec3(1.,.21,.09)*(.21+lit*2.8);
      if (vPart==46.) outgoingLight+=vec3(.18,.23,.3)*(1.-lit*.78);
      if (vPart==41.) outgoingLight += vec3(1.,.47,.095)*(.03+lit*3.3);
      if (vPart==14.) outgoingLight=outgoingLight*vec3(.69,.51,.37)+vec3(.09,.027,.006);
      if (vPart==16. && vBoat.y>.79) outgoingLight+=vec3(.22,.024,.051);
      if (vPart==16. && vBoat.y<.135 && abs(vBoat.z)>.184) {
        float rope=sin(352.*vBoat.y+32.*vBoat.x);
        outgoingLight*=.92+.19*rope;
      }
      if (vPart==43.) outgoingLight += vec3(.01,.14,.23);
      if (vPart==44.) {
        #if NUM_DIR_LIGHTS > 0
          float back=saturate(-dot(normal,directionalLights[0].direction));
          outgoingLight+=directionalLights[0].color*diffuseColor.rgb*(.07+.24*back);
        #endif
        outgoingLight+=diffuseColor.rgb*vec3(.13,.09,.085)*lit;
      }
      #ifndef USE_MORPHTARGETS
      float fall=1.-smoothstep(.03,.29,distance(vBoat,vec3(-.386,.29,-.099)));
      outgoingLight+=.42*lit*fall*fall*vec3(1.,.33,.055)*(.13+diffuseColor.rgb);
      #endif
      #include <opaque_fragment>`,
        );
  };
  mat.customProgramCacheKey = () => "dinghy";
  return mat;
}

// Part codes above 39 select local projections or details in the same draw.
// 40 mast, 41 lamp, 42 stripes, 43 glass, 44 sail, 45 paper, 46 snow.
function finish(g, id, tint) {
  const { position: p, _part: tags } = g.attributes;
  const n = p.count,
    part = attribute(n, 1),
    uv = attribute(n, 4),
    surf = attribute(n, 1);
  if (tint) {
    const a = attribute(n, 3),
      c = new THREE.Color(tint);
    for (let i = 0; i < n; i++) a.setXYZ(i, c.r, c.g, c.b);
    g.setAttribute("color", a);
  }
  for (let i = 0; i < n; i++) {
    const t = id ?? tags.getX(i),
      x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    part.setX(i, t);
    surf.setX(i, t < 40 ? t : t === 40 ? 10 : t === 42 || t === 44 ? 16 : 0);
    if (t === 44) uv.setXYZW(i, -x * 3, y * 3, -x / 0.418, (y - 0.264) / 0.57);
    else if (t === 40) uv.setXY(i, y * 1.6, (z + x) * 5);
    else uv.setXY(i, x * 1.7 + 0.4, (y + z) * 3.4);
  }
  g.deleteAttribute("uv");
  g.deleteAttribute("_part");
  return g.setAttribute("paintUV", uv).setAttribute("surf", surf).setAttribute("part", part);
}

function rig(isle) {
  const fabric = new THREE.PlaneGeometry(1, 1, 24, 32);
  const p = fabric.attributes.position,
    side = isle ? -1 : 1;
  for (let i = 0; i < p.count; i++) {
    const u = 0.5 - p.getX(i),
      v = p.getY(i) + 0.5,
      x = u * (0.41 - 0.394 * v);
    const arc = sin(PI * u) * (1 - v) ** 0.72;
    const fold = sin(27 * v + u * 4) * 0.006 + sin(u * 27 + 3 * v) * 0.003;
    p.setXYZ(i, -0.005 - x, 0.264 + 0.57 * v, side * arc * (0.006 + 0.089 * sin(PI * v) + fold * 1.45));
  }
  fabric.computeVertexNormals();
  const parts = [finish(fabric, 44, 0xffffff)];
  const cylinder = (r, len, y) => new THREE.CylinderGeometry(r, r, len, 12).rotateZ(PI / 2).translate(-0.213, y, 0);
  parts.push(finish(cylinder(0.013, 0.441, 0.228), 10, 0xd68743));
  parts.push(finish(new THREE.CapsuleGeometry(0.026, 0.344, 4, 12).rotateZ(PI / 2).translate(-0.212, 0.263, 0), 16, 0xffefcb));
  for (const x of [-0.076, -0.215, -0.35])
    parts.push(finish(new THREE.TorusGeometry(0.026, 0.005, 5, 14).rotateY(PI / 2).translate(x, 0.263, 0), 16, 0xf14b7b));
  const f = new THREE.PlaneGeometry(1, 1, 12, 2),
    a = f.attributes.position;
  for (let i = 0; i < a.count; i++) {
    const u = a.getX(i) + 0.5;
    a.setXYZ(i, 0.012 + 0.158 * u, 0.864 - 0.016 * u + a.getY(i) * (0.081 - 0.08 * u), 0.022 * sin(7 * u));
  }
  f.computeVertexNormals();
  parts.push(finish(f, 16, 0xff5285));
  if (!isle || isle === "snow") {
    for (const x of [-0.145, -0.286])
      parts.push(finish(new THREE.SphereGeometry(1, 12, 7).scale(0.078, 0.016, 0.025).translate(x, 0.287, -0.004), 46, 0xffffff));
  }
  const g = mergeGeometries(parts);
  const pos = g.attributes.position,
    full = pos.clone();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    if (g.attributes.part.getX(i) === 44) {
      pos.setXYZ(i, x, 0.269 + (y - 0.264) * 0.89, z * 0.87);
      full.setXYZ(i, x, 0.235 + (y - 0.264) * 1.045, z);
    } else if (y < 0.31 && g.attributes.part.getX(i) >= 16) {
      full.setXYZ(i, x, 0.23 + (y - 0.263) * 0.18, z * 0.18);
    }
  }
  g.computeVertexNormals();
  const flutter = pos.clone();
  for (let i = 0; i < pos.count; i++) {
    if (pos.getY(i) > 0.81 && pos.getX(i) > 0) {
      const u = pos.getX(i) / 0.17;
      flutter.setZ(i, -0.04 * sin(6 * u) * u);
      flutter.setY(i, pos.getY(i) + 0.023 * u);
    }
  }
  g.morphAttributes.position = [full, flutter];
  return g;
}

export async function dinghy(toon, isle, snowU) {
  source ??= loadModels(["boat"], "?v=94").then(({ boat }) => finish(boat));
  const hull = trim(await source, isle),
    model = new THREE.Group(),
    water = new THREE.Group();
  const cover = snowU || { value: Number(isle === "snow") };
  const mat = material(toon, cover);
  const spars = new THREE.Mesh(rig(isle), mat);
  spars.position.x = 0.08;
  for (const m of [new THREE.Mesh(hull, mat), spars]) {
    m.castShadow = m.receiveShadow = true;
    model.add(m);
  }
  // Snow is the last run of indices, so it can leave the shadow pass too.
  const caps = [hull, spars.geometry].map((g) => {
    const end = g.index.array.findIndex((i) => g.attributes.part.getX(i) === 46);
    return (on) => g.setDrawRange(0, on || end < 0 ? g.index.count : end);
  });
  const lamp = glowSprite(0xffa53e, 0.36);
  lamp.position.set(-0.386, 0.294, -0.099);
  model.add(lamp);
  const wake = contact(),
    rope = painter(isle);
  water.add(wake, rope.line);
  function update(body, t, k) {
    caps[0](cover.value > 0.15);
    caps[1](cover.value > 0.15 && k < 0.8);
    spars.rotation.y = (isle ? -0.07 : 1.3) - 0.045 * k;
    spars.morphTargetInfluences[0] = k;
    spars.morphTargetInfluences[1] = 0.5 + 0.48 * sin(t * 5);
    spars.scale.z = 1 + 0.07 * sin(t * 2.3);
    const { x, y } = paint.evening.value;
    rope.move(body, k);
    wake.scale.set(1 + 0.027 * sin(t * 1.5), 1, 1 + 0.038 * cos(t * 1.7));
    wake.material.opacity = (isle ? 0.29 : 0.5) * (1 - 0.55 * y);
    lamp.material.opacity = 0.53 * x + 0.86 * y;
    lamp.visible = lamp.material.opacity > 0;
  }
  update(null, 0, 0);
  return { model, water, update };
}
// Keep the wake level as the boat rocks. The outer seas already have a soft shadow.
function waterline() {
  const tex = new THREE.CanvasTexture(document.createElement("canvas"));
  const c = tex.image.getContext("2d");
  tex.image.width = 384;
  tex.image.height = 192;
  c.translate(192, 96);
  c.scale(318, 318);
  c.beginPath();
  c.moveTo(0.414, 0);
  c.bezierCurveTo(0.16, -0.19, -0.126, -0.208, -0.34, -0.11);
  c.quadraticCurveTo(-0.403, 0, -0.34, 0.11);
  c.bezierCurveTo(-0.126, 0.208, 0.16, 0.19, 0.414, 0);
  c.shadowColor = "#083e50";
  c.shadowBlur = 16;
  c.fillStyle = "#073752";
  c.fill();
  c.shadowBlur = 0;
  c.lineWidth = 0.017;
  c.strokeStyle = "#00334870";
  c.stroke();
  c.scale(1.028, 1.06);
  c.beginPath();
  c.moveTo(0.414, 0);
  c.bezierCurveTo(0.16, -0.19, -0.126, -0.208, -0.34, -0.11);
  c.quadraticCurveTo(-0.403, 0, -0.34, 0.11);
  c.bezierCurveTo(-0.126, 0.208, 0.16, 0.19, 0.414, 0);
  c.lineCap = "round";
  c.setLineDash([0.203, 0.019, 0.027, 0.016, 0.109, 0.04, 0.252, 0.062]);
  c.shadowColor = "#e1ffff";
  c.shadowBlur = 8;
  c.lineWidth = 0.011;
  c.strokeStyle = "#ecffffb0";
  c.stroke();
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function contact() {
  const tex = (foam ??= waterline());
  const wake = new THREE.Mesh(
    new THREE.PlaneGeometry(1.21, 0.605).rotateX(-PI / 2),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
  );
  wake.position.y = 0.009;
  wake.renderOrder = 2;
  wake.raycast = () => {};
  return wake;
}

// Bend the painter between a moving cleat and a fixed point on the landing.
function painter(isle) {
  const a = V(0.33, 0.21, 0),
    b = isle ? V(0.39, 0.255, -0.19) : V(-0.295, 0.589, -0.427);
  const mid = a.clone().lerp(b, 0.5);
  mid.y -= isle ? 0.061 : 0.105;
  const g = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 14, 0.005, 6, false);
  const line = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0xdfa76a }));
  const rest = g.attributes.position.clone(),
    delta = V();
  line.userData.noShadow = true;
  return {
    line,
    move(body, k) {
      line.visible = k < 0.025;
      if (!line.visible || !body) return;
      delta.copy(a).applyQuaternion(body.quaternion).add(body.position).sub(a);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const w = 1 - Math.floor(i / 7) / 14;
        p.setXYZ(i, rest.getX(i) + delta.x * w, rest.getY(i) + delta.y * w, rest.getZ(i) + delta.z * w);
      }
      p.needsUpdate = true;
    },
  };
}

function trim(hull, isle) {
  const parts = [hull];
  const add = (g, c, id = 16) => parts.push(finish(g, id, c));
  function oval(x, y, z, a, b, d, c, id, angle = 0) {
    add(new THREE.SphereGeometry(1, 8, 5).scale(a, b, d).rotateZ(angle).translate(x, y, z), c, id);
  }
  if (isle === "sakura") {
    // Ribbed rice paper shade over the brass lamp.
    oval(-0.386, 0.298, -0.099, 0.048, 0.056, 0.048, 0xff698b, 45);
    for (let i = -2; i <= 2; i++)
      add(
        new THREE.TorusGeometry(0.048 * Math.sqrt(1 - (i * 0.27) ** 2), 0.0024, 4, 16)
          .rotateX(PI / 2)
          .translate(-0.386, 0.298 + 0.015 * i, -0.099),
        0xdc4162,
      );
    for (let i = 0; i < 5; i++) {
      const a = (2 * PI * i) / 5;
      oval(-0.064 + 0.017 * cos(a), 0.157 + 0.017 * sin(a), -0.219, 0.018, 0.012, 0.008, 0xffaac8, 16, a);
    }
    oval(-0.064, 0.157, -0.23, 0.009, 0.009, 0.006, 0xffdf65, 0);
    for (let i = 0; i < 9; i++) {
      const x = 0.22 * cos(i * 3.8),
        z = -0.201 + 0.71 * x * x;
      oval(x, 0.165 + 0.34 * x * x, z, 0.018, 0.006, 0.012, i % 2 ? 0xfa7399 : 0xffc2df, 16, 0.5 * cos(i));
    }
  } else if (isle === "volcano") {
    for (let i = -3; i <= 3; i++) {
      const x = -0.068 + i * 0.047,
        y = 0.153 + 0.006 * i * i,
        z = -0.235 + 0.53 * x * x;
      oval(x, y + 0.004, z, 0.041, 0.016, 0.011, 0x6fb443, 0, i * 0.3);
      for (let j = 0; j < 5; j++) {
        const a = (2 * PI * j) / 5 + i;
        oval(
          x + 0.017 * cos(a),
          y + 0.017 * sin(a),
          z - 0.013,
          0.017,
          0.011,
          0.009,
          [0xff6143, 0xffcf36, 0xff336c][(i + 3) % 3],
          0,
          a,
        );
      }
      oval(x, y, z - 0.022, 0.01, 0.01, 0.007, 0xffec57, 0);
    }
  } else {
    for (const s of [-1, 1]) {
      const pts = [];
      for (let i = 0; i <= 20; i++) {
        const x = -0.39 + i * 0.04;
        const z = x < 0 ? 0.204 - 0.072 * (x / 0.4) ** 2 - 0.018 * (x / 0.4) ** 4 : 0.204 * (1 - (x / 0.45) ** 1.82);
        pts.push(V(x, 0.159 + 0.068 * (x / 0.45) ** 2 + 0.018 * x + 0.004 * sin(i * 1.8), s * z));
      }
      const path = new THREE.CatmullRomCurve3(pts);
      const cap = new THREE.TubeGeometry(path, 48, 0.021, 8),
        p = cap.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const u = Math.floor(i / 9) / 48;
        const centre = path.getPointAt(u);
        const r = 0.82 + 0.21 * sin(u * 32) + 0.16 * cos(u * 59);
        const q = V().fromBufferAttribute(p, i).sub(centre).multiplyScalar(r).add(centre);
        p.setXYZ(i, q.x, q.y, q.z);
      }
      cap.computeVertexNormals();
      add(cap, 0xfaffff, 46);
    }
    oval(0.205, 0.13, 0.092, 0.06, 0.023, 0.063, 0xffffff, 46);
    oval(-0.184, 0.13, 0.121, 0.054, 0.025, 0.048, 0xffffff, 46);
  }
  return mergeGeometries(parts);
}
