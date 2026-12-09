// ROUND 2 quality loop, round 2: robustness fuzz (pathological dt never corrupts the sim) and two more
// adversarial "toddler" profiles on the newest track. Prints a one-line record of what it checked.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

function lcg(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
const finite = (...xs) => xs.every((x) => Number.isFinite(x));

test('race.step survives a pathological dt (0, negative, NaN, Infinity, huge) with no NaN', () => {
  const race = new Race(new TrackPath(TRACKS[9]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 3, seed: 1 });
  for (const dt of [0, -1, NaN, Infinity, 1e9, 1 / 60, 1 / 60]) race.step(dt, { throttle: 1, steer: 0, item: false, trick: 0 });
  for (const c of race.cars) {
    assert.ok(finite(c.v, c.progress, c.x, c.s, c.h), `car ${c.id} stays finite after bad dt`);
  }
  assert.ok(['countdown', 'race', 'done'].includes(race.phase), 'phase stays valid');
});

function profile(trackIndex, seed, kind) {
  const rnd = lcg(seed);
  const race = new Race(new TrackPath(TRACKS[trackIndex]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: TRACKS[trackIndex].difficulty, seed: 3 });
  const dt = 1 / 60; let t = 0;
  while (race.phase !== 'done' && t < 700) {
    let steer = 0, throttle = 1;
    if (kind === 'panic') { steer = rnd() * 2 - 1; } // never settles
    else { if (rnd() < 0.4) throttle = 0; steer = (rnd() * 2 - 1) * 0.3; } // lets go a lot, wanders
    race.step(dt, { throttle, steer, item: false, trick: 0 });
    race.events.length = 0; t += dt;
  }
  return race;
}

test('panic + sleepy toddler profiles both finish the newest track (oasis)', () => {
  for (const kind of ['panic', 'sleepy']) {
    const race = profile(9, kind === 'panic' ? 11 : 12, kind);
    // eslint-disable-next-line no-console
    console.log(`[${kind}] oasis done=${race.phase === 'done'} place=${race.result ? race.result.place : '-'}`);
    assert.equal(race.phase, 'done', `${kind} finishes oasis`);
    assert.ok(race.result.place >= 1 && race.result.place <= 6, `${kind}: valid place`);
  }
});
