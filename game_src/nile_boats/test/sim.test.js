import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, HALF, makeRiver, startState, step, grade, normalizeSave, centre } from '../src/sim.js';

function drive(i, boost) {
  const river = makeRiver(i), s = startState(river);
  for (let n = 0; n < 60 * 250 && !s.done; n++) {
    let want = river.stars.find((t) => !t.got && t.z > s.z)?.off ?? 0;
    const rock = river.rocks.find((k) => !k.hit && k.z > s.z && k.z - s.z < 14 && Math.abs(k.off - want) < k.r + (k.log ? 2.4 : 1.5));
    if (rock) want = rock.off > 0 ? rock.off - 3.5 : rock.off + 3.5;
    const bend = (centre(river.level, s.z + 6) - centre(river.level, s.z)) / 6;
    step(river, s, { steer: (want - s.off) * 0.6 + (bend * s.v * 0.55) / 9, boost: boost && s.fuel > 0.3 }, 1 / 60);
  }
  return { river, s };
}

test('a good driver can win every race', () => {
  for (let i = 0; i < LEVELS.length; i++) {
    const { s } = drive(i, true);
    assert.ok(s.done, `level ${i} finished`);
    assert.equal(s.place, 1, `level ${i} won`);
    assert.equal(grade(s), 3);
    assert.ok(s.time > 25 && s.time < 100, `level ${i} lasts ${s.time.toFixed(0)}`);
  }
});

test('a child who never steers still arrives', () => {
  for (let i = 0; i < LEVELS.length; i++) {
    const river = makeRiver(i), s = startState(river);
    for (let n = 0; n < 60 * 300 && !s.done; n++) step(river, s, {}, 1 / 60);
    assert.ok(s.done, `level ${i}`);
    assert.ok(Math.abs(s.off) <= HALF + 0.5);
    assert.ok(grade(s) >= 1);
  }
});

test('each river is its own', () => {
  assert.equal(new Set(LEVELS.map((l) => l.id)).size, 16);
  assert.equal(new Set(LEVELS.map((l) => Math.round(centre(l, 300) * 10))).size, 16);
});

test('a damaged save is put right', () => {
  const s = normalizeSave({ unlocked: 99, car: -1, paint: 'x', stars: { marsh: 9 } });
  assert.deepEqual([s.unlocked, s.car, s.paint, s.stars.marsh], [1, 0, 0, 0]);
});
