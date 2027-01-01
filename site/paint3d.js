// Main island only. See tools/textures/paint*.py for channel packing and part UVs.
import * as THREE from "three";

// surf 0..4 retain their original meaning. Painted surfaces start at 10.
// Wet stones and stair tops use extra IDs, sharing stone and oak layers.
const layers = {
  oak: 0,
  tile: 1,
  brick: 2,
  lime: 3,
  brass: 4,
  iron: 5,
  cloth: 6,
  end: 7,
  rock: 8,
  moss: 9,
  soil: 10,
  turf: 11,
  leaf: 12,
  stone: 13,
  lacquer: 14,
  copper: 15,
};
const paint = { value: null },
  height = { value: null };
const parts = new Map();
export const windowLight = { value: 0 };

function array(data, size, format) {
  const t = new THREE.DataArrayTexture(data, size, size, 16);
  t.format = format;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}
// Four planes go to a single RGBA8 fetch (value, signed normal slopes, roughness).
// The R8 height plane is only sampled for relief-dependent wear and glaze.
export async function load(v) {
  const img = new Image();
  img.src = "paint.webp" + v;
  const [bin] = await Promise.all([
    fetch("paint.bin" + v).then((r) => {
      if (!r.ok) throw Error("paint parts");
      return r.arrayBuffer();
    }),
    img.decode(),
  ]);
  let start = 0;
  for (const name of ["cabin", "bin_body", "bin_lid"]) {
    const count = new DataView(bin).getUint32(start, true);
    parts.set(name, new Int16Array(bin, start + 4, count * 6));
    start += count * 12 + 4;
  }
  const S = 256,
    pixels = S * S * 16;
  if (start !== bin.byteLength || img.width !== S * 4 || img.height !== S * 20) throw Error("paint layout");
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  const rgba = new Uint8Array(pixels * 4),
    h = new Uint8Array(pixels);
  for (let i = 0; i < 16; i++)
    for (let k = 0; k < 5; k++) {
      ctx.drawImage(img, (i % 4) * S, ((i >> 2) + 4 * k) * S, S, S, 0, 0, S, S);
      const a = ctx.getImageData(0, 0, S, S).data;
      for (let j = 0, p = i * S * S; j < S * S; j++, p++) {
        if (k < 4) rgba[4 * p + k] = a[4 * j];
        else h[p] = a[4 * j];
      }
    }
  paint.value = array(rgba, S, THREE.RGBAFormat);
  height.value = array(h, S, THREE.RedFormat);
}

function attribute(g, name, size) {
  const a = new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * size), size);
  g.setAttribute(name, a);
  return a;
}

export function assign(name, g) {
  const data = parts.get(name);
  if (data && data.length === g.attributes.position.count * 6 && (name !== "cabin" || g.userData.atlas)) {
    const id = attribute(g, "surf", 1),
      uv = attribute(g, "paintUV", 4);
    const c = g.attributes.color || attribute(g, "color", 3);
    for (let i = 0, j = 0; i < id.count; i++, j += 6) {
      uv.setXYZW(i, data[j] / 4096, data[j + 1] / 4096, data[j + 2] / 4096, data[j + 3] / 4096);
      id.setX(i, data[j + 4]);
      const t = data[j + 5] / 4096;
      if (id.getX(i) === 11) {
        // Rose, coral and the occasional berry red. One choice per tile.
        const tile =
          t < 0.11 ? [0.59, 0.066, 0.124] : t < 0.39 ? [0.91, 0.183, 0.139] : t < 0.65 ? [0.81, 0.109, 0.147] : [0.88, 0.152, 0.188];
        c.setXYZ(i, ...tile);
      } else if (name === "cabin") c.setXYZ(i, t, t, t);
      else c.setXYZ(i, c.getX(i) * t, c.getY(i) * t, c.getZ(i) * t);
    }
    return true;
  }
  let layer;
  if (/^(rock_|cliff_)/.test(name)) layer = layers.rock;
  else if (name === "step_stone") layer = layers.stone;
  else if (name.startsWith("pebble_") || name === "wet") layer = 16;
  else if (name === "soil") layer = layers.soil;
  else return false;
  attribute(g, "surf", 1).array.fill(10 + layer);
  return true;
}

// Author before the stair rails tilt. x runs along the board, y across its face.
// zw are signed distances from the face centre in half-extents (for edge wear).
export function board(g, seed, tread = false) {
  g.computeBoundingBox();
  const p = g.attributes.position,
    n = g.attributes.normal;
  const center = g.boundingBox.getCenter(new THREE.Vector3()).toArray();
  const size = g.boundingBox.getSize(new THREE.Vector3()).toArray();
  const long = size.indexOf(Math.max(...size));
  const uv = attribute(g, "paintUV", 4),
    id = attribute(g, "surf", 1);
  for (let i = 0; i < p.count; i++) {
    const face = [0, 1, 2].sort((a, b) => Math.abs(n.getComponent(i, b)) - Math.abs(n.getComponent(i, a)))[0];
    const u = long === face ? (long + 1) % 3 : long,
      v = 3 - face - u;
    const x = p.getComponent(i, u) - center[u],
      y = p.getComponent(i, v) - center[v];
    uv.setXYZW(i, x * 0.96 + seed * 0.327, y * 1.13 + seed * 0.615, (2 * x) / size[u], (2 * y) / size[v]);
    id.setX(i, tread && n.getY(i) > 0.9 ? 27 : 10 + layers.oak);
  }
  return g;
}
export function garden(g, type, i) {
  if (type === "BoxGeometry") return board(g, i);
  attribute(g, "paintUV", 4);
  attribute(g, "surf", 1).array.fill(type === "SphereGeometry" ? 3 : 0);
}
export function copyUV(src, g) {
  const a = src.attributes.paintUV;
  if (a) g.setAttribute("paintUV", a.clone());
  else attribute(g, "paintUV", 4);
}

const lighting = `
uniform highp sampler2DArray uPaint;
uniform highp sampler2DArray uRelief;
float pWater = 0., pPolish=0., pClay=0.;
float pRough = 1.0, pMetal = 0.0, pSheen = 0.0, pActive = 0.0;
vec3 pF0 = vec3(0.);
vec3 fresnelPaint(vec3 base, float c) {
  float f = 1.0 - c;
  return base + (1.0-base)*f*f*f*f*f;
}
// Trowbridge-Reitz / GGX distribution and height-correlated Smith masking.
// Use the existing light loop so point attenuation and shadow taps are shared.
vec3 directPaint(vec3 n, vec3 v, vec3 l) {
  float nl = dot(n,l);
  if (nl <= 0.0) return vec3(0.);
  vec3 h = normalize(l+v);
  float nv = max(dot(n,v),.035), nh = saturate(dot(n,h));
  float a = pRough*pRough, a2 = a*a;
  float d = nh*nh*(a2-1.0)+1.0;
  float vis = .5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
  return fresnelPaint(pF0,saturate(dot(v,h))) * (nl*vis*a2/(PI*d*d));
}
// Analytic roughness-filtered sky, horizon and ground. Use the actual hemi light
// so weather, sunset, and moonlight also change the reflection. No cube passes.
vec3 environmentPaint(vec3 n, vec3 v) {
  vec3 r = inverseTransformDirection(reflect(-v,n),viewMatrix);
  float nv = saturate(dot(n,v)), blur = pRough*pRough;
  vec3 sky = vec3(0.);
  #if NUM_HEMI_LIGHTS > 0
    HemisphereLight hemi = hemisphereLights[0];
    float band = .09+blur*.83;
    float up = smoothstep(-band,band,r.y+.06);
    sky = mix(hemi.groundColor*.56,hemi.skyColor*1.45,up);
    float line = 1.-smoothstep(0.,band+.13,abs(r.y-.17));
    sky += hemi.skyColor*line*(1.-blur)*1.9;
    // A soft strip of cloud reflected in the polished surfaces.
    float cloud = 1.-smoothstep(.015,.17+blur*.4,abs(r.y-.26+.26*r.x));
    sky += hemi.skyColor*cloud*(pMetal*2.2+pWater*1.95+pPolish*1.45);
    sky += hemi.groundColor*1.1*pMetal;
    sky += vec3(1.,.57,.12)*pMetal*.8*(1.-smoothstep(.035,.16,abs(r.y+.37)));

  #endif
  vec3 F = mix(pF0,fresnelPaint(pF0,nv),.28*(1.-pRough));
  return sky * (pWater*(.046+.155*pow(1.-nv,3.))+F*(1.-blur*.94)*(mix(.19,1.13,pMetal)+pPolish*.7)+pSheen*.38*vec3(.84,1.,.54)*pow(1.-nv,2.0));
}
void finishPaint(inout vec3 base) {
  pRough = clamp(pRough,.21,.98);
  pF0 = mix(vec3(.034),base,pMetal);
  base *= 1.-pMetal*.87;
  pActive = 1.;
}
`;
const samplePaint = `
vec3 pBump = vec3(0.);
vec3 pN = normalize(vSurfN);

vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
vec2 ux = dFdx(vPaint.xy), uy = dFdy(vPaint.xy);
vec3 wx = dFdx(vSurfP), wy = dFdy(vSurfP);
if (vSurf >= 10. || vSurf == 3.) {
  float layer = vSurf-10.;
  if (vSurf==3.) layer=12.;
  if (vSurf==27. || vSurf==35. || (vSurf>=30. && vSurf<=32.)) layer=0.;
  if (vSurf==28. || vSurf==29.) layer=1.;
  if (vSurf==36.) layer=2.;
  if (vSurf==33. || vSurf==34.) layer=4.;
  vec3 base = diffuseColor.rgb;
  if (layer==8. || vSurf==3. || layer==13. || layer==16. || layer==10.) {
    bool wet = layer==16.;
    bool leaf = vSurf==3.;
    bool rock = layer==8.;
    float moss = 0.;
    float freq = leaf ? .68 : rock ? .86 : wet ? 3.2 : 1.6;
    vec4 t = triPaint(vSurfP,pN,wx,wy,wet ? 13. : layer,freq,pBump);
    pRough = t.a;
    if(layer==13.) {
      t.r=.5+1.28*(t.r-.5);
      pBump*=1.28;
      pRough=.72;
    }
    if (layer==10.) {
      base *= vec3(.91,.79,.72);
      float moisture=1.-smoothstep(.36,.51,t.a);
      pRough=mix(.72,.25,moisture);
      pPolish=.82*moisture;
      // Small water films in the hollows of the bed catch the sky.
      pWater=.74*smoothstep(.68,.97,moisture);
    }
    if (rock) {
      vec3 extra;
      vec4 lichen = triPaint(vSurfP,pN,wx,wy,9.,1.18,extra);
      moss = smoothstep(-.07,.20,(base.g-base.r)*3.+(lichen.r-.54)*.7+.2*(.48-t.r));
      moss *= smoothstep(-.38,.16,pN.y);
      base *= mix(mix(vec3(.78,.93,1.19),vec3(1.19,1.02,.80),smoothstep(.27,.71,t.r)),vec3(.88,1.04,.68)*(.72+.55*lichen.r),moss);
      pBump = mix(pBump,extra,moss);
      t = mix(t,lichen,moss);
      pRough = t.a;
    }
    base *= t.r*2.;
    if (wet || rock) {
      float damp = wet ? .94 : (1.-smoothstep(.46,1.28,distance(vSurfP.xz,vec2(-1.94,-5.36))+.31*(t.r-.55)))*(1.-.8*moss);
      pWater = damp*(.50+.72*t.r);
      pRough = mix(pRough,.255,damp);
      base *= mix(vec3(1.),vec3(.29,.44,.59),damp);
      pBump *= 1.-.43*damp;
    }
    if (leaf || moss>.0) {
      pSheen = leaf ? .102 : .025*moss;
      base *= mix(vec3(1.),mix(vec3(.73,.85,.96),vec3(1.18,1.1,.91),t.r),leaf ? 1. : moss);
      #if NUM_DIR_LIGHTS > 0
        // Warm transmission near backlit leaf edges.
        float wrap = saturate(-dot(normal,directionalLights[0].direction));
        if (leaf) {
          float grazing=1.-saturate(dot(normal,normalize(vViewPosition)));
          base *= 1.+.07*max(pN.y,0.);
          totalEmissiveRadiance += (.015+.093*grazing)*(.17+.83*wrap)*sqrt(base)*directionalLights[0].color*vec3(1.,.92,.42);
        }
      #endif
    }
    pBump = mat3(viewMatrix)*pBump;
  } else {
    vec4 t = textureGrad(uPaint,vec3(vPaint.xy,layer),ux,uy);
    float h = textureGrad(uRelief,vec3(vPaint.xy,layer),ux,uy).r;
    vec2 slope = (t.gb-.502)*2.;
    pRough = t.a;
    vec2 e = vPaint.zw;
    vec2 wear = smoothstep(vec2(.87,.77),vec2(.998),abs(e)+.14*(h-.5));
    float edge = max(wear.x,wear.y);
    float value = 2.*t.r;
    if (layer==0.) {
      value = .94+.82*(value-1.)+edge*(.17+.35*h);
      value *= 1.-.32*smoothstep(.932,1.,abs(e.y));
      if (vSurf==27.) {
        // Two worn-in brass nail heads on the top face of each tread.
        vec2 d = vec2(abs(e.x)-.758,e.y+.01)*vec2(32.,6.5);
        float radius = length(d);
        float nail = 1.-smoothstep(.64,1.02,radius);
        value *= .80+.18*e.y+.165*edge-.27*(1.-smoothstep(.93,1.57,radius));
        base = mix(base,vec3(.75,.38,.09),nail);
        // Bright convex nosing, polished by foot traffic.
        float nose=smoothstep(.44,.93,e.y);
        pPolish=nose;
        pMetal = .73*nail;
        value+=.22*nose;
        slope.y+=.49*nose;
        pRough = mix(mix(pRough,.32,nose),.29,nail);
        slope = mix(slope,d*.81,nail);
      }
      pRough -= .08*edge;
      slope += .52*wear*sign(e);
      base *= vec3(1.06,1.0,.91)+vec3(0.,.12,.23)*(value-1.);
      if (vSurf==35.) {
        slope*=1.25+uWindowLight*.58;
        pRough-=.065;
      }
      if (vSurf==30.) {
        base=vec3(.65,.283,.101);
        slope*=.33; value=1.+.68*(value-1.);
        pRough=.57;
      }
      if (vSurf==31. || vSurf==32.) {
        base = vSurf==31. ? vec3(1.32,1.244,1.09)*(1.-.55*uWindowLight) : vec3(.048,.329,.292);
        slope*=.26;
        value=1.+.32*(value-1.);
        pRough=.53;
      }
    } else if (layer==3.) {
      base=vec3(1.06,.804,.536)*(1.-.18*uWindowLight);
      value=.99+.74*(value-1.);
      slope*=1.04;
    } else if (layer==1.) {
      pClay=1.;
      vec3 look=normalize(vViewPosition);
      vec3 right=vec3(.9968,0.,-.0799);
      vec3 front=vec3(.0799,0.,.9968);
      vec3 local=vSurfP-vec3(-1.055,1.48,-8.46);
      float z=dot(local,front)/2.05;
      float x=dot(local,right)/2.05;
      float along=e.x, depth=e.y;
      vec3 sun=vec3(-.7,.64,.31);
      #if NUM_DIR_LIGHTS > 0
        sun=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
      #endif
      if (vSurf==28. || (vSurf==29. && abs(e.y+.44)<.66)) {
        if (vSurf==29.) {
          e=vec2(fract(e.x)*2.-1.,(e.y+.44)*1.51);
          normal=mat3(viewMatrix)*normalize(vec3(0.,1.,0.)+right*e.y);
        }
        // Overlapping ridge caps, glaze under the rolled bead.
        float bead=smoothstep(.68,.86,e.x)-smoothstep(.89,.99,e.x);
        base=vec3(.695,.089,.12);
        value *= .54+.46*smoothstep(-1.,-.42,e.x)+.47*bead;
        value*=1.19-.45*abs(e.y);
        pPolish=bead*.74;
        slope.x+=.48*bead;
      } else {
        vec3 run, across;
        if (vSurf==29.) {
          // Staggered rows on the two facets of the dormer.
          float course=abs(e.y+.44)+.50;
          along=fract(e.x+.5*mod(floor(course),2.))*2.-1.;
          depth=fract(course)*.90+.075+.085*along*along;
          float seam=1.-smoothstep(.87,.986,abs(along));
          base=mix(vec3(.65,.082,.12),vec3(.905,.145,.158),fract(floor(e.x+.5*mod(floor(course),2.))*.619+floor(course)*.37));
          value*=.62+.38*seam;
          run=right*sign(x+.207);
          across=front;
        } else {
          #ifdef USE_MAP
            base=vColor.rgb;
          #endif
          run=front*sign(z);
          across=right;
        }
        // Roll the normals continuously across the top and down the thickness.
        float crown=.25*along+.38*sign(along)*smoothstep(.68,1.,abs(along));
        float roll=smoothstep(.84,1.29,depth);
        float pitch=vSurf==29. ? .87 : .98-abs(z)*.85;
        vec3 up=vec3(0.,1.,0.);
        float curve=vSurf==29. ? 0. : -.51*x*x*x;
        vec3 N=normalize(up*(1.-1.34*roll)+run*(pitch+.28*roll)+across*(crown+curve));
        normal=mat3(viewMatrix)*N;
        float contact=smoothstep(.3,.74,depth);
        float under=smoothstep(1.,1.28,depth);
        float rim=1.-smoothstep(.006,.122,abs(depth-.958));
        value *= (.43+.59*contact-.54*under)*(1.-.235*along*along);
        float centre=.49*dot(sun,across)+.35*dot(inverseTransformDirection(look,viewMatrix),across);
        float catchLight=1.-smoothstep(.05,.74,abs(along-centre));
        base+=rim*vec3(.22,.09,.041)*(.37+catchLight);
        pPolish=.23+rim*catchLight;
        float spot=1.-smoothstep(.06,.89,length(vec2(along-centre,6.*(depth-.91))));
        #if NUM_DIR_LIGHTS > 0
          totalEmissiveRadiance += vec3(.078,.038,.021)*spot*directionalLights[0].color;
        #endif
        pRough=.395-.065*rim+.04*(.5-h);
        slope *= .28;
      }
    } else if (layer==2.) {
      value *= 1.06-.33*edge+.27*wear.y*sign(e.y);
      if (vSurf==36.) { base=vec3(.033,.012,.010); pRough=.98; }
      slope += .6*sign(e)*wear;
    } else if (layer==7.) {
      value = max(.45,1.04+1.54*(value-1.));
      base *= vec3(1.,.91,.78);
    } else if (layer==4. || layer==5. || layer==15.) {
      pMetal = layer==15. ? .32 : .91;
      if (layer==4.) {
        base = mix(base,vec3(1.,.49,.059),.8);
        pRough=.245;
        if (vSurf==33.) {
          // Domed and burnished brass seal on the front of the chest.
          float r=length(e);
          slope+=e*(.6+.45*smoothstep(.65,1.,r));
          value*=.76+.3*smoothstep(.67,.84,r);
          slope+=.46*e*(1.-smoothstep(.01,.143,abs(r-.72)));
        }
        if (vSurf==34.) {
          base=vec3(.242,.069,.017); pMetal=.64;
          pRough=.31;
        }
      } else if (layer==5.) {
        base = vec3(.105,.137,.187);
        pRough=.39;
        pMetal=.74;
      }
    } else if (layer==6. || layer==12.) pSheen = .095;
    base *= value;
    // Cotangent frame from the authored projection, valid after both batchers.
    float orient = sign(ux.x*uy.y-uy.x*ux.y);
    vec3 U = (px*uy.y-py*ux.y)*orient;
    U *= inversesqrt(max(dot(U,U),1.e-18));
    vec3 V = cross(normal,U)*orient;
    pBump = U*slope.x+V*slope.y;
  }
  finishPaint(base);
  diffuseColor.rgb = base;
  normal = normalize(normal+pBump);
  // Warm, low-angle bounce from the porch lantern, strongest across
  // raised grain. Keep the reflected highlight on the facing side only.
  if (uWindowLight>.001 && (vSurf>=10. && vSurf!=22.)) {
    vec3 lamp=vec3(-1.85,2.51,-6.96)-vSurfP;
    float d2=max(.044,dot(lamp,lamp));
    vec3 L=mat3(viewMatrix)*lamp*inversesqrt(d2);
    vec3 V=normalize(vViewPosition);
    vec3 warm=vec3(1.,.41,.117)*uWindowLight*(1.-smoothstep(2.,8.,d2))/(d2+.55);
    if(layer==13. || layer==16.) warm*=2.7;
    if(layer==1.) warm*=2.55;
    if(vSurf==34.) warm*=.12;
    float rake=saturate(.12+.87*dot(normal,L));
    float gleam=saturate(dot(normal,normalize(V+L)));
    totalEmissiveRadiance+=warm*(base*(.51*rake+.037)+
      (.6*pClay+.61*pWater+.20*pMetal+.045)*pow(gleam,14.));
  }
  #ifdef USE_MAP
    // Attic and lower casements. Two soft pools supplement the existing
    // shadowed sun and porch point light without adding per-scene lights.
    vec3 delta = vSurfP - vec3(-1.37,3.62,-6.94);
    vec3 lower = vSurfP - vec3(-.46,2.48,-7.36);
    float bounce = .21/(.23+dot(delta,delta)*4.)+.057/(.25+dot(lower,lower)*4.);
    totalEmissiveRadiance += uWindowLight*vec3(.81,.27,.069)*bounce*(base+.095);
  #endif
}
`;

const triplanar = `
vec4 triPaint(vec3 p, vec3 n, vec3 dx, vec3 dy, float layer, float freq, out vec3 bump) {
  vec3 w = n*n;
  w *= w*w;
  w /= max(dot(w,vec3(1.)),.0001);
  p *= freq; dx *= freq; dy *= freq;
  vec4 t = vec4(0.);
  bump = vec3(0.);
  if (w.x>.015) {
    vec4 a=textureGrad(uPaint,vec3(p.zy,layer),dx.zy,dy.zy);
    t+=w.x*a; bump.zy+=w.x*(a.gb-.502);
  }
  if (w.y>.015) {
    vec4 a=textureGrad(uPaint,vec3(p.xz,layer),dx.xz,dy.xz);
    t+=w.y*a; bump.xz+=w.y*(a.gb-.502);
  }
  if (w.z>.015) {
    vec4 a=textureGrad(uPaint,vec3(p.xy,layer),dx.xy,dy.xy);
    t+=w.z*a; bump.xy+=w.z*(a.gb-.502);
  }
  bump *= 2.;
  return t;
}
`;
function illuminate(sh) {
  sh.uniforms.uPaint = paint;
  sh.uniforms.uRelief = height;
  const toon = THREE.ShaderChunk.lights_toon_pars_fragment.replace(
    "vec3 irradiance =",
    `
    if (pActive>0. && directLight.visible)
      reflectedLight.directSpecular += directLight.color * min(vec3(.21+1.55*pMetal+pPolish*.22+pWater*.24-.155*pClay),directPaint(geometryNormal,geometryViewDir,directLight.direction));
    vec3 irradiance =`,
  );
  sh.fragmentShader = sh.fragmentShader.replace("#include <lights_toon_pars_fragment>", lighting + triplanar + toon).replace(
    "#include <opaque_fragment>",
    `
if (pActive>0.) outgoingLight += reflectedLight.directSpecular + environmentPaint(normal,geometryViewDir);
#include <opaque_fragment>`,
  );
}
export function surface(sh) {
  illuminate(sh);
  sh.uniforms.uWindowLight = windowLight;
  sh.vertexShader =
    "attribute vec4 paintUV;\nvarying vec4 vPaint;\n" + sh.vertexShader.replace("vSurf = surf;", "vPaint = paintUV; vSurf = surf;");
  sh.fragmentShader =
    "uniform float uWindowLight; varying vec4 vPaint;\n" +
    sh.fragmentShader
      .replace("if ( vSurf > 0.5 ) {", "if ( vSurf > 0.5 && vSurf < 10. && vSurf != 3. ) {")
      .replace("#include <lights_toon_fragment>", samplePaint + "\n#include <lights_toon_fragment>");
}

export const ground = `
  vec3 n = normalize(vWN);
  vec3 dx = dFdx(vWPos), dy = dFdy(vWPos);
  vec3 base = diffuseColor.rgb;
  if (rockK > .5) {
    vec4 t = triPaint(vWPos,n,dx,dy,8.,.64,surfBump);
    // Soft darkening in fissures and traces of moss below the turf lip.
    float moss = smoothstep(.50,.69,n.y+.11*(.45-t.r))*(1.-smoothstep(.29,.58,t.r));
    base *= 2.*t.r*mix(mix(vec3(.85,.92,1.08),vec3(1.1,1.02,.93),smoothstep(.21,.76,t.r)),vec3(.62,1.04,.43),moss);
    pRough = t.a;
    float wet = 1.-smoothstep(.28,.78,distance(vWPos.xz,vec2(-1.94,-5.38)));
    pWater = wet;
    pRough = mix(pRough,.29,wet);
    base *= mix(vec3(1.),vec3(.41,.55,.64),wet);
  } else {
    float green = smoothstep(-.015,.16,base.g-base.r);
    vec2 uv = vWPos.xz*.74;
    vec4 grass = textureGrad(uPaint,vec3(uv,11.),dx.xz*.74,dy.xz*.74);
    vec4 dirt = textureGrad(uPaint,vec3(uv*1.42,10.),dx.xz*1.05,dy.xz*1.05);
    dirt.r = .51+.46*(dirt.r-.46);
    vec4 a = mix(dirt,grass,green);
    vec4 b = textureGrad(uPaint,vec3(uv.yx*.32,11.),dx.zx*.237,dy.zx*.237);
    base *= (a.r*1.50+.25)*(b.r*1.31+.345);
    base *= mix(vec3(1.),mix(vec3(.72,.94,1.19),vec3(1.30,1.07,.8),saturate(b.r*2.4-.7)),green);
    surfBump.xz = (a.gb-.502)*mix(1.9,1.15,green);
    pRough = a.a;
    pSheen = green*.065;
  }
  finishPaint(base);
  diffuseColor.rgb = base;
`;
export function terrain(sh) {
  illuminate(sh);
}

// Preserve the original emissive animation. A soft diagonal sky reflection
// shifts on the golden glass with the eye, fading as the windows light up.
export function glaze(m) {
  // The baked horizontal mullion and the emissive pane are coplanar.
  m.polygonOffset = true;
  m.polygonOffsetUnits = 2;
  m.onBeforeCompile = (sh) => {
    illuminate(sh);
    sh.vertexShader =
      "varying vec2 pane;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\npane = uv;");
    sh.fragmentShader =
      "varying vec2 pane;\n" +
      sh.fragmentShader.replace(
        "#include <lights_toon_fragment>",
        `
    vec3 r = inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float x = pane.x-.62*pane.y+.31*r.x;
    float streak = 1.-smoothstep(.055,.093,abs(x+.065));
    streak += .64*(1.-smoothstep(.012,.028,abs(x-.092)));
    vec4 t = texture(uPaint,vec3(pane*.66,14.));
    pRough = t.a;
    normal = normalize(normal+vec3(t.gb-.502,0.));
    diffuseColor.rgb *= .64+pane.y*.37;
    float sky = smoothstep(.46,.94,pane.y+.2*r.y-.06*pane.x);
    pPolish=.85;
    #if NUM_HEMI_LIGHTS > 0
      totalEmissiveRadiance += vec3(.23,.58,.92)*hemisphereLights[0].skyColor*sky*.48*(1.-saturate(emissive.r));
    #endif
    finishPaint(diffuseColor.rgb);
    totalEmissiveRadiance += vec3(1.,.91,.54)*streak*.32*(1.-saturate(emissive.r));
    #include <lights_toon_fragment>`,
      );
  };
  m.customProgramCacheKey = () => "window-paint";
}

// The instanced blades retain their wind animation and shared up normals.
export function velvet(sh) {
  sh.fragmentShader = sh.fragmentShader.replace(
    "#include <opaque_fragment>",
    `
  #if NUM_HEMI_LIGHTS > 0
    float edge=1.-saturate(dot(normal,normalize(vViewPosition)));
    vec3 tip=hemisphereLights[0].skyColor*vec3(.56,.47,.16);
    outgoingLight+=tip*smoothstep(.22,.88,vH)*(.13+.24*edge)*(1.-uSnow);
  #endif
  #include <opaque_fragment>`,
  );
}
