// «English with Rehlaty» (pure rules): English levels in the same learning world. The child HEARS an English word (a recording from the
// owner's English voice pack) and taps the picture / number / letter / colour / shape / sign that matches. The teaching is the repeat:
//   * a word the child has not met yet is heard normally AND slowly (the slow clip), then once more when answered;
//   * a wrong tap only plays the slow clip again (no penalty);
//   * after the answer the short sentence of the pack is heard («This is a cat.») and shown;
//   * the last rounds of a level ask three of the same words again with different neighbours (the repeat), so a word is met three times.
// Every word needs a picture / sign the app already has (tools/make_english_data.py): nothing is invented.
import EN_BASE from './words.json' with { type: 'json' };
import DE_BASE from '../german/words.json' with { type: 'json' };
import FR_BASE from '../french/words.json' with { type: 'json' };
import IT_BASE from '../italian/words.json' with { type: 'json' };
import ZH_WORDS from '../chinese/words.json' with { type: 'json' };
import { colorOf } from '../letters/colors.js';
import { numberWord } from '../letters/numbers.js';
import { lookAlike } from '../letters/lookalikes.js';
// 2026-12-25: more picture-words for the levels, from words that already have recordings (tools/learn_words/make_lang_rows.mjs)
import MORE_ROWS from './more_rows.json' with { type: 'json' };
const WORDS = [...EN_BASE, ...MORE_ROWS.en];
const DE_WORDS = [...DE_BASE, ...MORE_ROWS.de];
const FR_WORDS = [...FR_BASE, ...MORE_ROWS.fr];
const IT_WORDS = [...IT_BASE, ...MORE_ROWS.it];

const pack = (...cats) => (e) => cats.includes(e.cat);
const BEAD_COLOURS = new Set(['red', 'blue', 'yellow', 'green', 'orange', 'purple', 'pink', 'black', 'white', 'brown']);
export const EN_LEVELS = [
  { id: 'en_animals', mode: 'en', ar: 'Animals', emoji: '🐶', skill: 'vocab', pick: pack('animals', 'x:animals'), kinds: ['thing'] },
  { id: 'en_first', mode: 'en', ar: 'My first words', emoji: '🍌', skill: 'vocab', pick: pack('picture words', 'toys and fruit (sorting)'), kinds: ['thing'] },
  { id: 'en_family', mode: 'en', ar: 'Me and my family', emoji: '🧒', skill: 'vocab', pick: pack('picture pack: body', 'picture pack: family', 'x:family'), kinds: ['thing'] },
  { id: 'en_food', mode: 'en', ar: 'Yummy food', emoji: '🥕', skill: 'vocab', pick: pack('picture pack: food', 'picture pack: veg', 'picture pack: fruit2', 'x:food'), kinds: ['thing'] },
  { id: 'en_school', mode: 'en', ar: 'Clothes and school', emoji: '🎒', skill: 'vocab', pick: pack('picture pack: clothes', 'picture pack: school', 'x:school'), kinds: ['thing'] },
  { id: 'en_world', mode: 'en', ar: 'Jobs, music and weather', emoji: '🌦️', skill: 'vocab', pick: pack('picture pack: jobs', 'picture pack: music', 'picture pack: weather', 'picture pack: insects', 'picture pack: shapes', 'x:world'), kinds: ['thing'] },
  { id: 'en_colorful', mode: 'en', ar: 'Colourful things', emoji: '🍓', skill: 'colors', pick: pack('things of a colour', 'animal foods'), kinds: ['thing'] },
  { id: 'en_routine', mode: 'en', ar: 'My day', emoji: '🪥', skill: 'vocab', pick: pack('daily routine'), kinds: ['thing'] },
  { id: 'en_numbers', mode: 'en', ar: 'Numbers', emoji: '🔢', skill: 'counting', pick: pack('numbers 0-20'), kinds: ['number'] },
  { id: 'en_letters', mode: 'en', ar: 'ABC', emoji: '🔤', skill: 'vocab', pick: pack('letters A-Z (name)'), kinds: ['letter'] },
  { id: 'en_colors', mode: 'en', ar: 'Colours', emoji: '🎨', skill: 'colors', pick: pack('colours'), kinds: ['color'] },
  { id: 'en_shapes', mode: 'en', ar: 'Shapes', emoji: '🔷', skill: 'shapes', pick: pack('shapes'), kinds: ['shape'] },
  { id: 'en_time', mode: 'en', ar: 'Days and months', emoji: '📅', skill: 'vocab', pick: pack('days', 'months', 'seasons', 'parts of the day'), kinds: ['letter'] },
  { id: 'en_around', mode: 'en', ar: 'Around me', emoji: '🚗', skill: 'vocab', pick: pack('x:around'), kinds: ['thing'] },
  { id: 'en_home', mode: 'en', ar: 'My home', emoji: '🏠', skill: 'vocab', pick: pack('x:home'), kinds: ['thing'] },
  { id: 'en_city', mode: 'en', ar: 'My city and places', emoji: '🏙️', skill: 'vocab', pick: pack('x:city'), kinds: ['thing'] },
  { id: 'en_where', mode: 'en', ar: 'Where is the ball?', emoji: '⚽', skill: 'vocab', pick: pack('places (where is the ball)'), kinds: ['thing'] },
  // a plain colour is a bead too (a red bead, a blue one...), so the level has more than six words
  { id: 'en_beads', mode: 'en', ar: 'Beads', emoji: '🔴', skill: 'shapes', pick: (e) => e.cat === 'pattern beads' || (e.cat === 'colours' && BEAD_COLOURS.has(e.color)), kinds: ['thing', 'color'] },
  { id: 'en_tens', mode: 'en', ar: 'Big numbers', emoji: '🔟', skill: 'counting', pick: pack('tens to 100'), kinds: ['number'] },
  { id: 'en_actions', mode: 'en', ar: 'What I do', emoji: '🏃', skill: 'vocab', pick: pack('x:actions'), kinds: ['thing'] },
  { id: 'en_play', mode: 'en', ar: 'Sport and toys', emoji: '🪁', skill: 'vocab', pick: pack('x:play'), kinds: ['thing'] },
  { id: 'en_space', mode: 'en', ar: 'Space', emoji: '🪐', skill: 'vocab', pick: pack('x:space'), kinds: ['thing'] },
];
// Arabic names (the child must always see what he enters: the Arabic is the main line of a tile, the language's own name the small one)
const AR_NAMES = { animals: 'الحيوانات', first: 'أول كلماتي', family: 'أنا وعيلتي', food: 'الأكل الحلو', school: 'الهدوم والمدرسة', world: 'الوظايف والموسيقى والجو', colorful: 'حاجات ملونة', routine: 'يومي',
  numbers: 'الأرقام', letters: 'الحروف', colors: 'الألوان', shapes: 'الأشكال', time: 'الأيام والشهور', tens: 'الأرقام الكبيرة', around: 'حواليّا', home: 'البيت', city: 'المدينة والأماكن', where: 'الكورة فين؟', beads: 'الخرز', actions: 'بعمل إيه؟', play: 'رياضة ولعب', space: 'الفضا' };
for (const l of EN_LEVELS) l.arName = AR_NAMES[l.id.slice(3)];
// The owner's pictures of the English / German worlds (assets/games/learn_letters/art): a painted backdrop for each level (en_l01.. / de_l01..)
// and a round badge (en_i0.. / de_i0..). Several levels of the same topic share one.
const EN_ART = { animals: [1, 0], first: [9, 7], family: [7, 6], food: [5, 4], school: [6, 5], world: [8, 7], colorful: [2, 1], routine: [7, 7], numbers: [3, 2], letters: [9, 8], colors: [2, 1], shapes: [4, 3], time: [8, 7], tens: [3, 2], around: [9, 7], home: [7, 6], city: [8, 7], where: [4, 3], beads: [2, 1], actions: [7, 7], play: [9, 7], space: [8, 7] };
const DE_ART = { animals: [1, 0], first: [9, 8], family: [7, 6], food: [5, 4], school: [6, 5], world: [8, 7], colorful: [2, 1], routine: [7, 6], numbers: [3, 2], letters: [9, 8], colors: [2, 1], shapes: [4, 3], time: [10, 9], tens: [3, 2], around: [9, 8], home: [7, 6], city: [8, 7], where: [4, 3], beads: [2, 1], actions: [7, 6], play: [9, 8], space: [10, 9] };
for (const l of EN_LEVELS) { const [b, i] = EN_ART[l.id.slice(3)]; l.art = { lang: 'en', bg: `en_l${String(b).padStart(2, '0')}`, icon: `en_i${i}`, map: 'en_map', win: 'en_win' }; }
// German with Rehlaty: the same levels (same pictures), the German words of docs/GERMAN_WORDLIST.csv. Ids de_*; level names in German.
const DE_NAMES = { animals: 'Tiere', first: 'Meine ersten Wörter', family: 'Ich und meine Familie', food: 'Lecker essen', school: 'Kleidung und Schule', world: 'Berufe, Musik und Wetter',
  colorful: 'Bunte Dinge', routine: 'Mein Tag', numbers: 'Zahlen', letters: 'ABC', colors: 'Farben', shapes: 'Formen', time: 'Tage und Monate', tens: 'Große Zahlen', around: 'Um mich herum', home: 'Mein Zuhause', city: 'Meine Stadt', where: 'Wo ist der Ball?', beads: 'Perlen', actions: 'Was ich mache', play: 'Sport und Spielzeug', space: 'Der Weltraum' };
export const DE_LEVELS = EN_LEVELS.filter((l) => DE_WORDS.some(l.pick)).map((l) => {
  const k = l.id.slice(3);
  const [b, i] = DE_ART[k];
  const d = { ...l, id: `de_${k}`, mode: 'en', lang: 'de', ar: DE_NAMES[k], words: DE_WORDS, art: { lang: 'de', bg: `de_l${String(b).padStart(2, '0')}`, icon: `de_i${i}`, map: 'de_map', win: 'de_win' } };
  if (k === 'letters') d.pick = pack('letters A-Z (name)', 'letters (German only)');
  return d;
});
// The owner's world pictures of French and Italian: 16 badges in the same order (animals, first words, family, food, school, world, colorful, routine, numbers, letters, colors, shapes, time, where, beads, tens)
const BADGE = { animals: 0, first: 1, family: 2, food: 3, school: 4, world: 5, colorful: 6, routine: 7, numbers: 8, letters: 9, colors: 10, shapes: 11, time: 12, where: 13, beads: 14, tens: 15, around: 1, home: 2, city: 5, actions: 7, play: 6, space: 12 };
const worldArt = (l, k, lang) => (BADGE[k] !== undefined ? { ...l.art, lang, icon: `${lang}_i${BADGE[k]}`, map: `${lang}_map`, win: `${lang}_win` } : { ...l.art, lang });
// French with Rehlaty: the same levels and pictures, the French words of docs/FRENCH_WORDLIST.csv. Ids fr_*. The map / badges / win picture are the English
// world's until the owner's French pictures arrive (docs/FRENCH_IMAGE_PROMPTS.md).
const FR_NAMES = { animals: 'Les animaux', first: 'Mes premiers mots', family: 'Moi et ma famille', food: 'Miam miam', school: 'Vêtements et école', world: 'Métiers, musique et météo',
  colorful: 'Choses de couleur', routine: 'Ma journée', numbers: 'Les chiffres', letters: "L'alphabet", colors: 'Les couleurs', shapes: 'Les formes', time: 'Jours et mois', tens: 'Grands nombres', where: 'Où est la balle ?', beads: 'Les perles', around: 'Autour de moi', home: 'Ma maison', city: 'Ma ville et les lieux', actions: 'Les actions', play: 'Sports et jouets', space: "L'espace" };
export const FR_LEVELS = EN_LEVELS.filter((l) => FR_WORDS.some(l.pick)).map((l) => {
  const k = l.id.slice(3);
  const f = { ...l, id: `fr_${k}`, mode: 'en', lang: 'fr', ar: FR_NAMES[k], words: FR_WORDS, art: worldArt(l, k, 'fr') };
  if (k === 'letters') f.pick = pack('letters A-Z (name)', 'letters (French only)');
  return f;
});
// Italian with Rehlaty: the same levels and pictures, the Italian words of docs/ITALIAN_WORDLIST.csv. Ids it_*. The map / badges / win picture are the English
// world's until the owner's Italian pictures arrive (docs/ITALIAN_IMAGE_PROMPTS.md).
const IT_NAMES = { animals: 'Gli animali', first: 'Le mie prime parole', family: 'Io e la mia famiglia', food: 'Gnam gnam', school: 'Vestiti e scuola', world: 'Mestieri, musica e tempo',
  colorful: 'Cose colorate', routine: 'La mia giornata', numbers: 'I numeri', letters: "L'alfabeto", colors: 'I colori', shapes: 'Le forme', time: 'Giorni e mesi', tens: 'Numeri grandi', where: "Dov'è la palla?", beads: 'Le perle', around: 'Intorno a me', home: 'La mia casa', city: 'La mia città e i luoghi', actions: 'Le azioni', play: 'Sport e giochi', space: 'Lo spazio' };
export const IT_LEVELS = EN_LEVELS.filter((l) => IT_WORDS.some(l.pick)).map((l) => {
  const k = l.id.slice(3);
  // the owner's Italian-world pictures (2026-11-27): 16 badges in the order of docs/ITALIAN_IMAGE_PROMPTS.md, the sea map and the win picture
  const art = worldArt(l, k, 'it');
  return { ...l, id: `it_${k}`, mode: 'en', lang: 'it', ar: IT_NAMES[k] || l.ar, words: IT_WORDS, art };
});
// Chinese (Mandarin, simplified) with Rehlaty: the same levels and the English world's pictures; every word has pinyin (`py`). Chinese has no
// alphabet, so there is no ABC level (tools/chinese/make_chinese.mjs leaves the letter rows out). Ids zh_*. Names: [hanzi, pinyin].
const ZH_NAMES = { animals: ['动物', 'dòngwù'], first: ['我的第一批词', 'wǒ de dì-yī pī cí'], family: ['我和家人', 'wǒ hé jiārén'], food: ['好吃的', 'hǎochī de'], school: ['衣服和学校', 'yīfu hé xuéxiào'], world: ['职业、音乐和天气', 'zhíyè, yīnyuè hé tiānqì'],
  colorful: ['彩色的东西', 'cǎisè de dōngxi'], routine: ['我的一天', 'wǒ de yì tiān'], numbers: ['数字', 'shùzì'], colors: ['颜色', 'yánsè'], shapes: ['形状', 'xíngzhuàng'], time: ['星期和月份', 'xīngqī hé yuèfèn'], tens: ['大数字', 'dà shùzì'], around: ['我的周围', 'wǒ de zhōuwéi'], home: ['在家里', 'zài jiā lǐ'], city: ['城市和地方', 'chéngshì hé dìfang'], where: ['球在哪里？', 'qiú zài nǎlǐ?'], beads: ['珠子', 'zhūzi'] };
export const ZH_LEVELS = EN_LEVELS.filter((l) => ZH_WORDS.some(l.pick)).map((l) => {
  const k = l.id.slice(3);
  return { ...l, id: `zh_${k}`, mode: 'en', lang: 'zh', ar: ZH_NAMES[k][0], py: ZH_NAMES[k][1], words: ZH_WORDS, art: l.art };
});
export const isChineseLevel = (id) => typeof id === 'string' && id.startsWith('zh_');
export const isItalianLevel = (id) => typeof id === 'string' && id.startsWith('it_');
export const isEnglishLevel = (id) => typeof id === 'string' && id.startsWith('en_');
export const isFrenchLevel = (id) => typeof id === 'string' && id.startsWith('fr_');
export const isGermanLevel = (id) => typeof id === 'string' && id.startsWith('de_');

const kindOf = (e) => (e.thing ? 'thing' : e.n != null ? 'number' : e.color ? 'color' : e.shape ? 'shape' : 'letter');
const langOf = (e) => e.lang || (e.eng !== undefined ? 'de' : 'en');
export const poolOfLevel = (lv) => (lv.words || WORDS).filter(lv.pick);
export const wordKey = (e) => `${langOf(e)}:${e.cat}:${e.en}`;

/** How many of the pool a child of this age meets in one level: the youngest start with the first, easier part (the rest comes on later plays). */
export function limitFor(age, size) {
  const f = age <= 3 ? 0.4 : age === 4 ? 0.7 : 1;
  return Math.max(Math.min(size, 8), Math.ceil(size * f));
}

const SHAPE_PAINT = ['red', 'blue', 'yellow', 'green', 'orange', 'purple'];

/** The words as the voice says them. */

export const sayWord = (e) => ({ t: e.w, lang: langOf(e) });
export const saySlow = (e) => ({ t: e.w, lang: langOf(e), slow: true });
/** The Arabic word of a row (or of a number) as an optional clip: silent when it has no recording. */
export const arSay = (e) => { const a = e.ar || (e.n != null ? numberWord(e.n) : null); return a ? [{ t: a, lang: 'ar', optional: true }] : []; };
export const saySentence = (e) => ({ t: e.s, lang: langOf(e) });

function optionOf(e, i, r) {
  const id = `${e.cat}|${e.en}`;
  switch (kindOf(e)) {
    case 'thing': return { id, kind: 'thing', thing: e.thing };
    case 'number': return { id, kind: 'number', n: e.n, latin: true };
    case 'color': { const c = colorOf(e.color); return { id, kind: 'color', hex: c.hex, metal: c.metal || 0 }; }
    case 'shape': return { id, kind: 'shape', shape: e.shape, color: SHAPE_PAINT[Math.floor(r() * SHAPE_PAINT.length)] };
    default: return { id, kind: 'letter', ch: e.ch };
  }
}

/**
 * The rounds of one English level: [rounds] questions. The first ones are NEW words (never met first, then the oldest), the last ones
 * repeat three of them with other neighbours.
 * @param mem FreshMemory (optional)  @param nOpt choices per round  @param r random function
 */
export function englishRounds(level, age, r, mem, nOpt, rounds) {
  const all = poolOfLevel(level);
  const keyOf = wordKey;
  const ordered = mem ? mem.order(all, keyOf, r) : [...all].sort(() => r() - 0.5);
  const cut = limitFor(age, all.length);
  // the youngest see the first part of the list (it is in teaching order: easy first); a word the child already met still wins nothing: `mem.order` puts the new ones first
  const allowed = new Set(all.slice(0, cut).map(keyOf));
  let targets = ordered.filter((e) => allowed.has(keyOf(e)));
  if (targets.length < Math.min(rounds, all.length)) targets = ordered;
  const nNew = Math.min(targets.length, Math.max(1, rounds - 3));
  const firsts = targets.slice(0, nNew);
  const plan = [...firsts];
  const again = [...firsts].sort(() => r() - 0.5);
  while (plan.length < rounds) plan.push(again[(plan.length - nNew) % again.length]);
  const out = [];
  plan.forEach((e, i) => {
    const review = i >= nNew;
    out.push(englishRound(e, all, r, nOpt, { review, fresh: !review && (!mem || mem.score(keyOf(e)) <= 0) }));
  });
  return out;
}

/** One question about the word [e], its neighbours taken from [all]. A [fresh] word is introduced (Arabic, word, slowly). */
export function englishRound(e, all, r, nOpt, { review = false, fresh = false } = {}) {
    const keyOf = wordKey;
    const sameKind = all.filter((x) => keyOf(x) !== keyOf(e) && kindOf(x) === kindOf(e) && x.w.toLowerCase() !== e.w.toLowerCase() && !(x.thing && e.thing && (x.thing === e.thing || lookAlike(x.thing, e.thing))));
    // neighbours that look alike in a picture level (animals with animals): the same pack first, anything of the level otherwise
    const samePack = sameKind.filter((x) => x.cat === e.cat);
    const pool = (samePack.length >= nOpt - 1 ? samePack : sameKind).sort(() => r() - 0.5);
    const others = pool.slice(0, nOpt - 1);
    const opts = [e, ...others].sort(() => r() - 0.5).map((x, k) => optionOf(x, k, r));
    return {
      prompt: e.en.charAt(0).toUpperCase() + e.en.slice(1), // (German nouns already start with a capital)
      answer: `${e.cat}|${e.en}`,
      key: keyOf(e),
      reward: e.s,
      // what he answered, in Arabic, said with the praise («شاطر! قطة») (letters have no Arabic word)
      arWord: e.ar || (e.n != null ? numberWord(e.n) : null),
      lang: langOf(e),
      spell: e.en, // for «build the word» (exercises.js)
      // Chinese only: the pinyin written under the hanzi
      ...(e.py ? { py: e.py, word: e.en } : {}),
      // heard: the word (a new word also slowly); retry after a wrong tap: slowly; right: the sentence of the pack
      // a NEW word is first said in Arabic (once), then in the language being learned, then slowly (owner 2026-11-27); a missing Arabic clip is skipped
      say: fresh ? [...arSay(e), sayWord(e), saySlow(e)] : [sayWord(e)],
      sayOnly: [sayWord(e)],
      // the 🔊 Listen button says everything again: the Arabic word, the word, the word slowly and its sentence (owner 2026-11-27)
      sayAll: [...arSay(e), sayWord(e), saySlow(e), saySentence(e)],
      retry: [saySlow(e)],
      rewardSay: [saySentence(e)],
      review,
      options: opts,
    };
}

/** The skill id the parent dashboard gets for a level (lib/skills.dart). The foreign-language levels are copies of the English ones and carry skill
 *  `vocab`, which would mix them with the Arabic words: English words become `english_vocab`, German, French and Italian words
 *  `vocab_de|fr|it|zh`, and the ABC levels `letters_en|de|fr|it`, so the parent sees each language on its own. */
export function skillOfLevel(level) {
  const skill = level && level.skill;
  const id = level && typeof level.id === 'string' ? level.id : '';
  const lang = id.slice(0, 3) === 'en_' ? 'en' : id.slice(0, 3) === 'de_' ? 'de' : id.slice(0, 3) === 'fr_' ? 'fr' : id.slice(0, 3) === 'it_' ? 'it' : id.slice(0, 3) === 'zh_' ? 'zh' : null;
  if (!lang || skill !== 'vocab') return skill;
  if (id.endsWith('_letters')) return `letters_${lang}`;
  return lang === 'en' ? 'english_vocab' : `vocab_${lang}`;
}
