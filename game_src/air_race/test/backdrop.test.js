import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const s = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('Certification Sweep C: every course has a distinct background (fog + sky tint + pano tint + ground tint)', () => {
  const m = s.match(/const COURSE_LOOK = \[([\s\S]*?)\];/);
  assert.ok(m, 'COURSE_LOOK table exists in main.js');
  const rows = [...m[1].matchAll(/\{\s*fog: (0x[0-9a-f]+), skyTint: (0x[0-9a-f]+), panoTint: (0x[0-9a-f]+), groundTint: (0x[0-9a-f]+) \}/gi)]
    .map((r) => `${r[1]}|${r[2]}|${r[3]}|${r[4]}`);
  assert.equal(rows.length, 15, 'one COURSE_LOOK row per course');
  assert.equal(new Set(rows).size, 15, 'all 15 (fog, skyTint, panoTint, groundTint) tuples are distinct');
  // the reused-pano pairs must be graded away from their donors: (course, donor) 1-based
  for (const [lv, donor] of [[6, 2], [7, 4], [8, 5], [9, 3]]) {
    assert.notEqual(rows[lv - 1], rows[donor - 1], `course ${lv} background must differ from its pano donor course ${donor}`);
  }
  // same-world courses must differ too (sky/fog were keyed by world before the sweep)
  for (const [a, b] of [[3, 4], [3, 7], [3, 9], [4, 7], [4, 9], [7, 9], [1, 5], [1, 8], [5, 8], [2, 6]]) {
    assert.notEqual(rows[a - 1], rows[b - 1], `courses ${a} and ${b} share a world and must still differ`);
  }
});

test('Certification Sweep C: the world builder applies the per-course look', () => {
  assert.ok(s.includes('const look = COURSE_LOOK[i]'), '_build picks the look by course index');
  assert.ok(s.includes('new THREE.Fog(look.fog, 160, 760)'), 'fog comes from the look');
  assert.ok(s.includes('skyMesh.material.color.set(look.skyTint)'), 'sky gradient is tinted by the look');
  assert.ok(s.includes('color: look.panoTint'), 'the painted pano ring is tinted by the look (painting file untouched)');
  assert.ok(s.includes('.multiply(new THREE.Color(look.groundTint))'), 'ground colour is multiplied by the look');
});
