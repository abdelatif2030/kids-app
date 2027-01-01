// The juice: shockwave rings, flying bits when a fish pops, little health bars, a bright flash on a hit, and floating
// numbers. All pooled, so a busy wave costs the same as a quiet one.
import * as THREE from 'three';
import { h } from './ui.js';

// A hit brightens the model's own colours, so the fish stays a fish (a flat white shape looked like a broken picture).
const FLASHES = new WeakMap();
function flashOf(m) {
  let f = FLASHES.get(m);
  if (!f) {
    f = m.clone();
    if (f.emissive) { f.emissive.set(0x6a6a6a); } else if (f.color) f.color.lerp(new THREE.Color(0xffffff), 0.4);
    FLASHES.set(m, f);
  }
  return f;
}

/** A hit blinks bright, but never more than a few times a second, so a fish under a stream of bubbles stays visible. */
export function blink(root, hit, time) {
  const u = root.userData;
  if (hit && time > (u.next ?? 0)) { u.until = time + 0.07; u.next = time + 0.4; }
  setFlash(root, time < (u.until ?? 0));
}

/** Brightens a model for a moment (and back). */
export function setFlash(root, on) {
  if (!!root.userData.flashing === on) return;
  root.userData.flashing = on;
  root.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.material.transparent) return;
    if (on) { o.userData.mat = o.material; o.material = Array.isArray(o.material) ? o.material.map(flashOf) : flashOf(o.material); } else if (o.userData.mat) o.material = o.userData.mat;
  });
}

export class Fx {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);
    const ringGeo = new THREE.RingGeometry(0.82, 1, 40);
    this.rings = Array.from({ length: 14 }, () => {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      m.rotation.x = -Math.PI / 2;
      m.visible = false;
      this.group.add(m);
      return { m, t: 0, life: 1, size: 1 };
    });
    this.ri = 0;
    const N = 180;
    this.bits = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.22), new THREE.MeshBasicMaterial(), N);
    this.bits.frustumCulled = false;
    this.group.add(this.bits);
    this.bit = Array.from({ length: N }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), s: 1 }));
    this.bi = 0;
    this._o = new THREE.Object3D();
    this._c = new THREE.Color();
    this._o.scale.setScalar(0);
    this._o.updateMatrix();
    for (let i = 0; i < N; i++) { this.bits.setMatrixAt(i, this._o.matrix); this.bits.setColorAt(i, this._c.set(0xffffff)); }
    const plane = new THREE.PlaneGeometry(1, 1);
    plane.translate(0.5, 0, 0);
    const bar = (color, order) => {
      const im = new THREE.InstancedMesh(plane, new THREE.MeshBasicMaterial({ color, depthTest: false, transparent: true }), 40);
      im.frustumCulled = false;
      im.renderOrder = order;
      im.count = 0;
      this.group.add(im);
      return im;
    };
    this.barBack = bar(0x14203a, 8);
    this.barFill = bar(0x5aff6a, 9);
  }

  ring(x, z, color, size = 2, life = 0.45, y = 0.4) {
    const r = this.rings[this.ri++ % this.rings.length];
    r.t = 0;
    r.life = life;
    r.size = size;
    r.m.position.set(x, y, z);
    r.m.material.color.set(color);
    r.m.visible = true;
  }

  burst(x, z, color, n = 12, power = 5, y = 1) {
    for (let i = 0; i < n; i++) {
      const k = this.bi++ % this.bit.length;
      const b = this.bit[k];
      const a = Math.random() * Math.PI * 2;
      const s = power * (0.4 + Math.random() * 0.8);
      b.life = 0.5 + Math.random() * 0.35;
      b.p.set(x, y, z);
      b.v.set(Math.cos(a) * s, 2 + Math.random() * power, Math.sin(a) * s);
      b.s = 0.7 + Math.random() * 0.9;
      this.bits.setColorAt(k, this._c.set(Array.isArray(color) ? color[i % color.length] : color));
    }
    this.bits.instanceColor.needsUpdate = true;
  }

  update(dt) {
    for (const r of this.rings) {
      if (!r.m.visible) continue;
      r.t += dt;
      const f = r.t / r.life;
      if (f >= 1) { r.m.visible = false; continue; }
      r.m.scale.setScalar(0.2 + r.size * (1 - (1 - f) * (1 - f)));
      r.m.material.opacity = (1 - f) * 0.9;
    }
    const o = this._o;
    this.bit.forEach((b, k) => {
      if (b.life <= 0) return;
      b.life -= dt;
      b.v.y -= 16 * dt;
      b.p.addScaledVector(b.v, dt);
      if (b.p.y < 0.15) { b.p.y = 0.15; b.v.multiplyScalar(0.5); b.v.y = 0; }
      o.position.copy(b.p);
      o.rotation.set(b.life * 11, b.life * 7, 0);
      o.scale.setScalar(b.life > 0 ? b.s * Math.min(1, b.life * 4) : 0);
      o.updateMatrix();
      this.bits.setMatrixAt(k, o.matrix);
    });
    this.bits.instanceMatrix.needsUpdate = true;
  }

  /** Health bars over the sturdy swimmers that have been hit. */
  bars(enemies, camera) {
    const o = this._o;
    let n = 0;
    for (const e of enemies) {
      if (n >= 40 || e.max < 6 || (e.hp >= e.max && !(e.shield > 0))) continue;
      o.quaternion.copy(camera.quaternion);
      o.position.set(e.x - 0.75, 2.5, e.z - 0.3);
      o.scale.set(1.5, 0.24, 1);
      o.updateMatrix();
      this.barBack.setMatrixAt(n, o.matrix);
      o.scale.set(1.5 * Math.max(0, e.hp / e.max), 0.17, 1);
      o.updateMatrix();
      this.barFill.setMatrixAt(n, o.matrix);
      n++;
    }
    o.quaternion.identity();
    this.barBack.count = this.barFill.count = n;
    this.barBack.instanceMatrix.needsUpdate = this.barFill.instanceMatrix.needsUpdate = true;
  }

  clear() {
    for (const r of this.rings) r.m.visible = false;
    for (const b of this.bit) b.life = b.life > 0 ? 0.001 : 0;
    this.barBack.count = this.barFill.count = 0;
  }
}

/** Floating numbers and words over the sea (DOM, reused). */
export class Pops {
  constructor(n = 26) {
    this.el = h('div', { class: 'od-pops' });
    this.tags = Array.from({ length: n }, () => { const t = h('div', { class: 'od-pop' }); this.el.append(t); return t; });
    this.i = 0;
  }
  show(camera, cw, ch, x, z, text, cls = '') {
    const v = new THREE.Vector3(x, 1.8, z).project(camera);
    const t = this.tags[this.i++ % this.tags.length];
    t.className = 'od-pop';
    t.textContent = text;
    t.style.left = `${(v.x * 0.5 + 0.5) * cw + (Math.random() - 0.5) * 18}px`;
    t.style.top = `${(-v.y * 0.5 + 0.5) * ch}px`;
    void t.offsetWidth; // restart the animation
    t.className = `od-pop go ${cls}`;
  }
}
