// «أم الثعلب» — the twelve places of Egypt the family walks through: colours, sky, landmarks, street dressing and
// the little things that float in the air. Everything is drawn from shapes in code.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const PLACES = [
  { key: 'field', icon: '🌾', card: ['#8ed05a', '#3d9438'], sky: ['#4aa8f0', '#cdeeff'], ground: ['#5aaa3a', '#4f9c34'], water: '#3a9ab0', road: '#3a3d46', air: 'butterflies', big: 'mill', side: ['palm', 'hut', 'sheaf', 'pigeonTower'], hang: null },
  { key: 'nile', icon: '⛵', card: ['#5ac8f0', '#2a6ab8'], sky: ['#3a98e8', '#d6f2ff'], ground: ['#62b84a', '#55a840'], water: '#2a86c0', road: '#44485a', air: 'gulls', big: 'cairoTower', side: ['palm', 'felucca', 'lamp', 'kiosk'], hang: 'flags' },
  { key: 'giza', icon: '🔺', card: ['#f4c860', '#c8862a'], sky: ['#5ab0f0', '#ffe9bc'], ground: ['#e8c47c', '#dfb76c'], water: '#3a9ab0', road: '#6a5a48', air: 'sand', big: 'pyramids', side: ['palm', 'camel', 'rocks', 'tent'], hang: null, desert: true },
  { key: 'khan', icon: '🏮', card: ['#9a5ac8', '#4a2a78'], sky: ['#141a48', '#6a4a90'], ground: ['#b8946a', '#ac875e'], water: '#24508a', road: '#343244', air: 'fireflies', big: 'mosque', side: ['stall', 'lanternPost', 'house', 'stall'], hang: 'lanterns', night: true },
  { key: 'alex', icon: '🌊', card: ['#4ad0c8', '#1a7a98'], sky: ['#48a8ec', '#e0f6ff'], ground: ['#ead9a6', '#e0cc94'], water: '#1f8ab8', road: '#454a58', air: 'gulls', big: 'citadel', side: ['umbrella', 'palm', 'fishBoat', 'lamp'], hang: 'flags', desert: true },
  { key: 'luxor', icon: '🏛️', card: ['#f09a50', '#a8502a'], sky: ['#f08a58', '#ffe0a0'], ground: ['#dcb472', '#d2a864'], water: '#3a8aa0', road: '#5a4c44', air: 'sand', big: 'temple', side: ['obelisk', 'column', 'ram', 'palm'], hang: null, desert: true },
  { key: 'aswan', icon: '🏠', card: ['#ff8ab0', '#c8486a'], sky: ['#3aa0e8', '#ffeccc'], ground: ['#e6bc76', '#dcb068'], water: '#1f7ab0', road: '#544a52', air: 'butterflies', big: 'nubian', side: ['nubianHouse', 'palm', 'felucca', 'pots'], hang: 'flags', desert: true },
  { key: 'fayoum', icon: '💧', card: ['#5ad8a0', '#1a8a68'], sky: ['#58b8f0', '#daf6e8'], ground: ['#74ac42', '#679e3a'], water: '#2f98a8', road: '#46463e', air: 'leaves', big: 'waterwheel', side: ['palm', 'wheel', 'pigeonTower', 'sheaf'], hang: null },
  { key: 'siwa', icon: '🌴', card: ['#d8b050', '#6a8a30'], sky: ['#f0a860', '#fff0c8'], ground: ['#d8b476', '#ceaa6a'], water: '#38b0b0', road: '#665644', air: 'sand', big: 'shali', side: ['palm', 'palm', 'mudHouse', 'pots'], hang: null, desert: true },
  { key: 'sinai', icon: '🏔️', card: ['#a8c8ff', '#4a6ab8'], sky: ['#7ab0e8', '#eef6ff'], ground: ['#f2f6fa', '#e4ecf4'], water: '#5aa8c8', road: '#4a4e58', air: 'snow', big: 'mountains', side: ['pine', 'rocks', 'pine', 'tent'], hang: null },
  { key: 'sharm', icon: '🐠', card: ['#ff9a5a', '#1a8ac8'], sky: ['#2a9ae8', '#d8fbff'], ground: ['#f2dca2', '#e9d092'], water: '#14b0c0', road: '#4c5060', air: 'bubbles', big: 'resort', side: ['palm', 'umbrella', 'coral', 'fishBoat'], hang: 'flags', desert: true },
  { key: 'cairoNight', icon: '🌙', card: ['#3a5ac8', '#141a48'], sky: ['#070b28', '#31407e'], ground: ['#4a7a52', '#437048'], water: '#1c4a80', road: '#2a2c3a', air: 'fireflies', big: 'skyline', side: ['lanternPost', 'palm', 'house', 'kiosk'], hang: 'lights', night: true },
];
export const placeOf = (i) => PLACES[i % PLACES.length];

// ---- shapes ------------------------------------------------------------------------------------------------------------

const mats = new Map();
const lam = (c, glow = 0) => {
  const k = `${c}|${glow}`;
  if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: 0.82, emissive: glow ? c : 0x000000, emissiveIntensity: glow }));
  return mats.get(k);
};
const put = (g, geo, c, x, y, z, glow) => { const m = new THREE.Mesh(geo, lam(c, glow)); m.position.set(x, y, z); g.add(m); return m; };
const box = (g, c, x, y, z, w, h, d, glow) => put(g, new THREE.BoxGeometry(w, h, d), c, x, y, z, glow);
const soft = (g, c, x, y, z, w, h, d, r = 0.12, glow) => put(g, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), c, x, y, z, glow);
const cyl = (g, c, x, y, z, rt, rb, h, seg = 14, glow) => put(g, new THREE.CylinderGeometry(rt, rb, h, seg), c, x, y, z, glow);
const ball = (g, c, x, y, z, r, sy = 1, glow) => { const m = put(g, new THREE.SphereGeometry(r, 14, 10), c, x, y, z, glow); m.scale.y = sy; return m; };
const cone = (g, c, x, y, z, r, h, seg = 12, glow) => put(g, new THREE.ConeGeometry(r, h, seg), c, x, y, z, glow);
const dome = (g, c, x, y, z, r, sy = 1) => { const m = put(g, new THREE.SphereGeometry(r, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), c, x, y, z); m.scale.y = sy; return m; };
const group = (parent, x = 0, y = 0, z = 0, s = 1) => { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g); return g; };

// ---- the small things beside the road (about 2 to 3 units tall) ---------------------------------------------------------

const SIDE = {
  palm(g, n) {
    const lean = ((n % 3) - 1) * 0.09;
    let x = 0;
    for (let k = 0; k < 7; k++) { x += lean * k * 0.14; cyl(g, k % 2 ? 0x8a5a32 : 0x9a6a3c, x, 0.2 + k * 0.38, 0, 0.14 - k * 0.008, 0.17 - k * 0.008, 0.4, 9); }
    const top = group(g, x, 2.85, 0);
    for (let k = 0; k < 8; k++) {
      const leaf = group(top);
      leaf.rotation.y = (k / 8) * Math.PI * 2;
      const a = soft(leaf, k % 2 ? 0x3f9c3c : 0x57b446, 0.5, 0.06, 0, 1.0, 0.07, 0.34, 0.03); a.rotation.z = 0.18;
      const b = soft(leaf, k % 2 ? 0x2f8a34 : 0x46a63e, 1.2, -0.12, 0, 0.66, 0.06, 0.22, 0.03); b.rotation.z = -0.5;
    }
    for (let k = 0; k < 4; k++) ball(top, 0xb8641e, Math.cos(k * 1.6) * 0.2, -0.16, Math.sin(k * 1.6) * 0.2, 0.13, 1.2);
  },
  hut(g) {
    soft(g, 0xd8a868, 0, 0.6, 0, 1.6, 1.2, 1.3, 0.2);
    for (let k = 0; k < 3; k++) soft(g, k % 2 ? 0xc89840 : 0xe0b050, 0, 1.3 + k * 0.14, 0, 1.9 - k * 0.45, 0.18, 1.6 - k * 0.35, 0.08);
    box(g, 0x5a3418, 0, 0.42, 0.66, 0.42, 0.84, 0.04); for (const x of [-0.52, 0.52]) box(g, 0x2a7a9a, x, 0.72, 0.66, 0.3, 0.3, 0.04);
  },
  sheaf(g) {
    for (let j = 0; j < 3; j++) {
      const s = group(g, (j - 1) * 0.5, 0, (j % 2) * 0.4);
      cyl(s, 0xe8b838, 0, 0.36, 0, 0.1, 0.24, 0.72, 10); cyl(s, 0xb87a20, 0, 0.42, 0, 0.19, 0.19, 0.08, 10);
      for (let k = 0; k < 7; k++) { const a = (k / 7) * 6.283; const e = ball(s, 0xf8d050, Math.cos(a) * 0.14, 0.82, Math.sin(a) * 0.14, 0.07, 2); e.rotation.set(Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3); }
    }
  },
  pigeonTower(g) {
    cyl(g, 0xf0e6d0, 0, 0.9, 0, 0.42, 0.66, 1.8, 14); cone(g, 0xf0e6d0, 0, 2.2, 0, 0.46, 0.8, 14);
    for (let k = 0; k < 14; k++) { const a = k * 0.9; const y = 0.5 + (k % 4) * 0.36; const r = 0.66 - y * 0.133; ball(g, 0x4a3020, Math.cos(a) * r, y, Math.sin(a) * r, 0.07); cyl(g, 0x9a6a3c, Math.cos(a) * (r + 0.12), y - 0.1, Math.sin(a) * (r + 0.12), 0.02, 0.02, 0.2, 6).rotation.z = Math.PI / 2; }
    for (let k = 0; k < 3; k++) { ball(g, 0xffffff, Math.cos(k * 2.2) * 0.5, 2.05 + k * 0.2, Math.sin(k * 2.2) * 0.5, 0.11, 0.8); }
  },
  felucca(g, n) {
    soft(g, [0x2a8ac8, 0xd8483a, 0x2a9a6a][n % 3], 0, 0.24, 0, 2.1, 0.4, 0.8, 0.2); soft(g, 0xf4ead8, 0, 0.48, 0, 1.8, 0.14, 0.66, 0.06);
    cyl(g, 0x7a4a28, 0.1, 1.7, 0, 0.05, 0.06, 2.5, 8);
    const sail = new THREE.Shape(); sail.moveTo(0, 0); sail.quadraticCurveTo(-0.55, 1.3, -0.1, 2.5); sail.lineTo(1.15, 0.15); sail.closePath();
    const m = put(g, new THREE.ExtrudeGeometry(sail, { depth: 0.04, bevelEnabled: false }), 0xfffaf0, 0.02, 0.66, 0); m.rotation.y = n % 2 ? 0.3 : -0.3;
  },
  lamp(g) { cyl(g, 0x2a3040, 0, 1.0, 0, 0.05, 0.08, 2, 8); for (const x of [-0.3, 0.3]) { box(g, 0x2a3040, x / 2, 1.95, 0, 0.34, 0.05, 0.05); ball(g, 0xfff0b0, x, 1.9, 0, 0.15, 1.2, 0.8); } },
  lanternPost(g, n) {
    cyl(g, 0x5a3a20, 0, 1.05, 0, 0.05, 0.08, 2.1, 8); box(g, 0x5a3a20, 0.25, 2.05, 0, 0.55, 0.07, 0.07);
    SIDE.fanoos(group(g, 0.45, 1.55, 0), n);
  },
  fanoos(g, n) {
    const c = [0xff5a4a, 0x40c8a0, 0x4a9aff, 0xffb830][n % 4];
    cone(g, 0xc8962a, 0, 0.34, 0, 0.19, 0.2, 8); cyl(g, c, 0, 0.1, 0, 0.16, 0.2, 0.3, 8, 0.85); cyl(g, 0xc8962a, 0, -0.09, 0, 0.21, 0.15, 0.09, 8); ball(g, 0xc8962a, 0, -0.18, 0, 0.05);
  },
  kiosk(g, n) {
    soft(g, 0xf4e0b0, 0, 0.55, 0, 1.3, 1.1, 1.0, 0.14);
    for (let k = 0; k < 5; k++) soft(g, k % 2 ? 0xffffff : [0xe8483a, 0x2a8ac8][n % 2], -0.56 + k * 0.28, 1.28, 0.28, 0.28, 0.14, 0.8, 0.06).rotation.x = 0.35;
    soft(g, 0x8a5a32, 0, 0.6, 0.54, 1.1, 0.12, 0.2, 0.04);
    for (let k = 0; k < 6; k++) ball(g, [0xff8a2a, 0xe8402a, 0x8ac83a][k % 3], -0.42 + k * 0.17, 0.74, 0.55, 0.09);
  },
  stall(g, n) {
    soft(g, 0x8a5a32, 0, 0.36, 0, 1.6, 0.72, 0.9, 0.1);
    for (const x of [-0.75, 0.75]) cyl(g, 0x5a3a20, x, 1.0, -0.36, 0.05, 0.05, 1.4, 6);
    const c = [0xd83a5a, 0x7a4ac8, 0x1a9a8a][n % 3];
    for (let k = 0; k < 6; k++) soft(g, k % 2 ? 0xffd860 : c, -0.73 + k * 0.29, 1.72, -0.05, 0.3, 0.12, 0.9, 0.05).rotation.x = 0.3;
    for (let k = 0; k < 5; k++) { const x = -0.6 + k * 0.3; if (k % 2) SIDE.fanoos(group(g, x, 0.92, 0.2, 0.7), k + n); else { cyl(g, [0xd8a82a, 0x2a8ac8, 0xc8502a][k % 3], x, 0.86, 0.2, 0.07, 0.11, 0.26, 10); ball(g, 0xd8a82a, x, 1.02, 0.2, 0.06); } }
  },
  house(g, n) {
    const c = [0xe8b878, 0xf0c8a0, 0xd8c0a0][n % 3];
    soft(g, c, 0, 1.15, 0, 1.5, 2.3, 1.1, 0.08); soft(g, 0x9a6a42, 0, 2.36, 0, 1.66, 0.16, 1.26, 0.05);
    for (const y of [0.9, 1.75]) for (const x of [-0.38, 0.38]) { soft(g, 0x6a3a20, x, y, 0.56, 0.42, 0.52, 0.08, 0.05); box(g, (n + x + y > 0) ? 0xffe08a : 0x4a6a8a, x, y, 0.61, 0.26, 0.36, 0.02, 0.7); }
    box(g, 0x5a3418, 0, 0.3, 0.57, 0.34, 0.6, 0.04);
  },
  camel(g) {
    const tan = 0xd8a25c, dark = 0x8a5a32;
    soft(g, tan, 0, 1.05, 0, 1.3, 0.6, 0.56, 0.28); ball(g, tan, -0.08, 1.4, 0, 0.36, 1.1);
    for (const x of [-0.45, 0.45]) for (const z of [-0.18, 0.18]) { cyl(g, tan, x, 0.45, z, 0.08, 0.06, 0.9, 8); ball(g, dark, x, 0.06, z, 0.09, 0.7); }
    const neck = cyl(g, tan, 0.75, 1.45, 0, 0.11, 0.17, 0.85, 10); neck.rotation.z = -0.6;
    soft(g, tan, 1.1, 1.87, 0, 0.45, 0.24, 0.26, 0.12);
    for (const z of [-0.09, 0.09]) { cone(g, tan, 0.95, 2.05, z, 0.05, 0.14, 6); ball(g, 0x241810, 1.2, 1.93, z * 1.55, 0.035); }
    soft(g, 0xc8303a, -0.08, 1.36, 0, 0.62, 0.34, 0.6, 0.14); for (let k = 0; k < 4; k++) ball(g, 0xffd23a, -0.3 + k * 0.15, 1.17, 0.31, 0.04);
  },
  rocks(g, n) { for (let k = 0; k < 4; k++) { const m = put(g, new THREE.DodecahedronGeometry(0.28 + ((n + k) % 3) * 0.14), k % 2 ? 0xb08a62 : 0xc8a074, (k - 1.5) * 0.36, 0.2, (k % 2) * 0.36); m.rotation.set(k, n, k * 2); } },
  tent(g, n) { const c = [0xc8483a, 0x2a7ab8, 0x3a9a5a][n % 3]; cone(g, c, 0, 0.8, 0, 1.0, 1.6, 6); cone(g, 0xf4e0b0, 0, 1.3, 0, 0.42, 0.62, 6).scale.set(1.04, 1, 1.04); cyl(g, 0x5a3a20, 0, 1.75, 0, 0.03, 0.03, 0.5, 6); box(g, 0xffd23a, 0.18, 1.9, 0, 0.34, 0.2, 0.03, 0.3); box(g, 0x3a2010, 0, 0.35, 0.86, 0.36, 0.7, 0.04); },
  umbrella(g, n) {
    cyl(g, 0xf0f0f0, 0, 0.8, 0, 0.035, 0.035, 1.6, 6);
    const c = [0xe8483a, 0x2a8ac8, 0xffa020, 0x8a4ac8][n % 4];
    for (let k = 0; k < 8; k++) put(g, new THREE.ConeGeometry(0.95, 0.42, 4, 1, true, (k / 8) * 6.283, 6.283 / 8), k % 2 ? 0xffffff : c, 0, 1.68, 0).material.side = THREE.DoubleSide;
    ball(g, c, 0, 1.94, 0, 0.08);
    soft(g, c, 0.7, 0.16, 0.4, 0.5, 0.12, 0.95, 0.05); ball(g, 0xffd23a, -0.7, 0.2, 0.5, 0.2);
  },
  fishBoat(g, n) { const c = [0x1a6ab8, 0xd8582a, 0x2a9a8a][n % 3]; soft(g, c, 0, 0.3, 0, 1.8, 0.5, 0.8, 0.24); soft(g, 0xffffff, 0, 0.58, 0, 1.84, 0.1, 0.84, 0.04); soft(g, 0xf4e0b0, -0.25, 0.86, 0, 0.7, 0.46, 0.6, 0.1); box(g, 0x3a5a7a, -0.25, 0.9, 0.31, 0.4, 0.2, 0.02); cyl(g, 0x7a4a28, 0.45, 1.15, 0, 0.03, 0.03, 1.1, 6); box(g, c, 0.66, 1.55, 0, 0.42, 0.24, 0.03); },
  obelisk(g) { soft(g, 0xa8885a, 0, 0.14, 0, 0.9, 0.28, 0.9, 0.05); const s = cyl(g, 0xd8a868, 0, 1.6, 0, 0.19, 0.3, 2.7, 4); s.rotation.y = Math.PI / 4; const t = cone(g, 0xffd23a, 0, 3.16, 0, 0.2, 0.42, 4, 0.35); t.rotation.y = Math.PI / 4; for (let k = 0; k < 6; k++) box(g, 0x8a5a32, 0, 0.7 + k * 0.36, 0.22 - k * 0.011, 0.14 + (k % 2) * 0.06, 0.1, 0.02); },
  column(g) {
    soft(g, 0xc8a070, 0, 0.12, 0, 0.8, 0.24, 0.8, 0.05); cyl(g, 0xe0b878, 0, 1.3, 0, 0.26, 0.32, 2.2, 14);
    for (const [y, c] of [[0.6, 0x2a7ab8], [0.78, 0xc8483a], [1.9, 0x2a9a6a], [2.08, 0xffc030]]) cyl(g, c, 0, y, 0, 0.31, 0.31, 0.1, 14);
    cyl(g, 0xf0d090, 0, 2.66, 0, 0.5, 0.26, 0.5, 14); soft(g, 0xc8a070, 0, 3.0, 0, 0.9, 0.18, 0.9, 0.04);
  },
  ram(g) { soft(g, 0xb89868, 0, 0.2, 0, 1.5, 0.4, 0.7, 0.05); soft(g, 0xe0bc84, -0.1, 0.62, 0, 1.0, 0.44, 0.46, 0.2); ball(g, 0xe0bc84, 0.45, 1.02, 0, 0.27); for (const z of [-0.24, 0.24]) { const h = put(g, new THREE.TorusGeometry(0.15, 0.055, 8, 14, 4.6), 0xc89a50, 0.4, 1.06, z); h.rotation.z = 0.5; ball(g, 0x3a2810, 0.68, 1.08, z * 0.5, 0.035); soft(g, 0xe0bc84, 0.5, 0.46, z * 0.7, 0.5, 0.14, 0.14, 0.05); } },
  nubianHouse(g, n) {
    const c = [0x3aa8e0, 0xffc030, 0xff7a9a, 0x3ac890][n % 4];
    soft(g, c, 0, 0.7, 0, 1.7, 1.4, 1.1, 0.14); dome(g, 0xfff4e0, -0.4, 1.4, 0, 0.45); dome(g, c, 0.42, 1.4, 0, 0.42);
    soft(g, 0xfff4e0, 0, 0.5, 0.56, 0.5, 1.0, 0.06, 0.2); box(g, 0x2a5a8a, 0, 0.42, 0.6, 0.3, 0.84, 0.02);
    for (const x of [-0.56, 0.56]) { soft(g, 0xfff4e0, x, 0.86, 0.56, 0.34, 0.34, 0.05, 0.08); box(g, 0x8a3a2a, x, 0.86, 0.59, 0.2, 0.2, 0.02); }
    for (let k = 0; k < 9; k++) cone(g, k % 2 ? 0xfff4e0 : 0xd8483a, -0.72 + k * 0.18, 1.24, 0.57, 0.07, 0.14, 3).rotation.x = Math.PI;
  },
  pots(g) { for (let k = 0; k < 3; k++) { const s = [1, 0.75, 0.58][k]; const p = group(g, [-0.36, 0.22, 0.55][k], 0, [0, 0.2, -0.2][k], s); ball(p, [0xc8683a, 0xa85030, 0xd88048][k], 0, 0.36, 0, 0.36, 1.05); cyl(p, [0xc8683a, 0xa85030, 0xd88048][k], 0, 0.76, 0, 0.18, 0.13, 0.18, 12); cyl(p, 0xf4e0b0, 0, 0.42, 0, 0.365, 0.365, 0.07, 14); } },
  wheel(g) {
    const w = group(g, 0, 1.0, 0);
    for (const z of [-0.18, 0.18]) put(w, new THREE.TorusGeometry(0.9, 0.07, 8, 28), 0x8a5a32, 0, 0, z);
    for (let k = 0; k < 10; k++) { const a = (k / 10) * 6.283; const s = box(w, 0x7a4a28, Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0, 0.9, 0.07, 0.07); s.rotation.z = a; box(w, 0xa87440, Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0, 0.18, 0.18, 0.36).rotation.z = a; }
    cyl(w, 0x4a2a18, 0, 0, 0, 0.13, 0.13, 0.55, 10).rotation.x = Math.PI / 2;
    w.userData.dynamic = true; w.userData.spin = 0.7;
    soft(g, 0x9a9488, 0, 0.14, 0, 2.2, 0.28, 0.9, 0.06); soft(g, 0x4ac0d0, 0, 0.3, 0.1, 1.9, 0.06, 0.6, 0.02);
  },
  mudHouse(g, n) { const c = n % 2 ? 0xc89058 : 0xd8a468; soft(g, c, 0, 0.55, 0, 1.4, 1.1, 1.0, 0.18); soft(g, c, 0.3, 1.35, 0, 0.7, 0.62, 0.8, 0.14); for (const x of [-0.4, 0.1, 0.45]) box(g, 0x4a2a14, x, 0.6 + (x > 0.3 ? 0.78 : 0), x > 0.3 ? 0.41 : 0.51, 0.22, 0.3, 0.02); for (let k = 0; k < 6; k++) cyl(g, 0x7a4a28, -0.55 + k * 0.22, 1.06, 0.52, 0.04, 0.04, 0.16, 6).rotation.x = Math.PI / 2; },
  pine(g) { cyl(g, 0x6a4426, 0, 0.3, 0, 0.1, 0.14, 0.6, 8); for (let k = 0; k < 3; k++) { cone(g, 0x2a6a4a, 0, 0.8 + k * 0.45, 0, 0.72 - k * 0.17, 0.78, 10); cone(g, 0xf4f8ff, 0, 1.03 + k * 0.45, 0, 0.46 - k * 0.12, 0.34, 10); } },
  coral(g, n) { for (let k = 0; k < 5; k++) { const c = [0xff6a8a, 0xff9a3a, 0xb86ae8][(n + k) % 3]; const x = (k - 2) * 0.28; const s = cyl(g, c, x, 0.4, (k % 2) * 0.25, 0.07, 0.11, 0.6 + (k % 3) * 0.24, 8); s.rotation.z = (k - 2) * -0.12; ball(g, c, x * 1.2, 0.74 + (k % 3) * 0.2, (k % 2) * 0.25, 0.13); } ball(g, 0xf4b8a8, 0.3, 0.14, 0.5, 0.22, 0.6); },
};

// ---- the big landmark behind the den (seen in the fly-over at the start of a level) -------------------------------------

function pyramid(g, x, z, s, c = 0xe0b468) {
  const steps = 9;
  for (let k = 0; k < steps; k++) { const w = s * (1 - k / steps); box(g, k % 2 ? c : 0xd2a456, x, (k + 0.5) * s * 0.07, z, w, s * 0.07, w); }
  cone(g, 0xffd860, x, steps * s * 0.07 + s * 0.035, z, s * 0.08, s * 0.08, 4, 0.3).rotation.y = Math.PI / 4;
}
function minaret(g, x, z, h) {
  cyl(g, 0xf0dcb0, x, h * 0.3, z, 0.34, 0.42, h * 0.6, 10); cyl(g, 0xc8a070, x, h * 0.61, z, 0.56, 0.4, 0.22, 12);
  cyl(g, 0xf0dcb0, x, h * 0.76, z, 0.25, 0.3, h * 0.28, 10); cyl(g, 0xc8a070, x, h * 0.9, z, 0.4, 0.28, 0.16, 12);
  ball(g, 0x3a9a8a, x, h * 0.96, z, 0.3, 1.3); cyl(g, 0xffd23a, x, h * 1.04, z, 0.02, 0.02, 0.5, 6);
  for (const y of [0.45, 0.75]) box(g, 0xffe08a, x, h * y, z + 0.4, 0.14, 0.34, 0.04, 0.9);
}

const BIG = {
  mill(g) {
    SIDE.hut(group(g, -5, 0, 0, 1.8)); SIDE.pigeonTower(group(g, 4.6, 0, -0.5, 2)); SIDE.pigeonTower(group(g, 7, 0, 1, 1.4));
    for (let k = 0; k < 9; k++) SIDE.sheaf(group(g, -8 + k * 2, 0, 2.6, 1.1));
    for (let k = 0; k < 8; k++) SIDE.palm(group(g, -10.5 + k * 3, 0, -3, 1.6), k);
  },
  cairoTower(g) {
    box(g, 0x2a86c0, 0, 0.03, 1.5, 34, 0.06, 4);
    cyl(g, 0xe8d0a0, 0, 0.6, -2, 1.5, 1.8, 1.2, 16); cyl(g, 0xf0dcb0, 0, 4.4, -2, 0.62, 0.95, 6.6, 16);
    for (let k = 0; k < 16; k++) for (const dir of [1, -1]) { const a = (k / 16) * 6.283; const s = box(g, 0xc89a58, Math.cos(a) * 0.8, 4.4, -2 + Math.sin(a) * 0.8, 0.07, 6.7, 0.07); s.rotation.set(Math.sin(a) * -0.045 + Math.cos(a) * 0.14 * dir, 0, Math.cos(a) * 0.045 - Math.sin(a) * -0.14 * dir); }
    cyl(g, 0xc89a58, 0, 7.95, -2, 1.05, 0.66, 0.7, 16); cyl(g, 0x4a9ac8, 0, 8.45, -2, 1.0, 1.0, 0.34, 16); cone(g, 0xc89a58, 0, 8.95, -2, 1.05, 0.7, 16); cyl(g, 0x8a8a98, 0, 10, -2, 0.04, 0.08, 1.5, 6);
    for (const x of [-6.5, -4, 4.4, 7.2]) SIDE.felucca(group(g, x, 0, 1.5, 1.35), Math.round(x + 9));
    for (let k = 0; k < 7; k++) SIDE.house(group(g, -10 + k * 3.3 + (k > 2 ? 1 : 0), 0, -4, 1.3), k);
  },
  pyramids(g) {
    pyramid(g, -1.2, -3.4, 8.4); pyramid(g, 5.6, -2, 5.6); pyramid(g, -7.2, -1, 4.2);
    const s = group(g, 2.4, 0, 1.8, 1.1); // the sphinx
    soft(s, 0xd8ac64, 0, 0.55, 0, 2.6, 1.0, 1.1, 0.4); for (const z of [-0.36, 0.36]) soft(s, 0xd8ac64, 1.6, 0.22, z, 1.2, 0.36, 0.34, 0.14);
    soft(s, 0xe4bc78, 1.1, 1.55, 0, 0.62, 0.8, 0.66, 0.22); soft(s, 0xc89a48, 0.96, 1.62, 0, 0.5, 1.05, 1.1, 0.2);
    for (const z of [-0.15, 0.15]) ball(s, 0x3a2410, 1.42, 1.66, z, 0.06);
    for (const x of [-9, -5.4, 7.8]) SIDE.camel(group(g, x, 0, 2.4, 0.9));
  },
  mosque(g) {
    soft(g, 0xe8cc9a, 0, 1.6, -2, 8, 3.2, 2.6, 0.1); for (let k = 0; k < 17; k++) cone(g, 0xc8a070, -3.8 + k * 0.475, 3.36, -0.75, 0.16, 0.34, 4);
    cyl(g, 0xe8cc9a, 0, 3.6, -2, 1.7, 1.7, 0.8, 20); dome(g, 0x3a9a8a, 0, 4.0, -2, 1.75, 1.15); cyl(g, 0xffd23a, 0, 6.3, -2, 0.03, 0.03, 0.7, 6); ball(g, 0xffd23a, 0, 6.7, -2, 0.14);
    for (const x of [-2.7, 2.7]) dome(g, 0x3a9a8a, x, 3.2, -2, 0.8, 1.2);
    minaret(g, -5, -1.6, 8); minaret(g, 5, -1.6, 8);
    for (let k = -3; k <= 3; k++) { soft(g, 0x8a5a32, k * 1.1, 0.9, -0.66, 0.62, 1.5, 0.08, 0.3); box(g, 0xffd870, k * 1.1, 0.85, -0.6, 0.4, 1.1, 0.02, 0.9); }
    for (let k = 0; k < 4; k++) SIDE.house(group(g, (k < 2 ? -9.6 + k * 2 : 7.6 + (k - 2) * 2), 0, -1, 1.5), k);
  },
  citadel(g) {
    box(g, 0x1f8ab8, 0, 0.03, -1, 34, 0.06, 9);
    soft(g, 0xd8c090, 0, 0.6, -2.4, 9, 1.2, 4, 0.1); soft(g, 0xf0dcae, 0, 2.2, -2.4, 5.4, 2.2, 2.8, 0.1);
    for (const x of [-4.2, 4.2]) { cyl(g, 0xf0dcae, x, 2.2, -1.6, 1.0, 1.1, 2.4, 18); dome(g, 0xc8a878, x, 3.4, -1.6, 0.95, 0.6); }
    soft(g, 0xf0dcae, 0, 4.1, -2.4, 2.4, 1.8, 2, 0.1); dome(g, 0xc8a878, 0, 5.0, -2.4, 0.9); cyl(g, 0x6a6a70, 0, 6.3, -2.4, 0.03, 0.03, 1.3, 6); box(g, 0xd8382a, 0.36, 6.75, -2.4, 0.7, 0.38, 0.04);
    for (let k = -5; k <= 5; k++) box(g, 0x7a5a38, k * 0.82, 0.8, -0.38, 0.22, 0.42, 0.04);
    for (let k = -2; k <= 2; k++) box(g, 0x7a5a38, k * 1.0, 2.3, -0.98, 0.26, 0.6, 0.04);
    for (const x of [-9, -6.8, 6.8, 9]) SIDE.fishBoat(group(g, x, 0, 0.6, 1.2), Math.round(x + 10));
  },
  temple(g) {
    for (const s of [-1, 1]) {
      const wall = cyl(g, 0xe0b878, s * 4.6, 2.4, -2.4, 2.3, 2.9, 4.8, 4); wall.rotation.y = Math.PI / 4; wall.scale.z = 0.4;
      soft(g, 0xc89a58, s * 4.6, 4.9, -2.4, 3.6, 0.3, 1.4, 0.06);
      for (let k = 0; k < 4; k++) box(g, [0x2a7ab8, 0xc8483a, 0x2a9a6a, 0xd8a030][k], s * 4.6, 1.2 + k * 0.8, -1.5 + k * 0.06, 2.2 - k * 0.2, 0.18, 0.06);
      SIDE.obelisk(group(g, s * 2.5, 0, 0.4, 1.7));
      SIDE.statueKing(group(g, s * 6.2, 0, 0.2, 1.3));
    }
    for (let k = -2; k <= 2; k++) SIDE.column(group(g, k * 1.15, 0, -3, 1.5));
    soft(g, 0xc89a58, 0, 4.9, -3, 6, 0.36, 1.2, 0.06);
    ball(g, 0xffc030, 0, 5.5, -3, 0.4, 1, 0.5); for (const s of [-1, 1]) soft(g, 0x2a9a8a, s * 0.95, 5.45, -3, 1.3, 0.22, 0.1, 0.05).rotation.z = s * 0.12;
    for (let k = 0; k < 6; k++) SIDE.ram(group(g, (k < 3 ? -9 + k * 2.1 : 5 + (k - 3) * 2.1), 0, 2.6, 0.9));
  },
  statueKing(g) {
    soft(g, 0xa8885a, 0, 0.2, 0, 1.3, 0.4, 1.3, 0.05); soft(g, 0xe0bc84, 0, 0.9, 0, 0.8, 1.0, 0.8, 0.14); soft(g, 0xe0bc84, 0, 1.8, -0.1, 0.68, 0.9, 0.5, 0.18);
    ball(g, 0xe0bc84, 0, 2.5, 0, 0.27); soft(g, 0x2a5a9a, 0, 2.66, -0.12, 0.78, 0.62, 0.36, 0.14); for (const x of [-0.26, 0.26]) soft(g, 0x2a5a9a, x, 2.2, 0.06, 0.2, 0.6, 0.2, 0.06);
    for (let k = 0; k < 4; k++) box(g, 0xffd23a, 0, 2.55 + k * 0.09, 0.08, 0.66 - k * 0.04, 0.035, 0.03, 0.3);
    for (const x of [-0.09, 0.09]) ball(g, 0x2a1808, x, 2.52, 0.25, 0.035);
  },
  nubian(g) {
    box(g, 0x1f7ab0, 0, 0.03, 2, 34, 0.06, 3.4);
    for (let k = 0; k < 7; k++) SIDE.nubianHouse(group(g, -9 + k * 3, (k % 2) * 0.5, -2 - (k % 2) * 1.4, 1.5), k);
    for (let k = 0; k < 6; k++) ball(g, 0xe0b468, -11 + k * 4.4, -0.4, -6, 3.2, 0.7);
    for (const x of [-6, -1, 5.5]) SIDE.felucca(group(g, x, 0, 2, 1.5), Math.round(x + 7));
    for (const x of [-10.5, 10.5]) SIDE.palm(group(g, x, 0, 0, 1.8), x > 0 ? 2 : 0);
  },
  waterwheel(g) {
    for (const x of [-4.4, 0.2, 4.8]) SIDE.wheel(group(g, x, 0.2, -0.6, x === 0.2 ? 2.2 : 1.6));
    soft(g, 0x8a9a80, 0, 1.2, -3.6, 16, 2.4, 1.4, 0.2);
    for (let k = -6; k <= 6; k++) { box(g, k % 2 ? 0xd8f8ff : 0xffffff, k * 0.55, 1.2, -2.86, 0.4, 2.4, 0.08, 0.35); ball(g, 0xf0fcff, k * 0.55, 0.14, -2.5, 0.32, 0.6, 0.3); }
    for (let k = 0; k < 8; k++) SIDE.palm(group(g, -10.5 + k * 3, 2.3, -4.2, 1.2), k);
  },
  shali(g) {
    for (let k = 0; k < 11; k++) { const x = -6 + k * 1.2; const h = 2 + Math.abs(Math.sin(k * 2.1)) * 3.2 - Math.abs(x) * 0.2; soft(g, k % 2 ? 0xc89058 : 0xd8a468, x, h / 2, -2.6 - (k % 3) * 0.5, 1.35, h, 1.4, 0.34); for (let j = 1; j < h - 0.6; j++) box(g, 0x4a2a14, x, j, -1.86 - (k % 3) * 0.5, 0.18, 0.3, 0.04); }
    box(g, 0x38b0b0, 0, 0.03, 1.6, 12, 0.06, 2.6);
    for (let k = 0; k < 9; k++) SIDE.palm(group(g, -10 + k * 2.5, 0, k % 2 ? 0.4 : -5, 1.4 + (k % 3) * 0.2), k);
  },
  mountains(g) {
    for (const [x, z, r, h] of [[-7, -5, 4.6, 6.4], [-2, -7, 6, 9], [4.4, -5.4, 4.8, 7], [9, -3.4, 3.4, 4.6]]) { cone(g, 0x8a7a8a, x, h / 2, z, r, h, 7); cone(g, 0xf8fbff, x, h * 0.8, z, r * 0.42, h * 0.42, 7); }
    soft(g, 0xe8d4b0, 2, 1.0, 0, 3.2, 2.0, 1.8, 0.1); dome(g, 0xc8583a, 1.2, 2.0, 0, 0.7); soft(g, 0xe8d4b0, 3.8, 1.6, 0, 0.9, 3.2, 0.9, 0.08); cone(g, 0xc8583a, 3.8, 3.55, 0, 0.7, 0.8, 4); box(g, 0x6a3a20, 2.2, 0.5, 0.92, 0.5, 1.0, 0.04);
    for (let k = 0; k < 8; k++) SIDE.pine(group(g, -10 + k * 1.5 + (k > 4 ? 8 : 0), 0, 0.6 - (k % 2), 1.3));
  },
  resort(g) {
    box(g, 0x14b0c0, 0, 0.03, -1.5, 34, 0.06, 10);
    soft(g, 0xfff4e0, 0, 1.2, -5, 7, 2.4, 2, 0.2); for (const x of [-2.4, 0, 2.4]) dome(g, 0x2a8ac8, x, 2.4, -5, x ? 0.8 : 1.2); for (let k = -3; k <= 3; k++) soft(g, 0x2a8ac8, k * 0.95, 0.9, -3.96, 0.5, 1.2, 0.06, 0.24);
    const fish = (x, y, z, c, s) => { const f = group(g, x, y, z, s); ball(f, c, 0, 0, 0, 0.5, 0.75); const t = cone(f, c, -0.66, 0, 0, 0.34, 0.46, 4); t.rotation.z = -Math.PI / 2; ball(f, 0x14202a, 0.34, 0.1, 0.36, 0.07); };
    fish(-5, 1.3, 0, 0xff8a2a, 1.3); fish(4.6, 2.1, 0.4, 0xffd23a, 1); fish(6.4, 1.0, 1, 0x8a5ae8, 0.8);
    for (let k = 0; k < 6; k++) SIDE.palm(group(g, (k < 3 ? -10 + k * 1.9 : 6 + (k - 3) * 1.9), 0, -2, 1.6), k);
    for (const x of [-3, 2.6]) SIDE.umbrella(group(g, x, 0.3, 1.6, 1.2), x > 0 ? 1 : 0);
  },
  skyline(g) {
    box(g, 0x1c4a80, 0, 0.03, 1.6, 34, 0.06, 3);
    for (let k = 0; k < 13; k++) { const x = -12 + k * 2; const h = 2.4 + Math.abs(Math.sin(k * 1.9)) * 3.4; soft(g, [0x3a4478, 0x4a3a6a, 0x2e4a72][k % 3], x, h / 2, -4 - (k % 2), 1.6, h, 1.4, 0.06); for (let j = 0; j < h - 1; j++) for (const dx of [-0.4, 0.1, 0.5]) if ((k + j + Math.round(dx * 9)) % 3) box(g, 0xffe08a, x + dx, 0.8 + j * 0.8, -3.28 - (k % 2), 0.22, 0.34, 0.02, 0.9); }
    BIG.cairoTower(group(g, 0, 0, 0.4, 0.82));
    ball(g, 0xfff4c8, -7.4, 8.4, -6, 1.0, 1, 0.9);
    for (const x of [-5.6, 5.8]) SIDE.felucca(group(g, x, 0, 1.6, 1.3), x > 0 ? 1 : 2);
  },
};
SIDE.statueKing = BIG.statueKing;

/** The landmark group of a place, centred behind the den. */
export function makeLandmark(place) {
  const g = new THREE.Group();
  BIG[place.big](g);
  return g;
}

/** One small thing of the place, the n-th along the road. */
export function makeSide(place, n) {
  const g = new THREE.Group();
  SIDE[place.side[n % place.side.length]](g, n);
  return g;
}

/** A garland across the board: little flags, lanterns or lights. Returns null if this place hangs nothing. */
export function makeGarland(place, halfWidth) {
  if (!place.hang) return null;
  const g = new THREE.Group();
  for (const s of [-1, 1]) cyl(g, 0x7a4a28, s * halfWidth, 1.7, 0, 0.07, 0.09, 3.4, 8);
  const n = 15;
  const sag = (k) => 3.3 - Math.sin((k / n) * Math.PI) * 0.55;
  for (let k = 0; k < n; k++) {
    const x0 = -halfWidth + (k / n) * halfWidth * 2, x1 = -halfWidth + ((k + 1) / n) * halfWidth * 2;
    const len = Math.hypot(x1 - x0, sag(k + 1) - sag(k));
    box(g, 0x4a3428, (x0 + x1) / 2, (sag(k) + sag(k + 1)) / 2, 0, len, 0.025, 0.025).rotation.z = Math.atan2(sag(k + 1) - sag(k), x1 - x0);
    if (!k) continue;
    const c = [0xff5a4a, 0xffc830, 0x40c8a0, 0x4a9aff, 0xff7ab8][k % 5];
    if (place.hang === 'flags') cone(g, c, x0, sag(k) - 0.17, 0, 0.15, 0.3, 3).rotation.x = Math.PI;
    else if (place.hang === 'lanterns') { if (k % 2) SIDE.fanoos(group(g, x0, sag(k) - 0.3, 0, 0.75), k); } else ball(g, c, x0, sag(k) - 0.09, 0, 0.09, 1.2, 1);
  }
  return g;
}

// ---- things in the air ------------------------------------------------------------------------------------------------

function sprite(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  g.translate(32, 32);
  if (kind === 'butterflies') { g.fillStyle = '#fff'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 13, -7, 13, 15, s * 0.5, 0, 7); g.fill(); g.beginPath(); g.ellipse(s * 9, 13, 8, 10, s * -0.4, 0, 7); g.fill(); } g.fillStyle = '#553'; g.fillRect(-2, -16, 4, 32); }
  else if (kind === 'gulls') { g.strokeStyle = '#fff'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-28, 6); g.quadraticCurveTo(-14, -16, 0, 2); g.quadraticCurveTo(14, -16, 28, 6); g.stroke(); }
  else if (kind === 'leaves') { g.fillStyle = '#fff'; g.rotate(0.7); g.beginPath(); g.ellipse(0, 0, 11, 24, 0, 0, 7); g.fill(); }
  else if (kind === 'bubbles') { g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(-8, -8, 6, 0, 7); g.fill(); }
  else if (kind === 'heart') { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 24); g.bezierCurveTo(-34, 0, -22, -30, 0, -12); g.bezierCurveTo(22, -30, 34, 0, 0, 24); g.fill(); }
  else if (kind === 'star') { g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 11 : 27; const a = (i / 10) * 6.283 - 1.571; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); }
  else { const gr = g.createRadialGradient(0, 0, 0, 0, 0, 30); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(-32, -32, 64, 64); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const AIR = {
  butterflies: { n: 26, size: 0.34, colors: [0xffd23a, 0xff8ac0, 0xffffff, 0xff8a3a], y: [0.5, 2.2], vx: 0.5, vy: 0, flutter: 1 },
  gulls: { n: 8, size: 0.95, colors: [0xffffff], y: [3, 5], vx: 1.5, vy: 0, flutter: 0.3 },
  sand: { n: 90, size: 0.1, colors: [0xffe4a8, 0xf4cc80], y: [0.1, 2.4], vx: 2.4, vy: 0, flutter: 0.3 },
  fireflies: { n: 44, size: 0.28, colors: [0xfff0a0, 0xffd860], y: [0.3, 3], vx: 0.2, vy: 0.1, flutter: 1, glow: true },
  leaves: { n: 40, size: 0.26, colors: [0x8ac83a, 0xf2b02a, 0x5aa83a], y: [0, 5], vx: 0.7, vy: -0.7, flutter: 0.8 },
  snow: { n: 150, size: 0.15, colors: [0xffffff], y: [0, 6], vx: 0.25, vy: -0.9, flutter: 0.5 },
  bubbles: { n: 36, size: 0.24, colors: [0xd8fbff, 0xffffff], y: [0, 4], vx: 0.15, vy: 0.55, flutter: 0.6 },
};

/** Butterflies, snow, fireflies... around the fox, wrapping as she walks. */
export function makeAir(place, scene, low) {
  const A = AIR[place.air];
  const n = low ? Math.ceil(A.n / 2) : A.n;
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), seed = new Float32Array(n * 3);
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    seed.set([Math.random(), Math.random(), Math.random()], i * 3);
    pos.set([(Math.random() - 0.5) * 18, A.y[0] + Math.random() * (A.y[1] - A.y[0]), -Math.random() * 18 + 4], i * 3);
    c.set(A.colors[i % A.colors.length]);
    col.set([c.r, c.g, c.b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.PointsMaterial({ map: sprite(place.air), size: A.size, vertexColors: true, transparent: true, depthWrite: false, alphaTest: 0.05, blending: A.glow ? THREE.AdditiveBlending : THREE.NormalBlending });
  const pts = new THREE.Points(g, m);
  pts.frustumCulled = false;
  scene.add(pts);
  const wrap = (v, lo, hi) => (v > hi ? v - (hi - lo) : v < lo ? v + (hi - lo) : v);
  return (dt, time, centreZ) => {
    for (let i = 0; i < n; i++) {
      const a = seed[i * 3], b = seed[i * 3 + 1];
      let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
      x += (A.vx * (0.6 + a * 0.8) + Math.sin(time * (1 + b * 2) + a * 9) * A.flutter) * dt;
      y += (A.vy * (0.6 + b * 0.8) + Math.cos(time * (2 + a * 3) + b * 9) * A.flutter * 0.6) * dt;
      z += Math.sin(time * (0.7 + a) + b * 7) * A.flutter * dt;
      pos[i * 3] = wrap(x, -9, 9);
      pos[i * 3 + 1] = wrap(y, A.y[0], A.y[1]);
      pos[i * 3 + 2] = wrap(z, centreZ - 14, centreZ + 4);
    }
    g.attributes.position.needsUpdate = true;
  };
}

/** Hearts for a found cub, stars for a berry: bursts of little shapes that rise and fall. */
export function makeSparks(scene) {
  const make = (kind, size) => {
    const n = 48;
    const pos = new Float32Array(n * 3).fill(-50), col = new Float32Array(n * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: sprite(kind), size, vertexColors: true, transparent: true, depthWrite: false, alphaTest: 0.05 }));
    pts.frustumCulled = false;
    scene.add(pts);
    return { n, i: 0, pos, col, g, vel: new Float32Array(n * 3), life: new Float32Array(n) };
  };
  const sets = { heart: make('heart', 0.55), star: make('star', 0.45), dust: make('dot', 0.4) };
  const c = new THREE.Color();
  return {
    burst(kind, x, y, z, count, colors, up = 3) {
      const s = sets[kind];
      for (let k = 0; k < count; k++) {
        const i = s.i++ % s.n;
        const a = Math.random() * Math.PI * 2, r = 0.4 + Math.random() * 1.4;
        s.pos.set([x, y, z], i * 3);
        s.vel.set([Math.cos(a) * r, up * (0.5 + Math.random() * 0.7), Math.sin(a) * r], i * 3);
        c.set(colors[k % colors.length]);
        s.col.set([c.r, c.g, c.b], i * 3);
        s.life[i] = kind === 'dust' ? 0.35 : 0.9;
      }
      s.g.attributes.color.needsUpdate = true;
    },
    step(dt) {
      for (const s of Object.values(sets)) {
        for (let i = 0; i < s.n; i++) {
          if (s.life[i] <= 0) continue;
          s.life[i] -= dt;
          s.vel[i * 3 + 1] -= 6 * dt;
          for (let a = 0; a < 3; a++) s.pos[i * 3 + a] += s.vel[i * 3 + a] * dt;
          if (s.life[i] <= 0) s.pos[i * 3 + 1] = -50;
        }
        s.g.attributes.position.needsUpdate = true;
      }
    },
  };
}
