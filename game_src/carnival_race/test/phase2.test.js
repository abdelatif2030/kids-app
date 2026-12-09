// Phase 2 (v2): the living world. world.js builds canvas textures at module scope (not node-importable), so the
// scene systems are pinned at source level — same pattern as dressing.test.js. The per-track weather data is checked
// straight from the source array.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const models = fs.readFileSync(new URL('../src/models.js', import.meta.url), 'utf8');

test('living world: crowd, weather, birds, carousel and water sheen systems exist', () => {
  assert.ok(world.includes('class Crowd'), 'crowd system');
  assert.ok(world.includes('class Weather'), 'weather particles');
  assert.ok(world.includes('function makeBirds'), 'birds');
  assert.ok(world.includes('function makeCarousel'), 'animated carousel');
  assert.ok(world.includes('function makeWaterSheen'), 'moving water sheen');
  assert.ok(world.includes('class Fireworks'), 'finish fireworks still present');
});

test('per-track weather: all 10 sky variants declare a weather, with real rain and snow somewhere', () => {
  const start = world.indexOf('export const TRACK_VARIANTS');
  const block = world.slice(start, world.indexOf('];', start));
  const rows = block.match(/weather:\s*'[a-z]+'/g) || [];
  assert.equal(rows.length, 10, 'one weather per track variant');
  const allowed = new Set(['clear', 'stars', 'rain', 'snow', 'petals']);
  for (const r of rows) {
    const w = r.split("'")[1];
    assert.ok(allowed.has(w), `weather "${w}" is a known kind`);
  }
  assert.ok(block.includes("weather: 'rain'"), 'at least one rainy track');
  assert.ok(block.includes("weather: 'snow'"), 'at least one snowy track');
});

test('living world is wired into every track and animated each frame with camera + reduce-motion', () => {
  const worldCls = world.slice(world.indexOf('export class World'));
  assert.ok(worldCls.includes('new Crowd(track, quality)'), 'crowd added to the world');
  assert.ok(worldCls.includes('new Weather(variant.weather'), 'weather chosen per track variant');
  assert.ok(worldCls.includes('makeBirds(c)'), 'birds added');
  assert.ok(worldCls.includes('makeCarousel()'), 'carousel added');
  // update loop animates them and receives the camera + reduce-motion flag
  assert.ok(worldCls.includes('update(dt, camera, reduceMotion)'), 'update takes camera + reduceMotion');
  assert.ok(worldCls.includes('this.crowd.update(dt, this.race.player.s'), 'crowd reacts to the player');
  assert.ok(worldCls.includes('this.weather.update(dt, camera.position)'), 'weather follows the camera');
  assert.ok(main.includes('r.world.update(dt, this.camera, this.reduceMotion)'), 'main passes camera + reduceMotion');
});

test('cars carry a cheap fake contact shadow so they sit on the road', () => {
  assert.ok(models.includes('export function groundShadow('), 'groundShadow helper');
  assert.ok(models.includes('export function shadowTexture('), 'shadow texture');
  assert.ok(main.includes('groundShadow(3.6)'), 'each car gets a shadow');
});
