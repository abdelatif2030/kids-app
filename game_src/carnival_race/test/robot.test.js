// Backlog B: proof by robots. A simple "child" holds the pedal and steers toward the racing line and must finish
// every track on easy AND normal. Plus a long multi-lap run checked for stuck cars and growing state.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

function drive(trackIndex, { easy, laps, seed = 11 } = {}) {
  const track = new TrackPath(TRACKS[trackIndex]);
  const race = new Race(track, { racerId: 'raccoon', upgrades: {}, easy, difficulty: TRACKS[trackIndex].difficulty, seed, ...(laps ? { laps } : {}) });
  const dt = 1 / 60;
  let t = 0;
  let maxProgressJumpBack = 0;
  const last = race.cars.map((c) => c.progress);
  while (race.phase !== 'done' && t < 600) {
    const ai = race._ai(race.player, dt);
    race.step(dt, { throttle: 1, steer: ai.steer, item: !!race.player.item, trick: 0 });
    race.events.length = 0; // the real game consumes events every frame; keep memory flat here too
    race.cars.forEach((c, i) => { if (c.progress < last[i] - 0.5) maxProgressJumpBack = Math.max(maxProgressJumpBack, last[i] - c.progress); last[i] = c.progress; });
    t += dt;
  }
  return { race, t, maxProgressJumpBack };
}

for (const easy of [true, false]) {
  test(`robot finishes every track (${easy ? 'easy' : 'normal'})`, () => {
    for (let i = 0; i < TRACKS.length; i++) {
      const { race } = drive(i, { easy });
      assert.equal(race.phase, 'done', `${TRACKS[i].id} finishes`);
      assert.ok(race.result.place >= 1 && race.result.place <= 6, `${TRACKS[i].id} has a place`);
      assert.ok(race.cars.every((c) => c.place >= 1 && c.place <= 6), `${TRACKS[i].id} every car placed`);
    }
  });
}

test('single-lap time trial / party length races also finish (laps:1)', () => {
  const { race } = drive(0, { easy: true, laps: 1 });
  assert.equal(race.phase, 'done');
  assert.equal(race.laps, 1);
});

test('long run: no NaN, no stuck cars, state does not grow (6 laps)', () => {
  const { race } = drive(4, { easy: false, laps: 6 }); // lanterns2, a real track, six laps
  assert.equal(race.phase, 'done', 'long race finishes');
  assert.equal(race.cars.length, 6, 'car count constant');
  for (const c of race.cars) {
    assert.ok(Number.isFinite(c.progress) && c.progress > 0, `car ${c.id} advanced`);
    assert.ok(Number.isFinite(c.s) && Number.isFinite(c.x), `car ${c.id} finite position`);
  }
  // queues are fixed-size pools, not growing arrays
  const def = TRACKS[4];
  assert.equal(race.boxes.length, def.items.length * 3, 'item boxes are a fixed pool');
  assert.equal(race.tickets.length, def.tickets.length * 5, 'ticket pool is fixed');
});
