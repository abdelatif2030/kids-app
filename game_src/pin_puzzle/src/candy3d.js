// Real 3D glossy candy balls with a little face, lit and rendered once per colour into the sprite the game already draws.
import * as THREE from 'three';
const RS = 256; let R = null;
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.18, metalness: 0.05, ...o });
const sph = new THREE.SphereGeometry(1, 40, 28);
const ball = (x, y, z, sx, sy, sz, m) => { const o = new THREE.Mesh(sph, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = cv.height = RS;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.setSize(RS, RS, false);
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xffffff, 0xd8a8c8, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(-3, 4, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd0e8, 1.0); rim.position.set(4, -1, -3); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-1.06, 1.06, 1.06, -1.06, 0.1, 30); cam.position.set(0, 0, 7);
  R = { cv, r, scene, cam }; return R;
}
export function candySprite(lt, dk, d) {
  const { cv, r, scene, cam } = ensure(); const g = new THREE.Group();
  g.add(ball(0, 0, 0, 1, 1, 1, M(dk)));
  g.add(ball(0, 0, 0, 0.9, 0.9, 0.9, M(lt, { emissive: lt, emissiveIntensity: 0.25 })));
  const dkm = new THREE.MeshBasicMaterial({ color: '#3a2030' }), wh = new THREE.MeshBasicMaterial({ color: '#fff' }), pk = new THREE.MeshBasicMaterial({ color: '#ff7a9a', transparent: true, opacity: 0.65 });
  for (const s of [-1, 1]) { g.add(ball(s * 0.3, 0.1, 0.9, 0.1, 0.14, 0.05, dkm)); g.add(ball(s * 0.3 - 0.03, 0.15, 0.95, 0.035, 0.04, 0.02, wh)); g.add(ball(s * 0.55, -0.1, 0.8, 0.14, 0.08, 0.04, pk)); }
  const mo = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 8, 16, Math.PI), dkm); mo.position.set(0, -0.12, 0.92); mo.rotation.z = Math.PI; g.add(mo);
  g.add(ball(-0.42, 0.55, 0.6, 0.2, 0.1, 0.08, new THREE.MeshBasicMaterial({ color: '#fff' })));
  scene.add(g); r.render(scene, cam); scene.remove(g);
  const c = document.createElement('canvas'); c.width = c.height = d; c.getContext('2d').drawImage(cv, 0, 0, d, d); return c;
}
