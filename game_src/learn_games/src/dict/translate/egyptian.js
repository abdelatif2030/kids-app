// A small Egyptian-Arabic → Standard-Arabic rewrite, applied before the Arabic model (which was trained mostly on Standard
// Arabic). It is a word table with a few context rules, NOT a dialect translator: words it does not know pass through unchanged.

const PRONOUN_PERSON = {
  انا: 'أ', انت: 'ت', انتي: 'ت', انتى: 'ت', هو: 'ي', هي: 'ت', احنا: 'ن', هما: 'ي',
};

/** Alef/hamza forms and tashkeel folded away, so «إيه», «ايه» and «أيه» are one key. */
const fold = (w) => w.replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا');

// whole words (folded key → Standard Arabic)
const WORDS = {
  فين: 'أين', ليه: 'لماذا', ازاي: 'كيف', امتى: 'متى', امتي: 'متى', مين: 'من', استحمى: 'أستحم', استحمي: 'أستحم', اخويا: 'أخي', ابويا: 'أبي', امي: 'أمي', اروح: 'أذهب', نروح: 'نذهب', تروح: 'تذهب', يروح: 'يذهب', اشوف: 'أرى', نشوف: 'نرى', كام: 'كم', ازيك: 'كيف حالك', ازيكم: 'كيف حالكم',
  دلوقتي: 'الآن', دلوقت: 'الآن', النهارده: 'اليوم', النهاردة: 'اليوم', امبارح: 'أمس', بكره: 'غدا', بكرة: 'غدا', كمان: 'أيضا',
  شوية: 'قليلا', شويه: 'قليلا', كتير: 'كثيرا', كده: 'هكذا', كدا: 'هكذا', يلا: 'هيا', بص: 'انظر', بصي: 'انظري', ماشي: 'حسنا',
  ايوه: 'نعم', ايوا: 'نعم', اه: 'نعم', لأ: 'لا', لا: 'لا', عايزين: 'نريد', عاوزين: 'نريد',
  مية: 'ماء', ميه: 'ماء', المية: 'الماء', الميه: 'الماء', عيش: 'خبز', العيش: 'الخبز', لبن: 'حليب', اللبن: 'الحليب',
  فراخ: 'دجاج', الفراخ: 'الدجاج', عربية: 'سيارة', العربية: 'السيارة', عربيه: 'سيارة', العربيه: 'السيارة', عربيتي: 'سيارتي',
  اوضة: 'غرفة', اوضه: 'غرفة', الاوضة: 'الغرفة', اوضتي: 'غرفتي', شنطة: 'حقيبة', الشنطة: 'الحقيبة', شنطتي: 'حقيبتي',
  كوباية: 'كوب', الكوباية: 'الكوب', ترابيزة: 'طاولة', تربيزة: 'طاولة', الترابيزة: 'الطاولة', التربيزة: 'الطاولة',
  جنينة: 'حديقة', الجنينة: 'الحديقة', تلج: 'ثلج', التلج: 'الثلج', ازازة: 'زجاجة', جزمة: 'حذاء', جزمتي: 'حذائي',
  هدوم: 'ملابس', هدومي: 'ملابسي', حاجة: 'شيء', حاجه: 'شيء', بطن: 'بطن', سناني: 'أسناني', ايدي: 'يدي', رجلي: 'رجلي', مناخيري: 'أنفي',
  ودني: 'أذني', دماغي: 'رأسي', تيتة: 'جدتي', تيته: 'جدتي', جدو: 'جدي', عمو: 'عمي', طنط: 'خالتي', نونو: 'طفل صغير',
  جعان: 'جائع', جعانة: 'جائعة', عطشان: 'عطشان', زعلان: 'حزين', زعلانة: 'حزينة', مبسوط: 'سعيد', مبسوطة: 'سعيدة', فرحان: 'سعيد',
  فرحانة: 'سعيدة', عيان: 'مريض', عيانة: 'مريضة', تعبان: 'متعب', تعبانة: 'متعبة', خايف: 'خائف', خايفة: 'خائفة', سقعان: 'بردان',
  اوي: 'جدا', خالص: 'جدا', وحش: 'سيئ', وحشة: 'سيئة', حلو: 'جميل', حلوة: 'جميلة', حلوه: 'جميلة',
  كورة: 'كرة', الكورة: 'الكرة', بالكورة: 'بالكرة', ضلمة: 'ظلام', الضلمة: 'الظلام', سما: 'سماء', السما: 'السماء', زرقا: 'زرقاء',
  حمرا: 'حمراء', خضرا: 'خضراء', صفرا: 'صفراء', بيضا: 'بيضاء', سودا: 'سوداء', اتكسرت: 'انكسرت', اتكسر: 'انكسر', الطيارة: 'الطائرة', طيارة: 'طائرة',
  عجلة: 'دراجة', العجلة: 'الدراجة', عجلتي: 'دراجتي', قطتي: 'قطتي', مراية: 'مرآة', شباك: 'نافذة', الشباك: 'النافذة', مركب: 'قارب', سمكة: 'سمكة',
  بتوجعني: 'تؤلمني', بيوجعني: 'يؤلمني', وحشتني: 'اشتقت إليك', وحشتيني: 'اشتقت إليك', عشان: 'لأن', علشان: 'لأن',
};

// present tense «ب…» and future «ه…» of everyday child verbs: folded stem → [present 'أ' form, …]
const VERBS = {
  حب: 'حب', لعب: 'لعب', اكل: 'آكل', شرب: 'شرب', نام: 'نام', رسم: 'رسم', قرا: 'قرأ', قرأ: 'قرأ', كتب: 'كتب', جري: 'جري',
  روح: 'ذهب', ذاكر: 'ذاكر', غني: 'غني', ضحك: 'ضحك', عيط: 'بكي', شوف: 'رى', اعمل: 'عمل', عمل: 'عمل', طير: 'طير', سبح: 'سبح',
  عوم: 'سبح', طبخ: 'طبخ', فتح: 'فتح', قفل: 'أغلق', لبس: 'لبس', غسل: 'غسل', ساعد: 'ساعد', فهم: 'فهم', عرف: 'عرف', ركب: 'ركب', نط: 'قفز', خاف: 'خاف',
};
const EAT = { أ: 'آكل', ت: 'تأكل', ي: 'يأكل', ن: 'نأكل' };
const verbForm = (person, stem) => (stem === 'آكل' ? EAT[person] : stem === 'رى' ? { أ: 'أرى', ت: 'ترى', ي: 'يرى', ن: 'نرى' }[person] : person + stem);

/** «بحب» → أحب, «بتلعب» → تلعب, «هروح» → سأذهب; null when the word is not one of the known verbs. */
function verb(key) {
  const m = /^(ب|ه|ح)(ت|ي|ن|ا)?(.+)$/.exec(key);
  if (!m) return null;
  const [, mark, pre, rest] = m;
  // «بلعب» has no person letter (= I); «بتلعب» / «بيلعب» / «بنلعب» do
  const tries = pre ? [[pre === 'ا' ? 'أ' : pre, rest], ['أ', pre + rest]] : [['أ', rest]];
  for (const [person, stem] of tries) {
    if (Object.prototype.hasOwnProperty.call(VERBS, stem)) return (mark === 'ب' ? '' : 'س') + verbForm(person, VERBS[stem]);
  }
  return null;
}

const DEMONSTRATIVE = { دي: 'هذه', ده: 'هذا', دا: 'هذا', دى: 'هذه', دول: 'هؤلاء' };
const WANT = /^(عاوز|عايز)(ة|ه)?$/;

// fixed expressions, replaced before the word-by-word pass
const PHRASES = [
  // «الكورة بتاعتي» (my ball): the model does not know «بتاع»
  [/(?<![\u0621-\u064A])(?:ده|دا|دي) بتاع(?:ي|تي)(?![\u0621-\u064A])/g, 'هذا لي'],
  [/(?<![\u0621-\u064A])(?:ده|دا|دي) بتاع(?:ك|تك)(?![\u0621-\u064A])/g, 'هذا لك'],
  [/(?<![\u0621-\u064A])بتاعتي(?![\u0621-\u064A])/g, 'الخاصة بي'],
  [/(?<![\u0621-\u064A])بتاعي(?![\u0621-\u064A])/g, 'الخاص بي'],
  [/(?<![\u0621-\u064A])بتاعتك(?![\u0621-\u064A])/g, 'الخاصة بك'],
  [/(?<![\u0621-\u064A])بتاعك(?![\u0621-\u064A])/g, 'الخاص بك'],
  [/(?<![\u0621-\u064A])بتاعته(?![\u0621-\u064A])/g, 'الخاصة به'],
  [/(?<![\u0621-\u064A])بتاعه(?![\u0621-\u064A])/g, 'الخاص به'],
  [/(?<![\u0621-\u064A])بتاعتها(?![\u0621-\u064A])/g, 'الخاصة بها'],
  [/(?<![\u0621-\u064A])بتاعها(?![\u0621-\u064A])/g, 'الخاص بها'],
  [/(?<![\u0621-\u064A])بتاعتنا(?![\u0621-\u064A])/g, 'الخاصة بنا'],
  [/(?<![\u0621-\u064A])بتاعنا(?![\u0621-\u064A])/g, 'الخاص بنا'],
  [/(?<![\u0621-\u064A])بتوعي(?![\u0621-\u064A])/g, 'الخاصة بي'],
  [/تصبح(?:ي|وا)? على خير/g, 'ليلة سعيدة'], [/صباح الفل/g, 'صباح الخير'], [/(?:[أا]عمل|[أا]روح) (?:بيبي|حمام)(?![\u0621-\u064A])/g, 'أتبول'], [/(?:[أا]نا )?مش عارف(?:ة|ه)?(?![\u0621-\u064A])/g, 'لا أعرف'], [/(?:[أا]نا )?مش فاهم(?:ة|ه)?(?![\u0621-\u064A])/g, 'لا أفهم'], [/عامل(?:ة)? [إأا]يه/g, 'كيف حالك'],
  [/(?:انت |إنت )?اسمك [إأا]يه/g, 'ما اسمك'], [/(^| )[إأا]يه (ده|دا)(?![\u0621-\u064A])/g, '$1ما هذا'], [/(^| )[إأا]يه دي(?![\u0621-\u064A])/g, '$1ما هذه'],
  [/(?:[أا]نا )?عندي (\S+) سنين/g, 'عمري $1 سنوات'],
];

export function rewriteEgyptian(input) {
  for (const [re, to] of PHRASES) input = String(input || '').replace(re, to);
  // split words from punctuation, keeping both
  const parts = String(input || '').match(/[\u0621-\u065F\u066E-\u06D3]+|\s+|[^\s\u0621-\u065F\u066E-\u06D3]+/g) || [];
  const words = [];
  for (const p of parts) if (!/^\s+$/.test(p)) words.push({ raw: p, key: fold(p), ar: /[\u0621-\u064A]/.test(p), out: null });

  let person = 'أ';
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (!w.ar) continue;
    const next = words[i + 1];
    if (PRONOUN_PERSON[w.key]) person = PRONOUN_PERSON[w.key];
    if (w.key === 'احنا') w.out = 'نحن';
    else if (w.key === 'هما') w.out = 'هم';
    else if (w.key === 'انتي' || w.key === 'انتى') w.out = 'أنت';
    else if (WANT.test(w.key)) {
      w.out = `${person}ريد`;
      // «عاوز أطير» → «أريد أن أطير»
      if (next && next.ar && /^[أاتينآ]/.test(next.raw) && !/^ال/.test(next.raw)) w.out += ' أن';
    } else if (w.key === 'نفسي' && next && next.ar && /^[أا]/.test(next.raw) && !/^ال/.test(next.raw)) w.out = 'أتمنى أن';
    else if (w.key === 'مش') {
      if (next && WANT.test(next.key)) { w.out = 'لا'; }
      else if (next && verb(next.key)) w.out = 'لا';
      else w.out = person === 'أ' && words[i - 1]?.key === 'انا' ? 'لست' : 'ليس';
    } else if (DEMONSTRATIVE[w.key]) {
      const prev = words[i - 1];
      // «القطة دي» → «هذه القطة»; «ده كلب» → «هذا كلب»
      if (prev && prev.ar && /^ال/.test(prev.key) && !prev.moved) {
        prev.out = `${DEMONSTRATIVE[w.key]} ${prev.out || prev.raw}`;
        prev.moved = true;
        w.out = '';
      } else w.out = DEMONSTRATIVE[w.key];
    } else if ((w.key === 'العربية' || w.key === 'العربيه') && words[i - 1] && /^(و|بال)?(ال)?لغة$/.test(words[i - 1].key)) {
      // «اللغة العربية» is the Arabic language, not a car
    } else if ((w.key === 'عشان' || w.key === 'علشان') && next && next.ar && /^[أا]/.test(next.raw) && !/^ال/.test(next.raw) && !PRONOUN_PERSON[next.key]) {
      w.out = 'لكي';
    } else if (w.key === 'ايه') {
      const prev = words[i - 1];
      if (prev && (prev.out === 'هذا' || prev.out === 'هذه')) { prev.out = `ما ${prev.out}`; w.out = ''; }
      else w.out = 'ماذا';
    } else if (w.key === 'قوي' && words[i - 1] && WORDS[words[i - 1].key]) w.out = 'جدا';
    else if (Object.prototype.hasOwnProperty.call(WORDS, w.key)) w.out = WORDS[w.key];
    else if (w.key[0] === 'و' && Object.prototype.hasOwnProperty.call(WORDS, w.key.slice(1))) w.out = `و${WORDS[w.key.slice(1)]}`;
    else {
      const v = verb(w.key);
      if (v) w.out = v;
    }
  }

  // question words that Egyptian puts at the END go to the front: «القطة فين؟» → «أين القطة؟»
  const real = words.filter((w) => w.ar && w.out !== '');
  const last = real[real.length - 1];
  if (real.length > 1 && last && ['فين', 'ليه', 'امتى', 'امتي', 'ازاي'].includes(last.key)) {
    real[0].out = `${last.out} ${real[0].out || real[0].raw}`;
    last.out = '';
  }

  let n = 0;
  return parts.map((p) => {
    if (/^\s+$/.test(p)) return p;
    const w = words[n++];
    return w.out === null ? w.raw : w.out;
  }).join('').replace(/((?:أ|ن|ت|ي|سأ|سن|ست|سي)ذهب) (?=ال)/g, '$1 إلى ').replace(/\s+/g, ' ').replace(/ ([؟?!.,،])/g, '$1').trim();
}
