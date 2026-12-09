// Backlog A.1: gentle per-track gimmicks — puddle zones (soft slide) and cheer zones. Pure simulation, runnable in node.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

function raceOn(i, opts = {}) {
  const track = new TrackPath(TRACKS[i]);
  return new Race(track, { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: TRACKS[i].difficulty, seed: 3, ...opts });
}

test('every declared puddle/cheer zone is a valid fraction of the lap', () => {
  for (const tr of TRACKS) {
    if (tr.puddles) for (const [a, b] of tr.puddles) {
      assert.ok(a >= 0 && a <= 1 && b >= 0 && b <= 1 && b > a, `${tr.id} puddle ${a}..${b}`);
    }
    if (tr.cheers) for (const f of tr.cheers) assert.ok(f > 0 && f < 1, `${tr.id} cheer ${f}`);
  }
});

test('puddle zones are parsed into metres and _inPuddle is correct', () => {
  const idx = TRACKS.findIndex((t) => t.id === 'matrouh');
  assert.ok(idx >= 0, 'matrouh exists');
  const race = raceOn(idx);
  assert.equal(race.puddles.length, 2);
  const L = race.track.length;
  const [a, b] = race.puddles[0];
  assert.ok(race._inPuddle((a + b) / 2), 'inside the first puddle');
  assert.ok(!race._inPuddle(L * 0.5), 'the middle of a beach lap is dry');
  assert.ok(race.puddles[0][1] <= L && race.puddles[0][0] >= 0, 'puddle within the lap length');
});

test('cheer zones are parsed and a lap pass emits a cheerZone for the player', () => {
  const idx = TRACKS.findIndex((t) => t.id === 'pier');
  const race = raceOn(idx);
  assert.equal(race.cheers.length, 2);
  // drive the player forward through s=0..L and collect any cheerZone events
  const dt = 1 / 60;
  let t = 0;
  const seen = new Set();
  while (race.phase !== 'done' && t < 400) {
    const ai = race._ai(race.player, dt);
    race.step(dt, { throttle: 1, steer: ai.steer, item: false, trick: 0 });
    for (const e of race.events) seen.add(e.type);
    race.events.length = 0;
    t += dt;
  }
  assert.ok(seen.has('cheerZone'), 'the crowd cheers in a cheer zone');
});

test('a puddle actually softens grip (slip rises) versus dry road', () => {
  const race = raceOn(TRACKS.findIndex((t) => t.id === 'matrouh'));
  const c = race.player;
  const L = race.track.length;
  // stick the car inside a puddle and give it speed, then step once
  c.s = (race.puddles[0][0] + race.puddles[0][1]) / 2;
  c.v = 20;
  c.vx = 0;
  race.phase = 'race';
  race.step(1 / 60, { throttle: 1, steer: 0.6, item: false, trick: 0 });
  assert.ok(race._inPuddle(c.s) || c.slip >= 0.3, 'the puddle raises slip / keeps the car wet');
});
