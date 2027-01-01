// «سباق السباحة العجيب» — the rules with no drawing. Twelve Egyptian waters, each a cup of four legs (about three
// minutes): open-water SWIM (stroke on the whistle, dive under noodles, leap floating walls), wild RAPIDS (rocks, logs,
// whirlpools, drops), sky SLIDE (ride the half-pipe, boost pads, giant jumps with flips) and coral DIVE (swim up and
// down, collect air bubbles and pearls, swim through hoops). Every leg gives points by place; the level is the total.
// Nobody is ever eliminated. Deterministic with a seed so a robot can play every level.

export const HALF = 7; // course half width on the water
export const TROUGH = 4.6; // how far a rider can climb the slide's walls
export const FLOOR = -8; // the deepest a diver goes
export const POINTS = [10, 8, 6, 5, 4, 3];
const PERFECT = 0.11; // seconds from the beat
const GOOD = 0.22;
const LEAP_T = 0.95;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

/** Per leg kind: own cruise speed, top speed and the pace an average rival keeps. */
export const KIND = {
  swim: { cruise: 5.4, vmax: 13, pace: 7.9 },
  rapids: { cruise: 7.2, vmax: 15, pace: 9.4 },
  slide: { cruise: 15, vmax: 27, pace: 17.4 },
  dive: { cruise: 5.6, vmax: 12, pace: 7.4 },
};

const STRETCH = { swim: 1.45, rapids: 1.3, slide: 1.3, dive: 1.5 }; // a strong player takes about 45 s a leg
const L = (kind, len, features) => ({ kind, len: Math.round(len * STRETCH[kind]), features });
// feature mixes: each level leg lists the set pieces it is made of, so no two levels play the same
export const ROUNDS = [
  { id: 1, ar: 'حمّام النيل', en: 'Nile Pool', bpm: 100, legs: [
    L('swim', 340, ['shells', 'buoys', 'boost', 'wave', 'shells', 'ring']),
    L('slide', 780, ['shells', 'boost', 'shells', 'jump', 'ducks']),
    L('swim', 340, ['noodle', 'shells', 'wall', 'boost', 'buoys']),
    L('dive', 280, ['pearls', 'hoops', 'bubbles', 'pillars', 'pearls'])] },
  { id: 2, ar: 'بركة الفيوم', en: 'Faiyum Pool', bpm: 102, legs: [
    L('slide', 800, ['shells', 'jump', 'boost', 'ducks', 'splashpad']),
    L('swim', 340, ['wheel', 'lily', 'shells', 'buoys', 'wave']),
    L('rapids', 420, ['rocks', 'shells', 'falls', 'boost']),
    L('slide', 760, ['jump', 'shells', 'jump', 'boost'])] },
  { id: 3, ar: 'بحيرة قارون', en: 'Qarun Lake', bpm: 104, legs: [
    L('swim', 350, ['lily', 'lily', 'shells', 'buoys', 'ring']),
    L('dive', 300, ['pearls', 'weeds', 'jelly', 'bubbles', 'turtle']),
    L('rapids', 420, ['logs', 'rocks', 'shells', 'whirl']),
    L('swim', 340, ['noodle', 'lily', 'wall', 'boost', 'shells'])] },
  { id: 4, ar: 'عيون موسى', en: 'Moses Springs', bpm: 106, legs: [
    L('rapids', 430, ['geyser', 'rocks', 'shells', 'falls']),
    L('slide', 780, ['ducks', 'shells', 'jump', 'splashpad', 'boost']),
    L('swim', 340, ['geyser', 'geyser', 'shells', 'noodle', 'ring']),
    L('dive', 300, ['pillars', 'pearls', 'pillars', 'bubbles', 'hoops'])] },
  { id: 5, ar: 'جزيرة أسوان', en: 'Aswan Island', bpm: 108, legs: [
    L('rapids', 440, ['rocks', 'falls', 'rocks', 'shells', 'whirl', 'logs']),
    L('swim', 350, ['boats', 'shells', 'buoys', 'wave', 'boost']),
    L('slide', 800, ['jump', 'boost', 'shells', 'ducks', 'jump']),
    L('rapids', 420, ['falls', 'logs', 'shells', 'boost', 'falls'])] },
  { id: 6, ar: 'البحر الأحمر', en: 'Red Sea', bpm: 108, legs: [
    L('dive', 320, ['pearls', 'pillars', 'hoops', 'bubbles', 'turtle']),
    L('swim', 350, ['wave', 'shells', 'buoys', 'wave', 'ring']),
    L('dive', 320, ['jelly', 'pearls', 'current', 'bubbles', 'hoops']),
    L('slide', 780, ['splashpad', 'shells', 'jump', 'boost', 'ducks'])] },
  { id: 7, ar: 'كورنيش إسكندرية', en: 'Alexandria Sea', bpm: 110, legs: [
    L('swim', 360, ['wave', 'wave', 'boats', 'shells', 'ring']),
    L('slide', 800, ['jump', 'shells', 'boost', 'jump', 'ducks']),
    L('dive', 300, ['weeds', 'pearls', 'current', 'bubbles', 'pillars']),
    L('swim', 360, ['wave', 'wall', 'wave', 'buoys', 'boost', 'shells'])] },
  { id: 8, ar: 'واحة سيوة', en: 'Siwa Oasis', bpm: 110, legs: [
    L('slide', 820, ['splashpad', 'jump', 'shells', 'jump', 'boost']),
    L('swim', 350, ['salt', 'shells', 'salt', 'wall', 'geyser']),
    L('dive', 320, ['salt', 'pearls', 'pillars', 'bubbles', 'hoops']),
    L('slide', 780, ['ducks', 'boost', 'shells', 'jump', 'splashpad'])] },
  { id: 9, ar: 'نيل الأقصر', en: 'Luxor Nile', bpm: 112, legs: [
    L('swim', 360, ['boats', 'lily', 'shells', 'noodle', 'boost']),
    L('rapids', 440, ['whirl', 'rocks', 'shells', 'logs', 'falls']),
    L('slide', 820, ['jump', 'shells', 'ducks', 'boost', 'jump', 'splashpad']),
    L('swim', 350, ['noodle', 'noodle', 'wall', 'shells', 'ring'])] },
  { id: 10, ar: 'راس محمد', en: 'Ras Mohammed', bpm: 112, legs: [
    L('dive', 330, ['turtle', 'pearls', 'hoops', 'bubbles', 'weeds']),
    L('dive', 330, ['jelly', 'pillars', 'current', 'bubbles', 'pearls', 'jelly']),
    L('rapids', 440, ['roots', 'rocks', 'shells', 'whirl', 'boost']),
    L('slide', 800, ['shells', 'jump', 'splashpad', 'jump', 'boost'])] },
  { id: 11, ar: 'بحيرة ناصر', en: 'Lake Nasser', bpm: 114, legs: [
    L('slide', 840, ['jump', 'boost', 'shells', 'jump', 'ducks']),
    L('swim', 360, ['boats', 'wave', 'shells', 'wall', 'noodle', 'ring']),
    L('dive', 330, ['pillars', 'jelly', 'pearls', 'bubbles', 'current', 'pillars']),
    L('slide', 820, ['splashpad', 'shells', 'jump', 'boost', 'ducks', 'jump'])] },
  { id: 12, ar: 'نهائي ليل الغردقة', en: 'Hurghada Night Final', bpm: 116, legs: [
    L('swim', 360, ['wave', 'noodle', 'shells', 'wall', 'geyser', 'boost']),
    L('slide', 840, ['jump', 'shells', 'jump', 'ducks', 'boost', 'splashpad']),
    L('dive', 340, ['jelly', 'hoops', 'pearls', 'bubbles', 'turtle', 'pillars']),
    L('slide', 860, ['jump', 'boost', 'shells', 'jump', 'jump', 'ducks'])] },
];

/** Stamp album: one stamp per level, with one true, simple fact about its real place (display only). */
const S = (roundId, icon, ar, en) => {
  const r = { roundId, icon, fact: { ar, en } };
  const n = ROUNDS[roundId - 1];
  r.hint = { ar: `خلّص سباق ${n.ar} عشان تختم الختم ده!`, en: `Finish the ${n.en} race to earn this stamp!` };
  return r;
};
export const STAMPS = [
  S(1, '🌊', 'نهر النيل بيجري في مصر من الجنوب للشمال، وبيصب في البحر المتوسط.', 'The Nile flows through Egypt from south to north, into the Mediterranean Sea.'),
  S(2, '💦', 'الفيوم واحة خضرا مشهورة بشلالات وادي الريان الجميلة.', 'Faiyum is a green oasis famous for the pretty Wadi El Rayan waterfalls.'),
  S(3, '🦩', 'بحيرة قارون في الفيوم من أقدم البحيرات الطبيعية في مصر، وطيور النحام بتيجي تعيش عندها.', "Lake Qarun in Faiyum is one of Egypt's oldest natural lakes, and flamingos come to live by it."),
  S(4, '🌴', 'عيون موسى في سيناء عيون مياه طبيعية وسط النخل، قريب من قناة السويس.', 'Moses Springs in Sinai are natural springs among palm trees, near the Suez Canal.'),
  S(5, '⛵', 'أسوان مدينة في جنوب مصر على النيل، مشهورة بجزرها ومراكبها الشراعية البيضا.', 'Aswan is a city in the south of Egypt on the Nile, famous for its islands and white sailboats.'),
  S(6, '🪸', 'البحر الأحمر مشهور بشعابه المرجانية الملونة وأسماكه الكتير الملونة.', 'The Red Sea is famous for its colourful coral reefs and its many colourful fish.'),
  S(7, '🗼', 'إسكندرية على البحر المتوسط، وكان فيها زمان منارة من أشهر منارات العالم.', 'Alexandria is on the Mediterranean Sea, and long ago it had one of the most famous lighthouses in the world.'),
  S(8, '🧂', 'واحة سيوة في الصحرا الغربية، مشهورة ببحيرات الملح والتمر.', 'Siwa Oasis in the Western Desert is famous for its salt lakes and dates.'),
  S(9, '🏛️', 'في الأقصر معبد الكرنك الكبير، وأعمدته العالية جنب نهر النيل.', 'Luxor has the great Karnak temple, with its tall columns beside the Nile.'),
  S(10, '🐢', 'راس محمد أول محمية طبيعية في مصر، في جنوب سينا، ومليانة شعاب مرجانية.', "Ras Mohammed in South Sinai was Egypt's first nature reserve, full of coral reefs."),
  S(11, '🛶', 'بحيرة ناصر بحيرة كبيرة جدًا اتكوّنت بعد بناء السد العالي في أسوان.', 'Lake Nasser is a very big lake made when the High Dam was built at Aswan.'),
  S(12, '🐠', 'الغردقة مدينة على البحر الأحمر، الناس بتروحها تشوف السمك الملون والمرجان.', 'Hurghada is a Red Sea city where people go to see colourful fish and coral.'),
];

/** The other swimmers: animal friends (the same ones on the game's poster, plus two more). */
export const SWIMMERS = [
  { kind: 'otter', ar: 'أنت', en: 'You', cap: 0xff5aa0 },
  { kind: 'seal', ar: 'فقمة', en: 'Sealy', cap: 0xe8342a },
  { kind: 'duck', ar: 'بطّوطة', en: 'Ducky', cap: 0x2a8ae8 },
  { kind: 'frog', ar: 'ضفضوع', en: 'Froggy', cap: 0xff8a2a },
  { kind: 'penguin', ar: 'بطريق', en: 'Pingo', cap: 0xffd23a },
  { kind: 'beaver', ar: 'قندس', en: 'Benny', cap: 0x8a4ae8 },
];

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

/** Lays one leg's set pieces out along its length (s = metres from the start). */
export function buildCourse(leg, rand) {
  const c = {
    buoys: [], noodles: [], walls: [], waves: [], lilies: [], boosts: [], rings: [], shells: [], geysers: [], boats: [],
    rocks: [], logs: [], whirls: [], falls: [], wheels: [],
    jumps: [], airRings: [], ducks: [], pads: [],
    pillars: [], jellies: [], hoops: [], bubbles: [], turtles: [], currents: [], weeds: [],
  };
  const dive = leg.kind === 'dive';
  const slide = leg.kind === 'slide';
  const W = slide ? TROUGH - 1.2 : HALF - 1.6;
  const side = () => (rand() < 0.5 ? -1 : 1);
  const rx = () => (rand() * 2 - 1) * W;
  const ry = () => FLOOR + 1.6 + rand() * 5.4;
  const line = (s, n, step, x0, x1, y0 = 0, y1 = 0) => {
    for (let k = 0; k < n; k++) {
      const f = n > 1 ? k / (n - 1) : 0;
      c.shells.push({ s: s + k * step, x: x0 + (x1 - x0) * f + Math.sin(f * Math.PI * 2) * (slide ? 1 : 0.6), y: y0 + (y1 - y0) * f, got: false });
    }
  };
  const make = {
    shells: (s) => { line(s, 6, slide ? 4.5 : 2.6, rx(), rx()); },
    pearls: (s) => { line(s, 7, 2.4, rx(), rx(), ry(), ry()); },
    buoys: (s) => { const gap = rx() * 0.7; for (const k of [-1, 1]) c.buoys.push({ s: s + (k + 1) * 3, x: clamp(gap + k * 3, -W, W), r: 0.85 }); c.buoys.push({ s: s + 8, x: rx(), r: 0.85 }); line(s, 3, 3, gap, gap); },
    boost: (s) => { const x = rx() * 0.8; c.boosts.push({ s, x }); line(s + 5, 3, slide ? 5 : 3, x, x); },
    ring: (s) => { c.rings.push({ s, x: rx(), got: false }); },
    wave: (s) => { c.waves.push({ s, len: 16 }); line(s + 2, 4, 3, rx(), rx()); },
    noodle: (s) => { c.noodles.push({ s: s + 6, x: rx() * 0.5, len: 4, w: side() * (1.1 + rand() * 0.5), a: rand() * 6 }); },
    wall: (s) => { const full = rand() < 0.4; const k = side(); c.walls.push({ s: s + 6, x0: full || k < 0 ? -HALF : -2.4, x1: full || k > 0 ? HALF : 2.4 }); line(s + 8, 3, 2, 0, 0); },
    lily: (s) => { for (let k = 0; k < 3; k++) c.lilies.push({ s: s + k * 5, x: clamp((k - 1) * 3.2 * side(), -W, W) }); },
    geyser: (s) => { c.geysers.push({ s: s + 5, x: rx(), t: rand() * 3 }); line(s + 8, 3, 2.4, rx(), rx()); },
    salt: (s) => { for (let k = 0; k < 3; k++) { if (dive) c.pillars.push({ s: s + k * 6, x: (k - 1) * 4, top: FLOOR + 2 + rand() * 3, r: 0.8, salt: true }); else c.buoys.push({ s: s + k * 5, x: rx(), r: 0.85, salt: true }); } line(s + 2, 4, 3, rx(), rx(), ry(), ry()); },
    boats: (s) => { c.boats.push({ s: s + 8, x: side() * (2 + rand() * 2.5), r: 1.5 }); line(s + 4, 4, 3, 0, 0); },
    wheel: (s) => { c.wheels.push({ s: s + 6, x: side() * 2.5, len: 3.4, w: 1.1 * side(), a: rand() * 6 }); },
    rocks: (s) => { for (let k = 0; k < 3; k++) c.rocks.push({ s: s + k * 5.5, x: rx(), r: 0.9 + rand() * 0.4 }); line(s + 2, 3, 3, rx(), rx()); },
    logs: (s) => { const k = side(); c.logs.push({ s: s + 6, x0: k < 0 ? -HALF : -1, x1: k > 0 ? HALF : 1 }); line(s + 9, 3, 2.4, rx(), rx()); },
    roots: (s) => { const k = side(); c.logs.push({ s: s + 4, x0: k < 0 ? -HALF : 1.5, x1: k > 0 ? HALF : -1.5, root: true }); c.logs.push({ s: s + 12, x0: k > 0 ? -HALF : 1.5, x1: k < 0 ? HALF : -1.5, root: true }); },
    whirl: (s) => { const x = rx() * 0.6; c.whirls.push({ s: s + 6, x, r: 2.6 }); c.shells.push({ s: s + 6, x, y: 0, got: false }); line(s + 10, 3, 2, x, x); },
    falls: (s) => { c.falls.push({ s: s + 4 }); line(s + 7, 5, 2.2, rx(), rx(), 1.2, 0.4); },
    jump: (s) => { const gap = 16 + rand() * 8; c.jumps.push({ s: s + 4, gap }); const x = rx() * 0.7; c.airRings.push({ s: s + 4 + gap * 0.55, x, got: false }); line(s + gap + 12, 3, 4, x, 0); },
    ducks: (s) => { for (let k = 0; k < 2; k++) c.ducks.push({ s: s + k * 11, x: rx(), r: 0.8 }); line(s + 3, 3, 4, rx(), rx()); },
    splashpad: (s) => { c.pads.push({ s, len: 14, x: side() * 1.8 }); line(s, 4, 4, side() * -2, 0); },
    hoops: (s) => { const x = rx(); const y = ry(); for (let k = 0; k < 3; k++) c.hoops.push({ s: s + k * 7, x: clamp(x + (k - 1) * 1.6, -W, W), y: clamp(y + Math.sin(k * 2) * 1.2, FLOOR + 1.6, -1.4), got: false }); },
    pillars: (s) => { const gap = rx() * 0.6; for (const k of [-1, 1]) c.pillars.push({ s: s + 6, x: clamp(gap + k * (3 + rand()), -W, W), top: -1.5 - rand() * 2, r: 1 }); c.pillars.push({ s: s + 14, x: rx(), top: -3.5 - rand() * 2, r: 1.2 }); line(s, 5, 3.4, gap, gap, ry(), ry()); },
    jelly: (s) => { for (let k = 0; k < 3; k++) c.jellies.push({ s: s + k * 5, x: rx(), y0: -4.5 + rand(), amp: 2.4, ph: rand() * 6, r: 0.75 }); line(s + 2, 3, 4, rx(), rx(), -2, -6); },
    bubbles: (s) => { c.bubbles.push({ s: s + 4, x: rx(), y: ry(), got: false }); line(s + 6, 3, 2.6, rx(), rx(), ry(), ry()); },
    turtle: (s) => { c.turtles.push({ s: s + 10, x: rx() * 0.6, y: -3 - rand() * 3, got: false }); line(s + 14, 5, 2.4, 0, 0, -4, -4); },
    current: (s) => { const x = rx(); const y = ry(); c.currents.push({ s, len: 18, x, y }); line(s + 2, 6, 3, x, x, y, y); },
    weeds: (s) => { for (let k = 0; k < 4; k++) c.weeds.push({ s: s + k * 4, x: rx(), h: 2.5 + rand() * 3 }); line(s, 5, 3, rx(), rx(), -3, -2); },
  };
  const gap = slide ? 46 : dive ? 24 : 26;
  const end = leg.len - (slide ? 60 : 24);
  let k = 0;
  for (let s = slide ? 45 : 22; s < end; s += gap + rand() * 5, k++) {
    const name = leg.features[k % leg.features.length];
    make[name](s);
  }
  // divers always meet air: a big bubble at least every 75 m
  if (dive) for (let s = 55; s < leg.len - 20; s += 72) c.bubbles.push({ s, x: rx() * 0.6, y: -3 - rand() * 2, got: false });
  return c;
}

export class Race {
  /** One leg. opts: { level (0..11), leg (0..3), easy, seed } */
  constructor(opts = {}) {
    this.level = ROUNDS[opts.level ?? 0];
    this.li = opts.level ?? 0;
    this.legIndex = opts.leg ?? 0;
    this.leg = this.level.legs[this.legIndex];
    this.kind = this.leg.kind;
    this.k = KIND[this.kind];
    this.len = this.leg.len;
    this.easy = !!opts.easy;
    this.rand = rng((opts.seed ?? 6) * 31 + this.li * 7 + this.legIndex + 1);
    this.course = buildCourse(this.leg, rng((this.li + 1) * 977 + this.legIndex * 131 + 5)); // the course is the same every visit
    this.beat = 60 / this.level.bpm;
    this.time = 0;
    this.state = 'start';
    this.countT = 3;
    this.events = [];
    this.finished = 0;
    const n = SWIMMERS.length;
    // rivals get quicker through the tour; each has its own small edge so the field spreads out
    const base = 0.9 + this.li * 0.009 - (this.easy ? 0.07 : 0);
    this.swimmers = SWIMMERS.map((sw, k) => ({
      id: k, ...sw, isPlayer: k === 0,
      x: ((k === 0 ? 2.5 : k <= 2 ? k - 1 : k) - (n - 1) / 2) * (this.kind === 'slide' ? 1.3 : 2.1), s: 0, y: this.kind === 'dive' ? -3 : 0,
      v: 0, air: 0, airDur: 0, airS: 0, dive: false, breath: 1, surfacing: false, stun: 0, grace: 0, ring: 0, meter: 0, turbo: 0,
      done: false, place: 0, rank: k + 1, trick: 0, flips: 0, lastAct: -9, strokeT: 0,
      pace: base + (k === 0 ? 0 : (k - 3) * 0.018) + this.rand() * 0.035, lane: (this.rand() * 2 - 1) * 4, laneT: 0,
    }));
    this.player = this.swimmers[0];
    if (this.easy) this.player.ring = 1;
    this.perfects = 0;
    this.combo = 0;
    this.bonks = 0;
    this.coins = 0;
    this.order = [...this.swimmers];
  }

  beatOffset(t = this.time) {
    const ph = t / this.beat;
    return (ph - Math.round(ph)) * this.beat;
  }

  /** The big button: stroke (water), flip or turbo (slide), kick (dive). */
  act() {
    const p = this.player;
    if (this.state !== 'race' || p.done || p.stun > 0) return null;
    if (this.kind === 'slide') {
      if (p.air > 0) {
        if (p.trick > 0.05) return null;
        p.trick = 0.55;
        this.events.push({ type: 'flip' });
        return 'flip';
      }
      if (p.meter >= 0.34) { p.meter -= 0.34; p.turbo = 1.4; p.v = Math.min(this.k.vmax, p.v + 5); this.events.push({ type: 'turbo' }); return 'turbo'; }
      return null;
    }
    if (this.kind === 'dive') {
      if (this.time - p.lastAct < 0.42 || p.surfacing) return null;
      p.lastAct = this.time;
      p.v = Math.min(this.k.vmax, p.v + 2.2);
      p.strokeT = 0.45;
      this.events.push({ type: 'kick' });
      return 'kick';
    }
    if (p.air > 0 || this.time - p.lastAct < this.beat * 0.45) return null;
    p.lastAct = this.time;
    const off = Math.abs(this.beatOffset());
    let grade = off <= PERFECT ? 'perfect' : off <= GOOD ? 'good' : 'off';
    if (grade === 'off' && this.easy) grade = 'good';
    p.v = Math.min(this.k.vmax, p.v + (grade === 'perfect' ? 2.6 : grade === 'good' ? 1.8 : 0.6) * (p.dive ? 0.7 : 1));
    p.strokeT = 0.5;
    if (grade === 'perfect') { this.perfects++; this.combo++; this._fill(0.07); } else { this.combo = grade === 'good' ? this.combo : 0; }
    // a good stroke right in front of a floating wall or log leaps over it
    if (grade !== 'off' && !p.dive) {
      for (const w of [...this.course.walls, ...this.course.logs]) {
        const d = w.s - p.s;
        if (d > 0 && d < 4 + p.v * 0.45 && p.x > w.x0 - 0.6 && p.x < w.x1 + 0.6) { this._launch(p, LEAP_T, Math.max(p.v, 6.5)); this.events.push({ type: 'leap' }); break; }
      }
    }
    this.events.push({ type: 'stroke', grade });
    return grade;
  }

  _launch(sw, dur, v) {
    sw.air = dur;
    sw.airDur = dur;
    sw.v = v;
    sw.dive = false;
  }

  /** Shells and perfect strokes fill the super meter; full = a few seconds of super swimming. */
  _fill(a) {
    const p = this.player;
    p.meter = Math.min(1, p.meter + a);
    if (p.meter >= 1 && this.kind !== 'slide') { p.meter = 0; p.turbo = 3; this.events.push({ type: 'super' }); }
  }

  /** input: { x: -1..1, y: -1..1 (dive, +1 = up), dive: bool (hold, on the water) } */
  step(dt, input = {}) {
    const carried = this.events;
    this.events = [];
    if (this.state === 'done') return this.events;
    if (this.state === 'start') {
      const b = Math.ceil(this.countT);
      this.countT -= dt;
      if (Math.ceil(this.countT) !== b && this.countT > 0) this.events.push({ type: 'count', n: Math.ceil(this.countT) });
      if (this.countT <= 0) { this.state = 'race'; this.events.push({ type: 'go' }); for (const s of this.swimmers) s.v = this.k.cruise; }
      return this.events;
    }
    this.events.push(...carried);
    const beatBefore = Math.floor(this.time / this.beat + 0.5);
    this.time += dt;
    if (Math.floor(this.time / this.beat + 0.5) !== beatBefore) this.events.push({ type: 'beat' });
    const c = this.course;
    for (const n of c.noodles) n.a += n.w * dt;
    for (const n of c.wheels) n.a += n.w * dt;
    for (const j of c.jellies) j.y = j.y0 + Math.sin(this.time * 1.3 + j.ph) * j.amp;
    for (const g of c.geysers) g.on = ((this.time + g.t) % 3) < 1.6;
    for (const t of c.turtles) t.s += dt * 2.2;
    for (const sw of this.swimmers) {
      sw.strokeT = Math.max(0, sw.strokeT - dt);
      if (sw.done) { sw.s += sw.v * dt; sw.v = Math.max(1.5, sw.v - dt * 6); sw.air = 0; if (this.kind !== 'dive') sw.y = 0; continue; }
      if (sw.isPlayer) this._player(sw, input, dt); else this._rival(sw, dt);
    }
    this._contacts();
    this._places();
    return this.events;
  }

  _player(p, input, dt) {
    const c = this.course;
    const kind = this.kind;
    const steer = clamp(input.x ?? 0, -1, 1);
    p.stun = Math.max(0, p.stun - dt);
    p.grace = Math.max(0, p.grace - dt);
    p.turbo = Math.max(0, p.turbo - dt);
    p.trick = Math.max(0, p.trick - dt);
    const prev = p.s;
    let target = this.k.cruise * (this.easy ? 1.15 : 1);
    let half = HALF - 0.6;
    if (kind === 'swim' || kind === 'rapids') {
      const want = !!input.dive && p.air <= 0 && p.breath > 0.05;
      if (p.dive !== want) { p.dive = want; this.events.push({ type: want ? 'under' : 'surface' }); }
      if (p.dive) {
        p.breath = Math.max(0, p.breath - dt * 0.28);
        if (p.breath <= 0) { p.dive = false; this.events.push({ type: 'breath' }); }
      } else p.breath = Math.min(1, p.breath + dt * 0.4);
      if (!p.dive && c.waves.some((w) => p.s > w.s && p.s < w.s + w.len)) target += 3.5;
      for (const w of c.whirls) {
        const d = Math.hypot(p.x - w.x, p.s - w.s);
        if (d < w.r && p.air <= 0) { p.x += clamp(w.x - p.x, -1, 1) * dt * 2.2; target *= 0.75; if (!w.hit) { w.hit = true; this.events.push({ type: 'whirl' }); } }
      }
    } else if (kind === 'slide') {
      half = TROUGH;
      if (p.air <= 0) for (const d of c.pads) if (p.s > d.s && p.s < d.s + d.len && Math.abs(p.x - d.x) < 1.8) { target = 9; if (!d.hit) { d.hit = true; this.events.push({ type: 'splashpad' }); } }
    }
    if (p.turbo > 0) target = this.k.vmax * 0.88;
    if (kind === 'dive') {
      half = HALF - 0.8;
      if (!p.surfacing) {
        p.breath = Math.max(0, p.breath - dt * (this.easy ? 0.04 : 0.062));
        p.y = clamp(p.y + clamp(input.y ?? 0, -1, 1) * 4.2 * dt, FLOOR + 0.7, -0.8);
        if (p.breath <= 0) { p.surfacing = true; this.events.push({ type: 'breath' }); }
      } else {
        // out of air: float up gently, breathe, carry on
        p.y = Math.min(-0.2, p.y + dt * 4);
        target *= 0.55;
        if (p.y > -0.6) p.breath = Math.min(1, p.breath + dt * 0.9);
        if (p.breath >= 0.95) { p.surfacing = false; p.y = -1.4; this.events.push({ type: 'gasp' }); }
      }
      for (const u of c.currents) if (p.s > u.s && p.s < u.s + u.len && Math.hypot(p.x - u.x, p.y - u.y) < 1.8) { target += 5; if (!u.hit) { u.hit = true; this.events.push({ type: 'current' }); } }
    }
    const rate = p.v > target ? (p.turbo > 0 ? 1 : 0.45) : kind === 'slide' ? 0.55 : 1.2;
    p.v += (target - p.v) * Math.min(1, dt * rate);
    if (p.stun > 0) p.v = Math.min(p.v, this.k.cruise * 0.35);
    p.s += p.v * dt;
    p.x = clamp(p.x + steer * (kind === 'slide' ? 7.5 : kind === 'dive' ? 5 : 4.6) * dt * (p.stun > 0 ? 0.35 : 1), -half, half);
    // height
    if (p.air > 0) {
      p.air = Math.max(0, p.air - dt);
      const f = 1 - p.air / p.airDur;
      p.y = Math.sin(f * Math.PI) * (kind === 'slide' ? 5 : kind === 'rapids' ? 1.6 : 1.5);
      if (p.air <= 0) {
        p.y = 0;
        if (kind === 'slide') {
          if (p.flips > 0) { p.v = Math.min(this.k.vmax, p.v + 3 + p.flips * 1.5); this._fill(0.2 * p.flips); }
          this.events.push({ type: 'land', flips: p.flips });
          p.flips = 0;
        } else this.events.push({ type: 'splash', x: p.x, s: p.s });
      }
    } else if (kind !== 'dive') p.y = p.dive ? -0.9 : 0;
    if (p.trick > 0 && p.trick <= dt * 1.01 && p.air > 0) p.flips++; // a flip counts once it is finished in the air
    this._things(p, prev);
    if (p.s >= this.len) this._finish(p);
  }

  _near(p, o, r, dy = null) {
    if (Math.abs(o.s - p.s) > r + 2) return false;
    if (dy !== null && Math.abs(dy - p.y) > r + 0.2) return false;
    return Math.hypot(o.x - p.x, o.s - p.s) < r;
  }

  _things(p, prev) {
    const c = this.course;
    const kind = this.kind;
    const dive = kind === 'dive';
    const flat = p.air <= 0;
    c.shells.forEach((h, k) => {
      if (h.got || h.s < prev - 1.5 || h.s > p.s + 1.5) return;
      if (Math.abs(h.x - p.x) > 1.5) return;
      if (dive && Math.abs(h.y - p.y) > 1.5) return;
      h.got = true;
      this.coins++;
      this._fill(0.045);
      this.events.push({ type: 'shell', k, x: h.x, s: h.s, y: h.y });
    });
    c.rings.forEach((r, k) => { if (!r.got && this._near(p, r, 1.4)) { r.got = true; p.ring = 1; this.events.push({ type: 'ring', k }); } });
    for (const b of c.boosts) if (!b.used && flat && this._near(p, b, 1.7)) { b.used = true; p.v = Math.min(this.k.vmax, p.v + (kind === 'slide' ? 6 : 4.5)); this.events.push({ type: 'boost' }); }
    for (const b of c.lilies) if (!b.used && flat && !p.dive && this._near(p, b, 1.5)) { b.used = true; this._launch(p, 0.8, Math.min(this.k.vmax, p.v + 2.5)); this.events.push({ type: 'hop' }); }
    for (const g of c.geysers) if (g.on && flat && !p.dive && this._near(p, g, 1.5)) { this._launch(p, 1.2, Math.min(this.k.vmax, p.v + 3)); this.events.push({ type: 'geyser' }); }
    for (const f of c.falls) if (prev < f.s && p.s >= f.s) { this._launch(p, 0.9, Math.max(p.v, 8)); this.events.push({ type: 'falls' }); }
    for (const j of c.jumps) if (prev < j.s && p.s >= j.s) { this._launch(p, 1.6, Math.max(p.v, (j.gap + 5) / 1.6)); p.flips = 0; this.events.push({ type: 'jump' }); }
    c.airRings.forEach((r, k) => { if (!r.got && prev < r.s && p.s >= r.s && p.air > 0 && Math.abs(p.x - r.x) < 1.7) { r.got = true; this.coins += 3; p.v = Math.min(this.k.vmax, p.v + 3); this._fill(0.2); this.events.push({ type: 'airring', k }); } });
    c.hoops.forEach((h, k) => { if (!h.got && prev < h.s && p.s >= h.s && Math.hypot(h.x - p.x, h.y - p.y) < 1.5) { h.got = true; p.v = Math.min(this.k.vmax, p.v + 3); this._fill(0.12); this.events.push({ type: 'hoop', k }); } });
    c.bubbles.forEach((b, k) => { if (!b.got && this._near(p, b, 1.7, b.y)) { b.got = true; p.breath = 1; this.events.push({ type: 'bubble', k }); } });
    c.turtles.forEach((t, k) => { if (!t.got && this._near(p, t, 2.2, t.y)) { t.got = true; p.turbo = 2.4; p.v = Math.min(this.k.vmax, p.v + 4); this.events.push({ type: 'turtle', k }); } });
    // bumps
    const bump = (why, o) => this._bonk(p, why, Math.sign(p.x - o.x) || 1);
    if (flat) {
      for (const b of c.buoys) if (this._near(p, b, b.r + 0.4) && !p.dive) bump('buoy', b);
      for (const b of c.boats) if (this._near(p, b, b.r + 0.5) && !p.dive) bump('boat', b);
      for (const b of c.rocks) if (this._near(p, b, b.r + 0.35)) bump('rock', b);
      for (const b of c.ducks) if (this._near(p, b, b.r + 0.5)) bump('duck', b);
    }
    for (const n of [...c.noodles, ...c.wheels]) {
      if (p.dive || !flat || Math.abs(p.s - n.s) > n.len + 1) continue;
      if (segDist(n.x, n.s, n.x + Math.cos(n.a) * n.len, n.s + Math.sin(n.a) * n.len, p.x, p.s) < 0.55) bump('noodle', n);
    }
    for (const w of [...c.walls, ...c.logs]) {
      if (!flat || p.dive || p.s < w.s - 0.6 || p.s > w.s + 0.4 || p.x < w.x0 - 0.3 || p.x > w.x1 + 0.3) continue;
      if (p.s < w.s - 0.55) continue;
      if (!w.hit) { w.hit = true; this._bonk(p, 'wall', 0); }
      p.s = Math.max(p.s, w.s + 0.5); // bumps and scrambles over: never stuck
    }
    if (dive) {
      for (const q of c.pillars) if (p.y < q.top + 0.3 && this._near(p, q, q.r + 0.35)) bump('coral', q);
      for (const j of c.jellies) if (this._near(p, j, j.r + 0.4, j.y)) bump('jelly', j);
    }
  }

  _bonk(sw, why, dir) {
    if (sw.stun > 0 || sw.grace > 0) return;
    if (sw.ring > 0) { sw.ring -= 1; sw.grace = 1.2; this.events.push({ type: 'ringSave', why }); return; }
    sw.stun = this.easy ? 0.35 : 0.6;
    sw.grace = 1.4;
    sw.v *= 0.4;
    sw.x = clamp(sw.x + dir * 0.9, -HALF + 0.6, HALF - 0.6);
    this.bonks++;
    this.combo = 0;
    this.events.push({ type: 'bonk', why, x: sw.x, s: sw.s, y: sw.y });
  }

  _rival(sw, dt) {
    const c = this.course;
    const kind = this.kind;
    const p = this.player;
    // rubber band: whoever is far behind tries harder, whoever is far ahead takes it easy
    const band = clamp(1 + ((p.s - sw.s) / (this.k.pace * 12)) * 0.2, 0.9, 1.14);
    let v = this.k.pace * sw.pace * band * (1 + Math.sin(this.time * 0.35 + sw.id * 1.7) * 0.06);
    sw.stun = Math.max(0, sw.stun - dt);
    if (sw.stun > 0) v *= 0.4;
    sw.v += (v - sw.v) * Math.min(1, dt * 1.5);
    const prev = sw.s;
    sw.s += sw.v * dt;
    const half = kind === 'slide' ? TROUGH - 0.6 : HALF - 1;
    sw.laneT -= dt;
    if (sw.laneT <= 0) { sw.laneT = 2 + this.rand() * 3; sw.lane = (this.rand() * 2 - 1) * half; if (this.rand() < 0.08) { sw.stun = 0.6; this.events.push({ type: 'rivalbump', id: sw.id }); } }
    let want = sw.lane;
    for (const list of [c.buoys, c.rocks, c.ducks, c.boats, c.pillars]) {
      for (const b of list) { const d = b.s - sw.s; if (d > -0.5 && d < sw.v * 0.8 && Math.abs(b.x - want) < 1.8) want = b.x + (sw.x > b.x ? 2.2 : -2.2); }
    }
    sw.x = clamp(sw.x + clamp(want - sw.x, -1, 1) * 2.6 * dt, -half, half);
    if (kind === 'dive') {
      const ty = -3.4 + Math.sin(this.time * 0.7 + sw.id * 2.1) * 2.2;
      sw.y += clamp(ty - sw.y, -1, 1) * 2.4 * dt;
      if (this.rand() < dt * 1.2) sw.strokeT = 0.45;
      return this._end(sw);
    }
    // leap and dive for show
    for (const w of [...c.walls, ...c.logs]) if (prev < w.s - 3 && sw.s >= w.s - 3) this._launch(sw, LEAP_T, sw.v);
    for (const j of c.jumps) if (prev < j.s && sw.s >= j.s) { this._launch(sw, 1.6, Math.max(sw.v, (j.gap + 5) / 1.6)); if (this.rand() < 0.5) sw.trick = 0.7; }
    for (const f of c.falls) if (prev < f.s && sw.s >= f.s) this._launch(sw, 0.9, sw.v);
    sw.dive = (kind === 'swim' || kind === 'rapids') && c.noodles.some((n) => Math.abs(n.s - sw.s) < n.len + 1);
    sw.trick = Math.max(0, sw.trick - dt);
    if (sw.air > 0) { sw.air = Math.max(0, sw.air - dt); sw.y = Math.sin((1 - sw.air / sw.airDur) * Math.PI) * (kind === 'slide' ? 5 : 1.5); } else sw.y = sw.dive ? -0.9 : 0;
    if (kind !== 'slide' && this.time - sw.lastAct > this.beat * (2 - (sw.pace - 0.9) * 2)) { sw.lastAct = this.time; sw.strokeT = 0.5; }
    return this._end(sw);
  }

  _end(sw) {
    if (sw.s >= this.len) this._finish(sw);
  }

  _contacts() {
    const a = this.swimmers;
    for (let i = 0; i < a.length; i++) {
      for (let j = i + 1; j < a.length; j++) {
        const p = a[i];
        const q = a[j];
        if (p.done || q.done || Math.abs(p.y - q.y) > 0.8) continue;
        const dx = q.x - p.x;
        const ds = q.s - p.s;
        const d = Math.hypot(dx, ds);
        if (d > 1.1 || d < 1e-4) continue;
        const push = (1.1 - d) / 2;
        p.x -= (dx / d) * push;
        q.x += (dx / d) * push;
      }
    }
  }

  _finish(sw) {
    sw.done = true;
    sw.finishT = this.time;
    this.finished++;
    sw.place = this.finished;
    this.events.push({ type: 'finish', id: sw.id, place: sw.place });
    if (sw.isPlayer) {
      this.state = 'done';
      // everyone still swimming is placed by how far they got
      const rest = this.swimmers.filter((x) => !x.done).sort((a, b) => b.s - a.s);
      rest.forEach((x, k) => { x.place = this.finished + k + 1; });
      this._places();
      this.events.push({ type: 'over', place: sw.place });
    }
  }

  _places() {
    const order = [...this.swimmers].sort((a, b) => (a.place && b.place ? a.place - b.place : a.place ? -1 : b.place ? 1 : b.s - a.s));
    order.forEach((sw, k) => { sw.rank = sw.place || k + 1; });
    this.order = order;
  }

  /** Keeps the finished swimmers gliding for the results picture. */
  coast(dt) {
    for (const sw of this.swimmers) { sw.s += sw.v * dt; sw.v = Math.max(0.6, sw.v - dt * 5); if (this.kind !== 'dive') { sw.y = 0; sw.air = 0; } }
    this.time += dt;
  }
}

/** The level's cup: points of each leg added up. */
export class Cup {
  constructor(level, saved) {
    this.level = level;
    this.leg = saved?.leg ?? 0;
    this.points = saved?.pts ? [...saved.pts] : SWIMMERS.map(() => 0);
    this.coins = saved?.coins ?? 0;
  }

  add(race) {
    for (const sw of race.swimmers) this.points[sw.id] += POINTS[sw.place - 1] ?? 2;
    this.coins += race.coins;
    this.leg++;
  }

  get over() { return this.leg >= ROUNDS[this.level].legs.length; }

  /** Ids from first to last (ties go to the child). */
  get standings() { return this.points.map((p, id) => ({ id, p })).sort((a, b) => b.p - a.p || a.id - b.id); }
  get place() { return this.standings.findIndex((x) => x.id === 0) + 1; }
  get stars() { return this.place === 1 ? 3 : this.place <= 3 ? 2 : 1; }
  get snapshot() { return { level: this.level + 1, leg: this.leg, pts: [...this.points], coins: this.coins }; }
}

/** A robot that plays a leg well: used by the tests (every level must be finishable) and screenshot checks. */
export function botInput(r, wobble = 0.05) {
  const p = r.player;
  const c = r.course;
  let want = null;
  let wantY = null;
  const ahead = (list, reach = 14) => list.filter((o) => !o.got && !o.used && o.s > p.s - 0.5 && o.s < p.s + reach).sort((a, b) => a.s - b.s)[0];
  const coin = ahead(c.shells, 12);
  if (coin) { want = coin.x; wantY = coin.y; }
  if (r.kind === 'dive') {
    const b = ahead(c.bubbles, 30);
    if (b && p.breath < 0.65) { want = b.x; wantY = b.y; }
    for (const q of c.pillars) if (q.s > p.s - 1 && q.s < p.s + 10 && p.y < q.top + 1) { wantY = q.top + 1.3; if (Math.abs((want ?? p.x) - q.x) < q.r + 1) want = q.x + (p.x > q.x ? q.r + 1.4 : -q.r - 1.4); }
    for (const j of c.jellies) if (j.s > p.s - 1 && j.s < p.s + 8 && Math.abs(j.x - (want ?? p.x)) < 1.6) want = j.x + (p.x > j.x ? 2 : -2);
    if (r.time - p.lastAct > 0.75) r.act();
  } else {
    for (const list of [c.buoys, c.rocks, c.ducks, c.boats]) for (const b of list) { const d = b.s - p.s; if (d > -0.5 && d < 5 + p.v * 0.7 && Math.abs(b.x - (want ?? p.x)) < b.r + 1) want = b.x + (p.x > b.x ? b.r + 1.5 : -b.r - 1.5); }
    if (r.kind === 'slide') {
      if (p.air > 0.6) r.act(); else if (p.air <= 0 && p.meter >= 0.34) r.act();
    } else if (Math.abs(r.beatOffset(r.time + Math.sin(r.time * 3.7) * wobble)) < 0.035) r.act();
  }
  const dive = (r.kind === 'swim' || r.kind === 'rapids') && p.breath > 0.2 && [...c.noodles, ...c.wheels].some((n) => n.s - p.s > -1.5 && n.s - p.s < n.len + 1.5 + p.v * 0.25 && Math.abs(n.x - p.x) < n.len + 1);
  return { x: want === null ? 0 : clamp((want - p.x) * 1.2, -1, 1), y: wantY === null || r.kind !== 'dive' ? 0 : clamp((wantY - p.y) * 1.5, -1, 1), dive };
}

function segDist(ax, az, bx, bz, px, pz) {
  const vx = bx - ax;
  const vz = bz - az;
  const l2 = vx * vx + vz * vz;
  const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / l2)) : 0;
  return Math.hypot(ax + vx * t - px, az + vz * t - pz);
}

/** Save: { unlocked (1..12), stars, stamps, muted, at? (a level left half way) } made safe. Old 6-level saves load. */
export function normalizeSave(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const stars = {};
  if (s.stars && typeof s.stars === 'object') for (const r of ROUNDS) { const v = Math.floor(Number(s.stars[r.id])); if (v >= 1 && v <= 3) stars[r.id] = v; }
  const stamps = {};
  if (s.stamps && typeof s.stamps === 'object') for (const r of ROUNDS) if (s.stamps[r.id]) stamps[r.id] = true;
  const u = Math.floor(Number(s.unlocked));
  const unlocked = clamp(Math.max(Number.isFinite(u) ? u : 1, ...Object.keys(stars).map((k) => Number(k) + 1), ...Object.keys(stamps).map((k) => Number(k) + 1)), 1, ROUNDS.length);
  const out = { unlocked, stars, stamps, muted: s.muted === true };
  const a = s.at;
  if (a && typeof a === 'object' && Number.isInteger(a.level) && a.level >= 1 && a.level <= unlocked && Number.isInteger(a.leg) && a.leg >= 1 && a.leg < 4 &&
    Array.isArray(a.pts) && a.pts.length === SWIMMERS.length && a.pts.every((v) => Number.isFinite(v) && v >= 0 && v <= 40)) {
    out.at = { level: a.level, leg: a.leg, pts: [...a.pts], coins: Math.max(0, Math.floor(Number(a.coins) || 0)) };
  }
  return out;
}

/** Voice clip for a stamp's fact; only the first six places are recorded so far. */
export function stampClipName(entry) { return `stamp${entry.roundId}_1`; }
export const RECORDED_STAMPS = 6;

/** Album entries: earned by FINISHING a level (a stamp, or stars from an old save). Locked ones never carry the fact. */
export function stampEntries(save) {
  const s = normalizeSave(save);
  return STAMPS.map((def) => {
    const unlocked = !!s.stamps[def.roundId] || (s.stars[def.roundId] ?? 0) > 0;
    if (!unlocked) return { roundId: def.roundId, unlocked: false, hint: def.hint };
    const round = ROUNDS.find((r) => r.id === def.roundId);
    return { roundId: def.roundId, unlocked: true, round, icon: def.icon, fact: def.fact };
  });
}
