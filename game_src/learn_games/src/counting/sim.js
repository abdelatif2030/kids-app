// «الحساب والعدّ» rules (pure). A market stall with a tray of apples and a basket.
//  • "give" rounds: the app says "get me three apples"; each apple the child taps hops into the basket and is counted
//    out loud (one to one counting); at the number asked the round is done.
//  • "count" rounds (ages 5-6): some apples sit in the basket and the app asks "how many apples?"; the child taps the
//    number card. A wrong card only wobbles ("count with me": the apples are counted aloud); after two misses the right
//    card glows.
//  • "add" / "sub" rounds (ages 5-8): "two plus three equals how many?" — two groups of apples sit on the table and the app
//    says the numbers with the words «زائد»/«ناقص»/«يساوي» (all recorded clips that already exist); for a subtraction
//    some of the apples leave. The child taps the number card. A wrong card only wobbles and the apples are counted aloud
//    (the groups joined, or what is left); after two misses the right card glows. Age 5 stays within 10, ages 6-8 within 20.
// Ages: 4 → numbers 1-3 (all give), 5 → up to 6, 6 → up to 10. Eight rounds; skills 'counting' (give/count), 'addition',
// 'subtraction'; one event per round. Ages 1-4 never see the sum rounds.
import { rng } from '../maze/sim.js';
import { NUMBERS } from '../kit/words.js';

export const ROUNDS = 8;
export const maxFor = (age) => (age <= 4 ? 3 : age === 5 ? 6 : 10);
/** Counting what is in the basket goes higher: up to twenty for the oldest. */
export const maxCountFor = (age) => (age <= 4 ? 3 : age === 5 ? 6 : 20);
const COUNT_ROUNDS = (age) => (age <= 4 ? [] : age === 5 ? [1, 3] : [1, 3, 4]);

export function askText(n) {
  if (n === 1) return 'هات تفاحة واحدة';
  if (n === 2) return 'هات تفاحتين';
  return `هات ${NUM[n]} تفاحات`;
}
export const COUNT_Q = 'كام تفاحة؟';
export const NUM = ['', ...NUMBERS.slice(0, 20).map((x) => x[0])]; // 1-20 (the number words that have recorded clips)

/** The largest result of a sum / difference: ten for a five-year-old, twenty for six to eight. */
export const maxSumFor = (age) => (age <= 5 ? 10 : 20);
export const hasSums = (age) => age >= 5;
export const OP = { add: 'زائد', sub: 'ناقص', eq: 'يساوي', q: 'كام؟' };
/** The sentence as a list of recorded clips, in order (each item is one clip that already exists). */
export function sumClips(c) {
  if (c.mode === 'add') return [NUM[c.a], OP.add, NUM[c.b], OP.eq, OP.q];
  return [NUM[c.a], OP.sub, NUM[c.b], OP.eq, OP.q];
}
export function sumText(c) { return `${NUM[c.a]} ${c.mode === 'add' ? '+' : '−'} ${NUM[c.b]} = ؟`; }
const MODES_5PLUS = ['give', 'count', 'give', 'count', 'add', 'sub', 'add', 'sub'];
// seven and eight (2026-12-17): one give and one count, then three additions and three subtractions
const MODES_7PLUS = ['give', 'count', 'add', 'sub', 'add', 'sub', 'add', 'sub'];

function pickSum(mode, age, r, prev) {
  const cap = maxSumFor(age);
  const older = age >= 7;
  for (let t = 0; t < 60; t++) {
    let a, b;
    if (mode === 'add') {
      const hi = Math.min(10, cap - 1);
      a = 1 + Math.floor(r() * hi);
      b = 1 + Math.floor(r() * hi);
      if (a + b > cap) continue;
      if (older && t < 40 && a + b <= 10) continue; // seven and eight: mostly the sums that cross ten
    } else {
      a = 2 + Math.floor(r() * (cap - 1));
      b = 1 + Math.floor(r() * (a - 1));
      if (older && t < 40 && a <= 10) continue;
    }
    if (prev && prev.a === a && prev.b === b) continue;
    return { a, b, n: mode === 'add' ? a + b : a - b };
  }
  return mode === 'add' ? { a: 2, b: 3, n: 5 } : { a: 5, b: 2, n: 3 };
}

export function makeRounds(age, seed) {
  const r = rng(seed);
  const out = [];
  const modes = COUNT_ROUNDS(age);
  if (hasSums(age)) {
    let prev;
    for (let i = 0; i < ROUNDS; i++) {
      const mode = (age >= 7 ? MODES_7PLUS : MODES_5PLUS)[i];
      if (mode === 'add' || mode === 'sub') { const x = pickSum(mode, age, r, prev); prev = x; out.push({ mode, ...x }); continue; }
      const max = mode === 'count' ? maxCountFor(age) : maxFor(age);
      let n, tries = 0;
      do { n = 1 + Math.floor(r() * max); tries++; } while (tries < 20 && (out.length && out[out.length - 1].n === n || (max > 1 && n === 1 && i > 0 && r() < 0.5)));
      out.push({ mode, n });
    }
    return out;
  }
  for (let i = 0; i < ROUNDS; i++) {
    const max = modes.includes(i) ? maxCountFor(age) : maxFor(age);
    let n;
    let tries = 0;
    do { n = 1 + Math.floor(r() * max); tries++; } while (tries < 20 && (out.length && out[out.length - 1].n === n || (max > 1 && n === 1 && i > 0 && r() < 0.5)));
    out.push({ mode: modes.includes(i) ? 'count' : 'give', n });
  }
  return out;
}

export function optionsFor(age, n, seed, cap = maxCountFor(age)) {
  const r = rng(seed);
  const max = cap;
  const pool = [];
  for (let d = -2; d <= 2; d++) if (d && n + d >= 1 && n + d <= Math.max(max, n + 1)) pool.push(n + d);
  pool.sort(() => r() - 0.5);
  return [n, pool[0], pool[1]].sort((a, b) => a - b);
}

/** Three number cards for a sum: the answer and two near it, never above the cap, never below one. */
export function optionsMath(n, cap, seed) {
  const r = rng(seed);
  const pool = [];
  for (let d = -3; d <= 3; d++) if (d && n + d >= 1 && n + d <= cap) pool.push(n + d);
  pool.sort(() => r() - 0.5);
  pool.sort((x, y) => Math.abs(x - n) - Math.abs(y - n) + (r() - 0.5) * 2); // the near ones first, a little shuffled
  return [n, pool[0], pool[1]].sort((a, b) => a - b);
}

/**
 * [rounds] with up to two missed questions brought back, each in place of a later round of the same kind. [due] holds
 * what the game reports: "3+4" / "7-2" for a sum, "5" for a number of apples. Never harder than this age's limits.
 */
export function reviewRounds(rounds, due, age) {
  const out = rounds.map((x) => ({ ...x }));
  const done = new Set();
  for (const key of Array.isArray(due) ? due : []) {
    if (done.size >= 2) break;
    const sum = /^(\d+)([+-])(\d+)$/.exec(key);
    if (sum) {
      const a = Number(sum[1]), b = Number(sum[3]), mode = sum[2] === '+' ? 'add' : 'sub';
      const n = mode === 'add' ? a + b : a - b;
      const fits = hasSums(age) && a >= 1 && b >= 1 && n >= 1 && (mode === 'add' ? a <= 10 && b <= 10 && n <= maxSumFor(age) : a <= maxSumFor(age));
      if (!fits || out.some((x) => x.mode === mode && x.a === a && x.b === b)) continue;
      const i = out.findIndex((x, k) => k > 0 && x.mode === mode && !done.has(k));
      if (i < 0) continue;
      out[i] = { mode, a, b, n };
      done.add(i);
    } else if (/^\d+$/.test(key)) {
      const n = Number(key);
      if (out.some((x) => (x.mode === 'give' || x.mode === 'count') && x.n === n)) continue;
      const i = out.findIndex((x, k) => k > 0 && !done.has(k) && (x.mode === 'give' || x.mode === 'count') && n >= 1 && n <= (x.mode === 'count' ? maxCountFor(age) : maxFor(age)));
      if (i < 0) continue;
      out[i] = { ...out[i], n };
      done.add(i);
    }
  }
  return out;
}

export class CountPlay {
  constructor(age, seed = Date.now(), due = []) {
    this.age = age;
    this.seed = seed;
    this.rounds = reviewRounds(makeRounds(age, seed), due, age);
    this.round = 0;
    this.misses = 0;
    this.picked = 0;
  }
  get finished() { return this.round >= this.rounds.length; }
  get cur() { return this.finished ? null : this.rounds[this.round]; }
  get options() {
    const c = this.cur;
    if (!c) return [];
    if (c.mode === 'count') return optionsFor(this.age, c.n, this.seed + this.round * 31);
    if (c.mode === 'add' || c.mode === 'sub') return optionsMath(c.n, maxSumFor(this.age), this.seed + this.round * 31);
    return [];
  }
  get hint() { return this.cur && this.cur.mode !== 'give' && this.misses >= 2 ? this.cur.n : null; }

  /** One apple into the basket (give round): {k, done, finished}. */
  pick() {
    const c = this.cur;
    if (!c || c.mode !== 'give') return null;
    this.picked++;
    const ev = { k: this.picked, done: this.picked >= c.n, first: true, n: c.n };
    if (ev.done) this._next(ev);
    return ev;
  }
  /** A number card (count round). */
  choose(v) {
    const c = this.cur;
    if (!c || c.mode === 'give') return null;
    if (v !== c.n) { this.misses++; return { ok: false, firstMiss: this.misses === 1 }; }
    const ev = { ok: true, first: this.misses === 0, n: c.n };
    this._next(ev);
    return ev;
  }
  _next(ev) {
    this.round++;
    this.misses = 0;
    this.picked = 0;
    ev.finished = this.finished;
  }
}
