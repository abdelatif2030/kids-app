// ROUND 2 quality loop, round 5: a per-track profile table (6-car field) + an adversarial control fuzz.
// Any out-of-range / NaN control from a pointer, a host bridge or a fuzz test must be clamped, never NaN the sim.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

function lcg(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
const finite = (...xs) => xs.every((x) => Number.isFinite(x));

test('profile: per-track per-frame cost stays well under the 60fps budget', () => {
  for (let i = 0; i < TRACKS.length; i++) {
    const race = new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: TRACKS[i].difficulty, seed: 7 });
    const dt = 1 / 60; const N = 1500;
    const t0 = process.hrtime.bigint();
    for (let k = 0; k < N && race.phase !== 'done'; k++) { race.step(dt, { throttle: 1, steer: 0, item: false, trick: 0 }); race.events.length = 0; }
    const perFrame = Number(process.hrtime.bigint() - t0) / 1e6 / N;
    // eslint-disable-next-line no-console
    console.log(`[profile] ${TRACKS[i].id}: ~${perFrame.toFixed(4)} ms/frame`);
    assert.ok(perFrame < 3, `${TRACKS[i].id} sim cheap (${perFrame.toFixed(4)} ms/frame)`);
  }
});

test('adversarial control fuzz (out-of-range / NaN steer, throttle, trick) never NaNs the sim', () => {
  const race = new Race(new TrackPath(TRACKS[9]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 3, seed: 9 });
  const rnd = lcg(99);
  for (let k = 0; k < 4000 && race.phase !== 'done'; k++) {
    const crazy = k % 7 === 0;
    const steer = crazy ? (rnd() * 2 - 1) * 5 : rnd() * 2 - 1;
    const throttle = crazy ? rnd() * 3 : rnd();
    const trick = crazy ? NaN : 0;
    race.step(1 / 60, { throttle, steer, item: rnd() < 0.1, trick });
    race.events.length = 0;
    for (const c of race.cars) assert.ok(finite(c.v, c.progress, c.x, c.s, c.h), `car ${c.id} finite under crazy input`);
  }
});
