// Draws each reef as its own place: a painted sea floor (the part the child looks at most), things along both sides,
// a big landmark where the fish come from, and what its mechanic needs (boulders, turtles, lanterns, vents, dolphin,
// clam, currents, the blue hole's swirl, the tide, the lighthouse beam). All shapes made in code.
import * as THREE from 'three';
import { HALF_W, TOP } from './sim.js';
import { mat, box, cyl, ball, cone, makeCoral } from './models.js';

const rand = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };

// The floor picture covers x -36..36, z -38..14.
const FW = 72;
const FD = 52;
const PX = 24;

export function floorTexture(kind) {
  const c = document.createElement('canvas');
  c.width = FW * PX;
  c.height = FD * PX;
  const g = c.getContext('2d');
  const r = rand(kind.length * 7919 + kind.charCodeAt(0) * 131);
  const X = (x) => (x + FW / 2) * PX;
  const Z = (z) => (z + 38) * PX;
  const dot = (x, z, rx, rz, color, a = 0) => { g.fillStyle = color; g.beginPath(); g.ellipse(X(x), Z(z), rx * PX, rz * PX, a, 0, Math.PI * 2); g.fill(); };
  const line = (pts, color, w) => { g.strokeStyle = color; g.lineWidth = w * PX; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.stroke(); };
  const fill = (color) => { g.fillStyle = color; g.fillRect(0, 0, c.width, c.height); };
  const scatter = (n, f) => { for (let i = 0; i < n * (FW / 36); i++) f((r() - 0.5) * FW, r() * FD - 38, i); };
  const grad = (a, b) => { const gr = g.createLinearGradient(0, 0, 0, c.height); gr.addColorStop(0, a); gr.addColorStop(1, b); fill(gr); };
  const ripple = (color, w, step, amp) => { for (let z = -38; z < 14; z += step) { const pts = []; for (let x = -FW / 2; x <= FW / 2; x += 0.6) pts.push([x, z + Math.sin(x * 0.9 + z) * amp]); line(pts, color, w); } };
  const star = (x, z, rr, color, turn) => { g.fillStyle = color; g.beginPath(); for (let p = 0; p < 10; p++) { const q = p % 2 ? rr * 0.42 : rr; const t = (p / 10) * Math.PI * 2 + turn; g.lineTo(X(x + Math.cos(t) * q), Z(z + Math.sin(t) * q)); } g.fill(); };
  // the lane the fish swim in: its two edges
  let edge = 'rgba(255,255,255,.55)';

  if (kind === 'sand') {
    grad('#e8c878', '#ffe6a8');
    ripple('rgba(255,255,255,.4)', 0.16, 1.3, 0.35);
    ripple('rgba(190,140,70,.28)', 0.1, 1.3, 0.35);
    scatter(220, (x, z) => dot(x, z, 0.07 + r() * 0.12, 0.06 + r() * 0.1, r() < 0.5 ? '#fff4d8' : '#c8985a'));
    scatter(26, (x, z, i) => star(x, z, 0.42, ['#ff7a4a', '#ff5a8a', '#ffb02a'][i % 3], r() * 6));
    scatter(30, (x, z) => { dot(x, z, 0.3, 0.24, '#ffd0e0'); for (let k = -2; k <= 2; k++) line([[x, z + 0.2], [x + k * 0.13, z - 0.2]], '#e890a8', 0.04); });
  } else if (kind === 'lagoon') {
    grad('#c8f0e0', '#fbf4d8');
    ripple('rgba(255,255,255,.75)', 0.2, 2, 0.6);
    scatter(24, (x, z) => { const s = 1 + r() * 2.2; dot(x, z, s, s * 0.7, 'rgba(40,190,190,.35)', r() * 3); dot(x, z, s * 0.6, s * 0.4, 'rgba(20,150,180,.35)', r()); });
    scatter(140, (x, z) => { for (let k = 0; k < 6; k++) { const a = r() * 6.28; line([[x, z], [x + Math.cos(a) * 0.5, z + Math.sin(a) * 0.5]], k % 2 ? '#3aaa58' : '#6ac86a', 0.09); } });
    scatter(90, (x, z) => dot(x, z, 0.14, 0.11, '#ffffff'));
    edge = 'rgba(255,255,255,.85)';
  } else if (kind === 'garden') {
    grad('#5a4aa0', '#8a6ac0');
    const cols = ['#ff6aa8', '#ff9a4a', '#c06af0', '#4ad8c8', '#ffd23a', '#ff4a6a', '#6a9aff'];
    scatter(620, (x, z, i) => {
      const col = cols[i % cols.length];
      const s = 0.3 + r() * 0.6;
      const soft = Math.abs(x) < HALF_W;
      g.globalAlpha = soft ? 0.55 : 1;
      dot(x, z, s, s, col);
      for (let k = 0; k < 7; k++) { const a = (k / 7) * 6.28 + i; dot(x + Math.cos(a) * s * 0.66, z + Math.sin(a) * s * 0.66, s * 0.18, s * 0.18, 'rgba(255,255,255,.65)'); }
      g.globalAlpha = 1;
    });
  } else if (kind === 'canyon') {
    grad('#b86a2a', '#e8a850');
    for (let k = 0; k < 44; k++) { const z = -38 + k * 1.2; const pts = []; for (let x = -FW / 2; x <= FW / 2; x += 1.5) pts.push([x, z + Math.sin(x * 0.35 + k * 1.7) * 0.7 + r() * 0.3]); line(pts, ['#c87a34', '#f0c070', '#a85a24', '#dc9a48'][k % 4], 0.5 + r() * 0.5); }
    scatter(130, (x, z) => { const pts = [[x, z]]; let px = x, pz = z; for (let k = 0; k < 3; k++) { px += (r() - 0.5) * 1.2; pz += r() * 0.8; pts.push([px, pz]); } line(pts, 'rgba(90,40,10,.4)', 0.07); });
    scatter(160, (x, z) => { dot(x + 0.06, z + 0.08, 0.2, 0.15, 'rgba(70,30,0,.35)'); dot(x, z, 0.2, 0.15, r() < 0.5 ? '#f6d090' : '#c88a48', r()); });
    edge = 'rgba(255,240,200,.65)';
  } else if (kind === 'abyss') {
    grad('#0c2668', '#2a68c0');
    scatter(260, (x, z) => dot(x, z, 0.2 + r() * 0.9, 0.2 + r() * 0.5, 'rgba(8,24,70,.35)', r() * 3));
    // the Blue Hole itself
    const rings = [[7.4, '#4ad8e8'], [6.6, '#2aa8d8'], [5.6, '#1a78c0'], [4.5, '#104e9a'], [3.4, '#082e6e'], [2.3, '#041848'], [1.2, '#010820']];
    for (const [rr, col] of rings) dot(0, -11, rr, rr, col);
    for (let arm = 0; arm < 5; arm++) { const pts = []; for (let i = 0; i < 40; i++) { const a = arm * 1.2566 + i * 0.09; const rr = 0.6 + i * 0.17; pts.push([Math.cos(a) * rr, -11 + Math.sin(a) * rr]); } line(pts, 'rgba(160,230,255,.3)', 0.16); }
    for (let i = 0; i < 60; i++) { const a = (i / 60) * 6.28; dot(Math.cos(a) * 7.6, -11 + Math.sin(a) * 7.6, 0.35 + r() * 0.35, 0.3, i % 3 ? '#c8a878' : '#e86a9a', a); }
    edge = 'rgba(140,220,255,.45)';
  } else if (kind === 'wreck') {
    fill('#b8a878');
    ripple('rgba(110,90,50,.25)', 0.14, 1.6, 0.4);
    // the sunken ship's deck runs down the middle
    for (let x = -HALF_W - 0.4, i = 0; x < HALF_W + 0.3; x += 1.1, i++) {
      g.fillStyle = ['#8a5a30', '#9c6a3a', '#7a4a28'][i % 3];
      g.fillRect(X(x), Z(-26), 1.04 * PX, FD * PX);
      for (let z = -26 + r() * 3; z < 14; z += 3 + r() * 2) { line([[x, z], [x + 1.04, z]], '#4a2a14', 0.09); dot(x + 0.2, z + 0.2, 0.07, 0.07, '#3a2410'); dot(x + 0.84, z + 0.2, 0.07, 0.07, '#3a2410'); }
      line([[x + 1.07, -26], [x + 1.07, 14]], '#3a2008', 0.07);
    }
    scatter(40, (x, z) => { if (Math.abs(x) < HALF_W) dot(x, z, 0.4 + r() * 0.6, 0.3, 'rgba(60,110,60,.35)', r() * 3); });
    for (const [x, z] of [[-2, -18], [2.5, -7]]) { g.fillStyle = '#1a1008'; g.fillRect(X(x - 1), Z(z - 1), 2 * PX, 2 * PX); for (let k = -1; k <= 1; k += 0.5) { line([[x - 1, z + k], [x + 1, z + k]], '#6a6a6a', 0.08); line([[x + k, z - 1], [x + k, z + 1]], '#6a6a6a', 0.08); } }
    scatter(70, (x, z) => { if (Math.abs(x) > HALF_W + 0.6) dot(x, z, 0.16, 0.16, '#ffd23a'); });
    edge = 'rgba(240,210,150,.7)';
  } else if (kind === 'night') {
    grad('#050a20', '#101a44');
    scatter(320, (x, z) => dot(x, z, 0.2 + r() * 0.8, 0.2 + r() * 0.5, 'rgba(40,50,110,.3)', r() * 3));
    scatter(420, (x, z, i) => { const col = ['#5affd8', '#6ab8ff', '#c88aff', '#a8ff6a'][i % 4]; g.shadowColor = col; g.shadowBlur = 12; dot(x, z, 0.04 + r() * 0.06, 0.04 + r() * 0.06, col); g.shadowBlur = 0; });
    scatter(46, (x, z, i) => { const col = ['#2ae8c0', '#a86aff'][i % 2]; g.shadowColor = col; g.shadowBlur = 14; for (let k = 0; k < 7; k++) { const a = -1.57 + (k - 3) * 0.35; line([[x, z], [x + Math.cos(a), z + Math.sin(a)]], col, 0.07); } g.shadowBlur = 0; });
    edge = 'rgba(110,140,255,.4)';
  } else if (kind === 'meadow') {
    grad('#2a7a3a', '#6ab84a');
    scatter(1500, (x, z) => { const h = 0.4 + r() * 0.6; const lean = (r() - 0.5) * 0.5; line([[x, z], [x + lean, z - h]], ['#9ae05a', '#4aa83a', '#c8ec70', '#2a8a4a'][Math.floor(r() * 4)], 0.09); });
    const path = []; for (let z = 14; z > -38; z -= 2) path.push([Math.sin(z * 0.22) * 1.8, z]);
    line(path, 'rgba(240,220,150,.65)', 5.2); line(path, 'rgba(250,235,180,.6)', 3.4);
    scatter(110, (x, z) => { for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.28; dot(x + Math.cos(a) * 0.17, z + Math.sin(a) * 0.17, 0.12, 0.12, '#fff0f8'); } dot(x, z, 0.1, 0.1, '#ffd23a'); });
  } else if (kind === 'ice') {
    grad('#4a86d8', '#a8d4f8');
    const s = 1.7;
    for (let row = 0; row * s * 0.866 < FD; row++) for (let col = 0; col * s * 1.0 < FW + 2; col++) {
      const x = -FW / 2 + col * s + (row % 2 ? s / 2 : 0); const z = -38 + row * s * 0.866;
      g.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.28 + 0.52; g.lineTo(X(x + Math.cos(a) * s * 0.55), Z(z + Math.sin(a) * s * 0.55)); } g.closePath();
      g.fillStyle = ['rgba(60,110,220,.5)', 'rgba(150,220,255,.4)', 'rgba(130,100,230,.35)', 'rgba(230,248,255,.35)'][Math.floor(r() * 4)]; g.fill();
      g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3; g.stroke();
    }
    scatter(120, (x, z) => { line([[x - 0.25, z], [x + 0.25, z]], '#fff', 0.06); line([[x, z - 0.25], [x, z + 0.25]], '#fff', 0.06); });
    edge = 'rgba(240,250,255,.85)';
  } else { // tiles: the old stones under the lighthouse
    fill('#123c48');
    for (let z = -38, row = 0; z < 14; z += 1.6, row++) for (let x = -FW / 2 - (row % 2) * 1.2; x < FW / 2; x += 2.4) {
      g.fillStyle = ['#24606a', '#2c6c74', '#1e505c', '#347a7a'][Math.floor(r() * 4)];
      g.beginPath(); g.roundRect(X(x + 0.08), Z(z + 0.08), 2.24 * PX, 1.44 * PX, 12); g.fill();
    }
    for (const rr of [5.4, 3.6]) { g.strokeStyle = 'rgba(255,220,130,.4)'; g.lineWidth = 8; g.beginPath(); g.arc(X(0), Z(-11), rr * PX, 0, 6.29); g.stroke(); }
    star(0, -11, 3.2, 'rgba(255,220,130,.35)', -Math.PI / 2);
    edge = 'rgba(255,224,140,.55)';
  }
  for (const s of [-1, 1]) line([[s * (HALF_W + 0.1), -27], [s * (HALF_W + 0.1), -0.6]], edge, 0.22);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function floorMesh(kind) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(FW, FD), new THREE.MeshLambertMaterial({ map: floorTexture(kind) }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(0, 0, -38 + FD / 2);
  return m;
}

// ---- things beside the lane ------------------------------------------------------------------------------------------

function rock(color, s, x, y, z, turn) {
  const m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), mat(color));
  m.position.set(x, y, z);
  m.rotation.set(turn, turn * 2, turn * 3);
  return m;
}

const add = (g, o, x, y, z, s = 1, turn = 0) => { o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.y = turn; g.add(o); return o; };

function anemone(color, tip) {
  const g = new THREE.Group();
  g.add(ball(0.7, mat(0x8a4a9a), 0, 0.2, 0, 1, 0.5, 1, 10));
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4; const rr = 0.15 + (i % 4) * 0.16;
    const t = cyl(0.07, 0.11, 0.9, mat(color), Math.cos(a) * rr, 0.7, Math.sin(a) * rr, 6);
    t.rotation.z = -Math.cos(a) * rr; t.rotation.x = Math.sin(a) * rr;
    g.add(t);
    g.add(ball(0.13, mat(tip), Math.cos(a) * rr * 1.7, 1.15, Math.sin(a) * rr * 1.7, 1, 1, 1, 6));
  }
  return g;
}

function crystal(color, glow, h) {
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const hh = h * (1 - i * 0.18);
    const c = cone(0.32 - i * 0.03, hh, mat(color, glow, 0.35), Math.cos(i * 1.9) * 0.35 * (i ? 1 : 0), hh / 2, Math.sin(i * 1.9) * 0.35 * (i ? 1 : 0), 6);
    c.rotation.z = Math.cos(i * 1.9) * 0.35 * (i ? 1 : 0); c.rotation.x = Math.sin(i * 1.9) * 0.3 * (i ? 1 : 0);
    g.add(c);
  }
  return g;
}

function chest() {
  const g = new THREE.Group();
  g.add(box(1.1, 0.6, 0.8, mat(0x8a5a2a), 0, 0.3, 0));
  const lid = cyl(0.4, 0.4, 1.1, mat(0x9a6a34), 0, 0.72, -0.25, 12); lid.rotation.z = Math.PI / 2; g.add(lid);
  for (const x of [-0.4, 0, 0.4]) g.add(box(0.12, 0.64, 0.84, mat(0xffc63a, 0x8a6000, 0.3), x, 0.31, 0));
  for (let i = 0; i < 8; i++) g.add(ball(0.13, mat(0xffd84a, 0x9a7000, 0.4), -0.35 + (i % 4) * 0.23, 0.66, (i < 4 ? 0 : 0.2), 1, 0.4, 1, 8));
  return g;
}

function boatHull(len, color) {
  const g = new THREE.Group();
  g.add(ball(1, mat(color), 0, 0.3, 0, len * 0.5, 0.8, 1.35, 14));
  g.add(box(len * 0.86, 0.25, 2.1, mat(0xc89a5a), 0, 1.0, 0));
  return g;
}

function lighthouse() {
  const g = new THREE.Group();
  g.add(cyl(2.4, 2.9, 1.0, mat(0x5a6a70), 0, 0.5, 0, 10));
  for (let i = 0; i < 6; i++) g.add(cyl(1.25 - i * 0.1, 1.33 - i * 0.1, 0.8, mat(i % 2 ? 0xe84a4a : 0xffffff), 0, 1.4 + i * 0.8, 0, 16));
  g.add(cyl(0.95, 0.95, 0.15, mat(0x2a3a40), 0, 6.0, 0, 16));
  g.add(ball(0.55, mat(0xffe07a, 0xffd23a, 1), 0, 6.55, 0, 1, 1, 1, 12));
  g.add(cone(0.9, 0.9, mat(0xe84a4a), 0, 7.4, 0, 14));
  return g;
}

function palm() {
  const g = new THREE.Group();
  g.add(ball(1.5, mat(0xf2d8a0), 0, 0.1, 0, 1.3, 0.45, 1, 12));
  for (let i = 0; i < 6; i++) g.add(cyl(0.16, 0.2, 0.5, mat(0x9a6a3a), i * 0.1, 0.7 + i * 0.45, 0, 8));
  for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.28; const leaf = ball(1.2, mat(i % 2 ? 0x2a9a4a : 0x4ac85a), 0.55 + Math.cos(a) * 0.95, 3.35, Math.sin(a) * 0.95, 1, 0.08, 0.3, 10); leaf.rotation.y = -a; g.add(leaf); }
  return g;
}

/** Tall things that sway: [x, z, height]. main.js builds them as weeds. */
export function weedsOf(world) {
  const r = rand(world.length * 53 + 7);
  const n = { shallows: 12, lagoon: 20, garden: 14, canyon: 0, bluehole: 6, wreck: 14, night: 10, kelp: 56, crystal: 0, lighthouse: 12 }[world];
  const color = { night: [0x2ad8b0, 0x6a5ae0], kelp: [0x5aa830, 0x8ac83a], wreck: [0x4a7a4a, 0x6a8a3a], bluehole: [0x2a6a9a, 0x3a8aaa], lighthouse: [0x2a7a6a, 0x3a9a7a] }[world] || [0x3aa84a, 0x4fc85a];
  const list = [];
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1;
    list.push([side * (HALF_W + 0.9 + r() * (world === 'kelp' ? 5 : 3)), 2 - (i / n) * 28 - r() * 1.5, world === 'kelp' ? 2.6 + r() * 2.4 : 1.4 + r() * 1.2]);
  }
  return { list, color };
}

/** Everything solid around the lane for one reef. */
export function dressing(world) {
  const g = new THREE.Group();
  const r = rand(world.length * 97 + world.charCodeAt(1));
  const sides = (step, f, from = 2, to = -27) => { let i = 0; for (const side of [-1, 1]) for (let z = from - (side > 0 ? step / 2 : 0); z > to; z -= step, i++) f(side, z, i); };
  const x = (side, out) => side * (HALF_W + 0.9 + out);
  const coral = (k, col, px, pz, s, y = 0) => add(g, makeCoral(k % 3 === 2 && k % 2 ? 0 : k % 4, col), px, y, pz, s, k * 1.7);
  const far = TOP - 4; // the landmark stands behind where the fish appear

  if (world === 'shallows') {
    sides(2.1, (s, z, i) => { add(g, rock(0xd8b884, 0.7, 0, 0, 0, i), x(s, 0.2), 0.2, z); coral(i, [0xff6aa8, 0xff8a3a, 0xffd23a][i % 3], x(s, 0.3), z - 0.4, 1.1, 0.4); if (i % 3 === 0) add(g, anemone(0xff8ad0, 0xffe0f4), x(s, 1.8), 0, z - 1, 1); });
    for (const s of [-1, 1]) for (let z = -2; z > -26; z -= 8) { add(g, cyl(0.35, 0.4, 5, mat(0x9a6a3a), 0, 0, 0, 10), x(s, 3), 2, z); add(g, cyl(0.45, 0.45, 0.25, mat(0x7a4a24), 0, 0, 0, 10), x(s, 3), 4.4, z); }
    add(g, anemone(0xff6ab8, 0xfff0a8), -2.8, 0, far, 2.6); add(g, anemone(0xffa04a, 0xffffff), 2.8, 0, far - 0.5, 2.9); add(g, anemone(0xb06af0, 0xffd0ff), 0, 0, far - 2.5, 2.2);
  } else if (world === 'lagoon') {
    sides(2.6, (s, z, i) => { add(g, rock(0xf0e4c0, 0.75, 0, 0, 0, i), x(s, 0.1), 0.15, z); if (i % 2) add(g, rock(0xe0cc98, 0.5, 0, 0, 0, i + 2), x(s, 1.2), 0.1, z - 0.8); });
    add(g, palm(), -8, 0, -8, 1); add(g, palm(), 8.4, 0, -17, 1.2, 2); add(g, palm(), -4.5, 0, far - 1.5, 1.3, 1); add(g, palm(), 5, 0, far, 1.1, 3);
    add(g, boatHull(5, 0xe8603a), 0.4, 0, far - 2, 1, 0.25);
    for (const [bx, bz, col] of [[-10, -3, 0x2a8ad8], [10.5, -9, 0xffd23a]]) add(g, boatHull(3.5, col), bx, 0, bz, 0.8, 1.5);
  } else if (world === 'garden') {
    const cols = [0xff6aa8, 0xff8a3a, 0xb06ae8, 0x4ad8c8, 0xffd23a, 0xff4a6a];
    sides(1.15, (s, z, i) => { coral(i, cols[i % 6], x(s, 0.1 + (i % 3) * 0.3), z, 1.25 + (i % 3) * 0.3); coral(i + 1, cols[(i + 2) % 6], x(s, 1.7 + r()), z - 0.6, 1.6); });
    for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI; add(g, ball(0.9 - Math.sin(a) * 0.25, mat(cols[i % 6]), 0, 0, 0, 1, 1, 1, 10), Math.cos(a) * 5.2, Math.sin(a) * 3.6 + 0.4, far); if (i % 2) coral(i, cols[(i + 3) % 6], Math.cos(a) * 5.2, far + 0.5, 1.2, Math.sin(a) * 3.6 + 0.8); }
  } else if (world === 'canyon') {
    sides(1.9, (s, z, i) => { const h = 1 + r() * 2.2; for (let k = 0; k < Math.ceil(h); k++) add(g, box(1.9 - k * 0.25, 0.9, 1.9 - k * 0.15, mat([0xd8843a, 0xf0b060, 0xb8642a][(k + i) % 3]), 0, 0, 0), x(s, 0.7 + k * 0.25), 0.45 + k * 0.9, z, 1, r() * 0.6 - 0.3); add(g, rock(0xc87a34, 0.5, 0, 0, 0, i), x(s, -0.3 + r() * 0.2), 0.2, z - 0.9); });
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) add(g, box(2.2, 1, 2, mat([0xd8843a, 0xf0b060, 0xb8642a][k % 3]), 0, 0, 0), s * 4.6, 0.5 + k * 0.9, far, 1, k * 0.2);
    for (let k = 0; k < 5; k++) add(g, box(2.4, 1, 2, mat(k % 2 ? 0xf0b060 : 0xd8843a), 0, 0, 0), -4 + k * 2, 5.6 + Math.sin((k / 4) * Math.PI) * 0.8, far, 1, 0);
  } else if (world === 'bluehole') {
    sides(1.7, (s, z, i) => { add(g, rock(i % 2 ? 0x4a5a8a : 0x38487a, 1.1 + r() * 0.5, 0, 0, 0, i), x(s, 0.8 + r() * 0.3), 0.5, z); if (i % 3 === 0) coral(i, 0x4ad8e8, x(s, 0.2), z - 0.8, 1); if (i % 4 === 0) add(g, rock(0x2a3868, 1.9, 0, 0, 0, i), x(s, 3.6), 1, z); });
    for (let i = 0; i < 9; i++) add(g, rock(i % 2 ? 0x4a5a8a : 0x38487a, 1.5 + r(), 0, 0, 0, i), -8 + i * 2, 0.9, far - r() * 2);
  } else if (world === 'wreck') {
    sides(2.6, (s, z, i) => { const rib = box(0.4, 2.6, 0.4, mat(0x6a4424), 0, 0, 0); rib.position.set(x(s, 0.4), 1.1, z); rib.rotation.z = s * -0.45; g.add(rib); add(g, box(0.5, 0.5, 2.7, mat(0x8a5a30), 0, 0, 0), x(s, -0.1), 0.25, z - 1.2); if (i % 4 === 1) add(g, chest(), x(s, 2), 0, z - 1, 1, s * -0.7); if (i % 3 === 0) add(g, cyl(0.45, 0.45, 1, mat(0x9a6a34), 0, 0, 0, 10), x(s, 2.4 + r()), 0.5, z + 0.4); });
    add(g, boatHull(9, 0x6a4a32), 0, 0.2, far - 1.5, 1.15, 0.12);
    for (const mx of [-2.6, 2.4]) { add(g, cyl(0.2, 0.26, 7, mat(0x5a3a20), 0, 0, 0, 8), mx, 3.5, far - 1.5); add(g, box(3.4, 0.22, 0.22, mat(0x5a3a20), 0, 0, 0), mx, 5.6, far - 1.5); add(g, box(2.6, 2, 0.08, mat(0xd8ccb0), 0, 0, 0), mx, 4.4, far - 1.4); }
  } else if (world === 'night') {
    sides(2.3, (s, z, i) => { add(g, rock(0x1c2250, 0.9 + r() * 0.5, 0, 0, 0, i), x(s, 0.7), 0.4, z); add(g, crystal(i % 2 ? 0x2ae8c0 : 0xb06aff, i % 2 ? 0x18a080 : 0x6a30c0, 1.1 + r()), x(s, i % 3 === 0 ? 0 : 1.9), 0, z - 1); });
    for (let i = 0; i < 7; i++) add(g, crystal(i % 2 ? 0x5a9aff : 0xff7ad8, i % 2 ? 0x2a50c0 : 0xa02a80, 3 + r() * 2), -6 + i * 2, 0, far - (i % 2) * 2);
  } else if (world === 'kelp') {
    sides(3, (s, z, i) => { add(g, rock(0x7a8a5a, 0.8, 0, 0, 0, i), x(s, 0.3), 0.2, z); if (i % 2) coral(i, [0xffd23a, 0xff8a3a][i % 2], x(s, 1.2), z - 1.2, 1); });
    for (let i = 0; i < 8; i++) add(g, rock(0x6a7a4a, 1.6 + r(), 0, 0, 0, i), -7 + i * 2, 0.6, far - 2);
  } else if (world === 'crystal') {
    sides(1.8, (s, z, i) => { add(g, rock(0xc8e4ff, 0.9, 0, 0, 0, i), x(s, 0.6), 0.2, z); add(g, crystal(i % 3 ? 0x9ad8ff : 0xc8a8ff, i % 3 ? 0x3a80c0 : 0x7050c0, 1.3 + r() * 1.4), x(s, 0.5 + r() * 0.5), 0.3, z); if (i % 3 === 0) add(g, crystal(0xe8f8ff, 0x80a0c0, 3), x(s, 2.6), 0, z - 1); });
    for (let i = 0; i < 9; i++) add(g, crystal(i % 2 ? 0x9ad8ff : 0xb8b0ff, 0x4060b0, 2.6 + Math.sin((i / 8) * Math.PI) * 3), -6.4 + i * 1.6, 0, far - (i % 2));
  } else { // lighthouse
    sides(2.2, (s, z, i) => { add(g, box(1.3, 0.8 + (i % 3) * 0.4, 1.6, mat(i % 2 ? 0x4a7078 : 0x3a5a66), 0, 0, 0), x(s, 0.6), 0.4, z, 1, r() * 0.5); if (i % 3 === 1) { add(g, cyl(0.08, 0.1, 1.6, mat(0x2a3a40), 0, 0, 0, 6), x(s, 0), 0.8, z - 1); add(g, ball(0.25, mat(0xffd86a, 0xffb020, 1), 0, 0, 0, 1, 1, 1, 8), x(s, 0), 1.75, z - 1); } if (i % 4 === 0) add(g, rock(0x2a4a54, 1.6, 0, 0, 0, i), x(s, 3.4), 0.8, z); });
    add(g, lighthouse(), 0, 0, far - 1.5, 0.95);
    for (let i = 0; i < 8; i++) add(g, rock(0x35525c, 1.2 + r(), 0, 0, 0, i), (i < 4 ? -7 + i * 1.4 : 2.8 + (i - 4) * 1.4), 0.6, far - r() * 2);
  }
  outer(g, world, r);
  return g;
}

/** Further out, for wide screens: the same reef goes on. */
function outer(g, world, r) {
  const make = {
    shallows: (i) => (i % 3 ? makeCoral(i % 4, [0xff6aa8, 0xff8a3a, 0xffd23a][i % 3]) : anemone(0xff8ad0, 0xffe0f4)),
    lagoon: (i) => (i % 4 ? rock(0xf0e4c0, 0.9, 0, 0, 0, i) : palm()),
    garden: (i) => makeCoral(i % 4, [0xff6aa8, 0xff8a3a, 0xb06ae8, 0x4ad8c8, 0xffd23a][i % 5]),
    canyon: (i) => rock([0xd8843a, 0xf0b060, 0xb8642a][i % 3], 1.5, 0, 0, 0, i),
    bluehole: (i) => rock(i % 2 ? 0x4a5a8a : 0x38487a, 1.4, 0, 0, 0, i),
    wreck: (i) => (i % 5 === 0 ? chest() : i % 2 ? cyl(0.5, 0.5, 1.1, mat(0x9a6a34), 0, 0, 0, 10) : box(1.4, 0.8, 1.2, mat(0x7a5030), 0, 0, 0)),
    night: (i) => crystal(i % 2 ? 0x2ae8c0 : 0xb06aff, i % 2 ? 0x18a080 : 0x6a30c0, 1.6),
    kelp: (i) => (i % 2 ? rock(0x7a8a5a, 1.1, 0, 0, 0, i) : makeCoral(0, 0x8ac83a)),
    crystal: (i) => crystal(i % 2 ? 0x9ad8ff : 0xc8a8ff, i % 2 ? 0x3a80c0 : 0x7050c0, 2),
    lighthouse: (i) => rock(i % 2 ? 0x35525c : 0x2a4a54, 1.4, 0, 0, 0, i),
  }[world];
  for (let i = 0; i < 44; i++) {
    const side = i % 2 ? 1 : -1;
    add(g, make(i), side * (HALF_W + 5 + r() * 12), 0.2, 4 - Math.floor(i / 2) * 1.4 - r() * 1.5, 1 + r() * 0.8, r() * 6);
  }
}

// ---- the mechanics ---------------------------------------------------------------------------------------------------

function boulder() {
  const g = new THREE.Group();
  g.add(rock(0x9a7a5a, 1.05, 0, 0.75, 0, 0.7));
  g.add(rock(0xb8966a, 0.55, 0.6, 0.35, 0.5, 2));
  g.add(ball(0.2, mat(0x6aaa4a), -0.3, 1.6, 0.1, 1.4, 0.5, 1.2, 8));
  return g;
}

function turtle() {
  const g = new THREE.Group();
  g.add(ball(1.1, mat(0x3a8a4a), 0, 0.2, 0, 1.15, 0.55, 0.85, 16));
  for (const [x, z] of [[0, 0], [0.6, 0.25], [-0.6, 0.25], [0.35, -0.35], [-0.35, -0.35]]) g.add(ball(0.3, mat(0x8ac05a), x, 0.66, z, 1, 0.35, 1, 8));
  const head = new THREE.Group();
  head.position.set(1.4, 0.2, 0);
  head.add(ball(0.42, mat(0x9ad070), 0, 0, 0, 1.1, 0.9, 0.9, 12));
  for (const z of [-0.22, 0.22]) { head.add(ball(0.12, mat(0xffffff), 0.22, 0.2, z, 1, 1, 1, 8)); head.add(ball(0.065, mat(0x1a1010), 0.3, 0.24, z, 1, 1, 1, 6)); }
  g.add(head);
  const flippers = [];
  for (const [x, z] of [[0.7, 0.85], [0.7, -0.85], [-0.8, 0.7], [-0.8, -0.7]]) { const f = new THREE.Group(); f.position.set(x, 0.1, z); f.add(ball(0.4, mat(0x7ab85a), 0, 0, Math.sign(z) * 0.25, 0.8, 0.18, 1.3, 10)); g.add(f); flippers.push(f); }
  g.userData.flippers = flippers;
  return g;
}

function dolphin() {
  const g = new THREE.Group();
  const blue = mat(0x5a9ad8);
  g.add(ball(0.75, blue, 0, 0, 0, 2.2, 0.9, 0.85, 18));
  g.add(ball(0.62, mat(0xdff2ff), 0.15, -0.25, 0, 2.1, 0.65, 0.75, 14));
  g.add(ball(0.35, blue, 1.75, -0.05, 0, 1.6, 0.6, 0.6, 10));
  const fin = cone(0.35, 0.8, blue, -0.1, 0.8, 0, 8); fin.rotation.z = 0.5; g.add(fin);
  for (const z of [-0.5, 0.5]) { g.add(ball(0.1, mat(0x102030), 1.2, 0.2, z, 1, 1, 1, 8)); g.add(ball(0.3, blue, 0.4, -0.25, z * 1.4, 1, 0.2, 1, 8)); }
  g.add(ball(0.5, blue, -1.9, 0, 0, 0.7, 0.18, 1.4, 10));
  return g;
}

function clam() {
  const g = new THREE.Group();
  const gold = mat(0xffc83a, 0xa06a00, 0.35);
  const shellHalf = () => { const h = new THREE.Group(); for (let i = 0; i < 7; i++) { const a = -0.95 + i * 0.317; h.add(ball(0.5, gold, Math.sin(a) * 0.55, 0, Math.cos(a) * 0.55 - 0.35, 0.45, 0.3, 1.2, 10)); h.children[i].rotation.y = a; } return h; };
  const bottom = shellHalf(); bottom.position.y = 0.1; g.add(bottom);
  const top = new THREE.Group(); top.position.set(0, 0.25, -0.45); const t = shellHalf(); t.position.set(0, 0, 0.45); top.add(t); g.add(top);
  g.add(ball(0.36, mat(0xffffff, 0xc8e8ff, 0.7), 0, 0.35, 0.15, 1, 1, 1, 14));
  g.userData.lid = top;
  return g;
}

function lamp() {
  const g = new THREE.Group();
  g.add(cyl(0.45, 0.6, 0.35, mat(0x2a3060), 0, 0.18, 0, 10));
  g.add(cyl(0.09, 0.11, 1.3, mat(0x3a4070), 0, 0.9, 0, 8));
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), new THREE.MeshBasicMaterial({ color: 0x4a4a78 }));
  glass.position.y = 1.85; g.add(glass);
  g.add(cone(0.55, 0.4, mat(0x2a3060), 0, 2.5, 0, 10));
  const pool = new THREE.Mesh(new THREE.CircleGeometry(4.4, 40), new THREE.MeshBasicMaterial({ color: 0xffd86a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  pool.rotation.x = -Math.PI / 2; pool.position.y = 0.08; g.add(pool);
  g.userData = { glass, pool };
  return g;
}

function flat(w, d, color, opacity, additive = true) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }));
  m.rotation.x = -Math.PI / 2;
  return m;
}

function arrowTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 64;
  const g = c.getContext('2d');
  g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 11; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(44, 10); g.lineTo(80, 32); g.lineTo(44, 54); g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Builds the reef's mechanic and returns { group, update(d, dt, time), event(e) }. */
export function gimmickView(d) {
  const group = new THREE.Group();
  const kind = d.gimmick;
  let update = () => {};
  const event = () => {};
  if (kind === 'rocks') {
    const pool = [0, 1, 2].map(() => { const b = boulder(); group.add(b); return b; });
    let sig = null;
    let drop = 1;
    update = (dd, dt) => {
      if (sig !== dd.rocks) { sig = dd.rocks; drop = 0; }
      drop = Math.min(1, drop + dt * 1.6);
      pool.forEach((b, i) => { const r = dd.rocks[i]; b.visible = !!r; if (r) b.position.set(r.x, (1 - drop) * (1 - drop) * 12, r.z); });
    };
  } else if (kind === 'turtle') {
    const pool = d.turtles.map(() => { const t = turtle(); t.scale.setScalar(1.05); group.add(t); return t; });
    update = (dd, dt, time) => dd.turtles.forEach((u, i) => {
      const t = pool[i];
      t.position.set(u.x, 0.8 + Math.sin(time * 2 + i) * 0.12, u.z);
      t.rotation.y = u.vx > 0 ? 0 : Math.PI;
      t.userData.flippers.forEach((f, k) => { f.rotation.y = Math.sin(time * 5 + k * 1.6) * 0.45; });
    });
  } else if (kind === 'clam') {
    const c = clam(); c.scale.setScalar(1.35); c.visible = false; group.add(c);
    const halo = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.55, 40), new THREE.MeshBasicMaterial({ color: 0xffe86a, transparent: true, opacity: 0.8, depthWrite: false }));
    halo.rotation.x = -Math.PI / 2; group.add(halo);
    update = (dd, dt, time) => {
      c.visible = halo.visible = !!dd.clam;
      if (!dd.clam) return;
      c.position.set(dd.clam.x, 0.8 + Math.sin(time * 3) * 0.15, dd.clam.z);
      c.userData.lid.rotation.x = -0.5 - Math.sin(time * 4) * 0.25;
      halo.position.set(dd.clam.x, 0.12, dd.clam.z);
      halo.scale.setScalar(1 + Math.sin(time * 6) * 0.1);
    };
  } else if (kind === 'dolphin') {
    const m = dolphin(); m.scale.setScalar(1.15); m.visible = false; group.add(m);
    update = (dd, dt, time) => {
      m.visible = !!dd.dolphin;
      if (!dd.dolphin) return;
      m.position.set(dd.dolphin.x, 1.6 + Math.sin(dd.dolphin.x * 0.6) * 0.8, dd.dolphin.z);
      m.rotation.y = dd.dolphin.vx > 0 ? 0 : Math.PI;
      m.rotation.z = Math.cos(dd.dolphin.x * 0.6) * 0.35;
    };
  } else if (kind === 'dark') {
    const pool = d.lamps.map((l) => { const m = lamp(); m.position.set(l.x, 0, l.z); group.add(m); return m; });
    // darkness lies over the far water; lit lanterns and the hero's own glow cut through it
    const glow = new THREE.Mesh(new THREE.CircleGeometry(5, 40), new THREE.MeshBasicMaterial({ color: 0x3a78ff, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.rotation.x = -Math.PI / 2; glow.position.set(0, 0.07, 0); group.add(glow);
    update = (dd, dt, time) => dd.lamps.forEach((l, i) => {
      const { glass, pool: p } = pool[i].userData;
      const on = l.lit > 0;
      glass.material.color.set(on ? 0xffe07a : l.hits ? 0x9a80c8 : 0x4a4a78);
      glass.scale.setScalar(on ? 1.15 + Math.sin(time * 5) * 0.05 : 1 + l.hits * 0.08);
      p.material.opacity = on ? 0.26 * Math.min(1, l.lit) : 0;
    });
  } else if (kind === 'geyser') {
    const pool = d.vents.map((v) => {
      const m = new THREE.Group();
      m.add(cyl(0.7, 1.15, 0.45, mat(0x6a5a48), 0, 0.22, 0, 12));
      m.add(cyl(0.48, 0.48, 0.06, mat(0x8ae8ff, 0x50b0ff, 0.9), 0, 0.47, 0, 12));
      const warn = new THREE.Mesh(new THREE.RingGeometry(2.6, 2.9, 44), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
      warn.rotation.x = -Math.PI / 2; warn.position.y = 0.1; m.add(warn);
      m.position.set(v.x, 0, v.z); group.add(m);
      return { m, warn };
    });
    update = (dd, dt, time) => dd.vents.forEach((v, i) => {
      const { warn } = pool[i];
      warn.material.opacity = v.t > 0 ? 0.5 + Math.sin(time * 18) * 0.4 : 0;
      warn.scale.setScalar(v.t > 0 ? 1 - (v.t / 1.2) * 0.4 : 1);
    });
  } else if (kind === 'current') {
    const tex = arrowTexture();
    tex.repeat.set(6, 3);
    const bands = [[-7.25, 5.5, 1], [-15, 5, -1]].map(([z, depth, dir]) => {
      const m = flat(HALF_W * 2, depth, 0xffffff, 0.5);
      m.material.map = tex.clone(); m.material.map.needsUpdate = true; m.material.map.repeat.set(5, 3);
      m.position.set(0, 0.06, z); group.add(m);
      const under = flat(HALF_W * 2, depth, 0x2ad8ff, 0.2, false); under.position.set(0, 0.05, z); group.add(under);
      return { m, dir };
    });
    update = (dd, dt) => bands.forEach(({ m, dir }) => {
      const way = dir * dd.flow;
      m.material.map.repeat.x = 5 * way;
      m.material.map.offset.x -= dt * 1.6;
    });
  } else if (kind === 'vortex') {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    g.translate(128, 128); g.strokeStyle = 'rgba(190,240,255,.8)'; g.lineCap = 'round';
    for (let arm = 0; arm < 6; arm++) { g.beginPath(); for (let i = 0; i < 70; i++) { const a = arm * 1.047 + i * 0.055; const rr = 12 + i * 1.6; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.lineWidth = 6; g.stroke(); }
    const m = new THREE.Mesh(new THREE.CircleGeometry(d.vortex.r, 44), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.rotation.x = -Math.PI / 2; m.position.set(d.vortex.x, 0.08, d.vortex.z); group.add(m);
    update = (dd, dt) => { m.rotation.z -= dt * 1.4; };
  } else if (kind === 'tide') {
    const tex = arrowTexture();
    const m = flat(HALF_W * 2, 26, 0x7ad8ff, 0);
    m.material.map = tex; tex.repeat.set(9, 4); tex.center.set(0.5, 0.5);
    m.rotation.z = -Math.PI / 2; // arrows point down the lane, towards the fortress
    m.geometry = new THREE.PlaneGeometry(26, HALF_W * 2);
    m.position.set(0, 0.07, -13); group.add(m);
    update = (dd, dt) => {
      m.material.opacity += ((dd.tide > 0 ? 0.75 : 0) - m.material.opacity) * Math.min(1, dt * 4);
      tex.offset.x -= dt * 2.2;
    };
  } else if (kind === 'beam') {
    const geo = new THREE.BufferGeometry();
    const L = 30;
    geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, Math.sin(-d.beam.w) * L, 0, Math.cos(d.beam.w) * L, Math.sin(d.beam.w) * L, 0, Math.cos(d.beam.w) * L], 3));
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffd86a, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    m.position.set(d.beam.x, 0.2, d.beam.z); group.add(m);
    update = (dd, dt, time) => { m.rotation.y = dd.beam.a; m.material.opacity = 0.28 + Math.sin(time * 5) * 0.04; };
  }
  return { group, update, event };
}
