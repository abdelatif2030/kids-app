import test from 'node:test';
import assert from 'node:assert/strict';
import '../../../assets/games/learn_letters/situations/en.js';
import '../../../assets/games/learn_letters/situations/de.js';
import '../../../assets/games/learn_letters/situations/fr.js';
import '../../../assets/games/learn_letters/situations/it.js';
import { SITUATIONS, situationsFor, buildRun, priceOf } from '../src/situations/logic.js';

const seeded = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const data = SITUATIONS.en[0];

test('English, German, French and Italian have situations; Arabic (the child own language) has none', () => {
  for (const l of ['en', 'de', 'fr', 'it']) assert.equal(situationsFor(l).length, 26, l);
  assert.equal(situationsFor('ar').length, 0);
});

test('every situation in every language: same structure as English, every line exists, every dialogue plays with many seeds', () => {
  const en = SITUATIONS.en;
  for (const l of ['de', 'fr', 'it']) {
    assert.equal(SITUATIONS[l].length, en.length, l);
    SITUATIONS[l].forEach((d, i) => {
      assert.equal(d.id, en[i].id);
      assert.deepEqual(d.phrases.map((p) => [p.id, p.voice]), en[i].phrases.map((p) => [p.id, p.voice]), `${l}:${d.id}`);
      assert.deepEqual(d.dialogues.map((x) => x.steps), en[i].dialogues.map((x) => x.steps), `${l}:${d.id}`);
    });
  }
  for (const l of ['en', 'de', 'fr', 'it']) for (const d of SITUATIONS[l]) {
    const ids = new Set(d.phrases.map((p) => p.id));
    for (const x of d.dialogues) for (const st of x.steps) for (const o of st.options) assert.ok(o.startsWith('@') || ids.has(o), `${l}:${d.id}:${o}`);
    for (const x of d.dialogues) for (let s = 1; s <= 25; s++) {
      const run = buildRun(d, x.id, seeded(s));
      assert.ok(run.lines.length >= 2);
      for (const ln of run.lines) if (ln.choice) {
        assert.equal(ln.choice.options.length, 2); assert.notEqual(ln.choice.options[0], ln.choice.options[1]); assert.ok(ln.choice.options.includes(ln.id));
        if (ln.choice.kind === 'pick') assert.ok(d.pics && d.pics[ln.id], `${l}:${d.id}:${ln.id} has no picture`);
      }
    }
  }
});

test('every language has the same structure and a price in each price line', () => {
  for (const l of ['de', 'fr', 'it']) {
    const d = SITUATIONS[l][0], e = data;
    assert.deepEqual(d.phrases.map((p) => [p.id, p.voice, p.item]), e.phrases.map((p) => [p.id, p.voice, p.item]), l);
    assert.deepEqual(d.dialogues.map((x) => x.steps), e.dialogues.map((x) => x.steps), l);
    for (const [id, n] of [['is_two', 2], ['is_five', 5], ['is_ten', 10]]) assert.equal(priceOf(d.phrases.find((p) => p.id === id).text), n, `${l}:${id}`);
    const texts = d.phrases.map((p) => p.text);
    assert.equal(new Set(texts).size, texts.length, `${l} has a repeated sentence`);
  }
  assert.equal(priceOf('Hello!'), null);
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

test('every sentence has its Arabic line (written under the line and said first) and the Arabic is the same in every language', () => {
  const byId = {};
  for (const lang of ['en', 'de', 'fr', 'it']) {
    for (const s of situationsFor(lang)) for (const p of s.phrases) {
      assert.ok(typeof p.ar === 'string' && p.ar.length > 1, `${lang} ${s.id} ${p.id} has no Arabic`);
      assert.ok(/[؀-ۿ]/.test(p.ar), `${p.id} Arabic line has no Arabic letters`);
      if (byId[p.id]) assert.equal(byId[p.id], p.ar, `${p.id} differs between languages`); else byId[p.id] = p.ar;
    }
  }
});
