// «متجر الفضاء الذكي», the rules with no drawing. One station at a time: harvest what grows there, feed the machines,
// fill the shelves, serve astronaut and alien shoppers, gather the star coins and build the station up. Each station
// has one thing of its own (dust storms, slippery ice, moving walkways, a cheeky snatcher, power cells, warp circles,
// party rushes, falling stars, a delivery rocket). Nothing is ever lost. Deterministic with a seed.
import { LEVELS, ITEMS } from './levels.js';
import { Nav } from './nav.js';

export { LEVELS, ITEMS };
const SPEED = 5;
const RADIUS = 0.34;
const TICK = 0.13;
export const POWER_MAX = 100;
export const SHOPPERS = ['astro', 'gloop', 'longneck', 'robo', 'octo', 'puff', 'astro2', 'crystalo'];
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const xz = ([x, z]) => ({ x, z });

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export const UPGRADES = [
  { id: 'boots', icon: '🥾', max: 3, cost: [2, 4, 6], ar: 'حذاء سريع', en: 'Fast boots' },
  { id: 'pack', icon: '🎒', max: 3, cost: [2, 4, 6], ar: 'شنطة أكبر', en: 'Bigger backpack' },
  { id: 'drone', icon: '🛸', max: 3, cost: [3, 5, 7], ar: 'درون أقوى', en: 'Stronger drone' },
];
export const SUITS = [
  { id: 'mint', color: 0x2fd0b4, cost: 0, ar: 'أخضر نعناعي', en: 'Mint' },
  { id: 'coral', color: 0xff6a7a, cost: 3, ar: 'مرجاني', en: 'Coral' },
  { id: 'sun', color: 0xffb627, cost: 5, ar: 'شمسي', en: 'Sunny' },
  { id: 'galaxy', color: 0x8a6aff, cost: 8, ar: 'مجرّي', en: 'Galaxy' },
];

export class Store {
  /** opts: { easy (age 3): longer reach, coins worth half again, shoppers wait longer; up: upgrade levels; run: a saved half-played station } */
  constructor(level, seed = 3, opts = {}) {
    const L = (this.L = typeof level === 'number' ? LEVELS[level - 1] : level);
    this.easy = !!opts.easy;
    this.reach = this.easy ? 1.3 : 1;
    this.up = { boots: 0, pack: 0, drone: 0, ...(opts.up || {}) };
    this.rand = rng(seed * 31 + L.n);
    const run = opts.run && opts.run.level === L.n ? opts.run : null;
    this.coins = run ? run.coins : 0;
    this.built = run ? run.built.filter((id) => L.pads.some((p) => p.id === id)) : [];
    this.paid = run ? { ...run.paid } : {};
    this.served = run ? run.served : 0;
    this.earned = run ? run.earned || 0 : 0;
    this.delivered = run ? run.delivered || 0 : 0;
    this.happySum = run ? run.happySum || 0 : 0;
    this.happyN = run ? run.happyN || 0 : 0;
    this.bestCombo = run ? run.bestCombo || 0 : 0;
    this.time = run ? run.time || 0 : 0;
    this.p = { ...xz(L.start), heading: 0, moving: 0, vx: 0, vz: 0, stack: [], tick: 0 };
    const at = (o, dz = 1.4) => ({ x: o.x, z: o.z + dz });
    this.sources = L.sources.map((s) => ({ ...s, n: 4, t: 0, hx: s.x, hz: s.z, tx: s.x, tz: s.z, wait: 1, golden: false, spot: at(s) }));
    this.makers = L.makers.map((m) => ({ ...m, have: Object.fromEntries(Object.keys(m.in).map((k) => [k, 0])), n: 0, t: 0, cap: 8, spot: at(m) }));
    this.shelves = L.shelves.map((s) => ({ ...s, n: 0, dusty: false, wipe: 0, spot: at(s, 1.2) }));
    this.tills = L.tills.map((t) => ({ ...t, t: 0, cash: 0, busy: false, spot: { x: t.x, z: t.z - 1.15 }, coins: { x: t.x + 2.05, z: t.z + 0.3 } }));
    this.shoppers = [];
    this.spawnT = 1.5;
    this.nextId = 1;
    this.combo = 0;
    this.comboT = 0;
    this.events = [];
    this.done = false;
    this.drone = { x: 0, z: 0, state: 'idle', load: [], target: null, source: null, t: 0 };
    this.thief = null;
    this.thiefT = 22;
    this.dustT = 30;
    this.storm = 0;
    this.power = POWER_MAX;
    this.cells = L.cells ? xz(L.cells) : null;
    this.gen = L.generator ? { x: L.generator[0], z: L.generator[1], spot: { x: L.generator[0], z: L.generator[1] + 1.4 } } : null;
    this.rushT = 35;
    this.rush = 0;
    this.stars = [];
    this.starT = 10;
    this.warpLock = false;
    this.rocket = null;
    if (L.rocket) {
      this.rocket = { x: L.rocket[0], z: L.rocket[1], spot: { x: L.rocket[0] - 1.6, z: L.rocket[1] + 0.6 }, want: {}, got: {}, away: 6, n: 0 };
    }
    this.nav = new Nav(L.bounds, this.solids(), L.warps);
  }

  has(id) { return this.built.includes(id); }
  open(o) { return !o.needs || this.has(o.needs); }
  get capacity() { return 6 + this.up.pack * 2; }
  get speed() { return SPEED * (1 + this.up.boots * 0.09); }
  /** The build circles shown: the next two in order. */
  get pads() { return this.L.pads.filter((p) => !this.has(p.id)).slice(0, 2); }
  get goalMet() { return this.served >= this.L.goal && this.built.length === this.L.pads.length && this.delivered >= (this.L.deliveries || 0); }
  /** 0..1 through the station: shoppers, building and (on the last one) deliveries. */
  get progress() {
    const a = [Math.min(1, this.served / this.L.goal), this.built.length / this.L.pads.length];
    if (this.L.deliveries) a.push(Math.min(1, this.delivered / this.L.deliveries));
    return a.reduce((x, y) => x + y, 0) / a.length;
  }
  get happiness() { return this.happyN ? this.happySum / this.happyN : 1; }
  /** 1 star for finishing, one for happy shoppers, one for a sales streak. */
  get starCount() { return 1 + (this.happiness >= 0.62 ? 1 : 0) + (this.bestCombo >= 3 ? 1 : 0); }

  snapshot() {
    return { level: this.L.n, coins: this.coins, built: [...this.built], paid: { ...this.paid }, served: this.served, earned: this.earned, delivered: this.delivered, happySum: Math.round(this.happySum * 100) / 100, happyN: this.happyN, bestCombo: this.bestCombo, time: Math.round(this.time) };
  }

  solids() {
    const s = [...this.L.walls];
    const add = (o, hw, hd) => s.push([o.x - hw, o.z - hd, o.x + hw, o.z + hd]);
    for (const o of this.sources || []) if (this.open(o) && !o.roam) add(o, 0.7, 0.55);
    for (const o of this.makers || []) if (this.open(o)) add(o, 0.85, 0.6);
    for (const o of this.shelves || []) if (this.open(o)) add(o, 0.8, 0.4);
    for (const o of this.tills || []) if (this.open(o)) add(o, 1.1, 0.45);
    if (this.gen) add(this.gen, 0.65, 0.65);
    if (this.rocket) add(this.rocket, 0.8, 0.8);
    return s;
  }

  step(dt, input = { x: 0, z: 0 }) {
    this.events = [];
    this.time += dt;
    this._twist(dt);
    this._movePlayer(input, dt);
    this._produce(dt);
    this._player(dt);
    this._drone(dt);
    this._shoppers(dt);
    this._checkouts(dt);
    if (this.comboT > 0 && (this.comboT -= dt) <= 0) this.combo = 0;
    if (!this.done && this.goalMet) { this.done = true; this.events.push({ type: 'complete' }); }
    return this.events;
  }

  // ---- the child ---------------------------------------------------------------------------------------------------

  _movePlayer(input, dt) {
    const p = this.p;
    let { x, z } = input;
    const l = Math.hypot(x, z);
    if (l > 1) { x /= l; z /= l; }
    if (l < 0.08) { x = 0; z = 0; }
    p.moving = Math.min(1, l < 0.08 ? 0 : l);
    const sp = this.speed;
    if (this.L.twist === 'ice') {
      const k = Math.min(1, dt * (p.moving ? 3.2 : 1.7));
      p.vx += (x * sp - p.vx) * k;
      p.vz += (z * sp - p.vz) * k;
    } else { p.vx = x * sp; p.vz = z * sp; }
    if (p.moving) p.heading = Math.atan2(x, z);
    let mx = p.vx * dt;
    let mz = p.vz * dt;
    for (const b of this.L.belts) if (Math.abs(p.x - b.x) < b.w / 2 && Math.abs(p.z - b.z) < b.d / 2) { mx += b.vx * dt; mz += b.vz * dt; }
    if (mx || mz) this._slide(p, mx, mz);
  }

  _slide(a, mx, mz) {
    const B = this.L.bounds;
    const solids = this.solids();
    a.x = Math.max(B.x0 + RADIUS, Math.min(B.x1 - RADIUS, a.x + mx));
    a.z = Math.max(B.z0 + RADIUS, Math.min(B.z1 - RADIUS, a.z + mz));
    for (const [x0, z0, x1, z1] of solids) {
      if (a.x > x0 - RADIUS && a.x < x1 + RADIUS && a.z > z0 - RADIUS && a.z < z1 + RADIUS) {
        const push = [[a.x - (x0 - RADIUS), 'x', x0 - RADIUS], [x1 + RADIUS - a.x, 'x', x1 + RADIUS], [a.z - (z0 - RADIUS), 'z', z0 - RADIUS], [z1 + RADIUS - a.z, 'z', z1 + RADIUS]];
        push.sort((p, q) => p[0] - q[0]);
        a[push[0][1]] = push[0][2];
      }
    }
  }

  count(item) { let n = 0; for (const i of this.p.stack) if (i === item) n++; return n; }

  /** How many more of `item` the station can take (shelves, machines, rocket) beyond what the child already holds. */
  room(item) {
    let r = 0;
    for (const s of this.shelves) if (this.open(s) && s.item === item) r += s.cap - s.n;
    for (const m of this.makers) if (this.open(m) && m.in[item]) r += Math.max(0, m.in[item] * 5 - m.have[item]);
    if (this.rocket && this.rocket.want[item]) r += this.rocket.want[item] - (this.rocket.got[item] || 0);
    if (item === 'cell') r = this.power < POWER_MAX - 25 ? 2 : 0;
    return r - this.count(item);
  }

  _take(i) { const [item] = this.p.stack.splice(i, 1); return item; }
  _near(spot, r = 1.05) { return dist(this.p, spot) < r * this.reach; }

  _player(dt) {
    const p = this.p;
    this._wipe(dt);
    p.tick -= dt;
    if (p.tick > 0) return;
    const give = (item) => { for (let i = p.stack.length - 1; i >= 0; i--) if (p.stack[i] === item) { this._take(i); return true; } return false; };
    // star coins at the tills
    for (const c of this.tills) {
      if (c.cash > 0 && this._near(c.coins, 1.2)) {
        const n = Math.min(c.cash, Math.max(1, Math.ceil(c.cash / 5)));
        c.cash -= n;
        const got = this.easy ? n + Math.ceil(n / 2) : n;
        this.coins += got;
        this.earned += got;
        p.tick = TICK * 0.6;
        this.events.push({ type: 'collect', n: got, x: c.coins.x, z: c.coins.z });
        return;
      }
    }
    for (const s of this.shelves) {
      if (this.open(s) && !s.dusty && s.n < s.cap && this._near(s.spot) && give(s.item)) {
        s.n++;
        p.tick = TICK;
        this.events.push({ type: 'shelf', id: s.id, item: s.item });
        return;
      }
    }
    for (const m of this.makers) {
      if (!this.open(m) || !this._near(m.spot, 1.15)) continue;
      for (const k of Object.keys(m.in)) {
        if (m.have[k] < m.in[k] * 5 && give(k)) {
          m.have[k]++;
          p.tick = TICK;
          this.events.push({ type: 'feed', id: m.id, item: k });
          return;
        }
      }
      if (m.n > 0 && p.stack.length < this.capacity && this.room(m.out) > 0) {
        m.n--;
        p.stack.push(m.out);
        p.tick = TICK;
        this.events.push({ type: 'pick', item: m.out, n: p.stack.length });
        return;
      }
    }
    if (this.rocket && this.rocket.away <= 0 && this._near(this.rocket.spot, 1.2)) {
      const R = this.rocket;
      for (const [k, need] of Object.entries(R.want)) {
        if ((R.got[k] || 0) < need && give(k)) {
          R.got[k] = (R.got[k] || 0) + 1;
          p.tick = TICK;
          this.events.push({ type: 'load', item: k });
          if (Object.entries(R.want).every(([a, b]) => (R.got[a] || 0) >= b)) this._launch();
          return;
        }
      }
    }
    if (this.gen) {
      if (this._near(this.gen.spot) && give('cell')) {
        this.power = Math.min(POWER_MAX, this.power + 60);
        p.tick = TICK;
        this.events.push({ type: 'charge' });
        return;
      }
      if (this._near(this.cells, 1.1) && p.stack.length < this.capacity && this.room('cell') > 0) {
        p.stack.push('cell');
        p.tick = TICK;
        this.events.push({ type: 'pick', item: 'cell', n: p.stack.length });
        return;
      }
    }
    for (const s of this.sources) {
      if (!this.open(s) || s.n <= 0 || p.stack.length >= this.capacity) continue;
      if (!this._near(s.roam ? s : s.spot, s.roam ? 1.35 : 1.1) || this.room(s.item) <= 0) continue;
      s.n--;
      p.stack.push(s.item);
      p.tick = TICK;
      this.events.push({ type: 'pick', item: s.item, n: p.stack.length, golden: s.golden });
      if (s.golden) { s.golden = false; this.coins += 5; this.earned += 5; this.events.push({ type: 'golden', x: p.x, z: p.z, n: 5 }); }
      if (p.stack.length === this.capacity) this.events.push({ type: 'full' });
      return;
    }
    // pay into a build circle
    for (const pad of this.pads) {
      if (this._near(pad, 0.95) && this.coins > 0) {
        const paid = this.paid[pad.id] || 0;
        const n = Math.min(this.coins, pad.cost - paid, Math.max(1, Math.ceil(pad.cost / 16)));
        this.coins -= n;
        this.paid[pad.id] = paid + n;
        p.tick = TICK;
        this.events.push({ type: 'pay', pad: pad.id, paid: paid + n, cost: pad.cost });
        if (paid + n >= pad.cost) this._build(pad);
        return;
      }
    }
  }

  _build(pad) {
    delete this.paid[pad.id];
    this.built.push(pad.id);
    if (pad.id === 'drone') { this.drone.x = pad.x; this.drone.z = pad.z; }
    this.nav.setSolids(this.solids());
    for (const s of this.sources) if (s.needs === pad.id) s.n = 4;
    // the child may be standing where the new counter appears: step aside
    this._slide(this.p, 0.001, 0.001);
    this.events.push({ type: 'unlock', pad: pad.id, x: pad.x, z: pad.z });
  }

  // ---- things that grow and machines -------------------------------------------------------------------------------

  get slow() { return this.gen && this.power <= 0 ? 3 : 1; }

  _produce(dt) {
    for (const s of this.sources) {
      if (!this.open(s)) continue;
      s.t += dt;
      if (s.t >= s.every * this.slow && s.n < s.cap) {
        s.t = 0;
        s.n++;
        if (!s.golden && this.rand() < 0.035) s.golden = true;
        this.events.push({ type: 'grow', id: s.id });
      }
      if (s.roam) {
        s.wait -= dt;
        const close = dist(s, this.p) < 1.8;
        if (s.wait <= 0 && !close) {
          s.wait = 4 + this.rand() * 4;
          s.tx = s.hx + (this.rand() - 0.5) * s.roam * 2;
          s.tz = s.hz + (this.rand() - 0.5) * s.roam;
        }
        const dx = s.tx - s.x;
        const dz = s.tz - s.z;
        const l = Math.hypot(dx, dz);
        s.moving = !close && l > 0.1;
        if (s.moving) { const v = Math.min(l, 0.9 * dt); s.x += (dx / l) * v; s.z += (dz / l) * v; s.heading = Math.atan2(dx, dz); }
      }
    }
    for (const m of this.makers) {
      if (!this.open(m)) continue;
      const ready = m.n < m.cap && Object.entries(m.in).every(([k, v]) => m.have[k] >= v);
      m.working = ready;
      if (!ready) { m.t = 0; continue; }
      m.t += dt;
      if (m.t >= m.time * this.slow) {
        m.t = 0;
        for (const [k, v] of Object.entries(m.in)) m.have[k] -= v;
        m.n++;
        this.events.push({ type: 'made', id: m.id, item: m.out, x: m.x, z: m.z });
      }
    }
  }

  // ---- the helper drone --------------------------------------------------------------------------------------------

  _drone(dt) {
    if (!this.has('drone')) return;
    const d = this.drone;
    const fly = (t) => {
      const dx = t.x - d.x;
      const dz = t.z - d.z;
      const l = Math.hypot(dx, dz);
      const v = (2.6 + this.up.drone * 0.6) * dt;
      if (l <= v) { d.x = t.x; d.z = t.z; return true; }
      d.x += (dx / l) * v;
      d.z += (dz / l) * v;
      return false;
    };
    const has = (f) => (this.sources.find((s) => this.open(s) && s.item === f && s.n > 0) || this.makers.find((m) => this.open(m) && m.out === f && m.n > 0));
    if (d.state === 'idle') {
      const shelves = this.shelves.filter((s) => this.open(s) && s.n < s.cap - 2 && has(s.item)).sort((a, b) => a.n - b.n);
      if (shelves.length) { d.target = shelves[0]; d.source = has(shelves[0].item); d.state = 'fetch'; }
    } else if (d.state === 'fetch') {
      if (fly(d.source)) {
        const max = 2 + this.up.drone;
        while (d.load.length < max && d.source.n > 0) { d.source.n--; d.load.push(d.target.item); }
        d.state = d.load.length ? 'carry' : 'idle';
      }
    } else if (d.state === 'carry' && fly(d.target)) {
      d.t -= dt;
      if (d.t <= 0) {
        d.t = 0.25;
        if (d.target.n < d.target.cap) d.target.n++;
        d.load.pop();
        this.events.push({ type: 'drop', id: d.target.id });
        if (!d.load.length) d.state = 'idle';
      }
    }
  }

  // ---- shoppers ----------------------------------------------------------------------------------------------------

  /** Items the station can sell right now (open shelf, and something that makes it is open). */
  _onSale() {
    const made = new Set([...this.sources.filter((s) => this.open(s)).map((s) => s.item), ...this.makers.filter((m) => this.open(m)).map((m) => m.out)]);
    return [...new Set(this.shelves.filter((s) => this.open(s) && made.has(s.item)).map((s) => s.item))];
  }

  _spawn() {
    const onSale = this._onSale();
    if (!onSale.length) return;
    const L = this.L;
    const from = xz(L.shuttles[Math.floor(this.rand() * L.shuttles.length)]);
    const vip = this.nextId % 9 === 0;
    const lines = [];
    const kinds = onSale.length > 1 && this.served > 5 && this.rand() < (vip ? 0.9 : 0.38) ? 2 : 1;
    const pool = [...onSale];
    for (let i = 0; i < kinds; i++) {
      const item = pool.splice(Math.floor(this.rand() * pool.length), 1)[0];
      lines.push({ item, need: 1 + Math.floor(this.rand() * (vip ? 3 : this.served > 10 ? 2.6 : 2)), got: 0 });
    }
    this.shoppers.push({ id: this.nextId++, kind: vip ? 'king' : SHOPPERS[Math.floor(this.rand() * SHOPPERS.length)], vip, x: from.x, z: from.z, home: from, state: 'shop', lines, line: 0, t: 0.4, waited: 0, heading: 0, moving: 0, lane: null, happy: 0 });
    this.events.push({ type: 'arrive', x: from.x, z: from.z, vip });
  }

  _walk(s, t, dt) {
    const dx = t.x - s.x;
    const dz = t.z - s.z;
    const l = Math.hypot(dx, dz);
    if (l < 0.18) { s.moving = 0; return true; }
    const d = this.nav.dir(s, t, 0.1);
    const v = Math.min(l, 2.5 * dt);
    s.x += d.x * v;
    s.z += d.z * v;
    s.heading = Math.atan2(d.x, d.z);
    s.moving = 1;
    return false;
  }

  _shoppers(dt) {
    const L = this.L;
    this.spawnT -= dt * (this.rush > 0 ? 3 : 1);
    const max = this.rush > 0 ? 11 : 6 + (this.has('cashier') ? 2 : 0);
    if (this.spawnT <= 0 && this.shoppers.length < max) {
      this.spawnT = L.every * (0.8 + this.rand() * 0.4);
      this._spawn();
    }
    const patience = this.easy ? 45 : 32;
    for (const s of this.shoppers) {
      if (s.state === 'shop') {
        const line = s.lines[s.line];
        const shelves = this.shelves.filter((x) => this.open(x) && x.item === line.item);
        const sh = shelves.sort((a, b) => (b.n > 0 && !b.dusty) - (a.n > 0 && !a.dusty) || b.n - a.n)[0];
        const spot = { x: sh.spot.x + ((s.id % 3) - 1) * 0.45, z: sh.spot.z + (s.id % 2) * 0.25 };
        s.waiting = false;
        if (!this._walk(s, spot, dt)) continue;
        s.heading = Math.atan2(sh.x - s.x, sh.z - s.z);
        s.t -= dt;
        if (sh.n > 0 && !sh.dusty) {
          if (s.t <= 0) {
            sh.n--;
            line.got++;
            s.t = 0.4;
            this.events.push({ type: 'take', id: s.id, item: line.item });
          }
        } else { s.waiting = true; s.waited += dt; }
        if (line.got >= line.need || s.waited > patience) {
          s.waiting = false;
          if (s.line + 1 < s.lines.length) { s.line++; s.waited = Math.min(s.waited, patience - 12); }
          else if (s.lines.some((x) => x.got > 0)) s.state = 'queue';
          else { s.state = 'leave'; this.events.push({ type: 'sad', id: s.id }); }
        }
      } else if (s.state === 'queue') {
        if (!s.lane) {
          const lanes = this.tills.filter((c) => this.open(c));
          const q = (c) => this._queue(c).length + (c.robot ? 0.5 : 0);
          s.lane = lanes.sort((a, b) => q(a) - q(b))[0].id;
        }
        const c = this.tills.find((x) => x.id === s.lane);
        const q = this._queue(c);
        const k = q.indexOf(s);
        const spot = { x: Math.max(L.bounds.x0 + 0.5, c.x - k * 0.85), z: c.z + 1.15 };
        const there = this._walk(s, spot, dt);
        s.front = k === 0 && there;
        if (there) s.heading = k === 0 ? Math.PI : Math.PI / 2;
      } else if (s.state === 'leave') {
        s.happy = Math.max(0, s.happy - dt);
        if (this._walk(s, s.home, dt)) s.gone = true;
      }
    }
    this.shoppers = this.shoppers.filter((s) => !s.gone);
  }

  _queue(c) { return this.shoppers.filter((s) => s.state === 'queue' && s.lane === c.id); }

  _checkouts(dt) {
    for (const c of this.tills) {
      if (!this.open(c)) continue;
      const front = this._queue(c).find((s) => s.front);
      const staffed = c.robot || this._near(c.spot, 1.1);
      c.busy = !!front && staffed;
      c.waiting = !!front && !staffed;
      if (!front || !staffed) { c.t = 0; continue; }
      const items = front.lines.reduce((a, l) => a + l.got, 0);
      const need = (c.robot ? 0.9 : 0.5) + items * (c.robot ? 0.35 : 0.22);
      c.t += dt;
      c.frac = Math.min(1, c.t / need);
      if (c.t < need) continue;
      c.t = 0;
      const wanted = front.lines.reduce((a, l) => a + l.need, 0);
      const happy = Math.max(0.2, (items / wanted) * (1 - Math.max(0, front.waited - 6) / 40));
      let coins = front.lines.reduce((a, l) => a + l.got * ITEMS[l.item].price, 0);
      if (happy > 0.7) coins += 2;
      if (front.vip) coins *= 2;
      if (this.rush > 0) coins *= 2;
      this.combo = this.comboT > 0 ? this.combo + 1 : 1;
      this.comboT = this.easy ? 14 : 10;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      coins += Math.min(8, (this.combo - 1) * 2);
      c.cash += coins;
      this.served++;
      this.happySum += happy;
      this.happyN++;
      front.state = 'leave';
      front.happy = 1.6;
      front.lane = null;
      this.events.push({ type: 'sold', at: c.id, coins, x: c.x, z: c.z, by: c.robot ? 'robot' : 'child', combo: this.combo, happy, vip: front.vip });
    }
  }

  // ---- what makes each station different ---------------------------------------------------------------------------

  _wipe(dt) {
    for (const s of this.shelves) {
      if (!s.dusty) continue;
      if (this._near(s.spot, 1.15)) {
        s.wipe += dt;
        if (s.wipe >= 0.9) { s.dusty = false; s.wipe = 0; this.coins += 2; this.earned += 2; this.events.push({ type: 'wiped', id: s.id, x: s.x, z: s.z, n: 2 }); }
      } else s.wipe = Math.max(0, s.wipe - dt);
    }
  }

  _launch() {
    const R = this.rocket;
    this.delivered++;
    const coins = Object.entries(R.want).reduce((a, [k, n]) => a + n * ITEMS[k].price, 0) * 2;
    this.coins += coins;
    this.earned += coins;
    R.away = 14;
    R.want = {};
    R.got = {};
    this.events.push({ type: 'launch', coins, x: R.x, z: R.z });
  }

  _twist(dt) {
    const t = this.L.twist;
    if (t === 'dust') {
      if (this.storm > 0) {
        this.storm -= dt;
        if (this.storm <= 0) {
          const open = this.shelves.filter((s) => this.open(s) && !s.dusty);
          const many = Math.min(open.length, 2);
          for (let i = 0; i < many; i++) { const s = open.splice(Math.floor(this.rand() * open.length), 1)[0]; s.dusty = true; s.wipe = 0; }
          this.events.push({ type: 'dusty' });
        }
      } else if ((this.dustT -= dt) <= 0) { this.dustT = 38; this.storm = 5; this.events.push({ type: 'storm' }); }
    } else if (t === 'thief') this._thief(dt);
    else if (t === 'power') {
      const was = this.power;
      this.power = Math.max(0, this.power - dt * 1.15);
      if (was > 30 && this.power <= 30) this.events.push({ type: 'lowpower' });
    } else if (t === 'warp') {
      let on = null;
      for (const [a, b] of this.L.warps) {
        if (dist(this.p, xz(a)) < 0.65) on = b;
        else if (dist(this.p, xz(b)) < 0.65) on = a;
      }
      if (on && !this.warpLock) {
        this.warpLock = true;
        const from = { x: this.p.x, z: this.p.z };
        [this.p.x, this.p.z] = on;
        this.events.push({ type: 'warp', from, to: xz(on) });
      } else if (!on) this.warpLock = false;
    } else if (t === 'rush') {
      if (this.rush > 0) this.rush -= dt;
      else if ((this.rushT -= dt) <= 0) { this.rushT = 45; this.rush = 15; this.events.push({ type: 'rush' }); }
    } else if (t === 'meteor') {
      if ((this.starT -= dt) <= 0) {
        this.starT = 9;
        const B = this.L.bounds;
        for (let tries = 0; tries < 20; tries++) {
          const s = { x: B.x0 + 1 + this.rand() * (B.x1 - B.x0 - 2), z: -1 + this.rand() * 7, fall: 1.2, life: 16, id: this.nextId++ };
          if (!this.solids().some(([x0, z0, x1, z1]) => s.x > x0 - 0.5 && s.x < x1 + 0.5 && s.z > z0 - 0.5 && s.z < z1 + 0.5)) { this.stars.push(s); this.events.push({ type: 'meteor', x: s.x, z: s.z }); break; }
        }
      }
      for (const s of this.stars) {
        s.fall = Math.max(0, s.fall - dt);
        s.life -= dt;
        if (s.fall <= 0 && dist(this.p, s) < 0.9 * this.reach) { s.life = 0; this.coins += 6; this.earned += 6; this.events.push({ type: 'starstone', x: s.x, z: s.z, n: 6 }); }
      }
      this.stars = this.stars.filter((s) => s.life > 0);
    } else if (t === 'delivery') {
      const R = this.rocket;
      if (R.away > 0) {
        R.away -= dt;
        if (R.away <= 0) {
          const sale = this._onSale();
          R.want = {};
          const pool = [...sale];
          for (let i = 0; i < Math.min(2, pool.length); i++) R.want[pool.splice(Math.floor(this.rand() * pool.length), 1)[0]] = 3;
          R.got = {};
          R.n++;
          if (!sale.length) R.away = 3;
          else this.events.push({ type: 'rocket' });
        }
      }
    }
  }

  _thief(dt) {
    if (!this.thief) {
      if ((this.thiefT -= dt) > 0) return;
      const full = this.shelves.filter((s) => this.open(s) && s.n >= 2);
      if (!full.length) { this.thiefT = 5; return; }
      const sh = full[Math.floor(this.rand() * full.length)];
      const B = this.L.bounds;
      this.thief = { x: sh.x < 0 ? B.x0 + 0.5 : B.x1 - 0.5, z: -3, target: sh, state: 'come', t: 1.2, heading: 0, moving: 1 };
      this.events.push({ type: 'thief' });
      return;
    }
    const m = this.thief;
    if (m.state !== 'flee' && dist(this.p, m) < 1.4 * this.reach) {
      m.state = 'flee';
      this.coins += 6;
      this.earned += 6;
      this.events.push({ type: 'shoo', x: m.x, z: m.z, n: 6 });
    }
    if (m.state === 'come') {
      if (this._walk(m, { x: m.target.spot.x + 0.6, z: m.target.spot.z }, dt)) m.state = 'munch';
    } else if (m.state === 'munch') {
      m.moving = 0;
      if ((m.t -= dt) <= 0) {
        m.t = 2.2;
        if (m.target.n > 0) { m.target.n--; this.events.push({ type: 'snatch', x: m.x, z: m.z }); }
        if ((m.bites = (m.bites || 0) + 1) >= 3) m.state = 'flee';
      }
    } else {
      const B = this.L.bounds;
      if (this._walk(m, { x: m.x < 0 ? B.x0 + 0.4 : B.x1 - 0.4, z: -3 }, dt * 1.7)) { this.thief = null; this.thiefT = 24 + this.rand() * 10; }
    }
  }

  // ---- what to do next (arrow and banner; the test bot follows the same advice) ------------------------------------

  /** Returns { key, x, z, pad?, item? } for the most useful next thing. */
  next() {
    const p = this.p;
    const at = (key, o, extra) => ({ key, x: o.x, z: o.z, ...extra });
    const dusty = this.shelves.find((s) => s.dusty);
    if (dusty) return at('wipe', dusty.spot);
    if (this.thief && this.thief.state !== 'flee') return at('shoo', this.thief);
    if (this.gen && this.count('cell')) return at('charge', this.gen.spot);
    if (this.gen && this.power < 35) return at('cell', this.cells);
    const star = this.stars.find((s) => s.fall <= 0 && dist(p, s) < 5);
    if (star) return at('stone', star);
    // serve when someone is waiting at the staffed till
    const main = this.tills[0];
    const queue = this._queue(main);
    if (queue.some((s) => s.front) || (queue.length && dist(p, main.spot) < 1 && queue.length >= 1)) return at('serve', main.spot);
    const pad = this.pads.find((pd) => this.coins >= pd.cost - (this.paid[pd.id] || 0));
    if (pad) return at('build', pad, { pad });
    const cash = this.tills.filter((c) => c.cash >= 8).sort((a, b) => b.cash - a.cash)[0];
    if (cash) return at('coins', cash.coins);
    if (queue.length) return at('serve', main.spot);
    // rocket order
    const R = this.rocket;
    if (R && R.away <= 0) {
      for (const [k, n] of Object.entries(R.want)) if ((R.got[k] || 0) < n && this.count(k)) return at('load', R.spot);
    }
    // put away what is carried (worth it when the hands hold enough or nothing more is coming)
    const deliver = () => {
      for (const s of this.shelves.filter((x) => this.open(x) && !x.dusty && x.n < x.cap && this.count(x.item)).sort((a, b) => a.n - b.n)) return at('stock', s.spot, { item: s.item });
      for (const m of this.makers) if (this.open(m)) for (const k of Object.keys(m.in)) if (this.count(k) && m.have[k] < m.in[k] * 5) return at('feed', m.spot, { item: k });
      return null;
    };
    // what is most missing?
    const wants = [];
    const demand = (item) => this.shoppers.reduce((a, s) => a + (s.state === 'shop' ? s.lines.reduce((b, l) => b + (l.item === item ? l.need - l.got : 0), 0) : 0), 0);
    for (const item of this._onSale()) {
      const on = this.shelves.filter((s) => this.open(s) && s.item === item);
      const have = on.reduce((a, s) => a + s.n, 0);
      wants.push({ item, score: demand(item) * 2 + 7 - have - this.count(item) });
    }
    if (R && R.away <= 0) for (const [k, n] of Object.entries(R.want)) { const miss = n - (R.got[k] || 0) - this.count(k); if (miss > 0) wants.push({ item: k, score: 6 + miss }); }
    wants.sort((a, b) => b.score - a.score);
    const get = (item, depth = 0) => {
      if (p.stack.length >= this.capacity) return null;
      const m = this.makers.find((x) => this.open(x) && x.out === item);
      if (m) {
        if (m.n > 0 && this.room(item) > 0) return at('grab', m.spot, { item });
        if (depth > 0) return null;
        for (const [k, v] of Object.entries(m.in)) {
          if (m.have[k] < v * 3) {
            if (this.count(k) >= v * 2 || (this.count(k) && m.have[k] + this.count(k) >= v)) continue;
            const r = get(k, 1);
            if (r) return r;
          }
        }
        for (const k of Object.keys(m.in)) if (this.count(k) && m.have[k] < m.in[k] * 5) return at('feed', m.spot, { item: k });
        return m.working ? at('grab', m.spot, { item }) : null;
      }
      const s = this.sources.filter((x) => this.open(x) && x.item === item && x.n > 0).sort((a, b) => dist(p, a) - dist(p, b))[0];
      return s && this.room(item) > 0 ? at('grab', s.roam ? s : s.spot, { item }) : null;
    };
    const top = wants[0];
    if (top && top.score > 0 && p.stack.length < Math.min(this.capacity, 5)) {
      // stay while the hands are filling; leave when there is nothing left to take
      const g = get(top.item);
      if (g && (!p.stack.length || dist(p, g) < 1.6 || p.stack.length < 2)) return g;
    }
    if (p.stack.length) { const d = deliver(); if (d) return d; }
    for (const w of wants) if (w.score > 0) { const g = get(w.item); if (g) return g; }
    const any = this.tills.find((c) => c.cash > 0);
    if (any) return at('coins', any.coins);
    const cheap = this.pads[0];
    if (cheap && this.coins > 0) return at('build', cheap, { pad: cheap });
    return at('serve', main.spot);
  }
}

// ---- saving ----------------------------------------------------------------------------------------------------------

const n0 = (v, max = 999999) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Math.min(max, Math.floor(Number(v))) : 0);

/** Any old or damaged save made safe. The first version of the game (one store) keeps its shopper count and sound choice. */
export function normalizeSave(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const out = { v: 2, served: n0(s.served), muted: s.muted === true, gems: n0(s.gems), up: { boots: 0, pack: 0, drone: 0 }, suits: ['mint'], suit: 'mint', levels: {}, run: null };
  if (s.v !== 2) {
    out.gems = Math.min(20, Math.floor(n0(s.coins) / 50));
    if (s.complete === true) { out.levels[1] = { stars: 3 }; out.gems += 6; }
    return out;
  }
  for (const u of UPGRADES) out.up[u.id] = n0(s.up && s.up[u.id], u.max);
  if (Array.isArray(s.suits)) out.suits = [...new Set(['mint', ...s.suits.filter((id) => SUITS.some((x) => x.id === id))])];
  if (out.suits.includes(s.suit)) out.suit = s.suit;
  if (s.levels && typeof s.levels === 'object') for (const L of LEVELS) { const st = n0(s.levels[L.n] && s.levels[L.n].stars, 3); if (st) out.levels[L.n] = { stars: st }; }
  const r = s.run;
  if (r && typeof r === 'object' && LEVELS[r.level - 1]) {
    const L = LEVELS[r.level - 1];
    const built = Array.isArray(r.built) ? [...new Set(r.built.filter((id) => L.pads.some((p) => p.id === id)))] : [];
    const paid = {};
    if (r.paid && typeof r.paid === 'object') for (const p of L.pads) { const v = n0(r.paid[p.id]); if (v && v < p.cost && !built.includes(p.id)) paid[p.id] = v; }
    out.run = { level: L.n, coins: n0(r.coins), built, paid, served: n0(r.served, 999), earned: n0(r.earned), delivered: n0(r.delivered, 99), happySum: Math.max(0, Number(r.happySum) || 0), happyN: n0(r.happyN, 999), bestCombo: n0(r.bestCombo, 999), time: n0(r.time) };
  }
  return out;
}

/** A station is open when it is the first, already finished, or the one before it is finished. */
export const levelOpen = (save, n) => n === 1 || !!save.levels[n] || !!save.levels[n - 1];

/** Writes a finished station into the save; returns the gems won (only new stars pay again). */
export function finishLevel(save, st) {
  const n = st.L.n;
  const before = save.levels[n] ? save.levels[n].stars : 0;
  const stars = st.starCount;
  const gems = Math.max(1, (stars - before) * 2);
  save.levels[n] = { stars: Math.max(before, stars) };
  save.gems += gems;
  save.run = null;
  return gems;
}
