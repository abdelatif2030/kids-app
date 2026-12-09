// ROUND 2 quality loop, round 10: data-driven labels are fully bilingual — every track, racer and
// cosmetic option has an Arabic + English label, and the Arabic form really contains Arabic letters.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS, RACERS, PAINTS, HATS, TRAILS, HORNS, HEADLIGHTS } from '../src/data.js';

const isArabic = (s) => /[؀-ۿ]/.test(String(s));

test('every track, racer and cosmetic has an Arabic + English label', () => {
  for (const t of TRACKS) assert.ok(t.ar && t.en, `track ${t.id}`);
  for (const r of RACERS) assert.ok(r.ar && r.en, `racer ${r.id}`);
  for (const [name, list] of [['paint', PAINTS], ['hat', HATS], ['trail', TRAILS], ['horn', HORNS], ['headlight', HEADLIGHTS]]) {
    for (const it of list) assert.ok(it.ar && it.en, `${name}.${it.id}`);
  }
});

test('the Arabic label of tracks and racers really contains Arabic letters', () => {
  for (const t of TRACKS) assert.ok(isArabic(t.ar), `track ${t.id} Arabic label`);
  for (const r of RACERS) assert.ok(isArabic(r.ar), `racer ${r.id} Arabic label`);
});
