import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const art = fs.readFileSync(new URL('../src/art.js', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('Certification Sweep C: every rug gets a distinct courtyard grade', () => {
  const m = art.match(/const COURTYARD_LOOK = \[([\s\S]*?)\];/);
  assert.ok(m, 'COURTYARD_LOOK table exists in art.js');
  const rows = [...m[1].matchAll(/\{\s*wash: '([^']+)', band: '(#[0-9a-f]+)', bandDark: '(#[0-9a-f]+)' \}/gi)]
    .map((r) => `${r[1]}|${r[2]}|${r[3]}`);
  assert.equal(rows.length, 18, 'one COURTYARD_LOOK row per rug');
  assert.equal(new Set(rows).size, 18, 'all 18 courtyard grades are distinct');
  // rugs sharing a shipped photo (cycle of 4) must still differ: 1/5/9, 2/6/10, 3/7/11, 4/8/12
  for (const [a, b] of [[1, 5], [1, 9], [5, 9], [2, 6], [2, 10], [3, 7], [3, 11], [4, 8], [4, 12]]) {
    assert.notEqual(rows[a - 1], rows[b - 1], `rugs ${a} and ${b} share a photo and must still differ`);
  }
});

test('Certification Sweep C: the courtyard render is keyed by rug id', () => {
  assert.ok(art.includes('siwa = false, lookIdx = 0'), 'drawCourtyard takes the look index');
  assert.ok(art.includes('g.fillStyle = look.band;'), 'wall band comes from the look');
  assert.ok(main.includes('this.rugId = levelId;'), 'start records the rug id');
  assert.ok(main.includes('(this.rugId || 1) - 1'), '_buildBg passes the rug look index');
});
