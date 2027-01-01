// The shop's rules, with no drawing: the chef walks, things grow, machines cook, guests queue (or sit at tables), vans
// take big orders, pads are paid by standing on them, helpers carry things. Deterministic with a seed, so a robot test
// can play every shop from the start until it is finished. `suggest()` says what to do next: the game uses it for the
// helping arrow and the robot uses it to play.
import {
  BOUNDS, COUNTER, COUNTER_ZONE, CASH_ZONE, CART_ZONE, BIN, ZONE_R, COUNTER_CAP, ITEM_CAP, OUT_CAP, PRICES, buildLayout,
} from './data.js';

export const VIP_EVERY = 10;
export const VIP_TIP = 6;
const TICK = 0.12; // seconds between two items moving
const SPEED = 5;
const RADIUS = 0.35;
const CELL = 0.5;
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const QUEUE = [[0, -7.6], [-1.5, -8.4], [-3, -9], [-4.5, -9.5], [-6, -9.9]];
const SPAWN = { x: -14, z: -10.5 };
const LEAVE = { x: 14, z: -10.5 };
const NCOLS = Math.ceil((BOUNDS.x1 - BOUNDS.x0) / CELL) + 1;
const NROWS = Math.ceil((BOUNDS.z1 + 5.2) / CELL) + 1;

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export class Bakery {
  /** `save` is a normalized save (data.js); the current shop's fields are changed in place. */
  constructor(save, seed = 7) {
    this.save = save;
    this.rand = rng(seed);
    this.layout = buildLayout(save.level);
    this.level = this.layout.level;
    this.p = { x: 0, z: 1.8, heading: Math.PI, moving: 0, kind: null, stack: 0, tick: 0, still: 0 };
    this.plots = [];
    this.layout.sources.forEach((s, k) => {
      for (const pl of s.plots) this.plots.push({ src: k, item: s.item, x: pl.x, z: pl.z, ripe: true, t: 0, regrow: s.regrow, needs: s.needs });
    });
    this.machines = this.layout.machines.map((m) => ({ ...m, have: Object.fromEntries(Object.keys(m.in).map((k) => [k, 0])), ready: 0, t: 0, cooking: false }));
    this.stock = {}; // products on the counter
    this.cash = 0;
    this.chuteRoll = []; // things rolling down the chute
    this.beltRoll = []; // things riding a conveyor: {item, from, to, t}
    this.beltT = 0;
    this.tables = this.layout.tables.map((t) => ({ ...t, cust: null }));
    this.cart = this.level.cart ? { state: 'away', t: 6, want: {}, have: {}, trips: 0 } : null;
    this.boostT = 0;
    this.warpCd = 0;
    this.customers = [];
    this.spawnT = 1;
    this.nextId = 1;
    this.events = [];
    this.time = 0;
    this.finished = false;
    this.helpers = [];
    this._syncHelpers();
    this._grid = null;
  }

  // ---- what is built -------------------------------------------------------------------------------------------

  has(id) { return this.save.unlocked.includes(id); }
  isOpen(o) { return !o.needs || this.has(o.needs); }
  get capacity() { return this.layout.pads.reduce((a, p) => a + (p.cap && this.has(p.id) ? p.cap : 0), 5); }
  get counterTotal() { return Object.values(this.stock).reduce((a, b) => a + b, 0); }
  get tip() { return this.layout.pads.reduce((a, p) => a + (p.tip && this.has(p.id) ? p.tip : 0), 0); }
  get growFactor() { return this.layout.pads.reduce((a, p) => a * (p.grow && this.has(p.id) ? p.grow : 1), 1); }
  /** The next two expansions not built yet. */
  get pads() { return this.layout.pads.filter((p) => !this.has(p.id)).slice(0, 2); }
  get built() { return this.layout.pads.every((p) => this.has(p.id)); }
  get goal() { return this.level.goal; }
  get complete() { return this.built && this.save.served >= this.goal; }
  openMachines() { return this.machines.filter((m) => this.isOpen(m)); }
  /** The products this shop can make right now. */
  products() {
    const made = new Set(this.openMachines().map((m) => m.out));
    return [...made].filter((k) => PRICES[k]);
  }

  _syncHelpers() {
    for (const p of this.layout.pads) {
      if (!p.helper || !this.has(p.id) || this.helpers.some((h) => h.id === p.id)) continue;
      this.helpers.push({ id: p.id, ...p.helper, x: p.x, z: p.z, home: { x: p.x, z: p.z }, carry: null, stack: 0, tick: 0, heading: 0, moving: 0, target: null, think: 0 });
    }
  }

  step(dt, input) {
    this.events = [];
    this.time += dt;
    const p = this.p;
    const bx = p.x;
    const bz = p.z;
    this._move(p, input, dt, SPEED * this._speedAt(p));
    p.still = Math.hypot(p.x - bx, p.z - bz) < 0.01 ? p.still + dt : 0;
    this._warp(dt);
    this._chef(dt);
    this._grow(dt);
    this._cook(dt);
    this._chuteStep(dt);
    this._belts(dt);
    this._customers(dt);
    this._cartStep(dt);
    for (const h of this.helpers) this._helper(h, dt);
    this.boostT = Math.max(0, this.boostT - dt);
    if (!this.finished && this.complete) {
      this.finished = true;
      this.events.push({ type: 'complete' });
    }
    return this.events;
  }

  // ---- moving ----------------------------------------------------------------------------------------------------

  _speedAt(a) {
    for (const s of this.level.speeds ?? []) {
      if (this.isOpen(s) && Math.abs(a.x - s.x) < s.w / 2 && Math.abs(a.z - s.z) < s.d / 2) return 1.6;
    }
    return 1;
  }

  _solids() {
    const s = [[COUNTER.x - COUNTER.w / 2, COUNTER.z - COUNTER.d / 2, COUNTER.x + COUNTER.w / 2, COUNTER.z + COUNTER.d / 2]];
    for (const m of this.machines) if (this.isOpen(m)) s.push([m.x - 1.25, m.z - 1, m.x + 1.25, m.z + 1]);
    return s;
  }

  _move(a, input, dt, speed = SPEED) {
    let { x, z } = input;
    const l = Math.hypot(x, z);
    if (l > 1) { x /= l; z /= l; }
    a.moving = Math.min(1, l);
    if (l < 0.08) { a.moving = 0; return; }
    a.heading = Math.atan2(x, z);
    a.x += x * speed * dt;
    a.z += z * speed * dt;
    a.x = Math.max(BOUNDS.x0 + RADIUS, Math.min(BOUNDS.x1 - RADIUS, a.x));
    a.z = Math.max(-5.0, Math.min(BOUNDS.z1 - RADIUS, a.z));
    for (const [x0, z0, x1, z1] of this._solids()) {
      if (a.x > x0 - RADIUS && a.x < x1 + RADIUS && a.z > z0 - RADIUS && a.z < z1 + RADIUS) {
        const push = [[a.x - (x0 - RADIUS), 'x', x0 - RADIUS], [x1 + RADIUS - a.x, 'x', x1 + RADIUS], [a.z - (z0 - RADIUS), 'z', z0 - RADIUS], [z1 + RADIUS - a.z, 'z', z1 + RADIUS]];
        push.sort((p, q) => p[0] - q[0]);
        a[push[0][1]] = push[0][2];
      }
    }
  }

  // ---- finding the way round the machines (for helpers and the robot) --------------------------------------------

  _blocked() {
    const key = this.openMachines().length;
    if (this._grid && this._gridKey === key) return this._grid;
    const g = new Uint8Array(NCOLS * NROWS);
    const solids = this._solids();
    for (let r = 0; r < NROWS; r++) {
      for (let c = 0; c < NCOLS; c++) {
        const x = BOUNDS.x0 + c * CELL;
        const z = -5.2 + r * CELL;
        g[r * NCOLS + c] = solids.some(([x0, z0, x1, z1]) => x > x0 - RADIUS && x < x1 + RADIUS && z > z0 - RADIUS && z < z1 + RADIUS) ? 1 : 0;
      }
    }
    this._grid = g;
    this._gridKey = key;
    this._flows = new Map();
    return g;
  }

  /** The direction to walk from a to t, going round solid things. */
  dirTo(a, t) {
    const grid = this._blocked();
    const cell = (x, z) => [Math.max(0, Math.min(NCOLS - 1, Math.round((x - BOUNDS.x0) / CELL))), Math.max(0, Math.min(NROWS - 1, Math.round((z + 5.2) / CELL)))];
    let clear = true;
    const n = Math.ceil(dist(a, t) / 0.25);
    for (let i = 1; i < n && clear; i++) {
      const [c, r] = cell(a.x + ((t.x - a.x) * i) / n, a.z + ((t.z - a.z) * i) / n);
      if (grid[r * NCOLS + c]) clear = false;
    }
    let tx = t.x;
    let tz = t.z;
    if (!clear) {
      const [tc, tr] = cell(t.x, t.z);
      const id = tr * NCOLS + tc;
      let flow = this._flows.get(id);
      if (!flow) {
        flow = new Int32Array(NCOLS * NROWS).fill(-1);
        flow[id] = 0;
        const q = [id];
        for (let h = 0; h < q.length; h++) {
          const cur = q[h];
          const c = cur % NCOLS;
          const r = (cur - c) / NCOLS;
          for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nc = c + dc;
            const nr = r + dr;
            if (nc < 0 || nr < 0 || nc >= NCOLS || nr >= NROWS) continue;
            const ni = nr * NCOLS + nc;
            if (flow[ni] >= 0 || grid[ni]) continue;
            flow[ni] = flow[cur] + 1;
            q.push(ni);
          }
        }
        this._flows.set(id, flow);
      }
      const [c, r] = cell(a.x, a.z);
      const here = flow[r * NCOLS + c];
      // follow the steps down for a few cells and head for the last one reached
      let cc = c;
      let cr = r;
      let best = here < 0 ? 1e9 : here;
      for (let k = 0; k < 2; k++) {
        let next = null;
        for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
          const nc = cc + dc;
          const nr = cr + dr;
          if (nc < 0 || nr < 0 || nc >= NCOLS || nr >= NROWS) continue;
          const v = flow[nr * NCOLS + nc];
          if (v < 0 || v >= best || (dc && dr && (grid[cr * NCOLS + nc] || grid[nr * NCOLS + cc]))) continue;
          best = v;
          next = [nc, nr];
        }
        if (!next) break;
        [cc, cr] = next;
      }
      tx = BOUNDS.x0 + cc * CELL;
      tz = -5.2 + cr * CELL;
    }
    const dx = tx - a.x;
    const dz = tz - a.z;
    const l = Math.hypot(dx, dz);
    return l < 0.02 ? { x: 0, z: 0 } : { x: dx / l, z: dz / l };
  }

  _warp(dt) {
    this.warpCd = Math.max(0, this.warpCd - dt);
    if (this.warpCd > 0) return;
    for (const w of this.level.warps ?? []) {
      if (!this.isOpen(w)) continue;
      for (const [from, to] of [[w.a, w.b], [w.b, w.a]]) {
        if (dist(this.p, from) < 0.7) {
          this.p.x = to.x;
          this.p.z = to.z;
          this.warpCd = 2;
          this.events.push({ type: 'warp', from, to });
          return;
        }
      }
    }
  }

  // ---- giving and taking -------------------------------------------------------------------------------------------

  /** Room for `item` at a machine. */
  _room(m, item) {
    if (!(item in m.in)) return 0;
    return Math.max(8, m.in[item] * 4) - m.have[item];
  }

  /** How many of `item` are worth carrying now. */
  _space(item, a) {
    const n = this._takers(item, a).reduce((s, t) => s + t.n, 0);
    // guests at tables order suddenly: a few plates may be carried ahead of time
    return this.level.service && PRICES[item] ? Math.max(n, 4) : n;
  }

  /** One item moves for a carrier (the chef or a helper) where it stands; true if something happened. */
  _act(a, cap, who) {
    const chef = who === 'chef';
    const key = chef ? 'kind' : 'carry';
    const k = a[key];
    const emit = (e) => this.events.push({ who, x: a.x, z: a.z, ...e });
    const gave = (type, to, extra) => {
      a.stack--;
      emit({ type, item: k, to, ...extra });
      if (!a.stack) a[key] = null;
      return true;
    };
    // give what is carried
    if (k && a.stack > 0) {
      const chute = this.level.chute;
      if (chute && chute.item === k && this.has(chute.needs)) {
        const pos = this.chutePos;
        if (dist(a, pos) < ZONE_R && this.chuteRoll.length < 24) {
          this.chuteRoll.push({ t: 1.1, item: k });
          return gave('chute', pos);
        }
      }
      for (const m of this.machines) {
        if (this.isOpen(m) && this._room(m, k) > 0 && dist(a, m.input) < ZONE_R) {
          m.have[k]++;
          return gave('drop', m.input, { machine: m.id });
        }
      }
      if (PRICES[k]) {
        for (const t of this.tables) {
          const c = t.cust;
          if (c && c.state === 'sit' && c.item === k && c.got < c.want && dist(a, t) < ZONE_R + 0.5) {
            c.got++;
            return gave('toTable', t);
          }
        }
        const cart = this.cart;
        if (cart && cart.state === 'wait' && (cart.want[k] ?? 0) > (cart.have[k] ?? 0) && dist(a, CART_ZONE) < CART_ZONE.r) {
          cart.have[k] = (cart.have[k] ?? 0) + 1;
          return gave('toCart', CART_ZONE);
        }
        if (!this.level.service && this.counterTotal < COUNTER_CAP && (this.stock[k] ?? 0) < ITEM_CAP && dist(a, COUNTER_ZONE) < COUNTER_ZONE.r) {
          this.stock[k] = (this.stock[k] ?? 0) + 1;
          return gave('serve', COUNTER_ZONE);
        }
      }
      const boost = this.level.boost;
      if (boost && boost.item === k && dist(a, boost) < ZONE_R) {
        this.boostT = boost.secs;
        return gave('water', boost);
      }
      if (chef && a.still > 0.7 && dist(a, BIN) < BIN.r) return gave('bin', BIN);
    }
    // take something
    if (a.stack < cap) {
      const wants = (item) => (!a[key] || a[key] === item) && (chef || a.items.includes(item));
      // only things that have somewhere to go are picked up, so hands never fill with the useless
      const useful = (item) => wants(item) && (a.stack < this._space(item, a));
      const plot = this.plots.find((pl) => pl.ripe && this.isOpen(pl) && dist(pl, a) < 0.95 && useful(pl.item));
      if (plot) {
        plot.ripe = false;
        plot.t = plot.regrow;
        a[key] = plot.item;
        a.stack++;
        emit({ type: 'pick', item: plot.item, plot: this.plots.indexOf(plot), n: a.stack, from: plot });
        if (a.stack === cap && chef) emit({ type: 'full' });
        return true;
      }
      for (const m of this.machines) {
        if (this.isOpen(m) && m.ready > 0 && dist(a, m.shelf) < ZONE_R && useful(m.out)) {
          m.ready--;
          a[key] = m.out;
          a.stack++;
          emit({ type: 'take', item: m.out, machine: m.id, n: a.stack, from: m.shelf });
          return true;
        }
      }
    }
    return false;
  }

  _chef(dt) {
    const p = this.p;
    p.tick -= dt;
    if (p.tick > 0) return;
    const moved = this._act(p, this.capacity, 'chef');
    const paid = this._money(p);
    if (moved || paid) p.tick = TICK;
  }

  _money(a) {
    if (this.cash > 0 && dist(a, CASH_ZONE) < CASH_ZONE.r + 0.2) {
      const n = Math.min(this.cash, Math.max(1, Math.ceil(this.cash / 6)));
      this.cash -= n;
      this.save.coins += n;
      this.events.push({ type: 'collect', n, left: this.cash });
      return true;
    }
    for (const pad of this.pads) {
      if (dist(a, pad) < 1.0 && this.save.coins > 0) {
        const paid = this.save.paid[pad.id] ?? 0;
        const n = Math.min(this.save.coins, pad.cost - paid, Math.max(1, Math.ceil(pad.cost / 18)));
        this.save.coins -= n;
        this.save.paid[pad.id] = paid + n;
        this.events.push({ type: 'pay', pad: pad.id, n, paid: paid + n, cost: pad.cost });
        if (paid + n >= pad.cost) {
          delete this.save.paid[pad.id];
          this.save.unlocked.push(pad.id);
          this._syncHelpers();
          this.events.push({ type: 'unlock', pad: pad.id });
        }
        return true;
      }
    }
    return false;
  }

  // ---- the world -----------------------------------------------------------------------------------------------

  _grow(dt) {
    const f = this.growFactor;
    const boost = this.level.boost;
    for (let i = 0; i < this.plots.length; i++) {
      const pl = this.plots[i];
      if (pl.ripe) continue;
      const fast = boost && this.boostT > 0 && pl.item === boost.for ? 1 / boost.factor : 1;
      pl.t -= (dt * fast) / f;
      if (pl.t <= 0) { pl.ripe = true; this.events.push({ type: 'ripe', plot: i }); }
    }
  }

  _cook(dt) {
    for (const m of this.machines) {
      if (!this.isOpen(m)) continue;
      if (!m.cooking) {
        if (m.ready + m.n <= OUT_CAP && Object.entries(m.in).every(([k, q]) => m.have[k] >= q)) {
          for (const [k, q] of Object.entries(m.in)) m.have[k] -= q;
          m.cooking = true;
          m.t = 0;
        }
        continue;
      }
      m.t += dt;
      if (m.t >= m.time) {
        m.cooking = false;
        m.ready += m.n;
        this.save.pies += m.n;
        this.events.push({ type: 'baked', machine: m.id, item: m.out });
      }
    }
  }

  get chutePos() { return this.layout.pads.find((p) => p.id === this.level.chute?.needs) ?? null; }

  _chuteStep(dt) {
    for (const c of this.chuteRoll) c.t -= dt;
    while (this.chuteRoll.length && this.chuteRoll[0].t <= 0) {
      const item = this.chuteRoll[0].item;
      const target = this.openMachines().filter((m) => this._room(m, item) > 0).sort((a, b) => a.have[item] - b.have[item])[0];
      if (!target) { this.chuteRoll[0].t = 0.3; break; }
      this.chuteRoll.shift();
      target.have[item]++;
      this.events.push({ type: 'chuteIn', machine: target.id });
    }
  }

  _belts(dt) {
    for (const b of this.beltRoll) b.t += dt;
    while (this.beltRoll.length && this.beltRoll[0].t >= 1.4) {
      const b = this.beltRoll.shift();
      if (b.to === 'counter') this.stock[b.item] = (this.stock[b.item] ?? 0) + 1;
      else this.machines.find((x) => x.id === b.to).have[b.item]++;
    }
    this.beltT -= dt;
    if (this.beltT > 0) return;
    this.beltT = 0.9;
    for (const belt of this.level.belts ?? []) {
      if (!this.isOpen(belt)) continue;
      const m = this.machines.find((x) => x.id === belt.from);
      if (!this.isOpen(m) || m.ready < 1) continue;
      const item = m.out;
      const riding = (to) => this.beltRoll.filter((r) => r.to === to && r.item === item).length;
      let to = null;
      if (belt.to === 'counter') {
        const all = this.beltRoll.filter((r) => r.to === 'counter').length;
        // the belt leaves some of the table for the chef's van orders
        if (this.counterTotal + all < COUNTER_CAP && (this.stock[item] ?? 0) + riding('counter') < 5) to = 'counter';
      } else {
        const t = this.machines.filter((x) => belt.to.includes(x.id) && this.isOpen(x) && this._room(x, item) - riding(x.id) > 0)
          .sort((a, b) => a.have[item] + riding(a.id) - b.have[item] - riding(b.id))[0];
        to = t?.id ?? null;
      }
      if (!to) continue;
      m.ready--;
      this.beltRoll.push({ item, from: m.id, to, t: 0 });
    }
  }

  // ---- guests ----------------------------------------------------------------------------------------------------

  _newCustomer() {
    const kinds = this.level.customers;
    const goods = this.products();
    const item = goods[Math.floor(this.rand() * goods.length)];
    const big = this.save.unlocked.length >= 4 ? 3 : 2;
    return { id: this.nextId++, kind: kinds[Math.floor(this.rand() * kinds.length)], x: SPAWN.x, z: SPAWN.z, heading: 0, moving: 0, state: 'come', item, want: 1 + Math.floor(this.rand() * big), got: 0, tick: 0, happy: 0, wait: 0, table: null };
  }

  _pay(c) {
    let coins = c.want * PRICES[c.item] + this.tip;
    const vip = (this.save.served + 1) % VIP_EVERY === 0;
    if (vip) coins += VIP_TIP;
    this.cash += coins;
    this.save.served++;
    this.save.total++;
    c.state = 'leave';
    c.happy = 1.5;
    this.events.push({ type: 'sold', id: c.id, coins, kind: c.kind, vip, item: c.item });
  }

  _customers(dt) {
    this.spawnT -= dt;
    const every = 2.6;
    const waiting = this.customers.filter((c) => c.state !== 'leave');
    const service = this.level.service;
    if (this.spawnT <= 0) {
      const table = service ? this.tables.find((t) => this.isOpen(t) && !t.cust) : null;
      if (service ? !!table : waiting.length < QUEUE.length) {
        this.spawnT = every * (0.8 + this.rand() * 0.4);
        const c = this._newCustomer();
        if (table) { table.cust = c; c.table = table; c.want = 1 + Math.floor(this.rand() * 2); c.x = table.x < 0 ? -13.5 : 13.5; c.z = table.z; }
        this.customers.push(c);
        this.events.push({ type: 'arrive' });
      }
    }
    if (service) {
      for (const c of this.customers) {
        if (c.state === 'come') {
          if (this._walkCustomer(c, { x: c.table.x, z: c.table.z - 0.85 }, dt)) { c.state = 'sit'; c.heading = 0; }
        } else if (c.state === 'sit' && c.got >= c.want) {
          c.state = 'eat';
          c.wait = 2.5;
        } else if (c.state === 'eat') {
          c.wait -= dt;
          if (c.wait <= 0) { c.table.cust = null; this._pay(c); }
        }
      }
    } else {
      const line = this.customers.filter((c) => c.state !== 'leave');
      line.forEach((c, i) => {
        const [qx, qz] = QUEUE[i];
        const there = this._walkCustomer(c, { x: qx, z: qz }, dt);
        if (i === 0 && there) {
          c.state = 'front';
          c.tick -= dt;
          if ((this.stock[c.item] ?? 0) > 0) {
            if (c.tick <= 0 && c.got < c.want) {
              this.stock[c.item]--;
              c.got++;
              c.tick = 0.32;
              this.events.push({ type: 'buy', id: c.id, item: c.item });
            }
          } else {
            // gentle: after a while they are happy to take something else that is on the counter
            c.wait += dt;
            const other = Object.keys(this.stock).find((k) => this.stock[k] > 0);
            if (c.wait > 12 && other) { c.item = other; c.got = 0; c.wait = 0; }
          }
          if (c.got >= c.want) this._pay(c);
        } else if (c.state === 'come' && there) c.state = 'wait';
      });
    }
    for (const c of this.customers) {
      if (c.state !== 'leave') continue;
      c.happy = Math.max(0, c.happy - dt);
      const out = service ? { x: c.table.x < 0 ? -14 : 14, z: c.table.z } : LEAVE;
      if (this._walkCustomer(c, out, dt)) c.gone = true;
    }
    this.customers = this.customers.filter((c) => !c.gone);
  }

  _walkCustomer(c, t, dt) {
    const dx = t.x - c.x;
    const dz = t.z - c.z;
    const l = Math.hypot(dx, dz);
    if (l < 0.08) { c.moving = 0; return true; }
    const s = Math.min(l, 3.6 * dt);
    c.x += (dx / l) * s;
    c.z += (dz / l) * s;
    c.heading = Math.atan2(dx, dz);
    c.moving = 1;
    return false;
  }

  _cartStep(dt) {
    const cart = this.cart;
    if (!cart || !this.has(this.level.cart.needs)) return;
    if (cart.state === 'away') {
      cart.t -= dt;
      if (cart.t > 0) return;
      const goods = this.level.cart.items.filter((k) => this.products().includes(k));
      if (!goods.length) { cart.t = 3; return; }
      const a = goods[cart.trips % goods.length];
      cart.want = { [a]: goods.length > 1 ? 4 : 6 };
      if (goods.length > 1) cart.want[goods[(cart.trips + 1) % goods.length]] = 2;
      cart.have = {};
      cart.state = 'wait';
      this.events.push({ type: 'cartCome' });
      return;
    }
    if (Object.entries(cart.want).every(([k, n]) => (cart.have[k] ?? 0) >= n)) {
      const coins = Object.entries(cart.want).reduce((a, [k, n]) => a + n * PRICES[k], 0) + 10;
      this.cash += coins;
      this.save.served += 3;
      this.save.total += 3;
      cart.state = 'away';
      cart.t = 12;
      cart.trips++;
      this.events.push({ type: 'cartGo', coins });
    }
  }

  // ---- helpers ------------------------------------------------------------------------------------------------------

  /** Where `item` can be taken from, nearest first. */
  _givers(item, from) {
    const out = [];
    for (const pl of this.plots) if (pl.item === item && pl.ripe && this.isOpen(pl)) out.push(pl);
    for (const m of this.machines) if (this.isOpen(m) && m.out === item && m.ready > 0) out.push(m.shelf);
    return out.sort((a, b) => dist(a, from) - dist(b, from));
  }

  /** Where `item` is needed, the most useful first, with how many fit. */
  _takers(item, from) {
    const out = [];
    for (const t of this.tables) {
      const c = t.cust;
      if (c && c.state === 'sit' && c.item === item && c.got < c.want) out.push({ at: t, n: c.want - c.got, w: 0 });
    }
    const cart = this.cart;
    if (cart && cart.state === 'wait' && (cart.want[item] ?? 0) > (cart.have[item] ?? 0)) out.push({ at: CART_ZONE, n: cart.want[item] - (cart.have[item] ?? 0), w: 1 });
    if (PRICES[item] && !this.level.service) {
      const n = Math.min(COUNTER_CAP - this.counterTotal, ITEM_CAP - (this.stock[item] ?? 0));
      if (n > 0) out.push({ at: COUNTER_ZONE, n, w: 2 });
    }
    const boost = this.level.boost;
    if (boost && boost.item === item && this.boostT < 4) out.push({ at: boost, n: 2, w: 2 });
    const chute = this.level.chute;
    const slide = chute && chute.item === item && this.has(chute.needs) ? this.chutePos : null;
    for (const m of this.openMachines()) {
      const room = this._room(m, item);
      if (room > 0) out.push({ at: slide && dist(from, slide) < dist(from, m.input) ? slide : m.input, n: room, w: 3 + m.have[item] / m.in[item] });
    }
    return out.sort((a, b) => a.w - b.w || dist(a.at, from) - dist(b.at, from));
  }

  _helper(h, dt) {
    h.think -= dt;
    if (!h.target || h.think <= 0) {
      h.think = 0.5;
      let target = null;
      if (h.stack > 0) {
        const t = this._takers(h.carry, h)[0];
        const more = h.stack < 5 ? this._givers(h.carry, h)[0] : null;
        target = more && dist(h, more) < 2 ? more : t?.at ?? h.home;
        // nowhere to put it: put it back after a while, so a helper never stays stuck holding things
        h.idle = t ? 0 : (h.idle ?? 0) + 0.5;
        if (h.idle > 4) { h.stack = 0; h.carry = null; h.idle = 0; }
      } else {
        for (const item of h.items) {
          if (!this._takers(item, h).length) continue;
          const g = this._givers(item, h)[0];
          if (g) { target = g; break; }
        }
        target ??= h.home;
      }
      h.target = { x: target.x, z: target.z };
    }
    if (dist(h, h.target) > 0.4) this._move(h, this.dirTo(h, h.target), dt, 3.4 * this._speedAt(h));
    else h.moving = 0;
    h.tick -= dt;
    if (h.tick <= 0 && this._act(h, 5, h.id)) { h.tick = TICK * 1.5; h.think = Math.min(h.think, 0.2); }
  }

  // ---- what to do next ----------------------------------------------------------------------------------------------

  /** {x, z, hint, item} for the chef right now, or null. */
  suggest() {
    const p = this.p;
    const go = (at, hint, item) => ({ x: at.x, z: at.z, hint, item });
    // money first: paying and collecting work with full hands too, and a walk there must not be called off half way
    const pad = this.pads.find((pd) => this.save.coins >= Math.min(20, pd.cost - (this.save.paid[pd.id] ?? 0)));
    if (pad) return go(pad, 'hPad');
    const need = this.pads[0] ? this.pads[0].cost - (this.save.paid[this.pads[0].id] ?? 0) - this.save.coins : 1e9;
    if (this.cash >= Math.min(25, Math.max(1, need))) return go(CASH_ZONE, 'hCash');
    if (p.stack > 0) {
      const k = p.kind;
      const takers = this._takers(k, p);
      if (!takers.length) {
        if (this.cash > 0) return go(CASH_ZONE, 'hCash');
        // plates wait in hand for the next guest; other things go back in the return basket
        return this.level.service && PRICES[k] ? null : go(BIN, 'hBin', k);
      }
      const wanted = takers.reduce((a, t) => a + t.n, 0);
      if (p.stack < Math.min(this.capacity, wanted) && !this._unload) {
        const more = this._givers(k, p)[0];
        if (more && dist(more, p) < 5) return go(more, 'hPick', k);
      }
      this._unload = true;
      const t = takers[0];
      const hint = t.at === COUNTER_ZONE ? 'hCounter' : t.at === CART_ZONE ? 'hCart' : t.at === this.level.boost ? 'hWater' : this.tables.includes(t.at) ? 'hTable' : 'hMachine';
      return go(t.at, hint, k);
    }
    this._unload = false;
    for (const item of this._demand()) {
      const task = this._task(item, 0);
      if (task) return go(task.at, task.hint, task.item);
    }
    if (this.cash > 0) return go(CASH_ZONE, 'hCash');
    const cooking = this.openMachines().find((m) => m.cooking);
    return cooking ? go(cooking.shelf, 'hShelf', cooking.out) : null;
  }

  /** Products (and flower water) in the order they are missing. */
  _demand() {
    const need = {};
    const add = (k, n) => { need[k] = (need[k] ?? 0) + n; };
    for (const t of this.tables) if (t.cust && t.cust.got < t.cust.want) add(t.cust.item, (t.cust.want - t.cust.got) * 10);
    const front = this.level.service ? null : this.customers.find((c) => c.state !== 'leave');
    if (front) add(front.item, 30 - (this.stock[front.item] ?? 0) * 8);
    if (this.cart?.state === 'wait') for (const [k, n] of Object.entries(this.cart.want)) add(k, (n - (this.cart.have[k] ?? 0)) * 4);
    for (const k of this.products()) add(k, this.level.service ? 1 : 8 - (this.stock[k] ?? 0));
    const out = Object.keys(need).filter((k) => need[k] > 0).sort((a, b) => need[b] - need[a]);
    const boost = this.level.boost;
    if (boost && this.boostT < 2 && this.plots.filter((pl) => pl.item === boost.for && this.isOpen(pl) && !pl.ripe).length >= 3) out.unshift(boost.item);
    return out;
  }

  _task(item, depth) {
    const shelf = this.openMachines().filter((m) => m.out === item && m.ready > 0).sort((a, b) => b.ready - a.ready)[0];
    if (shelf && this._takers(item, this.p).length) return { at: shelf.shelf, hint: 'hShelf', item };
    const plot = this._givers(item, this.p)[0];
    const makers = this.openMachines().filter((m) => m.out === item);
    if (!makers.length) return plot && this._takers(item, this.p).length ? { at: plot, hint: 'hPick', item } : null;
    if (depth > 2) return null;
    // feed the maker that is shortest of something
    const lacks = [];
    for (const m of makers) {
      for (const [k, q] of Object.entries(m.in)) {
        const coming = this.beltRoll.filter((r) => r.to === m.id && r.item === k).length + (this.level.chute?.item === k ? this.chuteRoll.length : 0);
        const level = (m.have[k] + coming) / q;
        if (level < 4) lacks.push({ k, level });
      }
    }
    lacks.sort((a, b) => a.level - b.level);
    for (const { k, level } of lacks) {
      // enough for now and another ingredient is still short: fetch that one first
      if (level >= 1 && lacks[0].level < 1) continue;
      const t = this._task(k, depth + 1);
      if (t) return t;
    }
    return null;
  }
}
