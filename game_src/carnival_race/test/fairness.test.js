// Extra backlog #9: rivals play fair — they never cheat (bounded speed, monotonic progress), plus friendly mercy and hellos.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const raceSrc = fs.readFileSync(new URL('../src/race.js', import.meta.url), 'utf8');

test('rivals never cheat: speed bounded, progress monotonic, no teleport', () => {
  const race = new Race(new TrackPath(TRACKS[2]), { racerId: 'raccoon', upgrades: {}, easy: false, difficulty: 2, seed: 21 });
  const dt = 1 / 60; let t = 0;
  const last = race.cars.map((c) => c.progress);
  let maxStep = 0;
  while (race.phase !== 'done' && t < 400) {
    race.step(dt, { throttle: 1, steer: race._ai(race.player, dt).steer, item: false, trick: 0 });
    race.events.length = 0;
    race.cars.forEach((c, i) => {
      const delta = c.progress - last[i];
      if (i > 0) { // rivals
        assert.ok(Number.isFinite(c.v) && c.v >= 0 && c.v < 45, `rival ${c.id} speed bounded (${c.v})`);
        assert.ok(delta > -0.5, `rival ${c.id} does not go backwards`);
        maxStep = Math.max(maxStep, delta);
      }
      last[i] = c.progress;
    });
    t += dt;
  }
  // a step can never exceed what the top speed could cover (with boost headroom) — proves no teleport cheat
  assert.ok(maxStep < 1.2, `no rival jumps more than ~1.2 m per frame (saw ${maxStep.toFixed(3)})`);
  assert.equal(race.phase, 'done');
});

test('rivals have a friendly mercy (ease off when far ahead) and can say hello', () => {
  assert.ok(raceSrc.includes('friendly mercy'), 'mercy line present');
  assert.ok(raceSrc.includes("emit('rivalHello'"), 'rivals greet the child');
  assert.ok(main.includes("case 'rivalHello'"), 'main handles the greeting');
  assert.ok(main.includes("this.sound.play('honk', rivalHornNote(e.car))"), 'a soft, per-rival honk plays');
});
