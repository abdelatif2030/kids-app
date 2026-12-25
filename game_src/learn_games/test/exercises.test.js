import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ALL_LEVELS, LevelPlay, ALPHABET, MATCH_Q, ORDER_NUMBERS_Q, ORDER_LETTERS_Q } from '../src/letters/levels.js';
import { EN_LEVELS, DE_LEVELS, FR_LEVELS, IT_LEVELS } from '../src/english/levels.js';
import { FreshMemory } from '../src/letters/fresh.js';
import { ROUNDS, letterById } from '../src/letters/sim.js';
import { isExercise, buildLetters, bareWord, sequenceRound, matchRound, startState, exerciseTap, exerciseHint, valueOf } from '../src/letters/exercises.js';

const make = (id, age, seed) => new LevelPlay(id, age, seed, null, null, { exercises: true });

test('words that can be built: three or four different letters, nothing else', () => {
  assert.deepEqual(buildLetters('أرنب'), ['أ', 'ر', 'ن', 'ب']);
  assert.deepEqual(buildLetters('cat'), ['c', 'a', 't']);
  for (const bad of ['', 'ab', 'apple', 'tomato', 'ice cream', 'بَط', 'ball', 'Anna']) assert.equal(buildLetters(bad), null, bad);
});

test('a sequence accepts only the next one in order and keeps what is built after a wrong tap', () => {
  const round = sequenceRound([2, 5, 9], (n) => ({ id: `n${n}`, kind: 'number', n }), () => 0.99);
  assert.equal(round.answer, 'n2');
  assert.notDeepEqual(round.options.map((o) => o.n), [2, 5, 9], 'never handed over already in order');
  const s = startState();
  assert.equal(exerciseTap(round, s, 'n5').type, 'wrong');
  assert.equal(exerciseHint(round, s), 'n2');
  assert.equal(exerciseTap(round, s, 'n2').type, 'step');
  assert.equal(exerciseTap(round, s, 'n9').type, 'wrong');
  assert.equal(s.done, 1);
  assert.equal(exerciseTap(round, s, 'n2'), null, 'a used tile does nothing');
  assert.equal(exerciseTap(round, s, 'n5').type, 'step');
  assert.equal(exerciseTap(round, s, 'n9').type, 'done');
});

test('matching: either side first, changing one’s mind is not a mistake, a wrong pair is', () => {
  const a = [{ id: 'L_a', kind: 'letter', ch: 'أ' }, { id: 'T_a', kind: 'thing', thing: 'rabbit' }];
  const b = [{ id: 'L_b', kind: 'letter', ch: 'ب' }, { id: 'T_b', kind: 'thing', thing: 'duck' }];
  for (let k = 0; k < 20; k++) {
    let x = k;
    const r = () => { x = (x * 37 + 11) % 101; return x / 101; };
    const round = matchRound([a, b], r);
    const at = (id) => round.options.findIndex((o) => o.id === id);
    // options alternate back row / front row: a letter never stands straight in front of its own picture
    assert.ok(Math.floor(at('L_a') / 2) !== Math.floor(at('T_a') / 2));
    assert.equal(round.answer, 'L_a');
  }
  const round = matchRound([a, b], () => 0.5);
  const s = startState();
  assert.equal(exerciseTap(round, s, 'L_a').type, 'select');
  assert.equal(exerciseHint(round, s), 'T_a');
  assert.equal(exerciseTap(round, s, 'L_b').type, 'select', 'another letter: just the new choice');
  assert.equal(exerciseTap(round, s, 'T_a').type, 'wrong');
  assert.equal(exerciseTap(round, s, 'T_b').type, 'select');
  const first = exerciseTap(round, s, 'L_b');
  assert.equal(first.type, 'step');
  assert.deepEqual(first.take.sort(), ['L_b', 'T_b']);
  assert.equal(exerciseTap(round, s, 'T_b'), null);
  exerciseTap(round, s, 'T_a');
  assert.equal(exerciseTap(round, s, 'L_a').type, 'done');
});

/** Plays a whole level by always tapping what is asked. */
function solve(p) {
  let taps = 0;
  while (!p.finished) {
    const round = p.cur;
    if (isExercise(round)) {
      const id = exerciseHint(round, p.ex || startState());
      const ev = p.tap(id);
      assert.ok(ev && ev.ok, `${round.prompt}: ${id}`);
    } else assert.equal(p.tap(round.any ? round.options[0].id : round.answer).ok, true);
    assert.ok(++taps < 80, 'stuck');
  }
  return taps;
}

test('every level with exercises keeps eight rounds, can be finished at every age, and no letter or number is wrong', () => {
  const made = { match: 0, build: 0, numbers: 0, letters: 0, latin: 0 };
  for (const lv of ALL_LEVELS) for (let age = 2; age <= 8; age++) for (let s = 1; s <= 12; s++) {
    const p = make(lv.id, age, s * 104729);
    assert.equal(p.rounds.length, ROUNDS, lv.id);
    for (const [i, round] of p.rounds.entries()) {
      assert.equal(new Set(round.options.map((o) => o.id)).size, round.options.length, `${lv.id} ${age} ${s}: ids`);
      if (!isExercise(round)) continue;
      assert.ok(i >= 2 && age >= 4, `${lv.id} ${age}: exercise at round ${i}`);
      if (round.memory) {
        assert.equal(round.options.length, round.memory.length * 2); // the memory board has its own tests (more_exercises.test.js)
      } else if (round.pairs) {
        made.match++;
        assert.equal(round.options.length, 4);
        assert.equal(new Set(round.options.filter((o) => o.kind === 'thing').map((o) => o.thing)).size, 2);
        assert.equal(new Set(round.options.filter((o) => o.kind === 'letter').map((o) => o.ch)).size, 2);
      } else {
        assert.equal(round.options.length, round.seq.length);
        assert.deepEqual([...round.options.map(valueOf)].sort(), [...round.seq].sort());
        if (typeof round.seq[0] === 'number') { made.numbers++; assert.deepEqual(round.seq, [...round.seq].sort((a, b) => a - b)); assert.equal(new Set(round.seq).size, round.seq.length); }
        else if (round.word) {
          made[round.ltr ? 'latin' : 'build']++;
          assert.equal(round.seq.join(''), round.word);
          assert.equal(round.show.type, 'thing');
        } else {
          made.letters++;
          const chars = ALPHABET.map((id) => letterById(id).ch);
          const from = chars.indexOf(round.seq[0]);
          assert.deepEqual(round.seq, chars.slice(from, from + round.seq.length), 'in the order of the alphabet');
        }
      }
    }
    solve(p);
  }
  for (const [k, n] of Object.entries(made)) if (k !== 'latin') assert.ok(n > 0, `no ${k} exercise was ever made`);
});

test('without the option a level is exactly what it was', () => {
  for (const id of ['letters', 'words', 'numbers', 'order']) for (const r of new LevelPlay(id, 6, 5).rounds) assert.ok(!isExercise(r));
  const a = new LevelPlay('letters', 6, 77).rounds.map((r) => r.key);
  const b = make('letters', 6, 77).rounds.map((r) => r.key);
  assert.deepEqual(a, b, 'an exercise keeps the key of the round it replaces');
});

test('exercises never speak a sentence that has no recording', () => {
  const lines = new Set(JSON.parse(readFileSync(new URL('../../../assets/games/learn_voice/lines.json', import.meta.url), 'utf8')).filter((l) => l.lang === 'ar').map((l) => l.text));
  const voiced = new Set(JSON.parse(readFileSync(new URL('../src/letters/voiced.json', import.meta.url), 'utf8')));
  const mem = new FreshMemory(null, 2900);
  for (let v = 0; v < 40; v++) for (const id of ['letters', 'words', 'numbers', 'order']) for (const age of [4, 6, 8]) {
    mem.begin(id);
    for (const r of new LevelPlay(id, age, 613 * v + age, mem, 'meadow', { exercises: true }).rounds) {
      if (!isExercise(r)) continue;
      // an instruction with no recording stays written only; once recorded it is said by itself
      if ([MATCH_Q, ORDER_NUMBERS_Q, ORDER_LETTERS_Q].includes(r.prompt)) assert.equal(!!r.mute, !voiced.has(r.prompt), r.prompt);
      for (const t of [...(r.say || []), r.reward].filter(Boolean)) assert.ok(lines.has(t), `no clip: ${t}`);
    }
  }
});

test('the other languages build the noun without its article', () => {
  assert.equal(bareWord('der Hund'), 'Hund');
  assert.equal(bareWord('la vache'), 'vache');
  assert.equal(bareWord("l'agnello"), 'agnello');
  assert.equal(bareWord('dog'), 'dog');
  assert.equal(bareWord('lamb'), 'lamb');
  for (const [name, list] of Object.entries({ en: EN_LEVELS, de: DE_LEVELS, fr: FR_LEVELS, it: IT_LEVELS })) {
    let n = 0;
    for (const lv of list) for (let s = 1; s <= 6; s++) {
      const p = make(lv.id, 6, s * 977);
      for (const r of p.rounds) if (r.seq) { n++; assert.equal(r.seq.join(''), r.word, lv.id); assert.equal(r.show.type, 'thing'); }
      solve(p);
    }
    assert.ok(n > 0, `${name}: no word to build`);
  }
});

