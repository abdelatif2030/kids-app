// Real 3D cartoon planes (fuselage, wings, tail, pilot with head and goggles, propeller), lit and rendered once per look into sprites.
import * as THREE from 'three';
const S = 256; let R = null; const cache = new Map();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.38, metalness: 0.08, ...o });
const sph = new THREE.SphereGeometry(1, 28, 18);
const ball = (x, y, z, sx, sy, sz, m) => { const o = new THREE.Mesh(sph, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.setSize(S, S, false);
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xdff2ff, 0x5a6a88, 1.4));
  const key = new THREE.DirectionalLight(0xfff2d8, 2.4); key.position.set(-6, 14, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xaad8ff, 0.9); rim.position.set(8, 4, -8); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-15, 15, 15, -15, 0.1, 80); cam.position.set(0, 22, 13); cam.lookAt(0, 0, 0);
  R = { cv, r, scene, cam }; return R;
}
function build(o) {
  const g = new THREE.Group(); const [b0, b1] = o.body; const [w0, w1] = o.wing;
  const bm = M(b0), wm = M(w0), dk = M(w1), am = M(o.acc);
  const fus = ball(0, 0, 0, 3.8, 3.4, 9.2, bm); g.add(fus);
  const belly = ball(0, -0.9, 0.5, 3.5, 2.4, 8.2, M(b1)); g.add(belly);
  const ww = o.bigWing ? 13 : 11;
  for (const sd of [-1, 1]) { const w = ball(sd * ww * 0.55, -0.4, 0.8, ww * 0.5, 0.75, 3.1, wm); w.rotation.z = sd * -0.06; w.rotation.y = sd * 0.1; g.add(w); const tip = ball(sd * (ww - 0.8), -0.2, 1.4, 1.4, 0.8, 2.2, am); g.add(tip); const th = ball(sd * 4.2, 0.3, 8, 3.3, 0.5, 1.7, dk); g.add(th); }
  const fin = ball(0, 2.2, 8.2, 0.5, 2.6, 2.0, dk); g.add(fin);
  if (o.stripe) { const st = new THREE.Mesh(new THREE.CylinderGeometry(3.85, 3.85, 1.2, 28), M(o.stripe)); st.rotation.x = Math.PI / 2; st.scale.set(1, 1, 0.88); st.position.z = 3.6; g.add(st); }
  const canopy = ball(0, 2.0, -0.6, 2.9, 2.0, 3.0, M('#9ad8ff', { transparent: true, opacity: 0.45, roughness: 0.05 })); g.add(canopy);
  const skin = M(o.enemy ? '#c8d0d8' : '#ffd2a8', { emissive: o.enemy ? '#667' : '#ffd2a8', emissiveIntensity: 0.1 });
  g.add(ball(0, 2.2, -0.6, 1.55, 1.5, 1.5, skin));
  g.add(ball(0, 2.9, -0.5, 1.7, 1.0, 1.6, M(o.enemy ? '#2a2a34' : (o.girl ? '#8a3a1a' : '#6a3a1a'))));
  for (const sd of [-1, 1]) { g.add(ball(sd * 0.7, 2.6, -1.9, 0.6, 0.6, 0.35, M(o.enemy ? '#ffcf3a' : '#aee8ff'))); g.add(ball(sd * 0.7, 2.6, -2.1, 0.25, 0.25, 0.2, M('#fff'))); }
  g.add(ball(0, 1.8, -2.1, 0.55, 0.3, 0.3, M('#c05060')));
  if (o.girl && !o.enemy) { g.add(ball(1.6, 3.6, -0.4, 0.7, 0.7, 0.7, M('#ff6aa8'))); g.add(ball(-1.6, 3.6, -0.4, 0.7, 0.7, 0.7, M('#ff6aa8'))); }
  g.add(ball(0, 0.1, -8.6, 2.0, 2.0, 1.8, am));
  const props = o.twin ? [-6, 6] : [0];
  for (const px of props) { const pz = o.twin ? -3.0 : -9.9; const hub = ball(px, 0.1, pz, 0.8, 0.8, 0.8, am); g.add(hub); const bl = new THREE.Mesh(new THREE.BoxGeometry(12, 0.3, 0.9), M('#33283e', { transparent: true, opacity: 0.55 })); bl.position.set(px, 0.1, pz - 0.3); bl.rotation.y = (o.pf || 0) * 0.9; g.add(bl); const disc = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 0.1, 28), M('#fff', { transparent: true, opacity: 0.18 })); disc.rotation.x = Math.PI / 2 - 0.0; disc.position.set(px, 0.1, pz - 0.3); disc.rotation.set(Math.PI / 2, 0, 0); g.add(disc); }
  return g;
}
export function planeSprite(o) {
  const pf = Math.floor((o.t || 0) * 12) % 3;
  const k = [o.body, o.wing, o.acc, o.stripe, o.bigWing, o.twin, o.enemy, o.girl, pf].join('|');
  if (!cache.has(k)) { const { cv, r, scene, cam } = ensure(); const m = build({ ...o, pf }); scene.add(m); r.render(scene, cam); scene.remove(m); const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').drawImage(cv, 0, 0); cache.set(k, c); }
  return cache.get(k);
}
