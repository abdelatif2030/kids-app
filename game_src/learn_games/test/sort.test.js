import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { makeSet, SortPlay, GROUPS, GROUP_IDS, COLOR_IDS, groupOf, basketsFor, perRound, groupPoolFor, colorRound, ROUNDS, WORDS } from '../src/sort/sim.js';
import { clipId } from '../src/kit/voice.js';

const mf = readFileSync(new URL('../../../assets/games/learn_voice/manifest.js', import.meta.url), 'utf8');
const manifest = JSON.parse(mf.slice(mf.indexOf('{'), mf.lastIndexOf('}') + 1));
const hasClip = (t) => manifest.ar.includes(clipId(t, 'ar'));

test('every thing belongs to exactly one group and has its words', () => {
  const all = GROUP_IDS.flatMap((g) => GROUPS[g].items);
  assert.equal(new Set(all).size, all.length);
  for (const it of all) {
    assert.ok(groupOf(it));
    assert.ok(WORDS[it] && WORDS[it][0] && WORDS[it][1] && WORDS[it][2], it);
  }
});

test('five rounds; every basket of a round gets at least one thing', () => {
  for (const age of [1, 2, 3, 4, 5, 6, 7, 8]) {
    for (let seed = 1; seed < 40; seed++) {
      const set = makeSet(age, seed);
      assert.equal(set.length, ROUNDS);
      set.forEach((r, i) => {
        assert.equal(r.items.length, perRound(age, i));
        assert.equal(r.groups.length, basketsFor(age, i));
        for (const g of r.groups) assert.ok(r.items.some((it) => r.of[it] === g), `round ${i} basket ${g} empty`);
        for (const it of r.items) assert.ok(r.groups.includes(r.of[it]) && GROUPS[r.of[it]].items.includes(it));
        assert.equal(r.byColor, colorRound(age, i));
        assert.ok(r.groups.every((g) => !!GROUPS[g].byColor === r.byColor), 'kinds and colours are never mixed in a round');
        assert.equal(new Set(r.items).size, r.items.length, 'no twin in a round');
      });
    }
  }
});

test('younger children get two baskets; older ones three from round 3', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => basketsFor(4, i)), [2, 2, 2, 2, 2]);
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => basketsFor(6, i)), [2, 2, 3, 3, 3]);
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => basketsFor(8, i)), [2, 3, 3, 4, 4]);
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => basketsFor(1, i)), [2, 2, 2, 2, 2]);
});

test('a wrong basket bounces back; after two misses the right one glows; first try is recorded', () => {
  const p = new SortPlay(5, 9);
  const right = p.rightBasket;
  const wrong = right === 0 ? 1 : 0;
  assert.equal(p.drop(wrong).ok, false);
  assert.equal(p.hint, -1);
  assert.equal(p.drop(wrong).ok, false);
  assert.equal(p.hint, right);
  const ev = p.drop(right);
  assert.equal(ev.ok, true);
  assert.equal(ev.first, false);
  assert.equal(p.misses, 0);
  const ev2 = p.drop(p.rightBasket);
  assert.equal(ev2.first, true);
});

test('a robot sorting everything right finishes the set with all first tries', () => {
  const p = new SortPlay(6, 3);
  let rounds = 0;
  let guard = 0;
  while (!p.finished && guard++ < 100) {
    const ev = p.drop(p.rightBasket);
    assert.ok(ev.ok);
    if (ev.roundDone) rounds++;
  }
  assert.equal(rounds, ROUNDS);
  assert.equal(p.log.length, [0, 1, 2, 3, 4].reduce((n, i) => n + perRound(6, i), 0));
  assert.ok(p.log.every((l) => l.first));
});

test('the baskets grow with the child: ten kinds, 100+ things, the look-alikes only from five', () => {
  assert.equal(GROUP_IDS.length, 10);
  const all = GROUP_IDS.flatMap((g) => GROUPS[g].items);
  assert.ok(all.length >= 100, `${all.length} things`);
  assert.ok(!groupPoolFor(4).includes('sea') && !groupPoolFor(4).includes('birds'));
  assert.ok(groupPoolFor(5).includes('sea') && groupPoolFor(8).length === 10);
});

test('every word that is spoken already has a recording (a thing, then its group)', () => {
  const miss = [];
  for (const g of [...GROUP_IDS, ...COLOR_IDS]) {
    if (!hasClip(GROUPS[g].say)) miss.push(`group ${GROUPS[g].say}`);
    for (const it of GROUPS[g].items) if (!hasClip(WORDS[it][0])) miss.push(`${it}: ${WORDS[it][0]}`);
  }
  assert.deepEqual(miss, []);
});

test('every age 1-8 can play a whole set to the end with hardly any repeated thing', () => {
  for (const age of [1, 2, 3, 4, 5, 6, 7, 8]) {
    for (let seed = 1; seed < 30; seed++) {
      const p = new SortPlay(age, seed);
      const seen = new Set();
      let twice = 0;
      for (const r of p.rounds) for (const it of r.items) { if (seen.has(it)) twice++; seen.add(it); }
      assert.ok(twice <= 6, `${twice} repeats (age ${age})`); // only the small groups of the youngest can run out
      let guard = 0;
      while (!p.finished && guard++ < 100) assert.ok(p.drop(p.rightBasket).ok);
      assert.ok(p.finished);
    }
  }
});

test('every thing of every basket is a real picture (no beach-ball placeholder)', () => {
  const DIMS = JSON.parse(readFileSync(new URL('../src/kit/art_dims.json', import.meta.url), 'utf8'));
  const CODE = new Set(['../src/kit/things3d.js', '../src/kit/toys3d.js'].flatMap((f) => [...readFileSync(new URL(f, import.meta.url), 'utf8').matchAll(/^  ([a-z_0-9]+)\s*[:(]/gm)].map((m) => m[1])));
  const bad = [...GROUP_IDS, ...COLOR_IDS].flatMap((g) => GROUPS[g].items).filter((id) => !DIMS[id] && !CODE.has(id));
  assert.deepEqual(bad, []);
});

test('older children also sort by colour: the last round at six, the last two at seven and eight; the baskets are coloured', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => colorRound(5, i)), [false, false, false, false, false]);
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => colorRound(6, i)), [false, false, false, false, true]);
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => colorRound(8, i)), [false, false, false, true, true]);
  assert.equal(COLOR_IDS.length, 8);
  for (const c of COLOR_IDS) assert.ok(GROUPS[c].items.length >= 3 && GROUPS[c].byColor, c);
  // a whole game by colour can be played right to the end
  for (const age of [6, 7, 8]) for (let seed = 1; seed < 40; seed++) {
    const p = new SortPlay(age, seed);
    let guard = 0;
    while (!p.finished && guard++ < 100) { const ev = p.drop(p.rightBasket); assert.ok(ev.ok); }
    assert.ok(p.finished);
  }
});
