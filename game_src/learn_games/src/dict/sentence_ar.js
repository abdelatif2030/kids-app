// The Arabic (Egyptian) meaning of a word's own short sentence in the dictionary card («This is an apple.» → «دي تفاحة»).
// «This is …» takes ده / دي / دول from the Arabic word; the other sentences are listed by the word's key.

const FEMININE = new Set(('شمس عين ودن إيد رجل راس بطن دقن ماما أم أخت بنت مية حلوى كمثرى مربى مومياء خنفساء كهرباء سما صحرا أرض مركب كوبرا لاما مانتا بيتزا مانجا كاميرا ' +
  'أوراق فراخ أعشاب صخور رئتين عظام أسنان مناديل فلوس زهور كور ألعاب ألوان ' +
  'مصر الإمارات الكويت الأردن لبنان فلسطين سوريا العراق المغرب الجزائر تونس ليبيا السودان اليمن عمان البحرين تركيا ألمانيا فرنسا بريطانيا إيطاليا إسبانيا سويسرا أمريكا كندا البرازيل الصين اليابان الهند روسيا أستراليا آسيا أفريقيا أوروبا سيناء').split(' '));

/** ده / دي / دول for an Arabic word or short name. */
export function demonstrative(ar) {
  const words = String(ar).replace(/[\u064B-\u0652]/g, '').trim().split(/\s+/);
  const head = words[0];
  if (head === 'صحاب') return 'دول';
  if (head === 'رجل' && words[1] === 'ثلج') return 'ده';
  const bare = head.replace(/^ال/, '');
  return FEMININE.has(head) || FEMININE.has(bare) || /(ة|ات)$/.test(head) ? 'دي' : 'ده';
}

const THIS_IS = {
  en: /^(This is|These are)\b/i,
  de: /^(Das ist|Das sind)\b/,
  fr: /^(C[’']est |Ce sont |Voici )/,
  it: /^(Questo |Questa |Questi |Queste |Ecco |Sono (i |gli |le |l[’'])|È (un |una |uno |un[’']|il |la |lo |l[’']|i |gli |le ))/,
  zh: /^这(是|些)/,
};

const OTHER = {
  'wake up': 'يلا نصحى!', 'wash my face': 'يلا نغسل وشّنا!', 'eat breakfast': 'يلا نفطر!', 'go to school': 'يلا نروح الحضانة!', 'eat lunch': 'يلا نتغدّى!',
  play: 'يلا نلعب!', 'eat dinner': 'يلا نتعشّى!', 'have a bath': 'يلا ناخد دُش!', 'brush my teeth': 'يلا نغسل سنانّا!', sleep: 'يلا ننام!',
  'on the table': 'الكورة فوق الترابيزة.', 'under the table': 'الكورة تحت الترابيزة.', 'inside the box': 'الكورة جوه الصندوق.', 'next to the box': 'الكورة جنب الصندوق.', 'next to the table': 'الكورة جنب الترابيزة.',
  in: 'الكورة في الصندوق.', on: 'الكورة على الصندوق.', under: 'الكورة تحت الصندوق.', behind: 'الكورة ورا الصندوق.', 'in front of': 'الكورة قدّام الصندوق.',
  'next to': 'الكورة جنب الصندوق.', between: 'الكورة بين الصندوقين.', above: 'الكورة فوق الصندوق.', left: 'الكورة على الشمال.', right: 'الكورة على اليمين.',
  hot: 'الدنيا حر.', cold: 'الدنيا برد.', rain: 'الدنيا بتمطر.', snow: 'الدنيا بتنزّل تلج.', wind: 'الهوا شديد.', thunder: 'سامع الرعد؟',
  happy: 'أنا فرحان.', sad: 'أنا زعلان.', angry: 'أنا غضبان.', tired: 'أنا تعبان.', hungry: 'أنا جعان.', thirsty: 'أنا عطشان.', scared: 'أنا خايف.',
  surprised: 'أنا متفاجئ.', sleepy: 'أنا نعسان.', shy: 'أنا مكسوف.', proud: 'أنا فخور.', excited: 'أنا متحمس.',
  'to eat': 'أنا بعرف آكل.', 'to drink': 'أنا بعرف أشرب.', 'to sleep': 'أنا بعرف أنام.', 'to run': 'أنا بعرف أجري.', 'to walk': 'أنا بعرف أمشي.', 'to jump': 'أنا بعرف أنط.',
  'to sit': 'أنا بعرف أقعد.', 'to stand': 'أنا بعرف أقف.', 'to open': 'أنا بعرف أفتح.', 'to close': 'أنا بعرف أقفل.', 'to wash': 'أنا بعرف أغسل.',
  'to brush teeth': 'أنا بعرف أغسل سناني.', 'to play': 'أنا بعرف ألعب.', 'to read': 'أنا بعرف أقرا.', 'to write': 'أنا بعرف أكتب.', 'to draw': 'أنا بعرف أرسم.',
  'to sing': 'أنا بعرف أغني.', 'to dance': 'أنا بعرف أرقص.', 'to swim': 'أنا بعرف أعوم.', 'to throw': 'أنا بعرف أرمي.', 'to catch': 'أنا بعرف أمسك.',
  'to give': 'أنا بعرف أدّي.', 'to hug': 'أنا بعرف أحضن.', 'to laugh': 'أنا بعرف أضحك.', 'to cry': 'أنا بعرف أعيّط.', 'to look': 'أنا بعرف أبص.',
  'to listen': 'أنا بعرف أسمع.', 'to climb': 'أنا بعرف أتسلق.', 'to build': 'أنا بعرف أبني.', 'to help': 'أنا بعرف أساعد.', 'to wait': 'أنا بعرف أستنى.',
  'to push': 'أنا بعرف أزق.', 'to pull': 'أنا بعرف أشد.',
  see: 'أنا بعرف أشوف.', hear: 'أنا بعرف أسمع.', smell: 'أنا بعرف أشم.', taste: 'أنا بعرف أدوق.', touch: 'أنا بعرف ألمس.',
  'big - small': 'الكبير عكس الصغير.', 'tall - short': 'الطويل عكس القصير.', 'long - short': 'الطويل عكس القصير.', 'hot - cold': 'السخن عكس الساقع.',
  'fast - slow': 'السريع عكس البطيء.', 'heavy - light': 'التقيل عكس الخفيف.', 'full - empty': 'المليان عكس الفاضي.', 'open - closed': 'المفتوح عكس المقفول.',
  'up - down': 'فوق عكس تحت.', 'day - night': 'النهار عكس الليل.', 'clean - dirty': 'النضيف عكس الوسخ.', 'wet - dry': 'المبلول عكس الناشف.',
  'happy - sad': 'الفرحان عكس الزعلان.', 'new - old': 'الجديد عكس القديم.', 'hard - soft': 'الناشف عكس الطري.', 'loud - quiet': 'العالي عكس الهادي.',
  'near - far': 'القريب عكس البعيد.', 'many - few': 'الكتير عكس القليل.', 'thick - thin': 'التخين عكس الرفيع.', 'inside - outside': 'جوه عكس بره.',
  'in front - behind': 'قدّام عكس ورا.', 'cheap - expensive': 'الرخيص عكس الغالي.',
  beautiful: 'ده جميل.', funny: 'ده مضحك.', brave: 'ده شجاع.', kind: 'ده طيب.', sweet: 'ده حلو.', sour: 'ده حامض.', salty: 'ده مالح.', tasty: 'ده لذيذ.',
  round: 'ده مدوّر.', rough: 'ده خشن.', smooth: 'ده ناعم.', bright: 'ده منوّر.', dark: 'ده ضلمة.', strong: 'ده قوي.', clever: 'ده شاطر.',
  saturday: 'النهارده السبت.', sunday: 'النهارده الحد.', monday: 'النهارده الاتنين.', tuesday: 'النهارده التلات.', wednesday: 'النهارده الأربع.', thursday: 'النهارده الخميس.', friday: 'النهارده الجمعة.',
  january: 'إحنا في يناير.', february: 'إحنا في فبراير.', march: 'إحنا في مارس.', april: 'إحنا في أبريل.', may: 'إحنا في مايو.', june: 'إحنا في يونيو.',
  july: 'إحنا في يوليو.', august: 'إحنا في أغسطس.', september: 'إحنا في سبتمبر.', october: 'إحنا في أكتوبر.', november: 'إحنا في نوفمبر.', december: 'إحنا في ديسمبر.',
  summer: 'إحنا في الصيف.', winter: 'إحنا في الشتا.', spring: 'إحنا في الربيع.', autumn: 'إحنا في الخريف.', morning: 'صباح الخير!', noon: 'إحنا الضهر.', evening: 'مساء الخير!', night: 'تصبح على خير!',
};

const plain = (s) => String(s).replace(/[.!?！？。¡¿ ]/g, '').toLowerCase();

/** [sentence] is the entry's own sentence in [lang], [key] its English word, [word] the word as shown, [ar] the word in Arabic.
 *  '' when we have no correct Arabic for it. */
export function sentenceAr(lang, sentence, key, word, ar) {
  if (!sentence || lang === 'ar' || key.startsWith('letter ')) return '';
  if (plain(sentence) === plain(word)) return ar || '';
  const named = () => (ar ? `${demonstrative(ar)} ${ar}.` : '');
  if (THIS_IS[lang]?.test(sentence)) return named();
  // Italian says «È fieno.» for «this is hay» and «È caldo.» for «it is hot»: the listed keys go first
  return OTHER[key] || (lang === 'it' && sentence.startsWith('È ') ? named() : '');
}
