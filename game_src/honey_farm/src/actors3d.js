// Real 3D farmer, customers and beehive: lit, rendered once per pose into small sprites.
import * as THREE from 'three';
const S = 256; let R = null; const cache = new Map();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.02, ...o });
const sph = new THREE.SphereGeometry(1, 28, 18);
const ball = (x, y, z, sx, sy, sz, m) => { const o = new THREE.Mesh(sph, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
const cap = (r, len, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 12), m);
function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.setSize(S, S, false);
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xfff6d8, 0x6aa840, 1.5));
  const key = new THREE.DirectionalLight(0xfff0d0, 2.2); key.position.set(-3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffe08a, 0.9); rim.position.set(3, 2, -3); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-2.2, 2.2, 2.2, -2.2, 0.1, 40); cam.position.set(0, 1.8, 10); cam.lookAt(0, 1.8, 0);
  R = { cv, r, scene, cam }; return R;
}
function snap(m) { const { cv, r, scene, cam } = ensure(); scene.add(m); r.render(scene, cam); scene.remove(m); const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').drawImage(cv, 0, 0); return c; }
function person({ shirt, skin = '#f2c9a0', hat = null, ph = 0, walk = false, mood = 1 }) {
  const g = new THREE.Group(); const sm = M(skin, { emissive: skin, emissiveIntensity: 0.08 }); const sh = M(shirt);
  const s = walk ? Math.sin(ph * Math.PI * 2) : 0;
  g.add(ball(0, 1.55, 0, 0.62, 0.7, 0.45, sh));
  for (const sd of [-1, 1]) { const l = new THREE.Group(); l.position.set(sd * 0.28, 0.95, 0); l.rotation.x = s * sd * 0.7; const c = cap(0.2, 0.95, M('#3a5a9a')); c.position.y = -0.4; l.add(c); l.add(ball(0, -0.95, 0.12, 0.24, 0.14, 0.34, M('#5a3a20'))); g.add(l);
    const a = new THREE.Group(); a.position.set(sd * 0.72, 1.95, 0); a.rotation.z = sd * 0.25; a.rotation.x = -s * sd * 0.6; const am = cap(0.16, 0.95, sh); am.position.y = -0.4; a.add(am); a.add(ball(0, -0.92, 0, 0.19, 0.19, 0.19, sm)); g.add(a); }
  const head = new THREE.Group(); head.position.set(0, 2.75, 0); g.add(head);
  head.add(ball(0, 0, 0, 0.62, 0.6, 0.58, sm));
  for (const sd of [-1, 1]) { const e = new THREE.Group(); e.position.set(sd * 0.24, 0.06, 0.5); e.add(ball(0, 0, 0, 0.13, 0.17, 0.07, M('#fff'))); e.add(ball(0, 0, 0.04, 0.07, 0.09, 0.05, M('#241608'))); head.add(e); head.add(ball(sd * 0.38, -0.12, 0.42, 0.12, 0.08, 0.06, M('#ff9a8a')));}
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 6, 14, Math.PI), M('#b0404a')); mouth.position.set(0, -0.2, 0.55); mouth.rotation.z = mood > 0 ? Math.PI : 0; if (mood <= 0) mouth.position.y = -0.3; head.add(mouth);
  if (hat === 'straw') { const br = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.07, 32), M('#e8c868')); br.position.y = 0.42; head.add(br); const cr = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.45, 28), M('#e8c868')); cr.position.y = 0.65; head.add(cr); const bd = new THREE.Mesh(new THREE.CylinderGeometry(0.61, 0.61, 0.12, 28), M('#d84a3a')); bd.position.y = 0.5; head.add(bd); }
  else { head.add(ball(0, 0.32, -0.05, 0.64, 0.38, 0.6, M(['#4a2a14', '#222', '#c8803a', '#e8d060', '#7a3a1a'][Math.abs(shirt.length + (hat || 0)) % 5]))); }
  g.rotation.y = 0.45; return g;
}
const sprC = (m) => { const c = snap(m); return c; };
export function farmerSprite(ph) { const k = 'f' + ph; if (!cache.has(k)) cache.set(k, sprC(person({ shirt: '#5ab84a', hat: 'straw', ph: ph / 6, walk: ph >= 0 }))); return cache.get(k); }
const SHIRTS = ['#e8564a', '#3a8ae8', '#8a5ae8', '#3ac88a', '#e89a3a'];
export function customerSprite(hue, mood) { const k = 'c' + hue + mood; if (!cache.has(k)) cache.set(k, sprC(person({ shirt: SHIRTS[hue % 5], hat: hue, mood, skin: ['#f2c9a0', '#d8a070', '#a8704a'][hue % 3] }))); return cache.get(k); }
export function hiveSprite() {
  if (cache.has('h')) return cache.get('h');
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(1.0 - i * 0.12, 1.1 - i * 0.12, 0.7, 24), M(i % 2 ? '#e8b030' : '#f6cc4a')); b.position.y = 0.4 + i * 0.72; g.add(b); const rg = new THREE.Mesh(new THREE.TorusGeometry(1.0 - i * 0.12, 0.05, 6, 28), M('#8a5a10')); rg.rotation.x = Math.PI / 2; rg.position.y = 0.76 + i * 0.72; g.add(rg); }
  g.add(ball(0, 2.7, 0, 0.8, 0.45, 0.8, M('#d89a20'))); g.add(ball(0, 1.0, 0.95, 0.22, 0.14, 0.1, M('#3a2008')));
  g.rotation.y = 0.2; g.position.y = 0.2; const c = snap(g); cache.set('h', c); return c;
}
export const SPR = S;
