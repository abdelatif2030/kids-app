// «الساعة كام؟» (development plan 2): the child hears «الساعة تلاتة» and taps the clock that shows it. Whole hours only:
// the half hours wait for recordings of the full sentence. The clock faces are drawn in code (kit/concepts3d.js, clk_1 .. clk_12).
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const HOUR_WORDS = ['واحدة', 'اتنين', 'تلاتة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'تمانية', 'تسعة', 'عشرة', 'حداشر', 'اتناشر'];
export const clockQ = (h) => `الساعة ${HOUR_WORDS[h - 1]}`;
export const halfQ = (h) => `${clockQ(h)} ونص`;
const clock = (id) => ({ id, kind: 'thing', thing: id });
const hourTier = (h) => (h % 3 === 0 ? 0 : h <= 6 ? 1 : 2);
const others = (pickLow, h, n) => pickLow(HOUR_WORDS.map((_, k) => k + 1).filter((x) => x !== h), n);
export const CLOCK_ITEMS = HOUR_WORDS.map((_, i) => {
  const h = i + 1;
  return { key: `clock:${h}`, tier: hourTier(h), say: [clockQ(h)], make: ({ r, nOpt, pickLow }) =>
    ({ prompt: clockQ(h), answer: `clk_${h}`, options: shuffle([h, ...others(pickLow, h, nOpt - 1)].map((x) => clock(`clk_${x}`)), r) }) };
});
// half past (the harder tier). The same hour on the hour is one of the wrong clocks, so the long hand matters.
export const HALF_ITEMS = HOUR_WORDS.map((_, i) => {
  const h = i + 1;
  return { key: `clock:${h}:30`, tier: 2, say: [halfQ(h)], make: ({ r, nOpt, pickLow }) => {
    const wrong = [clock(`clk_${h}`), ...others(pickLow, h, nOpt - 2).map((x) => clock(`clk_${x}_30`))].slice(0, nOpt - 1);
    return { prompt: halfQ(h), answer: `clk_${h}_30`, options: shuffle([clock(`clk_${h}_30`), ...wrong], r) };
  } };
});
// quarter past and quarter to. Their questions are asked only once their recordings are installed (levels.js filters on that).
export const quarterQ = (h) => `${clockQ(h)} وربع`;
export const toQuarterQ = (h) => `${clockQ(h)} إلا ربع`;
const quarter = (h, past) => {
  const prev = past ? h : h === 1 ? 12 : h - 1; // «إلا ربع» is shown after the hour before it
  const m = past ? 15 : 45;
  const q = past ? quarterQ(h) : toQuarterQ(h);
  return { key: `clock:${h}:${m}`, tier: 2, say: [q], make: ({ r, nOpt, pickLow }) => {
    const wrong = [clock(`clk_${h}`), clock(`clk_${h}_30`), ...others(pickLow, prev, nOpt).map((x) => clock(`clk_${x}_${m}`))].slice(0, nOpt - 1);
    return { prompt: q, answer: `clk_${prev}_${m}`, options: shuffle([clock(`clk_${prev}_${m}`), ...wrong], r) };
  } };
};
export const QUARTER_ITEMS = HOUR_WORDS.flatMap((_, i) => [quarter(i + 1, true), quarter(i + 1, false)]);
