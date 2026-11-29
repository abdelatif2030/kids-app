// Real 3D colonist astronaut and goat, lit and rendered once per pose into sprites.
import * as THREE from 'three';
const S = 256; let R = null; const cache = new Map();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.04, ...o });
const sph = new THREE.SphereGeometry(1, 28, 18);
const ball = (x, y, z, sx, sy, sz, m) => { const o = new THREE.Mesh(sph, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
const cap = (r, len, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 12), m);
function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.setSize(S, S, false);
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xffd8c0, 0x6a3a5a, 1.4));
  const key = new THREE.DirectionalLight(0xfff0e0, 2.3); key.position.set(-3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff9a6a, 1.0); rim.position.set(4, 2, -3); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-2.2, 2.2, 4.0, -0.4, 0.1, 40); cam.position.set(0, 2.6, 10); cam.lookAt(0, 1.8, 0);
  R = { cv, r, scene, cam }; return R;
}
function snap(m) { const { cv, r, scene, cam } = ensure(); scene.add(m); r.render(scene, cam); scene.remove(m); const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').drawImage(cv, 0, 0); return c; }
export function astroSprite(col, ph) {
  const k = 'a' + col + ph; if (cache.has(k)) return cache.get(k);
  const g = new THREE.Group(); const suit = M(col, { roughness: 0.4 }); const white = M('#f4f6fc'); const s = Math.sin(ph * Math.PI / 3);
  g.add(ball(0, 1.6, 0, 0.7, 0.8, 0.5, suit)); g.add(ball(-0.0, 1.7, -0.5, 0.45, 0.6, 0.25, M('#c8ccdc', { metalness: 0.4 })));
  for (const sd of [-1, 1]) { const l = new THREE.Group(); l.position.set(sd * 0.3, 0.95, 0); l.rotation.x = s * sd * 0.7; const c = cap(0.22, 0.95, white); c.position.y = -0.4; l.add(c); l.add(ball(0, -0.95, 0.12, 0.26, 0.15, 0.36, M('#4a4a62'))); g.add(l);
    const a = new THREE.Group(); a.position.set(sd * 0.78, 2.0, 0); a.rotation.z = sd * 0.25; a.rotation.x = -s * sd * 0.6; const am = cap(0.17, 0.9, white); am.position.y = -0.4; a.add(am); a.add(ball(0, -0.9, 0, 0.2, 0.2, 0.2, M('#ffc83a'))); g.add(a); }
  const head = new THREE.Group(); head.position.set(0, 2.85, 0); g.add(head);
  head.add(ball(0, 0, 0, 0.8, 0.78, 0.76, white));
  head.add(ball(0, 0, 0.3, 0.62, 0.5, 0.5, M('#5ab0ff', { roughness: 0.05, metalness: 0.3 })));
  head.add(ball(-0.2, 0.15, 0.7, 0.14, 0.09, 0.05, new THREE.MeshBasicMaterial({ color: '#fff' })));
  head.add(ball(0, 0.88, 0, 0.08, 0.3, 0.08, M('#e8402a'))); head.add(ball(0, 1.2, 0, 0.14, 0.14, 0.14, M('#ff5a3a', { emissive: '#ff3a1a', emissiveIntensity: 0.8 })));
  g.rotation.y = 0.35; cache.set(k, snap(g)); return cache.get(k);
}
export function goatSprite(st, ph) {
  const k = 'g' + st + ph; if (cache.has(k)) return cache.get(k);
  const g = new THREE.Group(); const wool = M('#f6efe4', { roughness: 0.9 }); const dk = M('#8a6a50');
  g.add(ball(0, 1.3, 0, 1.35, 0.8, 0.7, wool));
  for (const [lx, lz] of [[-0.8, 0.3], [-0.8, -0.3], [0.8, 0.3], [0.8, -0.3]]) { const l = cap(0.11, 0.9, dk); l.position.set(lx, 0.5, lz); l.rotation.z = Math.sin(ph + lx) * 0.2; g.add(l); }
  const head = new THREE.Group(); head.position.set(1.4, 1.9, 0); head.rotation.z = st === 'eat' ? -0.9 : 0; g.add(head);
  head.add(ball(0, 0, 0, 0.6, 0.55, 0.5, wool)); head.add(ball(0.5, -0.1, 0, 0.32, 0.26, 0.3, M('#f0c8c0'))); head.add(ball(0.78, -0.08, 0, 0.1, 0.08, 0.1, M('#e8908a')));
  for (const sd of [-1, 1]) { head.add(ball(0.25, 0.1, sd * 0.38, 0.1, 0.12, 0.06, M('#222'))); head.add(ball(0.2, 0.1, sd * 0.4, 0.04, 0.05, 0.03, new THREE.MeshBasicMaterial({ color: '#fff' }))); const hr = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.7, 10), dk); hr.position.set(-0.1, 0.65, sd * 0.28); hr.rotation.z = 0.4; head.add(hr); const ear = ball(-0.3, 0.1, sd * 0.55, 0.4, 0.12, 0.2, wool); head.add(ear); }
  head.add(ball(0.3, -0.5, 0, 0.1, 0.25, 0.1, wool));
  g.add(ball(-1.45, 1.55, 0, 0.3, 0.1, 0.1, wool));
  if (st === 'milk') g.add(ball(0, 1.0, 0, 0.45, 0.3, 0.75, M('#bfe8ff')));
  g.rotation.y = -0.35; cache.set(k, snap(g)); return cache.get(k);
}
export { S as SPR };
