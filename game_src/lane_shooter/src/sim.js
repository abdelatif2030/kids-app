// One lane engine, two genuinely different games (theme comes in with the Run):
//   squad   → «فرقة الإنقاذ / Rescue Squad»: a lifeboat crew on the Nile. The river CURRENT pushes the boat
//             sideways; swimmers in the water need life rings — ring one enough times (or reach them) and they
//             climb aboard (+1 crew); floating logs are the danger (they bump a rescuer off). Cages are nets
//             with trapped ducklings, gates are numbered buoys, the boss is a sunken wreck blocking the river.
//   archers → «رماة جسر قصر النيل / Qasr El Nil Archers»: a target-shooting squad on a great bridge. Arrows
//             ARC (gravity) and the level's WIND bends them sideways; the targets stand still on the far bank
//             and never advance; the grand target at the end blocks the bridge until it is shot down.
// In both: the squad advances and fires by itself; the child steers. Losing all crew ends the level gently
// (try again — never a harsh game over). Coins buy shop upgrades (save.bow, save.rank). Deterministic with a seed.
import { rng, clamp } from '../../cozy_kit/ui.js';

export const ROAD = 5; // half width
export const LANES = [-3.2, 0, 3.2];
export const THEMES = {
  squad: { id: 'squad', levels: 16 },
  archers: { id: 'archers', levels: 12 },
};

export const MAX_N = 80;

export function levelLen(level) { return 260 + level * 40; }

/** The road, as a list of things, from a seed, a level (0-based) and a theme. */
export function buildRoad(level, seed, theme = 'squad') {
  const r = rng(seed + level * 977);
  const L = levelLen(level);
  const things = [];
  let id = 1;
  things.push({ id: id++, kind: 'gate', x: -2.5, z: 16, w: 4.6, val: 4, hits: 0 });
  things.push({ id: id++, kind: 'gate', x: 2.5, z: 16, w: 4.6, val: 7, hits: 0 });
  things.push({ id: id++, kind: 'cage', x: LANES[Math.floor(r() * 3)], z: 36, w: 2.8, hp: 4 + level, free: 4 });
  let z = 62;
  const hpBase = 2 + level * 1.5;
  while (z < L - 30) {
    const k = r();
    if (k < 0.34) {
      // a wave across the road: swimmers and logs on the river, target dummies on the bridge
      const n = theme === 'archers' ? 2 + Math.floor(r() * 2) : 2 + Math.floor(r() * 3) + (level > 3 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        if (theme === 'squad') {
          if (r() < 0.68) things.push({ id: id++, kind: 'enemy', trait: 'swim', x: (r() - 0.5) * 8.4, z: z + r() * 8, hp: 1 + Math.floor(r() * 3), w: 1.1, t: 0 });
          else things.push({ id: id++, kind: 'enemy', trait: 'log', x: (r() - 0.5) * 8.4, z: z + r() * 8, hp: Math.ceil(hpBase * (0.7 + r() * 0.8)), w: 1.6, t: 0 });
        } else {
          things.push({ id: id++, kind: 'enemy', trait: 'target', x: (r() - 0.5) * 8.8, z: z + r() * 8, hp: Math.ceil(hpBase * (0.7 + r() * 0.8)), w: 1.1, t: 0 });
        }
      }
      z += 26;
    } else if (k < 0.62) {
      // two number gates side by side
      const a = Math.floor(r() * 7) - 2;
      const b = r() < 0.5 ? -Math.ceil(r() * 4) : Math.ceil(r() * 6);
      things.push({ id: id++, kind: 'gate', x: -2.5, z, w: 4.6, val: a === 0 ? 3 : a, hits: 0 });
      things.push({ id: id++, kind: 'gate', x: 2.5, z, w: 4.6, val: b === 0 ? -2 : b, hits: 0 });
      z += 24;
    } else if (k < 0.82) {
      const x = LANES[Math.floor(r() * 3)];
      things.push({ id: id++, kind: 'cage', x, z, w: 2.8, hp: 6 + Math.floor(level * 2 + r() * 6), free: 3 + Math.floor(r() * 3) });
      z += 22;
    } else {
      things.push({ id: id++, kind: 'crate', x: LANES[Math.floor(r() * 3)], z, w: 1.8, hp: 3 + level, level: 1 });
      z += 20;
    }
  }
  // the finale at the end of every level: a sunken wreck on the river, the grand target on the bridge
  things.push({ id: id++, kind: 'enemy', trait: theme === 'squad' ? 'wreck' : 'grand', x: 0, z: L - 12, hp: Math.ceil(hpBase * 6), w: 3.2, t: 0, boss: true });
  return { L, things };
}

export class Run {
  /** opts: { level, easy, seed, bow (0..3), rank (0..4), start (crew), theme ('squad'|'archers') } */
  constructor(opts = {}) {
    this.theme = opts.theme ?? 'squad';
    this.level = clamp(opts.level ?? 0, 0, THEMES[this.theme].levels - 1);
    this.easy = !!opts.easy;
    this.rand = rng((opts.seed ?? 7) + 31);
    const road = buildRoad(this.level, opts.seed ?? 7, this.theme);
    this.wind = this.theme === 'archers' ? ((this.level * 29) % 5 - 2) * 0.7 : 0; // the bridge wind, bends arrows
    this.current = this.theme === 'squad' ? currentFor(this.level) : { amp: 0, freq: 0 }; // each reach's own current
    this.L = road.L;
    this.things = road.things;
    this.n = (opts.start ?? 4) + (this.easy ? 3 : 0);
    this.peak = this.n;
    this.x = 0;
    this.targetX = 0;
    this.zs = 0;
    this.bow = opts.bow ?? 0;
    this.rank = opts.rank ?? 0;
    this.weapon = 1;
    this.fireT = 0.3;
    this.bullets = [];
    this.coins = 0;
    this.kills = 0;
    this.state = 'run'; // run -> done | lost
    this.time = 0;
    this.events = [];
    this.hurtT = 0;
  }

  get dmg() { return 1 + this.bow * 0.7 + this.rank * 0.4 + (this.weapon - 1) * 0.9 + Math.floor(this.n / 12) * 0.5; }
  get speed() { return this.easy ? 7 : 9; }

  /** x in -1..1 across the road */
  steer(v) { this.targetX = clamp(v, -1, 1) * (ROAD - 0.8); }

  step(dt) {
    const ev = (this.events = []);
    if (this.state !== 'run') return ev;
    this.time += dt;
    this.hurtT = Math.max(0, this.hurtT - dt);
    this.x += (this.targetX - this.x) * Math.min(1, dt * 9);
    // the squad keeps walking; it slows a little at a blocked cage or crate in front of it
    let v = this.speed;
    for (const t of this.things) {
      if ((t.kind === 'cage' || t.kind === 'crate' || t.trait === 'grand') && !t.dead && t.z - this.zs < 1.6 && t.z - this.zs > -0.5 && Math.abs(t.x - this.x) < t.w / 2 + 0.5) v = 0;
    }
    // the Nile current pushes the rescue boat sideways; the crew rows against it by steering
    if (this.theme === 'squad') {
      const drift = Math.sin(this.zs * this.current.freq) * this.current.amp * dt;
      this.targetX = clamp(this.targetX + drift, -(ROAD - 0.8), ROAD - 0.8); // the current carries where the boat is heading
      this.x = clamp(this.x + drift, -(ROAD - 0.6), ROAD - 0.6);
    }
    this.zs += v * dt;
    // volleys
    this.fireT -= dt;
    if (this.fireT <= 0) {
      this.fireT = this.theme === 'squad' ? 0.42 : 0.3; // rings are thrown slower than arrows fly
      const k = Math.min(this.n, 9) + (this.weapon >= 3 ? 2 : 0);
      for (let i = 0; i < k; i++) {
        const off = (i - (k - 1) / 2) * (this.theme === 'squad' ? 0.7 : 0.55);
        this.bullets.push({ x: this.x + off, z: this.zs + 1.2, y: 1.1, vy: this.theme === 'archers' ? 5.5 : 0, vz: this.theme === 'squad' ? 34 : 46, vx: this.weapon >= 4 ? off * 0.5 : 0, life: 1.5, d: this.dmg });
      }
      ev.push({ type: 'volley', n: k });
    }
    // bullets
    for (const b of this.bullets) {
      const z0 = b.z;
      b.z += b.vz * dt;
      b.x += (b.vx + this.wind) * dt; // the bridge wind bends every arrow
      if (this.theme === 'archers') { b.vy -= 14 * dt; b.y += b.vy * dt; if (b.y < 0.05) b.life = 0; } // arrows arc and fall
      b.life -= dt;
      for (const t of this.things) {
        if (t.dead || b.life <= 0) continue;
        if (t.z + 0.6 < z0 || t.z - 0.6 > b.z || Math.abs(b.x - t.x) > t.w / 2 + 0.15) continue;
        b.life = 0;
        if (t.kind === 'enemy') {
          t.hp -= b.d;
          ev.push({ type: 'hit', x: b.x, z: b.z });
          if (t.hp <= 0) {
            t.dead = true;
            if (this.theme === 'squad' && t.trait === 'swim') {
              // ringed enough times: the swimmer climbs aboard and joins the crew
              this.n = Math.min(MAX_N, this.n + 1); this.peak = Math.max(this.peak, this.n); this.coins += 1;
              ev.push({ type: 'rescue', n: 1, x: t.x, z: t.z });
            } else { this.kills += 1; const c = t.boss ? 20 : 1 + Math.floor(this.level / 3); this.coins += c; ev.push({ type: 'kill', x: t.x, z: t.z, coins: c, boss: !!t.boss }); }
          }
        } else if (t.kind === 'gate') {
          t.hits += 1;
          if (t.hits % 2 === 0 && t.val < 30) { t.val += 1; ev.push({ type: 'gateUp', id: t.id }); }
        } else if (t.kind === 'cage') {
          t.hp -= b.d;
          if (t.hp <= 0) { t.dead = true; this.n = Math.min(MAX_N, this.n + t.free); this.peak = Math.max(this.peak, this.n); ev.push({ type: 'free', n: t.free, x: t.x, z: t.z }); }
        } else if (t.kind === 'crate') {
          t.hp -= b.d;
          if (t.hp <= 0) { t.dead = true; this.weapon = Math.min(4, this.weapon + 1); ev.push({ type: 'weapon', level: this.weapon, x: t.x, z: t.z }); }
        }
      }
    }
    this.bullets = this.bullets.filter((b) => b.life > 0);
    // what floats or walks toward the squad: swimmers swim to the boat (and bob), logs drift, targets stand still
    for (const t of this.things) {
      if (t.dead || t.kind !== 'enemy') continue;
      const rel = t.z - this.zs;
      if (t.trait === 'swim') {
        if (rel < 46) t.z -= (this.easy ? 2.6 : 3.8) * dt;
        t.x += Math.sin(this.time * 2 + t.id * 1.7) * dt * 0.5;
      } else if (t.trait !== 'target' && t.trait !== 'grand' && rel < 46 && !t.boss) t.z -= (this.easy ? 2.2 : 3.2) * dt;
      if (rel < 1.4 && rel > -1.4 && Math.abs(t.x - this.x) < t.w / 2 + 1.2) {
        if (this.theme === 'squad' && t.trait === 'swim') {
          // reached the boat: the swimmer climbs aboard
          t.dead = true;
          this.n = Math.min(MAX_N, this.n + 1); this.peak = Math.max(this.peak, this.n);
          ev.push({ type: 'rescue', n: 1, x: t.x, z: t.z });
        } else if (t.trait === 'target' || t.trait === 'grand') {
          // targets stand on the far bank: the squad simply passes them, nothing is lost
        } else {
          const cost = t.boss ? Math.ceil(t.hp / 2) : Math.max(1, Math.ceil(t.hp / 4));
          t.dead = true;
          this.n -= cost;
          this.hurtT = 0.6;
          ev.push({ type: 'hurt', n: cost });
        }
      }
    }
    // gates: the squad goes through the one it is standing in
    for (const t of this.things) {
      if (t.dead || t.kind !== 'gate' || t.z > this.zs) continue;
      if (t.used) continue;
      t.used = true;
      if (Math.abs(t.x - this.x) < t.w / 2) {
        this.n = clamp(this.n + t.val, 0, MAX_N);
        this.peak = Math.max(this.peak, this.n);
        ev.push({ type: 'gate', val: t.val });
        for (const o of this.things) if (o.kind === 'gate' && Math.abs(o.z - t.z) < 0.01) o.dead = true;
      }
    }
    // end of the road
    if (this.n <= 0) { this.n = 0; this.state = 'lost'; ev.push({ type: 'lost' }); } else if (this.zs >= this.L) {
      this.state = 'done';
      const big = 8 + this.level * 2;
      this.stars = 1 + (this.n >= big ? 1 : 0) + (this.n >= big * 2 ? 1 : 0);
      ev.push({ type: 'done', stars: this.stars });
    }
    return ev;
  }
}

export function normalizeSave(s) {
  const o = s && typeof s === 'object' ? s : {};
  const stars = {};
  for (let i = 1; i <= 16; i++) { const v = o.stars && Number(o.stars[i]); if (v >= 1 && v <= 3) stars[i] = Math.floor(v); }
  return {
    unlocked: Math.max(1, Math.min(16, Math.floor(Number(o.unlocked)) || 1)),
    stars,
    coins: Math.max(0, Math.floor(Number(o.coins)) || 0),
    bow: clamp(Math.floor(Number(o.bow)) || 0, 0, 3),
    rank: clamp(Math.floor(Number(o.rank)) || 0, 0, 4),
    muted: !!o.muted,
  };
}

/** Crew album «ألبوم الفرقة»: one rescued friend per Nile reach (id = the reach's
 * level number, append-only). Purely save-derived — the save already records
 * stars per reach, so no new persistence is needed: a friend is earned once
 * their reach has been completed (stars > 0). Each earned friend carries one
 * true, simple fact about their reach, in both languages (display-only until
 * the Instinct clips land — see crewClipName). */
export const CREW_FRIENDS = [
  { id: 1, icon: '🦆', name: { ar: 'البطّة لولو', en: 'Lulu the Duckling' }, fact: { ar: 'أسوان فيها السد العالي اللي بيحمي مصر من الفيضان وبيولّد كهربا من قوة المية.', en: 'Aswan is home to the High Dam, which protects Egypt from floods and makes electricity from the power of the water.' } },
  { id: 2, icon: '🐟', name: { ar: 'السمكة نيلو', en: 'Nilo the Fish' }, fact: { ar: 'في إسنا هويس بيعدّي المراكب بين مستويين مختلفين للمية، زي أسانسير للمراكب!', en: 'Esna has a lock that carries boats between two different water levels — like a lift for boats!' } },
  { id: 3, icon: '🐦', name: { ar: 'الهدهد هدهد', en: 'Hudhud the Hoopoe' }, fact: { ar: 'الأقصر فيها معبد الكرنك، أكبر مكان عبادة قديم اتبنى في العالم كله.', en: 'Luxor has Karnak, the largest ancient place of worship ever built anywhere in the world.' } },
  { id: 4, icon: '🦋', name: { ar: 'الفراشة فرفوشة', en: 'Farfousha the Butterfly' }, fact: { ar: 'قنا مشهورة بصناعة الفخار، وبيتعمل من الطين اللي النيل بيجيبه.', en: 'Qena is famous for pottery, made from the clay the Nile brings.' } },
  { id: 5, icon: '🐝', name: { ar: 'النحلة زنّانة', en: 'Zannana the Bee' }, fact: { ar: 'حوالين نجع حمادي مزارع كبيرة لقصب السكر اللي بيتصنع منه السكر.', en: 'Around Nag Hammadi there are big fields of sugar cane, which is made into sugar.' } },
  { id: 6, icon: '🕊️', name: { ar: 'الحمامة سلام', en: 'Salam the Dove' }, fact: { ar: 'في محافظة سوهاج معبد أبيدوس القديم، مشهور برسومات ملوّنة على حيطانه من آلاف السنين.', en: 'Sohag Governorate has the ancient temple of Abydos, famous for colourful carvings on its walls from thousands of years ago.' } },
  { id: 7, icon: '🐢', name: { ar: 'السلحفاة صبورة', en: 'Saboura the Turtle' }, fact: { ar: 'أسيوط في نص صعيد مصر بالظبط، وعندها قناطر قديمة بتنظّم مية النيل.', en: 'Assiut sits right in the middle of Upper Egypt, and it has old barrages that organise the Nile water.' } },
  { id: 8, icon: '🐤', name: { ar: 'العصفورة زقزوقة', en: 'Zaqzouqa the Sparrow' }, fact: { ar: 'المنيا اسمها «عروس الصعيد»، وفيها مقابر بني حسن القديمة المحفورة في الجبل.', en: 'Minya is called the Bride of Upper Egypt, and it has the ancient Beni Hasan tombs carved into the mountain.' } },
  { id: 9, icon: '🐸', name: { ar: 'الضفدع نطّاط', en: 'Nattat the Frog' }, fact: { ar: 'قريب من بني سويف هرم ميدوم، واحد من أقدم الأهرامات اللي اتبنت في مصر.', en: 'Near Beni Suef stands the Meidum Pyramid, one of the oldest pyramids ever built in Egypt.' } },
  { id: 10, icon: '🐪', name: { ar: 'الجمل جمّال', en: 'Jammal the Camel' }, fact: { ar: 'في الجيزة الأهرامات التلاتة، وأبو الهول واقف يحرسها من آلاف السنين.', en: 'Giza has the three pyramids, and the Sphinx has stood guarding them for thousands of years.' } },
  { id: 11, icon: '🐱', name: { ar: 'القطّة نوسة', en: 'Nousa the Cat' }, fact: { ar: 'القاهرة أكبر مدينة على النيل، وبرج القاهرة شايف النيل كله من فوق.', en: 'Cairo is the biggest city on the Nile, and Cairo Tower can see the whole river from the top.' } },
  { id: 12, icon: '🐔', name: { ar: 'الفرخة كتكوتة', en: 'Katkouta the Hen' }, fact: { ar: 'بنها في قلب الدلتا، والأرض حواليها خضرا ومليانة زرع وبرتقال.', en: 'Benha is in the heart of the Delta, and the land around it is green and full of fields and oranges.' } },
  { id: 13, icon: '🐴', name: { ar: 'الحصان أصيل', en: 'Aseel the Horse' }, fact: { ar: 'طنطا مشهورة بمولد السيد البدوي، وناس كتير من كل مصر بتيجي تحتفل فيه.', en: 'Tanta is famous for the Moulid of Sayyid al-Badawi, and people from all over Egypt come to celebrate it.' } },
  { id: 14, icon: '🦢', name: { ar: 'البجعة وردة', en: 'Warda the Swan' }, fact: { ar: 'المنصورة اتبنت على ضفة النيل، واسمها «المنصورة» يعني المنتصرة.', en: 'Mansoura was built on the bank of the Nile, and its name means “the Victorious”.' } },
  { id: 15, icon: '🐠', name: { ar: 'السمكة بوري', en: 'Bouri the Mullet' }, fact: { ar: 'دمياط قريبة من البحر، وصيادينها بيجيبوا سمك طازة كل يوم الصبح.', en: 'Damietta is close to the sea, and its fishermen bring fresh fish every morning.' } },
  { id: 16, icon: '🦉', name: { ar: 'البومة حكيمة', en: 'Hakeema the Owl' }, fact: { ar: 'في رشيد اتلقى حجر رشيد المشهور، وهو اللي فكّ أسرار كتابة المصريين القدام.', en: 'The famous Rosetta Stone was found in Rosetta, and it unlocked the secrets of ancient Egyptian writing.' } },
];

/** Album entries for a save. Earned entries carry icon/name/fact; locked
 * entries are bare silhouettes — their name and fact are NOT returned at all,
 * so nothing hidden can leak onto the screen. Pure, so it is testable. */
export function crewAlbum(save) {
  const s = normalizeSave(save);
  return CREW_FRIENDS.map((f) => ((s.stars[f.id] ?? 0) > 0
    ? { id: f.id, unlocked: true, icon: f.icon, name: f.name, fact: f.fact }
    : { id: f.id, unlocked: false }));
}

/** Voice clip file stem (no extension) narrating a friend's album fact:
 * voice/<lang>/crew<id>_1.mp3 under squad_shooter's assets. Screen-only
 * until the clips land. Pure, so the future tap-to-listen wiring is testable. */
export function crewClipName(friend) { return `crew${friend.id}_1`; }

export const BOW_COST = [30, 70, 140];
export const RANK_COST = [20, 50, 100, 180];

/** Per-level SCENES (Director Protocol: every level a DIFFERENT, clear
 * background). Pure data + a pure lookup, so tests can pin that no two
 * levels of a game share a scene. `dress` names the code-drawn riverside /
 * bridge-side dressing set the renderer builds for that level; the palette
 * (sky/fog/water/ground/bank) shifts with the real geography of the reach
 * or bridge. Rendering only — roads, saves and difficulty are untouched. */
export const SQUAD_SCENES = [
  { dress: 'granite', sky: 0x8fd0ff, fog: 0xbfe4ff, water: 0x2a7ab8, ground: 0x9a8a6a, bank: 0x8a7a68 }, // 1 Aswan — pink granite rocks
  { dress: 'lock', sky: 0x94d4f8, fog: 0xc4e8ff, water: 0x2a86c0, ground: 0x5a9a4a, bank: 0x7a7a72 }, // 2 Esna — the lock
  { dress: 'temple', sky: 0xa8dcff, fog: 0xd0efff, water: 0x2a7ab8, ground: 0xc8b088, bank: 0xb89a68 }, // 3 Luxor — temple banks
  { dress: 'pottery', sky: 0x9fd8f4, fog: 0xc8ecff, water: 0x2f84bc, ground: 0xb08a5a, bank: 0x9a7a52 }, // 4 Qena — pottery kilns
  { dress: 'cane', sky: 0x8fd8ec, fog: 0xbef0e8, water: 0x2a8ab0, ground: 0x3f9a44, bank: 0x6a8a4a }, // 5 Nag Hammadi — sugar cane
  { dress: 'pillars', sky: 0xa4e0f8, fog: 0xccefff, water: 0x2a7fc4, ground: 0xd8c8a0, bank: 0xc0aa7c }, // 6 Sohag — Abydos columns
  { dress: 'barrage', sky: 0x90d0f0, fog: 0xbce6f8, water: 0x2a76b4, ground: 0x6aa050, bank: 0x7c8474 }, // 7 Assiut — the barrages
  { dress: 'cliff', sky: 0x9adcfc, fog: 0xc8efff, water: 0x2a82c2, ground: 0xc4a878, bank: 0xa8885c }, // 8 Minya — cliffs + Beni Hasan tombs
  { dress: 'steppyr', sky: 0xa8e2f8, fog: 0xd4f2ff, water: 0x2a86ba, ground: 0xd0b47e, bank: 0xb89a62 }, // 9 Beni Suef — Meidum pyramid
  { dress: 'pyramids', sky: 0xb0e4fc, fog: 0xd8f4ff, water: 0x2a8ac0, ground: 0xd8bc84, bank: 0xc0a06a }, // 10 Giza — the three pyramids
  { dress: 'skyline', sky: 0x9fd2f2, fog: 0xc4e2f2, water: 0x2a74ae, ground: 0x8a9a7a, bank: 0x8a8a86 }, // 11 Cairo — skyline + Cairo Tower
  { dress: 'delta', sky: 0x94dcf0, fog: 0xc0eeda, water: 0x2a8aa8, ground: 0x2f9a3e, bank: 0x5da24e }, // 12 Benha — Delta greenery + oranges
  { dress: 'festival', sky: 0xa2def4, fog: 0xc8eef8, water: 0x2a84b4, ground: 0x4aa244, bank: 0x74a45a }, // 13 Tanta — moulid tents + banners
  { dress: 'domes', sky: 0x98d8f6, fog: 0xc2eaf6, water: 0x2a80ba, ground: 0x7aa268, bank: 0x93a184 }, // 14 Mansoura — colourful houses + domes
  { dress: 'boats', sky: 0x92d8f2, fog: 0xbcecf4, water: 0x1f74b4, ground: 0x5a9a5e, bank: 0x8a9a7c }, // 15 Damietta — fishing boats
  { dress: 'lighthouse', sky: 0x8ad2f4, fog: 0xb4e6f2, water: 0x1a6ab0, ground: 0x6aa268, bank: 0x9aa27e }, // 16 Rosetta — the sea mouth + lighthouse
];
export const ARCHER_SCENES = [
  { dress: 'lions', sky: 0xffd8a0, fog: 0xf2c894, water: 0x2a6a9a, ground: 0x9a8a72, bank: 0x5a5448 }, // 1 Qasr El Nil — lamps + lion statues
  { dress: 'city', sky: 0xffdcac, fog: 0xf4cf9c, water: 0x2a6ea2, ground: 0x8f8674, bank: 0x64605a }, // 2 El Galaa — modern city banks
  { dress: 'sea', sky: 0xffe0b0, fog: 0xf6d8a4, water: 0x1a6aa8, ground: 0xa89878, bank: 0x7a7466 }, // 3 Stanley — Alexandria sea corniche
  { dress: 'palms', sky: 0xffd49c, fog: 0xf0c48c, water: 0x2a74a6, ground: 0x6a9a52, bank: 0x5f5a4c }, // 4 Minya — palm banks
  { dress: 'pillars', sky: 0xffdcae, fog: 0xf4d0a0, water: 0x2a70a4, ground: 0xc8b088, bank: 0xb89a68 }, // 5 Sohag — white temple pylons
  { dress: 'temple', sky: 0xffd094, fog: 0xeec088, water: 0x2a6c9e, ground: 0xd0b184, bank: 0xa8885c }, // 6 Luxor — temple columns + obelisk
  { dress: 'granite', sky: 0xffce90, fog: 0xeabd84, water: 0x2a68a0, ground: 0x9a8a6a, bank: 0x8a7a68 }, // 7 Aswan — granite rocks
  { dress: 'dam', sky: 0xffd6a2, fog: 0xf2cc96, water: 0x1f62a4, ground: 0x8a8a84, bank: 0x6e6e68 }, // 8 Aswan Dam — the great concrete wall
  { dress: 'truss', sky: 0xf8cf9a, fog: 0xecc48e, water: 0x2a6a9c, ground: 0x7d7466, bank: 0x4c4c50 }, // 9 Imbaba — railway steel truss
  { dress: 'highway', sky: 0xffdaa6, fog: 0xf4ce98, water: 0x2a6e9e, ground: 0x8a8474, bank: 0x5c5c58 }, // 10 6th of October — elevated highway over the city
  { dress: 'cablestay', sky: 0xffe2b4, fog: 0xf8d8a8, water: 0x2270aa, ground: 0x94a086, bank: 0x686864 }, // 11 Tahya Misr — cable-stayed pylons
  { dress: 'pyramids', sky: 0xffc8a0, fog: 0xf0bc90, water: 0x2468a0, ground: 0xc4a86c, bank: 0x6a5a4a }, // 12 Giza corniche — the pyramids at golden hour (2026-12-18)
];

/** The scene for a level (clamped). Every level of a game has its own. */
export function levelScene(theme, level) {
  const table = theme === 'archers' ? ARCHER_SCENES : SQUAD_SCENES;
  return table[Math.max(0, Math.min(table.length - 1, level | 0))];
}

/** HUD wind hint for the archers: which way the wind will bend the arrows
 * ON SCREEN, and how hard. Arrows live at world x but render at −x (the
 * camera mirrors the lane), and the wind adds +wind to a bullet's world x —
 * so a positive wind drifts arrows toward screen-right. Pure, so the
 * mapping is testable; the HUD shows 💨 + this string (archers only).
 * Returns '·' for a calm bridge. */
export function windHint(wind) {
  if (!wind || Math.abs(wind) <= 0.2) return '·';
  return (wind > 0 ? '➡' : '⬅').repeat(Math.abs(wind) >= 1 ? 2 : 1);
}

/** The Nile current for a rescue reach: strength and rhythm vary by reach
 * (calm at the Delta mouth, lively between the Aswan rocks), always gentle.
 * Pure, so the variation is testable; the renderer/sim share the numbers. */
export function currentFor(level) {
  const amps = [1.05, 0.7, 0.8, 0.6, 0.75, 0.9, 0.65, 0.85, 0.6, 0.8, 0.95, 0.55, 0.7, 0.6, 0.75, 0.5];
  const freqs = [0.055, 0.04, 0.045, 0.038, 0.042, 0.05, 0.04, 0.048, 0.036, 0.044, 0.052, 0.034, 0.04, 0.037, 0.043, 0.032];
  const i = Math.max(0, Math.min(15, level | 0));
  return { amp: amps[i], freq: freqs[i] };
}

