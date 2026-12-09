// ROUND 4 item 7: quality & proof — robot on every track/mode, a long no-stuck run, and a per-frame
// profile with a 4x-slowdown estimate (the real GPU-throttled frame time at 4 sizes is not measurable here).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const finite = (...xs) => xs.every((x) => Number.isFinite(x));

test('robot finishes every track on easy AND normal', () => {
  for (const easy of [true, false]) {
    for (let i = 0; i < TRACKS.length; i++) {
      const r = new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy, difficulty: TRACKS[i].difficulty, seed: 5 });
      const dt = 1 / 60; let t = 0;
      while (r.phase !== 'done' && t < 700) { const ai = r._ai(r.player, dt); r.step(dt, { throttle: 1, steer: ai.steer, item: false, trick: 0 }); r.events.length = 0; t += dt; }
      assert.equal(r.phase, 'done', `${TRACKS[i].id} easy=${easy}`);
      assert.ok(finite(r.player.v, r.player.progress) && r.result.place >= 1 && r.result.place <= 6, `${TRACKS[i].id} coherent`);
    }
  }
});

test('a ~10-minute robot run has no stuck car and no NaN', () => {
  const r = new Race(new TrackPath(TRACKS[9]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 3, seed: 5, laps: 10 });
  const dt = 1 / 60; let frames = 0, stuck = 0, t = 0;
  while (r.phase !== 'done' && frames < 36000) {
    const ai = r._ai(r.player, dt);
    r.step(dt, { throttle: 1, steer: ai.steer, item: false, trick: 0 });
    r.events.length = 0;
    if (r.phase === 'race' && r.player.v < 0.5) stuck++;
    for (const c of r.cars) assert.ok(finite(c.v, c.progress, c.x), 'no NaN');
    frames++; t += dt;
  }
  // eslint-disable-next-line no-console
  console.log('[proof] 10-min run: frames=', frames, 'simTime=', t.toFixed(1), 'done=', r.phase === 'done', 'stuckFrames=', stuck);
  assert.ok(stuck < 90, `no long stuck (got ${stuck} slow frames)`);
  assert.ok(r.phase === 'done', 'finished within the long run');
});

test('profile: per-frame sim CPU with a 4x-slowdown estimate (well under the 16.7 ms budget)', () => {
  const r = new Race(new TrackPath(TRACKS[9]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 3, seed: 7 });
  const dt = 1 / 60; const N = 3000;
  const t0 = process.hrtime.bigint();
  for (let i = 0; i < N; i++) { const ai = r._ai(r.player, dt); r.step(dt, { throttle: 1, steer: ai.steer, item: false, trick: 0 }); r.events.length = 0; if (r.phase === 'done') break; }
  const perFrame = Number(process.hrtime.bigint() - t0) / 1e6 / N;
  // eslint-disable-next-line no-console
  console.log(`[proof] sim ~${perFrame.toFixed(4)} ms/frame, ~${(perFrame * 4).toFixed(4)} ms/frame at 4x`);
  assert.ok(perFrame * 4 < 16.7, `4x-slowdown sim still under budget (${(perFrame * 4).toFixed(3)} ms)`);
});
