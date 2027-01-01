// Winter Camp with no drawing. One explorer, ten places (levels.js). Walk up to things and they are worked by themselves
// (chop, mine, fish, plant, pick); what is carried is shown on the back and flows into the glowing building sites, the
// cookers and the market counter. Snowballs grow while rolled, goats and sled dogs follow. Cold and wind only slow the
// explorer down: nothing is ever taken away. Metres on a flat field, deterministic with a seed.
import { rng, clamp } from '../../cozy_kit/ui.js';
import { LEVELS } from './levels.js';

export { LEVELS };

export const UPGRADES = {
  helper: [12, 30],
  bag: [10, 24, 44],
  boots: [14, 34],
  axe: [16, 36],
};
const BAG0 = 4;
const REACH = 2.1;
export const KINDS = {
  tree: { item: 'wood', hp: 3, work: 0.42, regrow: 15, yield: 1 },
  crystal: { item: 'crystal', hp: 4, work: 0.34, regrow: 14, yield: 1 },
  crate: { item: 'wood', hp: 2, work: 0.4, regrow: 5, yield: 2 },
  hole: { item: 'fish', hp: 1, work: 1.6, regrow: 1.6, yield: 1 },
  sack: { item: 'carrot', hp: 2, work: 0.4, regrow: 3, yield: 2 },
  hay: { item: 'hay', hp: 2, work: 0.4, regrow: 9, yield: 2 },
  bed: { item: 'carrot', hp: 1, work: 0.7, regrow: 0, yield: 2, grow: 8 },
};
export const BALL_STEP = 9; // metres of rolling that make a snowball big enough

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

export class Camp {
  /** opts: { level, easy, seed } */
  constructor(opts = {}) {
    this.index = clamp(Math.floor(opts.level ?? 0), 0, LEVELS.length - 1);
    const L = LEVELS[this.index];
    this.level = L;
    this.w = L.w;
    this.h = L.h;
    this.easy = !!opts.easy;
    this.rand = rng((opts.seed ?? 9) * 31 + this.index + 1);
    this.me = this._actor(L.start.x, L.start.y, true);
    this.me.cold = 1;
    this.coins = 0;
    this.up = { helper: 0, bag: 0, boots: 0, axe: 0 };
    this.helpers = [];
    this.time = 0;
    this.state = 'play'; // play -> win -> done
    this.winT = 0;
    this.events = [];
    this.delivered = 0;
    this.served = 0;
    this.penned = 0;
    this.stars = 0;
    this.bands = (L.bands || []).map((b) => ({ ...b }));
    this.pads = L.pads.map((p) => ({ ...p, have: Object.fromEntries(Object.keys(p.need).map((k) => [k, 0])), done: false, open: false }));
    this.procs = (L.procs || []).map((p) => ({ ...p, queue: 0, ready: 0, t: 0, open: false }));
    this.counter = L.counter ? { ...L.counter, seats: [null, null, null], wait: 1, open: false } : null;
    this.herd = L.herd ? { ...L.herd, open: false, list: L.herd.spots.slice(0, L.herd.n).map(([x, y]) => ({ x, y, hx: x, hy: y, follow: false, home: false, dir: 0, t: this.rand() * 3 })) } : null;
    this.balls = (L.balls || []).map(([x, y]) => this._ball(x, y));
    this.flakes = (L.flakes || []).map(([x, y]) => ({ x, y, got: false }));
    this.storm = { on: false, t: L.storm ? L.storm * 0.6 : 1e9, left: 0 };
    this.gust = { on: false, t: L.gust || 1e9, left: 0, dir: 1 };
    this.nodes = [];
    this._scatter(L);
    this._opening(false);
  }

  _actor(x, y, isMe) { return { x, y, vx: 0, vy: 0, face: 1, bag: [], work: null, workT: 0, workDur: 1, give: 0, ball: null, isMe, goal: null }; }

  _ball(x, y) { return { x, y, hx: x, hy: y, size: 0, held: false, used: false, back: 0 }; }

  _scatter(L) {
    const keep = [...this.pads, ...this.procs, { ...L.start }];
    if (this.counter) keep.push(this.counter);
    if (L.tree) keep.push(L.tree);
    if (this.herd) keep.push(this.herd.pen);
    const fixed = [];
    for (const group of L.nodes) if (group.at) for (const [x, y] of group.at) fixed.push([x, y]);
    for (const group of L.nodes) {
      if (group.at) { for (const [x, y] of group.at) this.nodes.push(this._node(group, x, y)); continue; }
      const [x0, y0, x1, y1] = group.box || [2, 2, L.w - 2, L.h - 2];
      let made = 0;
      for (let k = 0; k < group.n * 60 && made < group.n; k++) {
        const x = x0 + this.rand() * (x1 - x0);
        const y = y0 + this.rand() * (y1 - y0);
        if (keep.some((p) => Math.hypot(p.x - x, p.y - y) < 4.4)) continue;
        if (fixed.some(([fx, fy]) => Math.hypot(fx - x, fy - y) < 2.6)) continue;
        if (this.bands.some((b) => Math.abs(b.y - y) < 3)) continue;
        if (L.ice && ((x - L.ice.x) / (L.ice.rx + 1)) ** 2 + ((y - L.ice.y) / (L.ice.ry + 1)) ** 2 < 1) continue;
        if (this.nodes.some((n) => Math.hypot(n.x - x, n.y - y) < 2.6)) continue;
        this.nodes.push(this._node(group, x, y));
        made += 1;
      }
    }
  }

  _node(group, x, y) {
    const k = KINDS[group.kind];
    return { kind: group.kind, x, y, hp: k.hp, alive: true, regrow: 0, hit: 0, size: 0.85 + this.rand() * 0.4, after: group.after || [], open: !group.after, state: group.kind === 'bed' ? 'soil' : '', grow: 0 };
  }

  // ---- what is open and what is still needed --------------------------------------------------------------------------

  isDone(id) { return this.pads.some((p) => p.id === id && p.done); }

  _opening(announce) {
    const ready = (x) => (x.after || []).every((id) => this.isDone(id));
    for (const p of this.pads) if (!p.open && !p.done && ready(p)) { p.open = true; if (announce) this.events.push({ type: 'open', id: p.id, x: p.x, y: p.y }); }
    for (const p of this.procs) if (!p.open && ready(p)) p.open = true;
    for (const n of this.nodes) if (!n.open && ready(n)) n.open = true;
    if (this.counter && !this.counter.open && ready(this.counter)) this.counter.open = true;
    if (this.herd && !this.herd.open && ready(this.herd)) this.herd.open = true;
  }

  openPads() { return this.pads.filter((p) => p.open && !p.done); }

  /** How many of `item` are still wanted by sites and customers, before counting what is carried or cooking. */
  _direct(item) {
    let n = 0;
    for (const p of this.pads) if (p.open && !p.done && p.need[item]) n += p.need[item] - p.have[item];
    if (this.counter && this.counter.open) n += this.counter.seats.filter((s) => s && s.want === item).length;
    return n;
  }

  _carried(item) {
    let n = 0;
    for (const a of [this.me, ...this.helpers]) for (const i of a.bag) if (i === item) n += 1;
    return n;
  }

  /** How many more of `item` must still be gathered or made. */
  need(item) {
    let n = this._direct(item) - this._carried(item);
    for (const p of this.procs) {
      if (p.out === item) n -= p.ready + p.queue;
      if (p.open && p.in === item) n += Math.max(0, this._direct(p.out) - this._carried(p.out) - p.ready - p.queue);
    }
    return Math.max(0, n);
  }

  _procWants(p) { return p.open && this._direct(p.out) - this._carried(p.out) - p.ready - p.queue > 0; }

  /** What the explorer carries that nobody wants any more (a helper got there first): it is set down. */
  _tidy(a) {
    for (let i = a.bag.length - 1; i >= 0; i--) {
      const item = a.bag[i];
      const wanted = this._direct(item) > 0 || this.procs.some((p) => p.in === item && this._procWants(p)) || (this.counter && this.served + this.counter.seats.filter(Boolean).length < this.counter.total && this.counter.wants.includes(item));
      if (!wanted && !this.pads.some((p) => !p.done && p.need[item])) a.bag.splice(i, 1);
    }
  }

  get bagMax() { return BAG0 + this.up.bag * 2; }
  capOf(a) { return a.isMe ? this.bagMax : 3; }
  cost(k) { return this.up[k] < UPGRADES[k].length ? UPGRADES[k][this.up[k]] : null; }

  buy(k) {
    const c = this.cost(k);
    if (c === null || this.coins < c) return false;
    this.coins -= c;
    this.up[k] += 1;
    if (k === 'helper') this.helpers.push(this._actor(this.me.x + 1.2, this.me.y + 0.8, false));
    this.events.push({ type: k === 'helper' ? 'hire' : 'upgrade', kind: k, fresh: true });
    return true;
  }

  // ---- geography ------------------------------------------------------------------------------------------------------

  /** A stream or chasm between two points that has no bridge yet. */
  blocked(a, b) { return this.bands.some((d) => !this.isDone(d.pad) && (a.y - d.y) * (b.y - d.y) < 0); }

  /** The next point to walk to on the way from `a` to `b` (over a bridge if there is one in between). */
  route(a, b) {
    const between = this.bands.filter((d) => (a.y - d.y) * (b.y - d.y) < 0 || (Math.abs(a.y - d.y) < 2.2 && Math.abs(b.y - d.y) > 2.2));
    if (!between.length) return b;
    const d = between.reduce((best, c) => (Math.abs(c.y - a.y) < Math.abs(best.y - a.y) ? c : best));
    const side = b.y < d.y ? -1 : 1;
    if (Math.abs(a.x - d.x) > 1 && Math.abs(a.y - d.y) >= 1.6) return { x: d.x, y: d.y - side * 2.2 };
    return { x: d.x, y: d.y + side * 2.6 };
  }

  _move(a, dx, dy) {
    const nx = clamp(a.x + dx, 1, this.w - 1);
    let ny = clamp(a.y + dy, 1, this.h - 1);
    for (const d of this.bands) {
      if (Math.abs(ny - d.y) < 1.7) {
        const onBridge = this.isDone(d.pad) && Math.abs(nx - d.x) < 1.9;
        if (!onBridge) ny = a.y < d.y ? d.y - 1.7 : d.y + 1.7;
      }
    }
    a.x = nx;
    a.y = ny;
  }

  onIce(a) { const i = this.level.ice; return !!i && ((a.x - i.x) / i.rx) ** 2 + ((a.y - i.y) / i.ry) ** 2 < 1; }

  get warm() { return this._warmAt(this.me); }

  _warmAt(a) {
    if (Math.hypot(a.x - this.level.start.x, a.y - this.level.start.y) < 7) return true;
    return this.pads.some((p) => p.done && p.warm && Math.hypot(a.x - p.x, a.y - p.y) < p.warm);
  }

  _sheltered(a) { return this.pads.some((p) => p.done && p.shield && Math.hypot(a.x - p.x, a.y - p.y) < 6); }

  // ---- one step -------------------------------------------------------------------------------------------------------

  /** input: { dx, dy } direction, length 0..1 */
  step(dt, input = { dx: 0, dy: 0 }) {
    // purchases made between two steps are reported with this one
    this.events = this.events.filter((e) => e.fresh);
    for (const e of this.events) delete e.fresh;
    if (this.state === 'done') { this.events = []; return this.events; }
    this.time += dt;
    const me = this.me;
    this._weather(dt);
    const warm = this._warmAt(me);
    me.cold = clamp(me.cold + (warm ? 0.25 : -(this.easy ? 0.01 : 0.018) * (this.storm.on ? 2.4 : 1)) * dt, 0, 1);

    const slow = me.cold < 0.25 ? 0.65 : 1;
    const len = Math.hypot(input.dx, input.dy);
    const sp = 6.8 * slow * (1 + 0.12 * this.up.boots) * (me.work ? 0.4 : 1) * (me.ball ? 0.85 : 1);
    const wx = len > 0.05 ? (input.dx / Math.max(1, len)) * sp : 0;
    const wy = len > 0.05 ? (input.dy / Math.max(1, len)) * sp : 0;
    const grip = this.onIce(me) ? 2.4 : 30;
    const k = Math.min(1, dt * grip);
    me.vx += (wx - me.vx) * k;
    me.vy += (wy - me.vy) * k;
    if (Math.abs(me.vx) < 0.05 && !wx) me.vx = 0;
    if (Math.abs(me.vy) < 0.05 && !wy) me.vy = 0;
    if (Math.abs(input.dx) > 0.1) me.face = Math.sign(input.dx);
    const push = this.gust.on && !this._sheltered(me) ? this.gust.dir * (this.easy ? 1.2 : 2.2) : 0;
    const bx = me.x;
    const by = me.y;
    this._move(me, (me.vx + push) * dt, me.vy * dt);
    const went = Math.hypot(me.x - bx, me.y - by);

    this._work(me, dt);
    this._exchange(me, dt);
    this._balls(me, dt, went);
    for (const a of this.helpers) this._helper(a, dt);
    this._herd(dt);
    this._cook(dt);
    this._customers(dt);
    if (this.helpers.length) { this._tidy(me); for (const a of this.helpers) this._tidy(a); }

    for (const n of this.nodes) {
      if (n.hit > 0) n.hit -= dt;
      if (n.kind === 'bed') {
        if (n.state === 'growing') { n.grow += dt / KINDS.bed.grow; if (n.grow >= 1) { n.grow = 1; n.state = 'ripe'; this.events.push({ type: 'ripe', x: n.x, y: n.y }); } }
      } else if (!n.alive) { n.regrow -= dt; if (n.regrow <= 0) { n.alive = true; n.hp = KINDS[n.kind].hp; } }
    }
    for (const f of this.flakes) {
      if (!f.got && Math.hypot(f.x - me.x, f.y - me.y) < 1.6) { f.got = true; this.coins += 5; this.events.push({ type: 'flake', x: f.x, y: f.y, n: this.flakes.filter((q) => q.got).length }); }
    }
    this._opening(true);
    if (this.state === 'play' && this.complete()) {
      this.state = 'win';
      this.stars = 1 + (this.flakes.every((f) => f.got) ? 1 : 0) + (this.pads.every((p) => !p.optional || p.done) ? 1 : 0);
      this.events.push({ type: 'win' });
    }
    if (this.state === 'win') { this.winT += dt; if (this.winT > 3.2) { this.state = 'done'; this.events.push({ type: 'done' }); } }
    return this.events;
  }

  _weather(dt) {
    const L = this.level;
    const st = this.storm;
    if (L.storm) {
      if (st.on) { st.left -= dt; if (st.left <= 0) { st.on = false; st.t = L.storm * (0.8 + this.rand() * 0.4); this.events.push({ type: 'stormEnd' }); } }
      else { st.t -= dt; if (st.t <= 0) { st.on = true; st.left = (L.stormLen || 13) * (this.easy ? 0.6 : 1); this.events.push({ type: 'storm' }); } }
    }
    const g = this.gust;
    if (L.gust) {
      if (g.on) { g.left -= dt; if (g.left <= 0) { g.on = false; g.t = L.gust; } }
      else { g.t -= dt; if (g.t <= 0) { g.on = true; g.left = 2.6; g.dir = -g.dir; this.events.push({ type: 'gust', dir: g.dir }); } }
    }
  }

  // ---- working, carrying, handing over --------------------------------------------------------------------------------

  _workable(n) {
    if (!n.open) return false;
    const item = KINDS[n.kind].item;
    if (n.kind === 'bed') return n.state === 'ripe' || (n.state === 'soil' && this.need(item) > this.nodes.filter((o) => o.kind === 'bed' && o.state !== 'soil').length * 2);
    return n.alive && this.need(item) > 0;
  }

  _work(a, dt) {
    const n = a.work;
    const full = a.bag.length >= this.capOf(a);
    if (n) {
      if (dist(n, a) > REACH + 0.6 || !this._workable(n) || (full && !(n.kind === 'bed' && n.state === 'soil'))) { a.work = null; return; }
      a.workT -= dt;
      if (a.workT > 0) return;
      const k = KINDS[n.kind];
      if (n.kind === 'bed' && n.state === 'soil') { n.state = 'growing'; n.grow = 0; a.work = null; this.events.push({ type: 'plant', x: n.x, y: n.y }); return; }
      n.hp -= 1;
      n.hit = 0.25;
      this.events.push({ type: 'chop', kind: n.kind, x: n.x, y: n.y, me: a.isMe });
      if (n.hp <= 0) {
        const count = Math.max(1, Math.min(k.yield + (n.kind === 'tree' && n.size > 1.05 ? 1 : 0), this.capOf(a) - a.bag.length, this.need(k.item)));
        for (let i = 0; i < count; i++) a.bag.push(k.item);
        if (n.kind === 'bed') { n.state = 'soil'; n.grow = 0; n.hp = 1; } else { n.alive = false; n.regrow = k.regrow * (0.8 + this.rand() * 0.4); }
        this.events.push({ type: 'item', item: k.item, n: count, x: n.x, y: n.y, me: a.isMe, actor: a });
        a.work = null;
      } else a.workT = a.workDur;
      return;
    }
    let best = null;
    let bd = REACH;
    for (const c of this.nodes) {
      const d = dist(c, a);
      if (d >= bd || !this._workable(c)) continue;
      if (full && !(c.kind === 'bed' && c.state === 'soil')) continue;
      bd = d;
      best = c;
    }
    if (best) {
      a.work = best;
      a.workDur = KINDS[best.kind].work * (a.isMe ? 1 - 0.22 * this.up.axe : 1.25);
      a.workT = a.workDur;
      if (best.x !== a.x) a.face = Math.sign(best.x - a.x);
    }
  }

  _exchange(a, dt) {
    if (a.give > 0) { a.give -= dt; return; }
    const take = (item) => { const i = a.bag.lastIndexOf(item); a.bag.splice(i, 1); a.give = 0.09; };
    for (const p of this.pads) {
      if (!p.open || p.done || dist(p, a) > p.r + 0.4) continue;
      const item = Object.keys(p.need).find((k) => k !== 'ball' && p.have[k] < p.need[k] && a.bag.includes(k));
      if (!item) continue;
      take(item);
      this._fill(p, item, a);
      return;
    }
    for (const p of this.procs) {
      if (!p.open || dist(p, a) > 3) continue;
      if (a.bag.includes(p.in) && this._procWants(p)) { take(p.in); p.queue += 1; this.coins += 1; this.events.push({ type: 'give', item: p.in, from: a, x: p.x, y: p.y }); return; }
      if (p.ready > 0 && a.bag.length < this.capOf(a) && this._direct(p.out) - this._carried(p.out) > 0) { p.ready -= 1; a.bag.push(p.out); a.give = 0.12; this.events.push({ type: 'item', item: p.out, n: 1, x: p.x, y: p.y, me: a.isMe, actor: a }); return; }
    }
    const c = this.counter;
    if (c && c.open && dist(c, a) < 3.2) {
      const i = c.seats.findIndex((s) => s && a.bag.includes(s.want));
      if (i >= 0) {
        const want = c.seats[i].want;
        take(want);
        c.seats[i] = null;
        this.served += 1;
        this.delivered += 1;
        this.coins += 4;
        this.events.push({ type: 'served', seat: i, item: want, from: a, x: c.x, y: c.y });
      }
    }
  }

  _fill(p, item, a) {
    p.have[item] += 1;
    this.delivered += 1;
    this.coins += 1;
    this.events.push({ type: 'give', item, from: a, x: p.x, y: p.y });
    if (Object.keys(p.need).every((k) => p.have[k] >= p.need[k])) {
      p.done = true;
      p.open = false;
      this.events.push({ type: 'built', id: p.id, x: p.x, y: p.y });
    }
  }

  _balls(me, dt, went) {
    const pads = this.pads.filter((p) => p.open && !p.done && p.need.ball);
    for (const b of this.balls) {
      if (b.used) { b.back -= dt; if (b.back <= 0) { b.used = false; b.x = b.hx; b.y = b.hy; b.size = 0; } continue; }
      if (!b.held) {
        if (!me.ball && pads.length && Math.hypot(b.x - me.x, b.y - me.y) < 1.6) { b.held = true; me.ball = b; this.events.push({ type: 'grab', x: b.x, y: b.y }); }
        continue;
      }
      const sp = Math.hypot(me.vx, me.vy);
      const ux = sp > 0.3 ? me.vx / sp : me.face;
      const uy = sp > 0.3 ? me.vy / sp : 0;
      const r = 1 + b.size * 0.7;
      const k = Math.min(1, dt * 10);
      b.x += (me.x + ux * r - b.x) * k;
      b.y += (me.y + uy * r - b.y) * k;
      b.size = Math.min(1, b.size + went / BALL_STEP);
      const p = pads.find((q) => dist(q, b) < q.r + 0.3 || dist(q, me) < q.r);
      if (p && b.size >= 0.55) {
        b.held = false;
        b.used = true;
        b.back = 2.5;
        me.ball = null;
        this._fill(p, 'ball', me);
      }
    }
    if (me.ball && !pads.length) { me.ball.held = false; me.ball = null; }
  }

  _helper(a, dt) {
    const goal = this.plan(a);
    a.goal = goal;
    let tx = null;
    let ty = null;
    let stop = 1.2;
    let speed = 5;
    if (goal) {
      const to = this.route(a, goal);
      tx = to.x; ty = to.y;
      if (to !== goal) stop = 0.1;
    } else if (dist(a, this.me) > 3.5 && !this.blocked(a, this.me)) { const to = this.route(a, this.me); tx = to.x; ty = to.y; stop = to === this.me ? 2.5 : 0.1; speed = 4; }
    a.vx = 0;
    a.vy = 0;
    if (tx !== null && !a.work) {
      const d = Math.hypot(tx - a.x, ty - a.y);
      if (d > stop) {
        const s = Math.min(d, speed * dt);
        a.vx = (tx - a.x) / d;
        a.vy = (ty - a.y) / d;
        if (Math.abs(a.vx) > 0.05) a.face = Math.sign(a.vx);
        this._move(a, a.vx * s, a.vy * s);
      }
    }
    this._work(a, dt);
    this._exchange(a, dt);
  }

  _herd(dt) {
    const h = this.herd;
    if (!h) return;
    const me = this.me;
    let lead = me;
    for (const g of h.list) {
      g.t += dt;
      if (g.home) {
        const tx = h.pen.x + Math.cos(g.slot * 2.4 + g.t * 0.25) * (h.pen.r - 1.4);
        const ty = h.pen.y + Math.sin(g.slot * 2.4 + g.t * 0.25) * (h.pen.r - 1.6);
        g.moving = this._trot(g, tx, ty, 2.2, dt, 0.2);
        continue;
      }
      if (h.open && !g.follow && Math.hypot(g.x - me.x, g.y - me.y) < 3) { g.follow = true; this.events.push({ type: 'follow', x: g.x, y: g.y }); }
      if (g.follow) {
        g.moving = this._trot(g, lead.x, lead.y, 7.6, dt, 1.5);
        lead = g;
        if (Math.hypot(g.x - h.pen.x, g.y - h.pen.y) < h.pen.r) { g.follow = false; g.home = true; g.slot = this.penned; this.penned += 1; this.coins += 4; this.events.push({ type: 'penned', x: g.x, y: g.y, n: this.penned }); }
      } else {
        g.moving = this._trot(g, g.hx + Math.sin(g.t * 0.4) * 1.2, g.hy + Math.cos(g.t * 0.31) * 1.2, 1.2, dt, 0.2);
      }
    }
  }

  _trot(g, tx, ty, speed, dt, stop) {
    const d = Math.hypot(tx - g.x, ty - g.y);
    if (d <= stop) return false;
    const s = Math.min(d - stop, speed * dt);
    g.x += ((tx - g.x) / d) * s;
    g.y += ((ty - g.y) / d) * s;
    g.dir = Math.atan2(tx - g.x, ty - g.y);
    return s > 0.01;
  }

  _cook(dt) {
    for (const p of this.procs) {
      if (p.queue <= 0) { p.t = 0; continue; }
      p.t += dt;
      if (p.t >= p.time) { p.t = 0; p.queue -= 1; p.ready += 1; this.events.push({ type: 'cooked', item: p.out, x: p.x, y: p.y }); }
    }
  }

  _customers(dt) {
    const c = this.counter;
    if (!c || !c.open) return;
    const coming = this.served + c.seats.filter(Boolean).length;
    if (coming >= c.total) return;
    c.wait -= dt;
    const i = c.seats.findIndex((s) => !s);
    if (c.wait > 0 || i < 0) return;
    // only ask for what can be got in this place right now
    const can = c.wants.filter((w) => this.nodes.some((n) => n.open && KINDS[n.kind].item === w) || this.procs.some((p) => p.open && p.out === w));
    if (!can.length) return;
    c.seats[i] = { want: can[(coming * 7 + i) % can.length], face: Math.floor(this.rand() * 3) };
    c.wait = 2.2;
    this.events.push({ type: 'customer', seat: i });
  }

  // ---- goals and guidance ---------------------------------------------------------------------------------------------

  goals() {
    const main = this.pads.filter((p) => !p.optional);
    const out = [{ kind: 'build', icon: '🏠', have: main.filter((p) => p.done).length, total: main.length }];
    if (this.counter) out.push({ kind: 'serve', icon: '🙋', have: this.served, total: this.counter.total });
    if (this.herd) out.push({ kind: 'herd', icon: this.herd.look === 'goat' ? '🐐' : '🐕', have: this.penned, total: this.herd.list.length });
    return out;
  }

  get progress() {
    let have = 0;
    let total = 0;
    for (const p of this.pads) if (!p.optional) for (const k of Object.keys(p.need)) { have += p.have[k]; total += p.need[k]; }
    if (this.counter) { have += this.served; total += this.counter.total; }
    if (this.herd) { have += this.penned * 2; total += this.herd.list.length * 2; }
    return total ? have / total : 0;
  }

  complete() { return this.goals().every((g) => g.have >= g.total); }

  /** Where `a` (the explorer or a helper) should go next. Used for the guiding arrow, the helpers and the test robot. */
  plan(a) {
    const me = a.isMe;
    const can = (p) => !this.blocked(a, p);
    const nearest = (list) => list.reduce((best, x) => (!best || dist(a, x) < dist(a, best) ? x : best), null);
    const deliver = [];
    for (const p of this.openPads()) if (can(p) && Object.keys(p.need).some((k) => k !== 'ball' && p.have[k] < p.need[k] && a.bag.includes(k))) deliver.push({ x: p.x, y: p.y, kind: 'site', id: p.id, opt: !!p.optional });
    for (const p of this.procs) if (can(p) && a.bag.includes(p.in) && this._procWants(p)) deliver.push({ x: p.x, y: p.y, kind: 'cook' });
    const c = this.counter;
    if (c && c.open && c.seats.some((s) => s && a.bag.includes(s.want))) deliver.push({ x: c.x, y: c.y, kind: 'counter' });
    const source = [];
    if (a.bag.length < this.capOf(a)) {
      for (const n of this.nodes) {
        if (!can(n) || !this._workable(n)) continue;
        // helpers do not crowd one tree
        if ([this.me, ...this.helpers].some((o) => o !== a && o.work === n)) continue;
        if (!me && this.helpers.some((o) => o !== a && o.goal && o.goal.node === n)) continue;
        source.push({ x: n.x, y: n.y, kind: 'node', node: n });
      }
      for (const p of this.procs) if (p.open && can(p) && p.ready > 0 && this._direct(p.out) - this._carried(p.out) > 0) source.push({ x: p.x, y: p.y, kind: 'take' });
    }
    if (me) {
      const ballPads = this.openPads().filter((p) => p.need.ball && can(p));
      if (ballPads.length) {
        if (a.ball) { const p = nearest(ballPads); return { x: p.x, y: p.y, kind: 'site', id: p.id }; }
        const b = nearest(this.balls.filter((q) => !q.used));
        if (b) source.push({ x: b.x, y: b.y, kind: 'ball' });
      }
      const h = this.herd;
      if (h && h.open) {
        const free = h.list.filter((g) => !g.home && !g.follow && can(g));
        const led = h.list.filter((g) => g.follow);
        if (led.length >= 3 || (led.length && !free.length)) return { x: h.pen.x, y: h.pen.y, kind: 'pen' };
        for (const g of free) source.push({ x: g.x, y: g.y, kind: 'goat' });
        if (led.length && !source.length) return { x: h.pen.x, y: h.pen.y, kind: 'pen' };
      }
    }
    const main = deliver.filter((d) => !d.opt);
    const to = nearest(main.length ? main : deliver);
    const from = nearest(source);
    if (to && (a.bag.length >= this.capOf(a) || !from || (a.bag.length * 2 >= this.capOf(a) && dist(a, to) < dist(a, from) * 0.7))) return to;
    if (from) return from;
    if (to) return to;
    // waiting (for a fish to cook, a carrot to grow): stay by the thing that is busy
    const busy = this.procs.find((p) => p.queue > 0 && can(p)) || this.nodes.find((n) => n.kind === 'bed' && n.state === 'growing' && can(n));
    if (me && busy) return { x: busy.x, y: busy.y, kind: 'wait' };
    return null;
  }
}

/** Old saves (before there were levels) still load: their counters are kept. */
export function normalizeSave(s) {
  const o = s && typeof s === 'object' ? s : {};
  const int = (v) => Math.max(0, Math.floor(Number(v)) || 0);
  const stars = {};
  if (o.stars && typeof o.stars === 'object') for (const [k, v] of Object.entries(o.stars)) if (int(k) >= 1 && int(k) <= LEVELS.length && int(v)) stars[int(k)] = Math.min(3, int(v));
  return { best: int(o.best), finished: int(o.finished), summits: int(o.summits), muted: !!o.muted, unlocked: clamp(int(o.unlocked) || 1, 1, LEVELS.length), stars };
}
