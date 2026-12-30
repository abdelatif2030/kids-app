// A detailed sport bike with an animal rider, made in code (our own shape, no real make): faired body, chrome forks,
// spoked alloy wheels with red rim lines, double exhaust, head and tail lamps, and a rider in a hooded racing jacket
// whose limbs run from joint to joint, so leaning into a corner drops the inside knee. Facing +z.
// makeSportBike() returns { root, lean, front, back, flames, rider, knees }.
import * as THREE from 'three';
import { bakeStatic } from './merge_static.js';

const cache = new Map();
function std(color, roughness = 0.6, metalness = 0.1, extra) {
  const k = `${color}|${roughness}|${metalness}|${extra ? JSON.stringify(extra) : ''}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }));
  return cache.get(k);
}
function paint(color, lite) {
  const k = `p${color}|${lite}`;
  if (!cache.has(k)) {
    cache.set(k, lite
      ? new THREE.MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.5 })
      : new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, metalness: 0.5, clearcoat: 1, clearcoatRoughness: 0.08 }));
  }
  return cache.get(k);
}
const put = (parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
};
const UP = new THREE.Vector3(0, 1, 0);
/** A rounded limb from a to b. */
function limb(parent, mat, a, b, r) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const d = vb.clone().sub(va);
  const m = put(parent, new THREE.CapsuleGeometry(r, d.length(), 4, 10), mat);
  m.position.copy(va).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(UP, d.normalize());
  return m;
}
function slab(points, width, bevel = 0.05) {
  const s = new THREE.Shape();
  points.forEach(([z, y], i) => (i ? s.lineTo(z, y) : s.moveTo(z, y)));
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2 });
  g.rotateY(-Math.PI / 2);
  g.translate(width / 2 - bevel, 0, 0);
  return g;
}

function wheel(r, width, rimLine, lite) {
  const g = new THREE.Group();
  const seg = lite ? 20 : 32;
  put(g, new THREE.TorusGeometry(r - width / 2, width / 2, lite ? 8 : 12, seg), std(0x141416, 0.92, 0), 0, 0, 0, 0, Math.PI / 2, 0);
  const alloy = std(0x2e3038, 0.28, 0.9);
  put(g, new THREE.TorusGeometry(r - width, 0.022, 6, seg), alloy, 0, 0, 0, 0, Math.PI / 2, 0);
  for (const sx of [-1, 1]) put(g, new THREE.TorusGeometry(r - width - 0.03, 0.011, 6, seg), std(rimLine, 0.3, 0.6, { emissive: rimLine, emissiveIntensity: 0.6 }), sx * 0.03, 0, 0, 0, Math.PI / 2, 0);
  for (let i = 0; i < 6; i++) put(g, new THREE.BoxGeometry(0.03, (r - width) * 2, 0.045), alloy, 0, 0, 0, (i / 6) * Math.PI, 0, 0);
  put(g, new THREE.CylinderGeometry(0.075, 0.075, width * 1.1, 14), alloy, 0, 0, 0, 0, 0, Math.PI / 2);
  put(g, new THREE.CylinderGeometry((r - width) * 0.62, (r - width) * 0.62, 0.012, 24), std(0xb8bcc4, 0.35, 1), width * 0.45, 0, 0, 0, 0, Math.PI / 2);
  return g;
}

export function makeSportBike({ color = 0xd8241a, accent = 0xf4f4f4, jacket = 0x8a8478, driverKind = 'fox', helmet = 0xd8241a, lite = false } = {}) {
  const root = new THREE.Group();
  const lean = new THREE.Group();
  root.add(lean);
  const body = new THREE.Group();
  lean.add(body);
  const skin = paint(color, lite);
  const second = paint(accent, lite);
  const dark = std(0x17181c, 0.55, 0.45);
  const chrome = std(0xd6d8de, 0.18, 1);
  const gold = std(0xc89a34, 0.25, 1);
  const tail = std(0x600806, 0.3, 0.2, { emissive: 0xff2010, emissiveIntensity: 3 });
  const lamp = std(0xfff6d8, 0.2, 0.2, { emissive: 0xffe8b0, emissiveIntensity: 2.4 });

  // engine, frame, swingarm
  put(body, new THREE.BoxGeometry(0.34, 0.3, 0.5), dark, 0, 0.5, 0.02);
  for (let i = 0; i < 4; i++) put(body, new THREE.BoxGeometry(0.4, 0.028, 0.36), chrome, 0, 0.4 + i * 0.07, 0.1);
  for (const sx of [-1, 1]) limb(body, chrome, [sx * 0.13, 0.52, -0.15], [sx * 0.13, 0.4, -0.72], 0.038);
  // forks and clip-ons
  for (const sx of [-1, 1]) {
    limb(body, gold, [sx * 0.115, 0.4, 0.8], [sx * 0.115, 0.98, 0.52], 0.036);
    limb(body, dark, [sx * 0.1, 0.98, 0.5], [sx * 0.34, 0.95, 0.42], 0.028);
    put(body, new THREE.BoxGeometry(0.11, 0.06, 0.02), chrome, sx * 0.36, 1.08, 0.5); // mirrors
  }
  // fairing: nose, belly, tank, tail unit
  put(body, slab([[1.02, 0.78], [0.86, 1.0], [0.52, 1.1], [0.34, 0.86], [0.56, 0.66]], 0.44), skin);
  put(body, slab([[0.62, 0.66], [0.42, 0.86], [-0.12, 0.66], [-0.1, 0.34], [0.36, 0.3]], 0.46), skin);
  put(body, slab([[0.4, 0.86], [0.24, 1.08], [-0.14, 1.04], [-0.3, 0.86], [-0.12, 0.66]], 0.36, 0.12), skin);
  put(body, slab([[-0.28, 0.88], [-0.34, 0.99], [-0.98, 1.14], [-1.06, 1.02], [-0.6, 0.78]], 0.26), skin);
  put(body, new THREE.BoxGeometry(0.22, 0.06, 0.36), dark, 0, 0.99, -0.44); // seat
  for (const sx of [-1, 1]) {
    put(body, new THREE.BoxGeometry(0.012, 0.07, 0.6), second, sx * 0.233, 0.56, 0.2, 0.16, 0, 0);
    put(body, new THREE.BoxGeometry(0.012, 0.045, 0.5), second, sx * 0.14, 1.04, -0.72, -0.24, 0, 0);
    put(body, new THREE.SphereGeometry(0.06, 10, 8), lamp, sx * 0.1, 0.87, 0.98).scale.set(1.3, 0.7, 0.5);
  }
  const screen = put(body, new THREE.SphereGeometry(0.19, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), std(0x24384c, 0.06, 0.9, { transparent: true, opacity: 0.75 }), 0, 1.07, 0.6, 0.55, 0, 0);
  screen.scale.set(1, 1.1, 0.8);
  // tail lamp, plate, mudguard, exhausts
  put(body, new THREE.BoxGeometry(0.19, 0.06, 0.04), tail, 0, 1.06, -1.08);
  put(body, new THREE.BoxGeometry(0.2, 0.13, 0.02), std(0xf2ead8, 0.6, 0.1), 0, 0.82, -1.05, -0.25, 0, 0);
  for (const [z, y] of [[-0.74, 0.4], [0.8, 0.4]]) put(body, new THREE.TorusGeometry(0.43, 0.04, 6, 16, Math.PI * 0.55), skin, 0, y, z, 0, Math.PI / 2, 0).rotation.set(0, Math.PI / 2, Math.PI * 0.22);
  for (const sx of [-1, 1]) {
    limb(body, chrome, [sx * 0.19, 0.46, -0.35], [sx * 0.2, 0.68, -0.98], 0.065);
    put(body, new THREE.CylinderGeometry(0.05, 0.05, 0.04, 12), dark, sx * 0.2, 0.695, -1.07, Math.PI / 2 - 0.33, 0, 0);
  }

  const axle = (z, w) => {
    const g = new THREE.Group();
    g.position.set(0, 0.4, z);
    g.add(wheel(0.4, w, 0xe8342a, lite));
    lean.add(g);
    return g;
  };
  const front = axle(0.8, 0.13);
  const back = axle(-0.74, 0.2);

  const flames = new THREE.Group();
  flames.position.set(0, 0.7, -1.12);
  for (const x of [-0.2, 0.2]) {
    put(flames, new THREE.ConeGeometry(0.09, 0.8, 8), new THREE.MeshBasicMaterial({ color: 0x40a0ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }), x, 0, -0.38, -Math.PI / 2, 0, 0);
    put(flames, new THREE.ConeGeometry(0.04, 0.45, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 4, 6) }), x, 0, -0.22, -Math.PI / 2, 0, 0);
  }
  flames.visible = false;
  lean.add(flames);

  // the rider: tucked over the tank
  const rider = new THREE.Group();
  lean.add(rider);
  const cloth = std(jacket, 0.85, 0);
  const trousers = std(0x23252e, 0.8, 0);
  const glove = std(0x141416, 0.6, 0.1);
  limb(rider, cloth, [0, 1.08, -0.36], [0, 1.42, 0.02], 0.17); // back
  put(rider, new THREE.SphereGeometry(0.15, 12, 10), cloth, 0, 1.46, -0.04).scale.set(1.15, 0.75, 0.8); // the hood
  put(rider, new THREE.BoxGeometry(0.2, 0.14, 0.03), paint(helmet, lite), 0, 1.3, -0.25, 0.75, 0, 0); // back badge
  for (const sx of [-1, 1]) {
    limb(rider, cloth, [sx * 0.19, 1.4, 0.04], [sx * 0.3, 1.14, 0.18], 0.07);
    limb(rider, cloth, [sx * 0.3, 1.14, 0.18], [sx * 0.31, 0.98, 0.42], 0.06);
    put(rider, new THREE.SphereGeometry(0.07, 10, 8), glove, sx * 0.31, 0.97, 0.44);
  }
  const knees = [];
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(sx * 0.12, 1.06, -0.34); // the hip
    limb(leg, trousers, [0, 0, 0], [sx * 0.16, -0.24, 0.34], 0.095);
    limb(leg, trousers, [sx * 0.16, -0.24, 0.34], [sx * 0.12, -0.6, 0.06], 0.075);
    put(leg, new THREE.SphereGeometry(0.075, 10, 8), glove, sx * 0.12, -0.66, 0.1).scale.set(0.9, 0.8, 1.6);
    put(leg, new THREE.SphereGeometry(0.06, 8, 6), chrome, sx * 0.2, -0.25, 0.37); // knee slider
    rider.add(leg);
    knees.push(leg);
  }
  const head = new THREE.Group();
  head.position.set(0, 1.6, 0.14);
  rider.add(head);
  const fur = std({ fox: 0xe8762a, bear: 0x8a5a34, cat: 0xc9c4bb, bunny: 0xf2ece2, panda: 0xf4f4f0, raccoon: 0x8a8680 }[driverKind] ?? 0xe8762a, 0.9, 0);
  put(head, new THREE.SphereGeometry(0.19, 18, 14), paint(helmet, lite)).scale.set(1, 1, 1.08);
  put(head, new THREE.SphereGeometry(0.16, 14, 10), std(0x101820, 0.05, 0.9), 0, -0.01, 0.07).scale.set(1.05, 0.55, 1);
  put(head, new THREE.BoxGeometry(0.05, 0.05, 0.3), second, 0, 0.175, -0.01);
  if (driverKind !== 'human') for (const sx of [-1, 1]) { // the ears stick out of the helmet
    if (driverKind === 'bunny') put(head, new THREE.SphereGeometry(0.05, 8, 6), fur, sx * 0.09, 0.3, -0.03).scale.set(1, 2.6, 0.7);
    else if (driverKind === 'fox' || driverKind === 'cat') put(head, new THREE.ConeGeometry(0.065, 0.14, 8), fur, sx * 0.12, 0.2, 0, 0, 0, -sx * 0.35);
    else put(head, new THREE.SphereGeometry(0.062, 10, 8), fur, sx * 0.14, 0.17, 0);
  }
  if (driverKind === 'fox' || driverKind === 'raccoon' || driverKind === 'cat') limb(rider, fur, [0, 1.02, -0.5], [0, 1.12, -0.86], 0.065); // tail

  const statics = [body, front, back, head, ...knees];
  for (const g of statics) g.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  rider.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  for (const g of [body, front, back, head, ...knees]) bakeStatic(g);
  return { root, lean, front, back, flames, rider, knees };
}
