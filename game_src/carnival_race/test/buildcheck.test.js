// ROUND 2 quality loop, round 11: build integrity — the committed game.js must be syntactically valid
// JavaScript (a corrupt/truncated build is a release-stopper), and index.html must wire the bundle + stay RTL.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const bundle = fileURLToPath(new URL('../../../assets/games/carnival_race/game.js', import.meta.url));
const html = fileURLToPath(new URL('../../../assets/games/carnival_race/index.html', import.meta.url));

test('the built game.js parses as valid JavaScript', () => {
  assert.ok(fs.existsSync(bundle), 'bundle exists');
  // node --check parses without executing (throws a non-zero exit on any syntax error)
  execFileSync(process.execPath, ['--check', bundle], { stdio: 'pipe' });
});

test('index.html wires the bundle and stays RTL Arabic-first', () => {
  const s = fs.readFileSync(html, 'utf8');
  assert.ok(/<script src="game.js"><\/script>/.test(s), 'loads game.js');
  assert.ok(/<html[^>]*lang="ar"[^>]*dir="rtl"/.test(s), 'Arabic RTL document');
});
