// «جرّافة الكرات» — Marble Dozer: the rules and the physics (pure, no browser). A little yellow bulldozer drives up a long yard of
// three zones full of marbles. Each zone has jobs (fill the colour pits, fill a ditch to make a bridge, roll a giant ball into its
// socket, knock pins and crates, sweep salt away); when they are done the barrier opens. Nothing is ever lost: time only decides stars.
import { levelDef, ZW, ZH, ZONES, LEVELS } from './levels.js';
import { makeBot } from './bot.js';

export { levelDef, ZW, ZH, ZONES, LEVELS };
export const AW = ZW;
export const AH = ZH * ZONES;
export const MR = 1.2; // marble radius
export const COLORS = ['blue', 'red', 'yellow', 'green', 'purple'];
const MAX_MARBLES = 420;

export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/** World y of the far end of zone k (zone 0 is the nearest, at the bottom). */
export const zoneTop = (k) => (ZONES - 1 - k) * ZH;
const inRect = (x, y, r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h;

export class Game {
  constructor(n, seed = 1, easy = false) {
    this.n = n;
    this.easy = easy;
    this.def = levelDef(n, easy);
    this.r = rng(seed * 7919 + n * 104729);
    this.t = 0;
    this.state = 'play'; // 'play' | 'won'
    this.zi = 0; // the zone being worked on
    this.id = 0;
    this.marbles = [];
    this.gemCount = 0;
    this.progressT = 0; // time of the last useful thing
    this.rivalDone = false;
    this.zones = this.def.zones.map((z, k) => this._makeZone(z, k));
    this.walls = [];
    this.zones.forEach((z) => this.walls.push(...z.walls));
    // barriers between the zones
    this.barriers = [0, 1].map((k) => { const y = zoneTop(k); const w = { x1: 0, y1: y, x2: ZW, y2: y, move: null, barrier: k, zone: k, open: false }; this.walls.push(w); return w; });
    this.dz = this._makeDozer(ZW / 2, AH - 9);
    this.rival = null;
    this.rivalBot = null;
    this._enterZone(0);
  }

  _makeDozer(x, y) { return { x, y, a: -Math.PI / 2, vx: 0, vy: 0, speed: 0 }; }

  _makeZone(z, k) {
    const top = zoneTop(k);
    const at = (o) => ({ ...o, y: o.y + top });
    const Z = {
      k, top, done: false,
      pits: z.pits.map((p, i) => ({ ...at(p), count: 0, done: false, zone: k, i })),
      ditches: z.ditches.map((d, i) => ({ ...at(d), w: d.x2 - d.x1, x: d.x1, count: 0, done: false, zone: k, i })),
      balls: z.balls.map((b, i) => ({ ...at(b), r0: b.r, vx: 0, vy: 0, sy: b.sy + top, done: false, zone: k, i })),
      pins: z.pins.map((p) => ({ ...at(p), down: false, fall: 0, fa: 0 })),
      drifts: z.drifts.map((p) => ({ ...at(p), gone: false })),
      gems: z.gems.map((p) => ({ ...at(p), got: false })),
      walls: z.walls.map((w) => ({ ...w, y1: w.y1 + top, y2: w.y2 + top, zone: k })),
      bumpers: z.bumpers.map(at),
      belts: z.belts.map(at), ramps: z.ramps.map(at), fans: z.fans.map(at), ice: z.ice.map(at), mud: z.mud.map(at),
      gates: z.gates.map((g, i) => ({ ...at(g), id: k * 10 + i + 1 })),
      portals: z.portals.map((p) => ({ ...p, ay: p.ay + top, by: p.by + top })),
      rival: z.rival ? { ...at(z.rival), count: 0, done: false, zone: k, rivalPit: true } : null,
    };
    if (Z.rival) Z.rival.r = 5;
    // some pits sit at the point of a V-shaped funnel that guides the marbles in
    for (const h of Z.pits) {
      if (!h.funnel) continue;
      const e = (v) => clamp(v, 3, ZW - 3);
      Z.walls.push({ x1: h.x - (h.r + 0.6), y1: h.y + 0.5, x2: e(h.x - h.r - 7), y2: h.y + 10, move: null, funnel: true, zone: k });
      Z.walls.push({ x1: h.x + (h.r + 0.6), y1: h.y + 0.5, x2: e(h.x + h.r + 7), y2: h.y + 10, move: null, funnel: true, zone: k });
    }
    for (const c of z.clusters) this._heap(c.c, c.x, c.y + top, c.count, k);
    return Z;
  }

  _heap(c, x, y, count, zone) {
    const side = Math.ceil(Math.sqrt(count));
    let k = 0;
    for (let i = 0; i < side && k < count; i++) for (let j = 0; j < side && k < count; j++, k++) {
      const px = x + (j - (side - 1) / 2) * MR * 2.02 + (i % 2) * MR * 0.9;
      const py = y + (i - (side - 1) / 2) * MR * 1.8;
      this.marbles.push({ id: ++this.id, c, zone, x: px, y: py, px, py, vx: 0, vy: 0, gates: null, idle: 0, warp: 0 });
    }
  }

  _enterZone(k) {
    this.zi = k;
    this.progressT = this.t;
    const Z = this.zones[k];
    if (Z.rival && !Z.rival.done) {
      this.rival = this._makeDozer(47, Z.top + ZH - 9);
      this.rivalBot = makeBot({ dozer: 'rival', seed: 5 });
    }
  }

  get zone() { return this.zones[this.zi]; }
  get stars() { const p = this.def.par; return this.t <= p ? 3 : this.t <= p * 1.6 ? 2 : 1; }

  /** The jobs of a zone as a list of { kind, c, got, need, done } (what the top bar shows). */
  jobs(k = this.zi) {
    const Z = this.zones[k];
    const out = Z.pits.map((p) => ({ kind: 'pit', c: p.c, got: Math.min(p.count, p.target), need: p.target, done: p.done }));
    for (const d of Z.ditches) out.push({ kind: 'bridge', got: Math.min(d.count, d.need), need: d.need, done: d.done });
    if (Z.balls.length) out.push({ kind: 'ball', got: Z.balls.filter((b) => b.done).length, need: Z.balls.length, done: Z.balls.every((b) => b.done) });
    if (Z.pins.length) { const down = Z.pins.filter((p) => p.down).length; out.push({ kind: Z.pins[0].kind, got: down, need: Z.pins.length, done: down === Z.pins.length }); }
    if (Z.drifts.length) { const gone = Z.drifts.filter((p) => p.gone).length, need = Math.ceil(Z.drifts.length * 0.9); out.push({ kind: 'sweep', got: Math.min(gone, need), need, done: gone >= need }); }
    return out;
  }

  /** Advance dt seconds. input = { sx, sy } the stick (a world direction, length 0..1). Returns events. */
  step(dt, input = {}) {
    const ev = [];
    if (this.state !== 'play') return ev;
    const inputs = [input];
    if (this.rival) {
      const Z = this.zone;
      inputs.push(Z.rival && !Z.rival.done ? this.rivalBot(this) : {});
    }
    // a few small steps keep fast marbles from passing through things
    const n = Math.max(1, Math.ceil(dt / (1 / 75)));
    const h = dt / n;
    for (let i = 0; i < n; i++) this._sub(h, inputs, ev);
    this.t += dt;
    this._refillIfShort(ev);
    this._helpingHand(dt, ev);
    for (const e of ev) if (e.type !== 'push' && e.type !== 'bump' && e.type !== 'refill' && e.type !== 'help' && e.type !== 'warp' && !e.rival) { this.progressT = this.t; this.tried = 0; }
    // the zone is done when every job is done
    const Z = this.zone;
    if (this.jobs().every((j) => j.done)) {
      Z.done = true;
      if (this.zi < ZONES - 1) {
        this.barriers[this.zi].open = true;
        for (const w of Z.walls) w.open = true; // the yard behind you opens up, so the way on is clear
        ev.push({ type: 'zone', zone: this.zi + 1 });
        this.rival = null;
        this._enterZone(this.zi + 1);
      } else { this.state = 'won'; ev.push({ type: 'won', stars: this.stars }); }
    }
    return ev;
  }

  /** A child who keeps trying with nothing happening for a long while gets a little help: a few stuck marbles hop to their pit.
   *  It needs real driving, so doing nothing never wins. */
  _helpingHand(dt, ev) {
    this.tried = (this.tried || 0) + Math.abs(this.dz.speed) * dt;
    if (this.t - this.progressT < 45 || this.tried < 120 || this.t - (this._helpT || 0) < 5) return;
    this._helpT = this.t;
    const Z = this.zone;
    let left = 3;
    for (const p of Z.pits) {
      if (p.done) continue;
      for (const m of this.marbles) {
        if (left <= 0) break;
        if (m.zone !== Z.k || m.c !== p.c || m.idle < 2) continue;
        ev.push({ type: 'help', x: m.x, y: m.y, c: m.c });
        m.x = m.px = p.x + (left - 2) * 2.5; m.y = m.py = p.y + p.r + 2; m.vx = 0; m.vy = -8; m.idle = 0;
        left--;
      }
    }
  }

  /** If too few marbles are left to ever finish a job, a fresh little heap rolls in: a level can never become impossible. */
  _refillIfShort(ev) {
    if (this.t - (this._refillT || 0) < 3) return;
    const Z = this.zone;
    const heap = (c, x, n) => {
      if (n <= 0 || this.marbles.length + n > MAX_MARBLES) return;
      this._refillT = this.t;
      this._heap(c, x, Z.top + ZH - 17, n, Z.k);
      ev.push({ type: 'refill', c, n });
    };
    const alive = (c) => this.marbles.filter((m) => m.zone === Z.k && (c === null || m.c === c)).length;
    for (const p of [...Z.pits, ...(Z.rival ? [Z.rival] : [])]) {
      const need = p.target - p.count;
      if (need <= 0) continue;
      const a = alive(p.c);
      if (a < Math.min(need, 5)) heap(p.c, clamp(p.x, 10, ZW - 10), Math.min(need - a, 12));
    }
    for (const d of Z.ditches) {
      const need = d.need - d.count;
      if (need > 0 && alive(null) < Math.min(need, 8)) heap(2, d.x + d.w / 2, 12);
    }
  }

  /** The current segment of a (possibly moving) wall. */
  _seg(w) {
    if (!w.move) return w;
    const a = ((this.t + w.move.ph) / w.move.per) * Math.PI * 2;
    const k = Math.sin(a);
    const ox = w.move.ax * k, oy = w.move.ay * k;
    const v = (Math.cos(a) * Math.PI * 2) / w.move.per;
    return { x1: w.x1 + ox, y1: w.y1 + oy, x2: w.x2 + ox, y2: w.y2 + oy, vx: w.move.ax * v, vy: w.move.ay * v };
  }

  /** The tide: +1 / -1 / in between (fans without a period always blow). */
  fanPower(f) { return f.per ? clamp(Math.sin((this.t / f.per) * Math.PI * 2) * 2.2, -1, 1) : 1; }

  _sub(dt, inputs, ev) {
    const Z = this.zone;
    const walls = this.walls.filter((w) => !w.open && (w.barrier !== undefined || Math.abs(w.zone - this.zi) <= 1));
    const segs = walls.map((w) => this._seg(w));
    this._drive(this.dz, inputs[0], dt, segs, ev, false);
    if (this.rival) this._drive(this.rival, inputs[1] || {}, dt, segs, ev, true);

    // marbles
    const ms = this.marbles;
    const fr = this.def.friction;
    for (const m of ms) {
      m.px = m.x; m.py = m.y;
      if (m.zone !== this.zi) continue;
      for (const b of Z.belts) if (inRect(m.x, m.y, b)) { m.vx += b.dx * b.speed * dt * 4; m.vy += b.dy * b.speed * dt * 4; const sp = Math.hypot(m.vx, m.vy), cap = b.speed * 1.4; if (sp > cap) { m.vx *= cap / sp; m.vy *= cap / sp; } }
      for (const r of Z.ramps) if (inRect(m.x, m.y, r)) { m.vx += r.dx * r.boost * dt * 3; m.vy += r.dy * r.boost * dt * 3; }
      for (const f of Z.fans) if (inRect(m.x, m.y, f)) { const p = this.fanPower(f); m.vx += f.ax * p * dt; m.vy += f.ay * p * dt; }
      // a long time with nothing happening: resting marbles drift toward their pit (a tilt of the table)
      if (Math.hypot(m.vx, m.vy) < 1.2) m.idle += dt; else m.idle = Math.max(0, m.idle - dt * 2);
      if ((m.idle > 4 && this.t - this.progressT > 30 && this.tried > 60) || (m.flown && m.idle > 1)) this._drift(m, Z, segs, dt);
      let slip = fr;
      for (const i of Z.ice) if (inRect(m.x, m.y, i)) slip = 0.9;
      const f = Math.exp(-slip * dt);
      m.vx *= f; m.vy *= f;
      const sp = Math.hypot(m.vx, m.vy);
      if (sp > 34) { m.vx *= 34 / sp; m.vy *= 34 / sp; }
      // a gentle drift away from the yard's edges, so nothing stays stuck where the blade cannot get behind it
      const gap = 2.4;
      if (m.x < MR + gap) m.vx += 16 * (1 - (m.x - MR) / gap) * dt; else if (m.x > ZW - MR - gap) m.vx -= 16 * (1 - (ZW - MR - m.x) / gap) * dt;
      if (m.y > Z.top + ZH - MR - gap) m.vy -= 16 * (1 - (Z.top + ZH - MR - m.y) / gap) * dt; else if (m.y < Z.top + MR + gap) m.vy += 16 * (1 - (m.y - Z.top - MR) / gap) * dt;
      m.x += m.vx * dt; m.y += m.vy * dt;
      if (m.warp > 0) m.warp -= dt;
    }
    this._push(ms, this.dz, ev);
    if (this.rival) this._push(ms, this.rival, ev);
    this._balls(Z, ms, segs, dt, ev);
    this._collide(ms);
    const B = this.def.bounce;
    for (const m of ms) {
      if (m.zone !== this.zi) continue;
      for (const s of segs) this._vsSeg(m, MR, s, B);
      for (const b of Z.bumpers) this._vsBumper(m, MR, b, ev);
      if (m.x < MR) { m.x = MR; m.vx = Math.abs(m.vx) * B; }
      if (m.x > ZW - MR) { m.x = ZW - MR; m.vx = -Math.abs(m.vx) * B; }
      if (m.y < Z.top + MR) { m.y = Z.top + MR; m.vy = Math.abs(m.vy) * B; }
      if (m.y > Z.top + ZH - MR) { m.y = Z.top + ZH - MR; m.vy = -Math.abs(m.vy) * B; }
      // rings
      if (m.warp <= 0) for (const p of Z.portals) {
        if (Math.hypot(m.x - p.ax, m.y - p.ay) < p.r * 0.7) {
          const ox = m.x - p.ax, oy = m.y - p.ay;
          m.x = m.px = p.bx + ox * 0.5; m.y = m.py = p.by + oy * 0.5;
          // it shoots out of the far ring, up toward the pits
          m.vx *= 0.25; m.vy = -22;
          m.warp = 1;
          m.flown = true;
          ev.push({ type: 'warp', x: p.bx, y: p.by, ax: p.ax, ay: p.ay, c: m.c });
          break;
        }
        const d = Math.hypot(m.x - p.ax, m.y - p.ay);
        if (d < p.r * 2.4 && d > 0.1) { m.vx += ((p.ax - m.x) / d) * 16 * dt; m.vy += ((p.ay - m.y) / d) * 16 * dt; }
      }
      // the ditch swallows marbles until it is full and becomes a bridge
      for (const d of Z.ditches) {
        if (d.done) continue;
        if (m.x > d.x && m.x < d.x + d.w && m.y > d.y && m.y < d.y + d.h) {
          m.dead = true; d.count++;
          ev.push({ type: 'fill', x: m.x, y: m.y, c: m.c });
          if (d.count >= d.need) { d.done = true; ev.push({ type: 'bridge', x: d.x + d.w / 2, y: d.y + d.h / 2 }); }
          break;
        }
      }
      if (m.dead) continue;
      // pits: the matching colour drops in, the others bounce off the rim
      const pits = Z.rival ? [...Z.pits, Z.rival] : Z.pits;
      for (const hl of pits) {
        const dx = m.x - hl.x, dy = m.y - hl.y, dist = Math.hypot(dx, dy);
        if (m.c === hl.c && !hl.done) {
          if (dist < hl.r * 2.8 && dist > 1e-6) { const pull = 55 * (1 - dist / (hl.r * 2.8)); m.vx -= (dx / dist) * pull * dt; m.vy -= (dy / dist) * pull * dt; }
          if (dist < hl.r * 0.95) {
            m.dead = true; hl.count++;
            ev.push({ type: 'score', c: m.c, x: hl.x, y: hl.y, rival: !!hl.rivalPit });
            if (hl.count >= hl.target) { hl.done = true; ev.push({ type: 'done', c: m.c, x: hl.x, y: hl.y, rival: !!hl.rivalPit }); }
            break;
          }
        } else if (dist < hl.r + MR * 0.5 && dist > 1e-6) {
          const nx = dx / dist, ny = dy / dist; m.x = hl.x + nx * (hl.r + MR * 0.5); m.y = hl.y + ny * (hl.r + MR * 0.5);
          const vn = m.vx * nx + m.vy * ny; if (vn < 0) { m.vx -= 1.6 * vn * nx; m.vy -= 1.6 * vn * ny; }
        }
      }
      // pins fall when a marble rolls into them
      for (const p of Z.pins) if (!p.down && p.kind !== 'crate' && Math.abs(m.x - p.x) < 2.4 && Math.abs(m.y - p.y) < 2.4 && Math.hypot(m.vx, m.vy) > 3 && Math.hypot(m.x - p.x, m.y - p.y) < MR + 1.1) this._knock(p, m.vx, m.vy, ev);
    }
    // multiplier gates: a marble that crosses a gate line comes out as several
    for (const m of ms) {
      if (m.dead || m.zone !== this.zi) continue;
      for (const g of Z.gates) {
        if (m.gates && m.gates.has(g.id)) continue;
        if ((m.py - g.y) * (m.y - g.y) < 0 && m.x > g.x1 && m.x < g.x2 && ms.length < MAX_MARBLES) {
          (m.gates = m.gates || new Set()).add(g.id);
          for (let k = 1; k < g.mul; k++) {
            const a = this.r() * Math.PI * 2;
            this.marbles.push({ id: ++this.id, c: m.c, zone: m.zone, x: m.x + Math.cos(a) * MR * 0.7, y: m.y + Math.sin(a) * MR * 0.7 - 0.5, vx: m.vx + Math.cos(a) * 4, vy: m.vy + Math.sin(a) * 4 - 2, gates: new Set(m.gates), px: m.x, py: m.y, idle: 0, warp: 0 });
          }
          ev.push({ type: 'gate', x: m.x, y: m.y, mul: g.mul, c: m.c });
        }
      }
    }
    if (this.marbles.some((m) => m.dead)) this.marbles = this.marbles.filter((m) => !m.dead);
    // gems
    for (const g of Z.gems) if (!g.got && Math.hypot(g.x - this.dz.x, g.y - this.dz.y) < 4.6) { g.got = true; this.gemCount++; ev.push({ type: 'gem', x: g.x, y: g.y }); }
    for (const p of Z.pins) if (p.down && p.fall < 1) p.fall = Math.min(1, p.fall + dt * 3);
  }

  _drift(m, Z, segs, dt) {
    let t = null;
    for (const p of [...Z.pits, ...(Z.rival ? [Z.rival] : [])]) if (p.c === m.c && !p.done) { t = p; break; }
    if (!t) for (const d of Z.ditches) if (!d.done) { t = { x: clamp(m.x, d.x + 4, d.x + d.w - 4), y: d.y + d.h / 2 }; break; }
    if (!t) return;
    const dx = t.x - m.x, dy = t.y - m.y, d = Math.hypot(dx, dy) || 1;
    const k = this.easy ? 24 : 18;
    m.vx += (dx / d) * k * dt; m.vy += (dy / d) * k * dt;
  }

  _knock(p, vx, vy, ev) {
    p.down = true; p.fa = Math.atan2(vy, vx);
    ev.push({ type: 'knock', x: p.x, y: p.y, kind: p.kind });
  }

  _drive(D, input, dt, segs, ev, isRival) {
    const Z = this.zone;
    const sx = input.sx || 0, sy = input.sy || 0;
    const mag = Math.min(1, Math.hypot(sx, sy));
    let top = isRival ? (this.easy ? 12 : 15) : 22;
    for (const q of Z.mud) if (inRect(D.x, D.y, q)) top *= 0.55;
    let icy = false;
    for (const q of Z.ice) if (inRect(D.x, D.y, q)) icy = true;
    const grip = icy ? 2.2 : this.def.grip;
    if (mag > 0.08) {
      const ta = Math.atan2(sy, sx);
      let d = ta - D.a;
      while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const maxTurn = 7 * dt;
      D.a += Math.max(-maxTurn, Math.min(maxTurn, d));
      const align = Math.max(0, Math.cos(d));
      D.speed += ((top * mag * (0.2 + 0.8 * align)) - D.speed) * Math.min(1, dt * grip);
    } else D.speed += (0 - D.speed) * Math.min(1, dt * (icy ? 2 : grip + 2));
    D.vx = Math.cos(D.a) * D.speed; D.vy = Math.sin(D.a) * D.speed;
    const px = D.x, py = D.y;
    D.x += D.vx * dt; D.y += D.vy * dt;
    const fit = () => { D.x = clamp(D.x, 3.4, ZW - 3.4); D.y = clamp(D.y, 3.4, AH - 3.4); };
    fit();
    // stays out of walls, bumpers, open ditches, pins' bases
    const c = Math.cos(D.a), s = Math.sin(D.a);
    const circles = [{ x: D.x + c * 2.6 - s * 2.4, y: D.y + s * 2.6 + c * 2.4, r: 1.1 }, { x: D.x + c * 2.6 + s * 2.4, y: D.y + s * 2.6 - c * 2.4, r: 1.1 }, { x: D.x, y: D.y, r: 2.2 }, { x: D.x - c * 1.6, y: D.y - s * 1.6, r: 1.9 }];
    const shift = (nx, ny, k, q) => { D.x += nx * k; D.y += ny * k; q.x += nx * k; q.y += ny * k; };
    for (const q of circles) {
      for (const sg of segs) {
        const { px: ax, py: ay, d } = closestOnSeg(q.x, q.y, sg.x1, sg.y1, sg.x2, sg.y2);
        const min = q.r + 0.9;
        if (d < min && d > 1e-6) shift((q.x - ax) / d, (q.y - ay) / d, min - d, q);
      }
      for (const b of Z.bumpers) { const dx = q.x - b.x, dy = q.y - b.y, d = Math.hypot(dx, dy), min = q.r + b.r; if (d < min && d > 1e-6) shift(dx / d, dy / d, min - d, q); }
    }
    for (const d of Z.ditches) if (!d.done && D.x > d.x - 2.2 && D.x < d.x + d.w + 2.2 && D.y > d.y - 2.2 && D.y < d.y + d.h + 2.2) D.y = D.y > d.y + d.h / 2 ? d.y + d.h + 2.2 : d.y - 2.2;
    fit();
    if (Math.hypot(D.x - px, D.y - py) > 1e-6) { D.vx = (D.x - px) / dt; D.vy = (D.y - py) / dt; }
    // pins and crates fall, salt is swept
    const moving = Math.hypot(D.vx, D.vy) > 3;
    if (moving && !isRival) {
      for (const p of Z.pins) if (!p.down && (Math.hypot(p.x - D.x, p.y - D.y) < 3.6 || Math.hypot(p.x - (D.x + c * 3.4), p.y - (D.y + s * 3.4)) < 3.4)) this._knock(p, D.vx, D.vy, ev);
      for (const q of Z.drifts) if (!q.gone && (Math.hypot(q.x - (D.x + c * 3), q.y - (D.y + s * 3)) < 4.6 || Math.hypot(q.x - D.x, q.y - D.y) < 3)) { q.gone = true; ev.push({ type: 'sweep', x: q.x, y: q.y }); }
    }
  }

  /** The blade and the body push the marbles (an oriented box test). */
  _push(ms, D, ev) {
    const c = Math.cos(D.a), s = Math.sin(D.a);
    for (const m of ms) {
      if (m.zone !== this.zi || Math.abs(m.x - D.x) > 9 || Math.abs(m.y - D.y) > 9) continue;
      for (const b of BOXES) {
        const dx = m.x - D.x, dy = m.y - D.y;
        const lx = dx * c + dy * s - b.fx, ly = -dx * s + dy * c - b.oy;
        const ex = lx - clamp(lx, -b.hw, b.hw), ey = ly - clamp(ly, -b.hh, b.hh);
        let d = Math.hypot(ex, ey);
        if (d < MR) {
          let nx, ny;
          if (d < 1e-6) { nx = lx >= 0 ? 1 : -1; ny = 0; d = 0; } else { nx = ex / d; ny = ey / d; }
          const wx = nx * c - ny * s, wy = nx * s + ny * c;
          m.x += wx * (MR - d); m.y += wy * (MR - d);
          const vn = m.vx * wx + m.vy * wy, dn = D.vx * wx + D.vy * wy;
          if (vn < dn) { m.vx += wx * (dn - vn); m.vy += wy * (dn - vn); }
          if (D.speed > 4 && D === this.dz) ev.push({ type: 'push' });
        }
      }
    }
  }

  _balls(Z, ms, segs, dt, ev) {
    const D = this.dz;
    const c = Math.cos(D.a), s = Math.sin(D.a);
    for (const b of Z.balls) {
      if (b.done) continue;
      const ox = b.x, oy = b.y;
      b.vx *= Math.exp(-2.2 * dt); b.vy *= Math.exp(-2.2 * dt);
      const gap = 1.5; // drifts off the edges
      if (b.x < b.r + gap) b.vx += 22 * dt; else if (b.x > ZW - b.r - gap) b.vx -= 22 * dt;
      if (b.y > Z.top + ZH - b.r - gap) b.vy -= 22 * dt; else if (b.y < Z.top + b.r + gap) b.vy += 22 * dt;
      b.x += b.vx * dt; b.y += b.vy * dt;
      for (const q of BOXES) {
        const dx = b.x - D.x, dy = b.y - D.y;
        const lx = dx * c + dy * s - q.fx, ly = -dx * s + dy * c - q.oy;
        const ex = lx - clamp(lx, -q.hw, q.hw), ey = ly - clamp(ly, -q.hh, q.hh);
        const d = Math.hypot(ex, ey);
        if (d < b.r && d > 1e-6) {
          const wx = (ex / d) * c - (ey / d) * s, wy = (ex / d) * s + (ey / d) * c;
          b.x += wx * (b.r - d); b.y += wy * (b.r - d);
          const vn = b.vx * wx + b.vy * wy, dn = D.vx * wx + D.vy * wy;
          if (vn < dn) { b.vx += wx * (dn - vn); b.vy += wy * (dn - vn); }
          ev.push({ type: 'push' });
        }
      }
      for (const sg of segs) this._vsSeg(b, b.r, sg, 0.3);
      for (const q of Z.bumpers) this._vsBumper(b, b.r, q, ev);
      for (const d of Z.ditches) if (!d.done && b.x > d.x - b.r && b.x < d.x + d.w + b.r && b.y + b.r > d.y && b.y - b.r < d.y + d.h) { b.y = oy > d.y + d.h / 2 ? d.y + d.h + b.r : d.y - b.r; b.vy = 0; }
      b.x = clamp(b.x, b.r, ZW - b.r); b.y = clamp(b.y, Z.top + b.r, Z.top + ZH - b.r);
      // marbles are light beside it
      for (const m of ms) {
        if (m.zone !== this.zi) continue;
        const dx = m.x - b.x, dy = m.y - b.y, d = Math.hypot(dx, dy), min = b.r + MR;
        if (d < min && d > 1e-6) { const nx = dx / d, ny = dy / d; m.x = b.x + nx * min; m.y = b.y + ny * min; const rv = (b.vx - m.vx) * nx + (b.vy - m.vy) * ny; if (rv > 0) { m.vx += nx * rv * 1.15; m.vy += ny * rv * 1.15; } }
      }
      const rolled = Math.hypot(b.x - ox, b.y - oy);
      b.roll = (b.roll || 0) + rolled / Math.max(1, b.r);
      if (rolled > 0.001) b.dir = Math.atan2(b.y - oy, b.x - ox);
      // a snowball grows as it rolls
      if (b.grow && b.r < b.grow) { b.r = Math.min(b.grow, b.r + rolled * 0.055); if (b.r >= b.grow) ev.push({ type: 'grown', x: b.x, y: b.y }); }
      for (const p of Z.pins) if (!p.down && Math.hypot(p.x - b.x, p.y - b.y) < b.r + 1.1 && rolled > 0.02) this._knock(p, b.vx, b.vy, ev);
      // the socket draws it in (a snowball must be fully grown)
      const dx = b.sx - b.x, dy = b.sy - b.y, dist = Math.hypot(dx, dy);
      const ready = !b.grow || b.r >= b.grow - 0.05;
      if (ready && dist < b.r + 5 && dist > 1e-6) { b.vx += (dx / dist) * 26 * dt; b.vy += (dy / dist) * 26 * dt; }
      if (ready && dist < 2.6) { b.done = true; b.x = b.sx; b.y = b.sy; b.vx = b.vy = 0; ev.push({ type: 'seat', x: b.sx, y: b.sy, kind: b.kind }); }
    }
  }

  _vsSeg(m, r, s, bounce) {
    const { px, py, d } = closestOnSeg(m.x, m.y, s.x1, s.y1, s.x2, s.y2);
    const min = r + 0.45;
    if (d < min && d > 1e-6) {
      const nx = (m.x - px) / d, ny = (m.y - py) / d;
      m.x = px + nx * min; m.y = py + ny * min;
      const vn = (m.vx - (s.vx || 0)) * nx + (m.vy - (s.vy || 0)) * ny;
      if (vn < 0) { m.vx -= (1 + bounce) * vn * nx; m.vy -= (1 + bounce) * vn * ny; }
    }
  }

  _vsBumper(m, r, b, ev) {
    const dx = m.x - b.x, dy = m.y - b.y, dist = Math.hypot(dx, dy), min = r + b.r;
    if (dist < min && dist > 1e-6) {
      const nx = dx / dist, ny = dy / dist;
      m.x = b.x + nx * min; m.y = b.y + ny * min;
      const vn = m.vx * nx + m.vy * ny;
      if (vn < 0) { m.vx -= 2.2 * vn * nx; m.vy -= 2.2 * vn * ny; if (vn < -3) ev.push({ type: 'bump', x: b.x, y: b.y }); }
      else { m.vx += nx * 2; m.vy += ny * 2; }
    }
  }

  _collide(ms) {
    const cell = MR * 2;
    const grid = new Map();
    for (let i = 0; i < ms.length; i++) {
      if (ms[i].zone !== this.zi) continue;
      const k = Math.floor(ms[i].x / cell) * 1000 + Math.floor(ms[i].y / cell);
      const list = grid.get(k);
      if (list) list.push(i); else grid.set(k, [i]);
    }
    const min = MR * 2;
    for (let i = 0; i < ms.length; i++) {
      const a = ms[i];
      if (a.zone !== this.zi) continue;
      const cx = Math.floor(a.x / cell), cy = Math.floor(a.y / cell);
      for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
        const list = grid.get((cx + ox) * 1000 + cy + oy);
        if (!list) continue;
        for (const j of list) {
          if (j <= i) continue;
          const b = ms[j];
          const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
          if (d2 < min * min && d2 > 1e-8) {
            const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ov = (min - d) / 2;
            a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
            const rvn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rvn < 0) { const j2 = -rvn / 2; a.vx -= j2 * nx; a.vy -= j2 * ny; b.vx += j2 * nx; b.vy += j2 * ny; }
          }
        }
      }
    }
  }
}

// blade, its two wings, body (forward offset, half length, half width, side offset)
const BOXES = [{ fx: 2.9, hw: 0.55, hh: 3.6, oy: 0 }, { fx: 4.3, hw: 1.5, hh: 0.55, oy: -3.7 }, { fx: 4.3, hw: 1.5, hh: 0.55, oy: 3.7 }, { fx: 0, hw: 2.0, hh: 1.9, oy: 0 }];

export function closestOnSeg(x, y, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const l2 = dx * dx + dy * dy;
  const t = l2 ? clamp(((x - x1) * dx + (y - y1) * dy) / l2, 0, 1) : 0;
  const px = x1 + dx * t, py = y1 + dy * t;
  return { px, py, d: Math.hypot(x - px, y - py) };
}

/** Saves from the ten-level game still load: the stars stay and a finished level 10 opens level 11. */
export function normalizeSave(s) {
  const o = s && typeof s === 'object' ? s : {};
  const stars = {};
  for (let n = 1; n <= LEVELS; n++) { const v = o.stars && Number(o.stars[n]); if (v >= 1 && v <= 3) stars[n] = Math.floor(v); }
  let unlocked = Math.max(1, Math.min(LEVELS, Math.floor(Number(o.unlocked)) || 1));
  for (const n of Object.keys(stars)) unlocked = Math.max(unlocked, Math.min(LEVELS, Number(n) + 1));
  return { unlocked, stars, muted: !!o.muted };
}
