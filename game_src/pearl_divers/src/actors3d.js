// Real 3D diver and clam, lit and rendered once per pose into small sprites (8 swim frames per diver colour and direction).
import * as THREE from 'three';
const S = 256; let R = null; const cache = new Map();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.03, ...o });
const sph = new THREE.SphereGeometry(1, 28, 18);
const ball = (x, y, z, sx, sy, sz, m) => { const o = new THREE.Mesh(sph, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
const cap = (r, len, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 12), m);
function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.setSize(S, S, false);
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xcff4ff, 0x2a6a8a, 1.5));
  const key = new THREE.DirectionalLight(0xfff4e0, 2.0); key.position.set(-2, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fe8ff, 1.0); rim.position.set(3, 1, -3); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-2, 2, 2, -2, 0.1, 30); cam.position.set(0, 0, 9);
  R = { cv, r, scene, cam }; return R;
}
function snap(m) { const { cv, r, scene, cam } = ensure(); scene.add(m); r.render(scene, cam); scene.remove(m); const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').drawImage(cv, 0, 0); return c; }

function diver(col, ph, has, dir) {
  const g = new THREE.Group(); const suit = M(col, { roughness: 0.45 }); const skin = M('#f2c9a0', { emissive: '#f2c9a0', emissiveIntensity: 0.1 });
  const s = Math.sin(ph * Math.PI * 2);
  const torso = cap(0.5, 1.5, suit); torso.rotation.z = Math.PI / 2 - 0.25; g.add(torso);
  const tank = cap(0.3, 1.1, M('#8aa0b8', { metalness: 0.6, roughness: 0.3 })); tank.rotation.z = Math.PI / 2 - 0.25; tank.position.set(-0.1, 0.55, -0.5); g.add(tank);
  const head = new THREE.Group(); head.position.set(1.05, 0.35, 0); g.add(head);
  head.add(ball(0, 0, 0, 0.62, 0.62, 0.6, skin));
  const hel = new THREE.Mesh(new THREE.SphereGeometry(0.78, 28, 18), M('#bfe8ff', { transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.2 })); head.add(hel);
  for (const sd of [-1, 1]) { const e = new THREE.Group(); e.position.set(0.28, 0.06, sd * 0.28); e.add(ball(0, 0, 0, 0.16, 0.19, 0.08, M('#fff'))); e.add(ball(0.05, 0, 0.01, 0.09, 0.11, 0.06, M('#241408'))); head.add(e); }
  const sm = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 6, 12, Math.PI * 0.8), M('#c04050')); sm.position.set(0.52, -0.16, 0); sm.rotation.set(0, Math.PI / 2, Math.PI * 1.1); head.add(sm);
  const arm = (z, a) => { const gr = new THREE.Group(); gr.position.set(0.5, 0.3, z); gr.rotation.z = a; const m = cap(0.17, 0.9, suit); m.position.x = 0.4; m.rotation.z = Math.PI / 2; gr.add(m); gr.add(ball(0.9, 0, 0, 0.18, 0.18, 0.18, skin)); g.add(gr); return gr; };
  arm(0.45, -0.6 + s * 0.25); arm(-0.45, -0.3 - s * 0.25);
  const leg = (z, a) => { const gr = new THREE.Group(); gr.position.set(-0.75, -0.1, z); gr.rotation.z = Math.PI + a; const m = cap(0.2, 1.0, suit); m.position.x = 0.5; m.rotation.z = Math.PI / 2; gr.add(m); const f = ball(1.15, 0, 0, 0.5, 0.06, 0.28, M('#2a3a5a')); gr.add(f); g.add(gr); };
  leg(0.22, 0.35 * s); leg(-0.22, -0.35 * s);
  if (has) g.add(ball(1.5, -0.55, 0.3, 0.32, 0.32, 0.32, M('#ffffff', { roughness: 0.15, emissive: '#ffffff', emissiveIntensity: 0.25 })));
  g.rotation.y = -0.35 * dir; g.scale.x = dir; if (dir < 0) g.children.forEach((c) => c); 
  return g;
}

export function diverSprite(k, ph, has, dir) {
  const col = k % 2 ? '#e86a2a' : '#f0a020'; const f = Math.floor(((ph % 1) + 1) % 1 * 8);
  const key = `d${k % 2}${f}${has ? 1 : 0}${dir < 0 ? 'L' : 'R'}`;
  let c = cache.get(key); if (!c) { c = snap(diver(col, f / 8, has, dir < 0 ? -1 : 1)); cache.set(key, c); } return c;
}

function clam(i, open) {
  const g = new THREE.Group(); const col = ['#b87ad8', '#d86a9a', '#8a6ad8', '#6a8ad8'][i % 4]; const m = M(col, { roughness: 0.35 }); const inn = M('#ffd8ec', { roughness: 0.25 });
  const half = (up) => { const sh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), m); sh.scale.set(1.5, 0.8, 1.1); const gr = new THREE.Group(); gr.add(sh); for (let k = -3; k <= 3; k++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 6, 24, Math.PI), M(col, { roughness: 0.3 })); rib.rotation.y = k * 0.28; rib.scale.set(1.5, 0.82, 1.1); gr.add(rib); } if (up) { gr.rotation.x = open ? -0.95 : -0.1; gr.position.set(0, 0.05, -0.9); gr.children.forEach((c) => (c.position.z = 0.9)); } else { gr.rotation.x = Math.PI; gr.position.y = 0.05; } return gr; };
  g.add(half(false)); g.add(half(true));
  const base = ball(0, 0.02, 0, 1.4, 0.18, 1.0, inn); g.add(base);
  if (open) g.add(ball(0, 0.35, 0, 0.45, 0.45, 0.45, M('#ffffff', { roughness: 0.1, emissive: '#fff', emissiveIntensity: 0.35 })));
  g.rotation.x = 0.55; g.position.y = -0.4;
  return g;
}
export function clamSprite(i, open) { const key = `c${i % 4}${open ? 1 : 0}`; let c = cache.get(key); if (!c) { c = snap(clam(i, open)); cache.set(key, c); } return c; }
