// Invented for young players: extra paint colours (orange / teal / pink) and two new hats (flower / bow),
// bought only with tickets earned by playing. Guards validity + that buying works.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAINTS, HATS, buyCosmetic, emptySave, normalizeSave, cosmeticList } from '../src/data.js';

test('every cosmetic list has unique ids and a valid ar+en label', () => {
  for (const cat of ['paint', 'hat', 'trail', 'horn', 'headlight']) {
    const ids = cosmeticList(cat).map((x) => x.id);
    assert.equal(ids.length, new Set(ids).size, `${cat}: unique ids`);
    for (const it of cosmeticList(cat)) {
      assert.ok(it.ar && it.en, `${cat}.${it.id}: has Arabic + English`);
      assert.ok(Number.isFinite(it.price) && it.price >= 0, `${cat}.${it.id}: valid price`);
    }
  }
});

test('the new paint colours and hats exist', () => {
  for (const id of ['orange', 'teal', 'pink']) assert.ok(PAINTS.some((p) => p.id === id), `paint ${id}`);
  for (const id of ['flower', 'bow']) assert.ok(HATS.some((h) => h.id === id), `hat ${id}`);
});

test('the new cosmetics are bought with earned tickets (never negative, ownership recorded)', () => {
  const s = emptySave();
  s.tickets = 500;
  const p = PAINTS.find((x) => x.id === 'orange');
  assert.equal(buyCosmetic(s, 'paint', 'orange'), true, 'buy orange');
  assert.equal(s.tickets, 500 - p.price, 'tickets deducted by the price');
  assert.ok(s.cosmetics.paint.includes('orange'), 'ownership recorded');
  // buying the same again does nothing
  assert.equal(buyCosmetic(s, 'paint', 'orange'), false, 'already owned');
  // a save that cannot afford it is unchanged
  s.tickets = 1;
  const before = s.tickets;
  assert.equal(buyCosmetic(s, 'hat', 'bow'), false, 'cannot afford');
  assert.equal(s.tickets, before, 'tickets untouched');
  // reload keeps the ownership
  const reloaded = normalizeSave(JSON.parse(JSON.stringify(s)));
  assert.ok(reloaded.cosmetics.paint.includes('orange'), 'ownership survives a reload');
});
