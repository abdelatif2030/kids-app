// Real 3D lumberjack survivor (parka, bobble hat, axe swing, walk cycle) and snowy pines, lit once and cached as sprites.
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
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xdff0ff, 0x6a88b8, 1.5));
  const key = new THREE.DirectionalLight(0xfff4e8, 2.2); key.position.set(-3, 6, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xaad0ff, 1.0); rim.position.set(4, 2, -3); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-2.4, 2.4, 2.4, -2.4, 0.1, 40); cam.position.set(0, 2.8, 10); cam.lookAt(0, 2.0, 0);
  R = { cv, r, scene, cam }; return R;
}
function snap(m) { const { cv, r, scene, cam } = ensure(); scene.add(m); r.render(scene, cam); scene.remove(m); const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').drawImage(cv, 0, 0); return c; }
export function personSprite(coat, ph, swing, bag) {
  swing = swing > 0 ? Math.max(0.05, Math.round(swing * 5) / 5) : 0;
  const k = 'p' + coat + ph + swing + bag; if (cache.has(k)) return cache.get(k);
  const g = new THREE.Group(); const parka = M(coat, { roughness: 0.7 }); const skin = M('#f2c9a0', { emissive: '#f2c9a0', emissiveIntensity: 0.08 }); const w = M('#ffffff', { roughness: 0.9 }); const s = Math.sin(ph * Math.PI / 3);
  g.add(ball(0, 1.7, 0, 0.8, 0.95, 0.6, parka)); g.add(ball(0, 1.05, 0, 0.82, 0.3, 0.62, w));
  for (let i = 0; i < bag; i++) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.1, 12), M(i % 2 ? '#b8863f' : '#c8964f')); lg.rotation.z = Math.PI / 2; lg.position.set(0, 2.0 + i * 0.34, -0.75); g.add(lg); }
  for (const sd of [-1, 1]) { const l = new THREE.Group(); l.position.set(sd * 0.32, 1.05, 0); l.rotation.x = s * sd * 0.7; const c = cap(0.23, 1.0, M('#2a3a6a')); c.position.y = -0.45; l.add(c); l.add(ball(0, -1.0, 0.14, 0.28, 0.17, 0.4, M('#5a3a20'))); g.add(l); }
  const lart = new THREE.Group(); lart.position.set(-0.95, 2.35, 0); lart.rotation.z = 0.25; lart.rotation.x = -s * 0.6; const la = cap(0.2, 0.95, parka); la.position.y = -0.4; lart.add(la); lart.add(ball(0, -0.95, 0, 0.23, 0.23, 0.23, M('#c8503a'))); g.add(lart);
  const arm = new THREE.Group(); arm.position.set(0.95, 2.35, 0); const ang = swing > 0 ? -2.4 + swing * 2.6 : 0.25 + s * 0.6; arm.rotation.z = ang; const ra = cap(0.2, 0.95, parka); ra.position.y = -0.4; arm.add(ra); arm.add(ball(0, -0.95, 0, 0.23, 0.23, 0.23, M('#c8503a')));
  if (swing > 0) { const ax = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.5, 8), M('#7a5a2a')); ax.position.set(0, -1.5, 0); arm.add(ax); const hd = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.4, 0.12), M('#c8ccd4', { metalness: 0.6, roughness: 0.3 })); hd.position.set(0.25, -2.1, 0); arm.add(hd); }
  g.add(arm);
  const head = new THREE.Group(); head.position.set(0, 3.1, 0); g.add(head);
  head.add(ball(0, 0, 0, 0.62, 0.6, 0.58, skin));
  for (const sd of [-1, 1]) { const e = new THREE.Group(); e.position.set(sd * 0.24, 0.02, 0.5); e.add(ball(0, 0, 0, 0.13, 0.17, 0.07, M('#fff'))); e.add(ball(0, 0, 0.04, 0.07, 0.09, 0.05, M('#241608'))); head.add(e); head.add(ball(sd * 0.38, -0.14, 0.42, 0.12, 0.08, 0.06, M('#ff9a8a'))); }
  head.add(ball(0, 0.35, 0, 0.7, 0.45, 0.66, M(coat))); head.add(ball(0, 0.22, 0, 0.72, 0.14, 0.68, w)); head.add(ball(0, 0.85, 0, 0.2, 0.2, 0.2, w));
  g.rotation.y = 0.4; cache.set(k, snap(g)); return cache.get(k);
}
export function pineSprite() {
  if (cache.has('t')) return cache.get('t');
  const g = new THREE.Group(); const cols = ['#2f7a4a', '#3a8a55', '#46a060'];
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.9, 12), M('#6a4a2a')); tr.position.y = 0.45; g.add(tr);
  for (let i = 0; i < 4; i++) { const r = 1.55 - i * 0.28, h = 1.5; const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 24), M(cols[i % 3], { roughness: 0.8 })); c.position.y = 1.3 + i * 0.85; g.add(c); const sn = new THREE.Mesh(new THREE.ConeGeometry(r * 0.78, h * 0.55, 24), M('#ffffff', { roughness: 0.95 })); sn.position.y = 1.3 + i * 0.85 + h * 0.3; sn.scale.set(1.04, 1, 1.04); g.add(sn); }
  g.rotation.y = 0.3; const c = snap(g); cache.set('t', c); return c;
}
