// ROUND 2 quality loop, round 12: the "bigger text" accessibility option must really enlarge the text
// (many classes), be toggled on the root from the saved flag, and be reachable from parent settings.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const ui = fs.readFileSync(new URL('../src/ui.js', import.meta.url), 'utf8');

test('big text enlarges several text classes (not just one)', () => {
  const classes = ['cr-title', 'cr-sub', 'cr-btn', 'cr-pill', 'cr-name', 'cr-track .nm'];
  for (const c of classes) {
    assert.ok(new RegExp(`\\.cr-big \\.${c.replace('.', '\\.')}\\{font-size:calc\\(var\\(--u\\)\\*[0-9.]+`).test(ui), `big text enlarges .${c}`);
  }
});

test('the root gets the cr-big class from the saved preference, and settings can toggle it', () => {
  assert.ok(/this\.root\.classList\.toggle\('cr-big', !!this\.bigText\)/.test(main), 'cr-big driven by bigText flag');
  assert.ok(/this\.bigText = true; this\.save\.bigText = true;/.test(main), 'turned on');
  assert.ok(/this\.bigText = false; this\.save\.bigText = false;/.test(main), 'turned off');
  assert.ok(main.includes("t('bigText')"), 'labelled in parent settings');
});
