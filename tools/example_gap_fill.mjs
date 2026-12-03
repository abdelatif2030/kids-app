// Fills example sentences that make_examples.mjs left empty for words that DO exist in that language (found by the 2026-12-03 audit).
// Run AFTER `node tools/make_examples.mjs` (it regenerates examples.js and would drop these):  node tools/example_gap_fill.mjs
// Also writes docs/EXAMPLES_GAP_VOICE_REQUEST.csv: the clips (normal + slow) for the sentences added here that do not exist yet.
import fs from 'node:fs';
import vm from 'node:vm';
import { clipId } from '../game_src/learn_games/src/kit/voice.js';

const FILE = new URL('../assets/games/learn_voice/examples.js', import.meta.url);
const src = fs.readFileSync(FILE, 'utf8');
const w = {}; vm.runInNewContext(src, { window: w }); const T = w.__learnExamples;
// pattern of an example, from its English sentence, so each language gets the same kind of sentence
const kind = (en) => (/^Can you find/.test(en) ? 'find' : /^Show me/.test(en) ? 'show' : /^I can see/.test(en) ? 'see' : /^Look at/.test(en) ? 'look' : /^Where is/.test(en) ? 'where' : 'other');
const FAM = { mom: 'maman', dad: 'papa', grandma: 'mamie', grandpa: 'papi' };
const fillFr = (k, word) => ({ see: `Je vois ${word}.`, look: `Regarde ${word} !`, where: `Où est ${word} ?`, find: `Peux-tu trouver ${word} ?`, show: `Montre-moi ${word} !` });
const PATCH = []; // [key, example index (0-based), lang, text]
for (const [k, word] of Object.entries(FAM)) T[k].forEach((e, i) => PATCH.push([k, i, 'fr', fillFr(k, word)[kind(e.en)]]));
PATCH.push(['hair', 3, 'fr', 'Où sont les cheveux ?'], ['skis', 1, 'fr', 'Où sont les skis ?'], ['spaghetti bolognese', 1, 'fr', 'Où sont les spaghettis bolognaise ?']);
for (const [k, c] of [['purple', 'Lila'], ['pink', 'Rosa'], ['magenta', 'Magenta']]) PATCH.push([k, 2, 'de', `Kannst du etwas in ${c} finden?`]);
T.insect.forEach((e, i) => PATCH.push(['insect', i, 'ar', ['أنا شايف الحشرة.', 'بُصّ على الحشرة!', 'فين الحشرة؟', 'تقدر تلاقي الحشرة؟'][i]]));
for (const [k, i, l, t] of PATCH) { if (!T[k] || !T[k][i]) throw new Error(`no example ${k}#${i}`); if (!T[k][i][l]) T[k][i][l] = t; }
// examples.js is "// comment\nwindow.__learnExamples = {...};"
const head = src.slice(0, src.indexOf('window.__learnExamples'));
fs.writeFileSync(FILE, `${head}window.__learnExamples = ${JSON.stringify(T)};\n`);
const VOICE = new URL('../assets/games/learn_voice/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const rows = [];
for (const [k, i, l, t] of PATCH) {
  const id = clipId(t, l);
  for (const s of ['', '_slow']) if (!fs.existsSync(`${VOICE}${l}/${id}${s}.mp3`)) rows.push([l, `${id}${s}.mp3`, s ? 'sentence read slowly' : 'sentence', t]);
}
const q = (x) => `"${String(x).replace(/"/g, '""')}"`;
fs.writeFileSync(new URL('../docs/EXAMPLES_GAP_VOICE_REQUEST.csv', import.meta.url), '\ufeff' + ['language,file_name,kind,text', ...rows.map((r) => r.map(q).join(','))].join('\r\n') + '\r\n');
console.log('patched', PATCH.length, 'sentences; clips to record', rows.length);
