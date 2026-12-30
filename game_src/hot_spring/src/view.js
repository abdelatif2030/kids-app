// Hot Spring Village in 3D, seen from above: the steaming spring in a snowy valley (Cleopatra) or an oasis of palms (Bir Sigam),
// slicing mills, the tea house, lanterns, and visitors who thaw in the warm water. It only draws what the sim says.
import * as THREE from 'three';
import { Diorama, mat, box, cyl, ball, cone, group, hash, paintedGround, speckle, palm, mudHouse, person, walk, critter } from '../../cozy_kit/diorama.js';
import { SIZE, SPRING, LANTERNS, TRAY_MAX } from './sim.js';

const TAU = Math.PI * 2;
const COATS = [0xe0503a, 0x3a8ae0, 0xe0a83a, 0x9a4ad0, 0x3ab87a, 0xe06aa8];

function paths(cfg) {
  const door = cfg.teahouse.door;
  return [
    [[cfg.gate.x, cfg.gate.y + 1], [cfg.gate.x, 31], [26, 26], [23, 22]],
    [[23, 22], [cfg.millSpots[0].pad.x + 3.5, cfg.millSpots[0].pad.y], [cfg.millSpots[0].pad.x, cfg.millSpots[0].pad.y]],
    [[24, 29], [cfg.millSpots[1].pad.x - 1.5, cfg.millSpots[1].pad.y - 1.5], [cfg.millSpots[1].pad.x, cfg.millSpots[1].pad.y]],
    [[34, 21], [door.x - 3.5, door.y + 1], [door.x, door.y]],
  ];
}

function paint(g, m, cfg, bir) {
  const full = [-m, -m, SIZE.w + 2 * m, SIZE.h + 2 * m];
  g.fillStyle = bir ? '#e6c384' : '#e9f2fb'; g.fillRect(...full);
  speckle(g, 2600, ...full, bir ? ['rgba(255,240,200,.55)', 'rgba(170,120,60,.2)'] : ['rgba(255,255,255,.95)', 'rgba(150,185,225,.28)'], 0.28, 3);
  for (let i = 0; i < 90; i++) {
    const x = -m + hash(i + 3) * full[2], y = -m + hash(i + 77) * full[3];
    g.fillStyle = bir ? 'rgba(190,140,70,.2)' : 'rgba(160,195,235,.3)';
    g.beginPath(); g.ellipse(x, y, 2.4, 0.8, 0, 0, TAU); g.fill();
  }
  if (bir) { // the oasis garden round the water
    g.fillStyle = '#86b84a'; g.beginPath(); g.ellipse(SPRING.x, SPRING.y + 3, 19, 14, 0, 0, TAU); g.fill();
    speckle(g, 700, SPRING.x - 17, SPRING.y - 8, 34, 22, ['rgba(255,255,150,.22)', 'rgba(30,100,30,.22)'], 0.3, 8);
  }
  g.lineCap = 'round'; g.lineJoin = 'round';
  const sets = paths(cfg);
  for (const [w, col] of [[3.4, bir ? '#b8945c' : '#8d8a86'], [2.9, bir ? '#d3b57e' : '#c9c6c0']]) { g.strokeStyle = col; g.lineWidth = w; for (const s of sets) { g.beginPath(); s.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } }
  const tones = bir ? ['#dcc391', '#cfb27c', '#f2e4bd'] : ['#d8cfc0', '#b9b4ac', '#f4f0e8'];
  let n = 0;
  for (const s of sets) for (let i = 1; i < s.length; i++) {
    const [ax, ay] = s[i - 1], [bx, by] = s[i];
    const len = Math.hypot(bx - ax, by - ay); if (len < 0.1) continue;
    const ux = (bx - ax) / len, uy = (by - ay) / len;
    for (let d = 0.6; d < len; d += 1.05, n++) {
      const side = n % 2 ? 0.55 : -0.55;
      g.fillStyle = tones[(n * 7) % 3];
      g.beginPath(); g.ellipse(ax + ux * d - uy * side, ay + uy * d + ux * side, 0.52 + (n % 3) * 0.06, 0.42, Math.atan2(uy, ux), 0, TAU); g.fill();
    }
  }
  g.fillStyle = bir ? '#c9a468' : '#b9c4d2'; g.beginPath(); g.arc(SPRING.x, SPRING.y, SPRING.r + 1.6, 0, TAU); g.fill();
  speckle(g, 260, SPRING.x - 6, SPRING.y - 6, 12, 12, ['rgba(90,100,120,.25)', 'rgba(255,255,255,.4)'], 0.2, 41);
}

function pine(p, x, z, size) {
  const g = group(p, x, 0, z);
  cyl(g, 0.16, 0.22, 0.8, 0x6a4a2a, 0, 0.4, 0, undefined, 8);
  for (let i = 0; i < 3; i++) {
    const r = 1.15 - i * 0.28, y = 1.3 + i * 0.75;
    cone(g, r, 1.25, [0x2f7a5a, 0x3a8a62, 0x46a06c][i], 0, y, 0, 9);
    cone(g, r * 0.56, 0.7, 0xffffff, 0, y + 0.3, 0, 9);
  }
  g.scale.setScalar(size);
  g.rotation.y = hash(x * 7 + z) * TAU;
}

function rock(p, x, z, s, bir) {
  const g = group(p, x, 0, z);
  const b = ball(g, s, bir ? 0xb08c58 : 0x8a98aa, 0, s * 0.35, 0); b.scale.set(1.3, 0.75, 1);
  ball(g, s * 0.75, bir ? 0xe8cf9e : 0xffffff, 0, s * 0.72, 0).scale.set(1.25, 0.45, 0.95);
  g.rotation.y = hash(x + z) * TAU;
}

function slice(p, x, y, z, r = 0.24) {
  const g = group(p, x, y, z);
  cyl(g, r, r, 0.09, 0xc4862a, 0, 0, 0, undefined, 12);
  cyl(g, r * 0.82, r * 0.82, 0.1, 0xf6da86, 0, 0.004, 0, { glow: 0.12 }, 12);
  return g;
}

class Stack {
  constructor(parent, n, make, place) { this.items = []; for (let i = 0; i < n; i++) { const m = make(parent); m.position.set(...place(i)); m.visible = false; this.items.push(m); } }
  show(n) { this.items.forEach((m, i) => { m.visible = i < n; }); }
}

function mill(p, spot, bir) {
  const g = group(p, spot.x, 0, spot.y);
  box(g, 4.8, 0.2, 3.4, 0x9a7a52, 0, 0.1, 0);
  box(g, 4.4, 2, 0.4, 0xb98650, 0, 1.2, -1.3);
  for (let i = 0; i < 3; i++) box(g, 4.42, 0.07, 0.42, 0x6a4222, 0, 0.7 + i * 0.55, -1.3);
  for (const s of [-2.1, 2.1]) for (const z of [-1.3, 1.1]) box(g, 0.22, 2.4, 0.22, 0x6a4222, s, 1.3, z);
  for (const s of [-1, 1]) {
    const roof = box(g, 2.9, 0.18, 2.2, bir ? 0xc8a860 : 0x4a6a9a, s * 1.3, 2.85, -0.55); roof.rotation.z = -s * 0.36;
    if (!bir) box(g, 2.2, 0.12, 2.24, 0xffffff, s * 0.95, 3.12, -0.55).rotation.z = -s * 0.36;
  }
  box(g, 1.9, 0.75, 1.1, 0x7a5030, 0, 0.55, 0.1);
  const blade = group(g, 0, 1.45, 0.15);
  cyl(blade, 0.85, 0.85, 0.09, 0xdfe5ec, 0, 0, 0, { metal: 0.55, rough: 0.35 }, 28).rotation.x = Math.PI / 2;
  for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; cone(blade, 0.1, 0.24, 0xaab6c4, Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0, 6).rotation.z = a - Math.PI / 2; }
  for (let i = 0; i < 2; i++) box(blade, 1.3, 0.1, 0.12, 0x7a8694).rotation.z = i * Math.PI / 2;
  ball(blade, 0.16, 0xd83a3a, 0, 0, 0.06);
  cyl(g, 0.7, 0.5, 0.6, 0xc8a05a, -2.9, 0.3, 0.9, undefined, 14);
  for (let i = 0; i < 9; i++) ball(g, 0.24, 0xe8c07a, -2.9 + (hash(i) - 0.5) * 0.8, 0.66 + hash(i + 3) * 0.14, 0.9 + (hash(i + 9) - 0.5) * 0.7).scale.set(1.3, 0.7, 0.8);
  // the tray where slices wait, and the pick-up ring round it
  const t = group(p, spot.pad.x, 0, spot.pad.y);
  box(t, 3, 0.16, 1.6, 0x9a6a3a, 0, 0.5, 0);
  for (const sx of [-1.3, 1.3]) for (const sz of [-0.6, 0.6]) box(t, 0.14, 0.5, 0.14, 0x5a3a18, sx, 0.25, sz);
  const ring = group(t);
  for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; box(ring, 0.36, 0.05, 0.12, 0xffc85a, Math.cos(a) * 2.2, 0.04, Math.sin(a) * 2.2, { glow: 0.4 }).rotation.y = -a - Math.PI / 2; }
  const slices = new Stack(t, TRAY_MAX, (q) => slice(q, 0, 0, 0, 0.3), (i) => [-1.05 + (i % 4) * 0.7, 0.65, -0.35 + Math.floor(i / 4) * 0.68]);
  return { g, t, blade, ring, slices };
}

function teahouse(p, x, z, bir) {
  const g = group(p, x, 0, z);
  box(g, 7.4, 0.35, 4.6, 0x8a5a30, 0, 0.17, 0);
  box(g, 6, 2.4, 3, 0xf4e6cc, 0, 1.55, -0.3);
  for (const s of [-3, -1.1, 1.1, 3]) box(g, 0.22, 2.4, 0.16, 0x7a4a26, s, 1.55, 1.22);
  box(g, 6.2, 0.2, 0.2, 0x7a4a26, 0, 2.6, 1.22);
  for (const s of [-1, 1]) box(g, 0.9, 1.5, 0.08, 0x3a6ab0, s * 0.47, 1.45, 1.25);
  for (const s of [-2.05, 2.05]) { box(g, 1.1, 0.9, 0.08, 0xffe6a0, s, 1.55, 1.22, { glow: 0.35 }); box(g, 0.06, 0.9, 0.1, 0x7a4a26, s, 1.55, 1.24); box(g, 1.1, 0.06, 0.1, 0x7a4a26, s, 1.55, 1.24); }
  for (const s of [-1, 1]) { const r = box(g, 4.4, 0.22, 4.4, 0xc8453a, s * 1.95, 3.45, -0.3); r.rotation.z = -s * 0.4; if (!bir) box(g, 2.4, 0.14, 4.44, 0xffffff, s * 1.1, 3.98, -0.3).rotation.z = -s * 0.4; }
  box(g, 0.4, 0.3, 4.5, 0x8a2a20, 0, 4.3, -0.3);
  for (const s of [-3.6, 3.6]) { ball(g, 0.34, 0xffb347, s, 2.2, 1.4, { glow: 0.6 }).scale.y = 1.35; box(g, 0.3, 0.1, 0.3, 0x4a2a10, s, 2.7, 1.4); }
  for (const s of [-3.2, 3.4]) { cyl(g, 0.8, 0.8, 0.1, 0x9a6a3a, s, 0.75, 4); cyl(g, 0.12, 0.2, 0.75, 0x5a3a18, s, 0.37, 4); cyl(g, 0.17, 0.12, 0.26, 0xffffff, s, 0.93, 4); }
  return g;
}

function lantern(p, l, bir) {
  const g = group(p, l.x, 0, l.y);
  cyl(g, 0.1, 0.13, 2.5, 0x6a4222, 0, 1.25, 0, undefined, 8);
  box(g, 0.95, 0.12, 0.12, 0x6a4222, 0.3, 2.45, 0);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 10), new THREE.MeshStandardMaterial({ color: 0xb9a98e, roughness: 0.6 }));
  bulb.position.set(0.66, 1.9, 0); bulb.scale.y = 1.3; bulb.castShadow = true; g.add(bulb);
  for (const y of [1.45, 2.34]) box(g, 0.4, 0.1, 0.4, 0x4a2a10, 0.66, y, 0);
  if (!bir) ball(g, 0.2, 0xffffff, 0.66, 2.44, 0).scale.set(1.3, 0.5, 1.3);
  return { g, bulb, lit: false };
}

export class View {
  constructor(root, cfg, { girl }) {
    const bir = cfg.id === 'bir';
    this.bir = bir;
    this.cfg = cfg;
    this.d = new Diorama(root, { across: 24, deep: 20, sky: bir ? 0xf4cf90 : 0xbfd8f2, sun: bir ? 0xffe6b8 : 0xfff6ea, fill: bir ? 0xffeccb : 0xdcecff, earth: bir ? 0xb08858 : 0x93a8c8 });
    this.canvas = this.d.canvas;
    const s = this.d.scene;
    this.own = [];
    paintedGround(s, { w: SIZE.w, h: SIZE.h, margin: 20, paint: (g, m) => paint(g, m, cfg, bir) });
    this._scenery(s);
    // the spring
    const pool = group(s, SPRING.x, 0, SPRING.y);
    this.water = new THREE.Mesh(new THREE.CircleGeometry(SPRING.r + 0.1, 48), new THREE.MeshStandardMaterial({ color: 0x2fb9cf, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.88 }));
    this.water.rotation.x = -Math.PI / 2; this.water.position.y = 0.34; this.water.receiveShadow = true; pool.add(this.water);
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * TAU + hash(i) * 0.1, r = SPRING.r + 0.45;
      const stone = ball(pool, 0.62 + hash(i + 4) * 0.25, i % 3 ? (bir ? 0xb8986a : 0x93a2b4) : (bir ? 0xd0b07a : 0xaebccc), Math.cos(a) * r, 0.28, Math.sin(a) * r);
      stone.scale.set(1.1, 0.7 + hash(i + 2) * 0.35, 1);
      if (!bir && i % 2) ball(pool, 0.32, 0xffffff, Math.cos(a) * r, 0.72, Math.sin(a) * r).scale.set(1.2, 0.35, 1.1);
    }
    this.ripples = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.36; pool.add(m); return m; });
    this.floes = [0, 1, 2, 3, 4].map((i) => { const a = i * 1.3 + 0.4; const f = cyl(pool, 0.6, 0.66, 0.16, 0xeaf8ff, Math.cos(a) * SPRING.r * 0.55, 0.42, Math.sin(a) * SPRING.r * 0.5, undefined, 7); f.scale.z = 0.6; f.rotation.y = a; return f; });
    this.steam = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false })); pool.add(m); return m; });
    this.mills = cfg.millSpots.map((m) => mill(s, m, bir));
    this.tea = teahouse(s, cfg.teahouse.x, cfg.teahouse.y, bir);
    this.lanterns = LANTERNS.map((l) => lantern(s, l, bir));
    this.pad = group(s);
    this.padDisc = new THREE.Mesh(new THREE.CircleGeometry(2.3, 36), new THREE.MeshBasicMaterial({ color: 0xffe678, transparent: true, opacity: 0.4, depthWrite: false }));
    this.padDisc.rotation.x = -Math.PI / 2; this.padDisc.position.y = 0.06; this.pad.add(this.padDisc);
    this.padDashes = group(this.pad);
    this.dashMat = new THREE.MeshBasicMaterial({ color: 0xffb81a });
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.18), this.dashMat); b.position.set(Math.cos(a) * 2.3, 0.1, Math.sin(a) * 2.3); b.rotation.y = -a - Math.PI / 2; this.padDashes.add(b); }
    // the caretaker: a thick coat and a knitted hat with a pompom
    this.me = person(s, { robe: girl ? 0xe05a8a : 0xe9902a, girl, hat: 'cap', hatColor: 0x2a9a8a });
    ball(this.me.userData.head, 0.13, 0xffffff, 0, 0.46, -0.02);
    this.me.scale.setScalar(1.15);
    this.back = new Stack(this.me.userData.body, 16, (q) => slice(q, 0, 0, 0, 0.3), (i) => [0, 0.85 + i * 0.12, -0.55]);
    this.face = 0;
    this.fox = critter(s, 'fox');
    this.foxBag = new Stack(this.fox.userData.body, 4, (q) => slice(q, 0, 0, 0, 0.22), (i) => [0, 1.02 + i * 0.11, -0.18]);
    this.guests = new Map();
    this.piles = new Map();
  }

  _scenery(s) {
    const bir = this.bir;
    const W = SIZE.w, H = SIZE.h;
    let n = 0;
    for (let i = 0; i < 190; i++) {
      const x = -13 + hash(i + 11) * (W + 26), z = -5 + hash(i + 500) * (H + 17);
      if (x > 2 && x < W - 2 && z > 1.5 && z < H - 0.5) continue;
      if (Math.abs(x - this.cfg.gate.x) < 3 && z > H - 6) continue;
      if (bir) palm(s, x, z, z > H ? 0.6 : 0.85 + hash(i) * 0.3, n++);
      else pine(s, x, z, (z > H ? 0.6 : 0.9) + hash(i) * 0.4);
    }
    const RX = [4.5, 51.5, 7, 49, 33, 39, 4, 52, 20], RZ = [10, 28, 36, 5, 33, 3.5, 22, 20, 5];
    RX.forEach((x, i) => rock(s, bir ? W - x : x, RZ[i], 0.55 + hash(i) * 0.4, bir));
    // the mountains round the valley
    for (let i = 0; i < 16; i++) {
      const x = -22 + i * 6.4 + hash(i) * 3, z = -22 - hash(i + 5) * 9, h = 9 + hash(i + 9) * 9, r = 6 + hash(i + 2) * 3;
      if (bir) { const m = cyl(s, r * 0.55, r, h * 0.55, i % 2 ? 0xcf9a58 : 0xe0b57e, x, h * 0.27, z, undefined, 8); m.rotation.y = i; }
      else { cone(s, r, h, i % 2 ? 0x8fa8cc : 0xa6bcdc, x, h / 2, z, 7); cone(s, r * 0.42, h * 0.42, 0xffffff, x, h * 0.8, z, 7); }
    }
    if (bir) { mudHouse(s, 8, -3, { w: 4, h: 2.4, seed: 4 }); mudHouse(s, 48, -3.5, { w: 3, h: 2, color: 0xc8915a, seed: 6 }); }
    // small things on the open ground (walked through, never in the way)
    const lines = paths(this.cfg).flat();
    const clear = (x, z) => Math.hypot(x - SPRING.x, z - SPRING.y) > SPRING.r + 3 && lines.every(([a, b]) => Math.hypot(a - x, b - z) > 2.6)
      && this.cfg.millSpots.every((m) => Math.hypot(m.x - x, m.y - z) > 4 && Math.hypot(m.pad.x - x, m.pad.y - z) > 3) && Math.hypot(this.cfg.teahouse.x - x, this.cfg.teahouse.y - z) > 5.5;
    for (let i = 0; i < 130; i++) {
      const x = 3 + hash(i + 700) * (W - 6), z = 2 + hash(i + 900) * (H - 4);
      if (!clear(x, z)) continue;
      const g = group(s, x, 0, z);
      g.rotation.y = hash(i) * TAU;
      if (i % 4 === 0) { // a bush
        for (let k = 0; k < 3; k++) { const bx = (k - 1) * 0.36, r = 0.3 + hash(i + k) * 0.14; ball(g, r, bir ? 0x5a9a3a : 0x3a7a62, bx, r * 0.7, 0); ball(g, r * 0.7, bir ? 0x7ab84a : 0xffffff, bx, r * 1.25, 0).scale.set(1.1, 0.5, 1); }
        if (bir) for (let k = 0; k < 5; k++) ball(g, 0.08, [0xff6a8a, 0xffe04a, 0xffffff][i % 3], (hash(k + i) - 0.5) * 1, 0.62, (hash(k + i + 3) - 0.5) * 0.5);
      } else if (i % 17 === 1 && !bir) { // a snowman
        ball(g, 0.55, 0xffffff, 0, 0.5, 0); ball(g, 0.38, 0xffffff, 0, 1.22, 0); ball(g, 0.27, 0xffffff, 0, 1.76, 0);
        cone(g, 0.07, 0.3, 0xf28a1a, 0, 1.76, 0.36, 8).rotation.x = Math.PI / 2;
        for (const e of [-0.1, 0.1]) ball(g, 0.04, 0x1a1008, e, 1.85, 0.24);
        cyl(g, 0.3, 0.3, 0.08, 0xd83a3a, 0, 1.52, 0); cyl(g, 0.2, 0.2, 0.3, 0x2a2a3a, 0, 2.08, 0); cyl(g, 0.32, 0.32, 0.05, 0x2a2a3a, 0, 1.95, 0);
      } else if (bir) { // a grass tuft
        for (let k = 0; k < 5; k++) { const b = cone(g, 0.07, 0.5 + hash(i + k) * 0.3, 0x6a9a34, (k - 2) * 0.1, 0.25, (hash(k) - 0.5) * 0.2, 4); b.rotation.z = (k - 2) * -0.22; }
      } else { // a little drift with a dry twig
        ball(g, 0.5 + hash(i + 2) * 0.5, 0xffffff, 0, 0, 0).scale.set(1.6, 0.35, 1);
        for (let k = 0; k < 3; k++) cyl(g, 0.025, 0.035, 0.55, 0x6a5040, (k - 1) * 0.1, 0.4, 0, undefined, 5).rotation.z = (k - 1) * -0.5;
      }
    }
    // the gate where visitors come in
    const gate = group(s, this.cfg.gate.x, 0, H + 0.4);
    for (const x of [-2.6, 2.6]) { cyl(gate, 0.22, 0.28, 3, 0x8a3a20, x, 1.5, 0); }
    box(gate, 6.4, 0.34, 0.5, 0xc8453a, 0, 3.05, 0);
    box(gate, 5.6, 0.2, 0.34, 0xc8453a, 0, 2.55, 0);
    if (!bir) box(gate, 6.4, 0.14, 0.54, 0xffffff, 0, 3.3, 0);
  }

  resize(w, h) { this.d.resize(w, h); }

  _guest(q) {
    const g = group(this.d.scene);
    let f;
    if (q.kind === 'person') {
      const girl = q.id % 2 === 1;
      f = person(g, { robe: COATS[q.hue % COATS.length], girl, hat: girl ? 'scarf' : 'cap', hatColor: COATS[(q.hue + 3) % COATS.length], skin: [0xf0c090, 0xd89a68, 0xf4cca0][q.hue % 3] });
    } else f = critter(g, q.kind);
    const head = q.kind === 'person' ? 2.3 : 1.85;
    const frost = group(g);
    ball(frost, 0.34, 0xffffff, 0, head, 0).scale.set(1.15, 0.4, 1.1);
    for (const [x, y, z] of [[-0.5, 1.1, 0.2], [0.52, 0.8, 0.15], [0.3, head - 0.2, 0.3], [-0.32, 0.45, 0.4]]) { const c = new THREE.Mesh(new THREE.OctahedronGeometry(0.17), mat(0xbfe6ff, { alpha: 0.85, rough: 0.1, glow: 0.25 })); c.position.set(x, y, z); c.scale.y = 1.5; frost.add(c); }
    const cup = group(g, 0.45, 1, 0.45); cyl(cup, 0.15, 0.11, 0.24, 0xffffff); cup.visible = false;
    g.position.set(q.x, 0, q.y);
    return { g, f, frost, cup, face: 0, x: q.x, z: q.y };
  }

  update(c, t, dt, menu) {
    const k = Math.max(0, Math.min(1, c.heat));
    this.water.material.color.set(this.bir ? 0x7d9a6c : 0x6f93b4).lerp(this.tmp || (this.tmp = new THREE.Color()).set(this.bir ? 0x1fae74 : 0x22bcd8), k);
    this.water.material.emissive.copy(this.water.material.color).multiplyScalar(k * 0.25);
    this.ripples.forEach((m, i) => { const p = (t * 0.35 + i / 3) % 1; m.scale.setScalar(SPRING.r * (0.2 + p * 0.75)); m.material.opacity = (1 - p) * (0.25 + k * 0.4); });
    this.floes.forEach((f, i) => { f.visible = k < 0.45; f.position.y = 0.42 + Math.sin(t * 2 + i) * 0.04; });
    const puffs = Math.round(4 + k * 18);
    this.steam.forEach((m, i) => {
      const p = (t * (0.22 + hash(i) * 0.14) + hash(i + 40)) % 1;
      m.visible = i < puffs;
      m.position.set((hash(i + 3) - 0.5) * SPRING.r * 1.5 + Math.sin(t + i) * 0.2, 0.5 + p * 3.6, (hash(i + 8) - 0.5) * SPRING.r * 1.3);
      m.scale.setScalar(0.45 + p * 1.1);
      m.material.opacity = (1 - p) * 0.22;
    });
    this.mills.forEach((v, i) => {
      const m = c.mills[i];
      v.g.visible = v.t.visible = !!m;
      if (!m) return;
      v.blade.rotation.z -= dt * (m.work ? 14 : 4);
      v.slices.show(m.tray);
      const near = c.me && c.me.near === m;
      v.ring.rotation.y += dt * (near ? 1.2 : 0.2);
      v.ring.scale.setScalar(near ? 1.06 : 1);
    });
    this.tea.visible = !!c.teahouse;
    this.lanterns.forEach((l, i) => {
      const lit = i < c.lit;
      if (lit !== l.lit) { l.lit = lit; const m = l.bulb.material; m.color.set(lit ? 0xffc25a : 0xb9a98e); m.emissive.set(lit ? 0xff9a2a : 0x000000); m.emissiveIntensity = lit ? 0.9 : 0; }
      l.bulb.rotation.z = Math.sin(t * 1.6 + i) * 0.08;
    });
    const u = c.nextUpgrade;
    this.pad.visible = !!u && c.state === 'play' && !menu;
    if (u) {
      const can = c.coins >= u.cost;
      this.pad.position.set(u.x, 0, u.y);
      this.padDisc.material.color.set(can ? 0x6affa0 : 0xffe678);
      this.padDisc.material.opacity = 0.32 + Math.sin(t * 4) * 0.12;
      this.dashMat.color.set(can ? 0x2ac060 : 0xffb81a);
      this.padDashes.rotation.y += dt * 0.6;
    }

    const me = c.me;
    this.me.visible = !menu;
    const moving = !!(me.vx || me.vy);
    this.me.position.set(me.x, 0, me.y);
    if (moving) { const want = Math.atan2(me.vx, me.vy); this.face += Math.atan2(Math.sin(want - this.face), Math.cos(want - this.face)) * Math.min(1, dt * 12); }
    else this.face *= 1 - Math.min(1, dt * 3);
    this.me.rotation.y = this.face;
    walk(this.me, t, moving);
    this.back.show(me.stack);

    const hp = c.helper;
    this.fox.visible = !!hp;
    if (hp) {
      const dx = hp.x - this.fox.position.x, dz = hp.y - this.fox.position.z;
      if (Math.hypot(dx, dz) > 0.005) this.fox.rotation.y = Math.atan2(dx, dz);
      this.fox.userData.body.position.y = Math.abs(Math.sin(t * 10)) * (Math.hypot(dx, dz) > 0.005 ? 0.14 : 0);
      this.fox.position.set(hp.x, 0, hp.y);
      this.foxBag.show(hp.bag);
    }

    const here = new Set();
    for (const q of c.guests) {
      here.add(q.id);
      let v = this.guests.get(q.id);
      if (!v) { v = this._guest(q); this.guests.set(q.id, v); }
      const soak = q.state === 'soak';
      const walking = q.state === 'in' || q.state === 'toSeat' || q.state === 'toTea' || q.state === 'leave';
      const dx = q.x - v.x, dz = q.y - v.z;
      const stepping = walking && Math.hypot(dx, dz) > 0.002;
      v.x = q.x; v.z = q.y;
      const want = stepping ? Math.atan2(dx, dz) : 0;
      v.face += Math.atan2(Math.sin(want - v.face), Math.cos(want - v.face)) * Math.min(1, dt * 8);
      const shiver = !walking && !soak && q.frost > 0.2 ? Math.sin(t * 34 + q.id) * 0.04 * q.frost : 0;
      v.g.position.set(q.x + shiver, soak ? -0.45 + Math.sin(t * 2 + q.id) * 0.04 : 0, q.y);
      v.g.rotation.y = v.face;
      if (q.kind === 'person') walk(v.f, t + q.id, stepping);
      else v.f.userData.body.position.y = stepping ? Math.abs(Math.sin(t * 9 + q.id)) * 0.12 : 0;
      v.frost.visible = q.frost > 0.25;
      v.frost.scale.setScalar(0.6 + Math.min(1, q.frost) * 0.4);
      v.cup.visible = q.state === 'tea';
    }
    for (const [id, v] of this.guests) if (!here.has(id)) { this.d.scene.remove(v.g); this.guests.delete(id); }

    const live = new Set(c.piles);
    for (const p of c.piles) {
      let v = this.piles.get(p);
      if (!v) {
        const g = group(this.d.scene, p.x, 0, p.y);
        const coins = new Stack(g, 8, (q) => { const m = group(q); cyl(m, 0.3, 0.3, 0.1, 0xffcf1a, 0, 0, 0, { metal: 0.7, rough: 0.3, glow: 0.15 }, 18); cyl(m, 0.18, 0.18, 0.115, 0xfff0a0, 0, 0, 0, { metal: 0.4, rough: 0.3 }, 18); return m; }, (i) => [(i % 2 ? 0.34 : -0.26), 0.14 + Math.floor(i / 2) * 0.12, (i % 4 < 2 ? 0.12 : -0.14)]);
        v = { g, coins }; this.piles.set(p, v);
      }
      v.coins.show(Math.min(8, 1 + Math.floor(p.n / 2)));
      v.g.position.y = Math.abs(Math.sin(t * 4 + p.x)) * 0.14;
    }
    for (const [p, v] of this.piles) if (!live.has(p)) { this.d.scene.remove(v.g); this.piles.delete(p); }
  }

  dispose() { this.d.dispose(); }
}
