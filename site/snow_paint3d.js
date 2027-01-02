// Snow village. A single field, in metres, for contacts, light pools,
// packed trails and the impressions in them. Built once on arrival.
import * as THREE from "three";

function village(T, casters, lights) {
  const size = 1024,
    scale = size / 16;
  const data = new Uint8Array(size * size * 4);
  function stamp(ch, x, z, rx, rz, value, core = 0, angle = 0) {
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const cx = (x + 8) * scale - 0.5,
      cy = (z + 8) * scale - 0.5;
    const r = Math.max(rx, rz) * scale;
    for (let j = Math.max(0, Math.ceil(cy - r)); j <= Math.min(size - 1, cy + r); j++) {
      for (let i = Math.max(0, Math.ceil(cx - r)); i <= Math.min(size - 1, cx + r); i++) {
        const a = ((i - cx) * c - (j - cy) * s) / (rx * scale);
        const b = ((i - cx) * s + (j - cy) * c) / (rz * scale);
        const t = Math.min(1, (1 - Math.sqrt(a * a + b * b)) / (1 - core));
        if (t <= 0) continue;
        const k = (j * size + i) * 4 + ch;
        data[k] = Math.max(data[k], Math.round(255 * value * t * t * (3 - 2 * t)));
      }
    }
  }
  for (const { x, z, r, k, oval } of casters) {
    if (oval) {
      stamp(0, x + .016, z + .009, r + .079, .237, k, .53, oval.yaw);
      continue;
    }
    stamp(0, x, z, r * 1.46 + 0.08, r * 1.37 + 0.06, 0.8 * k, 0.32);
    stamp(0, x + 0.46 * r, z - 0.18 * r, r * 1.87 + 0.14, r * 1.37 + 0.14, 0.48 * k, 0.2, 0.35);
  }
  // Broad penumbrae of the spruces at the west edge of the clearing.
  for (const [x, z, r] of [
    [-2.9, 2.35, 1.15],
    [-4.72, 1.18, 0.96],
    [-1.68, 4.3, 0.77],
    [1.35, 2.13, 0.54],
    [-2.7, -1.18, 1.06],
  ]) {
    const a = 0.41;
    for (let i = 0; i < 6; i++) {
      const t = i * 0.54 * r,
        w = r * (0.92 - 0.118 * i);
      const u = x + t * Math.cos(a),
        v = z - t * Math.sin(a);
      stamp(0, u, v, 0.94 * r, w * 0.67, 0.55, 0.14, a);
      for (const side of [-1, 1])
        stamp(0, u - 0.22 * r, v + w * side * 0.43, 0.72 * r, w * 0.39, 0.43, 0, a + side * 0.45);
    }
  }
  for (const { x, z, size: d } of lights) {
    const r = d < 0.5 ? 0.75 : Math.min(1.76, d * 1.33);
    stamp(1, x, z, r, r * 0.94, d < 0.5 ? 0.24 : 0.77);
    if (d > 0.5) stamp(1, x, z, r * 0.44, r * 0.44, 1, 0.12);
  }
  for (const [x, z, r] of [
    [-3.6, 1.04, 1.57],
    [2.13, 3.06, 1.56],
    [0.6, -4.68, 1.02],
  ]) {
    stamp(1, x, z, r, r * 0.73, 0.92, 0.23);
  }
  for (const ln of T.winterPaths) {
    for (let t = 0; t < ln.L; t += 0.045) {
      const { x, z } = ln.at(t);
      stamp(2, x, z, 0.47, 0.47, 1);
    }
    for (let t = 0.143, j = 0; t < ln.L - 0.125; t += 0.266, j++) {
      const p = ln.at(t),
        side = j % 2 ? 1 : -1;
      const step = side * (0.083 + Math.sin(t * 14) * 0.014);
      const x = p.x - p.tz * step,
        z = p.z + p.tx * step;
      if (T.lakeSD(x, z) < 0.07 || (z > 0.1 && T.bank(x, z) < 0.1)) continue;
      const a = Math.atan2(p.tx, p.tz) - side * 0.14;
      stamp(3, x, z, 0.066, 0.089, 1, 0.45, a);
      stamp(3, x - 0.057 * p.tx, z - 0.057 * p.tz, 0.052, 0.048, 0.8, 0.27, a);
    }
  }
  for (let t = 0.1; t < T.pawTrail.L; t += 0.28) {
    const p = T.pawTrail.at(t);
    for (const [u, v] of [
      [0.034, 0.05],
      [-0.034, 0.05],
      [0, -0.03],
      [0, -0.082],
    ]) {
      stamp(3, p.x + p.tx * v - p.tz * u, p.z + p.tz * v + p.tx * u, 0.026, 0.035, 0.76, 0.19, Math.atan2(p.tx, p.tz));
    }
  }
  const map = new THREE.DataTexture(data, size, size);
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

const field = `
uniform sampler2D uVillage;
uniform vec2 uHour;
uniform vec3 uMe, uFriend;
uniform float uTime;
vec4 village(vec2 p){return texture2D(uVillage,p*.0625+.5);}
float contact(vec3 p, vec3 a){
  vec3 d=(p-a)*vec3(1.,1.6,1.3);
  return 1.-smoothstep(.011,.195,dot(d,d));
}
float feet(vec3 p){return max(contact(p,uMe),contact(p,uFriend));}
float fire(vec2 p){vec2 d=p-vec2(-3.65,2.65);return 1.-smoothstep(.11,2.,dot(d,d));}
float lamps(){return .34*uHour.x+uHour.y;}
`;
const common = `
vec3 P=cameraPosition-vViewPosition*mat3(viewMatrix);
vec3 N=normal*mat3(viewMatrix);
vec3 dx=dFdx(P), dy=dFdy(P);
vec3 base=diffuseColor.rgb;
vec4 light=village(P.xz);
float snowDepth=0.;
float powder=0., pool=0., crystal=0.;
vec3 bump=vec3(0.);
`;

const powder = `
// A broad wind roll. Keep the crystal scale independent of the surface normal.
vec2 uv=P.xz+P.y*vec2(.064,.155);
float swell=sin(dot(uv,vec2(2.4,3.85))+.68*sin(uv.x*4.))*.22;
float fleck=.11*sin(dot(uv,vec2(9.1,-3.2)));
float roll=swell+fleck*.35;
`;

const ground = `
float path=light.b+.1*roll;
float worn=smoothstep(.1,.53,path);
vec4 sideLight=village(P.xz+vec2(.018,-.008));
float track=light.a-sideLight.a;
float tread=smoothstep(.075,.86,light.a);
float cover=smoothstep(.36,.84,N.y)*smoothstep(-.51,-.19,P.y);
float sled=smoothstep(.33,.49,base.g-base.r)*step(2.,P.x);
powder=cover*(1.-sled);
// Round the snow into blue ice on the steep cut above the landing.
float shelf=(1.-smoothstep(-.43,-.14,P.y))*(1.-powder);
base=mix(base,vec3(.11,.306,.615),shelf);
totalEmissiveRadiance+=vec3(.027,.067,.11)*shelf;
base=mix(base,vec3(1.),powder);
pool=1.-shelf*.88;
snowDepth=light.r*.67+worn*.17+tread*.34-track*.46-.09*(1.-smoothstep(.02,.135,abs(path-.18)));
`;

const frost = `
if(powder>.0){
  pSheen=.035*powder;
  pRough=mix(pRough,.78,powder);
  vec2 cell=uv*6.;
  vec2 grid=floor(cell);
  float h=fract(dot(fract(grid*vec2(.137,.371)),grid+16.34));
  vec2 f=fract(cell)-.5;
  float pulse=max(0.,sin(uTime*1.77+h*119.));
  crystal=powder*smoothstep(.41,.93,N.y)*step(.89,h)*pulse*pulse*(1.-smoothstep(.01,.106,length(f)));
}
normal=normalize(normal+mat3(viewMatrix)*bump);
finishPaint(base);
diffuseColor.rgb=base;
`;

const object = `
float hi=max(base.r,max(base.g,base.b)), lo=min(base.r,min(base.g,base.b));
if(hi>.42 && lo>hi*.54 && base.b>base.r*.94){
  powder=1.;
  base=vec3(1.);
} else if(base.r>base.g*1.27 && base.g>base.b*1.18 && hi<.88){
  vec4 oak=triPaint(P,N,dx,dy,0.,1.23,bump);
  base*=.86+.35*oak.r;
  float frostLine=smoothstep(.842,.965,N.y)*smoothstep(.04,.199,swell-.61*fleck);
  base=mix(base,vec3(.57,.79,1.),frostLine*.84);
  pRough=oak.a;
  pPolish=.14;
} else if(base.g>base.r*1.45 && base.g>base.b*.89){
  vec4 pine=triPaint(P,N,dx,dy,12.,1.28,bump);
  base*=.58+1.15*pine.r;
  pRough=pine.a;
  pSheen=.1;
} else if(base.b>base.r*1.25 && base.b>base.g*1.06){
  vec4 stone=triPaint(P,N,dx,dy,8.,1.25,bump);
  base*=.28+1.46*stone.r;
  pRough=stone.a;
}
// Diffuse light from the lanterns and garlands.
if(vGlow>=.95){
  totalEmissiveRadiance+=vec3(1.94,.668,.084)*vGlow*(.82-.31*uHour.x-.7*uHour.y)*(.43+.57*base);
}
float candle=smoothstep(.875,.99,light.g)*(1.-smoothstep(.21,.5,P.y));
pool=.101+powder*.31*candle;
totalEmissiveRadiance+=vec3(.174,.058,.006)*candle*powder*lamps();
`;
const lit = `
float day=1.-uHour.y;
float warmth=light.g*(lamps()+.121)+fire(P.xz)*(.41+.23*uHour.x);
float facing=dot(N,vec3(-.56,.81,.18));
vec3 sunWash=vec3(1.,.46,.11)*smoothstep(.06,.84,facing)*(.23+.15*uHour.x)*day;
float shadows=smoothstep(.45,1.62,outgoingLight.r);
outgoingLight+=sunWash*base;
if(powder>.0){
  // Leave headroom for the sunward edges of the rolls and roof ridges.
  float softLight=.34+.43*facing+.26*shadows;
  float k=saturate(softLight+.115*(N.y-.71)+roll*.19-snowDepth);
  k*=.92+.08*smoothstep(.33,.96,N.y);
  vec3 cool=mix(vec3(.195,.32,.908),vec3(.277,.199,.641),uHour.x);
  vec3 warm=mix(vec3(2.01,1.817,1.86),vec3(2.02,.867,.602),uHour.x);
  vec3 frostColor=mix(cool,warm,k*k*k);
  frostColor+=vec3(.31,.132,.009)*smoothstep(.22,.85,-N.x)*max(0.,N.y);
  float aurora=smoothstep(-.5,.96,sin(P.x*1.76+.81*P.z+.33*sin(P.z+uTime*.12)+uTime*.105));
  vec3 moon=mix(vec3(.055,.082,.29),vec3(.206,.323,.74),k);
  moon+=vec3(.012,.264,.167)*aurora*max(0.,N.y);
  // Preserve relief in the snow where several lantern pools overlap.
  moon*=1.-.26*light.g*pool;
  frostColor=mix(frostColor,moon,uHour.y);
  frostColor*=1.-.61*clamp(snowDepth,0.,1.);
  outgoingLight=mix(outgoingLight,frostColor,powder);
}
warmth*=1.-.74*smoothstep(.27,1.46,P.y);
warmth*=1.-uHour.y*powder*pool*(.33+.39*saturate(snowDepth));
outgoingLight+=max(pool,powder*.31)*vec3(.84,.308,.036)*warmth*(.21+base*.79);
outgoingLight*=1.-feet(P)*pool*.78;
outgoingLight+=vec3(.98,1.,1.23)*crystal*1.31;
outgoingLight=mix(outgoingLight,mix(vec3(.74,.89,1.26),vec3(.083,.118,.29),uHour.y),.058*smoothstep(12.,19.,length(vViewPosition)));
`;

export function createWinter(paint, T, U) {
  const uniforms = {
    uHour: paint.evening,
    uTime: U.ice.uT,
    uMe: { value: new THREE.Vector3(40, 0, 40) },
    uFriend: { value: new THREE.Vector3(40, 0, 40) },
    uVillage: { value: null },
  };
  function patch(mat, name, edit) {
    const compile = mat.onBeforeCompile,
      id = mat.customProgramCacheKey();
    mat.userData.auto = true;
    mat.customProgramCacheKey = () => "winter-" + name + id;
    mat.onBeforeCompile = function (sh, renderer) {
      compile.call(this, sh, renderer);
      Object.assign(sh.uniforms, uniforms);
      sh.fragmentShader = field + sh.fragmentShader;
      edit(sh);
    };
  }
  function surface(mat, name) {
    patch(mat, name, (sh) => {
      paint.illuminate(sh);
      let layer = name === "ground" ? ground : object;
      if (name === "lodge") layer = "const float vGlow=0.;\n" + layer;
      if (name === "sn-ground" || name === "sn-big") {
        sh.vertexShader =
          "attribute vec4 winterUV; varying vec4 vWinter;\n" +
          sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vWinter=winterUV;");
        sh.fragmentShader = "varying vec4 vWinter;\n" + sh.fragmentShader;
        layer = name === "sn-ground" ? deck : glacier + "{" + object + "}";
      }
      sh.fragmentShader = sh.fragmentShader
        .replace(
          "#include <lights_toon_fragment>",
          common + powder + layer + frost + "\n#include <lights_toon_fragment>",
        )
        .replace("#include <opaque_fragment>", lit + "\n#include <opaque_fragment>");
    });
  }
  function actor(root) {
    root.traverse((o) => {
      const m = o.material;
      if (!m?.isMeshToonMaterial || m.transparent || m.userData.winter) return;
      m.userData.winter = true;
      patch(m, "friend", (sh) => {
        sh.fragmentShader = sh.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
          vec3 P=cameraPosition-vViewPosition*mat3(viewMatrix);
          float warm=lamps()*village(P.xz).g+fire(P.xz)*.38;
          float rim=1.-saturate(dot(normal,normalize(vViewPosition)));
          outgoingLight+=diffuseColor.rgb*(vec3(.124,.089,.043)*uHour.y+vec3(.137,.054,.008)*warm+.07*uHour.x);
          outgoingLight+=vec3(1.,.87,.64)*smoothstep(.48,.93,rim)*(.12+.18*warm);
          #include <opaque_fragment>`,
        );
      });
    });
  }
  let grasses,
    quality = 0;
  const fade = { value: 17 };
  Object.assign(U.ice, uniforms);
  return {
    field,
    ice,
    reflection,
    actor,
    join,
    banks,
    lantern,
    saplings: [
      [-0.608, 4.18, 1.03],
      [1.747, 4.384, 1.08],
      [2.01, 4.51, 0.64],
      [-0.323, 3.5, 0.588],
      [1.47, 2.69, 0.586],
      [-2.47, 1.76, 0.647],
      [-3.08, 0.77, 0.61],
      [1.78, -1.19, 0.678],
    ],
    board: paint.board,
    focus(p) {
      if (!p) return;
      uniforms.uMe.value.copy(Array.isArray(p) ? p[0] : p);
      if (Array.isArray(p)) uniforms.uFriend.value.copy(p[1]);
      else uniforms.uFriend.value.set(40, 0, 40);
    },
    setupShadows() {
      grasses.castShadow = false;
      let scene;
      grasses.traverseAncestors((parent) => {
        if (parent.isScene) scene = parent;
      });
      if (!scene) return;
      const geo = grasses.geometry;
      const center = geo.boundingSphere.center;
      const previous = scene.onBeforeRender;
      scene.onBeforeRender = function (_r, _s, camera) {
        previous.apply(this, arguments);
        const d = camera.position.distanceTo(center);
        const limit = fade.value;
        grasses.visible = d < limit + geo.boundingSphere.radius;
        const factor = quality >= 3 ? 0.27 : quality === 2 || d > limit - 3.5 ? 0.53 : 1;
        geo.setDrawRange(0, Math.floor((geo.attributes.position.count / 9) * factor) * 9);
      };
    },
    setQuality(q) {
      quality = q;
      fade.value = q >= 3 ? 11.5 : q === 2 ? 14.4 : 17;
    },
    install(root, casters, lights, toon) {
      const stems = toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide });
      grasses = sedges(T, root, stems);
      patch(stems, "sedges", (sh) => {
        sh.uniforms.uFade = fade;
        sh.vertexShader =
          "attribute vec3 anchor; uniform float uFade;\n" +
          sh.vertexShader.replace(
            "#include <begin_vertex>",
            `
          float dist=distance(cameraPosition,anchor);
          vec3 transformed=mix(position,anchor,smoothstep(uFade-3.,uFade,dist));`,
          );
        sh.fragmentShader = sh.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
          vec3 P=cameraPosition-vViewPosition*mat3(viewMatrix);
          outgoingLight+=vec3(.7,.29,.052)*lamps()*village(P.xz).g*diffuseColor.rgb;
          #include <opaque_fragment>`,
        );
      });
      uniforms.uVillage.value = village(T, casters, lights);
      const seen = new Set();
      root.traverse((o) => {
        const m = o.material;
        if (!m?.isMeshToonMaterial || seen.has(m)) return;
        seen.add(m);
        if (o.name === "sn-terrain") surface(m, "ground");
        else if (o.name === "sn3_windows")
          patch(m, "glass", (sh) => {
            sh.fragmentShader = sh.fragmentShader.replace(
              "#include <opaque_fragment>",
              `
            vec3 P=cameraPosition-vViewPosition*mat3(viewMatrix);
            vec3 r=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
            float x=fract(P.x+P.y*.61+.23*r.x);
            float ray=1.-smoothstep(.033,.091,abs(x-.42));
            ray+=.55*(1.-smoothstep(.007,.031,abs(x-.55)));
            outgoingLight+=vec3(1.54,.677,.078)*(.49+.35*ray)*(1.-uHour.y);
            #include <opaque_fragment>`,
            );
          });
        else if (o.name === "sn3_lodge") surface(m, "lodge");
        else if (o.geometry.attributes.winterUV) surface(m, o.name);
        else if (m.customProgramCacheKey() === "sn-glow") surface(m, "solid");
      });
    },
  };
}

// Ice transmits a second, offset network of fissures and air pockets.
// Use the same aurora, fishing opening and reflected lamps as the lake.
const ice = `
  vec3 eye = normalize(cameraPosition-vec3(vP.x,-.1,vP.y));
  vec2 ray = refract(-eye,vec3(0.,1.,0.),.756).xz;
  float edge = smoothstep(.015,.76,vE+(n-.5)*.29);
  vec2 bottom=vP+ray*(.08+.24*edge)+.052*(n-.5);
  float cloud=vn(bottom*2.33);
  float deep=smoothstep(.07,.84,.73*edge+.54*(cloud-.43));
  vec3 c=mix(vec3(.57,.858,.791),vec3(.064,.336,.489),deep);
  float vein=vor(bottom*1.03);
  float crack=vor(vP*1.03);
  float frost=vn(vP*2.+5.);
  float fine=1.-smoothstep(.009,.032,crack);
  float glow=1.-smoothstep(.004,.186,vein);
  c+=vec3(.109,.16,.147)*glow*(.35+.65*cloud);
  c+=vec3(.015,.098,.096)*smoothstep(.26,.81,n);
  c=mix(c,vec3(.78,1.,1.),fine*smoothstep(.32,.78,frost)*.66);
  vec2 q=(vP+ray*.08)*9.;
  float h=hn(floor(q));
  vec2 f=fract(q)-.5;
  float tw=step(.86,h)*(1.-smoothstep(.02,.13,length(f)))*(.65+.35*sin(uT*2.3+h*40.));
  // A glazed band crossing the surface moves with the viewing angle.
  float line=dot(vP,vec2(.47,1.))+eye.z*1.83+eye.x*.4+.041*n;
  float plane=abs(fract(line*.92)-.5);
  float cloudline=1.-smoothstep(.026,.14,plane);
  float hair=1.-smoothstep(.004,.014,abs(plane-.15));
  c+=vec3(.121,.137,.121)*(cloudline+.76*hair)*(.13+.87*frost);
  c=mix(vec3(.84,.941,1.),c,smoothstep(.015,.28,vE+(n-.5)*.28));
  c=nightTint(c);
`;

const reflection = `
  vec4 bank=village(vP);
  c=mix(c,c*vec3(.94,.73,.91)+vec3(.27,.097,.056)*(.4+.9*cloudline+.33*(1.-edge)),uHour.x);
  vec2 lodge=vP-vec2(.75+.32*eye.x+.11*(n-.5),-1.17);
  float halo=1.-smoothstep(.01,1.24,length(lodge*vec2(1.13,.64)));
  c+=vec3(.52,.252,.063)*halo*(.59+lamps())*(.25+.66*cloudline+.42*frost);
  c*=1.-.33*bank.r;
  c+=vec3(.38,.14,.031)*lamps()*bank.g;
  c*=1.-.56*feet(vec3(vP.x,-.1,vP.y));
`;
const deck = `
  vec4 grain=texture(uPaint,vec3(vWinter.xy,0.));
  vec2 e=vWinter.zw;
  float wear=smoothstep(.77,.985,abs(e.y));
  float end=smoothstep(.91,1.,abs(e.x));
  vec2 nail=vec2(abs(e.x)-.742,e.y)*vec2(28.,7.);
  float tack=1.-smoothstep(.63,1.13,length(nail));
  float gold=1.-smoothstep(.12,.43,length(nail+.24));
  float k=grain.r*1.41+.19;
  base=base*vec3(1.08,.85,.68)*k*(.86+.23*wear-.35*end-.29*smoothstep(.94,.99,abs(e.y)));
  float wick=abs(e.x)+swell*.49+.12*fleck+.093*sin(P.z*11.+P.x*12.);
  powder=smoothstep(.687,.786,wick)*smoothstep(.71,.94,N.y);
  base=mix(base,vec3(.64,.86,1.2),powder);
  base=mix(base,vec3(.19,.076,.019)+gold*vec3(.98,.55,.24),tack);
  pMetal=.78*tack;
  pPolish=.35;
  pRough=grain.a-.066*wear-.17*tack;
  bump.xz=(grain.gb-.502)*1.62+vec2(end,wear)*sign(e)*.49;
  if (P.z<3. && P.z>1.65) bump.xz=bump.zx;
  pool=1.;
`;

// Retain per-part coordinates through the existing non-indexed batches.
function join(g, parts, name) {
  const board = name === "ground";
  const a = new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 4), 4);
  let start = 0;
  for (const part of parts) {
    const p = part.attributes.position,
      data = part.userData;
    if (board && data.board) a.array.set(data.board.array, start * 4);
    if (data.rim) for (let i = 0; i < p.count; i++) a.setXYZW(start + i, data.rim[i], 0, 0, -1);
    if (!board && data.shelf) {
      const [y, h, ice, floe] = data.shelf;
      for (let i = 0; i < p.count; i++) a.setXYZW(start + i, (p.getY(i) - y) / h, ice, floe ? 1 : 0, 1);
    }
    start += p.count;
  }
  g.setAttribute("winterUV", a);
}
const glacier = `
if(vWinter.w<-.5){
  vec4 paving=texture(uPaint,vec3(P.xz*1.28,13.));
  base*=.58+.61*paving.r;
  float dome=smoothstep(.02,.85,vWinter.x);
  base*=mix(vec3(.45,.37,.38),vec3(1.,1.07,1.18),dome);
  base*=1.-.37*light.r;
  float drift=.38+.17*sin(dot(P.xz,vec2(17.,12.)))+.09*sin(P.z*31.);
  powder=1.-smoothstep(drift-.13,drift+.07,vWinter.x);
  snowDepth=.17*light.r;
  base=mix(base,vec3(1.),powder);
  bump.xz=.34*(paving.gb-.5);
  pRough=.76;
  pool=1.;
} else if (vGlow>.34 && vGlow<.45) {
  // Frozen curtain and icicles. Long streaks under a glassy skin.
  vec4 grooves=textureGrad(uPaint,vec3(P.y*.43,P.x*1.23+P.y*.041,0.),
    vec2(dx.y*.43,dx.x*1.23+dx.y*.041),vec2(dy.y*.43,dy.x*1.23+dy.y*.041));
  vec3 V=normalize(vViewPosition)*mat3(viewMatrix);
  float rim=pow(1.-saturate(dot(V,N)),2.);
  float streak=smoothstep(.6,.884,grooves.r);
  float ridge=smoothstep(.48,.94,base.g);
  base=mix(vec3(.008,.093,.233),vec3(.53,1.1,1.35),base.g*base.g);
  base+=vec3(.12,.39,.36)*streak;
  base*=.72+.48*grooves.r;
  bump.x=.3*(grooves.b-.502);
  pRough=.257;
  pPolish=.34;
  pWater=.11;
  totalEmissiveRadiance=vec3(.068,.324,.524)*(.031+rim*.25+.38*ridge+.094*streak+.23*base.g)*(.81+.22*uHour.y);
  totalEmissiveRadiance+=vec3(.008,.078,.187)*uHour.x*(.51+ridge+.66*rim);
} else if(vWinter.w>.5) {
  // Begin the powder lower on sea ice, so it rolls around the rim.
  float t=vWinter.x+.123*vWinter.z*(1.-smoothstep(.55,.98,vWinter.x));
  float cap=smoothstep(.566,.633,t+.021*roll);
  vec3 rockBump;
  vec4 rock=triPaint(P,N,dx,dy,8.,1.47,rockBump);
  if(vWinter.y>.5){
    float d=smoothstep(.078,.613,t);
    base=mix(vec3(.011,.062,.197),vec3(.093,.48,.87),d);
    pPolish=.3;
    pRough=.26;
    vec3 V=normalize(vViewPosition)*mat3(viewMatrix);
    float glint=pow(1.-saturate(dot(N,V)),3.);
    vec3 R=refract(-V,N,.766);
    vec2 ray=(P.xz+.162*R.xz)*vec2(8.,5.);
    float caustic=sin(ray.x+sin(ray.y*1.6))+cos(2.3*ray.y+.51*ray.x);
    float focus=smoothstep(.97,1.91,caustic);
    base*=.82+.12*caustic+.26*focus;
    totalEmissiveRadiance=vec3(.051,.205,.321)*(.16+.69*d+.78*glint+roll*.51);
    totalEmissiveRadiance+=vec3(.066,.28,.29)*focus*smoothstep(.02,.3,t);
  } else {
    base*=.34+1.3*rock.r;
    pRough=.78;
    bump=rockBump;
  }
  base=mix(base,vec3(1.),cap);
  snowDepth=.37*(1.-smoothstep(.63,.94,t))+.095*(1.-smoothstep(.921,1.,t));
  powder=cap;
  pool=cap*.38;
} else
`;

// Soft banks with a tucked-under edge and little windblown scallops.
// These join the existing solid batch, outside the tap and collision layers.
function banks(T, G, list, casters) {
  sprigs(T, G, list, casters);
  const cap = new THREE.SphereGeometry(1, 8, 4, 0, Math.PI * 2, 0, 2.13);
  let seed = 63;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  walk(T, G, list, casters);
  roses(T, G, list);
  // A rolled hem at the front eave, with heavier lobes above the rafters.
  const lip = new THREE.SphereGeometry(1, 10, 5);
  for (const [x, z, a, sc, w, h, d] of [
    [0.67, -5.6, -0.235, 1.76, 0.59, 0.775, 0.594],
    [2.6, 2.3, -0.45, 1.09, 0.89, 1.611, 0.641],
  ]) {
    const y = T.heightAt(x, z) + h * sc;
    for (let i = -3; i <= 3; i++) {
      const u = w * i * 0.27 + (x > 2 ? 0.06 * Math.sign(i) : 0);
      if (x > 2 && Math.abs(i) < 2) continue;
      G(
        list,
        lip,
        0xe7f1ff,
        [
          x + sc * (u * Math.cos(a) + d * Math.sin(a)),
          y + 0.022 * Math.sin(i * 2),
          z + sc * (d * Math.cos(a) - u * Math.sin(a)),
        ],
        a,
        [w * 0.275 * sc, sc * (0.09 + 0.017 * Math.sin(i * 5)), 0.098 * sc],
      );
    }
  }
  function pillow(x, z, r, h, a, y = T.heightAt(x, z)) {
    G(list, cap, 0xe4f0ff, [x, y - 0.016, z], a, [r, h, r * 0.63]);
    casters.push({ x, z, r: r * 0.84, k: 0.86 });
  }
  for (const [cx, cz, a, w, d] of [
    [-4.1, -0.55, 0.32, 1.28, 1.07],
    [2.6, 2.3, -0.45, 0.81, 0.41],
    [0.67, -5.6, -0.235, 0.82, 0.7],
  ]) {
    const c = Math.cos(a),
      s = Math.sin(a);
    for (const side of [-1, 1]) {
      for (const [u, v, r, h] of [
        [w - 0.16, d, 0.347, 0.186],
        [w + 0.043, d - 0.154, 0.336, 0.239],
        [w + 0.059, d - 0.43, 0.296, 0.131],
        [w - 0.279, d + 0.107, 0.146, 0.087],
      ]) {
        const x = cx + c * u * side + s * v,
          z = cz + c * v - s * u * side;
        pillow(x, z, r, h, a + rnd() * 0.46);
      }
    }
  }
  for (const [x, z, r] of [
    [-0.235, 4.14, 0.286],
    [1.16, 4.29, 0.314],
    [-0.147, 3.66, 0.26],
    [0.918, 3.85, 0.273],
    [-0.154, 3.168, 0.231],
    [0.844, 3.026, 0.224],
    [-2.438, 1.61, 0.25],
    [-2.25, 1.13, 0.296],
    [-3.214, 1.44, 0.227],
    [-0.124, 4.481, 0.21],
    [1.096, 4.499, 0.26],
    [-0.32, 4.19, 0.24],
    [1.49, 4.19, 0.33],
    [-2.97, 1.47, 0.19],
    [-0.81, -1.47, 0.21],
    [1.94, -1.25, 0.23],
    [1.93, 3.99, 0.24],
    [-2.25, 0.41, 0.21],
    [-3.25, 3.59, 0.24],
    [0.81, 1.19, 0.24],
    [-0.24, 2.8, 0.217],
    [-1.85, 2.94, 0.25],
  ]) {
    pillow(x, z, r, r * 0.57, rnd());
    pillow(x + r * 0.81, z + 0.035, r * 0.58, r * 0.39, rnd());
  }
}

// Short evergreen sprigs tucked into the banks. Fold the leaves to catch a
// highlight along one side, with a few red fruit still above the snow.
function sprigs(T, G, list, casters) {
  const fruit = new THREE.OctahedronGeometry(1);
  const color = new THREE.Color();
  const clusters = [
    ...beds,
    [0.87, 4.223, 0.268],
    [0.95, 3.94, 0.249],
    [-0.172, 3.96, 0.26],
    [-0.293, 4.31, 0.287],
    [1.563, 4.293, 0.244],
    [-0.12, 3.398, 0.22],
    [0.794, 3.17, 0.24],
    [-0.21, 2.73, 0.212],
    [-0.67, 4.11, 0.22],
    [-0.51, 3.86, 0.17],
    [1.72, 4.05, 0.21],
    [1.92, 3.98, 0.17],
    [-0.18, 1.27, 0.184],
    [0.08, 1.26, 0.142],
    [1.24, 1.37, 0.18],
    [1.47, 1.36, 0.115],
    [-3.25, 3.56, 0.218],
    [-3.05, 3.68, 0.164],
    [-2.83, 3.78, 0.168],
    [-4.26, 1.33, 0.16],
    [-4.14, 1.43, 0.19],
    [-2.4, 0.48, 0.188],
    [2.21, 3.91, 0.204],
    [2.46, 3.94, 0.15],
    [3.55, 3.29, 0.24],
    [3.63, 3.14, 0.157],
    [-1.2, -1.1, 0.148],
    [-1.14, -1.33, 0.217],
    [1.82, -1.16, 0.165],
    [2.02, -0.99, 0.168],
    [0.15, -4.81, 0.18],
    [0.98, -4.74, 0.212],
    [-1.91, -4.89, 0.18],
    [4.15, 0.126, 0.19],
    [4.55, 0.063, 0.235],
    [3.33, 1.03, 0.18],
  ];
  for (const [x, z, r] of clusters) {
    const y = T.heightAt(x, z),
      p = [],
      rgb = [],
      faces = [];
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4 + 7 * x,
        c = Math.cos(a),
        s = Math.sin(a);
      const length = r * (0.76 + 0.23 * Math.sin(a * 7)),
        h = r * (0.38 + 0.32 * (i % 3));
      const start = p.length / 3;
      function leaf(u, v, l, g) {
        p.push(x + length * (c * u - s * v), y + l * h - 0.014, z + length * (s * u + c * v));
        color
          .setHex(i % 3 ? 0x158563 : 0x75ad56)
          .multiplyScalar(g)
          .toArray(rgb, rgb.length);
      }
      leaf(0, 0, 0, 0.21);
      leaf(0.55, -0.23, 0.71, 0.76);
      leaf(0.59, 0, 0.84, 1.24);
      leaf(0.55, 0.23, 0.71, 1);
      leaf(1.12, 0, 1, 1.52);
      for (const j of [0, 2, 1, 0, 3, 2, 1, 2, 4, 2, 3, 4]) faces.push(start + j);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(rgb, 3));
    g.setIndex(faces);
    g.computeVertexNormals();
    G(list, g, "keep");
    for (let i = 0; i < 3; i++) {
      const a = i * 2.094 + 7 * x;
      G(
        list,
        fruit,
        i === 0 ? 0xff6643 : 0xc81c35,
        [x + r * 0.23 * Math.cos(a), y + r * (0.76 + 0.11 * i), z + r * 0.23 * Math.sin(a)],
        a,
        r * 0.221,
      );
    }
    casters.push({ x, z, r: r * 0.88, k: 0.81 });
  }
}

// Curved route of split flagstones. Each rim follows the walking surface.
// Keep the brook and the arched deck clear.
function walk(T, G, list, casters) {
  const stone = new THREE.SphereGeometry(1, 24, 5, 0, Math.PI * 2, 0, 1.81);
  const height = .074;
  for (let i = 0; i < 2; i++) {
    const ln = T.winterPaths[i];
    const end = i === 0 ? 2.24 : ln.L - 0.12;
    for (let t = i ? 0.36 : 0.086, j = 0; t < end; t += 0.32, j++) {
      const { x, z, tx, tz } = ln.at(t);
      if (x < -0.23 && x > -1.79) continue;
      const split = j % 3 === 1;
      for (const side of split ? [-1, 1] : [0]) {
        const u = side * 0.173 + 0.047 * Math.sin(j * 2.1 + i);
        const cx = x - tz * u,
          cz = z + tx * u;
        const r = (split ? 0.17 : 0.325) + 0.018 * Math.cos(j * 7);
        const yaw = Math.atan2(tx, tz) + 0.138 * Math.cos(j * 4 + side);
        const tile = G(
          list,
          stone,
          [0xe1af80, 0xeac89f, 0xcca181, 0xe5be90][(j + side + 4) % 4],
          [cx, 0, cz],
          yaw,
          [r, height, .161],
        );
        const p = tile.attributes.position, normal = tile.attributes.normal;
        const n = new THREE.Vector3();
        tile.userData.rim = new Float32Array(p.count);
        const center = T.heightAt(cx, cz);
        for (let k = 0; k < p.count; k++) {
          const y = T.heightAt(p.getX(k), p.getZ(k));
          tile.userData.rim[k] = p.getY(k) / height;
          p.setY(k, p.getY(k) + y + .09 * (center - y) - .013);
          // Broaden the bevel highlight while keeping the foot below the snow.
          n.fromBufferAttribute(normal, k);
          n.y *= .63;
          n.normalize();
          normal.setXYZ(k, n.x, n.y, n.z);
        }
        casters.push({ x: cx, z: cz, r, k: .82, oval: { yaw } });
      }
    }
  }
}

// Candle inside a lantern of cut ice with a thick mushroom cap.
function lantern(P, list) {
  const ring = (y, a, b, h, c, l = 0) => P(list, new THREE.CylinderGeometry(a, b, h, 8), c, [0, y, 0], 0, 1, l);
  ring(0.053, 0.149, 0.176, 0.133, 0x4a83a9);
  ring(0.122, 0.132, 0.151, 0.055, 0xf89338, 0.18);
  ring(0.233, 0.111, 0.119, 0.21, 0xffc058, 1.58);
  ring(0.342, 0.173, 0.127, 0.063, 0x386384);
  for (let j = 0; j < 4; j++) {
    const a = j * 1.571 + 0.785;
    P(list, new THREE.CylinderGeometry(0.015, 0.021, 0.219, 5), 0x90d4df, [
      0.115 * Math.sin(a),
      0.222,
      0.115 * Math.cos(a),
    ]);
  }
  P(list, new THREE.SphereGeometry(1, 9, 4), 0xeaf5ff, [0, 0.383, 0], 0, [0.196, 0.077, 0.196]);
  return 0.217;
}

// Christmas roses. The petal fan is cupped toward the walking camera.
function roses(T, G, list) {
  const bud = new THREE.IcosahedronGeometry(1);
  const petal = new THREE.SphereGeometry(1, 5, 2, 0, Math.PI * 2, 0, 2.05);
  for (const [x, z, h] of beds) {
    const y = T.heightAt(x, z);
    for (let j = 0; j < 3; j++) {
      const k = 2.39 * j + z * 5;
      const cx = x + h * 0.48 * Math.cos(k),
        cz = z + h * 0.51 * Math.sin(k);
      const cy = y + h * (0.81 + 0.136 * j);
      for (let i = 0; i < 5; i++) {
        const a = i * 1.257 + k;
        G(
          list,
          petal,
          j === 1 ? 0xff8e94 : 0xfff2c5,
          [cx + 0.039 * Math.cos(a), cy + 0.031 * Math.sin(a), cz - 0.023 * Math.sin(a)],
          [0.84, -a, 0],
          [0.046, 0.017, 0.035],
        );
      }
      G(list, bud, 0xffb416, [cx, cy + 0.008, cz + 0.012], 0, 0.028);
    }
  }
}
const beds = [
  [-0.047, 4.33, 0.237],
  [0.87, 4.476, 0.26],
  [-0.18, 3.76, 0.238],
  [0.809, 3.8, 0.224],
  [-0.09, 3.207, 0.213],
  [1.24, 4.16, 0.272],
  [-0.495, 4.496, 0.242],
  [1.411, 4.56, 0.25],
  [-2.22, 1.928, 0.205],
  [-3.049, 0.654, 0.244],
  [-3.84, 1.31, 0.2],
  [1.63, 3.58, 0.182],
];

// Frost-tipped sedges. Interleave all clumps per blade so one draw range
// controls density across the whole border, including the low quality modes.
function sedges(T, root, mat) {
  const grass = [],
    rgb = [],
    centers = [];
  const col = new THREE.Color();
  let seed = 300;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const groups = [
    ...beds,
    [-0.32, 4.28, 0.24],
    [1.12, 4.37, 0.29],
    [-0.279, 3.73, 0.28],
    [0.975, 3.98, 0.23],
    [1.4, 4.23, 0.31],
    [-0.197, 3.19, 0.29],
    [0.81, 3.14, 0.26],
    [-0.844, 4.47, 0.23],
    [1.7, 4.6, 0.24],
    [-2.4, 1.276, 0.255],
    [-2.74, 1.539, 0.215],
    [-4.37, 1.52, 0.2],
  ];
  for (let i = 0; i < 46; i++)
    for (const [x, z, r] of groups) {
      const a = random() * 6.28,
        c = Math.cos(a),
        s = Math.sin(a);
      const d = r * (0.38 + 0.56 * random()),
        cx = x + d * c,
        cz = z + d * s,
        cy = T.heightAt(cx, cz) - 0.014;
      const h = r * (0.45 + 0.59 * random()),
        w = 0.011 + random() * 0.013;
      function vertex(side, u, color) {
        grass.push(cx + w * side * s + u * u * c * h * 0.55, cy + h * u, cz - w * side * c + u * u * s * h * 0.55);
        col.setHex(color).toArray(rgb, rgb.length);
        centers.push(cx, cy, cz);
      }
      const stem = i % 3 ? 0x95c793 : 0xeacd80;
      vertex(-1, 0, 0x18564d);
      vertex(1, 0, 0x296248);
      vertex(0.67, 0.68, stem);
      vertex(-1, 0, 0x286556);
      vertex(0.67, 0.68, stem);
      vertex(-0.67, 0.68, stem);
      vertex(-0.67, 0.68, stem);
      vertex(0.67, 0.68, stem);
      vertex(0, 1, 0xfff8eb);
    }
  const g = new THREE.BufferGeometry();
  for (const [name, values] of Object.entries({ position: grass, color: rgb, anchor: centers }))
    g.setAttribute(name, new THREE.Float32BufferAttribute(values, 3));
  g.computeVertexNormals();
  g.computeBoundingSphere();
  const mesh = new THREE.Mesh(g, mat);
  mesh.name = "sn-sedges";
  mesh.raycast = () => {};
  root.add(mesh);
  return mesh;
}
