// Extra backlog #4: interactive funfair spots (bell / fountain / bubbles) — drive-through soft events.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS, TRACK_FUN } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const audio = fs.readFileSync(new URL('../src/audio.js', import.meta.url), 'utf8');
const KINDS = new Set(['bell', 'fountain', 'bubbles']);

function raceOn(i) {
  return new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed: 6 });
}

test('every track has at least one fun spot with a valid kind and position', () => {
  for (const tr of TRACKS) {
    const zones = TRACK_FUN[tr.id];
    assert.ok(Array.isArray(zones) && zones.length >= 1, `${tr.id} has a fun spot`);
    for (const z of zones) {
      assert.ok(KINDS.has(z.kind), `${tr.id} kind ${z.kind}`);
      assert.ok(z.at[0] > 0 && z.at[0] < 1, `${tr.id} fraction`);
      assert.ok(Math.abs(z.at[1]) <= 1, `${tr.id} side`);
    }
  }
});

test('driving through a spot emits a fun event and then cools down', () => {
  const race = raceOn(0); // pier: bell at [0.34, 0.6]
  assert.equal(race.fun.length, 2);
  const c = race.player; const z = race.fun[0];
  c.s = z.s; c.x = z.x; race.events.length = 0;
  race._pickups(1 / 60);
  const ev = race.events.find((e) => e.type === 'fun');
  assert.ok(ev, 'fun event emitted');
  assert.equal(ev.kind, 'bell');
  assert.ok(z.cd > 0, 'spot is on cooldown');
});

test('world draws the spots and main/audio handle the three kinds', () => {
  assert.ok(world.includes('this.funObjs'), 'world draws fun spots');
  assert.ok(main.includes("case 'fun'"), 'main handles fun events');
  for (const k of ['bell', 'splash', 'bubbles']) assert.ok(audio.includes(`case '${k}'`), `audio has ${k} sfx`);
});
