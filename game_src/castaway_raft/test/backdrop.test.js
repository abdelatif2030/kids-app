import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const s = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('Certification Sweep C: every stop sails a distinct sea', () => {
  const m = s.match(/const STOP_LOOK = \[([\s\S]*?)\];/);
  assert.ok(m, 'STOP_LOOK table exists in main.js');
  const rows = [...m[1].matchAll(/\{\s*sea: \[([^\]]+)\], wave: '([^']+)', isle: '([^']+)' \}/gi)]
    .map((r) => `${r[1]}|${r[2]}|${r[3]}`);
  assert.equal(rows.length, 12, 'one STOP_LOOK row per stop');
  assert.equal(new Set(rows).size, 12, 'all 12 sea looks are distinct');
  // stops sharing an island kind must still differ at sea: palm 1/6/9, sand 2/7, rock 3/4/10, coral 5/11, gold 8/12
  for (const [a, b] of [[1, 6], [1, 9], [6, 9], [2, 7], [3, 4], [3, 10], [4, 10], [5, 11], [8, 12]]) {
    assert.notEqual(rows[a - 1], rows[b - 1], `stops ${a} and ${b} share an island kind and must still differ`);
  }
});

test('Certification Sweep C: the draw pass reads the sea from the stop look', () => {
  assert.ok(s.includes('const look = STOP_LOOK[(v ? v.level.id : 1) - 1]'), '_draw picks the look by stop id');
  assert.ok(s.includes('grad.addColorStop(0, look.sea[0])'), 'sea gradient comes from the look');
  assert.ok(s.includes('g.fillStyle = look.isle;'), 'horizon islets are tinted by the look');
});
