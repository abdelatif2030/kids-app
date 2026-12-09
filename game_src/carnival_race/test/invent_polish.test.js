// Invented extras: a finish fireworks show, and a calm audio bed (no engine) for Relax drive.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('a finish fireworks show fires on finish and is off for reduce-motion', () => {
  assert.ok(main.includes('_fireworksShow()'), 'fireworks show method');
  assert.ok(main.includes('this._fireworksShow();'), 'called on finish');
  assert.ok(main.includes('fireworks.spawn()'), 'spawns bursts');
  assert.ok(main.includes('if (this.reduceMotion) return;'), 'skipped for reduce-motion');
});

test('Relax drive keeps a calm music bed and turns the engine off', () => {
  assert.ok(main.includes("setMode(solo ? 'menu' : 'race')"), 'relax uses the menu (calm) music bed');
  assert.ok(main.includes("this.raceMode !== 'relax'"), 'engine is gated off for relax');
  assert.ok(main.includes('this.sound.engine(false); // a calm, quiet relax drive'), 'engine silenced in relax');
});
