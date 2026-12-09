// ROUND 2 item 2: the cosmetics shop — unlocked with funfair tickets ONLY, plus decals/trails/headlights/hats/horns.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PAINTS, HATS, TRAILS, HORNS, HEADLIGHTS, emptySave, normalizeSave, defaultLook, defaultCosmetics, buyCosmetic } from '../src/data.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const models = fs.readFileSync(new URL('../src/models.js', import.meta.url), 'utf8');
const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const i18nSrc = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

test('the cosmetic categories exist with ticket prices and free defaults', () => {
  for (const list of [PAINTS, HATS, TRAILS, HORNS, HEADLIGHTS]) {
    assert.ok(list.length >= 2);
    assert.ok(list.some((x) => (x.price || 0) === 0), 'each category has a free default');
    assert.ok(list.every((x) => Number.isFinite(x.price || 0)), 'prices are numbers');
  }
  // extra trail styles requested: stars / bubbles / hearts
  for (const id of ['stars', 'bubbles', 'hearts']) assert.ok(TRAILS.some((t) => t.id === id), `trail ${id}`);
  const d = defaultLook(), c = defaultCosmetics();
  assert.ok(d.paint === 'default' && d.hat === 'none' && d.trail === 'none' && d.horn === 'classic' && d.headlight === 'round');
  assert.deepEqual(c.paint, ['default']);
});

test('buying a cosmetic spends only tickets, never goes negative, and unlocks it', () => {
  const save = emptySave(); save.tickets = 500;
  assert.equal(buyCosmetic(save, 'paint', 'red'), true);
  assert.equal(save.tickets, 500 - PAINTS.find((p) => p.id === 'red').price);
  assert.ok(save.cosmetics.paint.includes('red'));
  assert.equal(buyCosmetic(save, 'paint', 'red'), false, 'cannot buy twice');
  save.tickets = 0;
  assert.equal(buyCosmetic(save, 'hat', 'crown'), false, 'cannot afford without tickets');
  assert.equal(save.tickets, 0, 'tickets never go negative');
  const gold = emptySave(); gold.tickets = 60;
  assert.equal(buyCosmetic(gold, 'trail', 'stars'), false, 'a 120-ticket item needs enough tickets');
});

test('save: cosmetics + look validate and require ownership on load', () => {
  const fresh = emptySave();
  assert.deepEqual(fresh.look, defaultLook());
  assert.deepEqual(fresh.cosmetics, defaultCosmetics());
  // owned + selected is kept
  const raw = { cosmetics: { paint: ['default', 'red'] }, look: { paint: 'red' }, tickets: 0 };
  const s = normalizeSave(raw);
  assert.ok(s.cosmetics.paint.includes('red'));
  assert.equal(s.look.paint, 'red', 'an owned selection is kept');
  // selecting an item you do NOT own falls back to a default
  const s2 = normalizeSave({ look: { paint: 'gold' }, tickets: 0 });
  assert.equal(s2.look.paint, 'default', 'unowned selection falls back');
  // unknown ids are filtered out
  const s3 = normalizeSave({ cosmetics: { paint: ['red', 'nope'] } });
  assert.ok(!s3.cosmetics.paint.includes('nope'));
});

test('the shop is a picture shop wired to tickets; the turntable previews the look', () => {
  assert.ok(main.includes('buyCosmetic'), 'uses buyCosmetic');
  assert.ok(main.includes("t('headlight')"), 'headlights category shown');
  assert.ok(main.includes('this.save.cosmetics'), 'reads owned cosmetics');
  assert.ok(main.includes('_applyLook'), 'applies the look to the car + turntable');
  assert.ok(models.includes('export function makeHat') && models.includes('export function makeWheelTrail'));
  for (const k of ['myLook', 'paint', 'hat', 'trail', 'horn', 'headlight']) assert.ok(new RegExp(`${k}:\\s*\\[`).test(i18nSrc), `${k} translated`);
  assert.ok(audio.includes('hornBeep'), 'horn sound exists');
});
