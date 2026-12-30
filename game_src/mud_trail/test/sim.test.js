import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, HALF, makeTrail, startState, step, grade, normalizeSave, centre } from '../src/sim.js';

/** A driver who follows the next star and steers around rocks. */
function drive(i) {
  const trail = makeTrail(i), s = startState();
  for (let n = 0; n < 60 * 320 && !s.done; n++) {
    let want = trail.stars.find((t) => !t.got && t.z > s.z)?.off ?? 0;
    const rock = trail.rocks.find((k) => !k.hit && k.z > s.z && k.z - s.z < 11 && Math.abs(k.off - want) < k.r + (k.log ? 2.1 : 1.3));
    if (rock) want = rock.off > 0 ? rock.off - 2.9 : rock.off + 2.9;
    const bend = (centre(trail.level, s.z + 6) - centre(trail.level, s.z)) / 6;
    step(trail, s, { steer: (want - s.off) * 0.6 + bend * s.v * 0.55 / 8.5 }, 1 / 60);
  }
  return { trail, s };
}

test('every trail can be finished, with stars collected', () => {
  for (let i = 0; i < LEVELS.length; i++) {
    const { trail, s } = drive(i);
    assert.ok(s.done, `level ${i} finished`);
    assert.ok(s.time > 55 && s.time < 230, `level ${i} lasts a sensible time: ${s.time.toFixed(0)}`);
    assert.ok(grade(trail, s) >= 2, `level ${i} stars ${s.stars}/${trail.stars.length}`);
  }
});

test('a child who never steers still arrives: nothing ends the drive', () => {
  for (let i = 0; i < LEVELS.length; i++) {
    const trail = makeTrail(i), s = startState();
    for (let n = 0; n < 60 * 500 && !s.done; n++) step(trail, s, {}, 1 / 60);
    assert.ok(s.done, `level ${i}`);
    assert.ok(Math.abs(s.off) <= HALF + 0.4);
  }
});

test('a ramp throws the car into the air and gates fill the boost', () => {
  const trail = makeTrail(0), s = startState(), ramp = trail.ramps[0], seen = [];
  Object.assign(s, { z: ramp.z - 3, off: ramp.off, v: 16 });
  for (let n = 0; n < 120; n++) seen.push(...step(trail, s, {}, 1 / 60));
  assert.ok(seen.includes('jump') && seen.includes('land'));
  Object.assign(s, { z: trail.gates[0].z - 0.1, fuel: 0 });
  assert.ok(step(trail, s, {}, 1 / 60).includes('gate'));
  assert.ok(s.fuel > 0.99);
});

test('each trail is its own', () => {
  assert.equal(new Set(LEVELS.map((l) => l.id)).size, 14);
  assert.equal(LEVELS.length, 14);
  const shapes = LEVELS.map((l) => Math.round(centre(l, 300) * 10));
  assert.equal(new Set(shapes).size, 14);
});

test('a damaged save is put right', () => {
  const s = normalizeSave({ unlocked: 99, car: -1, paint: 'x', stars: { pines: 9 } });
  assert.deepEqual([s.unlocked, s.car, s.paint, s.stars.pines], [1, 0, 0, 0]);
});
