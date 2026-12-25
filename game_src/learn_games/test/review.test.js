import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FreshMemory } from '../src/letters/fresh.js';
import { LevelPlay, ALL_LEVELS } from '../src/letters/levels.js';
import { EN_LEVELS, DE_LEVELS, FR_LEVELS, IT_LEVELS, ZH_LEVELS } from '../src/english/levels.js';
import { reviewPlay, reviewRounds, REVIEW_MIN } from '../src/letters/review.js';

const LANGS = { en: EN_LEVELS, de: DE_LEVELS, fr: FR_LEVELS, it: IT_LEVELS, zh: ZH_LEVELS };

/** A child who misses the first try of every question of [levels]. */
function missAll(mem, levels, age = 6) {
  for (const lv of levels) {
    mem.begin(lv.id);
    const p = new LevelPlay(lv.id, age, 5 + lv.id.length, mem);
    while (!p.finished) { const r = p.cur; mem.miss(r.key); mem.note(r.key, false); p.tap(r.answer); }
  }
}

test('nothing missed: no review game', () => {
  assert.equal(reviewPlay('ar', 5, 1, new FreshMemory(null, 1)), null);
  assert.equal(reviewPlay('en', 5, 1, null), null);
});

test('every language builds a review from what was missed, one right answer each, and it can be finished', () => {
  for (const [lang, levels] of Object.entries(LANGS)) {
    const mem = new FreshMemory(null, 1);
    missAll(mem, levels.slice(0, 3));
    const p = reviewPlay(lang, 6, 9, mem);
    assert.ok(p, lang);
    assert.ok(p.rounds.length >= REVIEW_MIN && p.rounds.length <= 8, `${lang}: ${p.rounds.length}`);
    while (!p.finished) {
      const r = p.cur;
      assert.ok(mem.missed().includes(r.key), `${lang}: ${r.key}`);
      assert.equal(r.options.filter((o) => o.id === r.answer).length, 1);
      assert.equal(new Set(r.options.map((o) => o.id)).size, r.options.length);
      assert.ok(r.skill && r.detail);
      mem.note(r.key, true);
      p.tap(r.answer);
    }
  }
});

test('the Arabic review asks only sentences that have a recording', () => {
  const lines = new Set(JSON.parse(readFileSync(new URL('../../../assets/games/learn_voice/lines.json', import.meta.url), 'utf8')).filter((l) => l.lang === 'ar').map((l) => l.text));
  const mem = new FreshMemory(null, 1);
  missAll(mem, ALL_LEVELS.slice(0, 12));
  const keys = mem.missed();
  const rounds = reviewRounds('ar', [...keys, 't:nothing', 'n:x', 'zz:1', 'c:nope', 's:nope', 'hb:nope', 'tp:no:no'], 6, 3);
  assert.equal(rounds.length, 8);
  const unrecorded = [];
  for (const key of keys) for (const r of reviewRounds('ar', [key], 6, 3)) {
    const said = (r.say || [r.prompt])[0];
    if (!lines.has(said)) unrecorded.push(said);
  }
  assert.ok(unrecorded.length <= keys.length * 0.1, unrecorded.slice(0, 6).join(' | '));
});

test('spaced review: a missed thing found again comes back once more a few games later, then is learned', () => {
  const mem = new FreshMemory(null, 1);
  mem.begin('a');
  mem.miss('t:duck');
  mem.begin('b');
  assert.deepEqual(mem.missed(), ['t:duck']);
  mem.note('t:duck', true);
  assert.deepEqual(mem.missed(), [], 'not at once');
  const saved = new FreshMemory(JSON.parse(JSON.stringify(mem.toJSON())), 1);
  saved.begin('c'); saved.begin('d'); saved.begin('e');
  assert.deepEqual(saved.missed(), ['t:duck'], 'the second look');
  saved.note('t:duck', true);
  assert.deepEqual(saved.missed(), []);
  saved.begin('f'); saved.begin('g'); saved.begin('h'); saved.begin('i');
  assert.deepEqual(saved.missed(), [], 'learned: it stays out');
  saved.miss('t:duck');
  assert.deepEqual(saved.missed(), ['t:duck']);
});
