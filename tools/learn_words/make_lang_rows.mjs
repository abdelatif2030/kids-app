// Builds game_src/learn_games/src/english/more_rows.json: more picture-words for the levels of the English, German, French and
// Italian worlds, from the words that already have recordings (assets/games/learn_voice/extra_words.js, the «اتعلّم» sections).
// Only pictures that were looked at and match their word (the Arabic picture-words, plus the lists below) and only words whose
// own clip and slow clip exist. Run after make_words.mjs: node tools/learn_words/make_lang_rows.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SRC = path.join(ROOT, 'game_src/learn_games/src');
const { clipId } = await import(pathToFileURL(path.join(SRC, 'kit/voice.js')).href);
const json = (p) => JSON.parse(fs.readFileSync(path.join(SRC, p), 'utf8'));
const w = {};
for (const f of ['extra_words.js', 'manifest.js']) vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/games/learn_voice', f), 'utf8'), { window: w });

// which level each «اتعلّم» section feeds
const LEVEL = {
  l_birds: 'animals', l_wild: 'animals', l_farm: 'animals', l_sea: 'animals', l_insects: 'animals', l_reptiles: 'animals',
  l_fruit: 'food', l_veg: 'food', l_food: 'food', n_treats: 'food',
  l_kitchen: 'home', wa_home: 'home', l_tools: 'home', wa_tools: 'home', n_health: 'home',
  l_school: 'school', wa_clothes: 'school',
  wa_jobs: 'world', n_helpers: 'world',
  l_vehicles: 'around', l_nature: 'around', n_egypt: 'city', wa_more: 'around',
  n_body: 'family', l_face: 'family',
  n_verbs: 'actions', wa_verbs: 'actions',
  l_sports: 'play', l_toys: 'play', wa_sports: 'play', n_playground: 'play',
  l_space: 'space',
  n_where: 'where',
};
const AROUND = new Set(json('letters/words_1225.json').map((x) => x.thing));
for (const x of json('letters/more_words.json')) AROUND.add(x.thing);
// checked by looking, not Arabic picture-words: actions, where-is-the-ball scenes, a few more
const SEEN = ['y_football', 'z_the_pyramids', 'x_astronaut',
  'z_to_eat', 'z_to_drink', 'z_to_sleep', 'z_to_run', 'z_to_walk', 'z_to_jump', 'z_to_sit', 'z_to_stand', 'z_to_open', 'z_to_close', 'z_to_wash', 'z_to_brush_teeth', 'z_to_play', 'z_to_read', 'z_to_write', 'z_to_draw', 'z_to_sing', 'z_to_dance', 'z_to_swim', 'z_to_throw', 'z_to_catch', 'z_to_give', 'z_to_hug', 'z_to_laugh', 'z_to_cry', 'z_to_look', 'z_to_listen', 'z_to_climb', 'z_to_build', 'z_to_help', 'z_to_wait', 'z_to_push', 'z_to_pull',
  'wa_cut', 'wa_kick', 'wa_wear', 'wa_carry', 'wa_sweep', 'wa_clap', 'wa_point', 'wa_wave', 'wa_nod', 'wa_smile',
  'z_behind', 'z_in_front_of', 'z_between', 'z_above', 'z_left', 'z_right',
  'z_felucca', 'z_camel_ride', 'z_siwa_oasis'];
for (const t of SEEN) AROUND.add(t);
// pictures that do not match their word, or are too badly cut
const BAD = new Set(['y_jelly', 'y_omelette', 'y_boiled_egg', 'y_motorbike', 'y_scooter', 'y_tricycle']);

const LANGS = ['en', 'de', 'fr', 'it'];
const BASE = { en: json('english/words.json'), de: json('german/words.json'), fr: json('french/words.json'), it: json('italian/words.json') };
const have = Object.fromEntries(LANGS.map((l) => [l, new Set(w.__learnVoice[l])]));
const recorded = (l, r) => have[l].has(clipId(r.w, l)) && have[l].has(`${clipId(r.w, l)}_slow`);

const out = {};
for (const lang of LANGS) {
  const words = BASE[lang];
  const things = new Set(words.filter((x) => x.thing).map((x) => x.thing));
  const names = new Set(words.map((x) => x.w.toLowerCase()));
  out[lang] = [];
  const add = (cat, r) => {
    if (!r.thing || BAD.has(r.thing) || things.has(r.thing) || names.has(r.w.toLowerCase()) || !recorded(lang, r)) return;
    things.add(r.thing);
    names.add(r.w.toLowerCase());
    const row = { cat, en: r.en, w: r.w, s: r.s, thing: r.thing };
    if (lang !== 'en') Object.assign(row, { eng: r.eng, lang });
    if (r.ar) row.ar = r.ar;
    out[lang].push(row);
  };
  for (const r of w.__learnExtraWords[lang]) {
    if (r.cat.startsWith('x:')) { add(r.cat, r); continue; } // the German / French copies of the English «around / home / city» words
    const id = r.cat.slice(4);
    if (!LEVEL[id] || !AROUND.has(r.thing)) continue;
    add(LEVEL[id] === 'where' ? 'places (where is the ball)' : `x:${LEVEL[id]}`, r);
  }
  // beads: the plain colours are beads too (a red bead, a blue one...)
}
fs.writeFileSync(path.join(SRC, 'english/more_rows.json'), `{\n${LANGS.map((l) => `"${l}": [\n${out[l].map((x) => JSON.stringify(x)).join(',\n')}\n]`).join(',\n')}\n}\n`);
for (const l of LANGS) {
  const c = {};
  for (const r of out[l]) c[r.cat] = (c[r.cat] || 0) + 1;
  console.log(l, out[l].length, JSON.stringify(c));
}
