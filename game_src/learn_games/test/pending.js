// Texts that are written or corrected and wait for their recording (tools/game_voice/pending.json): they stay silent in
// the game until the clip arrives (owner rule 2026-12-25), so the coverage tests accept them.
import fs from 'node:fs';
const list = JSON.parse(fs.readFileSync(new URL('../../../tools/game_voice/pending.json', import.meta.url), 'utf8'));
/** [id] is a clip file name without «.mp3» (slow clips end with «_slow»). */
export const isPending = (lang, id) => (list[lang] || []).includes(id);
const man = fs.readFileSync(new URL('../../../assets/games/learn_voice/manifest.js', import.meta.url), 'utf8');
const REMOTE = JSON.parse(man.slice(man.indexOf('{'), man.lastIndexOf('}') + 1))._remote || {};
/** A clip that is not in the app's folder but plays: streamed from storage, or still waiting to be recorded. */
export const isElsewhere = (lang, id) => (REMOTE[lang] || []).includes(id) || isPending(lang, id);
