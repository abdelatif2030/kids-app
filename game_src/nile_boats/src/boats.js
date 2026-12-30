// The river boats, drawn after the owner's reference film: a white planked boat with a coloured band, a little
// wheelhouse with a dark window and a name board on its roof, a lamp on a post, the number twice on the stern and a big
// black outboard motor. Four shapes of our own.
import * as THREE from 'three';
import { mergeRigid } from '../../cozy_kit/merge_static.js';

export const BOATS = [
  // the film's racers: two needle hulls, a cockpit pod, a wing over the engine
  { ar: 'الصقر', en: 'Falcon', len: 5.2, w: 2.3, race: 1, wing: 1.25 },
  { ar: 'القرش', en: 'Shark', len: 5.0, w: 2.2, race: 1, wing: 1.05, fin: 1 },
  { ar: 'البرق', en: 'Bolt', len: 5.6, w: 2.1, race: 1, wing: 0.95 },
  { ar: 'الدلفين', en: 'Dolphin', len: 4.8, w: 2.5, race: 1, wing: 1.45, fin: 1 },
  // and the river's own boats
  { ar: 'النسر', en: 'Eagle', len: 4.6, w: 2.15, cabin: [1.35, 1.15, 1.2] },
  { ar: 'البلطي', en: 'Bolty', len: 4.1, w: 2.0, cabin: [1.2, 0.95, 1.0] },
  { ar: 'الفلاح', en: 'Fellah', len: 5.2, w: 2.3, cabin: [1.55, 1.2, 1.7] },
  { ar: 'الشهاب', en: 'Comet', len: 4.8, w: 1.9, cabin: [1.1, 1.0, 1.25] },
];
// hull band and cabin roof
export const PAINTS = [0xe07a20, 0x1f7ac8, 0x1f9a6a, 0xd82a4a, 0xf0b020, 0x7a4ac0];
const DIGITS = '٠١٢٣٤٥٦٧٨٩';

/** A hull lofted from cross sections: square stern, pointed rising bow. Faces +z. */
function hull(len, w, y0, y1, inset = 0) {
  const pos = [], idx = [], N = 14;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const half = (w / 2 - inset) * (t < 0.55 ? 0.88 + t * 0.22 : Math.max(0.02, 1 - ((t - 0.55) / 0.45) ** 2));
    const rise = t > 0.6 ? (t - 0.6) ** 2 * 2.4 : 0;
    const z = -len / 2 + t * len;
    const k = y0 < 0.2 ? 0.74 : 0.92; // the bottom strake leans in, the upper ones stand nearly straight
    pos.push(-half, y1 + rise, z, -half * k, y0 + rise * 1.4, z, half * k, y0 + rise * 1.4, z, half, y1 + rise, z);
  }
  for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) { const a = i * 4 + k, b = a + 1, c = a + 4, d = c + 1; idx.push(a, b, c, b, d, c); }
  idx.push(0, 2, 1, 0, 3, 2); // the stern
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  flat.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(flat.attributes.position.count * 2), 2));
  return flat;
}

function board(text, w, h, bg, fg, font) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = fg; g.font = `900 ${font}px Tajawal, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2 + 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/** A racing catamaran after the reference film: white needle hulls, coloured stripes, dark canopy, rear wing. */
function makeRacer(spec, paint, number) {
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body);
  const std = (color, roughness = 0.35, extra) => new THREE.MeshStandardMaterial({ color, roughness, side: THREE.DoubleSide, ...extra });
  const band = std(PAINTS[paint], 0.3, { metalness: 0.2 }), white = std(0xf6f4ee, 0.25), black = std(0x12141a, 0.3, { metalness: 0.5 });
  const glass = std(0x0e1a26, 0.05, { metalness: 0.85 }), chrome = std(0xc8ccd4, 0.2, { metalness: 0.9 }), red = std(0xd83a2a, 0.4);
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  const box = (mat, x, y, z, sx, sy, sz, parent) => add(new THREE.BoxGeometry(sx, sy, sz), mat, x, y, z, parent);
  const { len, w } = spec, stern = -len / 2, hw = w * 0.3;
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - hw / 2);
    add(hull(len, hw, 0.06, 0.34), white, x);
    add(hull(len * 1.004, hw * 1.04, 0.34, 0.44), band, x);
    add(hull(len * 0.99, hw * 0.98, 0.44, 0.56), white, x);
    box(black, x, 0.58, stern + len * 0.3, hw * 0.45, 0.04, len * 0.5);
    box(band, x, 0.585, stern + len * 0.62, hw * 0.22, 0.04, len * 0.18);
    add(new THREE.SphereGeometry(0.07, 8, 6), red, x, 0.62, stern + 0.12);
  }
  box(white, 0, 0.44, -len * 0.08, w - hw, 0.16, len * 0.6);
  // the pod: a long rounded back with the canopy and the driver's helmet
  add(new THREE.CapsuleGeometry(0.34, len * 0.34, 8, 18), white, 0, 0.66, -len * 0.04).rotation.x = Math.PI / 2;
  add(new THREE.SphereGeometry(0.3, 18, 12), glass, 0, 0.84, len * 0.1).scale.set(0.95, 0.75, 1.7);
  add(new THREE.SphereGeometry(0.17, 14, 10), band, 0, 1.0, -len * 0.04);
  box(glass, 0, 1.01, -len * 0.04 + 0.15, 0.24, 0.07, 0.05);
  box(band, 0, 0.99, -len * 0.2, 0.14, 0.06, len * 0.24);
  // the engine with its two pipes
  box(black, 0, 0.78, stern + 0.55, 0.52, 0.34, 0.66);
  for (const s of [-1, 1]) { const pipe = add(new THREE.CylinderGeometry(0.07, 0.09, 0.45, 10), chrome, s * 0.18, 0.86, stern + 0.14); pipe.rotation.x = Math.PI / 2 - 0.18; }
  box(black, 0, 0.3, stern - 0.02, 0.14, 0.7, 0.2);
  // the wing on two struts, with end plates
  const wy = spec.wing, ww = w * 1.04;
  for (const s of [-1, 1]) {
    box(black, s * ww * 0.3, (0.55 + wy) / 2, stern + 0.3, 0.07, wy - 0.45, 0.22).rotation.x = -0.18;
    box(black, s * ww / 2, wy + 0.06, stern + 0.2, 0.07, 0.44, 0.66);
    box(band, s * (ww / 2 + 0.038), wy + 0.06, stern + 0.2, 0.012, 0.16, 0.6);
  }
  box(white, 0, wy + 0.1, stern + 0.18, ww, 0.07, 0.48).rotation.x = -0.1;
  box(band, 0, wy + 0.17, stern + 0.0, ww, 0.1, 0.06);
  if (spec.fin) { const f = box(band, 0, 1.18, -len * 0.26, 0.05, 0.5, 0.5); f.rotation.x = -0.55; }
  // round racing numbers on the pod's sides
  const c = document.createElement('canvas'); c.width = c.height = 96;
  const g = c.getContext('2d');
  g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(48, 48, 46, 0, 6.3); g.fill();
  g.fillStyle = '#14203a'; g.beginPath(); g.arc(48, 48, 38, 0, 6.3); g.fill();
  g.fillStyle = '#fff'; g.font = '900 52px Tajawal, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(DIGITS[number % 10], 48, 52);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const badge = std(0xffffff, 0.4, { map: t, transparent: true });
  for (const s of [-1, 1]) { const p = add(new THREE.PlaneGeometry(0.46, 0.46), badge, s * (w / 2 + 0.012), 0.42, stern + len * 0.3); p.rotation.y = s * Math.PI / 2; p.userData.keepMesh = true; }
  const motor = new THREE.Group(); motor.position.set(0, 0.8, stern - 0.2); body.add(motor);
  mergeRigid(root);
  return { root, body, motor, len, width: w };
}

export function makeBoat({ kind = 0, paint = 0, number = 142, lantern = false }) {
  const spec = BOATS[kind];
  if (spec.race) return makeRacer(spec, paint, number);
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body);
  const std = (color, roughness = 0.5, extra) => new THREE.MeshStandardMaterial({ color, roughness, side: THREE.DoubleSide, ...extra });
  const band = std(PAINTS[paint], 0.4), white = std(0xf2ecdc, 0.45), wood = std(0x9a6838, 0.65), floor = std(0xb88a56, 0.75);
  const black = std(0x14161c, 0.35, { metalness: 0.45 }), teal = std(0x1c6e78, 0.45), glass = std(0x101a20, 0.08, { metalness: 0.7 }), rope = std(0xd8c498, 0.9);
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  const box = (mat, x, y, z, sx, sy, sz, parent) => add(new THREE.BoxGeometry(sx, sy, sz), mat, x, y, z, parent);
  const { len, w } = spec, stern = -len / 2;
  add(hull(len, w, 0.02, 0.36), white);
  add(hull(len * 1.004, w * 1.02, 0.36, 0.56), band);
  add(hull(len * 1.008, w * 1.035, 0.56, 0.76), white);
  // gunwale, floor and seats
  for (const s of [-1, 1]) { box(wood, s * (w / 2 - 0.04), 0.79, -len * 0.19, 0.14, 0.1, len * 0.6); box(wood, s * w * 0.29, 0.83, len * 0.25, 0.13, 0.1, len * 0.36).rotation.y = -s * 0.5; }
  box(wood, 0, 0.8, stern + 0.07, w * 0.94, 0.12, 0.16);
  box(floor, 0, 0.56, -len * 0.14, w - 0.3, 0.06, len * 0.66);
  box(wood, 0, 0.68, stern + 0.62, w - 0.3, 0.1, 0.34);
  const coil = add(new THREE.TorusGeometry(0.19, 0.06, 8, 20), rope, w * 0.27, 0.78, stern + 0.62); coil.rotation.x = Math.PI / 2;
  add(new THREE.TorusGeometry(0.13, 0.055, 8, 18), rope, w * 0.27, 0.85, stern + 0.62).rotation.x = Math.PI / 2;
  // the wheelhouse
  const [cw, ch, cd] = spec.cabin, cz = len * 0.05, base = 0.56;
  box(white, 0, base + ch * 0.22, cz, cw, ch * 0.44, cd);
  for (const x of [-cw / 2 + 0.06, cw / 2 - 0.06]) for (const z of [-cd / 2 + 0.06, cd / 2 - 0.06]) box(white, x, base + ch * 0.72, cz + z, 0.12, ch * 0.6, 0.12);
  box(white, 0, base + ch * 0.72, cz - cd / 2 + 0.06, 0.07, ch * 0.6, 0.07);
  box(glass, 0, base + ch * 0.72, cz + 0.02, cw - 0.16, ch * 0.56, cd - 0.16);
  box(wood, 0, base + ch * 0.45, cz - cd / 2 - 0.01, cw * 1.03, 0.07, 0.05);
  box(white, 0, base + ch + 0.02, cz, cw * 1.06, 0.08, cd * 1.08);
  box(teal, 0, base + ch + 0.1, cz, cw * 1.16, 0.09, cd * 1.18);
  const name = board('النيل', 256, 80, '#1c6e78', '#ffffff', 54);
  const sign = add(new THREE.PlaneGeometry(cw * 0.66, 0.26), std(0xffffff, 0.6, { map: name }), 0, base + ch + 0.29, cz - cd * 0.45);
  sign.rotation.y = Math.PI; sign.userData.keepMesh = true;
  box(teal, 0, base + ch + 0.29, cz - cd * 0.45 + 0.03, cw * 0.72, 0.31, 0.04);
  // the lamp on its post
  add(new THREE.CylinderGeometry(0.022, 0.022, ch + 0.75, 6), black, -cw / 2 - 0.1, base + (ch + 0.75) / 2, cz - cd / 2);
  box(black, -cw / 2 - 0.1, base + ch + 0.87, cz - cd / 2, 0.15, 0.04, 0.15);
  add(new THREE.SphereGeometry(0.085, 10, 8), std(0xfff0c0, 0.3, { emissive: 0xffc860, emissiveIntensity: lantern ? 5 : 1.6 }), -cw / 2 - 0.1, base + ch + 0.78, cz - cd / 2);
  // the number, twice on the stern
  const num = std(0xffffff, 0.55, { map: board(String(number).split('').map((d) => DIGITS[+d]).join(''), 160, 80, '#f2ecdc', '#14203a', 60) });
  for (const s of [-1, 1]) { const p = add(new THREE.PlaneGeometry(0.46, 0.23), num, s * w * 0.23, 0.2, stern - 0.012); p.rotation.y = Math.PI; p.userData.keepMesh = true; }
  // the outboard: a tall black cowl with a stripe, a leg down into the water, a tiller
  const motor = new THREE.Group(); motor.position.set(0, 0.8, stern - 0.2); body.add(motor);
  add(new THREE.CapsuleGeometry(0.25, 0.3, 6, 16), black, 0, 0.42, -0.02, motor).scale.set(1.05, 1, 1.25);
  add(new THREE.CylinderGeometry(0.262, 0.262, 0.07, 16), band, 0, 0.33, -0.02, motor).scale.set(1.06, 1, 1.27);
  box(black, 0, 0.02, 0, 0.3, 0.22, 0.34, motor);
  box(black, 0, -0.46, -0.04, 0.15, 0.95, 0.2, motor);
  box(black, 0, -0.82, -0.08, 0.34, 0.04, 0.36, motor);
  box(black, 0.16, 0.2, 0.34, 0.07, 0.07, 0.6, motor);
  mergeRigid(root); // one mesh per material
  return { root, body, motor, len, width: w };
}
