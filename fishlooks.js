// 鱼 v2 外观表：每种鱼按一种真鱼来做（体型 + 颜色花纹 + 鳍），模型由 fishv2.js 生成。
// 只放鱼（还有一角鲸）；虾蟹章鱼水母海龟鲸鱼、杂物继续用 fish3d.js / fishgen3d.js 里原来的模型。
// 坐标：身体长 L=1，t 从鼻尖 0 到尾柄 1；sy 从腹 -1 到背 1。花纹种类见 fishv2.js 的 compilePat。
const fin = (base, edge = base, ray = base, rays = 8, more = {}) => ({ base, edge, ray, rays, ...more });
const mk = (base, o = {}) => ({ ...base, ...o, body: { ...base.body, ...(o.body || {}) }, eye: { ...base.eye, ...(o.eye || {}) } });

/* ---------------------------------------------------------------- 体型模板 */
// 鲤科：背鳍长、尾叉、身体中等
const CARP = { body: { H: 0.22, D: 0.17, W: 0.14, tp: 0.35, ped: 0.32, head: 0.6 }, eye: { style: "gold" }, dorsal: [{ t: [0.36, 0.7], shape: "long", h: 0.1 }], anal: [{ t: [0.72, 0.85], shape: "tri", h: 0.07 }], pelvic: { t: 0.5 }, tail: { shape: "fork", s: 0.32 } };
// 小型鲤科 / 鲦：细长
const MINNOW = { body: { H: 0.15, D: 0.12, W: 0.1, tp: 0.38, ped: 0.38, head: 0.8 }, eye: { style: "silver" }, dorsal: [{ t: [0.45, 0.58], shape: "tri", h: 0.1 }], anal: [{ t: [0.66, 0.8], shape: "tri", h: 0.07 }], pelvic: { t: 0.48 }, tail: { shape: "fork", s: 0.28 } };
// 鲑鳟：背鳍居中 + 脂鳍
const SALMON = { body: { H: 0.17, D: 0.14, W: 0.11, tp: 0.4, ped: 0.34, head: 0.85 }, eye: { style: "gold", fleck: 0.18, ring: 0xd8c896, inner: 0xf0e6c0 }, dorsal: [{ t: [0.38, 0.52], shape: "tri", h: 0.11 }, { t: [0.76, 0.81], shape: "adipose", h: 0.035 }], anal: [{ t: [0.7, 0.8], shape: "tri", h: 0.07 }], pelvic: { t: 0.55 }, tail: { shape: "trunc", s: 0.3 } };
// 鲈形：前面硬棘背鳍 + 后面软背鳍
const PERCH = { body: { H: 0.2, D: 0.16, W: 0.12, tp: 0.38, ped: 0.3, head: 0.9 }, eye: { style: "gold" }, dorsal: [{ t: [0.28, 0.55], shape: "spiny", h: 0.1, spikes: { n: 8, amp: 0.03 } }, { t: [0.55, 0.82], shape: "round", h: 0.09 }], anal: [{ t: [0.66, 0.84], shape: "round", h: 0.08 }], pelvic: { t: 0.36 }, tail: { shape: "notch", s: 0.3 } };
// 鲷：高身、单一长背鳍前棘后软
const BREAM = { body: { H: 0.3, D: 0.25, W: 0.12, tp: 0.4, ped: 0.26, head: 0.9 }, eye: { style: "silver" }, dorsal: [{ t: [0.28, 0.85], shape: "long", h: 0.11, spikes: { n: 11, amp: 0.025 } }], anal: [{ t: [0.66, 0.86], shape: "round", h: 0.09 }], pelvic: { t: 0.38 }, tail: { shape: "fork", s: 0.3 } };
// 鲭 / 金枪鱼：纺锤、新月尾、小鳍
const TUNA = { body: { H: 0.17, D: 0.15, W: 0.13, tp: 0.4, ped: 0.12, pedB: 0.12, head: 1.0, tailE: 1.6 }, eye: { style: "big", ring: 0xb8c0c8 }, dorsal: [{ t: [0.3, 0.45], shape: "tri", h: 0.09 }, { t: [0.55, 0.66], shape: "tri", h: 0.08 }], anal: [{ t: [0.6, 0.7], shape: "tri", h: 0.07 }], pelvic: { t: 0.35 }, tail: { shape: "crescent", s: 0.3 } };
// 鲱 / 沙丁：细长侧扁、单背鳍
const HERRING = { body: { H: 0.15, D: 0.15, W: 0.08, tp: 0.4, ped: 0.3, head: 0.9 }, eye: { style: "silver" }, dorsal: [{ t: [0.42, 0.56], shape: "tri", h: 0.08 }], anal: [{ t: [0.74, 0.86], shape: "low", h: 0.04 }], pelvic: { t: 0.5 }, tail: { shape: "deep", s: 0.3 } };
// 珊瑚礁圆盘鱼（蝶鱼、倒吊、神仙）
const REEF = { body: { H: 0.33, D: 0.3, W: 0.09, tp: 0.4, ped: 0.35, head: 0.9, nose: 0.1 }, eye: { style: "gold" }, dorsal: [{ t: [0.25, 0.9], shape: "long", h: 0.12, sink: 0.9 }], anal: [{ t: [0.5, 0.9], shape: "long", h: 0.1, sink: 0.9 }], tail: { shape: "trunc", s: 0.22 }, pec: { s: 0.1 } };
// 鳗：细长、弯、背臀鳍连成一条
const EEL = { body: { H: 0.06, D: 0.055, W: 0.055, tp: 0.25, ped: 0.25, head: 0.75, tailE: 0.9, bend: 0.06, bendN: 1.6, nose: 0.06, NT: 140 }, dorsal: [{ t: [0.3, 0.97], shape: "long", h: 0.03, sink: 0.9 }], anal: [{ t: [0.5, 0.97], shape: "long", h: 0.025, sink: 0.9 }], tail: { shape: "point", s: 0.07, at: 0.97 }, pec: { t: 0.1, s: 0.04, h: 0.012 }, eye: { r: 0.035, t: 0.05, sy: 0.4, style: "bead", ring: 0x8a7a40 }, gill: false, mouth: { len: 0.035, y: -0.1 } };
// 鲨
const SHARK = { body: { H: 0.13, D: 0.11, W: 0.12, tp: 0.35, ped: 0.2, head: 0.75, tailE: 1.1 }, dorsal: [{ t: [0.32, 0.5], shape: "shark", h: 0.18 }, { t: [0.74, 0.8], shape: "shark", h: 0.05 }], anal: [{ t: [0.76, 0.82], shape: "shark", h: 0.04 }], pelvic: { t: 0.6, shape: "tri", h: 0.05 }, pec: { wing: true, t: 0.28, sy: -0.55, s: 0.16 }, tail: { shape: "hetero", s: 0.32 }, gill: false, mouth: false, eye: { r: 0.04, t: 0.12, sy: 0.25, ring: 0x7a8a70, style: "shark" } };
// 鲇：大头扁嘴、长须、臀鳍长
const CAT = { body: { H: 0.15, D: 0.13, W: 0.15, tp: 0.25, ped: 0.25, head: 0.5, tailE: 1, nose: 0.14 }, dorsal: [{ t: [0.3, 0.4], shape: "tri", h: 0.08 }], anal: [{ t: [0.5, 0.93], shape: "long", h: 0.06 }], pelvic: { t: 0.5 }, tail: { shape: "round", s: 0.2 }, eye: { r: 0.03, t: 0.12, sy: 0.45, style: "bead" }, gill: false, mouth: { len: 0.06, y: -0.05 } };

/* ---------------------------------------------------------------- 外观表 */
export const LOOKS = {
  /* ======================== 码头 ======================== */
  crucian: mk(CARP, { // 鲫鱼
    body: { H: 0.25, D: 0.2, W: 0.13 },
    col: { side: 0xb7bfa8, back: 0x5f6a55, belly: 0xf1eedf, pat: [["scales", 0x7c8570, { f: 26 }]] },
    fin: fin(0x8f977f, 0xb8bfa8, 0x6a725c, 10), dorsal: [{ t: [0.34, 0.72], shape: "long", h: 0.09 }], eye: { ring: 0xd9c27a },
  }),
  clown: mk(REEF, { // 公子小丑
    body: { H: 0.22, D: 0.2, W: 0.12, ped: 0.4, head: 0.6, tp: 0.35 },
    col: { side: 0xff8a2a, back: 0xff7a1a, belly: 0xffa04a, pat: [["bars", 0xffffff, { at: [[0.2, 0.28], [0.5, 0.6], [0.9, 0.96]] }], ["bars", 0x1e1a1e, { at: [[0.18, 0.2], [0.28, 0.3], [0.48, 0.5], [0.6, 0.62]], k: 0.8 }]] },
    fin: fin(0xff8a2a, 0x1e1a1e, 0xe06a10, 8, { fade: 3 }), dorsal: [{ t: [0.3, 0.55], shape: "spiny", h: 0.09 }, { t: [0.55, 0.85], shape: "round", h: 0.11 }], anal: [{ t: [0.65, 0.86], shape: "round", h: 0.09 }],
    tail: { shape: "round", s: 0.22 }, pec: { s: 0.11, shape: "fan" }, eye: { ring: 0xff9a3a },
  }),
  puffer: { // 红鳍东方鲀
    body: { H: 0.27, D: 0.3, W: 0.27, tp: 0.4, ped: 0.25, head: 0.35, nose: 0.15, snout: 0.42 },
    col: { side: 0xe8dcae, back: 0x7a6c48, belly: 0xffffff, at: 0.0, pat: [["spots", 0x4a3e28, { f: 13, r: 0.24, sy: [0.2, 1.1], t: [0.16, 0.99] }], ["dots", 0x1e1a14, { at: [[0.36, -0.15, 0.07]], asp: 3 }]] },
    eye: { r: 0.072, sy: 0.4, t: 0.15, ring: 0x6fb06a }, mouth: { y: -0.05, len: 0.03 },
    fin: fin(0xd8c890, 0xf6ecc8, 0xb8a46a, 8), dorsal: [{ t: [0.78, 0.88], shape: "round", h: 0.08 }], anal: [{ t: [0.78, 0.88], shape: "round", h: 0.08 }],
    tail: { shape: "trunc", s: 0.2 }, pec: { s: 0.1, shape: "fan" }, gill: false,
  },
  sardine: mk(HERRING, { // 远东拟沙丁
    col: { side: 0xd8e4ec, back: 0x3f6e9e, belly: 0xfbfdff, at: 0.25, pat: [["dots", 0x23405e, { at: [[0.32, 0.25, 0.025], [0.42, 0.22, 0.022], [0.52, 0.2, 0.02], [0.62, 0.18, 0.018], [0.72, 0.16, 0.016]] }]] },
    fin: fin(0xc8d6e2, 0xe8eff5, 0x9fb2c4, 8), eye: { ring: 0xcad6e0 },
  }),
  mackerel: mk(TUNA, { // 日本鲭
    col: { side: 0xd8e6ec, back: 0x2f8a8e, belly: 0xfafcfd, at: 0.25, pat: [["maze", 0x16343e, { f: 70, w: 0.25, a: 1.5, sy: [0.3, 1.1] }]] },
    fin: fin(0x5a8a90, 0x9cc0c4, 0x3a6a70, 8), eye: { ring: 0xc0d0d4 },
  }),
  toast: mk(TUNA, { // 竹荚鱼
    body: { H: 0.16, D: 0.14, W: 0.1, ped: 0.2, pedB: 0.2 },
    col: { side: 0xc9d7cf, back: 0x58848a, belly: 0xf6f8f2, at: 0.3, pat: [["lateral", 0xb8c2a0, { y: 0.0, slope: -0.4, w: 0.04, t: [0.25, 0.97] }], ["dots", 0x1e2a2e, { at: [[0.26, 0.45, 0.025]] }]] },
    fin: fin(0xc9c9a0, 0xe8e6c8, 0xa8a880, 8), tail: { shape: "fork", s: 0.3 }, eye: { r: 0.075, ring: 0xe6d6a0 },
  }),
  mustache: mk(CARP, { // 太平洋鳕
    body: { H: 0.18, D: 0.16, W: 0.13, tp: 0.3, ped: 0.22, head: 0.8, tailE: 1.1 },
    col: { side: 0xc7b89e, back: 0x7f6f58, belly: 0xf8f4ec, pat: [["spots", 0x6a5a46, { f: 22, r: 0.24, sy: [0.0, 1.1] }], ["lateral", 0xf2eadc, { y: 0.1, w: 0.025 }]] },
    fin: fin(0x9a8a70, 0xc4b498, 0x7a6a54, 8),
    dorsal: [{ t: [0.3, 0.45], shape: "round", h: 0.09 }, { t: [0.5, 0.66], shape: "round", h: 0.07 }, { t: [0.7, 0.86], shape: "round", h: 0.06 }],
    anal: [{ t: [0.5, 0.66], shape: "round", h: 0.06 }, { t: [0.7, 0.86], shape: "round", h: 0.05 }], pelvic: { t: 0.26 },
    tail: { shape: "trunc", s: 0.25 }, extras: [["chin", { col: 0xd8c8b0 }]], eye: { ring: 0xc8b070 },
  }),
  flounder: { // 牙鲆（侧躺，双眼在上）
    a: "flat",
    body: { H: 0.27, D: 0.25, W: 0.07, tp: 0.42, ped: 0.22, head: 0.55 },
    col: { side: 0xcdb48c, back: 0xcdb48c, under: 0xfffaf2, pat: [["spots", 0x9a7a55, { f: 14, r: 0.28 }], ["spots", 0xf0e0c0, { f: 22, r: 0.14, seed: 5 }]] },
    eye: { t: 0.13, sy: 0.55, r: 0.06, ring: 0xc9a060 },
    fin: fin(0xcfb38a, 0xe8d5b2, 0xa98a62, 30),
    dorsal: [{ t: [0.08, 0.92], shape: "long", h: 0.08, sink: 0.92 }], anal: [{ t: [0.22, 0.92], shape: "long", h: 0.07, sink: 0.92 }],
    tail: { shape: "round", s: 0.2 }, pec: { s: 0.08 }, gill: false, mouth: false,
  },
  donut: mk(REEF, { // 人字蝶（细纹蝴蝶鱼）
    body: { H: 0.36, D: 0.33 },
    col: { side: 0xfbf6ec, back: 0xf4eedf, belly: 0xffffff, pat: [["vbars", 0x2a2a30, { t: [0.12, 0.9], n: 9, w: 0.3, wave: 0.12, sy: [-0.4, 1.2] }], ["grad", 0xffd23a, { t: [0.62, 0.8] }], ["bars", 0x1e1e24, { at: [[0.12, 0.2]], sy: [-0.2, 1.2] }]] },
    eye: { t: 0.16, sy: 0.25 }, mouth: { len: 0.05 },
    fin: fin(0xffd23a, 0xffe58a, 0xe0b020, 10, { band: [0x1e1e24, 0.8, 0.06] }),
  }),
  cloud: mk(REEF, { // 银鲳
    body: { H: 0.35, D: 0.33, W: 0.1, tp: 0.42, head: 0.6, nose: 0.15 },
    col: { side: 0xe4eaf0, back: 0xaebdcc, belly: 0xfbfcfe, at: 0.0, pat: [["spots", 0xf6f9fc, { f: 16, r: 0.12, p: 0.4 }]] },
    fin: fin(0xc8d2dc, 0xeef2f6, 0xaab6c4, 10),
    dorsal: [{ t: [0.38, 0.85], shape: "hook", h: 0.2, sink: 0.9 }], anal: [{ t: [0.42, 0.88], shape: "hook", h: 0.18, sink: 0.9 }],
    tail: { shape: "fork", s: 0.3 }, mouth: { len: 0.03 }, eye: { ring: 0xc0ccd8 },
  }),
  garden: mk(EEL, { // 斑点花园鳗
    body: { H: 0.05, D: 0.05, W: 0.05, bend: 0.12, bendN: 1.3 },
    col: { side: 0xfff7ea, pat: [["spots", 0x3a302c, { f: 30, r: 0.2 }]] },
    eye: { r: 0.034, t: 0.045, sy: 0.35, ring: 0x3a302c }, fin: fin(0xfff3e0), dorsal: [], anal: [],
  }),
  koi: mk(CARP, { // 红白锦鲤
    body: { H: 0.235, D: 0.19, W: 0.16, ped: 0.32, head: 0.55 },
    col: { side: 0xfffcf6, back: 0xfff8ef, belly: 0xffffff, pat: [["dots", 0xe8492f, { at: [[0.13, 0.95, 0.075], [0.36, 0.8, 0.095], [0.6, 0.95, 0.085], [0.64, 0.25, 0.05], [0.86, 0.75, 0.05]], asp: 7, wob: 0.16 }]] },
    gillCol: 0xc98d78, mouth: { col: 0xd98c7e },
    fin: fin(0xfff1e8, 0xffd2c0, 0xf0a88c, 12), tail: { shape: "fork", s: 0.34 },
    extras: [["barbels", { list: [[0.03, -0.35, 0.05, 0.9]], col: 0xf6c3ae }]],
  }),
  seahorse: { a: "horse", col: { side: 0xf3a64a, back: 0xe08a30, ring: 0xffd48a, fin: 0xfff3d8, eye: 0xd88a2a } },
  angelfish: mk(REEF, { // 神仙鱼（淡水神仙）
    body: { H: 0.32, D: 0.3, W: 0.07, tp: 0.35 },
    col: { side: 0xf4f1e6, back: 0xd9d2b8, belly: 0xffffff, pat: [["bars", 0x2e2e36, { at: [[0.14, 0.2], [0.42, 0.5], [0.8, 0.84]], sy: [-1.2, 1.2] }]] },
    fin: fin(0xe8e4d8, 0xffffff, 0x3a3a44, 10, { band: [0x2e2e36, 0.35, 0.08] }),
    dorsal: [{ t: [0.3, 0.75], shape: "trail", h: 0.3, sink: 0.9 }], anal: [{ t: [0.35, 0.78], shape: "trail", h: 0.32, sink: 0.9 }],
    pelvic: { t: 0.3, shape: "trail", h: 0.25 }, tail: { shape: "lyre", s: 0.22 },
  }),
  bulb: { // 黄鮟鱇
    body: { H: 0.24, D: 0.22, W: 0.26, tp: 0.25, ped: 0.25, head: 0.5, tailE: 1 },
    col: { side: 0x6a5a62, back: 0x4e4048, belly: 0x9a8a90, pat: [["blotch", 0x3a2e36, { f: 9, r: 0.3 }]] },
    eye: { r: 0.045, t: 0.15, sy: 0.6, ring: 0xc9b04a }, mouth: { len: 0.1, y: -0.1, col: 0x1a1216 },
    fin: fin(0x5a4a52, 0x8a7a80, 0x3a2e36, 6), dorsal: [{ t: [0.7, 0.85], shape: "round", h: 0.06 }], anal: [{ t: [0.72, 0.86], shape: "round", h: 0.05 }],
    tail: { shape: "round", s: 0.16 }, pec: { s: 0.12, shape: "fan", sy: -0.5 },
    extras: [["lure", { glow: 0xfff07a }], ["teeth", { n: 4, y: -0.1, len: 0.03 }]],
  },
  manta: { a: "ray", manta: true, span: 0.95, thick: 0.08, sweep: 0.45, droop: -0.05, head: 0.9, tailLen: 0.5, tailR: 0.02, col: { side: 0x2f3c5a, back: 0x2a3550 }, under: 0xf4f5fa, eye: { r: 0.04 } },
  watermelon: mk(REEF, { // 蓝倒吊（拟刺尾鲷）
    body: { H: 0.27, D: 0.24, W: 0.09, tp: 0.4, ped: 0.32 },
    col: (() => null)(),
    fin: fin(0x2f5fd8, 0x1a2a5a, 0x2a4ab8, 10, { fade: 2.5 }), tail: { shape: "crescent", s: 0.22, base: 0xffd23a, edge: 0x1a2a5a, ray: 0xe8b820 }, pec: { s: 0.11, base: 0xffd23a, edge: 0xffe880 },
  }),
  sunfish: { // 翻车鱼
    body: { H: 0.42, D: 0.42, W: 0.1, tp: 0.45, ped: 0.75, head: 0.5, tailE: 0.6 },
    col: { side: 0xbac9e0, back: 0x8798b8, belly: 0xf1f4fa, pat: [["spots", 0xdfe7f5, { f: 9, r: 0.18, sy: [-0.6, 0.6], p: 0.5 }]] },
    eye: { r: 0.075, sy: 0.2, t: 0.15, ring: 0x8a9ab8 }, mouth: { y: 0, col: 0x6a7898 },
    fin: fin(0x9aaacb, 0xc8d4ea, 0x7d8eb0, 6),
    dorsal: [{ t: [0.55, 0.88], shape: "tri", h: 0.4, sink: 0.7 }], anal: [{ t: [0.55, 0.88], shape: "tri", h: 0.4, sink: 0.7 }],
    tail: { shape: "round", s: 0.13, at: 0.93 }, tailAmp: 0.2, pec: { s: 0.09 },
  },
  swordfish: mk(TUNA, { // 旗鱼
    body: { H: 0.13, D: 0.12, W: 0.1, ped: 0.1, pedB: 0.1 },
    col: { side: 0x8ea8d0, back: 0x2c3e6a, belly: 0xf4f6fa, at: 0.1, pat: [["vbars", 0xa8c8f0, { t: [0.3, 0.85], n: 9, w: 0.2, sy: [-0.3, 0.6] }]] },
    fin: fin(0x2c4a8a, 0x5a7ac0, 0x1a2a5a, 12, { spots: [0x1a2a5a, 40] }),
    dorsal: [{ t: [0.12, 0.7], shape: "sail", h: 0.3 }], anal: [{ t: [0.6, 0.7], shape: "tri", h: 0.06 }], pelvic: { t: 0.3, shape: "trail", h: 0.18 },
    tail: { shape: "crescent", s: 0.34 }, extras: [["sword", { len: 0.32, col: 0x2c3e6a }]], mouth: false,
  }),
  hammer: mk(SHARK, { // 路氏双髻鲨
    col: { side: 0x9fb0c4, back: 0x7f92aa, belly: 0xf4f6f9, at: 0.0, pat: [["gills", 0x6f8098, { t: 0.2, n: 5, gap: 0.022 }]] },
    hammerEyes: 0.26, eye: { r: 0.045, ring: 0x58687a }, fin: fin(0x8597ae, 0x9fb0c4, 0x8597ae, 0),
    dorsal: [{ t: [0.32, 0.5], shape: "shark", h: 0.22 }, { t: [0.74, 0.8], shape: "shark", h: 0.05 }],
    extras: [["hammer", { w: 0.26, col: 0x7f92aa }]],
  }),
  pirate: mk(PERCH, { // 斑马狮子鱼（蓑鲉）
    body: { H: 0.2, D: 0.17, W: 0.12, head: 0.7 },
    col: { side: 0xfbe9dc, back: 0xf3d6c2, belly: 0xfff6ef, pat: [["vbars", 0x9a2a1e, { t: [0.05, 0.96], n: 11, w: 0.45, wave: 0.2 }]] },
    fin: fin(0xfbe6d8, 0xfff4ec, 0x9a2a1e, 8, { spots: [0x9a2a1e, 70] }),
    dorsal: [{ t: [0.22, 0.58], shape: "spiny", h: 0.3, spikes: { n: 12, amp: 0.12 } }, { t: [0.58, 0.85], shape: "round", h: 0.1 }],
    pec: { shape: "long", s: 0.3, h: 0.05, sy: -0.3 }, tail: { shape: "round", s: 0.24 }, eye: { ring: 0xc84a2a },
  }),
  goldkoi: mk(CARP, { // 黄金锦鲤（山吹黄金）
    body: { H: 0.235, D: 0.19, W: 0.16, ped: 0.32, head: 0.55 },
    col: { side: 0xffd75a, back: 0xffc834, belly: 0xfff0b0, pat: [["scales", 0xf0a820, { f: 24, k: 1.4 }]] },
    fin: fin(0xffe27a, 0xfff4c8, 0xf0b830, 12), tail: { shape: "fork", s: 0.36 },
    extras: [["barbels", { list: [[0.03, -0.35, 0.05, 0.9]], col: 0xffd060 }]], eye: { ring: 0xf0a020 },
  }),
  rainbow: mk(EEL, { // 皇带鱼
    body: { H: 0.07, D: 0.06, W: 0.03, tp: 0.15, ped: 0.15, head: 0.8, bend: 0.1, bendN: 1.8, NT: 160 },
    col: { side: 0xe8ecf2, back: 0xc8d0dc, belly: 0xffffff, pat: [["spots", 0x5a6a84, { f: 30, r: 0.18, p: 0.6, sy: [-0.3, 0.8] }]] },
    fin: fin(0xff4a5a, 0xff8a96, 0xd02a3a, 30), dorsal: [{ t: [0.04, 0.97], shape: "long", h: 0.06, sink: 0.9 }], anal: [],
    eye: { r: 0.03, t: 0.04, ring: 0xc8d0dc }, pec: { t: 0.08, s: 0.03, h: 0.01, base: 0xff4a5a },
    extras: [["plume", { list: [[0.04, 0.14, 1.3], [0.05, 0.12, 1.6], [0.06, 0.1, 1.9]], col: 0xff4a5a }]],
  }),
  yellowcroaker: mk(PERCH, { // 大黄鱼
    body: { H: 0.18, D: 0.15, W: 0.11, ped: 0.2, head: 0.6 },
    col: { side: 0xf6d36a, back: 0xb8a070, belly: 0xffe27a, at: 0.35 },
    fin: fin(0xf4c84a, 0xffe08a, 0xd8a830, 10), tail: { shape: "point", s: 0.26 }, eye: { ring: 0xe8c050 }, mouth: { col: 0xd04a3a },
  }),
  hairtail: mk(EEL, { // 带鱼
    body: { H: 0.07, D: 0.06, W: 0.025, tp: 0.2, ped: 0.05, pedB: 0.05, head: 1.2, tailE: 0.7, bend: 0.08, bendN: 1.5 },
    col: { side: 0xe8eef4, back: 0xc4d0dc, belly: 0xffffff, pat: [["lateral", 0xffffff, { y: 0.3, w: 0.05 }]] },
    fin: fin(0xdde6ee, 0xf4f8fb, 0xc4d0dc, 30), dorsal: [{ t: [0.08, 0.97], shape: "long", h: 0.035, sink: 0.9 }], anal: [], tail: { shape: "point", s: 0.03, at: 0.98 },
    eye: { r: 0.035, t: 0.07, ring: 0xf0e6a0 }, mouth: { len: 0.06, y: -0.05 }, extras: [["teeth", { n: 3, y: -0.05, len: 0.02 }]],
  }),
  seabass: mk(PERCH, { // 花鲈
    body: { H: 0.17, D: 0.14, W: 0.11, ped: 0.32, head: 1.0 },
    col: { side: 0xd8e0e4, back: 0x6a7a84, belly: 0xfbfcfc, at: 0.3, pat: [["spots", 0x2a343a, { f: 26, r: 0.15, sy: [0.2, 1.1], p: 0.7 }]] },
    fin: fin(0x8a969c, 0xb8c2c8, 0x6a767c, 10), eye: { ring: 0xd8d0b0 },
  }),
  spanish: mk(TUNA, { // 蓝点马鲛
    body: { H: 0.13, D: 0.12, W: 0.09, ped: 0.08, pedB: 0.08 },
    col: { side: 0xd4e0ea, back: 0x3a5a8a, belly: 0xfafcfd, at: 0.2, pat: [["spots", 0x2a3e6a, { f: 30, r: 0.2, sy: [-0.3, 0.6], t: [0.25, 0.95] }]] },
    fin: fin(0x4a6a9a, 0x8aa6c8, 0x2a4a7a, 8), tail: { shape: "crescent", s: 0.28 },
  }),
  saury: mk(HERRING, { // 秋刀鱼
    body: { H: 0.08, D: 0.07, W: 0.05, tp: 0.45, ped: 0.35, head: 1.3 },
    col: { side: 0xd8e2ec, back: 0x2e4a7a, belly: 0xffffff, at: 0.4, pat: [["region", 0xffd84a, { t: [0.0, 0.03], sy: [-1, 0.2] }]] },
    fin: fin(0x5a7aa8, 0x9ab0cc, 0x3a5a88, 6), dorsal: [{ t: [0.72, 0.8], shape: "tri", h: 0.04 }], anal: [{ t: [0.72, 0.8], shape: "tri", h: 0.035 }],
    tail: { shape: "fork", s: 0.2 }, eye: { r: 0.045, t: 0.1 }, extras: [["snout", { len: 0.04, r: 0.012, r1: 0.004, col: 0xffc840, y: -0.1 }]],
  }),
  anchovy: mk(HERRING, { // 日本鳀
    body: { H: 0.11, D: 0.1, W: 0.07 },
    col: { side: 0xdce6ee, back: 0x4a6a8a, belly: 0xffffff, at: 0.35, pat: [["lateral", 0xc0d8ec, { y: 0.1, w: 0.06 }]] },
    fin: fin(0xc4d2de, 0xe8f0f6, 0x9ab0c4, 6), eye: { r: 0.075, ring: 0xd0dce6 }, mouth: { len: 0.08, y: -0.2 },
  }),
  herring: mk(HERRING, { // 太平洋鲱
    col: { side: 0xd4dee8, back: 0x3e6a84, belly: 0xfbfdff, at: 0.3 }, fin: fin(0xb8c8d6, 0xe0e8f0, 0x8aa0b4, 8), eye: { ring: 0xc8d4de },
  }),
  mullet: mk(MINNOW, { // 鲻鱼
    body: { H: 0.16, D: 0.14, W: 0.12, head: 0.55, nose: 0.15 },
    col: { side: 0xcad2d8, back: 0x5a6a78, belly: 0xf6f8f9, pat: [["hline", 0x6f7f8c, { y: [0.1, 0.16] }], ["hline", 0x6f7f8c, { y: [0.4, 0.46] }], ["hline", 0x6f7f8c, { y: [-0.2, -0.14] }]] },
    fin: fin(0x9aa6b0, 0xc4ccd4, 0x7a868f, 6), dorsal: [{ t: [0.32, 0.42], shape: "spiny", h: 0.08 }, { t: [0.6, 0.7], shape: "tri", h: 0.07 }],
    tail: { shape: "notch", s: 0.3 }, eye: { ring: 0xe0d090 },
  }),
  blackbream: mk(BREAM, { // 黑鲷
    col: { side: 0x6f747a, back: 0x3e4248, belly: 0xb8bcc0, pat: [["vbars", 0x50555c, { t: [0.2, 0.85], n: 6, w: 0.35, sy: [-0.4, 1], k: 0.6 }]] },
    fin: fin(0x4a4e54, 0x7a8088, 0x34383e, 10), eye: { ring: 0xc8b070 },
  }),
  filefish: mk(REEF, { // 绿鳍马面鲀
    body: { H: 0.25, D: 0.22, W: 0.08, tp: 0.45, ped: 0.3, head: 1.2, nose: 0.06 },
    col: { side: 0x8a9aa8, back: 0x5e6e7e, belly: 0xd0d8de, pat: [["blotch", 0x6a7a88, { f: 8, r: 0.3 }]] },
    fin: fin(0x4ab070, 0x8ae0a8, 0x2a9050, 10), dorsal: [{ t: [0.15, 0.2], shape: "tall", h: 0.12 }, { t: [0.5, 0.85], shape: "low", h: 0.07 }],
    anal: [{ t: [0.5, 0.85], shape: "low", h: 0.07 }], tail: { shape: "trunc", s: 0.2 }, eye: { t: 0.2, sy: 0.45, ring: 0x7ad090 }, mouth: { len: 0.03, y: 0 },
  }),
  scorpion: mk(PERCH, { // 褐菖鲉
    body: { H: 0.2, D: 0.15, W: 0.13, head: 0.6, ped: 0.32 },
    col: { side: 0x9a6a4a, back: 0x6a4630, belly: 0xd8b8a0, pat: [["blotch", 0x4a2e20, { f: 10, r: 0.3 }], ["spots", 0xe8d0b8, { f: 28, r: 0.14, p: 0.5 }]] },
    fin: fin(0x8a5a3a, 0xc8a080, 0x5a3a24, 8, { spots: [0x4a2e20, 60] }), eye: { r: 0.08, sy: 0.5, ring: 0xc89050 },
    dorsal: [{ t: [0.2, 0.55], shape: "spiny", h: 0.12, spikes: { n: 10, amp: 0.05 } }, { t: [0.55, 0.85], shape: "round", h: 0.1 }], tail: { shape: "round", s: 0.24 },
  }),
  halfbeak: mk(HERRING, { // 日本下鱵
    body: { H: 0.08, D: 0.07, W: 0.06, tp: 0.5, ped: 0.4 },
    col: { side: 0xd8ecec, back: 0x5aa8a0, belly: 0xffffff, at: 0.3, pat: [["lateral", 0xa8d0e8, { y: 0.05, w: 0.05 }]] },
    fin: fin(0xbcd8d6, 0xe8f4f4, 0x8ab8b6, 6), dorsal: [{ t: [0.72, 0.84], shape: "low", h: 0.04 }], anal: [{ t: [0.7, 0.84], shape: "low", h: 0.04 }],
    tail: { shape: "fork", s: 0.2 }, extras: [["snout", { len: 0.18, r: 0.01, r1: 0.004, col: 0xd04a4a, y: -0.4 }]],
  }),
  flyingfish: mk(HERRING, { // 燕鳐鱼
    body: { H: 0.12, D: 0.11, W: 0.1, head: 0.7 },
    col: { side: 0xd4e2f0, back: 0x2a4a8a, belly: 0xffffff, at: 0.2 },
    fin: fin(0x6a8ad0, 0xb8cef0, 0x3a5aa8, 12), pec: { shape: "long", s: 0.42, h: 0.04, sy: 0.1, tilt: -0.1 },
    pelvic: { t: 0.55, shape: "trail", h: 0.12 }, tail: { shape: "fork", s: 0.3, pts: null }, eye: { r: 0.075 },
  }),
  grouper: mk(PERCH, { // 青石斑
    body: { H: 0.21, D: 0.18, W: 0.14, head: 0.7, ped: 0.33 },
    col: { side: 0x9a8a6a, back: 0x6a5e48, belly: 0xd8ccb4, pat: [["vbars", 0x5a4c38, { t: [0.15, 0.9], n: 6, w: 0.3, sy: [-0.6, 1] }], ["spots", 0xd89a5a, { f: 30, r: 0.12, p: 0.6 }]] },
    fin: fin(0x7a6c52, 0xb8a888, 0x54483a, 10), tail: { shape: "round", s: 0.26 }, mouth: { len: 0.07 }, eye: { ring: 0xc8a060 },
  }),
  porcupine: { // 六斑刺鲀
    body: { H: 0.27, D: 0.27, W: 0.26, tp: 0.4, ped: 0.25, head: 0.45, nose: 0.17 },
    col: { side: 0xe8dcc0, back: 0xc8b48c, belly: 0xffffff, at: 0.0, pat: [["dots", 0x4a3a2a, { at: [[0.35, 0.6, 0.08], [0.55, 0.55, 0.08], [0.3, -0.1, 0.06], [0.6, 0.0, 0.06]] }], ["spots", 0x6a5a44, { f: 30, r: 0.12, sy: [0.0, 1.1] }]] },
    eye: { r: 0.085, sy: 0.35, t: 0.15, ring: 0x6ab0a0 }, mouth: { y: -0.05, len: 0.03 },
    fin: fin(0xe8dcc0, 0xfaf4e8, 0xc8b48c, 8), dorsal: [{ t: [0.78, 0.88], shape: "round", h: 0.08 }], anal: [{ t: [0.78, 0.88], shape: "round", h: 0.08 }],
    tail: { shape: "round", s: 0.2 }, pec: { s: 0.11, shape: "fan" }, gill: false, extras: [["spines", { n: 80, len: 0.07, col: 0xf0e4c8 }]],
  },
  boxfish: { // 粒突箱鲀（黄色）
    body: { H: 0.24, D: 0.23, W: 0.2, tp: 0.4, ped: 0.25, head: 0.35, p: 4.2, nose: 0.12 },
    col: { side: 0xffd83a, back: 0xffcc20, belly: 0xffe680, pat: [["spots", 0xfff6d0, { f: 9.5, r: 0.25, t: [0.3, 0.92] }], ["spots", 0x1e1e28, { f: 9.5, r: 0.16, t: [0.3, 0.92] }]] },
    eye: { r: 0.075, sy: 0.4, t: 0.18, ring: 0x3a3a4a }, mouth: false, extras: [["lips", { y: -0.1, col: 0xffb030, r: 0.025 }]],
    fin: fin(0xffd83a, 0xfff0a0, 0xe0b020, 6), dorsal: [{ t: [0.8, 0.9], shape: "round", h: 0.07 }], anal: [{ t: [0.8, 0.9], shape: "round", h: 0.07 }],
    tail: { shape: "round", s: 0.2 }, pec: { s: 0.08, shape: "fan" }, gill: false,
  },
  parrotfish: mk(PERCH, { // 鹦嘴鱼
    body: { H: 0.22, D: 0.18, W: 0.13, head: 0.55 },
    col: { side: 0x3ac0a0, back: 0x2aa088, belly: 0x8ae0c8, pat: [["scales", 0xff8ab0, { f: 22, k: 1.6 }], ["region", 0x5ab0e8, { t: [0.0, 0.06], sy: [-1, 1] }]] },
    fin: fin(0x4a9ae0, 0xff8ab0, 0x2a7ac0, 10), dorsal: [{ t: [0.25, 0.85], shape: "long", h: 0.06 }], anal: [{ t: [0.62, 0.86], shape: "long", h: 0.05 }],
    tail: { shape: "lyre", s: 0.28 }, eye: { ring: 0xffd23a }, mouth: { col: 0x2a7a8a, len: 0.05, y: -0.2 },
  }),
  wrasse: mk(MINNOW, { // 裂唇鱼
    body: { H: 0.12, D: 0.1, W: 0.08, head: 1.2 },
    col: { side: 0xd8ecfa, back: 0x9ac8f0, belly: 0xffffff, at: 0.2, pat: [["hline", 0x1e1e2a, { y: [-0.1, 0.12], t: [0.03, 1.0] }], ["grad", 0x2a6ad8, { t: [0.55, 0.95], sy: [-1, 0.5] }]] },
    fin: fin(0x8ab8e8, 0xd8ecfa, 0x5a8ac8, 8), dorsal: [{ t: [0.3, 0.88], shape: "low", h: 0.05 }], anal: [{ t: [0.55, 0.88], shape: "low", h: 0.04 }],
    tail: { shape: "round", s: 0.2, band: [0x1e1e2a, 0.4, 0.15] }, eye: { r: 0.06, sy: 0.05 },
  }),
  damsel: mk(REEF, { // 蓝魔雀鲷
    body: { H: 0.22, D: 0.2, W: 0.1, ped: 0.35, head: 0.6 },
    col: { side: 0x2a7af0, back: 0x1a5ad8, belly: 0x5aa0ff, pat: [["spots", 0x8ad0ff, { f: 30, r: 0.12, p: 0.5 }]] },
    fin: fin(0x2a6ae0, 0x7ab8ff, 0x1a4ab8, 10), dorsal: [{ t: [0.3, 0.88], shape: "long", h: 0.08 }], anal: [{ t: [0.6, 0.88], shape: "round", h: 0.08 }],
    tail: { shape: "fork", s: 0.24 }, eye: { ring: 0x1a3a8a },
  }),
  yellowtang: mk(REEF, { // 黄三角倒吊
    body: { H: 0.33, D: 0.3, W: 0.08, tp: 0.4, head: 1.3, nose: 0.05 },
    col: { side: 0xffe02a, back: 0xffd810, belly: 0xffea60, pat: [["dots", 0xffffff, { at: [[0.86, 0.0, 0.02]], asp: 3 }]] },
    fin: fin(0xffe02a, 0xfff080, 0xf0c010, 12), tail: { shape: "trunc", s: 0.22 }, eye: { t: 0.2, sy: 0.35, ring: 0x3a3a3a }, mouth: { len: 0.03, y: 0.0 },
  }),
  skate: { a: "ray", span: 0.6, thick: 0.07, sweep: 0.15, head: 0.7, tailLen: 0.7, tailR: 0.03, tailFins: true, col: { side: 0xb89a70, back: 0x9a7e58, pat: [["spots", 0x6a5236, { f: 12, r: 0.12 }], ["dots", 0x3a4a6a, { at: [[0.46, 0.5, 0.075]], asp: 1.6 }]] }, under: 0xfaf6ee, eye: { r: 0.04, ring: 0xd0a860 } },
  moray: mk(EEL, { // 海鳗（灰海鳗）
    body: { H: 0.07, D: 0.065, W: 0.06 },
    col: { side: 0xb8a88a, back: 0x7a6a50, belly: 0xf2eadc, at: 0.1 }, fin: fin(0x8a7a5e, 0x5a4a38, 0x6a5a44, 30),
    eye: { r: 0.035, t: 0.06, ring: 0xe0c060 }, mouth: { len: 0.06, y: -0.1 }, extras: [["teeth", { n: 3, y: -0.08, len: 0.02 }]],
  }),
  lanternfish: mk(HERRING, { // 灯笼鱼
    body: { H: 0.14, D: 0.13, W: 0.09, head: 0.6 },
    col: { side: 0x6a7a96, back: 0x2a3450, belly: 0xb8c4d8, pat: [["dots", 0x8af0ff, { at: [[0.2, -0.55, 0.018], [0.3, -0.6, 0.018], [0.4, -0.62, 0.018], [0.5, -0.62, 0.018], [0.6, -0.6, 0.018], [0.7, -0.55, 0.016], [0.8, -0.5, 0.016], [0.35, -0.2, 0.016], [0.5, -0.25, 0.016], [0.65, -0.25, 0.016]] }]] },
    fin: fin(0x4a5670, 0x8a96b0, 0x2a3450, 6), dorsal: [{ t: [0.4, 0.55], shape: "tri", h: 0.07 }, { t: [0.78, 0.82], shape: "adipose", h: 0.03 }], eye: { r: 0.09, ring: 0x4a6a9a },
  }),
  mahi: mk(TUNA, { // 鲯鳅
    body: { H: 0.2, D: 0.15, W: 0.08, tp: 0.15, ped: 0.15, pedB: 0.15, head: 0.35, tailE: 1.0, nose: 0.2 },
    col: { side: 0x6ad070, back: 0x2a90c8, belly: 0xffe060, at: 0.05, pat: [["spots", 0x2a70c0, { f: 28, r: 0.12, sy: [-0.5, 0.6], p: 0.6 }]] },
    fin: fin(0x2a8ad0, 0x6ac0f0, 0x1a6ab0, 20), dorsal: [{ t: [0.05, 0.92], shape: "long", h: 0.08 }], anal: [{ t: [0.5, 0.92], shape: "long", h: 0.06 }],
    tail: { shape: "fork", s: 0.34, base: 0x9ad860, edge: 0xffe060 }, eye: { t: 0.15, sy: 0.0 },
  }),
  trevally: mk(TUNA, { // 浪人鲹
    body: { H: 0.25, D: 0.2, W: 0.11, tp: 0.35, head: 0.6, ped: 0.1, pedB: 0.1 },
    col: { side: 0xb4bec8, back: 0x5a6878, belly: 0xeef2f4, at: 0.2, pat: [["spots", 0x2a3038, { f: 40, r: 0.12, p: 0.25 }]] },
    fin: fin(0x5a6470, 0x2a3038, 0x3a4450, 10), dorsal: [{ t: [0.3, 0.42], shape: "spiny", h: 0.07 }, { t: [0.45, 0.85], shape: "hook", h: 0.14 }], anal: [{ t: [0.55, 0.85], shape: "hook", h: 0.11 }],
    tail: { shape: "crescent", s: 0.32 }, mouth: { len: 0.08 },
  }),
  tuna: mk(TUNA, { // 太平洋蓝鳍金枪鱼
    body: { H: 0.2, D: 0.18, W: 0.16 },
    col: { side: 0xb8c4d0, back: 0x1e2e58, belly: 0xf4f6f8, at: 0.25, pat: [["dots", 0xffd23a, { at: [[0.8, 0.55, 0.012], [0.84, 0.5, 0.012], [0.88, 0.45, 0.012], [0.8, -0.55, 0.012], [0.84, -0.5, 0.012], [0.88, -0.45, 0.012]] }]] },
    fin: fin(0x2a3a68, 0x5a6a98, 0x1a2648, 6), tail: { shape: "crescent", s: 0.34 }, pec: { s: 0.14, shape: "long", h: 0.03 },
  }),
  leopardshark: mk(SHARK, { // 豹纹鲨（大斑点）
    body: { H: 0.12, D: 0.1, W: 0.12, head: 0.5 },
    col: { side: 0xe8d8a8, back: 0xd8c488, belly: 0xfaf4e0, pat: [["spots", 0x3a2e20, { f: 18, r: 0.18 }]] },
    fin: fin(0xd8c488, 0xe8d8a8, 0xc8b070, 0, { spots: [0x3a2e20, 40] }), tail: { shape: "hetero", s: 0.45, pts: null },
    dorsal: [{ t: [0.42, 0.55], shape: "round", h: 0.08 }, { t: [0.62, 0.72], shape: "round", h: 0.06 }], extras: [["barbels", { list: [[0.02, -0.4, 0.025, 1.2]], col: 0xd8c488 }]],
  }),
  seadragon: { a: "horse", leafy: 0xd8b04a, leafy2: 0xf0d878, col: { side: 0xe0b860, back: 0xc89a40, ring: 0xf8e0a0, fin: 0xfff3d8, eye: 0xc88a2a, snout: 0xe0b860 } },
  whaleshark: mk(SHARK, { // 鲸鲨
    body: { H: 0.14, D: 0.12, W: 0.15, head: 0.4, nose: 0.15 },
    col: { side: 0x5a6a80, back: 0x3a4a62, belly: 0xf2f4f6, at: 0.0, pat: [["spots", 0xf4f6f8, { f: 24, r: 0.15, sy: [-0.2, 1.1] }], ["vbars", 0xe8ecf2, { t: [0.3, 0.9], n: 9, w: 0.08, sy: [0, 1.1] }]] },
    fin: fin(0x3a4a62, 0x5a6a80, 0x3a4a62, 0, { spots: [0xf4f6f8, 40] }), mouth: { len: 0.03, y: -0.1, col: 0x2a3444 },
    eye: { r: 0.035, t: 0.1, sy: 0.05 }, tail: { shape: "crescent", s: 0.32 },
  }),
  coelacanth: mk(PERCH, { // 矛尾鱼
    body: { H: 0.18, D: 0.16, W: 0.14, head: 0.55, ped: 0.4 },
    col: { side: 0x3a4a78, back: 0x2a3660, belly: 0x5a6a98, pat: [["spots", 0xd8e0f0, { f: 12, r: 0.2, p: 0.5 }]] },
    fin: fin(0x3a4a78, 0x6a7aa8, 0x2a3660, 6, { spots: [0xd8e0f0, 30] }), dorsal: [{ t: [0.32, 0.42], shape: "tall", h: 0.1 }, { t: [0.66, 0.74], shape: "round", h: 0.09 }],
    anal: [{ t: [0.66, 0.74], shape: "round", h: 0.09 }], pelvic: { t: 0.5, shape: "round", h: 0.1 },
    tail: { shape: "lyre", s: 0.3, pts: [[0.1, 0.1], [0.22, 0.3], [0.08, 0.36], [0, 0.5], [-0.08, 0.36], [-0.22, 0.3], [-0.1, 0.1]] }, pec: { shape: "fan", s: 0.14, h: 0.03 }, eye: { ring: 0x9ab0e0 },
  }),

  /* ======================== 瀑布水潭 ======================== */
  carp: mk(CARP, { // 野鲤
    body: { H: 0.22, D: 0.17, W: 0.15 },
    col: { side: 0xd8b878, back: 0x6a6040, belly: 0xf6ead0, pat: [["scales", 0x8a7040, { f: 22, k: 1.3 }]] },
    fin: fin(0xb08850, 0xd8b078, 0x8a6a3a, 12, { base: 0xa07a48 }), anal: [{ t: [0.72, 0.85], shape: "tri", h: 0.07, base: 0xd86a3a, edge: 0xe89060 }],
    tail: { shape: "fork", s: 0.32, base: 0xc87848, edge: 0xe0905a }, extras: [["barbels", { list: [[0.03, -0.35, 0.05, 0.9], [0.06, -0.55, 0.03, 1.2]], col: 0xc8a070 }]], eye: { ring: 0xd8b050 },
  }),
  minnow: mk(MINNOW, { // 䱗（白条）
    col: { side: 0xe4ecf2, back: 0x8aa0b4, belly: 0xffffff, at: 0.3 }, fin: fin(0xd8e0e8, 0xf4f6f8, 0xb8c4d0, 6), eye: { r: 0.07, ring: 0xd8e0e8 },
  }),
  trout: mk(SALMON, { // 山女鳟
    col: { side: 0xd8d4b8, back: 0x6a7058, belly: 0xfaf6ee, pat: [["dots", 0x4a5040, { at: [[0.3, 0.05, 0.04], [0.42, 0.05, 0.04], [0.54, 0.05, 0.04], [0.66, 0.05, 0.04], [0.78, 0.05, 0.035]], asp: 4 }], ["lateral", 0xe89aa8, { y: -0.05, w: 0.05 }], ["spots", 0x3a3e30, { f: 30, r: 0.12, sy: [0.4, 1.1] }]] },
    fin: fin(0xb8b498, 0xe0dcc4, 0x8a8670, 8), eye: { ring: 0xd8c88a },
  }),
  catfish: mk(CAT, { // 鲇鱼
    col: { side: 0x8a8070, back: 0x4e4a40, belly: 0xe8e2d4, pat: [["blotch", 0x3e3a32, { f: 10, r: 0.3, sy: [0, 1.1] }]] },
    fin: fin(0x5e584c, 0x8a8478, 0x4a4438, 10), extras: [["barbels", { list: [[0.04, 0.2, 0.22, 0.3], [0.05, -0.5, 0.08, 1.2]], col: 0x6a6456, r: 0.009 }]],
  }),
  leaf: mk(PERCH, { // 枯叶鱼
    body: { H: 0.22, D: 0.2, W: 0.06, tp: 0.45, head: 1.4, ped: 0.4, nose: 0.06 },
    col: { side: 0xc8963a, back: 0xa8782a, belly: 0xd8a85a, pat: [["lateral", 0x8a5a1a, { y: 0.0, slope: -0.4, w: 0.03, t: [0.0, 0.95] }], ["maze", 0xa87428, { f: 40, w: 0.4, a: 0.5, k: 0.5 }]] },
    fin: fin(0xb8862e, 0xd8a85a, 0x8a5a1a, 6, { fade: 0.8 }), dorsal: [{ t: [0.3, 0.9], shape: "long", h: 0.06 }], anal: [{ t: [0.45, 0.9], shape: "long", h: 0.06 }],
    tail: { shape: "round", s: 0.14, base: 0xe8d8b0, edge: 0xf4ecd8 }, eye: { t: 0.14, r: 0.05, ring: 0x8a5a1a }, extras: [["barbels", { list: [[0.0, -0.7, 0.04, 1.4]], col: 0xa8782a }]],
  }),
  frogfish: mk(EEL, { // 黄鳝
    body: { H: 0.07, D: 0.065, W: 0.065 },
    col: { side: 0xc8a050, back: 0x7a6030, belly: 0xe8d08a, at: 0.0, pat: [["spots", 0x4a3a1e, { f: 34, r: 0.16, sy: [-0.2, 1.1] }]] },
    fin: fin(0x8a6a34), dorsal: [], anal: [], pec: false, tail: { shape: "point", s: 0.03, at: 0.98 }, eye: { r: 0.03, t: 0.06, ring: 0xc8a050 },
  }),
  bubbletea: mk(MINNOW, { // 宽鳍鱲（雄鱼婚姻色）
    body: { H: 0.17, D: 0.14, W: 0.1 },
    col: { side: 0xc8d8e0, back: 0x5a7a8a, belly: 0xfff0f0, pat: [["vbars", 0x3a7ad0, { t: [0.3, 0.92], n: 9, w: 0.35, sy: [-0.5, 0.9] }], ["vbars", 0xff7a8a, { t: [0.35, 0.97], n: 9, w: 0.15, sy: [-0.5, 0.9], k: 0.8 }]] },
    fin: fin(0xd8e8f0, 0xff8a7a, 0x8ab0c8, 8), anal: [{ t: [0.62, 0.82], shape: "trail", h: 0.12, base: 0xff9a8a, edge: 0xffd0c8 }], eye: { ring: 0xff7a6a },
  }),
  inkcarp: mk(PERCH, { // 鳜鱼
    body: { H: 0.22, D: 0.17, W: 0.12, head: 1.0, ped: 0.3 },
    col: { side: 0xc8b88a, back: 0x6a5c3a, belly: 0xf6eed8, pat: [["blotch", 0x3a3020, { f: 9, r: 0.28, sy: [-0.4, 1.1] }], ["lateral", 0x3a3020, { y: 0.55, slope: 0.6, w: 0.05, t: [0.0, 0.4] }]] },
    fin: fin(0xa89870, 0xd8c8a0, 0x5a4c34, 8, { spots: [0x3a3020, 60] }), mouth: { len: 0.08, y: -0.1 }, tail: { shape: "round", s: 0.26 }, eye: { ring: 0xd8a040 },
  }),
  lantern: mk(CARP, { // 红狮头金鱼
    body: { H: 0.3, D: 0.32, W: 0.24, tp: 0.4, ped: 0.25, head: 0.45, nose: 0.17 },
    col: { side: 0xff6a3a, back: 0xff5a2a, belly: 0xffb080, pat: [["scales", 0xd84a1a, { f: 22 }]] },
    fin: fin(0xff7a4a, 0xffd0b0, 0xe85a2a, 12, { wave: 0.03 }), dorsal: [{ t: [0.35, 0.75], shape: "round", h: 0.16 }], anal: [{ t: [0.72, 0.86], shape: "round", h: 0.12 }],
    tail: { shape: "veil", s: 0.42, double: true, wave: 0.05, waves: 3 }, tailAmp: 0.3, eye: { r: 0.07, sy: 0.0, t: 0.16, ring: 0xff9a5a },
    extras: [["wen", { col: 0xff5a2a, puffs: [[0.06, 0.7, 0, 0.07], [0.1, 0.9, 0.06, 0.06], [0.1, 0.9, -0.06, 0.06], [0.17, 1.0, 0, 0.07], [0.04, 0.4, 0.08, 0.05], [0.04, 0.4, -0.08, 0.05]] }]],
  }),
  moonfish: mk(SHARK, { // 中华鲟
    body: { H: 0.11, D: 0.09, W: 0.1, head: 1.3 },
    col: { side: 0x8a8f98, back: 0x5f6672, belly: 0xf2efe8, at: 0.0 }, eye: { r: 0.035, t: 0.16, sy: 0.4, ring: 0x6a6050 },
    fin: fin(0x6a717c, 0x8f96a0, 0x5a606a, 6), dorsal: [{ t: [0.76, 0.86], shape: "tri", h: 0.07 }], anal: [{ t: [0.78, 0.88], shape: "tri", h: 0.05 }], pelvic: { t: 0.62 },
    pec: { wing: true, t: 0.24, sy: -0.6, s: 0.1 }, tail: { shape: "hetero", s: 0.3 },
    extras: [["scutes", { n: 13, col: 0xd8d2c0 }], ["barbels", { list: [[0.06, -0.8, 0.035, 1.4]], col: 0xcfc6b2 }]],
  }),
  grasscarp: mk(CARP, { body: { H: 0.18, D: 0.15, W: 0.14, head: 0.6 }, col: { side: 0xc8c090, back: 0x5a6040, belly: 0xf4ecd0, pat: [["scales", 0x7a7850, { f: 22 }]] }, fin: fin(0x8a8a60, 0xb8b088, 0x6a6a48, 10), dorsal: [{ t: [0.42, 0.56], shape: "tri", h: 0.11 }] }), // 草鱼
  silvercarp: mk(CARP, { body: { H: 0.22, D: 0.2, W: 0.13 }, col: { side: 0xdce4ea, back: 0x8a9aa8, belly: 0xffffff, at: 0.3 }, fin: fin(0xc8d0d8, 0xe8ecf0, 0xa8b4c0, 8), dorsal: [{ t: [0.48, 0.6], shape: "tri", h: 0.1 }], eye: { sy: -0.2, t: 0.13 }, mouth: { y: 0.3, len: 0.05 } }), // 鲢鱼
  bighead: mk(CARP, { body: { H: 0.23, D: 0.2, W: 0.15, head: 0.45, tp: 0.3 }, col: { side: 0xc8ccc4, back: 0x5a6058, belly: 0xf4f4ee, pat: [["blotch", 0x3a4038, { f: 10, r: 0.25, sy: [-0.2, 1.1], t: [0.25, 1] }]] }, fin: fin(0x8a9088, 0xb8bcb4, 0x5a6058, 8), dorsal: [{ t: [0.48, 0.6], shape: "tri", h: 0.1 }], eye: { sy: -0.25, t: 0.12 }, mouth: { y: 0.3, len: 0.06 } }), // 鳙鱼
  moroko: mk(MINNOW, { body: { H: 0.14, D: 0.11 }, col: { side: 0xd8d4c4, back: 0x8a8670, belly: 0xf8f6ee, pat: [["lateral", 0x3a3a34, { y: 0.0, w: 0.035, t: [0.0, 0.95] }], ["scales", 0x8a8670, { f: 28 }]] }, fin: fin(0xc8c4b4, 0xe8e4d8, 0x9a9684, 6) }), // 麦穗鱼
  horsemouth: mk(MINNOW, { body: { H: 0.16, D: 0.13 }, col: { side: 0xc8d8e0, back: 0x4a6a7a, belly: 0xf6f0ec, pat: [["vbars", 0x5a7aa8, { t: [0.3, 0.95], n: 10, w: 0.25, sy: [-0.4, 0.9] }]] }, fin: fin(0xd8e4ea, 0xff9a7a, 0x9ab4c4, 8), mouth: { len: 0.08, y: -0.1, col: 0x3a4a5a } }), // 马口鱼
  gudgeon: mk(MINNOW, { body: { H: 0.13, D: 0.1, W: 0.1, head: 0.6 }, col: { side: 0xd8ccb0, back: 0x8a7a5a, belly: 0xfaf4e8, pat: [["dots", 0x4a3e2e, { at: [[0.3, 0.0, 0.03], [0.42, 0.0, 0.03], [0.54, 0.0, 0.03], [0.66, 0.0, 0.03], [0.78, 0.0, 0.03]], asp: 4 }], ["spots", 0x6a5a40, { f: 30, r: 0.14, sy: [0.3, 1.1] }]] }, fin: fin(0xc8b898, 0xe8dcc4, 0x8a7a5a, 6, { spots: [0x6a5a40, 80] }), eye: { sy: 0.45 } }), // 棒花鱼
  tilapia: mk(PERCH, { body: { H: 0.23, D: 0.19, W: 0.12, head: 0.7 }, col: { side: 0x9aa098, back: 0x5a6058, belly: 0xe8e8e0, pat: [["vbars", 0x6a706a, { t: [0.25, 0.9], n: 8, w: 0.3, k: 0.6 }]] }, fin: fin(0x7a807a, 0xe87a6a, 0x5a605a, 10, { spots: [0xd8d8c8, 70] }), tail: { shape: "trunc", s: 0.26 } }), // 罗非鱼
  loach: mk(EEL, { body: { H: 0.065, D: 0.06, W: 0.06, bend: 0.04, tp: 0.4 }, col: { side: 0xc8b890, back: 0x7a6a4a, belly: 0xf0e8d4, pat: [["spots", 0x4a3e2a, { f: 34, r: 0.18 }]] }, fin: fin(0xb8a880, 0xd8c8a8, 0x7a6a4a, 6, { spots: [0x4a3e2a, 80] }), dorsal: [{ t: [0.45, 0.55], shape: "round", h: 0.05 }], anal: [{ t: [0.7, 0.8], shape: "round", h: 0.04 }], tail: { shape: "round", s: 0.08, at: 0.96 }, extras: [["barbels", { list: [[0.02, -0.3, 0.04, 0.9], [0.03, -0.5, 0.03, 1.2]], col: 0xc8b890, r: 0.005 }]] }), // 泥鳅
  medaka: mk(MINNOW, { body: { H: 0.14, D: 0.13, W: 0.09, head: 0.9, tp: 0.45 }, col: { side: 0xf4e4b0, back: 0xe8c880, belly: 0xfff8e8, at: 0.3 }, fin: fin(0xf8ecc8, 0xfff8e8, 0xe8d090, 8), dorsal: [{ t: [0.68, 0.76], shape: "round", h: 0.06 }], anal: [{ t: [0.5, 0.86], shape: "long", h: 0.06 }], tail: { shape: "trunc", s: 0.22 }, eye: { r: 0.08, sy: 0.4, ring: 0x6ab0e0 } }), // 青鳉
  bream: mk(CARP, { body: { H: 0.32, D: 0.28, W: 0.09, head: 1.1, tp: 0.4 }, col: { side: 0xc8ccc0, back: 0x5a6058, belly: 0xf2f2ea, pat: [["scales", 0x7a8078, { f: 24 }]] }, fin: fin(0x8a9088, 0xb8bcb4, 0x5a6058, 10), dorsal: [{ t: [0.42, 0.54], shape: "tri", h: 0.13 }], anal: [{ t: [0.5, 0.88], shape: "long", h: 0.06 }] }), // 鳊鱼（团头鲂）
  yellowcat: mk(CAT, { body: { H: 0.15, D: 0.13 }, col: { side: 0xe8c040, back: 0x7a6a30, belly: 0xfff0a0, pat: [["blotch", 0x4a3e1e, { f: 9, r: 0.3, sy: [-0.2, 1.1] }]] }, fin: fin(0xc8a040, 0xe8d080, 0x8a6a2a, 8), dorsal: [{ t: [0.3, 0.4], shape: "tri", h: 0.1 }, { t: [0.76, 0.84], shape: "adipose", h: 0.03 }], anal: [{ t: [0.62, 0.86], shape: "long", h: 0.06 }], tail: { shape: "fork", s: 0.24 }, extras: [["barbels", { list: [[0.04, 0.2, 0.09, 0.3], [0.05, -0.5, 0.05, 1.2]], col: 0x7a6a30 }]] }), // 黄颡鱼
  blackcarp: mk(CARP, { body: { H: 0.19, D: 0.16, W: 0.15 }, col: { side: 0x4a5058, back: 0x2a2e34, belly: 0xa8acb0, pat: [["scales", 0x5a6068, { f: 22, k: 1.3 }]] }, fin: fin(0x2e3238, 0x4a5058, 0x1e2226, 10), dorsal: [{ t: [0.42, 0.56], shape: "tri", h: 0.11 }] }), // 青鱼
  culter: mk(HERRING, { body: { H: 0.16, D: 0.15, W: 0.08, head: 1.0 }, col: { side: 0xdce4ea, back: 0x6a7a88, belly: 0xffffff, at: 0.3 }, fin: fin(0xc0c8d0, 0xe8eef2, 0x9aa6b0, 8), dorsal: [{ t: [0.45, 0.56], shape: "tri", h: 0.11 }], anal: [{ t: [0.55, 0.88], shape: "long", h: 0.06 }], eye: { sy: 0.4 }, mouth: { y: 0.3, len: 0.06 } }), // 翘嘴鲌
  snakehead: mk(CAT, { body: { H: 0.14, D: 0.12, W: 0.12, head: 0.8, tp: 0.4 }, col: { side: 0x8a8a70, back: 0x3e4032, belly: 0xe8e6d8, pat: [["blotch", 0x24261e, { f: 8, r: 0.32, sy: [-0.6, 1.1] }]] }, fin: fin(0x5e604c, 0x8a8a70, 0x3e4032, 20, { spots: [0x24261e, 60] }), dorsal: [{ t: [0.25, 0.94], shape: "long", h: 0.06 }], anal: [{ t: [0.5, 0.94], shape: "long", h: 0.05 }], tail: { shape: "round", s: 0.22 }, eye: { r: 0.045 } }), // 乌鳢
  rainbowtrout: mk(SALMON, { col: { side: 0xd4dcd0, back: 0x6a8068, belly: 0xfaf8f2, pat: [["lateral", 0xe86a8a, { y: 0.0, w: 0.1 }], ["spots", 0x2a3028, { f: 34, r: 0.14 }]] }, fin: fin(0xb8c0b0, 0xe0e4d8, 0x8a9480, 8, { spots: [0x2a3028, 60] }), eye: { ring: 0xd8c890 } }), // 虹鳟
  eel: mk(EEL, { col: { side: 0x8a9060, back: 0x3a4430, belly: 0xf2ead0, at: 0.1 }, fin: fin(0x5a6440, 0x8a9060, 0x3a4430, 30), eye: { r: 0.03 } }), // 日本鳗鲡
  coilia: mk(HERRING, { body: { H: 0.11, D: 0.11, W: 0.05, ped: 0.05, pedB: 0.05, head: 0.8, tailE: 0.8 }, col: { side: 0xe8ecf0, back: 0xb0bcc8, belly: 0xffffff, at: 0.3 }, fin: fin(0xd8e0e8, 0xf4f6f8, 0xb8c4d0, 30), anal: [{ t: [0.35, 0.98], shape: "long", h: 0.04, sink: 0.9 }], tail: { shape: "point", s: 0.05, at: 0.98 }, pec: { shape: "long", s: 0.08, h: 0.015 }, eye: { r: 0.06, t: 0.1 } }), // 刀鲚
  yellowcheek: mk(TUNA, { body: { H: 0.14, D: 0.12, W: 0.1, head: 1.2, ped: 0.25, pedB: 0.25 }, col: { side: 0xe8d8a0, back: 0x6a6448, belly: 0xfff4d0, at: 0.35, pat: [["region", 0xf0c840, { t: [0.04, 0.2], sy: [-0.6, 0.2] }]] }, fin: fin(0xd8a040, 0xf0c870, 0xb07a2a, 8), dorsal: [{ t: [0.5, 0.62], shape: "tri", h: 0.08 }], anal: [{ t: [0.68, 0.78], shape: "tri", h: 0.06 }], tail: { shape: "fork", s: 0.32 }, mouth: { len: 0.1, y: 0 } }), // 鳡鱼
  sucker: mk(CARP, { body: { H: 0.36, D: 0.18, W: 0.11, tp: 0.4, head: 0.8 }, col: { side: 0xe8b088, back: 0x8a5a3e, belly: 0xfff0e0, pat: [["vbars", 0x5a3a28, { t: [0.1, 0.9], n: 3, w: 0.35, wave: 0.2 }]] }, fin: fin(0xd88a6a, 0xffc0a0, 0x8a5a3e, 10), dorsal: [{ t: [0.3, 0.85], shape: "sail", h: 0.18 }], eye: { sy: 0.0 }, mouth: { y: -0.4, len: 0.04 } }), // 胭脂鱼（幼鱼）
  reeves: mk(HERRING, { body: { H: 0.2, D: 0.2, W: 0.08 }, col: { side: 0xe4ecf2, back: 0x5a7a98, belly: 0xffffff, at: 0.2, pat: [["scales", 0xa8bccc, { f: 20 }]] }, fin: fin(0xb8c8d8, 0xe0e8f0, 0x8aa0b8, 8), tail: { shape: "deep", s: 0.32 }, eye: { ring: 0xe0c070 } }), // 鲥鱼

  /* ======================== 樱花岛 ======================== */
  petal: mk(SALMON, { // 樱鳟（婚姻色）
    col: { side: 0xe8b0b8, back: 0x5a6e78, belly: 0xfff4f4, at: 0.35, pat: [["vbars", 0x9a5a6a, { t: [0.25, 0.9], n: 7, w: 0.3, sy: [-0.4, 0.6], k: 0.6 }], ["spots", 0x3a4048, { f: 30, r: 0.12, sy: [0.45, 1.1] }]] },
    fin: fin(0xc8a0a8, 0xf0d8dc, 0x9a7080, 8), eye: { ring: 0xd8a0a8 },
  }),
  dango: mk(CARP, { // 日本鳑鲏
    body: { H: 0.27, D: 0.22, W: 0.08, head: 0.9, tp: 0.42 },
    col: { side: 0xc8d8e0, back: 0x6a8a9a, belly: 0xffe0e8, pat: [["lateral", 0x3ab0a0, { y: 0.0, w: 0.04, t: [0.45, 0.98] }], ["region", 0xff8aa8, { t: [0.18, 0.4], sy: [-1, -0.1] }]] },
    fin: fin(0xd0d8e0, 0xff7a9a, 0x9ab0c0, 10, { band: [0x2a2a34, 0.92, 0.06] }), dorsal: [{ t: [0.38, 0.72], shape: "long", h: 0.09 }], anal: [{ t: [0.55, 0.85], shape: "long", h: 0.08 }], eye: { ring: 0xff7a8a },
  }),
  streamer: mk(SALMON, { // 香鱼
    body: { H: 0.15, D: 0.12, W: 0.1 },
    col: { side: 0xd4d8c0, back: 0x6a7058, belly: 0xfaf8ee, at: 0.3, pat: [["dots", 0xf0c840, { at: [[0.27, 0.0, 0.05]], asp: 2 }]] },
    fin: fin(0xc8c8a8, 0xe8e4d0, 0x9a9a80, 8, { band: [0xf0c840, 0.85, 0.08] }), dorsal: [{ t: [0.36, 0.52], shape: "tri", h: 0.12 }, { t: [0.76, 0.81], shape: "adipose", h: 0.035 }], tail: { shape: "fork", s: 0.3 },
  }),
  taiyaki: mk(BREAM, { // 真鲷
    col: { side: 0xff8a8a, back: 0xe85a6a, belly: 0xfff0ea, pat: [["spots", 0x5ab8f0, { f: 26, r: 0.13, sy: [0.0, 1.1] }]] },
    fin: fin(0xf07080, 0xffb0b8, 0xd04a5a, 12), eye: { ring: 0x6ac0f0 },
  }),
  iwana: mk(SALMON, { col: { side: 0xa8a890, back: 0x4a5040, belly: 0xf8eadc, pat: [["spots", 0xf4f0e0, { f: 26, r: 0.16, sy: [-0.3, 1.1] }], ["spots", 0xf0a860, { f: 26, r: 0.1, sy: [-0.3, 0.3], seed: 4, p: 0.5 }]] }, fin: fin(0x8a8a74, 0xf0f0e8, 0x6a6a58, 8) }), // 白斑红点鲑
  skipjack: mk(TUNA, { col: { side: 0xd8e0ea, back: 0x2a3a6a, belly: 0xffffff, at: 0.3, pat: [["hline", 0x3a4a6a, { y: [-0.25, -0.18] }], ["hline", 0x3a4a6a, { y: [-0.5, -0.43] }], ["hline", 0x3a4a6a, { y: [-0.72, -0.66] }]] }, fin: fin(0x3a4a78, 0x7a8ab0, 0x2a3458, 6) }), // 鲣鱼
  anago: mk(EEL, { col: { side: 0xb8a890, back: 0x7a6a54, belly: 0xfaf4ea, at: 0.2, pat: [["dots", 0xffffff, { at: Array.from({ length: 14 }, (_, i) => [0.1 + i * 0.06, 0.1, 0.012]), asp: 2 }]] }, fin: fin(0x9a8a70, 0x5a4a38, 0x7a6a54, 30) }), // 星鳗
  ishidai: mk(BREAM, { col: { side: 0xe8e4d8, back: 0xd8d4c4, belly: 0xf8f6f0, pat: [["bars", 0x2a2a34, { at: [[0.08, 0.16], [0.3, 0.4], [0.52, 0.6], [0.72, 0.8], [0.9, 0.97]], sy: [-1.2, 1.2] }]] }, fin: fin(0x4a4a54, 0x8a8a94, 0x2a2a34, 10), eye: { ring: 0xc8b070 } }), // 石鲷
  buri: mk(TUNA, { body: { H: 0.17, D: 0.15 }, col: { side: 0xd8e4ea, back: 0x3a6a8a, belly: 0xffffff, at: 0.2, pat: [["lateral", 0xf0d040, { y: 0.0, w: 0.06, t: [0.05, 0.97] }]] }, fin: fin(0xc8d0b0, 0xf0e080, 0xa8b090, 8), tail: { shape: "fork", s: 0.32, base: 0xe8d050, edge: 0xf8e890 } }), // 鰤鱼
  kinmedai: mk(BREAM, { body: { H: 0.27 }, col: { side: 0xff6a5a, back: 0xe84a4a, belly: 0xffb8a8, at: 0.2 }, fin: fin(0xf05a5a, 0xff9a8a, 0xd03a3a, 10), eye: { r: 0.11, sy: 0.35, ring: 0xf0c040, pupil: 0.7 }, tail: { shape: "deep", s: 0.32 } }), // 金目鲷

  /* ======================== 雪岛 ======================== */
  icecube: mk(SALMON, { // 西太公鱼
    body: { H: 0.13, D: 0.11, W: 0.09 },
    col: { side: 0xe0eaf0, back: 0x9ab4c4, belly: 0xffffff, at: 0.3, pat: [["lateral", 0x8ab0d8, { y: 0.05, w: 0.05 }]] },
    fin: fin(0xd8e4ec, 0xf4f8fa, 0xb8c8d8, 6), eye: { r: 0.07, ring: 0xc8d8e4 },
  }),
  snowman: mk(SALMON, { // 北极红点鲑
    col: { side: 0xc8a888, back: 0x4a5a5e, belly: 0xff7a4a, at: 0.2, pat: [["spots", 0xffb8a0, { f: 26, r: 0.14, sy: [-0.4, 1.1] }]] },
    fin: fin(0xff8a5a, 0xffc8a8, 0xe06a3a, 8, { band: [0xffffff, 0.02, 0.06] }), pelvic: { t: 0.55, base: 0xff7a4a },
  }),
  glassfish: mk(PERCH, { // 南极冰鱼（鳄头冰鱼）
    body: { H: 0.15, D: 0.13, W: 0.11, head: 1.4, ped: 0.25 },
    col: { side: 0xeef4f8, back: 0xc8d4dc, belly: 0xffffff, at: 0.3, pat: [["vbars", 0xb0c0cc, { t: [0.3, 0.9], n: 6, w: 0.25, sy: [0.2, 1] }]] },
    fin: fin(0xe0e8ee, 0xffffff, 0xc0ccd6, 10), eye: { r: 0.075, ring: 0xd8e0e6 }, mouth: { len: 0.12, y: 0 },
  }),
  capelin: mk(SALMON, { body: { H: 0.12, D: 0.1, W: 0.08, head: 1.0 }, col: { side: 0xd8e4ea, back: 0x5a8a6a, belly: 0xffffff, at: 0.3 }, fin: fin(0xc8d8d0, 0xf0f4f2, 0x9ab8a8, 6), tail: { shape: "fork", s: 0.26 } }), // 毛鳞鱼
  arcticcod: mk(CARP, { body: { H: 0.15, D: 0.13, W: 0.11, ped: 0.15, head: 0.7 }, col: { side: 0xc8c0b0, back: 0x7a7060, belly: 0xf4f0e8, pat: [["spots", 0x5a5040, { f: 34, r: 0.12, sy: [0.1, 1.1] }]] }, fin: fin(0x9a9080, 0xc8c0b0, 0x7a7060, 8), dorsal: [{ t: [0.3, 0.45], shape: "round", h: 0.07 }, { t: [0.5, 0.66], shape: "round", h: 0.06 }, { t: [0.7, 0.86], shape: "round", h: 0.05 }], anal: [{ t: [0.5, 0.66], shape: "round", h: 0.05 }, { t: [0.7, 0.86], shape: "round", h: 0.04 }], tail: { shape: "notch", s: 0.24 }, extras: [["chin", {}]] }), // 北极鳕
  burbot: mk(CAT, { body: { H: 0.13, D: 0.11, W: 0.11 }, col: { side: 0xb8a878, back: 0x5a5030, belly: 0xece4c8, pat: [["net", 0x3a3420, { f: 14, w: 0.12 }]] }, fin: fin(0x7a6a44, 0xa89870, 0x4a4028, 20), dorsal: [{ t: [0.35, 0.45], shape: "round", h: 0.05 }, { t: [0.5, 0.95], shape: "long", h: 0.05 }], extras: [["chin", { col: 0x8a7a54 }]] }), // 江鳕
  grayling: mk(SALMON, { col: { side: 0xb8bcc8, back: 0x5a6070, belly: 0xf0f0f4, pat: [["spots", 0x2a2e38, { f: 30, r: 0.12, t: [0.1, 0.5] }]] }, fin: fin(0x6a6a90, 0xd87ab0, 0x4a4a70, 14, { spots: [0x4ad0c0, 60] }), dorsal: [{ t: [0.3, 0.62], shape: "sail", h: 0.2 }, { t: [0.76, 0.81], shape: "adipose", h: 0.03 }] }), // 北极茴鱼
  sockeye: mk(SALMON, { body: { H: 0.225, D: 0.15, W: 0.11 }, col: { side: 0xe0403a, back: 0xd03030, belly: 0xf06a5a, at: 0.2, pat: [["region", 0x5a8a5a, { t: [0.0, 0.2], sy: [-1.2, 1.2], soft: 0.03 }]] }, fin: fin(0xc83a34, 0xe86a60, 0xa02a24, 8), eye: { ring: 0xf0c060 } }), // 红鲑
  chinook: mk(SALMON, { body: { H: 0.19, D: 0.16, W: 0.12 }, col: { side: 0xd8dce0, back: 0x5a6a78, belly: 0xffffff, at: 0.3, pat: [["spots", 0x2a2e34, { f: 30, r: 0.14, sy: [0.2, 1.1] }]] }, fin: fin(0x8a96a2, 0xc0c8d0, 0x5a6672, 8, { spots: [0x2a2e34, 60] }), tail: { shape: "notch", s: 0.32 } }), // 帝王鲑
  lumpsucker: { // 圆鳍鱼
    body: { H: 0.28, D: 0.26, W: 0.24, tp: 0.4, ped: 0.3, head: 0.45, nose: 0.17, p: 2.4 },
    col: { side: 0x8ac0b0, back: 0x5a9a8a, belly: 0xd8f0e8, pat: [["spots", 0x3a7a6a, { f: 18, r: 0.16 }]] },
    eye: { r: 0.08, sy: 0.4, t: 0.16, ring: 0x3a6a5a }, mouth: { y: -0.05, len: 0.03 }, fin: fin(0x7ab0a0, 0xb8e0d8, 0x4a8a7a, 6),
    dorsal: [{ t: [0.65, 0.88], shape: "round", h: 0.06 }], anal: [{ t: [0.68, 0.88], shape: "round", h: 0.05 }], tail: { shape: "round", s: 0.18 }, pec: { s: 0.11, shape: "fan" }, gill: false,
  },
  wolffish: mk(EEL, { body: { H: 0.11, D: 0.1, W: 0.1, head: 0.5, bend: 0.03, tp: 0.25 }, col: { side: 0x8a9098, back: 0x5a606a, belly: 0xc8ccd0, pat: [["vbars", 0x3a404a, { t: [0.15, 0.95], n: 10, w: 0.3, sy: [-0.2, 1.1] }]] }, fin: fin(0x6a707a, 0x9aa0a8, 0x4a505a, 30), eye: { r: 0.045, t: 0.1, ring: 0xb8a070 }, mouth: { len: 0.07, y: -0.1 }, extras: [["teeth", { n: 3, y: -0.12, len: 0.035 }]], pec: { s: 0.08, shape: "fan", t: 0.15, h: 0.02 }, tail: { shape: "round", s: 0.08, at: 0.96 } }), // 狼鱼
  halibut: { // 大西洋大比目鱼
    a: "flat", body: { H: 0.25, D: 0.23, W: 0.07, tp: 0.45, ped: 0.15, head: 0.7 },
    col: { side: 0x6a6458, back: 0x6a6458, under: 0xfafaf4, pat: [["blotch", 0x4a4438, { f: 9, r: 0.3 }]] }, eye: { t: 0.12, sy: 0.55, r: 0.055, ring: 0xc8b070 },
    fin: fin(0x5a5448, 0x8a8478, 0x4a4438, 30), dorsal: [{ t: [0.12, 0.88], shape: "hook", h: 0.08, sink: 0.92 }], anal: [{ t: [0.25, 0.88], shape: "hook", h: 0.07, sink: 0.92 }],
    tail: { shape: "crescent", s: 0.24 }, pec: { s: 0.07 }, gill: false, mouth: { len: 0.06, y: -0.3 },
  },
  taimen: mk(SALMON, { body: { H: 0.15, D: 0.13, W: 0.12, head: 0.9 }, col: { side: 0xc8a890, back: 0x6a5a50, belly: 0xf4e8dc, pat: [["spots", 0x2a2420, { f: 26, r: 0.13, sy: [-0.2, 1.1] }], ["grad", 0xd86a50, { t: [0.6, 1.0], sy: [-1, 0.4], k: 0.6 }]] }, fin: fin(0xb8785a, 0xe0a080, 0x8a5a44, 8), tail: { shape: "trunc", s: 0.3, base: 0xc8604a, edge: 0xe8907a }, mouth: { len: 0.09 } }), // 哲罗鲑
  sleeper: mk(SHARK, { body: { H: 0.13, D: 0.12, W: 0.13, head: 0.4, nose: 0.15 }, col: { side: 0x6a6e74, back: 0x4a4e56, belly: 0x9a9ea4, at: 0.0, pat: [["spots", 0x3a3e44, { f: 18, r: 0.16, p: 0.5 }]] }, fin: fin(0x4a4e56, 0x6a6e74, 0x4a4e56, 0), dorsal: [{ t: [0.45, 0.55], shape: "round", h: 0.06 }, { t: [0.65, 0.73], shape: "round", h: 0.05 }], anal: [], tail: { shape: "hetero", s: 0.28 }, eye: { r: 0.04, ring: 0x9ad0e0 } }), // 格陵兰睡鲨

  /* ======================== 火山岛 ======================== */
  lavafish: mk(PERCH, { // 豹纹鳃棘鲈
    body: { H: 0.22, D: 0.18, W: 0.13, tp: 0.4, ped: 0.32, head: 0.8 },
    col: { side: 0xe0432f, back: 0xb8301f, belly: 0xf2826a, pat: [["spots", 0x3a8de0, { f: 26, r: 0.16, sy: [-0.7, 1.1] }]] },
    mouth: { len: 0.07, col: 0x7a1a12 }, eye: { ring: 0xff9a3a },
    fin: fin(0xd8402c, 0xf06a50, 0xa82818, 10, { spots: [0x3a8de0, 60] }),
    dorsal: [{ t: [0.28, 0.82], shape: "spiny", h: 0.09, spikes: { n: 9, amp: 0.03 } }], anal: [{ t: [0.68, 0.86], shape: "round", h: 0.09 }], pelvic: { t: 0.38 },
  }),
  chili: mk(REEF, { // 火焰仙
    body: { H: 0.24, D: 0.21, W: 0.1, head: 0.7, ped: 0.38 },
    col: { side: 0xff4a1a, back: 0xff3a10, belly: 0xffa020, pat: [["vbars", 0x2a1a2a, { t: [0.3, 0.6], n: 4, w: 0.12, sy: [-0.2, 0.9] }]] },
    fin: fin(0xff4a1a, 0x2a1a6a, 0xd03a10, 10, { band: [0x4a3ad0, 0.88, 0.08] }), tail: { shape: "round", s: 0.24 }, eye: { ring: 0xffd23a },
  }),
  phoenix: mk(CARP, { // 红龙鱼（亚洲龙鱼）
    body: { H: 0.18, D: 0.16, W: 0.11, tp: 0.45, ped: 0.4, head: 1.1 },
    col: { side: 0xff6a3a, back: 0xb8402a, belly: 0xffc080, at: 0.35, pat: [["scales", 0xffd080, { f: 13, k: 1.8 }]] },
    fin: fin(0xff4a2a, 0xff9a6a, 0xd02a1a, 14), dorsal: [{ t: [0.7, 0.92], shape: "round", h: 0.08 }], anal: [{ t: [0.6, 0.92], shape: "long", h: 0.08 }],
    tail: { shape: "round", s: 0.32 }, pec: { shape: "long", s: 0.16, h: 0.025 }, eye: { sy: 0.5, ring: 0xffd23a }, mouth: { y: 0.4, len: 0.08 },
    extras: [["barbels", { list: [[0.01, 0.35, 0.06, -0.5]], col: 0xff6a3a, r: 0.007 }]],
  }),
  guppy: mk(MINNOW, { body: { H: 0.15, D: 0.12, W: 0.09, ped: 0.45, tp: 0.35 }, col: { side: 0xc8d0d4, back: 0x8a9aa0, belly: 0xf6f8f8, pat: [["grad", 0xff8a3a, { t: [0.55, 0.95], k: 0.6 }]] }, fin: fin(0x3a7ad0, 0xff6a9a, 0x2a5aa8, 14, { spots: [0x1e1e2a, 60] }), dorsal: [{ t: [0.5, 0.7], shape: "trail", h: 0.1 }], tail: { shape: "fan", s: 0.5 } }), // 孔雀鱼
  zebrafish: mk(MINNOW, { col: { side: 0xf0e4b8, back: 0x9a9060, belly: 0xfff8e0, pat: [["hline", 0x2a4aa0, { y: [-0.45, -0.3] }], ["hline", 0x2a4aa0, { y: [-0.1, 0.05] }], ["hline", 0x2a4aa0, { y: [0.25, 0.38] }]] }, fin: fin(0xf0e4b8, 0xfff8e0, 0x2a4aa0, 6) }), // 斑马鱼
  neon: mk(MINNOW, { body: { H: 0.14, D: 0.12 }, col: { side: 0xd8dce0, back: 0x6a7080, belly: 0xf4f4f6, pat: [["hline", 0x2ad8f0, { y: [0.1, 0.32], t: [0.08, 0.98] }], ["region", 0xff2a3a, { t: [0.5, 1.0], sy: [-1.1, 0.05] }]] }, fin: fin(0xe8eef2, 0xffffff, 0xc8d0d8, 6), eye: { r: 0.075, ring: 0x2ad8f0 } }), // 霓虹灯鱼
  pleco: mk(CAT, { body: { H: 0.14, D: 0.1, W: 0.16, p: 2.2 }, col: { side: 0x6a6450, back: 0x4a4434, belly: 0xc8c0a0, pat: [["net", 0x2a2418, { f: 16, w: 0.12 }]] }, fin: fin(0x5a5440, 0x8a8468, 0x3a3424, 10, { spots: [0x2a2418, 70] }), dorsal: [{ t: [0.3, 0.6], shape: "sail", h: 0.14 }], anal: [], tail: { shape: "notch", s: 0.24 }, pec: { s: 0.12, shape: "fan" }, eye: { sy: 0.6, r: 0.035 }, mouth: false }), // 清道夫（豹纹异型）
  discus: mk(REEF, { body: { H: 0.38, D: 0.36, W: 0.08, tp: 0.42, nose: 0.1 }, col: { side: 0xf0a040, back: 0xe87a30, belly: 0xf8c070, pat: [["maze", 0x2a9ad0, { f: 60, w: 0.35, a: 2 }], ["bars", 0x6a3a20, { at: [[0.14, 0.17]], k: 0.6 }]] }, fin: fin(0xe88a40, 0x2a9ad0, 0xd06a20, 14, { fade: 2 }), tail: { shape: "trunc", s: 0.2 }, eye: { ring: 0xe8402a } }), // 七彩神仙
  betta: mk(MINNOW, { body: { H: 0.15, D: 0.13, W: 0.1, ped: 0.5 }, col: { side: 0x3a5ad8, back: 0x2a3a9a, belly: 0x5a7af0, pat: [["scales", 0x6a9aff, { f: 26, k: 1.5 }]] }, fin: fin(0x3a4ad8, 0xe83a5a, 0x2a2a9a, 18, { wave: 0.05, waves: 4 }), dorsal: [{ t: [0.45, 0.85], shape: "trail", h: 0.2 }], anal: [{ t: [0.35, 0.92], shape: "trail", h: 0.22 }], tail: { shape: "veil", s: 0.55, wave: 0.06, waves: 3 }, tailAmp: 0.3, pelvic: { t: 0.35, shape: "trail", h: 0.15 } }), // 泰国斗鱼
  piranha: mk(BREAM, { body: { H: 0.28, D: 0.28, W: 0.13, head: 0.6 }, col: { side: 0xb8bcc0, back: 0x5a6068, belly: 0xff4a3a, at: 0.2, pat: [["spots", 0xe8eef2, { f: 30, r: 0.14, sy: [0, 1.1] }]] }, fin: fin(0x6a7078, 0xff5a4a, 0x4a5058, 8), dorsal: [{ t: [0.42, 0.56], shape: "round", h: 0.1 }, { t: [0.76, 0.81], shape: "adipose", h: 0.03 }], anal: [{ t: [0.62, 0.86], shape: "long", h: 0.07, base: 0xff4a3a }], mouth: { len: 0.07, y: -0.3, col: 0x2a2020 }, extras: [["teeth", { n: 4, y: -0.25, len: 0.025 }]], eye: { ring: 0xff5a3a } }), // 红腹食人鱼
  electriceel: mk(EEL, { body: { H: 0.07, D: 0.075, W: 0.07, ped: 0.05, pedB: 0.05, tailE: 0.6 }, col: { side: 0x5a5448, back: 0x3a3630, belly: 0xff9a4a, at: 0.0 }, fin: fin(0x7a6a50, 0xc8a878, 0x5a4a38, 40), dorsal: [], anal: [{ t: [0.2, 0.99], shape: "long", h: 0.05, sink: 0.9 }], tail: { shape: "point", s: 0.03, at: 0.99 } }), // 电鳗
  stingray: { a: "ray", span: 0.5, thick: 0.08, sweep: 0.0, head: 0.4, wp: 0.45, tailLen: 0.6, tailR: 0.03, body: { tp: 0.45, head: 0.45, nose: 0.2 }, col: { side: 0x3a3028, back: 0x2e2620, pat: [["spots", 0xf4e4b8, { f: 11, r: 0.2 }]] }, under: 0xf8f0e8, eye: { r: 0.035, ring: 0xc8a060 } }, // 珍珠魟
  arapaima: mk(CARP, { body: { H: 0.14, D: 0.13, W: 0.12, tp: 0.5, ped: 0.6, head: 1.0, tailE: 0.6 }, col: { side: 0x8a9480, back: 0x4a5448, belly: 0xd8d8c8, pat: [["scales", 0xd84a3a, { f: 14, k: 1.6, t: [0.5, 0.98] }], ["grad", 0xc84a3a, { t: [0.65, 1.0], k: 0.5 }]] }, fin: fin(0x6a5048, 0xd84a3a, 0x4a3a34, 10), dorsal: [{ t: [0.72, 0.96], shape: "round", h: 0.07 }], anal: [{ t: [0.72, 0.96], shape: "round", h: 0.07 }], tail: { shape: "round", s: 0.24 }, eye: { sy: 0.45, r: 0.045 }, mouth: { y: 0.3 } }), // 巨骨舌鱼

  /* ======================== 其他：一角鲸（独角鱼改的） ======================== */
  unicorn: {
    body: { H: 0.17, D: 0.15, W: 0.16, tp: 0.35, ped: 0.15, head: 0.5, tailE: 1.1, nose: 0.15 },
    col: { side: 0xc8ccd0, back: 0x8a9098, belly: 0xf2f2f0, at: 0.0, pat: [["spots", 0x5a6068, { f: 18, r: 0.2, sy: [0, 1.1] }]] },
    fin: fin(0x8a9098, 0xa8aeb4, 0x8a9098, 0), gill: false, mouth: { len: 0.04, y: -0.1, col: 0x6a7078 },
    eye: { r: 0.045, t: 0.13, sy: 0.0, ring: 0x3a3e44 }, tail: { shape: "crescent", s: 0.28, flukes: true }, pec: { s: 0.1, shape: "round", sy: -0.5 },
    extras: [["tusk", { len: 0.55 }]],
  },
};

// 蓝倒吊：蓝身体 + 黑色"调色盘"纹 + 黄尾（单独写成函数）
LOOKS.watermelon.col = { side: 0x2f6ff0, back: 0x2a5ad8, belly: 0x5a9af8, pat: [["fn", null, { fn: (c, I) => {
  const dx = (I.t - 0.55) / 0.35, dy = (I.sy - 0.25) / 0.45;
  const st = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const hole = st(0.15, 0.27, dx) * (1 - st(0.52, 0.64, dx)) * st(-0.5, -0.3, dy) * (1 - st(0, 0.2, dy));
  const m = (1 - st(0.34, 0.5, Math.abs(dy - 0.4 * Math.sin(dx * 2.2)))) * (1 - st(0.93, 1.05, Math.abs(dx))) * (1 - hole);
  return m > 0 ? c.lerp({ r: 0.012, g: 0.014, b: 0.03, isColor: true }, 0.92 * m) : c;
} }], ["region", 0xffd23a, { t: [0.9, 1.0], sy: [-1.2, 1.2] }]] };

/* ---------------------------------------------------------------- 眼睛：按真鱼细分（样式说明见 fishv2.js 的 EYE_STYLES） */
const EYE_FIX = {
  puffer: { style: "bulge", rim: 0xb8b48a }, porcupine: { style: "bulge", rim: 0xc8b48a }, boxfish: { lift: 0.3 },
  donut: { style: "mask", ring: 0x1e1e2a }, watermelon: { style: "mask", ring: 0x262a44 }, // 人字蝶、蓝倒吊：眼睛藏在黑带里
  angelfish: { ring: 0xd0402a }, discus: { ring: 0xe03a2a }, piranha: { style: "gold", ring: 0xff3a2a }, // 红眼睛的鱼
  pirate: { ring: 0xc84a2a, fleck: 0.3 }, scorpion: { fleck: 0.3, lift: 0.3 }, grouper: { fleck: 0.15 }, // 伪装色鱼：虹膜带斑
  cloud: { style: "silver" }, sunfish: { style: "silver", ring: 0xb8c0c8 }, mullet: { style: "silver" },
  swordfish: { ring: 0x4a6a8a }, hairtail: { style: "big", ring: 0xf0e8a0, r: 0.05 }, // 带鱼一对金黄大眼
  kinmedai: { style: "big", ring: 0xf0c030, inner: 0xfff0a0 }, // 金目鲷：名字就是金眼
  glassfish: { style: "big", ring: 0xd8dce6 }, lanternfish: { style: "big", ring: 0x8ab0d0 }, coelacanth: { style: "big", ring: 0x6aa08a },
  icecube: { style: "silver", fleck: 0, ring: 0xd8e0e6 }, capelin: { style: "silver", fleck: 0 }, arcticcod: { style: "silver" },
  streamer: { style: "silver", fleck: 0, ring: 0xe0d8a8 }, silvercarp: { style: "silver" }, bighead: { style: "silver", ring: 0xc8c0a0 },
  bulb: { style: "bead", ring: 0x8a7a50, r: 0.035 }, moonfish: { style: "bead", ring: 0x8a8070 }, unicorn: { style: "bead", ring: 0x3a3a44 },
  snakehead: { style: "gold", ring: 0xd09040 }, garden: { style: "silver", r: 0.045 },
  pleco: { style: "ray", ring: 0x8a7a5a }, // 异型：Ω 形瞳孔
  lantern: { style: "bulge", rim: 0xff8a3a, lift: 0.35 }, betta: { ring: 0x3a2a48, pupil: 0.64 },
};
for (const [id, o] of Object.entries(EYE_FIX)) if (LOOKS[id]) LOOKS[id].eye = { ...LOOKS[id].eye, ...o };
