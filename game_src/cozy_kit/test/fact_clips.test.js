// A «listen» button is shown only when its narration is recorded (no device voice, so a missing clip would be a dead button).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { STAMPS, stampClipName } from '../../splash_race/src/sim.js';
import { ZONE_FACTS, albumClipName } from '../../pearl_divers/src/sim.js';
import { CREW_FRIENDS, crewClipName } from '../../lane_shooter/src/sim.js';
import REMOTE from '../voice_remote.json' with { type: 'json' };

const GAMES = [
  ['splash_race/src/main.js', 'splash_race', STAMPS.map((s) => stampClipName(s))],
  ['pearl_divers/src/main.js', 'pearl_divers', Object.keys(ZONE_FACTS).map((id) => albumClipName({ id }))],
  ['lane_shooter/src/game.js', 'squad_shooter', CREW_FRIENDS.map((f) => crewClipName(f))],
];

for (const [src, folder, clips] of GAMES) {
  test(`${folder}: HAS_FACT_CLIPS matches the recordings on disk`, () => {
    const recorded = clips.every((c) => ['ar', 'en'].every((l) => existsSync(new URL(`../../../assets/games/${folder}/voice/${l}/${c}.mp3`, import.meta.url)) || (REMOTE[folder] || []).includes(`${l}/${c}`)));
    const flag = /const HAS_FACT_CLIPS = (true|false);/.exec(readFileSync(new URL(`../../${src}`, import.meta.url), 'utf8'))[1];
    assert.equal(flag, String(recorded), recorded ? `the clips are in: set HAS_FACT_CLIPS = true in ${src}` : `clips missing: keep HAS_FACT_CLIPS = false in ${src}`);
  });
}
