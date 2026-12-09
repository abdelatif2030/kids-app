// Extra backlog #6 (slice): friendly "follow the leader" — rivals hang back, nobody wins or loses.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('follow mode: rivals are gentle and the race still finishes', () => {
  const race = new Race(new TrackPath(TRACKS[0]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed: 2, follow: true });
  assert.equal(race.follow, true);
  const rivals = race.cars.filter((c) => !c.isPlayer);
  assert.ok(rivals.length >= 1 && rivals.every((c) => c.skill <= 0.7), 'rivals drive gently');
  const dt = 1 / 60; let t = 0;
  while (race.phase !== 'done' && t < 500) { race.step(dt, { throttle: 1, steer: race._ai(race.player, dt).steer, item: false, trick: 0 }); race.events.length = 0; t += dt; }
  assert.equal(race.phase, 'done');
});

test('main offers follow mode with a no-loser results title', () => {
  assert.ok(main.includes("this.startMode('follow')"), 'follow button');
  assert.ok(main.includes("follow: mode === 'follow'"), 'follow passed to the race');
  assert.ok(main.includes("t('followDone')"), 'no-loser results title');
});
