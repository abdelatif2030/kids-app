// Every product as a little model (about 0.36 tall, standing on y = 0), folded into one geometry each and drawn with
// instancing: any number on shelves, in the backpack or on a tree costs one draw call per kind.
import { THREE, mat, box, cyl, ball, cone, torus, dodeca, lathe, paintedGeometry } from './kit.js';

const c = (hex) => mat(hex);
const LEAF = 0x3fae4a;

const MAKE = {
  apple: (g) => { ball(g, 0.17, c(0xe8323c), 0, 0.17, 0, 1, 0.94, 1); cyl(g, 0.012, 0.012, 0.09, c(0x6a4020), 0, 0.36, 0, 6); ball(g, 0.06, c(LEAF), 0.06, 0.35, 0, 1.3, 0.35, 0.8, 8); ball(g, 0.035, c(0xff9a9a), -0.07, 0.23, 0.13, 1, 1.4, 0.4, 8); },
  carrot: (g) => { cone(g, 0.11, 0.34, c(0xff8a1e), 0, 0.17, 0).rotation.z = Math.PI; for (const [x, z] of [[-0.06, 0], [0.06, 0.03], [0, -0.05]]) cone(g, 0.045, 0.17, c(LEAF), x, 0.4, z, 6).rotation.z = -x * 4; },
  milk: (g) => { lathe(g, [[0, 0], [0.12, 0.01], [0.12, 0.22], [0.055, 0.31], [0.055, 0.37], [0, 0.37]], c(0xf8fbff)); cyl(g, 0.065, 0.065, 0.045, c(0x2f7ae5), 0, 0.39, 0); cyl(g, 0.123, 0.123, 0.09, c(0x7ab8ff), 0, 0.13, 0); },
  cheese: (g) => { cyl(g, 0.2, 0.2, 0.17, c(0xffc62e), 0, 0.09, 0, 3); for (const [x, y, z, r] of [[0.02, 0.18, 0.03, 0.045], [-0.05, 0.18, -0.05, 0.03], [0.1, 0.09, 0.02, 0.035]]) ball(g, r, c(0xe89a10), x, y, z, 1, 0.5, 1, 8); },
  tomato: (g) => { ball(g, 0.165, c(0xf0402a), 0, 0.15, 0, 1.08, 0.86, 1.08); for (let i = 0; i < 5; i++) { const a = i * 1.256; cone(g, 0.03, 0.11, c(LEAF), Math.cos(a) * 0.05, 0.29, Math.sin(a) * 0.05, 5).rotation.set(Math.sin(a) * 1.3, 0, -Math.cos(a) * 1.3); } },
  berry: (g) => { lathe(g, [[0, 0], [0.07, 0.05], [0.14, 0.18], [0.14, 0.25], [0.09, 0.3], [0, 0.31]], c(0xf2305a)); for (let i = 0; i < 9; i++) { const a = i * 2.4; ball(g, 0.016, c(0xffe36a), Math.cos(a) * 0.12, 0.13 + (i % 3) * 0.05, Math.sin(a) * 0.12, 1, 1, 1, 6); } for (let i = 0; i < 4; i++) { const a = i * 1.57; ball(g, 0.055, c(LEAF), Math.cos(a) * 0.07, 0.31, Math.sin(a) * 0.07, 1.2, 0.35, 0.6, 8).rotation.y = -a; } },
  juice: (g) => { box(g, 0.2, 0.3, 0.14, c(0xff6a8a), 0, 0.15, 0); box(g, 0.202, 0.1, 0.142, c(0xfff0f4), 0, 0.14, 0); ball(g, 0.04, c(0xf2305a), 0, 0.14, 0.072, 1, 1, 0.3, 8); cyl(g, 0.016, 0.016, 0.18, c(0x2fd0b4), 0.05, 0.36, 0, 6).rotation.z = -0.35; },
  icecream: (g) => { cone(g, 0.1, 0.22, c(0xe0a050), 0, 0.11, 0).rotation.z = Math.PI; ball(g, 0.11, c(0xff9ac0), 0, 0.25, 0); ball(g, 0.085, c(0xfff2d8), 0, 0.36, 0); ball(g, 0.035, c(0xe8323c), 0, 0.45, 0, 1, 1, 1, 8); },
  cocoa: (g) => { cyl(g, 0.13, 0.11, 0.22, c(0x8a5ac8), 0, 0.11, 0); cyl(g, 0.11, 0.11, 0.02, c(0x6a3a20), 0, 0.222, 0); torus(g, 0.07, 0.022, c(0x8a5ac8), 0.14, 0.12, 0); ball(g, 0.04, c(0xfff6e8), -0.02, 0.24, 0.02, 1.2, 0.6, 1, 8); },
  coconut: (g) => { ball(g, 0.18, c(0x8a5a30), 0, 0.17, 0); ball(g, 0.15, c(0xfff8ee), 0, 0.27, 0, 1, 0.45, 1); cyl(g, 0.016, 0.016, 0.2, c(0xff5a8a), 0.06, 0.38, 0, 6).rotation.z = -0.4; },
  kelp: (g) => { for (const [x, h, r] of [[-0.08, 0.34, 0.25], [0, 0.42, 0], [0.08, 0.3, -0.3]]) ball(g, 0.5 * h, c(0x2aa860), x, h / 2, 0, 0.28, 1, 0.14, 10).rotation.z = r; cyl(g, 0.11, 0.11, 0.07, c(0xd8c090), 0, 0.04, 0); },
  chips: (g) => { box(g, 0.25, 0.32, 0.12, c(0x2a8ad8), 0, 0.17, 0); box(g, 0.27, 0.04, 0.05, c(0x1a5a9a), 0, 0.34, 0); cyl(g, 0.07, 0.07, 0.02, c(0x8ae060), 0, 0.17, 0.065).rotation.x = Math.PI / 2; },
  banana: (g) => { for (const [x, r] of [[-0.06, -0.25], [0.05, 0.15]]) { const t = torus(g, 0.17, 0.05, c(0xffd52e), x, 0.23, 0, 2.2, 16); t.rotation.z = -2.7 + r; ball(g, 0.04, c(0x6a4a10), x, 0.34, 0, 1, 1, 1, 6); } },
  honey: (g) => { lathe(g, [[0, 0], [0.12, 0.01], [0.16, 0.11], [0.13, 0.22], [0.09, 0.25], [0, 0.25]], c(0xffa810)); cyl(g, 0.11, 0.11, 0.06, c(0xe8e0d0), 0, 0.28, 0); ball(g, 0.06, c(0xfff0c0), 0, 0.12, 0.13, 1, 1, 0.4, 8); },
  smoothie: (g) => { cyl(g, 0.13, 0.09, 0.3, c(0xffb84a), 0, 0.15, 0); cyl(g, 0.135, 0.135, 0.03, c(0xffffff), 0, 0.31, 0); cyl(g, 0.018, 0.018, 0.22, c(0x8a5ac8), 0.03, 0.4, 0, 6).rotation.z = -0.3; torus(g, 0.05, 0.015, c(0xffd52e), -0.1, 0.33, 0); },
  mushroom: (g) => { cyl(g, 0.065, 0.09, 0.18, c(0xfff0d8), 0, 0.09, 0); ball(g, 0.18, c(0xd8406a), 0, 0.2, 0, 1, 0.65, 1); for (const [x, y, z] of [[0, 0.315, 0], [0.1, 0.27, 0.08], [-0.11, 0.27, 0.03], [0.02, 0.26, -0.13]]) ball(g, 0.033, c(0xffffff), x, y, z, 1, 0.45, 1, 8); },
  crystal: (g) => { for (const [x, h, r] of [[0, 0.34, 0], [-0.09, 0.22, 0.4], [0.09, 0.25, -0.35]]) { cyl(g, 0.055, 0.07, h * 0.7, c(0x7ae8ff), x, h * 0.35, 0, 6).rotation.z = r * 0.5; cone(g, 0.055, h * 0.35, c(0xc8f8ff), x - Math.sin(r * 0.5) * h * 0.5, h * 0.84, 0, 6).rotation.z = r * 0.5; } },
  candy: (g) => { ball(g, 0.13, c(0xb46aff), 0, 0.15, 0); for (const s of [-1, 1]) cone(g, 0.09, 0.12, c(0x7ae8ff), s * 0.18, 0.15, 0, 8).rotation.z = s * Math.PI / 2; torus(g, 0.132, 0.015, c(0xffffff), 0, 0.15, 0).rotation.y = 0.6; },
  cell: (g) => { cyl(g, 0.11, 0.11, 0.3, c(0x2a3050), 0, 0.15, 0); cyl(g, 0.115, 0.115, 0.17, c(0x7aff6a), 0, 0.15, 0); cyl(g, 0.045, 0.045, 0.05, c(0xd8d8e8), 0, 0.32, 0); },
  gear: (g) => { cyl(g, 0.13, 0.13, 0.08, c(0x9aa8c0), 0, 0.18, 0).rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const a = i * 0.785; box(g, 0.07, 0.07, 0.075, c(0x9aa8c0), Math.cos(a) * 0.15, 0.18 + Math.sin(a) * 0.15, 0).rotation.z = a; } cyl(g, 0.05, 0.05, 0.09, c(0x4a5470), 0, 0.18, 0).rotation.x = Math.PI / 2; },
  paint: (g) => { cyl(g, 0.13, 0.13, 0.24, c(0xe8ecf4), 0, 0.12, 0); cyl(g, 0.132, 0.132, 0.11, c(0xff4a8a), 0, 0.11, 0); cyl(g, 0.115, 0.115, 0.02, c(0x2ad0ff), 0, 0.245, 0); torus(g, 0.13, 0.012, c(0x8a94a8), 0, 0.24, 0, Math.PI); },
  toy: (g) => { box(g, 0.22, 0.17, 0.16, c(0xff7a3a), 0, 0.15, 0); box(g, 0.19, 0.15, 0.15, c(0x8ae0ff), 0, 0.32, 0); for (const s of [-1, 1]) { box(g, 0.065, 0.08, 0.1, c(0x3a4a8a), s * 0.065, 0.035, 0); box(g, 0.05, 0.13, 0.07, c(0x3a4a8a), s * 0.14, 0.15, 0); ball(g, 0.025, c(0x1a2040), s * 0.045, 0.33, 0.08, 1, 1, 0.5, 8); } cyl(g, 0.01, 0.01, 0.08, c(0x9aa8c0), 0, 0.43, 0, 6); ball(g, 0.03, c(0xffd52e), 0, 0.48, 0, 1, 1, 1, 8); },
  ball: (g) => { ball(g, 0.18, c(0xf6f8ff), 0, 0.18, 0); for (const [x, y, z] of [[0, 0.355, 0], [0, 0.18, 0.175], [0.17, 0.2, 0], [-0.17, 0.2, 0], [0, 0.2, -0.175]]) dodeca(g, 0.05, c(0x2a3a6a), x * 0.96, y * 0.98, z * 0.96); },
  fluff: (g) => { for (const [x, y, z, r] of [[0, 0.14, 0, 0.14], [-0.11, 0.11, 0, 0.1], [0.12, 0.12, 0.02, 0.1], [0.02, 0.25, 0, 0.1], [0, 0.1, 0.1, 0.09]]) ball(g, r, c(0xeef6ff), x, y, z, 1, 1, 1, 10); },
  floss: (g) => { cyl(g, 0.018, 0.025, 0.2, c(0xfff0d0), 0, 0.1, 0, 6); for (const [x, y, r] of [[0, 0.3, 0.14], [-0.08, 0.25, 0.09], [0.09, 0.27, 0.09], [0.01, 0.41, 0.09]]) ball(g, r, c(0xff9ad8), x, y, 0, 1, 1, 1, 10); },
  pear: (g) => { lathe(g, [[0, 0], [0.11, 0.02], [0.16, 0.12], [0.11, 0.21], [0.075, 0.28], [0.06, 0.33], [0, 0.35]], c(0xb8e03a)); cyl(g, 0.012, 0.012, 0.09, c(0x6a4020), 0, 0.39, 0, 6); ball(g, 0.06, c(LEAF), 0.07, 0.39, 0, 1.3, 0.35, 0.8, 8); },
  balloon: (g) => { cyl(g, 0.006, 0.006, 0.22, c(0xffffff), 0, 0.11, 0, 5); ball(g, 0.16, c(0xff4a6a), 0, 0.39, 0, 1, 1.22, 1); cone(g, 0.04, 0.05, c(0xff4a6a), 0, 0.2, 0, 8); ball(g, 0.04, c(0xffc0d0), -0.06, 0.46, 0.13, 1, 1.4, 0.4, 8); },
  paper: (g) => { [0xffd52e, 0x2fd0b4, 0xff6aa8, 0x8a6aff].forEach((col, i) => box(g, 0.3, 0.035, 0.22, c(col), (i % 2) * 0.02, 0.025 + i * 0.04, 0).rotation.y = (i - 1.5) * 0.18); },
  hat: (g) => { cone(g, 0.15, 0.34, c(0x8a6aff), 0, 0.18, 0, 16); torus(g, 0.108, 0.018, c(0xffd52e), 0, 0.1, 0).rotation.x = Math.PI / 2; torus(g, 0.055, 0.016, c(0x2fd0b4), 0, 0.23, 0).rotation.x = Math.PI / 2; ball(g, 0.05, c(0xff5a8a), 0, 0.37, 0, 1, 1, 1, 10); },
  melon: (g) => { ball(g, 0.19, c(0x2a9a3a), 0, 0.17, 0, 1.15, 0.9, 1); for (let i = 0; i < 4; i++) torus(g, 0.19, 0.014, c(0x155a20), 0, 0.17, 0, Math.PI, 18).rotation.y = i * 0.8; },
  corn: (g) => { lathe(g, [[0, 0.04], [0.09, 0.08], [0.1, 0.22], [0.06, 0.34], [0, 0.38]], mat(0xffd52e, { flat: true }), 0, 0, 0, 9); for (const s of [-1, 1]) ball(g, 0.14, c(LEAF), s * 0.08, 0.13, 0, 0.35, 1, 0.55, 8).rotation.z = -s * 0.35; },
  popcorn: (g) => { cyl(g, 0.14, 0.1, 0.24, c(0xe8323c), 0, 0.12, 0, 8); cyl(g, 0.132, 0.108, 0.2, c(0xfff8f0), 0, 0.12, 0, 4); for (const [x, y, z] of [[0, 0.3, 0], [0.08, 0.27, 0.04], [-0.08, 0.27, 0.03], [0, 0.27, -0.08], [0.03, 0.26, 0.09], [0.02, 0.35, 0.02]]) ball(g, 0.058, c(0xffefb0), x, y, z, 1, 1, 1, 8); },
};

export const ITEM_COLORS = { apple: 0xe8323c, carrot: 0xff8a1e, milk: 0x7ab8ff, cheese: 0xffc62e, tomato: 0xf0402a, berry: 0xf2305a, juice: 0xff6a8a, icecream: 0xff9ac0, cocoa: 0x8a5ac8, coconut: 0x8a5a30, kelp: 0x2aa860, chips: 0x2a8ad8, banana: 0xffd52e, honey: 0xffa810, smoothie: 0xffb84a, mushroom: 0xd8406a, crystal: 0x7ae8ff, candy: 0xb46aff, cell: 0x7aff6a, gear: 0x9aa8c0, paint: 0xff4a8a, toy: 0xff7a3a, ball: 0x6a7ac8, fluff: 0xcfe4ff, floss: 0xff9ad8, pear: 0xb8e03a, balloon: 0xff4a6a, paper: 0x2fd0b4, hat: 0x8a6aff, melon: 0x2a9a3a, corn: 0xffd52e, popcorn: 0xffefb0 };

const geos = new Map();
export function itemGeometry(id) {
  let g = geos.get(id);
  if (!g) {
    const root = new THREE.Group();
    (MAKE[id] || MAKE.apple)(root);
    geos.set(id, (g = paintedGeometry(root)));
  }
  return g;
}

/** All product instances of one frame: begin(), put(kind, x, y, z, scale, turn) as often as needed, end(). */
export class ItemBatch {
  constructor(scene) {
    this.scene = scene;
    this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.02, emissive: 0x222222 });
    this.meshes = new Map();
    this.dummy = new THREE.Object3D();
  }
  begin() { for (const m of this.meshes.values()) m.count = 0; }
  put(kind, x, y, z, scale = 1, turn = 0) {
    let m = this.meshes.get(kind);
    if (!m) {
      m = new THREE.InstancedMesh(itemGeometry(kind), this.mat, 160);
      m.count = 0;
      m.frustumCulled = false;
      m.castShadow = true;
      this.scene.add(m);
      this.meshes.set(kind, m);
    }
    if (m.count >= 160) return;
    const d = this.dummy;
    d.position.set(x, y, z);
    d.scale.setScalar(scale);
    d.rotation.set(0, turn, 0);
    d.updateMatrix();
    m.setMatrixAt(m.count++, d.matrix);
  }
  end() { for (const m of this.meshes.values()) m.instanceMatrix.needsUpdate = true; }
}
