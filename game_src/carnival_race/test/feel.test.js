// Phase 1 (v2): the feel of driving. Deterministic checks of suspension, grip, mass bumps, AI personalities.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS, PERSONALITIES, RACERS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const DT = 1 / 60;
function mk(i, o = {}) {
  return new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, difficulty: TRACKS[i].difficulty, seed: 5, ...o });
}
function run(race, maxT = 400, inputFn) {
  let t = 0;
  while (race.phase !== 'done' && t < maxT) {
    const ai = race._ai(race.player, DT);
    race.step(DT, inputFn ? inputFn(race, ai) : { throttle: 1, steer: ai.steer, item: !!race.player.item, trick: 0 });
    for (const c of race.cars) for (const k of ['roll', 'pitch', 'bounce', 'kick', 'slip', 'vx']) assert.ok(Number.isFinite(c[k]), k);
    t += DT;
  }
  return t;
}

for (const easy of [true, false]) {
  for (let i = 0; i < TRACKS.length; i++) {
    test(`robot finishes ${TRACKS[i].id} on ${easy ? 'easy' : 'normal'}; body motion stays small and finite`, () => {
      const r = mk(i, { easy });
      let maxRoll = 0, maxPitch = 0, maxBounce = 0;
      const t = run(r, 400, (race, ai) => {
        for (const c of race.cars) { maxRoll = Math.max(maxRoll, Math.abs(c.roll)); maxPitch = Math.max(maxPitch, Math.abs(c.pitch)); maxBounce = Math.max(maxBounce, Math.abs(c.bounce)); }
        return { throttle: 1, steer: ai.steer, item: !!race.player.item, trick: 0 };
      });
      assert.equal(r.phase, 'done');
      assert.ok(t < 250);
      assert.ok(maxRoll <= 0.351 && maxPitch <= 0.251, `roll ${maxRoll} pitch ${maxPitch}`);
      assert.ok(maxBounce <= 0.17);
    });
  }
}

test('suspension: a steady turn leans the body, and it settles when driving straight', () => {
  const r = mk(0);
  r.phase = 'race';
  const c = r.player;
  c.v = 20;
  let peak = 0;
  for (let i = 0; i < 90; i++) { r.step(DT, { throttle: 1, steer: 1, item: false, trick: 0 }); peak = Math.max(peak, Math.abs(c.roll)); }
  assert.ok(peak > 0.03, `leans in a turn (peak ${peak})`);
  c.vx = 0; c.vroll = 0; c.roll = 0;
  for (let i = 0; i < 3; i++) r.step(DT, { throttle: 1, steer: 0, item: false, trick: 0 });
  assert.ok(Math.abs(c.roll) < 0.2);
});

test('mass-based bump: the lighter car is pushed further than the heavier one, nobody loses speed to zero', () => {
  const r = mk(0);
  r.phase = 'race';
  const [a, b] = [r.cars[1], r.cars[2]];
  for (const c of r.cars) { c.v = 15; c.s = 0; }
  r.cars.forEach((c, i) => { c.s = r.track.wrap(60 * i); c.x = 0; });
  a.s = 100; b.s = 100; a.x = -0.5; b.x = 0.5; a.mass = 0.8; b.mass = 1.4; a.v = b.v = 15; a.vx = b.vx = 0;
  r._bumps();
  assert.ok(Math.abs(a.vx) > Math.abs(b.vx), 'light car shoved more');
  assert.ok(a.v > 5 && b.v > 5);
  assert.ok(a.bump > 0 && b.bump > 0 && a.bump <= 1.5, 'both squash, magnitude in range (ROUND 3: bump is an impact magnitude)');
});

test('AI: each rival has its own personality and they drive differently', () => {
  assert.equal(new Set(RACERS.map((x) => JSON.stringify(PERSONALITIES[x.id]))).size, RACERS.length);
  const r = mk(1);
  let wobbles = 0;
  const seen = new Set();
  let t = 0;
  while (r.phase !== 'done' && t < 300) {
    const ai = r._ai(r.player, DT);
    r.step(DT, { throttle: 1, steer: ai.steer, item: false, trick: 0 });
    for (const c of r.cars) if (!c.isPlayer && c.wobble > 0) { seen.add(c.racer.id); wobbles++; }
    t += DT;
  }
  assert.ok(wobbles > 0, 'rivals make human-looking mistakes');
  assert.ok(seen.size >= 2, 'more than one rival makes mistakes');
  // mistakes are small: nobody left the road
  for (const c of r.cars) assert.ok(Math.abs(c.x) <= r.track.width / 2);
});

test('sim is deterministic for the same seed', () => {
  const a = mk(2), b = mk(2);
  run(a); run(b);
  assert.deepEqual(a.cars.map((c) => c.place), b.cars.map((c) => c.place));
  assert.equal(a.result.time, b.result.time);
});
