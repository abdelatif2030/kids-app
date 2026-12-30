// Small landmarks made from simple shapes, so that every level of a game has its own things to look at.
// Geometry and materials are cached and shared: a level with sixty props stays light.
import * as THREE from 'three';

const geos = new Map(); const mats = new Map();
const geo = (key, make) => { if (!geos.has(key)) { const g = make(); g.userData.shared = true; geos.set(key, g); } return geos.get(key); };
const mat = (color, glow = false) => { const k = `${color}|${glow}`; if (!mats.has(k)) mats.set(k, glow ? new THREE.MeshBasicMaterial({ color }) : new THREE.MeshLambertMaterial({ color, flatShading: true })); return mats.get(k); };
const BOX = () => geo('box', () => new THREE.BoxGeometry(1, 1, 1));
const CYL = (top = 1, seg = 10) => geo(`cyl${top}|${seg}`, () => new THREE.CylinderGeometry(top, 1, 1, seg));
const BALL = (d = 1) => geo(`ball${d}`, () => new THREE.IcosahedronGeometry(1, d));

function add(group, g, color, x, y, z, sx, sy = sx, sz = sx, glow = false) {
  const m = new THREE.Mesh(g, mat(color, glow)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); group.add(m);
  return m;
}
const box = (g, c, x, y, z, w, h, d, glow) => add(g, BOX(), c, x, y, z, w, h, d, glow);
const rod = (g, c, x, y, z, r, h, top = 1, seg = 10) => add(g, CYL(top, seg), c, x, y, z, r, h, r);
const ball = (g, c, x, y, z, r, d = 1, glow) => add(g, BALL(d), c, x, y, z, r, r, r, glow);

export const PROPS = {
  palm(g) { rod(g, 0x8a5a32, 0, 3, 0, 0.35, 6, 0.6, 7); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; const l = box(g, k % 2 ? 0x45a344 : 0x2f8a3a, Math.cos(a) * 1.4, 6, -Math.sin(a) * 1.4, 3, 0.12, 0.8); l.rotation.set(0, a, -0.42); } },
  house(g, c = 0xe8b878, lit = false) { box(g, c, 0, 3, 0, 6, 6, 5); box(g, 0x9a4a3a, 0, 6.3, 0, 6.6, 0.6, 5.6); for (const x of [-1.6, 1.6]) for (const y of [2, 4.4]) box(g, lit ? 0xffe08a : 0x4a6a8a, x, y, 2.52, 1.1, 1.3, 0.1, lit); },
  tower(g, c = 0xd8c8a8, lit = false) { box(g, c, 0, 7, 0, 3.2, 14, 3.2); box(g, 0x8a5a3a, 0, 14.3, 0, 4, 0.6, 4); rod(g, 0x8a3a2a, 0, 16.3, 0, 2.3, 3.4, 0.05, 4); for (const z of [1.62, -1.62]) ball(g, lit ? 0xfff0b0 : 0xffffff, 0, 11.6, z, 0.9, 1, true); },
  skyscraper(g, c = 0xd8e4f0) { box(g, 0x8a94a8, 0, 0.6, 0, 7, 1.2, 7); box(g, c, 0, 8, 0, 4.6, 14, 4.6); box(g, c, 0, 18, 0, 3.4, 6, 3.4); rod(g, 0xffd23a, 0, 23.5, 0, 0.5, 5, 0.05, 4); for (let k = 0; k < 9; k++) { box(g, 0x3a6a9a, 0, 2.4 + k * 1.5, 0, 4.66, 0.5, 4.66); } },
  pyramid(g, c = 0xd9b672) { rod(g, c, 0, 5, 0, 9, 10, 0.02, 4).rotation.y = Math.PI / 4; },
  obelisk(g, c = 0xcaa060) { box(g, 0x8a7a62, 0, 0.4, 0, 2.2, 0.8, 2.2); rod(g, c, 0, 5, 0, 0.8, 8.5, 0.65, 4).rotation.y = Math.PI / 4; rod(g, 0xffd23a, 0, 9.8, 0, 0.55, 1.1, 0.02, 4).rotation.y = Math.PI / 4; },
  statue(g, c = 0xc8a878) { box(g, 0x8a7a62, 0, 0.6, 0, 3, 1.2, 3); box(g, c, 0, 2.2, 0, 2.2, 2, 2.6); box(g, c, 0, 4.2, -0.4, 1.8, 2.4, 1.2); ball(g, c, 0, 6.2, -0.4, 0.85); box(g, 0x3a6ab8, 0, 6.4, -0.9, 2.2, 1.6, 0.5); },
  pool(g) { box(g, 0x9a8a6a, 0, 0.1, 0, 10, 0.2, 7); box(g, 0x3ab0c8, 0, 0.24, 0, 8.8, 0.1, 5.8, true); for (let i = 0; i < 4; i++) rod(g, 0x3a9a4a, -3 + i * 2, 0.35, (i % 2) * 2 - 1, 0.6, 0.1, 1, 8); },
  torch(g) { rod(g, 0x5a3a20, 0, 1.2, 0, 0.18, 2.4); ball(g, 0xffa030, 0, 2.7, 0, 0.42, 0, true); ball(g, 0xffe070, 0, 2.85, 0, 0.22, 0, true); },
  tent(g, c = 0xe8483a) { rod(g, c, 0, 1.8, 0, 3.2, 3.6, 0.05, 6); box(g, 0xffffff, 0, 3.8, 0, 0.1, 0.8, 0.1); box(g, 0xffd23a, 0.45, 4, 0, 0.8, 0.45, 0.06, true); },
  train(g) { for (let i = 0; i < 3; i++) { box(g, i ? 0x3a78c8 : 0xc8403a, i * 6.4, 2.2, 0, 6, 3, 3); for (let k = -2; k <= 2; k++) box(g, 0xfff2c0, i * 6.4 + k * 1.1, 2.8, 1.52, 0.7, 0.9, 0.05, true); for (const x of [-2, 2]) rod(g, 0x202028, i * 6.4 + x, 0.55, 0, 0.55, 3.3).rotation.x = Math.PI / 2; } },
  tram(g) { box(g, 0xf0c030, 0, 2.3, 0, 8, 3.2, 2.8); box(g, 0x8a3a2a, 0, 4.1, 0, 8.4, 0.4, 3); for (let k = -3; k <= 3; k++) box(g, 0x8ac8ff, k * 1.05, 2.8, 1.42, 0.8, 1.2, 0.05, true); rod(g, 0x404048, 0, 5.4, 0, 0.08, 2.2); },
  bridge(g) { box(g, 0xd8c8a0, 0, 6, 0, 34, 1.2, 4); for (let i = -2; i <= 2; i++) { box(g, 0xc8b890, i * 7, 3, 0, 1.6, 6, 3.6); } for (const x of [-12, 12]) { box(g, 0xe0d0a8, x, 9, 0, 3, 6, 4.4); rod(g, 0xb06040, x, 13, 0, 2.4, 2, 0.1, 6); } },
  palace(g) { box(g, 0xf0d0a0, 0, 3.5, 0, 16, 7, 6); box(g, 0xa84a3a, 0, 7.3, 0, 17, 0.6, 6.8); for (const x of [-9, 9]) { rod(g, 0xf0d0a0, x, 6, 0, 2.2, 12); ball(g, 0x3a9a8a, x, 12.6, 0, 2.2); } for (let k = -3; k <= 3; k++) box(g, 0x6a3a2a, k * 2, 2.2, 3.02, 0.9, 2.6, 0.1); },
  citadel(g, lit = false) { box(g, 0xe0c088, 0, 4, 0, 20, 8, 12); for (const x of [-10, 10]) for (const z of [-6, 6]) { rod(g, 0xd0b078, x, 5.5, z, 2.6, 11); rod(g, 0xb08858, x, 11.4, z, 3, 0.8); } box(g, 0xe8c890, 0, 11, 0, 8, 6, 6); for (let k = -4; k <= 4; k += 2) { box(g, 0xb08858, k * 2, 8.5, 6.1, 1.6, 1, 0.6); box(g, lit ? 0xffd870 : 0x5a3a20, k * 2, 3.4, 6.05, 0.9, 1.6, 0.1, lit); } box(g, 0xd03a2a, 1.2, 16, 0, 2.4, 1.3, 0.1, true); rod(g, 0x404048, 0, 15.2, 0, 0.1, 3.4); },
  boat(g, c = 0x2a7ab8) { box(g, c, 0, 0.7, 0, 6, 1.4, 2.6); rod(g, c, 3.8, 0.7, 0, 1.3, 2, 0.05, 4).rotation.z = -Math.PI / 2; box(g, 0xffffff, -0.8, 2, 0, 2.6, 1.3, 2); rod(g, 0x5a3a20, 1.4, 3.4, 0, 0.1, 4); rod(g, 0xf8f0e0, 2.1, 3.6, 0, 1.3, 3.4, 0.02, 3); },
  ship(g, c = 0xc8483a) { box(g, c, 0, 1, 0, 12, 2, 3.4); box(g, 0x30343c, 0, 2.1, 0, 12.2, 0.3, 3.6); for (let i = 0; i < 5; i++) box(g, [0x2a7ad8, 0xe8a02a, 0x3a9a5a, 0xd8d8e0, 0x9a4ac8][i], -3.6 + i * 1.7, 2.9, 0, 1.5, 1.4, 3); box(g, 0xffffff, 5, 3.6, 0, 1.6, 3, 2.6); rod(g, 0x30343c, 5, 5.8, 0, 0.4, 1.6, 0.8); },
  mushroom(g) { rod(g, 0xf4f0e8, 0, 2.4, 0, 1.1, 4.8, 0.8); ball(g, 0xffffff, 0.3, 5.8, 0, 3).scale.y *= 0.55; rod(g, 0xece6dc, 4, 1, 1.6, 0.7, 2, 0.8); ball(g, 0xfbf8f2, 4, 2.4, 1.6, 1.5).scale.y *= 0.6; },
  waterfall(g) { box(g, 0xb8925a, 0, 4, -1.6, 12, 8, 3); box(g, 0x6aa83a, 0, 8.3, -1.6, 12.4, 0.7, 3.4); for (let i = -2; i <= 2; i++) box(g, i % 2 ? 0xc8f0ff : 0xffffff, i * 1.1, 4.2, 0.05, 0.9, 8.2 - Math.abs(i) * 0.3, 0.2, true); for (let i = 0; i < 7; i++) ball(g, 0xf0fcff, -3.6 + i * 1.2, 0.5, 0.9 + (i % 2) * 0.5, 0.9, 1, true); },
  lighthouse(g) { for (let i = 0; i < 5; i++) rod(g, i % 2 ? 0xd03a2a : 0xf4f0e8, 0, 1.6 + i * 3.2, 0, 2.6 - i * 0.3, 3.2, 0.88); ball(g, 0xfff0a0, 0, 17.6, 0, 1.3, 1, true); rod(g, 0x404048, 0, 19, 0, 1.6, 1.2, 0.05); },
  balloon(g, c = 0xe8483a) { ball(g, c, 0, 24, 0, 4, 2); ball(g, 0xffd23a, 0, 24, 0, 4.05, 0).scale.y = 1.4; box(g, 0x8a5a32, 0, 18, 0, 1.6, 1.3, 1.6); for (const x of [-0.7, 0.7]) rod(g, 0x404048, x, 19.8, 0, 0.05, 3); },
  windmill(g) { rod(g, 0xf0e8d8, 0, 6, 0, 1.6, 12, 0.5); const hub = new THREE.Group(); hub.position.set(0, 12, 1.2); g.add(hub); for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; const b = box(hub, 0xd8483a, Math.cos(a) * 3.4, Math.sin(a) * 3.4, 0, 6, 1, 0.12); b.rotation.z = a; } g.userData.spin = hub; },
  flags(g) { for (const x of [-7, 7]) rod(g, 0xd8d8e0, x, 3.5, 0, 0.18, 7); for (let i = 0; i < 12; i++) { const x = -6.4 + i * 1.16; rod(g, [0xe8483a, 0xffd23a, 0x3a9ae8, 0x4ac86a][i % 4], x, 6.3 - Math.sin((i / 11) * Math.PI) * 1.2, 0, 0.42, 0.8, 0.02, 3).rotation.z = Math.PI; } },
  chest(g) { box(g, 0x8a5a2a, 0, 0.8, 0, 2.6, 1.6, 1.6); rod(g, 0x9a6a32, 0, 1.6, 0, 0.8, 2.6).rotation.z = Math.PI / 2; box(g, 0xffd23a, 0, 1.3, 0.82, 0.5, 0.6, 0.1, true); for (let i = 0; i < 5; i++) ball(g, 0xffd23a, -1.6 + i * 0.8, 0.15, 1.3 + (i % 2) * 0.4, 0.25, 0, true); },
  anchor(g) { rod(g, 0x6a7488, 0, 2.4, 0, 0.28, 4.6); box(g, 0x6a7488, 0, 4, 0, 2.6, 0.35, 0.35); const a = new THREE.Mesh(geo('arc', () => new THREE.TorusGeometry(1.8, 0.3, 6, 14, Math.PI)), mat(0x6a7488)); a.position.y = 1.9; a.rotation.z = Math.PI; g.add(a); const r = new THREE.Mesh(geo('ring', () => new THREE.TorusGeometry(0.5, 0.16, 6, 14)), mat(0x6a7488)); r.position.y = 5.1; g.add(r); g.rotation.z = 0.25; },
  columns(g) { for (let i = 0; i < 4; i++) { const h = [6, 4, 7, 2.5][i]; rod(g, 0xa8b0b8, i * 2.6 - 4, h / 2, 0, 0.7, h); box(g, 0xc0c8d0, i * 2.6 - 4, h + 0.25, 0, 1.8, 0.5, 1.8); } },
  lily(g, c = 0xff9ac8) { for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; const p = ball(g, c, Math.cos(a) * 0.55, 0.15, Math.sin(a) * 0.55, 0.5, 0); p.scale.set(0.62, 0.18, 0.34); p.rotation.y = -a; } ball(g, 0xffd23a, 0, 0.3, 0, 0.26, 1); },
  starfish(g, c = 0xff8a4a) { for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283; const r = rod(g, c, Math.cos(a) * 0.9, 0.3, Math.sin(a) * 0.9, 0.34, 1.8, 0.1, 5); r.rotation.set(0, -a, -Math.PI / 2); } ball(g, c, 0, 0.3, 0, 0.55, 0); },
  coral(g, c = 0xe85a8a) { const branch = (x, y, len, lean) => { const b = rod(g, c, x - Math.sin(lean) * len / 2, y + Math.cos(lean) * len / 2, 0, 0.28, len, 0.5, 6); b.rotation.z = lean; ball(g, c, x - Math.sin(lean) * len, y + Math.cos(lean) * len, 0, 0.32, 0); }; branch(0, 0, 3, 0); branch(0, 1, 2.2, 0.8); branch(0, 1.4, 2.4, -0.7); branch(0, 0.4, 1.6, 1.2); },
  shell(g) { for (let k = 0; k < 7; k++) { const a = -1.2 + k * 0.4; const r = rod(g, k % 2 ? 0xffd8c8 : 0xf4b8a8, Math.sin(a) * 1.1, 0.3 + Math.cos(a) * 1.1, 0, 0.3, 2.2, 0.2, 5); r.rotation.z = -a; } ball(g, 0xfff6f0, 0, 0.6, 0.3, 0.55, 2, true); },
};

/** Place one landmark: `prop('house', scene, x, z, { y, turn, size, args })`. */
export function prop(name, parent, x, z, { y = 0, turn = 0, size = 1, args = [] } = {}) {
  const g = new THREE.Group();
  PROPS[name](g, ...args);
  g.position.set(x, y, z); g.rotation.y += turn; g.scale.setScalar(size);
  parent.add(g);
  return g;
}
