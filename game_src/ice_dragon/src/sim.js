// Ice Dragon with no drawing. A small hero walks a maze of ice blocks above turquoise water; a giant segmented dragon winds
// along the channels around it. The hero fires by itself at the nearest dragon segment, shrine or barrel in range. Numbered
// shrines (shoot them to zero) give an ally or the triple shot. Explosive barrels can be PUSHED (walk into them) toward the
// channel: when the dragon touches one, or a shot hits it, it blasts every segment nearby. Break all armored segments to win.
// The hero is never hurt: the dragon only roars. Deterministic with a seed.
import { rng, clamp } from '../../cozy_kit/ui.js';

export const AREA = 8; // the ice area is [-8, 8]
export const LOOP = 10.8; // the dragon's channel is a square ring at this distance
export const SEG = 1.7;
export const RANGE = 10;

export const LEVELS = [
  { id: 1, ar: 'واحة الثلج', en: 'Snow Oasis', seg: 11, hp: 6, speed: 2.0, shrines: 3, barrels: 3, layout: 0 },
  { id: 2, ar: 'بحيرة الفيروز', en: 'Turquoise Lake', seg: 15, hp: 9, speed: 2.3, shrines: 4, barrels: 3, layout: 0 },
  { id: 3, ar: 'عرين تنين الواحة', en: 'Oasis Dragon Lair', seg: 20, hp: 13, speed: 2.6, shrines: 4, barrels: 4, layout: 1 },
  // 2026-11-21: three more hunts, a longer dragon each time
  { id: 4, ar: 'جسر الواحة', en: 'Oasis Bridge', seg: 23, hp: 15, speed: 2.8, shrines: 5, barrels: 4, layout: 1 },
  { id: 5, ar: 'بحيرة الواحة الهادية', en: 'Calm Oasis Lake', seg: 26, hp: 17, speed: 2.9, shrines: 5, barrels: 5, layout: 2 },
  { id: 6, ar: 'قلب جبل سانت كاترين', en: 'Heart of Mount Catherine', seg: 29, hp: 20, speed: 3.1, shrines: 6, barrels: 5, layout: 2 },
  // 2026-12-18: two more hunts, each with a Frost shrine (shoot it to slow the dragon for a while)
  { id: 7, ar: 'كهف الواحة الجليدي', en: 'Oasis Ice Cave', seg: 32, hp: 22, speed: 3.2, shrines: 6, barrels: 5, layout: 1, frost: true },
  { id: 8, ar: 'تاج الواحة الأخير', en: 'Oasis Last Crown', seg: 34, hp: 23, speed: 3.2, shrines: 6, barrels: 5, layout: 2, frost: true },
  // 2027-01-02: four longer hunts
  { id: 9, ar: 'وادي نجوم الواحة', en: 'Oasis Star Valley', seg: 36, hp: 23, speed: 3.2, shrines: 6, barrels: 5, layout: 2, frost: true },
  { id: 10, ar: 'ممر عاصفة الواحة', en: 'Oasis Storm Pass', seg: 37, hp: 24, speed: 3.2, shrines: 6, barrels: 5, layout: 1, frost: true },
  { id: 11, ar: 'قمة واحة كاترين', en: 'Oasis Catherine Peak', seg: 38, hp: 24, speed: 3.3, shrines: 6, barrels: 5, layout: 2, frost: true },
  { id: 12, ar: 'قلب شتا الواحة', en: 'Oasis Winter Heart', seg: 40, hp: 25, speed: 3.3, shrines: 6, barrels: 5, layout: 1, frost: true },
];
// longer hunts (owner: not over quickly): a longer, tougher dragon
for (const L of LEVELS) { L.seg = Math.round(L.seg * 2); L.speed *= 0.75; }

/** Point on the square ring for arc length s (clockwise from the top-left corner). */
export function ringPoint(s) {
  const side = LOOP * 2;
  const per = side * 4;
  let d = ((s % per) + per) % per;
  const k = Math.floor(d / side);
  d -= k * side;
  switch (k) {
    case 0: return { x: -LOOP + d, z: -LOOP, a: 0 };
    case 1: return { x: LOOP, z: -LOOP + d, a: Math.PI / 2 };
    case 2: return { x: LOOP - d, z: LOOP, a: Math.PI };
    default: return { x: -LOOP, z: LOOP - d, a: -Math.PI / 2 };
  }
}

// Three maze layouts (Phase 2F), one per leg of the journey. Ice blocks are
// (centre x, z, half width, half depth) with open lanes between them. Layout 0
// is the original maze, byte-equivalent. Each layout also carries its water
// serpent variant: body/head tint, body scale and a gentle speed multiplier on
// top of the level's own cfg curve (parameters only — same serpent mechanics).
export const LAYOUTS = [
  { // Fayoum oasis — the original maze and the original serpent
    place: 'Fayoum oasis', tint: 0x3ad8c8, head: 0x2a8ae8, scale: 1.0, speedMul: 1.0,
    walls: [
      { x: -3.5, z: -3.5, hw: 2.2, hd: 0.5 }, { x: 3.5, z: -3.5, hw: 2.2, hd: 0.5 },
      { x: -3.5, z: 3.5, hw: 2.2, hd: 0.5 }, { x: 3.5, z: 3.5, hw: 2.2, hd: 0.5 },
      { x: 0, z: 0, hw: 0.5, hd: 2.2 }, { x: -6.2, z: 0, hw: 0.5, hd: 1.4 }, { x: 6.2, z: 0, hw: 0.5, hd: 1.4 },
    ],
  },
  { // Nile bend — staggered vertical bars, the river bends left, right, left
    place: 'Nile bend', tint: 0x27c878, head: 0x1a9a6a, scale: 0.85, speedMul: 1.07,
    walls: [
      { x: -3.8, z: -2.6, hw: 0.5, hd: 2.6 }, { x: 0.2, z: 0.4, hw: 0.5, hd: 2.6 }, { x: 3.6, z: 2.6, hw: 0.5, hd: 2.6 },
      { x: -5.2, z: 3.4, hw: 1.2, hd: 0.5 }, { x: 5.2, z: -3.4, hw: 1.2, hd: 0.5 },
    ],
  },
  { // Red Sea lagoon — a broken coral ring around a centre block, gaps at the diagonals
    place: 'Red Sea lagoon', tint: 0x4a6ae8, head: 0x3a4ad8, scale: 1.15, speedMul: 0.93,
    walls: [
      { x: 0, z: 0, hw: 0.6, hd: 0.6 },
      { x: 0, z: -4.0, hw: 2.6, hd: 0.5 }, { x: 0, z: 4.0, hw: 2.6, hd: 0.5 },
      { x: -4.0, z: 0, hw: 0.5, hd: 2.6 }, { x: 4.0, z: 0, hw: 0.5, hd: 2.6 },
      { x: -4.9, z: -4.9, hw: 0.55, hd: 0.55 }, { x: 4.9, z: -4.9, hw: 0.55, hd: 0.55 },
      { x: -4.9, z: 4.9, hw: 0.55, hd: 0.55 }, { x: 4.9, z: 4.9, hw: 0.55, hd: 0.55 },
    ],
  },
];

// the original maze, kept as a named export (layout 0's walls)
export const WALLS = LAYOUTS[0].walls;

/** Is a circle of radius r at (x, z) blocked in the given wall set? */
export function blockedIn(walls, x, z, r = 0.45) {
  if (Math.abs(x) > AREA - 0.4 || Math.abs(z) > AREA - 0.4) return true;
  for (const w of walls) if (Math.abs(x - w.x) < w.hw + r && Math.abs(z - w.z) < w.hd + r) return true;
  return false;
}

export class Hunt {
  /** opts: { level (0..5), easy, seed } */
  constructor(opts = {}) {
    this.level = clamp(opts.level ?? 0, 0, LEVELS.length - 1);
    this.cfg = LEVELS[this.level];
    this.layout = LAYOUTS[this.cfg.layout ?? 0];
    this.walls = this.layout.walls;
    this.speed = this.cfg.speed * this.layout.speedMul; // serpent variant pace
    this.easy = !!opts.easy;
    this.rand = rng((opts.seed ?? 3) + 41);
    this.hero = { x: 0, z: 5.6, vx: 0, vz: 0, face: -Math.PI / 2 };
    this.trail = [];
    this.allies = 0;
    this.weapon = 1; // 1 single, 2 triple, 3 wide triple
    this.dmg = opts.easy ? 2.0 : 1.6; // easy mode (young children): the hero's shots hit a little harder
    this.fireT = 0.2;
    this.bullets = [];
    this.s = 0; // dragon head arc length
    this.segs = Array.from({ length: this.cfg.seg }, (_, i) => ({ i, hp: this.cfg.hp * (i === 0 ? 1.6 : 1), max: this.cfg.hp * (i === 0 ? 1.6 : 1), alive: true, x: 0, z: 0 }));
    this.shrines = [];
    const spots = [[-6.2, -6], [6.2, -6], [-6.2, 6.2], [6.2, 6.2], [0, -6.4], [0, 6.6]];
    const kinds = ['ally', 'triple', 'ally', 'ally'];
    for (let i = 0; i < this.cfg.shrines; i++) this.shrines.push({ id: i + 1, x: spots[i][0], z: spots[i][1], hp: 8 + i * 5 + this.level * 4, kind: this.cfg.frost && i === 5 ? 'frost' : kinds[i % 4], dead: false });
    this.barrels = [];
    const bs = [[-2, 2], [2, -2], [-5, 5.5], [5.2, 1.6], [-5.4, -2.2]];
    for (let i = 0; i < this.cfg.barrels; i++) this.barrels.push({ id: i + 1, x: bs[i][0], z: bs[i][1], dead: false });
    this.blasts = [];
    this.time = 0;
    this.state = 'play';
    this.events = [];
    this.kills = 0;
    this.frostT = 0; // seconds of slowed dragon left (Frost shrine)
    this._place();
  }

  get alive() { return this.segs.filter((s) => s.alive).length; }

  _place() {
    // each segment follows the head along the ring
    for (const sg of this.segs) { const p = ringPoint(this.s - sg.i * SEG); sg.x = p.x; sg.z = p.z; sg.a = p.a; }
  }

  /** input: { dx, dz } direction (length <= 1) */
  step(dt, input = { dx: 0, dz: 0 }) {
    const ev = (this.events = []);
    if (this.state !== 'play') return ev;
    this.time += dt;
    const h = this.hero;
    // walk, blocked by ice; pushes a barrel when walking into it
    const len = Math.hypot(input.dx, input.dz);
    const sp = 5.4;
    if (len > 0.05) {
      const vx = (input.dx / Math.max(1, len)) * sp;
      const vz = (input.dz / Math.max(1, len)) * sp;
      h.face = Math.atan2(vz, vx);
      for (const [ax, az] of [[vx * dt, 0], [0, vz * dt]]) {
        const nx = h.x + ax;
        const nz = h.z + az;
        let free = !blockedIn(this.walls, nx, nz, 0.4);
        for (const b of this.barrels) {
          if (b.dead) continue;
          if (Math.hypot(nx - b.x, nz - b.z) < 0.95) {
            const bx = b.x + ax * 1.0;
            const bz = b.z + az * 1.0;
            const clash = this.barrels.some((o) => o !== b && !o.dead && Math.hypot(o.x - bx, o.z - bz) < 0.9) || this.shrines.some((s) => !s.dead && Math.hypot(s.x - bx, s.z - bz) < 1.2);
            if (!clash && !blockedIn(this.walls, bx, bz, 0.45)) { b.x = bx; b.z = bz; } else free = false;
          }
        }
        if (free) { h.x = nx; h.z = nz; }
      }
    }
    this.trail.unshift({ x: h.x, z: h.z });
    if (this.trail.length > 400) this.trail.pop();
    // the dragon winds along the channel
    this.frostT = Math.max(0, this.frostT - dt);
    this.s += this.speed * (this.easy ? 0.8 : 1) * (this.frostT > 0 ? 0.45 : 1) * dt;
    this._place();
    // the dragon's body triggers barrels it touches
    for (const b of this.barrels) {
      if (b.dead) continue;
      for (const sg of this.segs) {
        if (sg.alive && Math.hypot(sg.x - b.x, sg.z - b.z) < 2.0) { this._blast(b); break; }
      }
    }
    // shooting: nearest target in range; allies shoot too
    this.fireT -= dt;
    if (this.fireT <= 0) {
      this.fireT = 0.3;
      const shooters = [{ x: h.x, z: h.z }];
      for (let k = 1; k <= this.allies; k++) { const t = this.trail[Math.min(this.trail.length - 1, k * 14)]; if (t) shooters.push(t); }
      for (const sh of shooters) {
        const tg = this._target(sh);
        if (!tg) continue;
        const a0 = Math.atan2(tg.z - sh.z, tg.x - sh.x);
        const spread = this.weapon === 1 ? [0] : this.weapon === 2 ? [-0.18, 0, 0.18] : [-0.34, -0.17, 0, 0.17, 0.34];
        for (const sp2 of spread) this.bullets.push({ x: sh.x, z: sh.z, vx: Math.cos(a0 + sp2) * 24, vz: Math.sin(a0 + sp2) * 24, life: 0.8, d: this.dmg });
      }
      if (this.bullets.length) ev.push({ type: 'volley' });
    }
    for (const b of this.bullets) {
      const x0 = b.x;
      const z0 = b.z;
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      b.life -= dt;
      if (b.life <= 0) continue;
      // hit things along the step
      for (const sg of this.segs) {
        if (!sg.alive || b.life <= 0) continue;
        if (this._near(x0, z0, b.x, b.z, sg.x, sg.z, 0.9)) { b.life = 0; sg.hp -= b.d; ev.push({ type: 'hit', x: sg.x, z: sg.z }); if (sg.hp <= 0) this._kill(sg, ev); }
      }
      for (const s of this.shrines) {
        if (s.dead || b.life <= 0) continue;
        if (this._near(x0, z0, b.x, b.z, s.x, s.z, 1.0)) {
          b.life = 0; s.hp -= b.d;
          if (s.hp <= 0) { s.dead = true; this._reward(s, ev); }
        }
      }
      for (const br of this.barrels) {
        if (br.dead || b.life <= 0) continue;
        if (this._near(x0, z0, b.x, b.z, br.x, br.z, 0.7)) { b.life = 0; this._blast(br); }
      }
      for (const w of this.walls) if (Math.abs(b.x - w.x) < w.hw && Math.abs(b.z - w.z) < w.hd) b.life = 0;
    }
    this.bullets = this.bullets.filter((b) => b.life > 0);
    for (const bl of this.blasts) bl.t += dt;
    this.blasts = this.blasts.filter((bl) => bl.t < 0.7);
    if (this.alive === 0) {
      this.state = 'won';
      // Stars are completion + collection ONLY (house kind rule — Certification Sweep A fix). The old rule
      // graded stars by finishing TIME (3 stars only under a time threshold), which is speed grading and is
      // banned. Now: 1 star for freeing the oasis, +1 for cracking at least one shrine on the way, +1 for
      // cracking EVERY shrine the hunt offers — at any speed, however long the child explores.
      const cracked = this.shrines.filter((s) => s.dead).length;
      this.stars = 1 + (cracked > 0 ? 1 : 0) + (cracked === this.shrines.length ? 1 : 0);
      ev.push({ type: 'won', stars: this.stars });
    }
    return ev;
  }

  _near(x0, z0, x1, z1, cx, cz, r) {
    const dx = x1 - x0; const dz = z1 - z0;
    const l2 = dx * dx + dz * dz || 1e-9;
    const t = clamp(((cx - x0) * dx + (cz - z0) * dz) / l2, 0, 1);
    return Math.hypot(x0 + dx * t - cx, z0 + dz * t - cz) < r;
  }

  _target(from) {
    let best = null;
    let bd = RANGE;
    const consider = (o, w = 1) => { const d = Math.hypot(o.x - from.x, o.z - from.z) / w; if (d < bd && this._clear(from, o)) { bd = d; best = o; } };
    for (const sg of this.segs) if (sg.alive) consider(sg, 1);
    for (const s of this.shrines) if (!s.dead) consider(s, 1.0);
    return best;
  }

  /** A straight shot is clear when no ice block lies between. */
  _clear(a, b) {
    for (let k = 1; k < 8; k++) { const t = k / 8; const x = a.x + (b.x - a.x) * t; const z = a.z + (b.z - a.z) * t; for (const w of this.walls) if (Math.abs(x - w.x) < w.hw && Math.abs(z - w.z) < w.hd) return false; }
    return true;
  }

  _kill(sg, ev) { sg.alive = false; this.kills += 1; ev.push({ type: 'break', x: sg.x, z: sg.z }); }

  _reward(s, ev) {
    if (s.kind === 'frost') { this.frostT = 8; ev.push({ type: 'frost', x: s.x, z: s.z }); } else if (s.kind === 'ally') { this.allies = Math.min(8, this.allies + 2); ev.push({ type: 'ally', x: s.x, z: s.z }); } else { this.weapon = Math.min(3, this.weapon + 1); ev.push({ type: 'triple', x: s.x, z: s.z }); }
    this.dmg += 0.2;
  }

  _blast(b) {
    b.dead = true;
    const ev = this.events;
    this.blasts.push({ x: b.x, z: b.z, t: 0 });
    let n = 0;
    for (const sg of this.segs) if (sg.alive && Math.hypot(sg.x - b.x, sg.z - b.z) < 5) { sg.hp -= 22 + this.level * 6; n += 1; if (sg.hp <= 0) this._kill(sg, ev); }
    ev.push({ type: 'blast', x: b.x, z: b.z, n });
  }
}

export function normalizeSave(s) {
  const o = s && typeof s === 'object' ? s : {};
  const stars = {};
  for (let i = 1; i <= LEVELS.length; i++) { const v = o.stars && Number(o.stars[i]); if (v >= 1 && v <= 3) stars[i] = Math.floor(v); }
  return { unlocked: Math.max(1, Math.min(LEVELS.length, Math.max(Math.floor(Number(o.unlocked)) || 1, ...Object.keys(stars).map((k) => Number(k) + 1)))), stars, muted: !!o.muted };
}
