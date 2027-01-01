// «سباق الطريق الساحلي» is a road trip, not a race: a little camper van drives along a winding road, the child steers,
// brakes to pick friends up and deliver things, photographs what goes by, waits for animals, crosses on a ferry and
// looks after the luggage on the roof. Nothing can be lost: a missed friend waits further on, and every road ends.
// No drawing here. Distances are metres along the road (s), x is across it. Deterministic, for the robot tests.

export const ROAD_HALF = 5.2;
export const X_MAX = 8.2; // the bays beside the road
export const COUNTDOWN = 3.2;
export const BRAKE = 12; // m/s²
export const FERRY_LEN = 90; // metres of water a ferry carries the van over
const FERRY_TIME = 22;
const DWELL = 2.6;
export const ZONE_BEFORE = 16;
export const ZONE_AFTER = 8;

/** The four vans (the old save's car ids are kept, so a child keeps what was bought). */
export const CARS = [
  { id: 'striker', ar: 'عباد الشمس', en: 'Sunflower', price: 0, speed: 15.5, body: 0xf6a81c, top: 0xfff4da },
  { id: 'arrow', ar: 'موجة البحر', en: 'Sea Wave', price: 400, speed: 16, body: 0x12a3b4, top: 0xfff7e8 },
  { id: 'nightfall', ar: 'التوتة', en: 'Mulberry', price: 900, speed: 16.4, body: 0x8a3fb0, top: 0xffe6f2 },
  { id: 'volt', ar: 'البطيخة', en: 'Watermelon', price: 1500, speed: 16.8, body: 0xe8455a, top: 0xd8f2c8 },
];
export const carOf = (id) => CARS.find((c) => c.id === id) || CARS[0];

export const UPGRADES = [
  { id: 'engine', icon: '⚙️', ar: 'المحرك', en: 'Engine', sub: ['مشوار أسرع شوية', 'A slightly quicker trip'] },
  { id: 'nitro', icon: '📷', ar: 'الكاميرا', en: 'Camera', sub: ['تصوّر من بعيد', 'Photos from farther away'] },
  { id: 'armor', icon: '🪢', ar: 'حبل الشنط', en: 'Luggage straps', sub: ['الشنط تثبت في المطبات', 'Bags stay on over bumps'] },
];
export const MAX_UP = 3;
export const upCost = (lvl) => 80 * (lvl + 1);

/** The friends (our own characters; Fanko the fennec is at the wheel). */
export const FRIENDS = {
  turtle: { ar: 'تونة', en: 'Toona', icon: '🐢' },
  duck: { ar: 'بطوطة', en: 'Battouta', icon: '🦆' },
  goat: { ar: 'ميزو', en: 'Mizo', icon: '🐐' },
  cat: { ar: 'مشمشة', en: 'Mishmisha', icon: '🐱' },
  hedgehog: { ar: 'شوكو', en: 'Shoko', icon: '🦔' },
  frog: { ar: 'نطاط', en: 'Natat', icon: '🐸' },
  rabbit: { ar: 'بندق', en: 'Bondoq', icon: '🐰' },
  parrot: { ar: 'كوكو', en: 'Koko', icon: '🦜' },
};

export const SUBJECTS = {
  dolphin: { ar: 'دولفين بينط', en: 'Leaping dolphin', icon: '🐬' },
  lighthouse: { ar: 'الفنار', en: 'Lighthouse', icon: '🗼' },
  sailboat: { ar: 'مركب شراعي', en: 'Sailboat', icon: '⛵' },
  kite: { ar: 'طيارة ورق', en: 'Kite', icon: '🪁' },
  castle: { ar: 'قلعة رمل', en: 'Sand castle', icon: '🏰' },
  fort: { ar: 'قلعة الطين', en: 'Mud-brick fort', icon: '🛖' },
  oasis: { ar: 'نخل البحيرة', en: 'Lake palms', icon: '🏝️' },
  flamingo: { ar: 'فلامنجو', en: 'Flamingos', icon: '🦩' },
  waterwheel: { ar: 'الساقية', en: 'Water wheel', icon: '🎡' },
  moon: { ar: 'القمر الكبير', en: 'Giant moon', icon: '🌕' },
  camel: { ar: 'جمل مبتسم', en: 'Smiling camel', icon: '🐫' },
  felucca: { ar: 'فلوكة النيل', en: 'Nile felucca', icon: '🛶' },
  balloon: { ar: 'منطاد ملوّن', en: 'Hot-air balloon', icon: '🎈' },
};

export const WORLDS = [
  { id: 'azure', ar: 'الساحل الأزرق', en: 'Blue coast' },
  { id: 'land', ar: 'الواحات والريف', en: 'Oases and fields' },
  { id: 'night', ar: 'الليل والمطر', en: 'Night and rain' },
  { id: 'south', ar: 'النيل والبحر الأحمر', en: 'Nile and Red Sea' },
];

/** Every road: its length, its places, and what makes it play differently. curve/hill: how much it winds and rises. */
export const LEVELS = [
  {
    id: 1, world: 'azure', theme: 'alex', icon: '🏙️', ar: 'كورنيش الإسكندرية', en: 'Alexandria Corniche', len: 2300, curve: 1.0, hill: 0.5, reward: 300,
    hint: ['قف عند كل صاحب وخده معاك', 'Stop beside each friend and take them along'],
    friends: ['turtle', 'duck', 'cat', 'rabbit'], photos: ['lighthouse', 'sailboat'], greets: 3,
  },
  {
    id: 2, world: 'azure', theme: 'rasbar', icon: '🍦', ar: 'رأس البر', en: 'Ras El Bar', len: 2300, curve: 1.2, hill: 0.4, reward: 350,
    hint: ['وصّل الآيس كريم قبل ما يسيح!', 'Deliver the ice cream before it melts!'],
    deliver: { icon: '🍦', n: 5, melt: 48 }, cross: ['duck', 'duck'], photos: ['sailboat'], greets: 2,
  },
  {
    id: 3, world: 'azure', theme: 'matrouh', icon: '📸', ar: 'شاطئ مطروح', en: 'Matrouh Beach', len: 2550, curve: 1.3, hill: 1.0, reward: 450,
    hint: ['رحلة تصوير: دوس 📷 لما المنظر يقرّب', 'Photo trip: tap 📷 when the view comes close'],
    photos: ['dolphin', 'kite', 'castle', 'dolphin', 'sailboat', 'balloon'], friends: ['frog', 'hedgehog'], cross: ['turtle'],
  },
  {
    id: 4, world: 'land', theme: 'siwa', icon: '🐪', ar: 'واحة سيوة', en: 'Siwa Oasis', len: 2350, curve: 1.0, hill: 1.5, reward: 500,
    hint: ['امشي على أثر العجل، الرمل الناعم بيبطّأ', 'Follow the tyre tracks: soft sand is slow'],
    deliver: { icon: '🌴', n: 4 }, sand: 9, cross: ['camel', 'camel'], photos: ['fort', 'oasis'],
  },
  {
    id: 5, world: 'azure', theme: 'portsaid', icon: '⛴️', ar: 'معدية بورسعيد', en: 'Port Said Ferry', len: 2200, curve: 0.8, hill: 0.3, reward: 600,
    hint: ['على المعدية: دوس على النوارس تأكّلها', 'On the ferry: tap the gulls to feed them'],
    ferry: 2, friends: ['parrot', 'goat', 'duck'], photos: ['lighthouse', 'sailboat'],
  },
  {
    id: 6, world: 'land', theme: 'tunis', icon: '🏺', ar: 'قرية تونس بالفيوم', en: 'Tunis Village, Fayoum', len: 2250, curve: 1.4, hill: 1.2, reward: 700,
    hint: ['الفخار بيتكسر: هدّي قبل المطب', 'Pots are fragile: slow down before each bump'],
    cargo: { icon: '🏺', n: 6 }, bumps: 9, deliver: { icon: '🏺', n: 3 }, cross: ['goat', 'duck'], photos: ['flamingo', 'waterwheel'],
  },
  {
    id: 7, world: 'azure', theme: 'dahab', icon: '🪁', ar: 'رياح دهب', en: 'Windy Dahab', len: 2500, curve: 1.6, hill: 1.3, reward: 800,
    hint: ['الهوا بيزق العربية: ظبّط الدركسيون', 'The wind pushes the van: keep steering'],
    wind: 1, photos: ['kite', 'camel', 'kite', 'dolphin'], friends: ['turtle', 'frog', 'rabbit'], holes: 7,
  },
  {
    id: 8, world: 'night', theme: 'sinai', icon: '🌙', ar: 'ليل سانت كاترين', en: 'Saint Catherine Night', len: 2300, curve: 1.5, hill: 2.0, reward: 900,
    hint: ['الصحاب مستنيين بالفوانيس في الضلمة', 'Your friends wait with lanterns in the dark'],
    friends: ['goat', 'hedgehog', 'cat', 'parrot'], cross: ['camel', 'goat'], photos: ['moon', 'camel'], holes: 5,
  },
  {
    id: 9, world: 'night', theme: 'damietta', icon: '🌧️', ar: 'مطر دمياط', en: 'Rainy Damietta', len: 2250, curve: 1.3, hill: 0.4, reward: 1000,
    hint: ['الأرض مبلولة: لف بالراحة ووصّل الكراسي', 'Wet road: steer gently and deliver the chairs'],
    rain: 1, cargo: { icon: '🪑', n: 5 }, deliver: { icon: '🪑', n: 5 }, bumps: 4, holes: 6, cross: ['duck', 'duck', 'duck'],
  },
  {
    id: 10, world: 'south', theme: 'aswan', icon: '📯', ar: 'قرى النوبة', en: 'Nubian Villages', len: 2500, curve: 1.2, hill: 0.9, reward: 1100,
    hint: ['سلّم على أهل القرية بالكلاكس 📯', 'Honk 📯 to greet the villagers'],
    greets: 10, deliver: { icon: '🌶️', n: 3 }, cross: ['goat', 'camel'], photos: ['felucca', 'balloon', 'felucca'],
  },
  {
    id: 11, world: 'south', theme: 'hurghada', icon: '🌉', ar: 'أنفاق الغردقة', en: 'Hurghada Tunnels', len: 2500, curve: 1.5, hill: 1.6, reward: 1250,
    hint: ['أنفاق، وكوبري بيتفتح للمراكب', 'Tunnels, and a bridge that opens for boats'],
    tunnels: 3, bridges: 2, friends: ['duck', 'frog', 'turtle'], photos: ['dolphin', 'sailboat', 'dolphin'], holes: 4,
  },
  {
    id: 12, world: 'south', theme: 'taba', icon: '🎆', ar: 'حفلة طابا', en: 'Taba Party', len: 2650, curve: 1.6, hill: 1.8, reward: 1500,
    hint: ['لمّ كل الصحاب للحفلة من غير ما الكيكة تقع', 'Bring every friend to the party, and keep the cake on'],
    friends: ['turtle', 'duck', 'goat', 'cat', 'rabbit', 'parrot'], cargo: { icon: '🎂', n: 4 }, bumps: 5, cross: ['camel'], photos: ['balloon', 'moon'], ferry: 1, greets: 3,
  },
];

export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

/** The winding road: where its middle is across (x), how high (y) and how it bends at a distance s. */
export function roadShape(level) {
  const a = level.curve;
  const h = level.hill;
  const k = level.id * 1.7;
  const ease = (s) => Math.min(1, Math.max(0, (s - 40) / 160)); // every road starts straight
  return {
    x: (s) => ease(s) * a * (13 * Math.sin(s / 92 + k) + 6 * Math.sin(s / 41 + k * 2)),
    y: (s) => ease(s) * h * (2.4 * (1 - Math.cos(s / 118 + k)) + 0.8 * (1 - Math.cos(s / 47 + k))),
    bend: (s) => ease(s) * a * (-13 * Math.sin(s / 92 + k) / (92 * 92) - 6 * Math.sin(s / 41 + k * 2) / (41 * 41)),
  };
}

/** Puts everything a level holds along its road, with room between them. */
export function layout(level) {
  const r = rng(level.id * 977 + 13);
  const out = { stops: [], crossings: [], photos: [], bumps: [], holes: [], sand: [], greets: [], ferries: [], bridges: [], tunnels: [], coins: [] };
  // the big things share evenly spaced places, mixed so a level does not repeat itself
  const big = [];
  for (const who of level.friends || []) big.push({ t: 'friend', who });
  for (let i = 0; i < (level.deliver?.n || 0); i++) big.push({ t: 'deliver', icon: level.deliver.icon });
  for (const kind of level.cross || []) big.push({ t: 'cross', kind });
  for (let i = 0; i < (level.ferry || 0); i++) big.push({ t: 'ferry' });
  for (let i = 0; i < (level.bridges || 0); i++) big.push({ t: 'bridge' });
  for (let i = big.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [big[i], big[j]] = [big[j], big[i]]; }
  // a ferry is never first or last: the child learns the van before it
  for (let i = 0; i < big.length; i++) {
    if (big[i].t === 'ferry' && (i === 0 || i === big.length - 1)) { const j = i === 0 ? 1 : big.length - 2; [big[i], big[j]] = [big[j], big[i]]; }
  }
  const first = 170;
  const last = level.len - 260;
  const step = (last - first) / Math.max(1, big.length - 1);
  const busy = []; // [from, to]
  big.forEach((b, i) => {
    const s = Math.round(first + i * step + (r() - 0.5) * Math.min(24, step * 0.2));
    const side = r() < 0.5 ? -1 : 1;
    if (b.t === 'friend' || b.t === 'deliver') { out.stops.push({ s, side, kind: b.t, who: b.who, icon: b.icon }); busy.push([s - 45, s + 20]); }
    else if (b.t === 'cross') { out.crossings.push({ s, kind: b.kind, from: side }); busy.push([s - 30, s + 15]); }
    else if (b.t === 'ferry') { out.ferries.push({ s }); busy.push([s - 50, s + FERRY_LEN + 30]); }
    else { out.bridges.push({ s }); busy.push([s - 40, s + 25]); }
  });
  const free = (s, pad) => !busy.some(([a, b]) => s > a - pad && s < b + pad);
  /** n things spread over the road, each moved on until its place is free */
  const spread = (n, pad, make, phase = 0.5) => {
    for (let i = 0; i < n; i++) {
      let s = 120 + ((i + phase) / n) * (level.len - 300);
      let tries = 0;
      while (!free(s, pad) && tries++ < 60) s += 11;
      if (free(s, pad) && s < level.len - 100) { make(Math.round(s), i); busy.push([s - pad, s + pad]); }
    }
  };
  (level.photos || []).forEach((subject, i) => {
    let s = 220 + ((i + 0.4) / level.photos.length) * (level.len - 420);
    let tries = 0;
    while (!free(s - 20, 6) && tries++ < 60) s += 13;
    s = Math.min(s, level.len - 60);
    out.photos.push({ s: Math.round(s), subject, side: r() < 0.5 ? -1 : 1 });
    busy.push([s - 30, s + 10]);
  });
  if (level.bumps) spread(level.bumps, 22, (s) => out.bumps.push({ s }), 0.3);
  if (level.holes) spread(level.holes, 16, (s) => out.holes.push({ s, x: (r() < 0.5 ? -1 : 1) * (1.2 + r() * 2.4) }), 0.65);
  if (level.greets) spread(level.greets, 10, (s, i) => out.greets.push({ s, side: i % 2 ? 1 : -1 }), 0.55);
  for (let i = 0; i < (level.sand || 0); i++) out.sand.push({ s: Math.round(200 + (i / level.sand) * (level.len - 420)), len: 55, x: Math.round((r() * 6 - 3) * 10) / 10 });
  for (let i = 0; i < (level.tunnels || 0); i++) out.tunnels.push({ s: Math.round(320 + (i / level.tunnels) * (level.len - 520)), len: 110 });
  // coins: gentle rows that snake over the road
  for (let s = 100; s < level.len - 80; s += 78 + Math.floor(r() * 50)) {
    const x = (r() * 2 - 1) * 3.4;
    const dx = (r() * 2 - 1) * 0.5;
    for (let i = 0; i < 5; i++) {
      const cs = s + i * 5;
      if (out.ferries.some((f) => cs > f.s - 6 && cs < f.s + FERRY_LEN + 6)) continue;
      out.coins.push({ s: cs, x: Math.max(-4.4, Math.min(4.4, x + dx * i)), taken: false });
    }
  }
  return out;
}

const CROSS_TIME = { duck: 4.2, goat: 3.8, camel: 5.2, turtle: 6 };

export class Trip {
  /** opts: { level (0..11), car, up: {engine, nitro, armor}, easy, seed } */
  constructor(opts = {}) {
    this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, opts.level ?? 0));
    const lv = (this.level = LEVELS[this.levelIndex]);
    this.easy = !!opts.easy;
    this.car = carOf(opts.car);
    this.up = { engine: 0, nitro: 0, armor: 0, ...(opts.up || {}) };
    this.rand = rng(opts.seed ?? 5);
    this.road = roadShape(lv);
    const L = layout(lv);
    this.stops = L.stops.map((st, i) => ({ ...st, id: i, done: false, missed: 0 }));
    this.crossings = L.crossings.map((c, i) => ({ ...c, id: i, t: 0, started: false, done: false, honked: false, slowed: false, waited: false }));
    this.photos = L.photos.map((p, i) => ({ ...p, id: i, taken: false }));
    this.bumps = L.bumps.map((b) => ({ ...b, hit: false }));
    this.holes = L.holes.map((b) => ({ ...b, hit: false }));
    this.greets = L.greets.map((g, i) => ({ ...g, id: i, done: false }));
    this.ferries = L.ferries.map((f) => ({ ...f, done: false }));
    this.bridges = L.bridges.map((b) => ({ ...b, done: false, open: 0 }));
    this.sand = L.sand;
    this.tunnels = L.tunnels;
    this.coinsOnRoad = L.coins;
    this.goal = lv.len;
    this.cruise = this.car.speed * (1 + this.up.engine * 0.03) * (this.easy ? 0.95 : 1);
    this.p = { x: 2.5, tx: 2.5, s: 0, speed: 0, vx: 0 };
    this.state = 'count'; // count -> drive -> done
    this.t = 0;
    this.time = 0;
    this.brakeHeld = false;
    this.coins = 0;
    this.gulls = [];
    this.ferry = null;
    this.hold = 0; // dwell at a stop
    this.cargoMax = lv.cargo?.n || 0;
    this.cargo = this.cargoMax;
    this.dropped = [];
    this.misses = 0;
    this.drops = 0;
    this.gullsFed = 0;
    this.gullsTotal = 0;
    this.melt = 1; // ice cream left
    this.melted = 0;
    this.gust = 0;
    this.sandOn = false;
    this.inTunnel = false;
    this.events = [];
    this.pending = [];
    this._hornT = 0;
  }

  get kmh() { return Math.round(this.p.speed * 3.6); }
  get progress() { return Math.min(1, this.p.s / this.goal); }
  get stopsDone() { return this.stops.filter((s) => s.done).length; }
  get photosDone() { return this.photos.filter((p) => p.taken).length; }
  get greetsDone() { return this.greets.filter((g) => g.done).length; }
  get nextStop() {
    let best = null;
    for (const s of this.stops) if (!s.done && (!best || s.s < best.s)) best = s;
    return best;
  }
  /** how far ahead a photo can be taken */
  get photoRange() { return [6 - this.up.nitro, 46 + this.up.nitro * 7]; }
  get photoReady() {
    const [a, b] = this.photoRange;
    return this.photos.find((p) => !p.taken && p.s - this.p.s >= a && p.s - this.p.s <= b) || null;
  }

  setTargetX(x) { this.p.tx = Math.max(-X_MAX, Math.min(X_MAX, x)); }
  nudge(dx) { this.setTargetX(this.p.tx + dx); }
  brake(on) { this.brakeHeld = !!on; }

  honk() {
    if (this.state !== 'drive' || this._hornT > 0) return false;
    this._hornT = 0.5;
    this.pending.push({ type: 'horn' });
    for (const c of this.crossings) if (c.started && !c.done && !c.honked && c.s - this.p.s < 60) { c.honked = true; this.pending.push({ type: 'hurry', id: c.id }); }
    for (const g of this.greets) {
      const d = g.s - this.p.s;
      if (!g.done && d > -6 && d < 48) { g.done = true; this.coins += 3; this.pending.push({ type: 'greet', id: g.id }); }
    }
    return true;
  }

  snap() {
    if (this.state !== 'drive') return false;
    const p = this.photoReady;
    if (!p) { this.pending.push({ type: 'noPhoto' }); return false; }
    const d = p.s - this.p.s;
    p.taken = true;
    const perfect = d >= 14 && d <= 32;
    this.coins += perfect ? 8 : 4;
    this.pending.push({ type: 'photo', id: p.id, subject: p.subject, perfect });
    return true;
  }

  /** On the ferry: a tap on a gull */
  feed(id) {
    const g = this.gulls.find((x) => x.id === id);
    if (!g || g.fed) return false;
    g.fed = true;
    this.gullsFed++;
    this.coins += 2;
    this.pending.push({ type: 'feed', id });
    return true;
  }

  // ---- the step --------------------------------------------------------------------------------------------------------

  step(dt) {
    this.events = this.pending;
    this.pending = [];
    this.t += dt;
    const p = this.p;
    if (this.state === 'count') {
      const before = Math.ceil(COUNTDOWN - (this.t - dt));
      const now = Math.ceil(COUNTDOWN - this.t);
      if (now !== before && now >= 1 && now <= 3) this.events.push({ type: 'count', n: now });
      if (this.t >= COUNTDOWN) { this.state = 'drive'; this.events.push({ type: 'go' }); }
      return this.events;
    }
    if (this.state !== 'drive') {
      p.speed = Math.max(0, p.speed - 7 * dt);
      p.s += p.speed * dt;
      return this.events;
    }
    this.time += dt;
    this._hornT -= dt;
    if (this.ferry) { this._sail(dt); return this.events; }
    this._drive(dt);
    this._world(dt);
    if (p.s >= this.goal && this.state === 'drive') {
      // a friend still waiting near the end is picked up on the way in: nobody is left behind
      for (const st of this.stops) if (!st.done) { st.done = true; this.events.push({ type: 'boarded', id: st.id, kind: st.kind, who: st.who, late: true }); }
      this.state = 'done';
      this.result = this._result();
      this.events.push({ type: 'finish' });
    }
    return this.events;
  }

  _drive(dt) {
    const p = this.p;
    const lv = this.level;
    let want = this.cruise;
    let braking = this.brakeHeld;

    // soft sand away from the tracks, and driving off the road
    const patch = this.sand.find((z) => p.s > z.s && p.s < z.s + z.len);
    const inSand = !!patch && Math.abs(p.x - patch.x) > 2;
    if (inSand !== this.sandOn) { this.sandOn = inSand; this.events.push({ type: inSand ? 'sand' : 'sandEnd' }); }
    if (inSand) want *= 0.65;
    const bay = this.stops.find((st) => !st.done && p.s > st.s - 50 && p.s < st.s + ZONE_AFTER);
    const off = Math.abs(p.x) > ROAD_HALF + 0.5 && !(bay && Math.sign(p.x) === bay.side);
    if (off) want *= 0.65;
    this.offRoad = off;

    // easy mode, and a friend missed twice: the van parks by itself
    for (const st of this.stops) {
      if (st.done) continue;
      const d = st.s - p.s;
      if ((this.easy || st.missed >= 2) && d > -ZONE_AFTER && d < (p.speed * p.speed) / (2 * 9) + 3) {
        braking = true;
        p.tx += (st.side * 5.6 - p.tx) * Math.min(1, dt * 3);
      }
    }
    // animals still on the road, a raised bridge and the water's edge: the van always stops short of them
    let wall = Infinity;
    for (const c of this.crossings) {
      if (c.done || !c.started) continue;
      if (c.t < 0.82 && c.s - 7 > p.s - 0.01) wall = Math.min(wall, c.s - 7);
    }
    for (const b of this.bridges) if (!b.done && b.open > 0 && b.open < 6 && b.s - 8 > p.s - 0.01) wall = Math.min(wall, b.s - 8);
    for (const f of this.ferries) if (!f.done && f.s - p.s > -1) wall = Math.min(wall, f.s);
    let held = false;
    if (wall < Infinity) {
      const room = Math.max(0, wall - p.s);
      const safe = room > 0.3 ? Math.sqrt(2 * 9 * room) : 0;
      if (safe < want) { want = safe; held = true; }
    }

    if (this.hold > 0) {
      this.hold -= dt;
      p.speed = 0;
      if (this.hold <= 0) {
        const st = this.stops[this.holdStop];
        this.events.push({ type: 'boarded', id: st.id, kind: st.kind, who: st.who });
        if (st.kind === 'deliver') { this.melt = 1; if (this.cargoMax && this.cargo > 0) this.cargo--; }
      }
    } else if (braking) p.speed = Math.max(0, p.speed - BRAKE * dt);
    else if (p.speed < want) p.speed = Math.min(want, p.speed + 5.5 * dt);
    else p.speed = Math.max(want, p.speed - (held ? 14 : 7) * dt);
    p.s = Math.min(p.s + p.speed * dt, Math.max(p.s, wall));

    // steering: slide to the finger's place; bends and wind push the van
    const moving = Math.min(1, p.speed / 8);
    if (!this.easy) p.tx += -this.road.bend(p.s) * p.speed * p.speed * 0.32 * dt * moving;
    if (lv.wind) {
      const before = this.gust;
      const phase = (this.time % 11) / 11;
      this.gust = phase > 0.55 && phase < 0.85 ? Math.sin(((phase - 0.55) / 0.3) * Math.PI) * (Math.floor(this.time / 11) % 2 ? 1 : -1) : 0;
      if (!before && this.gust) this.events.push({ type: 'gust', dir: Math.sign(this.gust) });
      p.tx += this.gust * (this.easy ? 0.8 : 2) * dt * moving;
    }
    p.tx = Math.max(-X_MAX, Math.min(X_MAX, p.tx));
    const grip = lv.rain ? 2.6 : 7;
    const maxV = 9 * Math.max(0.35, moving);
    const wantVx = Math.max(-maxV, Math.min(maxV, (p.tx - p.x) * 5));
    p.vx += (wantVx - p.vx) * Math.min(1, dt * grip);
    p.x = Math.max(-X_MAX, Math.min(X_MAX, p.x + p.vx * dt));
  }

  _world(dt) {
    const p = this.p;
    // stops
    for (const st of this.stops) {
      if (st.done || this.hold > 0) continue;
      const d = st.s - p.s;
      if (d < 75 && !st.warned) { st.warned = true; this.events.push({ type: 'ahead', id: st.id }); }
      if (d <= ZONE_BEFORE && d >= -ZONE_AFTER && p.speed < 0.8) {
        if (this.easy || st.missed >= 2 || p.x * st.side > 1.6) {
          st.done = true;
          this.hold = DWELL;
          this.holdStop = st.id;
          p.speed = 0;
          this.coins += 10;
          this.events.push({ type: 'stopped', id: st.id, kind: st.kind, who: st.who, perfect: Math.abs(d - 2) < 5 });
        } else if (!st.sideSaid) { st.sideSaid = true; this.events.push({ type: 'wrongSide', side: st.side }); }
      } else if (d < -ZONE_AFTER) {
        st.missed++;
        this.misses++;
        st.s = Math.round(p.s + 190);
        st.warned = false;
        st.sideSaid = false;
        this._clearPlace(st);
        if (st.s > this.goal - 60) this.goal = st.s + 90;
        this.events.push({ type: 'missed', id: st.id });
      }
    }
    // ice cream melts while there is still a cone to deliver
    if (this.level.deliver?.melt && this.hold <= 0 && this.stops.some((s) => !s.done)) {
      this.melt -= dt / (this.level.deliver.melt * (this.easy ? 1.6 : 1));
      if (this.melt <= 0) { this.melted++; this.melt = 1; this.events.push({ type: 'melted' }); }
    }
    // animals cross
    for (const c of this.crossings) {
      if (c.done) continue;
      const d = c.s - p.s;
      if (!c.started && d < 46) { c.started = true; this.events.push({ type: 'animals', id: c.id, kind: c.kind }); }
      if (!c.started) continue;
      c.t += (dt / CROSS_TIME[c.kind]) * (c.honked ? 2.2 : 1);
      if (this.brakeHeld && d > 0 && d < 40) c.slowed = true;
      if (d > 0 && d < 8.5 && p.speed < 0.6 && !c.waited) { c.waited = true; this.events.push({ type: 'waiting', id: c.id }); }
      if (c.t >= 1) {
        c.done = true;
        if (c.slowed) { this.coins += 5; this.events.push({ type: 'polite', id: c.id }); }
      }
    }
    // a bridge opens for a boat, then closes
    for (const b of this.bridges) {
      if (b.done) continue;
      const d = b.s - p.s;
      if (b.open === 0 && d < 44) { b.open = 0.001; this.events.push({ type: 'bridge' }); }
      if (b.open > 0) {
        b.open += dt;
        if (b.open >= 7.5) { b.done = true; this.events.push({ type: 'bridgeDown' }); }
      }
    }
    // ferry
    for (const f of this.ferries) {
      if (!f.done && f.s - p.s < 0.6 && p.speed < 1.5) {
        f.done = true;
        p.s = f.s;
        p.speed = 0;
        this.ferry = { t: 0, from: f.s, spawn: 1.2 };
        this.events.push({ type: 'ferry' });
      }
    }
    // speed bumps and holes
    const safe = 9 + this.up.armor * 1.6 + (this.easy ? 2 : 0);
    for (const b of this.bumps) {
      if (b.hit || p.s < b.s) continue;
      b.hit = true;
      const hard = p.speed > safe;
      this.events.push({ type: 'bump', hard });
      if (hard) { this._drop(); p.speed *= 0.65; }
    }
    for (const h of this.holes) {
      if (h.hit || Math.abs(h.s - p.s) > 1.6 || Math.abs(h.x - p.x) > 1.5) continue;
      h.hit = true;
      this.events.push({ type: 'hole' });
      p.speed *= 0.55;
      this._drop();
    }
    // luggage lying on the road
    for (const k of this.dropped) {
      if (k.taken || Math.abs(k.s - p.s) > 2.6 || Math.abs(k.x - p.x) > 2.4) continue;
      k.taken = true;
      this.cargo++;
      this.events.push({ type: 'back' });
    }
    this.dropped = this.dropped.filter((k) => !k.taken && k.s > p.s - 14);
    // coins
    for (const k of this.coinsOnRoad) {
      if (k.taken || Math.abs(k.s - p.s) > 2.4 || Math.abs(k.x - p.x) > 1.7) continue;
      k.taken = true;
      this.coins++;
      this.events.push({ type: 'coin', x: k.x, s: k.s });
    }
    // tunnels
    const inT = this.tunnels.some((t) => p.s > t.s && p.s < t.s + t.len);
    if (inT !== this.inTunnel) { this.inTunnel = inT; this.events.push({ type: 'tunnel', on: inT }); }
    // easy mode takes the photos by itself
    if (this.easy) {
      const ph = this.photoReady;
      if (ph && ph.s - p.s < 24) this.snap();
    }
  }

  /** A friend who was driven past waits further on: not inside a ferry crossing or on an animal path. */
  _clearPlace(st) {
    for (let i = 0; i < 30; i++) {
      const inFerry = this.ferries.some((f) => !f.done && st.s > f.s - 40 && st.s < f.s + FERRY_LEN + 20);
      const near = this.stops.some((o) => o !== st && !o.done && Math.abs(o.s - st.s) < 50)
        || this.crossings.some((c) => !c.done && Math.abs(c.s - st.s) < 25) || this.bridges.some((b) => !b.done && Math.abs(b.s - st.s) < 35);
      if (!inFerry && !near) return;
      st.s += 40;
    }
  }

  _drop() {
    if (this.cargo <= 0) return;
    this.cargo--;
    this.drops++;
    this.dropped.push({ s: this.p.s + 26, x: Math.max(-3.5, Math.min(3.5, this.p.x + (this.rand() < 0.5 ? -2 : 2))), taken: false });
    this.events.push({ type: 'drop' });
  }

  _sail(dt) {
    const f = this.ferry;
    const p = this.p;
    f.t += dt;
    p.x += (0 - p.x) * Math.min(1, dt * 2);
    p.tx = p.x;
    p.vx = 0;
    const k = Math.min(1, f.t / FERRY_TIME);
    p.s = f.from + FERRY_LEN * (k * k * (3 - 2 * k));
    f.spawn -= dt;
    if (f.spawn <= 0 && f.t < FERRY_TIME - 3) {
      f.spawn = 1.4;
      this.gulls.push({ id: ++this.gullsTotal, born: f.t, side: this.gullsTotal % 2 ? -1 : 1, h: this.rand(), fed: false });
    }
    if (this.easy) for (const g of this.gulls) if (!g.fed && f.t - g.born > 1.4) this.feed(g.id);
    if (k >= 1) {
      this.ferry = null;
      this.gulls = [];
      p.speed = 4;
      this.events.push({ type: 'ferryDone' });
    }
  }

  /** What the child collected out of what there was: photos, greetings, gulls and coins */
  extras() {
    const coinsTaken = this.coinsOnRoad.filter((c) => c.taken).length;
    const parts = [coinsTaken / Math.max(1, this.coinsOnRoad.length)];
    if (this.photos.length) parts.push(this.photosDone / this.photos.length);
    if (this.greets.length) parts.push(this.greetsDone / this.greets.length);
    if (this.gullsTotal) parts.push(this.gullsFed / this.gullsTotal);
    return parts.reduce((a, b) => a + b, 0) / parts.length;
  }

  _result() {
    const extras = this.extras();
    // careful: nobody driven past, no ice cream melted, no luggage left on the road
    const careful = this.misses === 0 && this.melted === 0 && (!this.cargoMax || this.cargo >= this.cargoLeftBest());
    const stars = 1 + (careful ? 1 : 0) + (extras >= (this.easy ? 0.4 : 0.6) ? 1 : 0);
    return {
      stars, careful, extras, coins: this.coins, reward: this.level.reward, time: this.time,
      stops: this.stopsDone, stopsTotal: this.stops.length, photos: this.photosDone, photosTotal: this.photos.length,
      greets: this.greetsDone, greetsTotal: this.greets.length, cargo: this.cargo, cargoMax: this.cargoMax,
    };
  }

  /** what is still on the roof when every delivery was made and nothing was left behind */
  cargoLeftBest() {
    const delivered = this.stops.filter((s) => s.kind === 'deliver').length;
    return Math.max(0, this.cargoMax - delivered);
  }
}

/** A careful driver for the tests. Returns { x, brake, honk, snap, feed }. */
export function robotDrive(r) {
  const p = r.p;
  let x = 2.5;
  let brake = false;
  const st = r.nextStop;
  if (st && st.s - p.s < 90 && st.s - p.s > -ZONE_AFTER) {
    x = st.side * 5.4;
    const aim = st.s - 4 - p.s;
    if (aim <= (p.speed * p.speed) / (2 * BRAKE) + p.speed * 0.05 && r.hold <= 0) brake = true;
  } else {
    const coin = r.coinsOnRoad.find((c) => !c.taken && c.s > p.s + 3 && c.s < p.s + 30);
    if (coin) x = coin.x;
    const patch = r.sand.find((z) => p.s > z.s - 25 && p.s < z.s + z.len);
    if (patch) x = patch.x;
    const drop = r.dropped.find((k) => k.s > p.s);
    if (drop) x = drop.x;
    const hole = r.holes.find((h) => !h.hit && h.s > p.s - 1 && h.s < p.s + 22);
    if (hole && Math.abs(hole.x - x) < 2.4) x = hole.x > 0 ? hole.x - 2.8 : hole.x + 2.8;
  }
  const bump = r.bumps.find((b) => !b.hit && b.s - p.s < 14 && b.s > p.s);
  if (bump && p.speed > 8.5) brake = true;
  const honk = r.greets.some((g) => !g.done && g.s - p.s > 2 && g.s - p.s < 30) || r.crossings.some((c) => c.started && !c.done && !c.honked);
  const ph = r.photoReady;
  return { x, brake, honk, snap: !!ph && ph.s - p.s < 26, feed: r.gulls.find((g) => !g.fed)?.id };
}

export function normalizeSave(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const stars = {};
  if (s.stars && typeof s.stars === 'object') for (const lv of LEVELS) { const v = Math.floor(Number(s.stars[lv.id])); if (v >= 1 && v <= 3) stars[lv.id] = v; }
  const u = Math.floor(Number(s.unlocked));
  const up = {};
  for (const g of UPGRADES) { const v = Math.floor(Number(s.up && s.up[g.id])); up[g.id] = v >= 0 && v <= MAX_UP ? v : 0; }
  const c = Math.floor(Number(s.coins));
  const cars = ['striker'];
  if (Array.isArray(s.cars)) for (const k of CARS) if (k.id !== 'striker' && s.cars.includes(k.id)) cars.push(k.id);
  const album = Array.isArray(s.album) ? Object.keys(SUBJECTS).filter((k) => s.album.includes(k)) : [];
  return {
    unlocked: Number.isFinite(u) ? Math.max(1, Math.min(LEVELS.length, u)) : 1,
    stars,
    coins: Number.isFinite(c) && c > 0 ? Math.min(c, 999999) : 0,
    up,
    cars,
    car: cars.includes(s.car) ? s.car : 'striker',
    album,
    muted: s.muted === true,
  };
}
