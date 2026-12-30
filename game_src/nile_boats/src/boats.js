// Four outboard river boats of our own: planked hull, seats, a driver in a life jacket, canopy, flag and a number.
import * as THREE from 'three';

export const BOATS = [
  { ar: 'النسر', en: 'Eagle', len: 4.4, w: 1.9, canopy: true },
  { ar: 'البلطي', en: 'Bolty', len: 3.9, w: 1.8, canopy: false },
  { ar: 'الفلاح', en: 'Fellah', len: 5.0, w: 2.1, canopy: true },
  { ar: 'الشهاب', en: 'Comet', len: 4.6, w: 1.6, canopy: false },
];
export const PAINTS = [0xe8582a, 0x1f7ac8, 0x1f9a6a, 0xd82a4a, 0xf0b020, 0x7a4ac0];
const DIGITS = '٠١٢٣٤٥٦٧٨٩';

/** A hull lofted from cross sections: blunt stern, pointed rising bow. Faces +z. */
function hull(len, w, y0, y1, inset = 0) {
  const pos = [], idx = [], N = 14;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const half = (w / 2 - inset) * (t < 0.55 ? 0.86 + t * 0.25 : Math.max(0.02, 1 - ((t - 0.55) / 0.45) ** 2));
    const rise = t > 0.6 ? (t - 0.6) ** 2 * 2.6 : 0;
    const z = -len / 2 + t * len;
    pos.push(-half, y1 + rise, z, -half * 0.7, y0 + rise * 1.4, z, half * 0.7, y0 + rise * 1.4, z, half, y1 + rise, z);
  }
  for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) { const a = i * 4 + k, b = a + 1, c = a + 4, d = c + 1; idx.push(a, b, c, b, d, c); }
  idx.push(0, 2, 1, 0, 3, 2); // the stern
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  return flat;
}

function numberPlate(n) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 64);
  g.fillStyle = '#14203a'; g.font = '900 44px Tajawal, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(String(n).split('').map((d) => DIGITS[+d]).join(''), 64, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeBoat({ kind = 0, paint = 0, number = 142, lite = false, lantern = false }) {
  const spec = BOATS[kind];
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body);
  const std = (color, roughness = 0.5, extra) => new THREE.MeshStandardMaterial({ color, roughness, side: THREE.DoubleSide, ...extra });
  const colour = std(PAINTS[paint], 0.35, { metalness: 0.2 }), white = std(0xf4efe4, 0.45), wood = std(0xa8743c, 0.7), dark = std(0x20242c, 0.4, { metalness: 0.5 });
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  const { len, w } = spec;
  add(hull(len, w, 0.0, 0.42), white);
  add(hull(len * 1.005, w * 1.04, 0.42, 0.72), colour);
  add(hull(len * 0.9, w, 0.3, 0.68, 0.16), wood, 0, 0, -0.04); // the planked inside
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.11, 0.09, len * 0.74), wood, s * (w / 2 - 0.03), 0.75, -len * 0.1);
  for (const z of [-len * 0.2, len * 0.08]) add(new THREE.BoxGeometry(w * 0.84, 0.08, 0.34), wood, 0, 0.66, z);
  // the outboard motor
  const motor = new THREE.Group(); motor.position.set(0, 0.62, -len / 2 - 0.12); body.add(motor);
  add(new THREE.CapsuleGeometry(0.2, 0.24, 4, 10), dark, 0, 0.3, 0, motor).scale.set(1.1, 1, 1.35);
  add(new THREE.BoxGeometry(0.46, 0.07, 0.5), std(PAINTS[paint], 0.3), 0, 0.3, 0, motor);
  add(new THREE.CylinderGeometry(0.07, 0.07, 0.95, 8), dark, 0, -0.3, -0.02, motor);
  // the driver
  const skin = std(0xc98a5a, 0.7);
  add(new THREE.CapsuleGeometry(0.24, 0.34, 4, 10), std(0xff8a1a, 0.8), 0, 1.12, -len * 0.22);
  add(new THREE.SphereGeometry(0.22, 14, 10), skin, 0, 1.62, -len * 0.22);
  add(new THREE.SphereGeometry(0.235, 14, 8, 0, 6.3, 0, 1.5), std(0x1a2a4a, 0.8), 0, 1.66, -len * 0.22);
  for (const s of [-1, 1]) add(new THREE.CapsuleGeometry(0.07, 0.36, 4, 8), skin, s * 0.3, 1.08, -len * 0.27).rotation.x = -0.9;
  if (spec.canopy) {
    for (const s of [-1, 1]) for (const z of [-0.05, len * 0.2]) add(new THREE.CylinderGeometry(0.035, 0.035, 1.3, 6), dark, s * w * 0.36, 1.3, z);
    add(new THREE.BoxGeometry(w * 0.86, 0.08, len * 0.34), colour, 0, 1.97, len * 0.08);
    add(new THREE.BoxGeometry(w * 0.9, 0.05, len * 0.36), white, 0, 1.92, len * 0.08);
  } else {
    add(new THREE.BoxGeometry(w * 0.6, 0.45, 0.06), std(0x9ad8ff, 0.1, { transparent: true, opacity: 0.45, metalness: 0.6 }), 0, 0.98, len * 0.16).rotation.x = -0.4;
  }
  add(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), dark, -w * 0.38, 1.3, -len * 0.42);
  const flag = add(new THREE.PlaneGeometry(0.55, 0.34), std(PAINTS[(paint + 2) % PAINTS.length], 0.8), -w * 0.38, 1.72, -len * 0.42 - 0.29);
  flag.rotation.y = Math.PI / 2;
  const plate = new THREE.MeshStandardMaterial({ map: numberPlate(number), roughness: 0.6 });
  for (const s of [-1, 1]) { const p = add(new THREE.PlaneGeometry(0.66, 0.3), plate, s * (w / 2 * 0.9 + 0.035), 0.56, -len * 0.3); p.rotation.y = s * Math.PI / 2; }
  add(new THREE.PlaneGeometry(0.6, 0.28), plate, w * 0.24, 0.5, -len / 2 - 0.025).rotation.y = Math.PI;
  if (lantern) add(new THREE.SphereGeometry(0.16, 10, 8), std(0xffd890, 0.4, { emissive: 0xffa840, emissiveIntensity: 4 }), 0, 1.05, len * 0.4);
  void lite;
  return { root, body, motor, flag, len, width: w };
}
