// v41 Blender 做的模型（树、松树、灌木、石头；v44 加小木屋、码头；v47 加花草）：顶点色 = 底色 × 烘焙的环境光遮蔽（缝隙、树冠底下提前算好的暗部）。
// 生成脚本在 tools/blender/（assets.py、house.py）。启动时先加载（共约 0.7 MB），失败就退回代码拼的模型。
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const NAMES = ["tree_a", "tree_b", "tree_c", "tree_peach", "peach_trunk", "pine", "bush_a", "bush_b", "rock_a", "rock_b", "rock_c", "mn_cabin", "dock", "fl_petal", "fl_heart", "fl_bud", "fl_stem", "tu_cup", "tu_stem", "tu_leaf", "grass_tuft", "rk_a", "rk_b", "rk_c", "sk2_azalea", "pebble_a", "pebble_b", "pebble_c", "bin_body", "bin_lid", "wishboard", "ws_sign", "m_jar", "m_smoker", "m_jam", "m_hive", "stump", "mush_red", "mush_orange", "step_stone", "bed"];
// v60 三座外岛自己的模型（tools/blender/isles.py）：去那座岛的时候才下载。
// rk_* / lv_* 是"石头形状"：顶点色只是烘焙的 AO，岛上代码照旧上色再乘 AO
export const ISLE_EXTRA = {
  sakura: ["sk3_shrine", "rk_a", "rk_b", "rk_c", "sk_pine", "sk_toro", "sk2_komainu", "sk2_azalea", "sk3_tree"],
  snow: ["rk_a", "rk_b", "rk_c", "sn_bush", "sn3_lodge", "sn2_crate", "sn2_dala", "sn3_fir", "sn2_igloo", "sn2_ledge", "sn2_market", "sn2_rock", "sn2_roof_hut", "sn2_roof_shop", "sn2_step", "sn2_tomte"],
  volcano: ["rk_a", "rk_b", "rk_c", "lv_a", "lv_b", "lv_c", "vo_torch", "vo3_bar", "vo3_fronds", "vo2_bridge", "vo2_columns", "vo2_deck", "vo2_fern", "vo2_grill", "vo2_hibiscus", "vo2_log", "vo2_monstera", "vo2_museum", "vo2_palm", "vo2_rock_a", "vo2_rock_b", "vo2_rock_c"],
};
export function loadIsleModels(v = "") { return loadModels(NAMES, v); }
// Keep UVs, the embedded atlas and the paper material separate from the color-only batches.
async function loadTexturedModel(loader, url) {
  const { scene } = await loader.loadAsync(url);
  const parts = [];
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const map = o.material.map;
    if (!map || !o.geometry.attributes.uv) throw new Error("Missing texture in " + url);
    map.anisotropy = 4;
    o.updateWorldMatrix(true, false);
    parts.push({ geometry: o.geometry, matrix: o.matrixWorld.clone(), map, paper: o.material.name === "paper" });
  });
  if (!parts.length) throw new Error("Empty model " + url);
  return parts;
}

export async function loadModels(names, v = "") {
  const L = new GLTFLoader(), out = {};
  await Promise.all(names.map(async (n) => {
    if (n === "woodland") {
      const { scene } = await L.loadAsync(`models/${n}.glb${v}`);
      out[n] = Object.fromEntries(scene.children.map(o => [o.name, o]));
      return;
    }
    if (n === "vo3_fronds" || n === "vo3_bar") {
      try {
        const map = await new THREE.TextureLoader().loadAsync(`models/${n}.webp${v}`);
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 4;
        out[n] = map;
      } catch { /* Volcano uses solid geometry when an atlas is unavailable. */ }
      return;
    }
    if (n === "sk3_shrine" || n === "sn3_lodge") {
      try { out[n] = await loadTexturedModel(L, `models/${n}.glb${v}`); }
      catch (e) { console.warn("Using procedural " + n, e); }
      return;
    }
    if (n === "sk3_tree" || n === "sn3_fir") {
      try {
        const atlas = await new THREE.TextureLoader().loadAsync(`models/${n}.webp${v}`);
        atlas.colorSpace = THREE.SRGBColorSpace;
        out[n] = atlas;
      } catch {
        if (n === "sn3_fir") return;
        // Pay for the old meshes only when the cutout atlas fails to decode or load.
        Object.assign(out, await loadModels(["sk2_bloom", "sk2_crown", "sk2_bough", "sk2_trunk"], v));
      }
      return;
    }
    if (n === "mn_cabin") {
      try {
        const gltf = await L.loadAsync(`models/mn_cabin_painted.glb${v}`);
        const mesh = gltf.scene.getObjectByProperty("isMesh", true);
        if (!mesh?.material.map || !mesh.geometry.attributes.uv) throw Error("Missing cottage atlas");
        mesh.updateWorldMatrix(true, false);
        const geo = mesh.geometry;
        for (const k of ["position", "normal"]) {
          const a = geo.attributes[k], f = new THREE.Float32BufferAttribute(new Float32Array(a.count * 3), 3);
          for (let i = 0; i < a.count; i++) f.setXYZ(i, a.getX(i), a.getY(i), a.getZ(i));
          geo.setAttribute(k, f);
        }
        geo.applyMatrix4(mesh.matrixWorld);
        geo.computeBoundingSphere();
        mesh.material.map.anisotropy = 4;
        geo.userData.atlas = mesh.material.map;
        out.cabin = geo;
        return;
      } catch (err) { console.warn("Using vertex colour cottage", err); }
    }
    const g = await L.loadAsync(`models/${n}.glb${v}`);
    let geo = null;
    g.scene.traverse((o) => { if (o.isMesh && !geo) { o.updateWorldMatrix(true, false); geo = o.geometry.clone(); geo.userData.m = o.matrixWorld.clone(); } });
    if (!geo) throw new Error("no mesh in " + n);
    for (const k of Object.keys(geo.attributes)) if (!["position", "normal", "color"].includes(k)) geo.deleteAttribute(k);
    // v44 小屋 / 码头是量化过的（位置 int16、法线 int8、顶点色 uint16，KHR_mesh_quantization）；
    // 一律先展开成 3 通道浮点再烘进世界矩阵（合批时顶点色直接和材质色相乘）
    for (const k of ["position", "normal", "color"]) {
      const c = geo.attributes[k]; if (!c) continue;
      if ((n === "boat" || n.startsWith("revive_") || n.startsWith("toys/")) && k === "color") {
        const ids = Uint8Array.from({ length: c.count }, (_, i) => Math.round(c.getW(i) * 255));
        geo.setAttribute("_part", new THREE.BufferAttribute(ids, 1));
      }
      const a = new Float32Array(c.count * 3);
      for (let i = 0; i < c.count; i++) { a[i * 3] = c.getX(i); a[i * 3 + 1] = c.getY(i); a[i * 3 + 2] = c.getZ(i); }
      geo.setAttribute(k, new THREE.BufferAttribute(a, 3));
    }
    geo.applyMatrix4(geo.userData.m); delete geo.userData.m;
    if (geo.attributes.normal) geo.attributes.normal.needsUpdate = true;
    geo.computeBoundingSphere();
    // Keep the existing cabin material classifier and model API.
    out[n === "mn_cabin" ? "cabin" : n] = geo;
  }));
  return out;
}
