// ROUND 5 quality guard — after the adaptive-assist / wall-cue / headlight / voice-toggle changes, prove every track
// still finishes for an easy robot with finite body state (incl. the new wallBump & roll) and that the sim stays
// deterministic (same seed -> identical places, wallBump, roll and finish time).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const DT = 1 / 60;
function mk(i, o = {}) {
  return new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, difficulty: TRACKS[i].difficulty, seed: 11, easy: true, ...o });
}
function run(r) {
  let t = 0;
  while (r.phase !== 'done' && t < 400) {
    const ai = r._ai(r.player, DT);
    r.step(DT, { throttle: 1, steer: ai.steer, item: !!r.player.item, trick: 0 });
    for (const c of r.cars) {
      assert.ok(Number.isFinite(c.vx) && Number.isFinite(c.roll) && Number.isFinite(c.pitch), 'finite body state');
      assert.ok(Number.isFinite(c.wallBump ?? 0) && (c.wallBump ?? 0) >= 0 && (c.wallBump ?? 0) <= 1, 'wallBump in 0..1');
    }
    t += DT;
  }
  return t;
}

for (let i = 0; i < TRACKS.length; i++) {
  test(`round 5 guard: ${TRACKS[i].id} easy robot finishes with coherent result`, () => {
    const r = mk(i);
    const t = run(r);
    assert.equal(r.phase, 'done', 'finishes');
    assert.ok(t < 300, 'sensible time');
    assert.ok(r.result.place >= 1 && r.result.place <= 6, 'place 1..6');
    assert.ok(r.result.time > 0, 'positive finish time');
    assert.ok(Number.isFinite(r.player.wallBump));
  });
}

test('round 5 guard: same seed determinism incl. wallBump and roll', () => {
  const a = mk(2), b = mk(2);
  run(a); run(b);
  assert.deepEqual(
    a.cars.map((c) => [c.place, c.wallBump, +c.roll.toFixed(5)]),
    b.cars.map((c) => [c.place, c.wallBump, +c.roll.toFixed(5)]),
  );
  assert.equal(a.result.time, b.result.time);
});
