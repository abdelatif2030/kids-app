import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_LEVELS, LevelPlay } from '../src/letters/levels.js';
import { EN_LEVELS, DE_LEVELS, FR_LEVELS, IT_LEVELS, ZH_LEVELS } from '../src/english/levels.js';
import { ROUNDS } from '../src/letters/sim.js';
import { isExercise, missingLetters, missingRound, memoryRound, startState, exerciseTap, exerciseHint } from '../src/letters/exercises.js';

const make = (id, age, seed) => new LevelPlay(id, age, seed, null, null, { exercises: true });
const tile = (ch, id) => ({ id, kind: 'letter', ch });
const card = (thing, id) => ({ id, kind: 'thing', thing });
const rand = (seed) => { let x = seed + 1; return () => { x = (x * 16807) % 2147483647; return x / 2147483647; }; };

test('a word can lose a letter when it has 3 to 6 letters and nothing else', () => {
  assert.deepEqual(missingLetters('apple'), ['a', 'p', 'p', 'l', 'e']);
  assert.deepEqual(missingLetters('بطة'), ['ب', 'ط', 'ة']);
  for (const bad of ['', 'ox', 'elephant', 'ice cream', "l'oie"]) assert.equal(missingLetters(bad), null, bad);
});

test('the choices of a missing letter: one right one, never another letter of the word, the same letter case', () => {
  for (let s = 0; s < 60; s++) {
    const round = missingRound(['H', 'u', 'n', 'd'], 0, 4, 'abcdefghijklmnopqrstuvwxyz', tile, rand(s));
    assert.equal(round.options.length, 4);
    const right = round.options.find((o) => o.id === round.answer);
    assert.equal(right.ch, 'H');
    for (const o of round.options) {
      assert.equal(o.ch, o.ch.toUpperCase(), 'a capital is offered like a capital');
      if (o !== right) assert.ok(!['h', 'u', 'n', 'd'].includes(o.ch.toLowerCase()), o.ch);
    }
  }
  const ar = missingRound(['ا', 'س', 'د'], 0, 4, ['أ', 'إ', 'ب', 'ت', 'ج', 'ح'], tile, rand(3));
  assert.ok(!ar.options.some((o) => o.ch === 'أ' || o.ch === 'إ'), 'no other alef beside an alef');
});

test('memory board: two different cards turn back and are no mistake, pairs stay', () => {
  const round = memoryRound(['cat', 'dog'], card, rand(1));
  assert.equal(round.options.length, 4);
  assert.ok(isExercise(round));
  const s = startState();
  assert.equal(exerciseTap(round, s, 'M0a').type, 'select');
  assert.equal(exerciseTap(round, s, 'M0a'), null, 'the same card again does nothing');
  const miss = exerciseTap(round, s, 'M1a');
  assert.equal(miss.type, 'miss');
  assert.deepEqual(miss.take, ['M0a', 'M1a']);
  assert.equal(exerciseHint(round, s), 'M0a');
  assert.equal(exerciseTap(round, s, 'M1a').type, 'select');
  assert.equal(exerciseTap(round, s, 'M1b').type, 'step');
  assert.equal(exerciseTap(round, s, 'M1b'), null, 'a found card is out');
  exerciseTap(round, s, 'M0b');
  assert.equal(exerciseTap(round, s, 'M0a').type, 'done');
});

test('every level of every language still plays to its end with the new round types', () => {
  const seen = { missing: 0, memory: 0, ear: 0 };
  const languages = new Set();
  for (const age of [1, 3, 5, 6, 8]) {
    for (const lv of [...ALL_LEVELS, ...EN_LEVELS, ...DE_LEVELS, ...FR_LEVELS, ...IT_LEVELS, ...ZH_LEVELS]) {
      const p = make(lv.id, age, age * 977 + lv.id.length);
      const total = p.rounds.length;
      assert.ok(total > 0 && total <= ROUNDS, lv.id);
      let steps = 0;
      while (!p.finished && steps++ < 200) {
        const r = p.cur;
        assert.equal(r.options.filter((o) => o.id === r.answer).length, 1, `${lv.id} ${r.prompt}`);
        assert.equal(new Set(r.options.map((o) => o.id)).size, r.options.length, `${lv.id} duplicate`);
        if (r.memory) {
          seen.memory++;
          languages.add(lv.id.slice(0, 3));
          const things = r.options.map((o) => o.thing);
          assert.equal(new Set(things).size * 2, things.length, `${lv.id}: every picture exactly twice`);
          for (const [a, b] of r.memory) { p.tap(a); p.tap(b); }
        } else if (r.pairs) {
          for (const [a, b] of r.pairs) { p.tap(a); p.tap(b); }
        } else if (r.seq) {
          for (const v of r.seq) p.tap(r.options.find((o) => (o.kind === 'number' ? o.n : o.ch) === v && p.ex?.taken.includes(o.id) !== true).id);
        } else {
          if (r.boxes) { seen.missing++; assert.equal(r.options.find((o) => o.id === r.answer).ch, r.boxes[r.blank]); assert.equal(r.boxes.join(''), r.word); }
          if (r.ear) { seen.ear++; assert.ok(age >= 6 && r.say, lv.id); }
          p.tap(r.answer);
        }
      }
      assert.ok(p.finished, `${lv.id} age ${age} got stuck`);
    }
  }
  assert.ok(seen.missing > 20 && seen.memory > 20 && seen.ear > 20, JSON.stringify(seen));
  for (const l of ['en_', 'de_', 'fr_', 'it_', 'zh_']) assert.ok(languages.has(l), `a memory board in ${l}`);
});
