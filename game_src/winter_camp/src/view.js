// Saint Catherine Camp in 3D, seen from above: snow and red granite mountains, pines that shake, fall and grow again, the
// campfire, the things the child builds, the frozen gate, ibex and snow hares. It only draws what the sim says.
import * as THREE from 'three';
import { Diorama, mat, box, cyl, ball, cone, group, hash, paintedGround, speckle } from '../../cozy_kit/diorama.js';
import { Child } from '../../cozy_kit/people3d.js';
import { winterHat, sprite, Effects } from '../../hot_spring/src/cast.js';
import { SIZE, SITE, FIRE, BUILDS, SUMMIT_START } from './sim.js';

const TAU = Math.PI * 2;
const GREENS = [0x2f7454, 0x3c8a62, 0x4aa074];
// where the finished builds stand, round the building site (the summit three sit up behind)
const SPOTS = [[-7.5, -2.5], [7.5, -2.5], [-8, 4.5], [8, 4.5], [-13.5, 1], [13.5, 1], [-11, -8], [0, -10], [11, -8]];

function paint(g, m) {
  const full = [-m, -m, SIZE + 2 * m, SIZE + 2 * m];
  g.fillStyle = '#e8f2fc'; g.fillRect(...full);
  const ell = (x, y, rx, ry, fill) => { g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); };
  for (let i = 0; i < 260; i++) { const x = hash(i) * (SIZE + m) - m / 2, y = hash(i + 300) * (SIZE + m) - m / 2, r = 0.8 + hash(i + 7) * 2.6; ell(x, y + r * 0.12, r, r * 0.42, 'rgba(120,165,220,.18)'); ell(x, y - r * 0.08, r * 0.95, r * 0.34, 'rgba(255,255,255,.85)'); }
  speckle(g, 1600, ...full, ['#ffffff', 'rgba(150,190,240,.55)'], 0.11, 5);
  for (let t = 0; t < 9; t++) for (let k = 0; k < 9; k++) ell(5 + hash(t + 3) * 46 + k * 0.7, 5 + hash(t + 13) * 46 + k * 0.35 + (k % 2) * 0.35, 0.13, 0.09, 'rgba(110,150,200,.45)');
  g.lineCap = 'round';
  for (const [w, col] of [[3, 'rgba(150,180,215,.45)'], [1.8, 'rgba(185,165,140,.45)']]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(FIRE.x, FIRE.y); g.quadraticCurveTo(FIRE.x + 2.5, (FIRE.y + SITE.y) / 2, SITE.x, SITE.y); g.stroke(); }
  ell(FIRE.x, FIRE.y, 6, 5, 'rgba(255,190,120,.28)'); ell(FIRE.x, FIRE.y, 3.2, 2.8, '#cbb79c'); ell(FIRE.x, FIRE.y, 2.6, 2.3, '#dccbb0');
  ell(SITE.x, SITE.y, 4.6, 4, '#d3c4ac');
  // the frozen lake
  ell(45, 44, 7.6, 4.8, '#d5ebf9'); ell(45, 44, 7, 4.3, '#86c4ec'); ell(43, 42.8, 3.6, 1.4, 'rgba(255,255,255,.5)');
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 0.1; g.beginPath(); g.moveTo(41, 45); g.lineTo(45, 44); g.lineTo(47, 46); g.moveTo(45, 44); g.lineTo(48, 42); g.stroke();
}

function pine(p, size) {
  const g = group(p);
  const top = group(g);
  cyl(top, 0.2, 0.28, 1, 0x6a4a2a, 0, 0.5, 0, undefined, 8);
  for (let i = 0; i < 3; i++) {
    const r = 1.35 - i * 0.33, y = 1.55 + i * 0.85;
    cone(top, r, 1.45, GREENS[i], 0, y, 0, 9);
    cone(top, r * 0.55, 0.78, 0xffffff, 0, y + 0.36, 0, 9);
  }
  top.scale.setScalar(size);
  const stump = group(g);
  cyl(stump, 0.3, 0.36, 0.5, 0x8a5a30, 0, 0.25, 0, undefined, 10); cyl(stump, 0.27, 0.27, 0.06, 0xd8a864, 0, 0.52, 0, undefined, 10);
  ball(stump, 0.22, 0xffffff, 0.06, 0.55, -0.05).scale.set(1.1, 0.35, 1);
  stump.scale.setScalar(size);
  return { g, top, stump, size };
}

/** The deep forest all round, drawn in a few big batches so it stays light on a phone. */
function forest(scene) {
  const spots = [];
  for (let row = -15; row < SIZE + 14; row += 2.7) for (let col = -16; col < SIZE + 16; col += 2.5) {
    const x = col + hash(row * 31 + col) * 1.5, z = row + hash(col * 17 + row) * 1.5;
    if (x > -0.5 && x < SIZE + 0.5 && z > -0.5 && z < SIZE + 0.5) continue;
    if (Math.abs(x - SIZE / 2) < 4.5 && z < 2) continue; // the pass beyond the gate
    spots.push([x, z, 0.8 + hash(x + z) * 0.6]);
  }
  const o = new THREE.Object3D();
  const batch = (geo, color, y) => {
    const m = new THREE.InstancedMesh(geo, mat(color), spots.length);
    spots.forEach(([x, z, k], i) => { o.position.set(x, y * k, z); o.scale.setScalar(k); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
    m.receiveShadow = true; scene.add(m);
  };
  batch(new THREE.CylinderGeometry(0.2, 0.3, 1.2, 6), 0x6a4a2a, 0.6);
  for (let i = 0; i < 3; i++) {
    const r = 1.4 - i * 0.34, y = 1.6 + i * 0.95;
    batch(new THREE.ConeGeometry(r, 1.6, 8), [0x286044, 0x327652, 0x3f8c62][i], y);
    batch(new THREE.ConeGeometry(r * 0.55, 0.86, 8), 0xffffff, y + 0.4);
  }
}

/** The red granite of Sinai under snow. */
function mountains(scene) {
  const rockA = 0x9a6a66, rockB = 0xb0807a;
  for (let i = 0; i < 14; i++) {
    const x = -26 + i * 8.6 + hash(i) * 3, z = -24 - hash(i + 5) * 8, h = 11 + hash(i + 9) * 11, r = 7 + hash(i + 2) * 3;
    if (Math.abs(x - SIZE / 2) < 6) continue;
    cone(scene, r, h, i % 2 ? rockA : rockB, x, h / 2, z, 6).rotation.y = i;
    cone(scene, r * 0.43, h * 0.43, 0xffffff, x, h * 0.79, z, 6).rotation.y = i;
  }
  for (let i = 0; i < 16; i++) for (const s of [0, 1]) {
    const x = s ? SIZE + 19 + hash(i) * 4 : -19 - hash(i + 3) * 4, z = -12 + i * 5.4, h = 7 + hash(i + s * 50) * 8;
    cone(scene, 5, h, i % 2 ? rockA : rockB, x, h / 2, z, 6).rotation.y = i * 2;
    cone(scene, 2.15, h * 0.43, 0xffffff, x, h * 0.79, z, 6).rotation.y = i * 2;
  }
}

function hare(p) {
  const g = group(p);
  ball(g, 0.34, 0xffffff, 0, 0.34, 0).scale.set(0.9, 0.85, 1.25);
  ball(g, 0.22, 0xffffff, 0, 0.66, 0.34);
  for (const s of [-1, 1]) { ball(g, 0.09, 0xffffff, s * 0.1, 1.02, 0.28).scale.set(0.7, 3, 0.5); ball(g, 0.04, 0x22304a, s * 0.12, 0.72, 0.52); }
  ball(g, 0.14, 0xf4f8ff, 0, 0.4, -0.45);
  return g;
}

/** The Nubian ibex of the Sinai mountains, with its long sweeping horns. */
function ibex(p, x, z, turn) {
  const g = group(p, x, 0, z);
  const fur = 0xb8875a, dark = 0x6a4a30;
  ball(g, 0.55, fur, 0, 1.05, 0).scale.set(0.8, 0.85, 1.45);
  for (const lx of [-0.25, 0.25]) for (const lz of [-0.55, 0.55]) cyl(g, 0.09, 0.07, 0.8, dark, lx, 0.4, lz, undefined, 8);
  const head = group(g, 0, 1.55, 0.75);
  cyl(head, 0.17, 0.24, 0.5, fur, 0, -0.15, -0.08).rotation.x = 0.6;
  ball(head, 0.26, fur, 0, 0.2, 0.1).scale.set(0.85, 0.9, 1.2);
  cone(head, 0.07, 0.3, dark, 0, -0.08, 0.3).rotation.x = Math.PI;
  for (const s of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.07, 8, 16, Math.PI * 0.85), mat(0x584434));
    horn.position.set(s * 0.14, 0.4, -0.5); horn.rotation.set(0, Math.PI / 2, 0); horn.castShadow = true; head.add(horn);
    ball(head, 0.045, 0x1a1008, s * 0.18, 0.27, 0.32);
    cone(head, 0.08, 0.24, fur, s * 0.27, 0.34, 0).rotation.z = -s * 1.1;
  }
  g.rotation.y = turn;
  return { g, head };
}

/** A pitched roof with snow on it, `w` wide and `d` deep, sitting at height `y`. */
function roof(p, w, d, h, color, y) {
  for (const s of [-1, 1]) {
    const len = Math.hypot(w / 2 + 0.3, h), a = -s * Math.atan2(h, w / 2 + 0.3);
    box(p, len, 0.22, d + 0.6, color, s * (w / 4 + 0.15), y + h / 2, 0).rotation.z = a;
    box(p, len * 0.72, 0.14, d + 0.7, 0xffffff, s * (w / 8 + 0.08), y + h * 0.72, 0).rotation.z = a;
  }
  box(p, 0.3, 0.3, d + 0.75, 0xffffff, 0, y + h + 0.05, 0);
}

function structure(p, id, fx) {
  const g = group(p);
  const windows = (xs, y, z) => { for (const x of xs) { box(g, 0.66, 0.66, 0.08, 0x6a3e14, x, y, z); box(g, 0.5, 0.5, 0.1, 0xffd060, x, y, z, { glow: 0.8 }); } };
  if (id === 'cabin') {
    for (let i = 0; i < 5; i++) { for (const z of [-1.4, 1.4]) cyl(g, 0.22, 0.22, 4, i % 2 ? 0xa8713a : 0xb8803f, 0, 0.22 + i * 0.4, z, undefined, 10).rotation.z = Math.PI / 2; for (const x of [-1.85, 1.85]) cyl(g, 0.22, 0.22, 3.2, i % 2 ? 0xb8803f : 0xa8713a, x, 0.42 + i * 0.4, 0, undefined, 10).rotation.x = Math.PI / 2; }
    roof(g, 4, 3, 1.5, 0xc8453a, 2.1);
    box(g, 0.9, 1.5, 0.1, 0x6a3e14, 0, 0.75, 1.62); windows([-1.2, 1.2], 1.2, 1.62);
    cyl(g, 0.25, 0.25, 1.2, 0x8a8a98, 1.2, 3.3, -0.6, undefined, 8); fx.smoke.push({ g, x: 1.2, y: 4, z: -0.6 });
  } else if (id === 'workshop') {
    box(g, 3.8, 2, 2.8, 0xb0a292, 0, 1, 0); roof(g, 3.8, 2.8, 1.2, 0x4a6a9a, 2);
    box(g, 1.5, 1.3, 0.1, 0x6a4a2a, -0.8, 0.65, 1.42); windows([1], 1.3, 1.42);
    box(g, 1.4, 0.16, 0.7, 0x8a5a30, 1.2, 0.75, 2.1); for (const x of [0.7, 1.7]) box(g, 0.14, 0.7, 0.6, 0x6a4222, x, 0.35, 2.1); box(g, 0.6, 0.12, 0.16, 0xc8ccd4, 1.2, 0.9, 2.1);
  } else if (id === 'sawmill') {
    for (const x of [-1.9, 1.9]) for (const z of [-1.1, 1.1]) cyl(g, 0.14, 0.16, 2.4, 0x8a5a30, x, 1.2, z, undefined, 8);
    roof(g, 4, 2.4, 0.9, 0x8a5a30, 2.4);
    box(g, 3.4, 0.6, 1.3, 0xc89a5a, 0, 0.55, 0);
    const blade = group(g, 0, 1.2, 0);
    cyl(blade, 0.75, 0.75, 0.08, 0xd8dce4, 0, 0, 0, { rough: 0.25, metal: 0.8 }, 24).rotation.x = Math.PI / 2;
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; cone(blade, 0.12, 0.26, 0xb8bcc4, Math.cos(a) * 0.82, Math.sin(a) * 0.82, 0, 4).rotation.z = a - Math.PI / 2; }
    fx.spin.push(blade);
    for (let i = 0; i < 6; i++) cyl(g, 0.2, 0.2, 1.8, 0xc8964f, -2.8 + (i % 3) * 0.42, 0.2 + Math.floor(i / 3) * 0.36, 0.4, undefined, 9).rotation.x = Math.PI / 2;
  } else if (id === 'greenhouse') {
    box(g, 4, 0.4, 3, 0x8a6a4a, 0, 0.2, 0);
    box(g, 3.8, 1.5, 2.8, 0xbfeaff, 0, 1.15, 0, { alpha: 0.34, rough: 0.05 });
    for (const s of [-1, 1]) box(g, 2.3, 0.08, 2.9, 0xbfeaff, s * 0.95, 2.4, 0, { alpha: 0.4, rough: 0.05 }).rotation.z = -s * 0.52;
    for (const x of [-1.9, 0, 1.9]) for (const z of [-1.4, 1.4]) box(g, 0.1, 1.5, 0.1, 0xffffff, x, 1.15, z);
    for (let i = 0; i < 12; i++) { const x = -1.5 + (i % 4) * 1, z = -0.8 + Math.floor(i / 4) * 0.8; ball(g, 0.3, 0x46b04a, x, 0.6, z); ball(g, 0.11, [0xe0402a, 0xffc02a, 0xff6aa0][i % 3], x + 0.14, 0.82, z + 0.14); }
  } else if (id === 'tower') {
    for (const x of [-0.9, 0.9]) for (const z of [-0.9, 0.9]) cyl(g, 0.14, 0.18, 4.6, 0x8a6a3a, x * 0.95, 2.3, z * 0.95, undefined, 8);
    for (const y of [1.3, 2.7]) for (const z of [-0.9, 0.9]) box(g, 2.3, 0.12, 0.12, 0x6a4a22, 0, y, z).rotation.z = y > 2 ? 0.55 : -0.55;
    box(g, 2.8, 0.2, 2.8, 0x9a7a4a, 0, 4.5, 0);
    for (const x of [-1.3, 1.3]) for (const z of [-1.3, 1.3]) box(g, 0.14, 1.3, 0.14, 0x6a4a22, x, 5.2, z);
    for (const z of [-1.3, 1.3]) box(g, 2.8, 0.12, 0.12, 0x6a4a22, 0, 5.1, z);
    cone(g, 2.3, 1.3, 0xc8453a, 0, 6.4, 0, 4).rotation.y = Math.PI / 4; cone(g, 1.1, 0.62, 0xffffff, 0, 6.75, 0, 4).rotation.y = Math.PI / 4;
    ball(g, 0.3, 0xffd060, 0, 5, 0, { glow: 0.9 });
  } else if (id === 'sled') {
    for (const z of [-0.8, 0.8]) { box(g, 3.6, 0.14, 0.18, 0xc8ccd4, 0, 0.1, z, { metal: 0.7, rough: 0.3 }); const tip = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.08, 8, 12, Math.PI * 0.6), mat(0xc8ccd4, { metal: 0.7, rough: 0.3 })); tip.position.set(1.8, 0.55, z); tip.rotation.z = -Math.PI / 2; g.add(tip); }
    box(g, 3.2, 0.24, 1.8, 0x9a5a2a, 0, 0.5, 0);
    box(g, 1, 0.8, 1, 0xd8b86a, -0.8, 1.02, 0.2); box(g, 0.8, 0.6, 0.8, 0x3a8ae0, 0.3, 0.92, -0.3); box(g, 0.7, 1, 0.7, 0xc8453a, 1.1, 1.12, 0.3);
    ball(g, 0.4, 0xc8964f, -0.6, 1.7, 0.1).scale.set(1, 1.2, 1);
  } else if (id === 'trail') {
    for (let c = 0; c < 4; c++) {
      const x = -2.6 + c * 1.75, z = 1.6 - c * 1.2;
      for (let i = 0; i < 3; i++) ball(g, 0.46 - i * 0.11, i % 2 ? 0x8d7a76 : 0xa08a84, x, 0.24 + i * 0.4, z).scale.set(1.15, 0.7, 1);
      cyl(g, 0.05, 0.05, 1.3, 0x6a4a2a, x, 1.8, z, undefined, 6); box(g, 0.66, 0.4, 0.04, [0xe0483a, 0xffc02a, 0x3aa0e0, 0x48b860][c], x + 0.35, 2.2, z);
    }
  } else if (id === 'shelter') {
    box(g, 4, 2, 2.8, 0xa08a84, 0, 1, 0);
    for (let i = 0; i < 22; i++) box(g, 0.62, 0.3, 0.06, i % 2 ? 0x8d7a76 : 0xb8a09a, (hash(i) - 0.5) * 3.3, 0.25 + hash(i + 7) * 1.55, 1.42);
    roof(g, 4, 2.8, 1.2, 0x6d4a33, 2);
    box(g, 0.9, 1.4, 0.14, 0x4a2e1a, 0, 0.7, 1.44); windows([-1.25, 1.25], 1.2, 1.46);
  } else { // the summit beacon
    cyl(g, 0.85, 1.25, 4.6, 0x9a8682, 0, 2.3, 0, undefined, 9);
    for (let i = 0; i < 4; i++) cyl(g, 1.23 - i * 0.11, 1.23 - i * 0.11, 0.14, 0x6a5a56, 0, 0.5 + i * 1.1, 0, undefined, 9);
    cyl(g, 1.25, 1.25, 0.3, 0x6d4a33, 0, 4.75, 0, undefined, 12);
    ball(g, 0.62, 0xffd23a, 0, 5.45, 0, { glow: 1 });
    cone(g, 1.1, 0.8, 0xc8453a, 0, 6.45, 0, 8);
    const halo = sprite(fx.glow, 0xffc040, 9, true); halo.position.set(0, 5.45, 0); g.add(halo); fx.halos.push(halo);
  }
  return g;
}

export class CampView {
  constructor(root) {
    this.d = new Diorama(root, { across: 17, deep: 17, sky: 0xcfe6f8, sun: 0xfff0d8, fill: 0xd4e8ff, earth: 0x8aa0c0 });
    this.d.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.d.renderer.toneMappingExposure = 1.08;
    this.canvas = this.d.canvas; this.over = this.d.over; this.g = this.d.g;
    const s = this.d.scene;
    this.fx = new Effects(s);
    this.built = { glow: this.fx.glow, smoke: [], spin: [], halos: [] };
    paintedGround(s, { w: SIZE, h: SIZE, margin: 18, paint });
    forest(s);
    mountains(s);
    this._dressing(s);
    this._campfire(s);
    this._gate(s);
    // the glowing building site
    this.pad = group(s, SITE.x, 0, SITE.y);
    this.padDisc = new THREE.Mesh(new THREE.CircleGeometry(SITE.r, 40), new THREE.MeshBasicMaterial({ color: 0xffe070, transparent: true, opacity: 0.35, depthWrite: false }));
    this.padDisc.rotation.x = -Math.PI / 2; this.padDisc.position.y = 0.06; this.pad.add(this.padDisc);
    this.dashes = group(this.pad);
    for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU; box(this.dashes, 0.55, 0.12, 0.2, 0xffb81a, Math.cos(a) * SITE.r, 0.1, Math.sin(a) * SITE.r, { glow: 0.5 }).rotation.y = -a - Math.PI / 2; }
    this.sparkle = sprite(this.fx.glow, 0xffd040, 2.6); this.sparkle.position.y = 0.8; this.pad.add(this.sparkle);
    this.builds = group(s);
    this.stage = -1;
    this.trees = new Map();
    this.helpers = new Map();
    this.hares = [];
    this.logs = [];
    this.puffs = Array.from({ length: 24 }, (_, i) => { const m = sprite(this.fx.glow, 0xffffff, 1); s.add(m); return m; });
    this.dayColor = new THREE.Color(0xcfe6f8); this.duskColor = new THREE.Color(0xf6c0a0); this.stormColor = new THREE.Color(0x9aaac0);
    this.tmp = new THREE.Color();
    this.stride = 0;
  }

  _dressing(s) {
    // red granite boulders, winter bushes with berries and dry tufts, never where the child needs to stand
    for (let i = 0; i < 90; i++) {
      const x = 2 + hash(i + 11) * (SIZE - 4), z = 2 + hash(i + 71) * (SIZE - 4);
      if (Math.hypot(x - FIRE.x, z - FIRE.y) < 7 || Math.hypot(x - SITE.x, z - SITE.y) < 15 || Math.hypot(x - 45, z - 44) < 8) continue;
      const g = group(s, x, 0, z); g.rotation.y = hash(i) * TAU;
      if (i % 3 === 0) { ball(g, 0.6, 0xa0807a, 0, 0.26, 0).scale.set(1.35, 0.75, 1); ball(g, 0.5, 0xffffff, -0.05, 0.62, 0).scale.set(1.25, 0.35, 0.95); }
      else if (i % 3 === 1) for (let k = -2; k <= 2; k++) { const b = cone(g, 0.06, 0.7 - Math.abs(k) * 0.1, 0x9aae7a, k * 0.14, 0.3, 0, 4); b.rotation.z = -k * 0.25; }
      else { for (let k = 0; k < 3; k++) { ball(g, 0.36, 0x3f7a56, (k - 1) * 0.38, 0.3, 0); ball(g, 0.25, 0xffffff, (k - 1) * 0.38, 0.55, 0).scale.set(1.1, 0.5, 1); } for (let k = 0; k < 6; k++) ball(g, 0.09, 0xe0402a, (hash(k + i) - 0.5) * 1.3, 0.3 + hash(k) * 0.2, 0.3); }
    }
    this.ibexes = [ibex(s, 9, 6, 0.7), ibex(s, 51, 9, -0.9), ibex(s, 7, 45, 1.4)];
    // a snowman by the fire, and ice skates marks on the lake
    const man = group(s, FIRE.x + 6.5, 0, FIRE.y + 3);
    ball(man, 0.7, 0xffffff, 0, 0.62, 0); ball(man, 0.48, 0xffffff, 0, 1.55, 0); ball(man, 0.34, 0xffffff, 0, 2.2, 0);
    cone(man, 0.09, 0.4, 0xf28a1a, 0, 2.2, 0.45, 8).rotation.x = Math.PI / 2;
    for (const e of [-0.12, 0.12]) ball(man, 0.05, 0x1a1008, e, 2.32, 0.3);
    cyl(man, 0.38, 0.38, 0.12, 0xd83a3a, 0, 1.9, 0); cyl(man, 0.26, 0.26, 0.4, 0x2a2a3a, 0, 2.65, 0); cyl(man, 0.42, 0.42, 0.06, 0x2a2a3a, 0, 2.46, 0);
    // two tents
    for (const [dx, dz, c] of [[-8.5, 3.5, 0xe8702a], [9.5, -1.5, 0x2a88d0]]) {
      const t = group(s, FIRE.x + dx, 0, FIRE.y + dz); t.rotation.y = dx < 0 ? 0.5 : -0.5;
      cone(t, 2, 2.2, c, 0, 1.1, 0, 4).rotation.y = Math.PI / 4;
      cone(t, 0.75, 0.85, 0xffffff, 0, 1.8, 0, 4).rotation.y = Math.PI / 4;
      box(t, 0.8, 1, 0.1, 0x2a1a20, 0, 0.5, 1.36).rotation.x = -0.45;
    }
  }

  _campfire(s) {
    const f = group(s, FIRE.x, 0, FIRE.y);
    for (let i = 0; i < 11; i++) { const a = (i / 11) * TAU; ball(f, 0.34, 0x8d99a8, Math.cos(a) * 1.25, 0.2, Math.sin(a) * 1.25); }
    for (let i = 0; i < 4; i++) cyl(f, 0.17, 0.17, 2, 0x6a3e14, 0, 0.3, 0, undefined, 8).rotation.set(0, (i * Math.PI) / 4, Math.PI / 2);
    this.flames = [[0.7, 1.9, 0xff6a1a, 0], [0.48, 1.45, 0xffa82a, 0.1], [0.26, 0.95, 0xfff0a0, 0.2]].map(([r, h, c, z]) => cone(f, r, h, c, 0, 0.3 + h / 2, z, 9, { glow: 1 }));
    this.halo = sprite(this.fx.glow, 0xff7a10, 5.5); this.halo.position.y = 1.2; f.add(this.halo);
    for (const dx of [-3.6, 3.6]) { const b = group(f, dx, 0, 0.2); cyl(b, 0.34, 0.34, 2.4, 0x9a6a34, 0, 0.45, 0, undefined, 10).rotation.x = Math.PI / 2; for (const z of [-0.8, 0.8]) box(b, 0.5, 0.3, 0.3, 0x6a4222, 0, 0.15, z); }
  }

  _gate(s) {
    const g = group(s, SIZE / 2, 0, 1);
    for (const x of [-4.2, 4.2]) { box(g, 1.4, 5, 1.6, 0x9ad4f4, x, 2.5, 0, { rough: 0.1, alpha: 0.92 }); cone(g, 1.1, 1.6, 0xd8f2ff, x, 5.8, 0, 6, { rough: 0.1 }); ball(g, 0.34, 0xffe080, x, 6.9, 0, { glow: 0.9 }); }
    this.doors = [-1, 1].map((side) => {
      const d = group(g, side * 1.75, 0, 0);
      box(d, 3.5, 4, 0.5, 0xbfe8ff, 0, 2, 0, { rough: 0.05, alpha: 0.8, glow: 0.12 });
      for (let i = 0; i < 4; i++) box(d, 0.14, 3.6, 0.6, 0xffffff, -1.3 + i * 0.85, 2, 0).rotation.z = side * 0.12;
      return d;
    });
    this.gateGlow = sprite(this.fx.glow, 0xffd070, 14, true); this.gateGlow.position.set(0, 3, -1.5); this.gateGlow.visible = false; g.add(this.gateGlow);
  }

  _axe(parent) {
    const g = group(parent);
    const arm = group(g, 0.78, 1.45, 0.15);
    cyl(arm, 0.07, 0.08, 1.15, 0x8a5a2a, 0, 0.5, 0, undefined, 8);
    box(arm, 0.1, 0.34, 0.46, 0xd0d6e0, 0, 0.98, 0.18, { metal: 0.6, rough: 0.3 });
    g.userData.arm = arm;
    return g;
  }

  /** A child with a winter hat, logs carried on the back and an axe. */
  _person(girl, coat, height) {
    const g = group(this.d.scene);
    const kid = new Child(g, { girl, height, coat, dress: (k, unit) => { const hat = winterHat(null, coat); k.head.add(hat); hat.scale.setScalar(unit * 0.74); hat.position.set(0, 0.7 * unit, -0.02 * unit); } });
    const stack = [];
    for (let i = 0; i < 16; i++) { const l = group(g, 0, 1.05 + i * 0.27, -0.72); cyl(l, 0.14, 0.14, 1.15, i % 2 ? 0xb8863f : 0xc8964f, 0, 0, 0, undefined, 9).rotation.z = Math.PI / 2; for (const s of [-0.58, 0.58]) cyl(l, 0.1, 0.1, 0.02, 0xf0d098, s, 0, 0, undefined, 9).rotation.z = Math.PI / 2; l.visible = false; stack.push(l); }
    return { g, kid, stack, axe: this._axe(g), face: 0, x: 0, z: 0 };
  }

  _walk(v, p, dt, t, cheer) {
    const dx = p.x - v.x, dz = p.y - v.z;
    const moving = Math.hypot(dx, dz) > 0.004 && Math.hypot(dx, dz) < 2;
    v.x = p.x; v.z = p.y;
    let want = v.face;
    if (p.swing > 0 && p.chop) want = Math.atan2(p.chop.x - p.x, p.chop.y - p.y);
    else if (moving) want = Math.atan2(dx, dz);
    else if (cheer) want = 0;
    v.face += Math.atan2(Math.sin(want - v.face), Math.cos(want - v.face)) * Math.min(1, dt * 14);
    v.g.position.set(p.x, 0, p.y);
    v.g.rotation.y = v.face;
    v.axe.visible = p.swing > 0;
    if (p.swing > 0) v.axe.userData.arm.rotation.x = -1.1 + (1 - Math.min(1, p.swing / 0.45)) * 2.5;
    v.kid.play(moving ? 'Running_A' : cheer ? 'Cheer' : 'Idle');
    v.kid.update(dt, t);
    v.stack.forEach((l, i) => { l.visible = i < p.bag; });
    return moving;
  }

  resize(w, h) { this.d.resize(w, h); }

  screen(x, y, up = 0) { return this.d.screen(x, y, up); }

  jump(x, y) { this.d.follow(x, y, 1); }

  chips(x, y) { this.fx.chips(x, y); }

  cheer(x, y) { this.fx.stars(x, y, 16); this.fx.stars(x - 2, y, 8); this.fx.stars(x + 2, y, 8); this.fx.hearts(x, y); }

  update(c, o, t, dt) {
    const s = this.d.scene;
    this.d.follow(o.cam.x, o.cam.y, 1);
    // the day: bright morning, a rosy evening on the summit, grey in a blizzard
    this.tmp.copy(c.stage >= SUMMIT_START ? this.duskColor : this.dayColor).lerp(this.stormColor, c.storm.on ? 1 : 0);
    s.background.lerp(this.tmp, Math.min(1, dt * 1.2)); s.fog.color.copy(s.background);
    s.fog.near += ((c.storm.on ? this.d.dist - 6 : 45) - s.fog.near) * Math.min(1, dt);
    s.fog.far += ((c.storm.on ? this.d.dist + 18 : 95) - s.fog.far) * Math.min(1, dt);

    this.flames.forEach((m, i) => { m.scale.set(1 + Math.sin(t * 7 + i) * 0.08, 0.82 + Math.abs(Math.sin(t * 9 + i * 2)) * 0.36, 1); m.rotation.y = t * (i + 1); });
    this.halo.material.opacity = 0.34 + Math.sin(t * 11) * 0.07;
    if (Math.random() < dt * 5) this.fx.mote(FIRE.x + (Math.random() - 0.5), FIRE.y, 0xffb040);
    if (Math.random() < dt * 5) this.fx.mote(o.cam.x + (Math.random() - 0.5) * 16, o.cam.y + (Math.random() - 0.5) * 14, 0xffffff);

    c.trees.forEach((tr) => {
      let v = this.trees.get(tr);
      if (!v) { v = pine(s, tr.size); v.g.position.set(tr.x, 0, tr.y); v.g.rotation.y = hash(tr.x * 7 + tr.y) * TAU; v.fall = tr.alive ? 0 : 1; v.alive = tr.alive; v.grow = 1; this.trees.set(tr, v); }
      if (v.alive && !tr.alive) v.fall = 0;
      if (!v.alive && tr.alive) v.grow = 0.1;
      v.alive = tr.alive;
      v.stump.visible = !tr.alive;
      if (tr.alive) {
        v.grow = Math.min(1, v.grow + dt * 1.4);
        v.top.visible = true;
        v.top.scale.setScalar(v.size * v.grow * (0.76 + tr.hp * 0.08));
        v.top.rotation.z = tr.hit > 0 ? Math.sin(t * 55) * 0.07 : 0;
      } else {
        v.fall = Math.min(1, v.fall + dt * 1.5);
        v.top.visible = v.fall < 1;
        v.top.rotation.z = v.fall * v.fall * 1.5;
        if (v.fall >= 1 && !v.down) this.fx.splash(tr.x - 2, tr.y);
      }
      v.down = !tr.alive && v.fall >= 1;
    });
    for (const [tr, v] of this.trees) if (!c.trees.includes(tr)) { s.remove(v.g); this.trees.delete(tr); }

    // what has been built, and the one rising on the site
    if (c.stage !== this.stage) {
      this.stage = c.stage;
      this.builds.clear(); this.built.smoke.length = this.built.spin.length = this.built.halos.length = 0;
      for (let i = 0; i < c.stage; i++) { const g = structure(this.builds, BUILDS[i].id, this.built); g.position.set(SITE.x + SPOTS[i][0], 0, SITE.y + SPOTS[i][1]); }
      this.rising = null;
      if (c.build) {
        const fx = { glow: this.fx.glow, smoke: [], spin: [], halos: [] };
        this.rising = structure(this.builds, c.build.id, fx); this.rising.position.set(SITE.x, 0, SITE.y - 4.4);
        for (const h of fx.halos) h.visible = false;
        this.frame = group(this.builds, SITE.x, 0, SITE.y - 4.4); // scaffolding round it
        for (const x of [-2.5, 2.5]) for (const z of [-1.7, 1.7]) cyl(this.frame, 0.09, 0.09, 3.6, 0xc89a5a, x, 1.8, z, undefined, 6);
        for (const y of [1.6, 3.4]) { for (const z of [-1.7, 1.7]) box(this.frame, 5.1, 0.1, 0.1, 0xc89a5a, 0, y, z); }
      }
      this.pad.visible = !!c.build;
    }
    if (this.rising) { const k = 0.3 + 0.7 * (c.progress / c.build.logs); this.rising.scale.set(0.65 + 0.35 * k, k, 0.65 + 0.35 * k); }
    this.padDisc.material.opacity = 0.28 + Math.sin(t * 4) * 0.12;
    this.dashes.rotation.y += dt * 0.6;
    this.sparkle.material.opacity = 0.2 + Math.sin(t * 3) * 0.12;
    for (const b of this.built.spin) b.rotation.z = t * 5;
    for (const h of this.built.halos) h.material.opacity = 0.6 + Math.sin(t * 3) * 0.2;
    // chimney smoke
    this.puffs.forEach((m, i) => {
      const src = this.built.smoke[i % Math.max(1, this.built.smoke.length)];
      m.visible = !!src && i < 8;
      if (!m.visible) return;
      const p = (t * 0.3 + i / 8) % 1;
      m.position.set(src.g.position.x + src.x + p * 1.2, src.y + p * 2.4, src.g.position.z + src.z);
      m.scale.setScalar(0.5 + p * 1.4); m.material.opacity = (1 - p) * 0.6;
    });

    const open = c.state !== 'play' ? Math.min(1, (c.gateT || 0) / 2) : 0;
    this.doors.forEach((d, i) => { d.position.x = (i ? 1 : -1) * (1.75 + open * 2.6); d.scale.x = 1 - open * 0.7; });
    this.gateGlow.visible = open > 0; this.gateGlow.material.opacity = open * 0.8;

    // the child, the helpers
    if (!this.me) this.me = this._person(o.girl, o.girl ? 0xe05a8a : 0xd83a3a, 3.1);
    const moving = this._walk(this.me, c.me, dt, t, c.state !== 'play');
    this.me.g.visible = !o.menu;
    if (moving) { this.stride += Math.hypot(c.me.vx, c.me.vy) * dt; if (this.stride > 0.8) { this.stride = 0; this.fx.step(c.me.x, c.me.y, this.me.face); } }
    c.helpers.forEach((h, i) => {
      let v = this.helpers.get(h);
      if (!v) { v = this._person(i % 2 === 0, [0x3a8ae0, 0x3ab87a, 0x9a4ad0, 0xe0a83a][i % 4], 2.5); v.x = h.x; v.z = h.y; this.helpers.set(h, v); this.fx.stars(h.x, h.y, 10); }
      this._walk(v, h, dt, t + i, c.state !== 'play');
    });
    for (const [h, v] of this.helpers) if (!c.helpers.includes(h)) { s.remove(v.g); this.helpers.delete(h); }

    o.hares.forEach((r, i) => {
      const m = this.hares[i] || (this.hares[i] = hare(s));
      const up = r.hop > 0 ? Math.abs(Math.sin((r.hop / 0.45) * Math.PI)) * 0.6 : 0;
      m.position.set(r.x, up, r.y);
      m.rotation.y = r.hop > 0 && Math.hypot(r.tx - r.x, r.ty - r.y) > 0.05 ? Math.atan2(r.tx - r.x, r.ty - r.y) : m.rotation.y;
    });
    this.ibexes.forEach((v, i) => { v.head.rotation.x = Math.max(0, Math.sin(t * 0.6 + i * 2)) * 0.6; });

    // logs flying into the bag or onto the site
    let n = 0;
    for (const f of o.fly) {
      if (f.t < 0) continue;
      let m = this.logs[n];
      if (!m) { m = group(s); cyl(m, 0.17, 0.17, 1.1, 0xc8964f, 0, 0, 0, undefined, 9).rotation.z = Math.PI / 2; this.logs.push(m); }
      const k = Math.min(1, f.t / 0.35);
      m.position.set(f.from.x + (f.to.x - f.from.x) * k, 1.4 + Math.sin(k * Math.PI) * 2.6, f.from.y + (f.to.y - f.from.y) * k);
      m.rotation.set(k * 6, k * 3, 0); m.visible = true; n++;
    }
    for (; n < this.logs.length; n++) this.logs[n].visible = false;
    this.fx.update(dt);
  }

  render() { this.d.render(); }

  dispose() { this.fx.dispose(); this.d.dispose(); }
}
