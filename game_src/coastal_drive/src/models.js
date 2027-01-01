// Everything that moves in «سباق الطريق الساحلي», built from shapes in code (our own characters): the camper van,
// Fanko the fennec and the eight friends, the animals that cross, the villagers, gulls, dolphins, kites and boats.
// Each is a few meshes with vertex colours; the van's paint has its own materials so the garage can repaint it.
import * as THREE from 'three';
import { Kit } from './geo.js';

const std = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0, ...o });
export const MAT = {
  soft: std(),
  gloss: std({ roughness: 0.25, metalness: 0.15 }),
  glass: std({ roughness: 0.06, metalness: 0.6 }),
  chrome: std({ roughness: 0.18, metalness: 0.85 }),
  lamp: std({ emissive: 0xfff1c0, emissiveIntensity: 0.35, roughness: 0.3 }),
  tail: std({ emissive: 0xff2a1a, emissiveIntensity: 0.5, roughness: 0.3 }),
};
for (const m of Object.values(MAT)) m.userData.shared = true;

const group = (...kids) => { const g = new THREE.Group(); g.add(...kids.filter(Boolean)); return g; };
const built = (fn, mat = MAT.soft) => { const k = new Kit(); fn(k); return k.mesh(mat); };

// ---- the friends -------------------------------------------------------------------------------------------------------

/** big friendly eyes on a head facing +z */
function eyes(k, x, y, z, r = 0.075) {
  for (const s of [-1, 1]) {
    k.ball(0xffffff, r, s * x, y, z, { seg: 10 });
    k.ball(0x1b2030, r * 0.62, s * x * 0.98, y, z + r * 0.62, { seg: 8 });
    k.ball(0xffffff, r * 0.2, s * x * 0.98 + r * 0.2, y + r * 0.25, z + r * 1.18, { seg: 6 });
  }
  for (const s of [-1, 1]) k.ball(0xff9a9a, r * 0.6, s * (x + r * 1.1), y - r * 1.5, z - r * 0.1, { sz: 0.4, sy: 0.6, seg: 8 });
}
const smile = (k, y, z, w = 0.09, color = 0x7a2230) => k.torus(color, w, 0.016, 0, y, z, { rz: Math.PI, arc: Math.PI });

const HEADS = {
  turtle(k) {
    k.ball(0x7cc95a, 0.34, 0, 0, 0);
    eyes(k, 0.13, 0.07, 0.29);
    smile(k, -0.09, 0.33);
    k.dome(0x2f8f6a, 0.24, 0, 0.24, -0.03, { sy: 0.6 });
    k.ball(0xf2c94c, 0.06, 0, 0.4, -0.02);
  },
  duck(k) {
    k.ball(0xffdf3a, 0.33, 0, 0, 0);
    eyes(k, 0.13, 0.08, 0.27);
    k.ball(0xff8a1e, 0.14, 0, -0.07, 0.33, { sx: 1.2, sy: 0.5 });
    k.cone(0xffdf3a, 0.06, 0.2, 0, 0.38, 0, { rz: 0.4 });
    k.torus(0x2f7ad8, 0.22, 0.045, 0, -0.28, 0, { rx: Math.PI / 2 });
  },
  goat(k) {
    k.ball(0xf1ead9, 0.31, 0, 0, 0, { sy: 1.05 });
    k.ball(0xe0d3bc, 0.2, 0, -0.14, 0.2, { sy: 0.8 });
    eyes(k, 0.13, 0.08, 0.26);
    smile(k, -0.18, 0.39, 0.06);
    k.ball(0x5a4636, 0.045, 0, -0.08, 0.4, { sx: 1.4, sy: 0.7 });
    for (const s of [-1, 1]) {
      k.torus(0xc9a26a, 0.15, 0.045, s * 0.17, 0.3, -0.02, { ry: Math.PI / 2, arc: Math.PI * 0.9 });
      k.ball(0xe6d8c0, 0.11, s * 0.38, 0.03, 0, { sx: 1.4, sy: 0.55, rz: -s * 0.35 });
    }
    k.cone(0xf1ead9, 0.07, 0.2, 0, -0.34, 0.2, { rx: Math.PI });
  },
  cat(k) {
    k.ball(0xf59a3c, 0.33, 0, 0, 0, { sx: 1.08 });
    k.ball(0xfff0da, 0.14, 0, -0.12, 0.23, { sx: 1.3, sy: 0.75 });
    eyes(k, 0.14, 0.07, 0.27);
    k.ball(0xff6a7a, 0.035, 0, -0.07, 0.38);
    smile(k, -0.15, 0.35, 0.055);
    for (const s of [-1, 1]) {
      k.cone(0xf59a3c, 0.12, 0.24, s * 0.22, 0.31, 0, { rz: -s * 0.35, seg: 6 });
      k.cone(0xffb9b0, 0.065, 0.14, s * 0.22, 0.31, 0.05, { rz: -s * 0.35, seg: 6 });
      for (const dy of [-0.08, -0.14]) k.box(0xfff6e8, 0.22, 0.012, 0.012, s * 0.33, dy, 0.24, { rz: s * (dy + 0.11) * 2 });
    }
    k.box(0xd77a24, 0.05, 0.13, 0.02, 0, 0.26, 0.24, { rx: -0.6 });
  },
  hedgehog(k) {
    k.ball(0x7a5238, 0.34, 0, 0.02, -0.08);
    for (let i = 0; i < 46; i++) {
      const a = i * 2.399;
      const h = (i / 46) * 1.6 - 0.35;
      const x = Math.cos(a) * Math.cos(h) * 0.34;
      const z = Math.sin(a) * Math.cos(h) * 0.34 - 0.08;
      if (z > 0.08) continue;
      k.cone(i % 3 ? 0x5a3a26 : 0x8a6446, 0.05, 0.17, x * 1.08, Math.sin(h) * 0.36, z * 1.05, { rz: -x * 2.4, rx: (z + 0.08) * 2.4, seg: 5 });
    }
    k.ball(0xf0cfa6, 0.26, 0, -0.07, 0.1);
    k.ball(0xf0cfa6, 0.11, 0, -0.13, 0.31);
    k.ball(0x2a2020, 0.05, 0, -0.1, 0.42);
    eyes(k, 0.11, 0.04, 0.3, 0.062);
    smile(k, -0.2, 0.36, 0.05);
  },
  frog(k) {
    k.ball(0x4cc25a, 0.33, 0, -0.04, 0, { sx: 1.18, sy: 0.88 });
    for (const s of [-1, 1]) {
      k.ball(0x4cc25a, 0.14, s * 0.19, 0.23, 0.08);
      k.ball(0xffffff, 0.1, s * 0.19, 0.25, 0.17);
      k.ball(0x17251a, 0.055, s * 0.19, 0.25, 0.26);
      k.ball(0xff9a9a, 0.06, s * 0.27, -0.07, 0.27, { sz: 0.35, sy: 0.6 });
    }
    k.torus(0x14602a, 0.19, 0.022, 0, -0.03, 0.31, { rz: Math.PI, arc: Math.PI });
    k.ball(0xd8f08a, 0.22, 0, -0.17, 0.12, { sy: 0.6 });
  },
  rabbit(k) {
    k.ball(0xf6f2f0, 0.3, 0, 0, 0);
    for (const s of [-1, 1]) {
      k.ball(0xf6f2f0, 0.1, s * 0.13, 0.46, -0.03, { sy: 2.6, sz: 0.55, rz: -s * 0.16 });
      k.ball(0xffb3c0, 0.055, s * 0.135, 0.47, 0.025, { sy: 3.4, sz: 0.4, rz: -s * 0.16 });
    }
    eyes(k, 0.12, 0.05, 0.25);
    k.ball(0xff7a90, 0.04, 0, -0.07, 0.3);
    for (const s of [-1, 1]) k.box(0xffffff, 0.05, 0.08, 0.02, s * 0.03, -0.17, 0.27);
  },
  parrot(k) {
    k.ball(0x1fa9d8, 0.31, 0, 0, 0);
    k.ball(0xffffff, 0.15, 0, 0.02, 0.21, { sx: 1.5 });
    eyes(k, 0.11, 0.08, 0.3, 0.06);
    k.cone(0xffb21a, 0.11, 0.26, 0, -0.07, 0.38, { rx: Math.PI / 2 + 0.5, seg: 8 });
    for (const [dx, c] of [[-0.09, 0xff4a4a], [0, 0xffd23a], [0.09, 0x4ac25a]]) k.cone(c, 0.05, 0.26, dx, 0.38, -0.04, { rz: -dx * 3, rx: -0.3, seg: 6 });
  },
  fennec(k) {
    k.ball(0xf2c98a, 0.31, 0, 0, 0);
    k.ball(0xfff4e0, 0.16, 0, -0.12, 0.2, { sx: 1.25, sy: 0.8 });
    eyes(k, 0.13, 0.05, 0.26);
    k.ball(0x2a2020, 0.04, 0, -0.08, 0.36);
    smile(k, -0.16, 0.33, 0.055);
    for (const s of [-1, 1]) {
      k.cone(0xf2c98a, 0.17, 0.55, s * 0.29, 0.38, -0.03, { rz: -s * 0.55, seg: 7 });
      k.cone(0xffb9a0, 0.095, 0.38, s * 0.285, 0.37, 0.05, { rz: -s * 0.55, seg: 7 });
    }
    // the driver's red cap
    k.dome(0xe8455a, 0.22, 0, 0.23, -0.02, { sy: 0.65 });
    k.box(0xc4283e, 0.24, 0.03, 0.16, 0, 0.25, -0.24);
  },
};
const BODY = {
  turtle: [0x7cc95a, 0x2f8f6a], duck: [0xffdf3a, 0xffd21a], goat: [0xf1ead9, 0x2a9a8a], cat: [0xf59a3c, 0x3a6ad8], hedgehog: [0xf0cfa6, 0x6a4632],
  frog: [0x4cc25a, 0xffb21a], rabbit: [0xf6f2f0, 0xe8558a], parrot: [0x1fa9d8, 0x1fa9d8], fennec: [0xf2c98a, 0x2f7ad8],
};

export function head(kind) {
  return built((k) => HEADS[kind](k));
}

/** A whole friend standing, about 1.2 high, facing +z; `.arm` waves. */
export function friend(kind) {
  const [skin, shirt] = BODY[kind];
  const body = built((k) => {
    k.ball(shirt, 0.25, 0, 0.42, 0, { sy: 1.15 });
    k.ball(skin, 0.15, 0, 0.4, 0.13, { sy: 1.1, sz: 0.6 });
    for (const s of [-1, 1]) {
      k.cyl(skin, 0.07, 0.07, 0.22, s * 0.12, 0.13, 0, { seg: 8 });
      k.ball(skin, 0.1, s * 0.13, 0.04, 0.05, { sy: 0.5, sz: 1.3 });
    }
    k.cyl(skin, 0.055, 0.065, 0.32, -0.28, 0.42, 0.02, { rz: -0.6, seg: 8 });
    k.ball(skin, 0.075, -0.37, 0.28, 0.02);
    if (kind === 'turtle') { k.ball(0x2f8f6a, 0.3, 0, 0.45, -0.14, { sz: 0.7 }); for (const [dx, dy] of [[0, 0.16], [-0.14, -0.02], [0.14, -0.02], [0, -0.16]]) k.ball(0x5ac08a, 0.08, dx, 0.45 + dy, -0.33, { sz: 0.4 }); }
    // a little backpack: they are going on a trip
    else k.soft(0xe8455a, 0.3, 0.34, 0.16, 0, 0.46, -0.25, { r: 0.07 });
  });
  const h = head(kind);
  h.position.set(0, 0.92, 0.02);
  const arm = new THREE.Group();
  arm.position.set(0.22, 0.56, 0.02);
  arm.add(built((k) => { k.cyl(skin, 0.055, 0.065, 0.34, 0.11, 0.12, 0, { rz: -0.75, seg: 8 }); k.ball(skin, 0.085, 0.23, 0.26, 0); }));
  const g = group(body, h, arm);
  g.userData = { arm, head: h };
  return g;
}

// ---- animals that cross ------------------------------------------------------------------------------------------------

function duckBody(k, s, color) {
  k.ball(color, 0.3 * s, 0, 0.3 * s, 0, { sz: 1.3, sy: 0.85 });
  k.cone(color, 0.14 * s, 0.3 * s, 0, 0.4 * s, -0.42 * s, { rx: -1.9 });
  for (const d of [-1, 1]) { k.ball(color === 0xffdf3a ? 0xf2c31a : 0xe8e4da, 0.19 * s, d * 0.23 * s, 0.33 * s, -0.04 * s, { sx: 0.4, sz: 1.4 }); k.box(0xff8a1e, 0.12 * s, 0.04, 0.22 * s, d * 0.12 * s, 0.03, 0.06 * s); }
  k.ball(color, 0.2 * s, 0, 0.68 * s, 0.26 * s);
  k.ball(0xff8a1e, 0.085 * s, 0, 0.63 * s, 0.45 * s, { sx: 1.2, sy: 0.55 });
  for (const d of [-1, 1]) { k.ball(0x1b2030, 0.035 * s, d * 0.1 * s, 0.73 * s, 0.43 * s, { seg: 6 }); }
}

export function duckFamily() {
  const g = new THREE.Group();
  const mama = built((k) => duckBody(k, 1.5, 0xf6f4ee));
  g.add(mama);
  g.userData.parts = [mama];
  for (let i = 0; i < 4; i++) {
    const d = built((k) => duckBody(k, 0.8, 0xffdf3a));
    d.position.z = -1.05 - i * 0.72;
    g.add(d);
    g.userData.parts.push(d);
  }
  return g;
}

export function goatBig() {
  const g = group(built((k) => {
    k.soft(0xf1ead9, 0.75, 0.62, 1.25, 0, 0.88, 0, { r: 0.28 });
    for (const [x, z] of [[-0.24, 0.42], [0.24, 0.42], [-0.24, -0.42], [0.24, -0.42]]) { k.cyl(0xe6d8c0, 0.09, 0.08, 0.6, x, 0.34, z, { seg: 8 }); k.cyl(0x4a3a2a, 0.09, 0.1, 0.1, x, 0.05, z, { seg: 8 }); }
    k.cone(0xf1ead9, 0.08, 0.26, 0, 1.22, -0.66, { rx: -0.7 });
    k.ball(0xb98a5a, 0.24, 0.24, 1.02, -0.2, { sx: 0.7, sz: 1.3 });
    k.cyl(0xf1ead9, 0.17, 0.2, 0.42, 0, 1.22, 0.55, { rx: 0.5, seg: 8 });
  }));
  const h = head('goat');
  h.scale.setScalar(1.3);
  h.position.set(0, 1.55, 0.78);
  g.add(h);
  g.userData.parts = [g.children[0], h];
  return g;
}

export function camel() {
  const g = group(built((k) => {
    const c = 0xd8a862;
    k.ball(c, 0.62, 0, 1.75, -0.05, { sz: 1.55, sx: 0.85 });
    k.ball(0xc8944e, 0.42, 0, 2.28, -0.2, { sz: 1.05, sx: 0.9 });
    k.soft(0xe8455a, 1.14, 0.14, 0.9, 0, 2.18, 0.1, { r: 0.06 });
    for (const d of [-1, 1]) { k.box(0xe8455a, 0.06, 0.65, 0.85, d * 0.55, 1.86, 0.1); k.box(0xffd23a, 0.07, 0.1, 0.87, d * 0.56, 1.62, 0.1); for (const z of [-0.25, 0.05, 0.35]) k.ball(0x2a9a8a, 0.07, d * 0.57, 1.5, z); }
    for (const [x, z] of [[-0.3, 0.6], [0.3, 0.6], [-0.3, -0.7], [0.3, -0.7]]) { k.cyl(c, 0.13, 0.1, 0.9, x, 0.95, z, { seg: 8 }); k.cyl(c, 0.09, 0.11, 0.55, x, 0.33, z, { seg: 8 }); k.ball(0x8a6438, 0.14, x, 0.08, z + 0.04, { sy: 0.55, sz: 1.2 }); }
    k.cyl(c, 0.18, 0.28, 0.9, 0, 2.2, 0.95, { rx: 0.65, seg: 9 });
    k.cyl(c, 0.15, 0.18, 0.55, 0, 2.75, 1.33, { rx: 0.25, seg: 9 });
    k.cyl(0x8a6438, 0.04, 0.07, 0.6, 0, 1.6, -1.05, { rx: 0.35, seg: 6 });
  }), built((k) => {
    const c = 0xd8a862;
    k.ball(c, 0.27, 0, 0, 0, { sz: 1.15 });
    k.ball(0xe8bf80, 0.2, 0, -0.09, 0.27, { sy: 0.85 });
    eyes(k, 0.15, 0.1, 0.2, 0.07);
    k.torus(0x7a4a30, 0.11, 0.02, 0, -0.1, 0.46, { rz: Math.PI, arc: Math.PI });
    for (const d of [-1, 1]) { k.ball(0x7a4a30, 0.028, d * 0.07, -0.01, 0.45); k.cone(c, 0.07, 0.2, d * 0.2, 0.27, -0.08, { rz: -d * 0.5 }); k.box(0x4a3020, 0.12, 0.02, 0.03, d * 0.15, 0.2, 0.24, { rz: d * 0.25 }); }
    k.ball(0x8a6438, 0.09, 0, 0.27, -0.02);
  }));
  g.children[1].position.set(0, 3.05, 1.48);
  g.userData.parts = [g.children[0], g.children[1]];
  return g;
}

export function turtleBig() {
  const g = group(built((k) => {
    k.dome(0x2f8f6a, 0.85, 0, 0.3, 0, { sy: 0.75 });
    k.cyl(0xc9e08a, 0.86, 0.8, 0.16, 0, 0.27, 0, { seg: 16 });
    for (let i = 0; i < 6; i++) k.ball(0x5ac08a, 0.2, Math.cos(i * 1.047) * 0.5, 0.76, Math.sin(i * 1.047) * 0.5, { sy: 0.3 });
    k.ball(0x5ac08a, 0.22, 0, 0.93, 0, { sy: 0.3 });
    for (const [x, z] of [[-0.6, 0.5], [0.6, 0.5], [-0.6, -0.5], [0.6, -0.5]]) k.ball(0x7cc95a, 0.24, x, 0.16, z, { sy: 0.65 });
  }));
  const h = head('turtle');
  h.position.set(0, 0.62, 1.02);
  g.add(h);
  g.userData.parts = [g.children[0], h];
  return g;
}

export const ANIMALS = { duck: duckFamily, goat: goatBig, camel, turtle: turtleBig };

// ---- people of the villages ---------------------------------------------------------------------------------------------

const TOPS = [0xe8455a, 0x2f7ad8, 0x2a9a8a, 0xffb21a, 0x8a3fb0, 0xf07a1e];
/** A child or a grown-up waving from the pavement, facing +z. */
export function villager(i) {
  const skin = [0xc98a5a, 0xa86a42, 0xe0a878, 0x8a5636][i % 4];
  const top = TOPS[i % TOPS.length];
  const girl = i % 2 === 1;
  const g = group(built((k) => {
    for (const d of [-1, 1]) { k.cyl(girl ? skin : 0x2a3a5a, 0.08, 0.09, 0.6, d * 0.13, 0.3, 0, { seg: 8 }); k.ball(0x3a2a2a, 0.11, d * 0.13, 0.05, 0.05, { sy: 0.6, sz: 1.4 }); }
    if (girl) k.cone(top, 0.42, 0.9, 0, 0.9, 0, { seg: 12 }); else k.soft(top, 0.52, 0.72, 0.32, 0, 0.95, 0, { r: 0.14 });
    k.cyl(skin, 0.06, 0.07, 0.55, -0.34, 1.0, 0, { rz: -0.35, seg: 8 });
    k.ball(skin, 0.26, 0, 1.56, 0);
    k.ball(0x2a1c14, 0.28, 0, 1.63, -0.05, { sy: 0.85 });
    if (girl) for (const d of [-1, 1]) { k.ball(0x2a1c14, 0.11, d * 0.28, 1.58, -0.04); k.ball(0xffd23a, 0.05, d * 0.27, 1.66, 0.02); }
    eyes(k, 0.1, 1.56, 0.22, 0.045);
    smile(k, 1.45, 0.24, 0.06);
  }));
  const arm = new THREE.Group();
  arm.position.set(0.28, 1.2, 0);
  arm.add(built((k) => { k.cyl(skin, 0.06, 0.07, 0.55, 0.13, 0.2, 0, { rz: -0.6, seg: 8 }); k.ball(skin, 0.1, 0.29, 0.43, 0); }));
  g.add(arm);
  g.userData = { arm };
  return g;
}

// ---- the camper van -------------------------------------------------------------------------------------------------------

/** Our own camper: two colours, a roof rack that shows the luggage, friends at the back window. Faces -z. */
export function van() {
  const paint = new THREE.MeshPhysicalMaterial({ color: 0xf6a81c, vertexColors: true, roughness: 0.32, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.12 });
  const top = new THREE.MeshPhysicalMaterial({ color: 0xfff4da, vertexColors: true, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.2 });
  const root = new THREE.Group();
  const lean = new THREE.Group(); // the body rocks on its springs; the wheels stay on the road
  root.add(lean);
  const W = 0xffffff;
  lean.add(built((k) => {
    k.soft(W, 2.3, 1.05, 4.5, 0, 0.98, 0, { r: 0.42 });
    for (const x of [-1.13, 1.13]) for (const z of [-1.4, 1.4]) k.torus(W, 0.52, 0.09, x, 0.52, z, { ry: Math.PI / 2, arc: Math.PI });
    for (const x of [-1.33, 1.33]) k.soft(W, 0.16, 0.24, 0.3, x, 1.5, -1.75, { r: 0.08 });
  }, paint));
  lean.add(built((k) => {
    k.soft(W, 2.18, 0.98, 4.05, 0, 1.86, 0.08, { r: 0.46 });
    k.soft(W, 2.22, 0.16, 3.5, 0, 2.36, 0.15, { r: 0.08 });
  }, top));
  lean.add(built((k) => {
    // dark glass all round (the back window is left open for the friends)
    for (const x of [-1.095, 1.095]) for (const z of [-1.1, 0.05, 1.18]) k.soft(0x16324a, 0.05, 0.54, 0.96, x, 1.93, z, { r: 0.02 });
    k.soft(0x16324a, 1.9, 0.62, 0.08, 0, 1.92, -1.93, { r: 0.04, rx: -0.1 });
  }, MAT.glass));
  lean.add(built((k) => {
    // the open back window: a warm inside, its frame and curtains
    k.box(0x4a2c22, 1.76, 0.66, 0.04, 0, 1.9, 2.085);
    k.soft(0x2a2f3a, 1.9, 0.07, 0.12, 0, 2.25, 2.1, { r: 0.03 });
    k.soft(0x2a2f3a, 1.9, 0.09, 0.2, 0, 1.54, 2.14, { r: 0.03 });
    for (const x of [-0.93, 0.93]) k.soft(0x2a2f3a, 0.08, 0.76, 0.12, x, 1.9, 2.1, { r: 0.03 });
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.cone(i % 2 ? 0xe8455a : 0xff6a7a, 0.09, 0.62, s * (0.84 - i * 0.07), 1.92, 2.11, { rx: Math.PI, seg: 6 });
    // a stripe round the van, the door, bumpers, plate, ladder, rack
    k.soft(0xffffff, 2.33, 0.11, 4.4, 0, 1.33, 0, { r: 0.05 });
    k.soft(0x2a2f3a, 2.36, 0.3, 0.42, 0, 0.56, 2.16, { r: 0.13 });
    k.soft(0x2a2f3a, 2.36, 0.3, 0.42, 0, 0.56, -2.16, { r: 0.13 });
    k.box(0xffffff, 0.72, 0.3, 0.03, 0, 0.98, 2.265);
    k.ball(0xffd23a, 0.08, 0, 0.98, 2.29, { sz: 0.3 });
    for (const x of [-0.22, 0.22]) k.box(0x2f7ad8, 0.14, 0.07, 0.02, x, 0.98, 2.29);
    for (const x of [-0.95, -0.62]) k.cyl(0xc8ccd4, 0.03, 0.03, 1.45, x, 1.72, 2.25, { seg: 6 });
    for (let i = 0; i < 4; i++) k.cyl(0xc8ccd4, 0.025, 0.025, 0.33, -0.785, 1.2 + i * 0.36, 2.25, { rz: Math.PI / 2, seg: 6 });
    for (const x of [-0.98, 0.98]) { k.cyl(0x6a7080, 0.04, 0.04, 3.3, x, 2.62, 0.15, { rx: Math.PI / 2, seg: 6 }); for (const z of [-1.4, 0, 1.7]) k.cyl(0x6a7080, 0.035, 0.035, 0.22, x, 2.52, z, { seg: 6 }); }
    for (const z of [-1.5, 1.8]) k.cyl(0x6a7080, 0.035, 0.035, 2, 0, 2.62, z, { rz: Math.PI / 2, seg: 6 });
    // the spare wheel with a flower on its cover
    k.torus(0x22252c, 0.33, 0.13, 0.55, 1.0, 2.33);
    k.cyl(0x14a9b8, 0.3, 0.3, 0.1, 0.55, 1.0, 2.36, { rx: Math.PI / 2, seg: 18 });
    for (let i = 0; i < 6; i++) k.ball(0xffffff, 0.085, 0.55 + Math.cos(i * 1.047) * 0.13, 1.0 + Math.sin(i * 1.047) * 0.13, 2.41, { sz: 0.35 });
    k.ball(0xffd23a, 0.08, 0.55, 1.0, 2.42, { sz: 0.5 });
  }));
  const lamps = built((k) => { for (const x of [-0.72, 0.72]) { k.ball(0xfff6d0, 0.2, x, 1.08, -2.2, { sz: 0.45 }); k.ball(0xffb21a, 0.09, x * 1.34, 0.84, -2.2, { sz: 0.5 }); } }, MAT.lamp);
  const tailMat = MAT.tail.clone();
  const tails = built((k) => { for (const x of [-0.97, 0.97]) { k.soft(0xff3a2a, 0.17, 0.42, 0.1, x, 1.13, 2.22, { r: 0.07 }); k.soft(0xffb21a, 0.15, 0.13, 0.11, x, 0.84, 2.22, { r: 0.05 }); } }, tailMat);
  lean.add(lamps, tails);

  const wheels = [];
  const wheelGeo = (() => {
    const k = new Kit();
    k.cyl(0x22252c, 0.47, 0.47, 0.36, 0, 0, 0, { rz: Math.PI / 2, seg: 20 });
    for (const x of [-0.17, 0.17]) k.torus(0x16181d, 0.37, 0.09, x, 0, 0, { ry: Math.PI / 2 });
    k.cyl(0xfff4da, 0.25, 0.25, 0.4, 0, 0, 0, { rz: Math.PI / 2, seg: 16 });
    k.cyl(0xc8ccd4, 0.1, 0.1, 0.44, 0, 0, 0, { rz: Math.PI / 2, seg: 10 });
    for (let i = 0; i < 3; i++) k.box(0xc8ccd4, 0.42, 0.06, 0.44, 0, 0, 0, { rx: i * 1.047 });
    return k.geometry();
  })();
  for (const x of [-1.08, 1.08]) for (const z of [-1.4, 1.4]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.47, z);
    const w = new THREE.Mesh(wheelGeo, MAT.soft);
    w.castShadow = true;
    pivot.add(w);
    root.add(pivot);
    wheels.push({ pivot, w, front: z < 0 });
  }
  // Fanko at the wheel (seen from the side in the menu and on bends)
  const driver = head('fennec');
  driver.scale.setScalar(0.72);
  driver.position.set(-0.62, 2.0, -1.72);
  driver.rotation.y = Math.PI;
  lean.add(driver);

  const riders = new THREE.Group();
  const roof = new THREE.Group();
  lean.add(riders, roof);
  const slots = [[-0.48, 1.8], [0.06, 1.8], [0.6, 1.8], [-0.23, 2.02], [0.33, 2.02], [-0.72, 2.02]];
  const api = {
    root, lean, wheels, roof, riders, tailMat,
    paint(car) { paint.color.setHex(car.body); top.color.setHex(car.top); },
    board(kind) {
      const i = riders.children.length;
      if (i >= slots.length) return;
      const h = head(kind);
      h.scale.setScalar(0.74);
      h.position.set(slots[i][0], slots[i][1], 2.2 + (i < 3 ? 0.05 : -0.04));
      h.userData.phase = i * 1.7;
      riders.add(h);
    },
    clearRiders() { while (riders.children.length) { const c = riders.children[0]; riders.remove(c); c.geometry.dispose(); } },
    /** the roof: `n` things of one kind (pots, chairs, cake boxes), or the holiday bags and a surf board */
    load(icon, n) {
      while (roof.children.length) { const c = roof.children[0]; roof.remove(c); c.geometry.dispose(); }
      if (!icon) {
        roof.add(built((k) => {
          k.soft(0xe8455a, 0.9, 0.42, 0.65, -0.4, 2.85, 0.9, { r: 0.12 });
          k.soft(0x2f7ad8, 0.75, 0.52, 0.6, 0.45, 2.9, 1.15, { r: 0.12 });
          k.soft(0x2a9a8a, 0.9, 0.32, 0.55, 0.3, 2.8, 0.35, { r: 0.1 });
          k.cyl(0xffd23a, 0.22, 0.22, 1.2, -0.35, 2.9, 0.15, { rz: Math.PI / 2, seg: 12 });
          k.soft(0xffffff, 0.62, 0.1, 2.3, -0.25, 2.74, -0.85, { r: 0.05, ry: 0.06 });
          k.soft(0xff6a4a, 0.64, 0.11, 0.35, -0.25, 2.745, -0.9, { r: 0.04, ry: 0.06 });
        }));
        return;
      }
      for (let i = 0; i < n; i++) {
        const m = built((k) => item(k, icon));
        m.position.set(i % 2 ? 0.46 : -0.46, 2.66, 1.35 - Math.floor(i / 2) * 0.85);
        roof.add(m);
      }
    },
    setLoad(count) { roof.children.forEach((c, i) => { c.visible = i < count; }); },
    spin(speed, dt, steer) { for (const w of wheels) { w.w.rotation.x -= (speed * dt) / 0.47; if (w.front) w.pivot.rotation.y = steer; } },
  };
  api.load(null, 0);
  return api;
}

/** one thing of cargo, standing on y = 0, about 0.7 high */
export function item(k, icon) {
  if (icon === '🏺') {
    k.ball(0xc8683a, 0.32, 0, 0.32, 0, { sy: 1.05 }); k.cyl(0xc8683a, 0.13, 0.18, 0.22, 0, 0.66, 0, { seg: 12 }); k.torus(0xe08a54, 0.16, 0.035, 0, 0.77, 0, { rx: Math.PI / 2 });
    k.torus(0xfff0d0, 0.31, 0.03, 0, 0.36, 0, { rx: Math.PI / 2 }); k.torus(0x2a9a8a, 0.27, 0.03, 0, 0.5, 0, { rx: Math.PI / 2 });
  } else if (icon === '🪑') {
    for (const x of [-0.24, 0.24]) for (const z of [-0.22, 0.22]) k.box(0x8a5a32, 0.07, 0.36, 0.07, x, 0.18, z);
    k.soft(0xe8455a, 0.64, 0.12, 0.58, 0, 0.42, 0, { r: 0.05 });
    for (const x of [-0.24, 0.24]) k.box(0x8a5a32, 0.07, 0.55, 0.07, x, 0.72, -0.24);
    k.soft(0x8a5a32, 0.62, 0.16, 0.08, 0, 0.94, -0.24, { r: 0.04 });
  } else if (icon === '🎂') {
    k.cyl(0xffc6da, 0.36, 0.36, 0.3, 0, 0.15, 0, { seg: 18 }); k.cyl(0xfff6ec, 0.37, 0.37, 0.07, 0, 0.32, 0, { seg: 18 }); k.cyl(0xffa6c8, 0.24, 0.24, 0.24, 0, 0.47, 0, { seg: 16 });
    for (let i = 0; i < 5; i++) k.ball(0xe8203a, 0.05, Math.cos(i * 1.257) * 0.17, 0.62, Math.sin(i * 1.257) * 0.17);
    k.cyl(0x4ac2ff, 0.02, 0.02, 0.22, 0, 0.7, 0, { seg: 6 }); k.cone(0xffd23a, 0.04, 0.1, 0, 0.86, 0, { seg: 6 });
  } else if (icon === '🌶️') {
    k.cyl(0xd8b06a, 0.3, 0.24, 0.42, 0, 0.21, 0, { seg: 12 }); k.torus(0xb88a4a, 0.3, 0.04, 0, 0.42, 0, { rx: Math.PI / 2 }); k.cone(0xd8341a, 0.27, 0.34, 0, 0.58, 0, { seg: 14 });
  } else if (icon === '🌴') {
    k.soft(0xb07a42, 0.66, 0.36, 0.5, 0, 0.18, 0, { r: 0.06 });
    for (let i = 0; i < 12; i++) k.ball(i % 2 ? 0x8a3a1a : 0xb8601e, 0.09, -0.23 + (i % 4) * 0.15, 0.4, -0.14 + Math.floor(i / 4) * 0.14, { sz: 1.2 });
  } else {
    k.soft(0xffffff, 0.6, 0.45, 0.5, 0, 0.22, 0, { r: 0.08 }); k.soft(0x4ac2ff, 0.62, 0.1, 0.52, 0, 0.46, 0, { r: 0.04 });
    k.cone(0xd89a4a, 0.14, 0.34, 0, 0.72, 0, { rx: Math.PI, seg: 8 }); k.ball(0xff8ab0, 0.16, 0, 0.98, 0); k.ball(0xfff0c0, 0.13, 0, 1.16, 0);
  }
}

// ---- things in the sky and on the water -----------------------------------------------------------------------------

export function gull() {
  const body = built((k) => {
    k.ball(0xffffff, 0.3, 0, 0, 0, { sz: 1.6, sy: 0.75 });
    k.ball(0xffffff, 0.18, 0, 0.17, 0.42);
    k.cone(0xffa21a, 0.06, 0.24, 0, 0.14, 0.66, { rx: Math.PI / 2, seg: 8 });
    for (const d of [-1, 1]) k.ball(0x1b2030, 0.032, d * 0.1, 0.22, 0.55, { seg: 6 });
    k.tri(0xffffff, [0, 0, -0.35], [-0.22, 0.04, -0.75], [0.22, 0.04, -0.75]);
  });
  const wings = [-1, 1].map((d) => {
    const w = new THREE.Group();
    w.position.set(d * 0.16, 0.08, 0);
    w.add(built((k) => {
      k.tri(0xeef2f8, [0, 0, 0.25], [d * 0.85, 0.06, 0.06], [0, 0, -0.25]);
      k.tri(0x5a6a80, [d * 0.85, 0.06, 0.06], [d * 1.25, 0.02, -0.2], [d * 0.5, 0.03, -0.16]);
    }));
    return w;
  });
  const g = group(body, ...wings);
  g.userData = { wings };
  return g;
}

export function dolphin() {
  return built((k) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const r = 0.12 + Math.sin(Math.PI * Math.min(0.95, t * 0.92 + 0.08)) * 0.42;
      k.ball(0x5a8ab8, r, (t - 0.5) * 3.2, 0, 0, { sx: 1.25 });
      if (i > 2 && i < 10) k.ball(0xe8f2fa, r * 0.82, (t - 0.5) * 3.2, -r * 0.3, 0, { sx: 1.2 });
    }
    k.cone(0x5a8ab8, 0.13, 0.65, 1.95, -0.02, 0, { rz: -Math.PI / 2 });
    for (const d of [-1, 1]) { k.tri(0x4a78a6, [-1.65, 0, 0], [-2.25, 0.05, d * 0.6], [-1.95, 0, 0]); k.ball(0x102030, 0.055, 1.28, 0.1, d * 0.33); }
    k.tri(0x4a78a6, [-0.1, 0.4, 0], [-0.5, 1.05, 0], [-0.6, 0.38, 0]);
  }, MAT.gloss);
}

export function kite(i = 0) {
  const a = [0xe8455a, 0x2f7ad8, 0x8a3fb0][i % 3];
  return built((k) => {
    k.tri(a, [0, 1.5, 0], [-1, 0.2, 0], [0, 0.2, 0.15]); k.tri(0xffd23a, [0, 1.5, 0], [0, 0.2, 0.15], [1, 0.2, 0]);
    k.tri(0xffd23a, [-1, 0.2, 0], [0, -1.2, 0], [0, 0.2, 0.15]); k.tri(a, [0, 0.2, 0.15], [0, -1.2, 0], [1, 0.2, 0]);
    for (let j = 1; j < 7; j++) { const x = Math.sin(j * 1.7) * 0.25; const y = -1.2 - j * 0.42; k.tri(j % 2 ? 0x2a9a8a : 0xffffff, [x - 0.18, y + 0.1, 0], [x + 0.18, y - 0.1, 0], [x, y, 0]); k.tri(j % 2 ? 0x2a9a8a : 0xffffff, [x - 0.18, y - 0.1, 0], [x + 0.18, y + 0.1, 0], [x, y, 0]); k.box(0x44506a, 0.02, 0.44, 0.02, x * 0.5, y + 0.2, 0); }
  });
}

export function sailboat(felucca = false) {
  return built((k) => {
    k.soft(felucca ? 0x2f6ad8 : 0xe8455a, 1.5, 0.7, 4.4, 0, 0.35, 0, { r: 0.34 });
    k.soft(0xfff4da, 1.56, 0.16, 4.2, 0, 0.72, 0, { r: 0.07 });
    k.cyl(0x7a5230, 0.07, 0.09, 5.4, 0, 3.3, 0.3, { seg: 8 });
    if (felucca) {
      k.cyl(0x7a5230, 0.05, 0.05, 5.6, 0, 3.9, -0.5, { rx: 0.62, seg: 6 });
      k.tri(0xfffaf0, [0, 6.3, 1.25], [0, 1.4, -2.1], [0.35, 1.1, 1.6]);
    } else {
      k.tri(0xfffaf0, [0, 5.9, 0.35], [0.2, 1.2, 2.3], [0, 1.2, 0.4]);
      k.tri(0xffd23a, [0, 5.0, 0.2], [0.2, 1.2, -1.8], [0, 1.2, 0.2]);
    }
    k.tri(0xe8455a, [0, 6.05, 0.3], [0, 5.65, 0.3], [0.5, 5.85, 0.8]);
  });
}

export function balloon() {
  return built((k) => {
    const colors = [0xe8455a, 0xffd23a, 0x2f7ad8, 0xffffff];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      k.ball(colors[i % 4], 1.55, Math.cos(a) * 1.05, 0, Math.sin(a) * 1.05, { sy: 1.6 });
    }
    k.cone(0xe8455a, 1.3, 1.6, 0, -2.6, 0, { rx: Math.PI, seg: 14 });
    for (const x of [-0.4, 0.4]) for (const z of [-0.4, 0.4]) k.box(0x5a4636, 0.04, 1.2, 0.04, x, -3.7, z);
    k.soft(0xb07a42, 1.1, 0.75, 1.1, 0, -4.5, 0, { r: 0.12 });
  });
}

export function flamingo() {
  return built((k) => {
    k.ball(0xff8ab0, 0.38, 0, 1.25, 0, { sz: 1.4, sy: 0.8 });
    k.cone(0xff6a9a, 0.2, 0.55, 0, 1.3, -0.65, { rx: -1.8 });
    k.cyl(0xff8ab0, 0.07, 0.09, 0.8, 0, 1.6, 0.45, { rx: 0.45, seg: 8 });
    k.ball(0xff8ab0, 0.15, 0, 2.02, 0.65);
    k.cone(0x2a2a30, 0.06, 0.26, 0, 1.94, 0.86, { rx: 2.2, seg: 7 });
    for (const d of [-1, 1]) k.ball(0x102030, 0.028, d * 0.11, 2.08, 0.73);
    k.cyl(0xff7a8a, 0.035, 0.035, 1.05, 0.1, 0.55, 0, { seg: 6 });
    k.cyl(0xff7a8a, 0.035, 0.035, 0.5, -0.1, 0.85, 0.12, { rx: -0.9, seg: 6 });
  });
}
