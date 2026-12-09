// Backlog C: quality loop — fairness of a "toddler" (random, late inputs), determinism, and a per-frame profile.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

// a tiny seeded RNG so the "toddler" is reproducible in CI
function lcg(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

function toddler(trackIndex, seed) {
  const rnd = lcg(seed);
  const race = new Race(new TrackPath(TRACKS[trackIndex]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: TRACKS[trackIndex].difficulty, seed: 2 });
  const dt = 1 / 60;
  let t = 0;
  let steer = 0;
  let untilChange = 0;
  while (race.phase !== 'done' && t < 500) {
    if (t >= untilChange) {
      steer = rnd() * 2 - 1;            // a toddler yanks the wheel to a random spot
      untilChange = t + 0.3 + rnd() * 0.9; // then holds it for a bit (late reactions)
    }
    const throttle = rnd() < 0.08 ? 0 : 1; // occasionally lets go of the pedal
    race.step(dt, { throttle, steer, item: rnd() < 0.02, trick: 0 });
    race.events.length = 0;
    t += dt;
  }
  return { race, t };
}

test('a toddler (random, late inputs) still finishes two different tracks', () => {
  for (const i of [0, 8]) {
    const { race } = toddler(i, 100 + i);
    assert.equal(race.phase, 'done', `${TRACKS[i].id} finishes even for a toddler`);
    assert.ok(race.result.place >= 1 && race.result.place <= 6);
  }
});

test('the simulation is deterministic for a fixed seed and input', () => {
  const run = () => {
    const race = new Race(new TrackPath(TRACKS[2]), { racerId: 'raccoon', upgrades: {}, easy: false, difficulty: 2, seed: 42 });
    const dt = 1 / 60; let t = 0;
    while (race.phase !== 'done' && t < 400) { race.step(dt, { throttle: 1, steer: race._ai(race.player, dt).steer, item: false, trick: 0 }); race.events.length = 0; t += dt; }
    return { place: race.result.place, time: Math.round(race.result.time * 100) };
  };
  assert.deepEqual(run(), run());
});

test('profile: simulation stepping stays cheap (well under a 60fps frame budget)', () => {
  const race = new Race(new TrackPath(TRACKS[8]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 4, seed: 7 });
  const dt = 1 / 60;
  const N = 2000;
  const t0 = process.hrtime.bigint();
  for (let i = 0; i < N && race.phase !== 'done'; i++) { race.step(dt, { throttle: 1, steer: race._ai(race.player, dt).steer, item: false, trick: 0 }); race.events.length = 0; }
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  const perFrame = ms / N;
  // eslint-disable-next-line no-console
  console.log(`[profile] physics+AI ~ ${perFrame.toFixed(4)} ms/frame over ${N} frames`);
  assert.ok(perFrame < 3, `sim is cheap (${perFrame.toFixed(4)} ms/frame)`);
});
