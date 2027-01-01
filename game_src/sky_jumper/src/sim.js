// Sky Jumper with no drawing (an endless-jumper in the spirit of the classic doodle games, with an ORIGINAL creature): the creature
// bounces up from platform to platform by itself; the child steers it left and right (the screen wraps around). Normal, moving and
// crumbling platforms, springs, a bunch of balloons and a kite, friendly monsters that can be bounced on or shot with a tap.
// Falling just restarts the climb (best height is kept). World units: x 0..10, y up. Deterministic with a seed.
import { rng, clamp } from '../../cozy_kit/ui.js';

export const W = 10;
export const G = 24;
export const JUMP = 13.5;
export const SPRING = 21;

/** Height zones (Phase 2G): the climb is divided into named 60-unit bands — the same
 * 60-unit step the generator's difficulty `level` already used, so the first four zones
 * formalise the climb that always existed (ids/thresholds frozen, pinned by tests) and
 * five NEW zones are appended above them (240+). Difficulty keeps following the existing
 * `_gen` formula (gap/crumble/move chances grow gently and are already capped), so the
 * new zones continue the curve with no change to generation at all. `top`/`bot` are the
 * zone's sky colours (RGB) and `dress` names its code-drawn dressing in main.js.
 * A zone's passport stamp is earned by REACHING the zone (best height entering it). */
export const ZONES = [
  { id: 'rooftops', at: 0, icon: '🏠', name: { ar: 'سطوح الحارة', en: 'Rooftop Garden' }, top: [120, 200, 255], bot: [228, 246, 255], dress: 'birds' },
  { id: 'kites', at: 60, icon: '🪁', name: { ar: 'طيارات الحارة', en: 'Kite Sky' }, top: [99, 176, 243], bot: [214, 240, 255], dress: 'kites' },
  { id: 'clouds', at: 120, icon: '☁️', name: { ar: 'بحر السحاب', en: 'Cloud Sea' }, top: [78, 152, 231], bot: [200, 232, 255], dress: 'cloudsea' },
  { id: 'balloons', at: 180, icon: '🎈', name: { ar: 'بالونات الأقصر', en: 'Luxor Balloons' }, top: [64, 132, 218], bot: [186, 222, 250], dress: 'balloons' },
  { id: 'rainbow', at: 240, icon: '🌈', name: { ar: 'قوس قزح', en: 'Rainbow Ridge' }, top: [88, 140, 225], bot: [255, 214, 235], dress: 'rainbow' },
  { id: 'sunset', at: 300, icon: '🌅', name: { ar: 'غروب النيل', en: 'Nile Sunset' }, top: [255, 140, 80], bot: [255, 205, 130], dress: 'sunset' },
  { id: 'stars', at: 360, icon: '⭐', name: { ar: 'نجوم سيناء', en: 'Sinai Stars' }, top: [38, 48, 110], bot: [110, 90, 170], dress: 'stars' },
  { id: 'moon', at: 420, icon: '🌙', name: { ar: 'قمر أسوان', en: 'Aswan Moon' }, top: [18, 24, 64], bot: [70, 80, 140], dress: 'moon' },
  { id: 'galaxy', at: 480, icon: '🚀', name: { ar: 'مجرة النطاط', en: 'Jumper Galaxy' }, top: [8, 8, 32], bot: [48, 32, 96], dress: 'galaxy' },
];

/** Index of the zone a height is in (0-based, clamped to the top zone). Pure. */
export function zoneIndexAt(height) {
  const hgt = Math.max(0, Number(height) || 0);
  let i = 0;
  while (i + 1 < ZONES.length && hgt >= ZONES[i + 1].at) i++;
  return i;
}
export function zoneAt(height) { return ZONES[zoneIndexAt(height)]; }

/** Sky passport entries for a save: one stamp per zone, earned by reaching that zone.
 * Derived PURELY from the existing save's `best` (score = height × 10) — no new
 * persistence, so old saves migrate for free: a climber whose best already passes a
 * new zone's threshold sees its stamp filled. Fresh saves (best 0) show all outlines. */
export function passportEntries(save) {
  const { best } = normalizeSave(save);
  return ZONES.map((zone) => ({ zone, unlocked: best > 0 && best >= zone.at * 10 }));
}

/** The stages: four in each of the nine skies. Short, kind, and each a little longer than the one before. */
export const PER_WORLD = 4;
export const LEVELS = ZONES.flatMap((zone, w) => [0, 1, 2, 3].map((k) => ({ n: w * PER_WORLD + k + 1, world: w, k, goal: 110 + k * 25 + w * 10 })));
/** What each sky adds on top of the ones before it. */
export const FEATURES = { coins: 0, move: 1, lift: 2, wind: 3, thorns: 4 };
export const levelInfo = (n) => LEVELS[clamp((n | 0) - 1, 0, LEVELS.length - 1)];

export class Climb {
  constructor(opts = {}) {
    this.easy = !!opts.easy;
    this.rand = rng((opts.seed ?? 5) + 3);
    this.p = { x: W / 2, y: 1, vy: JUMP, face: 1, fly: 0, flyKind: null, shield: 0 };
    this.plats = [];
    this.mons = [];
    this.items = [];
    this.shots = [];
    this.top = 0; // highest generated y
    this.height = 0; this.best = 0; this.time = 0; this.state = 'play'; this.events = []; this.targetX = W / 2; this.id = 1;
    this.rescues = this.easy ? 3 : 0; // easy mode (young children): a soft bubble catches a fall up to 3 times per climb
    this.zoneIdx = 0; // current height zone (ZONES index); a 'zone' event fires once per new zone entered
    // a stage: a goal to reach, three stars on the way, and the child is never dropped
    this.level = opts.level ? levelInfo(opts.level) : null;
    this.stars = [];
    if (this.level) { this.easy = true; this.rescues = 99; this.zoneIdx = this.level.world; this.starsGot = 0; }
    this.coins = 0; this.wind = 0;
    // every fourth stage ends with a big friendly-looking troublemaker to knock out of the sky; every stage has a coin mission
    this.mission = this.level ? 10 + this.level.world : 0;
    this.boss = this.level && this.level.k === 3 ? { x: W / 2, y: this.level.goal + 5.2, hp: 5, max: 5, dx: 1 } : null;
    this.plats.push({ id: this.id++, x: W / 2, y: 0, w: 2.2, kind: 'normal', vx: 0, dead: false });
    this._gen(16);
  }

  steer(v) { this.targetX = clamp(v, 0, 1) * W; }
  shoot() { if (this.state !== 'play') return false; this.shots.push({ x: this.p.x, y: this.p.y + 0.6, vy: 18, life: 1.1 }); this.events.push({ type: 'shoot' }); return true; }

  _genLevel(upTo) {
    const { world, k, goal } = this.level;
    while (this.top < Math.min(upTo, goal)) {
      this.top = Math.min(goal, this.top + 1.5 + Math.min(0.5, world * 0.07) + this.rand() * 0.6);
      if (this.top >= goal) { this.plats.push({ id: this.id++, x: W / 2, y: goal, w: W, kind: 'finish', vx: 0, dead: false }); break; }
      const r = this.rand();
      const moves = world >= FEATURES.move ? Math.min(0.3, 0.08 + world * 0.02 + (k === 1 ? 0.1 : 0)) : 0;
      const lifts = world >= FEATURES.lift ? 0.1 + (k === 2 ? 0.1 : 0) : 0;
      let kind = r < 0.07 ? (this.top < goal - 12 ? 'spring' : 'normal') : r < 0.07 + moves ? 'move' : r < 0.07 + moves + lifts ? 'lift' : 'normal';
      const prev = this.plats[this.plats.length - 1];
      const x = clamp(prev.x + (this.rand() - 0.5) * 7, 1.4, W - 1.4);
      const pl = { id: this.id++, x, y: this.top, w: kind === 'spring' ? 2 : 2.7 - Math.min(0.6, world * 0.06 + k * 0.05), kind, vx: kind === 'move' ? (this.rand() < 0.5 ? -1.2 : 1.2) : 0, dead: false };
      if (kind === 'lift') pl.base = pl.y;
      this.plats.push(pl);
      // breaking planks are extras beside the way up, never a needed step
      if (world >= 2 && r > 0.86) this.plats.push({ id: this.id++, x: (pl.x + 5) % W, y: this.top - 0.7, w: 1.8, kind: 'crumble', vx: 0, dead: false });
      const at = this.stars.length;
      if (at < 3 && this.top >= goal * [0.25, 0.55, 0.82][at]) this.stars.push({ id: this.id++, x: pl.x, y: this.top + 1, taken: false });
      if ((k >= 2 || world >= 3) && this.rand() < 0.04 + k * 0.01) this.mons.push({ id: this.id++, x: 1 + this.rand() * (W - 2), y: this.top + 1.5, hp: 1, dx: 1 });
      // spiky balls drift beside the way up: they cannot be squashed, only steered around
      if (world >= FEATURES.thorns && this.top > 20 && this.top < goal - 8 && this.rand() < 0.035 + k * 0.01) this.mons.push({ id: this.id++, x: (pl.x + 4.5) % W, y: this.top + 0.9, hp: 1, dx: this.rand() < 0.5 ? 0.6 : -0.6, thorn: true });
      // a little line of coins to collect
      if (this.rand() < 0.16) for (let i = 0; i < 3; i++) this.items.push({ id: this.id++, kind: 'coin', x: pl.x, y: this.top + 0.7 + i * 0.6 });
      if (this.rand() < 0.07 && this.top < goal - 14) this.items.push({ id: this.id++, kind: this.rand() < 0.6 ? 'propeller' : this.rand() < 0.5 ? 'jetpack' : 'bubble', x: pl.x, y: this.top + 0.8 });
    }
  }

  _gen(upTo) {
    if (this.level) { this._genLevel(upTo); return; }
    while (this.top < upTo) {
      const level = Math.floor(this.top / 60);
      let gap = (this.easy ? 1.6 : 1.9) + Math.min(1.8, level * 0.35) + this.rand() * 0.8;
      // New-zone territory only (Phase 2G, top ≥ 240 = the appended zones): the uncapped
      // formula outgrows the jump apex (13.5² / 2·24 ≈ 3.8) from level 4 up, walling the
      // climb. Capping the gap at 3.4 there keeps every hop reachable while the move /
      // crumble chances below keep rising gently. Generation below 240 is byte-identical.
      if (this.top >= 240) gap = Math.min(gap, 3.4);
      this.top += gap;
      const k = this.rand();
      const kind = k < 0.12 + level * 0.03 ? 'move' : k < 0.2 + level * 0.05 ? 'crumble' : k < 0.26 ? 'spring' : 'normal';
      const pl = { id: this.id++, x: 1 + this.rand() * (W - 2), y: this.top, w: kind === 'spring' ? 1.6 : 2.0 - Math.min(0.5, level * 0.1), kind, vx: kind === 'move' ? (this.rand() < 0.5 ? -1.6 : 1.6) : 0, dead: false };
      this.plats.push(pl);
      if (this.rand() < 0.05 && level >= 1 && !this.easy) this.mons.push({ id: this.id++, x: 1 + this.rand() * (W - 2), y: this.top + 1.5, hp: 1, dx: 1 });
      if (this.rand() < 0.04) { const k2 = this.rand() < 0.6 ? 'propeller' : 'jetpack'; this.itemNo = (this.itemNo || 0) + 1; this.items.push({ id: this.id++, kind: this.itemNo % 3 === 0 ? 'bubble' : k2, x: pl.x, y: this.top + 0.8 }); } // every 3rd pickup is a safety bubble (no extra random draws: old seeds keep their layout)
    }
  }

  step(dt) {
    const ev = (this.events = []);
    if (this.state !== 'play') return ev;
    this.time += dt;
    const p = this.p;
    // steering with a little smoothing; wraps at the sides
    let dx = this.targetX - p.x;
    if (dx > W / 2) dx -= W; else if (dx < -W / 2) dx += W;
    p.x += clamp(dx, -9 * dt, 9 * dt) * 1.0;
    if (Math.abs(dx) > 0.05) p.face = Math.sign(dx);
    // windy skies blow in bands: calm, then right, calm, then left
    this.wind = this.level && this.level.world >= FEATURES.wind ? [0, 1.6, 0, -1.6][Math.floor(p.y / 14 + 4) % 4] : 0;
    p.x += this.wind * dt;
    if (p.x < 0) p.x += W; if (p.x > W) p.x -= W;
    for (const pl of this.plats) if (pl.kind === 'lift') pl.y = pl.base + Math.sin(this.time * 1.8 + pl.id) * 0.45;
    p.shield = Math.max(0, p.shield - dt);
    if (p.fly > 0) { p.fly -= dt; p.vy = p.flyKind === 'jetpack' ? 15 : 11; if (p.fly <= 0) { p.flyKind = null; ev.push({ type: 'flyEnd' }); } }
    else p.vy -= G * dt;
    const prevY = p.y;
    p.y += p.vy * dt;
    // landing on platforms from above
    if (p.vy < 0 && p.fly <= 0) {
      for (const pl of this.plats) {
        if (pl.dead) continue;
        if (prevY >= pl.y + 0.05 && p.y <= pl.y + 0.05 && Math.abs(p.x - pl.x) < pl.w / 2 + 0.25) {
          if (pl.kind === 'crumble') { pl.dead = true; ev.push({ type: 'crumble' }); continue; }
          if (pl.kind === 'finish' && this.boss && this.boss.hp > 0) {
            // the landing is the arena: every bounce throws a ball at the boss by itself
            p.y = pl.y + 0.05; p.vy = JUMP; this.shots.push({ x: p.x, y: p.y + 0.6, vy: 14, life: 1.4 }); ev.push({ type: 'bounce' }); break;
          }
          if (pl.kind === 'finish') { p.y = pl.y; p.vy = 0; this.state = 'won'; this.height = pl.y; ev.push({ type: 'win', stars: this.rating }); return ev; }
          p.vy = pl.kind === 'spring' ? SPRING : JUMP; ev.push({ type: pl.kind === 'spring' ? 'spring' : 'bounce' }); break;
        }
      }
    }
    for (const pl of this.plats) if (pl.kind === 'move' && !pl.dead) { pl.x += pl.vx * dt; if (pl.x < 1 || pl.x > W - 1) pl.vx = -pl.vx; }
    for (const s of this.stars) if (!s.taken && Math.hypot(s.x - p.x, s.y - p.y - 0.4) < 1.1) { s.taken = true; this.starsGot++; ev.push({ type: 'star', x: s.x, y: s.y, got: this.starsGot }); }
    // flying past the goal still lands on it
    if (this.level && p.fly > 0 && p.y > this.level.goal - 2) { p.fly = 0; p.flyKind = null; ev.push({ type: 'flyEnd' }); }
    // items, monsters, shots
    for (const it of this.items) { if (it.taken) continue; if (Math.hypot(it.x - p.x, it.y - p.y) < 0.8) { it.taken = true; if (it.kind === 'coin') { this.coins++; ev.push({ type: 'coin', x: it.x, y: it.y }); } else if (it.kind === 'bubble') { p.shield = 6; ev.push({ type: 'power', kind: 'bubble' }); } else { p.fly = it.kind === 'jetpack' ? 2.6 : 3.2; p.flyKind = it.kind; ev.push({ type: 'power', kind: it.kind }); } } }
    for (const m of this.mons) {
      if (m.dead) continue;
      m.x += m.dx * 1.2 * dt; if (m.x < 1 || m.x > W - 1) m.dx = -m.dx;
      if (m.thorn) { if (Math.hypot(m.x - p.x, m.y - p.y) < 0.75 && p.shield <= 0 && p.fly <= 0) { p.vy = -3; p.shield = 1.5; ev.push({ type: 'bonk' }); } continue; }
      if (Math.hypot(m.x - p.x, m.y - p.y) < 0.9) {
        // no stomping: the creature is only tickled and floats off, with a small nudge so a falling child can recover
        if (p.vy < 0 || p.fly > 0 || this.level) { m.dead = true; p.vy = Math.max(p.vy, JUMP * 0.6); ev.push({ type: 'squash' }); } else if (p.shield <= 0) { p.vy = -4; p.shield = 1.2; ev.push({ type: 'bonk' }); }
      }
    }
    for (const s of this.shots) { s.y += s.vy * dt; s.life -= dt; for (const m of this.mons) if (!m.dead && !m.thorn && Math.hypot(m.x - s.x, m.y - s.y) < 0.9) { m.dead = true; s.life = 0; ev.push({ type: 'squash' }); } }
    const B = this.boss;
    if (B && B.hp > 0) {
      B.x += B.dx * 1.6 * dt; if (B.x < 2 || B.x > W - 2) B.dx = -B.dx;
      for (const s of this.shots) {
        if (s.life <= 0 || p.y < this.level.goal - 10) continue;
        // balls thrown near the boss bend toward it, so a little child wins too
        s.x += clamp(B.x - s.x, -14 * dt, 14 * dt);
        if (Math.hypot(B.x - s.x, B.y - s.y) < 1.5) { s.life = 0; B.hp--; ev.push({ type: B.hp > 0 ? 'bosshit' : 'bossdown', x: B.x, y: B.y }); }
      }
    }
    this.shots = this.shots.filter((s) => s.life > 0);
    this.height = Math.max(this.height, p.y); this.best = Math.max(this.best, this.height);
    const zi = zoneIndexAt(this.height);
    if (!this.level && zi > this.zoneIdx) { this.zoneIdx = zi; ev.push({ type: 'zone', zone: ZONES[zi], index: zi }); }
    this._gen(this.height + 18);
    // clean up far below
    this.plats = this.plats.filter((pl) => pl.y > this.height - 14);
    this.mons = this.mons.filter((m) => m.y > this.height - 14);
    this.items = this.items.filter((i) => i.y > this.height - 14 && !i.taken);
    const low = this.height - (this.level ? 6.5 : 12);
    if (p.y < low && this.rescues > 0) {
      // Young children are never dropped: a bubble lifts the creature onto the nearest platform above and bounces it on.
      const cand = this.plats.filter((pl) => !pl.dead && pl.y > p.y + 2 && pl.y <= this.height + 1).sort((a, b) => a.y - b.y)[0];
      if (cand) { this.rescues--; p.y = cand.y + 0.4; p.x = cand.x; p.vy = JUMP; p.shield = 1.2; ev.push({ type: 'rescue', left: this.rescues }); return ev; }
    }
    if (p.y < this.height - 12) { this.state = 'over'; ev.push({ type: 'over', height: Math.round(this.height * 10) }); }
    return ev;
  }

  /** One star for arriving, more for the stars picked up on the way. */
  get rating() { return this.starsGot >= 3 ? 3 : this.starsGot >= 1 ? 2 : 1; }

  get score() { return Math.round(this.height * 10); }
}

/** The furthest stage that may be played: the one after the last finished. */
export function unlockedLevel(save) {
  const done = Object.keys((save && save.stars) || {}).filter((n) => save.stars[n] > 0).map(Number);
  return Math.min(LEVELS.length, done.length ? Math.max(...done) + 1 : 1);
}

export function normalizeSave(s) {
  const o = s && typeof s === 'object' ? s : {};
  const out = { best: Math.max(0, Math.floor(Number(o.best)) || 0), muted: !!o.muted };
  // the stages and the chosen friend are kept only once they exist, so an older save stays as it was
  if (o.stars && typeof o.stars === 'object') {
    out.stars = {};
    for (const [n, v] of Object.entries(o.stars)) if (+n >= 1 && +n <= LEVELS.length) out.stars[+n] = clamp(Math.floor(+v) || 0, 0, 3);
  }
  if (o.hero === 'boy' || o.hero === 'girl') out.hero = o.hero;
  return out;
}
