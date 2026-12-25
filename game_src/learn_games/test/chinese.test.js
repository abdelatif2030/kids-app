// The Chinese (Mandarin) world: same levels and pictures as English, hanzi with pinyin, and ONLY what has a recording is offered
// (no recording = silent, never the device voice).
import { isPending } from './pending.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { EN_LEVELS, ZH_LEVELS, englishRounds, poolOfLevel, skillOfLevel } from '../src/english/levels.js';
import { learnSections, ZH_SECTION_NAMES } from '../src/learn/sections.js';
import { clipId } from '../src/kit/voice.js';
import { indexEntry, search } from '../src/dict/search.js';

const WORDS = JSON.parse(fs.readFileSync(new URL('../src/chinese/words.json', import.meta.url), 'utf8'));
const window = {};
new Function('window', fs.readFileSync(new URL('../../../assets/games/learn_voice/manifest.js', import.meta.url), 'utf8'))(window);
const CLIPS = new Set(window.__learnVoice.zh);
const has = (x) => CLIPS.has(clipId(x.t, 'zh') + (x.slow ? '_slow' : '')) || isPending('zh', clipId(x.t, 'zh') + (x.slow ? '_slow' : ''));

// the sentences of the numbers («这是数字三。», 2026-12-25) are not recorded yet: they are written and stay silent until then
const UNRECORDED = new Set(WORDS.filter((r) => r.n != null).map((r) => r.s));
test('every Chinese word has pinyin, the word clip, the slow clip and (when it has one) the sentence clip', () => {
  for (const r of WORDS) {
    assert.ok(r.py, r.w);
    assert.ok(has({ t: r.w }) && has({ t: r.w, slow: true }), r.w);
    if (r.s && !UNRECORDED.has(r.s)) assert.ok(has({ t: r.s }), r.s);
    assert.ok(r.s, `${r.w}: a sentence`);
  }
});

test('the levels are the English ones without the alphabet, with the English pictures and pinyin names', () => {
  // (the levels made only of the 2026-12-25 extra words have no Chinese yet)
  assert.deepEqual(ZH_LEVELS.map((l) => l.id), EN_LEVELS.filter((l) => !['en_letters', 'en_actions', 'en_play', 'en_space'].includes(l.id)).map((l) => l.id.replace('en_', 'zh_')));
  for (const l of ZH_LEVELS) {
    assert.ok(l.py && l.arName && /[㐀-鿿]/.test(l.ar), l.id);
    assert.deepEqual(l.art, EN_LEVELS.find((e) => e.id === l.id.replace('zh_', 'en_')).art);
    assert.ok(poolOfLevel(l).length >= 3, l.id);
  }
});

test('rounds say only recorded Chinese and carry the pinyin; every choice can be drawn', () => {
  for (const l of ZH_LEVELS) for (const age of [3, 5, 7]) {
    for (const r of englishRounds(l, age, Math.random, null, 3, 8)) {
      assert.equal(r.lang, 'zh');
      assert.ok(r.py && r.word === r.prompt, l.id);
      for (const x of [...r.say, ...r.sayOnly, ...r.sayAll, ...r.retry, ...r.rewardSay]) if (x.lang === 'zh' && x.t && !UNRECORDED.has(x.t)) assert.ok(has(x), `${l.id} ${x.t}`);
      for (const o of r.options) assert.ok(o.thing || o.n != null || o.hex || o.shape || o.ch, `${l.id} ${o.id}`);
    }
  }
});

test('parents see Chinese words on their own', () => {
  assert.equal(skillOfLevel(ZH_LEVELS[0]), 'vocab_zh');
});

test('«اتعلّم»: only sections that are fully recorded, each with a pinyin name', () => {
  const secs = learnSections('zh');
  const ids = secs.map((s) => s.id);
  for (const id of ['numbers', 'count', 'animals', 'colours', 'shapes', 'days', 'months', 'family', 'food', 'sentences']) assert.ok(ids.includes(id), id);
  for (const id of ['letters', 'ordinals', 'story1', 'sight', 'phonics', 'harakat', 'forms']) assert.ok(!ids.includes(id), id);
  assert.equal(secs.find((s) => s.id === 'numbers').items.length, 29); // 0-20 and the tens: what is recorded
  for (const s of secs) {
    assert.ok(s.py && ZH_SECTION_NAMES[s.id] && s.nameAr, s.id);
    for (const it of s.items) {
      for (const x of [...it.say, ...it.slow, ...it.sentence]) assert.ok(x.lang === 'zh' && (has(x) || UNRECORDED.has(x.t)), `${s.id} ${x.t}`);
      if (s.id !== 'count') assert.ok(it.py, `${s.id} ${it.label}`);
    }
  }
});

test('the dictionary finds a word by hanzi, by pinyin without tones, and by Arabic', () => {
  const all = WORDS.filter((r) => r.ar).map((r) => indexEntry({ text: r.w, ar: r.ar, py: r.py }));
  const cat = WORDS.find((r) => r.eng === 'cat');
  for (const q of [cat.w, cat.py.normalize('NFD').replace(/[̀-ͯ]/g, ''), cat.ar]) assert.ok(search(all, q).some((e) => e.text === cat.w), q);
});
