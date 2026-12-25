// Writes the «examples» (up to 4 per word) of every word the child learns, in Arabic / English / German / French:
//   assets/games/learn_voice/examples.js           (loaded by the game as a script: the «Example» button above the word shows them as 1 2 3 4, each with a speaker; Arabic + the language)
//   docs/EXAMPLES_ALL_ITEMS.csv                    (for review: key, section, example number, the four sentences)
//   docs/EXAMPLES_VOICE_REQUEST.csv                (the clips to generate that do not exist yet: language, example number, text, file name)
//   docs/EXAMPLES_IMAGE_PROMPTS.md                 (one scene picture per word, for example 1: 12 per sheet; file names ex_<word>.webp)
// The sentences are made from safe patterns per kind of word (look at / I can see / where is / find / show me / I like / I want), so they are
// grammatical in every language; hand-written sets (seasons, parts of the day) replace the patterns. A native speaker should read the German
// and French ones. Run: node tools/make_examples.mjs   (nothing is generated, only listed)
import fs from 'node:fs';
import { clipId } from '../game_src/learn_games/src/kit/voice.js';
import { learnSections } from '../game_src/learn_games/src/learn/sections.js';

const rd = (f) => JSON.parse(fs.readFileSync(new URL(`../game_src/learn_games/src/${f}/words.json`, import.meta.url), 'utf8'));
const EN = rd('english'), DE = rd('german'), FR = rd('french'), IT = rd('italian');
const engOf = (e) => (e.eng !== undefined ? e.eng : e.en).toLowerCase();
const byKey = (rows) => new Map(rows.map((e) => [engOf(e), e]));
// the German/French core words added later live in extra_words.js (cat x:*): they need examples too (the «new:» sections have none by design)
const XW = (() => { const w = {}; new Function('window', fs.readFileSync(new URL('../assets/games/learn_voice/extra_words.js', import.meta.url), 'utf8'))(w); return w.__learnExtraWords || {}; })();
// the «new:» sections whose words are plain nouns (the safe patterns «look at the ...» work); verbs, opposites, questions, polite phrases,
// countries and landmarks stay without examples on purpose (a pattern would give a wrong sentence)
const NOUN_NEW = new Set('l_birds l_wild l_farm l_sea l_insects l_reptiles l_fruit l_veg l_food l_vehicles l_nature l_space l_sports l_toys l_kitchen l_tools l_face l_school n_helpers n_fun n_materials n_playground n_money n_treats'.split(' '));
const NOT_NOUNS = new Set(['swimming', 'bicycle race']); // «the swimming» is not a thing you look at
const isNounNew = (e) => e.cat.startsWith('new:') && NOUN_NEW.has(e.cat.slice(4)) && !NOT_NOUNS.has((e.eng !== undefined ? e.eng : e.en).toLowerCase());
const withExtra = (rows, lang) => { const have = new Set(rows.map((e) => engOf(e).toLowerCase())); return [...rows, ...((XW[lang] || []).filter((e) => (/^x:/.test(e.cat) || isNounNew(e)) && !have.has(engOf(e).toLowerCase())))]; }; // an existing word (the colour «mint») is never replaced by a new one with the same English name
const M = { en: byKey(withExtra(EN, 'en')), de: byKey(withExtra(DE, 'de')), fr: byKey(withExtra(FR, 'fr')), it: byKey(withExtra(IT, 'it')) };
const IT_ART = /^(il|lo|la|i|gli|le|l') ?/;
const itPlural = (w) => /^(i|gli|le) /.test(w);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const DE_ART = /^(der|die|das) /;
const FR_ART = /^(le|la|les|l') ?/;
// accusative of a masculine German noun: «der» -> «den»; the weak nouns (n-declension) also take -n/-en (den Hasen, den Löwen, den Polizisten);
// «der rote Ball» -> «den roten Ball» (colour words such as lila / rosa / orange do not change)
const WEAK_DE = /(Hase|Affe|Bär|Löwe|Elefant|Falke|Junge|Drache|Welpe|Schimpanse|Lemur|Polizist|Nachbar|Bauer|Astronaut|Pilot|Spatz|Satellit|Komet|Planet|Außerirdische)$/;
const FIXED_ADJ = new Set(['lila', 'rosa', 'orange', 'beige']);
const accDe = (w) => {
  if (!/^der /.test(w)) return w;
  const rest = w.slice(4);
  const m = rest.match(/^([a-zäöü]+) (.+)$/);
  if (m && /e$/.test(m[1]) && !FIXED_ADJ.has(m[1])) return `den ${m[1]}n ${weakDe(m[2])}`;
  return `den ${weakDe(rest)}`;
};
function weakDe(n) {
  if (!WEAK_DE.test(n)) return n;
  return /e$/.test(n) ? `${n}n` : /(er|bar)$/.test(n) ? `${n}n` : `${n}en`;
}
const noArt = (w) => w.replace(DE_ART, '').replace(/^(le|la|les) /, '').replace(/^l'/, '');

// pattern -> [ar, en, de, fr] builders
const P = {
  look: [(w) => `بُصّ على ${w}!`, (w) => `Look at the ${w}!`, (w) => `Schau dir ${accDe(w)} an!`, (w) => `Regarde ${w} !`, (w) => `Guarda ${w}!`],
  see: [(w) => `أنا شايف ${w}.`, (w) => `I can see the ${w}.`, (w) => `Ich sehe ${accDe(w)}.`, (w) => `Je vois ${w}.`, (w) => `Vedo ${w}.`],
  where: [(w) => `فين ${w}؟`, (w) => `Where is the ${w}?`, (w) => `Wo ist ${w}?`, (w) => `Où est ${w} ?`, (w) => (itPlural(w) ? `Dove sono ${w}?` : `Dov'è ${w}?`)],
  find: [(w) => `تقدر تلاقي ${w}؟`, (w) => `Can you find the ${w}?`, (w) => `Kannst du ${accDe(w)} finden?`, (w) => `Peux-tu trouver ${w} ?`, (w) => `Riesci a trovare ${w}?`],
  show: [(w) => `وريني ${w}!`, (w) => `Show me the ${w}!`, (w) => `Zeig mir ${accDe(w)}!`, (w) => `Montre-moi ${w} !`, (w) => `Mostrami ${w}!`],
  like: [(w) => `أنا بحب ${w}.`, (w) => `I like the ${w}.`, (w) => `Ich mag ${accDe(w)}.`, (w) => `J'aime ${w}.`, (w) => (itPlural(w) ? `Mi piacciono ${w}.` : `Mi piace ${w}.`)],
  want: [(w) => `عايز ${w}.`, (w) => `I want the ${w}.`, (w) => `Ich möchte ${accDe(w)}.`, (w) => `Je veux ${w}.`, (w) => `Voglio ${w}.`],
};
const ICON = { look: '👀', see: '👁️', where: '❓', find: '🔎', show: '👉', like: '❤️', want: '🤲' };
const HAND_ICON = { morning: '🌅', afternoon: '☀️', evening: '🌇', night: '🌙', spring: '🌸', summer: '🏖️', autumn: '🍂', winter: '❄️' };
const ANIMAL = 'look see where like find show'.split(' ');
const FOOD = 'want like see show look find'.split(' ');
const DEFAULT = 'see look where find show'.split(' ');
const POOLS = { animals: ANIMAL, farm: ANIMAL, wild: ANIMAL, birds: ANIMAL, sea: ANIMAL, insects: ANIMAL, reptiles: ANIMAL, food: FOOD, fruit: FOOD, veg: FOOD };
const SKIP = new Set(['letters', 'numbers', 'count', 'ordinals', 'sentences', 'sight', 'phonics', 'harakat', 'forms', 'feelings']);
const SPECIAL = new Set(['seasons', 'days', 'months', 'colours']);

// hand-written sets: [ar, en, de, fr] per example
const HAND = {
  morning: [['صباح الخير! الشمس طلعت.', 'Good morning! The sun is up.', 'Guten Morgen! Die Sonne ist da.', 'Bonjour ! Le soleil se lève.'], ['بغسل سناني الصبح.', 'I brush my teeth in the morning.', 'Am Morgen putze ich mir die Zähne.', 'Le matin, je me brosse les dents.'], ['الفطار بيبقى الصبح.', 'We eat breakfast in the morning.', 'Am Morgen essen wir Frühstück.', 'Le matin, nous prenons le petit déjeuner.']],
  afternoon: [['بنلعب بعد الضهر.', 'We play in the afternoon.', 'Am Nachmittag spielen wir.', "L'après-midi, nous jouons."], ['الغدا بعد الضهر.', 'We eat lunch in the afternoon.', 'Am Nachmittag essen wir zu Mittag.', "L'après-midi, nous déjeunons."], ['الشمس عالية بعد الضهر.', 'The sun is high in the afternoon.', 'Am Nachmittag steht die Sonne hoch.', "L'après-midi, le soleil est haut."]],
  evening: [['بنتعشى بالمسا.', 'We have dinner in the evening.', 'Am Abend essen wir zu Abend.', 'Le soir, nous dînons.'], ['الشمس بتغرب بالمسا.', 'The sun goes down in the evening.', 'Am Abend geht die Sonne unter.', 'Le soir, le soleil se couche.'], ['بسمع حكاية بالمسا.', 'I listen to a story in the evening.', 'Am Abend höre ich eine Geschichte.', 'Le soir, j’écoute une histoire.']],
  night: [['النجوم بتلمع بالليل.', 'The stars shine at night.', 'Nachts leuchten die Sterne.', 'La nuit, les étoiles brillent.'], ['بنام بالليل.', 'We sleep at night.', 'Nachts schlafen wir.', 'La nuit, nous dormons.'], ['القمر بيطلع بالليل.', 'The moon comes out at night.', 'Nachts kommt der Mond heraus.', 'La nuit, la lune se lève.']],
  spring: [['الورد بيطلع في الربيع.', 'Flowers grow in spring.', 'Im Frühling wachsen Blumen.', 'Au printemps, les fleurs poussent.'], ['الجو حلو في الربيع.', 'The weather is nice in spring.', 'Im Frühling ist das Wetter schön.', 'Au printemps, il fait beau.'], ['الفراشات بتطير في الربيع.', 'Butterflies fly in spring.', 'Im Frühling fliegen Schmetterlinge.', 'Au printemps, les papillons volent.']],
  summer: [['بنسبح في الصيف.', 'We swim in summer.', 'Im Sommer schwimmen wir.', 'En été, nous nageons.'], ['الجو حر في الصيف.', 'It is hot in summer.', 'Im Sommer ist es heiß.', 'En été, il fait chaud.'], ['بناكل آيس كريم في الصيف.', 'We eat ice cream in summer.', 'Im Sommer essen wir Eis.', 'En été, nous mangeons une glace.']],
  autumn: [['الورق بيقع في الخريف.', 'Leaves fall in autumn.', 'Im Herbst fallen die Blätter.', 'En automne, les feuilles tombent.'], ['الجو معتدل في الخريف.', 'The weather is mild in autumn.', 'Im Herbst ist das Wetter mild.', 'En automne, il fait doux.'], ['المدرسة بتبدأ في الخريف.', 'School starts in autumn.', 'Im Herbst beginnt die Schule.', "En automne, l'école commence."]],
  winter: [['الدنيا برد في الشتا.', 'It is cold in winter.', 'Im Winter ist es kalt.', 'En hiver, il fait froid.'], ['بنلبس هدوم تقيلة في الشتا.', 'We wear warm clothes in winter.', 'Im Winter tragen wir warme Kleidung.', 'En hiver, nous portons des vêtements chauds.'], ['المطر بينزل في الشتا.', 'It rains in winter.', 'Im Winter regnet es.', 'En hiver, il pleut.']],
};
const HANDV = { // key -> 3 x [ar, en, de, fr, it, icon]: verbs and adjectives, where a noun pattern gives «Look at the wake up!»
  'wake up': [['أنا بصحى الصبح.', 'I wake up in the morning.', 'Am Morgen wache ich auf.', 'Le matin, je me réveille.', 'La mattina mi sveglio.', '🌅'], ['يلا نصحى! الشمس طلعت.', "Let's wake up! The sun is up.", 'Los, wach auf! Die Sonne ist da.', 'Debout ! Le soleil est levé.', 'Svegliati! Il sole è alto.', '☀️'], ['بصحى وأقول صباح الخير.', 'I wake up and say good morning.', 'Ich wache auf und sage guten Morgen.', 'Je me réveille et je dis bonjour.', 'Mi sveglio e dico buongiorno.', '😊']],
  'wash my face': [['بغسل وشي بالمية.', 'I wash my face with water.', 'Ich wasche mir das Gesicht mit Wasser.', "Je me lave le visage avec de l'eau.", "Mi lavo la faccia con l'acqua.", '💦'], ['أنا بغسل وشي الصبح.', 'I wash my face in the morning.', 'Am Morgen wasche ich mir das Gesicht.', 'Le matin, je me lave le visage.', 'La mattina mi lavo la faccia.', '🌅'], ['وشي نضيف وحلو.', 'My face is clean and nice.', 'Mein Gesicht ist sauber und schön.', 'Mon visage est propre et joli.', 'La mia faccia è pulita e bella.', '😊']],
  'eat breakfast': [['بفطر مع عيلتي.', 'I eat breakfast with my family.', 'Ich frühstücke mit meiner Familie.', 'Je prends le petit déjeuner avec ma famille.', 'Faccio colazione con la mia famiglia.', '🥣'], ['الفطار بيبقى الصبح.', 'Breakfast is in the morning.', 'Das Frühstück gibt es am Morgen.', 'Le petit déjeuner est le matin.', 'La colazione è la mattina.', '🌅'], ['أنا بحب الفطار.', 'I like breakfast.', 'Ich mag das Frühstück.', "J'aime le petit déjeuner.", 'Mi piace la colazione.', '❤️']],
  'go to school': [['أنا رايح المدرسة.', 'I go to school.', 'Ich gehe zur Schule.', "Je vais à l'école.", 'Vado a scuola.', '🏫'], ['بروح المدرسة مع صحابي.', 'I go to school with my friends.', 'Ich gehe mit meinen Freunden zur Schule.', "Je vais à l'école avec mes amis.", 'Vado a scuola con i miei amici.', '🎒'], ['المدرسة بتبدأ الصبح.', 'School starts in the morning.', 'Die Schule beginnt am Morgen.', "L'école commence le matin.", 'La scuola inizia la mattina.', '🌅']],
  'eat lunch': [['بتغدى بعد الضهر.', 'I eat lunch at noon.', 'Ich esse mittags zu Mittag.', 'Je déjeune à midi.', 'Pranzo a mezzogiorno.', '🍽️'], ['الغدا حلو مع العيلة.', 'Lunch is nice with the family.', 'Das Mittagessen ist schön mit der Familie.', 'Le déjeuner est bon en famille.', 'Il pranzo è bello con la famiglia.', '👪'], ['أنا جعان وهاكل الغدا.', 'I am hungry and I will eat lunch.', 'Ich habe Hunger und esse zu Mittag.', "J'ai faim et je vais déjeuner.", 'Ho fame e pranzo.', '😋']],
  'play': [['أنا بلعب مع صحابي.', 'I play with my friends.', 'Ich spiele mit meinen Freunden.', 'Je joue avec mes amis.', 'Gioco con i miei amici.', '⚽'], ['بنلعب في الجنينة.', 'We play in the garden.', 'Wir spielen im Garten.', 'Nous jouons dans le jardin.', 'Giochiamo in giardino.', '🌳'], ['اللعب حلو أوي.', 'Playing is so much fun.', 'Spielen macht so viel Spaß.', "Jouer, c'est très amusant.", 'Giocare è molto divertente.', '😄']],
  'eat dinner': [['بتعشى مع ماما وبابا.', 'I eat dinner with mom and dad.', 'Ich esse mit Mama und Papa zu Abend.', 'Je dîne avec maman et papa.', 'Ceno con mamma e papà.', '🍽️'], ['العشا بيبقى بالليل.', 'Dinner is in the evening.', 'Das Abendessen gibt es am Abend.', 'Le dîner est le soir.', 'La cena è la sera.', '🌇'], ['بعد العشا بغسل سناني.', 'After dinner I brush my teeth.', 'Nach dem Abendessen putze ich mir die Zähne.', 'Après le dîner, je me brosse les dents.', 'Dopo cena mi lavo i denti.', '🪥']],
  'have a bath': [['باستحمى قبل النوم.', 'I have a bath before bed.', 'Vor dem Schlafen bade ich.', 'Je prends un bain avant de dormir.', 'Faccio il bagno prima di dormire.', '🛁'], ['المية الدافية حلوة.', 'The warm water is nice.', 'Das warme Wasser ist schön.', "L'eau chaude est agréable.", "L'acqua calda è bella.", '💦'], ['بعد الحمام بحس إني نضيف.', 'After the bath I feel clean.', 'Nach dem Bad fühle ich mich sauber.', 'Après le bain, je me sens propre.', 'Dopo il bagno mi sento pulito.', '😊']],
  'brush my teeth': [['بغسل سناني بالفرشة.', 'I brush my teeth with a toothbrush.', 'Ich putze mir die Zähne mit einer Zahnbürste.', 'Je me brosse les dents avec une brosse à dents.', 'Mi lavo i denti con lo spazzolino.', '🪥'], ['بغسل سناني الصبح وبالليل.', 'I brush my teeth morning and night.', 'Ich putze mir morgens und abends die Zähne.', 'Je me brosse les dents le matin et le soir.', 'Mi lavo i denti la mattina e la sera.', '🌙'], ['سناني نضيفة ولامعة.', 'My teeth are clean and shiny.', 'Meine Zähne sind sauber und glänzend.', 'Mes dents sont propres et brillantes.', 'I miei denti sono puliti e luccicanti.', '✨']],
  'sleep': [['بنام بالليل.', 'I sleep at night.', 'Nachts schlafe ich.', 'La nuit, je dors.', 'Di notte dormo.', '🌙'], ['بنام في سريري.', 'I sleep in my bed.', 'Ich schlafe in meinem Bett.', 'Je dors dans mon lit.', 'Dormo nel mio letto.', '🛏️'], ['تصبح على خير!', 'Good night! Sleep well.', 'Gute Nacht! Schlaf gut.', 'Bonne nuit ! Dors bien.', 'Buonanotte! Dormi bene.', '😴']],
  'hot': [['الجو حر النهاردة.', 'It is hot today.', 'Heute ist es heiß.', "Il fait chaud aujourd'hui.", 'Oggi fa caldo.', '☀️'], ['الشمس حارة في الصيف.', 'The sun is hot in summer.', 'Die Sonne ist im Sommer heiß.', 'Le soleil est chaud en été.', 'Il sole è caldo in estate.', '🏖️'], ['الشاي سخن، خلي بالك!', 'The tea is hot. Be careful!', 'Der Tee ist heiß. Vorsicht!', 'Le thé est chaud. Attention !', 'Il tè è caldo. Attenzione!', '☕']],
  'cold': [['الجو برد النهاردة.', 'It is cold today.', 'Heute ist es kalt.', "Il fait froid aujourd'hui.", 'Oggi fa freddo.', '❄️'], ['التلج بارد.', 'Snow is cold.', 'Schnee ist kalt.', 'La neige est froide.', 'La neve è fredda.', '⛄'], ['بلبس جاكيت لما يبقى برد.', 'I wear a jacket when it is cold.', 'Ich trage eine Jacke, wenn es kalt ist.', 'Je porte une veste quand il fait froid.', 'Metto una giacca quando fa freddo.', '🧥']],
};
const HAND_IT = {"morning": ["Buongiorno! Il sole è alto.", "Al mattino mi lavo i denti.", "Al mattino faccio colazione."], "afternoon": ["Il pomeriggio giochiamo.", "Il pomeriggio pranziamo.", "Il pomeriggio il sole è alto."], "evening": ["La sera ceniamo.", "La sera il sole tramonta.", "La sera ascolto una storia."], "night": ["Di notte brillano le stelle.", "Di notte dormiamo.", "Di notte esce la luna."], "spring": ["In primavera crescono i fiori.", "In primavera il tempo è bello.", "In primavera volano le farfalle."], "summer": ["In estate nuotiamo.", "In estate fa caldo.", "In estate mangiamo il gelato."], "autumn": ["In autunno cadono le foglie.", "In autunno il tempo è mite.", "In autunno inizia la scuola."], "winter": ["In inverno fa freddo.", "In inverno indossiamo vestiti caldi.", "In inverno piove."]};
const DAYS = [
  (a, e, d, f) => [`هنتقابل يوم ${a}.`, `See you on ${cap(e)}!`, d && `Bis ${d}!`, f && `À ${f} !`],
  (a, e, d, f) => [`بنلعب يوم ${a}.`, `We play on ${cap(e)}.`, d && `Am ${d} spielen wir.`, f && `Le ${f}, nous jouons.`],
  (a, e, d, f) => [`يوم ${a} يوم حلو.`, `${cap(e)} is a nice day.`, d && `${cap(d)} ist ein schöner Tag.`, f && `${cap(f)} est un beau jour.`],
  (a, e, d, f) => [`يوم ${a} هشوف عيلتي.`, `I will see my family on ${cap(e)}.`, d && `Am ${d} sehe ich meine Familie.`, f && `${cap(f)}, je vois ma famille.`],
];
const MONTHS = [
  (a, e, d, f) => [`عيد ميلادي في شهر ${a}.`, `My birthday is in ${cap(e)}.`, d && `Mein Geburtstag ist im ${noArt(d)}.`, f && `Mon anniversaire est en ${f}.`],
  (a, e, d, f) => [`${a} شهر من شهور السنة.`, `${cap(e)} is a month of the year.`, d && `${cap(d)} ist ein Monat im Jahr.`, f && `${cap(f)} est un mois de l'année.`],
  (a, e, d, f) => [`في شهر ${a} بنتبسط.`, `We have fun in ${cap(e)}.`, d && `Im ${noArt(d)} haben wir Spaß.`, f && `En ${f}, nous nous amusons.`],
  (a, e, d, f) => [`شهري المفضل هو ${a}.`, `My favourite month is ${cap(e)}.`, d && `Mein Lieblingsmonat ist ${d}.`, f && `Mon mois préféré est ${f}.`],
];
const COLOURS = [
  (a, e, d, f) => [`أنا بحب اللون ${a}.`, `I like ${e}.`, d && `Ich mag ${cap(d)}.`, f && `J'aime le ${f}.`],
  (a, e, d, f) => [`اللون ${a} لون حلو.`, `${cap(e)} is a pretty colour.`, d && `${cap(d)} ist eine schöne Farbe.`, f && `Le ${f} est une belle couleur.`],
  (a, e, d, f) => [`تقدر تلاقي حاجة لونها ${a}؟`, `Can you find something ${e}?`, d && /[^a]$/.test(d) && !/ /.test(d) ? `Findest du etwas ${cap(d)}es?` : null, f && `Peux-tu trouver quelque chose de ${f} ?`],
];
const isPlural = (en) => /s$/.test(en) && !/(ss|us|is)$/.test(en);

const table = {}; // key -> [{ar,en,de,fr}, ...] (aligned: example i in every language says the same thing)
const rows = [['key', 'section', 'example_no', 'arabic', 'english', 'german', 'french', 'italian']];
const secOf = new Map();
for (const s of learnSections('en')) {
  if (SKIP.has(s.id)) continue;
  for (const it of s.items) { const k = it.key.split(':').slice(1).join(':').toLowerCase(); if (!secOf.has(k)) secOf.set(k, s.id); }
}
// then the noun sections of «new:» (after the old ones, so that the sentences of the old words keep their patterns and their recordings)
globalThis.window = globalThis; globalThis.__learnExtraWords = XW;
for (const s of learnSections('en')) {
  if (!NOUN_NEW.has(s.id)) continue;
  for (const it of s.items) { const k = it.key.split(':').slice(1).join(':').toLowerCase(); if (!secOf.has(k) && !NOT_NOUNS.has(k)) secOf.set(k, s.id); }
}
let spin = 0;
for (const [k, sec] of secOf) {
  const en = M.en.get(k); if (!en) continue;
  const de = M.de.get(k), fr = M.fr.get(k), it = M.it.get(k);
  const sets = []; // each: [ar, en, de, fr]
  if (HAND[k]) sets.push(...HAND[k].map((x, i) => [...x, (HAND_IT[k] || [])[i] || null, HAND_ICON[k]]));
  else if (sec === 'days') DAYS.forEach((f, i) => { const w = it && it.w; const t = [`Ci vediamo ${w}!`, `Il ${w} giochiamo.`, `${cap(w || '')} è un bel giorno.`, `${cap(w || '')} vedo la mia famiglia.`][i]; sets.push([...f(en.ar, en.w, de && de.w, fr && fr.w), w ? t : null, '📅']); });
  else if (sec === 'months') MONTHS.forEach((f, i) => { const w = it && it.w; const t = [`Il mio compleanno è a ${w}.`, `${cap(w || '')} è un mese dell'anno.`, `A ${w} ci divertiamo.`, `Il mio mese preferito è ${w}.`][i]; sets.push([...f(en.ar, en.w, de && de.w, fr && fr.w), w ? t : null, '🗓️']); });
  else if (sec === 'colours') COLOURS.forEach((f, i) => { const w = it && it.w; const d = w ? (/^[aeiou]/.test(w) ? `l'${w}` : `il ${w}`) : ''; const t = [`Mi piace ${d}.`, `${cap(d)} è un bel colore.`, `Riesci a trovare qualcosa di ${w}?`][i]; sets.push([...f(en.ar, en.w, de && de.w, fr && fr.w), w ? t : null, '🎨']); });
  else if (HANDV[k]) { sets.push(...HANDV[k]); spin++; } // spin++ keeps the patterns (and recordings) of every later word as they were
  else if (!SPECIAL.has(sec)) {
    const pool = POOLS[sec] || DEFAULT;
    const plural = isPlural(en.w);
    const usable = pool.filter((p) => !(plural && p === 'where'));
    const chosen = []; for (let i = 0; chosen.length < Math.min(4, usable.length); i++) chosen.push(usable[(spin + i) % usable.length]);
    spin++;
    for (const p of chosen) {
      const b = P[p];
      const deOk = de && DE_ART.test(de.w) && !(p === 'where' && /^die /.test(de.w) && plural);
      const frOk = fr && FR_ART.test(fr.w) && !(p === 'where' && /^les /.test(fr.w));
      const itOk = it && IT_ART.test(it.w);
      sets.push([en.ar ? b[0](en.ar) : null, b[1](en.w).replace(/the (Mars|Jupiter|Saturn|Venus|Mercury)/, '$1'), deOk ? b[2](de.w) : null, frOk ? b[3](fr.w) : null, itOk ? b[4](it.w) : null, ICON[p]]);
    }
  } else continue;
  table[k] = sets.map((s) => ({ ar: s[0] || '', en: s[1] || '', de: s[2] || '', fr: s[3] || '', it: s[4] || '', ic: s[5] || '💡' }));
  sets.forEach((s, i) => rows.push([k, sec, i + 1, s[0] || '', s[1] || '', s[2] || '', s[3] || '', s[4] || '']));
}
// hand-checked corrections of whole sentences (tools/learn_words/sentence_fixes.json)
const FIXES = JSON.parse(fs.readFileSync(new URL('./learn_words/sentence_fixes.json', import.meta.url), 'utf8'));
for (const list of Object.values(table)) for (const e of list) for (const l of ['ar', 'de', 'fr', 'it']) if (FIXES[l]?.[e[l]]) e[l] = FIXES[l][e[l]];
fs.writeFileSync(new URL('../assets/games/learn_voice/examples.js', import.meta.url), `// made by tools/make_examples.mjs: up to 4 example sentences per word (Arabic, English, German, French)
window.__learnExamples = ${JSON.stringify(table)};
`);
const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
fs.writeFileSync(new URL('../docs/EXAMPLES_ALL_ITEMS.csv', import.meta.url), '\ufeff' + rows.map((r) => r.map(q).join(',')).join('\n') + '\n');
const has = (lang, id) => fs.existsSync(new URL(`../assets/games/learn_voice/${lang}/${id}.mp3`, import.meta.url));
const req = [['language', 'example_no', 'text', 'file_name']]; const seen = new Set();
const per = { ar: { words: 0, sentences: 0 }, en: { words: 0, sentences: 0 }, de: { words: 0, sentences: 0 }, fr: { words: 0, sentences: 0 }, it: { words: 0, sentences: 0 } };
for (const [k, arr] of Object.entries(table)) for (const l of ['ar', 'en', 'de', 'fr', 'it']) {
  let any = false;
  arr.forEach((e, i) => { const t = e[l]; if (!t) return; any = true; per[l].sentences++; const id = clipId(t, l); if (seen.has(l + id) || has(l, id)) return; seen.add(l + id); req.push([l, i + 1, t, id + '.mp3']); });
  if (any) per[l].words++;
}
fs.writeFileSync(new URL('../docs/EXAMPLES_VOICE_REQUEST.csv', import.meta.url), '\ufeff' + req.map((r) => r.map(q).join(',')).join('\n') + '\n');
// one scene picture per word (the scene of example 1), 12 per sheet, cut by machine
const slug = (k) => k.replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const keys = Object.keys(table).filter((k) => table[k][0] && table[k][0].en);
const PRE = "Polished kids' mobile-game art, cute 3D-cartoon look, glossy, rounded shapes, saturated friendly colours, family friendly (no blood, no weapons, no brands, no known cartoon characters, no text, no letters, no numbers anywhere in the pictures). TECHNICAL RULES (the picture is cut by machine): ONE single image, a grid of 4 columns x 3 rows, every cell exactly the same size, a thin pure white gap between cells, each cell is a COMPLETE small scene (its own bright background filling the whole cell, nothing cut at the edge) with ONE clear main subject shown doing what the sentence says, easy for a 3-year-old to read. In this exact order left to right, top to bottom: ";
const md = ['# صور الأمثلة: مشهد لكل كلمة (مثال رقم 1)', '', 'نفس شات ChatGPT. كل شيت 4 × 3 = 12 مشهد. أسماء الملفات ex_<الكلمة>.webp تحت كل برومت. اللعبة بتعرض الصورة فوق الأمثلة لو الملف موجود، ولو مش موجود بتشتغل من غيرها.', ''];
for (let i = 0, n = 1; i < keys.length; i += 12, n++) {
  const ch = keys.slice(i, i + 12);
  md.push(`**EXP-${String(n).padStart(2, '0')}**`, PRE + ch.map((k, j) => `(${j + 1}) ${table[k][0].en}`).join('; ') + '.', `أسماء الملفات بالترتيب: ${ch.map((k) => 'ex_' + slug(k)).join(', ')}`, '');
}
fs.writeFileSync(new URL('../docs/EXAMPLES_IMAGE_PROMPTS.md', import.meta.url), md.join('\n'));
// phase 2 (optional): a picture for EVERY example (ex_<word>_<n>.webp): the small picture beside the example; without it the word's scene is used
const flat = [];
for (const k of Object.keys(table)) table[k].forEach((e, i) => { if (e.en) flat.push({ k, n: i + 1, en: e.en }); });
const md2 = ['# صور لكل مثال (مرحلة 2: اختياري)', '', 'صورة صغيرة جنب كل مثال بتوضح الموقف. أسماء الملفات ex_<الكلمة>_<رقم المثال>.webp. لو الملف مش موجود اللعبة بتستخدم صورة الكلمة (ex_<الكلمة>.webp من المرحلة 1)، ولو دي كمان مش موجودة بتشتغل من غير صورة.', ''];
for (let i = 0, n = 1; i < flat.length; i += 12, n++) {
  const ch = flat.slice(i, i + 12);
  md2.push(`**EXE-${String(n).padStart(3, '0')}**`, PRE + ch.map((x, j) => `(${j + 1}) ${x.en}`).join('; ') + '.', `أسماء الملفات بالترتيب: ${ch.map((x) => `ex_${slug(x.k)}_${x.n}`).join(', ')}`, '');
}
fs.writeFileSync(new URL('../docs/EXAMPLES_IMAGE_PROMPTS_PER_EXAMPLE.md', import.meta.url), md2.join(String.fromCharCode(10)));
console.log(JSON.stringify(per), '| clips to generate', req.length - 1, '| scene pictures', keys.length, '| sheets', Math.ceil(keys.length / 12), '| pictures per example', flat.length, '| sheets', Math.ceil(flat.length / 12));
