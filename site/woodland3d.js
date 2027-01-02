import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { loadModels } from "./models3d.js?v=99";
import { fieldShader, bindField } from "./meadow3d.js?v=99";

function leaves(toon, map, sprigs, time, cover) {
  const mat = toon(0xffffff, { map, vertexColors: true, alphaTest: 0.45 });
  mat.customProgramCacheKey = () => "woodland";
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = time;
    sh.uniforms.uSprigs = { value: sprigs };
    sh.uniforms.uSnow = cover;
    bindField(sh);
    sh.vertexShader =
      "attribute float exposure; uniform float uSnow; uniform float uWind; varying float vCover;\n" +
      sh.vertexShader.replace(
        "#include <begin_vertex>",
        `
    #include <begin_vertex>
    vCover=exposure;
    if(exposure>=0.){
      if(exposure>1.5 && uSnow>0.){
        // Keep a readable band of foliage when looking down onto the canopy.
        float overhead=smoothstep(.10,.69,viewMatrix[1].z);
        vCover-=.23*overhead;
        float drift=smoothstep(.08,.39,vCover-2.)*uSnow;
        // The opaque lobe fills the gaps while its outer shoots bend under the snow.
        float core=step(.5,uv.x)*step(.5,uv.y);
        float roll=sin(position.x*14.+position.z*7.)*sin(position.z*16.-position.y*11.);
        float lip=1.-smoothstep(.40,.79,vCover-2.);
        vCover+=.048*roll-.042*(1.-core)*lip;
        transformed+=normal*(mix(-.011,.023+.032*lip,core)+.010*roll)*drift;
        transformed.y+=drift*(.023+.011*roll-.018*lip);
      }
      vec3 p=(modelMatrix*vec4(position,1.)).xyz;
      float sway=sin(uWind*1.34+p.x*1.21+p.z)*.012+sin(uWind*2.27+p.y*4.3+p.x*2.3)*.005;
      transformed.xz+=vec2(sway,sway*.46);
    }`,
      );
    sh.fragmentShader =
      "varying float vCover; uniform float uSnow; uniform sampler2D uSprigs;\n" +
      sh.fragmentShader
        .replace("#include <common>", "#include <common>\n" + fieldShader)
        .replace(
          "#include <map_fragment>",
          `
      bool broad=vCover>1.5;
      vec4 ink=broad?texture2D(uSprigs,vMapUv):texture2D(map,vMapUv);
      float cap=broad?smoothstep(.155,.385,vCover-2.):smoothstep(.16,.49,vCover);
      float powder=cap*uSnow;
      diffuseColor.a*=ink.a*(1.+.34*powder);
    `,
        )
        .replace(
          "#include <alphatest_fragment>",
          `
      #include <alphatest_fragment>
      float wash=ink.r*1.52;
      diffuseColor.rgb *= wash;
      if(broad) {
        float tip=clamp(wash-1.,-.5,.5);
        diffuseColor.rgb*=vec3(1.+tip*.85,1.+tip*.28,1.-tip*.28);
      }
      float crest=broad?smoothstep(.29,.88,vCover-2.):smoothstep(.17,.95,vCover);
      vec3 shade=broad?vec3(.41,.58,.78):vec3(.51,.64,.79);
      vec3 ice=mix(shade,vec3(.97,.99,1.),crest);
      diffuseColor.rgb=mix(diffuseColor.rgb,ice*(.948+.052*wash),powder);
    `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
      vec3 n=normal*mat3(viewMatrix);
      float moon=uEvening.y;
      if(vCover>=0.){
        outgoingLight+=vec3(.002,.012,.013)*(1.-.79*moon)*wash;
        float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.);
        outgoingLight+=vec3(.018,.058,.104)*rim*(.5+.5*n.y)*moon;
        outgoingLight+=diffuseColor.rgb*(vec3(.066,.125,.186)*(1.-.91*moon)+moon*vec3(.004,.009,.038));
        if(broad){
          float sun=smoothstep(-.2,.8,dot(n,vec3(-.71,.63,.31)));
          outgoingLight+=vec3(.3,.22,.034)*rim*sun*(1.-moon)*wash*(1.-powder);
        }
      }
      else outgoingLight+=diffuseColor.rgb*vec3(.14,.09,.06)*(1.-.85*moon);
      if(uEvening.x+moon>0.){
        vec3 pos=cameraPosition-vViewPosition*mat3(viewMatrix);
        float warm=lamplight(pos);
        outgoingLight+=vec3(1.,.4,.096)*(.25*uEvening.x+moon)*warm*(.15+diffuseColor.rgb);
      }
      #include <opaque_fragment>`,
        );
  };
  return mat;
}

const vector = () => new THREE.Vector3();

// Expand each quantized model into island space once. Each index span owns
// its colour pass, a shorter distant range and a solid shadow range.
function makeBatch(entries, mat, quality) {
  let count = 0,
    total = 0,
    cores = 0;
  for (const { src } of entries) {
    count += src.geometry.attributes.position.count;
    total += src.geometry.index.count;
    cores += src.userData.core;
  }
  const g = new THREE.BufferGeometry();
  const attr = (name, size) => {
    const a = new THREE.BufferAttribute(new Float32Array(size * count), size);
    g.setAttribute(name, a);
    return a;
  };
  const pos = attr("position", 3),
    norm = attr("normal", 3),
    uv = attr("uv", 2),
    color = attr("color", 3),
    exp = attr("exposure", 1);
  const p = vector(),
    n = vector(),
    c = new THREE.Color();
  const Index = count > 65535 ? Uint32Array : Uint16Array;
  const order = new Index(total + cores);
  const spans = [];
  const bounds = new THREE.Box3();
  let offset = 0,
    end = total;
  for (const { src, transform, tint, scale, decorated = true } of entries) {
    const a = src.geometry.attributes;
    // Follow each lobe's slope. A small height bias keeps the low skirt green.
    const pine = src.name === "pine";
    const mid = { bush: 0.223, tree_peach: 1.51 }[src.name] ?? 1.2;
    const baseSnow = src.name === "bush" ? -0.09 : src.name === "tree_peach" ? 0.16 : 0.095;
    const height = 0.07 / (src.name === "bush" ? 0.43 : src.name === "tree_peach" ? 1 : 0.76);
    const shift = Math.sin(3.7 * transform.elements[12] + 0.9 * transform.elements[14]);
    const m = transform.clone().multiply(src.matrix).scale(scale);
    const normalMatrix = new THREE.Matrix3().getNormalMatrix(m);
    const box = new THREE.Box3();
    // Read the interleaved, normalized integers written by woodland.py.
    const xyz = a.position.array, normals = a.normal.array, rgba = a.color.array, tex = a.uv.array;
    for (let i = 0; i < a.position.count; i++) {
      const j = offset + i;
      const h = i * 10, b = i * 20;
      p.set(xyz[h], xyz[h + 1], xyz[h + 2]).multiplyScalar(1 / 32767).applyMatrix4(m);
      box.expandByPoint(p);
      n.set(normals[b + 8], normals[b + 9], normals[b + 10]).applyNormalMatrix(normalMatrix);
      pos.setXYZ(j, p.x, p.y, p.z);
      norm.setXYZ(j, n.x, n.y, n.z);
      uv.setXY(j, tex[h + 8] / 65535, tex[h + 9] / 65535);
      c.setRGB(rgba[b + 12] / 255, rgba[b + 13] / 255, rgba[b + 14] / 255);
      const k = rgba[b + 15] / 255;
      const frost = baseSnow + (xyz[h + 1] / 10922 - mid) * height + 0.8 * normals[b + 9] / 127;
      exp.setX(j, k === 0 ? -1 : pine ? k : 2 + Math.max(0, frost));
      if (k && !tint) {
        c.r *= 1 + 0.357 * shift;
        c.g *= 1 + 0.065 * shift;
        c.b *= 1 - 0.33 * shift;
      }
      if (k && tint) {
        const value = c.g;
        c.copy(tint).multiplyScalar(0.32 + value);
      }
      color.setXYZ(j, c.r, c.g, c.b);
    }
    bounds.union(box);
    const indices = new Index(src.geometry.index.count);
    for (let i = 0; i < indices.length; i++) indices[i] = offset + src.geometry.index.array[i];
    const { core, detail } = src.userData;
    order.set(indices.subarray(0, core), end);
    end += core;
    offset += a.position.count;
    const base = indices.subarray(0, indices.length - detail);
    spans.push({
      indices: decorated ? indices : base,
      base,
      box: box.expandByScalar(0.034),
      center: box.getCenter(vector()),
    });
  }
  const index = new THREE.BufferAttribute(order, 1).setUsage(THREE.DynamicDrawUsage);
  g.setIndex(index);
  g.boundingSphere = bounds.getBoundingSphere(new THREE.Sphere());
  const mesh = new THREE.Mesh(g, mat);
  mesh.name = "Woodland";
  mesh.receiveShadow = mesh.castShadow = true;
  // The trunk and opaque centres cast even when cropped out of the camera.
  let length = 0;
  mesh.onBeforeShadow = () => g.setDrawRange(total, cores);
  mesh.onAfterShadow = () => g.setDrawRange(0, length);
  const frustum = new THREE.Frustum(),
    vp = new THREE.Matrix4(),
    eye = vector();
  mesh.onBeforeRender = (renderer, scene, camera) => {
    vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(mesh.matrixWorld);
    frustum.setFromProjectionMatrix(vp);
    eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(vp.copy(mesh.matrixWorld).invert());
    let dirty = false;
    for (const span of spans) {
      const next = !frustum.intersectsBox(span.box)
        ? null
        : eye.distanceTo(span.center) < 16 - 2.4 * quality()
          ? span.indices
          : span.base;
      if (next !== span.active) dirty = true;
      span.active = next;
    }
    if (!dirty) return;
    length = 0;
    for (const { active } of spans)
      if (active) {
        order.set(active, length);
        length += active.length;
      }
    index.clearUpdateRanges();
    if (length) {
      index.addUpdateRange(0, length);
      index.needsUpdate = true;
    }
    g.setDrawRange(0, length);
  };
  return mesh;
}

export async function plantTrees({ W, tree, peaches, old, models, season, toon, renderer, quality, scene, camera }) {
  const [{ woodland: library }, map, sprigs] = await Promise.all([
    loadModels(["woodland"], "?v=99"),
    new THREE.TextureLoader().loadAsync("models/canopy.webp?v=99"),
    new THREE.TextureLoader().loadAsync("models/sprigs.webp?v=99"),
  ]);
  sprigs.flipY = false;
  map.flipY = false;
  const time = { value: 0 };
  const mat = leaves(toon, map, sprigs, time, W.snowU);
  const names = ["tree_a", "tree_b", "tree_c", "pine", "bush_a", "bush_b", "sk2_azalea"];
  const identity = new THREE.Matrix4();
  const unit = new THREE.Vector3(1, 1, 1);
  W.env.updateWorldMatrix(true, false);
  const inv = W.env.matrixWorld.clone().invert();
  const featured = new Set();
  const entries = W.trees.map((t) => {
    const obj = t.isMesh ? t : t.children[0];
    let name = names.find((n) => models[n] === obj.geometry),
      scale = unit,
      tint;
    if (!name) {
      if (t.userData.clusters) {
        name = "tree_a";
        tint = new THREE.Color(t.userData.clusters[0][2][1]);
      } else name = "pine";
    }
    if (name === "sk2_azalea") {
      name = "bush";
      scale = new THREE.Vector3(2.35, 3.08, 3.19);
    }
    if (name === "bush_b") scale = new THREE.Vector3(0.84, 1, 0.95);
    const src = library[name.startsWith("bush") ? "bush" : name];
    const root = name.startsWith("bush") ? obj : t;
    root.updateWorldMatrix(true, false);
    const transform = inv.clone().multiply(root.matrixWorld);
    const special = (name === "tree_b" && t.position.x < 0) || (name === "tree_c" && t.position.z > -3);
    const decorated = name === "pine" || (special && !featured.has(name));
    if (special) featured.add(name);
    return { src, scale, transform, tint, decorated };
  });
  const batch = makeBatch(entries, mat, quality);
  const seasonal = { spring: 0xffa3c4, autumn: 0xff962e }[season];
  const crown = makeBatch(
    [
      {
        src: library.tree_peach,
        transform: identity,
        scale: unit,
        tint: seasonal && new THREE.Color(seasonal),
      },
    ],
    mat,
    quality,
  );
  crown.userData.what = "tree";
  await renderer.compileAsync(crown, camera, scene);
  placeFruit(peaches, crown);
  batch.raycast = () => {};
  for (const obj of [...W.trees, ...old, W.foliage.mesh]) obj.visible = false;
  W.env.add(batch);
  tree.add(crown);
  return time;
}

function placeFruit(peaches, crown) {
  const ray = new THREE.Raycaster(),
    center = new THREE.Vector3(0, 1.45, 0);
  const positions = [
    [0.597, 1.07, 0.54],
    [-0.56, 1.135, 0.56],
    [0.02, 1.464, 0.79],
    [-0.263, 2.04, 0.53],
  ];
  const peach = fruitGeometry(peaches[0].geometry);
  for (const [i, fruit] of peaches.entries()) {
    fruit.position.fromArray(positions[i]);
    const dir = fruit.position.clone().sub(center).normalize();
    ray.set(new THREE.Vector3(fruit.position.x, fruit.position.y, 3), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObject(crown)[0];
    if (hit)
      fruit.position
        .copy(hit.point)
        .addScaledVector(dir, 0.012)
        .add(new THREE.Vector3(0, 0, i === 2 ? 0.08 : 0.067));
    fruit.geometry = peach;
    fruit.rotation.y = i % 2 ? -0.33 : 0.31;
    fruit.rotation.z = i % 2 ? -0.217 : 0.204;
    fruit.material.color.set(0xffffff);
    fruit.material.vertexColors = true;
    fruit.material.needsUpdate = true;
  }
}

// Roll the shoulders into a cleft and tuck a new leaf into the stem.
function fruitGeometry(source) {
  const g = source.clone();
  const a = g.attributes.position;
  const colors = new Float32Array(a.count * 3);
  const blush = new THREE.Color(0xff4260),
    gold = new THREE.Color(0xffe2ac);
  for (let j = 0; j < a.count; j++) {
    const v = a.getY(j) / 0.08;
    const d = a.getX(j) / 0.08 + 0.11 * v;
    const crease = Math.exp(-29 * d * d);
    a.setY(j, a.getY(j) * (1.04 - 0.245 * crease * Math.max(0, v)));
    a.setZ(j, a.getZ(j) * (1 - 0.19 * crease));
    gold
      .clone()
      .lerp(blush, 0.6 - 0.39 * v + 0.16 * d)
      .multiplyScalar(1 - 0.21 * crease)
      .toArray(colors, j * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  const leaf = new THREE.SphereGeometry(1, 8, 5);
  const b = leaf.attributes.position;
  const spring = new THREE.Color(0xdafa62),
    stem = new THREE.Color(0x42842e);
  const ink = new Float32Array(b.count * 3);
  for (let j = 0; j < b.count; j++) {
    const t = 0.5 + 0.5 * b.getY(j);
    b.setXYZ(
      j,
      -0.098 * t,
      0.063 + 0.015 * t + 0.034 * Math.sin(2.9 * t) + b.getZ(j) * 0.013,
      0.02 + 0.038 * t - 0.029 * b.getX(j),
    );
    stem
      .clone()
      .lerp(spring, t * 0.86)
      .toArray(ink, j * 3);
  }
  leaf.computeVertexNormals();
  leaf.setAttribute("color", new THREE.BufferAttribute(ink, 3));
  return mergeGeometries([g, leaf]);
}
