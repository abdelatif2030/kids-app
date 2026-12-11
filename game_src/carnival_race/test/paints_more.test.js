// ROUND 6 (alternation) — child-visible: three more car paint colours (data-only, applied to the car body).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAINTS, emptySave, normalizeSave, buyCosmetic } from '../src/data.js';

test('three new paint colours exist, bilingual and coloured', () => {
  for (const id of ['mint', 'coral', 'lavender']) {
    const p = PAINTS.find((x) => x.id === id);
    assert.ok(p && p.ar && p.en && typeof p.color === 'number', `${id} present`);
  }
});

test('a new paint buys, equips and persists through reload', () => {
  const s = emptySave();
  s.tickets = 300;
  assert.ok(buyCosmetic(s, 'paint', 'mint'), 'bought');
  s.look.paint = 'mint';
  const n = normalizeSave(JSON.parse(JSON.stringify(s)));
  assert.ok(n.cosmetics.paint.includes('mint'), 'ownership persists');
  assert.equal(n.look.paint, 'mint', 'equipped paint persists');
});
