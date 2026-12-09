// ROUND 5f — decals: a new cosmetic layer (stripes / dots / star) drawn on the car (A.2 "decals/patterns" TODO).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { DECALS, defaultLook, defaultCosmetics, normalizeSave, emptySave, buyCosmetic, cosmeticList } from '../src/data.js';
import { makeDecal } from '../src/models.js';

test('DECALS are bilingual and registered as a cosmetic category', () => {
  for (const d of DECALS) assert.ok(d.ar && d.en, `${d.id} bilingual`);
  assert.deepEqual(cosmeticList('decal').map((x) => x.id), DECALS.map((x) => x.id));
  assert.equal(defaultLook().decal, 'none');
  assert.deepEqual(defaultCosmetics().decal, ['none']);
});

test('a bought decal is owned, equipped and survives reload; tampered decals are stripped', () => {
  const s = emptySave();
  s.tickets = 200;
  assert.ok(buyCosmetic(s, 'decal', 'stripes'), 'bought with tickets');
  assert.ok(s.cosmetics.decal.includes('stripes'));
  s.look.decal = 'stripes';
  const n = normalizeSave(JSON.parse(JSON.stringify(s)));
  assert.ok(n.cosmetics.decal.includes('stripes'), 'ownership persists');
  assert.equal(n.look.decal, 'stripes', 'equipped decal persists');
  const t = normalizeSave({ cosmetics: { decal: ['hack'] }, look: { decal: 'hack' } });
  assert.ok(!t.cosmetics.decal.includes('hack'), 'unknown decal removed');
  assert.equal(t.look.decal, 'none', 'cannot equip an unknown decal');
});

test('makeDecal builds a non-empty group for each drawn decal', () => {
  for (const id of ['stripes', 'dots', 'star']) {
    const g = makeDecal(id);
    assert.ok(g && g.children.length >= 1, id);
  }
});

test('main draws the chosen decal and the shop lists DECALS', () => {
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const i18n = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');
  assert.ok(main.includes('makeDecal(look.decal)'), 'main draws the decal');
  assert.ok(main.includes('pick(DECALS,'), 'shop lists the decals');
  assert.ok(/decal:\s*\[/.test(i18n), 'i18n has the decal label');
});
