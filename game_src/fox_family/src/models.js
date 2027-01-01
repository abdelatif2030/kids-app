// Models for «أم الثعلب ومغامرات العيور», built from shapes in code: the fox mother with a lavender bow (as on the owner's
// card) and her cubs, cars, tractors, pickup trucks with crates, vans, the log train, logs, ice floes, lily pads,
// seasonal trees (round green, orange autumn, snowy pines), bushes, berries, and the cozy tree-stump den.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const cache = new Map();
export function mat(color, emissive = 0, ei = 1) {
  const k = `${color}|${emissive}|${ei}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshLambertMaterial({ color, emissive, emissiveIntensity: ei }));
  return cache.get(k);
}
const extra = new Map();
export function paintMat(color) { const k = `p${color}`; if (!extra.has(k)) extra.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.2 })); return extra.get(k); }
export function furMat(color) { const k = `f${color}`; if (!extra.has(k)) extra.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0, emissive: color, emissiveIntensity: 0.14 })); return extra.get(k); }
export function glassMat() { if (!extra.has('g')) extra.set('g', new THREE.MeshStandardMaterial({ color: 0xaee4ff, roughness: 0.08, metalness: 0.45 })); return extra.get('g'); }
export function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  return o;
}
export function cyl(rt, rb, h, m, x = 0, y = 0, z = 0, seg = 14) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  o.position.set(x, y, z);
  return o;
}
export function ball(r, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 14) {
  const o = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg - 4)), m);
  o.position.set(x, y, z);
  o.scale.set(sx, sy, sz);
  return o;
}
export function cone(r, h, m, x = 0, y = 0, z = 0, seg = 10) {
  const o = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), m);
  o.position.set(x, y, z);
  return o;
}

/** A fox (facing -z, the way she hops) on four jointed legs; `cub` makes a small one. Move it with animateFox(). */
export function makeFox(cub = false, hero = 'fox') {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const C0 = { fox: [0xf5761f, 0xd8590f, 0x4a2a1a], rabbit: [0xcfc2d8, 0xa99cb8, 0x8d809c], snow: [0xeaf4ff, 0xb9d2ec, 0x7f9cc0], gold: [0xffc62e, 0xe09a10, 0x7a4a10] }[hero] || [0xf5761f, 0xd8590f, 0x4a2a1a];
  const fur = furMat(C0[0]); const furDark = furMat(C0[1]); const white = furMat(0xfff3e2); const sock = furMat(C0[2]);
  const black = paintMat(0x1a1010); const shine = mat(0xffffff, 0xffffff, 0.8); const pink = furMat(0xff9aa8);
  const capsule = (r, len, m, x, y, z) => { const o = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 14), m); o.position.set(x, y, z); return o; };
  const torso = capsule(0.23, 0.32, fur, 0, 0.58, 0.04); torso.rotation.x = Math.PI / 2; body.add(torso);
  body.add(ball(0.2, white, 0, 0.5, -0.19, 0.95, 1, 0.85, 16)); // white chest
  body.add(ball(0.17, white, 0, 0.45, 0.04, 0.85, 0.7, 1.7, 14)); // belly
  body.add(ball(0.19, fur, 0, 0.62, 0.22, 1.25, 1.05, 1, 16)); // round hips

  const head = new THREE.Group();
  head.position.set(0, 0.98, -0.34);
  head.add(ball(0.29, fur, 0, 0, 0, 1.08, 0.94, 0.98, 20));
  for (const s of [-1, 1]) {
    const cheek = cone(0.13, 0.26, white, s * 0.24, -0.1, -0.06, 8); cheek.rotation.z = -s * 1.9; head.add(cheek);
    head.add(ball(0.13, white, s * 0.12, -0.09, -0.17, 1, 0.85, 0.9, 12));
  }
  const snout = cone(0.13, 0.3, fur, 0, -0.04, -0.33, 14); snout.rotation.x = -Math.PI / 2; head.add(snout);
  head.add(ball(0.1, white, 0, -0.11, -0.3, 1, 0.65, 1.45, 14));
  head.add(ball(0.055, black, 0, -0.035, -0.48, 1.15, 0.9, 0.9, 10));
  head.add(ball(0.04, black, 0, -0.16, -0.39, 1.7, 0.35, 0.6, 8)); // smile
  const eyes = [];
  for (const s of [-1, 1]) {
    const eye = new THREE.Group(); eye.position.set(s * 0.12, 0.06, -0.255);
    eye.add(ball(0.082, mat(0xffffff, 0xffffff, 0.35), 0, 0, 0, 1, 1.15, 0.55, 14));
    eye.add(ball(0.055, black, -s * 0.008, -0.005, -0.035, 1, 1.15, 0.55, 12));
    eye.add(ball(0.018, shine, 0.018, 0.028, -0.07, 1, 1, 0.5, 6));
    head.add(eye); eyes.push(eye);
    const brow = ball(0.05, furDark, s * 0.13, 0.17, -0.235, 1.4, 0.35, 0.5, 8); brow.rotation.z = -s * 0.2; head.add(brow);
    head.add(ball(0.045, pink, s * 0.22, -0.045, -0.2, 1.1, 0.7, 0.4, 8));
  }
  const ears = [];
  for (const s of [-1, 1]) {
    const ear = new THREE.Group(); ear.position.set(s * 0.18, 0.2, 0.01); ear.rotation.z = -s * 0.28;
    ear.add(cone(0.13, 0.3, fur, 0, 0.12, 0, 10));
    const inner = cone(0.075, 0.2, white, 0, 0.09, -0.065, 8); ear.add(inner);
    ear.add(cone(0.062, 0.12, sock, 0, 0.23, 0, 10));
    if (hero === 'rabbit') ear.scale.set(0.8, 2.1, 0.8);
    head.add(ear); ears.push(ear);
  }
  if (!cub) {
    const bow = new THREE.Group();
    bow.position.set(0.17, 0.24, -0.1);
    for (const s of [-1, 1]) { const b = ball(0.09, paintMat(0xb08af0), s * 0.09, 0, 0, 1.1, 0.75, 0.45, 10); b.rotation.z = s * 0.35; bow.add(b); }
    bow.add(ball(0.045, paintMat(0x8a5ad8), 0, 0, -0.02, 1, 1, 1, 8));
    head.add(bow);
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.05, 10, 20), paintMat(0xb08af0)); scarf.position.set(0, 0.76, -0.27); scarf.rotation.x = 1.15; body.add(scarf);
    const drop = cone(0.08, 0.18, paintMat(0xb08af0), 0, 0.66, -0.44, 4); drop.rotation.x = Math.PI; body.add(drop);
  }
  body.add(head);

  // four legs: a hip, a knee and a paw each, so she really walks and leaps
  const legs = [];
  for (const [x, z, front] of [[-0.15, -0.17, true], [0.15, -0.17, true], [-0.17, 0.22, false], [0.17, 0.22, false]]) {
    const hip = new THREE.Group(); hip.position.set(x, 0.5, z);
    hip.add(ball(front ? 0.095 : 0.125, fur, 0, -0.02, 0, 0.85, 1.25, 1, 10));
    hip.add(capsule(0.062, 0.12, fur, 0, -0.13, 0));
    const knee = new THREE.Group(); knee.position.y = -0.23;
    knee.add(capsule(0.05, 0.13, sock, 0, -0.1, 0));
    knee.add(ball(0.075, sock, 0, -0.21, -0.03, 1, 0.75, 1.35, 10));
    for (const tx of [-0.03, 0.03]) knee.add(ball(0.026, sock, tx, -0.22, -0.12, 1, 0.8, 1, 6));
    hip.add(knee); body.add(hip);
    legs.push({ hip, knee, front, side: x < 0 ? -1 : 1 });
  }

  // a big bushy tail in three swaying parts with a white tip
  const tail = new THREE.Group(); tail.position.set(0, 0.64, 0.34);
  tail.add(ball(0.12, fur, 0, 0.04, 0.12, 1, 1, 1.7, 14));
  const t2 = new THREE.Group(); t2.position.set(0, 0.08, 0.25); tail.add(t2);
  t2.add(ball(0.17, fur, 0, 0.04, 0.11, 1, 1, 1.5, 14));
  const t3 = new THREE.Group(); t3.position.set(0, 0.1, 0.29); t2.add(t3);
  t3.add(ball(0.13, white, 0, 0.03, 0.06, 1, 1, 1.4, 12));
  t3.add(cone(0.075, 0.2, white, 0, 0.08, 0.27, 10).rotateX(1.2));
  if (hero === 'rabbit') { tail.scale.setScalar(0.45); body.add(ball(0.13, white, 0, 0.66, 0.42, 1, 1, 1, 10)); }
  body.add(tail);

  root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  root.scale.setScalar(cub ? 1.05 : 1.8);
  return { root, body, head, legs, tail, tailParts: [t2, t3], ears, eyes, stride: 0, phase: 0, yaw: 0 };
}

/** One frame of life. `moving` starts the running legs, `air` is 0..1 inside a leap. */
export function animateFox(f, dt, time, { moving = false, air = 0, yaw = 0, seed = 0 } = {}) {
  f.stride = moving ? 1 : Math.max(0, f.stride - dt * 3.2);
  const run = f.stride;
  f.phase += dt * (run > 0 ? 17 : 0);
  const leap = air > 0 && air < 1 ? Math.sin(air * Math.PI) : 0;
  for (const l of f.legs) {
    // front and back pairs swing against each other, like a bounding fox; the left paw leads a little
    const ph = f.phase + (l.front ? 0 : Math.PI) + (l.side < 0 ? 0.6 : 0);
    let swing = Math.sin(ph) * 0.85 * run;
    let bend = Math.max(0, Math.cos(ph)) * 1.1 * run;
    if (leap) { swing = (l.front ? 0.95 : -0.95) * leap; bend = (l.front ? 1.1 : 0.5) * leap; }
    l.hip.rotation.x = swing;
    l.knee.rotation.x = l.front ? -bend : bend * 0.8;
  }
  const breathe = Math.sin(time * 2.6 + seed);
  f.body.position.y = run > 0 && !leap ? Math.abs(Math.sin(f.phase)) * 0.07 * run : breathe * 0.012;
  f.body.rotation.x = leap ? Math.cos(air * Math.PI) * 0.3 : Math.sin(f.phase) * 0.07 * run;
  f.head.rotation.y = (1 - run) * Math.sin(time * 0.9 + seed * 2) * 0.35;
  f.head.rotation.x = (1 - run) * (0.3 + Math.sin(time * 1.7 + seed) * 0.07); // looks up at the child
  f.head.rotation.z = (1 - run) * Math.sin(time * 0.6 + seed) * 0.08;
  const wag = run > 0 ? 9 : 3.2;
  f.tail.rotation.set(-0.35 - leap * 0.25, Math.sin(time * wag + seed) * 0.35, 0);
  f.tailParts[0].rotation.y = Math.sin(time * wag + seed - 0.8) * 0.3; f.tailParts[0].rotation.x = -0.2;
  f.tailParts[1].rotation.y = Math.sin(time * wag + seed - 1.6) * 0.3; f.tailParts[1].rotation.x = -0.1;
  const blink = (time + seed * 1.3) % 3.4 < 0.12 ? 0.12 : 1;
  for (const e of f.eyes) e.scale.y = blink;
  const flick = (time + seed) % 4.3 < 0.3 ? Math.sin(time * 40) * 0.2 : 0;
  f.ears[0].rotation.x = flick; f.ears[1].rotation.x = -leap * 0.35;
  // turn the short way round, smoothly
  const d = Math.atan2(Math.sin(yaw - f.yaw), Math.cos(yaw - f.yaw));
  f.yaw += d * Math.min(1, dt * 14);
  f.root.rotation.y = f.yaw;
}

export function makeVehicle(kind, color) {
  const g = new THREE.Group(); // along +x
  const rbox = (w, h, d, m, x, y, z, r = 0.12) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m); o.position.set(x, y, z); return o; };
  const paint = paintMat(color); const white = paintMat(0xf6f6f2); const glass = glassMat(); const dark = mat(0x2a2a32); const chrome = paintMat(0xd8dde4);
  const lamp = mat(0xfff6c0, 0xffee99, 0.9); const tail = mat(0xe8303a, 0x901018, 0.7);
  const wheel = (x, z, r = 0.22) => {
    const out = z < 0 ? -1 : 1;
    const t = new THREE.Mesh(new THREE.TorusGeometry(r * 0.66, r * 0.34, 10, 18), mat(0x1c1c22)); t.position.set(x, r, z); g.add(t);
    const hub = cyl(r * 0.5, r * 0.5, 0.12, chrome, x, r, z + out * 0.02, 14); hub.rotation.x = Math.PI / 2; g.add(hub);
    g.add(ball(r * 0.18, paint, x, r, z + out * 0.09, 1, 1, 0.6, 8));
  };
  const face = (x, y, z) => { for (const s of [-1, 1]) g.add(ball(0.085, lamp, x, y, s * z, 0.6, 1, 1, 10)); g.add(rbox(0.1, 0.11, z * 2 + 0.26, chrome, x - 0.01, y - 0.17, 0, 0.05)); };
  const back = (x, y, z) => { for (const s of [-1, 1]) g.add(ball(0.06, tail, x, y, s * z, 0.6, 1, 1, 8)); };
  if (kind === 'toktok') {
    g.add(rbox(1.0, 0.36, 0.68, paint, -0.12, 0.44, 0, 0.16));
    g.add(rbox(0.34, 0.3, 0.3, paint, 0.56, 0.42, 0, 0.12));
    g.add(rbox(0.7, 0.42, 0.64, glass, -0.18, 0.82, 0, 0.12));
    for (const [x, z] of [[-0.55, -0.31], [-0.55, 0.31], [0.18, -0.31], [0.18, 0.31]]) g.add(box(0.05, 0.48, 0.05, dark, x, 0.84, z));
    g.add(rbox(0.96, 0.13, 0.74, mat(0x20202a), -0.18, 1.12, 0, 0.06));
    g.add(rbox(0.5, 0.05, 0.76, mat(0xffd23a), -0.18, 1.2, 0, 0.02));
    face(0.72, 0.5, 0.09); back(-0.63, 0.48, 0.22);
    wheel(0.58, 0, 0.2); for (const z of [-0.36, 0.36]) wheel(-0.44, z, 0.2);
  } else if (kind === 'cart') {
    // a donkey pulling a painted cart full of fruit
    const hide = mat(0x9a8a82), muzzle = mat(0xeae0d8);
    g.add(rbox(0.62, 0.34, 0.32, hide, 0.45, 0.62, 0, 0.16));
    for (const x of [0.24, 0.66]) for (const z of [-0.1, 0.1]) g.add(cyl(0.045, 0.04, 0.46, hide, x, 0.23, z, 7));
    g.add(rbox(0.22, 0.42, 0.2, hide, 0.74, 0.86, 0, 0.09)); g.add(rbox(0.32, 0.2, 0.22, hide, 0.88, 1.06, 0, 0.1)); g.add(rbox(0.14, 0.15, 0.19, muzzle, 1.04, 1.02, 0, 0.06));
    for (const z of [-0.08, 0.08]) { g.add(rbox(0.07, 0.3, 0.06, hide, 0.8, 1.3, z, 0.03)); g.add(ball(0.028, dark, 0.95, 1.13, z * 1.4, 1, 1, 1, 6)); }
    g.add(rbox(0.86, 0.14, 0.72, mat(0x9a6a32), -0.36, 0.5, 0, 0.05));
    for (const z of [-0.34, 0.34]) g.add(rbox(0.86, 0.2, 0.07, paint, -0.36, 0.66, z, 0.03));
    for (let i = 0; i < 8; i++) g.add(ball(0.12, paintMat(i % 3 ? 0xf29a1e : 0x6ab83a), -0.64 + (i % 4) * 0.19, 0.68 + (i > 3 ? 0.1 : 0), i % 2 ? 0.12 : -0.12, 1, 1, 1, 8));
    for (const z of [-0.44, 0.44]) wheel(-0.42, z, 0.27);
  } else if (kind === 'tractor') {
    g.add(rbox(0.95, 0.45, 0.62, paint, 0.2, 0.58, 0, 0.18));
    g.add(rbox(0.56, 0.6, 0.66, glass, -0.3, 1.02, 0, 0.1));
    for (const [x, z] of [[-0.55, -0.3], [-0.55, 0.3], [-0.05, -0.3], [-0.05, 0.3]]) g.add(box(0.06, 0.62, 0.06, paint, x, 1.02, z));
    g.add(rbox(0.72, 0.12, 0.8, paint, -0.3, 1.38, 0, 0.06));
    g.add(cyl(0.05, 0.05, 0.55, dark, 0.45, 1.05, 0.15, 8)); g.add(cyl(0.08, 0.08, 0.1, chrome, 0.45, 1.36, 0.15, 8));
    for (const z of [-0.46, 0.46]) { wheel(-0.32, z, 0.4); wheel(0.52, z, 0.23); g.add(rbox(0.62, 0.1, 0.2, paint, -0.32, 0.86, z, 0.05)); }
    face(0.68, 0.64, 0.2); back(-0.58, 0.6, 0.24);
  } else if (kind === 'truck') {
    g.add(rbox(0.74, 0.72, 0.82, paint, 0.74, 0.62, 0, 0.22));
    g.add(rbox(0.46, 0.3, 0.85, glass, 0.89, 0.8, 0, 0.08));
    g.add(rbox(1.42, 0.22, 0.82, paint, -0.36, 0.4, 0, 0.08));
    for (const z of [-0.39, 0.39]) g.add(rbox(1.42, 0.22, 0.06, paint, -0.36, 0.6, z, 0.03));
    g.add(rbox(0.06, 0.22, 0.82, paint, -1.06, 0.6, 0, 0.03));
    for (let i = 0; i < 3; i++) { g.add(rbox(0.36, 0.3, 0.56, mat(0xc08a48), -0.76 + i * 0.4, 0.66, 0, 0.04)); for (const z of [-0.14, 0.14]) g.add(ball(0.1, paintMat(i === 1 ? 0xf29a1e : 0xe83a3a), -0.76 + i * 0.4, 0.86, z, 1, 1, 1, 8)); }
    face(1.11, 0.52, 0.27); back(-1.09, 0.45, 0.3);
    for (const z of [-0.44, 0.44]) { wheel(0.72, z, 0.24); wheel(-0.64, z, 0.24); }
  } else if (kind === 'van') {
    g.add(rbox(2.3, 0.9, 0.86, white, -0.05, 0.75, 0, 0.3));
    g.add(rbox(2.32, 0.24, 0.88, paint, -0.05, 0.5, 0, 0.1));
    for (const x of [-0.72, -0.2, 0.32]) g.add(rbox(0.4, 0.3, 0.9, glass, x, 0.93, 0, 0.07));
    g.add(rbox(0.3, 0.34, 0.8, glass, 0.98, 0.93, 0, 0.1));
    g.add(rbox(1.5, 0.08, 0.6, paint, -0.2, 1.23, 0, 0.04));
    face(1.1, 0.6, 0.27); back(-1.2, 0.6, 0.3);
    for (const z of [-0.44, 0.44]) { wheel(0.72, z, 0.23); wheel(-0.78, z, 0.23); }
  } else {
    // a little round car
    g.add(rbox(1.4, 0.4, 0.78, paint, 0, 0.45, 0, 0.19));
    g.add(rbox(0.8, 0.42, 0.7, glass, -0.08, 0.76, 0, 0.2));
    g.add(rbox(0.62, 0.12, 0.72, paint, -0.12, 0.99, 0, 0.06));
    g.add(box(0.06, 0.32, 0.72, paint, -0.1, 0.8, 0));
    face(0.68, 0.5, 0.24); back(-0.69, 0.5, 0.25);
    for (const z of [-0.4, 0.4]) { wheel(0.44, z, 0.21); wheel(-0.44, z, 0.21); }
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

/** The log train: a little steam engine with flatcars stacked with logs (along +x). */
export function makeTrain() {
  const g = new THREE.Group();
  g.add(box(1.8, 0.6, 0.9, mat(0x2a6a3a), 0, 0.6, 0));
  g.add(cyl(0.38, 0.38, 1.3, mat(0x2a6a3a), 0.3, 1.1, 0, 14).rotateZ(Math.PI / 2));
  g.add(box(0.7, 0.9, 0.9, mat(0xc0302a), -0.6, 1.25, 0));
  g.add(cyl(0.12, 0.16, 0.55, mat(0x2a2a2a), 0.8, 1.55, 0, 10));
  g.add(cone(0.35, 0.4, mat(0xe8c040), 1.05, 0.5, 0, 4).rotateZ(-Math.PI / 2));
  for (let c = 1; c <= 3; c++) {
    g.add(box(2.0, 0.25, 0.9, mat(0x6a4a2a), -c * 2.2, 0.45, 0));
    for (let k = 0; k < 3; k++) g.add(cyl(0.18, 0.18, 1.8, mat(0x9a6a3a), -c * 2.2, 0.75 + (k % 2) * 0.28, (k - 1) * 0.28, 10).rotateZ(Math.PI / 2));
  }
  for (let i = 0; i < 8; i++) { const w = cyl(0.2, 0.2, 0.95, mat(0x1e1e24), 0.6 - i * 1.1, 0.22, 0, 12); w.rotation.x = Math.PI / 2; g.add(w); }
  return g;
}

export function makeLog(len, kind) {
  if (kind === 'floe') return box(len, 0.25, 0.9, mat(0xf2f8ff), 0, 0.05, 0);
  if (kind === 'boat') {
    // a flat painted river boat, wide enough for a whole family of foxes
    const g = new THREE.Group();
    const rb = (w, h, d, m, x, y, z, r) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); o.position.set(x, y, z); g.add(o); };
    const hull = [0xd8483a, 0x2a8ac8, 0x2a9a6a][Math.floor(len * 10) % 3];
    rb(len, 0.3, 0.94, paintMat(hull), 0, 0.02, 0, 0.14);
    rb(len - 0.3, 0.08, 0.74, mat(0xd8a868), 0, 0.17, 0, 0.03);
    for (const z of [-0.45, 0.45]) rb(len - 0.2, 0.07, 0.07, paintMat(0xfff4e0), 0, 0.21, z, 0.03);
    for (const x of [-1, 1]) rb(0.2, 0.22, 0.5, paintMat(0xffc830), x * (len / 2 - 0.06), 0.16, 0, 0.07);
    return g;
  }
  if (kind === 'lily') {
    const g = new THREE.Group();
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.48, 18, 0.3, Math.PI * 1.85), mat(0x4ab84a));
    pad.rotation.x = -Math.PI / 2;
    pad.position.y = 0.06;
    g.add(pad);
    g.add(ball(0.08, mat(0xff9ad8), 0.15, 0.12, 0.1, 1, 0.6, 1, 8));
    return g;
  }
  const g = new THREE.Group();
  const log = cyl(0.36, 0.36, len, mat(0x9a6a3a), 0, 0.1, 0, 12);
  log.rotation.z = Math.PI / 2;
  g.add(log);
  for (const s of [-1, 1]) { const end = cyl(0.3, 0.3, 0.02, mat(0xe8c890), s * (len / 2 + 0.005), 0.1, 0, 12); end.rotation.z = Math.PI / 2; g.add(end); }
  return g;
}

export function makeTree(season, s = 1) {
  const g = new THREE.Group();
  if (season === 'winter') {
    g.add(cyl(0.12 * s, 0.16 * s, 0.6 * s, mat(0x6a4426), 0, 0.3 * s, 0, 7));
    for (let k = 0; k < 3; k++) {
      g.add(cone((0.75 - k * 0.18) * s, 0.8 * s, mat(0x2a6a4a), 0, (0.8 + k * 0.45) * s, 0, 8));
      g.add(cone((0.55 - k * 0.14) * s, 0.35 * s, mat(0xf4f8ff), 0, (1.05 + k * 0.45) * s, 0, 8));
    }
    return g;
  }
  g.add(cyl(0.12 * s, 0.18 * s, 0.9 * s, mat(0x7a4a28), 0, 0.45 * s, 0, 7));
  const leaf = season === 'autumn' ? [0xe8742a, 0xd84a2a, 0xf2b02a] : [0x4aa84a, 0x5ac05a, 0x3a9a3a];
  g.add(ball(0.6 * s, mat(leaf[0]), 0, 1.25 * s, 0, 1, 0.9, 1, 10));
  g.add(ball(0.42 * s, mat(leaf[1]), 0.35 * s, 1.05 * s, 0.15 * s, 1, 0.9, 1, 9));
  g.add(ball(0.4 * s, mat(leaf[2]), -0.32 * s, 1.1 * s, -0.12 * s, 1, 0.9, 1, 9));
  return g;
}

export function makeBerry() {
  const g = new THREE.Group();
  g.add(ball(0.16, mat(0xe8203a, 0x6a0010, 0.25), 0, 0.2, 0, 1, 1.1, 1, 12));
  for (let i = 0; i < 6; i++) g.add(ball(0.025, mat(0xffe0a0), Math.cos(i) * 0.12, 0.22 + Math.sin(i * 2) * 0.06, Math.sin(i) * 0.12, 1, 1, 1, 5));
  g.add(cone(0.08, 0.08, mat(0x3a9a3a), 0, 0.38, 0, 5));
  return g;
}

/** The cozy den: a big tree stump with a round doorway, a little roof of leaves and a lantern. */
export function makeDen(season) {
  const g = new THREE.Group();
  g.add(cyl(1.4, 1.7, 1.8, mat(0x8a5a32), 0, 0.9, 0, 18));
  const top = cyl(1.4, 1.4, 0.08, mat(0xe8c890), 0, 1.82, 0, 18);
  g.add(top);
  for (let i = 1; i < 4; i++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(i * 0.32, 0.03, 4, 24), mat(0xb08050)); ring.rotation.x = Math.PI / 2; ring.position.y = 1.87; g.add(ring); }
  const door = new THREE.Mesh(new THREE.CircleGeometry(0.6, 20, 0, Math.PI), mat(0x2a1810));
  door.position.set(0, 0.25, 1.62);
  g.add(door);
  g.add(box(1.2, 0.5, 0.02, mat(0x2a1810), 0, 0.0, 1.62));
  g.add(ball(0.12, mat(0xffd27a, 0xffb040, 0.9), 0.85, 1.2, 1.4, 1, 1.2, 1, 8));
  const leaf = season === 'winter' ? 0xf4f8ff : season === 'autumn' ? 0xe8742a : 0x5ac05a;
  for (let i = 0; i < 6; i++) g.add(ball(0.5, mat(leaf), Math.cos(i) * 0.9, 2.1, Math.sin(i) * 0.9, 1, 0.5, 1, 8));
  return g;
}

/** A lane strip texture: grass (season), road with dashes, water, or a railway. */
export function laneTexture(type, season, place) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 32;
  const g = c.getContext('2d');
  if (type === 'road') {
    g.fillStyle = place?.road ?? (season === 'winter' ? '#4a4e58' : '#3a3d46');
    g.fillRect(0, 0, 256, 32);
    g.fillStyle = '#f4f4f4';
    g.fillRect(0, 1, 256, 1.5);
    g.fillRect(0, 29.5, 256, 1.5);
    for (let i = 0; i < 256; i += 32) g.fillRect(i + 4, 15, 16, 3);
    if (season === 'winter') { g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(0, 0, 256, 3); g.fillRect(0, 29, 256, 3); }
  } else if (type === 'river' || type === 'lily') {
    g.fillStyle = place?.water ?? (season === 'winter' ? '#5aa8c8' : '#3a9ab0');
    g.fillRect(0, 0, 256, 32);
    g.strokeStyle = 'rgba(255,255,255,0.4)';
    for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo((i * 41) % 256, (i * 7) % 32); g.lineTo((i * 41) % 256 + 14, (i * 7) % 32); g.stroke(); }
  } else if (type === 'rail') {
    g.fillStyle = '#9a8a7a';
    g.fillRect(0, 0, 256, 32);
    g.fillStyle = '#6a4a2a';
    for (let i = 0; i < 256; i += 12) g.fillRect(i, 4, 6, 24);
    g.fillStyle = '#c8ccd4';
    g.fillRect(0, 8, 256, 3);
    g.fillRect(0, 21, 256, 3);
  } else {
    const base = place?.ground[0] ?? '#5aaa3a';
    const alt = place?.ground[1] ?? '#4f9c34';
    g.fillStyle = base;
    g.fillRect(0, 0, 256, 32);
    g.fillStyle = alt;
    for (let i = 0; i < 256; i += 64) g.fillRect(i, 0, 32, 32);
    if (place?.desert) for (let i = 0; i < 70; i++) { g.fillStyle = i % 2 ? 'rgba(150,100,40,.35)' : 'rgba(255,240,200,.5)'; g.fillRect((i * 37) % 256, (i * 13) % 32, 2, 1.5); }
    if (season === 'autumn' && !place) for (let i = 0; i < 30; i++) { g.fillStyle = ['#e8742a', '#d84a2a', '#f2b02a'][i % 3]; g.fillRect((i * 53) % 256, (i * 17) % 32, 3, 2); }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
