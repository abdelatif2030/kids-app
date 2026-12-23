// The 24 new sections of the «اتعلّم» mode (386 words, docs/LEARN_NEW_ITEMS.csv). Names: [ar, en, de, fr, it]. Words come from window.__learnExtraWords
// (assets/games/learn_voice/extra_words.js, built by tools/learn_new/build_new_words.mjs); every row has cat `new:<id>`.
const D = (id, emoji, name, csv, kind) => ({ id, emoji, name, csv, kind, pick: (e) => e.cat === `new:${id}` });
export const NEW_SECTIONS = [
  D('n_sounds', '🔊', ['أصوات الحيوانات', 'Animal sounds', 'Tierlaute', 'Les cris des animaux', 'I versi degli animali'], ['sounds'], 'plain'),
  D('n_verbs', '🏃', ['أفعال', 'Verbs', 'Verben', 'Les verbes', 'I verbi'], ['action'], 'verb'),
  D('n_opposites', '↔️', ['عكس الكلمات', 'Opposites', 'Gegensätze', 'Les contraires', 'I contrari'], ['opposite'], 'opposite'),
  D('n_where', '📍', ['فين؟', 'Where?', 'Wo?', 'Où ?', 'Dove?'], ['where'], 'where'),
  D('n_describe', '🌈', ['صفات', 'Describing words', 'Wie ist es?', 'Les adjectifs', 'Gli aggettivi'], ['describe'], 'adj'),
  D('n_polite', '🙏', ['كلمات الأدب', 'Polite words', 'Höfliche Wörter', 'Les mots polis', 'Le parole gentili'], ['polite'], 'plain'),
  D('n_questions', '❓', ['كلمات السؤال وأنا وإنت', 'Questions and pronouns', 'Fragen und Fürwörter', 'Questions et pronoms', 'Domande e pronomi'], ['question', 'people'], 'plain'),
  D('n_health', '🩺', ['صحتي والحمّام', 'Health and bathroom', 'Gesundheit und Bad', 'Santé et salle de bain', 'Salute e bagno'], ['health', 'bathroom'], 'noun'),
  D('n_safety', '🚦', ['الأمان', 'Staying safe', 'Sicherheit', 'La sécurité', 'La sicurezza'], ['safety'], 'noun'),
  D('n_money', '💰', ['الفلوس والسوق', 'Money and shopping', 'Geld und Einkaufen', 'L’argent et les courses', 'Soldi e spesa'], ['shop'], 'noun'),
  D('n_time', '⏰', ['الوقت والترتيب', 'Time and order', 'Zeit und Reihenfolge', 'Le temps et l’ordre', 'Tempo e ordine'], ['time', 'number2'], 'plain'),
  D('n_math', '➕', ['الحساب والقياس', 'Maths and measuring', 'Rechnen und Messen', 'Calcul et mesures', 'Calcolo e misure'], ['math'], 'plain'),
  D('n_planet', '🌍', ['كوكبنا', 'Our planet', 'Unser Planet', 'Notre planète', 'Il nostro pianeta'], ['earth'], 'noun'),
  D('n_countries', '🗺️', ['دول العالم', 'Countries', 'Länder', 'Les pays', 'I paesi'], ['country'], 'noun'),
  D('n_egypt', '🇪🇬', ['مصر بلدي', 'My Egypt', 'Mein Ägypten', 'Mon Égypte', 'Il mio Egitto'], ['egypt'], 'noun'),
  D('n_landmarks', '🗼', ['معالم العالم', 'World landmarks', 'Weltwunder', 'Monuments du monde', 'Monumenti del mondo'], ['world'], 'noun'),
  D('n_deen', '🕌', ['ديني', 'My religion', 'Meine Religion', 'Ma religion', 'La mia religione'], ['deen'], 'noun'),
  D('n_science', '🔬', ['علوم الطبيعة', 'Nature and science', 'Natur und Wissenschaft', 'Nature et sciences', 'Natura e scienze'], ['nature2'], 'noun'),
  D('n_body', '🫀', ['حواسي وجسمي من جوه', 'Senses and inside my body', 'Sinne und mein Körper innen', 'Les sens et mon corps', 'I sensi e il mio corpo'], ['senses', 'inside'], 'verb'),
  D('n_materials', '🧱', ['الخامات', 'Materials', 'Materialien', 'Les matières', 'I materiali'], ['material'], 'noun'),
  D('n_treats', '🧃', ['أكلات ومشروبات', 'Drinks and treats', 'Getränke und Leckereien', 'Boissons et gourmandises', 'Bevande e dolcezze'], ['drink', 'sweet', 'egyfood'], 'noun'),
  D('n_playground', '🛝', ['الملعب والبحر', 'Playground and beach', 'Spielplatz und Strand', 'Aire de jeux et plage', 'Parco giochi e spiaggia'], ['playground'], 'noun'),
  D('n_helpers', '🎻', ['ناس بتساعدنا وآلات موسيقية', 'Helpers and instruments', 'Helfer und Instrumente', 'Métiers et instruments', 'Aiutanti e strumenti'], ['people2', 'instrument'], 'noun'),
  D('n_fun', '🎉', ['تكنولوجيا وإكسسوارات وحفلات', 'Tech, accessories and parties', 'Technik, Accessoires und Feste', 'Technologie, accessoires et fêtes', 'Tecnologia, accessori e feste'], ['tech', 'accessory', 'party'], 'noun'),
];

// Wave 1 part 2: the 202 «LRN» words (docs/WAVE1_LRN_WORDS.csv, pictures by Muse). One section per CSV section, cat `new:l_<csv>`.
const L = (csv, emoji, name) => D('l_' + csv, emoji, name, ['l_' + csv], 'noun');
export const LRN_SECTIONS = [
  L('birds', '🦜', ['طيور أكتر', 'More birds', 'Mehr Vögel', 'Plus d’oiseaux', 'Altri uccelli']),
  L('wild', '🦌', ['حيوانات برية أكتر', 'More wild animals', 'Mehr Wildtiere', 'Plus d’animaux sauvages', 'Altri animali selvatici']),
  L('farm', '🐠', ['حيوانات أليفة', 'Pets and small animals', 'Haustiere', 'Les animaux de compagnie', 'Animali da compagnia']),
  L('sea', '🦈', ['حيوانات البحر', 'Sea animals', 'Meerestiere', 'Les animaux marins', 'Animali del mare']),
  L('insects', '🐝', ['حشرات', 'Insects', 'Insekten', 'Les insectes', 'Gli insetti']),
  L('reptiles', '🦎', ['زواحف وديناصورات', 'Reptiles and dinosaurs', 'Reptilien und Dinos', 'Reptiles et dinosaures', 'Rettili e dinosauri']),
  L('fruit', '🫐', ['فواكه أكتر', 'More fruit', 'Mehr Obst', 'Plus de fruits', 'Altra frutta']),
  L('veg', '🥬', ['خضار أكتر', 'More vegetables', 'Mehr Gemüse', 'Plus de légumes', 'Altre verdure']),
  L('food', '🥐', ['أكل وفطار', 'Food and breakfast', 'Essen und Frühstück', 'Repas et petit-déjeuner', 'Cibo e colazione']),
  L('vehicles', '🚜', ['مركبات أكتر', 'More vehicles', 'Mehr Fahrzeuge', 'Plus de véhicules', 'Altri veicoli']),
  L('nature', '🌳', ['طبيعة', 'Nature', 'Natur', 'La nature', 'La natura']),
  L('space', '🪐', ['الفضاء', 'Space', 'Weltraum', 'L’espace', 'Lo spazio']),
  L('sports', '⚽', ['رياضة', 'Sports', 'Sport', 'Le sport', 'Lo sport']),
  L('toys', '🧸', ['ألعاب', 'Toys', 'Spielzeug', 'Les jouets', 'I giocattoli']),
  L('kitchen', '🍳', ['المطبخ', 'In the kitchen', 'In der Küche', 'La cuisine', 'In cucina']),
  L('tools', '🔧', ['الأدوات', 'Tools', 'Werkzeuge', 'Les outils', 'Gli attrezzi']),
  L('face', '👄', ['وشي وجسمي', 'Face and body parts', 'Gesicht und Körper', 'Visage et corps', 'Viso e corpo']),
  L('school', '🎒', ['المدرسة', 'School things', 'Schulsachen', 'L’école', 'La scuola']),
];
// The 2026-12-17 words (docs/WORDS_ADD_2026-12-17.tsv, the ones with a picture: assets/games/art/wa_<id>.webp).
const W = (id, emoji, name) => D(id, emoji, name, [], 'noun');
export const WORD_SECTIONS = [
  W('wa_clothes', '👔', ['هدوم أكتر', 'More clothes', 'Mehr Kleidung', 'Plus de vêtements', 'Altri vestiti']),
  W('wa_home', '🏠', ['البيت والمدرسة', 'Home and school', 'Zu Hause und Schule', 'Maison et école', 'Casa e scuola']),
  W('wa_jobs', '🧑‍🔧', ['مهن أكتر', 'More jobs', 'Mehr Berufe', 'Plus de métiers', 'Altri mestieri']),
  W('wa_verbs', '👏', ['حركات', 'Actions', 'Bewegungen', 'Les gestes', 'I gesti']),
  W('wa_tools', '🪚', ['عِدّة ومطبخ', 'Tools and kitchen', 'Werkzeug und Küche', 'Outils et cuisine', 'Attrezzi e cucina']),
  W('wa_parts', '🪶', ['أعضاء الحيوانات', 'Animal parts', 'Tierkörper', 'Le corps des animaux', 'Le parti degli animali']),
  W('wa_babies', '🐣', ['صغار الحيوانات وبيوتها', 'Baby animals and their homes', 'Tierkinder und ihr Zuhause', 'Les petits et leurs maisons', 'I cuccioli e le loro case']),
  W('wa_sports', '🤸', ['رياضة أكتر', 'More sports', 'Mehr Sport', 'Plus de sports', 'Altri sport']),
  W('wa_people', '😊', ['مشاعر وعيلة', 'Feelings and family', 'Gefühle und Familie', 'Sentiments et famille', 'Emozioni e famiglia']),
  W('wa_more', '🧩', ['كلمات تانية', 'More words', 'Noch mehr Wörter', 'Encore des mots', 'Altre parole']),
];
// The ages of each new section = the union of the ages of its CSV rows (docs/LEARN_NEW_ITEMS.csv `ages`). Sections not listed (the older ones and the
// LRN word sections) carry no age and stay visible to every age.
export const NEW_SECTION_AGES = {
  n_sounds: [1, 3], n_verbs: [3, 6], n_opposites: [3, 6], n_where: [3, 6], n_describe: [4, 7], n_polite: [2, 6], n_questions: [5, 8],
  n_health: [2, 8], n_safety: [4, 8], n_money: [4, 8], n_time: [4, 8], n_math: [5, 8], n_planet: [5, 8], n_countries: [5, 8], n_egypt: [3, 8],
  n_landmarks: [5, 8], n_deen: [4, 8], n_science: [4, 8], n_body: [4, 8], n_materials: [5, 8], n_treats: [2, 8], n_playground: [2, 6],
  n_helpers: [3, 8], n_fun: [2, 8],
};
for (const s of NEW_SECTIONS) if (NEW_SECTION_AGES[s.id]) s.ages = NEW_SECTION_AGES[s.id];
// csv section -> new section (the kind of sentence can differ per section; senses are verbs, the body-inside words are nouns)
export const NEW_SECTION_OF = {};
for (const s of NEW_SECTIONS) for (const c of s.csv) NEW_SECTION_OF[c] = { id: s.id, kind: s.kind };
NEW_SECTION_OF.inside = { id: 'n_body', kind: 'noun' };
NEW_SECTION_OF.senses = { id: 'n_body', kind: 'verb' };
NEW_SECTION_OF.question = { id: 'n_questions', kind: 'plain' };
NEW_SECTION_OF.health = { id: 'n_health', kind: 'noun' };
for (const s of LRN_SECTIONS) NEW_SECTION_OF[s.csv[0]] = { id: s.id, kind: 'noun' };
