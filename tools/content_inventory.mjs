// Regenerates docs/CONTENT_INVENTORY.md from the data files: words and examples per language, recorded and missing clips, levels per game,
// situations and stories. Nothing is typed by hand.  Run: node tools/content_inventory.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../', import.meta.url);
const url = (p) => new URL(p, ROOT);
const text = (p) => fs.readFileSync(url(p), 'utf8');
const json = (p) => JSON.parse(text(p));
const dirs = (p) => (fs.existsSync(url(p)) ? fs.readdirSync(url(p), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name) : []);

const window = {};
for (const f of ['dict_words.js', 'manifest.js', 'extra_words.js', 'examples.js']) vm.runInNewContext(text(`assets/games/learn_voice/${f}`), { window });
const LANGS = ['ar', 'en', 'de', 'fr', 'it', 'zh'];
const clips = Object.fromEntries(LANGS.map((l) => [l, new Set((window.__learnVoice[l] || []).filter((id) => !id.endsWith('_slow')))]));

// ---- the clip of a sentence: FNV-1a 32 of «lang|text» (as in kit/voice.js and tools/dictionary/missing_clips.mjs) ----
const clean = (t) => String(t || '').replace(/\s+/g, ' ').trim();
const clipId = (lang, t) => {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(`${lang}|${clean(t)}`)) h = Math.imul(h ^ b, 0x01000193) >>> 0;
  return h.toString(16).padStart(8, '0');
};

/** what → language → the different texts */
const needed = new Map();
function need(what, lang, t) {
  if (!clean(t)) return;
  if (!needed.has(what)) needed.set(what, Object.fromEntries(LANGS.map((l) => [l, new Set()])));
  needed.get(what)[lang].add(clean(t));
}

// ---- dictionary (hand-made) ----
const dict = window.__learnDict;
for (const r of dict.words) LANGS.forEach((l, i) => need('Dictionary words', l, r[i]));
for (const r of dict.phrases) LANGS.forEach((l, i) => need('Dictionary phrases', l, r[i]));
const DICT_SENTENCE = { en: 8, de: 9, fr: 10, it: 11, zh: 12 };
for (const r of dict.words) for (const [l, i] of Object.entries(DICT_SENTENCE)) need('Dictionary example sentences', l, r[i]);
const categories = new Set([...text('tools/dictionary/wordbank.csv').matchAll(/^"[^"]*","([^"]*)"/gm)].map((m) => m[1]).filter((c) => c !== 'category')).size;

// ---- learning worlds ----
const NAMES = { en: 'english', de: 'german', fr: 'french', it: 'italian', zh: 'chinese' };
for (const [l, folder] of Object.entries(NAMES)) {
  for (const w of [...json(`game_src/learn_games/src/${folder}/words.json`), ...(window.__learnExtraWords[l] || [])]) {
    need('Learning world words', l, w.w);
    need('Learning world words', 'ar', w.ar);
  }
}
const exampleWords = Object.values(window.__learnExamples);
for (const list of exampleWords) for (const x of list) for (const l of LANGS) need('Learning world example sentences', l, x[l]);
const examplesWithFourth = exampleWords.filter((list) => list.some((x) => x.it)).length;

// ---- situations ----
const SIT = 'game_src/learn_games/src/situations/';
const situationFiles = fs.readdirSync(url(SIT)).filter((f) => /_[a-z]{2}\.json$/.test(f));
const situations = {};
for (const f of situationFiles) {
  const d = json(SIT + f);
  const s = (situations[d.lang] ||= { places: 0, phrases: 0, dialogues: 0 });
  s.places++;
  s.phrases += d.phrases.length;
  s.dialogues += (d.dialogues || []).length;
  for (const p of d.phrases) { need('Situation phrases', d.lang, p.text); need('Situation phrases', 'ar', p.ar); }
}

// ---- levels per game ----
const game = async (p) => import(url(`game_src/learn_games/src/${p}`));
const letters = await game('letters/levels.js');
const worlds = await game('english/levels.js');
const ladders = await game('ladders/sim.js');
const ball = await game('ball/sim.js');
const shapes = await game('shapes/sim.js');
const animals = await game('animals/sim.js');
const day = await game('day/sim.js');
const letterSim = await game('letters/sim.js');
const levels = [
  ['Arabic world (Rehlaty learning world)', `${letters.ARABIC_LEVELS.length} levels (${letters.LEVELS.length} basic, ${letters.TOPIC_LEVELS.length} topic)`],
  ['English world', `${worlds.EN_LEVELS.length} levels`],
  ['German world', `${worlds.DE_LEVELS.length} levels`],
  ['French world', `${worlds.FR_LEVELS.length} levels`],
  ['Italian world', `${worlds.IT_LEVELS.length} levels`],
  ['Chinese world', `${worlds.ZH_LEVELS.length} levels`],
  ['Snakes and ladders', `${ladders.BOARDS.length} boards`],
  ['Where is the ball?', `${ball.SPOTS.length} places, endless rounds`],
  ['Shape finder', `${shapes.SHAPES.length} shapes, ${shapes.COLORS.length} colours, endless rounds`],
  ['Feed the animal', `${animals.ANIMALS.length} animals, endless rounds`],
  ['Arrange my day', `${day.STEPS.length} daily steps, endless rounds`],
  ['Letter fishing', `${letterSim.LETTERS.length} letters, endless rounds`],
  ['Maze, sorting, treasure hunt, pattern, counting', 'endless rounds made by the game (no level list)'],
];
const webGames = /final List<WebGame> kWebGames = \[([^\]]*)\]/.exec(text('lib/games/web_games/web_game.dart'))[1].split(',').filter((x) => x.trim()).length;

// ---- stories ----
const bookLibrary = (folder) => {
  if (!fs.existsSync(url(`assets/${folder}/library.json`))) return null;
  const all = json(`assets/${folder}/library.json`).sections.flatMap((s) => s.stories);
  return { ready: all.filter((s) => s.status === 'ready').length, pending: all.filter((s) => s.status !== 'ready').length, folders: dirs(`assets/${folder}`).length };
};
const textStories = (text('lib/stories/story_data.dart').match(/^\s*Story\(/gm) || []).length;

// ---- the big open dictionary ----
const big = json('tools/dictionary/big_dict_summary.json');

// ---- the page ----
const count = (set) => set.size;
const rows = [];
const table = (head, body) => { rows.push(`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...body.map((r) => `| ${r.join(' | ')} |`), ''); };
let branch = '';
try { branch = execFileSync('git', ['-C', ROOT.pathname.replace(/^\/([A-Za-z]:)/, '$1'), 'branch', '--show-current']).toString().trim(); } catch (_) { /* not a repository */ }

rows.push('# Learning content inventory', '', `Made by \`node tools/content_inventory.mjs\` on ${new Date().toISOString().slice(0, 10)}${branch ? ` (branch ${branch})` : ''}. Do not edit by hand.`, '');
rows.push('## Dictionary', '', `Hand-made bank: ${dict.words.length} words in ${categories} categories, ${dict.phrases.length} phrases.`, '');
const dictRows = ['Dictionary words', 'Dictionary phrases', 'Dictionary example sentences'];
table(['Different texts', ...LANGS], dictRows.map((w) => [w, ...LANGS.map((l) => count(needed.get(w)[l]) || '-')]));
rows.push(`Big open dictionary (unreviewed, downloaded on demand, docs/DICTIONARY_SOURCES.md): ${big.entries} entries (${big.fromWiktionary} Wiktionary, ${big.fromCedict} CC-CEDICT), ${big.fileCount} files, ${(big.bytes / 1e6).toFixed(1)} MB, built ${big.built}.`, '');
table(['Big dictionary', 'en', 'Arabic (standard)', 'Arabic (Egyptian)', 'de', 'fr', 'it', 'zh', 'pinyin'], [
  ['Entries with the language', ...['en', 'ar', 'arz', 'de', 'fr', 'it', 'zh', 'pinyin'].map((l) => big.entriesPerLang[l])],
  ['Different words', ...['en', 'ar', 'arz', 'de', 'fr', 'it', 'zh', 'pinyin'].map((l) => big.uniquePerLang[l])],
]);
rows.push('## Learning worlds, examples and situations', '', `${exampleWords.length} words have example sentences (${examplesWithFourth} of them have the Italian one too).`, '');
table(['Different texts', ...LANGS], ['Learning world words', 'Learning world example sentences', 'Situation phrases'].map((w) => [w, ...LANGS.map((l) => count(needed.get(w)[l]) || '-')]));
table(['Situations', 'places', 'phrases', 'dialogues'], Object.entries(situations).sort().map(([l, s]) => [l, s.places, s.phrases, s.dialogues]));
rows.push('## Recorded clips', '', 'Clips listed in assets/games/learn_voice/manifest.js (slow copies not counted):', '');
table(LANGS, [LANGS.map((l) => clips[l].size)]);
rows.push('Recorded / needed, by kind of text (a text without its clip is silent; nothing is read by the device voice):', '');
table(['', ...LANGS], [...needed].map(([what, by]) => [what, ...LANGS.map((l) => (by[l].size ? `${[...by[l]].filter((t) => clips[l].has(clipId(l, t))).length} / ${by[l].size}` : '-'))]));
rows.push('Missing clips in total (each text counted once per language):', '');
table(LANGS, [LANGS.map((l) => [...new Set([...needed.values()].flatMap((by) => [...by[l]]))].filter((t) => !clips[l].has(clipId(l, t))).length)]);
rows.push('The big open dictionary has no clips of its own and is not counted above.', '');
rows.push('## Levels per game', '');
table(['Game', 'Levels'], levels);
rows.push(`Fun games (web games in lib/games/web_games): ${webGames}.`, '');
rows.push('## Stories', '');
const books = [['Picture books with narration (assets/book_stories)', bookLibrary('book_stories')], ['New picture books (assets/book_stories_90)', bookLibrary('book_stories_90')]].filter(([, b]) => b);
table(['Collection', 'ready', 'listed but hidden (not ready)', 'story folders'], books.map(([n, b]) => [n, b.ready, b.pending, b.folders]));
rows.push(`Short text stories in lib/stories/story_data.dart: ${textStories}.`, '');
rows.push('## Not reviewed', '', 'Translations are largely machine-written or imported and have not been checked by native speakers. Do not describe them publicly as reviewed.', '');

fs.writeFileSync(url('docs/CONTENT_INVENTORY.md'), rows.join('\n'));
console.log(rows.join('\n'));
