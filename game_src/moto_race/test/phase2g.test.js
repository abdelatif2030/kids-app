// Phase 2G — cup rematches + liveries. Regression coverage:
//  * the existing cups (ROUNDS) are frozen: ids, order, names, direction, rival pace, sunset, skill — byte for byte.
//  * a rematch is the same round mirrored, with rivals a touch stronger and the child's bike untouched.
//  * the rematch unlock chain (podium opens it), and a rematch result never touches normal progress.
//  * livery unlock rules, selection persistence, and old-save migration (colour -> livery, no rematch card).
//  * a scripted first -> last campaign proof, walking the real save helpers the game itself uses.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  Race, ROUNDS, LAPS, normalizeSave, recordResult, starsForPlace,
  LIVERIES, liveryById, liveryUnlocked, rematchUnlocked,
  REMATCH_RIVAL_BOOST, REMATCH_SKILL_BOOST, GRIP,
} from '../src/sim.js';
import { buildTrack, curvAhead, safeSpeed } from '../src/track.js';

/** The same robot rider the main suite uses: the rivals' brain through the child's controls. */
function robot(race) {
  const r = race.player;
  const ctl = race._ai(r);
  const target = safeSpeed(race.track, r.i, r.v, 16 * 0.95);
  const c = curvAhead(race.track, r.i, 25 + r.v * 1.3);
  return { steer: ctl.steer, brake: r.v > target + 1.5, nitro: c.abs < 0.003 && r.nitro > 0.6 };
}

function run(race) {
  let t = 0;
  while (race.state !== 'done' && t < 400) { race.step(1 / 30, robot(race)); t += 1 / 30; }
  return t;
}

test('FREEZE: the six cups are exactly as shipped (ids, order, data)', () => {
  assert.deepEqual(ROUNDS, [
    { id: 1, ar: 'كورنيش الإسكندرية', en: 'Alexandria Corniche', reverse: false, rival: 52, sunset: false, skill: 0.9 },
    { id: 2, ar: 'ساحل البحر الأحمر', en: 'Red Sea Coast', reverse: true, rival: 55, sunset: false, skill: 0.97 },
    { id: 3, ar: 'كباري النيل', en: 'Nile Bridges', reverse: false, rival: 57.5, sunset: true, skill: 1.03 },
    { id: 4, ar: 'هضبة الأهرامات', en: 'Giza Plateau', reverse: true, rival: 59.5, sunset: true, skill: 1.08 },
    { id: 5, ar: 'طريق معبد الأقصر', en: 'Luxor Temple Road', reverse: false, rival: 60.5, sunset: true, skill: 1.1 },
    { id: 6, ar: 'كأس المتحف الكبير', en: 'Grand Museum Cup', reverse: true, rival: 61, sunset: true, skill: 1.12 },
  ]);
  assert.equal(LAPS, 2);
});

test('a rematch mirrors the circuit and strengthens only the rivals', () => {
  for (const [k, rd] of ROUNDS.entries()) {
    const normal = new Race({ round: k, seed: 7 });
    const rematch = new Race({ round: k, seed: 7, rematch: true });
    assert.equal(rematch.rematch, true);
    // mirrored: the rematch track is the build with the opposite direction flag, same length
    const mirrored = buildTrack(!rd.reverse);
    assert.ok(Math.abs(rematch.track.length - mirrored.length) < 0.01, `round ${rd.id} rematch uses the mirrored build`);
    assert.ok(Math.abs(rematch.track.length - normal.track.length) < 20, 'same circuit, other way round');
    // rivals a touch stronger: top speed and grip up by exactly the documented boosts
    for (let j = 1; j < 6; j++) {
      assert.ok(rematch.riders[j].vmax > normal.riders[j].vmax, `round ${rd.id} rival ${j} faster in the rematch`);
      assert.ok(Math.abs(rematch.riders[j].grip - GRIP * (rd.skill + REMATCH_SKILL_BOOST)) < 1e-9);
      assert.ok(normal.riders[j].vmax <= (rd.rival + 0.001) * 1.03 && rematch.riders[j].vmax >= (rd.rival + REMATCH_RIVAL_BOOST) * 0.96);
    }
    // the child's own bike is untouched
    assert.equal(rematch.player.vmax, normal.player.vmax);
    assert.equal(rematch.player.grip, GRIP);
  }
});

test('the robot finishes every rematch (no fail state, race always completes)', () => {
  const times = [];
  for (const [k, rd] of ROUNDS.entries()) {
    const places = [];
    for (let seed = 1; seed <= 3; seed++) {
      const race = new Race({ round: k, seed, rematch: true, assist: 0 });
      run(race);
      assert.equal(race.state, 'done', `rematch ${rd.id} seed ${seed} did not finish`);
      assert.ok(race.player.place >= 1 && race.player.place <= 6);
      places.push(race.player.place);
      if (seed === 1) times.push(race.player.finishT);
    }
    // the boost is a touch, not a wall: a skilled rider can still reach a rematch podium in every round
    assert.ok(places.some((p) => p <= 3), `rematch ${rd.id} is podium-able for a skilled rider (places ${places.join('/')})`);
    console.log(`rematch ${rd.id}: places ${places.join('/')} (seed1 ${times[k].toFixed(1)}s)`);
  }
  console.log(`rematch clean pass (robot, seed 1): ${times.reduce((a, b) => a + b, 0).toFixed(1)}s`);
});

test('rematch unlock chain: a podium opens it, a finish alone does not, and it never re-locks', () => {
  let s = normalizeSave(null);
  for (const rd of ROUNDS) assert.equal(rematchUnlocked(s, rd.id), false, 'nothing open at the start');
  recordResult(s, 0, { place: 4, time: 200 }); // finished, no medal
  assert.equal(rematchUnlocked(s, 1), false, 'a finish without a medal does not open the rematch');
  recordResult(s, 0, { place: 3, time: 190 }); // podium
  assert.equal(rematchUnlocked(s, 1), true, 'a podium opens the rematch');
  recordResult(s, 0, { place: 6, time: 300 }); // a later bad day
  assert.equal(rematchUnlocked(s, 1), true, 'stars keep the best, so the rematch stays open');
  assert.equal(s.stars[1], 2);
});

test('a rematch result writes only its own card — normal stars, unlocks and best times are frozen', () => {
  const s = normalizeSave({ unlocked: 3, stars: { 1: 3, 2: 2 }, best: { 1: 150.5 }, color: 1 });
  const before = JSON.parse(JSON.stringify({ stars: s.stars, unlocked: s.unlocked, best: s.best }));
  recordResult(s, 1, { place: 1, time: 120 }, true); // wins the round-2 rematch, quicker than any normal time
  assert.deepEqual({ stars: s.stars, unlocked: s.unlocked, best: s.best }, before, 'normal progress untouched by a rematch');
  assert.equal(s.rematch[2], 3, 'the rematch card recorded the win');
  recordResult(s, 1, { place: 5, time: 400 }, true); // a worse rematch later
  assert.equal(s.rematch[2], 3, 'rematch stars also keep the best');
});

test('livery unlocks are derived from cups and rematches only', () => {
  const fresh = normalizeSave(null);
  for (const id of ['heritage', 'nile', 'palm', 'royal']) assert.equal(liveryUnlocked(liveryById(id), fresh), true, `${id} is a starter livery`);
  for (const id of ['sahara', 'coral', 'champion', 'phantom']) assert.equal(liveryUnlocked(liveryById(id), fresh), false, `${id} starts locked`);
  const oneWin = normalizeSave({ stars: { 2: 3 } });
  assert.equal(liveryUnlocked(liveryById('sahara'), oneWin), true, 'any cup win opens Sahara Gold');
  assert.equal(liveryUnlocked(liveryById('coral'), oneWin), false);
  const allPodium = normalizeSave({ stars: { 1: 2, 2: 2, 3: 3, 4: 2, 5: 2, 6: 2 } });
  assert.equal(liveryUnlocked(liveryById('coral'), allPodium), true, 'a podium in every round opens Coral Chequer');
  assert.equal(liveryUnlocked(liveryById('champion'), allPodium), false, 'the Grand Museum Cup itself must be WON for Champion Black');
  const champ = normalizeSave({ stars: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 3 } });
  assert.equal(liveryUnlocked(liveryById('champion'), champ), true);
  assert.equal(liveryUnlocked(liveryById('phantom'), champ), false, 'no rematch win yet');
  const phantom = normalizeSave({ stars: { 1: 2 }, rematch: { 1: 3 } });
  assert.equal(liveryUnlocked(liveryById('phantom'), phantom), true, 'a rematch win opens Rematch Phantom');
});

test('livery selection persists through a save round-trip; a locked livery in a save falls back safely', () => {
  const s = normalizeSave({ stars: { 1: 3, 2: 2, 3: 2, 4: 2, 5: 2, 6: 3 }, rematch: { 1: 3 }, livery: 'phantom', color: 0 });
  assert.equal(s.livery, 'phantom', 'the earned livery survives normalization');
  assert.equal(s.color, liveryById('phantom').art, 'the colour follows the livery art family');
  const again = normalizeSave(JSON.parse(JSON.stringify(s)));
  assert.equal(again.livery, 'phantom', 'and it survives a full JSON save/load round-trip');
  const cheat = normalizeSave({ livery: 'champion', color: 2 }); // stored but never earned
  assert.equal(cheat.livery, 'palm', 'an unearned livery falls back to the colour livery');
  assert.equal(cheat.color, 2);
  const junk = normalizeSave({ livery: 'nope', rematch: { 1: 3, 9: 3 }, stars: { 1: 1 } });
  assert.equal(junk.livery, 'heritage');
  assert.deepEqual(junk.rematch, {}, 'rematch stars without the round podium are dropped, unknown rounds ignored');
});

test('old saves migrate: pre-2G shape keeps colour, unlocks and stars; gains an empty rematch card', () => {
  const old = { unlocked: 4, stars: { 1: 3, 2: 2, 3: 2 }, best: { 1: 141.2 }, color: 2, muted: true }; // no rematch, no livery fields
  const s = normalizeSave(old);
  assert.equal(s.unlocked, 4);
  assert.deepEqual(s.stars, { 1: 3, 2: 2, 3: 2 });
  assert.deepEqual(s.best, { 1: 141.2 });
  assert.deepEqual(s.rematch, {});
  assert.equal(s.livery, 'palm', 'the old green bike becomes the Palm Green livery');
  assert.equal(s.color, 2);
  assert.equal(s.muted, true);
  for (const bad of [null, 2, 'x', { unlocked: 99, stars: { 1: 5 }, rematch: 'junk', livery: 7 }]) {
    const d = normalizeSave(bad);
    assert.ok(d.unlocked >= 1 && d.unlocked <= ROUNDS.length);
    assert.ok(LIVERIES.some((l) => l.id === d.livery), 'always a real livery');
    assert.deepEqual(d.rematch, {});
  }
});

test('scripted campaign: first round to the last cup, rematches and the full livery shelf', () => {
  // the child's journey, driven through the exact helpers the game calls (normalizeSave on load, recordResult on finish)
  let s = normalizeSave(null);
  assert.equal(s.unlocked, 1);
  for (let k = 0; k < ROUNDS.length; k++) {
    assert.ok(k + 1 <= s.unlocked, `round ${k + 1} is playable when its turn comes`);
    assert.equal(rematchUnlocked(s, ROUNDS[k].id), false, 'rematch still closed before the podium');
    s = normalizeSave(recordResult(JSON.parse(JSON.stringify(s)), k, { place: k === ROUNDS.length - 1 ? 1 : 2, time: 150 + k * 5 }));
    assert.equal(rematchUnlocked(s, ROUNDS[k].id), true, `round ${k + 1} podium opened its rematch`);
    if (k + 1 < ROUNDS.length) assert.equal(s.unlocked, k + 2, 'the podium opened the next round');
    // win this round's rematch straight away
    s = normalizeSave(recordResult(JSON.parse(JSON.stringify(s)), k, { place: 1, time: 140 }, true));
    assert.equal(s.rematch[ROUNDS[k].id], 3);
  }
  assert.equal(s.unlocked, ROUNDS.length, 'the whole ladder was climbed');
  assert.equal(liveryUnlocked(liveryById('sahara'), s), true);
  assert.equal(liveryUnlocked(liveryById('coral'), s), true);
  assert.equal(liveryUnlocked(liveryById('champion'), s), true, 'the last cup was won, so Champion Black is open');
  assert.equal(liveryUnlocked(liveryById('phantom'), s), true, 'rematches were won, so Rematch Phantom is open');
  assert.equal(LIVERIES.filter((l) => liveryUnlocked(l, s)).length, LIVERIES.length, 'the full shelf of 8 liveries is open');
  s.livery = 'champion';
  const loaded = normalizeSave(JSON.parse(JSON.stringify(s)));
  assert.equal(loaded.livery, 'champion', 'the chosen livery is still there after a save/load');
  assert.equal(starsForPlace(1), 3); assert.equal(starsForPlace(3), 2); assert.equal(starsForPlace(6), 1);
  void LAPS;
});
