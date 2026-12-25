import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STAGES, stageAges, stageAge, stageOf, goalFor, afterSet } from '../src/kit/stages.js';

test('three stages, each a year harder, starting at the child\'s own age', () => {
  assert.equal(STAGES, 3);
  assert.deepEqual(stageAges(1), [1, 2, 3]);
  assert.deepEqual(stageAges(4), [4, 5, 6]);
  for (const a of [6, 7, 8]) assert.deepEqual(stageAges(a), [6, 7, 8]);
  assert.deepEqual(stageAges(undefined), [5, 6, 7]);
});

test('struggling makes a stage easier, never harder; damaged saves are safe', () => {
  assert.equal(stageAge(4, 1, 0), 5);
  assert.equal(stageAge(4, 1, 1), 5);
  assert.equal(stageAge(4, 1, -2), 3);
  assert.equal(stageAge(1, 0, -2), 1);
  assert.equal(stageOf('x'), 0);
  assert.equal(stageOf(99), STAGES - 1);
  assert.equal(stageOf(-3), 0);
});

test('a good set opens the next stage, a weak one keeps it, and nothing is ever taken away', () => {
  assert.equal(goalFor(5), 3);
  assert.deepEqual(afterSet(0, 3, 5), { stage: 1, opened: true, champion: false });
  assert.deepEqual(afterSet(1, 2, 5), { stage: 1, opened: false, champion: false });
  assert.deepEqual(afterSet(1, 0, 5), { stage: 1, opened: false, champion: false });
  assert.deepEqual(afterSet(2, 5, 5), { stage: 2, opened: false, champion: true });
  assert.deepEqual(afterSet(2, 0, 0), { stage: 2, opened: false, champion: false });
});
