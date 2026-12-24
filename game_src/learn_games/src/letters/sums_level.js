// «جدول الضرب» and «خد الباقي» (development plan 2.3 and 2.2), ages 7-8 who read: the question is only WRITTEN and the child taps
// the number, so no recording is needed.
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ar = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
const ask = (prompt, value, near) => ({ r, nOpt, pickLow }) => {
  const wrong = [...new Set(near)].filter((x) => x !== value && x >= 0 && x <= 100);
  return { prompt, mute: true, answer: `n${value}`, options: shuffle([value, ...pickLow(wrong, nOpt - 1)].map((n) => ({ id: `n${n}`, kind: 'number', n })), r) };
};
const item = (key, tier, prompt, value, near) => ({ key, tier, say: [], make: ask(prompt, value, near) });

export const TIMES_ITEMS = [2, 3, 4, 5, 10].flatMap((a) => Array.from({ length: 10 }, (_, i) => {
  const b = i + 1, v = a * b;
  return item(`times:${a}x${b}`, a === 2 || a === 10 || b <= 3 ? 0 : b <= 6 ? 1 : 2, `${ar(a)} × ${ar(b)} = ؟`, v, [v + a, v - a, v + 1, v - 1, a + b]);
}));

export const CHANGE_ITEMS = [5, 10, 20].flatMap((paid) => Array.from({ length: paid - 1 }, (_, i) => {
  const price = i + 1, rest = paid - price;
  return item(`change:${paid}-${price}`, paid === 5 ? 0 : paid === 10 ? 1 : 2, `معاك ${ar(paid)} جنيه واشتريت بـ${ar(price)}، الباقي كام؟`, rest, [rest + 1, rest - 1, price, rest + 2, paid + price]);
}));
