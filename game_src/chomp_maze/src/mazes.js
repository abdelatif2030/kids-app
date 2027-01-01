// Twelve mazes, one for each level, grown from a seed: left and right mirror each other, there are no dead ends (a child
// is never trapped by a wall), a ghost house sits in the middle and a tunnel joins the two sides.
import { rng } from '../../cozy_kit/ui.js';

const N = 21;

export function makeMaze(seed, loops = 0.12) {
  const r = rng(seed * 131 + 7);
  const g = Array.from({ length: N }, () => Array(N).fill('#'));
  const put = (x, y, c = '.') => { g[y][x] = c; g[y][N - 1 - x] = c; };
  const isOpen = (x, y) => g[y][x] !== '#';
  const xs = [1, 3, 5, 7, 9];
  const near = (x, y) => [[x - 2, y], [x + 2, y], [x, y - 2], [x, y + 2]].filter(([a, b]) => a >= 1 && a <= 9 && b >= 1 && b <= 19);
  // a random tree over the left half, then extra doors until no cell is a dead end
  const seen = new Set(['1,1']);
  const stack = [[1, 1]];
  put(1, 1);
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const next = near(x, y).filter(([a, b]) => !seen.has(`${a},${b}`));
    if (!next.length) { stack.pop(); continue; }
    const [a, b] = next[Math.floor(r() * next.length)];
    seen.add(`${a},${b}`);
    put((x + a) / 2, (y + b) / 2);
    put(a, b);
    stack.push([a, b]);
  }
  put(10, 1);
  put(10, 19);
  for (let y = 1; y <= 19; y += 2) {
    for (const x of xs) {
      const doors = () => [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
      let guard = 8;
      while (doors().filter(([a, b]) => a > 0 && b > 0 && b < N - 1 && isOpen(a, b)).length < 2 && guard--) {
        const shut = near(x, y).filter(([a, b]) => !isOpen((x + a) / 2, (y + b) / 2));
        if (x === 9 && (!shut.length || r() < 0.5)) { put(10, y); continue; }
        if (!shut.length) break;
        const [a, b] = shut[Math.floor(r() * shut.length)];
        put((x + a) / 2, (y + b) / 2);
      }
      if (r() < loops) { const [a, b] = near(x, y)[Math.floor(r() * near(x, y).length)]; put((x + a) / 2, (y + b) / 2); }
    }
  }
  // the ghost house with a clear walk all round it
  for (let x = 7; x <= 10; x++) { put(x, 7); put(x, 11); }
  for (let y = 7; y <= 11; y++) put(7, y);
  for (const y of [8, 10]) { put(8, y, '#'); put(9, y, '#'); put(10, y, '#'); }
  put(8, 9, '#');
  put(9, 9, 'G');
  put(10, 9, 'G');
  put(10, 8, '-');
  for (let x = 0; x <= 7; x++) put(x, 9, x < 3 ? ' ' : '.'); // the side tunnel
  for (const y of [3, 15]) put(1, y, 'o');
  for (let x = 8; x <= 10; x++) put(x, 15);
  g[15][10] = 'P';
  // whatever cannot be walked to becomes wall
  const got = new Set(['10,15']);
  const q = [[10, 15]];
  while (q.length) {
    const [x, y] = q.pop();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = (x + dx + N) % N;
      const b = y + dy;
      if (b < 0 || b >= N || got.has(`${a},${b}`) || g[b][a] === '#' || g[b][a] === '-' || g[b][a] === 'G') continue;
      got.add(`${a},${b}`);
      q.push([a, b]);
    }
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if ((g[y][x] === '.' || g[y][x] === 'o') && !got.has(`${x},${y}`)) g[y][x] = '#';
  return g.map((row) => row.join(''));
}
