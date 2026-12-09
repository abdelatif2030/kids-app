// ROUND 2 quality loop, round 15: two-player races are deterministic and both human cars advance.
// (The split-screen / two-player path was not covered by the single-player determinism test.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const finite = (...xs) => xs.every((x) => Number.isFinite(x));

function runTwo(trackIndex, seed) {
  const race = new Race(new TrackPath(TRACKS[trackIndex]), { racerId: 'raccoon', p2RacerId: 'bunny', twoPlayer: true, upgrades: {}, easy: false, difficulty: TRACKS[trackIndex].difficulty, seed });
  assert.ok(race.p2car && race.p2car.isP2, 'a second human car exists');
  const dt = 1 / 60; let t = 0;
  while (race.phase !== 'done' && t < 700) {
    const ai = race._ai(race.player, dt);
    race.step(dt,
      { throttle: 1, steer: ai.steer, item: false, trick: 0 },
      { throttle: 1, steer: -ai.steer * 0.5, item: false, trick: 0 });
    race.events.length = 0; t += dt;
  }
  assert.ok(finite(race.player.progress, race.p2car.progress), 'both cars finite');
  return { place: race.result ? race.result.place : -1, p1: Math.round(race.player.progress * 1000), p2: Math.round(race.p2car.progress * 1000) };
}

test('two-player races are deterministic and both humans advance', () => {
  for (const i of [0, 5, 9]) {
    const a = runTwo(i, 55 + i);
    const b = runTwo(i, 55 + i);
    // eslint-disable-next-line no-console
    console.log(`[2p] ${TRACKS[i].id} place=${a.place} p1=${a.p1} p2=${a.p2}`);
    assert.deepEqual(a, b, `${TRACKS[i].id} two-player is deterministic`);
    assert.ok(a.p1 > 0 && a.p2 > 0, `${TRACKS[i].id}: both human cars made progress`);
  }
});
