// Extra backlog #7: a device-only "moments" album (drawn snapshots of tricks/bumps/finds — no camera, no upload).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { normalizeSave, emptySave } from '../src/data.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('moments are validated, capped and default to empty', () => {
  assert.deepEqual(emptySave().moments, []);
  const many = Array.from({ length: 60 }, (_, i) => ({ kind: 'bump', track: 'pier', at: i }));
  const s = normalizeSave({ moments: [...many, { bad: true }, 'x', { kind: 'trick', track: 'stars' }] });
  assert.equal(s.moments.length, 40, 'capped at 40');
  assert.ok(s.moments.every((m) => typeof m.kind === 'string' && typeof m.track === 'string'), 'junk filtered');
});

test('main records and shows moments', () => {
  assert.ok(main.includes('_addMoment(kind)'), 'records a moment');
  assert.ok(main.includes("this._addMoment('trick')") && main.includes("this._addMoment('bump')"), 'trick/bump moments');
  assert.ok(main.includes("this._addMoment('golden')") && main.includes("this._addMoment('secret')"), 'find moments');
  assert.ok(main.includes('showAlbum()') && main.includes('this.showAlbum()'), 'album screen + menu button');
  assert.ok(main.includes('this.save.moments'), 'persists moments');
});

test('the album shows how many secrets / golden tickets were found', () => {
  assert.ok(main.includes('countsLine'), 'a counts line in the album');
  assert.ok(main.includes('(this.save.secrets || []).length'), 'shows secrets found');
  assert.ok(main.includes('(this.save.goldens || []).length'), 'shows golden tickets found');
});

