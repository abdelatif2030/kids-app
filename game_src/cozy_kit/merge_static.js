// Draw-call savers for the three.js games (no addon needed, so it builds through the shared-three shim).
//   bakeStatic(root, opts)  merges the many small STATIC meshes below `root` into a few big ones: one per
//                           (material signature, shadow flags, z-chunk). Chunks keep frustum culling useful.
//                           Anything flagged `userData.dynamic = true` (on the mesh or any ancestor) is left alone.
//   skinMerge(root, bones, keep) turns a posed character (Bones driven by rotation) into a few SkinnedMeshes, one per
//                           material, every vertex bound to its nearest ancestor bone (weight 1).
import * as THREE from 'three';

/** Two materials with the same signature look identical, so their meshes can share one draw call. */
export function matSig(m) {
  if (Array.isArray(m)) return null;
  const c = (x) => (x && x.isColor ? x.getHex() : '-');
  return [m.type, c(m.color), m.map ? m.map.uuid : '-', m.opacity, m.transparent ? 1 : 0, m.side, m.flatShading ? 1 : 0,
    m.roughness, m.metalness, c(m.emissive), m.emissiveIntensity, m.depthWrite ? 1 : 0, m.depthTest ? 1 : 0, m.fog ? 1 : 0,
    m.alphaTest, m.vertexColors ? 1 : 0, m.blending, m.emissiveMap ? m.emissiveMap.uuid : '-', m.normalMap ? 1 : 0].join('|');
}

const _v = new THREE.Vector3();
const _n = new THREE.Matrix3();

/** Appends `geo` (positioned by matrix `mx`) to the pieces arrays. Returns false if the geometry cannot be merged. */
function addPiece(pieces, geo, mx, extra, attr) {
  pieces.push({ geo, mx: mx.clone(), extra, attr });
  return true;
}

function build(pieces, withSkin, withAttr) {
  let nv = 0, ni = 0;
  for (const p of pieces) { nv += p.geo.attributes.position.count; ni += p.geo.index ? p.geo.index.count : p.geo.attributes.position.count; }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2);
  const I = new Uint32Array(ni);
  const CO = withAttr ? new Float32Array(nv * 3) : null, RO = withAttr ? new Float32Array(nv) : null, ME = withAttr ? new Float32Array(nv) : null;
  const SI = withSkin ? new Uint16Array(nv * 4) : null, SW = withSkin ? new Float32Array(nv * 4) : null;
  let vo = 0, io = 0;
  for (const p of pieces) {
    const g = p.geo, pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
    _n.getNormalMatrix(p.mx);
    for (let i = 0; i < pos.count; i++) {
      _v.fromBufferAttribute(pos, i).applyMatrix4(p.mx);
      P[(vo + i) * 3] = _v.x; P[(vo + i) * 3 + 1] = _v.y; P[(vo + i) * 3 + 2] = _v.z;
      if (nor) { _v.fromBufferAttribute(nor, i).applyMatrix3(_n).normalize(); } else _v.set(0, 1, 0);
      N[(vo + i) * 3] = _v.x; N[(vo + i) * 3 + 1] = _v.y; N[(vo + i) * 3 + 2] = _v.z;
      if (uv) { U[(vo + i) * 2] = uv.getX(i); U[(vo + i) * 2 + 1] = uv.getY(i); }
      if (withSkin) { SI[(vo + i) * 4] = p.extra; SW[(vo + i) * 4] = 1; }
      if (withAttr) { const a = p.attr; CO[(vo + i) * 3] = a.r; CO[(vo + i) * 3 + 1] = a.g; CO[(vo + i) * 3 + 2] = a.b; RO[vo + i] = a.rough; ME[vo + i] = a.metal; }
    }
    const flip = p.mx.determinant() < 0;
    const cnt = g.index ? g.index.count : pos.count;
    for (let k = 0; k < cnt; k += 3) {
      const a = g.index ? g.index.getX(k) : k, b = g.index ? g.index.getX(k + 1) : k + 1, c = g.index ? g.index.getX(k + 2) : k + 2;
      I[io + k] = vo + a; I[io + k + 1] = vo + (flip ? c : b); I[io + k + 2] = vo + (flip ? b : c);
    }
    vo += pos.count; io += cnt;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(P, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(U, 2));
  if (withAttr) { out.setAttribute('color', new THREE.BufferAttribute(CO, 3)); out.setAttribute('aRough', new THREE.BufferAttribute(RO, 1)); out.setAttribute('aMetal', new THREE.BufferAttribute(ME, 1)); }
  if (withSkin) { out.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); out.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); }
  out.setIndex(new THREE.BufferAttribute(I, 1));
  return out;
}

function mergeable(o) {
  return o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh && o.geometry && o.geometry.attributes.position && !Array.isArray(o.material);
}

function dynamicUp(o, root) {
  for (let p = o; p && p !== root.parent; p = p.parent) if (p.userData && p.userData.dynamic) return true;
  return false;
}

function pruneEmpty(node, root) {
  for (const ch of [...node.children]) pruneEmpty(ch, root);
  if (node !== root && node.children.length === 0 && node.isGroup && !Object.keys(node.userData || {}).length) node.parent.remove(node);
}

/**
 * Merge the static meshes under `root` (root should sit at an identity-ish transform; any transform is baked relative to it).
 * opts.chunk: size of a chunk in world units along opts.axis ('z' default, or 'x'; 0 = one chunk). opts.minGroup: smallest group worth merging (default 2).
 * Returns the merged meshes.
 */
export function bakeStatic(root, opts = {}) {
  const chunk = opts.chunk || 0, minGroup = opts.minGroup || 2;
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const groups = new Map();
  const mx = new THREE.Matrix4();
  root.traverse((o) => {
    if (o === root || !mergeable(o) || o.userData.keepMesh || dynamicUp(o, root)) return;
    const sig = matSig(o.material);
    mx.multiplyMatrices(inv, o.matrixWorld);
    o.geometry.computeBoundingSphere();
    _v.copy(o.geometry.boundingSphere.center).applyMatrix4(mx);
    const ci = chunk ? Math.floor((opts.axis === 'x' ? _v.x : _v.z) / chunk) : 0;
    const key = `${sig}#${o.castShadow ? 1 : 0}${o.receiveShadow ? 1 : 0}#${o.renderOrder}#${ci}`;
    let g = groups.get(key);
    if (!g) groups.set(key, (g = { items: [], mat: o.material }));
    g.items.push({ o, m: mx.clone() });
  });
  const made = [];
  for (const g of groups.values()) {
    if (g.items.length < minGroup) continue;
    const pieces = [];
    for (const it of g.items) addPiece(pieces, it.o.geometry, it.m);
    const geo = build(pieces, false);
    geo.computeBoundingSphere();
    const first = g.items[0].o;
    const m = new THREE.Mesh(geo, g.mat);
    m.castShadow = first.castShadow; m.receiveShadow = first.receiveShadow; m.renderOrder = first.renderOrder;
    m.matrixAutoUpdate = false;
    root.add(m);
    made.push(m);
    for (const it of g.items) it.o.parent.remove(it.o);
  }
  pruneEmpty(root, root);
  return made;
}

/** Plain opaque lit materials (no map, no emissive) can share one material that reads colour/roughness/metalness per vertex. */
function unifiable(m) {
  return m && (m.isMeshStandardMaterial || m.isMeshLambertMaterial) && !m.isMeshPhysicalMaterial && !m.map && !m.normalMap && !m.emissiveMap && !m.transparent && m.opacity === 1 &&
    m.emissive.getHex() === 0 && !m.vertexColors && !m.alphaTest && !m.envMap && !m.lightMap && !m.aoMap && !m.bumpMap;
}
const _unified = new Map();
function unifiedMaterial(src) {
  const lambert = !!src.isMeshLambertMaterial;
  const k = `${lambert ? 'L' : 'S'}${src.flatShading ? 1 : 0}${src.side}`;
  if (_unified.has(k)) return _unified.get(k);
  if (lambert) { const lm = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: src.flatShading, side: src.side }); _unified.set(k, lm); return lm; }
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, flatShading: src.flatShading, side: src.side });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aRough;\nattribute float aMetal;\nvarying float vRough;\nvarying float vMetal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRough = aRough;\nvMetal = aMetal;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vRough;\nvarying float vMetal;')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= vRough;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= vMetal;');
  };
  m.customProgramCacheKey = () => 'unifiedPerVertexPBR';
  _unified.set(k, m);
  return m;
}

/** Merge a posed character into SkinnedMeshes (one per material). `bones` are Bone objects below `root`; `keep` meshes stay. */
export function skinMerge(root, bones, keep = [], opts = {}) {
  // opts.unify: also fold every plain opaque MeshStandardMaterial into ONE mesh (colour, roughness, metalness per vertex: same look, one draw call).
  // opts.rootBone: add an identity bone for meshes that sit under no bone; opts.cull: keep frustum culling (sphere padded by 30%)
  bones = [...bones];
  if (opts.rootBone) { const rb = new THREE.Bone(); root.add(rb); bones.unshift(rb); }
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const boneIndex = new Map(bones.map((b, i) => [b, i]));
  const groups = new Map();
  const mx = new THREE.Matrix4();
  root.traverse((o) => {
    if (o === root || !mergeable(o) || keep.includes(o)) return;
    let b = o.parent;
    while (b && !boneIndex.has(b)) b = b.parent;
    if (!b) { if (!opts.rootBone) return; b = bones[0]; }
    const uni = opts.unify && unifiable(o.material);
    const key = uni ? `U${o.material.isMeshLambertMaterial ? 'L' : 'S'}${o.material.flatShading ? 1 : 0}${o.material.side}#${o.castShadow ? 1 : 0}${o.receiveShadow ? 1 : 0}` : `${matSig(o.material)}#${o.castShadow ? 1 : 0}${o.receiveShadow ? 1 : 0}`;
    let g = groups.get(key);
    if (!g) groups.set(key, (g = { items: [], mat: uni ? unifiedMaterial(o.material) : o.material, uni }));
    mx.multiplyMatrices(inv, o.matrixWorld);
    g.items.push({ o, m: mx.clone(), bi: boneIndex.get(b) });
  });
  const skeleton = new THREE.Skeleton(bones);
  const made = [];
  for (const g of groups.values()) {
    const pieces = [];
    for (const it of g.items) addPiece(pieces, it.o.geometry, it.m, it.bi, g.uni ? { r: it.o.material.color.r, g: it.o.material.color.g, b: it.o.material.color.b, rough: it.o.material.roughness ?? 1, metal: it.o.material.metalness ?? 0 } : null);
    const geo = build(pieces, true, g.uni);
    const sm = new THREE.SkinnedMesh(geo, g.mat);
    sm.castShadow = g.items[0].o.castShadow; sm.receiveShadow = g.items[0].o.receiveShadow;
    sm.frustumCulled = !!opts.cull;
    root.add(sm);
    sm.bind(skeleton, new THREE.Matrix4().identity());
    if (opts.cull) { geo.computeBoundingSphere(); geo.boundingSphere.radius *= 1.3; sm.boundingSphere = geo.boundingSphere.clone(); }
    made.push(sm);
    for (const it of g.items) it.o.parent.remove(it.o);
  }
  return made;
}

/** Merge, inside every Group below (and including) `root`, its direct Mesh children that share a material. Meshes whose
 *  `userData.keepMesh` is set (or that the caller holds a reference to and animates) must be flagged and are left alone. */
export function mergeRigid(root) {
  const made = [];
  root.traverse((node) => {
    if (!(node.isGroup || node === root)) return;
    const groups = new Map();
    for (const o of node.children) {
      if (!mergeable(o) || o.userData.keepMesh) continue;
      o.updateMatrix();
      const key = `${matSig(o.material)}#${o.castShadow ? 1 : 0}${o.receiveShadow ? 1 : 0}#${o.renderOrder}`;
      let g = groups.get(key);
      if (!g) groups.set(key, (g = { items: [], mat: o.material }));
      g.items.push(o);
    }
    for (const g of groups.values()) {
      if (g.items.length < 2) continue;
      const pieces = [];
      for (const o of g.items) addPiece(pieces, o.geometry, o.matrix);
      const geo = build(pieces, false);
      geo.computeBoundingSphere();
      const m = new THREE.Mesh(geo, g.mat);
      m.castShadow = g.items[0].castShadow; m.receiveShadow = g.items[0].receiveShadow; m.renderOrder = g.items[0].renderOrder;
      m.matrixAutoUpdate = false;
      node.add(m);
      made.push(m);
      for (const o of g.items) node.remove(o);
    }
  });
  return made;
}

/** Free the GPU data of SkinnedMeshes below `obj` (their merged geometry and bone texture). Shared materials stay. */
export function disposeSkinned(obj) {
  obj.traverse((o) => { if (o.isSkinnedMesh) { if (o.skeleton) o.skeleton.dispose(); if (o.geometry) o.geometry.dispose(); } });
}
