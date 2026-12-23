// «الحركات» (development plan 1.1): every one of the 28 letters with fatha, damma and kasra. Two kinds of round, both asked with the
// already recorded sentence «فين حرف ... اللي عليه فتحة؟»: the same letter with different marks, or different letters with the same mark.
// No isolated letter sounds are played (those clips wait for the owner's listening approval).
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function harakatItems({ letters, harakat, harakaQ }) {
  // alef takes its hamza under it for a kasra (إِ, never أِ)
  const write = (l, h) => (l.ch === 'أ' && h.id === 'kasra' ? 'إ' : l.ch) + h.mark;
  const out = [];
  letters.forEach((l, i) => {
    const letterTier = i < 8 ? 0 : i < 16 ? 1 : 2;
    for (const h of harakat.slice(0, 3)) {
      const q = harakaQ(l, h);
      out.push({ key: `hk:mark:${l.id}:${h.id}`, tier: letterTier, say: [q], make: ({ r, nOpt }) => {
        const marks = nOpt >= 4 ? harakat : harakat.slice(0, 3);
        return { prompt: q, answer: `h${h.id}`, options: shuffle(marks.map((m) => ({ id: `h${m.id}`, kind: 'letter', ch: write(l, m) })), r) };
      } });
      out.push({ key: `hk:letter:${l.id}:${h.id}`, tier: letterTier, say: [q], make: ({ r, nOpt, pickLow }) => {
        const others = pickLow(letters.filter((x) => x.id !== l.id), nOpt - 1);
        return { prompt: q, answer: l.id, options: shuffle([l, ...others].map((x) => ({ id: x.id, kind: 'letter', ch: write(x, h) })), r) };
      } });
    }
  });
  return out;
}
