// Phase 4 (v2): modes, garage, progression, stickers. Pure data is imported and run; the UI wiring in main.js is
// pinned at source level (same pattern as the other source tests — the real game needs WebGL/DOM).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CUP_POINTS, STICKERS, awardSticker, difficultyFlags, normalizeSave, emptySave } from '../src/data.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('cup points: winner 5, every place scored, last 0', () => {
  assert.deepEqual(CUP_POINTS, [5, 4, 3, 2, 1, 0]);
});

test('difficulty maps to race flags (easy forces easy, challenge boosts rivals, normal keeps age rule)', () => {
  assert.equal(difficultyFlags({ difficulty: 'easy' }, false).easy, true);
  assert.equal(difficultyFlags({ difficulty: 'challenge' }, true).easy, false);
  assert.ok(difficultyFlags({ difficulty: 'challenge' }, true).rivalBoost > 0);
  assert.equal(difficultyFlags({ difficulty: 'normal' }, true).easy, true); // age-based easy kept
  assert.equal(difficultyFlags({}, false).easy, false);
});

test('a sticker is awarded once and never twice; unknown ids are ignored', () => {
  const s = emptySave();
  assert.equal(awardSticker(s, 'first_finish'), true);
  assert.equal(awardSticker(s, 'first_finish'), false);
  assert.equal(awardSticker(s, 'nope'), false);
  assert.deepEqual(s.stickers, ['first_finish']);
  assert.ok(STICKERS.length >= 8);
});

test('normalizeSave keeps stickers, ghosts, trial and cup bests, and drops junk; old saves stay valid', () => {
  const s = normalizeSave({
    stickers: ['first_finish', 'first_win', 'bogus'],
    ghost: { pier: [{ t: 0, s: 1, x: 0, h: 0 }, { t: 1, s: 5, x: 0, h: 0 }] },
    trialBest: { pier: 42.5 },
    cupBest: { cup: 11 },
    difficulty: 'challenge',
    tutorialDone: true,
  });
  assert.deepEqual(s.stickers, ['first_finish', 'first_win']);
  assert.equal(s.ghost.pier.length, 2);
  assert.equal(s.trialBest.pier, 42.5);
  assert.equal(s.cupBest.cup, 11);
  assert.equal(s.difficulty, 'challenge');
  assert.equal(s.tutorialDone, true);
  // an old save with none of these fields still loads with safe defaults
  const old = normalizeSave({ tickets: 50, owned: ['raccoon'], selected: 'raccoon', unlocked: 2 });
  assert.deepEqual(old.stickers, []);
  assert.equal(old.difficulty, 'normal');
  assert.equal(old.tutorialDone, false);
  assert.equal(old.tickets, 50);
});

test('main.js: results are mode-aware and award stickers', () => {
  assert.ok(main.includes("const mode = this.raceMode;"), 'results read the mode');
  assert.ok(main.includes("mode === 'trial'") && main.includes('this.save.trialBest[trackId]'), 'time trial saves best time');
  assert.ok(main.includes('this.save.ghost[trackId] = this._ghostRec'), 'time trial saves the ghost line');
  assert.ok(main.includes("mode === 'cup'") && main.includes('CUP_POINTS'), 'cup scores by points');
  assert.ok(main.includes("mode === 'party'") && main.includes('_bumpCount'), 'party pays for bumps');
  assert.ok(main.includes('awardSticker(this.save'), 'stickers are actually awarded');
  assert.ok(main.includes("give('first_finish')"), 'finish sticker');
});

test('main.js: sticker album, difficulty setting and celebration exist', () => {
  assert.ok(main.includes('showStickers()'), 'album screen');
  assert.ok(main.includes('this.showStickers()'), 'album reachable from the menu');
  assert.ok(main.includes("this.save.difficulty = v"), 'difficulty is settable in parent settings');
  assert.ok(main.includes('_confetti()'), 'finish celebration (reduced-motion safe)');
  assert.ok(main.includes('this.save.tutorialDone = false'), 'tutorial can be shown again');
});
