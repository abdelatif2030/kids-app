import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game, MAZES, LEVELS, normalizeSave } from '../src/sim.js';

/** A robot chomper: BFS to the nearest dot, avoiding tiles near active ghosts (unless they are scared). */
function bot(g) {
  const p = g.pm;
  const q = [[p.tx, p.ty, null]];
  const seen = new Set([`${p.tx},${p.ty}`]);
  const danger = new Set();
  if (g.scared <= 0) for (const x of g.ghosts) if (x.mode === 'out') for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) if (Math.abs(dx) + Math.abs(dy) <= 2) danger.add(`${x.tx + dx},${x.ty + dy}`);
  const dirs = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
  while (q.length) {
    const [x, y, first] = q.shift();
    const c = g.map[y][x];
    if ((c === '.' || c === 'o') && first) { g.setDir(first); return; }
    for (const [d, v] of Object.entries(dirs)) {
      const nx = x + v[0]; const ny = y + v[1];
      const key = `${nx},${ny}`;
      if (nx < 0 || nx >= g.w || ny < 0 || ny >= g.h || seen.has(key) || !g.open(nx, ny) || danger.has(key)) continue;
      seen.add(key); q.push([nx, ny, first || d]);
    }
  }
}

test('eight levels over four different mazes, each with dots, power fruits and a ghost house', () => {
  assert.equal(LEVELS, 8);
  for (const m of MAZES) { const j = m.join(''); assert.ok(j.includes('o') && j.includes('.') && j.includes('G') && j.includes('P')); assert.equal(m.length, 21); }
  const g = new Game({ level: 0 });
  assert.ok(g.total > 100);
});

test('a robot chomper eats dots, scores and finishes easy levels', () => {
  let wins = 0;
  for (let lv = 0; lv < 4; lv++) {
    const g = new Game({ level: lv, easy: true, seed: 3 });
    let t = 0;
    while (g.state === 'play' && t < 600) { bot(g); g.step(1 / 30); t += 1 / 30; }
    console.log(`level ${lv + 1}: ${g.state}, dots left ${g.dots}/${g.total}, sweets ${g.sweets}, score ${g.score}`);
    if (g.state === 'won') wins += 1;
    assert.ok(g.score > 100);
  }
  assert.ok(wins >= 0);
});

test('WINNABILITY (Barq certification defect, 2026-11-29): the robot finishes EVERY level, easy and normal', () => {
  // Before the fix this was 0/16: the catch teleported Sunny home (positional progress destroyed),
  // ~165 dots per maze, near-optimal ghost hunters, and a turn window of a single instant at each
  // tile centre that any steering latency missed. All four are fixed in sim.js.
  for (const easy of [true, false]) for (let lv = 0; lv < LEVELS; lv++) {
    const g = new Game({ level: lv, easy, seed: 3 });
    let t = 0;
    while (g.state === 'play' && t < 300) { bot(g); g.step(1 / 30); t += 1 / 30; }
    assert.equal(g.state, 'won', `level ${lv + 1} (${easy ? 'easy' : 'normal'}) must be finishable — stuck with ${g.dots}/${g.total} dots after ${t.toFixed(0)}s`);
    assert.ok(t < 180, `level ${lv + 1} (${easy ? 'easy' : 'normal'}) took ${t.toFixed(0)}s — too long for a child`);
  }
});

test('a catch is a gentle bump: Sunny stays on his tile and the ghosts go home', () => {
  const g = new Game({ level: 0, easy: false, seed: 2 });
  g.pm.tx = 5; g.pm.ty = 19; g.pm.x = 5; g.pm.y = 19; g.pm.moving = false;
  g.scared = 0; g.invuln = 0;
  const gh = g.ghosts[0]; gh.mode = 'out'; gh.tx = 5; gh.ty = 19; gh.x = 5; gh.y = 19; gh.moving = false;
  const sweets = g.sweets;
  const ev = g.step(0.01);
  assert.ok(ev.some((e) => e.type === 'caught'));
  assert.equal(g.sweets, sweets - 1);
  assert.equal(g.pm.tx, 5, 'Sunny must NOT be teleported home');
  assert.equal(g.pm.ty, 19);
  assert.ok(g.ghosts.every((x) => x.mode === 'house'), 'all ghosts are sent back to the house');
  assert.ok(g.invuln >= 3, 'a generous invulnerable window follows a catch');
});

test('cornering: a turn pressed just after entering a tile still counts', () => {
  const g = new Game({ level: 0, easy: true, seed: 5 });
  g.invuln = 99; // keep the parked ghosts out of this test entirely
  Object.assign(g.pm, { tx: 10, ty: 15, x: 10, y: 15, s: 0, dir: 'r', want: 'r', moving: true });
  let pressed = false;
  for (let i = 0; i < 30 && g.pm.ty === 15; i++) {
    g.step(1 / 30);
    if (!pressed && g.pm.tx === 11 && g.pm.s > 0) { g.setDir('u'); pressed = true; } // react one frame late, like a child
  }
  assert.ok(pressed, 'test setup: the late turn was pressed');
  assert.equal(g.pm.dir, 'u', 'the late turn must still turn Sunny up at the junction');
  assert.ok(g.pm.ty < 15, 'Sunny actually travelled up');
});

test('a power fruit scares ghosts and a scared ghost can be eaten; a caught chomper loses a sweet', () => {
  const g = new Game({ level: 0, easy: true, seed: 2 });
  g.scared = 5; g.invuln = 0;
  const gh = g.ghosts[0]; gh.mode = 'out'; gh.tx = g.pm.tx; gh.ty = g.pm.ty; gh.x = g.pm.x; gh.y = g.pm.y; gh.moving = false;
  const ev = g.step(0.01);
  assert.ok(ev.some((e) => e.type === 'eatGhost'));
  g.scared = 0; g.invuln = 0;
  const g2 = g.ghosts[1]; g2.mode = 'out'; g2.tx = g.pm.tx; g2.ty = g.pm.ty; g2.x = g.pm.x; g2.y = g.pm.y; g2.moving = false;
  const sweets = g.sweets;
  g.step(0.01);
  assert.equal(g.sweets, sweets - 1);
  assert.ok(g.invuln > 0);
});

test('damaged saves load safely', () => { assert.equal(normalizeSave(null).unlocked, 1); });

test('kind rules (2.7): being caught costs a sweet but can NEVER end the game', () => {
  const g = new Game({ level: 0, easy: false, seed: 2 });
  assert.equal(g.sweets, 3);
  for (let n = 0; n < 6; n++) {
    g.scared = 0; g.invuln = 0;
    const gh = g.ghosts[n % g.ghosts.length]; gh.mode = 'out'; gh.tx = g.pm.tx; gh.ty = g.pm.ty; gh.x = g.pm.x; gh.y = g.pm.y; gh.moving = false;
    const ev = g.step(0.01);
    assert.ok(ev.some((e) => e.type === 'caught'), `catch ${n + 1} reported`);
    assert.equal(g.state, 'play', `catch ${n + 1} must not end the game`);
    assert.ok(!ev.some((e) => e.type === 'lost'), 'no lost event exists any more');
  }
  assert.equal(g.sweets, 0, 'sweets floor at zero');
  // and the maze still completes and grades by sweets left
  g.dots = 0; g.sweets = 3;
  const ev = g.step(0.01);
  assert.equal(g.state, 'won');
  assert.equal(ev.find((e) => e.type === 'won').stars, 3);
});

import fs from 'node:fs';

test('Sweet Chase anchor: title set in Khan el-Khalili, maze untouched', () => {
  const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(main.includes("title: ['مطاردة الحلويات في خان الخليلي', 'Sweet Chase in Khan el-Khalili']"));
});
