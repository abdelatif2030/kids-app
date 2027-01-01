// A tiny mesh kit: many coloured shapes are pushed into one buffer, so a whole stretch of street (hundreds of windows,
// flowers and stones) is ONE draw call. Every vertex keeps its colour and a «sway» weight the wind shader moves.
import * as THREE from 'three';

const base = new Map();
/** the shared unit shapes, without an index */
function shape(key, make) {
  let g = base.get(key);
  if (!g) {
    const src = make();
    g = src.index ? src.toNonIndexed() : src;
    base.set(key, { p: g.attributes.position.array, n: g.attributes.normal.array });
    g = base.get(key);
  }
  return g;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _n = new THREE.Matrix3();
const _v = new THREE.Vector3();
const _c = new THREE.Color();

export class Kit {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.sway = [];
    this.root = null; // an extra transform for everything added (a whole prop moved and turned)
  }

  /** place the next shapes inside a frame at (x,y,z), turned ry, scaled k */
  at(x, y, z, ry = 0, k = 1) {
    this.root = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(k, k, k));
    return this;
  }

  reset() { this.root = null; return this; }

  _push(g, color, x, y, z, sx, sy, sz, rx, ry, rz, sway) {
    _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(sx, sy, sz));
    if (this.root) _m.premultiply(this.root);
    _n.getNormalMatrix(_m);
    _c.set(color);
    const { p, n } = g;
    for (let i = 0; i < p.length; i += 3) {
      _v.set(p[i], p[i + 1], p[i + 2]).applyMatrix4(_m);
      this.pos.push(_v.x, _v.y, _v.z);
      _v.set(n[i], n[i + 1], n[i + 2]).applyMatrix3(_n).normalize();
      this.nor.push(_v.x, _v.y, _v.z);
      this.col.push(_c.r, _c.g, _c.b);
      this.sway.push(typeof sway === 'function' ? sway(p[i + 1]) : sway);
    }
    return this;
  }

  box(color, w, h, d, x, y, z, { rx = 0, ry = 0, rz = 0, sway = 0 } = {}) {
    return this._push(shape('box', () => new THREE.BoxGeometry(1, 1, 1)), color, x, y, z, w, h, d, rx, ry, rz, sway);
  }

  /** a box with rounded edges (for cars, bags, soft things) */
  soft(color, w, h, d, x, y, z, { r = 0.25, rx = 0, ry = 0, rz = 0, sway = 0 } = {}) {
    const key = `soft:${w}:${h}:${d}:${r}`;
    return this._push(shape(key, () => roundedBox(w, h, d, r)), color, x, y, z, 1, 1, 1, rx, ry, rz, sway);
  }

  cyl(color, rTop, rBot, h, x, y, z, { seg = 10, rx = 0, ry = 0, rz = 0, sway = 0, open = false } = {}) {
    const k = rBot ? rTop / rBot : 1;
    const g = shape(`cyl:${k.toFixed(3)}:${seg}:${open}`, () => new THREE.CylinderGeometry(k, 1, 1, seg, 1, open));
    const r = rBot || rTop;
    return this._push(g, color, x, y, z, r, h, r, rx, ry, rz, sway);
  }

  cone(color, r, h, x, y, z, { seg = 10, rx = 0, ry = 0, rz = 0, sway = 0 } = {}) {
    return this._push(shape(`cone:${seg}`, () => new THREE.ConeGeometry(1, 1, seg)), color, x, y, z, r, h, r, rx, ry, rz, sway);
  }

  ball(color, r, x, y, z, { sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, sway = 0, seg = 12 } = {}) {
    return this._push(shape(`ball:${seg}`, () => new THREE.SphereGeometry(1, seg, Math.max(6, seg - 4))), color, x, y, z, r * sx, r * sy, r * sz, rx, ry, rz, sway);
  }

  rock(color, r, x, y, z, { sx = 1, sy = 0.7, sz = 1, ry = 0 } = {}) {
    return this._push(shape('rock', () => { const g = new THREE.DodecahedronGeometry(1); g.computeVertexNormals(); return g; }), color, x, y, z, r * sx, r * sy, r * sz, 0, ry, 0, 0);
  }

  dome(color, r, x, y, z, { sy = 1, seg = 12 } = {}) {
    return this._push(shape(`dome:${seg}`, () => new THREE.SphereGeometry(1, seg, 6, 0, Math.PI * 2, 0, Math.PI / 2)), color, x, y, z, r, r * sy, r, 0, 0, 0, 0);
  }

  torus(color, R, tube, x, y, z, { rx = 0, ry = 0, rz = 0, arc = Math.PI * 2 } = {}) {
    const g = shape(`torus:${(tube / R).toFixed(3)}:${arc.toFixed(2)}`, () => new THREE.TorusGeometry(1, tube / R, 6, 18, arc));
    return this._push(g, color, x, y, z, R, R, R, rx, ry, rz, 0);
  }

  /** a flat triangle (sails, flags, leaves) seen from both sides */
  tri(color, a, b, c, sway = 0) {
    const pts = [a, b, c].map((q) => { _v.set(q[0], q[1], q[2]); if (this.root) _v.applyMatrix4(this.root); return [_v.x, _v.y, _v.z, q[3] ?? sway]; });
    const u = new THREE.Vector3(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1], pts[1][2] - pts[0][2]);
    const v = new THREE.Vector3(pts[2][0] - pts[0][0], pts[2][1] - pts[0][1], pts[2][2] - pts[0][2]);
    const n = u.cross(v).normalize();
    _c.set(color);
    for (const order of [[0, 1, 2], [0, 2, 1]]) {
      const sgn = order[1] === 1 ? 1 : -1;
      for (const i of order) {
        this.pos.push(pts[i][0], pts[i][1], pts[i][2]);
        this.nor.push(n.x * sgn, Math.abs(n.y) + 0.001, n.z * sgn);
        this.col.push(_c.r, _c.g, _c.b);
        this.sway.push(pts[i][3]);
      }
    }
    return this;
  }

  get empty() { return this.pos.length === 0; }

  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('sway', new THREE.Float32BufferAttribute(this.sway, 1));
    g.computeBoundingSphere();
    return g;
  }

  mesh(material, shadows = true) {
    const m = new THREE.Mesh(this.geometry(), material);
    m.castShadow = shadows;
    m.receiveShadow = shadows;
    return m;
  }
}

/** A box with soft edges: a box whose vertices are pulled towards an inner box plus a radius. */
export function roundedBox(w, h, d, r, seg = 3) {
  const radius = Math.min(r, w / 2, h / 2, d / 2);
  const N = seg * 2 + 1; // the middle cell is the flat face, `seg` cells on each side make the round edge
  const g = new THREE.BoxGeometry(w, h, d, N, N, N);
  const p = g.attributes.position;
  const n = g.attributes.normal;
  const ix = w / 2 - radius;
  const iy = h / 2 - radius;
  const iz = d / 2 - radius;
  const v = new THREE.Vector3();
  const c = new THREE.Vector3();
  // pull the evenly spaced grid lines out to the edges, where the curve needs them
  const flat = (a, half, inner) => {
    const k = Math.round((a / half * 0.5 + 0.5) * N);
    return k <= seg ? -half + (k / seg) * radius : inner + ((k - seg - 1) / seg) * radius;
  };
  for (let i = 0; i < p.count; i++) {
    v.set(flat(p.getX(i), w / 2, ix), flat(p.getY(i), h / 2, iy), flat(p.getZ(i), d / 2, iz));
    c.set(Math.max(-ix, Math.min(ix, v.x)), Math.max(-iy, Math.min(iy, v.y)), Math.max(-iz, Math.min(iz, v.z)));
    v.sub(c);
    if (v.lengthSq() > 1e-9) v.normalize(); else v.set(n.getX(i), n.getY(i), n.getZ(i));
    p.setXYZ(i, c.x + v.x * radius, c.y + v.y * radius, c.z + v.z * radius);
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g.toNonIndexed();
}

export const windUniform = { value: 0 };
/** Makes a material's «sway» vertices move in the breeze. */
export function windy(material, strength = 1) {
  material.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = windUniform;
    sh.vertexShader = `attribute float sway;\nuniform float uWind;\n${sh.vertexShader}`.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>\n  transformed.x += sway * ${strength.toFixed(2)} * (sin(uWind * 1.7 + position.z * 0.31 + position.x * 0.17) * 0.22 + sin(uWind * 3.9 + position.z) * 0.05);\n  transformed.z += sway * ${strength.toFixed(2)} * sin(uWind * 1.3 + position.x * 0.4) * 0.1;`,
    );
  };
  return material;
}
