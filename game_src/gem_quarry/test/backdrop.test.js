import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const s = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('Certification Sweep C: every level has a distinct backdrop (sky + hills + ground glow)', () => {
  const m = s.match(/const LEVEL_LOOK = \[([\s\S]*?)\];/);
  assert.ok(m, 'LEVEL_LOOK table exists in main.js');
  const rows = [...m[1].matchAll(/\{\s*sky: \[([^\]]+)\], hills: \[([^\]]+)\], ground: '(#[0-9a-f]+)', groundFade: '([^']+)' \}/gi)]
    .map((r) => `${r[1]}|${r[2]}|${r[3]}|${r[4]}`);
  assert.equal(rows.length, 15, 'one LEVEL_LOOK row per level');
  assert.equal(new Set(rows).size, 15, 'all 15 backdrop looks are distinct');
});

test('Certification Sweep C: the backdrop render is keyed by level, not just chapter', () => {
  assert.ok(s.includes('const look = LEVEL_LOOK[(this.q ? this.q.cfg.id : 1) - 1]'), '_bgRender picks the look by level id');
  assert.ok(s.includes('|L${q.cfg.id}`'), 'the bg cache key includes the level id');
  assert.ok(s.includes('sky.addColorStop(0, look.sky[0])'), 'sky comes from the look');
});
