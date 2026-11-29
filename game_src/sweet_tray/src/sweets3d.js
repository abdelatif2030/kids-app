// Twelve real 3D kawaii sweets, lit and rendered once into the same 160px sprites the game already uses.
import * as THREE from 'three';
const RS = 320;
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.32, metalness: 0.02, ...o });
const sph = new THREE.SphereGeometry(1, 36, 24);
const ball = (x, y, z, sx, sy, sz, m) => { const o = new THREE.Mesh(sph, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 36) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); return o; };
function face(x, y, z, s0, tilt = 0) {
  const s = s0 * 1.35;
  const f = new THREE.Group(); f.position.set(x, y, z); f.rotation.x = tilt;
  const dk = new THREE.MeshBasicMaterial({ color: '#3a2030' }), wh = new THREE.MeshBasicMaterial({ color: '#fff' }), pk = new THREE.MeshBasicMaterial({ color: '#ff8aa8', transparent: true, opacity: 0.7 });
  for (const d of [-1, 1]) { f.add(ball(d * s * 0.32, 0, 0, s * 0.1, s * 0.14, s * 0.05, dk)); f.add(ball(d * s * 0.32 - s * 0.03, s * 0.05, s * 0.05, s * 0.035, s * 0.04, s * 0.02, wh)); f.add(ball(d * s * 0.58, -s * 0.14, 0, s * 0.15, s * 0.09, s * 0.03, pk)); }
  const mo = new THREE.Mesh(new THREE.TorusGeometry(s * 0.14, s * 0.028, 8, 16, Math.PI), dk); mo.position.set(0, -s * 0.06, 0); mo.rotation.z = Math.PI; f.add(mo);
  return f;
}
function heartShape() { const s = new THREE.Shape(); s.moveTo(0, -0.85); s.bezierCurveTo(-1.3, 0.1, -0.9, 0.95, 0, 0.45); s.bezierCurveTo(0.9, 0.95, 1.3, 0.1, 0, -0.85); return s; }
const BUILD = [
  () => { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.36, 24, 48), M('#e8b070', { roughness: 0.6 })); g.add(t); const ic = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.38, 24, 48, Math.PI * 2), M('#ff7ab0', { roughness: 0.25 })); ic.scale.set(1.0, 1.0, 0.7); ic.position.z = 0.12; g.add(ic); const cols = ['#fff', '#6ad0ff', '#ffe84a', '#7ae88a', '#c89aff']; for (let i = 0; i < 16; i++) { const a = i * 2.4; const r = 0.62 + Math.cos(i * 1.7) * 0.2; const sp = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.1, 4, 6), M(cols[i % 5])); sp.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.42); sp.rotation.z = a * 3; g.add(sp); } g.add(face(0, -0.62, 0.52, 0.5)); g.rotation.x = -0.35; return g; },
  () => { const g = new THREE.Group(); g.add(cyl(0.78, 0.55, 0.8, M('#ff9ac8', { roughness: 0.7 }), 0, -0.55)); for (let i = 0; i < 8; i++) { const st = cyl(0.04, 0.04, 0.78, M('#fff'), 0, -0.55); const a = i / 8 * Math.PI * 2; st.position.set(Math.sin(a) * 0.67, -0.55, Math.cos(a) * 0.67); st.rotation.z = 0.0; g.add(st); } g.add(ball(0, 0.05, 0, 0.88, 0.5, 0.88, M('#fff0f4'))); g.add(ball(0, 0.4, 0, 0.64, 0.4, 0.64, M('#ffe0ec'))); g.add(ball(0, 0.72, 0, 0.38, 0.3, 0.38, M('#fff0f4'))); g.add(ball(0, 1.0, 0, 0.17, 0.17, 0.17, M('#e8283a'))); g.add(face(0, -0.42, 0.7, 0.55)); g.position.y = -0.1; return g; },
  () => { const g = new THREE.Group(); g.add(ball(0, 0.38, 0, 1.0, 0.42, 1.0, M('#ffa0c8'))); g.add(ball(0, -0.38, 0, 1.0, 0.42, 1.0, M('#ffa0c8'))); g.add(cyl(0.9, 0.9, 0.3, M('#fff6e0', { roughness: 0.8 }))); g.add(face(0, 0.4, 0.88, 0.6, -0.25)); g.rotation.x = 0.25; return g; },
  () => { const g = new THREE.Group(); g.add(cyl(1.0, 1.0, 0.36, M('#d8963a', { roughness: 0.8 }), 0, 0, 0, 48)); const top = ball(0, 0.15, 0, 1.0, 0.2, 1.0, M('#e0a048', { roughness: 0.8 })); g.add(top); for (const [x, z] of [[-0.5, -0.3], [0.5, -0.4], [0.3, 0.6], [-0.7, 0.3], [0.7, 0.2], [0, -0.7]]) g.add(ball(x, 0.3, z, 0.15, 0.07, 0.15, M('#4a2a18'))); g.add(face(0, 0.35, 0.3, 0.55)); g.rotation.x = 1.0; g.position.y = -0.1; return g; },
  () => { const g = new THREE.Group(); const w = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.5, 1.3), M('#ffe2a8', { roughness: 0.7 })); w.position.y = -0.55; g.add(w); const c1 = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.2, 1.34), M('#ff9ac0')); c1.position.y = -0.2; g.add(c1); const w2 = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.45, 1.3), M('#ffe2a8', { roughness: 0.7 })); w2.position.y = 0.12; g.add(w2); const c2 = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.22, 1.36), M('#fff6fa')); c2.position.y = 0.45; g.add(c2); g.add(ball(0.2, 0.82, 0, 0.3, 0.3, 0.3, M('#e8283a'))); g.add(face(0, -0.2, 0.7, 0.8)); g.position.y = -0.05; return g; },
  () => { const g = new THREE.Group(); g.add(ball(0, 0, 0, 0.78, 0.6, 0.6, M('#ff5a8a'))); for (const sd of [-1, 1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.7, 16), M('#ffd0e0')); c.rotation.z = -sd * Math.PI / 2; c.position.x = sd * 1.05; g.add(c); const t = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.35, 16), M('#ff5a8a')); t.rotation.z = -sd * Math.PI / 2; t.position.x = sd * 1.42; g.add(t); } g.add(face(0, 0, 0.55, 0.55)); g.scale.setScalar(0.85); return g; },
  () => { const g = new THREE.Group(); g.add(cyl(0.05, 0.05, 1.4, M('#f0e8d8'), 0, -0.9, 0, 10)); const d = cyl(0.82, 0.82, 0.3, M('#ff6a8a'), 0, 0.3, 0, 48); d.rotation.x = Math.PI / 2; g.add(d); for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.2 + i * 0.17, 0.045, 8, 36), M(i % 2 ? '#fff' : '#ffe84a')); r.position.set(0, 0.3, 0.16); g.add(r); } g.add(face(0, 0.3, 0.2, 0.0001)); const fc = face(0, 0.1, 0.2, 0.0); void fc; g.position.y = 0.1; return g; },
  () => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.4, 24), M('#e8b070', { roughness: 0.8 })); c.rotation.z = Math.PI; c.position.y = -0.85; g.add(c); g.add(ball(0, 0.0, 0, 0.7, 0.62, 0.7, M('#ffd0e0'))); g.add(ball(0, 0.5, 0, 0.55, 0.5, 0.55, M('#fff0b8'))); g.add(ball(0, 0.95, 0, 0.1, 0.1, 0.1, M('#e8283a'))); g.add(face(0, 0.05, 0.62, 0.55)); g.scale.setScalar(0.85); g.position.y = 0.15; return g; },
  () => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.7, 0.4), M('#7a4428', { roughness: 0.5 })); g.add(b); for (const [x, y] of [[-0.3, 0.42], [0.3, 0.42], [-0.3, -0.4], [0.3, -0.4]]) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.7, 0.1), M('#8a5230')); s.position.set(x, y, 0.22); g.add(s); } g.add(face(0, 0, 0.3, 0.5)); g.rotation.z = -0.12; return g; },
  () => { const g = new THREE.Group(); const b = ball(0, -0.05, 0, 0.82, 0.92, 0.82, M('#ff3a4a')); b.geometry = sph; g.add(b); for (let i = 0; i < 10; i++) { const a = i * 2.1; g.add(ball(Math.sin(a) * 0.7, Math.cos(i * 1.3) * 0.5 - 0.1, Math.cos(a) * 0.7, 0.035, 0.05, 0.02, M('#ffe88a'))); } for (let i = 0; i < 5; i++) { const l = ball(Math.cos(i / 5 * 6.28) * 0.35, 0.88, Math.sin(i / 5 * 6.28) * 0.35, 0.28, 0.07, 0.14, M('#3ac860')); l.rotation.y = -i / 5 * 6.28; g.add(l); } g.add(face(0, -0.05, 0.7, 0.55)); return g; },
  () => { const g = new THREE.Group(); const b = cyl(0.62, 0.9, 0.9, M('#f0a030'), 0, -0.2); g.add(b); g.add(cyl(0.64, 0.62, 0.12, M('#7a3a18'), 0, 0.3)); g.add(ball(0, 0.4, 0, 0.64, 0.18, 0.64, M('#8a4a20'))); g.add(ball(0, 0.78, 0, 0.14, 0.14, 0.14, M('#e8283a'))); g.add(cyl(0.9, 0.9, 0.1, M('#fff6e0'), 0, -0.68)); g.add(face(0, -0.2, 0.74, 0.55)); g.position.y = 0.05; return g; },
  () => { const g = new THREE.Group(); const geo = new THREE.ExtrudeGeometry(heartShape(), { depth: 0.5, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.2, bevelSegments: 8, curveSegments: 32 }); const h = new THREE.Mesh(geo, M('#ff4a7a')); h.position.z = -0.25; g.add(h); g.add(face(0, 0.1, 0.52, 0.6)); g.scale.setScalar(0.85); g.position.y = 0.05; return g; },
];
let R = null;
function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = cv.height = RS;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.setSize(RS, RS, false);
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xfff4f8, 0xe8a8c8, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffc0e0, 1.0); rim.position.set(4, 1, -3); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-1.45, 1.45, 1.45, -1.45, 0.1, 30); cam.position.set(0, 1.6, 7); cam.lookAt(0, 0, 0);
  R = { cv, r, scene, cam }; return R;
}
export function sweet3d(k, SP) {
  const { cv, r, scene, cam } = ensure(); const m = BUILD[k](); scene.add(m); r.render(scene, cam); scene.remove(m);
  const raw = document.createElement('canvas'); raw.width = raw.height = SP; const g = raw.getContext('2d'); g.drawImage(cv, 0, 0, SP, SP); return raw;
}
