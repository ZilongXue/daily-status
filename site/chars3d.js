import { KITTEN_SCALE } from "./scale3d.js?v=91";
// v69 Blender 做的角色身体（小猫 / 小恐龙）：一整张带骨骼的网格 + 站立、走路两段动画（tools/blender/char_*.py）。
// 眼睛、嘴、项圈、泳圈这些贴在表面上的小件仍由 her3d.js / dino3d.js 拼；它们先把关节（head / arms / ears / tail / feet）摆好，
// 再交给 rigChar() 把骨骼接上去。每个关节分三层：
//   动画骨头（走路 / 呼吸动画写它） → 关节（游戏代码写它的旋转、往上挂帽子和钓竿） → 蒙皮骨头（带动网格）
// 所以原来写 head.rotation、arms[1].add(钓竿) 的代码都不用改，动画和它们叠加。
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const TPL = {};           // kitten / dino → { geo, bones, clips }
const live = new Set();   // 场景里正在用的角色，tickChars 每帧推进
// 走一个完整循环（左右各一步）前进的距离（模型单位，生成脚本会打印）
const STRIDE = { kitten: 0.6, dino: 0.6 };
// tickChars converts world motion to model units. Allow a full 1.9-unit/s sprint even on the shorter rig.
const MAX_CADENCE = 1.9 / (STRIDE.kitten * KITTEN_SCALE);

export async function loadChars(v = "") {
  const L = new GLTFLoader();
  await Promise.all(["kitten", "dino"].map(async (name) => {
    const g = await L.loadAsync(`models/char_${name}.glb${v}`);
    let skin = null;
    g.scene.traverse((o) => { if (o.isSkinnedMesh && !skin) skin = o; });
    if (!skin) throw new Error("no skin in char_" + name);
    g.scene.updateMatrixWorld(true);
    // 骨头按"父在前"排好，只记相对父骨头的矩阵
    const sk = skin.skeleton, index = new Map(sk.bones.map((b, i) => [b, i])), bones = [];
    const visit = (o, parent) => {
      const at = index.has(o);
      if (at) bones.push({ name: o.name, parent, i: index.get(o), inverse: sk.boneInverses[index.get(o)].clone(),
        rest: o.matrixWorld.clone(), pos: o.position.clone(), quat: o.quaternion.clone(), scale: o.scale.clone() });
      for (const c of o.children) visit(c, at ? o.name : parent);
    };
    visit(g.scene, null);
    for (const clip of g.animations) for (const t of clip.tracks) t.name = "cb_" + t.name;
    TPL[name] = { geo: skin.geometry, bones, bind: skin.bindMatrix.clone(), clips: Object.fromEntries(g.animations.map((c) => [c.name, c])) };
  }));
}
// 模型的 UV 是等密度的：1 个单位约 0.55 个模型单位。u / v 是贴图在每个 UV 单位里重复几次
export function charMap(src, u, v = u) {
  const t = src.clone();
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(u, v);
  t.needsUpdate = true;
  return t;
}
export const hasChar = (name) => !!TPL[name];

// m：her3d / dino3d 拼好的角色（关节都在静止姿势）；on = { hips: [...], chest: [...] } 跟着躯干动的小件
export function rigChar(name, m, material, on = {}) {
  const { geo, bones, bind, clips } = TPL[name];
  const { body, head } = m;
  const ctl = { head, tail_1: m.tail };
  m.arms.forEach((o, i) => { ctl["arm_" + i] = o; });
  m.ears.forEach((o, i) => { ctl["ear_" + i] = o; });
  m.feet.forEach((o, i) => { ctl["foot_" + i] = o; });

  const anim = {}, joint = {}, rest = {}, inv = new THREE.Matrix4();
  const local = (o, mat) => { mat.decompose(o.position, o.quaternion, o.scale); return o; };
  // 一个和身体坐标对齐的框，挂在骨头上跟着它动
  const frame = (bone, space) => local(new THREE.Group(), inv.copy(rest[bone]).invert().multiply(space));
  const ID = new THREE.Matrix4();
  for (const b of bones) {
    rest[b.name] = b.rest;
    const a = anim[b.name] = new THREE.Bone();
    a.name = "cb_" + b.name;
    a.position.copy(b.pos); a.quaternion.copy(b.quat); a.scale.copy(b.scale);
    if (b.parent) joint[b.parent].add(a);
    else local(a, b.rest), body.add(a);
    joint[b.name] = a;
    const c = ctl[b.name];
    if (!c) continue;
    const ear = b.name.startsWith("ear"), space = ear ? new THREE.Matrix4().compose(head.position, head.quaternion, head.scale) : ID;
    const f = frame(b.name, space);
    a.add(f); f.add(c);
    c.updateMatrix();
    const at = new THREE.Matrix4().multiplyMatrices(space, c.matrix);
    c.add(joint[b.name] = local(new THREE.Bone(), at.invert().multiply(b.rest)));
  }
  const frames = {};
  for (const k of ["hips", "chest"]) {
    joint[k].add(frames[k] = frame(k, ID));
    for (const o of on[k] || []) frames[k].add(o);
  }

  const order = [], inverses = [];
  for (const b of bones) { order[b.i] = joint[b.name]; inverses[b.i] = b.inverse; }
  const skin = new THREE.SkinnedMesh(geo, material);
  skin.name = "skin";
  body.add(skin);
  skin.bind(new THREE.Skeleton(order, inverses), bind);
  skin.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.75, 0), 1.6); // 动作再大也在里面，不用每帧重算

  const mixer = new THREE.AnimationMixer(body), act = {};
  for (const k of ["idle", "walk"]) { act[k] = mixer.clipAction(clips[k]); act[k].play(); act[k].setEffectiveWeight(k === "idle" ? 1 : 0); }
  m.neck = frames.chest;   // 围巾、领结挂这里，跟着胸口起伏
  m.rig = { mixer, act, stride: STRIDE[name], phase: 0, w: 0, seed: name === "dino" ? 1.7 : 0, last: new THREE.Vector3(), parent: null, speed: 0 };
  live.add(m);
  return m;
}

// speed：模型单位 / 秒
export function poseChar(m, t, dt, speed) {
  const r = m.rig;
  if (!r) return;
  const want = speed > 0.12 ? 1 : 0;
  r.w = dt ? r.w + (want - r.w) * (1 - Math.exp(-dt * 10)) : want;
  if (r.w < 0.001) r.w = 0;
  r.phase = dt ? (r.phase + dt * Math.min(MAX_CADENCE, speed / r.stride)) % 1 : (t * Math.min(MAX_CADENCE, speed / r.stride)) % 1;
  const { idle, walk } = r.act;
  idle.time = (t + r.seed) % idle.getClip().duration;
  walk.time = r.phase * walk.getClip().duration;
  idle.setEffectiveWeight(1 - r.w); walk.setEffectiveWeight(r.w);
  r.mixer.update(0);
}

// 每帧一次：看角色实际挪了多远，决定迈多大步。谁在挪它（寻路、摇杆、联机同步、外岛）都不用管。
export function tickChars(t, dt) {
  if (!(dt > 0)) return;
  for (const m of live) {
    const r = m.rig, p = m.root.parent;
    if (!p) { r.parent = null; continue; }
    let v = 0;
    if (p === r.parent) {
      const dx = m.root.position.x - r.last.x, dz = m.root.position.z - r.last.z;
      v = Math.hypot(dx, dz) / dt / m.root.scale.x;
      if (v > 12) v = 0; // 瞬移（换岛、上床）
    }
    r.parent = p; r.last.copy(m.root.position);
    r.speed += (v - r.speed) * (1 - Math.exp(-dt * 14));
    let seen = true;
    for (let o = m.root; o && seen; o = o.parent) seen = o.visible;
    if (seen) poseChar(m, t, dt, r.speed);
  }
}
export const dropChar = (m) => { if (m && m.rig) { m.rig.mixer.stopAllAction(); live.delete(m); } };
