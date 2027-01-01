// Pure, deterministic rules of «محاجر أسوان» (Aswan Quarries). No DOM, no Math.random.
// Noutta («نُطّة»), a little jerboa miner, digs down through five halls of a quarry. The child taps a place and she digs
// her way there. Each hall asks for gems plus the level's own job (carry stones, water wheel, mirrors, dynamite,
// falling boulders, lanterns ...); then the hall door opens. Nothing can hurt her, nothing is timed, nothing is lost.

export const W = 9;            // columns
export const ROWS = 13;        // open rows in one hall
export const SH = 14;          // rows per hall including the stone floor with the door
export const HALLS = 5;
export const T = { E: 0, SOIL: 1, HARD: 2, ROCK: 3, BLACK: 4, BOULDER: 5, SAND: 6, GEM: 7, VEIN: 8, BARREL: 9, LAVA: 10, GEODE: 11, CAGE: 12, STONE: 13, DOOR: 14, MIRROR: 15, WHEEL: 16, SOURCE: 17, LANTERN: 18, SOCKET: 19, EYE: 20, CHEST: 21 };
export const WALK_T = 0.27;
export const HIT_T = 0.4;
export const PERKS = ['speed', 'legs', 'magnet', 'power'];
export const EXTRA_STAR = 10;
const REACH = 8;  // gems beyond what the halls ask for (second star)

const HITS = { [T.SOIL]: 1, [T.SAND]: 1, [T.GEM]: 1, [T.HARD]: 3, [T.BOULDER]: 5, [T.VEIN]: 6, [T.GEODE]: 9 };
const USE = new Set([T.BARREL, T.CAGE, T.STONE, T.MIRROR, T.LANTERN, T.SOCKET, T.CHEST]);

const rep = (k) => [k, k, k, k, k];
// id order, names and museum facts are frozen (old saves keep their stars); what each level PLAYS is its `jobs`.
export const LEVELS = [
  { id: 1, jobs: rep('gems'), quota: 27, hard: 0, sand: 0.05, ar: 'بوابة المحجر', en: 'Quarry Gate' },
  { id: 2, jobs: rep('vein'), quota: 24, hard: 0.4, sand: 0, ar: 'تل الجرانيت الوردي', en: 'Pink Granite Hill' },
  { id: 3, jobs: rep('keys'), quota: 15, hard: 0.08, sand: 0, ar: 'صناديق الجرانيت', en: 'Granite Crates' },
  { id: 4, jobs: rep('water'), quota: 17, hard: 0.08, sand: 0, ar: 'طريق النيل', en: 'Nile Road' },
  { id: 5, jobs: rep('friends'), quota: 27, hard: 0.26, sand: 0, ar: 'مساعد المحجر', en: 'Quarry Helper' },
  { id: 6, jobs: rep('mirrors'), quota: 32, hard: 0.1, sand: 0, ar: 'ورشة التلميع', en: 'Polish Shop' },
  { id: 7, jobs: rep('blast'), quota: 20, hard: 0.14, sand: 0, ar: 'محجر المسلة', en: 'Obelisk Quarry' },
  { id: 8, jobs: rep('crush'), quota: 21, hard: 0.08, sand: 0, boulders: 7, ar: 'المحجر الكبير', en: 'The Great Quarry' },
  { id: 9, jobs: rep('rain'), quota: 26, hard: 0.06, sand: 0.28, ar: 'فيضان الجواهر', en: 'Gem Flood' },
  { id: 10, jobs: ['keys', 'blast', 'lanterns', 'crush', 'vein'], quota: 25, hard: 0.14, sand: 0.05, boulders: 4, ar: 'سيد محاجر أسوان', en: 'Master of Aswan Quarries' },
  { id: 11, jobs: rep('lanterns'), quota: 15, hard: 0.08, sand: 0, dark: true, chapter: 'tura', ar: 'بوابة طرة', en: 'Tura Gate' },
  { id: 12, jobs: rep('lava'), quota: 21, hard: 0.1, sand: 0.05, chapter: 'tura', ar: 'الحجر الأبيض', en: 'White Limestone' },
  { id: 13, jobs: rep('numbers'), quota: 15, hard: 0.06, sand: 0.2, chapter: 'tura', ar: 'كسوة الأهرامات', en: 'Pyramid Casing' },
  { id: 14, jobs: rep('pipes'), quota: 26, hard: 0.5, sand: 0.05, chapter: 'tura', ar: 'محجر طرة الكبير', en: 'Great Tura Quarry' },
  { id: 15, jobs: ['lanterns', 'water', 'crush', 'blast', 'mirrors'], quota: 17, hard: 0.14, sand: 0.05, boulders: 3, dark: true, chapter: 'tura', ar: 'سيد محاجر طرة', en: 'Master of Tura' },
];
/** The quarry chapter a level belongs to ('aswan' for the first ten, 'tura' for the second quarry). */
export const chapterOf = (l) => l.chapter || 'aswan';

/** Museum exhibits: one per quarry site, each with a true one-line fact (ar+en). Display-only text — no voices. */
export const EXHIBITS = [
  { level: 1, icon: '💎', fact: ['محاجر الجرانيت في أسوان كانت تمدّ مصر القديمة بالحجر لبناء المعابد والتماثيل.', 'Aswan\u2019s granite quarries supplied ancient Egypt with stone for temples and statues.'] },
  { level: 2, icon: '🩷', fact: ['جرانيت أسوان وردي اللون لأن فيه كتير من معدن الفلسبار الوردي.', 'Aswan granite is pink because it holds lots of pink feldspar.'] },
  { level: 3, icon: '🪨', fact: ['العمال كانوا يشكّلوا كتل الجرانيت الصلبة بحجارة الدوليريت القوية.', 'Workers shaped hard granite blocks with strong dolerite pounding stones.'] },
  { level: 4, icon: '⛵', fact: ['كتل الحجر الثقيلة كانت تسافر من أسوان على النيل في مراكب خشبية كبيرة.', 'Heavy stone blocks travelled from Aswan down the Nile on big wooden boats.'] },
  { level: 5, icon: '🧑‍🏭', fact: ['عمال المحاجر كانوا يعيشوا في قرى قريبة من المحجر ويشتغلوا في فرق.', 'Quarry workers lived in villages near the quarries and worked in teams.'] },
  { level: 6, icon: '✨', fact: ['تلميع الجرانيت بالرمل والمية كان يخلي سطحه يلمع زي المراية.', 'Polishing granite with sand and water made its surface shine like a mirror.'] },
  { level: 7, icon: '🗿', fact: ['في محجر أسوان لسه فيه مسلة ضخمة لم تكتمل — كانت هتبقى أكبر مسلة في مصر.', 'A giant unfinished obelisk still lies in Aswan\u2019s quarry — it would have been Egypt\u2019s biggest.'] },
  { level: 8, icon: '🏛️', fact: ['الجرانيت من أصلب الحجارة، فنحته كان محتاج صبر ووقت طويل.', 'Granite is one of the hardest stones, so carving it took great patience.'] },
  { level: 9, icon: '💜', fact: ['المصريون القدماء كانوا يحبوا الحجارة الملونة زي الجمشت والعقيق لعمل الحُلي.', 'Ancient Egyptians loved colourful stones like amethyst and carnelian for jewellery.'] },
  { level: 10, icon: '👑', fact: ['تماثيل ملوك منحوتة من جرانيت أسوان لسه واقفة في متاحف العالم لحد النهاردة.', 'Statues of kings carved from Aswan granite still stand in museums today.'] },
  { level: 11, icon: '🏺', fact: ['طرة، جنوب القاهرة، كانت أشهر محاجر الحجر الجيري في مصر القديمة.', 'Tura, south of Cairo, was ancient Egypt\u2019s most famous limestone quarry.'] },
  { level: 12, icon: '🤍', fact: ['حجر طرة الجيري أبيض ناصع وحبيباته ناعمة، فبيتقطع بسلاسة.', 'Tura limestone is bright white and fine-grained, so it cuts smoothly.'] },
  { level: 13, icon: '🔺', fact: ['الهرم الأكبر كان مغطى بحجر طرة الأبيض الأملس وكان بيلمع في الشمس.', 'The Great Pyramid was once covered in smooth white Tura limestone that shone in the sun.'] },
  { level: 14, icon: '⛏️', fact: ['محاجر طرة عبارة عن صالات ضخمة محفورة جوه التلال تحت الأرض.', 'Tura\u2019s quarries are huge underground galleries carved into the hills.'] },
  { level: 15, icon: '⛴️', fact: ['المراكب كانت تنقل حجر طرة عبر النيل لبناء أهرامات الجيزة.', 'Boats carried Tura limestone across the Nile to build the pyramids at Giza.'] },
];

/** Museum book entries for a save: one exhibit per quarry site. An exhibit is OPEN once its level has been
 * completed (stars > 0); it then shows the site's name, its stars and its fact. Pure and derived entirely from
 * the existing save (stars map) — no new persistence, so old saves show their sites exactly as completed. */
export function museumEntries(save) {
  const s = normalizeSave(save);
  return EXHIBITS.map((ex) => {
    const L = levelCfg(ex.level);
    const stars = s.stars[ex.level] || 0;
    return { level: ex.level, icon: ex.icon, ar: L.ar, en: L.en, chapter: chapterOf(L), stars, complete: stars > 0, fact: ex.fact };
  });
}
export const levelCfg = (id) => LEVELS[Math.max(0, Math.min(LEVELS.length - 1, (id | 0) - 1))];

function rng(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

export class Quarry {
  constructor({ level = 1, easy = false } = {}) {
    const c = (this.cfg = levelCfg(level));
    this.level = c.id; this.easy = !!easy;
    this.H = HALLS * SH;
    const n = W * this.H;
    this.g = new Uint8Array(n); this.wet = new Uint8Array(n); this.dmg = new Uint8Array(n);
    this.meta = new Map();          // idx -> {label, lit, state, filled, geode ...}
    this.portal = new Map();        // idx -> partner idx
    this.scarab = new Set();        // soil cells hiding a golden scarab
    this.falling = new Set();
    this.halls = [];
    let entry = 4;
    for (let h = 0; h < HALLS; h++) entry = this._hall(h, entry);
    this.hero = { x: 4, y: 0, px: 4, py: 0, t: 0, dur: 0, act: 'idle', face: 1 };
    this.g[this.I(4, 0)] = T.E;
    this.goal = null;               // cell index the child tapped
    this.hit = null;                // {i, t, need}
    this.carry = 0;                 // label of the carried stone
    this.got = 0; this.total = 0; this.scarabs = 0; this.friends = 0;
    this.perks = [];
    this.choices = null;
    this.hallDone = 0;              // halls whose door is open
    this.state = 'play';
    this.t = 0; this.v = 1;
    this._grav = 0; this._water = 0; this._rain = 0; this._fuses = []; this._respawn = [];
    this._rr = rng(c.id * 7919 + 5);
  }

  I(x, y) { return y * W + x; }
  X(i) { return i % W; }
  Y(i) { return (i / W) | 0; }
  inside(x, y) { return x >= 0 && x < W && y >= 0 && y < this.H; }
  at(x, y) { return this.inside(x, y) ? this.g[y * W + x] : T.ROCK; }
  get hall() { return Math.min(HALLS - 1, (this.hero.y / SH) | 0); }

  // ---- building the quarry --------------------------------------------------------------------------------------
  _hall(h, entry) {
    const c = this.cfg; const R = rng(c.id * 1009 + h * 131 + 17);
    const y0 = h * SH; const job = c.jobs[h];
    const rnd = (a, b) => a + Math.floor(R() * (b - a + 1));
    const used = new Set();
    const put = (x, y, type, meta) => { const i = this.I(x, y0 + y); this.g[i] = type; used.add(i); if (meta) this.meta.set(i, meta); else this.meta.delete(i); return i; };
    const keep = (x, y, type = T.SOIL) => { if (x >= 0 && x < W && y >= 0 && y < ROWS) put(x, y, type); };
    const free = (x, y) => x >= 0 && x < W && y >= 0 && y < ROWS && !used.has(this.I(x, y0 + y)) && !(x === entry && y < 2);
    const spot = (ya, yb, xa = 0, xb = W - 1, ok = () => true) => {
      for (let k = 0; k < 400; k++) { const x = rnd(xa, xb); const y = rnd(ya, yb); if (free(x, y) && ok(x, y)) return [x, y]; }
      for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) if (free(x, y) && ok(x, y)) return [x, y];
      return null;
    };
    const apart = (cells) => (x, y) => cells.every(([a, b]) => Math.abs(a - x) + Math.abs(b - y) > 2);
    const hard = c.hard * (0.6 + 0.2 * h);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < W; x++) {
      const r = R(); this.g[this.I(x, y0 + y)] = r < hard ? T.HARD : r < hard + c.sand ? T.SAND : T.SOIL;
    }
    let door = rnd(1, W - 2);
    const info = { job, door, y0, total: 0, done: 0, chan: [], open: false };

    if (job === 'vein') {
      const cells = [];
      for (let k = 0; k < 4; k++) { const p = spot(1 + k * 3, 3 + k * 3, 0, 8, apart(cells)); if (p) { cells.push(p); put(p[0], p[1], T.VEIN); } }
      info.total = cells.length;
    } else if (job === 'keys' || job === 'numbers') {
      const socks = [1, 4, 7];
      socks.forEach((x, k) => { put(x, 9, T.SOCKET, { label: job === 'numbers' ? k + 1 : 0, filled: 0 }); keep(x, 8); keep(x, 10, T.HARD); });
      const order = job === 'numbers' ? [2, 3, 1] : [1, 2, 3];
      const cells = [];
      order.forEach((label) => { const p = spot(2, 6, 0, 8, apart(cells)); if (p) { cells.push(p); put(p[0], p[1], T.STONE, { label }); } });
      info.total = cells.length;
    } else if (job === 'water' || job === 'lava') {
      const dirx = R() < 0.5 ? 1 : -1;
      const sx = dirx > 0 ? rnd(0, 1) : rnd(7, 8);
      const top = rnd(2, 3); const deep = top + rnd(3, 5);
      put(sx, top, T.SOURCE);
      for (const d of [-1, 1]) keep(sx + d, top, T.HARD);
      for (let y = top + 1; y <= deep; y++) { info.chan.push(this.I(sx, y0 + y)); keep(sx, y); }
      let x = sx;
      const len = rnd(3, 4);
      for (let k = 0; k < len; k++) { x += dirx; info.chan.push(this.I(x, y0 + deep)); keep(x, deep); }
      if (job === 'water') { put(x + dirx, deep, T.WHEEL, { on: 0 }); info.total = 1; } else {
        for (let k = 1; k <= 2 && x + dirx * k >= 0 && x + dirx * k < W; k++) { put(x + dirx * k, deep, T.LAVA); info.total++; }
      }
      for (const i of info.chan) for (const d of [-1, 1]) { const nx = this.X(i) + d; if (free(nx, this.Y(i) - y0)) keep(nx, this.Y(i) - y0); }
    } else if (job === 'friends') {
      const cells = [];
      for (let k = 0; k < 4; k++) { const p = spot(1 + k * 3, 3 + k * 3, 0, 8, apart(cells)); if (p) { cells.push(p); put(p[0], p[1], T.CAGE); } }
      info.total = cells.length;
    } else if (job === 'mirrors') {
      const a = rnd(1, 2); const b = rnd(5, 6); const cc = 9;
      const m1 = rnd(2, 6); const right = m1 <= 4; const m2 = right ? rnd(m1 + 2, 8) : rnd(0, m1 - 2);
      const mk = (x, y, sol) => put(x, y, T.MIRROR, { sol, state: sol ^ 1 });
      // state 0 = «/», 1 = «\»
      mk(m1, a, 1); mk(m1, b, right ? 1 : 0); mk(m2, b, right ? 1 : 0);
      put(m2, cc, T.EYE, { lit: 0 });
      info.beam = { x: -1, y: y0 + a, dx: 1, dy: 0 }; info.total = 1;
    } else if (job === 'blast') {
      const sx = rnd(1, 5);
      for (let x = sx; x < sx + 3; x++) for (let y = 5; y <= 6; y++) put(x, y, T.BLACK);
      put(sx + 1, 4, T.BARREL, { home: 1 }); put(sx + 1, 7, T.BARREL, { home: 1 });
      for (const y of [3, 8]) keep(sx + 1, y);
      for (const y of [4, 7]) { keep(sx, y); keep(sx + 2, y); }
      info.total = 6;
    } else if (job === 'crush') {
      const xs = [rnd(0, 2), rnd(3, 5), rnd(6, 8)];
      xs.forEach((x, k) => {
        const yb = 2 + ((k + h) % 3) * 2;
        put(x, yb, T.BOULDER); keep(x, yb + 1); keep(x, yb + 2); put(x, yb + 3, T.GEODE);
        keep(x - 1, yb + 2); keep(x + 1, yb + 2);
        info.chan.push(this.I(x, y0 + yb + 1), this.I(x, y0 + yb + 2));
      });
      info.total = xs.length;
    } else if (job === 'lanterns') {
      const cells = [];
      for (const [xa, xb, ya, yb] of [[0, 3, 1, 4], [5, 8, 4, 7], [0, 4, 8, 11], [5, 8, 10, 12]]) { const p = spot(ya, yb, xa, xb, apart(cells)); if (p) { cells.push(p); put(p[0], p[1], T.LANTERN, { lit: 0 }); } }
      info.total = cells.length;
    } else if (job === 'pipes') {
      // a walled treasure room in a bottom corner: only the pipe goes in
      const left = R() < 0.5; const col = (k) => (left ? k : W - 1 - k);
      const pt = ROWS - 4;
      for (let y = pt; y < ROWS; y++) put(col(3), y, T.ROCK);
      for (let k = 0; k <= 2; k++) put(col(k), pt, T.ROCK);
      for (let y = pt + 1; y < ROWS; y++) for (let k = 0; k <= 2; k++) put(col(k), y, T.SOIL);
      const b = this.I(col(2), y0 + pt + 1); this.g[b] = T.E;
      const p = spot(1, 4, 2, 6); put(p[0], p[1], T.E);
      const a = this.I(p[0], y0 + p[1]);
      this.portal.set(a, b); this.portal.set(b, a);
      put(col(0), ROWS - 1, T.CAGE); put(col(0), pt + 1, T.GEM); put(col(1), ROWS - 1, T.GEM); put(col(2), ROWS - 1, T.GEM);
      const q = spot(2, 6, 0, 8, (x, y) => Math.abs(x - p[0]) + Math.abs(y - p[1]) > 3); if (q) put(q[0], q[1], T.CAGE);
      const r = spot(2, ROWS - 5, 0, 8, (x, y) => !q || Math.abs(x - q[0]) + Math.abs(y - q[1]) > 3); if (r) put(r[0], r[1], T.CAGE);
      info.total = 1 + (q ? 1 : 0) + (r ? 1 : 0);
      door = left ? rnd(5, 7) : rnd(1, 3); info.door = door;
    } else if (job === 'rain') {
      // open shafts the falling gems drop down
      for (const x of [1, 4, 7]) for (let y = 0; y <= 5 + ((x + h) % 3); y++) put(x, y, T.E);
    }

    // loose boulders (never on a job's own cells)
    for (let k = 0; k < (c.boulders || 0); k++) { const p = spot(1, 8, 0, 8, (x, y) => !info.chan.includes(this.I(x, y0 + y - 1))); if (p) put(p[0], p[1], T.BOULDER); }
    // a few single pieces of bedrock to walk around
    for (let k = 0; k < 2 + (h >> 1); k++) {
      const p = spot(2, 9, 0, 8, (x, y) => [-1, 0, 1].every((a) => [-1, 0, 1].every((b) => this.at(x + a, y0 + y + b) !== T.ROCK)));
      if (p && job !== 'pipes') put(p[0], p[1], T.ROCK);
    }
    // the gems: more than the hall asks for
    const ngems = job === 'rain' ? 14 : c.quota + 7;
    for (let k = 0; k < ngems; k++) { const p = spot(0, ROWS - 1); if (p) put(p[0], p[1], T.GEM); }
    if (h % 2 === 0) { const p = spot(3, ROWS - 1); if (p) this.scarab.add(put(p[0], p[1], T.SOIL)); }

    for (let x = 0; x < W; x++) this.g[this.I(x, y0 + ROWS)] = T.ROCK;
    this.g[this.I(door, y0 + ROWS)] = T.DOOR;
    if (this.g[this.I(door, y0 + ROWS - 1)] === T.ROCK) this.g[this.I(door, y0 + ROWS - 1)] = T.SOIL;
    if (h === HALLS - 1) { const p = spot(ROWS - 3, ROWS - 1, 0, 8) || [door, ROWS - 1]; info.chest = put(p[0], p[1], T.CHEST); }
    // the way in
    this.g[this.I(entry, y0)] = T.E; this.meta.delete(this.I(entry, y0));
    if (this.g[this.I(entry, y0 + 1)] === T.ROCK || this.g[this.I(entry, y0 + 1)] === T.BOULDER) this.g[this.I(entry, y0 + 1)] = T.SOIL;
    this.halls.push(info);
    return door;
  }

  // ---- derived ----------------------------------------------------------------------------------------------------
  get quota() { return this.easy ? Math.ceil(this.cfg.quota * 0.75) : this.cfg.quota; }
  perk(k) { return this.perks.includes(k); }
  walkT() { return WALK_T * (this.perk('legs') ? 0.75 : 1); }
  hitT() { return HIT_T * (this.perk('speed') ? 0.7 : 1); }
  magnet() { return (this.friends >= 7 ? 1 : 0) + (this.perk('magnet') ? 1 : 0); }
  hitsFor(type) { const n = HITS[type] || 1; return this.perk('power') && n > 1 ? Math.ceil(n * 0.6) : n; }
  hallGems(h = this.hall) { return h === this.hallDone ? this.got : this.quota; }
  objective(h = this.hall) { const a = this.halls[h]; return { job: a.job, done: Math.min(a.done, a.total), total: a.total }; }
  ready(h) { const a = this.halls[h]; return this.got >= this.quota && a.done >= a.total; }
  stars() {
    if (this.state !== 'won') return 0;
    return 1 + (this.total >= this.quota * HALLS + EXTRA_STAR ? 1 : 0) + (this.scarabs >= 3 ? 1 : 0);
  }
  /** The cells the sun beam crosses in a mirror hall (for drawing and for the eye). */
  beamPath(h = this.hall) {
    const a = this.halls[h]; if (!a.beam) return [];
    let { x, y, dx, dy } = a.beam; const pts = [[x, y]];
    for (let k = 0; k < 60; k++) {
      x += dx; y += dy;
      if (x < 0 || x >= W || y < a.y0 || y >= a.y0 + ROWS) break;
      const i = this.I(x, y);
      if (this.g[i] === T.MIRROR) { const s = this.meta.get(i).state; [dx, dy] = s ? [dy, dx] : [-dy, -dx]; pts.push([x, y]); } else if (this.g[i] === T.EYE) { pts.push([x, y]); return pts; }
    }
    pts.push([x, y]);
    return pts;
  }

  // ---- the child's taps ---------------------------------------------------------------------------------------------
  /** Noutta goes to (x, y), digging on the way, and uses what is there. Tapping the same hard thing again hurries her. */
  tap(x, y) {
    if (this.state !== 'play' || this.choices || !this.inside(x, y)) return false;
    const i = this.I(x, y);
    if (this.goal === i && this.hit) { this.hit.t += 0.12; return true; }
    const type = this.g[i];
    if (type === T.DOOR || type === T.LAVA || type === T.BLACK || type === T.WHEEL || type === T.SOURCE || type === T.EYE) return false;
    if (type === T.ROCK) return false;
    this.goal = i;
    if (this.hit && this.hit.i !== i) this.hit = null;
    return true;
  }

  _cost(i) {
    switch (this.g[i]) {
      case T.E: return this.wet[i] ? 1.6 : 1;
      case T.SOIL: case T.SAND: return 2.3;
      case T.GEM: return 1.9;
      case T.HARD: return 1 + this.hitsFor(T.HARD) * 1.4;
      case T.VEIN: return 9;
      case T.BOULDER: return 1 + this.hitsFor(T.BOULDER) * 1.4;
      case T.GEODE: return 40;
      default: return Infinity;
    }
  }

  /** Cheapest way from the hero to `goal`: the list of cells to step into (the last one is the goal). */
  path(goal) {
    const s = this.I(this.hero.x, this.hero.y); const n = this.g.length;
    if (goal === s) return [];
    const dist = new Float64Array(n).fill(Infinity); const prev = new Int32Array(n).fill(-1); const via = new Int32Array(n).fill(-1);
    dist[s] = 0; const open = [s];
    const lo = Math.max(0, Math.min(this.Y(s), this.Y(goal)) - SH) * W; const hi = Math.min(this.H, Math.max(this.Y(s), this.Y(goal)) + SH) * W;
    while (open.length) {
      let bi = 0; for (let k = 1; k < open.length; k++) if (dist[open[k]] < dist[open[bi]]) bi = k;
      const u = open[bi]; open[bi] = open[open.length - 1]; open.pop();
      if (u === goal) break;
      const ux = this.X(u); const uy = this.Y(u);
      for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
        const x = ux + dx; const y = uy + dy; if (!this.inside(x, y)) continue;
        const v = y * W + x; if (v < lo || v >= hi) continue;
        const c = v === goal ? 1 : this._cost(v); if (c === Infinity) continue;
        const land = this.portal.has(v) && v !== goal ? this.portal.get(v) : v;
        const d = dist[u] + c;
        if (d < dist[land]) { dist[land] = d; prev[land] = u; via[land] = v; if (!open.includes(land)) open.push(land); }
      }
    }
    if (prev[goal] < 0) return null;
    const out = [];
    for (let v = goal; v !== s; v = prev[v]) out.push(via[v]);
    return out.reverse();
  }

  // ---- time -----------------------------------------------------------------------------------------------------
  choosePerk(k) {
    if (!this.choices || !this.choices.includes(k)) return false;
    this.perks.push(k); this.choices = null; return true;
  }

  step(dt) {
    const ev = [];
    if (this.state !== 'play' || this.choices) return ev;
    this.t += dt;
    this._moveHero(dt, ev);
    this._gravity(dt, ev);
    this._flow(dt, ev);
    this._timers(dt, ev);
    this._magnet(ev);
    this._check(ev);
    return ev;
  }

  _moveHero(dt, ev) {
    const h = this.hero;
    if (h.dur) {
      h.t += dt;
      if (h.t < h.dur) return;
      h.dur = 0; h.t = 0; h.act = 'idle';
    }
    if (this.goal === null) { h.act = 'idle'; return; }
    const here = this.I(h.x, h.y);
    if (this.goal === here) { this.goal = null; h.act = 'idle'; return; }
    const way = this.path(this.goal);
    if (!way || !way.length) { this.goal = null; this.hit = null; h.act = 'idle'; ev.push({ type: 'blocked' }); return; }
    const next = way[0]; const type = this.g[next]; const nx = this.X(next); const ny = this.Y(next);
    if (nx !== h.x) h.face = nx > h.x ? 1 : -1;
    if (next === this.goal && USE.has(type)) { this._use(next, ev); this.goal = null; this.hit = null; h.dur = this.hitT() * 1.4; h.act = 'use'; return; }
    if (HITS[type]) {
      if (!this.hit || this.hit.i !== next) this.hit = { i: next, t: 0 };
      // pushing a boulder sideways is the quick way past it
      if (type === T.BOULDER && ny === h.y && this.at(nx * 2 - h.x, ny) === T.E) {
        const to = this.I(nx * 2 - h.x, ny); this.g[to] = T.BOULDER; this.g[next] = T.E; this.hit = null; this.v++; ev.push({ type: 'push', x: nx, y: ny }); h.dur = this.walkT(); h.act = 'use'; return;
      }
      h.act = 'dig'; h.tx = nx; h.ty = ny;
      this.hit.t += dt;
      if (this.hit.t < this.hitT()) return;
      this.hit.t = 0;
      this.dmg[next] += 1;
      if (this.dmg[next] < this.hitsFor(type)) { ev.push({ type: 'hit', x: nx, y: ny, cell: type }); return; }
      this._break(next, ev); this.hit = null;
      return;
    }
    // walk
    h.px = h.x; h.py = h.y; h.x = nx; h.y = ny; h.dur = this.walkT() * (this.wet[next] ? 1.5 : 1); h.t = 0; h.act = 'walk';
    if (this.portal.has(next)) { const to = this.portal.get(next); h.x = h.px = this.X(to); h.y = h.py = this.Y(to); ev.push({ type: 'portal', x: nx, y: ny }); if (this.goal === next) this.goal = null; else if (this.goal === to) this.goal = null; return; }
    ev.push({ type: 'step' });
    if (next === this.goal) this.goal = null;
  }

  _gem(i, n, ev) {
    const h = Math.min(HALLS - 1, (this.Y(i) / SH) | 0);
    this.total += n; if (h >= this.hallDone) this.got += n;
    ev.push({ type: 'gem', x: this.X(i), y: this.Y(i), n });
  }

  _break(i, ev) {
    const type = this.g[i]; const x = this.X(i); const y = this.Y(i); const h = (y / SH) | 0;
    this.g[i] = T.E; this.dmg[i] = 0; this.v++; this.falling.delete(i);
    ev.push({ type: 'break', x, y, cell: type });
    if (type === T.GEODE) this._geode(i, ev);
    if (type === T.GEM) this._gem(i, 1, ev);
    else if (type === T.VEIN) { this._gem(i, 4, ev); if (this.halls[h].job === 'vein') { this.halls[h].done++; ev.push({ type: 'job', x, y }); } }
    if (this.scarab.delete(i)) { this.scarabs++; ev.push({ type: 'scarab', x, y }); }
  }

  /** A geode cracks (a boulder lands on it, or she chips it open the slow way). */
  _geode(i, ev) {
    const h = (this.Y(i) / SH) | 0;
    ev.push({ type: 'geode', x: this.X(i), y: this.Y(i) });
    this._gem(i, 3, ev);
    if (this.halls[h].job === 'crush') { this.halls[h].done++; ev.push({ type: 'job', x: this.X(i), y: this.Y(i) }); }
  }

  _use(i, ev) {
    const type = this.g[i]; const x = this.X(i); const y = this.Y(i); const hall = this.halls[(y / SH) | 0]; const m = this.meta.get(i);
    const job = (name) => { if (hall.job === name) { hall.done++; ev.push({ type: 'job', x, y }); } };
    if (type === T.LANTERN) { if (!m.lit) { m.lit = 1; this.v++; ev.push({ type: 'light', x, y }); job('lanterns'); } }
    else if (type === T.CAGE) {
      this.dmg[i]++;
      if (this.dmg[i] < 3) { ev.push({ type: 'hit', x, y, cell: type }); this.goal = i; return; }
      this.g[i] = T.E; this.friends++; this.v++; ev.push({ type: 'free', x, y }); job('friends'); job('pipes');
    } else if (type === T.MIRROR) {
      m.state ^= 1; this.v++; ev.push({ type: 'rotate', x, y });
      const pts = this.beamPath((y / SH) | 0); const [ex, ey] = pts[pts.length - 1]; const e = this.I(Math.max(0, Math.min(W - 1, ex)), ey);
      if (this.g[e] === T.EYE && !this.meta.get(e).lit) { this.meta.get(e).lit = 1; ev.push({ type: 'beam', x: ex, y: ey }); job('mirrors'); }
    } else if (type === T.STONE) {
      const label = m.label;
      if (this.carry) this.meta.set(i, { label: this.carry }); else { this.g[i] = T.E; this.meta.delete(i); }
      this.carry = label; this.v++; ev.push({ type: 'pick', x, y, label });
    } else if (type === T.SOCKET) {
      if (m.filled || !this.carry) { ev.push({ type: 'wrong', x, y, why: m.filled ? 'full' : 'empty' }); return; }
      if (m.label) {
        const next = hall.done + 1;
        if (this.carry !== next || m.label !== next) { ev.push({ type: 'wrong', x, y, why: 'order', next }); return; }
      }
      m.filled = this.carry; this.carry = 0; this.v++; ev.push({ type: 'place', x, y }); job('keys'); job('numbers');
    } else if (type === T.BARREL) {
      if (!m.fuse) { m.fuse = 1; this._fuses.push({ i, t: 1.3 }); ev.push({ type: 'fuse', x, y }); }
    } else if (type === T.CHEST) {
      if (this.ready(HALLS - 1)) { this.state = 'won'; ev.push({ type: 'chest', x, y }, { type: 'won', stars: this.stars() }); } else ev.push({ type: 'wrong', x, y, why: 'locked' });
    }
  }

  _boom(i, ev) {
    const bx = this.X(i); const by = this.Y(i); const hall = this.halls[(by / SH) | 0];
    this.g[i] = T.E; this.meta.delete(i); this.v++;
    ev.push({ type: 'boom', x: bx, y: by });
    for (let y = by - 1; y <= by + 1; y++) for (let x = bx - 1; x <= bx + 1; x++) {
      if (!this.inside(x, y)) continue;
      const j = this.I(x, y); const t = this.g[j];
      if (t === T.BLACK) { this.g[j] = T.E; if (hall.job === 'blast') { hall.done++; ev.push({ type: 'job', x, y }); } ev.push({ type: 'break', x, y, cell: t }); }
      else if (t === T.SOIL || t === T.HARD || t === T.SAND || t === T.BOULDER || t === T.VEIN || t === T.GEM) this._break(j, ev);
    }
    if (hall.done < hall.total || hall.job !== 'blast') this._respawn.push({ i, t: 3.5 });
  }

  _timers(dt, ev) {
    for (const f of this._fuses) { f.t -= dt; if (f.t <= 0) this._boom(f.i, ev); }
    this._fuses = this._fuses.filter((f) => f.t > 0);
    for (const r of this._respawn) {
      r.t -= dt;
      if (r.t <= 0) {
        if (this.g[r.i] === T.E && r.i !== this.I(this.hero.x, this.hero.y)) { this.g[r.i] = T.BARREL; this.meta.set(r.i, { home: 1 }); this.v++; r.done = true; ev.push({ type: 'barrel', x: this.X(r.i), y: this.Y(r.i) }); } else r.t = 0.5;
      }
    }
    this._respawn = this._respawn.filter((r) => !r.done);
    // gem rain
    const hall = this.halls[this.hall];
    if (hall.job === 'rain' && !this.ready(this.hall)) {
      this._rain += dt;
      if (this._rain > (this.easy ? 0.9 : 1.15)) {
        this._rain = 0;
        const cols = [1, 4, 7]; const x = cols[Math.floor(this._rr() * 3)]; const i = this.I(x, hall.y0);
        if (this.g[i] === T.E && i !== this.I(this.hero.x, this.hero.y)) { this.g[i] = T.GEM; this.falling.add(i); this.meta.set(i, { rain: 1 }); this.v++; ev.push({ type: 'rain', x, y: hall.y0 }); }
        else if (this.g[i] === T.E) this._gem(i, 1, ev);
      }
    }
  }

  _gravity(dt, ev) {
    this._grav += dt;
    if (this._grav < 0.16) return;
    this._grav = 0;
    const heroI = this.I(this.hero.x, this.hero.y);
    for (let i = this.g.length - W - 1; i >= 0; i--) {
      const type = this.g[i];
      const rainGem = type === T.GEM && this.falling.has(i);
      if (type !== T.BOULDER && type !== T.SAND && !rainGem) continue;
      const b = i + W; const below = this.g[b];
      if (below === T.E) {
        if (b === heroI) { if (rainGem) { this.g[i] = T.E; this.falling.delete(i); this.v++; this._gem(i, 1, ev); } continue; }   // she holds it up; it waits
        this.g[b] = type; this.g[i] = T.E; this.dmg[b] = this.dmg[i]; this.dmg[i] = 0;
        if (this.meta.has(i)) { this.meta.set(b, this.meta.get(i)); this.meta.delete(i); }
        if (this.scarab.delete(i)) this.scarab.add(b);
        this.falling.delete(i); this.falling.add(b); this.v++;
        if (this.hit && this.hit.i === i) this.hit = null;
      } else if (below === T.GEODE && type === T.BOULDER && this.falling.has(i)) {
        this.falling.delete(i); this.g[b] = T.E; this.v++;
        this._geode(b, ev);
      } else if (this.falling.delete(i)) ev.push({ type: 'land', x: this.X(i), y: this.Y(i), cell: type });
    }
  }

  _flow(dt, ev) {
    this._water += dt;
    if (this._water < 0.14) return;
    this._water = 0;
    const add = [];
    const h = this.hall; const y0 = this.halls[h].y0;
    for (let i = y0 * W; i < (y0 + SH) * W; i++) {
      if (!this.wet[i] && this.g[i] !== T.SOURCE) continue;
      // wet[] is how much further this water can still run sideways, so a hall never floods completely
      const reach = this.g[i] === T.SOURCE ? REACH : this.wet[i];
      const x = this.X(i); const below = i + W;
      if (this.g[below] === T.E && !this.wet[below]) { add.push([below, reach]); continue; }
      if (reach < 2) continue;
      if (x > 0 && this.g[i - 1] === T.E && !this.wet[i - 1]) add.push([i - 1, reach - 1]);
      if (x < W - 1 && this.g[i + 1] === T.E && !this.wet[i + 1]) add.push([i + 1, reach - 1]);
    }
    for (const [j, r] of add) { if (!this.wet[j]) { this.wet[j] = r; this.v++; ev.push({ type: 'water', x: this.X(j), y: this.Y(j) }); } }
    const hall = this.halls[h];
    if (hall.job !== 'water' && hall.job !== 'lava') return;
    for (let i = y0 * W; i < (y0 + ROWS) * W; i++) {
      const type = this.g[i];
      if (type !== T.LAVA && type !== T.WHEEL) continue;
      const x = this.X(i);
      const wet = (x > 0 && this.wet[i - 1]) || (x < W - 1 && this.wet[i + 1]) || (i >= W && this.wet[i - W]) || this.wet[i + W];
      if (!wet) continue;
      if (type === T.LAVA) { this.g[i] = T.E; this.v++; hall.done++; ev.push({ type: 'cool', x, y: this.Y(i) }, { type: 'job', x, y: this.Y(i) }); }
      else if (!this.meta.get(i).on) { this.meta.get(i).on = 1; this.v++; hall.done++; ev.push({ type: 'wheel', x, y: this.Y(i) }, { type: 'job', x, y: this.Y(i) }); }
    }
  }

  _magnet(ev) {
    const r = this.magnet(); if (!r) return;
    const h = this.hero;
    for (let y = h.y - r; y <= h.y + r; y++) for (let x = h.x - r; x <= h.x + r; x++) {
      if (!this.inside(x, y) || ((y / SH) | 0) !== this.hall) continue;
      const i = this.I(x, y);
      if (this.g[i] === T.GEM && !this.portal.has(i)) { this.g[i] = T.E; this.v++; this.falling.delete(i); this._gem(i, 1, ev); if (this.goal === i) this.goal = null; if (this.hit && this.hit.i === i) this.hit = null; }
    }
  }

  _check(ev) {
    const h = this.hallDone;
    if (h >= HALLS - 1) { if (!this._chestOpen && this.ready(HALLS - 1)) { this._chestOpen = true; ev.push({ type: 'unlock', x: this.X(this.halls[h].chest), y: this.Y(this.halls[h].chest) }); } return; }
    if (this.hall !== h || !this.ready(h)) return;
    const a = this.halls[h]; const i = this.I(a.door, a.y0 + ROWS);
    a.open = true; this.g[i] = T.E; this.hallDone = h + 1; this.got = 0; this.v++;
    ev.push({ type: 'open', x: a.door, y: a.y0 + ROWS });
    const left = PERKS.filter((k) => !this.perks.includes(k));
    if (left.length) { const k = (this.cfg.id + h) % left.length; this.choices = left.length === 1 ? [left[0]] : [left[k], left[(k + 1) % left.length]]; ev.push({ type: 'perk' }); }
  }
}

export function normalizeSave(raw) {
  const s = { unlocked: 1, stars: {}, muted: false };
  if (!raw || typeof raw !== 'object') return s;
  const u = Number(raw.unlocked);
  if (Number.isFinite(u)) s.unlocked = Math.max(1, Math.min(LEVELS.length, Math.floor(u)));
  if (raw.stars && typeof raw.stars === 'object') {
    for (const [k, v] of Object.entries(raw.stars)) {
      const id = Number(k); const n = Number(v);
      if (Number.isInteger(id) && id >= 1 && id <= LEVELS.length && Number.isFinite(n)) s.stars[id] = Math.max(0, Math.min(3, Math.floor(n)));
    }
  }
  s.muted = raw.muted === true;
  for (const id of Object.keys(s.stars)) if (Number(id) >= s.unlocked && s.stars[id] > 0) s.unlocked = Math.min(LEVELS.length, Number(id) + 1);
  return s;
}

/** Records a finished level: keeps the best stars and opens the next level. */
export function recordWin(save, level, stars) {
  const s = normalizeSave(save);
  s.stars[level] = Math.max(s.stars[level] || 0, stars);
  s.unlocked = Math.max(s.unlocked, Math.min(LEVELS.length, level + 1));
  return s;
}
