// ROUND 4 item 4b: car life — the chosen hat wobbles as the car drives and on the turntable idle; light trails & per-car horns exist.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('the hat wobbles while driving and on the turntable', () => {
  assert.ok(/m\.userData\.hat = g/.test(main), 'hat ref kept');
  assert.ok(/hat\.rotation\.z = this\.reduceMotion \? 0 : Math\.sin\(tt \* 12 \+ c\.id\)/.test(main), 'hat wobbles while driving');
  assert.ok(/if \(th\) th\.rotation\.z = Math\.sin\(tt \* 2\.4\) \* 0\.18/.test(main), 'hat wobbles on the turntable');
  assert.ok(/this\._ttCar\.scale\.setScalar\(1\.6 \+ Math\.abs\(Math\.sin\(tt \* 3\)\) \* 0\.05\)/.test(main), 'happy idle scale-bounce');
});

test('the rest of the car life exists (light trails, per-car horns)', () => {
  assert.ok(main.includes('makeWheelTrail'), 'light/wheel trails');
  assert.ok(/HORNS|_honkPlayer|horn/.test(main), 'per-car horn');
});
