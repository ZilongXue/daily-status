import * as THREE from "three";
import { workshop, painted, tau, V } from "./finery3d.js?v=99";

const { sin, cos, pow, exp } = Math;
const smooth = THREE.MathUtils.smoothstep;

// The snowline follows the flutes. Long tongues alternate with shallow cornices.
function snowline(a, seed) {
  return (
    0.845 +
    0.03 * cos(3 * a + seed) -
    0.061 * pow(0.5 + 0.5 * cos(6 * a + seed), 2) -
    0.05 * pow(0.5 + 0.5 * sin(10 * a - 1.8 * seed), 1.12)
  );
}

export function massif(toon, ice, base, peaks) {
  const { skin, oval, pipe, box, lathe, build } = workshop();
  const normals = [];
  function peak(x, z, w, d, h, lean, seed, n) {
    function point(a, t) {
      const b = a + 0.22 * sin(4 * t + seed) + 0.13 * t;
      const flute = 0.192 * cos(5 * b + seed) + 0.1 * sin(8 * b + 1.4) + 0.045 * cos(3 * b + 2 * t);
      const rim = t - snowline(a, seed);
      const snow = (0.021 * smooth(rim, -0.02, 0.02) + 0.037 * exp(-1640 * rim * rim)) * (1 - smooth(t, 0.82, 1));
      const top = 1 - t;
      const radius =
        (pow(top, 0.829) * (1.08 + 0.141 * cos(t * 7) + 0.082 * sin(t * 14 + seed)) + snow) *
        (1 + flute * (1 - 0.62 * smooth(t, 0.92, 1)));
      const bend = lean * (0.63 * t - 0.21 * sin(7 * t) + 0.51 * pow(t, 11)) + 0.114 * sin(t * 11 + seed);
      let X = x + w * (bend + radius * cos(a));
      let Z = z - d * (radius * sin(a) + 0.12 * t + 0.047 * sin(6 * t));
      if (x > 0) {
        // Curve the base around the outer rail.
        const cut = Math.max(0, 8.15 - X + Z);
        X += 0.28 * cut;
        Z -= 0.65 * cut;
        const bank = 1 - smooth(Math.abs(X - 3.013), 0.31, 0.78);
        Z -= bank * Math.max(0, Z + 5.74) * 0.92;
      }
      return V(X, base + h * t, Z);
    }
    // Concentrate rings around the snow lip and the summit.
    const rows = [
      0, 0.17, 0.32, 0.44, 0.53, 0.63, 0.73, 0.82, 0.91, 0.968, 1, 1.04, 1.09, 1.17, 1.27, 1.4, 1.54, 1.67, 1.78, 1.87, 1.94,
      1.977, 1.994, 2,
    ];
    const color = [];
    const rings = n === 16 ? rows.filter((u, i) => i % 2 === 0 || u === 2) : rows;
    const grid = rings.map((u) =>
      Array.from({ length: n }, (_, i) => {
        const a = (tau * i) / n,
          L = snowline(a, seed),
          t = u <= 1 ? u * L : L + (u - 1) * (1 - L);
        // Carry angle and elevation to the paint pass.
        color.push(new THREE.Color(0.5 + 0.5 * cos(a), 0.5 + 0.5 * sin(a), t));
        // Differentiate the surface across rings to avoid seams in the glaze.
        const around = point(a + 0.001, t).sub(point(a - 0.001, t));
        const rise = point(a, Math.min(1, t + 0.0001)).sub(point(a, t - 0.0001));
        normals.push(t === 1 ? V(0, 1, 0) : around.cross(rise).normalize());
        return point(a, t).toArray();
      }),
    );
    skin(grid, (i, j) => color[j * n + i], 0, seed);
  }
  const [east, right, west] = peaks;
  peak(east[0], east[1] - 0.28, 1.91, 1.65, east[3], 0.167, 1, 40);
  peak(right[0] + 0.18, right[1] - 0.39, 1.54, 1.34, right[3] + 0.048, -0.089, 2, 32);
  peak(2.91, -5.95, 1.25, 1.06, 4.98, -0.52, 3, 28);
  peak(west[0], west[1], 1.94, 1.72, west[3], -0.19, 4, 34);
  peak(-5.38, -3.95, 1.13, 1.09, 3.86, -0.27, 5, 24);

  // Rock buttress and the saddle above it.
  peak(4.465, -4.424, 1.1, 1.072, 3.853, -0.025, 3, 16);
  oval([4.447, 2.861, -4.373], [0.51, 0.212, 0.486], 0xe3efff, 0, 14, 6, 0, 6);
  function chalet(x, y, z) {
    const scale = 0.755;
    const plank = 0x94401e;
    const block = (a, b, c, w, h, d, col, part = 7, r = 0) =>
      box([x + scale * a, y + scale * b, z + scale * c], [w * scale, h * scale, d * scale], col, 0, part, r);
    block(0, 0.168, 0, 0.45, 0.35, 0.38, plank);
    block(0, 0.36, 0, 0.31, 0.31, 0.38, 0xba5422, 7, Math.PI / 4);
    for (const k of [-1, 1]) {
      block(k * 0.152, 0.427, 0, 0.438, 0.088, 0.53, 0x8f2317, 7, -k * 0.72);
      block(k * 0.152, 0.482, 0, 0.427, 0.069, 0.511, 0xe4f5ff, 6, -k * 0.72);
      const a = [x, y + 0.46, z + 0.197],
        b = [x + k * 0.248, y + 0.243, z + 0.197];
      pipe([a, b], [0.052, 0.043], 0xfef7ff, 8, 6);
      pipe([b, [b[0], b[1], z - 0.198]], 0.044, 0xf9fbff, 8, 6);
      block(k * 0.206, 0.154, 0.195, 0.038, 0.31, 0.03, 0x53262e);
    }
    block(0.128, 0.601, -0.03, 0.084, 0.235, 0.09, plank);
    block(0.128, 0.705, -0.03, 0.107, 0.045, 0.11, 0xfff5ed, 6);
    block(0.105, 0.134, 0.205, 0.102, 0.268, 0.026, 0x511e1a);
    block(0.096, 0.196, 0.227, 0.053, 0.062, 0.02, 0xffab53, 8);
    block(-0.076, 0.174, 0.208, 0.188, 0.18, 0.022, 0xff9a23, 8);
    block(-0.076, 0.174, 0.223, 0.017, 0.18, 0.017, plank);
    block(-0.076, 0.174, 0.224, 0.18, 0.017, 0.017, plank);
    block(-0.076, 0.075, 0.218, 0.233, 0.031, 0.054, 0xffecd7, 6);
    oval([x, y + 0.395 * scale, z + 0.197 * scale], [0.036, 0.036, 0.008], 0xffaa38, 0, 10, 4, 0, 8);
  }
  chalet(4.436, 3.027, -4.171);
  function flag(x, y, z, h) {
    pipe(
      [
        [x, y - 0.07, z],
        [x, y + h, z],
      ],
      0.01,
      0x82402b,
      5,
      7,
    );
    skin(
      [
        [
          [x, y + h - 0.117, z],
          [x + 0.075, y + h - 0.087, z + 0.021],
          [x + 0.18, y + h - 0.062, z],
        ],
        [
          [x, y + h, z],
          [x + 0.075, y + h - 0.011, z + 0.021],
          [x + 0.18, y + h - 0.05, z],
        ],
      ],
      0xe71b18,
      0,
      9,
      false,
    );
  }
  flag(3.881, 2.856, -4.335, 0.428);
  flag(4.184, 2.867, -4.083, 0.331);
  flag(4.714, 2.959, -4.122, 0.58);
  function pine(x, y, z, h) {
    for (let i = 0; i < 3; i++) {
      const r = h * (0.253 - 0.048 * i);
      const p = [x, y + i * h * 0.255, z];
      lathe(
        p,
        [
          [0, r],
          [h * 0.44, r * 0.07],
        ],
        0x134551,
        0,
        6,
        7,
      );
      skin(
        [
          [0.058, 0.881],
          [0.11, 1.046],
          [0.274, 0.47],
          [0.499, 0],
        ].map(([dy, radius], l) =>
          Array.from({ length: 7 }, (_, j) => {
            const a = (tau * j) / 7 + i * 0.9;
            const droop = sin(3 * a + i + z) * (l < 2 ? 0.049 : 0);
            const length = r * (radius + droop);
            return [x + length * cos(a), p[1] + h * (dy - droop), z - length * sin(a)];
          }),
        ),
        0xe4f2ff,
        0,
        6,
      );
    }
  }
  function drift(x, y, z, w, h, d, slant) {
    skin(
      [
        [-0.35 * h, 0.772, 0],
        [-h, 0.834, 0.033],
        [-h * 2.1, 0.764, 0.086],
        [-h * 4, 0.642, 0.131],
        [-h * 6, 0.23, 0.31],
      ]
        .reverse()
        .map(([dy, r, back]) =>
          Array.from({ length: 10 }, (_, i) => {
            const a = (tau * i) / 10;
            const dr = r * (0.927 + 0.127 * cos(3 * a + x));
            return [x + dr * w * cos(a) - back * 0.28, y + dy + dr * slant * w * cos(a), z - dr * d * sin(a) - back];
          }),
        ),
      0x7988ba,
      0,
      10,
    );
    oval([x, y, z], [w, h, d], 0xebf3ff, 0, 11, 5, slant, 6);
  }
  drift(4.16, 2.836, -4.432, 0.427, 0.184, 0.423, 0.21);
  drift(4.76, 2.937, -4.41, 0.38, 0.114, 0.396, -0.14);
  pine(4.046, 2.927, -4.316, 0.482);
  pine(4.154, 2.94, -4.22, 0.273);
  drift(3.813, 2.338, -4.57, 0.296, 0.108, 0.288, 0.21);
  pine(3.762, 2.392, -4.445, 0.356);
  pine(3.877, 2.41, -4.374, 0.241);
  drift(5.748, 2.171, -4.102, 0.384, 0.164, 0.432, -0.29);
  pine(5.808, 2.246, -3.868, 0.396);
  pine(5.931, 2.212, -3.907, 0.245);
  drift(-4.355, 2.382, -4.114, 0.55, 0.146, 0.39, 0.18);
  pine(-4.33, 2.47, -3.886, 0.503);
  pine(-4.182, 2.482, -3.87, 0.39);
  drift(-4.944, 1.94, -4, 0.33, 0.128, 0.394, -0.27);
  pine(-4.977, 2.01, -3.794, 0.424);

  const geometry = build();
  normals.forEach((v, i) => geometry.attributes.normal.setXYZ(i, v.x, v.y, v.z));
  // The top ring of each peak and pine skirt converges at one point.
  const index = geometry.index.array;
  const p = geometry.attributes.position;
  const triangles = [];
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i + 1],
      b = index[i + 2];
    if (p.getX(a) !== p.getX(b) || p.getY(a) !== p.getY(b) || p.getZ(a) !== p.getZ(b)) triangles.push(index[i], a, b);
  }
  geometry.setIndex(triangles);
  const mesh = new THREE.Mesh(geometry, painted(toon, "snow-range", { aur: ice.uAur, time: ice.uT }, relief));
  mesh.name = "Alpine ridge";
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.add(spindrift(ice));
  return mesh;
}

const relief = `
 vec3 p=localP, N=normalize(vSurfN);
 float dusk=uEvening.x, night=uEvening.y;
 float wave=.5+.5*sin(p.x*2.+.6*p.y+time*.38);
 vec3 polar=mix(vec3(.22,.14,.57),vec3(.08,.66,.61),wave);
 float key=smoothstep(-.64,1.02,dot(N,vec3(-.88,.48,.173)));
 if(piece<=5.){
   vec2 q=vColor.rg*2.-1.;
   float a=atan(q.y,q.x),s=piece,t=vColor.b;
   float L=.845+.03*cos(3.*a+s)-.061*pow(.5+.5*cos(6.*a+s),2.)-.05*pow(.5+.5*sin(10.*a-1.8*s),1.12);
   float rim=t-L;
   float cap=smoothstep(-.009,.001,rim);
   // Alternating bands of bare stone and little pockets of settled snow.
   float b=a+.22*sin(4.*t+s)+.13*t;
   float crease=cos(5.*b+s)+.55*sin(8.*b+1.4)+.23*cos(3.*b+2.*t);
   float wavelet=sin(12.*b+1.71*s+2.*sin(8.*t))+sin(19.*b-11.*t);
   float crack=abs(crease+.83+.099*wavelet);
   float slot=1.-smoothstep(.04,.33,crack);
   float cut=1.-smoothstep(.13,.295,abs(crease+.92));
   float y=t*6.8+.129*sin(4.*a+9.*t)+.082*wavelet+.22*sin(2.*b)+s;
   float stroke=sin(34.*b+1.2*sin(7.*y))+.45*sin(48.*a+y*5.);
   float stone=.836+.098*stroke+.066*wavelet+.088*cos(y*16.);
   vec3 rock=mix(vec3(.049,.081,.206),vec3(.288,.336,.562),key)*stone;
   rock+=vec3(.221,.072,.059)*smoothstep(.81,1.,key);
   rock=mix(rock,vec3(.022,.14,.337),cut*.77);
   rock+=vec3(.063,.381,.431)*slot*smoothstep(.05,.99,.5+.5*sin(y*3.+a));
   float shelf=fract(y);
   float mask=smoothstep(.158,.66,N.y+.19*sin(b*7.+s)+.17*wavelet);
   rock*=1.-mask*.51*(1.-smoothstep(.05,.142,abs(shelf-.29)));
   rock=mix(rock,mix(vec3(.204,.48,.815),vec3(1.08,1.,.94),key),mask*(1.-smoothstep(.03,.113,abs(shelf-.416))));
   rock*=.52+.48*smoothstep(.0,.06,-rim);
   vec3 cream=mix(vec3(.185,.359,.738),vec3(1.18,1.079,.954),key);
   cream*=.49+.51*smoothstep(-.008,.022,rim);
   cream+=vec3(.055,.114,.17)*(1.-key)*(1.-smoothstep(.002,.041,rim));
   cream+=smoothstep(.85,.99,t)*vec3(.09,.1,.091);
   cream+=.043*wavelet+.039*stroke;
   cream*=1.-.23*smoothstep(.46,1.3,-crease)*(1.-smoothstep(.8,.985,t));
   vec3 lit=mix(rock,cream,cap);
   lit+=vec3(.056,.12,.196)*(1.-key)*smoothstep(.54,.96,t);
   lit=lit*(1.-.49*dusk)+dusk*vec3(.804,.181,.056)*key*mix(.56,1.,cap);
   lit=mix(lit,lit*vec3(.151,.202,.371)+polar*aur*(.086+.352*cap)*(.25+.75*t),night);
   outgoingLight=lit;
 }else if(piece==6.){
   float contact=1.-smoothstep(.045,.247,length((p-vec3(4.05,2.974,-4.289))*vec3(.9,1.81,.81)));
   contact+=1.-smoothstep(.03,.198,length(p-vec3(5.83,2.262,-3.85)));
   contact+=1.-smoothstep(.09,.35,length((p-vec3(4.448,3.04,-4.16))*vec3(1.,1.92,1.)));
   outgoingLight=mix(vec3(.29,.47,.87),vec3(1.17,1.1,1.),key)*(.96-.7*night-.3*dusk)+polar*aur*.19;
   outgoingLight*=1.-contact*vec3(.6,.41,.13);
   float dx=p.x-4.33;
   float lane=abs(p.z+4.006+.074*sin(7.3*dx));
   float path=(1.-smoothstep(.026,.061,lane))*smoothstep(3.956,4.185,p.x)*(1.-smoothstep(4.474,4.56,p.x));
   outgoingLight=mix(outgoingLight,vec3(.496,.302,.192)*(.9-.39*night),path*.68*smoothstep(2.84,2.993,p.y));
   float steps=abs(fract(15.8*dx)-.5);
   outgoingLight*=1.-.29*path*(1.-smoothstep(.16,.32,steps));
   outgoingLight*=.968+.032*cos(33.*p.x+8.*p.z);

   outgoingLight+=vec3(1.,.35,.052)*night*(1.-smoothstep(.05,.388,length(p-vec3(4.38,3.158,-3.96))));
 }else if(piece==7.){
   outgoingLight=.36*outgoingLight+vColor.rgb*(.73+.31*key);
 }else if(piece==8.){
   outgoingLight=vec3(2.2,1.05,.21)*(1.+night*2.);
 }else if(piece==9.){
   outgoingLight=vec3(1.,.028,.019);
 }else if(piece==10.){
   outgoingLight=mix(vec3(.084,.162,.316),vec3(.439,.487,.733),key)*(.93-.52*night)+.15*dusk*key;
   outgoingLight*=.86+.085*sin(27.*p.x+8.*p.z-4.*p.y)+.115*sin(p.z*21.+p.y*7.);
 }
`;
// Windblown veils, chimney smoke and lamplight share a transparent pass.
function spindrift(ice) {
  const pos = [],
    params = [],
    index = [];
  function sheet(x, y, z, w, h, k) {
    const i = pos.length / 3;
    for (const u of [-1, 1])
      for (const v of [-1, 1]) {
        pos.push(x, y, z);
        params.push(u * w, v * h, k);
      }
    index.push(i, i + 2, i + 1, i + 1, i + 2, i + 3);
  }
  sheet(4.84, 0.53, -2.97, 1.65, 0.8, 0);
  sheet(5.94, 0.76, -3.21, 1.26, 0.62, 0);
  sheet(3.59, 2.08, -4.19, 0.89, 0.445, 0);
  sheet(-4.76, 0.52, -2.96, 1.68, 0.66, 0);
  sheet(-3.67, 0.69, -3.95, 1.22, 0.48, 0);
  for (let i = 0; i < 5; i++) sheet(4.533, 3.57, -4.193, 0.14, 0.14, 1 + i / 5);
  sheet(4.379, 3.159, -3.981, 0.268, 0.268, 2);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("drift", new THREE.Float32BufferAttribute(params, 3));
  g.setIndex(index);
  const m = new THREE.ShaderMaterial({
    uniforms: ice,
    depthWrite: false,
    transparent: true,
    vertexShader: `
      attribute vec3 drift;
      uniform float uT;
      varying vec2 uvFog;
      varying float fade, kind;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        vec2 offset=drift.xy;
        kind=drift.z;
        uvFog=sign(drift.xy);
        fade=1.;
        if(kind<1.){
          float phase=position.x*4.1+uT*.29;
          p.xy+=vec2(.26*sin(phase),.072*cos(phase*1.7));
        }else if(kind<2.){
          float t=fract(kind+uT*.46);
          p.xy+=vec2(t*t*.24,t*.51);
          offset*=.31+t;
          fade=sin(t*3.14159)*.44;
        }
        p.xy+=offset;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader: `
      varying vec2 uvFog;
      varying float fade,kind;
      uniform float uT,uNight;
      void main(){
        vec2 p=uvFog;
        vec3 tint=mix(vec3(.94,.976,1.),vec3(.41,.62,1.),uNight);
        float a=fade;
        if(kind<1.){
          float w=p.x*5.2-uT*.38;
          p.y+=.16*sin(w)+.09*cos(2.2*w+.5);
          a*=.71+.23*cos(w*1.47+p.y);
        }
        if(kind>1.99){
          tint=vec3(1.,.386,.065);
          a=.165+.39*uNight;
        }
        gl_FragColor=vec4(tint,a*pow(max(0.,1.-length(p)),1.7));
        #include <colorspace_fragment>
      }`,
  });
  const mist = new THREE.Mesh(g, m);
  mist.raycast = () => {};
  mist.renderOrder = 3;
  return mist;
}
