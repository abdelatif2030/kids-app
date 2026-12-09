// ROUND 2 quality loop, round 13: a chaotic-input soak on every track — every car stays finite at every
// step, the race always finishes, and the recorded result is coherent. Catches subtle NaN/instability.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

function lcg(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
const finite = (...xs) => xs.every((x) => Number.isFinite(x));

test('chaotic soak: every track finishes with finite state and a coherent result', () => {
  for (let i = 0; i < TRACKS.length; i++) {
    const rnd = lcg(1000 + i);
    const race = new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: TRACKS[i].difficulty, seed: 4 });
    const dt = 1 / 60; let t = 0, step = 0;
    while (race.phase !== 'done' && t < 150) {
      const crazy = step % 11 === 0;
      const steer = crazy ? (rnd() * 2 - 1) * 4 : rnd() * 2 - 1;
      const throttle = crazy ? rnd() * 2.5 : (rnd() < 0.1 ? 0 : 1);
      race.step(dt, { throttle, steer, item: rnd() < 0.05, trick: rnd() < 0.1 ? rnd() * 3 - 1.5 : 0 });
      race.events.length = 0;
      if (step % 5 === 0) for (const c of race.cars) assert.ok(finite(c.v, c.s, c.x, c.h, c.progress), `${TRACKS[i].id} car ${c.id} finite @step ${step}`);
      t += dt; step++;
    }
    assert.equal(race.phase, 'done', `${TRACKS[i].id} finished the soak`);
    assert.ok(race.result.place >= 1 && race.result.place <= 6, `${TRACKS[i].id} valid place`);
    assert.ok(race.result.time > 0, `${TRACKS[i].id} positive time`);
    assert.ok(race.result.collected >= 0, `${TRACKS[i].id} non-negative collected`);
  }
});
