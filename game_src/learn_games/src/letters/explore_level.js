// «المس واسمع» (development plan 4.2), for the youngest: big pictures and NO wrong answer. Whatever the child touches is right and
// its word is said (an existing recording). Nothing is asked aloud and nothing is measured: touching is not knowing, so the
// parent report gets no skill event from this level.
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const EXPLORE_PROMPT = 'المس أي صورة';

export function exploreItems(words, isVoiced) {
  const seen = new Set();
  const list = words.filter((w) => {
    if (w.word.includes(' ') || !isVoiced(w.word) || seen.has(w.word) || seen.has(w.thing)) return false;
    seen.add(w.word); seen.add(w.thing);
    return true;
  });
  return list.map((w) => ({
    key: `touch:${w.thing}`,
    tier: w.age <= 3 ? 0 : w.age === 4 ? 1 : 2,
    say: [w.word],
    make: ({ r, pickLow }) => {
      const shown = shuffle([w, ...pickLow(list.filter((x) => x !== w), 1)], r); // two big pictures
      return { prompt: EXPLORE_PROMPT, mute: true, any: true, answer: shown[0].thing, reward: shown[0].word,
        words: Object.fromEntries(shown.map((x) => [x.thing, x.word])), options: shown.map((x) => ({ id: x.thing, kind: 'thing', thing: x.thing })) };
    },
  }));
}
