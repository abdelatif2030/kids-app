// «قلعة مرجان البحر الأحمر» — the rules with no drawing. Marjan, a little clownfish on the coral fortress, aims a stream of glowing
// bubbles up a reef corridor; grumpy fish, jellyfish and pufferfish swim towards the wall; beaten ones leave pearls
// (experience) and shells (coins). Each level up offers three powers: repair the fortress, a spinning shell that
// bounces off the coral walls, a whirlpool that pulls enemies together, a second stream, faster shots. Every reef is
// long (five waves, then its own boss), has its own mechanic (golden clam, dolphin friend, currents, boulders, the
// blue hole's swirl, passing turtles, night lanterns, bubble geysers, the rising tide, the lighthouse beam), its own
// new swimmer and its own rival boss. Deterministic with a seed so a robot test can play it.

export const HALF_W = 6; // corridor from x -6 to 6
export const TOP = -22; // where enemies come from
export const WALL_Z = 0; // the fortress wall
export const HERO = { x: 0, z: 1.2 };
const SHOT_SPEED = 19;
export const WAVES = 5; // then the reef's boss
export const WAVE_SECONDS = 30; // how long each wave keeps arriving
export const BOSS_SCALE = 3.5; // boss numbers below are save-era ids; the long levels fight a sturdier boss
export const BLAST_NEED = 45; // pearls that fill the big bubble blast

export const KINDS = {
  fish: { hp: 2, speed: 2.3, r: 0.6, dmg: 8, xp: 1, coin: 1 },
  fast: { hp: 1, speed: 3.4, r: 0.5, dmg: 6, xp: 1, coin: 1 },
  jelly: { hp: 3, speed: 1.5, r: 0.65, dmg: 10, xp: 2, coin: 2 },
  puffer: { hp: 9, speed: 1.05, r: 0.95, dmg: 18, xp: 4, coin: 4 },
  ink: { hp: 2, speed: 3.2, r: 0.4, dmg: 7, xp: 0, coin: 0 },
  school: { hp: 1, speed: 2.7, r: 0.4, dmg: 3, xp: 1, coin: 0 },
  seahorse: { hp: 4, speed: 2.0, r: 0.55, dmg: 9, xp: 2, coin: 2 }, // darts forward, stops, darts
  crab: { hp: 7, speed: 1.35, r: 0.75, dmg: 12, xp: 3, coin: 3 }, // scuttles sideways
  squid: { hp: 4, speed: 2.1, r: 0.6, dmg: 10, xp: 2, coin: 2 }, // pushes itself in pulses
  ray: { hp: 10, speed: 1.2, r: 1.05, dmg: 16, xp: 4, coin: 4 }, // wide glider
  lantern: { hp: 5, speed: 1.6, r: 0.6, dmg: 11, xp: 3, coin: 3 },
  armor: { hp: 4, shield: 4, speed: 1.4, r: 0.75, dmg: 14, xp: 4, coin: 4 }, // shell-backed: the shell cracks first
};

/** Ten levels — a Red Sea marine-park tour; each has three waves, the last
 * one ends with Octo the rival octopus. ids/boss numbers are save data.
 * Difficulty also grows with the level index everywhere the sim consumes it:
 * waveOf (more swimmers, more puffers/jellies, tighter spawns), enemy hp,
 * swim speed and the octopus's helpers — so every reef plays differently,
 * not just with a tougher boss. `fish` + `fact` feed the reef-guide album:
 * one true, simple fact per reef, in both languages. */
export const LEVELS = [
  { id: 1, ar: 'شعاب الغردقة', en: 'Hurghada Shallows', boss: 40, fish: '🐠', fact: { ar: 'سمكة المهرج مرجان بتعيش جوه شقائق النعمان اللاسعة، ومش بتوجعها خالص!', en: "Marjan the clownfish lives inside the stinging anemone's arms, and it never hurts him!" } },
  { id: 2, ar: 'جزيرة الجفتون', en: 'Giftun Island', boss: 60, fish: '🐬', fact: { ar: 'جزيرة الجفتون محمية طبيعية، والدلافين بتيجي ترتاح وتلعب في المياه الهادية حواليها.', en: 'Giftun Island is a nature reserve, and dolphins come to rest and play in the calm water around it.' } },
  { id: 3, ar: 'محمية رأس محمد', en: 'Ras Mohammed', boss: 80, fish: '🪸', fact: { ar: 'رأس محمد أول محمية طبيعية في مصر، وفيها أكتر من ٢٠٠ نوع من المرجان الملوّن.', en: "Ras Mohammed is Egypt's very first national park, with more than 200 kinds of colourful coral." } },
  { id: 4, ar: 'شعاب دهب', en: 'Dahab Reefs', boss: 100, fish: '🐟', fact: { ar: 'كلمة دهب يعني ذهب! والشعاب المرجانية هناك بتبدأ من عند الشط على طول.', en: 'The word Dahab means gold! And its coral reefs begin right at the shore.' } },
  { id: 5, ar: 'الثقب الأزرق', en: 'The Blue Hole', boss: 130, fish: '🔵', fact: { ar: 'الثقب الأزرق حفرة عميقة تحت الميه عمقها أكتر من ١٠٠ متر، وشكلها من فوق دايرة زرقا غامقة.', en: 'The Blue Hole is an underwater sinkhole more than 100 metres deep, and from above it looks like a dark blue circle.' } },
  { id: 6, ar: 'جزيرة تيران', en: 'Tiran Island', boss: 160, fish: '🐢', fact: { ar: 'حول جزيرة تيران أربع شعاب مرجانية مشهورة، والسلاحف البحرية بتحب تعوم وترتاح هناك.', en: 'Four famous coral reefs surround Tiran Island, and sea turtles love to swim and rest there.' } },
  { id: 7, ar: 'أعماق البحر الأحمر', en: 'Red Sea Deep', boss: 200, fish: '🌊', fact: { ar: 'البحر الأحمر من أدفى بحار العالم، وعمقه بيعدّي ٢٠٠٠ متر في أعمق حتة فيه.', en: 'The Red Sea is one of the warmest seas in the world, and it is more than 2,000 metres deep at its deepest.' } },
  { id: 8, ar: 'مرسى علم', en: 'Marsa Alam', boss: 240, fish: '🐮', fact: { ar: 'في مرسى علم بيعيش الدوجونج — بقرة البحر اللطيفة — وبياكل عشب البحر زي البقرة في المراعي.', en: 'Marsa Alam is home to the dugong — the gentle sea cow — which grazes on seagrass like a cow in a meadow.' } },
  { id: 9, ar: 'شعاب ألفينستون', en: 'Elphinstone Reef', boss: 280, fish: '🦈', fact: { ar: 'شعاب ألفينستون حيطان مرجان ملوّنة نازلة في الأعماق، وقروش كبيرة بتعوم حواليها بهدوء.', en: 'Elphinstone Reef is a wall of colourful coral dropping into the deep, where big sharks cruise calmly by.' } },
  { id: 10, ar: 'جزر الإخوة', en: 'Brothers Islands', boss: 320, fish: '🏝️', fact: { ar: 'جزر الإخوة جزيرتين صغيرين في نص البحر الأحمر، وعلى الجزيرة الكبيرة فنار قديم بينوّر للسفن.', en: 'The Brothers are two tiny islands in the middle of the Red Sea, and the bigger one has an old lighthouse that guides the ships.' } },
];

/** What makes each reef its own place: look (`world`), mechanic (`gimmick`), the swimmer it introduces and its
 * rival boss. Kept apart from LEVELS so the save ids and album facts stay untouched. */
export const REEFS = [
  { world: 'shallows', gimmick: 'clam', mix: { fish: 10, jelly: 3 },
    tip: { ar: '🦪 اضرب المحارة الدهبي: جواها لؤلؤ وفقاعة كبيرة!', en: '🦪 Shoot the golden clam: pearls and a big bubble inside!' },
    boss: { kind: 'octo', icon: '🐙', ar: 'عم أخطبوط المنافس', en: 'Octo the rival' } },
  { world: 'lagoon', gimmick: 'dolphin', mix: { fish: 8, school: 4, jelly: 2 },
    tip: { ar: '🐬 صاحبنا الدولفين بيعدّي ويزقّ السمك لورا!', en: '🐬 Our dolphin friend sweeps the fish back!' },
    boss: { kind: 'crab', icon: '🦀', ar: 'الكابوريا أبو كمّاشة', en: 'Pinchy the crab' } },
  { world: 'garden', gimmick: 'current', mix: { fish: 7, school: 3, fast: 3, puffer: 1.4, jelly: 2 },
    tip: { ar: '🌊 التيار بيزقّ السمك والفقاقيع للجنب!', en: '🌊 The current pushes fish and bubbles sideways!' },
    boss: { kind: 'puffer', icon: '🐡', ar: 'المنفوخة الكبيرة', en: 'Big Puff' } },
  { world: 'canyon', gimmick: 'rocks', mix: { fish: 6, crab: 3, fast: 2, jelly: 2, puffer: 1 },
    tip: { ar: '🪨 الصخور بتسدّ الفقاقيع: صوّب من جنبها!', en: '🪨 Boulders block bubbles: aim around them!' },
    boss: { kind: 'horse', icon: '👑', ar: 'سلطان حصان البحر', en: 'The seahorse sultan' } },
  { world: 'bluehole', gimmick: 'vortex', mix: { fish: 5, squid: 4, jelly: 2, seahorse: 2, fast: 2 },
    tip: { ar: '🔵 الحفرة الزرقا بتلفّ كل حاجة حواليها!', en: '🔵 The Blue Hole swirls everything around it!' },
    boss: { kind: 'eel', icon: '🐍', ar: 'أنقليس الحفرة', en: 'The Hole Eel' } },
  { world: 'wreck', gimmick: 'turtle', mix: { fish: 5, ray: 1.5, squid: 2, crab: 2, seahorse: 2, fast: 2 },
    tip: { ar: '🐢 السلاحف بتعدّي وتسدّ الفقاقيع: استنى وصوّب!', en: '🐢 Turtles pass by and block bubbles: time your aim!' },
    boss: { kind: 'shark', icon: '🦈', ar: 'قرش أبو مطرقة', en: 'Hammerhead Hammo' } },
  { world: 'night', gimmick: 'dark', mix: { lantern: 4, fish: 4, jelly: 3, fast: 2, ray: 1 },
    tip: { ar: '🏮 نوّر الفوانيس بالفقاقيع: السمك في النور أضعف!', en: '🏮 Light the lanterns: fish in the light are weaker!' },
    boss: { kind: 'angler', icon: '🏮', ar: 'أبو فانوس', en: 'Old Lantern-Head' } },
  { world: 'kelp', gimmick: 'geyser', mix: { fish: 4, school: 4, crab: 2, squid: 2, seahorse: 2, puffer: 1, ray: 1 },
    tip: { ar: '🫧 نافورة الفقاقيع بترجّع السمك لورا!', en: '🫧 Bubble geysers blow the fish back!' },
    boss: { kind: 'squid', icon: '🦑', ar: 'الحبّار أبو حبر', en: 'Inky the squid' } },
  { world: 'crystal', gimmick: 'tide', mix: { armor: 3, fish: 4, fast: 3, squid: 2, lantern: 1.5, ray: 1 },
    tip: { ar: '🌊 لما المدّ ييجي: السمك أسرع... وإنت كمان!', en: '🌊 When the tide rises the fish speed up... and so do you!' },
    boss: { kind: 'shell', icon: '🐚', ar: 'القوقعة العملاقة', en: 'The Giant Nautilus' } },
  { world: 'lighthouse', gimmick: 'beam', mix: { fish: 3, fast: 2, jelly: 2, puffer: 1, crab: 2, squid: 2, ray: 1, armor: 2, seahorse: 2, lantern: 1 },
    tip: { ar: '🔦 نور الفنار بيدوّخ السمك: اضربه وهو في النور!', en: '🔦 The lighthouse beam dazes fish: hit them in the light!' },
    boss: { kind: 'king', icon: '👑', ar: 'ملك الأخطبوطات', en: 'The Octopus King' } },
];

/** Reef-guide album entries for a save: an entry is unlocked once its level
 * has been completed (stars > 0). Pure, so the album logic is testable. */
export function guideEntries(save) {
  const s = normalizeSave(save);
  return LEVELS.map((level) => ({ level, unlocked: (s.stars[level.id] ?? 0) > 0 }));
}

/** Voice clip file stem (no extension) narrating a reef's guide fact:
 * voice/<lang>/reef<id>_1.mp3 under the game's assets. Pure, so the
 * album's tap-to-listen wiring is testable. */
export function reefClipName(level) { return `reef${level.id}_1`; }

export const POWERS = [
  { id: 'repair', icon: '🧱', ar: 'صلّح القلعة', en: 'Repair the fortress', sub: ['+٣٥ للسور', '+35 wall'] },
  { id: 'shell', icon: '🐚', ar: 'صدفة دوّارة', en: 'Spinning shell', sub: ['تخبط في الحيطان وتضرب', 'Bounces off the walls'] },
  { id: 'whirl', icon: '🌀', ar: 'دوّامة', en: 'Whirlpool', sub: ['تلم الأعداء وتضربهم', 'Pulls enemies together'] },
  { id: 'spread', icon: '✨', ar: 'فقاعات أكتر', en: 'More bubbles', sub: ['خط فقاعات زيادة', 'One more stream'] },
  { id: 'rapid', icon: '⚡', ar: 'أسرع', en: 'Faster', sub: ['ضرب أسرع', 'Shoots faster'] },
];

/** Shop upgrades bought with shells between levels (nothing is ever taken away). */
export const UPGRADES = [
  { id: 'power', icon: '💥', ar: 'فقاعة أقوى', en: 'Stronger bubbles' },
  { id: 'wall', icon: '🏰', ar: 'سور أقوى', en: 'Stronger wall' },
  { id: 'pearl', icon: '💎', ar: 'لؤلؤ أكتر', en: 'More pearls' },
];
export const MAX_UP = 5;
export const upCost = (lvl) => 15 + lvl * 15;

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

/** The spawns of a wave: [time, kind, x]. Every wave has its own shape (a stream, groups, both sides, lines,
 * a rush) and keeps arriving for about WAVE_SECONDS, so a level lasts about three minutes. */
export function waveOf(level, wave, rand) {
  const out = [];
  const mix = REEFS[Math.max(0, Math.min(REEFS.length - 1, level))].mix;
  // the reef's newest swimmers wait for the second wave, the first wave is a warm-up
  const kinds = Object.keys(mix).filter((k, i) => wave > 0 || i < 2);
  const total = kinds.reduce((n, k) => n + mix[k], 0);
  const pick = () => {
    let r = rand() * total;
    for (const k of kinds) { r -= mix[k]; if (r <= 0) return k; }
    return kinds[kinds.length - 1];
  };
  const n = Math.round(18 + level * 2.4 + wave * 3);
  const every = WAVE_SECONDS / n;
  const pattern = ['stream', 'groups', 'sides', 'lines', 'rush'][wave % 5];
  const lane = () => (rand() * 2 - 1) * (HALF_W - 1.1);
  let extra = 0; // a school counts as all its little fish
  const add = (t, kind, x) => {
    if (kind === 'school') { for (let k = 0; k < 4; k++) out.push([t + k * 0.22, kind, Math.max(1 - HALF_W, Math.min(HALF_W - 1, x + (k % 2 ? 0.8 : -0.8)))]); extra += 3; }
    else out.push([t, kind, x]);
  };
  let t = 0.6;
  let i = 0;
  while (i + extra < n) {
    if (pattern === 'stream') { add(t, pick(), lane()); i++; t += every * (0.6 + rand() * 0.8); }
    else if (pattern === 'groups') { const x = lane() * 0.7; for (let k = 0; k < 3 && i + extra < n; k++, i++) add(t + k * 0.35, pick(), x + (k - 1) * 1.4); t += every * 3; }
    else if (pattern === 'sides') { add(t, pick(), (i % 2 ? 1 : -1) * (HALF_W - 1.2 - rand() * 2)); i++; t += every; }
    else if (pattern === 'lines') { const kind = pick(); for (let k = 0; k < 4 && i + extra < n; k++, i++) add(t + k * 0.08, k === 0 || kind === 'fast' ? kind : 'fish', (k - 1.5) * 2.6); t += every * 4; }
    else { add(t, pick(), lane()); i++; t += every * (i % 8 < 5 ? 0.6 : 1.7); }
  }
  return out.sort((a, b) => a[0] - b[0]);
}

export class Defense {
  /** opts: { level (0..9), easy, up: {power, wall, pearl}, seed } */
  constructor(opts = {}) {
    this.levelIndex = opts.level ?? 0;
    this.level = LEVELS[this.levelIndex];
    this.reef = REEFS[this.levelIndex];
    this.gimmick = this.reef.gimmick;
    this.easy = !!opts.easy;
    this.up = { power: 0, wall: 0, pearl: 0, ...(opts.up || {}) };
    this.rand = rng(opts.seed ?? 3);
    this.wallMax = 100 + this.up.wall * 20 + (this.easy ? 50 : 0);
    this.wall = this.wallMax;
    this.aim = 0; // radians from straight up (negative = left)
    this.fireT = 0;
    this.fireEvery = 0.19;
    this.streams = 1;
    this.damage = 1 + this.up.power * 0.3;
    this.shots = [];
    this.enemies = [];
    this.shells = [];
    this.whirlLevel = 0;
    this.whirlT = 3;
    this.whirls = [];
    this.wave = 0;
    this.waves = WAVES;
    this.waveT = 0;
    this.spawns = waveOf(this.levelIndex, 0, this.rand);
    this.boss = null;
    this.xp = 0;
    this.xpLevel = 1;
    this.xpNeed = 8;
    this.coins = 0;
    this._coinBank = 0;
    this.kills = 0;
    this.choosing = null; // three power ids while the child chooses
    this.picked = {};
    this.state = 'play'; // play -> won | lost
    this.events = [];
    this.nextId = 1;
    this.time = 0;
    this.gap = 0;
    this.charge = 0; // the big bubble blast
    this._setupGimmick();
  }

  get speedMul() { return (this.easy ? 0.75 : 1) * (1 + this.levelIndex * 0.05) * (this.tide > 0 ? 1.35 : 1); }

  setAim(a) { this.aim = Math.max(-1.25, Math.min(1.25, a)); }
  /** Aims at a point on the sea floor. */
  aimAt(x, z) { this.setAim(Math.atan2(x - HERO.x, HERO.z - z)); }

  choose(id) {
    if (!this.choosing || !this.choosing.includes(id)) return false;
    this.choosing = null;
    this.picked[id] = (this.picked[id] ?? 0) + 1;
    if (id === 'repair') this.wall = Math.min(this.wallMax, this.wall + 35);
    if (id === 'shell') this._addShell();
    if (id === 'whirl') { this.whirlLevel++; this.whirlT = Math.min(this.whirlT, 1); }
    if (id === 'spread') this.streams = Math.min(3, this.streams + 1);
    if (id === 'rapid') this.fireEvery = Math.max(0.07, this.fireEvery * 0.8);
    this.events.push({ type: 'power', id });
    return true;
  }

  /** The big bubble blast: when full, a ring of bubbles pushes every fish back and hurts it. */
  get blastReady() { return this.charge >= BLAST_NEED; }
  blast() {
    if (!this.blastReady || this.state !== 'play' || this.choosing) return false;
    this.charge = 0;
    this.events.push({ type: 'blast', x: HERO.x, z: -2 });
    for (const e of this.enemies) { e.z = Math.max(TOP, e.z - 6); this._hurt(e, 3 * this.damage, 'blast'); }
    this.enemies = this.enemies.filter((e) => e.hp > 0);
    if (this.boss) this._hurtBoss(6 * this.damage);
    return true;
  }

  _addShell() {
    const a = -Math.PI / 2 + (this.rand() - 0.5) * 1.2;
    this.shells.push({ x: HERO.x, z: HERO.z - 1.5, vx: Math.cos(a) * 9, vz: Math.sin(a) * 9, hit: new Map() });
  }

  /** Returns everything that happened since the last call (a blast or a power choice between frames included). */
  step(dt) {
    if (this.state === 'play' && !this.choosing) this._advance(dt);
    const out = this.events;
    this.events = [];
    return out;
  }

  _advance(dt) {
    this.time += dt;
    if (this.easy && this.wall < this.wallMax) this.wall = Math.min(this.wallMax, this.wall + 1.5 * dt); // easy: the fortress slowly mends itself
    this._fire(dt);
    this._spawn(dt);
    this._gimmick(dt);
    this._shots(dt);
    this._enemies(dt);
    this._shellsStep(dt);
    this._whirls(dt);
    if (this.boss) this._boss(dt);
  }

  // ---- shooting ----------------------------------------------------------------------------------------------------

  _fire(dt) {
    this.fireT -= dt * (this.tide > 0 ? 2 : 1);
    if (this.fireT > 0) return;
    this.fireT = this.fireEvery;
    const n = this.streams;
    for (let i = 0; i < n; i++) {
      const a = this.aim + (i - (n - 1) / 2) * 0.13;
      this.shots.push({ x: HERO.x + Math.sin(a) * 0.8, z: HERO.z - Math.cos(a) * 0.8, vx: Math.sin(a) * SHOT_SPEED, vz: -Math.cos(a) * SHOT_SPEED, life: 1.6 });
    }
    this.events.push({ type: 'shoot' });
  }

  _shots(dt) {
    for (const s of this.shots) {
      // a gentle pull towards the nearest enemy just ahead helps small hands
      let best = null;
      let bd = 1.4;
      for (const e of this.enemies) {
        const dx = e.x - s.x;
        const dz = e.z - s.z;
        if (dz > 0.5) continue;
        const d = Math.hypot(dx, dz);
        if (d < bd) { bd = d; best = e; }
      }
      if (best && bd > 0.01) {
        const sp = Math.hypot(s.vx, s.vz);
        const tx = (best.x - s.x) / bd;
        const tz = (best.z - s.z) / bd;
        s.vx += (tx * sp - s.vx) * Math.min(1, dt * 2.5);
        s.vz += (tz * sp - s.vz) * Math.min(1, dt * 2.5);
        const l = Math.hypot(s.vx, s.vz) || 1;
        s.vx *= sp / l;
        s.vz *= sp / l;
      }
      s.x += s.vx * dt + this._drift(s.z) * 1.3 * dt;
      s.z += s.vz * dt;
      s.life -= dt;
      if (Math.abs(s.x) > HALF_W || s.z < TOP - 2) s.life = 0;
      if (s.life <= 0) continue;
      if (this._blocked(s)) { s.life = 0; continue; }
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        if (Math.hypot(e.x - s.x, e.z - s.z) < KINDS[e.kind].r + 0.25) {
          s.life = 0;
          this._hurt(e, this.damage);
          break;
        }
      }
      const b = this.boss;
      if (s.life > 0 && b && b.hp > 0 && !b.hidden && Math.hypot(b.x - s.x, (b.z - s.z) * 1.3) < 2.4 * (b.puff || 1)) {
        s.life = 0;
        this._hurtBoss(this.damage);
      }
    }
    this.shots = this.shots.filter((s) => s.life > 0);
  }

  /** Things that stop a bubble: boulders, passing turtles, and the things the bubbles are meant to hit. */
  _blocked(s) {
    for (const r of this.rocks) if (Math.hypot(r.x - s.x, r.z - s.z) < r.r) { this.events.push({ type: 'thud', x: s.x, z: s.z }); return true; }
    for (const u of this.turtles) if (Math.abs(u.x - s.x) < 1.25 && Math.abs(u.z - s.z) < 0.9) { this.events.push({ type: 'thud', x: s.x, z: s.z }); return true; }
    for (const l of this.lamps) if (l.lit <= 0 && Math.hypot(l.x - s.x, l.z - s.z) < 0.9) {
      if (++l.hits >= 3) { l.hits = 0; l.lit = 11; this.events.push({ type: 'lamp', x: l.x, z: l.z }); }
      return true;
    }
    const c = this.clam;
    if (c && Math.hypot(c.x - s.x, c.z - s.z) < 1.1) { this._hitClam(); return true; }
    return false;
  }

  _hurt(e, n, by = 'shot') {
    if (e.hp <= 0) return;
    if (this._inBeam(e.x, e.z)) n *= 1.6;
    if (this._lit(e.x, e.z)) n *= 2;
    if (e.shield > 0) {
      e.shield -= n;
      e.flash = 0.12;
      this.events.push({ type: e.shield > 0 ? 'clank' : 'crack', x: e.x, z: e.z });
      return;
    }
    e.hp -= n;
    e.flash = 0.12;
    this.events.push({ type: 'hit', x: e.x, z: e.z, kind: e.kind, by, dmg: n });
    if (e.hp > 0) return;
    const k = KINDS[e.kind];
    this.kills++;
    const coin = this._coins(k.coin * 0.3);
    this.charge = Math.min(BLAST_NEED, this.charge + (by === 'blast' ? 0 : Math.max(1, k.xp)));
    this.events.push({ type: 'kill', x: e.x, z: e.z, kind: e.kind, coin });
    if (k.xp) this._gainXp(k.xp * (1 + this.up.pearl * 0.15));
  }

  /** Shells arrive in fractions (long levels have many fish); returns the whole ones just earned. */
  _coins(n) {
    this._coinBank += n;
    const whole = Math.floor(this._coinBank);
    this._coinBank -= whole;
    this.coins += whole;
    return whole;
  }

  _gainXp(n) {
    this.xp += n;
    if (this.xp >= this.xpNeed && !this.choosing) {
      this.xp -= this.xpNeed;
      this.xpLevel++;
      this.xpNeed = Math.round(8 + this.xpLevel * 8);
      // three different powers; repair always offered when the wall is hurt
      const pool = POWERS.map((p) => p.id).filter((id) => !(id === 'spread' && this.streams >= 3) && !(id === 'rapid' && this.fireEvery <= 0.07));
      const pick = [];
      if (this.wall < this.wallMax * 0.6) pick.push('repair');
      while (pick.length < 3) {
        const id = pool[Math.floor(this.rand() * pool.length)];
        if (!pick.includes(id) && !(id === 'repair' && this.wall >= this.wallMax - 5 && pool.length > 3)) pick.push(id);
      }
      this.choosing = pick;
      this.events.push({ type: 'levelUp', level: this.xpLevel, choices: pick });
    }
  }

  // ---- the reef's own mechanic -------------------------------------------------------------------------------------

  _setupGimmick() {
    const g = this.gimmick;
    this.rocks = [];
    this.turtles = [];
    this.lamps = [];
    this.vents = [];
    this.clam = null;
    this.dolphin = null;
    this.vortex = g === 'vortex' ? { x: 0, z: -11, r: 5.2 } : null;
    this.flow = 1; // direction of the currents
    this.tide = 0;
    this.beam = g === 'beam' ? { x: 0, z: TOP - 2, a: 0, w: 0.17 } : null;
    this.gimT = { clam: 7, dolphin: 9, geyser: 5, tide: 14 }[g] ?? 0;
    if (g === 'rocks') this._dropRocks();
    if (g === 'turtle') this.turtles = [{ x: -3, z: -7, vx: 1.7 }, { x: 3, z: -13.5, vx: -1.3 }];
    if (g === 'dark') this.lamps = [{ x: -3.6, z: -6, lit: 0, hits: 0 }, { x: 3.6, z: -9.5, lit: 0, hits: 0 }, { x: -1.2, z: -14.5, lit: 0, hits: 0 }];
    if (g === 'geyser') this.vents = [{ x: -3.4, z: -8, t: 0 }, { x: 0.4, z: -12, t: 0 }, { x: 3.4, z: -6.5, t: 0 }];
  }

  _dropRocks() {
    const sets = [[[-2.6, -6], [2.8, -11], [-1, -15.5]], [[2.4, -6.5], [-3.2, -12], [1.5, -16]], [[-3.6, -8.5], [0, -11.5], [3.6, -8.5]]];
    this.rocks = sets[this.wave % sets.length].map(([x, z]) => ({ x, z, r: 1.05 }));
  }

  _hitClam() {
    const c = this.clam;
    this.events.push({ type: 'clamHit', x: c.x, z: c.z });
    if (--c.hp > 0) return;
    this.clam = null;
    this.events.push({ type: 'clamPop', x: c.x, z: c.z });
    for (const e of this.enemies) if (Math.hypot(e.x - c.x, e.z - c.z) < 5) this._hurt(e, 4 * this.damage, 'clam');
    this._coins(3);
    this.charge = Math.min(BLAST_NEED, this.charge + 8);
    this._gainXp(4);
  }

  /** Sideways water at depth z (the currents of Ras Mohammed). */
  _drift(z) {
    if (this.gimmick !== 'current') return 0;
    if (z > -10 && z < -4.5) return 2.2 * this.flow;
    if (z > -17.5 && z < -12.5) return -2.2 * this.flow;
    return 0;
  }

  _inBeam(x, z) {
    const b = this.beam;
    return !!b && Math.abs(Math.atan2(x - b.x, z - b.z) - b.a) < b.w;
  }

  _lit(x, z) { return this.lamps.some((l) => l.lit > 0 && Math.hypot(l.x - x, l.z - z) < 4.4); }

  _gimmick(dt) {
    const g = this.gimmick;
    if (g === 'clam') {
      if (this.clam) {
        this.clam.x += this.clam.vx * dt;
        if (Math.abs(this.clam.x) > HALF_W - 0.8) this.clam.vx = -this.clam.vx;
        this.clam.life -= dt;
        if (this.clam.life <= 0) this.clam = null;
      } else if ((this.gimT -= dt) <= 0) {
        this.gimT = 14;
        const side = this.rand() < 0.5 ? -1 : 1;
        this.clam = { x: side * (HALF_W - 1), z: -6 - this.rand() * 7, vx: -side * 1.4, hp: 5, life: 11 };
        this.events.push({ type: 'clam', x: this.clam.x, z: this.clam.z });
      }
    } else if (g === 'dolphin') {
      const d = this.dolphin;
      if (d) {
        d.x += d.vx * dt;
        for (const e of this.enemies) if (!d.hit.has(e.id) && Math.abs(e.x - d.x) < 1.4 && Math.abs(e.z - d.z) < 2.6) {
          d.hit.add(e.id);
          e.z = Math.max(TOP, e.z - 4);
          this._hurt(e, 2 * this.damage, 'dolphin');
        }
        if (Math.abs(d.x) > HALF_W + 4) this.dolphin = null;
      } else if ((this.gimT -= dt) <= 0) {
        this.gimT = 13;
        const side = this.rand() < 0.5 ? -1 : 1;
        // it goes where the fish are closest to the fortress
        let z = -9;
        for (const e of this.enemies) if (e.z > z) z = e.z;
        this.dolphin = { x: side * (HALF_W + 3.5), z: Math.max(-13, Math.min(-3.5, z)), vx: -side * 10, hit: new Set() };
        this.events.push({ type: 'dolphin', z: this.dolphin.z });
      }
    } else if (g === 'turtle') {
      for (const u of this.turtles) {
        u.x += u.vx * dt;
        if (Math.abs(u.x) > HALF_W - 1.3) { u.x = Math.sign(u.x) * (HALF_W - 1.3); u.vx = -u.vx; }
      }
    } else if (g === 'dark') {
      for (const l of this.lamps) l.lit = Math.max(0, l.lit - dt);
    } else if (g === 'geyser') {
      this.gimT -= dt;
      for (const v of this.vents) {
        if (v.t <= 0) continue;
        v.t -= dt;
        if (v.t > 0) continue;
        this.events.push({ type: 'geyser', x: v.x, z: v.z });
        for (const e of this.enemies) if (Math.hypot(e.x - v.x, e.z - v.z) < 2.9) { e.z = Math.max(TOP, e.z - 5); this._hurt(e, 3 * this.damage, 'geyser'); }
      }
      if (this.gimT <= 0) {
        this.gimT = 4.5;
        let best = this.vents[Math.floor(this.rand() * 3)];
        let bn = 0;
        for (const v of this.vents) {
          const n = this.enemies.filter((e) => Math.hypot(e.x - v.x, e.z - v.z) < 3).length;
          if (n > bn) { bn = n; best = v; }
        }
        best.t = 1.2;
        this.events.push({ type: 'geyserWarn', x: best.x, z: best.z });
      }
    } else if (g === 'tide') {
      if (this.tide > 0) { this.tide -= dt; if (this.tide <= 0) this.events.push({ type: 'ebb' }); }
      else if ((this.gimT -= dt) <= 0) { this.gimT = 16; this.tide = 7; this.events.push({ type: 'tide' }); }
    } else if (g === 'beam') {
      this.beam.a = Math.sin(this.time * 0.55) * 0.42;
    }
  }

  // ---- enemies -----------------------------------------------------------------------------------------------------

  _spawn(dt) {
    if (this.boss) return;
    this.waveT += dt;
    while (this.spawns.length && this.spawns[0][0] <= this.waveT) {
      const [, kind, x] = this.spawns.shift();
      this._enemy(kind, x, TOP);
    }
    if (!this.spawns.length && !this.enemies.length) {
      this.gap += dt;
      if (this.gap < 2.2) return;
      this.gap = 0;
      // the crabs and turtles of the reef patch the fortress between waves
      const patch = Math.min(this.wallMax - this.wall, 8);
      if (patch > 0) { this.wall += patch; this.events.push({ type: 'patch', n: Math.round(patch) }); }
      if (this.wave < this.waves - 1) {
        this.wave++;
        this.waveT = 0;
        this.spawns = waveOf(this.levelIndex, this.wave, this.rand);
        if (this.gimmick === 'rocks') { this._dropRocks(); this.events.push({ type: 'rocks' }); }
        if (this.gimmick === 'current') { this.flow = -this.flow; this.events.push({ type: 'flow', dir: this.flow }); }
        this.events.push({ type: 'wave', n: this.wave + 1, of: this.waves });
      } else {
        const hp = this.level.boss * BOSS_SCALE * (this.easy ? 0.7 : 1);
        this.boss = { kind: this.reef.boss.kind, x: 0, z: TOP + 1, hp, max: hp, t: 0, atk: 2.5, call: 6, special: 7, flash: 0, enter: 2.5, guard: false, hidden: false, puff: 1, charging: false };
        this.events.push({ type: 'boss', kind: this.boss.kind });
      }
    }
  }

  _enemy(kind, x, z) {
    const k = KINDS[kind];
    const hp = kind === 'ink' || kind === 'school' ? k.hp : Math.round(k.hp * (1 + this.levelIndex * 0.19));
    const e = { id: this.nextId++, kind, x, z, hp, max: hp, shield: k.shield ? k.shield * (1 + this.levelIndex * 0.08) : 0, t: this.rand() * 6, flash: 0, base: x, pull: null };
    this.enemies.push(e);
    return e;
  }

  _enemies(dt) {
    const m = this.speedMul;
    const clampX = (v, r) => Math.max(-HALF_W + r, Math.min(HALF_W - r, v));
    for (const e of this.enemies) {
      const k = KINDS[e.kind];
      e.t += dt;
      e.flash = Math.max(0, e.flash - dt);
      let v = k.speed * m;
      if (e.kind === 'squid') v *= 0.25 + Math.max(0, Math.sin(e.t * 2.6)) * 2.1;
      else if (e.kind === 'seahorse') v *= (e.t % 2.2) < 1.2 ? 1.6 : 0.15;
      if (this.beam && this._inBeam(e.x, e.z)) v *= 0.35;
      if (this.lamps.length && this._lit(e.x, e.z)) v *= 0.6;
      e.z += v * dt;
      if (e.kind === 'jelly') e.x = e.base + Math.sin(e.t * 1.6) * 1.3;
      else if (e.kind === 'fast') e.x = e.base + Math.sin(e.t * 3) * 0.5;
      else if (e.kind === 'crab') e.x = e.base + Math.max(-1, Math.min(1, Math.sin(e.t * 1.3) * 2)) * 1.6;
      else if (e.kind === 'ray') e.x = e.base + Math.sin(e.t * 0.9) * 2.2;
      else if (e.kind === 'lantern') e.x = e.base + Math.sin(e.t * 2.1) * 0.8;
      const drift = this._drift(e.z);
      if (drift) { e.x += drift * dt; e.base += drift * dt; }
      const o = this.vortex;
      if (o) {
        const dx = e.x - o.x;
        const dz = e.z - o.z;
        const d = Math.hypot(dx, dz);
        if (d < o.r && d > 0.2) {
          const f = 1 - d / o.r;
          const sx = (-dz / d) * 4.2 * f - (dx / d) * 0.9 * f;
          e.x += sx * dt;
          e.base += sx * dt;
          e.z += ((dx / d) * 2.4 * f - (dz / d) * 0.5 * f) * dt;
        }
      }
      if (e.pull) { e.x += e.pull.x * dt; e.base += e.pull.x * dt; e.z += e.pull.z * dt; e.pull = null; }
      for (const r of this.rocks) {
        const dx = e.x - r.x;
        const dz = e.z - r.z;
        const d = Math.hypot(dx, dz) || 0.01;
        const min = r.r + k.r * 0.8;
        if (d < min) {
          const side = dx >= 0 ? 1 : -1;
          e.x += (dx / d) * (min - d) + side * dt * 2;
          e.base += (dx / d) * (min - d) + side * dt * 2;
          e.z += (dz / d) * (min - d);
        }
      }
      e.x = clampX(e.x, k.r);
      e.base = clampX(e.base, k.r);
      if (e.z >= WALL_Z - k.r) {
        e.hp = 0;
        this._hitWall(e.x, k.dmg);
      }
    }
    this.enemies = this.enemies.filter((e) => e.hp > 0);
  }

  _hitWall(x, dmg) {
    if (this.state !== 'play') return;
    this.wall = Math.max(0, this.wall - dmg);
    this.events.push({ type: 'wallHit', x, dmg, wall: this.wall });
    if (this.wall <= 0) { this.state = 'lost'; this.events.push({ type: 'lost' }); }
  }

  _shellsStep(dt) {
    for (const s of this.shells) {
      s.x += s.vx * dt;
      s.z += s.vz * dt;
      if (s.x < -HALF_W + 0.5) { s.x = -HALF_W + 0.5; s.vx = Math.abs(s.vx); this.events.push({ type: 'bounce', x: s.x, z: s.z }); }
      if (s.x > HALF_W - 0.5) { s.x = HALF_W - 0.5; s.vx = -Math.abs(s.vx); this.events.push({ type: 'bounce', x: s.x, z: s.z }); }
      if (s.z < TOP + 1) { s.z = TOP + 1; s.vz = Math.abs(s.vz); }
      if (s.z > WALL_Z - 1.2) { s.z = WALL_Z - 1.2; s.vz = -Math.abs(s.vz); this.events.push({ type: 'bounce', x: s.x, z: s.z }); }
      for (const [id, t] of s.hit) if (t - dt <= 0) s.hit.delete(id); else s.hit.set(id, t - dt);
      for (const e of this.enemies) {
        if (s.hit.has(e.id) || Math.hypot(e.x - s.x, e.z - s.z) > KINDS[e.kind].r + 0.6) continue;
        s.hit.set(e.id, 0.45);
        this._hurt(e, 1.4 * this.damage, 'shell');
      }
      const b = this.boss;
      if (b && b.hp > 0 && !b.hidden && !s.hit.has('boss') && Math.hypot(b.x - s.x, (b.z - s.z) * 1.3) < 2.6) { s.hit.set('boss', 0.5); this._hurtBoss(2 * this.damage); }
      if (this.clam && !s.hit.has('clam') && Math.hypot(this.clam.x - s.x, this.clam.z - s.z) < 1.2) { s.hit.set('clam', 0.6); this._hitClam(); }
    }
  }

  _whirls(dt) {
    if (this.whirlLevel > 0) {
      this.whirlT -= dt;
      if (this.whirlT <= 0 && (this.enemies.length || this.boss)) {
        this.whirlT = Math.max(4.5, 9 - this.whirlLevel);
        // where the enemies are thickest
        let best = null;
        let bn = -1;
        for (const e of this.enemies) {
          let n = 0;
          for (const o of this.enemies) if (Math.hypot(o.x - e.x, o.z - e.z) < 3) n++;
          if (n > bn) { bn = n; best = e; }
        }
        const x = best ? best.x : this.boss.x;
        const z = best ? Math.min(-2, best.z - 1) : this.boss.z + 2;
        this.whirls.push({ x, z, r: 2.4 + Math.min(4, this.whirlLevel) * 0.35, life: 3.2 });
        this.events.push({ type: 'whirl', x, z });
      }
    }
    for (const w of this.whirls) {
      w.life -= dt;
      for (const e of this.enemies) {
        const dx = w.x - e.x;
        const dz = w.z - e.z;
        const d = Math.hypot(dx, dz);
        if (d > w.r || d < 0.05) continue;
        e.pull = { x: (dx / d) * 3 - (dz / d) * 2, z: (dz / d) * 3 + (dx / d) * 2 - KINDS[e.kind].speed * this.speedMul * 0.8 };
        e.whirlDmg = (e.whirlDmg ?? 0) + dt * (1.2 + this.whirlLevel * 0.6);
        if (e.whirlDmg >= 1) { e.whirlDmg -= 1; this._hurt(e, 1, 'whirl'); }
      }
      const b = this.boss;
      if (b && b.hp > 0 && !b.hidden && Math.hypot(b.x - w.x, b.z - w.z) < w.r + 1.5) {
        b.whirlDmg = (b.whirlDmg ?? 0) + dt * (1 + this.whirlLevel * 0.5);
        if (b.whirlDmg >= 1) { b.whirlDmg -= 1; this._hurtBoss(1); }
      }
    }
    this.whirls = this.whirls.filter((w) => w.life > 0);
  }

  // ---- the ten rivals ----------------------------------------------------------------------------------------------

  _boss(dt) {
    const b = this.boss;
    if (b.hp <= 0) return;
    b.t += dt;
    b.flash = Math.max(0, b.flash - dt);
    if (b.enter > 0) { b.enter -= dt; b.z = Math.min(TOP + 5, b.z + dt * 1.8); return; }
    const s = dt * (this.easy ? 0.75 : 1);
    b.atk -= s;
    b.call -= s;
    b.special -= s;
    const near = TOP + 5 + Math.min(4, b.t * 0.06); // slowly closer
    const ink = (n, spread = 1.4) => { for (let i = 0; i < n; i++) this._enemy('ink', Math.max(-5, Math.min(5, b.x + (i - (n - 1) / 2) * spread)), b.z + 2); this.events.push({ type: 'ink', x: b.x, z: b.z }); };
    const call = (kind, n) => { for (let i = 0; i < n; i++) this._enemy(kind, Math.max(-5, Math.min(5, b.x + (i - (n - 1) / 2) * 1.7)), b.z + 1.5); this.events.push({ type: 'call', x: b.x, z: b.z }); };
    const sway = (speed, wide = HALF_W - 2.6) => { b.x = Math.sin(b.t * speed) * wide; b.z = near + Math.sin(b.t * 0.3) * 1.5; };
    const guard = (on, off) => { if (b.special <= 0) { b.guard = !b.guard; b.special = b.guard ? on : off; this.events.push({ type: b.guard ? 'shield' : 'open', x: b.x, z: b.z }); } };
    switch (b.kind) {
      case 'octo':
        sway(0.45);
        if (b.atk <= 0) { b.atk = 2.6; ink(1); }
        if (b.call <= 0) { b.call = 7; call('fish', 2); }
        break;
      case 'crab': // scuttles fast, hides behind its claws now and then
        sway(0.9, HALF_W - 2.2);
        guard(2, 6);
        if (b.call <= 0) { b.call = 6; call('crab', 1); call('school', 3); }
        break;
      case 'puffer': // blows up: easier to hit, and lets out spiky balls
        sway(0.35);
        if (b.special <= 0) { b.puff = b.puff > 1 ? 1 : 1.45; b.special = b.puff > 1 ? 3 : 6; if (b.puff > 1) { ink(3, 2.4); this.events.push({ type: 'puff', x: b.x, z: b.z }); } }
        if (b.call <= 0) { b.call = 8; call('puffer', 1); }
        break;
      case 'horse': // hops from side to side and throws fans of pearls-gone-wrong
        b.x += ((Math.floor(b.t / 2.4) % 3 - 1) * 3 - b.x) * Math.min(1, dt * 4);
        b.z = near + Math.abs(Math.sin(b.t * 2.6)) * 0.8;
        if (b.atk <= 0) { b.atk = 3.6; ink(3, 1.8); }
        if (b.call <= 0) { b.call = 7; call('seahorse', 2); }
        break;
      case 'eel': // pops out of one hole, then another
        if (b.special <= 0) {
          b.hidden = !b.hidden;
          b.special = b.hidden ? 1.4 : 5.5;
          if (!b.hidden) { b.x = [-3.4, 0, 3.4][Math.floor(this.rand() * 3)]; b.z = near + this.rand() * 4; ink(2, 2); }
          this.events.push({ type: b.hidden ? 'hide' : 'pop', x: b.x, z: b.z });
        }
        if (b.call <= 0) { b.call = 7; call('squid', 2); }
        break;
      case 'shark': // charges at the fortress; bubbles push it back
        if (b.charging) {
          b.z += 2.9 * s;
          if (b.z >= WALL_Z - 2.4) { this._hitWall(b.x, 18); b.charging = false; b.special = 7; b.z = near; this.events.push({ type: 'bite', x: b.x, z: WALL_Z }); }
          else if (b.z <= near) { b.charging = false; b.special = 6; }
        } else {
          sway(0.6);
          if (b.special <= 0) { b.charging = true; this.events.push({ type: 'chargeUp', x: b.x, z: b.z }); }
          if (b.call <= 0) { b.call = 7; call('fast', 3); }
        }
        break;
      case 'angler': // hides in the dark: lanterns reveal it
        sway(0.3);
        if (b.atk <= 0) { b.atk = 4; ink(1); }
        if (b.call <= 0) { b.call = 6; call('lantern', 2); }
        break;
      case 'squid': // jets sideways, leaves ink clouds
        b.x += ((Math.floor(b.t / 3) % 2 ? 3.4 : -3.4) - b.x) * Math.min(1, dt * 2.2);
        b.z = near + Math.sin(b.t * 2) * 0.6;
        if (b.atk <= 0) { b.atk = 3; ink(2, 1.6); }
        if (b.call <= 0) { b.call = 8; call('squid', 2); }
        break;
      case 'shell': // opens and closes its great shell
        sway(0.4);
        guard(2.6, 5);
        if (b.atk <= 0 && !b.guard) { b.atk = 4; ink(2, 3); }
        if (b.call <= 0) { b.call = 7; call('armor', 2); }
        break;
      default: // the king: a bit of everything
        sway(0.55);
        guard(1.8, 8);
        if (b.atk <= 0) { b.atk = 3.2; ink(2, 2.2); }
        if (b.call <= 0) { b.call = 7; call(['crab', 'squid', 'armor', 'ray'][Math.floor(this.rand() * 4)], 1); call('fish', 2); }
    }
  }

  _hurtBoss(n) {
    const b = this.boss;
    if (!b || b.hp <= 0 || b.enter > 0 || b.hidden) return;
    if (b.guard) { this.events.push({ type: 'clank', x: b.x, z: b.z }); return; }
    if (this._inBeam(b.x, b.z)) n *= 1.6;
    if (this._lit(b.x, b.z)) n *= 2;
    b.hp = Math.max(0, b.hp - n);
    b.flash = 0.1;
    if (b.charging) b.z -= 0.16; // bubbles hold a charge back
    this.events.push({ type: 'bossHit', hp: b.hp, max: b.max, x: b.x, z: b.z, dmg: n });
    if (b.hp <= 0) {
      this.coins += 15 + this.levelIndex * 5;
      this.state = 'won';
      for (const e of this.enemies) { e.hp = 0; this.events.push({ type: 'kill', x: e.x, z: e.z, kind: e.kind, coin: 0 }); }
      this.enemies = [];
      this.events.push({ type: 'bossDown', x: b.x, z: b.z });
    }
  }

  /** Stars from the wall left: 3 (70%+), 2 (35%+), 1. */
  get result() {
    const f = this.wall / this.wallMax;
    return { stars: this.state === 'won' ? (f >= 0.7 ? 3 : f >= 0.35 ? 2 : 1) : 0, coins: this.coins, kills: this.kills, wall: f };
  }
}

/** Save: { unlocked (1..LEVELS.length), stars, coins, up: {power, wall, pearl}, muted } made safe.
 * Unlocks are derived from LEVELS, so a save written when there were fewer
 * levels (e.g. 7) opens cleanly into a longer tour: its stars are kept and
 * the next reef unlocks from them. */
export function normalizeSave(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const stars = {};
  if (s.stars && typeof s.stars === 'object') for (const lv of LEVELS) { const v = Math.floor(Number(s.stars[lv.id])); if (v >= 1 && v <= 3) stars[lv.id] = v; }
  const u = Math.floor(Number(s.unlocked));
  const up = {};
  for (const g of UPGRADES) { const v = Math.floor(Number(s.up && s.up[g.id])); up[g.id] = v >= 0 && v <= MAX_UP ? v : 0; }
  const c = Math.floor(Number(s.coins));
  return { unlocked: Math.max(1, Math.min(LEVELS.length, Math.max(Number.isFinite(u) ? u : 1, ...Object.keys(stars).map((k) => Number(k) + 1)))), stars, coins: Number.isFinite(c) && c > 0 ? Math.min(c, 99999) : 0, up, muted: s.muted === true };
}
