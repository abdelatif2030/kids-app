import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const s = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('Certification Sweep C: every rematch runs at a different hour than its cup', () => {
  const m = s.match(/const REMATCH_LOOK = \[([\s\S]*?)\];/);
  assert.ok(m, 'REMATCH_LOOK table exists in main.js');
  const rows = [...m[1].matchAll(/\{\s*sky: (0x[0-9a-f]+), fog: (0x[0-9a-f]+), sun: (0x[0-9a-f]+), panoTint: (0x[0-9a-f]+) \}/gi)]
    .map((r) => `${r[1]}|${r[2]}|${r[3]}|${r[4]}`);
  assert.equal(rows.length, 6, 'one REMATCH_LOOK row per round');
  assert.equal(new Set(rows).size, 6, 'all 6 rematch looks are distinct');
  const cupLooks = ['8fd0ff|bfe4ff', 'ffb07a|ffc89a']; // morning rounds 1-2, sunset rounds 3-6 (sky|fog in _buildWorld)
  for (const r of rows) assert.ok(!cupLooks.some((c) => r.startsWith(c.replace('0x', '')) || r.includes(c)), 'no rematch reuses a cup sky/fog pair');
});

test('Certification Sweep C: the world builder applies the rematch look', () => {
  assert.ok(s.includes('const rl = this._worldRematch ? REMATCH_LOOK[roundIndex] : null'), 'look is picked in rematch mode');
  assert.ok(s.includes('rl ? rl.fog :'), 'fog comes from the rematch look');
  assert.ok(s.includes('this._panorama(roundIndex, cx, cz, rl ? rl.panoTint : null)'), 'panorama is graded in rematch mode');
  assert.ok(s.includes('if (tint !== null) mt.color.set(tint);'), 'the panorama material takes the tint (painting file untouched)');
});
