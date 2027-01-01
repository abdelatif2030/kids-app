// Finding the way round counters and shelves: a distance map from the target over a half-unit grid, then walk downhill.
// Used by shoppers, by tap-to-walk and by the test bot.

const CELL = 0.5;

export class Nav {
  constructor(bounds, solids, warps = []) {
    this.b = bounds;
    this.w = Math.round((bounds.x1 - bounds.x0) / CELL);
    this.h = Math.round((bounds.z1 - bounds.z0) / CELL);
    this.links = new Map();
    for (const [a, c] of warps) {
      const [i, j] = this.cell(...a);
      const [k, l] = this.cell(...c);
      this.links.set(j * this.w + i, l * this.w + k);
      this.links.set(l * this.w + k, j * this.w + i);
    }
    this.setSolids(solids);
  }

  setSolids(solids) {
    const { w, h, b } = this;
    this.blocked = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = b.x0 + (i + 0.5) * CELL;
      const z = b.z0 + (j + 0.5) * CELL;
      if (solids.some(([x0, z0, x1, z1]) => x > x0 - 0.3 && x < x1 + 0.3 && z > z0 - 0.3 && z < z1 + 0.3)) this.blocked[j * w + i] = 1;
    }
    this.fields = new Map();
  }

  cell(x, z) {
    return [Math.max(0, Math.min(this.w - 1, Math.floor((x - this.b.x0) / CELL))), Math.max(0, Math.min(this.h - 1, Math.floor((z - this.b.z0) / CELL)))];
  }

  field(x, z) {
    const [ti, tj] = this.cell(x, z);
    const key = tj * this.w + ti;
    let d = this.fields.get(key);
    if (d) return d;
    const { w, h } = this;
    d = new Uint16Array(w * h).fill(65535);
    d[key] = 0;
    const q = new Int32Array(w * h);
    q[0] = key;
    let head = 0;
    let tail = 1;
    while (head < tail) {
      const c = q[head++];
      const i = c % w;
      const j = (c - i) / w;
      for (const n of [i + 1 < w ? c + 1 : -1, i > 0 ? c - 1 : -1, j + 1 < h ? c + w : -1, j > 0 ? c - w : -1, this.links.has(c) ? this.links.get(c) : -1]) {
        if (n < 0 || this.blocked[n] || d[n] <= d[c] + 1) continue;
        d[n] = d[c] + 1;
        q[tail++] = n;
      }
    }
    if (this.fields.size > 160) this.fields.clear();
    this.fields.set(key, d);
    return d;
  }

  reachable(from, to) {
    const [i, j] = this.cell(from.x, from.z);
    return this.field(to.x, to.z)[j * this.w + i] < 65535;
  }

  /** Unit direction to walk from `p` towards `t`; zero when there. */
  dir(p, t, near = 0.2) {
    const dx = t.x - p.x;
    const dz = t.z - p.z;
    const l = Math.hypot(dx, dz);
    if (l <= near) return { x: 0, z: 0 };
    const d = this.field(t.x, t.z);
    const { w, h, b } = this;
    const [i, j] = this.cell(p.x, p.z);
    let bd = d[j * w + i];
    if (bd <= 1) return { x: dx / l, z: dz / l };
    let best = null;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const ni = i + di;
      const nj = j + dj;
      if (ni < 0 || nj < 0 || ni >= w || nj >= h) continue;
      if (di && dj && (this.blocked[j * w + ni] || this.blocked[nj * w + i])) continue;
      const v = d[nj * w + ni] + (di && dj ? 0.4 : 0);
      if (v < bd) { bd = v; best = [ni, nj]; }
    }
    if (!best) {
      // standing inside a blocked cell (pushed against a counter): take any open neighbour
      bd = 65535;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const ni = i + di;
        const nj = j + dj;
        if (ni >= 0 && nj >= 0 && ni < w && nj < h && d[nj * w + ni] < bd) { bd = d[nj * w + ni]; best = [ni, nj]; }
      }
    }
    if (!best) return { x: dx / l, z: dz / l };
    const tx = b.x0 + (best[0] + 0.5) * CELL - p.x;
    const tz = b.z0 + (best[1] + 0.5) * CELL - p.z;
    const tl = Math.hypot(tx, tz) || 1;
    return { x: tx / tl, z: tz / tl };
  }
}
