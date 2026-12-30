// The treasure mine cart (the owner's film 0622): three rails over a flooded temple floor that mirrors the torches,
// mossy stone walls and arches, hanging vines, glowing crystals, beams of moonlight, a stone face over the way, and a
// wooden cart bound with iron and piled with gold.
import * as THREE from 'three';

const geo = { box: new THREE.BoxGeometry(1, 1, 1), ball: new THREE.SphereGeometry(0.5, 12, 9), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 14), gem: new THREE.OctahedronGeometry(0.5), rock: new THREE.DodecahedronGeometry(0.5), cone: new THREE.ConeGeometry(0.5, 1, 8) };
const mats = new Map();
const M = (c, glow = 0, rough = 0.85, metal = 0) => { const k = `${c}|${glow}|${rough}|${metal}`; if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, emissive: glow ? c : 0, emissiveIntensity: glow, roughness: rough, metalness: metal })); return mats.get(k); };
const part = (g, shape, mat, x, y, z, sx, sy, sz) => { const o = new THREE.Mesh(shape, mat); o.position.set(x, y, z); o.scale.set(sx, sy, sz); g.add(o); return o; };
const hash = (a, b) => { const s = Math.sin(a * 91.7 + b * 47.3) * 43758.5453; return s - Math.floor(s); };

export function makeTemple(scene) {
  const root = new THREE.Group(); scene.add(root);
  const SEG = 16, COUNT = 11;
  const stone = [0x5a6258, 0x4c544c, 0x666c5e];
  const moss = M(0x3a6a34), dark = M(0x2a302c);
  const beam = new THREE.MeshBasicMaterial({ color: 0xbfe0d0, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const beamGeo = new THREE.CylinderGeometry(0.5, 1, 1, 16, 1, true);
  const segs = [], flames = [];
  for (let s = 0; s < COUNT; s++) {
    const g = new THREE.Group();
    for (const d of [-1, 1]) {
      // the wall: big blocks, each its own stone, moss on the ledges
      for (let row = 0; row < 6; row++) for (let n = 0; n < 4; n++) {
        const r = hash(s * 7 + n, row * 3 + d);
        part(g, geo.box, M(stone[Math.floor(r * 3)]), d * (8.6 + r * 0.45), 0.7 + row * 1.35, n * 4 + 2 + (row % 2) * 1.6, 1.4, 1.28, 3.85);
        if (r > 0.62) part(g, geo.box, moss, d * (7.9 + r * 0.45), 1.36 + row * 1.35, n * 4 + 2 + (row % 2) * 1.6, 0.5, 0.14, 2.6 * r);
      }
      // a carved pillar with a torch
      part(g, geo.cyl, M(0x6c7262), d * 7.2, 3.4, 8, 1.3, 6.8, 1.3); part(g, geo.box, M(0x7a806c), d * 7.2, 6.9, 8, 1.9, 0.55, 1.9); part(g, geo.box, M(0x7a806c), d * 7.2, 0.35, 8, 1.8, 0.7, 1.8);
      part(g, geo.cyl, M(0x4a2a12), d * 6.4, 3.3, 8, 0.16, 0.9, 0.16);
      const flame = part(g, geo.cone, M(0xffa030, 2.6), d * 6.4, 4.05, 8, 0.42, 0.75, 0.42); flames.push(flame);
      part(g, geo.ball, new THREE.MeshBasicMaterial({ color: 0xff8a20, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }), d * 6.4, 3.95, 8, 1.7, 1.7, 1.7);
      // crystals rising out of the water, and vines from above
      if (hash(s, d) > 0.4) for (let k = 0; k < 4; k++) { const c = part(g, geo.gem, M(k % 2 ? 0x60ffe0 : 0x70c8ff, 1.3, 0.2), d * (6.4 + hash(s, k) * 0.9), 0.3 + k * 0.12, 1.5 + k * 0.45, 0.4, 1.0 + hash(k, s) * 1.1, 0.4); c.rotation.z = d * (hash(k, d) - 0.5); }
      for (let k = 0; k < 7; k++) { const len = 1 + hash(s + k, d) * 2.6; part(g, geo.cyl, moss, d * (7.6 - hash(k, s) * 1.6), 8.6 - len / 2, k * 2.2 + 0.7, 0.09, len, 0.09); part(g, geo.ball, moss, d * (7.6 - hash(k, s) * 1.6), 8.6 - len, k * 2.2 + 0.7, 0.3, 0.45, 0.3); }
    }
    if (s % 2 === 0) { // an arch over the way, high enough to ride under
      part(g, geo.box, M(0x5c6254), 0, 9.2, 0.6, 18, 1.4, 1.6); part(g, geo.box, moss, 0, 8.45, 0.6, 14, 0.16, 1.7);
      if (s % 4 === 0) { part(g, geo.box, M(0x6c7262), 0, 10.6, 0.4, 3.4, 2.2, 1.2); for (const x of [-0.75, 0.75]) part(g, geo.ball, M(0xffc040, 2.4), x, 10.8, -0.25, 0.62, 0.42, 0.2); part(g, geo.box, dark, 0, 9.95, -0.25, 1.7, 0.3, 0.1); }
    } else { const b = part(g, beamGeo, beam, hash(s, 9) * 7 - 3.5, 6, 9, 1.8, 12, 1.8); b.rotation.z = 0.22; }
    // three rails on old sleepers
    for (let k = 0; k < 10; k++) part(g, geo.box, M(0x4a3420), 0, 0.02, k * 1.6 + 0.8, 10.4, 0.1, 0.42);
    for (const x of [-3, 0, 3]) for (const e of [-0.62, 0.62]) part(g, geo.box, M(0x9a9ea6, 0, 0.3, 0.85), x + e, 0.14, SEG / 2, 0.13, 0.13, SEG);
    // the water mirrors the torches
    for (const d of [-1, 1]) for (let k = 0; k < 3; k++) { const q = part(g, geo.box, new THREE.MeshBasicMaterial({ color: k % 2 ? 0x50e0c8 : 0xffa040, transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending, depthWrite: false }), d * (5.4 + k * 0.45), 0.035, 8 + (k - 1) * 0.5, 0.2, 0.01, 4.2); q.renderOrder = 1; }
    root.add(g); segs.push(g);
  }
  const N = 160, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) pos.set([hash(i, 1) * 14 - 7, hash(i, 2) * 7 + 0.3, hash(i, 3) * 60], i * 3);
  const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const motes = new THREE.Points(mg, new THREE.PointsMaterial({ color: 0xffd890, size: 0.09, transparent: true, opacity: 0.8, depthWrite: false }));
  motes.frustumCulled = false; root.add(motes);
  let t = 0;
  return {
    root,
    update(z, dt) {
      t += dt;
      const first = Math.floor((z - 16) / SEG);
      for (let k = 0; k < COUNT; k++) { const n = first + k; segs[((n % COUNT) + COUNT) % COUNT].position.z = n * SEG; }
      flames.forEach((f, i) => { f.scale.y = 0.75 + Math.sin(t * 13 + i * 2.1) * 0.16; });
      motes.position.set(0, Math.sin(t * 0.6) * 0.25, z - 6);
    },
    dispose() { scene.remove(root); mg.dispose(); beamGeo.dispose(); beam.dispose(); },
  };
}

/** The treasure cart, facing +z: the rider stands inside it. */
export function makeCart() {
  const g = new THREE.Group();
  const wood = M(0x8a5626, 0.08), wood2 = M(0x6a3e18, 0.06), iron = M(0x3a3e46, 0, 0.4, 0.8), gold = M(0xffc83a, 0.35, 0.25, 0.8);
  part(g, geo.box, wood2, 0, 0.62, 0, 1.55, 0.14, 1.85);
  for (const [x, z, w, d] of [[0, -0.9, 1.7, 0.12], [0, 0.9, 1.7, 0.12], [-0.8, 0, 0.12, 1.9], [0.8, 0, 0.12, 1.9]]) {
    for (let k = 0; k < 3; k++) part(g, geo.box, k % 2 ? wood2 : wood, x, 0.82 + k * 0.27, z, w, 0.25, d);
    part(g, geo.box, iron, x, 1.52, z, w + 0.06, 0.1, d + 0.06); part(g, geo.box, iron, x, 0.68, z, w + 0.05, 0.1, d + 0.05);
  }
  for (const x of [-0.82, 0.82]) for (const z of [-0.92, 0.92]) { part(g, geo.box, iron, x, 1.1, z, 0.16, 0.96, 0.16); for (const y of [0.74, 1.1, 1.46]) part(g, geo.ball, gold, x, y, z + (z < 0 ? -0.09 : 0.09), 0.11, 0.11, 0.08); }
  // the sun on the back board
  const sun = new THREE.Group(); sun.position.set(0, 1.1, -0.99); g.add(sun);
  part(sun, geo.cyl, gold, 0, 0, 0, 0.46, 0.06, 0.46).rotation.x = Math.PI / 2; part(sun, geo.ball, gold, 0, 0, -0.04, 0.2, 0.2, 0.12);
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; const ray = part(sun, geo.cone, gold, Math.cos(a) * 0.31, Math.sin(a) * 0.31, 0, 0.09, 0.2, 0.04); ray.rotation.z = a - Math.PI / 2; }
  // the treasure: coins heaped at the four corners, a gem or two, a sack
  for (let i = 0; i < 60; i++) { const x = (hash(i, 4) - 0.5) * 1.35, z = (hash(i, 5) - 0.5) * 1.55; if (Math.abs(x) < 0.33 && Math.abs(z) < 0.33) continue; const c = part(g, geo.cyl, gold, x, 1.32 + hash(i, 6) * 0.2, z, 0.24, 0.05, 0.24); c.rotation.set(hash(i, 7) - 0.5, 0, hash(i, 8) - 0.5); }
  part(g, geo.gem, M(0xe83050, 0.7, 0.15), -0.5, 1.62, -0.55, 0.26, 0.3, 0.26); part(g, geo.gem, M(0x30d8a0, 0.7, 0.15), 0.52, 1.58, 0.5, 0.22, 0.26, 0.22);
  part(g, geo.ball, M(0xc8a878), 0.48, 1.55, -0.52, 0.45, 0.5, 0.45); part(g, geo.cone, M(0xc8a878), 0.48, 1.85, -0.52, 0.2, 0.22, 0.2);
  // a lantern on a post and the wheels
  part(g, geo.cyl, iron, -0.86, 1.85, 0.9, 0.08, 0.8, 0.08); part(g, geo.box, M(0xffd070, 2.2), -0.86, 2.32, 0.9, 0.2, 0.26, 0.2); part(g, geo.cone, iron, -0.86, 2.52, 0.9, 0.32, 0.16, 0.32);
  const wheels = [];
  for (const x of [-0.62, 0.62]) for (const z of [-0.56, 0.56]) {
    const w = new THREE.Group(); w.position.set(x, 0.48, z);
    part(w, geo.cyl, iron, 0, 0, 0, 0.62, 0.14, 0.62).rotation.z = Math.PI / 2; part(w, geo.box, gold, x < 0 ? -0.08 : 0.08, 0, 0, 0.02, 0.44, 0.08); part(w, geo.box, gold, x < 0 ? -0.08 : 0.08, 0, 0, 0.02, 0.08, 0.44);
    g.add(w); wheels.push(w);
  }
  g.userData.wheels = wheels;
  return g;
}

/** On the rails: a fallen boulder, a broken stretch of track, stacked chests, and gold coins to scoop up. */
export function makeTempleThing(kind, id) {
  const g = new THREE.Group();
  if (kind === 'rock') { part(g, geo.rock, M(0x7a7e72), 0, 0.55, 0, 1.7, 1.3, 1.4).rotation.y = id; part(g, geo.rock, M(0x66705c), 0.75, 0.25, 0.3, 0.6, 0.5, 0.6); part(g, geo.ball, M(0x3a6a34), -0.2, 1.1, 0, 0.9, 0.24, 0.8); }
  else if (kind === 'hole') { part(g, geo.box, M(0x02060a, 0, 1), 0, 0.2, 0, 1.9, 0.02, 2.6); for (const x of [-0.62, 0.62]) for (const z of [-1.4, 1.4]) { const r = part(g, geo.box, M(0x9a9ea6, 0, 0.3, 0.85), x, 0.34, z, 0.13, 0.13, 0.9); r.rotation.x = z < 0 ? -0.45 : 0.45; } part(g, geo.box, M(0xff5a20, 1.8), 0, 0.5, -1.5, 1.6, 0.08, 0.08); }
  else if (kind === 'crates') { for (const [y, x] of [[0.35, -0.42], [0.35, 0.46], [1.0, 0.02]]) { const c = new THREE.Group(); c.position.set(x, y, 0); g.add(c); part(c, geo.box, M(0x7a4a1c), 0, 0, 0, 0.84, 0.62, 0.8); for (const e of [-0.22, 0.22]) part(c, geo.box, M(0x3a3e46, 0, 0.4, 0.8), 0, e, 0, 0.88, 0.08, 0.84); part(c, geo.ball, M(0xffc83a, 0.5, 0.25, 0.8), 0, 0, -0.42, 0.18, 0.18, 0.1); } }
  else { const gold = M(0xffc83a, 0.55, 0.25, 0.8); part(g, geo.cyl, gold, 0, 0, 0, 0.66, 0.1, 0.66).rotation.x = Math.PI / 2; part(g, geo.gem, M(0xfff0a0, 0.9, 0.2), 0, 0, 0, 0.3, 0.3, 0.24); }
  return g;
}
