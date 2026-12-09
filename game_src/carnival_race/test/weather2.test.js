// ROUND 4 item 2: weather & time — fireflies at night, on top of the existing day/night cycle, rain/snow and puddle slide.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('fireflies appear at night and drift (reduce-motion safe, low-tier skip)', () => {
  assert.ok(/function makeFireflies\(/.test(world), 'fireflies builder');
  assert.ok(/this\.fireflies\.visible = \(this\._dayNight \|\| 0\) > 0\.35/.test(world), 'visible only at night');
  assert.ok(/if \(this\.fireflies\.visible && !reduceMotion\)/.test(world), 'drift only when motion allowed');
  assert.ok(/if \(!\(quality && quality\.low\)\) \{ this\.fireflies = makeFireflies/.test(world), 'skipped on the low tier');
});

test('the day/night cycle, rain/snow weather and puddle soft-slide still exist', () => {
  assert.ok(world.includes('setDayNight(k)') && world.includes('this._dayNight = night'), 'day/night cycle');
  assert.ok(/this\.kind === 'snow'/.test(world) && /this\.kind === 'rain'/.test(world), 'rain + snow weather');
  const race = fs.readFileSync(new URL('../src/race.js', import.meta.url), 'utf8');
  assert.ok(/gripMul = this\._inPuddle\(c\.s\) \? 0\.55 : 1/.test(race), 'puddle soft slide');
  assert.ok(/setDayNight\(\(race\.time % 180\) \/ 180\)/.test(main), 'free-roam runs the cycle');
});
