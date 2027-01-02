// The lagoon in 3D over the painted sky and water: rock ledges, reefs, caves and temple ruins, clams that open, divers,
// the diving bell and both boats. The camera has no perspective and looks down a little; place() keeps every thing on the
// same screen pixel as the flat game, so taps, buttons and floating text need no change.
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, hash } from '../../cozy_kit/diorama.js';

const TAU = Math.PI * 2;
const PITCH = (17 * Math.PI) / 180;
const SP = Math.sin(PITCH), CP = Math.cos(PITCH);
const CLAM = ['#b87ad8', '#d86a9a', '#8a6ad8', '#6a8ad8', '#4ac8b8', '#c8a83a'];
const glow = (c, a) => mat(c, { glow: 0.9, alpha: a });

function torus(p, r, t, c, x, y, z, arc = TAU) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 8, 24, arc), mat(c, { rough: 0.5 }));
  m.position.set(x, y, z); m.castShadow = true; p.add(m); return m;
}
const pearl = (p, r, x, y, z) => ball(p, r, 0xffffff, x, y, z, { rough: 0.1, metal: 0.25, glow: 0.18 });

// ---- things that move ----
function diver(k) {
  const g = new THREE.Group();
  const body = group(g, 0, 0, 0);
  const suit = k % 2 ? 0xe86a2a : 0xf0a020;
  ball(body, 1.05, suit, 0, 0, 0).scale.set(0.95, 1.35, 0.85);
  cyl(body, 0.42, 0.42, 1.7, 0x8a94a8, -1.0, 0.15, -0.2, { metal: 0.6, rough: 0.3 });
  const head = group(body, 0.1, 2.05, 0);
  ball(head, 0.9, 0xf2c9a0, 0, 0, 0);
  ball(head, 0.94, 0x3a2a1a, -0.14, 0.16, -0.14);
  box(head, 0.9, 0.5, 0.2, 0x8ad8ff, 0.22, 0.04, 0.84, { rough: 0.05, glow: 0.25 });
  torus(head, 0.52, 0.1, 0x2a4a6a, 0.22, 0.04, 0.9).scale.y = 0.6;
  ball(head, 0.16, 0x2a4a6a, 0.5, -0.46, 0.7);
  const legs = [-0.45, 0.45].map((x) => { const l = group(body, x, -1.1, 0); cyl(l, 0.3, 0.24, 1.4, suit, 0, -0.65, 0); box(l, 0.5, 0.2, 1.3, 0x3a3a5a, 0.1, -1.4, 0.4); return l; });
  const arm = group(body, 0.75, 0.5, 0.2);
  cyl(arm, 0.24, 0.2, 1.4, suit, 0.55, -0.1, 0).rotation.z = 1.35;
  ball(arm, 0.24, 0xf2c9a0, 1.25, -0.25, 0);
  const gem = pearl(arm, 0.62, 1.55, -0.1, 0.25);
  const bubbles = [0.3, 0.2, 0.14].map((r) => ball(g, r, 0xffffff, 0.9, 3, 0, { alpha: 0.6, rough: 0.05 }));
  g.userData = { body, legs, gem, bubbles };
  return g;
}

function clam(i) {
  const g = new THREE.Group();
  const col = CLAM[i];
  const shell = (parent, flip) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(3.3, 22, 8, 0, TAU, flip ? 0 : Math.PI / 2, Math.PI / 2), mat(col, { rough: 0.35, side: THREE.DoubleSide }));
    m.scale.set(1, 0.42, 0.75); m.castShadow = true; parent.add(m);
    for (let k = -3; k <= 3; k++) { const a = (k / 3.6) * 1.2; ball(parent, 0.34, col, Math.sin(a) * 3.25, 0, Math.cos(a) * 2.4); }
    return m;
  };
  const low = group(g, 0, 1.4, 0); shell(low, false);
  const hinge = group(g, 0, 1.5, -2.3);
  const top = group(hinge, 0, 0, 2.3); shell(top, true);
  pearl(g, 0.95, 0, 1.55, 0.2);
  g.userData = { hinge };
  return g;
}

function bell() {
  const g = new THREE.Group();
  const brass = { metal: 0.55, rough: 0.35 };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.1, 24, 12, 0, TAU, 0, Math.PI / 2), mat(0xe8a830, brass)); dome.castShadow = true; g.add(dome);
  cyl(g, 2.1, 2.3, 1.5, 0xe8a830, 0, -0.75, 0, brass, 24);
  torus(g, 2.3, 0.2, 0x9a6a10, 0, -1.5, 0).rotation.x = Math.PI / 2;
  ball(g, 0.75, 0x8ad8ff, 0, 0.35, 1.85, { glow: 0.35, rough: 0.05 }).scale.z = 0.5;
  torus(g, 0.82, 0.18, 0x9a6a10, 0, 0.35, 2.0);
  torus(g, 0.45, 0.14, 0x9a6a10, 0, 2.35, 0);
  const load = group(g, 0, -1.25, 2.3);
  for (let k = 0; k < 3; k++) pearl(load, 0.42, -0.9 + k * 0.9, 0, 0);
  g.userData = { load };
  return g;
}

function basket() {
  const g = new THREE.Group();
  cyl(g, 2.5, 1.8, 2.7, 0xb8803a, 0, 1.35, 0, { rough: 0.9 }, 14);
  for (const y of [0.5, 1.4, 2.7]) torus(g, 1.85 + y * 0.25, 0.17, 0x7a4a14, 0, y, 0).rotation.x = Math.PI / 2;
  const pearls = [];
  for (let k = 0; k < 6; k++) pearls.push(pearl(g, 0.66, -1.4 + (k % 3) * 1.4, 2.9 + Math.floor(k / 3) * 0.9, k < 3 ? 0.7 : -0.1));
  g.userData = { pearls };
  return g;
}

// ---- boats and the far island, in units of the flat game (y up from the water) ----
function hull(g, col, trim, w) {
  const s = new THREE.Shape();
  s.moveTo(-w, 3.4); s.lineTo(w, 3.4); s.quadraticCurveTo(w * 0.86, -1.2, w * 0.62, -1.6); s.lineTo(-w * 0.66, -1.6); s.quadraticCurveTo(-w * 0.9, -0.6, -w, 3.4);
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 5, bevelEnabled: true, bevelSize: 0.4, bevelThickness: 0.5, bevelSegments: 2 }), mat(col, { rough: 0.45 }));
  m.position.z = -2.5; m.castShadow = true; m.receiveShadow = true; g.add(m);
  box(g, w * 2.05, 0.75, 6.4, trim, 0, 3.4, 0);
}

function stall() {
  const g = new THREE.Group();
  hull(g, 0xc8352a, 0x8a2218, 10);
  box(g, 8.8, 4.4, 3.6, 0x7a4a2a, 0, 5.8, -0.6);
  box(g, 7.4, 2.4, 0.5, 0xf4e8c8, 0, 5.4, 1.35);
  for (let k = 0; k < 6; k++) pearl(g, 0.5, -2.8 + k * 1.12, 6.8, 1.5);
  for (const x of [-4.6, 4.6]) cyl(g, 0.22, 0.22, 6, 0x5a3a1a, x, 6.6, 1.4);
  for (let k = 0; k < 6; k++) { const a = box(g, 1.8, 0.35, 4.2, k % 2 ? 0xffffff : 0x2ab85a, -4.5 + k * 1.8, 9.7, 0.3); a.rotation.x = 0.34; ball(g, 0.9, k % 2 ? 0xffffff : 0x2ab85a, -4.5 + k * 1.8, 8.95, 2.25).scale.set(1, 0.55, 0.35); }
  const cols = [0xff6a8a, 0xffe04a, 0x6ae0ff, 0xa8ff6a];
  for (let k = 0; k < 7; k++) ball(g, 0.42, cols[k % 4], -5.4 + k * 1.8, 11 + Math.sin(k * 1.6) * 0.4, 0.4, { glow: 0.6 });
  // the keeper behind the counter
  ball(g, 0.95, 0xf2c9a0, -7, 6.4, 0.4); ball(g, 1.2, 0x2a7ab8, -7, 4.6, 0.4).scale.y = 1.2; cone(g, 1.6, 0.9, 0xe8c060, -7, 7.4, 0.4, 16);
  return g;
}

function yacht() {
  const g = new THREE.Group();
  hull(g, 0xf8d8d8, 0xe8708a, 11);
  box(g, 9, 3.2, 4, 0xfff0f0, -0.5, 5.2, -0.4);
  box(g, 5.4, 1.8, 3.2, 0xfff0f0, -0.9, 7.6, -0.5);
  box(g, 5.8, 0.4, 3.6, 0xe8708a, -0.9, 8.6, -0.5);
  for (let k = 0; k < 3; k++) box(g, 1.7, 1.5, 0.3, 0x4a7ab8, -3.4 + k * 2.8, 5.3, 1.65, { metal: 0.4, rough: 0.15 });
  for (let x = -10; x <= 10; x += 2.5) cyl(g, 0.12, 0.12, 1.3, 0xffffff, x, 4.4, 2.9);
  box(g, 20.5, 0.22, 0.22, 0xffffff, 0, 5.05, 2.9);
  ball(g, 0.7, 0xe03a3a, 10.4, 4.4, 2.6);
  const man = group(g, -7.4, 0, 1);
  ball(man, 1, 0x2a2a3a, 0, 5.6, 0).scale.y = 1.6; ball(man, 1.05, 0xf2c9a0, 0, 7.9, 0); cyl(man, 0.85, 0.85, 1, 0xe8c030, 0, 9.1, 0, { metal: 0.5 }); cyl(man, 1.3, 1.3, 0.2, 0xe8c030, 0, 8.65, 0);
  box(man, 1.2, 0.35, 0.2, 0x3a2a1a, 0, 7.5, 1);
  return g;
}

function island() {
  const g = new THREE.Group();
  ball(g, 10, 0xf2dca0, 0, -0.6, 0).scale.set(2.2, 0.27, 0.7);
  for (const [x, s] of [[-5, 0.85], [2.8, 1.1], [9, 0.85]]) {
    const p = group(g, x, 1.6, 0); p.scale.setScalar(s);
    for (let k = 0; k < 6; k++) cyl(p, 0.5 - k * 0.04, 0.58 - k * 0.04, 1.7, k % 2 ? 0x8a5a2a : 0x9a6a36, (k * k) * 0.05, 0.8 + k * 1.5, 0);
    for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; const leaf = group(p, 1.25, 9.4, 0); leaf.rotation.y = a; const b = ball(leaf, 1, 0x2ab85a, 2.2, -0.35, 0); b.scale.set(2.5, 0.28, 0.75); b.rotation.z = -0.3; }
    ball(p, 0.55, 0x7a4a1a, 0.9, 8.8, 0.6); ball(p, 0.55, 0x7a4a1a, 1.8, 8.7, 0.4);
  }
  return g;
}

// ---- each depth has its own garden; x runs 0..56 across the column, y up from the floor ----
const fishAt = (p, col, s) => { const f = group(p, 0, 0, 0); ball(f, 1, col, 0, 0, 0).scale.set(1.35, 0.65, 0.4); cone(f, 0.75, 1.1, col, -1.6, 0, 0, 4).rotation.z = -Math.PI / 2; ball(f, 0.16, 0x1a1a2a, 0.7, 0.14, 0.4); f.scale.setScalar(s); return f; };

const GARDENS = {
  sand_garden(g, moving) {
    for (let k = 0; k < 4; k++) ball(g, 4.6, 0xf6dea0, 56 * (0.2 + k * 0.2), -0.4, -2).scale.set(1.2, 0.3, 0.6);
    for (const fx of [0.34, 0.62]) { const s = group(g, 56 * fx, 1.2, 2.6); for (let p = 0; p < 5; p++) { const a = Math.PI / 2 + p * (TAU / 5); const arm = ball(s, 0.75, 0xff9a3a, Math.cos(a), Math.sin(a), 0); arm.scale.set(1.3, 0.55, 0.45); arm.rotation.z = a; } ball(s, 0.7, 0xffb45a, 0, 0, 0.2); }
    const school = [0, 1, 2, 3, 4].map((k) => fishAt(g, 0xff8c3c, 0.9));
    moving.push((t) => school.forEach((f, k) => f.position.set(56 * 0.12 + ((t * 2.2) % 28) + k * 3.4, 10 + Math.sin(t * 2 + k) * 0.7 - (k % 2) * 1.6, -2)));
  },
  coral_branch(g, moving) {
    for (const bx of [0.34, 0.55, 0.72]) {
      const s = group(g, 56 * bx, 0, -1.5);
      for (const [x, y, len, a] of [[0, 3, 6, 0], [-1.2, 4.9, 3.8, 0.7], [1.1, 5.6, 3.6, -0.68], [-0.7, 6.7, 2.9, 0.5]]) { const b = cyl(s, 0.32, 0.46, len, 0xff7a4a, x, y, 0); b.rotation.z = a; ball(s, 0.5, 0xffb08a, x - Math.sin(a) * len / 2, y + Math.cos(a) * len / 2, 0); }
    }
    for (const ax of [0.43, 0.64]) { const a = group(g, 56 * ax, 0.6, 2.4); ball(a, 1.1, 0x8a3ab8, 0, 0, 0).scale.y = 0.6; const arms = []; for (let p = 0; p < 9; p++) { const t = (p / 9) * TAU; const f = cyl(a, 0.16, 0.24, 1.8, 0xc86aff, Math.cos(t) * 0.8, 1.1, Math.sin(t) * 0.8); ball(f, 0.28, 0xffd2f2, 0, 0.9, 0); arms.push(f); } moving.push((time) => arms.forEach((f, p) => { f.rotation.z = Math.sin(time * 2 + p) * 0.22; })); }
  },
  cave_arch(g, moving, rowU) {
    for (let k = 0; k < 7; k++) cone(g, 2.2, 3 + (k % 3) * 1.6, 0x4a3e70, k * (56 / 6), rowU * 0.8 - (3 + (k % 3) * 1.6) / 2, -3, 9).rotation.x = Math.PI;
    const mouth = group(g, 56 * 0.6, 0, -3.6);
    const dark = new THREE.Mesh(new THREE.CircleGeometry(1, 24, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x0a0620, transparent: true, opacity: 0.8 })); dark.scale.set(9.5, Math.min(11, rowU * 0.55), 1); mouth.add(dark);
    for (let k = 0; k <= 10; k++) { const a = (k / 10) * Math.PI; ball(mouth, 1.7 + hash(k) * 0.9, 0x5a4a82, Math.cos(a) * 10, Math.sin(a) * Math.min(11.4, rowU * 0.57), 0.4); }
    for (const [cx, cs] of [[0.36, 1], [0.42, 0.6], [0.72, 0.8]]) { cone(g, cs * 1.1, cs * 4, 0x8ae8ff, 56 * cx, cs * 2, 1.6, 6).material = glow(0x8ae8ff, 0.85); cone(g, cs * 0.7, cs * 2.4, 0x8ae8ff, 56 * cx + cs * 1.4, cs * 1.2, 2, 6).material = glow(0xbaf2ff, 0.85); }
  },
  glow_deep(g, moving, rowU) {
    const dots = [...Array(14).keys()].map((k) => { const d = ball(g, 0.34, 0x8cf0ff, 56 * (((k * 37) % 90) / 100 + 0.05), rowU * 0.75 * (((k * 53) % 70) / 100) + 1.5, -2); d.material = glow(0x8cf0ff, 0.8); return d; });
    const jellies = [0.34, 0.62].map((jx) => { const j = group(g, 56 * jx, 0, -1); const cap = new THREE.Mesh(new THREE.SphereGeometry(1.9, 18, 10, 0, TAU, 0, Math.PI / 2), glow(0xff96dc, 0.75)); j.add(cap); const tails = [-1.1, -0.35, 0.4, 1.15].map((x) => { const t = cyl(j, 0.12, 0.08, 3.2, 0xffb4eb, x, -1.6, 0); t.material = glow(0xffb4eb, 0.6); return t; }); return { j, cap, tails, jx }; });
    moving.push((time) => {
      dots.forEach((d, k) => d.scale.setScalar(0.34 * (0.75 + 0.35 * Math.sin(time * 1.6 + k * 1.7))));
      for (const o of jellies) { o.j.position.set(56 * o.jx + Math.sin(time * 0.7 + o.jx * 8) * 1.4, rowU * 0.3 + Math.sin(time + o.jx * 5), -1); o.cap.scale.y = 1 + Math.sin(time * 3 + o.jx * 9) * 0.18; o.tails.forEach((t, k) => { t.rotation.z = Math.sin(time * 2 + k) * 0.25; }); }
    });
  },
  garden_fans(g, moving, rowU) {
    for (const [fx, col] of [[0.35, 0xff5aa8], [0.5, 0xb86aff], [0.72, 0xff8a3a]]) { const s = group(g, 56 * fx, 0, -2); const fan = new THREE.Mesh(new THREE.CircleGeometry(4.4, 22, 0, Math.PI), mat(col, { alpha: 0.75, side: THREE.DoubleSide })); s.add(fan); for (const r of [1.5, 2.9, 4.3]) torus(s, r, 0.16, col, 0, 0, 0.1, Math.PI); for (let k = 1; k < 8; k++) cyl(s, 0.1, 0.16, 4.3, col, Math.cos((k / 8) * Math.PI) * 2.15, Math.sin((k / 8) * Math.PI) * 2.15, 0.15).rotation.z = (k / 8) * Math.PI - Math.PI / 2; moving.push((t) => { s.rotation.z = Math.sin(t * 1.3 + fx * 9) * 0.06; }); }
    const turtle = group(g, 0, 0, -1);
    ball(turtle, 1.9, 0x1f8a70, 0, 0, 0).scale.set(1.5, 0.85, 1); ball(turtle, 1.4, 0x2aa888, 0, 0.5, 0.3).scale.set(1.35, 0.7, 1);
    ball(turtle, 0.95, 0x7ac890, 3.3, 0.35, 0.3); ball(turtle, 0.18, 0x102018, 3.8, 0.55, 1.05);
    const flip = [[1.4, 1.6], [-1.8, 1.4]].map(([x, z]) => { const f = ball(turtle, 1, 0x7ac890, x, -1, z); f.scale.set(1.5, 0.3, 0.6); return f; });
    const dolphin = fishAt(g, 0x3a7ab0, 3); dolphin.scale.set(3.4, 2.4, 2.4); cone(dolphin, 0.4, 0.9, 0x3a7ab0, 0, 0.75, 0, 4).rotation.z = 0.4;
    moving.push((t) => { turtle.position.set(56 * (0.55 + 0.08 * Math.sin(t * 0.35)), rowU * 0.42, -1); flip.forEach((f, k) => { f.rotation.z = Math.sin(t * 3 + k * 2) * 0.5; }); dolphin.position.set(56 * (0.3 + 0.1 * Math.sin(t * 0.22 + 2)), rowU * 0.5, -3); dolphin.scale.x = Math.cos(t * 0.22 + 2) >= 0 ? 3.4 : -3.4; });
  },
  temple_ruins(g, moving, rowU) {
    const stone = 0xcbb27a;
    for (const cx of [0.33, 0.45]) { const x = 56 * cx; box(g, 4.2, 1.1, 4.2, stone, x, 0.55, -2); cyl(g, 1.45, 1.6, 9.6, stone, x, 5.9, -2, { rough: 0.9 }, 12); box(g, 4.2, 1.2, 4.2, stone, x, 11.3, -2); for (let s = 1; s < 4; s++) torus(g, 1.6, 0.12, 0x9a845a, x, 1.1 + s * 2.4, -2).rotation.x = Math.PI / 2; }
    const fallen = group(g, 56 * 0.62, 1.5, 0); fallen.rotation.z = -0.16;
    cyl(fallen, 1.35, 1.35, 10.5, stone, 0, 0, 0, { rough: 0.9 }, 12).rotation.z = Math.PI / 2;
    for (const x of [-3, 0, 3]) torus(fallen, 1.38, 0.14, 0x9a845a, x, 0, 0).rotation.y = Math.PI / 2;
    const ped = cone(g, 8.5, 4.4, stone, 56 * 0.25, rowU * 0.8 - 2, -3.5, 4); ped.rotation.y = Math.PI / 4; ped.scale.z = 0.25;
    for (let k = 0; k < 5; k++) box(g, 1.8 - (k % 2) * 0.6, 0.9, 1.8, k % 2 ? stone : 0xb89c60, 56 * (0.73 + (k % 2) * 0.04), 0.45 + k * 0.9, -1).rotation.y = k * 0.6;
  },
};

/** One depth: its rock shelf, garden, rope ladder, clam, bell, basket and divers. */
function ledge(i, o) {
  const g = new THREE.Group();
  const rock = group(g, 0, 0, 0);
  const span = o.span; // screen width in this group's units
  box(rock, span, o.rockU, 8, o.color, 28, -o.rockU / 2, 0, { rough: 0.95 });
  box(rock, span, 0.5, 8.4, '#' + new THREE.Color(o.color).lerp(new THREE.Color(0xffffff), 0.3).getHexString(), 28, -0.2, 0);
  for (let k = 0, x = 28 - span / 2; x < 28 + span / 2; k++, x += 5.5) {
    ball(rock, 1.1 + hash(k + i * 7) * 1.5, o.color, x + hash(k * 3 + i) * 3, -o.rockU * (0.3 + hash(k * 5) * 0.55), 3.9).scale.set(1.3, 0.85, 0.55);
    if (hash(k * 11 + i) > 0.55) ball(rock, 0.5 + hash(k) * 0.5, o.color, x, 0.25, -2.5);
  }
  const live = group(g, 0, 0, 0);
  const moving = [];
  GARDENS[o.motif](live, moving, o.rowU);
  if (i === 0 || i === 1 || i === 4) {
    for (let k = 0; k < 7; k++) {
      const x = 56 * (0.3 + k * 0.08 + (((k * 37 + i * 11) % 5) * 0.004));
      if (k % 2) { const w = group(live, x, 0, -3); const len = 5 + (k % 3); for (let s = 0; s < 4; s++) ball(w, 0.55, 0x2ac85a, Math.sin(s * 1.3) * 0.45, (s + 0.5) * (len / 4), 0).scale.set(0.8, len / 5, 0.5); moving.push((t) => { w.rotation.z = Math.sin(t * 1.5 + k) * 0.12; }); } else { const col = ['#ff6a8a', '#ffa03a', '#b86aff', '#ff4a6a'][(k + i) % 4]; ball(live, 1.25, col, x, 0.5, -2.6); ball(live, 0.85, col, x + 1.2, 0.3, -2); }
    }
  }
  const ladder = group(live, 56 * 0.09, 0, -3);
  const rungs = Math.max(1, Math.floor(o.rowU / 2.4));
  for (const x of [-1, 1]) cyl(ladder, 0.22, 0.22, rungs * 2.4, 0xd8b050, x, (rungs * 2.4) / 2, 0);
  for (let k = 1; k <= rungs; k++) cyl(ladder, 0.16, 0.16, 2, 0xd8b050, 0, k * 2.4 - 1.2, 0).rotation.z = Math.PI / 2;
  const cl = clam(i); cl.position.set(56 * 0.84, 0, 0); live.add(cl);
  const bk = basket(); bk.position.set(56 * 0.2, 0, 1); live.add(bk);
  g.userData = { live, rock, moving, clam: cl, basket: bk };
  return g;
}

export function makeLagoonView(motifs, rockColors) {
  const canvas = document.createElement('canvas');
  canvas.className = 'pd-gl';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight(0xeaf8ff, 0x4a5a90, 1.7);
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.5);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(1024); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.6;
  scene.add(hemi, sun, sun.target);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 20000);

  let W = 1, H = 1, size = '', built = '';
  const ledges = [], divers = [], bells = [];
  const far = island(), red = stall(), pink = yacht();
  scene.add(far, red, pink);
  /** Put [o] on screen pixel (sx, sy), [z] pixels towards the camera. */
  const place = (o, sx, sy, z = 0) => o.position.set(sx, (z * SP - sy) / CP, z);
  const scaled = (o, s, flip = 1) => o.scale.set(s * flip, s / CP, s);

  return {
    canvas,
    resize(w, h, dpr) {
      const k = `${w}x${h}x${dpr}`;
      if (k === size) return;
      size = k; W = w; H = h;
      renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
      cam.left = -w / 2; cam.right = w / 2; cam.top = h / 2; cam.bottom = -h / 2;
      const dist = 6000, cy = -h / (2 * CP);
      cam.position.set(w / 2, cy + dist * SP, dist * CP);
      cam.lookAt(w / 2, cy, 0);
      cam.updateProjectionMatrix();
      const span = Math.max(w, h) * 0.75, c = sun.shadow.camera;
      sun.target.position.set(w / 2, cy, 0);
      sun.position.set(w / 2 - span * 0.35, cy + span, span * 0.8);
      c.left = c.bottom = -span; c.right = c.top = span; c.near = 1; c.far = span * 4; c.updateProjectionMatrix();
    },
    /**
     * v: {u, x0, Wc, rowH, sy, bob, clock, ledges: [{i, open, floor, bellY, load, basket, clamOpen,
     *     divers: [{x, y, dir, has, k}]}]} — all positions in screen pixels.
     */
    draw(v) {
      const { u, x0, Wc, rowH, clock } = v;
      const key = `${size}|${Math.round(u * 100)}|${Math.round(rowH)}`;
      if (key !== built) { built = key; for (const g of ledges) if (g) scene.remove(g); ledges.length = 0; }
      const onSea = v.sy > -u * 14;
      far.visible = red.visible = pink.visible = onSea;
      if (onSea) {
        place(far, x0 + Wc * 0.55, v.sy - u * 0.2, -u * 30); scaled(far, u * 0.95);
        place(red, x0 + Wc * 0.27, v.sy + v.bob); scaled(red, u * 0.95); red.rotation.z = Math.sin(clock * 1.6) * 0.02;
        place(pink, x0 + Wc * 0.76, v.sy - v.bob); scaled(pink, u * 0.95); pink.rotation.z = -Math.sin(clock * 1.6) * 0.02;
      }
      for (const g of ledges) if (g) g.visible = false;
      for (const b of bells) if (b) b.visible = false;
      let used = 0;
      for (const a of v.ledges) {
        let g = ledges[a.i];
        if (!g) { g = ledge(a.i, { motif: motifs[a.i], color: rockColors[a.i], rowU: rowH / u, rockU: (rowH * 0.2) / u, span: W / u + 6 }); ledges[a.i] = g; scene.add(g); }
        g.visible = true;
        place(g, x0, a.floor); scaled(g, u);
        const d = g.userData;
        d.live.visible = a.open;
        d.rock.visible = true;
        d.rock.position.z = 0;
        if (!a.open) continue;
        for (const m of d.moving) m(clock);
        const h = d.clam.userData.hinge;
        h.rotation.x += ((a.clamOpen ? -1.05 : -0.08) - h.rotation.x) * 0.25;
        d.basket.userData.pearls.forEach((p, k) => { p.visible = k < a.basket; });
        let b = bells[a.i];
        if (!b) { b = bell(); const rope = cyl(b, 0.16, 0.16, 1, 0xd8b050, 0, 0, 0); b.userData.rope = rope; bells[a.i] = b; scene.add(b); }
        b.visible = true;
        place(b, x0 + Wc * 0.09, a.bellY, u * 1.5); scaled(b, u);
        b.userData.load.visible = a.load;
        const len = Math.max(0.1, (a.bellY - a.top) / u - 2.6);
        b.userData.rope.scale.y = len; b.userData.rope.position.y = 2.5 + len / 2;
        for (const dv of a.divers) {
          let m = divers[used];
          if (!m || m.userData.k !== dv.k % 2) { if (m) scene.remove(m); m = diver(dv.k); m.userData.k = dv.k % 2; divers[used] = m; scene.add(m); }
          used++;
          m.visible = true;
          const s = u * 0.8 * 1.05;
          place(m, dv.x, dv.y + Math.sin(clock * 6 + dv.k) * s * 0.25, u * (3 + (dv.k % 3)));
          scaled(m, s, dv.dir < 0 ? -1 : 1);
          const ud = m.userData;
          ud.body.rotation.z = -0.3 - Math.max(0, Math.sin(dv.t * Math.PI)) * 0.55;
          ud.body.rotation.y = 0.25;
          ud.legs.forEach((l, k) => { l.rotation.x = Math.sin(clock * 8 + dv.k + k * Math.PI) * 0.55; });
          ud.gem.visible = dv.has;
          ud.bubbles.forEach((bb, k) => { const p = (clock * 0.9 + dv.k * 0.3 + k / 3) % 1; bb.position.set(0.9 + Math.sin(p * 9 + k) * 0.4, 3 + p * 3.2, 0); });
        }
      }
      for (let k = used; k < divers.length; k++) divers[k].visible = false;
      renderer.render(scene, cam);
    },
    dispose() { renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); },
  };
}
