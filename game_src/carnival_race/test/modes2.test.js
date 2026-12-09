// ROUND 4 item 5: more modes — free-roam treasure sparkle trail + bumper-party ticket bursts
// (free roam, party, balloon-pop & golden-ticket challenges already exist and are pinned).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('free roam draws a treasure sparkle trail toward the golden ticket', () => {
  assert.ok(/roam\.trail = \[\]/.test(main), 'trail created');
  assert.ok(/roam\.golden\.x \* f, 1\.2, roam\.golden\.z \* f/.test(main), 'trail laid toward the golden ticket');
  assert.ok(/r\.trail\.forEach\(\(sp, i\) => \{ sp\.visible = !r\.golden\.found/.test(main), 'trail animates/hides once found');
});

test('bumper-party bumps pop a golden ticket burst', () => {
  assert.ok(/if \(this\.raceMode === 'party'\) this\._ticketBurst\(\)/.test(main), 'party bump triggers a ticket burst');
  assert.ok(/_\('?ticketBurst'?\)|_ticketBurst\(\) \{/.test(main) || main.includes('_ticketBurst() {'), 'ticket-burst builder exists');
});

test('the existing modes are present (free roam, party, 5 roam challenges)', () => {
  assert.ok(main.includes("startMode('party')") && main.includes('startRoam()'), 'party + free-roam modes');
  assert.ok(main.includes('ROAM_CHALLENGES'), 'roam challenges (balloons / rides / bell / golden)');
});
