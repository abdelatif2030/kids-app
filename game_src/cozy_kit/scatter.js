// Shared scenery helpers: a steady pseudo-random number, grouped instancing, and a real-looking date palm.
import * as THREE from 'three';

export const rnd = (a, b) => { const n = Math.sin(a * 91.3 + b * 47.9) * 43758.5453; return n - Math.floor(n); };
const CELL = 260;

/** Instances grouped by ground cell, so far and unseen groups cost nothing. items: [x, y, z, sx, sy, sz, ry, shade] */
export function scatter(scene, geo, mat, items, cells, shadow) {
  const groups = new Map();
  for (const it of items) {
    const k = `${Math.floor(it[0] / CELL)},${Math.floor(it[2] / CELL)}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(it);
  }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  for (const list of groups.values()) {
    const mesh = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach(([x, y, z, sx, sy, sz, ry, shade], i) => {
      q.setFromAxisAngle(up, ry);
      m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, c.setScalar(shade ?? 1));
    });
    mesh.computeBoundingSphere();
    mesh.castShadow = !!shadow;
    mesh.receiveShadow = true;
    mesh.userData.keep = true;
    scene.add(mesh);
    cells.push(mesh);
  }
}

export function palmGeometry(lite) {
  const trunk = new THREE.CylinderGeometry(0.16, 0.3, 6, lite ? 6 : 9, 8);
  const p = trunk.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) + 3;
    const ring = Math.round(y / 0.75) % 2 ? 1.12 : 0.94;
    p.setXYZ(i, p.getX(i) * ring + Math.sin(y * 0.35) * 0.35, y, p.getZ(i) * ring);
  }
  trunk.computeVertexNormals();
  // fronds: a tapered, drooping, ragged blade
  const fronds = [];
  for (let f = 0; f < 9; f++) {
    const g = new THREE.PlaneGeometry(1, 3.4, 4, lite ? 6 : 12);
    const q = g.attributes.position;
    for (let i = 0; i < q.count; i++) {
      const t = q.getY(i) / 3.4 + 0.5;
      const x = q.getX(i);
      const rag = Math.abs(x) > 0.4 && Math.round(t * 12) % 2 ? 0.45 : 1;
      q.setXYZ(i, x * (1.15 - t) * rag, Math.sin(t * 2.3) * 1.1 - t * t * 1.5 - Math.abs(x) * 0.35, t * 3.4);
    }
    g.computeVertexNormals();
    g.rotateY((f / 9) * Math.PI * 2);
    g.translate(Math.sin(6 * 0.35) * 0.35, 6, 0);
    fronds.push(g);
  }
  return { trunk, fronds };
}

export function merge(list) {
  let nv = 0, ni = 0;
  for (const g of list) { nv += g.attributes.position.count; ni += g.index.count; }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), I = new Uint32Array(ni);
  let v = 0, k = 0;
  for (const g of list) {
    P.set(g.attributes.position.array, v * 3);
    N.set(g.attributes.normal.array, v * 3);
    for (let i = 0; i < g.index.count; i++) I[k++] = g.index.getX(i) + v;
    v += g.attributes.position.count;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(P, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  out.setIndex(new THREE.BufferAttribute(I, 1));
  return out;
}

/** Hides the groups that the fog would swallow anyway. */
export function cullCells(cells, camera, reach) {
  for (const m of cells) {
    const s = m.boundingSphere || m.geometry.boundingSphere;
    const c = m.isInstancedMesh ? s.center : m.position;
    m.visible = Math.hypot(c.x - camera.position.x, c.z - camera.position.z) - (s ? s.radius : 40) < reach;
  }
}
