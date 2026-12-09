// ROUND 2 quality loop, round 9: reduced-motion completeness — every continuous animation must be
// gated by the reduce-motion preference (a strict accessibility requirement for the brief).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const world = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');
const ui = fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('main.js: all continuous motion is gated by reduceMotion', () => {
  assert.ok(main.includes('matchMedia(\'(prefers-reduced-motion: reduce)\')'), 'reads the OS preference');
  assert.ok(main.includes('if (!this.reduceMotion) this.turntable.rotation.y'), 'turntable spin gated');
  assert.ok(main.includes('this.reduceMotion ? 0 : Math.sin(tt * 0.3)'), 'results sway gated');
  assert.ok(main.includes('this.reduceMotion ? this.baseFov'), 'FOV pulse gated');
  assert.ok(main.includes('const bob = this.reduceMotion ? 0 :'), 'driving bob gated');
  assert.ok(/if \(this\.reduceMotion \|\| !this\.root\) return;/.test(main), 'confetti off for reduce-motion');
});

test('world.js: flags, balloons, dancers and bird wings are gated by reduce-motion', () => {
  assert.ok(/strips\[i\]\.rotation\.x = reduceMotion \? 0/.test(world), 'flags stilled');
  assert.ok(/b\.position\.y = u\.by \+ \(reduceMotion \? 0/.test(world), 'balloons stilled');
  assert.ok(/d\.position\.y = 2\.3 \+ \(reduceMotion \? 0/.test(world), 'dancers stilled');
  assert.ok(/if \(!reduceMotion\) \{[\s\S]{0,60}flap/.test(world), 'bird wings stilled');
});

test('ui.js: CSS animations are switched off under prefers-reduced-motion', () => {
  assert.ok(/@media \(prefers-reduced-motion: reduce\)/.test(ui), 'a reduce-motion media block exists');
  assert.ok(ui.includes('.cr-safe{animation:none}'), 'screen fades off');
  assert.ok(ui.includes('.cr-toast.show{animation:none}'), 'toast pop off');
});
