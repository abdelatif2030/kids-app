import test from 'node:test';
import assert from 'node:assert/strict';
import { Garden, COLORS, POTS, PLACES } from '../src/garden/main.js';

test('six colours, six pots, six gardens', () => { assert.equal(COLORS.length, 6); assert.equal(POTS, 6); assert.equal(PLACES.length, 6); });

test('a robot plants, waters three times and catches every butterfly in every garden: one star per finished garden, a wrong tap does nothing', () => {
  for (let p = 0; p < 6; p++) {
    const g = new Garden();
    assert.equal(g.water(0), null); // nothing planted: nothing happens
    assert.equal(g.catchOne(), false); // no butterfly yet
    for (let i = 0; i < POTS; i++) {
      assert.equal(g.complete, false);
      assert.equal(g.plant(i, (i + p) % 6), true); assert.equal(g.plant(i, 0), false); // a planted pot stays
      assert.equal(g.water(i), 2); assert.equal(g.water(i), 3); assert.equal(g.water(i), 4); assert.equal(g.water(i), null);
    }
    assert.equal(g.butterflies, POTS); assert.equal(g.bloomed, true); assert.equal(g.complete, false); // still butterflies to catch
    for (let k = 0; k < POTS; k++) { assert.equal(g.complete, false); assert.equal(g.catchOne(), true); }
    assert.equal(g.catchOne(), false); assert.equal(g.complete, true);
    assert.equal(g.finish(), true); assert.equal(g.stars, 1); assert.equal(g.pots.every((x) => x.stage === 0), true); assert.equal(g.caught, 0);
  }
});

test('easy garden (4 pots) finishes with one star; the rainbow flower is an extra colour that never breaks the rules', async () => {
  const { EASY_POTS, ALL_COLORS, RAINBOW } = await import('../src/garden/main.js');
  assert.equal(ALL_COLORS.length, COLORS.length + 1); assert.equal(ALL_COLORS[6], RAINBOW);
  const g = new Garden(EASY_POTS);
  for (let i = 0; i < EASY_POTS; i++) { assert.equal(g.plant(i, i === 0 ? 6 : i), true); for (let k = 0; k < 3; k++) g.water(i); }
  assert.equal(g.complete, false);
  for (let k = 0; k < EASY_POTS; k++) g.catchOne();
  assert.equal(g.complete, true); assert.equal(g.finish(), true); assert.equal(g.stars, 1);
});
