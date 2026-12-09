// ROUND 2 quality loop, round 7: a child's save must survive a reload exactly. A fully-populated save,
// once normalised and JSON round-tripped, must be identical (idempotent) and keep every progress field.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSave, STICKERS, TRACK_COUNT } from '../src/data.js';

test('a fully-populated save round-trips through normalizeSave + JSON without losing progress', () => {
  const raw = {
    tickets: 4321, unlocked: 5, selected: 'cat', owned: ['raccoon', 'cat', 'fox'],
    cameraView: 'high', reduceMotion: true, bigText: true, volume: 'loud', steerAssist: 'light',
    difficulty: 'challenge', tutorialDone: true,
    secrets: ['pier', 'stars'], goldens: ['moon'],
    cosmetics: { paint: ['red', 'gold'] }, look: { paint: 'red' },
    moments: [{ kind: 'bump', track: 'pier', at: 3 }],
    stickers: [STICKERS[0].id],
    best: { pier: 2 }, trialBest: { pier: 12.34 }, cupBest: { cup: 9 },
    ghost: { pier: [{ s: 1, x: 0 }, { s: 2, x: 1 }] },
    upgrades: { engine: 2 },
  };
  const s1 = normalizeSave(raw);
  assert.equal(s1.tickets, 4321);
  assert.equal(s1.unlocked, 5);
  assert.equal(s1.selected, 'cat');
  assert.ok(s1.owned.includes('cat') && s1.owned.includes('fox'));
  assert.equal(s1.cameraView, 'high');
  assert.equal(s1.reduceMotion, true);
  assert.equal(s1.bigText, true);
  assert.equal(s1.volume, 'loud');
  assert.equal(s1.steerAssist, 'light');
  assert.equal(s1.difficulty, 'challenge');
  assert.equal(s1.tutorialDone, true);
  assert.ok(s1.secrets.includes('pier') && s1.secrets.includes('stars'));
  assert.ok(s1.goldens.includes('moon'));
  assert.ok(s1.cosmetics.paint.includes('red') && s1.cosmetics.paint.includes('gold'));
  assert.equal(s1.look.paint, 'red');
  assert.equal(s1.moments.length, 1);
  assert.ok(s1.stickers.includes(STICKERS[0].id));
  assert.equal(s1.best.pier, 2);
  assert.equal(s1.trialBest.pier, 12.34);
  assert.equal(s1.cupBest.cup, 9);
  assert.equal(s1.ghost.pier.length, 2);
  assert.equal(s1.upgrades.engine, 2);
  // idempotent: a reload (normalise again) changes nothing
  const s2 = normalizeSave(JSON.parse(JSON.stringify(s1)));
  assert.deepEqual(s2, s1, 'save is stable across a reload');
});

test('an old / minimal save fills safe defaults and never throws', () => {
  const s = normalizeSave({ tickets: 5 });
  assert.equal(s.tickets, 5);
  assert.ok(s.unlocked >= 1 && s.unlocked <= TRACK_COUNT);
  assert.ok(s.owned.includes('raccoon'));
  assert.ok(Array.isArray(s.secrets) && Array.isArray(s.goldens) && Array.isArray(s.stickers));
  assert.ok(s.cosmetics && s.look && typeof s.look.paint === 'string');
});

test('unknown cosmetics are stripped (no free expensive look from a tampered save)', () => {
  const s = normalizeSave({ cosmetics: { paint: ['hack', 'red'] }, look: { paint: 'hack' } });
  assert.ok(!s.cosmetics.paint.includes('hack'), 'unknown paint removed');
  assert.ok(s.cosmetics.paint.includes('red'), 'valid paint kept');
  assert.notEqual(s.look.paint, 'hack', 'cannot equip an unowned/unknown paint');
});
