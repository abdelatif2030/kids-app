// Winter Camp dressing, all made in code: the painted snow field, small animals, the "walk here" arrow and where it points.
import { SIZE, SITE, FIRE } from './sim.js';

const TAU = Math.PI * 2;
const hash = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ell = (g, x, y, rx, ry, fill) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fillStyle = fill; g.fill(); };
export const MARGIN = 9; // metres of deep forest drawn around the field

/** Where the survivor should go next: carry a full load to the building site, else the nearest pine. Pure. */
export function nextGoal(c) {
  const me = c.me;
  if (me.bag >= c.bagMax && c.build) return { x: SITE.x, y: SITE.y, kind: 'site' };
  let best = null; let bd = Infinity;
  for (const t of c.trees) { if (!t.alive) continue; const d = Math.hypot(t.x - me.x, t.y - me.y); if (d < bd) { bd = d; best = t; } }
  if (me.bag > 0 && c.build && (!best || Math.hypot(SITE.x - me.x, SITE.y - me.y) < bd)) return { x: SITE.x, y: SITE.y, kind: 'site' };
  return best ? { x: best.x, y: best.y, kind: 'tree' } : null;
}

/** The part of the field that never moves, painted once per screen size (world metres -> `p` pixels). */
export function makeGround(p, dpr) {
  const total = SIZE + MARGIN * 2;
  const s = Math.min(p * dpr, 4000 / total); // stay under the phone canvas limit
  const c = document.createElement('canvas');
  c.width = c.height = Math.ceil(total * s);
  const g = c.getContext('2d'); g.setTransform(s, 0, 0, s, MARGIN * s, MARGIN * s);
  g.fillStyle = '#bcd8ee'; g.fillRect(-MARGIN, -MARGIN, total, total);
  g.beginPath(); g.roundRect(-0.5, -0.5, SIZE + 1, SIZE + 1, 5); g.fillStyle = '#e3eef9'; g.fill();
  for (let i = 0; i < 220; i++) { const x = hash(i) * SIZE; const y = hash(i + 300) * SIZE; const r = 0.8 + hash(i + 7) * 2.6; ell(g, x, y + r * 0.12, r, r * 0.42, 'rgba(130,175,220,.16)'); ell(g, x, y - r * 0.08, r * 0.92, r * 0.34, 'rgba(255,255,255,.75)'); }
  // wind-shaped drifts, sparkles, little hare tracks and young pines standing in the clearing
  for (let i = 0; i < 90; i++) { const x = 1 + hash(i + 41) * (SIZE - 2); const y = 1 + hash(i + 97) * (SIZE - 2); const w = 1.2 + hash(i) * 2.2; g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 0.22; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - w * 0.45, x + w, y); g.stroke(); g.strokeStyle = 'rgba(120,165,215,.28)'; g.beginPath(); g.moveTo(x - w * 0.8, y + 0.3); g.quadraticCurveTo(x, y - w * 0.22, x + w * 0.8, y + 0.3); g.stroke(); }
  for (let i = 0; i < 260; i++) ell(g, hash(i + 511) * SIZE, hash(i + 733) * SIZE, 0.09, 0.09, i % 2 ? '#ffffff' : '#b8d6f4');
  for (let t = 0; t < 7; t++) for (let k = 0; k < 9; k++) ell(g, 5 + hash(t + 3) * 46 + k * 0.7, 5 + hash(t + 13) * 46 + k * 0.35 + (k % 2) * 0.35, 0.13, 0.09, 'rgba(110,150,200,.45)');
  for (let i = 0; i < 46; i++) {
    const x = 3 + hash(i + 201) * (SIZE - 6); const y = 3 + hash(i + 401) * (SIZE - 6);
    if (Math.hypot(x - FIRE.x, y - FIRE.y) < 7 || Math.hypot(x - SITE.x, y - SITE.y) < 7 || Math.hypot(x - 45, y - 44) < 8.5) continue;
    ell(g, x + 0.3, y + 0.15, 0.9, 0.32, 'rgba(40,70,110,.2)');
    for (let k = 0; k < 3; k++) { const w = 0.85 - k * 0.2; const yy = y - k * 0.55; g.fillStyle = ['#2f7454', '#3c8a62', '#4aa074'][k]; g.beginPath(); g.moveTo(x - w, yy); g.lineTo(x, yy - 1); g.lineTo(x + w, yy); g.fill(); ell(g, x, yy - 0.8, 0.24, 0.13, '#fff'); }
  }
  // trodden trail from the fire to the building site
  g.strokeStyle = 'rgba(160,190,220,.55)'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(FIRE.x, FIRE.y); g.quadraticCurveTo(FIRE.x + 2.5, (FIRE.y + SITE.y) / 2, SITE.x, SITE.y); g.stroke();
  ell(g, FIRE.x, FIRE.y + 0.4, 6, 4.4, 'rgba(255,205,150,.20)'); ell(g, FIRE.x, FIRE.y + 0.3, 3.2, 2.2, '#cbb79c'); ell(g, FIRE.x, FIRE.y + 0.3, 2.6, 1.75, '#dccbb0');
  for (let i = 0; i < 11; i++) { const a = (i / 11) * TAU; ell(g, FIRE.x + Math.cos(a) * 1.5, FIRE.y + 0.25 + Math.sin(a) * 0.85, 0.34, 0.26, '#8d99a8'); }
  // log benches by the fire
  for (const dx of [-3.4, 3.4]) { g.strokeStyle = '#9a6a34'; g.lineWidth = 0.75; g.beginPath(); g.moveTo(FIRE.x + dx - 0.2, FIRE.y - 0.9); g.lineTo(FIRE.x + dx + 0.2, FIRE.y + 1.3); g.stroke(); ell(g, FIRE.x + dx + 0.2, FIRE.y + 1.3, 0.38, 0.34, '#e0b070'); }
  // frozen lake
  ell(g, 45, 44, 7.6, 4.6, '#d5ebf9'); ell(g, 45, 44, 7, 4.1, '#9fd3f2'); ell(g, 43, 42.8, 3.6, 1.4, 'rgba(255,255,255,.45)');
  g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 0.1; g.beginPath(); g.moveTo(41, 45); g.lineTo(45, 44); g.lineTo(47, 46); g.moveTo(45, 44); g.lineTo(48, 42); g.stroke();
  // rocks, frozen tufts and red berry bushes
  for (let i = 0; i < 70; i++) {
    const x = 2 + hash(i + 11) * (SIZE - 4); const y = 2 + hash(i + 71) * (SIZE - 4);
    if (Math.hypot(x - FIRE.x, y - FIRE.y) < 6 || Math.hypot(x - SITE.x, y - SITE.y) < 6) continue;
    if (i % 3 === 0) { ell(g, x, y + 0.25, 1.05, 0.35, 'rgba(40,70,110,.18)'); ell(g, x, y - 0.15, 0.85, 0.6, '#97a6b8'); ell(g, x - 0.1, y - 0.45, 0.65, 0.28, '#fff'); }
    else if (i % 3 === 1) { g.strokeStyle = '#8fa878'; g.lineWidth = 0.11; g.beginPath(); for (let k = -2; k <= 2; k++) { g.moveTo(x, y); g.lineTo(x + k * 0.22, y - 0.75 + Math.abs(k) * 0.12); } g.stroke(); }
    else { ell(g, x, y, 0.75, 0.55, '#3f7a56'); ell(g, x - 0.1, y - 0.3, 0.6, 0.25, '#fff'); for (let k = 0; k < 4; k++) ell(g, x - 0.4 + k * 0.27, y + 0.08 + (k % 2) * 0.18, 0.12, 0.12, '#e0483a'); }
  }
  // the deep forest all round
  for (let row = -MARGIN; row < SIZE + MARGIN; row += 2.6) {
    for (let col = -MARGIN; col < SIZE + MARGIN; col += 2.3) {
      const x = col + hash(row * 31 + col) * 1.4; const y = row + hash(col * 17 + row) * 1.4 + 1.5;
      if (x > -0.8 && x < SIZE + 0.8 && y > -0.2 && y < SIZE + 2) continue;
      const h = 3 + hash(x + y) * 1.6;
      for (let k = 0; k < 3; k++) { const w = 1.35 - k * 0.3; const yy = y - k * h * 0.24; g.fillStyle = ['#2b6a4c', '#357c57', '#409066'][k]; g.beginPath(); g.moveTo(x - w, yy); g.lineTo(x, yy - h * 0.42); g.lineTo(x + w, yy); g.closePath(); g.fill(); }
      ell(g, x, y - h * 0.86, 0.32, 0.2, '#fff');
    }
  }
  return c;
}

/** A few snow hares that hop about and bolt when the survivor comes near. Only for life; they change nothing. */
export function makeHares() { return Array.from({ length: 6 }, (_, i) => ({ x: 8 + hash(i + 2) * 44, y: 8 + hash(i + 9) * 44, tx: 0, ty: 0, wait: hash(i) * 3, hop: 0, face: 1 })); }

export function stepHares(hares, dt, me, rand = Math.random) {
  for (const r of hares) {
    const near = Math.hypot(r.x - me.x, r.y - me.y) < 4;
    if (near && r.hop <= 0) { const a = Math.atan2(r.y - me.y, r.x - me.x) + (rand() - 0.5); r.tx = r.x + Math.cos(a) * 3; r.ty = r.y + Math.sin(a) * 3; r.hop = 0.35; r.wait = 0; }
    else if (r.hop <= 0) { r.wait -= dt; if (r.wait > 0) continue; r.tx = r.x + (rand() - 0.5) * 3; r.ty = r.y + (rand() - 0.5) * 3; r.hop = 0.45; r.wait = 1 + rand() * 3; }
    r.tx = Math.max(2, Math.min(SIZE - 2, r.tx)); r.ty = Math.max(2, Math.min(SIZE - 2, r.ty));
    const k = Math.min(1, dt / r.hop); r.face = r.tx >= r.x ? 1 : -1; r.x += (r.tx - r.x) * k; r.y += (r.ty - r.y) * k; r.hop -= dt;
  }
}

export function drawHare(g, x, y, p, r) {
  const up = r.hop > 0 ? Math.sin((r.hop / 0.45) * Math.PI) * p * 0.6 : 0;
  ell(g, x, y, p * 0.45, p * 0.14, 'rgba(40,70,110,.2)');
  g.save(); g.translate(x, y - up - p * 0.3); g.scale(r.face, 1);
  g.strokeStyle = '#8fa4bc'; g.lineWidth = p * 0.05;
  for (const dx of [0.2, 0.42]) { g.beginPath(); g.ellipse(p * dx, -p * 0.55, p * 0.1, p * 0.36, 0.25, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.stroke(); }
  g.beginPath(); g.ellipse(0, 0, p * 0.46, p * 0.32, 0, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.stroke();
  g.beginPath(); g.arc(p * 0.34, -p * 0.18, p * 0.26, 0, TAU); g.fill(); g.stroke();
  ell(g, p * 0.43, -p * 0.22, p * 0.05, p * 0.06, '#22304a'); ell(g, -p * 0.46, -p * 0.05, p * 0.14, p * 0.14, '#fff');
  g.restore();
}

export function drawArrow(g, x, y, p, t) {
  const b = Math.abs(Math.sin(t * 4.5)) * p * 0.45;
  g.save(); g.translate(x, y - b); g.beginPath(); g.moveTo(0, 0); g.lineTo(-p * 0.7, -p * 0.8); g.lineTo(-p * 0.28, -p * 0.8); g.lineTo(-p * 0.28, -p * 1.45); g.lineTo(p * 0.28, -p * 1.45); g.lineTo(p * 0.28, -p * 0.8); g.lineTo(p * 0.7, -p * 0.8); g.closePath();
  g.fillStyle = '#ffd23a'; g.fill(); g.strokeStyle = '#8a5a00'; g.lineJoin = 'round'; g.lineWidth = p * 0.12; g.stroke(); g.restore();
}
