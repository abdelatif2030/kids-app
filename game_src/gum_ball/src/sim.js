// «كرة العلكة العملاقة» — the rules with no drawing. A small pink ball of sticky gum rolls around a colourful city
// (drag anywhere to roll). Everything small enough (not bigger than about 60% of the ball) sticks to it and the ball
// grows; anything bigger is a wall: the ball bounces off and a little bit falls off. Street clutter first, then
// street stuff (carts, bikes, umbrellas), cars, buses and finally buildings. Reach a gigantic size before time runs
// out — there is no losing: the stars say how big the ball got. Deterministic with a seed for the robot tests.

import { EXTRA, LEVELS, levelById, layOut } from './levels.js';
export { LEVELS, levelById };

/** What can be rolled up: size (m), group, label. */
export const THINGS = {
  candy: { s: 0.1, g: 0, ar: 'حلاوة', en: 'Candy' },
  apple: { s: 0.12, g: 0, ar: 'تفاحة', en: 'Apple' },
  duck: { s: 0.16, g: 0, ar: 'بطة لعبة', en: 'Rubber duck' },
  hotdog: { s: 0.22, g: 0, ar: 'هوت دوج', en: 'Hot Dog' },
  pretzel: { s: 0.22, g: 0, ar: 'بريتزل', en: 'Pretzel' },
  banana: { s: 0.22, g: 0, ar: 'موزة', en: 'Banana' },
  ball: { s: 0.24, g: 0, ar: 'كورة', en: 'Ball' },
  teddy: { s: 0.34, g: 0, ar: 'دبدوب', en: 'Teddy' },
  cone: { s: 0.4, g: 0, ar: 'قمع مرور', en: 'Cone' },
  hydrant: { s: 0.75, g: 1, ar: 'حنفية حريق', en: 'Hydrant' },
  bin: { s: 0.9, g: 1, ar: 'صندوق زبالة', en: 'Trash can' },
  plant: { s: 1.1, g: 1, ar: 'زرعة', en: 'Plant pot' },
  bike: { s: 1.7, g: 1, ar: 'عجلة', en: 'Bike' },
  cart: { s: 2.0, g: 1, ar: 'عربية أكل', en: 'Food cart' },
  umbrella: { s: 2.2, g: 1, ar: 'شمسية', en: 'Umbrella table' },
  car: { s: 4.2, g: 2, ar: 'عربية', en: 'Car' },
  taxi: { s: 4.4, g: 2, ar: 'تاكسي', en: 'Taxi' },
  police: { s: 4.6, g: 2, ar: 'عربية شرطة', en: 'Police Car' },
  tree: { s: 5.0, g: 2, ar: 'شجرة', en: 'Tree' },
  truck: { s: 6.5, g: 2, ar: 'عربية أكل كبيرة', en: 'Food Truck' },
  bus: { s: 11, g: 3, ar: 'أتوبيس', en: 'Bus' },
  firetruck: { s: 10, g: 3, ar: 'عربية مطافي', en: 'Fire truck' },
  shop: { s: 14, g: 4, ar: 'محل', en: 'Shop' },
  house: { s: 18, g: 4, ar: 'عمارة', en: 'Building' },
  office: { s: 24, g: 4, ar: 'برج', en: 'Tower' },
  tower: { s: 32, g: 4, ar: 'ناطحة سحاب', en: 'Skyscraper' },
};
Object.assign(THINGS, EXTRA);

/** Size goals and what can be rolled up next (the "BIGGER!" banner). */
export const GOALS = [
  { d: 1.3, next: 'street', ar: 'حاجات الشارع', en: 'street stuff' },
  { d: 3.2, next: 'carts', ar: 'العربيات الصغيرة والشماسي', en: 'carts and umbrellas' },
  { d: 6.6, next: 'cars', ar: 'العربيات', en: 'cars' },
  { d: 16, next: 'buses', ar: 'الأتوبيسات', en: 'buses' },
  { d: 22, next: 'buildings', ar: 'العمارات', en: 'buildings' },
  { d: 45, next: 'giant', ar: 'ناطحات السحاب', en: 'skyscrapers' },
  { d: 60, next: 'done', ar: 'كل المدينة', en: 'the whole city' },
];
export const STARS = [20, 40, 60]; // metres for one, two, three stars
export const PICK = 0.6; // a thing sticks when its size is at most this part of the ball
export const HALF = 230; // the city is from -HALF to HALF

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

/** The city: a pedestrian plaza in the middle (clutter, umbrellas, carts), streets with cars and buses around it,
 * and blocks of buildings. Returns a list of things { kind, x, z, s, r, a, h }. Same every time (seeded). */
export function buildCity(seed = 11) {
  const rand = rng(seed);
  const things = [];
  const add = (kind, x, z, a = rand() * 6.28) => {
    const T = THINGS[kind];
    const s = T.s * (0.9 + rand() * 0.2);
    things.push({ kind, x, z, s, r: Math.max(0.12, s * 0.5), a, id: things.length });
  };
  const BLOCK = 46;
  const ROAD = 14;
  const onRoad = (v) => { const m = ((v % BLOCK) + BLOCK) % BLOCK; return m < ROAD; };
  // the plaza: x -14..14, z -70..20
  for (let i = 0; i < 520; i++) {
    const x = (rand() * 2 - 1) * 13;
    const z = -68 + rand() * 86;
    const r = rand();
    add(r < 0.13 ? 'candy' : r < 0.24 ? 'apple' : r < 0.34 ? 'duck' : r < 0.48 ? 'hotdog' : r < 0.6 ? 'pretzel' : r < 0.7 ? 'banana' : r < 0.8 ? 'ball' : r < 0.9 ? 'teddy' : 'cone', x, z);
  }
  for (let i = 0; i < 60; i++) {
    const x = (rand() < 0.5 ? -1 : 1) * (6 + rand() * 7);
    const z = -66 + rand() * 82;
    const r = rand();
    add(r < 0.2 ? 'hydrant' : r < 0.4 ? 'bin' : r < 0.6 ? 'plant' : r < 0.75 ? 'bike' : r < 0.88 ? 'umbrella' : 'cart', x, z);
  }
  // around the city: clutter and street stuff on the pavements, cars and buses on the roads, buildings on blocks
  for (let i = 0; i < 900; i++) {
    const x = (rand() * 2 - 1) * (HALF - 6);
    const z = (rand() * 2 - 1) * (HALF - 6);
    if (Math.abs(x) < 16 && z > -72 && z < 22) continue;
    const r = rand();
    if (r < 0.45) add(['hotdog', 'teddy', 'cone', 'ball', 'banana', 'duck'][Math.floor(rand() * 6)], x, z);
    else if (r < 0.75) add(['hydrant', 'bin', 'plant', 'bike', 'umbrella', 'cart'][Math.floor(rand() * 6)], x, z);
  }
  // roads run along x = k*BLOCK and z = k*BLOCK (each ROAD wide); cars and buses stand in lanes
  for (let k = -5; k <= 5; k++) {
    const c = k * BLOCK + ROAD / 2;
    for (let v = -HALF + 10; v < HALF - 10; v += 9 + rand() * 12) {
      const lane = rand() < 0.5 ? -3 : 3;
      const r = rand();
      const kind = r < 0.36 ? 'car' : r < 0.6 ? 'taxi' : r < 0.72 ? 'police' : r < 0.84 ? 'truck' : r < 0.94 ? 'bus' : 'firetruck';
      if (Math.abs(c) < 18 && v > -75 && v < 25) continue;
      if (rand() < 0.5) add(kind, c + lane, v, lane > 0 ? Math.PI : 0);
      else if (!(Math.abs(v) < 18 && c > -75 && c < 25)) add(kind, v, c + lane, lane > 0 ? -Math.PI / 2 : Math.PI / 2);
    }
  }
  for (let bx = -5; bx <= 4; bx++) {
    for (let bz = -5; bz <= 4; bz++) {
      const x0 = bx * BLOCK + ROAD;
      const z0 = bz * BLOCK + ROAD;
      const cx = x0 + (BLOCK - ROAD) / 2;
      const cz = z0 + (BLOCK - ROAD) / 2;
      if (Math.abs(cx) < 30 && cz > -90 && cz < 40) continue; // the plaza area
      const d = Math.hypot(cx, cz);
      // small shops near the middle, towers further out; a park with trees sometimes
      if (rand() < 0.15) { for (let i = 0; i < 6; i++) add('tree', cx + (rand() - 0.5) * 24, cz + (rand() - 0.5) * 24); continue; }
      const kind = d < 90 ? (rand() < 0.6 ? 'shop' : 'house') : d < 150 ? (rand() < 0.5 ? 'house' : 'office') : rand() < 0.5 ? 'office' : 'tower';
      if (kind === 'shop') { add('shop', cx - 7, cz - 7, 0); add('shop', cx + 7, cz + 7, 0); add('tree', cx + 8, cz - 8); } else add(kind, cx, cz, 0);
    }
  }
  // trails of sweets that lead the eye from the start, and little heaps to plough through
  const sweets = ['candy', 'apple', 'duck', 'candy'];
  for (let i = 0; i < 26; i++) add(sweets[(i >> 2) % 4], Math.sin(i * 0.55) * 2.6, 9 - i * 1.15);
  for (const [hx, hz] of [[-8, 2], [8, -8], [-7, -24], [9, -36], [-9, -50], [6, -60]]) {
    const k = sweets[(hz & 1) + (hx > 0 ? 1 : 0)];
    for (let i = 0; i < 12; i++) add(k, hx + Math.cos(i * 2.4) * Math.sqrt(i) * 0.6, hz + Math.sin(i * 2.4) * Math.sqrt(i) * 0.6);
  }
  return finish(things);
}

function finish(things) {
  for (const t of things) {
    // the huge ones keep their footprint as the wall (a bit smaller than their size)
    const g = THINGS[t.kind].g;
    if (g === 4) t.r = t.s * 0.48;
    t.h = g === 4 ? t.s * (TALL[t.kind] ?? 0.8) : t.s;
  }
  return things;
}
const TALL = { tower: 2.6, office: 1.9, house: 1.3, toycastle: 1.1, sweetcastle: 1.2, pigeons: 1.7, lighthouse: 2.0, hotel: 1.4 };

/** The things of one world. */
export function buildLevel(id, seed = 11) {
  const level = levelById(id);
  if (level.layout === 'city') return buildCity(seed);
  const rand = rng(seed + level.id.length * 97);
  const things = [];
  layOut(level, (kind, x, z, a = rand() * 6.28) => {
    const T = THINGS[kind];
    const s = T.s * (0.9 + rand() * 0.2);
    things.push({ kind, x, z, s, r: Math.max(0.12, s * 0.5), a, id: things.length });
  }, rand);
  return finish(things);
}

export class Roll {
  /** opts: { level, easy, seed, time, things, rivals } */
  constructor(opts = {}) {
    this.easy = !!opts.easy;
    this.level = levelById(opts.level ?? 'city');
    this.half = this.level.half;
    this.goals = this.level.goals.map(([d, ar, en]) => ({ d, ar, en }));
    this.things = opts.things || buildLevel(this.level.id, opts.city ?? 11);
    for (const t of this.things) t.taken = false;
    this.d = 0.5;
    this.ball = { x: 0, z: 12, vx: 0, vz: 0 };
    this.time = opts.time ?? this.level.time + (this.easy ? 30 : 0);
    this.rand = rng((opts.seed ?? 1) * 7919 + 13);
    this.combo = 0;
    this.comboT = 0;
    this.bestCombo = 0;
    this.mission = { n: 0, of: this.level.mission.n, done: false };
    this.magnetT = 0;
    this.turboT = 0;
    this.pickups = [];
    this.pickT = 7;
    this.pickN = 0;
    this.rivals = [];
    const rivals = opts.rivals ?? this.level.rivals;
    for (let i = 0; i < rivals; i++) this.rivals.push({ i, x: i % 2 ? -16 : 16, z: -8 - i * 9, vx: 0, vz: 0, d: 0.55, think: 0, target: null, out: 0 });
    this.left = this.time;
    this.state = 'count'; // count -> roll -> done
    this.countT = 3;
    this.goal = 0;
    this.move = { x: 0, z: 0 };
    this.events = [];
    this.collected = 0;
    this.byGroup = [0, 0, 0, 0, 0];
    this.bumpT = 0;
    // a coarse grid so collisions only look at nearby things
    this.cell = 12;
    this.grid = new Map();
    for (const t of this.things) {
      const k = this._key(Math.floor(t.x / this.cell), Math.floor(t.z / this.cell));
      if (!this.grid.has(k)) this.grid.set(k, []);
      this.grid.get(k).push(t);
    }
  }

  _key(i, j) { return i * 10007 + j; }
  get r() { return this.d / 2; }
  get goalD() { return this.goals[Math.min(this.goal, this.goals.length - 1)].d; }

  setMove(x, z) { const l = Math.hypot(x, z); this.move = l > 1 ? { x: x / l, z: z / l } : { x, z }; }

  _near(x, z, rad) {
    const out = [];
    const i0 = Math.floor((x - rad) / this.cell);
    const i1 = Math.floor((x + rad) / this.cell);
    const j0 = Math.floor((z - rad) / this.cell);
    const j1 = Math.floor((z + rad) / this.cell);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const l = this.grid.get(this._key(i, j)); if (l) for (const t of l) if (!t.taken) out.push(t); }
    return out;
  }

  step(dt) {
    this.events = [];
    if (this.state === 'count') {
      const before = Math.ceil(this.countT);
      this.countT -= dt;
      if (Math.ceil(this.countT) !== before && this.countT > 0) this.events.push({ type: 'count', n: Math.ceil(this.countT) });
      if (this.countT <= 0) { this.state = 'roll'; this.events.push({ type: 'go' }); }
      return this.events;
    }
    if (this.state !== 'roll') return this.events;
    const tick = Math.ceil(this.left);
    this.left -= dt;
    if (Math.ceil(this.left) !== tick && this.left <= 10 && this.left > 0) this.events.push({ type: 'tick', n: Math.ceil(this.left) });
    const b = this.ball;
    // rolling: speed grows with the ball, a soft push towards the finger
    this.turboT = Math.max(0, this.turboT - dt);
    this.magnetT = Math.max(0, this.magnetT - dt);
    this.comboT = Math.max(0, this.comboT - dt);
    if (!this.comboT) this.combo = 0;
    const boost = this.turboT > 0 ? 1.65 : 1;
    const top = (3 + this.d * 1.5) * boost;
    const acc = (7 + this.d * 2.2) * boost;
    b.vx += (this.move.x * top - b.vx) * Math.min(1, (acc / top) * dt);
    b.vz += (this.move.z * top - b.vz) * Math.min(1, (acc / top) * dt);
    b.x += b.vx * dt;
    b.z += b.vz * dt;
    const lim = this.half - this.r;
    if (Math.abs(b.x) > lim) { b.x = Math.sign(b.x) * lim; b.vx *= -0.4; }
    if (Math.abs(b.z) > lim) { b.z = Math.sign(b.z) * lim; b.vz *= -0.4; }
    this.bumpT = Math.max(0, this.bumpT - dt);
    // touching things: stick or bounce
    const r = this.r;
    for (const t of this._near(b.x, b.z, r + 20)) {
      const dx = b.x - t.x;
      const dz = b.z - t.z;
      const dist = Math.hypot(dx, dz);
      if (dist > r + t.r) {
        // the magnet tugs in everything small enough that is close
        if (this.magnetT > 0 && t.s <= this.d * PICK && dist < r + 3 + this.d * 1.4) {
          const pull = Math.min(dist, (6 + this.d * 2) * dt);
          t.x += (dx / dist) * pull;
          t.z += (dz / dist) * pull;
          this.events.push({ type: 'pull', id: t.id });
        }
        continue;
      }
      if (t.s <= this.d * PICK) {
        t.taken = true;
        this.collected++;
        this.byGroup[THINGS[t.kind].g]++;
        const before = this.d;
        this._grow(t.s, 0.17);
        this.combo = this.comboT > 0 ? this.combo + 1 : 1;
        this.comboT = 0.75;
        this.bestCombo = Math.max(this.bestCombo, this.combo);
        this.events.push({ type: 'stick', id: t.id, kind: t.kind, s: t.s, x: t.x, z: t.z, from: before, combo: this.combo });
        if (this.combo % 10 === 0 && this.combo <= 100) this.events.push({ type: 'combo', n: this.combo });
        this._mission(t.kind);
        this._goalCheck();
      } else if (t.s <= this.d * 1.6 && THINGS[t.kind].g < 4) {
        // a little too big: it gets nudged out of the way (no bounce)
        const l = dist || 1;
        const push = r + t.r - dist;
        t.x -= (dx / l) * push;
        t.z -= (dz / l) * push;
        t.a += 0.3;
        if (this.bumpT <= 0) { this.bumpT = 0.25; this.events.push({ type: 'nudge', kind: t.kind, id: t.id }); }
      } else {
        // too big: bounce away, a little gum falls off
        const l = dist || 1;
        const push = r + t.r - dist;
        b.x += (dx / l) * push;
        b.z += (dz / l) * push;
        const vn = b.vx * (dx / l) + b.vz * (dz / l);
        if (vn < 0) { b.vx -= 1.7 * vn * (dx / l); b.vz -= 1.7 * vn * (dz / l); }
        if (this.bumpT <= 0 && Math.abs(vn) > 1.2) {
          this.bumpT = 0.6;
          const lose = Math.min(this.d * 0.02, 0.6);
          this.d = Math.max(0.5, this.d - lose);
          this.events.push({ type: 'bump', kind: t.kind, x: t.x, z: t.z, lose });
        }
      }
    }
    this._rivals(dt);
    this._pickups(dt);
    if (this.left <= 0) {
      this.left = 0;
      this.state = 'done';
      this.result = this._result();
      this.events.push({ type: 'timeUp' });
    }
    return this.events;
  }

  /** Growing keeps the pace of the level: a ball that runs ahead slows down, one that lags behind (a young player, a
   *  thin patch) grows faster, so every world takes its few minutes and stays reachable. */
  _grow(s, k) {
    const top = this.goals[this.goals.length - 1].d;
    const u = Math.min(1, Math.max(0, this.time - this.left) / (this.time * 0.78));
    const pace = 0.9 * Math.pow((top * 1.15) / 0.9, u);
    const push = Math.max(0.04, Math.min(4, (pace / this.d) ** 3));
    this.d += ((s * k * (1 + 0.9 / this.d)) / (1 + this.d / 18)) * push;
    this.d = Math.min(this.d, top * 1.35);
  }

  _mission(kind) {
    const m = this.mission;
    if (m.done || !this.level.mission.kinds.includes(kind)) return;
    m.n++;
    this.events.push({ type: 'count-mission', n: m.n, of: m.of });
    if (m.n >= m.of) {
      m.done = true;
      this.d *= 1.12; // the prize: a sudden puff of size
      this.events.push({ type: 'mission' });
    }
  }

  /** Friendly rival balls roll the same world. Bigger than one of them: roll it up. Smaller: you bump apart. */
  _rivals(dt) {
    for (const o of this.rivals) {
      if (o.out > 0) {
        o.out -= dt;
        if (o.out <= 0) { const a = this.rand() * 6.28; o.x = clamp(this.ball.x + Math.cos(a) * (14 + this.d * 3), this.half - 6); o.z = clamp(this.ball.z + Math.sin(a) * (14 + this.d * 3), this.half - 6); o.d = Math.max(0.55, this.d * 0.6); o.target = null; this.events.push({ type: 'rivalBack', i: o.i }); }
        continue;
      }
      o.think -= dt;
      if (o.think <= 0 || !o.target || o.target.taken) {
        o.think = 0.6 + this.rand() * 0.6;
        let best = null;
        for (const t of this._near(o.x, o.z, 14 + o.d * 2)) {
          if (t.s > o.d * PICK) continue;
          const sc = Math.hypot(t.x - o.x, t.z - o.z) / (0.4 + t.s / o.d) * (0.6 + this.rand() * 0.8);
          if (!best || sc < best.sc) best = { t, sc };
        }
        o.target = best && best.t;
      }
      const tx = o.target ? o.target.x : Math.cos(o.i * 2 + this.left * 0.3) * 20;
      const tz = o.target ? o.target.z : Math.sin(o.i * 2 + this.left * 0.3) * 20;
      const l = Math.hypot(tx - o.x, tz - o.z) || 1;
      const top = (3 + o.d * 1.5) * (this.easy ? 0.55 : 0.72);
      o.vx += (((tx - o.x) / l) * top - o.vx) * Math.min(1, 3 * dt);
      o.vz += (((tz - o.z) / l) * top - o.vz) * Math.min(1, 3 * dt);
      o.x = clamp(o.x + o.vx * dt, this.half - o.d);
      o.z = clamp(o.z + o.vz * dt, this.half - o.d);
      for (const t of this._near(o.x, o.z, o.d + 2)) {
        if (t.s > o.d * PICK || Math.hypot(o.x - t.x, o.z - t.z) > o.d / 2 + t.r) continue;
        t.taken = true;
        o.d = Math.min(Math.max(0.6, this.d * 1.15), o.d + (t.s * 0.07 * (1 + 0.9 / o.d)) / (1 + o.d / 12));
        this.events.push({ type: 'rivalStick', i: o.i, id: t.id, kind: t.kind });
      }
      const dx = this.ball.x - o.x;
      const dz = this.ball.z - o.z;
      const dist = Math.hypot(dx, dz) || 1;
      const touch = this.r + o.d / 2;
      if (dist > touch) continue;
      if (this.d > o.d * 1.12) {
        o.out = 9;
        this._grow(o.d, 0.1);
        this.events.push({ type: 'rivalEaten', i: o.i, x: o.x, z: o.z, d: o.d });
        this._goalCheck();
      } else if (o.d > this.d) {
        const push = touch - dist;
        this.ball.x += (dx / dist) * push; this.ball.z += (dz / dist) * push;
        this.ball.vx += (dx / dist) * 4; this.ball.vz += (dz / dist) * 4;
        o.vx -= (dx / dist) * 4; o.vz -= (dz / dist) * 4;
        if (this.bumpT <= 0) { this.bumpT = 0.6; this.events.push({ type: 'rivalBump', i: o.i }); }
      }
    }
  }

  /** A magnet or a rocket boost appears ahead now and then. */
  _pickups(dt) {
    this.pickT -= dt;
    if (this.pickT <= 0 && this.pickups.length < 2) {
      this.pickT = 11;
      const a = Math.atan2(this.ball.vz, this.ball.vx) + (this.rand() - 0.5) * 1.4;
      const far = 7 + this.d * 2.2;
      const p = { id: ++this.pickN, type: this.pickN % 2 ? 'magnet' : 'turbo', x: clamp(this.ball.x + Math.cos(a) * far, this.half - 3), z: clamp(this.ball.z + Math.sin(a) * far, this.half - 3), life: 14 };
      this.pickups.push(p);
      this.events.push({ type: 'pickupNew', p });
    }
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i];
      p.life -= dt;
      const got = Math.hypot(this.ball.x - p.x, this.ball.z - p.z) < this.r + 0.5 + this.d * 0.3;
      if (got) { if (p.type === 'magnet') this.magnetT = 7; else this.turboT = 5; }
      if (got || p.life <= 0) { this.pickups.splice(i, 1); this.events.push({ type: got ? 'pickup' : 'pickupGone', p }); }
    }
  }

  _goalCheck() {
    while (this.goal < this.goals.length && this.d >= this.goals[this.goal].d) {
      const g = this.goals[this.goal];
      this.goal++;
      this.events.push({ type: 'bigger', goal: this.goal, reached: g.d });
    }
  }

  _result() {
    const stars = this.level.stars.filter((s) => this.d >= s * (this.easy ? 0.75 : 1)).length;
    return { d: this.d, stars, collected: this.collected, byGroup: this.byGroup.slice(), mission: this.mission.done, combo: this.bestCombo };
  }
}

/** A robot child: rolls to the nearest thing it can pick up, preferring bigger ones, and around walls. */
export function robotRoll(g) {
  const b = g.ball;
  g._skip = g._skip || new Map();
  const now = g.time - g.left;
  // stuck against something? try another target for a while
  if (Math.hypot(b.vx, b.vz) < 0.8 && g.state === 'roll') g._stuckT = (g._stuckT ?? 0) + 1 / 30; else g._stuckT = 0;
  if (g._stuckT > 0.8 && g._target) { g._skip.set(g._target.id, now + 6); g._stuckT = 0; }
  let best = null;
  for (const t of g._near(b.x, b.z, 30 + g.d * 3)) {
    if (t.s > g.d * PICK || (g._skip.get(t.id) ?? -1) > now) continue;
    const d = Math.hypot(t.x - b.x, t.z - b.z);
    const sc = d / (0.4 + t.s / g.d);
    if (!best || sc < best.sc) best = { t, sc, d };
  }
  // circling something it cannot get to: leave it and look elsewhere
  if (best) {
    g._spent = g._spent || new Map();
    const spent = (g._spent.get(best.t.id) ?? 0) + 1 / 30;
    g._spent.set(best.t.id, spent);
    if (spent > 2.5) { g._skip.set(best.t.id, now + 25); g._spent.set(best.t.id, 0); }
  }
  // wedged (hardly moved for a few seconds): drive somewhere else for a moment
  g._from = g._from || { x: b.x, z: b.z, at: now };
  if (now - g._from.at > 4) {
    if (Math.hypot(b.x - g._from.x, b.z - g._from.z) < 3 + g.d * 0.3) { g._flee = now + 2.5; g._fleeA = (g._fleeA ?? 0) + 2.4; }
    g._from = { x: b.x, z: b.z, at: now };
  }
  if ((g._flee ?? 0) > now) return { x: Math.cos(g._fleeA), z: Math.sin(g._fleeA) };
  g._target = best && best.t;
  if (!best) { const l = Math.hypot(b.x, b.z) || 1; return { x: Math.sin(now * 0.3) - b.x / l, z: Math.cos(now * 0.3) - b.z / l }; }
  let x = (best.t.x - b.x) / (best.d || 1);
  let z = (best.t.z - b.z) / (best.d || 1);
  // slide around a wall in the way
  for (const t of g._near(b.x, b.z, g.r + 40)) {
    if (t.s <= g.d * 1.6 && THINGS[t.kind].g < 4) continue;
    if (t.taken) continue;
    const dx = t.x - b.x;
    const dz = t.z - b.z;
    const d = Math.hypot(dx, dz) || 1;
    if (d > g.r + t.r + 2.5) continue;
    if ((dx * x + dz * z) / d < 0.2) continue;
    let tx = -dz / d;
    let tz = dx / d;
    if (tx * x + tz * z < 0) { tx = -tx; tz = -tz; }
    x = x * 0.25 + tx - (dx / d) * 0.3;
    z = z * 0.25 + tz - (dz / d) * 0.3;
  }
  return { x, z };
}

const clamp = (v, lim) => Math.max(-lim, Math.min(lim, v));

export function normalizeSave(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const size = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? Math.min(Math.round(n * 10) / 10, 999) : 0; };
  const star = (v) => { const n = Math.floor(Number(v)); return n >= 0 && n <= 3 ? n : 0; };
  const plays = Math.floor(Number(s.plays));
  const old = s.levels && typeof s.levels === 'object' ? s.levels : {};
  const levels = {};
  for (const l of LEVELS) if (old[l.id]) levels[l.id] = { best: size(old[l.id].best), stars: star(old[l.id].stars), mission: old[l.id].mission === true };
  // the single city of the first version keeps its record
  if (!levels.city && size(s.best)) levels.city = { best: size(s.best), stars: star(s.stars), mission: false };
  return { best: size(s.best), stars: star(s.stars), plays: Number.isFinite(plays) && plays > 0 ? Math.min(plays, 99999) : 0, muted: s.muted === true, levels, ...(LEVELS.some((l) => l.id === s.last) ? { last: s.last } : {}) };
}
