// Backlog A.3: six named, kid-friendly rivals with distinct personalities and a visible, text-only reaction.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { RACERS, PERSONALITIES, TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('there are twelve selectable racers, each with Arabic and English names', () => {
  assert.equal(RACERS.length, 12);
  for (const r of RACERS) { assert.ok(r.ar && r.en, `${r.id} has both names`); }
});

test('every rival has a full driving personality', () => {
  for (const r of RACERS) {
    const p = PERSONALITIES[r.id];
    assert.ok(p, `${r.id} has a personality`);
    for (const k of ['mass', 'careful', 'bold', 'bumper', 'mistake']) assert.equal(typeof p[k], 'number', `${r.id}.${k}`);
    assert.ok(p.mass >= 0.8 && p.mass <= 1.3, `${r.id} mass in a fair range`);
  }
});

test('a race still fields exactly six cars even with twelve racers to choose from', () => {
  const race = new Race(new TrackPath(TRACKS[0]), { racerId: 'lion', upgrades: {}, easy: true, difficulty: 0, seed: 1 });
  assert.equal(race.cars.length, 6);
  assert.equal(race.player.racer.id, 'lion');
  assert.ok(race.cars.every((c) => c.place === 0 || (c.place >= 1 && c.place <= 6)));
});

test('a rival bump shows the rival name (text/emoji only, no new voices)', () => {
  assert.ok(main.includes("const otherId = e.a === me ? e.b : e.a"), 'identifies the rival in a bump');
  assert.ok(main.includes('RACERS.find((x) => x.id === otherId)'), 'looks the rival up');
  assert.ok(main.includes('name(rr)'), 'shows the rival name');
});
