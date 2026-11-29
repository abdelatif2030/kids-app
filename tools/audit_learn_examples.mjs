// Audit: every example sentence (assets/games/learn_voice/examples.js) has a recorded clip in the language being
// learned and in Arabic (the game says the Arabic line first). Also lists words the game shows that have NO examples.
// Run: node tools/audit_learn_examples.mjs
import fs from 'node:fs';
import { clipId } from '../game_src/learn_games/src/kit/voice.js';
globalThis.window = globalThis;
new Function('window', fs.readFileSync('assets/games/learn_voice/extra_words.js', 'utf8'))(globalThis);
new Function('window', fs.readFileSync('assets/games/learn_voice/examples.js', 'utf8'))(globalThis);
const have = {};
for (const l of ['ar', 'en', 'de', 'fr', 'it']) have[l] = new Set(fs.readdirSync(`assets/games/learn_voice/${l}`).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)));
const table = window.__learnExamples;
const miss = []; let total = 0; const per = {};
for (const [key, list] of Object.entries(table)) for (const e of list) for (const lang of ['ar', 'en', 'de', 'fr', 'it']) {
  if (!e[lang]) continue; total++; per[lang] = (per[lang] || 0) + 1;
  const id = clipId(e[lang], lang);
  if (!have[lang].has(id)) miss.push({ key, lang, t: e[lang], id });
}
console.log('example sentences:', total, JSON.stringify(per), '| words with examples:', Object.keys(table).length, '| missing clips:', miss.length);
for (const m of miss.slice(0, 15)) console.log(' ', m.lang, m.key, m.t);
const { learnSections } = await import('../game_src/learn_games/src/learn/sections.js');
const noEx = {};
for (const lang of ['en', 'de', 'fr', 'it']) for (const sec of learnSections(lang)) {
  if (sec.kind === 'numbers') continue;
  for (const it of sec.items) { const key = String(it.key || '').split(':').slice(1).join(':').toLowerCase(); if (!key) continue; const ok = (table[key] || []).some((e) => e[lang]); if (!ok) (noEx[`${lang}/${sec.id}`] ||= []).push(key); }
}
for (const [k, a] of Object.entries(noEx)) console.log('no example:', k, a.length, a.slice(0, 6).join(','));
fs.writeFileSync('learn_examples_missing.json', JSON.stringify(miss, null, 1));
