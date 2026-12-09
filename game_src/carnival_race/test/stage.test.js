// Depth backlog A.10/x12: a dancing-crowd stage set piece (code-drawn, animated, skipped on the low tier).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('a dancing-crowd stage is built and placed as a set piece far from the road', () => {
  assert.ok(world.includes('function makeDanceStage'), 'world builds a dance stage');
  assert.ok(world.includes('this.danceStages'), 'world keeps the stages');
  assert.ok(world.includes('makeDanceStage()'), 'a stage is instantiated');
  assert.ok(/farFromTrack\(track, x, z, 46\)/.test(world), 'placed away from the track');
});

test('the stage has bobbing dancers animated in update(), and respects reduce-motion + low tier', () => {
  assert.ok(world.includes('userData.dancers'), 'dancers are stored for animation');
  assert.ok(/danceStages[\s\S]{0,300}d\.position\.y/.test(world), 'dancers bob in update()');
  assert.ok(world.includes('reduceMotion ? 0'), 'dancer motion is stilled for reduce-motion');
  assert.ok(world.includes('quality && quality.low ? 0 : 1'), 'stage is skipped on the low tier');
});

test('the stage is code-drawn (no image files)', () => {
  // the whole makeDanceStage body should not reference any loaded texture/url
  const body = world.slice(world.indexOf('function makeDanceStage'), world.indexOf('function makeDanceStage') + 2200);
  assert.ok(!/TextureLoader|\.webp|\.png|https?:\/\//.test(body), 'stage art is drawn in code');
});
