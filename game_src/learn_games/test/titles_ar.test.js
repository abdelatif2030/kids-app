import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { titleAr } from '../src/situations/titles_ar.js';

test('every situation and dialogue title has its Arabic meaning', () => {
  const dir = new URL('../src/situations/', import.meta.url);
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.json'))) {
    const d = JSON.parse(fs.readFileSync(new URL(f, dir), 'utf8'));
    assert.ok(titleAr(d.id), `${f}: title`);
    for (const x of d.dialogues) assert.ok(titleAr(d.id, x.id), `${f}: ${x.id}`);
  }
});
