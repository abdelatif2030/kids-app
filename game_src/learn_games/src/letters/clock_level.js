// «الساعة كام؟» (development plan 2): the child hears «الساعة تلاتة» and taps the clock that shows it. Whole hours only:
// the half hours wait for recordings of the full sentence. The clock faces are drawn in code (kit/concepts3d.js, clk_1 .. clk_12).
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const HOUR_WORDS = ['واحدة', 'اتنين', 'تلاتة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'تمانية', 'تسعة', 'عشرة', 'حداشر', 'اتناشر'];
export const clockQ = (h) => `الساعة ${HOUR_WORDS[h - 1]}`;
const clock = (h) => ({ id: `clk_${h}`, kind: 'thing', thing: `clk_${h}` });
export const CLOCK_ITEMS = HOUR_WORDS.map((_, i) => {
  const h = i + 1;
  return { key: `clock:${h}`, tier: h % 3 === 0 ? 0 : h <= 6 ? 1 : 2, say: [clockQ(h)], make: ({ r, nOpt, pickLow }) => {
    const others = pickLow(HOUR_WORDS.map((__, k) => k + 1).filter((x) => x !== h), nOpt - 1);
    return { prompt: clockQ(h), answer: `clk_${h}`, options: shuffle([h, ...others].map(clock), r) };
  } };
});
