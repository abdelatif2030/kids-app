// Models for the swimming race, all built from shapes in code: our animal friends (the otter hero from the game's
// poster, a seal, a duck, a frog, a penguin and a beaver) with bones for swimming, sliding and cheering, the course
// obstacles (buoys, noodles, floating walls, logs, rocks, jellyfish, coral...) and the scenery of twelve places.
import * as THREE from 'three';
import { skinMerge } from '../../cozy_kit/merge_static.js';

const cache = new Map();
export function mat(color, o = {}) {
  const k = `${color}|${JSON.stringify(o)}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0, ...o }));
  return cache.get(k);
}
const glossy = (c) => mat(c, { roughness: 0.22 });
const glow = (c, i = 1) => mat(c, { emissive: c, emissiveIntensity: i });

// geometries are shared (a scene is full of the same few shapes)
const geos = new Map();
const geo = (k, make) => { if (!geos.has(k)) { const g = make(); g.userData.shared = true; geos.set(k, g); } return geos.get(k); };
const G = {
  sphere: (d = 16) => geo(`s${d}`, () => new THREE.SphereGeometry(1, d, Math.max(6, (d * 3) >> 2))),
  cyl: (rt, rb, d = 12) => geo(`c${rt},${rb},${d}`, () => new THREE.CylinderGeometry(rt, rb, 1, d)),
  box: () => geo('b', () => new THREE.BoxGeometry(1, 1, 1)),
  cone: (d = 10) => geo(`k${d}`, () => new THREE.ConeGeometry(1, 1, d)),
  torus: (t, a = Math.PI * 2, d = 24) => geo(`t${t},${a},${d}`, () => new THREE.TorusGeometry(1, t, 8, d, a)),
  capsule: (r, l) => geo(`cap${r},${l}`, () => new THREE.CapsuleGeometry(r, l, 6, 14)),
  rock: (seed) => geo(`r${seed}`, () => {
    const g = new THREE.IcosahedronGeometry(1, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const n = 1 + 0.25 * Math.sin(x * 5.3 + seed) * Math.cos(y * 4.1 + seed * 2) + 0.15 * Math.sin(z * 7 + seed);
      p.setXYZ(i, x * n, y * n, z * n);
    }
    g.computeVertexNormals();
    return g;
  }),
};
function add(parent, g, m, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  o.scale.set(sx, sy, sz);
  o.rotation.set(rx, ry, rz);
  parent.add(o);
  return o;
}
const ball = (p, m, x, y, z, sx, sy, sz, d) => add(p, G.sphere(d), m, x, y, z, sx, sy, sz);
const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (parent) parent.add(g); return g; };
const bone = (parent, x = 0, y = 0, z = 0) => { const b = new THREE.Bone(); b.position.set(x, y, z); parent.add(b); return b; };

const LOOK = {
  otter: { fur: 0x9a5c34, light: 0xf0cfa4, nose: 0x2a1a14, feet: 0x7a4426 },
  seal: { fur: 0x9aa8bc, light: 0xe6ecf6, nose: 0x2a2430, feet: 0x8694aa },
  duck: { fur: 0xffd82e, light: 0xffefa0, nose: 0xff8a14, feet: 0xff8a14 },
  frog: { fur: 0x54c03a, light: 0xd8f28a, nose: 0x2a5a1a, feet: 0x3aa02a },
  penguin: { fur: 0x2a3450, light: 0xfaf8f4, nose: 0xffa01e, feet: 0xffa01e },
  beaver: { fur: 0x86502a, light: 0xd8a870, nose: 0x2a1a10, feet: 0x4a3020 },
};

/** One friend. Neutral pose: swimming on the tummy, head towards -z. Returns the bones to animate. */
export function makeSwimmer(kind = 'otter', cap = 0x2ab8c8, opts = {}) {
  const c = LOOK[kind] ?? LOOK.otter;
  const fur = mat(c.fur), light = mat(c.light), white = glossy(0xffffff), black = glossy(0x14101a), suit = mat(cap, { roughness: 0.5 });
  const root = new THREE.Group();
  const body = bone(root);
  add(body, G.capsule(0.34, 0.5), fur, 0, 0, 0.12, 1, 1, 0.92, Math.PI / 2);
  ball(body, light, 0, -0.1, 0.02, 0.29, 0.27, 0.5);
  // swimsuit with white stripes (the hero wears the striped one from the poster)
  add(body, G.cyl(1, 1, 20), suit, 0, 0, 0.2, 0.352, 0.38, 0.33, Math.PI / 2);
  for (const z of [0.08, 0.3]) add(body, G.cyl(1, 1, 20), white, 0, 0, z, 0.356, 0.07, 0.334, Math.PI / 2);

  const head = bone(body, 0, 0.16, -0.62);
  ball(head, fur, 0, 0, 0, 0.4, 0.37, 0.37, 22);
  const eyeY = kind === 'frog' ? 0.31 : 0.07;
  const eyeX = kind === 'frog' ? 0.19 : 0.15;
  const eyeZ = kind === 'frog' ? -0.18 : -0.31;
  for (const s of [-1, 1]) {
    if (kind === 'frog') ball(head, fur, s * eyeX, 0.29, -0.12, 0.15, 0.15, 0.15);
    ball(head, white, s * eyeX, eyeY, eyeZ, 0.105, 0.125, 0.07, 14);
    ball(head, black, s * eyeX * 0.94, eyeY - 0.005, eyeZ - 0.052, 0.063, 0.08, 0.035, 12);
    ball(head, glow(0xffffff, 0.9), s * eyeX * 0.94 + 0.02, eyeY + 0.035, eyeZ - 0.085, 0.022, 0.022, 0.012, 8);
    ball(head, mat(0xff8a9a, { roughness: 1 }), s * 0.27, -0.09, -0.24, 0.07, 0.045, 0.04, 10); // rosy cheeks
  }
  if (kind === 'duck') {
    ball(head, mat(c.nose, { roughness: 0.4 }), 0, -0.07, -0.41, 0.2, 0.055, 0.16);
    ball(head, mat(0xe06a08), 0, -0.13, -0.38, 0.15, 0.04, 0.12);
  } else if (kind === 'penguin') {
    ball(head, light, 0, -0.02, -0.18, 0.3, 0.29, 0.22);
    add(head, G.cone(), mat(c.nose), 0, -0.07, -0.47, 0.09, 0.2, 0.065, -Math.PI / 2);
  } else if (kind === 'frog') {
    ball(head, light, 0, -0.14, -0.16, 0.31, 0.2, 0.24);
    add(head, G.torus(0.09, Math.PI), mat(c.nose), 0, -0.07, -0.385, 0.18, 0.08, 0.1, 0, 0, Math.PI);
  } else {
    ball(head, light, 0, -0.11, -0.28, 0.21, 0.15, 0.15);
    ball(head, glossy(c.nose), 0, -0.045, -0.425, 0.07, 0.05, 0.045);
    add(head, G.torus(0.16, Math.PI), mat(0x5a2a22), 0, -0.135, -0.43, 0.065, 0.05, 0.05, 0, 0, Math.PI);
    for (const s of [-1, 1]) for (const k of [-1, 1]) add(head, G.cyl(1, 1, 5), white, s * 0.23, -0.09 + k * 0.03, -0.37, 0.005, 0.2, 0.005, 0, 0, Math.PI / 2 - s * k * 0.18);
    if (kind === 'beaver') for (const s of [-1, 1]) add(head, G.box(), white, s * 0.035, -0.22, -0.36, 0.055, 0.08, 0.02);
    if (kind !== 'seal') for (const s of [-1, 1]) { ball(head, fur, s * 0.3, 0.24, 0.02, 0.11, 0.11, 0.06); ball(head, mat(0xe89a8a), s * 0.3, 0.24, -0.03, 0.065, 0.065, 0.03); }
  }
  // swim cap, strap, and goggles pushed up on the head so the big eyes show
  const capY = kind === 'frog' ? 0.06 : 0.12;
  add(head, geo('capdome', () => new THREE.SphereGeometry(1, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.47)), mat(cap, { roughness: 0.35 }), 0, capY - 0.06, 0.03, 0.415, 0.39, 0.4, -0.12);
  const frame = glossy(opts.goggles ?? 0x2a8ae8);
  const lens = mat(0x9fe8ff, { roughness: 0.05, metalness: 0.4, emissive: 0x2a7aa8, emissiveIntensity: 0.35 });
  if (kind !== 'frog') {
    for (const s of [-1, 1]) {
      add(head, G.torus(0.3), frame, s * 0.12, 0.31, -0.22, 0.095, 0.085, 0.095, -0.75);
      ball(head, lens, s * 0.12, 0.31, -0.22, 0.085, 0.07, 0.04);
    }
  }
  add(head, G.torus(0.055), frame, 0, 0.18, 0.01, 0.39, 0.39, 0.39, Math.PI / 2 + 0.32);
  if (opts.flower) {
    const f = group(head, -0.31, 0.25, -0.12);
    for (let i = 0; i < 5; i++) ball(f, mat(0xff4aa0), Math.cos(i * 1.256) * 0.075, Math.sin(i * 1.256) * 0.075, 0, 0.065, 0.065, 0.035, 10);
    ball(f, glow(0xffd23a, 0.4), 0, 0, -0.04, 0.045, 0.045, 0.03, 10);
  }

  const arms = [-1, 1].map((s) => {
    const a = bone(body, s * 0.34, 0.03, -0.22);
    const m = kind === 'duck' || kind === 'penguin' ? (kind === 'duck' ? mat(0xffc814) : fur) : fur;
    add(a, G.capsule(0.085, 0.34), m, s * 0.04, 0, -0.24, 1, 1, 1, Math.PI / 2);
    ball(a, kind === 'otter' || kind === 'beaver' ? light : mat(c.feet), s * 0.05, 0, -0.52, 0.13, 0.055, 0.15);
    return a;
  });
  const legs = [-1, 1].map((s) => {
    const l = bone(body, s * 0.18, -0.03, 0.55);
    add(l, G.capsule(0.095, 0.16), fur, 0, 0, 0.14, 1, 1, 1, Math.PI / 2);
    ball(l, mat(c.feet), s * 0.03, 0, 0.37, 0.13, 0.055, 0.19);
    return l;
  });
  const tail = bone(body, 0, 0.02, 0.66);
  if (kind === 'otter') add(tail, G.cone(), fur, 0, 0, 0.36, 0.16, 0.8, 0.1, Math.PI / 2);
  else if (kind === 'beaver') ball(tail, mat(0x4a2e1c), 0, 0, 0.3, 0.22, 0.05, 0.36);
  else if (kind === 'seal') for (const s of [-1, 1]) ball(tail, mat(c.feet), s * 0.14, 0, 0.22, 0.12, 0.04, 0.22);
  else if (kind !== 'frog') add(tail, G.cone(), fur, 0, 0.04, 0.1, 0.1, 0.26, 0.07, Math.PI / 2 - 0.5);

  // the inflatable ring for the slides (the yellow duck ring of the poster for the hero)
  const float = group(root);
  const fc = opts.floatColor ?? 0xffc81e;
  add(float, G.torus(0.34), mat(fc, { roughness: 0.3 }), 0, -0.22, 0.1, 0.56, 0.62, 0.56, Math.PI / 2);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; ball(float, white, Math.cos(a) * 0.72, -0.16, 0.1 + Math.sin(a) * 0.8, 0.07, 0.04, 0.07, 8); }
  if (opts.duckRing) {
    ball(float, mat(0xffd82e, { roughness: 0.3 }), 0, 0.06, -0.62, 0.22, 0.2, 0.2);
    ball(float, mat(0xff8a14), 0, 0.02, -0.84, 0.12, 0.05, 0.09);
    for (const s of [-1, 1]) ball(float, black, s * 0.09, 0.11, -0.79, 0.03, 0.035, 0.02, 8);
  }
  float.visible = false;

  skinMerge(root, [body, head, ...arms, ...legs, tail], float.children, { unify: true });
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
  return { root, body, head, arms, legs, tail, float, kind };
}

// ---- things on the course -----------------------------------------------------------------------------------------

/** An inflatable striped buoy (or a salt rock in Siwa). */
export function makeBuoy(color, salt) {
  const g = new THREE.Group();
  if (salt) {
    add(g, G.rock(3), mat(0xf4f8ff, { roughness: 0.35, emissive: 0x8090a0, emissiveIntensity: 0.25, flatShading: true }), 0, 0.2, 0, 0.85, 1.1, 0.85);
    add(g, G.cone(5), mat(0xffffff, { roughness: 0.15, flatShading: true }), 0.3, 1.2, 0, 0.3, 0.9, 0.3, 0, 0, -0.25);
    return g;
  }
  ball(g, glossy(color), 0, 0.5, 0, 0.85, 0.9, 0.85, 22);
  for (let i = 0; i < 4; i++) add(g, geo('gore', () => new THREE.SphereGeometry(1.012, 8, 14, 0, Math.PI / 4)), glossy(0xffffff), 0, 0.5, 0, 0.85, 0.9, 0.85, 0, (i * Math.PI) / 2);
  ball(g, glossy(0xffd23a), 0, 1.42, 0, 0.18, 0.12, 0.18, 10);
  add(g, G.torus(0.2), glossy(0xffffff), 0, 0.02, 0, 0.9, 0.9, 0.9, Math.PI / 2);
  return g;
}

/** A swinging pool noodle (or the paddle wheel arm in Faiyum). */
export function makeNoodle(len, wood) {
  const g = new THREE.Group();
  add(g, G.cyl(0.8, 1, 18), wood ? mat(0x9a6a3a) : glossy(0xffd23a), 0, 0.2, 0, 0.75, 0.5, 0.75);
  ball(g, glossy(0xe8342a), 0, 0.7, 0, 0.32, 0.32, 0.32);
  const arm = group(g);
  const cols = wood ? [0x9a6a3a, 0xc89858] : [0xff4a8a, 0x2ab8c8, 0x8ad83a, 0xffa020];
  for (let i = 0; i < 6; i++) add(arm, G.cyl(1, 1), glossy(cols[i % cols.length]), (len / 6) * (i + 0.5), 0.42, 0, 0.24, len / 6, 0.24, 0, 0, Math.PI / 2);
  ball(arm, glossy(cols[0]), len, 0.42, 0, 0.27, 0.27, 0.27);
  if (wood) for (let i = 1; i < 4; i++) add(arm, G.box(), mat(0x7a4a26), (len / 4) * i, 0.3, 0, 0.5, 0.5, 0.12);
  arm.userData.dynamic = true;
  g.userData.arm = arm;
  return g;
}

/** An inflatable floating wall across part of the course. */
export function makeFloatWall(x0, x1) {
  const g = new THREE.Group();
  const w = x1 - x0, mid = (x0 + x1) / 2;
  [0xe8342a, 0xffd23a, 0x2a8ae8].forEach((c, k) => add(g, G.cyl(1, 1, 16), glossy(c), mid, 0.22 + k * 0.33, 0, 0.23, w, 0.28, 0, 0, Math.PI / 2));
  for (const x of [x0, x1]) ball(g, glossy(0xffffff), x, 0.6, 0, 0.4, 0.75, 0.4);
  return g;
}

/** A floating log (or a mangrove root) across the water. */
export function makeLog(x0, x1, root) {
  const g = new THREE.Group();
  const w = x1 - x0, mid = (x0 + x1) / 2;
  add(g, G.cyl(0.9, 1, 12), mat(root ? 0x6a4428 : 0x8a5a30, { flatShading: true }), mid, 0.18, 0, 0.48, w, 0.48, 0, 0, Math.PI / 2);
  for (const x of [x0, x1]) add(g, G.cyl(1, 1, 12), mat(0xe8c890), x, 0.18, 0, 0.4, 0.06, 0.4, 0, 0, Math.PI / 2);
  if (root) for (let x = x0 + 0.5; x < x1; x += 1.4) { add(g, G.cyl(0.6, 1, 6), mat(0x6a4428), x, 0.75, 0, 0.14, 1.3, 0.14, 0, 0, Math.sin(x * 3) * 0.5); ball(g, mat(0x2f8a4a, { flatShading: true }), x + Math.sin(x) * 0.3, 1.45, 0, 0.55, 0.4, 0.55, 7); }
  else for (const x of [x0 + w * 0.3, x0 + w * 0.7]) ball(g, mat(0x52b84a), x, 0.66, 0, 0.3, 0.12, 0.2, 8);
  return g;
}

export function makeRock(color, seed = 1) {
  const g = new THREE.Group();
  add(g, G.rock(seed % 5), mat(color, { flatShading: true, roughness: 0.9 }), 0, 0.15, 0, 1, 0.85, 1, 0, seed);
  add(g, G.rock((seed + 2) % 5), mat(color, { flatShading: true, roughness: 0.9 }), 0.65, -0.05, 0.3, 0.55, 0.5, 0.55, 0, seed * 2);
  add(g, G.torus(0.12), mat(0xffffff, { transparent: true, opacity: 0.7 }), 0, 0.03, 0, 1.25, 1.25, 0.4, Math.PI / 2);
  return g;
}

export function makeDuckToy() {
  const g = new THREE.Group();
  const y = glossy(0xffd82e);
  add(g, G.torus(0.42), y, 0, 0.35, 0, 0.65, 0.65, 0.65, Math.PI / 2);
  ball(g, y, 0, 0.5, 0, 0.5, 0.4, 0.5);
  ball(g, y, 0, 1.1, 0.25, 0.4, 0.4, 0.4);
  ball(g, glossy(0xff8a14), 0, 1.02, 0.66, 0.22, 0.09, 0.18);
  for (const s of [-1, 1]) ball(g, glossy(0x14101a), s * 0.16, 1.2, 0.6, 0.055, 0.07, 0.04, 8);
  add(g, G.cone(), y, 0, 0.75, -0.5, 0.2, 0.4, 0.2, -0.9);
  return g;
}

export function makeLily(flower = true) {
  const g = new THREE.Group();
  add(g, geo('pad', () => new THREE.CylinderGeometry(1, 1, 0.08, 20, 1, false, 0.35, Math.PI * 2 - 0.5)), mat(0x3fae4a, { roughness: 0.6 }), 0, 0.06, 0, 1.25, 1, 1.25);
  add(g, G.torus(0.07), mat(0x6ad060), 0, 0.1, 0, 1.15, 1.15, 0.5, Math.PI / 2);
  if (flower) {
    for (let i = 0; i < 7; i++) add(g, G.sphere(8), mat(0xff8ac0, { emissive: 0x802040, emissiveIntensity: 0.25 }), Math.cos(i * 0.9) * 0.25 + 0.6, 0.25, Math.sin(i * 0.9) * 0.25, 0.22, 0.07, 0.1, 0, -i * 0.9, 0.7);
    ball(g, glow(0xffd23a, 0.5), 0.6, 0.28, 0, 0.14, 0.14, 0.14, 8);
  }
  return g;
}

export function makeBoat(sail = 0xffffff, hull = 0x8a4a26) {
  const g = new THREE.Group();
  add(g, geo('hull', () => new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)), mat(hull), 0, 0.55, 0, 1.1, 0.8, 3);
  add(g, G.torus(0.08), mat(0xf4e0b0), 0, 0.56, 0, 1.12, 3, 1, Math.PI / 2);
  add(g, G.box(), mat(0xc89858), 0, 0.45, 0, 1.8, 0.1, 4.6);
  add(g, G.cyl(1, 1, 8), mat(0x5a3a1a), 0, 2.7, -0.4, 0.09, 4.6, 0.09);
  const tri = geo('sail', () => {
    const s = new THREE.Shape();
    s.moveTo(0, 0); s.quadraticCurveTo(0.9, 2.4, 0.15, 5); s.quadraticCurveTo(-1.1, 2, -2.4, 0.3); s.lineTo(0, 0);
    return new THREE.ShapeGeometry(s, 12);
  });
  add(g, tri, mat(sail, { side: THREE.DoubleSide, emissive: sail, emissiveIntensity: 0.18 }), 0, 0.9, -0.4, 1, 1, 1, 0, Math.PI / 2 - 0.35);
  return g;
}

export function makeGeyser() {
  const g = new THREE.Group();
  add(g, G.torus(0.28), mat(0xc8a878, { flatShading: true }), 0, 0.05, 0, 1.1, 1.1, 1, Math.PI / 2);
  add(g, G.cyl(1, 1, 20), mat(0xbff4ff, { emissive: 0x40a0c0, emissiveIntensity: 0.5, transparent: true, opacity: 0.8 }), 0, 0.06, 0, 1, 0.04, 1);
  const jet = group(g);
  const water = mat(0xe8fbff, { emissive: 0x80c8e8, emissiveIntensity: 0.5, transparent: true, opacity: 0.75, depthWrite: false });
  add(jet, G.cyl(0.5, 1, 14), water, 0, 1.4, 0, 0.75, 2.8, 0.75);
  for (let i = 0; i < 7; i++) ball(jet, water, Math.cos(i * 0.9) * 0.55, 2.8 + (i % 3) * 0.25, Math.sin(i * 0.9) * 0.55, 0.45, 0.4, 0.45, 8);
  jet.userData.dynamic = true;
  g.userData.jet = jet;
  return g;
}

export function makeWhirl() {
  const g = new THREE.Group();
  const m = mat(0xffffff, { emissive: 0x88c8e0, emissiveIntensity: 0.5, transparent: true, opacity: 0.75, depthWrite: false });
  for (let i = 0; i < 3; i++) add(g, G.torus(0.06, Math.PI * 1.5), m, 0, 0.12, 0, 2.4 - i * 0.7, 2.4 - i * 0.7, 1, -Math.PI / 2, 0, i * 2.1);
  return g;
}

/** A glowing arrow pad: swim or slide over it for a burst. */
export function makeBoostPad() {
  const g = new THREE.Group();
  const m = glow(0xffe14a, 0.9);
  for (let i = 0; i < 3; i++) {
    for (const s of [-1, 1]) add(g, G.box(), m, s * 0.42, 0.14, -i * 0.85 + 0.9, 1.05, 0.06, 0.28, 0, s * 0.65);
  }
  return g;
}

export function makeLifeRing() {
  const g = new THREE.Group();
  add(g, G.torus(0.32), glossy(0xff5a2a), 0, 0, 0, 0.75);
  for (let i = 0; i < 4; i++) add(g, G.torus(0.335, 0.6), glossy(0xffffff), 0, 0, 0, 0.75, 0.75, 0.75, 0, 0, (i * Math.PI) / 2);
  return g;
}

/** A scallop shell worth collecting (a pearl inside when under water). */
export function shellGeometry(pearl) {
  return geo(pearl ? 'pearlg' : 'shellg', () => {
    if (pearl) return new THREE.SphereGeometry(0.36, 14, 10);
    const s = new THREE.Shape();
    s.moveTo(-0.14, -0.3);
    for (let i = 0; i <= 5; i++) {
      const a = Math.PI - (i / 5) * Math.PI;
      const m = a + Math.PI / 10;
      if (i === 0) s.lineTo(Math.cos(a) * 0.46, Math.sin(a) * 0.4);
      else s.quadraticCurveTo(Math.cos(m) * 0.56, Math.sin(m) * 0.5, Math.cos(a) * 0.46, Math.sin(a) * 0.4);
    }
    s.lineTo(0.14, -0.3);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 });
    g.center();
    return g;
  });
}

export function makeHoop() {
  const g = new THREE.Group();
  add(g, G.torus(0.13), glow(0xffd23a, 0.85), 0, 0, 0, 1.4);
  for (let i = 0; i < 8; i++) ball(g, glow(0xff6aa8, 0.9), Math.cos(i * 0.785) * 1.4, Math.sin(i * 0.785) * 1.4, 0, 0.17, 0.17, 0.17, 8);
  return g;
}

export function makeBubble() {
  const g = new THREE.Group();
  ball(g, mat(0xbfeeff, { transparent: true, opacity: 0.4, roughness: 0.05, emissive: 0x3a90b8, emissiveIntensity: 0.6, depthWrite: false }), 0, 0, 0, 0.75, 0.75, 0.75, 20);
  ball(g, glow(0xffffff, 0.9), -0.25, 0.3, 0.5, 0.16, 0.12, 0.08, 10);
  add(g, G.torus(0.035), glow(0xcff6ff, 0.8), 0, 0, 0, 0.76);
  return g;
}

export function makeJelly(color) {
  const g = new THREE.Group();
  const m = mat(color, { transparent: true, opacity: 0.72, emissive: color, emissiveIntensity: 0.55, roughness: 0.2, depthWrite: false });
  add(g, geo('dome', () => new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.55)), m, 0, 0, 0, 0.75, 0.7, 0.75);
  const t = group(g);
  for (let i = 0; i < 6; i++) for (let k = 0; k < 3; k++) ball(t, m, Math.cos(i) * 0.4 * (1 - k * 0.1), -0.3 - k * 0.38, Math.sin(i) * 0.4 * (1 - k * 0.1), 0.07, 0.2, 0.07, 6);
  for (const s of [-1, 1]) ball(g, glossy(0x2a1040), s * 0.2, 0.12, 0.7, 0.07, 0.09, 0.05, 8);
  g.userData.tail = t;
  return g;
}

export function makeTurtle(scale = 1) {
  const g = new THREE.Group();
  const skin = mat(0x8ac86a);
  ball(g, mat(0x2f8a5a, { flatShading: true }), 0, 0.12, 0, 1.05, 0.55, 1.25, 9);
  ball(g, mat(0xd8e09a), 0, -0.05, 0, 1.08, 0.3, 1.28, 16);
  ball(g, skin, 0, 0.1, -1.45, 0.42, 0.4, 0.5);
  for (const s of [-1, 1]) { ball(g, glossy(0x14101a), s * 0.25, 0.24, -1.78, 0.07, 0.09, 0.06, 8); ball(g, mat(0xff9aa8), s * 0.3, 0.06, -1.76, 0.08, 0.05, 0.05, 8); }
  const flip = [];
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const f = group(g, sx * 0.85, -0.05, sz * 0.7);
    ball(f, skin, sx * 0.45, 0, sz * 0.15, 0.62, 0.08, 0.26);
    flip.push(f);
  }
  g.userData.flip = flip;
  g.scale.setScalar(scale);
  return g;
}

// ---- scenery ------------------------------------------------------------------------------------------------------

function palm(g) {
  const trunk = mat(0x9a6a3a, { flatShading: true });
  let x = 0, y = 0;
  for (let i = 0; i < 7; i++) { add(g, G.cyl(0.8, 1, 8), trunk, x, y + 0.5, 0, 0.3 - i * 0.017, 1.05, 0.3 - i * 0.017, 0, 0, -0.05 * i); x += 0.05 * i; y += 0.98; }
  const leaf = geo('frond', () => {
    const p = new THREE.PlaneGeometry(1, 1, 2, 8);
    const a = p.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const u = a.getY(i) + 0.5; // 0..1 along the leaf
      const w = a.getX(i) * Math.sin(Math.min(1, u * 1.15) * Math.PI) * 1.1;
      a.setXYZ(i, w, Math.sin(u * Math.PI * 0.8) * 0.28 - u * u * 0.35 - Math.abs(w) * 0.22, -u);
    }
    p.computeVertexNormals();
    return p;
  });
  for (let i = 0; i < 9; i++) add(g, leaf, mat(i % 2 ? 0x2fa848 : 0x56c24a, { side: THREE.DoubleSide }), x, y + 0.1, 0, 1.2, 2.6, 3.4, 0, i * 0.7);
  for (let i = 0; i < 4; i++) ball(g, mat(i % 2 ? 0xd8842a : 0x8a5a2a), x + Math.cos(i * 1.6) * 0.28, y - 0.15, Math.sin(i * 1.6) * 0.28, 0.22, 0.26, 0.22, 10);
}
function column(g, x, h, stone) {
  add(g, G.box(), stone, x, 0.25, 0, 1.7, 0.5, 1.7);
  add(g, G.cyl(0.85, 1, 12), stone, x, h / 2, 0, 0.62, h, 0.62);
  add(g, G.cyl(1, 0.55, 12), stone, x, h + 0.35, 0, 1, 0.7, 1);
  add(g, G.box(), stone, x, h + 0.9, 0, 1.7, 0.4, 1.7);
  for (const k of [0.3, 0.55, 0.8]) add(g, G.torus(0.08), mat(0x2a8a9a), x, h * k, 0, 0.66, 0.66, 0.66, Math.PI / 2);
}

/** Scenery builders by name: each returns one group standing on y = 0. */
export const PROPS = {
  palm(g) { palm(g); },
  palms(g) { palm(g); const b = group(g, 2.2, -0.2, 1.2); palm(b); b.scale.setScalar(0.7); b.rotation.y = 2.4; },
  reeds(g) {
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4, r = 0.25 + (i % 4) * 0.25, h = 1.6 + (i % 3) * 0.55;
      add(g, G.cone(5), mat(i % 2 ? 0x4aae3a : 0x72c648), Math.cos(a) * r, h / 2, Math.sin(a) * r, 0.09, h, 0.09, Math.sin(a) * 0.14, 0, Math.cos(a) * -0.14);
      if (i % 3 === 0) ball(g, mat(0x8a5a2a), Math.cos(a) * r * 1.3, h * 1.02, Math.sin(a) * r * 1.3, 0.12, 0.34, 0.12, 8);
    }
  },
  bush(g) {
    for (let i = 0; i < 5; i++) ball(g, mat(i % 2 ? 0x3a9a48 : 0x54b850, { flatShading: true }), Math.cos(i * 1.4) * 0.7, 0.5, Math.sin(i * 1.4) * 0.7, 0.8, 0.7, 0.8, 8);
    for (let i = 0; i < 14; i++) ball(g, mat(i % 3 ? 0xff4a9a : 0xffd23a), Math.cos(i * 2.4) * 1.15, 0.75 + (i % 4) * 0.18, Math.sin(i * 2.4) * 1.15, 0.16, 0.16, 0.16, 6);
  },
  flowers(g) {
    for (let i = 0; i < 12; i++) { const a = i * 2.4, r = 0.3 + (i % 5) * 0.3; add(g, G.cyl(1, 1, 4), mat(0x4aa03a), Math.cos(a) * r, 0.25, Math.sin(a) * r, 0.025, 0.5, 0.025); ball(g, mat([0xff5a8a, 0xffd23a, 0xffffff, 0xb46aff][i % 4]), Math.cos(a) * r, 0.55, Math.sin(a) * r, 0.17, 0.09, 0.17, 7); }
  },
  rocks(g, c = 0xcaa878) { const m = mat(c, { flatShading: true }); add(g, G.rock(1), m, 0, 0.4, 0, 1.7, 1.2, 1.4); add(g, G.rock(2), m, 1.6, 0.2, 0.5, 1, 0.8, 1); add(g, G.rock(3), m, -1.3, 0.2, -0.6, 0.9, 0.9, 0.9); },
  granite(g) { PROPS.rocks(g, 0xd89a80); add(g, G.rock(4), mat(0xc88a74, { flatShading: true }), 0.2, 1.7, 0.1, 0.9, 0.8, 0.9); },
  umbrella(g, c = 0xff4a5a) {
    add(g, G.cyl(1, 1, 8), mat(0xffffff), 0, 1.4, 0, 0.07, 2.8, 0.07);
    add(g, G.cone(16), mat(c, { roughness: 0.5 }), 0, 3, 0, 2.1, 0.9, 2.1);
    for (let i = 0; i < 4; i++) add(g, geo('wedge', () => new THREE.ConeGeometry(1.012, 1.005, 2, 1, true, 0, Math.PI / 8)), mat(0xffffff, { side: THREE.DoubleSide }), 0, 3, 0, 2.1, 0.9, 2.1, 0, (i * Math.PI) / 2);
    for (const s of [-1, 1]) { add(g, G.box(), mat(0xfff4e0), s * 1.1, 0.5, 0.6, 0.8, 0.15, 1.7); add(g, G.box(), mat(0x3ab8d8), s * 1.1, 0.85, -0.35, 0.8, 0.7, 0.15, -0.5); }
  },
  tower(g, c = 0x2ab8c8) {
    // a water-park slide tower with a twisting tube
    for (const s of [-1, 1]) for (const k of [-1, 1]) add(g, G.cyl(1, 1, 8), mat(0xffffff), s * 1.1, 3.5, k * 1.1, 0.16, 7, 0.16);
    add(g, G.box(), mat(0xffd23a), 0, 7, 0, 3, 0.35, 3);
    add(g, G.cone(12), mat(0xe8342a), 0, 9.2, 0, 2.1, 1.8, 2.1);
    for (const s of [-1, 1]) add(g, G.cyl(1, 1, 8), mat(0xffffff), s * 1.2, 8, 0, 0.08, 2, 0.08);
    const pts = [];
    for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 3.2; const r = 2 + (i / 24) * 1.8; pts.push(new THREE.Vector3(Math.cos(a) * r, 7 - (i / 24) * 6.6, Math.sin(a) * r)); }
    add(g, geo('coil', () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.55, 10)), mat(c, { roughness: 0.3, side: THREE.DoubleSide }), 0, 0, 0);
  },
  tent(g, c = 0xe8483a) { add(g, G.cone(8), mat(c), 0, 1.4, 0, 2.2, 2.8, 2.2); add(g, G.cone(8), mat(0xfff0d0), 0, 2.4, 0, 0.9, 1, 0.9); add(g, G.box(), mat(0x5a2a1a), 0, 0.6, 1.9, 0.9, 1.2, 0.2); ball(g, mat(0xffd23a), 0, 3, 0, 0.18, 0.18, 0.18, 8); },
  house(g, c = 0x3a9ae8) {
    // a Nubian house with a domed roof
    add(g, G.box(), mat(c), 0, 1.4, 0, 3.4, 2.8, 2.8);
    add(g, geo('vault', () => new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2)), mat(0xfff4e0), 0, 2.8, 0, 1.6, 1.1, 1.3);
    add(g, G.box(), mat(0xfff4e0), 0, 0.7, 1.42, 0.9, 1.4, 0.05);
    add(g, G.cyl(1, 1, 16), mat(0xffd23a), 0, 1.4, 1.42, 0.45, 0.05, 0.45, Math.PI / 2);
    for (const s of [-1, 1]) add(g, G.box(), mat(0x1a4a7a), s * 1.15, 1.7, 1.42, 0.55, 0.65, 0.05);
    for (let x = -1.5; x <= 1.5; x += 0.6) add(g, G.cone(4), mat(0xffb030), x, 3, 1.3, 0.22, 0.4, 0.1);
  },
  column(g) { column(g, 0, 6, mat(0xe8c888)); },
  temple(g) { const s = mat(0xe8c888); for (const x of [-4, -1.35, 1.35, 4]) column(g, x, 6.5, s); add(g, G.box(), s, 0, 8.1, 0, 10.4, 0.8, 1.9); add(g, G.box(), mat(0x2a8a9a), 0, 8.65, 0, 10.6, 0.3, 2); },
  obelisk(g) { const s = mat(0xe8b878, { flatShading: true }); add(g, G.cyl(0.65, 1, 4), s, 0, 4.5, 0, 0.9, 9, 0.9, 0, Math.PI / 4); add(g, G.cone(4), mat(0xffd23a, { roughness: 0.25, metalness: 0.6 }), 0, 9.6, 0, 0.6, 1.2, 0.6, 0, Math.PI / 4); },
  pyramid(g) { add(g, G.cone(4), mat(0xe8c078, { flatShading: true }), 0, 6, 0, 10, 12, 10, 0, Math.PI / 4); add(g, G.cone(4), mat(0xfff0c0, { flatShading: true }), 0, 11, 0, 1.75, 2.1, 1.75, 0, Math.PI / 4); },
  statue(g) {
    // a seated stone king, Abu Simbel style
    const s = mat(0xe0a878, { flatShading: true }), d = mat(0xb87850);
    add(g, G.box(), s, 0, 1, 0, 3.4, 2, 3.4);
    for (const x of [-0.7, 0.7]) { add(g, G.box(), s, x, 3, 1.1, 0.9, 2.4, 0.9); add(g, G.box(), s, x, 4.4, 0.4, 0.9, 0.8, 2.2); }
    add(g, G.box(), s, 0, 6, -0.4, 2.4, 2.8, 1.3);
    ball(g, s, 0, 8.1, -0.2, 0.85, 0.95, 0.8);
    add(g, G.cyl(0.55, 1, 4), d, 0, 8.4, -0.45, 1.5, 1.7, 0.8, 0, Math.PI / 4);
    add(g, G.box(), d, 0, 9.4, -0.3, 1.4, 0.35, 1);
    for (const x of [-0.3, 0.3]) ball(g, mat(0x3a2418), x, 8.2, 0.57, 0.11, 0.07, 0.05, 8);
    add(g, G.box(), d, 0, 7.2, 0.5, 0.25, 0.8, 0.25);
  },
  lighthouse(g) {
    for (let i = 0; i < 5; i++) add(g, G.cyl(0.9, 1, 16), mat(i % 2 ? 0xe8342a : 0xfff8f0), 0, 1.2 + i * 2.4, 0, 2.1 - i * 0.22, 2.4, 2.1 - i * 0.22);
    add(g, G.cyl(1, 1, 12), glow(0xfff0a0, 1.2), 0, 13, 0, 0.9, 1.6, 0.9);
    add(g, G.cone(12), mat(0x2a4a6a), 0, 14.4, 0, 1.4, 1.3, 1.4);
    add(g, G.torus(0.1), mat(0x2a4a6a), 0, 12.2, 0, 1.4, 1.4, 1.4, Math.PI / 2);
    add(g, G.rock(2), mat(0x9a8a7a, { flatShading: true }), 0, -0.4, 0, 4, 1.6, 4);
  },
  citadel(g) {
    const s = mat(0xf0d8a8);
    add(g, G.box(), s, 0, 2.2, 0, 9, 4.4, 5);
    for (const x of [-4.5, 4.5]) { add(g, G.cyl(1, 1, 14), s, x, 3.2, 2, 1.5, 6.4, 1.5); add(g, G.cone(14), mat(0xc86a3a), x, 7, 2, 1.7, 1.4, 1.7); }
    add(g, G.box(), s, 0, 5.4, 0, 4, 2.2, 3.6);
    for (let x = -3.5; x <= 3.5; x += 1) add(g, G.box(), s, x, 4.7, 2.4, 0.55, 0.6, 0.3);
    for (const x of [-2.4, 0, 2.4]) add(g, G.box(), mat(0x6a4a2a), x, 2, 2.52, 0.8, 1.5, 0.05);
  },
  balloon(g, c = 0xe8483a) {
    const y = 13;
    ball(g, mat(c, { roughness: 0.45 }), 0, y, 0, 3, 3.4, 3, 24);
    for (let i = 0; i < 4; i++) add(g, geo('gore', () => new THREE.SphereGeometry(1.012, 8, 14, 0, Math.PI / 4)), mat(0xffd23a), 0, y, 0, 3, 3.4, 3, 0, (i * Math.PI) / 2);
    add(g, G.cone(14), mat(c), 0, y - 3.7, 0, 1.5, 1.6, 1.5, Math.PI);
    add(g, G.box(), mat(0x9a6a3a), 0, y - 5.6, 0, 1.2, 1, 1.2);
    for (const s of [-1, 1]) add(g, G.cyl(1, 1, 5), mat(0x5a3a1a), s * 0.6, y - 4.6, 0, 0.04, 1.4, 0.04);
  },
  wheel(g) {
    for (const s of [-1, 1]) add(g, G.box(), mat(0x8a6a3a), s * 1.3, 1.6, 0, 0.45, 3.6, 0.45);
    const w = group(g, 0, 2.8, 0);
    add(w, G.torus(0.07), mat(0x9a6a3a), 0, 0, 0, 2.4);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      add(w, G.box(), mat(0x9a6a3a), Math.cos(a) * 1.2, Math.sin(a) * 1.2, 0, 2.4, 0.13, 0.13, 0, 0, a);
      add(w, G.box(), mat(0xc89858), Math.cos(a) * 2.4, Math.sin(a) * 2.4, 0, 0.6, 0.5, 0.8, 0, 0, a);
    }
    w.userData.dynamic = true;
    g.userData.spin = w;
    add(g, G.cyl(0.85, 1, 10), mat(0xc8b898, { flatShading: true }), 0, 0, 0, 2.2, 0.8, 1.4);
  },
  flamingo(g) {
    const pink = mat(0xff8ab8);
    for (let k = 0; k < 3; k++) {
      const f = group(g, (k - 1) * 1.6, 0, (k % 2) * 1.1);
      for (const s of [-1, 1]) add(f, G.cyl(1, 1, 5), mat(0xe86a90), s * 0.14, 0.7, 0, 0.035, 1.4, 0.035);
      ball(f, pink, 0, 1.6, 0, 0.45, 0.38, 0.65);
      add(f, G.torus(0.2, Math.PI * 1.1), pink, 0, 2.05, -0.5, 0.36, 0.36, 0.36, 0, Math.PI / 2, -0.4);
      ball(f, pink, 0, 2.45, -0.62, 0.15, 0.14, 0.18, 10);
      add(f, G.cone(6), mat(0x2a2a2a), 0, 2.38, -0.86, 0.07, 0.26, 0.07, -Math.PI / 2.4);
      for (const s of [-1, 1]) ball(f, mat(0x14101a), s * 0.11, 2.5, -0.72, 0.03, 0.03, 0.03, 6);
      f.rotation.y = k * 1.9;
    }
  },
  crystals(g) {
    const m = mat(0xf4faff, { roughness: 0.12, metalness: 0.15, emissive: 0x88aac8, emissiveIntensity: 0.28, flatShading: true });
    for (let i = 0; i < 6; i++) { const h = 1.4 + (i % 3) * 1.1; add(g, G.cyl(0.05, 1, 5), m, Math.cos(i * 1.2) * 0.8, h / 2 - 0.2, Math.sin(i * 1.2) * 0.8, 0.5, h, 0.5, Math.sin(i * 1.2) * 0.3, i, Math.cos(i * 1.2) * -0.3); }
    add(g, G.rock(1), m, 0, 0, 0, 1.6, 0.5, 1.6);
  },
  mangrove(g) {
    const wood = mat(0x7a5030);
    for (let i = 0; i < 6; i++) add(g, G.cyl(0.6, 1, 6), wood, Math.cos(i) * 0.9, 0.7, Math.sin(i) * 0.9, 0.16, 1.9, 0.16, Math.sin(i) * -0.65, 0, Math.cos(i) * 0.65);
    add(g, G.cyl(0.7, 1, 8), wood, 0, 2.2, 0, 0.3, 1.8, 0.3);
    for (let i = 0; i < 6; i++) ball(g, mat(i % 2 ? 0x1f7a4a : 0x3a9a50, { flatShading: true }), Math.cos(i * 1.1) * 1.3, 3.4 + (i % 3) * 0.4, Math.sin(i * 1.1) * 1.3, 1.5, 1, 1.5, 9);
  },
  lantern(g, c = 0xffb030) {
    add(g, G.cyl(1, 1, 6), mat(0x3a2a4a), 0, 1.5, 0, 0.1, 3, 0.1);
    add(g, G.box(), glow(c, 1.6), 0, 3.4, 0, 0.6, 0.85, 0.6, 0, 0.78);
    add(g, G.cone(4), mat(0x5a3a2a), 0, 4.05, 0, 0.6, 0.45, 0.6, 0, 0);
    add(g, G.torus(0.1), glow(c, 1), 0, 0.06, 0, 1.4, 1.4, 0.3, Math.PI / 2);
  },
  partyboat(g) {
    add(g, geo('hull', () => new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)), mat(0x2a3a8a), 0, 1.2, 0, 2, 1.6, 5);
    add(g, G.box(), mat(0xfff0d8), 0, 1.8, 0, 2.6, 1.4, 5);
    for (let z = -2; z <= 2; z += 1) for (const s of [-1, 1]) add(g, G.box(), glow(0xffe890, 1.4), s * 1.32, 1.9, z, 0.05, 0.6, 0.55);
    for (let i = 0; i < 11; i++) ball(g, glow([0xff4a8a, 0x4ae8ff, 0xffd23a, 0x8aff6a][i % 4], 1.8), 0, 3.4 - Math.abs(i - 5) * 0.16, (i - 5) * 0.9, 0.18, 0.18, 0.18, 8);
    add(g, G.cyl(1, 1, 6), mat(0xffffff), 0, 3, 0, 0.08, 1.4, 0.08);
  },
  pylon(g) { add(g, G.cyl(0.85, 1, 12), mat(0xf0e4d0), 0, 2, 0, 0.9, 4, 0.9); for (let i = 0; i < 3; i++) add(g, G.torus(0.14), mat([0xe8342a, 0x2a8ae8, 0xffd23a][i]), 0, 1 + i * 1.2, 0, 0.95, 0.95, 0.95, Math.PI / 2); ball(g, mat(0xe8342a), 0, 4.3, 0, 0.6, 0.6, 0.6); },
  coral(g, k = 0) {
    const cols = [0xff5a6a, 0xff9a2a, 0xe84ab0, 0xffd23a, 0x8a5aff, 0x2ad8b8];
    const m = (i) => mat(cols[(k + i) % cols.length], { emissive: cols[(k + i) % cols.length], emissiveIntensity: 0.28 });
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9, h = 1 + (i % 3) * 0.6;
      add(g, G.cyl(0.6, 1, 6), m(0), Math.cos(a) * 0.6, h / 2, Math.sin(a) * 0.6, 0.18, h, 0.18, Math.sin(a) * 0.45, 0, Math.cos(a) * -0.45);
      ball(g, m(0), Math.cos(a) * (0.6 + h * 0.22), h * 0.95, Math.sin(a) * (0.6 + h * 0.22), 0.22, 0.22, 0.22, 8);
    }
    ball(g, m(1), 1.5, 0.3, 0.4, 0.8, 0.6, 0.8, 9);
    add(g, G.sphere(12), m(2), -1.5, 1, 0.2, 0.9, 1.1, 0.12);
    ball(g, m(3), -0.4, 0.12, 1.2, 0.4, 0.14, 0.4, 5);
  },
  searock(g) { const m = mat(0x4a6a8a, { flatShading: true }); add(g, G.rock(2), m, 0, 1, 0, 2, 2.6, 1.8); add(g, G.rock(4), m, 1.4, 0.4, 0.6, 1.3, 1.1, 1.2); ball(g, mat(0xff6a8a), 0.4, 3.2, 0.6, 0.5, 0.3, 0.5, 7); },
  sunken(g) { const s = mat(0x9ab8a0, { flatShading: true }); column(g, 0, 4.5, s); add(g, G.cyl(1, 1, 12), s, 2.2, 0.4, 0.5, 0.6, 2.8, 0.6, 0, 0.4, Math.PI / 2); add(g, G.rock(1), s, -1.6, 0.2, 0.4, 0.9, 0.6, 0.9); },
  amphora(g) { const c = mat(0xc87a4a); for (let i = 0; i < 3; i++) { const a = group(g, (i - 1) * 1.1, 0, (i % 2) * 0.6); ball(a, c, 0, 0.7, 0, 0.55, 0.75, 0.55, 12); add(a, G.cyl(0.7, 1, 10), c, 0, 1.55, 0, 0.26, 0.5, 0.26); add(a, G.torus(0.2), c, 0, 1.8, 0, 0.24, 0.24, 0.24, Math.PI / 2); a.rotation.z = (i - 1) * 0.5; } },
};

export function makeProp(name, ...args) {
  const g = new THREE.Group();
  (PROPS[name] ?? PROPS.rocks)(g, ...args);
  return g;
}

/** The finish (or start) gate: two inflatable posts and a checkered banner. */
export function makeGate(width, checker, color = 0xe8342a) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) {
    for (let i = 0; i < 10; i++) ball(g, glossy(i % 2 ? 0xffffff : color), (s * width) / 2, 0.4 + i * 0.95, 0, 0.6, 0.6, 0.6, 16);
    add(g, G.cone(3), glossy(0xffd23a), (s * width) / 2 + s * 0.7, 10.4, 0, 0.6, 0.9, 0.08, 0, 0, -s * Math.PI / 2);
  }
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 64;
  const x = c.getContext('2d');
  if (checker) for (let i = 0; i < 24; i++) for (let j = 0; j < 3; j++) { x.fillStyle = (i + j) % 2 ? '#14203a' : '#ffffff'; x.fillRect(i * 21.4, j * 21.4, 22, 22); } else { x.fillStyle = '#ffd23a'; x.fillRect(0, 0, 512, 64); x.fillStyle = '#e8342a'; for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(i * 44, 10); x.lineTo(i * 44 + 26, 32); x.lineTo(i * 44, 54); x.fill(); } }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(width - 0.8, 1.3), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
  banner.position.y = 9;
  banner.userData.keepMesh = true;
  g.add(banner);
  return g;
}

/** A puffy cloud for the sky slides. */
export function makeCloud(color = 0xffffff) {
  const g = new THREE.Group();
  const m = mat(color, { emissive: color, emissiveIntensity: 0.45, roughness: 1 });
  for (let i = 0; i < 7; i++) ball(g, m, (i - 3) * 2.1, Math.sin(i * 2) * 0.7, Math.cos(i * 3) * 1.2, 2.6 - Math.abs(i - 3) * 0.4, 1.8 - Math.abs(i - 3) * 0.25, 2, 10);
  return g;
}
