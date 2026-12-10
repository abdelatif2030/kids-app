// ROUND 6 item 4 — Garage 2.0: a 12-pattern paint editor (plus "none"), turntable sparkle, decals applied to the car.
// (Car-wash mini-moment and on-body stickers are noted PARTIAL in V2_CHECKLIST.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { DECALS } from '../src/data.js';
import { makeDecal } from '../src/models.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('12 paint patterns (plus none), all bilingual', () => {
  assert.equal(DECALS.length, 13, 'none + 12 patterns');
  const drawn = DECALS.filter((d) => d.id !== 'none');
  assert.equal(drawn.length, 12, '12 patterns');
  assert.equal(new Set(DECALS.map((d) => d.id)).size, 13, 'ids distinct');
  for (const d of DECALS) assert.ok(d.ar && d.en, `${d.id} bilingual`);
});

test('makeDecal draws a non-empty group for every pattern', () => {
  for (const d of DECALS.filter((x) => x.id !== 'none')) {
    const g = makeDecal(d.id);
    assert.ok(g && g.children.length >= 1, `${d.id} draws something`);
  }
});

test('garage: turntable sparkle + shop lists all decals + applied to the car', () => {
  assert.ok(main.includes('_ttSparkle()'), 'sparkle effect exists');
  assert.ok(main.includes('this._ttSparkle()'), 'sparkle called on the preview');
  assert.ok(main.includes('pick(DECALS,'), 'shop lists the patterns');
  assert.ok(main.includes('makeDecal(look.decal)'), 'chosen pattern drawn on the car');
});
