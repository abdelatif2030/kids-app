// Everything that stands in the ten places, made in code: pines, crystals, fishing holes, the things the child builds, the
// goats and sled dogs (our own), and the things carried on the back. Each builder adds into a group and may register
// moving parts in `fx` (spin, smoke, lamps, bulbs).
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, hash } from '../../cozy_kit/diorama.js';
import { mergeRigid } from '../../cozy_kit/merge_static.js';

const TAU = Math.PI * 2;
const snow = 0xf4f8ff;
const wood = 0x9a6232;
const dark = 0x6a4222;
const ice = { rough: 0.08, metal: 0.05 };

export const torus = (p, r, t, color, x = 0, y = 0, z = 0, o, arc = TAU) => {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 8, 32, arc), mat(color, o));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  p.add(m);
  return m;
};
const gem = (p, r, color, x, y, z, sy = 1, o = { rough: 0.05, metal: 0.15, glow: 0.55 }) => {
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), mat(color, o));
  m.position.set(x, y, z); m.scale.set(1, sy, 1); m.castShadow = true; p.add(m);
  return m;
};
const log = (p, r, len, x, y, z, axis = 'x', color = 0xb07a40) => {
  const c = cyl(p, r, r, len, color, x, y, z, undefined, 10);
  if (axis === 'x') c.rotation.z = Math.PI / 2; else c.rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) {
    const end = cyl(p, r * 0.78, r * 0.78, 0.03, 0xf0d098, x + (axis === 'x' ? s * (len / 2 + 0.01) : 0), y, z + (axis === 'x' ? 0 : s * (len / 2 + 0.01)), undefined, 10);
    if (axis === 'x') end.rotation.z = Math.PI / 2; else end.rotation.x = Math.PI / 2;
  }
  return c;
};
const roof = (p, w, d, h, color, y) => {
  for (const s of [-1, 1]) {
    const len = Math.hypot(w / 2 + 0.35, h), a = -s * Math.atan2(h, w / 2 + 0.35);
    box(p, len, 0.2, d + 0.6, color, s * (w / 4 + 0.17), y + h / 2, 0).rotation.z = a;
    box(p, len * 0.76, 0.18, d + 0.72, snow, s * (w / 8 + 0.1), y + h * 0.75, 0).rotation.z = a;
    for (let i = 0; i < 7; i++) cone(p, 0.07, 0.24 + hash(i * 3 + s) * 0.22, 0xd8f0ff, s * (w / 2 + 0.36), y - 0.12, -d / 2 - 0.2 + i * ((d + 0.4) / 6), 5, ice).rotation.x = Math.PI;
  }
  cyl(p, 0.19, 0.19, d + 0.76, snow, 0, y + h + 0.06, 0, undefined, 10).rotation.x = Math.PI / 2;
};
const windowAt = (p, x, y, z, w = 0.62) => {
  box(p, w + 0.16, w + 0.16, 0.08, dark, x, y, z);
  box(p, w, w, 0.1, 0xffc850, x, y, z + 0.01, { glow: 1.5 });
  box(p, 0.06, w, 0.13, dark, x, y, z); box(p, w, 0.06, 0.13, dark, x, y, z);
};
const flame = (p, x, y, z, s, fx) => {
  const g = group(p, x, y, z);
  cone(g, 0.5 * s, 1.4 * s, 0xff5a10, 0, 0.6 * s, 0, 9, { glow: 1.4 });
  cone(g, 0.34 * s, 1.0 * s, 0xffa820, 0, 0.46 * s, 0.1 * s, 9, { glow: 1.6 });
  cone(g, 0.18 * s, 0.66 * s, 0xfff0a0, 0, 0.33 * s, 0.2 * s, 9, { glow: 1.8 });
  fx.flames.push(g);
  fx.lights.push({ at: g, y: 1, color: 0xff8a2a, power: 22 * s, range: 11 });
  return g;
};
/** A hanging Egyptian fanous: brass cap and base, coloured glowing glass. */
export function fanous(p, x, y, z, s = 1, color = 0xffb030) {
  const g = group(p, x, y, z);
  const brass = { rough: 0.3, metal: 0.8 };
  cyl(g, 0.17 * s, 0.24 * s, 0.14 * s, 0xc8962a, 0, -0.34 * s, 0, brass, 8);
  cyl(g, 0.24 * s, 0.17 * s, 0.42 * s, color, 0, -0.06 * s, 0, { glow: 1.35, rough: 0.2 }, 8);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU; box(g, 0.04 * s, 0.44 * s, 0.04 * s, 0xc8962a, Math.cos(a) * 0.22 * s, -0.06 * s, Math.sin(a) * 0.22 * s, brass); }
  cone(g, 0.28 * s, 0.26 * s, 0xc8962a, 0, 0.28 * s, 0, 8, brass);
  torus(g, 0.08 * s, 0.022 * s, 0xc8962a, 0, 0.46 * s, 0, brass);
  return g;
}
const bulbs = (p, ax, ay, az, bx, by, bz, n, fx, sag = 0.5) => {
  const cols = [0xff5a4a, 0xffd23a, 0x4ad07a, 0x4ac0ff, 0xff7ad0];
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    const m = ball(p, 0.13, cols[i % cols.length], ax + (bx - ax) * k, ay + (by - ay) * k - Math.sin(k * Math.PI) * sag, az + (bz - az) * k, { glow: 1.6 });
    m.castShadow = false;
    m.userData.keepMesh = true;
    fx.bulbs.push(m);
  }
};

// ---- nature ------------------------------------------------------------------------------------------------------------

export function pine(p, size, tint = [0x1f5c46, 0x2a7152, 0x378a60]) {
  const g = group(p);
  const top = group(g);
  cyl(top, 0.2, 0.3, 1, dark, 0, 0.5, 0, undefined, 8);
  for (let i = 0; i < 4; i++) {
    const r = 1.4 - i * 0.28, y = 1.3 + i * 0.68;
    cone(top, r, 1.15, tint[Math.min(i, 2)], 0, y, 0, 11);
    const cap = cone(top, r * 0.66, 0.58, snow, 0, y + 0.34, 0, 11);
    cap.rotation.y = 0.28;
    for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU + i * 1.3; ball(top, 0.13, snow, Math.cos(a) * r * 0.74, y - 0.42, Math.sin(a) * r * 0.74).scale.set(1.3, 0.55, 1.3); }
  }
  top.scale.setScalar(size);
  const stump = group(g);
  cyl(stump, 0.3, 0.38, 0.5, 0x8a5a30, 0, 0.25, 0, undefined, 10); cyl(stump, 0.27, 0.27, 0.06, 0xd8a864, 0, 0.52, 0, undefined, 10);
  torus(stump, 0.15, 0.02, 0xa87838, 0, 0.56, 0).rotation.x = Math.PI / 2;
  ball(stump, 0.24, snow, 0.08, 0.55, -0.06).scale.set(1.1, 0.35, 1);
  stump.scale.setScalar(size);
  return { g, top, stump, size };
}

export function crystalNode(p, size, seed) {
  const g = group(p);
  const top = group(g);
  const col = seed % 3 === 0 ? 0x38d8ff : seed % 3 === 1 ? 0xc070ff : 0x50f0b0;
  ball(g, 0.75, 0x4a4660, 0, 0.1, 0).scale.set(1.2, 0.5, 1.1);
  gem(top, 0.48, col, 0, 0.95, 0, 2.1);
  gem(top, 0.32, col, 0.55, 0.55, 0.1, 1.9).rotation.z = -0.4;
  gem(top, 0.28, col, -0.5, 0.5, 0.15, 1.9).rotation.z = 0.45;
  gem(top, 0.2, col, 0.15, 0.4, 0.55, 1.7).rotation.x = 0.5;
  top.scale.setScalar(size);
  const stump = group(g);
  for (let i = 0; i < 4; i++) gem(stump, 0.14, col, Math.cos(i * 1.7) * 0.4, 0.35, Math.sin(i * 1.7) * 0.35, 1.3);
  return { g, top, stump, size, color: col };
}

export function crateNode(p) {
  const g = group(p);
  const top = group(g);
  box(top, 1.2, 1, 1.2, 0xb88448, 0, 0.5, 0);
  for (const y of [0.12, 0.88]) box(top, 1.26, 0.16, 1.26, dark, 0, y, 0);
  box(top, 1.35, 0.14, 0.16, dark, 0, 0.5, 0.62).rotation.z = 0.6;
  log(top, 0.16, 1.2, 0, 1.18, -0.2); log(top, 0.16, 1.1, 0.05, 1.18, 0.25);
  const stump = group(g);
  box(stump, 1.1, 0.16, 1.1, dark, 0, 0.08, 0);
  return { g, top, stump, size: 1 };
}

export function holeNode(p) {
  const g = group(p);
  const top = group(g);
  const water = new THREE.Mesh(new THREE.CircleGeometry(0.85, 28), mat(0x0a4a72, { rough: 0.05, metal: 0.3 }));
  water.rotation.x = -Math.PI / 2; water.position.y = 0.06; g.add(water);
  torus(g, 0.9, 0.15, 0xdff4ff, 0, 0.08, 0, ice).rotation.x = Math.PI / 2;
  const fish = group(top, 0, 0.09, 0);
  ball(fish, 0.24, 0xff8a3a, 0, 0, 0, { glow: 0.25 }).scale.set(1.7, 0.35, 0.8);
  cone(fish, 0.17, 0.3, 0xff8a3a, -0.48, 0, 0, 4, { glow: 0.25 }).rotation.z = -Math.PI / 2;
  const rod = group(g, 1.15, 0, -0.4);
  cyl(rod, 0.06, 0.06, 1.1, wood, 0, 0.55, 0, undefined, 6).rotation.z = 0.5;
  ball(rod, 0.1, 0xe0402a, -0.62, 0.3, 0.2);
  const stump = group(g);
  return { g, top, stump, size: 1, fish };
}

export function sackNode(p) {
  const g = group(p);
  const top = group(g);
  ball(top, 0.62, 0xc8a870, 0, 0.5, 0).scale.set(1, 0.95, 0.9);
  torus(top, 0.34, 0.08, dark, 0, 1.0, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; const c = cone(top, 0.13, 0.6, 0xff8a1a, Math.cos(a) * 0.18, 1.12, Math.sin(a) * 0.18, 8); c.rotation.set(Math.PI + Math.sin(a) * 0.4, 0, Math.cos(a) * 0.4); cone(top, 0.08, 0.34, 0x4ab84a, Math.cos(a) * 0.3, 1.5, Math.sin(a) * 0.3, 5); }
  const stump = group(g);
  ball(stump, 0.5, 0xc8a870, 0, 0.14, 0).scale.set(1.2, 0.3, 1.1);
  return { g, top, stump, size: 1 };
}

export function hayNode(p) {
  const g = group(p);
  const top = group(g);
  for (const [x, y, z, r] of [[-0.45, 0.4, 0, 0.42], [0.45, 0.4, 0.1, 0.42], [0, 1.05, 0.05, 0.4]]) {
    const c = cyl(top, r, r, 0.95, 0xe8c04a, x, y, z, undefined, 14); c.rotation.x = Math.PI / 2;
    torus(top, r + 0.01, 0.035, 0x8a5a20, x, y, z + 0.22); torus(top, r + 0.01, 0.035, 0x8a5a20, x, y, z - 0.22);
  }
  const stump = group(g);
  for (let i = 0; i < 12; i++) box(stump, 0.5, 0.05, 0.07, 0xe8c04a, (hash(i) - 0.5) * 1.3, 0.05, (hash(i + 3) - 0.5)).rotation.y = i;
  return { g, top, stump, size: 1 };
}

export function bedNode(p) {
  const g = group(p);
  box(g, 2.6, 0.22, 2.4, 0x7a4e2a, 0, 0.11, 0);
  box(g, 2.3, 0.12, 2.1, 0x5a3418, 0, 0.24, 0);
  for (const z of [-1.2, 1.2]) box(g, 2.7, 0.36, 0.16, wood, 0, 0.18, z);
  for (const x of [-1.3, 1.3]) box(g, 0.16, 0.36, 2.4, wood, x, 0.18, 0);
  const plants = group(g, 0, 0.28, 0);
  for (let i = 0; i < 6; i++) {
    const s = group(plants, -0.7 + (i % 3) * 0.7, 0, -0.5 + Math.floor(i / 3) * 1);
    for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU; const l = cone(s, 0.11, 0.6, 0x46c04a, Math.cos(a) * 0.12, 0.3, Math.sin(a) * 0.12, 5); l.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); }
    cone(s, 0.2, 0.34, 0xff8a1a, 0, 0.06, 0, 8).rotation.x = Math.PI;
  }
  return { g, plants, size: 1 };
}

// ---- carried things -----------------------------------------------------------------------------------------------------

export function item(p, kind) {
  const g = group(p);
  if (kind === 'wood') log(g, 0.16, 1.05, 0, 0, 0);
  else if (kind === 'fish' || kind === 'grill') {
    const c = kind === 'fish' ? 0x6ab8e8 : 0xe07a28;
    ball(g, 0.24, c, 0, 0, 0).scale.set(1.9, 0.6, 0.8);
    cone(g, 0.2, 0.34, c, -0.55, 0, 0, 4).rotation.z = -Math.PI / 2;
    ball(g, 0.045, 0x101828, 0.28, 0.06, 0.16);
    if (kind === 'grill') cyl(g, 0.03, 0.03, 1.4, 0xd8b070, 0, 0, 0, undefined, 6).rotation.z = Math.PI / 2;
  } else if (kind === 'carrot') {
    const c = cone(g, 0.18, 0.8, 0xff8a1a, 0, 0, 0, 10); c.rotation.z = Math.PI / 2;
    for (const z of [-0.08, 0.08]) { const l = cone(g, 0.07, 0.36, 0x46c04a, 0.52, 0.06, z, 5); l.rotation.z = -Math.PI / 2.4; }
  } else if (kind === 'soup') {
    cyl(g, 0.34, 0.24, 0.26, 0x2a78c8, 0, 0, 0, undefined, 14);
    cyl(g, 0.3, 0.3, 0.04, 0xffa02a, 0, 0.13, 0, { glow: 0.3 }, 14);
    ball(g, 0.09, 0x46c04a, 0.08, 0.17, 0.04);
  } else if (kind === 'hay') {
    const c = cyl(g, 0.22, 0.22, 0.8, 0xe8c04a, 0, 0, 0, undefined, 12); c.rotation.z = Math.PI / 2;
    torus(g, 0.23, 0.03, 0x8a5a20, 0.2, 0, 0).rotation.y = Math.PI / 2; torus(g, 0.23, 0.03, 0x8a5a20, -0.2, 0, 0).rotation.y = Math.PI / 2;
  } else if (kind === 'crystal') gem(g, 0.27, 0x50e0ff, 0, 0, 0, 1.6).rotation.z = 0.5;
  else if (kind === 'lantern') fanous(g, 0, 0, 0, 0.9);
  else ball(g, 0.3, snow, 0, 0, 0);
  mergeRigid(g);
  return g;
}

// ---- animal friends ------------------------------------------------------------------------------------------------------

export function beast(p, look, seed = 0) {
  const g = group(p);
  const body = group(g);
  const husky = look === 'husky';
  const ibex = look === 'goat';
  const fur = husky ? 0x6a7488 : [0xf4efe6, 0xc8935a, 0x9a6a48][seed % 3];
  const pale = husky ? 0xffffff : 0xfff8ee;
  ball(body, 0.52, fur, 0, 0.82, 0).scale.set(0.9, 0.88, 1.3);
  ball(body, 0.4, pale, 0, 0.72, 0.2).scale.set(0.85, 0.85, 1.1);
  const legs = [];
  for (const x of [-0.25, 0.25]) for (const z of [-0.4, 0.4]) { const l = group(body, x, 0.6, z); cyl(l, 0.11, 0.09, 0.6, husky ? pale : fur, 0, -0.3, 0, undefined, 8); box(l, 0.2, 0.12, 0.24, husky ? 0xffffff : 0x4a3424, 0, -0.56, 0.03); legs.push(l); }
  const head = group(body, 0, 1.28, 0.64);
  ball(head, 0.38, fur);
  ball(head, 0.23, pale, 0, -0.1, 0.26).scale.set(1, 0.85, 1.25);
  ball(head, 0.08, 0x201410, 0, -0.05, 0.56);
  for (const s of [-1, 1]) {
    ball(head, 0.085, 0xffffff, s * 0.17, 0.1, 0.3).scale.set(1, 1.1, 0.7);
    ball(head, 0.055, 0x181008, s * 0.17, 0.1, 0.36);
    ball(head, 0.018, 0xffffff, s * 0.15, 0.13, 0.41, { glow: 0.6 });
    ball(head, 0.07, 0xff9a90, s * 0.27, -0.07, 0.24, { alpha: 0.7 });
    if (husky) { cone(head, 0.16, 0.38, fur, s * 0.23, 0.42, 0, 8); cone(head, 0.08, 0.2, 0xffb0a0, s * 0.23, 0.4, 0.07, 8); }
    else {
      const ear = ball(head, 0.14, fur, s * 0.44, 0.12, 0); ear.scale.set(1.7, 0.55, 0.8); ear.rotation.z = -s * 0.25;
      if (ibex) { const horn = torus(head, 0.3, 0.065, 0x8a6a48, s * 0.15, 0.3, -0.24, undefined, Math.PI * 0.8); horn.rotation.y = Math.PI / 2; }
    }
  }
  if (husky) { const tail = torus(body, 0.26, 0.13, fur, 0, 1.18, -0.68, undefined, Math.PI * 1.1); tail.rotation.y = Math.PI / 2; ball(body, 0.13, 0xffffff, 0, 1.18, -0.43); torus(head, 0.33, 0.07, 0xe0402a, 0, -0.26, -0.06).rotation.x = Math.PI / 2; }
  else { ball(body, 0.13, pale, 0, 1.02, -0.68); cone(head, 0.09, 0.26, pale, 0, -0.38, 0.2, 7).rotation.x = Math.PI; torus(head, 0.28, 0.05, 0x2a8ae0, 0, -0.28, -0.08).rotation.x = Math.PI / 2; ball(head, 0.09, 0xffd040, 0, -0.34, 0.22, { rough: 0.3, metal: 0.8 }); }
  g.userData = { body, legs, head };
  return g;
}

// ---- things that get built -------------------------------------------------------------------------------------------------

const B = {
  fire(g, fx) {
    for (let i = 0; i < 11; i++) { const a = (i / 11) * TAU; ball(g, 0.36, 0x8d99a8, Math.cos(a) * 1.3, 0.2, Math.sin(a) * 1.3).scale.set(1, 0.75, 1); }
    for (let i = 0; i < 4; i++) cyl(g, 0.18, 0.18, 2, dark, 0, 0.32, 0, undefined, 8).rotation.set(0, (i * Math.PI) / 4, Math.PI / 2);
    flame(g, 0, 0.35, 0, 1.25, fx);
    for (const x of [-2.5, 2.5]) { log(g, 0.34, 2, x, 0.4, 0, 'z'); }
  },
  tent(g, fx) {
    const body = cone(g, 2.3, 2.7, 0xe8702a, 0, 1.35, 0, 4); body.rotation.y = Math.PI / 4;
    cone(g, 0.95, 1.1, snow, 0, 2.2, 0, 4).rotation.y = Math.PI / 4;
    box(g, 1, 1.4, 0.12, 0xffc860, 0, 0.62, 1.52, { glow: 0.9 }).rotation.x = -0.52;
    for (const s of [-1, 1]) box(g, 0.5, 1.5, 0.14, 0xc85a18, s * 0.6, 0.68, 1.56).rotation.set(-0.52, 0, s * 0.3);
    cyl(g, 0.05, 0.05, 1, dark, 0, 3.1, 0); box(g, 0.7, 0.42, 0.05, 0x2a9ae0, 0.38, 3.35, 0);
    fx.lights.push({ at: g, y: 1.2, z: 2, color: 0xffb050, power: 8, range: 7 });
  },
  cabin(g, fx) {
    for (let i = 0; i < 6; i++) { for (const z of [-1.45, 1.45]) log(g, 0.22, 4.3, 0, 0.22 + i * 0.38, z); for (const x of [-1.9, 1.9]) log(g, 0.22, 3.4, x, 0.41 + i * 0.38, 0, 'z'); }
    roof(g, 4, 3.1, 1.6, 0xb8402f, 2.35);
    box(g, 0.95, 1.6, 0.14, dark, 0, 0.8, 1.68); ball(g, 0.09, 0xffd040, 0.28, 0.8, 1.78, { metal: 0.8, rough: 0.3 });
    windowAt(g, -1.2, 1.3, 1.7); windowAt(g, 1.2, 1.3, 1.7);
    torus(g, 0.32, 0.1, 0x2a7a3a, 0, 1.75, 1.76); ball(g, 0.1, 0xe0302a, 0, 1.44, 1.82);
    box(g, 0.55, 1.6, 0.55, 0x8a8a9a, 1.25, 3.4, -0.7); box(g, 0.68, 0.2, 0.68, snow, 1.25, 4.3, -0.7);
    fx.smoke.push({ at: g, x: 1.25, y: 4.5, z: -0.7 });
    fx.lights.push({ at: g, y: 1.4, z: 2.6, color: 0xffb050, power: 12, range: 8 });
  },
  shed(g) {
    for (const x of [-1.8, 1.8]) for (const z of [-0.9, 0.9]) cyl(g, 0.14, 0.16, 2.2, wood, x, 1.1, z, undefined, 8);
    roof(g, 3.8, 2.1, 0.9, 0x6a8a4a, 2.2);
    for (let i = 0; i < 15; i++) log(g, 0.23, 1.5, -1.25 + (i % 5) * 0.62 + (Math.floor(i / 5) % 2) * 0.08, 0.25 + Math.floor(i / 5) * 0.42, 0, 'z');
    box(g, 0.1, 0.9, 0.1, dark, 2.4, 0.45, 0.8); box(g, 0.1, 0.34, 0.5, 0xd0d6e0, 2.4, 0.95, 0.95, { metal: 0.7, rough: 0.3 });
  },
  tower(g, fx) {
    for (const x of [-1, 1]) for (const z of [-1, 1]) cyl(g, 0.14, 0.19, 4.6, wood, x * 0.95, 2.3, z * 0.95, undefined, 8);
    for (const y of [1.3, 2.9]) for (const z of [-0.95, 0.95]) box(g, 2.4, 0.12, 0.12, dark, 0, y, z).rotation.z = y > 2 ? 0.55 : -0.55;
    for (let i = 0; i < 9; i++) box(g, 0.7, 0.09, 0.12, dark, 0, 0.4 + i * 0.47, 1.1);
    box(g, 3, 0.22, 3, 0xb08448, 0, 4.5, 0);
    for (const x of [-1.4, 1.4]) for (const z of [-1.4, 1.4]) box(g, 0.14, 1.4, 0.14, dark, x, 5.2, z);
    for (const z of [-1.4, 1.4]) box(g, 2.9, 0.12, 0.12, dark, 0, 5.15, z);
    cone(g, 2.4, 1.3, 0xb8402f, 0, 6.5, 0, 4).rotation.y = Math.PI / 4; cone(g, 1.2, 0.66, snow, 0, 6.85, 0, 4).rotation.y = Math.PI / 4;
    ball(g, 0.34, 0xffd060, 0, 5.2, 0, { glow: 1.8 });
    fx.lights.push({ at: g, y: 5, color: 0xffd060, power: 20, range: 14 });
  },
  kennel(g, fx) {
    box(g, 1.9, 1.3, 1.7, 0xd8a058, 0, 0.65, 0); roof(g, 1.9, 1.7, 0.8, 0x2a7ac8, 1.3);
    box(g, 0.8, 0.9, 0.06, 0x2a1a14, 0, 0.45, 0.87); torus(g, 0.4, 0.07, dark, 0, 0.88, 0.9, undefined, Math.PI);
    const dog = beast(g, 'husky'); dog.position.set(1.7, 0, 0.6); dog.scale.setScalar(0.75); dog.rotation.y = -0.4; fx.wag.push(dog);
  },
  grillbase(g) { for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; ball(g, 0.28, 0x8d99a8, Math.cos(a) * 0.9, 0.16, Math.sin(a) * 0.7); } },
  grill(g, fx) {
    for (const x of [-1, 1]) { cyl(g, 0.09, 0.09, 1.5, dark, x * 1.1, 0.75, 0, undefined, 8); box(g, 0.14, 0.3, 0.14, dark, x * 1.1, 1.55, 0); }
    cyl(g, 0.05, 0.05, 2.5, 0x606878, 0, 1.45, 0, { metal: 0.6, rough: 0.4 }, 6).rotation.z = Math.PI / 2;
    for (let i = 0; i < 3; i++) item(g, 'grill').position.set(-0.6 + i * 0.6, 1.45, 0);
    flame(g, 0, 0.15, 0, 0.75, fx);
  },
  bowls(g) {
    for (let i = 0; i < 3; i++) { cyl(g, 0.5, 0.4, 0.3, 0xd83a3a, -1.4 + i * 1.4, 0.15, 0.8, undefined, 14); item(g, 'grill').position.set(-1.4 + i * 1.4, 0.4, 0.8); }
    for (let i = 0; i < 3; i++) { const d = beast(g, 'husky', i); d.position.set(-1.5 + i * 1.5, 0, -0.5); d.scale.setScalar(0.8); }
  },
  dock(g) {
    for (let i = 0; i < 9; i++) box(g, 3.6, 0.16, 0.52, i % 2 ? 0xb88448 : 0xa87438, 0, 0.35, -2.4 + i * 0.58);
    for (const x of [-1.9, 1.9]) for (const z of [-2.4, 0, 2.2]) { cyl(g, 0.17, 0.17, 1.2, dark, x, 0.4, z, undefined, 8); ball(g, 0.19, snow, x, 1.04, z).scale.set(1, 0.5, 1); }
    fanous(g, 1.9, 1.55, 2.2, 0.9);
  },
  boat(g, fx) {
    const hull = ball(g, 1.5, 0xc0452f, 0, 0.6, 0); hull.scale.set(1.6, 0.55, 0.85);
    box(g, 3.9, 0.22, 2, 0xe8c888, 0, 1.15, 0);
    cyl(g, 0.1, 0.1, 3.4, dark, 0, 2.8, 0, undefined, 8);
    const sail = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.6, 3), mat(0xfff4e0, { side: true })); sail.position.set(0.55, 2.9, 0); sail.scale.set(1, 1, 0.12); sail.castShadow = true; g.add(sail);
    box(g, 0.8, 0.45, 0.05, 0x2a9ae0, -0.4, 4.4, 0);
    fx.bob.push(g);
  },
  table(g, fx) {
    box(g, 4.4, 0.18, 1.8, 0xb88448, 0, 1, 0); box(g, 4.5, 0.06, 0.9, 0xd83a3a, 0, 1.12, 0);
    for (const x of [-1.9, 1.9]) box(g, 0.2, 1, 1.4, dark, x, 0.5, 0);
    for (let i = 0; i < 4; i++) item(g, i % 2 ? 'soup' : 'grill').position.set(-1.5 + i, 1.3, 0);
    for (const z of [-1.5, 1.5]) log(g, 0.28, 4, 0, 0.3, z);
    fanous(g, 0, 1.65, 0, 0.8); fx.lights.push({ at: g, y: 2, color: 0xffb040, power: 9, range: 7 });
  },
  igloo(g, fx) {
    for (let r = 0; r < 4; r++) { const a = (r / 4) * (Math.PI / 2); const rad = 1.9 * Math.cos(a) + 0.15; const n = Math.max(5, Math.round(rad * 6)); for (let i = 0; i < n; i++) { const t = (i / n) * TAU + r * 0.3; const b = box(g, (rad * TAU) / n * 0.92, 0.55, 0.5, (i + r) % 2 ? 0xe4f2ff : 0xcfe6fa, Math.cos(t) * rad, 0.28 + r * 0.52, Math.sin(t) * rad); b.rotation.y = -t + Math.PI / 2; } }
    ball(g, 0.75, 0xe4f2ff, 0, 2.05, 0).scale.set(1, 0.4, 1);
    box(g, 1.2, 1.1, 1, 0xd8ecff, 0, 0.55, 1.95); box(g, 0.7, 0.85, 0.05, 0xffb850, 0, 0.42, 2.47, { glow: 0.9 });
    fx.lights.push({ at: g, y: 1, z: 3, color: 0xffb050, power: 7, range: 6 });
  },
  snowman(g, fx, s = 1) {
    const m = group(g); m.scale.setScalar(s);
    ball(m, 1.05, snow, 0, 0.9, 0); ball(m, 0.74, snow, 0, 2.25, 0); ball(m, 0.52, snow, 0, 3.22, 0);
    for (const e of [-0.18, 0.18]) ball(m, 0.075, 0x14100c, e, 3.34, 0.47);
    for (let i = 0; i < 5; i++) ball(m, 0.045, 0x14100c, -0.22 + i * 0.11, 3.05 + Math.pow(i - 2, 2) * 0.025, 0.47);
    for (let i = 0; i < 3; i++) ball(m, 0.09, 0x2a3048, 0, 2.6 - i * 0.34, 0.72);
    fx.men.push(m);
  },
  giant(g, fx) { B.snowman(g, fx, 1.75); bulbs(g, -2.4, 0.3, 1.8, 2.4, 0.3, 1.8, 10, fx, -0.4); },
  face() { /* decorates the snowman itself */ },
  stage(g, fx) {
    box(g, 5.4, 0.5, 3, 0xa87438, 0, 0.25, 0); box(g, 5.5, 0.1, 3.1, 0xc89a5a, 0, 0.54, 0);
    for (const x of [-2.6, 2.6]) { cyl(g, 0.16, 0.16, 3.6, dark, x, 2.3, -1.3, undefined, 8); box(g, 0.9, 2.8, 0.2, 0xc8304a, x * 0.86, 2.3, -1.3); }
    box(g, 5.6, 0.6, 0.3, 0xc8304a, 0, 4.1, -1.3);
    bulbs(g, -2.6, 3.9, -1, 2.6, 3.9, -1, 12, fx);
    for (const x of [-1.3, 1.3]) { cyl(g, 0.42, 0.42, 0.5, 0x2a78c8, x, 0.85, 0, undefined, 14); cyl(g, 0.44, 0.44, 0.06, 0xfff0d0, x, 1.12, 0, undefined, 14); }
    fx.lights.push({ at: g, y: 3, color: 0xffd0a0, power: 14, range: 10 });
  },
  fort(g) {
    for (let i = 0; i < 11; i++) { const x = -2.5 + i * 0.5; box(g, 0.48, 1.3 + (i % 2) * 0.4, 0.8, i % 3 ? 0xe4f2ff : 0xcfe6fa, x, 0.65 + (i % 2) * 0.2, 0); }
    for (const x of [-2.9, 2.9]) { cyl(g, 0.8, 0.9, 2.3, 0xdcefff, x, 1.15, 0, undefined, 12); cone(g, 0.95, 1, 0x4a9ae0, x, 2.8, 0, 12); cyl(g, 0.04, 0.04, 0.8, dark, x, 3.6, 0); box(g, 0.5, 0.3, 0.04, 0xffc02a, x + 0.26, 3.85, 0); }
  },
  pen(g, fx, pad, pen) {
    const r = pen.r;
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * TAU;
      if (Math.abs(a - Math.PI / 2) < 0.5) continue; // the gate faces the camera
      cyl(g, 0.12, 0.14, 1.1, wood, Math.cos(a) * r, 0.55, Math.sin(a) * r, undefined, 7);
      ball(g, 0.15, snow, Math.cos(a) * r, 1.14, Math.sin(a) * r).scale.set(1, 0.5, 1);
      for (const y of [0.45, 0.85]) box(g, r * 0.32, 0.12, 0.1, 0xb88448, Math.cos(a + 0.157) * r * 0.99, y, Math.sin(a + 0.157) * r * 0.99).rotation.y = -(a + 0.157) + Math.PI / 2;
    }
    fanous(g, -1.9, 1.5, r - 0.2); fanous(g, 1.9, 1.5, r - 0.2);
    fx.lights.push({ at: g, y: 2, z: r, color: 0xffb040, power: 10, range: 9 });
  },
  trough(g) {
    box(g, 3.4, 0.5, 1, dark, 0, 0.65, 0); for (const x of [-1.4, 1.4]) box(g, 0.2, 0.6, 1.1, wood, x, 0.3, 0);
    for (let i = 0; i < 5; i++) item(g, 'hay').position.set(-1.2 + i * 0.6, 1.05, (i % 2) * 0.2 - 0.1);
  },
  barn(g, fx) {
    box(g, 4.4, 2.6, 3, 0xb8402f, 0, 1.3, 0); roof(g, 4.4, 3, 1.7, 0x6a4a3a, 2.6);
    box(g, 1.8, 1.9, 0.1, 0x7a2418, 0, 0.95, 1.52);
    for (const a of [-0.75, 0.75]) box(g, 2.5, 0.14, 0.12, 0xfff0d0, 0, 0.95, 1.6).rotation.z = a;
    windowAt(g, -1.6, 1.8, 1.55, 0.5); windowAt(g, 1.6, 1.8, 1.55, 0.5);
    fx.lights.push({ at: g, y: 1.5, z: 2.5, color: 0xffb050, power: 9, range: 7 });
  },
  well(g) {
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; box(g, 0.6, 0.9, 0.4, i % 2 ? 0x8d99a8 : 0xa8b4c0, Math.cos(a), 0.45, Math.sin(a)).rotation.y = -a + Math.PI / 2; }
    const w = new THREE.Mesh(new THREE.CircleGeometry(0.85, 20), mat(0x1a5a8a, { rough: 0.05, metal: 0.3 })); w.rotation.x = -Math.PI / 2; w.position.y = 0.7; g.add(w);
    for (const x of [-1.1, 1.1]) cyl(g, 0.1, 0.1, 2.6, dark, x, 1.3, 0, undefined, 8);
    roof(g, 2.4, 1.6, 0.7, 0x2a7ac8, 2.5);
    cyl(g, 0.22, 0.17, 0.34, wood, 0.2, 1.4, 0, undefined, 10); cyl(g, 0.015, 0.015, 0.9, 0x403020, 0.2, 2.0, 0, undefined, 5);
  },
  bell(g, fx) {
    for (const x of [-0.8, 0.8]) cyl(g, 0.12, 0.14, 2.8, dark, x, 1.4, 0, undefined, 8); box(g, 2, 0.2, 0.3, wood, 0, 2.8, 0);
    const bell = group(g, 0, 2.7, 0); cone(bell, 0.55, 0.8, 0xe8b030, 0, -0.5, 0, 16, { metal: 0.85, rough: 0.25 }); ball(bell, 0.14, 0x8a5a10, 0, -0.95, 0);
    fx.swing.push(bell);
  },
  lamp(g, fx) {
    cyl(g, 0.5, 0.65, 0.3, 0x707a90, 0, 0.15, 0, undefined, 10);
    cyl(g, 0.12, 0.16, 3.4, 0x3a3040, 0, 1.9, 0, undefined, 8);
    box(g, 1.1, 0.12, 0.12, 0x3a3040, 0.45, 3.5, 0);
    fanous(g, 0.95, 2.9, 0, 1.7);
    ball(g, 0.16, snow, 0, 3.66, 0).scale.set(1, 0.6, 1);
    fx.lights.push({ at: g, y: 3, x: 0.9, color: 0xffb038, power: 34, range: 15 });
    fx.halos.push({ at: g, x: 0.95, y: 2.85, z: 0, color: 0xffa020, size: 3.6 });
  },
  bridge(g, fx) {
    for (let i = 0; i < 8; i++) box(g, 3.5, 0.2, 0.46, i % 2 ? 0xb88448 : 0xa87438, 0, 0.18 + Math.sin((i / 7) * Math.PI) * 0.22, -1.75 + i * 0.5);
    for (const x of [-1.8, 1.8]) { for (const z of [-1.9, 1.9]) { cyl(g, 0.15, 0.17, 1.7, dark, x, 0.75, z, undefined, 8); ball(g, 0.2, 0xffc860, x, 1.72, z, { glow: 1 }); } for (let i = 0; i < 8; i++) box(g, 0.1, 0.1, 0.54, 0xd8b878, x, 1.3 - Math.sin((i / 7) * Math.PI) * 0.35, -1.75 + i * 0.5); }
    fx.lights.push({ at: g, y: 2, color: 0xffc060, power: 8, range: 7 });
  },
  cart(g) {
    for (const z of [-0.5, 0.5]) box(g, 4.4, 0.08, 0.12, 0x8a8a98, 0, 0.05, z, { metal: 0.7, rough: 0.35 });
    for (let i = 0; i < 7; i++) box(g, 0.2, 0.06, 1.5, dark, -2 + i * 0.66, 0.03, 0);
    box(g, 2, 1, 1.3, 0x8a5a3a, 0, 0.9, 0); box(g, 2.15, 0.14, 1.45, 0x606878, 0, 1.4, 0);
    for (const x of [-0.65, 0.65]) for (const z of [-0.72, 0.72]) { const w = cyl(g, 0.34, 0.34, 0.16, 0x404450, x, 0.36, z, undefined, 14); w.rotation.x = Math.PI / 2; }
    for (let i = 0; i < 6; i++) gem(g, 0.28, [0x38d8ff, 0xc070ff, 0x50f0b0][i % 3], -0.6 + (i % 3) * 0.6, 1.6 + (i > 2 ? 0.25 : 0), (i % 2) * 0.35 - 0.17, 1.4);
  },
  heart(g, fx) {
    cyl(g, 2.2, 2.6, 0.5, 0x4a4660, 0, 0.25, 0, undefined, 10);
    const big = group(g, 0, 0, 0);
    gem(big, 1.35, 0x60e8ff, 0, 3.1, 0, 1.9);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; gem(big, 0.5, i % 2 ? 0xc070ff : 0x50f0b0, Math.cos(a) * 1.7, 1.2, Math.sin(a) * 1.5, 1.9).rotation.z = Math.cos(a) * -0.35; }
    fx.lights.push({ at: g, y: 3.5, color: 0x70e0ff, power: 60, range: 22 });
    fx.halos.push({ at: g, x: 0, y: 3.1, z: 0, color: 0x40c0ff, size: 10 });
  },
  statue(g, fx) {
    cyl(g, 0.9, 1.1, 0.6, 0x6a6480, 0, 0.3, 0, undefined, 10);
    const i = beast(g, 'goat'); i.position.y = 0.6; i.scale.setScalar(1.25);
    i.traverse((o) => { if (o.isMesh) o.material = mat(0x90e8ff, { rough: 0.05, metal: 0.3, glow: 0.4 }); });
    fx.lights.push({ at: g, y: 2, color: 0x80e0ff, power: 10, range: 8 });
  },
  greenhouse(g, fx) {
    box(g, 5, 0.4, 3.2, 0x8a6a4a, 0, 0.2, 0);
    box(g, 4.8, 1.7, 3, 0xcff4ff, 0, 1.25, 0, { alpha: 0.28, rough: 0.05 });
    for (const s of [-1, 1]) box(g, 2.9, 0.08, 3.1, 0xcff4ff, s * 1.2, 2.65, 0, { alpha: 0.34, rough: 0.05 }).rotation.z = -s * 0.46;
    for (const x of [-2.4, -0.8, 0.8, 2.4]) for (const z of [-1.5, 1.5]) box(g, 0.1, 1.7, 0.1, 0xffffff, x, 1.25, z);
    box(g, 0.14, 0.14, 3.2, 0xffffff, 0, 3.24, 0);
    for (let i = 0; i < 15; i++) { const x = -2 + (i % 5), z = -0.9 + Math.floor(i / 5) * 0.9; ball(g, 0.32, 0x46b04a, x, 0.66, z); ball(g, 0.12, [0xe0402a, 0xffc02a, 0xff6aa0][i % 3], x + 0.14, 0.92, z + 0.14); }
    fx.lights.push({ at: g, y: 2, color: 0xfff0a0, power: 8, range: 7 });
  },
  kitchen(g, fx) {
    for (const x of [-2, 2]) for (const z of [-1, 1]) cyl(g, 0.13, 0.15, 2.7, wood, x, 1.35, z, undefined, 8);
    roof(g, 4.2, 2.4, 1, 0x3a8a6a, 2.7);
    box(g, 3.8, 1, 0.8, 0xc89a5a, 0, 0.5, -0.8);
    for (let i = 0; i < 3; i++) { cyl(g, 0.34, 0.3, 0.4, 0x606878, -1.2 + i * 1.2, 1.2, -0.8, { metal: 0.7, rough: 0.35 }, 14); }
    fanous(g, 0, 2.5, 1.1, 0.9);
    fx.smoke.push({ at: g, x: -1.2, y: 1.8, z: -0.8 }); fx.lights.push({ at: g, y: 2.2, color: 0xffb040, power: 10, range: 8 });
  },
  pot(g, fx) {
    cyl(g, 0.9, 0.72, 0.9, 0x404a60, 0, 0.95, 0, { metal: 0.6, rough: 0.4 }, 18);
    torus(g, 0.9, 0.09, 0x606878, 0, 1.4, 0, { metal: 0.7, rough: 0.35 }).rotation.x = Math.PI / 2;
    cyl(g, 0.84, 0.84, 0.05, 0xffa02a, 0, 1.36, 0, { glow: 0.35 }, 18);
    for (let i = 0; i < 5; i++) ball(g, 0.14, i % 2 ? 0xff8a1a : 0x46c04a, Math.cos(i * 1.4) * 0.5, 1.42, Math.sin(i * 1.4) * 0.5);
    flame(g, 0, 0.05, 0.2, 0.55, fx);
    fx.smoke.push({ at: g, x: 0, y: 1.7, z: 0 });
  },
  cellar(g) {
    box(g, 4, 2, 2.6, 0xb0a292, 0, 1, 0); roof(g, 4, 2.6, 1.2, 0x8a5a30, 2);
    box(g, 1.3, 1.4, 0.1, dark, 0, 0.7, 1.32);
    for (let i = 0; i < 3; i++) { const s = sackNode(g); s.g.position.set(-1.6 + i * 0.3 + (i > 1 ? 2.4 : 0), 0, 1.8); s.g.scale.setScalar(0.7); }
  },
  mill(g, fx) {
    cyl(g, 1.1, 1.7, 4.4, 0xe8dcc0, 0, 2.2, 0, undefined, 10);
    cone(g, 1.5, 1.4, 0xb8402f, 0, 5.1, 0, 10); cone(g, 0.7, 0.66, snow, 0, 5.55, 0, 10);
    box(g, 0.9, 1.3, 0.14, dark, 0, 0.65, 1.62); windowAt(g, 0, 2.3, 1.45, 0.5);
    const hub = group(g, 0, 4.1, 1.55);
    ball(hub, 0.25, dark);
    for (let i = 0; i < 4; i++) { const a = group(hub); a.rotation.z = (i / 4) * TAU; box(a, 0.12, 2.8, 0.1, dark, 0, 1.4, 0); box(a, 0.7, 2, 0.06, 0xfff4e0, 0.38, 1.7, 0); }
    fx.spin.push(hub);
  },
  scarecrow(g) {
    cyl(g, 0.1, 0.1, 2.4, dark, 0, 1.2, 0, undefined, 7); box(g, 1.8, 0.14, 0.14, dark, 0, 1.8, 0);
    box(g, 0.9, 1, 0.5, 0x2a78c8, 0, 1.6, 0); ball(g, 0.45, 0xe8c880, 0, 2.55, 0);
    cyl(g, 0.75, 0.75, 0.08, 0xc8963a, 0, 2.85, 0, undefined, 16); cone(g, 0.45, 0.6, 0xc8963a, 0, 3.15, 0);
    for (const s of [-1, 1]) ball(g, 0.06, 0x14100c, s * 0.15, 2.62, 0.42);
    torus(g, 0.3, 0.09, 0xe0402a, 0, 2.15, 0).rotation.x = Math.PI / 2;
  },
  shelter(g, fx) {
    box(g, 4.4, 2.2, 3, 0x9a7a74, 0, 1.1, 0);
    for (let i = 0; i < 26; i++) box(g, 0.64, 0.32, 0.08, i % 2 ? 0x846864 : 0xb09490, (hash(i) - 0.5) * 3.7, 0.25 + hash(i + 7) * 1.7, 1.52);
    roof(g, 4.4, 3, 1.4, 0x6d4a33, 2.2);
    box(g, 1, 1.5, 0.14, 0x4a2e1a, 0, 0.75, 1.56); windowAt(g, -1.4, 1.35, 1.58, 0.56); windowAt(g, 1.4, 1.35, 1.58, 0.56);
    fx.smoke.push({ at: g, x: 1.3, y: 3.6, z: -0.6 }); box(g, 0.5, 1, 0.5, 0x606878, 1.3, 3.2, -0.6);
    fx.lights.push({ at: g, y: 1.5, z: 2.8, color: 0xffb050, power: 14, range: 9 });
  },
  sign(g) {
    cyl(g, 0.13, 0.15, 2.6, dark, 0, 1.3, 0, undefined, 8);
    box(g, 1.7, 0.5, 0.14, 0xd8a864, 0.35, 2.3, 0); box(g, 1.5, 0.45, 0.14, 0xc89a5a, -0.3, 1.7, 0);
    for (const [x, y, s] of [[1.3, 2.3, -1], [-1.15, 1.7, 1]]) cone(g, 0.34, 0.4, y > 2 ? 0xd8a864 : 0xc89a5a, x, y, 0, 3).rotation.z = s * Math.PI / 2;
    ball(g, 0.24, snow, 0, 2.68, 0).scale.set(1.2, 0.5, 1);
  },
  stall(g, fx) {
    box(g, 3.8, 1, 1.2, 0xc89a5a, 0, 0.5, 0); box(g, 4, 0.12, 1.4, 0xe8c888, 0, 1.06, 0);
    for (const x of [-1.9, 1.9]) cyl(g, 0.09, 0.09, 3, dark, x, 1.5, -0.4, undefined, 7);
    for (let i = 0; i < 8; i++) { const s = box(g, 0.52, 0.12, 1.8, i % 2 ? 0xd8304a : 0xfff4e0, -1.82 + i * 0.52, 3.05, -0.1); s.rotation.x = 0.28; ball(g, 0.26, i % 2 ? 0xd8304a : 0xfff4e0, -1.82 + i * 0.52, 2.74, 0.76).scale.set(1, 0.7, 0.4); }
    for (let i = 0; i < 4; i++) item(g, ['soup', 'carrot', 'grill', 'soup'][i]).position.set(-1.3 + i * 0.85, 1.3, 0);
    fanous(g, -1.9, 2.4, 0.5, 0.8); fanous(g, 1.9, 2.4, 0.5, 0.8);
    fx.lights.push({ at: g, y: 2.6, z: 1, color: 0xffb860, power: 16, range: 10 });
  },
  lights(g, fx) {
    for (const x of [-6, 0, 6]) { cyl(g, 0.1, 0.13, 3.8, dark, x, 1.9, 0, undefined, 8); fanous(g, x, 4.2, 0, 0.9, x ? 0x4ac0ff : 0xff6a8a); }
    bulbs(g, -6, 3.7, 0, 0, 3.7, 0, 12, fx, 0.8); bulbs(g, 0, 3.7, 0, 6, 3.7, 0, 12, fx, 0.8);
    fx.lights.push({ at: g, x: -3, y: 3, color: 0xff90b0, power: 12, range: 10 }, { at: g, x: 3, y: 3, color: 0x90d0ff, power: 12, range: 10 });
  },
  swing(g, fx) {
    for (const x of [-1.5, 1.5]) for (const z of [-0.6, 0.6]) cyl(g, 0.1, 0.12, 3, dark, x, 1.45, z * 0.5, undefined, 7).rotation.x = -z * 0.35;
    box(g, 3.4, 0.16, 0.16, wood, 0, 2.9, 0);
    const s = group(g, 0, 2.85, 0); for (const x of [-0.55, 0.55]) cyl(s, 0.03, 0.03, 2, 0xd8b878, x, -1, 0, undefined, 5); box(s, 1.4, 0.16, 0.6, 0xd83a3a, 0, -2, 0);
    fx.swing.push(s);
  },
  benchbase(g) { for (let i = 0; i < 4; i++) log(g, 0.2, 2.4, 0, 0.2, -0.6 + i * 0.4); },
  bench(g, fx) {
    box(g, 3.2, 0.24, 1.4, 0xb88448, 0, 1, 0); for (const x of [-1.4, 1.4]) box(g, 0.24, 1, 1.2, dark, x, 0.5, 0);
    fanous(g, -0.9, 1.45, 0); fanous(g, 0.2, 1.45, 0.2, 0.8, 0x4ac0ff); gem(g, 0.3, 0x50e0ff, 1.1, 1.45, 0, 1.5);
    fx.lights.push({ at: g, y: 2, color: 0xffb040, power: 12, range: 8 });
  },
  ring1(g, fx, pad, extra) { ringOn(g, fx, extra, 3.6, 2.3, 14); },
  ring2(g, fx, pad, extra) { ringOn(g, fx, extra, 2.6, 4.8, 10); },
  startop(g, fx, pad, extra) {
    const t = group(g, extra.x - pad.x, 10.1, extra.y - pad.y);
    gem(t, 0.75, 0xffe040, 0, 0, 0, 1.25, { glow: 1.6, rough: 0.2 });
    for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + Math.PI / 2; const c = cone(t, 0.28, 1.2, 0xffd030, Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0, 6, { glow: 1.4 }); c.rotation.z = a - Math.PI / 2; }
    fx.halos.push({ at: t, x: 0, y: 0, z: 0, color: 0xffd040, size: 8 });
    fx.lights.push({ at: t, y: 0, color: 0xffd060, power: 70, range: 26 });
  },
  house(g, fx) {
    box(g, 3.6, 2.2, 2.8, 0xe8c48a, 0, 1.1, 0); roof(g, 3.6, 2.8, 1.5, 0x3a5aa8, 2.2);
    box(g, 0.9, 1.4, 0.1, 0x8a3a2a, 0, 0.7, 1.42); windowAt(g, -1.15, 1.35, 1.44); windowAt(g, 1.15, 1.35, 1.44);
    bulbs(g, -2, 2.15, 1.75, 2, 2.15, 1.75, 11, fx, 0.25);
    fanous(g, 0, 1.95, 1.75, 0.8);
    fx.lights.push({ at: g, y: 1.6, z: 2.6, color: 0xffb050, power: 16, range: 10 });
  },
  arch(g, fx) {
    torus(g, 2.2, 0.16, 0x6a4a9a, 0, 0.2, 0, undefined, Math.PI);
    for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI; const m = ball(g, 0.16, [0xffd23a, 0x4ac0ff, 0xff7ad0][i % 3], Math.cos(a) * 2.2, 0.2 + Math.sin(a) * 2.2, 0.18, { glow: 1.6 }); m.userData.keepMesh = true; fx.bulbs.push(m); }
    for (const x of [-1.2, 0, 1.2]) fanous(g, x, x ? 1.5 : 1.9, 0, 0.7);
    fx.lights.push({ at: g, y: 2.4, color: 0xffc0e0, power: 10, range: 8 });
  },
  cairn(g) {
    for (let i = 0; i < 5; i++) ball(g, 0.9 - i * 0.14, i % 2 ? 0x8d7a76 : 0xa08a84, (hash(i) - 0.5) * 0.2, 0.45 + i * 0.58, 0).scale.set(1.15, 0.65, 1);
    cyl(g, 0.07, 0.07, 2.6, dark, 0, 4, 0, undefined, 6); box(g, 1.5, 0.9, 0.05, 0xe0302a, 0.78, 4.8, 0); box(g, 1.5, 0.3, 0.06, 0xffffff, 0.78, 4.8, 0); box(g, 1.5, 0.3, 0.07, 0x202028, 0.78, 4.5, 0);
  },
  beacon(g, fx) {
    cyl(g, 0.9, 1.4, 4.6, 0x9a8682, 0, 2.3, 0, undefined, 9);
    for (let i = 0; i < 4; i++) cyl(g, 1.38 - i * 0.12, 1.38 - i * 0.12, 0.16, 0x6a5a56, 0, 0.5 + i * 1.1, 0, undefined, 9);
    cyl(g, 1.35, 1.35, 0.3, 0x6d4a33, 0, 4.75, 0, undefined, 12);
    ball(g, 0.7, 0xffd23a, 0, 5.5, 0, { glow: 2 });
    cone(g, 1.2, 0.9, 0xb8402f, 0, 6.6, 0, 8);
    fx.halos.push({ at: g, x: 0, y: 5.5, z: 0, color: 0xffc040, size: 12 });
    fx.lights.push({ at: g, y: 5.5, color: 0xffc860, power: 90, range: 34 });
  },
  bench2(g) { box(g, 2.8, 0.18, 0.9, 0xb88448, 0, 0.7, 0); box(g, 2.8, 0.7, 0.16, 0xb88448, 0, 1.25, -0.45); for (const x of [-1.2, 1.2]) box(g, 0.18, 0.7, 0.8, dark, x, 0.35, 0); },
};

function ringOn(g, fx, tree, r, h, n) {
  const c = group(g, tree.dx, 0, tree.dy);
  torus(c, r, 0.07, 0x8a5a20, 0, h, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    fanous(c, Math.cos(a) * r, h - 0.35, Math.sin(a) * r, 0.75, [0xffb030, 0xff5a6a, 0x4ac0ff, 0x60e080][i % 4]);
  }
  fx.lights.push({ at: c, y: h, z: r, color: 0xffb860, power: 26, range: 14 });
}

/** Add the structure `look` into `g`. `extra` carries what some of them need (the pen, the great tree). */
export function structure(g, look, fx, pad, extra) { (B[look] || B.sign)(g, fx, pad, extra); return g; }

/** The nose, arms, hat and scarf a finished "face" site puts on its snowman. */
export function dressSnowman(m, which) {
  const nose = cone(m, 0.13, 0.62, 0xff8a1a, 0, 3.22, 0.74, 10); nose.rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) { cyl(m, 0.05, 0.07, 1.3, dark, s * 1.15, 2.5, 0, undefined, 6).rotation.z = -s * 1.05; ball(m, 0.14, which ? 0x2a78c8 : 0xd83a3a, s * 1.72, 2.83, 0); }
  torus(m, 0.5, 0.15, which ? 0x2a9a5a : 0xd8303a, 0, 2.82, 0).rotation.x = Math.PI / 2;
  box(m, 0.28, 0.9, 0.14, which ? 0x2a9a5a : 0xd8303a, 0.35, 2.4, 0.66).rotation.z = 0.15;
  cyl(m, 0.62, 0.62, 0.09, 0x2a2a3a, 0, 3.62, 0); cyl(m, 0.38, 0.38, 0.6, 0x2a2a3a, 0, 3.95, 0); cyl(m, 0.39, 0.39, 0.14, which ? 0xffc02a : 0xd8303a, 0, 3.74, 0);
}

export { log, roof, gem };
