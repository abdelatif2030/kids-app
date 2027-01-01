// What each of the twelve shops looks like: its sky and light, its ground, what falls from the sky and the place round
// it. Everything still is painted into one or two meshes.
import * as THREE from 'three';
import { Bag, LIT, GLOW, makeAnimal } from './models.js';

const sunDir = [-0.45, 0.72, 0.42];
const day = (top, mid, horizon, sun = '#fff0c8', clouds = 0.6, extra = {}) => ({ top, mid, horizon, sun, sunDir, clouds, cloudColor: '#ffffff', sunLight: '#ffe6c0', sunPower: 1.9, ...extra });

export const THEMES = {
  autumn: { sky: day('#5aa0e8', '#ffd0a0', '#ffe6bc'), hemi: ['#fff0dc', '#8a6a3a', 1.25], ground: 0x9ab84a, patch: [0x8aa83c, 0xc0b850, 0xb09838], floor: 0xe8c894, plank: 0xcaa470, path: 0xcf9f68, roof: 0xb4472f, wall: 0xf3dcb4, stripe: 0xe8473a, fence: 0xd8a868, weather: { kind: 'leaf', colors: [0xf28c28, 0xe8552a, 0xf2c12e, 0xc9452a], n: 90 } },
  spring: { sky: day('#68b8f8', '#bfe4ff', '#ffe4f0'), hemi: ['#fff4f8', '#6a9a5a', 1.35], ground: 0x8ed060, patch: [0x80c454, 0xa4dc70, 0x74bc50], floor: 0xffe4ea, plank: 0xf4c4d0, path: 0xf0d8c0, roof: 0xe86a90, wall: 0xfff0f4, stripe: 0xff6a98, fence: 0xffffff, weather: { kind: 'leaf', colors: [0xffb8d0, 0xffd8e8, 0xffffff], n: 80 } },
  wheat: { sky: day('#3a90e0', '#a8d8ff', '#fff0c0', '#fff4c0', 0.75), hemi: ['#fff8e0', '#a8883a', 1.3], ground: 0xd8b848, patch: [0xe4c450, 0xc8a840, 0xa8b848], floor: 0xd8a870, plank: 0xb88450, path: 0xb88858, roof: 0x3a78b8, wall: 0xfff4dc, stripe: 0x3a88d8, fence: 0x9a6a3a, weather: { kind: 'seed', colors: [0xffffff, 0xfff4c0], n: 50 } },
  beach: { sky: day('#1890e8', '#78d0ff', '#d8f8ff', '#fffbe0', 0.4), hemi: ['#f0fcff', '#d8b878', 1.35], ground: 0xf4d898, patch: [0xeccc88, 0xfae4ac, 0xe4c480], floor: 0xc89058, plank: 0xa87040, path: 0xd8a868, roof: 0x18a8a8, wall: 0xfffaf0, stripe: 0x18b0c8, fence: 0xf4f4f4, weather: null },
  snow: { sky: day('#2a4a90', '#8a9ae0', '#ffd8d0', '#ffd8a8', 0.5, { sunPower: 1.4 }), hemi: ['#dceaff', '#8a90b8', 1.4], ground: 0xeef4ff, patch: [0xe0eaff, 0xffffff, 0xd4e2fa], floor: 0xb88860, plank: 0x946840, path: 0xc8d4e8, roof: 0x9a3a3a, wall: 0xc89060, stripe: 0xd83a3a, fence: 0x8a5a38, snowy: true, weather: { kind: 'snow', colors: [0xffffff], n: 220 } },
  cafe: { sky: day('#48a8e0', '#b0e0f0', '#fff4d8'), hemi: ['#fffaf0', '#5a8a58', 1.35], ground: 0x68b058, patch: [0x60a450, 0x78c064, 0x58984c], floor: 0xf8f0e0, plank: 0x68b0a0, path: 0xe0d8c8, roof: 0x2a8a70, wall: 0xfff6e4, stripe: 0x2a9a80, fence: 0xffffff, checker: 0x9ad0c0, weather: { kind: 'leaf', colors: [0x9ad060, 0xffd8e8], n: 30 } },
  lantern: { sky: { top: '#0c0c38', mid: '#3a2468', horizon: '#c85a70', sun: '#ffe8c0', sunDir: [0.35, 0.4, -0.85], clouds: 0.25, cloudColor: '#5a3a80', stars: 1, sunLight: '#c8b8ff', sunPower: 1.15, lightDir: [-0.4, 0.75, 0.45] }, hemi: ['#d0bcf0', '#a87048', 1.4], ground: 0xa87a62, patch: [0x9a6e58, 0xb8886c, 0x906450], floor: 0xc88858, plank: 0xa06840, path: 0xb07858, roof: 0x58308a, wall: 0xe8b878, stripe: 0x7a3ab8, fence: 0x6a4030, night: true, weather: { kind: 'spark', colors: [0xffd870, 0xffa040], n: 40 } },
  forest: { sky: day('#4a9a98', '#a8dcb0', '#f0f8c0', '#fff8b0', 0.4, { sunPower: 1.7 }), hemi: ['#f4ffe8', '#6a8a48', 1.5], ground: 0x4a8838, patch: [0x427c32, 0x569844, 0x3a702e], floor: 0xa87848, plank: 0x885c34, path: 0x987048, roof: 0x8a5a2a, wall: 0xd8a868, stripe: 0xe8a020, fence: 0x7a5030, weather: { kind: 'fire', colors: [0xfff480, 0xc8ff60], n: 60 } },
  rain: { sky: { top: '#38486a', mid: '#6a7c9c', horizon: '#a8b4c8', sun: '#c8d0e0', sunDir, clouds: 1, cloudColor: '#8894ac', sunLight: '#cfdcf4', sunPower: 1.1 }, hemi: ['#d0dcf4', '#4a5260', 1.45], ground: 0x7aa488, patch: [0x709a7e, 0x88b294, 0x689074], floor: 0xc0a088, plank: 0x9a7c68, path: 0x8a8890, roof: 0x3a5a9a, wall: 0xe8c8a8, stripe: 0xd8483a, fence: 0x707a88, weather: { kind: 'rain', colors: [0xbcd4f4], n: 260 } },
  candy: { sky: day('#8a78f0', '#f0a8e8', '#ffe0ec', '#fff0d0'), hemi: ['#fff0fa', '#a86a98', 1.3], ground: 0xf4a8c8, patch: [0xec98bc, 0xfcbcd8, 0xc8a0e8], floor: 0xfff0d0, plank: 0xe8c890, path: 0xffd0a0, roof: 0x8a4ac8, wall: 0xffd8ec, stripe: 0x9a58e0, fence: 0xffffff, checker: 0xffb8d8, weather: { kind: 'leaf', colors: [0xff5aa0, 0xffd23a, 0x38d0c8, 0x9a6aff], n: 60 } },
  sky: { sky: day('#2878e8', '#70c0ff', '#e0f4ff', '#fffce0', 0.9), hemi: ['#ffffff', '#88a8e0', 1.35], ground: 0x98e088, patch: [0x8cd47c, 0xace898, 0x80c874], floor: 0xf0e4ff, plank: 0xc8b0e8, path: 0xe8dcc0, roof: 0x4a88e8, wall: 0xfdfaff, stripe: 0x5a9af0, fence: 0xffffff, island: true, weather: { kind: 'seed', colors: [0xffffff], n: 40 } },
  space: { sky: { top: '#02031a', mid: '#141048', horizon: '#48287a', sun: '#b8d0ff', sunDir: [0.4, 0.35, -0.85], clouds: 0.35, cloudColor: '#6a38a8', stars: 1, sunLight: '#d8e4ff', sunPower: 1.5, lightDir: [-0.45, 0.72, 0.42] }, hemi: ['#b0b8ff', '#5a3a78', 1.35], ground: 0x8a80b0, patch: [0x7c72a4, 0x9a90c0, 0x6c6496], floor: 0xc8d0e8, plank: 0x50d8e0, path: 0x6a6898, roof: 0x28b8c8, wall: 0xdce4f8, stripe: 0x8a48e8, fence: 0x50e0d8, night: true, island: true, weather: { kind: 'spark', colors: [0xffffff, 0x80f0ff], n: 70 } },
};

const rnd = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

// ---- shared pieces ------------------------------------------------------------------------------------------------

function roundTree(b, x, z, s, leaves, trunk = 0x7a4a28) {
  b.cyl(trunk, x, 0.8 * s, z, 0.22 * s, 1.6 * s, 0.75, 8);
  b.ball(leaves, x, 2.1 * s, z, 1.05 * s, 0.9);
  b.ball(leaves, x + 0.65 * s, 1.75 * s, z + 0.25 * s, 0.68 * s, 0.9);
  b.ball(leaves, x - 0.6 * s, 1.85 * s, z - 0.2 * s, 0.62 * s, 0.9);
  b.ball(new THREE.Color(leaves).offsetHSL(0, 0, 0.08), x - 0.15 * s, 2.65 * s, z + 0.3 * s, 0.5 * s, 0.8);
}
function pine(b, x, z, s, snowy) {
  b.cyl(0x6a4028, x, 0.4 * s, z, 0.18 * s, 0.8 * s, 1, 7);
  for (let k = 0; k < 3; k++) {
    b.cone(0x2a6a48, x, (1.15 + k * 0.72) * s, z, (1.05 - k * 0.24) * s, 1.15 * s, 9);
    if (snowy) b.cone(0xffffff, x, (1.47 + k * 0.72) * s, z, (0.62 - k * 0.15) * s, 0.55 * s, 9);
  }
}
function house(b, glow, x, z, wall, roof, s = 1, lit = false) {
  b.box(wall, x, 1.3 * s, z, 3.4 * s, 2.6 * s, 2.6 * s);
  b.cone(roof, x, 3.35 * s, z, 2.75 * s, 1.6 * s, 4, 0, Math.PI / 4);
  b.box(0x8a5230, x, 0.65 * s, z + 1.32 * s, 0.7 * s, 1.3 * s, 0.08);
  for (const dx of [-1.05, 1.05]) {
    b.box(0xffffff, x + dx * s, 1.55 * s, z + 1.31 * s, 0.82 * s, 0.82 * s, 0.05);
    (lit ? glow : b).box(lit ? 0xffd868 : 0x7ac0e8, x + dx * s, 1.55 * s, z + 1.35 * s, 0.66 * s, 0.66 * s, 0.04);
    b.box(wall, x + dx * s, 1.55 * s, z + 1.38 * s, 0.07, 0.66 * s, 0.03);
    b.box(roof, x + dx * s, 1.06 * s, z + 1.4 * s, 0.9 * s, 0.12, 0.22);
  }
}
const ringPlaces = (n, seed, fn) => {
  // places round the yard, never inside it
  for (let i = 0; i < n; i++) {
    const side = i % 3;
    const t = rnd(seed + i * 3);
    const x = side === 0 ? -15 - rnd(seed + i) * 9 : side === 1 ? 15 + rnd(seed + i) * 9 : -18 + t * 36;
    const z = side === 2 ? 16 + rnd(seed + i * 7) * 7 : -8 + t * 24;
    fn(x, z, i);
  }
};
const lampPost = (b, glow, x, z, color = 0x4a4050) => { b.cyl(color, x, 1.4, z, 0.09, 2.8, 0.8, 8); b.box(color, x, 2.86, z, 0.5, 0.08, 0.5); glow.box(0xffd080, x, 3.1, z, 0.34, 0.4, 0.34, 0, 0, 0); b.cone(color, x, 3.45, z, 0.34, 0.3, 4, 0, Math.PI / 4); };
const fanous = (b, glow, x, y, z, c, s = 1) => { b.cone(0xd8a830, x, y + 0.34 * s, z, 0.2 * s, 0.22 * s, 6); glow.cyl(c, x, y + 0.04 * s, z, 0.2 * s, 0.38 * s, 1, 6, 0, 0, 0); b.cone(0xd8a830, x, y - 0.24 * s, z, 0.18 * s, 0.18 * s, 6, Math.PI); b.ring(0xd8a830, x, y + 0.52 * s, z, 0.07 * s, 0.25, 0); };
function hillRow(b, color, z, n, y = -1.5, r = 7) { for (let i = 0; i < n; i++) b.ball(new THREE.Color(color).offsetHSL(0, 0, (rnd(i) - 0.5) * 0.08), -44 + (i * 88) / (n - 1), y, z - rnd(i + 5) * 5, r + rnd(i + 2) * 3, 0.55, 1, 18); }

// ---- the place round each shop ------------------------------------------------------------------------------------
// add(b, glow, ctx): ctx.spin(mesh, fn) for things that move.

export const SCENERY = {
  autumn(b, glow, ctx) {
    hillRow(b, 0xc89a48, -30, 7);
    const cols = [0xf28c28, 0xe8552a, 0xf2c12e, 0xd9762a, 0xb4472f];
    ringPlaces(34, 1, (x, z, i) => roundTree(b, x, z, 0.8 + rnd(i) * 0.6, cols[i % 5]));
    for (let i = 0; i < 5; i++) house(b, glow, -17 + i * 8.5, -15.5 - (i % 2) * 2, [0xf0b888, 0xf4e0a8, 0xe8a0a0][i % 3], 0xa8402a, 0.9);
    // the red barn
    b.box(0xb8382a, 14, 1.8, -9.5, 4, 3.6, 3); b.cone(0x5a3428, 14, 4.4, -9.5, 3.3, 1.7, 4, 0, Math.PI / 4); b.box(0xffffff, 14, 1.2, -7.95, 1.6, 2.4, 0.06); b.box(0xb8382a, 14, 1.2, -7.9, 1.4, 2.2, 0.04);
    for (const rz of [0.72, -0.72]) b.box(0xffffff, 14, 1.2, -7.86, 2.5, 0.12, 0.03, 0, 0, rz);
    for (const [x, z] of [[-13.4, 11], [13.4, -0.4], [-13.6, 0.2], [13.2, 12.6], [-14.4, -6]]) { b.cyl(0xeac15a, x, 0.6, z, 0.6, 1.2, 1, 14, 0, 0, Math.PI / 2); b.ring(0xc89830, x - 0.3, 0.6, z, 0.6, 0.06, 0, Math.PI / 2); }
    for (let i = 0; i < 16; i++) { const x = (i % 2 ? 1 : -1) * (13.2 + rnd(i) * 1.6); const z = -4 + rnd(i + 1) * 18; b.itemAt('pumpkin', x, 0, z, 1.2 + rnd(i + 2)); }
    // scarecrow
    const x = -13.2; const z = 6; b.cyl(0x8a5a2a, x, 1, z, 0.07, 2, 1, 6); b.box(0x8a5a2a, x, 1.5, z, 1.5, 0.08, 0.08); b.cyl(0x6aa0d8, x, 1.4, z, 0.35, 0.7, 0.75, 8); b.ball(0xf4d8a0, x, 2.05, z, 0.28); b.cone(0xd8b04a, x, 2.42, z, 0.5, 0.36, 10);
  },
  spring(b, glow, ctx) {
    hillRow(b, 0x6ab858, -30, 7);
    ringPlaces(30, 2, (x, z, i) => roundTree(b, x, z, 0.8 + rnd(i) * 0.5, [0xffb0c8, 0xff90b8, 0xffd8e4, 0x68b848][i % 4], 0x8a5a48));
    for (let i = 0; i < 220; i++) { const x = (i % 2 ? 1 : -1) * (13 + rnd(i) * 7); const z = -8 + rnd(i + 1) * 24; b.cyl(0x3a8a3a, x, 0.17, z, 0.025, 0.34, 1, 5); b.ball([0xff5a8a, 0xffd23a, 0xffffff, 0xb878ff, 0xff8a4a][i % 5], x, 0.4, z, 0.13, 0.7, 1, 8); }
    // greenhouse
    for (let k = 0; k < 5; k++) { b.ring(0xffffff, -13 + k * 1.1, 0, -13, 2.2, 0.035, 0, Math.PI / 2, 0, Math.PI); }
    b.box(0xbfe8f0, -10.8, 0.7, -13, 4.5, 1.4, 4); b.box(0xffffff, -10.8, 2.22, -13, 4.6, 0.08, 0.1);
    for (let i = 0; i < 4; i++) house(b, glow, -2 + i * 6, -16 - (i % 2), 0xfff0f4, [0xe86a90, 0x68b8e0][i % 2], 0.85);
    // butterflies
    const colors = [0xff8ac0, 0xffd23a, 0x8ac0ff, 0xc890ff];
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      const wings = [-1, 1].map((s) => { const w = new Bag().ball(colors[i % 4], s * 0.14, 0, 0, 0.16, 0.08, 0.8, 8).mesh(GLOW, { cast: false }); g.add(w); return w; });
      ctx.spin(g, (t) => { g.position.set(Math.sin(t * 0.3 + i * 2) * 10, 1.6 + Math.sin(t * 2 + i) * 0.5, 4 + Math.cos(t * 0.42 + i) * 8); g.rotation.y = t * 0.6 + i; wings[0].rotation.z = Math.sin(t * 16) * 0.9; wings[1].rotation.z = -wings[0].rotation.z; });
    }
  },
  wheat(b, glow, ctx) {
    hillRow(b, 0xd8b040, -32, 7);
    for (let i = 0; i < 900; i++) { const side = i % 3; const x = side === 0 ? -13.6 - rnd(i) * 9 : side === 1 ? 13.6 + rnd(i) * 9 : -22 + rnd(i) * 44; const z = side === 2 ? 15 + rnd(i + 1) * 9 : -7 + rnd(i + 1) * 24; b.cone(i % 3 ? 0xeac048 : 0xd8a838, x, 0.45, z, 0.12, 0.9, 4); }
    for (const [x, z, s] of [[-13, -13, 1.15], [13.5, -15, 0.9]]) {
      b.cyl(0xfff0d4, x, 3 * s, z, 2 * s, 6 * s, 0.6, 12); b.cone(0x3a78b8, x, 7 * s, z, 1.7 * s, 2 * s, 12); b.box(0x8a5230, x, 0.9 * s, z + 1.85 * s, 0.9 * s, 1.8 * s, 0.3);
      const hub = new Bag();
      for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; hub.box(0x9a6a3a, Math.cos(a) * 2, Math.sin(a) * 2, 0, 4, 0.12, 0.1, 0, 0, a); hub.box(0xfffaf0, Math.cos(a) * 2.5 - Math.sin(a) * 0.4, Math.sin(a) * 2.5 + Math.cos(a) * 0.4, 0, 2.8, 0.7, 0.05, 0, 0, a); }
      hub.ball(0x8a5230, 0, 0, 0.1, 0.35);
      const m = hub.mesh();
      m.position.set(x, 5.6 * s, z + 1.7 * s);
      m.scale.setScalar(s);
      ctx.spin(m, (t) => { m.rotation.z = t * 0.6; });
    }
    for (let i = 0; i < 4; i++) house(b, glow, -5 + i * 4.6, -17, 0xfff4dc, 0xc8602a, 0.75);
    ringPlaces(9, 3, (x, z) => roundTree(b, x * 1.35, z, 1, 0x6aa838));
    for (const [x, z] of [[-13.5, 2], [13.6, 7], [13.4, -3], [-13.8, 12]]) { b.cyl(0xeac15a, x, 0.65, z, 0.65, 1.3, 1, 14, 0, 0, Math.PI / 2); }
  },
  beach(b, glow, ctx) {
    // the sea behind the street
    const sea = new Bag().box(0x18a8d8, 0, -0.04, -30, 120, 0.1, 34).box(0x48d0e8, 0, -0.01, -14.6, 120, 0.06, 3).mesh(LIT, { cast: false, receive: true });
    ctx.root.add(sea);
    for (let k = 0; k < 3; k++) { const w = new Bag(); for (let i = 0; i < 22; i++) w.ball(0xffffff, -40 + i * 3.8 + k, 0.03, 0, 1.2, 0.05, 0.2, 8); const m = w.mesh(GLOW, { cast: false }); ctx.spin(m, (t) => { m.position.z = -13.4 - k * 3.4 + Math.sin(t * 1.2 + k * 2) * 0.6; m.position.x = Math.sin(t * 0.5 + k) * 1.2; }); }
    for (let i = 0; i < 20; i++) { const x = (i % 2 ? 1 : -1) * (13.6 + rnd(i) * 6); const z = -9 + rnd(i + 1) * 26; for (let k = 0; k < 5; k++) b.cyl(k % 2 ? 0x9a6a38 : 0x8a5a30, x + k * k * 0.03, 0.35 + k * 0.6, z, 0.18 - k * 0.012, 0.62, 0.85, 8); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; b.ball(k % 2 ? 0x2f9a48 : 0x3ab058, x + 0.75 + Math.cos(a) * 0.95, 3.3, z - Math.sin(a) * 0.95, 1.1, 0.09, 0.26, 10, a); } b.ball(0x7a5028, x + 0.7, 3.1, z + 0.2, 0.18); }
    for (const [x, z, c] of [[-13.4, -2, 0xe8483a], [13.6, 3, 0x18a8c8], [-14, 12, 0xffc23a], [14, -6, 0xff6a98]]) { b.cyl(0xffffff, x, 1.2, z, 0.06, 2.4, 1, 6); for (let k = 0; k < 8; k++) b.add(new THREE.CylinderGeometry(0.02, 1.7, 0.7, 3, 1, true, (k * Math.PI) / 4, Math.PI / 4), k % 2 ? c : 0xffffff, x, 2.5, z); b.box(c, x + 1.6, 0.06, z + 0.4, 0.9, 0.08, 2, 0.3); }
    for (let i = 0; i < 24; i++) b.ball([0xffb0a0, 0xffffff, 0xffd8a8][i % 3], -12 + rnd(i) * 24, 0.04, 14 + rnd(i + 1) * 3, 0.15, 0.4, 0.8, 8);
    // boats and a lighthouse
    for (let i = 0; i < 3; i++) { const g = new Bag().box([0xe8483a, 0x2a7ab8, 0xffc23a][i], 0, 0.4, 0, 3, 0.7, 1.2).cyl(0x8a5a30, 0, 2, 0, 0.07, 3, 1, 6).cone(0xfffaf0, 0.75, 2.2, 0, 0.8, 2.6, 3).mesh(); ctx.spin(g, (t) => { g.position.set(-22 + ((i * 17 + t * (0.5 + i * 0.2)) % 46), 0.05 + Math.sin(t * 1.6 + i) * 0.12, -18 - i * 5); g.rotation.z = Math.sin(t * 1.3 + i) * 0.05; }); }
    for (let i = 0; i < 5; i++) b.cyl(i % 2 ? 0xe8483a : 0xffffff, 17, 0.9 + i * 1.5, -17, 1.4 - i * 0.16, 1.5, 0.9, 12);
    glow.ball(0xfff0a0, 17, 8.6, -17, 0.75); b.cone(0x404858, 17, 9.6, -17, 1, 0.9, 10);
  },
  snow(b, glow, ctx) {
    hillRow(b, 0xe8f0ff, -31, 8, -1, 8);
    ringPlaces(36, 4, (x, z, i) => pine(b, x, z, 0.9 + rnd(i) * 0.7, true));
    for (let i = 0; i < 5; i++) { house(b, glow, -17 + i * 8.5, -15 - (i % 2) * 2, [0xc89060, 0xa86a48, 0xd8a878][i % 3], 0x8a3030, 0.95, true); b.cone(0xffffff, -17 + i * 8.5, 3.85, -15 - (i % 2) * 2, 1.75, 0.95, 4, 0, Math.PI / 4); }
    for (const [x, z] of [[-13.4, 3], [13.4, 8], [-13.6, -5], [13.8, -2.6]]) { b.ball(0xffffff, x, 0.6, z, 0.7); b.ball(0xffffff, x, 1.55, z, 0.48); b.ball(0xffffff, x, 2.25, z, 0.33); b.cone(0xff8a1a, x, 2.25, z + 0.45, 0.09, 0.4, 6, Math.PI / 2); for (const s of [-1, 1]) b.ball(0x20202a, x + s * 0.12, 2.36, z + 0.28, 0.05); b.ring(0xd83a3a, x, 1.9, z, 0.36, 0.28); b.cyl(0x30303c, x, 2.7, z, 0.24, 0.35, 1, 10); b.cyl(0x30303c, x, 2.53, z, 0.38, 0.06, 1, 10); }
    for (let i = 0; i < 6; i++) lampPost(b, glow, -11 + i * 4.4, -11.9);
    for (let i = 0; i < 40; i++) b.ball(0xffffff, (i % 2 ? 1 : -1) * (12.8 + rnd(i) * 2), 0, -8 + rnd(i + 1) * 24, 0.5 + rnd(i + 2) * 0.6, 0.4, 1, 8);
  },
  cafe(b, glow, ctx) {
    for (let i = 0; i < 40; i++) { const side = i % 2 ? 1 : -1; b.ball(i % 3 ? 0x3f8a44 : 0x4a9a4c, side * 13.4, 0.6, -8 + i * 0.62, 0.75, 0.95, 1, 8); if (i % 4 === 0) b.ball(0xff8ab0, side * 12.8, 1.1, -8 + i * 0.62, 0.17); }
    ringPlaces(22, 5, (x, z, i) => roundTree(b, x * 1.15, z, 0.9 + rnd(i) * 0.4, [0x3f9a48, 0x58b050, 0x2f8a58][i % 3]));
    house(b, glow, -12, -15, 0xfff6e4, 0x2a8a70, 1.2); house(b, glow, 11, -15.5, 0xffe8d0, 0xc85a6a, 1.2);
    // gazebo
    for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; b.cyl(0xffffff, Math.cos(a) * 2.4, 1.5, -15 + Math.sin(a) * 2.4, 0.12, 3, 1, 8); }
    b.cyl(0xe0d8c8, 0, 0.15, -15, 2.8, 0.3, 1, 18); b.cone(0x2a8a70, 0, 4, -15, 3.2, 2, 6); b.ball(0xffd23a, 0, 5.15, -15, 0.25);
    for (const x of [-11.5, -5.8, 5.8, 11.5]) { lampPost(b, glow, x, -11.7, 0x2a6a58); b.cyl(0xc8603a, x, 0.35, -11, 0.45, 0.7, 1.3, 10); b.ball(0x58b050, x, 0.9, -11, 0.5); b.ball(0xff5a8a, x + 0.2, 1.25, -10.9, 0.16); b.ball(0xffd23a, x - 0.22, 1.18, -10.8, 0.14); }
  },
  lantern(b, glow, ctx) {
    // a skyline of domes and towers with lit windows, and a crescent moon
    for (let i = 0; i < 13; i++) { const x = -30 + i * 5; const h = 3 + rnd(i) * 4; const z = -20 - rnd(i + 1) * 5; const c = [0x6a4a88, 0x584078, 0x7a5890][i % 3]; b.box(c, x, h / 2, z, 3.8, h, 2.5); if (i % 2) { b.ball(0x3a8a98, x, h, z, 1.4, 1.1); b.cone(0xffd23a, x, h + 1.9, z, 0.18, 0.9, 6); } else { b.cyl(c, x + 1, h + 1.3, z, 0.55, 2.6, 0.85, 8); b.ball(0xd8a830, x + 1, h + 2.8, z, 0.62, 1.2); } for (let k = 0; k < 6; k++) glow.box(0xffc860, x - 1.1 + (k % 3) * 1.1, 1 + Math.floor(k / 3) * 1.3, z + 1.28, 0.34, 0.55, 0.04); }
    const moon = new Bag(); for (let k = 0; k < 24; k++) { const a = -1.9 + (k / 23) * 3.8; moon.ball(0xfff4c0, Math.cos(a) * 2.6, Math.sin(a) * 2.6, 0, 0.18 + Math.cos(a / 1.25) * 0.62); } const m = moon.mesh(GLOW, { cast: false }); m.position.set(13, 12, -32); m.rotation.z = 0.5; ctx.root.add(m);
    // strings of lanterns over the street, high up
    const cols = [0xff6a4a, 0xffc23a, 0x48d8a8, 0x58a8ff, 0xd878ff];
    for (const x of [-12.5, 0, 12.5]) b.cyl(0x6a4030, x, 2.6, -11.6, 0.11, 5.2, 0.8, 8);
    for (let i = 0; i < 25; i++) { const x = -12 + i; const y = 4.9 - Math.sin(((i % 12) / 12) * Math.PI) * 0.8; fanous(b, glow, x, y, -11.6, cols[i % 5], 1); }
    // market stalls at the sides
    for (const [x, z, c] of [[-14, -4, 0xd8483a], [14, 1, 0x28a888], [-14, 8, 0xe8a030], [14, 11, 0x7a48c8]]) { b.box(0x8a5230, x, 0.55, z, 2.2, 1.1, 1.6); for (const s of [-1, 1]) b.cyl(0x6a4030, x + s, 1.6, z, 0.07, 1.6, 1, 6); for (let k = 0; k < 6; k++) b.box(k % 2 ? 0xfff0d0 : c, x - 1.1 + k * 0.44, 2.55, z + 0.2, 0.44, 0.1, 2.1, 0, 0.22); for (let k = 0; k < 7; k++) b.ball([0xffb020, 0xc0601e, 0xe8c070][k % 3], x - 0.8 + (k % 4) * 0.5, 1.25 + Math.floor(k / 4) * 0.25, z, 0.2); fanous(b, glow, x + 1.1, 2.1, z + 1, cols[(x > 0) ? 1 : 3], 1.2); }
    for (let i = 0; i < 10; i++) { const x = (i % 2 ? 1 : -1) * (13.5 + rnd(i) * 7); const z = -6 + rnd(i + 2) * 22; lampPost(b, glow, x, z); }
    ringPlaces(10, 6, (x, z) => { const s = 1 + rnd(x) * 0.4; for (let k = 0; k < 6; k++) b.cyl(0x8a5a38, x * 1.25, (0.35 + k * 0.6) * s, z, (0.2 - k * 0.012) * s, 0.62 * s, 0.85, 8); for (let k = 0; k < 7; k++) { const a = (k / 7) * 6.283; b.ball(0x2a7a58, x * 1.25 + Math.cos(a) * s, 3.7 * s, z - Math.sin(a) * s, 1.15 * s, 0.09, 0.25, 8, a); } });
  },
  forest(b, glow, ctx) {
    ringPlaces(44, 7, (x, z, i) => (i % 3 === 0 ? pine(b, x, z, 1.3 + rnd(i) * 0.7, false) : roundTree(b, x, z, 1.15 + rnd(i) * 0.8, [0x2f7a38, 0x48983c, 0x236838, 0x5aa848][i % 4], 0x6a4430)));
    for (let i = 0; i < 20; i++) pine(b, -24 + i * 2.5, -15 - rnd(i) * 7, 1.6 + rnd(i + 1), false);
    for (let i = 0; i < 22; i++) { const x = (i % 2 ? 1 : -1) * (13 + rnd(i) * 3); const z = -8 + rnd(i + 3) * 25; const s = 0.5 + rnd(i + 4) * 0.9; b.cyl(0xfff0dc, x, 0.4 * s, z, 0.16 * s, 0.8 * s, 0.8, 8); b.ball([0xe8483a, 0xf2903a, 0xd86ac8][i % 3], x, 0.82 * s, z, 0.55 * s, 0.6); for (let k = 0; k < 4; k++) b.ball(0xffffff, x + Math.cos(k * 1.6) * 0.3 * s, 1.08 * s, z + Math.sin(k * 1.6) * 0.3 * s, 0.085 * s); }
    // a hollow tree house and a little pond
    b.cyl(0x7a5034, -12, 2.6, -13.5, 2, 5.2, 0.8, 12); b.ball(0x3a8838, -12, 7, -13.5, 3.6, 0.75); b.ball(0x48983c, -10, 6, -12.5, 1.8, 0.8); glow.cyl(0xffd878, -11.4, 3.3, -11.55, 0.48, 0.15, 1, 14, Math.PI / 2); b.box(0x4a2c18, -12, 0.9, -11.6, 1.1, 1.8, 0.2);
    b.cyl(0x3aa8c8, 13.5, 0.05, -10.5, 3, 0.06, 1, 22); for (let i = 0; i < 5; i++) b.cyl(0x3a9a4a, 12.4 + rnd(i) * 2.4, 0.11, -11.4 + rnd(i + 1) * 2, 0.45, 0.03, 1, 10);
    for (const [x, z] of [[-13.4, 12], [13.6, 4], [-13.8, -2]]) { b.cyl(0x8a5a30, x, 0.4, z, 0.4, 2.2, 1, 12, 0, 0, Math.PI / 2); for (const s of [-1, 1]) b.cyl(0xe8c088, x + s * 1.11, 0.4, z, 0.32, 0.03, 1, 12, 0, 0, Math.PI / 2); }
  },
  rain(b, glow, ctx) {
    // a street of tall friendly buildings
    for (let i = 0; i < 9; i++) { const x = -24 + i * 6; const h = 4.5 + (i % 3) * 1.4; const c = [0xe8a878, 0x88b0c8, 0xd88890, 0xc8c088][i % 4]; b.box(c, x, h / 2, -16, 5.4, h, 3); b.box(0x4a4a60, x, h + 0.15, -16, 5.7, 0.3, 3.3); for (let r = 0; r < Math.floor(h / 1.5) - 1; r++) for (const dx of [-1.5, 0, 1.5]) { b.box(0xfffaf0, x + dx, 2.6 + r * 1.4, -14.49, 0.95, 0.95, 0.04); (rnd(i * 7 + r * 3 + dx) > 0.35 ? glow : b).box(0xffd870, x + dx, 2.6 + r * 1.4, -14.45, 0.75, 0.75, 0.04); } for (let k = 0; k < 7; k++) b.box(k % 2 ? 0xffffff : [0xd8483a, 0x28a888, 0x3a78c8][i % 3], x - 2.4 + k * 0.8, 1.75, -14.1, 0.8, 0.1, 1, 0, 0.35); }
    for (let i = 0; i < 8; i++) { lampPost(b, glow, i % 2 ? 13.2 : -13.2, -8 + i * 3.2); }
    for (let i = 0; i < 26; i++) { const x = -13 + rnd(i) * 26; const z = -10.4 + rnd(i + 1) * 26; if (Math.abs(x) < 10 && z > -5 && z < 13) continue; b.cyl(0x90b0d8, x, 0.03, z, 0.5 + rnd(i + 2) * 0.9, 0.02, 1, 16); }
    for (const [x, z, c] of [[-14, 5, 0xe8483a], [14.2, 8, 0xffc23a], [-14.5, 11, 0x3a78c8], [14, -4, 0x28a888]]) { b.cyl(0x404858, x, 1, z, 0.04, 2, 1, 6); b.ball(c, x, 2, z, 1.1, 0.45, 1, 12); }
    ringPlaces(14, 8, (x, z, i) => roundTree(b, x * 1.3, z, 0.9, 0x3a7a58));
  },
  candy(b, glow, ctx) {
    hillRow(b, 0xffb0d0, -30, 7);
    hillRow(b, 0xc8b0ff, -38, 6, 0, 9);
    ringPlaces(26, 9, (x, z, i) => {
      const s = 0.9 + rnd(i) * 0.7; const c = [0xff5aa0, 0x58c8f0, 0xffb830, 0x9a6aff, 0x48d890][i % 5];
      b.cyl(0xffffff, x, 1.2 * s, z, 0.13 * s, 2.4 * s, 1, 8);
      if (i % 3 === 0) { b.ball(c, x, 2.9 * s, z, 0.95 * s); b.ring(0xffffff, x, 2.9 * s, z, 0.96 * s, 0.09, 1.1); } else { b.cyl(c, x, 2.9 * s, z, 1.05 * s, 0.3, 1, 20, Math.PI / 2); for (const r of [0.75, 0.4]) b.ring(0xffffff, x, 2.9 * s, z + 0.17, r * s, 0.12, 0); }
    });
    for (let i = 0; i < 18; i++) { const x = (i % 2 ? 1 : -1) * 13.1; const z = -8 + i * 1.35; for (let k = 0; k < 5; k++) b.cyl(k % 2 ? 0xffffff : 0xe8384a, x, 0.15 + k * 0.28, z, 0.13, 0.28, 1, 8); b.ring(0xe8384a, x - Math.sign(x) * 0.22, 1.5, z, 0.22, 0.5, 0, 0, 0, Math.PI); }
    // the factory with pipes
    for (const [x, c] of [[-12, 0xffd8ec], [10, 0xd8e8ff]]) { b.box(c, x, 2.4, -15.5, 7, 4.8, 3); for (let k = 0; k < 3; k++) { b.cyl(0x9a58e0, x - 2.2 + k * 2.2, 5.8, -15.5, 0.45, 2, 0.85, 10); b.ring(0xffffff, x - 2.2 + k * 2.2, 6.8, -15.5, 0.45, 0.25); } for (const dx of [-2, 0, 2]) glow.cyl(0xffe890, x + dx, 2.6, -13.96, 0.6, 0.08, 1, 16, Math.PI / 2); }
    for (const [x, z] of [[-14.5, 2], [14.6, 9]]) { b.ring(0xe8b060, x, 1.6, z, 1.3, 0.42, 0, 0.5); b.ring(0xff6ab0, x, 1.6, z + 0.12, 1.3, 0.36, 0, 0.5); }
    for (let i = 0; i < 30; i++) b.ball([0xff5aa0, 0x58c8f0, 0xffb830, 0x9a6aff][i % 4], (i % 2 ? 1 : -1) * (13.6 + rnd(i) * 4), 0.25, -6 + rnd(i + 1) * 22, 0.3 + rnd(i + 2) * 0.25, 0.8);
  },
  sky(b, glow, ctx) {
    // clouds under and around the island
    const puffs = (seed, y, r0, r1, n, sc) => { for (let i = 0; i < n; i++) { const a = rnd(seed + i) * 6.283; const r = r0 + rnd(seed + i * 2) * (r1 - r0); const x = Math.cos(a) * r; const z = 3 + Math.sin(a) * r * 0.85; const s = sc * (0.7 + rnd(seed + i * 3) * 0.8); b.ball(0xffffff, x, y, z, s, 0.6); b.ball(0xf0f6ff, x + s, y - 0.2, z + 0.4, s * 0.7, 0.6); b.ball(0xffffff, x - s * 0.8, y - 0.3, z - 0.3, s * 0.65, 0.6); } };
    puffs(10, -6, 14, 40, 60, 3.4);
    puffs(50, -2.6, 22, 30, 16, 1.8);
    // the rainbow
    [0xff5a6a, 0xffa040, 0xffe050, 0x60d868, 0x48a8f8, 0x9a70f0].forEach((c, k) => b.add(new THREE.TorusGeometry(19 - k * 0.65, 0.34, 5, 48, Math.PI), c, 0, -1, -27));
    for (const [x, z, c] of [[-16, -12, 0xff6a6a], [16, -15, 0xffc23a], [-19, 6, 0x6ac8ff], [19, 2, 0xb88aff]]) { const g = new Bag().ball(c, 0, 0, 0, 1.6, 1.15, 1, 16).ring(0xffffff, 0, 0, 0, 1.6, 0.06).box(0x9a6a3a, 0, -2.5, 0, 0.9, 0.7, 0.9).cyl(0x6a4a2a, -0.35, -1.8, 0, 0.025, 1, 1, 4).cyl(0x6a4a2a, 0.35, -1.8, 0, 0.025, 1, 1, 4).mesh(); ctx.spin(g, (t) => g.position.set(x + Math.sin(t * 0.2 + x) * 1.5, 5 + Math.sin(t * 0.7 + z) * 0.8, z)); }
    for (let i = 0; i < 14; i++) roundTree(b, (i % 2 ? 1 : -1) * (13 + rnd(i) * 1.4), -8 + i * 1.6, 0.55 + rnd(i + 1) * 0.3, [0xa8e890, 0xffc0dc, 0xc8b8ff][i % 3], 0xd8b890);
    house(b, glow, -9, -13.8, 0xfdfaff, 0x4a88e8, 1); house(b, glow, 9.5, -13.8, 0xfff4e0, 0xd878c0, 1);
  },
  space(b, glow, ctx) {
    const ringPlanet = (x, y, z, r, c, rc) => { glow.ball(c, x, y, z, r, 1, 1, 24); glow.ring(rc, x, y, z, r * 1.7, 0.07, 1.9, 0.35); };
    ringPlanet(-20, 11, -34, 3.6, 0x9a5ac8, 0xe8c878); glow.ball(0x3a8ae8, 19, 14, -36, 2.6, 1, 1, 20); glow.ball(0x58c878, 18.2, 14.8, -34, 0.9); glow.ball(0xe8784a, 6, 16, -40, 1.3);
    for (let i = 0; i < 60; i++) { const x = (i % 2 ? 1 : -1) * (13.6 + rnd(i) * 10); const z = -10 + rnd(i + 1) * 30; if (i % 3) b.ball(0x6a6494, x, 0, z, 0.35 + rnd(i + 2) * 0.9, 0.55, 1, 8); else { b.ring(0x726a9c, x, 0.06, z, 0.7 + rnd(i) * 0.9, 0.2); } }
    for (let i = 0; i < 16; i++) { const x = (i % 2 ? 1 : -1) * (12.9 + rnd(i) * 3); const z = -8 + rnd(i + 5) * 24; for (let k = 0; k < 3; k++) glow.cone([0x58f0e0, 0xd878ff, 0x78b8ff][i % 3], x + (k - 1) * 0.3, 0.5 + (k === 1 ? 0.3 : 0), z, 0.2, 1 + (k === 1 ? 0.7 : 0), 5, 0, 0, (1 - k) * 0.35); }
    // domes and a rocket
    for (const [x, z, s] of [[-12, -14, 1.3], [11, -14.5, 1.1], [0, -18, 1.7]]) { b.cyl(0xc8d0e8, x, 0.6 * s, z, 2.4 * s, 1.2 * s, 1, 20); b.ball(0x88d8f0, x, 1.2 * s, z, 2.2 * s, 0.8, 1, 20); for (let k = 0; k < 6; k++) glow.box(0xfff0a0, x + (k - 2.5) * 0.7 * s, 0.65 * s, z + 2.32 * s, 0.35 * s, 0.35 * s, 0.1); b.cyl(0x8a90b0, x, 3.4 * s, z, 0.05, 1.2 * s, 1, 6); glow.ball(0xff5a6a, x, 4.1 * s, z, 0.16 * s); }
    const rx = 15.5; const rz = -8; b.cyl(0xf4f6ff, rx, 3.2, rz, 1, 4.4, 0.9, 16); b.cone(0xe8485a, rx, 6.4, rz, 0.92, 2, 16); for (let k = 0; k < 3; k++) { const a = (k / 3) * 6.283 + 0.5; b.box(0xe8485a, rx + Math.cos(a) * 1.1, 1.4, rz + Math.sin(a) * 1.1, 0.8, 1.8, 0.2, -a); } glow.ball(0x68d8ff, rx, 3.9, rz + 0.92, 0.42, 1, 0.4);
    // a friendly saucer flying past
    const u = new Bag().ball(0xc8c8e8, 0, 0, 0, 1.6, 0.3, 1, 18).ball(0x88f0d0, 0, 0.35, 0, 0.75, 0.8).mesh();
    const lamps = new Bag(); for (let k = 0; k < 8; k++) lamps.ball(0xffe258, Math.cos(k * 0.785) * 1.35, -0.1, Math.sin(k * 0.785) * 1.35, 0.13); const lm = lamps.mesh(GLOW, { cast: false }); u.add(lm);
    ctx.spin(u, (t) => { u.position.set(Math.sin(t * 0.17) * 22, 7 + Math.sin(t * 1.3) * 0.5, -17); lm.rotation.y = t * 2; });
  },
};
