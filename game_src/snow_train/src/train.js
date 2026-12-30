// A steam locomotive and its cars, built in code, with turning wheels and a moving side rod.
import * as THREE from 'three';
import { mergeRigid } from '../../cozy_kit/merge_static.js';

const std = (color, roughness = 0.4, metalness = 0.55, extra) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

export function makeTrain({ cars = 4 } = {}) {
  const black = std(0x1a1c22, 0.34, 0.75), red = std(0xb0201a, 0.35, 0.5), brass = std(0xd8a040, 0.25, 0.95), wood = std(0x7a4a26, 0.85, 0), dark = std(0x2a1a14, 0.8, 0.1);
  const glass = std(0xffd890, 0.3, 0, { emissive: 0xffa840, emissiveIntensity: 2.2 }), lamp = std(0xfff2c0, 0.2, 0, { emissive: 0xffd060, emissiveIntensity: 6 });
  const steel = std(0x9aa0aa, 0.3, 0.9);
  const box = (g, m, x, y, z, sx, sy, sz) => { const o = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const cyl = (g, m, x, y, z, r0, r1, h, seg = 18, axis) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, seg), m); o.position.set(x, y, z); if (axis === 'z') o.rotation.x = Math.PI / 2; if (axis === 'x') o.rotation.z = Math.PI / 2; o.castShadow = true; g.add(o); return o; };
  const wheels = [];
  const wheel = (g, x, y, z, r) => {
    const w = new THREE.Group(); w.position.set(x, y, z);
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(r - 0.06, 0.07, 8, 24), steel); tyre.rotation.y = Math.PI / 2; w.add(tyre);
    for (let i = 0; i < 4; i++) box(w, red, 0, 0, 0, 0.07, r * 1.85, 0.08).rotation.x = (i / 4) * Math.PI;
    cyl(w, brass, 0, 0, 0, 0.11, 0.11, 0.16, 10, 'x');
    g.add(w); wheels.push({ w, r });
  };

  const engine = new THREE.Group();
  box(engine, black, 0, 0.86, 0.1, 1.7, 0.22, 5.6);
  cyl(engine, black, 0, 1.72, 0.9, 0.72, 0.72, 3.0, 24, 'z'); // boiler
  cyl(engine, std(0x22262e, 0.5, 0.6), 0, 1.72, 2.5, 0.76, 0.76, 0.3, 24, 'z'); // smoke box door
  cyl(engine, brass, 0, 1.72, 2.68, 0.12, 0.12, 0.08, 12, 'z');
  for (const z of [-0.2, 0.7, 1.6]) { const band = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.045, 8, 32), brass); band.position.set(0, 1.72, z); engine.add(band); }
  cyl(engine, black, 0, 2.62, 1.9, 0.18, 0.2, 0.55);
  cyl(engine, black, 0, 3.12, 1.9, 0.22, 0.46, 0.55); // funnel stack
  cyl(engine, brass, 0, 3.42, 1.9, 0.48, 0.48, 0.1);
  cyl(engine, brass, 0, 2.5, 0.85, 0.3, 0.26, 0.35);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 8, 0, 6.3, 0, 1.6), brass); dome.position.set(0, 2.68, 0.85); engine.add(dome);
  cyl(engine, brass, 0, 2.55, 0, 0.07, 0.07, 0.45, 8);
  cyl(engine, black, 0, 2.42, 2.45, 0.2, 0.2, 0.34, 14, 'z'); // head lamp
  cyl(engine, lamp, 0, 2.42, 2.64, 0.16, 0.16, 0.04, 16, 'z');
  // cab
  box(engine, red, 0, 1.55, -1.75, 1.85, 1.2, 1.6);
  for (const s of [-1, 1]) { for (const z of [-2.45, -1.05]) box(engine, black, s * 0.86, 2.55, z, 0.12, 0.9, 0.12); for (const z of [-2.05, -1.45]) box(engine, glass, s * 0.92, 1.85, z, 0.04, 0.5, 0.42); }
  box(engine, black, 0, 3.05, -1.75, 2.15, 0.14, 2.0);
  box(engine, black, 0, 2.55, -1.02, 1.7, 0.9, 0.1);
  // cow catcher
  for (let i = -4; i <= 4; i++) { const b = box(engine, red, i * 0.19, 0.5, 3.15 - Math.abs(i) * 0.11, 0.07, 0.07, 0.95); b.rotation.x = 0.62; }
  box(engine, red, 0, 0.82, 2.85, 1.7, 0.14, 0.2);
  for (const s of [-1, 1]) {
    for (const z of [-1.55, -0.45, 0.65]) wheel(engine, s * 0.86, 0.6, z, 0.55);
    wheel(engine, s * 0.82, 0.36, 2.15, 0.32);
    cyl(engine, black, s * 0.86, 0.72, 1.65, 0.27, 0.27, 0.7, 14, 'z');
  }
  const rods = [-1, 1].map((s) => box(engine, steel, s * 1.0, 0.6, -0.45, 0.06, 0.12, 2.4));
  for (const r of rods) r.userData.keepMesh = true;

  const tender = new THREE.Group();
  box(tender, black, 0, 1.35, 0, 1.75, 0.9, 2.4);
  box(tender, brass, 0, 1.82, 0, 1.8, 0.07, 2.45);
  for (let i = 0; i < 26; i++) { const c = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22 + (i % 3) * 0.06), std(0x0c0c10, 0.6, 0.3)); c.position.set(((i % 5) - 2) * 0.3, 1.88 + (i % 4) * 0.05, ((i % 6) - 2.5) * 0.36); tender.add(c); }

  const logs = new THREE.Group();
  box(logs, dark, 0, 0.95, 0, 1.8, 0.18, 3.6);
  for (const s of [-1, 1]) for (const z of [-1.4, 1.4]) box(logs, black, s * 0.86, 1.45, z, 0.1, 0.9, 0.1);
  for (const [x, y] of [[-0.55, 1.3], [0, 1.3], [0.55, 1.3], [-0.28, 1.76], [0.28, 1.76], [0, 2.2]]) { cyl(logs, wood, x, y, 0, 0.27, 0.27, 3.3, 10, 'z'); for (const z of [-1.66, 1.66]) cyl(logs, std(0xd0a878, 0.8, 0), x, y, z, 0.22, 0.22, 0.03, 10, 'z'); }

  const coach = (paint) => {
    const g = new THREE.Group(); const body = std(paint, 0.4, 0.35);
    box(g, body, 0, 1.75, 0, 1.85, 1.5, 3.7);
    box(g, brass, 0, 1.3, 0, 1.9, 0.08, 3.75);
    cyl(g, black, 0, 2.5, 0, 0.95, 0.95, 3.85, 16, 'z').scale.set(1, 1, 0.36);
    for (const s of [-1, 1]) for (let z = -1.35; z <= 1.36; z += 0.67) box(g, glass, s * 0.94, 2.0, z, 0.03, 0.55, 0.4);
    return g;
  };
  const freight = () => {
    const g = new THREE.Group();
    box(g, std(0x6a3420, 0.8, 0.1), 0, 1.75, 0, 1.85, 1.55, 3.6);
    for (const s of [-1, 1]) { for (let z = -1.6; z <= 1.61; z += 0.4) box(g, dark, s * 0.94, 1.75, z, 0.03, 1.5, 0.05); box(g, black, s * 0.95, 1.75, 0, 0.04, 1.3, 1.0); }
    box(g, black, 0, 2.58, 0, 1.98, 0.12, 3.75);
    return g;
  };
  const kinds = [logs, coach(0x8a1f24), freight(), coach(0x1c4a6a)];
  const list = [engine, tender, ...kinds.slice(0, cars)];
  for (const car of list.slice(1)) for (const s of [-1, 1]) for (const z of [-1.15, -0.55, 0.55, 1.15]) wheel(car, s * 0.82, 0.36, z * (car === tender ? 0.75 : 1.05), 0.32);
  // where each vehicle's middle rides, behind the engine's
  const offsets = []; let back = 0;
  list.forEach((c, i) => { if (i) back += i === 1 ? 4.6 : i === 2 ? 3.8 : 4.3; offsets.push(back); });
  for (const c of list) mergeRigid(c); // one mesh per material: the same picture with far fewer draws
  return {
    cars: list, offsets,
    roll(dist) { for (const q of wheels) q.w.rotation.x += dist / q.r; const a = wheels[0].w.rotation.x; rods.forEach((r, i) => { r.position.y = 0.6 + Math.sin(a + i * 1.57) * 0.22; r.position.z = -0.45 + Math.cos(a + i * 1.57) * 0.22; }); },
  };
}
