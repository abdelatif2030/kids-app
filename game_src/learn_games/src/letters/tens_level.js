// «العشرات والآحاد» (development plan 2.3), ages 7-8 who read: the parts of a number are WRITTEN and the child taps the number.
// Nothing is spoken before the answer, so no recording is needed. The swapped number (٣٤ / ٤٣) is one of the wrong choices.
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ar = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
export const tensText = (t) => (t === 1 ? 'عشرة واحدة' : t === 2 ? 'عشرتين' : `${ar(t)} عشرات`);
export const unitsText = (u) => (u === 1 ? 'واحد' : u === 2 ? 'اتنين' : `${ar(u)} آحاد`);

export const TENS_ITEMS = Array.from({ length: 89 }, (_, i) => i + 11).flatMap((n) => {
  const t = Math.floor(n / 10), u = n % 10;
  const texts = u ? [`${tensText(t)} و${unitsText(u)}`, `${unitsText(u)} و${tensText(t)}`] : [`${tensText(t)} بس`];
  return texts.map((prompt, k) => ({ key: `tens:${n}:${k}`, tier: k ? 2 : n < 40 ? 0 : 1, say: [], make: ({ r, nOpt, pickLow }) => {
    const wrong = [...new Set([u * 10 + t, n + 1, n - 1, n + 10, n - 10])].filter((x) => x !== n && x >= 1 && x <= 99);
    return { prompt, mute: true, answer: `n${n}`, options: shuffle([n, ...pickLow(wrong, nOpt - 1)].map((x) => ({ id: `n${x}`, kind: 'number', n: x })), r) };
  } }));
});
