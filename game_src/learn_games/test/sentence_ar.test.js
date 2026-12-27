import test from 'node:test';
import assert from 'node:assert/strict';
import { demonstrative, sentenceAr } from '../src/dict/sentence_ar.js';

test('«this is» takes the gender of the Arabic word', () => {
  assert.equal(sentenceAr('en', 'This is an apple.', 'apple', 'apple', 'تفاحة'), 'دي تفاحة.');
  assert.equal(sentenceAr('de', 'Das ist ein Hund.', 'dog', 'der Hund', 'كلب'), 'ده كلب.');
  assert.equal(demonstrative('شمس'), 'دي');
  assert.equal(demonstrative('رجل ثلج'), 'ده');
});

test('other sentences, plain words and letters', () => {
  assert.equal(sentenceAr('en', 'I feel happy.', 'happy', 'happy', 'سعيد'), 'أنا فرحان.');
  assert.equal(sentenceAr('it', 'È fieno.', 'hay', 'il fieno', 'تبن'), 'ده تبن.');
  assert.equal(sentenceAr('it', 'È caldo.', 'hot', 'caldo', 'حر'), 'الدنيا حر.');
  assert.equal(sentenceAr('en', 'Zero!', 'zero', 'zero', 'صفر'), 'صفر');
  assert.equal(sentenceAr('en', 'Letter a.', 'letter a', 'letter a', ''), '');
});
