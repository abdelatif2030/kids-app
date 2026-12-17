import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeRounds, PatternPlay, ROUNDS, BEADS } from '../src/pattern/sim.js';

test('each pattern repeats, the missing bead continues it, and the options hold it once', () => {
  for (const age of [1, 2, 3, 4, 5, 6, 7, 8]) {
    for (let seed = 1; seed < 80; seed++) {
      for (const r of makeRounds(age, seed)) {
        const unit = r.unit.split('').map(Number);
        const kinds = {};
        const full = [...r.shown, r.answer];
        full.forEach((id, k) => {
          const u = unit[k % unit.length];
          kinds[u] = kinds[u] ?? id;
          assert.equal(kinds[u], id, 'the pattern repeats exactly');
        });
        assert.equal(r.options.length, 3);
        assert.equal(r.options.filter((o) => o === r.answer).length, 1);
        assert.equal(new Set(r.options).size, 3);
        assert.ok(r.options.every((o) => BEADS.some((b) => b.id === o)));
      }
    }
  }
});

test('the pattern gets harder with age: AB, then AAB or ABB, then ABC, then four-bead units', () => {
  for (let seed = 1; seed < 60; seed++) {
    for (const r of makeRounds(3, seed)) assert.equal(r.unit, '01');
    for (const r of makeRounds(4, seed)) assert.ok(['01', '001'].includes(r.unit));
    for (const r of makeRounds(5, seed)) assert.ok(['001', '011', '01'].includes(r.unit));
    for (const r of makeRounds(6, seed)) assert.ok(['012', '0011', '001', '011'].includes(r.unit));
    for (const r of makeRounds(8, seed)) assert.ok(['0123', '0121', '0012', '0102'].includes(r.unit));
  }
  const seen = new Set();
  for (let seed = 1; seed < 60; seed++) for (const r of makeRounds(8, seed)) seen.add(r.unit);
  assert.equal(seen.size, 4, 'all four units of age 8 turn up');
});

test('the long units are never more than 8 beads shown (the voice names every bead)', () => {
  for (let seed = 1; seed < 60; seed++) for (const age of [5, 6, 7, 8]) for (const r of makeRounds(age, seed)) assert.ok(r.shown.length <= 8);
});

test('five rounds; a wrong bead is a miss, two misses hint the right one, first try reported', () => {
  const p = new PatternPlay(6, 4);
  assert.equal(p.rounds.length, ROUNDS);
  const wrong = p.current.options.find((o) => o !== p.current.answer);
  assert.equal(p.tap(wrong).firstMiss, true);
  assert.equal(p.hint, null);
  p.tap(wrong);
  assert.equal(p.hint, p.current.answer);
  assert.equal(p.tap(p.current.answer).first, false);
  let n = 1;
  while (!p.finished) { assert.equal(p.tap(p.current.answer).first, true); n++; }
  assert.equal(n, ROUNDS);
});
