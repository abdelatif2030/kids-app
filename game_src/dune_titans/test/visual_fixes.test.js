import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const src = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');

test('desert race: every leg has its own look, drawn by the film pass, with no toy trucks or painted ring', () => {
  const s = src('../src/main.js');
  assert.ok(s.includes('buildDesert(') && s.includes('this.cine.render('));
  assert.ok(!s.includes('makeModelVehicle(') && !s.includes('this._panorama(roundIndex, cx, cz)'));
  const looks = src('../src/desert.js');
  assert.equal((looks.match(/flag: 0x/g) || []).length, 6);
});

test('rain race: the raindrops are small round dots of a fixed size, never big squares near the camera', () => {
  const s = src('../../rain_circuit/src/main.js');
  const i = s.indexOf('this.rain = new THREE.Points');
  const line = s.slice(i, s.indexOf('\n', i));
  assert.ok(line.includes('sizeAttenuation: false') && line.includes('map: dotTexture()'), line);
});
