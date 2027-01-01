import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, makeJourney, startState, step, grade, normalizeSave, nextStation } from '../src/sim.js';

function drive(i, easy) {
  const j = makeJourney(i), s = startState();
  for (let n = 0; n < 60 * 900 && !s.done; n++) {
    const st = nextStation(j, s.s), gap = st ? st.s - s.s : Infinity;
    const brake = !easy && gap < (s.v * s.v) / 16 + 1;
    step(j, s, { gas: !brake && !(gap < 3), brake, whistle: s.waiting, easy }, 1 / 60);
    if (easy && s.v < 0.25 && st && Math.abs(gap) < 8 && !s.at) step(j, s, { easy }, 1 / 60);
  }
  return { j, s };
}

test('a careful driver serves every station on every line', () => {
  for (let i = 0; i < LEVELS.length; i++) {
    const { j, s } = drive(i, false);
    assert.ok(s.done, `level ${i} finished`);
    assert.equal(s.boarded, j.stations.length, `level ${i} stations`);
    assert.equal(grade(j, s), 3);
    assert.ok(s.time > 100 && s.time < 420, `level ${i} lasts ${s.time.toFixed(0)}`);
  }
});

test('holding only the throttle still arrives: stations are just missed, goats wait for the whistle', () => {
  const j = makeJourney(0), s = startState();
  for (let n = 0; n < 60 * 30; n++) step(j, s, { gas: true }, 1 / 60);
  assert.ok(s.waiting && s.v === 0, 'stopped for a goat');
  for (let n = 0; n < 60 * 700 && !s.done; n++) step(j, s, { gas: true, whistle: s.waiting }, 1 / 60);
  assert.ok(s.done);
  assert.equal(grade(j, s), 1);
});

test('a damaged save is put right', () => {
  const s = normalizeSave({ unlocked: 99, stars: { dusk: 9 } });
  assert.deepEqual([s.unlocked, s.stars.dusk], [1, 0]);
});

test('easy: a child who never lets go of «go» still stops, boards and moves on', () => {
  const j = makeJourney(0);
  const s = startState();
  for (let i = 0; i < 60 * 900 && !s.done; i++) step(j, s, { gas: true, easy: true, whistle: s.waiting }, 1 / 60);
  assert.ok(s.done);
  assert.equal(s.boarded, j.stations.length);
});
