// Small shape helpers shared by the models and the station scenery: cached materials, meshes, canvas textures and
// the merging of many coloured pieces into one geometry.
import * as THREE from 'three';

export { THREE };

const mats = new Map();
export function mat(color, o = {}) {
  const k = `${color}|${o.rough ?? 0.6}|${o.metal ?? 0}|${o.glow ?? 0}|${o.opacity ?? 1}|${o.side ?? 0}|${o.flat ? 1 : 0}`;
  let m = mats.get(k);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.6, metalness: o.metal ?? 0, flatShading: !!o.flat });
    if (o.glow) { m.emissive = new THREE.Color(o.glowColor ?? color); m.emissiveIntensity = o.glow; }
    if (o.opacity !== undefined && o.opacity < 1) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = false; }
    if (o.side) m.side = o.side;
    mats.set(k, m);
  }
  return m;
}
export const glow = (color, power = 1.4) => mat(color, { glow: power, rough: 0.4 });
export const flatMat = (color, opacity = 1) => {
  const k = `b${color}|${opacity}`;
  let m = mats.get(k);
  if (!m) { m = new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity >= 1 }); mats.set(k, m); }
  return m;
};

const geos = new Map();
const geo = (k, make) => { let g = geos.get(k); if (!g) geos.set(k, (g = make())); return g; };

function mesh(g, m, x, y, z, parent) {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = !m.transparent;
  o.receiveShadow = true;
  if (parent) parent.add(o);
  return o;
}
export const box = (p, w, h, d, m, x = 0, y = 0, z = 0) => mesh(geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d)), m, x, y, z, p);
/** A box with rounded upright edges and a soft top bevel. */
export function rbox(p, w, h, d, m, x = 0, y = 0, z = 0, r = 0.12) {
  const g = geo(`r${w},${h},${d},${r}`, () => {
    const s = new THREE.Shape();
    const a = w / 2 - r;
    const b = d / 2 - r;
    s.absarc(a, b, r, 0, Math.PI / 2);
    s.absarc(-a, b, r, Math.PI / 2, Math.PI);
    s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5);
    s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2);
    const bev = Math.min(0.05, h / 3);
    const e = new THREE.ExtrudeGeometry(s, { depth: h - bev * 2, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: 2, curveSegments: 5 });
    e.rotateX(-Math.PI / 2);
    e.translate(0, -(h - bev * 2) / 2, 0);
    return e;
  });
  return mesh(g, m, x, y, z, p);
}
export const cyl = (p, rt, rb, h, m, x = 0, y = 0, z = 0, seg = 16) => mesh(geo(`c${rt},${rb},${h},${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg)), m, x, y, z, p);
export function ball(p, r, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 16) {
  const o = mesh(geo(`s${r},${seg}`, () => new THREE.SphereGeometry(r, seg, Math.max(8, seg - 4))), m, x, y, z, p);
  o.scale.set(sx, sy, sz);
  return o;
}
export const cone = (p, r, h, m, x = 0, y = 0, z = 0, seg = 12) => mesh(geo(`k${r},${h},${seg}`, () => new THREE.ConeGeometry(r, h, seg)), m, x, y, z, p);
export const torus = (p, r, t, m, x = 0, y = 0, z = 0, arc = Math.PI * 2, seg = 24) => mesh(geo(`t${r},${t},${arc},${seg}`, () => new THREE.TorusGeometry(r, t, 8, seg, arc)), m, x, y, z, p);
export const dodeca = (p, r, m, x = 0, y = 0, z = 0, det = 0) => mesh(geo(`d${r},${det}`, () => new THREE.DodecahedronGeometry(r, det)), m, x, y, z, p);
/** A turned shape from a [radius, height] profile: limbs, jugs, bodies. */
export const lathe = (p, prof, m, x = 0, y = 0, z = 0, seg = 16) => mesh(geo(`l${prof.join(';')},${seg}`, () => new THREE.LatheGeometry(prof.map(([r, h]) => new THREE.Vector2(r, h)), seg)), m, x, y, z, p);
/** A soft tapered limb hanging down from y = 0, with rounded ends. */
export const limb = (p, r0, r1, len, m, x = 0, y = 0, z = 0) => lathe(p, [[0, -len - r1], [r1 * 0.75, -len - r1 * 0.65], [r1, -len], [(r0 + r1) / 2 * 1.06, -len / 2], [r0, 0], [r0 * 0.75, r0 * 0.65], [0, r0]], m, x, y, z, 12);

export function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}

/** Folds every mesh of `root` into one geometry painted per vertex (for things drawn many times with instancing). */
export function paintedGeometry(root) {
  root.updateMatrixWorld(true);
  const P = [];
  const N = [];
  const C = [];
  const I = [];
  const v = new THREE.Vector3();
  const nm = new THREE.Matrix3();
  let base = 0;
  root.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry;
    const pos = g.attributes.position;
    const nor = g.attributes.normal;
    const col = o.material.color;
    const lift = o.material.emissiveIntensity && o.material.emissive.getHex() ? 1 + o.material.emissiveIntensity * 0.4 : 1;
    nm.getNormalMatrix(o.matrixWorld);
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
      P.push(v.x, v.y, v.z);
      v.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize();
      N.push(v.x, v.y, v.z);
      C.push(col.r * lift, col.g * lift, col.b * lift);
    }
    const n = g.index ? g.index.count : pos.count;
    for (let i = 0; i < n; i++) I.push(base + (g.index ? g.index.getX(i) : i));
    base += pos.count;
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  out.setIndex(I);
  return out;
}
