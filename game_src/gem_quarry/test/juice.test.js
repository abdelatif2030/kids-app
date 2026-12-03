// G5 free-dev regression: the ALIVE pass (monument, crate flights, dust, birds, pile pop)
// lives entirely in main.js presentation. The sim is untouched — the campaign robot,
// the level freeze and the star rules in sim.test.js must stay exactly as certified.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const sim = fs.readFileSync(new URL('../src/sim.js', import.meta.url), 'utf8');

test('G5: the depot monument rises with shipped crates and is crowned at the goal', () => {
  assert.ok(main.includes('_monument(g)'), 'monument is drawn');
  assert.ok(main.includes('q.shipped / Math.max(1, q.goal)'), 'monument progress reads shipped/goal only');
  assert.ok(main.includes('Math.floor(frac * 8'), 'one block per eighth of the goal');
  assert.ok(main.includes("chapterOf(q.cfg) === 'tura'"), 'Tura monument uses pale limestone');
});

test('G5: crates visibly fly from the pile to the truck on tap and on auto-load', () => {
  assert.ok(main.includes("kind: 'cratefly'"), 'crate-flight fx exist');
  assert.ok(main.includes('this._crateFly(i * 0.07)'), 'tap spawns staggered flights');
  assert.ok(main.includes("case 'load':"), 'auto-loader loads spawn flights too');
});

test('G5: digging kicks up dust, deliveries burst coins, the pile pops, birds circle', () => {
  assert.ok(main.includes("kind: 'dust'"), 'dust puffs exist');
  assert.ok(main.includes('this.pilePop = 1'), 'pile pop is set when the sim pile grows');
  assert.ok(main.includes('_birds(g)'), 'birds are drawn');
});

test('G5: juice stays out of the sim (no sim state, no rng in rules)', () => {
  for (const bad of ['cratefly', 'pilePop', '_monument', '_birds', 'dust']) assert.ok(!sim.includes(bad), `sim.js must not contain ${bad}`);
});
