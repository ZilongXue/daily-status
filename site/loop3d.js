// v30 把核心循环搬回岛上：小屋门口的出货箱、高台上的工坊机器、码头边的心愿告示板。
// 走过去就能做事（scene3d 的 hotspots + window.NEST_ACTIONS），机器做好了头上冒 ✨，出货箱里有东西时冒 🪙。
// 状态来自 /life（setState），这里只负责摆出来、动起来。
import * as THREE from "three";
import { ISLE_K as K } from "./island3d.js?v=99";
import { MACHINES } from "./lifedata.js?v=99";

export function createLoop3D(ctx) {
  const { world, toon, outlined, W, DOCK, textSprite, decor, addTappable, walkable, models = null } = ctx;
  // v54：Blender 做的道具（tools/blender/props.py）：有就用，箱盖、货、便签、火苗、烟这些会动的仍是代码
  const VC = models && models.bin_body ? toon(0xffffff, { vertexColors: true }) : null;
  const mdl = (name) => { const m = new THREE.Mesh(models[name], VC); m.castShadow = true; return m; };
  const root = new THREE.Group();
  root.name = "loop";
  world.add(root);
  const mk = (geo, color, line = 0.02) => outlined(new THREE.Mesh(geo, toon(color)), line);
  const put = (g, x, z, rotY = 0) => { g.position.set(x, W.heightAt(x, z), z); g.rotation.y = rotY; root.add(g); return g; };
  const tagAll = (obj, what) => { obj.traverse((o) => { o.userData.what = what; }); addTappable(obj); return obj; };
  const sprite = (txt, s = 0.32) => { const sp = textSprite(txt, "#fff", 64); sp.scale.setScalar(s); sp.visible = false; return sp; };
  let st = null;

  // ---------------------------------------------------------------- 出货箱：小屋门口右手边
  const BIN = new THREE.Vector3(0.47, 0, -6.47);
  const bin = new THREE.Group();
  {
    const wood = 0xc98f5a, dark = 0x8a5a33;
    const lid = new THREE.Group(); lid.position.set(0, 0.31, -0.18);
    if (VC) {
      bin.add(mdl("bin_body"));
      const top = mdl("bin_lid"); top.position.y = -0.02; lid.add(top);
    } else {
      const body = mk(new THREE.BoxGeometry(0.52, 0.3, 0.36), wood); body.position.y = 0.15; bin.add(body);
      for (const y of [0.06, 0.24]) { const s = mk(new THREE.BoxGeometry(0.54, 0.04, 0.38), dark, 0.01); s.position.y = y; bin.add(s); }
      for (const x of [-0.24, 0.24]) { const s = mk(new THREE.BoxGeometry(0.04, 0.3, 0.38), dark, 0.01); s.position.set(x, 0.15, 0); bin.add(s); }
      const top = mk(new THREE.BoxGeometry(0.56, 0.04, 0.4), 0xb07a45); top.position.z = 0.2; lid.add(top);
      // 箱子前面的金币小牌子
      const tag = new THREE.Mesh(new THREE.CircleGeometry(0.06, 18), toon(0xffd166)); tag.position.set(0, 0.16, 0.185); bin.add(tag);
    }
    lid.rotation.x = -0.35; bin.add(lid); bin.userData.lid = lid;
    // 里面露出来的一点货：有东西的时候才显示
    const goods = new THREE.Group();
    [[0xff8a3d, -0.12], [0x6cc7ff, 0.02], [0x7ccf6b, 0.14]].forEach(([c, x], i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), toon(c)); m.position.set(x, 0.3, -0.02 + (i % 2) * 0.06); goods.add(m); });
    goods.visible = false; bin.add(goods); bin.userData.goods = goods;
  }
  bin.scale.setScalar(1.35);
  put(bin, BIN.x, BIN.z, -0.35);
  tagAll(bin, "shipbin");
  const binMark = sprite("🪙", 0.28); binMark.position.set(0, 0.72, 0); bin.add(binMark);

  // ---------------------------------------------------------------- 工坊：菜地后面一排（从镜头看在菜地上方），每种机器一台模型（多台标 ×n）
  const MZ = -9.36, SLOTS = [1.52, 2.15, 2.78, 3.41]; // v49：高台加深后往后挪、间距放宽
  const shed = new THREE.Group();
  {
    // 小木招牌
    if (VC) shed.add(mdl("ws_sign"));
    else {
      const post = mk(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), 0x8a5a33, 0.01); post.position.y = 0.25; shed.add(post);
      const board = mk(new THREE.BoxGeometry(0.4, 0.2, 0.04), 0xe8c28e, 0.012); board.position.set(0, 0.46, 0.02); shed.add(board);
    }
    const icon = textSprite("🛠", "#fff", 64); icon.scale.setScalar(0.17); icon.position.set(0, 0.46, 0.06); shed.add(icon);
  }
  shed.scale.setScalar(1.4);
  put(shed, 0.94, MZ - 0.05, 0.25);
  tagAll(shed, "workshop");
  const MODELS = { jar: buildJar, smoker: buildSmoker, jam: buildJam, hive: buildHive };
  const mach = {};
  Object.keys(MODELS).forEach((k, i) => {
    const g = MODELS[k]();
    g.scale.setScalar(1.5);
    put(g, SLOTS[i], MZ, 0);
    g.visible = false;
    tagAll(g, "workshop");
    const ready = sprite("✨", 0.3); ready.position.y = 0.7; g.add(ready);
    const cnt = sprite("", 0.2); cnt.position.set(0, 0.52, 0); g.add(cnt);
    mach[k] = { g, ready, cnt, n: -1, busy: false };
  });
  // 熏鱼箱冒烟
  const smoke = [];
  for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xf2f2f2, transparent: true, opacity: 0.6, depthWrite: false })); m.userData.ph = i / 3; mach.smoker.g.add(m); smoke.push(m); }
  // 蜂箱边的小蜜蜂
  const bees = [];
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffc83d })); b.userData.ph = i * 2.1; mach.hive.g.add(b); bees.push(b); }

  // ---------------------------------------------------------------- 心愿告示板：码头根部旁边
  const dir = DOCK.dir.clone().setY(0).normalize(), perp = new THREE.Vector3(-dir.z, 0, dir.x);
  const BOARD = walkable(DOCK.base.clone().multiplyScalar(0.6).addScaledVector(perp, -1.75));
  const board = new THREE.Group();
  const notes = [];
  {
    if (VC) board.add(mdl("wishboard"));
    else {
      for (const x of [-0.3, 0.3]) { const p = mk(new THREE.CylinderGeometry(0.035, 0.04, 0.72, 8), 0x8a5a33, 0.012); p.position.set(x, 0.36, 0); board.add(p); }
      const b = mk(new THREE.BoxGeometry(0.7, 0.42, 0.05), 0xd9a86c); b.position.set(0, 0.5, 0); board.add(b);
      const roof = mk(new THREE.BoxGeometry(0.82, 0.05, 0.16), 0xd9573f, 0.012); roof.position.set(0, 0.75, 0); roof.rotation.x = 0.15; board.add(roof);
    }
    [[0xfff7e0, -0.2, 0.55], [0xffe0ea, 0.02, 0.5], [0xe0f4ff, 0.21, 0.56], [0xeaffe0, -0.08, 0.38], [0xfff2b3, 0.16, 0.37]].forEach(([c, x, y], i) => {
      const n = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.13), toon(c)); n.position.set(x, y, 0.03); n.rotation.z = (i % 2 ? 1 : -1) * 0.08; board.add(n); notes.push(n);
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 5), toon(0xef5d5d)); pin.position.set(x, y + 0.05, 0.035); board.add(pin);
    });
  }
  board.scale.setScalar(1.3);
  put(board, BOARD.x, BOARD.z, -0.3); // 面朝镜头（游戏模式的镜头从南边看），稍微侧向小路
  tagAll(board, "wishboard");
  if (VC) W.caps?.board(board);
  const boardMark = sprite("❗", 0.26); boardMark.position.set(0, 1.0, 0); board.add(boardMark);
  const standIn = (g, dx, dz) => { const v = new THREE.Vector3(dx, 0, dz).applyAxisAngle(new THREE.Vector3(0, 1, 0), g.rotation.y).add(g.position); v.y = W.heightAt(v.x, v.z); return v; };

  // ---------------------------------------------------------------- 状态
  function setState(s) {
    st = s;
    if (!s) return;
    const T = Date.now(), ms = s.machines || [];
    for (const k of Object.keys(mach)) {
      const M = mach[k], mine = ms.filter((m) => m.kind === k);
      M.g.visible = mine.length > 0;
      M.ready.visible = mine.some((m) => m.done && T >= m.done && (m.item || (MACHINES[k] || {}).auto));
      M.busy = mine.some((m) => m.done && T < m.done && (m.item || (MACHINES[k] || {}).auto));
      if (M.n !== mine.length) {
        M.n = mine.length;
        M.g.remove(M.cnt);
        M.cnt = mine.length > 1 ? textSprite("×" + mine.length, "#7a4f2a", 64) : sprite("", 0.2);
        M.cnt.scale.setScalar(0.2); M.cnt.position.set(0.2, 0.42, 0); M.cnt.visible = mine.length > 1; M.g.add(M.cnt);
      }
    }
    const v = (s.ship && s.ship.value) || 0;
    bin.userData.goods.visible = v > 0; binMark.visible = v > 0;
    bin.userData.lid.rotation.x = v > 0 ? -0.75 : -0.35;
    boardMark.visible = !!canWish(s);
  }
  // 告示板上的感叹号：今天有能交的清单格子
  function canWish(s) {
    const f = window.NEST_LOOP && window.NEST_LOOP.giveable;
    return f ? f(s) : 0;
  }

  // ---------------------------------------------------------------- 交互点（scene3d 合进 hotspots）
  function cafeAt() {
    for (const g of decor.groups()) if (g.visible && g.parent && (g.userData.item === "cafe" || g.userData.item === "cafe_site")) {
      if (g.userData.restored) return walkable(standIn(g, 0.16, 1.43));
      return g.position.clone().add(new THREE.Vector3(0, 0, 0.75));
    }
    return null;
  }
  function spots() {
    const L = [
      { id: "shipbin", at: standIn(bin, 0.62, 0.25), r: 0.75, label: "📦 出货箱", use: () => open("shipbin") },
      { id: "wishboard", at: standIn(board, 0.85, 0.35), r: 0.85, label: "📜 心愿告示板", use: () => open("wishboard") },
    ];
    if (st && (st.machines || []).length) L.push({ id: "workshop", at: new THREE.Vector3(shed.position.x, shed.position.y, MZ + 0.35), r: 1.0, label: "🛠 工坊", use: () => open("workshop") });
    else L.push({ id: "workshop", at: new THREE.Vector3(shed.position.x, shed.position.y, MZ + 0.35), r: 0.8, label: "🛠 工坊", use: () => open("workshop") });
    const c = cafeAt();
    if (c && st && st.cafe && st.cafe.stage > 0) L.push({ id: "cafe", at: c, r: 0.85, label: "☕ 咖啡馆", use: () => open("cafe") });
    return L;
  }
  function open(id) { const f = window.NEST_LOOP && window.NEST_LOOP.open; if (f) f(id); }
  function tap(hit) {
    const w = hit && hit.object.userData.what;
    if (w !== "shipbin" && w !== "workshop" && w !== "wishboard") return false;
    open(w);
    return true;
  }
  function blockers() {
    const L = [{ x: BIN.x, z: BIN.z, r: 0.26 }, { x: board.position.x, z: board.position.z, r: 0.3 }, { x: shed.position.x, z: shed.position.z, r: 0.12 }];
    Object.keys(mach).forEach((k, i) => { if (mach[k].g.visible) L.push({ x: SLOTS[i], z: MZ, r: 0.24 }); });
    return L;
  }

  // ---------------------------------------------------------------- 动画
  function update(t) {
    for (const k of Object.keys(mach)) { const M = mach[k]; if (M.ready.visible) { M.ready.position.y = 0.68 + Math.sin(t * 3) * 0.05; M.ready.material.rotation = Math.sin(t * 2) * 0.2; } }
    if (binMark.visible) binMark.position.y = 0.7 + Math.sin(t * 2.5) * 0.04;
    if (boardMark.visible) boardMark.position.y = 0.98 + Math.sin(t * 3) * 0.04;
    const sOn = mach.smoker.g.visible && mach.smoker.busy;
    for (const m of smoke) { m.visible = sOn; if (!sOn) continue; const u = (t * 0.35 + m.userData.ph) % 1; m.position.set(0.08 + Math.sin(u * 6) * 0.03, 0.42 + u * 0.4, -0.05); m.scale.setScalar(0.6 + u * 1.2); m.material.opacity = 0.55 * (1 - u); }
    if (mach.hive.g.visible) for (const b of bees) { const a = t * 2.4 + b.userData.ph; b.position.set(Math.cos(a) * 0.24, 0.32 + Math.sin(a * 1.7) * 0.08, Math.sin(a) * 0.2); }
  }

  // ---------------------------------------------------------------- 机器模型（原点在地面中心，高 0.3–0.45）
  function buildJar() {
    const g = new THREE.Group();
    if (VC) {
      g.add(mdl("m_jar"));
      return g;
    }
    const pot = mk(new THREE.SphereGeometry(0.17, 16, 12), 0x8fc7b8); pot.scale.y = 1.05; pot.position.y = 0.17; g.add(pot);
    const neck = mk(new THREE.CylinderGeometry(0.09, 0.11, 0.06, 14), 0x7ab3a4, 0.012); neck.position.y = 0.34; g.add(neck);
    const lid = mk(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 14), 0x5e8f84, 0.012); lid.position.y = 0.385; g.add(lid);
    const knob = mk(new THREE.SphereGeometry(0.03, 8, 6), 0x5e8f84, 0.008); knob.position.y = 0.41; g.add(knob);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.168, 0.012, 6, 20), toon(0xf4e2b8)); band.rotation.x = Math.PI / 2; band.position.y = 0.2; g.add(band);
    return g;
  }
  function buildSmoker() {
    const g = new THREE.Group();
    if (VC) {
      g.add(mdl("m_smoker"));
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.012), new THREE.MeshBasicMaterial({ color: 0xff8a3d })); glow.position.set(0, 0.06, 0.155); g.add(glow);
      return g;
    }
    const body = mk(new THREE.BoxGeometry(0.32, 0.3, 0.28), 0x9c6a3f); body.position.y = 0.15; g.add(body);
    const roof = mk(new THREE.ConeGeometry(0.24, 0.12, 4), 0x6b4a2e, 0.012); roof.rotation.y = Math.PI / 4; roof.position.y = 0.36; g.add(roof);
    const pipe = mk(new THREE.CylinderGeometry(0.03, 0.03, 0.14, 8), 0x55595e, 0.01); pipe.position.set(0.08, 0.4, -0.05); g.add(pipe);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.01), toon(0x3d2a1a)); door.position.set(0, 0.13, 0.145); g.add(door);
    const glow = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.012), new THREE.MeshBasicMaterial({ color: 0xff8a3d })); glow.position.set(0, 0.08, 0.15); g.add(glow);
    return g;
  }
  function buildJam() {
    const g = new THREE.Group();
    if (VC) {
      g.add(mdl("m_jam"));
      const fire = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.09, 8), new THREE.MeshBasicMaterial({ color: 0xffa94d })); fire.position.y = 0.075; g.add(fire);
      return g;
    }
    for (const a of [0, 2.1, 4.2]) { const l = mk(new THREE.CylinderGeometry(0.015, 0.015, 0.2, 6), 0x4f5b66, 0.006); l.position.set(Math.cos(a) * 0.12, 0.1, Math.sin(a) * 0.12); g.add(l); }
    const pot = mk(new THREE.CylinderGeometry(0.17, 0.13, 0.18, 16), 0xd98a4f); pot.position.y = 0.27; g.add(pot);
    const jam = new THREE.Mesh(new THREE.CircleGeometry(0.15, 16), toon(0xd93a5a)); jam.rotation.x = -Math.PI / 2; jam.position.y = 0.355; g.add(jam);
    const spoon = mk(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), 0xe8c28e, 0.006); spoon.position.set(0.06, 0.42, 0); spoon.rotation.z = -0.4; g.add(spoon);
    const fire = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.1, 8), new THREE.MeshBasicMaterial({ color: 0xffa94d })); fire.position.y = 0.07; g.add(fire);
    return g;
  }
  function buildHive() {
    const g = new THREE.Group();
    if (VC) {
      g.add(mdl("m_hive"));
      return g;
    }
    const stand = mk(new THREE.BoxGeometry(0.3, 0.06, 0.3), 0x8a5a33, 0.012); stand.position.y = 0.03; g.add(stand);
    [0.13, 0.25].forEach((y, i) => { const b = mk(new THREE.BoxGeometry(0.28 - i * 0.02, 0.12, 0.28 - i * 0.02), i ? 0xfff2c2 : 0xffe08a, 0.012); b.position.y = y; g.add(b); });
    const roof = mk(new THREE.BoxGeometry(0.32, 0.04, 0.32), 0xd9573f, 0.012); roof.position.y = 0.33; g.add(roof);
    const hole = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.01), toon(0x3d2a1a)); hole.position.set(0, 0.1, 0.141); g.add(hole);
    return g;
  }

  return { root, setState, spots, tap, blockers, update };
}
