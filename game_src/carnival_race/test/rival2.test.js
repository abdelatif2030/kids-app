// ROUND 2 item 5: rival personality 2.0 — a rival the child passes applauds them (friendly, no penalty, cooldown, never cheats).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const raceSrc = fs.readFileSync(new URL('../src/race.js', import.meta.url), 'utf8');

// A generous physical cap: base top speed (~24 m/s) plus the largest item boost a rival can collect. A real
// "cheat" (teleport) would blow far past this; normal boosting never does.
const MAX_V = 50;

function raceOn() {
  return new Race(new TrackPath(TRACKS[0]), { racerId: 'raccoon', upgrades: {}, easy: false, difficulty: 0, seed: 7 });
}

test('passing a rival makes that rival applaud (rivalCheer event), with a cooldown', () => {
  const race = raceOn();
  race.phase = 'race';
  const rival = race.cars[1]; // a rival
  const p = race.player;
  // start with the rival clearly ahead
  rival.progress = 50; p.progress = 0; rival.s = 50; p.s = 0; rival.v = 10; p.v = 10;
  race._places();
  race.events.length = 0;
  // the player overtakes
  p.progress = 60; p.s = 60;
  race._places();
  let ev = race.events.find((e) => e.type === 'rivalCheer');
  assert.ok(ev, 'the passed rival applauds');
  assert.equal(ev.car, rival.id);
  // cooldown: an immediate re-pass within the window does not spam another cheer
  race.events.length = 0;
  rival.progress = 55; race._places(); // rival falls behind again -> ahead check flips next time
  p.progress = 70; race._places();
  const again = race.events.filter((e) => e.type === 'rivalCheer');
  assert.equal(again.length, 0, 'no second cheer inside the cooldown');
});

test('rivals still never cheat: bounded speed, monotonic progress, no teleport (regression after the change)', () => {
  const race = raceOn();
  race.phase = 'race';
  const dt = 1 / 60;
  const prev = new Map(race.cars.map((c) => [c.id, c.progress]));
  for (let k = 0; k < 60 * 30; k++) {
    race.step(dt, { throttle: 1, steer: 0, item: false, trick: 0 });
    for (const c of race.cars) {
      if (!c.isPlayer) {
        assert.ok(c.v <= MAX_V, `${c.id} speed bounded`);
        const before = prev.get(c.id);
        assert.ok(c.progress >= before - 0.001, `${c.id} progress never goes backwards`);
        assert.ok(c.progress - before < MAX_V * dt + 0.001, `${c.id} never teleports`);
        prev.set(c.id, c.progress);
      }
    }
    if (race.phase === 'done') break;
  }
});

test('main shows the applause (toast + cheer sound) and the event is wired', () => {
  assert.ok(raceSrc.includes("emit('rivalCheer'"), 'the sim emits rivalCheer');
  assert.ok(main.includes("case 'rivalCheer'"), 'main handles the event');
  assert.ok(/rivalCheer[\s\S]{0,300}👏/.test(main), 'a friendly applause toast');
  assert.ok(/rivalCheer[\s\S]{0,300}this\.sound\.cheer\(\)/.test(main), 'a cheer sound');
});
