// The plane, the sky pirates, the birds, the pickups and the floating islands in 3D, over the painted sky and land.
// The camera looks down at a slant with no perspective; place() keeps every thing on the same pixel as the flat game at
// any height, so steering, hits and signs need no change. sim.js is untouched.
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group } from '../../cozy_kit/diorama.js';
import { PAINT_COLORS } from './art.js';

const TAU = Math.PI * 2;
const PITCH = (56 * Math.PI) / 180;
const SP = Math.sin(PITCH), CP = Math.cos(PITCH);
const INK = 0x1d2a4a;

// ---- models: built about 1 unit wide, y up, -z is the top of the screen ----

function capybara(g, x, y, z, k) {
  const c = group(g, x, y, z); c.scale.setScalar(k);
  ball(c, 0.5, 0xa8714a, 0, 0, 0).scale.set(0.92, 0.92, 1.05);
  ball(c, 0.34, 0x8a5a38, 0, -0.05, -0.38).scale.set(1.05, 0.75, 0.9);
  for (const s of [-1, 1]) {
    ball(c, 0.13, 0x6a4028, s * 0.34, 0.42, 0.08);
    ball(c, 0.11, 0xffffff, s * 0.24, 0.27, -0.34); ball(c, 0.06, INK, s * 0.25, 0.3, -0.43);
    ball(c, 0.04, 0x3a2418, s * 0.12, 0.02, -0.7);
  }
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.07, 8, 24), mat(0xffd23a, { rough: 0.5 }));
  strap.rotation.x = Math.PI / 2; strap.position.y = 0.14; c.add(strap);
  return c;
}

function plane(paint) {
  const [c1, c2, c3] = PAINT_COLORS[paint] || PAINT_COLORS.lagoon;
  const g = new THREE.Group();
  const gloss = { rough: 0.35, metal: 0.15 };
  ball(g, 0.25, c1, 0, 0, 0.12, gloss).scale.set(1, 1.05, 3.1);
  ball(g, 0.2, c2, 0, -0.12, 0.2, gloss).scale.set(1, 0.7, 2.8);
  for (const s of [-1, 1]) {
    const wing = ball(g, 0.5, c1, s * 0.52, 0.06, -0.06, gloss); wing.scale.set(1.08, 0.13, 0.46);
    ball(g, 0.14, c3, s * 0.94, 0.08, -0.06).scale.set(0.9, 0.55, 1.5);
    ball(g, 0.11, c3, s * 0.34, -0.34, 0.08, gloss).scale.set(1, 0.9, 3.4);
    box(g, 0.04, 0.24, 0.06, INK, s * 0.34, -0.2, -0.12);
    ball(g, 0.5, c1, s * 0.24, 0.08, 0.82, gloss).scale.set(0.62, 0.1, 0.3);
  }
  box(g, 0.06, 0.42, 0.28, c2, 0, 0.26, 0.84);
  const glass = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 8, 24), mat(0xcfe8ff, { rough: 0.2, metal: 0.4 }));
  glass.rotation.x = Math.PI / 2; glass.position.set(0, 0.24, 0.02); g.add(glass);
  capybara(g, 0, 0.36, 0.04, 0.4);
  const prop = group(g, 0, 0.02, -0.68);
  for (const a of [0, TAU / 3, (2 * TAU) / 3]) box(prop, 0.06, 0.6, 0.03, c3, 0, 0, 0).rotation.z = a;
  ball(g, 0.09, c3, 0, 0.02, -0.7, gloss);
  g.userData.prop = prop;
  return g;
}

function rat(g, x, y, z, k, { hat = true, patch = false } = {}) {
  const r = group(g, x, y, z); r.scale.setScalar(k);
  ball(r, 0.17, 0x9a8a8a, 0, 0, 0).scale.set(1.05, 0.95, 1);
  ball(r, 0.08, 0xb8a8a8, 0, -0.05, 0.14);
  ball(r, 0.035, 0xff7a8a, 0, -0.03, 0.22);
  for (const s of [-1, 1]) {
    ball(r, 0.08, 0xe8a8b0, s * 0.16, 0.11, -0.02).scale.z = 0.4;
    ball(r, 0.04, 0xffffff, s * 0.07, 0.05, 0.14); ball(r, 0.022, INK, s * 0.07, 0.055, 0.175);
  }
  if (patch) ball(r, 0.05, INK, -0.07, 0.05, 0.165);
  if (hat) { cone(r, 0.18, 0.18, 0x2a2a5a, 0, 0.23, -0.02, 10); ball(r, 0.03, 0xffffff, 0, 0.23, 0.11); }
  return r;
}

function balloon(g, color, y, z, r) {
  const b = group(g, 0, y, z);
  ball(b, r, color, 0, 0, 0, { rough: 0.4 }).scale.set(1, 1.1, 1);
  for (let i = 0; i < 4; i++) {
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(r * 0.99, r * 0.07, 6, 28), mat(0xffffff, { rough: 0.5 }));
    stripe.rotation.y = (i / 4) * Math.PI; stripe.scale.set(1.01, 1.11, 1.01); b.add(stripe);
  }
  ball(b, r * 0.16, color, 0, -r * 1.14, 0);
  return b;
}

function enemy(type) {
  const g = new THREE.Group();
  if (type === 'balloon' || type === 'umbrella' || type === 'cage') {
    const col = type === 'cage' ? 0xffd23a : type === 'umbrella' ? 0xe8504a : 0xff8a6a;
    g.userData.float = balloon(g, col, 0.62, -0.2, 0.46);
    for (const s of [-1, 1]) { const rope = box(g, 0.025, 0.62, 0.025, INK, s * 0.17, 0.2, 0.08); rope.rotation.z = -s * 0.3; rope.rotation.x = -0.45; }
    cyl(g, 0.24, 0.19, 0.24, 0xc8904a, 0, -0.06, 0.28, undefined, 14);
    cyl(g, 0.26, 0.26, 0.05, 0x9a6a30, 0, 0.07, 0.28, undefined, 14);
    rat(g, 0, 0.22, 0.3, 1.1);
    if (type === 'cage') {
      const c = group(g, 0, -0.22, 0.58);
      for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; box(c, 0.022, 0.3, 0.022, INK, Math.cos(a) * 0.15, 0, Math.sin(a) * 0.15); }
      cyl(c, 0.17, 0.17, 0.04, INK, 0, 0.16, 0); cyl(c, 0.17, 0.17, 0.04, INK, 0, -0.16, 0);
      ball(c, 0.09, 0xff5a5a, 0, -0.03, 0);
    }
    if (type === 'umbrella') {
      const u = group(g, 0, 0.9, 0.05);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 10, 0, TAU, 0, Math.PI * 0.36), mat(0x4a8ae8, { rough: 0.5, side: true })); dome.position.y = -0.34; dome.castShadow = true; u.add(dome);
      ball(u, 0.06, 0xffd23a, 0, 0.32, 0);
      u.rotation.x = 0.35; g.userData.umbrella = u;
    }
  } else if (type === 'gyro') {
    ball(g, 0.24, 0x5a5a8a, 0, 0, 0, { rough: 0.4, metal: 0.3 }).scale.set(1, 1, 1.35);
    rat(g, 0, 0.24, 0.05, 1.15, { patch: true });
    box(g, 0.1, 0.1, 0.5, 0x3a3a6a, 0, 0.02, -0.5);
    box(g, 0.34, 0.05, 0.14, 0x3a3a6a, 0, 0.06, -0.74);
    cyl(g, 0.03, 0.03, 0.34, INK, 0, 0.4, -0.08);
    const rotor = group(g, 0, 0.58, -0.08);
    box(rotor, 1.3, 0.025, 0.1, 0x3c3c64, 0, 0, 0); box(rotor, 0.1, 0.025, 1.3, 0x3c3c64, 0, 0, 0);
    ball(rotor, 0.06, 0xffd23a, 0, 0.03, 0);
    g.userData.spin = rotor;
  } else if (type === 'glider') {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0.56); sh.lineTo(0.62, -0.26); sh.lineTo(0.12, -0.14); sh.lineTo(0, -0.46); sh.lineTo(-0.12, -0.14); sh.lineTo(-0.62, -0.26); sh.closePath();
    const w = new THREE.Mesh(new THREE.ShapeGeometry(sh), mat(0xffe0a0, { side: true })); w.rotation.x = -Math.PI / 2; w.rotation.y = Math.PI; w.scale.y = -1; w.castShadow = true; g.add(w);
    box(g, 0.08, 0.08, 0.9, 0xe8b060, 0, 0.04, 0);
    rat(g, 0, 0.16, 0.08, 1, { hat: false, patch: true });
  } else { // the thief: a bat-winged rat in a mask
    ball(g, 0.3, 0x3a3a5a, 0, 0, -0.08).scale.set(1, 0.9, 1.15);
    const wings = [];
    for (const s of [-1, 1]) {
      const w = group(g, s * 0.24, 0.05, -0.05);
      for (let i = 0; i < 3; i++) ball(w, 0.16, 0x5a5a8a, s * (0.12 + i * 0.17), 0, i * 0.05).scale.set(1, 0.16, 1.4 - i * 0.28);
      wings.push([w, s]);
    }
    rat(g, 0, 0.22, 0.14, 1.25, { hat: false });
    box(g, 0.34, 0.06, 0.05, INK, 0, 0.29, 0.32);
    g.userData.wings = wings;
  }
  return g;
}

function boss() {
  const g = new THREE.Group();
  const env = group(g, 0, 0.55, -0.38);
  ball(env, 0.5, 0x3a5ab8, 0, 0, 0, { rough: 0.4 }).scale.set(1.85, 0.92, 1);
  for (const x of [-0.55, -0.2, 0.2, 0.55]) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.46 * Math.sqrt(1 - (x / 0.93) ** 2) + 0.012, 0.025, 8, 32), mat(0xf2f4ff)); t.rotation.y = Math.PI / 2; t.position.x = x; env.add(t);
  }
  ball(g, 0.4, 0x8a5a34, 0, -0.05, 0.22).scale.set(1.75, 0.6, 0.78);
  box(g, 1.34, 0.08, 0.6, 0x9a6a3a, 0, 0.14, 0.22);
  for (let i = -2; i <= 2; i++) ball(g, 0.06, 0xffd23a, i * 0.23, -0.04, 0.54, { glow: 0.5 });
  cyl(g, 0.025, 0.025, 0.7, 0x6a4a2a, 0, 1.2, -0.38);
  const flag = group(g, 0.03, 1.42, -0.38);
  box(flag, 0.42, 0.26, 0.02, 0x1d1d2a, 0.21, 0, 0); ball(flag, 0.06, 0xffffff, 0.2, 0.02, 0.02);
  rat(g, 0, 0.4, 0.36, 2, { hat: false, patch: true });
  cone(g, 0.34, 0.26, 0x1d1d2a, 0, 0.78, 0.34, 3);
  ball(g, 0.055, 0xffffff, 0, 0.72, 0.56);
  const props = [];
  for (const s of [-1, 1]) {
    box(g, 0.24, 0.07, 0.07, INK, s * 0.76, 0.02, 0.22);
    const p = group(g, s * 0.9, 0.02, 0.22);
    box(p, 0.42, 0.03, 0.08, 0xdfe6f4, 0, 0, 0); box(p, 0.08, 0.03, 0.42, 0xdfe6f4, 0, 0, 0);
    props.push(p);
  }
  g.userData.props = props; g.userData.flag = flag;
  return g;
}

function bird(type) {
  const [c1, c2] = type === 'robin' ? [0xe83a3a, 0xff8a6a] : type === 'jay' ? [0x3a78e8, 0x9ad0ff] : [0xffd23a, 0xfff29a];
  const g = new THREE.Group();
  ball(g, 0.24, c1, 0, 0, 0.02).scale.set(1, 0.9, 1.4);
  ball(g, 0.16, c2, 0, -0.04, 0.06).scale.set(1, 0.9, 1.4);
  ball(g, 0.17, c1, 0, 0.14, -0.3);
  cone(g, 0.06, 0.16, 0xffb830, 0, 0.12, -0.5, 8).rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) ball(g, 0.035, INK, s * 0.09, 0.24, -0.38);
  const wings = [];
  for (const s of [-1, 1]) {
    const w = group(g, s * 0.16, 0.06, 0);
    ball(w, 0.22, c1, s * 0.2, 0, 0).scale.set(1.4, 0.18, 0.8);
    wings.push([w, s]);
  }
  box(g, 0.2, 0.05, 0.22, c1, 0, 0, 0.4);
  g.userData.wings = wings;
  return g;
}

function pickup(p) {
  const g = new THREE.Group();
  if (p.kind === 'cage') {
    const b = bird(p.bird); b.scale.setScalar(0.75); g.add(b);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; box(g, 0.028, 0.72, 0.028, 0xd8a820, Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42, { metal: 0.6, rough: 0.3 }); }
    for (const y of [-0.38, 0.38]) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.035, 8, 28), mat(0xd8a820, { metal: 0.6, rough: 0.3 })); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); }
    g.userData.bird = b;
  } else if (p.kind === 'pearl') {
    ball(g, 0.32, 0xfff4fa, 0, 0, 0, { rough: 0.08, metal: 0.25, glow: 0.18 });
  } else if (p.kind === 'feather') {
    ball(g, 0.5, 0x5ad0a8, 0, 0, 0).scale.set(0.34, 0.09, 1);
    box(g, 0.04, 0.05, 1.15, 0x1a8a68, 0, 0.04, 0.05);
  } else {
    const col = p.cap === 'spread' ? 0xff9a3a : p.cap === 'pierce' ? 0x9a5aff : p.cap === 'shield' ? 0x5aff9a : 0x3ad0ff;
    ball(g, 0.46, col, 0, 0, 0, { rough: 0.15, glow: 0.25 });
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.05, 8, 32), mat(0xffffff, { glow: 0.5 })); g.add(t); g.userData.ring = t;
    const w = { glow: 0.7 };
    if (p.cap === 'spread') for (const a of [-0.7, 0, 0.7]) ball(g, 0.09, 0xffffff, Math.sin(a) * 0.3, 0.42, -Math.cos(a) * 0.25 + 0.1, w);
    else if (p.cap === 'pierce') cone(g, 0.14, 0.4, 0xffffff, 0, 0.48, -0.04, 12, w).rotation.x = -Math.PI / 2;
    else if (p.cap === 'shield') { const s = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 24), mat(0xffffff, w)); s.position.y = 0.46; s.rotation.x = Math.PI / 2; g.add(s); }
    else for (const x of [-0.15, 0.15]) ball(g, 0.08, 0xffffff, x, 0.43, 0, w).scale.z = 2.4;
  }
  return g;
}

function tree(g, x, z, k) {
  cyl(g, 0.03 * k, 0.045 * k, 0.16 * k, 0x8a5a34, x, 0.08 * k, z, undefined, 8);
  ball(g, 0.13 * k, 0x2f9a42, x, 0.22 * k, z); ball(g, 0.09 * k, 0x43b84e, x - 0.04 * k, 0.3 * k, z - 0.02);
}

function house(g, x, z, wall, roof) {
  box(g, 0.24, 0.18, 0.2, wall, x, 0.09, z);
  const r = cone(g, 0.2, 0.17, roof, x, 0.265, z, 4); r.rotation.y = Math.PI / 4;
  box(g, 0.06, 0.09, 0.02, 0x8a5a34, x + 0.03, 0.045, z + 0.1);
  box(g, 0.06, 0.055, 0.02, 0x9ae0ff, x - 0.06, 0.11, z + 0.1, { glow: 0.2 });
}

/** A floating island, radius 1: kind 0 village with a windmill, 1 laundry lines, 2 the giant nest tree. */
function island(kind) {
  const g = new THREE.Group();
  cyl(g, 1, 0.94, 0.12, 0x6ac84a, 0, -0.06, 0, undefined, 28).scale.z = 0.68;
  cyl(g, 0.94, 0.8, 0.14, 0x3f9a3a, 0, -0.19, 0, undefined, 28).scale.z = 0.68;
  const rock = cone(g, 0.82, 0.86, 0x9a6e50, 0, -0.68, 0, 9); rock.rotation.x = Math.PI; rock.scale.z = 0.7;
  for (const [x, y, z, r] of [[-0.55, -0.36, 0.22, 0.22], [0.48, -0.42, 0.18, 0.26], [0.05, -0.6, 0.34, 0.2]]) ball(g, r, 0xb08264, x, y, z);
  box(g, 0.1, 0.5, 0.03, 0x6ac8f0, 0.55, -0.24, 0.57, { glow: 0.3 });
  // a ragged edge: grass tufts and boulders around the rim, a pond and a few flowers, so it reads as land and not a plate
  for (let i = 0; i < 18; i++) {
    const an = (i / 18) * TAU, k = 0.9 + ((i * 7) % 5) * 0.028, x = Math.cos(an) * k, z = Math.sin(an) * k * 0.68;
    if (i % 3) ball(g, 0.1 + ((i * 11) % 4) * 0.022, i % 2 ? 0x5ab83e : 0x86d65a, x, -0.05, z).scale.y = 0.6;
    else ball(g, 0.12, 0xb8a690, x * 1.02, -0.14, z * 1.02);
  }
  for (let i = 0; i < 9; i++) ball(g, 0.026, [0xffffff, 0xffd23a, 0xff7aa8][i % 3], Math.cos(i * 2.4) * (0.3 + (i % 4) * 0.13), 0.02, Math.sin(i * 2.4) * (0.24 + (i % 3) * 0.1));
  const pond = cyl(g, 0.2, 0.2, 0.012, 0x6ac8f0, 0.46, 0.004, 0.24, { rough: 0.15, glow: 0.15 }, 20); pond.scale.z = 0.62; pond.castShadow = false;
  if (kind === 0) {
    house(g, -0.4, -0.14, 0xfff0d8, 0xee6a5a); house(g, 0.14, -0.2, 0xfbe2c0, 0xe8a030); house(g, -0.06, 0.24, 0xf2ecff, 0x4a8ae0);
    tree(g, -0.72, 0.1, 1); tree(g, 0.34, 0.3, 0.9); tree(g, 0.3, -0.48, 1);
    cyl(g, 0.06, 0.11, 0.4, 0xfbf4ea, 0.64, 0.2, -0.1, undefined, 10);
    cone(g, 0.09, 0.12, 0xee6a5a, 0.64, 0.46, -0.1, 10);
    const mill = group(g, 0.64, 0.36, 0.02);
    for (let i = 0; i < 4; i++) { const a = group(mill, 0, 0, 0); a.rotation.z = (i * Math.PI) / 2; box(a, 0.07, 0.3, 0.02, 0xfff6e0, 0, 0.17, 0); }
    g.userData.mill = mill;
  } else if (kind === 1) {
    house(g, -0.02, -0.28, 0xfff0d8, 0x3fae8a);
    for (const x of [-0.62, 0.62]) cyl(g, 0.03, 0.03, 0.55, 0x8a5a34, x, 0.27, 0.08);
    box(g, 1.24, 0.012, 0.012, INK, 0, 0.53, 0.08);
    const cloths = [];
    [0xff6a8a, 0xffd23a, 0x6ad0ff, 0x9a7aff, 0x6ae08a].forEach((c, i) => { const h = group(g, -0.44 + i * 0.22, 0.53, 0.08); box(h, 0.16, 0.2, 0.015, c, 0, -0.11, 0); cloths.push(h); });
    tree(g, -0.4, 0.36, 1.1); tree(g, 0.5, 0.3, 1);
    g.userData.cloths = cloths;
  } else {
    cyl(g, 0.1, 0.18, 0.5, 0x9a6a3a, 0, 0.25, -0.1);
    for (const [x, y, z, r, c] of [[-0.32, 0.6, -0.14, 0.3, 0x2f9a42], [0.32, 0.6, -0.14, 0.3, 0x2f9a42], [0, 0.82, -0.18, 0.36, 0x3ab04a], [-0.14, 0.56, 0.02, 0.28, 0x43b84e], [0.18, 0.54, 0.02, 0.26, 0x3ab04a]]) ball(g, r, c, x, y, z);
    const nest = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 8, 24), mat(0xc8905a)); nest.rotation.x = Math.PI / 2; nest.position.set(0, 0.06, 0.32); g.add(nest);
    for (const x of [-0.07, 0.07]) ball(g, 0.07, 0xffffff, x, 0.11, 0.32).scale.y = 1.25;
    tree(g, -0.62, 0.16, 1.2); tree(g, 0.6, -0.1, 1);
  }
  return g;
}

function cloud() {
  const g = new THREE.Group();
  for (const [x, z, r] of [[0, 0.06, 0.55], [0.55, 0, 0.72], [1.1, 0.08, 0.5]]) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat(0xffffff, { alpha: 0.82, rough: 1, glow: 0.12 })); m.position.set(x - 0.55, 0, z); m.scale.y = 0.55; g.add(m);
  }
  return g;
}

export function makeSkyCapyView() {
  const canvas = document.createElement('canvas');
  canvas.className = 'sc-gl';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xeaf6ff, 0x8a7a66, 1.6));
  const sun = new THREE.DirectionalLight(0xfff0d4, 2.1); sun.position.set(-0.5, 1, 0.45); scene.add(sun);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 30000);
  let size = '', H = 1;

  /** Put [o] on screen pixel (sx, sy), [h] pixels above the flight level. */
  const place = (o, sx, sy, h = 0) => o.position.set(sx, h, (sy + h * CP) / SP);

  const things = new Map(); // sim object -> model
  const get = (key, make) => { let m = things.get(key); if (!m) { m = make(); things.set(key, m); scene.add(m); } m.userData.live = true; return m; };
  const remove = (m) => { scene.remove(m); m.traverse((o) => { if (o.isMesh && o.geometry.type === 'TorusGeometry') o.geometry.dispose(); }); };

  const many = (geo, material, max) => { const m = new THREE.InstancedMesh(geo, material, max); m.frustumCulled = false; m.count = 0; scene.add(m); return m; };
  const bubbles = many(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0.2, emissive: 0x2a6a9a, emissiveIntensity: 0.5, transparent: true, opacity: 0.82 }), 260);
  const shine = many(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), 260);
  const shots = many(new THREE.SphereGeometry(1, 12, 10), new THREE.MeshStandardMaterial({ color: 0xff3a52, emissive: 0xe8203a, emissiveIntensity: 0.8 }), 200);
  const cores = many(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), 200);
  const dummy = new THREE.Object3D();
  const tint = { homing: new THREE.Color(0xff8a8a), dart: new THREE.Color(0x58a8ff), bubble: new THREE.Color(0x86d2ff) };
  const put = (mesh, i, sx, sy, h, r) => { place(dummy, sx, sy, h); dummy.scale.setScalar(r); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); };

  const isles = []; const puffs = [];
  let mine = null, paintNow = '';
  const shield = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), new THREE.MeshStandardMaterial({ color: 0x8ad8ff, emissive: 0x3aa8ff, emissiveIntensity: 0.5, transparent: true, opacity: 0.24, depthWrite: false }));
  scene.add(shield);

  return {
    canvas,
    resize(w, h, dpr) {
      const k = `${w}x${h}x${dpr}`;
      if (k === size) return;
      size = k; H = h;
      renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
      cam.left = -w / 2; cam.right = w / 2; cam.top = h / 2; cam.bottom = -h / 2;
      const dist = 12000, cz = h / (2 * SP);
      cam.position.set(w / 2, dist * SP, cz + dist * CP);
      cam.lookAt(w / 2, 0, cz);
      cam.updateProjectionMatrix();
    },
    /** v: {run, S, X, Y, time, islands:[{x,y,s,kind}], clouds:[{x,y,s,high}], paint, tilt, shakeX, shakeY} */
    draw(v) {
      const { run: r, S, time } = v;
      const dx = v.shakeX, dy = v.shakeY;
      // the scenery far below, then clouds drifting under and over the fight
      v.islands.forEach((isl, i) => {
        let o = isles[i];
        if (!o || o.userData.kind !== isl.kind) { if (o) remove(o); o = island(isl.kind); o.userData.kind = isl.kind; isles[i] = o; scene.add(o); }
        o.scale.setScalar(isl.s * 0.92);
        place(o, isl.x, isl.y + Math.sin(time * 0.8 + i) * S, -H * 1.2);
        o.rotation.y = Math.sin(i * 2.1) * 0.25;
        if (o.userData.mill) o.userData.mill.rotation.z = time * 0.9;
        o.userData.cloths?.forEach((c, k) => { c.rotation.x = Math.sin(time * 3 + k) * 0.3; });
      });
      v.clouds.forEach((c, i) => {
        let o = puffs[i];
        if (!o) { o = cloud(); puffs[i] = o; scene.add(o); }
        o.scale.setScalar(c.s);
        place(o, c.x, c.y, c.high ? H * 0.5 : -H * 1.6 + (i % 2) * H * 0.7);
      });
      for (let i = v.clouds.length; i < puffs.length; i++) puffs[i].visible = false;
      for (let i = 0; i < v.clouds.length; i++) puffs[i].visible = true;

      for (const m of things.values()) m.userData.live = false;
      let nb = 0, ns = 0;
      if (r) {
        for (const p of r.pickups) {
          const m = get(p, () => pickup(p));
          m.scale.setScalar(S * (p.kind === 'cage' ? 7.5 : p.kind === 'capsule' ? 6 : 4.2));
          place(m, v.X(p.x) + dx, v.Y(p.y) + dy + Math.sin(time * 3 + p.x) * S * 0.5);
          m.rotation.y = p.kind === 'capsule' ? Math.sin(time * 2) * 0.4 : p.kind === 'cage' ? time * 0.8 : time * 1.6 + p.x;
          if (m.userData.ring) { m.userData.ring.rotation.x = time * 2; m.userData.ring.rotation.y = time * 1.3; }
          if (m.userData.bird) m.userData.bird.userData.wings.forEach(([w, s]) => { w.rotation.z = s * Math.sin(time * 16) * 0.5; });
        }
        for (const en of r.enemies) {
          const m = get(en, () => (en.type === 'boss' ? boss() : enemy(en.type)));
          m.scale.setScalar(en.type === 'boss' ? S * en.r * 1.45 : S * en.r * 2.15);
          const id = en.id || 0;
          place(m, v.X(en.x) + dx, v.Y(en.y) + dy);
          m.rotation.z = Math.sin(time * 2 + id) * 0.08;
          m.rotation.y = Math.sin(time * 1.3 + id) * 0.18;
          if (m.userData.float) m.userData.float.position.y = 0.62 + Math.sin(time * 3 + id) * 0.04;
          if (m.userData.spin) m.userData.spin.rotation.y = time * 22;
          m.userData.wings?.forEach(([w, s]) => { w.rotation.z = s * Math.sin(time * 14) * 0.45; });
          m.userData.props?.forEach((p) => { p.rotation.y = time * 24; });
          if (m.userData.flag) m.userData.flag.rotation.y = Math.sin(time * 5) * 0.25;
        }
        let i = 0;
        for (const w of r.wings) {
          const m = get(w, () => bird(w.type));
          m.scale.setScalar(S * 5.6);
          place(m, v.X(w.x) + dx, v.Y(w.y) + dy);
          m.userData.wings.forEach(([wg, s]) => { wg.rotation.z = s * Math.sin(time * 18 + i) * 0.55; });
          i++;
        }
        for (const b of r.bullets) {
          if (nb >= 260) break;
          const x = v.X(b.x) + dx, y = v.Y(b.y) + dy, rad = S * b.r * 1.4;
          put(bubbles, nb, x, y, 0, rad); bubbles.setColorAt(nb, tint[b.kind] || tint.bubble);
          put(shine, nb, x - rad * 0.32, y - rad * 0.32, rad, rad * 0.22); nb++;
        }
        for (const b of r.eb) {
          if (ns >= 200) break;
          const x = v.X(b.x) + dx, y = v.Y(b.y) + dy, rad = S * b.r * 1.15;
          put(shots, ns, x, y, 0, rad); put(cores, ns, x, y, rad * 1.1, rad * 0.45); ns++;
        }
      }
      for (const [k, m] of things) if (!m.userData.live) { remove(m); things.delete(k); }
      for (const [mesh, n] of [[bubbles, nb], [shine, nb], [shots, ns], [cores, ns]]) { mesh.count = n; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; }

      // the plane (it waits in the middle on the menu)
      const paint = r ? r.stats.paint : v.paint;
      if (!mine || paint !== paintNow) { if (mine) remove(mine); mine = plane(paint); mine.rotation.order = 'YZX'; paintNow = paint; scene.add(mine); }
      const px = r ? v.X(r.px) + dx : v.menu.x, py = r ? v.Y(r.py) + dy : v.menu.y;
      mine.scale.setScalar(r ? S * 10 : S * 22);
      place(mine, px, py, S * 2);
      const tilt = r ? Math.max(-1, Math.min(1, v.tilt)) : Math.sin(time) * 0.3;
      mine.rotation.z = -tilt * 0.55; mine.rotation.y = -tilt * 0.18 + (r ? 0 : Math.sin(time * 0.5) * 0.5);
      mine.userData.prop.rotation.z = time * 34;
      const hurt = r && r.inv > 0 && r.state === 'play';
      mine.visible = !hurt || Math.sin(time * 40) > -0.45;
      shield.visible = !!r && (r.inv > 0.3 || r.shieldT > 0) && r.state === 'play';
      if (shield.visible) { place(shield, px, py, S * 2); shield.scale.setScalar(S * 11 + Math.sin(time * 12) * S * 0.6); }
      renderer.render(scene, cam);
    },
    dispose() { renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); },
  };
}
