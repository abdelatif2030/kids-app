// Real 3D costume kids, lit and rendered into the same 200x270 sprite slot the old drawings used (ph 0/1 = run frames, 2 = jump).
import * as THREE from 'three';
const PAL = {
  ghost: [['#ffffff', '#d8d8ee'], ['#d8f0ff', '#a8c8e8'], ['#ffe0f0', '#e8b0d0']],
  pumpkin: [['#ff8a20', '#c85a10'], ['#ffa030', '#d86a18'], ['#f07018', '#b04a0c']],
  witch: [['#7a3ab8', '#4a2078'], ['#2a8a7a', '#1a5a50'], ['#c84a8a', '#8a2a5a']],
  robot: [['#b8c4d0', '#78889a'], ['#d8b078', '#a8784a'], ['#6aa8e0', '#3a78b0']],
  cat: [['#3a3048', '#241c30'], ['#f09a3a', '#c8681a'], ['#b8b8c8', '#8a8a9c']],
  mummy: [['#f4ecd0', '#c8bc98'], ['#e8e0f0', '#b8b0c8'], ['#f0e4c0', '#c0b088']],
  dino: [['#58c060', '#2a8a38'], ['#48b8d0', '#2a7a98'], ['#e86aa0', '#b03a70']],
  bat: [['#5a3a88', '#3a2060'], ['#3a3a58', '#22223a'], ['#8a3a78', '#5a2050']],
};
const SKIN = ['#f6cfae', '#d9a074', '#9a6a46'];
const PW = 200, PH = 270; let R = null; const cache = new Map();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.02, ...o });
const sph = new THREE.SphereGeometry(1, 28, 18);
const ball = (x, y, z, sx, sy, sz, m) => { const o = new THREE.Mesh(sph, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
const cap = (r, len, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 6, 12), m);
const cone = (x, y, z, r, h, m, rz = 0) => { const o = new THREE.Mesh(new THREE.ConeGeometry(r, h, 18), m); o.position.set(x, y, z); o.rotation.z = rz; return o; };
function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = PW; cv.height = PH;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.setSize(PW, PH, false);
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xffe8d0, 0x4a3a6a, 1.3));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.0); key.position.set(-2, 4, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xa89aff, 1.1); rim.position.set(3, 2, -3); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-2.5, 2.5, 6.55, -0.2, 0.1, 30); cam.position.set(0, 0, 10);
  R = { cv, r, scene, cam }; return R;
}
function kid(id, v, ph) {
  const [c1, c2] = PAL[id][v % 3]; const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const skin = M(SKIN[v % 3], { emissive: SKIN[v % 3], emissiveIntensity: 0.1 }); const m1 = M(c1, { roughness: 0.6 }); const m2 = M(c2, { roughness: 0.6 }); const dark = M('#2a1a3a', { roughness: 0.3 });
  const jump = ph === 2; const sw = jump ? 0 : ph === 0 ? 1 : -1; const bob = jump ? 0.15 : ph === 1 ? 0.12 : 0;
  body.position.y = bob;
  const legCol = id === 'ghost' ? '#5a4a6a' : id === 'robot' ? c2 : id === 'dino' ? c2 : '#3a2a4a';
  for (const sd of [-1, 1]) { const l = new THREE.Group(); l.position.set(sd * 0.35, 1.55, 0); l.rotation.z = jump ? (sd < 0 ? 0.9 : -0.3) : sw * sd * 0.55; const c = cap(0.22, 1.5, M(legCol)); c.position.y = -0.7; l.add(c); l.add(ball(0.12, -1.45, 0.12, 0.38, 0.22, 0.5, M('#3a2a2a'))); body.add(l); }
  const hasBody = id !== 'ghost' && id !== 'pumpkin';
  if (hasBody) { const t = cap(0.8, 2.0, id === 'robot' ? M(c1, { metalness: 0.6, roughness: 0.3 }) : m1); t.position.y = 2.5; t.scale.set(1, 1, 0.85); body.add(t); }
  for (const sd of [-1, 1]) { const a = new THREE.Group(); a.position.set(sd * 0.95, 3.1, 0); a.rotation.z = jump ? sd * -2.4 : sd * 0.3 - sw * sd * 0.6; const c = cap(0.2, 1.3, id === 'ghost' ? m1 : id === 'pumpkin' ? m2 : m1); c.position.y = -0.55; a.add(c); a.add(ball(0, -1.2, 0, 0.26, 0.26, 0.26, skin)); body.add(a); }
  const head = new THREE.Group(); head.position.set(0, 4.55, 0); body.add(head);
  head.add(ball(0, 0, 0, 1.15, 1.08, 1.08, skin));
  for (const sd of [-1, 1]) { const e = new THREE.Group(); e.position.set(sd * 0.42, 0.05, 0.98); e.add(ball(0, 0, 0, 0.2, 0.26, 0.1, M('#fff', { roughness: 0.2 }))); e.add(ball(0.03, -0.02, 0.06, 0.12, 0.16, 0.07, dark)); head.add(e); head.add(ball(sd * 0.7, -0.3, 0.85, 0.2, 0.12, 0.06, M('#ff8a8a', { transparent: true, opacity: 0.55 }))); }
  const sm = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 6, 14, Math.PI * 0.8), M('#c04050')); sm.position.set(0, -0.35, 1.04); sm.rotation.z = Math.PI * 1.1; head.add(sm);
  const hair = M(['#3a2616', '#1a1a1a', '#8a4a1a'][v % 3]);
  const hcap = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, 1.3), hair); hcap.scale.set(1.2, 1.12, 1.12); hcap.position.y = 0.08; head.add(hcap);
  if (id === 'ghost') { head.remove(hcap); const sh = new THREE.Mesh(new THREE.LatheGeometry([[0.1, 6.2], [1.5, 5.9], [1.8, 4.2], [2.0, 2.0], [2.35, 0.5], [2.2, 0.15], [1.2, 0.35], [0.4, 0.1], [0, 0.3]].map(([r, y]) => new THREE.Vector2(r, y)), 36), M(c1, { side: THREE.DoubleSide, roughness: 0.7 })); sh.scale.z = 0.8; sh.position.y = 0; g.add(sh); head.visible = false; for (const sd of [-1, 1]) g.add(ball(sd * 0.55, 4.7, 1.3, 0.28, 0.4, 0.2, dark)); g.add(ball(0, 3.7, 1.35, 0.25, 0.3, 0.2, dark)); if (v === 1) g.add(cone(0, 6.4, 0, 0.7, 0.7, M('#ffd24a', { metalness: 0.6 }))); }
  else if (id === 'pumpkin') { head.visible = false; const p = ball(0, 3.3, 0, 2.2, 1.9, 1.9, m1); body.add(p); for (let k = -2; k <= 2; k++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 24), m2); rib.scale.set(2.2 * Math.cos(k * 0.38), 1.9, 1.9 * Math.cos(k * 0.38)); rib.rotation.y = Math.PI / 2 + k * 0.38; rib.position.y = 3.3; body.add(rib); } const st = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.8, 8), M('#3a7a2a')); st.position.set(0, 5.35, 0); body.add(st); for (const sd of [-1, 1]) { const e = cone(sd * 0.7, 3.8, 1.8, 0.35, 0.6, M('#ffe27a', { emissive: '#ffb020', emissiveIntensity: 0.8 })); body.add(e); } const mo = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.12, 6, 16, Math.PI), M('#ffe27a', { emissive: '#ffb020', emissiveIntensity: 0.8 })); mo.position.set(0, 3.0, 1.85); mo.rotation.z = Math.PI; body.add(mo); }
  else if (id === 'witch') { const sk = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.2, 24), m2); sk.position.y = 1.9; body.add(sk); head.add(new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.12, 24), dark)); head.children[head.children.length - 1].position.y = 0.85; const hat = cone(0.1, 2.2, 0, 1.0, 2.2, M('#2a1a3a')); head.add(hat); const bd = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.04, 0.3, 24), M('#ffb020')); bd.position.y = 1.05; head.add(bd); }
  else if (id === 'robot') { head.remove(hcap); const bx = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.0, 2.0), M(c1, { metalness: 0.6, roughness: 0.3 })); head.add(bx); const sc = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.0, 0.1), M('#1a2a3a')); sc.position.set(0, 0.1, 1.02); head.add(sc); for (const sd of [-1, 1]) head.add(ball(sd * 0.5, 0.15, 1.1, 0.22, 0.22, 0.1, M('#7af0ff', { emissive: '#7af0ff', emissiveIntensity: 1 }))); const an = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 6), m2); an.position.y = 1.4; head.add(an); head.add(ball(0, 1.9, 0, 0.2, 0.2, 0.2, M('#ff4a4a', { emissive: '#ff4a4a', emissiveIntensity: 0.8 }))); head.children.slice(0, 1).forEach((c) => (c.visible = false)); }
  else if (id === 'cat') { head.add(cone(-0.75, 1.1, 0, 0.45, 0.9, m1, 0.3), cone(0.75, 1.1, 0, 0.45, 0.9, m1, -0.3)); const tail = cap(0.18, 2.2, m1); tail.position.set(-1.1, 2.0, -0.4); tail.rotation.z = 0.7; body.add(tail); for (const sd of [-1, 1]) for (const k of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9, 4), M('#fff')); w.position.set(sd * 0.9, -0.2 + k * 0.15, 0.9); w.rotation.z = Math.PI / 2 + k * 0.2; head.add(w); } }
  else if (id === 'mummy') { for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.12, 6, 24), M(k % 2 ? c1 : c2)); b.position.y = 1.7 + k * 0.45; b.rotation.x = Math.PI / 2 + (k % 2) * 0.15; b.scale.y = 0.85; body.add(b); } const hb = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.1, 6, 24), m1); hb.position.y = 0.55; hb.rotation.x = Math.PI / 2; head.add(hb); }
  else if (id === 'dino') { head.add(ball(0, 0.35, -0.1, 1.28, 1.0, 1.15, m1)); for (let k = 0; k < 4; k++) head.add(cone(0, 1.2 - k * 0.1, -0.5 - k * 0.3, 0.28, 0.6, m2, 0)); for (let k = 0; k < 4; k++) body.add(cone(0, 4.0 - k * 0.7, -0.9, 0.3, 0.6, m2, 0)); const tail = cap(0.3, 2.0, m1); tail.position.set(-1.1, 1.8, -0.3); tail.rotation.z = 0.9; body.add(tail); }
  else if (id === 'bat') { head.add(ball(0, 0.35, -0.1, 1.28, 1.0, 1.15, m1)); head.add(cone(-0.7, 1.35, 0, 0.35, 0.8, m1, 0.3), cone(0.7, 1.35, 0, 0.35, 0.8, m1, -0.3)); for (const sd of [-1, 1]) { const w = new THREE.Mesh(new THREE.ConeGeometry(1.6, 0.1, 3), m2); w.position.set(sd * 1.6, 3.3, -0.7); w.rotation.set(Math.PI / 2, 0, sd * 1.2 + (jump ? sd * 0.4 : 0)); w.scale.set(1, 1, 1.4); body.add(w); } }
  g.rotation.y = 0.5; g.rotation.x = 0.04;
  return g;
}
export function kid3dSprite(id, v, ph) {
  const key = `${id}|${v % 3}|${ph}`; let c = cache.get(key); if (c) return c;
  const { cv, r, scene, cam } = ensure(); const m = kid(id, v, ph); scene.add(m); r.render(scene, cam); scene.remove(m);
  c = document.createElement('canvas'); c.width = PW; c.height = PH; c.getContext('2d').drawImage(cv, 0, 0); cache.set(key, c); return c;
}
