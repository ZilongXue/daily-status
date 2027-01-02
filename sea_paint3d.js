// Only the outer-island backdrop. Reuse its coastline, sky, clock and draw.
// The backdrop shader, like the sky dome, writes display RGB directly.
import * as THREE from "three";

let waterTile;
function makeTile() {
  // One seamless tile shared by all three coves. R = rippled sand and
  // rounded stones, G = caustic network, BA = two scales of wave height.
  const n = 384,
    pixels = new Uint8Array(n * n * 4);
  let seed = 412;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const centers = Array.from({ length: 100 }, () => [0.1 + 0.8 * rnd(), 0.1 + 0.8 * rnd()]);
  const tau = 2 * Math.PI,
    clamp = (x) => Math.min(1, Math.max(0, x));
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = (tau * i) / n,
        y = (tau * j) / n,
        k = (j * n + i) * 4;
      const a = Math.sin(3 * x + 2 * y + Math.sin(4 * y)) + 0.66 * Math.sin(5 * y - x) + 0.32 * Math.cos(7 * x - 9 * y);
      const b =
        Math.cos(5 * x - 4 * y + Math.cos(3 * x + y)) +
        0.71 * Math.sin(7 * y + 3 * x) +
        0.41 * Math.cos(11 * x + 13 * y);
      const u = 10 + (i * 10) / n + 0.18 * a,
        v = 10 + (j * 10) / n + 0.16 * b;
      let near = 9,
        next = 9;
      for (let z = Math.floor(v) - 1; z <= Math.floor(v) + 1; z++)
        for (let h = Math.floor(u) - 1; h <= Math.floor(u) + 1; h++) {
          const c = centers[(z % 10) * 10 + (h % 10)],
            dx = u - h - c[0],
            dz = v - z - c[1],
            d = dx * dx + dz * dz;
          if (d < near) {
            next = near;
            near = d;
          } else next = Math.min(next, d);
        }
      const ridge = Math.sqrt(next) - Math.sqrt(near);
      pixels[k] = 185 + 14 * a + 8 * b + 10 * Math.sin(18 * y + 2 * a + b) + rnd() * 11;
      pixels[k + 1] = 255 / (1 + ridge * ridge * 109);
      pixels[k + 2] = 128 + 57 * a;
      pixels[k + 3] = 128 + 56 * b;
    }
  // Groups of smooth pebbles, with a small contact shadow under each lip.
  for (let group = 0; group < 31; group++) {
    const cx = n * rnd(),
      cy = n * rnd();
    for (let j = 0; j < 8; j++) {
      const x = cx + Math.cos(2.4 * j) * Math.sqrt(j) * 12,
        y = cy + Math.sin(2.4 * j) * Math.sqrt(j) * 10;
      const r = (12 + 10 * rnd()) / (1 + 0.52 * j),
        color = 60 + rnd() * 63;
      for (let v = Math.floor(y - r * 1.5); v < y + r * 1.5; v++)
        for (let u = Math.floor(x - r * 1.6); u < x + r * 1.8; u++) {
          const dx = (u - x) / r,
            dy = (v - y) / r,
            k = (((v + n) % n) * n + ((u + n) % n)) * 4;
          const d = dx * dx + dy * dy * 1.44 + 0.07 * Math.sin(dx * 6 + dy * 4);
          const shade = clamp(1 - 0.55 * (d - 0.48 * dx + 0.12 * dy));
          pixels[k] = d < 1 ? color + 46 * Math.sqrt(1 - d) - 29 * dx - 14 * dy : pixels[k] * (1 - 0.63 * shade);
        }
    }
  }
  const t = new THREE.DataTexture(pixels, n, n);
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.generateMipmaps = t.needsUpdate = true;
  return t;
}

const water = `
varying vec2 vP; varying vec3 vW;
uniform sampler2D uShore, uWater;
uniform vec3 uSunDir, uSpec, uFar;
uniform vec2 uHour, uPier;
uniform float uT;
float pool(vec2 p, vec2 radius) {
  vec2 q=p/radius;
  return 1.-smoothstep(.01,1.,dot(q,q));
}
void main(){
  float dusk=uHour.x, night=uHour.y;
  vec2 shore=texture2D(uShore,vP/36.+.5).rg;
  float d=dot(shore,vec2(256.,1.))*(10./257.)-2.;
  vec2 current=vec2(.009,-.013)*uT;
  vec2 waves=texture2D(uWater,vP*vec2(.13,.32)+current).ba-.5;
  vec2 chop=texture2D(uWater,vP*vec2(.32,.77)-current*1.34+waves*.045).ba-.5;
  vec2 slope=waves+.64*chop;
  vec3 bed=texture2D(uWater,vP*.199+slope*.009).rgb;
  vec4 light=texture2D(uWater,vP*.251+current*.49+.049*waves);
  float lace=texture2D(uWater,vP*vec2(-.218,.218)+current*.4+.039*chop).g;
  float depth=max(0.,d+.38*(bed.b-.5)+.15*waves.x);
  float shelf=smoothstep(.08,2.35,depth);
  float drop=smoothstep(1.2,5.65,depth+.43*bed.b);
  #ifdef ICE
    vec3 sand=vec3(.58,.839,.838), shallows=vec3(.119,.636,.748), deep=vec3(.145,.324,.642);
  #elif defined(TROPICAL)
    vec3 sand=vec3(.99,.935,.675), shallows=vec3(.04,.827,.757), deep=vec3(.055,.418,.797);
  #else
    vec3 sand=vec3(.89,.81,.624), shallows=vec3(.109,.786,.777), deep=vec3(.124,.391,.758);
  #endif
  vec3 c=mix(mix(sand,shallows,.24+.76*shelf),deep,drop);
  c=mix(c,mix(vec3(.998,.72,.584),vec3(.27,.36,.68),smoothstep(-1.,4.7,depth)),.47*dusk);
  c=mix(c,mix(vec3(.117,.534,.582),vec3(.076,.166,.393),smoothstep(-.85,4.8,depth)),night);
  float clarity=1.-smoothstep(.1,4.45,depth);
  #ifdef ICE
    clarity*=.58;
  #endif
  c*=1.+(bed.r-.782)*clarity*1.02;
  c+=vec3(.76,1.,1.)*(light.g+.68*lace)*(.131-.059*night)*clarity;
  // Occlusion from the landing and its moored boat. Warp only the reflection.
  vec2 p=vP-uPier;
  vec2 q=p+slope*vec2(.092,.19);
  float hull=pool(q-vec2(.95,.37),vec2(.56,.34));
  float pier=(1.-smoothstep(.28,.63,abs(q.x)))*(1.-smoothstep(7.38,7.71,vP.y))*smoothstep(4.1,4.68,vP.y);
  float wake=abs(length((q-vec2(.95,.36))*vec2(.8,1.66))-.391);
  c+=vec3(.22,.29,.28)*(1.-smoothstep(.0,.042,wake))*(.7+waves.x);
  c*=1.-.46*max(hull,pier)*smoothstep(-.3,.3,d);
  #ifdef ICE
    float ice=0.;
    ICE_POOLS
    // Contact under each floating plate and the large shelves at the berth.
    float bank=max(pool(vP+.061*slope-vec2(-1.02,4.99),vec2(.99,.93)),
                   pool(vP+.061*slope-vec2(2.65,4.87),vec2(.98,.84)));
    float foot=max(ice,bank);
    c*=1.-.53*smoothstep(.22,.96,foot);
    c+=vec3(.08,.21,.21)*smoothstep(.02,.58,foot)*(1.-smoothstep(.58,.79,foot));
    float curtain=sin(.102*uT+vP.x*2.1+.61*sin(vP.y+.4*chop.x));
    c+=vec3(.013,.119,.085)*night*smoothstep(.16,.97,curtain)*clarity;
  #endif
  // Two broken foam fronts roll up to the signed shoreline independently.
  float surge=.5+.5*sin(.84*uT+vP.x*1.6+vP.y*1.14);
  float edge=d+.079*slope.x+.075*(light.a-.5)+.031*lace;
  float aa=max(.017,fwidth(d));
  float wash=1.-smoothstep(.025,.16+surge*.084,edge);
  float froth=1.-smoothstep(.009,.042+aa,abs(edge-.09-.072*surge));
  float lapping=1.-smoothstep(.004,.044+aa,abs(edge-.28-.159*surge-.067*waves.y));
  float foam=max(.68*wash+.27*froth,lapping*(.19+.52*light.b));
  c=mix(c,mix(vec3(.822,.933,.956),vec3(.41,.73,.902),night),foam);
  // Blue skylight at grazing angles and soft pools of reflected sunlight.
  vec3 V=normalize(vW-cameraPosition);
  vec3 R=reflect(V,normalize(vec3(slope.x*.19,1.,slope.y*.32)));
  float sun=max(0.,dot(R,uSunDir));
  float glint=pow(sun,82.);
  float horizon=smoothstep(12.,41.,length(vP));
  float fresnel=pow(clamp(1.+V.y,0.,1.),3.);
  float cloud=smoothstep(.17,.56,slope.y+.16*waves.x);
  c=mix(c,uFar,.82*horizon+(.165*fresnel+.115*cloud)*(1.-horizon));
  c+=vec3(.058,.085,.075)*slope.y;
  float gleam=1.-smoothstep(.014,.138,abs(V.x*uSunDir.z-V.z*uSunDir.x)+.053*chop.x);
  gleam*=smoothstep(.28,.62,-V.y)*-.8+1.;
  gleam*=smoothstep(.65,.95,dot(V.xz,uSunDir.xz))*(1.-horizon);
  c+=uSpec*gleam*(.141+.36*smoothstep(.014,.279,slope.y))*(.55+.27*dusk+.48*night);
  c+=uSpec*((1.-horizon)*(.076*pow(sun,10.)+.19*glint));
  float shimmer=smoothstep(.46,.67,slope.y+.24*chop.x);
  c+=(1.-horizon)*mix(vec3(.8,.98,1.),uSpec,dusk)*shimmer*(.45-.23*night);
  if(night+dusk>0.) {
    #ifdef TROPICAL
      vec2 lamp=vec2(abs(q.x)-.60,vP.y-5.08);
    #else
      vec2 lamp=vec2(q.x-.43,vP.y-LAMP_Z);
    #endif
    lamp.y+=.24*slope.y;
    float glow=pool(lamp-vec2(0.,.85),vec2(.46,1.6));
    float flame=pool(lamp-vec2(.09*slope.x,.77),vec2(.19,1.14));
    float streak=smoothstep(-.19,.33,chop.y+.46*waves.y);
    #ifdef TROPICAL
      // Twin torches are inland at z=4.35. Begin the shimmer at the waterline.
      streak*=smoothstep(-.12,.39,d);
      glow*=smoothstep(-.24,.22,d);
    #endif
    c+=vec3(1.,.53,.154)*(.26*glow+flame*(.21+.91*streak))*(night+.49*dusk);
  }
  gl_FragColor=vec4(c,1.-smoothstep(30.,46.,length(vP)));
}`;

// Locations of the floating plates just off the snow island's ice shelf.
const floes = [
  [-6.9, 1.6, 0.5],
  [-6.3, -3.9, 0.35],
  [6.95, -1.4, 0.55],
  [6.35, 2.9, 0.32],
  [-4.7, 5.7, 0.4],
  [3.6, 6.1, 0.3],
  [-2.6, -7.35, 0.45],
  [2.9, -7.25, 0.38],
  [-1.9, 6.6, 0.26],
];
export function paintSea(sea, kind, pier, evening) {
  const m = sea.material;
  m.uniforms.uWater = { value: (waterTile ||= makeTile()) };
  m.uniforms.uPier = { value: new THREE.Vector2(pier.x, pier.z) };
  m.uniforms.uHour = evening;
  m.defines = kind === "snow" ? { ICE: 1 } : kind === "volcano" ? { TROPICAL: 1 } : {};
  m.fragmentShader = water
    .replace("LAMP_Z", kind === "snow" ? "6.95" : "6.4")
    .replace(
      "ICE_POOLS",
      floes.map(([x, z, r]) => `ice+=pool(vP+.084*slope-vec2(${x},${z}),vec2(${r * 2.3}));`).join("\n"),
    );
}
