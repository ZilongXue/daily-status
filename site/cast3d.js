import { ACTOR, KITTEN_SCALE } from "./scale3d.js?v=94";
// 岛上的"演员"：她的小猫 + 小马（她的角色），两只角色之间的互动编排，钓鱼，和海里游的鱼（图鉴里钓到过的）。
// scene3d.js 创建它并每帧调用 update；对外的接口挂在 window.NEST3D 上（见 scene3d.js 底部）。
import * as THREE from "three";
import { buildFish, disposeBuilt } from "./fishgen3d.js?v=94";
import { Spring, Spring3, buildLine, buildDrops, catchFlight, clamp01, smooth01 } from "./fishfx.js?v=94";
import { FISH } from "./fishdata.js?v=94";
import { POOL, ISLE_K as K } from "./island3d.js?v=94";
import { buildKitten, buildPony, ponyWalk, ponyIdle, setRiding } from "./her3d.js?v=94";
import { buildCatch, animateCatch as swim, buildRod, buildBobber, buildSchoolFish, schoolTick } from "./fish3d.js?v=94";

const UP = new THREE.Vector3(0, 1, 0);
const RARITY_COL = { common: 0xffffff, rare: 0x6fc3ff, epic: 0xc28bff, legend: 0xffcf3f };
export { KITTEN_SCALE };
const PONY_SCALE = 0.66 * ACTOR;
const GAP = 0.64 * ACTOR;   // 两只角色互动时的距离跟着角色一起缩
const SPEED = 0.72; // 走路速度也慢一点（腿短了）

export function createCast(ctx) {
  const { world, toon, outlined, tag, W, DOCK, SEA_Y, dino, textSprite, screenOf } = ctx;
  const setFocus = ctx.setFocus || (() => {}), clearFocus = ctx.clearFocus || (() => {});
  const lerp = (a, b, k) => a + (b - a) * k;
  const lerpAngle = (a, b, k) => { let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI; if (d < -Math.PI) d += Math.PI * 2; return a + d * k; };
  let T = 0; // 当前时间（秒），update 里更新

  /* ------------------------------------------------------------ 小猫 + 小马 */
  const kitten = buildKitten({ toon, outlined });
  kitten.root.scale.setScalar(KITTEN_SCALE);
  const pony = buildPony({ toon, outlined });
  pony.root.scale.setScalar(PONY_SCALE);
  tag(kitten.root, "her");
  tag(pony.root, "pony");
  world.add(kitten.root, pony.root);
  const HER_HOME = new THREE.Vector3(-0.45 * K, 0, 1.6 * K);
  const PONY_HOME = new THREE.Vector3(-1.8 * K, 0, 0.5 * K);
  kitten.root.position.copy(HER_HOME);
  pony.root.position.copy(PONY_HOME);

  // 演员：位置 / 目标 / 速度 / 朝向，move() 返回一个走到了才 resolve 的 promise
  const mkActor = (obj, speed) => ({ obj, target: obj.root.position.clone(), speed, face: null, walking: false, arrive: null });
  const her = mkActor(kitten, 1.7 * SPEED), horse = mkActor(pony, 1.3 * SPEED);
  const nav = ctx.nav || null;
  // 走路（v19）：有寻路网格就沿路径走（中间点放在 a.path 里），没有就直线
  function aim(a, p) {
    const root = a.obj.root;
    const path = nav && nav.ready() && root.parent === world ? nav.path(root.position, p) : null;
    a.path = path && path.length ? path : null;
    a.target.copy(a.path ? a.path[0] : p).setY(0);
  }
  function move(a, p, speed) {
    aim(a, p);
    a.speedNow = speed ? speed * SPEED : a.speed;
    return new Promise((res) => { a.arrive = res; });
  }
  const wait = (s) => new Promise((res) => waits.push({ at: T + s, res }));
  const waits = [];

  // 心情气泡（emoji 精灵），挂在小猫头顶
  const MOOD_EMOJI = { happy: "😊", tired: "😮‍💨", miss: "🥺", angry: "😤", sleepy: "😪" };
  const moodSprite = textSprite("😊", "#000", 96);
  moodSprite.scale.setScalar(0.3 * ACTOR);
  moodSprite.visible = false;
  world.add(moodSprite);
  const zz = [0, 1, 2].map(() => { const s = textSprite("Z", "#6f7ad6"); s.visible = false; world.add(s); return s; });
  const prop = textSprite("🩴", "#000", 96); // 手上拿的东西（武器 / 食物 / 花）
  prop.scale.setScalar(0.27 * ACTOR); prop.visible = false;
  world.add(prop);
  const hearts = Array.from({ length: 8 }, () => { const s = textSprite("♥", "#ff6b8b"); s.visible = false; s.userData.t0 = -10; world.add(s); return s; });
  const stars = Array.from({ length: 10 }, () => { const s = textSprite("✦", "#ffc93c"); s.visible = false; s.userData.t0 = -10; world.add(s); return s; });
  function burst(list, at, n = 5, spread = 0.6) {
    let k = 0;
    for (const s of list) {
      if (T - s.userData.t0 < 1.3) continue;
      s.userData = { t0: T + k * 0.08, at: at.clone(), dx: (Math.random() - 0.5) * spread, dz: (Math.random() - 0.5) * spread };
      if (++k >= n) break;
    }
  }
  function setProp(emoji) {
    if (!emoji) { prop.visible = false; return; }
    const c = prop.material.map.image, g = c.getContext("2d");
    g.clearRect(0, 0, c.width, c.height);
    g.font = `${c.width * 0.8}px "Apple Color Emoji","Noto Color Emoji",sans-serif`;
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(emoji, c.width / 2, c.height / 2);
    prop.material.map.needsUpdate = true;
    prop.visible = true;
  }
  function setEmoji(sprite, emoji) {
    const c = sprite.material.map.image, g = c.getContext("2d");
    g.clearRect(0, 0, c.width, c.height);
    g.font = `${c.width * 0.8}px "Apple Color Emoji","Noto Color Emoji",sans-serif`;
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(emoji, c.width / 2, c.height / 2);
    sprite.material.map.needsUpdate = true;
  }

  /* ------------------------------------------------------------ 状态（social.js 喂进来） */
  const S = {
    online: false,     // 她在线（最近 3 分钟内打开过页面，或者她自己就是看的人）
    asleep: false,     // 她点了"我睡啦"还没点"我醒啦"
    mood: null,        // 最近 12 小时的心情
    riding: false,     // 骑在小马上
    inBed: false,      // v26：躺在双人床上睡（以前不在线时趴在小马背上睡）
    busy: false,       // 正在演一段互动（这时不闲逛）
    pose: "stand",     // stand | sit | curl
  };
  let wanderAt = 3, manualUntil = 0, toBed = false;
  // 她自己点草地（或者实时同步过来）让小猫走过去；之后 20 秒内不自己乱逛
  function walkHer(p) {
    if (busyFishing("her")) return;
    if (S.busy) return;
    getUp();
    her.face = null;
    aim(her, p);
    her.speedNow = her.speed * 1.2;
    manualUntil = T + 20;
  }
  // v66 实时同步：现在能不能动小猫（互动 / 钓鱼演到一半时先等等）；刚打开页面时直接放到对方真正站着的地方，不从家门口走过去
  const herFree = () => !S.busy && !busyFishing("her");
  function placeHer(p) {
    getUp();
    kitten.root.position.set(p.x, nav && nav.ready() ? nav.groundY(p.x, p.z) : 0, p.z);
    her.path = null; her.face = null;
    her.target.copy(p).setY(0);
    manualUntil = T + 20;
  }
  // 摇杆（v19）：直接朝某个点走，不寻路（每帧都在变）
  function steerHer(p, fast) {
    if (busyFishing("her") || S.busy) return;
    getUp();
    her.face = null; her.path = null;
    her.target.copy(p).setY(0);
    her.speedNow = her.speed * (fast ? 1.35 : 1.2);
    manualUntil = T + 20;
  }

  // v26：不在线 / 睡着时，小猫躺到双人床自己那半边（恐龙睡另一半）
  const BED = ctx.bed || null;
  const lieQ = (() => { // 和恐龙同一个躺姿：头朝枕头（床的 -x），脸朝上偏向床外侧（+z）
    const y = new THREE.Vector3(-1, 0, 0), z = new THREE.Vector3(0, 0.8, 0.6).normalize();
    const x = new THREE.Vector3().crossVectors(y, z).normalize();
    z.crossVectors(x, y).normalize();
    return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  })();
  function bedKitten(on) {
    if (!BED || S.inBed === on) return;
    S.inBed = on;
    if (on) {
      kitten.root.position.copy(BED.slot(1, 0.4, 0.47));
      kitten.root.quaternion.setFromAxisAngle(UP, BED.root.rotation.y).multiply(lieQ);
      kitten.root.scale.setScalar(KITTEN_SCALE * 0.92);
    } else {
      const p = BED.slot(1, 0.1, 0).add(new THREE.Vector3(0, 0, 0.62 * ACTOR).applyAxisAngle(UP, BED.root.rotation.y)); // 从自己那一侧下床
      kitten.root.quaternion.identity();
      kitten.root.rotation.set(0, BED.root.rotation.y, 0);
      kitten.root.position.set(p.x, nav && nav.ready() ? nav.groundY(p.x, p.z) : 0, p.z);
      kitten.root.scale.setScalar(KITTEN_SCALE);
      her.target.copy(kitten.root.position).setY(0);
      her.path = null;
    }
  }
  const getUp = () => { if (S.riding) seatKitten(false); if (S.inBed) bedKitten(false); };
  function seatKitten(on) {
    S.riding = on;
    if (on) {
      pony.saddle.add(kitten.root);
      kitten.root.position.set(0, 0, 0);
      kitten.root.rotation.set(0, 0, 0);
      kitten.root.scale.setScalar(1); // saddle 自带 0.75 的缩放
      setRiding(kitten, true);
    } else {
      const p = pony.saddle.getWorldPosition(new THREE.Vector3());
      world.worldToLocal(p);
      setRiding(kitten, false);
      world.add(kitten.root);
      kitten.root.position.set(p.x, 0, p.z).add(new THREE.Vector3(0.4, 0, 0.2));
      kitten.root.scale.setScalar(KITTEN_SCALE);
      her.target.copy(kitten.root.position);
    }
  }

  /* ------------------------------------------------------------ 互动编排 */
  // 走到某个演员面前：站在对方朝向我们这一侧、离开 gap 的地方
  const nearPoint = (from, to, gap) => {
    const d = new THREE.Vector3().subVectors(from, to).setY(0);
    if (d.lengthSq() < 1e-4) d.set(0, 0, 1);
    return to.clone().add(d.setLength(gap));
  };
  const dinoPos = () => dino.root().position.clone().setY(0);
  const herPos = () => (S.riding ? world.worldToLocal(pony.saddle.getWorldPosition(new THREE.Vector3())) : kitten.root.position.clone()).setY(0);
  let queue = Promise.resolve();
  function enqueue(fn) {
    queue = queue.then(async () => {
      S.busy = true;
      if (S.inBed) { bedKitten(false); await wait(0.2); }
      setFocus(() => herPos().add(dinoPos()).multiplyScalar(0.5).setY(0.4), 5.2);
      try { await fn(); } catch (e) { console.warn(e); }
      clearFocus();
      S.busy = false; wanderAt = T + 4;
      dino.face(null); her.face = null; // 演完各自转回镜头
    });
    return queue;
  }
  async function herGoToDino(gap = 1.05) {
    if (S.riding || S.inBed) { getUp(); await wait(0.25); }
    S.pose = "stand";
    const p = nearPoint(kitten.root.position, dinoPos(), gap * GAP);
    her.face = null;
    await move(her, p, 2.4);
    her.face = () => dinoPos();
    dino.face(() => kitten.root.position);
  }
  async function dinoGoToHer(gap = 1.15) {
    const p = nearPoint(dinoPos(), herPos(), gap * GAP);
    await dino.go(p);
    dino.face(() => herPos());
    her.face = () => dinoPos();
  }
  const anim = { kind: "", t0: -10, dur: 0 }; // 小猫自己的小动作
  const kAnim = (kind, dur) => { anim.kind = kind; anim.t0 = T; anim.dur = dur; return wait(dur); };
  const headOf = (o) => o.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.28 * ACTOR, 0));

  const PLAYS = {
    // 她 → 他
    async hit(item) {
      await herGoToDino(0.95);
      setProp(item || "👊");
      for (let i = 0; i < 3; i++) { await kAnim("swing", 0.32); dino.react("hit"); burst(stars, world.worldToLocal(headOf(dino.parts())), 3, 0.5); }
      setProp(null);
      await wait(0.4);
    },
    async feed(item) {
      setProp(item || "🍙");
      await herGoToDino(0.95);
      await kAnim("give", 0.5);
      setProp(null);
      dino.react("eat");
      await wait(1.4);
    },
    async hug() {
      await herGoToDino(0.62);
      dino.react("love");
      await kAnim("hug", 1.8);
      burst(hearts, world.worldToLocal(headOf(dino.parts())), 6, 0.8);
      await wait(0.4);
    },
    async pat() {
      await herGoToDino(0.75);
      await kAnim("pat", 1.4);
      dino.react("blush");
      burst(hearts, world.worldToLocal(headOf(dino.parts())), 3);
      await wait(0.4);
    },
    async kiss() {
      await herGoToDino(0.6);
      await kAnim("kiss", 0.9);
      dino.react("love");
      burst(hearts, world.worldToLocal(headOf(dino.parts())), 7, 0.9);
      await wait(0.8);
    },
    async highfive() {
      await herGoToDino(0.85);
      dino.react("wave");
      await kAnim("highfive", 0.8);
      burst(stars, world.worldToLocal(headOf(kitten)).add(new THREE.Vector3(0, -0.2, 0)), 6, 0.7);
      await wait(0.6);
    },
    async poke() {
      await herGoToDino(0.85);
      await kAnim("poke", 0.9);
      dino.react(dino.sleeping() ? "stir" : "jump");
      await wait(0.5);
    },
    async ride() { // 骑小马绕岛一圈
      if (S.inBed) { bedKitten(false); await wait(0.2); }
      if (!S.riding) {
        const sp = nearPoint(kitten.root.position, pony.root.position.clone().setY(0), 0.55 * GAP);
        await move(her, sp, 2.2);
        await kAnim("hop", 0.4);
        seatKitten(true);
      }
      const a0 = Math.atan2(pony.root.position.z, pony.root.position.x);
      for (let i = 1; i <= 12; i++) {
        const a = a0 + (i / 12) * Math.PI * 2;
        await move(horse, new THREE.Vector3(Math.cos(a) * 2.2 * K, 0, Math.sin(a) * 2.2 * K), 2.0);
      }
      await move(horse, PONY_HOME, 1.6);
      burst(hearts, world.worldToLocal(headOf(kitten)), 3);
      await wait(0.6);
      seatKitten(false);
    },
    // 他 → 她
    async me_pat() {
      await dinoGoToHer(0.95);
      dino.react("wave");
      await kAnim("blush", 1.4);
      burst(hearts, world.worldToLocal(headOf(kitten)), 4);
      await wait(0.4);
    },
    async me_hug() {
      await dinoGoToHer(0.7);
      dino.react("love");
      await kAnim("hug", 1.8);
      burst(hearts, world.worldToLocal(headOf(kitten)), 6, 0.8);
    },
    async me_kiss() {
      await dinoGoToHer(0.65);
      dino.react("love");
      await kAnim("blush", 1.2);
      burst(hearts, world.worldToLocal(headOf(kitten)), 7, 0.9);
    },
    async me_highfive() {
      await dinoGoToHer(0.9);
      dino.react("wave");
      await kAnim("highfive", 0.8);
      burst(stars, world.worldToLocal(headOf(kitten)), 6, 0.7);
    },
    async me_poke() {
      await dinoGoToHer(0.9);
      dino.react("jump");
      await kAnim(S.asleep ? "stir" : "startle", 0.9);
    },
    async me_ride() { await PLAYS.ride(); },
    async flower() { // 他送花：恐龙叼着花走过去
      await dinoGoToHer(1.0);
      await kAnim("blush", 1.2);
      burst(hearts, world.worldToLocal(headOf(kitten)), 5);
    },
    async tuck() { // 她给他盖被子：小猫跑到床边拍一拍
      await herGoToDino(0.8);
      await kAnim("pat", 1.3);
      dino.react(dino.sleeping() ? "stir" : "blush");
      burst(hearts, world.worldToLocal(headOf(dino.parts())), 5, 0.7);
      await wait(0.5);
    },
    async bonk() { // 猜拳她赢了：拿小锤子敲恐龙
      await herGoToDino(0.95);
      setProp("🔨");
      for (let i = 0; i < 2; i++) { await kAnim("swing", 0.32); dino.react("hit"); burst(stars, world.worldToLocal(headOf(dino.parts())), 3, 0.5); }
      setProp(null);
      await kAnim("hop", 0.6);
    },
    async me_bonk() { // 猜拳他赢了：恐龙走过去"咚"一下小猫
      await dinoGoToHer(1.0);
      for (let i = 0; i < 2; i++) {
        dino.react("jump");
        await wait(0.45);
        await kAnim("startle", 0.4);
        burst(stars, world.worldToLocal(headOf(kitten)), 3, 0.5);
      }
      await kAnim("blush", 0.8);
    },
    async me_tuck() { // 他给她盖被子：恐龙走过去摸摸头
      await dinoGoToHer(0.9);
      dino.react("love");
      await kAnim("blush", 1.3);
      burst(hearts, world.worldToLocal(headOf(kitten)), 5, 0.7);
    },
    async sorry() { // 他认错：恐龙走过去鞠躬
      await dinoGoToHer(1.1);
      dino.react("bow");
      await wait(1.9);
    },
  };
  function play(kind, who, item) {
    const key = who === "me" && PLAYS["me_" + kind] ? "me_" + kind : kind;
    const fn = PLAYS[key];
    if (!fn) return Promise.resolve();
    return enqueue(() => fn(item));
  }

  /* ------------------------------------------------------------ 钓鱼（两个"钓位"：恐龙一个、小猫一个，钓鱼大赛时可以一起钓） */
  const ROD_REST = 1.0;
  const CAST_WIND = 0.42, CAST_REL = 0.1, CAST_FLY = 0.72; // v34 甩竿：先往后蓄力，再一甩（竿子甩到前面 0.1 秒后才松线），浮漂划一道弧落水
  let haloT = null, alertT = null;
  function haloTex() {
    if (haloT) return haloT;
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g = c.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return (haloT = new THREE.CanvasTexture(c));
  }
  function alertTex() {
    if (alertT) return alertT;
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const g = c.getContext("2d");
    g.fillStyle = "#ff5a5f"; g.strokeStyle = "#fff"; g.lineWidth = 9;
    g.beginPath(); g.arc(64, 58, 44, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(52, 98); g.lineTo(64, 122); g.lineTo(76, 98); g.closePath(); g.fillStyle = "#ff5a5f"; g.fill();
    g.fillStyle = "#fff"; g.font = "900 64px ui-rounded, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("!", 64, 62);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return (alertT = t);
  }
  // 等鱼时先"试探"一两下（轻轻点一下水），真咬钩才猛拽：玩家会盯着浮漂看
  function planNibbles(sl, secs) {
    sl.nibs = [];
    const n = secs > 2.6 ? 2 : secs > 1.3 ? 1 : 0;
    for (let i = 0; i < n; i++) sl.nibs.push(T + 0.5 + Math.random() * Math.max(0.2, secs - 1.1));
    sl.nibs.sort((a, b) => a - b);
  }
  const PERP = new THREE.Vector3(DOCK.dir.z, 0, -DOCK.dir.x); // 码头的横向
  function makeSlot(actor, side) {
    const rod = buildRod({ toon, outlined });
    const bob = buildBobber({ toon, outlined });
    rod.root.visible = false;
    bob.root.visible = false;
    world.add(bob.root);
    const fline = buildLine(world), drops = buildDrops(world, haloTex());
    const glow = new THREE.PointLight(0xffffff, 0, 3.5, 1.5);
    world.add(glow);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 3.2, 32, 1, true), beamMat);
    beam.visible = false;
    world.add(beam);
    // v34 看得清的浮漂：放大、水面上一圈柔光（夜里也看得到）、头上一颗夜光漂、咬钩时冒一个大"❗"
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: haloTex(), color: 0xfff1b8, transparent: true, opacity: 0.6, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    halo.rotation.x = -Math.PI / 2; halo.position.y = 0.035; halo.renderOrder = 5; halo.raycast = () => {};
    bob.root.add(halo);
    const lamp = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: 0xffe36b, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    lamp.scale.setScalar(0.16); lamp.position.y = 0.13; lamp.raycast = () => {};
    bob.float.add(lamp);
    const alert = new THREE.Sprite(new THREE.SpriteMaterial({ map: alertTex(), transparent: true, depthWrite: false, depthTest: false, fog: false }));
    alert.renderOrder = 20; alert.visible = false; alert.raycast = () => {};
    world.add(alert);
    const trail = Array.from({ length: 7 }, () => { const d = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: 0xffffff, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); d.visible = false; d.raycast = () => {}; world.add(d); return d; });
    return {
      actor, rod, bob, fline, drops, glow, beam, beamMat, halo, lamp, alert, trail, hist: [], nibs: [],
      state: "idle", caught: null, pull: null, atDock: false, local: false,
      // v72 会动的量全走弹簧（fishfx.js）：竿的角度 / 弯度 / 侧弯、浮漂的位置 / 沉浮 / 歪斜、光的亮度、竿拿出来的大小
      M: { ang: new Spring(ROD_REST, 8, 0.8), bend: new Spring(0, 22, 0.3), side: new Spring(0, 9, 0.6), bob: new Spring3(6, 1), dip: new Spring(0, 11, 0.25), tilt: new Spring(0, 9, 0.35), lean: new Spring(0, 9, 0.35), glow: new Spring(0, 7, 1), beam: new Spring(0, 7, 1), grow: new Spring(0, 11, 0.7) },
      // 码头只有 0.62 宽：两个人一前一后站（恐龙在最前面，小猫往回半步），各自偏一点
      stand: DOCK.tip.clone().addScaledVector(PERP, side * 0.17).addScaledVector(DOCK.dir, side > 0 ? 0 : -0.6),
      // v34：浮漂甩到画面正前方偏右的海面上（以前恐龙那根往画面左边甩，被人挡住/出画）。小猫站后半步，甩得更靠右，两根线不打架
      bobFrom: new THREE.Vector3(), bobTo: DOCK.tip.clone().addScaledVector(DOCK.dir, side > 0 ? 3.6 : 3.1).addScaledVector(PERP, side > 0 ? -0.95 : -1.45).setY(SEA_Y),
    };
  }
  const SLOTS = { me: makeSlot("me", 1), her: makeSlot("her", -1) };
  const slotList = Object.values(SLOTS);
  const busyFishing = (actor) => SLOTS[actor].state !== "idle";

  function holdRod(sl) {
    const who = sl.actor;
    const parts = who === "her" ? kitten : dino.parts();
    const arm = parts.arms[1];
    sl.rodK = ACTOR / (who === "her" ? KITTEN_SCALE : dino.scale()) * 0.95;
    if (sl.rod.root.parent === arm && sl.rod.root.visible) return; // 连着钓：竿一直在手里，不重新挂（重新挂会让动态合批重建一次，卡一下）
    arm.add(sl.rod.root);
    sl.rod.root.position.set(0.02, -0.18, 0.1);
    sl.M.ang.set(ROD_REST); sl.M.bend.set(0); sl.M.side.set(0); sl.M.grow.set(0.05);
    sl.rod.root.rotation.set(ROD_REST, 0, 0);
    sl.rod.root.scale.setScalar(sl.rodK * 0.05);
    sl.rod.root.visible = true;
  }
  function dropRod(sl) { sl.rod.root.removeFromParent(); sl.rod.root.visible = false; }
  // v72 鱼的模型在等鱼的时候就先造好、着色器先编好；出水那一刻不再卡一下
  function prepFish(sl, id) {
    dropPrep(sl);
    sl.prep = { id, it: null };
    const p = sl.prep;
    wait(0.45).then(() => {
      if (sl.prep !== p) return;
      p.it = buildFish(id, { toon, outlined });
      if (ctx.precompile) ctx.precompile(p.it.root);
    });
  }
  function dropPrep(sl) { if (sl.prep && sl.prep.it) disposeBuilt(sl.prep.it.root); sl.prep = null; }

  // 普通钓鱼：request() 一开始就发，返回最终结果 { catch, rarity, ... }。
  // 比赛（opts.derby）：浮漂落水时才调 request()，它返回 { bite: 毫秒, reel(react|null) → Promise<结果> }；
  //   咬钩后等玩家点"拉"，把反应时间交给 reel()，服务器这时才抽鱼。结果里 catch 为 null 表示鱼跑了。
  //   opts.stay：钓完留在码头（比赛连着钓）。opts.local：是不是本机玩家自己在钓（决定要不要冒"快拉"按钮）。
  async function fish(whoReal, request, opts = {}) {
    // 他在床上睡着时，换小猫替他去钓（比赛时不换）
    const who = whoReal === "me" && dino.sleeping() && !opts.derby ? "her" : whoReal;
    const sl = SLOTS[who];
    if (sl.state !== "idle") return null;
    // 比赛里换钓点（码头 ⇄ 水潭）：先收竿走回去，再走到新地方
    if (sl.atDock && opts.spot && (opts.spot === "pool") !== !!sl.atPool) await leaveDock(who);
    // v53：人已经走离钓位了（还挂着"在码头"）：先收竿，再老老实实走回钓位去甩，不在草地上隔空甩
    if (sl.atDock && !opts.derby && awayFrom(sl)) await leaveDock(who);
    if (sl.state !== "idle") return null;
    sl.state = "walking";
    // v53 走开就收竿：abort() 一来，剩下的等待（飞竿、等咬钩、等"拉"）立刻结束
    sl.abort = false;
    const ab = new Promise((r) => { sl.abortNow = r; });
    const w = (s) => Promise.race([wait(s), ab]);
    sl.local = opts.local !== false;
    sl.follow = !!opts.follow; // v66：跟着对方的真实状态演（对方不收竿就一直站着），不抢我的镜头
    sl.session = !!opts.session; // 自己点的"连续钓"：钓完站在原地等下一竿
    if (who === "her") getUp();
    const go = (p) => (who === "her" ? move(her, p, 2.4) : dino.go(p));
    // 瀑布下的水潭（v15）：站在水潭靠草地这一边，浮漂落在水潭中间；钓完直接走回家
    const pool = opts.spot === "pool";
    if (pool && !sl.dockStand) {
      sl.dockStand = sl.stand; sl.dockBob = sl.bobTo;
      const toC = new THREE.Vector3(-POOL.x, 0, -POOL.z).normalize();
      const side = new THREE.Vector3(-toC.z, 0, toC.x).multiplyScalar(who === "her" ? -0.22 : 0.22);
      sl.stand = new THREE.Vector3(POOL.x, 0, POOL.z).addScaledVector(toC, POOL.r + 0.42).add(side);
      sl.stand.y = Math.max(0, W.heightAt(sl.stand.x, sl.stand.z));
      sl.bobTo = new THREE.Vector3(POOL.x, -0.1, POOL.z).addScaledVector(toC, 0.08).add(side);
      sl.atPool = true;
    }
    const faceSea = () => (sl.atPool ? sl.bobTo.clone().setY(sl.stand.y) : sl.stand.clone().add(DOCK.dir));
    if (who === "her") her.face = null; else dino.face(null);
    const res = opts.derby ? null : request();
    // v33：有寻路网格就直接走到钓位（以前一律先去码头根部，人站在码头上点钓鱼会先往回走一大圈）
    if (!sl.atDock) { if (!sl.atPool && !(nav && nav.ready())) await go(DOCK.base); await go(sl.stand); sl.atDock = true; }
    if (who === "her") her.face = faceSea; else dino.face(faceSea);
    holdRod(sl);
    await wait(0.3);
    // 甩竿
    sl.state = "casting";
    sl.water = sl.atPool ? sl.bobTo.y : SEA_Y;
    sl.castT = T; sl.released = false; sl.landed = false; sl.hist.length = 0; sl.fight = null;
    sl.bob.root.scale.setScalar((sl.atPool ? 1.6 : 2.6) * ACTOR);
    sl.rod.tip.getWorldPosition(sl.bobFrom); world.worldToLocal(sl.bobFrom);
    sl.M.bob.set(sl.bobFrom.clone().setY(sl.bobFrom.y - 0.2)); sl.M.dip.set(0); sl.M.tilt.set(0); sl.M.lean.set(0);
    sl.bob.root.position.copy(sl.M.bob.x); sl.fline.reset();
    sl.bob.root.visible = true;
    await w(CAST_WIND + CAST_REL + CAST_FLY);
    if (!sl.landed) sl.landT = T;
    sl.nibs = [];
    sl.state = "waiting";
    let result, pulled = false;
    if (opts.derby) {
      let c;
      try { c = await request(); } catch (e) { c = { error: e.message || "失败" }; }
      if (c.error) { await wait(0.5); await endFishing(sl, opts.stay); return c; }
      planNibbles(sl, c.bite / 1000);
      await wait(c.bite / 1000);
      sl.state = "bite";
      sl.biteT = T;
      const t0 = performance.now();
      if (sl.local) dispatchEvent(new CustomEvent("nest:fish-bite", { detail: { who, derby: true, ...screenOf(world.localToWorld(sl.bobTo.clone())) } }));
      pulled = await Promise.race([new Promise((r) => { sl.pull = () => r(true); }), wait(1.6).then(() => false)]);
      sl.pull = null;
      const react = pulled ? Math.round(performance.now() - t0) : null;
      try { result = await c.reel(react); } catch (e) { result = { error: e.message || "失败" }; }
    } else {
      try { result = await res; } catch (e) { result = { error: e.message || "失败" }; }
      if (result.error) { await wait(0.8); await endFishing(sl, opts.stay); return result; }
      const biteIn = opts.biteIn != null ? opts.biteIn : 1.6 + Math.random() * 2.4;
      if (result.catch) prepFish(sl, result.catch);
      planNibbles(sl, biteIn);
      await w(biteIn);
      sl.state = "bite";
      sl.biteT = T;
      if (sl.local && !sl.abort) dispatchEvent(new CustomEvent("nest:fish-bite", { detail: { who, ...screenOf(world.localToWorld(sl.bobTo.clone())) } }));
      // 等"拉"：最多 2.2 秒，不拉也会自己拉上来（差点跑了）
      pulled = await Promise.race([new Promise((r) => { sl.pull = () => r(true); }), wait(opts.local === false ? 0.4 : 2.2).then(() => false), ab.then(() => false)]);
      sl.pull = null;
      // v33 稀有以上：拉住以后进入拉竿小游戏，赢了才算钓到；没拉 = 跑了
      if (result.pending && result.land) {
        let g = { ok: false, perfect: false };
        if (pulled && opts.mini) { sl.state = "fight"; sl.biteT = T; try { g = await opts.mini(result, (st) => { sl.fight = st; }); } catch (e) { g = { ok: false }; } }
        try { result = await result.land(g.ok, g.perfect); } catch (e) { result = { error: e.message || "失败" }; }
        if (result.catch) pulled = true;
      }
    }
    if (result.error || !result.catch) { // 鱼跑了 / 出错
      splash(sl, sl.M.bob.x, 1.2, 10);
      sl.M.dip.v += 1.6; // 线一松，浮漂弹起来晃两下
      dropPrep(sl);
      sl.landT = -9; sl.nibs = [];
      sl.state = "waiting";
      dispatchEvent(new CustomEvent("nest:fish-miss", { detail: { ...result, who: whoReal, derby: !!opts.derby, local: sl.local, ...screenOf(world.localToWorld(sl.bobTo.clone())) } }));
      await wait(0.6);
      await endFishing(sl, opts.stay);
      return result;
    }
    const it = sl.prep && sl.prep.it && sl.prep.id === result.catch ? sl.prep.it : buildFish(result.catch, { toon, outlined });
    if (sl.prep && sl.prep.it === it) sl.prep = null; else dropPrep(sl);
    if (result.king) it.root.scale.multiplyScalar(2.2); // 鱼王：大一圈
    const hh = world.worldToLocal(headOf(who === "her" ? kitten : dino.parts()));
    const dst = hh.add(new THREE.Vector3(0, 0.9 * ACTOR, 0)).lerp(sl.stand.clone().add(DOCK.dir.clone().multiplyScalar(0.6)).setY(1.6 * ACTOR), 0.4);
    sl.flight = catchFlight(it, { from: sl.M.bob.x, to: dst, water: sl.water, scale: 1.55 * ACTOR });
    sl.caught = it;
    it.root.traverse((n) => { n.raycast = () => {}; });
    world.add(it.root);
    sl.state = "reeling";
    sl.reelT = T;
    const col = RARITY_COL[result.rarity] || 0xffffff;
    sl.glow.color.setHex(col); sl.beamMat.color.setHex(col);
    splash(sl, sl.M.bob.x, 0.8, 0);
    await wait(1.05);
    sl.state = "reveal";
    sl.revealT = T;
    if (result.rarity === "epic" || result.rarity === "legend") burst(stars, it.root.position.clone(), 10, 1.4);
    const at = screenOf(world.localToWorld(it.root.position.clone()));
    dispatchEvent(new CustomEvent("nest:fish-reveal", { detail: { ...result, quick: result.quick ?? pulled, derby: !!opts.derby, local: sl.local, ...at } }));
    // v33：快一点，钓完马上能再甩；v72：看清楚了就能直接点"甩竿"，剩下的展示不用等（skipReveal）
    await Promise.race([wait(opts.derby ? 1.9 : result.rarity === "legend" ? 3.0 : result.rarity === "common" ? 1.5 : 2.2), new Promise((r) => { sl.skip = r; })]);
    sl.skip = null;
    // 鱼一个小弧线跳回海里（以后在浅水区游）
    sl.state = "release";
    sl.relT = T;
    sl.flight.drop(T, sl.bobTo);
    await wait(0.72);
    world.remove(it.root);
    disposeBuilt(it.root);
    sl.caught = null; sl.flight = null;
    addSwimmer(result.catch);
    await endFishing(sl, opts.stay);
    return result;
  }
  async function endFishing(sl, stay) {
    sl.bob.root.visible = false; sl.alert.visible = false;
    for (const d of sl.trail) d.visible = false;
    dropPrep(sl); sl.skip = null;
    if (stay) { sl.state = "idle"; return; } // 比赛：竿还拿着，人留在码头
    sl.abort = false;
    dropRod(sl);
    // v33 游戏模式里自己收竿：人就停在原地（自己用摇杆走），不再自动走回家
    // v66 对方的角色也停在原地：它接下来去哪，由对方发来的位置决定
    if (!sl.local || document.body.classList.contains("immersive")) {
      sl.atDock = false; sl.session = false;
      if (sl.actor === "her") her.face = null; else dino.face(null);
      if (sl.atPool) { sl.stand = sl.dockStand; sl.bobTo = sl.dockBob; sl.dockStand = sl.dockBob = null; sl.atPool = false; }
      sl.state = "idle";
      return;
    }
    sl.state = "walking";
    sl.atDock = false;
    sl.session = false;
    const who = sl.actor;
    const pool = sl.atPool;
    if (who === "her") { her.face = null; if (!pool) await move(her, DOCK.base, 2.2); await move(her, HER_HOME, 1.8); }
    else { dino.face(null); if (!pool) await dino.go(DOCK.base); await dino.go(dino.home()); }
    if (pool) { sl.stand = sl.dockStand; sl.bobTo = sl.dockBob; sl.dockStand = sl.dockBob = null; sl.atPool = false; }
    sl.state = "idle";
  }
  // 比赛结束 / 不钓了：从码头走回家
  async function leaveDock(actor) {
    const sl = SLOTS[actor];
    if (!sl.atDock || sl.state !== "idle") return;
    sl.state = "walking";
    sl.atDock = false;
    await endFishing(sl, false);
  }
  // 连续钓：本机玩家现在站在哪个钓点（"sea" 码头 / "pool" 水潭 / null）、是不是正忙着、收竿回家
  // （走开收竿中的不算：钓鱼按钮马上让位给岛上的互动按钮）
  const sessionSlots = () => slotList.filter((sl) => sl.session && sl.local && sl.atDock && !sl.abort);
  function localSpot() { const sl = sessionSlots()[0]; return sl ? (sl.atPool ? "pool" : "sea") : null; }
  function localBusy() { return slotList.some((sl) => sl.local && sl.state !== "idle"); }
  function leaveLocal() { return Promise.all(sessionSlots().map((sl) => leaveDock(sl.actor))); }
  // 镜头对准哪：有人在水潭钓 → 水潭；码头上有人 → 码头
  function fishFocus() {
    const on = slotList.filter((sl) => (sl.state !== "idle" || sl.atDock) && !sl.abort && !sl.follow);
    if (!on.length) return null;
    return on.every((sl) => sl.atPool) ? "pool" : "dock";
  }
  // 钓鱼大赛的鱼王（v17）：浮出水面时，码头前的海里有一个大黑影绕圈游、时不时溅水花
  const kingShadow = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ color: 0x0b2236, transparent: true, opacity: 0, depthWrite: false }));
  kingShadow.rotation.x = -Math.PI / 2; kingShadow.scale.set(0.95, 0.42, 1); kingShadow.visible = false; kingShadow.raycast = () => {};
  kingShadow.userData.dynamic = true;
  world.add(kingShadow);
  let kingOn = false, kingSplash = 0;
  function setKing(k) { kingOn = !!(k && k.up && !k.landed); }
  function kingTick(t) {
    const m = kingShadow.material;
    m.opacity += ((kingOn ? 0.42 : 0) - m.opacity) * 0.05;
    kingShadow.visible = m.opacity > 0.01;
    if (!kingShadow.visible) return;
    const a = t * 0.5, c = DOCK.bobber, r = 1.1;
    kingShadow.position.set(c.x + Math.cos(a) * r, SEA_Y + 0.02, c.z + Math.sin(a) * r);
    kingShadow.rotation.z = -a - Math.PI / 2;
    if (kingOn && t > kingSplash) { W.splash(kingShadow.position.clone(), 1.2); kingSplash = t + 2.5 + Math.random() * 2; }
  }
  // v53 走开就收竿：自己连续钓时用摇杆走离钓位，竿收起来、钓鱼按钮让给岛上的互动；
  // 还在飞竿 / 等鱼时走开 = 马上收线（已经抽到的普通鱼照样拉上来，稀有鱼没拉住就跑了）
  const WALK_AWAY = 1.6;
  const posOf = (sl) => (sl.actor === "her" ? herPos() : dinoPos());
  function awayFrom(sl) { const p = posOf(sl); return Math.hypot(p.x - sl.stand.x, p.z - sl.stand.z) > WALK_AWAY; }
  function walkAwayTick() {
    for (const sl of slotList) {
      if (!sl.session || !sl.local || !sl.atDock || sl.abort || !awayFrom(sl)) continue;
      if (sl.state === "idle") { leaveDock(sl.actor); dispatchEvent(new CustomEvent("nest:fish-walkaway", { detail: { who: sl.actor } })); }
      else if (sl.state === "casting" || sl.state === "waiting" || sl.state === "bite") {
        sl.abort = true; if (sl.abortNow) sl.abortNow();
        dispatchEvent(new CustomEvent("nest:fish-walkaway", { detail: { who: sl.actor, mid: true } }));
      }
    }
  }
  // v72 展示渔获时提前结束（至少看 0.7 秒）：玩家已经点了"再甩一竿"
  const revealing = () => slotList.find((sl) => sl.local && sl.state === "reveal" && sl.skip && T - sl.revealT > 0.7);
  function skipReveal() { const sl = revealing(); if (!sl) return false; sl.skip(); return true; }
  // 一圈水纹 + 几颗水珠
  function splash(sl, p, big, n = 0, up = 1.6) {
    const y = sl.water ?? SEA_Y;
    W.splash(p, sl.atPool ? big * 0.5 : big, y);
    if (n) sl.drops.burst(new THREE.Vector3(p.x, y + 0.03, p.z), n, sl.atPool ? up * 0.7 : up, sl.atPool ? 0.4 : 0.75);
  }
  function pull() { for (const sl of slotList) if (sl.pull && sl.local) { sl.pull(); return true; } return false; }

  const tipP = new THREE.Vector3(), topP = new THREE.Vector3(), aimP = new THREE.Vector3(), mouthP = new THREE.Vector3(), tmpA = new THREE.Vector3();
  function updateSlot(sl, t, cameraLocal, dt) {
    const { rod, bob, M, bobTo, halo, lamp, trail, hist, glow, beam, beamMat } = sl, st = sl.state, water = sl.water ?? SEA_Y;
    sl.drops.update(dt, water);
    if (!rod.root.visible) { // 没拿着竿：线、光都收干净
      sl.fline.line.visible = false; glow.intensity = 0; beam.visible = false; M.glow.set(0); M.beam.set(0);
      return;
    }
    rod.root.scale.setScalar(sl.rodK * Math.max(0.05, M.grow.to(1, dt)));
    rod.tip.getWorldPosition(tipP); world.worldToLocal(tipP);
    const ct = t - sl.castT;
    // 每个状态只定"目标"：竿的角度 a（快慢 aw / 阻尼 az）、受力的弯度 load、侧弯 side、线的松紧 slack
    let a = ROD_REST + Math.sin(t * 1.3) * 0.02, aw = 7, az = 0.85, load = 0.05 + Math.sin(t * 1.3 + 1) * 0.015, side = 0, slack = 0.07, dip = 0, dw = 11, dz = 0.25, tilt = Math.sin(t * 1.3) * 0.08, lean = Math.sin(t * 1.7) * 0.06, spin = 0;
    let lineOn = false, light = 0, bobAt = null;
    if (st === "casting") {
      lineOn = true; tilt = lean = 0;
      if (ct < CAST_WIND) { a = ROD_REST - 1.5; aw = 12; az = 1; slack = 0; } // 蓄力：竿往后举过头顶
      else if (ct < CAST_WIND + 0.3) { a = ROD_REST + 0.34; aw = 23; az = 0.62; slack = 0.02; } // 一甩
      else { a = ROD_REST + 0.05; aw = 7; az = 0.7; slack = 0.05; }
      if (ct < CAST_WIND + CAST_REL) M.bob.to(aimP.copy(tipP).setY(tipP.y - 0.2), dt, 17, 0.4); // 浮漂吊在竿尖下面，跟着荡
      else {
        if (!sl.released) { sl.released = true; sl.relAt = t; sl.bobFrom.copy(M.bob.x); }
        const f = sl.bobFrom, k = Math.min(1, (t - sl.relAt) / CAST_FLY), e = k * (1.22 - 0.22 * k);
        aimP.lerpVectors(f, bobTo, e); aimP.y = lerp(f.y, water, k) + (sl.atPool ? 0.7 : 1.25) * 4 * k * (1 - k) * 0.9;
        M.bob.set(aimP); spin = -Math.PI * 2 * smooth01(k);
        if (k >= 1 && !sl.landed) { sl.landed = true; sl.landT = t; M.dip.v = -1.5; splash(sl, bobTo, 1.1, 12, 1.5); }
      }
      if (sl.landed) dw = 10;
    } else if (st === "waiting") {
      lineOn = true; bobAt = bobTo;
      const calm = clamp01((t - (sl.landT || 0)) / 1.6);
      dip = Math.sin(t * 2) * 0.011 * calm; dw = 10; dz = 0.2;
      while (sl.nibs.length && t > sl.nibs[0] + 0.45) sl.nibs.shift();
      const nb = sl.nibs.length && t >= sl.nibs[0] ? (t - sl.nibs[0]) / 0.45 : -1;
      if (nb >= 0) { // 试探：轻轻往下点一下，竿梢跟着点一下
        if (sl.nibFx !== sl.nibs[0]) { sl.nibFx = sl.nibs[0]; M.dip.v -= 0.75; M.lean.v += (Math.random() - 0.5) * 5; splash(sl, bobTo, 0.35); }
        if (nb < 0.4) load += 0.16;
      }
    } else if (st === "bite") {
      // v35 咬钩：不变色，靠动作——浮漂被一下一下猛拽到水下、被鱼往外拖着走，每拽一下溅水、鱼线绷直、竿尖往下点
      const bt = t - sl.biteT, per = 0.7, n = Math.floor(bt / per), p = (bt % per) / per;
      if (n !== sl.biteN || sl.biteOf !== sl.biteT) {
        if (sl.biteOf !== sl.biteT) sl.dragDir = DOCK.dir.clone().applyAxisAngle(UP, (Math.random() - 0.5) * 1.6);
        sl.biteN = n; sl.biteOf = sl.biteT;
        splash(sl, M.bob.x, n === 0 ? 1.1 : 0.6, n === 0 ? 9 : 4, 1.3);
      }
      const down = p < 0.36;
      lineOn = true; slack = 0.004;
      bobAt = aimP.copy(bobTo).addScaledVector(sl.dragDir, (sl.atPool ? 0.12 : 0.38) * smooth01(bt / 1.6)).addScaledVector(PERP, Math.sin(bt * 7) * 0.03);
      dip = down ? -0.19 : 0.015; dw = down ? 26 : 17; dz = down ? 0.9 : 0.42;
      tilt = down ? 0.1 : Math.sin(t * 15) * 0.14; lean = down ? -0.5 : 0;
      a = ROD_REST + 0.12 + (down ? 0.16 : 0); aw = 15; az = 0.6; load = down ? 0.75 : 0.28;
    } else if (st === "fight") {
      // v33 拉竿小游戏：v72 起岛上演的就是小游戏里的真实情况——鱼往上窜浮漂就往一边跑、进度越高离岸越近、按住时竿往后扬
      const g = sl.fight || { f: 0.5 + 0.3 * Math.sin(t * 2.3), v: 0, p: 0.3, hold: false, on: true };
      const wide = sl.atPool ? 0.28 : 1.5, near = sl.atPool ? 0.12 : 1.15;
      bobAt = aimP.copy(bobTo).addScaledVector(PERP, (g.f - 0.5) * wide + Math.sin(t * 3.1) * 0.05).addScaledVector(DOCK.dir, -near * smooth01(g.p) + Math.sin(t * 1.7) * 0.06);
      lineOn = true; slack = g.on ? 0.002 : 0.03; dip = -0.07 + Math.sin(t * 8) * 0.03; dw = 16; dz = 0.5;
      tilt = -(g.f - 0.5) * 0.8; lean = -0.25;
      a = ROD_REST + 0.2 - (g.hold ? 0.42 : 0); aw = 8; az = 0.75;
      load = (g.on ? 1.0 : 0.6) + Math.min(0.35, Math.abs(g.v) * 0.3) + Math.sin(t * 11) * 0.05; side = -(g.f - 0.5) * 0.9;
      if (g.hold) rod.handle.rotation.z -= dt * 16;
      if (t > (sl.nextSp || 0)) { sl.nextSp = t + 0.4 + Math.random() * 0.4; splash(sl, M.bob.x, 0.6, 4, 1.2); }
    } else if (sl.caught && sl.flight) {
      const ev = sl.flight.update(t, dt, cameraLocal), c = sl.caught.root, k = clamp01((t - sl.reelT) / 0.9);
      if (ev.out) { bob.root.visible = false; splash(sl, sl.M.bob.x, 1.6, 22, 2.6); }
      if (ev.splash) splash(sl, bobTo, 1.2, 14, 1.8);
      if (st === "reeling" && k < 1 && Math.floor(t * 14) !== sl.dripN) { sl.dripN = Math.floor(t * 14); sl.drops.burst(c.position, 1, 0.3, 0.25); } // 身上往下滴水
      swim(sl.caught, t, 2.1 - 0.9 * smooth01((t - sl.reelT) / 1.6));
      if (st === "reeling") { lineOn = k < 0.92; slack = 0.01; a = ROD_REST - 0.85; aw = 8; az = 0.7; load = 0.9 * (1 - smooth01(k)); rod.handle.rotation.z -= dt * 20; light = 1; dip = -0.25; dw = 14; dz = 0.9; }
      else if (st === "reveal") {
        a = ROD_REST - 0.35; aw = 5; light = 1;
        if (sl.caught.openLid) sl.caught.openLid(smooth01((t - sl.revealT) / 0.9));
        if (sl.caught.puff) sl.caught.puff(smooth01((t - sl.revealT) / 0.6));
      }
      // 光打在鱼朝镜头的上方，隔开一段：贴着鱼放会把花纹全照白（以前锦鲤的红斑就看不见）
      glow.position.copy(c.position); if (cameraLocal) { tmpA.subVectors(cameraLocal, c.position).setLength(0.7); glow.position.add(tmpA); } glow.position.y += 0.7;
      beam.position.set(c.position.x, c.position.y - 0.4, c.position.z);
    }

    // 竿：角度走弹簧；弯度 = 受力 + 甩动的惯性（竿梢总是慢半拍，停下来还会抖两下）
    M.ang.to(a, dt, aw, az);
    M.bend.to(load - Math.max(-0.9, Math.min(0.9, M.ang.v * 0.055)), dt, 24, 0.26);
    M.side.to(side, dt);
    rod.root.rotation.x = M.ang.x;
    rod.setBend(M.bend.x, M.side.x);
    rod.root.updateWorldMatrix(true, true);
    rod.tip.getWorldPosition(tipP); world.worldToLocal(tipP);

    // 浮漂
    if (bobAt) M.bob.to(bobAt, dt, st === "fight" ? 5 : 8, 1);
    M.dip.to(dip, dt, dw, dz); M.tilt.to(tilt, dt); M.lean.to(lean, dt);
    if (bob.root.visible) {
      bob.root.position.copy(M.bob.x);
      if (st !== "casting" || sl.landed) bob.root.position.y = water;
      bob.float.position.y = 0.012 + M.dip.x;
      bob.float.rotation.set(M.lean.x + spin, 0, M.tilt.x);
      bob.ripple.visible = st !== "casting";
      if (bob.ripple.visible) {
        const rp = st === "waiting" ? ((t - (sl.landT || 0)) * 0.35) % 1 : ((t - sl.biteT) / 0.7) % 1, big = st === "waiting" ? 1.6 : 2.4, q = Math.max(0, rp);
        bob.ripple.scale.setScalar(0.8 + big * (1 - (1 - q) * (1 - q))); bob.ripple.material.opacity = 0.5 * (1 - q) * Math.min(1, q * 8);
      }
    }
    // v34 柔光 / 夜光漂 / 甩竿拖尾。柔光只是让人找得到浮漂（夜里尤其），不拿它报信号：咬钩时被搅散一点，不变色
    const flying = st === "casting" && !sl.landed, pulse = 0.5 + 0.5 * Math.sin(t * 2.2), biting = st === "bite" || st === "fight";
    halo.visible = !flying;
    halo.material.opacity += ((flying ? 0 : biting ? 0.22 : 0.32 + 0.18 * pulse) - halo.material.opacity) * (1 - Math.exp(-dt * 8));
    halo.scale.setScalar(halo.scale.x + ((biting ? 1.3 : 1 + 0.1 * pulse) - halo.scale.x) * (1 - Math.exp(-dt * 8)));
    lamp.material.opacity = 0.75 + 0.25 * Math.sin(t * 3);
    if (flying && sl.released) { hist.unshift(bob.root.position.clone()); if (hist.length > trail.length * 2) hist.pop(); }
    else if (hist.length) hist.pop();
    trail.forEach((d, i) => {
      const h = hist[i * 2];
      d.visible = !!h;
      if (h) { d.position.copy(h); d.scale.setScalar(0.12 * (1 - i / trail.length)); d.material.opacity = 0.7 * (1 - i / trail.length); }
    });
    // 光
    glow.intensity = 0.4 * M.glow.to(light, dt); beamMat.opacity = 0.16 * M.beam.to(st === "reveal" ? 1 : 0, dt); beam.visible = beamMat.opacity > 0.004;
    // 鱼线：竿梢 → 浮漂（出水时 → 鱼嘴）
    if (sl.caught && bob.root.visible === false) {
      const c = sl.caught.root;
      c.updateWorldMatrix(true, false); mouthP.set(sl.caught.swims ? 0.24 : 0, sl.caught.swims ? 0 : 0.2, 0); c.localToWorld(mouthP); world.worldToLocal(mouthP);
      sl.lineEnd = mouthP;
    } else if (bob.root.visible) { bob.root.updateWorldMatrix(true, true); world.worldToLocal(bob.top.getWorldPosition(topP)); sl.lineEnd = topP; }
    if (sl.lineEnd) sl.fline.update(tipP, sl.lineEnd, { show: lineOn, slack, floor: water + 0.015, wind: slack > 0.03 ? 0.035 : 0 }, t, dt);
  }

  /* ------------------------------------------------------------ 浅水区游泳的鱼（钓到过的鱼都会在这里） */
  const swimmers = [];
  // v15：60 种鱼（v50：137 种）。海里的（码头 / 远洋）在浅水区绕岛游，水潭的在水潭里打转；传说级和物件不出来
  const swimOk = (id) => FISH[id] && FISH[id].kind === "fish" && FISH[id].rarity !== "legend" && id !== "mermaid";
  function addSwimmer(id) {
    if (!swimOk(id) || swimmers.filter((s) => s.id === id).length >= 2) return;
    const inPool = FISH[id].spot === "pool";
    if (inPool ? swimmers.filter((s) => s.pool).length >= 4 : swimmers.filter((s) => !s.pool).length >= 14) return;
    const it = buildFish(id, { toon, outlined, lod: "low" }); // v50：海里游的鱼用低细节模型
    it.root.scale.setScalar(inPool ? 0.42 : id === "whale" ? 1.6 : 1.1);
    it.root.traverse((o) => { o.raycast = () => {}; });
    world.add(it.root);
    swimmers.push(inPool
      ? { id, it, pool: true, r: 0.12 + Math.random() * 0.22, a: Math.random() * Math.PI * 2, sp: (0.35 + Math.random() * 0.3) * (Math.random() < 0.5 ? -1 : 1), y: -0.16, ph: Math.random() * 6 }
      : { id, it, r: (4.75 + Math.random() * 0.9) * K, a: Math.random() * Math.PI * 2, sp: (0.12 + Math.random() * 0.1) * (Math.random() < 0.5 ? -1 : 1), y: id === "jelly" ? -0.12 : -0.2, ph: Math.random() * 6 });
  }
  // v60：要补的鱼排队，每 60ms 造一条，不在开局一帧里把十几条鱼全造完（每条要几到十几毫秒）
  const swimQ = [];
  let swimT = 0;
  const pump = () => { swimT = 0; const id = swimQ.shift(); if (id) addSwimmer(id); if (swimQ.length) swimT = setTimeout(pump, 60); };
  function setBook(book) {
    for (const id of Object.keys(book || {})) {
      const have = swimmers.filter((s) => s.id === id).length + swimQ.filter((q) => q === id).length;
      const want = Math.min(2, book[id]);
      for (let i = have; i < want; i++) swimQ.push(id);
    }
    if (swimQ.length && !swimT) swimT = setTimeout(pump, 60);
  }

  const schools = [0xffb27a, 0x8fd3ff, 0xffe17a].map((c, i) => {
    const g = new THREE.Group();
    for (let k = 0; k < 7; k++) {
      const f = buildSchoolFish(c);
      f.position.set((k % 3) * 0.18 - 0.2, -(k % 2) * 0.06, Math.floor(k / 3) * 0.16 - 0.15);
      f.raycast = () => {};
      g.add(f);
    }
    g.userData = { r: (5.6 + i * 0.6) * K, a: i * 2.1, sp: (i % 2 ? -1 : 1) * (0.1 + i * 0.03) };
    world.add(g);
    return g;
  });

  /* ------------------------------------------------------------ 每帧 */
  const tmp = new THREE.Vector3();
  function stepActor(a, dt, root) {
    tmp.subVectors(a.target, root.position); tmp.y = 0;
    let d = tmp.length();
    while (d <= 0.07 && a.path && a.path.length > 1) { a.path.shift(); a.target.copy(a.path[0]).setY(0); tmp.subVectors(a.target, root.position); tmp.y = 0; d = tmp.length(); }
    if (d <= 0.04 && a.path) a.path = null;
    if (nav && nav.ready() && root.parent === world) root.position.y += (nav.groundY(root.position.x, root.position.z) - root.position.y) * Math.min(1, dt * 14);
    a.walking = d > 0.04;
    if (a.walking) {
      a.cur = (a.cur || 0.3) + ((a.speedNow || a.speed) - (a.cur || 0.3)) * Math.min(1, dt * 7); // v23：起步慢慢加速
      root.position.addScaledVector(tmp.normalize(), Math.min(d, dt * a.cur));
      root.rotation.y = lerpAngle(root.rotation.y, Math.atan2(tmp.x, tmp.z), 1 - Math.exp(-dt * 12));
    } else {
      a.cur = 0.3;
      if (a.arrive) { const r = a.arrive; a.arrive = null; r(); }
      const f = a.face && a.face();
      if (f) { tmp.subVectors(f, root.position); root.rotation.y = lerpAngle(root.rotation.y, Math.atan2(tmp.x, tmp.z), 0.12); }
    }
  }
  // Two hoof sweeps per cycle, from the 0.42 leg and ±0.55 rad swing in her3d.
  const ponyStride = 4 * 0.42 * Math.sin(0.55) * PONY_SCALE;
  let gait = 0, blinkAt = 2;

  function update(t, dt, sky, cameraLocal) {
    T = t;
    kingTick(t);
    for (let i = waits.length - 1; i >= 0; i--) if (t >= waits[i].at) { waits[i].res(); waits.splice(i, 1); }

    // ---- 闲逛：小马在草地上慢慢走。小猫是真人在控制，停在哪就留在哪（v66；以前停 20 秒就自己走回家附近溜达，两边屏幕的位置就对不上了）
    if (!S.busy && !busyFishing("her") && !SLOTS.her.atDock && t > wanderAt && t > manualUntil) {
      wanderAt = t + 5 + Math.random() * 6;
      if (!S.riding && !S.asleep && Math.random() < 0.6) {
        const a = Math.random() * Math.PI * 2, r = Math.random() * 0.7;
        horse.target.copy(PONY_HOME).add(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      }
    }
    // 不在线 / 睡着（v26）：小猫走到双人床边，躺到自己那半边睡；小马在家待着。
    // 没有床（理论上不会）就还是趴在小马背上睡
    const napping = (S.asleep || !S.online) && !S.busy && !busyFishing("her") && !SLOTS.her.atDock && T > manualUntil;
    if (napping && !S.riding && !S.inBed && kitten.root.parent === world) {
      const side = BED ? BED.slot(1, 0.1, 0).add(new THREE.Vector3(0, 0, 0.62 * ACTOR).applyAxisAngle(UP, BED.root.rotation.y)).setY(0) : nearPoint(kitten.root.position, pony.root.position.clone().setY(0), 0.5 * GAP);
      if (kitten.root.position.clone().setY(0).distanceTo(side) > 0.15) {
        if (!her.walking && !her.arrive) { her.face = null; toBed = true; move(her, side, 1.6).then(() => { toBed = false; if ((S.asleep || !S.online) && !S.busy && T > manualUntil) { if (BED) bedKitten(true); else seatKitten(true); } }); }
      } else if (BED) bedKitten(true); else seatKitten(true);
    }
    if (!napping && (S.riding || S.inBed) && !S.busy) getUp();
    if (napping && !S.busy) horse.target.copy(PONY_HOME);

    if (!S.riding && !S.inBed) stepActor(her, dt, kitten.root);
    stepActor(horse, dt, pony.root);

    // ---- 小马
    if (horse.walking) {
      gait += dt * horse.cur * 2 * Math.PI / ponyStride;
      ponyWalk(pony, gait, 1);
    }
    else { ponyWalk(pony, 0, 0); ponyIdle(pony, t); }
    if (!(nav && nav.ready())) pony.root.position.y = 0;

    // ---- 小猫的身体
    const K = kitten, since = t - anim.t0, act = since < anim.dur ? anim.kind : "";
    const sleepy = (S.riding || S.inBed) && napping;
    let y = 0, sx = 1, sy = 1, rx = 0, rz = 0, ry = 0;
    if (her.walking && !S.riding && K.rig) { /* v69：走路由骨骼动画来（chars3d.js），不再整个身子蹦 */ }
    else if (her.walking && !S.riding) { y = Math.abs(Math.sin(t * 12 / ACTOR)) * 0.12; rz = Math.sin(t * 12 / ACTOR) * 0.08; }
    else if (sleepy) { const b = Math.sin(t * 1.5) * 0.5 + 0.5; sy = 0.95 + b * 0.04; rx = S.inBed ? 0 : 0.35; }
    else if (S.mood === "happy") { rz = Math.sin(t * 2) * 0.07; sy = 1 + Math.sin(t * 4) * 0.02; } // v47：开心不再原地蹦，轻轻晃 + 呼吸
    else if (S.mood === "tired" || S.mood === "sleepy") { rx = 0.12; sy = 0.95 + Math.sin(t * 1.4) * 0.02; }
    else if (S.mood === "angry") { const b = Math.sin(t * 9) * 0.5 + 0.5; sx = 1.05 + b * 0.03; sy = 0.97; }
    else { rz = Math.sin(t * 1.7) * 0.05; sy = 1 + Math.sin(t * 3.4) * 0.015; }
    if (act === "swing") { const k = since / anim.dur; rx -= Math.sin(k * Math.PI) * 0.35; y += 0.05; }
    if (act === "hug") { rx += 0.25; sx *= 1.04; }
    if (act === "kiss") { y += Math.sin(Math.min(1, since / 0.5) * Math.PI) * 0.35; rx += 0.2; }
    if (act === "hop") { y += Math.sin(since / anim.dur * Math.PI) * 0.5; }
    if (act === "highfive") { y += Math.sin(Math.min(1, since / 0.4) * Math.PI) * 0.3; }
    if (act === "blush") { rz += Math.sin(since * 10) * 0.08; }
    if (act === "startle") { y += Math.sin(Math.min(1, since / 0.4) * Math.PI) * 0.4; sy *= 1.05; }
    if (act === "stir") { sy *= 1 + Math.sin(since * 12) * 0.04; }
    if (act === "give") { rx += 0.15; }
    K.body.position.y = y;
    K.body.scale.set(sx, sy, sx);
    K.body.rotation.set(rx, ry, rz);
    if (S.riding && horse.walking) K.body.position.y += Math.abs(Math.sin(gait)) * 0.04;

    // 手
    K.arms.forEach((a, i) => {
      const s = i ? 1 : -1, base = s * 0.25;
      let z = base, x = 0;
      if (act === "swing" && i === 1) { z = 2.2 - Math.sin(since / anim.dur * Math.PI) * 1.6; }
      else if (act === "pat" && i === 1) { z = 2.5; x = -0.5 + Math.sin(since * 16) * 0.25; }
      else if (act === "hug") { z = s * 1.3; x = -0.9; }
      else if (act === "highfive" && i === 1) { z = 2.6; }
      else if (act === "give" || (act === "kiss" && i === 1)) { z = s * 0.6; x = -1.2; }
      else if (act === "poke" && i === 1) { z = 0.8; x = -1.3 + Math.sin(since * 20) * 0.2; }
      else if ((SLOTS.her.atDock || (busyFishing("her") && SLOTS.her.state !== "walking")) && i === 1) { z = 0.5; x = -0.6; }
      else if (S.mood === "happy" && !sleepy && her.walking) { z = base + s * (0.25 + Math.sin(t * 7 + i) * 0.2); }
      else if (S.mood === "happy" && !sleepy) { z = base + s * (0.12 + Math.sin(t * 2 + i) * 0.06); } // v47：站着手轻轻摆
      if (S.riding && !act) return;
      a.rotation.z = lerp(a.rotation.z, z, 0.3);
      a.rotation.x = lerp(a.rotation.x, x, 0.3);
    });
    // 头：看镜头，偶尔歪头；想你的时候看恐龙
    let yawT = !her.walking && window.NEST_IDLE_LOOK ? window.NEST_IDLE_LOOK(t + 3, 0.2) : Math.sin(t * 0.45) * 0.2; // v47：站着偶尔张望
    if (S.mood === "miss" && !S.busy) {
      const lp = K.body.worldToLocal(dino.root().getWorldPosition(new THREE.Vector3()));
      yawT = Math.max(-0.8, Math.min(0.8, Math.atan2(lp.x, lp.z)));
    }
    K.head.rotation.y = lerp(K.head.rotation.y, sleepy ? 0 : yawT, 0.1);
    K.head.rotation.z = S.mood === "miss" ? 0.18 : Math.sin(t * 0.8) * 0.06;
    K.head.rotation.x = sleepy ? 0.25 : 0;
    // 表情
    let eyes = "open";
    if (sleepy) eyes = "sleep";
    else if (act === "hug" || act === "kiss" || act === "blush" || act === "pat" || S.mood === "happy") eyes = "happy";
    else if (act === "startle" || act === "swing") eyes = "wide";
    else if (S.mood === "tired" || S.mood === "sleepy" || S.mood === "angry") eyes = "half";
    if (!sleepy && eyes === "open" && t > blinkAt) { eyes = "sleep"; if (t > blinkAt + 0.13) blinkAt = t + 2 + Math.random() * 3; }
    K.setEyes(eyes);
    if (K.blushMat) K.blushMat.opacity = act === "blush" || act === "hug" || act === "kiss" || S.mood === "miss" ? 0.95 : 0.5;
    if (K.tail) K.tail.rotation.y = Math.sin(t * (S.mood === "happy" ? 6 : 2)) * (sleepy ? 0.1 : 0.35);
    if (K.sweat) K.sweat.visible = S.mood === "tired" && !sleepy;
    if (K.cap) K.cap.visible = false;
    if (K.bubble) K.bubble.visible = sleepy && S.asleep;
    if (K.bubble && K.bubble.visible) K.bubble.scale.setScalar(0.4 + Math.sin(((t * 0.45) % 1) * Math.PI) * 1.1);
    if (K.yawn) K.yawn.visible = S.mood === "sleepy" && !sleepy && Math.sin(t * 0.6) > 0.9;

    // ---- 头顶：心情 / Zzz / 手上的东西
    const hh = world.worldToLocal(headOf(K));
    moodSprite.visible = !!S.mood && !sleepy && !S.busy;
    if (moodSprite.visible) moodSprite.position.set(hh.x + 0.2, hh.y + 0.15 + Math.sin(t * 2) * 0.04, hh.z);
    zz.forEach((s, i) => {
      s.visible = sleepy;
      if (!sleepy) return;
      const p = (t * 0.3 + i / 3) % 1;
      s.position.set(hh.x + 0.13 + p * 0.33, hh.y + p * 0.6, hh.z);
      s.material.opacity = Math.sin(p * Math.PI) * (S.asleep ? 1 : 0.6);
      s.scale.setScalar((0.12 + p * 0.13) * ACTOR);
    });
    if (prop.visible) {
      const hand = K.arms[1].getWorldPosition(new THREE.Vector3());
      world.worldToLocal(hand);
      prop.position.set(hand.x, hand.y + 0.2 * ACTOR, hand.z);
    }
    for (const list of [hearts, stars]) for (const s of list) {
      const p = (t - s.userData.t0) / 1.3;
      s.visible = p >= 0 && p < 1 && !!s.userData.at;
      if (!s.visible) continue;
      s.position.set(s.userData.at.x + s.userData.dx * 0.65 * (0.5 + p), s.userData.at.y + p * 0.65, s.userData.at.z + s.userData.dz * 0.65 * (0.5 + p));
      s.material.opacity = Math.sin(p * Math.PI);
      s.scale.setScalar(0.14 + p * 0.1);
    }

    // ---- 钓鱼
    for (const sl of slotList) updateSlot(sl, t, cameraLocal, dt);
    walkAwayTick();

    // ---- 浅水区的鱼
    schoolTick(t);
    for (const g of schools) {
      const u = g.userData; u.a += u.sp * dt;
      g.position.set(Math.cos(u.a) * u.r, SEA_Y - 0.22 + Math.sin(t + u.r) * 0.03, Math.sin(u.a) * u.r);
      g.rotation.y = -(u.a + Math.sign(u.sp) * Math.PI / 2);
    }
    for (const s of swimmers) {
      s.a += s.sp * dt;
      const x = Math.cos(s.a) * s.r + (s.pool ? POOL.x : 0), z = Math.sin(s.a) * s.r + (s.pool ? POOL.z : 0);
      s.it.root.position.set(x, (s.pool ? 0 : SEA_Y) + s.y + Math.sin(t * 1.2 + s.ph) * (s.pool ? 0.015 : 0.04), z);
      // 鱼头朝 +x：转到沿切线方向游
      const dir = Math.sign(s.sp);
      s.it.root.rotation.y = -(s.a + dir * Math.PI / 2);
      swim(s.it, t + s.ph, 1);
    }
  }

  function setState(next) {
    if ("online" in next) {
      if (next.online && !S.online && toBed && !S.asleep) { toBed = false; her.arrive = null; her.path = null; her.target.copy(kitten.root.position).setY(0); } // 正往床上走时发现其实在线：停下
      S.online = next.online;
    }
    if ("asleep" in next) S.asleep = next.asleep;
    if ("mood" in next) {
      S.mood = next.mood || null;
      if (S.mood) setEmoji(moodSprite, MOOD_EMOJI[S.mood] || "💭");
    }
  }

  return {
    update, play, setState, fish, pull, setBook, walkHer, steerHer, herFree, placeHer, herWalking: () => her.walking, leaveDock, setKing, localSpot, localBusy, leaveLocal, skipReveal, revealing: () => !!revealing(), fishFocus,
    // 小游戏用：让小猫走到某处（返回到达的 promise）/ 朝向某处
    herGo: (p) => { getUp(); manualUntil = T + 25; her.face = null; return move(her, p, 1.6); },
    herFace: (fn) => { her.face = fn; },
    kittenScale: KITTEN_SCALE,
    // fishing()：有人在钓或者站在码头上（镜头对准码头）；fishing(actor)：这个角色正在钓（站着等下一竿不算）
    fishing: (actor) => (actor ? busyFishing(actor) : slotList.some((sl) => sl.state !== "idle" || sl.atDock)),
    kittenScreen: () => screenOf(world.localToWorld(world.worldToLocal(headOf(kitten)))),
    kittenHead: () => headOf(kitten),
    herState: () => ({ online: S.online, asleep: S.asleep, riding: S.riding, inBed: S.inBed }),
    kitten, pony,
  };
}
