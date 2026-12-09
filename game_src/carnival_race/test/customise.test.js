// Depth backlog A.2/x5: car customisation — paint / hat / wheel-trail / horn, all free and purely cosmetic.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PAINTS, HATS, TRAILS, HORNS, emptySave, normalizeSave, defaultLook } from '../src/data.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const models = fs.readFileSync(new URL('../src/models.js', import.meta.url), 'utf8');
const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const i18nSrc = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

test('the cosmetic lists exist and defaultLook is valid', () => {
  assert.ok(PAINTS.length >= 4 && HATS.length >= 3 && TRAILS.length >= 3 && HORNS.length >= 3);
  const d = defaultLook();
  assert.ok(PAINTS.some((x) => x.id === d.paint));
  assert.ok(HATS.some((x) => x.id === d.hat));
  assert.ok(TRAILS.some((x) => x.id === d.trail));
  assert.ok(HORNS.some((x) => x.id === d.horn));
  assert.ok(HORNS.every((h) => Number.isFinite(h.note) && h.note > 80), 'each horn has a pitch');
});

test('save: look defaults safely and validates each choice', () => {
  assert.deepEqual(emptySave().look, defaultLook(), 'fresh save has the default look');
  assert.deepEqual(normalizeSave(null).look, defaultLook(), 'no save -> default look');
  const chosen = { paint: 'red', hat: 'crown', trail: 'blue', horn: 'high' };
  assert.deepEqual(normalizeSave({ look: chosen }).look, chosen, 'a valid look is kept');
  const fixed = normalizeSave({ look: { paint: 'bogus', hat: 'nope', trail: 7, horn: 'zzz' } }).look;
  assert.deepEqual(fixed, defaultLook(), 'unknown values fall back safely');
  assert.deepEqual(normalizeSave({ tickets: 5 }).look, defaultLook(), 'an old save without look still loads');
});

test('models draw a hat and a wheel trail; main applies them to the car + turntable', () => {
  assert.ok(models.includes('export function makeHat'), 'makeHat exists');
  assert.ok(models.includes('export function makeWheelTrail'), 'makeWheelTrail exists');
  assert.ok(main.includes('_applyLook(m)'), 'player car gets the look applied');
  assert.ok(main.includes('this._applyLook(car)'), 'turntable preview gets the look applied');
});

test('the garage offers a My-look screen and a horn button, both wired', () => {
  assert.ok(main.includes('showLook()'), 'showLook screen exists');
  assert.ok(main.includes("t('myLook')"), 'garage button opens it');
  assert.ok(main.includes('_honkPlayer'), 'a player horn handler exists');
  assert.ok(main.includes("'aria-label': 'horn'"), 'a horn button is on the HUD');
  assert.ok(audio.includes('hornBeep'), 'audio exposes hornBeep');
  for (const k of ['myLook', 'paint', 'hat', 'trail', 'horn']) assert.ok(new RegExp(`${k}:\\s*\\[`).test(i18nSrc), `${k} is translated`);
});
