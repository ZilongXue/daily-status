import * as THREE from "three";
import { illuminate, evening } from "./paint3d.js?v=89";

const clamp = (x) => Math.max(0, Math.min(1, x));
function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
function inBed(x, z, b, extra = 0) {
  const c = Math.cos(b.rot),
    s = Math.sin(b.rot);
  return (
    Math.abs(c * (x - b.x) - s * (z - b.z)) < b.w / 2 + extra &&
    Math.abs(s * (x - b.x) + c * (z - b.z)) < b.d / 2 + extra
  );
}

// Ground and vegetation share a single local texture, in metres. Only
// static footprints go here. Player contact and the wind stay in shaders.
function fieldMap({ contacts, halos, canopyList, rng, noise }) {
  const n = 768,
    k = n / 16,
    data = new Uint8Array(n * n * 4);
  function stamp(channel, x, z, w, h, strength, core = 0.12) {
    const a = (x + 8) * k - 0.5,
      b = (z + 8) * k - 0.5;
    w *= k;
    h *= k;
    for (let j = Math.max(0, Math.ceil(b - h)); j <= Math.min(n - 1, b + h); j++)
      for (let i = Math.max(0, Math.ceil(a - w)); i <= Math.min(n - 1, a + w); i++) {
        const dx = (i - a) / w,
          dz = (j - b) / h;
        const v = strength * smooth(1, core, Math.sqrt(dx * dx + dz * dz));
        const m = (j * n + i) * 4 + channel;
        data[m] = Math.round(v < 0 ? data[m] * (1 + v) : Math.max(data[m], 255 * v));
      }
  }
  // Red = occlusion, green = dappled shade, blue = warm spill, alpha = turf hue.
  for (let j = 0; j < n; j += 3)
    for (let i = 0; i < n; i += 3) {
      const x = i / k - 8,
        z = j / k - 8;
      const v =
        255 *
        clamp(
          0.56 + 0.49 * noise(x * 0.83, z * 0.83) + 0.25 * noise(x * 2.4 + 13, z * 2.4) + 0.16 * noise(x * 5, z * 5),
        );
      for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) data[4 * ((j + a) * n + i + b) + 3] = v;
    }
  const ao = (x, z, r, h = r, strength = 0.77, core = 0.33) => stamp(0, x, z, r, h, strength, core);
  for (const { x, z, radius: r } of contacts) ao(x, z, r * 1.27, r * 1.05);
  for (const { x, z } of halos) {
    stamp(2, x, z, 1.56, 1.45, 0.79);
    stamp(2, x, z, 0.84, 0.79, 1, 0.17);
  }
  for (const [x, z, rx, rz] of [
    [-0.1, -4.82, 2.32, 1.87],
    [-3.93, -1.15, 1.95, 1.54],
    [3.75, 2.85, 1.33, 0.87],
    [2, 2.25, 1, 0.72],
    [-4.25, 1.2, 1.1, 0.84],
    [-2.15, 2.3, 1.55, 0.82],
  ])
    ao(x, z, rx, rz, 0.81, 0.62);
  const rnd = rng(93);
  for (const { x, z, r } of [
    ...canopyList,
    { x: -1.51, z: 3.29, r: 1.22 },
    { x: 3.1, z: 3.38, r: 1.15 },
    { x: -4.1, z: 0.4, r: 1.19 },
  ]) {
    stamp(1, x, z, r * 1.28, r, 0.86, 0.28);
    for (let j = 0; j < 58; j++) {
      const a = j * 2.4,
        d = r * (0.44 + rnd() * 0.69);
      const u = x + d * 1.19 * Math.cos(a),
        v = z + d * Math.sin(a);
      stamp(1, u, v, 0.18 + 0.38 * rnd(), 0.23 + 0.18 * rnd(), 0.78, 0.21);
      for (let i = 0; i < 8; i++)
        stamp(
          1,
          u + rnd() - 0.5,
          v + rnd() * 0.8 - 0.4,
          0.096 + rnd() * 0.13,
          0.062 + rnd() * 0.08,
          i < 5 ? 0.63 : -0.75,
          0.24,
        );
    }
  }
  const t = new THREE.DataTexture(data, n, n);
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return { ao, t };
}

const head = `
uniform sampler2D uGarden;
uniform vec2 uHour;
uniform vec3 uFoot;
uniform float uTime;
vec2 fieldUV(vec2 xz){return .5+xz*.0625;}
vec3 gardenTurf(float x){return mix(vec3(.026,.212,.101),vec3(.37,.658,.042),x);}
vec3 gardenLight(vec3 p,vec3 color,vec3 base,float ground){
  vec2 uv=fieldUV(p.xz);
  vec4 field=texture2D(uGarden,uv+.0021*vec2(sin(uTime+p.z*3.),cos(.7*uTime+p.x*4.)));
  float night=uHour.y,dusk=uHour.x;
  float shade=field.g*ground;
  color*=mix(vec3(1.),vec3(.18,.403,.69),shade);
  color+=shade*vec3(.012,.027,.039)*(1.-.74*night);
  color*=1.+dusk*vec3(-.046,.145,.14);
  float warmth=field.b*(night+dusk*.204)*(1.-.8*smoothstep(1.35,2.62,p.y));
  color+=vec3(1.,.416,.105)*warmth*(.032+base*.39+color*.52);
  vec3 foot=(p-uFoot)*vec3(1.,1.,1.17);
  color*=1.-.78*(1.-smoothstep(.013,.236,dot(foot,foot)));
  float haze=.118*smoothstep(10.6,20.,distance(cameraPosition,p));
  vec3 air=mix(vec3(.32,.49,.68),vec3(.61,.34,.32),dusk);
  return mix(color,mix(air,vec3(.081,.105,.247),night),haze);
}
`;

const floorShader = `
  vec3 p=vGarden;
  vec3 n=normalize(vNormal*mat3(viewMatrix));
  vec2 uv=p.xz;
  vec4 field=texture2D(uGarden,fieldUV(uv));
  vec4 grass=texture(uPaint,vec3(uv*.92,11.));
  vec4 dirt=texture(uPaint,vec3(uv*1.38,10.));
  vec4 moss=texture(uPaint,vec3(uv*1.4,9.));
  float irregular=.32*(grass.r-.5)+.093*(moss.r-.5);
  float trail=1.-smoothstep(.195,.3,vGardenBed.x+irregular);
  float gravel=vGardenBed.w;
  vec3 earth=mix(vec3(.442,.221,.085),vec3(.917,.641,.319),smoothstep(.16,.84,trail));
  earth*=.48+dirt.r*1.09;
  vec3 lawn=gardenTurf(field.a)*(.29+1.47*grass.r);
  float velvet=vGardenBed.z;
  lawn=mix(lawn,vec3(.171,.411,.046)*moss.r*2.,velvet);
  vec3 base=mix(lawn,earth,trail);
  float strand=vGardenBed.y;
  float ripple=sin(40.*p.z+3.*sin(4.*p.x)+dirt.r*4.);
  float damp=1.-smoothstep(-.815,-.586,p.y+.2*irregular);
  vec3 sand=vec3(.957,.724,.419)*(.56+.91*dirt.r+.055*ripple);
  base=mix(base,sand*.899*mix(vec3(1.),vec3(.62,.66,.75),damp),strand);
  float rake=sin(p.z*89.+.57*dirt.r)*(1.-smoothstep(.02,.07,fwidth(p.z)));
  base=mix(base,vec3(.816,.727,.582)*(.58+.83*dirt.r+.11*rake),gravel);
  vec2 bump=mix(grass.gb,dirt.gb,max(trail,max(gravel,strand)))-.502;
  bump.y+=gravel*.18*rake;
  float wall=1.-smoothstep(.46,.77,n.y);
  base=mix(base,diffuseColor.rgb*(.35+1.27*moss.r),max(wall*(1.-strand),vRiver));
  diffuseColor.rgb=base*(1.-.86*field.r);
  normal=normalize(normal+mat3(viewMatrix)*vec3(bump.x,0.,bump.y)*1.36);
`;

function install(material, key, uniforms, compile) {
  const previous = material.onBeforeCompile;
  material.userData.auto = true; // opt out of the generic island color heuristic
  material.customProgramCacheKey = () => "sakura-" + key;
  material.onBeforeCompile = (sh, r) => {
    previous.call(material, sh, r);
    Object.assign(sh.uniforms, uniforms);
    sh.fragmentShader = head + sh.fragmentShader;
    compile(sh);
  };
}
function gardenPosition(sh, attrs = "", write = "") {
  sh.vertexShader =
    "varying vec3 vGarden;\n" +
    attrs +
    sh.vertexShader.replace(
      "#include <project_vertex>",
      `
    #include <project_vertex>
    vec4 gardenP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      gardenP=instanceMatrix*gardenP;
    #endif
    vGarden=(modelMatrix*gardenP).xyz;
    ${write}`,
    );
  sh.fragmentShader = "varying vec3 vGarden;\n" + sh.fragmentShader;
}
function terrainMaterial({ T, terrain, beach, pondSD, toon }, uniforms) {
  const p = terrain.geometry.attributes.position,
    bed = [],
    river = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const d = Math.min(0.65, ...T.pathLines.map((f) => f(x, z).d), T.tor(x, z).d - 0.36);
    const water = Math.min(pondSD(x, z), T.stream(x, z).d - 0.31);
    bed.push(
      d,
      beach(x, z) * smooth(-0.08, -0.465, y),
      Math.max(smooth(0.39, 0, water), smooth(2.1, 1, Math.hypot(x + 3.93, z + 1.43))),
      smooth(1.59, 1.65, y) * smooth(1, 0.87, Math.hypot((x + 0.1) / 2.63, (z + 4.6) / 1.54)),
    );
    river.push(smooth(0.035, -0.045, water));
  }
  terrain.geometry.setAttribute("bed", new THREE.Float32BufferAttribute(bed, 4));
  terrain.geometry.setAttribute("river", new THREE.Float32BufferAttribute(river, 1));
  terrain.material = toon(0xffffff, { vertexColors: true });
  // Use the shared tile array directly. The lawn has no coat or metal.
  terrain.material.onBeforeCompile = () => {};
  install(terrain.material, "terrain", uniforms, (sh) => {
    gardenPosition(
      sh,
      "attribute vec4 bed; attribute float river; varying vec4 vGardenBed; varying float vRiver;\n",
      "vGardenBed=bed; vRiver=river;",
    );
    illuminate(sh);
    sh.fragmentShader =
      "varying vec4 vGardenBed; varying float vRiver;\n" +
      sh.fragmentShader
        .replace("#include <lights_toon_fragment>", floorShader + "\n#include <lights_toon_fragment>")
        .replace(
          "#include <opaque_fragment>",
          `
      outgoingLight=gardenLight(p,outgoingLight,diffuseColor.rgb,1.);
      #include <opaque_fragment>`,
        );
  });
}

export function garden(ctx) {
  const { root, U } = ctx;
  const field = fieldMap(ctx);
  const uniforms = {
    uGarden: { value: field.t },
    uFoot: { value: new THREE.Vector3(50, 0, 50) },
    uHour: evening,
    uTime: U.water.uT,
    uGrowth: { value: 1 },
  };
  terrainMaterial(ctx, uniforms);
  const grass = lawn(ctx, uniforms, field);
  const bloom = flowers(ctx, uniforms, field);
  objects(ctx, uniforms);
  const lightActors = actors(root, uniforms);
  const rack = root.getObjectByName("sk-ema");
  const wood = rack.material;
  const faded = wood.clone();
  faded.onBeforeCompile = wood.onBeforeCompile;
  faded.customProgramCacheKey = wood.customProgramCacheKey;
  faded.transparent = true;
  faded.depthWrite = false;
  rack.geometry.computeBoundingBox();
  const center = rack.geometry.boundingBox.getCenter(new THREE.Vector3());
  center.y = rack.geometry.boundingBox.max.y - 0.16;
  const delta = new THREE.Vector3(),
    view = new THREE.Vector3();
  return {
    follow(pos) {
      if (pos) uniforms.uFoot.value.copy(Array.isArray(pos) ? pos[0] : pos);
    },
    quality: grass.quality,
    render(r, scene, camera) {
      lightActors();
      const foot = uniforms.uFoot.value;
      uniforms.uGrowth.value = smooth(16, 12, camera.position.distanceTo(foot));
      bloom.visible = uniforms.uGrowth.value > 0;
      grass.draw(camera, bloom.visible);
      // As with the cherry canopy, fade the ema stand only while it
      // crosses the line from the camera to the player's face.
      delta.subVectors(center, foot);
      delta.y -= 0.61;
      view.subVectors(camera.position, foot);
      view.y -= 0.61;
      view.normalize();
      const along = delta.dot(view);
      delta.addScaledVector(view, -along);
      const cover =
        smooth(0.04, 0.37, along) *
        smooth(0.99, 0.58, Math.abs(delta.x)) *
        smooth(0.78, 0.42, Math.hypot(delta.y, delta.z));
      faded.opacity = 1 - 0.91 * cover;
      rack.material = cover > 0 ? faded : wood;
    },
  };
}

// Nine static patches. All distances share a prefix of the same fan. Neither
// moving the camera nor changing the quality requires instance uploads.
function lawn({ T, mat, zen, beach, root, rng, noise, toon }, uniforms, field) {
  const rnd = rng(498),
    roots = Array.from({ length: 9 }, () => []);
  for (let z0 = -6.5; z0 < 5.5; z0 += 0.106)
    for (let x0 = -6.3; x0 < 6.3; x0 += 0.106) {
      const x = x0 + 0.104 * rnd(),
        z = z0 + 0.104 * rnd(),
        y = T.heightAt(x, z);
      if (
        y < -0.47 ||
        T.waterAt(x, z) ||
        inBed(x, z, mat, 0.035) ||
        inBed(x, z, zen, 0.045) ||
        Math.abs(T.heightAt(x + 0.06, z) - y) > 0.045 ||
        Math.abs(T.heightAt(x, z + 0.06) - y) > 0.045 ||
        (y > 1.57 && Math.hypot((x + 0.1) / 2.58, (z + 4.63) / 1.51) < 0.95) ||
        (z < 0.01 && z > -2.55 && Math.abs(x + 3.94) < 1.41) ||
        (Math.abs(x - 3.74) < 0.94 && Math.abs(z - 2.82) < 0.6) ||
        (Math.abs(x + 2.15) < 1.05 && Math.abs(z - 2.3) < 0.57)
      )
        continue;
      const edge = Math.min(...T.pathLines.map((f) => f(x, z).d), T.tor(x, z).d - 0.358);
      const cut = smooth(0.177, 0.36, edge + 0.034 * noise(x * 7, z * 7)) * (1 - beach(x, z) * smooth(-0.1, -0.294, y));
      if (cut < 0.14) continue;
      const h = cut * (0.92 + 0.52 * noise(x * 1.41, z * 1.41) + rnd() * 0.36);
      const tile = Math.floor((x + 6.4) / 4.3) + 3 * Math.floor((z + 6.5) / 4.17);
      roots[tile].push(x, y - 0.017, z, h);
      field.ao(x, z, 0.126, 0.1, 0.32 * h, 0.07);
    }
  const ranges = new THREE.Vector3();
  const m = toon(0xffffff, { side: THREE.DoubleSide });
  install(m, "grass", { ...uniforms, uCut: { value: ranges } }, (sh) => {
    sh.vertexShader =
      head +
      `
      attribute vec4 root;
      attribute vec3 wing;
      uniform vec3 uCut; uniform float uGrowth;
      varying vec3 vTint,vBed;
    ` +
      sh.vertexShader.replace("#include <beginnormal_vertex>", "vec3 objectNormal=vec3(0.,1.,0.);").replace(
        "#include <begin_vertex>",
        `
        vec4 f=texture2D(uGarden,fieldUV(root.xz));
        float d=distance(cameraPosition,root.xyz);
        vec3 fade=smoothstep(uCut-vec3(2.5,2.9,3.2),uCut,vec3(d));
        float keep=uGrowth*(1.-(wing.z<2.?fade.z:wing.z<4.?fade.y:fade.x));
        vec3 transformed=position;
        transformed.xz+=wing.xy*((1.+.53*fade.x+.48*fade.y)*keep-1.);
        float a=dot(root.xz,vec2(52.,77.));
        transformed.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*transformed.xz;
        float tip=position.y*7.8;
        transformed.y*=root.w*keep;
        transformed.x+=transformed.y*(.172*sin(1.56*uTime+root.x*2.+root.z*1.27)+.173);
        transformed+=root.xyz;
        vBed=transformed;
        vec3 green=gardenTurf(f.a);
        vTint=mix(green*.64*(1.-.89*f.r),green*vec3(1.49,1.22,.83)+vec3(.081,.052,.012),tip);
        vTint*=.97+.168*cos(a);
      `,
      );
    sh.fragmentShader =
      "varying vec3 vTint,vBed;\n" +
      sh.fragmentShader
        .replace("#include <color_fragment>", "diffuseColor.rgb=vTint;")
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n normal=normalize(vNormal);")
        .replace(
          "#include <opaque_fragment>",
          "outgoingLight=gardenLight(vBed,outgoingLight,vTint,1.);\n#include <opaque_fragment>",
        );
  });
  const p = [],
    wing = [];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      d = 0.072 * Math.sqrt(i / 9),
      x = d * Math.cos(a),
      z = d * Math.sin(a),
      w = 0.023 + rnd() * 0.017,
      dx = w * Math.sin(a + 0.25),
      dz = -w * Math.cos(a + 0.25);
    p.push(x - dx, 0, z - dz, x + dx, 0, z + dz, 1.77 * x, 0.079 + 0.066 * rnd(), 1.77 * z);
    wing.push(-dx, -dz, i, dx, dz, i, 0, 0, i);
  }
  const patches = roots.map((arr) => {
    const g = new THREE.InstancedBufferGeometry();
    g.instanceCount = arr.length / 4;
    g.setAttribute("root", new THREE.InstancedBufferAttribute(new Float32Array(arr), 4));
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute("wing", new THREE.Float32BufferAttribute(wing, 3));
    g.boundingBox = new THREE.Box3().setFromBufferAttribute(g.attributes.root).expandByScalar(0.33);
    g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    const mesh = new THREE.Mesh(g, m);
    mesh.raycast = () => {};
    mesh.name = "sakura-lawn";
    root.add(mesh);
    return mesh;
  });
  const clip = new THREE.Frustum(),
    matrix = new THREE.Matrix4();
  return {
    quality(q) {
      if (q >= 3) ranges.set(0, 0, 11.5);
      else if (q === 2) ranges.set(0, 9.8, 14.4);
      else ranges.set(11.4, 14.7, 17.9);
    },
    draw(camera, near) {
      clip.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      for (const patch of patches) {
        const g = patch.geometry,
          d = g.boundingBox.distanceToPoint(camera.position);
        patch.visible = near && d < ranges.z && clip.intersectsBox(g.boundingBox);
        if (patch.visible) g.setDrawRange(0, 3 * (d < ranges.x ? 9 : d < ranges.y ? 4 : 2));
      }
    },
  };
}

// The original baked batches include wood, stone, paint and foliage in
// the same draw. Pick tiles from the unlit palette, before applying shade.
const finish = `
  vec3 p=vGarden, n=normalize(vNormal*mat3(viewMatrix));
  vec3 base=diffuseColor.rgb;
  vec3 tint=sqrt(max(base,vec3(0.)));
  float high=max(tint.r,max(tint.g,tint.b));
  float sat=1.-min(tint.r,min(tint.g,tint.b))/max(high,.001);
  bool grass=tint.g>max(tint.r,tint.b);
  bool slate=tint.b>tint.r+.032 && tint.g<tint.b;
  bool rock=(sat<.262||slate) && !grass;
  bool red=tint.r>2.39*tint.g && tint.r>1.9*tint.b;
  bool gold=tint.g>tint.b*2.36 && tint.r>.64 && tint.g>.4 && tint.r>tint.g;
  bool deck=p.y<-.388 && p.z>4.4 && abs(p.x-.55)<.47;
  bool bridge=abs(p.x+2.15)<.99 && abs(p.z-2.3)<.77;
  bool horizontal=abs(n.y)>.69;
  bool stepStone=rock && horizontal && !slate && high>.61;
  bool paper=false;
  #ifndef USE_MAP
    paper=vGlow>.49;
  #endif
  float layer=paper?6.:grass?12.:slate?1.:rock?(stepStone?13.:8.):red?14.:gold?4.:0.;
  vec3 bump;
  vec3 dx=dFdx(p), dy=dFdy(p);
  vec4 texel=triPaint(p,n,dx,dy,layer,grass?1.09:rock?1.18:1.35,bump);
  pRough=texel.a;
  float value=texel.r*2.;
  if(paper) {
    value=.94+.26*(value-1.);
    pSheen=.06;
    bump*=.33;
    base*=vec3(1.14,.94,.73);
  } else if(slate) {
    value=.912+.61*(value-1.);
    base*=mix(vec3(.68,.87,1.24),vec3(.86,.84,.856),uHour.y);
    pRough=.506;
    pPolish=.32;
    bump*=.39;
  } else if(rock) {
    vec4 moss=textureGrad(uPaint,vec3((p.xz+vec2(.33,.57)*p.y)*1.22,9.),dx.xz,dy.xz);
    float cap=smoothstep(.35,.73,n.y+1.65*(moss.r-.49));
    float wet=1.-smoothstep(-.75,-.3,p.y);
    float lichen=(stepStone||high>.7||high<.31)?0.:cap;
    base*=mix(vec3(.49,.48,.62),vec3(1.17,1.09,.96),smoothstep(-.37,.84,n.y));
    base=mix(base,vec3(.113,.286,.029)*(.57+moss.r),lichen);
    value=.96+1.37*(value-1.);
    pRough=mix(.72,.29,wet);
    pWater=wet;
    base*=mix(vec3(1.),vec3(.41,.57,.67),wet);
    bump*=1.45;
  } else if(grass) {
    base*=mix(vec3(.49,.64,.89),vec3(1.17,1.15,.87),smoothstep(-.48,.81,n.y));
    pSheen=.093;
  } else if(red){
    pRough=.296;
    pPolish=.54;
    base*=vec3(1.17,.83,.69);
    value=.91+.75*(value-1.);
    bump*=.42;
  } else if(gold){
    pMetal=.72;
    pRough=.264;
    base=vec3(.999,.46,.053);
  } else {
    pRough=.51;
    if(!horizontal) {
      vec2 coord=vec2(p.y,p.x+p.z)*vec2(.68,1.48);
      vec4 bark=textureGrad(uPaint,vec3(coord,0.),vec2(dx.y,dx.x+dx.z),vec2(dy.y,dy.x+dy.z));
      value=.93+.57*(2.*bark.r-1.);
      bump*=.28;
    }
    if((deck||bridge)&&horizontal){
      vec2 uv=deck?p.xz:p.zx;
      vec4 oak=textureGrad(uPaint,vec3(uv*vec2(1.08,1.35),0.),dx.xz,dy.xz);
      value=.91+.81*(2.*oak.r-1.);
      if(deck){
        vec2 edge=vec2(abs(p.x-.55)-.299,mod(p.z-DECK_START,BOARD_WIDTH)-BOARD_HALF);
        float pin=1.-smoothstep(.012,.022,length(edge));
        float rolled=smoothstep(.049,.108,abs(edge.y));
        value*=1.+.21*rolled-.29*smoothstep(.092,.106,abs(edge.y));
        base=mix(base,vec3(.29,.132,.059),pin);
        pMetal=.78*pin;
        bump.z+=rolled*.38*sign(edge.y);
      }
    }
    base*=vec3(1.09,.929,.795);
  }
  vec2 local=mat2(.98007,.19867,-.19867,.98007)*(p.xz-vec2(-4.25,1.2));
  if(abs(local.x)<.751&&abs(local.y)<.551&&abs(p.y-.05)<.001){
    float d=min(length(local-vec2(-.38,-.12))-.25,min(length(local-vec2(.24,.2))-.1625,length(local-vec2(.5,-.26))-.1125));
    float grain=textureGrad(uPaint,vec3(local*2.4,10.),dx.xz*2.4,dy.xz*2.4).r;
    float phase=(d<.217?d:local.y+.04)*89.76+.5*grain;
    value=(.54+.8*grain+.156*sin(phase))*(.49+.51*smoothstep(-.06,.098,d));
    base=vec3(.916,.808,.636);
    bump.z=.21*cos(phase);
  }
  diffuseColor.rgb=base*max(.31,value);
  normal=normalize(normal+mat3(viewMatrix)*bump);
  finishPaint(diffuseColor.rgb);
`;
function objects({ skMat, root, pier, canopyMat }, uniforms) {
  const size = (pier.z1 - pier.z0 + 0.1) / Math.round((pier.z1 - pier.z0 + 0.1) / 0.24);
  const surfaces = finish
    .replace("DECK_START", (pier.z0 - 0.1).toFixed(5))
    .replace("BOARD_WIDTH", size.toFixed(5))
    .replace("BOARD_HALF", (size * 0.5).toFixed(5));
  for (const m of [skMat, root.getObjectByName("sk3_shrine")?.material]) {
    if (!m) continue;
    install(m, m === skMat ? "joinery" : "shrine", uniforms, (sh) => {
      gardenPosition(sh);
      illuminate(sh);
      sh.fragmentShader = sh.fragmentShader
        .replace("vColor.rgb * uGlow * vGlow", "vColor.rgb * uGlow * vGlow * vec3(1.,.475,.124)")
        .replace("#include <lights_toon_fragment>", surfaces + "\n#include <lights_toon_fragment>")
        .replace(
          "#include <opaque_fragment>",
          `
          outgoingLight=gardenLight(p,outgoingLight,diffuseColor.rgb,0.);
          #ifndef USE_MAP
            float lantern=smoothstep(.76,.99,vGlow);
            float pane=.66+.34*smoothstep(.23,.91,p.y);
            outgoingLight+=vec3(1.,.352,.045)*vGlow*(.06+(.59*lantern+.19)*uGlow)*pane;
          #endif
          outgoingLight+=vec3(.004,.006,.014);
          #include <opaque_fragment>`,
        );
    });
  }
  install(canopyMat, "cherry", uniforms, (sh) => {
    gardenPosition(sh);
    sh.fragmentShader = sh.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
      float up=(normal*mat3(viewMatrix)).y;
      outgoingLight*=mix(vec3(.89,.624,.76),vec3(1.11,1.01,1.04),smoothstep(-.5,.77,up));
      outgoingLight+=vec3(.24,.061,.096)*diffuseColor.rgb*(.26+uHour.y);
      #include <opaque_fragment>`,
    );
  });
}

function actors(root, uniforms) {
  const seen = new WeakSet();
  return () => {
    for (const o of root.parent.children) {
      if (seen.has(o)) continue;
      seen.add(o);
      if (!["islepuppet", "islenpc"].includes(o.userData.what)) continue;
      o.traverse((child) => {
        const m = child.material;
        if (!m?.isMeshToonMaterial || m.transparent || m.side === THREE.BackSide || seen.has(m)) return;
        seen.add(m);
        const key = m.customProgramCacheKey();
        install(m, "visitor" + key, uniforms, (sh) => {
          sh.fragmentShader = sh.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
            vec3 actorP=cameraPosition-vViewPosition*mat3(viewMatrix);
            float spill=texture2D(uGarden,fieldUV(actorP.xz)).b;
            float rim=1.-saturate(dot(normal,normalize(vViewPosition)));
            outgoingLight+=diffuseColor.rgb*(vec3(.136,.179,.084)*uHour.x+
              uHour.y*(vec3(.177,.146,.076)+vec3(.352,.177,.053)*spill));
            outgoingLight+=smoothstep(.56,.86,rim)*mix(vec3(.225,.19,.117),vec3(.264,.351,.49),uHour.y);
            #include <opaque_fragment>`,
          );
        });
      });
    }
  };
}

// Gathered petals, small cinquefoil and pale wildflowers. A single opaque
// draw, including folded petals carried on the pond and along the shore.
function flowers({ T, mat, zen, root, rng, toon, pondSD, seaY, reduced }, uniforms, field) {
  const rnd = rng(302),
    p = [],
    c = [],
    drift = [],
    idx = [],
    rgb = new THREE.Color();
  const vertex = (x, y, z, color, k, water = 0) => {
    p.push(x, y, z);
    rgb.setHex(color).multiplyScalar(k).toArray(c, c.length);
    drift.push(water);
    return drift.length - 1;
  };
  function petal(x, y, z, r, a, color, flower, water) {
    const dx = r * Math.cos(a),
      dz = r * Math.sin(a);
    const point = (u, v, g) => {
      const h = u * dz + v * dx;
      return vertex(
        x + u * dx - v * dz,
        y + (flower ? 0.35 * u * r - 0.54 * h : 0.18 * r * (1 + u)),
        z + h,
        color,
        g,
        water,
      );
    };
    const i = point(flower ? 0 : -0.92, 0, 0.61);
    point(0.49, -0.48, 0.92);
    point(1, -0.26, 1.14);
    point(0.91, 0.35, 1.03);
    point(0.42, 0.54, 0.88);
    idx.push(i, i + 1, i + 2, i, i + 2, i + 3, i, i + 3, i + 4);
  }
  const clusters = [
    [-0.42, 3.88],
    [1.36, 4.01],
    [-0.83, 2.89],
    [1.09, 2.98],
    [0.06, 0.76],
    [1.37, 1.01],
    [-1.13, 1.54],
    [-1.5, 3.44],
    [-3.84, 2.21],
    [-3.28, 0.37],
    [-4.83, 0.22],
    [-2.69, 1.36],
    [3.39, 1.69],
    [4.82, 3.46],
    [2.71, 3.85],
    [-2.47, -3.84],
    [1.7, -3.16],
    [3.01, -1.08],
    [-0.69, 3.42],
    [0.91, 2.64],
    [-0.53, 1.41],
    [1.66, 1.27],
    [-0.92, -0.6],
    [0.28, 1.89],
  ];
  for (const [k, [cx, cz]] of clusters.entries())
    for (let j = 0; j < 14; j++) {
      const a = 2.4 * j + k,
        d = 0.093 * Math.sqrt(j);
      const x = cx + d * Math.cos(a),
        z = cz + 0.73 * d * Math.sin(a),
        y = T.heightAt(x, z);
      if (y < -0.24 || T.waterAt(x, z) || inBed(x, z, mat, 0.04) || inBed(x, z, zen, 0.04) || T.tor(x, z).d < 0.65)
        continue;
      const r = 0.034 + 0.027 * rnd(),
        h = 0.084 + 0.077 * rnd(),
        col = j % 3 ? [0xffc32d, 0xfff8e9, 0xff8ea1, 0xfffbde][k % 4] : 0xfffada;
      for (let l = 0; l < 5; l++) petal(x, y + h, z, r, a + l * 1.25664, col, true, 0);
      const i = vertex(x, y + h + 0.021, z, 0xffcd28, 1);
      for (let l = 0; l < 6; l++) {
        const b = l * 1.0472,
          dz = r * 0.365 * Math.sin(b);
        vertex(x + r * 0.365 * Math.cos(b), y + h + 0.012 - 0.54 * dz, z + dz, 0xff950e, 1);
        idx.push(i, i + l + 1, i + ((l + 1) % 6) + 1);
      }
      const s = vertex(x - 0.009, y, z, 0x267644, 0.65);
      vertex(x + 0.009, y, z, 0x267644, 0.93);
      vertex(x, y + h, z, 0x9cc832, 1);
      idx.push(s, s + 1, s + 2);
      field.ao(x, z, 0.102, 0.078, 0.59, 0.08);
    }
  const scatter = (cx, cz, count, radius, water = false) => {
    for (let j = 0; j < count; j++) {
      const a = j * 2.4 + cx,
        d = rnd() ** 1.35 * radius,
        x = cx + d * Math.sin(a),
        z = cz + d * Math.cos(a);
      let y = T.heightAt(x, z) + 0.018;
      if (water) {
        if (pondSD(x, z) < -0.055) y = -0.085;
        else if (y < seaY) y = seaY + 0.014;
        else continue;
      } else {
        if (T.waterAt(x, z) || T.tor(x, z).d < 0.62 || y < seaY + 0.07 || inBed(x, z, zen)) continue;
        if (inBed(x, z, mat)) y = Math.max(y, 0.055);
      }
      const size = 0.019 + 0.028 * rnd();
      petal(x, y, z, size, rnd() * 6.28, [0xffa8c4, 0xffd6e1, 0xff749d, 0xffc3d9][j % 4], false, water ? 1 + rnd() : 0);
      if (!water) field.ao(x, z, 0.071, 0.049, 0.42, 0.08);
    }
  };
  for (const path of T.pathLines)
    for (let s = 0.17; s < path.L; s += 0.31 + 0.52 * rnd()) {
      const { x, z, tx, tz } = path.at(s),
        w = (rnd() < 0.5 ? 1 : -1) * 0.206;
      scatter(x + tz * w, z - tx * w, 12, 0.319);
    }
  for (const [x, z] of [
    [1.9, 1.88],
    [2.34, 2.77],
    [1.4, 2.39],
    [1.91, 0.91],
    [2.33, 0.41],
    [0.31, 4.33],
    [-0.12, 4.24],
    [-3.66, 0.29],
    [-4.46, 0.51],
  ])
    scatter(x, z, 41, 0.55);
  for (const [x, z] of [
    [-1.71, 0.22],
    [-0.66, 0.61],
    [-1.34, 0.76],
    [-0.49, 5.48],
    [-0.12, 6.51],
    [-0.46, 7.54],
    [1.49, 7.41],
    [1.9, 5.86],
    [2.89, 5.27],
    [-3.93, 5.02],
  ])
    scatter(x, z, 15, 0.454, true);
  // Extra petals on the breeze use the same static buffer. The CPU
  // continues to own the original falling, resting and picnic particles.
  if (!reduced)
    for (let i = 0; i < 85; i++) {
      const x = rnd() * 6 - 2.72,
        z = rnd() * 10.7 - 4.5;
      petal(x, Math.max(seaY, T.heightAt(x, z)), z, 0.024 + 0.023 * rnd(), rnd() * 6.28, 0xffa3bc, false, 3 + rnd());
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  g.setAttribute("drift", new THREE.Float32BufferAttribute(drift, 1));
  g.setIndex(idx);
  const m = toon(0xffffff, { side: THREE.DoubleSide, vertexColors: true });
  install(m, "petals", uniforms, (sh) => {
    sh.vertexShader =
      "uniform float uTime,uGrowth; attribute float drift; varying vec3 vBloom; varying float vDrift;\n" +
      sh.vertexShader.replace("#include <beginnormal_vertex>", "vec3 objectNormal=vec3(0.,1.,0.);").replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vDrift=drift;
        if(drift>2.){
          float cycle=fract(uTime*.095+drift);
          transformed.y+=2.49*(1.-cycle);
          transformed.xz+=vec2(.48*cycle+.16*sin(1.26*uTime+27.*drift),.17*cos(1.57*uTime+drift*19.));
        } else transformed.xz+=drift*vec2(.036*sin(uTime*.72+drift*6.),.022*cos(uTime*.62+drift*3.));
        transformed.y-=(1.-uGrowth)*.286;
        vBloom=transformed;`,
      );
    sh.fragmentShader =
      "varying vec3 vBloom; varying float vDrift;\n" +
      sh.fragmentShader
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n normal=normalize(vNormal);")
        .replace(
          "#include <opaque_fragment>",
          `
        if(vDrift>2.){
          float phase=fract(uTime*.095+vDrift);
          if(phase<.06||phase>.95) discard;
          outgoingLight+=vec3(.156,.045,.086);
        }
        outgoingLight=gardenLight(vBloom,outgoingLight,diffuseColor.rgb,.58);
        outgoingLight+=diffuseColor.rgb*vec3(.144,.046,.095)*uHour.y;
        #include <opaque_fragment>`,
        );
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.raycast = () => {};
  mesh.name = "fallen-sakura";
  root.add(mesh);
  return mesh;
}

export function stream(uniforms) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms,
    vertexShader: `varying vec2 vFlow; varying vec3 vP;
      void main(){vFlow=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 vFlow; varying vec3 vP;
      uniform float uNight,uT;
      void main(){
        float t=vFlow.y-.26*uT, x=vFlow.x;
        float w=sin(x*13.+sin(t*7.))*.51+.49*cos(17.*t+sin(x*33.));
        float rim=abs(x-.5)+.025*w;
        vec3 c=mix(vec3(.055,.537,.611),vec3(.308,.818,.845),.45+.29*w+.45*rim);
        c+=vec3(.27,.23,.21)*smoothstep(.72,1.,w);
        c=mix(c,vec3(.83,.988,.982),smoothstep(.37,.498,rim));
        float shadow=1.-smoothstep(.49,.93,abs(vP.z-2.3+.23*(vP.x+2.15)));
        c*=mix(vec3(1.),vec3(.43,.72,.8),shadow);
        c*=mix(vec3(1.),vec3(.38,.53,.79),uNight);
        gl_FragColor=vec4(c,.82);
      }`,
  });
}

// Only thin sprays between the player and the camera.
export const coverage = `
      if(coverage<1.){
        vec3 view=normalize(uFoot+vec3(0.,.53,0.)-cameraPosition);
        vec3 delta=vGarden-uFoot-vec3(0.,.53,0.);
        float inFront=smoothstep(.0,.72,-dot(view,delta));
        float fade=(1.-coverage)*inFront*(1.-smoothstep(.48,1.13,length(cross(delta,view))));
        if(fade>.0 && diffuseColor.a<.39+fade*1.1) discard;
      }`;
