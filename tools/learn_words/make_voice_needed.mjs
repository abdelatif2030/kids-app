// The recordings still needed for the 2026-12-25 words and sentences of the learning game: docs/VOICE_NEEDED_1225.md and one CSV
// per language (file_name,lang,type,text) in OUT. Only text without a clip is listed; until recorded it is written and silent.
// Usage: node tools/learn_words/make_voice_needed.mjs <out folder> [base git ref]
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SRC = path.join(ROOT, 'game_src/learn_games/src');
const OUT = process.argv[2] || path.join(ROOT, 'docs/voice_needed_1225');
const BASE = process.argv[3] || 'e5783a566';
const { clipId, spoken } = await import(pathToFileURL(path.join(SRC, 'kit/voice.js')).href);
const json = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const w = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/games/learn_voice/manifest.js'), 'utf8'), { window: w });
const have = Object.fromEntries(Object.entries(w.__learnVoice).map(([l, ids]) => [l, new Set(ids)]));
const recorded = (lang, id) => have[lang]?.has(id) || fs.existsSync(path.join(ROOT, 'assets/games/learn_voice', lang, `${id}.mp3`));

const rows = new Map();
const add = (lang, type, text) => {
  const t = spoken(text);
  if (!t) return;
  const id = clipId(t, lang);
  if (!recorded(lang, id) && !rows.has(`${lang}/${id}`)) rows.set(`${lang}/${id}`, { file: `${id}.mp3`, lang, type, text: t });
};

// Arabic: every sentence that joined the voice list
const before = new Set(JSON.parse(execFileSync('git', ['show', `${BASE}:assets/games/learn_voice/lines.json`], { cwd: ROOT, maxBuffer: 1 << 26 }).toString()).map((l) => `${l.lang}/${l.id}`));
const typeOf = (t) => (t.startsWith('إيه الحرف الأول') ? 'first letter question' : t.startsWith('فين ') ? 'where question' : / زي /.test(t) ? 'right answer' : t.includes(' ') ? 'sentence or name' : 'word');
for (const l of json('assets/games/learn_voice/lines.json')) if (l.lang === 'ar' && !before.has(`ar/${l.id}`)) add('ar', typeOf(l.text), l.text);
// the language worlds: the words and sentences the new level words use
const MORE = json('game_src/learn_games/src/english/more_rows.json');
for (const [lang, list] of Object.entries(MORE)) {
  for (const r of list) { add(lang, 'word', r.w); add(lang, 'sentence', r.s); if (r.ar) add('ar', 'arabic word after the praise', r.ar); }
}
// Chinese: the sentences of the numbers
for (const r of json('game_src/learn_games/src/chinese/words.json')) if (r.n != null) add('zh', 'number sentence', r.s);

const all = [...rows.values()];
const langs = [...new Set(all.map((r) => r.lang))].sort();
const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
fs.mkdirSync(OUT, { recursive: true });
for (const lang of langs) {
  const list = all.filter((r) => r.lang === lang);
  fs.writeFileSync(path.join(OUT, `${lang}.csv`), `﻿${[['file_name', 'lang', 'type', 'text'], ...list.map((r) => [r.file, r.lang, r.type, r.text])].map((r) => r.map(q).join(',')).join('\n')}\n`);
}
const count = (lang) => {
  const c = {};
  for (const r of all.filter((x) => x.lang === lang)) c[r.type] = (c[r.type] || 0) + 1;
  return Object.entries(c).map(([k, v]) => `${v} ${k}`).join(', ');
};
const names = { ar: 'Arabic (Egyptian, child-friendly voice)', zh: 'Chinese', en: 'English', de: 'German', fr: 'French', it: 'Italian' };
let md = `# Voice clips still needed (2026-12-25, learning games enrichment)\n\n`;
md += `Every new picture-word already has a clip of the **word itself**, so the game says the word while the whole sentence is missing.\n`;
md += `A sentence with no clip is written on the screen and stays silent (never the device voice).\n\n`;
md += `File names: put each clip in \`assets/games/learn_voice/<lang>/<file_name>\` (Chinese goes to R2), then run \`node tools/game_voice/voiced.mjs\` and rebuild.\n`;
md += `The same lists as CSV (file_name,lang,type,text): \`${OUT.replace(/\\/g, '/')}\`.\n\n## Counts\n\n| language | clips | what |\n|---|---|---|\n`;
for (const lang of langs) md += `| ${names[lang] || lang} | ${all.filter((r) => r.lang === lang).length} | ${count(lang)} |\n`;
md += `\nRecord first: Arabic \`where question\` (the question the child hears), then \`right answer\`, then \`first letter question\`.\n`;
for (const lang of langs) {
  md += `\n## ${names[lang] || lang}\n\n| file_name | type | text |\n|---|---|---|\n`;
  for (const r of all.filter((x) => x.lang === lang)) md += `| ${r.file} | ${r.type} | ${r.text.replace(/\|/g, '/')} |\n`;
}
fs.writeFileSync(path.join(ROOT, 'docs/VOICE_NEEDED_1225.md'), md);
console.log(all.length, 'clips needed:', langs.map((l) => `${l} ${all.filter((r) => r.lang === l).length}`).join(', '));
