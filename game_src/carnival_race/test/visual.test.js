// Backlog A.10: living title + screen fades. Source-pinned (needs DOM/WebGL to see).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const ui = fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('the title screen camera slowly orbits the funfair, and is still for reduce-motion', () => {
  assert.ok(main.includes("this.mode === 'menu' && !this.reduceMotion"), 'title orbit guarded by reduce-motion');
  assert.ok(main.includes('Math.sin(a) * d'), 'orbits on a circle');
  assert.ok(main.includes('const a = tt * 0.18'), 'slow orbit speed');
});

test('screens fade in instead of snapping, and fades are off for reduce-motion', () => {
  assert.ok(ui.includes('@keyframes crFade'), 'fade keyframes');
  assert.ok(ui.includes('.cr-safe{animation:crFade'), 'safe layer fades in');
  assert.ok(ui.includes('.cr-safe{animation:none}'), 'fade disabled for reduce-motion');
  assert.ok(ui.includes('@media (prefers-reduced-motion: reduce)'), 'in a reduced-motion media query');
});

test('a soft vignette sits above the scene and below the UI layer', () => {
  assert.ok(ui.includes('.cr-root:after'), 'vignette overlay');
  assert.ok(/\.cr-root:after\{[^}]*z-index:6/.test(ui.replace(/\n/g, '')), 'vignette above the canvas');
  assert.ok(/\.cr-layer\{[^}]*z-index:10/.test(ui.replace(/\n/g, '')), 'UI layer above the vignette');
});
