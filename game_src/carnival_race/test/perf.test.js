// Extra backlog #13: performance round 2 — pooled/stable state over a long run, cheap stepping, and the tier hysteresis guard.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('long run keeps all pickup pools at a fixed size (no growth / leak)', () => {
  const race = new Race(new TrackPath(TRACKS[7]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 3, seed: 31, laps: 6 });
  const before = { boxes: race.boxes.length, tickets: race.tickets.length, goldens: race.goldens.length, mascots: race.mascots.length, fun: race.fun.length };
  const dt = 1 / 60; let t = 0;
  while (race.phase !== 'done' && t < 800) { race.step(dt, { throttle: 1, steer: race._ai(race.player, dt).steer, item: false, trick: 0 }); race.events.length = 0; t += dt; }
  assert.equal(race.phase, 'done');
  assert.deepEqual({ boxes: race.boxes.length, tickets: race.tickets.length, goldens: race.goldens.length, mascots: race.mascots.length, fun: race.fun.length }, before, 'pools do not grow');
});

test('stepping the simulation is cheap (headroom on a 60fps frame)', () => {
  const race = new Race(new TrackPath(TRACKS[8]), { racerId: 'raccoon', upgrades: {}, easy: false, difficulty: 4, seed: 3 });
  const dt = 1 / 60; const N = 3000;
  const t0 = process.hrtime.bigint();
  for (let i = 0; i < N && race.phase !== 'done'; i++) { race.step(dt, { throttle: 1, steer: race._ai(race.player, dt).steer, item: false, trick: 0 }); race.events.length = 0; }
  const perFrame = Number(process.hrtime.bigint() - t0) / 1e6 / N;
  // eslint-disable-next-line no-console
  console.log(`[perf] ~${perFrame.toFixed(4)} ms/frame (physics+AI)`);
  assert.ok(perFrame < 2, `cheap (${perFrame.toFixed(4)} ms/frame)`);
});

test('instancing + pooled particles + tier hysteresis are in place', () => {
  assert.ok(world.includes('InstancedMesh'), 'instanced draws');
  assert.ok((world.match(/glowPoints/g) || []).length >= 3, 'pooled point particles');
  assert.ok(main.includes('goodWindows'), 'quality raises only after good windows (hysteresis)');
  assert.ok(world.includes('quality.low') || world.includes('quality && quality.low'), 'low-end tier drops density');
});
