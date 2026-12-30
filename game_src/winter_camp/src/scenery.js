// Winter Camp helpers: where the snow hares hop, the "walk here" arrow and where it points (the world is drawn in view.js).
import { SIZE, SITE, FIRE } from './sim.js';

const hash = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

/** Where the survivor should go next: carry a full load to the building site, else the nearest pine. Pure. */
export function nextGoal(c) {
  const me = c.me;
  if (me.bag >= c.bagMax && c.build) return { x: SITE.x, y: SITE.y, kind: 'site' };
  let best = null; let bd = Infinity;
  for (const t of c.trees) { if (!t.alive) continue; const d = Math.hypot(t.x - me.x, t.y - me.y); if (d < bd) { bd = d; best = t; } }
  if (me.bag > 0 && c.build && (!best || Math.hypot(SITE.x - me.x, SITE.y - me.y) < bd)) return { x: SITE.x, y: SITE.y, kind: 'site' };
  return best ? { x: best.x, y: best.y, kind: 'tree' } : null;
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

export function drawArrow(g, x, y, p, t) {
  const b = Math.abs(Math.sin(t * 4.5)) * p * 0.45;
  g.save(); g.translate(x, y - b); g.beginPath(); g.moveTo(0, 0); g.lineTo(-p * 0.7, -p * 0.8); g.lineTo(-p * 0.28, -p * 0.8); g.lineTo(-p * 0.28, -p * 1.45); g.lineTo(p * 0.28, -p * 1.45); g.lineTo(p * 0.28, -p * 0.8); g.lineTo(p * 0.7, -p * 0.8); g.closePath();
  g.fillStyle = '#ffd23a'; g.fill(); g.strokeStyle = '#8a5a00'; g.lineJoin = 'round'; g.lineWidth = p * 0.12; g.stroke(); g.restore();
}
