import * as THREE from "three";
import { workshop, painted, tau } from "./finery3d.js?v=99";

export function lantern(toon, snow) {
  const { pipe, lathe, oval, build } = workshop();
  const wood = 0xa14d2a,
    bronze = 0x482a2a,
    gold = 0xffb632,
    jade = 0x137779;
  const foot = [0, 0, 0];
  lathe(
    foot,
    [
      [0, 0.113],
      [0.042, 0.111],
      [0.06, 0.087],
      [0.147, 0.073],
      [0.17, 0.056],
    ],
    bronze,
    10,
  );
  lathe(
    foot,
    [
      [0.045, 0.106],
      [0.063, 0.106],
      [0.07, 0.085],
    ],
    gold,
    14,
  );
  lathe(
    foot,
    [
      [0.135, 0.08],
      [0.159, 0.076],
    ],
    gold,
    14,
  );
  pipe(
    [
      [0, 0.12, 0],
      [-0.015, 0.3, 0],
      [-0.1, 0.55, 0],
      [-0.204, 0.746, 0],
      [-0.243, 0.96, 0],
      [-0.241, 1.083, 0],
      [-0.2, 1.19, 0],
    ],
    [0.062, 0.056, 0.05, 0.046, 0.041, 0.038, 0.034],
    wood,
    10,
    9,
  );
  lathe(
    [-0.242, 1.047, 0],
    [
      [0, 0.052],
      [0.029, 0.056],
      [0.044, 0.045],
    ],
    gold,
    14,
  );
  pipe(
    [
      [-0.245, 1.071, 0],
      [-0.228, 1.154, 0],
      [-0.163, 1.236, 0],
      [-0.082, 1.271, 0],
      [0.01, 1.277, 0],
      [0.075, 1.246, 0],
      [0.082, 1.195, 0],
      [0.054, 1.172, 0],
      [0.029, 1.192, 0],
    ],
    [0.038, 0.034, 0.031, 0.027, 0.024, 0.021, 0.016, 0.013, 0.01],
    bronze,
    10,
  );
  pipe(
    [
      [-0.228, 1.074, 0],
      [-0.164, 1.11, 0],
      [-0.112, 1.173, 0],
      [-0.119, 1.211, 0],
      [-0.156, 1.21, 0],
      [-0.164, 1.186, 0],
    ],
    0.012,
    bronze,
    10,
    5,
  );
  lathe(
    foot,
    [
      [1.116, 0.023],
      [1.258, 0.014],
    ],
    gold,
    14,
    6,
  );
  const center = [0, 0.945, 0];
  lathe(
    center,
    [
      [-0.155, 0.016],
      [-0.128, 0.058],
      [-0.118, 0.105],
      [-0.1, 0.118],
      [-0.084, 0.1],
    ],
    bronze,
    10,
  );
  lathe(
    center,
    [
      [-0.113, 0.113],
      [-0.097, 0.12],
      [-0.09, 0.11],
    ],
    gold,
    14,
  );
  lathe(
    center,
    [
      [-0.094, 0.089],
      [-0.065, 0.109],
      [0.012, 0.121],
      [0.081, 0.117],
      [0.1, 0.098],
    ],
    0xffce65,
    24,
    12,
    1,
  );
  for (let i = 0; i < 4; i++) {
    const a = (tau * (i + 0.5)) / 4;
    pipe(
      [
        [-0.104, 0.106],
        [-0.031, 0.122],
        [0.073, 0.127],
        [0.108, 0.124],
      ].map(([h, r]) => [r * Math.sin(a), 0.945 + h, r * Math.cos(a)]),
      0.009,
      bronze,
      10,
      5,
    );
  }
  lathe(
    center,
    [
      [0.087, 0.124],
      [0.098, 0.158],
      [0.113, 0.159],
    ],
    gold,
    14,
    12,
  );
  lathe(
    center,
    [
      [0.106, 0.163],
      [0.129, 0.147],
      [0.149, 0.098],
      [0.178, 0.05],
      [0.194, 0.036],
    ],
    jade,
    25,
    12,
  );
  oval([0, 1.14, 0], [0.038, 0.033, 0.038], gold, 14, 8, 4);
  oval([0, 0.785, 0], [0.027, 0.04, 0.027], gold, 14, 7, 4);
  // Willow basket hung against the bend in the standard.
  const pot = [0.061, 0.455, 0.032];
  lathe(
    pot,
    [
      [0, 0.059],
      [0.027, 0.089],
      [0.104, 0.115],
      [0.12, 0.108],
    ],
    0xec8c38,
    10,
    10,
    2,
  );
  for (const [h, r] of [
    [0.033, 0.094],
    [0.102, 0.117],
  ])
    lathe(
      pot,
      [
        [h, r],
        [h + 0.015, r + 0.003],
      ],
      0xffc858,
      10,
      10,
    );
  pipe(
    [
      [-0.112, 0.602, 0],
      [0.085, 0.59, 0],
      [0.166, 0.546, 0],
    ],
    0.012,
    bronze,
    10,
    5,
  );
  for (let i = 0; i < 10; i++) {
    const a = (tau * i) / 10;
    oval(
      [0.062 + 0.094 * Math.sin(a), 0.584 + 0.024 * Math.cos(a * 4), 0.04 + 0.09 * Math.cos(a)],
      [0.055, 0.033, 0.043],
      i % 2 ? 0x9ac638 : 0x3b982a,
      22,
      5,
      3,
      Math.sin(i),
    );
  }
  for (const [x, y, z, c] of [
    [-0.03, 0.614, 0.139, 0xff4157],
    [0.075, 0.644, 0.115, 0xffbd16],
    [0.161, 0.598, 0.12, 0xff6086],
    [0.021, 0.647, -0.021, 0xfff2c2],
  ]) {
    for (let i = 0; i < 5; i++) {
      const a = (tau * i) / 5;
      oval([x + 0.026 * Math.sin(a), y + 0.026 * Math.cos(a), z], [0.023, 0.027, 0.016], c, 0, 5, 3, -a);
    }
    oval([x, y, z + 0.016], [0.02, 0.02, 0.014], 0xffaf0d, 0, 5, 3);
  }
  const vine = Array.from({ length: 23 }, (_, i) => {
    const t = i / 22;
    return [-0.238 * t * t - 0.045 * t + 0.066 * Math.cos(16 * t), 0.12 + 0.83 * t, 0.065 * Math.sin(16 * t)];
  });
  pipe(vine, 0.009, 0x529437, 0, 4);
  for (let i = 1; i < 22; i += 2) {
    const [x, y, z] = vine[i],
      s = i % 4 === 1 ? 1 : -1;
    oval([x + s * 0.028, y + 0.022, z + 0.009], [0.026, 0.054, 0.019], i % 3 ? 0x71b52d : 0xb0d943, 22, 5, 3, -s * 0.87);
  }
  const mat = painted(
    toon,
    "garden-lantern",
    { powder: snow },
    `
 float lit=.54*uEvening.x+uEvening.y;
 if(piece==1.){
   float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.7);
   float core=1.-smoothstep(.014,.12,abs(localP.y-.947));
   outgoingLight=vec3(1.,.52,.115)*(.66+core*.66+lit*.87)*(1.-edge*.73)+vec3(.33,.32,.21)*core;
 } else {
   if(piece==2.)outgoingLight*=.94+.18*cos(localP.y*302.+sin(atan(localP.x-.061,localP.z-.032)*14.));
   outgoingLight=mix(outgoingLight,min(outgoingLight,vec3(.54,.29,.19)+vColor.rgb*.32),lit);
   float cap=smoothstep(.48,.91,vSurfN.y+.11*sin(89.*localP.x));
   outgoingLight=mix(outgoingLight,vec3(.91,1.,1.15)*(1.-lit*.57),powder*cap);
   outgoingLight+=lit*vec3(.32,.105,.019)*max(0.,1.-length(localP-vec3(0,.945,0))*2.7);
 }`,
  );
  const mesh = new THREE.Mesh(build(), mat);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
