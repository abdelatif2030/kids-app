// Everything solid in the game, made from simple shapes in code: the bulldozer and its child driver, the other dozer and its
// cat driver, the hoopoe foreman «الريّس هدهد» (our own mascot), walls, bumpers, pins and scenery.
import * as THREE from 'three';

const mats = new Map();
export function mat(color, shininess = 12, extra) {
  if (extra) return new THREE.MeshPhongMaterial({ color, shininess, ...extra });
  const k = `${color}|${shininess}`;
  if (!mats.has(k)) mats.set(k, new THREE.MeshPhongMaterial({ color, shininess, specular: shininess > 30 ? 0x777777 : 0x1a1a1a }));
  return mats.get(k);
}
export const glowMat = (color, k = 1) => { const key = `g${color}|${k}`; if (!mats.has(key)) mats.set(key, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) })); return mats.get(key); };
export function mesh(geo, m, x = 0, y = 0, z = 0, parent) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = true;
  o.receiveShadow = true;
  if (parent) parent.add(o);
  return o;
}
export const box = (w, h, d, m, x, y, z, p) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
export const cyl = (rt, rb, h, m, x, y, z, p, seg = 14) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z, p);
export const ball = (r, m, x, y, z, p, seg = 14) => mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg - 4)), m, x, y, z, p);
export const cone = (r, h, m, x, y, z, p, seg = 12) => mesh(new THREE.ConeGeometry(r, h, seg), m, x, y, z, p);
export const rnd = (k) => ((Math.sin(k * 127.1 + 3.7) * 43758.5453) % 1 + 1) % 1;

export function tex(w, h, draw, repeat) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}

// ---- the people -------------------------------------------------------------------------------------------------------------

/** A child in the cab: Adam (short curly hair) or Nour (two little bunches), in a hard hat. Faces +x. */
export function kid(girl) {
  const g = new THREE.Group();
  const skin = mat(0xf0bc90, 14), hair = mat(girl ? 0x4a2414 : 0x24140c, 20), shirt = mat(girl ? 0xe8508a : 0x2a8ae8, 16), white = mat(0xffffff, 60), black = mat(0x14101a, 40);
  cyl(0.42, 0.55, 0.95, shirt, 0, 0.45, 0, g);
  const head = new THREE.Group(); head.position.set(0, 1.45, 0); g.add(head);
  ball(0.68, skin, 0, 0, 0, head, 18);
  ball(0.7, hair, -0.14, 0.12, 0, head, 16);
  if (girl) for (const s of [-1, 1]) { ball(0.3, hair, -0.35, -0.05, s * 0.74, head); ball(0.12, mat(0xffd23a, 60), -0.25, 0.18, s * 0.66, head, 8); }
  else for (let i = 0; i < 6; i++) ball(0.17, hair, 0.34 - Math.abs(i - 2.5) * 0.06, 0.48, (i - 2.5) * 0.17, head, 8);
  for (const s of [-1, 1]) {
    ball(0.13, white, 0.6, 0.02, s * 0.23, head, 10); ball(0.075, black, 0.7, 0.02, s * 0.23, head, 8);
    ball(0.11, mat(0xff9a9a, 8), 0.56, -0.2, s * 0.38, head, 8).scale.set(0.3, 0.7, 1);
    const arm = cyl(0.13, 0.13, 0.9, shirt, 0.4, 0.7, s * 0.5, g, 8); arm.rotation.z = -1.1;
    ball(0.16, skin, 0.8, 0.9, s * 0.48, g, 8);
  }
  const smile = mesh(new THREE.TorusGeometry(0.18, 0.04, 6, 12, Math.PI), black, 0.66, -0.2, 0, head); smile.rotation.set(0, Math.PI / 2, Math.PI);
  mesh(new THREE.SphereGeometry(0.74, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2.3), mat(0xffb020, 90), -0.04, 0.18, 0, head);
  cyl(0.82, 0.82, 0.07, mat(0xffb020, 90), 0.06, 0.55, 0, head, 20);
  g.userData.head = head;
  return g;
}

/** The other driver: a smiling cat in a cap. */
export function cat() {
  const g = new THREE.Group();
  const fur = mat(0x9a9aaa, 10), white = mat(0xffffff, 10), black = mat(0x16121c, 40), pink = mat(0xff8aa8, 10);
  cyl(0.45, 0.6, 0.9, mat(0x18a890, 16), 0, 0.45, 0, g);
  const head = new THREE.Group(); head.position.set(0, 1.4, 0); g.add(head);
  ball(0.7, fur, 0, 0, 0, head, 18);
  ball(0.34, white, 0.48, -0.2, 0, head, 12).scale.set(0.8, 0.75, 1.3);
  ball(0.1, pink, 0.78, -0.1, 0, head, 8);
  for (const s of [-1, 1]) {
    const ear = cone(0.26, 0.5, fur, -0.05, 0.68, s * 0.45, head, 4); ear.rotation.x = s * 0.35;
    ball(0.15, mat(0xd8ff60, 60), 0.6, 0.12, s * 0.27, head, 10); ball(0.07, black, 0.74, 0.12, s * 0.27, head, 8);
    for (const k of [-0.06, 0.06]) box(0.03, 0.025, 0.55, white, 0.7, -0.2 + k, s * 0.6, head);
  }
  g.userData.head = head;
  return g;
}

/** «الريّس هدهد»: the hoopoe foreman who cheers from the side of the yard. Faces +z. */
export function hoopoe() {
  const g = new THREE.Group();
  const tan = mat(0xf09a48, 14), cream = mat(0xffe2b8, 10), black = mat(0x201820, 30), white = mat(0xffffff, 30);
  for (const s of [-1, 1]) { cyl(0.12, 0.12, 0.9, black, s * 0.5, 0.45, 0, g, 6); box(0.7, 0.12, 0.8, black, s * 0.5, 0.06, 0.2, g); }
  const body = new THREE.Group(); body.position.y = 2.1; g.add(body);
  ball(1.35, tan, 0, 0, 0, body, 22).scale.set(1, 1.12, 1);
  ball(0.95, cream, 0, -0.25, 0.55, body, 18);
  // a little orange vest with a whistle
  mesh(new THREE.CylinderGeometry(1.28, 1.36, 0.8, 22, 1, true), mat(0xff6a1a, 40, { side: THREE.DoubleSide }), 0, -0.25, 0, body);
  mesh(new THREE.CylinderGeometry(1.37, 1.39, 0.16, 22, 1, true), mat(0xf4f8a0, 60, { side: THREE.DoubleSide }), 0, -0.3, 0, body);
  const head = new THREE.Group(); head.position.set(0, 1.75, 0.15); body.add(head);
  ball(0.85, tan, 0, 0, 0, head, 20);
  const beak = cone(0.16, 1.5, black, 0, -0.18, 1.45, head, 8); beak.rotation.x = Math.PI / 2 + 0.16;
  for (const s of [-1, 1]) { ball(0.23, white, s * 0.36, 0.14, 0.7, head, 10); ball(0.12, black, s * 0.36, 0.14, 0.9, head, 8); ball(0.04, white, s * 0.4, 0.2, 1.0, head, 6); }
  // the famous crest: a fan of feathers with black tips
  const crest = new THREE.Group(); crest.position.set(0, 0.55, -0.15); head.add(crest);
  for (let i = 0; i < 7; i++) {
    const f = new THREE.Group(); f.rotation.x = 0.35 - i * 0.24; crest.add(f);
    const q = ball(0.18, tan, 0, 0.72, 0, f, 8); q.scale.set(0.75, 3.1, 0.75);
    ball(0.16, white, 0, 1.22, 0, f, 8); ball(0.17, black, 0, 1.43, 0, f, 8);
  }
  const wings = [-1, 1].map((s) => {
    const w = new THREE.Group(); w.position.set(s * 1.15, 0.45, -0.1); body.add(w);
    const p = new THREE.Group(); p.position.set(s * 0.18, -0.65, 0); w.add(p);
    ball(0.75, black, 0, 0, 0, p, 12).scale.set(0.3, 1.25, 0.95);
    for (let k = 0; k < 3; k++) box(0.52, 0.16, 1.25 - k * 0.2, white, 0, 0.35 - k * 0.42, 0, p);
    return w;
  });
  const tail = box(0.75, 0.15, 1.5, black, 0, -0.7, -1.5, body); tail.rotation.x = 0.45;
  g.userData.anim = (t, cheer) => {
    body.position.y = 2.1 + Math.abs(Math.sin(t * (cheer ? 9 : 2.2))) * (cheer ? 1.4 : 0.14);
    wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (cheer ? 1.4 + Math.sin(t * 22) * 0.8 : 0.08 + Math.sin(t * 2.2) * 0.05); });
    head.rotation.z = Math.sin(t * 1.4) * 0.12;
    crest.scale.setScalar(cheer ? 1.15 : 1);
  };
  return g;
}

// ---- the machines -----------------------------------------------------------------------------------------------------------

/** The bulldozer. Local +x is forward; the blade is exactly where the physics pushes. */
export function bulldozer({ paint = 0xffc214, blade = 0xffa012, driver } = {}) {
  const g = new THREE.Group();
  const yellow = mat(paint, 70), dark = mat(0x23232c, 20), steel = mat(0x8d97a8, 90), black = mat(0x141418, 10), edge = mat(blade, 80);
  const links = [];
  for (const s of [-1, 1]) {
    box(5.2, 1.3, 1.1, dark, -0.3, 0.85, s * 1.9, g);
    for (const x of [-2.6, -0.3, 2.0]) { const w = cyl(0.62, 0.62, 1.25, steel, x, 0.72, s * 1.9, g); w.rotation.x = Math.PI / 2; }
    for (let i = 0; i < 20; i++) links.push({ m: box(0.38, 0.22, 1.35, black, 0, 0, s * 1.9, g), i });
    box(4.6, 0.22, 1.35, yellow, -0.4, 1.95, s * 1.95, g);
  }
  box(3.9, 1.1, 2.5, yellow, -0.6, 1.9, 0, g);
  box(1.9, 1.2, 2.0, yellow, 1.5, 2.15, 0, g);
  for (let i = 0; i < 5; i++) box(0.08, 0.9, 0.16, dark, 2.5, 2.15, -0.6 + i * 0.3, g);
  const lamp = mat(0xfff6c0, 90, { emissive: 0xbba840 });
  for (const s of [-1, 1]) ball(0.22, lamp, 2.5, 2.75, s * 0.78, g, 8);
  cyl(0.2, 0.2, 1.9, dark, 1.2, 3.5, 0.65, g, 8);
  cyl(0.3, 0.2, 0.35, black, 1.2, 4.55, 0.65, g, 8);
  // an open cab: two rear posts and a small roof, so the driver is easy to see
  for (const s of [-1, 1]) box(0.18, 2.6, 0.18, dark, -2.35, 3.7, s * 1.1, g);
  box(1.0, 0.26, 2.6, yellow, -2.2, 5.05, 0, g);
  box(0.4, 1.0, 1.5, mat(0x2a2a36, 20), -2.05, 2.9, 0, g);
  const who = driver || kid(false);
  who.position.set(-1.1, 2.4, 0); who.scale.setScalar(1.15); g.add(who);
  const beacon = ball(0.28, mat(0xff8a1a, 90, { emissive: 0xff6a00 }), -2.2, 5.35, 0, g, 10);
  const plate = mesh(new THREE.CylinderGeometry(1.5, 1.5, 7.2, 18, 1, true, Math.PI / 2 - 0.75, 1.5), mat(blade, 80, { side: THREE.DoubleSide }), 1.95, 1.45, 0, g);
  plate.rotation.x = Math.PI / 2;
  box(0.35, 0.35, 7.3, steel, 3.2, 0.25, 0, g);
  for (const s of [-1, 1]) {
    box(3.0, 1.7, 0.5, edge, 4.3, 1.1, s * 3.7, g);
    box(3.0, 0.3, 0.6, steel, 4.3, 0.25, s * 3.7, g);
    const arm = cyl(0.22, 0.22, 3.6, steel, 1.3, 1.25, s * 2.75, g, 8); arm.rotation.z = Math.PI / 2;
    const ram = cyl(0.14, 0.14, 2.2, mat(0xe8eef8, 120), 2.3, 2.05, s * 0.9, g, 8); ram.rotation.z = Math.PI / 2 - 0.45;
  }
  let roll = 0, squash = 0, last = 0;
  g.userData.anim = (t, speed, dt) => {
    roll += speed * dt;
    const L = 4.6, R = 0.72, P = 2 * L + 2 * Math.PI * R;
    for (const { m, i } of links) {
      const d = (((i / 20) * P + roll) % P + P) % P;
      let x, y, rz = 0;
      if (d < L) { x = -L / 2 + d; y = 1.5; }
      else if (d < L + Math.PI * R) { const a = (d - L) / R; x = L / 2 + Math.sin(a) * R; y = 0.78 + Math.cos(a) * R; rz = -a; }
      else if (d < 2 * L + Math.PI * R) { x = L / 2 - (d - L - Math.PI * R); y = 0.1; }
      else { const a = (d - 2 * L - Math.PI * R) / R; x = -L / 2 - Math.sin(a) * R; y = 0.78 - Math.cos(a) * R; rz = Math.PI - a; }
      m.position.set(x - 0.3, y, m.position.z); m.rotation.z = rz;
    }
    beacon.scale.setScalar(1 + Math.max(0, Math.sin(t * 9)) * 0.35);
    // leans back when it pulls away, dips when it stops
    squash += ((speed - last) * 0.02 - squash) * Math.min(1, dt * 8);
    last += (speed - last) * Math.min(1, dt * 6);
    g.rotation.z = Math.max(-0.08, Math.min(0.1, squash));
    g.position.y = speed > 3 ? Math.abs(Math.sin(t * 30)) * 0.07 : 0;
    who.userData.head.rotation.y = Math.sin(t * 1.7) * 0.35;
  };
  return g;
}

// ---- walls, bumpers, targets ------------------------------------------------------------------------------------------------

export function barrier(len, kind, th) {
  const g = new THREE.Group();
  const [a, b] = kind === 'funnel' ? ['#2a8ae8', '#ffffff'] : kind === 'move' ? ['#ff8a1a', '#23232c'] : th.wall;
  const stripes = tex(128, 32, (c, w, h) => {
    c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b;
    for (let x = -h; x < w; x += 32) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + h, 0); c.lineTo(x + h + 14, 0); c.lineTo(x + 14, h); c.fill(); }
  }, [Math.max(1, Math.round(len / 7)), 1]);
  const side = th.night ? new THREE.MeshBasicMaterial({ map: stripes }) : new THREE.MeshPhongMaterial({ map: stripes, shininess: 30 });
  if (kind === 'move' && th.props === 'jungle') {
    // rolling logs in the jungle
    const log = cyl(1.15, 1.15, len, mat(0x8a5a2c, 8), 0, 1.15, 0, g, 12); log.rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) { const end = cyl(0.9, 0.9, 0.1, mat(0xe8c890), s * (len / 2 + 0.03), 1.15, 0, g, 12); end.rotation.z = Math.PI / 2; }
    g.userData.log = log;
    return g;
  }
  box(len, 1.8, 0.9, side, 0, 0.9, 0, g);
  box(len, 0.4, 1.5, mat(0x6a6a74), 0, 0.2, 0, g);
  for (const s of [-1, 1]) { cyl(0.75, 0.85, 2.2, mat(a, 40), s * len / 2, 1.1, 0, g, 10); ball(0.55, mat(b, 60), s * len / 2, 2.4, 0, g, 8); }
  return g;
}

export function bumper(kind, r, i) {
  const g = new THREE.Group();
  if (kind === 'tyre') {
    for (let k = 0; k < 3; k++) { const t = mesh(new THREE.TorusGeometry(r * 0.7, r * 0.3, 8, 18), mat(k === 1 ? 0xe8406a : 0x24242c, 25), 0, r * 0.3 + k * r * 0.5, 0, g); t.rotation.x = Math.PI / 2; }
    ball(r * 0.45, mat(0xffd23a, 90), 0, r * 1.45, 0, g);
  } else if (kind === 'rock') {
    const q = mesh(new THREE.DodecahedronGeometry(r * 1.05, 0), mat(0x8a98b0, 20), 0, r * 0.7, 0, g); q.rotation.set(i, i * 2, 0.3);
    mesh(new THREE.DodecahedronGeometry(r * 0.55, 0), mat(0xf4f8ff, 20), 0.2, r * 1.6, 0, g);
  } else if (kind === 'mushroom') {
    cyl(r * 0.45, r * 0.6, r * 1.4, mat(0xfff0d0), 0, r * 0.7, 0, g);
    mesh(new THREE.SphereGeometry(r * 1.05, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xe8343a, 60), 0, r * 1.2, 0, g);
    for (let k = 0; k < 6; k++) ball(r * 0.17, mat(0xffffff, 20), Math.cos(k) * r * 0.65, r * 1.9, Math.sin(k) * r * 0.65, g, 8);
  } else if (kind === 'neon') {
    cyl(r * 0.85, r, r, mat(0x1a1440, 40), 0, r * 0.5, 0, g, 18);
    for (let k = 0; k < 2; k++) { const t = mesh(new THREE.TorusGeometry(r * 0.82, 0.22, 8, 24), glowMat(k ? 0xff3ad0 : 0x28f0ff, 1.6), 0, r * (1.05 + k * 0.45), 0, g); t.rotation.x = Math.PI / 2; }
  } else if (kind === 'buoy') {
    ball(r, mat(0xe83a3a, 80), 0, r * 0.7, 0, g, 18);
    const t = mesh(new THREE.TorusGeometry(r * 0.95, r * 0.22, 8, 20), mat(0xffffff, 60), 0, r * 0.75, 0, g); t.rotation.x = Math.PI / 2;
    cone(r * 0.35, r, mat(0xffd23a, 60), 0, r * 2, 0, g);
  } else if (kind === 'crystal') {
    for (let k = 0; k < 4; k++) { const c = mesh(new THREE.OctahedronGeometry(r * (k ? 0.5 : 0.85)), mat(0x9ad8ff, 140, { emissive: 0x2a5a9a }), k ? Math.cos(k * 2.1) * r * 0.6 : 0, k ? r * 0.6 : r * 1.1, k ? Math.sin(k * 2.1) * r * 0.6 : 0, g); c.scale.y = 1.7; }
  } else if (kind === 'block') {
    const cols = [0xe8343a, 0x2a8ae8, 0xffc214];
    box(r * 1.6, r * 1.1, r * 1.6, mat(cols[i % 3], 50), 0, r * 0.55, 0, g);
    cyl(r * 0.45, r * 0.45, r * 0.35, mat(cols[i % 3], 50), 0, r * 1.28, 0, g);
    cyl(r * 0.24, r * 0.24, r * 0.2, mat(0xffffff, 50), 0, r * 1.55, 0, g);
  } else if (kind === 'hay') {
    cyl(r, r, r * 1.5, mat(0xe8c048, 6), 0, r * 0.75, 0, g, 16);
    for (const y of [0.35, 1.15]) { const t = mesh(new THREE.TorusGeometry(r * 1.01, 0.12, 6, 24), mat(0x9a6a2a), 0, r * y, 0, g); t.rotation.x = Math.PI / 2; }
  } else {
    cyl(r, r, r * 1.2, mat(0xff4f8a, 60), 0, r * 0.6, 0, g, 20);
    cyl(r * 1.08, r * 1.08, r * 0.25, mat(0xffffff, 60), 0, r * 1.28, 0, g, 20);
    ball(r * 0.4, mat(0xffd23a, 90), 0, r * 1.55, 0, g);
  }
  return g;
}

const lathe = (pts) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 14);
export function pin(kind) {
  const g = new THREE.Group();
  if (kind === 'crate') {
    const wood = mat(0xd8a050, 10), rim = mat(0x8a5a2a, 10);
    box(3, 3, 3, wood, 0, 1.5, 0, g);
    for (const y of [0.15, 2.85]) { box(3.15, 0.35, 3.15, rim, 0, y, 0, g); }
    for (const [x, z] of [[-1.45, -1.45], [1.45, -1.45], [-1.45, 1.45], [1.45, 1.45]]) box(0.35, 3.05, 0.35, rim, x, 1.52, z, g);
  } else if (kind === 'urn') {
    mesh(lathe([[0.01, 0], [0.8, 0], [1.45, 1.3], [1.25, 2.4], [0.6, 2.9], [0.6, 3.3], [0.95, 3.6], [0.01, 3.6]]), mat(0xd8703a, 40), 0, 0, 0, g);
    const t = mesh(new THREE.TorusGeometry(1.4, 0.16, 6, 20), mat(0x1a8aa0, 60), 0, 1.5, 0, g); t.rotation.x = Math.PI / 2;
  } else {
    mesh(lathe([[0.01, 0], [0.75, 0], [1.15, 1.3], [0.55, 2.7], [0.5, 3.1], [0.75, 3.7], [0.55, 4.25], [0.01, 4.35]]), mat(0xfffaf0, 90), 0, 0, 0, g);
    for (const y of [2.65, 2.95]) { const t = mesh(new THREE.TorusGeometry(0.56, 0.1, 6, 16), mat(0xe8343a, 60), 0, y, 0, g); t.rotation.x = Math.PI / 2; }
  }
  return g;
}

/** The giant things to roll into a socket (radius 1, scaled to size). */
export function bigBall(kind) {
  const g = new THREE.Group();
  const spin = new THREE.Group(); g.add(spin);
  const look = { boulder: [0xa87868, 10], snow: [0xf6faff, 30], moon: [0xb8bccc, 10], bowl: [0x3a2a8a, 140], gold: [0xffc214, 150] }[kind];
  const geo = kind === 'boulder' || kind === 'moon' ? new THREE.IcosahedronGeometry(1, 1) : new THREE.SphereGeometry(1, 24, 18);
  mesh(geo, mat(look[0], look[1], kind === 'gold' ? { emissive: 0x5a3a00 } : { flatShading: kind === 'boulder' || kind === 'moon' }), 0, 0, 0, spin);
  const dot = (a, b, r, c) => { const d = new THREE.Vector3(Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)); ball(r, mat(c, 30), d.x * 0.93, d.y * 0.93, d.z * 0.93, spin, 8); };
  if (kind === 'bowl') { dot(0.2, 1.1, 0.15, 0x14102a); dot(0.9, 1.15, 0.15, 0x14102a); dot(0.5, 0.75, 0.15, 0x14102a); for (let i = 0; i < 5; i++) dot(i * 2.4, -0.2, 0.12, 0xff5ac8); }
  else if (kind === 'gold') { for (const y of [-0.45, 0.45]) { const t = mesh(new THREE.TorusGeometry(0.9, 0.09, 8, 28), mat(0x1a8aa0, 90), 0, y, 0, spin); t.rotation.x = Math.PI / 2; } for (let i = 0; i < 6; i++) dot(i * 1.05, 0, 0.16, 0xe8343a); }
  else for (let i = 0; i < 12; i++) dot(i * 2.4, Math.sin(i * 1.7), 0.13 + (i % 3) * 0.04, kind === 'snow' ? 0xcfe4ff : kind === 'moon' ? 0x80849a : 0x7a5448);
  g.userData.spin = spin;
  return g;
}

export function snowman() {
  const g = new THREE.Group();
  const white = mat(0xffffff, 20), black = mat(0x202028, 20);
  ball(2.4, white, 0, 2, 0, g, 18); ball(1.7, white, 0, 5, 0, g, 18); ball(1.15, white, 0, 7.2, 0, g, 16);
  for (const s of [-1, 1]) { ball(0.17, black, s * 0.4, 7.5, 1.02, g, 8); const arm = cyl(0.13, 0.13, 2.8, mat(0x6a4322), s * 2.4, 5.4, 0, g, 6); arm.rotation.z = -s * 1.0; }
  const nose = cone(0.22, 1.1, mat(0xff8a1a, 40), 0, 7.2, 1.5, g, 8); nose.rotation.x = Math.PI / 2;
  const scarf = mesh(new THREE.TorusGeometry(1.15, 0.28, 8, 20), mat(0xe8343a, 20), 0, 6.25, 0, g); scarf.rotation.x = Math.PI / 2;
  cyl(0.8, 0.8, 1.1, black, 0, 8.6, 0, g); cyl(1.25, 1.25, 0.15, black, 0, 8.05, 0, g);
  return g;
}

// ---- scenery ----------------------------------------------------------------------------------------------------------------

function palm(g, x, z, s) {
  const p = new THREE.Group(); p.position.set(x, 0, z); p.scale.setScalar(s); g.add(p);
  for (let i = 0; i < 6; i++) cyl(0.45 - i * 0.03, 0.55 - i * 0.03, 1.6, mat(i % 2 ? 0x9a6a3a : 0x8a5a30), Math.sin(i * 0.35) * 0.5, 0.8 + i * 1.5, 0, p, 7);
  for (let k = 0; k < 7; k++) {
    const leaf = new THREE.Group(); leaf.position.set(0.5, 9.3, 0); leaf.rotation.y = (k / 7) * Math.PI * 2; p.add(leaf);
    const b = ball(1, mat(k % 2 ? 0x2f9a48 : 0x3cae52, 30), 2.4, -0.4, 0, leaf, 8); b.scale.set(2.7, 0.16, 0.75); b.rotation.z = -0.28;
  }
}
const rock = (g, color, x, y, z, s, k) => { const r = mesh(new THREE.DodecahedronGeometry(s, 0), mat(color, 8), x, y, z, g); r.rotation.set(rnd(k) * 3, rnd(k + 1) * 3, rnd(k + 2) * 3); return r; };

const PROPS = {
  quarry(g, x, z, k, th) {
    if (k % 7 === 3) { cyl(0.18, 1.2, 3.2, mat(0xff7a1a, 40), x, 1.6, z, g, 10); cyl(0.62, 0.75, 0.6, mat(0xffffff, 40), x, 1.6, z, g, 10); }
    else if (k % 11 === 5) palm(g, x, z, 0.9 + rnd(k) * 0.3);
    else for (let i = 0; i < 4; i++) { const s = 1.4 + rnd(k + i) * 2.4; rock(g, i % 2 ? th.rock : 0xd08a70, x + (rnd(k + i + 9) - 0.5) * 7, s * 0.5, z + (rnd(k + i + 5) - 0.5) * 7, s, k + i); }
  },
  salt(g, x, z, k) {
    if (k % 5 === 0) palm(g, x, z, 0.9 + rnd(k) * 0.4);
    else { cyl(3 + rnd(k) * 3, 3 + rnd(k) * 3.4, 0.5, mat(0xf6fbfc, 60), x, 0.1, z, g, 12); for (let i = 0; i < 5; i++) { const c = mesh(new THREE.OctahedronGeometry(0.6 + rnd(k + i)), mat(i % 2 ? 0xffffff : 0xffd8e4, 120), x + (rnd(k + i) - 0.5) * 5, 1, z + (rnd(k + i + 2) - 0.5) * 5, g); c.scale.y = 2; c.rotation.z = (rnd(i + k) - 0.5) * 0.6; } }
  },
  candy(g, x, z, k) {
    const col = [0xff4f8a, 0x3ac0ff, 0xffd23a, 0x8a5aff, 0x4ad86a][k % 5];
    if (k % 3 === 0) { cyl(0.35, 0.35, 8, mat(0xffffff, 40), x, 4, z, g, 8); const d = cyl(3, 3, 1, mat(col, 80), x, 9.5, z, g, 24); d.rotation.x = 1.1; const s = mesh(new THREE.TorusGeometry(1.7, 0.35, 8, 24), mat(0xffffff, 60), x, 9.8, z + 0.45, g); s.rotation.x = -0.47; }
    else if (k % 3 === 1) { cone(2.6, 4, mat(0xe0a050, 10), x, 2, z, g, 16).rotation.x = Math.PI; ball(2.8, mat(col, 40), x, 5, z, g, 16); ball(0.7, mat(0xe8343a, 90), x, 8, z, g, 10); }
    else for (let i = 0; i < 3; i++) { const t = mesh(new THREE.TorusGeometry(1.8, 0.85, 10, 20), mat(i % 2 ? col : 0xffffff, 60), x + (i - 1) * 1.2, 1 + i * 1.5, z, g); t.rotation.x = Math.PI / 2; }
  },
  snow(g, x, z, k) {
    if (k % 9 === 4) { const m = snowman(); m.position.set(x, 0, z); m.scale.setScalar(0.8); g.add(m); }
    else if (k % 4 === 1) ball(3 + rnd(k) * 3, mat(0xffffff, 10), x, -0.5, z, g, 14).scale.y = 0.55;
    else { const s = 0.8 + rnd(k) * 0.6; cyl(0.5 * s, 0.6 * s, 2 * s, mat(0x7a5232), x, s, z, g, 8); for (let i = 0; i < 3; i++) { cone((3.4 - i * 0.8) * s, 3.2 * s, mat(0x2a7a5a, 8), x, (3 + i * 2) * s, z, g, 10); cone((1.7 - i * 0.4) * s, 1.5 * s, mat(0xffffff, 8), x, (3.9 + i * 2) * s, z, g, 10); } }
  },
  jungle(g, x, z, k) {
    if (k % 3 === 0) palm(g, x, z, 1 + rnd(k) * 0.5);
    else { for (let i = 0; i < 4; i++) ball(1.8 + rnd(k + i) * 1.7, mat([0x2f8a3a, 0x3aa848, 0x1f6a34][i % 3], 6), x + (rnd(k + i) - 0.5) * 6, 1.4 + rnd(k + i + 3) * 2, z + (rnd(k + i + 7) - 0.5) * 6, g, 10); if (k % 2) for (let i = 0; i < 4; i++) ball(0.5, mat(i % 2 ? 0xff5a8a : 0xffd23a, 30), x + (rnd(i + k) - 0.5) * 7, 4 + rnd(i) * 1.5, z + (rnd(i + k + 4) - 0.5) * 7, g, 8); }
  },
  city(g, x, z, k) {
    const h = 5 + rnd(k) * 12;
    box(6, h, 6, mat(0x1c1848, 30), x, h / 2, z, g);
    const col = [0x28f0ff, 0xff3ad0, 0xffe040, 0x7aff70][k % 4];
    for (let y = 2; y < h - 1; y += 2.2) for (const s of [-1.6, 0, 1.6]) if (rnd(k + y + s) > 0.35) box(0.9, 1, 6.1, glowMat(col, 1.1), x + s, y, z, g);
    box(6.4, 0.3, 6.4, glowMat(col, 1.5), x, h + 0.15, z, g);
  },
  shore(g, x, z, k) {
    if (k % 6 === 0) palm(g, x, z, 1 + rnd(k) * 0.3);
    else if (k % 6 === 2) { const col = [0xe8343a, 0x2a8ae8, 0xffb020][k % 3]; cyl(0.2, 0.2, 7, mat(0xffffff), x, 3.5, z, g, 6); for (let i = 0; i < 8; i++) { const s = mesh(new THREE.ConeGeometry(4.2, 1.8, 3, 1, false, i * (Math.PI / 4), Math.PI / 4), mat(i % 2 ? col : 0xffffff, 40), x, 7.4, z, g); s.rotation.z = 0.08; } }
    else if (k % 6 === 4) { ball(1.6, mat(0xffffff, 60), x, 1.6, z, g, 16); for (let i = 0; i < 3; i++) mesh(new THREE.SphereGeometry(1.63, 6, 12, i * 2.09, 0.6), mat([0xe8343a, 0x2a8ae8, 0xffc214][i], 60), x, 1.6, z, g); }
    else { for (let i = 0; i < 3; i++) cone(0.9, 1.1, mat(i % 2 ? 0xffb0c0 : 0xfff0d8, 70), x + (rnd(k + i) - 0.5) * 7, 0.4, z + (rnd(k + i + 5) - 0.5) * 7, g, 9).rotation.z = 1.4; const t = mesh(new THREE.TorusGeometry(3.4, 0.3, 6, 20, Math.PI), mat(0xffffff, 10), x, 0.2, z, g); t.rotation.x = -Math.PI / 2; }
  },
  volcano(g, x, z, k, th) {
    if (k % 8 === 2) { cone(6, 8, mat(0x4a2a30, 8), x, 4, z, g, 9); cyl(1.6, 2.2, 0.6, glowMat(0xff6a10, 1.8), x, 7.4, z, g, 9); for (let i = 0; i < 3; i++) { const l = box(0.5, 6, 0.3, glowMat(0xff8a10, 1.4), x + Math.cos(i * 2) * 3, 3.6, z + Math.sin(i * 2) * 3, g); l.rotation.set(Math.sin(i * 2) * -0.6, 0, Math.cos(i * 2) * 0.6); } }
    else { for (let i = 0; i < 4; i++) { const s = 1.4 + rnd(k + i) * 2.4; rock(g, th.rock, x + (rnd(k + i) - 0.5) * 7, s * 0.5, z + (rnd(k + i + 5) - 0.5) * 7, s, k + i); } cyl(2.5, 2.8, 0.25, glowMat(0xff5a10, 1.3), x + 2, 0.1, z - 2, g, 10); }
  },
  moon(g, x, z, k, th) {
    if (k % 7 === 1) { cyl(4, 4, 2, mat(0xe8ecf8, 60), x, 1, z, g, 20); mesh(new THREE.SphereGeometry(3.8, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x9ad8ff, 140, { transparent: true, opacity: 0.6, emissive: 0x16345a }), x, 2, z, g); ball(0.4, glowMat(0xff4a4a, 2), x, 6.1, z, g, 8); }
    else if (k % 7 === 4) { cone(1.5, 5, mat(0xe8ecf8, 60), x, 5, z, g, 14); cyl(1.5, 1.5, 3, mat(0xe8ecf8, 60), x, 1.6, z, g, 14); ball(0.7, mat(0x3a8aff, 120), x, 3, z + 1.2, g, 10); for (let i = 0; i < 3; i++) { const f = box(0.25, 2, 1.6, mat(0xe8343a, 40), x + Math.cos(i * 2.09) * 1.8, 1, z + Math.sin(i * 2.09) * 1.8, g); f.rotation.y = -i * 2.09; } }
    else { const t = mesh(new THREE.TorusGeometry(2 + rnd(k) * 2.5, 0.7, 6, 18), mat(th.rock, 6), x, 0.1, z, g); t.rotation.x = Math.PI / 2; rock(g, th.rock, x + 3, 0.7, z + 3, 1 + rnd(k), k); }
  },
  toys(g, x, z, k) {
    const col = [0xe8343a, 0x2a8ae8, 0xffc214, 0x3ac860, 0x9a52f0];
    if (k % 5 === 0) { for (let i = 0; i < 4; i++) { const t = mesh(new THREE.TorusGeometry(2.6 - i * 0.5, 0.55, 8, 20), mat(col[(k + i) % 5], 50), x, 0.6 + i * 1.05, z, g); t.rotation.x = Math.PI / 2; } }
    else if (k % 5 === 2) { ball(2.6, mat(col[k % 5], 70), x, 2.6, z, g, 18); const t = mesh(new THREE.TorusGeometry(2.62, 0.3, 8, 28), mat(0xffffff, 60), x, 2.6, z, g); t.rotation.x = 1.2; }
    else for (let i = 0; i < 3; i++) { const b = box(3, 3, 3, mat(col[(k + i) % 5], 30), x + (i === 2 ? 1.6 : i * 3.2), i === 2 ? 4.5 : 1.5, z, g); b.rotation.y = (rnd(k + i) - 0.5) * 0.5; ball(0.75, mat(0xffffff, 30), b.position.x, b.position.y + 1.4, z, g, 10).scale.y = 0.4; }
  },
  farm(g, x, z, k) {
    if (k % 13 === 6) { box(9, 6, 7, mat(0xc8343a, 10), x, 3, z, g); const r = cyl(5, 5, 9.6, mat(0x7a2a2a, 10), x, 6, z, g, 3); r.rotation.z = Math.PI / 2; r.rotation.x = -Math.PI / 2; box(2.6, 3.6, 7.1, mat(0xfff0d0, 10), x, 1.8, z, g); }
    else if (k % 3 === 0) { const s = 0.9 + rnd(k) * 0.4; cyl(0.5, 0.7, 4 * s, mat(0x7a5232), x, 2 * s, z, g, 8); ball(3 * s, mat(0x4aa83a, 6), x, 5.5 * s, z, g, 12); for (let i = 0; i < 6; i++) ball(0.42, mat(0xe8343a, 60), x + Math.cos(i * 1.9) * 2.6 * s, 5.5 * s + Math.sin(i * 2.7) * 1.6, z + Math.sin(i * 1.9) * 2.6 * s, g, 8); }
    else if (k % 3 === 1) { for (let i = 0; i < 12; i++) { const px = x + (i % 4) * 2 - 3, pz = z + Math.floor(i / 4) * 2 - 2; cyl(0.12, 0.12, 3, mat(0x5a8a2a), px, 1.5, pz, g, 5); const f = cyl(0.8, 0.8, 0.2, mat(0xffd23a, 10), px, 3.2, pz, g, 10); f.rotation.x = 0.8; ball(0.35, mat(0x6a3a14), px, 3.32, pz + 0.14, g, 6); } }
    else { const h = cyl(2, 2, 3, mat(0xe8c048, 6), x, 2, z, g, 16); h.rotation.z = Math.PI / 2; const t = mesh(new THREE.TorusGeometry(2.02, 0.15, 6, 24), mat(0x9a6a2a), x, 2, z, g); t.rotation.y = Math.PI / 2; }
  },
  pyramid(g, x, z, k) {
    if (k % 5 === 0) { const s = 5 + rnd(k) * 3.5; const p = cone(s, s * 1.15, mat(0xe0b060, 10), x, s * 0.57, z, g, 4); p.rotation.y = Math.PI / 4; const tip = cone(s * 0.2, s * 0.23, mat(0xffd23a, 120), x, s * 1.04, z, g, 4); tip.rotation.y = Math.PI / 4; }
    else if (k % 5 === 2) { box(3, 1.2, 3, mat(0xc89048), x, 0.6, z, g); cyl(0.5, 1.2, 9, mat(0xf0cc88, 20), x, 5.5, z, g, 4); cone(0.75, 1.4, mat(0xffd23a, 120), x, 10.6, z, g, 4); }
    else if (k % 5 === 3) palm(g, x, z, 1);
    else { cyl(1.5, 1.7, 7 + rnd(k) * 3, mat(0xf0d098, 10), x, 4, z, g, 10); for (const y of [2, 5]) cyl(1.78, 1.78, 0.5, mat(0x1a8aa0, 60), x, y, z, g, 10); box(4, 0.8, 4, mat(0xc89048), x, 8.6 + rnd(k), z, g); }
  },
};

/** Things standing all round the long yard. */
export function scenery(th, hw, hh, seed) {
  const g = new THREE.Group();
  const make = PROPS[th.props];
  let k = seed * 17;
  for (const s of [-1, 1]) for (let z = -hh - 4; z <= hh + 14; z += 12.5) { k++; make(g, s * (hw + 11 + rnd(k) * 5), z + (rnd(k + 2) - 0.5) * 5, k, th); k++; make(g, s * (hw + 27 + rnd(k) * 9), z + 6, k, th); k++; make(g, s * (hw + 45 + rnd(k) * 10), z + 2, k, th); }
  for (let x = -hw; x <= hw; x += 14) { k++; make(g, x + rnd(k) * 4, -hh - 14 - rnd(k + 1) * 8, k, th); k++; make(g, x, hh + 17 + rnd(k) * 9, k, th); k++; make(g, x + 7, -hh - 34, k, th); }
  return g;
}
