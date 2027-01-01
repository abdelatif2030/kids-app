// Every model of «دفاع القلعة البحرية», built from shapes in code: the clownfish hero (orange with white stripes and a
// little gold crown, as on the owner's card), grumpy purple fish, yellow fast fish, pink jellyfish, a spiky
// pufferfish, the giant purple octopus, ink balls, the spinning shell, the coral fortress (wall, towers and the hero's
// tower) and the reef (corals, sea fans, seaweed, rocks, shells). Cartoon and round, never scary.
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import { loadObjModels, fitModel } from '../../cozy_kit/art.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as THREE from 'three';

const _relM = new THREE.Matrix4();
const _invM = new THREE.Matrix4();
/** G4 perf: merge every mesh under `parent` (except the subtrees in `skip`) into one mesh per
 *  material, baking each mesh's transform relative to `parent`. Same geometries, same materials,
 *  same look — only the draw-call count drops. Returns the merged meshes, or null (originals kept)
 *  if a merge fails. `parent` must sit under an identity-transform root when called. */
export function mergeParts(parent, skip = new Set()) {
  parent.updateWorldMatrix(true, true);
  _invM.copy(parent.matrixWorld).invert();
  const buckets = new Map();
  const found = [];
  parent.traverse((o) => {
    if (!o.isMesh) return;
    let p = o;
    let blocked = false;
    while (p && p !== parent) { if (skip.has(p)) { blocked = true; break; } p = p.parent; }
    if (blocked) return;
    found.push(o);
    const geo = o.geometry.clone();
    _relM.multiplyMatrices(_invM, o.matrixWorld);
    geo.applyMatrix4(_relM);
    if (!buckets.has(o.material)) buckets.set(o.material, []);
    buckets.get(o.material).push(geo);
  });
  if (!found.length) return [];
  const out = [];
  for (const [material, geos] of buckets) {
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) return null;
    out.push(new THREE.Mesh(merged, material));
  }
  for (const o of found) if (o.parent) o.parent.remove(o);
  for (const m of out) parent.add(m);
  return out;
}

const cache = new Map();
export function mat(color, emissive = 0, ei = 1) {
  const k = `${color}|${emissive}|${ei}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshLambertMaterial({ color, emissive, emissiveIntensity: ei }));
  return cache.get(k);
}
export function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  return o;
}
export function cyl(rt, rb, h, m, x = 0, y = 0, z = 0, seg = 14) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  o.position.set(x, y, z);
  return o;
}
export function ball(r, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 14) {
  const o = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg - 4)), m);
  o.position.set(x, y, z);
  o.scale.set(sx, sy, sz);
  return o;
}
export function cone(r, h, m, x = 0, y = 0, z = 0, seg = 10) {
  const o = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), m);
  o.position.set(x, y, z);
  return o;
}

/** Eyes on a fish that faces +z... fish here swim along z, so their faces look along `dir` (+1 or -1). */
function fishEyes(g, x, y, z, r, angry) {
  for (const s of [-1, 1]) {
    g.add(ball(r, mat(0xffffff), s * x, y, z, 0.7, 1, 1, 12));
    g.add(ball(r * 0.55, mat(angry ? 0xd02020 : 0x1a1010), s * (x + r * 0.35), y, z + r * 0.15, 0.6, 1, 1, 10));
    if (angry) {
      const brow = box(r * 0.25, r * 0.22, r * 1.4, mat(0x2a1030), s * (x + r * 0.5), y + r * 0.85, z);
      brow.rotation.x = s * 0.5;
      g.add(brow);
    } else g.add(ball(r * 0.2, mat(0xffffff, 0xffffff, 0.6), s * (x + r * 0.55), y + r * 0.3, z + r * 0.35, 0.5, 1, 1, 6));
  }
}

/** The clownfish hero, facing up the corridor (-z). Fins and tail wiggle via `tail` and `fins`. */
export function makeClownfish() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const orange = mat(0xff7a1a);
  const white = mat(0xffffff);
  const black = mat(0x1a1010);
  body.add(ball(0.62, orange, 0, 0, 0, 0.78, 0.85, 1.15, 18));
  // white stripes with dark edges
  for (const [z, w] of [[-0.42, 0.11], [0.05, 0.13], [0.5, 0.09]]) {
    const r = 0.62 * Math.sqrt(Math.max(0.1, 1 - (z / (0.62 * 1.15)) ** 2));
    for (const [m, extra] of [[black, 0.012], [white, 0]]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.83, w / 2 + extra, 8, 24), m);
      ring.scale.set(0.95, 1.03, 1);
      ring.position.z = z;
      body.add(ring);
    }
  }
  // face looks forward (-z): big eyes and a smile
  for (const s of [-1, 1]) {
    body.add(ball(0.17, white, s * 0.24, 0.16, -0.5, 1, 1.1, 0.7, 12));
    body.add(ball(0.1, black, s * 0.25, 0.14, -0.6, 1, 1.1, 0.6, 10));
    body.add(ball(0.035, mat(0xffffff, 0xffffff, 0.6), s * 0.22, 0.2, -0.66, 1, 1, 0.6, 6));
  }
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 12, Math.PI), black);
  smile.position.set(0, -0.08, -0.68);
  smile.rotation.set(0.3, 0, Math.PI);
  body.add(smile);
  // fins and tail
  const tail = new THREE.Group();
  tail.position.z = 0.68;
  const tf = ball(0.3, orange, 0, 0, 0.2, 0.15, 1, 0.8, 10);
  tail.add(tf);
  tail.add(ball(0.31, black, 0, 0, 0.28, 0.12, 1.02, 0.5, 10));
  body.add(tail);
  const fins = [];
  for (const s of [-1, 1]) {
    const f = new THREE.Group();
    f.position.set(s * 0.45, -0.12, -0.05);
    f.add(ball(0.2, orange, s * 0.12, 0, 0, 1, 0.18, 0.8, 10));
    body.add(f);
    fins.push(f);
  }
  body.add(ball(0.32, orange, 0, 0.5, 0.1, 0.18, 0.7, 1.1, 10)); // top fin
  // a little gold crown
  const crown = new THREE.Group();
  crown.position.set(0, 0.55, -0.15);
  const gold = mat(0xffcc33, 0xaa7700, 0.35);
  crown.add(cyl(0.2, 0.22, 0.12, gold, 0, 0, 0, 12));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    crown.add(cone(0.06, 0.16, gold, Math.cos(a) * 0.16, 0.13, Math.sin(a) * 0.16, 6));
    crown.add(ball(0.03, mat(0xff4a6a, 0xff0040, 0.4), Math.cos(a) * 0.16, 0.22, Math.sin(a) * 0.16, 1, 1, 1, 6));
  }
  body.add(crown);
  mergeParts(body, new Set([tail, ...fins])); // G4: static body parts -> one mesh per material
  return { root, body, tail, fins };
}

/** An enemy fish swimming down the corridor (+z): purple grumpy fish or a yellow fast one. */
/** Real low-poly fish (Quaternius Animated Fish Pack, CC0) for the enemy fish; coloured by team so the children still read purple = grumpy, yellow = fast. */
let REAL_FISH = null;
const FISH_COLORS = { fish: { top: 0x8a3ad0, bottom: 0xc89af0, fins: 0x6a2aa8 }, fast: { top: 0xffcf2a, bottom: 0xfff1a8, fins: 0xff9a1a } };
export async function loadRealFish(base) {
  const out = {};
  for (const kind of Object.keys(FISH_COLORS)) {
    const m = await loadObjModels(OBJLoader, MTLLoader, base, [[kind, kind === 'fast' ? 'Fish3' : 'Fish1']], { colors: FISH_COLORS[kind] });
    if (m[kind]) out[kind] = m[kind];
  }
  REAL_FISH = Object.keys(out).length ? out : null;
}
export function makeEnemyFish(kind = 'fish') {
  if (REAL_FISH && REAL_FISH[kind === 'fast' ? 'fast' : 'fish']) {
    const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
    body.add(fitModel(THREE, REAL_FISH[kind === 'fast' ? 'fast' : 'fish'], { length: 2.2, yaw: 0, center: true }));
    return { root, body, tail: { rotation: { y: 0 } }, fins: [] };
  }
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const c = kind === 'fast' ? 0xffcf2a : 0x8a3ad0;
  const belly = kind === 'fast' ? 0xfff1a8 : 0xc89af0;
  const m = mat(c);
  body.add(ball(0.5, m, 0, 0, 0, 0.75, 0.9, 1.1, 16));
  body.add(ball(0.38, mat(belly), 0, -0.15, 0.1, 0.7, 0.6, 0.95, 12));
  fishEyes(body, 0.2, 0.15, 0.32, 0.13, true);
  // the grumpy mouth with two little teeth
  body.add(box(0.28, 0.06, 0.06, mat(0x2a1030), 0, -0.13, 0.52));
  for (const s of [-1, 1]) body.add(cone(0.035, 0.08, mat(0xffffff), s * 0.07, -0.18, 0.53, 4).rotateX(Math.PI));
  const tail = new THREE.Group();
  tail.position.z = -0.52;
  tail.add(ball(0.3, mat(kind === 'fast' ? 0xff9a1a : 0x6a2aa8), 0, 0, -0.15, 0.14, 1, 0.7, 10));
  body.add(tail);
  body.add(cone(0.18, 0.4, mat(kind === 'fast' ? 0xff9a1a : 0x6a2aa8), 0, 0.5, -0.05, 4).rotateX(-0.4));
  const fins = [];
  for (const s of [-1, 1]) { const f = ball(0.14, m, s * 0.38, -0.1, 0.05, 1, 0.2, 0.8, 8); body.add(f); fins.push(f); }
  mergeParts(body, new Set([tail, ...fins])); // G4: static body parts -> one mesh per material
  return { root, body, tail, fins };
}

export function makeJelly() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const pink = new THREE.MeshLambertMaterial({ color: 0xff8ad8, emissive: 0xc040a0, emissiveIntensity: 0.35, transparent: true, opacity: 0.88 });
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), pink);
  bell.position.y = 0.3;
  body.add(bell);
  body.add(cyl(0.55, 0.5, 0.08, pink, 0, 0.3, 0, 18));
  fishEyes(body, 0.17, 0.5, 0.42, 0.11, true);
  const tentacles = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const t = new THREE.Group();
    t.position.set(Math.cos(a) * 0.32, 0.25, Math.sin(a) * 0.32);
    for (let k = 0; k < 4; k++) t.add(ball(0.06 - k * 0.008, pink, 0, -0.12 - k * 0.14, 0, 1, 1.6, 1, 6));
    mergeParts(t); // G4: a tentacle's beads never move relative to each other -> 1 mesh
    body.add(t);
    tentacles.push(t);
  }
  mergeParts(body, new Set(tentacles)); // G4: bell + rim + eyes -> one mesh per material
  return { root, body, tentacles, tail: null, fins: [] };
}

export function makePuffer() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const y = mat(0xf2d23a);
  body.add(ball(0.78, y, 0, 0, 0, 1, 0.95, 1, 18));
  body.add(ball(0.6, mat(0xfff4c0), 0, -0.25, 0.25, 0.95, 0.7, 0.85, 14));
  for (let i = 0; i < 26; i++) {
    const a = i * 2.39996;
    const zz = 1 - (i + 0.5) / 13;
    if (Math.abs(zz) > 1) continue;
    const r = Math.sqrt(1 - zz * zz);
    const dir = new THREE.Vector3(Math.cos(a) * r, zz, Math.sin(a) * r);
    const sp = cone(0.06, 0.24, mat(0xc8a020), dir.x * 0.8, dir.y * 0.76, dir.z * 0.8, 4);
    sp.lookAt(dir.clone().multiplyScalar(5));
    sp.rotateX(Math.PI / 2);
    body.add(sp);
  }
  fishEyes(body, 0.3, 0.2, 0.6, 0.17, true);
  body.add(ball(0.12, mat(0xe0604a), 0, -0.15, 0.76, 1.2, 0.8, 0.5, 10));
  const tail = new THREE.Group();
  tail.position.z = -0.8;
  tail.add(ball(0.28, mat(0xe0b020), 0, 0, -0.1, 0.14, 1, 0.6, 10));
  body.add(tail);
  mergeParts(body, new Set([tail])); // G4: body + belly + 26 spikes + eyes -> one mesh per material
  return { root, body, tail, fins: [] };
}

export function makeInk() {
  const g = new THREE.Group();
  g.add(ball(0.35, mat(0x2a1a4a, 0x401a80, 0.3), 0, 0, 0, 1, 1, 1, 12));
  g.add(ball(0.1, mat(0x8a6ad8, 0x6040c0, 0.5), 0.12, 0.15, 0.15, 1, 1, 1, 8));
  return g;
}

/** The giant octopus: round purple head, angry brows, big eyes and eight waving tentacles. */
export function makeOctopus() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const purple = mat(0xb04ad8);
  const light = mat(0xe8a8ff);
  body.add(ball(1.7, purple, 0, 1.6, 0, 1, 1.05, 0.95, 22));
  for (let i = 0; i < 9; i++) body.add(ball(0.18 + (i % 3) * 0.06, light, Math.sin(i * 2.1) * 1.3, 2.3 + Math.cos(i * 1.7) * 0.6, -0.4 + Math.cos(i) * 0.8, 1, 1, 0.4, 8));
  for (const s of [-1, 1]) {
    body.add(ball(0.5, mat(0xffffff), s * 0.65, 1.3, 1.25, 1, 1.15, 0.6, 14));
    body.add(ball(0.26, mat(0xffd23a), s * 0.62, 1.25, 1.55, 1, 1, 0.5, 12));
    body.add(ball(0.15, mat(0x1a1010), s * 0.6, 1.22, 1.68, 1, 1.2, 0.5, 10));
    const brow = box(0.8, 0.16, 0.2, mat(0x6a1a8a), s * 0.62, 1.95, 1.4);
    brow.rotation.z = s * 0.4;
    body.add(brow);
  }
  // a big grumpy mouth with teeth
  body.add(box(1.1, 0.24, 0.3, mat(0x4a0a3a), 0, 0.55, 1.45));
  for (let i = 0; i < 4; i++) body.add(cone(0.08, 0.18, mat(0xffffff), -0.4 + i * 0.27, 0.62, 1.58, 4).rotateX(Math.PI));
  const tentacles = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const t = new THREE.Group();
    t.position.set(Math.cos(a) * 1.25, 0.3, Math.sin(a) * 1.25);
    t.rotation.y = -a + Math.PI / 2;
    const segs = [];
    let parent = t;
    for (let k = 0; k < 6; k++) {
      const seg = new THREE.Group();
      seg.position.z = k === 0 ? 0 : 0.42;
      seg.add(ball(0.32 - k * 0.04, purple, 0, 0, 0.2, 1, 0.8, 1.4, 10));
      seg.add(ball(0.09, light, 0, -0.18, 0.2, 1, 0.5, 1, 6));
      parent.add(seg);
      parent = seg;
      segs.push(seg);
    }
    body.add(t);
    tentacles.push(segs);
  }
  // G4: head parts -> one mesh per material (tentacle chains stay live for the instancing in main.js)
  mergeParts(body, new Set(tentacles.map((segs) => segs[0].parent)));
  return { root, body, tentacles };
}

/** The spinning shell (a scallop). */
export function makeShell() {
  const g = new THREE.Group();
  const m = mat(0xffb8a0, 0xff6040, 0.3);
  for (let i = 0; i < 7; i++) {
    const r = box(0.12, 0.08, 0.7, i % 2 ? m : mat(0xffe0d0, 0xff8060, 0.3), 0, 0, 0.3);
    const h = new THREE.Group();
    h.rotation.y = -0.9 + i * 0.3;
    h.add(r);
    g.add(h);
  }
  g.add(ball(0.18, mat(0xffd0c0), 0, 0, 0, 1, 0.5, 1, 8));
  mergeParts(g); // G4: the shell spins as one group -> merge its ridges per material
  return g;
}

// ---- the fortress and the reef -----------------------------------------------------------------------------------

const SAND = 0xf2d6a2;
const BRICK = 0xf2b98a;
const BRICK2 = 0xe8a070;

export function makeTower(r = 1.3, h = 2.4) {
  const g = new THREE.Group();
  for (let i = 0; i < Math.round(h / 0.4); i++) g.add(cyl(r, r * 1.04, 0.38, mat(i % 2 ? BRICK : BRICK2), 0, 0.2 + i * 0.4, 0, 16));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(box(0.35, 0.35, 0.35, mat(BRICK), Math.cos(a) * r * 0.9, h + 0.15, Math.sin(a) * r * 0.9));
    // shells on top
    if (i % 2 === 0) g.add(ball(0.18, mat(0xffd0e8), Math.cos(a) * r * 0.9, h + 0.4, Math.sin(a) * r * 0.9, 1, 0.5, 1, 8));
  }
  g.add(cyl(r * 0.92, r * 0.92, 0.1, mat(0xe8c890), 0, h - 0.02, 0, 16));
  for (const s of [0, 1]) g.add(ball(0.12, mat(0xff8ab0), Math.cos(s * 2.5) * r, 0.6 + s * 0.8, Math.sin(s * 2.5) * r, 1, 1, 0.6, 8));
  return g;
}

/** The fortress wall across the corridor at z = 0 (from -w/2 to w/2), with gaps-free bricks and shells. */
export function makeWall(w) {
  const g = new THREE.Group();
  const n = Math.round(w / 0.9);
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < n; i++) {
      const off = row % 2 ? 0.45 : 0;
      const x = -w / 2 + (i + 0.5) * (w / n) + off;
      if (x > w / 2) continue;
      g.add(box((w / n) * 0.94, 0.42, 0.8, mat((i + row) % 2 ? BRICK : BRICK2), x, 0.22 + row * 0.44, 0));
    }
  }
  for (let i = 0; i < n; i += 2) g.add(box(0.5, 0.35, 0.82, mat(BRICK), -w / 2 + (i + 0.5) * (w / n), 1.5, 0));
  return g;
}

export function makeCoral(kind, color) {
  const g = new THREE.Group();
  const m = mat(color);
  if (kind === 0) {
    // branching coral
    for (let i = 0; i < 6; i++) {
      const b = cyl(0.08, 0.12, 0.8 + (i % 3) * 0.3, m, Math.cos(i) * 0.25, 0.4, Math.sin(i * 1.7) * 0.25, 6);
      b.rotation.z = Math.cos(i * 2) * 0.5;
      b.rotation.x = Math.sin(i * 2) * 0.5;
      g.add(b);
      g.add(ball(0.12, m, b.position.x + Math.cos(i * 2) * -0.3, 0.85 + (i % 3) * 0.15, b.position.z + Math.sin(i * 2) * 0.3, 1, 1, 1, 6));
    }
  } else if (kind === 1) {
    // brain coral
    g.add(ball(0.55, m, 0, 0.3, 0, 1, 0.6, 1, 12));
  } else if (kind === 2) {
    // tube coral
    for (let i = 0; i < 5; i++) g.add(cyl(0.12, 0.1, 0.5 + i * 0.12, m, Math.cos(i * 1.3) * 0.25, 0.25 + i * 0.06, Math.sin(i * 1.3) * 0.25, 8));
  } else {
    // sea fan
    const fan = new THREE.Mesh(new THREE.CircleGeometry(0.75, 14, 0, Math.PI), new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide }));
    fan.position.y = 0.1;
    g.add(fan);
  }
  return g;
}

export function makeSeaweed(h = 2) {
  const g = new THREE.Group();
  const segs = [];
  let parent = g;
  for (let i = 0; i < 5; i++) {
    const s = new THREE.Group();
    s.position.y = i === 0 ? 0 : h / 5;
    s.add(ball(0.12, mat(i % 2 ? 0x3aa84a : 0x4fc85a), 0, h / 10, 0, 0.8, 2.2, 0.4, 6));
    parent.add(s);
    parent = s;
    segs.push(s);
  }
  return { root: g, segs };
}

export function causticTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(255,255,255,0.5)';
  g.lineWidth = 2;
  // a net of soft wavy cells
  for (let i = 0; i < 26; i++) {
    const x = (i * 97) % 256;
    const y = (i * 61) % 256;
    g.beginPath();
    for (let k = 0; k <= 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const r = 22 + ((i * k) % 7) * 3;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      if (k === 0) g.moveTo(px, py); else g.quadraticCurveTo(x + Math.cos(a - 0.5) * r * 1.2, y + Math.sin(a - 0.5) * r * 1.2, px, py);
    }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// ---- the reef's other swimmers, designed to read from above ------------------------------------------------------------

/** Two big friendly-grumpy eyes looking up and forward (+z). */
function topEyes(g, x, y, z, r) {
  for (const s of [-1, 1]) {
    g.add(ball(r, mat(0xffffff), s * x, y, z, 1, 0.8, 1, 12));
    g.add(ball(r * 0.52, mat(0x14101a), s * x * 0.94, y + r * 0.55, z + r * 0.35, 1, 0.8, 1, 10));
    g.add(ball(r * 0.17, mat(0xffffff, 0xffffff, 0.8), s * x * 0.86, y + r * 0.95, z + r * 0.4, 1, 1, 1, 6));
    const brow = box(r * 1.5, r * 0.28, r * 0.32, mat(0x1a1030), s * x, y + r * 0.75, z - r * 0.55);
    brow.rotation.y = -s * 0.45;
    g.add(brow);
  }
}
const shape = () => { const root = new THREE.Group(); const body = new THREE.Group(); root.add(body); return { root, body, tail: null, fins: [] }; };

function tailOf(m, color, z, size = 1) {
  const tail = new THREE.Group();
  tail.position.z = z;
  for (const s of [-1, 1]) { const f = ball(0.28 * size, mat(color), s * 0.16 * size, 0, -0.2 * size, 0.55, 0.2, 1.1, 8); f.rotation.y = s * 0.6; tail.add(f); }
  m.body.add(tail);
  m.tail = tail;
}

export function makeSchoolFish() {
  const m = shape();
  m.body.add(ball(0.36, mat(0x3ad8e8, 0x106878, 0.4), 0, 0, 0, 0.75, 0.7, 1.25, 12));
  m.body.add(ball(0.2, mat(0xe8fbff), 0, 0.15, -0.05, 0.6, 0.6, 1.4, 8));
  topEyes(m.body, 0.15, 0.17, 0.25, 0.1);
  tailOf(m, 0x1a9ac8, -0.4, 0.8);
  return m;
}

export function makeSeahorse(color = 0xff9a2a, dark = 0xd86a10) {
  const m = shape();
  const c = mat(color, dark, 0.15);
  // curled tail, round belly, long snout: a side view laid flat so it reads from above
  for (let i = 0; i < 9; i++) { const a = i * 0.62; const rr = 0.42 - i * 0.035; m.body.add(ball(0.17 - i * 0.012, c, -0.15 + Math.cos(a + 2) * rr, 0, -0.6 + Math.sin(a + 2) * rr, 1, 0.8, 1, 8)); }
  m.body.add(ball(0.36, c, 0.05, 0, -0.1, 0.95, 0.75, 1.2, 14));
  m.body.add(ball(0.22, mat(0xffe09a), 0.17, 0.1, -0.08, 0.8, 0.7, 1.3, 10));
  m.body.add(ball(0.27, c, 0, 0.05, 0.42, 1, 0.9, 1, 12));
  const snout = cyl(0.08, 0.11, 0.42, c, 0.28, 0.05, 0.6, 8); snout.rotation.set(Math.PI / 2, 0, -0.8); m.body.add(snout);
  for (let i = 0; i < 4; i++) m.body.add(cone(0.08, 0.24, mat(dark), -0.34, 0, 0.45 - i * 0.24, 4).rotateZ(Math.PI / 2));
  topEyes(m.body, 0.12, 0.24, 0.48, 0.11);
  return m;
}

export function makeCrab(color = 0xe8503a) {
  const m = shape();
  const c = mat(color);
  m.body.add(ball(0.62, c, 0, 0, 0, 1.25, 0.6, 0.85, 16));
  for (const [x, z] of [[-0.35, -0.15], [0.3, -0.25], [0, -0.05]]) m.body.add(ball(0.14, mat(0xff8a6a), x, 0.34, z, 1.2, 0.4, 1, 8));
  for (const s of [-1, 1]) {
    m.body.add(cyl(0.06, 0.06, 0.3, c, s * 0.24, 0.38, 0.4, 6));
    for (let i = 0; i < 3; i++) { const leg = box(0.6, 0.1, 0.11, c, s * 0.9, -0.1, -0.35 + i * 0.28); leg.rotation.y = s * (0.35 - i * 0.3); m.body.add(leg); }
    const claw = new THREE.Group();
    claw.position.set(s * 0.78, 0.05, 0.4);
    claw.add(ball(0.3, c, s * 0.08, 0, 0.22, 0.85, 0.7, 1.1, 12));
    claw.add(cone(0.12, 0.38, mat(0xffd0b0), s * -0.06, 0.02, 0.6, 6).rotateX(Math.PI / 2));
    claw.add(cone(0.12, 0.38, mat(0xffd0b0), s * 0.22, 0.02, 0.6, 6).rotateX(Math.PI / 2));
    m.body.add(claw);
    m.fins.push(claw);
  }
  topEyes(m.body, 0.24, 0.58, 0.42, 0.15);
  return m;
}

export function makeSquid(color = 0xff6a9a) {
  const m = shape();
  const c = mat(color, 0x80204a, 0.2);
  m.body.add(cone(0.42, 0.95, c, 0, 0, -0.45, 14).rotateX(-Math.PI / 2));
  m.body.add(ball(0.42, c, 0, 0, 0.05, 1, 0.8, 1, 14));
  for (const s of [-1, 1]) m.body.add(cone(0.26, 0.5, c, s * 0.34, 0, -0.62, 4).rotateZ(-s * Math.PI / 2));
  topEyes(m.body, 0.22, 0.25, 0.2, 0.17);
  m.tentacles = [];
  for (let i = 0; i < 6; i++) {
    const t = new THREE.Group();
    t.position.set(-0.3 + i * 0.12, -0.05, 0.38);
    for (let k = 0; k < 4; k++) t.add(ball(0.08 - k * 0.012, c, 0, 0, 0.1 + k * 0.15, 1, 1, 1.7, 6));
    m.body.add(t);
    m.tentacles.push(t);
  }
  return m;
}

export function makeRay(color = 0x5a7ac8) {
  const m = shape();
  const c = mat(color);
  m.body.add(ball(0.55, c, 0, 0, 0, 0.9, 0.45, 1.25, 14));
  for (const s of [-1, 1]) {
    const wing = new THREE.Group();
    wing.position.x = s * 0.35;
    const w = cone(0.62, 1.25, c, s * 0.55, 0, -0.05, 4);
    w.rotation.z = -s * Math.PI / 2;
    w.scale.set(0.2, 1, 1);
    wing.add(w);
    wing.add(ball(0.12, mat(0xbcd8ff), s * 0.45, 0.14, -0.1, 1, 0.4, 1, 8));
    m.body.add(wing);
    m.fins.push(wing);
  }
  topEyes(m.body, 0.22, 0.24, 0.42, 0.14);
  const tail = new THREE.Group(); tail.position.z = -0.65; tail.add(cone(0.08, 1.2, c, 0, 0, -0.55, 6).rotateX(-Math.PI / 2)); m.body.add(tail); m.tail = tail;
  return m;
}

export function makeLantern(color = 0x34407a) {
  const m = shape();
  const c = mat(color, 0x141c50, 0.5);
  m.body.add(ball(0.52, c, 0, 0, 0, 1, 0.85, 1.05, 16));
  m.body.add(box(0.5, 0.08, 0.1, mat(0x100818), 0, -0.02, 0.54));
  for (let i = 0; i < 5; i++) m.body.add(cone(0.035, 0.12, mat(0xffffff), -0.2 + i * 0.1, 0.07, 0.55, 4));
  for (const s of [-1, 1]) {
    m.body.add(ball(0.17, mat(0xfff2a0, 0xffd830, 1), s * 0.24, 0.38, 0.28, 1, 0.9, 1, 10));
    m.body.add(ball(0.075, mat(0x140a10), s * 0.24, 0.53, 0.33, 1, 1, 1, 8));
    const f = ball(0.18, c, s * 0.52, -0.05, -0.05, 1, 0.2, 0.8, 8); m.body.add(f); m.fins.push(f);
  }
  const stalk = cyl(0.035, 0.035, 0.6, c, 0, 0.6, 0.35, 5); stalk.rotation.x = 0.8; m.body.add(stalk);
  m.body.add(ball(0.17, mat(0xa8ffe8, 0x40ffc8, 1), 0, 0.82, 0.62, 1, 1, 1, 10));
  tailOf(m, color, -0.52);
  return m;
}

export function makeArmorFish() {
  const m = shape();
  m.body.add(ball(0.52, mat(0x3aa878), 0, 0, 0, 0.9, 0.75, 1.15, 14));
  topEyes(m.body, 0.24, 0.24, 0.42, 0.15);
  tailOf(m, 0x2a7a58, -0.6, 1.1);
  const shell = new THREE.Group();
  shell.add(ball(0.62, mat(0xe8c49a), 0, 0.22, -0.12, 1.05, 0.75, 1, 12));
  for (let i = -2; i <= 2; i++) { const r = box(0.07, 0.06, 1.15, mat(0xa87a4a), i * 0.22, 0.68 - Math.abs(i) * 0.07, -0.12); r.rotation.y = i * 0.13; shell.add(r); }
  m.body.add(shell);
  m.shell = shell;
  return m;
}

// ---- the ten rivals ------------------------------------------------------------------------------------------------

function crownOn(g, x, y, z, s = 1) {
  const gold = mat(0xffcc33, 0xaa7700, 0.5);
  const c = new THREE.Group();
  c.add(cyl(0.42, 0.46, 0.26, gold, 0, 0, 0, 14));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; c.add(cone(0.12, 0.38, gold, Math.cos(a) * 0.34, 0.3, Math.sin(a) * 0.34, 6)); c.add(ball(0.07, mat([0xff4a6a, 0x4ac8ff][i % 2], 0x400020, 0.5), Math.cos(a) * 0.44, 0, Math.sin(a) * 0.44, 1, 1, 1, 6)); }
  c.position.set(x, y, z); c.scale.setScalar(s);
  g.add(c);
}

function ringOfShield() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: 0x9ff0ff, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.visible = false;
  return m;
}

/** The rival of a reef: { root, body, update(boss, time) }; the octopus also has `tentacles` for its bead instancing. */
export function makeBoss(kind) {
  if (kind === 'octo' || kind === 'king') {
    const o = makeOctopus();
    if (kind === 'king') { crownOn(o.body, 0, 3.55, 0.1, 1.7); o.root.scale.setScalar(1.15); }
    const shield = ringOfShield(); shield.position.y = 1.5; shield.scale.setScalar(2.6); o.root.add(shield);
    o.update = (b, time) => {
      o.tentacles.forEach((segs, i) => segs.forEach((s, k) => { s.rotation.x = Math.sin(b.t * 2.2 + i * 0.8 + k * 0.6) * 0.25; s.rotation.y = Math.cos(b.t * 1.6 + i + k * 0.5) * 0.2; }));
      o.root.rotation.y = Math.sin(b.t * 0.7) * 0.15;
      shield.visible = b.guard;
      shield.rotation.y = time * 2;
    };
    return o;
  }
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const shield = ringOfShield(); shield.position.y = 1; shield.scale.setScalar(2.8); root.add(shield);
  let update = () => {};
  const adopt = (m, s, y = 0.6) => { m.root.scale.setScalar(s); m.root.position.y = y; body.add(m.root); return m; };
  if (kind === 'crab') {
    const m = adopt(makeCrab(0xd8402a), 2.5);
    update = (b, time) => { m.fins.forEach((c, i) => { const up = b.guard ? 1 : 0; c.position.set((i ? 1 : -1) * (0.78 - up * 0.35), 0.05 + up * 0.55, 0.4 + up * 0.25 + Math.sin(time * 6 + i * 3) * 0.08); c.scale.setScalar(1 + up * 0.45); }); body.rotation.z = Math.sin(time * 9) * 0.04; };
  } else if (kind === 'puffer') {
    const m = makePuffer(); adopt(m, 2.5, 1.6); crownOn(body, 0, 3.8, 0, 1.2);
    let s = 1;
    update = (b, time) => { s += ((b.puff || 1) - s) * 0.12; body.scale.setScalar(s); m.tail.rotation.y = Math.sin(time * 8) * 0.5; };
  } else if (kind === 'horse') {
    const m = adopt(makeSeahorse(0xffc02a, 0xd07a00), 3.1, 1.2); crownOn(m.body, 0, 0.55, 0.35, 0.5);
    update = (b, time) => { body.rotation.y = Math.sin(time * 2.4) * 0.22; };
  } else if (kind === 'eel') {
    const hole = cyl(1.8, 2.1, 0.5, mat(0x0a1440), 0, 0.15, 0, 20); root.add(hole);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.32, 8, 24), mat(0x6a7ab0)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.42; root.add(rim);
    const head = new THREE.Group();
    const skin = mat(0x6ac04a, 0x204a10, 0.3);
    const segs = [];
    for (let i = 0; i < 9; i++) { const s = ball(0.85 - i * 0.055, i % 2 ? skin : mat(0x4a9a30, 0x143808, 0.3), 0, 0, 0, 1, 0.9, 1, 12); head.add(s); segs.push(s); }
    const face = new THREE.Group();
    face.add(ball(1.05, skin, 0, 0, 0, 1, 0.85, 1.15, 16));
    topEyes(face, 0.5, 0.65, 0.55, 0.32);
    face.add(box(0.9, 0.14, 0.2, mat(0x401018), 0, -0.1, 1.15));
    for (let i = 0; i < 4; i++) face.add(cone(0.08, 0.22, mat(0xffffff), -0.33 + i * 0.22, -0.02, 1.18, 4).rotateX(Math.PI));
    head.add(face);
    body.add(head);
    let rise = 0;
    update = (b, time) => {
      rise += ((b.hidden ? 0 : 1) - rise) * 0.14;
      head.visible = rise > 0.05;
      head.scale.setScalar(Math.max(0.01, rise));
      face.position.set(Math.sin(time * 2.2) * 0.6, 1.5, 1.4 * rise);
      segs.forEach((s, i) => s.position.set(Math.sin(time * 2.2 - (i + 1) * 0.55) * (0.6 + i * 0.05), 1.5 - i * 0.14, 1.4 * rise - (i + 1) * 0.52));
    };
  } else if (kind === 'shark') {
    const skin = mat(0x6a8aa8); const belly = mat(0xe8f0f8);
    body.position.y = 1;
    body.add(ball(1.05, skin, 0, 0, -0.2, 1, 0.75, 2.1, 18));
    body.add(ball(0.9, belly, 0, -0.25, 0.1, 0.95, 0.6, 1.9, 14));
    body.add(box(3.6, 0.5, 0.8, skin, 0, 0.05, 1.8));
    for (const s of [-1, 1]) {
      body.add(ball(0.5, skin, s * 1.85, 0.05, 1.8, 1, 0.55, 1, 12));
      body.add(ball(0.27, mat(0xffffff), s * 1.9, 0.4, 1.9, 1, 0.9, 1, 10));
      body.add(ball(0.15, mat(0x101018), s * 1.95, 0.6, 2, 1, 1, 1, 8));
      const brow = box(0.7, 0.14, 0.18, mat(0x2a3a50), s * 1.8, 0.62, 1.55); brow.rotation.y = -s * 0.45; body.add(brow);
      const fin = cone(0.55, 1.5, skin, s * 1.35, -0.1, -0.1, 4); fin.rotation.z = -s * Math.PI / 2; fin.rotation.y = s * 0.5; fin.scale.x = 0.25; body.add(fin);
    }
    body.add(cone(0.4, 1.3, skin, 0, 1, -0.3, 4).rotateX(-0.6));
    const tail = new THREE.Group(); tail.position.z = -2.2;
    for (const s of [-1, 1]) { const f = cone(0.4, 1.3, skin, s * 0.5, 0, -0.6, 4); f.rotation.z = -s * Math.PI / 2; f.rotation.y = s * 0.8; f.scale.x = 0.3; tail.add(f); }
    body.add(tail);
    update = (b, time) => { tail.rotation.y = Math.sin(time * (b.charging ? 14 : 5)) * 0.4; body.rotation.y = b.charging ? 0 : Math.sin(time * 0.9) * 0.25; body.rotation.z = b.charging ? Math.sin(time * 20) * 0.08 : 0; };
  } else if (kind === 'angler') {
    const m = adopt(makeLantern(0x4a2a6a), 3, 1.2); crownOn(m.body, 0, 0.5, -0.2, 0.4);
    update = (b, time) => { m.tail.rotation.y = Math.sin(time * 6) * 0.5; body.rotation.y = Math.sin(time * 0.8) * 0.2; };
  } else if (kind === 'squid') {
    const m = adopt(makeSquid(0xb04ae0), 3, 1.2); crownOn(m.body, 0, 0.5, -0.15, 0.42);
    update = (b, time) => { m.tentacles.forEach((t, i) => { t.rotation.y = Math.sin(time * 5 + i) * 0.35; }); const k = 1 + Math.sin(time * 4) * 0.07; m.body.scale.set(k, 1, 2 - k); };
  } else { // the giant nautilus
    const shellA = mat(0xfff0d8); const stripe = mat(0xe8783a);
    body.position.y = 0.5;
    for (let i = 0; i < 16; i++) { const a = i * 0.48; const rr = 1.5 - i * 0.085; const s = 1.15 - i * 0.065; body.add(ball(s, i % 3 === 0 ? stripe : shellA, Math.sin(a) * rr, 0.7 + i * 0.07, -0.6 - Math.cos(a) * rr * 0.75, 1, 0.9, 1, 14)); }
    const face = new THREE.Group();
    face.add(ball(0.9, mat(0xff9ac0), 0, 0.5, 0, 1.15, 0.8, 0.9, 16));
    topEyes(face, 0.42, 1.05, 0.35, 0.33);
    for (let i = 0; i < 7; i++) for (let k = 0; k < 3; k++) face.add(ball(0.16 - k * 0.03, mat(0xffb8d0), -0.9 + i * 0.3, 0.3, 0.8 + k * 0.32, 1, 1, 1.5, 6));
    face.position.z = 1.1;
    body.add(face);
    update = (b, time) => { face.position.z += ((b.guard ? -0.1 : 1.35) - face.position.z) * 0.15; face.position.x = Math.sin(time * 2) * 0.15; };
  }
  return { root, body, update: (b, time) => { shield.visible = b.guard && kind !== 'shell'; shield.rotation.y = time * 2; update(b, time); } };
}
