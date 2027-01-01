// Every model of «مخبز اليقطين» is made here from simple shapes, painted per vertex so that a whole model (or a whole
// village) is one draw call: the things carried, the plants and animals they come from, the machines, the guests and
// helpers. All our own designs.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const LIT = new THREE.MeshLambertMaterial({ vertexColors: true });
export const GLOW = new THREE.MeshBasicMaterial({ vertexColors: true });

const cache = new Map();
const geo = (key, make) => { let g = cache.get(key); if (!g) { g = make(); cache.set(key, g); } return g; };
const sph = (seg = 12) => geo(`s${seg}`, () => new THREE.SphereGeometry(1, seg, Math.max(6, seg - 4)));
const cylG = (top, seg = 12) => geo(`c${top}|${seg}`, () => new THREE.CylinderGeometry(top, 1, 1, seg));
const boxG = () => geo('b', () => new THREE.BoxGeometry(1, 1, 1));
const torusG = (t, arc = Math.PI * 2) => geo(`t${t}|${arc}`, () => new THREE.TorusGeometry(1, t, 6, 20, arc));

/** A heap of coloured shapes that becomes one mesh. */
export class Bag {
  constructor() { this.parts = []; }
  add(g, color, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0, bright = 1) {
    const c = g.index ? g.toNonIndexed() : g.clone();
    c.deleteAttribute('uv');
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
    c.applyMatrix4(m);
    const col = new THREE.Color(color).multiplyScalar(bright);
    const n = c.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; }
    c.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    this.parts.push(c);
    return this;
  }
  ball(color, x, y, z, r, sy = 1, sz = 1, seg = 12, ry = 0, rz = 0) { return this.add(sph(seg), color, x, y, z, r, r * sy, r * sz, 0, ry, rz); }
  cyl(color, x, y, z, r, h, top = 1, seg = 12, rx = 0, ry = 0, rz = 0) { return this.add(cylG(top, seg), color, x, y, z, r, h, r, rx, ry, rz); }
  cone(color, x, y, z, r, h, seg = 10, rx = 0, ry = 0, rz = 0) { return this.add(cylG(0.02, seg), color, x, y, z, r, h, r, rx, ry, rz); }
  box(color, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) { return this.add(boxG(), color, x, y, z, w, h, d, rx, ry, rz); }
  ring(color, x, y, z, r, t = 0.2, rx = Math.PI / 2, ry = 0, rz = 0, arc) { return this.add(torusG(t, arc), color, x, y, z, r, r, r, rx, ry, rz); }
  geometry() {
    if (!this.parts.length) return new THREE.BufferGeometry();
    const g = mergeGeometries(this.parts);
    for (const p of this.parts) p.dispose();
    this.parts = [];
    return g;
  }
  mesh(mat = LIT, { cast = true, receive = false } = {}) {
    const m = new THREE.Mesh(this.geometry(), mat);
    m.castShadow = cast;
    m.receiveShadow = receive;
    return m;
  }
}

// ---- the things carried (about 0.55 across, standing on y = 0) ---------------------------------------------------

const leaf = (b, x, y, z, a, c = 0x4caf50, s = 0.14) => b.ball(c, x + Math.cos(a) * s * 0.7, y, z - Math.sin(a) * s * 0.7, s, 0.25, 0.55, 8, a);

const ITEM = {
  pumpkin(b) {
    for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; b.ball(k % 2 ? 0xff8a1f : 0xf57812, Math.cos(a) * 0.1, 0.2, Math.sin(a) * 0.1, 0.2, 0.95, 1, 10); }
    b.cyl(0x6b4a1e, 0, 0.43, 0, 0.04, 0.13, 0.7, 6); leaf(b, 0.04, 0.39, 0, 0.5);
  },
  pie(b) {
    b.cyl(0xd99a4e, 0, 0.07, 0, 0.26, 0.14, 1.22, 18); b.cyl(0xf58a22, 0, 0.145, 0, 0.28, 0.03, 1, 18);
    b.ring(0xeab56a, 0, 0.16, 0, 0.3, 0.14); b.ball(0xfffaf0, 0, 0.19, 0, 0.09, 0.7, 1, 8);
  },
  strawberry(b) {
    b.ball(0xe8283c, 0, 0.23, 0, 0.19, 1.05); b.cone(0xe8283c, 0, 0.08, 0, 0.17, 0.18, 12, Math.PI);
    for (let k = 0; k < 9; k++) { const a = k * 2.4; b.ball(0xffe08a, Math.cos(a) * 0.17, 0.16 + (k % 3) * 0.07, Math.sin(a) * 0.17, 0.018, 1, 1, 6); }
    for (let k = 0; k < 5; k++) leaf(b, 0, 0.42, 0, (k / 5) * 6.283);
  },
  milk(b) {
    b.cyl(0xf6fbff, 0, 0.19, 0, 0.15, 0.36, 0.95, 14); b.cyl(0xf6fbff, 0, 0.41, 0, 0.14, 0.09, 0.55, 14);
    b.cyl(0x3a8ae8, 0, 0.48, 0, 0.085, 0.06, 1, 12); b.cyl(0x7ac0ff, 0, 0.2, 0, 0.158, 0.1, 1, 14);
  },
  shake(b) {
    b.cyl(0xff9ac0, 0, 0.2, 0, 0.12, 0.38, 1.4, 16); b.ring(0xffffff, 0, 0.4, 0, 0.165, 0.14);
    b.ball(0xfff4f8, 0, 0.43, 0, 0.15, 0.6); b.ball(0xe8283c, 0.02, 0.53, 0.02, 0.055);
    b.cyl(0x35c0d0, -0.07, 0.55, 0, 0.022, 0.34, 1, 6, 0, 0, 0.3);
  },
  wheat(b) {
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * 6.283; const x = Math.cos(a) * 0.07; const z = Math.sin(a) * 0.07;
      b.cyl(0xd9a830, x, 0.2, z, 0.018, 0.4, 1, 5, Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25);
      b.ball(0xf2c844, x * 2.2, 0.44, z * 2.2, 0.05, 2, 1, 8);
    }
    b.ring(0xc8402a, 0, 0.18, 0, 0.09, 0.3);
  },
  flour(b) {
    b.cyl(0xf2e6cc, 0, 0.18, 0, 0.21, 0.34, 0.82, 12); b.ball(0xf2e6cc, 0, 0.36, 0, 0.17, 0.55);
    b.ring(0xb08858, 0, 0.38, 0, 0.1, 0.25); b.cone(0xf2e6cc, 0, 0.47, 0, 0.11, 0.12, 8, Math.PI);
    b.ball(0xd9a830, 0, 0.19, 0.19, 0.06, 1.3, 0.3, 8);
  },
  bread(b) {
    b.ball(0xd8882e, 0, 0.15, 0, 0.32, 0.5, 0.62, 16);
    for (const x of [-0.14, 0, 0.14]) b.box(0xf6c878, x, 0.29, 0, 0.055, 0.04, 0.22, 0.5);
  },
  mango(b) {
    b.ball(0xffb020, 0, 0.2, 0, 0.2, 1.05, 0.9, 14, 0, 0.5); b.ball(0xff6a3a, 0.06, 0.26, 0.03, 0.14, 1, 0.9, 12);
    b.cyl(0x6b4a1e, -0.08, 0.41, 0, 0.022, 0.09, 1, 5); leaf(b, -0.08, 0.41, 0, 0.2);
  },
  juice(b) {
    b.cyl(0xffa818, 0, 0.19, 0, 0.13, 0.36, 1.3, 16); b.ring(0xffffff, 0, 0.38, 0, 0.17, 0.1);
    b.cyl(0xffd23a, 0.17, 0.42, 0, 0.12, 0.035, 1, 14, Math.PI / 2, 0, 0.2); b.cyl(0x38a0e8, -0.05, 0.5, 0, 0.022, 0.34, 1, 6, 0, 0, 0.28);
  },
  melon(b) {
    b.ball(0x2f9a3c, 0, 0.23, 0, 0.25, 0.9, 1, 16);
    for (let k = 0; k < 6; k++) b.ring(0x1c6a2a, 0, 0.23, 0, 0.245, 0.06, 0, (k / 6) * Math.PI, 0);
  },
  slice(b) {
    b.cyl(0xf4f8ff, 0, 0.1, 0, 0.16, 0.2, 1.4, 14); b.ball(0xff4060, 0, 0.27, 0, 0.19, 0.85); b.ball(0xff6a80, 0.02, 0.4, 0, 0.12, 0.8);
    for (let k = 0; k < 5; k++) b.ball(0x30201a, Math.cos(k * 1.9) * 0.16, 0.3 + (k % 2) * 0.06, Math.sin(k * 1.9) * 0.16, 0.02, 1.4, 1, 6);
    b.box(0x8a5a2a, 0.12, 0.45, 0, 0.04, 0.24, 0.02, 0, 0, -0.5);
  },
  log(b) {
    for (const [y, z] of [[0.1, -0.1], [0.1, 0.1], [0.27, 0]]) {
      b.cyl(0x8a5a30, 0, y, z, 0.1, 0.5, 1, 10, 0, 0, Math.PI / 2);
      for (const x of [-0.252, 0.252]) b.cyl(0xe8c088, x, y, z, 0.078, 0.012, 1, 10, 0, 0, Math.PI / 2);
    }
  },
  cocoa(b) {
    b.cyl(0xd8402a, 0, 0.17, 0, 0.18, 0.34, 1.08, 16); b.cyl(0x6a3418, 0, 0.35, 0, 0.17, 0.02, 1, 16);
    b.ring(0xd8402a, 0.22, 0.18, 0, 0.09, 0.28, 0, 0, 0); b.ball(0xfffaf0, -0.04, 0.38, 0.02, 0.06, 0.8); b.ball(0xfffaf0, 0.07, 0.37, -0.04, 0.045, 0.8);
    b.box(0xffffff, 0, 0.17, 0.188, 0.09, 0.09, 0.01, 0, 0, 0.785);
  },
  egg(b) { b.ball(0xfff1d8, 0, 0.2, 0, 0.16, 1.3, 1, 14); },
  cake(b) {
    b.cyl(0xf4d090, 0, 0.1, 0, 0.27, 0.2, 1, 20); b.cyl(0xfff0f4, 0, 0.22, 0, 0.29, 0.06, 1, 20); b.cyl(0xff8fb0, 0, 0.1, 0, 0.275, 0.05, 1, 20);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283; b.ball(0xffffff, Math.cos(a) * 0.22, 0.27, Math.sin(a) * 0.22, 0.045, 0.9, 1, 8); }
    b.ball(0xe8283c, 0, 0.33, 0, 0.09, 1.1);
  },
  date(b) {
    for (let k = 0; k < 8; k++) { const a = k * 2.4; const r = k < 5 ? 0.13 : 0.06; b.ball(k % 3 ? 0x9a4418 : 0xc0601e, Math.cos(a) * r, k < 5 ? 0.12 : 0.26, Math.sin(a) * r, 0.085, 1.5, 1, 8); }
    b.cyl(0xd8a83a, 0, 0.37, 0, 0.02, 0.14, 1, 5);
  },
  maamoul(b) {
    b.ball(0xe8b868, 0, 0.14, 0, 0.27, 0.62, 1, 12);
    for (let k = 0; k < 10; k++) { const a = (k / 10) * 6.283; b.ball(0xd09a48, Math.cos(a) * 0.2, 0.22, Math.sin(a) * 0.2, 0.045, 0.7, 1, 6); }
    b.ball(0xfffdf4, 0, 0.3, 0, 0.12, 0.25); b.ball(0x8a4418, 0, 0.32, 0, 0.045, 0.6);
  },
  water(b) {
    b.cyl(0x8aa8c8, 0, 0.17, 0, 0.16, 0.32, 1.3, 14); b.cyl(0x48b8ff, 0, 0.335, 0, 0.19, 0.02, 1, 14);
    b.ring(0x607890, 0, 0.35, 0, 0.2, 0.08, 0, 0, 0, Math.PI);
  },
  honey(b) {
    b.ball(0xffb418, 0, 0.19, 0, 0.21, 0.95); b.cyl(0xffd860, 0, 0.38, 0, 0.14, 0.06, 1, 14); b.cyl(0x9a5a28, 0, 0.45, 0, 0.16, 0.08, 0.9, 14);
    b.ball(0xfff2c0, 0.07, 0.24, 0.19, 0.04, 1.6, 0.4, 8);
  },
  bun(b) {
    for (let k = 0; k < 4; k++) b.ring(k % 2 ? 0xd8882e : 0xf0a844, 0, 0.08 + k * 0.06, 0, 0.23 - k * 0.055, 0.36);
    b.ball(0xffd040, 0, 0.32, 0, 0.07, 0.8);
  },
  tomato(b) {
    b.ball(0xe83828, 0, 0.2, 0, 0.21, 0.88, 1, 14); for (let k = 0; k < 5; k++) leaf(b, 0, 0.39, 0, (k / 5) * 6.283, 0x3a9a3a, 0.1);
    b.ball(0xff9a8a, -0.08, 0.28, 0.16, 0.04, 1, 0.5, 8);
  },
  pizza(b) {
    b.cyl(0xe0a450, 0, 0.05, 0, 0.34, 0.08, 1, 20); b.cyl(0xe84a28, 0, 0.095, 0, 0.29, 0.02, 1, 20); b.cyl(0xffd860, 0, 0.105, 0, 0.26, 0.02, 1, 20);
    for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; b.cyl(0xc82820, Math.cos(a) * 0.17, 0.125, Math.sin(a) * 0.17, 0.055, 0.02, 1, 10); b.ball(0x3a9a3a, Math.cos(a + 0.5) * 0.1, 0.13, Math.sin(a + 0.5) * 0.1, 0.028, 0.4, 1, 6); }
  },
  cane(b) {
    for (const [x, z, t] of [[-0.09, 0, 0.12], [0.04, 0.05, -0.05], [0.1, -0.05, -0.18]]) {
      b.cyl(0x9ac83a, x, 0.27, z, 0.045, 0.54, 1, 8, 0, 0, t);
      for (const y of [0.14, 0.34]) b.ring(0x5a8a22, x + (0.27 - y) * t, y, z, 0.05, 0.25);
      leaf(b, x - 0.27 * t, 0.54, z, x * 30, 0x4caf50, 0.12);
    }
  },
  lolly(b) {
    b.cyl(0xffffff, 0, 0.14, 0, 0.022, 0.3, 1, 6); b.cyl(0xff5aa0, 0, 0.44, 0, 0.2, 0.09, 1, 20, Math.PI / 2);
    for (const [r, c] of [[0.15, 0xffffff], [0.09, 0x7a5aff], [0.04, 0xffffff]]) b.ring(c, 0, 0.44, 0.047, r, 0.16, 0);
  },
  gummy(b) {
    b.ball(0x38d070, 0, 0.17, 0, 0.17, 1.1, 0.8); b.ball(0x38d070, 0, 0.4, 0, 0.13);
    for (const s of [-1, 1]) { b.ball(0x38d070, s * 0.09, 0.5, 0, 0.05); b.ball(0x38d070, s * 0.15, 0.2, 0.05, 0.065); b.ball(0x38d070, s * 0.09, 0.04, 0.07, 0.075); b.ball(0x123a20, s * 0.045, 0.43, 0.12, 0.022); }
  },
  cloud(b) { for (const [x, y, r] of [[0, 0.2, 0.2], [-0.18, 0.15, 0.13], [0.18, 0.15, 0.14], [0.05, 0.32, 0.13]]) b.ball(0xf4faff, x, y, 0, r, 0.9); },
  floss(b) {
    b.cyl(0xf0d8a8, 0, 0.12, 0, 0.025, 0.24, 1.8, 6);
    for (const [x, y, z, r] of [[0, 0.4, 0, 0.2], [-0.12, 0.33, 0.04, 0.13], [0.12, 0.35, -0.04, 0.14], [0.02, 0.54, 0, 0.13]]) b.ball(0xff9ad0, x, y, z, r);
  },
  rainbow(b) {
    const cols = [0xe84858, 0xff9a30, 0xffd83a, 0x58c858, 0x3a9ae8, 0x9a5ae0];
    cols.forEach((c, k) => b.cyl(c, 0, 0.04 + k * 0.055, 0, 0.27, 0.055, 1, 20));
    b.cyl(0xffffff, 0, 0.38, 0, 0.28, 0.04, 1, 20); b.ball(0xfff4a0, 0, 0.44, 0, 0.07);
  },
  moonberry(b) {
    for (const [x, y, z] of [[-0.1, 0.13, 0], [0.11, 0.13, 0.04], [0, 0.13, -0.11], [0.01, 0.3, 0]]) { b.ball(0x5a5ae8, x, y, z, 0.12); b.ball(0xb8c0ff, x - 0.04, y + 0.06, z + 0.08, 0.028); }
    leaf(b, 0, 0.42, 0, 1, 0x60e0c0);
  },
  stardust(b) {
    b.ball(0xffe258, 0, 0.23, 0, 0.12, 1, 0.6);
    for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283; b.cone(0xffe258, Math.sin(a) * 0.17, 0.23 + Math.cos(a) * 0.17, 0, 0.075, 0.18, 6, 0, 0, -a); }
    b.ball(0xfffbe0, -0.04, 0.27, 0.07, 0.035);
  },
  donut(b) {
    b.ring(0xe0a050, 0, 0.13, 0, 0.21, 0.5); b.ring(0x7a48d8, 0, 0.19, 0, 0.21, 0.42);
    for (let k = 0; k < 12; k++) { const a = k * 0.52; const r = 0.21 + Math.sin(k * 3) * 0.04; b.ball([0xffffff, 0xffe258, 0x60e0ff][k % 3], Math.cos(a) * r, 0.275, Math.sin(a) * r, 0.022, 1, 1, 6); }
  },
};

const itemGeos = new Map();
export function itemGeo(kind) {
  let g = itemGeos.get(kind);
  if (!g) { const b = new Bag(); (ITEM[kind] ?? ITEM.pie)(b); g = b.geometry(); g.computeBoundingSphere(); itemGeos.set(kind, g); }
  return g;
}
export function makeItem(kind, scale = 1) {
  const m = new THREE.Mesh(itemGeo(kind), LIT);
  m.scale.setScalar(scale);
  m.castShadow = true;
  return m;
}
export const ITEM_KINDS = Object.keys(ITEM);

// ---- where things grow: the still part of one spot, and what ripens on it ----------------------------------------

const soil = (b, c = 0x8a5a32) => { b.ball(c, 0, 0.02, 0, 0.6, 0.18, 1, 12); };
const bush = (b, c = 0x3f9a3a) => { for (let k = 0; k < 5; k++) { const a = k * 1.26; b.ball(c, Math.cos(a) * 0.24, 0.16 + (k % 2) * 0.08, Math.sin(a) * 0.24, 0.24, 0.8, 1, 8); } };

/** item -> { base(bag, n), fruit(bag, n) }: `fruit` is a separate mesh that shrinks when picked and grows back. */
export const SPOTS = {
  pumpkin: { base: (b) => { soil(b); for (let k = 0; k < 4; k++) leaf(b, Math.cos(k * 1.57) * 0.3, 0.12, Math.sin(k * 1.57) * 0.3, k * 1.57, 0x4f9a34, 0.24); }, fruit: (b) => b.add(itemGeo('pumpkin'), 0xffffff, 0, 0.08, 0, 1.6), size: 'item' },
  strawberry: { base: (b) => { soil(b); bush(b); }, fruit: (b) => { for (const [x, y, z] of [[0, 0.34, 0.14], [-0.3, 0.2, 0.2], [0.3, 0.22, 0.05]]) b.itemAt('strawberry', x, y, z, 0.85); } },
  tomato: { base: (b) => { soil(b); bush(b, 0x2f8a3a); b.cyl(0xb08858, 0, 0.45, -0.1, 0.035, 0.9, 1, 6); }, fruit: (b) => { for (const [x, y, z] of [[0.05, 0.42, 0.18], [-0.28, 0.22, 0.18], [0.3, 0.26, 0.1]]) b.itemAt('tomato', x, y, z, 0.8); } },
  wheat: { base: (b) => soil(b, 0xa8782e), fruit: (b) => { for (let k = 0; k < 16; k++) { const a = k * 2.4; const r = 0.1 + (k % 4) * 0.11; const x = Math.cos(a) * r; const z = Math.sin(a) * r; b.cyl(0xd9b040, x, 0.3, z, 0.022, 0.6, 1, 5, Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); b.ball(0xf6cc48, x * 1.18, 0.66, z * 1.18, 0.06, 2, 1, 7); } } },
  milk: { base: (b) => { // a friendly spotted cow
    b.ball(0xfdfaf4, 0, 0.5, -0.1, 0.38, 0.8, 1.15, 14); b.ball(0x4a3a34, 0.24, 0.66, -0.22, 0.18, 0.6, 1, 10); b.ball(0x4a3a34, -0.28, 0.46, 0.05, 0.14, 1, 1, 10);
    for (const [x, z] of [[-0.2, 0.18], [0.2, 0.18], [-0.2, -0.36], [0.2, -0.36]]) b.cyl(0xfdfaf4, x, 0.17, z, 0.08, 0.34, 1, 8);
    b.ball(0xfdfaf4, 0, 0.82, 0.34, 0.22, 1, 0.9); b.ball(0xffb8b0, 0, 0.74, 0.52, 0.15, 0.7, 0.6);
    for (const s of [-1, 1]) { b.ball(0x241a16, s * 0.09, 0.9, 0.52, 0.035); b.ball(0xffffff, s * 0.09 - 0.012, 0.915, 0.552, 0.012); b.cone(0xe8d8a0, s * 0.12, 1.06, 0.3, 0.04, 0.14, 6, 0, 0, -s * 0.4); b.ball(0x4a3a34, s * 0.26, 0.9, 0.3, 0.09, 0.5, 0.6, 8); }
  }, fruit: (b) => b.itemAt('milk', 0.48, 0, 0.42, 1.05) },
  mango: { base: (b) => { soil(b); b.cyl(0x8a5a32, -0.15, 0.4, -0.2, 0.09, 0.8, 0.7, 8); for (const [x, y, z, r] of [[-0.15, 1.05, -0.2, 0.46], [0.2, 0.86, -0.15, 0.3], [-0.48, 0.88, -0.1, 0.28]]) b.ball(0x2f8f45, x, y, z, r, 0.85, 1, 10); }, fruit: (b) => { for (const [x, y, z] of [[0.18, 0.52, 0.14], [-0.36, 0.56, 0.16], [0.02, 0.76, 0.24]]) b.itemAt('mango', x, y, z, 0.78); } },
  melon: { base: (b) => { soil(b, 0xd8b878); for (let k = 0; k < 6; k++) leaf(b, Math.cos(k) * 0.3, 0.1, Math.sin(k) * 0.3, k, 0x3f9a3a, 0.22); }, fruit: (b) => b.itemAt('melon', 0, 0.06, 0, 1.35) },
  log: { base: (b) => { b.cyl(0x8a5a30, -0.2, 0.18, -0.15, 0.24, 0.36, 0.9, 10); b.cyl(0xe8c088, -0.2, 0.365, -0.15, 0.19, 0.012, 1, 12); b.cyl(0x6a4a30, -0.2, 0.55, -0.15, 0.022, 0.5, 1, 6, 0, 0, -0.5); b.box(0xb8c0cc, -0.07, 0.78, -0.15, 0.14, 0.2, 0.05, 0, 0, -0.5); }, fruit: (b) => b.itemAt('log', 0.18, 0, 0.2, 1.15) },
  egg: { base: (b) => { b.ring(0xd8a83a, 0, 0.1, 0.18, 0.3, 0.42); b.cyl(0xc89030, 0, 0.04, 0.18, 0.3, 0.08, 1, 14);
    b.ball(0xfff6ea, -0.16, 0.42, -0.26, 0.25, 0.95, 1.1); b.ball(0xfff6ea, -0.16, 0.7, -0.14, 0.15); b.cone(0xffa820, -0.16, 0.68, 0.04, 0.05, 0.12, 6, Math.PI / 2); b.ball(0xe8382a, -0.16, 0.86, -0.14, 0.06, 1, 1.4, 8);
    for (const s of [-1, 1]) b.ball(0x241a16, -0.16 + s * 0.07, 0.74, -0.01, 0.022); b.cone(0xfff6ea, -0.16, 0.55, -0.56, 0.13, 0.28, 8, -2.2); }, fruit: (b) => { for (const [x, z] of [[-0.11, 0.17], [0.12, 0.12], [0.03, 0.31]]) b.itemAt('egg', x, 0.08, z, 0.72); } },
  date: { base: (b) => { soil(b, 0xd8b878); for (let k = 0; k < 5; k++) b.cyl(k % 2 ? 0x9a6a38 : 0x8a5a30, -0.1 + k * 0.015, 0.14 + k * 0.24, -0.2, 0.11 - k * 0.008, 0.25, 0.85, 8); for (let k = 0; k < 7; k++) { const a = (k / 7) * 6.283; b.ball(k % 2 ? 0x2f9a48 : 0x3ab058, -0.03 + Math.cos(a) * 0.42, 1.38, -0.2 - Math.sin(a) * 0.42, 0.48, 0.1, 0.25, 8, a); } }, fruit: (b) => { for (const s of [-1, 1]) b.itemAt('date', -0.05 + s * 0.24, 0.86, -0.02, 0.9); b.itemAt('date', 0.18, 0.04, 0.24, 0.9); } },
  water: { base: (b) => { b.cyl(0x9a9088, 0, 0.14, 0, 0.5, 0.28, 1, 14); b.cyl(0x48b8ff, 0, 0.285, 0, 0.4, 0.02, 1, 14); for (const s of [-1, 1]) b.cyl(0x8a5a30, s * 0.46, 0.6, 0, 0.045, 0.9, 1, 6); b.cone(0xc8402a, 0, 1.22, 0, 0.7, 0.34, 4, 0, Math.PI / 4); }, fruit: (b) => b.itemAt('water', 0, 0.28, 0.1, 0.9) },
  honey: { base: (b) => { soil(b, 0x5a7a2a); b.cyl(0x8a5a30, -0.12, 0.14, -0.14, 0.24, 0.28, 1, 8); for (let k = 0; k < 4; k++) b.ring(k % 2 ? 0xf2b838 : 0xe0a028, -0.12, 0.36 + k * 0.14, -0.14, 0.24 - k * 0.04, 0.42); b.ball(0x3a2410, -0.12, 0.42, 0.14, 0.07, 1, 0.5); }, fruit: (b) => { b.itemAt('honey', 0.27, 0.02, 0.22, 0.95); for (const [x, y, z] of [[0.15, 0.95, 0.1], [-0.4, 0.7, 0.15]]) { b.ball(0xffd020, x, y, z, 0.07, 1, 1.3, 8); b.ball(0x241a16, x, y, z, 0.072, 0.3, 1.3, 8); b.ball(0xffffff, x, y + 0.08, z, 0.055, 0.3, 1, 8); } } },
  cane: { base: (b) => soil(b, 0x7a4a2a), fruit: (b) => { b.itemAt('cane', -0.16, 0, 0, 1.5); b.itemAt('cane', 0.18, 0, -0.14, 1.75); b.itemAt('cane', 0.08, 0, 0.2, 1.3); } },
  cloud: { base: (b) => { b.cyl(0xb8a0e8, 0, 0.09, 0, 0.44, 0.18, 0.75, 10); b.ring(0xffe880, 0, 0.19, 0, 0.32, 0.16); }, fruit: (b) => { b.itemAt('cloud', 0, 0.35, 0, 1.6); } },
  moonberry: { base: (b) => { b.ring(0x8a80b0, 0, 0.05, 0, 0.46, 0.22); for (let k = 0; k < 5; k++) b.cone(0x50d8c0, Math.cos(k * 1.26) * 0.28, 0.25, Math.sin(k * 1.26) * 0.28, 0.09, 0.44 + (k % 2) * 0.2, 5, Math.sin(k * 1.26) * 0.3, 0, -Math.cos(k * 1.26) * 0.3); }, fruit: (b) => b.itemAt('moonberry', 0, 0.3, 0.05, 1.4) },
  stardust: { base: (b) => { b.ring(0x9a90c0, 0, 0.06, 0, 0.44, 0.25); b.cyl(0x4a3a78, 0, 0.03, 0, 0.4, 0.05, 1, 14); }, fruit: (b) => { b.itemAt('stardust', 0, 0.28, 0, 1.5); b.itemAt('stardust', -0.28, 0.08, 0.2, 0.7); } },
};
Bag.prototype.itemAt = function itemAt(kind, x, y, z, s) {
  const c = itemGeo(kind).clone();
  c.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(s, s, s)));
  this.parts.push(c);
  return this;
};
SPOTS.pumpkin.fruit = (b) => b.itemAt('pumpkin', 0, 0.06, 0, 1.6);

// ---- guests and helpers ------------------------------------------------------------------------------------------

const ANIMALS = {
  bear: { fur: 0xb07a4a, belly: 0xf0d4ac, ears: 'round' },
  fox: { fur: 0xf57a24, belly: 0xfff1e0, ears: 'point', tail: 0xf57a24 },
  bunny: { fur: 0xf6f2ec, belly: 0xffd6e2, ears: 'long' },
  cat: { fur: 0x9a9ab0, belly: 0xf4f4f4, ears: 'point', tail: 0x9a9ab0 },
  raccoon: { fur: 0x8a8f96, belly: 0xdedede, ears: 'round', mask: 0x3a3a44, tail: 0x5a5a60 },
  owl: { fur: 0xa0703f, belly: 0xf2dcb8, ears: 'point', beak: 0xffb020, bigEyes: true },
  panda: { fur: 0xfbfaf6, belly: 0xfbfaf6, ears: 'round', earColor: 0x2a2a30, mask: 0x2a2a30, limbs: 0x2a2a30 },
  deer: { fur: 0xc8894a, belly: 0xfff0da, ears: 'leaf', antlers: 0x8a5a30 },
  mouse: { fur: 0xb8b0c0, belly: 0xf6e8ee, ears: 'disc', tail: 0xe8a0b0, small: 0.88 },
  frog: { fur: 0x68c048, belly: 0xe8f4a8, frog: true },
  sheep: { fur: 0xfbf6ee, belly: 0xfbf6ee, ears: 'leaf', face: 0x5a4a48, woolly: true },
  dog: { fur: 0xd8a058, belly: 0xfff0dc, ears: 'flop', earColor: 0x8a5a30, tail: 0xd8a058 },
  crab: { fur: 0xf2603a, belly: 0xffb098, crab: true },
  penguin: { fur: 0x34405a, belly: 0xffffff, beak: 0xffa818, limbs: 0x34405a, feet: 0xffa818 },
  turtle: { fur: 0x86c860, belly: 0xeef0a8, shell: 0x3a8a58 },
  koala: { fur: 0xa0a8b4, belly: 0xeef0f4, ears: 'fluff', bigNose: 0x3a3a44 },
  lion: { fur: 0xf2b848, belly: 0xffe8b8, ears: 'round', mane: 0xc86a20, tail: 0xf2b848 },
  camel: { fur: 0xd8aa68, belly: 0xf4dcb0, ears: 'leaf', hump: true, long: true },
  elephant: { fur: 0x9ab0d0, belly: 0xc8d8ec, ears: 'fan', trunk: true },
  alien: { fur: 0x88e060, belly: 0xd8ffb0, antenna: true, bigEyes: true },
  astrocat: { fur: 0xffa858, belly: 0xffe8d0, ears: 'point', helmet: true },
};
export const ANIMAL_KINDS = Object.keys(ANIMALS);

/** A round friendly animal on two feet. Legs and arms swing; `body` bounces. Faces +z, about 1.5 tall. */
export function makeAnimal(kind = 'bear', outfit = 0xff8fb1, hat = null) {
  const c = ANIMALS[kind] ?? ANIMALS.bear;
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const limb = c.limbs ?? c.fur;
  const legs = [-1, 1].map((s) => {
    const b = new Bag();
    b.ball(limb, 0, -0.14, 0, 0.12, 1.2, 1, 10);
    b.ball(c.feet ?? limb, 0, -0.25, 0.08, 0.12, 0.6, 1.35, 10);
    const m = b.mesh();
    m.position.set(s * 0.15, 0.32, 0);
    body.add(m);
    return m;
  });
  const arms = [-1, 1].map((s) => {
    const b = new Bag();
    if (c.crab) { b.cyl(c.fur, s * 0.1, -0.05, 0.05, 0.05, 0.3, 1, 8, 0, 0, s * 1.2); b.ball(c.fur, s * 0.28, 0.06, 0.08, 0.15, 0.9, 0.7); b.cone(c.fur, s * 0.3, 0.24, 0.08, 0.07, 0.18, 6); }
    else { b.ball(limb, s * 0.05, -0.17, 0.02, 0.09, 2.1, 1, 10, 0, s * 0.35); b.ball(limb, s * 0.11, -0.33, 0.04, 0.085); }
    const m = b.mesh();
    m.position.set(s * 0.29, 0.72, 0);
    body.add(m);
    return m;
  });
  const b = new Bag();
  b.ball(c.fur, 0, 0.58, 0, 0.35, 1.08, 0.95, 16);
  b.ball(c.belly, 0, 0.52, 0.17, 0.26, 1.1, 0.65, 14);
  // an apron or a scarf in the guest's own colour
  b.ring(outfit, 0, 0.86, 0, 0.22, 0.28);
  b.ball(outfit, 0.06, 0.74, 0.3, 0.07, 1.7, 0.4, 8);
  if (c.shell) { b.ball(c.shell, 0, 0.6, -0.2, 0.4, 1, 0.75, 14); b.ring(0x2a6a42, 0, 0.6, -0.34, 0.24, 0.12, 0); }
  if (c.woolly) for (let k = 0; k < 12; k++) { const a = k * 0.52; b.ball(c.fur, Math.cos(a) * 0.3, 0.45 + (k % 3) * 0.14, Math.sin(a) * 0.27, 0.14, 1, 1, 8); }
  if (c.hump) b.ball(c.fur, 0, 0.82, -0.25, 0.22, 1.1, 1);
  if (c.tail !== undefined) b.ball(c.tail, 0, 0.5, -0.42, 0.11, 1, 2.4, 10);
  if (c.tail !== undefined && kind !== 'mouse') b.ball(0xfff4e8, 0, 0.5, -0.66, 0.08);
  const hy = c.long ? 1.34 : 1.16;
  if (c.long) b.cyl(c.fur, 0, 1.0, 0.1, 0.13, 0.45, 0.85, 10);
  const face = c.face ?? c.fur;
  if (c.mane) { for (let k = 0; k < 14; k++) { const a = (k / 14) * 6.283; b.ball(c.mane, Math.cos(a) * 0.34, hy + Math.sin(a) * 0.34, -0.04, 0.15, 1, 0.8, 8); } }
  b.ball(face, 0, hy, 0, 0.34, 0.95, 0.95, 18);
  if (!c.frog && !c.beak) { b.ball(c.belly, 0, hy - 0.1, 0.25, 0.16, 0.75, 0.7); if (!c.trunk) b.ball(c.bigNose ?? 0x2a1a10, 0, hy - 0.04, 0.37, c.bigNose ? 0.1 : 0.05, c.bigNose ? 1.3 : 0.8, 0.7); }
  b.ring(0x7a3428, 0, hy - 0.13, c.frog ? 0.31 : 0.35, 0.065, 0.24, 0, 0, Math.PI, Math.PI);
  const ey = c.frog ? hy + 0.28 : hy + 0.07;
  const ex = c.frog ? 0.17 : 0.13;
  const er = c.bigEyes || c.frog ? 0.1 : 0.062;
  for (const s of [-1, 1]) {
    if (c.mask) b.ball(c.mask, s * 0.14, hy + 0.06, 0.24, 0.11, 1.15, 0.6);
    if (c.frog) b.ball(c.fur, s * ex, ey, 0.1, 0.15);
    if (c.bigEyes || c.frog || c.mask) b.ball(0xffffff, s * ex, ey, 0.28, er, 1.1, 0.5);
    b.ball(0x1c1410, s * ex, ey, c.bigEyes || c.frog || c.mask ? 0.32 : 0.31, er * 0.68, 1.25, 0.6);
    b.ball(0xffffff, s * ex - 0.018, ey + 0.035, c.bigEyes || c.frog || c.mask ? 0.365 : 0.352, 0.022);
    b.ball(0xff9a9a, s * 0.22, hy - 0.09, 0.25, 0.06, 0.65, 0.45);
    const ec = c.earColor ?? c.fur;
    if (c.ears === 'round') { b.ball(ec, s * 0.24, hy + 0.28, 0, 0.12, 1, 0.6); b.ball(c.belly, s * 0.24, hy + 0.28, 0.06, 0.06, 1, 0.5); }
    if (c.ears === 'point') { b.cone(ec, s * 0.2, hy + 0.36, 0, 0.13, 0.3, 6, 0, 0, -s * 0.32); b.cone(0xffc0b0, s * 0.2, hy + 0.34, 0.05, 0.065, 0.18, 5, 0, 0, -s * 0.32); }
    if (c.ears === 'long') { b.ball(ec, s * 0.13, hy + 0.5, -0.02, 0.09, 3, 0.6, 10, 0, -s * 0.14); b.ball(0xffc0cc, s * 0.13, hy + 0.5, 0.035, 0.045, 4, 0.4, 8, 0, -s * 0.14); }
    if (c.ears === 'disc') { b.ball(ec, s * 0.28, hy + 0.27, -0.03, 0.18, 1, 0.3); b.ball(0xffc0cc, s * 0.28, hy + 0.27, 0.02, 0.11, 1, 0.3); }
    if (c.ears === 'leaf') b.ball(ec, s * 0.38, hy + 0.13, 0, 0.16, 0.45, 0.4, 10, 0, s * 0.4);
    if (c.ears === 'flop') b.ball(ec, s * 0.34, hy + 0.02, 0, 0.12, 1.9, 0.6, 10, 0, s * 0.3);
    if (c.ears === 'fluff') { b.ball(ec, s * 0.33, hy + 0.2, 0, 0.18, 1, 0.5); b.ball(0xffffff, s * 0.33, hy + 0.2, 0.08, 0.1, 1, 0.4); }
    if (c.ears === 'fan') { b.ball(ec, s * 0.43, hy + 0.05, -0.06, 0.25, 1.15, 0.2); b.ball(0xf0b0c0, s * 0.43, hy + 0.05, -0.02, 0.16, 1.15, 0.2); }
    if (c.antlers) { b.cyl(c.antlers, s * 0.14, hy + 0.42, 0, 0.03, 0.3, 0.6, 6, 0, 0, -s * 0.35); b.cyl(c.antlers, s * 0.24, hy + 0.48, 0, 0.022, 0.17, 0.6, 6, 0, 0, -s * 1.2); }
    if (c.antenna) { b.cyl(c.fur, s * 0.12, hy + 0.42, 0, 0.018, 0.3, 1, 6, 0, 0, -s * 0.35); b.ball(0xffe258, s * 0.18, hy + 0.58, 0, 0.065); }
  }
  if (c.beak) b.cone(c.beak, 0, hy - 0.04, 0.38, 0.09, 0.16, 8, Math.PI / 2);
  if (c.trunk) { for (let k = 0; k < 5; k++) b.ball(c.fur, 0, hy - 0.08 - k * 0.09, 0.32 + Math.sin(k * 0.7) * 0.14, 0.1 - k * 0.01); }
  if (hat !== null) { b.cyl(hat, 0, hy + 0.29, 0, 0.36, 0.05, 1, 16); b.cyl(hat, 0, hy + 0.4, 0, 0.2, 0.2, 0.85, 14); b.ring(0xffffff, 0, hy + 0.34, 0, 0.21, 0.13); }
  body.add(b.mesh());
  if (c.helmet) {
    const glass = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), new THREE.MeshLambertMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.22, depthWrite: false }));
    glass.position.y = hy + 0.05;
    body.add(glass);
  }
  root.scale.setScalar((c.small ?? 1) * 1.08);
  return { root, body, legs, arms };
}
