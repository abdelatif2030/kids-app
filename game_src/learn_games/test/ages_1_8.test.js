import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_LEVELS, LevelPlay } from '../src/letters/levels.js';
import { ROUNDS } from '../src/letters/sim.js';

// The app now serves ages 1-8 (owner 2026-11-28). Every level of the letters/words/maths world must make valid rounds at EVERY age, never crash.
test('every level makes valid rounds for every age 1-8 (five rounds, one right option, no duplicate options)', () => {
  assert.ok(ALL_LEVELS.length >= 12);
  for (const lv of ALL_LEVELS) for (let age = 1; age <= 8; age++) for (let s = 1; s < 12; s++) {
    const p = new LevelPlay(lv.id, age, s);
    assert.equal(p.rounds.length, ROUNDS, `${lv.id} age ${age}`);
    for (const r of p.rounds) {
      assert.ok(r.prompt, `${lv.id} age ${age}`);
      assert.ok(r.options.length >= 2, `${lv.id} age ${age} options`);
      assert.equal(new Set(r.options.map((o) => o.id)).size, r.options.length, `${lv.id} age ${age} seed ${s} duplicate options`);
      assert.equal(r.options.filter((o) => o.id === r.answer).length, 1, `${lv.id} age ${age} seed ${s} answer`);
    }
  }
});

test('the youngest (1-3) are helped after one wrong tap, older children after two', () => {
  for (const [age, need] of [[2, 1], [3, 1], [5, 2], [8, 2]]) {
    const p = new LevelPlay('words', age, 3);
    const wrong = p.cur.options.find((o) => o.id !== p.cur.answer).id;
    p.tap(wrong);
    if (need === 1) assert.equal(p.hint, p.cur.answer, `age ${age}`); else assert.equal(p.hint, null, `age ${age}`);
    p.tap(wrong);
    assert.equal(p.hint, p.cur.answer, `age ${age} after two`);
  }
});
