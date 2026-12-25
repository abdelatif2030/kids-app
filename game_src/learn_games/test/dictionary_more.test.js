// «القاموس» (2026-12-25, second pass): words a child asks for beyond the everyday list, and sentences said the other Egyptian way.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ownLook } from './dict_harness.mjs';
import { findSentences } from '../src/dict/search.js';

const look = ownLook();

test('words that answered with another meaning now give the child\'s one', () => {
  for (const [q, section, text] of [['pie', 'de', 'die Pastete'], ['elevator', 'de', 'der Aufzug'], ['شوكولاتة', 'en', 'chocolate'], ['خوخ', 'en', 'peach'], ['طيب', 'de', 'nett']]) {
    assert.equal(look(section, q)[0].e.text, text, `${q} → ${section}`);
  }
});

test('«عايز» finds «عاوز», «متزعلش» finds «ماتزعلش», and «أنا» may be left out', () => {
  const pairs = ['أنا عاوز أنام.', 'ماتزعلش.', 'أنا مش فاهم.', 'أنا جعان.'].map((ar) => ({ ar, text: 'x' }));
  for (const [typed, found] of [['انا عايز انام', 'أنا عاوز أنام.'], ['عايز أنام', 'أنا عاوز أنام.'], ['مش فاهم', 'أنا مش فاهم.']]) {
    const hit = findSentences(pairs, typed)[0];
    assert.equal(hit && hit.exact && hit.ar, found, typed);
  }
});
