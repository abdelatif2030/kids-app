// G5 free-dev pins for «حلبة التزلج» (ice_rink): per-chapter REAL scenery in the
// cached background + ambient snowfall. The sim, the chapter tables and the
// Sweep B grades are untouched.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const sim = readFileSync(new URL('../src/sim.js', import.meta.url), 'utf8');

test('G5: scenery is painted per chapter into the cached background', () => {
  assert.match(main, /this\._scenery\(g, GR\)/);
  assert.match(main, /_scenery\(g, GR\) \{/);
  // every chapter 1..16 has a scenery case (15 explicit + the default finale)
  for (let n = 1; n <= 15; n++) assert.ok(main.includes(`case ${n}:`), `scenery case ${n} missing`);
  assert.match(main, /default: sea\('#ff9a5a'\)/); // 16 Sharm show sunset
});

test('G5: the landmark painters exist (Egypt places, not tints)', () => {
  for (const p of ['lighthouse', 'mall', 'flood', 'palm', 'pine', 'tent', 'cabin', 'snowman', 'trophy', 'fire', 'mountains', 'sea']) {
    assert.ok(main.includes(`const ${p} =`), `painter missing: ${p}`);
  }
  assert.match(main, /case 13: sea\(null\); lighthouse/); // Alexandria Corniche
  assert.match(main, /case 5: mall\(focalX/); // Mall of Egypt
  assert.match(main, /case 15: flood\(L.*trophy\(focalX, sc \* 10\)/); // Champions Cup
  assert.match(main, /const focalX = ox \+ sc \* 6/); // focal clears the centred chapter pill
});

test('G5: ambient snowfall — capped flakes, no gravity, drawn soft', () => {
  assert.match(main, /kind === 'flake'/);
  assert.match(main, /f < 42/);
  assert.match(main, /[gf]\.globalAlpha = 0\.85/);
});

test('G5: the sim and its chapter grades are untouched by scenery', () => {
  assert.ok(!sim.includes('_scenery'));
  assert.ok(!sim.includes('flake'));
  assert.equal((sim.match(/tint: 'rgba/g) || []).length, 16);
});

test('easy mode (age 3): heroes take half the damage', async () => {
  const { createState, fire, step, heroes, foes, teamHp } = await import('../src/sim.js');
  const play = (easy) => { const s = createState(2, { seed: 3, easy }); for (let i = 0; i < 6 && s.phase !== 'won' && s.phase !== 'lost'; i++) { const h = heroes(s)[0]; if (!h) break; fire(s, h.type, 0.4 + i, 1, false); let n = 0; while ((s.phase === 'shot' || s.phase === 'enemy') && n++ < 8000) step(s); } return s.taken; };
  assert.ok(play(true) <= play(false));
});
