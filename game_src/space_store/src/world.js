// The look of each of the twelve stations: its sky and light, the floor under the child's feet, the world round the
// deck (planets, moon rocks, red dunes, snow pines, the sea, jungle, cave crystals, factory chimneys, clouds, party
// lights, lava, the golden mall) and what drifts in the air.
import { THREE, mat, glow, flatMat, box, rbox, cyl, ball, cone, torus, dodeca, lathe, canvasTex } from './kit.js';
import { bakeStatic } from '../../cozy_kit/merge_static.js';

const L = (top, mid, horizon, sun, sunDir, o = {}) => ({ top, mid, horizon, sun, sunDir, ...o });

export const THEMES = {
  orbit: { sky: L(0x0c0a30, 0x2a1e6a, 0x8a5ac8, 0xffe8c0, [0.4, 0.5, -0.7], { stars: 1 }), hemi: [0xcfd0ff, 0x6a4aa8, 1.5], sunPower: 2.1, floor: 'plates', tile: ['#3e3a86', '#36327a', '#5ae0f0'], edge: 0x4a42a0, rail: 0x3ae8d8, trim: 0x2fd0b4, awning: 0x2fa8e0, air: 'spark', scene: 'planet', accent: '#6a5ae8' },
  moon: { sky: L(0x04040e, 0x10122a, 0x3a4060, 0xffffff, [-0.5, 0.45, -0.75], { stars: 1.4 }), hemi: [0xbfd0ff, 0x50566a, 1.25], sunPower: 2.4, floor: 'plates', tile: ['#8a94b4', '#7c86a8', '#ffd86a'], edge: 0x5a6078, rail: 0xffd23a, trim: 0x3a66d8, awning: 0x5a6ae8, air: 'spark', scene: 'moon', accent: '#5a6ae8' },
  mars: { sky: L(0x5a2a4a, 0xc8603a, 0xffb078, 0xfff0d0, [0.6, 0.4, -0.7], { clouds: 0.35, cloudColor: 0xffc8a0 }), hemi: [0xffe0c8, 0x8a3a2a, 1.25], sunPower: 2.1, floor: 'plates', tile: ['#9a5a4a', '#8a4e40', '#ffb46a'], edge: 0x9a4a34, rail: 0xff7a3a, trim: 0xe8603a, awning: 0xd8503a, air: 'dust', scene: 'mars', accent: '#d8603a' },
  ice: { sky: L(0x081a44, 0x1a5a9a, 0x9ae0e8, 0xeaffff, [-0.3, 0.35, -0.9], { stars: 0.8, clouds: 0.5, cloudColor: 0x6affc8 }), hemi: [0xdaf4ff, 0x5a7ab0, 1.35], sunPower: 1.8, floor: 'ice', tile: ['#d8f4ff', '#bfe6fa', '#8ac4e8'], edge: 0x5a9ac8, rail: 0x8ae8ff, trim: 0x2aa8e8, awning: 0x3ab8e8, air: 'snow', scene: 'ice', accent: '#2a98d8' },
  ocean: { sky: L(0x1a6ac8, 0x5ab8f0, 0xcff4ff, 0xfff6d8, [0.35, 0.6, -0.7], { clouds: 0.8 }), hemi: [0xe8faff, 0x2a8aa8, 1.3], sunPower: 2.0, floor: 'planks', tile: ['#e8b878', '#d8a262', '#a87840'], edge: 0x8a5a30, rail: 0xffffff, trim: 0x18a8c8, awning: 0xff7a5a, air: 'bubble', scene: 'ocean', accent: '#1898c8' },
  jungle: { sky: L(0x1a5a5a, 0x4ab89a, 0xd8ffb8, 0xfff4c0, [-0.4, 0.55, -0.7], { clouds: 0.5 }), hemi: [0xf0ffd8, 0x2a6a3a, 1.25], sunPower: 2.0, floor: 'planks', tile: ['#d8a868', '#c89254', '#8a5c30'], edge: 0x5a7a30, rail: 0x8a5a30, trim: 0x3aa84a, awning: 0x46b84a, air: 'leaf', scene: 'jungle', accent: '#2a9a4a' },
  crystal: { sky: L(0x06041a, 0x180c3a, 0x3a1a6a, 0x9a7aff, [0.2, 0.7, -0.6], { stars: 0.4 }), hemi: [0xb8a8ff, 0x3a2060, 1.15], sunPower: 1.4, floor: 'tiles', tile: ['#6a5aa8', '#5a4a96', '#3a2a70'], edge: 0x2a1a50, rail: 0x7ae8ff, trim: 0x9a5aff, awning: 0x8a4ae8, air: 'spark', scene: 'cave', accent: '#7a4ae8' },
  toys: { sky: L(0x2a1a5a, 0x7a4aa8, 0xffc89a, 0xffe0b0, [-0.6, 0.45, -0.65], { clouds: 0.4, cloudColor: 0xffb0c8 }), hemi: [0xfff0e0, 0x6a4a8a, 1.3], sunPower: 2.0, floor: 'checker', tile: ['#ffe08a', '#7ac8f0', '#e8a848'], edge: 0xe8603a, rail: 0xffd23a, trim: 0xff6a3a, awning: 0xff5a8a, air: 'spark', scene: 'factory', accent: '#e8603a' },
  cloud: { sky: L(0x3a7ae8, 0x8ac8ff, 0xffd8e8, 0xfff0d8, [0.5, 0.4, -0.75], { clouds: 1 }), hemi: [0xffffff, 0x8a9ad8, 1.4], sunPower: 1.8, floor: 'tiles', tile: ['#ffffff', '#eaf2ff', '#c0d4f4'], edge: 0xffc8e0, rail: 0xffc62e, trim: 0xff7ab8, awning: 0xff7ab8, air: 'spark', scene: 'clouds', accent: '#e85a9a' },
  party: { sky: L(0x10042a, 0x3a0a6a, 0xd83a9a, 0xff9ae0, [0, 0.5, -0.85], { stars: 1, clouds: 0.5, cloudColor: 0x4ac8ff }), hemi: [0xe8c8ff, 0x4a2a80, 1.35], sunPower: 1.5, floor: 'disco', tile: ['#3a2a7a', '#4a2a8a', '#6a3ab0'], edge: 0xd83a9a, rail: 0xff5ac8, trim: 0xd83ac8, awning: 0xff4a9a, air: 'confetti', scene: 'party', accent: '#c83aa8' },
  volcano: { sky: L(0x14060e, 0x4a1020, 0xe8582a, 0xffa060, [-0.35, 0.3, -0.88], { stars: 0.5, clouds: 0.6, cloudColor: 0x3a1820 }), hemi: [0xffd0b0, 0x5a2018, 1.25], sunPower: 1.9, floor: 'tiles', tile: ['#7a6a78', '#6a5a68', '#3a2c38'], edge: 0x2a1a20, rail: 0xffa030, trim: 0xe8482a, awning: 0xe86a2a, air: 'ember', scene: 'volcano', accent: '#e8582a' },
  mall: { sky: L(0x0a0828, 0x2a1a6a, 0xffb86a, 0xfff0c0, [0.45, 0.45, -0.75], { stars: 1.2, clouds: 0.4, cloudColor: 0xc86aff }), hemi: [0xfff4e0, 0x5a3a8a, 1.4], sunPower: 2.0, floor: 'marble', tile: ['#fff6e0', '#f6e4c0', '#d8a848'], edge: 0xc89028, rail: 0xffc62e, trim: 0x8a4ae8, awning: 0x8a4ae8, air: 'spark', scene: 'mall', accent: '#b8801a' },
};

function floorTexture(t, w, d) {
  const [a, b, line] = t.tile;
  return canvasTex(512, 512, (x) => {
    x.fillStyle = a;
    x.fillRect(0, 0, 512, 512);
    const n = t.floor === 'disco' || t.floor === 'checker' ? 4 : 4;
    const s = 512 / n;
    if (t.floor === 'planks') {
      for (let i = 0; i < 8; i++) {
        x.fillStyle = i % 2 ? b : a; x.fillRect(0, i * 64, 512, 64);
        x.fillStyle = line; x.fillRect(0, i * 64, 512, 3); x.fillRect(((i * 197) % 512), i * 64, 4, 64);
        x.strokeStyle = 'rgba(90,50,20,.18)'; x.lineWidth = 2;
        for (let k = 0; k < 4; k++) { x.beginPath(); const y = i * 64 + 14 + k * 13; x.moveTo(0, y); x.bezierCurveTo(140, y + 7, 300, y - 8, 512, y + 2); x.stroke(); }
        for (const px of [(i * 197 + 16) % 512, (i * 197 + 496) % 512]) { x.fillStyle = line; x.beginPath(); x.arc(px, i * 64 + 18, 4, 0, 7); x.arc(px, i * 64 + 46, 4, 0, 7); x.fill(); }
      }
      return;
    }
    for (let i = 0; i < n * n; i++) {
      const px = (i % n) * s;
      const py = Math.floor(i / n) * s;
      const odd = ((i % n) + Math.floor(i / n)) % 2;
      x.fillStyle = odd ? b : a;
      x.fillRect(px, py, s, s);
      x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(px + 6, py + 6, s - 12, 5);
      x.fillStyle = 'rgba(0,0,0,.08)'; x.fillRect(px + 6, py + s - 11, s - 12, 5);
      x.strokeStyle = line; x.lineWidth = 5; x.strokeRect(px, py, s, s);
      if (t.floor === 'plates') { x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 2; x.strokeRect(px + 14, py + 14, s - 28, s - 28); if ((i * 7) % 5 === 0) { x.strokeStyle = line; x.globalAlpha = 0.28; x.lineWidth = 4; x.beginPath(); x.arc(px + s / 2, py + s / 2, s * 0.2, 0, 7); x.stroke(); x.globalAlpha = 1; } x.fillStyle = line; for (const [dx, dy] of [[18, 20], [s - 18, 20], [18, s - 20], [s - 18, s - 20]]) { x.beginPath(); x.arc(px + dx, py + dy, 5, 0, 7); x.fill(); } }
      if (t.floor === 'ice') { x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 3; x.beginPath(); x.moveTo(px + 20, py + s - 30); x.lineTo(px + s * 0.45, py + s * 0.5); x.lineTo(px + s * 0.55, py + s * 0.55); x.lineTo(px + s - 24, py + 24); x.stroke(); }
      if (t.floor === 'disco') { x.fillStyle = ['#ff5ac8', '#5af0ff', '#ffd23a', '#8a6aff'][(i * 3) % 4]; x.globalAlpha = 0.33; x.fillRect(px + 12, py + 12, s - 24, s - 24); x.globalAlpha = 1; }
      if (t.floor === 'marble') { x.strokeStyle = 'rgba(190,140,60,.35)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(px, py + ((i * 47) % s)); x.bezierCurveTo(px + 40, py + 20, px + 80, py + s - 20, px + s, py + ((i * 83) % s)); x.stroke(); if (odd) { x.fillStyle = line; x.save(); x.translate(px + s / 2, py + s / 2); x.rotate(0.785); x.fillRect(-9, -9, 18, 18); x.restore(); } }
      if (t.floor === 'tiles') { x.fillStyle = 'rgba(255,255,255,.14)'; for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(px + ((k * 53 + i * 31) % (s - 20)) + 10, py + ((k * 71 + i * 17) % (s - 20)) + 10, 4, 0, 7); x.fill(); } }
    }
  }, [w / 9, d / 9]);
}

/** Deck slab(s) with a lit rail along the back and sides and a low lip at the front (nothing hides the child). */
function makeDeck(scene, t, level) {
  const b = level.bounds;
  const g = new THREE.Group();
  const parts = level.key === 'cloud' ? [[b.z0 - 0.5, -2.7], [-1.5, b.z1 + 0.6]] : [[b.z0 - 0.5, b.z1 + 0.6]];
  const w = b.x1 - b.x0 + 1;
  const edge = mat(t.edge, { rough: 0.45, metal: 0.3 });
  for (const [z0, z1] of parts) {
    const d = z1 - z0;
    const top = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: floorTexture(t, w, d), roughness: t.floor === 'ice' || t.floor === 'marble' ? 0.18 : 0.62, metalness: t.floor === 'plates' ? 0.15 : 0.05 }));
    top.rotation.x = -Math.PI / 2;
    top.position.set(0, 0, (z0 + z1) / 2);
    top.receiveShadow = true;
    top.userData.dynamic = true;
    g.add(top);
    rbox(g, w + 0.3, 0.7, d + 0.3, edge, 0, -0.37, (z0 + z1) / 2, 0.4);
    rbox(g, w - 0.8, 0.5, d - 0.8, mat(t.edge, { rough: 0.6 }), 0, -0.9, (z0 + z1) / 2, 0.5);
    // a shop floor, not bare plates: a wide walkway down the middle with lit edges, and a round emblem on it
    const aisle = new THREE.Mesh(new THREE.PlaneGeometry(4.6, d - 0.6), new THREE.MeshStandardMaterial({ color: t.trim, roughness: 0.7, transparent: true, opacity: 0.28, depthWrite: false }));
    aisle.rotation.x = -Math.PI / 2; aisle.position.set(0, 0.012, (z0 + z1) / 2); aisle.receiveShadow = true; aisle.userData.dynamic = true; g.add(aisle);
    for (const x of [-2.45, 2.45]) box(g, 0.14, 0.04, d - 0.6, glow(t.rail, 0.7), x, 0.02, (z0 + z1) / 2);
    for (const [r, c] of [[2.1, t.rail], [1.35, t.trim]]) torus(g, r, 0.06, glow(c, 0.55), 0, 0.03, (z0 + z1) / 2).rotation.x = Math.PI / 2;
    // little pods outside the rails: a glass planter, stacked crates and a lamp, turn about
    for (let i = 0, z = z0 + 1.4; z < z1 - 0.6; i++, z += 3.4) for (const side of [-1, 1]) {
      const x = side * (w / 2 + 1.05), kind = (i + (side > 0 ? 1 : 0)) % 3;
      cyl(g, 0.85, 0.6, 0.5, edge, x, -0.35, z, 14);
      torus(g, 0.85, 0.05, glow(t.rail, 1.2), x, -0.1, z).rotation.x = Math.PI / 2;
      if (kind === 0) {
        for (const [dx, dy, dz, r, c] of [[0, 0.35, 0, 0.42, 0x46c86a], [0.28, 0.62, 0.1, 0.28, 0x7ae08a], [-0.24, 0.7, -0.12, 0.24, 0x2aa86a]]) ball(g, r, mat(c), x + dx, dy, z + dz, 1, 1, 1, 10);
        for (const [dx, dy, dz] of [[0.3, 0.9, 0.1], [-0.25, 0.94, 0], [0.05, 0.7, 0.42]]) ball(g, 0.11, glow(0xff8ac8, 1), x + dx, dy, z + dz, 1, 1, 1, 8);
      } else if (kind === 1) {
        rbox(g, 0.75, 0.6, 0.75, mat(0xffb03a), x - 0.1, 0.2, z, 0.1); rbox(g, 0.5, 0.42, 0.5, mat(0x3ac8e8), x + 0.05, 0.72, z + 0.05, 0.08); rbox(g, 0.42, 0.34, 0.42, mat(0xff5a8a), x + 0.45, 0.07, z + 0.45, 0.07);
      } else {
        cyl(g, 0.07, 0.1, 1.5, mat(0xe8ecf8, { metal: 0.5, rough: 0.25 }), x, 0.6, z, 8);
        ball(g, 0.3, glow(0xffe08a, 1.5), x, 1.5, z, 1, 1, 1, 12);
        torus(g, 0.46, 0.04, mat(t.trim, { metal: 0.3 }), x, 1.5, z).rotation.x = Math.PI / 2.4;
      }
    }
    for (let i = 0; i <= 12; i++) box(g, 0.5, 0.1, 0.05, glow(t.rail, 1.3), -w / 2 + 0.6 + (i * (w - 1.2)) / 12, -0.4, z1 + 0.17);
    const post = mat(0xe8ecf8, { metal: 0.5, rough: 0.25 });
    for (const x of [-w / 2, w / 2]) {
      box(g, 0.08, 0.09, d, glow(t.rail, 0.9), x, 0.72, (z0 + z1) / 2);
      for (let z = z0 + 0.3; z <= z1; z += 1.5) { cyl(g, 0.05, 0.07, 0.75, post, x, 0.37, z, 8); ball(g, 0.09, post, x, 0.76, z, 1, 1, 1, 8); }
    }
    box(g, w, 0.09, 0.08, glow(t.rail, 0.9), 0, 0.72, z0);
    for (let x = -w / 2 + 0.3; x <= w / 2; x += 1.5) cyl(g, 0.05, 0.07, 0.75, post, x, 0.37, z0, 8);
  }
  for (const x of [-w / 2, w / 2]) for (const z of [b.z0 - 0.5, b.z1 + 0.6]) {
    cyl(g, 0.12, 0.2, 2.1, mat(0xe8ecf8, { metal: 0.4, rough: 0.3 }), x, 1.05, z, 10);
    ball(g, 0.26, glow(t.rail, 1.5), x, 2.25, z);
    torus(g, 0.34, 0.035, mat(t.trim, { metal: 0.3 }), x, 2.25, z).rotation.x = Math.PI / 2;
  }
  scene.add(g);
  bakeStatic(g);
}

// ---- the world round the deck --------------------------------------------------------------------------------------

const R = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

/** Points well outside the deck (never in front, where they would hide the child). */
function ring(rand, n, near = 2.5, far = 22) {
  const out = [];
  while (out.length < n) {
    const side = rand();
    let x;
    let z;
    if (side < 0.5) { x = -34 + rand() * 68; z = -11 - near - rand() * far; } else { x = (side < 0.75 ? -1 : 1) * (11 + near * 0.6 + rand() * far); z = -14 + rand() * 24; }
    out.push([x, z]);
  }
  return out;
}

function planet(g, x, y, z, r, colors, ringCol) {
  const tex = canvasTex(256, 128, (c) => {
    const gr = c.createLinearGradient(0, 0, 0, 128);
    colors.forEach((col, i) => gr.addColorStop(i / (colors.length - 1), col));
    c.fillStyle = gr;
    c.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 18; i++) { c.fillStyle = `rgba(255,255,255,${0.08 + (i % 3) * 0.05})`; c.beginPath(); c.ellipse((i * 83) % 256, (i * 37) % 128, 30 + (i % 4) * 14, 3 + (i % 3) * 2, 0, 0, 7); c.fill(); }
  });
  const p = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.28, fog: false }));
  p.position.set(x, y, z);
  p.userData.dynamic = true;
  g.add(p);
  if (ringCol) {
    const rg = new THREE.Mesh(new THREE.RingGeometry(r * 1.35, r * 1.8, 64), new THREE.MeshBasicMaterial({ color: ringCol, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false, fog: false }));
    rg.position.set(x, y, z);
    rg.rotation.set(-1.25, 0.25, 0);
    rg.userData.dynamic = true;
    g.add(rg);
  }
  return p;
}

function ground(g, color, y, rand, bumps = 0, bumpColor = color) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), mat(color, { rough: 1 }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  m.receiveShadow = true;
  g.add(m);
  for (const [x, z] of ring(rand, bumps, 1, 30)) ball(g, 1 + rand() * 2.6, mat(bumpColor, { rough: 1 }), x, y, z, 1.4, 0.35 + rand() * 0.3, 1.2, 12);
}

const SCENES = {
  planet(g, rand) {
    planet(g, -16, -9, -48, 15, ['#ffd0a0', '#ff8a5a', '#d84a5a', '#8a3a7a'], 0x9affff);
    planet(g, 24, 8, -60, 5, ['#a0e8ff', '#3a7ac8', '#2a3a8a']);
    for (const [x, z] of ring(rand, 12, 1, 14)) { const y = -1.5 - rand() * 3; dodeca(g, 0.4 + rand() * 0.8, mat(0x6a5a9a, { flat: true, rough: 0.9 }), x, y, z).rotation.set(rand() * 3, rand() * 3, 0); }
    for (const s of [-1, 1]) {
      // solar wings of the station
      for (let i = 0; i < 4; i++) { rbox(g, 1.5, 0.08, 3.4, mat(0x2a5ad8, { metal: 0.6, rough: 0.2, glow: 0.18 }), s * (11.6 + i * 1.65), -0.5, -3, 0.06); box(g, 0.08, 0.1, 3.4, mat(0xffc62e, { metal: 0.6 }), s * (10.8 + i * 1.65), -0.5, -3); }
      cyl(g, 0.18, 0.18, 8, mat(0xd8def0, { metal: 0.6, rough: 0.3 }), s * 13, -0.62, -3, 8).rotation.z = Math.PI / 2;
    }
    for (const x of [-6, 0, 6]) { lathe(g, [[0, 0], [1.4, 0.2], [1.6, 1.2], [1.0, 2.2], [0, 2.5]], mat(0xe8ecf8, { metal: 0.35, rough: 0.3 }), x, -0.8, -12.4, 20); torus(g, 1.55, 0.1, glow(0x3ae8d8, 1), x, 0.5, -12.4).rotation.x = Math.PI / 2; for (const a of [-0.5, 0, 0.5]) ball(g, 0.22, glow(0xffe8a0, 1.3), x + Math.sin(a) * 1.5, 1.0, -12.4 + Math.cos(a) * 1.5, 1, 1, 0.5); }
  },
  moon(g, rand) {
    ground(g, 0x8a90a4, -1.4, rand, 24, 0x9aa0b4);
    for (const [x, z] of ring(rand, 20, 1, 22)) { const r = 0.7 + rand() * 1.6; torus(g, r, r * 0.22, mat(0xb4bacb, { rough: 1 }), x, -1.35, z).rotation.x = Math.PI / 2; ball(g, r * 0.85, mat(0x646a80, { rough: 1 }), x, -1.42, z, 1, 0.08, 1); }
    planet(g, 15, 10, -55, 7, ['#bfe8ff', '#2a8ae8', '#1a5ac8', '#d8f0ff']);
    for (const x of [-8, 8]) { ball(g, 2.4, mat(0xe8ecf8, { metal: 0.3, rough: 0.3 }), x, -1.2, -13, 1, 0.85, 1, 20); torus(g, 2.3, 0.12, mat(0x3a66d8), x, -0.6, -13).rotation.x = Math.PI / 2; ball(g, 0.6, glow(0xffe8a0, 1), x, 0.0, -10.9, 1, 1, 0.4); }
    // the barn for the space cows
    box(g, 4, 2.4, 2.4, mat(0xd8503a), 0, -0.2, -13.4); cone(g, 3, 1.5, mat(0x8a2a2a), 0, 1.7, -13.4, 4).rotation.y = Math.PI / 4; box(g, 1.1, 1.5, 0.1, mat(0xfff0d8), 0, -0.6, -12.15);
  },
  mars(g, rand) {
    ground(g, 0xc8603a, -1.4, rand, 30, 0xd8724a);
    for (const [x, z] of ring(rand, 16, 3, 24)) { const h = 1.5 + rand() * 4.5; cyl(g, 0.5 + rand(), 1.4 + rand(), h, mat(rand() < 0.5 ? 0xa84a30 : 0xbc5a38, { rough: 1, flat: true }), x, -1.4 + h / 2, z, 7); cyl(g, 0.55 + rand() * 0.9, 0.7 + rand(), 0.4, mat(0xe8905a, { rough: 1, flat: true }), x, -1.4 + h, z, 7); }
    for (const x of [-7, 0, 7]) {
      ball(g, 2.6, mat(0xd8fff4, { rough: 0.08, metal: 0.35, opacity: 0.35 }), x, -0.4, -13, 1, 0.8, 1, 24);
      for (let i = 0; i < 6; i++) { ball(g, 0.5, mat(0x46b84a), x - 1.4 + i * 0.55, -0.4 + (i % 2) * 0.3, -13); ball(g, 0.14, mat(0xf0402a), x - 1.4 + i * 0.55, -0.1 + (i % 2) * 0.3, -12.5); }
      torus(g, 2.6, 0.12, mat(0xe8ecf8, { metal: 0.5 }), x, -0.4, -13).rotation.x = Math.PI / 2;
    }
    planet(g, -22, 14, -60, 3, ['#d8c8b0', '#8a7a6a']);
  },
  ice(g, rand) {
    ground(g, 0xe4f4ff, -1.4, rand, 30, 0xf6fcff);
    for (const [x, z] of ring(rand, 34, 1, 18)) {
      const s = 0.7 + rand() * 0.9;
      cyl(g, 0.15 * s, 0.2 * s, 0.6 * s, mat(0x6a4a3a), x, -1.2, z, 7);
      for (let i = 0; i < 3; i++) { cone(g, (1.1 - i * 0.26) * s, 1.1 * s, mat(0x2a7a72, { rough: 0.9 }), x, -0.6 + i * 0.6 * s, z, 9); cone(g, (0.55 - i * 0.12) * s, 0.5 * s, mat(0xffffff), x, -0.3 + i * 0.6 * s, z, 9); }
    }
    for (const [x, z] of ring(rand, 12, 14, 18)) { const h = 5 + rand() * 7; cone(g, 3 + rand() * 3, h, mat(0x8ac4e8, { flat: true, rough: 0.35 }), x, -1.4 + h / 2, z, 6); cone(g, 1.4, h * 0.34, mat(0xffffff, { flat: true }), x, -1.4 + h * 0.86, z, 6); }
    for (const x of [-5.5, 5.5]) { ball(g, 2, mat(0xf0faff, { rough: 0.9 }), x, -1.2, -12.6, 1, 0.9, 1, 20); for (const y of [-0.5, 0.2]) torus(g, Math.sqrt(4 - (y + 1.2) ** 2 / 0.81), 0.04, mat(0xbfe0f4), x, y, -12.6).rotation.x = Math.PI / 2; ball(g, 0.6, glow(0xffc86a, 0.9), x, -0.9, -10.75, 1, 1.25, 0.35); }
  },
  ocean(g, rand) {
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(220, 220, 60, 60), new THREE.MeshStandardMaterial({ color: 0x1aa8c8, roughness: 0.12, metalness: 0.35 }));
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -1.5;
    sea.userData.dynamic = true;
    sea.name = 'sea';
    g.add(sea);
    for (const [x, z] of ring(rand, 9, 4, 24)) {
      ball(g, 2 + rand() * 2, mat(0xf4d890, { rough: 1 }), x, -1.8, z, 1.3, 0.35, 1.1);
      cyl(g, 0.14, 0.22, 2.6, mat(0xa86a38), x, -0.2, z, 8);
      for (let i = 0; i < 6; i++) { const a = i * 1.047; const l = ball(g, 1.0, mat(i % 2 ? 0x2aa84a : 0x4ac85a), x + Math.cos(a) * 0.9, 1.1, z + Math.sin(a) * 0.9, 1.15, 0.08, 0.35, 10); l.rotation.set(0, -a, -0.35); }
    }
    for (const x of [-8.5, 8.5]) { cyl(g, 0.8, 1.1, 4.5, mat(0xffffff), x, 0.4, -12.6, 14); for (let i = 0; i < 3; i++) cyl(g, 1.03 - i * 0.07, 1.06 - i * 0.07, 0.55, mat(0xe8403a), x, -0.8 + i * 1.3, -12.6, 14); ball(g, 0.6, glow(0xfff0a0, 1.6), x, 3.0, -12.6); cone(g, 0.9, 0.8, mat(0xe8403a), x, 3.8, -12.6, 14); }
    for (const [x, z] of [[-3, -13], [3.5, -14]]) { ball(g, 1.2, mat(0xff7a5a), x, -1.3, z, 1.5, 0.5, 0.8); cyl(g, 0.06, 0.06, 2.6, mat(0x8a5a30), x, 0, z, 6); cone(g, 1.1, 2.0, mat(0xffffff, { side: THREE.DoubleSide }), x + 0.4, 0.3, z, 3); }
    planet(g, 20, 14, -62, 5, ['#ffffff', '#cfe8ff']);
  },
  jungle(g, rand) {
    ground(g, 0x2a7a3a, -1.4, rand, 30, 0x3a8a40);
    for (const [x, z] of ring(rand, 46, 0.6, 16)) {
      const h = 1.2 + rand() * 2.6;
      const col = [0x2a9a4a, 0x46b84a, 0x1a7a5a, 0x7ac84a][Math.floor(rand() * 4)];
      cyl(g, 0.16, 0.26, h, mat(0x7a5030), x, -1.4 + h / 2, z, 7);
      for (const [dx, dy, dz, r] of [[0, 0.2, 0, 1.1], [0.75, -0.2, 0.2, 0.7], [-0.7, -0.1, 0.1, 0.75]]) ball(g, r, mat(col, { rough: 0.9 }), x + dx, -1.4 + h + dy, z + dz, 1, 0.8, 1, 12);
    }
    for (const [x, z] of ring(rand, 26, 0.3, 8)) { const col = [0xff5a8a, 0xffd23a, 0xb46aff, 0xff8a3a][Math.floor(rand() * 4)]; cyl(g, 0.04, 0.05, 1.2, mat(0x46b84a), x, -0.8, z, 6); for (let i = 0; i < 5; i++) { const a = i * 1.256; ball(g, 0.28, mat(col), x + Math.cos(a) * 0.3, -0.2, z + Math.sin(a) * 0.3, 1, 0.3, 0.7, 10).rotation.y = -a; } ball(g, 0.16, glow(0xfff4a0, 0.7), x, -0.12, z); }
    planet(g, -20, 13, -60, 6, ['#fff0c0', '#ffb08a']);
  },
  cave(g, rand) {
    ground(g, 0x24143e, -1.4, rand, 34, 0x332054);
    for (const [x, z] of ring(rand, 40, 0.6, 14)) {
      const h = 0.8 + rand() * 3.2;
      if (rand() < 0.45) { const col = [0x7ae8ff, 0xb48aff, 0xff8ae0][Math.floor(rand() * 3)]; const c = cyl(g, 0.16, 0.34, h, mat(col, { glow: 0.65, flat: true, rough: 0.15 }), x, -1.4 + h / 2, z, 6); c.rotation.z = (rand() - 0.5) * 0.6; cone(g, 0.16, 0.4, mat(col, { glow: 0.9, flat: true }), x - Math.sin(c.rotation.z) * h / 2, -1.4 + h + 0.18, z, 6).rotation.z = c.rotation.z; } else cone(g, 0.7 + rand(), h * 1.5, mat(0x3a2860, { flat: true, rough: 1 }), x, -1.4 + h * 0.75, z, 7);
    }
    for (let i = 0; i < 26; i++) { const x = -20 + rand() * 40; const h = 1.5 + rand() * 4; cone(g, 0.6 + rand(), h, mat(0x2a1a48, { flat: true }), x, 11 - h / 2, -18 - rand() * 8, 7).rotation.x = Math.PI; }
  },
  factory(g, rand) {
    ground(g, 0x6a4a8a, -1.4, rand, 10, 0x7a5a9a);
    for (const [x, z] of ring(rand, 16, 2, 18)) {
      const h = 2 + rand() * 3.5;
      const col = [0xff7a3a, 0x3ab8e8, 0xffd23a, 0xff5a8a, 0x8ae06a][Math.floor(rand() * 5)];
      rbox(g, 2 + rand() * 1.5, h, 2, mat(col, { rough: 0.6 }), x, -1.4 + h / 2, z, 0.3);
      if (rand() < 0.5) { cyl(g, 0.35, 0.45, 1.8, mat(0xe8ecf8, { metal: 0.4 }), x + 0.5, -0.6 + h, z, 10); torus(g, 0.38, 0.1, mat(0xe8403a), x + 0.5, 0.2 + h, z).rotation.x = Math.PI / 2; } else cone(g, 1.6, 1.2, mat(0x5a3a7a), x, -0.8 + h, z, 4).rotation.y = Math.PI / 4;
      for (const dx of [-0.5, 0.5]) box(g, 0.45, 0.5, 0.06, glow(0xfff0a0, 0.9), x + dx, -1.4 + h * 0.6, z + 1.02);
    }
    for (const [x, y, r] of [[-9.5, 2.2, 1.8], [9.5, 1.8, 1.5], [0, 2.8, 2.0]]) {
      torus(g, r, r * 0.2, mat(0xffc62e, { metal: 0.5, rough: 0.3 }), x, y, -11.8);
      for (let i = 0; i < 10; i++) { const a = i * 0.628; box(g, r * 0.3, r * 0.3, r * 0.3, mat(0xffc62e, { metal: 0.5, rough: 0.3 }), x + Math.cos(a) * r * 1.22, y + Math.sin(a) * r * 1.22, -11.8).rotation.z = a; }
      for (let i = 0; i < 3; i++) box(g, r * 1.9, r * 0.14, 0.15, mat(0xe8a020, { metal: 0.5 }), x, y, -11.8).rotation.z = i * 1.047;
      cyl(g, r * 0.24, r * 0.24, 0.5, mat(0x39406a), x, y, -11.8, 14).rotation.x = Math.PI / 2;
    }
  },
  clouds(g, rand) {
    const puff = (x, y, z, s, col = 0xffffff) => { for (const [dx, dy, dz, r] of [[0, 0, 0, 1], [1.1, -0.15, 0.2, 0.7], [-1.1, -0.2, 0.1, 0.75], [0.4, 0.45, -0.3, 0.7], [-0.4, 0.3, 0.3, 0.6]]) ball(g, r * s, mat(col, { rough: 1, glow: 0.2, glowColor: 0xd8c8ff }), x + dx * s, y + dy * s, z + dz * s, 1, 0.75, 1, 12); };
    for (const [x, z] of ring(rand, 46, 0, 26)) puff(x, -3 - rand() * 2.5, z, 1 + rand() * 2, rand() < 0.25 ? 0xffe0f0 : 0xffffff);
    for (let x = -14; x <= 14; x += 4.6) puff(x, -5, 13, 2.2);
    [0xff6a6a, 0xffb627, 0xfff06a, 0x6ae08a, 0x6ac8ff, 0xb48aff].forEach((col, i) => torus(g, 15 - i * 0.75, 0.38, glow(col, 0.5), 0, -3, -24, Math.PI, 60));
    for (const [x, y, z] of [[-11, 1, -12], [11, 2.5, -14], [0, 3.6, -19]]) { puff(x, y - 1.2, z, 1.2); cyl(g, 0.8, 0.9, 1.8, mat(0xffd8ee), x, y, z, 12); cone(g, 1.1, 1.4, mat(0xb48aff), x, y + 1.6, z, 12); ball(g, 0.3, glow(0xfff0a0, 1.2), x, y + 0.1, z + 0.85, 1, 1.3, 0.3); }
  },
  party(g, rand) {
    planet(g, -18, 4, -52, 9, ['#ff9ae0', '#8a3ac8', '#3a1a8a'], 0xffd23a);
    planet(g, 22, -6, -44, 7, ['#9affe8', '#2a9ac8', '#2a3a9a']);
    for (const [x, z] of ring(rand, 30, 0.5, 14)) { const col = [0xff5ac8, 0x5af0ff, 0xffd23a, 0x8a6aff, 0x7aff8a][Math.floor(rand() * 5)]; const y = -0.5 + rand() * 4; ball(g, 0.4 + rand() * 0.3, mat(col, { rough: 0.15, metal: 0.2, glow: 0.22 }), x, y, z, 1, 1.25, 1); cyl(g, 0.01, 0.01, 1.4, mat(0xffffff), x, y - 1.1, z, 4); }
    for (const x of [-10.6, 10.6]) for (const z of [-7, 0]) { rbox(g, 1.3, 2.6, 1.1, mat(0x201850), x, 0.6, z, 0.2); for (const y of [0.1, 1.3]) { torus(g, 0.38, 0.08, glow(0x5af0ff, 1.3), x, y, z + 0.57); ball(g, 0.24, mat(0x4a3a90, { metal: 0.5 }), x, y, z + 0.52, 1, 1, 0.4); } }
    for (let i = 0; i < 40; i++) ball(g, 0.16, glow([0xff5ac8, 0x5af0ff, 0xffd23a][i % 3], 1.6), -13 + i * 0.67, 4.2 - Math.sin((i % 10) / 9 * Math.PI) * 1.1, -10.5, 1, 1, 1, 8);
    for (const x of [-13, -6.3, 0.4, 7.1, 13.2]) cyl(g, 0.1, 0.14, 5.6, mat(0xd8def0, { metal: 0.6 }), x, 1.4, -10.5, 8);
  },
  volcano(g, rand) {
    ground(g, 0x2a1a20, -1.4, rand, 30, 0x3a2830);
    for (let i = 0; i < 34; i++) { const [x, z] = ring(rand, 1, 0.5, 18)[0]; ball(g, 0.8 + rand() * 1.8, glow(rand() < 0.5 ? 0xff5a1a : 0xff8a1a, 1.2), x, -1.43, z, 1.5, 0.04, 0.8, 14).rotation.y = rand() * 3; }
    for (const [x, z, h] of [[-15, -28, 13], [10, -34, 17], [24, -22, 9]]) {
      cyl(g, h * 0.16, h * 0.75, h, mat(0x3a2028, { flat: true, rough: 1 }), x, -1.4 + h / 2, z, 11);
      cyl(g, h * 0.15, h * 0.15, 0.3, glow(0xff7a1a, 2), x, -1.3 + h, z, 11);
      for (let i = 0; i < 4; i++) box(g, 0.35, h * 0.55, 0.2, glow(0xff5a1a, 1.4), x - h * 0.22 + i * h * 0.15, h * 0.48 - 1.4, z + h * 0.42).rotation.set(-0.5, 0, (i - 1.5) * 0.28);
      for (let i = 0; i < 5; i++) ball(g, 0.9 + i * 0.45, mat(0x5a3a44, { rough: 1 }), x + i * 0.9, h + i * 1.25, z, 1, 0.8, 1, 10);
    }
    for (const [x, z] of ring(rand, 20, 1, 10)) dodeca(g, 0.5 + rand(), mat(0x4a3038, { flat: true, rough: 1 }), x, -1.1, z).rotation.set(rand() * 3, rand() * 3, 0);
  },
  mall(g, rand) {
    planet(g, -20, 2, -56, 11, ['#fff0c0', '#ffb84a', '#d86a6a', '#7a3aa8'], 0xffd23a);
    planet(g, 24, 12, -60, 4, ['#c8a0ff', '#6a3ac8']);
    const gold = mat(0xffc62e, { metal: 0.75, rough: 0.22 });
    for (const x of [-9.6, -3.2, 3.2, 9.6]) { cyl(g, 0.3, 0.36, 4.6, mat(0xfff6e4, { rough: 0.25 }), x, 1.5, -10.6, 14); ball(g, 0.42, gold, x, 3.95, -10.6); cyl(g, 0.5, 0.5, 0.25, gold, x, -0.7, -10.6, 14); }
    for (const x of [-6.4, 0, 6.4]) { torus(g, 3.2, 0.2, gold, x, 3.2, -10.6, Math.PI, 40); torus(g, 2.9, 0.07, glow(0xfff0a0, 1.5), x, 3.2, -10.6, Math.PI, 40); ball(g, 0.4, glow(0x5af0ff, 1.4), x, 6.4, -10.6); }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const h = 3 + rand() * 4; rbox(g, 2.2, h, 2.2, mat([0x6a4ae8, 0x3a8ae8, 0xd84a9a, 0x2ab8a8][i], { rough: 0.4, metal: 0.2 }), s * (13 + rand() * 3), -2 + h / 2, -9 + i * 4.5, 0.4); for (let y = -0.4; y < h - 2.4; y += 1) box(g, 1.6, 0.3, 0.05, glow(0xfff0a0, 1), s * 13.9, y, -7.86 + i * 4.5); }
  },
};

const AIR = { spark: { color: 0xfff0b0, size: 0.11, vy: 0.25, n: 90 }, dust: { color: 0xffb880, size: 0.14, vy: -0.1, vx: 1.2, n: 120 }, snow: { color: 0xffffff, size: 0.15, vy: -0.9, n: 220 }, bubble: { color: 0xd8f8ff, size: 0.16, vy: 0.6, n: 80 }, leaf: { color: 0xa8f060, size: 0.2, vy: -0.5, vx: 0.5, n: 90 }, ember: { color: 0xff8a2a, size: 0.15, vy: 0.9, n: 150 }, confetti: { color: 0xffffff, size: 0.18, vy: -0.8, n: 160, multi: true } };

function makeAir(kind, low) {
  const a = AIR[kind] || AIR.spark;
  const n = low ? Math.round(a.n / 2) : a.n;
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    pos.set([Math.random() * 30 - 15, Math.random() * 8, Math.random() * 24 - 13], i * 3);
    c.setHex(a.multi ? [0xff5ac8, 0x5af0ff, 0xffd23a, 0x7aff8a, 0x8a6aff][i % 5] : a.color);
    col.set([c.r, c.g, c.b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ size: a.size, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false }));
  p.frustumCulled = false;
  p.userData.tick = (dt, t, boost = 1) => {
    for (let i = 0; i < n; i++) {
      let x = pos[i * 3] + ((a.vx || 0) * boost + Math.sin(t + i) * 0.15) * dt;
      let y = pos[i * 3 + 1] + a.vy * dt;
      if (y < 0) y += 8; else if (y > 8) y -= 8;
      if (x > 15) x -= 30;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
    }
    g.attributes.position.needsUpdate = true;
  };
  return p;
}

/** Builds the deck and everything round it. Returns what moves each frame. */
export function buildWorld(scene, level, low) {
  const t = THEMES[level.key];
  makeDeck(scene, t, level);
  const env = new THREE.Group();
  SCENES[t.scene](env, R(level.n * 977 + 13));
  scene.add(env);
  env.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  bakeStatic(env);
  const air = makeAir(t.air, low);
  scene.add(air);
  // walls inside the deck: lava channels on the volcano
  if (level.key === 'volcano') for (const [x0, z0, x1, z1] of level.walls) {
    const a = Math.max(x0, level.bounds.x0 - 0.5);
    const b = Math.min(x1, level.bounds.x1 + 0.5);
    const lava = new THREE.Mesh(new THREE.PlaneGeometry(b - a, z1 - z0), new THREE.MeshStandardMaterial({ color: 0xff7a1a, emissive: 0xff4a0a, emissiveIntensity: 1.3, map: canvasTex(128, 64, (x) => { x.fillStyle = '#ff9a2a'; x.fillRect(0, 0, 128, 64); for (let i = 0; i < 30; i++) { x.fillStyle = i % 2 ? '#fff06a' : '#c8300a'; x.beginPath(); x.ellipse((i * 47) % 128, (i * 29) % 64, 4 + (i % 5) * 2, 3 + (i % 3), 0, 0, 7); x.fill(); } }, [(b - a) / 3, 1]) }));
    lava.rotation.x = -Math.PI / 2;
    lava.position.set((a + b) / 2, 0.03, (z0 + z1) / 2);
    lava.name = 'lava';
    scene.add(lava);
    for (const z of [z0, z1]) for (let x = a + 0.3; x < b; x += 0.62) dodeca(scene, 0.2, mat(0x2a1c24, { flat: true }), x, 0.08, z);
  }
  const belts = level.belts.map((bt) => {
    const tex = canvasTex(128, 128, (x) => { x.fillStyle = '#2a3260'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#6af0ff'; x.lineWidth = 16; x.lineJoin = 'round'; x.beginPath(); x.moveTo(42, 24); x.lineTo(86, 64); x.lineTo(42, 104); x.stroke(); }, [bt.w / 1.3, 1]);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(bt.w, bt.d), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(bt.x, 0.02, bt.z);
    m.receiveShadow = true;
    if (bt.vx < 0) tex.repeat.x *= -1;
    scene.add(m);
    for (const s of [-1, 1]) box(scene, bt.w, 0.1, 0.1, mat(0xd8def0, { metal: 0.6, rough: 0.25 }), bt.x, 0.05, bt.z + s * (bt.d / 2 + 0.05));
    return { tex, v: Math.abs(bt.vx) / 1.3, sign: bt.vx < 0 ? 1 : -1 };
  });
  const lava = scene.getObjectByName('lava');
  const sea = env.getObjectByName('sea');
  const seaPos = sea && sea.geometry.attributes.position;
  return {
    theme: t,
    tick(dt, time, windy) {
      air.userData.tick(dt, time, windy ? 7 : 1);
      for (const b of belts) b.tex.offset.x += b.sign * b.v * dt;
      if (lava) lava.material.map.offset.x += dt * 0.08;
      if (seaPos) {
        for (let i = 0; i < seaPos.count; i++) seaPos.setZ(i, Math.sin(seaPos.getX(i) * 0.45 + time * 1.4) * 0.16 + Math.cos(seaPos.getY(i) * 0.6 + time) * 0.14);
        seaPos.needsUpdate = true;
        sea.geometry.computeVertexNormals();
      }
    },
  };
}
