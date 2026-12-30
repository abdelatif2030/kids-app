// gt_car.js: a low, wide, rounded sports car like the ones in the owner's reference films (our own shape, no real make).
// The body is lofted from rounded cross-sections, so paint and reflections flow over it like a real car, not a box.
// Same contract as real_car.js: { root, lean, wheels, pulseMats, spin(v, dt, steer), setBrake(on) }. Faces +z.
import * as THREE from 'three';

/** A smooth skin over cross-sections [z, halfWidth, bottomY, topY, squareness, tumblehome]. */
function loft(stations, ring = 28) {
  const pos = []; const idx = [];
  for (const [z, w, lo, hi, sq = 3, lean = 0.12] of stations) {
    const cy = (lo + hi) / 2; const ry = (hi - lo) / 2;
    for (let i = 0; i < ring; i++) {
      const a = (i / ring) * Math.PI * 2; const c = Math.cos(a); const s = Math.sin(a);
      const x = Math.sign(c) * Math.pow(Math.abs(c), 2 / sq) * w;
      const y = Math.sign(s) * Math.pow(Math.abs(s), 2 / sq) * ry;
      pos.push(x * (1 - lean * Math.max(0, y / (ry || 1))), cy + y, z);
    }
  }
  for (let k = 0; k < stations.length - 1; k++) {
    for (let i = 0; i < ring; i++) {
      const a = k * ring + i; const b = k * ring + ((i + 1) % ring); const c = a + ring; const d = b + ring;
      idx.push(a, b, c, b, d, c);
    }
  }
  const n = stations.length;
  for (const [k, flip] of [[0, true], [n - 1, false]]) { // close both ends
    const [z, , lo, hi] = stations[k];
    const centre = pos.length / 3; pos.push(0, (lo + hi) / 2, z);
    for (let i = 0; i < ring; i++) {
      const a = k * ring + i; const b = k * ring + ((i + 1) % ring);
      if (flip) idx.push(centre, b, a); else idx.push(centre, a, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

let shared = null;
function geometry() {
  if (shared) return shared;
  const body = loft([
    [-2.14, 0.80, 0.42, 0.80, 4], [-2.02, 0.98, 0.32, 0.90, 4.2], [-1.55, 1.06, 0.26, 0.93, 3.6], [-1.05, 1.05, 0.26, 0.88, 3.4],
    [-0.45, 0.94, 0.24, 0.80, 3.4], [0.35, 0.92, 0.24, 0.77, 3.4], [1.00, 1.00, 0.26, 0.76, 3.2], [1.45, 1.02, 0.26, 0.70, 3],
    [1.90, 0.94, 0.27, 0.58, 3], [2.17, 0.78, 0.30, 0.47, 3], [2.24, 0.55, 0.33, 0.42, 3],
  ]);
  const glass = loft([
    [-1.50, 0.62, 0.80, 0.93, 2.6, 0.18], [-1.02, 0.74, 0.78, 1.16, 2.8, 0.26], [-0.45, 0.78, 0.70, 1.27, 3, 0.28], [0.05, 0.77, 0.68, 1.25, 3, 0.28],
    [0.55, 0.76, 0.66, 1.06, 2.8, 0.24], [1.02, 0.70, 0.64, 0.78, 2.6, 0.18],
  ]);
  const roof = loft([
    [-1.00, 0.36, 1.08, 1.19, 3, 0.1], [-0.45, 0.55, 1.18, 1.29, 3.2, 0.1], [0.02, 0.53, 1.17, 1.275, 3.2, 0.1], [0.30, 0.38, 1.12, 1.19, 3, 0.1],
  ]);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const tyre = new THREE.CylinderGeometry(1, 1, 1, 28); tyre.rotateZ(Math.PI / 2);
  const side = new THREE.TorusGeometry(0.82, 0.2, 10, 28); side.rotateY(Math.PI / 2);
  const rim = new THREE.TorusGeometry(0.64, 0.07, 8, 28); rim.rotateY(Math.PI / 2);
  const spoke = new THREE.BoxGeometry(0.06, 1.24, 0.11);
  const disc = new THREE.CylinderGeometry(1, 1, 1, 24); disc.rotateZ(Math.PI / 2);
  const arch = new THREE.TorusGeometry(0.46, 0.055, 8, 22, Math.PI); arch.rotateY(Math.PI / 2);
  const pipe = new THREE.CylinderGeometry(0.085, 0.085, 0.16, 14); pipe.rotateX(Math.PI / 2);
  const hole = new THREE.CircleGeometry(0.062, 14); hole.rotateY(Math.PI);
  const plate = new THREE.PlaneGeometry(0.62, 0.2); plate.rotateY(Math.PI);
  shared = { body, glass, roof, box, tyre, side, rim, spoke, disc, arch, pipe, hole, plate };
  for (const g of Object.values(shared)) g.userData.shared = true;
  return shared;
}

let plateTex = null;
function plateTexture() {
  if (plateTex) return plateTex;
  const c = document.createElement('canvas'); c.width = 248; c.height = 80;
  const g = c.getContext('2d');
  g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, 248, 80); g.fillStyle = '#2a6ad8'; g.fillRect(0, 0, 248, 24);
  g.fillStyle = '#fff'; g.font = "900 20px Tajawal, sans-serif"; g.textAlign = 'center'; g.fillText('مصر  EGYPT', 124, 19);
  g.fillStyle = '#14161c'; g.font = "900 46px Tajawal, sans-serif"; g.direction = 'rtl'; g.fillText('رحلتي ١٢٣', 124, 68);
  plateTex = new THREE.CanvasTexture(c); plateTex.colorSpace = THREE.SRGBColorSpace;
  return plateTex;
}

export function makeGtCar({ color = 0xf2b318 } = {}) {
  const G = geometry();
  const root = new THREE.Group(); const lean = new THREE.Group(); root.add(lean);
  const paint = new THREE.MeshPhysicalMaterial({ color, metalness: 0.45, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.35 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0c1218, metalness: 0.9, roughness: 0.05, envMapIntensity: 1.8 });
  const black = new THREE.MeshStandardMaterial({ color: 0x101216, metalness: 0.35, roughness: 0.5 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x0d0e10, roughness: 0.85 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xd6dbe2, metalness: 1, roughness: 0.2, envMapIntensity: 1.5 });
  const tail = new THREE.MeshStandardMaterial({ color: 0x70080a, emissive: 0xff1a20, emissiveIntensity: 1.7, roughness: 0.3 });
  const head = new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xfff0c0, emissiveIntensity: 2.2 });
  const amber = new THREE.MeshStandardMaterial({ color: 0xffa52a, emissive: 0xff8a10, emissiveIntensity: 1.1 });
  const add = (geo, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, parent = lean) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); parent.add(m); return m;
  };
  add(G.body, paint); add(G.glass, glassMat); add(G.roof, paint);
  // the rear: a black valance, one long light bar with brighter ends, plate, four pipes and a finned diffuser
  add(G.box, black, 0, 0.52, -2.13, 1.66, 0.3, 0.06);
  add(G.box, tail, 0, 0.77, -2.155, 1.5, 0.045, 0.04);
  for (const s of [-1, 1]) { add(G.box, tail, s * 0.66, 0.75, -2.165, 0.42, 0.11, 0.04); add(G.box, amber, s * 0.89, 0.72, -2.15, 0.07, 0.07, 0.03); }
  add(G.plate, new THREE.MeshBasicMaterial({ map: plateTexture() }), 0, 0.55, -2.17);
  for (const s of [-1, 1]) for (const k of [0.42, 0.63]) { add(G.pipe, chrome, s * k, 0.4, -2.14); add(G.hole, rubber, s * k, 0.4, -2.225); }
  add(G.box, black, 0, 0.28, -2.02, 1.55, 0.14, 0.3);
  for (let i = -3; i <= 3; i++) add(G.box, black, i * 0.2, 0.24, -2.14, 0.025, 0.16, 0.22);
  // engine lid slats, the big rear wing and its end plates
  for (let i = 0; i < 4; i++) add(G.box, black, 0, 0.93 - i * 0.012, -1.42 - i * 0.14, 0.9, 0.022, 0.06);
  for (const s of [-1, 1]) add(G.box, black, s * 0.56, 1.02, -1.92, 0.05, 0.24, 0.12);
  add(G.box, black, 0, 1.15, -1.95, 2.02, 0.045, 0.34).rotation.x = 0.07;
  for (const s of [-1, 1]) add(G.box, paint, s * 1.02, 1.13, -1.95, 0.04, 0.17, 0.4);
  // mirrors, side skirts, air intakes, headlights and the splitter
  for (const s of [-1, 1]) {
    add(G.box, black, s * 0.86, 0.84, 0.66, 0.2, 0.03, 0.06);
    add(G.box, paint, s * 1.02, 0.88, 0.64, 0.2, 0.11, 0.13);
    add(G.box, black, s * 0.93, 0.27, -0.02, 0.1, 0.1, 1.9);
    add(G.box, black, s * 0.955, 0.58, -0.72, 0.04, 0.2, 0.42);
    add(G.box, head, s * 0.56, 0.56, 2.02, 0.34, 0.06, 0.12).rotation.y = s * 0.35;
  }
  add(G.box, black, 0, 0.29, 2.14, 1.6, 0.05, 0.28);
  // wheels: fat tyres, a brake disc with a red calliper, ten spokes
  const wheels = [];
  for (const [front, z, r, w] of [[true, 1.36, 0.36, 0.3], [false, -1.32, 0.4, 0.38]]) {
    for (const s of [-1, 1]) {
      const pivot = new THREE.Group(); pivot.position.set(s * (1.04 - w / 2), r, z); lean.add(pivot);
      const spin = new THREE.Group(); spin.rotation.order = 'YXZ'; pivot.add(spin);
      add(G.tyre, rubber, 0, 0, 0, w * 0.9, r * 0.93, r * 0.93, spin);
      for (const e of [-1, 1]) add(G.side, rubber, e * w * 0.34, 0, 0, r * 0.7, r, r, spin);
      add(G.disc, black, s * w * 0.3, 0, 0, w * 0.3, r * 0.66, r * 0.66, spin);
      add(G.rim, chrome, s * w * 0.5, 0, 0, r, r, r, spin);
      for (let i = 0; i < 5; i++) add(G.spoke, chrome, s * w * 0.5, 0, 0, 1, r, r, spin).rotation.x = (i / 5) * Math.PI;
      add(G.disc, chrome, s * w * 0.52, 0, 0, 0.05, r * 0.16, r * 0.16, spin);
      add(G.box, tail, s * w * 0.4, r * 0.36, r * 0.14, 0.05, r * 0.34, r * 0.22, pivot);
      add(G.arch, black, s * 1.0, r, z, 1, r / 0.38, r / 0.38);
      wheels.push({ pivot, spin, front, r });
    }
  }
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(2.3, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.035; shadow.scale.set(0.62, 1.05, 1); root.add(shadow);
  return {
    root, lean, wheels, pulseMats: [], model: true,
    spin(v, dt, steer = 0) {
      if (dt <= 0) return;
      for (const w of wheels) { w.spin.rotation.x += (v * dt) / w.r; if (w.front) w.pivot.rotation.y = steer; }
    },
    setBrake(on) { tail.emissiveIntensity = on ? 3.4 : 1.7; },
  };
}
