// Every model of «سباق الطريق الساحلي», built from shapes in code: the four garage cars (Striker: a rounded blue
// coupe like the video; Arrow GT: an orange wedge with a spoiler; Nightfall: a dark-blue hypercar with a wing; Volt: a
// green roadster), the traffic (sedans, hatchbacks, white vans, pickups, white box trucks), the road with its lane
// lines, and the scenery of three worlds: palms, sand, sea, green hills, guard rail and street lamps on the coast;
// red mesas, rocks and cacti in the canyon; lit towers and neon strips in the city. Cars face -z (forward).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const cache = new Map();

/** G2 perf: bake every mesh under `root` into ONE merged mesh per material (transforms
 *  relative to `root` folded into the geometry). Props and car bodies are built from
 *  dozens of tiny meshes; merging cuts the visible draw calls several-fold while the
 *  recycled prop groups / car roots keep moving exactly as before. Subtrees in
 *  `exclude` (spinning wheel groups, blinker lights) are left untouched. Source
 *  geometries are unique per mesh in this file, so they are disposed after cloning.
 *  Buckets mixing indexed and non-indexed geometry (boxes vs extruded profiles) are
 *  normalised to non-indexed first; if a bucket still cannot merge, its meshes are
 *  kept as baked clones (correct, just not fewer). */
export function bakeMerge(root, { exclude = new Set() } = {}) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const tmp = new THREE.Matrix4();
  const found = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    let n = o;
    let ex = false;
    while (n && n !== root) { if (exclude.has(n)) { ex = true; break; } n = n.parent; }
    if (!ex) found.push(o);
  });
  const byMat = new Map();
  for (const o of found) {
    const g = o.geometry.clone().applyMatrix4(tmp.multiplyMatrices(inv, o.matrixWorld));
    o.geometry.dispose();
    if (!byMat.has(o.material)) byMat.set(o.material, []);
    byMat.get(o.material).push(g);
  }
  for (const o of found) if (o.parent) o.parent.remove(o);
  const out = [];
  const add = (g, m) => { const mesh = new THREE.Mesh(g, m); root.add(mesh); out.push(mesh); };
  for (const [m, gs] of byMat) {
    if (gs.length === 1) { add(gs[0], m); continue; }
    const mixed = gs.some((g) => !g.index) && gs.some((g) => g.index);
    const list = mixed ? gs.map((g) => (g.index ? g.toNonIndexed() : g)) : gs;
    const merged = mergeGeometries(list, false);
    if (merged) {
      for (const g of list) if (g !== merged) g.dispose();
      if (mixed) for (const g of gs) if (!list.includes(g)) g.dispose();
      add(merged, m);
    } else {
      if (mixed) for (const g of list) if (!gs.includes(g)) g.dispose();
      for (const g of gs) add(g, m);
    }
  }
  return out;
}
export function mat(color, emissive = 0, ei = 1) {
  const k = `${color}|${emissive}|${ei}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshLambertMaterial({ color, emissive, emissiveIntensity: ei }));
  return cache.get(k);
}
export function shiny(color) {
  const k = `p${color}`;
  if (!cache.has(k)) cache.set(k, new THREE.MeshPhongMaterial({ color, shininess: 90, specular: 0x8899aa }));
  return cache.get(k);
}
export const basic = (color, opts = {}) => new THREE.MeshBasicMaterial({ color, ...opts });
export function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  return o;
}
export function cyl(rt, rb, h, m, x = 0, y = 0, z = 0, seg = 14) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  o.position.set(x, y, z);
  return o;
}
export function ball(r, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 14) {
  const o = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg - 4)), m);
  o.position.set(x, y, z);
  o.scale.set(sx, sy, sz);
  return o;
}

/** A side profile (points along z = length, y = height) extruded across the width with soft bevels. */
function profile(points, width, m, bevel = 0.12) {
  const sh = new THREE.Shape();
  sh.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    const p = points[i];
    if (p.length === 4) sh.quadraticCurveTo(p[2], p[3], p[0], p[1]);
    else sh.lineTo(p[0], p[1]);
  }
  sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 10 });
  geo.translate(0, 0, -(width - bevel * 2) / 2);
  geo.rotateY(-Math.PI / 2); // shape x (length) -> world z: negative x is the front (cars face -z)
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, m);
}

/** Rounds a car shape: sides lean in towards the roof and the nose and tail get narrower (like a real body). */
function round(mesh, hl, top = 1.3, ends = 0.3) {
  const pos = mesh.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const k = Math.min(1, Math.abs(z) / (hl + 0.2));
    const f = (1 - Math.max(0, y - 0.45) * (0.42 / top)) * (1 - Math.pow(k, 3) * ends);
    pos.setX(i, x * f);
  }
  mesh.geometry.computeVertexNormals();
  return mesh;
}

function wheel(r, w, rim = 0x2a2a30) {
  const g = new THREE.Group();
  const tyre = cyl(r, r, w, mat(0x141418), 0, 0, 0, 18);
  tyre.rotation.z = Math.PI / 2;
  g.add(tyre);
  const hub = cyl(r * 0.62, r * 0.62, w + 0.02, shiny(rim), 0, 0, 0, 10);
  hub.rotation.z = Math.PI / 2;
  g.add(hub);
  for (let i = 0; i < 5; i++) {
    const sp = box(w + 0.04, r * 1.05, 0.06, shiny(0x9aa0aa));
    sp.rotation.x = (i / 5) * Math.PI;
    g.add(sp);
  }
  bakeMerge(g); // G2 perf: tyre + hub + spokes = 3 meshes instead of 7; the group still spins/steers
  return g;
}

const STYLES = {
  // [body color, profile, cabin profile, wheel radius, spoiler]
  striker: { color: 0x1f4fd8, len: 4.5, wid: 1.95 },
  arrow: { color: 0xe8661a, len: 4.6, wid: 1.98 },
  nightfall: { color: 0x2433a8, len: 4.7, wid: 2.02 },
  volt: { color: 0x2fc85a, len: 4.4, wid: 1.92 },
};

/** A garage car. Returns { root, body, wheels, tail (tail-light material), flames, brake }. */
export function makeSportsCar(id) {
  const st = STYLES[id] || STYLES.striker;
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = shiny(st.color);
  const L = st.len;
  const hl = L / 2;
  let pts;
  let cab;
  if (id === 'arrow') {
    // a sharp wedge
    pts = [[-hl, 0.3], [-hl + 0.15, 0.5], [-hl + 1.3, 0.72], [0.4, 0.92], [hl - 0.2, 0.86], [hl, 0.7], [hl, 0.3], [hl - 0.4, 0.22], [-hl + 0.4, 0.22]];
    cab = [[-0.9, 0.86], [-0.1, 1.24, -0.6, 1.24], [0.9, 0.92, 0.6, 1.2]];
  } else if (id === 'nightfall') {
    pts = [[-hl, 0.3], [-hl + 0.05, 0.62], [-hl + 1.0, 0.68], [-0.2, 0.8], [hl - 0.6, 0.86], [hl, 0.74], [hl, 0.32], [hl - 0.4, 0.22], [-hl + 0.4, 0.22]];
    cab = [[-0.8, 0.78], [0.2, 1.16, -0.5, 1.2], [1.2, 0.86, 0.9, 1.1]];
  } else if (id === 'volt') {
    pts = [[-hl, 0.34], [-hl + 0.1, 0.7], [-hl + 1.3, 0.76], [0, 0.82], [hl - 0.5, 0.86], [hl, 0.7], [hl, 0.34], [hl - 0.4, 0.24], [-hl + 0.4, 0.24]];
    cab = [[-0.6, 0.8], [0.1, 1.12, -0.4, 1.14], [0.9, 0.86, 0.6, 1.08]];
  } else {
    // Striker: a rounded coupe with a long sloping roof (the blue car of the video)
    pts = [[-hl, 0.36], [-hl + 0.06, 0.66, -hl, 0.6], [-hl + 1.1, 0.78, -hl + 0.5, 0.74], [hl - 0.7, 0.9], [hl - 0.05, 0.76, hl - 0.2, 0.9], [hl, 0.36], [hl - 0.4, 0.24], [-hl + 0.4, 0.24]];
    cab = [[-1.0, 0.78], [-0.1, 1.28, -0.7, 1.26], [1.55, 0.88, 1.1, 1.22]];
  }
  const shell = round(profile(pts, st.wid, paint, 0.16), hl, 1.0, 0.3);
  body.add(shell);
  // cabin: tinted glass with a painted roof
  const glass = round(profile(cab, st.wid * 0.86, shiny(0x0e1620), 0.1), hl, 0.9, 0.2);
  body.add(glass);
  const roof = round(profile(cab, st.wid * 0.6, paint, 0.06), hl, 0.9, 0.2);
  roof.position.y = 0.035;
  roof.scale.set(1, 1, 0.8);
  body.add(roof);
  // tail lights: a red strip across the back (glows), headlights at the front
  const tail = new THREE.MeshLambertMaterial({ color: 0xff2a2a, emissive: 0xc01010, emissiveIntensity: 0.9 });
  const back = box(st.wid * 0.7, 0.07, 0.06, tail, 0, 0.64, hl + 0.14);
  body.add(back);
  for (const s of [-1, 1]) body.add(box(0.4, 0.12, 0.06, tail, s * st.wid * 0.3, 0.6, hl + 0.15));
  for (const s of [-1, 1]) {
    const head = box(0.42, 0.08, 0.08, mat(0xe8f6ff, 0xc8e8ff, 0.9), s * st.wid * 0.3, 0.56, -hl - 0.1);
    head.rotation.y = s * 0.2;
    body.add(head);
  }
  body.add(box(st.wid * 0.6, 0.12, 0.08, mat(0x14141a), 0, 0.36, hl + 0.14)); // diffuser
  for (const s of [-1, 1]) { const ex = cyl(0.06, 0.06, 0.14, shiny(0xb8bcc4), s * 0.35, 0.32, hl + 0.2, 8); ex.rotation.x = Math.PI / 2; body.add(ex); }
  if (id === 'arrow' || id === 'nightfall') {
    // a rear wing
    body.add(box(st.wid * 0.92, 0.05, 0.36, mat(0x18181e), 0, 1.06, hl - 0.25));
    for (const s of [-1, 1]) body.add(box(0.06, 0.24, 0.12, mat(0x18181e), s * 0.6, 0.92, hl - 0.25));
  }
  if (id === 'nightfall') for (const s of [-1, 1]) body.add(box(0.03, 0.03, 1.0, mat(0x8ad8ff, 0x8ad8ff, 1), s * st.wid * 0.48, 0.5, -0.4)); // light lines
  // mirrors
  for (const s of [-1, 1]) body.add(box(0.18, 0.1, 0.12, paint, s * (st.wid / 2 + 0.05), 0.92, -0.55));
  // wheels
  const wheels = [];
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const w = wheel(0.36, 0.3);
    w.position.set(x * (st.wid / 2 - 0.08), 0.36, z * (hl - 0.85));
    root.add(w);
    wheels.push(w);
  }
  // nitro flames
  const flames = [];
  for (const s of [-1, 1]) {
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.8, 10), basic(0x5ac8ff, { transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
    f.rotation.x = -Math.PI / 2;
    f.position.set(s * 0.35, 0.34, hl + 0.45);
    f.visible = false;
    root.add(f);
    flames.push(f);
  }
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(st.wid * 1.15, L * 1.05), basic(0x000000, { transparent: true, opacity: 0.35, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  root.add(shadow);
  bakeMerge(body); // G2 perf: shell + glass + roof + lights + mirrors merge to one mesh per material
  return { root, body, wheels, tail, flames, len: L };
}

// ---- traffic --------------------------------------------------------------------------------------------------------

export const TRAFFIC_COLORS = [0xf2f2f2, 0xc8ccd2, 0x2a6ad8, 0xc8282a, 0x2a2e38, 0xe8e0c8];

/** Traffic: sedan, hatch, van (white), pickup, truck (white box). Faces -z. */
export function makeTrafficCar(kind, colorIndex) {
  const g = new THREE.Group();
  const color = kind === 'van' || kind === 'truck' ? 0xf4f4f2 : TRAFFIC_COLORS[colorIndex % TRAFFIC_COLORS.length];
  const paint = shiny(color);
  const glass = shiny(0x1a2430);
  let len = 4.4;
  let wid = 1.85;
  if (kind === 'truck') {
    len = 7.6;
    wid = 2.4;
    g.add(box(wid, 2.7, 5.4, mat(0xf6f6f4), 0, 1.95, 1.0)); // the white box
    g.add(box(wid * 0.98, 0.1, 5.42, mat(0xc8c8c8), 0, 0.62, 1.0));
    g.add(box(wid * 0.96, 1.9, 1.9, shiny(0xe8e8e8), 0, 1.45, -2.75)); // cab
    g.add(box(wid * 0.9, 0.7, 0.05, glass, 0, 1.95, -3.72));
    g.add(box(wid, 0.5, 0.3, mat(0x2a2a2a), 0, 0.55, -3.7));
  } else if (kind === 'van') {
    len = 5.0;
    wid = 2.0;
    const sh = profile([[-2.5, 0.4], [-2.45, 1.0], [-1.6, 1.6, -2.3, 1.5], [2.45, 2.05, 1.2, 2.1], [2.5, 0.4], [2.2, 0.3], [-2.2, 0.3]], wid, paint, 0.14);
    g.add(sh);
    g.add(box(wid * 0.9, 0.55, 0.9, glass, 0, 1.55, -1.75));
    for (const s of [-1, 1]) g.add(box(0.04, 0.5, 2.0, glass, s * (wid / 2 + 0.01), 1.55, -0.2));
  } else if (kind === 'pickup') {
    len = 5.2;
    wid = 2.0;
    g.add(box(wid, 0.75, len, paint, 0, 0.75, 0));
    g.add(box(wid * 0.96, 0.75, 1.9, paint, 0, 1.45, -0.55));
    g.add(box(wid * 0.9, 0.55, 0.05, glass, 0, 1.5, -1.52));
    g.add(box(wid * 0.9, 0.5, 2.0, mat(0x2a2a2a), 0, 1.05, 1.5)); // the open bed
  } else {
    const hatch = kind === 'hatch';
    len = hatch ? 3.9 : 4.4;
    wid = hatch ? 1.8 : 1.85;
    const hl = len / 2;
    g.add(profile(hatch
      ? [[-hl, 0.35], [-hl + 0.05, 0.75], [-hl + 0.9, 0.85], [hl - 0.15, 0.9], [hl, 0.35], [hl - 0.3, 0.26], [-hl + 0.3, 0.26]]
      : [[-hl, 0.35], [-hl + 0.05, 0.78], [-hl + 1.1, 0.86], [hl - 0.5, 0.88], [hl, 0.78], [hl, 0.35], [hl - 0.3, 0.26], [-hl + 0.3, 0.26]], wid, paint, 0.12));
    g.add(profile(hatch
      ? [[-hl + 1.0, 0.86], [-0.2, 1.42, -hl + 1.3, 1.4], [hl - 0.2, 1.38], [hl - 0.12, 0.9]]
      : [[-0.9, 0.86], [-0.3, 1.38, -0.8, 1.36], [0.9, 1.38], [1.5, 0.88, 1.3, 1.3]], wid * 0.86, glass, 0.08));
    g.add(box(wid * 0.72, 0.06, hatch ? 1.6 : 1.3, paint, 0, 1.42, hatch ? 0.35 : 0.3));
  }
  const tail = mat(0xe8302a, 0xa01010, 0.6);
  const hl = len / 2;
  for (const s of [-1, 1]) g.add(box(0.36, 0.16, 0.05, tail, s * (wid / 2 - 0.3), kind === 'truck' ? 0.8 : 0.72, hl + 0.01));
  // blinkers (shown when the car changes lane)
  const blinkMat = new THREE.MeshBasicMaterial({ color: 0xffb21a });
  const blinkers = [-1, 1].map((s) => { const b = box(0.14, 0.14, 0.06, blinkMat, s * (wid / 2 - 0.05), kind === 'truck' ? 0.8 : 0.72, hl + 0.02); b.visible = false; g.add(b); return b; });
  const wheels = [];
  const wz = kind === 'truck' ? [[-2.9], [-0.2], [2.6]] : [[-(hl - 0.85)], [hl - 0.85]];
  for (const [z] of wz) for (const s of [-1, 1]) { const w = wheel(kind === 'truck' ? 0.48 : 0.34, 0.28, 0x8a8e96); w.position.set(s * (wid / 2 - 0.1), kind === 'truck' ? 0.48 : 0.34, z); g.add(w); wheels.push(w); }
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(wid * 1.1, len * 1.05), basic(0x000000, { transparent: true, opacity: 0.3, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  g.add(shadow);
  // G2 perf: body merges per material; wheel groups (spin) and blinkers (toggle) stay live.
  bakeMerge(g, { exclude: new Set([...wheels, ...blinkers]) });
  return { root: g, wheels, blinkers };
}

// ---- road and scenery ----------------------------------------------------------------------------------------------

/** Asphalt with four lanes: dashed white lines between lanes, solid lines at the edges. One tile = 24 m. */
export function roadTexture(world) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = world === 'neon' ? '#2c2c34' : world === 'canyon' ? '#55504c' : '#4a4c52';
  g.fillRect(0, 0, 512, 512);
  // grain
  for (let i = 0; i < 4000; i++) {
    const v = Math.random() * 30 - 15;
    g.fillStyle = `rgba(${128 + v},${128 + v},${128 + v},0.08)`;
    g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  // tyre tracks (darker) in each lane
  for (let l = 0; l < 4; l++) for (const o of [-0.22, 0.22]) { g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(((l + 0.5 + o) / 4) * 448 + 32 - 8, 0, 16, 512); }
  const X = (k) => 32 + (k / 4) * 448;
  g.fillStyle = '#f2f2ee';
  g.fillRect(X(0) - 5, 0, 8, 512);
  g.fillRect(X(4) - 3, 0, 8, 512);
  for (const k of [1, 2, 3]) for (let y = 0; y < 512; y += 128) g.fillRect(X(k) - 4, y + 10, 8, 64);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function makePalm(h = 6) {
  const g = new THREE.Group();
  const trunk = mat(0x8a6a48);
  let x = 0;
  for (let i = 0; i < 6; i++) {
    const seg = cyl(0.16 - i * 0.012, 0.2 - i * 0.012, h / 6, trunk, x, (i + 0.5) * (h / 6), 0, 7);
    seg.rotation.z = -0.06;
    g.add(seg);
    x += 0.08;
  }
  const leaf = mat(0x3a9a3a);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const l = box(0.5, 0.05, 2.6, leaf, x + Math.sin(a) * 1.1, h + 0.1, Math.cos(a) * 1.1);
    l.rotation.y = a;
    l.rotation.x = 0.35;
    l.rotateX(0);
    g.add(l);
  }
  g.add(ball(0.22, trunk, x, h - 0.1, 0)); // coconut shares the trunk bucket
  bakeMerge(g); // G2 perf: 14 meshes → 2 (trunk+coconut, leaves)
  return g;
}

export function makeLamp(side) {
  const g = new THREE.Group();
  const grey = mat(0x5a5e66);
  g.add(cyl(0.09, 0.12, 8, grey, 0, 4, 0, 8));
  const arm = box(2.6, 0.1, 0.1, grey, -side * 1.3, 8, 0);
  g.add(arm);
  g.add(box(0.7, 0.14, 0.3, grey, -side * 2.5, 7.95, 0));
  g.add(box(0.6, 0.04, 0.24, mat(0xfff4d0, 0xfff0c0, 0.8), -side * 2.5, 7.86, 0));
  bakeMerge(g); // G2 perf: 4 meshes → 2
  return g;
}

export function makeRailSegment(len) {
  const g = new THREE.Group();
  const m = shiny(0xc8ccd4);
  g.add(box(0.08, 0.32, len, m, 0, 0.62, 0));
  for (let z = -len / 2 + 1; z < len / 2; z += 4) g.add(box(0.12, 0.7, 0.12, mat(0x8a8e96), 0.08, 0.35, z));
  bakeMerge(g); // G2 perf: bar + posts = 2 meshes
  return g;
}

export function makeHill(r, color) {
  // a low-poly hill: flat-shaded facets with a lighter top, darker foot and patches, and a few pines on the slope (owner 2026-11-21)
  const geo = new THREE.SphereGeometry(r, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2);
  const base = new THREE.Color(color), top = base.clone().lerp(new THREE.Color(0xa8d860), 0.45), foot = base.clone().multiplyScalar(0.62);
  const pos = geo.attributes.position, cols = [];
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / r;
    const n = Math.sin(pos.getX(i) * 0.9 + pos.getZ(i) * 1.3) * 0.5 + 0.5;
    const c = foot.clone().lerp(top, Math.min(1, y * 1.15 + n * 0.18));
    cols.push(c.r, c.g, c.b);
    if (y > 0.02) pos.setXYZ(i, pos.getX(i) * (1 + (n - 0.5) * 0.08), pos.getY(i) + (n - 0.5) * r * 0.05, pos.getZ(i));
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  const g = new THREE.Group();
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  m.scale.set(1, 0.55, 1.3);
  g.add(m);
  const pine = mat(0x1f5a22), pine2 = mat(0x2a7a2c), trunk = mat(0x6a4a2a);
  for (let i = 0; i < 9; i++) {
    const a = (i * 2.399) % (Math.PI * 2), rr = r * (0.25 + ((i * 37) % 10) / 10 * 0.55);
    const x = Math.cos(a) * rr, z = Math.sin(a) * rr * 1.3, y = Math.sqrt(Math.max(0, 1 - (rr / r) ** 2)) * r * 0.55;
    const t = new THREE.Group();
    t.add(cyl(0.18, 0.22, 0.9, trunk, 0, 0.45, 0, 5));
    t.add(new THREE.Mesh(new THREE.ConeGeometry(1.0, 2.2, 6), i % 2 ? pine : pine2));
    t.children[1].position.y = 1.9;
    t.add(new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.7, 6), i % 2 ? pine2 : pine));
    t.children[2].position.y = 3.0;
    const k = 1.1 + (i % 3) * 0.35;
    t.scale.setScalar(k);
    t.position.set(x, y - 0.2, z);
    g.add(t);
  }
  return g;
}

/** Sun, clouds and far blue mountains painted on a big plane that follows the camera (so they never come closer). */
export function makeBackdrop(world, fogHex = 0xcfe2ee) {
  const W = 2048, H = 512;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const sunset = world === 'canyon', night = world === 'neon';
  if (!night) {
    const sx = W * 0.72, sy = H * 0.34;
    const gl = g.createRadialGradient(sx, sy, 10, sx, sy, 230);
    gl.addColorStop(0, sunset ? 'rgba(255,240,200,1)' : 'rgba(255,255,235,1)');
    gl.addColorStop(0.18, sunset ? 'rgba(255,214,140,.85)' : 'rgba(255,248,205,.7)');
    gl.addColorStop(1, 'rgba(255,230,170,0)');
    g.fillStyle = gl;
    g.fillRect(0, 0, W, H);
    // clouds: soft overlapping puffs
    for (let i = 0; i < 9; i++) {
      const cx = (i * 263 + 90) % W, cy = 70 + ((i * 97) % 150), n = 5 + (i % 3);
      for (let k = 0; k < n; k++) {
        const rx = 46 + ((k * 31 + i * 7) % 40), x = cx + (k - n / 2) * 46, y = cy + Math.sin(k * 1.7 + i) * 12;
        const gr = g.createRadialGradient(x, y - 8, 4, x, y, rx);
        gr.addColorStop(0, 'rgba(255,255,255,.95)');
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.beginPath();
        g.ellipse(x, y, rx, rx * 0.55, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
  } else {
    const gl = g.createRadialGradient(W * 0.3, H * 0.4, 6, W * 0.3, H * 0.4, 200);
    gl.addColorStop(0, 'rgba(255,255,255,.95)');
    gl.addColorStop(0.2, 'rgba(210,190,255,.5)');
    gl.addColorStop(1, 'rgba(160,120,255,0)');
    g.fillStyle = gl;
    g.fillRect(0, 0, W, H);
  }
  // two layers of far mountains on the horizon
  const layer = (base, amp, col, seed) => {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(0, H);
    for (let x = 0; x <= W; x += 16) g.lineTo(x, base - amp * (0.55 + 0.45 * Math.sin(x * 0.006 + seed) * Math.sin(x * 0.017 + seed * 2.1)) - amp * 0.25 * Math.sin(x * 0.04 + seed));
    g.lineTo(W, H);
    g.fill();
  };
  if (night) { layer(H * 0.95, 90, 'rgba(46,24,84,.95)', 1.3); layer(H * 1.0, 60, 'rgba(30,14,60,1)', 4.1); } else if (sunset) { layer(H * 0.93, 100, 'rgba(214,132,104,.9)', 2.2); layer(H * 1.0, 62, 'rgba(176,96,72,1)', 5.3); } else { layer(H * 0.93, 105, 'rgba(120,160,206,.85)', 2.2); layer(H * 1.0, 66, 'rgba(84,134,170,1)', 5.3); }
  const fc = new THREE.Color(fogHex);
  const fr = Math.round(fc.r * 255), fg = Math.round(fc.g * 255), fb = Math.round(fc.b * 255);
  const fade = g.createLinearGradient(0, H * 0.72, 0, H);
  fade.addColorStop(0, `rgba(${fr},${fg},${fb},0)`);
  fade.addColorStop(0.7, `rgba(${fr},${fg},${fb},0.85)`);
  fade.addColorStop(1, `rgba(${fr},${fg},${fb},1)`);
  g.fillStyle = fade;
  g.fillRect(0, H * 0.72, W, H * 0.28);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1500, 250), new THREE.MeshBasicMaterial({ map: t, transparent: true, fog: false, depthWrite: false, depthTest: false }));
  m.renderOrder = -5;
  m.frustumCulled = false;
  return m;
}

export function makeBush(color = 0x3a8a3a) {
  const g = new THREE.Group();
  g.add(ball(0.7, mat(color), 0, 0.4, 0, 1.2, 0.8, 1));
  g.add(ball(0.5, mat(color), 0.6, 0.3, 0.2));
  bakeMerge(g); // G2 perf: 1 mesh
  return g;
}

export function makeMesa(w, h, d) {
  const g = new THREE.Group();
  const cols = [0xc8603a, 0xb8502e, 0xd8784a];
  let y = 0;
  for (let i = 0; i < 4; i++) {
    const hh = h / 4;
    g.add(box(w * (1 - i * 0.05), hh, d * (1 - i * 0.05), mat(cols[i % 3]), 0, y + hh / 2, 0));
    y += hh;
  }
  return g;
}

export function makeCactus() {
  const g = new THREE.Group();
  const m = mat(0x4a8a3a);
  g.add(cyl(0.22, 0.25, 2.6, m, 0, 1.3, 0, 8));
  g.add(cyl(0.15, 0.15, 0.9, m, 0.45, 1.4, 0, 8));
  g.add(cyl(0.15, 0.15, 0.8, m, -0.45, 1.7, 0, 8));
  g.add(box(0.5, 0.14, 0.14, m, 0.25, 1.0, 0));
  g.add(box(0.5, 0.14, 0.14, m, -0.25, 1.3, 0));
  bakeMerge(g); // G2 perf: 5 meshes → 1 (single material)
  return g;
}

function windowTexture(lit) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#1a1830';
  g.fillRect(0, 0, 64, 128);
  for (let y = 4; y < 128; y += 12) for (let x = 4; x < 64; x += 12) {
    g.fillStyle = Math.random() < (lit ? 0.55 : 0.2) ? ['#ffe08a', '#8ae8ff', '#ff8ad8'][Math.floor(Math.random() * 3)] : '#2a2848';
    g.fillRect(x, y, 7, 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
let _win;
export function makeTower(w, h, d, neonColor) {
  if (!_win) _win = windowTexture(true);
  const t = _win.clone();
  t.needsUpdate = true;
  t.repeat.set(w / 4, h / 8);
  const g = new THREE.Group();
  const m = new THREE.MeshBasicMaterial({ map: t });
  const tw = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  tw.position.y = h / 2;
  g.add(tw);
  g.add(box(w + 0.1, 0.25, d + 0.1, basic(neonColor), 0, h * 0.62, 0));
  g.add(box(w + 0.1, 0.25, d + 0.1, basic(neonColor), 0, h, 0));
  return g;
}

export function skyTexture(top, bottom) {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, top);
  grd.addColorStop(1, bottom);
  g.fillStyle = grd;
  g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function coinMesh(n) {
  const geo = new THREE.CylinderGeometry(0.45, 0.45, 0.1, 18);
  geo.rotateZ(Math.PI / 2);
  const m = new THREE.InstancedMesh(geo, new THREE.MeshPhongMaterial({ color: 0xffc21a, emissive: 0x7a5000, shininess: 80 }), n);
  m.frustumCulled = false;
  m.count = 0;
  return m;
}
