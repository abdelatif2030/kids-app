/// The approved intent table of the local voice navigator (docs/VOICE_NAVIGATOR.md). Every intent points at a screen that really exists
/// and a widget key that really exists; nothing here is invented. Voice in, navigation out: the only result of a match is a screen
/// plus a spotlight on one button.
library;

/// The screens the navigator can open (each one is an existing screen, see `VoiceNavigator`).
enum VoiceScreen {
  /// The child's home map (tab 0).
  home,

  /// The two cards "learning games / fun games" (tab 1).
  gamesChoice,

  /// The six fun-game sections (racing, action...).
  funSections,

  /// One fun-game section; [VoiceTarget.param] is the section id.
  funSection,

  /// The language gate of the learning games (Arabic, English, German, French, Italian).
  languageGate,

  /// «الكرتون والقصص».
  cartoonsHub,

  /// «تعلّم واكتشف» (the five lesson tiles).
  lessons,

  /// «الرسم والإبداع» (tab 2).
  create,
}

class VoiceTarget {
  final VoiceScreen screen;

  /// The section id for [VoiceScreen.funSection].
  final String? param;

  /// The `ValueKey<String>` of the button to spotlight on that screen.
  final String key;
  const VoiceTarget(this.screen, this.key, {this.param});
}

class VoiceIntent {
  final String id;
  final VoiceTarget target;

  /// 0 = generic ("games"), 1 = a part ("racing"), 2 = one named thing (a game, a language). A more specific intent beats a more generic one
  /// when both match ("I want to play racing" is racing, not games).
  final int specificity;

  /// Phrases per language code (ar, en, de, fr, it). Egyptian and standard Arabic are both listed in `ar`.
  final Map<String, List<String>> phrases;
  const VoiceIntent(this.id, this.target, this.specificity, this.phrases);
}

const List<VoiceIntent> kVoiceIntents = [
  // ---- the top of the app -------------------------------------------------------------------------------------------------
  VoiceIntent('games', VoiceTarget(VoiceScreen.gamesChoice, 'choice_fun'), 0, {
    'ar': ['عايز العب', 'هلعب', 'هالعب', 'افتح الالعاب', 'العاب', 'لعبه', 'وديني للالعاب', 'نلعب', 'اريد اللعب', 'اريد ان العب', 'العاب حلوه'],
    'en': ['play', 'games', 'i want to play', 'open games', 'lets play', 'game'],
    'de': ['spielen', 'spiele', 'ich will spielen', 'spiel'],
    'fr': ['jouer', 'jeux', 'je veux jouer', 'jeu'],
    'it': ['giocare', 'giochi', 'voglio giocare', 'gioco'],
  }),
  VoiceIntent('fun_games', VoiceTarget(VoiceScreen.funSections, 'fun_section_racing'), 0, {
    'ar': ['العاب تسليه', 'العاب للتسليه', 'العاب مسليه'],
    'en': ['fun games'],
    'de': ['spass spiele', 'lustige spiele'],
    'fr': ['jeux amusants', 'jeux pour samuser'],
    'it': ['giochi divertenti'],
  }),
  VoiceIntent('learn_games', VoiceTarget(VoiceScreen.gamesChoice, 'choice_educational'), 1, {
    'ar': ['العاب تعليميه', 'العاب للتعلم', 'العاب التعلم'],
    'en': ['learning games', 'educational games'],
    'de': ['lernspiele', 'lern spiele'],
    'fr': ['jeux educatifs', 'jeux pour apprendre'],
    'it': ['giochi educativi', 'giochi per imparare'],
  }),
  VoiceIntent('learn', VoiceTarget(VoiceScreen.home, 'island_learn'), 0, {
    'ar': ['عايز اتعلم', 'اتعلم', 'تعليم', 'علمني', 'اريد ان اتعلم', 'تعلم', 'دروس', 'عايز اذاكر'],
    'en': ['learn', 'i want to learn', 'teach me', 'lessons'],
    'de': ['lernen', 'ich will lernen', 'bring mir was bei'],
    'fr': ['apprendre', 'je veux apprendre', 'lecons'],
    'it': ['imparare', 'voglio imparare', 'lezioni'],
  }),
  VoiceIntent('draw', VoiceTarget(VoiceScreen.create, 'drawing'), 1, {
    'ar': ['عايز ارسم', 'ارسم', 'رسم', 'الون', 'تلوين', 'ورق التلوين', 'اريد ان ارسم', 'عايز الون', 'هرسم'],
    'en': ['draw', 'i want to draw', 'drawing', 'color', 'coloring', 'colour'],
    'de': ['malen', 'zeichnen', 'ich will malen'],
    'fr': ['dessiner', 'dessin', 'colorier', 'je veux dessiner'],
    'it': ['disegnare', 'disegno', 'colorare', 'voglio disegnare'],
  }),
  VoiceIntent('studio', VoiceTarget(VoiceScreen.create, 'studio'), 2, {
    'ar': ['استوديو', 'استديو', 'ابداع', 'استوديو الابداع'],
    'en': ['studio', 'creative studio', 'create'],
    'de': ['studio', 'kreativ studio'],
    'fr': ['studio', 'atelier creatif'],
    'it': ['studio', 'studio creativo'],
  }),
  VoiceIntent('cartoons', VoiceTarget(VoiceScreen.cartoonsHub, 'hub_cartoons'), 1, {
    'ar': ['كرتون', 'عايز اشوف كرتون', 'افتح الكرتون', 'فيلم', 'اشوف كرتون', 'افلام', 'اريد كرتون'],
    'en': ['cartoon', 'cartoons', 'i want to watch cartoons', 'movie', 'watch'],
    'de': ['zeichentrick', 'cartoon', 'film', 'ich will zeichentrick sehen'],
    'fr': ['dessin anime', 'dessins animes', 'film', 'je veux voir un dessin anime'],
    'it': ['cartone', 'cartoni', 'film', 'voglio vedere i cartoni'],
  }),
  VoiceIntent('stories', VoiceTarget(VoiceScreen.cartoonsHub, 'hub_stories'), 1, {
    'ar': ['حكايه', 'احكيلي حدوته', 'قصه', 'حدوته', 'احكي لي قصه', 'قصص', 'حواديت', 'حكايات'],
    'en': ['story', 'stories', 'tell me a story', 'tale'],
    'de': ['geschichte', 'geschichten', 'erzahl mir eine geschichte', 'marchen'],
    'fr': ['histoire', 'histoires', 'raconte moi une histoire', 'conte'],
    'it': ['storia', 'storie', 'raccontami una storia', 'favola'],
  }),
  // ---- the lessons page ---------------------------------------------------------------------------------------------------
  VoiceIntent('quran', VoiceTarget(VoiceScreen.lessons, 'lesson_quran'), 2, {
    'ar': ['قران', 'القران الكريم', 'عايز اسمع قران', 'سوره'],
    'en': ['quran', 'koran'],
    'de': ['koran'],
    'fr': ['coran'],
    'it': ['corano'],
  }),
  VoiceIntent('songs', VoiceTarget(VoiceScreen.lessons, 'lesson_songs'), 2, {
    'ar': ['اناشيد', 'نشيد', 'اغاني', 'اغنيه', 'عايز اغاني'],
    'en': ['songs', 'song', 'music', 'sing'],
    'de': ['lieder', 'lied', 'musik'],
    'fr': ['chansons', 'chanson', 'musique'],
    'it': ['canzoni', 'canzone', 'musica'],
  }),
  VoiceIntent('math', VoiceTarget(VoiceScreen.lessons, 'lesson_math'), 2, {
    'ar': ['رياضيات', 'حساب', 'ارقام', 'عد'],
    'en': ['math', 'maths', 'numbers', 'counting'],
    'de': ['mathe', 'zahlen', 'rechnen'],
    'fr': ['maths', 'mathematiques', 'nombres', 'compter'],
    'it': ['matematica', 'numeri', 'contare'],
  }),
  VoiceIntent('speech', VoiceTarget(VoiceScreen.lessons, 'lesson_speech'), 2, {
    'ar': ['تعليم النطق', 'نطق', 'عايز انطق'],
    'en': ['pronunciation', 'learn to speak', 'speaking'],
    'de': ['aussprache', 'sprechen lernen'],
    'fr': ['prononciation', 'apprendre a parler'],
    'it': ['pronuncia', 'imparare a parlare'],
  }),
  // ---- languages of the learning world --------------------------------------------------------------------------------------
  VoiceIntent('lang_ar', VoiceTarget(VoiceScreen.languageGate, 'learn_lang_ar'), 2, {
    'ar': ['عربي', 'عربيه', 'حروف', 'الحروف العربيه', 'اللغه العربيه'],
    'en': ['arabic'],
    'de': ['arabisch'],
    'fr': ['arabe'],
    'it': ['arabo'],
  }),
  VoiceIntent('lang_en', VoiceTarget(VoiceScreen.languageGate, 'learn_lang_en'), 2, {
    'ar': ['انجليزي', 'انجليزيه', 'انكليزي', 'اللغه الانجليزيه', 'انجلش'],
    'en': ['english'],
    'de': ['englisch'],
    'fr': ['anglais'],
    'it': ['inglese'],
  }),
  VoiceIntent('lang_de', VoiceTarget(VoiceScreen.languageGate, 'learn_lang_de'), 2, {
    'ar': ['الماني', 'المانيه', 'اللغه الالمانيه'],
    'en': ['german'],
    'de': ['deutsch'],
    'fr': ['allemand'],
    'it': ['tedesco'],
  }),
  VoiceIntent('lang_fr', VoiceTarget(VoiceScreen.languageGate, 'learn_lang_fr'), 2, {
    'ar': ['فرنساوي', 'فرنسي', 'فرنسيه', 'اللغه الفرنسيه'],
    'en': ['french'],
    'de': ['franzosisch'],
    'fr': ['francais'],
    'it': ['francese'],
  }),
  VoiceIntent('lang_it', VoiceTarget(VoiceScreen.languageGate, 'learn_lang_it'), 2, {
    'ar': ['ايطالي', 'ايطاليه', 'اللغه الايطاليه'],
    'en': ['italian'],
    'de': ['italienisch'],
    'fr': ['italien'],
    'it': ['italiano'],
  }),
  // ---- the six sections of the fun games ------------------------------------------------------------------------------------
  VoiceIntent('race', VoiceTarget(VoiceScreen.funSections, 'fun_section_racing'), 1, {
    'ar': ['سباق', 'سباقات', 'عربيات', 'موتوسيكل', 'عايز اسابق', 'سيارات', 'عايز سباق', 'اسابق', 'سيارة'],
    'en': ['race', 'racing', 'cars', 'i want to race', 'car'],
    'de': ['rennen', 'autos', 'ich will rennen fahren', 'rennspiel'],
    'fr': ['course', 'courses', 'voitures', 'je veux faire une course'],
    'it': ['corsa', 'corse', 'macchine', 'voglio fare una gara', 'gara'],
  }),
  VoiceIntent('action', VoiceTarget(VoiceScreen.funSections, 'fun_section_action'), 1, {
    'ar': ['اكشن', 'معارك', 'قتال', 'حرب', 'ابطال'],
    'en': ['action', 'fight', 'battles', 'battle', 'heroes'],
    'de': ['action', 'kampf', 'kampfe', 'helden'],
    'fr': ['action', 'combat', 'combats', 'heros'],
    'it': ['azione', 'battaglie', 'combattimento', 'eroi'],
  }),
  VoiceIntent('runners', VoiceTarget(VoiceScreen.funSections, 'fun_section_runners'), 1, {
    'ar': ['جري', 'نطه نطه', 'قفز', 'نط', 'ركض', 'جري وقفز'],
    'en': ['run', 'jump', 'runners', 'running'],
    'de': ['rennen und springen', 'springen', 'laufen'],
    'fr': ['courir', 'sauter', 'saut'],
    'it': ['correre', 'saltare', 'salto'],
  }),
  VoiceIntent('farms', VoiceTarget(VoiceScreen.funSections, 'fun_section_build'), 1, {
    'ar': ['مزرعه', 'مشروع', 'مخبز', 'مزارع', 'مزارع ومشاريع', 'بناء'],
    'en': ['farm', 'farms', 'shop', 'bakery', 'build', 'business'],
    'de': ['bauernhof', 'farm', 'laden', 'backerei', 'bauen'],
    'fr': ['ferme', 'boutique', 'boulangerie', 'construire'],
    'it': ['fattoria', 'negozio', 'panetteria', 'costruire'],
  }),
  VoiceIntent('puzzles', VoiceTarget(VoiceScreen.funSections, 'fun_section_puzzle'), 1, {
    'ar': ['الغاز', 'تفكير', 'احجيه', 'لغز', 'العاب ذكاء', 'العاب تفكير'],
    'en': ['puzzle', 'puzzles', 'brain', 'think', 'riddle'],
    'de': ['ratsel', 'puzzle', 'denken', 'denkspiele'],
    'fr': ['puzzle', 'casse tete', 'enigme', 'reflexion'],
    'it': ['puzzle', 'rompicapo', 'enigma', 'pensare'],
  }),
  VoiceIntent('girls', VoiceTarget(VoiceScreen.funSections, 'fun_section_girls'), 1, {
    'ar': ['بنات', 'عالم البنات', 'العاب بنات', 'لعب بنات'],
    'en': ['girls', 'girls world', 'girl games'],
    'de': ['madchen', 'madchenwelt', 'madchen spiele'],
    'fr': ['filles', 'monde des filles', 'jeux de filles'],
    'it': ['ragazze', 'mondo delle ragazze', 'giochi per ragazze'],
  }),
  // ---- well-known single games (each opens its own section and spotlights its card) --------------------------------------------
  VoiceIntent('game_carnival_race', VoiceTarget(VoiceScreen.funSection, 'fun_game_carnival_race', param: 'racing'), 2, {
    'ar': ['ملاهي', 'سباق الملاهي', 'سباق ملاهي الابطال', 'عربيات الملاهي', 'عربيات ملاهي'],
    'en': ['carnival', 'carnival race', 'glowfair', 'bumper cars', 'funfair race'],
    'de': ['jahrmarkt rennen', 'autoscooter', 'jahrmarkt'],
    'fr': ['course de la fete foraine', 'autos tamponneuses', 'fete foraine'],
    'it': ['corsa del luna park', 'autoscontri', 'luna park'],
  }),
  VoiceIntent('game_moto_race', VoiceTarget(VoiceScreen.funSection, 'fun_game_moto_race', param: 'racing'), 2, {
    'ar': ['سباق الدراجات', 'دراجات ناريه', 'دراجه ناريه', 'موتوسيكلات', 'دراجات'],
    'en': ['motorbike', 'motorcycle', 'moto race', 'bike race', 'bikes'],
    'de': ['motorrad', 'motorradrennen', 'motorrader'],
    'fr': ['moto', 'course de moto', 'motos'],
    'it': ['moto', 'corsa di moto', 'motociclette'],
  }),
  VoiceIntent('game_jungle_adventure', VoiceTarget(VoiceScreen.funSection, 'fun_game_jungle_adventure', param: 'runners'), 2, {
    'ar': ['ادغال', 'مغامره الادغال', 'الغابه', 'غابه'],
    'en': ['jungle', 'jungle adventure'],
    'de': ['dschungel', 'dschungel abenteuer'],
    'fr': ['jungle', 'aventure dans la jungle'],
    'it': ['giungla', 'avventura nella giungla'],
  }),
  VoiceIntent('game_happy_farm', VoiceTarget(VoiceScreen.funSection, 'fun_game_happy_farm', param: 'build'), 2, {
    'ar': ['مزرعتي', 'مزرعتي السعيده', 'حصاده', 'جرار'],
    'en': ['happy farm', 'harvester', 'combine', 'tractor'],
    'de': ['frohe farm', 'mahdrescher', 'traktor'],
    'fr': ['ferme heureuse', 'moissonneuse', 'tracteur'],
    'it': ['fattoria felice', 'mietitrebbia', 'trattore'],
  }),
  VoiceIntent('game_samurai', VoiceTarget(VoiceScreen.funSection, 'fun_game_samurai', param: 'action'), 2, {
    'ar': ['ساموراي', 'سيف الساموراي', 'سيف'],
    'en': ['samurai', 'sword'],
    'de': ['samurai', 'schwert'],
    'fr': ['samourai', 'epee'],
    'it': ['samurai', 'spada'],
  }),
  // ---- the rest of the home -------------------------------------------------------------------------------------------------
  VoiceIntent('rewards', VoiceTarget(VoiceScreen.home, 'island_rewards'), 2, {
    'ar': ['مكافاتي', 'نجومي', 'جوائزي', 'جوايزي', 'نجوم'],
    'en': ['rewards', 'my rewards', 'stars', 'my stars'],
    'de': ['belohnungen', 'meine belohnungen', 'sterne'],
    'fr': ['recompenses', 'mes recompenses', 'etoiles'],
    'it': ['premi', 'i miei premi', 'stelle'],
  }),
  VoiceIntent('home', VoiceTarget(VoiceScreen.home, 'island_games'), 0, {
    'ar': ['رجوع', 'ارجع', 'الصفحه الرئيسيه', 'البيت', 'الرئيسيه', 'روح البيت', 'ارجعني'],
    'en': ['back', 'go back', 'home', 'main page', 'go home'],
    'de': ['zuruck', 'zuruck gehen', 'startseite', 'nach hause'],
    'fr': ['retour', 'revenir', 'accueil', 'maison'],
    'it': ['indietro', 'torna indietro', 'home', 'casa'],
  }),
];

/// The three big picture cards shown when the child's words are not understood (or voice is not available): games, drawing, cartoons
/// and stories. Chosen for what the home offers first.
const List<String> kMissChoiceIntentIds = ['games', 'draw', 'cartoons'];

VoiceIntent? voiceIntentById(String id) {
  for (final i in kVoiceIntents) {
    if (i.id == id) return i;
  }
  return null;
}
