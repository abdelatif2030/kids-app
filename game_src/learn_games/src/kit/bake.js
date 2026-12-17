// Draw-call saver for the 3D learning games (performance pass 2026-12-17). A scene that is built from hundreds of tiny
// code-drawn meshes costs one draw call per mesh (and again in the shadow pass). `bakeStatics` merges the meshes that
// never move into a few big ones, one per look (same colour / roughness / texture / shadow flags), so the picture is the
// same but the phone's GPU gets far fewer calls.
//
// Rules: only plain, opaque, single-material meshes are merged. Anything transparent, textured sprites, instanced,
// skinned or marked `userData.keep` stays as it is. The caller says WHICH objects are still (the roots) and which
// of them are not (`skip`): a thing that moves must be skipped or it would freeze.
import * as THREE from 'three';

const OK_TYPES = new Set(['MeshStandardMaterial', 'MeshLambertMaterial', 'MeshPhongMaterial', 'MeshBasicMaterial', 'MeshPhysicalMaterial']);

function signature(m) {
  // A "cutout" (the owner's pictures: a texture with alpha test and depth writing) is as safe to merge as an opaque mesh.
  const cutout = m.transparent && m.alphaTest > 0 && m.depthWrite && m.opacity >= 1;
  if (!OK_TYPES.has(m.type) || (m.transparent && !cutout) || m.opacity < 1 || m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile || (m.userData && m.userData.keep)) return null;
  if ((m.alphaTest && !cutout) || m.vertexColors || m.displacementMap || m.normalMap || m.alphaMap || m.lightMap || m.aoMap || m.envMap) return null;
  return [m.type, m.color ? m.color.getHex() : 0, m.roughness, m.metalness, m.emissive ? m.emissive.getHex() : 0, m.emissiveIntensity, m.flatShading ? 1 : 0, m.side, m.map ? m.map.uuid : '', m.depthWrite ? 1 : 0, m.depthTest ? 1 : 0, m.fog ? 1 : 0, m.envMapIntensity, m.alphaTest, m.transparent ? 1 : 0, m.polygonOffset ? `${m.polygonOffsetFactor},${m.polygonOffsetUnits}` : '', m.clippingPlanes && m.clippingPlanes.length ? 'clip' : ''].join('|');
}

/** Joins geometries that carry the same attributes (position, normal, uv, ...) into one indexed geometry. */
function mergeGeometries(geos) {
  const names = Object.keys(geos[0].attributes);
  let nv = 0, ni = 0;
  for (const g of geos) { nv += g.getAttribute('position').count; ni += g.index.count; }
  const out = new THREE.BufferGeometry();
  for (const k of names) {
    const sz = geos[0].getAttribute(k).itemSize, a = new Float32Array(nv * sz);
    let o = 0;
    for (const g of geos) { a.set(g.getAttribute(k).array, o); o += g.getAttribute(k).array.length; }
    out.setAttribute(k, new THREE.BufferAttribute(a, sz));
  }
  const ix = new Uint32Array(ni);
  let io = 0, vo = 0;
  for (const g of geos) {
    const n = g.getAttribute('position').count;
    for (let i = 0; i < g.index.count; i++) ix[io++] = g.index.getX(i) + vo;
    vo += n;
  }
  out.setIndex(new THREE.BufferAttribute(ix, 1));
  return out;
}

function worldGeometry(mesh, inv = null) {
  const g = mesh.geometry.clone();
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
  if (!g.index) g.setIndex(Array.from({ length: g.getAttribute('position').count }, (_, k) => k));
  if (!g.getAttribute('normal')) g.computeVertexNormals();
  if (!g.getAttribute('uv')) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.getAttribute('position').count * 2), 2));
  g.clearGroups();
  const mat = inv ? new THREE.Matrix4().multiplyMatrices(inv, mesh.matrixWorld) : mesh.matrixWorld;
  g.applyMatrix4(mat);
  if (mat.determinant() < 0) { // a mirrored mesh: the triangles must wind the other way
    const a = g.index.array;
    for (let k = 0; k < a.length; k += 3) { const t = a[k + 1]; a[k + 1] = a[k + 2]; a[k + 2] = t; }
  }
  return g;
}

/**
 * Merges the still, plain meshes under `roots` into a few meshes added to `scene` (in world space).
 * @param scene the scene the merged meshes are added to (roots must be static in world space, i.e. not inside something that moves).
 * @param roots objects to look through.
 * @param opt.skip (object) => true to leave that object (and everything under it) alone.
 * @param opt.ignoreSway true when nothing in this game actually animates `userData.sway` (then those groups are still).
 * @param opt.into where to add the merged meshes (default scene).
 * @returns nothing; the merged meshes are added to the scene.
 */
export function bakeStatics(scene, roots, { skip = null, into = null, ignoreSway = false } = {}) {
  const groups = new Map();
  const walk = (o, isRoot) => {
    if (!isRoot && !o.visible) return; // hidden things are left as they are (the roots themselves may be hidden: a place not shown yet)
    if (o.userData && (o.userData.keep || (!ignoreSway && o.userData.sway) || o.userData.anim)) return;
    if (skip && skip(o)) return;
    if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !Array.isArray(o.material) ) {
      const sig = o.material && o.geometry && o.geometry.getAttribute('position') && !(o.geometry.morphAttributes && Object.keys(o.geometry.morphAttributes).length) && signature(o.material);
      if (sig) {
        const key = `${sig}|${o.castShadow ? 1 : 0}${o.receiveShadow ? 1 : 0}|${o.renderOrder}`;
        let g = groups.get(key);
        if (!g) groups.set(key, (g = { mat: o.material, list: [], cast: o.castShadow, recv: o.receiveShadow, ro: o.renderOrder }));
        g.list.push(o);
        return;
      }
    }
    for (const c of o.children) walk(c, false);
  };
  for (const r of roots) { r.updateWorldMatrix(true, true); walk(r, true); }
  for (const g of groups.values()) {
    if (g.list.length < 2) continue;
    const geos = g.list.map((o) => worldGeometry(o));
    const merged = mergeGeometries(geos);
    for (const x of geos) x.dispose();
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, g.mat);
    mesh.castShadow = g.cast; mesh.receiveShadow = g.recv; mesh.renderOrder = g.ro;
    mesh.matrixAutoUpdate = false; mesh.updateMatrix();
    mesh.name = 'baked';
    (into || scene).add(mesh);
    for (const o of g.list) { if (o.parent) o.parent.remove(o); }
  }
}

/**
 * Finds what moves: runs the game's own animation callback at a few different times and notes every object whose world
 * matrix changed (an object that moves, or sits under one that does). Returns a Set to give to `bakeStatics` as `skip`. `step(dt, t)` is the animation.
 */
export function findMoving(roots, step, times = [0.37, 1.91, 4.13, 7.77, 12.9]) {
  const moving = new Set(); // world matrix changed (itself or an ancestor moved)
  moving.local = new Set(); // its own position / rotation / scale changed
  const objs = [];
  for (const r of roots) r.traverse((o) => objs.push(o));
  const snap = () => objs.map((o) => { o.updateWorldMatrix(true, false); return [o.matrixWorld.elements.slice(), o.matrix.elements.slice()]; });
  const differs = (a, b) => { for (let k = 0; k < 16; k++) if (Math.abs(a[k] - b[k]) > 1e-7) return true; return false; };
  let prev = snap();
  for (const t of times) {
    step(0.016, t);
    const cur = snap();
    for (let i = 0; i < objs.length; i++) {
      if (differs(prev[i][0], cur[i][0])) moving.add(objs[i]);
      if (differs(prev[i][1], cur[i][1])) moving.local.add(objs[i]);
    }
    prev = cur;
  }
  return moving;
}

/**
 * For things that move as one piece (a drifting cloud, a turning wheel): merges the plain meshes inside each such group into a
 * few meshes that live inside the group (so they still move with it). `moving` is the Set from `findMoving`.
 */
export function bakeClusters(roots, moving) {
  const heads = [...moving.local].filter((o) => !o.isMesh && o.children.length > 1);
  for (const head of heads) {
    mergeRigid(head, (o) => moving.local.has(o));
  }
}

/**
 * Merges the plain meshes inside `head` into a few meshes that live inside `head` (expressed in its own space), for a group
 * whose parts never move relative to each other (a cloud, a wheel, a whole toy that is only moved as one).
 * `stop(o)` = true leaves that child (and what is under it) alone.
 */
export function mergeRigid(head, stop = null) {
  head.updateWorldMatrix(true, true);
  const inv = head.matrixWorld.clone().invert();
  const groups = new Map();
  const walk = (o) => {
    if (o !== head && ((stop && stop(o)) || !o.visible || (o.userData && (o.userData.keep || o.userData.sway || o.userData.anim)))) return;
    if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !Array.isArray(o.material)) {
      const sig = o.geometry && o.geometry.getAttribute('position') && !(o.geometry.morphAttributes && Object.keys(o.geometry.morphAttributes).length) && signature(o.material);
      if (sig) {
        const key = `${sig}|${o.castShadow ? 1 : 0}${o.receiveShadow ? 1 : 0}|${o.renderOrder}`;
        let g = groups.get(key);
        if (!g) groups.set(key, (g = { mat: o.material, list: [], cast: o.castShadow, recv: o.receiveShadow, ro: o.renderOrder }));
        g.list.push(o);
        return;
      }
    }
    for (const c of o.children) walk(c);
  };
  walk(head);
  for (const g of groups.values()) {
    if (g.list.length < 2) continue;
    const geos = g.list.map((o) => worldGeometry(o, inv));
    const merged = mergeGeometries(geos);
    for (const x of geos) x.dispose();
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, g.mat);
    mesh.castShadow = g.cast; mesh.receiveShadow = g.recv; mesh.renderOrder = g.ro; mesh.name = 'baked_part';
    mesh.matrixAutoUpdate = false; mesh.updateMatrix();
    head.add(mesh);
    for (const o of g.list) if (o.parent) o.parent.remove(o);
  }
}

/**
 * Convenience for a game whose scenery is built in one go: merges every still plain mesh in the scene. `keep` lists the
 * objects (and what is under them) that move or get picked and so must stay as they are. Call it right after the scenery is built.
 */
export function bakeScene(scene, keep = [], { ignoreSway = true } = {}) {
  const set = new Set(keep.filter(Boolean));
  return bakeStatics(scene, [scene], { skip: (o) => set.has(o), ignoreSway });
}

// ---- swaying plants on the GPU ---------------------------------------------------------------------------------------
// Flowers, bushes and trees sway by turning a little around their root. Done with `rotation.z` per plant, every plant is its
// own group of meshes (hundreds of draw calls). `bakeSway` merges them (per look) and does the same turn in the vertex
// shader: each vertex knows its plant's root, turning axis, amplitude, phase and speed: angle = sin(t * speed + phase) * amp.
const swayClock = { value: 0 };
const SWAY_GLSL = `
attribute vec3 aPiv; attribute vec3 aAxis; attribute vec3 aSw;
uniform float uSwayT;
mat3 swayRot() {
  float a = sin(uSwayT * aSw.z + aSw.y) * aSw.x;
  vec3 k = aAxis; float c = cos(a), s = sin(a), d = 1.0 - c;
  return mat3(c + d*k.x*k.x, d*k.x*k.y + s*k.z, d*k.x*k.z - s*k.y,
              d*k.x*k.y - s*k.z, c + d*k.y*k.y, d*k.y*k.z + s*k.x,
              d*k.x*k.z + s*k.y, d*k.y*k.z - s*k.x, c + d*k.z*k.z);
}`;

function swayMaterial(src) {
  const m = src.clone();
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uSwayT = swayClock;
    sh.vertexShader = sh.vertexShader
      .replace('void main() {', SWAY_GLSL + '\nvoid main() {\n  mat3 swayR = swayRot();')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n  objectNormal = swayR * objectNormal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n  transformed = aPiv + swayR * (transformed - aPiv);');
  };
  m.customProgramCacheKey = () => 'rjsway1';
  return m;
}

function allBakeable(root) {
  let ok = true, any = false;
  root.traverse((o) => {
    if (o !== root && o.userData && (o.userData.sway || o.userData.anim)) ok = false;
    if (o.isMesh) {
      any = true;
      if (o.isInstancedMesh || o.isSkinnedMesh || Array.isArray(o.material) || !signature(o.material) || (o.geometry.morphAttributes && Object.keys(o.geometry.morphAttributes).length)) ok = false;
    } else if (o.isSprite || o.isPoints || o.isLine) ok = false;
  });
  return ok && any;
}

/**
 * Merges swaying plants (objects with `userData.sway = { amp, ph, sp }` turned about their local z axis by sin(t*sp+ph)*amp)
 * into a few meshes added to `scene`. Only plants whose whole look is plain and opaque are taken. Returns the Set of the plants
 * that were baked (the caller stops animating them). Their groups are removed from the scene.
 */
export function bakeSway(scene, plants) {
  const done = new Set();
  const byKey = new Map();
  const tmpP = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3(), tmpA = new THREE.Vector3();
  for (const root of plants) {
    if (!allBakeable(root)) continue;
    root.rotation.z = 0;
    root.updateWorldMatrix(true, true);
    root.matrixWorld.decompose(tmpP, tmpQ, tmpS);
    const pivot = tmpP.clone();
    const axis = tmpA.set(0, 0, 1).applyQuaternion(tmpQ).normalize().clone();
    const sign = root.matrixWorld.determinant() < 0 ? -1 : 1;
    const w = root.userData.sway;
    root.traverse((o) => {
      if (!o.isMesh) return;
      const key = `${signature(o.material)}|${o.castShadow ? 1 : 0}${o.receiveShadow ? 1 : 0}`;
      let g = byKey.get(key);
      if (!g) byKey.set(key, (g = { mat: o.material, cast: o.castShadow, recv: o.receiveShadow, list: [] }));
      const geo = worldGeometry(o);
      const n = geo.getAttribute('position').count;
      const piv = new Float32Array(n * 3), ax = new Float32Array(n * 3), sw = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        piv.set([pivot.x, pivot.y, pivot.z], i * 3); ax.set([axis.x, axis.y, axis.z], i * 3); sw.set([w.amp * sign, w.ph, w.sp], i * 3);
      }
      geo.setAttribute('aPiv', new THREE.BufferAttribute(piv, 3));
      geo.setAttribute('aAxis', new THREE.BufferAttribute(ax, 3));
      geo.setAttribute('aSw', new THREE.BufferAttribute(sw, 3));
      g.list.push(geo);
    });
    done.add(root);
  }
  for (const g of byKey.values()) {
    const merged = mergeGeometries(g.list);
    const mesh = new THREE.Mesh(merged, swayMaterial(g.mat));
    mesh.castShadow = g.cast; mesh.receiveShadow = g.recv;
    mesh.frustumCulled = false; // its vertices move a little; the box of the merged geometry would be slightly off
    mesh.matrixAutoUpdate = false; mesh.updateMatrix();
    mesh.name = 'baked_sway';
    mesh.onBeforeRender = () => { swayClock.value = performance.now() / 1000; };
    scene.add(mesh);
  }
  for (const r of done) if (r.parent) r.parent.remove(r);
  return done;
}
