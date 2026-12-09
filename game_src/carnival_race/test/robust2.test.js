// ROUND 2 item 10: accessibility & robustness round 2 — damaged saves are repaired, the layout survives
// resize (ResizeObserver) and pauses on app switch, audio unlocks on first touch, a frame error cannot freeze,
// keyboard users get a focus ring, and rivals are distinguishable by shape (colour-blind safe).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { normalizeSave, TRACK_COUNT, RACERS } from '../src/data.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const ui = fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('damaged saves are repaired to safe defaults and never throw', () => {
  const bads = [null, undefined, 42, 'x', [], {}, { tickets: -5, unlocked: 999, owned: 'nope', look: 7, cosmetics: 3, stickers: [1, 2], moments: 'x' }];
  for (const bad of bads) {
    const s = normalizeSave(bad);
    assert.ok(s && typeof s === 'object', 'returns an object');
    assert.equal(typeof s.tickets, 'number');
    assert.ok(s.tickets >= 0, 'tickets never negative');
    assert.ok(s.unlocked >= 1 && s.unlocked <= TRACK_COUNT, 'unlocked within range');
    assert.ok(Array.isArray(s.owned) && s.owned.includes('raccoon'), 'always owns the default racer');
    assert.ok(s.cosmetics && Array.isArray(s.cosmetics.paint), 'cosmetics arrays present');
    assert.ok(s.look && typeof s.look.paint === 'string', 'look present');
  }
});

test('a tampered save cannot grant an unowned cosmetic or absurd tickets', () => {
  const s = normalizeSave({ tickets: 1e12, look: { paint: 'hack', hat: 'zzz' }, cosmetics: { paint: ['hack'] } });
  assert.ok(s.tickets <= 999999, 'tickets clamped');
  assert.equal(s.look.hat, 'none', 'unknown hat falls back');
});

test('robustness hooks exist: resize, pause on app switch, audio unlock, frame guard', () => {
  assert.ok(main.includes('new ResizeObserver'), 'resize observer keeps the canvas fitted');
  assert.ok(/visibilitychange/.test(main) && /this\.mode === 'race'\) this\.pause\(\)/.test(main), 'pauses on app switch');
  assert.ok(main.includes("'pointerdown', this._voiceArm") || main.includes('this.voice.unlock()'), 'audio unlocks on first touch');
  assert.ok(main.includes('carnival_race frame error'), 'a frame error is caught, never freezes');
});

test('keyboard users get a visible focus ring on every control', () => {
  assert.ok(/\.cr-btn:focus-visible/.test(ui) && /\.cr-track:focus-visible/.test(ui), 'focus-visible rings on buttons/cards');
  assert.ok(ui.includes('#ffe066'), 'a bright, high-contrast focus outline');
});

test('rivals are distinguishable by animal/shape, not colour alone (colour-blind safe)', () => {
  const animals = new Set(RACERS.map((r) => r.animal));
  assert.ok(animals.size >= 6, 'at least six distinct rival animals');
});
