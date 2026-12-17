import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { makeRounds, CountPlay, sumClips, sumText, maxSumFor, optionsMath, ROUNDS, NUM, OP } from '../src/counting/sim.js';
import { clipId } from '../src/kit/voice.js';

const mf = readFileSync(new URL('../../../assets/games/learn_voice/manifest.js', import.meta.url), 'utf8');
const manifest = JSON.parse(mf.slice(mf.indexOf('{'), mf.lastIndexOf('}') + 1));

test('ages 1-4 never get a sum; ages 5-6 get two additions and two subtractions, ages 7-8 three of each', () => {
  for (let s = 1; s < 80; s++) {
    for (const age of [1, 2, 3, 4]) assert.ok(makeRounds(age, s).every((x) => x.mode === 'give'));
    for (const age of [5, 6, 7, 8]) {
      const r = makeRounds(age, s);
      assert.equal(r.length, ROUNDS);
      assert.equal(r.filter((x) => x.mode === 'add').length, age >= 7 ? 3 : 2);
      assert.equal(r.filter((x) => x.mode === 'sub').length, age >= 7 ? 3 : 2);
    }
  }
});
test('the answers are right and stay within 10 (age 5) / 20 (ages 6-8); every question is solvable', () => {
  assert.equal(maxSumFor(5), 10); assert.equal(maxSumFor(6), 20); assert.equal(maxSumFor(8), 20);
  for (let s = 1; s < 300; s++) for (const age of [5, 6, 7, 8]) {
    for (const x of makeRounds(age, s)) {
      if (x.mode !== 'add' && x.mode !== 'sub') continue;
      const cap = maxSumFor(age);
      assert.ok(x.a >= 1 && x.b >= 1 && x.n >= 1);
      if (x.mode === 'add') { assert.equal(x.n, x.a + x.b); assert.ok(x.n <= cap && x.a <= 10 && x.b <= 10); } else { assert.equal(x.n, x.a - x.b); assert.ok(x.a <= cap && x.b < x.a); }
      const p = new CountPlay(age, s);
      const o = optionsMath(x.n, cap, s);
      assert.equal(o.length, 3); assert.equal(new Set(o).size, 3); assert.ok(o.includes(x.n)); assert.ok(o.every((v) => v >= 1 && v <= cap));
    }
  }
});
test('a whole game with sums can be played: wrong then hint then right, no loss', () => {
  for (const age of [5, 6, 7, 8]) {
    const p = new CountPlay(age, 42);
    let guard = 0, sums = 0;
    while (!p.finished && guard++ < 300) {
      const c = p.cur;
      if (c.mode === 'give') { p.pick(); continue; }
      if (c.mode === 'add' || c.mode === 'sub') {
        sums++;
        const wrong = p.options.find((v) => v !== c.n);
        assert.equal(p.choose(wrong).ok, false);
        assert.equal(p.hint, null);
        p.choose(wrong);
        assert.equal(p.hint, c.n); // the right card glows after two misses
        assert.equal(p.choose(c.n).ok, true);
      } else p.choose(c.n);
    }
    assert.ok(p.finished); assert.equal(sums, age >= 7 ? 6 : 4);
  }
});
test('a sum answered first time reports first=true', () => {
  const p = new CountPlay(6, 5);
  while (p.cur.mode !== 'add') { const c = p.cur; if (c.mode === 'give') p.pick(); else p.choose(c.n); }
  assert.equal(p.choose(p.cur.n).first, true);
});
test('the spoken sentence is built only from recorded clips that exist', () => {
  const miss = [];
  for (const w of [OP.add, OP.sub, OP.eq, OP.q, ...NUM.slice(1)]) if (!manifest.ar.includes(clipId(w, 'ar'))) miss.push(w);
  assert.deepEqual(miss, []);
  for (let s = 1; s < 60; s++) for (const age of [5, 6, 7, 8]) for (const x of makeRounds(age, s)) {
    if (x.mode !== 'add' && x.mode !== 'sub') continue;
    const clips = sumClips(x);
    assert.equal(clips.length, 5);
    for (const t of clips) assert.ok(manifest.ar.includes(clipId(t, 'ar')), `missing clip: ${t}`);
    assert.match(sumText(x), /[+−]/);
  }
  // the counting-aloud of the total (1..20)
  assert.equal(NUM.length, 21);
});
