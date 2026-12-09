// Extra backlog B.2/x6: two-player — two human cars driven by two independent inputs (couch co-op, one shared camera).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const i18nSrc = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

function twoRace() {
  return new Race(new TrackPath(TRACKS[0]), { racerId: 'raccoon', upgrades: {}, easy: false, difficulty: 0, seed: 5, twoPlayer: true, p2RacerId: 'bunny' });
}

test('a two-player race has two human cars plus rivals (5 cars), both flagged', () => {
  const race = twoRace();
  assert.equal(race.cars.length, 5, 'two humans + three rivals');
  assert.equal(race.player.isPlayer, true, 'car 0 is player 1');
  assert.ok(race.p2car, 'a second human car exists');
  assert.equal(race.p2car.isP2, true, 'car 1 is player 2');
  assert.equal(race.p2car.isPlayer, false, 'player 2 is not the primary player');
});

test('the two humans are driven by independent inputs', () => {
  const race = twoRace();
  race.phase = 'race';
  const p1 = race.player, p2 = race.p2car;
  p1.s = p2.s = 20; p1.x = -1.5; p2.x = 1.5; p1.v = p2.v = 10; p1.lap = p2.lap = 0;
  const p1x0 = p1.x, p2x0 = p2.x, p1p0 = p1.progress, p2p0 = p2.progress;
  for (let i = 0; i < 60; i++) {
    race.step(1 / 60, { throttle: 1, steer: 0, item: false, trick: 0 }, { throttle: 1, steer: 1, item: false, trick: 0 });
  }
  assert.ok(p1.progress - p1p0 > 0 && p2.progress - p2p0 > 0, 'both humans drive forward');
  assert.ok((p2.x - p2x0) > (p1.x - p1x0) + 1, 'player 2 steers right on their own input, independent of player 1');
});

test('a solo (non-two) race is unaffected: exactly the usual field', () => {
  const race = new Race(new TrackPath(TRACKS[0]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed: 1 });
  assert.equal(race.cars.length, 6, 'default field stays 6');
  assert.equal(race.p2car, null, 'no second car by default');
});

test('main wires two-player: menu button, second input, shared camera, i18n', () => {
  assert.ok(main.includes("this.startMode('two')"), 'a two-player button exists');
  assert.ok(main.includes("mode === 'two'"), 'two mode handled');
  assert.ok(main.includes('twoPlayer: two'), 'passed to the race');
  assert.ok(main.includes('_readInput2'), 'reads a second input');
  assert.ok(main.includes('race.step(dt, ctl, ctl2)'), 'steps with both inputs');
  assert.ok(main.includes('_placeCameraTwo'), 'frames both cars with one camera');
  assert.ok(/two:\s*\[/.test(i18nSrc), 'two label translated');
});
