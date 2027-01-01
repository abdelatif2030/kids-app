// The things a child walks up to: what grows (trees, beds, wells, bins), the machines, the shelves, the tills, the
// build circles, the helper drone and each station's own gadgets. Each maker returns { g, slots?, ... }: `slots` are
// the places where its products are drawn.
import { THREE, mat, glow, flatMat, box, rbox, cyl, ball, cone, torus, dodeca, lathe, canvasTex } from './kit.js';
import { ITEM_COLORS } from './items.js';
import { mergeRigid } from '../../cozy_kit/merge_static.js';

const STEEL = 0xd8def0;
const NAVY = 0x2a3260;
const WOOD = 0xb87840;
const LEAF = 0x46b84a;
const LEAF2 = 0x6ad05a;
const SOIL = 0x6a4430;

const icons = new Map();
/** A round sign with a product's picture, hung over machines and shelves. */
export function iconSprite(icon, color, size = 0.62) {
  let m = icons.get(`${icon}|${color}`);
  if (!m) {
    const tex = canvasTex(128, 128, (x) => {
      x.fillStyle = '#ffffff';
      x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill();
      x.lineWidth = 11;
      x.strokeStyle = `#${color.toString(16).padStart(6, '0')}`;
      x.beginPath(); x.arc(64, 64, 55, 0, 7); x.stroke();
      x.font = '68px sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillStyle = '#222';
      x.fillText(icon, 64, 69);
    });
    icons.set(`${icon}|${color}`, (m = new THREE.SpriteMaterial({ map: tex, depthWrite: false })));
  }
  const s = new THREE.Sprite(m);
  s.scale.setScalar(size);
  return s;
}

const grid = (cols, rows, dx, dz, y, ox = 0, oz = 0) => Array.from({ length: cols * rows }, (_, i) => [ox + (i % cols - (cols - 1) / 2) * dx, y, oz + (Math.floor(i / cols) - (rows - 1) / 2) * dz]);

function planter(g, w, d, col = STEEL, dirt = SOIL) {
  rbox(g, w, 0.42, d, mat(col, { rough: 0.35, metal: 0.25 }), 0, 0.21, 0, 0.16);
  rbox(g, w - 0.18, 0.08, d - 0.18, mat(dirt, { rough: 1 }), 0, 0.43, 0, 0.1);
  box(g, w - 0.35, 0.08, 0.04, glow(0x7affc8, 0.9), 0, 0.22, d / 2 + 0.005);
}
function bush(g, x, y, z, r, col = LEAF) {
  for (const [dx, dy, dz, k] of [[0, 0, 0, 1], [-0.7, -0.2, 0.15, 0.72], [0.72, -0.15, 0, 0.75], [0.1, 0.45, -0.2, 0.7], [-0.2, -0.1, 0.55, 0.6]]) ball(g, r * k, mat(dy > 0 ? LEAF2 : col, { rough: 0.85 }), x + dx * r, y + dy * r, z + dz * r, 1, 0.92, 1, 12);
}

const SOURCE = {
  tree(g) {
    planter(g, 1.6, 1.2);
    cyl(g, 0.11, 0.18, 1.0, mat(WOOD, { rough: 0.9 }), 0, 0.9, -0.15, 9);
    bush(g, 0, 1.75, -0.2, 0.62);
    return [[-0.5, 1.5, 0.3], [0.5, 1.55, 0.32], [0, 1.75, 0.43], [-0.28, 2.02, 0.28], [0.3, 2.05, 0.25], [-0.62, 1.85, 0.08], [0.65, 1.85, 0.05], [0.05, 1.32, 0.33], [-0.45, 0.46, 0.32], [0.45, 0.46, 0.32]];
  },
  bed(g) {
    planter(g, 1.8, 1.25);
    for (const [x, , z] of grid(5, 2, 0.32, 0.5, 0)) bush(g, x, 0.52, z - 0.12, 0.13);
    return grid(5, 2, 0.32, 0.5, 0.48, 0, 0.05);
  },
  vine(g) {
    planter(g, 1.8, 1.0);
    for (const x of [-0.75, 0.75]) cyl(g, 0.04, 0.04, 1.6, mat(WOOD), x, 1.1, -0.2, 8);
    for (const y of [0.9, 1.35, 1.8]) box(g, 1.55, 0.04, 0.04, mat(WOOD), 0, y, -0.2);
    for (let i = 0; i < 9; i++) bush(g, -0.6 + (i % 3) * 0.6, 0.75 + Math.floor(i / 3) * 0.45, -0.3, 0.18);
    return grid(5, 2, 0.33, 0.01, 0).map((_, i) => [-0.66 + (i % 5) * 0.33, 0.75 + Math.floor(i / 5) * 0.55, -0.06]);
  },
  bush(g) {
    planter(g, 1.7, 1.2, 0xeef6ff, 0xdfeeff);
    bush(g, -0.3, 0.78, -0.15, 0.4, 0x3a9a7a);
    bush(g, 0.42, 0.68, -0.05, 0.3, 0x3a9a7a);
    return [[-0.65, 0.8, 0.22], [-0.3, 0.95, 0.28], [0.05, 0.75, 0.3], [0.4, 0.8, 0.27], [0.65, 0.62, 0.2], [-0.45, 0.55, 0.32], [-0.1, 0.5, 0.38], [0.25, 0.5, 0.36], [0.55, 0.45, 0.4], [-0.7, 0.45, 0.35]];
  },
  palm(g) {
    planter(g, 1.6, 1.2, 0xffe2a8, 0xf0c878);
    for (let i = 0; i < 6; i++) cyl(g, 0.11 - i * 0.008, 0.13 - i * 0.008, 0.34, mat(i % 2 ? 0xa86a38 : 0xc08048, { rough: 1 }), Math.sin(i * 0.35) * 0.14, 0.6 + i * 0.3, -0.3, 8);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const leaf = ball(g, 0.5, mat(i % 2 ? LEAF : LEAF2), 0.14 + Math.cos(a) * 0.48, 2.28, -0.3 + Math.sin(a) * 0.48, 1.25, 0.09, 0.4, 10);
      leaf.rotation.set(0, -a, -0.35);
    }
    return [[-0.05, 2.02, -0.1], [0.28, 2.0, -0.14], [0.12, 1.94, -0.04], ...grid(4, 2, 0.34, 0.32, 0.47, 0, 0.18)];
  },
  kelp(g) {
    planter(g, 1.8, 1.2, 0x8ad8f0, 0x2a7ab0);
    for (let i = 0; i < 9; i++) ball(g, 0.5, mat(i % 2 ? 0x2aa860 : 0x52d080), -0.72 + i * 0.18, 0.86 + (i % 3) * 0.1, -0.28 + (i % 2) * 0.12, 0.13, 1.0 + (i % 3) * 0.2, 0.09, 8).rotation.z = Math.sin(i * 2) * 0.22;
    return grid(5, 2, 0.32, 0.3, 0.47, 0, 0.22);
  },
  kettle(g) {
    rbox(g, 1.5, 0.5, 1.1, mat(WOOD, { rough: 0.8 }), 0, 0.25, 0, 0.14);
    lathe(g, [[0, 0.5], [0.44, 0.55], [0.54, 0.86], [0.42, 1.2], [0.2, 1.3], [0, 1.32]], mat(0xe8604a, { metal: 0.45, rough: 0.25 }), 0, 0, -0.18);
    torus(g, 0.22, 0.05, mat(NAVY), -0.52, 0.94, -0.18).rotation.z = 0.2;
    cone(g, 0.11, 0.42, mat(0xe8604a, { metal: 0.45, rough: 0.25 }), 0.58, 1.05, -0.18).rotation.z = -1.0;
    ball(g, 0.09, mat(0xffc62e, { metal: 0.6, rough: 0.2 }), 0, 1.38, -0.18);
    return grid(5, 2, 0.28, 0.28, 0.52, 0, 0.34);
  },
  banana(g) {
    planter(g, 1.7, 1.2);
    cyl(g, 0.09, 0.15, 1.5, mat(0x8ab84a), 0, 1.15, -0.3, 8);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const l = ball(g, 0.62, mat(i % 2 ? LEAF : LEAF2), Math.cos(a) * 0.55, 1.95 + (i % 2) * 0.16, -0.3 + Math.sin(a) * 0.4, 1.25, 0.07, 0.42, 10);
      l.rotation.set(0, -a, -0.4);
    }
    return [[-0.2, 1.6, -0.12], [0.18, 1.55, -0.1], [0, 1.4, -0.08], [0.02, 1.76, -0.08], ...grid(3, 2, 0.4, 0.3, 0.47, 0, 0.2)];
  },
  hive(g) {
    planter(g, 1.6, 1.2);
    cyl(g, 0.08, 0.12, 0.8, mat(WOOD), 0, 0.8, -0.3, 8);
    for (const [r, y] of [[0.36, 1.25], [0.46, 1.46], [0.48, 1.68], [0.4, 1.9], [0.24, 2.08]]) torus(g, r * 0.6, r * 0.45, mat(0xffb41e, { rough: 0.6 }), 0, y, -0.3).rotation.x = Math.PI / 2;
    ball(g, 0.13, mat(0x4a2a10), 0, 1.5, 0.12, 1, 1, 0.5);
    for (const [x, y, z] of [[-0.7, 1.7, 0], [0.72, 1.45, 0.1], [0.5, 2.25, -0.2]]) { ball(g, 0.09, mat(0xffd52e), x, y, z, 1.25, 1, 1); torus(g, 0.082, 0.018, mat(DARK_B), x, y, z).rotation.y = Math.PI / 2; ball(g, 0.07, mat(0xeaf8ff, { opacity: 0.7 }), x, y + 0.1, z, 0.8, 0.35, 1.2); }
    return grid(5, 2, 0.3, 0.3, 0.47, 0, 0.24);
  },
  mush(g) {
    planter(g, 1.8, 1.25, 0x5a4a8a, 0x2a1a4a);
    for (const [x, z, h, r, col] of [[-0.5, -0.2, 0.75, 0.42, 0xd8406a], [0.4, -0.3, 1.05, 0.52, 0x9a4ad8], [0.05, 0.05, 0.4, 0.25, 0xff7ab0]]) {
      cyl(g, r * 0.26, r * 0.34, h, mat(0xfff0d8), x, 0.42 + h / 2, z, 10);
      ball(g, r, mat(col, { glow: 0.22 }), x, 0.42 + h, z, 1, 0.55, 1);
      for (let i = 0; i < 5; i++) ball(g, r * 0.13, glow(0xfff4ff, 0.8), x + Math.cos(i * 1.26) * r * 0.62, 0.42 + h + r * 0.36, z + Math.sin(i * 1.26) * r * 0.62, 1, 0.4, 1, 8);
    }
    return grid(5, 2, 0.32, 0.26, 0.47, 0, 0.33);
  },
  crystals(g) {
    planter(g, 1.8, 1.25, 0x5a4a8a, 0x3a2a6a);
    for (const [x, z, h, a, col] of [[-0.5, -0.2, 1.1, 0.25, 0x7ae8ff], [0.1, -0.3, 1.45, -0.08, 0xb48aff], [0.55, -0.15, 0.9, -0.35, 0xff8ae0], [-0.1, 0.05, 0.6, 0.45, 0x7ae8ff]]) {
      const c = cyl(g, 0.13, 0.17, h, mat(col, { glow: 0.55, rough: 0.15, flat: true }), x, 0.4 + h / 2, z, 6);
      c.rotation.z = a * 0.6;
      cone(g, 0.13, 0.24, mat(col, { glow: 0.8, flat: true }), x - Math.sin(a * 0.6) * (h / 2 + 0.1), 0.4 + h + 0.1, z, 6).rotation.z = a * 0.6;
    }
    return grid(5, 2, 0.32, 0.26, 0.47, 0, 0.33);
  },
  gearbin: (g) => hopper(g, 0x6a7ac8, 'gear'),
  paintbin: (g) => hopper(g, 0xff4a8a, 'paint'),
  ballbin: (g) => hopper(g, 0x2fd0b4, 'ball'),
  paperbin: (g) => hopper(g, 0xffb627, 'paper'),
  pump(g) {
    rbox(g, 1.6, 0.4, 1.1, mat(0x8a3ac8), 0, 0.2, 0, 0.14);
    cyl(g, 0.22, 0.22, 1.2, mat(0x2fd0b4, { metal: 0.4, rough: 0.25 }), -0.55, 1.0, -0.2);
    ball(g, 0.22, mat(0x2fd0b4, { metal: 0.4, rough: 0.25 }), -0.55, 1.6, -0.2);
    torus(g, 0.4, 0.05, mat(NAVY), -0.15, 1.55, -0.2, Math.PI);
    cyl(g, 0.03, 0.03, 1.1, mat(STEEL), 0.25, 0.95, -0.2, 6);
    return [[0.25, 1.45, -0.2], [0.55, 1.2, -0.25], [0.0, 1.15, -0.3], [0.55, 0.7, -0.05], [0.2, 0.75, 0.05], [-0.15, 0.6, 0.2], [0.65, 0.42, 0.3], [0.32, 0.42, 0.35], [0, 0.42, 0.38], [-0.32, 0.42, 0.38]];
  },
  puff(g) {
    planter(g, 1.7, 1.2, 0xffffff, 0xcfe4ff);
    for (const [x, y, z, r] of [[-0.35, 1.5, -0.25, 0.42], [0.25, 1.65, -0.25, 0.5], [0.65, 1.42, -0.2, 0.32], [-0.68, 1.34, -0.2, 0.28], [0, 1.35, -0.1, 0.35]]) ball(g, r, mat(0xffffff, { rough: 1, glow: 0.12, glowColor: 0xbfdcff }), x, y, z);
    cyl(g, 0.06, 0.1, 0.8, mat(0xcfe4ff), 0, 0.85, -0.3, 8);
    return grid(5, 2, 0.31, 0.32, 0.47, 0, 0.2);
  },
  rainbow(g) {
    planter(g, 1.6, 1.2, 0xffffff, 0xffd8ee);
    cyl(g, 0.1, 0.16, 0.9, mat(0xffffff), 0, 0.85, -0.2, 8);
    [0xff6a8a, 0xffb627, 0xfff06a, 0x6ae08a, 0x6ac8ff, 0xb48aff].forEach((col, i) => { const a = i * 1.047; ball(g, 0.3, mat(col, { rough: 0.8 }), Math.cos(a) * 0.35, 1.6 + Math.sin(a) * 0.28, -0.3); });
    ball(g, 0.42, mat(0x8ae0b0), 0, 1.6, -0.35);
    return [[-0.45, 1.45, 0.05], [0.45, 1.5, 0.05], [0, 1.85, 0.08], [0, 1.35, 0.12], [-0.25, 1.75, 0.05], [0.28, 1.74, 0.05], ...grid(4, 1, 0.34, 0.3, 0.47, 0, 0.3)];
  },
  melons(g) {
    planter(g, 1.9, 1.3);
    for (let i = 0; i < 8; i++) ball(g, 0.16, mat(LEAF), -0.75 + i * 0.21, 0.52, -0.35 + (i % 2) * 0.25, 1.3, 0.35, 1);
    return grid(4, 2, 0.4, 0.44, 0.45);
  },
  corn(g) {
    planter(g, 1.8, 1.2);
    for (let i = 0; i < 7; i++) {
      const x = -0.68 + i * 0.23;
      const z = -0.32 + (i % 2) * 0.18;
      cyl(g, 0.025, 0.035, 1.25, mat(0x8ab84a), x, 1.05, z, 6);
      for (const s of [-1, 1]) ball(g, 0.3, mat(LEAF2), x + s * 0.12, 1.0 + s * 0.15, z, 0.65, 0.07, 0.2, 8).rotation.z = s * 0.7;
      cone(g, 0.05, 0.22, mat(0xe8c85a), x, 1.78, z, 6);
    }
    return grid(5, 2, 0.3, 0.28, 0.47, 0, 0.26);
  },
};
const DARK_B = 0x2a1a10;

function hopper(g, col, item) {
  const m = mat(col, { metal: 0.35, rough: 0.35 });
  for (const x of [-0.6, 0.6]) for (const z of [-0.35, 0.25]) cyl(g, 0.06, 0.06, 0.5, mat(NAVY), x, 0.25, z, 8);
  rbox(g, 1.5, 0.16, 1.0, m, 0, 0.55, -0.05, 0.1);
  for (const x of [-0.72, 0.72]) box(g, 0.08, 0.3, 0.95, m, x, 0.75, -0.05);
  box(g, 1.44, 0.3, 0.08, m, 0, 0.75, -0.5);
  box(g, 1.44, 0.12, 0.06, m, 0, 0.68, 0.43);
  cyl(g, 0.22, 0.5, 0.65, mat(STEEL, { metal: 0.5, rough: 0.25 }), 0, 1.65, -0.35, 10);
  box(g, 1.3, 0.04, 0.04, glow(0x7affc8, 1), 0, 0.55, 0.47);
  const s = iconSprite({ gear: '⚙️', paint: '🎨', ball: '⚽', paper: '📄' }[item], col, 0.55);
  s.position.set(0, 2.3, -0.35);
  g.add(s);
  return grid(5, 2, 0.28, 0.36, 0.66, 0, -0.02);
}

export function makeSource(s) {
  const g = new THREE.Group();
  const slots = SOURCE[s.plant] ? SOURCE[s.plant](g) : SOURCE.bed(g);
  mergeRigid(g);
  return { g, slots };
}

export function makeMaker(m) {
  const g = new THREE.Group();
  const col = ITEM_COLORS[m.out];
  const body = mat(col, { metal: 0.25, rough: 0.35 });
  const steel = mat(STEEL, { metal: 0.6, rough: 0.25 });
  rbox(g, 1.7, 0.75, 1.15, mat(0xf2f5ff, { rough: 0.35 }), 0, 0.38, -0.05, 0.18);
  rbox(g, 1.74, 0.16, 1.18, body, 0, 0.8, -0.05, 0.18);
  lathe(g, [[0, 0.85], [0.4, 0.9], [0.46, 1.4], [0.32, 1.75], [0, 1.82]], mat(0xe8fbff, { rough: 0.05, metal: 0.4, opacity: 0.4 }), -0.25, 0, -0.2);
  torus(g, 0.42, 0.05, steel, -0.25, 0.93, -0.2).rotation.x = Math.PI / 2;
  torus(g, 0.34, 0.05, body, -0.25, 1.73, -0.2).rotation.x = Math.PI / 2;
  cyl(g, 0.12, 0.12, 0.7, steel, 0.52, 1.2, -0.35);
  ball(g, 0.16, body, 0.52, 1.58, -0.35);
  box(g, 0.5, 0.22, 0.04, mat(0x101838, { rough: 0.2 }), -0.35, 0.45, 0.55);
  rbox(g, 0.75, 0.1, 0.4, steel, 0.4, 0.46, 0.6, 0.06);
  mergeRigid(g);
  // the parts that move: a turning paddle inside the jar and a work light
  const spin = new THREE.Group();
  spin.position.set(-0.25, 1.22, -0.2);
  for (let i = 0; i < 3; i++) { const a = i * 2.09; ball(spin, 0.12, glow(col, 0.5), Math.cos(a) * 0.2, Math.sin(a * 2) * 0.12, Math.sin(a) * 0.2); }
  box(spin, 0.05, 0.6, 0.05, steel, 0, 0, 0);
  g.add(spin);
  const light = ball(g, 0.09, new THREE.MeshStandardMaterial({ color: 0x5affa0, emissive: 0x2aff70, emissiveIntensity: 0.2 }), 0.52, 1.8, -0.35);
  const sign = iconSprite(ITEM_ICON(m.out), col, 0.72);
  sign.position.set(-0.25, 2.4, -0.2);
  g.add(sign);
  return { g, spin, light, sign, tray: grid(3, 2, 0.24, 0.17, 0.52, 0.4, 0.6) };
}
let ITEM_ICON = () => '';
export const setIcons = (f) => { ITEM_ICON = f; };

export function makeShelf(item, awning) {
  const g = new THREE.Group();
  const col = ITEM_COLORS[item];
  const wood = mat(0xf4e4c8, { rough: 0.6 });
  rbox(g, 1.7, 0.45, 0.85, mat(awning, { rough: 0.5 }), 0, 0.23, 0, 0.1);
  box(g, 1.72, 0.07, 0.87, mat(0xffffff), 0, 0.47, 0);
  box(g, 1.55, 0.06, 0.38, wood, 0, 0.9, -0.24);
  for (const x of [-0.8, 0.8]) cyl(g, 0.035, 0.035, 1.35, mat(STEEL, { metal: 0.6, rough: 0.25 }), x, 1.1, -0.36, 8);
  for (let i = 0; i < 7; i++) {
    const x = -0.75 + i * 0.25;
    const m = mat(i % 2 ? 0xffffff : awning, { rough: 0.7 });
    box(g, 0.25, 0.05, 0.62, m, x, 1.86, -0.18).rotation.x = 0.38;
    ball(g, 0.125, m, x, 1.72, 0.11, 1, 0.8, 0.25, 10);
  }
  box(g, 1.5, 0.05, 0.03, glow(0xfff2b0, 1), 0, 0.3, 0.44);
  mergeRigid(g);
  const sign = iconSprite(ITEM_ICON(item), col, 0.6);
  sign.position.set(0, 2.38, -0.3);
  g.add(sign);
  const slots = [...Array.from({ length: 5 }, (_, i) => [-0.6 + i * 0.3, 0.5, 0.18]), ...Array.from({ length: 5 }, (_, i) => [-0.6 + i * 0.3, 0.93, -0.24])];
  const dust = new THREE.Group();
  for (let i = 0; i < 22; i++) dodeca(dust, 0.1 + (i % 3) * 0.06, mat(0xd8905a, { rough: 1, opacity: 0.8 }), -0.75 + ((i * 37) % 100) / 66, 0.5 + ((i * 53) % 100) / 80, -0.3 + ((i * 71) % 100) / 140);
  dust.visible = false;
  g.add(dust);
  return { g, slots, sign, dust };
}

export function makeTill(trim) {
  const g = new THREE.Group();
  rbox(g, 2.3, 0.86, 0.9, mat(0xf6f8ff, { rough: 0.3 }), 0, 0.43, 0, 0.14);
  rbox(g, 2.36, 0.12, 0.96, mat(trim, { rough: 0.35, metal: 0.2 }), 0, 0.9, 0, 0.14);
  box(g, 1.35, 0.05, 0.55, mat(0x23263a, { rough: 0.8 }), -0.35, 0.97, 0);
  box(g, 2.0, 0.06, 0.03, glow(0x7af0ff, 1), 0, 0.2, 0.46);
  rbox(g, 0.5, 0.18, 0.5, mat(NAVY), 0.72, 1.03, -0.05, 0.06);
  cyl(g, 0.04, 0.04, 0.3, mat(STEEL), 0.72, 1.22, -0.12, 8);
  const screen = rbox(g, 0.52, 0.06, 0.36, mat(NAVY), 0.72, 1.48, -0.14, 0.02);
  screen.rotation.x = Math.PI / 2 - 0.25;
  mergeRigid(g);
  const face = box(g, 0.42, 0.28, 0.02, new THREE.MeshStandardMaterial({ color: 0x2a6ae8, emissive: 0x2a8aff, emissiveIntensity: 0.9 }), 0.72, 1.48, -0.1);
  face.rotation.x = -0.25;
  return { g, face };
}

/** A build circle on the floor with a see-through outline of what will rise there. */
export function makePad() {
  const g = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.88, 40), flatMat(0x201860, 0.72));
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = 0.035;
  g.add(disc);
  const ring = new THREE.Group();
  for (let i = 0; i < 10; i++) {
    const a = new THREE.Mesh(new THREE.RingGeometry(0.88, 1.02, 6, 1, (i / 10) * Math.PI * 2, 0.4), flatMat(0x5af0ff));
    a.rotation.x = -Math.PI / 2;
    ring.add(a);
  }
  ring.position.y = 0.05;
  g.add(ring);
  const prog = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.84, 40, 1, Math.PI / 2, 0.001), flatMat(0xffd52e));
  prog.rotation.x = -Math.PI / 2;
  prog.position.y = 0.055;
  g.add(prog);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.5, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0x5af0ff, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
  beam.position.y = 0.78;
  g.add(beam);
  return { g, ring, prog, f: -1 };
}

export function makeDrone() {
  const g = new THREE.Group();
  const w = mat(0xffffff, { rough: 0.2, metal: 0.3 });
  ball(g, 0.34, w, 0, 0, 0, 1, 0.5, 1);
  ball(g, 0.18, mat(0x7af0ff, { rough: 0.1, metal: 0.4, glow: 0.4 }), 0, 0.14, 0, 1, 0.8, 1);
  torus(g, 0.36, 0.045, mat(0xff5a8a), 0, 0, 0).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) ball(g, 0.05, glow(0xffd52e, 1.4), s * 0.12, 0.02, 0.31);
  const rotors = [-1, 1].map((s) => {
    const r = new THREE.Group();
    r.position.set(s * 0.52, 0.1, 0);
    box(r, 0.4, 0.015, 0.05, mat(NAVY), 0, 0, 0);
    box(r, 0.05, 0.015, 0.4, mat(NAVY), 0, 0, 0);
    g.add(r);
    cyl(g, 0.03, 0.03, 0.22, w, s * 0.42, 0.02, 0, 6).rotation.z = Math.PI / 2;
    return r;
  });
  cyl(g, 0.02, 0.02, 0.35, mat(STEEL), 0, -0.3, 0, 6);
  torus(g, 0.16, 0.025, mat(STEEL), 0, -0.48, 0).rotation.x = Math.PI / 2;
  return { g, rotors };
}

export function makeGenerator() {
  const g = new THREE.Group();
  rbox(g, 1.3, 0.5, 1.2, mat(NAVY, { metal: 0.4, rough: 0.35 }), 0, 0.25, 0, 0.14);
  cyl(g, 0.45, 0.45, 0.14, mat(STEEL, { metal: 0.6, rough: 0.25 }), 0, 0.56, 0);
  for (const s of [-1, 1]) cyl(g, 0.06, 0.06, 1.35, mat(STEEL, { metal: 0.6, rough: 0.25 }), s * 0.5, 1.15, 0, 8);
  cyl(g, 0.5, 0.5, 0.14, mat(STEEL, { metal: 0.6, rough: 0.25 }), 0, 1.86, 0);
  ball(g, 0.16, glow(0xffd52e, 1.4), 0, 2.05, 0);
  mergeRigid(g);
  const core = cyl(g, 0.32, 0.32, 1.2, new THREE.MeshStandardMaterial({ color: 0x7aff6a, emissive: 0x3aff4a, emissiveIntensity: 1.2, transparent: true, opacity: 0.85 }), 0, 1.23, 0);
  const s = iconSprite('⚡', 0xffd52e, 0.6);
  s.position.y = 2.6;
  g.add(s);
  return { g, core };
}

export function makeCellRack() {
  const g = new THREE.Group();
  rbox(g, 1.6, 0.36, 0.9, mat(NAVY, { metal: 0.4 }), 0, 0.18, 0, 0.12);
  box(g, 1.45, 0.05, 0.05, glow(0x7aff6a, 1.2), 0, 0.2, 0.46);
  box(g, 1.55, 0.9, 0.08, mat(STEEL, { metal: 0.5, rough: 0.3 }), 0, 0.8, -0.44);
  mergeRigid(g);
  const s = iconSprite('🔋', 0x2aff6a, 0.6);
  s.position.set(0, 1.75, -0.4);
  g.add(s);
  return { g, slots: grid(5, 2, 0.3, 0.34, 0.37) };
}

export function makeWarp(col) {
  const g = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.72, 32), flatMat(col, 0.55));
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = 0.03;
  g.add(disc);
  torus(g, 0.75, 0.08, mat(0xffffff, { metal: 0.5, rough: 0.2 }), 0, 0.08, 0).rotation.x = Math.PI / 2;
  const rings = [0, 1, 2].map((i) => {
    const r = torus(g, 0.5, 0.035, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, depthWrite: false }), 0, 0.3 + i * 0.4, 0);
    r.rotation.x = Math.PI / 2;
    r.castShadow = false;
    return r;
  });
  return { g, rings };
}

export function makeRocket() {
  const g = new THREE.Group();
  const pad = new THREE.Group();
  cyl(pad, 1.15, 1.25, 0.18, mat(NAVY, { metal: 0.4 }), 0, 0.09, 0, 24);
  torus(pad, 1.05, 0.05, glow(0xffd52e, 1), 0, 0.2, 0).rotation.x = Math.PI / 2;
  mergeRigid(pad);
  g.add(pad);
  const r = new THREE.Group();
  lathe(r, [[0, 0.55], [0.42, 0.6], [0.6, 1.3], [0.55, 2.2], [0.35, 2.8], [0, 3.2]], mat(0xf6f8ff, { rough: 0.25, metal: 0.25 }), 0, 0, 0, 24);
  lathe(r, [[0.355, 2.8], [0.2, 3.02], [0, 3.21]], mat(0xe8304a, { rough: 0.3 }), 0, 0.01, 0, 24);
  torus(r, 0.59, 0.07, mat(0xe8304a), 0, 1.25, 0).rotation.x = Math.PI / 2;
  ball(r, 0.22, mat(0x7af0ff, { rough: 0.05, metal: 0.5, glow: 0.35 }), 0, 1.9, 0.5, 1, 1, 0.45);
  torus(r, 0.23, 0.04, mat(0xffc62e, { metal: 0.6, rough: 0.2 }), 0, 1.9, 0.56);
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + Math.PI; const f = box(r, 0.08, 0.75, 0.5, mat(0xe8304a), Math.sin(a) * 0.65, 0.75, Math.cos(a) * 0.65); f.rotation.y = a; }
  cyl(r, 0.28, 0.4, 0.3, mat(NAVY, { metal: 0.6 }), 0, 0.45, 0);
  mergeRigid(r);
  const flame = new THREE.Group();
  for (const [col, rr, h] of [[0xff8a1e, 0.34, 1.3], [0xfff06a, 0.2, 0.9]]) { const f = new THREE.Mesh(new THREE.ConeGeometry(rr, h, 16), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })); f.rotation.x = Math.PI; f.position.y = 0.3 - h / 2; flame.add(f); }
  flame.visible = false;
  r.add(flame);
  g.add(r);
  return { g, ship: r, flame };
}

export function makeShuttlePad() {
  const g = new THREE.Group();
  const tex = canvasTex(256, 256, (x) => {
    x.fillStyle = '#332a80'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill();
    x.strokeStyle = '#6ae8ff'; x.lineWidth = 10; x.setLineDash([26, 18]); x.beginPath(); x.arc(128, 128, 108, 0, 7); x.stroke(); x.setLineDash([]);
    x.fillStyle = '#ffd23a'; x.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 24 : 56; const a = (i / 10) * Math.PI * 2 - Math.PI / 2; x.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); }
    x.fill();
  });
  const pad = new THREE.Mesh(new THREE.CircleGeometry(1.15, 40), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.y = 0.025;
  pad.receiveShadow = true;
  g.add(pad);
  const ship = new THREE.Group();
  ball(ship, 0.6, mat(0xf2f6fa, { rough: 0.2, metal: 0.3 }), 0, 0, 0, 1.5, 0.45, 1.5, 24);
  ball(ship, 0.36, mat(0x8ad8ff, { rough: 0.05, metal: 0.5, glow: 0.25, opacity: 0.75 }), 0, 0.2, 0);
  torus(ship, 0.86, 0.07, mat(0xff5a8a), 0, 0, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 8; i++) { const a = i * 0.785; ball(ship, 0.07, glow(i % 2 ? 0xffd52e : 0x5af0ff, 1.5), Math.cos(a) * 0.86, -0.06, Math.sin(a) * 0.86); }
  ship.position.y = 3.2;
  g.add(ship);
  mergeRigid(ship);
  return { g, ship, land: 0 };
}
