// Real 3D vikings and goblins: lit, shaded characters built from spheres, cones and lathes, rendered once per type and pose into small sprites.
import * as THREE from 'three';

const S = 256, W = 3.2;
let R = null;
const cache = new Map();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.02, ...o });
const sph = new THREE.SphereGeometry(1, 32, 20);
const ball = (x, y, z, sx, sy, sz, mat) => { const m = new THREE.Mesh(sph, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m; };
const cone = (x, y, z, r, h, mat, rx = 0, rz = 0) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 16), mat); m.position.set(x, y, z); m.rotation.set(rx, 0, rz); return m; };

function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true });
  r.setClearColor(0, 0); r.setSize(S, S, false);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfff4e0, 0x7a8a9a, 1.3));
  const key = new THREE.DirectionalLight(0xfff0d0, 2.2); key.position.set(-2, 3, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fd8ff, 1.0); rim.position.set(3, 1, -3); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-W / 2, W / 2, W / 2, -W / 2, 0.1, 30); cam.position.set(0, 0, 9);
  R = { cv, r, scene, cam };
  return R;
}

function eyes(g, z, sep, y, sz, lid, hurt) {
  for (const sd of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(sd * sep, y, z);
    e.add(ball(0, 0, 0, sz, hurt ? sz * 1.25 : lid ? sz * 0.15 : sz * 1.05, sz * 0.5, M('#fff', { roughness: 0.2 })));
    if (!lid) { e.add(ball(sd * -0.01, -0.01, sz * 0.4, sz * 0.55, sz * 0.62, sz * 0.3, M('#241408', { roughness: 0.2 }))); e.add(ball(sz * 0.2, sz * 0.25, sz * 0.62, sz * 0.18, sz * 0.18, sz * 0.1, M('#fff', { emissive: 0xffffff }))); }
    g.add(e);
  }
}

function buildViking(type) {
  const g = new THREE.Group(); const giant = type === 'giant';
  const skin = M(giant ? '#e8a878' : '#f6c898', { roughness: 0.6, emissive: giant ? '#e8a878' : '#f6c898', emissiveIntensity: 0.1 });
  g.add(ball(0, 0.05, 0, 1, 0.96, 0.95, skin));
  g.add(ball(-0.95, -0.05, 0, 0.16, 0.2, 0.12, skin), ball(0.95, -0.05, 0, 0.16, 0.2, 0.12, skin));
  eyes(g, 0.9, 0.36, 0.08, 0.2, false, false);
  g.add(ball(0, -0.08, 0.98, 0.17, 0.15, 0.14, skin));
  for (const sd of [-1, 1]) g.add(ball(sd * 0.55, -0.22, 0.8, 0.2, 0.12, 0.08, M('#ff8a8a', { transparent: true, opacity: 0.5 })));
  if (giant) for (const sd of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.07, 0.05), M('#3a7ad8')); b.position.set(sd * 0.38, 0.4, 0.93); b.rotation.z = sd * -0.35; g.add(b); }
  const bc = type === 'bomb' ? '#3a3a44' : giant ? '#e0701a' : type === 'shield' ? '#d8b040' : '#d8501a'; const beard = M(bc, { roughness: 0.4 });
  for (let k = 0; k < 11; k++) { const a = Math.PI * (0.08 + (k / 10) * 0.84); g.add(ball(-Math.cos(a) * 0.82, -Math.sin(a) * 0.78 - 0.1, 0.45 + Math.sin(a) * 0.12, 0.3, 0.32, 0.28, beard)); }
  g.add(ball(0, -0.78, 0.7, 0.55, 0.32, 0.3, beard));
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 6, 14, Math.PI * 0.8), M('#7a2a1a')); mouth.position.set(0, -0.46, 0.92); mouth.rotation.z = Math.PI * 1.1; g.add(mouth);
  // helmet and horns
  const metal = M(type === 'bomb' ? '#4a4a58' : '#aab2bc', { metalness: 0.7, roughness: 0.28 });
  const hel = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, 1.25), metal); hel.scale.set(1.06, 1.0, 1.02); hel.position.set(0, 0.2, -0.02); g.add(hel);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.97, 0.07, 8, 32), M('#c8902a', { metalness: 0.5, roughness: 0.3 })); band.position.set(0, 0.42, 0); band.rotation.x = Math.PI / 2 - 0.1; g.add(band);
  for (const sd of [-1, 1]) { const horn = cone(sd * 1.05, 0.78, 0, 0.16, 0.7, M('#f4ecd8', { roughness: 0.35 }), 0, sd * -0.75); g.add(horn); }
  if (type === 'shield') { const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.1, 28), M('#c86a2a')); sh.rotation.x = Math.PI / 2; sh.position.set(0, -1.05, 0.7); g.add(sh); g.add(ball(0, -1.05, 0.78, 0.2, 0.2, 0.1, metal)); }
  if (type === 'bomb') { g.add(ball(0.7, -1.0, 0.7, 0.4, 0.4, 0.4, M('#2a2a32', { metalness: 0.4, roughness: 0.3 }))); const f = cone(0.84, -0.62, 0.7, 0.05, 0.25, M('#f0a030'), 0, -0.5); g.add(f); }
  g.rotation.y = -0.18; g.rotation.x = 0.05;
  return g;
}

function buildGoblin(k, hurt, blink) {
  const g = new THREE.Group();
  const col = k === 'boss' ? '#4aa04a' : '#7ccc42'; const sk = M(col, { roughness: 0.55, emissive: hurt ? '#ffffff' : col, emissiveIntensity: hurt ? 0.35 : 0.1 });
  g.add(ball(0, 0, 0, 1, 0.95, 0.95, sk));
  for (const sd of [-1, 1]) { const ear = cone(sd * 1.32, 0.35, 0, 0.28, 1.05, sk, 0, sd * -1.25); g.add(ear); const inner = cone(sd * 1.3, 0.33, 0.12, 0.15, 0.8, M('#e88a9a'), 0, sd * -1.25); g.add(inner); }
  eyes(g, 0.9, 0.36, 0.12, 0.25, blink, hurt);
  g.add(ball(0, -0.08, 0.98, 0.14, 0.2, 0.14, sk));
  if (hurt) { g.add(ball(0, -0.42, 0.9, 0.14, 0.18, 0.08, M('#5a1a1a'))); }
  else { const mo = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.045, 6, 18, Math.PI * 0.75), M('#2a5a14')); mo.position.set(0, -0.12, 0.9); mo.rotation.z = Math.PI * 1.125; g.add(mo); for (const sd of [-1, 1]) g.add(cone(sd * 0.14, -0.4, 0.92, 0.06, 0.16, M('#fffbe8'), Math.PI, 0)); }
  if (k === 'h') { const hm = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, 1.3), M('#8a8f98', { metalness: 0.7, roughness: 0.3 })); hm.scale.set(1.06, 1.0, 1.0); hm.position.set(0, 0.22, 0); g.add(hm); g.add(cone(0, 1.28, 0, 0.1, 0.35, M('#b8bcc4', { metalness: 0.6 }))); }
  if (k === 'boss') { const gold = M('#ffd23a', { metalness: 0.7, roughness: 0.25 }); for (let i = 0; i < 5; i++) { const a = (i / 4 - 0.5) * 1.6; g.add(cone(Math.sin(a) * 0.85, 0.98 + Math.cos(a) * 0.15, 0.1, 0.17, 0.5, gold)); } const rg = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.09, 8, 28, Math.PI), gold); rg.position.set(0, 0.88, 0.1); g.add(rg); g.add(ball(0, 1.0, 0.95, 0.12, 0.12, 0.08, M('#e8404a', { emissive: '#e8404a', emissiveIntensity: 0.4 }))); }
  g.rotation.y = 0.15;
  return g;
}

/** A sprite canvas (3.2 x 3.2 character units) for a viking type or goblin kind/pose. */
export function actorSprite(kind, type, hurt = false, blink = false) {
  const key = `${kind}:${type}:${hurt ? 1 : 0}:${blink ? 1 : 0}`;
  let c = cache.get(key); if (c) return c;
  const { cv, r, scene, cam } = ensure();
  const m = kind === 'v' ? buildViking(type) : buildGoblin(type, hurt, blink);
  scene.add(m); r.render(scene, cam); scene.remove(m);
  c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').drawImage(cv, 0, 0);
  cache.set(key, c);
  return c;
}
export const ACTOR_UNITS = W;
