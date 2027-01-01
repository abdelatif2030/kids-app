import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Trip, LEVELS, layout, robotDrive, normalizeSave } from '../src/sim.js';

function drive(level, easy = false) {
  const r = new Trip({ level, easy, seed: 5 });
  let secs = 0;
  while (r.state !== 'done' && secs < 900) {
    const m = robotDrive(r);
    r.setTargetX(m.x); r.brake(m.brake);
    if (m.honk) r.honk();
    if (m.snap) r.snap();
    if (m.feed !== undefined) r.feed(m.feed);
    r.step(1 / 30);
    secs += 1 / 30;
  }
  return { r, secs };
}

test('twelve different roads, each with its own jobs and both languages', () => {
  assert.equal(LEVELS.length, 12);
  assert.equal(new Set(LEVELS.map((l) => l.en)).size, 12);
  assert.equal(new Set(LEVELS.map((l) => l.theme)).size, 12);
  for (const l of LEVELS) { assert.ok(l.ar && l.en && l.hint[0] && l.hint[1]); const a = layout(l); assert.ok(a.stops.length + a.photos.length + a.greets.length > 0, `level ${l.id}`); }
});

for (const easy of [false, true]) for (let i = 0; i < LEVELS.length; i++) {
  test(`level ${i + 1}${easy ? ' (easy)' : ''}: a careful driver arrives, and the trip is long`, () => {
    const { r, secs } = drive(i, easy);
    assert.equal(r.state, 'done', `stopped at ${Math.round(r.p.s)} of ${r.goal}`);
    assert.ok(secs >= 140, `too short: ${Math.round(secs)}s`);
    assert.ok(secs <= 420, `too long: ${Math.round(secs)}s`);
  });
}

test('a child who never brakes still arrives: nothing can be lost', () => {
  for (let i = 0; i < LEVELS.length; i++) {
    const r = new Trip({ level: i, easy: true, seed: 9 });
    for (let n = 0; n < 900 * 30 && r.state !== 'done'; n++) r.step(1 / 30);
    assert.equal(r.state, 'done', `level ${i + 1}`);
  }
});

test('saves: damaged or old data loads safely', () => {
  assert.equal(normalizeSave(null).unlocked, 1);
  assert.equal(normalizeSave({ unlocked: 99 }).unlocked, 12);
  assert.deepEqual(normalizeSave({ cars: ['arrow'], car: 'arrow' }).cars, ['striker', 'arrow']);
});
