import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LevelPlay, TOPIC_LEVELS } from '../src/letters/levels.js';
import { FreshMemory } from '../src/letters/fresh.js';
import { ROUNDS } from '../src/letters/sim.js';

test('touch and hear: every picture is right and says its own word, for the youngest too', () => {
  assert.ok(TOPIC_LEVELS.some((l) => l.id === 't_touch'));
  for (const age of [1, 2, 3, 6]) {
    const mem = new FreshMemory(null, 2900);
    mem.begin('t_touch');
    const p = new LevelPlay('t_touch', age, age * 13 + 1, mem, 'meadow');
    assert.equal(p.rounds.length, ROUNDS);
    let i = 0;
    while (!p.finished) {
      const round = p.cur;
      assert.equal(round.options.length, 2);
      const pick = round.options[i++ % 2].id;
      const ev = p.tap(pick);
      assert.equal(ev.ok, true);
      assert.equal(ev.round.reward, round.words[pick]);
    }
  }
});

test('a tap on something that is not on screen does nothing', () => {
  const mem = new FreshMemory(null, 2900);
  mem.begin('t_touch');
  const p = new LevelPlay('t_touch', 2, 5, mem, 'meadow');
  assert.equal(p.tap('nothing'), null);
  assert.equal(p.round, 0);
});
