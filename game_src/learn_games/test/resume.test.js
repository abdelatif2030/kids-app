import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resumeLines } from '../src/letters/resume_lines.js';

test('the «welcome back» card has all its lines in every language world', () => {
  const english = resumeLines('en', 'A', 'B');
  for (const lang of ['ar', 'en', 'de', 'fr', 'it', 'zh']) {
    const lines = resumeLines(lang, 'A', 'B');
    assert.equal(lines.length, 6, lang);
    assert.ok(lines.every((s) => typeof s === 'string' && s.trim()), lang);
    assert.ok(lines[2].includes('A') && lines[3].includes('B'), lang);
    if (lang !== 'en') assert.notEqual(lines[1], english[1], lang);
  }
});
