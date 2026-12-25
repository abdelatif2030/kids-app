// «القاموس» (2026-12-25): the sentence bank, the spellings that reach it, and the Egyptian rewrite before the translator.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { findSentences } from '../src/dict/search.js';
import { rewriteEgyptian } from '../src/dict/translate/egyptian.js';
import { isUnsuitable } from '../src/dict/translate/translator.js';

const window = {};
vm.runInNewContext(fs.readFileSync(new URL('../../../assets/games/learn_voice/dict_sentences.js', import.meta.url), 'utf8'), { window });
const rows = JSON.parse(JSON.stringify(window.__learnSentences));
const pairs = rows.filter((r) => r[1]).map((r) => ({ ar: r[0], text: r[1], out: r[1], also: r[6] ? r[6].split('|') : undefined }));

test('the bank is large, well formed and child-suitable', () => {
  assert.ok(rows.length >= 2000, `${rows.length} sentences`);
  assert.ok(window.__learnSentencesHand >= 300);
  const LANG = ['ar', 'en', 'de', 'fr', 'it', 'zh'];
  for (const r of rows) {
    assert.ok(r[0] && r[1] && r[5], r.join(' | '));
    LANG.forEach((l, i) => { if (r[i]) assert.equal(isUnsuitable(r[i], l), false, `${l}: ${r[i]}`); });
  }
});

test('the sentences the owner typed find one ready translation, however they are spelled', () => {
  const first = (q) => findSentences(pairs, q)[0];
  for (const [typed, en] of [
    ['ممكن تقولي اسمك ايه', 'Can you tell me your name?'], ['ممكن تقوللي إسمك إيه؟', 'Can you tell me your name?'],
    ['عاوز آكل مكرونه', 'I want to eat pasta.'], ['انا عايزة اكل مكرونة', 'I want to eat pasta.'],
    ['أنا بحبك جدا', 'I love you very much.'], ['انا بحبك اوييي', 'I love you very much.'], ['انا عايز اشرب مياه', 'I want to drink water.'],
  ]) {
    assert.equal(first(typed)?.exact, true, typed);
    assert.equal(first(typed).out, en, typed);
  }
});

test('a single word matches a whole sentence only when asked, and only exactly', () => {
  assert.deepEqual(findSentences(pairs, 'بحبك'), []);
  assert.equal(findSentences(pairs, 'بحبك', 6, true)[0].out, 'I love you.');
  assert.equal(findSentences(pairs, 'بحب', 6, true).length, 0);
});

test('Egyptian is rewritten before the translator, only where certain', () => {
  assert.equal(rewriteEgyptian('متلمسش البوتاجاز'), 'لا تلمس الموقد');
  assert.equal(rewriteEgyptian('متعيطش'), 'لا تبك');
  assert.equal(rewriteEgyptian('ممكن اشرب'), 'هل يمكنني أن اشرب');
  assert.equal(rewriteEgyptian('ده أسد متوحش'), 'هذا أسد متوحش');
  assert.match(rewriteEgyptian('المس قالت ايه'), /^المعلمة قالت ماذا$/);
  assert.equal(rewriteEgyptian('ممكن المطر'), 'ممكن المطر');
});
