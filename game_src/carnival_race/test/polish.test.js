// games-pro pilot regression: three quality-bar fixes, pinned at source level (main.js/ui.js build DOM/WebGL and are
// not node-importable — same pattern as dressing.test.js). These guard that the fixes are not silently removed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const ui = fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('bar §6.8 — reduced motion is read from the OS and gates the continuous motion', () => {
  assert.ok(main.includes("matchMedia('(prefers-reduced-motion: reduce)')"), 'reads the reduce-motion media query');
  assert.ok(main.includes('this.reduceMotion'), 'keeps a reduceMotion flag');
  // turntable spin, results sway, speed/boost FOV pulse, driving bob are all gated
  assert.ok(main.includes('if (!this.reduceMotion) this.turntable.rotation.y'), 'turntable spin gated');
  assert.ok(main.includes('this.reduceMotion ? 0 : Math.sin(tt * 0.3)'), 'results sway gated');
  assert.ok(main.includes('this.reduceMotion ? this.baseFov'), 'fov pulse gated');
  assert.ok(main.includes('const bob = this.reduceMotion ? 0 :'), 'driving bob gated');
  // CSS animations are switched off for reduce-motion users
  assert.ok(ui.includes('@media (prefers-reduced-motion: reduce)'), 'css media query present');
  assert.ok(ui.includes('.cr-howto .hand{animation:none}'), 'how-to hand animation off under reduce-motion');
});

test('bar §6.1 — the menu has one big Play button and a picture how-to for a pre-reader', () => {
  assert.ok(main.includes('_playNextIndex()'), 'play-next helper exists');
  assert.ok(main.includes("class: 'cr-btn gold cr-play'"), 'big gold play button');
  assert.ok(main.includes('this.startRace(this._playNextIndex())'), 'play button starts a race directly');
  assert.ok(main.includes("class: 'cr-howto'"), 'picture + words how-to strip on the menu');
  assert.ok(ui.includes('.cr-howto'), 'how-to style exists');
});

test('bar §6.4 — the player car carries a highlight marker so the hero stands out', () => {
  assert.ok(main.includes('TorusGeometry(1.5, 0.13'), 'gold ring under the player car');
  assert.ok(/if \(c\.isPlayer\) \{[\s\S]*?marker = new THREE\.Mesh/.test(main), 'marker only on the player car');
  assert.ok(main.includes('sparks, marker }'), 'marker returned with the car objects');
});
