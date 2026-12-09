// Backlog A.5: the ticket-magnet power-up (soft, reward-friendly). Pure simulation.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race, ITEMS } from '../src/race.js';

function raceOn(i) {
  const track = new TrackPath(TRACKS[i]);
  return new Race(track, { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: TRACKS[i].difficulty, seed: 5 });
}

test('magnet is one of the item types and every roll stays a valid item', () => {
  assert.ok(ITEMS.includes('magnet'), 'magnet is an item');
  const race = raceOn(0);
  for (let i = 0; i < 200; i++) {
    const it = race._rollItem(race.player);
    assert.ok(ITEMS.includes(it), `rolled a known item (${it})`);
  }
});

test('using the magnet sets a timed aura and emits a magnet event', () => {
  const race = raceOn(0);
  const c = race.player;
  c.item = 'magnet';
  race.events.length = 0;
  race._useItem(c);
  assert.equal(c.magnet, 4);
  assert.equal(c.item, null);
  assert.ok(race.events.some((e) => e.type === 'magnet'), 'magnet event emitted');
});

test('the magnet widens ticket pickup; without it the same ticket is out of reach', () => {
  const race = raceOn(0);
  const c = race.player;
  c.s = 100;
  c.x = 0;
  c.collected = 0;
  c.magnet = 0;
  race.tickets = [{ s: 104, x: 3, live: true }];
  race._pickups();
  assert.equal(c.collected, 0, 'a ticket 4 m ahead / 3 m to the side is not picked up by hand');

  c.magnet = 4;
  race.tickets = [{ s: 104, x: 3, live: true }];
  race._pickups();
  assert.equal(c.collected, 1, 'the magnet pulls it in');
  assert.equal(race.tickets[0].live, false);
});
