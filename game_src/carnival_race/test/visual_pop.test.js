// ROUND 6 item 1 — make rounds 3-5 visuals more noticeable (crowd reactions, wet reflection, snow). Amplitude/
// opacity only (no extra draw calls), so the low-tier 30 fps floor is preserved.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const w = fs.readFileSync(new URL('../src/world.js', import.meta.url), 'utf8');

test('crowd reactions and wet/snow highlights are stronger (more noticeable)', () => {
  assert.ok(w.includes('near ? 0.5 : 0.08'), 'crowd bob amplitude raised');
  assert.ok(w.includes('* 1.0 : 0'), 'crowd jump raised');
  assert.ok(w.includes('near ? 1.25 : 1'), 'crowd swell scale raised');
  assert.ok(w.includes('opacity: 0.24'), 'wet reflection band stronger');
  assert.ok(w.includes('emissiveIntensity: 0.22'), 'snow banks brighter');
});
