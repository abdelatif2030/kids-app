// Invented child-visible: a finish-line marshal waving a checkered flag (reduce-motion + low-tier aware).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('a finish marshal with a checkered flag is built and placed', () => {
  assert.ok(/function makeMarshal\(/.test(world), 'marshal builder');
  assert.ok(/this\.marshal = makeMarshal\(\)/.test(world), 'created');
  assert.ok(/track\.world\(2\.5, -\(track\.width \/ 2 \+ 2\.4\), 0\)/.test(world), 'placed beside the line');
  assert.ok(/if \(!\(quality && quality\.low\)\) \{\s*this\.marshal = makeMarshal/.test(world), 'skipped on the low tier');
});

test('the flag waves, stilled under reduce-motion', () => {
  assert.ok(/this\.marshal\.userData\.flag\.rotation\.z = reduceMotion \? 0\.3 : 0\.3 \+ Math\.sin\(t \* 6\) \* 0\.5/.test(world), 'flag waves');
});
