// ROUND 6 quality round 10 — cosmetics persistence + integrity (covers the new cowboy/tiara hats and every category).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HATS, emptySave, normalizeSave, buyCosmetic, cosmeticList } from '../src/data.js';

test('new hats buy, equip and persist; tampered hats are stripped', () => {
  const s = emptySave();
  s.tickets = 500;
  assert.ok(buyCosmetic(s, 'hat', 'cowboy'), 'buy cowboy');
  assert.ok(buyCosmetic(s, 'hat', 'tiara'), 'buy tiara');
  s.look.hat = 'tiara';
  const n = normalizeSave(JSON.parse(JSON.stringify(s)));
  assert.ok(n.cosmetics.hat.includes('cowboy') && n.cosmetics.hat.includes('tiara'), 'ownership persists');
  assert.equal(n.look.hat, 'tiara', 'equipped hat persists');
  const t = normalizeSave({ cosmetics: { hat: ['hack'] }, look: { hat: 'hack' } });
  assert.ok(!t.cosmetics.hat.includes('hack'), 'unknown hat removed');
  assert.equal(t.look.hat, 'none', 'cannot equip an unknown hat');
});

test('every cosmetic item in every category is bilingual and priced >= 0', () => {
  for (const cat of ['paint', 'hat', 'trail', 'horn', 'headlight', 'decal']) {
    const list = cosmeticList(cat);
    assert.ok(list.length > 0, `${cat} has items`);
    for (const it of list) {
      assert.ok(it.ar && it.en, `${cat}:${it.id} bilingual`);
      assert.ok((it.price || 0) >= 0, `${cat}:${it.id} price >= 0`);
    }
  }
});

test('buyCosmetic never drives tickets negative', () => {
  const s = emptySave();
  s.tickets = 0;
  assert.equal(buyCosmetic(s, 'hat', 'cowboy'), false, 'cannot afford');
  assert.ok(s.tickets >= 0, 'tickets never negative');
});
