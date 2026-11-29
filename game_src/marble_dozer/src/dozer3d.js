// Real 3D bulldozer (tracks, cab with driver, blade, beacon) and glossy marbles, rendered once into sprites.
import * as THREE from 'three';
const S = 256; let R = null; const cache = new Map();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.4, metalness: 0.06, ...o });
const sph = new THREE.SphereGeometry(1, 32, 20);
const ball = (x, y, z, sx, sy, sz, m) => { const o = new THREE.Mesh(sph, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
const box = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; };
function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.setSize(S, S, false);
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xfff4e8, 0x7a5aa8, 1.5));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.4); key.position.set(-4, 10, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfa0ff, 0.8); rim.position.set(5, 3, -4); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-2.6, 2.6, 2.6, -2.6, 0.1, 40); cam.position.set(0, 12, 6.5); cam.lookAt(0, 0.3, 0);
  R = { cv, r, scene, cam }; return R;
}
function snap(m) { const { cv, r, scene, cam } = ensure(); scene.add(m); r.render(scene, cam); scene.remove(m); const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').drawImage(cv, 0, 0); return c; }
export function dozerSprite(ph) {
  const k = 'd' + ph; if (cache.has(k)) return cache.get(k);
  const g = new THREE.Group(); const yel = M('#ffd23a', { roughness: 0.3 }); const dk = M('#2a2a3a', { roughness: 0.8 }); const steel = M('#9aa0b8', { metalness: 0.5, roughness: 0.3 });
  for (const sx of [-1, 1]) { const t = box(0.55, 0.6, 2.0, dk, sx * 0.95, 0.3, 0); g.add(t); for (let i = 0; i < 7; i++) g.add(box(0.62, 0.08, 0.1, M('#4a4a5a'), sx * 0.95, 0.62, -0.9 + ((i / 7 + ph / 14) % 1) * 1.9)); g.add(ball(sx * 0.95, 0.3, 1.0, 0.3, 0.3, 0.3, dk)); }
  g.add(box(1.5, 0.7, 1.8, yel, 0, 0.7, 0.1)); g.add(box(1.52, 0.12, 1.84, M('#e8a820'), 0, 0.42, 0.1));
  g.add(box(1.0, 0.85, 0.9, M('#ffe680'), 0, 1.4, 0.45));
  const glass = box(0.86, 0.5, 0.05, M('#8ad8ff', { roughness: 0.05, transparent: true, opacity: 0.75 }), 0, 1.5, 0.0); g.add(glass);
  g.add(box(1.1, 0.1, 1.0, yel, 0, 1.88, 0.45));
  g.add(ball(0, 1.45, 0.45, 0.32, 0.3, 0.3, M('#f2c9a0'))); g.add(ball(0, 1.62, 0.45, 0.34, 0.16, 0.32, M('#e8402a')));
  g.add(ball(0.12, 1.5, 0.15, 0.06, 0.07, 0.04, M('#222'))); g.add(ball(-0.12, 1.5, 0.15, 0.06, 0.07, 0.04, M('#222')));
  g.add(ball(0, 2.0, 0.2, 0.14, 0.12, 0.14, M('#ff5a3a', { emissive: '#ff3a1a', emissiveIntensity: 0.8 })));
  const blade = box(2.6, 0.75, 0.22, steel, 0, 0.55, -1.45); blade.rotation.x = -0.15; g.add(blade);
  for (const sx of [-1, 1]) { g.add(box(0.16, 0.8, 0.7, M('#8a90a8', { metalness: 0.5 }), sx * 1.3, 0.55, -1.2)); const arm = box(0.14, 0.14, 1.0, M('#6a7088'), sx * 0.55, 0.45, -1.0); g.add(arm); }
  g.position.z = 0.3; cache.set(k, snap(g)); return cache.get(k);
}
export function marbleSprite(c0, c1) {
  const k = 'm' + c0 + c1; if (cache.has(k)) return cache.get(k);
  const { cv, r, scene } = ensure(); const cam = new THREE.OrthographicCamera(-1.1, 1.1, 1.1, -1.1, 0.1, 20); cam.position.set(0, 3, 5); cam.lookAt(0, 0, 0);
  const g = new THREE.Group(); g.add(new THREE.Mesh(sph, M(c1, { roughness: 0.08, metalness: 0.15, clearcoat: 1 })));
  const inner = ball(0, 0, 0, 0.72, 0.72, 0.72, M(c0, { roughness: 0.2, emissive: c0, emissiveIntensity: 0.35 })); g.add(inner);
  g.add(ball(-0.4, 0.45, 0.65, 0.2, 0.12, 0.1, new THREE.MeshBasicMaterial({ color: '#fff' })));
  scene.add(g); r.render(scene, cam); scene.remove(g); const c = document.createElement('canvas'); c.width = c.height = 128; c.getContext('2d').drawImage(cv, 0, 0, 128, 128); cache.set(k, c); return c;
}
