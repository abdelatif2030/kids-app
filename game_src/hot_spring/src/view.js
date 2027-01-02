// Hot Spring Village in 3D, seen from above: the steaming spring in a snowy valley (Cleopatra) or an oasis of palms (Bir Sigam),
// slicing mills, the tea house, lanterns, and visitors who thaw in the warm water. It only draws what the sim says.
import * as THREE from 'three';
import { Diorama, mat, box, cyl, ball, cone, group, hash, paintedGround, speckle, palm, mudHouse } from '../../cozy_kit/diorama.js';
import { Child } from '../../cozy_kit/people3d.js';
import { animal, winterHat, towel, sprite, Effects, ripplePattern } from './cast.js';
import { SIZE, SPRING, LANTERNS, TRAY_MAX } from './sim.js';

const TAU = Math.PI * 2;
const COATS = [0xe0503a, 0x3a8ae0, 0xe0a83a, 0x9a4ad0, 0x3ab87a, 0xe06aa8];

// The look of each stop: ground colours, what grows there, the water, the sky and its menu card.
const sand = { snow: false, ground: '#e6c384', speck: ['rgba(255,240,200,.55)', 'rgba(170,120,60,.2)'], blot: 'rgba(190,140,70,.2)', garden: '#86b84a', path: ['#b8945c', '#d3b57e'], stones: ['#dcc391', '#cfb27c', '#f2e4bd'], rim: '#c9a468', tree: 'palm', rock: [0xb08c58, 0xe8cf9e, 0xb8986a, 0xd0b07a], hill: [0xcf9a58, 0xe0b57e], peaks: false, roof: 0xc8a860, water: [0x7d9a6c, 0x1fae74], sky: 0xf4cf90, sun: 0xffe6b8, fill: 0xffeccb, earth: 0xb08858, mote: 0xffe890, ico: '🌴', card: ['#5ab04a', '#2a7a3a'] };
const snow = { snow: true, ground: '#cfe0f8', speck: ['rgba(255,244,236,.95)', 'rgba(100,130,200,.3)'], blot: 'rgba(110,140,215,.34)', garden: null, path: ['#8d8a86', '#c9c6c0'], stones: ['#d8cfc0', '#b9b4ac', '#f4f0e8'], rim: '#b9c4d2', tree: 'pine', rock: [0x8a98aa, 0xffffff, 0x93a2b4, 0xaebccc], hill: [0x8fa8cc, 0xa6bcdc], peaks: true, roof: 0x4a6a9a, water: [0x6f93b4, 0x22bcd8], sky: 0xf2cfc4, sun: 0xffb070, fill: 0xc4d8ff, earth: 0x8a84b8, mote: 0xbfe4ff, ico: '❄️', card: ['#6ab8f0', '#2a6ab0'] };
export const THEMES = {
  snow,
  oasis: sand,
  beach: { ...sand, ground: '#f4dfae', garden: null, tree: 'palm', sea: 0x2a9ad8, water: [0x6fa8a0, 0x1ec8c0], sky: 0xa8e0f8, fill: 0xd8f0ff, ico: '🏖️', card: ['#38c0e0', '#e0a84a'] },
  cliffs: { ...sand, ground: '#d8a878', garden: null, tree: 'bush', sea: 0x2a80c0, hill: [0xb8643c, 0xd08050], rock: [0xa85c3c, 0xd89868, 0xb86c48, 0xc88058], water: [0x8a9a80, 0x30b8b0], sky: 0xf0c8a0, ico: '⛰️', card: ['#d07048', '#8a3a28'] },
  lagoon: { ...sand, ground: '#efd9a0', garden: '#7ac060', sea: 0x20b8c8, water: [0x60a8b0, 0x20d0d8], sky: 0x9ae0f0, fill: 0xd0f4ff, ico: '🐚', card: ['#28b8b0', '#1a7090'] },
  sunset: { ...sand, ground: '#e8b078', garden: null, sea: 0x4a70b8, sky: 0xf8a070, sun: 0xffb878, fill: 0xffd0c0, hill: [0x9a5a68, 0xb87078], water: [0x8a8a98, 0x38a8c8], mote: 0xffc878, ico: '🌅', card: ['#f08850', '#a83a68'] },
  garden: { ...sand, ground: '#cdd890', garden: '#78b848', tree: 'mix', flowers: true, hill: [0x8aa860, 0xa8c478], sky: 0xc8ecf8, water: [0x8aa890, 0x40c0a8], mote: 0xffffff, ico: '🌸', card: ['#e878a8', '#4a9a48'] },
  dunes: { ...sand, ground: '#eab868', garden: null, tree: 'bush', hill: [0xe0a048, 0xf0c068], dunes: true, sky: 0xffdc98, water: [0x8a9a70, 0x28b890], ico: '🏜️', card: ['#f0b040', '#b86a20'] },
  palmnight: { ...sand, night: true, ground: '#c8a870', garden: '#5a8a48', sky: 0x28386a, sun: 0xaac0ff, fill: 0x90a8e8, earth: 0x4a4a68, water: [0x40607a, 0x1890b0], mote: 0xfff090, ico: '🌙', card: ['#3a4a9a', '#1a2458'] },
  white: { ...sand, ground: '#f0e2c4', garden: null, tree: 'chalk', rock: [0xf4efe2, 0xffffff, 0xece4d0, 0xfaf6ea], hill: [0xf4efe0, 0xe4dcc8], sky: 0xbcdcf4, fill: 0xe8f0ff, water: [0x80a0a0, 0x28c0c8], ico: '🗿', card: ['#c8b890', '#7a90b0'] },
  oasisdusk: { ...sand, night: true, ground: '#d8a870', sky: 0x6a4a8a, sun: 0xffb0a0, fill: 0xc0a0e0, earth: 0x6a4a60, hill: [0x8a4a6a, 0xa86070], water: [0x607080, 0x20a0a8], ico: '🌇', card: ['#a85a98', '#4a2a68'] },
  snownight: { ...snow, night: true, sky: 0x1c2a58, sun: 0xc0d4ff, fill: 0x98b0f0, earth: 0x3a486a, mote: 0xfff090, hill: [0x5a6a98, 0x6c7eae], ico: '🌌', card: ['#4a5ab8', '#141c48'] },
};

function paths(cfg) {
  const door = cfg.teahouse.door;
  return [
    [[cfg.gate.x, cfg.gate.y + 1], [cfg.gate.x, 31], [26, 26], [23, 22]],
    [[23, 22], [cfg.millSpots[0].pad.x + 3.5, cfg.millSpots[0].pad.y], [cfg.millSpots[0].pad.x, cfg.millSpots[0].pad.y]],
    [[24, 29], [cfg.millSpots[1].pad.x - 1.5, cfg.millSpots[1].pad.y - 1.5], [cfg.millSpots[1].pad.x, cfg.millSpots[1].pad.y]],
    [[34, 21], [door.x - 3.5, door.y + 1], [door.x, door.y]],
  ];
}

function paint(g, m, cfg, T) {
  const bir = !T.snow;
  const full = [-m, -m, SIZE.w + 2 * m, SIZE.h + 2 * m];
  g.fillStyle = T.ground; g.fillRect(...full);
  speckle(g, 2600, ...full, T.speck, 0.28, 3);
  for (let i = 0; i < 90; i++) {
    const x = -m + hash(i + 3) * full[2], y = -m + hash(i + 77) * full[3];
    g.fillStyle = T.blot;
    g.beginPath(); g.ellipse(x, y, 2.4, 0.8, 0, 0, TAU); g.fill();
  }
  if (T.garden) { // the green round the water
    g.fillStyle = T.garden; g.beginPath(); g.ellipse(SPRING.x, SPRING.y + 3, 19, 14, 0, 0, TAU); g.fill();
    speckle(g, 700, SPRING.x - 17, SPRING.y - 8, 34, 22, ['rgba(255,255,150,.22)', 'rgba(30,100,30,.22)'], 0.3, 8);
  }
  g.lineCap = 'round'; g.lineJoin = 'round';
  const sets = paths(cfg);
  for (const [w, col] of [[3.4, T.path[0]], [2.9, T.path[1]]]) { g.strokeStyle = col; g.lineWidth = w; for (const s of sets) { g.beginPath(); s.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } }
  const tones = T.stones;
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
  g.fillStyle = T.rim; g.beginPath(); g.arc(SPRING.x, SPRING.y, SPRING.r + 1.6, 0, TAU); g.fill();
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

/** A white chalk pillar of the Farafra desert, shaped like a mushroom by the wind. */
function chalk(p, x, z, size) {
  const g = group(p, x, 0, z);
  cyl(g, 0.35, 0.6, 1.7, 0xf0e9d8, 0, 0.85, 0, undefined, 9);
  ball(g, 1, 0xfaf6ea, 0.15, 2, 0).scale.set(1.25, 0.62, 1.05);
  ball(g, 0.55, 0xffffff, -0.35, 2.45, 0.1).scale.set(1.2, 0.6, 1);
  g.scale.setScalar(size); g.rotation.y = hash(x + z * 3) * TAU;
}

function bush(p, x, z, size) {
  const g = group(p, x, 0, z);
  for (let k = 0; k < 4; k++) ball(g, 0.55 - k * 0.07, k % 2 ? 0x6a8a3a : 0x86a048, (k - 1.5) * 0.45, 0.4 + (k % 2) * 0.25, (hash(k + x) - 0.5) * 0.6);
  g.scale.setScalar(size);
}

function rock(p, x, z, s, T) {
  const g = group(p, x, 0, z);
  const b = ball(g, s, T.rock[0], 0, s * 0.35, 0); b.scale.set(1.3, 0.75, 1);
  ball(g, s * 0.75, T.rock[1], 0, s * 0.72, 0).scale.set(1.25, 0.45, 0.95);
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

function mill(p, spot, T) {
  const bir = !T.snow;
  const g = group(p, spot.x, 0, spot.y);
  box(g, 4.8, 0.2, 3.4, 0x9a7a52, 0, 0.1, 0);
  box(g, 4.4, 2, 0.4, 0xb98650, 0, 1.2, -1.3);
  for (let i = 0; i < 3; i++) box(g, 4.42, 0.07, 0.42, 0x6a4222, 0, 0.7 + i * 0.55, -1.3);
  for (const s of [-2.1, 2.1]) for (const z of [-1.3, 1.1]) box(g, 0.22, 2.4, 0.22, 0x6a4222, s, 1.3, z);
  for (const s of [-1, 1]) {
    const roof = box(g, 2.9, 0.18, 2.2, T.roof, s * 1.3, 2.85, -0.55); roof.rotation.z = -s * 0.36;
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

function teahouse(p, x, z, bir) { // bir: no snow on it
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
  return { g, bulb, lit: false, halo: null };
}

export class View {
  constructor(root, cfg, { girl }) {
    const T = THEMES[cfg.theme];
    const bir = !T.snow;
    this.T = T;
    this.bir = bir;
    this.cfg = cfg;
    this.d = new Diorama(root, { across: 20, deep: 19, sky: T.sky, sun: T.sun, fill: T.fill, earth: T.earth });
    this.canvas = this.d.canvas;
    const s = this.d.scene;
    this.d.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.d.renderer.toneMappingExposure = T.night ? 1.0 : T.snow ? 0.88 : 0.92;
    this.stride = 0;
    paintedGround(s, { w: SIZE.w, h: SIZE.h, margin: 20, paint: (g, m) => paint(g, m, cfg, T) });
    this.fx = new Effects(s);
    this.fires = [];
    this._signature(s);
    this._scenery(s);
    // the spring
    const pool = group(s, SPRING.x, 0, SPRING.y);
    this.water = new THREE.Mesh(new THREE.CircleGeometry(SPRING.r + 0.1, 48), new THREE.MeshStandardMaterial({ color: 0x2fb9cf, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.9, map: (this.waves = ripplePattern()), emissiveMap: this.waves }));
    this.water.rotation.x = -Math.PI / 2; this.water.position.y = 0.34; this.water.receiveShadow = true; pool.add(this.water);
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * TAU + hash(i) * 0.1, r = SPRING.r + 0.45;
      const stone = ball(pool, 0.62 + hash(i + 4) * 0.25, T.rock[i % 3 ? 2 : 3], Math.cos(a) * r, 0.28, Math.sin(a) * r);
      stone.scale.set(1.1, 0.7 + hash(i + 2) * 0.35, 1);
      if (!bir && i % 2) ball(pool, 0.32, 0xffffff, Math.cos(a) * r, 0.72, Math.sin(a) * r).scale.set(1.2, 0.35, 1.1);
    }
    this.ripples = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.36; pool.add(m); return m; });
    this.foam = Array.from({ length: 34 }, (_, i) => { const a = (i / 34) * TAU; const m = new THREE.Mesh(new THREE.CircleGeometry(0.28 + hash(i + 6) * 0.2, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(Math.cos(a) * (SPRING.r - 0.2), 0.37, Math.sin(a) * (SPRING.r - 0.2)); pool.add(m); return m; });
    this.floes = [0, 1, 2, 3, 4].map((i) => { const a = i * 1.3 + 0.4; const f = cyl(pool, 0.6, 0.66, 0.16, 0xeaf8ff, Math.cos(a) * SPRING.r * 0.55, 0.42, Math.sin(a) * SPRING.r * 0.5, undefined, 7); f.scale.z = 0.6; f.rotation.y = a; return f; });
    this.steam = Array.from({ length: 34 }, () => { const m = sprite(this.fx.glow, 0xffffff, 1.4); pool.add(m); return m; });
    // lamp posts round the water with strings of coloured bulbs between them, open on the south side where guests walk in
    const ring = [-2.75, -2.15, -1.57, -0.99, -0.39].map((a) => [SPRING.x + Math.cos(a) * (SPRING.r + 2.6), SPRING.y + Math.sin(a) * (SPRING.r + 2.6)]);
    ring.forEach(([x, z], i) => {
      cyl(s, 0.08, 0.11, 2.4, 0x5a3a2a, x, 1.2, z);
      box(s, 0.34, 0.42, 0.34, 0xffc45a, x, 2.6, z, { glow: 1.4 });
      cone(s, 0.34, 0.24, i % 2 ? 0x2a8a9a : 0xb8423a, x, 2.94, z);
      if (!i) return;
      const [ax, az] = ring[i - 1];
      for (let k = 1; k < 7; k++) { const q = k / 7; ball(s, 0.1, [0xff5a6a, 0xffd23a, 0x4ac0ff, 0x6ae07a][(k + i) % 4], ax + (x - ax) * q, 2.35 - Math.sin(q * Math.PI) * 0.5, az + (z - az) * q, { glow: 1.1 }); }
    });
    this.mills = cfg.millSpots.map((m) => mill(s, m, T));
    this.tea = teahouse(s, cfg.teahouse.x, cfg.teahouse.y, bir);
    this.lanterns = LANTERNS.map((l) => lantern(s, l, bir));
    if (T.night) { // stars over the far hills and a moon
      for (let i = 0; i < 70; i++) { const st = sprite(this.fx.glow, 0xffffff, 0.3 + hash(i) * 0.5, true); st.material.fog = false; st.position.set(-20 + hash(i + 1) * 96, 8 + hash(i + 2) * 14, -34 - hash(i + 3) * 8); s.add(st); }
      const moon = sprite(this.fx.glow, 0xfff4c8, 9); moon.material.fog = false; moon.position.set(46, 17, -36); s.add(moon);
    }
    if (T.sea) { // the sea beyond the springs, with lines of foam
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(120, 22), mat(T.sea, { rough: 0.15, metal: 0.2 }));
      sea.rotation.x = -Math.PI / 2; sea.position.set(SIZE.w / 2, 0.08, -13); sea.receiveShadow = true; s.add(sea);
      this.surf = [0, 1, 2].map((i) => { const m = box(s, 110, 0.05, 0.35, 0xffffff, SIZE.w / 2, 0.14, -3 - i * 2.4, { alpha: 0.75 }); m.castShadow = false; return m; });
      for (const [bx, c] of [[9, 0xe0503a], [47, 0xf2b01a]]) { const boat = group(s, bx, 0.25, -10); box(boat, 3.4, 0.6, 1.2, c); box(boat, 3.6, 0.14, 1.34, 0xffffff, 0, 0.36, 0); cyl(boat, 0.07, 0.07, 3, 0x8a5a30, 0, 1.8, 0); cone(boat, 1.1, 2.6, 0xfff8ec, 0.55, 2, 0, 3).scale.z = 0.12; }
    }
    this.pad = group(s);
    this.padDisc = new THREE.Mesh(new THREE.CircleGeometry(2.3, 36), new THREE.MeshBasicMaterial({ color: 0xffe678, transparent: true, opacity: 0.4, depthWrite: false }));
    this.padDisc.rotation.x = -Math.PI / 2; this.padDisc.position.y = 0.06; this.pad.add(this.padDisc);
    this.padDashes = group(this.pad);
    this.dashMat = new THREE.MeshBasicMaterial({ color: 0xffb81a });
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.18), this.dashMat); b.position.set(Math.cos(a) * 2.3, 0.1, Math.sin(a) * 2.3); b.rotation.y = -a - Math.PI / 2; this.padDashes.add(b); }
    // the caretaker: a thick coat and a knitted hat with a pompom
    this.kid = new Child(s, { girl, height: 3.3, coat: girl ? 0xe05a8a : 0xe9902a, dress: (k, unit) => this._hat(k, unit, girl ? 0xe0407a : 0xe0503a) });
    this.me = this.kid.g;
    this.back = new Stack(this.kid.body, 16, (q) => slice(q, 0, 0, 0, 0.3), (i) => [0, 1.1 + i * 0.12, -0.75]);
    this.face = 0;
    this.fox = animal(s, 'fox');
    this.fox.scale.setScalar(1.15);
    this.foxBag = new Stack(this.fox.userData.body, 4, (q) => slice(q, 0, 0, 0, 0.22), (i) => [0, 1.02 + i * 0.11, -0.18]);
    this.guests = new Map();
    this.piles = new Map();
  }

  /** The things that say where this stop is, standing round the water where the camera sees them. */
  _signature(s) {
    const T = this.T;
    const spots = [[20, 11.5], [36.5, 8.5], [27.5, 8], [39.5, 26], [17, 25.5], [23.5, 36.5], [34, 33.5]];
    const umbrella = (x, z, c, i) => {
      const g = group(s, x, 0, z);
      cyl(g, 0.08, 0.08, 2.4, 0xf4f0e8, 0, 1.2, 0, undefined, 8);
      for (let k = 0; k < 8; k++) { const w = new THREE.Mesh(new THREE.ConeGeometry(1.7, 0.75, 4, 1, true, (k / 8) * TAU, TAU / 8), mat(k % 2 ? 0xffffff : c, { side: true })); w.position.y = 2.45; w.castShadow = true; g.add(w); }
      box(g, 0.9, 0.16, 1.9, 0xd8a060, 1.5, 0.35, 0.3); box(g, 0.8, 0.08, 1.2, c, 1.5, 0.46, 0.6); box(g, 0.8, 0.5, 0.16, c, 1.5, 0.62, -0.55).rotation.x = -0.5;
      const star = group(g, -1.2, 0.08, 0.9); for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; cone(star, 0.14, 0.55, 0xff7a3a, Math.cos(a) * 0.26, 0, Math.sin(a) * 0.26, 6).rotation.set(Math.PI / 2, 0, a + Math.PI / 2, 'YXZ'); }
      ball(g, 0.3, [0xe0483a, 0x3a9ae0, 0xffc02a][i % 3], -1.4, 0.3, -0.7);
    };
    const fire = (x, z) => {
      const g = group(s, x, 0, z);
      for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; ball(g, 0.24, 0x8a8a98, Math.cos(a) * 0.75, 0.12, Math.sin(a) * 0.75); }
      for (const a of [0.5, -0.5]) cyl(g, 0.12, 0.12, 1.2, 0x6a4222, 0, 0.22, 0, undefined, 8).rotation.set(0, a, Math.PI / 2);
      const flames = [[0.34, 1, 0xff7a1a], [0.22, 0.75, 0xffc83a], [0.11, 0.45, 0xfff6c0]].map(([r, h, c]) => cone(g, r, h, c, 0, 0.2 + h / 2, 0, 10, { glow: 1 }));
      const halo = sprite(this.fx.glow, 0xff8a20, 5, true); halo.position.y = 0.8; g.add(halo);
      this.fires.push({ flames, halo });
    };
    spots.forEach(([px, z], i) => {
      const x = this.cfg.millSpots[0].x > SIZE.w / 2 ? SIZE.w - px : px;
      if (T.night && i % 3 === 2) return fire(x, z);
      if (T.sea) return i % 3 === 2 ? palm(s, x, z, 0.75, i) : umbrella(x, z, [0xe0483a, 0x2a9ae0, 0xff8ac0, 0x38b868][i % 4], i);
      if (T.tree === 'chalk') return chalk(s, x, z, 0.75 + hash(i) * 0.4);
      if (T.tree === 'pine') return pine(s, x, z, 0.8 + hash(i) * 0.25);
      if (T.tree === 'bush') { if (i % 2) return palm(s, x, z, 0.75, i); // a camel resting beside water jars
        const g = group(s, x, 0, z); for (let k = 0; k < 3; k++) { const jx = (k - 1) * 0.85; ball(g, 0.46, 0xc8683a, jx, 0.48, k % 2 * 0.4).scale.set(1, 1.15, 1); cyl(g, 0.2, 0.28, 0.34, 0xb8582a, jx, 1.05, k % 2 * 0.4); cyl(g, 0.475, 0.475, 0.09, 0xf4e0b0, jx, 0.55, k % 2 * 0.4); } return g; }
      if (T.flowers) { if (i % 2) return bush(s, x, z, 1.5);
        const g = group(s, x, 0, z); cyl(g, 1.5, 1.6, 0.3, 0xb8a890, 0, 0.15, 0); cyl(g, 1.35, 1.35, 0.32, 0x6a4a2a, 0, 0.17, 0);
        for (let k = 0; k < 26; k++) { const a = k * 2.39996, r = Math.sqrt(k / 26) * 1.2; cyl(g, 0.03, 0.03, 0.5, 0x3a8a3a, Math.cos(a) * r, 0.55, Math.sin(a) * r, undefined, 5); ball(g, 0.17, [0xff4a7a, 0xffd02a, 0xb86aff, 0xffffff, 0xff8a2a][k % 5], Math.cos(a) * r, 0.84, Math.sin(a) * r); }
        return g; }
      return palm(s, x, z, 0.8 + hash(i) * 0.2, i);
    });
  }

  _scenery(s) {
    const bir = this.bir, T = this.T;
    const W = SIZE.w, H = SIZE.h;
    let n = 0;
    for (let i = 0; i < 190; i++) {
      const x = -13 + hash(i + 11) * (W + 26), z = -5 + hash(i + 500) * (H + 17);
      if (x > 2 && x < W - 2 && z > 1.5 && z < H - 0.5) continue;
      if (Math.abs(x - this.cfg.gate.x) < 3 && z > H - 6) continue;
      if (T.sea && z < 2) continue;
      const low = z > H ? 0.65 : 1;
      if (T.tree === 'pine') pine(s, x, z, low * (0.9 + hash(i) * 0.4));
      else if (T.tree === 'chalk') { if (i % 3 === 0) chalk(s, x, z, low * (0.7 + hash(i) * 0.6)); else rock(s, x, z, 0.4 + hash(i + 1) * 0.4, T); }
      else if (T.tree === 'bush') { if (i % 4 === 0) palm(s, x, z, low * 0.8, n++); else if (i % 2) bush(s, x, z, low * (0.8 + hash(i))); else rock(s, x, z, 0.5 + hash(i + 1) * 0.7, T); }
      else if (T.tree === 'mix') { if (i % 2) palm(s, x, z, low * 0.8, n++); else bush(s, x, z, low * (0.9 + hash(i) * 0.6)); }
      else palm(s, x, z, low * (0.85 + hash(i) * 0.3), n++);
    }
    const RX = [4.5, 51.5, 7, 49, 33, 39, 4, 52, 20], RZ = [10, 28, 36, 5, 33, 3.5, 22, 20, 5];
    RX.forEach((x, i) => { const at = this.cfg.millSpots[0].x > W / 2 ? W - x : x; if (T.tree === 'chalk' && i % 2) chalk(s, at, RZ[i], 0.8); else rock(s, at, RZ[i], 0.55 + hash(i) * 0.4, T); });
    // the mountains round the valley
    for (let i = 0; i < 16; i++) {
      const x = -22 + i * 6.4 + hash(i) * 3, z = -22 - hash(i + 5) * 9, h = 9 + hash(i + 9) * 9, r = 6 + hash(i + 2) * 3;
      const c = T.hill[i % 2];
      if (T.sea) { if (i % 3 === 0) cyl(s, r * 0.3, r * 0.6, h * 0.3, c, x, h * 0.15, z - 8, undefined, 8).rotation.y = i; }
      else if (T.peaks) { cone(s, r, h, c, x, h / 2, z, 7); cone(s, r * 0.42, h * 0.42, 0xffffff, x, h * 0.8, z, 7); }
      else if (T.dunes) ball(s, r, c, x, 0, z).scale.set(1.5, 0.5, 1);
      else if (T.tree === 'chalk') chalk(s, x, z, 2 + hash(i) * 1.6);
      else { const m = cyl(s, r * 0.55, r, h * 0.55, c, x, h * 0.27, z, undefined, 8); m.rotation.y = i; }
    }
    if (bir && !T.sea && T.tree !== 'chalk') { mudHouse(s, 8, -3, { w: 4, h: 2.4, seed: 4 }); mudHouse(s, 48, -3.5, { w: 3, h: 2, color: 0xc8915a, seed: 6 }); }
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
        if (T.flowers) for (let k = 0; k < 9; k++) ball(g, 0.11, [0xff5a8a, 0xffd02a, 0xb86aff, 0xffffff][(i + k) % 4], (hash(k + i) - 0.5) * 2, 0.16, (hash(k + i + 7) - 0.5) * 1.6);
        if (bir) for (let k = 0; k < 5; k++) ball(g, 0.08, [0xff6a8a, 0xffe04a, 0xffffff][i % 3], (hash(k + i) - 0.5) * 1, 0.62, (hash(k + i + 3) - 0.5) * 0.5);
      } else if (i % 17 === 1 && !bir) { // a snowman
        ball(g, 0.55, 0xffffff, 0, 0.5, 0); ball(g, 0.38, 0xffffff, 0, 1.22, 0); ball(g, 0.27, 0xffffff, 0, 1.76, 0);
        cone(g, 0.07, 0.3, 0xf28a1a, 0, 1.76, 0.36, 8).rotation.x = Math.PI / 2;
        for (const e of [-0.1, 0.1]) ball(g, 0.04, 0x1a1008, e, 1.85, 0.24);
        cyl(g, 0.3, 0.3, 0.08, 0xd83a3a, 0, 1.52, 0); cyl(g, 0.2, 0.2, 0.3, 0x2a2a3a, 0, 2.08, 0); cyl(g, 0.32, 0.32, 0.05, 0x2a2a3a, 0, 1.95, 0);
      } else if (bir) { // a grass tuft
        for (let k = 0; k < 5; k++) { const b = cone(g, 0.07, 0.5 + hash(i + k) * 0.3, 0x6a9a34, (k - 2) * 0.1, 0.25, (hash(k) - 0.5) * 0.2, 4); b.rotation.z = (k - 2) * -0.22; }
      } else { // a soft drift with a young pine or red winter berries
        ball(g, 0.5 + hash(i + 2) * 0.5, 0xffffff, 0, 0, 0).scale.set(1.6, 0.35, 1);
        if (i % 2) for (let k = 0; k < 3; k++) { cone(g, 0.42 - k * 0.1, 0.5, [0x2f7a5a, 0x3a8a62, 0x46a06c][k], 0, 0.35 + k * 0.32, 0, 8); cone(g, 0.2 - k * 0.04, 0.22, 0xffffff, 0, 0.5 + k * 0.32, 0, 8); }
        else for (let k = 0; k < 6; k++) ball(g, 0.09, 0xe0402a, (hash(k + i) - 0.5) * 0.9, 0.22 + hash(k) * 0.14, (hash(k + i + 5) - 0.5) * 0.6);
      }
    }
    // the gate where visitors come in
    const gate = group(s, this.cfg.gate.x, 0, H + 0.4);
    for (const x of [-2.8, 2.8]) { // stone posts with a lamp on top, a string of little flags between them
      cyl(gate, 0.4, 0.5, 2.6, bir ? 0xc8955a : 0x8a98aa, x, 1.3, 0, undefined, 10);
      cyl(gate, 0.55, 0.55, 0.2, 0x7a4a26, x, 2.7, 0);
      ball(gate, 0.34, 0xffc85a, x, 3.1, 0, { glow: 0.8 });
      cone(gate, 0.55, 0.45, 0xc8453a, x, 3.6, 0, 8);
    }
    for (let i = 0; i < 11; i++) { const x = -2.4 + i * 0.48; const sag = 2.7 - Math.sin((i / 10) * Math.PI) * 0.55; box(gate, 0.5, 0.03, 0.03, 0x4a2a10, x, sag, 0); cone(gate, 0.17, 0.36, [0xe0483a, 0xffc02a, 0x3aa0e0, 0x48b860][i % 4], x, sag - 0.2, 0, 3).rotation.x = Math.PI; }
  }

  resize(w, h) { this.d.resize(w, h); }

  /** A knitted hat that follows the child's head as it moves. */
  _hat(kid, unit, color) {
    const hat = winterHat(null, color);
    kid.head.add(hat);
    hat.scale.setScalar(unit * 0.74);
    hat.position.set(0, 0.7 * unit, -0.02 * unit);
    kid.hat = hat;
  }

  _guest(q) {
    const g = group(this.d.scene);
    let f = null, kid = null;
    if (q.kind === 'person') {
      const girl = q.id % 2 === 1;
      const tint = [0xffffff, 0xffc8c8, 0xc8e0ff, 0xd8ffc8, 0xffe4b0, 0xe8d0ff][q.hue % 6];
      kid = new Child(g, { girl, height: 2.8, tint, coat: COATS[q.hue % COATS.length], dress: (k, unit) => this._hat(k, unit, COATS[(q.hue + 3) % COATS.length]) });
    } else { f = animal(g, q.kind); f.scale.setScalar(q.kind === 'bear' ? 1.2 : 1.05); }
    const head = q.kind === 'person' ? 2.9 : q.kind === 'bear' ? 2.45 : 2.15;
    const frost = group(g);
    ball(frost, 0.34, 0xffffff, 0, head, 0).scale.set(1.15, 0.4, 1.1);
    for (const [x, y, z] of [[-0.5, 1.1, 0.2], [0.52, 0.8, 0.15], [0.3, head - 0.2, 0.3], [-0.32, 0.45, 0.4]]) { const c = new THREE.Mesh(new THREE.OctahedronGeometry(0.17), mat(0xbfe6ff, { alpha: 0.85, rough: 0.1, glow: 0.25 })); c.position.set(x, y, z); c.scale.y = 1.5; frost.add(c); }
    const cloth = towel(g, q.kind === 'person' ? 2.75 : head - 0.05);
    const cup = group(g, 0.55, 1, 0.55); cyl(cup, 0.15, 0.11, 0.24, 0xffffff); cup.visible = false;
    g.position.set(q.x, 0, q.y);
    return { g, f, kid, frost, cup, cloth, state: q.state, frozen: q.frost > 0, face: 0, x: q.x, z: q.y };
  }

  update(c, t, dt, menu) {
    const k = Math.max(0, Math.min(1, c.heat));
    this.water.material.color.set(this.T.water[0]).lerp(this.tmp || (this.tmp = new THREE.Color()).set(this.T.water[1]), k);
    this.water.material.emissive.copy(this.water.material.color).multiplyScalar(k * 0.25);
    this.ripples.forEach((m, i) => { const p = (t * 0.35 + i / 3) % 1; m.scale.setScalar(SPRING.r * (0.2 + p * 0.75)); m.material.opacity = (1 - p) * (0.25 + k * 0.4); });
    this.floes.forEach((f, i) => { f.visible = k < 0.45; f.position.y = 0.42 + Math.sin(t * 2 + i) * 0.04; });
    const puffs = Math.round(6 + k * 28);
    this.steam.forEach((m, i) => {
      const p = (t * (0.22 + hash(i) * 0.14) + hash(i + 40)) % 1;
      m.visible = i < puffs;
      m.position.set((hash(i + 3) - 0.5) * SPRING.r * 1.5 + Math.sin(t + i) * 0.2, 0.5 + p * 3.6, (hash(i + 8) - 0.5) * SPRING.r * 1.3);
      m.scale.setScalar(1.1 + p * 2.4);
      m.material.opacity = Math.sin(p * Math.PI) * (0.22 + k * 0.2);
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
      if (lit && !l.halo) { l.halo = sprite(this.fx.glow, 0xffa030, 3.4, true); l.halo.position.set(0.66, 1.9, 0); l.g.add(l.halo); }
      if (l.halo) { l.halo.visible = lit; l.halo.material.opacity = 0.55 + Math.sin(t * 4 + i * 2) * 0.12; }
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

    this.fires.forEach((f, i) => { f.flames.forEach((m, k) => { m.scale.set(1, 0.8 + Math.abs(Math.sin(t * 9 + i + k * 2)) * 0.45, 1); }); f.halo.material.opacity = 0.45 + Math.sin(t * 11 + i) * 0.1; });
    this.surf?.forEach((m, i) => { m.position.z = -2.5 - ((t * 0.7 + i * 2.4) % 7); });
    this.waves.offset.set(t * 0.025, Math.sin(t * 0.3) * 0.08);
    this.foam.forEach((m, i) => { m.scale.setScalar(0.75 + Math.sin(t * 2.4 + i * 1.7) * 0.28); });
    this.mills.forEach((v, i) => { const m = c.mills[i]; if (m && m.work && Math.random() < dt * 14) this.fx.chips(m.x, m.y + 0.15); });
    if (Math.random() < dt * (this.T.night ? 14 : this.bir ? 5 : 2)) this.fx.mote(SPRING.x + (Math.random() - 0.5) * 24, SPRING.y + (Math.random() - 0.5) * 18, this.T.mote);
    this.fx.update(dt);

    const me = c.me;
    this.me.visible = !menu;
    const moving = !!(me.vx || me.vy);
    this.me.position.set(me.x, 0, me.y);
    if (moving) { const want = Math.atan2(me.vx, me.vy); this.face += Math.atan2(Math.sin(want - this.face), Math.cos(want - this.face)) * Math.min(1, dt * 12); }
    else this.face *= 1 - Math.min(1, dt * 3);
    this.me.rotation.y = this.face;
    this.kid.play(moving ? 'Running_A' : c.state === 'play' ? 'Idle' : 'Cheer');
    this.kid.update(dt, t);
    this.back.show(me.stack);
    if (moving && !this.bir) { this.stride += Math.hypot(me.vx, me.vy) * dt; if (this.stride > 0.8) { this.stride = 0; this.fx.step(me.x, me.y, this.face); } }

    const hp = c.helper;
    this.fox.visible = !!hp;
    if (hp) {
      const dx = hp.x - this.fox.position.x, dz = hp.y - this.fox.position.z;
      if (Math.hypot(dx, dz) > 0.005) this.fox.rotation.y = Math.atan2(dx, dz);
      this.fox.userData.arms.forEach((a, i) => { a.rotation.x = Math.sin(t * 10 + i * Math.PI) * 0.5; });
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
      v.g.position.set(q.x + shiver, soak ? (v.kid ? -0.75 : -0.5) + Math.sin(t * 2 + q.id) * 0.05 : 0, q.y);
      if (soak && v.state !== 'soak') this.fx.splash(q.x, q.y);
      v.state = q.state;
      const warm = q.frost <= 0;
      if (warm && v.frozen) { this.fx.hearts(q.x, q.y); this.fx.stars(q.x, q.y, 8); }
      v.frozen = !warm;
      v.cloth.visible = soak && !(v.kid && v.kid.hat);
      v.g.rotation.y = v.face;
      if (v.kid) { v.kid.play(stepping ? 'Running_A' : warm ? 'Cheer' : 'Idle'); v.kid.update(dt, t + q.id); }
      else {
        const u = v.f.userData;
        u.body.position.y = stepping ? Math.abs(Math.sin(t * 9 + q.id)) * 0.14 : 0;
        const happy = soak || warm;
        u.eyes.open.visible = !happy && (t + q.id * 1.7) % 3.4 > 0.12; u.eyes.shut.visible = !u.eyes.open.visible;
        u.head.rotation.z = soak ? Math.sin(t * 1.3 + q.id) * 0.16 : 0;
        u.arms.forEach((a, i) => { a.rotation.x = stepping ? Math.sin(t * 9 + q.id + i * Math.PI) * 0.7 : soak ? -0.2 : -0.9 * q.frost; });
      }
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

  dispose() { this.waves.dispose(); this.fx.dispose(); this.d.dispose(); }
}
