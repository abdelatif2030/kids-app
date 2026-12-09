// Extra backlog #3 (slice): a slow day/night cycle in relax drive (gentle, no flicker, reduce-motion safe).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('the world can tint sky, fog and lights for a day/night cycle', () => {
  assert.ok(world.includes('setDayNight(k)'), 'setDayNight method');
  assert.ok(world.includes('this._hemi') && world.includes('this._sun'), 'keeps light refs');
  assert.ok(world.includes('lerpColors'), 'tints colours smoothly');
  assert.ok(world.includes('this._dome'), 'tints the sky dome');
});

test('relax drive runs the cycle slowly and only in relax', () => {
  assert.ok(main.includes("this.raceMode === 'relax'"), 'only in relax');
  assert.ok(main.includes('setDayNight((race.time % 180)'), 'slow 3-minute cycle');
});
