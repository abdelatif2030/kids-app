// ROUND 2 item 4: Tutorial 2.0 — a stuck watcher that shows a hint only after ~5 s of not moving, hides on movement, never nags.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { StuckWatcher } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const i18nSrc = fs.readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8');

test('a stuck child gets a hint after ~5 s, and it hides the moment they move', () => {
  const w = new StuckWatcher();
  let shown = -1;
  for (let k = 0; k < 600; k++) {
    const act = w.step(1 / 60, 0.5); // barely moving
    if (act === 'show' && shown < 0) shown = k / 60;
  }
  assert.ok(shown >= 4.9 && shown < 5.2, `first hint at ~5 s (got ${shown.toFixed(2)})`);
  assert.equal(w.step(1 / 60, 10), 'hide', 'moving hides the hint');
  assert.equal(w.hintOn, false);
});

test('a moving child never sees the hint; the watcher does not nag (cooldown)', () => {
  const w = new StuckWatcher();
  for (let k = 0; k < 600; k++) assert.notEqual(w.step(1 / 60, 12), 'show', 'no hint while driving');
  const w2 = new StuckWatcher({ after: 1, cooldown: 8 });
  let hints = 0;
  for (let k = 0; k < 60 * 20; k++) if (w2.step(1 / 60, 0) === 'show') hints++;
  assert.equal(hints, 3, '20 s stuck at after=1/cooldown=8 -> exactly 3 hints, never spam');
});

test('main wires the stuck hint (race phase only, translated)', () => {
  assert.ok(main.includes('new StuckWatcher'), 'a watcher is created per race');
  assert.ok(/race\.phase === 'race'[\s\S]{0,200}this\.stuck\.step/.test(main), 'steps only during the race phase');
  assert.ok(main.includes("t('stuckHint')"), 'the hint text is shown');
  assert.ok(/stuckHint:\s*\[/.test(i18nSrc), 'stuckHint translated');
});
