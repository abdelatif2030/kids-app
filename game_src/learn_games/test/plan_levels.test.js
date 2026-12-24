import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LevelPlay } from '../src/letters/levels.js';
import { TENS_ITEMS } from '../src/letters/tens_level.js';
import { TIMES_ITEMS, CHANGE_ITEMS } from '../src/letters/sums_level.js';
import { FreshMemory } from '../src/letters/fresh.js';
import { ROUNDS } from '../src/letters/sim.js';

function play(level, age, seed) {
  const mem = new FreshMemory(null, 2900);
  mem.begin(level);
  return new LevelPlay(level, age, seed, mem, 'home').rounds;
}

test('read the sentence: nothing is said before the answer and one picture is right', () => {
  for (let g = 0; g < 30; g++) {
    const rounds = play('t_sentence', 6 + (g % 3), g * 7 + 1);
    assert.equal(rounds.length, ROUNDS);
    for (const r of rounds) {
      assert.equal(r.mute, true);
      assert.equal(r.reward, r.prompt);
      assert.equal(r.options.filter((o) => o.id === r.answer).length, 1);
      assert.equal(new Set(r.options.map((o) => o.id)).size, r.options.length);
    }
  }
});

test('tens and units: the written parts add up to the number that is right', () => {
  const digits = (s) => s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  assert.ok(TENS_ITEMS.length >= 100);
  const round = TENS_ITEMS.find((x) => x.key === 'tens:34:0').make({ r: () => 0.4, nOpt: 4, pickLow: (l, n) => l.slice(0, n) });
  assert.equal(digits(round.prompt), '3 عشرات و4 آحاد');
  assert.equal(round.answer, 'n34');
  assert.ok(round.options.some((o) => o.id === 'n43'));
  for (const r of play('t_tens', 8, 5)) assert.equal(r.options.filter((o) => o.id === r.answer).length, 1);
});

test('times table and change: the number that is right is the real result, once', () => {
  const ctx = { r: () => 0.3, nOpt: 4, pickLow: (l, n) => l.slice(0, n) };
  for (const it of [...TIMES_ITEMS, ...CHANGE_ITEMS]) {
    const round = it.make(ctx);
    const [x, y] = it.key.split(':')[1].split(/[x-]/).map(Number);
    assert.equal(round.answer, `n${it.key.startsWith('times') ? x * y : x - y}`, it.key);
    assert.equal(round.options.length, 4, it.key);
    assert.equal(new Set(round.options.map((o) => o.id)).size, 4, it.key);
    assert.equal(round.options.filter((o) => o.id === round.answer).length, 1, it.key);
  }
});
