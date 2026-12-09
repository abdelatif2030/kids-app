// Depth backlog A.5: rainbow boost pads — a glowing pad you can drive over for a long, sparkly forward boost (no points, nothing lost).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS, TRACK_RAINBOW } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const i18nSrc = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

function raceOn(i) {
  return new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed: 6 });
}

function driveUntil(race, type, maxSteps = 90) {
  for (let k = 0; k < maxSteps; k++) {
    race.step(1 / 60, { throttle: 1, steer: 0, item: false, trick: 0 });
    if (race.events.some((e) => e.type === type)) return true;
  }
  return false;
}

test('every track has at least one rainbow pad with a valid fraction and side', () => {
  for (const tr of TRACKS) {
    const pads = TRACK_RAINBOW[tr.id];
    assert.ok(Array.isArray(pads) && pads.length >= 1, `${tr.id} has a rainbow pad`);
    for (const [f, side] of pads) {
      assert.ok(f > 0 && f < 1, `${tr.id} rainbow fraction in (0,1)`);
      assert.ok(Math.abs(side) <= 1, `${tr.id} rainbow side within track`);
    }
  }
});

test('a race builds rainbow pads from the data', () => {
  const race = raceOn(0);
  assert.equal(race.rainbow.length, 1);
  assert.ok(race.rainbow[0].s > 0 && race.rainbow[0].s < race.track.length);
});

test('driving over a rainbow pad grants a forward boost and emits a rainbow event (no jump)', () => {
  const race = raceOn(0);
  race.phase = 'race';
  const rb = race.rainbow[0];
  const c = race.player;
  c.s = race.track.wrap(rb.s - 3);
  c.x = rb.x;
  c.v = 15;
  c.boost = 0; c.boostPower = 0; c.h = 0; c.vh = 0;
  race.events.length = 0;
  const hit = driveUntil(race, 'rainbow');
  assert.ok(hit, 'a rainbow event was emitted');
  assert.ok(c.boost > 0, 'the car gets a forward boost');
  assert.ok(c.boostPower >= 1.5, 'the boost is a strong one');
  assert.equal(c.h, 0, 'the rainbow pad does not launch a jump (unlike the spring)');
});

test('crossing beside the rainbow pad does NOT trigger it', () => {
  const race = raceOn(0);
  race.phase = 'race';
  const rb = race.rainbow[0];
  const c = race.player;
  c.s = race.track.wrap(rb.s - 3);
  c.x = rb.x + 6;
  c.v = 15; c.boost = 0; c.h = 0;
  race.events.length = 0;
  assert.equal(driveUntil(race, 'rainbow', 20), false);
});

test('the rainbow pad is drawn, wired into main, given a sound, translated and shown in the album', () => {
  assert.ok(world.includes('makeRainbowPad'), 'world builds rainbow pads');
  assert.ok(world.includes('this.rainbowObjs'), 'world keeps rainbow pads for animation');
  assert.ok(world.includes('race.rainbow'), 'world reads rainbow pads from the race');
  assert.ok(main.includes("case 'rainbow'"), "main handles the 'rainbow' event");
  assert.ok(main.includes("S.play('rainbow')"), 'main plays the rainbow sfx');
  assert.ok(audio.includes("case 'rainbow'"), 'audio has a rainbow sfx');
  assert.ok(/rainbow:\s*\[/.test(i18nSrc), 'rainbow label is translated');
  assert.ok(main.includes("rainbow: '🌈'"), 'album shows a rainbow moment card');
});
