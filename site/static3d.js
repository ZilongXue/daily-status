// Static opaque batches. One vertex buffer and one draw per pass, with
// separate index ranges for the camera and the directional light.
import * as THREE from "three";

// Sort triangles into half-unit strips once. The phone camera usually crops
// both sides of the island. Draw the contiguous span of intersecting strips.
// Bound whole triangles, including those crossing a seam.
export function cullStrips(mesh) {
  const g = mesh.geometry, p = g.attributes.position, idx = g.index.array;
  const count = Math.min(idx.length, g.drawRange.count);
  const columns = new Map(), keys = new Int32Array(count / 3);
  const a = new THREE.Vector3(), b = a.clone(), c = a.clone();
  for (let i = 0; i < count; i += 3) {
    a.fromBufferAttribute(p, idx[i]);
    b.fromBufferAttribute(p, idx[i + 1]);
    c.fromBufferAttribute(p, idx[i + 2]);
    const key = Math.floor((a.x + b.x + c.x) * 2 / 3);
    keys[i / 3] = key;
    if (!columns.has(key)) columns.set(key, { size: 0, box: new THREE.Box3() });
    const col = columns.get(key);
    col.box.expandByPoint(a).expandByPoint(b).expandByPoint(c);
    col.size += 3;
  }
  let offset = 0;
  const spans = [...columns.keys()].sort((a, b) => a - b).map(key => {
    const col = columns.get(key);
    col.start = col.end = offset;
    offset += col.size;
    return col;
  });
  const order = new idx.constructor(count);
  for (let i = 0; i < count; i += 3) {
    const col = columns.get(keys[i / 3]);
    order[col.end++] = idx[i];
    order[col.end++] = idx[i + 1];
    order[col.end++] = idx[i + 2];
  }
  idx.set(order);
  const frustum = new THREE.Frustum(), matrix = new THREE.Matrix4();
  mesh.onBeforeRender = (renderer, scene, camera) => {
    matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(mesh.matrixWorld);
    frustum.setFromProjectionMatrix(matrix);
    let first = count, last = 0;
    for (const span of spans) if (frustum.intersectsBox(span.box)) {
      first = Math.min(first, span.start);
      last = span.end;
    }
    g.setDrawRange(first, Math.max(0, last - first));
  };
  mesh.onAfterRender = () => g.setDrawRange(0, count); // full surface for picking
}

// Only for unrotated meshes with a fixed sun. Three's PCF depth pass draws
// back faces. Group them by projected area for the three shadow resolutions.
export function staticShadow(mesh, sun, minArea) {
  const g = mesh.geometry, p = g.attributes.position, idx = g.index?.array;
  const count = idx ? idx.length : p.count;
  const light = new THREE.Vector3(...sun).normalize();
  const a = new THREE.Vector3(), b = a.clone(), c = a.clone();
  const bins = [[], [], []];
  for (let i = 0; i < count; i += 3) {
    const x = idx ? idx[i] : i, y = idx ? idx[i + 1] : i + 1, z = idx ? idx[i + 2] : i + 2;
    a.fromBufferAttribute(p, x);
    b.fromBufferAttribute(p, y).sub(a);
    c.fromBufferAttribute(p, z).sub(a);
    const area = -0.5 * b.cross(c).dot(light);
    if (area > minArea) bins[area < 0.00075 ? 2 : area < 0.0016 ? 1 : 0].push(x, y, z);
  }
  const Index = p.count > 65535 ? Uint32Array : Uint16Array;
  const order = new Index(count + bins[0].length + bins[1].length + bins[2].length);
  if (idx) order.set(idx);
  else for (let i = 0; i < count; i++) order[i] = i;
  let end = count;
  const lengths = bins.map(bin => {
    order.set(bin, end);
    end += bin.length;
    return end - count;
  });
  g.setIndex(new THREE.BufferAttribute(order, 1));
  g.setDrawRange(0, count);
  mesh.onBeforeShadow = renderer => {
    const size = renderer.getRenderTarget().width;
    g.setDrawRange(count, lengths[size >= 2048 ? 2 : size >= 1536 ? 1 : 0]);
  };
  mesh.onAfterShadow = () => g.setDrawRange(0, count);
}
