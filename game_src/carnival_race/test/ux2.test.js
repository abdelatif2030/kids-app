// ROUND 2 quality loop, round 8: UX guard — no dead/empty button handlers, big tap targets, a focus ring,
// and no anchors or external links in the game source (section-2 rule).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const ui = fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('no empty button handlers (every tap does something)', () => {
  assert.ok(!/onclick:\s*\(\)\s*=>\s*\{\s*\}/.test(main), 'no empty onclick');
  assert.ok(!/onpointerdown:\s*\([a-z]*\)\s*=>\s*\{\s*\}/.test(main), 'no empty onpointerdown');
});

test('controls are big tap targets and have a visible keyboard focus ring', () => {
  assert.ok(/\.cr-btn\{[^}]*min-height:calc\(var\(--u\)\*11\)/.test(ui), 'buttons have a big min-height');
  assert.ok(/\.cr-track\{[^}]*min-height:calc\(var\(--u\)\*36\)/.test(ui), 'track cards are large');
  assert.ok(/\.cr-btn:focus-visible/.test(ui), 'keyboard focus ring');
});

test('no anchors or external links (section-2: no external links for the child)', () => {
  for (const f of ['main.js', 'ui.js', 'world.js', 'data.js', 'race.js']) {
    const s = fs.readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8');
    assert.ok(!/<a\s|href\s*=|https?:\/\//.test(s), `${f}: no anchor/external link`);
  }
});
