// Invented set piece: floating balloon bunches — cheerful, code-drawn, bobbing, off the racing line,
// skipped on the low tier and stilled under reduce-motion. Source-level guards (world.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('balloon bunches are built, placed off the road and skipped on the low tier', () => {
  assert.ok(/function makeBalloonBunch\(/.test(world), 'a balloon-bunch builder exists');
  assert.ok(world.includes('this.balloonBunches = []'), 'bunches tracked');
  assert.ok(/const nBB = quality && quality\.low \? 0 :/.test(world), 'skipped on the low tier');
  assert.ok(/farFromTrack\(track, x, z, 24\)/.test(world), 'placed far from the racing line');
});

test('balloons bob but stay still under reduce-motion', () => {
  assert.ok(/b\.position\.y = u\.by \+ \(reduceMotion \? 0/.test(world), 'bob gated by reduce-motion');
});
