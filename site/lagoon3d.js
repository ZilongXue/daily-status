// Main cove only. All distances below are in island coordinates. Nothing
// changes the surface used by navigation, picking, fish or the rise camera.
import * as THREE from "three";

function repeat(t) {
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = t.needsUpdate = true;
  return t;
}

// R broad shoals, G refracted light, BA two wave fields. Periodic integer
// frequencies keep the edges continuous through the whole mip chain.
function waterTile(random) {
  const n = 160,
    data = new Uint8ClampedArray(4 * n * n);
  const points = Float32Array.from({ length: 128 }, () => 0.12 + 0.76 * random());
  const { sin, cos, sqrt } = Math;
  for (let j = 0; j < n; j++) {
    const y = j * ((2 * Math.PI) / n);
    for (let i = 0; i < n; i++) {
      const x = i * ((2 * Math.PI) / n);
      const a = sin(3 * x + 2 * y + sin(4 * y)) + 0.66 * sin(5 * y - x) + 0.32 * cos(7 * x - 9 * y);
      const b = cos(5 * x - 4 * y + cos(3 * x + y)) + 0.71 * sin(7 * y + 3 * x) + 0.41 * cos(11 * x + 13 * y);
      const u = (i * 8) / n + 0.18 * a,
        v = (j * 8) / n + 0.16 * b;
      const l = Math.floor(u),
        h = Math.floor(v);
      let near = 9,
        next = 9;
      for (let z = h - 1; z <= h + 1; z++)
        for (let w = l - 1; w <= l + 1; w++) {
          const k = ((z & 7) * 8 + (w & 7)) * 2;
          const dx = u - w - points[k],
            dy = v - z - points[k + 1];
          const d = dx * dx + dy * dy;
          if (d < near) {
            next = near;
            near = d;
          } else if (d < next) next = d;
        }
      const ridge = sqrt(next) - sqrt(near),
        k = (j * n + i) * 4;
      data[k] = 128 + 52 * sin(x + 2 * y + 0.52 * a) + 39 * cos(3 * x - y + 0.43 * b) + 16 * a;
      data[k + 1] = 255 / (1 + ridge * ridge * 110);
      data[k + 2] = 128 + 57 * a;
      data[k + 3] = 128 + 56 * b;
    }
  }
  return repeat(new THREE.DataTexture(new Uint8Array(data.buffer), n, n));
}

// A handful of painted clusters on transparent sand. Paint in centimetres,
// once at load. Premultiplied mipmaps keep the silhouettes soft at a distance.
function tidePool(random) {
  const c = document.createElement("canvas");
  c.width = c.height = 768;
  const g = c.getContext("2d");
  const oval = (x, y, w, h, a, color) => {
    g.beginPath();
    g.ellipse(x, y, w, h, a, 0, Math.PI * 2);
    g.fillStyle = color;
    g.fill();
  };
  function cluster(x, y, size) {
    oval(x, y, size * 1.42, size * 0.93, 0, "#136a7944");
    for (let i = 6; i >= 0; i--) {
      const r = size / (1 + 0.52 * i),
        u = x + Math.cos(2.4 * i) * Math.sqrt(i) * size * 0.92;
      const v = y + Math.sin(2.4 * i) * Math.sqrt(i) * size * 0.76;
      oval(u + 1, v + 2, r * 1.2, r * 0.89, 0.2, "#14536465");
      const fill = g.createRadialGradient(u - r * 0.28, v - r * 0.36, 0, u, v, r);
      fill.addColorStop(0, i % 2 ? "#afcabe" : "#82afaa");
      fill.addColorStop(1, "#256478");
      oval(u, v, r, r * 0.78, 0.2, fill);
    }
  }
  function garden(x, y) {
    cluster(x, y, 22);
    cluster(x + 31, y - 14, 14);
    for (let j = 0; j < 3; j++)
      for (let i = -4; i <= 4; i++) {
        const a = i * 0.38 + random() * 0.34,
          r = 9 + 9 * random();
        oval(
          x + j * 22 - 12 + Math.sin(a) * r,
          y - 4 + j * 7 - Math.cos(a) * r,
          r,
          3.7,
          a - Math.PI / 2,
          ["#247e77", "#6fb881", "#42a598"][(i + 4) % 3],
        );
      }
    g.lineCap = "round";
    for (let i = -2; i <= 2; i++) {
      const u = x + 14 * i,
        v = y - 31 + 3 * i * i;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(u, v);
      g.moveTo((u + x) / 2, (v + y) / 2);
      g.lineTo(u + 6, v - 6);
      g.lineWidth = 6;
      g.strokeStyle = "#dd7977";
      g.stroke();
      oval(u, v, 3, 3, 0, "#ffb38c");
    }
  }
  function star(x, y, r) {
    g.save();
    g.translate(x, y);
    g.rotate(x);
    for (let i = 0; i < 5; i++) {
      g.rotate(Math.PI * 0.4);
      oval(1, -r * 0.48 + 2, r * 0.22, r * 0.56, 0, "#795d5288");
      oval(0, -r * 0.46, r * 0.203, r * 0.54, 0, "#fe8854");
      oval(-1, -r * 0.46, r * 0.072, r * 0.38, 0, "#ffbd6a");
    }
    oval(0, 0, r * 0.32, r * 0.32, 0, "#ffa465");
    g.restore();
  }
  function shell(x, y) {
    g.save();
    g.translate(x, y);
    g.rotate(y);
    oval(1, 1, 10, 8, 0, "#70584688");
    for (let i = -3; i <= 3; i++) oval(i * 2, -2, 3, 8, i * 0.27, i % 2 ? "#ffbba1" : "#fff6ce");
    g.restore();
  }
  for (let i = 0; i < 29; i++) cluster(40 + 688 * random(), 40 + 688 * random(), 5 + random() * 14);
  garden(114, 299);
  garden(485, 185);
  garden(624, 573);
  star(326, 244, 17);
  star(65, 154, 14);
  star(463, 478, 15);
  star(206, 674, 12);
  shell(294, 260);
  shell(410, 282);
  shell(122, 483);
  shell(334, 63);
  shell(563, 701);
  // Small finds in the two pocket beaches.
  cluster(81, 592, 7);
  shell(33, 619);
  cluster(208, 122, 8);
  shell(162, 126);
  const t = new THREE.CanvasTexture(c);
  t.flipY = false;
  t.premultiplyAlpha = true;
  return repeat(t);
}

const fragment = `
varying vec2 vP;
varying vec3 vW;
uniform sampler2D uShore, uH, uWaves, uBed;
uniform float uT, uRise, uLevel, uGlow, uStorm, uRain, uSnow, uSpecK, uGlint;
uniform vec2 uMouth, uHour, uDir;
uniform vec3 uSunDir, uSpec, uFoam, uFar, uBoat;
uniform vec4 uRing;
float pool(vec2 p, vec2 r) {
  p/=r;
  return 1.-smoothstep(.02,1.,dot(p,p));
}
float decode(vec2 v){return dot(v,vec2(256.,1.))*(10./257.);}
void main(){
  float dusk=uHour.x, night=uHour.y, r=length(vP);
  vec3 V=normalize(vW-cameraPosition);
  vec2 uv=vP/36.+.5;
  float d=decode(texture2D(uShore,uv).rg)-2.;
  float rain=max(uStorm,uRain);
  vec2 drift=vec2(.012,-.017)*uT;
  // Warp the wave trains on long swells. Let the mip chain take over
  // before a distant highlight is narrower than a screen pixel.
  vec2 swell=sin(vP.yx*vec2(.84,.63)+sin(vP*.47)+uT*vec2(.27,.36));
  vec2 wavePos=vP+swell*vec2(.32,.23);
  float fine=1.-smoothstep(.044,.26,length(fwidth(vP)));
  vec4 a=texture2D(uWaves,wavePos*vec2(.144,.284)+drift);
  vec2 w=a.ba-.5;
  // Cross the short waves at an angle so the two periods never align.
  vec2 crossWave=mat2(.91,.415,-.415,.91)*wavePos;
  vec4 b=texture2D(uWaves,crossWave*vec2(-.31,.68)-drift*1.25+w*.038);
  vec2 chop=b.ba-.5;
  vec2 slope=(w+.62*chop+.12*swell)*(1.+.38*rain);
  vec4 light=texture2D(uWaves,vP*.278+.44*drift+.051*w);
  vec2 reef=sin(vP*.77+1.51*sin(vP.yx*.59)+.064*slope);
  float channel=sin(dot(vP,vec2(1.26,-.86))+reef.x+reef.y);
  float churn=w.x+chop.y;
  if(uRise>0.){
    float wd=uLevel+2.5-decode(texture2D(uH,uv).rg);
    // The ridge behind the house extends beyond the front shore radius.
    // Use height across the entire island, blending offshore only.
    d=mix(d,wd*1.6+.21*churn,uRise*(1.-smoothstep(1.6,5.,d)));
  }
  // Stagger the clusters around the island. The two shears keep the
  // artwork at the landing in place and break up repeats from overhead.
  vec2 bedPos=vP-vec2(2.,10.);
  bedPos.y+=1.28*(1.-cos(.35*bedPos.x));
  bedPos.x+=.88*(1.-cos(.46*bedPos.y));
  vec4 floorArt=texture2D(uBed,(bedPos+vec2(2.,10.)+.051*slope)/7.68);
  float shoal=.26*reef.x+.14*reef.y+.14*channel+.06*(light.r-.5);
  float depth=max(0.,d+shoal*.84+.08*w.y);
  float clarity=1.-smoothstep(.7,5.2,depth);
  float shelf=smoothstep(.02,2.38,depth);
  float drop=smoothstep(1.45,5.23,depth+shoal*.84);
  float bank=r-16.8-2.75*shoal-.85*reef.y;
  float reefLine=1.-smoothstep(.22,2.2,abs(bank));
  float visibility=smoothstep(.033,.185,-V.y);
  float bar=visibility*reefLine*(.31+.69*smoothstep(-.27,.26,shoal))*(.88+.19*channel);
  float inlet=1.-smoothstep(.23,1.32,abs(bank+3.1));
  vec3 sand=vec3(1.,.943,.73), aqua=vec3(.092,.824,.803), blue=vec3(.135,.405,.759);
  vec3 c=mix(mix(sand,aqua,.235+.765*shelf),blue,drop);
  c=mix(c,vec3(.27,.91,.819),bar*.83);
  c=mix(c,vec3(.13,.74,.8),visibility*inlet*.48*smoothstep(-.1,.4,reef.y));
  c=mix(c,mix(vec3(1.,.752,.627),vec3(.31,.32,.65),smoothstep(-.7,5.,depth)),dusk*(.56-.44*uFar.g));
  c=mix(c,mix(vec3(.128,.543,.58),vec3(.065,.221,.39),smoothstep(-1.,5.,depth))+bar*vec3(.02,.17,.14),night);
  // Submerged sand keeps its ochre at the swash line. Let the water
  // absorb the reds first, keeping some room for the focused sunlight.
  float strand=1.-smoothstep(.22,1.65,d);
  float tint=smoothstep(-.19,1.39,d+.06*w.y);
  vec3 bottom=mix(vec3(.897,.787,.611),vec3(.259,.839,.831),tint);
  bottom=mix(bottom,vec3(.866,.586,.417),dusk*.52*(1.-tint));
  bottom=mix(bottom,vec3(.194,.433,.509),night);
  c=mix(c,bottom,strand);
  float phase=dot(vP,vec2(5.,35.))+3.*reef.x+2.3*channel+1.03*slope.x+.72*(light.r-.5);
  float ripple=sin(phase)+.28*sin(2.*phase+.7);
  float sandDetail=1.-smoothstep(.45,2.6,fwidth(phase));
  c*=1.+mix(.19,.064,strand)*shoal+(.038+.033*strand)*ripple*clarity*sandDetail;
  c=mix(c,c*(1.-floorArt.a)+floorArt.rgb*mix(vec3(1.,1.,.94),vec3(.28,.51,.69),night),
    (1.-smoothstep(1.7,4.95,depth))*(1.-uRise)*.83);
  float caustic=mix(light.g+.44*a.g,light.g*light.g+.24*a.g*a.g,strand);
  c+=vec3(.72,1.,1.)*caustic*(.143-.065*night)*clarity;
  // Leave headroom for the sunset bloom over the light sand.
  c*=1.-vec3(.086,.154,.133)*dusk*strand;
  // The two seaward pairs of posts on the baked dock stop short of
  // the planks (local z = 3.8, 5.0875, base radius 3.7975).
  mat2 dock=mat2(uDir.y,uDir.x,-uDir.x,uDir.y);
  vec2 p=dock*vP;
  vec2 q=p+.105*slope;
  float end=smoothstep(5.98,7.14,q.y)*(1.-smoothstep(9.89,10.48,q.y));
  float pier=(1.-smoothstep(.24,.72,abs(q.x-.08)))*end;
  vec2 post=vec2(abs(q.x)-.31,min(abs(q.y-8.885),abs(q.y-7.598)));
  float pile=pool(post,vec2(.16,.33));
  vec2 hull=dock*(vP-uBoat.xy)+slope*vec2(.075,.144);
  float boat=pool(hull,vec2(.455,.79))*uBoat.z;
  vec2 reflected=dock*V.xz;
  float sail=pool(hull+.49*reflected+.22*slope,vec2(.244,.68))*uBoat.z;
  float up=1.-smoothstep(-.84,-.27,uLevel);
  c*=1.-up*max(max(.46*pier,.63*pile),.64*boat);
  c+=up*vec3(.34,.43,.39)*(1.-smoothstep(.0,.018,abs(length(post)-.092)))*(.56+w.y);
  c=mix(c,vec3(.99,.78,.58),sail*up*(.24+.23*chop.y)*(1.-.66*night));
  // Broken wash and a second, thinner advancing front.
  float mouth=smoothstep(.24,.83,length((vP-uMouth)*vec2(.8,1.)));
  float aa=max(.012,.75*fwidth(d));
  float surge=.5+.5*sin(uT*1.1+vP.x*1.7+vP.y*1.38+w.y);
  float edge=d+.115*slope.x+.088*(light.a-.5)+.037*b.g;
  float wash=1.-smoothstep(.018,.2+surge*.13,edge);
  float rim=1.-smoothstep(.002,.017+aa,abs(edge-.037-.088*surge));
  float lace=1.-smoothstep(.001,.015+aa,abs(edge-.24-.16*surge-.06*w.y));
  float foam=max(rim*(.38+.32*light.b+.17*b.g),lace*(.09+.39*light.b+.24*b.g));
  foam=clamp(foam+wash*(.1+.24*b.g),0.,1.)*mouth;
  c*=1.-.035*wash;
  c=mix(c,mix(vec3(.98,1.,1.),uFoam,.63*night+.29*dusk),foam);
  if(uRise>0.){
    c+=vec3(.51,.96,.97)*uGlow*exp(-r*r/61.)*(.65+.45*abs(churn))*uRise;
    vec3 rr=abs(r+.23*churn-uRing.xyz*15.);
    vec3 rings=(1.-smoothstep(vec3(.04),vec3(.26),rr))*(1.-uRing.xyz)*step(.001,uRing.xyz);
    c=mix(c,uFoam,.75*uRise*dot(rings,vec3(1.)));
  }
  float horizon=smoothstep(22.,42.,r);
  float calm=1.-.81*smoothstep(10.,23.,cameraPosition.y-vW.y);
  // On the map, keep only isolated glints on broad crests.
  float crests=mix(smoothstep(-.15,.69,swell.x*.5+swell.y*.5),1.,calm);
  float detail=(1.-horizon)*(.24+.76*fine)*calm;
  float amber=dusk*smoothstep(.1,.59,.12+slope.y)*detail;
  float sky=pow(clamp(1.+V.y,0.,1.),3.);
  float cloud=smoothstep(.22,.61,slope.y+.19*w.x)*(.38+.62*fine)*calm;
  c=mix(c,uFar,.8*horizon+(.26*sky+.13*cloud)*(1.-horizon));
  c=mix(c,vec3(1.,.63,.486),amber*(.15+.18*sky));
  c+=detail*(vec3(.075,.096,.095)*slope.y+vec3(.039,.048,.057)*swell.y);
  vec3 R=reflect(V,normalize(vec3(slope.x*.195,1.,slope.y*.36)));
  float sun=max(0.,dot(R,uSunDir));
  float path=1.-smoothstep(.006,.122,abs(V.x*uSunDir.z-V.z*uSunDir.x+.063*chop.x));
  path*=smoothstep(.52,.87,dot(V.xz,uSunDir.xz))*(1.-smoothstep(.32,.75,-V.y));
  float shiny=smoothstep(.444,.681,slope.y+.21*chop.x)*fine;
  shiny*=(.54+.59*a.r)*calm*crests*(1.-.7*strand);
  c+=(1.-horizon)*(1.-.54*rain)*(uSpec*uSpecK*(path*(.137+.23*cloud+.84*shiny)+.31*pow(sun,84.))+
     mix(vec3(.79,.99,1.),uSpec,dusk)*shiny*(.19+.44*uGlint));
  // Project the light toward the eye, including side views from the boat.
  vec2 lamp=q-vec2(.3,10.01);
  vec2 axis=-reflected/max(.001,length(reflected));
  lamp=vec2(dot(lamp,vec2(axis.y,-axis.x)),dot(lamp,axis));
  lamp.y+=.32*slope.y;
  c+=up*vec3(1.,.49,.13)*(night+.57*dusk)*(.28*pool(lamp-vec2(0.,.55),vec2(.55,1.33))+
    pool(lamp-vec2(0.,.77),vec2(.21,1.19))*(.17+.8*smoothstep(-.13,.31,chop.y+.4*w.y)));
  c=mix(c,vec3(.58,.79,.92)*c+.068,rain*.72+.17*uSnow);
  c=mix(c,dot(c,vec3(.3,.56,.14))*vec3(.84,1.,1.13)+.03,.55*uSnow); // 雪天的海：阴沉沉的灰蓝，远处化进雪里
  c=mix(c,uFar,.62*uSnow*smoothstep(9.,30.,r));
  #ifdef SEATTLE
    c=mix(c,vec3(.46,.72,.82),.12-.07*night);
  #endif
  gl_FragColor=vec4(c,(1.-smoothstep(30.,46.,r))*mix(.86,1.,max(foam,max(uRise,smoothstep(.45,1.43,d)))));
}`;

export function createLagoon(hour, snow, mood) {
  let seed = 411;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let shore, clock;
  const waves = waterTile(random),
    bed = tidePool(random);
  return {
    apply(sea, dock) {
      document.getElementById("rise")?.classList.add("lagoon");
      const old = sea.material;
      shore = old.uniforms.uShore;
      clock = old.uniforms.uT;
      sea.material = new THREE.ShaderMaterial({
        uniforms: {
          ...old.uniforms,
          uHour: hour,
          uSnow: snow,
          uWaves: { value: waves },
          uBed: { value: bed },
          uStorm: { value: 0 },
          uRain: { value: 0 },
          uDir: { value: new THREE.Vector2(dock.dir.x, dock.dir.z) },
          uBoat: { value: new THREE.Vector3() },
        },
        defines: mood ? { SEATTLE: 1 } : {},
        transparent: true,
        depthWrite: false,
        vertexShader: old.vertexShader,
        fragmentShader: fragment,
      });
      // Draw before the existing translucent splash, fish and islet rings.
      sea.renderOrder = -1;
    },
    terrain(sh) {
      sh.uniforms.uCoast = shore;
      sh.uniforms.uTide = clock;

      sh.fragmentShader = sh.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
        #define LAGOON
        uniform sampler2D uCoast;
        uniform float uTide;
        vec2 wash=vec2(0.);
        void beachSand(inout vec3 base,inout vec3 bump,vec2 uv,vec2 dx,vec2 dy,float grain) {
          vec2 coast=textureGrad(uCoast,uv/36.+.5,dx/36.,dy/36.).rg;
          float inland=2.-dot(coast,vec2(256.,1.))*(10./257.);
          vec3 sand=textureGrad(uSurf,vec3(uv*1.91,3.),dx*1.91,dy*1.91).rgb;
          float wave=tn(uv*1.25);
          float damp=1.-smoothstep(.025,.42,inland+.13*(wave-.52)+.023*grain);
          float lap=.084+.084*sin(uTide*1.1+uv.x*1.7+uv.y*1.38)+.08*(wave-.5);
          wash.x=damp*(1.-smoothstep(lap-.05,lap+.032,inland));
          wash.y=damp*(1.-smoothstep(.002,.032,abs(inland-lap+.012*grain)));
          float ripple=sin(dot(uv,vec2(4.,31.))+5.*wave+.6*grain);
          float sandK=1.-smoothstep(-.424,-.06,vWPos.y);
          vec3 sandColor=vec3(1.135,.914,.563)*mix(vec3(1.),vec3(.48,.379,.303),damp);
          sandColor*=1.+.68*(sand.r-.5)+(.09+.09*damp)*ripple+.088*(wave-.5);
          sandColor*=1.-.18*smoothstep(.65,.74,sand.r);
          sandColor*=1.-uEvening.x*damp*vec3(.13,.24,.17);
          base=mix(base,sandColor,sandK);
          bump.xz+=(sand.gb-.502)*1.08*sandK;
          bump.z+=.087*ripple*sandK;
        }
      `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
        vec3 gleam=mix(vec3(1.,.878,.625),vec3(.075,.22,.39),uEvening.y);
        outgoingLight+=gleam*(.056*wash.x+.22*wash.y);
        #include <opaque_fragment>
      `,
        );
    },
  };
}
