// «مغامرة الطين والتلج», the driving itself with no drawing: the trail's shape, what lies on it and how the car moves.
export const HALF = 5.2; // half the width of the trail
export const AIR = 1.1; // seconds a jump lasts
export const LEVELS = [
  { id: 'pines', ar: 'غابة الصنوبر', en: 'Pine forest', len: 1110, bends: 1.0, rocks: 23, mud: 19, seed: 11 },
  { id: 'rain', ar: 'وادي المطر', en: 'Rain valley', len: 1260, bends: 1.15, rocks: 27, mud: 35, seed: 23 },
  { id: 'autumn', ar: 'طريق الخريف', en: 'Autumn road', len: 1360, bends: 1.3, rocks: 34, mud: 22, seed: 37 },
  { id: 'misty', ar: 'جبل الضباب', en: 'Misty mountain', len: 1470, bends: 1.45, rocks: 40, mud: 22, seed: 41 },
  { id: 'snow', ar: 'ممر التلج', en: 'Snow pass', len: 1580, bends: 1.55, rocks: 40, mud: 25, seed: 53 },
  { id: 'peak', ar: 'قمة الغروب', en: 'Sunset peak', len: 1720, bends: 1.7, rocks: 47, mud: 28, seed: 67 },
  { id: 'night', ar: 'غابة الليل', en: 'Night forest', len: 1290, bends: 1.2, rocks: 30, mud: 22, seed: 71 },
  { id: 'blossom', ar: 'وادي الزهور', en: 'Blossom valley', len: 1360, bends: 1.35, rocks: 30, mud: 19, seed: 83 },
  { id: 'canyon', ar: 'الوادي الأحمر', en: 'Red canyon', len: 1470, bends: 1.5, rocks: 47, mud: 12, seed: 97 },
  { id: 'swamp', ar: 'طريق المستنقع', en: 'Swamp road', len: 1440, bends: 1.25, rocks: 30, mud: 41, seed: 103 },
  { id: 'aurora', ar: 'ليلة الشفق', en: 'Aurora night', len: 1580, bends: 1.55, rocks: 40, mud: 22, seed: 109 },
  { id: 'blizzard', ar: 'العاصفة التلجية', en: 'Blizzard', len: 1620, bends: 1.6, rocks: 44, mud: 32, seed: 127 },
  { id: 'meadow', ar: 'مروج الصيف', en: 'Summer meadows', len: 1650, bends: 1.75, rocks: 44, mud: 19, seed: 131 },
  { id: 'festival', ar: 'القمة البنفسجي', en: 'Violet summit', len: 1800, bends: 1.8, rocks: 51, mud: 28, seed: 149 },
];

export function random(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

/** Sideways position of the middle of the trail at distance z. */
export function centre(level, z) {
  const k = level.bends, o = level.seed;
  const ease = Math.min(1, Math.max(0, (z - 25) / 60)); // straight at the start
  return ease * k * (7 * Math.sin(z / 47 + o) + 4 * Math.sin(z / 23 + o * 2) + 9 * Math.sin(z / 131 + o * 3));
}
/** How high the ground is under the middle of the trail. */
export function height(level, z) {
  const o = level.seed;
  return 1.6 * Math.sin(z / 61 + o) + 0.7 * Math.sin(z / 29 + o) + z * 0.012;
}

export function makeTrail(index) {
  const level = LEVELS[index];
  const r = random(level.seed * 997);
  const rocks = [], mud = [], stars = [];
  const spread = (n, from, to, f) => { for (let i = 0; i < n; i++) f(from + ((to - from) * (i + 0.3 + r() * 0.4)) / n, i); };
  spread(level.rocks, 70, level.len - 30, (z, i) => {
    const side = (r() < 0.5 ? -1 : 1) * (1.4 + r() * 2.8);
    rocks.push({ z, off: side, r: 0.55 + r() * 0.35, log: i % 4 === 3, hit: false });
  });
  spread(level.mud, 45, level.len - 25, (z) => mud.push({ z, off: (r() - 0.5) * 5, r: 1.5 + r() * 1.4, inside: false }));
  spread(Math.round(level.len / 26), 40, level.len - 15, (z, i) => {
    let off = Math.sin(i * 0.9 + level.seed) * 3.2;
    for (const k of rocks) if (Math.abs(k.z - z) < 7 && Math.abs(k.off - off) < 2) off = -k.off * 0.6;
    stars.push({ z, off, got: false });
  });
  // wooden ramps to leap from, and three checkpoint gates that fill the boost up again
  const ramps = [];
  for (let z = 190, i = 0; z < level.len - 90; z += 240 + r() * 60, i++) ramps.push({ z, off: (r() - 0.5) * 4, hit: false });
  const gates = [1, 2, 3].map((n) => ({ z: (level.len * n) / 4, n, passed: false }));
  const clear = rocks.filter((k) => !ramps.some((p) => k.z - p.z > -14 && k.z - p.z < 34) && !gates.some((g) => Math.abs(k.z - g.z) < 7));
  // a trail of stars hangs in the air after every ramp
  for (const p of ramps) for (let k = 1; k <= 3; k++) stars.push({ z: p.z + k * 4.5, off: p.off, got: false, high: Math.sin((k / 4) * Math.PI) });
  stars.sort((a, b) => a.z - b.z);
  return { index, level, length: level.len, rocks: clear, mud, stars, ramps, gates };
}

export function startState() {
  return { z: 0, off: 0, v: 0, time: 0, stars: 0, bumps: 0, slide: 0, boost: 0, fuel: 1, air: 0, gate: 0, done: false };
}

/** input: { steer: -1..1, boost: bool }. Returns the things that happened this step. */
export function step(trail, s, input, dt) {
  const events = [];
  if (s.done) { s.v = Math.max(0, s.v - 14 * dt); s.z += s.v * dt; return events; }
  s.time += dt;
  if (input.boost && s.fuel > 0.02) { if (s.boost <= 0) events.push('boost'); s.boost = 0.25; }
  if (s.boost > 0) { s.boost -= dt; s.fuel = Math.max(0, s.fuel - dt * 0.28); } else s.fuel = Math.min(1, s.fuel + dt * 0.07);
  let top = s.boost > 0 ? 26 : 18;
  if (Math.abs(s.off) > HALF - 0.6) top = 10; // in the bushes
  if (s.air > 0 && (s.air -= dt) <= 0) { s.air = 0; events.push('land'); }
  let inMud = false;
  for (const m of trail.mud) {
    const inside = s.air <= 0 && Math.abs(m.z - s.z) < m.r && Math.abs(m.off - s.off) < m.r + 0.6;
    if (inside) inMud = true;
    if (inside && !m.inside) events.push('splash');
    m.inside = inside;
  }
  if (inMud && s.boost <= 0) top = Math.min(top, 13);
  s.v += (top - s.v) * Math.min(1, dt * (s.v < top ? 1.1 : 2.4));
  const want = Math.max(-1, Math.min(1, input.steer || 0));
  s.slide += (want * 8.5 - s.slide) * Math.min(1, dt * (inMud ? 3 : 7));
  // the trail bends away under the car unless the driver follows it
  const before = centre(trail.level, s.z);
  s.z += s.v * dt;
  const bend = centre(trail.level, s.z) - before;
  s.off += s.slide * dt - bend * 0.55;
  const lim = HALF + 0.4;
  if (Math.abs(s.off) > lim) { s.off = Math.sign(s.off) * lim; s.slide = 0; }
  for (const p of trail.ramps) {
    if (!p.hit && Math.abs(p.z - s.z) < 1.3 && Math.abs(p.off - s.off) < 2.2) { p.hit = true; s.air = AIR; s.v = Math.max(s.v, 17); events.push('jump'); }
  }
  for (const g of trail.gates) if (!g.passed && s.z >= g.z) { g.passed = true; s.gate = g.n; s.fuel = 1; events.push('gate'); }
  for (const k of trail.rocks) {
    if (s.air <= 0 && !k.hit && Math.abs(k.z - s.z) < 1.4 && Math.abs(k.off - s.off) < k.r + (k.log ? 1.7 : 0.9)) {
      k.hit = true; s.bumps++; s.v *= 0.45; s.slide = (s.off >= k.off ? 1 : -1) * 5; events.push('bump');
    }
  }
  for (const t of trail.stars) {
    if (!t.got && Math.abs(t.z - s.z) < 1.6 && Math.abs(t.off - s.off) < 1.6 && (!t.high || s.air > 0)) { t.got = true; s.stars++; events.push('star'); }
  }
  if (s.z >= trail.length) { s.done = true; events.push('finish'); }
  return events;
}

export function grade(trail, s) {
  const part = s.stars / Math.max(1, trail.stars.length);
  return part >= 0.75 ? 3 : part >= 0.45 ? 2 : 1;
}

export function normalizeSave(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const int = (v, a, b, d) => (Number.isInteger(v) && v >= a && v <= b ? v : d);
  const stars = {};
  for (const l of LEVELS) stars[l.id] = int(o.stars?.[l.id], 0, 3, 0);
  return { unlocked: int(o.unlocked, 1, LEVELS.length, 1), stars, car: int(o.car, 0, 3, 0), paint: int(o.paint, 0, 5, 0), muted: o.muted === true };
}
