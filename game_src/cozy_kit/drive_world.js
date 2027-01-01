// drive_world.js: the «real road» look of the driving games (owner 2026-12-30, his reference videos): a wet road that
// truly mirrors what stands on it, a rainy neon city with Egyptian shop signs, or a misty forest road with dense trees,
// rocks, rain spray and soft light. Everything is drawn in code (no picture or model files).
//
// makeDriveWorld(scene, { kind: 'city' | 'forest', half, bend, bendSlope, lite }) returns
//   { env(renderer), update(zp, dt, speed), mirror(obj), sync(), spray(x, z, speed, dt), dispose(), look }
// Road centre at distance z is x = -bend(z) (the games' own convention).
import * as THREE from 'three';
import { makeSkyDome, envFromSky } from './cine.js';

const rnd = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const tex = (w, h, draw, { repeat, srgb = true } = {}) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  t.anisotropy = 4;
  return t;
};

const LOOKS = {
  city: {
    sky: { top: 0x0a0a24, mid: 0x2a1a48, horizon: 0x8a4a72, sun: 0x6a4a9a, sunDir: [0, 0.3, 1], clouds: 0.5, cloudColor: 0x4a2a5a, stars: 0 },
    fog: 0x3a2448, near: 30, far: 230, hemi: 0x8a9aff, hemiGround: 0x3a2a3a, hemiI: 1.1, sun: 0xc8b8ff, sunI: 0.7,
    road: '#1c1c26', wet: 0.62, exposure: 1.15, bloom: 0.85, threshold: 0.8, rain: 1,
  },
  forest: {
    sky: { top: 0x7c93a8, mid: 0xb4c2c8, horizon: 0xd6dcd8, sun: 0xfff2d0, sunDir: [0.2, 0.55, 1], clouds: 0.85, cloudColor: 0xf0f2f0, stars: 0 },
    fog: 0xaebbb8, near: 26, far: 210, hemi: 0xdde8e0, hemiGround: 0x3a4a2a, hemiI: 1.5, sun: 0xfff0d0, sunI: 1.5,
    road: '#34363a', wet: 0.78, exposure: 1.0, bloom: 0.28, threshold: 1.05, rain: 0.35,
  },
};

export function makeDriveWorld(scene, { kind = 'forest', half = 6, bend = () => 0, bendSlope, lite = false, flip = false, lane = half / 2 }) {
  const L = LOOKS[kind] || LOOKS.forest;
  // `flip` serves the games that drive toward -z: the whole world is turned about, and the signs' writing turned back
  const dir = flip ? -1 : 1;
  const root = new THREE.Group(); root.scale.z = dir; scene.add(root);
  const twinRoot = new THREE.Group(); twinRoot.scale.y = -1; if (!lite) scene.add(twinRoot);
  const mirrorRoot = new THREE.Group(); mirrorRoot.scale.set(1, -1, dir); if (!lite) scene.add(mirrorRoot);
  const owned = [];
  const own = (x) => { owned.push(x); return x; };
  const std = (o) => own(new THREE.MeshStandardMaterial(o));
  const basic = (o) => own(new THREE.MeshBasicMaterial(o));
  const fields = []; // repeating scenery: { meshes, items, span, place(item, z) }
  const M = new THREE.Matrix4(); const Q = new THREE.Quaternion(); const E = new THREE.Euler(); const V = new THREE.Vector3(); const S = new THREE.Vector3();

  /** A row of things that repeats every `span` metres along the road; each item: { off, x, y, sx, sy, sz, ry, color }. */
  const field = (geo, mat, items, span, { mirrored = false } = {}) => {
    const make = (parent) => {
      const im = new THREE.InstancedMesh(geo, mat, items.length);
      im.frustumCulled = false;
      items.forEach((it, i) => { if (it.color !== undefined) im.setColorAt(i, new THREE.Color(it.color)); });
      parent.add(im);
      return im;
    };
    const meshes = [make(root)];
    if (mirrored && !lite) meshes.push(make(mirrorRoot));
    fields.push({ meshes, items, span });
    return meshes;
  };

  // ---------------------------------------------------------------- the wet road
  const asphalt = own(tex(256, 256, (g, w, h) => {
    g.fillStyle = L.road; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const v = rnd(i) < 0.5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},${0.05 + rnd(i + 9) * 0.1})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  }, { repeat: [3, 2] }));
  const puddles = own(tex(256, 256, (g, w, h) => {
    g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) {
      const x = rnd(i + 40) * w; const y = rnd(i + 80) * h; const r = 10 + rnd(i + 120) * 34;
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(8,8,8,.95)'); gr.addColorStop(1, 'rgba(8,8,8,0)');
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, r, r * 1.7, 0, 0, 6.3); g.fill();
    }
  }, { repeat: [2, 1], srgb: false }));
  const roadMat = std({ map: asphalt, roughnessMap: puddles, roughness: 0.55, metalness: 0.35, envMapIntensity: kind === 'city' ? 1.5 : 1.0,
    transparent: !lite, opacity: lite ? 1 : L.wet });
  const SEG = 6.4; const NSEG = 40;
  const plane = (w, l) => { const g = own(new THREE.PlaneGeometry(w, l)); g.rotateX(-Math.PI / 2); return g; };
  const row = (geo, mat, x, y, every, count) => field(geo, mat, Array.from({ length: count }, (_, i) => ({ off: i * every, x, y, sx: 1, sy: 1, sz: 1, ry: 0, road: true })), every * count);
  row(plane(half * 2, SEG + 0.05), roadMat, 0, 0, SEG, NSEG);
  const paint = basic({ color: 0xe8e8ea }); const yellow = basic({ color: 0xe8b830 });
  for (const x of [-half + 0.25, half - 0.25]) row(plane(0.2, SEG + 0.05), yellow, x, 0.012, SEG, NSEG);
  for (const x of [-lane, 0, lane]) row(plane(0.16, 2.6), paint, x, 0.014, SEG, NSEG);
  const verge = std({ color: kind === 'city' ? 0x3a3444 : 0x2e3a1e, roughness: kind === 'city' ? 0.45 : 0.95, metalness: kind === 'city' ? 0.2 : 0 });
  for (const s of [-1, 1]) row(plane(46, SEG + 0.05), verge, s * (half + 23), -0.015, SEG, NSEG);
  const kerb = std({ color: kind === 'city' ? 0x8a8494 : 0x8a8a80, roughness: 0.7 });
  const kerbGeo = own(new THREE.BoxGeometry(0.35, 0.22, SEG * 0.96));
  for (const s of [-1, 1]) row(kerbGeo, kerb, s * (half + 0.2), 0.1, SEG, NSEG);

  const box = own(new THREE.BoxGeometry(1, 1, 1)); box.translate(0, 0.5, 0);
  const glowTex = own(tex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }));
  const additive = (o) => basic({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true, ...o });

  if (kind === 'city') {
    // towers with lit windows
    const windows = (seed, warm) => own(tex(256, 512, (g, w, h) => {
      g.fillStyle = '#14121e'; g.fillRect(0, 0, w, h);
      for (let y = 6; y < h - 8; y += 13) for (let x = 6; x < w - 8; x += 15) {
        const k = rnd(seed + x * 3 + y * 7);
        g.fillStyle = k < 0.42 ? (rnd(seed + x + y) < warm ? '#ffd27a' : '#bfe4ff') : '#211e30';
        g.fillRect(x, y, 10, 8);
      }
    }));
    for (let v = 0; v < 3; v++) {
      const w = windows(v * 100 + 7, [0.85, 0.3, 0.6][v]);
      const mat = std({ map: w, emissiveMap: w, emissive: 0xffffff, emissiveIntensity: 0.95, roughness: 0.6, color: 0x777788 });
      const items = [];
      for (let i = 0; i < 16; i++) {
        const side = (i + v) % 2 ? -1 : 1; const near = i % 3 !== 0;
        const hgt = near ? 9 + rnd(v * 31 + i) * 12 : 20 + rnd(v * 17 + i) * 24;
        const wd = 5 + rnd(i + v) * 4;
        items.push({ off: i * 14 + v * 4.7, x: side * (half + (near ? 5.5 : 14) + wd / 2), y: 0, sx: wd, sy: hgt, sz: 7 + rnd(i * 3) * 4, ry: 0 });
      }
      field(box, mat, items, 224, { mirrored: true });
    }
    // shop fronts with neon signs
    const SIGNS = [['كشري التحرير', '#ff4a8a'], ['عصير قصب', '#5aff7a'], ['فول وطعمية', '#ffd23a'], ['قهوة البلد', '#4ad8ff'], ['مكتبة النور', '#c88aff'], ['حلواني مصر', '#ff8a3a'], ['فطير مشلتت', '#ff5a5a'], ['ورد وزهور', '#5affd0']];
    const front = own(new THREE.PlaneGeometry(6.8, 1.9));
    const shopGlass = own(new THREE.PlaneGeometry(7, 2.9));
    SIGNS.forEach(([name, color], k) => {
      const t = own(tex(512, 144, (g, w, h) => {
        g.fillStyle = 'rgba(14,10,26,.92)'; g.fillRect(0, 0, w, h);
        g.strokeStyle = color; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16);
        g.fillStyle = color; g.shadowColor = color; g.shadowBlur = 24;
        g.font = "900 68px Tajawal, 'Segoe UI', sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
        g.fillText(name, w / 2, h / 2 + 4);
      }));
      if (flip) { t.repeat.x = -1; t.offset.x = 1; }
      const lit = own(tex(256, 96, (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffe2b0'); gr.addColorStop(1, '#8a5a3a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
        g.fillStyle = 'rgba(30,16,30,.75)'; for (let x = 0; x < w; x += 44) g.fillRect(x, 0, 6, h);
        for (let i = 0; i < 24; i++) { g.fillStyle = `hsl(${rnd(k * 50 + i) * 360},70%,${35 + rnd(i) * 30}%)`; g.fillRect(8 + rnd(i + k) * (w - 20), h - 24 - rnd(i + 3) * 20, 10, 20); }
      }));
      const sm = basic({ map: t, transparent: true, side: THREE.DoubleSide, toneMapped: false });
      const gm = basic({ map: lit, side: THREE.DoubleSide });
      const items = []; const glassItems = []; const glows = [];
      for (let i = 0; i < 2; i++) {
        const side = (k + i) % 2 ? -1 : 1;
        const off = k * 14 + i * 112;
        items.push({ off, x: side * (half + 3.4), y: 4.1, sx: 1, sy: 1, sz: 1, ry: -side * 2.15 });
        glassItems.push({ off, x: side * (half + 3.5), y: 1.6, sx: 1, sy: 1, sz: 1, ry: -side * 2.15 });
        glows.push({ off, x: side * (half - 1.4), y: 0.03, sx: 2.2, sy: 1, sz: 9, ry: 0, color });
      }
      field(front, sm, items, 224, { mirrored: true });
      field(shopGlass, gm, glassItems, 224, { mirrored: true });
      // the sign's colour smeared along the wet road
      field(plane(1, 1), additive({ opacity: 0.3 }), glows, 224);
    });
    // street lamps with halos and their pools of light
    const pole = own(new THREE.CylinderGeometry(0.09, 0.13, 6, 6)); pole.translate(0, 3, 0);
    const arm = own(new THREE.BoxGeometry(1.7, 0.1, 0.1));
    const bulb = own(new THREE.SphereGeometry(0.24, 10, 8));
    const poleMat = std({ color: 0x2a2a36, roughness: 0.5, metalness: 0.6 });
    const bulbMat = basic({ color: 0xfff0c8, toneMapped: false });
    const lamps = (fn) => Array.from({ length: 12 }, (_, i) => ({ off: i * 18, sx: 1, sy: 1, sz: 1, ry: 0, ...fn(i % 2 ? -1 : 1, i) }));
    field(pole, poleMat, lamps((s) => ({ x: s * (half + 1.1), y: 0 })), 216, { mirrored: true });
    field(arm, poleMat, lamps((s) => ({ x: s * (half + 0.3), y: 5.95 })), 216, { mirrored: true });
    field(bulb, bulbMat, lamps((s) => ({ x: s * (half - 0.5), y: 5.85 })), 216, { mirrored: true });
    field(plane(1, 1), additive({ color: 0xffd8a0, opacity: 0.42 }), lamps((s) => ({ x: s * (half - 1.6), y: 0.025, sx: 5, sz: 9 })), 216);
    // wires and a metro bridge now and then
    const bridge = std({ color: 0x3a3048, roughness: 0.7 });
    field(box, bridge, [{ off: 90, x: 0, y: 7.4, sx: half * 2 + 12, sy: 1.1, sz: 3, ry: 0 }], 320, { mirrored: true });
    field(box, bridge, [-1, 1].map((s) => ({ off: 90, x: s * (half + 2.4), y: 0, sx: 1.2, sy: 7.4, sz: 1.6, ry: 0 })), 320, { mirrored: true });
    const strip = basic({ color: 0x66e8ff, toneMapped: false });
    field(box, strip, [{ off: 90, x: 0, y: 7.5, sx: half * 2 + 12, sy: 0.12, sz: 3.1, ry: 0 }], 320, { mirrored: true });
  } else {
    // dense trees: crossed cards painted leaf by leaf, pines and broad crowns
    const leafy = (pine, seed) => own(tex(256, 384, (g, w, h) => {
      g.fillStyle = '#4a3624'; g.fillRect(w / 2 - 6, h * 0.55, 12, h * 0.45);
      for (let i = 0; i < 2400; i++) {
        const t = rnd(seed + i); const u = rnd(seed + i * 3 + 1) * 2 - 1;
        let x; let y;
        if (pine) { y = h * (0.04 + t * 0.86); x = w / 2 + u * (8 + t * w * 0.42) * (0.75 + 0.25 * Math.sin(t * 28)); }
        else { const a = rnd(seed + i * 5) * 6.3; const r = Math.sqrt(t); x = w / 2 + Math.cos(a) * r * w * 0.44; y = h * 0.34 + Math.sin(a) * r * h * 0.3; }
        const light = 17 + rnd(seed + i * 7) * 24 + (1 - y / h) * 12;
        g.fillStyle = `hsl(${74 + rnd(seed + i * 11) * 46},${34 + rnd(i) * 26}%,${light}%)`;
        g.beginPath(); g.ellipse(x, y, 7 + rnd(i + 2) * 5, 3 + rnd(i + 4) * 3, rnd(i + 6) * 3.14, 0, 6.3); g.fill();
      }
    }));
    const card = own(new THREE.PlaneGeometry(1, 1)); card.translate(0, 0.5, 0);
    for (let v = 0; v < 4; v++) {
      const mat = std({ map: leafy(v < 2, v * 977 + 3), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.5 });
      const a = []; const b = [];
      for (let i = 0; i < (lite ? 16 : 34); i++) {
        const side = (i + v) % 2 ? -1 : 1;
        const deep = rnd(v * 71 + i);
        const hgt = 7 + rnd(v * 13 + i * 5) * 9 + deep * 4;
        const it = { off: i * (lite ? 14 : 6.6) + v * 1.7, x: side * (half + 2.6 + deep * deep * 24), y: -0.2, sx: hgt * 0.62, sy: hgt, sz: 1, ry: rnd(i * 9 + v) * 3 };
        a.push(it); b.push({ ...it, ry: it.ry + Math.PI / 2 });
      }
      field(card, mat, a, lite ? 224 : 224.4, { mirrored: v % 2 === 0 });
      field(card, mat, b, lite ? 224 : 224.4);
    }
    const bush = std({ map: leafy(false, 55), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9 });
    field(card, bush, Array.from({ length: 80 }, (_, i) => ({ off: i * 2.8, x: (i % 2 ? -1 : 1) * (half + 0.9 + rnd(i) * 2.4), y: -0.6, sx: 1.6 + rnd(i + 5) * 1.4, sy: 1.6 + rnd(i + 8), sz: 1, ry: rnd(i + 2) * 0.8 - 0.4 })), 224);
    // rough boulders and a mossy rock wall
    const rock = own(new THREE.IcosahedronGeometry(1, 3));
    const p = rock.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i); const y = p.getY(i); const z = p.getZ(i);
      const k = 0.86 + 0.22 * Math.sin(x * 5.3 + y * 3.1) * Math.sin(z * 4.7 - x * 2.2) + 0.12 * Math.sin(y * 11 + z * 9); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); }
    rock.computeVertexNormals();
    const stone = std({ color: 0x74746a, roughness: 0.5, metalness: 0.12 });
    field(rock, stone, Array.from({ length: 46 }, (_, i) => ({ off: i * 4.9, x: (i % 3 ? -1 : 1) * (half + 1.7 + rnd(i + 30) * 3), y: 0.1, sx: 0.5 + rnd(i) * 1.3, sy: 0.4 + rnd(i + 1) * 1.1, sz: 0.6 + rnd(i + 2) * 1.5, ry: rnd(i + 3) * 6 })), 225.4, { mirrored: true });
    field(rock, std({ color: 0x55603c, roughness: 0.95, flatShading: true }), Array.from({ length: 30 }, (_, i) => ({ off: i * 7.5, x: -(half + 16 + rnd(i) * 8), y: 0, sx: 4, sy: 3 + rnd(i + 4) * 4, sz: 5, ry: rnd(i + 6) * 6 })), 225);
    // guard rail on the other side
    const metal = std({ color: 0xc8ccd0, roughness: 0.35, metalness: 0.8 });
    row(own(new THREE.BoxGeometry(0.1, 0.22, SEG)), metal, half + 0.9, 0.62, SEG, NSEG);
    row(own(new THREE.BoxGeometry(0.12, 0.7, 0.12)), metal, half + 0.95, 0.35, SEG, NSEG);
    // hanging mist
    const mist = additive({ color: 0x8a9a98, opacity: 0.16, side: THREE.DoubleSide });
    field(card, mist, Array.from({ length: 10 }, (_, i) => ({ off: i * 22, x: (i % 2 ? -1 : 1) * (half + 3 + rnd(i) * 6), y: -2, sx: 18, sy: 9, sz: 1, ry: 0 })), 220);
  }

  // ---------------------------------------------------------------- rain and spray
  const drops = lite ? 260 : 800;
  const rainPos = new Float32Array(drops * 6);
  const rainGeo = own(new THREE.BufferGeometry());
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rain = new THREE.LineSegments(rainGeo, own(new THREE.LineBasicMaterial({ color: 0xcfdcf0, transparent: true, opacity: 0.34 * L.rain + 0.06 })));
  rain.frustumCulled = false; root.add(rain);

  const SPRAY = lite ? 40 : 110;
  const sprayPos = new Float32Array(SPRAY * 3); const sprayVel = Array.from({ length: SPRAY }, () => ({ x: 0, y: 0, z: 0, life: 0 }));
  const sprayGeo = own(new THREE.BufferGeometry());
  sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayPos, 3));
  const sprayPts = new THREE.Points(sprayGeo, own(new THREE.PointsMaterial({ map: glowTex, color: 0xdfe8f0, size: 0.5, transparent: true, opacity: kind === 'city' ? 0.14 : 0.2, depthWrite: false })));
  sprayPts.frustumCulled = false; root.add(sprayPts);
  let sprayNext = 0;

  const sky = makeSkyDome(L.sky); root.add(sky);
  let envRT = null;
  const mirrors = [];
  let t = 0;

  return {
    look: L,
    env(renderer) { if (!envRT) envRT = envFromSky(renderer, kind === 'city' ? { ...L.sky, horizon: 0xff7ab8, mid: 0x4a3a9a, sun: 0xffd8a0, sunDir: [0.3, 0.2, 1] } : L.sky, kind === 'city' ? 0x2a2438 : 0x3a4a2a); return envRT.texture; },
    /** A real reflection in the wet road: an upside-down twin of `obj` that follows it (call sync every frame). */
    mirror(obj) { if (lite) return; const twin = obj.clone(true); twinRoot.add(twin); mirrors.push([obj, twin]); },
    unmirror() { for (const [, twin] of mirrors) twinRoot.remove(twin); mirrors.length = 0; },
    sync() {
      for (const [src, twin] of mirrors) { twin.position.copy(src.position); twin.rotation.set(-src.rotation.x, src.rotation.y, -src.rotation.z); twin.visible = src.visible; }
    },
    spray(x, z, speed, dt) {
      if (speed < 8) return;
      for (let k = 0; k < Math.round(dt * speed * 3); k++) {
        const i = sprayNext = (sprayNext + 1) % SPRAY; const v = sprayVel[i]; const side = k % 2 ? 0.85 : -0.85;
        sprayPos[i * 3] = x + side + (Math.random() - 0.5) * 0.3; sprayPos[i * 3 + 1] = 0.15; sprayPos[i * 3 + 2] = z * dir - 1.9;
        v.x = side * Math.random() * 1.4; v.y = 0.6 + Math.random() * 1.6; v.z = speed * (0.55 + Math.random() * 0.2); v.life = 0.5;
      }
    },
    update(zp, worldCamera, dt) {
      t += dt;
      const camera = flip ? { position: new THREE.Vector3(worldCamera.position.x, worldCamera.position.y, -worldCamera.position.z) } : worldCamera;
      sky.follow(camera);
      for (const f of fields) {
        const n = f.items.length;
        for (let i = 0; i < n; i++) {
          const it = f.items[i];
          const rel = (((it.off - zp) % f.span) + f.span) % f.span - 16;
          const z = zp + rel;
          const yaw = bendSlope ? -Math.atan(bendSlope(z)) : 0;
          E.set(0, it.ry + yaw, 0); Q.setFromEuler(E);
          V.set(-bend(z) + it.x, it.y, z); S.set(it.sx, it.sy, it.sz);
          M.compose(V, Q, S);
          for (const m of f.meshes) m.setMatrixAt(i, M);
        }
        for (const m of f.meshes) m.instanceMatrix.needsUpdate = true;
      }
      // rain falls around the camera and streaks backwards
      for (let i = 0; i < drops; i++) {
        const x = camera.position.x + (rnd(i) - 0.5) * 34;
        const y = 11 - ((t * (16 + rnd(i + 1) * 8) + rnd(i + 2) * 11) % 11);
        const z = camera.position.z + ((((rnd(i + 3) * 40 - zp * 0.9) % 40) + 40) % 40) - 2;
        rainPos.set([x, y, z, x, y - 0.55, z - 0.18], i * 6);
      }
      rainGeo.attributes.position.needsUpdate = true;
      for (let i = 0; i < SPRAY; i++) {
        const v = sprayVel[i];
        if (v.life <= 0) { sprayPos[i * 3 + 1] = -50; continue; }
        v.life -= dt; v.y -= 4 * dt;
        sprayPos[i * 3] += v.x * dt; sprayPos[i * 3 + 1] += v.y * dt; sprayPos[i * 3 + 2] += v.z * dt;
      }
      sprayGeo.attributes.position.needsUpdate = true;
    },
    dispose() {
      scene.remove(root, mirrorRoot, twinRoot);
      for (const f of fields) for (const m of f.meshes) m.dispose();
      for (const o of owned) o.dispose?.();
      sky.geometry.dispose(); sky.material.dispose();
      if (envRT) envRT.dispose();
    },
  };
}
