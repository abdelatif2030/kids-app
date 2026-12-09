// ROUND 2 quality loop, round 6: shipped-source hygiene + bundle budget.
// No stray console.log / debugger / TODO markers in the game source, and the built bundle stays within budget.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(dir, '..', 'src');
const bundle = path.join(dir, '..', '..', '..', 'assets', 'games', 'carnival_race', 'game.js');

test('no stray debug markers in the shipped source (console.log / debugger / TODO / FIXME)', () => {
  for (const f of fs.readdirSync(srcDir).filter((x) => x.endsWith('.js'))) {
    const s = fs.readFileSync(path.join(srcDir, f), 'utf8');
    assert.ok(!/\bdebugger\b/.test(s), `${f}: no debugger statement`);
    assert.ok(!/console\.(log|debug|warn)\(/.test(s), `${f}: no stray console logging`);
    assert.ok(!/\b(TODO|FIXME|XXX)\b/.test(s), `${f}: no TODO/FIXME marker`);
  }
});

test('the built bundle exists and stays within the 450 KB budget', () => {
  assert.ok(fs.existsSync(bundle), 'game.js bundle is built');
  const kb = fs.statSync(bundle).size / 1024;
  assert.ok(kb > 1, 'bundle is non-empty');
  assert.ok(kb < 450, `bundle under 450 KB (got ${kb.toFixed(1)} KB)`);
});
