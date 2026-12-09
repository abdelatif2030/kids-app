// ROUND 3 item 3: visual wow — wet-ground reflection on the rain track, plus pinned checks that the
// other wow systems exist (glow bulbs, animated ferris + carousel, lanterns, fireworks, flags, varied crowd).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('the rainy track has a wet-ground reflection band, stilled under reduce-motion', () => {
  assert.ok(/function makeWetSheen\(/.test(world), 'wet-sheen builder exists');
  assert.ok(/if \(variant\.weather === 'rain'\) \{ this\.wetSheen = makeWetSheen/.test(world), 'added only for rain weather');
  assert.ok(/this\.wetSheen\.material\.opacity = reduceMotion \? 0\.14/.test(world), 'shimmer stilled for reduce-motion');
});

test('the wow stack is present: glow bulbs, animated ferris + carousel, lanterns, fireworks, flags, varied crowd', () => {
  assert.ok(world.includes('bulbs.setColorAt'), 'coloured lit bulbs along the road');
  assert.ok(world.includes('makeFerrisWheel') && /this\.wheels\.push/.test(world), 'ferris wheels');
  assert.ok(world.includes('makeCarousel') && /this\.carousels\.push/.test(world), 'carousels');
  assert.ok(/car\.userData\.turn\.rotation\.y = t \* 0\.5/.test(world), 'carousels turn');
  assert.ok(/w\.userData\.wheel\.rotation\.z = t \* 0\.12/.test(world), 'ferris wheels turn');
  assert.ok(world.includes('makeTrackLanternString'), 'lantern strings');
  assert.ok(world.includes('class Fireworks'), 'finish fireworks');
  assert.ok(/function makeFlag\(/.test(world), 'flags');
  assert.ok(/setColorAt\(placed, new THREE\.Color\(CROWD_COLS/.test(world), 'crowd wears varied colours (different clothes)');
});
