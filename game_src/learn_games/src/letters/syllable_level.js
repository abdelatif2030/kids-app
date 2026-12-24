// «المدود» and «التنوين» (development plan 1.1 and 1.4): the child hears one syllable and taps the one that is written the same.
// The wrong choices are the same letter with the other two marks first, so the vowel is what has to be heard. syllables.json holds, per
// letter, its three written syllables (from Instinct's 224 phonics list; only the rows marked ready there).
import DATA from './syllables.json' with { type: 'json' };
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tile = (ch) => ({ id: `syl:${ch}`, kind: 'letter', ch });

export const allSyllables = () => [...DATA.madd, ...DATA.tanween].flat();
export function syllableItems(kind, isVoiced) {
  return DATA[kind].flatMap((three, i) => three.filter((s) => isVoiced(s)).map((s) => ({
    key: `syl:${s}`, tier: kind === 'madd' ? (i < 14 ? 0 : 1) : (i < 14 ? 1 : 2), say: [s], make: ({ r, nOpt, pickLow }) => {
      const others = DATA[kind].filter((x) => x !== three).map((x) => x[three.indexOf(s)]);
      const wrong = [...three.filter((x) => x !== s), ...pickLow(others, nOpt)].slice(0, nOpt - 1);
      return { prompt: 'اسمع واختار', say: [s], reward: s, answer: `syl:${s}`, options: shuffle([s, ...wrong].map(tile), r) };
    } })));
}
