import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tilesFor, makeRounds, ShapesPlay, question, reward, shapeById, colorById, colorsFor, boardNamesFor, BOARDS, SHAPES, COLORS, ROUNDS } from '../src/shapes/sim.js';
import { clipId } from '../src/kit/voice.js';

const mf = readFileSync(new URL('../../../assets/games/learn_voice/manifest.js', import.meta.url), 'utf8');
const manifest = JSON.parse(mf.slice(mf.indexOf('{'), mf.lastIndexOf('}') + 1));
const hasClip = (t) => manifest.ar.includes(clipId(t, 'ar'));

test('Egyptian Arabic questions with the right gender', () => {
  assert.equal(question(shapeById('circle'), colorById('red')), 'فين الدايرة الحمرا؟');
  assert.equal(question(shapeById('square'), colorById('red')), 'فين المربع الأحمر؟');
  assert.equal(question(shapeById('star'), colorById('yellow')), 'فين النجمة الصفرا؟');
  assert.equal(question(shapeById('heart'), colorById('green')), 'فين القلب الأخضر؟');
  assert.equal(question(shapeById('triangle'), colorById('orange')), 'فين المثلث البرتقالي؟');
  assert.equal(question(shapeById('circle'), null), 'فين الدايرة؟');
  assert.equal(reward(shapeById('circle'), colorById('blue')), 'دي دايرة زرقا');
  assert.equal(reward(shapeById('triangle'), null), 'ده مثلث');
  assert.equal(question(shapeById('crescent'), colorById('pink')), 'فين الهلال الوردي؟');
});
test('exactly one tile is the answer, no two tiles are the same pair, age 6 mixes colours and shapes', () => {
  for (const age of [1, 2, 3, 4, 5, 6, 7, 8]) for (let s = 1; s < 80; s++) {
    const p = new ShapesPlay(age, s);
    for (let r = 0; r < ROUNDS; r++) {
      const tiles = p.tiles;
      assert.equal(tiles.length, tilesFor(age));
      assert.equal(tiles.filter((t) => p.isAnswer(t)).length, 1, `age ${age} seed ${s}`);
      assert.equal(new Set(tiles.map((t) => `${t.shape}-${t.color}`)).size, tiles.length);
      if (age >= 6 && !p.colorless) {
        const t = p.target;
        assert.ok(tiles.some((x) => x.color === t.color && x.shape !== t.shape), 'a same-colour tile');
        assert.ok(tiles.some((x) => x.shape === t.shape && x.color !== t.color), 'a same-shape tile');
      }
      p.tap(tiles.find((t) => p.isAnswer(t)).id);
    }
    assert.ok(p.finished);
  }
});
test('age 4 asks for the shape only, with the three easy shapes', () => {
  for (let s = 1; s < 40; s++) for (const age of [1, 2, 3, 4]) for (const t of makeRounds(age, s)) assert.ok(['circle', 'square', 'triangle'].includes(t.shape));
});
test('miss, hint and first-try reporting', () => {
  const p = new ShapesPlay(5, 9);
  const wrong = p.tiles.find((t) => !p.isAnswer(t));
  assert.equal(p.tap(wrong.id).firstMiss, true);
  p.tap(wrong.id);
  assert.ok(p.hint);
  assert.equal(p.tap(p.hint).first, false);
});

test('eighteen shapes and seven colours; boards of five; young children only the first board', () => {
  assert.equal(SHAPES.length, 18);
  assert.equal(COLORS.length, 7);
  assert.equal(colorsFor(5).length, 5);
  assert.equal(colorsFor(6).length, 7);
  for (const b of Object.values(BOARDS)) { assert.equal(b.length, 5); assert.ok(b.every((id) => shapeById(id))); }
  for (let age = 1; age <= 4; age++) assert.deepEqual(boardNamesFor(age), ['basic']);
  const seen = new Set();
  for (let s = 1; s < 120; s++) seen.add(new ShapesPlay(8, s).board.join());
  assert.equal(seen.size, 4);
});

test('every question and every sentence of every shape and colour has a recording', () => {
  const miss = [];
  for (const sh of SHAPES) {
    for (const t of [question(sh, null), reward(sh, null)]) if (!hasClip(t)) miss.push(t);
    if (BOARDS.flat.includes(sh.id)) continue; // the five flat shapes are asked by name only
    for (const c of COLORS) for (const t of [question(sh, c), reward(sh, c)]) if (!hasClip(t)) miss.push(t);
  }
  assert.deepEqual(miss, []);
});

test('a board of flat shapes is asked by name only, exactly one tile is the answer, a whole game can be played', () => {
  let n = 0;
  for (let s = 1; s < 200; s++) {
    const p = new ShapesPlay(8, s);
    if (!p.colorless) continue;
    n++;
    assert.equal(p.askColor, false);
    for (let r = 0; r < ROUNDS; r++) {
      assert.equal(p.tiles.filter((t) => p.isAnswer(t)).length, 1);
      assert.equal(new Set(p.tiles.map((t) => t.shape)).size, p.tiles.length);
      p.tap(p.tiles.find((t) => p.isAnswer(t)).id);
    }
    assert.ok(p.finished);
  }
  assert.ok(n > 10);
});
