import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('the flat hill wall is hidden once the painted ring is loaded (it stood in front of the far cars and hid them)', () => {
  const s = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const i = s.indexOf('_setPano(i, levelIndex = -1) {');
  assert.ok(i >= 0, '_setPano takes a level index (Sweep A per-level tint)');
  assert.ok(s.slice(i, i + 1400).includes('this.backdrop.visible = false'));
});

test('Certification Sweep A: every level has a distinct background (sky + fog + pano tint)', () => {
  const s = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  const m = s.match(/const LEVEL_LOOK = \[([\s\S]*?)\];/);
  assert.ok(m, 'LEVEL_LOOK table exists in main.js');
  const rows = [...m[1].matchAll(/\{\s*sky: \['(#[0-9a-f]+)', '(#[0-9a-f]+)'\], fog: (0x[0-9a-f]+), panoTint: (0x[0-9a-f]+) \}/gi)]
    .map((r) => `${r[1]}|${r[2]}|${r[3]}|${r[4]}`);
  assert.equal(rows.length, 12, 'one LEVEL_LOOK row per level');
  assert.equal(new Set(rows).size, 12, 'all 12 (sky, fog, panoTint) triples are distinct');
  // the reused-pano pairs must differ from their donors: (level, donor) 1-based
  for (const [lv, donor] of [[7, 1], [8, 2], [9, 5], [10, 4], [11, 6], [12, 4]]) {
    assert.notEqual(rows[lv - 1], rows[donor - 1], `level ${lv} background must differ from donor level ${donor}`);
  }
  // the world builder must be keyed by level, or same-world levels would keep the first look
  assert.ok(s.includes('`${world}:${levelIndex}`'), '_buildWorld cache key includes the level index');
  assert.ok(s.includes('this._buildWorld(lv.world, i)'), 'startRace builds the world for its own level');
});
