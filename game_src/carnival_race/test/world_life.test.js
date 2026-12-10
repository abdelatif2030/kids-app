// ROUND 4 item 1: world life — vendors, a little train, a boat, and pedestrians who jump/wave as you pass.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('vendors, a train and a boat exist and are placed (skipped on the low tier)', () => {
  assert.ok(/function makeVendor\(/.test(world) && /function makeTrain\(/.test(world) && /function makeBoat\(/.test(world), 'builders exist');
  assert.ok(/this\.train = makeTrain\(\)/.test(world) && /this\.boat = makeBoat\(\)/.test(world), 'train + boat created');
  assert.ok(/this\.vendors\.push\(v\)/.test(world), 'vendors placed');
  assert.ok(/if \(!\(quality && quality\.low\)\) \{\s*for \(const \[k, a\] of/.test(world), 'skipped on the low tier');
});

test('the train shuttles, the boat drifts, and pedestrians jump when near (reduce-motion safe)', () => {
  assert.ok(/this\.train\.position\.x = this\.train\.userData\.bx \+ \(reduceMotion \? 0 : Math\.sin\(t \* 0\.12\)/.test(world), 'train shuttles');
  assert.ok(/this\.boat\.position\.z = this\.boat\.userData\.bz \+ \(reduceMotion \? 0 : Math\.sin\(t \* 0\.03\)/.test(world), 'boat drifts');
  assert.ok(/const jump = \(!reduceMotion && near\) \? Math\.max\(0, Math\.sin\(t \* 5 \+ it\.phase\)\) \* 1\.0 : 0/.test(world), 'crowd jumps when near (ROUND 6: bigger)');
});
