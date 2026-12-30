// The planes a child can choose from. All of them are open from the start and fly the same way: only the look differs.
import * as THREE from 'three';
import { toyJet, shine, metal } from './rich.js';
import { makePlane } from './models.js';

export const PLANE_CHOICES = [
  { id: 'grey', ar: 'النفّاثة الرمادي', en: 'Grey Jet' },
  { id: 'red', ar: 'الصاروخة الحمرا', en: 'Red Jet' },
  { id: 'gold', ar: 'النسر الدهبي', en: 'Golden Eagle' },
  { id: 'liner', ar: 'طيارة الركاب', en: 'Airliner' },
  { id: 'prop', ar: 'أم مروحة', en: 'Propeller' },
  { id: 'biplane', ar: 'أم جناحين', en: 'Biplane' },
  { id: 'rocket', ar: 'صاروخ الفضا', en: 'Space Rocket' },
];
export const planeChoice = (id) => (PLANE_CHOICES.some((p) => p.id === id) ? id : 'grey');

const JET_PAINT = {
  red: { paint: 0xe8342a, wing: 0xff5a4a, dark: 0x8a1a1a, tip: 0xffffff },
  gold: { paint: 0xf2b824, wing: 0xffd45a, dark: 0x7a5a10, tip: 0x2a2a34 },
};

function flameCones(spots, z, r) {
  const flame = new THREE.Group();
  const fire = new THREE.MeshBasicMaterial({ color: 0xffa23a, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending });
  for (const [x, y] of spots) { const c = new THREE.Mesh(new THREE.ConeGeometry(r, 2.2, 14).rotateX(Math.PI / 2), fire); c.position.set(x, y, 1.1); flame.add(c); }
  flame.position.z = z; flame.visible = false;
  return flame;
}

function shell(env) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const add = (geo, color, x = 0, y = 0, z = 0, extra) => { const o = new THREE.Mesh(geo, metal(color, env, { metalness: 0.25, roughness: 0.35, ...extra })); o.position.set(x, y, z); body.add(o); return o; };
  const flat = (points, depth, color) => {
    const sh = new THREE.Shape(); points.forEach(([x, z], i) => (i ? sh.lineTo(x, z) : sh.moveTo(x, z)));
    return add(new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }).rotateX(Math.PI / 2), color);
  };
  const fin = (color, h) => { const sh = new THREE.Shape(); [[0, 0], [1.1, 0], [1.3, h], [0.85, h]].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); return add(new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: false }).rotateY(-Math.PI / 2), color, 0.05); };
  return { root, body, add, flat, fin };
}

/** A round friendly passenger plane with windows and two engines under the wings. */
function airliner(env) {
  const { root, body, add, flat, fin } = shell(env);
  add(new THREE.CapsuleGeometry(0.55, 3.8, 8, 20).rotateX(Math.PI / 2), 0xf6f8ff);
  add(new THREE.SphereGeometry(0.4, 16, 12), 0x23456a, 0, 0.2, -2.2, { metalness: 0.9, roughness: 0.1 }).scale.set(1, 0.6, 0.9);
  for (let i = 0; i < 8; i++) for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.09, 8, 6), 0x2a6ab8, s * 0.53, 0.14, -1.3 + i * 0.36);
  for (const s of [-1, 1]) {
    flat([[0.4 * s, -0.5], [3.0 * s, 0.8], [3.0 * s, 1.2], [0.4 * s, 0.75]], 0.09, 0xd8e0ee).position.y = -0.1;
    flat([[0.3 * s, 1.7], [1.35 * s, 2.45], [1.35 * s, 2.7], [0.3 * s, 2.4]], 0.07, 0xd8e0ee);
    add(new THREE.CylinderGeometry(0.3, 0.26, 1.0, 16).rotateX(Math.PI / 2), 0x2a78c8, 1.35 * s, -0.45, 0.35);
    add(new THREE.CircleGeometry(0.2, 16), 0x20242c, 1.35 * s, -0.45, -0.16).rotation.y = Math.PI;
  }
  fin(0xe8483a, 1.5).position.set(0.05, 0.35, 1.3);
  add(new THREE.TorusGeometry(0.56, 0.05, 8, 24), 0x2a78c8, 0, 0, 1.2);
  const flame = flameCones([[1.35, -0.45], [-1.35, -0.45]], 0.9, 0.2); body.add(flame);
  return { root, body, prop: null, flame, kind: 'jet' };
}

/** A toy space rocket flying on its side. */
function rocket(env) {
  const { root, body, add, flat, fin } = shell(env);
  add(new THREE.CylinderGeometry(0.62, 0.7, 2.8, 20).rotateX(Math.PI / 2), 0xf0f2f8, 0, 0, 0.3);
  add(new THREE.ConeGeometry(0.62, 1.5, 20).rotateX(-Math.PI / 2), 0xe8342a, 0, 0, -1.85);
  add(new THREE.SphereGeometry(0.34, 16, 12), 0x6ad8ff, 0, 0.52, -0.3, { metalness: 0.9, roughness: 0.08 });
  add(new THREE.TorusGeometry(0.36, 0.07, 8, 20), 0xffd23a, 0, 0.6, -0.3).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(0.42, 0.55, 0.45, 18, 1, true).rotateX(Math.PI / 2), 0x3a4050, 0, 0, 1.9);
  for (const s of [-1, 1]) flat([[0.55 * s, 0.3], [1.9 * s, 1.5], [1.9 * s, 2.1], [0.55 * s, 1.7]], 0.12, 0xe8342a);
  fin(0xe8342a, 1.1).position.set(0.05, 0.45, 0.7);
  add(new THREE.CircleGeometry(0.4, 18), 0xffd9a0, 0, 0, 2.12, { emissive: 0xffa23a });
  const flame = flameCones([[0, 0]], 2.1, 0.42); body.add(flame);
  return { root, body, prop: null, flame, kind: 'jet' };
}

export function choosePlane(id, env) {
  switch (planeChoice(id)) {
    case 'liner': return airliner(env);
    case 'rocket': return rocket(env);
    case 'prop': return shine(makePlane('player'), env);
    case 'biplane': return shine(makePlane('biplane'), env);
    default: return toyJet(env, JET_PAINT[id]);
  }
}
