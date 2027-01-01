// Our own characters, made from turned and rounded shapes: the kid astronaut with a glass helmet, the shoppers of six
// alien peoples, the Sultan of Stars (the important guest), cheeky Zaghloul, the space cow and the robot cashier.
// Every walker has bones (hips, arms, head) and is folded into one or two skinned meshes.
import { THREE, mat, glow, box, rbox, cyl, ball, cone, torus, dodeca, lathe, limb } from './kit.js';
import { skinMerge } from '../../cozy_kit/merge_static.js';

const joint = (parent, x, y, z) => { const b = new THREE.Bone(); b.position.set(x, y, z); parent.add(b); return b; };
const WHITE = 0xf6f9ff;
const DARK = 0x1c1430;

function eyes(head, y, z, gap, r, iris = DARK) {
  for (const s of [-1, 1]) {
    ball(head, r, mat(0xffffff, { rough: 0.25 }), s * gap, y, z, 1, 1.18, 0.55, 12);
    ball(head, r * 0.62, mat(iris, { rough: 0.2 }), s * gap * 0.97, y - r * 0.08, z + r * 0.4, 1, 1.15, 0.5, 10);
    ball(head, r * 0.22, glow(0xffffff, 1), s * gap * 0.97 + r * 0.2, y + r * 0.28, z + r * 0.7, 1, 1, 0.5, 8);
  }
}
const smile = (head, y, z, r = 0.07, col = 0x8a2a3a) => { torus(head, r, r * 0.22, mat(col), 0, y, z, Math.PI, 14).rotation.z = Math.PI; };
const cheeks = (head, y, z, gap) => { for (const s of [-1, 1]) ball(head, 0.05, mat(0xff8a9a), s * gap, y, z, 1.2, 0.7, 0.35, 8); };

function finish(root, body, legs, arms, head, keep = []) {
  const bones = [body, ...legs, ...arms, head];
  skinMerge(root, bones, keep, { unify: true, rootBone: false });
  return bones;
}

/** A child in a space suit, facing +z. */
export function makeKid({ suit = WHITE, trim = 0x2fd0b4, skin = 0xf2c196, hair = 0x3a2416, girl = false, helmet = true } = {}) {
  const root = new THREE.Group();
  const body = joint(root, 0, 0, 0);
  const s = mat(suit, { rough: 0.55 });
  const tr = mat(trim, { rough: 0.4 });
  const legs = [-1, 1].map((side) => {
    const leg = joint(body, side * 0.13, 0.5, 0);
    limb(leg, 0.115, 0.095, 0.27, s);
    torus(leg, 0.1, 0.028, tr, 0, -0.27, 0).rotation.x = Math.PI / 2;
    rbox(leg, 0.2, 0.15, 0.3, mat(DARK, { rough: 0.35 }), 0, -0.41, 0.05, 0.08);
    box(leg, 0.21, 0.04, 0.31, tr, 0, -0.485, 0.05);
    return leg;
  });
  lathe(body, [[0, 0.4], [0.24, 0.43], [0.27, 0.6], [0.3, 0.82], [0.24, 1.0], [0.12, 1.06], [0, 1.06]], s);
  torus(body, 0.262, 0.04, tr, 0, 0.55, 0).rotation.x = Math.PI / 2;
  rbox(body, 0.26, 0.18, 0.08, mat(0x2a3260, { rough: 0.3 }), 0, 0.8, 0.27, 0.035);
  ball(body, 0.032, glow(0xff5a6a), -0.065, 0.82, 0.315, 1, 1, 0.5, 8);
  ball(body, 0.032, glow(0xffd52e), 0.01, 0.82, 0.315, 1, 1, 0.5, 8);
  ball(body, 0.032, glow(0x5affa0), 0.085, 0.82, 0.315, 1, 1, 0.5, 8);
  rbox(body, 0.42, 0.46, 0.2, mat(0xcfd6ee), 0, 0.76, -0.3, 0.09);
  for (const side of [-1, 1]) { cyl(body, 0.085, 0.085, 0.44, tr, side * 0.14, 0.76, -0.42); ball(body, 0.085, tr, side * 0.14, 0.98, -0.42); }
  const arms = [-1, 1].map((side) => {
    const arm = joint(body, side * 0.31, 0.93, 0);
    arm.rotation.z = side * 0.18;
    limb(arm, 0.1, 0.07, 0.27, s);
    torus(arm, 0.075, 0.028, tr, 0, -0.27, 0).rotation.x = Math.PI / 2;
    ball(arm, 0.088, mat(DARK, { rough: 0.4 }), 0, -0.36, 0, 1, 1.1, 1, 10);
    ball(arm, 0.035, mat(DARK), -side * 0.07, -0.34, 0.05, 1, 1.3, 1, 8);
    return arm;
  });
  torus(body, 0.25, 0.06, tr, 0, 1.08, 0).rotation.x = Math.PI / 2;
  const head = joint(body, 0, 1.4, 0);
  ball(head, 0.29, mat(skin, { rough: 0.7 }), 0, 0, 0, 1.04, 1, 0.98, 20);
  const h = mat(hair, { rough: 0.8 });
  ball(head, 0.305, h, 0, 0.09, -0.06, 1.05, 0.88, 0.98, 20);
  if (girl) {
    for (const side of [-1, 1]) { ball(head, 0.13, h, side * 0.31, -0.02, -0.06, 0.85, 1.35, 0.85); ball(head, 0.055, tr, side * 0.27, 0.12, -0.02); }
    ball(head, 0.14, h, -0.12, 0.22, 0.17, 1.4, 0.55, 0.8);
  } else {
    ball(head, 0.13, h, 0.07, 0.25, 0.14, 1.5, 0.7, 0.9);
    cone(head, 0.07, 0.18, h, -0.08, 0.35, 0.05).rotation.z = 0.5;
  }
  eyes(head, -0.01, 0.255, 0.11, 0.06, 0x2a1608);
  for (const side of [-1, 1]) torus(head, 0.062, 0.012, h, side * 0.11, 0.065, 0.262, Math.PI * 0.8, 10).rotation.z = Math.PI * 0.1;
  ball(head, 0.035, mat(0xe8a078), 0, -0.07, 0.29);
  smile(head, -0.12, 0.27, 0.07);
  cheeks(head, -0.09, 0.24, 0.18);
  const keep = [];
  if (helmet) {
    const glass = ball(head, 0.43, mat(0xcff4ff, { rough: 0.05, metal: 0.4, opacity: 0.16 }), 0, 0.02, 0, 1, 0.98, 1, 24);
    const shine = ball(head, 0.09, mat(0xffffff, { glow: 0.7, opacity: 0.55 }), -0.22, 0.24, 0.27, 0.6, 1.5, 0.25, 10);
    shine.rotation.z = 0.7;
    keep.push(glass, shine);
    torus(head, 0.33, 0.045, mat(0xe4e8f8, { rough: 0.25, metal: 0.4 }), 0, -0.27, 0).rotation.x = Math.PI / 2;
    for (const side of [-1, 1]) cyl(head, 0.09, 0.09, 0.08, tr, side * 0.4, 0, 0).rotation.z = Math.PI / 2;
    cyl(head, 0.012, 0.012, 0.18, mat(DARK), 0.4, 0.14, 0);
    ball(head, 0.045, glow(0xff5a8a), 0.4, 0.25, 0);
  }
  finish(root, body, legs, arms, head, keep);
  const back = new THREE.Group();
  back.position.set(0, 0.8, -0.5);
  body.add(back);
  return { root, body, legs, arms, head, back, height: 1.9 };
}

function feet(body, n, y, spread, m, shoe) {
  return Array.from({ length: n }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    const leg = joint(body, side * spread, y, n > 2 ? (i < 2 ? 0.14 : -0.14) : 0);
    limb(leg, 0.09, 0.07, y - 0.15, m);
    ball(leg, 0.11, shoe, 0, -y + 0.07, 0.05, 1, 0.65, 1.35, 10);
    return leg;
  });
}
function hands(body, y, x, m, r0 = 0.085, len = 0.26) {
  return [-1, 1].map((side) => {
    const arm = joint(body, side * x, y, 0);
    arm.rotation.z = side * 0.25;
    limb(arm, r0, r0 * 0.7, len, m);
    ball(arm, r0, m, 0, -len - 0.08, 0, 1, 1, 1, 10);
    return arm;
  });
}

const SPECIES = {
  /** A jelly friend with three eyes on stalks. */
  gloop(body) {
    const m = mat(0x6ae05a, { rough: 0.15, metal: 0.1 });
    const legs = feet(body, 2, 0.32, 0.18, m, m);
    lathe(body, [[0, 0.24], [0.4, 0.3], [0.42, 0.55], [0.3, 0.9], [0.22, 1.05], [0, 1.12]], m);
    ball(body, 0.22, mat(0xd8ffb0, { rough: 0.3 }), 0, 0.55, 0.28, 1, 1, 0.45);
    const arms = hands(body, 0.78, 0.34, m);
    const head = joint(body, 0, 1.12, 0);
    for (const [x, h] of [[-0.2, 0.2], [0, 0.32], [0.2, 0.2]]) {
      cyl(head, 0.035, 0.045, h, m, x * 0.8, h / 2 - 0.05, 0, 8).rotation.z = -x;
      ball(head, 0.105, mat(0xffffff, { rough: 0.2 }), x, h, 0.02, 1, 1, 1, 12);
      ball(head, 0.055, mat(DARK, { rough: 0.2 }), x, h, 0.11, 1, 1.1, 0.5, 10);
    }
    smile(body, 0.8, 0.36, 0.11);
    return { legs, arms, head, height: 1.65 };
  },
  /** A tall blue neighbour with a long spotted neck. */
  longneck(body) {
    const m = mat(0x4ab8f0);
    const spot = mat(0x1a6ac8);
    const legs = feet(body, 4, 0.5, 0.17, m, spot);
    ball(body, 0.32, m, 0, 0.66, -0.05, 1, 0.85, 1.25, 16);
    for (const [x, y, z] of [[0.2, 0.86, -0.1], [-0.22, 0.8, -0.2], [0, 0.92, -0.3]]) ball(body, 0.08, spot, x, y, z, 1, 0.5, 1, 10);
    cone(body, 0.09, 0.4, m, 0, 0.74, -0.52).rotation.x = -1.9;
    ball(body, 0.08, spot, 0, 0.68, -0.72);
    cyl(body, 0.1, 0.16, 0.66, m, 0, 1.08, 0.2).rotation.x = 0.22;
    const head = joint(body, 0, 1.48, 0.3);
    ball(head, 0.22, m, 0, 0, 0, 1, 0.92, 1.1);
    ball(head, 0.13, mat(0x9ae0ff), 0, -0.07, 0.18, 1.2, 0.8, 1);
    eyes(head, 0.07, 0.17, 0.1, 0.065);
    smile(head, -0.08, 0.31, 0.06);
    for (const s of [-1, 1]) { cyl(head, 0.022, 0.022, 0.18, m, s * 0.09, 0.24, -0.03, 6); ball(head, 0.055, glow(0xffd52e, 0.9), s * 0.09, 0.35, -0.03); ball(head, 0.07, spot, s * 0.22, 0.08, -0.06, 0.5, 1.4, 0.8, 8).rotation.z = -s * 0.8; }
    return { legs, arms: [], head, height: 1.9 };
  },
  /** A small round helper from the robot moon. */
  robo(body) {
    const m = mat(0xffb040, { rough: 0.3, metal: 0.35 });
    const dk = mat(0x39406a, { rough: 0.35, metal: 0.5 });
    const legs = feet(body, 2, 0.34, 0.16, dk, m);
    rbox(body, 0.56, 0.5, 0.44, m, 0, 0.62, 0, 0.2);
    rbox(body, 0.34, 0.2, 0.05, dk, 0, 0.62, 0.23, 0.02);
    for (const [i, col] of [0x5affa0, 0xffd52e, 0xff5a8a].entries()) ball(body, 0.032, glow(col), -0.09 + i * 0.09, 0.62, 0.26);
    const arms = hands(body, 0.8, 0.32, dk, 0.065);
    const head = joint(body, 0, 1.15, 0);
    rbox(head, 0.62, 0.46, 0.46, m, 0, 0, 0, 0.2);
    rbox(head, 0.48, 0.3, 0.06, mat(0x101838, { rough: 0.15, metal: 0.6 }), 0, 0, 0.22, 0.03);
    for (const s of [-1, 1]) ball(head, 0.062, glow(0x5af0ff, 1.6), s * 0.11, 0.03, 0.26, 1, 1.15, 0.4, 10);
    torus(head, 0.07, 0.014, glow(0x5af0ff, 1.6), 0, -0.05, 0.265, Math.PI, 12).rotation.z = Math.PI;
    for (const s of [-1, 1]) cyl(head, 0.09, 0.09, 0.07, dk, s * 0.33, 0, 0).rotation.z = Math.PI / 2;
    cyl(head, 0.018, 0.018, 0.2, dk, 0, 0.32, 0, 6);
    ball(head, 0.06, glow(0xff5a8a), 0, 0.45, 0);
    return { legs, arms, head, height: 1.65 };
  },
  /** A pink eight-arm from the ocean planet. */
  octo(body) {
    const m = mat(0xff7ab0, { rough: 0.35 });
    const legs = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.5;
      const leg = joint(body, Math.cos(a) * 0.2, 0.45, Math.sin(a) * 0.2);
      limb(leg, 0.11, 0.055, 0.3, m, Math.cos(a) * 0.08, 0, Math.sin(a) * 0.08).rotation.set(-Math.sin(a) * 0.5, 0, Math.cos(a) * 0.5);
      ball(leg, 0.065, m, Math.cos(a) * 0.25, -0.38, Math.sin(a) * 0.25);
      legs.push(leg);
    }
    ball(body, 0.28, m, 0, 0.56, 0, 1, 0.8, 1);
    const head = joint(body, 0, 0.98, 0);
    ball(head, 0.43, m, 0, 0.05, -0.02, 1, 1.08, 0.95, 22);
    eyes(head, 0.02, 0.36, 0.15, 0.105, 0x2a1060);
    smile(head, -0.15, 0.39, 0.07);
    cheeks(head, -0.1, 0.36, 0.27);
    for (const [x, y, z, r] of [[0.16, 0.44, 0.02, 0.07], [-0.2, 0.38, 0.1, 0.05], [0, 0.5, -0.15, 0.06]]) ball(head, r, mat(0xffc0dc), x, y, z, 1, 0.5, 1, 10);
    return { legs, arms: [], head, height: 1.55 };
  },
  /** An orange furball with little horns. */
  puff(body) {
    const m = mat(0xff9a30, { rough: 0.9 });
    const legs = feet(body, 2, 0.34, 0.16, m, mat(0x8a4a10));
    ball(body, 0.38, m, 0, 0.7, 0, 1, 1.05, 0.95, 16);
    for (let i = 0; i < 40; i++) {
      const y = 1 - (i / 39) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.4;
      const d = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
      if (d.z > 0.75 && y > -0.2) continue;
      cone(body, 0.06, 0.16, m, d.x * 0.38, 0.7 + d.y * 0.4, d.z * 0.36, 6).quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    }
    ball(body, 0.22, mat(0xffe0a8, { rough: 0.9 }), 0, 0.6, 0.27, 1, 1.1, 0.5);
    const arms = hands(body, 0.82, 0.37, m, 0.085, 0.2);
    const head = joint(body, 0, 0.98, 0.1);
    eyes(head, 0, 0.27, 0.12, 0.095);
    smile(head, -0.16, 0.29, 0.08);
    for (const s of [-1, 1]) cone(head, 0.07, 0.28, mat(0xfff0d0), s * 0.2, 0.22, -0.08).rotation.z = -s * 0.5;
    return { legs, arms, head, height: 1.45 };
  },
  /** A purple visitor cut like a gem. */
  crystalo(body) {
    const m = mat(0x9a6aff, { rough: 0.15, metal: 0.25, flat: true });
    const legs = feet(body, 2, 0.4, 0.15, m, mat(0x5a2ac8));
    lathe(body, [[0, 0.34], [0.24, 0.42], [0.36, 0.78], [0.18, 1.02], [0, 1.05]], m, 0, 0, 0, 7);
    dodeca(body, 0.09, glow(0x7af0ff, 1.2), 0, 0.72, 0.3);
    const arms = hands(body, 0.9, 0.33, m, 0.075);
    const head = joint(body, 0, 1.3, 0);
    dodeca(head, 0.3, m, 0, 0, 0);
    eyes(head, 0, 0.27, 0.11, 0.075, 0x14305a);
    smile(head, -0.13, 0.27, 0.065);
    for (const [x, h, r] of [[0, 0.34, 0], [-0.16, 0.22, 0.5], [0.16, 0.22, -0.5]]) cone(head, 0.075, h, glow(0xc8a0ff, 0.5), x, 0.26 + h / 2 - 0.06, 0, 6).rotation.z = r;
    return { legs, arms, head, height: 1.75 };
  },
  /** The Sultan of Stars: a golden important guest with a crown and a cape. */
  king(body) {
    const m = mat(0x35c8c0, { rough: 0.4 });
    const gold = mat(0xffc62e, { rough: 0.2, metal: 0.6 });
    const legs = feet(body, 2, 0.36, 0.17, m, gold);
    lathe(body, [[0, 0.3], [0.4, 0.34], [0.36, 0.7], [0.24, 1.05], [0, 1.1]], mat(0x8a3ac8));
    torus(body, 0.36, 0.05, gold, 0, 0.4, 0).rotation.x = Math.PI / 2;
    ball(body, 0.08, glow(0xff5a8a, 0.8), 0, 0.86, 0.3, 1, 1, 0.5);
    lathe(body, [[0.5, 0.12], [0.34, 0.75], [0.22, 1.05]], mat(0xe8304a, { side: THREE.DoubleSide }), 0, 0, -0.08);
    const arms = hands(body, 0.9, 0.34, m);
    const head = joint(body, 0, 1.36, 0);
    ball(head, 0.33, m);
    eyes(head, 0.02, 0.29, 0.12, 0.08);
    for (const s of [-1, 1]) ball(head, 0.1, mat(0xffffff), s * 0.09, -0.13, 0.3, 1.5, 0.55, 0.6, 10).rotation.z = s * 0.4;
    cyl(head, 0.24, 0.2, 0.16, gold, 0, 0.35, 0, 10);
    for (let i = 0; i < 5; i++) { const a = i * 1.256; cone(head, 0.06, 0.18, gold, Math.cos(a) * 0.2, 0.5, Math.sin(a) * 0.2, 6); ball(head, 0.035, glow(i % 2 ? 0xff5a8a : 0x5af0ff), Math.cos(a) * 0.2, 0.61, Math.sin(a) * 0.2); }
    return { legs, arms, head, height: 2 };
  },
  /** Zaghloul: round ears, a curly tail, a little sack. Cheeky, never scary. */
  zaghloul(body) {
    const m = mat(0x7a4ac8, { rough: 0.85 });
    const face = mat(0xffd8b0);
    const legs = feet(body, 2, 0.3, 0.14, m, face);
    ball(body, 0.3, m, 0, 0.55, 0, 1, 1.05, 0.95);
    ball(body, 0.19, face, 0, 0.52, 0.2, 1, 1.1, 0.5);
    torus(body, 0.22, 0.05, m, 0, 0.68, -0.42, Math.PI * 1.5).rotation.y = Math.PI / 2;
    ball(body, 0.24, mat(0xc89a58, { rough: 1 }), 0.22, 0.78, -0.26);
    const arms = hands(body, 0.68, 0.28, m);
    const head = joint(body, 0, 1.02, 0);
    ball(head, 0.32, m);
    ball(head, 0.22, face, 0, -0.04, 0.16, 1.1, 0.95, 0.75);
    eyes(head, 0.04, 0.29, 0.09, 0.07);
    smile(head, -0.1, 0.34, 0.085);
    for (const s of [-1, 1]) { ball(head, 0.17, m, s * 0.36, 0.08, -0.03, 1, 1, 0.45); ball(head, 0.11, mat(0xff9ac0), s * 0.36, 0.08, 0.04, 1, 1, 0.35); }
    cone(head, 0.09, 0.22, glow(0x7affc0, 0.6), 0.02, 0.38, 0).rotation.z = -0.3;
    return { legs, arms, head, height: 1.45 };
  },
};

export function makeShopper(kind) {
  if (kind === 'astro' || kind === 'astro2') {
    const two = kind === 'astro2';
    return makeKid({ suit: two ? 0xffd9e6 : 0xd6e4ff, trim: two ? 0xe8467a : 0x3a66d8, skin: two ? 0x9a6a44 : 0xe8b088, hair: two ? 0x180e0a : 0xc87a2a, girl: two });
  }
  const root = new THREE.Group();
  const body = joint(root, 0, 0, 0);
  const made = (SPECIES[kind] || SPECIES.gloop)(body);
  finish(root, body, made.legs, made.arms, made.head);
  const back = new THREE.Group();
  back.position.set(0, 0.62, 0.5);
  body.add(back);
  return { root, body, legs: made.legs, arms: made.arms, head: made.head, back, height: made.height };
}

/** The space cow: white with dark patches, a pink nose and a little glass bubble. */
export function makeCow(snowy = false) {
  const root = new THREE.Group();
  const body = joint(root, 0, 0, 0);
  const w = mat(snowy ? 0xdff2ff : 0xfbf8f2, { rough: 0.8 });
  const patch = mat(snowy ? 0x5a8ac8 : 0x3a2a3a, { rough: 0.8 });
  const pink = mat(0xff9ab0);
  const legs = [[-0.24, 0.35], [0.24, 0.35], [-0.24, -0.35], [0.24, -0.35]].map(([x, z]) => {
    const leg = joint(body, x, 0.52, z);
    limb(leg, 0.11, 0.085, 0.36, w);
    cyl(leg, 0.095, 0.105, 0.12, patch, 0, -0.45, 0, 10);
    return leg;
  });
  ball(body, 0.44, w, 0, 0.78, 0, 1, 0.9, 1.35, 20);
  for (const [x, y, z, r] of [[0.34, 0.95, 0.12, 0.17], [-0.38, 0.84, -0.22, 0.2], [0.1, 1.11, -0.28, 0.16], [0.36, 0.72, -0.34, 0.12]]) ball(body, r, patch, x, y, z, 0.8, 0.75, 1, 12);
  ball(body, 0.17, pink, 0, 0.42, -0.12, 1, 0.75, 1.1);
  for (const s of [-1, 1]) cyl(body, 0.03, 0.025, 0.09, pink, s * 0.07, 0.3, -0.1, 8);
  cyl(body, 0.025, 0.025, 0.4, w, 0, 0.76, -0.66, 6).rotation.x = 0.5;
  ball(body, 0.07, patch, 0, 0.56, -0.76, 1, 1.5, 1);
  torus(body, 0.23, 0.05, mat(0xe8323c), 0, 0.96, 0.52).rotation.x = 1.0;
  ball(body, 0.085, mat(0xffc62e, { metal: 0.6, rough: 0.25 }), 0, 0.76, 0.66);
  const head = joint(body, 0, 1.18, 0.6);
  rbox(head, 0.48, 0.44, 0.42, w, 0, 0.02, 0, 0.18);
  ball(head, 0.2, pink, 0, -0.1, 0.2, 1.25, 0.78, 0.8);
  for (const s of [-1, 1]) {
    ball(head, 0.035, mat(0x8a2a4a), s * 0.09, -0.08, 0.36);
    ball(head, 0.11, patch, s * 0.31, 0.1, -0.04, 1.3, 0.55, 0.6, 10).rotation.z = -s * 0.4;
    cone(head, 0.05, 0.17, mat(0xffe0a0), s * 0.15, 0.29, -0.02).rotation.z = -s * 0.35;
  }
  eyes(head, 0.08, 0.21, 0.11, 0.065);
  finish(root, body, legs, [], head);
  return { root, body, legs, arms: [], head, height: 1.6 };
}

/** A friendly robot that runs a till. */
export function makeCashier() {
  const g = new THREE.Group();
  const w = mat(WHITE, { rough: 0.25, metal: 0.2 });
  const b = mat(0x3a66d8, { rough: 0.3 });
  lathe(g, [[0, 0.05], [0.3, 0.1], [0.34, 0.3], [0.2, 0.55], [0.26, 0.85], [0.3, 1.0], [0, 1.08]], w);
  torus(g, 0.33, 0.04, glow(0x5af0ff, 1.2), 0, 0.14, 0).rotation.x = Math.PI / 2;
  ball(g, 0.07, glow(0xff5a8a), 0, 0.82, 0.27, 1, 1, 0.5);
  const head = new THREE.Group();
  head.position.y = 1.36;
  g.add(head);
  rbox(head, 0.58, 0.42, 0.42, w, 0, 0, 0, 0.19);
  rbox(head, 0.46, 0.27, 0.05, mat(0x101838, { rough: 0.15, metal: 0.6 }), 0, 0, 0.2, 0.025);
  for (const s of [-1, 1]) ball(head, 0.055, glow(0x5affc0, 1.6), s * 0.1, 0.02, 0.235, 1, 1.1, 0.4, 10);
  torus(head, 0.06, 0.012, glow(0x5affc0, 1.6), 0, -0.05, 0.237, Math.PI, 12).rotation.z = Math.PI;
  cyl(head, 0.2, 0.26, 0.1, b, 0, 0.25, 0);
  ball(head, 0.06, glow(0xffd52e), 0, 0.35, 0);
  const arms = [-1, 1].map((s) => {
    const a = new THREE.Group();
    a.position.set(s * 0.34, 0.9, 0);
    g.add(a);
    limb(a, 0.07, 0.055, 0.28, b);
    ball(a, 0.085, w, 0, -0.36, 0);
    a.rotation.x = -1.1;
    return a;
  });
  g.userData.dynamic = true;
  return { root: g, head, arms };
}

/** Walk cycle, blink-free idle bob and a happy hop, shared by every walker. */
export function animate(m, t, moving, happy = 0, carrying = false) {
  const sw = Math.sin(t * 11) * 0.75 * moving;
  const four = m.legs.length > 2;
  m.legs.forEach((l, i) => { l.rotation.x = (four ? (i === 0 || i === 3 ? 1 : -1) : i % 2 ? -1 : 1) * sw; });
  m.arms.forEach((a, i) => {
    const s = i ? 1 : -1;
    a.rotation.x = carrying ? -1.25 : happy > 0 ? -2.6 : -s * sw * 0.9;
    a.rotation.z = s * (happy > 0 ? 0.5 + Math.sin(t * 14) * 0.25 : 0.2);
  });
  m.body.position.y = happy > 0 ? Math.abs(Math.sin(t * 9)) * 0.28 : moving ? Math.abs(Math.sin(t * 11)) * 0.07 : Math.sin(t * 2.2) * 0.012;
  m.body.rotation.z = Math.sin(t * 11) * 0.035 * moving;
  if (m.head) m.head.rotation.z = moving ? -Math.sin(t * 11) * 0.04 : Math.sin(t * 1.3 + m.root.id) * 0.06;
}
