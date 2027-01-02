import { ACTOR, BOAT, VISITOR } from "./scale3d.js?v=99";
// 能登岛的远方小岛（v20）：游戏模式里坐船过去，换一个场景，只画这座岛。
//   地形和樱花树直接用天边那座小岛的模型（events3d.js 的 buildFarIsland）放大 3 倍，再加上码头、茶屋、采集点、钓点。
//   岛上的角色是单独的"小人"（和主岛上的角色分开）：自己的跟着摇杆 / 点地面走，对方的跟着实时同步的位置走。
//   v21：樱花岛换成专门设计的日式小岛（sakura3d.js 的 buildSakuraIsle：神社、千本鸟居、茶屋、锦鲤池、太鼓桥、竹林、小卖部），
//   还有三位岛民（狐狸巫女 / 狸猫茶师 / 招财猫）和来串门的主岛岛民。
//   v25：雪岛（snow3d.js：北欧小雪村）、火山岛（volcano3d.js：热带火山岛）也换成专门设计的岛，三座岛共用 moduleLand。
//   场景模块没加载成功时退回到天边模型放大（farLand）。
//   createIsle(kind, ctx) → { kind, scene, nav, me, other, update, hotspots, tap, steer, walkMe, setOther, walkOther, headOf, setGathered, setDuo, setState, fx, fish, pull, syncLights }
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { buildFarIsland } from "./events3d.js?v=99";
import { buildNav } from "./navgrid.js?v=99";
import { paint } from "./look3d.js?v=99";
import { ISLES } from "./lifedata.js?v=99";
import { buildFish, disposeBuilt } from "./fishgen3d.js?v=99";
import { animateCatch, buildRod, buildBobber } from "./fish3d.js?v=99";
import { Spring, Spring3, buildLine, buildDrops, catchFlight, clamp01, smooth01 } from "./fishfx.js?v=99";
const paintSea = paint && (await import("./sea_paint3d.js?v=99").catch(() => null))?.paintSea;

const S = 3, FAR_SEA = -0.85;
// 每座岛的布置（岛自己的坐标，天边模型 × 3）：采集点、两人一起做的地方、树冠（走到底下变透明）、走不进去的东西（山、树、灌木）
const CONF = {
  sakura: {
    nodes: { petal1: [0.4, -0.7], petal2: [0.75, 2.0], matcha: [2.35, -1.1] }, duo: { at: [-1.8, -1.3], rot: 0.35, build: "teahouse" },
    canopy: [[-0.35, -0.25, 1.0], [0.45, 0.05, 0.85], [-0.05, 0.5, 0.72]].map(([x, z, s]) => [x * S, z * S, 1.25 * s]),
    blockers: [[1.65, 1.65, 0.32], [-1.05, -0.75, 0.28], [1.35, 0.15, 0.25], [-0.15, 1.5, 0.22]],
  },
  snow: {
    nodes: { berry1: [-1.3, 2.5], berry2: [3.3, -1.1], milk: [1.3, 3.4] }, duo: { at: [-0.6, 3.3], rot: 0, build: "snowman" }, canopy: [],
    blockers: [[-0.6, -0.6, 2.6], [1.5, -0.15, 1.7], [1.65, 1.65, 0.42], [-1.8, 1.35, 0.38], [0.3, 2.25, 0.34], [-2.55, -0.45, 0.32], [2.55, 0.45, 0.36]],
  },
  volcano: {
    nodes: { chili1: [-3.6, -1.2], chili2: [1.3, 3.6], cocoa: [-1.6, 3.4] }, duo: { at: [3.6, 0.5], rot: -0.6, build: "spring" }, canopy: [],
    blockers: [[0, -0.3, 3.25], [2.55, 1.5, 0.55], [-2.4, 1.65, 0.5], [0.45, 2.85, 0.42], [-2.85, -0.3, 0.42]],
  },
};
const lerpAngle = (a, b, k) => { let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI; if (d < -Math.PI) d += Math.PI * 2; return a + d * k; };

export function createIsle(kind, ctx) {
  const { toon, outlined, SEA_Y, glowSprite, textSprite, screenOf } = ctx;
  const def = ISLES[kind];
  const scene = new THREE.Scene();
  const root = new THREE.Group();
  scene.add(root);
  const mk = (geo, color, line = 0.025) => outlined(new THREE.Mesh(geo, toon(color)), line);
  const ev = (detail) => dispatchEvent(new CustomEvent("nest:isle", { detail: { isle: kind, ...detail } }));
  let lastNight = -1;

  // 海：一大片平的（颜色跟着天色走），雾和主岛共用
  const seaMat = new THREE.MeshToonMaterial({ color: 0x5fb3d9 });
  const sea = new THREE.Mesh(new THREE.CircleGeometry(80, 48), seaMat);
  sea.rotation.x = -Math.PI / 2; sea.position.y = SEA_Y - 0.02;
  sea.userData.what = "islesea";
  root.add(sea);

  /* ---------------- 采集点：花瓣堆、抹茶丛 */
  const nodes = {};
  const bush = (g, col, dots, dotCol, dotGeo) => {
    for (const [dx, dz, r] of [[0, 0, 0.32], [0.25, 0.1, 0.24], [-0.22, 0.08, 0.22]]) { const b = mk(new THREE.SphereGeometry(r, 10, 8), col, 0.02); b.position.set(dx, r * 0.7, dz); b.scale.y = 0.8; g.add(b); }
    for (let i = 0; i < dots; i++) { const l = mk(dotGeo || new THREE.SphereGeometry(0.06, 6, 4), dotCol, 0.008); l.position.set(Math.cos(i * 1.3) * 0.25, 0.4 + (i % 2) * 0.05, Math.sin(i * 1.3) * 0.2); if (dotGeo) l.rotation.x = Math.PI; g.add(l); }
  };
  function addNode(id, x, z, heightAt) {
    if (!def.nodes[id]) return;
    const g = new THREE.Group();
    const y = heightAt(x, z), item = def.nodes[id].item;
    if (item === "matcha") bush(g, 0x5f9e4c, 5, 0x8fd16e);
    else if (item === "snowberry") bush(g, 0xe8f0ff, 7, 0x5b6fd6);
    else if (item === "chili") bush(g, 0x4f8f3f, 6, 0xe8392f, new THREE.ConeGeometry(0.045, 0.16, 6));
    else if (item === "cocoa") { bush(g, 0x6c9a4a, 0, 0); for (let i = 0; i < 4; i++) { const pod = mk(new THREE.SphereGeometry(0.08, 8, 6), 0x9a5a2c, 0.008); pod.scale.set(0.8, 1.3, 0.8); pod.position.set(Math.cos(i * 1.6) * 0.22, 0.32, Math.sin(i * 1.6) * 0.2); g.add(pod); } }
    else if (item === "milk") { const can = mk(new THREE.CylinderGeometry(0.16, 0.19, 0.42, 12), 0xf4f7fb); can.position.y = 0.21; const band = mk(new THREE.CylinderGeometry(0.165, 0.165, 0.08, 12), 0x6fa8e8, 0.008); band.position.y = 0.28; const lid = mk(new THREE.CylinderGeometry(0.1, 0.12, 0.08, 12), 0xc9d3e0, 0.008); lid.position.y = 0.46; g.add(can, band, lid); }
    else {
      const pile = mk(new THREE.SphereGeometry(0.34, 12, 8), 0xffc4d8, 0.02); pile.scale.set(1, 0.32, 1); pile.position.y = 0.05; g.add(pile);
      for (let i = 0; i < 6; i++) { const p = mk(new THREE.SphereGeometry(0.07, 6, 4), [0xffb7d0, 0xf7a1c0, 0xffd6e4][i % 3], 0.006); p.scale.set(1, 0.3, 0.7); p.position.set(Math.cos(i) * 0.25, 0.14, Math.sin(i * 1.7) * 0.22); g.add(p); }
    }
    // A pickup moves and shrinks as one unit. Bake the petals into its mesh.
    if (kind === "sakura" && ctx.look && g.children.every(o => !o.children.length)) {
      const mat = toon(0xffffff);
      mat.vertexColors = true;
      const parts = g.children.map(o => {
        o.updateMatrix();
        const geo = o.geometry.applyMatrix4(o.matrix);
        const colors = new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3);
        for (let i = 0; i < colors.count; i++) o.material.color.toArray(colors.array, i * 3);
        return geo.setAttribute("color", colors);
      });
      g.clear().add(new THREE.Mesh(mergeGeometries(parts), mat));
    }
    g.position.set(x, y, z);
    g.traverse((o) => { o.userData.what = "islenode"; o.userData.id = id; });
    const spark = textSprite ? textSprite("✦", "#ffc93c", 48) : null;
    if (spark) { spark.scale.setScalar(0.32); spark.position.y = 0.75; g.add(spark); }
    root.add(g);
    const node = nodes[id] = { g, spark, at: new THREE.Vector3(x, y, z), taken: false };
    if (paint && ctx.models && ["matcha", "snowberry", "chili", "cocoa"].includes(item)) {
      import("./gather3d.js?v=99").then(({ harvest }) => {
        const { mesh, pick, update } = harvest(item, toon);
        mesh.userData.what = "islenode";
        mesh.userData.id = id;
        node.pick = pick;
        node.shake = update;
        pick(node.taken);
        for (const o of [...g.children]) if (o !== spark) g.remove(o);
        g.add(mesh);
      }).catch(() => {});
    }
  }
  function setGathered(list) {
    for (const [id, n] of Object.entries(nodes)) {
      n.taken = list.includes(id);
      n.pick?.(n.taken);
      if (n.spark) n.spark.visible = !n.taken;
      n.g.scale.setScalar(n.taken ? 0.7 : 1);
    }
  }


  // 岛上的 NPC（樱花岛的三位岛民、来串门的主岛岛民）
  const npcs = {};
  function addNpc(id, at, kindTag) {
    if (!ctx.buildVisitor || !at) return null;
    let v;
    try { v = ctx.buildVisitor(id, { toon, outlined }); } catch (e) { return null; }
    v.root.scale.setScalar(VISITOR);
    v.root.position.copy(at);
    v.root.rotation.y = Math.atan2(-at.x, 6 - at.z); // 大致朝着栈桥（镜头）方向
    v.root.traverse((o) => { o.userData.what = "islenpc"; o.userData.id = kindTag + ":" + id; });
    root.add(v.root);
    npcs[kindTag + ":" + id] = { v, at: at.clone() };
    return v;
  }
  let resident = null;
  function syncResident(st, spots) {
    const want = (st && st.away && st.away[kind]) || null;
    if (resident === want) return;
    for (const k of Object.keys(npcs)) if (k.startsWith("resident:")) { root.remove(npcs[k].v.root); delete npcs[k]; }
    resident = want;
    if (resident) { let h = 0; for (const c of resident) h = (h * 31 + c.charCodeAt(0)) >>> 0; addNpc(resident, spots[h % spots.length], "resident"); }
  }
  const npcHotspots = () => Object.entries(npcs).map(([k, n]) => {
    const [type, id] = k.split(":");
    return { id: "isle:" + k, at: n.at, r: 1.0, label: type === "native" ? "💬 " + ((ctx.npcName && ctx.npcName(id)) || "岛民") : "👋 打招呼", use: () => ev({ act: type, id }) };
  });
  const land = kind === "sakura" && ctx.buildSakuraIsle ? sakuraLand() : kind === "snow" && ctx.buildSnowIsle ? snowLand() : kind === "volcano" && ctx.buildVolcanoIsle ? volcLand() : farLand();
  const { heightAt, PIER_TIP, PIER_MID, TOP } = land;
  // 钓点：默认在码头尽头、浮漂落在前面的海里；雪岛改在冰湖的冰洞
  const FISH_AT = land.FISH_AT || PIER_TIP;

  /* ================= 天边模型放大的岛（雪岛、火山岛；没有新樱花岛模块时樱花岛也用它） */
  function farLand() {
  /* ---------------- 地形：天边的小岛放大 */
  const far = buildFarIsland(kind, { toon, outlined });
  far.root.scale.setScalar(S);
  far.root.position.y = SEA_Y - FAR_SEA * S;
  far.root.traverse((o) => { o.userData.what = "isleground"; });
  root.add(far.root);
  const heightAt = (x, z) => far.heightAt(x / S, z / S) * S + far.root.position.y;
  // 树（和石灯笼合成了一个网格）：角色走到树冠底下时整片变半透明，不然从上往下看会被树冠挡住
  const terrainMesh = far.root.children[0];
  const treeMesh = far.root.children.find((c) => c.isMesh && c !== terrainMesh && !c.isInstancedMesh && c.geometry.type !== "RingGeometry");
  const fadeMats = [];
  if (treeMesh) {
    treeMesh.material = treeMesh.material.clone(); fadeMats.push(treeMesh.material);
    for (const c of treeMesh.children) if (c.isMesh) { c.material = c.material.clone(); fadeMats.push(c.material); }
    for (const m of fadeMats) { m.transparent = true; m.opacity = 1; }
  }
  const C = CONF[kind], CANOPY = C.canopy;
  let fadeK = 1;
  const TOP = heightAt(0, 0);

  /* ---------------- 码头（正前方 +z，从沙滩伸进海里） */
  let shoreR = 7;
  for (let r = 2; r < 9; r += 0.05) if (heightAt(0, r) < SEA_Y + 0.25) { shoreR = r; break; }
  const pierBase = shoreR - 0.9, pierLen = 3.0, deckY = Math.max(heightAt(0, pierBase) + 0.02, SEA_Y + 0.3);
  const pier = new THREE.Group();
  for (let i = 0; i < Math.round(pierLen / 0.26); i++) {
    const p = mk(new THREE.BoxGeometry(0.72, 0.07, 0.22), i % 2 ? 0xb88a5c : 0xc99a6b, 0.015);
    p.position.set(0, deckY - 0.035, pierBase + 0.13 + i * 0.26);
    pier.add(p);
  }
  for (const sx of [-0.34, 0.34]) for (const z of [0.6, 1.6, pierLen - 0.1]) {
    const post = mk(new THREE.CylinderGeometry(0.05, 0.06, 1.4, 7), 0x9a6f4a, 0.015);
    post.position.set(sx, deckY - 0.7, pierBase + z);
    pier.add(post);
  }
  pier.traverse((o) => { o.userData.what = "isleground"; });
  root.add(pier);
  const PIER_TIP = new THREE.Vector3(0, deckY, pierBase + pierLen - 0.35);
  const PIER_MID = new THREE.Vector3(0, deckY, pierBase + 0.9);
  // 小船停在码头边
  const boat = ctx.buildBoat ? ctx.buildBoat({ toon, outlined, isle: kind }) : null;
  if (boat) { boat.root.scale.setScalar(BOAT); boat.root.position.set(0.95, SEA_Y, pierBase + 1.2); boat.root.rotation.y = Math.PI; root.add(boat.root); }

  /* ---------------- 两个人一起做的地方：茶屋 / 雪人 / 温泉 */
  const DUO = new THREE.Vector3(C.duo.at[0], 0, C.duo.at[1]); DUO.y = heightAt(DUO.x, DUO.z);
  const duo = new THREE.Group(), duoParts = {};
  if (C.duo.build === "teahouse") {
    const floor = mk(new THREE.BoxGeometry(1.5, 0.14, 1.2), 0xb88a5c); floor.position.y = 0.07;
    const walls = mk(new THREE.BoxGeometry(1.3, 0.7, 1.0), 0xfff4e2); walls.position.y = 0.49;
    const roof = mk(new THREE.ConeGeometry(1.15, 0.6, 4), 0xc94f5a, 0.03); roof.position.y = 1.12; roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.82);
    const curtain = mk(new THREE.PlaneGeometry(0.5, 0.36), 0x3a5a8c, 0.01); curtain.position.set(0, 0.62, 0.505); curtain.material.side = THREE.DoubleSide;
    const sign = mk(new THREE.BoxGeometry(0.4, 0.16, 0.03), 0x8a5a3c, 0.01); sign.position.set(0, 1.0, 0.52);
    duo.add(floor, walls, roof, curtain, sign);
    if (glowSprite) { duoParts.glow = glowSprite(0xffd27a, 0.9); duoParts.glow.position.set(0, 0.62, 0.6); duo.add(duoParts.glow); }
  } else if (C.duo.build === "snowman") {
    const base = mk(new THREE.SphereGeometry(0.42, 16, 12), 0xffffff); base.position.y = 0.36;
    const head = mk(new THREE.SphereGeometry(0.28, 14, 10), 0xffffff); head.position.y = 0.92;
    const nose = mk(new THREE.ConeGeometry(0.05, 0.2, 8), 0xff9a3c, 0.01); nose.rotation.x = Math.PI / 2; nose.position.set(0, 0.94, 0.3);
    const hat = mk(new THREE.CylinderGeometry(0.17, 0.2, 0.22, 12), 0xff6b8b, 0.015); hat.position.y = 1.25;
    const scarf = mk(new THREE.TorusGeometry(0.24, 0.06, 6, 16), 0x6fb3ff, 0.012); scarf.rotation.x = Math.PI / 2; scarf.position.y = 0.7;
    const pile = mk(new THREE.SphereGeometry(0.5, 12, 8), 0xeef4ff); pile.scale.set(1, 0.25, 1); pile.position.y = 0.02;
    duo.add(pile, base, head, nose, hat, scarf);
    Object.assign(duoParts, { base, head, nose, hat, scarf });
  } else if (C.duo.build === "spring") {
    const water = new THREE.Mesh(new THREE.CircleGeometry(0.62, 24), new THREE.MeshToonMaterial({ color: 0x9fe3f0, emissive: 0x5ccbe0, emissiveIntensity: 0.4 }));
    water.rotation.x = -Math.PI / 2; water.position.y = 0.06;
    duo.add(water);
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r = mk(new THREE.SphereGeometry(0.15 + (i % 3) * 0.03, 8, 6), [0x8a7468, 0x7a675d, 0x6e5c57][i % 3], 0.012); r.position.set(Math.cos(a) * 0.7, 0.06, Math.sin(a) * 0.7); r.scale.y = 0.7; duo.add(r); }
    duoParts.steam = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false })); m.userData.ph = i / 3; duo.add(m); return m; });
  }
  duo.position.copy(DUO); duo.rotation.y = C.duo.rot;
  duo.traverse((o) => { o.userData.what = "isleduo"; });
  root.add(duo);
  const DUO_AT = DUO.clone().add(new THREE.Vector3(Math.sin(C.duo.rot), 0, Math.cos(C.duo.rot)).multiplyScalar(C.duo.build === "teahouse" ? 0.95 : 0.85));
  DUO_AT.y = heightAt(DUO_AT.x, DUO_AT.z);
  let duoState = {};
  function setDuo(st) {
    duoState = st || {};
    const n = (duoState.me ? 1 : 0) + (duoState.her ? 1 : 0), done = !!duoState.done;
    if (duoParts.base) { duoParts.base.visible = n >= 1 || done; duoParts.head.visible = duoParts.nose.visible = n >= 2 || done; duoParts.hat.visible = duoParts.scarf.visible = done; }
    if (duoParts.glow) duoParts.glow.visible = n >= 1 || done;
  }
  setDuo({});

    for (const [id, [x, z]] of Object.entries(C.nodes)) addNode(id, x, z, heightAt);
    const blockers = [{ x: DUO.x, z: DUO.z, r: C.duo.build === "teahouse" ? 0.85 : 0.6 }, ...C.blockers.map(([x, z, r]) => ({ x, z, r }))];
    return {
      heightAt, TOP, PIER_TIP, PIER_MID, blockers, waterAt: () => false,
      dock: { dir: new THREE.Vector3(0, 0, 1), base: new THREE.Vector3(0, 0, pierBase), len: pierLen, deckY, half: 0.34 },
      groundMeshes: [far.root.children[0], pier],
      hotspots: () => [{ id: "isle:duo", at: DUO_AT, r: 0.95, label: def.duo.label, use: () => ev({ act: "duo" }) }, ...npcHotspots()],
      tapWhat: (w, o) => (w === "isleduo" ? "isle:duo" : w === "islenpc" ? "isle:" + o.userData.id : null),
      setDuo, fx() {},
      // 来串门的主岛岛民：站在码头上岸的地方旁边
      setState: (st) => { const a = new THREE.Vector3(1.3, 0, pierBase - 1.0); a.y = heightAt(a.x, a.z); const b2 = new THREE.Vector3(-1.4, 0, pierBase - 1.3); b2.y = heightAt(b2.x, b2.z); syncResident(st, [a, b2]); },
      update(t, dt, p) {
        boat?.update(t, dt);
        far.update(t);
        const under = CANOPY.some(([x, z, r]) => (p.x - x) ** 2 + (p.z - z) ** 2 < r * r);
        fadeK += ((under ? 0.28 : 1) - fadeK) * Math.min(1, dt * 6);
        for (const m of fadeMats) { m.opacity = fadeK; m.depthWrite = fadeK > 0.95; }
        if (duoParts.steam) { const k = duoState.done ? 1 : duoState.me || duoState.her ? 0.7 : 0.4; duoParts.steam.forEach((m) => { const q = (t * 0.35 + m.userData.ph) % 1; m.position.set(Math.sin(q * 6 + m.userData.ph * 9) * 0.2, 0.15 + q * 1.1, Math.cos(q * 5) * 0.15); m.scale.setScalar(0.6 + q * 1.2); m.material.opacity = (1 - q) * 0.55 * k; }); }
        for (const n of Object.values(npcs)) n.v.update(t, dt, "idle");
      },
    };
  }

  /* ================= 专门设计的岛（v21 樱花岛 / v25 雪岛、火山岛）：场景模块 + 每座岛自己的交互点 */
  // mod：buildSakuraIsle / buildSnowIsle / buildVolcanoIsle 的返回值；cfg：采集点放在哪些地方旁边、岛民、交互点、点击标签、状态 / 特效怎么传给场景
  function moduleLand(mod, cfg) {
    root.add(mod.root);
    const S2 = mod.spots, heightAt = mod.heightAt;
    // 小船停在栈桥中段旁边
    const boat = ctx.buildBoat ? ctx.buildBoat({ toon, outlined, isle: kind }) : null;
    if (boat) { boat.root.scale.setScalar(BOAT); boat.root.position.set(S2.pierMid.x + 0.95, SEA_Y, S2.pierMid.z + 0.3); boat.root.rotation.y = Math.PI; root.add(boat.root); }
    // 采集点：在几个好地方旁边找平坦、空着的地面
    const spotsList = Object.entries(S2).flatMap(([k, v]) => (k === "natives" ? Object.values(v) : Array.isArray(v) ? v : v && v.isVector3 ? [v] : [])).filter(Boolean);
    const okAt = (x, z) => {
      if (mod.waterAt(x, z) || mod.deckAt(x, z) != null) return false;
      const h = heightAt(x, z);
      if (Math.abs(heightAt(x + 0.25, z) - h) > 0.12 || Math.abs(heightAt(x, z + 0.25) - h) > 0.12 || h < SEA_Y + 0.4) return false;
      if (mod.blockers.some((b) => (x - b.x) ** 2 + (z - b.z) ** 2 < (b.r + 0.55) ** 2)) return false;
      if (spotsList.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < 1.0)) return false;
      if (Object.values(nodes).some((n) => (x - n.at.x) ** 2 + (z - n.at.z) ** 2 < 1.6)) return false;
      return true;
    };
    const place = (id, anchor) => {
      if (!anchor) return;
      for (let r = 1.1; r <= 3.2; r += 0.3) for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + id.length, x = anchor.x + Math.cos(a) * r, z = anchor.z + Math.sin(a) * r;
        if (okAt(x, z)) { addNode(id, x, z, heightAt); return; }
      }
    };
    for (const [id, anchor] of cfg.nodes(S2)) place(id, anchor);
    // 岛民：三位常驻 + 今天来串门的主岛岛民
    for (const id of cfg.natives) { const v = addNpc(id, S2.natives[id], "native"); if (v && mod.nativeRot && mod.nativeRot[id] != null) v.root.rotation.y = mod.nativeRot[id]; }
    const HS = cfg.hotspots(S2).filter((h) => h[1]);
    const groundMeshes = [];
    mod.root.traverse((o) => { if (o.isMesh && o.userData.what === "isleground" && o.material && o.material.side !== THREE.BackSide) groundMeshes.push(o); });
    let nightK = 0;
    return {
      setQuality: mod.setQuality, setupShadows: mod.setupShadows,
      heightAt, TOP: heightAt(0, 0), PIER_TIP: S2.pierTip, PIER_MID: S2.pierMid, blockers: mod.blockers, waterAt: mod.waterAt, deckAt: mod.deckAt,
      FISH_AT: cfg.fishAt ? cfg.fishAt(S2) : null, BOB_AT: cfg.bobAt ? cfg.bobAt(S2) : null, fishLabel: cfg.fishLabel,
      bounds: { x0: -7.5, z0: -7.5, x1: 7.5, z1: 8.6 }, groundMeshes,
      hotspots: () => [...HS.map(([id, at, r, label, use]) => ({ id, at, r, label, use })), ...npcHotspots()],
      tapWhat: (w, o) => cfg.TAP[w] || (w === "islenpc" ? "isle:" + o.userData.id : null),
      setDuo: (st) => cfg.setDuo && cfg.setDuo(st || {}),
      setState(st) { syncResident(st, S2.residents); if (st && cfg.setState) cfg.setState(st); },
      fx: (k, a) => cfg.fx && cfg.fx(k, a, S2),
      setNight: (k) => { nightK = k; mod.setNight(k); },
      night: () => nightK,
      update(t, dt, p) { boat?.update(t, dt); mod.update(t, dt, other ? [p, other.root.position] : p); for (const n of Object.values(npcs)) n.v.update(t, dt, "idle"); },
    };
  }
  function H(id, at, r, label, act, extra) { return [id, at, r, label, () => ev({ act, ...(extra ? extra() : {}) })]; }

  /* ---------------- 樱花岛 2.0（v21）：神社、千本鸟居、茶屋、锦鲤池、太鼓桥、竹林、小卖部 */
  function sakuraLand() {
    const sk = ctx.buildSakuraIsle({ toon, outlined, glowSprite, textSprite, SEA_Y, models: ctx.models });
    if (sk.beforeRender) scene.onBeforeRender = sk.beforeRender;
    let state = null, tied = 0;
    return moduleLand(sk, {
      nodes: (S2) => [["petal1", S2.picnic], ["petal2", S2.residents[0] || S2.photo || S2.koiFeed], ["matcha", S2.teaDoor]],
      natives: ["kitsune", "tanuki", "maneki"],
      hotspots: (S2) => [
        H("isle:omikuji", S2.omikuji, 0.8, "⛩️ 求签", "omikuji"),
        H("isle:ema", S2.ema, 0.8, "📝 绘马", "ema"),
        H("isle:tea", S2.teaDoor, 0.95, "🍵 茶屋", "tea"),
        H("isle:koi", S2.koiFeed, 0.9, "🎏 喂锦鲤", "koi"),
        H("isle:picnic", S2.picnic, 0.95, "🧺 赏花野餐", "picnic"),
        H("isle:shop", S2.shop, 0.9, "🏮 小卖部", "shop"),
      ],
      TAP: { "sk:omikuji": "isle:omikuji", "sk:shrine": "isle:omikuji", "sk:ema": "isle:ema", "sk:tea": "isle:tea", "sk:koi": "isle:koi", "sk:picnic": "isle:picnic", "sk:shop": "isle:shop" },
      setState(st) {
        state = st;
        sk.setEmaCount(Math.min(12, (st.ema || []).length));
        sk.setOmikujiTied(st.omikuji && st.omikuji.tied ? 1 : 0);
        sk.setKoi({ fed: !!(st.koi && st.koi.fed), gold: !!(st.koi && st.koi.gold) });
        sk.setPicnic(!!(st.picnic && (st.picnic.me || st.picnic.her)));
      },
      fx(k, a, S2) {
        if (k === "omitie") sk.setOmikujiTied(++tied);
        if (k === "ema") sk.setEmaCount(Math.min(12, (state && state.ema ? state.ema.length : 0) + 1));
        if (k === "koi") { if (a && a.gold) sk.setKoi({ fed: true, gold: true }); sk.feedKoi(); }
        if (k === "picnic") { sk.setPicnic(true); sk.burstPetals(S2.picnic.clone()); }
      },
    });
  }

  /* ---------------- 雪岛 2.0（v25）：北欧小雪村 —— 冰湖冰钓、雪橇道、热可可屋 + 篝火、雪人、极光、冬日小铺 */
  function snowLand() {
    const sn = ctx.buildSnowIsle({ toon, outlined, glowSprite, textSprite, SEA_Y, models: ctx.models });
    let L = null;
    const land = moduleLand(sn, {
      nodes: (S2) => [["berry1", S2.residents[1] || S2.shop], ["berry2", S2.aurora || S2.residents[0]], ["milk", S2.cabinDoor]],
      natives: ["penguin", "polarbear", "reindeer"],
      fishAt: (S2) => S2.iceHole, bobAt: (S2) => S2.iceBob, fishLabel: "🎣 冰洞钓鱼",
      hotspots: (S2) => [
        H("isle:sled", S2.sledTop, 0.9, "🛷 滑雪橇", "sled"),
        H("isle:fire", S2.campfire, 0.95, "🔥 烤棉花糖", "roast"),
        H("isle:cabin", S2.cabinDoor, 0.9, "☕ 热可可屋", "cabin"),
        H("isle:aurora", S2.aurora, 0.9, "🌌 看极光", "aurora", () => ({ night: L.night() > 0.5 })),
        H("isle:snowman", S2.snowmanAt, 0.9, "⛄ 堆雪人", "duo"),
        H("isle:shop", S2.shop, 0.9, "🏪 冬日小铺", "shop"),
      ],
      TAP: { "sn:cabin": "isle:cabin", "sn:fire": "isle:fire", "sn:shop": "isle:shop", "sn:sled": "isle:sled", "sn:ice": "isle:fish", "sn:snowman": "isle:snowman", "sn:aurora": "isle:aurora" },
      setDuo: (st) => sn.setSnowman({ n: (st.me ? 1 : 0) + (st.her ? 1 : 0), done: !!st.done }),
      fx(k, a, S2) {
        if (k === "sled") sn.sledRun();
        if (k === "roast") sn.roast();
        if (k === "aurora") sn.auroraBoost();
        if (k === "native" && a && S2.natives[a.id]) sn.burstSnow(S2.natives[a.id].clone());
        if (k === "duo") sn.burstSnow((S2.snowman || S2.snowmanAt).clone());
      },
    });
    land.snowActor = sn.snowActor;
    L = land;
    return land;
  }

  /* ---------------- 火山岛 2.0（v25）：热带火山岛 —— 化石挖掘 + 骨架展台、熔岩烧烤、温泉、提基小铺 */
  function volcLand() {
    const vo = ctx.buildVolcanoIsle({ finish: ctx.volcanoPaint?.finish, scene, toon, outlined, glowSprite, textSprite, SEA_Y, models: ctx.models });
    const island = moduleLand(vo, {
      nodes: (S2) => [["chili1", S2.grill], ["chili2", S2.residents[0] || S2.photo], ["cocoa", S2.spring]],
      natives: ["parrot", "capybara", "trike"],
      hotspots: (S2) => [
        H("isle:dig", S2.dig, 0.9, "🦴 挖化石", "dig"),
        H("isle:museum", S2.museum, 0.9, "🦖 化石展台", "museum"),
        H("isle:grill", S2.grill, 0.95, "🍖 熔岩烧烤", "grill"),
        H("isle:spring", S2.spring, 0.95, "♨️ 泡温泉", "duo"),
        H("isle:shop", S2.shop, 0.9, "🏝 提基小铺", "shop"),
        H("isle:crater", S2.crater, 0.9, "🌋 火山口", "crater"),
      ],
      TAP: { "vo:dig": "isle:dig", "vo:museum": "isle:museum", "vo:grill": "isle:grill", "vo:spring": "isle:spring", "vo:shop": "isle:shop", "vo:volcano": "isle:crater" },
      setDuo: (st) => vo.setSpring({ n: (st.me ? 1 : 0) + (st.her ? 1 : 0), done: !!st.done }),
      setState(st) { if (st.fossil) vo.setSkeleton({ species: st.fossil.species, have: st.fossil.have || [], finished: st.fossil.finished || 0 }); },
      fx(k, a) {
        if (k === "dig") vo.digFx();
        if (k === "grill") vo.grillFx();
        if (k === "erupt") vo.erupt();
        if (k === "fossil" && a && a.fossil) vo.setSkeleton(a.fossil);
      },
    });
    island.lightActor = vo.lightActor;
    return island;
  }

  /* ---------------- 光（跟着主岛的天色） */
  const hemi = new THREE.HemisphereLight(0xdff3ff, 0x6f8f5a, 1.6);
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(5, 8, 6);
  const fill = new THREE.DirectionalLight(0xffffff, 0.4); fill.position.set(0, 3, 10);
  scene.add(hemi, sun, fill);
  /* v75：主岛的新光影推过来。同一片天空和海、侧面打过来的太阳、影子、按颜色自动加的材质细节。?look=classic 时 ctx.look 是空的，全都不做 */
  const NEW = ctx.look || null;
  let bd = null;
  if (NEW) {
    bd = NEW.backdrop(heightAt);
    if (paintSea) paintSea(bd.sea, kind, PIER_MID, paint.evening);
    bd.sea.userData.what = "islesea"; sea.visible = false;
    root.add(bd.sea); scene.add(bd.sky);
    const moving = (o) => /^(islenpc|islepuppet|islenode)$/.test(o.userData.what || "");
    NEW.autoSurf(root, moving); NEW.castAll(root);
    land.setupShadows?.(NEW.sunPos);
    sun.position.set(...NEW.sunPos);
    Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 });
    sun.shadow.bias = -0.0015; sun.shadow.normalBias = 0.03;
    sun.position.multiplyScalar(1.7);
    scene.add(sun.target);
  }
  let frame = 0, lastQuality = -1;
  function syncLights(m) {
    if (NEW) {
      const q = m.shadow || 0;
      if (lastQuality !== m.quality) {
        land.setQuality?.(m.quality);
        lastQuality = m.quality;
        frame = 0;
      }
      sun.castShadow = q > 0;
      if (q && sun.shadow.mapSize.x !== q) { sun.shadow.mapSize.set(q, q); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
      sun.shadow.intensity = m.shadowK;
      sun.shadow.autoUpdate = false; if (!(frame++ % 2)) sun.shadow.needsUpdate = true; // 影子隔一帧更新一次，省一半
    }
    hemi.color.copy(m.hemi.color); hemi.groundColor.copy(m.hemi.groundColor); hemi.intensity = m.hemi.intensity;
    sun.color.copy(m.sun.color); sun.intensity = m.sun.intensity;
    fill.intensity = m.fill.intensity;
    scene.fog = m.fog;
    const night = m.night || 0;
    seaMat.color.setHex(0x5fb3d9).lerp(new THREE.Color(0x1d2c5c), night);
    if (land.setNight && Math.abs(night - lastNight) > 0.01) { lastNight = night; land.setNight(night); }
  }

  /* ---------------- 寻路 */
  const blockers = [...land.blockers, ...Object.values(nodes).map((n) => ({ x: n.at.x, z: n.at.z, r: 0.36 }))];
  const nav = buildNav({ heightAt, waterAt: land.waterAt, deckAt: land.deckAt, SEA_Y, DOCK: land.dock, blockers, bounds: land.bounds });

  /* ---------------- 小人（岛上的角色） */
  function puppet(model, scale) {
    model.root.scale.setScalar(scale);
    model.root.traverse((o) => { o.userData.what = "islepuppet"; });
    if (NEW) NEW.castAll(model.root);
    land.lightActor?.(model.root);
    land.snowActor?.(model.root);
    root.add(model.root);
    return { m: model, root: model.root, target: null, path: null, walking: false, speed: 1.6, onArrive: null };
  }
  const me = puppet(ctx.makeMe(), ctx.meScale);
  me.root.position.copy(PIER_TIP);
  let other = null;
  function setOther(model, scale) {
    if (other) { root.remove(other.root); other = null; }
    if (model) { other = puppet(model, scale); other.root.position.copy(PIER_MID); }
  }
  function aim(p, to, fast) {
    const path = nav.ready() ? nav.path(p.root.position, to) : null;
    p.path = path && path.length ? path : [to.clone()];
    p.target = p.path[0]; p.speed = fast ? 1.9 : 1.6;
  }
  const walkMe = (to) => aim(me, to);
  function walkOther(x, z) { if (other) aim(other, new THREE.Vector3(x, 0, z)); }
  function steer(to, fast) { me.path = null; me.target = to.clone(); me.speed = fast ? 1.9 : 1.6; }
  const tmp = new THREE.Vector3();
  function stepPuppet(p, t, dt, cam) {
    const r = p.root;
    let walking = false;
    if (p.target) {
      tmp.subVectors(p.target, r.position); tmp.y = 0;
      let d = tmp.length();
      while (d < 0.08 && p.path && p.path.length > 1) { p.path.shift(); p.target = p.path[0]; tmp.subVectors(p.target, r.position); tmp.y = 0; d = tmp.length(); }
      if (d < 0.05) { p.target = null; p.path = null; if (p.onArrive) { const f = p.onArrive; p.onArrive = null; f(); } }
      else { walking = true; r.position.addScaledVector(tmp.normalize(), Math.min(d, dt * p.speed)); r.rotation.y = lerpAngle(r.rotation.y, Math.atan2(tmp.x, tmp.z), 0.2); }
    }
    if (!walking && p.look) { tmp.subVectors(p.look, r.position); r.rotation.y = lerpAngle(r.rotation.y, Math.atan2(tmp.x, tmp.z), 1 - Math.exp(-dt * 10)); }
    else if (!walking && cam) { tmp.subVectors(cam, r.position); r.rotation.y = lerpAngle(r.rotation.y, Math.atan2(tmp.x, tmp.z), 0.04); }
    if (nav.ready()) r.position.y += (nav.groundY(r.position.x, r.position.z) - r.position.y) * Math.min(1, dt * 14);
    const b = p.m.body;
    if (b) { b.position.y = walking && !p.m.rig ? Math.abs(Math.sin(t * 11 / ACTOR)) * 0.12 : 0; b.rotation.z = walking ? (p.m.rig ? 0 : Math.sin(t * 11 / ACTOR) * 0.08) : Math.sin(t * 1.8) * 0.04; }
    p.walking = walking;
  }
  const headOf = (p) => { const h = p.m.head ? p.m.head.getWorldPosition(new THREE.Vector3()) : p.root.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.9, 0)); return h.add(new THREE.Vector3(0, 0.25 * ACTOR, 0)); };

  /* ---------------- 钓鱼：码头尽头，浮漂落在前面的海里 */
  // v72：和主岛一样有鱼竿、鱼线、浮漂和出水的鱼（以前只有一颗红球，咬钩时看不出动静，钓到了也看不见鱼）
  const BOB_AT = land.BOB_AT ? land.BOB_AT.clone() : PIER_TIP.clone().add(new THREE.Vector3(0, 0, 1.5)).setY(SEA_Y + 0.03);
  const rod = buildRod({ toon, outlined }), bob = buildBobber({ toon, outlined }), fline = buildLine(root), drops = buildDrops(root, dropTex());
  bob.root.visible = false; bob.root.scale.setScalar(1.7 * ACTOR); root.add(bob.root);
  const REST = 1.0, M = { ang: new Spring(REST, 8, 0.8), bend: new Spring(0, 24, 0.26), grow: new Spring(0, 11, 0.7), bob: new Spring3(8, 1), dip: new Spring(0, 11, 0.25), tilt: new Spring(0, 9, 0.35) };
  const F = { st: "off", at: 0, from: new THREE.Vector3(), rel: null, landed: false, it: null, flight: null };
  const tipP = new THREE.Vector3(), endP = new THREE.Vector3(), aimP = new THREE.Vector3();
  let pullFn = null, T = 0;
  const waitS = (s) => new Promise((r) => setTimeout(r, s * 1000));
  const phase = (st) => { F.st = st; F.at = T; };
  function dropTex() {
    const c = document.createElement("canvas"); c.width = c.height = 32;
    const g = c.getContext("2d"), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.5, "rgba(255,255,255,.7)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(c);
  }
  function rodUp() {
    const arm = me.m.arms && me.m.arms[1];
    if (!arm) return;
    F.arm = arm; F.arm0 = arm.rotation.clone();
    arm.add(rod.root); rod.root.position.set(0.02, -0.18, 0.1); rod.root.rotation.set(REST, 0, 0); rod.root.visible = true;
    M.ang.set(REST); M.bend.set(0); M.grow.set(0.05); rod.root.scale.setScalar(0.05);
  }
  function rodDown() { rod.root.removeFromParent(); if (F.arm) F.arm.rotation.copy(F.arm0); F.arm = null; me.look = null; F.st = "off"; bob.root.visible = false; fline.line.visible = false; }
  async function fish(request) {
    const res = Promise.resolve(request()).catch((e) => ({ error: e.message || "失败" }));
    me.look = BOB_AT; rodUp();
    await waitS(0.25);
    F.rel = null; F.landed = false; phase("cast");
    M.bob.set(tipP); M.dip.set(0); fline.reset(); bob.root.visible = true;
    await waitS(1.25);
    phase("wait");
    let made = null;
    const early = res.then((r) => { if (r && r.catch && !r.error) { made = buildFish(r.catch, { toon, outlined }); made.id0 = r.catch; } }).catch(() => {});
    await waitS(0.6 + Math.random() * 1.6);
    phase("bite");
    const at = screenOf(BOB_AT.clone());
    dispatchEvent(new CustomEvent("nest:fish-bite", { detail: { who: "me", ...at } }));
    await Promise.race([new Promise((r) => { pullFn = r; }), waitS(2.2)]);
    pullFn = null;
    const result = await res; await early;
    if (result.error || !result.catch) {
      if (made) disposeBuilt(made.root);
      dispatchEvent(new CustomEvent("nest:fish-miss", { detail: { ...result, local: true, ...at } }));
      phase("wait"); M.dip.v += 1.4; drops.burst(BOB_AT, 8, 1.3, 0.6);
      await waitS(0.5); rodDown(); return result;
    }
    const it = F.it = made || buildFish(result.catch, { toon, outlined });
    it.root.traverse((n) => { n.raycast = () => {}; });
    const h = headOf(me), to = new THREE.Vector3(h.x, h.y + 0.55 * ACTOR, h.z).lerp(new THREE.Vector3(BOB_AT.x, h.y + 0.3 * ACTOR, BOB_AT.z), 0.3);
    F.flight = catchFlight(it, { from: M.bob.x, to, water: BOB_AT.y, scale: 1.1 * ACTOR });
    root.add(it.root); phase("reel");
    await waitS(1.05);
    dispatchEvent(new CustomEvent("nest:fish-reveal", { detail: { ...result, local: true, ...at } }));
    phase("show");
    await waitS(1.5);
    F.flight.drop(T, BOB_AT); phase("drop");
    await waitS(0.75);
    root.remove(it.root); disposeBuilt(it.root); F.it = F.flight = null;
    rodDown();
    return result;
  }
  function fishTick(t, dt, cam) {
    drops.update(dt, BOB_AT.y);
    if (F.st === "off" || !rod.root.parent) { if (rod.root.parent) rod.root.scale.setScalar(Math.max(0.05, M.grow.to(1, dt)) * 0.95 * ACTOR / ctx.meScale); return; }
    const st = F.st, ct = t - F.at, water = BOB_AT.y;
    F.arm.rotation.z += (0.5 - F.arm.rotation.z) * (1 - Math.exp(-dt * 14)); F.arm.rotation.x += (-0.6 - F.arm.rotation.x) * (1 - Math.exp(-dt * 14));
    rod.root.scale.setScalar(Math.max(0.05, M.grow.to(1, dt)) * 0.95 * ACTOR / ctx.meScale);
    rod.root.updateWorldMatrix(true, true); root.worldToLocal(rod.tip.getWorldPosition(tipP));
    let a = REST, aw = 7, az = 0.8, load = 0.05, slack = 0.07, dip = 0, dw = 11, dz = 0.22, tilt = Math.sin(t * 1.3) * 0.08, line = true, spin = 0;
    if (st === "cast") {
      if (ct < 0.42) { a = REST - 1.5; aw = 12; az = 1; } else if (ct < 0.72) { a = REST + 0.34; aw = 23; az = 0.62; }
      if (ct < 0.52) M.bob.to(aimP.copy(tipP).setY(tipP.y - 0.2), dt, 17, 0.4);
      else {
        if (F.rel == null) { F.rel = t; F.from.copy(M.bob.x); }
        const k = Math.min(1, (t - F.rel) / 0.7);
        aimP.lerpVectors(F.from, BOB_AT, k * (1.22 - 0.22 * k)); aimP.y = F.from.y + (water - F.from.y) * k + 2.4 * k * (1 - k);
        M.bob.set(aimP); spin = -Math.PI * 2 * smooth01(k); slack = 0.03;
        if (k >= 1 && !F.landed) { F.landed = true; M.dip.v = -1.4; drops.burst(BOB_AT, 12, 1.4, 0.6); }
      }
    } else if (st === "wait") { M.bob.to(BOB_AT, dt); dip = Math.sin(t * 2) * 0.012; }
    else if (st === "bite") {
      const p = (ct % 0.7) / 0.7, down = p < 0.36, n = Math.floor(ct / 0.7);
      if (n !== F.n || F.of !== F.at) { F.n = n; F.of = F.at; drops.burst(M.bob.x, n ? 4 : 9, 1.2, 0.6); }
      M.bob.to(aimP.copy(BOB_AT).setX(BOB_AT.x + 0.2 * Math.sin(ct * 3) * smooth01(ct)), dt);
      dip = down ? -0.19 : 0.015; dw = down ? 26 : 17; dz = down ? 0.9 : 0.42; a = REST + (down ? 0.28 : 0.12); aw = 15; az = 0.6; load = down ? 0.75 : 0.28; slack = 0.004;
      tilt = Math.sin(t * 15) * 0.14;
    } else if (F.flight) {
      const e = F.flight.update(t, dt, cam);
      if (e.out) { bob.root.visible = false; drops.burst(aimP.copy(M.bob.x).setY(water), 22, 2.4, 0.7); }
      if (e.splash) drops.burst(BOB_AT, 14, 1.7, 0.6);
      animateCatch(F.it, t, 1.6);
      if (F.it.openLid && st === "show") F.it.openLid(smooth01(ct / 0.9));
      if (F.it.puff && st === "show") F.it.puff(smooth01(ct / 0.6));
      a = st === "reel" ? REST - 0.85 : REST - 0.3; load = st === "reel" ? 0.8 * (1 - smooth01(ct)) : 0.05; line = st === "reel" && ct < 0.85; slack = 0.01;
    }
    M.ang.to(a, dt, aw, az); M.bend.to(load - Math.max(-0.9, Math.min(0.9, M.ang.v * 0.055)), dt);
    rod.root.rotation.x = M.ang.x; rod.setBend(M.bend.x);
    rod.root.updateWorldMatrix(true, true); root.worldToLocal(rod.tip.getWorldPosition(tipP));
    M.dip.to(dip, dt, dw, dz); M.tilt.to(tilt, dt);
    if (bob.root.visible) {
      bob.root.position.copy(M.bob.x); if (st !== "cast" || F.landed) bob.root.position.y = water;
      bob.float.position.y = 0.012 + M.dip.x; bob.float.rotation.set(spin, 0, M.tilt.x);
      bob.ripple.visible = st !== "cast";
      const q = (t * (st === "wait" ? 0.35 : 1.4)) % 1; bob.ripple.scale.setScalar(0.8 + 1.8 * q); bob.ripple.material.opacity = 0.5 * (1 - q) * clamp01(q * 8);
      bob.root.updateWorldMatrix(true, true); root.worldToLocal(bob.top.getWorldPosition(endP));
    } else if (F.it) { F.it.root.updateWorldMatrix(true, false); endP.set(F.it.swims ? 0.24 : 0, F.it.swims ? 0 : 0.2, 0); F.it.root.localToWorld(endP); root.worldToLocal(endP); }
    fline.update(tipP, endP, { show: line, slack, floor: water + 0.015, wind: slack > 0.03 ? 0.03 : 0 }, t, dt);
  }
  const pull = () => { if (pullFn) { pullFn(); return true; } return false; };

  /* ---------------- 交互点 */
  function hotspots() {
    const L = [
      { id: "isle:fish", at: FISH_AT, r: 0.9, label: land.fishLabel || "🎣 钓鱼", use: () => ev({ act: "fish" }) },
      { id: "isle:home", at: PIER_MID, r: 0.7, label: "⛵ 回主岛", use: () => ev({ act: "home" }) },
      ...land.hotspots(),
    ];
    for (const [id, n] of Object.entries(nodes)) if (!n.taken) L.push({ id: "isle:node:" + id, at: n.at, r: 0.85, label: def.nodes[id].label, use: () => ev({ act: "gather", node: id }) });
    return L;
  }
  // 点击：返回 { ground: 点 } / { spot: 交互点 id } / null（树冠、房顶不算地面）
  const ray = new THREE.Raycaster();
  function tap(ndc, camera) {
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(root.children, true).filter((h) => h.object.visible && !h.object.userData.xray && h.object.material && h.object.material.side !== THREE.BackSide);
    for (const h of hits.slice(0, 3)) {
      const w = h.object.userData.what;
      if (w === "boat") return { spot: "isle:home" };
      if (w === "islenode") return { spot: "isle:node:" + h.object.userData.id };
      const sp = land.tapWhat(w, h.object);
      if (sp) return { spot: sp };
    }
    const g = ray.intersectObjects(land.groundMeshes, true)[0];
    if (g) return { ground: g.point.clone() };
    const sh = ray.intersectObject(sea, false)[0];
    return sh ? { sea: sh.point.clone() } : null;
  }

  function update(t, dt, cam) {
    T = t;
    land.update(t, dt, me.root.position);
    stepPuppet(me, t, dt, cam);
    if (other) stepPuppet(other, t, dt, cam);
    fishTick(t, dt, cam);
    for (const n of Object.values(nodes)) {
      n.shake?.(dt);
      if (n.spark && n.spark.visible) n.spark.position.y = 0.75 + Math.sin(t * 2.4) * 0.06;
    }
  }
  return { kind, scene, root, nav, me, get other() { return other; }, update, hotspots, tap, steer, walkMe, setOther, walkOther, headOf, setGathered, setDuo: land.setDuo, setState: land.setState, fx: land.fx, fish, pull, syncLights, PIER_TIP, TOP };
}
