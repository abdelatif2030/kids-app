// Quality loop round 4: keep the suite honest — every test file named in package.json exists, every
// *.test.js on disk is actually run (no orphans), and nothing is listed twice.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(fs.readFileSync(path.join(dir, '..', 'package.json'), 'utf8'));
const listed = [...String(pkg.scripts.test).matchAll(/test\/[A-Za-z0-9_]+\.test\.js/g)].map((m) => m[0]);

test('every test file named in package.json exists on disk', () => {
  for (const f of listed) assert.ok(fs.existsSync(path.join(dir, '..', f)), `${f} exists`);
});

test('every *.test.js on disk is run by package.json (no silent orphans)', () => {
  const onDisk = fs.readdirSync(dir).filter((f) => f.endsWith('.test.js')).map((f) => `test/${f}`);
  const missing = onDisk.filter((f) => !listed.includes(f));
  assert.deepEqual(missing, [], `test files not run by package.json: ${missing.join(', ')}`);
});

test('no test file is listed twice in package.json', () => {
  assert.equal(listed.length, new Set(listed).size, 'no duplicate entries');
});
