// «سباق القمة» — Summit Rush rules (pure, no drawing, deterministic for the tests).
// Four runners race UP a snowy mountain slope to light the summit lanterns and reach the top: the child (red jacket)
// and three rivals (teal, yellow, purple). Drag left/right to change where you run. Boulders, snowballs and logs roll
// DOWN the slope along red warning ladders painted on the snow; a hit is a wipeout (the runner falls on their back,
// loses a heart and some ground, then gets up). Gold crystals give +10, a near miss "nice dodge" +5, passing a rival
// "overtake" +20. Blue ice boost pads and glowing orbs (tailwind = speed, shield = one free hit) help you pass.
// KIND RULES: there is no fail clock and no running out of hearts — the course clock is the moment the summit
// lanterns light (a celebration that warms everyone back to 3 hearts), and the run ends only when the child
// reaches the summit, in whatever place. Three hearts; age 4 = easy mode (slower, fewer rolling things, a hit costs no heart).
// Phase 2H: thirteen courses over three Sinai peaks (Catherine 1–5, Abbas Pasha 6–9 with wind gusts,
// Safsafa 10–13 with crystal trails); each peak's final course ends in a sled ride home to base camp.
export const HALF = 4.6; // half the width of the run (metres)
export const LANES = [-3.6, -1.8, 0, 1.8, 3.6];

export const COURSES = [
  { id: 1, len: 520, time: 60, gap: [34, 46], speed: [4.5, 6], logs: 0.15, orbs: 3, pads: 5, rival: 0.92 },
  { id: 2, len: 555, time: 60, gap: [28, 40], speed: [5, 7], logs: 0.3, orbs: 3, pads: 5, rival: 0.97 },
  { id: 3, len: 585, time: 60, gap: [24, 34], speed: [6, 8], logs: 0.4, orbs: 4, pads: 6, rival: 1.02 },
  // 2026-11-21: two longer, busier slopes
  { id: 4, len: 615, time: 62, gap: [22, 31], speed: [6.5, 8.5], logs: 0.45, orbs: 4, pads: 6, rival: 1.04 },
  { id: 5, len: 645, time: 64, gap: [20, 29], speed: [7, 9], logs: 0.5, orbs: 4, pads: 7, rival: 1.06 },
  // Phase 2H (append-only): PEAK 2 — Abbas Pasha Mountain. Wind gusts push every runner sideways
  // for a couple of seconds now and then (a wobble to steer against, never a fail).
  { id: 6, peak: 'abbas', gusts: true, len: 640, time: 62, gap: [21, 30], speed: [6.5, 8.5], logs: 0.35, orbs: 5, pads: 6, rival: 1.03 },
  { id: 7, peak: 'abbas', gusts: true, len: 675, time: 63, gap: [20, 28], speed: [7, 9], logs: 0.4, orbs: 5, pads: 6, rival: 1.05 },
  { id: 8, peak: 'abbas', gusts: true, len: 705, time: 64, gap: [19, 27], speed: [7, 9.5], logs: 0.45, orbs: 5, pads: 7, rival: 1.07 },
  { id: 9, peak: 'abbas', gusts: true, len: 740, time: 65, gap: [18, 26], speed: [7.5, 9.5], logs: 0.5, orbs: 6, pads: 7, rival: 1.08 },
  // Phase 2H (append-only): PEAK 3 — Mount Safsafa, the willow peak. Gentler rolling things,
  // but the slope is paved with crystal trails (crysGap = denser crystal lines) and more pads.
  { id: 10, peak: 'safsafa', crysGap: [13, 22], len: 680, time: 64, gap: [24, 34], speed: [6, 8], logs: 0.3, orbs: 4, pads: 7, rival: 1.0 },
  { id: 11, peak: 'safsafa', crysGap: [13, 22], len: 715, time: 65, gap: [23, 32], speed: [6.5, 8.5], logs: 0.35, orbs: 4, pads: 7, rival: 1.02 },
  { id: 12, peak: 'safsafa', crysGap: [12, 20], len: 750, time: 66, gap: [22, 31], speed: [7, 9], logs: 0.4, orbs: 5, pads: 8, rival: 1.04 },
  { id: 13, peak: 'safsafa', crysGap: [12, 20], len: 790, time: 68, gap: [21, 30], speed: [7, 9], logs: 0.45, orbs: 5, pads: 8, rival: 1.05 },
];

/** The three Sinai peaks of the campaign, in unlock order. Courses 1–5 climb Catherine (frozen),
 *  6–9 Abbas Pasha, 10–13 Safsafa. The last course of each peak ends with a sled ride home. */
export const PEAKS = [
  { id: 'catherine', courses: [1, 2, 3, 4, 5], final: 5 },
  { id: 'abbas', courses: [6, 7, 8, 9], final: 9 },
  { id: 'safsafa', courses: [10, 11, 12, 13], final: 13 },
];
export const peakOf = (course) => PEAKS.find((p) => p.courses.includes(course.id)) || PEAKS[0];

/** Director Protocol (2026-11-27): PRESENTATION ONLY — per-course look overrides, merged over the
 *  peak's base look in main.js. Every course gets its own background identity: a distinct sky/fog
 *  colour, sun, pano backdrop + offset + tint, flag/arch colours, dressing density, snow tint and
 *  snowfall weight — so no two courses share a background, even inside one peak's palette family.
 *  This table changes NOTHING about gameplay: COURSES data and layCourse stay exactly as they were
 *  (the Catherine freeze test pins those, not this). Time-of-day story per peak:
 *  Catherine = dawn → midday village → warm wadi → golden return → dusk summit;
 *  Abbas = pale dawn → palace-road morning → amber rock noon → rose-dusk summit;
 *  Safsafa = fresh valley → deep willow shade → golden springs → sunset summit. */
export const COURSE_VIS = {
  1: { pano: 1, panoOff: 0 }, // St Catherine Snow — the classic pale dawn (peak defaults)
  2: { bg: 0xe6ecf9, sun: 0xffffff, sunI: 2.3, pano: 2, panoOff: 0.12, pine: 0.88, flag: 0xf0b62a }, // Catherine Village — bright midday, pine-dense
  3: { bg: 0xe8e3cf, sun: 0xffe9c0, pano: 3, panoOff: 0.25, panoTint: 0xfff2d8, pine: 0.55, rock: 0.5, flag: 0xdd9426, runTint: 0xf5efdd }, // Wadi El-Arbaein — warm rocky valley
  4: { bg: 0xeee0c2, sun: 0xffd9a0, sunI: 2.0, pano: 1, panoOff: 0.48, panoTint: 0xffe6bf, flag: 0xe08a1e, arch: 0xd84a2a, runTint: 0xfdf3da }, // Catherine Return — golden afternoon
  5: { bg: 0xc6c9e6, sun: 0xffc39a, sunI: 1.9, pano: 2, panoOff: 0.58, panoTint: 0xe6d9f2, flag: 0xf2b02a, snowO: 0.95, runTint: 0xe9e9f7 }, // Mount Catherine Summit — violet dusk, heavy snow
  6: { pano: 3, panoOff: 0.06 }, // Abbas Pasha Foothills — pale dawn (peak defaults)
  7: { bg: 0xf6e7c4, sun: 0xffeec2, sunI: 2.25, pano: 1, panoOff: 0.2, panoTint: 0xfff3d4, rock: 0.45, flag: 0xd0482e }, // The Palace Road — bright morning gold
  8: { bg: 0xeedcae, sun: 0xffd28a, pano: 2, panoOff: 0.4, panoTint: 0xffe3ae, pine: 0.22, rock: 0.72, flag: 0xc23a24, runTint: 0xf7ecd2 }, // Abbas Rocks — amber noon, the rockiest dressing
  9: { bg: 0xeccfae, sun: 0xffb384, sunI: 1.95, pano: 3, panoOff: 0.62, panoTint: 0xffd9c2, arch: 0xa89478, snowO: 0.6 }, // Abbas Pasha Summit — rose dusk
  10: { pano: 1, panoOff: 0.1, panoTint: 0xeaffea }, // Willow Valley — fresh green morning (peak defaults)
  11: { bg: 0xc9e2ba, sun: 0xffe9c4, sunI: 1.85, pano: 2, panoOff: 0.32, panoTint: 0xd9f2cf, pine: 0.88, flag: 0x359544, snowO: 0.55, runTint: 0xe6f2da }, // Willow Shade — deep green shade, densest willows
  12: { bg: 0xe7edbe, sun: 0xffdf9c, pano: 3, panoOff: 0.45, panoTint: 0xf6ffd9, rock: 0.34, flag: 0x46a83e, runTint: 0xf2f4dc }, // Willow Springs — golden-green, spring stones
  13: { bg: 0xf2dfb2, sun: 0xffb877, sunI: 2.0, pano: 1, panoOff: 0.68, panoTint: 0xffe2ba, arch: 0x2a6e4e, snowO: 0.5, runTint: 0xf7efdb }, // Mount Safsafa Summit — sunset finale
};
export const isPeakFinal = (course) => PEAKS.some((p) => p.final === course.id);

export const SLED_LEN = 170; // metres of downhill sled ride after a peak-final summit
export const SLED_SPEED = 17; // m/s down the slope

export const RUN = 10.4; // m/s
export const BOOST = 1.6; // ice pad: x speed for 1.5 s
export const TAILWIND = 1.4; // orb: x speed for 4 s
export const DOWN_TIME = 1.3; // seconds on the ground after a wipeout
export const PUSH_BACK = 7; // ground lost on a wipeout

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const RACERS = [
  { id: 'you', name: ['أنت', 'You'] },
  { id: 'teal', name: ['ليلى', 'Lila'] },
  { id: 'yellow', name: ['عمّ صابر', 'Saber'] },
  { id: 'purple', name: ['مريم', 'Mariam'] },
];

/** The fixed things on a course: crystals (lines of 4-5), boost pads, orbs, checkpoint lines. */
export function layCourse(course, seed) {
  const r = rng(seed);
  const crystals = [];
  const cg = course.crysGap || [22, 40]; // Safsafa courses carry a denser crystal trail; default = the original spacing
  for (let s = 30; s < course.len - 30; s += cg[0] + r() * (cg[1] - cg[0])) {
    const lane = LANES[Math.floor(r() * LANES.length)];
    const n = 4 + Math.floor(r() * 2);
    const drift = r() < 0.4 ? (r() < 0.5 ? -0.45 : 0.45) : 0;
    for (let i = 0; i < n; i++) crystals.push({ s: s + i * 2.4, x: Math.max(-HALF + 0.6, Math.min(HALF - 0.6, lane + drift * i)), got: false });
  }
  const pads = [];
  for (let i = 0; i < course.pads; i++) pads.push({ s: 60 + ((course.len - 120) * (i + r() * 0.6)) / course.pads, x: LANES[Math.floor(r() * LANES.length)] });
  const orbs = [];
  for (let i = 0; i < course.orbs; i++) orbs.push({ s: 90 + ((course.len - 160) * (i + 0.3 + r() * 0.4)) / course.orbs, x: LANES[Math.floor(r() * LANES.length)], kind: i % 2 ? 'shield' : 'tailwind', got: false });
  const checks = [0.25, 0.5, 0.75].map((f) => f * course.len);
  return { crystals, pads, orbs, checks };
}

export class Race {
  constructor(courseIndex, opts = {}) {
    this.course = COURSES[courseIndex];
    this.easy = !!opts.easy;
    this.seed = opts.seed ?? 1;
    this.r = rng(this.seed * 977 + courseIndex);
    this.lay = layCourse(this.course, this.seed + courseIndex * 31);
    this.time = this.course.time + (this.easy ? 15 : 0);
    this.t = 0;
    this.state = 'count'; // count -> run -> won (the run can only end by reaching the summit)
    this.lanterns = false; // the summit lanterns light at course.time — a celebration, never a deadline
    this.countdown = 3;
    this.events = [];
    this.runners = RACERS.map((rc, i) => ({
      id: rc.id,
      me: i === 0,
      s: 0,
      x: [0, -2.2, 2.2, -0.9][i],
      want: [0, -2.2, 2.2, -0.9][i],
      score: 0,
      lives: 3,
      down: 0,
      safe: 0,
      boost: 0,
      wind: 0,
      shield: 0,
      pace: i === 0 ? 1 : this.course.rival * [1, 0.99, 0.965, 0.98][i] * (this.easy ? 0.9 : 1),
      finished: 0,
      dodge: new Set(),
    }));
    this.me = this.runners[0];
    this.hazards = [];
    this.nextHazard = 50;
    this.hid = 0;
    this.lastRank = 1;
    this.place = 0;
    // Abbas wind gusts (own rng stream so the frozen courses' hazard sequence is untouched)
    this.gust = null;
    this.gustNext = 5 + rng(this.seed * 57 + courseIndex)() * 4;
    // Sled ride home: only on a peak's final course. After the summit the child turns round and
    // sleds SLED_LEN metres back down, steering through a line of home crystals (+5 each).
    // No hazards, no hearts — just a fast, happy ride to base camp.
    this.sledHome = isPeakFinal(this.course);
    this.sledGot = 0;
    this.sledLay = [];
    if (this.sledHome) {
      const sr = rng(this.seed * 131 + courseIndex * 7 + 5);
      for (let s = this.course.len - 16; s > this.course.len - SLED_LEN + 10; s -= 8 + sr() * 5) {
        this.sledLay.push({ s, x: LANES[Math.floor(sr() * LANES.length)], got: false });
      }
    }
  }

  get remaining() { return Math.max(0, this.time - this.t); }

  /** The child drags: [x] is where to run (metres, clamped to the run). */
  steer(x) { this.me.want = Math.max(-HALF + 0.4, Math.min(HALF - 0.4, x)); }

  rankOf(rn) {
    const sorted = [...this.runners].sort((a, b) => (b.finished && a.finished ? a.finished - b.finished : b.finished ? 1 : a.finished ? -1 : b.s - a.s));
    return sorted.indexOf(rn) + 1;
  }

  _emit(type, data = {}) { this.events.push({ type, ...data }); }

  step(dt) {
    this.events = [];
    if (this.state === 'count') {
      const before = Math.ceil(this.countdown);
      this.countdown -= dt;
      if (Math.ceil(this.countdown) !== before && this.countdown > 0) this._emit('count', { n: Math.ceil(this.countdown) });
      if (this.countdown <= 0) { this.state = 'run'; this._emit('go'); }
      return this.events;
    }
    if (this.state === 'sled') {
      // the ride home: steer as usual, slide down, gather the home crystals; then the race is won
      const me = this.me;
      me.x += (me.want - me.x) * Math.min(1, dt * 12);
      me.s -= SLED_SPEED * dt;
      for (const cr of this.sledLay) {
        if (!cr.got && Math.abs(cr.s - me.s) < 1.4 && Math.abs(cr.x - me.x) < 0.95) {
          cr.got = true;
          this.sledGot++;
          me.score += 5;
          this._emit('sledcrystal', { x: cr.x, s: cr.s });
        }
      }
      if (me.s <= this.course.len - SLED_LEN) { this.state = 'won'; this._emit('finish', { place: this.place }); }
      return this.events;
    }
    if (this.state !== 'run') return this.events;
    this.t += dt;
    const c = this.course;
    // Abbas wind gusts: every so often the mountain wind shoves every runner sideways for a
    // couple of seconds. It can never end a run — it is a wobble to steer against, rivals too.
    if (c.gusts) {
      if (this.gust) {
        this.gust.left -= dt;
        for (const rn of this.runners) if (!rn.finished && rn.down <= 0) rn.x = Math.max(-HALF + 0.4, Math.min(HALF - 0.4, rn.x + this.gust.dir * 8 * dt)); // strong enough to beat the steering pull (~0.5 m wobble for the child, more for rivals)
        if (this.gust.left <= 0) this.gust = null;
      } else if ((this.gustNext -= dt) <= 0) {
        this.gust = { dir: this.r() < 0.5 ? -1 : 1, left: 2.2 };
        this.gustNext = 7 + this.r() * 5;
        this._emit('gust', { dir: this.gust.dir });
      }
    }
    // rolling things: spawned up the slope ahead of the leader of the child and the rivals near them
    if (this.me.s + 70 > this.nextHazard && this.nextHazard < c.len - 25) {
      const lane = this._hazardLane();
      const kind = this.r() < c.logs ? 'log' : this.r() < 0.5 ? 'boulder' : 'snowball';
      const v = (c.speed[0] + this.r() * (c.speed[1] - c.speed[0])) * (this.easy ? 0.7 : 1);
      const rad = kind === 'log' ? 0.55 : kind === 'boulder' ? 0.75 + this.r() * 0.25 : 0.6 + this.r() * 0.25;
      const x = kind === 'log' ? Math.max(-HALF + 1.4, Math.min(HALF - 1.4, lane)) : lane;
      this.hazards.push({ id: ++this.hid, kind, s: this.nextHazard, x, v, r: rad, half: kind === 'log' ? 1.35 : rad, roll: 0 });
      this.nextHazard += (c.gap[0] + this.r() * (c.gap[1] - c.gap[0])) * (this.easy ? 1.5 : 1);
      // sometimes two at once in different lanes (never closing every lane)
      if (!this.easy && this.r() < 0.3 && this.course.id > 1) {
        const other = LANES.filter((l) => Math.abs(l - x) > 2.5);
        const ox = other[Math.floor(this.r() * other.length)];
        this.hazards.push({ id: ++this.hid, kind: 'snowball', s: this.nextHazard - 8, x: ox, v: v * 0.9, r: 0.75, half: 0.75, roll: 0 });
      }
      this._emit('spawn');
    }
    for (const hz of this.hazards) { hz.s -= hz.v * dt; hz.roll += (hz.v * dt) / hz.r; }
    this.hazards = this.hazards.filter((hz) => hz.s > -20 && hz.s > this.runners.reduce((m, rn) => Math.min(m, rn.s), Infinity) - 25);
    for (const rn of this.runners) this._move(rn, dt);
    // overtakes (the child passing a rival)
    const rank = this.rankOf(this.me);
    if (rank < this.lastRank && this.me.s > 15 && !this.me.finished) { this.me.score += 20; this._emit('overtake', { rank }); }
    this.lastRank = rank;
    if (!this.lanterns && this.t >= this.time) { this.lanterns = true; this.me.lives = 3; this._emit('lanterns'); }
    if (this.me.finished && this.state === 'run') {
      this.place = this.rankOf(this.me);
      if (this.sledHome) { this.state = 'sled'; this._emit('sledstart', { place: this.place }); }
      else { this.state = 'won'; this._emit('finish', { place: this.place }); }
    }
    return this.events;
  }

  _hazardLane() {
    // aim at the lanes near the child half of the time (so dodging matters), otherwise anywhere
    if (this.r() < 0.55) {
      const near = LANES.filter((l) => Math.abs(l - this.me.x) < 2.2);
      return near[Math.floor(this.r() * near.length)];
    }
    return LANES[Math.floor(this.r() * LANES.length)];
  }

  _move(rn, dt) {
    if (rn.finished) { rn.s += RUN * 0.3 * dt; return; }
    rn.safe = Math.max(0, rn.safe - dt);
    rn.boost = Math.max(0, rn.boost - dt);
    rn.wind = Math.max(0, rn.wind - dt);
    rn.shield = Math.max(0, rn.shield - dt);
    if (rn.down > 0) {
      rn.down -= dt;
      if (rn.down <= 0) { rn.safe = 1.6; if (rn.me) this._emit('up'); }
      return;
    }
    if (!rn.me) this._ai(rn);
    // steering is quick but smooth
    const k = Math.min(1, dt * (rn.me ? 12 : 5));
    rn.x += (rn.want - rn.x) * k;
    const mult = (rn.boost > 0 ? BOOST : 1) * (rn.wind > 0 ? TAILWIND : 1);
    rn.s += RUN * rn.pace * mult * dt;
    if (rn.s >= this.course.len) { rn.s = this.course.len; rn.finished = this.t; if (rn.me) this._emit('summit'); return; }
    // pick-ups (rivals collect crystals too, for their score)
    for (const cr of this.lay.crystals) {
      if (Math.abs(cr.s - rn.s) < 0.9 && Math.abs(cr.x - rn.x) < 0.75) {
        if (rn.me && !cr.got) { cr.got = true; rn.score += 10; this._emit('crystal', { x: cr.x, s: cr.s }); }
        else if (!rn.me && !cr[`g_${rn.id}`]) { cr[`g_${rn.id}`] = true; rn.score += 10; }
      }
    }
    for (const p of this.lay.pads) {
      if (Math.abs(p.s - rn.s) < 1.1 && Math.abs(p.x - rn.x) < 0.95 && rn.boost < 1.3) { rn.boost = 1.5; if (rn.me) this._emit('boost'); }
    }
    for (const o of this.lay.orbs) {
      if (!o.got && Math.abs(o.s - rn.s) < 1 && Math.abs(o.x - rn.x) < 0.9 && rn.me) {
        o.got = true;
        if (o.kind === 'tailwind') rn.wind = 4;
        else rn.shield = 6;
        this._emit(o.kind);
      }
    }
    // rolling things
    for (const hz of this.hazards) {
      const ds = Math.abs(hz.s - rn.s);
      const dx = Math.abs(hz.x - rn.x);
      const reach = hz.half + 0.32;
      if (ds < hz.r * 0.8 + 0.3 && dx < reach) {
        if (rn.safe > 0 || hz[`hit_${rn.id}`]) continue;
        hz[`hit_${rn.id}`] = true;
        if (rn.shield > 0) { rn.shield = 0; rn.safe = 1; if (rn.me) this._emit('blocked', { kind: hz.kind }); continue; }
        rn.down = DOWN_TIME;
        rn.s = Math.max(0, rn.s - PUSH_BACK);
        rn.boost = 0;
        rn.wind = 0;
        if (rn.me) {
          if (!this.easy) rn.lives = Math.max(0, rn.lives - 1);
          this._emit('wipeout', { kind: hz.kind, lives: rn.lives });
        }
      } else if (rn.me && ds < 1.2 && dx < reach + 1.1 && hz.s < rn.s && !rn.dodge.has(hz.id) && !hz[`hit_${rn.id}`]) {
        rn.dodge.add(hz.id);
        rn.score += 5;
        this._emit('dodge');
      }
    }
  }

  /** Rivals: run their lane, step aside from rolling things most of the time, drift to crystals and pads. */
  _ai(rn) {
    const threat = this.hazards.find((hz) => hz.s > rn.s && hz.s - rn.s < 16 && Math.abs(hz.x - rn.x) < hz.half + 0.9);
    if (threat) {
      if (rn.sees === undefined || rn.sees !== threat.id) {
        rn.sees = threat.id;
        rn.notice = this.r() < (this.easy ? 0.75 : 0.85); // they miss one now and then
      }
      if (rn.notice) {
        const left = threat.x - threat.half - 1;
        const right = threat.x + threat.half + 1;
        rn.want = Math.abs(left - rn.x) < Math.abs(right - rn.x) && left > -HALF + 0.4 ? left : right < HALF - 0.4 ? right : left;
      }
      return;
    }
    const goal = this.lay.crystals.find((cr) => cr.s > rn.s + 2 && cr.s < rn.s + 14 && !cr[`g_${rn.id}`]);
    if (goal) rn.want = goal.x;
  }
}

/** Progress kept per child: courses unlocked, best place per course, crystals in total, sound off/on. */
export function normalizeSave(s) {
  const o = s && typeof s === 'object' ? s : {};
  const best = {};
  if (o.best && typeof o.best === 'object') for (const [k, v] of Object.entries(o.best)) if (Number(v) >= 1 && Number(v) <= 4) best[k] = Math.round(Number(v));
  return {
    unlocked: Math.max(1, Math.min(COURSES.length, Math.max(Math.round(Number(o.unlocked) || 1), ...Object.keys(best).map((k) => Number(k) + 1)))), // a course won opens the next one
    best,
    crystals: Math.max(0, Math.min(999999, Math.round(Number(o.crystals) || 0))),
    muted: !!o.muted,
  };
}
