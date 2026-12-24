import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextOffset, levelAge, noteAnswer, bringDue, DUE_MAX, EASIEST, HARDEST } from '../src/kit/learner.js';
import { AnimalsPlay, poolFor } from '../src/animals/sim.js';
import { ShapesPlay, reviewTargets, colorsFor, BOARDS } from '../src/shapes/sim.js';
import { CountPlay, reviewRounds, maxFor, maxCountFor, maxSumFor, ROUNDS } from '../src/counting/sim.js';
import { SortPlay, WORDS } from '../src/sort/sim.js';

test('difficulty follows the child: up after a good set, down after a hard one, back to the age otherwise, never far', () => {
  assert.equal(nextOffset(0, 8, 8), 1);
  assert.equal(nextOffset(HARDEST, 8, 8), HARDEST);
  assert.equal(nextOffset(0, 3, 8), -1);
  assert.equal(nextOffset(EASIEST, 0, 8), EASIEST);
  assert.equal(nextOffset(-2, 6, 8), -1);
  assert.equal(nextOffset(1, 6, 8), 0);
  assert.equal(nextOffset(1, 0, 2), 1, 'two answers say nothing');
  assert.equal(nextOffset(undefined, 8, 8), 1);
  assert.equal(levelAge(1, -2), 1);
  assert.equal(levelAge(8, 1), 8);
  assert.equal(levelAge(5, -2), 3);
  assert.equal(levelAge(undefined, undefined), 5);
});

test('a missed thing is remembered until it is answered at the first try, and the list stays small', () => {
  let due = noteAnswer(undefined, 'cat', false);
  due = noteAnswer(due, 'cat', false);
  assert.deepEqual(due, ['cat']);
  due = noteAnswer(due, 'dog', false);
  assert.deepEqual(noteAnswer(due, 'cat', true), ['dog']);
  assert.deepEqual(noteAnswer(due, null, false), due);
  for (let i = 0; i < 30; i++) due = noteAnswer(due, `x${i}`, false);
  assert.equal(due.length, DUE_MAX);
  assert.equal(due[due.length - 1], 'x29');
});

test('bringDue puts at most two missed things into later rounds without changing the length or making twins', () => {
  const t = ['a', 'b', 'c', 'd', 'e', 'f'];
  const out = bringDue(t, ['x', 'y', 'z', 'nope'], ['x', 'y', 'z', 'a']);
  assert.equal(out.length, t.length);
  assert.equal(out[0], 'a');
  assert.deepEqual(out.filter((v) => ['x', 'y', 'z'].includes(v)), ['x', 'y']);
  for (let i = 1; i < out.length; i++) assert.notEqual(out[i], out[i - 1]);
  assert.deepEqual(bringDue(t, [], ['x']), t);
  assert.deepEqual(bringDue(t, ['c'], ['c']), t, 'already in this set');
});

test('feed the animal: a missed animal of this age comes back, one of an older age does not', () => {
  for (let seed = 1; seed < 40; seed++) {
    const p = new AnimalsPlay(5, seed, ['rabbit', 'stego']);
    const ids = poolFor(5).map((a) => a.id);
    assert.ok(p.targets.every((x) => ids.includes(x)), p.targets.join());
    assert.ok(p.targets.includes(ids.includes('rabbit') ? 'rabbit' : ids[0]) || !ids.includes('rabbit'));
  }
});

test('shapes: a missed shape and colour comes back only when this board and age can ask it', () => {
  const board = BOARDS.basic;
  const targets = [{ shape: 'circle', color: 'red' }, { shape: 'square', color: 'blue' }, { shape: 'triangle', color: 'red' }, { shape: 'circle', color: 'blue' }];
  const out = reviewTargets(targets, ['heart-yellow', 'oval-red', 'star-pink'], 5, board);
  assert.deepEqual(out[1], { shape: 'heart', color: 'yellow' });
  assert.ok(out.every((t) => board.includes(t.shape) && colorsFor(5).some((c) => c.id === t.color)));
  // a three-year-old only meets the first three shapes of the board
  assert.ok(reviewTargets(targets, ['heart-yellow'], 3, board).every((t) => board.slice(0, 3).includes(t.shape)));
  // missed by shape alone: the colour of the round stays
  assert.deepEqual(reviewTargets(targets, ['star'], 5, board)[1], { shape: 'star', color: 'blue' });
  for (let seed = 1; seed < 60; seed++) {
    const p = new ShapesPlay(6, seed, ['star-red', 'circle-blue', 'hexagon']);
    while (!p.finished) {
      assert.equal(p.tiles.filter((t) => p.isAnswer(t)).length, 1, `seed ${seed} round ${p.round}`);
      p.tap(p.tiles.find((t) => p.isAnswer(t)).id);
    }
  }
});

test('counting: a missed sum or number comes back inside the limits of the age', () => {
  for (let seed = 1; seed < 80; seed++) {
    for (const age of [3, 4, 5, 6, 7, 8]) {
      const p = new CountPlay(age, seed, ['9+9', '4+3', '17-9', '19', '2']);
      assert.equal(p.rounds.length, ROUNDS);
      for (const c of p.rounds) {
        if (c.mode === 'give') assert.ok(c.n >= 1 && c.n <= maxFor(age), `age ${age} give ${c.n}`);
        else if (c.mode === 'count') assert.ok(c.n >= 1 && c.n <= maxCountFor(age), `age ${age} count ${c.n}`);
        else {
          assert.ok(c.n >= 1 && c.n <= maxSumFor(age), `age ${age} ${c.a} ${c.mode} ${c.b}`);
          assert.equal(c.n, c.mode === 'add' ? c.a + c.b : c.a - c.b);
        }
      }
    }
  }
  const base = [{ mode: 'give', n: 1 }, { mode: 'add', a: 1, b: 1, n: 2 }, { mode: 'add', a: 2, b: 2, n: 4 }];
  assert.deepEqual(reviewRounds(base, ['4+3'], 6)[1], { mode: 'add', a: 4, b: 3, n: 7 });
  assert.deepEqual(reviewRounds(base, ['4+3'], 3), base, 'no sums before five');
});

test('sorting: missed words are preferred and the set stays valid', () => {
  let came = 0;
  for (let seed = 1; seed < 60; seed++) {
    const p = new SortPlay(5, seed, [WORDS.apple[0]]);
    for (const r of p.rounds) {
      assert.equal(new Set(r.items).size, r.items.length);
      for (const it of r.items) assert.ok(r.groups.includes(r.of[it]));
    }
    if (p.rounds.some((r) => r.items.includes('apple'))) came++;
  }
  let without = 0;
  for (let seed = 1; seed < 60; seed++) if (new SortPlay(5, seed).rounds.some((r) => r.items.includes('apple'))) without++;
  assert.ok(came > without, `${came} with review, ${without} without`);
});
