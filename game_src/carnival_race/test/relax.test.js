// Extra backlog #8 (slice): solo "relax drive" — no rivals, just the child and the funfair.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('a solo race has only the player and still finishes with place 1', () => {
  const race = new Race(new TrackPath(TRACKS[0]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed: 9, solo: true, laps: 2 });
  assert.equal(race.cars.length, 1, 'no rivals in relax');
  assert.equal(race.player.isPlayer, true);
  const dt = 1 / 60; let t = 0;
  while (race.phase !== 'done' && t < 400) { race.step(dt, { throttle: 1, steer: 0, item: false, trick: 0 }); race.events.length = 0; t += dt; }
  assert.equal(race.phase, 'done');
  assert.equal(race.result.place, 1);
});

test('main offers a relax mode, passes solo + long laps, and the HUD shows the real field size', () => {
  assert.ok(main.includes("this.startMode('relax')"), 'relax button');
  assert.ok(main.includes("mode === 'relax'"), 'relax handled');
  assert.ok(/const solo = mode === 'relax' \|\| mode === 'roam'/.test(main), 'solo for relax (and roam)');
  assert.ok(main.includes('solo ? 99') || /\(mode === 'relax' \|\| mode === 'roam'\) \? 99/.test(main), 'relax is effectively endless');
  assert.ok(main.includes('num(this.r.race.cars.length)'), 'HUD place uses the real car count');
});
