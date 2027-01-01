// The quarry in 3D: a lit cross-section of the ground seen slightly from above, with the sky, the landmarks and the
// animals of each site on top. Cell (x, y) sits at world (x - 4, -y, 0). Everything is built from shapes in code.
import { polish } from '../../cozy_kit/polish.js';
import * as THREE from 'three';
import { T, W, SH } from './sim.js';

const TAU = Math.PI * 2;
const TILT = 0.13;
const FOV = 32;
const HALF = Math.tan((FOV / 2) * Math.PI / 180);
const hash = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const col = (c) => new THREE.Color(c);

const mats = new Map();
function mat(color, { rough = 0.8, metal = 0, glow = 0, flat = false, alpha = 1 } = {}) {
  const k = `${color}|${rough}|${metal}|${glow}|${flat}|${alpha}`;
  let m = mats.get(k);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, flatShading: flat });
    if (glow) { m.emissive = col(color); m.emissiveIntensity = glow; }
    if (alpha < 1) { m.transparent = true; m.opacity = alpha; m.depthWrite = false; }
    mats.set(k, m);
  }
  return m;
}
const geos = new Map();
const geo = (k, make) => { let g = geos.get(k); if (!g) { g = make(); g.userData.keep = true; geos.set(k, g); } return g; };
function mesh(parent, g, m, x = 0, y = 0, z = 0, cast = true) {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; parent.add(o); return o;
}
const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (parent) parent.add(g); return g; };
const box = (p, w, h, d, c, x, y, z, o) => mesh(p, geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d)), mat(c, o), x, y, z);
const ball = (p, r, c, x, y, z, o) => mesh(p, geo(`s${r}`, () => new THREE.SphereGeometry(r, 18, 12)), mat(c, o), x, y, z);
const cyl = (p, a, b, h, c, x, y, z, n = 14, o) => mesh(p, geo(`c${a},${b},${h},${n}`, () => new THREE.CylinderGeometry(a, b, h, n)), mat(c, o), x, y, z);
const cone = (p, r, h, c, x, y, z, n = 14, o) => mesh(p, geo(`k${r},${h},${n}`, () => new THREE.ConeGeometry(r, h, n)), mat(c, o), x, y, z);
const torus = (p, r, t, c, x, y, z, o, arc = TAU) => mesh(p, geo(`t${r},${t},${arc}`, () => new THREE.TorusGeometry(r, t, 10, 26, arc)), mat(c, o), x, y, z);

/** A box with rounded edges (block of stone or earth); `rough` > 0 gives it a hand-hewn shape. */
function blockGeo(r, rough = 0, seed = 1) {
  const g = new THREE.BoxGeometry(1, 1, 1, 4, 4, 4);
  const p = g.attributes.position; const n = g.attributes.normal; const v = new THREE.Vector3(); const c = new THREE.Vector3(); const d = new THREE.Vector3();
  const k = 0.5 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    c.set(Math.max(-k, Math.min(k, v.x)), Math.max(-k, Math.min(k, v.y)), Math.max(-k, Math.min(k, v.z)));
    d.copy(v).sub(c).normalize();
    v.copy(c).addScaledVector(d, r);
    n.setXYZ(i, d.x, d.y, d.z);
    if (rough) {
      const q = Math.round((v.x + 1) * 17) * 3 + Math.round((v.y + 1) * 17) * 37 + Math.round((v.z + 1) * 17) * 113 + seed;
      v.multiplyScalar(1 + (hash(q) - 0.5) * rough);
    }
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.userData.keep = true;
  return g;
}
const BLOCK = blockGeo(0.11);
const HEWN = blockGeo(0.16, 0.06, 3);

function canvas(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const shade = (c, k) => `#${col(c).multiplyScalar(k).getHexString()}`;

/** Surface pictures for the block kinds, painted from the level's own colours. */
function paint(kind, base) {
  return canvas(128, 128, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, 128, 128);
    const dot = (n, cols, r0, r1, sq) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; const x = hash(i * 3 + n) * 128; const y = hash(i * 7 + 2) * 128; const r = r0 + hash(i * 11 + 5) * (r1 - r0); g.beginPath(); if (sq) g.rect(x, y, r * 2, r * 1.4); else g.arc(x, y, r, 0, TAU); g.fill(); } };
    if (kind === 'soil') {
      dot(220, [shade(base, 0.82), shade(base, 1.14), shade(base, 0.7)], 0.8, 2.6);
      dot(10, [shade(base, 1.28), shade(base, 0.62)], 3, 7);
      g.strokeStyle = shade(base, 0.78); g.lineWidth = 3;
      for (const y of [38, 92]) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(40, y - 12, 86, y + 12, 128, y); g.stroke(); }
    } else if (kind === 'sand') {
      dot(420, [shade(base, 0.86), shade(base, 1.2)], 0.6, 1.4);
      g.strokeStyle = shade(base, 1.22); g.lineWidth = 4;
      for (let y = 14; y < 128; y += 26) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(32, y - 9, 96, y + 9, 128, y); g.stroke(); }
    } else if (kind === 'hard') {
      dot(240, [shade(base, 0.55), '#fff4ea', shade(base, 1.2), shade(base, 0.8)], 1.2, 4, true);
    } else if (kind === 'rock') {
      dot(90, [shade(base, 0.75), shade(base, 1.25)], 3, 11);
      g.strokeStyle = shade(base, 0.5); g.lineWidth = 4;
      for (let i = 0; i < 5; i++) { g.beginPath(); let x = hash(i) * 128; let y = hash(i + 9) * 128; g.moveTo(x, y); for (let k = 0; k < 3; k++) { x += (hash(i * 5 + k) - 0.5) * 60; y += (hash(i * 13 + k) - 0.5) * 60; g.lineTo(x, y); } g.stroke(); }
    } else if (kind === 'black') {
      dot(60, ['#3a2a58', '#120a20'], 3, 10);
      g.strokeStyle = '#b46cff'; g.lineWidth = 3;
      for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(hash(i) * 128, 0); g.lineTo(hash(i + 3) * 128, 64); g.lineTo(hash(i + 7) * 128, 128); g.stroke(); }
    }
  });
}
function cracks() {
  return [1, 2, 3].map((lv) => canvas(128, 128, (g) => {
    g.strokeStyle = 'rgba(30,14,4,.9)'; g.lineWidth = 5; g.lineCap = 'round';
    for (let i = 0; i < 2 + lv * 2; i++) { let x = 64; let y = 64; const a = (i / (2 + lv * 2)) * TAU + lv; g.beginPath(); g.moveTo(x, y); for (let k = 1; k <= 3; k++) { x += Math.cos(a + (hash(i * 7 + k) - 0.5)) * (8 + lv * 5); y += Math.sin(a + (hash(i * 9 + k) - 0.5)) * (8 + lv * 5); g.lineTo(x, y); } g.stroke(); }
  }));
}
const plate = (txt, bg, fg) => canvas(128, 128, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 10; g.strokeRect(9, 9, 110, 110);
  g.fillStyle = fg; g.font = '900 78px Tajawal, system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 64, 70);
});

// ---- the little people of the quarry --------------------------------------------------------------------------------
/** Noutta, a jerboa miner: big ears, long tail with a tuft, big back feet, a helmet with a lamp. */
function jerboa() {
  const root = group(null); const g = group(root, 0, -0.04, 0);
  const fur = '#eea94f'; const cream = '#fff0d6'; const pink = '#ff9a9a';
  const body = group(g, 0, -0.08, 0);
  ball(body, 0.24, fur, 0, 0, 0).scale.set(1, 1.08, 0.92);
  ball(body, 0.17, cream, 0, -0.03, 0.11).scale.set(1, 1.1, 0.8);
  torus(body, 0.23, 0.028, '#2a9a8a', 0, 0, 0).rotation.set(Math.PI / 2, -0.55, 0);
  box(body, 0.15, 0.14, 0.09, '#2a9a8a', -0.2, -0.07, 0.12).rotation.z = 0.2;
  const head = group(g, 0, 0.18, 0.04);
  ball(head, 0.2, fur, 0, 0, 0).scale.set(1.08, 0.95, 0.95);
  ball(head, 0.11, cream, 0, -0.07, 0.13).scale.set(1.25, 0.85, 0.9);
  ball(head, 0.032, '#e8647a', 0, -0.045, 0.235);
  for (const s of [-1, 1]) {
    ball(head, 0.055, '#231a18', s * 0.082, 0.015, 0.165, { rough: 0.15 });
    ball(head, 0.018, '#ffffff', s * 0.082 + 0.018, 0.036, 0.213, { glow: 0.5 });
    ball(head, 0.038, pink, s * 0.15, -0.055, 0.135, { alpha: 0.75 });
    for (const a of [-0.18, 0.12]) { const w = box(head, 0.17, 0.006, 0.006, '#fff8ea', s * 0.17, -0.07, 0.19); w.rotation.z = s * a; }
  }
  const ears = [-1, 1].map((s) => {
    const e = group(head, s * 0.13, 0.12, -0.04); e.rotation.z = -s * 0.42;
    ball(e, 0.095, fur, 0, 0.19, 0).scale.set(0.9, 2.5, 0.4);
    ball(e, 0.062, pink, 0, 0.19, 0.03).scale.set(0.85, 2.7, 0.25);
    return e;
  });
  const hat = group(head, 0, 0.11, 0.02);
  mesh(hat, geo('helmet', () => new THREE.SphereGeometry(0.16, 20, 10, 0, TAU, 0, Math.PI / 2)), mat('#ffd21c', { rough: 0.35, metal: 0.15 }));
  torus(hat, 0.16, 0.022, '#f0a800', 0, 0.005, 0).rotation.x = Math.PI / 2;
  cyl(hat, 0.048, 0.06, 0.06, '#d8dce6', 0, 0.07, 0.14, 14, { metal: 0.7, rough: 0.3 }).rotation.x = Math.PI / 2;
  ball(hat, 0.036, '#fff6c0', 0, 0.07, 0.17, { glow: 1.6 });
  const arms = [-1, 1].map((s) => {
    const a = group(body, s * 0.19, 0.05, 0.1);
    cyl(a, 0.045, 0.036, 0.17, fur, s * 0.02, -0.07, 0.03).rotation.set(-0.5, 0, s * 0.35);
    ball(a, 0.048, cream, s * 0.05, -0.15, 0.08);
    return a;
  });
  const pick = group(arms[1], 0.06, -0.15, 0.1);
  cyl(pick, 0.022, 0.022, 0.4, '#8a5a2a', 0, 0.12, 0);
  const headM = new THREE.MeshStandardMaterial({ color: '#c8d0dc', roughness: 0.3, metalness: 0.7 });
  mesh(pick, geo('pickhead', () => new THREE.TorusGeometry(0.17, 0.03, 8, 16, Math.PI * 0.7)), headM, 0, 0.16, 0).rotation.z = Math.PI * 0.15;
  const feet = [-1, 1].map((s) => {
    const f = group(g, s * 0.13, -0.3, 0.02);
    ball(f, 0.075, fur, 0, 0.04, -0.03).scale.set(0.8, 1.2, 1);
    ball(f, 0.072, cream, 0, -0.045, 0.08).scale.set(0.9, 0.55, 1.75);
    return f;
  });
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, -0.2, -0.12), new THREE.Vector3(-0.3, -0.34, -0.1), new THREE.Vector3(-0.46, -0.12, -0.02), new THREE.Vector3(-0.38, 0.14, 0.04)]);
  const tail = group(g);
  mesh(tail, geo('tail', () => new THREE.TubeGeometry(curve, 20, 0.03, 8)), mat(fur));
  ball(tail, 0.07, '#4a2e1e', -0.38, 0.15, 0.04).scale.set(0.9, 1.4, 0.8);
  ball(tail, 0.052, '#fff8ee', -0.365, 0.25, 0.05).scale.set(0.9, 1.3, 0.8);
  root.userData = { g, body, head, ears, arms, feet, tail, pick, headM };
  return root;
}
function beetle(color = '#2fae7a') {
  const g = group(null);
  ball(g, 0.14, color, 0, 0, 0, { rough: 0.22, metal: 0.45, glow: 0.15 }).scale.set(1, 0.85, 1.2);
  ball(g, 0.09, '#1c3a34', 0, 0.09, 0.08);
  box(g, 0.012, 0.012, 0.3, '#10201c', 0, 0.12, -0.02);
  for (const s of [-1, 1]) { ball(g, 0.028, '#ffffff', s * 0.045, 0.13, 0.15, { glow: 0.4 }); ball(g, 0.015, '#111111', s * 0.045, 0.13, 0.174); for (const z of [-0.09, 0, 0.09]) { const l = box(g, 0.13, 0.02, 0.02, '#1c3a34', s * 0.16, -0.06, z); l.rotation.z = -s * 0.5; } }
  return g;
}

// ---- things that stand in cells -------------------------------------------------------------------------------------
function makeThing(type, meta) {
  const g = group(null); const u = g.userData;
  if (type === T.LANTERN) {
    box(g, 0.08, 0.3, 0.08, '#5a3a20', 0, -0.34, 0);
    cyl(g, 0.2, 0.24, 0.07, '#b8862a', 0, -0.2, 0, 8, { metal: 0.6, rough: 0.4 });
    u.own = new THREE.MeshStandardMaterial({ color: '#8a8478', emissive: '#ffb030', emissiveIntensity: 0, transparent: true, opacity: 0.85 });
    u.glass = mesh(g, geo('lamp', () => new THREE.CylinderGeometry(0.17, 0.17, 0.36, 8)), u.own, 0, 0.02, 0);
    for (let i = 0; i < 4; i++) box(g, 0.025, 0.4, 0.025, '#b8862a', Math.cos(i * TAU / 4 + 0.78) * 0.18, 0.02, Math.sin(i * TAU / 4 + 0.78) * 0.18);
    cone(g, 0.25, 0.2, '#b8862a', 0, 0.29, 0, 8, { metal: 0.6, rough: 0.4 }); torus(g, 0.08, 0.018, '#b8862a', 0, 0.43, 0);
  } else if (type === T.CAGE) {
    u.friend = beetle(); u.friend.position.set(0, -0.16, 0); u.friend.scale.setScalar(1.4); g.add(u.friend);
    for (const y of [-0.38, 0.36]) box(g, 0.86, 0.08, 0.6, '#8a6a3a', 0, y, 0);
    for (let i = 0; i < 5; i++) cyl(g, 0.028, 0.028, 0.72, '#ffd860', -0.36 + i * 0.18, 0, 0.3, 8, { metal: 0.6, rough: 0.35 });
    torus(g, 0.1, 0.025, '#ffd860', 0, 0.46, 0, { metal: 0.6 });
  } else if (type === T.STONE) {
    const c = ['#e0603a', '#2f90c0', '#d89400', '#5a9a3a'][meta.label % 4];
    u.own = new THREE.MeshStandardMaterial({ map: plate(meta.numbered ? String(meta.label) : '◆', c, '#fff6e0'), roughness: 0.6 });
    mesh(g, BLOCK, u.own, 0, -0.06, 0).scale.set(0.82, 0.82, 0.82);
  } else if (type === T.SOCKET) {
    box(g, 0.98, 0.22, 0.8, '#7a6a58', 0, -0.39, 0);
    u.own = new THREE.MeshStandardMaterial({ map: plate(meta.label ? String(meta.label) : '◇', '#4a3a2c', '#ffe9b0'), roughness: 0.8 });
    u.face = mesh(g, geo('face', () => new THREE.PlaneGeometry(0.66, 0.66)), u.own, 0, 0.06, -0.3);
    u.block = mesh(g, BLOCK, mat('#ffd23a', { rough: 0.3, metal: 0.4, glow: 0.18 }), 0, -0.02, 0); u.block.scale.set(0.62, 0.55, 0.62);
    for (const s of [-1, 1]) box(g, 0.1, 0.74, 0.5, '#9a8a70', s * 0.43, 0, -0.1);
  } else if (type === T.MIRROR) {
    box(g, 0.14, 0.2, 0.14, '#6a4a2a', 0, -0.4, 0);
    u.disc = group(g);
    box(u.disc, 0.13, 1.0, 0.3, '#c89a3a', 0, 0, 0, { metal: 0.6, rough: 0.35 });
    box(u.disc, 0.06, 0.88, 0.32, '#bfeaff', -0.05, 0, 0, { metal: 0.8, rough: 0.08, glow: 0.35 });
    box(u.disc, 0.06, 0.88, 0.32, '#bfeaff', 0.05, 0, 0, { metal: 0.8, rough: 0.08, glow: 0.35 });
    u.disc.rotation.z = meta.state ? Math.PI / 4 : -Math.PI / 4;
  } else if (type === T.EYE) {
    torus(g, 0.34, 0.07, '#d8a828', 0, 0, 0.1, { metal: 0.7, rough: 0.3 });
    u.own = new THREE.MeshStandardMaterial({ color: '#38506a', emissive: '#ffe070', emissiveIntensity: 0, roughness: 0.2 });
    mesh(g, geo('orb', () => new THREE.SphereGeometry(0.26, 20, 14)), u.own, 0, 0, 0);
    for (let i = 0; i < 8; i++) { const r = box(g, 0.05, 0.16, 0.05, '#d8a828', Math.cos(i * TAU / 8) * 0.46, Math.sin(i * TAU / 8) * 0.46, 0); r.rotation.z = i * TAU / 8 - Math.PI / 2; }
  } else if (type === T.BARREL) {
    u.body = group(g, 0, -0.06, 0);
    cyl(u.body, 0.32, 0.32, 0.74, '#d8452a', 0, 0, 0); cyl(u.body, 0.37, 0.37, 0.24, '#e8603a', 0, 0, 0);
    for (const y of [-0.27, 0.27]) torus(u.body, 0.335, 0.035, '#3a2a24', 0, y, 0).rotation.x = Math.PI / 2;
    box(u.body, 0.24, 0.24, 0.04, '#ffe27a', 0, 0, 0.37).rotation.z = Math.PI / 4;
    cyl(u.body, 0.02, 0.02, 0.2, '#e8d8b0', 0.08, 0.45, 0).rotation.z = -0.4;
    u.spark = ball(u.body, 0.06, '#ffd040', 0.13, 0.56, 0, { glow: 2 });
  } else if (type === T.WHEEL) {
    u.wheel = group(g, 0, 0, 0.12);
    torus(u.wheel, 0.42, 0.06, '#8a5a2a', 0, 0, 0); torus(u.wheel, 0.28, 0.035, '#8a5a2a', 0, 0, 0);
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8; const s = box(u.wheel, 0.05, 0.84, 0.05, '#a8743a', 0, 0, 0); s.rotation.z = a; const p = box(u.wheel, 0.2, 0.06, 0.26, '#c89050', Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0); p.rotation.z = a + Math.PI / 2; }
    ball(u.wheel, 0.09, '#ffd23a', 0, 0, 0.04, { metal: 0.6 });
    u.own = new THREE.MeshStandardMaterial({ color: '#555566', emissive: '#6aff90', emissiveIntensity: 0 });
    mesh(g, geo('wlamp', () => new THREE.SphereGeometry(0.11, 12, 10)), u.own, 0.36, 0.38, 0.25);
  } else if (type === T.SOURCE) {
    box(g, 0.94, 0.94, 0.7, '#5a7a8a', 0, 0, -0.1);
    torus(g, 0.22, 0.08, '#8ab8c8', 0, 0.02, 0.28);
    ball(g, 0.17, '#3ad0ff', 0, 0.02, 0.24, { glow: 0.5, rough: 0.1 });
    u.drops = [0, 1, 2].map((i) => ball(g, 0.06, '#8ae8ff', -0.1 + i * 0.1, -0.2, 0.38, { glow: 0.6 }));
  } else if (type === T.LAVA) {
    u.own = new THREE.MeshStandardMaterial({ map: canvas(64, 64, (c) => { c.fillStyle = '#ff6a10'; c.fillRect(0, 0, 64, 64); for (let i = 0; i < 40; i++) { c.fillStyle = i % 3 ? '#ffd030' : '#a82008'; c.beginPath(); c.arc(hash(i) * 64, hash(i + 5) * 64, 2 + hash(i + 9) * 6, 0, TAU); c.fill(); } }), emissive: '#ff5a10', emissiveIntensity: 0.6 });
    u.lava = mesh(g, BLOCK, u.own, 0, -0.04, 0); u.lava.scale.set(0.96, 0.9, 0.86);
    u.bub = [0, 1, 2].map((i) => ball(g, 0.08, '#ffb020', -0.25 + i * 0.25, 0.4, 0.2, { glow: 1.2 }));
  } else if (type === T.GEODE) {
    mesh(g, geo('geode', () => new THREE.IcosahedronGeometry(0.47, 1)), mat('#6a5a7a', { flat: true }), 0, 0, 0);
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6; const s = mesh(g, geo('shard', () => new THREE.OctahedronGeometry(0.1)), mat('#6af0ff', { glow: 0.8, rough: 0.1 }), Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0.43); s.scale.y = 1.6; s.rotation.z = a - Math.PI / 2; }
    ball(g, 0.1, '#e8ffff', 0, 0, 0.44, { glow: 1 });
  } else if (type === T.CHEST) {
    box(g, 0.86, 0.48, 0.6, '#a8602a', 0, -0.24, 0);
    u.lid = group(g, 0, 0.02, -0.3);
    const l = cyl(u.lid, 0.3, 0.3, 0.88, '#c87830', 0, 0, 0.3, 16); l.rotation.z = Math.PI / 2; l.scale.x = 0.85;
    for (const x of [-0.3, 0.3]) { box(g, 0.1, 0.5, 0.63, '#ffd23a', x, -0.24, 0, { metal: 0.6, rough: 0.3 }); torus(u.lid, 0.305, 0.04, '#ffd23a', x, 0, 0.3, { metal: 0.6 }).rotation.y = Math.PI / 2; }
    u.lock = ball(g, 0.09, '#ffe27a', 0, -0.05, 0.34, { metal: 0.7, glow: 0.3 });
    u.glint = ball(g, 0.16, '#fff0a0', 0, 0.04, 0.05, { glow: 1.4 });
  } else if (type === T.DOOR) {
    box(g, 1.0, 1.0, 0.7, '#4a3020', 0, 0, -0.14);
    for (let i = 0; i < 4; i++) box(g, 0.22, 0.94, 0.1, i % 2 ? '#a86a32' : '#c07c3c', -0.34 + i * 0.226, 0, 0.27);
    for (const y of [-0.3, 0.3]) box(g, 0.96, 0.08, 0.06, '#4a4a58', 0, y, 0.34, { metal: 0.6 });
    torus(g, 0.1, 0.03, '#ffd23a', 0, 0.05, 0.38, { metal: 0.6 }); box(g, 0.24, 0.2, 0.08, '#ffd23a', 0, -0.07, 0.38, { metal: 0.6, glow: 0.2 });
  }
  u.type = type;
  return g;
}

// ---- the scene above ground -----------------------------------------------------------------------------------------
function palm(p, x, z, s, k) {
  const g = group(p, x, 0, z); g.scale.setScalar(s);
  let px = 0; for (let i = 0; i < 6; i++) { px += Math.sin(i * 0.4 + k) * 0.04; cyl(g, 0.1 - i * 0.006, 0.12 - i * 0.006, 0.4, i % 2 ? '#9a6a3a' : '#8a5a30', px, 0.2 + i * 0.38, 0, 8); }
  const top = group(g, px, 2.4, 0);
  for (let i = 0; i < 7; i++) { const a = group(top); a.rotation.y = i * TAU / 7; const leaf = cone(a, 0.2, 1.3, i % 2 ? '#3a9a3a' : '#4fb040', 0.55, 0.02, 0, 5, { flat: true }); leaf.rotation.z = -Math.PI / 2 - 0.35; leaf.scale.z = 0.25; }
  for (let i = 0; i < 3; i++) ball(top, 0.1, '#c8861a', Math.cos(i * 2.1) * 0.14, -0.12, Math.sin(i * 2.1) * 0.14);
  return top;
}
function camel(p, x, z, s, flip) {
  const g = group(p, x, 0, z); g.scale.set(flip ? -s : s, s, s);
  const fur = '#c8955a';
  ball(g, 0.5, fur, 0, 0.9, 0).scale.set(1.35, 0.8, 0.8); ball(g, 0.3, fur, -0.1, 1.28, 0);
  for (const a of [-0.45, 0.4]) for (const b of [-0.22, 0.22]) cyl(g, 0.08, 0.06, 0.8, fur, a, 0.4, b, 7);
  const neck = group(g, 0.55, 1.0, 0); cyl(neck, 0.1, 0.16, 0.8, fur, 0.14, 0.32, 0, 8).rotation.z = -0.5; ball(neck, 0.18, fur, 0.4, 0.72, 0).scale.set(1.35, 0.85, 0.85);
  ball(neck, 0.035, '#222211', 0.48, 0.78, 0.15);
  box(g, 0.6, 0.08, 0.84, '#d8403a', -0.1, 1.28, 0);
  return neck;
}
function bird(p, color) {
  const g = group(p);
  ball(g, 0.14, color, 0, 0, 0).scale.set(1.5, 0.8, 0.8);
  const wings = [-1, 1].map((s) => { const w = group(g, 0, 0.03, 0); box(w, 0.18, 0.03, 0.42, color, 0, 0, s * 0.24); return w; });
  cone(g, 0.04, 0.12, '#f0a020', 0.25, 0, 0, 6).rotation.z = -Math.PI / 2;
  g.userData.wings = wings;
  return g;
}
function pyramid(p, x, z, r, c) { const m = cone(p, r, r * 1.15, c, x, r * 0.575, z, 4, { flat: true }); m.rotation.y = Math.PI / 4; return m; }
function obelisk(p, x, z, h, c) { const m = cyl(p, h * 0.05, h * 0.08, h, c, x, h / 2, z, 4, { flat: true }); m.rotation.y = Math.PI / 4; cone(p, h * 0.075, h * 0.12, '#ffd23a', x, h * 1.06, z, 4, { metal: 0.6, rough: 0.3, flat: true }).rotation.y = Math.PI / 4; }

/** Landmarks, animals and sky of one site. Ground level is y = 0 of `g`; the camera is in +z. */
function surface(g, th, id, anim) {
  const land = th.land; const night = th.sunI < 1;
  for (let k = 0; k < 2; k++) {
    const s = new THREE.Shape(); s.moveTo(-16, -0.5);
    for (let x = -16; x <= 16; x += 2) s.quadraticCurveTo(x + 1, 1.0 + hash(x + id * 7 + k * 31) * (land === 'cliffs' ? 3.4 : 1.8) - k * 0.3, x + 2, 0.5 + hash(x * 3 + id + k) * 0.6);
    s.lineTo(18, -0.5);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(s, 8), new THREE.MeshBasicMaterial({ color: col(th.top).lerp(col(th.sky[1]), 0.62 - k * 0.26), fog: false }));
    m.position.set(0, 0, -9 + k * 2); g.add(m);
  }
  const sunC = night || land === 'moon' ? '#fff8e0' : '#fff2a8';
  ball(g, land === 'moon' ? 0.9 : 0.6, sunC, id % 2 ? 2.9 : -2.9, 3.9, -8, { glow: 1.2 });
  if (night || land === 'moon') for (let i = 0; i < 50; i++) ball(g, 0.03 + hash(i) * 0.03, '#ffffff', -9 + hash(i + id) * 18, 1.6 + hash(i * 3) * 6, -10, { glow: 1.5 });
  else for (let i = 0; i < 4; i++) { const c = group(g, -6 + i * 4 + hash(i + id) * 2, 3.4 + hash(i * 5 + id) * 1.6, -7); for (let k = 0; k < 3; k++) ball(c, 0.34 - Math.abs(k - 1) * 0.1, '#ffffff', (k - 1) * 0.36, 0, 0, { glow: 0.45 }).scale.y = 0.7; anim.push((t) => { c.position.x = ((-6 + i * 4 + t * 0.12 + 10) % 20) - 10; }); }
  const birds = [0, 1, 2].map((i) => bird(g, night ? '#d8d0ff' : land === 'nile' ? '#ffffff' : '#5a4436'));
  anim.push((t) => birds.forEach((b, i) => { const a = t * (0.35 + i * 0.07) + i * 2.1; b.position.set(Math.sin(a) * (3.4 + i * 0.5), 2.7 + i * 0.5 + Math.sin(a * 3) * 0.14, -3 + Math.cos(a) * 0.8); b.rotation.y = Math.cos(a) > 0 ? 0 : Math.PI; b.userData.wings.forEach((w, k) => { w.rotation.x = Math.sin(t * 9 + i) * 0.6 * (k ? 1 : -1); }); }));
  const palms = [];
  const addPalm = (x, z, s) => palms.push(palm(g, x, z, s, x));
  const addCamel = (x, z, s, f) => { const n = camel(g, x, z, s, f); anim.push((t) => { n.rotation.z = -Math.max(0, Math.sin(t * 0.6 + x)) * 0.5; }); };
  const house = (x, z, w, c, dome) => { box(g, w, w * 0.7, w, c, x, w * 0.35, z); mesh(g, geo(`dome${w}`, () => new THREE.SphereGeometry(w * 0.4, 14, 8, 0, TAU, 0, Math.PI / 2)), mat(dome), x, w * 0.7, z); box(g, w * 0.25, w * 0.4, 0.05, '#2f7a8a', x, w * 0.2, z + w / 2 + 0.02); };
  if (land === 'pylons' || land === 'gate') {
    const c = land === 'gate' ? '#d8ccaa' : '#e8bc78';
    for (const s of [-1, 1]) { const m = cyl(g, 0.65, 0.95, 2.4, c, s * 2.5, 1.2, -2.6, 4, { flat: true }); m.rotation.y = Math.PI / 4; box(g, 1.2, 0.16, 1.2, '#c8603a', s * 2.5, 2.45, -2.6); box(g, 0.14, 1.0, 0.04, '#2a7ab0', s * 2.5, 1.35, -1.86); if (land === 'gate') ball(g, 0.17, '#ffb040', s * 2.5, 2.74, -2.4, { glow: 2 }); }
    box(g, 3.6, 0.34, 0.6, c, 0, 2.0, -2.8); ball(g, 0.24, '#ffd23a', 0, 2.34, -2.6, { metal: 0.6, glow: 0.3 });
    addPalm(-4.1, -1.6, 0.85); addPalm(4.2, -1.8, 0.95); addCamel(1.6, -3.6, 0.7, true);
  } else if (land === 'hills') {
    for (let i = 0; i < 7; i++) { const x = -4.4 + i * 1.5; const r = 0.6 + hash(i + 3) * 0.8; mesh(g, HEWN, mat(i % 2 ? '#e8958a' : '#d87a78', { flat: true }), x, r * 0.35, -2.6 - hash(i) * 1.4).scale.set(r * 1.4, r, r); }
    addCamel(-2.6, -1.4, 0.75, false); addCamel(2.9, -1.8, 0.6, true); addPalm(4.3, -1.4, 0.75);
  } else if (land === 'cranes') {
    for (const s of [-1, 1]) { box(g, 0.14, 2.8, 0.14, '#b0762a', s * 3.3, 1.4, -2.4); box(g, 1.9, 0.14, 0.14, '#b0762a', s * 2.6, 2.74, -2.4); box(g, 0.02, 1.1, 0.02, '#333333', s * 1.85, 2.15, -2.4); const b = box(g, 0.5, 0.4, 0.5, s > 0 ? '#e07a5a' : '#4aa0c8', s * 1.85, 1.5, -2.4); anim.push((t) => { b.rotation.y = Math.sin(t * 0.7 + s) * 0.6; b.position.y = 1.5 + Math.sin(t * 0.9 + s) * 0.16; }); }
    for (let i = 0; i < 6; i++) box(g, 0.55, 0.45, 0.55, ['#e07a5a', '#4aa0c8', '#d8a020'][i % 3], -1.2 + (i % 3) * 0.62 + Math.floor(i / 3) * 0.3, 0.22 + Math.floor(i / 3) * 0.47, -2.2);
    addPalm(-4.3, -1.4, 0.9); addPalm(4.4, -2.0, 0.8);
  } else if (land === 'nile') {
    const w = box(g, 30, 0.06, 2.6, '#2f8fd0', 0, 0.03, -3.4, { rough: 0.12, metal: 0.25 }); w.castShadow = false;
    const boat = group(g, 0, 0.18, -3.2); box(boat, 1.7, 0.3, 0.6, '#8a4a24', 0, 0, 0); cyl(boat, 0.04, 0.04, 2.0, '#6a3a1c', 0, 1.1, 0); const sail = cone(boat, 0.75, 1.8, '#fff6e4', 0.3, 1.25, 0, 3); sail.scale.z = 0.07;
    anim.push((t) => { boat.position.x = ((t * 0.5 + 6) % 14) - 7; boat.position.y = 0.18 + Math.sin(t * 2) * 0.04; });
    for (let i = 0; i < 9; i++) addPalm(-4.8 + i * 1.2 + hash(i) * 0.4, i % 2 ? -5.2 : -1.6, i % 2 ? 0.8 : 0.42);
  } else if (land === 'camp') {
    for (const [x, c] of [[-2.8, '#e8564a'], [2.6, '#3a8ae8']]) { cone(g, 0.95, 1.15, c, x, 0.58, -2.4, 4, { flat: true }).rotation.y = Math.PI / 4; box(g, 0.34, 0.5, 0.05, '#3a2414', x, 0.25, -1.72); cone(g, 0.12, 0.3, '#fff0d0', x, 1.3, -2.4, 6); }
    const fire = group(g, 0, 0, -1.6); for (const a of [0.5, -0.5]) cyl(fire, 0.07, 0.07, 0.7, '#6a3a1c', 0, 0.08, 0).rotation.z = Math.PI / 2 + a;
    const fl = cone(fire, 0.2, 0.55, '#ff8a20', 0, 0.38, 0, 8, { glow: 1.4 }); anim.push((t) => { fl.scale.set(1 + Math.sin(t * 17) * 0.12, 1 + Math.sin(t * 11) * 0.25, 1); });
    addCamel(-1.3, -3.8, 0.7, false); addPalm(4.3, -2.2, 1); addPalm(-4.4, -3, 1.1);
  } else if (land === 'workshop') {
    house(-2.9, -2.4, 1.5, '#d8b0f0', '#7a4ab0'); house(2.9, -2.6, 1.7, '#f0c8e0', '#e8a820');
    const gem = mesh(g, geo('bigoct', () => new THREE.OctahedronGeometry(0.55)), mat('#fff07a', { glow: 0.7, rough: 0.1 }), 0, 2.2, -2.6); anim.push((t) => { gem.rotation.y = t; gem.position.y = 2.2 + Math.sin(t * 2) * 0.12; });
    torus(g, 0.85, 0.07, '#c89a3a', 0, 2.2, -2.9, { metal: 0.6 }); cyl(g, 0.12, 0.3, 1.4, '#8a6ab0', 0, 0.7, -2.6);
    addPalm(4.5, -1.6, 0.75); addPalm(-4.5, -1.8, 0.7);
  } else if (land === 'obelisk') {
    obelisk(g, -2.7, -2.6, 3.1, '#d97a68'); obelisk(g, 3.1, -3.2, 2.4, '#d97a68');
    const lying = cyl(g, 0.2, 0.32, 3.0, '#e0908a', 0.4, 0.34, -1.8, 4, { flat: true }); lying.rotation.z = -Math.PI / 2;
    cone(g, 0.2, 0.4, '#e0908a', 2.1, 0.34, -1.8, 4, { flat: true }).rotation.z = -Math.PI / 2;
    addCamel(1.4, -4.2, 0.75, true); addPalm(-4.4, -1.4, 0.8);
  } else if (land === 'cliffs') {
    for (let i = 0; i < 12; i++) { const r = 0.7 + hash(i + 9) * 1.1; mesh(g, HEWN, mat(i % 3 ? '#9a8e80' : '#b8aa98', { flat: true }), -5.5 + i, r * 0.5, -3.6 - (i % 2)).scale.set(1.2, r * 1.5, 1); }
    for (const x of [-2.4, 2.7]) for (let k = 0; k < 3; k++) mesh(g, HEWN, mat('#c8b8a0', { flat: true }), x + (k % 2) * 0.1, 0.3 + k * 0.52, -1.9).scale.set(0.9 - k * 0.15, 0.5, 0.8);
  } else if (land === 'moon') {
    for (let i = 0; i < 9; i++) { const x = -4.6 + i * 1.15; const h = 0.5 + hash(i + 2) * 1.5; const own = ['#5affc8', '#ff6ad8', '#7ab0ff'][i % 3]; const m = mesh(g, geo('spire', () => new THREE.OctahedronGeometry(1)), mat(own, { glow: 0.65, rough: 0.15 }), x, h * 0.5, -2.4 - hash(i) * 2); m.scale.set(0.24, h, 0.24); m.rotation.z = (hash(i + 5) - 0.5) * 0.5; }
  } else if (land === 'statues') {
    for (const s of [-1, 1]) { const x = s * 2.8; box(g, 1.25, 0.4, 1, '#a85a48', x, 0.2, -2.6); box(g, 0.9, 0.7, 0.7, '#d0806a', x, 0.75, -2.7); box(g, 0.75, 0.9, 0.5, '#d88a74', x, 1.5, -2.8); ball(g, 0.34, '#e09a80', x, 2.25, -2.7); box(g, 0.95, 0.5, 0.35, '#e8b830', x, 2.35, -2.92); cone(g, 0.22, 0.5, '#e8b830', x, 2.75, -2.75, 10, { metal: 0.5 }); for (const k of [-0.24, 0.24]) box(g, 0.28, 0.24, 0.9, '#d0806a', x + k, 0.55, -2.15); }
    obelisk(g, 0, -4, 3.0, '#d97a68'); addPalm(-4.6, -1.5, 0.9); addPalm(4.6, -1.5, 0.9); addCamel(0.6, -1.9, 0.55, false);
  } else if (land === 'blocks') {
    for (let i = 0; i < 10; i++) box(g, 0.74, 0.6, 0.74, i % 2 ? '#fbf5e6' : '#eadfc4', -4 + (i % 5) * 0.8 + Math.floor(i / 5) * 0.4, 0.3 + Math.floor(i / 5) * 0.62, -2.6);
    for (let i = 0; i < 3; i++) box(g, 0.74, 0.6, 0.74, '#fbf5e6', 2.6 + (i % 2) * 0.8, 0.3 + Math.floor(i / 2) * 0.62, -2.6);
    const sledge = group(g, 0, 0.1, -1.6); box(sledge, 1.0, 0.16, 0.7, '#8a5a2a', 0, 0, 0); box(sledge, 0.6, 0.55, 0.6, '#f4ecd8', 0, 0.36, 0); anim.push((t) => { sledge.position.x = Math.sin(t * 0.35) * 2.6; });
    addCamel(3.6, -4, 0.7, true); addPalm(-4.6, -1.4, 0.8);
  } else if (land === 'pyramids' || land === 'nightpyramids') {
    const c = land === 'pyramids' ? '#f0d496' : '#8a7aa8';
    pyramid(g, -2.4, -4.6, 2.1, c); pyramid(g, 1.4, -5.6, 2.7, c); pyramid(g, 4.2, -4.4, 1.4, c); ball(g, 0.14, '#ffe27a', 1.4, 3.2, -5.6, { glow: 1.6 });
    addPalm(-4.4, -1.6, 0.85); addPalm(4.4, -1.6, 0.7); addCamel(-1.2, -2.2, 0.6, false); addCamel(1.5, -2.5, 0.52, false);
    if (land === 'nightpyramids') for (const x of [-3, 3]) { cyl(g, 0.06, 0.06, 1, '#6a3a1c', x, 0.5, -1.4); ball(g, 0.17, '#ffa030', x, 1.12, -1.4, { glow: 2 }); }
  } else {   // galleries: square doorways cut into the limestone hill
    box(g, 11, 2.8, 1.2, '#c8bc98', 0, 1.4, -4.2);
    for (let i = 0; i < 5; i++) { const x = -4 + i * 2; box(g, 1.1, 1.8, 0.1, '#2a2418', x, 0.9, -3.56); box(g, 1.4, 0.2, 0.3, '#e8dcb8', x, 1.9, -3.5); const l = ball(g, 0.12, '#ffb040', x, 1.5, -3.44, { glow: 1.8 }); anim.push((t) => { l.scale.setScalar(1 + Math.sin(t * 8 + i) * 0.12); }); }
    for (let i = 0; i < 5; i++) box(g, 0.6, 0.5, 0.6, '#f0e8d0', -3 + i * 1.5, 0.25, -1.8);
    addPalm(-4.7, -1.4, 0.75);
  }
  anim.push((t) => palms.forEach((p, i) => { p.rotation.z = Math.sin(t * 1.3 + i) * 0.04; }));
}

// ---- the view -------------------------------------------------------------------------------------------------------
export function makeQuarryView(host, before) {
  const cv = document.createElement('canvas');
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  polish(renderer);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  host.insertBefore(cv, before);
  const cam = new THREE.PerspectiveCamera(FOV, 1, 0.5, 120);
  let S = null; let vw = 1; let vh = 1; let camY = -3; let dist = 20;
  const crackTex = cracks();
  const ray = new THREE.Raycaster(); const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.45); const hitP = new THREE.Vector3(); const vec = new THREE.Vector3();
  const M = new THREE.Matrix4(); const Q = new THREE.Quaternion(); const P = new THREE.Vector3(); const K = new THREE.Vector3(); const E = new THREE.Euler(); const C = new THREE.Color();

  function drop() {
    if (!S) return;
    for (const o of S.things.values()) freeOwn(o);
    S.scene.traverse((o) => { o.shadow?.dispose(); if (o.geometry && !o.geometry.userData.keep) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); });
    for (const t of S.textures) t.dispose();
    for (const m of S.owned) m.dispose();
    S = null;
  }
  function freeOwn(o) { const m = o.userData.own; if (m) { if (m.map) m.map.dispose(); m.dispose(); } }

  function setLevel(q, th) {
    drop();
    const scene = new THREE.Scene();
    const textures = []; const owned = [];
    const tex = (t) => { textures.push(t); return t; };
    const own = (m) => { owned.push(m); return m; };
    scene.background = tex(canvas(2, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, th.sky[0]); gr.addColorStop(0.42, th.sky[1]); gr.addColorStop(1, th.back); g.fillStyle = gr; g.fillRect(0, 0, 2, 256); }));
    const hemi = new THREE.HemisphereLight(col(th.sky[1]).lerp(col('#ffffff'), 0.5), col(th.back), th.amb); scene.add(hemi);
    const sun = new THREE.DirectionalLight(th.sun, th.sunI); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    const sc = sun.shadow.camera; sc.left = -11; sc.right = 11; sc.top = 14; sc.bottom = -14; sc.near = 1; sc.far = 45; sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03;
    scene.add(sun, sun.target);
    const dark = th.sunI < 1;
    const lamp = new THREE.PointLight('#ffd9a0', dark ? 22 : 3.2, dark ? 8.5 : 4.5, 1.6); scene.add(lamp);
    const lamps = [0, 1, 2, 3, 4].map(() => { const l = new THREE.PointLight('#ffb040', 0, 6, 1.5); scene.add(l); return l; });

    const blockMat = (kind, base, o = {}) => { const map = tex(paint(kind, base)); return own(new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.6, roughness: o.rough ?? 0.9, metalness: o.metal ?? 0 })); };
    const cap = W * 44;
    const inst = (g, m, n = cap, cast = true) => { const o = new THREE.InstancedMesh(g, m, n); o.castShadow = cast; o.receiveShadow = true; o.frustumCulled = false; o.count = 0; scene.add(o); return o; };
    const layers = {
      [T.SOIL]: inst(BLOCK, blockMat('soil', th.soil), cap),
      [T.SAND]: inst(BLOCK, blockMat('sand', shade(th.soil, 1.22))),
      [T.HARD]: inst(HEWN, blockMat('hard', th.hard, { rough: 0.55 })),
      [T.ROCK]: inst(HEWN, blockMat('rock', th.rock), cap * 2),
      [T.BLACK]: inst(HEWN, blockMat('black', '#241a36', { rough: 0.25, metal: 0.4 }), 60),
    };
    const rockM = own(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.75, flatShading: true }));
    const boulders = inst(geo('boulder', () => { const g = new THREE.IcosahedronGeometry(0.52, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.9 + 0.16 * hash(Math.round(p.getX(i) * 31) * 3 + Math.round(p.getY(i) * 31) * 7 + Math.round(p.getZ(i) * 31)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } g.computeVertexNormals(); return g; }), rockM, 120);
    // a crystal: six-sided shaft with a pointed tip, base at y = 0
    const crystalG = geo('crystal', () => {
      const a = new THREE.ConeGeometry(0.5, 0.42, 6).toNonIndexed(); a.translate(0, 0.79, 0);
      const b = new THREE.CylinderGeometry(0.5, 0.34, 0.58, 6).toNonIndexed(); b.translate(0, 0.29, 0);
      const out = new THREE.BufferGeometry();
      for (const n of ['position', 'normal', 'uv']) { const x = a.attributes[n].array; const y = b.attributes[n].array; const m = new Float32Array(x.length + y.length); m.set(x); m.set(y, x.length); out.setAttribute(n, new THREE.BufferAttribute(m, a.attributes[n].itemSize)); }
      a.dispose(); b.dispose(); return out;
    });
    const gemM = own(new THREE.MeshStandardMaterial({ color: th.gem, emissive: th.gem, emissiveIntensity: dark ? 0.75 : 0.32, roughness: 0.1, metalness: 0.2, flatShading: true }));
    const crystals = inst(crystalG, gemM, cap * 3, false);
    const golds = [0, 1, 2].map(() => { const g = group(scene); const b = beetle('#ffcc20'); b.rotation.x = Math.PI / 2; b.scale.setScalar(1.2); g.add(b); ball(g, 0.05, '#ffffff', 0.19, 0.21, 0.2, { glow: 2 }); g.visible = false; return g; });
    const cr = crackTex.map((t) => { const m = own(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); const o = inst(geo('crackq', () => new THREE.PlaneGeometry(0.92, 0.92)), m, 60, false); o.receiveShadow = false; return o; });
    const waterM = own(new THREE.MeshStandardMaterial({ color: '#38b8f0', emissive: '#0a5a9a', emissiveIntensity: 0.4, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.7, depthWrite: false }));
    const water = inst(geo('waterb', () => new THREE.BoxGeometry(1, 0.86, 0.7)), waterM, cap, false);

    // the wall of earth behind the tunnels
    const H = q.H;
    const backT = tex(paint('soil', th.back)); backT.wrapS = backT.wrapT = THREE.RepeatWrapping; backT.repeat.set(12, (H + 6) / 2);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(24, H + 6), own(new THREE.MeshStandardMaterial({ map: backT, roughness: 1 }))); back.position.set(0, -(H + 6) / 2 + 0.5, -0.55); back.receiveShadow = true; scene.add(back);

    // mine timbers and wall lamps down both sides
    const decor = group(scene);
    for (let h = 0; h < 5; h++) {
      const y = -(h * SH);
      for (const s of [-1, 1]) {
        for (const dy of [2.4, 7.4, 11.4]) { box(decor, 0.22, 2.2, 0.22, '#8a5a2c', s * 4.72, y - dy, 0.66); box(decor, 0.6, 0.2, 0.3, '#a8743a', s * 4.95, y - dy + 1.14, 0.66); }
        ball(decor, 0.16, '#ffcf60', s * 5.05, y - 4.8, 0.8, { glow: 1.6 }); cone(decor, 0.24, 0.2, '#6a4a20', s * 5.05, y - 4.56, 0.8, 8);
      }
      const sm = own(new THREE.MeshStandardMaterial({ map: tex(plate(String(h + 1), '#f0d090', '#6a3a10')), roughness: 0.8 }));
      mesh(decor, geo('signq', () => new THREE.PlaneGeometry(0.8, 0.8)), sm, -4.95, y - 1.0, 0.9);
    }

    // above ground
    const top = group(scene, 0, 0.52, 0); const anim = [];
    const lipM = own(new THREE.MeshStandardMaterial({ map: tex(paint('sand', th.top)), roughness: 1 }));
    for (const s of [-1, 1]) { const lip = new THREE.Mesh(new THREE.BoxGeometry(12, 0.18, 1.4), lipM); lip.position.set(s * 6.55, -0.06, -0.15); lip.receiveShadow = true; top.add(lip); }
    const yard = new THREE.Mesh(new THREE.BoxGeometry(34, 0.2, 9), lipM); yard.position.set(0, -0.1, -5.3); yard.receiveShadow = true; top.add(yard);
    surface(top, th, q.level, anim);
    for (let i = 0; i < 22; i++) { const x = -6 + i * 0.57 + hash(i) * 0.2; if (Math.abs(x) < 0.7) continue; for (let k = 0; k < 3; k++) cone(top, 0.035, 0.2 + hash(i + k) * 0.16, th.land === 'nile' ? '#4fb040' : '#b8a050', x + k * 0.07, 0.1, 0.36, 5); }

    const hero = jerboa(); hero.scale.setScalar(1.14); scene.add(hero);
    const things = new Map();
    const beam = [0, 1, 2, 3, 4].map(() => { const m = mesh(scene, geo('beam', () => new THREE.BoxGeometry(1, 0.1, 0.06)), mat('#fff09a', { glow: 2.2, alpha: 0.85 }), 0, 0, 0, false); m.visible = false; return m; });
    const portals = [...q.portal.keys()].map((i, k) => { const g = group(scene, q.X(i) - 4, -q.Y(i), 0.1); const a = torus(g, 0.4, 0.09, k ? '#ff8a3a' : '#3ac8ff', 0, 0, 0, { glow: 1.1 }); const b = torus(g, 0.24, 0.05, '#ffffff', 0, 0, 0, { glow: 1.2 }, TAU * 0.7); return { a, b }; });

    S = { q, th, scene, textures, owned, layers, boulders, crystals, golds, cr, water, hero, friends: [], things, beam, portals, anim, sun, lamp, lamps, dark, glint: [], key: '', trail: [], hx: q.hero.x, hy: q.hero.y, face: 0.3, fresh: true };
  }

  function place(o, x, y, z, sx = 1, sy = sx, sz = sx, rz = 0, ry = 0) {
    if (o.count >= o.instanceMatrix.count) return o.count - 1;
    E.set(0, ry, rz); Q.setFromEuler(E); P.set(x, y, z); K.set(sx, sy, sz); M.compose(P, Q, K);
    o.setMatrixAt(o.count, M); return o.count++;
  }

  /** Rebuild the instanced blocks of the rows near the camera. */
  function rebuild(q, r0, r1) {
    const s = S;
    const all = [...Object.values(s.layers), s.boulders, s.crystals, s.water, ...s.cr];
    for (const o of all) o.count = 0;
    s.glint.length = 0;
    const put = (o, x, y, z, sx, sy, sz, tint, rz, ry) => { const n = place(o, x, y, z, sx, sy, sz, rz, ry); C.setScalar(tint); o.setColorAt(n, C); };
    const alive = new Set();
    let gold = 0; for (const g of s.golds) g.visible = false;
    for (let y = r0; y <= r1; y++) {
      if (y < 0 || y >= q.H) continue;
      for (let x = -6; x < W + 6; x++) {        // the rock at both sides of the shaft
        if (x >= 0 && x < W) continue;
        const k = hash(x * 31 + y * 17);
        put(s.layers[T.ROCK], x - 4, -y, (x === -1 || x === W ? 0.04 : 0.1) + k * 0.28, 1.04, 1.04, 1, 0.72 + k * 0.4, 0, (k - 0.5) * 0.3);
      }
      for (let x = 0; x < W; x++) {
        const i = q.I(x, y); const t = q.g[i]; const wx = x - 4; const wy = -y; const k = hash(i * 7 + 3); const tint = 0.9 + k * 0.18;
        if (q.wet[i] && t === T.E) put(s.water, wx, wy - 0.07, 0, 1, 1, 1, 1);
        const layer = s.layers[t];
        if (layer) put(layer, wx, wy, 0, 0.995, 0.995, 1, tint);
        else if (t === T.GEM || t === T.VEIN) {
          const vein = t === T.VEIN; const loose = q.falling.has(i) || q.meta.get(i)?.rain;
          if (!loose) put(s.layers[T.SOIL], wx, wy, -0.18, 0.96, 0.96, 0.66, 0.6);
          const n = vein ? 7 : 3;
          for (let c = 0; c < n; c++) {
            const a = (c - (n - 1) / 2) * (vein ? 0.4 : 0.62) + (k - 0.5) * 0.4;
            const len = (vein ? 0.68 : 0.56) * (c === ((n - 1) >> 1) ? 1.2 : 0.8);
            put(s.crystals, wx + (c - (n - 1) / 2) * (vein ? 0.1 : 0.17), wy - 0.26, 0.3 + (c % 2) * 0.14, vein ? 0.3 : 0.28, len, vein ? 0.3 : 0.28, 1, -a, k * TAU);
          }
          s.glint.push(i);
        } else if (t === T.BOULDER) {
          C.set(s.th.hard).lerp(col('#e8e0d4'), 0.5);
          const n = place(s.boulders, wx, wy, 0.02, 0.98, 0.94, 0.98, k * TAU, k * 3); s.boulders.setColorAt(n, C);
        }
        if (q.scarab.has(i) && gold < s.golds.length) { const g = s.golds[gold++]; g.visible = true; g.position.set(wx + 0.06, wy - 0.05, 0.57); }
        if (q.dmg[i] && (t === T.HARD || t === T.BOULDER || t === T.VEIN || t === T.GEODE)) {
          const lv = Math.max(0, Math.min(2, Math.ceil((q.dmg[i] / q.hitsFor(t)) * 3) - 1));
          place(s.cr[lv], wx, wy, t === T.HARD ? 0.54 : 0.64, 1);
        }
        if (!layer && t !== T.E && t !== T.GEM && t !== T.VEIN && t !== T.BOULDER) {
          alive.add(i);
          let o = s.things.get(i);
          const m = q.meta.get(i) || {};
          const sig = `${t}|${t === T.STONE ? m.label : ''}`;
          if (o && o.userData.sig !== sig) { s.scene.remove(o); freeOwn(o); o = null; }
          if (!o) { o = makeThing(t, { ...m, numbered: q.halls[(y / SH) | 0].job === 'numbers' }); o.userData.sig = sig; o.position.set(wx, wy, 0); s.scene.add(o); s.things.set(i, o); }
        }
      }
    }
    for (const [i, o] of s.things) if (!alive.has(i)) { s.scene.remove(o); freeOwn(o); s.things.delete(i); }
    for (const o of all) { o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; }
  }

  return {
    canvas: cv,
    setLevel,
    resize(w, h, dpr) {
      vw = w; vh = h; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
      cam.aspect = w / h; cam.updateProjectionMatrix();
      const needW = 9.8 / 2 / (HALF * cam.aspect); const needH = (h > w ? 13 : 8.4) / 2 / HALF;
      dist = Math.max(needW, needH) + 0.5;
    },
    /** Screen position (css px) of a point of the grid; z is toward the child. */
    project(x, y, z = 0.5) { vec.set(x - 4, -y, z).project(cam); return [(vec.x + 1) / 2 * vw, (1 - vec.y) / 2 * vh]; },
    pick(sx, sy) {
      ray.setFromCamera({ x: (sx / vw) * 2 - 1, y: 1 - (sy / vh) * 2 }, cam);
      if (!ray.ray.intersectPlane(plane, hitP)) return null;
      return [Math.round(hitP.x + 4), Math.round(-hitP.y)];
    },
    glints: () => (S ? S.glint : []),
    info: () => renderer.info.render,
    draw(q, t, dt, shake, topInset) {
      const s = S; if (!s) return;
      const h = q.hero;
      const u = h.act === 'walk' && h.dur ? Math.min(1, h.t / h.dur) : 1;
      const tx = h.px + (h.x - h.px) * u; const ty = h.py + (h.y - h.py) * u;
      s.hx = u < 1 ? tx : s.hx + (h.x - s.hx) * Math.min(1, dt * 20); s.hy = u < 1 ? ty : s.hy + (h.y - s.hy) * Math.min(1, dt * 20);
      // the camera keeps her a little above the middle; in the first hall the sky shows
      const visH = 2 * HALF * dist;
      const topPad = (topInset / vh) * visH;
      const maxY = 4.2 - visH / 2 + topPad;
      const minY = -(q.H - 1) + visH / 2 - 1.5;
      const want = Math.max(minY, Math.min(maxY, -s.hy - visH * 0.05));
      camY = s.fresh ? want : camY + (want - camY) * Math.min(1, dt * 3.5);
      s.fresh = false;
      cam.position.set(0, camY + Math.sin(TILT) * dist, Math.cos(TILT) * dist);
      cam.lookAt(0, camY, 0);
      if (shake > 0) { cam.position.x += Math.sin(t * 71) * shake * 0.16; cam.position.y += Math.cos(t * 83) * shake * 0.16; }
      cam.updateMatrixWorld();
      const mid = Math.round(-camY); const span = Math.ceil(visH / 2) + 3;
      const r0 = mid - span; const r1 = mid + span;
      let dsum = 0; for (let i = Math.max(0, r0 * W); i < Math.min(q.g.length, (r1 + 1) * W); i++) dsum += q.dmg[i];
      const key = `${q.v}|${r0}|${dsum}`;
      if (key !== s.key) { s.key = key; rebuild(q, r0, r1); }
      s.sun.position.set(-5, camY + 9, 11); s.sun.target.position.set(0, camY, 0);

      // Noutta
      const hu = s.hero.userData;
      s.hero.position.set(s.hx - 4, -s.hy, 0.24);
      const walking = h.act === 'walk'; const digging = h.act === 'dig' || h.act === 'use';
      const turn = walking ? (h.x - h.px) * 0.95 : digging && h.tx !== undefined ? (h.tx - h.x) * 1.0 : 0;
      s.face += (turn - s.face) * Math.min(1, dt * 14);
      const won = q.state === 'won';
      s.hero.rotation.y = won ? t * 5 : s.face;
      hu.g.position.y = -0.04 + (walking ? Math.abs(Math.sin(u * Math.PI)) * 0.16 : won ? Math.abs(Math.sin(t * 7)) * 0.3 : Math.sin(t * 2.4) * 0.012);
      const sw = digging ? Math.sin(t * (TAU / Math.max(0.2, q.hitT()))) : 0;
      hu.arms[1].rotation.x = digging ? -1.5 + sw * 1.1 : won ? -2.6 : walking ? Math.sin(t * 16) * 0.5 : 0;
      hu.arms[0].rotation.x = digging ? -0.5 - sw * 0.4 : won ? -2.6 : walking ? -Math.sin(t * 16) * 0.5 : 0;
      hu.body.rotation.x = digging ? 0.14 + sw * 0.1 : 0;
      hu.feet[0].rotation.x = walking ? Math.sin(u * TAU) * 0.7 : 0; hu.feet[1].rotation.x = walking ? -Math.sin(u * TAU) * 0.7 : 0;
      hu.ears.forEach((e, i) => { e.rotation.x = (walking ? -0.35 : 0) + Math.sin(t * 3.1 + i * 2) * 0.07 + (digging ? sw * 0.12 : 0); });
      hu.tail.rotation.z = Math.sin(t * 2.2) * 0.14;
      hu.headM.color.set(q.perks.includes('power') ? '#ffcc30' : q.perks.includes('speed') ? '#6ae0ff' : '#c8d0dc'); hu.pick.scale.setScalar(1 + q.perks.length * 0.09);
      s.lamp.position.set(s.hx - 4 + s.face * 0.8, -s.hy + 0.35, 1.25);

      // her beetle friends fly behind her
      const last = s.trail[0];
      if (!last || Math.hypot(last[0] - s.hx, last[1] - s.hy) > 0.18) { s.trail.unshift([s.hx, s.hy]); if (s.trail.length > 80) s.trail.pop(); }
      while (s.friends.length < Math.min(6, q.friends)) { const b = beetle(['#2fae7a', '#3a8ae8', '#e8564a', '#c05ae8', '#f0a020', '#58c8e8'][s.friends.length % 6]); b.scale.setScalar(0.9); b.position.set(s.hx - 4, -s.hy, 0.55); s.scene.add(b); s.friends.push(b); }
      s.friends.forEach((b, i) => { const p = s.trail[Math.min(s.trail.length - 1, 5 + i * 5)] || [s.hx, s.hy]; b.position.x += (p[0] - 4 + Math.sin(t * 2 + i * 2) * 0.16 - b.position.x) * Math.min(1, dt * 5); b.position.y += (-p[1] + 0.16 + Math.sin(t * 4 + i) * 0.12 - b.position.y) * Math.min(1, dt * 5); b.rotation.x = 0.5; b.rotation.y = Math.sin(t * 1.4 + i) * 0.8; });

      // things in cells
      let li = 0; for (const l of s.lamps) l.intensity = 0;
      const glowAt = (o, dy, color, power) => { if (li < s.lamps.length) { const l = s.lamps[li++]; l.position.set(o.position.x, o.position.y + dy, 1.2); l.color.set(color); l.intensity = power; } };
      for (const [i, o] of s.things) {
        const d = o.userData; const m = q.meta.get(i) || {}; const type = d.type;
        if (type === T.LANTERN) {
          d.own.emissiveIntensity = m.lit ? 1.5 + Math.sin(t * 9 + i) * 0.2 : 0; d.own.color.set(m.lit ? '#ffd070' : '#8a8478');
          if (m.lit) glowAt(o, 0.1, '#ffb040', s.dark ? 16 : 5);
          o.rotation.z = m.lit ? 0 : Math.sin(t * 2 + i) * 0.03;
        } else if (type === T.CAGE) { d.friend.position.x = Math.sin(t * 2.5 + i) * 0.13; d.friend.rotation.y = Math.sin(t * 2.5 + i) > 0 ? 0.6 : -0.6; o.rotation.z = q.dmg[i] ? Math.sin(t * 30) * 0.03 * q.dmg[i] : 0; }
        else if (type === T.STONE) { o.position.y = -q.Y(i) + Math.abs(Math.sin(t * 2.2 + i)) * 0.06; }
        else if (type === T.SOCKET) { d.block.visible = !!m.filled; d.face.visible = !m.filled; }
        else if (type === T.MIRROR) { d.disc.rotation.z += ((m.state ? Math.PI / 4 : -Math.PI / 4) - d.disc.rotation.z) * Math.min(1, dt * 12); }
        else if (type === T.EYE) { d.own.emissiveIntensity = m.lit ? 1.4 + Math.sin(t * 5) * 0.3 : 0.06; d.own.color.set(m.lit ? '#ffe070' : '#38506a'); }
        else if (type === T.BARREL) { d.spark.visible = !!m.fuse; d.body.scale.setScalar(m.fuse ? 1 + Math.abs(Math.sin(t * 16)) * 0.14 : 1); d.spark.scale.setScalar(1 + Math.sin(t * 40) * 0.4); }
        else if (type === T.WHEEL) { if (m.on) d.wheel.rotation.z -= dt * 3; d.own.emissiveIntensity = m.on ? 1.8 : 0; }
        else if (type === T.SOURCE) d.drops.forEach((b, k) => { b.position.y = -0.18 - ((t * 1.4 + k * 0.33) % 1) * 0.3; });
        else if (type === T.LAVA) { d.own.emissiveIntensity = 0.55 + Math.sin(t * 3 + i) * 0.2; d.bub.forEach((b, k) => { const p = (t * 0.8 + k * 0.37 + i * 0.1) % 1; b.position.y = 0.3 + p * 0.35; b.scale.setScalar(1 - p); }); glowAt(o, 0.5, '#ff6a20', 5); }
        else if (type === T.CHEST) { const open = won; d.lid.rotation.x += ((open ? -1.9 : 0) - d.lid.rotation.x) * Math.min(1, dt * 6); d.glint.visible = open; const ready = q.ready(4); d.lock.material = mat(ready ? '#7aff9a' : '#ffe27a', { metal: 0.7, glow: ready ? 0.9 : 0.3 }); o.scale.setScalar(ready && !open ? 1 + Math.abs(Math.sin(t * 4)) * 0.08 : 1); }
        else if (type === T.GEODE) o.scale.setScalar(1 + Math.sin(t * 3 + i) * 0.025);
      }
      for (const g of s.golds) if (g.visible) g.scale.setScalar(1 + Math.sin(t * 5 + g.position.x) * 0.08);
      s.portals.forEach((p, k) => { p.a.rotation.z = t * (k ? -2 : 2); p.b.rotation.z = -p.a.rotation.z * 1.5; });

      for (const b of s.beam) b.visible = false;
      if (q.halls[q.hall].job === 'mirrors') {
        const pts = q.beamPath(q.hall);
        for (let i = 0; i < pts.length - 1 && i < s.beam.length; i++) {
          const b = s.beam[i]; const [ax, ay] = pts[i]; const [bx, by] = pts[i + 1];
          b.visible = true; b.position.set((ax + bx) / 2 - 4, -(ay + by) / 2, 0.62); b.scale.set(Math.abs(bx - ax) + Math.abs(by - ay), 1 + Math.sin(t * 12 + i) * 0.2, 1); b.rotation.z = ax === bx ? Math.PI / 2 : 0;
        }
      }
      for (const a of s.anim) a(t);
      renderer.render(s.scene, cam);
    },
    dispose() { drop(); for (const t of crackTex) t.dispose(); renderer.dispose(); cv.remove(); },
  };
}
