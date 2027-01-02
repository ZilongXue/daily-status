import { glowSprite } from "./home3d.js?v=99";
import { LOOKS } from "./fishlooks.js?v=99";
import { colorFn } from "./fishv2.js?v=99";
import * as THREE from "three";
import { workshop, painted, tau, V } from "./finery3d.js?v=99";

const { sin, cos } = Math;
function reef() {
  const { box, lathe, pipe, skin, oval, build } = workshop();
  const oak = 0x873921,
    gold = 0xffb438;
  for (const y of [0.441, 0.899]) {
    box([0, y, 0], [0.851, 0.039, 0.423], oak, 10);
    box([0, y + 0.009, 0], [0.858, 0.009, 0.429], gold, 14);
    box([0, y - 0.015, 0], [0.844, 0.012, 0.416], 0x176064, 24);
  }
  for (const x of [-0.4, 0.4])
    for (const z of [-0.19, 0.19]) {
      lathe(
        [x, 0, z],
        [
          [0.456, 0.018],
          [0.494, 0.018],
          [0.502, 0.011],
          [0.84, 0.011],
          [0.846, 0.018],
          [0.885, 0.018],
        ],
        gold,
        14,
        7,
      );
      oval([x, 0.92, z], [0.022, 0.018, 0.022], gold, 14, 7, 4);
    }
  // Glass skylight with a brass handle above the carved lid.
  box([0, 0.926, 0], [0.75, 0.024, 0.328], 0x1b8889, 24);
  box([0, 0.939, 0], [0.66, 0.008, 0.256], 0x4ecac1, 24);
  pipe(
    [
      [-0.076, 0.938, 0],
      [-0.059, 0.971, 0],
      [0.059, 0.971, 0],
      [0.076, 0.938, 0],
    ],
    0.011,
    gold,
    14,
    7,
  );
  box([0, 0.659, -0.18], [0.787, 0.397, 0.011], 0x136bb1, 0, 2);
  box([0, 0.477, 0], [0.79, 0.041, 0.368], 0xffce73, 0, 3);
  for (let i = 0; i < 32; i++) {
    const r = 0.012 + 0.011 * (1 + sin(i * 7));
    oval(
      [0.351 * sin(i * 13), 0.494, 0.146 * cos(i * 7)],
      [r, r * 0.66, r * 0.9],
      [0xffdd93, 0xff896a, 0x9f73b7, 0xfaf6c0, 0x6ec8cf][i % 5],
      0,
      6,
      3,
      0,
      3,
    );
  }
  // Blades curl around their midribs. Pin the roots to the gravel.
  for (let i = 0; i < 23; i++) {
    const x = (i % 2 ? 1 : -1) * (0.28 + 0.063 * sin(3.91 * i)),
      z = 0.11 * cos(i * 1.92);
    const h = 0.224 - 0.59 * z + 0.038 * sin(i * 8.21),
      rows = [];
    for (let j = 0; j < 9; j++) {
      const t = j / 8,
        w = (0.014 + 0.009 * cos(i)) * Math.pow(0.01 + sin(t * Math.PI), 0.65);
      const a = t * 2.5 + 1.47 * i;
      rows.push(
        [-1, 0, 1].map((k) => [
          x + 0.025 * sin(t * 7 + i) + k * w * sin(a),
          0.485 + t * h,
          z + 0.013 * sin(t * 6.7 + i) + k * w * cos(a) + (k ? 0 : 0.006),
          0.46 + 0.84 * t,
        ]),
      );
    }
    skin(rows, [0x22c867, 0x6edc3f, 0x15ab89, 0x96e839, 0xff6076][i % 5], 22, 4, false);
  }
  pipe(
    [
      [0.012, 0.479, 0.03],
      [0.068, 0.589, 0.012],
      [0.13, 0.621, 0.023],
      [0.19, 0.589, 0.019],
      [0.241, 0.48, 0.053],
    ],
    [0.038, 0.027, 0.024, 0.029, 0.043],
    0x923921,
    10,
    7,
    3,
  );
  pipe(
    [
      [0.117, 0.6, 0.02],
      [0.163, 0.649, 0.009],
      [0.204, 0.654, 0.019],
    ],
    [0.019, 0.015, 0.004],
    0xbe6430,
    10,
    6,
    3,
  );
  for (const [x, y, z, r] of [
    [0.045, 0.525, 0.06, 0.047],
    [0.195, 0.571, 0.045, 0.04],
    [0.231, 0.513, 0.102, 0.053],
    [-0.243, 0.527, 0.048, 0.068],
    [-0.176, 0.509, 0.113, 0.043],
    [0.31, 0.512, 0.08, 0.037],
    [0.094, 0.61, 0.018, 0.03],
  ]) {
    oval([x, y, z], [r, r * 0.96, r], 0x69c61f, 19, 8, 5, 0, 5);
  }
  for (const [x, z, r, y] of [
    [-0.132, -0.076, 0.054, 0.651],
    [-0.191, -0.021, 0.032, 0.593],
    [-0.069, -0.012, 0.034, 0.584],
  ]) {
    lathe(
      [x, y, z],
      [
        [0.48 - y, r],
        [0, r * 0.89],
        [0.002, r * 1.05],
        [0.014, r * 1.02],
      ],
      0xffb452,
      0,
      12,
      3,
    );
    lathe(
      [x, y, z],
      [
        [0.012, r * 1.26],
        [0.03, r * 1.25],
        [0.061, r * 0.58],
        [0.09, 0.005],
      ],
      0xff2456,
      24,
      12,
      3,
    );
    oval([x, y + 0.09, z], [0.012, 0.015, 0.012], gold, 14, 6, 3);
    oval([x, y - 0.041, z + r * 0.91], [r * 0.37, 0.031, 0.007], 0x552452, 0, 7, 4, 0, 3);
  }
  // Fluted coral shell, with a pearl.
  for (let i = -3; i <= 3; i++)
    oval([-0.038 + i * 0.011, 0.519, 0.126], [0.009, 0.036, 0.01], i % 2 ? 0xff547d : 0xffadac, 0, 5, 3, -i * 0.27, 3);
  oval([-0.038, 0.514, 0.141], [0.017, 0.017, 0.017], 0xfff4e3, 24, 7, 4, 0, 3);
  return build();
}

function littleFish(batch, i, look) {
  const { oval } = batch;
  const [body, trim] = [
    [0xff5811, 0xffb00c],
    [0x239bff, 0xffd131],
    [0xffcb1c, 0xff5900],
    [0xff345e, 0xffb091],
    [0x744af9, 0x3bffdb],
  ][i];
  const part = 10 + i,
    fin = look?.fin?.base ?? trim;
  const color = look && colorFn(look);
  const height = look ? Math.min(0.04, 0.012 + 0.091 * look.body.H) : 0.034;
  function scales(x, y, z) {
    if (!look) return y < -0.021 || Math.abs(x + 0.013) < 0.007 ? 0xfff3c9 : body;
    const sy = y / height,
      H = look.body.H,
      D = look.body.D;
    return color({ t: 0.5 - x / 0.102, x: x / 0.102, y: sy * (sy > 0 ? H : D), z: z * 5, sy, sz: z / 0.023, H, D });
  }
  const spot = (p, r, c, rot = 0, n = 6, h = 3) => oval(p, r, c, 0, n, h, rot, part);
  spot([0, 0, 0], [0.051, height, 0.023], scales, 0, 12, 6);
  for (const s of [-1, 1]) {
    spot([-0.057, 0.011 * s, 0], [0.024, 0.014, 0.008], look?.tail?.base ?? fin, -s * 0.64);
    spot([0, -0.006, s * 0.021], [0.016, 0.01, 0.006], fin, 0.42);
    spot([0.028, 0.007, s * 0.019], [0.008, 0.009, 0.004], 0x261633);
    spot([0.03, 0.01, s * 0.022], [0.003, 0.003, 0.002], 0xffffff, 0, 4, 2);
  }
  spot([-0.009, height * 0.85, 0], [0.02, 0.013, 0.006], fin, 0.28);
}

// Cluster a player's actual catch in its own local space, retaining colour,
// silhouette and fins without submitting a full fishing model in the dollhouse.
function miniature(root) {
  const samples = [],
    faces = [],
    bounds = new THREE.Box3();
  root.updateWorldMatrix(true, true);
  const inv = root.matrixWorld.clone().invert();
  root.traverse((o) => {
    if (!o.isMesh || !o.material.color || o.material.transparent || o.material.side === THREE.BackSide) return;
    const g = o.geometry,
      { position, color } = g.attributes,
      offset = samples.length;
    const M = inv.clone().multiply(o.matrixWorld);
    for (let i = 0; i < position.count; i++) {
      const p = V().fromBufferAttribute(position, i).applyMatrix4(M);
      const c = o.material.color.clone();
      if (color) c.multiply(new THREE.Color().fromBufferAttribute(color, i));
      samples.push({ p, c });
      bounds.expandByPoint(p);
    }
    const count = g.index?.count ?? position.count;
    for (let j = 0; j < count; j++) faces.push(offset + (g.index?.getX(j) ?? j));
  });
  const center = bounds.getCenter(V()),
    size = bounds.getSize(V()),
    extent = Math.max(size.x, size.y, size.z);
  if (!extent) return;
  for (let n = 12; n > 1; n--) {
    const cells = new Map(),
      verts = [],
      index = [];
    for (const s of samples) {
      const { x, y, z } = s.p,
        k = n / extent;
      const key = Math.round(x * k) * 10000 + Math.round(y * k) * 100 + Math.round(z * k);
      if (!cells.has(key)) cells.set(key, verts.push({ p: V(), c: new THREE.Color(0), count: 0 }) - 1);
      s.id = cells.get(key);
      const v = verts[s.id];
      v.p.add(s.p);
      v.c.add(s.c);
      v.count++;
    }
    for (let j = 0; j < faces.length; j += 3) {
      const a = samples[faces[j]].id,
        b = samples[faces[j + 1]].id,
        c = samples[faces[j + 2]].id;
      if (a !== b && b !== c && c !== a) index.push(a, b, c);
    }
    if (!index.length || index.length > 300 * 3) continue;
    const g = new THREE.BufferGeometry(),
      pos = [],
      col = [];
    for (const v of verts) {
      pos.push(
        ...v.p
          .divideScalar(v.count)
          .sub(center)
          .multiplyScalar(0.148 / extent)
          .toArray(),
      );
      col.push(v.c.multiplyScalar(1 / v.count));
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)).setIndex(index);
    let j = 0;
    return [g, () => col[j++]];
  }
}

function school(catches) {
  const batch = workshop();
  for (let i = 0; i < 5; i++) {
    const root = catches[i],
      look = LOOKS[root?.userData.catchId];
    const rounded = look?.col && !look.a && look.body?.H > 0.11 && !look.body.bend;
    const fish = root && !rounded && miniature(root);
    if (fish) batch.add(...fish, 0, 10 + i);
    else littleFish(batch, i, rounded ? look : null);
  }
  const g = batch.build();
  g.boundingSphere = new THREE.Sphere(V(0, 0.67, 0), 0.5);
  return g;
}

function glass(time) {
  const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.tide = time;
    sh.vertexShader =
      "varying vec3 tankP;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\ntankP=position;");
    sh.fragmentShader =
      "uniform float tide; varying vec3 tankP;\n" +
      sh.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
    float y=tankP.y, x=tankP.x-.48*y;
    float wave=.178+.003*sin(22.*x+tide*1.6);
    float line=1.-smoothstep(.001,.005,abs(wave-y));
    float glint=exp(-800.*pow(abs(x+.31),2.))+.46*exp(-6000.*pow(abs(x+.244),2.));
    glint*=smoothstep(-.15,.15,y);
    float edge=smoothstep(.32,.401,abs(tankP.x));
    outgoingLight=mix(vec3(.087,.84,1.),vec3(.91,1.,1.),min(1.,line+glint+edge*.42));
    diffuseColor.a=.054+.05*step(y,wave)+line*.53+glint*.31+edge*.135;
    #include <opaque_fragment>`,
      );
  };
  const pane = new THREE.Mesh(new THREE.BoxGeometry(0.801, 0.424, 0.378), mat);
  pane.position.y = 0.669;
  pane.renderOrder = 2;
  pane.raycast = () => {};
  return pane;
}

export function aquascape(toon, group, fish, bubbles, frame) {
  const tide = { value: 0 };
  const mat = painted(
    toon,
    "aquarium",
    { tide },
    `
 if(piece>=2.){
   vec3 p=localP;
   vec2 q=(p.xy+vec2(.4,.64)*p.z)*39.;
   float lace=sin(q.x+.7*sin(1.24*q.y+tide))+sin(q.y+.91*sin(q.x+.84*tide));
   float ray=pow(.5+.5*cos(46.*(p.x+.4*p.y)+.82*sin(tide*.55+p.x*17.)),6.);
   float caustic=1.-smoothstep(.024,.25,abs(lace));
   if(piece==2.){
     outgoingLight=mix(vec3(.008,.068,.23),vec3(.015,.714,.81),smoothstep(.43,.913,p.y));
     outgoingLight+=vec3(.074,.31,.34)*ray*smoothstep(.47,.92,p.y);
   }else if(piece>=10.){
     outgoingLight=vColor.rgb*(.83+.51*max(normal.y,0.))+.35*outgoingLight;
   }else{
     outgoingLight=.43*outgoingLight+vColor.rgb*(.55+.36*uEvening.y);
     outgoingLight+=vec3(.21,.34,.27)*(ray*.52+caustic*.74)*max(.15,normal.y);
   }
 }else if(vSurf==14.){
   outgoingLight=.44*outgoingLight+vec3(.51,.182,.025);
 }
 `,
    `
 if(piece==4.||piece==5.){
   float sway=piece==4.?.015*smoothstep(.49,.76,position.y):.003;
   transformed.x+=sway*sin(tide*1.83+position.y*19.+position.z*24.);
 }else if(piece>=10.){
   float i=piece-10.;
   float a=.54*tide+i*2.51327;
   float turn=tanh(7.*cos(a));
   float side=sqrt(max(0.,1.-turn*turn));
   float tail=smoothstep(.012,.074,-position.x);
   transformed.z+=tail*.012*sin(tide*11.+i);
   transformed.xz=mat2(turn,-side,side,turn)*transformed.xz;
   transformed+=vec3(.262*sin(a),.641+.041*i+.012*sin(a*2.+i),.088+.027*cos(a+i));
 }
 `,
  );
  const scene = new THREE.Mesh(reef(), mat);
  const swimmers = new THREE.Mesh(school(fish.children), mat);
  let count = fish.children.length;
  const pane = glass(tide);
  const glow = glowSprite(0x29dfff, 1);
  glow.position.set(0, 0.54, 0.244);
  glow.scale.set(1.32, 0.78, 1);
  glow.renderOrder = 3;
  scene.receiveShadow = true;
  for (const o of [...group.children]) {
    if (o === fish || o === bubbles) continue;
    group.remove(o);
    o.geometry.dispose();
    if (o.material !== frame) o.material.dispose();
  }
  fish.visible = false;
  group.add(scene, swimmers, pane, glow);
  for (const o of [scene, swimmers, pane]) {
    o.userData.what = "hotspot";
    o.userData.id = "aquarium";
  }
  return (t, night) => {
    tide.value = t;
    glow.material.opacity = 0.22 * night;
    if (fish.children.length !== count) {
      const next = school(fish.children);
      swimmers.geometry.dispose();
      swimmers.geometry = next;
      count = fish.children.length;
    }
  };
}
