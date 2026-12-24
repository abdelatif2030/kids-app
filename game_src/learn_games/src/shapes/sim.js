// «أين الشكل؟» rules (pure): a shape-sorter board with five outlines and a shelf of glossy shapes. The app says "where is
// the red circle?" and the child taps that shape; it flies into its outline on the board and fits there.
//  • age 4: only the shape name ("where is the circle?"), three shapes in different colours;
//  • age 5: shape + colour, four tiles that all differ in both;
//  • age 6: shape + colour, five tiles where some share the colour and some share the shape (so both must be known).
// A wrong tile only wobbles; after two misses the right one glows. Five rounds; skill 'shapes' (colour is in the
// detail); one dashboard event per round.
import { rng } from '../maze/sim.js';

import { SHAPES_ALL, SHAPE_COLORS } from '../letters/shapes_all.js';
import { bringDue } from '../kit/learner.js';

// 2026-12-17: thirteen shapes and seven colours (was five and five). Every question and every «ده/دي ...» sentence of these
// shapes and colours already has a recording (the letters game asks them too). The shapes sit on a board of five outlines;
// the board a child gets depends on the age (BOARDS), so the same game shows different shapes on different plays.
const SHAPE_IDS = ['circle', 'square', 'triangle', 'star', 'heart', 'octagon', 'crescent', 'plus', 'trapezoid', 'hexagram', 'semicircle', 'parallelogram', 'drop', 'rectangle', 'oval', 'diamond', 'pentagon', 'hexagon'];
export const SHAPES = SHAPE_IDS.map((id) => { const s = SHAPES_ALL.find((x) => x.id === id); return { id, ar: s.ar, the: s.the, fem: s.fem }; });
export const BOARDS = {
  basic: ['circle', 'square', 'triangle', 'star', 'heart'],
  more: ['octagon', 'crescent', 'plus', 'trapezoid', 'hexagram'],
  odd: ['semicircle', 'parallelogram', 'drop', 'star', 'heart'],
  mixed: ['circle', 'octagon', 'crescent', 'hexagram', 'parallelogram'],
  flat: ['rectangle', 'oval', 'diamond', 'pentagon', 'hexagon'], // asked by name only: their colour sentences have no recording
};
const COLORLESS = new Set(['flat']);
export const boardIsColorless = (ids) => ids === BOARDS.flat;
/** The boards a child of [age] may get: the first five shapes up to four, the new ones later. */
export const boardNamesFor = (age) => (age <= 4 ? ['basic'] : age === 5 ? ['basic', 'basic', 'more'] : age === 6 ? ['basic', 'more', 'odd'] : ['more', 'odd', 'mixed', 'flat']);
export const COLORS = [
  { id: 'red', hex: 0xe8302a, m: 'أحمر', f: 'حمرا' },
  { id: 'blue', hex: 0x2a8ae8, m: 'أزرق', f: 'زرقا' },
  { id: 'yellow', hex: 0xffc81a, m: 'أصفر', f: 'صفرا' },
  { id: 'green', hex: 0x2aa84a, m: 'أخضر', f: 'خضرا' },
  { id: 'orange', hex: 0xff8a1a, m: 'برتقالي', f: 'برتقالي' },
  { id: 'purple', hex: 0x9a4ad8, m: 'بنفسجي', f: 'بنفسجي' },
  { id: 'pink', hex: 0xff6ab8, m: 'وردي', f: 'وردي' },
];
/** Five colours up to five years, seven from six. */
export const colorsFor = (age) => COLORS.slice(0, age >= 6 ? 7 : 5);
export const ROUNDS = 8;
export const tilesFor = (age) => (age <= 4 ? 3 : age === 5 ? 4 : 5);
export const withColour = (age) => age >= 5;
export const shapeById = (id) => SHAPES.find((s) => s.id === id);
export const colorById = (id) => COLORS.find((c) => c.id === id);
void SHAPE_COLORS;
void COLORLESS;

const adj = (s, c) => (s.fem ? c.f : c.m);
const adjThe = (s, c) => `ال${adj(s, c)}`;
/** "فين الدايرة الحمرا؟" (shape only when [c] is null). */
export function question(s, c) { return c ? `فين ${s.the} ${adjThe(s, c)}؟` : `فين ${s.the}؟`; }
/** "دي دايرة حمرا". */
export function reward(s, c) { return c ? `${s.fem ? 'دي' : 'ده'} ${s.ar} ${adj(s, c)}` : `${s.fem ? 'دي' : 'ده'} ${s.ar}`; }

/** The five shapes of the board this play uses. */
export function boardFor(age, seed) {
  const r = rng(seed * 7 + 3);
  const names = boardNamesFor(age);
  return BOARDS[names[Math.floor(r() * names.length)]];
}

export function makeRounds(age, seed, board = boardFor(age, seed)) {
  const r = rng(seed);
  const out = [];
  const cols = colorsFor(age);
  for (let i = 0; i < ROUNDS; i++) {
    let s, c;
    let tries = 0;
    do {
      s = board[Math.floor(r() * (age <= 4 ? 3 : 5))];
      c = cols[Math.floor(r() * cols.length)].id;
      tries++;
    } while (tries < 30 && out.length && out[out.length - 1].shape === s);
    out.push({ shape: s, color: c });
  }
  return out;
}

/**
 * [targets] with up to two missed ones brought back. [due] holds what the game reports for a question: "shape" or
 * "shape-colour". Only what this board and age can ask comes back.
 */
export function reviewTargets(targets, due, age, board) {
  const shapes = age <= 4 ? board.slice(0, 3) : board;
  const colors = colorsFor(age).map((c) => c.id);
  const ids = targets.map((t) => `${t.shape}-${t.color}`);
  // a shape missed without its colour keeps the colour of the round it replaces
  const allowed = shapes.flatMap((s) => [s, ...colors.map((c) => `${s}-${c}`)]);
  return bringDue(ids, due, allowed).map((id, i) => {
    const [shape, color] = id.split('-');
    return { shape, color: color || targets[i].color };
  });
}

/** The tiles of one round: [{id, shape, color}], exactly one of them is the answer. */
export function tilesOf(age, target, seed, board = BOARDS.basic, colorless = false) {
  const r = rng(seed);
  const cols = colorsFor(age);
  const n = tilesFor(age);
  const shuffle = (a) => a.sort(() => r() - 0.5);
  const key = (t) => `${t.shape}-${t.color}`;
  const tiles = [{ shape: target.shape, color: target.color }];
  const used = new Set([key(tiles[0])]);
  const add = (shape, color) => {
    if (used.has(key({ shape, color }))) return false;
    used.add(key({ shape, color }));
    tiles.push({ shape, color });
    return true;
  };
  const oS = shuffle(board.filter((x) => x !== target.shape));
  const oC = shuffle(cols.map((c) => c.id).filter((x) => x !== target.color));
  if (age <= 5 || colorless) {
    // every other tile differs in shape AND colour: the asked word decides
    for (let i = 0; i < n - 1; i++) add(oS[i], oC[i]);
  } else {
    // one with the same colour, one with the same shape, the rest other mixes (never the same pair)
    add(oS[0], target.color);
    add(target.shape, oC[0]);
    for (let i = 1; tiles.length < n && i < 30; i++) add(oS[i % oS.length], oC[(i + 1) % oC.length]);
    for (let i = 0; tiles.length < n && i < 80; i++) {
      const s = board[Math.floor(r() * 5)];
      const c = cols[Math.floor(r() * cols.length)].id;
      if (s === target.shape || c === target.color) continue; // never a second answer
      add(s, c);
    }
  }
  return shuffle(tiles).map((t, i) => ({ id: `t${i}`, ...t }));
}

export class ShapesPlay {
  constructor(age, seed = Date.now(), due = []) {
    this.age = age;
    this.seed = seed;
    this.board = boardFor(age, seed);
    this.colorless = boardIsColorless(this.board);
    this.targets = reviewTargets(makeRounds(age, seed, this.board), due, age, this.board);
    this.round = 0;
    this.misses = 0;
  }
  get finished() { return this.round >= this.targets.length; }
  get target() { return this.finished ? null : this.targets[this.round]; }
  get askColor() { return withColour(this.age) && !this.colorless; }
  get tiles() { return this.finished ? [] : tilesOf(this.age, this.target, this.seed + this.round * 53, this.board, this.colorless); }
  isAnswer(t) { return t.shape === this.target.shape && (!this.askColor || t.color === this.target.color); }
  get hint() { return this.misses >= 2 ? this.tiles.find((t) => this.isAnswer(t)).id : null; }
  tap(id) {
    if (this.finished) return null;
    const t = this.tiles.find((x) => x.id === id);
    if (!t || !this.isAnswer(t)) { this.misses++; return { ok: false, firstMiss: this.misses === 1 }; }
    const ev = { ok: true, first: this.misses === 0, tile: t };
    this.round++;
    this.misses = 0;
    ev.finished = this.finished;
    return ev;
  }
}
