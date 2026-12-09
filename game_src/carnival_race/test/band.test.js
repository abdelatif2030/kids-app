// Invented child-visible: a roadside marching band that sways along (reduce-motion + low-tier aware).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('a marching band is built, placed and sways (reduce-motion safe, low-tier skip)', () => {
  assert.ok(/function makeBand\(/.test(world), 'band builder');
  assert.ok(/this\.band = makeBand\(\)/.test(world), 'created');
  assert.ok(/if \(!\(quality && quality\.low\)\) \{\s*this\.band = makeBand/.test(world), 'skipped on the low tier');
  assert.ok(/this\.band\.position\.x = this\.band\.userData\.bx \+ \(reduceMotion \? 0/.test(world), 'sways, still for reduce-motion');
});
