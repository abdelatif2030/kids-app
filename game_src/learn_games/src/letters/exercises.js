// Exercises that take more than one tap (pure rules, no DOM). A level is mostly «listen and pick»; these add variety:
//   * build: the letters of a word, tapped in order («ركّب كلمة …», Arabic and the Latin-script languages);
//   * order: numbers from small to big, or letters in the order of the alphabet;
//   * match: each picture with the letter it starts with (two pairs);
//   * missing: a word with one letter hidden, tap the letter that belongs in the gap (a one-tap round);
//   * memory: pictures turned face down, find the two that are the same (turning over two different ones is no mistake).
// A wrong tap never takes anything away: what is already built or matched stays. A round keeps the `key` of the round it
// replaces (the same word, number or letter is in it), so the game's memory of what the child met stays true.

export const BUILD_MIN = 3;
export const BUILD_MAX = 4; // four tiles is what fits a phone held sideways with big letters

export const isExercise = (round) => !!(round && (round.seq || round.pairs || round.memory));

export const MISSING_MAX = 6; // letter boxes that fit a phone held upright
const ALEFS = new Set(['ا', 'أ', 'إ', 'آ']); // too alike to be fair choices for each other

/** The letters of a word that can have one hidden: 3 to 6 letters, nothing else. */
export function missingLetters(word) {
  const chars = [...String(word || '')];
  if (chars.length < BUILD_MIN || chars.length > MISSING_MAX) return null;
  return chars.every((c) => /\p{L}/u.test(c)) ? chars : null;
}

/**
 * A missing-letter round: [chars] with chars[at] hidden; [nOpt] choices, the wrong ones from [alphabet] and never a letter
 * the word already has. [tile](ch, id) makes one choice.
 */
export function missingRound(chars, at, nOpt, alphabet, tile, r, extra) {
  const right = chars[at];
  const upper = right !== right.toLowerCase();
  const taken = new Set(chars.map((c) => c.toLowerCase()));
  const pool = scramble([...alphabet].filter((c) => !taken.has(c.toLowerCase()) && !(ALEFS.has(c) && ALEFS.has(right))), r).slice(0, nOpt - 1);
  const options = [right, ...pool.map((c) => (upper ? c.toUpperCase() : c))].map((c, i) => tile(c, `G${i}`));
  return { ...extra, boxes: [...chars], blank: at, answer: options[0].id, options: scramble(options, r) };
}

/** A memory round: every thing of [things] twice, face down and mixed. [card](thing, id) makes one. */
export function memoryRound(things, card, r, extra) {
  const cards = things.flatMap((t, i) => [card(t, `M${i}a`), card(t, `M${i}b`)]);
  return { ...extra, memory: things.map((_, i) => [`M${i}a`, `M${i}b`]), answer: 'M0a', options: scramble(cards, r) };
}

/** The letters of a word that can be built: 3 or 4 different letters, nothing else (no spaces, signs or vowel marks). */
export function buildLetters(word) {
  const chars = [...String(word || '')];
  if (chars.length < BUILD_MIN || chars.length > BUILD_MAX) return null;
  if (!chars.every((c) => /\p{L}/u.test(c))) return null;
  if (new Set(chars.map((c) => c.toLowerCase())).size !== chars.length) return null;
  return chars;
}

/** The word without its article («der Hund» -> «Hund», «l'agnello» -> «agnello»): the noun is what gets built. */
export const bareWord = (text) => String(text || '').replace(/^(?:(?:der|die|das|le|la|les|il|lo|gli|i|un|une) |l['’])/i, '');

/** What a tile stands for in a sequence: its letter or its number. */
export const valueOf = (option) => (option.kind === 'number' ? option.n : option.ch);

/** [list] shuffled so that it is not already in the right order. */
export function scramble(list, r) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  if (out.length > 1 && out.every((x, i) => x === list[i])) out.push(out.shift());
  return out;
}

/** A sequence round: tap [values] in this order. [tile](value, i) makes the option of one value. */
export function sequenceRound(values, tile, r, extra) {
  const tiles = values.map(tile);
  return { ...extra, seq: [...values], answer: tiles[0].id, options: scramble(tiles, r) };
}

/**
 * A matching round: [pairs] = [[first option, second option], ...]. The firsts stand in the back row, the seconds in the
 * front row, and never straight in front of their partner.
 */
export function matchRound(pairs, r, extra) {
  const backs = scramble(pairs.map((p) => p[0]), r);
  let fronts = scramble(pairs.map((p) => p[1]), r);
  const partner = (a) => pairs.find((p) => p[0] === a)[1];
  for (let t = 0; t < pairs.length && backs.some((a, i) => partner(a) === fronts[i]); t++) fronts = [...fronts.slice(1), fronts[0]];
  const options = backs.flatMap((a, i) => [a, fronts[i]]);
  return { ...extra, pairs: pairs.map(([a, b]) => [a.id, b.id]), answer: pairs[0][0].id, options };
}

export const startState = () => ({ done: 0, sel: null, taken: [] });

/**
 * One tap in an exercise; changes [state]. Returns {type: 'wrong'|'select'|'step'|'done', take: [ids that leave]}, or null
 * for a tap on something already used.
 */
export function exerciseTap(round, state, id) {
  const option = round.options.find((o) => o.id === id);
  if (!option || state.taken.includes(id)) return null;
  if (round.memory) {
    if (state.sel === null) { state.sel = id; return { type: 'select', take: [] }; }
    if (state.sel === id) return null; // the same card again
    const first = state.sel;
    state.sel = null;
    if (!round.memory.some((p) => p.includes(first) && p.includes(id))) return { type: 'miss', take: [first, id] }; // not a mistake: they just turn back
    state.taken.push(first, id);
    state.done++;
    return { type: state.done === round.memory.length ? 'done' : 'step', take: [first, id] };
  }
  if (round.seq) {
    if (valueOf(option) !== round.seq[state.done]) return { type: 'wrong', take: [] };
    state.done++;
    state.taken.push(id);
    return { type: state.done === round.seq.length ? 'done' : 'step', take: [id] };
  }
  if (state.sel === null) { state.sel = id; return { type: 'select', take: [] }; }
  if (state.sel === id) { state.sel = null; return { type: 'select', take: [] }; }
  const pair = round.pairs.find((p) => p.includes(state.sel));
  if (!pair.includes(id)) {
    // two things of the same row: the child changed their mind, not a mistake
    const row = (x) => round.pairs.findIndex((p) => p[0] === x) >= 0;
    if (row(id) === row(state.sel)) { state.sel = id; return { type: 'select', take: [] }; }
    state.sel = null;
    return { type: 'wrong', take: [] };
  }
  const take = [state.sel, id];
  state.sel = null;
  state.taken.push(...take);
  state.done++;
  return { type: state.done === round.pairs.length ? 'done' : 'step', take };
}

/** The tile that should be tapped next (it glows after misses). */
export function exerciseHint(round, state) {
  if (round.memory) {
    if (state.sel !== null) return round.memory.find((p) => p.includes(state.sel)).find((x) => x !== state.sel);
    const left = round.memory.find((p) => !state.taken.includes(p[0]));
    return left ? left[0] : null;
  }
  if (round.seq) {
    const t = round.options.find((o) => !state.taken.includes(o.id) && valueOf(o) === round.seq[state.done]);
    return t ? t.id : null;
  }
  if (state.sel !== null) {
    const pair = round.pairs.find((p) => p.includes(state.sel));
    return pair.find((x) => x !== state.sel);
  }
  const open = round.pairs.find((p) => !state.taken.includes(p[0]));
  return open ? open[0] : null;
}
