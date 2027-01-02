// Small painted assemblies. Build in local space, one indexed draw per assembly.
import * as THREE from "three";
import { SURF_OBC } from "./look3d.js?v=99";
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const tau = Math.PI * 2;
export function workshop() {
  const pos = [],
    rgb = [],
    uv = [],
    layer = [],
    idx = [],
    smooth = [];
  function vertex(x, y, z, color, mat, part, shade = 1) {
    pos.push(x, y, z);
    const c = color.isColor ? color : new THREE.Color(color);
    rgb.push(c.r * shade, c.g * shade, c.b * shade);
    layer.push(mat);
    if (mat === 10) uv.push(2 * y, 5 * (x + z), 0, part);
    else uv.push((x + 0.54 * z) * 3, (y + 0.64 * z) * 3, 0, part);
  }
  function add(g, c, m = 0, part = 0) {
    const start = layer.length,
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      vertex(x, y, z, typeof c === "function" ? c(x, y, z) : c, m, part);
    }
    if (g.attributes.normal) smooth.push([start, g.attributes.normal]);
    for (const i of g.index.array) idx.push(start + i);
  }
  function oval(p, r, c, m = 0, n = 8, h = 5, rot = 0, part = 0) {
    const g = new THREE.SphereGeometry(1, n, h).scale(...r);
    g.rotateZ(rot).translate(...p);
    add(g, c, m, part);
  }
  function box(p, size, c, m = 0, part = 0, rot = 0) {
    add(new THREE.BoxGeometry(...size).rotateZ(rot).translate(...p), c, m, part);
  }
  function skin(rows, c, m = 0, part = 0, closed = true, cap = false) {
    const start = layer.length,
      n = rows[0].length;
    rows.forEach((row, j) =>
      row.forEach(([x, y, z, k], i) => {
        vertex(x, y, z, typeof c === "function" ? c(i, j) : c, m, part, k);
        if (m === 22 && !closed) uv[uv.length - 2] = i - 1;
        if (j && (i || closed)) {
          const b = start + j * n + i,
            a = i ? b - 1 : b + n - 1;
          idx.push(a - n, b - n, b, a - n, b, a);
        }
      }),
    );
    if (cap)
      for (let i = 1, last = layer.length - n; i < n - 1; i++)
        idx.push(start, start + i + 1, start + i, last, last + i, last + i + 1);
  }
  function lathe([x, y, z], profile, c, m = 0, n = 10, part = 0) {
    skin(
      profile.map(([h, r, k]) =>
        Array.from({ length: n }, (_, i) => [x + Math.cos((i * tau) / n) * r, y + h, z - Math.sin((i * tau) / n) * r, k]),
      ),
      c,
      m,
      part,
      true,
      true,
    );
  }
  function pipe(path, r, c, m = 0, n = 6, part = 0) {
    const pts = path.map((p) => V(...p));
    let u;
    skin(
      pts.map((p, i) => {
        const t = pts[Math.min(i + 1, pts.length - 1)]
          .clone()
          .sub(pts[Math.max(0, i - 1)])
          .normalize();
        u ??= Math.abs(t.z) < 0.95 ? V(0, 0, 1) : V(1, 0, 0);
        u.addScaledVector(t, -t.dot(u)).normalize();
        const v = t.clone().cross(u),
          s = r[i] ?? r;
        return Array.from({ length: n }, (_, j) =>
          p
            .clone()
            .addScaledVector(u, s * Math.cos((j * tau) / n))
            .addScaledVector(v, s * Math.sin((j * tau) / n))
            .toArray(),
        );
      }),
      c,
      m,
      part,
      true,
      true,
    );
  }
  function build() {
    const g = new THREE.BufferGeometry();
    for (const [key, arr, n] of [
      ["position", pos, 3],
      ["color", rgb, 3],
      ["surf", layer, 1],
      ["paintUV", uv, 4],
    ])
      g.setAttribute(key, new THREE.Float32BufferAttribute(arr, n));
    g.setIndex(idx);
    g.computeVertexNormals();
    for (const [offset, normal] of smooth) g.attributes.normal.array.set(normal.array, 3 * offset);
    return g;
  }
  return {
    add,
    box,
    oval,
    pipe,
    lathe,
    skin,
    build,
    get count() {
      return idx.length;
    },
  };
}

export function painted(toon, name, uniforms, fragment, vertex = "") {
  const m = toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide });
  m.userData.auto = true;
  m.onBeforeCompile = (sh) => {
    SURF_OBC(sh);
    const head =
      "flat varying float piece; varying vec3 localP;\n" +
      Object.keys(uniforms)
        .map((k) => "uniform float " + k + ";\n")
        .join("");
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader =
      head +
      sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\npiece=paintUV.w; localP=position;\n" + vertex);
    sh.fragmentShader = head + sh.fragmentShader.replace("#include <opaque_fragment>", fragment + "\n#include <opaque_fragment>");
  };
  m.customProgramCacheKey = () => name;
  return m;
}
