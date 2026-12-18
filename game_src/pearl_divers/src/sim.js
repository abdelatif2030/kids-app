// Pearl Divers with no drawing. Like the owner's video: a cut-away of a tropical lagoon with ledges stacked downward. Tap to send the
// diver down to open a clam; he carries the pearl to the basket, the diving bell lifts the basket to your boat where it is sold.
// Per ledge the shop has three buttons: HIRE (another diver who works by himself), UPGRADE x3 (pearls on that ledge worth three
// times more) and, below the last ledge, NEW LEDGE (a deeper ledge with richer pearls). Your wealth races a bar up to the rival's
// fortune (the rival on the yacht): reach it to win. Nothing is lost for good. Deterministic enough for a robot test.
import { rng } from '../../cozy_kit/ui.js';

export const LEDGES = [
  { id: 'shallows', ar: 'المياه الضحلة', en: 'Shallows', pearl: 100, open: 0, hire: 1500, up: 2400, clam: 1.4 },
  { id: 'reef', ar: 'الشعاب', en: 'Coral Reef', pearl: 520, open: 3000, hire: 9000, up: 12000, clam: 1.7 },
  { id: 'cave', ar: 'كهف اللآلئ', en: 'Pearl Cave', pearl: 2600, open: 16000, hire: 45000, up: 60000, clam: 2.0 },
  { id: 'abyss', ar: 'الأعماق', en: 'The Deep', pearl: 13000, open: 80000, hire: 220000, up: 300000, clam: 2.4 },
  // Phase 2H append-only zones (the first four above are frozen — pinned by test).
  // The depth-zone ladder now names real Red Sea places as it goes deeper:
  // Giftun's coral gardens off Hurghada, then the sunken temple garden at Ras Mohammed.
  // The curve stays gentle: pearl value grows x4 per new zone (the old steps were x5),
  // and clam time grows by only 0.3 s a zone — deeper is richer, never punishing.
  { id: 'giftun', ar: 'حدائق جفتون — الغردقة', en: 'Giftun Coral Gardens — Hurghada', pearl: 52000, open: 320000, hire: 800000, up: 1100000, clam: 2.7 },
  { id: 'ras_temple', ar: 'معبد رأس محمد الغارق', en: 'Ras Mohammed Sunken Temple', pearl: 210000, open: 900000, hire: 2400000, up: 3200000, clam: 3.0 },
];

/** Display depth of a ladder rung, in metres (ladder index + 1) x 10. Purely a label. */
export const depthOf = (index) => (index + 1) * 10;

/** Pearl-album facts, one per zone: a true, simple Red Sea fact in both
 * languages (display-only until the owner's voice clips land). */
export const ZONE_FACTS = {
  shallows: { icon: '🐠', fact: { ar: 'كلمة دهب يعني ذهب! وشعاب دهب المرجانية بتبدأ من عند الشط على طول.', en: 'The word Dahab means gold! And Dahab\'s coral reefs begin right at the shore.' } },
  reef: { icon: '🪸', fact: { ar: 'الغردقة مدينة على ساحل البحر الأحمر، وشعابها الملوّنة بيت لسمك صغير كتير ومرجان جميل.', en: 'Hurghada is a town on the Red Sea coast, and its colourful reefs are home to many little fish and beautiful coral.' } },
  cave: { icon: '🦪', fact: { ar: 'اللؤلؤة بتتكوّن جوه المحارة حوالين حبة رمل صغيرة دخلت جواها، وبتكبر سنة ورا سنة.', en: 'A pearl grows inside an oyster around one tiny grain of sand that slipped in, growing year after year.' } },
  abyss: { icon: '🌊', fact: { ar: 'البحر الأحمر من أدفى بحار العالم، وعمقه بيعدّي ٢٠٠٠ متر في أعمق حتة فيه.', en: 'The Red Sea is one of the warmest seas in the world, and it is more than 2,000 metres deep at its deepest.' } },
  giftun: { icon: '🐬', fact: { ar: 'جزيرة الجفتون محمية طبيعية، والدلافين بتيجي ترتاح وتلعب في المياه الهادية حواليها.', en: 'Giftun Island is a nature reserve, and dolphins come to rest and play in the calm water around it.' } },
  ras_temple: { icon: '🏛️', fact: { ar: 'رأس محمد أول محمية طبيعية في مصر، والسفن القديمة الغرقانة هناك بقت بيوت للمرجان والسمك.', en: "Ras Mohammed is Egypt's very first national park, and its old sunken ships have become homes for coral and fish." } },
};
/** Director Protocol: every zone has a DIFFERENT, clear background motif.
 * Presentation only — the renderer draws each motif in code (no new files).
 * Motifs are unique per zone and ordered to match LEDGES. */
export const ZONE_THEMES = [
  { id: 'shallows', motif: 'sand_garden', overlay: 'rgba(255,244,190,0.10)' },
  { id: 'reef', motif: 'coral_branch', overlay: 'rgba(255,120,160,0.06)' },
  { id: 'cave', motif: 'cave_arch', overlay: 'rgba(8,0,38,0.38)' },
  { id: 'abyss', motif: 'glow_deep', overlay: 'rgba(0,0,24,0.52)' },
  { id: 'giftun', motif: 'garden_fans', overlay: 'rgba(40,255,190,0.07)' },
  { id: 'ras_temple', motif: 'temple_ruins', overlay: 'rgba(232,196,110,0.10)' },
];
export const RIVAL_GOAL = 1500000; // the rival's fortune: the bar target ($1.50M in the video)
export const MAX_HIRE = 4;
export const MAX_UP = 4;
export const BELL_TIME = 2.4;
/** Every 8th pearl brought up is a golden pearl worth 5 pearls. Fixed count, not chance: a calm reward for diving. */
export const GOLD_EVERY = 8;
export const GOLD_VALUE = 5;

export class Lagoon {
  constructor(opts = {}) {
    this.rand = rng((opts.seed ?? 3) + 7);
    this.cash = 0;
    this.earned = 0;
    this.areas = LEDGES.map((d, i) => ({ ...d, isOpen: i === 0, hired: 0, upLvl: 0, divers: [], basket: 0, bellT: 0, bellLoad: 0, bellPhase: 'down', boost: 0 }));
    for (const a of this.areas) this._fixDivers(a);
    this.time = 0;
    this.events = [];
    this.state = 'play';
    this.taps = 0;
    this.pearls = 0; // delivered pearls this session; every GOLD_EVERY-th one is golden (a fixed pattern, never a gamble)
    this.golds = 0;
  }

  _fixDivers(a) {
    // diver 0 is yours (waits for a tap); each hire adds one who works by himself
    while (a.divers.length < 1 + a.hired) a.divers.push({ phase: 'down', t: a.divers.length === 0 ? 0 : this.rand() * 1.2, has: false, auto: a.divers.length > 0 });
  }

  mult(a) { return UP_MULT ** a.upLvl; }
  get openCount() { return this.areas.filter((a) => a.isOpen).length; }
  /** The next ledge that can still be opened (below the last open one). */
  get nextLedge() { return this.areas.find((a) => !a.isOpen) || null; }
  cost(kind, id) {
    const a = this.areas.find((x) => x.id === id);
    if (!a) return null;
    if (kind === 'area') return a.isOpen || this.nextLedge !== a ? null : a.open; // the ladder opens in sequence, one rung at a time
    if (!a.isOpen) return null;
    if (kind === 'hire') return a.hired >= MAX_HIRE ? null : Math.round(a.hire * 2.2 ** a.hired);
    if (kind === 'up') return a.upLvl >= MAX_UP ? null : Math.round(a.up * 4 ** a.upLvl);
    return null;
  }
  buy(kind, id) {
    const c = this.cost(kind, id);
    if (c === null || this.cash < c) return false;
    const a = this.areas.find((x) => x.id === id);
    this.cash -= c;
    if (kind === 'area') a.isOpen = true; else if (kind === 'hire') { a.hired += 1; this._fixDivers(a); } else a.upLvl += 1;
    this.events.push({ type: 'buy', kind, id, mult: kind === 'up' ? UP_MULT : 1 });
    return true;
  }

  /** A tap on a ledge (or anywhere = the deepest open one): the diver dives, faster for 2.5 s. */
  tap(id) {
    const open = this.areas.filter((x) => x.isOpen);
    const a = id ? this.areas.find((x) => x.id === id) : open[open.length - 1];
    if (!a || !a.isOpen || this.state !== 'play') return false;
    a.boost = 2.5;
    this.taps += 1;
    this.events.push({ type: 'tap', id: a.id });
    return true;
  }
  drain() { const e = this.events; this.events = []; return e; }

  step(dt) {
    if (this.state !== 'play') return;
    this.time += dt;
    for (const a of this.areas) {
      if (!a.isOpen) continue;
      a.boost = Math.max(0, a.boost - dt);
      for (const d of a.divers) {
        if (!d.auto && d.phase === 'down' && a.boost <= 0) continue; // your diver waits for a tap
        const speed = d.auto ? 1 : (a.boost > 0 ? 2.2 : 1);
        d.t += dt * speed;
        if (d.phase === 'down' && d.t >= a.clam) { d.phase = 'up'; d.t = 0; d.has = true; this.events.push({ type: 'clam', id: a.id }); } else if (d.phase === 'up' && d.t >= 1.1) { this.pearls += 1; const gold = this.pearls % GOLD_EVERY === 0; a.basket += gold ? GOLD_VALUE : 1; if (gold) { this.golds += 1; this.events.push({ type: 'gold', id: a.id }); } d.phase = 'down'; d.t = 0; d.has = false; }
      }
      // the diving bell carries the basket up, the boat sells it
      if (a.bellPhase === 'down') { if (a.basket > 0) { a.bellLoad = a.basket; a.basket = 0; a.bellPhase = 'up'; a.bellT = 0; } } else if (a.bellPhase === 'up') {
        a.bellT += dt;
        if (a.bellT >= BELL_TIME) {
          const cash = Math.round(a.bellLoad * a.pearl * this.mult(a));
          this.cash += cash; this.earned += cash;
          this.events.push({ type: 'sold', cash, id: a.id });
          a.bellLoad = 0; a.bellPhase = 'back'; a.bellT = 0;
        }
      } else if (a.bellPhase === 'back') { a.bellT += dt; if (a.bellT >= BELL_TIME * 0.6) a.bellPhase = 'down'; }
    }
    if (this.earned >= RIVAL_GOAL) { this.state = 'won'; this.events.push({ type: 'won' }); }
  }
}

export function normalizeSave(s) {
  const o = s && typeof s === 'object' ? s : {};
  const wins = Math.max(0, Math.floor(Number(o.wins)) || 0);
  // `zones`: ladder rungs the child has opened, append-only. Old saves have
  // no such list: a finished old campaign (wins > 0) had only the original
  // four zones, so those four are credited; an unfinished one keeps none —
  // we never invent progress that was not recorded.
  let zones;
  if (Array.isArray(o.zones)) {
    zones = [];
    for (const id of o.zones) if (LEDGES.some((l) => l.id === id) && !zones.includes(id)) zones.push(id);
  } else zones = wins > 0 ? LEDGES.slice(0, 4).map((l) => l.id) : [];
  return { wins, best: Math.max(0, Math.floor(Number(o.best)) || 0), muted: !!o.muted, zones };
}

/** Append a zone id to a save's opened-zones list (append-only, de-duped,
 * unknown ids ignored). Returns the new list; the save itself is not mutated. */
export function recordZone(save, id) {
  const s = normalizeSave(save);
  if (!LEDGES.some((l) => l.id === id) || s.zones.includes(id)) return s.zones;
  return [...s.zones, id];
}

/** Pearl-album entries derived from the save (ocean_defense guide pattern,
 * stricter): one entry per ladder zone. An earned entry carries its icon,
 * name and fact; a locked entry is a silhouette ONLY — the derivation never
 * returns a locked zone's name or fact. Pure, so it is testable. */
export function pearlAlbum(save) {
  const s = normalizeSave(save);
  return LEDGES.map((l, i) => {
    const unlocked = s.zones.includes(l.id);
    if (!unlocked) return { id: l.id, index: i, depth: depthOf(i), unlocked: false, icon: null, ar: null, en: null, fact: null };
    const z = ZONE_FACTS[l.id];
    return { id: l.id, index: i, depth: depthOf(i), unlocked: true, icon: z.icon, ar: l.ar, en: l.en, fact: { ...z.fact } };
  });
}

/** Voice clip file stem (no extension) narrating a zone's album fact:
 * voice/<lang>/album_<zone>_1.mp3 under pearl_divers' assets. Pure, so the
 * tap-to-listen wiring is testable. */
export function albumClipName(entry) { return `album_${entry.id}_1`; }

/** Each UPGRADE multiplies a ledge's pearl value by this much (the shop label reads it from here, never a literal). */
export const UP_MULT = 3;

/** "Best" is the FASTEST winning dive, in seconds. A slower win must never replace it
 *  (the old code used Math.max and so kept the slowest dive as the "best"). */
export function recordBest(best, time) {
  const b = Math.max(0, Math.floor(Number(best)) || 0);
  const t = Math.max(0, Math.round(Number(time)) || 0);
  if (!t) return b;
  return b > 0 ? Math.min(b, t) : t;
}
