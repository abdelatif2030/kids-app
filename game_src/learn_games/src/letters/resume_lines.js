// «أهلاً بيك تاني»: the card shown when the child comes back after playing: continue after the last level, or start again.
// One row per language a child can learn (a missing row crashed the Italian world). Pure text, no DOM.
/** [title, question (spoken once recorded), last time, continue, start again, choose] for [lang]; [last] and [next] are level names. */
export function resumeLines(lang, last, next) {
  const all = {
    ar: ['أهلاً بيك تاني!', 'إيه رأيك تكمّل من مكان ما كنت واقف، ولا تبدأ من الأول؟', `آخر مرة لعبت: ${last}`, `▶ كمّل: ${next}`, '↺ ابدأ من الأول', 'هاختار مستوى'],
    en: ['Welcome back!', 'How about continuing where you stopped, or starting from the beginning?', `Last time: ${last}`, `▶ Continue: ${next}`, '↺ Start from the beginning', 'Choose a level'],
    de: ['Willkommen zurück!', 'Möchtest du dort weitermachen, wo du aufgehört hast, oder von vorne anfangen?', `Letztes Mal: ${last}`, `▶ Weiter: ${next}`, '↺ Von vorne anfangen', 'Level auswählen'],
    fr: ['Bon retour !', "Tu veux continuer là où tu t'es arrêté, ou recommencer depuis le début ?", `La dernière fois : ${last}`, `▶ Continuer : ${next}`, '↺ Recommencer depuis le début', 'Choisir un niveau'],
    it: ['Che bello rivederti!', 'Vuoi continuare da dove eravamo, o ricominciare dall’inizio?', `L’ultima volta: ${last}`, `▶ Continua: ${next}`, '↺ Ricomincia dall’inizio', 'Scegli un livello'],
    zh: ['欢迎回来！', '从上次的地方继续，还是重新开始？', `上次：${last}`, `▶ 继续：${next}`, '↺ 重新开始', '选一个关卡'],
  };
  return all[lang] || all.ar;
}
