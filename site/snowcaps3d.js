import * as THREE from "three";

// All the little ledges share a single mesh. The supports already cast shadows.
export function snowCaps(world, supports, snow, evening) {
  const beds = [];
  let board,
    mesh,
    dirty = true;
  return {
    board(root) {
      board = root;
      dirty = true;
    },
    bed(index, root, rows, cell) {
      beds[index] = root && { root, rows, cell };
      dirty = true;
    },
    update() {
      const visible = snow.value > 0.025;
      if (visible && dirty) {
        const geometry = build(supports, board, beds);
        if (!mesh) {
          mesh = new THREE.Mesh(geometry, powder(snow, evening));
          mesh.name = "Cottage snow";
          mesh.userData.dynamic = mesh.userData.noRigid = mesh.userData.noShadow = true;
          mesh.raycast = () => {};
          world.add(mesh);
        } else {
          mesh.geometry.dispose();
          mesh.geometry = geometry;
        }
        dirty = false;
      }
      if (mesh) mesh.visible = visible;
    },
  };
}

function build({ house, ladder, run, topY }, board, beds) {
  const pos = [],
    indices = [],
    profile = [];
  const { sin, cos, abs, hypot, PI } = Math;
  const point = new THREE.Vector3();
  function grid(root, nx, nz, sample) {
    root.updateMatrix();
    const scale = root.scale.y;
    for (let j = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++) {
        const [x, y, z, drop, shade] = sample(i / nx, j / nz);
        const k = pos.length / 3;
        point.set(x, y, z).applyMatrix4(root.matrix).toArray(pos, pos.length);
        // Cool pockets against the dormer and flue, warm bounce by the door.
        const roof = root === house && z > 0 && y > 0.91;
        const flue = (x - 0.43) ** 2 + (z - 0.226) ** 2;
        const gable = (x + 0.16) ** 2 + (z - 0.38) ** 2;
        const contact = roof ? 0.41 * Math.exp(-19 * flue) + 0.3 * Math.exp(-9 * gable) : 0;
        const warm = root === house ? Math.exp(-3 * ((x + 0.36) ** 2 + (y - 0.55) ** 2 + (z - 0.72) ** 2)) : 0;
        profile.push(drop * scale, shade, contact, warm);
        if (j && i) {
          const a = k - nx - 2;
          indices.push(a, k - 1, a + 1, a + 1, k - 1, k);
        }
      }
    }
  }

  // Roll the last two rings back into the ledge, keeping the lip anchored
  // as the snow thins and the tile edges reappear.
  function blanket(root, nx, nz, cx, cz, rx, rz, depth, surface, sag = 0.09) {
    grid(root, nx, nz, (s, t) => {
      const u = s * 2 - 1,
        v = t * 2 - 1;
      const rim = Math.max(0, 1 - Math.min(nx * Math.min(s, 1 - s), nz * Math.min(t, 1 - t)) * 0.48);
      const wave = 0.64 * sin(12 * u + 3 * v) + 0.36 * cos(21 * u - 11 * v);
      const lip = rim ** 3;
      const x = u * (rx - Math.min(rx * 0.19, depth * 0.26) * lip);
      const z = v * (rz - Math.min(rz * 0.2, depth * 0.26) * lip + depth * sag * wave * rim);
      const swell = 1 + 0.043 * wave + 0.032 * cos(13 * v + 4 * u);
      const h = depth * (swell - (1.04 + wave * sag) * rim * rim);
      return [cx + x, surface(x, z) + h, cz + z, Math.max(0, h) * 0.89, rim];
    });
  }

  // Match the sweep of the painted cabin's eaves and the dormer's cross ridge.
  blanket(
    house,
    34,
    30,
    0,
    0,
    0.855,
    0.666,
    0.132,
    (x, z) => {
      const d = hypot(z, 0.064) / 1.09;
      return 1.45 - 1.33 * d + 0.59 * d * d + 0.108 * (x / 0.816) ** 4 + 0.072 * Math.exp(-48 * z * z);
    },
    0.17,
  );
  blanket(house, 18, 12, -0.207, 0.456, 0.302, 0.292, 0.089, (x) => 1.373 - hypot(x / 1.15, 0.033));
  blanket(house, 16, 8, -0.207, 0.649, 0.351, 0.177, 0.053, (x, z) => 0.763 + 0.115 * cos((PI * x) / 0.642) - 0.17 * z);
  blanket(house, 10, 14, 0.718, 0.074, 0.205, 0.504, 0.065, (x) => 0.695 - x * 0.82);

  // A soft ring on the chimney pot leaves the flue open.
  const ring = [
    [0.114, 1.54],
    [0.138, 1.563],
    [0.121, 1.598],
    [0.091, 1.606],
    [0.064, 1.593],
    [0.075, 1.549],
  ];
  grid(house, 24, 5, (s, t) => {
    const [r, y] = ring[Math.round(t * 5)],
      a = s * PI * 2;
    const k = r / (sin(a) ** 6 + cos(a) ** 6) ** (1 / 6);
    return [
      0.407 + 1.15 * k * cos(a),
      y + 0.005 * cos(5 * a),
      0.193 + k * sin(a),
      Math.max(0, y - 1.554),
      abs(2 * t - 1),
    ];
  });

  const ledge = (x, y, z, w, d, h) => blanket(house, w > d ? 10 : 6, w > d ? 6 : 10, x, z, w, d, h, () => y);
  ledge(0.253, 0.369, 0.501, 0.202, 0.085, 0.055);
  for (const sign of [-1, 1]) {
    ledge(sign * 0.677, 0.369, 0.05, 0.1, 0.173, 0.055);
    ledge(sign * 0.552, 0.314, 0.546, 0.04, 0.15, 0.033);
  }
  ledge(0.311, 0.316, 0.68, 0.248, 0.04, 0.034);
  for (const x of [-0.552, 0.071, 0.552]) ledge(x, 0.37, 0.68, 0.047, 0.046, 0.045);
  ledge(0, 0.12, 0.58, 0.602, 0.161, 0.026);
  for (let i = 0; i < 2; i++) ledge(-0.207, 0.076 - i * 0.033, 0.77 + i * 0.085, 0.259, 0.055, 0.019);

  const pitch = topY / run;
  for (const x of [-0.47, 0.47]) {
    blanket(
      ladder,
      4,
      10,
      x,
      -run / 2,
      0.057,
      run / 2 + 0.046,
      0.048,
      (_, z) => topY / 2 + 0.43 + 0.0375 * hypot(1, pitch) - pitch * z,
    );
    for (const f of [0, 1 / 3, 2 / 3, 1]) blanket(ladder, 4, 4, x, -run * f, 0.07, 0.07, 0.046, () => 0.573 + topY * f);
  }
  if (board) blanket(board, 12, 6, 0, 0.016, 0.46, 0.119, 0.069, (_, z) => 0.77 - 0.24 * z);
  for (const bed of beds) {
    if (!bed) continue;
    const { root, cell, rows } = bed;
    const x = 1.5 * cell + 0.035,
      z = (rows * cell) / 2 + 0.035;
    for (const sign of [-1, 1]) {
      blanket(root, 10, 4, 0, sign * z, x + 0.065, 0.063, 0.055, (u) => 0.139 + 0.032 * (u / (x + 0.065)) ** 12);
      blanket(root, 4, 10, sign * x, 0, 0.061, z + 0.064, 0.053, (_, v) => 0.139 + 0.032 * (v / (z + 0.064)) ** 12);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("profile", new THREE.Float32BufferAttribute(profile, 4));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

function powder(snow, evening) {
  return new THREE.ShaderMaterial({
    uniforms: { snow, evening },
    transparent: true,
    vertexShader: `uniform float snow;
      attribute vec4 profile;
      varying vec3 N, P;
      varying vec3 detail;
      void main(){
        N = normal; P = position; detail = profile.yzw;
        vec3 p = position;
        p.y -= profile.x * (1.-snow);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
      }`,
    fragmentShader: `uniform vec2 evening; uniform float snow;
      varying vec3 N,P;
      varying vec3 detail;
      void main(){
        vec3 n = normalize(N);
        float sun=dot(n,vec3(-.58,.79,.16));
        float light=.31+.55*sun-.46*detail.x-detail.y+.037*sin(P.x*11.+P.z*4.)+.028*cos(19.*P.z);
        float grain=fract(52.982*fract(dot(P.xz,vec2(17.3,12.72))));
        light+=.062*grain;
        vec3 c = mix(vec3(.31,.48,.72),vec3(1.36,1.29,1.16),clamp(light,0.,1.));
        c *= 1. - vec3(.12,.32,.42)*evening.x - vec3(.77,.71,.56)*evening.y;
        c+=vec3(.66,.22,.041)*detail.z*(evening.y+.35*evening.x);
        gl_FragColor = vec4(c,smoothstep(.02,.54,snow));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}
