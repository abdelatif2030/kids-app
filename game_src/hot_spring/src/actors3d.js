// Real 3D ginger gatherer (knit hat with pompom, vest, walk cycle) and a 3D fox helper, lit once and cached as sprites.
import * as THREE from 'three';
const S = 256; let R = null; const cache = new Map();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, metalness: 0.02, ...o });
const sph = new THREE.SphereGeometry(1, 28, 18);
const ball = (x, y, z, sx, sy, sz, m) => { const o = new THREE.Mesh(sph, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
const cap = (r, len, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 12), m);
function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.setSize(S, S, false);
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xe8f4ff, 0x8a98b8, 1.5));
  const key = new THREE.DirectionalLight(0xfff4e8, 2.2); key.position.set(-3, 6, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd0a0, 1.0); rim.position.set(4, 2, -3); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-2.4, 2.4, 2.4, -2.4, 0.1, 40); cam.position.set(0, 2.8, 10); cam.lookAt(0, 2.0, 0);
  R = { cv, r, scene, cam }; return R;
}
function snap(m) { const { cv, r, scene, cam } = ensure(); scene.add(m); r.render(scene, cam); scene.remove(m); const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').drawImage(cv, 0, 0); return c; }
export function gathererSprite(ph) {
  const k = 'g' + ph; if (cache.has(k)) return cache.get(k);
  const g = new THREE.Group(); const vest = M('#e9a23a'), skin = M('#f2c9a0', { emissive: '#f2c9a0', emissiveIntensity: 0.08 }), w = M('#fff', { roughness: 0.9 }); const s = Math.sin(ph * Math.PI / 3);
  g.add(ball(0, 1.7, 0, 0.8, 0.95, 0.6, vest)); g.add(ball(0, 1.45, 0, 0.82, 0.1, 0.62, w));
  for (const sd of [-1, 1]) { const l = new THREE.Group(); l.position.set(sd * 0.32, 1.05, 0); l.rotation.x = s * sd * 0.7; const c = cap(0.23, 1.0, M('#2a4a6a')); c.position.y = -0.45; l.add(c); l.add(ball(0, -1.0, 0.14, 0.28, 0.17, 0.4, M('#5a3a20'))); g.add(l);
    const a = new THREE.Group(); a.position.set(sd * 0.95, 2.35, 0); a.rotation.z = sd * 0.25; a.rotation.x = -s * sd * 0.6; const am = cap(0.2, 0.95, M('#fff0d8')); am.position.y = -0.4; a.add(am); a.add(ball(0, -0.95, 0, 0.23, 0.23, 0.23, skin)); g.add(a); }
  const head = new THREE.Group(); head.position.set(0, 3.1, 0); g.add(head); head.add(ball(0, 0, 0, 0.62, 0.6, 0.58, skin));
  for (const sd of [-1, 1]) { const e = new THREE.Group(); e.position.set(sd * 0.24, 0.02, 0.5); e.add(ball(0, 0, 0, 0.13, 0.17, 0.07, M('#fff'))); e.add(ball(0, 0, 0.04, 0.07, 0.09, 0.05, M('#241608'))); head.add(e); head.add(ball(sd * 0.38, -0.14, 0.42, 0.12, 0.08, 0.06, M('#ff9a8a'))); }
  head.add(ball(0, 0.35, 0, 0.7, 0.45, 0.66, M('#3a9a8a'))); head.add(ball(0, 0.22, 0, 0.72, 0.14, 0.68, w)); head.add(ball(0, 0.85, 0, 0.2, 0.2, 0.2, w));
  g.rotation.y = 0.4; cache.set(k, snap(g)); return cache.get(k);
}
export function foxSprite(ph) {
  const k = 'f' + ph; if (cache.has(k)) return cache.get(k);
  const g = new THREE.Group(); const o = M('#e8863a'), wh = M('#fff', { roughness: 0.9 }); const s = Math.sin(ph * Math.PI / 3);
  g.add(ball(0, 1.2, 0, 1.05, 0.7, 0.6, o)); g.add(ball(0, 1.05, 0.2, 0.7, 0.45, 0.5, wh));
  for (const [lx, lz] of [[-0.6, 0.3], [-0.6, -0.3], [0.6, 0.3], [0.6, -0.3]]) { const l = cap(0.11, 0.8, M('#3a2418')); l.position.set(lx, 0.5, lz); l.rotation.z = s * (lx > 0 ? 1 : -1) * 0.35; g.add(l); }
  const tail = ball(-1.25, 1.5, 0, 0.8, 0.28, 0.3, o); tail.rotation.z = 0.7; g.add(tail); g.add(ball(-1.75, 1.85, 0, 0.3, 0.2, 0.25, wh));
  const head = new THREE.Group(); head.position.set(1.15, 1.85, 0); g.add(head); head.add(ball(0, 0, 0, 0.6, 0.55, 0.55, o)); head.add(ball(0.5, -0.15, 0, 0.42, 0.28, 0.3, wh)); head.add(ball(0.9, -0.05, 0, 0.1, 0.08, 0.1, M('#222')));
  for (const sd of [-1, 1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.6, 12), o); ear.position.set(-0.05, 0.62, sd * 0.3); head.add(ear); head.add(ball(0.28, 0.12, sd * 0.45, 0.1, 0.13, 0.06, M('#222'))); head.add(ball(0.25, 0.16, sd * 0.49, 0.035, 0.04, 0.02, new THREE.MeshBasicMaterial({ color: '#fff' }))); }
  g.rotation.y = -0.3; cache.set(k, snap(g)); return cache.get(k);
}
