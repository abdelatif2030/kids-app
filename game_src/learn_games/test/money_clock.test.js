import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLOCK_ITEMS, HALF_ITEMS, QUARTER_ITEMS, halfQ } from '../src/letters/clock_level.js';
import { MONEY_ITEMS } from '../src/letters/money_level.js';
import { CONCEPT_IDS } from '../src/kit/concepts3d.js';
import { rng } from '../src/maze/sim.js';

const ctx = (seed, nOpt) => ({ r: rng(seed), nOpt, pickLow: (list, n) => list.slice(0, n) });

test('clock, money and double questions have exactly one right choice and every picture can be drawn', () => {
  for (const item of [...CLOCK_ITEMS, ...HALF_ITEMS, ...QUARTER_ITEMS, ...MONEY_ITEMS]) {
    for (const nOpt of [2, 3, 4]) {
      const round = item.make(ctx(nOpt * 31 + item.tier, nOpt));
      const ids = round.options.map((o) => o.id);
      assert.equal(ids.length, nOpt, item.key);
      assert.equal(new Set(ids).size, nOpt, item.key);
      assert.equal(ids.filter((id) => id === round.answer).length, 1, item.key);
      for (const o of round.options) if (o.kind === 'thing') assert.ok(CONCEPT_IDS.includes(o.thing), o.thing);
    }
  }
});

test('half past offers the same hour on the hour, and double of seven is fourteen', () => {
  assert.equal(halfQ(3), 'الساعة تلاتة ونص');
  const half = HALF_ITEMS[2].make(ctx(1, 3));
  assert.equal(half.answer, 'clk_3_30');
  assert.ok(half.options.some((o) => o.thing === 'clk_3'));
  assert.equal(MONEY_ITEMS.find((x) => x.key === 'double:7').make(ctx(2, 3)).answer, 'n14');
});

test('quarter to three is shown after two o\'clock', () => {
  const it = QUARTER_ITEMS.find((x) => x.key === 'clock:3:45');
  assert.equal(it.say[0], 'الساعة تلاتة إلا ربع');
  assert.equal(it.make(ctx(1, 3)).answer, 'clk_2_45');
  assert.equal(QUARTER_ITEMS.find((x) => x.key === 'clock:1:45').make(ctx(1, 3)).answer, 'clk_12_45');
});
