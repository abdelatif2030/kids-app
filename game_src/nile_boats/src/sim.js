// «سباق مراكب النيل», the race with no drawing: the river's bends, what floats on it, the child's boat and three rivals.
export const HALF = 7; // half the width of the river lane
export const LEVELS = [
  { id: 'canyon', ar: 'ممر الصحرا', en: 'Desert canyon', len: 660, bends: 1.0, rocks: 12, seed: 43, pace: 15.2 },
  { id: 'palms', ar: 'النيل والنخيل', en: 'Nile and palms', len: 720, bends: 1.15, rocks: 15, seed: 19, pace: 15.6 },
  { id: 'aswan', ar: 'صخور أسوان', en: 'Aswan rocks', len: 780, bends: 1.35, rocks: 22, seed: 31, pace: 15.8 },
  { id: 'marsh', ar: 'أحراش البردي', en: 'Papyrus marsh', len: 840, bends: 1.5, rocks: 22, seed: 5, pace: 16.2 },
  { id: 'night', ar: 'ليلة الفوانيس', en: 'Lantern night', len: 880, bends: 1.55, rocks: 24, seed: 59, pace: 16.4 },
  { id: 'cup', ar: 'كأس النيل', en: 'Nile Cup', len: 1000, bends: 1.7, rocks: 28, seed: 71, pace: 16.8 },
  { id: 'mist', ar: 'فجر الأحراش', en: 'Misty dawn', len: 900, bends: 1.9, rocks: 22, seed: 83, pace: 16.4 },
  { id: 'delta', ar: 'ترعة الدلتا', en: 'Green delta', len: 940, bends: 2.0, rocks: 24, seed: 97, pace: 16.6 },
  { id: 'noon', ar: 'ضهرية النيل', en: 'Noon sails', len: 1040, bends: 1.4, rocks: 34, seed: 103, pace: 16.9 },
  { id: 'storm', ar: 'قبل العاصفة', en: 'Before the storm', len: 1000, bends: 2.1, rocks: 32, seed: 109, pace: 16.8 },
  { id: 'red', ar: 'الغروب الأحمر', en: 'Red evening', len: 1080, bends: 1.8, rocks: 36, seed: 131, pace: 17.0 },
  { id: 'moulid', ar: 'ليلة المولد', en: 'Festival night', len: 1150, bends: 2.0, rocks: 34, seed: 149, pace: 17.1 },
  // the canyon country of the film
  { id: 'emerald', ar: 'البحيرة الزمردية', en: 'Emerald lagoon', len: 980, bends: 1.6, rocks: 24, seed: 163, pace: 16.6 },
  { id: 'arches', ar: 'أقواس الصخر', en: 'Rock arches', len: 1060, bends: 1.9, rocks: 28, seed: 179, pace: 16.9 },
  { id: 'gold', ar: 'الوادي الدهبي', en: 'Golden gorge', len: 1100, bends: 2.0, rocks: 32, seed: 193, pace: 17.0 },
  { id: 'fjord', ar: 'خليج المرجان', en: 'Coral narrows', len: 1180, bends: 2.2, rocks: 34, seed: 211, pace: 17.2 },
];

export function random(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

export function centre(level, z) {
  const o = level.seed, ease = Math.min(1, Math.max(0, (z - 30) / 70));
  return ease * level.bends * (8 * Math.sin(z / 53 + o) + 4 * Math.sin(z / 27 + o * 2) + 11 * Math.sin(z / 149 + o * 3));
}

export function makeRiver(index) {
  const level = LEVELS[index];
  const r = random(level.seed * 997);
  const rocks = [], stars = [];
  for (let i = 0; i < level.rocks; i++) {
    const z = 75 + ((level.len - 110) * (i + 0.3 + r() * 0.4)) / level.rocks;
    rocks.push({ z, off: (r() - 0.5) * 2 * (HALF - 1.4), r: 0.7 + r() * 0.5, log: i % 3 === 2, hit: false });
  }
  const n = Math.round(level.len / 30);
  for (let i = 0; i < n; i++) {
    const z = 45 + ((level.len - 65) * (i + 0.5)) / n;
    let off = Math.sin(i * 0.8 + level.seed) * 4.2;
    for (const k of rocks) if (Math.abs(k.z - z) < 8 && Math.abs(k.off - off) < 2.4) off = k.off > 0 ? k.off - 3.6 : k.off + 3.6;
    stars.push({ z, off, got: false });
  }
  return { index, level, length: level.len, rocks, stars };
}

export function startState(river) {
  const pace = river.level.pace;
  return {
    z: 0, off: 0, v: 0, time: 0, stars: 0, bumps: 0, slide: 0, boost: 0, fuel: 1, done: false, place: 4,
    // the rivals: one a little quicker, one even, one slower; they ride in their own lanes
    rivals: [[-4.4, 1.02], [3.8, 0.96], [-1.6, 0.89]].map(([lane, k], i) => ({ i, lane, off: lane, z: 3 + i * 2.5, v: 0, pace: pace * k, done: false })),
  };
}

export const placeOf = (s) => 1 + s.rivals.filter((q) => q.z > s.z).length;

/** input: { steer: -1..1, boost: bool }. Returns the things that happened this step. */
export function step(river, s, input, dt) {
  const events = [];
  for (const q of s.rivals) {
    let top = q.pace * (1 + 0.05 * Math.sin(s.time * 0.5 + q.i * 2));
    const gap = q.z - s.z;
    if (gap > 28) top *= 0.88; else if (gap < -28) top *= 1.1; // the race stays close
    q.v += (top - q.v) * Math.min(1, dt * 0.8);
    q.z += q.v * dt;
    let want = q.lane + Math.sin(q.z / 41 + q.i * 3) * 1.2;
    const rock = river.rocks.find((k) => k.z > q.z && k.z - q.z < 14 && Math.abs(k.off - want) < k.r + 1.6);
    if (rock) want = rock.off > 0 ? rock.off - 3.4 : rock.off + 3.4;
    q.off += (want - q.off) * Math.min(1, dt * 2);
    if (q.z >= river.length) q.done = true;
  }
  if (s.done) { s.v = Math.max(0, s.v - 9 * dt); s.z += s.v * dt; return events; }
  s.time += dt;
  if (input.boost && s.fuel > 0.02) { if (s.boost <= 0) events.push('boost'); s.boost = 0.25; }
  if (s.boost > 0) { s.boost -= dt; s.fuel = Math.max(0, s.fuel - dt * 0.27); } else s.fuel = Math.min(1, s.fuel + dt * 0.07);
  const top = s.boost > 0 ? 25 : Math.abs(s.off) > HALF - 0.5 ? 11 : 17;
  s.v += (top - s.v) * Math.min(1, dt * (s.v < top ? 0.9 : 1.8));
  const want = Math.max(-1, Math.min(1, input.steer || 0));
  s.slide += (want * 9 - s.slide) * Math.min(1, dt * 4); // water: the boat answers softly
  const before = centre(river.level, s.z);
  s.z += s.v * dt;
  s.off += s.slide * dt - (centre(river.level, s.z) - before) * 0.55;
  const lim = HALF + 0.5;
  if (Math.abs(s.off) > lim) { s.off = Math.sign(s.off) * lim; s.slide = 0; }
  for (const k of river.rocks) {
    if (!k.hit && Math.abs(k.z - s.z) < 1.8 && Math.abs(k.off - s.off) < k.r + (k.log ? 1.9 : 1.0)) {
      k.hit = true; s.bumps++; s.v *= 0.5; s.slide = (s.off >= k.off ? 1 : -1) * 5; events.push('bump');
    }
  }
  for (const q of s.rivals) { // boats nudge each other apart
    if (Math.abs(q.z - s.z) < 3 && Math.abs(q.off - s.off) < 1.9) {
      const push = (s.off >= q.off ? 1 : -1) * (1.9 - Math.abs(q.off - s.off));
      s.off += push * 0.5; q.off -= push * 0.5;
    }
  }
  for (const t of river.stars) {
    if (!t.got && Math.abs(t.z - s.z) < 2 && Math.abs(t.off - s.off) < 1.9) { t.got = true; s.stars++; s.fuel = Math.min(1, s.fuel + 0.12); events.push('star'); }
  }
  s.place = placeOf(s);
  if (s.z >= river.length) { s.done = true; s.rich = s.stars >= river.stars.length * 0.5; events.push('finish'); }
  return events;
}

// three stars: first place, or second with half of the river's stars picked up (little ones rarely win a race)
export const grade = (s) => (s.place === 1 || (s.rich && s.place === 2) ? 3 : s.place === 2 ? 2 : 1);

export function normalizeSave(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const int = (v, a, b, d) => (Number.isInteger(v) && v >= a && v <= b ? v : d);
  const stars = {};
  for (const l of LEVELS) stars[l.id] = int(o.stars?.[l.id], 0, 3, 0);
  return { unlocked: int(o.unlocked, 1, LEVELS.length, 1), stars, car: int(o.car, 0, 7, 0), paint: int(o.paint, 0, 5, 0), muted: o.muted === true };
}
