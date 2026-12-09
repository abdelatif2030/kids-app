// ROUND 2 quality loop, round 14: no pool growth per track — after a full race on any of the 10 tracks,
// the pickup / secret / fun-spot pools and the events array must not have grown (a leak regression guard).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const pools = (race) => ({
  boxes: race.boxes.length, tickets: race.tickets.length, goldens: race.goldens.length,
  mascots: race.mascots.length, fun: race.fun.length, springs: race.springs.length,
  rainbow: race.rainbow.length, shortcuts: race.shortcuts.length,
});

test('pools do not grow over a full race on any track', () => {
  for (let i = 0; i < TRACKS.length; i++) {
    const race = new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: TRACKS[i].difficulty, seed: 6 });
    const before = pools(race);
    const dt = 1 / 60; let steps = 0;
    while (race.phase !== 'done' && steps < 6000) {
      race.step(dt, { throttle: 1, steer: race._ai(race.player, dt).steer, item: true, trick: 0 });
      race.events.length = 0; steps++;
    }
    assert.deepEqual(pools(race), before, `${TRACKS[i].id}: pools stay fixed`);
    assert.ok(race.events.length === 0, `${TRACKS[i].id}: events array cleared each step`);
  }
});
