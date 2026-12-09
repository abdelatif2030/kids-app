// ROUND 3 item 1: driving-feel measurement — records speed, grip and bump-response curves and asserts
// them against the targets documented in V2_DECISIONS.md. Prints the numbers so a human can compare.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const mk = (i, seed) => new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: TRACKS[i].difficulty, seed });

test('speed curve: accelerates to driving speed (target: >15 m/s after the countdown)', () => {
  const race = mk(0, 1);
  const dt = 1 / 60; const samples = [];
  for (let k = 0; k < 420; k++) {
    race.step(dt, { throttle: 1, steer: 0, item: false, trick: 0 }); race.events.length = 0;
    if (k % 60 === 0) samples.push({ t: +(k * dt).toFixed(1), v: +race.player.v.toFixed(2) });
  }
  // eslint-disable-next-line no-console
  console.log('[feel:speed]', JSON.stringify(samples), 'final', race.player.v.toFixed(2));
  const tail = samples.filter((s) => s.v > 0.5).map((s) => s.v);
  for (let i = 1; i < tail.length; i++) assert.ok(tail[i] >= tail[i - 1] - 0.8, 'speed rises once rolling');
  assert.ok(race.player.v > 15, `reaches driving speed (got ${race.player.v.toFixed(1)})`);
});

test('grip curve: a hard steer produces lateral slide that is finite and recoverable', () => {
  const race = mk(0, 2); race.phase = 'race';
  const p = race.player; p.v = 18; p.x = 0;
  const dt = 1 / 60; let maxVx = 0;
  for (let k = 0; k < 30; k++) { race.step(dt, { throttle: 1, steer: 1, item: false, trick: 0 }); race.events.length = 0; maxVx = Math.max(maxVx, Math.abs(p.vx)); }
  const slip = Math.abs(p.slip || 0);
  for (let k = 0; k < 30; k++) { race.step(dt, { throttle: 1, steer: 0, item: false, trick: 0 }); race.events.length = 0; }
  // eslint-disable-next-line no-console
  console.log('[feel:grip] maxLateralSlide=', maxVx.toFixed(2), 'slip=', slip.toFixed(2), 'finite=', Number.isFinite(p.vx) && Number.isFinite(p.v));
  assert.ok(Number.isFinite(p.vx) && Number.isFinite(p.v) && Number.isFinite(p.s), 'state is finite');
  assert.ok(maxVx > 0.2, 'a hard steer actually moves the car sideways (grip/slide present)');
});

test('bump response: visible squash + hop, lighter car rebounds more, event carries power', () => {
  const race = mk(0, 3); race.phase = 'race';
  const a = race.player, b = race.cars[1];
  a.s = 100; b.s = 100; a.x = 0; b.x = 1.5; a.v = 12; b.v = 6; a.mass = 1; b.mass = 2;
  race.events.length = 0;
  race._bumps();
  const ev = race.events.find((e) => e.type === 'bump');
  // eslint-disable-next-line no-console
  console.log('[feel:bump] a.bump=', a.bump.toFixed(2), 'a.kick=', a.kick.toFixed(2), 'b.kick=', b.kick.toFixed(2), 'a.vbounce=', a.vbounce.toFixed(2), 'power=', ev && ev.power);
  assert.ok(a.bump >= 1 && b.bump >= 1, 'both cars squash visibly (bump >= 1)');
  assert.ok(a.vbounce > 0 && b.vbounce > 0, 'both cars hop');
  assert.ok(Math.abs(a.kick) > Math.abs(b.kick), 'the lighter car is spun/shoved more than the heavier');
  assert.ok(ev && ev.power > 0, 'the bump event carries a power value for the camera nudge');
});
