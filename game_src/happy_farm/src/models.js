// Every model is built here from simple shapes: the combine harvester, trailer, barn, grate, crops, rocks, animals,
// fences, trees, house, pond and windmill. Original, cute, bright; Lambert materials keep phones fast.
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const cache = new Map();
export function mat(color, emissive = 0, ei = 1) {
  const k = `${color}|${emissive}|${ei}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshLambertMaterial({ color, emissive, emissiveIntensity: ei }));
  return cache.get(k);
}

function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  return o;
}
function cyl(rt, rb, h, m, x = 0, y = 0, z = 0, seg = 14) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  o.position.set(x, y, z);
  return o;
}
function ball(r, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 12) {
  const o = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg - 4)), m);
  o.position.set(x, y, z);
  o.scale.set(sx, sy, sz);
  return o;
}

/** Bakes every mesh under `root` into one mesh per material (keeps named children apart). */
export function bake(root, keepNames = []) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map();
  const keep = [];
  root.traverse((o) => {
    if (keepNames.includes(o.name)) { keep.push(o); return; }
    if (!o.isMesh || keep.some((k) => isChild(o, k))) return;
    const g = o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a);
    if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
    if (!buckets.has(o.material)) buckets.set(o.material, []);
    buckets.get(o.material).push(g);
  });
  const out = new THREE.Group();
  for (const [m, gs] of buckets) out.add(new THREE.Mesh(mergeGeometries(gs, false), m));
  for (const k of keep) {
    const p = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    k.updateMatrixWorld(true);
    new THREE.Matrix4().multiplyMatrices(inv, k.matrixWorld).decompose(p, q, s);
    k.removeFromParent();
    k.position.copy(p);
    k.quaternion.copy(q);
    k.scale.copy(s);
    out.add(k);
  }
  return out;
}
function isChild(o, parent) {
  for (let p = o.parent; p; p = p.parent) if (p === parent) return true;
  return false;
}

// ---- tractors (the reference film) ------------------------------------------------------------------------------
const rbox = (w, h, d, m, x, y, z, r = 0.14) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); o.position.set(x, y, z); return o; };

/** A lugged farm wheel, merged into a few meshes so it can turn. */
function wheel(r, width, rim) {
  const g = new THREE.Group();
  const black = mat(0x24242b);
  const tyre = cyl(r, r, width, black, 0, 0, 0, 22); tyre.rotation.x = Math.PI / 2; g.add(tyre);
  const lugs = Math.round(r * 22);
  for (let i = 0; i < lugs; i++) {
    const a = (i / lugs) * Math.PI * 2;
    for (const side of [-1, 1]) {
      const l = box(r * 0.16, r * 0.13, width * 0.56, mat(0x17171c), Math.cos(a) * r, Math.sin(a) * r, side * width * 0.23);
      l.rotation.set(0, side * 0.5, a + Math.PI / 2); g.add(l);
    }
  }
  const hub = cyl(r * 0.56, r * 0.56, width + 0.04, mat(rim, 0x333300, 0.15), 0, 0, 0, 18); hub.rotation.x = Math.PI / 2; g.add(hub);
  const cap = cyl(r * 0.2, r * 0.2, width + 0.12, mat(0xdfe3ea), 0, 0, 0, 10); cap.rotation.x = Math.PI / 2; g.add(cap);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const b = cyl(r * 0.05, r * 0.05, width + 0.1, mat(0x6a6a72), Math.cos(a) * r * 0.38, Math.sin(a) * r * 0.38, 0, 6); b.rotation.x = Math.PI / 2; g.add(b); }
  return bake(g);
}

const STYLES = {
  red: { paint: 0xd8262e, dark: 0x8a1218, rim: 0xd9dde4, cab: true, roof: 0xd8262e, hood: 1.45 },
  green: { paint: 0x2f9a45, dark: 0x1d5e2a, rim: 0xffd23a, cab: false, roof: 0x2f9a45, hood: 1.3 },
  yellow: { paint: 0xffc21e, dark: 0xb07a08, rim: 0xd8262e, cab: false, roof: 0xf4f4f4, hood: 1.15, canopy: true },
  white: { paint: 0xf1f3f6, dark: 0x2a63c4, rim: 0x2a63c4, cab: true, roof: 0x2a63c4, hood: 1.6 },
  classic: { paint: 0x2aa6a0, dark: 0x14605c, rim: 0xf4e6c0, cab: false, roof: 0x2aa6a0, hood: 0.95, small: true },
  orange: { paint: 0xf47a1e, dark: 0x9a4208, rim: 0x3a3c44, cab: true, roof: 0x3a3c44, hood: 1.35, tracks: true },
  pink: { paint: 0xf2689c, dark: 0xa8305c, rim: 0xffffff, cab: false, roof: 0xfff0f6, hood: 1.2, canopy: true, flowers: true },
  blue: { paint: 0x1f6fd8, dark: 0x103a78, rim: 0xf4f4f4, cab: true, roof: 0xf4f4f4, hood: 1.7, dual: true },
  purple: { paint: 0x7a3ac8, dark: 0x40187a, rim: 0xffd23a, cab: false, roof: 0x7a3ac8, hood: 1.75, wing: true },
  gold: { paint: 0xe8b020, dark: 0x8a6008, rim: 0xfff2b0, cab: true, roof: 0xfff2b0, hood: 1.55, dual: true, wing: true, shine: true },
};

function makeTractor(cutter, style) {
  const k = STYLES[style];
  const g = new THREE.Group();
  const paint = mat(k.paint, k.paint, k.shine ? 0.45 : 0.12);
  const dark = mat(k.dark);
  const steel = mat(0x3a3c44);
  const glass = mat(0xbfe8ff, 0x4aa6d8, 0.3);
  const chrome = mat(0xdfe3ea);
  const lamp = mat(0xfff6c0, 0xffe680, 0.9);
  // chassis, long rounded hood with a ridge, grille, headlights and front weight
  g.add(box(2.5, 0.3, 0.8, steel, 0, 0.72, 0));
  g.add(rbox(k.hood, 0.62, 0.86, paint, 0.35 + k.hood / 2 - 0.2, 1.18, 0, 0.26));
  g.add(rbox(k.hood * 0.85, 0.14, 0.42, dark, 0.35 + k.hood / 2 - 0.25, 1.52, 0, 0.06));
  const nose = 0.15 + k.hood;
  g.add(box(0.06, 0.4, 0.62, steel, nose + 0.01, 1.14, 0));
  for (let i = 0; i < 4; i++) g.add(box(0.03, 0.035, 0.56, chrome, nose + 0.045, 1.0 + i * 0.095, 0));
  for (const sz of [-1, 1]) g.add(ball(0.085, lamp, nose - 0.04, 1.38, sz * 0.33, 0.7, 1, 1, 10));
  g.add(rbox(0.3, 0.3, 0.7, steel, nose + 0.02, 0.72, 0, 0.07));
  g.add(cyl(0.075, 0.075, 1.15, steel, 0.55, 1.9, -0.5, 10));
  g.add(cyl(0.11, 0.11, 0.14, chrome, 0.55, 2.5, -0.5, 10));
  // operator platform, seat, the farmer and the steering wheel
  g.add(box(1.15, 0.14, 1.25, dark, -0.6, 0.95, 0));
  g.add(box(0.16, 0.55, 0.5, steel, -1.05, 1.32, 0));
  g.add(box(0.3, 0.45, 0.44, mat(0x2a7ae8), -0.75, 1.42, 0));
  g.add(ball(0.21, mat(0xf7cba9), -0.72, 1.86, 0));
  g.add(cyl(0.34, 0.34, 0.05, mat(0xe8c26a), -0.72, 2.03, 0, 16));
  g.add(cyl(0.18, 0.2, 0.18, mat(0xe8c26a), -0.72, 2.12, 0));
  const steer = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 6, 16), steel); steer.position.set(-0.32, 1.55, 0); steer.rotation.set(0, Math.PI / 2, 0); steer.rotateX(-0.5); g.add(steer);
  // rear mudguards: arched over the big wheels
  for (const sz of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const a = 0.35 + (i / 4) * 2.44;
      const f = box(0.5, 0.09, 0.5, paint, -0.7 + Math.cos(a) * 0.98, 0.85 + Math.sin(a) * 0.98, sz * 0.93);
      f.rotation.z = a - Math.PI / 2; g.add(f);
    }
    g.add(ball(0.06, mat(0xff4a3a, 0xff2a1a, 0.6), -1.6, 1.45, sz * 0.93));
  }
  const post = (x, z) => g.add(box(0.07, 1.25, 0.07, steel, x, 1.65, z));
  if (k.cab) {
    for (const sz of [-0.6, 0.6]) { post(-1.12, sz); post(0.02, sz); g.add(box(1.02, 0.95, 0.025, mat(0x9fd8ff, 0x3a86b8, 0.2), -0.55, 1.75, sz * 1.0)); }
    for (const m of g.children.slice(-6)) if (m.geometry.parameters.depth === 0.025) { m.material = m.material.clone(); m.material.transparent = true; m.material.opacity = 0.32; }
    g.add(rbox(1.45, 0.17, 1.42, mat(k.roof), -0.55, 2.34, 0, 0.08));
    g.add(ball(0.1, mat(0xffa81e, 0xff8a00, 0.7), -0.55, 2.5, 0));
  } else if (k.canopy) {
    for (const sz of [-0.55, 0.55]) { post(-1.12, sz); post(0.0, sz); }
    g.add(rbox(1.5, 0.12, 1.4, mat(k.roof), -0.55, 2.38, 0, 0.05));
    g.add(box(1.52, 0.05, 0.3, mat(0xd8262e), -0.55, 2.46, 0));
  } else {
    for (const sz of [-0.55, 0.55]) post(-1.12, sz);
    g.add(box(0.09, 0.09, 1.17, steel, -1.12, 2.3, 0));
  }
  if (k.wing) { // a tail wing and twin exhausts
    for (const sz of [-0.45, 0.45]) g.add(box(0.09, 0.55, 0.09, steel, -1.45, 1.45, sz));
    g.add(rbox(0.42, 0.09, 1.55, paint, -1.5, 1.76, 0, 0.04));
    g.add(cyl(0.075, 0.075, 1.15, steel, 0.55, 1.9, 0.5, 10), cyl(0.11, 0.11, 0.14, chrome, 0.55, 2.5, 0.5, 10));
  }
  if (k.flowers) {
    const petals = [0xffd23f, 0xffffff, 0xff5a7a, 0x7ad0ff];
    for (let i = 0; i < 9; i++) {
      const fx = -1.2 + i * 0.17, col = mat(petals[i % 4], petals[i % 4], 0.3);
      for (const sz of [-0.71, 0.71]) g.add(ball(0.085, col, fx, 2.45, sz, 1, 1, 1, 7));
    }
  }
  // wheels: huge at the back, small in front (tracks, or twin rear wheels, on the big ones)
  const spin = [];
  const axles = k.tracks ? [] : [[-0.7, k.small ? 0.68 : 0.85, 0.46, 0.95], [1.05, k.small ? 0.38 : 0.46, 0.3, 0.72], ...(k.dual ? [[-0.7, 0.85, 0.34, 1.4], [1.05, 0.46, 0.22, 1.02]] : [])];
  if (k.tracks) {
    const rubber = mat(0x26282e);
    for (const sz of [-1, 1]) {
      g.add(rbox(2.7, 0.62, 0.46, rubber, 0.05, 0.36, sz * 0.9, 0.3));
      for (let i = 0; i < 12; i++) g.add(box(0.09, 0.07, 0.5, steel, -1.1 + i * 0.21, 0.69, sz * 0.9), box(0.09, 0.07, 0.5, steel, -1.1 + i * 0.21, 0.04, sz * 0.9));
      for (const [x, r] of [[-0.95, 0.28], [-0.3, 0.2], [0.35, 0.2], [1.05, 0.28]]) { const c = cyl(r, r, 0.08, chrome, x, 0.36, sz * 1.15, 14); c.rotation.x = Math.PI / 2; g.add(c); }
    }
  }
  for (const [x, r, w, z] of axles) {
    for (const sz of [-1, 1]) {
      const wh = wheel(r, w, k.rim);
      wh.name = `wheel${spin.length}`; wh.position.set(x, r, sz * z); wh.userData.r = r;
      spin.push(wh); g.add(wh);
    }
  }
  // grain chute back to the trailer
  const spout = new THREE.Group();
  spout.name = 'spout';
  const pipe = cyl(0.1, 0.1, 1.7, paint, -0.85, 0, 0, 10); pipe.rotation.z = Math.PI / 2; spout.add(pipe);
  spout.position.set(-0.8, 2.55, 0.62); spout.rotation.y = -0.35;
  g.add(spout);
  const root = bake(g, ['spout', ...spin.map((w) => w.name)]);
  return { root, spout: root.children.find((c) => c.name === 'spout'), wheels: spin };
}

/** The cutter in front (width follows the upgrade), shared by the harvester and every tractor. */
/** The wide front mower of the reference film: a red arm with spinning toothed discs. */
function makeDiscs(cutter, x) {
  const header = new THREE.Group();
  header.name = 'header';
  header.position.set(x, 0.2, 0);
  const arm = box(0.16, 0.16, 1, mat(0x8a2a2a), -0.15, 0.22, 0);
  header.add(arm, box(0.9, 0.12, 0.2, mat(0x3a3c44), -0.6, 0.2, 0));
  const steel = mat(0xc8ced6, 0x202428, 0.2), hub = mat(0x8a9098), dark = mat(0x4a5058);
  const discs = [-1.5, -0.5, 0.5, 1.5].map(() => {
    const d = new THREE.Group();
    const plate = cyl(0.34, 0.34, 0.06, steel, 0, 0, 0, 18);
    d.add(plate, cyl(0.12, 0.2, 0.22, hub, 0, 0.12, 0, 10));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; const tooth = box(0.2, 0.04, 0.08, dark, Math.cos(a) * 0.4, -0.01, Math.sin(a) * 0.4); tooth.rotation.y = -a - 0.5; d.add(tooth); }
    header.add(d);
    return d;
  });
  const reel = new THREE.Group(); // nothing to roll; the discs spin instead
  const setWidth = (w) => { arm.scale.z = w; discs.forEach((d, i) => { d.position.set(0.25, 0, (i - 1.5) * (w / 4)); d.scale.setScalar(Math.min(1.25, w / 2.4)); }); };
  setWidth(cutter);
  return { header, reel, setWidth, discs };
}

function makeHeader(cutter, color, x) {
  const paint = mat(color, color, 0.12);
  const header = new THREE.Group();
  header.name = 'header';
  header.position.set(x, 0.42, 0);
  const hb = box(0.6, 0.3, 1, paint, 0, -0.04, 0);
  const teeth = box(0.14, 0.06, 1, mat(0xcfd4da), 0.34, -0.17, 0);
  const sides = [-0.5, 0.5].map((sz) => rbox(0.8, 0.5, 0.07, paint, 0.02, 0.1, sz, 0.03));
  const reel = new THREE.Group();
  reel.position.set(0.22, 0.34, 0);
  const red = mat(0xe8483f);
  const axle = cyl(0.05, 0.05, 1, red, 0, 0, 0, 8); axle.rotation.x = Math.PI / 2; reel.add(axle);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; reel.add(box(0.05, 0.05, 1, red, Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0)); }
  header.add(hb, teeth, ...sides, reel);
  const setWidth = (w) => { hb.scale.z = w; teeth.scale.z = w; sides[0].position.z = -w / 2; sides[1].position.z = w / 2; reel.scale.z = w * 0.95; };
  setWidth(cutter);
  return { header, reel, setWidth };
}

// ---- combine harvester ----------------------------------------------------------------------------------------
// Faces +x (heading 0). Returns { root, reel, header, spout } — the header width follows the cutter upgrade.
export function makeCombine(cutter, style = 'harvester') {
  if (STYLES[style]) {
    const t = makeTractor(cutter, style);
    const h = style === 'green' ? makeDiscs(cutter, 2.15) : makeHeader(cutter, STYLES[style].paint, 2.15);
    t.root.add(h.header);
    return { ...t, ...h };
  }
  const g = new THREE.Group();
  const blue = mat(0x3d8bfd, 0x10306a, 0.25);
  const blueDark = mat(0x2a63c4);
  const yellow = mat(0xffcc33, 0x6a4a00, 0.2);
  const black = mat(0x2b2b33);
  const glass = mat(0xbfe8ff, 0x4aa6d8, 0.35);
  const chrome = mat(0xdfe3ea);
  // body
  g.add(box(2.6, 1.1, 1.7, blue, -0.2, 1.15, 0));
  g.add(box(2.2, 0.35, 1.75, blueDark, -0.3, 0.6, 0));
  g.add(box(1.4, 0.5, 1.5, blue, -0.6, 1.95, 0)); // grain tank
  g.add(box(1.3, 0.12, 1.4, yellow, -0.6, 2.25, 0));
  // cab with glass and the farmer inside
  g.add(box(0.95, 0.9, 1.1, glass, 0.75, 2.05, 0));
  g.add(box(1.1, 0.1, 1.25, blue, 0.75, 2.55, 0));
  g.add(ball(0.2, mat(0xf7cba9), 0.8, 2.05, 0));
  g.add(cyl(0.34, 0.34, 0.05, mat(0xe8c26a), 0.8, 2.24, 0, 16)); // straw hat brim
  g.add(cyl(0.18, 0.2, 0.18, mat(0xe8c26a), 0.8, 2.33, 0));
  g.add(box(0.3, 0.3, 0.42, mat(0xe8483f), 0.78, 1.78, 0)); // red shirt
  // wheels
  for (const sz of [-1, 1]) {
    const w = cyl(0.62, 0.62, 0.42, black, 0.45, 0.62, sz * 0.95, 18);
    w.rotation.x = Math.PI / 2;
    g.add(w);
    const hub = cyl(0.26, 0.26, 0.44, yellow, 0.45, 0.62, sz * 0.96, 12);
    hub.rotation.x = Math.PI / 2;
    g.add(hub);
    const w2 = cyl(0.4, 0.4, 0.34, black, -1.2, 0.42, sz * 0.88, 14);
    w2.rotation.x = Math.PI / 2;
    g.add(w2);
  }
  // exhaust pipe and the grain spout pointing back to the trailer
  g.add(cyl(0.07, 0.07, 0.8, chrome, -0.9, 2.5, -0.55, 8));
  const spout = new THREE.Group();
  spout.name = 'spout';
  const pipe = cyl(0.12, 0.12, 1.8, yellow, 0, 0, 0, 10);
  pipe.rotation.z = Math.PI / 2;
  pipe.position.x = -0.9;
  spout.add(pipe);
  spout.position.set(-0.8, 2.3, 0.5);
  spout.rotation.y = -0.35;
  g.add(spout);
  const root = bake(g, ['spout']);
  // the header (cutter) in front: wide yellow bar with a spinning reel
  const header = new THREE.Group();
  header.name = 'header';
  header.position.set(1.55, 0.45, 0);
  const hb = box(0.7, 0.35, 1, yellow, 0, 0, 0);
  header.add(hb);
  const teeth = box(0.12, 0.06, 1, mat(0xcfd4da), 0.38, -0.13, 0);
  header.add(teeth);
  for (const sz of [-0.5, 0.5]) header.add(box(0.75, 0.5, 0.06, yellow, 0, 0.12, sz));
  const reel = new THREE.Group();
  reel.position.set(0.25, 0.45, 0);
  const axle = cyl(0.05, 0.05, 1, mat(0xe8483f), 0, 0, 0, 8);
  axle.rotation.x = Math.PI / 2;
  reel.add(axle);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const bat = box(0.05, 0.05, 1, mat(0xe8483f), Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0);
    reel.add(bat);
  }
  header.add(reel);
  root.add(header);
  const setWidth = (w) => {
    hb.scale.z = w;
    teeth.scale.z = w;
    header.children[2].position.z = -w / 2;
    header.children[3].position.z = w / 2;
    reel.scale.z = w * 0.95;
  };
  setWidth(cutter);
  return { root, reel, header, spout: root.children.find((c) => c.name === 'spout'), setWidth };
}

// ---- trailer --------------------------------------------------------------------------------------------------
const TRAILER_STYLES = {
  wood: { trim: 0xc62a30, a: 0xc08a4a, b: 0x8a5a2a, rim: 0xffc21e },
  steel: { trim: 0x2a63c4, a: 0x3d8bfd, b: 0x2a6ad0, rim: 0xf4f4f4, solid: true },
  hay: { trim: 0x2f7a3a, a: 0xd9a45a, b: 0xb8823a, rim: 0x2f9a45, bales: true },
  round: { trim: 0xe8eaf0, a: 0xf47a1e, b: 0xd8620e, rim: 0x3a3c44, tub: true },
  party: { trim: 0x7a3ac8, a: 0xf2689c, b: 0x3ad0c0, rim: 0xffd23a, flags: true },
};

export function makeTrailer(style = 'wood') {
  const k = TRAILER_STYLES[style] || TRAILER_STYLES.wood;
  const g = new THREE.Group();
  const red = mat(k.trim, k.trim, 0.12);
  const wood = mat(k.a, k.a, 0.1);
  const woodDark = mat(k.b);
  const steel = mat(0x3a3c44);
  const gold = mat(k.rim, k.rim, 0.2);
  // steel chassis and a wooden bed
  for (const sz of [-0.5, 0.5]) g.add(box(2.3, 0.14, 0.12, steel, 0, 0.58, sz));
  g.add(box(2.2, 0.12, 1.5, woodDark, 0, 0.72, 0));
  // plank sides with gaps, red stakes with gold bolts, a red top rail
  const side = (len, x, z, alongX) => {
    if (k.solid || k.tub) { // one pressed panel, ribbed, leaning out
      const h = k.tub ? 0.62 : 0.72;
      g.add(rbox(alongX ? len : 0.09, h, alongX ? 0.09 : len, wood, x, 0.8 + h / 2, z, k.tub ? 0.04 : 0.03));
      for (let i = 1; i < 5; i++) g.add(box(alongX ? 0.06 : 0.13, h - 0.08, alongX ? 0.13 : 0.06, woodDark, alongX ? x - len / 2 + (i * len) / 5 : x, 0.8 + h / 2, alongX ? z : z - len / 2 + (i * len) / 5));
      g.add(rbox(alongX ? len + 0.08 : 0.13, 0.09, alongX ? 0.13 : len + 0.08, red, x, 0.84 + h, z, 0.04));
      return;
    }
    for (let i = 0; i < 4; i++) g.add(rbox(alongX ? len : 0.07, 0.15, alongX ? 0.07 : len, i % 2 ? wood : woodDark, x, 0.88 + i * 0.18, z, 0.025));
    g.add(rbox(alongX ? len + 0.08 : 0.11, 0.09, alongX ? 0.11 : len + 0.08, red, x, 1.62, z, 0.035));
  };
  for (const sz of [-0.73, 0.73]) {
    side(2.16, 0, sz, true);
    for (const sx of [-1.02, -0.34, 0.34, 1.02]) {
      g.add(box(0.11, 0.98, 0.11, red, sx, 1.14, sz * 1.04));
      for (const y of [0.92, 1.44]) g.add(ball(0.035, gold, sx, y, sz * 1.13, 1, 1, 1, 6));
    }
  }
  for (const sx of [-1.08, 1.08]) side(1.46, sx, 0, false);
  // tail gate chains, lamps and a number plate
  for (const sz of [-0.55, 0.55]) g.add(ball(0.075, mat(0xff4a3a, 0xff2a1a, 0.7), -1.17, 0.74, sz));
  g.add(box(0.03, 0.18, 0.44, mat(0xf6f6f0), -1.16, 0.74, 0));
  g.add(box(0.04, 0.05, 0.3, steel, -1.175, 0.74, 0));
  // drawbar (A frame) with a hitch ring
  for (const sz of [-1, 1]) { const arm = box(1.05, 0.08, 0.08, steel, 1.55, 0.6, sz * 0.23); arm.rotation.y = sz * 0.42; g.add(arm); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.035, 6, 14), steel); ring.position.set(2.08, 0.6, 0); ring.rotation.x = Math.PI / 2; g.add(ring);
  // two axles of lugged wheels under arched mudguards
  for (const sz of [-0.9, 0.9]) {
    for (const x of [-0.55, 0.28]) { const w = wheel(0.4, 0.26, k.rim); w.position.set(x, 0.4, sz); g.add(w); }
    g.add(rbox(1.75, 0.07, 0.34, red, -0.14, 0.87, sz, 0.03));
    for (const x of [-1.05, 0.78]) { const flap = box(0.3, 0.06, 0.34, red, x, 0.75, sz); flap.rotation.z = x < 0 ? 0.75 : -0.75; g.add(flap); }
  }
  if (k.tub) for (const sz of [-0.8, 0.8]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 2.1, 18), wood); c.rotation.z = Math.PI / 2; c.position.set(0, 0.95, sz * 0.9); g.add(c); }
  if (k.bales) for (const [x, y] of [[-1.02, 1.82], [1.02, 1.82]]) for (const sz of [-0.42, 0.42]) { g.add(box(0.14, 0.2, 0.1, red, x, y - 0.14, sz)); g.add(rbox(0.3, 0.3, 0.55, mat(0xe8c24a, 0x5a4208, 0.2), x, y + 0.08, sz, 0.08)); }
  if (k.flags) {
    const tints = [0xff4a6a, 0xffd23f, 0x3ad06a, 0x3ab0ff, 0xb45aff];
    for (const sz of [-0.82, 0.82]) for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.22, 3), mat(tints[i % 5], tints[i % 5], 0.35)); f.rotation.x = Math.PI; f.position.set(-1.0 + i * 0.25, 1.55, sz); g.add(f); }
    for (const sx of [-1.05, 1.05]) { g.add(box(0.05, 0.9, 0.05, steel, sx, 2.0, 0.7)); g.add(ball(0.16, mat(tints[sx < 0 ? 0 : 3], tints[sx < 0 ? 0 : 3], 0.4), sx, 2.55, 0.7, 1, 1.2, 1, 10)); }
  }
  const root = bake(g);
  // the grain heap inside: grows with the load
  const fill = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1, 1.35), mat(0xf2c14e, 0x6a4a00, 0.25));
  fill.position.y = 0.78;
  fill.scale.y = 0.001;
  root.add(fill);
  const heap = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xf6cf60, 0x6a4a00, 0.25));
  heap.scale.set(1.0, 0.001, 0.66);
  root.add(heap);
  const setFill = (f) => {
    const h = 0.05 + f * 0.62;
    fill.scale.y = Math.max(0.001, h);
    fill.position.y = 0.78 + h / 2;
    heap.position.y = 0.78 + h;
    heap.scale.y = f > 0.02 ? 0.12 + f * 0.25 : 0.001;
  };
  return { root, setFill };
}

// ---- barn, grate, arrow, products -------------------------------------------------------------------------------
export function makeBarn(look) {
  const g = new THREE.Group();
  const red = look ? mat(look.barn, look.barn, 0.12) : mat(0xd9363e, 0x40080a, 0.25);
  const white = mat(0xffffff);
  const roof = mat(look ? look.roof : 0x5a4a42);
  g.add(box(7, 4, 5, red, 0, 2, 0));
  // gable roof
  const shape = new THREE.Shape([new THREE.Vector2(-3.8, 0), new THREE.Vector2(3.8, 0), new THREE.Vector2(0, 2.4)]);
  const gable = new THREE.ExtrudeGeometry(shape, { depth: 5.4, bevelEnabled: false });
  gable.translate(0, 4, -2.7);
  g.add(new THREE.Mesh(gable, roof));
  const front = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-3.5, 0), new THREE.Vector2(3.5, 0), new THREE.Vector2(0, 2.1)]), { depth: 0.05, bevelEnabled: false });
  front.translate(0, 4, 2.5);
  g.add(new THREE.Mesh(front, red));
  // big door with the white X, white trim
  g.add(box(2.6, 2.8, 0.1, mat(look ? look.door : 0xb52a31), 0, 1.4, 2.53));
  const x1 = box(0.18, 3.6, 0.06, white, 0, 1.4, 2.6);
  x1.rotation.z = 0.75;
  const x2 = box(0.18, 3.6, 0.06, white, 0, 1.4, 2.6);
  x2.rotation.z = -0.75;
  g.add(x1, x2);
  g.add(box(2.9, 0.18, 0.1, white, 0, 2.85, 2.6), box(0.18, 2.9, 0.1, white, -1.36, 1.4, 2.6), box(0.18, 2.9, 0.1, white, 1.36, 1.4, 2.6));
  g.add(box(0.9, 0.9, 0.1, white, 0, 4.9, 2.58), box(0.7, 0.7, 0.1, mat(0x2b2b33), 0, 4.9, 2.62));
  return bake(g);
}

export function makeGrate(w, d) {
  const g = new THREE.Group();
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#2f3540';
  x.fillRect(0, 0, 128, 128);
  x.fillStyle = '#4a5260';
  for (let i = 8; i < 128; i += 14) x.fillRect(i, 10, 6, 108);
  for (let i = 0; i < 128; i += 16) {
    x.fillStyle = (i / 16) % 2 ? '#ffcc33' : '#222';
    x.fillRect(i, 0, 16, 8);
    x.fillRect(i, 120, 16, 8);
    x.fillRect(0, i, 8, 16);
    x.fillRect(120, i, 8, 16);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map: t }));
  p.rotation.x = -Math.PI / 2;
  p.position.y = 0.04;
  g.add(p);
  return g;
}

export function makeArrow() {
  const g = new THREE.Group();
  const y = mat(0xffcc33, 0xffaa00, 0.6);
  g.add(box(0.5, 1.0, 0.5, y, 0, 1.2, 0));
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.9, 4), y);
  head.rotation.x = Math.PI;
  head.rotation.y = Math.PI / 4;
  head.position.y = 0.3;
  g.add(head);
  return g;
}

export function makeHayBale() {
  const b = cyl(0.55, 0.55, 0.9, mat(0xe8c25a, 0x4a3500, 0.15), 0, 0.55, 0, 14);
  b.rotation.x = Math.PI / 2;
  const g = new THREE.Group();
  g.add(b);
  for (const z of [-0.2, 0.2]) {
    const band = cyl(0.56, 0.56, 0.06, mat(0xb5541a), 0, 0.55, z, 14);
    band.rotation.x = Math.PI / 2;
    g.add(band);
  }
  return bake(g);
}
export function makeSack(color = 0xfaf6ea) {
  const g = new THREE.Group();
  g.add(ball(0.38, mat(color), 0, 0.35, 0, 1, 1.1, 0.8));
  g.add(cyl(0.12, 0.18, 0.18, mat(color), 0, 0.78, 0));
  g.add(box(0.3, 0.04, 0.02, mat(0xd9363e), 0, 0.4, 0.31));
  return bake(g);
}

// ---- crops (one small model each, drawn many times with instancing) --------------------------------------------
function geoOf(group) {
  group.updateMatrixWorld(true);
  const parts = new Map();
  group.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone().applyMatrix4(o.matrixWorld);
    for (const a of Object.keys(g.attributes)) if (!['position', 'normal'].includes(a)) g.deleteAttribute(a);
    if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
    // vertex colour from the material, so a crop is ONE draw
    const col = new THREE.Color(o.material.color);
    const n = g.attributes.position.count;
    const cols = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) cols.set([col.r, col.g, col.b], i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    parts.set(parts.size, g);
  });
  return mergeGeometries([...parts.values()], false);
}

export function cropGeometry(kind) {
  const g = new THREE.Group();
  if (kind === 'wheat') {
    const stalk = mat(0xd9a63a);
    const ear = mat(0xf5c84c);
    for (const [x, z, h] of [[-0.1, -0.08, 0.95], [0.1, 0.05, 1.05], [0, 0.12, 0.85], [0.12, -0.12, 0.9], [-0.12, 0.12, 1.0]]) {
      g.add(cyl(0.018, 0.022, h, stalk, x, h / 2, z, 4));
      g.add(ball(0.05, ear, x, h + 0.1, z, 1, 2.6, 1, 5));
    }
  } else if (kind === 'corn') {
    const green = mat(0x5aa63a);
    const leaf = mat(0x6cbf45);
    g.add(cyl(0.04, 0.06, 1.6, green, 0, 0.8, 0, 5));
    for (let i = 0; i < 4; i++) {
      const l = box(0.55, 0.02, 0.12, leaf, 0.22, 0.45 + i * 0.3, 0);
      l.rotation.y = i * 1.6;
      l.rotation.z = -0.5;
      g.add(l);
    }
    g.add(ball(0.08, mat(0xf7d34a), 0.08, 1.0, 0, 1, 2.4, 1, 6));
    g.add(cyl(0.02, 0.04, 0.3, mat(0xe0c06a), 0, 1.75, 0, 4));
  } else {
    const green = mat(0x4f9a35);
    g.add(cyl(0.035, 0.05, 1.4, green, 0, 0.7, 0, 5));
    g.add(box(0.35, 0.02, 0.16, mat(0x63b544), 0.12, 0.6, 0));
    const head = new THREE.Group();
    head.position.set(0.05, 1.42, 0);
    head.rotation.z = -0.5;
    const disc = cyl(0.26, 0.26, 0.05, mat(0xffc928), 0, 0, 0, 12);
    head.add(disc);
    head.add(cyl(0.14, 0.14, 0.07, mat(0x6b3f1d), 0, 0.02, 0, 10));
    g.add(head);
  }
  return geoOf(g);
}

export function stubbleGeometry() {
  const g = new THREE.Group();
  const m = mat(0xc9a14a);
  for (const [x, z] of [[-0.12, -0.1], [0.1, 0.08], [0, 0.14], [0.13, -0.12], [-0.1, 0.12], [0.02, -0.02]]) g.add(cyl(0.02, 0.025, 0.14, m, x, 0.07, z, 4));
  return geoOf(g);
}

// ---- nature and animals ------------------------------------------------------------------------------------------
export function makeRock() {
  const g = new THREE.Group();
  const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 0), mat(0x8d949e, 0x1a1d22, 0.2));
  r.scale.set(1, 0.65, 0.9);
  r.position.y = 0.35;
  r.rotation.y = 0.6;
  g.add(r);
  g.add(ball(0.32, mat(0x9aa2ad), 0.6, 0.2, 0.3, 1, 0.7, 1, 6));
  g.add(ball(0.35, mat(0x6fae3f), -0.1, 0.72, 0, 1.2, 0.25, 1, 6)); // moss
  return bake(g);
}

let _treeN = 0;
const _tinted = new Map(); // one copy of each pack material per leaf colour
function tint(m, leaf) {
  if (!/green/i.test(m.name || '')) return m;
  const k = `${m.uuid}|${leaf}`;
  if (!_tinted.has(k)) { const c = m.clone(); c.color.set(leaf); _tinted.set(k, c); }
  return _tinted.get(k);
}

// ---- full, natural vegetation (the reference film) -----------------------------------------------------------------
function paintGeo(geo, color, lift = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  for (const a of Object.keys(g.attributes)) if (!['position', 'normal'].includes(a)) g.deleteAttribute(a);
  const c = new THREE.Color(color), n = g.attributes.position.count, cols = new Float32Array(n * 3);
  const p = g.attributes.position;
  g.computeBoundingBox();
  const lo = g.boundingBox.min.y, span = Math.max(1e-6, g.boundingBox.max.y - lo);
  for (let i = 0; i < n; i++) { const k = 1 - lift + lift * 2 * ((p.getY(i) - lo) / span); cols.set([c.r * k, c.g * k, c.b * k], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

/** A leafy clump: a ball whose surface is pushed in and out, so the edge reads as leaves, not as a smooth sphere. */
function clump(r, color, x, y, z, seed) {
  const g = new THREE.IcosahedronGeometry(r, 3).toNonIndexed();
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i);
    const h = Math.sin(vx * 12.9898 + vy * 78.233 + vz * 37.719 + seed) * 43758.5453;
    const k = 0.78 + (h - Math.floor(h)) * 0.42;
    p.setXYZ(i, vx * k, vy * k * 0.9, vz * k);
  }
  g.computeVertexNormals();
  g.translate(x, y, z);
  return paintGeo(g, color, 0.28);
}

const _veg = new Map();
/** One merged, vertex-coloured tree (about 4 m): 'oak', 'pine' or 'palm'. */
export function treeGeometry(kind, leaf = 0x3f7a30) {
  const key = `${kind}|${leaf}`;
  if (_veg.has(key)) return _veg.get(key);
  const parts = [];
  const bark = 0x6a4a2e;
  const base = new THREE.Color(leaf);
  const shade = (k) => base.clone().offsetHSL(0, 0, k).getHex();
  if (kind === 'pine') {
    parts.push(paintGeo(new THREE.CylinderGeometry(0.12, 0.2, 1.1, 7).translate(0, 0.55, 0), bark));
    for (let i = 0; i < 5; i++) {
      parts.push(paintGeo(new THREE.ConeGeometry(1.35 - i * 0.23, 1.05, 11).translate(0, 1.35 + i * 0.6, 0), shade(i % 2 ? 0.02 : -0.04), 0.3));
      parts.push(paintGeo(new THREE.ConeGeometry((1.35 - i * 0.23) * 0.55, 0.3, 11).translate(0, 1.8 + i * 0.6, 0), 0xf4f8ff));
    }
  } else if (kind === 'palm') {
    for (let i = 0; i < 7; i++) parts.push(paintGeo(new THREE.CylinderGeometry(0.14, 0.18, 0.55, 8).translate(Math.sin(i * 0.3) * 0.18, 0.27 + i * 0.5, 0), i % 2 ? 0x8a6a40 : 0x76562f));
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2;
      for (let s = 0; s < 4; s++) {
        const leafPart = new THREE.ConeGeometry(0.3 - s * 0.055, 0.66, 4).scale(1, 1, 0.14).rotateZ(-Math.PI / 2 - s * 0.3).translate(0.32 + s * 0.55, -s * s * 0.1, 0).rotateY(a);
        parts.push(paintGeo(leafPart.translate(0.16, 3.65, 0), shade(s * 0.03 - (i % 2) * 0.05)));
      }
    }
  } else {
    parts.push(paintGeo(new THREE.CylinderGeometry(0.16, 0.3, 1.7, 8).translate(0, 0.85, 0), bark, 0.2));
    for (const [a, tilt] of [[0.3, 0.7], [2.4, -0.6], [4.3, 0.55]]) parts.push(paintGeo(new THREE.CylinderGeometry(0.06, 0.11, 1.2, 5).rotateZ(tilt).rotateY(a).translate(0, 1.75, 0), bark));
    const at = [[0, 2.75, 0, 1.05], [0.85, 2.45, 0.2, 0.72], [-0.82, 2.5, -0.15, 0.75], [0.1, 2.35, 0.82, 0.68], [-0.15, 2.45, -0.85, 0.7], [0.45, 3.35, -0.25, 0.66], [-0.45, 3.3, 0.3, 0.62], [0, 3.75, 0, 0.5]];
    at.forEach(([x, y, z, r], i) => parts.push(clump(r, shade([0, 0.05, -0.05][i % 3] + (y - 2.8) * 0.04), x, y, z, i * 9.1)));
  }
  const g = mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p)), false);
  _veg.set(key, g);
  return g;
}
export const vegMaterial = new THREE.MeshLambertMaterial({ vertexColors: true });

/** A grass tuft: thin bent blades, dark at the root and light at the tip. */
export function tuftGeometry(color) {
  const pos = [], col = [];
  const c = new THREE.Color(color);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, r = 0.03 + (i % 4) * 0.045, h = 0.26 + ((i * 7) % 5) * 0.07, lean = 0.1 + (i % 3) * 0.06;
    const x = Math.cos(a) * r, z = Math.sin(a) * r, w = 0.028;
    const sx = -Math.sin(a) * w, sz = Math.cos(a) * w;
    pos.push(x - sx, 0, z - sz, x + sx, 0, z + sz, x + Math.cos(a) * lean, h, z + Math.sin(a) * lean);
    const low = c.clone().multiplyScalar(0.7), tip = c.clone().offsetHSL(0.01, 0, 0.14);
    col.push(low.r, low.g, low.b, low.r, low.g, low.b, tip.r, tip.g, tip.b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const up = new Float32Array(pos.length);
  for (let i = 1; i < up.length; i += 3) up[i] = 1; // lit like the ground it grows on, from both sides
  g.setAttribute('normal', new THREE.BufferAttribute(up, 3));
  return g;
}

export function makeTree(s = 1, leafColor = null, form = 'oak') {
  const kind = (_treeN++ % 3 === 2) ? 'bush' : 'tree';
  if (kind === 'tree') {
    const g = new THREE.Group();
    const m = new THREE.Mesh(treeGeometry(form, leafColor ?? (form === 'pine' ? 0x2f5a44 : [0x3f7a30, 0x4f8a34, 0x356a2e][_treeN % 3])), vegMaterial);
    m.scale.setScalar(s); m.rotation.y = _treeN * 1.7; g.add(m);
    return g;
  }
  if (REAL[kind]) {
    const b = new THREE.Box3().setFromObject(REAL[kind]); const h = (kind === 'tree' ? 3.4 : 1.3) * s;
    const inner = REAL[kind].clone(true); const k = h / Math.max(1e-6, b.max.y - b.min.y);
    inner.scale.setScalar(k); inner.position.y = -b.min.y * k; inner.rotation.y = _treeN * 1.7;
    if (leafColor !== null) inner.traverse((o) => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map((m) => tint(m, leafColor)) : tint(o.material, leafColor); });
    const out = new THREE.Group(); out.add(inner); return out;
  }
  const g = new THREE.Group();
  g.add(cyl(0.18 * s, 0.25 * s, 1.6 * s, mat(0x8a5530), 0, 0.8 * s, 0, 7));
  const leaf = leafColor === null ? mat(0x4caf50, 0x0a3a10, 0.2) : mat(leafColor, leafColor, 0.12);
  g.add(ball(1.1 * s, leaf, 0, 2.2 * s, 0, 1, 0.9, 1, 9));
  g.add(ball(0.8 * s, leafColor === null ? mat(0x66c25a) : leaf, 0.5 * s, 2.7 * s, 0.2 * s, 1, 0.9, 1, 8));
  return g;
}

/** Real low-poly animals (Quaternius Farm Animals, CC0): cow and sheep. Loaded once at start; a missing file keeps the code-built animal. */
const REAL = {};
export async function loadRealAnimals(base) {
  const root = (base || './').replace(/\/?$/, '/') + 'models/';
  const PAINT = { tree: { darkgreen_tree: 0x3f9a3c, green_tree: 0x62bf4a, darkred: 0xe0483a, wood: 0x8a5530 }, bush: { berry: 0xd8344a, green_bush: 0x58b848 }, chicken: { 'material.001': 0xffd23a, 'material.002': 0xff8a1a } }; // the chick comes in plain grey: yellow body, orange beak and feet
  await Promise.all([['cow', 'Cow'], ['sheep', 'Sheep'], ['chicken', 'Chick'], ['tree', 'Apple_4'], ['bush', 'BushBerries_4']].map(async ([kind, file]) => {
    try {
      const mtl = await new Promise((ok, no) => new MTLLoader().setPath(root).load(`${file}.mtl`, ok, undefined, no));
      mtl.preload();
      const obj = await new Promise((ok, no) => new OBJLoader().setMaterials(mtl).setPath(root).load(`${file}.obj`, ok, undefined, no));
      obj.traverse((o) => { if (o.isMesh) { o.material = Array.isArray(o.material) ? o.material.map((m) => { const c = m.clone(); c.flatShading = false; c.shininess = 8; c.specular.setScalar(0.05);
        // the pack's default 0.64 grey looks dull under this game's lighting: brighter, kinder colours
        const nm = (c.name || '').toLowerCase(); if (PAINT[kind] && PAINT[kind][nm] !== undefined) { c.color.set(PAINT[kind][nm]); return c; } c.color.set(nm === 'white' ? 0xfffaf2 : nm === 'black' ? 0x3a3a46 : nm === 'pink' ? 0xff9fb4 : c.color.getHex()); return c; }) : o.material; } });
      REAL[kind] = obj;
    } catch (_) { /* the code-built animal stays */ }
  }));
}

export function makeAnimal(kind) {
  if (REAL[kind]) { // the model's head points to +z; the game's animals face +x
    const inner = REAL[kind].clone(true); inner.scale.setScalar(kind === 'chicken' ? 0.11 : 0.18); inner.rotation.y = Math.PI / 2;
    const out = new THREE.Group(); out.add(inner); return out;
  }
  const g = new THREE.Group();
  if (kind === 'sheep') {
    const wool = mat(0xfaf8f2);
    for (const [x, y, z] of [[0, 0.62, 0], [0.25, 0.65, 0.12], [-0.25, 0.62, -0.1], [0.05, 0.75, -0.15], [-0.15, 0.72, 0.15]]) g.add(ball(0.32, wool, x, y, z, 1, 1, 1, 8));
    g.add(ball(0.2, mat(0x2b2b33), 0.5, 0.75, 0, 1.2, 1, 0.9, 8));
    for (const sz of [-1, 1]) g.add(ball(0.08, mat(0x2b2b33), 0.48, 0.88, sz * 0.18, 1, 0.5, 1.4, 6));
    for (const [x, z] of [[0.25, 0.15], [0.25, -0.15], [-0.25, 0.15], [-0.25, -0.15]]) g.add(cyl(0.05, 0.05, 0.4, mat(0x2b2b33), x, 0.2, z, 6));
  } else if (kind === 'cow') {
    const white = mat(0xffffff);
    const black = mat(0x2b2b33);
    g.add(box(1.4, 0.75, 0.8, white, 0, 0.95, 0));
    g.add(box(0.5, 0.45, 0.82, black, -0.25, 1.05, 0));
    g.add(box(0.3, 0.35, 0.82, black, 0.4, 0.9, 0));
    g.add(box(0.5, 0.5, 0.5, white, 0.85, 1.25, 0));
    g.add(box(0.2, 0.28, 0.46, mat(0xff9fb4), 1.15, 1.13, 0));
    for (const sz of [-1, 1]) g.add(box(0.1, 0.12, 0.18, mat(0xf5e6c8), 0.85, 1.58, sz * 0.22));
    for (const [x, z] of [[0.5, 0.28], [0.5, -0.28], [-0.5, 0.28], [-0.5, -0.28]]) g.add(box(0.16, 0.6, 0.16, white, x, 0.3, z));
  } else {
    g.add(ball(0.26, mat(0xffffff), 0, 0.35, 0, 1.2, 1, 1, 8));
    g.add(ball(0.15, mat(0xffffff), 0.25, 0.6, 0, 1, 1, 1, 8));
    g.add(box(0.1, 0.12, 0.04, mat(0xe8483f), 0.25, 0.78, 0));
    g.add(box(0.1, 0.05, 0.06, mat(0xffaa33), 0.42, 0.6, 0));
    for (const sz of [-1, 1]) g.add(cyl(0.02, 0.02, 0.2, mat(0xffaa33), 0, 0.1, sz * 0.1, 4));
  }
  return bake(g);
}

export function makeHouse() {
  const g = new THREE.Group();
  g.add(box(4.2, 2.6, 3.4, mat(0xfff3e0), 0, 1.3, 0));
  const shape = new THREE.Shape([new THREE.Vector2(-2.5, 0), new THREE.Vector2(2.5, 0), new THREE.Vector2(0, 1.8)]);
  const roof = new THREE.ExtrudeGeometry(shape, { depth: 3.8, bevelEnabled: false });
  roof.translate(0, 2.6, -1.9);
  g.add(new THREE.Mesh(roof, mat(0x3f6bc4)));
  g.add(box(0.9, 1.5, 0.08, mat(0xa0602d), 0, 0.75, 1.72));
  for (const sx of [-1.3, 1.3]) g.add(box(0.8, 0.7, 0.08, mat(0xbfe8ff, 0x4aa6d8, 0.3), sx, 1.6, 1.72));
  g.add(box(0.5, 1.1, 0.5, mat(0xb54a3a), 1.2, 4.0, -0.5));
  return bake(g);
}

export function makeWindmill() {
  const g = new THREE.Group();
  g.add(cyl(0.9, 1.4, 6, mat(0xfff3e0), 0, 3, 0, 10));
  g.add(new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.4, 10), mat(0xd9363e)).translateY(6.7));
  const body = bake(g);
  const blades = new THREE.Group();
  blades.position.set(0, 5.8, 1.15);
  for (let i = 0; i < 4; i++) {
    const b = box(0.5, 3.2, 0.06, mat(0xfaf6ea), 0, 1.6, 0);
    const holder = new THREE.Group();
    holder.rotation.z = (i * Math.PI) / 2;
    holder.add(b);
    blades.add(holder);
  }
  body.add(blades);
  body.userData.blades = blades;
  return body;
}
