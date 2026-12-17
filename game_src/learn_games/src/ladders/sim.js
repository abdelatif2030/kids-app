// «السلالم والزلاجات» rules (pure): a 1-30 board in a playground, ladders up and soft slides down (no snakes), the child
// and a friendly bear take turns with a giant die. Ages 3-4 roll 1-3 (smaller numbers to count), older children 1-6.
// Passing 30 is fine (no exact landing). A slide is a fun ride, never a loss. Dice luck: nothing is recorded for the
// dashboard (as in the old game); finishing the race gives the learning star the first time.
import { rng } from '../maze/sim.js';

export const LAST = 30;
// Four boards (2026-12-17, was one): the same 30 squares with the ladders and slides in other places; the youngest get the first two.
export const BOARDS = [
  { id: 'park', ladders: { 3: 11, 8: 17, 14: 23, 19: 27 }, slides: { 16: 6, 22: 13, 26: 18, 29: 21 } },
  { id: 'hill', ladders: { 2: 9, 6: 15, 12: 20, 18: 25 }, slides: { 13: 4, 23: 10, 27: 16, 29: 19 } },
  { id: 'garden', ladders: { 4: 14, 9: 21, 17: 26 }, slides: { 12: 5, 20: 11, 24: 15, 28: 22 } },
  { id: 'castle', ladders: { 5: 12, 10: 19, 15: 24, 21: 28 }, slides: { 7: 2, 18: 8, 25: 13, 27: 17 } },
];
export const boardsFor = (age) => (age <= 4 ? BOARDS.slice(0, 2) : BOARDS);
export const LADDERS = BOARDS[0].ladders;
export const SLIDES = BOARDS[0].slides;
/** Faces of the die: 1-2 for the youngest, 1-3 up to four, 1-6 from five. */
export const facesFor = (age) => (age <= 2 ? 2 : age <= 4 ? 3 : 6);

/** Board square [n] (1..30) as column/row on a 5-wide board that zig-zags upwards. */
export function cellXY(n, cols = 5) {
  const i = n - 1;
  const row = Math.floor(i / cols);
  const k = i % cols;
  return { col: row % 2 ? cols - 1 - k : k, row };
}

export class Race {
  constructor(age, seed = Date.now()) {
    this.r = rng(seed);
    this.faces = facesFor(age);
    const list = boardsFor(age);
    this.board = list[Math.floor(this.r() * list.length)];
    this.ladders = this.board.ladders;
    this.slides = this.board.slides;
    this.pos = [0, 0]; // 0 = the child, 1 = the bear; 0 means at the start, before square 1
    this.turn = 0;
    this.winner = -1;
  }

  roll() { return 1 + Math.floor(this.r() * this.faces); }

  /** Plays [n] for whoever's turn it is: the squares hopped, then a ladder or slide, and whether they won. */
  move(n) {
    if (this.winner >= 0) return null;
    const who = this.turn;
    const from = this.pos[who];
    const hops = [];
    for (let k = 1; k <= n; k++) {
      const sq = Math.min(LAST, from + k);
      hops.push(sq);
      if (sq === LAST) break;
    }
    let at = hops[hops.length - 1];
    let ride = null;
    if (this.ladders[at]) { ride = { kind: 'ladder', from: at, to: this.ladders[at] }; at = this.ladders[at]; }
    else if (this.slides[at]) { ride = { kind: 'slide', from: at, to: this.slides[at] }; at = this.slides[at]; }
    this.pos[who] = at;
    const won = at >= LAST;
    if (won) this.winner = who;
    else this.turn = 1 - who;
    return { who, n, hops, ride, at, won };
  }
}
