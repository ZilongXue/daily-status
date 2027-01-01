// v72 钓鱼动作的"手感"工具：弹簧、鱼线、水珠、鱼出水 / 回水的路线。cast3d.js（主岛）和 isles.js（远方小岛）共用。
// 原则：任何一个量都不直接赋新值，只改"目标"，由弹簧带过去——状态怎么切（等鱼 → 咬钩 → 拉竿 → 出水）都不会跳一下。
import * as THREE from "three";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const smooth01 = (x) => { const t = clamp01(x); return t * t * t * (t * (6 * t - 15) + 10); };

// 阻尼弹簧：w = 多快（越大越快），z = 阻尼（1 = 不过冲，< 1 会晃两下）。内部按 1/240 秒小步算，掉帧时结果也一样
export class Spring {
  constructor(x = 0, w = 10, z = 1) { this.x = x; this.v = 0; this.w = w; this.z = z; }
  set(x) { this.x = x; this.v = 0; return this; }
  to(target, dt, w = this.w, z = this.z) {
    const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
    for (let i = 0; i < n; i++) { this.v += ((target - this.x) * w * w - 2 * z * w * this.v) * h; this.x += this.v * h; }
    return this.x;
  }
}
export class Spring3 {
  constructor(w = 8, z = 1) { this.x = V(); this.s = [new Spring(0, w, z), new Spring(0, w, z), new Spring(0, w, z)]; }
  set(p) { this.s[0].set(p.x); this.s[1].set(p.y); this.s[2].set(p.z); this.x.copy(p); return this; }
  to(p, dt, w, z) { this.x.set(this.s[0].to(p.x, dt, w, z), this.s[1].to(p.y, dt, w, z), this.s[2].to(p.z, dt, w, z)); return this.x; }
  get speed() { return Math.hypot(this.s[0].v, this.s[1].v, this.s[2].v); }
}

/* ---------------------------------------------------------------- 鱼线 */
// 一条 28 段的细线：两头固定，中间按"松紧"下垂；松紧和风里的飘都走弹簧。竿梢那头顺着竿子的方向出线。
export function buildLine(parent, n = 28) {
  const geo = new THREE.BufferGeometry().setFromPoints(Array.from({ length: n }, () => V()));
  geo.attributes.position.setUsage(THREE.DynamicDrawUsage);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
  line.visible = false; line.frustumCulled = false; line.raycast = () => {};
  parent.add(line);
  const sag = new Spring(0.1, 9, 0.45), fade = new Spring(0, 14, 1);
  return {
    line,
    reset() { sag.set(0.1); fade.set(0); },
    // show：要不要画（淡入淡出）；slack：每 1 单位长度垂多少；floor：水面高度，线不会垂到水里去
    update(a, b, { show = true, slack = 0.1, floor = -1e9, wind = 0 }, t, dt) {
      const op = fade.to(show ? 0.85 : 0, dt);
      line.visible = op > 0.02;
      if (!line.visible) return;
      line.material.opacity = op;
      const len = a.distanceTo(b), s = sag.to(slack, dt) * len, p = geo.attributes.position;
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1), arc = 4 * k * (1 - k);
        const w = wind * arc * Math.sin(t * 1.9 + k * 3);
        let y = a.y + (b.y - a.y) * k - s * arc;
        if (y < floor && i < n - 1) y = floor;
        p.setXYZ(i, a.x + (b.x - a.x) * k + w, y, a.z + (b.z - a.z) * k + w * 0.6);
      }
      p.needsUpdate = true;
    },
  };
}

/* ---------------------------------------------------------------- 水珠：一次绘制画完 */
export function buildDrops(parent, tex, n = 26) {
  const pos = new Float32Array(n * 3).fill(-99), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: tex, color: 0xf2fbff, size: 0.11, transparent: true, opacity: 0.95, depthWrite: false, sizeAttenuation: true }));
  pts.visible = false; pts.frustumCulled = false; pts.raycast = () => {};
  parent.add(pts);
  const P = Array.from({ length: n }, () => ({ p: V(), v: V(), life: 0, on: false }));
  let next = 0;
  return {
    pts,
    // 从 p 往外撒 k 颗：up 往上的速度，spread 往四周的速度
    burst(p, k = 12, up = 2, spread = 0.7) {
      for (let i = 0; i < k; i++) {
        const d = P[next++ % n], a = Math.random() * Math.PI * 2, r = 0.35 + Math.random() * 0.65;
        d.p.copy(p); d.v.set(Math.cos(a) * spread * r, up * (0.55 + Math.random() * 0.6), Math.sin(a) * spread * r); d.on = true; d.life = 0;
      }
    },
    update(dt, floor) {
      let any = false;
      P.forEach((d, i) => {
        if (d.on) {
          d.life += dt; d.v.y -= 6.5 * dt; d.p.addScaledVector(d.v, dt);
          if (d.p.y < floor || d.life > 2) d.on = false;
        }
        any = any || d.on;
        if (d.on) pos.set([d.p.x, d.p.y, d.p.z], i * 3); else pos[i * 3 + 1] = -99;
      });
      pts.visible = any;
      if (any) geo.attributes.position.needsUpdate = true;
    },
  };
}

/* ---------------------------------------------------------------- 渔获的路线 */
const wrap = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));
// it = buildFish() 的返回；from = 从哪儿出水，to = 举在哪儿给人看，water = 水面高度，scale = 展示时的大小
// 出水 up 秒：头朝上冲出水面、绕一圈、慢慢放平；之后原地轻轻浮着；drop(目的地) 之后一个小弧线跳回水里
export function catchFlight(it, { from, to, water, scale = 1.55, up = 1.05 }) {
  const c = it.root, start = from.clone().setY(water - 0.28), base = c.scale.x, S = new Spring(0.5, 9, 0.62), yaw = new Spring(0, 6, 1), pos = V(), prev = V();
  const h = V(to.x - start.x, 0, to.z - start.z), dist = h.length() || 1, flyYaw = Math.atan2(-h.z, h.x);
  c.rotation.order = "YXZ";
  c.position.copy(start); c.scale.setScalar(base * 0.5);
  let t0 = null, tDrop = null, dropTo = null, wet = false, out = false, held = 0, dropScale = 1, dropYaw = 0, target = null;
  it.vigor = 1.7;
  const arc = Math.max(0.25, 0.55 - 0.08 * dist);
  const f = {
    // 每帧：返回 { out: 刚破水, splash: 刚落回水里, done }
    update(t, dt, cam) {
      if (t0 == null) t0 = t;
      const ev = { out: false, splash: false, done: false };
      const k = clamp01((t - t0) / up);
      prev.copy(pos);
      if (tDrop == null) {
        const e = 1 - Math.pow(1 - k, 2.4); // 冲出来快，到顶慢慢停
        pos.lerpVectors(start, to, k * k * (3 - 2 * k)); pos.y = start.y + (to.y - start.y) * e + arc * Math.sin(Math.PI * k) * (1 - k * 0.4);
        held += dt; const hov = smooth01((t - t0 - up * 0.8) / 0.6);
        pos.y += Math.sin(t * 2.4) * 0.03 * hov;
        c.position.copy(pos);
        c.scale.setScalar(base * S.to(scale, dt));
        // 朝向：飞的时候头冲着前上方，停下来侧面朝镜头（两面都一样的鱼选近的那面）
        let want = cam ? Math.atan2(cam.x - pos.x, cam.z - pos.z) : 0;
        if (target == null) { target = want; if (it.wave || it.kind === "fish") { if (Math.abs(wrap(want + Math.PI - flyYaw)) < Math.abs(wrap(want - flyYaw))) target += Math.PI; } yaw.set(flyYaw - Math.PI * 2); target = flyYaw + wrap(target - flyYaw); f.off = wrap(target - want); }
        else target += wrap(want + f.off - target); // 镜头在动就跟着转
        c.rotation.y = yaw.to(target, dt, 4.6, 1);
        c.rotation.z = (it.swims ? 1.15 : 0.35) * (1 - smooth01(k * 1.05));
        it.vigor = 1.7 - 0.75 * smooth01((t - t0) / (up * 1.5));
        if (!out && pos.y > water) { out = true; ev.out = true; }
      } else {
        const d = clamp01((t - tDrop) / 0.7);
        const a = f.dropFrom;
        pos.lerpVectors(a, dropTo, d); pos.y = a.y + (dropTo.y - a.y) * d * d + 0.5 * Math.sin(Math.PI * d) * (1 - d);
        c.position.copy(pos);
        const s = 1 - 0.45 * d; c.scale.setScalar(dropScale * s * (d > 0.86 ? Math.max(0.01, (1 - d) / 0.14) : 1));
        if (it.swims) { const want = Math.atan2(-(dropTo.z - a.z), dropTo.x - a.x); c.rotation.y = dropYaw + wrap(want - dropYaw) * smooth01(d * 1.6); c.rotation.z = 0.35 * Math.sin(Math.PI * Math.min(1, d * 2)) * (d < 0.5 ? 1 : 0) - 1.1 * smooth01((d - 0.25) / 0.6); }
        else c.rotation.y = dropYaw + d * 4;
        if (!wet && pos.y < water) { wet = true; ev.splash = true; }
        if (d >= 1) ev.done = true;
      }
      return ev;
    },
    drop(t, p) { tDrop = t; f.dropFrom = c.position.clone(); dropTo = p.clone().setY(water - 0.3); dropScale = c.scale.x; dropYaw = c.rotation.y; it.vigor = 1.5; },
    get speed() { return pos.distanceTo(prev); },
  };
  return f;
}
