// ROUND 6 (alternation) — child-visible: two more hats (cowboy, tiara), code-drawn, bought with tickets only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { HATS } from '../src/data.js';
import { makeHat } from '../src/models.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('two new hats are available and bilingual', () => {
  for (const id of ['cowboy', 'tiara']) {
    const h = HATS.find((x) => x.id === id);
    assert.ok(h && h.ar && h.en, `${id} present + bilingual`);
  }
});

test('makeHat draws the new hats', () => {
  for (const id of ['cowboy', 'tiara']) {
    const g = makeHat(id);
    assert.ok(g && g.children.length >= 1, `${id} builds a hat`);
  }
});

test('the hats shop lists HATS (so the new ones appear)', () => {
  assert.ok(main.includes("pick(HATS, 'hat'"), 'shop renders the hat list');
});
