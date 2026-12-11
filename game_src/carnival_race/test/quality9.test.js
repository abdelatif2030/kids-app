// ROUND 6 quality round — the new gentle modes (mirror, parade) are deterministic across a spread of tracks and finish,
// so adding modes introduced no hidden randomness or regression.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const DT = 1 / 60;
const IDX = [0, 3, 6, 9, 13].filter((i) => i < TRACKS.length);
function mk(idx, extra) {
  return new Race(new TrackPath(TRACKS[idx]), { racerId: 'raccoon', upgrades: {}, difficulty: TRACKS[idx].difficulty, seed: 31, ...extra });
}
function run(r) {
  let t = 0;
  while (r.phase !== 'done' && t < 400) { r.step(DT, { throttle: 1, steer: 0, item: false, trick: 0 }); t += DT; }
  return r;
}
function cap(r, key) {
  return { places: r.cars.map((c) => c.place), score: r.result ? r.result[key] : undefined, time: r.result ? r.result.time : undefined };
}

for (const idx of IDX) {
  test(`mirror mode deterministic + finishes on ${TRACKS[idx].id}`, () => {
    const a = run(mk(idx, { mirror: true })), b = run(mk(idx, { mirror: true }));
    assert.equal(a.phase, 'done');
    assert.deepEqual(cap(a, 'mirrorClose'), cap(b, 'mirrorClose'));
  });
  test(`parade mode deterministic + finishes on ${TRACKS[idx].id}`, () => {
    const a = run(mk(idx, { parade: true })), b = run(mk(idx, { parade: true }));
    assert.equal(a.phase, 'done');
    assert.deepEqual(cap(a, 'paradeClose'), cap(b, 'paradeClose'));
  });
}
