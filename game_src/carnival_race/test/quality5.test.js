// ROUND 2 quality loop, round 3: determinism on EVERY track — a fixed seed + the same scripted input
// must produce the identical result (place, time, progress). Guards against hidden randomness in the AI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

function run(trackIndex, seed) {
  const race = new Race(new TrackPath(TRACKS[trackIndex]), { racerId: 'raccoon', upgrades: {}, easy: false, difficulty: TRACKS[trackIndex].difficulty, seed });
  const dt = 1 / 60; let t = 0;
  while (race.phase !== 'done' && t < 700) {
    const ai = race._ai(race.player, dt);
    race.step(dt, { throttle: 1, steer: ai.steer, item: false, trick: 0 });
    race.events.length = 0; t += dt;
  }
  return {
    place: race.result ? race.result.place : -1,
    time: race.result ? Math.round(race.result.time * 1000) : -1,
    progress: Math.round(race.player.progress * 1000),
    rivals: race.cars.filter((c) => !c.isPlayer).map((c) => Math.round(c.progress * 1000)),
  };
}

test('the simulation is deterministic on every track for a fixed seed + scripted input', () => {
  for (let i = 0; i < TRACKS.length; i++) {
    const a = run(i, 123 + i);
    const b = run(i, 123 + i);
    // eslint-disable-next-line no-console
    console.log(`[determinism] ${TRACKS[i].id} place=${a.place} time=${a.time}`);
    assert.deepEqual(a, b, `${TRACKS[i].id} is deterministic (rivals included)`);
  }
});
