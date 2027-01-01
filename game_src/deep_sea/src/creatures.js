// The creatures of «أسماك الأعماق», drawn with care: a smooth body with a painted skin (dark back, pale belly, stripes,
// spots, gills), big friendly eyes that sit on the skin, a smile, curved fins and a tail on a bone so it can swim.
// A fish is 1 long and faces +z. Also the giants that glide far behind, and the coral towers that fill the water.
import * as THREE from 'three';

const skins = new Map();
const mats = new Map();
const lam = (c, extra = '') => {
  const k = `${c}${extra}`;
  if (!mats.has(k)) mats.set(k, new THREE.MeshPhongMaterial({ color: c, shininess: 60, specular: 0x557799, side: extra ? THREE.DoubleSide : THREE.FrontSide }));
  return mats.get(k);
};
const flat = (c) => { const k = `b${c}`; if (!mats.has(k)) mats.set(k, new THREE.MeshBasicMaterial({ color: c })); return mats.get(k); };
const hex = (c) => `#${c.toString(16).padStart(6, '0')}`;

/** The painted skin: across = round the body (belly at the edges, back in the middle), up = tail to nose. */
function skin(key, P) {
  if (skins.has(key)) return skins.get(key);
  const W = 256, H = 256;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const gr = g.createLinearGradient(0, 0, W, 0);
  const stops = [[0, P.belly], [0.16, P.belly], [0.26, P.side ?? P.body], [0.38, P.body], [0.5, P.back ?? P.body]];
  for (const [at, c] of stops) { gr.addColorStop(at, hex(c)); gr.addColorStop(1 - at, hex(c)); }
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const both = (draw) => { for (const x of [0.27, 0.73]) draw(x * W, x < 0.5 ? 1 : -1); };
  const y = (v) => (1 - v) * H; // v: 0 at the tail, 1 at the nose
  // scales
  g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 2;
  for (let row = 0; row < 18; row++) for (let col = 0; col < 16; col++) { g.beginPath(); g.arc(col * 16 + (row % 2) * 8 + 30, y(0.16 + row * 0.03), 8, 0.1, Math.PI - 0.1); g.stroke(); }
  if (P.stripe !== undefined) both((x, s) => { g.fillStyle = hex(P.stripe); g.beginPath(); g.ellipse(x + s * 14, y(0.42), 9, H * 0.4, 0, 0, 7); g.fill(); });
  if (P.bands) for (const [v, t] of P.bands) { g.fillStyle = hex(P.bandColor); g.fillRect(0, y(v) - t / 2, W, t); }
  if (P.waves) both((x) => { g.strokeStyle = hex(P.waves); g.lineWidth = 7; g.lineCap = 'round'; for (let k = 0; k < 8; k++) { const yy = y(0.2 + k * 0.08); g.beginPath(); g.moveTo(x - 10, yy); g.quadraticCurveTo(x + 10, yy - 14, x + 34, yy + 2); g.stroke(); } });
  if (P.spots !== undefined) { g.fillStyle = hex(P.spots); for (let i = 0; i < 70; i++) { const x = 60 + ((i * 97) % 136); g.beginPath(); g.arc(x, y(0.08 + ((i * 53) % 70) / 100), 2.5 + (i % 3) * 1.8, 0, 7); g.fill(); } }
  // gill line and a rosy cheek
  both((x, s) => {
    g.strokeStyle = 'rgba(10,20,40,.35)'; g.lineWidth = 4;
    if (P.gills) for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x - 24, y(0.6 - k * 0.035)); g.quadraticCurveTo(x, y(0.57 - k * 0.035), x + 24, y(0.6 - k * 0.035)); g.stroke(); }
    else { g.beginPath(); g.moveTo(x - 40, y(0.7)); g.quadraticCurveTo(x, y(0.56), x + 40, y(0.7)); g.stroke(); }
    if (P.cheek !== false) { const r = g.createRadialGradient(x - s * 8, y(0.76), 1, x - s * 8, y(0.76), 17); r.addColorStop(0, 'rgba(255,110,140,.75)'); r.addColorStop(1, 'rgba(255,110,140,0)'); g.fillStyle = r; g.fillRect(x - 30, y(0.76) - 20, 60, 40); }
  });
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const m = new THREE.MeshPhongMaterial({ map: t, shininess: 75, specular: 0x6688aa, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.18 });
  skins.set(key, m);
  return m;
}

/** A radius along the body, from the tail (0) to the nose (1), smoothed through the given points. */
function profile(points) {
  const curve = new THREE.SplineCurve(points.map(([v, r]) => new THREE.Vector2(v, r)));
  const fine = curve.getPoints(80);
  return (v) => {
    for (let i = 1; i < fine.length; i++) if (fine[i].x >= v) { const a = fine[i - 1], b = fine[i]; return a.y + (b.y - a.y) * ((v - a.x) / (b.x - a.x || 1)); }
    return fine[fine.length - 1].y;
  };
}

/** The body: a turned shape, then squeezed sideways (sx) and made taller or flatter (sy). */
function body(P, key, shape, len, sx, sy) {
  const R = profile(shape);
  const pts = [];
  for (let i = 0; i <= 26; i++) { const v = i / 26; pts.push(new THREE.Vector2(Math.max(0.002, R(v)), (v - 0.5) * len)); }
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.rotateX(Math.PI / 2);
  geo.scale(sx, sy, 1);
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, skin(key, P));
  return { mesh: m, at: (v) => ({ z: (v - 0.5) * len, rx: R(v) * sx, ry: R(v) * sy }) };
}

/** A flat curved fin drawn in the side plane. `pts` is a list of [z, y] with curve controls: [cz, cy, z, y]. */
function blade(color, start, curves, thick = 0.012) {
  const s = new THREE.Shape();
  s.moveTo(start[0], start[1]);
  for (const c of curves) s.quadraticCurveTo(c[0], c[1], c[2], c[3]);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 8 });
  geo.translate(0, 0, -thick / 2);
  geo.rotateY(-Math.PI / 2); // the shape's x becomes the fish's z
  return new THREE.Mesh(geo, lam(color, 'd'));
}

function ball(g, m, x, y, z, r, sx = 1, sy = 1, sz = 1) {
  const o = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), m);
  o.position.set(x, y, z); o.scale.set(sx, sy, sz); g.add(o);
  return o;
}

/** Big eyes sitting on the skin, looking forward, with a sparkle. `brow` gives a hunter its look. */
function eyes(g, b, v, up, r, brow) {
  const p = b.at(v);
  for (const s of [-1, 1]) {
    const x = s * p.rx * Math.sqrt(Math.max(0.1, 1 - up * up)) * 0.92;
    const y = up * p.ry;
    ball(g, flat(0xffffff), x, y, p.z, r, 0.55, 1, 1);
    ball(g, flat(0x10182a), x + s * r * 0.4, y - r * 0.05, p.z + r * 0.22, r * 0.62, 0.55, 1, 1);
    ball(g, flat(0xffffff), x + s * r * 0.72, y + r * 0.28, p.z + r * 0.4, r * 0.2);
    if (brow) { const w = new THREE.Mesh(new THREE.BoxGeometry(r * 0.3, r * 0.3, r * 2), lam(brow)); w.position.set(x + s * r * 0.45, y + r * 1.05, p.z); w.rotation.x = 0.35; g.add(w); }
  }
}

/** A smile round the nose, and teeth for a hunter. */
function mouth(g, b, v, down, teeth) {
  const p = b.at(v);
  for (const s of [-1, 1]) {
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(s * p.rx * 1.02, -p.ry * down + p.ry * 0.14, p.z - 0.05), new THREE.Vector3(s * p.rx * 0.95, -p.ry * down - p.ry * 0.16, p.z + 0.02), new THREE.Vector3(s * p.rx * 0.2, -p.ry * down, p.z + 0.11));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.009, 5), flat(0x3a1a2a)));
    for (let k = 0; k < teeth; k++) {
      const q = curve.getPoint(0.15 + (k / teeth) * 0.75);
      const t = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.045, 4), flat(0xffffff));
      t.position.set(q.x + s * 0.004, q.y - 0.016, q.z); t.rotation.x = Math.PI; g.add(t);
    }
  }
}

function tailBone(z, color, w, h, fork) {
  const bone = new THREE.Bone();
  bone.position.z = z;
  bone.add(blade(color, [0.05, 0.03], [[-w * 0.4, h * 0.25, -w, h], [-w * (1 - fork), h * 0.35, -w * (1 - fork), 0], [-w * (1 - fork), -h * 0.35, -w, -h * 0.85], [-w * 0.4, -h * 0.2, 0.05, -0.03]], 0.02));
  return bone;
}

const SHAPES = {
  plain: [[0, 0.05], [0.12, 0.12], [0.35, 0.34], [0.6, 0.48], [0.8, 0.4], [0.93, 0.23], [1, 0.02]],
  chunky: [[0, 0.07], [0.12, 0.16], [0.35, 0.4], [0.6, 0.52], [0.8, 0.46], [0.94, 0.3], [1, 0.05]],
  slim: [[0, 0.03], [0.15, 0.1], [0.4, 0.3], [0.65, 0.34], [0.84, 0.24], [1, 0.02]],
  torpedo: [[0, 0.025], [0.14, 0.07], [0.38, 0.3], [0.62, 0.44], [0.8, 0.34], [0.93, 0.16], [1, 0.01]],
  disc: [[0, 0.04], [0.14, 0.12], [0.32, 0.42], [0.55, 0.52], [0.74, 0.36], [0.86, 0.14], [1, 0.035]],
};

export const LOOKS = {
  player: { shape: 'plain', sx: 0.5, sy: 0.6, body: 0x1e78e8, back: 0x0e4ab0, side: 0x34a0ff, belly: 0xeef8ff, stripe: 0xffd21e, fin: 0xffc414, eye: 0.11 },
  damsel: { shape: 'chunky', sx: 0.42, sy: 0.62, body: 0x26cfe4, back: 0x1688d0, belly: 0xd8fcff, fin: 0x1a7ae0, eye: 0.11 },
  sardine: { shape: 'slim', sx: 0.42, sy: 0.46, body: 0x9ec0e0, back: 0x3a6a98, belly: 0xffffff, fin: 0x88b0d4, eye: 0.085, cheek: false },
  mackerel: { shape: 'slim', sx: 0.45, sy: 0.55, body: 0x3aa8a0, back: 0x146868, belly: 0xf0fbf8, waves: 0x0a3a4a, fin: 0x2a8a90, eye: 0.085, fork: 0.7 },
  grouper: { shape: 'chunky', sx: 0.55, sy: 0.68, body: 0xc8783a, back: 0x8a4a24, belly: 0xf4d8a8, spots: 0x5a2a14, fin: 0xa85a2a, eye: 0.09, brow: 0x6a3418, teeth: 4, cheek: false },
  barracuda: { shape: 'slim', sx: 0.3, sy: 0.33, len: 1.5, body: 0xb8cce0, back: 0x4a6a88, belly: 0xffffff, bands: [[0.3, 9], [0.42, 9], [0.54, 9]], bandColor: 0x5a7a9a, fin: 0x6a8aa8, eye: 0.065, brow: 0x34506a, teeth: 5, cheek: false, fork: 0.65 },
  tuna: { shape: 'torpedo', sx: 0.55, sy: 0.66, body: 0x2454b8, back: 0x0c2a6a, belly: 0xe4ecf6, stripe: 0xffd23a, fin: 0x1c449a, eye: 0.085, fork: 0.82 },
  shark: { shape: 'torpedo', sx: 0.46, sy: 0.5, len: 1.25, body: 0x6f8fae, back: 0x45617e, belly: 0xffffff, gills: true, fin: 0x5a7896, eye: 0.06, brow: 0x34485c, teeth: 6, cheek: false, fork: 0.6 },
  lantern: { shape: 'chunky', sx: 0.45, sy: 0.58, body: 0x4a3c8c, back: 0x241a5a, belly: 0x8a7ad0, fin: 0x6a54c0, eye: 0.14, cheek: false, glow: 0x6af4ff },
  angler: { shape: 'chunky', sx: 0.7, sy: 0.72, body: 0x6a3a5a, back: 0x3a1a34, belly: 0xa87090, spots: 0x2a1024, fin: 0x52264a, eye: 0.08, brow: 0x200c1a, teeth: 7, cheek: false },
  tilapia: { shape: 'chunky', sx: 0.42, sy: 0.64, body: 0x8ab06a, back: 0x4a7048, belly: 0xfff4d8, bands: [[0.35, 10], [0.48, 10], [0.6, 10]], bandColor: 0x4a6a48, fin: 0xff7a5a, eye: 0.1 },
  catfish: { shape: 'plain', sx: 0.52, sy: 0.5, body: 0x8a7a6a, back: 0x4a3e34, belly: 0xf0e4d0, fin: 0x6a5a4a, eye: 0.08, whiskers: true },
  catfishbig: { shape: 'chunky', sx: 0.58, sy: 0.56, body: 0x6a5a6a, back: 0x342a3a, belly: 0xd8c8c8, fin: 0x54405a, eye: 0.075, brow: 0x201420, teeth: 4, whiskers: true, cheek: false },
  rival1: { shape: 'chunky', sx: 0.45, sy: 0.65, body: 0xff8a2a, back: 0xd85a10, belly: 0xfff0d0, fin: 0xffd23a, eye: 0.13 },
  rival2: { shape: 'chunky', sx: 0.45, sy: 0.65, body: 0x6ac83a, back: 0x3a8a20, belly: 0xf0ffd8, fin: 0xb8e83a, eye: 0.13 },
  rival3: { shape: 'chunky', sx: 0.45, sy: 0.65, body: 0x9a5ae8, back: 0x6a30b8, belly: 0xf0e0ff, fin: 0xd88aff, eye: 0.13 },
  rival4: { shape: 'chunky', sx: 0.45, sy: 0.65, body: 0xff4a6a, back: 0xc81a4a, belly: 0xffe0e8, fin: 0xff9ab0, eye: 0.13 },
  baby: { shape: 'chunky', sx: 0.5, sy: 0.68, body: 0xff9a3a, back: 0xe86a10, belly: 0xfff4e0, bands: [[0.72, 16], [0.4, 16]], bandColor: 0xffffff, fin: 0xffb040, eye: 0.17 },
  dragon: { shape: 'plain', sx: 0.5, sy: 0.6, body: 0xffc830, back: 0xe89010, side: 0xffd850, belly: 0xfff4c0, stripe: 0xff5a4a, fin: 0xff5a4a, eye: 0.12 },
  butterfly: { shape: 'disc', sx: 0.24, sy: 0.82, body: 0xffdc1e, back: 0xffb810, belly: 0xfffbe0, bands: [[0.79, 20], [0.45, 9], [0.33, 9]], bandColor: 0x1a2030, fin: 0xff9a10, eye: 0.085 },
};

/** Any finned fish. Returns { root, tail }. */
export function fishOf(kind) {
  const L = LOOKS[kind] || LOOKS.damsel;
  const len = L.len ?? 1;
  const root = new THREE.Group();
  const b = body(L, kind, SHAPES[L.shape], len, L.sx, L.sy);
  root.add(b.mesh);
  const nose = len / 2;
  const top = (v) => b.at(v).ry;
  const tall = kind === 'shark' ? 0.34 : kind === 'butterfly' ? 0.16 : 0.17;
  // dorsal fin: tall and swept for the shark, a soft crest for the others
  const d0 = (0.62 - 0.5) * len, d1 = (0.3 - 0.5) * len;
  root.add(blade(L.fin, [d0, top(0.62) * 0.92], kind === 'shark'
    ? [[d0 - 0.05, top(0.6) + tall, d0 - 0.24, top(0.5) + tall], [d0 - 0.16, top(0.45) + 0.08, d1 + 0.05, top(0.35) * 0.85]]
    : [[d0 - 0.08, top(0.6) + tall * 1.25, (d0 + d1) / 2 - 0.08, top(0.46) + tall], [d1, top(0.32) + tall * 0.6, d1, top(0.3) * 0.8]], 0.022));
  root.add(blade(L.fin, [(0.4 - 0.5) * len, -top(0.4) * 0.9], [[(0.34 - 0.5) * len, -top(0.34) - 0.13, (0.2 - 0.5) * len, -top(0.24) - 0.1], [(0.24 - 0.5) * len, -top(0.24), (0.22 - 0.5) * len, -top(0.22) * 0.75]]));
  for (const s of [-1, 1]) {
    const p = b.at(0.6);
    const fin = blade(L.fin, [0.02, 0.02], [[-0.08, 0.02, -0.22, -0.08], [-0.12, -0.12, 0.02, -0.05]]);
    fin.position.set(s * p.rx * 0.98, -p.ry * 0.3, p.z);
    fin.rotation.set(0, -s * 0.45, s * 0.3);
    root.add(fin);
  }
  eyes(root, b, kind === 'butterfly' ? 0.79 : 0.83, kind === 'barracuda' || kind === 'shark' ? 0.16 : 0.24, L.eye, L.brow);
  mouth(root, b, kind === 'butterfly' ? 0.95 : 0.91, kind === 'shark' ? 0.55 : 0.34, L.teeth ?? 0);
  if (L.glow) for (let i = 0; i < 6; i++) { const p = b.at(0.28 + i * 0.1); for (const s of [-1, 1]) ball(root, flat(L.glow), s * p.rx * 0.82, -p.ry * 0.52, p.z, 0.022); }
  if (kind === 'player' || kind === 'dragon') {
    // our own little hero: a curl of golden hair on top, and two horns once it is a dragon
    const curl = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.028, 8, 16, Math.PI * 1.6), lam(kind === 'dragon' ? 0xff5a4a : 0xffd23a));
    curl.position.set(0, top(0.72) + 0.07, b.at(0.72).z); curl.rotation.y = Math.PI / 2; root.add(curl);
    if (kind === 'dragon') for (const s of [-1, 1]) { const horn = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.3, 8), lam(0xfff4d0)); horn.position.set(s * 0.12, top(0.8) + 0.1, b.at(0.8).z - 0.04); horn.rotation.set(-0.6, 0, -s * 0.35); root.add(horn); }
  }
  if (L.whiskers) for (const s of [-1, 1]) for (const d of [0, 1]) {
    const z = b.at(0.93).z;
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(s * b.at(0.93).rx, -0.05 - d * 0.03, z), new THREE.Vector3(s * 0.2, -0.08 - d * 0.14, z + 0.14), new THREE.Vector3(s * 0.26, -0.2 - d * 0.14, z - 0.02 - d * 0.1));
    root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.008, 4), lam(L.back)));
  }
  if (kind === 'angler') {
    const stalk = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, top(0.74), b.at(0.74).z), new THREE.Vector3(0, top(0.74) + 0.34, 0.34), new THREE.Vector3(0, top(0.74) + 0.14, nose + 0.12));
    root.add(new THREE.Mesh(new THREE.TubeGeometry(stalk, 10, 0.012, 5), lam(L.fin)));
    ball(root, flat(0xfff27a), 0, top(0.74) + 0.13, nose + 0.13, 0.07);
    ball(root, flat(0xffb830), 0, top(0.74) + 0.13, nose + 0.13, 0.04);
  }
  const fork = L.fork ?? 0.42;
  const big = kind === 'shark' ? 1.35 : 1;
  const tail = tailBone(-len / 2 + 0.03, L.fin, 0.3 * big, 0.26 * big * (kind === 'barracuda' ? 0.65 : 1), fork);
  root.add(tail);
  return { root, tail };
}

/** A round pufferfish: a ball with short soft spikes, big eyes and a kissing mouth. */
export function pufferOf() {
  const L = { body: 0xf0c84a, back: 0xc89020, belly: 0xfff6d0, spots: 0x8a5a14, fin: 0xe0a020, cheek: false };
  const root = new THREE.Group();
  const b = body(L, 'puffer', [[0, 0.06], [0.1, 0.26], [0.3, 0.47], [0.55, 0.52], [0.8, 0.43], [0.94, 0.24], [1, 0.02]], 0.95, 0.9, 0.92);
  root.add(b.mesh);
  for (let i = 0; i < 46; i++) {
    const v = 0.14 + ((i * 7) % 46) / 68, a = i * 2.4;
    const p = b.at(v);
    const dir = new THREE.Vector3(Math.sin(a), Math.cos(a), (v - 0.5) * 1.4).normalize();
    if (dir.z > 0.35) continue;
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.085, 5), lam(0xd8a830));
    sp.position.set(Math.sin(a) * p.rx, Math.cos(a) * p.ry, p.z);
    sp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    root.add(sp);
  }
  eyes(root, b, 0.82, 0.34, 0.13);
  const p = b.at(0.97);
  const lips = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.024, 8, 14), lam(0xff7a8a));
  lips.position.set(0, -0.06, p.z + 0.02); root.add(lips);
  for (const s of [-1, 1]) { ball(root, flat(0xff9a9a), s * b.at(0.85).rx * 0.96, -0.08, b.at(0.85).z, 0.06, 0.3, 0.7, 1); const f = blade(L.fin, [0.02, 0.03], [[-0.14, 0.1, -0.18, -0.02], [-0.1, -0.12, 0.02, -0.04]]); f.position.set(s * b.at(0.55).rx, -0.08, 0.02); f.rotation.y = -s * 0.5; root.add(f); }
  const tail = tailBone(-0.46, L.fin, 0.2, 0.18, 0.15);
  root.add(tail);
  return { root, tail };
}

/** A squid: it swims mantle first (+z), its eight arms trail behind. */
export function squidOf() {
  const L = { body: 0xff7a94, back: 0xd84a72, belly: 0xffd8dc, spots: 0xa82a5a, fin: 0xf05a80, cheek: false };
  const root = new THREE.Group();
  const b = body(L, 'squid', [[0, 0.2], [0.14, 0.34], [0.4, 0.34], [0.68, 0.27], [0.88, 0.14], [1, 0.01]], 0.85, 0.62, 0.62);
  b.mesh.position.z = 0.1;
  root.add(b.mesh);
  root.add(blade(L.fin, [0.22, 0], [[0.42, 0.36, 0.56, 0.02], [0.42, -0.36, 0.22, 0]], 0.03));
  const side = blade(L.fin, [0.22, 0], [[0.42, 0.3, 0.56, 0.02], [0.42, -0.3, 0.22, 0]], 0.03); side.rotation.z = Math.PI / 2; root.add(side);
  const head = new THREE.Group(); head.position.z = -0.36; root.add(head);
  ball(head, lam(0xff8aa0), 0, 0, 0, 0.17, 1, 1, 1.1);
  for (const s of [-1, 1]) {
    ball(head, flat(0xffffff), s * 0.15, 0.04, 0, 0.1, 0.55, 1, 1);
    ball(head, flat(0x10182a), s * 0.19, 0.035, -0.015, 0.062, 0.55, 1, 1);
    ball(head, flat(0xffffff), s * 0.22, 0.065, 0.015, 0.022);
  }
  const tail = new THREE.Bone();
  tail.position.z = -0.45;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3, x = Math.cos(a) * 0.09, y = Math.sin(a) * 0.09;
    const long = i % 4 === 0 ? 0.72 : 0.5;
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(x, y, 0.04), new THREE.Vector3(x * 2, y * 2, -long * 0.4), new THREE.Vector3(x * 1.3, y * 1.3 - 0.04, -long * 0.75), new THREE.Vector3(x * 2.4, y * 2.4, -long)]);
    tail.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.022, 5), lam(0xf06a88)));
    const tip = curve.getPoint(1); ball(tail, lam(0xf06a88), tip.x, tip.y, tip.z, 0.03);
  }
  root.add(tail);
  return { root, tail };
}

// ---- the giants far behind: they cannot be eaten and cannot bite, they are there to be looked at -----------------------

function turtle() {
  const g = new THREE.Group();
  const flippers = [];
  ball(g, lam(0x2a8a5a), 0, 0.1, 0, 1, 1.5, 0.55, 1.15);
  ball(g, lam(0xe8d8a0), 0, -0.12, 0, 1, 1.35, 0.35, 1.05);
  for (let i = 0; i < 9; i++) ball(g, lam(0x6ab84a), ((i % 3) - 1) * 0.62, 0.58 - Math.abs((i % 3) - 1) * 0.14, (Math.floor(i / 3) - 1) * 0.66, 0.28, 1, 0.3, 1);
  ball(g, lam(0x6ac888), 0, 0.14, 1.95, 0.5, 0.9, 0.85, 1.15);
  for (const s of [-1, 1]) { ball(g, flat(0xffffff), s * 0.4, 0.34, 2.15, 0.16); ball(g, flat(0x10182a), s * 0.5, 0.35, 2.22, 0.09); }
  for (const [x, z, len] of [[1.7, 0.8, 1.3], [-1.7, 0.8, 1.3], [1.3, -1.1, 0.8], [-1.3, -1.1, 0.8]]) { const f = new THREE.Group(); f.position.set(x * 0.72, 0, z); ball(f, lam(0x5ab878), Math.sign(x) * len * 0.6, 0, -0.2, len * 0.62, 1.2, 0.16, 0.55); g.add(f); flippers.push({ f, s: Math.sign(x) }); }
  g.userData.anim = (t) => { for (const { f, s } of flippers) f.rotation.z = s * Math.sin(t * 1.6) * 0.4; };
  return g;
}

function manta() {
  const g = new THREE.Group();
  const wings = [];
  ball(g, lam(0x2a3a6a), 0, 0, 0, 0.9, 0.9, 0.45, 1.6);
  ball(g, lam(0xf0f4ff), 0, -0.16, 0.1, 0.75, 0.85, 0.3, 1.5);
  for (const s of [-1, 1]) {
    const shape = new THREE.Shape(); shape.moveTo(0, 0.9); shape.quadraticCurveTo(s * 1.6, 0.6, s * 3.2, -0.5); shape.quadraticCurveTo(s * 1.4, -0.4, 0, -0.9); shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: false }); geo.rotateX(Math.PI / 2);
    const w = new THREE.Group(); w.add(new THREE.Mesh(geo, lam(0x34488a, 'd'))); w.position.x = s * 0.35; g.add(w); wings.push({ w, s });
    ball(g, lam(0x2a3a6a), s * 0.34, 0, 1.55, 0.18, 0.7, 0.5, 2);
    ball(g, flat(0xffffff), s * 0.62, 0.14, 1.05, 0.14); ball(g, flat(0x10182a), s * 0.72, 0.15, 1.1, 0.08);
  }
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.11, 2.6, 6), lam(0x2a3a6a)); tail.rotation.x = Math.PI / 2; tail.position.z = -2.5; g.add(tail);
  g.userData.anim = (t) => { for (const { w, s } of wings) w.rotation.z = s * Math.sin(t * 1.3) * 0.35; };
  return g;
}

function dolphins() {
  const g = new THREE.Group();
  const pod = [];
  for (let i = 0; i < 3; i++) {
    const L = { body: 0x7a9ac0, back: 0x4a6a94, belly: 0xf0f8ff, fin: 0x5a7aa4, cheek: true };
    const d = new THREE.Group();
    const b = body(L, 'dolphin', [[0, 0.02], [0.16, 0.09], [0.45, 0.36], [0.68, 0.42], [0.84, 0.3], [0.9, 0.13], [1, 0.07]], 3, 0.8, 0.9);
    d.add(b.mesh);
    d.add(blade(L.fin, [0.15, 0.3], [[-0.1, 0.9, -0.6, 0.78], [-0.3, 0.5, -0.45, 0.24]], 0.06));
    const fl = blade(L.fin, [0, 0], [[-0.4, 0.06, -0.75, 0.42], [-0.45, 0, -0.75, -0.42], [-0.4, -0.06, 0, 0]], 0.06); fl.position.z = -1.45; d.add(fl);
    eyes(d, b, 0.8, 0.2, 0.09);
    d.position.set(i * -1.8, (i % 2) * 1.2 - 0.4, i * -0.6);
    g.add(d); pod.push(d);
  }
  g.userData.anim = (t) => pod.forEach((d, i) => { d.position.y = (i % 2) * 1.2 - 0.4 + Math.sin(t * 1.5 + i * 1.4) * 0.45; d.rotation.x = Math.cos(t * 1.5 + i * 1.4) * -0.18; });
  return g;
}

function whale() {
  const g = new THREE.Group();
  const L = { body: 0x3a6ac0, back: 0x24488a, belly: 0xd8ecff, fin: 0x2c56a0, cheek: true };
  const b = body(L, 'whale', [[0, 0.03], [0.14, 0.12], [0.4, 0.36], [0.66, 0.52], [0.86, 0.5], [0.96, 0.34], [1, 0.06]], 7, 1.7, 1.9);
  g.add(b.mesh);
  eyes(g, b, 0.83, -0.12, 0.2);
  mouth(g, b, 0.93, 0.45, 0);
  const tail = new THREE.Group(); tail.position.z = -3.4;
  tail.add(blade(L.fin, [0.2, 0], [[-0.6, 0.2, -1.4, 1.2], [-0.9, 0.2, -0.9, 0], [-0.9, -0.2, -1.4, -0.9], [-0.6, -0.1, 0.2, 0]], 0.18));
  g.add(tail);
  for (const s of [-1, 1]) { const f = blade(L.fin, [0, 0], [[-0.6, -0.1, -1.5, -0.8], [-0.8, -0.8, 0.1, -0.35]], 0.14); f.position.set(s * 0.9, -0.3, 1.2); f.rotation.y = -s * 0.5; g.add(f); }
  g.userData.anim = (t) => { tail.rotation.x = Math.sin(t * 1.1) * 0.22; };
  return g;
}

export const GIANTS = { turtle, manta, dolphins, whale };

// ---- coral towers: rock pillars that reach up into open water, crowned with coral, so the middle is never empty --------

export function makeTower(rock, colors, height, n) {
  const g = new THREE.Group();
  const stone = lam(rock);
  let y = 0, r = 1.5 + (n % 3) * 0.3, k = 0;
  while (y < height) {
    const step = 1.3 + ((n + k) % 3) * 0.3;
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), stone);
    m.position.set(Math.sin(n + k * 1.7) * 0.5, y + step / 2, Math.cos(k * 2.3 + n) * 0.35);
    m.scale.set(1.05, 1.35, 1); m.rotation.set(k * 0.3, n + k * 0.7, k * 0.25);
    g.add(m);
    // a little coral shelf on some storeys
    if ((n + k) % 2 === 0) {
      const side = k % 4 < 2 ? 1 : -1, c = colors[(n + k) % colors.length];
      ball(g, stone, side * r * 0.95, y + step * 0.6, 0.3, r * 0.55, 1.2, 0.35, 1);
      for (let j = 0; j < 4; j++) {
        const a = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.15, 0.8 + (j % 3) * 0.3, 7), lam(c));
        a.position.set(side * (r * 0.75 + j * 0.22), y + step * 0.6 + 0.5, 0.3 + (j % 2) * 0.25); a.rotation.z = (j - 1.5) * -0.3 * side; g.add(a);
        ball(g, lam(c), a.position.x + Math.sin(-a.rotation.z) * 0.5, a.position.y + 0.45 + (j % 3) * 0.14, a.position.z, 0.15);
      }
    }
    y += step * 0.72; r = Math.max(0.65, r * 0.94); k++;
  }
  // the crown: a brain coral, a fan and soft fingers
  const c1 = colors[n % colors.length], c2 = colors[(n + 2) % colors.length];
  ball(g, lam(c1), 0, y + 0.35, 0, 0.85, 1.2, 0.7, 1);
  const fan = new THREE.Mesh(new THREE.CircleGeometry(1.15, 18, 0, Math.PI), lam(c2, 'd')); fan.position.set(0.6, y + 0.5, -0.3); g.add(fan);
  for (let j = 0; j < 7; j++) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.05, 1.1, 5), flat(0xffffff)); a.position.set(0.6 + Math.sin((j - 3) * 0.4) * 0.55, y + 0.5 + Math.cos((j - 3) * 0.4) * 0.55, -0.27); a.rotation.z = -(j - 3) * 0.4; g.add(a); }
  return g;
}
