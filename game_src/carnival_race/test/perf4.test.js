// ROUND 6 item 7 — performance round 4: measure the CPU hot path (physics+AI) per frame for a 6-car field, and the
// 4x-CPU-slowdown estimate. (GPU/render frame time at screen sizes is unmeasurable in this sandbox — noted in
// V2_FINAL_REPORT.md.) Budget: 60 fps = 16.7 ms; we keep the sim far under even at 4x.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const DT = 1 / 60;
function mk(i) {
  const r = new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, difficulty: TRACKS[i].difficulty, seed: 4 });
  r.phase = 'race';
  return r;
}

test('physics+AI stays well under the 16.7 ms budget, including at 4x CPU slowdown', () => {
  const trackMs = [];
  for (let i = 0; i < TRACKS.length; i++) {
    const r = mk(i);
    for (let k = 0; k < 120; k++) r.step(DT, { throttle: 1, steer: 0, item: false, trick: 0 }); // warm
    const N = 900;
    const t0 = performance.now();
    for (let k = 0; k < N; k++) r.step(DT, { throttle: 1, steer: 0, item: false, trick: 0 });
    const ms = (performance.now() - t0) / N;
    trackMs.push(ms);
    assert.ok(Number.isFinite(ms) && ms < 3, `${TRACKS[i].id} sim ${ms.toFixed(3)} ms/frame (1x)`);
  }
  const avg = trackMs.reduce((a, b) => a + b, 0) / trackMs.length;
  const worst = Math.max(...trackMs);
  const at4x = worst * 4;
  // eslint-disable-next-line no-console
  console.log(`PERF4 sim ms/frame across ${TRACKS.length} tracks: avg ${avg.toFixed(3)}, worst ${worst.toFixed(3)}, worst@4x ${at4x.toFixed(3)} (budget 16.7)`);
  assert.ok(at4x < 16.7, `worst-case sim at 4x slowdown ${at4x.toFixed(2)} ms < 16.7 ms budget`);
});
