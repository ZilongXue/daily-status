import * as THREE from "three";
import { workshop, painted, tau } from "./finery3d.js?v=99";

const { sin, cos } = Math;
export function harvest(item, toon) {
  const batch = workshop(),
    { oval, pipe, skin, build } = batch;
  const berry = item === "snowberry",
    tea = item === "matcha",
    cocoa = item === "cocoa";
  const leaves = berry ? [0x21757b, 0x308994, 0x61b7b8] : cocoa ? [0x14643d, 0x229044, 0x6cae30] : [0x297520, 0x55a52a, 0x87bc26];
  function leaf([x, y, z], a, len, w, lift, bend, c, part = 0) {
    const rows = [];
    for (let i = 0; i <= 4; i++) {
      const t = i / 4,
        s = sin(t * Math.PI),
        r = len * t;
      rows.push(
        [-1, 0, 1].map((k) => {
          const d = k * w * (0.02 + Math.pow(s, 0.74));
          return [
            x + sin(a) * r + cos(a) * d,
            y + lift * t + s * bend + Math.abs(d) * 0.28,
            z + cos(a) * r - sin(a) * d,
            0.52 + 0.54 * t + 0.15 * s,
          ];
        }),
      );
    }
    skin(
      rows,
      (i, j) => (berry && j >= 3 ? (j === 4 ? 0xeafcff : 0xa0d7ea) : i === 1 ? new THREE.Color(c).multiplyScalar(1.32) : c),
      22,
      part,
      false,
    );
  }
  if (tea || berry) {
    // Pairs of clipped fans, with a higher row at the back.
    for (let j = 0; j < 2; j++)
      for (let i = -1; i <= 1; i++) {
        const x = i * 0.263,
          z = 0.136 - j * 0.26,
          y = 0.219 + j * 0.089 - Math.abs(i) * 0.043;
        pipe(
          [
            [x, -0.02, z],
            [x, y, z],
          ],
          [0.034, 0.018],
          0x6c5329,
          0,
          4,
        );
        for (let k = 0; k < 4; k++) leaf([x, y * 0.65, z], k * 1.57 + i * 0.25, 0.179, 0.103, -0.105, 0.042, leaves[k % 2]);
        for (let k = 0; k < 6; k++) {
          const a = (k * tau) / 6 + i * 2 + j * 0.52;
          leaf([x, y * 0.86, z], a, 0.163 + 0.04 * sin(4 * a), 0.086, -0.025 + 0.105 * sin(a * 3.42), 0.097, leaves[(k + j) % 3]);
        }
      }
  } else if (cocoa) {
    pipe(
      [
        [0, -0.035, 0],
        [-0.047, 0.24, 0],
        [0.03, 0.442, 0],
        [0.11, 0.546, 0],
      ],
      [0.102, 0.075, 0.061, 0.026],
      0x843617,
      10,
      8,
    );
    for (let j = 0; j < 5; j++) {
      const a = (j * tau) / 5,
        p = [0.207 * sin(a), 0.415 + 0.047 * sin(4 * a), 0.104 * cos(a)];
      pipe([[0, 0.212, 0], p], [0.042, 0.021], 0x873322, 10, 5);
      for (let i = -2; i <= 2; i++)
        leaf(p, a + i * 0.765, 0.221, 0.082, -0.029 + 0.021 * i + 0.11 * cos(a + i * 0.765), 0.095, leaves[(j + i + 3) % 3]);
    }
    for (let i = 0; i < 7; i++) leaf([0, 0.49, 0], i * 0.9, 0.243, 0.083, -0.065, 0.111, leaves[(i + 1) % 3]);
  } else {
    for (let i = -1; i <= 1; i++) {
      const x = i * 0.227,
        y = 0.505 - 0.089 * Math.abs(i);
      pipe(
        [
          [x * 0.59, -0.034, 0],
          [x, 0.23, 0.037],
          [x, y, -0.03],
        ],
        [0.034, 0.025, 0.014],
        0x587222,
        0,
        5,
      );
      for (let j = 0; j < 14; j++) {
        const a = j * 2.4 + i;
        leaf(
          [x, 0.14 + ((y - 0.14) * j) / 14, 0],
          a,
          0.19 + 0.036 * cos(j),
          0.074,
          j < 10 ? -0.101 : 0.035,
          0.105,
          leaves[(j + 3) % 3],
        );
      }
    }
  }
  if (cocoa)
    for (const [x, y, z] of [
      [-0.122, 0.355, 0.124],
      [0.109, 0.336, 0.114],
      [0.016, 0.425, 0.179],
      [-0.086, 0.339, -0.136],
    ]) {
      pipe(
        [
          [0, y + 0.038, 0],
          [x, y, z],
        ],
        [0.021, 0.013],
        0x90551c,
        10,
        5,
      );
    }
  const ripeStart = batch.count;
  if (tea) {
    for (let j = 0; j < 2; j++)
      for (let i = -1; i <= 1; i++) {
        const x = i * 0.263,
          z = 0.136 - j * 0.26,
          y = 0.219 + j * 0.089 - Math.abs(i) * 0.043;
        for (let k = 0; k < 3; k++)
          leaf([x, y + 0.037, z], k * 2.1 + i, 0.083, 0.045, 0.115 + 0.025 * k, 0.024, k === 1 ? 0xf4f955 : 0xafe730, 1);
      }
    for (let i = -2; i <= 2; i++) leaf([0.142 * i, 0.348, 0.003], i * 2.42, 0.086, 0.042, 0.16, 0.025, 0xd3ff45, 1);
  } else if (berry) {
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.19,
        y = 0.391 - 0.047 * Math.abs(i - 1.5),
        z = i % 2 ? 0.176 : -0.045;
      for (let j = -1; j <= 1; j++) {
        const p = [x + j * 0.054, y - (j === 0 ? 0 : 0.062), z + j * 0.035];
        oval(
          p,
          [0.055, 0.056, 0.053],
          (u, v) => new THREE.Color(0x2247ba).lerp(new THREE.Color(0xf3fcff), Math.max(0, (v - p[1]) / 0.136 + 0.28)),
          24,
          6,
          4,
          0,
          2,
        );
      }
    }
  } else if (cocoa) {
    for (const [x, y, z, a, c] of [
      [-0.165, 0.247, 0.123, 0.35, 0xffb11b],
      [0.147, 0.228, 0.114, -0.3, 0xe5750b],
      [0.004, 0.324, 0.179, 0.08, 0xfb5521],
      [-0.052, 0.231, -0.136, -0.28, 0xffba19],
    ]) {
      skin(
        [0.012, 0.067, 0.084, 0.078, 0.055, 0.017].map((r, j) =>
          Array.from({ length: 16 }, (_, i) => {
            const angle = (tau * i) / 16,
              d = r * (i % 2 ? 0.81 : 1),
              h = (j - 2.5) * 0.048;
            return [x + cos(angle) * d + a * h, y + h, z - sin(angle) * d, i % 2 ? 0.55 : 1.18];
          }),
        ),
        c,
        24,
        2,
        true,
        true,
      );
    }
  } else {
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 0.112,
        y = 0.409 - 0.027 * Math.abs(i - 3) + 0.065 * cos(i * 3),
        z = i % 2 ? 0.176 : 0.119;
      pipe(
        [
          [x, 0.32, 0],
          [x, y + 0.039, z * 0.61],
          [x, y, z],
        ],
        [0.013, 0.012, 0.031],
        0x7aaf28,
        0,
        5,
      );
      pipe(
        [
          [x, y, z],
          [x, y - 0.035, z + 0.015],
          [x - 0.01, y - 0.105, z + 0.022],
          [x + 0.003, y - 0.176, z + 0.027],
          [x + 0.039, y - 0.214, z + 0.039],
          [x + 0.064, y - 0.223, z + 0.04],
        ],
        [0.034, 0.058, 0.049, 0.03, 0.013, 0.002],
        i % 3 === 1 ? 0xff8006 : 0xf31315,
        24,
        7,
        2,
      );
    }
  }
  const g = build(),
    m = painted(
      toon,
      "ripe-garden",
      {},
      `
 if(piece==2.) {
    float sheen=pow(max(0.,dot(normal,normalize(vec3(-.36,.39,1.)))),27.);
    outgoingLight+=vec3(.68,.58,.42)*sheen+.28*vColor.rgb;
 }else{
    float vein=(1.-smoothstep(.012,.083,abs(vPaint.z)))*step(21.5,vSurf);
    outgoingLight+=vColor.rgb*(.097+.13*piece+vein*.38);
 }
 `,
    );
  const mesh = new THREE.Mesh(g, m);
  mesh.castShadow = mesh.receiveShadow = true;
  let ripe,
    shake = 0;
  return {
    mesh,
    pick(taken) {
      if (taken && ripe) shake = 0.36;
      ripe = !taken;
      g.setDrawRange(0, taken ? ripeStart : g.index.count);
    },
    update(dt) {
      if (shake <= 0) return;
      shake = Math.max(0, shake - dt);
      mesh.rotation.z = shake * 0.49 * sin(shake * 38);
    },
  };
}
