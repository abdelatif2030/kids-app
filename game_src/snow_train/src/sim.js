// «قطار التلج», the journey with no drawing: the line's curve, its stations, goats on the rails, snow drifts and the
// train's own speed. Nothing can crash and nothing is lost: the train waits for a goat and a missed station is just missed.
export const LEVELS = [
  { id: 'dusk', ar: 'وادي الغروب', en: 'Sunset valley', stations: 7, gap: 195, goats: 5, drifts: 6, curve: 1.0, seed: 3 },
  { id: 'pines', ar: 'صباح الصنوبر', en: 'Pine morning', stations: 7, gap: 210, goats: 7, drifts: 4, curve: 1.2, seed: 17 },
  { id: 'aurora', ar: 'ليل الشفق', en: 'Aurora night', stations: 8, gap: 200, goats: 7, drifts: 6, curve: 1.15, seed: 29 },
  { id: 'blizzard', ar: 'العاصفة', en: 'Blizzard', stations: 8, gap: 205, goats: 7, drifts: 12, curve: 1.3, seed: 41 },
  { id: 'spring', ar: 'وادي الربيع', en: 'Spring valley', stations: 8, gap: 215, goats: 11, drifts: 0, curve: 1.4, seed: 53 },
  { id: 'peaks', ar: 'قمم الدهب', en: 'Golden peaks', stations: 9, gap: 210, goats: 9, drifts: 10, curve: 1.5, seed: 67 },
  { id: 'autumn', ar: 'غابة الخريف', en: 'Autumn woods', stations: 9, gap: 205, goats: 13, drifts: 0, curve: 1.45, seed: 79 },
  { id: 'dawn', ar: 'فجر وردي', en: 'Pink dawn', stations: 8, gap: 240, goats: 9, drifts: 8, curve: 1.6, seed: 89 },
  { id: 'moon', ar: 'ليلة القمر', en: 'Moonlight', stations: 9, gap: 215, goats: 9, drifts: 8, curve: 1.55, seed: 101 },
  { id: 'fog', ar: 'صباح الشبورة', en: 'Foggy morning', stations: 9, gap: 200, goats: 13, drifts: 4, curve: 1.3, seed: 113 },
  { id: 'summer', ar: 'مروج الصيف', en: 'Summer meadows', stations: 10, gap: 200, goats: 15, drifts: 0, curve: 1.7, seed: 127 },
  { id: 'festival', ar: 'ليلة المهرجان', en: 'Festival night', stations: 10, gap: 205, goats: 11, drifts: 14, curve: 1.65, seed: 139 },
];
// The real stations of Egypt's railway, each level one stretch of a line, in the order a train meets them.
export const LEGS = [
  'شبرا الخيمة:Shubra El Kheima|قليوب:Qalyub|قها:Qaha|طوخ:Toukh|بنها:Banha|قويسنا:Quweisna|بركة السبع:Berket El Sabaa',
  'طنطا:Tanta|كفر الزيات:Kafr El Zayat|إيتاي البارود:Itay El Barud|دمنهور:Damanhour|كفر الدوار:Kafr El Dawar|سيدي جابر:Sidi Gaber|الإسكندرية:Alexandria',
  'الجيزة:Giza|الحوامدية:Hawamdiya|البدرشين:Badrashin|العياط:El Ayyat|الواسطى:El Wasta|بني سويف:Beni Suef|ببا:Biba|الفشن:El Fashn',
  'مغاغة:Maghagha|بني مزار:Beni Mazar|مطاي:Matai|سمالوط:Samalut|المنيا:Minya|أبو قرقاص:Abu Qurqas|ملوي:Mallawi|ديروط:Dayrout',
  'القوصية:El Qusiya|منفلوط:Manfalut|أسيوط:Asyut|أبو تيج:Abu Tig|صدفا:Sedfa|طما:Tima|طهطا:Tahta|المراغة:El Maragha',
  'سوهاج:Sohag|المنشأة:El Mansha|جرجا:Girga|البلينا:El Balyana|أبو تشت:Abu Tesht|فرشوط:Farshut|نجع حمادي:Nag Hammadi|دشنا:Dishna|قنا:Qena',
  'قوص:Qus|الأقصر:Luxor|أرمنت:Armant|إسنا:Esna|السباعية:El Sibaiya|إدفو:Edfu|كوم أمبو:Kom Ombo|دراو:Daraw|أسوان:Aswan',
  'شبين القناطر:Shibin El Qanater|بلبيس:Bilbeis|الزقازيق:Zagazig|أبو حماد:Abu Hammad|التل الكبير:Tel El Kebir|القصاصين:El Qassasin|أبو صوير:Abu Suweir|الإسماعيلية:Ismailia',
  'العامرية:El Amreya|برج العرب:Borg El Arab|الحمام:El Hammam|العلمين:El Alamein|سيدي عبد الرحمن:Sidi Abdel Rahman|غزالة:Ghazala|الضبعة:El Dabaa|فوكة:Fuka|مرسى مطروح:Marsa Matrouh',
  'طنطا:Tanta|محلة روح:Mahallet Rouh|المحلة الكبرى:El Mahalla|سمنود:Samannoud|طلخا:Talkha|شربين:Sherbin|رأس الخليج:Ras El Khalig|كفر سعد:Kafr Saad|دمياط:Damietta',
  'الإسكندرية:Alexandria|سيدي جابر:Sidi Gaber|كفر الدوار:Kafr El Dawar|أبو حمص:Abu Hummus|دمنهور:Damanhour|إيتاي البارود:Itay El Barud|كفر الزيات:Kafr El Zayat|طنطا:Tanta|بنها:Banha|القاهرة:Cairo',
  'القاهرة:Cairo|الجيزة:Giza|بني سويف:Beni Suef|المنيا:Minya|أسيوط:Asyut|سوهاج:Sohag|قنا:Qena|الأقصر:Luxor|كوم أمبو:Kom Ombo|أسوان:Aswan',
].map((l) => l.split('|').map((s) => s.split(':')));
export const TOP = 15;
export const ZONE = 8; // how close to the platform counts as "at the station"

export function random(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

/** The line, one point a metre: position and heading. */
export function makeLine(level, length) {
  const o = level.seed, pts = [];
  let x = 0, z = -80;
  for (let i = -80; i <= length + 220; i++) {
    const a = level.curve * (0.75 * Math.sin(i / 70 + o) + 0.3 * Math.sin(i / 37 + o * 2));
    pts.push({ x, z, a });
    x += Math.sin(a); z += Math.cos(a);
  }
  return {
    at(s) {
      const f = Math.min(pts.length - 1.001, Math.max(0, s + 80)), i = Math.floor(f), t = f - i, p = pts[i], q = pts[i + 1];
      return { x: p.x + (q.x - p.x) * t, z: p.z + (q.z - p.z) * t, a: p.a + (q.a - p.a) * t };
    },
  };
}

export function makeJourney(index) {
  const level = LEVELS[index], r = random(level.seed * 991);
  const length = level.stations * level.gap + 30;
  const stations = Array.from({ length: level.stations }, (_, i) => ({ s: (i + 1) * level.gap, state: 'ahead', name: LEGS[index][i % LEGS[index].length] }));
  const goats = [], drifts = [];
  for (let i = 0; i < level.goats; i++) goats.push({ s: ((i + 0.5) * length) / level.goats + (r() - 0.5) * 30, gone: false, t: 0 });
  for (let i = 0; i < level.drifts; i++) drifts.push({ s: ((i + 0.8) * length) / (level.drifts + 0.6) + (r() - 0.5) * 20, broken: false });
  for (const g of [...goats, ...drifts]) for (const st of stations) if (Math.abs(g.s - st.s) < 30) g.s = st.s + 45 < length - 10 ? st.s + 45 : st.s - 45; // never past the finish line
  return { index, level, length, stations, goats, drifts, line: makeLine(level, length) };
}

export const startState = () => ({ s: 0, v: 0, time: 0, boarded: 0, smashed: 0, stop: 0, at: null, done: false, waiting: false });

export const nextStation = (j, s) => j.stations.find((st) => st.state === 'ahead' && st.s > s - ZONE) || null;

/** input: { gas, brake, whistle, easy }. Returns what happened. */
export function step(j, s, input, dt) {
  const events = [];
  for (const g of j.goats) if (g.gone) g.t += dt;
  if (s.done) { s.v = Math.max(0, s.v - 6 * dt); s.s += s.v * dt; return events; }
  s.time += dt;
  if (input.whistle) {
    events.push('whistle');
    for (const g of j.goats) if (!g.gone && g.s > s.s - 2 && g.s - s.s < 55) { g.gone = true; events.push('shoo'); }
  }
  if (s.at) { // passengers climbing on
    s.v = 0; s.stop += dt;
    if (s.stop > 2.6) { s.at.state = 'served'; s.at = null; s.boarded++; events.push('leave'); }
    return events;
  }
  if (input.brake) s.v = Math.max(0, s.v - 9 * dt);
  else if (input.gas) s.v = Math.min(TOP, s.v + 3.4 * dt);
  else s.v = Math.max(0, s.v - 0.7 * dt);

  const st = nextStation(j, s.s);
  // the youngest get the brakes done for them
  if (st && input.easy && st.s - s.s < 30 && st.s - s.s > -2) s.v = Math.min(s.v, Math.max(st.s - s.s > 1.5 ? 2.5 : 0, (st.s - s.s) * 0.45));
  const goat = j.goats.find((g) => !g.gone && g.s > s.s - 1 && g.s - s.s < 26);
  s.waiting = false;
  if (goat) {
    const room = goat.s - s.s - 7;
    const lim = Math.max(0, room * 0.7);
    if (s.v > lim) s.v = lim;
    if (room < 0.6) { s.v = 0; s.waiting = true; }
  }
  s.s += s.v * dt;
  for (const d of j.drifts) {
    if (!d.broken && s.s > d.s - 3) { d.broken = true; s.smashed++; if (s.v > 7) events.push('smash'); else { s.v *= 0.6; events.push('push'); } }
  }
  if (st && Math.abs(st.s - s.s) < ZONE && s.v < 0.25 && (!input.gas || input.easy)) { s.at = st; s.stop = 0; s.v = 0; events.push('arrive'); }
  for (const q of j.stations) if (q.state === 'ahead' && s.s > q.s + ZONE) { q.state = 'missed'; events.push('missed'); }
  if (s.s >= j.length) { s.done = true; events.push('finish'); }
  return events;
}

export function grade(j, s) {
  return s.boarded >= j.stations.length ? 3 : s.boarded * 2 >= j.stations.length ? 2 : 1;
}

export function normalizeSave(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const int = (v, a, b, d) => (Number.isInteger(v) && v >= a && v <= b ? v : d);
  const stars = {};
  for (const l of LEVELS) stars[l.id] = int(o.stars?.[l.id], 0, 3, 0);
  return { unlocked: int(o.unlocked, 1, LEVELS.length, 1), stars, muted: o.muted === true };
}
