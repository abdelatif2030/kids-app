// «أسماك الأعماق» — the rules with no drawing. A small fish swims (drag to steer) and eats creatures smaller than
// itself; bigger predators warn with a "!" and then lunge; a short DASH escapes. There are twelve seas (levels.js),
// each made of four stages with their own goal, so a dive is long and changes as it goes. Losing all hearts only
// means "carry on from this stage". x is along the sea, z is depth (down is +). One world unit is 10 cm.
import { LEVELS, BOSSES, RIVALS } from './levels.js';

export { LEVELS, BOSSES, RIVALS };

export const SPECIES = {
  plankton: { cm: [2, 3], speed: 0.4, ar: 'بلانكتون', en: 'Plankton' },
  shrimp: { cm: [3, 5], speed: 1.2, ar: 'جمبري', en: 'Shrimp' },
  jelly: { cm: [8, 16], speed: 0.5, ar: 'قنديل البحر', en: 'Jellyfish' },
  sardine: { cm: [4, 7], speed: 3.0, ar: 'سردين', en: 'Sardine' },
  damsel: { cm: [6, 10], speed: 2.2, ar: 'سمكة صغيرة', en: 'Damselfish' },
  butterfly: { cm: [11, 18], speed: 2.0, ar: 'سمكة الفراشة', en: 'Butterflyfish' },
  puffer: { cm: [16, 24], speed: 1.3, ar: 'السمكة المنفوخة', en: 'Pufferfish' },
  tilapia: { cm: [8, 20], speed: 2.4, ar: 'بلطي', en: 'Tilapia' },
  catfish: { cm: [14, 30], speed: 1.9, ar: 'قرموط', en: 'Catfish' },
  squid: { cm: [35, 70], speed: 3.4, squid: true, ar: 'حبار', en: 'Squid' },
  mackerel: { cm: [25, 40], speed: 3.2, ar: 'ماكريل', en: 'Mackerel' },
  lantern: { cm: [30, 60], speed: 1.8, ar: 'سمكة الفانوس', en: 'Lanternfish' },
  tuna: { cm: [80, 130], speed: 3.4, ar: 'تونة', en: 'Tuna' },
  grouper: { cm: [50, 70], speed: 2.4, predator: true, ar: 'الهامور', en: 'Grouper' },
  barracuda: { cm: [110, 140], speed: 3.6, predator: true, ar: 'باراكودا', en: 'Barracuda' },
  angler: { cm: [90, 150], speed: 2.2, predator: true, ar: 'أبو الشص', en: 'Anglerfish' },
  shark: { cm: [240, 240], speed: 3.8, predator: true, ar: 'القرش', en: 'Shark' },
  catfishbig: { cm: [90, 120], speed: 2.4, predator: true, ar: 'قرموط كبير', en: 'Giant catfish' },
};

export const EAT = 0.9; // you can eat anything up to 90% of your size
export const DANGER = 1.15; // anything 15% bigger than you can bite you
export const DASH_CD = 2.2;
const DASH_T = 0.45;
const BOSS_DIZZY = 3.4;

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
const U = (cm) => cm / 10;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

export class Sea {
  /** opts: { level (0..11), stage (start again from here), easy, seed, pearls (already found) } */
  constructor(opts = {}) {
    this.levelIndex = clamp(opts.level ?? 0, 0, LEVELS.length - 1);
    const lv = (this.level = LEVELS[this.levelIndex]);
    this.easy = !!opts.easy;
    this.rand = rng(opts.seed ?? 5);
    this.gift = rng((opts.seed ?? 5) * 7 + 3); // its own dice, so gifts never change how the sea behaves
    this.half = lv.half;
    this.halfY = lv.halfY;
    this.stageIndex = clamp(opts.stage ?? 0, 0, lv.stages.length - 1);
    let cm = lv.cm;
    for (let i = 0; i < this.stageIndex; i++) if (lv.stages[i].type === 'grow') cm = lv.stages[i].cm;
    this.fish = { x: 0, z: 0, cm, a: Math.PI / 2, vx: 0, vz: 0, dashT: 0, dashCd: 0, invul: 0, air: false, jumpCd: 0 };
    this.lives = this.easy ? 5 : 4;
    this.maxLives = this.lives;
    this.limit = this.easy ? 660 : 540;
    this.left = this.limit;
    this.t = 0;
    this.state = 'play'; // play -> won | lost
    this.evolved = lv.stages.slice(0, this.stageIndex).some((s) => s.evolve);
    this.light = 1;
    this.creatures = [];
    this.goals = []; // things to reach in this stage (pearls, rings, lanterns, babies)
    this.hazards = [];
    this.boss = null;
    this.home = null;
    this.rivals = [];
    this.nextId = 1;
    this.eaten = 0;
    this.bites = 0;
    this.pearls = opts.pearls ?? 0; // golden pearls in clams, three hidden in every sea
    this.combo = 0;
    this.comboT = 0;
    this.baitT = 20;
    this.move = { x: 0, z: 0 };
    this.events = [];
    this.pending = [];
    this.score = 0;
    this.mult = 1;
    this.meter = 0;
    this.items = [];
    this.itemT = 5;
    this.flyT = 1;
    this.power = { speed: 0, shield: 0, magnet: 0 };
    this.streams = [];
    if (lv.feature === 'current') for (let i = 0; i < 3; i++) this.streams.push({ z: (i - 1) * this.halfY * 0.62, h: this.halfY * 0.13, v: i % 2 ? -4 : 4 });
    this.flow = lv.feature === 'flow' ? 1.5 : 0;
    this.vents = [];
    if (lv.feature === 'vents') for (let x = -this.half + 12, i = 0; x < this.half - 8; x += 17, i++) this.vents.push({ x: x + (this.gift() - 0.5) * 6, h: this.halfY * (0.9 + this.gift() * 0.7), t: i * 1.3, phase: 'quiet' });
    if (lv.feature === 'rivals') this.rivals = RIVALS.map((r, i) => ({ ...r, x: (i - 1.5) * 8, z: (i % 2 ? 1 : -1) * 4, a: Math.PI / 2, n: 0, t: i }));
    this.stage = null;
    this._startStage();
    for (let i = 0; i < 24; i++) this._spawn(true);
  }

  get r() { return U(this.fish.cm) * 0.5; }
  get top() { return 2.6 + U(this.fish.cm) * 0.9; }
  setMove(x, z) { const l = Math.hypot(x, z); this.move = l > 1 ? { x: x / l, z: z / l } : { x, z }; }

  dash() {
    const f = this.fish;
    if (f.dashCd > 0 || this.state !== 'play') return false;
    f.dashT = DASH_T;
    f.dashCd = DASH_CD;
    this.pending.push({ type: 'dash' });
    return true;
  }

  // ---- stages ---------------------------------------------------------------------------------------------------------

  _startStage() {
    const def = this.level.stages[this.stageIndex];
    this.stage = { ...def, done: 0, need: def.type === 'grow' ? def.eats : def.type === 'survive' ? def.secs : def.type === 'boss' ? def.hits : def.n, t: 0, from: this.fish.cm };
    this.goals = [];
    this.hazards = [];
    this.boss = null;
    this.home = null;
    this.hazardT = 2.5;
    for (const r of this.rivals) r.n = 0;
    if (this.lives !== undefined && this.stageIndex > 0) this.lives = Math.min(this.maxLives, this.lives + 1); // a heart back for every stage done
    if (def.type === 'escort') this.home = { x: 0, z: this.halfY - 2.5 };
    if (def.type === 'boss') this._newBoss(def);
    if (def.type === 'hunt') for (let i = 0; i < 4; i++) this._spawnPrey(def.kind);
    this._placeGoal();
    this._spawnPearl();
    this.pending.push({ type: 'stage', index: this.stageIndex });
  }

  /** A spot a good swim away from the fish (so every goal is a little journey). */
  _farSpot(secs, opts = {}) {
    const f = this.fish;
    const want = Math.min(this.half * 1.5, this.top * secs);
    const lim = this.half - 5;
    let side = this.rand() < 0.5 ? -1 : 1;
    if (Math.abs(f.x + side * want) > lim) side = -side;
    const x = clamp(f.x + side * want * (0.8 + this.rand() * 0.35), -lim, lim);
    let z;
    if (opts.sky) z = -this.halfY - 1.4 - this.rand() * 2.2;
    else if (opts.low) z = this.halfY * (0.55 + this.rand() * 0.3);
    else z = (this.rand() * 1.5 - 0.75) * this.halfY;
    return { x, z };
  }

  _placeGoal() {
    const s = this.stage;
    const lv = this.level;
    if (s.done >= s.need || this.goals.length) return;
    if (s.type === 'collect') {
      // in the deep the treasures go lower and lower
      const p = this._farSpot(5.2, { sky: s.sky, low: s.low });
      this.goals.push({ id: this.nextId++, kind: s.item, ...p, r: 1.3 });
    } else if (s.type === 'rings') {
      const p = this._farSpot(3.6, { sky: s.sky });
      if (lv.feature === 'current') {
        // rings wait downstream, so the current carries you to them
        const f = this.fish;
        const open = this.streams.filter((c) => (c.v > 0 ? this.half - 6 - f.x : f.x + this.half - 6) > 14);
        const c = open[s.done % open.length] ?? this.streams[0];
        p.z = c.z;
        p.x = clamp(f.x + Math.sign(c.v) * (14 + this.rand() * 16), -this.half + 5, this.half - 5);
      }
      this.goals.push({ id: this.nextId++, kind: 'ring', ...p, r: 2.2 });
    } else if (s.type === 'light') {
      const p = this._farSpot(4.4);
      if (lv.feature === 'deep') p.z = clamp(-this.halfY * 0.5 + (s.done / s.need) * this.halfY * 1.4, -this.halfY + 3, this.halfY - 3);
      this.goals.push({ id: this.nextId++, kind: 'lantern', ...p, r: 2.6, charge: 0 });
    } else if (s.type === 'escort') {
      const p = this._farSpot(6.5);
      this.goals.push({ id: this.nextId++, kind: 'baby', ...p, r: 1.4, follow: false });
    }
  }

  _progress(n = 1) {
    const s = this.stage;
    s.done = Math.min(s.need, s.done + n);
    if (s.done >= s.need && this.state === 'play') this._endStage();
  }

  _endStage() {
    const s = this.stage;
    this.score += 500 * this.mult;
    this.events.push({ type: 'stageDone', index: this.stageIndex });
    if (s.evolve) { this.evolved = true; this.fish.cm = Math.round(this.fish.cm * 1.25); this.events.push({ type: 'evolve' }); }
    if (this.stageIndex + 1 >= this.level.stages.length) { this._end(true); return; }
    this.stageIndex++;
    this.fish.invul = Math.max(this.fish.invul, 3);
    this._startStage();
  }

  // ---- creatures ------------------------------------------------------------------------------------------------------

  _pickKind() {
    const mix = this.level.mix;
    const tot = mix.reduce((a, [, w]) => a + w, 0);
    let r = this.rand() * tot;
    for (const [k, w] of mix) { r -= w; if (r <= 0) return k; }
    return mix[0][0];
  }

  _add(kind, x, z, cm) {
    const c = { id: this.nextId++, kind, x, z, cm, a: this.rand() * 6.28, t: this.rand() * 10, y: 0, warn: 0, lunge: 0, cool: 1 + this.rand() * 2, ink: 0 };
    this.creatures.push(c);
    return c;
  }

  _somewhere(near, minD = 10, maxD = 30) {
    const f = this.fish;
    let x = 0;
    let z = 0;
    for (let i = 0; i < 12; i++) {
      if (near) { x = near.x + (this.rand() - 0.5) * 6; z = near.z + (this.rand() - 0.5) * 6; break; }
      x = clamp(f.x + (this.rand() * 2 - 1) * maxD, -this.half + 3, this.half - 3);
      z = (this.rand() * 2 - 1) * (this.halfY - 2);
      if (Math.hypot(x - f.x, z - f.z) > minD) break;
    }
    return { x, z: clamp(z, -this.halfY + 1, this.halfY - 1) };
  }

  /** Food is sized after the player, so there is always something to eat and something too big. */
  _foodSize() {
    const f = this.fish;
    return this.rand() < 0.82 ? f.cm * (0.24 + this.rand() * 0.46) : f.cm * (1.02 + this.rand() * 0.4);
  }

  _spawn(anywhere = false, kind = this._pickKind(), near = null, cmOverride) {
    const p = this._somewhere(near, anywhere ? 6 : 12, 28);
    return this._add(kind, p.x, p.z, cmOverride ?? this._foodSize());
  }

  _spawnPrey(kind) {
    const p = this._somewhere(null, 12, 28);
    const c = this._add(kind, p.x, p.z, this.fish.cm * (0.42 + this.rand() * 0.2));
    c.prey = true;
    return c;
  }

  _spawnHunter() {
    const kinds = this.level.preds;
    const kind = kinds[Math.floor(this.rand() * kinds.length)];
    const p = this._somewhere(null, 16, 32);
    const c = this._add(kind, p.x, p.z, this.fish.cm * (1.45 + this.rand() * 0.25));
    c.hunter = true;
    return c;
  }

  _bait() {
    const f = this.fish;
    const a = this.rand() * 6.28;
    const near = { x: clamp(f.x + Math.cos(a) * 13, -this.half + 6, this.half - 6), z: clamp(f.z + Math.sin(a) * 9, -this.halfY + 4, this.halfY - 4) };
    for (let i = 0; i < 14; i++) { const c = this._spawn(false, this.level.bait, near, f.cm * (0.24 + this.rand() * 0.2)); c.bait = near; c.ang = (i / 14) * 6.28; }
    this.events.push({ type: 'bait', x: near.x, z: near.z });
  }

  _moveCreature(c, dt) {
    const sp = SPECIES[c.kind];
    const f = this.fish;
    c.t += dt;
    const dx = f.x - c.x;
    const dz = f.z - c.z;
    const d = Math.hypot(dx, dz) || 1;
    let speed = sp.speed * (0.7 + Math.min(1.5, U(c.cm) * 0.25));
    const bigger = c.cm > f.cm * DANGER;
    const edible = c.cm <= f.cm * EAT;
    if (c.bait) {
      c.ang += dt * 1.4;
      const tx = c.bait.x + Math.cos(c.ang) * 3.5;
      const tz = c.bait.z + Math.sin(c.ang) * 3.5;
      c.a = Math.atan2(tx - c.x, tz - c.z);
      speed = 5;
      if (d < 6) { c.bait = null; c.a = Math.atan2(-dx, -dz); }
    } else if (sp.predator && bigger) {
      // hunt the player: warn ("!") then lunge
      if (d < 20 && f.invul <= 0 && this.t > 10) c.a = turn(c.a, Math.atan2(dx, dz), 1.8 * dt);
      else c.a += Math.sin(c.t * 0.5) * 0.6 * dt;
      speed = this.top * 0.52;
      c.cool -= dt;
      if (c.warn > 0) { c.warn -= dt; speed *= 0.3; if (c.warn <= 0) { c.lunge = 0.7; this.events.push({ type: 'lunge', id: c.id, kind: c.kind }); } } else if (c.lunge > 0) { c.lunge -= dt; speed *= 2.6; } else if (c.cool <= 0 && this.t > 12 && d < 7 + U(c.cm) * 0.3 && f.invul <= 0) {
        c.warn = this.easy ? 1.25 : 1;
        c.cool = 5 + this.rand() * 3;
        this.events.push({ type: 'warn', id: c.id, kind: c.kind });
      } else speed *= d < 20 ? 1 : 0.6;
    } else if (edible && d < 6 + this.r) {
      // smaller ones flee (the squid jets away and leaves ink)
      c.a = turn(c.a, Math.atan2(-dx, -dz), 4 * dt);
      speed = Math.min(speed * (sp.squid ? 1.6 : 1.25), this.top * 0.72);
      if (sp.squid && c.ink <= 0 && d < 5 + this.r) { c.ink = 3; this.events.push({ type: 'ink', x: c.x, z: c.z }); }
    } else c.a += Math.sin(c.t * 0.7 + c.id) * 0.8 * dt;
    c.ink = Math.max(0, c.ink - dt);
    c.x += (Math.sin(c.a) * speed + this.flow) * dt;
    c.z += Math.cos(c.a) * speed * dt;
    const lim = this.half - 1;
    const limY = this.halfY - Math.min(this.halfY * 0.5, U(c.cm) * 0.4) - 0.5;
    if (Math.abs(c.x) > lim) { c.x = Math.sign(c.x) * lim; c.a = -c.a; }
    if (Math.abs(c.z) > limY) { c.z = Math.sign(c.z) * limY; c.a = Math.PI - c.a; }
    if (!c.bait && !(sp.predator && c.lunge > 0)) { const side = Math.sin(c.a) >= 0 ? Math.PI / 2 : -Math.PI / 2; c.a = turn(c.a, side, (c.kind === 'jelly' ? 0 : 0.6) * dt); }
    c.y = Math.sin(c.t * 0.8 + c.id) * 0.6;
  }

  // ---- dangers --------------------------------------------------------------------------------------------------------

  _hazards(dt) {
    const s = this.stage;
    const f = this.fish;
    const lv = this.level;
    const kind = s.type === 'survive' ? s.hazard : lv.feature === 'hooks' ? 'hooks' : lv.feature === 'flow' && s.type !== 'boss' ? 'logs' : null;
    const hard = s.type === 'survive';
    this.hazardT -= dt;
    if (kind && this.hazardT <= 0) {
      const ahead = (this.rand() - 0.5) * 16 + f.vx * 1.5;
      if (kind === 'nets') {
        this.hazardT = 7.5;
        const dir = this.rand() < 0.5 ? -1 : 1;
        const gap = Math.max(7, this.r * 5);
        this.hazards.push({ id: this.nextId++, kind: 'net', x: f.x - dir * 24, z: clamp(f.z + (this.rand() - 0.5) * 10, -this.halfY + gap / 2, this.halfY - gap / 2), gap, dir, v: 6, life: 9, warn: 1.4 });
        // a few hooks between the nets
        this.hazards.push(this._hook(f.x + ahead));
      } else if (kind === 'hooks') {
        this.hazardT = hard ? 2.4 : 6;
        this.hazards.push(this._hook(f.x + ahead));
      } else if (kind === 'logs') {
        this.hazardT = hard ? 1.7 : 5;
        this.hazards.push({ id: this.nextId++, kind: 'log', x: f.x - 26, z: clamp(f.z + (this.rand() - 0.5) * 14, -this.halfY + 1.5, this.halfY - 1.5), v: 5.5 + this.rand() * 3, r: 1.3 + this.r * 0.25, life: 12, warn: 1 });
      } else if (kind === 'jelly') {
        this.hazardT = 1.05;
        this.hazards.push({ id: this.nextId++, kind: 'sting', x: clamp(f.x + (this.rand() - 0.5) * 34, -this.half, this.half), z: this.halfY + 1, v: 2.1 + this.rand() * 1.4, r: 0.9 + this.r * 0.2, life: (this.halfY * 2 + 3) / 2.1, warn: 0 });
      }
    }
    for (const z of this.hazards) {
      z.life -= dt;
      if (z.warn > 0) { z.warn -= dt; continue; }
      let hit = false;
      if (z.kind === 'net') {
        z.x += z.dir * z.v * dt;
        hit = Math.abs(f.x - z.x) < 0.5 + this.r * 0.6 && Math.abs(f.z - z.z) > z.gap / 2 - this.r * 0.6;
      } else if (z.kind === 'hook') {
        z.t += dt;
        z.z = -this.halfY - 1 + Math.sin(clamp(z.t / z.dur, 0, 1) * Math.PI) * z.deep;
        hit = Math.hypot(f.x - z.x, f.z - z.z) < this.r + 0.55;
      } else if (z.kind === 'log') {
        z.x += z.v * dt;
        hit = Math.abs(f.x - z.x) < z.r * 1.7 + this.r * 0.6 && Math.abs(f.z - z.z) < z.r * 0.55 + this.r * 0.6;
      } else if (z.kind === 'sting') {
        z.z -= z.v * dt;
        z.x += Math.sin(this.t * 1.3 + z.id) * 0.8 * dt;
        hit = Math.hypot(f.x - z.x, f.z - z.z) < this.r * 0.7 + z.r * 0.7;
      }
      if (hit) this._hurt(z.x, z.z, z.kind);
    }
    this.hazards = this.hazards.filter((z) => z.life > 0);
    // volcano vents: quiet, bubbling (a warning), then a hot column
    const angry = s.type === 'survive' && s.hazard === 'vents';
    for (const v of this.vents) {
      v.t += dt;
      const cycle = angry ? 4.6 : 8;
      const u = v.t % cycle;
      const phase = u < cycle - 3 ? 'quiet' : u < cycle - 1.6 ? 'warn' : 'fire';
      if (phase !== v.phase) { v.phase = phase; if (phase !== 'quiet' && Math.abs(v.x - f.x) < 20) this.events.push({ type: phase === 'warn' ? 'ventWarn' : 'vent', x: v.x }); }
      if (phase === 'fire' && Math.abs(f.x - v.x) < 1.6 + this.r * 0.6 && f.z > this.halfY - v.h) this._hurt(v.x, this.halfY, 'vent');
    }
  }

  _hook(x) {
    return { id: this.nextId++, kind: 'hook', x: clamp(x, -this.half + 2, this.half - 2), z: -this.halfY - 1, t: 0, dur: 5.5, deep: this.halfY * (0.9 + this.rand() * 0.9), life: 5.5 + 1.1, warn: 1.1 };
  }

  _hurt(x, z, by) {
    const f = this.fish;
    if (f.invul > 0 || f.dashT > 0 || this.state !== 'play') return;
    if (this.power.shield > 0) return;
    this.lives--;
    this.bites++;
    f.invul = 2.4;
    this.combo = 0;
    this.mult = 1;
    this.meter = 0;
    const dx = f.x - x;
    const dz = f.z - z;
    const l = Math.hypot(dx, dz) || 1;
    f.vx = (dx / l) * this.top * 1.6;
    f.vz = (dz / l) * this.top * 1.2;
    this.events.push({ type: 'bitten', kind: by, lives: this.lives });
    if (this.lives <= 0) this._end(false, by);
  }

  // ---- the boss: it warns, charges, gets dizzy — touch it while it is dizzy --------------------------------------------

  _newBoss(def) {
    const f = this.fish;
    const side = f.x > 0 ? -1 : 1;
    this.boss = { kind: def.boss, x: clamp(f.x + side * 22, -this.half + 4, this.half - 4), z: 0, r: Math.max(2.6, this.r * 1.6), hp: def.hits, max: def.hits, state: 'enter', t: 2.5, vx: 0, vz: 0, dir: -side };
    this.pending.push({ type: 'boss', kind: def.boss });
  }

  _boss(dt) {
    const b = this.boss;
    if (!b) return;
    const f = this.fish;
    const top = this.top;
    b.t -= dt;
    const dx = f.x - b.x;
    const dz = f.z - b.z;
    const d = Math.hypot(dx, dz) || 1;
    if (b.state === 'enter' || b.state === 'chase') {
      // swim to a spot a little way off, level with the fish
      const tx = f.x + (b.x > f.x ? 1 : -1) * (10 + b.r);
      const ex = tx - b.x;
      const ez = f.z - b.z;
      const e = Math.hypot(ex, ez) || 1;
      const v = Math.min(e / dt, top * 0.9);
      b.x += (ex / e) * v * dt;
      b.z += (ez / e) * v * dt;
      b.dir = dx >= 0 ? 1 : -1;
      if (b.t <= 0) { b.state = 'warn'; b.t = this.easy ? 1.4 : 1.1; const k = top * 1.65; b.vx = (dx / d) * k; b.vz = (dz / d) * k; this.events.push({ type: 'warn', id: 'boss', kind: b.kind }); }
    } else if (b.state === 'warn') {
      if (b.t <= 0) { b.state = 'charge'; b.t = (d + 9) / (top * 1.65); this.events.push({ type: 'lunge', kind: b.kind }); }
    } else if (b.state === 'charge') {
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      if (Math.hypot(f.x - b.x, f.z - b.z) < b.r * 0.75 + this.r * 0.6) this._hurt(b.x, b.z, b.kind);
      const wall = Math.abs(b.x) > this.half - 3 || Math.abs(b.z) > this.halfY - 1;
      if (b.t <= 0 || wall) { b.state = 'dizzy'; b.t = BOSS_DIZZY + (this.easy ? 1 : 0); this.events.push({ type: 'dizzy', x: b.x, z: b.z }); }
    } else if (b.state === 'dizzy') {
      if (d < b.r * 0.85 + this.r) {
        b.hp--;
        b.state = 'flee';
        b.t = 2;
        f.invul = Math.max(f.invul, 1.2);
        this.score += 300 * this.mult;
        this.events.push({ type: 'bossHit', x: b.x, z: b.z, hp: b.hp });
        this._progress();
      } else if (b.t <= 0) { b.state = 'chase'; b.t = 2.2; }
    } else if (b.state === 'flee') {
      b.x -= (dx / d) * top * 0.9 * dt;
      b.z -= (dz / d) * top * 0.6 * dt;
      if (b.t <= 0) { b.state = 'chase'; b.t = 2.5; }
    }
    b.x = clamp(b.x, -this.half + 3, this.half - 3);
    b.z = clamp(b.z, -this.halfY + 1, this.halfY - 1);
  }

  // ---- goals, rivals ----------------------------------------------------------------------------------------------------

  _goals(dt) {
    const f = this.fish;
    const s = this.stage;
    for (const g of this.goals) {
      const d = dist(g, f);
      if (g.kind === 'lantern') {
        if (d < g.r + this.r) g.charge += dt; else g.charge = Math.max(0, g.charge - dt * 0.5);
        if (g.charge >= 1.4) { g.gone = true; this.light = Math.min(2.4, this.light + 0.12); }
      } else if (g.kind === 'baby') {
        if (!g.follow) { if (d < g.r + this.r) { g.follow = true; this.events.push({ type: 'join', x: g.x, z: g.z }); } } else {
          // it swims just behind
          const tx = f.x - Math.sin(f.a) * (this.r + 1.2);
          const tz = f.z - Math.cos(f.a) * (this.r + 1.2) + 0.3;
          const k = Math.min(1, dt * 5);
          g.x += (tx - g.x) * k;
          g.z += (tz - g.z) * k;
          if (dist(g, this.home) < 3.5 + this.r) g.gone = true;
        }
      } else if (d < g.r + this.r) g.gone = true;
      if (g.gone) {
        this.score += 200 * this.mult;
        this.events.push({ type: 'goal', kind: g.kind, x: g.x, z: g.z, n: s.done + 1, need: s.need });
      }
    }
    const got = this.goals.filter((g) => g.gone).length;
    if (got) { this.goals = this.goals.filter((g) => !g.gone); this._progress(got); }
    if (this.state === 'play') this._placeGoal();
  }

  _rivals(dt) {
    const s = this.stage;
    for (const r of this.rivals) {
      r.t += dt;
      let best = null;
      let bd = 18;
      for (const c of this.creatures) if (!SPECIES[c.kind].predator && c.cm <= this.fish.cm * EAT && dist(c, this.fish) > 11) { const d = dist(c, r); if (d < bd) { bd = d; best = c; } }
      const want = best ? Math.atan2(best.x - r.x, best.z - r.z) : r.a + Math.sin(r.t) * dt;
      r.a = turn(r.a, want, 2.4 * dt);
      const v = this.top * 0.4;
      r.x = clamp(r.x + Math.sin(r.a) * v * dt, -this.half + 2, this.half - 2);
      r.z = clamp(r.z + Math.cos(r.a) * v * dt, -this.halfY + 1, this.halfY - 1);
      if (best && bd < this.r + 0.5 && !best.gone) {
        best.gone = true;
        // the friends race hard but leave the last bites for the player
        if (s.type === 'race') r.n = Math.min(Math.floor(s.need * (0.62 + this.rivals.indexOf(r) * 0.09)), r.n + 1);
      }
    }
  }

  // ---- gifts ----------------------------------------------------------------------------------------------------------

  /** One golden pearl waits in a clam on the floor in each of the first three stages. */
  _spawnPearl() {
    this.items = this.items ? this.items.filter((i) => i.kind !== 'pearl') : [];
    if (this.stageIndex > 2 || this.pearls > this.stageIndex) return;
    const f = this.fish;
    const side = this.gift() < 0.5 ? -1 : 1;
    const x = clamp(f.x + side * (10 + this.gift() * 14), -this.half + 3, this.half - 3);
    this.items.push({ id: this.nextId++, kind: 'pearl', x, z: this.halfY - 0.6, t: 0, life: 999, open: true });
  }

  _spawnItem(kind) {
    const r = this.gift;
    const f = this.fish;
    let x = 0;
    for (let i = 0; i < 8; i++) {
      x = clamp(f.x + (r() < 0.5 ? -1 : 1) * (6 + r() * 16), -this.half + 3, this.half - 3);
      if (Math.abs(x - f.x) > 4) break;
    }
    let z = (r() * 1.6 - 0.8) * this.halfY;
    if (kind === 'fly') z = -this.halfY - 0.8 - r() * 2.2;
    const it = { id: this.nextId++, kind, x, z, t: r() * 6, life: kind === 'fly' ? 999 : 16, open: true };
    this.items.push(it);
    return it;
  }

  _gifts(dt) {
    const f = this.fish;
    const r = this.gift;
    for (const k of Object.keys(this.power)) this.power[k] = Math.max(0, this.power[k] - dt);
    this.itemT -= dt;
    if (this.itemT <= 0) {
      this.itemT = 8 + r() * 5;
      const roll = r();
      const kind = this.lives <= 2 && roll < 0.45 ? 'life' : roll < 0.3 ? 'star' : roll < 0.52 ? 'speed' : roll < 0.74 ? 'magnet' : 'shield';
      if (this.items.filter((i) => i.kind !== 'pearl' && i.kind !== 'fly').length < 2) this._spawnItem(kind);
    }
    this.flyT -= dt;
    if (this.flyT <= 0) { this.flyT = 1.5; if (this.items.filter((i) => i.kind === 'fly' && Math.abs(i.x - f.x) < 24).length < 4) this._spawnItem('fly'); }
    for (const it of this.items) {
      it.t += dt;
      it.life -= dt;
      if (it.kind === 'fly') { it.x += Math.sin(it.t * 1.1 + it.id) * 1.6 * dt; it.z += Math.cos(it.t * 2.3 + it.id) * 0.9 * dt; } else if (it.kind !== 'pearl') it.z = Math.max(-this.halfY + 0.8, it.z - 0.35 * dt);
      it.open = it.kind !== 'pearl' || Math.sin(it.t * 1.3 + it.id) > -0.35; // the clam opens and shuts
      if (it.open && Math.hypot(it.x - f.x, it.z - f.z) < this.r + 0.9) this._take(it);
    }
    this.items = this.items.filter((i) => !i.gone && i.life > 0 && (i.kind !== 'fly' || Math.abs(i.x - f.x) < 34));
  }

  _take(it) {
    it.gone = true;
    let points = 0;
    if (it.kind === 'pearl') { points = 500; this.pearls = Math.min(3, this.pearls + 1); } else if (it.kind === 'star') points = 100;
    else if (it.kind === 'fly') points = 80;
    else if (it.kind === 'life') { if (this.lives < this.maxLives) this.lives++; else points = 100; } else this.power[it.kind] = it.kind === 'shield' ? 8 : 9;
    points *= this.mult;
    this.score += points;
    this.events.push({ type: 'take', kind: it.kind, x: it.x, z: it.z, points, pearls: this.pearls });
  }

  // ---- the step ------------------------------------------------------------------------------------------------------

  step(dt) {
    this.events = this.pending;
    this.pending = [];
    if (this.state !== 'play') return this.events;
    this.t += dt;
    const f = this.fish;
    const s = this.stage;
    s.t += dt;
    this.left -= dt;
    if (this.left <= 0) { this.left = 0; this._end(false, 'time'); return this.events; }
    f.invul = Math.max(0, f.invul - dt);
    f.dashCd = Math.max(0, f.dashCd - dt);
    this.comboT -= dt;
    if (this.comboT <= 0) this.combo = 0;
    this.light = Math.max(1, this.light - dt * 0.012);
    const L = U(f.cm);
    const top = this.top * (f.dashT > 0 ? 2.6 : 1) * (this.power.speed > 0 ? 1.45 : 1);
    if (f.dashT > 0) f.dashT -= dt;
    const m = Math.hypot(this.move.x, this.move.z);
    const wantX = m > 0.1 ? this.move.x * top : f.dashT > 0 ? Math.sin(f.a) * top : 0;
    const wantZ = m > 0.1 ? this.move.z * top : f.dashT > 0 ? Math.cos(f.a) * top : 0;
    const k = Math.min(1, dt * (f.dashT > 0 ? 10 : 4));
    f.vx += (wantX - f.vx) * k;
    if (!f.air) f.vz += (wantZ - f.vz) * k;
    // a jump out of the water: swim up hard at the surface and fly, then splash back
    const surf = -(this.halfY - Math.min(this.halfY * 0.6, this.r) - 0.3);
    f.jumpCd = Math.max(0, f.jumpCd - dt);
    if (!f.air && f.jumpCd <= 0 && f.z <= surf + 0.4 && this.move.z < -0.55) {
      f.air = true;
      f.vz = -(11 + L * 0.35 + (f.dashT > 0 ? 2 : 0));
      this.events.push({ type: 'splash', x: f.x, z: surf, up: true });
    }
    if (f.air) f.vz += 15 * dt;
    // what the water itself does
    let push = this.flow;
    if (!f.air) for (const c of this.streams) if (Math.abs(f.z - c.z) < c.h) push += c.v;
    f.x += (f.vx + push) * dt;
    f.z += f.vz * dt;
    if (Math.hypot(f.vx, f.vz) > 0.3) f.a = turn(f.a, Math.atan2(f.vx, f.vz), 8 * dt);
    const lim = this.half - this.r - 1;
    const limY = this.halfY - Math.min(this.halfY * 0.6, this.r) - 0.3;
    f.x = clamp(f.x, -lim, lim);
    if (f.air) {
      if (f.z >= surf && f.vz > 0) { f.air = false; f.jumpCd = 0.7; f.z = surf; f.vz *= 0.35; this.events.push({ type: 'splash', x: f.x, z: surf, up: false }); }
    } else f.z = clamp(f.z, -limY, limY);
    for (const c of this.creatures) this._moveCreature(c, dt);
    if (this.power.magnet > 0) for (const c of this.creatures) {
      if (c.cm > f.cm * EAT) continue;
      const d = Math.hypot(f.x - c.x, f.z - c.z);
      if (d < 9 + this.r && d > 0.1) { const pull = Math.min(d, this.top * 1.4 * dt); c.x += ((f.x - c.x) / d) * pull; c.z += ((f.z - c.z) / d) * pull; }
    }
    // eating and being bitten
    const mouthX = f.x + Math.sin(f.a) * this.r * 0.8;
    const mouthZ = f.z + Math.cos(f.a) * this.r * 0.8;
    for (const c of this.creatures) {
      const cr = U(c.cm) * 0.5;
      if (f.air || this.state !== 'play' || this.stage !== s) break;
      if (c.cm <= f.cm * EAT) {
        if (Math.hypot(c.x - mouthX, c.z - mouthZ) < cr + this.r * 0.75) this._eat(c);
      } else if (c.cm > f.cm * DANGER && SPECIES[c.kind].predator && c.lunge > 0) {
        const bite = Math.hypot(f.x - (c.x + Math.sin(c.a) * cr * 0.8), f.z - (c.z + Math.cos(c.a) * cr * 0.8));
        if (bite < this.r + cr * 0.45 && f.invul <= 0 && f.dashT <= 0 && this.power.shield <= 0) {
          c.lunge = 0;
          c.cool = 6;
          c.a += Math.PI; // the hunter swims off
          this._hurt(c.x, c.z, c.kind);
        }
      }
    }
    if (this.creatures.some((c) => c.gone)) this.creatures = this.creatures.filter((c) => !c.gone);
    if (this.state !== 'play') return this.events;
    if (this.stage.type === 'survive') { this._progress(dt); this.score += Math.round(dt * 20); }
    if (this.state === 'play') { this._goals(dt); this._boss(dt); this._hazards(dt); this._rivals(dt); this._gifts(dt); }
    this.meter = Math.max(0, this.meter - dt * 0.085);
    if (this.meter <= 0 && this.mult > 1) this.mult = 1;
    this._life(dt);
    return this.events;
  }

  /** Keeps the sea alive: food, the hunters this stage asks for, the prey of a hunt, bait balls. */
  _life(dt) {
    const f = this.fish;
    const s = this.stage;
    this.creatures = this.creatures.filter((c) => SPECIES[c.kind].predator || (c.cm >= f.cm * 0.12 && c.cm <= f.cm * 2.4 && Math.abs(c.x - f.x) < 55));
    if (this.creatures.length < (this.rivals.length ? 30 : 22) && this.rand() < dt * (this.rivals.length ? 6 : 3.5)) this._spawn();
    const hunting = s.type === 'survive' && s.hazard === 'hunters';
    const want = s.type === 'boss' ? 0 : hunting ? 2 : this.stageIndex === 0 && this.levelIndex < 2 ? (s.t > 25 ? 1 : 0) : s.type === 'survive' ? 0 : this.level.hunters;
    const have = this.creatures.filter((c) => SPECIES[c.kind].predator).length;
    if (have < want && this.rand() < dt * 0.5) this._spawnHunter();
    if (s.type === 'hunt' && this.creatures.filter((c) => c.kind === s.kind && c.cm <= f.cm * EAT).length < 3 && this.rand() < dt * 0.9) this._spawnPrey(s.kind);
    this.baitT -= dt;
    if (this.baitT <= 0) { this.baitT = 28 + this.rand() * 12; if (s.type === 'grow' || s.type === 'race') this._bait(); }
  }

  _eat(c) {
    const f = this.fish;
    const s = this.stage;
    c.gone = true;
    this.eaten++;
    this.combo = this.comboT > 0 ? this.combo + 1 : 1;
    this.comboT = 2;
    this.light = Math.min(2.4, this.light + 0.06);
    const before = f.cm;
    if (s.type === 'grow') f.cm = Math.min(s.cm, Math.round((f.cm + (s.cm - s.from) / s.eats) * 100) / 100);
    this.meter += 0.17;
    if (this.meter >= 1) {
      if (this.mult < 4) { this.mult++; this.meter = 0.4; this.events.push({ type: 'frenzy', mult: this.mult }); } else this.meter = 1;
    }
    const points = 10 * Math.min(10, Math.max(1, this.combo)) * this.mult;
    this.score += points;
    this.events.push({ type: 'eat', kind: c.kind, cm: c.cm, gain: f.cm - before, combo: this.combo, points, x: c.x, z: c.z });
    if (s.type === 'grow' || s.type === 'race') this._progress();
    else if (s.type === 'hunt' && c.kind === s.kind) this._progress();
  }

  _end(won, by) {
    this.state = won ? 'won' : 'lost';
    // stars for finishing, for swimming carefully and for finding every golden pearl; never for hurrying
    const stars = won ? 1 + (this.bites <= (this.easy ? 4 : 3) ? 1 : 0) + (this.pearls >= 3 ? 1 : 0) : 0;
    this.result = { won, stars, cm: Math.round(this.fish.cm), score: this.score, eaten: this.eaten, pearls: this.pearls, bites: this.bites, time: Math.round(this.t), stage: this.stageIndex, by };
    this.events.push({ type: won ? 'won' : 'lost', by });
  }
}

function turn(a, b, k) {
  let d = b - a;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  return a + Math.max(-k, Math.min(k, d));
}

/** Where the fish has to go next (used by the robot and by the arrow on the screen). */
export function objective(s) {
  const f = s.fish;
  const st = s.stage;
  if (s.boss) return { x: s.boss.x, z: s.boss.z, kind: 'boss' };
  const g = s.goals[0];
  if (g) return g.kind === 'baby' && g.follow ? { ...s.home, kind: 'home' } : { x: g.x, z: g.z, kind: g.kind };
  if (st.type === 'survive') return null;
  let best = null;
  for (const c of s.creatures) {
    if (c.cm > f.cm * EAT || (st.type === 'hunt' && c.kind !== st.kind)) continue;
    const d = dist(c, f);
    const danger = s.creatures.some((p) => SPECIES[p.kind].predator && p.cm > f.cm * DANGER && dist(p, c) < 9);
    const sc = d + (danger ? 40 : 0);
    if (!best || sc < best.sc) best = { x: c.x, z: c.z, sc, kind: 'food' };
  }
  return best;
}

/** A robot child: swims to the goal, keeps away from danger, dashes when something is about to hit. */
export function robotSwim(s) {
  const f = s.fish;
  let ax = 0;
  let az = 0;
  let dash = false;
  const away = (x, z, reach, w) => {
    const dx = f.x - x;
    const dz = f.z - z;
    const d = Math.max(0.5, Math.hypot(dx, dz));
    if (d < reach) { ax += (dx / d) * w; az += (dz / d) * w; return true; }
    return false;
  };
  for (const c of s.creatures) {
    if (!(SPECIES[c.kind].predator && c.cm > f.cm * DANGER)) continue;
    const hot = c.warn > 0 || c.lunge > 0;
    if (away(c.x, c.z, 10 + U(c.cm) * 0.5, hot ? 3 : 0.8) && hot && dist(c, f) < 6 + U(c.cm) * 0.5) dash = true;
  }
  const g = objective(s);
  if (g) {
    const dx = g.x - f.x;
    const dz = g.z - f.z;
    const d = Math.max(0.3, Math.hypot(dx, dz));
    let w = 1.3;
    if (g.kind === 'boss' && s.boss.state !== 'dizzy') w = d < 14 ? -0.4 : 0.6;
    ax += (dx / d) * w;
    az += (dz / d) * w;
    if (g.kind === 'lantern' && d < 1.2) { ax = 0; az = 0; }
    if (g.kind === 'boss' && s.boss.state === 'dizzy' && d > 5) dash = true;
  }
  if (s.boss && (s.boss.state === 'warn' || s.boss.state === 'charge')) {
    // step out of the line of the charge
    const l = Math.hypot(s.boss.vx, s.boss.vz) || 1;
    let px = -s.boss.vz / l;
    let pz = s.boss.vx / l;
    if ((f.x - s.boss.x) * px + (f.z - s.boss.z) * pz < 0) { px = -px; pz = -pz; }
    if (Math.abs(f.z + pz * 5) > s.halfY - 1) { px = -px; pz = -pz; }
    ax = px * 3; az = pz * 3;
    if (s.boss.state === 'charge' && dist(s.boss, f) < s.boss.r + s.r + 3) dash = true;
  }
  for (const z of s.hazards) {
    if (z.kind === 'net') {
      if (Math.abs(f.x - z.x) < 12) { az += clamp((z.z - f.z) * 0.9, -4, 4); ax *= 0.35; if (Math.abs(f.x - z.x) < 2.5 && Math.abs(f.z - z.z) > z.gap / 2 - s.r) dash = true; }
    } else if (z.kind === 'log') {
      if (z.x < f.x + 2 && f.x - z.x < 14) away(f.x - 2, z.z, z.r + s.r + 2, 2.4);
    } else away(z.x, z.z, 3.5 + s.r + (z.r ?? 0.5), 2.2);
  }
  for (const v of s.vents) if (v.phase !== 'quiet' && Math.abs(f.x - v.x) < 4 + s.r && f.z > s.halfY - v.h - 2) { ax += Math.sign(f.x - v.x || 1) * 2.5; az -= 1.5; }
  ax += (-f.x / s.half) * 0.25;
  az += (-f.z / s.halfY) * 0.2;
  return { x: ax, z: az, dash };
}

export function normalizeSave(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const stars = {};
  if (s.stars && typeof s.stars === 'object') for (const lv of LEVELS) { const v = Math.floor(Number(s.stars[lv.id])); if (v >= 1 && v <= 3) stars[lv.id] = v; }
  const u = Math.floor(Number(s.unlocked));
  const b = {};
  if (s.best && typeof s.best === 'object') for (const lv of LEVELS) { const v = Number(s.best[lv.id]); if (v > 0) b[lv.id] = Math.min(Math.round(v), 9999); }
  return { unlocked: Math.min(LEVELS.length, Math.max(Number.isFinite(u) ? Math.max(1, u) : 1, ...Object.keys(stars).map((k) => Number(k) + 1))), stars, best: b, muted: s.muted === true };
}
