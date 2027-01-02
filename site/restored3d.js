// Rigid, single-draw shells. Separate translucent panes, pier ripples and turning beacon.
import * as THREE from "three";
import { SEA_Y } from "./island3d.js?v=98";
import { loadModels } from "./models3d.js?v=98";
import { SURF_OBC, paint } from "./look3d.js?v=98";

const assets = new Map();
const lamps = {
  greenhouse: [0, 1.55, 0.34],
  lighthouse: [0, 3.04, 0],
  workshop: [-0.96, 1.3, 0.9],
  cafe: [-0.32, 1.5, 0.59],
  cafe_site: [-0.85, 1, 0.6],
  stone_bridge: [-0.99, 1, 0.41],
};

// Height and front edge of the sheltered interior.
const eaves = { greenhouse: [1.47, 0.72], cafe: [1.4, 0.62], workshop: [1.63, 0.73] };

function shell(toon, id) {
  const m = toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    SURF_OBC(sh);
    sh.uniforms.uLantern = { value: new THREE.Vector3(...lamps[id]) };
    sh.uniforms.uEaves = { value: new THREE.Vector2(...(eaves[id] ?? [-2, 0])) };
    const head = "flat varying float vKind; varying vec3 vLocal;\n";
    sh.vertexShader =
      head +
      "attribute float _part;\n" +
      sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvLocal=position; vKind=_part;");
    sh.fragmentShader =
      head +
      "uniform vec3 uLantern; uniform vec2 uEaves;\n" +
      sh.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      float eve=.66*uEvening.x+uEvening.y;
      vec3 warm=vec3(1.,.405,.076);
      float fall=distance(vLocal,uLantern);
      outgoingLight+=eve*warm*(diffuseColor.rgb+.09)*1.05/(.54+fall*fall*3.);
      if(vKind==42.) outgoingLight+=warm*(.55+eve*3.);
      if(vKind==43.) outgoingLight=mix(outgoingLight*.74+vec3(.04,.09,.12),warm*1.38,eve);
      if(vKind==45.) {
        float wave=sin(vLocal.z*47.+sin(vLocal.x*18.)*2.+uBreeze*2.);
        outgoingLight+=vec3(.015,.24,.29)*(.51+.54*smoothstep(.79,1.,wave));
      }
      if(vKind==41.) {
        vec2 tile=vPaint.zw;
        float ridge=1.-smoothstep(.015,.125,abs(tile.y-.91));
        float edge=1.-smoothstep(.79,1.,abs(tile.x));
        float bounce=.44+.54*smoothstep(.21,.77,tile.y);
        outgoingLight=(outgoingLight+diffuseColor.rgb*.26)*bounce*(.75+.25*edge);
        outgoingLight+=vec3(.31,.17,.1)*ridge*(.33+.67*edge)*(1.-.62*eve);
      }
      if(vKind==46.) outgoingLight+=diffuseColor.rgb*.095;
      if(vKind==47.) {
        float wet=1.-smoothstep(-.8,-.69,vSurfP.y+.014*sin(vLocal.x*75.));
        outgoingLight*=mix(vec3(.71,.66,.65),vec3(.22,.31,.42),wet);
      }
      if(vKind==48. || vKind==49.){
        float ripple=.014*sin(32.*vLocal.x+13.*vLocal.z);
        float edge=vLocal.y+ripple-(vKind==48.?1.21:1.49);
        float cover=smoothstep(-.035,.014,edge)*uFrost;
        vec3 white=mix(vec3(.66,.78,.95),vec3(1.15,1.08,.97),smoothstep(-.03,.15,edge));
        outgoingLight=mix(outgoingLight,white*(1.-.64*eve),cover);
      } else if(vKind!=42. && vKind!=45. && (vLocal.y>uEaves.x || vLocal.z>uEaves.y)){
        float cap=smoothstep(.57,.89,vSurfN.y)*uFrost;
        outgoingLight=mix(outgoingLight,vec3(.78,.89,1.)*(.68+.36*vSurfN.y-.48*eve),.85*cap);
        // Frost the upper tile edges too, where thin lips can peek through a drift.
        if(vKind==41.) outgoingLight=mix(outgoingLight,vec3(1.,.98,.94)*(1.-.64*eve),
          uFrost*smoothstep(1.92,2.15,vLocal.y));
      }
      #include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => "restored";
  return m;
}

function panes(snow) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    forceSinglePass: true,
    uniforms: { evening: paint.evening, snow },
    vertexShader: `varying vec3 N,V,P;
    void main(){vec4 p=modelViewMatrix*vec4(position,1.); P=position;V=-p.xyz; N=normalMatrix*normal; gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec3 N,V,P; uniform vec2 evening; uniform float snow;
    void main(){
      vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
      float f=pow(1.-abs(dot(n,v)),2.);
      float sheen=smoothstep(.82,1.,sin((r.x+r.y)*7.+P.x*4.-P.y*2.));
      float light=.7*evening.x+evening.y;
      vec3 sky=mix(vec3(.23,.73,1.)+sheen*.52,vec3(1.4,.49,.08),light);
      gl_FragColor=vec4(sky,.165+.24*f+.215*sheen+.08*light);
      float frost=snow*smoothstep(1.74,2.2,P.y)*(1.-smoothstep(2.22,2.4,P.y));
      gl_FragColor=mix(gl_FragColor,vec4(.84,.92,1.,.62),frost);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  });
}

function finish(g, material, snow, id) {
  const { position: p, _part: t } = g.attributes,
    uv = new THREE.BufferAttribute(new Float32Array(p.count * 4), 4),
    surf = new THREE.BufferAttribute(new Float32Array(p.count), 1);
  const glass = [],
    solid = [];
  let tile = 0;
  for (let i = 0; i < p.count; i++) {
    const k = t.getX(i),
      x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    surf.setX(i, k < 40 ? k : k === 40 || k === 47 ? 10 : k >= 48 ? 16 : k === 41 || k === 46 ? 12 : 0);
    // Each tile has four rows from the head to the rolled lip.
    if (k === 41) {
      const u = (tile % 3) - 1,
        v = [0, 0.77, 0.96, 1.18][Math.floor(tile / 3) % 4];
      uv.setXYZW(i, x + z * 0.86, y * 2.21, u, v);
      tile++;
    } else if (k === 40 || k === 47) uv.setXY(i, y * 0.94, (x + z) * 2.6);
    else uv.setXY(i, 0.83 * x + 0.62 * z, (y + z * 0.77) * 1.85);
  }
  for (const i of g.index.array) (t.getX(i) === 44 ? glass : solid).push(i);
  g.setAttribute("paintUV", uv).setAttribute("surf", surf).setIndex(solid);
  const root = new THREE.Group();
  const body = new THREE.Mesh(g, material);
  body.castShadow = body.receiveShadow = true;
  root.add(body);
  if (glass.length) {
    const pane = new THREE.BufferGeometry();
    for (const key of ["position", "normal"]) pane.setAttribute(key, g.attributes[key]);
    root.add(new THREE.Mesh(pane.setIndex(glass), panes(snow)));
  }

  if (id === "workshop") root.add(mooring());
  if (id === "workshop" || id === "cafe") root.add(drift(id === "workshop", snow));
  return root;
}

// Sweep a shallow drift over the ridge and roll it under at the verge and eaves.
// The solid roof below already casts the shadow.
function drift(side, snow) {
  const [width, depth, y, h, z] = side ? [0.96, 1.22, 1.64, 0.874, -0.041] : [1.34, 0.883, 1.698, 0.674, -0.229];
  const g = new THREE.PlaneGeometry(2, 2, 48, 42);
  const p = g.attributes.position;
  const { abs, sin, cos, hypot } = Math;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i),
      v = -p.getY(i);
    const edge = Math.max(abs(u), abs(v));
    const sag = 0.026 * sin(15 * u + 4 * v) + 0.019 * cos(28 * u - 16 * v);
    const roll = Math.max(0, (edge - 0.86) / 0.14);
    const lip = Math.pow(roll, 3);
    const a = u * (width + 0.138 - 0.086 * lip);
    const b = v * (depth + 0.064 + sag * roll - 0.086 * lip);
    const ripple = 0.006 * cos(23 * a) + 0.008 * sin(31 * abs(v) + 0.7 * sin(12 * a));
    const top = y + h * (1 - hypot(b, 0.09) / depth) + 0.249 + 0.114 * Math.exp(-36 * b * b);
    const level = top + ripple + 0.03 * u * u - (0.183 + sag) * roll * roll;
    p.setXYZ(i, side ? b : a, level, z + (side ? -a : b));
  }
  g.computeVertexNormals();
  const m = new THREE.ShaderMaterial({
    uniforms: { snow, evening: paint.evening },
    side: THREE.DoubleSide,
    vertexShader: `uniform float snow; varying vec3 N; varying vec2 U;
      void main(){
        N=mat3(modelMatrix)*normal; U=uv*2.-1.;
        vec3 p=position;
        p.y-=.32*pow(1.-snow,2.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `uniform vec2 evening; varying vec3 N; varying vec2 U;
      void main(){
        vec3 n=normalize(N);
        float sun=dot(n,vec3(-.58,.79,.16));
        float tail=smoothstep(.82,1.02,max(abs(U.x),abs(U.y)));
        float grain=fract(52.982*fract(dot(U,vec2(7.61,11.72))));
        float light=.39+.49*sun-.32*tail+.09*grain-.056*U.x;
        vec3 c=mix(vec3(.38,.55,.81),vec3(1.39,1.28,1.1),light);
        c*=vec3(1.)-vec3(.12,.32,.42)*evening.x-vec3(.77,.71,.56)*evening.y;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const cap = new THREE.Mesh(g, m);
  cap.name = "drift";
  return cap;
}

// Blend a broken meniscus and contact shadows over the translucent lagoon.
function mooring() {
  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { clock: { value: 0 }, evening: paint.evening },
    vertexShader: `varying vec2 P;
      void main(){ P=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec2 P; uniform float clock; uniform vec2 evening;
      void main(){
        vec2 q=abs(P-vec2(0.,.13));
        vec2 d=vec2(min(q.x,abs(q.x-1.1)),q.y-.84);
        float wave=sin(dot(P,vec2(23.,14.))+clock*2.);
        float r=length(d)+wave*.012;
        float rim=(1.-smoothstep(.004,.022,abs(r-.154)))*(.5+.45*wave);
        float shade=.36*(1.-smoothstep(.03,.54,r))+.32*(1.-smoothstep(.8,1.6,max(q.x,q.y)));
        gl_FragColor=vec4(mix(vec3(.01,.12,.15),vec3(.73,1.,.96)*(1.-evening.y*.6),rim),shade+.41*rim);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4).rotateX(-Math.PI / 2), m);
  patch.position.set(0, -0.6, 0.13);
  patch.name = "waterline";
  return patch;
}

function beacon(root) {
  const beam = new THREE.Mesh(
    new THREE.ConeGeometry(0.48, 3.8, 16, 1, true).rotateZ(Math.PI / 2).translate(1.9, 0, 0),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying float fade; varying vec3 N,V;
    void main(){vec4 p=modelViewMatrix*vec4(position,1.); fade=uv.y; N=normalMatrix*normal; V=-p.xyz; gl_Position=projectionMatrix*p;}`,
      fragmentShader: `varying float fade; varying vec3 N,V;
    void main(){gl_FragColor=vec4(1.,.84,.44,.5*fade*fade*abs(dot(normalize(N),normalize(V))));}`,
    }),
  );
  beam.position.y = 3.04;
  beam.raycast = () => {};
  root.add(beam);
  root.userData.anim = (t) => {
    beam.rotation.y = t * 0.8;
    beam.visible = paint.evening.value.y > 0;
  };
}

export async function restored(id, toon, snow) {
  const key = "revive_" + id;
  if (!assets.has(id))
    assets.set(
      id,
      loadModels([key], "?v=98")
        .then((a) => finish(a[key], shell(toon, id), snow, id))
        .catch((e) => {
          assets.delete(id);
          throw e;
        }),
    );
  const root = (await assets.get(id)).clone();
  if (id === "lighthouse") beacon(root);
  if (id === "workshop" || id === "cafe") {
    const cap = root.getObjectByName("drift");
    const water = root.getObjectByName("waterline");
    if (water) water.raycast = () => {};
    root.userData.anim = (t = 0) => {
      cap.visible = snow.value > 0.14;
      if (water) {
        water.visible = root.parent?.position.y === SEA_Y - water.position.y && root.parent.scale.x > 0.98;
        water.material.uniforms.clock.value = t;
      }
    };
    root.userData.anim();
  }
  if (id === "cafe" || id === "lighthouse") {
    const light = new THREE.PointLight(id === "cafe" ? 0xffd59a : 0xffe08a, 0, id === "cafe" ? 2.2 : 3);
    if (id === "cafe") light.position.set(-0.28, 1.29, 1.34);
    else light.position.set(...lamps[id]);
    light.userData.night = true;
    root.add(light);
  }
  return { root, restored: true };
}
