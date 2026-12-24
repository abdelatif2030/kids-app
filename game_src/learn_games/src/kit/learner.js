// What the game remembers about one child so that it can help, not judge (pure rules, no DOM; kept in the game's own save
// on the device, never shown as a score, and nothing is ever taken away):
//   * difficulty that follows the child: after a set, mostly right at the first try = one step harder, often missed = one
//     step easier, in between = drift back to the child's own age;
//   * gentle review: what was missed comes back in a later set, until it is answered at the first try.

export const EASIEST = -2; // at most two "years" easier than the child's age
export const HARDEST = 1;  // at most one harder
export const MIN_ANSWERS = 4; // fewer answers say nothing
export const DUE_MAX = 12; // missed things remembered per game

/** The new offset after a set of [total] questions with [firstTry] of them right at the first try. */
export function nextOffset(offset, firstTry, total) {
  const o = Math.max(EASIEST, Math.min(HARDEST, Math.round(Number(offset) || 0)));
  if (!(total >= MIN_ANSWERS)) return o;
  const ratio = firstTry / total;
  if (ratio >= 0.85) return Math.min(HARDEST, o + 1);
  if (ratio <= 0.5) return Math.max(EASIEST, o - 1);
  return o - Math.sign(o);
}

/** The age whose level of difficulty the child gets now (1 to 8). */
export function levelAge(age, offset) {
  const a = Math.max(1, Math.min(8, Math.round(Number(age) || 5)));
  return Math.max(1, Math.min(8, a + Math.max(EASIEST, Math.min(HARDEST, Math.round(Number(offset) || 0)))));
}

/** The list of missed things after one answer about [key]: a miss adds it, a first-try right answer clears it. */
export function noteAnswer(due, key, firstTryRight) {
  const list = Array.isArray(due) ? due.filter((x) => typeof x === 'string') : [];
  if (key === null || key === undefined || key === '') return list;
  const k = String(key);
  if (firstTryRight) return list.filter((x) => x !== k);
  if (list.includes(k)) return list;
  return [...list, k].slice(-DUE_MAX);
}

/**
 * [targets] (ids, one per round) with up to [max] missed ones brought back, in the 2nd and 4th rounds (never first, so a set
 * does not start with something hard). Only things in [allowed] (this age's pool) come back; the length never changes and no
 * two neighbouring rounds ask the same thing.
 */
export function bringDue(targets, due, allowed, max = 2) {
  const out = [...targets];
  const ok = new Set(allowed);
  const back = (Array.isArray(due) ? due : []).filter((x) => ok.has(x) && !out.includes(x)).slice(0, max);
  let slot = 1;
  for (const id of back) {
    while (slot < out.length && (out[slot - 1] === id || out[slot + 1] === id)) slot++;
    if (slot >= out.length) break;
    out[slot] = id;
    slot += 2;
  }
  return out;
}
