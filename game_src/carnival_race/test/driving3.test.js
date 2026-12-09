// ROUND 4 item 3: driving depth — boost meter (clean driving + bumping friends, auto-boost), perfect start.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TRACKS } from '../src/data.js';
import { TrackPath } from '../src/track.js';
import { Race } from '../src/race.js';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const mk = (i, seed = 1) => new Race(new TrackPath(TRACKS[i]), { racerId: 'raccoon', upgrades: {}, easy: true, difficulty: 0, seed });

test('the boost meter fills by clean driving and auto-boosts when full', () => {
  const r = mk(0); r.phase = 'race';
  let fired = false, maxCharge = 0;
  for (let k = 0; k < 60 * 30 && r.phase !== 'done'; k++) {
    r.step(1 / 60, { throttle: 1, steer: 0, item: false, trick: 0 });
    maxCharge = Math.max(maxCharge, r.player.boostCharge);
    if (r.events.some((e) => e.type === 'boostReady')) fired = true;
    r.events.length = 0;
  }
  // eslint-disable-next-line no-console
  console.log('[boost] maxCharge=', maxCharge.toFixed(2), 'fired=', fired, 'v=', r.player.v.toFixed(1));
  assert.ok(maxCharge > 0.05, 'the meter fills');
  assert.ok(fired, 'and auto-boosts when full');
});

test('bumping a friend fills the meter', () => {
  const r = mk(0); r.phase = 'race';
  const a = r.player, b = r.cars[1];
  a.s = b.s = 100; a.x = 0; b.x = 1.5; a.v = 12; b.v = 6; a.boostCharge = 0;
  r.events.length = 0; r._bumps();
  // eslint-disable-next-line no-console
  console.log('[boost-bump] charge=', r.player.boostCharge.toFixed(2));
  assert.ok(r.player.boostCharge >= 0.15, 'a bump adds charge');
});

test('a perfect start fires when the pedal is held at GO', () => {
  const r = mk(0, 7);
  let perfect = false;
  for (let k = 0; k < 60 * 5; k++) {
    r.step(1 / 60, { throttle: 1, steer: 0, item: false, trick: 0 });
    if (r.events.some((e) => e.type === 'perfectStart')) perfect = true;
    r.events.length = 0;
    if (r.phase === 'race' && k > 210) break;
  }
  assert.ok(perfect, 'perfect start fires');
});

test('the HUD shows the boost meter and a perfect-start banner', () => {
  assert.ok(main.includes('this.hud.boostFill'), 'boost meter fill element');
  assert.ok(/this\.hud\.boostFill\.style\.width = .*p\.boostCharge/.test(main), 'meter reflects boostCharge');
  assert.ok(main.includes("case 'perfectStart'") && main.includes("t('perfectStart')"), 'perfect-start banner wired');
});
