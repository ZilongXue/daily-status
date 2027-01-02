// Painted collectibles. Moving pieces occupy the last run of indices.
import * as THREE from "three";
import { SURF_OBC } from "./look3d.js?v=99";
import { loadModels } from "./models3d.js?v=99";

// Clearance of the original catalog meshes at their default rotations.
// Preserve saved placements and meadow cutouts as the silhouettes change.
const radius = {
  swing: 1.11293,
  lights: 1.453,
  cabin: 1.72753,
  sakura: 1.64164,
  telescope: 0.55469,
  campfire: 0.69075,
  windmill: 1.31066,
  snowman: 0.79555,
  tent: 1.58322,
  mailbox: 0.45705,
  bench: 0.74562,
  mushrooms: 0.87895,
  balloon: 0.82738,
  gifts: 1.18182,
  lamppost: 0.22151,
  fence: 1.23246,
  flowers_bed: 1.18986,
};
const cache = new Map();
const clock = { value: 0 };
let material;

function finish(toon, snow) {
  const mat = toon(0xffffff, { vertexColors: true });
  mat.onBeforeCompile = (sh) => {
    SURF_OBC(sh);
    sh.uniforms.toySnow = snow;
    sh.uniforms.toyTime = clock;
    sh.vertexShader =
      "attribute float part; flat varying float vToy; varying vec3 vLocal; varying vec3 localNormal;\n" +
      sh.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvToy=part; vLocal=position; localNormal=normal;",
      );
    sh.fragmentShader =
      "flat varying float vToy; varying vec3 vLocal; varying vec3 localNormal; uniform float toyTime; uniform float toySnow;\n" +
      sh.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
 #include <color_fragment>
 vec3 cloth=vLocal;
 vec3 an=abs(localNormal);
 vec2 planar=an.y>max(an.x,an.z)?cloth.xz:an.x>an.z?cloth.zy:cloth.xy;
 if(vToy==51.) {
   vec2 uv=planar*8.47;
   uv.x+=.5*mod(floor(uv.y),2.);
   vec2 cell=floor(uv);
   vec2 p=fract(uv)-.5;
   float seed=fract(sin(dot(cell,vec2(33.3,14.7)))*157.);
   float dist=length(p);
   float flower=.23+.074*cos(5.*atan(p.y,p.x)+seed*6.);
   float k=1.-smoothstep(flower-.05,flower+.06,dist);
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.98,.094,.23),vec3(1.,.94,.89),smoothstep(.22,.68,seed)),k*.89);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.49,.09),1.-smoothstep(.025,.091,dist));
 }
 if(vToy==44.) {
   vec2 knit=vec2(cloth.x+.75*cloth.z,cloth.y)*52.;
   float rib=abs(fract(knit.x)-.5);
   diffuseColor.rgb*=.94+.14*cos(6.283*(knit.y+rib))-.12*cos(6.283*knit.x);
 }
 if(vToy==45.) {
   vec2 uv=cloth.xy+cloth.z*vec2(.43,.68);
   vec2 gingham=smoothstep(-.14,.14,sin(uv*86.));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.91,.75),dot(gingham,vec2(.27)));
 }
 if(vToy==47.) {
   vec2 uv=vec2(atan(cloth.x,cloth.z)*4.46,cloth.y*61.);
   diffuseColor.rgb*=.89+.23*cos(6.283*uv.y)+.23*sin(uv.x*3.14159)*cos(uv.y*3.14159);
 }
 if(vToy==49.) {
   float dotSize=length(fract(planar*10.)-.5);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.93,.61),.84*(1.-smoothstep(.1,.16,dotSize)));
 }
 if(toySnow>0. && vToy!=42. && vToy!=43. && vToy<64.){
   float edge=.11*sin(34.*cloth.x+13.*cloth.z)*sin(41.*cloth.z+cloth.y*17.);
   float cap=smoothstep(.4,.964,normalize(vSurfN).y+edge)*(1.-vPaint.w);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.94,1.),.94*toySnow*cap);
 }
 `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
 float night=.68*uEvening.x+uEvening.y;
 outgoingLight+=night*vPaint.z*vec3(1.,.328,.051)*(.21+diffuseColor.rgb);
 if(vToy>=52. && vToy<=58.) {
   vec3 p=vLocal;
   vec3 dye=vColor.rgb;
   if(vToy==54.||vToy==56.) {
     float d=length(fract(p.zy*vec2(8.,11.))-.5);
     dye=mix(dye,vec3(1.,.96,.83),.72*(1.-smoothstep(.09,.155,d)));
   }
   if(vToy==53.) dye+=.115*smoothstep(-.2,.25,sin(67.*p.z));
   if(vToy<=56.){
     // Recover distances to the curved seams, with a running stitch inside each edge.
     float t=(abs(p.x)-.044*sin(3.14159*abs(p.x)/.927))/.927;
     vec2 patchUV=fract(vec2(t*4.,p.z*2.+.5));
     vec2 edge=min(patchUV,1.-patchUV);
     vec2 line=1.-smoothstep(vec2(.009),vec2(.022),abs(edge-.071));
     vec2 thread=smoothstep(vec2(-.26),vec2(.26),sin(patchUV.yx*vec2(87.96,62.83)));
     dye=mix(dye,vec3(1.,.94,.72),.74*min(1.,dot(line,thread)));
     if(vToy==52.){
       vec2 uv=(patchUV-.5)*vec2(2.36,2.85);
       uv.y=-uv.y+.13-abs(uv.x)*.54;
       float r=length(uv);
       float applique=1.-smoothstep(.396,.432,r);
       dye=mix(dye,vec3(.93,.023,.074),applique);
       outgoingLight*=1.-applique*.85;
       dye+=.51*(1.-smoothstep(.009,.035,abs(r-.33)))*step(0.,cos(16.*atan(uv.y,uv.x)));
     }
   }
   float cover=toySnow*smoothstep(.42,.866,normalize(vSurfN).y+.079*cos(21.*p.z+31.*p.y));
   dye=mix(dye,vec3(.93,.96,1.),cover);
   float warm=1.-smoothstep(.08,1.1,length((p-vec3(0.,.37,.29))*vec3(.85,1.,.63)));
   float light=vToy==57.?.58:warm*(vToy==58.?.49:.27);
   outgoingLight=mix(outgoingLight,dye*(.96-.57*night),.59);
   outgoingLight+=vec3(1.,.37,.058)*light*(dye+.38)*(.28+night*1.26);
 }
 if(vToy==42.)outgoingLight+=vec3(1.,.46,.086)*(.32+3.1*night);
 if(vToy==50.) outgoingLight*=vec3(.36,.41,.55);
 if(vToy==43.) {
   float heart=(1.-smoothstep(.02,.35,vLocal.y))*max(0.,dot(normal,normalize(vViewPosition)));
   outgoingLight=vColor.rgb*vec3(1.91,1.1,.54)*(.97+.12*sin(14.*toyTime+vLocal.y*14.))+vec3(.81,.41,.036)*heart;
 }
 if(vToy>=64.) {
    float blink=smoothstep(-.48,-.12,sin(toyTime*3.+vToy-64.));
    outgoingLight+=vColor.rgb*(.21+blink*(.96+night*1.67));
 }
 if(vToy==46.||vToy==51.) outgoingLight+=diffuseColor.rgb*vec3(.17,.092,.13);
 if(vToy==14.) outgoingLight=outgoingLight*vec3(.81,.63,.51)+vec3(.16,.056,.009);
 #include <opaque_fragment>`,
        );
  };
  mat.customProgramCacheKey = () => "painted-toys";
  return mat;
}

const layers = {
  40: 10,
  41: 10,
  42: 24,
  43: 0,
  44: 16,
  45: 16,
  46: 22,
  47: 10,
  48: 16,
  49: 16,
  50: 13,
  51: 16,
};
// Lantern positions in model space. Store bounce in the unused face coordinate.
const lamps = {
  cabin: [
    [0.906, 0.749, -0.483],
    [0, 0.609, 0.969],
    [0.769, 1.443, 0],
  ],
  windmill: [[0, 0.48, 0.496]],
  tent: [[0, 0.766, 0.812]],
  lamppost: [[0, 1.42, 0]],
  balloon: [[0, 0.356, 0]],
};
function prepare(g, id) {
  const { position: p, _part: tags } = g.attributes;
  const attr = (size) => new THREE.BufferAttribute(new Float32Array(p.count * size), size);
  const part = attr(1),
    uv = attr(4),
    surf = attr(1);
  for (let i = 0; i < p.count; i++) {
    const code = tags.getX(i) % 128,
      x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    part.setX(i, code);
    if ((id === "campfire" && Math.hypot(x, z) < 0.313) || (id === "tent" && y < 0.311 && Math.abs(x) < 0.752))
      uv.setW(i, 0.71);
    if (lamps[id]) {
      let light = 0;
      for (const [a, b, c] of lamps[id]) light = Math.max(light, 1 - Math.hypot(x - a, y - b, z - c) / 0.61);
      uv.setZ(i, 0.73 * light * light);
    }
    surf.setX(i, code >= 64 ? 24 : code >= 52 && code <= 58 ? 16 : (layers[code] ?? code));
    if (code === 40) uv.setXY(i, y * 1.5, (x + z) * 4.8);
    else if (code === 41) uv.setXY(i, z * 1.72, (x + y) * 4.2);
    else if (code === 10) uv.setXY(i, x * 1.45, (y + z) * 3.8);
    else uv.setXY(i, (x + 0.53 * z) * 2.5, (y + 0.64 * z) * 2.5);
  }
  g.setAttribute("part", part).setAttribute("surf", surf).setAttribute("paintUV", uv);
  // The exporter orders both vertices and triangles by motion. Give each
  // piece its own bounds and keep just one copy of the vertex data.
  const start = tags.array.findIndex((t) => t >= 128);
  g.deleteAttribute("_part");
  if (start === -1) return [g];
  const indices = g.index.array;
  const cut = indices.findIndex((i) => i >= start);
  function piece(first, end, index) {
    const result = new THREE.BufferGeometry();
    for (const [key, a] of Object.entries(g.attributes)) {
      const n = a.itemSize;
      result.setAttribute(key, new THREE.BufferAttribute(a.array.subarray(first * n, end * n), n));
    }
    return result.setIndex(new THREE.BufferAttribute(index, 1));
  }
  return [
    piece(0, start, indices.subarray(0, cut)),
    piece(start, p.count, indices.subarray(cut).map((i) => i - start)),
  ];
}

const pivots = {
  windmill: [0, 1.36, 0.66],
  campfire: [0, 0.17, 0],
  swing: [0, 1.49, 0],
};

async function toyGeometry(id) {
  const load = async name => (await loadModels([name], "?v=99"))[name];
  if (id === "tent") {
    try { return await load("toys/tent_quilt"); }
    catch { /* Use the first canvas model. */ }
  }
  return load("toys/" + id);
}

export async function addToy(g, id, toon, snow) {
  if (!cache.has(id)) {
    cache.set(
      id,
      toyGeometry(id)
        .then((geometry) => {
          const [base, moving] = prepare(geometry, id);
          if (moving) moving.translate(...pivots[id].map((x) => -x));
          return [base, moving];
        })
        .catch((err) => {
          cache.delete(id);
          throw err;
        }),
    );
  }
  const [base, moving] = await cache.get(id);
  material ??= finish(toon, snow);
  function mesh(geometry) {
    const o = new THREE.Mesh(geometry, material);
    o.receiveShadow = o.castShadow = true;
    return o;
  }
  const model = mesh(base);
  if (id === "balloon") {
    model.position.y = 0.9;
    g.userData.float = true;
  }
  if (moving) {
    const pivot = mesh(moving);
    pivot.position.fromArray(pivots[id]);
    if (id === "windmill") pivot.userData.spin = true;
    if (id === "swing")
      g.userData.anim = (t) => {
        pivot.rotation.z = 0.2 * Math.sin(t * 1.6);
      };
    if (id === "campfire") {
      pivot.userData.flame = true;
      const fire = new THREE.PointLight(0xff9a3d, 2.2, 3.5, 1.6);
      fire.position.y = 0.55;
      fire.userData.flicker = true;
      model.add(fire);
    }
    model.add(pivot);
  }
  if (id === "lights" || id === "campfire")
    g.userData.anim = (t) => {
      clock.value = t;
    };
  g.add(model);
  return radius[id];
}
