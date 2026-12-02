import test from 'node:test';
import assert from 'node:assert/strict';
import { SITUATIONS, situationsFor, buildRun, priceOf } from '../src/situations/logic.js';

const seeded = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const data = SITUATIONS.en[0];

test('only English has situations so far', () => {
  assert.equal(situationsFor('en').length, 1);
  for (const l of ['ar', 'de', 'fr', 'it']) assert.equal(situationsFor(l).length, 0);
});

test('every line a dialogue can pick exists, with a voice', () => {
  const ids = new Set(data.phrases.map((p) => p.id));
  for (const p of data.phrases) assert.ok(['shop', 'kid'].includes(p.voice), p.id);
  for (const d of data.dialogues) for (const s of d.steps) for (const o of s.options) assert.ok(o.startsWith('@') || ids.has(o), `${d.id}:${o}`);
  for (const v of Object.values(data.slots)) for (const o of v) assert.ok(ids.has(o), o);
});

test('the name line follows the picture, and every item has a wanting line', () => {
  for (let s = 1; s <= 80; s++) {
    const run = buildRun(data, 'd0', seeded(s));
    const nameLine = run.lines.find((l) => l.choice && l.choice.kind === 'name');
    assert.equal(nameLine.id, run.character.nameLine);
    assert.ok(nameLine.choice.options.includes(nameLine.id) && nameLine.choice.options.length === 2);
    assert.notEqual(nameLine.choice.options[0], nameLine.choice.options[1]);
  }
  for (const it of data.items) assert.ok(data.slots['@want'].some((id) => data.phrases.find((p) => p.id === id).item === it.word), it.word);
});

test('the dialogue is not always the same (replies vary)', () => {
  const seen = new Set();
  for (let s = 1; s <= 60; s++) seen.add(buildRun(data, 'd1', seeded(s)).lines.map((l) => l.id).join('>'));
  assert.ok(seen.size >= 8, `only ${seen.size} different runs`);
});

test('a choice step has two different options, the answer among them, and the picture matches the answer', () => {
  for (const d of data.dialogues) for (let s = 1; s <= 60; s++) {
    const run = buildRun(data, d.id, seeded(s * 7));
    for (const l of run.lines) {
      if (!l.choice) continue;
      const c = l.choice;
      assert.equal(c.options.length, 2);
      assert.notEqual(c.options[0], c.options[1]);
      assert.ok(c.options.includes(c.answer));
      assert.equal(c.answer, l.id);
      if (c.kind === 'item') { const want = data.phrases.find((p) => p.id === l.id).item; assert.equal(c.picture.thing, data.items.find((i) => i.word === want).thing); }
      if (c.kind === 'drink') assert.equal(c.picture.thing, l.id === 'milk_please' ? 'o_milk' : 'o_juice');
      if (c.kind === 'price') for (const o of c.options) assert.ok(priceOf(data.phrases.find((p) => p.id === o).text) > 0);
    }
  }
});

test('no line contains a name other than the two characters', () => {
  for (const p of data.phrases) assert.ok(!/My name is/.test(p.text) || /Adam|Nour/.test(p.text), p.id);
});
