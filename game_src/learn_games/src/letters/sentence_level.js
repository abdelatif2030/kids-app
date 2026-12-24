// «اقرا الجملة» (development plan 1.3, second step): a short sentence is only WRITTEN («فين اللي بنشرب فيه؟»). The child reads it and
// taps the picture; after the right answer the sentence is spoken (the recording it already has). The sentences and their one right
// picture are the topic facts, so nothing new is recorded. The wrong pictures come from the same topic, where the fact is unambiguous.
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const picture = (thing) => ({ id: thing, kind: 'thing', thing });

export function sentenceItems(facts, picks, isVoiced) {
  const seen = new Set();
  const out = [];
  for (const [topic, list] of Object.entries(facts)) {
    for (const [q, thing] of list) {
      if (seen.has(q) || !isVoiced(q) || q.length > 40) continue;
      seen.add(q);
      out.push({ key: `sent:${q}`, tier: q.length <= 18 ? 0 : q.length <= 26 ? 1 : 2, say: [q], make: ({ r, nOpt, pickLow }) => {
        const wrong = pickLow(picks[topic].items.map((x) => x.thing).filter((x) => x !== thing), nOpt - 1);
        return { prompt: q, mute: true, reward: q, answer: thing, options: shuffle([thing, ...wrong].map(picture), r) };
      } });
    }
  }
  return out;
}
