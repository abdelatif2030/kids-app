// The twenty-four levels of «اسحب الدبوس». Each tower: s = slot (L left, C centre, R right), c = candies per chamber from the TOP chamber down,
// d = what is under a side tower: 'jar' (a wooden ramp into the jar, default), 'lava' (nothing: the candies fall into the lava) or
// 'trap' (the ramp is held up by its own pin: pulling that pin sends the candies into the lava). The centre tower always drops into the jar.
// slack = how many candies may be missing from the goal.
const OLD = [
  { t: [{ s: 'C', c: [8] }, { s: 'L', c: [6], d: 'lava' }], slack: 0 },
  { t: [{ s: 'L', c: [6], d: 'lava' }, { s: 'C', c: [10] }, { s: 'R', c: [6], d: 'lava' }], slack: 1 },
  { t: [{ s: 'C', c: [6, 6] }, { s: 'R', c: [8], d: 'lava' }], slack: 0 },
  { t: [{ s: 'L', c: [8], d: 'lava' }, { s: 'C', c: [8] }, { s: 'R', c: [8] }], slack: 2 },
  { t: [{ s: 'L', c: [8], d: 'trap' }, { s: 'C', c: [8] }, { s: 'R', c: [6], d: 'lava' }], slack: 0 },
  { t: [{ s: 'L', c: [6, 6] }, { s: 'C', c: [6, 8], flip: 1 }, { s: 'R', c: [8], d: 'lava' }], slack: 2 },
  { t: [{ s: 'L', c: [8], d: 'lava' }, { s: 'C', c: [7, 7] }, { s: 'R', c: [8], d: 'trap' }], slack: 0 },
  { t: [{ s: 'L', c: [7, 7], d: 'trap' }, { s: 'C', c: [8] }, { s: 'R', c: [8], d: 'lava' }], slack: 0 },
  { t: [{ s: 'L', c: [8], d: 'lava' }, { s: 'C', c: [6, 6] }, { s: 'R', c: [6, 6], d: 'trap' }], slack: 0 },
  { t: [{ s: 'L', c: [6, 6], d: 'trap' }, { s: 'C', c: [6, 6], flip: 1 }, { s: 'R', c: [8], d: 'lava' }], slack: 0 },
  { t: [{ s: 'L', c: [5, 5] }, { s: 'C', c: [5, 5] }, { s: 'R', c: [5, 5], d: 'trap' }], slack: 2 },
  { t: [{ s: 'L', c: [5, 5], d: 'trap' }, { s: 'C', c: [6, 6] }, { s: 'R', c: [8], d: 'lava' }], slack: 0 },
  // the second dozen: taller towers, more traps
  { t: [{ s: 'L', c: [4, 4, 4], d: 'lava' }, { s: 'C', c: [8] }, { s: 'R', c: [8] }], slack: 1 },
  { t: [{ s: 'L', c: [8] }, { s: 'C', c: [4, 4, 4] }, { s: 'R', c: [8], d: 'trap' }], slack: 2 },
  { t: [{ s: 'L', c: [6, 6], d: 'trap' }, { s: 'C', c: [8] }, { s: 'R', c: [6, 6], d: 'trap' }], slack: 4 },
  { t: [{ s: 'L', c: [8], d: 'lava' }, { s: 'C', c: [5, 5, 5], flip: 1 }, { s: 'R', c: [8], d: 'lava' }], slack: 0 },
  { t: [{ s: 'L', c: [5, 5, 5] }, { s: 'C', c: [8] }, { s: 'R', c: [6, 6], d: 'lava' }], slack: 2 },
  { t: [{ s: 'L', c: [6], d: 'trap' }, { s: 'C', c: [6, 6], flip: 1 }, { s: 'R', c: [6, 6] }], slack: 2 },
  { t: [{ s: 'L', c: [6, 6] }, { s: 'C', c: [4, 4, 4] }, { s: 'R', c: [6, 6], d: 'trap' }], slack: 4 },
  { t: [{ s: 'L', c: [4, 4, 4], d: 'trap' }, { s: 'C', c: [6, 6] }, { s: 'R', c: [8], d: 'lava' }], slack: 0 },
  { t: [{ s: 'L', c: [7, 7], d: 'lava' }, { s: 'C', c: [7, 7], flip: 1 }, { s: 'R', c: [7, 7] }], slack: 1 },
  { t: [{ s: 'L', c: [5, 5], d: 'trap' }, { s: 'C', c: [5, 5, 5] }, { s: 'R', c: [5, 5], d: 'trap' }], slack: 3 },
  { t: [{ s: 'L', c: [4, 4, 4] }, { s: 'C', c: [4, 4, 4], flip: 1 }, { s: 'R', c: [8], d: 'lava' }], slack: 2 },
  { t: [{ s: 'L', c: [5, 5, 5], d: 'trap' }, { s: 'C', c: [5, 5, 5] }, { s: 'R', c: [5, 5, 5], d: 'lava' }], slack: 0 },
];

// Twelve more cabinets with two new things. 'g6' = six grey candies: they only count once a coloured candy has touched
// them. -1 = a bomb: pull it FIRST, so it goes off in the empty jar and not among the candies. m: 1 = a monster hides in the
// jar and eats every candy that arrives until the bomb goes off beside him.
const NEW = [
  { t: [{ s: 'C', c: ['g6', 8] }, { s: 'R', c: [8], d: 'lava' }], slack: 0 },
  { t: [{ s: 'L', c: ['g6'] }, { s: 'C', c: [8] }, { s: 'R', c: [6], d: 'lava' }], slack: 0 },
  { t: [{ s: 'C', c: [-1] }, { s: 'L', c: [8] }, { s: 'R', c: [8] }], slack: 1, m: 1 },
  { t: [{ s: 'L', c: [-1] }, { s: 'C', c: [6, 6] }, { s: 'R', c: [8], d: 'lava' }], slack: 1, m: 1 },
  { t: [{ s: 'L', c: ['g8'] }, { s: 'C', c: [6, 6] }, { s: 'R', c: ['g8'] }], slack: 2 },
  { t: [{ s: 'R', c: [-1] }, { s: 'C', c: ['g6', 8], flip: 1 }, { s: 'L', c: [6], d: 'trap' }], slack: 1, m: 1 },
  { t: [{ s: 'C', c: [8, -1] }, { s: 'L', c: [8] }, { s: 'R', c: [6, 6], d: 'trap' }], slack: 2, m: 1 },
  { t: [{ s: 'L', c: ['g6', 'g6'] }, { s: 'C', c: [4, 4, 4] }, { s: 'R', c: [8], d: 'lava' }], slack: 3 },
  { t: [{ s: 'L', c: [-1] }, { s: 'C', c: [5, 5, 5] }, { s: 'R', c: ['g8'] }], slack: 2, m: 1 },
  { t: [{ s: 'L', c: [6, 6], d: 'trap' }, { s: 'C', c: [-1] }, { s: 'R', c: ['g6', 6] }], slack: 2, m: 1 },
  { t: [{ s: 'L', c: ['g5', 5, 5] }, { s: 'C', c: [8, -1] }, { s: 'R', c: [8], d: 'lava' }], slack: 2, m: 1 },
  { t: [{ s: 'L', c: [-1] }, { s: 'C', c: ['g5', 5, 'g5'], flip: 1 }, { s: 'R', c: [5, 5, 5], d: 'trap' }], slack: 3, m: 1 },
];

// Twelve stages of three cabinets: the first two are plain, then every stage brings something new.
export const STAGE = 3;
export const SPECS = [
  ...OLD.slice(0, 6),
  ...NEW.slice(0, 9).flatMap((n, i) => [OLD[6 + i * 2], OLD[7 + i * 2], n]),
  ...NEW.slice(9),
];
