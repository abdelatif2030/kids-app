// Invented child-visible: a big striped hot-air balloon drifting slowly across the sky (tier + reduce-motion aware).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('a hot-air balloon is built and added, skipped on the low tier', () => {
  assert.ok(/function makeHotAirBalloon\(/.test(world), 'balloon builder exists');
  assert.ok(/this\.hotAir = makeHotAirBalloon\(\)|this\.hotAir = null/.test(world) && /this\.hotAir = hb/.test(world), 'tracked on the world');
  assert.ok(/if \(!\(quality && quality\.low\)\) \{\s*const hb = makeHotAirBalloon\(\)/.test(world), 'skipped on the low tier');
});

test('it drifts slowly but is stilled under reduce-motion', () => {
  assert.ok(/this\.hotAir\.position\.x = b\.x \+ Math\.sin\(t \* 0\.06\) \* 40/.test(world), 'slow drift');
  assert.ok(/if \(reduceMotion\) this\.hotAir\.position\.copy\(b\);/.test(world), 'stilled for reduce-motion');
});
