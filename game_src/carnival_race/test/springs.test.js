// Depth backlog A.5: spring "boing" pads — a glowing pad you can drive over for a big, soft bounce (no points, nothing lost).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS, TRACK_SPRINGS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const i18nSrc = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

function raceOn(i) {
  return new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed: 6 });
}

/** Hold the throttle and step until a spring event appears (or a step budget runs out). */
function driveUntilSpring(race, maxSteps = 90) {
  for (let k = 0; k < maxSteps; k++) {
    race.step(1 / 60, { throttle: 1, steer: 0, item: false, trick: 0 });
    if (race.events.some((e) => e.type === 'spring')) return true;
  }
  return false;
}

test('every track has at least one spring pad with a valid fraction and side', () => {
  for (const tr of TRACKS) {
    const pads = TRACK_SPRINGS[tr.id];
    assert.ok(Array.isArray(pads) && pads.length >= 1, `${tr.id} has a spring pad`);
    for (const [f, side] of pads) {
      assert.ok(f > 0 && f < 1, `${tr.id} spring fraction in (0,1)`);
      assert.ok(Math.abs(side) <= 1, `${tr.id} spring side within track`);
      assert.ok(Array.isArray([f, side]) && [f, side].every(Number.isFinite), `${tr.id} spring numbers`);
    }
  }
});

test('a race builds spring pads from the data', () => {
  const race = raceOn(0); // pier spring at [0.58, 0.35]
  assert.equal(race.springs.length, 1);
  assert.ok(race.springs[0].s > 0 && race.springs[0].s < race.track.length);
  assert.ok(Number.isFinite(race.springs[0].x));
});

test('driving over a spring pad launches a big soft bounce and emits a spring event', () => {
  const race = raceOn(0);
  race.phase = 'race';
  const sp = race.springs[0];
  const c = race.player;
  c.s = race.track.wrap(sp.s - 3);
  c.x = sp.x;
  c.v = 15;
  c.h = 0; c.vh = 0;
  race.events.length = 0;
  const hit = driveUntilSpring(race);
  assert.ok(hit, 'a spring event was emitted while driving over the pad');
  const ev = race.events.find((e) => e.type === 'spring');
  assert.equal(ev.car, c.id, 'the event names the player');
  assert.ok(c.vh > 5, 'the car is launched upward (bigger than a ramp hop)');
  assert.ok(c.h > 0, 'the car is airborne right after the pad');
});

test('crossing the same spot far to the side does NOT trigger the pad', () => {
  const race = raceOn(0);
  race.phase = 'race';
  const sp = race.springs[0];
  const c = race.player;
  c.s = race.track.wrap(sp.s - 3);
  c.x = sp.x + 6; // well off the pad
  c.v = 15;
  c.h = 0; c.vh = 0;
  race.events.length = 0;
  const hit = driveUntilSpring(race, 20);
  assert.equal(hit, false, 'no spring event when driving beside the pad');
  assert.equal(race.events.some((e) => e.type === 'spring'), false);
});

test('the pad is drawn, wired into main, given a sound, translated and shown in the album', () => {
  assert.ok(world.includes('makeSpringPad'), 'world builds spring pads');
  assert.ok(world.includes('this.springObjs'), 'world keeps the pads for animation');
  assert.ok(world.includes('race.springs'), 'world reads the pads from the race');
  assert.ok(main.includes("case 'spring'"), "main handles the 'spring' event");
  assert.ok(main.includes("S.play('spring')"), 'main plays the spring sfx');
  assert.ok(audio.includes("case 'spring'"), 'audio has a spring sfx');
  assert.ok(/spring:\s*\[/.test(i18nSrc), 'spring label is translated');
  assert.ok(main.includes("spring: '🟢'"), 'album shows a spring moment card');
});

test('the spring is gentle: it never sets a spin-out and gives no ticket/star of its own', () => {
  const race = raceOn(0);
  race.phase = 'race';
  const sp = race.springs[0];
  const c = race.player;
  c.s = race.track.wrap(sp.s - 3);
  c.x = sp.x;
  c.v = 15;
  c.h = 0; c.vh = 0;
  const ticketsBefore = race.tickets.filter((t) => !t.live).length;
  driveUntilSpring(race);
  assert.equal(c.spin, 0, 'a spring never spins the car out');
  assert.equal(race.tickets.filter((t) => !t.live).length, ticketsBefore, 'the pad itself awards no tickets');
});
