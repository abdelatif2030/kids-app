// ROUND 2 quality loop, round 16: every sticker id granted in code must exist in STICKERS.
// A typo in a give()/_awardStickers() id would silently prevent a child from ever earning that sticker.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { STICKERS } from '../src/data.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('every sticker id awarded in main.js exists in STICKERS', () => {
  const known = new Set(STICKERS.map((s) => s.id));
  const giveIds = [...main.matchAll(/give\('([a-z0-9_]+)'\)/g)].map((m) => m[1]);
  const arrIds = [...main.matchAll(/_awardStickers\(\[([^\]]*)\]\)/g)]
    .flatMap((m) => [...m[1].matchAll(/'([a-z0-9_]+)'/g)].map((x) => x[1]));
  const used = [...new Set([...giveIds, ...arrIds])];
  assert.ok(used.length >= 8, 'found the sticker grants in code');
  const missing = used.filter((id) => !known.has(id));
  assert.deepEqual(missing, [], `unknown sticker ids awarded: ${missing.join(', ')}`);
});

test('every sticker has an emoji + bilingual name', () => {
  for (const s of STICKERS) {
    assert.ok(s.id && s.emoji, `sticker ${s.id} has emoji`);
    assert.ok(s.ar && s.en, `sticker ${s.id} has Arabic + English`);
  }
});
