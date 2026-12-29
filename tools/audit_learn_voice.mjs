// Audit: every sentence the «اتعلّم» (learn) world can say, in every language, has a recorded clip.
// It builds the sections exactly as the game does (learnSections, with the extra words loaded as in the page) and lists
// the clips that are not in assets/games/learn_voice/<lang>/. Run: node tools/audit_learn_voice.mjs
import fs from 'node:fs';
import { clipId } from '../game_src/learn_games/src/kit/voice.js';
globalThis.window = globalThis;
new Function('window', fs.readFileSync('assets/games/learn_voice/extra_words.js', 'utf8'))(globalThis);
const { learnSections } = await import('../game_src/learn_games/src/learn/sections.js');
const have = {};
for (const l of ['ar', 'en', 'de', 'fr', 'it']) have[l] = new Set(fs.readdirSync(`assets/games/learn_voice/${l}`).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)));
// Many clips are not kept in the repository (they stream from the media storage): the manifest lists them, so it counts too.
new Function('window', fs.readFileSync('assets/games/learn_voice/manifest.js', 'utf8'))(globalThis);
for (const l of ['ar', 'en', 'de', 'fr', 'it', 'zh']) have[l] = new Set([...(have[l] || []), ...(globalThis.__learnVoice[l] || [])]);
const need = new Map();
const add = (t, lang, slow) => { if (!t || !lang) return; const id = clipId(t, lang) + (slow ? '_slow' : ''); need.set(`${lang}/${id}`, { t, lang, id }); };
const walk = (arr) => { for (const x of arr || []) add(x.t, x.lang, x.slow); };
for (const lang of ['ar', 'en', 'de', 'fr', 'it', 'zh']) {
  for (const sec of learnSections(lang)) {
    // the section name is said when the child opens the section (in the interface language it is Arabic)
    add(sec.nameAr, 'ar');
    if (lang !== 'ar') add(sec.name, lang);
    for (const it of sec.items) { walk(it.say); walk(it.slow); walk(it.sentence); walk(it.arSay); }
  }
}
const miss = [...need.values()].filter((n) => !have[n.lang].has(n.id));
const by = {};
for (const m of miss) (by[m.lang] ||= []).push(m);
console.log('clips the learn world can ask for:', need.size, '| missing:', miss.length);
for (const [l, a] of Object.entries(by)) console.log(' ', l, a.length, a.slice(0, 4).map((x) => x.t).join(' | '));
fs.writeFileSync(process.argv[2] || 'learn_voice_missing.json', JSON.stringify(miss, null, 1));
