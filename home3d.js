import { HOME } from "./scale3d.js?v=99";
// 高台上的小木屋（视觉中心）+ 从草地爬上去的小木梯 + 踏脚石小路，还有一个通用的"灯光晕"小精灵。
// 全部程序生成；不动的部分交给 batch3d 合批，窗户 / 烟囱的烟 / 光晕标了 dynamic。
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { CLASSIC, paint, surfMaterial, tagSurf, SURF } from "./look3d.js?v=99";
import { ISLE_K as K } from "./island3d.js?v=99";

export { HOME }; // 小木屋中心（高台上），门朝镜头（+z）
export const LADDER = { x: -0.3 * K }; // 木梯所在的 x（z 运行时沿着崖壁找）
// 踏脚石：家（小伙伴站的地方）→ 木梯脚
export const STONE_PATH = [[0.35, 0.75], [0.12, -0.35], [0.15, -1.45], [-0.15, -2.45], [-0.3, -2.71]].map(([x, z]) => [x * K, z * K]);

// 季节（按看的人本地月份；?season=spring|summer|autumn|winter 可以强制，调试用）
export function season(d = new Date()) {
  const q = new URLSearchParams(location.search).get("season");
  if (q && ["spring", "summer", "autumn", "winter"].includes(q)) return q;
  const m = d.getMonth() + 1;
  return m >= 3 && m <= 5 ? "spring" : m >= 6 && m <= 8 ? "summer" : m >= 9 && m <= 11 ? "autumn" : "winter";
}

// 暖色光晕（夜里给灯、窗户用）：一张径向渐变贴图 + 叠加混合，不用真的点光源
let glowTexCache = null;
function glowTex() {
  if (glowTexCache) return glowTexCache;
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  glowTexCache = new THREE.CanvasTexture(c);
  return glowTexCache;
}
export function glowSprite(color = 0xffc870, size = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  s.scale.setScalar(size);
  s.raycast = () => {};
  s.userData.dynamic = true;
  s.userData.noShadow = true;
  return s;
}

export function buildHome({ toon, outlined, heightAt, tag, models = null }) {
  const mk = (geo, color, line = 0.025, extra) => outlined(new THREE.Mesh(geo, toon(color, extra)), line);
  const root = new THREE.Group();
  const y0 = heightAt(HOME.x, HOME.z);

  /* ---------------- 小木屋 */
  const house = new THREE.Group();
  const detailed = !!models?.cabin;
  const width = detailed ? HOME.width : 1;
  const W = 1.0, D = 0.82, H = 0.72;
  const base = mk(new THREE.BoxGeometry(W + 0.14, 0.12, D + 0.14), 0xcbb9a5, 0.025);
  base.position.y = 0.06;
  const walls = mk(new THREE.BoxGeometry(W, H, D), 0xfff0da, 0.03);
  walls.position.y = 0.12 + H / 2;
  house.add(base, walls);
  // 木头角柱 + 腰线
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const p = mk(new THREE.BoxGeometry(0.08, H + 0.02, 0.08), 0xb07e52, 0.015);
    p.position.set(sx * (W / 2), 0.12 + H / 2, sz * (D / 2));
    house.add(p);
  }
  const belt = mk(new THREE.BoxGeometry(W + 0.04, 0.05, D + 0.04), 0xc8915f, 0.012);
  belt.position.y = 0.12 + H * 0.42;
  house.add(belt);
  // 屋顶：三棱柱（坡顶），四边都出檐
  const roofR = 0.66;
  const roofGeo = new THREE.CylinderGeometry(roofR, roofR, W + 0.26, 3, 1);
  roofGeo.rotateZ(Math.PI / 2); // 三棱柱横过来（轴沿 x）
  roofGeo.rotateX(-Math.PI / 2); // 再转到棱朝上、底边水平
  roofGeo.scale(1, 0.62, 1);
  const roof = mk(roofGeo, 0xee7d84, 0.035);
  roof.position.y = 0.12 + H + roofR * 0.62 * 0.5 - 0.02;
  house.add(roof);
  // 屋脊一条深色木条
  const ridge = mk(new THREE.BoxGeometry(W + 0.32, 0.06, 0.08), 0xc75d68, 0.012);
  ridge.position.y = roof.position.y + roofR * 0.62 - 0.03;
  house.add(ridge);
  // 烟囱
  const chim = mk(new THREE.BoxGeometry(0.15, 0.36, 0.15), 0xc8765a, 0.02);
  chim.position.set(0.28, roof.position.y + 0.22, -0.12);
  const chimTop = mk(new THREE.BoxGeometry(0.2, 0.05, 0.2), 0xa95f48, 0.012);
  chimTop.position.set(0.28, chim.position.y + 0.2, -0.12);
  house.add(chim, chimTop);
  // 门 + 门把手 + 小雨棚
  const door = mk(new THREE.BoxGeometry(0.32, 0.46, 0.04), 0x9a6a43, 0.015);
  door.position.set(-0.18, 0.12 + 0.23, D / 2 + 0.01);
  const arch = mk(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 18), 0x9a6a43, 0.012);
  arch.rotation.x = Math.PI / 2;
  arch.position.set(-0.18, 0.12 + 0.46, D / 2 + 0.01);
  const knob = mk(new THREE.SphereGeometry(0.022, 8, 6), 0xffd36b, 0.006);
  knob.position.set(-0.09, 0.32, D / 2 + 0.04);
  const awning = mk(new THREE.BoxGeometry(0.42, 0.04, 0.2), 0xee7d84, 0.012);
  awning.position.set(-0.18, 0.12 + 0.65, D / 2 + 0.09);
  awning.rotation.x = 0.35;
  house.add(door, arch, knob, awning);
  // 小心形门牌
  const heartShape = new THREE.Shape();
  heartShape.moveTo(0, -0.05);
  heartShape.bezierCurveTo(-0.07, -0.0, -0.07, 0.05, -0.035, 0.055);
  heartShape.bezierCurveTo(-0.012, 0.058, 0, 0.04, 0, 0.03);
  heartShape.bezierCurveTo(0, 0.04, 0.012, 0.058, 0.035, 0.055);
  heartShape.bezierCurveTo(0.07, 0.05, 0.07, 0.0, 0, -0.05);
  const heart = mk(new THREE.ExtrudeGeometry(heartShape, { depth: 0.02, bevelEnabled: false }), 0xff6b8b, 0.008);
  heart.position.set(-0.18, 0.56, D / 2 + 0.035);
  heart.scale.setScalar(0.9);
  house.add(heart);
  // 窗户：白天是淡蓝玻璃，晚上亮暖黄灯（发光 + 光晕）
  const winMat = new THREE.MeshToonMaterial({ color: 0xffbf67, gradientMap: toon(0xffffff).gradientMap, emissive: 0xffc35a, emissiveIntensity: 0 });
  paint?.glaze(winMat);
  const windows = [], winStatic = [], panes = [];
  const addWindow = (x, y, z, ry) => {
    const g = new THREE.Group();
    const frame = mk(new THREE.BoxGeometry(0.24, 0.24, 0.035), 0xffffff, 0.012);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.04), winMat);
    const barV = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.18, 0.045), toon(0xffffff));
    const barH = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.045), toon(0xffffff));
    panes.push(glass);
    if (detailed) glass.scale.x = ry ? 1 : width;
    g.add(frame, glass, barV, barH);
    winStatic.push(frame, barV, barH);
    g.position.set(x, y, z);
    g.rotation.y = ry;
    // 窗台花箱
    const box = mk(new THREE.BoxGeometry(0.26, 0.06, 0.07), 0xb07e52, 0.01);
    box.position.set(0, -0.15, 0.04);
    g.add(box); winStatic.push(box);
    [0xff8fab, 0xffd166, 0xc3a6ff].forEach((c, i) => {
      const f = mk(new THREE.SphereGeometry(0.03, 8, 6), c, 0.006);
      f.position.set(-0.07 + i * 0.07, -0.1, 0.05);
      g.add(f); winStatic.push(f);
    });
    const glow = glowSprite(0xffc35a, 0.75);
    glow.position.set(0, 0, 0.12);
    g.add(glow);
    windows.push(glow);
    house.add(g);
  };
  addWindow(0.22 * width, 0.12 + 0.36, D / 2 + 0.01, 0);
  addWindow((W / 2 + 0.01) * width, 0.12 + 0.36, 0.05, Math.PI / 2);
  addWindow(-(W / 2 + 0.01) * width, 0.12 + 0.36, 0.05, -Math.PI / 2);
  // 门口：小地垫、门边的小灯笼
  const mat = mk(new THREE.BoxGeometry(0.3, 0.015, 0.16), 0xe6a96b, 0.006);
  mat.position.set(-0.18, 0.13, D / 2 + 0.16);
  house.add(mat);
  const lanternPole = mk(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 6), 0x7a5a3e, 0.006);
  lanternPole.position.set(-0.47, 0.37, D / 2 + 0.2);
  const lanternBulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshBasicMaterial({ color: 0xf3eee0 }));
  lanternBulb.position.set(-0.47, 0.64, D / 2 + 0.2);
  lanternBulb.userData.dynamic = true;
  const lanternGlow = glowSprite(0xffc870, 0.9);
  lanternGlow.position.copy(lanternBulb.position);
  house.add(lanternPole, lanternBulb, lanternGlow);

  // v44：Blender 做的小木屋（瓦片屋顶、木框架、砖烟囱、木板门、花箱，暗部烘焙在顶点色里）替换上面拼的静态部分；
  // 玻璃（夜里亮）、光晕、灯泡还是这里的
  if (models && models.cabin) {
    for (const o of [...house.children]) if (!o.isGroup && o !== lanternBulb && o !== lanternGlow) house.remove(o);
    for (const o of winStatic) o.parent.remove(o);
    // The cabin classifier handles masonry and timbers. Mark the green
    // planter foliage separately, leaving the teal shutters and blooms plain.
    const { color, surf } = models.cabin.attributes;
    if (surf && !models.cabin.userData.atlas) for (let i = 0; i < color.count; i++) {
      if (color.getY(i) > color.getX(i) * 1.15 && color.getY(i) > color.getZ(i) * 1.45) surf.setX(i, SURF.leaf);
    }
    const map = models.cabin.userData.atlas;
    const mat = toon(0xffffff, map ? { map, vertexColors: !!surf } : { vertexColors: true });
    if (map && surf) surfMaterial(mat);
    const m = new THREE.Mesh(models.cabin, mat);
    m.name = map ? "mn_cabin_painted" : "mn_cabin";
    m.castShadow = m.receiveShadow = true;
    house.add(m);
    chimTop.position.y = 1.556;
    lanternBulb.position.set(-0.388 * width, 0.49, map ? 0.703 : 0.61);
    lanternBulb.scale.setScalar(0.97);
    lanternGlow.position.copy(lanternBulb.position);
    lanternGlow.position.z += 0.05;
    const attic = new THREE.Mesh(new THREE.CircleGeometry(0.082, 20), winMat);
    panes.push(attic);
    if (map) panes.push(lanternBulb);
    attic.position.set(-0.18 * width, 1.046, 0.658);
    attic.scale.x = width;
    house.add(attic);
  }
  // All four panes share the same night level and one draw.
  const paneGeo = panes.map(pane => {
    pane.parent.updateMatrix();
    pane.updateMatrix();
    const local = pane.parent === house ? pane.matrix : pane.parent.matrix.clone().multiply(pane.matrix);
    pane.removeFromParent();
    return pane.geometry.applyMatrix4(local);
  });
  const glass = new THREE.Mesh(mergeGeometries(paneGeo), winMat);
  glass.userData.dynamic = true;
  house.add(glass);

  // v71：门口真的有一盏灯，夜里把门、台阶和前面的草照暖
  const porch = CLASSIC ? null : new THREE.PointLight(0xff9a45, 0, 4.2, 1.5);
  if (porch) {
    if (paint) porch.position.set(-0.42, 0.562, 0.837);
    else porch.position.set(-0.3, 0.75, D / 2 + 0.55);
    house.add(porch);
  }
  house.position.set(HOME.x, y0 - 0.02, HOME.z);
  house.rotation.y = HOME.rotY;
  house.scale.setScalar(HOME.s);
  root.add(tag ? tag(house, "house") : house);

  // 烟囱的烟：几团白球慢慢往上飘、变大、变淡
  const smokeMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false });
  const smoke = Array.from({ length: 4 }, (_, i) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), smokeMat.clone());
    s.userData = { p: i / 4, dynamic: true };
    s.raycast = () => {};
    root.add(s);
    return s;
  });
  const painted = models?.cabin?.userData.atlas;
  const chimWorld = new THREE.Vector3((painted ? 0.354 : 0.28) * width, chimTop.position.y + 0.04, painted ? 0.193 : -0.12).multiplyScalar(HOME.s).applyAxisAngle(new THREE.Vector3(0, 1, 0), HOME.rotY).add(house.position);

  // A timber stair follows the same climb corridor as the old ladder.
  // The nav ramp runs through the centres of the treads.
  const zTop = -3.77 * K, run = 1.64, zBot = zTop + run;
  const topY = heightAt(LADDER.x, zTop), steps = 10;
  const ladder = new THREE.Group();
  ladder.position.set(LADDER.x, 0, zBot);
  const planks = [];
  const timber = (w, h, d, x, y, z, color, tilt = 0, tread = false) => {
    const g = new THREE.BoxGeometry(w, h, d);
    const c = new THREE.Color(color), col = new Float32Array(3 * g.attributes.position.count);
    for (let i = 0; i < col.length; i += 3) c.toArray(col, i);
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    paint?.board(g, planks.length, tread);
    planks.push(g.rotateX(tilt).translate(x, y, z));
  };
  for (let i = 0; i < steps; i++) {
    const z = -(i + 0.5) * run / steps, y = (i + 1) * topY / steps;
    timber(0.98, 0.075, run / steps + 0.035, 0, y - 0.038, z, i % 2 ? 0xd69759 : 0xe0a76b, 0, true);
    timber(0.82, topY / steps, 0.055, 0, y - topY / steps / 2 - 0.04, z + 0.045, 0x996042);
  }
  for (const x of [-0.47, 0.47]) {
    for (const f of [0, 1/3, 2/3, 1]) {
      const z = -f * run, y = f * topY;
      timber(0.085, 0.69, 0.085, x, y + 0.2, z, 0x955235);
      timber(0.11, 0.05, 0.11, x, y + 0.55, z, 0xffc36b);
    }
    for (const y of [0, 0.43]) {
      timber(0.088, y ? 0.075 : 0.19, Math.hypot(run, topY) + 0.09,
        x, topY / 2 + y, -run / 2, y ? 0xd88c51 : 0x85442b, Math.atan2(topY, run));
    }
  }
  const stair = new THREE.Mesh(paint ? mergeGeometries(planks) : tagSurf("ladder_stair", mergeGeometries(planks)), toon(0xffffff, { vertexColors: true }));
  stair.castShadow = stair.receiveShadow = true;
  ladder.add(stair);
  root.add(ladder);

  /* ---------------- 踏脚石：家 → 木梯脚；还有高台上 木梯顶 → 门口 */
  const stones = [];
  const stoneCols = [0xe9dfd2, 0xddd2c4, 0xf0e8dc];
  const stoneMat = stoneCols.map((c) => toon(c, { vertexColors: true }));
  let si = 0;
  const lay = (pts, yOf, every = 0.36) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / every));
      for (let k = i === 0 ? 1 : 0; k < n; k++) {
        const t = k / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
        const ox = -(bz - az) / L, oz = (bx - ax) / L, side = si % 2 ? 1 : -1;
        const r = (z < -5 ? 0.182 : 0.156) + ((si * 37) % 10) / 160;
        let st;
        if (models && models.step_stone) { st = new THREE.Mesh(models.step_stone, stoneMat[si % 3]); st.scale.set(r, 0.1, r * 0.8); }
        else { st = mk(new THREE.CylinderGeometry(r, r * 1.06, 0.05, 12), stoneCols[si % 3], 0.012); st.scale.z = 0.8; }
        st.position.set(x + ox * side * 0.06, yOf(x, z) + 0.012, z + oz * side * 0.06);
        st.rotation.y = si * 1.3;
        st.receiveShadow = true;
        root.add(st);
        if (paint) stones.push(st);
        si++;
      }
    }
  };
  lay(STONE_PATH, heightAt, 0.33);
  const doorWorld = new THREE.Vector3(-0.18 * width, 0, 0.89).multiplyScalar(HOME.s).applyAxisAngle(new THREE.Vector3(0, 1, 0), HOME.rotY).add(house.position);
  lay([[LADDER.x, zTop - 0.05], [(LADDER.x + doorWorld.x) / 2, (zTop + doorWorld.z) / 2 - 0.05], [doorWorld.x, doorWorld.z]], (x, z) => heightAt(x, z), 0.3);

  // Keep both the path and the farm approach open. All garden parts share one mesh.
  const garden = [];
  function plant(geo, x, y, z, tint) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const c = new THREE.Color(tint), a = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < a.length; i += 3) c.toArray(a, i);
    g.setAttribute("color", new THREE.BufferAttribute(a, 3));
    paint?.garden(g, geo.type, garden.length);
    garden.push(g.translate(x, heightAt(x, z) + y, z));
  }
  for (const [x, z, count] of [[-3.92, -5.94, 7], [-2.048, -6.947, 2], [-0.534, -6.755, 4]]) {
    const length = (count - 1) * 0.133;
    for (const y of [0.1, 0.24]) plant(new THREE.BoxGeometry(length + 0.12, 0.046, 0.035), x + length/2, y, z, 0xb77443);
    for (let i = 0; i < count; i++) {
      const px = x + i * 0.133;
      plant(new THREE.BoxGeometry(0.092, 0.33, 0.042), px, 0.15, z + 0.03, 0xffda9a);
      plant(new THREE.ConeGeometry(0.065, 0.074, 4).rotateY(Math.PI/4).scale(1,1,0.46), px, 0.35, z + 0.03, 0xffedc9);
    }
    for (let i = 0; i < count + 1; i++) {
      const px = x + i * length/count, pz = z + 0.158 + 0.061 * Math.cos(4*i);
      const r = 0.125 + 0.048 * Math.cos(i*3);
      plant(new THREE.SphereGeometry(r, 9, 6), px, r*.65, pz, [0x499b58,0x418742,0x72ba54][i%3]);
      for (let j = 0; j < 3; j++) {
        const a = i * 3.3 + j * 2.09;
        const cx = px + Math.cos(a)*r*.66, cy = 1.38*r, cz = pz + Math.sin(a)*r*.6;
        for (let k = 0; k < 5; k++) {
          const b = k * 1.257;
          plant(new THREE.IcosahedronGeometry(0.034), cx+Math.cos(b)*.039, cy+Math.sin(b)*.03, cz-Math.sin(b)*.023, [0xff677b,0xffecbf,0xffad44,0xff8eae][(i+j)%4]);
        }
        plant(new THREE.IcosahedronGeometry(.027), cx, cy+.017, cz+.018, 0xffd238);
      }
    }
  }
  const border = new THREE.Mesh(mergeGeometries(garden), toon(0xffffff, {vertexColors:true}));
  border.castShadow = border.receiveShadow = true;
  root.add(border);

  /* ---------------- 每帧：烟、夜灯 */
  let lit = 0, want = 0;
  function update(t, dt) {
    smoke.forEach((s) => {
      const p = (t * 0.18 + s.userData.p) % 1;
      s.position.set(chimWorld.x + Math.sin(t * 0.7 + s.userData.p * 6) * 0.06 + p * 0.15, chimWorld.y + p * 0.9, chimWorld.z - p * 0.05);
      s.scale.setScalar(0.6 + p * 1.6);
      s.material.opacity = Math.sin(p * Math.PI) * 0.55;
    });
    lit += (want - lit) * Math.min(1, dt * 2);
    if (paint) paint.windowLight.value = lit;
    winMat.emissiveIntensity = lit * 1.2;
    winMat.color.setHex(lit > 0.5 ? 0xffe2a0 : 0xffbf67);
    for (const g of windows) g.material.opacity = lit * 0.75;
    lanternGlow.material.opacity = lit * 0.85;
    if (porch) porch.intensity = lit * (paint ? 1.195 : 2.55);
    lanternBulb.material.color.setHex(lit > 0.5 ? 0xffe08a : 0xf3eee0);
  }
  // 地图 / 走路要避开的范围
  return { root, roofSupports: { house, ladder, run, topY }, stones, update, setNight(k) { want = k; }, door: doorWorld, ladder: { x: LADDER.x, zBot, zTop, half: 0.32 } };
}
