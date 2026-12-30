// The quarry in 3D. An orthographic camera is set up so that a world point (x, height, y) lands exactly where the
// game's own 2D projection P(x, y, z) puts it: taps, floating coins and hints keep working over the 3D scene.
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, palm, hash, person } from '../../cozy_kit/diorama.js';

const B = 0.62; const C = 0.95;                       // the same numbers as main.js
const TH = Math.asin(B);
const HK = C / (Math.SQRT2 * Math.cos(TH));           // world height for one 2D height unit
const TAU = Math.PI * 2;

function ground(tint) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'); g.fillStyle = tint; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1500; i++) {
    g.fillStyle = i % 3 ? 'rgba(120,70,20,.10)' : 'rgba(255,240,200,.16)';
    g.beginPath(); g.arc(hash(i) * 256, hash(i + 7000) * 256, 0.6 + hash(i + 99) * 2.6, 0, TAU); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(12, 12); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function rockGeo(seed) {
  const g = new THREE.IcosahedronGeometry(1, 1); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = 0.76 + 0.42 * hash(seed + Math.round(p.getX(i) * 40) * 3 + Math.round(p.getY(i) * 40) * 7 + Math.round(p.getZ(i) * 40) * 11);
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
}
const ROCKS = [1, 2, 3, 4, 5].map((s) => rockGeo(s * 17));
const stone = new Map();
const rockMat = (col) => { let m = stone.get(col); if (!m) { m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.92, flatShading: true }); stone.set(col, m); } return m; };
function rock(p, x, y, z, sx, sy, sz, col, seed) {
  const m = new THREE.Mesh(ROCKS[seed % ROCKS.length], rockMat(col));
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.y = hash(seed) * TAU; m.castShadow = m.receiveShadow = true; p.add(m);
  return m;
}

function crate(p, x, y, z, k = 1) {
  const g = group(p, x, y, z);
  box(g, 0.56 * k, 0.46 * k, 0.56 * k, 0xc8913f, 0, 0.23 * k, 0);
  box(g, 0.6 * k, 0.08 * k, 0.6 * k, 0x8a5a1c, 0, 0.23 * k, 0);
  box(g, 0.3 * k, 0.06 * k, 0.3 * k, 0xa45cf0, 0, 0.49 * k, 0);
  return g;
}

function truck(p) {
  const g = group(p);
  const body = group(g);
  box(body, 1.0, 0.16, 2.1, 0x3a3f4a, 0, 0.4, 0);                       // chassis
  box(body, 1.06, 0.16, 1.25, 0xe0a21a, 0, 0.56, -0.38);                // bed floor
  for (const s of [-1, 1]) box(body, 0.1, 0.34, 1.25, 0xf5b81c, s * 0.5, 0.78, -0.38);
  box(body, 1.06, 0.34, 0.1, 0xf5b81c, 0, 0.78, -1.0);
  box(body, 1.06, 0.8, 0.74, 0xffcb2e, 0, 0.9, 0.66);                   // cab
  box(body, 1.12, 0.12, 0.8, 0xe8503a, 0, 1.36, 0.66);
  box(body, 0.86, 0.32, 0.06, 0x9ad8ff, 0, 1.05, 1.04);
  for (const s of [-1, 1]) { box(body, 0.06, 0.3, 0.42, 0x9ad8ff, s * 0.54, 1.05, 0.7); ball(body, 0.09, 0xfff3b0, s * 0.34, 0.62, 1.05); }
  const wheels = [];
  for (const sx of [-1, 1]) for (const sz of [-0.68, 0.68]) {
    const w = group(g, sx * 0.56, 0.3, sz);
    cyl(w, 0.3, 0.3, 0.24, 0x22242c, 0, 0, 0, 14).rotation.z = Math.PI / 2;
    cyl(w, 0.13, 0.13, 0.27, 0xd8dce6, 0, 0, 0, 8).rotation.z = Math.PI / 2;
    wheels.push(w);
  }
  const load = [0, 1, 2, 3].map((i) => crate(body, (i % 2 ? 0.24 : -0.24), 0.64 + (i >> 1) * 0.4, -0.4, 0.8));
  g.userData = { body, load };
  return g;
}

export function makeQuarryView(host, before) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  host.insertBefore(canvas, before);

  let scene = null; let key = ''; let size = ''; let live = null; let last = 0;
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 300);

  function build(S) {
    const { cfg, up, look, tura, route, pad, pileAt, digPos, crystals, crystals2 } = S;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(look.ground);
    scene.add(new THREE.HemisphereLight(look.sky[0], 0x9a7040, 1.25));
    const sun = new THREE.DirectionalLight(look.sky[1], 2.3);
    sun.position.set(-14, 26, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera; sc.left = -30; sc.right = 30; sc.top = 30; sc.bottom = -30; sc.far = 90; sun.shadow.bias = -0.0004;
    scene.add(sun);
    const root = group(scene);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ map: ground(look.ground), roughness: 1 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; root.add(floor);
    const seed0 = cfg.id * 101;
    const granite = tura ? [0xf2ead6, 0xe4d8ba, 0xd8cba6] : [0xd99a8c, 0xc98a80, 0xe6b4a2];

    // across the top of the screen (lines of constant x + y): the Nile, its green banks, palms and the far cliffs
    const band = (b, a) => [(a + b) / 2, (b - a) / 2];               // screen-aligned (a = x - y, b = x + y)
    const strip = (b, w, col, h, rough = 0.9) => {
      const [x, z] = band(b, 0);
      const m = new THREE.Mesh(new THREE.BoxGeometry(150, h, w), mat(col, { rough }));
      m.position.set(x, h / 2 - 0.01, z); m.rotation.y = Math.PI / 4; m.receiveShadow = true; root.add(m);
    };
    strip(-15.6, 0.9, 0x6fae3c, 0.14);
    strip(-20.2, 5.6, 0x2f8fc8, 0.1, 0.18);
    strip(-25.0, 1.1, 0x6fae3c, 0.14);
    const glints = [];
    for (let i = 0; i < 26; i++) {
      const [x, z] = band(-18 - hash(i + 3) * 4.6, -22 + i * 1.7);
      const m = box(root, 0.7, 0.03, 0.07, 0xd8f4ff, x, 0.12, z); m.rotation.y = Math.PI / 4; m.castShadow = false; glints.push(m);
    }
    for (let i = 0; i < 18; i++) {
      const [x, z] = band(i % 2 ? -15.3 : -25.2, -20 + i * 2.3 + hash(i + seed0));
      if (hash(i * 3 + seed0) > 0.3) palm(root, x, z, 0.55 + hash(i + 2) * 0.25, i + seed0);
    }
    for (let i = 0; i < 46; i++) {                                     // cliffs behind the river
      const [x, z] = band(-28.5 - hash(i + seed0) * 5, -30 + i * 1.35);
      const s = 1.4 + hash(i * 7 + seed0) * 2.2;
      rock(root, x, s * 0.35, z, s, s * 1.15, s, granite[i % 3], i + seed0);
    }
    const felucca = group(root);
    box(felucca, 2.2, 0.35, 0.7, 0x8a4a24, 0, 0.3, 0);
    cone(felucca, 0.38, 0.8, 0x8a4a24, 1.4, 0.3, 0, 6).rotation.z = -Math.PI / 2;
    cyl(felucca, 0.05, 0.05, 2.6, 0x6a3a1c, 0, 1.6, 0);
    const sail = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.3, 3), mat(0xfff6e4, { side: true })); sail.position.set(0.35, 1.8, 0); sail.scale.z = 0.08; sail.castShadow = true; felucca.add(sail);

    // granite (or white limestone) stacks down both sides and in the near corners
    for (const side of [-1, 1]) {
      for (let i = 0; i < 26; i++) {
        const [x, z] = band(-13 + i * 1.45, -2.25 + side * (15.6 + hash(i + seed0 * side) * 7));
        const s = 0.7 + hash(i * 5 + seed0 + side) * hash(i * 9 + 4) * 2.6;
        rock(root, x, s * 0.35, z, s, s * (0.8 + hash(i + 40) * 0.7), s, granite[(i + (side > 0 ? 1 : 0)) % 3], i * 3 + seed0);
        if (i % 4 === 2) rock(root, x + 0.4, s * 1.35, z - 0.3, s * 0.55, s * 0.6, s * 0.55, granite[i % 3], i + 5);
      }
    }
    // small rocks and dry tufts on the open sand
    for (let i = 0; i < 90; i++) {
      const [x, z] = band(-12 + hash(i + seed0) * 46, -16 + hash(i * 13 + seed0) * 32);
      if (route.some((n) => Math.hypot(n[0] - x, n[1] - z) < 2.2) || Math.hypot(x - pileAt[0], z - pileAt[1]) < 6 || Math.hypot(x + 3.6, z + 3.6) < 5) continue;
      if (i % 3) rock(root, x, 0.06, z, 0.18 + hash(i) * 0.2, 0.14, 0.2, granite[i % 3], i).castShadow = false;
      else for (let k = 0; k < 4; k++) cone(root, 0.05, 0.4 + hash(i + k) * 0.25, 0xa89a48, x + hash(k + i) * 0.4 - 0.2, 0.2, z + hash(k * 9 + i) * 0.4 - 0.2, 5);
    }
    // the quarry face behind the diggers: terraces cut into the stone
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9 - r; i++) {
      const [x, z] = band(34.5 + r * 1.9, -9 + i * 2.25 + r);
      const b = box(root, 2.1, 0.9 + r * 0.8, 1.7, granite[(i + r) % 3], x, (0.9 + r * 0.8) / 2, z); b.rotation.y = Math.PI / 4;
    }

    // a Nubian village with painted domes on the open sand, camels beside it
    const house = (a, b, w, col, dome, i) => {
      const [x, z] = band(b, a); const g = group(root, x, 0, z); g.rotation.y = 0;
      box(g, w, 1.1, w, col, 0, 0.55, 0); box(g, w + 0.14, 0.14, w + 0.14, 0xfff4e0, 0, 1.14, 0);
      const d = new THREE.Mesh(new THREE.SphereGeometry(w * 0.4, 14, 8, 0, TAU, 0, Math.PI / 2), mat(dome)); d.position.set(0, 1.2, 0); d.castShadow = true; g.add(d);
      box(g, 0.5, 0.75, 0.06, i % 2 ? 0x2f8a6a : 0x2a6ab0, 0, 0.38, w / 2 + 0.01); box(g, 0.06, 0.34, 0.34, 0x9ad8ff, w / 2 + 0.01, 0.65, 0);
    };
    house(-12.4, 0.5, 1.9, 0xf6e6c8, 0x3a9ad8, 0); house(-10.2, 3.2, 1.6, 0xf0b060, 0xffffff, 1); house(-12.8, 6.4, 1.7, 0x6ab8d8, 0xf6e6c8, 2); house(-9.8, 8.6, 1.4, 0xf2d27a, 0xe8603a, 3);
    const camels = [];
    for (const [a, b, ry] of [[-6.6, 6.2, 2.2], [-7.4, 9.8, 0.4]]) {
      const [x, z] = band(b, a); const g = group(root, x, 0, z); g.rotation.y = ry; g.scale.setScalar(0.8);
      const fur = 0xc89a5c;
      ball(g, 0.55, fur, 0, 1.15, 0).scale.set(0.8, 0.85, 1.35); ball(g, 0.34, fur, 0, 1.65, -0.1);
      for (const sx of [-0.25, 0.25]) for (const sz of [-0.45, 0.45]) cyl(g, 0.09, 0.07, 0.9, fur, sx, 0.45, sz, 7);
      const neck = group(g, 0, 1.3, 0.6); cyl(neck, 0.13, 0.18, 0.9, fur, 0, 0.38, 0.12, 7).rotation.x = 0.35; ball(neck, 0.22, fur, 0, 0.88, 0.36).scale.set(0.8, 0.85, 1.3);
      box(g, 0.95, 0.1, 0.55, 0xd8403a, 0, 1.62, 0.3); camels.push(neck);
    }
    // Aswan's famous unfinished obelisk, still lying in its bed; at Tura, cut limestone waiting for the boats
    {
      const [x, z] = band(-3, 7.6); const g = group(root, x, 0, z); g.rotation.y = Math.PI / 4 + 0.12;
      if (tura) for (let i = 0; i < 9; i++) box(g, 1.1, 0.7, 1.1, i % 2 ? 0xf4ecd8 : 0xe2d6b4, (i % 3) * 1.35 - 1.3, 0.35 + Math.floor(i / 6) * 0.72, Math.floor((i % 6) / 3) * 1.35 - 0.6);
      else {
        box(g, 8.4, 0.12, 2.0, 0xa87058, 0, 0.06, 0);
        const sh = cyl(g, 0.45, 0.72, 6.2, 0xe09a90, -0.5, 0.55, 0, 4); sh.rotation.z = -Math.PI / 2;
        const tip = cone(g, 0.45, 1.0, 0xe09a90, 3.1, 0.55, 0, 4); tip.rotation.z = -Math.PI / 2;
        for (let i = 0; i < 9; i++) rock(g, -3.6 + i * 0.9, 0.18, i % 2 ? 1.35 : -1.35, 0.42, 0.34, 0.4, granite[i % 3], i + 21);
      }
    }
    {
      const [x, z] = band(3.4, 9.2); const g = group(root, x, 0, z);
      cone(g, 1.3, 1.3, 0xf2e2c0, 0, 0.65, 0, 4).rotation.y = Math.PI / 4; cone(g, 0.5, 0.52, 0xd8603a, 0, 1.06, 0, 4).rotation.y = Math.PI / 4;
      for (const [dx, dz] of [[1.5, 0.4], [1.7, -0.3], [1.3, 1.2]]) { cyl(g, 0.22, 0.16, 0.55, 0xb86a3a, dx, 0.27, dz, 9); ball(g, 0.14, 0xb86a3a, dx, 0.6, dz); }
    }

    // the road
    const lvl = up.road;
    const edge = lvl >= 3 ? 0x3a3a44 : lvl >= 1 ? 0x8a7a64 : 0x9a6a38; const fill = lvl >= 3 ? 0x5a5a68 : lvl >= 1 ? 0xb8a88c : 0xc89456;
    const segs = [[[17, 10], pad], ...route.slice(0, -1).map((n, i) => [n, route[i + 1]])];
    for (const [a, b] of segs) {
      const alongX = a[1] === b[1]; const len = Math.hypot(b[0] - a[0], b[1] - a[1]) + 2.3;
      const cx = (a[0] + b[0]) / 2; const cz = (a[1] + b[1]) / 2;
      box(root, alongX ? len : 2.74, 0.06, alongX ? 2.74 : len, edge, cx, 0.03, cz);
      box(root, alongX ? len - 0.3 : 2.3, 0.05, alongX ? 2.3 : len - 0.3, fill, cx, 0.08 + (alongX ? 0 : 0.002), cz);
      const n = Math.floor(len - 2.3);
      for (let i = 0; i <= n; i += 2) {
        const u = i / Math.max(1, n);
        box(root, alongX ? 0.6 : 0.12, 0.02, alongX ? 0.12 : 0.6, lvl >= 3 ? 0xffe27a : 0xf0dcb0, a[0] + (b[0] - a[0]) * u, 0.12, a[1] + (b[1] - a[1]) * u);
      }
    }
    // loading slab with hazard stripes
    box(root, 2.3, 0.1, 2.3, 0xffd23a, pad[0], 0.1, pad[1]);
    for (let i = -2; i <= 2; i++) box(root, 0.22, 0.02, 1.9 - Math.abs(i) * 0.5, 0x2a2a30, pad[0] + i * 0.44, 0.16, pad[1]).rotation.y = Math.PI / 4;

    // depot
    const depot = group(root, -3.6, 0, -3.6);
    box(depot, 4, 2.6, 4, 0xe8c080, 0, 1.3, 0);
    box(depot, 4.5, 0.3, 4.5, 0x9a4a34, 0, 2.75, 0);
    cone(depot, 3.0, 1.2, 0xc8603c, 0, 3.5, 0, 4).rotation.y = Math.PI / 4;
    for (const [dx, dz, ry] of [[2.03, 0, Math.PI / 2], [0, 2.03, 0]]) {
      const f = group(depot, dx, 0, dz); f.rotation.y = ry;
      box(f, 1.3, 1.7, 0.08, 0x5a3a1a, 0, 0.85, 0);
      box(f, 2.6, 0.12, 0.8, 0x2f8a6a, 0, 2.05, 0.4);
      for (const s of [-1, 1]) box(f, 0.6, 0.6, 0.08, 0x9ad8ff, s * 1.35, 1.35, 0);
    }
    for (const [x, y, z] of [[2.7, 0, -1], [2.7, 0.46, -1], [2.8, 0, -0.3], [-1, 0, 2.7], [-0.3, 0, 2.8]]) crate(depot, x, y, z);
    cyl(depot, 0.05, 0.05, 2, 0xf0f0f0, 0, 4.9, 0);
    const flag = box(depot, 1, 0.6, 0.04, 0xe8403a, 0.55, 5.55, 0);

    // workshop with its turning gem
    let gem = null;
    if (up.polish > 0) {
      const w = group(root, 9.9, 0, 3.8);
      box(w, 3.4, 2.2, 3.2, 0xd8b0f0, 0, 1.1, 0);
      box(w, 3.8, 0.3, 3.6, 0x8a5ab8, 0, 2.35, 0);
      box(w, 1.0, 1.4, 0.08, 0x4a2a6a, 0, 0.7, 1.64);
      for (const s of [-1, 1]) box(w, 0.55, 0.55, 0.08, 0xbfe8ff, s * 1.05, 1.3, 1.64);
      gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.55 + up.polish * 0.14), mat(0xb46cff, { rough: 0.15, glow: 0.45 }));
      gem.position.set(0, 3.9, 0); gem.castShadow = true; w.add(gem);
    }

    // crystals (Aswan) or white blocks (Tura), over a dug floor
    const dug = (x, z, r) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), mat(tura ? 0xc8bb94 : 0xb07a48, { rough: 1 })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.02 + r * 0.001, z); m.receiveShadow = true; root.add(m); };
    dug(7.6, 15.2, 4.6); dug(pileAt[0], pileAt[1], 2.1); if (up.mine2) dug(2.4, 12.4, 3);
    const glowers = [];
    for (const [x, z, H, w] of up.mine2 ? [...crystals, ...crystals2] : crystals) {
      const h = H * HK;
      if (tura) {
        box(root, w * 1.5, h * 0.6, w * 1.3, 0xf4ecd8, x, h * 0.3, z); box(root, w, h * 0.35, w, 0xe2d6b4, x + 0.1, h * 0.75, z);
      } else {
        const m = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0x9a54ee, roughness: 0.16, metalness: 0.2, emissive: 0x4a1a90, emissiveIntensity: 0.5, flatShading: true }));
        m.scale.set(w * 0.9, h * 0.72, w * 0.9); m.position.set(x, h * 0.42, z); m.rotation.y = x; m.castShadow = true; root.add(m); glowers.push(m);
        const s = m.clone(); s.scale.set(w * 0.45, h * 0.35, w * 0.45); s.position.set(x + w * 0.8, h * 0.2, z + w * 0.3); s.rotation.z = -0.4; root.add(s);
      }
      rock(root, x, 0.15, z, w * 1.1, 0.35, w * 1.1, granite[1], Math.round(x * 7));
    }

    const SHIRT = [0xe8564a, 0x3a8ae8, 0x3ac88a, 0xe89a3a, 0xc05ae8, 0x58c8e8, 0xe8d23a, 0xf06aa0];
    const worker = (x, z, i, ry, pick) => {
      const g = person(root, { robe: SHIRT[i % 8], hat: 'cap', hatColor: 0xffc61a, skin: 0xe8b084, girl: i % 3 === 1 });
      g.position.set(x, 0, z); g.scale.setScalar(0.82); g.rotation.y = ry;
      if (pick) { const a = g.userData.arms[1]; cyl(a, 0.05, 0.05, 0.9, 0x7a4a1c, 0, -0.55, 0.4).rotation.x = Math.PI / 2; box(a, 0.14, 0.7, 0.14, 0xc8ccd8, 0, -0.55, 0.85); }
      return g;
    };
    const diggers = [];
    const nd = Math.min(up.diggers, digPos.length);
    for (let i = 0; i < nd; i++) diggers.push(worker(digPos[i][0], digPos[i][1], i, 0.8 + (i % 3) * 0.5, true));
    if (up.mine2) { diggers.push(worker(3.0, 12.4, 5, 4.6, true)); diggers.push(worker(1.6, 12.8, 6, 1.5, true)); }
    let loader = null;
    if (up.loader > 0) { loader = worker(pad[0], pad[1], 3, 0, false); loader.userData.box = crate(loader, 0, 0.9, 0.6, 1); }

    box(root, 2.3, 0.18, 1.7, 0x8a6830, pileAt[0] + 0.9, 0.09, pileAt[1] + 0.6);
    const pile = [];
    for (let i = 0; i < 24; i++) {
      const layer = Math.floor(i / 6); const k = i % 6;
      pile.push(crate(root, pileAt[0] + 0.36 + (k % 3) * 0.62, 0.18 + layer * 0.48, pileAt[1] + 0.3 + Math.floor(k / 3) * 0.62));
    }

    // the obelisk that grows with what has been shipped
    const mon = group(root, -9.1, 0, -1.9);
    box(mon, 3.0, 0.3, 3.0, tura ? 0xd8cba6 : 0xc8a068, 0, 0.15, 0);
    const blocks = [];
    for (let i = 0; i < 8; i++) { const w = 2.2 * (1 - i * 0.055); blocks.push(box(mon, w, 0.56, w, tura ? 0xf4ecd8 : 0xf09ab0, 0, 0.58 + i * 0.56, 0)); }
    const cap = cone(mon, 0.95, 1.2, 0xf5c02e, 0, 0.3 + 8 * 0.56 + 0.6, 0, 4); cap.rotation.y = Math.PI / 4;

    live = { camels, felucca, glints, gem, flag, glowers, diggers, loader, pile, blocks, cap, root, trucks: new Map(), band };
  }

  return {
    canvas,
    /** S: {key, w, h, dpr, s, ox, oy, t, cfg, up, look, tura, route, pad, pileAt, digPos, crystals, crystals2,
     *  trucks:[{id,x,y,ax,sign,load,cap,moving}], pile, pileMax, pop, frac, loaderAt} */
    draw(S) {
      if (S.key !== key) { if (scene) dispose(scene); key = S.key; build(S); }
      const sz = `${S.w}x${S.h}x${S.dpr}`;
      if (sz !== size) { size = sz; renderer.setPixelRatio(S.dpr); renderer.setSize(S.w, S.h, false); }
      const k = Math.SQRT2 * S.s;                                     // css pixels per world unit
      cam.left = -S.w / 2 / k; cam.right = S.w / 2 / k; cam.top = S.h / 2 / k; cam.bottom = -S.h / 2 / k; cam.updateProjectionMatrix();
      const a = (S.w / 2 - S.ox) / S.s; const b = (S.h / 2 - S.oy) / (S.s * B);
      const cx = (a + b) / 2; const cz = (b - a) / 2; const D = 90;
      cam.position.set(cx + D * Math.cos(TH) / Math.SQRT2, D * Math.sin(TH), cz + D * Math.cos(TH) / Math.SQRT2);
      cam.lookAt(cx, 0, cz);
      const L = live; const t = S.t; const dt = Math.min(0.05, Math.max(0, t - last)); last = t;
      const [fx, fz] = L.band(-20.2, ((t * 0.9) % 48) - 24);
      L.felucca.position.set(fx, Math.sin(t * 2) * 0.04, fz); L.felucca.rotation.y = -Math.PI / 4;
      L.glints.forEach((m, i) => { m.visible = Math.sin(t * 2 + i * 1.7) > -0.2; });
      L.camels.forEach((n, i) => { n.rotation.x = Math.max(0, Math.sin(t * 0.5 + i * 2.5)) * 0.7; });
      L.flag.rotation.y = Math.sin(t * 3) * 0.25;
      if (L.gem) { L.gem.rotation.y = t * 1.5; L.gem.position.y = 3.9 + Math.sin(t * 3) * 0.15; }
      L.glowers.forEach((m, i) => { m.material.emissiveIntensity = 0.4 + 0.25 * Math.sin(t * 2.5 + i); });
      L.diggers.forEach((g, i) => {
        const sw = Math.sin(t * 7 + i * 1.7);
        g.userData.arms[1].rotation.x = -1.3 + sw * 0.9; g.userData.arms[0].rotation.x = -0.4 + sw * 0.3;
        g.userData.body.position.y = Math.abs(sw) * 0.05;
      });
      if (L.loader) {
        const u = (Math.sin(t * 1.6) + 1) / 2; const dir = Math.cos(t * 1.6) >= 0 ? 1 : -1;
        const x0 = S.pileAt[0] + 1.2; const z0 = S.pileAt[1] - 0.6; const x1 = S.pad[0] + 1.2 - 2.4 + 2.4; const z1 = S.pad[1] + 1.8;
        L.loader.position.set(x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u);
        L.loader.rotation.y = Math.atan2((x1 - x0) * dir, (z1 - z0) * dir);
        L.loader.userData.legs[0].rotation.x = Math.sin(t * 11) * 0.6; L.loader.userData.legs[1].rotation.x = -Math.sin(t * 11) * 0.6;
        L.loader.userData.arms.forEach((a) => { a.rotation.x = -1.2; });
        L.loader.userData.box.visible = S.pile > 0 && dir > 0;
      }
      const shown = Math.ceil(24 * (S.pile / S.pileMax));
      const shake = S.pile >= S.pileMax ? Math.sin(t * 30) * 0.03 : 0;
      L.pile.forEach((c, i) => { c.visible = i < shown; c.scale.setScalar(i === shown - 1 ? 1 + 0.3 * S.pop : 1); c.rotation.y = shake; });
      const n = Math.floor(S.frac * 8 + 1e-6);
      L.blocks.forEach((m, i) => { m.visible = i < n; }); L.cap.visible = S.frac >= 1;
      for (const tr of S.trucks) {
        let m = L.trucks.get(tr.id);
        if (!m) { m = truck(L.root); L.trucks.set(tr.id, m); }
        m.position.set(tr.x, 0.08, tr.y);
        const want = tr.ax === 'x' ? (tr.sign > 0 ? Math.PI / 2 : -Math.PI / 2) : (tr.sign > 0 ? 0 : Math.PI);
        let d = want - m.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); m.rotation.y += d * Math.min(1, dt * 12 || 1);
        m.userData.body.position.y = tr.moving ? Math.abs(Math.sin(t * 14 + tr.id)) * 0.04 : 0;
        const nl = Math.min(4, Math.ceil((tr.load / tr.cap) * 4));
        m.userData.load.forEach((c, i) => { c.visible = i < nl; });
      }
      renderer.render(scene, cam);
    },
    dispose() { if (scene) dispose(scene); renderer.dispose(); canvas.remove(); },
  };
}

// geometries made for one level; materials and rock shapes are shared and stay
function dispose(scene) {
  scene.traverse((o) => { if (o.geometry && !ROCKS.includes(o.geometry)) o.geometry.dispose(); if (o.material && o.material.map) { o.material.map.dispose(); o.material.dispose(); } });
}
