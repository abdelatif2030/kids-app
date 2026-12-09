// ROUND 2 item 1a: a real rainbow shortcut — a ramp that hops the player PAST a stretch and lands safely (skips real distance).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS, TRACK_SHORTCUT } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const raceSrc = fs.readFileSync(new URL('../src/race.js', import.meta.url), 'utf8');
const i18nSrc = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

function raceOn(i) {
  return new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy: false, difficulty: 0, seed: 4 });
}

test('every track has a valid rainbow shortcut (at / side / len)', () => {
  for (const tr of TRACKS) {
    const sc = TRACK_SHORTCUT[tr.id];
    assert.ok(sc, `${tr.id} has a shortcut`);
    assert.ok(sc.at > 0 && sc.at < 1, `${tr.id} at in (0,1)`);
    assert.ok(Math.abs(sc.side) <= 1, `${tr.id} side within road`);
    assert.ok(sc.len > 0 && sc.len < 80, `${tr.id} len sane`);
  }
});

test('hitting the rainbow ramp skips real distance, then lands safely', () => {
  const race = raceOn(0);
  race.phase = 'race';
  const sc = race.shortcuts[0];
  assert.ok(sc, 'shortcut built from data');
  const c = race.player;
  c.s = race.track.wrap(sc.s - 3); c.x = sc.x; c.v = 15; c.h = 0; c.vh = 0;
  race.events.length = 0;
  const p0 = c.progress;
  let got = false;
  for (let k = 0; k < 90 && !got; k++) {
    race.step(1 / 60, { throttle: 1, steer: 0, item: false, trick: 0 });
    got = race.events.some((e) => e.type === 'shortcut');
  }
  assert.ok(got, 'a shortcut event fired');
  assert.ok(c.progress - p0 >= sc.len - 1, 'progress jumped by ~len (a real shortcut)');
  assert.ok(c.h > 0, 'the car is airborne right after (a hop)');
  // let it come down
  for (let k = 0; k < 120 && c.h > 0; k++) race.step(1 / 60, { throttle: 1, steer: 0, item: false, trick: 0 });
  assert.equal(c.h, 0, 'lands safely');
  assert.ok(Number.isFinite(c.s) && Number.isFinite(c.progress), 'no NaN');
});

test('the shortcut is player-only (AI rivals are never teleported) and is drawn/sounded/translated', () => {
  assert.ok(/if \(c\.isPlayer\) \{[\s\S]{0,400}this\.shortcuts/.test(raceSrc), 'shortcuts only run for the player');
  assert.ok(world.includes('makeRainbowShortcut'), 'world draws the rainbow shortcut');
  assert.ok(world.includes('race.shortcuts'), 'world reads shortcuts from the race');
  assert.ok(main.includes("case 'shortcut'"), 'main handles the shortcut event');
  assert.ok(audio.includes("case 'shortcut'"), 'audio has a shortcut sfx');
  assert.ok(/shortcut:\s*\[/.test(i18nSrc), 'shortcut label translated');
});
