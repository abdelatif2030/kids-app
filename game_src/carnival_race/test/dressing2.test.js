// ROUND 2 item 7: visual depth — waving flags/banners that respect the quality tier and reduce-motion,
// alongside the existing bloom/lanterns/fog/fireworks/water-sheen stack. Source-level guards (world.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('waving flags/banners are built and animated', () => {
  assert.ok(/function makeFlag\(/.test(world), 'a flag builder exists');
  assert.ok(world.includes('this.flags = []'), 'flags tracked on the world');
  assert.ok(/userData\.strips/.test(world), 'cloth strips stored per flag');
  assert.ok(/strips\[i\]\.rotation\.x = reduceMotion \? 0/.test(world), 'cloth waves, stilled under reduce-motion');
});

test('flags respect the quality tier and stay well off the racing line', () => {
  assert.ok(/const nFlag = quality && quality\.low \? 0 :/.test(world), 'skipped on the low tier (30 fps floor)');
  assert.ok(/farFromTrack\(track, x, z, 22\)/.test(world), 'placed far from the road');
});

test('the rest of the depth stack is present (bloom, lanterns, fog, fireworks, water sheen)', () => {
  assert.ok(world.includes('Fireworks'), 'finish fireworks');
  assert.ok(world.includes('makeTrackLanternString'), 'hanging lantern strings');
  assert.ok(/new THREE\.Fog\(/.test(world), 'depth fog');
  assert.ok(world.includes('makeWaterSheen'), 'water sheen (cheap reflection)');
  assert.ok(/glow\(/.test(world), 'glow / bloom-lite bulbs');
});
