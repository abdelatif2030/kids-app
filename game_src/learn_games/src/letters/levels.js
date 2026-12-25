// The levels of «عالم رحلتي التعليمي» (pure rules): ONE learning game with nine levels, each five rounds, unlocked one
// after another. The cartoon teacher (an owl) asks; Mama and Baba give the gentle instructions; the child answers by
// picking a picture, a letter, a number, a shape or a food.
//   1 letters  find the letter among the things                      skill letters_ar
//   2 words    "where is the rabbit?" pick the picture                 skill vocab
//   3 first    "what is the first letter of the word rabbit?"          skill letters_ar   (age 5-6)
//   4 numbers  "where is the number five?" (apples show the amount at four)  skill counting
//   5 counting "how many apples?" the apples are counted aloud         skill counting
//   6 order    "which letter comes after the letter ب?"                skill letters_ar   (age 5-6)
//   7 shapes   "where is the red circle?" shapes and colours           skill shapes
//   8 animals  "the rabbit is hungry! what will he eat?"               skill nature
//   9 habits   Mama and Baba: "let's brush our teeth" pick the right thing  skill listening
import { rng } from '../maze/sim.js';
import { ROUNDS, poolFor, fishCount, letterById, question, LETTERS } from './sim.js';
import { SHAPES_ALL, SHAPE_TIERS, SHAPE_COLORS, SIDES_ASKED, shapePlan, findShapeQ, shapeSay, sidesQ, shapeWithSides, BIG_Q, SMALL_Q } from './shapes_all.js';
import { ANIMALS, platesOf, animalById, question as animalQuestion, reward as animalReward, bankFor as animalBank, poolFor as animalPool, SOUNDS, PLACES, hasSound, homeOf, soundQ, soundSay, homeQ, homeSay, FOODS } from '../animals/sim.js';
import { optionsFor, COUNT_Q } from '../counting/sim.js';
import { TOTAL_Q, prevQ, MIXES, mixQ, mixSay, FRUIT_Q, VEG_Q, isVegetable, VEHICLE_GROUPS } from './extras.js';
import { COLORS, COLOR_TIERS, COLOR_THINGS, colorPlan, colorChoices, findColorQ, findThingQ, colorOf } from './colors.js';
import { TIERS, COUNT_TIERS, numberPlan, countPlan, numberWord, findQ, afterQ, beforeQ, BIGGER_Q, SMALLER_Q } from './numbers.js';
const range0 = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
import MORE_WORDS from './more_words.json' with { type: 'json' };
// 2026-12-25: hundreds more picture-words (tools/learn_words/make_words.mjs); each has a recorded clip of the word itself
import WORDS_1225 from './words_1225.json' with { type: 'json' };
import { lookAlike } from './lookalikes.js';
import { TOPIC_USE, TOPIC_EXTRA_ITEMS } from './topic_use.js';
import './topic_use_more.js';
import { timeQuestions } from './time_level.js';
import VOICED from './voiced.json' with { type: 'json' };
import { buildBanks, allBankSentences as bankSentences, COUNT_OBJECTS } from './extra_bank.js';
import { HABITS_MORE, familyOf } from './habits_more.js';
import { EN_LEVELS, DE_LEVELS, FR_LEVELS, IT_LEVELS, ZH_LEVELS, englishRounds } from '../english/levels.js';
import { NEW_LEVELS, NEW_ITEMS, allNewLevelSentences } from './new_levels.js';
import { harakatItems } from './harakat_level.js';
import { CLOCK_ITEMS, HALF_ITEMS, QUARTER_ITEMS } from './clock_level.js';
import { MONEY_ITEMS } from './money_level.js';
import { readItems } from './read_level.js';
import { exploreItems } from './explore_level.js';
import { sentenceItems } from './sentence_level.js';
import { syllableItems } from './syllable_level.js';
import { TENS_ITEMS } from './tens_level.js';
import { TIMES_ITEMS, CHANGE_ITEMS } from './sums_level.js';
import { isExercise, buildLetters, bareWord, sequenceRound, matchRound, startState, exerciseTap, exerciseHint, missingLetters, missingRound, memoryRound, scramble } from './exercises.js';
const VOICED_SET = new Set(VOICED);
/** True when the sentence has a recorded clip. Tools may set globalThis.__LEARN_ASSUME_VOICED to count what the levels could offer once every new sentence is recorded. */
export const isVoiced = (q) => !!globalThis.__LEARN_ASSUME_VOICED || VOICED_SET.has(q);
// (FreshMemory, in fresh.js, is passed in by the game: it remembers what each child already met)

export const LEVELS = [
  { id: 'letters', mode: 'letter', ar: 'أتعلم الحروف', emoji: '🔤', skill: 'letters_ar' },
  { id: 'words', mode: 'word', ar: 'كلماتي الأولى', emoji: '🖼️', skill: 'vocab' },
  { id: 'first', mode: 'first', ar: 'أول حرف في الكلمة', emoji: '🅰️', skill: 'letters_ar' },
  { id: 'numbers', mode: 'number', ar: 'أتعرف على الأرقام', emoji: '🔢', skill: 'counting' },
  { id: 'counting', mode: 'count', ar: 'أعدّ وأجمع', emoji: '🍎', skill: 'counting' },
  { id: 'order', mode: 'next', ar: 'الأبجدية بالترتيب', emoji: '🔠', skill: 'letters_ar' },
  { id: 'shapes', mode: 'shape', ar: 'الأشكال الهندسية', emoji: '🔷', skill: 'shapes' },
  { id: 'animals', mode: 'animal', ar: 'الحيوانات وأصواتها', emoji: '🐰', skill: 'nature' },
  { id: 'colors', mode: 'color', ar: 'أتعلم الألوان', emoji: '🎨', skill: 'colors' },
  { id: 'fruits', mode: 'pick', table: 'fruits', topic: true, ar: 'فواكه وخضار صحية', emoji: '🍓', skill: 'vocab' },
  { id: 'vehicles', mode: 'pick', table: 'vehicles', topic: true, ar: 'وسائل المواصلات', emoji: '🚌', skill: 'vocab' },
  { id: 'habits', mode: 'habit', ar: 'عادات صحية ومهذبة', emoji: '🧼', skill: 'listening' },
];

/** The "find it" levels with a table of things: colours, fruit and vegetables, vehicles. */
export const PICKS = {
  fruits: {
    prompt: (it) => `فين ${it.the}؟`,
    items: [
      { id: 'apple', the: 'التفاحة', thing: 'apple' }, { id: 'banana', the: 'الموزة', thing: 'banana' }, { id: 'orange', the: 'البرتقالة', thing: 'orange' },
      { id: 'strawberry', the: 'الفراولة', thing: 'strawberry' }, { id: 'pear', the: 'الكمثرى', thing: 'pear' }, { id: 'grapes', the: 'العنب', thing: 'grapes' },
      { id: 'watermelon', the: 'البطيخ', thing: 'watermelon' }, { id: 'carrot', the: 'الجزرة', thing: 'carrot' }, { id: 'corn', the: 'الذرة', thing: 'corn' },
      { id: 'pineapple', the: 'الأناناس', thing: 'pineapple' }, { id: 'mango', the: 'المانجا', thing: 'mango' },
      { id: 'lemon', the: 'الليمونة', thing: 'lemon' }, { id: 'pomegranate', the: 'الرمانة', thing: 'pomegranate' },
    ],
  },
  vehicles: {
    prompt: (it) => `فين ${it.the}؟`,
    items: [
      { id: 'car', the: 'العربية', thing: 'car' }, { id: 'bus', the: 'الأتوبيس', thing: 'bus' }, { id: 'boat', the: 'المركب', thing: 'boat' },
      { id: 'plane', the: 'الطيارة', thing: 'plane' }, { id: 'train', the: 'القطر', thing: 'train' }, { id: 'rocket', the: 'الصاروخ', thing: 'rocket' },
      { id: 'firetruck', the: 'عربية المطافي', thing: 'firetruck' }, { id: 'ambulance', the: 'عربية الإسعاف', thing: 'ambulance' },
      { id: 'police', the: 'عربية الشرطة', thing: 'police' }, { id: 'helicopter', the: 'الهليكوبتر', thing: 'helicopter' },
      { id: 'schoolbus', the: 'الأتوبيس المدرسي', thing: 'c_schoolbus' }, { id: 'citybus', the: 'أتوبيس المدينة', thing: 'c_citybus' }, { id: 'taxi', the: 'التاكسي', thing: 'c_taxi' },
      { id: 'tram', the: 'الترام', thing: 'c_tram' }, { id: 'bulldozer', the: 'الجرافة', thing: 'c_bulldozer' }, { id: 'bike', the: 'العجلة', thing: 'h_bike' },
      { id: 'jeep', the: 'الجيب', thing: 'd_jeep' }, { id: 'hotballoon', the: 'المنطاد', thing: 'd_balloon' }, { id: 'felucca', the: 'الفلوكة', thing: 'd_boat' }, { id: 'donkeycart', the: 'عربة الحمار', thing: 'd_donkeycart' },
    ],
  },
};
// The fruit and vegetable level also asks every fruit and vegetable picture of the picture-words (their sentences «فين ...؟» are already recorded).
for (const w of MORE_WORDS) if (/^(q|v)_/.test(w.thing)) PICKS.fruits.items.push({ id: w.thing, the: w.the, thing: w.thing });
// More ways to travel, from pictures the app already has.
PICKS.vehicles.items.push(
  { id: 'tractor', the: 'الجرار', thing: 'tractor_f' }, { id: 'sled', the: 'الزحافة', thing: 'w_sled' },
  { id: 'rover', the: 'مركبة الفضاء', thing: 's_rover' }, { id: 'ufo', the: 'الطبق الطائر', thing: 's_ufo' },
);
/** The vowel marks asked in the letters level («فين حرف الباء اللي عليه فتحة؟»); the fourth (sukun) is only a distractor. */
export const HARAKAT = [
  { id: 'fatha', word: 'فتحة', mark: 'َ' }, { id: 'damma', word: 'ضمة', mark: 'ُ' }, { id: 'kasra', word: 'كسرة', mark: 'ِ' }, { id: 'sukun', word: 'سكون', mark: 'ْ' },
];
export const harakaQ = (l, h) => `فين حرف ${l.the} اللي عليه ${h.word}؟`;
export const allHarakaSentences = () => LETTERS.flatMap((l) => HARAKAT.slice(0, 3).map((h) => harakaQ(l, h)));
/** Letters that join on BOTH sides, so they have a start / middle / end form (alef, dal, dhal, raa, zayn, waaw join only to the right). */
export const CONNECTING = new Set(['baa', 'taa', 'thaa', 'jeem', 'haa', 'khaa', 'seen', 'sheen', 'sad', 'dad', 'tah', 'zah', 'ayn', 'ghayn', 'faa', 'qaaf', 'kaaf', 'laam', 'meem', 'noon', 'haa2', 'yaa']);
export const FORMS = [
  { id: 'fi', word: 'أول', make: (ch) => `${ch}ـ` }, { id: 'fm', word: 'نص', make: (ch) => `ـ${ch}ـ` }, { id: 'ff', word: 'آخر', make: (ch) => `ـ${ch}` },
];
export const formQ = (l, f) => `فين ${l.the} اللي في ${f.word} الكلمة؟`;
export const allFormSentences = () => LETTERS.filter((l) => CONNECTING.has(l.id)).flatMap((l) => FORMS.map((f) => formQ(l, f)));
/** More levels, one per everyday topic, made of the picture-words (more_words.json) grouped by their art prefix. Every sentence «فين ...؟» is already recorded. */
export const TOPICS = [
  { id: 't_me', ar: 'جسمي وعيلتي', emoji: '🧍', prefixes: ['y', 'a'] },
  { id: 't_house', ar: 'ملابسي وبيتي', emoji: '👕', prefixes: ['l', 'h'] },
  { id: 't_jobs', ar: 'مهن حولي', emoji: '👩‍⚕️', prefixes: ['z'] },
  { id: 't_food', ar: 'أكل وحلويات', emoji: '🍞', prefixes: ['o', 'r'] },
  { id: 't_school', ar: 'مدرستي ولعبي', emoji: '✏️', prefixes: ['e', 'm'] },
  { id: 't_bugs', ar: 'حشرات وطيور', emoji: '🐜', prefixes: ['i'] },
  { id: 't_weather', ar: 'الجو والفصول', emoji: '🌦️', prefixes: ['t'] },
  { id: 't_sea', ar: 'عالم البحر', emoji: '🐚', prefixes: ['u', 'b'] },
  { id: 't_space', ar: 'فضاء وخيال', emoji: '🚀', prefixes: ['s', 'k'] },
  { id: 't_wild', ar: 'حيوانات الغابة والمزرعة', emoji: '🦁', prefixes: ['j', 'f', 'w'] },
  { id: 't_places', ar: 'مصر والمدينة', emoji: '🏜️', prefixes: ['d', 'c'] },
];
for (const t of TOPICS) {
  PICKS[t.id] = { prompt: (it) => `فين ${it.the}؟`, items: [...MORE_WORDS.filter((w) => t.prefixes.some((p) => w.thing.startsWith(`${p}_`))).map((w) => ({ id: w.thing, the: w.the, thing: w.thing })), ...(TOPIC_EXTRA_ITEMS[t.id] || []).filter(([, the]) => isVoiced(`فين ${the}؟`)).map(([th, the]) => ({ id: th, the, thing: th }))] };
}
// The words_1225 pictures join their topic (and the two «find it» levels); a picture or a word already there stays once.
const TOPIC_OF = { kitchen: 't_house', health: 't_house', tools: 't_jobs', sport: 't_school', deen: 't_places', feel: 't_me', fruits: 'fruits', vehicles: 'vehicles' };
for (const w of WORDS_1225) {
  const tab = PICKS[TOPIC_OF[w.topic] || `t_${w.topic}`];
  if (!tab || tab.items.some((x) => x.thing === w.thing || x.the === w.the)) continue;
  tab.items.push({ id: w.thing, the: w.the, thing: w.thing, word: w.say, age: w.age });
}
// a fact whose sentence has no recording yet is not asked (never silent)
const FACTS = {};
for (const k of Object.keys(TOPIC_USE)) FACTS[k] = [...new Map(TOPIC_USE[k].map((f) => [f[0], f])).values()].filter(([q, th]) => isVoiced(q) && PICKS[k] && PICKS[k].items.some((x) => x.thing === th));
export const TOPIC_LEVELS = TOPICS.map((t) => ({ id: t.id, mode: 'pick', table: t.id, ar: t.ar, emoji: t.emoji, skill: 'vocab', topic: true }));
/** The twelve map levels, then the topic levels (reached from «مستويات أكتر»). */
TOPIC_LEVELS.push({ id: 't_time', mode: 'time', ar: 'الأيام والفصول', emoji: '📅', skill: 'vocab', topic: true });
TOPIC_LEVELS.push(...NEW_LEVELS); // 2026-11-20: opposites, patterns, senses and feelings, manners, safety (new_levels.js)
// 2026-12-23: the vowel marks as their own level, first in «مستويات أكتر» (harakat_level.js)
NEW_ITEMS.t_harakat = harakatItems({ letters: LETTERS, harakat: HARAKAT, harakaQ });
NEW_ITEMS.t_clock = [...CLOCK_ITEMS, ...HALF_ITEMS, ...QUARTER_ITEMS.filter((it) => it.say.every(isVoiced))];
NEW_ITEMS.t_money = MONEY_ITEMS;
NEW_ITEMS.t_madd = syllableItems('madd', isVoiced);
NEW_ITEMS.t_tanween = syllableItems('tanween', isVoiced);
NEW_ITEMS.t_read = readItems([...MORE_WORDS, ...WORDS_1225], isVoiced);
NEW_ITEMS.t_touch = exploreItems([...MORE_WORDS, ...WORDS_1225.filter((w) => w.topic !== 'feel')], isVoiced);
NEW_ITEMS.t_sentence = sentenceItems(FACTS, PICKS, isVoiced);
NEW_ITEMS.t_tens = TENS_ITEMS;
NEW_ITEMS.t_times = TIMES_ITEMS;
NEW_ITEMS.t_change = CHANGE_ITEMS;
TOPIC_LEVELS.unshift({ id: 't_money', mode: 'items', ar: 'الفلوس والضِّعف', emoji: '🪙', skill: 'counting', topic: true, world: 'city' });
TOPIC_LEVELS.unshift({ id: 't_change', mode: 'items', ar: 'خد الباقي', emoji: '💵', skill: 'counting', topic: true, world: 'city' });
TOPIC_LEVELS.unshift({ id: 't_times', mode: 'items', ar: 'جدول الضرب', emoji: '✖️', skill: 'counting', topic: true, world: 'space' });
TOPIC_LEVELS.unshift({ id: 't_tens', mode: 'items', ar: 'العشرات والآحاد', emoji: '🔟', skill: 'counting', topic: true, world: 'space' });
TOPIC_LEVELS.unshift({ id: 't_sentence', mode: 'items', ar: 'اقرا الجملة', emoji: '📝', skill: 'reading', topic: true, world: 'home' });
TOPIC_LEVELS.unshift({ id: 't_clock', mode: 'items', ar: 'الساعة كام؟', emoji: '🕒', skill: 'counting', topic: true, world: 'home' });
TOPIC_LEVELS.unshift({ id: 't_read', mode: 'items', ar: 'اقرا واختار', emoji: '📖', skill: 'letters_ar', topic: true, world: 'home' });
TOPIC_LEVELS.push({ id: 't_touch', mode: 'items', ar: 'المس واسمع', emoji: '👆', skill: 'vocab', topic: true, world: 'meadow' });
TOPIC_LEVELS.unshift({ id: 't_tanween', mode: 'items', ar: 'التنوين', emoji: '〰️', skill: 'letters_ar', topic: true, world: 'meadow' });
TOPIC_LEVELS.unshift({ id: 't_madd', mode: 'items', ar: 'المدود', emoji: '🎵', skill: 'letters_ar', topic: true, world: 'meadow' });
TOPIC_LEVELS.unshift({ id: 't_harakat', mode: 'items', ar: 'الحركات', emoji: '🗣️', skill: 'letters_ar', topic: true, world: 'meadow' });
/** The Arabic world's levels, and the English ones: every level can be found by id in ALL_LEVELS; a menu shows only the list of its language. */
export const ALL_LEVELS = [...LEVELS, ...TOPIC_LEVELS]; // the Arabic world (what the Arabic tests and menus iterate)
export const ARABIC_LEVELS = ALL_LEVELS;
export const EVERY_LEVEL = [...ALL_LEVELS, ...EN_LEVELS, ...DE_LEVELS, ...FR_LEVELS, ...IT_LEVELS, ...ZH_LEVELS]; // plus the English levels: anything looked up by id
export const COUNT_FRUITS = [['apple', null], ['banana', 'موزة'], ['orange', 'برتقالة'], ['strawberry', 'فراولة'], ['pear', 'كمثرى']].filter(([, w]) => !w || isVoiced(`كام ${w}؟`));
export const levelOf = (id) => EVERY_LEVEL.find((l) => l.id === id);
/** The youngest (four) skip the two alphabet levels that need reading order. */
export const levelsFor = (_age) => LEVELS; // every level is open at every age: the age only picks what comes first (tiers)

/** The alphabet in its real order (the list in sim.js is ordered by how easy a letter is to hear). */
export const ALPHABET = ['alef', 'baa', 'taa', 'thaa', 'jeem', 'haa', 'khaa', 'dal', 'dhal', 'raa', 'zayn', 'seen', 'sheen', 'sad', 'dad', 'tah', 'zah', 'ayn', 'ghayn', 'faa', 'qaaf', 'kaaf', 'laam', 'meem', 'noon', 'haa2', 'waaw', 'yaa'];

/** Every picture-with-a-word of the "words" and "first letter" levels: the 28 letter words, then the extra words (more_words.json). */
export const WORD_ITEMS = [
  ...LETTERS.map((l, i) => ({ id: l.id, letter: l.id, thing: l.thing, word: l.word, the: null, age: i < 8 ? 3 : i < 16 ? 5 : 6 })),
  ...MORE_WORDS.map((w) => ({ id: `w_${w.id}`, letter: w.letter, thing: w.thing, word: w.word, the: w.the, age: w.age })),
  // `say` = the recorded word itself, said when the whole sentence has no clip yet
  ...WORDS_1225.map((w) => ({ id: `w_n_${w.thing}`, letter: w.letter, thing: w.thing, word: w.word, the: w.the, say: w.say, age: w.age })),
];
/** What to say instead of a sentence that has no clip yet: the recorded word (a new word), otherwise nothing changes. */
export const sayInstead = (q, w, key = 'say') => (w && w.say && !isVoiced(q) ? { [key]: [w.say] } : {});
export const wordItems = (age) => WORD_ITEMS.filter((w) => w.age <= age);
export const wordThe = (w) => w.the || WORD_THE[w.id];
export const wordQ = (w) => `فين ${wordThe(w)}؟`;
export const firstQ = (w) => `إيه الحرف الأول في كلمة ${w.word}؟`;
export const wordReward = (w) => `${letterById(w.letter).the} زي ${w.word}`;

/** The thing's name with "the" (for "where is the rabbit?"). */
export const WORD_THE = {
  alef: 'الأرنب', baa: 'البطة', meem: 'الموزة', kaaf: 'الكورة', taa: 'التفاحة', seen: 'السمكة', faa: 'الفراشة', qaaf: 'القطة', thaa: 'الثعلب', jeem: 'الجمل',
  haa: 'الحصان', khaa: 'الخروف', dal: 'الدجاجة', sheen: 'الشمس', noon: 'النحلة', waaw: 'الوردة', raa: 'الرمانة', zayn: 'الزرافة', dhal: 'الذرة', sad: 'الصاروخ',
  dad: 'الضفدع', tah: 'الطيارة', zah: 'الظرف', ayn: 'العنب', ghayn: 'الغراب', laam: 'الليمونة', haa2: 'الهلال', yaa: 'اليمامة',
};
export const wordQuestion = (l) => `فين ${WORD_THE[l.id]}؟`;
export const firstQuestion = (l) => `إيه الحرف الأول في كلمة ${l.word}؟`;
export const NUM_WORDS = Array.from({ length: 21 }, (_, i) => (i ? numberWord(i) : ''));
export const numberQuestion = findQ;
export const nextQuestion = (l) => `إيه الحرف اللي بعد ${l.the}؟`;
/** Letters used by the order level: the first eight of the alphabet at five, all at six. */
export const orderPool = (age) => ALPHABET.slice(0, age <= 5 ? 8 : 28);

/** Mama and Baba's small instructions; the right answer is the thing that goes with it. */
export const HABITS = [
  { text: 'يلا نغسل إيدينا', answer: 'soap' },
  { text: 'يلا نفطر', answer: 'bowl' },
  { text: 'يلا نغسل سناننا', answer: 'toothbrush' },
  { text: 'وقت الغدا', answer: 'pot' },
  { text: 'يلا نروح الحضانة', answer: 'backpack' },
  { text: 'وقت النوم يا بطل', answer: 'bed' },
  { text: 'يلا نستحمّى', answer: 'tub' },
  { text: 'يلا نتعشى', answer: 'plate' },
  { text: 'صاحبك عايز يلعب، نشاركه إيه؟', answer: 'teddy' },
  { text: 'نقول لصاحبنا كلمة حلوة ونحبه', answer: 'heart' },
  { text: 'يلا ننشف إيدينا', answer: 'h_towel' },
  { text: 'يلا نلبس الجزمة', answer: 'h_shoes' },
  { text: 'يلا نرتب لعبنا', answer: 'h_toybox' },
  { text: 'يلا نكنس الأوضة', answer: 'h_broom' },
  { text: 'يلا نرمي الزبالة في الصندوق', answer: 'h_bin' },
  { text: 'يلا نلبس هدومنا', answer: 'h_wardrobe' },
  { text: 'يلا نشوف الساعة كام', answer: 'h_clock' },
  { text: 'يلا نسقي الزرع', answer: 'h_wateringcan' },
  { text: 'يلا نلعب بالكورة', answer: 'h_ball' },
  { text: 'يلا نقعد ونرسم على الترابيزة', answer: 'h_table' },
];
// More everyday habits, each with a picture the app already has (2026-11-17).
HABITS.push(
  { text: 'يلا نكتب بالقلم', answer: 'e_pencil' },
  { text: 'يلا نقص بالمقص', answer: 'e_scissors' },
  { text: 'يلا نرسم بالألوان', answer: 'e_crayons' },
  { text: 'يلا نقرا كتاب', answer: 'e_book' },
  { text: 'يلا نمسح بالأستيكة', answer: 'e_eraser' },
  { text: 'يلا نقيس بالمسطرة', answer: 'e_ruler' },
  { text: 'يلا نلزق الورقة', answer: 'e_glue' },
  { text: 'يلا نشرب لبن', answer: 'o_milk' },
  { text: 'يلا نشرب مية', answer: 'o_water' },
  { text: 'يلا ناكل عيش', answer: 'o_bread' },
  { text: 'يلا نشرب عصير', answer: 'o_juice' },
  { text: 'يلا ناكل شوربة', answer: 'o_soup' },
  { text: 'يلا ناكل رز', answer: 'o_rice' },
  { text: 'يلا ناكل بيضة', answer: 'o_egg' },
  { text: 'يلا نلبس الجاكت عشان الجو برد', answer: 'l_jacket' },
  { text: 'يلا نلبس الكاب عشان الشمس حامية', answer: 'l_cap' },
  { text: 'يلا نلبس المعطف عشان بتمطر', answer: 'l_raincoat' },
  { text: 'يلا نلبس الشراب', answer: 'l_socks' },
  { text: 'يلا نلبس البيجامة عشان ننام', answer: 'l_pajamas' },
  { text: 'يلا نلبس الجوانتي عشان إيدينا متبردش', answer: 'l_gloves' },
  { text: 'يلا نلف الإيشارب حوالين رقبتنا', answer: 'l_scarf' },
  { text: 'يلا نشم الوردة', answer: 'rose' },
  { text: 'يلا نبعت جواب', answer: 'h_mailbox' },
  { text: 'يلا نسمع موسيقى', answer: 'm_headphones' },
  { text: 'يلا نعزف على الجيتار', answer: 'm_guitar' },
  { text: 'يلا نستنى الإشارة قبل ما نعدي الشارع', answer: 'c_light' },
  { text: 'يلا نركب العجلة', answer: 'h_bike' },
  { text: 'يلا نرجع الكلب بيته', answer: 'h_doghouse' },
  { text: 'يلا نلعب في المرجيحة', answer: 'h_swing' },
  { text: 'يلا نغسل وشنا في الحوض', answer: 'h_sink' },
  { text: 'يلا نروح للدكتور لما نتعب', answer: 'z_doctor' },
);
// 2026-11-19: more habits (habits_more.js), asked once their sentence has a recorded clip
HABITS.push(...HABITS_MORE.filter((h) => isVoiced(h.text)));
export const HABIT_ITEMS = [...new Set(HABITS.map((h) => h.answer))];

/** The short, simple sentences said after a right answer (never about time or points). */
export const CHEERS_M = ['أحسنت!', 'شاطر أوي!', 'ممتاز!', 'جميل أوي!', 'عظيم!', 'يا سلام عليك!', 'أنت بطل!', 'كمّل كده!', 'إجابة صحيحة!'];
export const CHEERS_F = ['أحسنتي!', 'حلوة أوي!', 'ممتازة!', 'جميلة أوي!', 'عظيمة!', 'يا سلام عليكي!', 'إنتي بطلة!', 'كمّلي كده!', 'إجابة صحيحة!'];
export const cheer = (girl, i) => (girl ? CHEERS_F : CHEERS_M)[i % CHEERS_M.length];


/** The extra questions of every level (extra_bank.js), built from the tables above. */
export const TOPIC_TABLES = ['fruits', 'vehicles', ...TOPICS.map((t) => t.id)];
export const BANKS = buildBanks({ PICKS, WORD_ITEMS, firstQ, wordReward, ALPHABET, HARAKAT, FORMS, CONNECTING, harakaQ, formQ, TOPIC_TABLES });
/** Every sentence of the extra questions, for the voice list. */
export const allBankSentences = () => [...bankSentences(BANKS), ...allNewLevelSentences()];
export { COUNT_OBJECTS };

/** One game of a level: rounds of { prompt, answer, reward, show, options: [{id, kind, ...}] }. */
// written on the question bar of an exercise (no recording yet: docs/VOICE_NEEDED_1224.md)
export const MATCH_Q = 'وصّل كل صورة بحرفها';
export const ORDER_NUMBERS_Q = 'رتّب من الصغير للكبير';
export const ORDER_LETTERS_Q = 'رتّب الحروف';
export const BUILD_Q = 'ركّب الكلمة';
export const MISSING_Q = 'فين الحرف الناقص؟';
export const MEMORY_Q = 'فين الاتنين اللي زي بعض؟';
export const EAR_Q = 'اسمع واختار';
const LATIN = 'abcdefghijklmnopqrstuvwxyz';

export class LevelPlay {
  /** @param mem optional FreshMemory: new things first, and nothing the previous level just showed
   *  @param opts {exercises: true} = some rounds become match / build-the-word / put-in-order (exercises.js) */
  constructor(levelId, age, seed = Date.now(), mem = null, world = null, opts = null) {
    this.mem = mem;
    this.world = world; // the place the level is in: «أطعم الحيوان» then shows that place's own animals
    this.level = (opts && opts.level) || levelOf(levelId); // a review game brings its own level and rounds (review.js)
    this.age = age;
    this.seed = seed;
    this.round = 0;
    this.misses = 0;
    this.rounds = (opts && opts.rounds) || this._make();
    if (opts && opts.exercises) this.rounds = this._withExercises(this.rounds);
    this.ex = null; // what is already built or matched in the exercise on screen
  }

  /**
   * Some rounds in another form, so a level is not only «listen and pick». The round keeps the key of the one it replaces,
   * and the letter, word or number asked there is in it. The first two rounds stay as they are (the child settles in first).
   */
  _withExercises(rounds) {
    const r = rng(this.seed ^ 0x5eed);
    const out = [...rounds];
    const mode = this.level.mode;
    const age = this.age;
    const swap = (at, make) => {
      // the wanted place first, then any later one that can carry this exercise
      for (let d = 0; d < out.length - 2; d++) {
        const i = 2 + ((at - 2 + d) % (out.length - 2));
        if (isExercise(out[i]) || out[i].boxes || out[i].ear) continue;
        const next = make(out[i]);
        if (next) { out[i] = next; return true; }
      }
      return false;
    };
    const letterTile = (ch, id) => ({ id, kind: 'letter', ch });
    const match = (round) => {
      // two pictures of this round, each to the letter it starts with
      const withLetter = round.options.map((o) => {
        if (o.kind !== 'thing') return null;
        if (o.plaque) return { o, letter: o.id };
        const w = WORD_ITEMS.find((x) => x.id === o.id);
        return w ? { o, letter: w.letter } : null;
      }).filter(Boolean);
      const first = withLetter.find((x) => x.o.id === round.answer);
      const second = first && withLetter.find((x) => x.letter !== first.letter && x.o.thing !== first.o.thing);
      if (!second) return null;
      const pairs = [first, second].map((x) => [letterTile(letterById(x.letter).ch, `L_${x.letter}`), { id: `T_${x.letter}`, kind: 'thing', thing: x.o.thing }]);
      return matchRound(pairs, r, { prompt: MATCH_Q, key: round.key, detail: first.letter, mute: !isVoiced(MATCH_Q), show: null });
    };
    const buildArabic = (round, word, thing, detail) => {
      const chars = buildLetters(word.word);
      if (!chars) return null;
      // «ركّب الكلمة» is said before the word once it has been recorded
      const spoken = [isVoiced(BUILD_Q) ? BUILD_Q : null, [word.word, wordThe(word)].find((t) => isVoiced(t))].filter(Boolean);
      return sequenceRound(chars, (ch, i) => letterTile(ch, `B${i}`), r, {
        prompt: `ركّب كلمة ${word.word}`, key: round.key, detail, word: word.word, ghost: age <= 5,
        show: { type: 'thing', thing }, reward: wordReward(word), ...sayInstead(wordReward(word), word, 'rewardSay'), ...(spoken.length ? { say: spoken } : { mute: true }),
      });
    };
    const orderNumbers = (round) => {
      if (round.n === undefined || round.show) return null;
      const size = age >= 6 ? 4 : 3;
      const top = age <= 4 ? 10 : age === 5 ? 20 : 100;
      if (round.n > top) return null;
      const set = new Set([round.n]);
      const reach = age <= 4 ? 4 : age === 5 ? 6 : 15;
      for (let tries = 0; set.size < size && tries < 200; tries++) {
        const n = round.n + Math.floor(r() * (reach * 2 + 1)) - reach;
        if (n >= (age <= 4 ? 1 : 0) && n <= top) set.add(n);
      }
      if (set.size < size) return null;
      const values = [...set].sort((a, b) => a - b);
      return sequenceRound(values, (n) => ({ id: `n${n}`, kind: 'number', n }), r, {
        prompt: ORDER_NUMBERS_Q, key: round.key, detail: `n${round.n}`, n: round.n, mute: !isVoiced(ORDER_NUMBERS_Q), show: null, stairs: true,
      });
    };
    const orderLetters = (round) => {
      const at = ALPHABET.indexOf(round.answer);
      if (at < 0) return null;
      const size = age >= 7 ? 4 : 3;
      const from = Math.max(0, Math.min(ALPHABET.length - size, at - 1));
      const values = ALPHABET.slice(from, from + size).map((id) => letterById(id).ch);
      return sequenceRound(values, (ch, i) => letterTile(ch, `O${i}`), r, {
        prompt: ORDER_LETTERS_Q, key: round.key, detail: round.answer, mute: !isVoiced(ORDER_LETTERS_Q), show: null, stairs: true,
      });
    };
    if (mode === 'number') {
      if (age >= 4) swap(4, orderNumbers);
    } else if (mode === 'next') {
      if (age >= 5) swap(5, orderLetters);
    } else if (mode === 'word') {
      if (age >= 4) swap(2, match);
      if (age >= 5) swap(5, (round) => {
        const w = WORD_ITEMS.find((x) => x.id === round.answer);
        return w ? buildArabic(round, w, w.thing, w.letter) : null;
      });
    } else if (mode === 'en') {
      if (age >= 5) swap(5, (round) => {
        const right = round.options.find((o) => o.id === round.answer);
        const noun = bareWord(round.spell);
        const chars = right && right.kind === 'thing' && !round.py ? buildLetters(noun) : null;
        if (!chars) return null;
        return sequenceRound(chars, (ch, i) => letterTile(ch, `B${i}`), r, {
          prompt: round.spell, key: round.key, detail: round.answer, word: noun, ghost: age <= 6, ltr: true, lang: round.lang,
          show: { type: 'thing', thing: right.thing }, say: round.sayOnly, sayAll: round.sayAll, sayOnly: round.sayOnly, retry: round.retry,
          reward: round.reward, rewardSay: round.rewardSay, arWord: round.arWord,
        });
      });
    } else if (mode === 'letter') {
      // «اصطاد الحرف»
      if (age >= 4) swap(3, match);
      if (age >= 5) swap(6, (round) => {
        const w = WORD_ITEMS.find((x) => x.letter === round.answer && x.age <= age && buildLetters(x.word) && round.options.some((o) => o.id === x.letter));
        return w ? buildArabic(round, w, w.thing, round.answer) : null;
      });
    }
    this._moreExercises(out, r, swap, letterTile);
    return out;
  }

  /** The second family: the missing letter, a round heard without the written word, and a memory board of the words just asked. */
  _moreExercises(out, r, swap, letterTile) {
    const mode = this.level.mode;
    const age = this.age;
    const nOpt = fishCount(age);
    const thingOf = (round) => { const o = round.options && round.options.find((x) => x.id === round.answer); return o && o.kind === 'thing' ? o.thing : null; };
    if (age >= 5 && (mode === 'word' || mode === 'en')) {
      swap(mode === 'en' ? 3 : 6, (round) => {
        const thing = thingOf(round);
        if (!thing || round.py) return null;
        const w = mode === 'word' ? WORD_ITEMS.find((x) => x.id === round.answer) : null;
        const noun = mode === 'en' ? bareWord(round.spell) : w && w.word;
        const chars = missingLetters(noun);
        if (!chars) return null;
        // the youngest find the first letter (they know it from the sound), older children any letter
        const at = age <= 5 ? 0 : Math.floor(r() * chars.length);
        const alphabet = mode === 'en' ? LATIN : LETTERS.map((l) => l.ch);
        const spoken = w ? [w.word, wordThe(w)].find((t) => isVoiced(t)) : null;
        const ask = isVoiced(MISSING_Q) ? [{ t: MISSING_Q, lang: 'ar' }] : []; // said before the word once it is recorded
        const heard = mode === 'en'
          ? { say: [...ask, ...round.sayOnly], sayAll: round.sayAll, sayOnly: round.sayOnly, retry: round.retry, rewardSay: round.rewardSay, arWord: round.arWord, lang: round.lang, ltr: true }
          : { ...(spoken ? { say: [...ask.map((a) => a.t), spoken] } : { mute: true }), ...sayInstead(wordReward(w), w, 'rewardSay') };
        return missingRound(chars, at, nOpt, alphabet, letterTile, r, { prompt: MISSING_Q, key: round.key, detail: round.detail || round.answer, word: noun, show: { type: 'thing', thing }, reward: mode === 'en' ? round.reward : wordReward(w), ...heard });
      });
    }
    // one round without the written word: only the ear (language worlds, from age six)
    if (age >= 6 && mode === 'en') swap(4, (round) => (round.options.some((o) => o.kind === 'letter') ? null : { ...round, ear: true, say: round.sayOnly })); // only the word of the language: no Arabic first
    // near the end: a memory board of words asked a moment ago
    if (age >= 4 && (mode === 'en' || mode === 'word' || mode === 'pick')) {
      swap(6, (round) => {
        const mine = thingOf(round);
        if (!mine) return null;
        const size = 3;
        const seen = new Map(); // thing -> the round that asked it (its recorded word is heard when a card turns)
        for (const x of out) { const t = thingOf(x); if (t && !seen.has(t)) seen.set(t, x); }
        const others = scramble([...seen.keys()].filter((t) => t !== mine && !lookAlike(t, mine)), r).slice(0, size - 1);
        if (others.length < size - 1) return null;
        const heard = (t) => {
          const x = seen.get(t);
          if (mode === 'en') return { say: x.sayOnly, word: x.prompt, ltr: true };
          if (mode === 'word') { const w = WORD_ITEMS.find((i) => i.id === x.answer); const v = w && [w.word, wordThe(w)].find((q) => isVoiced(q)); return { say: v ? [v] : null, word: w && w.word }; }
          const item = PICKS[this.level.table].items.find((i) => i.id === x.answer);
          return { say: item && item.word && isVoiced(item.word) ? [item.word] : null, word: item && item.word };
        };
        return memoryRound([mine, ...others], (t, id) => ({ id, kind: 'thing', thing: t, ...heard(t) }), r, {
          prompt: MEMORY_Q, key: round.key, detail: round.detail || round.answer, show: null, lang: round.lang,
          ...(isVoiced(MEMORY_Q) ? { say: [MEMORY_Q] } : { mute: true }),
        });
      });
    }
  }

  _make() {
    const r = rng(this.seed);
    const out = [];
    const mode = this.level.mode;
    const pool = poolFor(this.age).map((l) => l.id);
    const nOpt = fishCount(this.age);
    const mem = this.mem;
    const bag = (arr, keyOf = (x) => String(x)) => { let b = []; return () => { if (!b.length) b = mem ? mem.order(arr, keyOf, r) : [...arr].sort(() => r() - 0.5); return b.shift(); }; };
    const rew = (l) => `${l.the} زي ${l.word}`;
    // how often each thing was already on screen in THIS game (as the right answer or as a wrong choice): the wrong choices are
    // taken from the least shown, so one picture (a strawberry) does not come back again and again inside one level
    const used = new Map();
    const mark = (k) => used.set(k, (used.get(k) || 0) + 1);
    const keyOf = (x) => (x !== null && typeof x === 'object' && x.id != null ? x.id : x);
    const pickLow = (arr, n) => {
      const take = [...arr].sort(() => r() - 0.5).sort((a, b) => (used.get(keyOf(a)) || 0) - (used.get(keyOf(b)) || 0)).slice(0, n);
      take.forEach((x) => mark(keyOf(x)));
      return take;
    };
    // Tiers: a question is taken from the tier the age asks for; when that tier has nothing NEW left for this child (not seen before, not yet asked in this
    // game), the next tier supplies it (harder first), so a replay never shows the same things again while anything new is left in the level.
    const drawn = new Set();
    const pickTiered = (order, t0, poolOf, keyOf, qs, not = () => false) => {
      const undrawn = (x) => !drawn.has(keyOf(x));
      const fresh = (u) => poolOf(u).some((x) => undrawn(x) && (!mem || mem.score(keyOf(x)) <= 0));
      const unasked = (u) => poolOf(u).some(undrawn);
      const i = Math.max(0, order.indexOf(t0));
      const rot = (f) => { for (let d = 0; d < order.length; d++) { const u = order[(i + d) % order.length]; if (f(u)) return u; } return null; };
      let t = (mem ? rot(fresh) : null);
      if (mem && t === null) {
        // everything in the level has been seen once: a new cycle, the OLDEST first whatever its tier
        const all = order.flatMap((u) => poolOf(u));
        const ordered = mem.order(all, keyOf, r).filter(undrawn);
        const item = ordered.find((x) => !not(x)) || ordered[0];
        if (item !== undefined) {
          drawn.add(keyOf(item));
          return { item, tier: order.find((u) => poolOf(u).includes(item)) };
        }
      }
      if (t === null) t = rot(unasked);
      if (t === null) t = t0;
      if (!qs[t] || !qs[t].some(undrawn)) qs[t] = mem ? mem.order(poolOf(t), keyOf, r) : [...poolOf(t)].sort(() => r() - 0.5);
      let k = qs[t].findIndex((x) => undrawn(x) && !not(x));
      if (k < 0) k = qs[t].findIndex(undrawn);
      if (k < 0) k = 0;
      const item = qs[t].splice(k, 1)[0];
      drawn.add(keyOf(item));
      return { item, tier: t };
    };
    // three tiers (easy, middle, hard): the age picks how many questions come from each
    const TRI = this.age <= 3 ? [7, 1, 0] : this.age === 4 ? [5, 3, 0] : this.age === 5 ? [3, 3, 2] : this.age === 6 ? [2, 2, 4] : [1, 2, 5]; // ages 7-8 (owner 2026-11-28: the app now serves 1-8) get the hardest questions most
    const tiered = (pools, keyOf) => {
      const plan = [];
      TRI.forEach((n, t) => { for (let k = 0; k < n; k++) plan.push(t); });
      for (let k = plan.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [plan[k], plan[j]] = [plan[j], plan[k]]; }
      const qs = [];
      let at = 0, last = null;
      return () => {
        const res = pickTiered([0, 1, 2], plan[at++ % plan.length], (u) => pools[u], keyOf, qs, (x) => x === last);
        last = res.item;
        return res;
      };
    };
    if (mode === 'number' || mode === 'count') {
      // every number 0-100 is possible at every age; the age only picks how many easy and how many harder ones (numbers.js)
      const plan = mode === 'count' ? countPlan(this.age, ROUNDS, r) : numberPlan(this.age, ROUNDS, r);
      const pools = mode === 'count' ? COUNT_TIERS : TIERS;
      const queues = {};
      const draw = (tier0, not) => pickTiered(Object.keys(pools), tier0, (u) => pools[u], (n) => `n:${n}`, queues, (n) => not.includes(n)).item;
      const tierOfNumber = (n) => Object.keys(pools).find((u) => pools[u].includes(n));
      const asOpts = (list) => list.map((x) => ({ id: `n${x}`, kind: 'number', n: x }));
      const shuffled = (list) => [...list].sort(() => r() - 0.5);
      const lastN = () => out.map((x) => x.n);
      const totalAt = mode === 'count' && this.age >= 4 ? 1 + Math.floor(r() * (ROUNDS - 1)) : -1;
      for (let i = 0; i < ROUNDS; i++) {
        const { kind, tier } = plan[i];
        if (kind === 'count' && i === totalAt) {
          // adding: apples and oranges together, «كام فاكهة بالكل؟» (never above ten)
          let n = draw(this.age === 4 ? 'a' : tier === 'c' ? 'b' : tier, lastN());
          if (n < 2) n = draw('b', lastN());
          const a = 1 + Math.floor(r() * (n - 1));
          mark(n);
          out.push({ prompt: TOTAL_Q, answer: `n${n}`, n, key: `n:${n}`, show: { type: 'mixed', a, b: n - a }, countAloud: n, options: asOpts(optionsFor(this.age, n, this.seed + i * 31, 20)) });
        } else if (kind === 'count') {
          const n = draw(tier, lastN());
          mark(n);
          // another fruit each time the same number comes back (apple, banana, orange, strawberry, pear)
          const fr = COUNT_FRUITS[((mem && mem.seen[`n:${n}`]) || Math.floor(r() * 5)) % COUNT_FRUITS.length];
          out.push({ prompt: fr[1] ? `كام ${fr[1]}؟` : COUNT_Q, answer: `n${n}`, n, key: `n:${n}`, show: { type: 'apples', n, thing: fr[0] }, countAloud: n, options: asOpts(optionsFor(this.age, n, this.seed + i * 31, 20)) });
        } else if (kind === 'find') {
          const n = draw(tier, lastN());
          mark(n);
          const others = pickLow(pools[tier].filter((x) => x !== n), nOpt - 1);
          const small = this.age <= 4 && n >= 1 && n <= 10; // the youngest also SEE that many apples (they are counted aloud after the answer)
          out.push({ prompt: findQ(n), answer: `n${n}`, n, key: `n:${n}`, show: small ? { type: 'apples', n } : null, countAloud: small ? n : 0, options: asOpts(shuffled([n, ...others])) });
        } else if ((kind === 'after' || kind === 'before' || kind === 'bigger' || kind === 'smaller') && mem && !['A', 'B'].some((u) => pools[u].some((n) => !(`n:${n}` in mem.seen) && !drawn.has(`n:${n}`)))) {
          // nothing new is left among 0-20: ask a plain «فين رقم ...؟» from the next tier with new numbers instead
          const n = draw('C', lastN());
          mark(n);
          const others = pickLow(pools[tierOfNumber(n)].filter((x) => x !== n), nOpt - 1);
          out.push({ prompt: findQ(n), answer: `n${n}`, n, key: `n:${n}`, show: null, countAloud: 0, options: asOpts(shuffled([n, ...others])) });
        } else if (kind === 'after' || kind === 'before') {
          // "which number comes after / before ...": the ANSWER is the fresh number (0-20), the sentence is made from it
          const bad = kind === 'after' ? [0] : [20];
          const ans = pickTiered(['A', 'B'], tier === 'A' || tier === 'B' ? tier : 'A', (u) => pools[u], (n) => `n:${n}`, queues, (n) => lastN().includes(n) || bad.includes(n)).item;
          mark(ans);
          const base = kind === 'after' ? ans - 1 : ans + 1;
          const near = range0(0, 20).filter((x) => x !== ans && x !== base);
          const others = pickLow(near, nOpt - 1);
          out.push({ prompt: kind === 'after' ? afterQ(base) : beforeQ(base), answer: `n${ans}`, n: ans, key: `n:${ans}`, show: null, countAloud: 0, options: asOpts(shuffled([ans, ...others])) });
        } else {
          // bigger / smaller: the ANSWER is the fresh number; the others are smaller (bigger) numbers of the easy tiers (and the tens for the older)
          const order = this.age >= 5 ? ['A', 'B', 'C'] : ['A', 'B'];
          const src = order.flatMap((u) => pools[u]);
          const enough = (n) => (kind === 'bigger' ? src.filter((x) => x < n).length : src.filter((x) => x > n).length) >= nOpt - 1;
          const first = pickTiered(order, order.includes(tier) ? tier : 'A', (u) => pools[u], (n) => `n:${n}`, queues, (n) => lastN().includes(n) || !enough(n));
          const ans = first.item;
          mark(ans);
          const cands = src.filter((x) => (kind === 'bigger' ? x < ans : x > ans));
          const others = pickLow(cands, nOpt - 1);
          out.push({ prompt: kind === 'bigger' ? BIGGER_Q : SMALLER_Q, answer: `n${ans}`, n: ans, key: `n:${ans}`, show: null, countAloud: 0, options: asOpts(shuffled([ans, ...others])) });
        }
      }
    } else if (mode === 'next') {
      // «إيه الحرف اللي بعد ...؟» over the whole alphabet; the first eight letters are the easy tier
      const ab = ALPHABET;
      const idx = Array.from({ length: ab.length - 1 }, (_, i) => i);
      const nextK = tiered([idx.filter((k) => k < 8), idx.filter((k) => k >= 8 && k < 16), idx.filter((k) => k >= 16)], (k) => `l:${ab[k + 1]}`);
      const prevAt = new Set();
      while (this.age >= 5 && prevAt.size < 1) prevAt.add(Math.floor(r() * ROUNDS)); // ONE round asks for the letter BEFORE (never hard: the first letters first)
      for (let i = 0; i < ROUNDS; i++) {
        const { item: k, tier } = nextK();
        if (prevAt.has(i)) {
          const given = letterById(ab[k + 1]), ans = ab[k];
          mark(ans);
          const others = pickLow(ab.slice(0, Math.max([8, 16, 28][tier], k + 2)).filter((x) => x !== ans && x !== ab[k + 1]), nOpt - 1);
          out.push({ prompt: prevQ(given), answer: ans, key: `l:${ab[k + 1]}`, from: ab[k + 1], show: { type: 'letter', ch: given.ch }, reward: rew(letterById(ans)), options: [ans, ...others].sort(() => r() - 0.5).map((x) => ({ id: x, kind: 'letter', ch: letterById(x).ch })) });
          continue;
        }
        const cur = letterById(ab[k]);
        const ans = ab[k + 1];
        mark(ans);
        const reach = [8, 16, 28][tier];
        const others = pickLow(ab.slice(0, Math.max(reach, k + 2)).filter((x) => x !== ans && x !== ab[k]), nOpt - 1);
        out.push({ prompt: nextQuestion(cur), answer: ans, key: `l:${ans}`, from: ab[k], show: { type: 'letter', ch: cur.ch }, reward: rew(letterById(ans)), options: [ans, ...others].sort(() => r() - 0.5).map((x) => ({ id: x, kind: 'letter', ch: letterById(x).ch })) });
      }
    } else if (mode === 'shape') {
      // 20 shapes at every age (age picks the start): by name, by name and colour (shapes drawn in code), by number of sides (shapes.js)
      const plan = shapePlan(this.age, ROUNDS, r);
      const queues = {};
      const code = (x) => x.render === 'code';
      const queuesCode = {};
      const draw = (tier0, not, pred) => pickTiered(Object.keys(SHAPE_TIERS), tier0, (u) => SHAPE_TIERS[u].filter(pred), (x) => `s:${x.id}`, pred === code ? queuesCode : queues, (x) => not.includes(x.id)).item; // a queue of colourable shapes only must not be reused for a plain question
      const shuffledColors = () => [...SHAPE_COLORS].sort(() => r() - 0.5);
      /** One option for a shape: a coloured 3D shape (drawn in code) or the owner's own picture. */
      const optionOf = (sh, color) => (code(sh) ? { id: sh.id, kind: 'shape', shape: sh.id, color } : { id: sh.id, kind: 'thing', thing: sh.art });
      const nameOptions = (right, exclude = null) => {
        const others = pickLow(SHAPES_ALL.filter((x) => x.id !== right.id && (!exclude || exclude(x))), nOpt - 1);
        const cols = shuffledColors();
        return [right, ...others].map((x, k) => optionOf(x, cols[k].id)).sort(() => r() - 0.5);
      };
      for (let i = 0; i < ROUNDS; i++) {
        let { kind, tier } = plan[i];
        const lastIds = out.map((x) => x.shapeId);
        const newShape = (x) => !drawn.has(`s:${x.id}`) && mem.score(`s:${x.id}`) <= 0;
        // a colour or sides question needs a (colourable / counted) shape the child has not met yet; otherwise this round is a plain «فين ...؟»
        if (mem && (kind === 'colour' || kind === 'size') && !SHAPES_ALL.some((x) => code(x) && newShape(x))) kind = 'name';
        if (mem && kind === 'sides' && !SIDES_ASKED.some((n) => newShape(shapeWithSides(n)))) kind = 'name';
        if (kind === 'sides') {
          const cands = SIDES_ASKED.filter((n) => !lastIds.includes(shapeWithSides(n).id));
          const n = (mem ? mem.order(cands, (x) => `s:${shapeWithSides(x).id}`, r) : [...cands].sort(() => r() - 0.5))[0];
          const sh = shapeWithSides(n);
          mark(sh.id);
          out.push({ prompt: sidesQ(n), answer: sh.id, shapeId: sh.id, key: `s:${sh.id}`, reward: shapeSay(sh), options: nameOptions(sh, (x) => x.sides !== n) });
        } else if (kind === 'size') {
          // the same shape, same colour, in three or four sizes: which is the biggest / the smallest?
          const sh = draw(tier, lastIds, code);
          const col = shuffledColors()[0];
          mark(sh.id);
          const sizes = nOpt >= 4 ? [1, 0.78, 0.56, 0.36] : [1, 0.7, 0.42];
          const big = r() < 0.5;
          const ans = big ? 0 : sizes.length - 1;
          out.push({ prompt: big ? BIG_Q : SMALL_Q, answer: `sz${ans}`, shapeId: sh.id, key: `s:${sh.id}`, reward: shapeSay(sh, col),
            options: sizes.map((z, k) => ({ id: `sz${k}`, kind: 'shape', shape: sh.id, color: col.id, scale: z })).sort(() => r() - 0.5) });
        } else if (kind === 'colour') {
          const sh = draw(tier, lastIds, code);
          const col = shuffledColors()[0];
          mark(sh.id);
          const pickColor = (not) => shuffledColors().find((c) => !not.includes(c.id)).id;
          const tiles = [{ shape: sh, color: col.id }];
          const has = (a, b) => tiles.some((t) => t.shape.id === a && t.color === b);
          const sameShape = pickColor([col.id]);
          tiles.push({ shape: sh, color: sameShape });
          const sameColour = pickLow(SHAPES_ALL.filter((x) => code(x) && x.id !== sh.id), 1)[0];
          tiles.push({ shape: sameColour, color: col.id });
          while (tiles.length < nOpt) {
            const x = pickLow(SHAPES_ALL.filter((y) => code(y) && y.id !== sh.id && y.id !== sameColour.id), 1)[0];
            const c = pickColor([col.id, sameShape]);
            if (!has(x.id, c)) tiles.push({ shape: x, color: c });
          }
          out.push({ prompt: findShapeQ(sh, col), answer: `${sh.id}-${col.id}`, shapeId: sh.id, key: `s:${sh.id}`, reward: shapeSay(sh, col),
            options: tiles.sort(() => r() - 0.5).map((t) => ({ id: `${t.shape.id}-${t.color}`, kind: 'shape', shape: t.shape.id, color: t.color })) });
        } else {
          const sh = draw(tier, lastIds, () => true);
          mark(sh.id);
          out.push({ prompt: findShapeQ(sh), answer: sh.id, shapeId: sh.id, key: `s:${sh.id}`, reward: shapeSay(sh), options: nameOptions(sh) });
        }
      }
    } else if (mode === 'animal') {
      // every animal at every age: new ones first, the easy ones (age field) before the harder ones for the younger children
      let ids = animalBank(this.world).map((x) => x.id);
      const animalKey = (id) => `t:${animalById(id).thing}`;
      if (mem && ids.filter((id) => mem.score(animalKey(id)) <= 0).length < ROUNDS) {
        // the world's own animals are nearly all known: animals of other places that are still new join in (before any known one repeats)
        ids = [...ids, ...ANIMALS.map((x) => x.id).filter((id) => !ids.includes(id) && mem.score(animalKey(id)) <= 0)];
      }
      // a new cycle (everything seen once): the oldest animals of ALL places, whatever the world
      if (mem && ids.filter((id) => mem.score(animalKey(id)) <= 0).length === 0) ids = ANIMALS.map((x) => x.id);
      const easyFor = (id) => animalById(id).age <= Math.max(4, this.age);
      const rank = (id) => ((!mem || mem.score(animalKey(id)) <= 0) ? (easyFor(id) ? 0 : 1) : 2);
      const ordered = () => (mem ? mem.order(ids, animalKey, r) : [...ids].sort(() => r() - 0.5)).map((id, i) => [rank(id), i, id]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map((x) => x[2]);
      // new animals first, and a food is the right answer only once per game (many animals eat grass or seeds)
      let queue = ordered();
      const rightFoods = new Set();
      const chosen = new Set(); // animals already asked in THIS game
      // most rounds ask what the animal eats; one asks «مين بيقول ...؟» (from age 3) and one «... بيعيش فين؟» (from age 4)
      const kinds = Array(ROUNDS).fill('food');
      const slots = [1, 2, 3, 4, 5, 6, 7].sort(() => r() - 0.5);
      if (this.age >= 3) kinds[slots[0]] = 'sound';
      if (this.age >= 4) kinds[slots[1]] = 'home';
      for (let i = 0; i < ROUNDS; i++) {
        let kind = kinds[i];
        const notLast = (id) => !(i && out[i - 1].animal === id);
        const isNew = (id) => !mem || mem.score(animalKey(id)) <= 0;
        const ok = (id) => (kind === 'sound' ? hasSound(id) : kind === 'home' ? !!homeOf(id) : true);
        // new animals first (even when their food was already asked), then a food that was not asked yet, then anything
        const pick = () => {
          let k = queue.findIndex((id) => notLast(id) && ok(id) && isNew(id) && !rightFoods.has(animalById(id).food));
          if (k < 0) k = queue.findIndex((id) => notLast(id) && ok(id) && isNew(id));
          if (k < 0) k = queue.findIndex((id) => notLast(id) && ok(id) && !rightFoods.has(animalById(id).food));
          if (k < 0) k = queue.findIndex((id) => notLast(id) && ok(id)); // an animal whose food was already asked, but not asked itself yet
          return k;
        };
        let k = pick();
        // a «who says» / «where does it live» round needs an animal that can; when no NEW animal can, this round feeds a new animal instead of repeating a known one
        if (kind !== 'food' && k >= 0 && !isNew(queue[k]) && queue.some((id) => notLast(id) && isNew(id))) { kind = 'food'; k = pick(); }
        if (k < 0) { queue = ordered().filter((x) => !chosen.has(x)); if (!queue.length) queue = ordered(); rightFoods.clear(); k = pick(); }
        if (k < 0) { kind = 'food'; k = Math.max(0, queue.findIndex(notLast)); } // nobody left who can say or live: a plain feeding round
        const id = queue.splice(k, 1)[0];
        chosen.add(id);
        rightFoods.add(animalById(id).food);
        const a = animalById(id);
        if (kind === 'sound') {
          // listen: the narrator says the sound, the child picks the animal (animals with another sound as wrong choices)
          const snd = SOUNDS[id];
          const others = pickLow(ANIMALS.filter((x) => x.id !== id && SOUNDS[x.id] && SOUNDS[x.id].id !== snd.id).map((x) => x.id), nOpt - 1);
          out.push({ prompt: soundQ(snd), answer: id, animal: id, key: `t:${a.thing}`, show: null, reward: soundSay(a), options: [id, ...others].sort(() => r() - 0.5).map((x) => ({ id: x, kind: 'thing', thing: animalById(x).thing })) });
        } else if (kind === 'home') {
          const home = homeOf(id);
          const others = pickLow(Object.keys(PLACES).filter((x) => x !== home), nOpt - 1);
          out.push({ prompt: homeQ(a), answer: home, animal: id, key: `t:${a.thing}`, show: { type: 'thing', thing: a.thing }, reward: homeSay(a), options: [home, ...others].sort(() => r() - 0.5).map((x) => ({ id: x, kind: 'thing', thing: PLACES[x].thing })) });
        } else {
          const plates = platesOf(this.age, id, this.seed + i * 41, this.world, used);
          out.push({ prompt: animalQuestion(a), answer: a.food, animal: id, key: `t:${a.thing}`, show: { type: 'thing', thing: a.thing }, reward: animalReward(a), options: plates.map((f) => ({ id: f, kind: 'thing', thing: FOODS[f].thing })) });
        }
      }
    } else if (mode === 'color') {
      // 25 colours at every age (age picks the start); some rounds ask for a THING of the colour (pictures), never two shades of one family together
      const plan = colorPlan(this.age, ROUNDS, r);
      const queues = {};
      const draw = (tier0, not) => pickTiered(Object.keys(COLOR_TIERS), tier0, (u) => COLOR_TIERS[u], (c) => `c:${c.id}`, queues, (c) => not.includes(c.id)).item;
      const usedColor = new Map();
      const mixAt = this.age >= 5 ? Math.floor(r() * ROUNDS) : -1;
      const mixesUsed = new Set();
      for (let i = 0; i < ROUNDS; i++) {
        let { kind, tier } = plan[i];
        if (i === mixAt && kind === 'color' && MIXES.some((m) => !mixesUsed.has(m[2]) && !drawn.has(`c:${m[2]}`) && (!mem || mem.score(`c:${m[2]}`) <= 0))) kind = 'mix'; // only a mix whose colour is new to the child
        const lastIds = out.map((x) => x.colorId);
        const thingFresh = mem && Object.keys(COLOR_THINGS).some((id) => !lastIds.includes(id) && mem.score(`c:${id}`) <= 0 && !drawn.has(`c:${id}`));
        // a picture question needs a colour (of the ten that have pictures) the child has not met yet; otherwise this round asks a coloured ball instead
        if (kind === 'mix') {
          // mixing: the answer is the colour that comes out; the new colour is preferred
          const free = MIXES.filter((m) => !mixesUsed.has(m[2]) && !drawn.has(`c:${m[2]}`));
          const m = free.find((x) => !mem || mem.score(`c:${x[2]}`) <= 0) || free[0] || MIXES[0];
          mixesUsed.add(m[2]);
          const [ca, cb, cc] = [colorOf(m[0]), colorOf(m[1]), colorOf(m[2])];
          mark(`c:${cc.id}`);
          drawn.add(`c:${cc.id}`);
          const opts = colorChoices(cc, COLORS, nOpt, r, usedColor);
          out.push({ prompt: mixQ(ca, cb), answer: cc.id, colorId: cc.id, key: `c:${cc.id}`, reward: mixSay(ca, cb, cc), options: opts.sort(() => r() - 0.5).map((x) => ({ id: x.id, kind: 'color', hex: x.hex, metal: x.metal || 0 })) });
        } else if (kind === 'thing' && (!mem || thingFresh)) {
          // a colour that has pictures: the right picture among pictures of other colours
          const cs = Object.keys(COLOR_THINGS).filter((id) => !lastIds.includes(id));
          const pickable = (mem ? mem.order(cs, (id) => `c:${id}`, r) : [...cs].sort(() => r() - 0.5));
          const cid = ((mem ? pickable.find((id) => mem.score(`c:${id}`) <= 0 && !drawn.has(`c:${id}`)) : null) || pickable.find((id) => colorOf(id).tier === tier && !drawn.has(`c:${id}`)) || pickable.find((id) => !drawn.has(`c:${id}`)) || pickable[0]);
          drawn.add(`c:${cid}`);
          const c = colorOf(cid);
          const right = COLOR_THINGS[cid][Math.floor(r() * COLOR_THINGS[cid].length)];
          const otherColors = pickLow(Object.keys(COLOR_THINGS).filter((id) => id !== cid && colorOf(id).family !== c.family), nOpt - 1);
          const others = otherColors.map((id) => COLOR_THINGS[id][Math.floor(r() * COLOR_THINGS[id].length)]);
          mark(`c:${cid}`);
          out.push({ prompt: findThingQ(c), answer: right, colorId: cid, key: `c:${cid}`, options: [right, ...others].sort(() => r() - 0.5).map((t) => ({ id: t, kind: 'thing', thing: t })) });
        } else {
          const c = draw(tier, lastIds);
          mark(`c:${c.id}`);
          const opts = colorChoices(c, COLORS, nOpt, r, usedColor);
          opts.forEach((x) => usedColor.set(x.id, (usedColor.get(x.id) || 0) + 1));
          out.push({ prompt: findColorQ(c), answer: c.id, colorId: c.id, key: `c:${c.id}`, options: opts.sort(() => r() - 0.5).map((x) => ({ id: x.id, kind: 'color', hex: x.hex, metal: x.metal || 0 })) });
        }
      }
    } else if (mode === 'pick') {
      const tab = PICKS[this.level.table];
      const keyOfItem = (it) => (FACTS[this.level.table] ? `tp:${this.level.table}:${it.id}` : it.thing ? `t:${it.thing}` : `c:${it.id}`); // a topic level remembers its own pictures
      // the harder new words wait for the older children (an item without an age is for everyone); they still come before a repeat
      const far = (x) => !!x.age && x.age > Math.max(4, this.age + 1);
      const near = tab.items.filter((x) => !far(x));
      const pool0 = near.length >= ROUNDS * 2 ? near : tab.items;
      const byId = new Map(tab.items.map((x) => [x.id, x]));
      const rank = (id) => (!mem || mem.score(keyOfItem(byId.get(id))) <= 0 ? (far(byId.get(id)) ? 1 : 0) : 2);
      let queued = [];
      const next = () => {
        if (!queued.length) {
          const ids = tab.items.map((x) => x.id);
          const order = mem ? mem.order(ids, (id) => keyOfItem(byId.get(id)), r) : ids.sort(() => r() - 0.5);
          queued = order.map((id, i) => [rank(id), i, id]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map((x) => x[2]);
        }
        return queued.shift();
      };
      const apart = (right) => (x) => x.id !== right.id && !lookAlike(x.thing, right.thing);
      const saying = (q, it) => (it.word && !isVoiced(q) ? { say: [it.word] } : {});
      // one round asks for a GROUP: «فين الفاكهة؟» / «فين الخضار؟» (from age 4) or «فين اللي بيطير؟» (from age 3)
      const tbl = this.level.table;
      let grpSlot = (tbl === 'fruits' && this.age >= 4) || (tbl === 'vehicles' && this.age >= 3) ? 1 + Math.floor(r() * (ROUNDS - 1)) : -1;
      const usedIds = new Set();
      const isNew = (it) => !mem || mem.score(keyOfItem(it)) <= 0;
      // topic levels: three rounds ask a FACT (what a thing is for), each fact is its own «thing to learn» (key u:<question>)
      const useSlots = new Set();
      if (FACTS[tbl]) {
        // the more pictures the child already met, the more rounds ask a fresh fact instead (the facts are many)
        const freshFinds = tab.items.filter(isNew).length;
        const nUse = Math.max(this.age <= 2 ? 2 : 3, Math.min(this.age <= 2 ? 4 : 6, ROUNDS - Math.min(5, freshFinds)));
        while (useSlots.size < nUse) useSlots.add(1 + Math.floor(r() * (ROUNDS - 1)));
      }
      // the facts of this game are chosen first (new ones, each about a different picture), so the plain rounds never use their pictures
      const planned = [];
      const reserved = new Set();
      if (FACTS[tbl]) {
        const pool = (mem ? mem.order(FACTS[tbl], (f) => `u:${f[0]}`, r) : [...FACTS[tbl]].sort(() => r() - 0.5));
        for (const f of pool) { if (planned.length >= useSlots.size) break; if (!reserved.has(f[1]) && (!mem || mem.score(`u:${f[0]}`) <= 0 || planned.length < 1 && false)) { planned.push(f); reserved.add(f[1]); } }
        for (const f of pool) { if (planned.length >= useSlots.size) break; if (!reserved.has(f[1]) && !planned.includes(f)) { planned.push(f); reserved.add(f[1]); } } // nothing new left: the oldest
      }
      for (let i = 0; i < ROUNDS; i++) {
        if (useSlots.has(i) && planned.length) {
          const facts = [planned.shift()];
          if (facts.length) {
            const [uq, uth] = facts[Math.floor(r() * facts.length)];
            const ans = tab.items.find((x) => x.thing === uth);
            drawn.add(`u:${uq}`);
            usedIds.add(ans.id);
            mark(ans.id);
            const others = pickLow(pool0.filter((x) => x.thing !== uth && !lookAlike(x.thing, uth)), nOpt - 1);
            out.push({ prompt: uq, answer: ans.id, key: `u:${uq}`, options: [ans, ...others].sort(() => r() - 0.5).map((x) => ({ id: x.id, kind: 'thing', thing: x.thing })) });
            continue;
          }
        }
        if (i === grpSlot) {
          let q = null, inGroup = [], outside = [];
          if (tbl === 'fruits') {
            let veg = r() < 0.5;
            const freshIn = (v) => tab.items.some((x) => isVegetable(x) === v && !usedIds.has(x.id) && isNew(x));
            if (!freshIn(veg)) veg = !veg;
            q = veg ? VEG_Q : FRUIT_Q;
            inGroup = tab.items.filter((x) => isVegetable(x) === veg);
            outside = tab.items.filter((x) => isVegetable(x) !== veg);
          } else if (false) {
            // «بنستخدمه في إيه؟»: a use question whose right picture the child has not met yet
            const uses = FACTS[tbl].filter(([, th]) => { const it = tab.items.find((x) => x.thing === th); return it && !usedIds.has(it.id) && isNew(it); });
            const [uq, uth] = uses.length ? uses[Math.floor(r() * uses.length)] : [null, null];
            q = uq;
            inGroup = uq ? tab.items.filter((x) => x.thing === uth) : [];
            outside = tab.items.filter((x) => x.thing !== uth);
          } else {
            // a group that still has a picture not asked in this game
            const open = Object.keys(VEHICLE_GROUPS).filter((k) => tab.items.some((x) => VEHICLE_GROUPS[k].ids.includes(x.id) && !usedIds.has(x.id) && isNew(x)));
            const key = open[Math.floor(r() * open.length)] || 'road';
            q = VEHICLE_GROUPS[key].q;
            inGroup = tab.items.filter((x) => VEHICLE_GROUPS[key].ids.includes(x.id));
            outside = tab.items.filter((x) => !VEHICLE_GROUPS[key].ids.includes(x.id));
          }
          const cands = inGroup.filter((x) => !usedIds.has(x.id));
          const ans = cands.find((x) => isNew(x) && !far(x)) || cands.find(isNew); // only a picture the child has not met yet
          if (!ans) { grpSlot = -1; i--; continue; } // nothing left in that group: this round is a plain one
          usedIds.add(ans.id);
          mark(ans.id);
          const others = pickLow(outside.filter((x) => apart(ans)(x) && (!x.age || pool0.includes(x))), nOpt - 1);
          out.push({ prompt: q, answer: ans.id, key: keyOfItem(ans), options: [ans, ...others].sort(() => r() - 0.5).map((x) => ({ id: x.id, kind: 'thing', thing: x.thing })) });
          continue;
        }
        let id = next();
        for (let tries = 0; tries < 60 && (usedIds.has(id) || reserved.has(tab.items.find((x) => x.id === id).thing) || (i && out[i - 1].answer === id)); tries++) id = next();
        usedIds.add(id);
        const it = tab.items.find((x) => x.id === id);
        mark(id);
        const others = pickLow(pool0.filter(apart(it)), nOpt - 1);
        out.push({ prompt: tab.prompt(it), ...saying(tab.prompt(it), it), answer: id, key: keyOfItem(it), options: [it, ...others].sort(() => r() - 0.5).map((x) => (x.hex != null ? { id: x.id, kind: 'color', hex: x.hex } : { id: x.id, kind: 'thing', thing: x.thing })) });
      }
    } else if (mode === 'time') {
      const qs = timeQuestions().filter((q) => isVoiced(q.prompt)); // a question is asked only once its sentence is recorded
      const byKey = new Map(qs.map((q) => [q.key, q]));
      // the easy ones (seasons, first day, counting days) first for the youngest; the before/after questions from age four
      const tierQ = (q) => q.tier;
      const nextT = tiered([0, 1, 2].map((t) => qs.filter((q) => tierQ(q) === t).map((q) => q.key)), (k) => k);
      for (let i = 0; i < ROUNDS; i++) {
        const { item: k } = nextT();
        const q = byKey.get(k);
        mark(k);
        const others = pickLow(q.pool.filter((x) => x.id !== q.right.id), nOpt - 1);
        out.push({ prompt: q.prompt, answer: q.right.id, key: k, options: [q.right, ...others].sort(() => r() - 0.5) });
      }
    } else if (mode === 'items') {
      // the five levels of new_levels.js: every round is one item (a question with its own pictures or spoken choices); an item is asked only once ALL of its sentences are recorded
      let items = NEW_ITEMS[this.level.id] || [];
      const voiced = items.filter((x) => x.say.every(isVoiced));
      if (voiced.length >= ROUNDS * 2) items = voiced; // (before any clip exists the device voice reads them rather than crashing)
      const byKey = new Map(items.map((x) => [x.key, x]));
      const nextI = tiered([0, 1, 2].map((t) => items.filter((x) => x.tier === t).map((x) => x.key)), (k) => k);
      const ctx = { r, nOpt, age: this.age, seed: this.seed, pickLow };
      for (let i = 0; i < ROUNDS; i++) {
        const { item: k } = nextI();
        const x = byKey.get(k);
        mark(k);
        out.push({ ...x.make(ctx), key: k });
      }
    } else if (mode === 'habit') {
      const nextH = bag(HABITS, (h) => `hb:${h.text}`); // one thing to learn per sentence (a picture can be the answer of several sentences)
      const chosen = [];
      for (let tries = 0; chosen.length < ROUNDS && tries < 200; tries++) { const h = nextH(); if (!chosen.some((c) => c.answer === h.answer)) chosen.push(h); }
      for (const h of chosen) {
        mark(h.answer);
        // a wrong choice is never of the same family as the right one (another food for a food...) nor one the sentence also fits
        const fam = familyOf(h.answer);
        const others = pickLow(HABIT_ITEMS.filter((x) => x !== h.answer && !(h.not || []).includes(x) && !(fam && familyOf(x) === fam)), nOpt - 1);
        out.push({ prompt: h.text, answer: h.answer, key: `hb:${h.text}`, show: null, options: [h.answer, ...others].sort(() => r() - 0.5).map((x) => ({ id: x, kind: 'thing', thing: x })) });
      }
    } else if (mode === 'word' || mode === 'first') {
      // every picture-word at every age; the easy ones (age 3) come first for the youngest, the hardest (age 6) for the oldest
      const items = WORD_ITEMS;
      const tierW = (w) => (w.age <= 3 ? 0 : w.age <= 5 ? 1 : 2);
      const thingOf = new Map(items.map((x) => [x.id, x.thing]));
      const nextW = tiered([0, 1, 2].map((t) => items.filter((x) => tierW(x) === t).map((x) => x.id)), (id) => `t:${thingOf.get(id)}`);
      for (let i = 0; i < ROUNDS; i++) {
        const { item: id } = nextW();
        const w = items.find((x) => x.id === id);
        const t = tierW(w);
        const near = items.filter((x) => tierW(x) <= t); // wrong choices are never harder than the right one
        mark(mode === 'word' ? id : w.letter);
        if (mode === 'word') {
          const others = pickLow(near.filter((x) => x.id !== id && x.thing !== w.thing && !lookAlike(x.thing, w.thing)), nOpt - 1);
          out.push({ prompt: wordQ(w), ...sayInstead(wordQ(w), w), answer: id, key: `t:${w.thing}`, reward: wordReward(w), ...sayInstead(wordReward(w), w, 'rewardSay'), options: [w, ...others].sort(() => r() - 0.5).map((x) => ({ id: x.id, kind: 'thing', thing: x.thing })) });
        } else {
          const letters = [...new Set(near.map((x) => x.letter))].filter((x) => x !== w.letter);
          const others = pickLow(letters, nOpt - 1);
          out.push({ prompt: firstQ(w), ...sayInstead(firstQ(w), w), answer: w.letter, key: `t:${w.thing}`, reward: wordReward(w), ...sayInstead(wordReward(w), w, 'rewardSay'), show: { type: 'thing', thing: w.thing }, options: [w.letter, ...others].sort(() => r() - 0.5).map((x) => ({ id: x, kind: 'letter', ch: letterById(x).ch })) });
        }
      }
    } else if (mode === 'en') {
      // English with Rehlaty: hear the English word, tap what it means (src/english/levels.js)
      out.push(...englishRounds(this.level, this.age, r, mem, nOpt, ROUNDS));
    } else {
      // «اصطاد الحرف»: all 28 letters at every age (easy ones first); one or two rounds ask a letter WITH a vowel mark (فتحة، ضمة، كسرة)
      const ids = LETTERS.map((l) => l.id);
      const tiers = [ids.slice(0, 8), ids.slice(8, 16), ids.slice(16)];
      const nextL = tiered(tiers, (id) => `t:${letterById(id).thing}`);
      const harakaAt = new Set();
      const nH = this.age < 5 ? 0 : 1; // one round with a vowel mark, from age five
      while (harakaAt.size < nH) harakaAt.add(2 + Math.floor(r() * (ROUNDS - 2)));
      const formAt = new Set();
      while (this.age >= 5 && formAt.size < 1) { const k = 2 + Math.floor(r() * (ROUNDS - 2)); if (!harakaAt.has(k)) formAt.add(k); }
      for (let i = 0; i < ROUNDS; i++) {
        let { item: t, tier } = nextL();
        if (formAt.has(i)) for (let tries = 0; tries < 40 && !CONNECTING.has(t); tries++) ({ item: t, tier } = nextL()); // a form question needs a letter that joins on both sides
        const l = letterById(t);
        mark(t);
        const reachIds = tiers.slice(0, tier + 1).flat();
        if (formAt.has(i) && CONNECTING.has(t)) {
          const right = FORMS[Math.floor(r() * 3)];
          const opts = FORMS.map((f) => ({ id: f.id, kind: 'letter', ch: f.make(l.ch) }));
          if (nOpt >= 4) opts.push({ id: 'fa', kind: 'letter', ch: l.ch }); // the letter alone is a wrong choice for the oldest
          out.push({ prompt: formQ(l, right), answer: right.id, key: `t:${l.thing}`, options: opts.sort(() => r() - 0.5) });
          continue;
        }
        if (harakaAt.has(i)) {
          const marks = nOpt >= 4 ? HARAKAT : HARAKAT.slice(0, 3);
          const right = marks[Math.floor(r() * 3)];
          out.push({ prompt: harakaQ(l, right), answer: `h${right.id}`, key: `t:${l.thing}`, options: marks.map((m) => ({ id: `h${m.id}`, kind: 'letter', ch: l.ch + m.mark })).sort(() => r() - 0.5) });
          continue;
        }
        const others = pickLow(reachIds.filter((x) => x !== t), nOpt - 1);
        const opts = [t, ...others].sort(() => r() - 0.5);
        out.push({ prompt: question(l), answer: t, key: `t:${l.thing}`, reward: rew(l), options: opts.map((x) => ({ id: x, kind: 'thing', thing: letterById(x).thing, plaque: letterById(x).ch })) });
      }
    }
    return this._withExtras(out, { r, nOpt, pickLow, drawn });
  }

  /** Extra questions of the level (extra_bank.js): a round whose thing the child has already met is replaced by a question about something NEW, as long as one is left.
   *  The easy ones come first for the youngest (tier 0), the harder ones for the older, but nothing is closed. Only questions whose sentences are all recorded are asked. */
  _withExtras(out, c) {
    const mem = this.mem;
    const bank = mem && BANKS[this.level.id];
    if (!bank || !bank.length) return out;
    const keyOfRound = (x) => x.key || x.answer;
    const stale = out.map((x, i) => i).filter((i) => mem.score(keyOfRound(out[i])) > 0);
    if (!stale.length) return out;
    const maxTier = this.age <= 3 ? 0 : this.age === 4 ? 1 : 2;
    const taken = new Set(out.map(keyOfRound));
    const aboutTaken = new Set();
    const okItem = (x) => !taken.has(x.key) && !(x.about && (taken.has(x.about) || aboutTaken.has(x.about))) && x.say.every(isVoiced);
    let pool = bank.filter(okItem);
    // new things first; among them the tiers the age asks for first; a random order inside that
    const fresh = mem.order(pool.filter((x) => mem.score(x.key) <= 0), (x) => x.key, c.r);
    const ranked = [...fresh.filter((x) => x.tier <= maxTier), ...fresh.filter((x) => x.tier > maxTier)];
    const ctx = { r: c.r, nOpt: c.nOpt, age: this.age, seed: this.seed, pickLow: c.pickLow };
    let at = 0;
    const res = [...out];
    for (const i of stale) {
      let x = null;
      while (at < ranked.length) { const cand = ranked[at++]; if (okItem(cand)) { x = cand; break; } }
      if (!x) break; // nothing new is left: the base rules' oldest-first cycle stays
      const round = x.make(ctx);
      taken.add(x.key);
      if (x.about) aboutTaken.add(x.about);
      res[i] = { ...round, key: x.key };
    }
    return res;
  }

  get finished() { return this.round >= this.rounds.length; }
  get cur() { return this.finished ? null : this.rounds[this.round]; }
  get hint() {
    if (this.misses < (this.age <= 3 ? 1 : 2)) return null;
    return isExercise(this.cur) ? exerciseHint(this.cur, this.ex || startState()) : this.cur.answer;
  } // the youngest (1-3) are helped after ONE wrong tap: the right card glows
  tap(id) {
    if (this.finished) return null;
    if (isExercise(this.cur)) {
      if (!this.ex) this.ex = startState();
      const res = exerciseTap(this.cur, this.ex, id);
      if (!res) return null;
      if (res.type === 'wrong') { this.misses++; return { ok: false, firstMiss: this.misses === 1 }; }
      if (res.type !== 'done') return { ok: true, partial: true, type: res.type, take: res.take, done: this.ex.done, sel: this.ex.sel, round: this.cur };
      const done = { ok: true, first: this.misses === 0, round: this.cur, take: res.take };
      this.ex = null;
      this.round++;
      this.misses = 0;
      done.finished = this.finished;
      return done;
    }
    if (this.cur.any) { // every picture is right: the answer becomes the one touched
      const words = this.cur.words;
      if (!words[id]) return null;
      this.rounds[this.round] = { ...this.cur, answer: id, reward: words[id] };
    }
    if (id !== this.cur.answer) { this.misses++; return { ok: false, firstMiss: this.misses === 1 }; }
    const ev = { ok: true, first: this.misses === 0, round: this.cur };
    this.round++;
    this.misses = 0;
    ev.finished = this.finished;
    return ev;
  }
}

// referenced so that tools can list every food word
export { LETTERS, ANIMALS, FOODS };
