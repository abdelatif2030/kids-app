// Extra backlog A.4/x3: a "free roam" mode — solo driving with no lap pressure, day→night, tickets to collect.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const i18nSrc = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

test('main offers a free-roam mode: solo, endless, day/night, no lap pill', () => {
  assert.ok(main.includes("this.startMode('roam')"), 'a roam button exists');
  assert.ok(main.includes("mode === 'relax' || mode === 'roam'"), 'roam shares the solo path');
  assert.ok(/\(mode === 'relax' \|\| mode === 'roam'\) \? 99/.test(main), 'roam is endless (99 laps)');
  assert.ok(main.includes("this.raceMode === 'relax' || this.raceMode === 'roam'"), 'roam runs the day/night cycle');
  assert.ok(main.includes("this.raceMode === 'roam') this.hud.lap.style.display = 'none'"), 'roam hides the lap counter');
  assert.ok(/roam:\s*\[/.test(i18nSrc), 'roam label is translated');
});

test('a solo endless race (the roam engine path) has one car, 99 laps, and keeps going', () => {
  const race = new Race(new TrackPath(TRACKS[0]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed: 3, solo: true, laps: 99 });
  assert.equal(race.cars.length, 1, 'no rivals in free roam');
  assert.equal(race.laps, 99, 'endless');
  race.phase = 'race';
  for (let i = 0; i < 120; i++) race.step(1 / 60, { throttle: 1, steer: 0, item: false, trick: 0 });
  assert.equal(race.phase, 'race', 'still roaming, never auto-finished');
  assert.equal(race.player.place, 1, 'always place 1 with no rivals');
});
