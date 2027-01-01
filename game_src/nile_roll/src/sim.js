// «كورة على النيل» (Nile Roll): the rules (pure, no browser). A ball rolls along a high winding road; the child drags to steer and to speed up
// or slow down. Curves push it outward, open edges can be rolled off, gaps are jumped from a ramp, swinging and sliding things bounce it back.
// Falling only returns the ball to the last checkpoint: there is no game over and no clock. Coordinates are along the road:
// s = distance, x = sideways (right is +), y = height above the road.

export const R = 0.6; // ball radius
export const LEVELS = 12;
const G = 24;

export function rng(seed) {
  let a = (seed >>> 0) || 1;
  return () => { a ^= a << 13; a >>>= 0; a ^= a >>> 17; a ^= a << 5; a >>>= 0; return a / 4294967296; };
}
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

/** Level n as a list of road pieces plus obstacles, coins and checkpoints. [easy] = ages up to 4: a kerb everywhere, slower. */
export function buildLevel(n, easy = false) {
  const r = rng(9173 * n + 41);
  const segs = [];
  const obstacles = [];
  const coins = [];
  const checkpoints = [0];
  let len = 0;
  let height = 0;
  const open = !easy && n >= 2; // pieces without a kerb
  const add = (l, o = {}) => {
    const seg = { s: len, len: l, curve: 0, slope: 0, w: 6.4, kind: 'road', walls: true, ...o };
    segs.push(seg); len += l; height += seg.slope * l;
    return seg;
  };
  const coinRow = (seg, count, x = 0, y = 0) => {
    for (let i = 0; i < count; i++) coins.push({ s: seg.s + (seg.len * (i + 1)) / (count + 1), x, y });
  };
  const slope = () => (height > 9 ? -0.1 : height < -2 ? 0.1 : (r() - 0.5) * 0.14);

  const pieces = ['curve', 'straight'];
  if (n >= 2) pieces.push('narrow', 'posts');
  if (n >= 3) pieces.push('gap', 'boost');
  if (n >= 4) pieces.push('block', 'barrel');
  if (n >= 5) pieces.push('rail', 'slide');
  if (n >= 6) pieces.push('hammer');
  if (n >= 8) pieces.push('ice');
  // each level introduces one new thing early and twice
  const fresh = { 2: 'posts', 3: 'gap', 4: 'block', 5: 'slide', 6: 'hammer', 7: 'barrel', 8: 'ice' }[n];

  coinRow(add(22), 3);
  const count = 9 + n;
  let last = '';
  for (let k = 0; k < count; k++) {
    let p = fresh && (k === 1 || k === 5) ? fresh : pieces[Math.floor(r() * pieces.length)];
    if (p === last && p !== 'curve') p = 'curve';
    last = p;
    const side = r() < 0.5 ? -1 : 1;
    if (p === 'curve') {
      const seg = add(20 + r() * 14, { curve: side * (0.022 + r() * 0.012 + n * 0.0008), slope: slope(), walls: !(open && r() < 0.25) });
      coinRow(seg, 3, side * 1.2);
    } else if (p === 'straight') {
      coinRow(add(14 + r() * 8, { slope: slope() }), 3, (r() - 0.5) * 3);
    } else if (p === 'narrow') {
      coinRow(add(16, { w: easy ? 4 : Math.max(2.4, 3.6 - n * 0.1), walls: !open, slope: slope() * 0.5 }), 3);
    } else if (p === 'rail') {
      coinRow(add(18, { w: 2.2, kind: 'rail', walls: true }), 4);
    } else if (p === 'posts') {
      const seg = add(24, { slope: slope() * 0.4 });
      for (let i = 0; i < 3; i++) {
        const x = (i % 2 ? 1 : -1) * side * 1.5;
        obstacles.push({ type: 'post', s: seg.s + 5 + i * 7, x, r: 0.75, amp: 0, per: 1, ph: 0 });
        coins.push({ s: seg.s + 5 + i * 7, x: -x, y: 0 });
      }
    } else if (p === 'slide') {
      // a water slide: down and round, faster, with a high rim
      coinRow(add(28, { kind: 'slide', walls: true, curve: side * 0.024, slope: -0.12 }), 5);
      add(8, { slope: 0 });
    } else if (p === 'barrel') {
      // barrels roll down one half of the road towards the ball; the other half is free
      const seg = add(30, { slope: slope() * 0.4 });
      obstacles.push({ type: 'barrel', s: seg.s + 17, x: side * 1.6, r: 0.8, amp: 0, per: 3.2, ph: r() * 3, span: 18 });
      coinRow(seg, 4, -side * 1.6);
    } else if (p === 'block' || p === 'hammer') {
      const seg = add(22, { walls: true });
      obstacles.push({ type: p, s: seg.s + 12, x: 0, r: p === 'hammer' ? 0.95 : 1, amp: 2.2, per: Math.max(2.4, 4.4 - n * 0.12), ph: r() * 4 });
      coinRow(seg, 2, side * 1.8);
    } else if (p === 'gap') {
      add(9, { kind: 'ramp', walls: true });
      const gap = easy ? 4 : 4 + Math.min(3, n * 0.25);
      const g = add(gap, { kind: 'gap', walls: false });
      for (let i = 0; i < 3; i++) coins.push({ s: g.s + (gap * (i + 0.5)) / 3, x: 0, y: i === 1 ? 2.4 : 1.8 });
      add(12, { walls: true });
    } else if (p === 'boost') {
      add(8, { kind: 'boost' });
      coinRow(add(18), 4);
    } else if (p === 'ice') {
      coinRow(add(20, { kind: 'ice', walls: true, curve: side * 0.018 }), 3);
    }
    if (k % 4 === 3) { const c = add(10); checkpoints.push(c.s + 4); }
    else add(5);
  }
  const end = add(18);
  // number gates (our own idea): steer through +1, +2 or +3 and that many little marbles join and roll behind you
  const roomy = segs.filter((g, i) => i > 1 && g.kind === 'road' && g.walls && g.w >= 5 && g.len >= 14 && !obstacles.some((o) => o.s > g.s - 4 && o.s < g.s + g.len + 4));
  const gates = [];
  for (let k = 0; k < 4 && k < roomy.length; k++) {
    const g = roomy[Math.floor(((k + 0.5) * roomy.length) / Math.min(4, roomy.length))];
    const a = 1 + Math.floor(r() * 3), b = (a % 3) + 1;
    gates.push({ s: g.s + g.len * 0.6, left: a, right: b });
  }

  return { n, easy, segs, obstacles, coins, gates, checkpoints, finish: end.s + 8, length: len, base: (easy ? 9 : 10.5) + Math.min(3, n * 0.25) };
}

export class Game {
  constructor(n, easy = false) {
    this.n = n;
    this.level = buildLevel(n, easy);
    this.easy = easy;
    this.s = 2; this.x = 0; this.y = 0;
    this.vs = 0; this.vx = 0; this.vy = 0;
    this.air = false; this.falling = false;
    this.t = 0; this.falls = 0; this.hitT = 0; this.boostT = 0;
    this.cp = 0;
    this.got = new Set();
    this.friends = 0;
    this.passed = new Set();
    this.state = 'play'; // 'play' | 'won'
    this._seg = 0;
  }

  segAt(s) {
    const S = this.level.segs;
    let i = this._seg;
    while (i > 0 && s < S[i].s) i--;
    while (i < S.length - 1 && s >= S[i].s + S[i].len) i++;
    this._seg = i;
    return S[i];
  }

  /** Where a moving obstacle is at time t. */
  obX(o, t = this.t) { return o.amp ? o.x + o.amp * Math.sin(((t + o.ph) / o.per) * Math.PI * 2) : o.x; }

  /** How far along the road an obstacle is at time t: barrels roll towards the start, then come again. */
  obS(o, t = this.t) { return o.span ? o.s + o.span * (0.5 - (((t + o.ph) / o.per) % 1)) : o.s; }

  get coins() { return this.got.size; }
  get progress() { return clamp(this.s / this.level.finish, 0, 1); }
  get stars() {
    const rich = this.got.size >= this.level.coins.length * 0.6;
    if (this.falls === 0 && rich) return 3;
    return this.falls <= 3 ? 2 : 1;
  }

  /** input = { steer: -1..1, drive: -1..1 }. Returns events. */
  step(dt, input = {}) {
    const ev = [];
    if (this.state !== 'play') return ev;
    const n = Math.max(1, Math.ceil(dt / (1 / 90)));
    for (let i = 0; i < n && this.state === 'play'; i++) this._sub(dt / n, input, ev);
    return ev;
  }

  _sub(dt, input, ev) {
    const L = this.level;
    this.t += dt;
    this.hitT = Math.max(0, this.hitT - dt);
    this.boostT = Math.max(0, this.boostT - dt);
    if (this.falling) {
      this.vy -= G * dt; this.y += this.vy * dt; this.s += this.vs * 0.4 * dt; this.x += this.vx * 0.5 * dt;
      if (this.y < -9) this._respawn(ev);
      return;
    }
    const steer = clamp(input.steer || 0, -1, 1);
    const drive = clamp(input.drive || 0, -1, 1);
    const seg = this.segAt(this.s);
    // forward: the ball rolls by itself; push up to hurry, pull down to creep
    let want = L.base * (1 + (drive > 0 ? drive * 0.45 : drive * 0.65)) - seg.slope * 14;
    if (this.boostT > 0) want += 8;
    if (seg.kind === 'slide') want += 4;
    this.vs += (want - this.vs) * Math.min(1, dt * (this.vs < 0 ? 3.5 : 1.8));
    // sideways: the finger asks for a speed, the curve pushes outward, ice answers late
    const drift = -seg.curve * this.vs * this.vs * 0.5;
    const grip = this.air ? 2.5 : seg.kind === 'ice' ? 2.2 : 11;
    this.vx += (steer * 9 + drift - this.vx) * Math.min(1, dt * grip);
    if (this.air) this.vs = this.airV; // braking in the air must not drop the ball into the hole
    this.s = Math.max(0, this.s + this.vs * dt);
    this.x += this.vx * dt;

    const now = this.segAt(this.s);
    if (now.kind === 'gap' && !this.air) {
      // leave the ramp: fast enough to clear the hole, always
      this.vs = Math.max(this.vs, L.base);
      this.vy = (G * ((now.s + now.len - this.s + 2.5) / this.vs)) / 2;
      this.air = true;
      this.airV = this.vs;
      ev.push({ type: 'jump' });
    }
    if (now.kind === 'boost' && !this.air && this.boostT <= 0) { this.boostT = 1.4; this.vs += 7; ev.push({ type: 'boost' }); }
    if (this.air) {
      this.vy -= G * dt; this.y += this.vy * dt;
      if (this.y <= 0 && this.vy < 0) {
        if (now.kind !== 'gap' && Math.abs(this.x) <= now.w / 2 + 0.3) { this.y = 0; this.vy = 0; this.air = false; ev.push({ type: 'land' }); }
        else if (this.y < -0.4) this.falling = true;
      }
    } else if (now.kind === 'rail') {
      // the two rails hold the ball between them
      const lim = 0.25;
      if (Math.abs(this.x) > lim) { this.x = clamp(this.x, -lim, lim); this.vx *= 0.2; }
    }
    if (!this.falling && now.kind !== 'gap' && now.kind !== 'rail') {
      const half = now.w / 2;
      if (now.walls) {
        const lim = half - R * 0.8;
        if (Math.abs(this.x) > lim) {
          const hard = Math.abs(this.vx) > 4;
          // ease back inside: entering a walled piece from wide of it must not snap the ball to the middle
          this.x = Math.abs(this.x) - lim > 0.5 ? this.x - Math.sign(this.x) * 14 * dt : clamp(this.x, -lim, lim); this.vx *= -0.35;
          if (hard && this.hitT <= 0) { this.hitT = 0.25; ev.push({ type: 'tap' }); }
        }
      } else if (!this.air && Math.abs(this.x) > half + 0.15) { this.falling = true; this.vy = 0; }
    }
    if (this.falling) { ev.push({ type: 'fall' }); return; }
    // obstacles
    for (const o of L.obstacles) {
      const os = this.obS(o);
      if (Math.abs(os - this.s) > 2 || this.y > 1.6) continue;
      const ox = this.obX(o);
      const dx = this.x - ox;
      const ds = this.s - os;
      if (Math.hypot(dx, ds) < R + o.r - 0.15) {
        this.vs = -5.5;
        this.vx = (dx >= 0 ? 1 : -1) * 6;
        this.s = os + (ds >= 0 ? 1 : -1) * (R + o.r);
        if (this.hitT <= 0) ev.push({ type: 'bump' });
        this.hitT = 0.5;
      }
    }
    // number gates: the side you roll through says how many marbles join
    (L.gates || []).forEach((gt, i) => {
      if (this.passed.has(i) || this.s < gt.s) return;
      this.passed.add(i);
      const add = this.x < 0 ? gt.left : gt.right;
      this.friends += add; ev.push({ type: 'friends', add, total: this.friends });
    });
    // coins
    L.coins.forEach((c, i) => {
      if (this.got.has(i) || Math.abs(c.s - this.s) > 1.1 || Math.abs(c.x - this.x) > 1.25 || Math.abs(c.y - this.y) > 1.8) return;
      this.got.add(i); ev.push({ type: 'coin', i });
    });
    // checkpoints and the end
    while (this.cp + 1 < L.checkpoints.length && this.s >= L.checkpoints[this.cp + 1]) { this.cp++; ev.push({ type: 'check', i: this.cp }); }
    if (this.s >= L.finish) { this.state = 'won'; ev.push({ type: 'won', stars: this.stars }); }
  }

  _respawn(ev) {
    this.falls++;
    this.falling = false; this.air = false;
    this.s = Math.max(2, this.level.checkpoints[this.cp]);
    this.x = 0; this.y = 0; this.vx = 0; this.vy = 0; this.vs = 2;
    this._seg = 0;
    ev.push({ type: 'respawn' });
  }
}

export function normalizeSave(s) {
  const o = s && typeof s === 'object' ? s : {};
  const stars = {};
  for (let n = 1; n <= LEVELS; n++) { const v = o.stars && Number(o.stars[n]); if (v >= 1 && v <= 3) stars[n] = Math.floor(v); }
  const int = (v) => Math.max(0, Math.floor(Number(v)) || 0);
  const skins = Array.isArray(o.skins) ? o.skins.filter((k) => typeof k === 'string').slice(0, 20) : [];
  if (!skins.includes('amber')) skins.unshift('amber');
  return {
    unlocked: clamp(int(o.unlocked) || 1, 1, LEVELS), stars, coins: int(o.coins), skins,
    skin: skins.includes(o.skin) ? o.skin : 'amber', muted: !!o.muted,
  };
}
