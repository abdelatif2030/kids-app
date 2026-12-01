// Real 3D characters for the tower: a chibi knight and the floor's creatures, built from three.js primitives,
// lit and rendered offscreen into small canvases that the 2D layer blits in place of the painted sprites.
// Poses are driven by the same `time` and `pose` the 2D art used, so attacks, hits and idle bobbing still read.
import * as THREE from 'three';

// The painted sprites stay the default until the 3D models clearly beat them. Flip to true to try the 3D set.
const ENABLED = false;
const S = 192;
let R = null;
let broken = false;
const cache = new Map();

const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.05, ...o });
const SPH = new THREE.SphereGeometry(1, 20, 14);
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 16);
const CONE = new THREE.ConeGeometry(1, 1, 14);

const ball = (p, x, y, z, sx, sy, sz, mat) => { const m = new THREE.Mesh(SPH, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); p.add(m); return m; };
const box = (p, x, y, z, sx, sy, sz, mat) => { const m = new THREE.Mesh(BOX, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); p.add(m); return m; };
const cyl = (p, x, y, z, r, h, mat) => { const m = new THREE.Mesh(CYL, mat); m.position.set(x, y, z); m.scale.set(r, h, r); p.add(m); return m; };
const cone = (p, x, y, z, r, h, mat) => { const m = new THREE.Mesh(CONE, mat); m.position.set(x, y, z); m.scale.set(r, h, r); p.add(m); return m; };

function ensure() {
  if (R || broken) return R;
  try {
    const cv = document.createElement('canvas'); cv.width = cv.height = S;
    const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true });
    r.setClearColor(0, 0); r.setSize(S, S, false); r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xfff2dd, 0x5a6a88, 1.15));
    const key = new THREE.DirectionalLight(0xfff0d0, 2.1); key.position.set(-3, 5, 6); scene.add(key);
    const rim = new THREE.DirectionalLight(0x9fd8ff, 0.8); rim.position.set(4, 3, -4); scene.add(rim);
    const cam = new THREE.OrthographicCamera(-1.05, 1.05, 1.85, -0.2, 0.1, 30); cam.position.set(0, 0, 9);
    R = { cv, r, scene, cam };
  } catch (e) { broken = true; R = null; }
  return R;
}

const SKIN = '#f7cba9';
const OL = 0x2a1e2e;

/* ---------- the knight ---------- */
function knight() {
  const root = new THREE.Group();
  const armor = M('#4a86d8', { metalness: 0.45, roughness: 0.35 });
  const armor2 = M('#2f5ea8', { metalness: 0.5, roughness: 0.32 });
  const gold = M('#f2c34a', { metalness: 0.7, roughness: 0.28 });
  const skin = M(SKIN);
  const steel = M('#dfe8f2', { metalness: 0.8, roughness: 0.22 });
  const leather = M('#8a5a34');

  const body = new THREE.Group(); root.add(body);
  // legs
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(-0.16, 0.52, 0); legR.position.set(0.16, 0.52, 0);
  for (const [g, sx] of [[legL, -1], [legR, 1]]) {
    cyl(g, 0, -0.2, 0, 0.11, 0.4, armor2);
    box(g, 0, -0.42, 0.06, 0.22, 0.12, 0.3, leather);
    body.add(g);
  }
  // torso
  box(body, 0, 0.78, 0, 0.52, 0.5, 0.34, armor);
  box(body, 0, 0.9, 0.02, 0.4, 0.2, 0.36, gold);
  cyl(body, 0, 1.02, 0, 0.24, 0.12, armor2);
  // arms
  const armL = new THREE.Group(), armR = new THREE.Group();
  armL.position.set(-0.32, 0.95, 0); armR.position.set(0.32, 0.95, 0);
  cyl(armL, 0, -0.18, 0, 0.1, 0.34, armor2);
  cyl(armR, 0, -0.18, 0, 0.1, 0.34, armor2);
  ball(armL, 0, -0.38, 0, 0.11, 0.11, 0.11, skin);
  ball(armR, 0, -0.38, 0, 0.11, 0.11, 0.11, skin);
  body.add(armL, armR);
  // head
  const head = new THREE.Group(); head.position.set(0, 1.3, 0); body.add(head);
  ball(head, 0, 0, 0, 0.27, 0.27, 0.26, skin);
  const helmet = M('#3f74c4', { metalness: 0.55, roughness: 0.3 });
  const hm = new THREE.Mesh(SPH, helmet); hm.position.set(0, 0.04, 0); hm.scale.set(0.31, 0.3, 0.3); hm.rotation.x = -0.2; head.add(hm);
  hm.geometry = new THREE.SphereGeometry(1, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5);
  box(head, 0, 0.16, 0.02, 0.06, 0.16, 0.44, gold);
  cone(head, 0, 0.3, -0.02, 0.07, 0.24, M('#e8384f'));
  ball(head, -0.1, -0.03, 0.22, 0.065, 0.08, 0.04, M('#22182a'));
  ball(head, 0.1, -0.03, 0.22, 0.065, 0.08, 0.04, M('#22182a'));
  ball(head, -0.085, 0.0, 0.255, 0.02, 0.025, 0.015, M('#ffffff'));
  ball(head, 0.115, 0.0, 0.255, 0.02, 0.025, 0.015, M('#ffffff'));
  ball(head, -0.17, -0.1, 0.19, 0.05, 0.035, 0.02, M('#ff8f8f'));
  ball(head, 0.17, -0.1, 0.19, 0.05, 0.035, 0.02, M('#ff8f8f'));
  { const br = new THREE.Mesh(new THREE.TorusGeometry(1, 0.08, 8, 24), gold); br.position.set(0, 0.05, 0.0); br.rotation.x = Math.PI / 2; br.scale.set(0.3, 0.3, 0.3); head.add(br); }
  ball(head, 0, -0.13, 0.2, 0.07, 0.035, 0.03, M('#b8574f'));
  // sword in the right hand
  const sword = new THREE.Group(); sword.position.set(0, -0.4, 0.02); armR.add(sword);
  box(sword, 0, 0.1, 0, 0.05, 0.52, 0.02, steel);
  box(sword, 0, -0.16, 0, 0.2, 0.05, 0.06, gold);
  cyl(sword, 0, -0.26, 0, 0.035, 0.16, leather);
  // shield on the left arm
  const shield = new THREE.Group(); shield.position.set(-0.02, -0.34, 0.14); armL.add(shield);
  const sh = new THREE.Mesh(CYL, armor2); sh.rotation.x = Math.PI / 2; sh.scale.set(0.26, 0.06, 0.3); shield.add(sh);
  box(shield, 0, 0, 0.03, 0.1, 0.16, 0.02, gold);
  // cape
  const cape = box(body, 0, 0.78, -0.22, 0.44, 0.62, 0.03, M('#e8384f', { roughness: 0.8 }));
  return { root, body, head, armL, armR, legL, legR, sword, cape, kind: 'hero' };
}

/* ---------- the creatures ---------- */
function creature(kind) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const arms = [];
  const eyeM = M('#20161f');
  const eye = (p, x, y, z, r = 0.06) => ball(p, x, y, z, r, r * 1.15, r * 0.6, eyeM);
  if (kind === 'slime') {
    const gel = M('#4fd35f', { roughness: 0.22, metalness: 0.0, transparent: true, opacity: 0.94 });
    const b = ball(body, 0, 0.42, 0, 0.5, 0.42, 0.46, gel); b.name = 'gel';
    ball(body, -0.16, 0.52, 0.38, 0.07, 0.09, 0.05, M('#ffffff'));
    eye(body, -0.15, 0.46, 0.42, 0.06); eye(body, 0.15, 0.46, 0.42, 0.06);
    box(body, 0, 0.28, 0.42, 0.12, 0.03, 0.03, eyeM);
    return { root, body, arms, kind };
  }
  const skinC = kind === 'skeleton' ? '#eceadf' : kind === 'imp' ? '#a86ad8' : kind === 'orc' ? '#7a9a5a' : '#5fb85a';
  const skin = M(skinC, { roughness: kind === 'skeleton' ? 0.65 : 0.55 });
  const cloth = M(kind === 'imp' ? '#5a2a6a' : kind === 'orc' ? '#5a4a3a' : '#7a5a3a');
  const bulk = kind === 'orc' ? 1.25 : kind === 'imp' ? 0.85 : kind === 'skeleton' ? 0.8 : 0.9;
  // legs
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(-0.14 * bulk, 0.46, 0); legR.position.set(0.14 * bulk, 0.46, 0);
  for (const g of [legL, legR]) { cyl(g, 0, -0.18, 0, 0.09 * bulk, 0.36, skin); box(g, 0, -0.36, 0.05, 0.2 * bulk, 0.1, 0.28, cloth); body.add(g); }
  // torso
  box(body, 0, 0.72, 0, 0.46 * bulk, 0.42, 0.3 * bulk, skin);
  box(body, 0, 0.58, 0, 0.4 * bulk, 0.16, 0.32 * bulk, cloth);
  // arms
  for (const sx of [-1, 1]) {
    const a = new THREE.Group(); a.position.set(0.28 * bulk * sx, 0.88, 0);
    cyl(a, 0, -0.17, 0, 0.075 * bulk, 0.34, skin);
    ball(a, 0, -0.36, 0, 0.09 * bulk, 0.09 * bulk, 0.09 * bulk, skin);
    body.add(a); arms.push(a);
  }
  // head
  const head = new THREE.Group(); head.position.set(0, 1.16, 0); body.add(head);
  if (kind === 'skeleton') {
    ball(head, 0, 0.02, 0, 0.25, 0.25, 0.24, skin);
    box(head, 0, -0.16, 0.06, 0.2, 0.12, 0.18, skin);
    ball(head, -0.09, 0.04, 0.2, 0.06, 0.07, 0.04, eyeM);
    ball(head, 0.09, 0.04, 0.2, 0.06, 0.07, 0.04, eyeM);
  } else {
    ball(head, 0, 0, 0, 0.27 * bulk, 0.26 * bulk, 0.25 * bulk, skin);
    eye(head, -0.1 * bulk, 0.02, 0.22 * bulk, 0.055 * bulk);
    eye(head, 0.1 * bulk, 0.02, 0.22 * bulk, 0.055 * bulk);
    box(head, 0, -0.12 * bulk, 0.2 * bulk, 0.16 * bulk, 0.03, 0.03, eyeM);
    if (kind === 'imp') { cone(head, -0.16, 0.22, 0, 0.06, 0.2, M('#e8d8a8')); cone(head, 0.16, 0.22, 0, 0.06, 0.2, M('#e8d8a8')); }
    if (kind === 'orc') { cone(head, -0.13, -0.02, 0.2, 0.04, 0.1, M('#f4f0e8')); cone(head, 0.13, -0.02, 0.2, 0.04, 0.1, M('#f4f0e8')); }
    if (kind === 'goblin') { cone(head, -0.24, 0.06, 0, 0.09, 0.22, skin); cone(head, 0.24, 0.06, 0, 0.09, 0.22, skin); }
  }
  // weapon in the right hand
  const w = new THREE.Group(); w.position.set(0, -0.38, 0.02); arms[1].add(w);
  if (kind === 'orc') { box(w, 0, 0.12, 0, 0.07, 0.42, 0.03, M('#6a4a2a')); box(w, 0.02, 0.32, 0, 0.26, 0.2, 0.05, M('#c8d2dc', { metalness: 0.7, roughness: 0.3 })); }
  else if (kind === 'skeleton') { box(w, 0, 0.1, 0, 0.05, 0.4, 0.02, M('#dfe8f2', { metalness: 0.6 })); box(w, 0, -0.12, 0, 0.16, 0.04, 0.05, M('#8a6a3a')); }
  else { cyl(w, 0, 0.06, 0, 0.045, 0.4, M('#7a5a34')); ball(w, 0, 0.28, 0, 0.12, 0.1, 0.1, M('#8a6a3a')); }
  return { root, body, head, arms, legL, legR, kind };
}

/* ---------- posing ---------- */
function poseActor(a, t, pose) {
  const bob = Math.sin(t * 3.2) * 0.02;
  a.body.position.y = bob;
  a.body.rotation.set(0, 0, 0);
  if (a.kind === 'hero') {
    const k = pose.k ?? -1;
    const swing = pose.swing ?? 0;
    a.armR.rotation.set(0, 0, -0.15);
    a.armL.rotation.set(0, 0, 0.2);
    a.legL.rotation.set(Math.sin(t * 6) * 0.15, 0, 0);
    a.legR.rotation.set(-Math.sin(t * 6) * 0.15, 0, 0);
    if (k >= 0) {
      const q = Math.min(1, Math.max(0, k));
      const arc = Math.sin(q * Math.PI);
      a.armR.rotation.z = -0.15 - arc * 2.1;
      a.armL.rotation.z = 0.2 + arc * 0.5;
      a.body.rotation.z = -arc * 0.12;
      a.legL.rotation.x = arc * 0.3; a.legR.rotation.x = -arc * 0.2;
    }
    if (pose.sad) { a.body.rotation.z = 0.1; a.head.rotation.x = 0.25; a.armR.rotation.z = 0.4; a.armL.rotation.z = -0.4; }
    if (pose.win) { a.armR.rotation.z = -2.5; a.armL.rotation.z = 2.5; a.body.position.y = bob + 0.06; }
    a.cape.rotation.x = -0.1 - Math.abs(Math.sin(t * 3.2)) * 0.12;
    a.sword.rotation.x = swing * 0.2;
  } else {
    for (let i = 0; i < a.arms.length; i++) {
      const s = i ? 1 : -1;
      a.arms[i].rotation.set(0, 0, s * (0.25 + Math.sin(t * 2.6 + i) * 0.18));
    }
    if (a.legL) { a.legL.rotation.x = Math.sin(t * 3) * 0.12; a.legR.rotation.x = -Math.sin(t * 3) * 0.12; }
    if (a.kind === 'slime') { const sq = 1 + Math.sin(t * 4) * 0.08; a.body.scale.set(1 / sq, sq, 1 / sq); }
  }
}

function render(kind, poseKey, t) {
  const r = ensure(); if (!r) return null;
  const a = kind === 'hero' ? knight() : creature(kind);
  r.scene.clear();
  r.scene.add(new THREE.HemisphereLight(0xfff2dd, 0x5a6a88, 1.15));
  const key = new THREE.DirectionalLight(0xfff0d0, 2.1); key.position.set(-3, 5, 6); r.scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fd8ff, 0.8); rim.position.set(4, 3, -4); r.scene.add(rim);
  r.scene.add(a.root);
  const pose = poseKey === 'attack' ? { k: 0.5 } : poseKey === 'sad' ? { sad: true } : poseKey === 'win' ? { win: true } : {};
  poseActor(a, t, pose);
  if (kind === 'hero') a.root.scale.setScalar(0.95);
  r.r.render(r.scene, r.cam);
  return r.cv;
}

/**
 * A 3D sprite for an actor, cached per pose and animation frame.
 * kind: 'hero' | 'slime' | 'goblin' | 'skeleton' | 'imp' | 'orc'
 */
export function actorSprite(kind, poseKey, time) {
  if (!ENABLED || broken || typeof document === 'undefined') return null;
  const t = Math.round((time || 0) * 12) / 12;
  const id = `${kind}|${poseKey}|${t}`;
  const hit = cache.get(id);
  if (hit) return hit;
  const cv = render(kind, poseKey, t);
  if (!cv) return null;
  const copy = document.createElement('canvas'); copy.width = copy.height = S;
  copy.getContext('2d').drawImage(cv, 0, 0);
  if (cache.size > 220) cache.clear();
  cache.set(id, copy);
  return copy;
}
