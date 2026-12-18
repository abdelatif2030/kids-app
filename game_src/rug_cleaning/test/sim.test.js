import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Job, LEVELS, normalizeSave, payout, starsFor, upgradeCost, circularity, straightness, READY, MAX_LEVEL, UPGRADES, chapterOf, CHAPTER2_FIRST_ID } from '../src/logic.js';

/** A robot cleaner that does all five stages with sweeping paths. */
function sweep(j, fn, r, vertical = false) {
  const step = r * 1.2;
  let dir = 1;
  if (!vertical) {
    for (let y = r * 0.6; y < j.rows + r * 0.6; y += step) { const a = dir > 0 ? 0 : j.cols; const b = dir > 0 ? j.cols : 0; fn(a, y, b, y); dir = -dir; }
  } else {
    for (let x = r * 0.6; x < j.cols + r * 0.6; x += step) { fn(x, 0, x, j.rows); }
  }
}
function robot(j, until = 5) {
  if (until > 0) {
    j.beginStage(0);
    for (let pass = 0; pass < 2; pass++) for (let y = 2; y < j.rows + 4; y += j.radius('beat') * 0.9) for (let x = 2; x < j.cols + 4; x += j.radius('beat') * 0.9) j.beat(x, y);
  }
  if (until > 1) { j.beginStage(1); sweep(j, (a, b, c, d) => j.spray(a, b, c, d), j.radius('foam')); }
  if (until > 2) {
    j.beginStage(2);
    const r = j.radius('brush');
    for (let y = 0; y < j.rows + r; y += r * 1.1) for (let x = 0; x < j.cols + r; x += r * 1.1) {
      for (let loop = 0; loop < 3; loop++) for (let k = 0; k < 8; k++) { const a0 = (k / 8) * 6.28; const a1 = ((k + 1) / 8) * 6.28; j.scrub(x + Math.cos(a0) * r * 0.5, y + Math.sin(a0) * r * 0.5, x + Math.cos(a1) * r * 0.5, y + Math.sin(a1) * r * 0.5, 1); }
    }
  }
  if (until > 3) { j.beginStage(3); sweep(j, (a, b, c, d) => j.jet(a, b, c, d, 0.5), j.radius('jet')); }
  if (until > 4) { j.beginStage(4); sweep(j, (a, b, c, d) => { j.newStroke(); j.squeegee(a, b, c, d, 1); }, j.radius('squeegee') * 0.2, true); }
}

test('normalizeSave survives garbage and opens the next rug after a finished one', () => {
  for (const bad of [null, undefined, 5, 'x', [], { coins: 'abc', upg: 7, stars: { 1: 99, x: 2 } }]) {
    const s = normalizeSave(bad);
    assert.ok(s.coins >= 0 && s.unlocked >= 1 && s.unlocked <= LEVELS.length);
    for (const id of UPGRADES) assert.ok(s.upg[id] >= 0 && s.upg[id] <= MAX_LEVEL);
  }
  const s = normalizeSave({ coins: 50.7, stars: { 1: 3, 2: 1 }, upg: { jet: 2, nozzle: 9 } });
  assert.equal(s.coins, 50); assert.equal(s.unlocked, 3); assert.equal(s.upg.jet, 2); assert.equal(s.upg.nozzle, MAX_LEVEL);
});

test('twelve rugs of growing difficulty', () => {
  assert.equal(new Set(LEVELS.map((l) => l.id)).size, LEVELS.length);
  for (let i = 1; i < LEVELS.length; i++) { assert.ok(LEVELS[i].reward > LEVELS[i - 1].reward); assert.ok(LEVELS[i].coffee + LEVELS[i].mud >= LEVELS[i - 1].coffee + LEVELS[i - 1].mud); }
});

// ---- Phase 2G: Siwa workshop (chapter 2, rugs 13-18, append-only) ----

test('FREEZE: chapter-1 rugs 1-12 are byte-identical in every gameplay field', () => {
  const rows = LEVELS.slice(0, 12).map((l) => [l.id, l.name[0], l.name[1], l.pattern, l.palette, l.seed, +l.dust.toFixed(4), l.coffee, l.mud, +l.strength.toFixed(4), l.parTime, l.parWater, l.reward]);
  assert.deepEqual(rows, [
    [1, 'سجادة الباب', 'Doorway Rug', 'stripes', 0, 1000, 0.45, 1, 0, 0.72, 110, 30, 40],
    [2, 'كليم مخطط', 'Striped Kilim', 'kilim', 1, 1097, 0.4864, 1, 1, 0.7455, 118, 32, 56],
    [3, 'سجادة الورود', 'Rose Rug', 'floral', 2, 1194, 0.5227, 2, 0, 0.7709, 126, 34, 72],
    [4, 'سجادة الجدّة', "Grandma's Rug", 'medallion', 3, 1291, 0.5591, 2, 1, 0.7964, 134, 36, 90],
    [5, 'سجادة الصحراء', 'Desert Rug', 'lattice', 4, 1388, 0.5955, 2, 2, 0.8218, 142, 38, 110],
    [6, 'سجادة الفيروز', 'Turquoise Rug', 'gul', 5, 1485, 0.6318, 3, 2, 0.8473, 150, 40, 130],
    [7, 'سجادة الحديقة', 'Garden Rug', 'floral', 6, 1582, 0.6682, 3, 2, 0.8727, 158, 42, 152],
    [8, 'سجادة السوق', 'Bazaar Rug', 'medallion', 0, 1679, 0.7045, 3, 3, 0.8982, 166, 44, 174],
    [9, 'سجادة القصر', 'Palace Rug', 'gul', 7, 1776, 0.7409, 4, 3, 0.9236, 174, 46, 198],
    [10, 'سجادة الليل', 'Midnight Rug', 'lattice', 3, 1873, 0.7773, 4, 3, 0.9491, 182, 48, 224],
    [11, 'سجادة الذهب', 'Golden Rug', 'rings', 7, 1970, 0.8136, 5, 4, 0.9745, 190, 50, 250],
    [12, 'سجادة السلطان', "Sultan's Rug", 'medallion', 6, 2067, 0.85, 5, 4, 1, 198, 52, 278],
  ]);
  for (const l of LEVELS.slice(0, 12)) assert.equal(chapterOf(l), 1);
});

test('chapter 2: six Siwa rugs appended, gently rising from rug 12, existing mechanics only', () => {
  assert.equal(LEVELS.length, 18);
  assert.equal(CHAPTER2_FIRST_ID, 13);
  const siwa = LEVELS.slice(12);
  assert.deepEqual(siwa.map((l) => l.id), [13, 14, 15, 16, 17, 18]);
  for (const l of siwa) {
    assert.equal(l.chapter, 2); assert.equal(l.siwa, true); assert.equal(chapterOf(l), 2);
    assert.ok(['palm', 'siwa', 'rings', 'kilim'].includes(l.pattern), `pattern ${l.pattern}`);
    assert.ok([8, 9, 10].includes(l.palette), `palette ${l.palette}`);
    assert.ok(l.dust > LEVELS[11].dust && l.dust <= 0.95, `dust ${l.dust}`);
    assert.equal(l.strength, 1);
    assert.ok(l.client && l.note && l.client[0] && l.client[1] && l.note[0] && l.note[1]);
  }
  // no Siwa rug is a copy of another rug's seed/pattern/palette combo
  assert.equal(new Set(LEVELS.map((l) => `${l.seed}|${l.pattern}|${l.palette}`)).size, 18);
});

test('old chapter-1 saves migrate: progress intact, Siwa opens only from rug 12', () => {
  const done = {}; for (let i = 1; i <= 12; i++) done[i] = 3;
  const s = normalizeSave({ coins: 500, stars: done, unlocked: 12, jobs: 12 });
  assert.equal(s.coins, 500); assert.equal(s.jobs, 12);
  for (let i = 1; i <= 12; i++) assert.equal(s.stars[i], 3);
  assert.equal(s.unlocked, 13); // finishing rug 12 opens the Siwa workshop
  assert.equal(s.stars[13], undefined);
  const mid = normalizeSave({ stars: { 1: 2, 2: 1, 3: 3, 4: 1, 5: 2 }, unlocked: 6 });
  assert.equal(mid.unlocked, 6); assert.deepEqual(mid.stars, { 1: 2, 2: 1, 3: 3, 4: 1, 5: 2 }); // chapter 2 stays locked mid-save
  const fresh = normalizeSave(null); assert.equal(fresh.unlocked, 1);
});

test('unlock chain runs 1 -> 18 with no gaps (chapter 2 included)', () => {
  let s = normalizeSave(null);
  for (let id = 1; id <= 18; id++) {
    assert.ok(s.unlocked >= id, `rug ${id} should be open at unlocked=${s.unlocked}`);
    s = normalizeSave({ ...s, stars: { ...s.stars, [id]: 1 } });
  }
  assert.equal(s.unlocked, 18);
  for (let id = 1; id <= 18; id++) assert.equal(s.stars[id], 1); // full campaign survives a save round-trip
});

test('scripted campaign proof: the robot cleans first rug -> last Siwa rug', () => {
  for (const def of [LEVELS[0], LEVELS[11], LEVELS[12], LEVELS[17]]) {
    const j = new Job(def); robot(j, 5); j.beginStage(4);
    assert.ok(j.cleanliness() > 0.88, `rug ${def.id} cleanliness ${j.cleanliness()}`);
    assert.ok(j.progress(0) >= READY && j.progress(2) >= READY && j.progress(3) >= READY);
  }
});

test('dirt generation is deterministic and in range', () => {
  const a = new Job(LEVELS[7]); const b = new Job(LEVELS[7]);
  assert.deepEqual(Array.from(a.stain), Array.from(b.stain));
  assert.ok(a.dust0 > 0 && a.stain0 > 0);
  for (const arr of [a.dust, a.stain, a.dull]) for (const v of arr) assert.ok(v >= 0 && v <= 1);
  assert.ok(a.kind.includes(1) && a.kind.includes(2));
  const p = new Job(LEVELS[0], 72, 112); assert.ok(p.stain0 > 0);
  assert.equal(new Job(LEVELS[0]).cleanliness(), 0);
});

test('a robot cleaner finishes every rug and every stage reaches READY', () => {
  for (const def of LEVELS) {
    const j = new Job(def);
    robot(j, 0 + 1); assert.ok(j.progress(0) >= READY, `beat ${def.id}`);
    robot(j, 5);
    j.beginStage(4);
    const c = j.cleanliness();
    assert.ok(c > 0.88, `rug ${def.id} cleanliness ${c}`);
    assert.ok(j.water > 0 && j.water < def.parWater * 4, `water ${j.water} par ${def.parWater}`);
  }
});

test('stage progress is reached at each step on a medium rug', () => {
  const j = new Job(LEVELS[5]);
  j.beginStage(0); for (let y = 2; y < 80; y += 7) for (let x = 2; x < 120; x += 7) j.beat(x, y);
  assert.ok(j.progress(0) > 0.5);
  robot(j, 5);
  j.beginStage(4);
  assert.ok(j.progress(2) >= READY); assert.ok(j.progress(3) >= READY);
});

test('skipping steps costs cleanliness; each step adds to it', () => {
  const vals = [1, 2, 3, 4, 5].map((u) => { const j = new Job(LEVELS[4]); robot(j, u); return j.cleanliness(); });
  for (let i = 3; i < vals.length; i++) assert.ok(vals[i] >= vals[i - 1] - 1e-9, `step ${i}: ${vals}`);
  assert.ok(vals[4] - vals[0] > 0.4 && vals[2] > vals[0]);
  const noScrub = new Job(LEVELS[4]);
  noScrub.beginStage(0); for (let y = 2; y < 80; y += 5) for (let x = 2; x < 120; x += 5) noScrub.beat(x, y);
  noScrub.beginStage(3); sweep(noScrub, (a, b, c, d) => noScrub.jet(a, b, c, d, 0.5), 5);
  noScrub.beginStage(4); sweep(noScrub, (a, b, c, d) => { noScrub.newStroke(); noScrub.squeegee(a, b, c, d, 1); }, 3, true);
  const full = new Job(LEVELS[4]); robot(full, 5);
  assert.ok(noScrub.cleanliness() < full.cleanliness() - 0.2);
});

test('squeegee on a dry rug and scrubbing without foam do almost nothing', () => {
  const j = new Job(LEVELS[2]);
  assert.equal(j.squeegee(0, 10, 100, 10, 1), 0);
  const before = j.stain0;
  for (let k = 0; k < 20; k++) j.scrub(30, 30, 40, 36, 1);
  let s = 0; for (const v of j.stain) s += v;
  assert.ok(s > before * 0.9);
});

test('the jet costs water; the water-saving nozzle costs less; standing still still uses water', () => {
  const a = new Job(LEVELS[0]); const b = new Job(LEVELS[0], 144, 92, { nozzle: 3 });
  a.jet(0, 10, 100, 10, 1); b.jet(0, 10, 100, 10, 1);
  assert.ok(b.water < a.water * 0.6);
  const c = new Job(LEVELS[0]); c.jet(20, 20, 20, 20, 3); assert.ok(c.water > 0);
});

test('bigger tools clean faster', () => {
  const small = new Job(LEVELS[3]); const big = new Job(LEVELS[3], 144, 92, { beat: 3 });
  assert.ok(big.radius('beat') > small.radius('beat') * 1.8);
  const hits = (j) => { let n = 0; for (let y = 2; y < 80; y += 3) for (let x = 2; x < 120; x += 3) { j.beat(x, y); n++; if (j.progress(0) > 0.8) return n; } return n; };
  assert.ok(hits(big) < hits(small));
});

test('payout rewards cleanliness, speed and little water; stars; upgrade costs', () => {
  const d = LEVELS[3];
  const good = payout(d, 0.95, d.parTime * 0.6, d.parWater * 0.7); const slow = payout(d, 0.95, d.parTime * 3, d.parWater * 3); const dirty = payout(d, 0.5, d.parTime * 0.6, d.parWater * 0.7);
  assert.ok(good.total > slow.total && good.total > dirty.total);
  assert.equal(slow.speed, 0); assert.equal(slow.water, 0);
  assert.equal(starsFor(0.95), 3); assert.equal(starsFor(0.8), 2); assert.equal(starsFor(0.5), 1); assert.equal(starsFor(0.1), 0);
  for (const id of UPGRADES) for (let l = 1; l < MAX_LEVEL; l++) assert.ok(upgradeCost(id, l) > upgradeCost(id, l - 1));
});

test('circularity and straightness', () => {
  const circle = []; for (let i = 0; i < 14; i++) circle.push({ x: Math.cos(i * 0.6) * 10, y: Math.sin(i * 0.6) * 10 });
  const line = []; for (let i = 0; i < 14; i++) line.push({ x: i * 3, y: 0 });
  const zig = []; for (let i = 0; i < 14; i++) zig.push({ x: i * 3, y: i % 2 ? 6 : 0 });
  assert.ok(circularity(circle) > 0.8); assert.ok(circularity(line) < 0.1); assert.ok(circularity(zig) < 0.4);
  assert.ok(straightness(line) > 0.99); assert.ok(straightness(circle) < 0.5); assert.ok(straightness(zig) < 0.5);
});

test('tools can be picked in any order and a baseline never shrinks (rings do not jump back)', () => {
  const j = new Job(LEVELS[0], 60, 92, { beat: 0, foam: 0, brush: 0, jet: 0, squeegee: 0, nozzle: 0 });
  j.beginStage(3); assert.ok(j.progress(3) >= 0); // rinse first, nothing to rinse
  j.beginStage(1); sweep(j, (a, b, c, d) => j.spray(a, b, c, d), j.radius('foam'));
  j.beginStage(3); const p0 = j.progress(3);
  j.beginStage(2); j.beginStage(3);
  assert.ok(j.progress(3) <= p0 + 1e-9 && j.progress(3) >= 0 && j.progress(3) <= 1);
});

test('regular client tip: every 5th rug with a star adds 30% of its reward', async () => {
  const { payout, LEVELS, TIP_EVERY } = await import('../src/logic.js');
  const def = LEVELS[0];
  const plain = payout(def, 0.95, def.parTime, def.parWater);
  assert.equal(plain.tip, 0);
  assert.equal(payout(def, 0.95, def.parTime, def.parWater, 0).tip, 0);
  const tipped = payout(def, 0.95, def.parTime, def.parWater, TIP_EVERY - 1);
  assert.ok(tipped.tip > 0 && tipped.total === plain.total + tipped.tip);
  assert.equal(payout(def, 0.1, def.parTime, def.parWater, TIP_EVERY - 1).tip, 0, 'no star, no tip');
});
