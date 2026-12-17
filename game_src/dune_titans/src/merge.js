// Draw-call saver: bakes the static scenery (palms, rocks, posts, chevrons, pools ... hundreds of tiny meshes)
// into a few merged meshes, grouped by material and by a coarse ground grid. Same look, far fewer GL calls.
// The grid cells are hidden beyond the fog distance (they would be fog coloured there anyway) and the rest is
// frustum culled by three as usual. Anything animated is skipped: instanced meshes, points, objects with
// userData.keep (or inside a group with it), meshes using a material listed in opts.keepMaterials, renderOrder != 0.
import * as THREE from 'three';

const ATTRS = ['position', 'normal', 'uv', 'color'];

function bake(mesh) {
  const g = mesh.geometry.clone();
  g.applyMatrix4(mesh.matrixWorld);
  if (mesh.matrixWorld.determinant() < 0) { // mirrored: keep the faces facing out
    if (g.index) {
      const a = g.index.array;
      for (let i = 0; i < a.length; i += 3) { const t = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = t; }
    } else {
      for (const n of ATTRS) {
        const at = g.getAttribute(n);
        if (!at) continue;
        const s = at.itemSize;
        const a = at.array;
        for (let i = 0; i < at.count; i += 3) for (let k = 0; k < s; k++) { const t = a[(i + 1) * s + k]; a[(i + 1) * s + k] = a[(i + 2) * s + k]; a[(i + 2) * s + k] = t; }
      }
    }
  }
  return g;
}

function join(geos) {
  const names = ATTRS.filter((n) => geos.every((g) => g.getAttribute(n)));
  let vc = 0;
  let ic = 0;
  for (const g of geos) { vc += g.getAttribute('position').count; ic += g.index ? g.index.count : g.getAttribute('position').count; }
  const out = new THREE.BufferGeometry();
  for (const n of names) out.setAttribute(n, new THREE.BufferAttribute(new Float32Array(vc * geos[0].getAttribute(n).itemSize), geos[0].getAttribute(n).itemSize));
  const idx = new Uint32Array(ic);
  let vo = 0;
  let io = 0;
  for (const g of geos) {
    const n0 = g.getAttribute('position').count;
    for (const n of names) out.getAttribute(n).array.set(g.getAttribute(n).array, vo * out.getAttribute(n).itemSize);
    if (g.index) { const a = g.index.array; for (let i = 0; i < a.length; i++) idx[io++] = a[i] + vo; } else for (let i = 0; i < n0; i++) idx[io++] = vo + i;
    vo += n0;
  }
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  out.computeBoundingSphere();
  out.computeBoundingBox();
  return out;
}

/**
 * Merge the static meshes under `scene`. Returns { cells, update(camera) }.
 * opts: cell (grid size, m), bigR (a mesh whose radius exceeds this is never culled by distance), keepMaterials (Set).
 */
export function mergeStatic(scene, opts = {}) {
  const cell = opts.cell ?? 300;
  const bigR = opts.bigR ?? 45;
  const keepMats = opts.keepMaterials ?? new Set();
  scene.updateMatrixWorld(true);
  const cand = [];
  const walk = (o) => {
    if (o.userData && o.userData.keep) return;
    if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && o.geometry && !Array.isArray(o.material) && o.renderOrder === 0 && !keepMats.has(o.material) && o.visible) cand.push(o);
    for (const c of o.children) walk(c);
  };
  walk(scene);
  const buckets = new Map();
  const sph = new THREE.Sphere();
  for (const m of cand) {
    if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
    sph.copy(m.geometry.boundingSphere).applyMatrix4(m.matrixWorld);
    const big = sph.radius > bigR;
    const key = `${m.material.uuid}|${big ? 'big' : `${Math.floor(sph.center.x / cell)},${Math.floor(sph.center.z / cell)}`}`;
    let b = buckets.get(key);
    if (!b) buckets.set(key, (b = { material: m.material, big, cx: big ? 0 : (Math.floor(sph.center.x / cell) + 0.5) * cell, cz: big ? 0 : (Math.floor(sph.center.z / cell) + 0.5) * cell, list: [] }));
    b.list.push(m);
  }
  const cells = [];
  for (const b of buckets.values()) {
    if (b.list.length < 2) continue; // nothing to gain
    const merged = new THREE.Mesh(join(b.list.map(bake)), b.material);
    merged.matrixAutoUpdate = false;
    merged.matrixWorldAutoUpdate = false;
    scene.add(merged);
    for (const m of b.list) { m.parent && m.parent.remove(m); }
    if (!b.big) cells.push({ mesh: merged, cx: b.cx, cz: b.cz });
  }
  // empty groups left behind cost a little in the traversal: drop them
  const prune = (o) => { for (const c of [...o.children]) { prune(c); if (c.isGroup && c.children.length === 0 && !(c.userData && c.userData.keep)) o.remove(c); } };
  prune(scene);
  const half = cell * 0.75; // a cell's corner is 0.707 cells from its centre
  return {
    cells,
    /** Hide the cells that lie wholly beyond `far` metres of (x, z). */
    update(x, z, far) {
      const lim = (far + half) * (far + half);
      for (const c of cells) { const dx = c.cx - x; const dz = c.cz - z; c.mesh.visible = dx * dx + dz * dz < lim; }
    },
  };
}
