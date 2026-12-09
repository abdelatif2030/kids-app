// Backlog C round 2: the new modes survive a random "toddler" (late inputs) — relax (solo) and follow finish without crashing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

function lcg(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

function toddler(i, opts) {
  const rnd = lcg(77 + i);
  const race = new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', easy: true, difficulty: 0, seed: 9, ...opts });
  const dt = 1 / 60; let t = 0; let steer = 0; let until = 0;
  while (race.phase !== 'done' && t < 600) {
    if (t >= until) { steer = rnd() * 2 - 1; until = t + 0.3 + rnd() * 0.9; }
    race.step(dt, { throttle: rnd() < 0.08 ? 0 : 1, steer, item: rnd() < 0.02, trick: 0 });
    race.events.length = 0; t += dt;
  }
  return race;
}

test('relax (solo) survives a toddler and finishes', () => {
  const race = toddler(3, { solo: true, laps: 2 });
  assert.equal(race.phase, 'done');
  assert.equal(race.cars.length, 1);
});

test('follow-the-leader survives a toddler and finishes', () => {
  const race = toddler(7, { follow: true, laps: 2 });
  assert.equal(race.phase, 'done');
  assert.equal(race.cars.length, 6);
});

test('cheer/puddle tracks survive a toddler (no NaN)', () => {
  for (const i of [1, 8]) { // lanterns (puddle), matrouh (puddles)
    const race = toddler(i, {});
    assert.equal(race.phase, 'done');
    assert.ok(Number.isFinite(race.player.s) && Number.isFinite(race.player.x));
  }
});
