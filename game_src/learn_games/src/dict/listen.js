// What can be heard of a translated or typed sentence (owner 2026-12-25): its own recording, else its words one after the other when EVERY
// word has a recording, else nothing. Never the device voice. Pure (tested in test/dictionary_sentences.test.js).

const PUNCT = /[.!?,;:"«»“”„…¡¿()[\]{}。、！？，；：（）《》؟؛،]+/g;
const HAN = /^[\u3400-\u9FFF]+$/;

/** Chinese has no spaces: cut into the longest dictionary words that have a clip; null when a part is left over. */
function cutChinese(text, words, has) {
  const out = [];
  for (let i = 0; i < text.length;) {
    let found = '';
    for (let j = text.length; j > i && !found; j--) { const w = text.slice(i, j); if (words.has(w) && has(w)) found = w; }
    if (!found) return null;
    out.push(found);
    i += found.length;
  }
  return out;
}

/**
 * The clips that say [text] in [lang], in order: [text] itself, or every word of it. null = nothing to play. [has](t, lang) says whether a
 * recording of exactly [t] exists; [zhWords] are the dictionary's Chinese words (only those may cut a Chinese sentence).
 */
export function clipsFor(text, lang, has, zhWords = new Set()) {
  const t = String(text || '').trim();
  if (!t) return null;
  if (has(t, lang)) return { parts: [t], byWords: false };
  const words = t.replace(PUNCT, ' ').split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  const parts = [];
  for (const w of words) {
    if (lang === 'zh' && HAN.test(w)) {
      const cut = cutChinese(w, zhWords, (x) => has(x, lang));
      if (!cut) return null;
      parts.push(...cut);
      continue;
    }
    const low = w.toLowerCase();
    const found = [w, low, low.charAt(0).toUpperCase() + low.slice(1)].find((x) => has(x, lang));
    if (!found) return null;
    parts.push(found);
  }
  return { parts, byWords: true };
}
