// Honey Farm drawing, all made in code. World units are the sim's tiles; `p` is pixels per tile and x/y are screen pixels.
import { SIZE, SPOTS } from './sim.js';

const TAU = Math.PI * 2;
const hash = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ell = (g, x, y, rx, ry, fill, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); g.fillStyle = fill; g.fill(); };
const box = (g, x, y, w, h, r, fill, line, lw) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); if (line) { g.strokeStyle = line; g.lineWidth = lw; g.stroke(); } };

/** The part of the farm that never moves, painted once per screen size. `dpr` keeps it sharp. */
export function makeGround(p, dpr) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(SIZE.w * p * dpr); c.height = Math.ceil(SIZE.h * p * dpr);
  const g = c.getContext('2d'); g.setTransform(p * dpr, 0, 0, p * dpr, 0, 0);
  g.fillStyle = '#8cd65a'; g.fillRect(0, 0, SIZE.w, SIZE.h);
  for (let i = 0; i < 260; i++) ell(g, hash(i) * SIZE.w, hash(i + 500) * SIZE.h, 0.5 + hash(i + 9) * 1.4, 0.25 + hash(i + 3) * 0.6, i % 2 ? 'rgba(255,255,160,.13)' : 'rgba(30,110,30,.11)');
  g.strokeStyle = '#4f9a32'; g.lineWidth = 0.09; g.lineCap = 'round';
  for (let i = 0; i < 230; i++) { const x = hash(i + 40) * SIZE.w; const y = hash(i + 900) * SIZE.h; g.beginPath(); g.moveTo(x - 0.25, y - 0.3); g.lineTo(x, y); g.lineTo(x + 0.05, y - 0.45); g.moveTo(x, y); g.lineTo(x + 0.3, y - 0.28); g.stroke(); }
  // trodden paths: hives -> machines -> counter
  const lanes = []; const path = (pts) => lanes.push(pts);
  path([[11, 6], [11, 19.5]]); path([[8, 7.8], [14, 7.8]]); path([[8, 13.8], [14, 13.8]]); path([[8, 19.8], [14, 19.8]]);
  path([[11, 13.8], [19, 13.8], [24, 11]]); path([[19, 13.8], [24, 18.6]]); path([[24, 11], [30, 14.5], [34, 15.5], [34, 19]]);
  // all edges first, then all sand, so crossing paths melt into each other
  for (const [w, col] of [[2.1, '#c9a15c'], [1.7, '#e6c583']]) { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; for (const pts of lanes) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } }
  for (let i = 0; i < 90; i++) ell(g, 8 + hash(i + 70) * 26, 13.3 + hash(i + 71) * 1.1, 0.08, 0.06, 'rgba(120,80,30,.35)');
  // pond with reeds and lily pads
  ell(g, 21, 24.3, 4.3, 2.3, '#d9bd78'); ell(g, 21, 24.3, 3.8, 1.95, '#3fb6dc'); ell(g, 20, 23.8, 2.4, 0.9, 'rgba(255,255,255,.28)');
  for (const [x, y] of [[19.3, 25], [22.6, 23.6], [23, 25]]) { ell(g, x, y, 0.55, 0.3, '#3f9a48'); ell(g, x + 0.1, y - 0.08, 0.14, 0.12, '#ff8ab0'); }
  g.strokeStyle = '#3d7d2c'; g.lineWidth = 0.13; for (let i = 0; i < 9; i++) { const x = 16.6 + i * 0.2; g.beginPath(); g.moveTo(x, 25); g.quadraticCurveTo(x - 0.1, 24.2, x + (i % 3 - 1) * 0.25, 23.4 + hash(i) * 0.5); g.stroke(); }
  // flower beds
  for (let i = 0; i < 26; i++) {
    const cx = [3, 4.5, 18, 29, 31, 30][i % 6] + (hash(i) - 0.5) * 2.4; const cy = [9, 16, 20, 5, 23, 9][i % 6] + (hash(i + 2) - 0.5) * 2.4;
    const col = ['#ff6a8a', '#ffe04a', '#ffffff', '#c88aff', '#ff9a3c'][i % 5];
    for (let k = 0; k < 5; k++) ell(g, cx + Math.cos((k * TAU) / 5) * 0.22, cy + Math.sin((k * TAU) / 5) * 0.22, 0.17, 0.17, col);
    ell(g, cx, cy, 0.14, 0.14, '#f2a81a');
  }
  // the family's mud-brick house
  ell(g, 20.6, 4.7, 3.6, 0.6, 'rgba(0,0,0,.18)');
  box(g, 17.6, 1.6, 5.8, 3.2, 0.3, '#e0ab6c', '#8a5a2a', 0.14);
  box(g, 17.3, 1.1, 6.4, 0.8, 0.2, '#b9783f', '#8a5a2a', 0.12);
  box(g, 19.9, 2.9, 1.3, 1.9, 0.6, '#6a4020');
  for (const x of [18.2, 21.9]) { box(g, x, 2.5, 1, 1, 0.15, '#8fd8f0', '#8a5a2a', 0.12); g.fillStyle = '#8a5a2a'; g.fillRect(x + 0.45, 2.5, 0.1, 1); }
  // palms and bushes around the edge
  const palm = (x, y, s) => {
    ell(g, x + 0.4 * s, y, 1.3 * s, 0.35 * s, 'rgba(0,0,0,.18)');
    g.strokeStyle = '#9a6a34'; g.lineWidth = 0.42 * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 0.2 * s, y - 1.6 * s, x + 0.6 * s, y - 2.8 * s); g.stroke();
    for (let f = 0; f < 7; f++) { const a = (f / 7) * TAU; const tx = x + 0.6 * s + Math.cos(a) * 1.7 * s; const ty = y - 2.8 * s + Math.sin(a) * 0.9 * s + 0.4 * s; g.strokeStyle = f % 2 ? '#2f9440' : '#43ad4c'; g.lineWidth = 0.36 * s; g.beginPath(); g.moveTo(x + 0.6 * s, y - 2.8 * s); g.quadraticCurveTo((x + 0.6 * s + tx) / 2, y - 3.9 * s + Math.sin(a) * 0.4 * s, tx, ty); g.stroke(); }
    ell(g, x + 0.45 * s, y - 2.55 * s, 0.22 * s, 0.22 * s, '#c8802a'); ell(g, x + 0.85 * s, y - 2.55 * s, 0.22 * s, 0.22 * s, '#c8802a');
  };
  for (const [x, y, s] of [[2, 5, 1.1], [3.4, 23, 1.2], [13, 3.4, 0.85], [27.5, 3.6, 1], [31, 26.8, 1.1], [1.6, 14, 0.9], [34, 5, 0.9], [11, 26.6, 0.95]]) palm(x, y, s);
  for (let i = 0; i < 22; i++) { const x = 0.8 + i * 1.7 + hash(i) * 0.6; for (const y of [0.3, 27.7]) { if (x > 36) continue; ell(g, x, y, 0.95, 0.65, '#3f8f34'); ell(g, x - 0.25, y - 0.2, 0.5, 0.35, '#63b84a'); } }
  // wooden fence beside the road
  g.fillStyle = '#a8722e'; for (let y = 0.4; y < SIZE.h; y += 1.5) { if (y > 7 && y < 21) continue; box(g, 36.25, y, 0.34, 1, 0.12, '#b98238', '#7a4a18', 0.07); }
  // road
  g.fillStyle = '#d9bd78'; g.fillRect(36.7, 0, 3.8, SIZE.h); g.fillStyle = '#6a6c78'; g.fillRect(37.1, 0, 3.2, SIZE.h);
  g.fillStyle = '#f2e6b8'; for (let y = 0.5; y < SIZE.h; y += 3) g.fillRect(38.6, y, 0.22, 1.4);
  return c;
}

export function drawHive(g, x, y, p, t, jars, seed) {
  ell(g, x, y + p * 1.05, p * 1.35, p * 0.38, 'rgba(0,0,0,.2)');
  g.fillStyle = '#8a5a24'; g.fillRect(x - p * 0.85, y + p * 0.75, p * 0.22, p * 0.35); g.fillRect(x + p * 0.63, y + p * 0.75, p * 0.22, p * 0.35);
  for (let i = 0; i < 3; i++) box(g, x - p * 0.95, y + p * (0.3 - i * 0.52), p * 1.9, p * 0.5, p * 0.12, i % 2 ? '#e8b030' : '#f8cc50', '#8a5a10', p * 0.08);
  g.beginPath(); g.moveTo(x - p * 1.25, y - p * 0.72); g.lineTo(x, y - p * 1.55); g.lineTo(x + p * 1.25, y - p * 0.72); g.closePath(); g.fillStyle = '#c65a34'; g.fill(); g.strokeStyle = '#7a2e18'; g.lineWidth = p * 0.09; g.stroke();
  ell(g, x, y + p * 0.55, p * 0.22, p * 0.2, '#5a3608');
  for (let k = 0; k < 3; k++) {
    const a = t * (1.6 + k * 0.3) + k * 2.1 + seed; const bx = x + Math.cos(a) * p * 1.75; const by = y - p * 0.5 + Math.sin(a * 1.7) * p * 0.75;
    const wing = Math.abs(Math.sin(t * 30 + k)) * p * 0.14 + p * 0.06;
    ell(g, bx, by - p * 0.16, p * 0.11, wing, 'rgba(255,255,255,.9)');
    ell(g, bx, by, p * 0.19, p * 0.13, '#ffd23a'); g.fillStyle = '#2a1a0a'; g.fillRect(bx - p * 0.03, by - p * 0.12, p * 0.07, p * 0.24);
  }
  for (let j = 0; j < jars; j++) drawJar(g, x + p * (1.45 + (j % 2) * 0.55), y + p * (0.85 - Math.floor(j / 2) * 0.5), p);
  if (jars >= 6) { const b = Math.abs(Math.sin(t * 5)) * p * 0.3; ell(g, x, y - p * 2.15 - b, p * 0.45, p * 0.45, '#fff'); g.fillStyle = '#e8564a'; g.font = `900 ${p * 0.7}px system-ui`; g.textAlign = 'center'; g.fillText('!', x, y - p * 1.9 - b); }
}

export function drawJar(g, x, y, p) {
  box(g, x - p * 0.23, y - p * 0.22, p * 0.46, p * 0.44, p * 0.13, '#ffb820', '#8a5a10', p * 0.06);
  g.fillStyle = '#c65a34'; g.fillRect(x - p * 0.19, y - p * 0.3, p * 0.38, p * 0.11);
  g.fillStyle = 'rgba(255,255,255,.65)'; g.fillRect(x - p * 0.13, y - p * 0.12, p * 0.07, p * 0.22);
}

export function drawCrate(g, x, y, p) {
  box(g, x - p * 0.48, y - p * 0.27, p * 0.96, p * 0.54, p * 0.08, '#d89a48', '#7a4a10', p * 0.07);
  g.strokeStyle = '#7a4a10'; g.beginPath(); g.moveTo(x - p * 0.48, y); g.lineTo(x + p * 0.48, y); g.stroke();
  ell(g, x, y, p * 0.13, p * 0.13, '#ffd23a');
}

export function drawMachine(g, x, y, p, t, m) {
  ell(g, x, y + p * 1.45, p * 2.3, p * 0.45, 'rgba(0,0,0,.2)');
  const busy = m.jars >= 4; const shake = busy ? Math.sin(t * 40) * p * 0.03 : 0;
  g.save(); g.translate(shake, 0);
  box(g, x - p * 1.7, y - p * 1.2, p * 3.4, p * 2.6, p * 0.35, '#5f86c8', '#2f4a80', p * 0.12);
  box(g, x - p * 1.4, y - p * 0.95, p * 2.8, p * 1.05, p * 0.2, '#dff2ff', '#2f4a80', p * 0.07);
  for (let j = 0; j < Math.min(m.jars, 6); j++) drawJar(g, x - p * 1.1 + j * p * 0.45, y - p * 0.4, p);
  g.beginPath(); g.moveTo(x - p * 0.8, y - p * 1.2); g.lineTo(x - p * 1.15, y - p * 1.95); g.lineTo(x + p * 0.15, y - p * 1.95); g.lineTo(x - p * 0.2, y - p * 1.2); g.closePath(); g.fillStyle = '#ffc93a'; g.fill(); g.strokeStyle = '#8a5a10'; g.lineWidth = p * 0.09; g.stroke();
  for (const [cx, r, dir] of [[-0.85, 0.42, 1], [-0.05, 0.3, -1.4]]) {
    g.save(); g.translate(x + p * cx, y + p * 0.7); g.rotate(busy ? t * 4 * dir : 0);
    g.fillStyle = '#ffd23a'; for (let k = 0; k < 6; k++) { g.rotate(TAU / 6); g.fillRect(-p * 0.09, -p * (r + 0.12), p * 0.18, p * 0.2); }
    ell(g, 0, 0, p * r, p * r, '#ffd23a'); ell(g, 0, 0, p * r * 0.35, p * r * 0.35, '#2f4a80'); g.restore();
  }
  ell(g, x + p * 1.15, y + p * 0.7, p * 0.22, p * 0.22, busy ? '#5af08a' : '#e8564a');
  g.restore();
  if (busy) {
    for (let k = 0; k < 3; k++) { const u = (t * 0.9 + k / 3) % 1; ell(g, x + p * (1.1 + u * 0.4), y - p * (1.3 + u * 1.3), p * (0.18 + u * 0.3), p * (0.18 + u * 0.3), `rgba(255,255,255,${0.8 * (1 - u)})`); }
    box(g, x - p * 1.4, y + p * 1.55, p * 2.8, p * 0.3, p * 0.15, 'rgba(0,0,0,.35)');
    box(g, x - p * 1.4, y + p * 1.55, p * 2.8 * Math.max(0.05, Math.min(1, m.t / 2.5)), p * 0.3, p * 0.15, '#5af08a');
  }
  for (let c = 0; c < Math.min(m.crates, 3); c++) drawCrate(g, x + p * 2.4, y + p * (0.9 - c * 0.55), p);
}

export function drawConveyor(g, x, y, p, t) {
  box(g, x, y, p * 7, p * 0.9, p * 0.4, '#4a4a58', '#26262e', p * 0.1);
  g.fillStyle = '#ffd23a'; for (let k = 0; k < 7; k++) g.fillRect(x + ((k * p + t * p * 2) % (p * 6.7)), y + p * 0.2, p * 0.2, p * 0.5);
}

export function drawCounter(g, x, y, p) {
  ell(g, x, y + p * 2.3, p * 1.9, p * 0.45, 'rgba(0,0,0,.2)');
  box(g, x - p * 1.3, y - p * 1.6, p * 2.6, p * 3.8, p * 0.3, '#c8803a', '#6a3a10', p * 0.12);
  for (let i = 1; i < 4; i++) { g.fillStyle = '#a8662a'; g.fillRect(x - p * 1.2, y - p * 1.6 + i * p * 0.95, p * 2.4, p * 0.08); }
  for (let j = 0; j < 4; j++) drawJar(g, x - p * 0.55, y - p * 0.9 + j * p * 0.75, p * 1.15);
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#fff' : '#e8564a'; g.beginPath(); g.roundRect(x - p * 1.6 + i * p * 0.54, y - p * 3.1, p * 0.54, p * 1.15, [0, 0, p * 0.27, p * 0.27]); g.fill(); }
  g.fillStyle = '#7a4a18'; g.fillRect(x - p * 1.5, y - p * 2.1, p * 0.18, p * 0.6); g.fillRect(x + p * 1.32, y - p * 2.1, p * 0.18, p * 0.6);
}

export function drawCashSpot(g, x, y, p, t, pile) {
  g.save(); g.setLineDash([p * 0.45, p * 0.3]); g.lineDashOffset = -t * p; g.strokeStyle = '#fff'; g.lineWidth = p * 0.13; g.beginPath(); g.ellipse(x, y + p * 0.3, p * 1.6, p * 1, 0, 0, TAU); g.stroke(); g.restore();
  const n = Math.min(12, Math.ceil(pile / 12));
  for (let i = 0; i < n; i++) { const cx = x - p * 0.7 + (i % 3) * p * 0.7; const cy = y + p * 0.6 - Math.floor(i / 3) * p * 0.3; ell(g, cx, cy, p * 0.36, p * 0.22, '#ffcf1a'); ell(g, cx, cy - p * 0.05, p * 0.2, p * 0.11, '#ffee80'); }
}

export function drawCustomer(g, x, y, p, t, c, i) {
  const k = c.patience / c.max;
  const bob = Math.abs(Math.sin(t * (k > 0.25 ? 3 : 9) + i)) * p * 0.12;
  ell(g, x, y + p * 0.95, p * 0.65, p * 0.2, 'rgba(0,0,0,.22)');
  g.fillStyle = '#3a3048'; g.fillRect(x - p * 0.33, y + p * 0.45, p * 0.24, p * 0.45); g.fillRect(x + p * 0.09, y + p * 0.45, p * 0.24, p * 0.45);
  box(g, x - p * 0.55, y - p * 0.3 - bob, p * 1.1, p * 1.05, p * 0.35, ['#e8564a', '#3a8ae8', '#8a5ae8', '#3ac88a', '#e89a3a'][c.hue]);
  ell(g, x, y - p * 0.75 - bob, p * 0.55, p * 0.52, '#f2c9a0');
  g.fillStyle = ['#2a1a0a', '#5a3010', '#8a4a18', '#1a1a2a', '#a86a20'][(c.hue + 2) % 5]; g.beginPath(); g.ellipse(x, y - p * 0.92 - bob, p * 0.58, p * 0.42, 0, Math.PI, 0); g.fill();
  for (const s of [-1, 1]) ell(g, x + s * p * 0.19 - p * 0.05, y - p * 0.72 - bob, p * 0.07, p * 0.09, '#2a1a0a');
  g.strokeStyle = '#7a3020'; g.lineWidth = p * 0.07; g.beginPath();
  if (k > 0.5) g.arc(x - p * 0.05, y - p * 0.58 - bob, p * 0.17, 0.3, 2.84); else if (k > 0.25) { g.moveTo(x - p * 0.2, y - p * 0.48 - bob); g.lineTo(x + p * 0.1, y - p * 0.48 - bob); } else g.arc(x - p * 0.05, y - p * 0.36 - bob, p * 0.15, 3.5, 5.9);
  g.stroke();
  box(g, x - p * 0.7, y - p * 1.75 - bob, p * 1.4, p * 0.24, p * 0.12, 'rgba(0,0,0,.35)');
  box(g, x - p * 0.7, y - p * 1.75 - bob, p * 1.4 * Math.max(0.05, k), p * 0.24, p * 0.12, k > 0.5 ? '#5af08a' : k > 0.25 ? '#f0c02a' : '#e8564a');
}

export function drawFarmer(g, x, y, p, t, me, girl) {
  const moving = !!(me.vx || me.vy); const step = moving ? Math.sin(t * 13) : 0;
  const bob = moving ? Math.abs(Math.cos(t * 13)) * p * 0.14 : Math.sin(t * 2.5) * p * 0.03;
  ell(g, x, y + p * 1.05, p * 0.85 - bob * 0.5, p * 0.26, 'rgba(0,0,0,.25)');
  g.save(); g.translate(x, y - bob); g.scale(me.face, 1); if (moving) g.rotate(0.07);
  for (let j = 0; j < me.jars; j++) drawJar(g, -p * 0.9, p * 0.2 - j * p * 0.4, p * 0.95);
  for (let c = 0; c < me.crates; c++) drawCrate(g, -p * 0.95, -p * 0.2 - me.jars * p * 0.4 - c * p * 0.55, p * 0.9);
  for (const s of [-1, 1]) { const off = step * s * p * 0.22; box(g, s * p * 0.2 - p * 0.17 + off, p * 0.4, p * 0.34, p * 0.55, p * 0.14, '#3a5a9a'); ell(g, s * p * 0.2 + off + p * 0.07, p * 0.98, p * 0.24, p * 0.14, '#6a3a18'); }
  box(g, -p * 0.6, -p * 0.5, p * 1.2, p * 1.1, p * 0.4, girl ? '#ff7aa8' : '#4aa83c', '#2a4a1a', p * 0.07);
  box(g, -p * 0.36, -p * 0.05, p * 0.72, p * 0.65, p * 0.18, '#3a5a9a');
  g.strokeStyle = '#f2c9a0'; g.lineWidth = p * 0.22; g.lineCap = 'round'; g.beginPath(); g.moveTo(p * 0.45, -p * 0.2); g.lineTo(p * 0.72 + step * p * 0.15, p * 0.25); g.stroke();
  ell(g, 0, -p * 0.98, p * 0.56, p * 0.54, '#f2c9a0');
  if (girl) { ell(g, -p * 0.48, -p * 0.75, p * 0.2, p * 0.36, '#4a2a12', 0.3); }
  const blink = t % 3.1 < 0.12;
  for (const ex of [0.06, 0.34]) ell(g, p * ex, -p * 1.0, p * 0.075, blink ? p * 0.015 : p * 0.11, '#2a1a0a');
  g.strokeStyle = '#7a3020'; g.lineWidth = p * 0.07; g.beginPath(); g.arc(p * 0.2, -p * 0.82, p * 0.15, 0.3, 2.84); g.stroke();
  ell(g, p * 0.4, -p * 0.82, p * 0.11, p * 0.07, 'rgba(255,100,120,.5)');
  ell(g, 0, -p * 1.34, p * 0.98, p * 0.26, '#e8c868');
  g.beginPath(); g.ellipse(0, -p * 1.45, p * 0.52, p * 0.4, 0, Math.PI, 0); g.fillStyle = '#f2d880'; g.fill(); g.strokeStyle = '#a8883a'; g.lineWidth = p * 0.07; g.stroke();
  g.fillStyle = '#c65a34'; g.fillRect(-p * 0.5, -p * 1.5, p, p * 0.13);
  g.restore();
}

/** The bouncing "walk here" arrow. */
export function drawArrow(g, x, y, p, t) {
  const b = Math.abs(Math.sin(t * 4.5)) * p * 0.55;
  g.save(); g.translate(x, y - b);
  g.beginPath(); g.moveTo(0, 0); g.lineTo(-p * 0.75, -p * 0.85); g.lineTo(-p * 0.3, -p * 0.85); g.lineTo(-p * 0.3, -p * 1.6); g.lineTo(p * 0.3, -p * 1.6); g.lineTo(p * 0.3, -p * 0.85); g.lineTo(p * 0.75, -p * 0.85); g.closePath();
  g.fillStyle = '#ffd23a'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = p * 0.16; g.lineJoin = 'round'; g.stroke(); g.restore();
}

export { SPOTS };
