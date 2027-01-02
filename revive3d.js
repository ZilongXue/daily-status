// v29 小岛复兴 / 梦想工程修好以后出现在岛上的建筑：温室、码头仓库（工坊）、灯塔、旧桥、咖啡馆（工地 → 开张）。
// 和其它装饰一样走 decor3d 的 extra.build（可以在布置模式里挪位置）。都是程序画的，原点在地面中心，占地 1 格左右。
import * as THREE from "three";

export const REVIVE_IDS = ["greenhouse", "workshop", "lighthouse", "stone_bridge", "cafe_site", "cafe"];

export async function buildReviveDecor(id, { toon, outlined, paint, snow }) {
  if (paint) {
    try { return await (await import("./restored3d.js?v=99")).restored(id, toon, snow); }
    catch { /* Keep the original model if the upgrade is unavailable. */ }
  }
  const root = new THREE.Group();
  root.userData.item = id;
  const mk = (geo, color, line = 0.02) => outlined(new THREE.Mesh(geo, toon(color)), line);
  const box = (w, h, d, c, x = 0, y = 0, z = 0, line) => { const m = mk(new THREE.BoxGeometry(w, h, d), c, line); m.position.set(x, y, z); root.add(m); return m; };
  const cyl = (rt, rb, h, c, x = 0, y = 0, z = 0, seg = 16, line) => { const m = mk(new THREE.CylinderGeometry(rt, rb, h, seg), c, line); m.position.set(x, y, z); root.add(m); return m; };
  const glass = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), toon(0xbfe8ff, { transparent: true, opacity: 0.35, depthWrite: false })); m.position.set(x, y, z); root.add(m); return m; };
  const roof4 = (r, h, c, y) => { const m = mk(new THREE.ConeGeometry(r, h, 4), c); m.rotation.y = Math.PI / 4; m.position.y = y; root.add(m); return m; };

  if (id === "greenhouse") {
    const W = 0.95, D = 0.7, H = 0.5;
    box(W + 0.08, 0.06, D + 0.08, 0xc9b49a, 0, 0.03, 0); // 地基
    for (const x of [-W / 2, 0, W / 2]) for (const z of [-D / 2, D / 2]) box(0.035, H, 0.035, 0xffffff, x, 0.06 + H / 2, z, 0.012);
    glass(W, H, D, 0, 0.06 + H / 2, 0);
    // 两片斜屋顶（玻璃）+ 屋脊
    for (const s of [-1, 1]) { const g = glass(W, 0.025, D * 0.6, 0, 0.06 + H + 0.13, s * D * 0.25); g.rotation.x = s * 0.55; }
    box(W + 0.04, 0.04, 0.04, 0xffffff, 0, 0.06 + H + 0.26, 0, 0.012);
    box(0.2, 0.34, 0.02, 0x9be38a, 0, 0.23, D / 2 + 0.01); // 门
    // 里面的植物：一排小番茄、一排花
    for (let i = 0; i < 4; i++) {
      const x = -0.32 + i * 0.21;
      const pot = cyl(0.06, 0.05, 0.08, 0xd9774f, x, 0.1, -0.15, 10, 0.01);
      const bush = mk(new THREE.SphereGeometry(0.09, 10, 8), 0x5cc98a, 0.01); bush.position.set(x, 0.22, -0.15); root.add(bush);
      const fr = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), toon(i % 2 ? 0xff5a5a : 0xffd166)); fr.position.set(x + 0.04, 0.25, -0.08); root.add(fr);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), toon([0xff8fab, 0xc3a6ff, 0xffd166, 0x8fd3ff][i])); fl.position.set(x, 0.2, 0.15); root.add(fl);
      void pot;
    }
  } else if (id === "workshop") {
    box(0.95, 0.5, 0.7, 0xc98f5a, 0, 0.25, 0);
    for (const x of [-0.46, 0.46]) box(0.06, 0.52, 0.72, 0x9c6a3f, x, 0.26, 0, 0.012);
    roof4(0.78, 0.38, 0xd9573f, 0.69).scale.set(1, 1, 0.75);
    box(0.36, 0.36, 0.03, 0x7a4f2a, 0, 0.2, 0.36); // 大门
    box(0.44, 0.12, 0.02, 0xfff2c2, 0, 0.47, 0.37); // 招牌
    for (const [x, z] of [[0.6, 0.25], [0.66, -0.05], [-0.6, 0.3]]) { cyl(0.09, 0.09, 0.2, 0xb07a45, x, 0.1, z, 12, 0.012); cyl(0.095, 0.095, 0.025, 0x6b6b6b, x, 0.16, z, 12, 0); }
    const jar = cyl(0.07, 0.08, 0.16, 0x8fc7b8, -0.62, 0.08, -0.05, 12, 0.01); void jar;
  } else if (id === "lighthouse") {
    cyl(0.32, 0.36, 0.1, 0x9aa3ad, 0, 0.05, 0, 18); // 石台
    const segs = 5, h = 0.26;
    for (let i = 0; i < segs; i++) { const r0 = 0.24 - i * 0.025, r1 = 0.24 - (i + 1) * 0.025; cyl(r1, r0, h, i % 2 ? 0xef5d5d : 0xffffff, 0, 0.1 + h * i + h / 2, 0, 18, 0.012); }
    const top = 0.1 + h * segs;
    cyl(0.2, 0.2, 0.04, 0x4f5b66, 0, top + 0.02, 0, 18, 0.012); // 走廊
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 12), new THREE.MeshBasicMaterial({ color: 0xfff2a8 })); lamp.position.y = top + 0.12; root.add(lamp);
    const cap = mk(new THREE.ConeGeometry(0.15, 0.16, 12), 0xef5d5d); cap.position.y = top + 0.28; root.add(cap);
    const light = new THREE.PointLight(0xffe08a, 0, 3); light.position.y = top + 0.12; light.userData.night = true; root.add(light);
    // 夜里转的光束
    const beam = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.4, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2a8, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide }));
    beam.rotation.z = Math.PI / 2; beam.position.x = 0.7;
    const spin = new THREE.Group(); spin.position.y = top + 0.12; spin.add(beam); root.add(spin);
    root.userData.anim = (t) => { spin.rotation.y = t * 0.8; };
    cyl(0.06, 0.06, 0.02, 0x7a4f2a, 0, 0.18, 0.235, 8, 0); // 小门
  } else if (id === "stone_bridge") {
    const n = 9, L = 1.2;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), x = -L / 2 + u * L, y = Math.sin(u * Math.PI) * 0.22;
      const p = box(L / n + 0.01, 0.05, 0.38, i % 2 ? 0xb0a08a : 0xc4b59e, x, 0.05 + y, 0, 0.012);
      p.rotation.z = Math.cos(u * Math.PI) * -0.35;
      if (i % 2 === 0) for (const z of [-0.18, 0.18]) box(0.04, 0.16, 0.04, 0x8a6b4a, x, 0.13 + y, z, 0.01);
    }
    for (const z of [-0.18, 0.18]) for (let i = 0; i < n - 1; i++) {
      const u = (i + 0.5) / (n - 1), x = -L / 2 + u * L, y = Math.sin(u * Math.PI) * 0.22;
      const r = box(L / (n - 1) + 0.02, 0.03, 0.03, 0x8a6b4a, x, 0.2 + y, z, 0); r.rotation.z = Math.cos(u * Math.PI) * -0.35;
    }
    for (const x of [-0.66, 0.66]) cyl(0.08, 0.1, 0.12, 0x9aa3ad, x, 0.06, 0.24, 8);
  } else if (id === "cafe_site") {
    box(1.0, 0.05, 0.8, 0xbfb2a0, 0, 0.025, 0); // 地基
    for (const [x, z] of [[-0.45, -0.35], [0.45, -0.35], [-0.45, 0.35], [0.45, 0.35]]) box(0.05, 0.6, 0.05, 0xd8b27a, x, 0.35, z, 0.01);
    box(0.95, 0.05, 0.05, 0xd8b27a, 0, 0.63, -0.35, 0.01); box(0.95, 0.05, 0.05, 0xd8b27a, 0, 0.63, 0.35, 0.01);
    for (let i = 0; i < 4; i++) box(0.5, 0.04, 0.12, i % 2 ? 0xd8b27a : 0xc49a5e, 0.62, 0.04 + i * 0.045, 0.45 - (i % 2) * 0.02, 0.01); // 木板堆
    for (const x of [-0.62, -0.42]) { const c = mk(new THREE.ConeGeometry(0.06, 0.18, 10), 0xff8a3d); c.position.set(x, 0.09, 0.5); root.add(c); }
    box(0.3, 0.2, 0.02, 0xfff2c2, -0.55, 0.32, -0.42).rotation.y = 0.3; // 告示牌
  } else if (id === "cafe") {
    box(1.0, 0.55, 0.75, 0xfff4e0, 0, 0.3, -0.05);
    box(1.04, 0.06, 0.79, 0x9c6a3f, 0, 0.03, -0.05);
    roof4(0.74, 0.32, 0xff9f80, 0.74).scale.set(1, 1, 0.8);
    // 条纹遮阳篷
    for (let i = 0; i < 8; i++) { const a = box(0.13, 0.03, 0.26, i % 2 ? 0xffffff : 0xff8fab, -0.455 + i * 0.13, 0.5, 0.42, 0.008); a.rotation.x = 0.45; }
    box(0.5, 0.26, 0.02, 0xbfe8ff, -0.15, 0.3, 0.33, 0.01); // 橱窗
    box(0.18, 0.34, 0.02, 0x9c6a3f, 0.32, 0.2, 0.33, 0.01); // 门
    const cup = mk(new THREE.CylinderGeometry(0.07, 0.055, 0.1, 12), 0xffffff, 0.01); cup.position.set(0, 0.72, 0.36); root.add(cup);
    const coffee = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.01, 12), toon(0x7a4f2a)); coffee.position.set(0, 0.77, 0.36); root.add(coffee);
    // 门口两张小桌 + 伞
    for (const x of [-0.42, 0.5]) {
      cyl(0.11, 0.11, 0.025, 0xffffff, x, 0.2, 0.62, 14, 0.01); cyl(0.015, 0.015, 0.2, 0x6b6b6b, x, 0.1, 0.62, 6, 0);
      cyl(0.008, 0.008, 0.45, 0x6b6b6b, x, 0.3, 0.62, 6, 0);
      const um = mk(new THREE.ConeGeometry(0.2, 0.1, 8), x < 0 ? 0x8fd3ff : 0xffd166, 0.01); um.position.set(x, 0.55, 0.62); root.add(um);
      for (const dx of [-0.16, 0.16]) cyl(0.05, 0.05, 0.12, 0xd9a066, x + dx, 0.06, 0.62, 10, 0.008);
    }
    const lamp = new THREE.PointLight(0xffd59a, 0, 2.2); lamp.position.set(0, 0.4, 0.6); lamp.userData.night = true; root.add(lamp);
  }
  if (id === "lighthouse") root.scale.setScalar(1.3);
  return { root };
}
