// Extra backlog #2: secrets to find — a golden ticket and a hidden mascot per track, and 12 collectable stickers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS, TRACK_SECRETS, STICKERS, normalizeSave, emptySave } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

function raceOn(i) {
  return new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed: 4 });
}

test('there are 12 collectable stickers, each with a silly Arabic caption', () => {
  assert.equal(STICKERS.length, 12);
  const ids = new Set(STICKERS.map((s) => s.id));
  assert.equal(ids.size, 12, 'sticker ids are unique');
  for (const s of STICKERS) assert.ok(s.ar && s.ar.length > 2 && s.emoji, `${s.id} has Arabic + emoji`);
});

test('every track has a golden ticket and a hidden mascot inside the lap', () => {
  for (const tr of TRACKS) {
    const sec = TRACK_SECRETS[tr.id];
    assert.ok(sec && sec.golden && sec.mascot, `${tr.id} secrets`);
    for (const spot of [sec.golden, sec.mascot]) {
      assert.ok(spot[0] > 0 && spot[0] < 1, `${tr.id} spot fraction`);
      assert.ok(Math.abs(spot[1]) <= 1, `${tr.id} side offset`);
    }
  }
});

test('driving over the golden ticket adds 10 and emits golden; the mascot emits mascot', () => {
  const g = raceOn(0);
  const gc = g.player; const gspot = g.goldens[0];
  gc.s = gspot.s; gc.x = gspot.x; gc.collected = 0; g.events.length = 0;
  g._pickups();
  assert.ok(gc.collected >= 10, 'golden gave 10 tickets');
  assert.ok(g.events.some((e) => e.type === 'golden'), 'golden event');

  const m = raceOn(0);
  const mc = m.player; const mspot = m.mascots[0];
  mc.s = mspot.s; mc.x = mspot.x; m.events.length = 0;
  m._pickups();
  assert.ok(m.events.some((e) => e.type === 'mascot'), 'mascot event');
  assert.equal(m.mascots[0].live, false, 'mascot consumed');
});

test('secrets/goldens persist safely and old saves default to empty', () => {
  assert.deepEqual(emptySave().secrets, []);
  assert.deepEqual(emptySave().goldens, []);
  const s = normalizeSave({ secrets: ['pier', 'pier', 5], goldens: ['stars'] });
  assert.deepEqual(s.secrets, ['pier']);
  assert.deepEqual(s.goldens, ['stars']);
});

test('world renders secrets and main awards the find stickers', () => {
  assert.ok(world.includes('this.goldenObjs') && world.includes('this.mascotObjs'), 'world draws secrets');
  assert.ok(main.includes("this._awardStickers(['first_golden'])"), 'golden sticker');
  assert.ok(main.includes("this._awardStickers(['first_secret'])"), 'secret sticker');
  assert.ok(main.includes('this.save.secrets.push(mid)'), 'remembers found mascots');
});
