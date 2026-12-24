import { test } from 'node:test';
import assert from 'node:assert/strict';
import { skillOfLevel, EN_LEVELS, DE_LEVELS, FR_LEVELS } from '../src/english/levels.js';

const byId = (arr, id) => arr.find((l) => l.id === id);
test('English levels report english_vocab / letters_en, others keep their skill', () => {
  assert.equal(skillOfLevel(byId(EN_LEVELS, 'en_animals')), 'english_vocab');
  assert.equal(skillOfLevel(byId(EN_LEVELS, 'en_letters')), 'letters_en');
  assert.equal(skillOfLevel(byId(EN_LEVELS, 'en_colorful')), 'colors');
  assert.equal(skillOfLevel(byId(EN_LEVELS, 'en_numbers')), 'counting');
});
test('German and French ABC get their letters skill; their words are kept per language; Arabic is untouched', () => {
  assert.equal(skillOfLevel(byId(DE_LEVELS, 'de_letters')), 'letters_de');
  assert.equal(skillOfLevel(byId(FR_LEVELS, 'fr_letters')), 'letters_fr');
  assert.equal(skillOfLevel(byId(DE_LEVELS, 'de_animals')), 'vocab_de');
  assert.equal(skillOfLevel({ id: 'zh_animals', skill: 'vocab' }), 'vocab_zh');
  assert.equal(skillOfLevel({ id: 'words', skill: 'vocab' }), 'vocab');
  assert.equal(skillOfLevel({ id: 'it_letters', skill: 'vocab' }), 'letters_it');
  assert.ok(!skillOfLevel(null));
});
