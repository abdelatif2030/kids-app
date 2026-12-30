// Four off-road cars of our own design, made in code. No real make, badge or name. Facing +z.
import * as THREE from 'three';
import { bakeStatic } from '../../cozy_kit/merge_static.js';

export const PAINTS = [0x15171c, 0xe8e8ea, 0xc8202a, 0x1c56c8, 0x1f7a44, 0xe8a018];
export const CARS = [
  { id: 'fortress', ar: 'القلعة', en: 'Fortress' }, // the boxy jeep with the spare wheel on the back
  { id: 'falcon', ar: 'الصقر', en: 'Falcon' }, // the sporty SUV
  { id: 'camel', ar: 'الجمل', en: 'Camel' }, // the pickup
  { id: 'comet', ar: 'الشهاب', en: 'Comet' }, // the rally car
];

// side profiles as [z, y]
const SHAPES = [
  { lower: [[2.1, 0.55], [2.15, 1.25], [1.0, 1.42], [-2.05, 1.42], [-2.1, 0.55]], cabin: [[0.95, 1.4], [0.78, 2.42], [-1.98, 2.46], [-2.02, 1.4]], width: 2.0, wheel: 0.56, spare: true, rack: true },
  { lower: [[2.25, 0.55], [2.3, 1.0], [1.85, 1.22], [0.9, 1.4], [-1.95, 1.48], [-2.15, 0.6]], cabin: [[0.9, 1.38], [0.05, 2.1], [-1.35, 2.14], [-1.95, 1.46]], width: 2.02, wheel: 0.52, rack: false },
  { lower: [[2.2, 0.6], [2.25, 1.25], [1.25, 1.45], [-2.35, 1.3], [-2.35, 0.6]], cabin: [[1.15, 1.42], [0.75, 2.34], [-0.45, 2.34], [-0.6, 1.4]], width: 2.0, wheel: 0.6, bed: true, rack: false },
  { lower: [[2.3, 0.45], [2.35, 0.85], [1.1, 1.12], [-1.4, 1.2], [-2.1, 1.12], [-2.15, 0.5]], cabin: [[0.85, 1.1], [0.0, 1.76], [-0.95, 1.78], [-1.7, 1.16]], width: 1.96, wheel: 0.46, wing: true },
];

const cache = new Map();
const std = (color, roughness = 0.6, metalness = 0.1, extra) => {
  const k = `${color}|${roughness}|${metalness}|${extra ? JSON.stringify(extra) : ''}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }));
  return cache.get(k);
};
const put = (parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
};
function slab(points, width, bevel = 0.09) {
  const s = new THREE.Shape();
  points.forEach(([z, y], i) => (i ? s.lineTo(z, y) : s.moveTo(z, y)));
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2 });
  g.rotateY(-Math.PI / 2);
  g.translate(width / 2 - bevel, 0, 0);
  return g;
}
function plate() {
  if (cache.has('plate')) return cache.get('plate');
  const c = document.createElement('canvas');
  c.width = 256; c.height = 72;
  const g = c.getContext('2d');
  g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, 256, 72);
  g.fillStyle = '#1c56c8'; g.fillRect(0, 0, 256, 18);
  g.fillStyle = '#111'; g.font = '900 38px Tajawal, sans-serif'; g.textAlign = 'center';
  g.fillText('رحلتي ١٢٣', 128, 60);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 });
  cache.set('plate', m);
  return m;
}

function wheel(r, lite) {
  const g = new THREE.Group();
  const seg = lite ? 18 : 28;
  put(g, new THREE.CylinderGeometry(r, r, 0.42, seg), std(0x121214, 0.95, 0), 0, 0, 0, 0, 0, Math.PI / 2);
  const tread = std(0x0a0a0b, 1, 0);
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; put(g, new THREE.BoxGeometry(0.46, 0.09, 0.14), tread, 0, Math.cos(a) * r, Math.sin(a) * r, a, 0, 0); }
  const rim = std(0xb8bcc4, 0.25, 0.95);
  put(g, new THREE.CylinderGeometry(r * 0.58, r * 0.58, 0.45, seg), std(0x2a2c32, 0.4, 0.8), 0, 0, 0, 0, 0, Math.PI / 2);
  for (let i = 0; i < 5; i++) put(g, new THREE.BoxGeometry(0.47, r * 1.1, 0.07), rim, 0, 0, 0, (i / 5) * Math.PI, 0, 0);
  put(g, new THREE.CylinderGeometry(r * 0.16, r * 0.16, 0.5, 12), rim, 0, 0, 0, 0, 0, Math.PI / 2);
  return g;
}

export function makeTrailCar({ kind = 0, paint = 0, lite = false, snow = false } = {}) {
  const d = SHAPES[kind % SHAPES.length];
  const color = PAINTS[paint % PAINTS.length];
  const skin = lite
    ? new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.45 })
    : new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.1 });
  const black = std(0x16171a, 0.7, 0.2);
  const glass = std(0x1a2c3c, 0.05, 0.9);
  const chrome = std(0xd8dae0, 0.2, 1);
  const tail = std(0x500504, 0.3, 0.2, { emissive: 0xff2414, emissiveIntensity: 1.3 });
  const head = std(0xfff4d0, 0.2, 0.2, { emissive: 0xffe4a0, emissiveIntensity: 2 });
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const W = d.width;
  const back = Math.min(...d.lower.map((p) => p[0])), front = Math.max(...d.lower.map((p) => p[0]));

  put(body, slab(d.lower, W), skin);
  put(body, slab(d.cabin, W - 0.22, 0.07), skin);
  // windows: an inset dark slab showing on both sides, a windscreen and a rear window
  const [a, b, c, e] = d.cabin;
  put(body, slab([[a[0] - 0.22, a[1] + 0.14], [b[0] - 0.16, b[1] - 0.16], [c[0] + 0.18, c[1] - 0.16], [e[0] + 0.2, e[1] + 0.14]], W - 0.19, 0.02), glass);
  const pane = (p, q, width, out) => {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    put(body, new THREE.BoxGeometry(width, len * 0.7, 0.04), glass, 0, (p[1] + q[1]) / 2 + 0.05, (p[0] + q[0]) / 2 + out, Math.atan2(q[0] - p[0], q[1] - p[1]), 0, 0);
  };
  pane(a, b, W - 0.55, 0.05);
  pane(e, c, W - 0.55, -0.05);
  put(body, new THREE.BoxGeometry(0.03, 0.6, 0.06), black, W / 2 - 0.09, (a[1] + b[1]) / 2, (b[0] + c[0]) / 2);
  put(body, new THREE.BoxGeometry(0.03, 0.6, 0.06), black, -W / 2 + 0.09, (a[1] + b[1]) / 2, (b[0] + c[0]) / 2);
  // bumpers, arches, steps, grille, lamps, mirrors
  put(body, new THREE.BoxGeometry(W + 0.08, 0.3, 0.32), black, 0, 0.62, front - 0.02);
  put(body, new THREE.BoxGeometry(W + 0.08, 0.3, 0.3), black, 0, 0.62, back + 0.02);
  for (const sx of [-1, 1]) {
    put(body, new THREE.BoxGeometry(0.18, 0.14, front - back - 2.2), black, sx * (W / 2 + 0.02), 0.6, (front + back) / 2);
    for (const z of [front - 0.72, back + 0.72]) put(body, new THREE.TorusGeometry(d.wheel + 0.1, 0.1, 6, 18, Math.PI), black, sx * (W / 2 - 0.02), d.wheel, z, 0, Math.PI / 2, 0);
    put(body, new THREE.BoxGeometry(0.22, 0.2, 0.14), black, sx * (W / 2 + 0.12), a[1] + 0.2, a[0] - 0.05);
    put(body, new THREE.BoxGeometry(0.34, 0.2, 0.05), head, sx * (W / 2 - 0.32), 1.0, front + 0.01);
    put(body, new THREE.BoxGeometry(0.34, 0.16, 0.05), tail, sx * (W / 2 - 0.26), 1.1, back - 0.01);
    put(body, new THREE.BoxGeometry(0.02, 0.05, 0.24), chrome, sx * (W / 2 + 0.01), 1.22, 0.1); // handles
  }
  put(body, new THREE.BoxGeometry(0.8, 0.3, 0.05), black, 0, 1.0, front + 0.02);
  for (let i = 0; i < 4; i++) put(body, new THREE.BoxGeometry(0.76, 0.02, 0.06), chrome, 0, 0.9 + i * 0.07, front + 0.03);
  put(body, new THREE.BoxGeometry(0.7, 0.2, 0.03), plate(), 0, 0.66, back - 0.16, 0, Math.PI, 0);
  put(body, new THREE.BoxGeometry(1.1, 0.07, 0.05), tail, 0, c[1] - 0.06, c[0] - 0.02); // high brake lamp
  if (d.spare) {
    const s = new THREE.Group();
    s.position.set(0, 1.5, back - 0.22);
    s.rotation.y = Math.PI / 2;
    s.add(wheel(0.52, lite));
    body.add(s);
    put(body, new THREE.TorusGeometry(0.4, 0.035, 8, 28), chrome, 0, 1.5, back - 0.46);
    put(body, new THREE.CylinderGeometry(0.11, 0.11, 0.06, 20), chrome, 0, 1.5, back - 0.47, Math.PI / 2, 0, 0);
  }
  if (d.rack) {
    const y = Math.max(b[1], c[1]) + 0.14;
    for (const sx of [-1, 1]) put(body, new THREE.BoxGeometry(0.07, 0.07, b[0] - c[0] - 0.2), black, sx * (W / 2 - 0.25), y, (b[0] + c[0]) / 2);
    for (let i = 0; i < 5; i++) put(body, new THREE.BoxGeometry(W - 0.45, 0.05, 0.08), black, 0, y, c[0] + 0.25 + i * ((b[0] - c[0] - 0.5) / 4));
    for (let i = 0; i < 4; i++) put(body, new THREE.SphereGeometry(0.08, 8, 6), head, -0.45 + i * 0.3, y + 0.08, b[0] - 0.1);
  }
  if (d.bed) {
    for (const sx of [-1, 1]) put(body, new THREE.BoxGeometry(0.12, 0.34, 1.6), skin, sx * (W / 2 - 0.08), 1.5, back + 0.85);
    put(body, new THREE.BoxGeometry(W - 0.1, 0.34, 0.12), skin, 0, 1.5, back + 0.08);
    for (let i = 0; i < 3; i++) put(body, new THREE.BoxGeometry(0.62, 0.42, 0.5), std(0x9a6a38, 0.8, 0), (i - 1) * 0.55, 1.58, back + 0.6 + (i % 2) * 0.55, 0, i * 0.3, 0);
    put(body, new THREE.BoxGeometry(W - 0.3, 0.09, 0.09), chrome, 0, 2.05, -0.75);
  }
  if (d.wing) {
    put(body, new THREE.BoxGeometry(W - 0.1, 0.07, 0.42), black, 0, 1.56, back + 0.16);
    for (const sx of [-1, 1]) put(body, new THREE.BoxGeometry(0.08, 0.4, 0.2), black, sx * 0.6, 1.36, back + 0.2);
    put(body, new THREE.BoxGeometry(0.3, 0.02, front - back - 0.4), std(0xf4f4f4, 0.3, 0.2), 0, 1.23, 1.4);
  }
  if (snow) { // a dusting on the roof and bonnet
    const white = std(0xf4f8ff, 0.85, 0);
    put(body, new THREE.BoxGeometry(W - 0.5, 0.06, b[0] - c[0] - 0.3), white, 0, Math.max(b[1], c[1]) + 0.02, (b[0] + c[0]) / 2);
  }

  const wheels = [], steer = [];
  for (const z of [front - 0.72, back + 0.72]) {
    for (const sx of [-1, 1]) {
      const hub = new THREE.Group();
      hub.position.set(sx * (W / 2 + 0.02), d.wheel, z);
      const spin = wheel(d.wheel, lite);
      hub.add(spin);
      root.add(hub);
      bakeStatic(spin);
      wheels.push(spin);
      if (z > 0) steer.push(hub);
    }
  }
  root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  bakeStatic(body);
  return { root, body, wheels, steer, radius: d.wheel, rear: back + 0.72, width: W };
}
