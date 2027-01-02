// Small, fixed-scale models for the main sea. Each land mass and its props
// share one indexed mesh. +Z faces home, elevations are relative to the lawn.
import * as THREE from "three";
import { paint, SURF_OBC } from "./look3d.js?v=99";

const { sin, cos, PI, exp } = Math,
  TAU = 2 * PI;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn((i * TAU) / n, i));
const wood = 2,
  leaf = 3,
  grit = 4,
  rock = 18;
const oak = 0xa0542e,
  honey = 0xedaa55,
  milk = 0xfff3cf,
  ink = 0x263953,
  gold = 0xffbc32,
  rose = 0xe12d47;

function scenery(toon, snow, time) {
  const mat = toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide });
  mat.customProgramCacheKey = () => "horizon";
  mat.onBeforeCompile = (sh) => {
    SURF_OBC(sh);
    sh.uniforms.uPowder = snow;
    sh.uniforms.uClock = time;
    sh.fragmentShader =
      "uniform float uPowder, uClock;\n" +
      sh.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
        float night=max(max(uEvening.x*.58,uEvening.y),1.-diffuse.r);
        float lamp=vPaint.w;
        float powder=smoothstep(.21,.73,vSurfN.y)*uPowder*vPaint.z;
        vec3 ice=vec3(.84,.92,1.)*(.45+.55*max(0.,vSurfN.y))*(1.-.85*uEvening.y-.55*uEvening.x);
        outgoingLight=mix(outgoingLight,ice,powder*.94);
        if(lamp<0.) outgoingLight+=vec3(1.,.18,.012)*(-lamp)*(.94+.12*sin(uClock*1.7));
        else outgoingLight+=vec3(1.,.39,.068)*lamp*(night+.026);
        #include <opaque_fragment>`,
      );
  };
  return mat;
}

function model(kind, depth, radius) {
  const pos = [],
    colors = [],
    tiles = [],
    paintUV = [],
    indices = [],
    shadows = [],
    lights = [];
  let seed = 173;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const color = new THREE.Color();
  // Vertices carry a paint tile, snow exposure and either lamplight or heat.
  function skin(rows, tint, tile = 0, cover = 0, lit = 0, closed = true) {
    const n = rows[0].length;
    rows.forEach((row, j) => {
      const start = pos.length / 3;
      row.forEach(([x, y, z, k = 1, c = tint, light = lit], i) => {
        pos.push(x, y, z);
        color.setHex(c).multiplyScalar(k);
        colors.push(color.r, color.g, color.b);
        tiles.push(tile);
        paintUV.push(x, y, cover, light);
        if (j && (closed || i < n - 1)) {
          const a = start + i,
            b = start + ((i + 1) % n);
          indices.push(a - n, b - n, a, b - n, b, a);
        }
      });
    });
  }
  function turn(x, y, z, profile, c, tile = 0, n = 12, snow = 0, lit = 0) {
    skin(
      profile.map(([dy, r, k, t]) => ring(n, (a) => [x + r * cos(a), y + dy, z - r * sin(a), k, t])),
      c,
      tile,
      snow,
      lit,
    );
  }
  function box(x, y, z, w, h, d, c, tile = wood, snow = 0, lit = 0, angle = 0) {
    const p = (u, v, l) => [
      x + u * w * cos(angle) - v * h * sin(angle),
      y + u * w * sin(angle) + v * h * cos(angle),
      z + l * d,
      v < 0 ? 0.72 : 1,
    ];
    const face = (a, b, c1, d1) =>
      skin(
        [
          [a, b],
          [c1, d1],
        ],
        c,
        tile,
        snow,
        lit,
        false,
      );
    for (const s of [-0.5, 0.5]) {
      face(p(-s, -0.5, s), p(s, -0.5, s), p(-s, 0.5, s), p(s, 0.5, s));
      face(p(s, -0.5, s), p(s, -0.5, -s), p(s, 0.5, s), p(s, 0.5, -s));
      face(p(-0.5, s, s), p(0.5, s, s), p(-0.5, s, -s), p(0.5, s, -s));
    }
  }
  function pole(a, b, r, c, tile = wood, n = 6) {
    const p = V(...a),
      q = V(...b),
      axis = q.clone().sub(p).normalize();
    const u = axis
        .clone()
        .cross(Math.abs(axis.z) < 0.9 ? V(0, 0, 1) : V(1, 0, 0))
        .normalize(),
      v = axis.clone().cross(u);
    skin(
      [p, q].map((pt, j) =>
        ring(n, (t) => [
          ...pt
            .clone()
            .addScaledVector(u, r * cos(t))
            .addScaledVector(v, r * sin(t))
            .toArray(),
          j ? 1 : 0.68,
        ]),
      ),
      c,
      tile,
    );
  }
  function puff(x, y, z, w, h, d, c, tile = leaf, n = 8, snow = 1, lit = 0) {
    const phase = rnd() * TAU;
    skin(
      [
        [-0.93, 0.17, 0.42],
        [-0.47, 0.91, 0.55],
        [0.31, 1, 1],
        [0.82, 0.66, 1.14],
        [1, 0.01, 1.24],
      ].map(([dy, r, k]) =>
        ring(n, (a) => {
          const f = r * (1 + 0.11 * sin(3 * a + phase) + 0.06 * cos(5 * a - phase));
          return [
            x + w * f * cos(a),
            y + h * (dy + 0.07 * sin(3 * a) * r),
            z - d * f * sin(a),
            k * (0.93 + rnd() * 0.14),
          ];
        }),
      ),
      c,
      tile,
      snow,
      lit,
    );
  }
  const shadow = (x, z, r) => shadows.push([x, z, r]);
  const light = (x, y, z, r) => lights.push([x, y, z, r]);
  function stone(x, y, z, r, moss = false) {
    puff(x, y, z, r, r * 0.85, r * 0.86, [0x827783, 0x776575, 0x695866, 0xa89687][Math.floor(rnd() * 4)], rock);
    if (moss) puff(x, y + r * 0.58, z, r * 0.89, r * 0.38, r * 0.75, 0x8fbb37);
    shadow(x, z, r * 1.3);
  }
  function bush(x, y, z, r, c = 0x60ae36) {
    puff(x, y + r * 0.39, z, r, r * 0.85, r * 0.87, c);
    puff(x + r * 0.75, y + r * 0.23, z + 0.11, r * 0.61, r * 0.57, r * 0.52, 0x98c733, leaf, 6);
    shadow(x, z, r * 1.35);
  }
  function flowers(x, y, z, r, n = 12) {
    for (let j = 0; j < n; j++) {
      const a = rnd() * TAU,
        b = rnd() * r,
        X = x + b * cos(a),
        Z = z + b * sin(a),
        Y = y + 0.04 + rnd() * 0.092;
      const c = [0xffca11, 0xfff8db, 0xff7091, 0xfff7ee][j % 4];
      const size = kind === "pine" ? 0.094 : 0.061;
      skin(
        [
          ring(6, (t) => [X + 0.026 * cos(t), Y - 0.012, Z - 0.023 * sin(t), 1.17, gold]),
          ring(6, (t) => [X + size * cos(t), Y + 0.037 - 0.03 * sin(t), Z - 0.83 * size * sin(t), 1.54]),
        ],
        c,
        0,
        0,
        0.14,
      );
      skin(
        [
          [
            [X - 0.02, y - 0.01, Z],
            [X + 0.02, y - 0.01, Z],
          ],
          [
            [X, Y, Z],
            [X + 0.07, Y - 0.05, Z],
          ],
        ],
        0x569923,
        leaf,
        0,
        0,
        false,
      );
    }
  }
  function pine(x, y, z, h, blue = false, white = false) {
    const green = blue ? [0x08614f, 0x098566, 0x16a076, 0x54bb74] : [0x146440, 0x168846, 0x34a346, 0x79c83d];
    turn(
      x,
      y,
      z,
      [
        [-0.03, h * 0.056],
        [h * 0.51, h * 0.032],
      ],
      oak,
      wood,
      6,
    );
    for (let j = 0; j < 4; j++) {
      const w = h * (0.26 - j * 0.038),
        base = y + h * (0.13 + j * 0.185),
        phase = rnd() * TAU;
      const rows = [
        [0, 0.45, 0.35],
        [0.027, 1, 0.71],
        [0.124, 0.84, 1.08],
        [0.261, 0.42, 0.94],
        [0.36, 0.015, 1.3],
      ];
      skin(
        rows.map(([dy, r, k], i) =>
          ring(14, (a, l) => {
            const scallop = (l % 2 ? 1 : 0.79) + 0.07 * sin(3 * a + phase);
            return [
              x + w * r * cos(a + phase) * scallop,
              base + h * (dy + r * (l % 2 ? -0.037 : 0.017)),
              z - w * r * sin(a + phase) * scallop,
              k,
              white && i >= 2 ? 0xe8faff : green[j],
            ];
          }),
        ),
        green[j],
        leaf,
        1,
      );
    }
    shadow(x, z, h * 0.44);
  }
  function crown(x, y, z, h, pink = false) {
    const palette = pink ? [0xe84f85, 0xff93ad, 0xffbfd0, 0xffdae0] : [0x388941, 0x70b831, 0xb6da35, 0x93c82b];
    turn(
      x,
      y,
      z,
      [
        [-0.05, 0.092 * h],
        [0.62 * h, 0.035 * h],
      ],
      0x823824,
      wood,
      7,
    );
    for (const s of [-1, 1]) pole([x, y + 0.23 * h, z], [x + s * h * 0.27, y + 0.61 * h, z], 0.042 * h, oak);
    for (const [u, v, w, r, i] of [
      [0, 0.6, -0.1, 0.39, 0],
      [-0.24, 0.62, 0.02, 0.25, 1],
      [0.25, 0.65, 0.02, 0.26, 3],
      [0, 0.62, 0.19, 0.23, 1],
      [-0.06, 0.84, 0, 0.31, 2],
    ]) {
      puff(x + u * h, y + v * h, z + w * h, r * h, r * h * 0.91, r * h, palette[i], leaf, 10);
    }
    shadow(x, z, h * 0.49);
  }

  // Irregular shelves meet the same moving breaker all the way around.
  const beach = kind === "palm",
    basalt = kind === "volcano",
    winter = kind === "snow";
  const rim = (a) => 1 + 0.054 * sin(3 * a + depth) + 0.036 * cos(5 * a) + 0.026 * sin(8 * a + 1) + 0.013 * cos(17 * a);
  const edge = (a) => radius * (1 + (rim(a) - 1) * 0.65);
  const lawn = beach ? 0xffe5ab : winter ? 0xecfaff : kind === "sakura" ? 0xb5d754 : 0x99ce40;
  const sand = basalt ? 0x696177 : winter ? 0xcbdbee : 0xffdd9f;
  let stairs;
  function ground(x, y, z, k, c) {
    if (stairs && z > stairs.z - 0.15) {
      const { x: cx, z: start, end } = stairs;
      const into = Math.min(1, Math.max(0, 1.94 - Math.abs(x - cx) / 0.34));
      const bed = Math.max(0.064 - depth, -0.14 - ((depth - 0.14) * (z - start)) / (end - start));
      y += into * (Math.min(y, bed) - y);
    }
    for (const [u, v, s] of shadows) {
      const d = ((x - u) ** 2 + (z - v) ** 2) / (s * s);
      if (d < 3) k *= 1 - 0.88 * exp(-1.63 * d);
    }
    return [x, y, z, Math.max(0.09, k), c];
  }
  function terrace() {
    const n = kind === "pine" ? 80 : beach ? 64 : kind === "reef" ? 32 : 48;
    const rows = beach
      ? [
          [1.03, -0.12, 0xd8af70],
          [0.95, 0.052, sand],
          [0.76, 0.144, lawn],
          [0.58, depth, lawn],
        ]
      : [
          [1.03, -0.14, 0xab9170],
          [0.98, 0.047, sand],
          [0.89, 0.093, sand],
          [0.86, 0.105, 0x7f6b6d],
          [0.86, 0.24 * depth, 0xaa8d7d],
          [0.84, 0.39 * depth, 0xc1aa93],
          [0.79, 0.41 * depth, 0x645468],
          [0.8, 0.54 * depth, 0x83717a],
          [0.785, 0.72 * depth, 0xaa968d],
          [0.75, 0.78 * depth, 0x776570],
          [0.75, 0.86 * depth, winter ? 0xd2e7fb : 0x4c8f38],
          [0.73, 0.97 * depth, lawn],
          [0.68, depth, lawn],
        ];
    const lip = rows.at(-1)[0];
    const ledges = rows.map(([r, h, c], i) =>
      ring(n, (a) => {
        const R =
          r *
          (i < 3 ? edge(a) : radius * rim(a)) *
          (i > 2 && i < rows.length - 1 ? 1 + 0.017 * sin(13 * a + i * 0.8) : 1);
        return ground(
          R * cos(a),
          h - depth + (i > 2 && i < rows.length - 1 ? 0.024 * sin(6 * a + i * 0.43) : 0),
          -R * sin(a),
          0.85 + 0.22 * rnd(),
          c,
        );
      }),
    );
    skin(ledges, sand, beach ? grit : rock, beach ? 0 : 0.65);
    const top = [ledges.at(-1)];
    const count = Math.ceil(radius * 3.4);
    for (let i = 1; i <= count; i++) {
      top.push(
        ring(n, (a) => {
          const r = radius * lip * rim(a) * (1 - i / count);
          const x = r * cos(a),
            z = -r * sin(a);
          return ground(x, 0, z, 0.91 + 0.13 * sin(x * 4 + z * 3) + rnd() * 0.14, lawn);
        }),
      );
    }
    skin(top, lawn, grit, beach ? 0 : 1);
  }
  function steps(x, z, end, n) {
    stairs = { x, z, end };
    const h = (depth - 0.12) / n,
      d = (end - z) / n;
    const masonry = kind === "light",
      gate = kind === "sakura";
    const tread = masonry ? [0x98817c, 0xc7b69e] : winter ? [0x926046, 0xac724e] : [0xb8642a, 0xd88c47];
    const posts = masonry ? ink : gate ? rose : oak;
    for (let i = 0; i < n; i++)
      box(x, -i * h - 0.041, z + i * d, 0.48, 0.158, d + 0.02, tread[i % 2], masonry ? rock : wood, 0.65);
    box(x - 0.255, 0.318, z, 0.116, 0.179, 0.116, gold, 0, 0, 2.4);
    box(x - 0.255, 0.435, z, 0.155, 0.054, 0.155, ink);
    light(x - 0.255, 0.286, z, 0.51);
    for (const X of [x - 0.255, x + 0.255]) {
      for (let i = 0; i < n; i += 3) box(X, -i * h, z + i * d, 0.052, 0.55, 0.052, posts);
      pole([X, 0.23, z], [X, 0.23 - (n - 1) * h, end - d], gate ? 0.043 : 0.027, gate ? rose : masonry ? ink : honey);
    }
    for (let i = 0; i < 6; i++) {
      box(x, 0.14 - depth, end + i * 0.14, 0.58, 0.065, 0.135, i % 2 ? 0xb16431 : 0xcd803f, wood, winter ? 0.81 : 0);
      if (i === 0 || i === 5)
        for (const s of [-1, 1])
          turn(
            x + s * 0.3,
            -depth,
            end + i * 0.14,
            [
              [-0.18, 0.044],
              [0.29, 0.044],
              [0.295, 0.001],
            ],
            oak,
            wood,
            7,
          );
    }
    box(x + 0.3, 0.41 - depth, end + 0.7, 0.11, 0.16, 0.11, gold, 0, 0, 3);
    light(x + 0.3, 0.38 - depth, end + 0.7, 0.42);
  }
  function cabin(x, z, s, blue = false) {
    const wall = blue ? milk : 0xe69044,
      trim = blue ? 0x265570 : 0x73342a;
    function plank(u, v, w, a, b, d, c, t = wood, f = 0, glow = 0, rot = 0) {
      box(x + u * s, v * s, z + w * s, a * s, b * s, d * s, c, t, f, glow, rot);
    }
    plank(0, 0.26, 0, 1, 0.56, 0.77, wall);
    plank(0, 0.05, 0, 1.09, 0.12, 0.88, trim);
    plank(0, 0.12, 0.49, 1.1, 0.07, 0.25, honey);
    for (const side of [-1, 1]) {
      plank(0.47 * side, 0.32, 0.394, 0.065, 0.62, 0.065, trim);
      plank(0.27 * side, 0.698, 0, 0.79, 0.1, 1.03, trim, wood, 0, 0, -side * 0.73);
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 6; i++) {
          const c = blue
            ? [0x208699, 0x0a5c79, 0x35aab2]
            : winter
              ? [0x7c143b, 0xc62246, 0xe13142]
              : [0xb51b39, 0xe6363e, 0xf06436];
          plank(
            side * (0.056 + 0.127 * j),
            0.973 - 0.113 * j,
            0.423 - i * 0.17,
            0.215,
            0.062,
            0.168,
            c[Math.floor(3 * rnd())],
            grit,
            winter ? 0.58 : 1,
            0,
            -side * 0.73,
          );
        }
      plank(0.286 * side, 0.725, 0.535, 0.85, 0.058, 0.06, honey, wood, 0.9, 0, -side * 0.73);
      plank(side * 0.312, 0.34, 0.409, 0.25, 0.256, 0.05, trim);
      plank(side * 0.312, 0.34, 0.44, 0.187, 0.19, 0.025, gold, 0, 0, 3.5);
      plank(side * 0.312, 0.34, 0.46, 0.022, 0.2, 0.013, trim);
      plank(side * 0.51, 0.335, 0.03, 0.03, 0.22, 0.23, gold, 0, 0, 3.2);
    }
    plank(0, 1.045, 0, 0.09, 0.068, 1.12, blue ? ink : rose, grit, 1);
    for (let j = 0; j < 5; j++) plank(0, 0.572 + j * 0.088, 0, 1 - j * 0.2, 0.09, 0.81, wall);
    plank(0, 0.313, 0.421, 0.232, 0.423, 0.05, trim);
    plank(0, 0.31, 0.456, 0.18, 0.362, 0.04, blue ? 0x914021 : 0x10635d);
    plank(0.057, 0.29, 0.481, 0.036, 0.035, 0.035, gold);
    puff(x, 0.717 * s, z + 0.414 * s, 0.123 * s, 0.123 * s, 0.034 * s, trim, wood, 10, 0);
    puff(x, 0.717 * s, z + 0.44 * s, 0.093 * s, 0.093 * s, 0.022 * s, gold, 0, 10, 0, 4);
    plank(-0.308, 0.924, -0.14, 0.157, 0.442, 0.175, 0x874136, rock);
    plank(-0.308, 1.152, -0.14, 0.201, 0.091, 0.21, 0xc6744a, rock, 1);
    light(x, 0.4 * s, z + 0.62 * s, 0.88 * s);
    shadow(x, z, s * 1.09);
    return [x - 0.308 * s, 1.2 * s, z - 0.14 * s];
  }
  function tower(x, z) {
    const band = (y, h, r, t, c, glow = 0) =>
      turn(
        x,
        y,
        z,
        [
          [0, r, 0.68],
          [h, t, 1.07],
          [h + 0.002, 0.001],
        ],
        c,
        grit,
        18,
        0,
        glow,
      );
    band(0, 0.18, 0.48, 0.45, 0x575065);
    band(0.18, 0.075, 0.455, 0.44, honey);
    for (let i = 0; i < 4; i++)
      band(0.25 + i * 0.325, 0.325, 0.39 - i * 0.036, 0.354 - i * 0.036, i % 2 ? 0xd7283b : milk);
    band(1.55, 0.083, 0.29, 0.418, ink);
    band(1.633, 0.045, 0.414, 0.414, gold);
    band(1.68, 0.304, 0.223, 0.223, 0xffe093, 5);
    for (const a of ring(12, (t) => t)) {
      const X = x + 0.389 * cos(a),
        Z = z + 0.389 * sin(a);
      pole([X, 1.66, Z], [X, 1.846, Z], 0.014, ink);
    }
    for (const a of ring(6, (t) => t)) {
      const X = x + 0.224 * cos(a),
        Z = z + 0.224 * sin(a);
      pole([X, 1.66, Z], [X, 2, Z], 0.024, ink);
    }
    turn(
      x,
      1.826,
      z,
      [
        [0, 0.377],
        [0, 0.409],
        [0.028, 0.409],
        [0.028, 0.377],
        [0, 0.377],
      ],
      ink,
      0,
      18,
    );
    turn(
      x,
      1.985,
      z,
      [
        [0, 0.001],
        [0, 0.339],
        [0.048, 0.356],
        [0.086, 0.303],
        [0.191, 0.201],
        [0.256, 0.051],
      ],
      0x166378,
      grit,
      18,
      1,
    );
    band(2.24, 0.125, 0.026, 0.024, gold);
    puff(x, 2.36, z, 0.06, 0.072, 0.06, gold, 0, 8, 0);
    box(x, 0.41, z + 0.373, 0.229, 0.423, 0.082, ink);
    box(x, 0.412, z + 0.421, 0.15, 0.337, 0.03, 0x18798b);
    box(x, 0.53, z + 0.44, 0.105, 0.088, 0.025, gold, 0, 0, 2);
    for (const [y, d] of [
      [0.763, 0.34],
      [1.31, 0.287],
    ]) {
      puff(x, y, z + d, 0.087, 0.098, 0.038, ink, 0, 9, 0);
      puff(x, y, z + d + 0.023, 0.055, 0.063, 0.029, gold, 0, 9, 0, 2);
    }
    shadow(x, z, 0.7);
    light(x, 1.83, z, 0.7);
  }
  function palm(x, y, z, s, lean) {
    const X = x + s * lean,
      Y = y + 1.68 * s;
    skin(
      Array.from({ length: 19 }, (_, j) => {
        const t = j / 18,
          r = (0.094 - 0.047 * t) * s * (j % 2 ? 1 : 1.23);
        return ring(7, (a) => [
          x + s * lean * (1 - (1 - t) ** 2) + r * cos(a),
          y + 1.68 * s * t,
          z - r * sin(a),
          j % 2 ? 0.52 : 1.32,
        ]);
      }),
      0xb27039,
      wood,
    );
    shadow(x, z, s * 0.41);
    shadow(X, z, s * 1.04);
    for (const a of ring(3, (t) => t))
      puff(
        X + 0.1 * s * cos(a),
        Y - 0.13 * s,
        z + 0.11 * s * sin(a),
        0.087 * s,
        0.117 * s,
        0.093 * s,
        0x995123,
        grit,
        7,
        0,
      );
    // Arching midribs with paired, split leaflets.
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4,
        u = cos(a),
        v = sin(a),
        high = i > 6;
      const L = s * (high ? 0.69 : 0.99) * (0.88 + 0.26 * rnd()),
        sag = high ? 0.16 : 0.49 + rnd() * 0.24;
      const base = high ? 0x8dcf22 : i % 2 ? 0x22a449 : 0x04875a;
      function blade(t, w) {
        const d = w * sin(PI * t) ** 0.6 * 0.226 * s * (high ? 0.66 : 1),
          l = t * L + 0.21 * Math.abs(d);
        return [
          X + l * u + d * v,
          Y + s * (sin(t * PI * 0.91) * (high ? 0.55 : 0.36) - sag * t * t) - 0.54 * Math.abs(d),
          z + l * v - d * u,
          0.59 + t * 0.57 + (!w ? 0.32 : 0),
        ];
      }
      const rows = [];
      for (let j = 0; j <= 14; j++)
        rows.push([blade(j / 14, j % 2 ? 1 : 0.38), blade(j / 14, 0), blade(j / 14, j % 2 ? -1 : -0.38)]);
      skin(rows, base, grit, 0.36, 0, false);
    }
  }
  function parasol(x, z) {
    pole([x, 0, z], [x, 0.89, z], 0.029, oak);
    for (const a of ring(10, (t) => t)) {
      const c = cos(a * 5) > 0 ? 0xfa2953 : milk;
      skin(
        [
          [0.01, 0.925],
          [0.3, 0.853],
          [0.564, 0.686],
          [0.55, 0.636],
        ].map(([r, h], i) =>
          [-1, 0, 1].map((k) => {
            const t = a + (k * PI) / 10;
            return [x + r * cos(t), h + (k ? 0 : i === 3 ? -0.046 : 0.016), z - r * sin(t), i === 3 ? 0.72 : 1];
          }),
        ),
        c,
        grit,
        0,
        0,
        false,
      );
    }
    puff(x, 0.94, z, 0.05, 0.065, 0.05, gold, 0);
    shadow(x, z, 0.67);
  }
  function skiff(x, y, z) {
    const hull = [
      [0.34, 0, oak],
      [0.83, 0.067, 0x0b7387],
      [1, 0.18, 0x1daeb5],
      [1, 0.222, milk],
      [0.87, 0.228, honey],
      [0.79, 0.108, oak],
      [0.01, 0.101, 0x873a16],
    ];
    skin(
      hull.map(([r, h, c]) =>
        ring(20, (a) => {
          const u = r * cos(a),
            v = r * sin(a);
          return [x + 0.63 * u + 0.085 * v, y + h + 0.09 * u * u, z + 0.18 * u - 0.25 * v, 1, c];
        }),
      ),
      oak,
      wood,
    );
    for (const i of [-1, 1]) box(x + i * 0.181, y + 0.197, z + i * 0.052, 0.105, 0.044, 0.367, honey);
    pole([x - 0.41, y + 0.295, z + 0.1], [x + 0.47, y + 0.294, z + 0.02], 0.018, oak);
    box(x + 0.449, y + 0.293, z + 0.02, 0.22, 0.034, 0.086, honey);
    puff(x + 0.459, y + 0.359, z + 0.124, 0.047, 0.06, 0.045, gold, 0, 7, 0, 2.1);
    light(x + 0.41, y + 0.265, z + 0.09, 0.56);
    for (const i of [-1, 0, 1]) shadow(x + i * 0.32, z + i * 0.09, 0.32);
  }
  function volcano() {
    const lava = 0xff5714;
    function point(t, a) {
      const k = 1 - t,
        r =
          0.408 +
          1.07 * t ** 1.56 +
          0.096 * sin(5 * a + 0.4) * (0.32 + t) +
          0.057 * sin(9 * a - t * 3) +
          0.035 * sin(15 * a + t * 3);
      return [r * cos(a) - 0.21 * k, 1.93 * k + 0.092 * cos(3 * a) * k + 0.048 * sin(7 * a + k) * k, r * sin(a) - 0.23];
    }
    const rows = [];
    for (let i = 13; i >= 0; i--) {
      const t = i / 13;
      rows.push(
        ring(44, (a) => {
          const p = point(t, -a);
          const c = i === 0 ? lava : i === 1 ? 0xa73328 : i < 5 ? 0x643744 : i > 11 ? 0x493d4e : 0x625067;
          return [...p, 0.8 + 0.27 * rnd() + 0.14 * sin(a * 7 + i), c, i === 0 ? -1.8 : i === 1 ? -0.17 : 0];
        }),
      );
    }
    rows.push(
      ring(44, (a) => {
        const [x, y, z] = point(0, -a);
        return [x * 0.77 - 0.05, y - 0.07, z * 0.77 - 0.05, 1, 0xff9b0c, -4];
      }),
      ring(44, () => [-0.21, 1.76, -0.23, 1, 0xffcf36, -6]),
    );
    skin(rows, 0x533548, rock);
    for (const [a, len] of [
      [0.914, 1],
      [1.77, 0.53],
      [2.42, 0.31],
      [-1.42, 0.68],
    ]) {
      const flow = [];
      for (let i = 0; i <= 30; i++) {
        const t = (i * len) / 30,
          b = a + 0.086 * sin(t * 11 + a) + 0.064 * cos(t * 17);
        flow.push(
          [-1, -0.5, 0, 0.5, 1].map((w) => {
            const [x, y, z] = point(t, b + w * (0.128 + 0.026 * sin(t * 22)) * (1 - 0.29 * t));
            return [
              x + 0.031 * cos(b),
              y + 0.047,
              z + 0.031 * sin(b),
              1,
              Math.abs(w) === 1 ? 0xac1c18 : lava,
              -(2.7 - 2.26 * Math.abs(w)),
            ];
          }),
        );
      }
      skin(flow, lava, 0, 0, 0, false);
    }
    for (const a of ring(20, (t) => t)) {
      if (a > 0.61 && a < 1.24) continue;
      const x = 1.27 * cos(a),
        z = 1.16 * sin(a);
      stone(x, 0, z, 0.18 + rnd() * 0.21);
      bush(x, 0.12, z, 0.18 + rnd() * 0.19);
      if (z > 0.25) flowers(x, 0.33, z + 0.13, 0.134, 5);
    }
    palm(-1.11, 0.18, 0.38, 0.73, -0.46);
    palm(1.17, 0.22, 0.09, 0.51, 0.42);
    return [-0.21, 1.92, -0.23];
  }
  function peak(x, z, h, r) {
    const rows = [];
    for (let i = 0; i < 12; i++) {
      const t = i / 11;
      rows.push(
        ring(26, (a) => {
          const f = r * ((1 - t) ** 1.23 + 0.019) * (1 + 0.16 * cos(a * 6 + t) + 0.13 * sin(3 * a + t * 3));
          const frost = t > 0.39 + 0.12 * cos(a * 5) + 0.067 * sin(a * 9);
          return [x + f * cos(a) - t * 0.19, h * t, z - f * sin(a), 0.75 + 0.4 * t, frost ? 0xf4fbff : 0x587597];
        }),
      );
    }
    skin(rows, milk, rock);
  }
  let chimney;
  if (kind === "pine") {
    for (const [x, z, h] of [
      [-2.39, -0.53, 1.56],
      [-1.65, -1.53, 2.33],
      [-0.91, -1.93, 2.55],
      [-0.36, -1.7, 1.47],
      [0.26, -2.33, 1.98],
      [1.66, -1.83, 2.1],
      [2.44, -0.52, 1.54],
      [2.48, 0.47, 1.1],
      [-1.97, 1.51, 1.15],
      [1.88, 1.19, 1.37],
    ]) {
      pine(x, 0, z, h, x < 0);
    }
    for (const [x, z, h] of [
      [-2.31, 0.68, 1.31],
      [1.38, -1.32, 1.58],
      [2.19, -0.91, 1.43],
      [-1.99, -0.27, 1.48],
      [1.83, 1.87, 0.85],
    ])
      crown(x, 0, z, h);
    chimney = cabin(0.14, -0.94, 1.77);
    steps(-0.47, 2.68, 4.34, 13);
    for (const [x, z] of [
      [-1.25, 1.63],
      [0.72, 1.97],
      [1.46, 0.81],
      [-1.58, 0.93],
      [1.64, -0.27],
    ]) {
      flowers(x, 0.04, z, 0.39, 13);
    }
    for (const a of [0.31, 0.46, 0.64, 1.04, 1.17, 2.22, 2.31, 2.49, 2.96]) {
      const r = radius * rim(-a),
        x = cos(a) * r,
        z = sin(a) * r;
      const s = 0.216 + 0.17 * rnd();
      puff(x * 0.73, -0.105, z * 0.73, s, s * 0.82, s, 0x64962e);
      puff(x * 0.759, -0.22, z * 0.759, s * 0.67, s * 0.75, s * 0.65, 0x568932);
      stone(x * 0.85, -0.847, z * 0.85, 0.25 + 0.27 * rnd(), true);
      flowers(x * 0.69, 0.072, z * 0.69, 0.219, 6);
    }
    for (let i = 0; i < 9; i++)
      puff(-0.33 + 0.23 * cos(i * 0.48), 0.01, 0.01 + i * 0.31, 0.246, 0.036, 0.163, 0xf2c084, grit, 7);
    for (const a of ring(20, (t) => t)) {
      if (a > 1.39 && a < 1.99) continue;
      const x = 2.69 * cos(a),
        z = 2.69 * sin(a);
      bush(x, 0, z, 0.19 + rnd() * 0.24);
      flowers(x * 0.862, 0.027, z * 0.862, 0.32, 9);
      stone(x * 1.44, -depth + 0.05, z * 1.44, 0.23 + 0.42 * rnd(), true);
    }
  } else if (kind === "light") {
    tower(-0.31, -0.24);
    cabin(0.663, 0.173, 0.939, true);
    steps(-0.24, 0.91, 2.16, 10);
    pine(-1.05, 0, -0.36, 1.26, true);
    pine(0.47, 0, -0.99, 1.3);
    for (const a of ring(13, (t) => t)) {
      if (a > 1.16 && a < 2.21) continue;
      const x = cos(a),
        z = sin(a);
      bush(x * 1.18, 0, z * 1.18, 0.18 + rnd() * 0.19);
      stone(x * 1.88, -depth + 0.061, z * 1.88, 0.28 + 0.28 * rnd(), true);
      stone(x * 2.25, -depth + 0.012, z * 2.25, 0.14 + 0.211 * rnd());
    }
    flowers(0.53, 0, 0.924, 0.31);
    flowers(-0.919, 0, 0.57, 0.34);
  } else if (beach) {
    palm(-0.54, 0, -0.316, 1.32, -0.59);
    palm(0.474, 0, -0.55, 1.04, 0.57);
    parasol(1.04, 0.27);
    skiff(-0.57, -0.044, 1.54);
    for (const x of [-0.9, 0.81]) {
      bush(x, 0.01, -0.46, 0.39);
      bush(x - 0.34, 0.01, -0.18, 0.27);
      flowers(x, 0.085, 0.08, 0.26, 9);
    }
    for (let j = 0; j < 12; j++) {
      skin(
        [j, j + 1].map((i) => {
          const t = i / 6 - 1;
          return [-1, 0, 1].map((w) => [
            t * 0.891 - 0.081,
            0.342 + 0.41 * t * t + 0.084 * w * w,
            -0.42 + 0.221 * w * (1 - 0.71 * t * t),
          ]);
        }),
        j % 2 ? milk : 0xff6043,
        grit,
        0,
        0,
        false,
      );
    }
    const cord = (t) => [1.15 * t - 0.12, 1.18 + 0.261 * t * t - 0.184 * t, -0.416 - 0.096 * t];
    for (let i = 0; i < 10; i++) {
      const t = i / 5 - 1;
      pole(cord(t), cord(t + 0.2), 0.009, oak, 0, 4);
      if (i) {
        const [x, y, z] = cord(t);
        puff(x, y - 0.037, z, 0.04, 0.056, 0.04, i % 2 ? gold : milk, 0, 6, 0, 2.7);
      }
    }
    light(0, 0.88, -0.41, 1.33);
    light(0.76, 0.36, 0.32, 0.83);
    puff(1.04, 0.56, 0.27, 0.078, 0.105, 0.079, gold, 0, 7, 0, 2);
    for (let j = 0; j < 18; j++) {
      const a = rnd() * PI,
        r = 0.73 + 0.86 * rnd();
      puff(r * cos(a), 0.02, r * sin(a), 0.073, 0.051, 0.057, j % 2 ? 0xff9579 : milk, grit, 6, 0);
    }
  } else if (basalt) {
    chimney = volcano();
  } else if (winter) {
    peak(-0.44, -0.31, 2.16, 1.03);
    peak(0.58, -0.27, 1.44, 0.77);
    for (const [x, z, h] of [
      [-1.03, 0.34, 1.02],
      [-0.65, 0.79, 0.75],
      [1.02, -0.29, 1.08],
      [1, 0.15, 0.91],
    ])
      pine(x, 0, z, h, true, true);
    cabin(0.372, 0.529, 0.81);
    steps(-0.14, 1.16, 1.91, 5);
    for (const [y, r] of [
      [0.138, 0.157],
      [0.349, 0.112],
    ])
      puff(0.9, y, 0.704, r, r, r, 0xfaffff, grit);
    turn(
      0.9,
      0.412,
      0.704,
      [
        [0, 0.122],
        [0.043, 0.116],
        [0.147, 0.063],
      ],
      rose,
    );
    for (const x of [0.858, 0.943]) puff(x, 0.37, 0.803, 0.016, 0.016, 0.016, ink, 0, 5);
  } else if (kind === "sakura") {
    for (const [x, z, h] of [
      [-0.56, -0.389, 1.64],
      [0.535, -0.47, 1.39],
      [-0.919, 0.34, 1.12],
      [0.959, 0.073, 0.889],
    ])
      crown(x, 0, z, h, true);
    for (const s of [-1, 1]) {
      turn(
        s * 0.374,
        0,
        0.663,
        [
          [0, 0.084],
          [0.992, 0.064],
        ],
        rose,
        wood,
      );
      turn(
        s * 0.374,
        0,
        0.663,
        [
          [0, 0.103],
          [0.207, 0.099],
        ],
        ink,
      );
      bush(s * 0.828, 0, 0.719, 0.234, 0xc45a8a);
      flowers(s * 0.63, 0, 0.917, 0.173);
    }
    box(0, 0.733, 0.663, 1.064, 0.077, 0.095, rose);
    for (let j = -3; j <= 3; j++) {
      const y = 0.949 + 0.067 * (j / 3) ** 2;
      box(j * 0.176, y, 0.663, 0.181, 0.111, 0.156, rose, wood, 0, 0, 0.084 * j);
      box(j * 0.176, y + 0.075, 0.663, 0.202, 0.058, 0.217, ink, wood, 1, 0, 0.084 * j);
    }
    box(0, 0.84, 0.676, 0.129, 0.189, 0.1, gold);
    box(0, 0.84, 0.734, 0.084, 0.157, 0.016, ink);
    steps(0, 1.144, 1.871, 6);
    for (const x of [-0.55, 0.55]) {
      turn(
        x,
        0,
        0.55,
        [
          [0, 0.134],
          [0.084, 0.12],
          [0.096, 0.054],
          [0.21, 0.067],
          [0.21, 0.124],
          [0.242, 0.124],
        ],
        0x887882,
        rock,
        8,
      );
      box(x, 0.311, 0.55, 0.144, 0.15, 0.144, gold, 0, 0, 2.6);
      turn(
        x,
        0.38,
        0.55,
        [
          [0, 0.185],
          [0.041, 0.163],
          [0.081, 0.059],
          [0.144, 0.03],
        ],
        ink,
        rock,
        6,
        1,
      );
      light(x, 0.312, 0.55, 0.68);
    }
    for (const x of [-0.92, 0.92]) bush(x * 0.61, 0.032, -0.46, 0.38, 0xf983ae);
  } else {
    for (const a of ring(8, (t) => t)) stone(0.68 * cos(a), -0.409, 0.68 * sin(a), 0.156 + rnd() * 0.19, true);
    bush(-0.351, 0, -0.236, 0.221);
    flowers(0.23, 0.01, 0.329, 0.136, 8);
    turn(
      0,
      0,
      0,
      [
        [0, 0.18],
        [0.081, 0.239],
        [0.123, 0.207],
        [0.061, 0.149],
        [0.054, 0.001],
      ],
      0xb07139,
      wood,
      11,
    );
    for (const a of ring(10, (t) => t)) {
      pole([0.214 * cos(a), 0.047, 0.214 * sin(a)], [0.245 * cos(a + 0.89), 0.106, 0.245 * sin(a + 0.89)], 0.019, honey);
    }
    for (const x of [-0.095, 0.036]) puff(x, 0.115, 0.117, 0.055, 0.074, 0.054, 0xb8f4ea, grit, 7, 0);
  }
  terrace();
  for (let i = 0; i < pos.length; i += 3) {
    const j = (i / 3) * 4 + 3;
    if (paintUV[j] !== 0) continue;
    for (const [x, y, z, r] of lights)
      paintUV[j] += 0.45 * exp((-3 * ((pos[i] - x) ** 2 + (pos[i + 1] - y) ** 2 + (pos[i + 2] - z) ** 2)) / (r * r));
  }
  const geo = new THREE.BufferGeometry();
  geo.setIndex(indices);
  for (const [name, data, size] of [
    ["position", pos, 3],
    ["color", colors, 3],
    ["surf", tiles, 1],
    ["paintUV", paintUV, 4],
  ])
    geo.setAttribute(name, new THREE.Float32BufferAttribute(data, size));
  geo.computeVertexNormals();
  return { geo, edge, chimney };
}

// Keep each existing ring's opacity and swell, feather the edge into a shoal.
function shore(edge, tropical) {
  const p = [],
    c = [],
    idx = [],
    n = 72;
  const bands = [
    [0.919, 0x6ef6df, 0.7],
    [1, 0xc3ffff, 1],
    [1.022, 0xffffff, 1],
    [1.052, 0x3effec, tropical ? 1.05 : 0.82],
    [tropical ? 1.24 : 1.106, 0x14eddb, tropical ? 0.72 : 0.56],
    [tropical ? 1.56 : 1.19, 0x14dfec, 0],
  ];
  bands.forEach(([r, tint, alpha], j) => {
    const color = new THREE.Color(tint);
    for (let i = 0; i < n; i++) {
      const a = (i * TAU) / n,
        b = edge(a) * r * (1 + 0.008 * cos(a * 19 + j));
      p.push(b * cos(a), b * sin(a), 0);
      c.push(color.r, color.g, color.b, alpha * (0.83 + 0.17 * sin(12 * a + j)));
      const k = i + j * n,
        l = ((i + 1) % n) + j * n;
      if (j) idx.push(k - n, k, l, k - n, l, l - n);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 4));
  return g;
}

function smoke(at, large, time) {
  const g = new THREE.BufferGeometry(),
    n = large ? 17 : 11;
  g.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(Array.from({ length: n }, (_, i) => [i / n, large ? 1 : 0.49, 0]).flat(), 3),
  );
  const m = new THREE.PointsMaterial({ size: 1, transparent: true, depthWrite: false });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uClock = time;
    sh.uniforms.uHour = paint.evening;
    sh.vertexShader =
      "uniform float uClock; varying float life;\n" +
      sh.vertexShader
        .replace(
          "#include <begin_vertex>",
          `
      life=fract(position.x+uClock*.184);
      float k=life;
      vec3 transformed=position.y*vec3(.77*k*k+.073*sin(k*9.+uClock),1.82*k,.082*cos(k*6.+uClock));`,
        )
        .replace("gl_PointSize = size;", "gl_PointSize=size*position.y*(.38+life*.91);");
    sh.fragmentShader =
      "varying float life; uniform vec2 uHour;\n" +
      sh.fragmentShader.replace(
        "#include <color_fragment>",
        `
      float r=length(gl_PointCoord-.5);
      diffuseColor.a *= (1.-smoothstep(.12,.5,r))*.44*(1.-life);
      diffuseColor.rgb=mix(vec3(1.,.90,.73),vec3(.34,.4,.58),uHour.y);`,
      );
  };
  const plume = new THREE.Points(g, m);
  plume.position.set(...at);
  g.boundingSphere = new THREE.Sphere(V(0, 0.85, 0), 1.82);
  plume.raycast = () => {};
  return plume;
}

const sizes = { pine: 4.54, light: 2.24, palm: 2.87, reef: 1.02, volcano: 2.12, sakura: 2.08, snow: 2.02 };
export function upgrade({ root, kind, top, land, props, foam, perch, beamPivot, beam, glow }, toon, snow, time) {
  const yaw = root.userData.it ? Math.atan2(-root.position.x, -root.position.z) : 0;
  const { geo, edge, chimney } = model(kind, top - foam.position.y + 0.015, sizes[kind]);
  const mat = scenery(toon, snow, time);
  const plume = chimney && smoke(chimney, kind === "volcano", time);
  const breaker = shore(edge, kind === "palm");
  // The weather controller may already hold the original material's color.
  if (kind === "pine") mat.color = land.material.color;
  land.geometry.dispose();
  if (root.userData.it) land.material.dispose();
  land.geometry = geo;
  land.material = mat;
  land.name = "horizon-" + kind;
  land.position.y = top;
  land.rotation.y = yaw;
  if (root.userData.it) root.userData.it.geo = geo;
  if (plume) {
    if (kind === "volcano") Object.assign(plume.userData, { what: "farisland", id: kind });
    land.add(plume);
  }
  if (perch) {
    perch.rotation.y = yaw - 0.42;
    perch.position.y = top + 0.198;
  }
  if (beamPivot) {
    beamPivot.position.set(-0.31, 1.83, -0.24);
    glow.position.copy(beamPivot.position);
    beam.material.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace(
        "#include <color_fragment>",
        "#include <color_fragment>\ndiffuseColor.a*=smoothstep(0.,.84,vUv.y);",
      );
    };
    beam.material.defines = { USE_UV: "" };
    beam.material.needsUpdate = true;
    land.add(beamPivot, glow);
  }
  foam.geometry.dispose();
  foam.geometry = breaker;
  foam.rotation.set(-PI / 2, yaw, 0, "YXZ");
  foam.material.vertexColors = true;
  foam.material.needsUpdate = true;
  for (const obj of props) root.remove(obj);
  for (const obj of props)
    obj.traverse((m) => {
      if (m.isMesh) m.geometry.dispose();
      if (root.userData.it) m.material?.dispose();
    });
}
