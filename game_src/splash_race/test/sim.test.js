import { test } from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { Race, Cup, ROUNDS, HALF, TROUGH, FLOOR, SWIMMERS, normalizeSave, STAMPS, stampEntries, stampClipName, botInput, buildCourse } from '../src/sim.js';

const DT = 1 / 30;
/** Plays one leg with the robot (or with a fixed input) and returns it with its time, countdown included. */
function play(level, leg, { seed = 1, easy = false, input } = {}) {
  const r = new Race({ level, leg, seed, easy });
  let t = 0;
  while (r.state !== 'done' && t < 400) { r.step(DT, input ? input(r) : botInput(r)); t += DT; }
  return { r, t };
}

test('the robot finishes every leg of every level; each level lasts about three minutes', () => {
  for (const [i, rd] of ROUNDS.entries()) {
    const cup = new Cup(i);
    let total = 0;
    const line = [];
    for (let leg = 0; leg < rd.legs.length; leg++) {
      const { r, t } = play(i, leg);
      assert.equal(r.state, 'done', `level ${rd.id} leg ${leg} never finished`);
      assert.ok(r.player.done);
      cup.add(r);
      total += t;
      line.push(`${r.kind} ${Math.round(t)}s #${r.player.place} c${r.coins} b${r.bonks}`);
    }
    console.log(`level ${rd.id}: ${Math.round(total)}s cup #${cup.place} (${cup.stars}*) | ${line.join(' | ')}`);
    assert.ok(cup.over);
    assert.ok(total > 150 && total < 240, `level ${rd.id} lasts ${Math.round(total)}s`);
    assert.ok(cup.place <= 3, `level ${rd.id} too hard for a good player (#${cup.place})`);
  }
});

test('a child who only watches still finishes every leg; playing well beats it', () => {
  for (let i = 0; i < ROUNDS.length; i++) {
    let lazyPts = 0;
    for (let leg = 0; leg < 4; leg++) {
      const { r, t } = play(i, leg, { input: () => ({}) });
      assert.equal(r.state, 'done', `idle level ${i + 1} leg ${leg} stuck at ${Math.round(r.player.s)}/${r.len}`);
      assert.ok(t < 150, `idle leg too long: ${Math.round(t)}s`);
      lazyPts += [10, 8, 6, 5, 4, 3][r.player.place - 1];
    }
    assert.ok(lazyPts < 40, 'doing nothing does not win the cup');
  }
});

test('age 3-4 (easy) finishes too, starts with a life ring and places at least as well', () => {
  assert.equal(new Race({ easy: true }).player.ring, 1);
  for (const i of [0, 5, 11]) {
    const cup = new Cup(i);
    for (let leg = 0; leg < 4; leg++) cup.add(play(i, leg, { easy: true }).r);
    assert.ok(cup.place <= 2);
  }
});

test('levels differ: every level has its own order of legs and set pieces', () => {
  const sig = ROUNDS.map((r) => r.legs.map((l) => `${l.kind}:${l.len}:${l.features.join(',')}`).join('|'));
  assert.equal(new Set(sig).size, ROUNDS.length);
  assert.ok(ROUNDS.length >= 12);
  for (const r of ROUNDS) assert.ok(new Set(r.legs.map((l) => l.kind)).size >= 2, `level ${r.id} is one mode only`);
  for (const k of ['swim', 'rapids', 'slide', 'dive']) assert.ok(ROUNDS.some((r) => r.legs.some((l) => l.kind === k)));
  // every set piece named is one the builder knows, and lands on the course
  for (const r of ROUNDS) {
    for (const leg of r.legs) {
      const c = buildCourse(leg, () => 0.5);
      for (const list of Object.values(c)) for (const o of list) assert.ok(o.s > 0 && o.s < leg.len, `${r.id} item outside the leg`);
    }
  }
});

test('strokes: on the beat is perfect, between beats is off; a good stroke leaps a wall', () => {
  const w = new Race({ level: 0, leg: 0 });
  w.state = 'race';
  w.time = w.beat * 3;
  assert.equal(w.act(), 'perfect');
  w.time += w.beat * 0.5;
  w.player.lastAct = -9;
  assert.equal(w.act(), 'off');
  const v = new Race({ level: 0, leg: 0 });
  v.state = 'race';
  for (const k of Object.keys(v.course)) v.course[k] = [];
  v.course.walls = [{ s: 8, x0: -HALF, x1: HALF }];
  Object.assign(v.player, { x: 0, s: 4.5, v: 4 });
  v.time = v.beat * 2;
  v.act();
  let hit = false;
  for (let i = 0; i < 40; i++) for (const e of v.step(DT, {})) if (e.type === 'bonk') hit = true;
  assert.ok(!hit && v.player.s > 8);
});

test('slide: a jump carries over the gap, a flip in the air pays on landing', () => {
  const r = new Race({ level: 0, leg: 1 });
  r.state = 'race';
  for (const k of Object.keys(r.course)) r.course[k] = [];
  r.course.jumps = [{ s: 10, gap: 20 }];
  Object.assign(r.player, { s: 9.5, v: 14 });
  let landed = null;
  let flipped = false;
  for (let i = 0; i < 90; i++) {
    const ev = r.step(DT, {});
    if (r.player.air > 0 && !flipped) flipped = r.act() === 'flip';
    for (const e of [...ev, ...r.events]) if (e.type === 'land') landed = e;
  }
  assert.ok(flipped);
  assert.ok(landed && landed.flips === 1, 'the flip was counted');
  assert.ok(r.player.s > 30);
});

test('dive: out of air floats up, breathes and carries on; a bubble refills', () => {
  const r = new Race({ level: 0, leg: 3 });
  r.state = 'race';
  for (const k of Object.keys(r.course)) r.course[k] = [];
  r.player.breath = 0.01;
  const seen = [];
  for (let i = 0; i < 30 * 5; i++) for (const e of r.step(DT, { y: -1 })) seen.push(e.type);
  assert.ok(seen.includes('breath') && seen.includes('gasp'));
  r.player.breath = 0.2;
  r.course.bubbles = [{ s: r.player.s + 0.2, x: r.player.x, y: r.player.y, got: false }];
  r.step(DT, {});
  assert.equal(r.player.breath, 1);
});

test('everyone stays inside the course (ropes, slide walls, sea floor)', () => {
  for (const leg of [0, 1, 3]) {
    const r = new Race({ level: 0, leg });
    for (let i = 0; i < 30 * 60; i++) {
      r.step(DT, { x: Math.sin(i / 25) * 2, y: Math.sin(i / 17) * 2 });
      for (const s of r.swimmers) {
        assert.ok(Math.abs(s.x) <= (r.kind === 'slide' ? TROUGH : HALF) + 0.8);
        assert.ok(s.y >= FLOOR && s.y <= 6);
      }
    }
  }
});

test('a life ring saves the next bump', () => {
  const w = new Race({ level: 0, leg: 0 });
  w.state = 'race';
  w.player.ring = 1;
  w._bonk(w.player, 'buoy', 1);
  assert.equal(w.bonks, 0);
  assert.equal(w.player.ring, 0);
  w.player.grace = 0;
  w._bonk(w.player, 'buoy', 1);
  assert.equal(w.bonks, 1);
});

test('the cup adds leg points; stars by overall place', () => {
  const cup = new Cup(0);
  const r = play(0, 0).r;
  cup.add(r);
  assert.equal(cup.leg, 1);
  assert.equal(cup.points.length, SWIMMERS.length);
  assert.equal(cup.points.reduce((a, b) => a + b, 0), 36);
  assert.ok(cup.stars >= 1 && cup.stars <= 3);
});

test('old and damaged saves load safely', () => {
  for (const bad of [null, 1, 'x', { unlocked: 99, stars: { 1: 9 } }, { at: { level: 3 } }]) {
    const s = normalizeSave(bad);
    assert.ok(s.unlocked >= 1 && s.unlocked <= ROUNDS.length);
    assert.equal(s.at, undefined);
  }
  // a finished old six-level tour keeps everything and opens level seven
  const old = { unlocked: 6, stars: { 1: 3, 6: 2 }, stamps: { 1: true, 6: true }, muted: true };
  assert.deepEqual(normalizeSave(old), { unlocked: 7, stars: { 1: 3, 6: 2 }, stamps: { 1: true, 6: true }, muted: true });
  const half = normalizeSave({ unlocked: 3, at: { level: 2, leg: 2, pts: [10, 8, 6, 5, 4, 3], coins: 12 } });
  assert.deepEqual(half.at, { level: 2, leg: 2, pts: [10, 8, 6, 5, 4, 3], coins: 12 });
});

test('stamp album: earned by finishing; locked facts never leak', () => {
  assert.deepEqual(STAMPS.map((s) => s.roundId), ROUNDS.map((r) => r.id));
  for (const s of STAMPS) assert.ok(s.icon && s.fact.ar.length > 10 && s.fact.en.length > 10 && s.hint.ar && s.hint.en);
  for (const e of stampEntries(null)) {
    assert.deepEqual(Object.keys(e).sort(), ['hint', 'roundId', 'unlocked']);
    const blob = JSON.stringify(e);
    for (const s of STAMPS) assert.ok(!blob.includes(s.fact.ar) && !blob.includes(s.fact.en));
  }
  const got = stampEntries({ stamps: { 1: true }, stars: { 3: 2 } });
  assert.deepEqual(got.map((e) => e.unlocked).slice(0, 4), [true, false, true, false]);
  assert.equal(got[0].fact.en, STAMPS[0].fact.en);
});

test('recorded stamp clips exist for the places that have a listen button', () => {
  for (let i = 1; i <= 6; i++) {
    assert.equal(stampClipName({ roundId: i }), `stamp${i}_1`);
    assert.ok(fs.existsSync(new URL(`../../../assets/games/splash_race/voice/ar/stamp${i}_1.mp3`, import.meta.url)), `clip ${i}`);
  }
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(main.includes('playClip(stampClipName(e)'), 'stamp card has a tap-to-listen button');
});
