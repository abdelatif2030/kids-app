// «الفلوس والضِّعف» (development plan 2.2 and 2.3): find the note that is asked for, or the number that is twice another.
// The notes are our own drawings (a colour and a number), not copies of real banknotes.
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const NOTES = [{ v: 1, q: 'فين الجنيه؟' }, { v: 5, q: 'فين الخمسة جنيه؟' }, { v: 10, q: 'فين العشرة جنيه؟' }, { v: 20, q: 'فين العشرين جنيه؟' }];
const DOUBLE_WORDS = ['واحد', 'اتنين', 'تلاتة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'تمانية', 'تسعة', 'عشرة'];
export const doubleQ = (k) => `ضعف ${DOUBLE_WORDS[k - 1]} كام؟`;
const note = (v) => ({ id: `note_${v}`, kind: 'thing', thing: `note_${v}` });
const num = (n) => ({ id: `n${n}`, kind: 'number', n });

export const MONEY_ITEMS = [
  ...NOTES.map(({ v, q }) => ({ key: `money:${v}`, tier: v <= 5 ? 0 : 1, say: [q], make: ({ r, nOpt, pickLow }) =>
    ({ prompt: q, answer: `note_${v}`, options: shuffle([v, ...pickLow(NOTES.map((x) => x.v).filter((x) => x !== v), nOpt - 1)].map(note), r) }) })),
  ...DOUBLE_WORDS.map((_, i) => {
    const k = i + 1;
    return { key: `double:${k}`, tier: k <= 5 ? 1 : 2, say: [doubleQ(k)], make: ({ r, nOpt, pickLow }) => {
      const wrong = [...new Set([k, 2 * k - 1, 2 * k + 1, 2 * k + 2])].filter((x) => x !== 2 * k);
      return { prompt: doubleQ(k), answer: `n${2 * k}`, options: shuffle([2 * k, ...pickLow(wrong, nOpt - 1)].map(num), r) };
    } };
  }),
];
