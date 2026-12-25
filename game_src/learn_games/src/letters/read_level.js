// «اقرا واختار» (development plan 1.3): the word is WRITTEN on the sign, with its vowel marks, and nothing is said. The child reads it and
// taps its picture; after the right answer the word is spoken (the recording it already has). Short words are the easy tier.
import { lookAlike } from './lookalikes.js';
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const letters = (w) => [...w].length;
const picture = (w) => ({ id: w.thing, kind: 'thing', thing: w.thing });

export function readItems(words, isVoiced) {
  // one word, one picture: a word or a picture that appears twice would give a round two right answers
  const seen = new Set();
  const list = words.filter((w) => {
    if (w.word.includes(' ') || !isVoiced(w.word) || seen.has(w.word) || seen.has(w.thing)) return false;
    seen.add(w.word); seen.add(w.thing);
    return true;
  });
  return list.map((w) => ({
    key: `read:${w.thing}`,
    tier: letters(w.word) <= 3 ? 0 : letters(w.word) === 4 ? 1 : 2,
    say: [w.word],
    make: ({ r, nOpt, pickLow }) => {
      // the wrong pictures start with other letters, so the first letter already helps a beginner
      const others = pickLow(list.filter((x) => x.word[0] !== w.word[0] && !lookAlike(x.thing, w.thing)), nOpt - 1);
      return { prompt: w.wd, mute: true, reward: w.word, answer: w.thing, options: shuffle([w, ...others].map(picture), r) };
    },
  }));
}
