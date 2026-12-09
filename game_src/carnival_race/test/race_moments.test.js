// ROUND 4 item 4: race moments — start-line camera sweep, final-lap fireworks cue, podium cars cheering.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('a start-line camera sweep runs during the countdown', () => {
  assert.ok(main.includes('_startSweepCamera(dt)'), 'sweep camera exists');
  assert.ok(/if \(r\.race\.phase === 'countdown'\) \{ this\._startSweepCamera\(dt\); return; \}/.test(main), 'engaged during countdown');
  assert.ok(/const ang = \(this\.reduceMotion \? 0\.3/.test(main), 'stilled under reduce-motion');
});

test('the final lap cues fireworks, and podium cars cheer', () => {
  assert.ok(/lastLapBanner'\), 1\.6\); this\._fireworksShow\(\)/.test(main), 'final-lap fireworks cue');
  assert.ok(/o\.position\.y = o\.userData\.baseY \+ \(this\.reduceMotion \? 0/.test(main), 'podium cars bob/cheer');
});

test('the other race moments are present (countdown text, overtake banner, photo finish)', () => {
  assert.ok(main.includes('this.hud.count.textContent = t(\'go\')'), 'big countdown');
  assert.ok(main.includes("t('lastLapBanner')"), 'overtake/final-lap banner text');
  assert.ok(main.includes('_photoFinishCamera'), 'photo-finish camera');
});
