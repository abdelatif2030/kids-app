// Detailed desert rally cars made in code (our own shapes, no real make): a bevelled body from a side profile, roof
// louvres, grille, roll bar, four exhaust pipes, knobby tyres, a waving flag and an animal driver in the roof hatch.
// Facing +z. makeRallyCar() returns { root, lean, front, back, flames, rider, flag } for the race code to move.
import * as THREE from 'three';
import { bakeStatic } from './merge_static.js';

const cache = new Map();
function std(color, roughness = 0.7, metalness = 0.1, extra) {
  const k = `${color}|${roughness}|${metalness}|${extra ? JSON.stringify(extra) : ''}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }));
  return cache.get(k);
}
function paint(color, lite) {
  const k = `p${color}|${lite}`;
  if (!cache.has(k)) {
    cache.set(k, lite
      ? new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.45 })
      : new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.1 }));
  }
  return cache.get(k);
}

const put = (parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const tube = (rt, rb, h, seg = 12) => new THREE.CylinderGeometry(rt, rb, h, seg);

/** A body: the side outline [[z, y], ...] pushed out to `width`, with rounded edges. */
function slab(points, width, bevel = 0.09) {
  const s = new THREE.Shape();
  points.forEach(([z, y], i) => (i ? s.lineTo(z, y) : s.moveTo(z, y)));
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 6 });
  g.rotateY(-Math.PI / 2); // outline z -> forward, extrusion -> sideways
  g.translate(width / 2 - bevel, 0, 0);
  return g;
}

function wheel(r, w, rim) {
  const g = new THREE.Group();
  const tyre = std(0x17140f, 0.95, 0);
  put(g, tube(r - 0.05, r - 0.05, w, 22), tyre, 0, 0, 0, 0, 0, Math.PI / 2);
  for (let i = 0; i < 16; i++) { // tread blocks
    const a = (i / 16) * Math.PI * 2;
    put(g, box(w * 1.08, 0.085, 0.13), tyre, 0, Math.cos(a) * (r - 0.02), Math.sin(a) * (r - 0.02), a, 0, 0);
  }
  for (const sx of [-1, 1]) {
    put(g, tube(r * 0.56, r * 0.56, 0.04, 18), std(rim, 0.35, 0.85), sx * (w / 2 + 0.01), 0, 0, 0, 0, Math.PI / 2);
    put(g, tube(r * 0.2, r * 0.2, 0.08, 10), std(0x2a2826, 0.5, 0.7), sx * (w / 2 + 0.04), 0, 0, 0, 0, Math.PI / 2);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      put(g, tube(0.035, 0.035, 0.05, 6), std(0x39352f, 0.6, 0.6), sx * (w / 2 + 0.035), Math.cos(a) * r * 0.38, Math.sin(a) * r * 0.38, 0, 0, Math.PI / 2);
    }
  }
  return g;
}

/** A small animal head with goggles, peeking out of the roof hatch. */
function driver(kind) {
  const g = new THREE.Group();
  const fur = std({ fox: 0xe8762a, bear: 0x8a5a34, cat: 0xc9c4bb, bunny: 0xf2ece2, panda: 0xf4f4f0, raccoon: 0x8a8680 }[kind] ?? 0xe8762a, 0.9, 0);
  const dark = std(0x1c1a18, 0.6, 0);
  put(g, new THREE.SphereGeometry(0.25, 16, 12), fur, 0, 0.2, 0);
  put(g, new THREE.SphereGeometry(0.11, 10, 8), std(0xf6efe2, 0.9, 0), 0, 0.12, 0.2);
  put(g, new THREE.SphereGeometry(0.035, 8, 6), dark, 0, 0.14, 0.31);
  const earDark = kind === 'panda' || kind === 'raccoon';
  for (const sx of [-1, 1]) {
    if (kind === 'bunny') put(g, new THREE.SphereGeometry(0.07, 8, 6), fur, sx * 0.1, 0.55, -0.02).scale.set(1, 2.6, 0.7);
    else if (kind === 'fox' || kind === 'cat') put(g, new THREE.ConeGeometry(0.09, 0.18, 8), fur, sx * 0.15, 0.45, 0, 0, 0, -sx * 0.3);
    else put(g, new THREE.SphereGeometry(0.085, 10, 8), earDark ? dark : fur, sx * 0.17, 0.4, 0);
    put(g, new THREE.TorusGeometry(0.075, 0.022, 6, 14), std(0xc9a14a, 0.35, 0.9), sx * 0.095, 0.26, 0.22);
    put(g, new THREE.SphereGeometry(0.055, 10, 8), std(0x2a3c48, 0.08, 0.8), sx * 0.095, 0.26, 0.21);
  }
  put(g, tube(0.26, 0.26, 0.05, 16), dark, 0, 0.27, -0.02);
  return g;
}

function makeFlag(color) {
  const g = new THREE.Group();
  put(g, tube(0.022, 0.028, 2.0, 6), std(0x2c2a28, 0.4, 0.8), 0, 1.0, 0);
  const geo = new THREE.PlaneGeometry(1.0, 0.56, 10, 3);
  geo.translate(0.5, 0, 0);
  const cloth = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.85, side: THREE.DoubleSide, emissive: color, emissiveIntensity: 0.18 }));
  cloth.position.set(0, 1.72, 0);
  cloth.rotation.y = Math.PI / 2; // streams out behind
  g.add(cloth);
  const base = Float32Array.from(geo.attributes.position.array);
  g.wave = (time, speed) => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3];
      p.setZ(i, Math.sin(x * 7 - time * (8 + speed * 0.1)) * 0.11 * x);
      p.setY(i, base[i * 3 + 1] - x * x * 0.08);
    }
    p.needsUpdate = true;
    geo.computeVertexNormals();
  };
  return g;
}

/** style: 'coupe' | 'pickup' | 'buggy' */
export function makeRallyCar({ color = 0x2a5a9a, style = 'coupe', driverKind = 'fox', flag = 0, lite = false } = {}) {
  const root = new THREE.Group();
  const lean = new THREE.Group();
  root.add(lean);
  const body = new THREE.Group();
  lean.add(body);
  const skin = paint(color, lite);
  const trim = std(0x1d1b19, 0.55, 0.5);
  const chrome = std(0xd8d4cc, 0.22, 1);
  const worn = std(0x6a4a30, 0.85, 0.35);
  const glass = std(0x101a22, 0.08, 0.9);
  const tail = std(0x5a0a06, 0.3, 0.2, { emissive: 0xff2a10, emissiveIntensity: 2.6 });
  const amber = std(0xfff2c0, 0.2, 0.2, { emissive: 0xffd890, emissiveIntensity: 2.2 });

  // chassis, sill plates and dirt
  put(body, box(1.5, 0.18, 3.1), trim, 0, 0.62, 0);
  for (const sx of [-1, 1]) put(body, box(0.1, 0.16, 1.5), worn, sx * 0.86, 0.66, 0);

  let hatch = [0, 1.62, -0.15];
  if (style === 'pickup') {
    put(body, slab([[1.75, 0.7], [1.72, 1.08], [0.85, 1.2], [0.6, 1.2], [0.6, 0.7]], 1.68), skin);
    put(body, slab([[0.6, 0.7], [0.6, 1.2], [0.4, 1.78], [-0.45, 1.8], [-0.55, 0.7]], 1.62), skin);
    put(body, box(1.66, 0.34, 0.66), glass, 0, 1.5, 0.02);
    for (const sx of [-1, 1]) put(body, box(0.14, 0.42, 1.15), skin, sx * 0.77, 0.94, -1.14);
    put(body, box(1.68, 0.42, 0.14), skin, 0, 0.94, -1.72);
    put(body, box(1.4, 0.06, 1.15), worn, 0, 0.76, -1.14);
    put(body, new THREE.TorusGeometry(0.34, 0.15, 10, 18), std(0x17140f, 0.95, 0), 0, 1.02, -1.14, Math.PI / 2, 0, 0); // spare wheel
    put(body, box(0.5, 0.28, 0.34), std(0x8a2a1a, 0.6, 0.3), -0.45, 0.93, -0.86);
    for (const x of [-0.5, -0.17, 0.17, 0.5]) put(body, new THREE.SphereGeometry(0.085, 10, 8), amber, x, 1.9, 0.38);
    hatch = [0, 1.76, -0.1];
  } else if (style === 'buggy') {
    put(body, slab([[1.75, 0.68], [1.6, 0.98], [0.55, 1.14], [-0.3, 1.0], [-1.55, 1.12], [-1.7, 0.72]], 1.5, 0.16), skin);
    const bar = std(0x2a2826, 0.35, 0.85);
    for (const sx of [-1, 1]) {
      put(body, tube(0.055, 0.055, 1.0, 8), bar, sx * 0.66, 1.5, -0.55, -0.15, 0, 0);
      put(body, tube(0.055, 0.055, 1.1, 8), bar, sx * 0.66, 1.45, 0.45, -0.7, 0, 0);
      put(body, tube(0.055, 0.055, 0.85, 8), bar, sx * 0.66, 1.96, -0.2, Math.PI / 2, 0, 0);
      put(body, tube(0.05, 0.05, 1.2, 8), bar, sx * 0.62, 1.45, -1.1, 0.85, 0, 0);
    }
    for (const z of [0.18, -0.6]) put(body, tube(0.055, 0.055, 1.38, 8), bar, 0, 1.96, z, 0, 0, Math.PI / 2);
    put(body, box(0.9, 0.5, 0.6), trim, 0, 1.25, -1.2); // open engine
    for (let i = 0; i < 5; i++) put(body, box(0.96, 0.04, 0.66), chrome, 0, 1.08 + i * 0.09, -1.2);
    for (const x of [-0.45, -0.15, 0.15, 0.45]) put(body, new THREE.SphereGeometry(0.085, 10, 8), amber, x, 2.06, 0.18);
    hatch = [0, 1.28, -0.1];
  } else {
    put(body, slab([[1.8, 0.7], [1.72, 1.02], [0.7, 1.18], [0.18, 1.6], [-0.5, 1.6], [-1.45, 1.2], [-1.78, 1.14], [-1.78, 0.7]], 1.66, 0.14), skin);
    put(body, box(1.7, 0.3, 0.5), glass, 0, 1.37, 0.34, -0.7, 0, 0);
    for (const sx of [-1, 1]) put(body, box(0.04, 0.3, 0.72), glass, sx * 0.83, 1.37, -0.2);
    for (let i = 0; i < 6; i++) put(body, box(1.3, 0.045, 0.09), trim, 0, 1.585 - i * 0.068, -0.66 - i * 0.14, 0.4, 0, 0); // rear louvres
    put(body, box(0.5, 0.2, 0.55), chrome, 0, 1.66, 0.62); // air scoop
    put(body, box(0.42, 0.12, 0.05), trim, 0, 1.68, 0.91);
    for (const sx of [-1, 1]) put(body, box(0.03, 0.05, 2.6), std(0xf2ece0, 0.5, 0.2), sx * 0.835, 1.0, -0.1);
    hatch = [0, 1.55, -0.18];
  }

  // nose: grille, headlights, bumper bar
  put(body, box(0.95, 0.3, 0.06), trim, 0, 0.9, 1.8);
  for (let i = 0; i < 5; i++) put(body, box(0.05, 0.28, 0.05), chrome, -0.36 + i * 0.18, 0.9, 1.83);
  for (const sx of [-1, 1]) put(body, new THREE.SphereGeometry(0.12, 12, 10), amber, sx * 0.64, 0.93, 1.76);
  put(body, tube(0.07, 0.07, 1.9, 10), chrome, 0, 0.66, 1.86, 0, 0, Math.PI / 2);
  // tail: lamps, plate, bumper, four pipes
  for (const sx of [-1, 1]) {
    put(body, tube(0.13, 0.13, 0.07, 16), tail, sx * 0.6, 0.98, -1.79, Math.PI / 2, 0, 0);
    put(body, new THREE.TorusGeometry(0.135, 0.022, 6, 18), chrome, sx * 0.6, 0.98, -1.82);
  }
  put(body, box(0.56, 0.2, 0.04), std(0xf2ead8, 0.6, 0.1), 0, 0.98, -1.79);
  put(body, box(0.4, 0.06, 0.045), std(0x2a6a4a, 0.6, 0.1), 0, 0.98, -1.805);
  put(body, tube(0.075, 0.075, 1.9, 10), chrome, 0, 0.7, -1.86, 0, 0, Math.PI / 2);
  for (const x of [-0.42, -0.16, 0.16, 0.42]) {
    put(body, tube(0.085, 0.085, 0.4, 12), chrome, x, 0.52, -1.76, Math.PI / 2, 0, 0);
    put(body, tube(0.06, 0.06, 0.41, 12), trim, x, 0.52, -1.77, Math.PI / 2, 0, 0);
  }
  // fenders and mud flaps
  for (const sx of [-1, 1]) {
    for (const z of [1.12, -1.12]) put(body, new THREE.TorusGeometry(0.6, 0.1, 8, 16, Math.PI), skin, sx * 0.93, 0.56, z, 0, Math.PI / 2, 0).scale.set(1, 1, 2.2);
    put(body, box(0.44, 0.5, 0.05), trim, sx * 0.96, 0.48, -1.72);
  }
  const axle = (z) => {
    const g = new THREE.Group();
    g.position.set(0, 0.5, z);
    for (const sx of [-1, 1]) {
      const w = wheel(0.5, 0.42, 0xbfa26a);
      w.position.x = sx * 0.98;
      g.add(w);
    }
    lean.add(g);
    return g;
  };
  const front = axle(1.12);
  const back = axle(-1.12);

  const flames = new THREE.Group();
  flames.position.set(0, 0.52, -1.95);
  for (const x of [-0.42, -0.16, 0.16, 0.42]) {
    put(flames, new THREE.ConeGeometry(0.11, 0.95, 8), new THREE.MeshBasicMaterial({ color: 0xff8a20, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }), x, 0, -0.46, -Math.PI / 2, 0, 0);
    put(flames, new THREE.ConeGeometry(0.05, 0.55, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4, 2) }), x, 0, -0.27, -Math.PI / 2, 0, 0);
  }
  flames.visible = false;
  lean.add(flames);

  const rider = new THREE.Group();
  rider.position.set(...hatch);
  rider.add(driver(driverKind));
  lean.add(rider);
  let flagNode = null;
  if (flag) {
    flagNode = makeFlag(flag);
    flagNode.position.set(-0.86, 0.9, -1.25);
    lean.add(flagNode);
  }

  for (const g of [body, front, back, rider]) {
    g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    bakeStatic(g);
  }
  return { root, lean, front, back, flames, rider, flag: flagNode, riderY: hatch[1] };
}
