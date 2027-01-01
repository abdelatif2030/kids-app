// Honey Farm in 3D: Siwa oasis seen from above (date palms, salt lake, salt-mud houses, the old Shali fortress), painted and
// built in code. It only draws what the sim says.
import * as THREE from 'three';
import { Diorama, mat, box, cyl, ball, cone, group, hash, paintedGround, speckle, palm, mudHouse, person, walk } from '../../cozy_kit/diorama.js';
import { SIZE, SPOTS } from './sim.js';

const TAU = Math.PI * 2;
const LANES = [[[11, 6], [11, 19.5]], [[8, 7.8], [14, 7.8]], [[8, 13.8], [14, 13.8]], [[8, 19.8], [14, 19.8]], [[11, 13.8], [19, 13.8], [24, 11]], [[19, 13.8], [24, 18.6]], [[24, 11], [30, 14.5], [34, 15.5], [34, 19]]];
const ROBES = [0xe0574f, 0x3f8fd8, 0x8a5ac8, 0x2fa878, 0xe89a2a];

function paint(g, m, look = {}) {
  const full = [-m, -m, SIZE.w + 2 * m, SIZE.h + 2 * m];
  g.fillStyle = look.sand || '#e8c887'; g.fillRect(...full);
  speckle(g, 2600, ...full, ['rgba(255,240,200,.5)', 'rgba(170,120,60,.22)', 'rgba(255,220,150,.4)'], 0.16, 1);
  // dune crests out in the desert
  g.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const x = -m + hash(i + 3) * full[2], y = -m + hash(i + 77) * full[3];
    if (x > -1 && x < SIZE.w + 1 && y > -1 && y < SIZE.h + 1) continue;
    g.strokeStyle = i % 2 ? 'rgba(255,238,190,.75)' : 'rgba(180,125,60,.3)'; g.lineWidth = 0.5;
    g.beginPath(); g.moveTo(x - 2.4, y); g.quadraticCurveTo(x, y - 1.1, x + 2.4, y + 0.2); g.stroke();
  }
  // the irrigated garden
  g.fillStyle = look.grass || '#7cbc48'; g.beginPath(); g.roundRect(0.5, 0.5, SIZE.w - 1, SIZE.h - 1, 6); g.fill();
  speckle(g, 1500, 1, 1, SIZE.w - 2, SIZE.h - 2, ['rgba(255,255,150,.2)', 'rgba(20,100,30,.2)', 'rgba(140,210,70,.55)'], 0.3, 5);
  g.strokeStyle = 'rgba(50,120,35,.7)'; g.lineWidth = 0.07;
  for (let i = 0; i < 700; i++) { const x = 1 + hash(i + 40) * (SIZE.w - 2), y = 1 + hash(i + 900) * (SIZE.h - 2); g.beginPath(); g.moveTo(x - 0.16, y - 0.24); g.lineTo(x, y); g.lineTo(x + 0.18, y - 0.22); g.stroke(); }
  g.lineJoin = 'round';
  for (const [w, col] of [[2.2, '#c59a58'], [1.75, '#ecd095']]) { g.strokeStyle = col; g.lineWidth = w; for (const pts of LANES) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } }
  speckle(g, 220, 8, 13, 26, 1.6, ['rgba(120,80,30,.4)'], 0.09, 71);
  // irrigation channel from the spring
  g.strokeStyle = '#d8c090'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(21, 23); g.bezierCurveTo(18, 22, 17, 17, 17.6, 10); g.stroke();
  g.strokeStyle = '#4fc0d8'; g.lineWidth = 0.45; g.stroke();
  // the salt lake: white crust, turquoise water, deep middle
  const lake = (r, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(21.5, 24.6, 4.6 * r, 2.5 * r, 0, 0, TAU); g.fill(); };
  lake(1.16, '#f4f1e4'); lake(1, '#7fe0d8'); lake(0.72, '#2fb8c8'); lake(0.42, '#1d93b4');
  speckle(g, 90, 16.4, 21.8, 10.4, 5.6, ['rgba(255,255,255,.75)'], 0.1, 12);
  // vegetable beds
  for (let b = 0; b < 2; b++) for (let r = 0; r < 4; r++) { const x = 28 + b * 6, y = 2.4 + r * 0.9; g.fillStyle = '#9a6a38'; g.beginPath(); g.roundRect(x, y, 4.6, 0.55, 0.2); g.fill(); for (let k = 0; k < 9; k++) { g.fillStyle = r % 2 ? '#3f9a40' : '#62c04a'; g.beginPath(); g.arc(x + 0.35 + k * 0.49, y + 0.27, 0.2, 0, TAU); g.fill(); } }
  for (let i = 0; i < 110; i++) {
    const cx = [3, 4.5, 18, 29, 31, 30][i % 6] + (hash(i) - 0.5) * 2.6, cy = [9, 16, 4, 24, 23, 9][i % 6] + (hash(i + 2) - 0.5) * 2.6;
    g.fillStyle = ['#ff6a8a', '#ffe04a', '#ffffff', '#c88aff', '#ff9a3c'][i % 5]; g.beginPath(); g.arc(cx, cy, 0.14, 0, TAU); g.fill();
  }
}

function jar(p, x, y, z, s = 1) {
  const g = group(p, x, y, z);
  cyl(g, 0.17, 0.17, 0.34, 0xf0a41a, 0, 0.17, 0, { rough: 0.2, glow: 0.25 }, 12);
  cyl(g, 0.175, 0.175, 0.13, 0xfff4d8, 0, 0.17, 0, undefined, 12);
  cyl(g, 0.14, 0.14, 0.08, 0xc83a2a, 0, 0.38, 0, undefined, 12);
  g.scale.setScalar(s);
  return g;
}

function crate(p, x, y, z) {
  const g = group(p, x, y, z);
  box(g, 0.66, 0.36, 0.5, 0xc08a48, 0, 0.18, 0);
  for (const h of [0.07, 0.29]) box(g, 0.68, 0.07, 0.52, 0x8a5a28, 0, h, 0);
  for (let i = 0; i < 4; i++) jar(g, -0.16 + (i % 2) * 0.32, 0.18, -0.11 + Math.floor(i / 2) * 0.22, 0.75);
  return g;
}

/** A row of jars or crates that shows as many as there are. */
class Stack {
  constructor(parent, n, make, place) { this.items = []; for (let i = 0; i < n; i++) { const m = make(parent); m.position.set(...place(i)); m.visible = false; this.items.push(m); } }
  show(n) { this.items.forEach((m, i) => { m.visible = i < n; }); }
}

function hive(p, spot, i) {
  const g = group(p, spot.x, 0, spot.y);
  const paintCol = [0x4aa8e0, 0xf2c23a, 0x6cc85a, 0xf07a5a, 0xb08ae0, 0x4ac8b8][i % 6];
  for (const s of [-1, 1]) for (const t of [-1, 1]) box(g, 0.14, 0.35, 0.14, 0x6a4422, s * 0.55, 0.17, t * 0.4);
  for (let k = 0; k < 3; k++) { box(g, 1.34, 0.42, 1.04, k % 2 ? 0xf6e2b0 : paintCol, 0, 0.55 + k * 0.45, 0); box(g, 1.4, 0.05, 1.1, 0x8a5a2a, 0, 0.77 + k * 0.45, 0); }
  box(g, 0.5, 0.07, 0.06, 0x2a1808, 0, 0.43, 0.53);
  box(g, 0.7, 0.06, 0.24, 0x8a5a2a, 0, 0.36, 0.62);
  for (const s of [-1, 1]) { const r = box(g, 0.9, 0.1, 1.3, 0xb8482a, s * 0.37, 1.92, 0); r.rotation.z = -s * 0.45; }
  box(g, 0.12, 0.12, 1.34, 0x8a2a18, 0, 2.12, 0);
  const bees = [];
  for (let k = 0; k < 6; k++) {
    const b = group(g);
    ball(b, 0.09, 0xffcf1a).scale.set(1.3, 1, 1);
    box(b, 0.04, 0.17, 0.17, 0x2a1a08);
    for (const s of [-1, 1]) { const w = ball(b, 0.07, 0xffffff, 0, 0.09, s * 0.08, { alpha: 0.7 }); w.scale.set(1, 0.35, 1.2); w.castShadow = false; }
    bees.push(b);
  }
  return { g, bees, jars: new Stack(g, 6, (q) => jar(q, 0, 0, 0), (k) => [-0.55 + (k % 3) * 0.55, 0.02, 0.85 + Math.floor(k / 3) * 0.4]) };
}

function machine(p, spot) {
  const g = group(p, spot.x, 0, spot.y);
  box(g, 3, 0.25, 2.2, 0x8a94a0, 0, 0.12, 0);
  box(g, 1.7, 1.2, 1.5, 0xf2b52a, -0.45, 0.85, 0, { rough: 0.45 });
  box(g, 1.8, 0.14, 1.6, 0xffe08a, -0.45, 1.5, 0);
  cyl(g, 0.55, 0.55, 0.9, 0xf0a41a, -0.6, 2.05, -0.1, { alpha: 0.8, rough: 0.1, glow: 0.2 }, 20);
  cyl(g, 0.62, 0.62, 0.14, 0xc8d0d8, -0.6, 2.55, -0.1, { metal: 0.6, rough: 0.3 }, 20);
  cone(g, 0.3, 0.3, 0xc8d0d8, -0.6, 2.76, -0.1, 20, { metal: 0.6, rough: 0.3 });
  cyl(g, 0.17, 0.17, 1.2, 0x6a727c, 0.15, 1.9, -0.45, { metal: 0.5 }, 10);
  const gear = group(g, -0.45, 0.85, 0.79);
  for (let i = 0; i < 4; i++) box(gear, 0.82, 0.14, 0.08, 0x6a727c, 0, 0, 0, { metal: 0.6, rough: 0.35 }).rotation.z = (i * Math.PI) / 4;
  ball(gear, 0.12, 0xd83a3a);
  const lamp = ball(g, 0.13, 0x3ae05a, 0.2, 1.68, 0.55, { glow: 0.9 });
  box(g, 1.05, 0.55, 1.3, 0x8a5a2a, 0.95, 0.5, 0);
  const steam = [0, 1, 2].map(() => { const s = ball(g, 0.2, 0xffffff, 0.15, 2.6, -0.45, { alpha: 0.55 }); s.castShadow = false; return s; });
  return { g, gear, lamp, steam, jars: new Stack(g, 8, (q) => jar(q, 0, 0, 0), (k) => [-1.35 + (k % 4) * 0.4, 0.25, 0.9 + Math.floor(k / 4) * 0.36]), crates: new Stack(g, 6, (q) => crate(q, 0, 0, 0), (k) => [0.95, 0.78 + Math.floor(k / 2) * 0.38, -0.3 + (k % 2) * 0.6]) };
}

function signTexture(text) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#8a4a18'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#ffe9a8'; g.fillRect(10, 10, 492, 108);
  g.fillStyle = '#7a3400'; g.font = '900 72px Tajawal, system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(text, 256, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function counter(p, sign) {
  const { x, y } = SPOTS.counter;
  const g = group(p, x + 1.2, 0, y - 0.6);
  box(g, 1.1, 1, 4.2, 0xb9783f, 0, 0.5, 0);
  box(g, 1.4, 0.14, 4.5, 0xe8b878, 0, 1.06, 0);
  for (let i = 0; i < 9; i++) box(g, 0.05, 0.85, 0.3, i % 2 ? 0x8a5a28 : 0xd8a060, -0.58, 0.5, -1.6 + i * 0.4);
  for (let i = 0; i < 6; i++) jar(g, 0.2, 1.13, -1.7 + i * 0.3, 1.1);
  for (const z of [-2.15, 2.15]) for (const s of [-0.6, 0.6]) cyl(g, 0.07, 0.07, 3, 0x6a4422, s, 1.5, z, undefined, 8);
  for (let i = 0; i < 9; i++) { const a = box(g, 1.75, 0.09, 0.52, i % 2 ? 0xfff0d0 : 0xe0483a, 0, 3.05, -2.1 + i * 0.52); a.rotation.z = 0.22; }
  const board = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.7), new THREE.MeshBasicMaterial({ map: signTexture(sign) }));
  board.position.set(0, 3.65, 2.2);
  g.add(board);
}

function scenery(p) {
  mudHouse(p, 20.5, 2.4, { w: 5, h: 2.3, d: 2.4, seed: 1 });
  mudHouse(p, 24.6, 2, { w: 2.2, h: 1.7, d: 2, color: 0xc8915a, seed: 2 });
  mudHouse(p, 3, 2.6, { w: 2.8, h: 2.1, color: 0xe2b078, seed: 3 });
  // the old Shali fortress on its hill, beyond the garden
  const fort = group(p, 9, 0, -7);
  const rock = cyl(fort, 6, 8.5, 2.2, 0xc89458, 0, 1.1, 0, undefined, 11); rock.scale.z = 0.6;
  for (let i = 0; i < 16; i++) {
    const h = 1.4 + hash(i + 8) * 3.4, x = -5 + i * 0.66, z = (hash(i + 30) - 0.5) * 3.4;
    const tower = cyl(fort, 0.34 + hash(i) * 0.3, 0.6 + hash(i) * 0.35, h, i % 3 ? 0xd29c60 : 0xbc854e, x, 2.2 + h / 2, z, undefined, 7);
    tower.rotation.z = (hash(i + 4) - 0.5) * 0.14;
    for (let k = 0; k < 2; k++) box(fort, 0.18, 0.3, 0.1, 0x5a3414, x, 2.8 + k * 0.9, z + 0.62);
  }
  // palm groves round the garden
  let n = 0;
  for (let x = -5; x <= SIZE.w + 5; x += 3.1) {
    if (x < 1 || x > 17) palm(p, x + hash(n) * 1.4, -2.2 - hash(n + 1) * 3, 0.85 + hash(n + 2) * 0.35, n++);
    palm(p, x + hash(n + 9) * 1.6, SIZE.h + 3.5 + hash(n + 3) * 3, 0.55 + hash(n + 4) * 0.25, n++);
  }
  for (let z = 1; z <= SIZE.h; z += 3.4) { palm(p, -2 - hash(n) * 3, z, 0.85 + hash(n + 2) * 0.35, n++); palm(p, SIZE.w + 2 + hash(n + 5) * 3, z + 1, 0.85 + hash(n + 6) * 0.35, n++); }
  for (const [x, z] of [[15.6, 26.6], [28.6, 22.4], [28, 27], [2.4, 24], [37, 3], [4.4, 22.6]]) palm(p, x, z, 0.65, n++);
  // reeds on the lake shore
  for (let i = 0; i < 46; i++) { const a = hash(i) * TAU; cyl(p, 0.02, 0.04, 0.6 + hash(i + 5) * 0.7, 0x4f8a34, 21.5 + Math.cos(a) * 5 * (1 + hash(i + 2) * 0.1), 0.35, 24.6 + Math.sin(a) * 2.8, undefined, 5); }
  // garden fence, stones and a water jar
  for (let x = 1.5; x < SIZE.w - 1; x += 1.3) { box(p, 0.14, 0.75, 0.14, 0x9a6a38, x, 0.37, 0.7); box(p, 1.3, 0.1, 0.07, 0xb9854a, x + 0.65, 0.55, 0.7); }
  for (let i = 0; i < 60; i++) { const s = ball(p, 0.16, 0xc8b090, -8 + hash(i + 61) * (SIZE.w + 16), 0.05, i % 2 ? -1 - hash(i) * 6 : SIZE.h + 1 + hash(i) * 6); s.scale.set(1.4, 0.6, 1); }
  for (const [x, z] of [[18.2, 3.9], [23.3, 3.7]]) { ball(p, 0.38, 0xb8602a, x, 0.4, z).scale.y = 1.2; cyl(p, 0.16, 0.2, 0.22, 0xb8602a, x, 0.92, z); }
}

export class View {
  constructor(root, { girl, sign }) {
    this.d = new Diorama(root, { sky: 0xf2d9a6, sun: 0xfff0d0, fill: 0xd8ecff, earth: 0xc09060 });
    this.canvas = this.d.canvas;
    const s = this.d.scene;
    this.ground = paintedGround(s, { w: SIZE.w, h: SIZE.h, margin: 16, paint });
    scenery(s);
    counter(s, sign);
    this.hives = SPOTS.hives.map((p, i) => hive(s, p, i));
    this.locks = SPOTS.hives.map((p) => this._ring(p));
    this.m1 = machine(s, SPOTS.machine);
    this.m2 = machine(s, SPOTS.machine2);
    this.lock2 = this._ring(SPOTS.machine2);
    this.belt = group(s);
    box(this.belt, 7.4, 0.3, 0.55, 0x3a4048, 19.2, 0.5, 8.4);
    for (let i = 0; i < 6; i++) box(this.belt, 0.16, 0.5, 0.45, 0x8a94a0, 16 + i * 1.3, 0.25, 8.4);
    this.beltJars = [0, 1, 2, 3, 4].map(() => jar(this.belt, 16, 0.66, 8.4));
    const cash = group(s, SPOTS.cash.x, 0, SPOTS.cash.y);
    cyl(cash, 1.2, 1.3, 0.14, 0x3a9a5a, 0, 0.08, 0, undefined, 24);
    this.cash = new Stack(cash, 24, (q) => { const g = group(q); box(g, 0.62, 0.09, 0.34, 0x6ab86a); box(g, 0.2, 0.095, 0.345, 0xe8f8e0); return g; }, (i) => [-0.6 + (i % 3) * 0.6, 0.2 + Math.floor(i / 6) * 0.1, -0.22 + (Math.floor(i / 3) % 2) * 0.44]);
    this.me = person(s, { robe: girl ? 0xe0609a : 0x2f7fd0, girl, hat: 'straw', hatColor: girl ? 0xff6a9a : 0xd83a3a });
    this.me.scale.setScalar(1.12);
    this.backJars = new Stack(this.me.userData.body, 10, (q) => jar(q, 0, 0, 0), (i) => [-0.19 + (i % 2) * 0.38, 0.85 + Math.floor(i / 2) * 0.42, -0.52]);
    this.backCrates = new Stack(this.me.userData.body, 3, (q) => crate(q, 0, 0, 0), (i) => [0, 1.0 + i * 0.4, 0.62]);
    this.face = 0;
    this.people = new Map();
    this.fly = [];
    this.coinGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.07, 14);
    this.hens = [[17, 7], [28, 20], [5, 24], [30, 6]].map(([x, z], i) => {
      const g = group(s, x, 0, z);
      ball(g, 0.28, i % 2 ? 0xffffff : 0xc8763a, 0, 0.36, 0).scale.set(1, 0.9, 1.25);
      ball(g, 0.16, i % 2 ? 0xffffff : 0xc8763a, 0, 0.68, 0.24);
      ball(g, 0.06, 0xd8322a, 0, 0.84, 0.24);
      cone(g, 0.05, 0.14, 0xf2a81a, 0, 0.66, 0.42).rotation.x = Math.PI / 2;
      for (const sx of [-1, 1]) cyl(g, 0.02, 0.02, 0.2, 0xf2a81a, sx * 0.1, 0.1, 0);
      return { g, x, z, p: i * 2.1 };
    });
  }

  _ring(p) {
    const g = group(this.d.scene, p.x, 0, p.y);
    cyl(g, 1.35, 1.35, 0.06, 0x8a6a30, 0, 0.04, 0, { alpha: 0.35 }, 28);
    for (let i = 0; i < 14; i++) box(g, 0.34, 0.07, 0.13, 0xffffff, Math.cos((i / 14) * TAU) * 1.4, 0.09, Math.sin((i / 14) * TAU) * 1.4).rotation.y = -(i / 14) * TAU - Math.PI / 2;
    return g;
  }

  resize(w, h) { this.d.resize(w, h); }

  /** A jar, crate or coin arcing from one spot to another. */
  throw(kind, from, to, n) {
    for (let i = 0; i < Math.min(n, 6); i++) {
      let m;
      if (kind === 'jar') m = jar(this.d.scene, from.x, 1, from.y);
      else if (kind === 'crate') m = crate(this.d.scene, from.x, 1, from.y);
      else { m = new THREE.Mesh(this.coinGeo, mat(0xffcf1a, { metal: 0.7, rough: 0.3 })); this.d.scene.add(m); }
      m.visible = false;
      this.fly.push({ m, from: { x: from.x, y: from.y }, to, t: -i * 0.07 });
    }
  }

  update(f, t, dt) {
    f.hives.forEach((hv, i) => {
      const v = this.hives[i];
      v.g.visible = hv.open; this.locks[i].visible = !hv.open;
      if (!hv.open) return;
      v.jars.show(hv.jars);
      v.bees.forEach((b, k) => { const a = t * (1.6 + k * 0.23) + k * 1.3 + i; const r = 0.9 + Math.sin(t * 2 + k) * 0.35; b.position.set(Math.cos(a) * r, 1.3 + Math.sin(a * 1.7) * 0.55, Math.sin(a) * r); b.rotation.y = -a - Math.PI / 2; });
    });
    for (const [v, m, open] of [[this.m1, f.machine, true], [this.m2, f.machine2, f.machine2.open]]) {
      v.g.visible = open;
      if (!open) continue;
      const busy = m.jars >= 4;
      if (busy) v.gear.rotation.z -= dt * 5;
      v.lamp.scale.setScalar(busy ? 1 + Math.sin(t * 10) * 0.3 : 0.8);
      v.steam.forEach((s, k) => { const p = (t * 0.6 + k / 3) % 1; s.visible = busy; s.position.set(0.15 + Math.sin(p * 5) * 0.15, 2.6 + p * 1.6, -0.45); s.scale.setScalar(0.5 + p); });
      v.jars.show(m.jars); v.crates.show(m.crates);
    }
    this.lock2.visible = !f.machine2.open;
    this.belt.visible = f.conveyor;
    this.beltJars.forEach((j, i) => { j.position.x = 16 + ((t * 1.4 + i * 1.4) % 6.6); });
    this.cash.show(f.cashPile > 0 ? Math.min(24, 3 + Math.floor(f.cashPile / 12)) : 0);

    const me = f.me, moving = !!(me.vx || me.vy);
    this.me.position.set(me.x, 0, me.y);
    if (moving) { const want = Math.atan2(me.vx, me.vy); this.face += Math.atan2(Math.sin(want - this.face), Math.cos(want - this.face)) * Math.min(1, dt * 12); }
    else this.face *= 1 - Math.min(1, dt * 3);
    this.me.rotation.y = this.face;
    walk(this.me, t, moving);
    this.backJars.show(me.jars); this.backCrates.show(me.crates);

    const here = new Set();
    f.customers.forEach((c, i) => {
      here.add(c.id);
      let p = this.people.get(c.id);
      if (!p) {
        const girl = c.hue % 2 === 1;
        p = person(this.d.scene, { robe: ROBES[c.hue], girl, hat: girl ? 'scarf' : 'cap', hatColor: girl ? ROBES[(c.hue + 2) % 5] : 0xfff4e0, skin: [0xf0c090, 0xd89a68, 0xf4cca0][c.hue % 3] });
        p.position.set(SPOTS.counter.x + 6, 0, SPOTS.counter.y + 6);
        this.people.set(c.id, p);
      }
      const tx = SPOTS.counter.x + 3.3, tz = SPOTS.counter.y - 3.6 + i * 2.6;
      const dx = tx - p.position.x, dz = tz - p.position.z, far = Math.hypot(dx, dz) > 0.25;
      p.position.x += dx * Math.min(1, dt * 3); p.position.z += dz * Math.min(1, dt * 3);
      p.rotation.y = far ? Math.atan2(dx, dz) : -Math.PI / 2;
      walk(p, t + i, far);
    });
    for (const [id, p] of this.people) if (!here.has(id)) { this.d.scene.remove(p); this.people.delete(id); }

    for (const o of this.fly) {
      o.t += dt;
      const k = Math.max(0, Math.min(1, o.t / 0.35));
      o.m.visible = o.t >= 0;
      o.m.position.set(o.from.x + (o.to.x - o.from.x) * k, 1.2 + Math.sin(k * Math.PI) * 2.2, o.from.y + (o.to.y - o.from.y) * k);
      o.m.rotation.x += dt * 8;
      if (o.t >= 0.35) this.d.scene.remove(o.m);
    }
    this.fly = this.fly.filter((o) => o.t < 0.35);
    for (const h of this.hens) {
      const a = t * 0.35 + h.p;
      h.g.position.set(h.x + Math.cos(a) * 1.4, 0, h.z + Math.sin(a) * 0.9);
      h.g.rotation.y = Math.atan2(-Math.sin(a) * 1.4, Math.cos(a) * 0.9);
      h.g.children[1].position.y = 0.68 - Math.max(0, Math.sin(t * 3 + h.p)) * 0.22;
    }
  }

  /** Each farm has its own ground. */
  setLook(look) {
    if (this.look === look) return;
    this.look = look;
    const old = this.ground;
    this.ground = paintedGround(this.d.scene, { w: SIZE.w, h: SIZE.h, margin: 16, paint: (g, m) => paint(g, m, look) });
    this.d.scene.remove(old); old.geometry.dispose(); old.material.map.dispose(); old.material.normalMap?.dispose(); old.material.dispose();
  }

  dispose() { this.d.dispose(); this.coinGeo.dispose(); }
}
