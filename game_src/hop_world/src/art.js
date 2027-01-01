// Hop World art, all drawn in code: eight worlds (sunny hills, crystal cave, desert, snowy castle, Nile island, Karnak
// temple, Alexandria shore, Siwa oasis), tile sprites, the hero,
// the walking bugs, coins, the power-up, the flag and the temple gate. Nothing here comes from a file or from another game.
const TAU = Math.PI * 2;
const hash = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

export const PAL = {
  hills: { sky: ['#5cc8ff', '#d4f4ff'], top: '#58c84a', topD: '#3a9a34', dirt: '#c07a3c', dirtD: '#9a5c2a', brick: '#e07a3a', brickD: '#a8501e', pipe: '#3ac858', pipeD: '#1e8a38', castle: '#e8d8c0' },
  cave: { sky: ['#1c1438', '#3a2a66'], top: '#9a8ae0', topD: '#6a58b8', dirt: '#5a4a8a', dirtD: '#40336a', brick: '#6a8ae0', brickD: '#3e56a8', pipe: '#26c8b8', pipeD: '#16887c', castle: '#8a7ac8' },
  desert: { sky: ['#ffb468', '#ffeabc'], top: '#f8dc8a', topD: '#e0b860', dirt: '#dca454', dirtD: '#b87c30', brick: '#f0b848', brickD: '#b87c18', pipe: '#d86a4a', pipeD: '#a03e24', castle: '#f0d090' },
  snow: { sky: ['#a8d0f0', '#f4faff'], top: '#ffffff', topD: '#c8e0f4', dirt: '#9cc4e8', dirtD: '#7aa4d0', brick: '#78d0f0', brickD: '#3a98c8', pipe: '#8ad8ff', pipeD: '#4a9ac8', castle: '#dcecfa' },
  nile: { sky: ['#7ad8e8', '#e8fbff'], top: '#4ec86a', topD: '#2f9e4a', dirt: '#a8743c', dirtD: '#7e5226', brick: '#d8a04a', brickD: '#a87424', pipe: '#2aa8c8', pipeD: '#187a96', castle: '#f4e2b8' },
  temple: { sky: ['#ffc478', '#fff0d0'], top: '#e8c078', topD: '#c49a48', dirt: '#c89858', dirtD: '#9e7438', brick: '#e0aa50', brickD: '#a87828', pipe: '#c86a3a', pipeD: '#96461e', castle: '#eed49a' },
  shore: { sky: ['#6ac4f0', '#dff6ff'], top: '#f4e2a0', topD: '#dcc478', dirt: '#d8b878', dirtD: '#b08e4e', brick: '#7ac8e8', brickD: '#3e90b8', pipe: '#f0785a', pipeD: '#b84a30', castle: '#f6ecd2' },
  oasis: { sky: ['#8ae0c8', '#f2fff2'], top: '#5cc85e', topD: '#38a844', dirt: '#caa050', dirtD: '#a37c34', brick: '#e8b84a', brickD: '#b8892a', pipe: '#3ab894', pipeD: '#22856a', castle: '#f8e8bc' },
};

function sprite(px, fn) { const c = document.createElement('canvas'); c.width = c.height = px; fn(c.getContext('2d'), px); return c; }

/** Tile sprites for one world at a pixel size. */
export function makeSprites(px, world) {
  const P = PAL[world] || PAL.hills;
  const body = (g, s) => {
    g.fillStyle = P.dirt; g.fillRect(0, 0, s, s);
    g.fillStyle = P.dirtD;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(hash(i + 1) * s, hash(i + 9) * s, s * (0.04 + hash(i + 3) * 0.05), 0, TAU); g.fill(); }
    if (world === 'desert') { g.fillRect(0, s * 0.48, s, s * 0.04); g.fillRect(s * 0.5, 0, s * 0.04, s * 0.48); g.fillRect(s * 0.25, s * 0.52, s * 0.04, s * 0.48); }
    if (world === 'snow') { g.strokeStyle = '#d8ecff'; g.lineWidth = s * 0.04; g.beginPath(); g.moveTo(s * 0.2, s * 0.1); g.lineTo(s * 0.45, s * 0.5); g.lineTo(s * 0.35, s * 0.9); g.stroke(); }
    if (world === 'cave') { g.fillStyle = '#7ae8f0'; g.fillRect(s * 0.62, s * 0.3, s * 0.06, s * 0.1); g.fillRect(s * 0.2, s * 0.7, s * 0.05, s * 0.08); }
    if (world === 'nile') { g.strokeStyle = '#2f9e4a'; g.lineWidth = s * 0.045; g.beginPath(); g.moveTo(s * 0.3, s * 0.95); g.quadraticCurveTo(s * 0.22, s * 0.6, s * 0.34, s * 0.42); g.moveTo(s * 0.68, s * 0.95); g.quadraticCurveTo(s * 0.76, s * 0.62, s * 0.62, s * 0.45); g.stroke(); }
    if (world === 'temple') { g.strokeStyle = P.dirtD; g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(s * 0.15, s * 0.4); g.lineTo(s * 0.85, s * 0.4); g.moveTo(s * 0.3, s * 0.62); g.lineTo(s * 0.7, s * 0.62); g.stroke(); g.fillStyle = P.dirtD; g.beginPath(); g.arc(s * 0.5, s * 0.78, s * 0.07, 0, TAU); g.fill(); }
    if (world === 'shore') { g.fillStyle = '#fff6da'; g.beginPath(); g.arc(s * 0.3, s * 0.62, s * 0.09, 0, TAU); g.arc(s * 0.68, s * 0.36, s * 0.06, 0, TAU); g.fill(); }
    if (world === 'oasis') { g.fillStyle = '#8a5a24'; g.beginPath(); g.arc(s * 0.32, s * 0.6, s * 0.08, 0, TAU); g.arc(s * 0.66, s * 0.72, s * 0.06, 0, TAU); g.fill(); }
  };
  const top = sprite(px, (g, s) => {
    body(g, s);
    g.fillStyle = P.top; g.fillRect(0, 0, s, s * 0.26);
    for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(s * (0.125 + i * 0.25), s * 0.26, s * 0.125, 0, Math.PI); g.fill(); }
    g.fillStyle = P.topD; g.fillRect(0, s * 0.2, s, s * 0.03);
    g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(0, 0, s, s * 0.05);
    if (world === 'snow') { g.fillStyle = '#fff'; g.fillRect(0, 0, s, s * 0.34); for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(s * (0.125 + i * 0.25), s * 0.34, s * 0.13, 0, Math.PI); g.fill(); } g.fillStyle = P.topD; g.fillRect(0, s * 0.28, s, s * 0.025); }
    if (world === 'cave') { g.fillStyle = '#c8f8ff'; g.fillRect(s * 0.3, s * 0.06, s * 0.05, s * 0.08); }
  });
  // the ground is not one tile repeated: four variations with layers of stones, soft shade and light
  const rich = (seed) => sprite(px, (g, s) => {
    body(g, s);
    const band = g.createLinearGradient(0, 0, 0, s);
    band.addColorStop(0, 'rgba(255,225,170,.16)'); band.addColorStop(0.5, 'rgba(255,225,170,0)'); band.addColorStop(1, 'rgba(40,15,0,.2)');
    g.fillStyle = band; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? 'rgba(255,240,210,.18)' : 'rgba(50,25,5,.2)'; g.fillRect(hash(seed * 31 + i) * s, hash(seed * 17 + i * 3) * s, s * 0.028, s * 0.022); }
    for (let i = 0; i < 1 + (seed % 3); i++) {
      const x = s * (0.18 + hash(seed * 7 + i) * 0.64), y = s * (0.2 + hash(seed * 11 + i) * 0.62), r = s * (0.07 + hash(seed * 13 + i) * 0.09);
      g.fillStyle = 'rgba(40,18,0,.35)'; g.beginPath(); g.ellipse(x + r * 0.2, y + r * 0.35, r * 1.15, r * 0.8, 0, 0, TAU); g.fill();
      const st = g.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r * 1.2); st.addColorStop(0, 'rgba(255,242,220,.95)'); st.addColorStop(1, P.dirtD);
      g.fillStyle = st; g.beginPath(); g.ellipse(x, y, r, r * 0.74, 0, 0, TAU); g.fill();
    }
  });
  const dirts = [1, 2, 3, 4].map(rich);
  const dirt = dirts[0];
  const brick = sprite(px, (g, s) => {
    g.fillStyle = P.brick; g.fillRect(0, 0, s, s);
    g.strokeStyle = P.brickD; g.lineWidth = s * 0.06;
    g.strokeRect(s * 0.03, s * 0.03, s * 0.94, s * 0.94);
    g.beginPath(); g.moveTo(0, s * 0.5); g.lineTo(s, s * 0.5); g.moveTo(s * 0.5, 0); g.lineTo(s * 0.5, s * 0.5); g.moveTo(s * 0.25, s * 0.5); g.lineTo(s * 0.25, s); g.moveTo(s * 0.75, s * 0.5); g.lineTo(s * 0.75, s); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(s * 0.06, s * 0.06, s * 0.38, s * 0.05);
  });
  const q = sprite(px, (g, s) => {
    const gr = g.createLinearGradient(0, 0, 0, s); gr.addColorStop(0, '#48d8c8'); gr.addColorStop(1, '#14847c');
    g.fillStyle = gr; g.beginPath(); g.roundRect(s * 0.02, s * 0.02, s * 0.96, s * 0.96, s * 0.22); g.fill();
    g.strokeStyle = '#f0c040'; g.lineWidth = s * 0.08; g.stroke();
    g.fillStyle = '#ffe27a'; g.strokeStyle = '#8a5a08'; g.lineWidth = s * 0.04;
    g.beginPath();
    for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, r = s * (i % 2 ? 0.17 : 0.33); g[i ? 'lineTo' : 'moveTo'](s * 0.5 + Math.cos(a) * r, s * 0.5 + Math.sin(a) * r); }
    g.closePath(); g.fill(); g.stroke();
  });
  const used = sprite(px, (g, s) => {
    g.fillStyle = '#b09a78'; g.beginPath(); g.roundRect(s * 0.02, s * 0.02, s * 0.96, s * 0.96, s * 0.1); g.fill();
    g.strokeStyle = '#6e5a3c'; g.lineWidth = s * 0.07; g.stroke();
    g.fillStyle = '#6e5a3c'; for (const [x, y] of [[0.14, 0.14], [0.86, 0.14], [0.14, 0.86], [0.86, 0.86]]) { g.beginPath(); g.arc(s * x, s * y, s * 0.05, 0, TAU); g.fill(); }
  });
  return { top, dirt, dirts, brick, q, used };
}

// ---------- backgrounds ----------
function ridge(g, W, H, off, base, amp, per, col, k) {
  g.fillStyle = col; g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W + 14; x += 14) { const u = ((x + off) / per) * TAU; g.lineTo(x, base - amp * (0.55 + 0.3 * Math.sin(u + k) + 0.15 * Math.sin(u * 2.3 + k * 2))); }
  g.lineTo(W + 14, H); g.closePath(); g.fill();
}
function cloud(g, x, y, s, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, s * 0.5, 0, TAU); g.arc(x + s * 0.55, y + s * 0.08, s * 0.42, 0, TAU); g.arc(x - s * 0.55, y + s * 0.1, s * 0.38, 0, TAU); g.arc(x + s * 0.1, y - s * 0.28, s * 0.4, 0, TAU); g.fill(); }
/** A repeating object every `per` px, shifted by `off`; calls fn(x, n) with the absolute repeat index n. */
function repeat(W, per, off, fn) { const n0 = Math.floor(off / per); const x0 = -(off - n0 * per); for (let k = 0; x0 + k * per < W + per; k++) fn(x0 + k * per, n0 + k); }

/** Which backdrop dressing a level wears: the two levels of a world share a
 *  palette but never the same backdrop — the second level (variant 1) is the
 *  golden-hour visit, with a warm sky wash and pennant bunting. Purely
 *  cosmetic: it reads no game state and consumes no rng, so the pinned
 *  level layouts (grid + enemies) are untouched. */
export const bgVariant = (level) => (level % 2 === 1 ? 1 : 0);

// painted views for the worlds that have one; a missing picture leaves the drawn scenery
const VIEWS = {};
export function loadViews(base) {
  for (const n of ['hills', 'desert', 'nile']) {
    const im = new Image();
    // the right sixth is faded over the left edge, so the view repeats sideways with no seam and no mirror image
    im.onload = () => {
      // the left part of the hills picture has no landmark: mirrored in front of it, the strip is wider than a phone screen,
      // so one windmill is never seen twice
      const h = im.naturalHeight; const o = Math.round(im.naturalWidth / 6); const left = n === 'hills' ? Math.round(im.naturalWidth * 0.55) : 0;
      const long = document.createElement('canvas'); long.width = left + im.naturalWidth; long.height = h; const l = long.getContext('2d');
      l.drawImage(im, left, 0); if (left) { l.translate(left, 0); l.scale(-1, 1); l.drawImage(im, 0, 0, left, h, 0, 0, left, h); }
      const w = long.width - o;
      const tile = document.createElement('canvas'); tile.width = w; tile.height = h; const g = tile.getContext('2d');
      g.drawImage(long, 0, 0, w, h, 0, 0, w, h);
      const end = document.createElement('canvas'); end.width = o; end.height = h; const e = end.getContext('2d');
      e.drawImage(long, w, 0, o, h, 0, 0, o, h);
      const fade = e.createLinearGradient(0, 0, o, 0); fade.addColorStop(0, '#000'); fade.addColorStop(1, 'rgba(0,0,0,0)');
      e.globalCompositeOperation = 'destination-in'; e.fillStyle = fade; e.fillRect(0, 0, o, h);
      g.drawImage(end, 0, 0); VIEWS[n] = tile;
    };
    im.src = `${base}art/${n}.webp`;
  }
}

export function drawBackground(g, world, W, H, camX, ts, gy, t, variant = 0) {
  const P = PAL[world] || PAL.hills;
  const gr = g.createLinearGradient(0, 0, 0, Math.max(gy, H * 0.6)); gr.addColorStop(0, P.sky[0]); gr.addColorStop(1, P.sky[1]);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const view = VIEWS[world];
  if (view) {
    // a slow strip, its lower edge a little under the ground line
    const aspect = view.width / view.height;
    const h = Math.ceil(Math.max(gy * 1.12, Math.min(gy * 1.65, (W * 1.05) / aspect))); const w = h * (view.width / view.height); const off = camX * ts * 0.12;
    const y = Math.round(gy + ts * 0.9 - h);
    for (let x = -(off % w); x < W; x += w) { const a = Math.round(x); g.drawImage(view, a, y, Math.round(x + w) - a, h); }
    if (variant === 1) { g.fillStyle = 'rgba(255,140,40,.18)'; g.fillRect(0, 0, W, H); }
    return;
  }
  if (variant === 1) {
    // golden-hour wash over the sky only (above the ground line)
    const wg = g.createLinearGradient(0, 0, 0, Math.max(gy, H * 0.6));
    wg.addColorStop(0, 'rgba(255,116,32,0.30)'); wg.addColorStop(1, 'rgba(255,196,64,0.10)');
    g.fillStyle = wg; g.fillRect(0, 0, W, Math.max(gy, H * 0.6));
  }
  const cx = camX * ts;
  if (world === 'hills') {
    g.fillStyle = '#fff6a8'; g.beginPath(); g.arc(W * 0.82, gy * 0.26, ts * 1.1, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,246,168,.35)'; g.beginPath(); g.arc(W * 0.82, gy * 0.26, ts * 1.7, 0, TAU); g.fill();
    for (let i = 0; i < 6; i++) { const span = W + ts * 8; const x = ((i * ts * 6.7 - cx * 0.1 - t * ts * 0.25) % span + span) % span - ts * 4; cloud(g, x, gy * (0.12 + hash(i) * 0.3), ts * (1.4 + hash(i + 4)), 'rgba(255,255,255,.92)'); }
    ridge(g, W, H, cx * 0.15, gy - ts * 1.5, ts * 2.4, ts * 18, '#a4e0a0', 1);
    ridge(g, W, H, cx * 0.3, gy - ts * 0.4, ts * 1.6, ts * 12, '#76cc72', 3);
    repeat(W, ts * 6.5, cx * 0.5, (x, n) => { const s = ts * (0.9 + hash(n) * 0.5); g.fillStyle = '#4eb04a'; g.beginPath(); g.arc(x, gy, s, Math.PI, 0); g.arc(x + s * 0.9, gy, s * 0.7, Math.PI, 0); g.fill(); g.fillStyle = '#5cc858'; g.beginPath(); g.arc(x - s * 0.1, gy - s * 0.3, s * 0.35, 0, TAU); g.fill(); if (hash(n + 7) > 0.5) { g.fillStyle = '#ff7aa8'; g.beginPath(); g.arc(x + s * 0.5, gy - s * 0.5, ts * 0.12, 0, TAU); g.fill(); } });
  } else if (world === 'cave') {
    ridge(g, W, H, cx * 0.15, gy - ts * 1.2, ts * 3, ts * 14, '#2a2052', 2);
    repeat(W, ts * 5, cx * 0.3, (x, n) => { const hu = 170 + hash(n) * 120; const hh = ts * (0.8 + hash(n + 2) * 1.2); const tw = 0.6 + 0.4 * Math.sin(t * 2 + n); g.fillStyle = `hsla(${hu},80%,65%,${0.55 * tw + 0.3})`; const by = gy - ts * (0.3 + hash(n + 5) * 1.5); g.beginPath(); g.moveTo(x, by); g.lineTo(x + hh * 0.3, by - hh * 0.5); g.lineTo(x, by - hh); g.lineTo(x - hh * 0.3, by - hh * 0.5); g.closePath(); g.fill(); });
    ridge(g, W, H, cx * 0.4, gy - ts * 0.2, ts * 1.2, ts * 9, '#3a2c6a', 5);
    g.fillStyle = '#241a48'; repeat(W, ts * 1.7, cx * 0.5, (x, n) => { const hh = ts * (0.8 + hash(n) * 2.2); g.beginPath(); g.moveTo(x - ts * 0.6, 0); g.lineTo(x + ts * 0.6, 0); g.lineTo(x, hh); g.closePath(); g.fill(); });
    for (let i = 0; i < 24; i++) { const x = ((hash(i) * W - cx * 0.35 * (0.4 + hash(i + 3)) + Math.sin(t + i) * 8) % W + W) % W; const y = ((hash(i + 9) * H + t * 6 * (0.3 + hash(i + 5))) % H); g.fillStyle = `rgba(190,240,255,${0.25 + hash(i + 1) * 0.4})`; g.fillRect(x, y, 2, 2); }
  } else if (world === 'desert') {
    g.fillStyle = '#fff2c0'; g.beginPath(); g.arc(W * 0.78, gy * 0.34, ts * 1.6, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,240,180,.35)'; g.beginPath(); g.arc(W * 0.78, gy * 0.34, ts * 2.4, 0, TAU); g.fill();
    repeat(W, ts * 15, cx * 0.12, (x, n) => { const b = ts * (5 + hash(n) * 2); const hh = b * 0.78; const by = gy - ts * 0.8; g.fillStyle = '#e8b878'; g.beginPath(); g.moveTo(x - b / 2, by); g.lineTo(x, by - hh); g.lineTo(x + b / 2, by); g.closePath(); g.fill(); g.fillStyle = '#c8935a'; g.beginPath(); g.moveTo(x, by - hh); g.lineTo(x + b / 2, by); g.lineTo(x + b * 0.1, by); g.closePath(); g.fill(); g.fillStyle = '#e8b878'; g.beginPath(); g.moveTo(x + b * 0.85, by); g.lineTo(x + b * 1.15, by - hh * 0.55); g.lineTo(x + b * 1.45, by); g.closePath(); g.fill(); });
    ridge(g, W, H, cx * 0.3, gy - ts * 0.8, ts * 1.4, ts * 16, '#f2c680', 1);
    ridge(g, W, H, cx * 0.5, gy - ts * 0.1, ts * 1.0, ts * 10, '#eab468', 4);
    repeat(W, ts * 9, cx * 0.5, (x, n) => { if (hash(n) < 0.4) return; g.fillStyle = '#6ab04a'; const s = ts * 0.35; g.fillRect(x - s * 0.3, gy - s * 3, s * 0.6, s * 3); g.fillRect(x - s * 1.1, gy - s * 2.2, s * 0.5, s * 1.1); g.fillRect(x - s * 1.1, gy - s * 1.2, s * 0.9, s * 0.4); g.fillRect(x + s * 0.6, gy - s * 2.6, s * 0.5, s * 1.3); g.fillRect(x + s * 0.2, gy - s * 1.5, s * 0.9, s * 0.4); });
  } else if (world === 'nile') {
    g.fillStyle = '#fff6a8'; g.beginPath(); g.arc(W * 0.16, gy * 0.24, ts * 1.0, 0, TAU); g.fill();
    for (let i = 0; i < 5; i++) { const span = W + ts * 8; const x = ((i * ts * 7.3 - cx * 0.1 - t * ts * 0.2) % span + span) % span - ts * 4; cloud(g, x, gy * (0.1 + hash(i + 2) * 0.28), ts * (1.2 + hash(i + 6)), 'rgba(255,255,255,.9)'); }
    // the river itself: a bright band with slow wave lines and feluccas
    g.fillStyle = '#3ab8d8'; g.fillRect(0, gy - ts * 1.15, W, ts * 1.15);
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1.5, ts * 0.05);
    for (let rI = 0; rI < 3; rI++) { g.beginPath(); for (let x = 0; x <= W; x += 16) { const y = gy - ts * (0.3 + rI * 0.32) + Math.sin(x * 0.05 + t * 1.6 + rI * 2) * ts * 0.05; x === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    repeat(W, ts * 17, cx * 0.25, (x, n) => { const s = ts * (1.5 + hash(n) * 0.7); const by = gy - ts * 1.15; g.strokeStyle = '#7a4a22'; g.lineWidth = ts * 0.07; g.beginPath(); g.moveTo(x, by); g.lineTo(x, by - s * 1.5); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, by - s * 1.5); g.lineTo(x + s * 0.85, by - s * 0.25); g.lineTo(x, by - s * 0.25); g.closePath(); g.fill(); g.fillStyle = '#a8642e'; g.fillRect(x - s * 0.55, by - s * 0.12, s * 1.15, s * 0.13); });
    ridge(g, W, H, cx * 0.45, gy - ts * 0.15, ts * 0.7, ts * 11, '#5cc86a', 2);
    repeat(W, ts * 4.2, cx * 0.55, (x, n) => { if (hash(n) < 0.35) return; g.strokeStyle = '#2f9e4a'; g.lineWidth = ts * 0.06; const hh = ts * (0.9 + hash(n + 3) * 0.7); for (let b = -1; b <= 1; b++) { g.beginPath(); g.moveTo(x, gy); g.quadraticCurveTo(x + b * ts * 0.22, gy - hh * 0.6, x + b * ts * 0.4, gy - hh); g.stroke(); } });
  } else if (world === 'temple') {
    g.fillStyle = '#fff2c0'; g.beginPath(); g.arc(W * 0.85, gy * 0.3, ts * 1.4, 0, TAU); g.fill();
    ridge(g, W, H, cx * 0.15, gy - ts * 0.9, ts * 1.5, ts * 15, '#eec27e', 4);
    // a long colonnade marching behind the playfield
    repeat(W, ts * 3.4, cx * 0.35, (x, n) => { const cw = ts * 0.85; const chh = ts * (3.4 + hash(n) * 0.5); g.fillStyle = '#dcb26a'; g.fillRect(x, gy - chh, cw, chh); g.fillStyle = '#c49a48'; g.fillRect(x, gy - chh, cw, ts * 0.5); g.fillRect(x - ts * 0.12, gy - chh - ts * 0.28, cw + ts * 0.24, ts * 0.3); g.fillStyle = 'rgba(120,80,20,.35)'; g.fillRect(x + cw * 0.62, gy - chh, cw * 0.16, chh); });
    ridge(g, W, H, cx * 0.5, gy - ts * 0.1, ts * 0.8, ts * 10, '#e2b96e', 1);
    repeat(W, ts * 13, cx * 0.5, (x, n) => { if (hash(n) < 0.45) return; const s = ts * 0.8; g.fillStyle = '#8a5a24'; g.beginPath(); g.moveTo(x, gy); g.lineTo(x + s * 0.16, gy - s * 2.4); g.lineTo(x + s * 0.32, gy); g.closePath(); g.fill(); });
  } else if (world === 'shore') {
    g.fillStyle = '#fff6a8'; g.beginPath(); g.arc(W * 0.8, gy * 0.22, ts * 1.05, 0, TAU); g.fill();
    for (let i = 0; i < 4; i++) { const span = W + ts * 8; const x = ((i * ts * 8.1 - cx * 0.08 - t * ts * 0.3) % span + span) % span - ts * 4; cloud(g, x, gy * (0.1 + hash(i + 1) * 0.26), ts * (1.3 + hash(i + 5)), 'rgba(255,255,255,.92)'); }
    // the Mediterranean: horizon band, sparkle and rolling wave crests
    g.fillStyle = '#2a9ad8'; g.fillRect(0, gy - ts * 1.5, W, ts * 1.5);
    g.fillStyle = 'rgba(255,255,255,.5)';
    for (let i = 0; i < 26; i++) { const x = ((hash(i * 3) * W - cx * 0.2 + Math.sin(t * 2 + i) * 6) % W + W) % W; const y = gy - ts * (0.25 + hash(i + 7) * 1.1); g.fillRect(x, y, ts * 0.22, Math.max(1.5, ts * 0.045)); }
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = Math.max(1.5, ts * 0.06);
    for (let rI = 0; rI < 2; rI++) { g.beginPath(); for (let x = 0; x <= W; x += 14) { const y = gy - ts * (0.35 + rI * 0.55) + Math.sin(x * 0.06 + t * 2.2 + rI * 2.4) * ts * 0.06; x === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    // gulls
    g.strokeStyle = '#3a6a8a'; g.lineWidth = Math.max(1.5, ts * 0.045);
    repeat(W, ts * 9, cx * 0.3, (x, n) => { const y = gy - ts * (2.6 + hash(n) * 1.2) + Math.sin(t * 2 + n * 2) * ts * 0.12; const s = ts * 0.3; g.beginPath(); g.moveTo(x - s, y); g.quadraticCurveTo(x - s * 0.4, y - s * 0.55, x, y); g.quadraticCurveTo(x + s * 0.4, y - s * 0.55, x + s, y); g.stroke(); });
    ridge(g, W, H, cx * 0.5, gy - ts * 0.05, ts * 0.55, ts * 9, '#eed88e', 3);
  } else if (world === 'oasis') {
    g.fillStyle = '#fff6a8'; g.beginPath(); g.arc(W * 0.2, gy * 0.24, ts * 1.0, 0, TAU); g.fill();
    ridge(g, W, H, cx * 0.12, gy - ts * 1.1, ts * 1.8, ts * 16, '#f0cd82', 1);
    ridge(g, W, H, cx * 0.3, gy - ts * 0.5, ts * 1.1, ts * 12, '#e4bc66', 5);
    // the spring: a turquoise pool in front of the dunes
    g.fillStyle = '#3ec8b8'; g.beginPath(); g.ellipse(W * 0.5 - ((cx * 0.42) % (W + ts * 10)) + ts * 5, gy - ts * 0.12, ts * 2.6, ts * 0.3, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(W * 0.5 - ((cx * 0.42) % (W + ts * 10)) + ts * 5, gy - ts * 0.16, ts * 1.7, ts * 0.16, 0, 0, TAU); g.fill();
    repeat(W, ts * 5.2, cx * 0.5, (x, n) => { const s = ts * (1.5 + hash(n) * 0.8); g.strokeStyle = '#8a5a24'; g.lineWidth = ts * 0.13; g.beginPath(); g.moveTo(x, gy); g.quadraticCurveTo(x + s * 0.12, gy - s * 1.1, x + s * 0.3, gy - s * 1.9); g.stroke(); g.strokeStyle = '#38a844'; g.lineWidth = ts * 0.09; for (let f = 0; f < 6; f++) { const a = Math.PI * (0.08 + f * 0.17); g.beginPath(); g.moveTo(x + s * 0.3, gy - s * 1.9); g.quadraticCurveTo(x + s * 0.3 + Math.cos(a) * s * 0.55, gy - s * 1.9 - Math.sin(a) * s * 0.5 - s * 0.18, x + s * 0.3 + Math.cos(a) * s * 0.95, gy - s * 1.9 - Math.sin(a) * s * 0.42 + s * 0.22); g.stroke(); } g.fillStyle = '#e8a83a'; for (let d = 0; d < 3; d++) { g.beginPath(); g.arc(x + s * 0.3 + (hash(n + d) - 0.5) * s * 0.7, gy - s * (1.55 + hash(n + d + 4) * 0.25), ts * 0.09, 0, TAU); g.fill(); } });
  } else {
    repeat(W, ts * 11, cx * 0.1, (x, n) => { const b = ts * (7 + hash(n) * 3); const hh = b * 0.75; const by = gy - ts * 0.4; g.fillStyle = '#b4c8e6'; g.beginPath(); g.moveTo(x - b / 2, by); g.lineTo(x, by - hh); g.lineTo(x + b / 2, by); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - b * 0.14, by - hh * 0.72); g.lineTo(x, by - hh); g.lineTo(x + b * 0.14, by - hh * 0.72); g.lineTo(x + b * 0.05, by - hh * 0.66); g.lineTo(x - b * 0.04, by - hh * 0.74); g.closePath(); g.fill(); });
    repeat(W, ts * 34, cx * 0.2, (x) => { const c = '#9ab4d8'; g.fillStyle = c; const b = gy - ts * 0.6; g.fillRect(x, b - ts * 3, ts * 4, ts * 3); g.fillRect(x - ts * 0.6, b - ts * 4.5, ts * 1.4, ts * 4.5); g.fillRect(x + ts * 3.2, b - ts * 4.5, ts * 1.4, ts * 4.5); g.beginPath(); g.moveTo(x - ts * 0.8, b - ts * 4.5); g.lineTo(x + ts * 0.1, b - ts * 6); g.lineTo(x + ts, b - ts * 4.5); g.fill(); g.beginPath(); g.moveTo(x + ts * 3, b - ts * 4.5); g.lineTo(x + ts * 3.9, b - ts * 6); g.lineTo(x + ts * 4.8, b - ts * 4.5); g.fill(); g.fillStyle = '#fff'; g.fillRect(x, b - ts * 3.1, ts * 4, ts * 0.2); });
    repeat(W, ts * 3.2, cx * 0.4, (x, n) => { const s = ts * (0.7 + hash(n) * 0.5); for (let l = 0; l < 3; l++) { g.fillStyle = '#4a8c78'; g.beginPath(); g.moveTo(x, gy - s * (1.1 + l * 0.8) - ts * 0.2); g.lineTo(x + s * (0.65 - l * 0.12), gy - s * (0.1 + l * 0.8)); g.lineTo(x - s * (0.65 - l * 0.12), gy - s * (0.1 + l * 0.8)); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, gy - s * (1.1 + l * 0.8) - ts * 0.2); g.lineTo(x + s * 0.22, gy - s * (0.75 + l * 0.8)); g.lineTo(x - s * 0.22, gy - s * (0.75 + l * 0.8)); g.closePath(); g.fill(); } });
    g.fillStyle = 'rgba(255,255,255,.9)';
    for (let i = 0; i < 46; i++) { const sp = 0.4 + hash(i + 3) * 0.9; const x = ((hash(i) * W - cx * 0.3 * sp + Math.sin(t * 0.8 + i) * 12) % W + W) % W; const y = (hash(i + 9) * H + t * 36 * sp) % H; g.beginPath(); g.arc(x, y, 1.4 + hash(i + 5) * 1.6, 0, TAU); g.fill(); }
  }
  if (variant === 1) {
    // pennant bunting strung across the top of the golden-hour visit — the
    // unmistakable marker that this level's backdrop differs from its pair.
    const cols = ['#ff5a8a', '#ffd23a', '#6ae0ff', '#7ae08a'];
    g.strokeStyle = 'rgba(60,40,20,.55)'; g.lineWidth = Math.max(1.5, ts * 0.045);
    repeat(W, ts * 7, cx * 0.45, (x0) => {
      const y0 = gy - ts * 5.1; const sag = ts * 0.55;
      g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + ts * 3.5, y0 + sag * 2, x0 + ts * 7, y0); g.stroke();
      for (let f = 0; f < 6; f++) {
        const u = (f + 0.5) / 6; const bx = x0 + ts * 7 * u; const by = y0 + sag * 2 * u * (1 - u) * 2;
        g.fillStyle = cols[f % 4]; g.beginPath(); g.moveTo(bx - ts * 0.3, by); g.lineTo(bx + ts * 0.3, by); g.lineTo(bx, by + ts * 0.62); g.closePath(); g.fill();
      }
    });
  }
}

// ---------- things ----------
const WATER = { cave: ['#3a2a7a', '#140c34'], temple: ['#4a3a2a', '#1c140c'], desert: ['#d8a04a', '#8a5a1a'], snow: ['#9ad4f4', '#3a78b0'] };
/** The water (sand, darkness) under the ground line: seen wherever the level has a pit. */
export function drawWater(g, world, W, H, off, ts, top, t) {
  if (top >= H) return;
  const c = WATER[world] || ['#4ab8e8', '#1a5a9a'];
  const gr = g.createLinearGradient(0, top, 0, H); gr.addColorStop(0, c[0]); gr.addColorStop(1, c[1]);
  g.fillStyle = gr; g.fillRect(0, top, W, H - top);
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1.5, ts * 0.06); g.lineCap = 'round';
  for (let row = 0; row < 3; row++) {
    const per = ts * 1.8; const y = top + ts * (0.22 + row * 0.62);
    for (let x = -(((off + t * ts * (row % 2 ? -0.5 : 0.6)) % per + per) % per); x < W + per; x += per) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + ts * 0.3, y - ts * 0.13, x + ts * 0.6, y); g.stroke(); }
  }
}

/** A grass tuft, sometimes with a flower, standing on top of a ground tile. */
export function drawTuft(g, P, world, x, y, ts, n, t = 0) {
  const sway = Math.sin(t * 2.2 + n) * ts * 0.06; // the wind
  const k = hash(n);
  if (world === 'cave' || world === 'temple' || world === 'snow' || k < 0.45) return;
  const bx = x + ts * (0.2 + hash(n + 5) * 0.6);
  g.strokeStyle = world === 'desert' || world === 'shore' ? '#8a9a3a' : P.topD; g.lineWidth = Math.max(1.5, ts * 0.07); g.lineCap = 'round';
  g.beginPath();
  for (const d of [-0.14, 0, 0.14]) { g.moveTo(bx, y + 1); g.quadraticCurveTo(bx + ts * d * 0.6, y - ts * 0.14, bx + sway + ts * d * 1.4, y - ts * (d ? 0.22 : 0.3)); }
  g.stroke();
  if (k > 0.82) {
    g.fillStyle = k > 0.91 ? '#ff7aa8' : '#fff'; g.beginPath();
    for (let i = 0; i < 5; i++) g.arc(bx + Math.cos((i / 5) * TAU) * ts * 0.07, y - ts * 0.34 + Math.sin((i / 5) * TAU) * ts * 0.07, ts * 0.055, 0, TAU);
    g.fill(); g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(bx, y - ts * 0.34, ts * 0.05, 0, TAU); g.fill();
  }
}

function ell(g, x, y, rx, ry, fill, stroke, rot = 0) { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) g.stroke(); }

/** The hero, a round fox kid. o: { x, y (screen px, bottom centre), s, face, vx, vy, ground, t, h, girl, inv } */
export function drawHero(g, o) {
  const { s, t } = o;
  const speed = Math.min(1, Math.abs(o.vx) / 6.2);
  const air = !o.ground;
  const ph = t * 16;
  g.save();
  if (o.inv > 0 && Math.floor(t * 14) % 2 === 0) g.globalAlpha = 0.4;
  g.translate(o.x, o.y); g.scale(s * o.face, s);
  const k = Math.min(1, Math.abs(o.vy) / 16);
  if (air) g.scale(1 - 0.12 * k, 1 + 0.16 * k);
  if (o.sq) g.scale(1 + 0.26 * o.sq, 1 - 0.3 * o.sq); // G2: landing squash (o.sq decays 1→0 in main)
  const bob = !air && speed > 0.1 ? Math.abs(Math.sin(ph)) * 0.07 : !air ? Math.sin(t * 3) * 0.012 : 0;
  g.translate(0, -bob);
  g.lineWidth = 0.055; g.lineJoin = 'round'; g.strokeStyle = '#4a2a12';
  const big = o.h > 1.2;
  const hy = -(o.h - 0.43);
  const orange = '#ff9a3c'; const cream = '#ffeccc';
  // tail
  const wag = Math.sin(t * (air ? 12 : 7)) * 0.12 - speed * 0.2;
  g.save(); g.translate(-0.3, hy + (big ? 0.7 : 0.5)); g.rotate(-0.6 + wag);
  ell(g, -0.16, 0, 0.26, 0.13, orange, true); ell(g, -0.36, 0, 0.1, 0.09, '#fff', false);
  g.restore();
  // feet
  for (let i = 0; i < 2; i++) {
    const sgn = i ? 1 : -1;
    let fx = sgn * 0.17; let fy = -0.08;
    if (air) { fx = sgn * 0.2 + 0.05; fy = -0.2; } else if (speed > 0.1) { fx += Math.sin(ph + i * Math.PI) * 0.15 * speed; fy -= Math.max(0, Math.cos(ph + i * Math.PI)) * 0.12 * speed; }
    ell(g, fx, fy, 0.14, 0.09, '#3a78d8', true);
  }
  // torso
  if (big) { ell(g, 0, -0.52, 0.33, 0.46, orange, true); ell(g, 0.05, -0.5, 0.2, 0.3, cream, false); g.fillStyle = '#ffd23a'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.05 : 0.11; const a = -Math.PI / 2 + (i * Math.PI) / 5; g.lineTo(0.05 + Math.cos(a) * r, -0.5 + Math.sin(a) * r); } g.closePath(); g.fill(); }
  else { ell(g, 0, -0.28, 0.29, 0.25, orange, true); ell(g, 0.05, -0.26, 0.17, 0.16, cream, false); }
  // ears
  for (const sg of [-1, 1]) {
    g.fillStyle = orange; g.beginPath(); g.moveTo(sg * 0.38, hy - 0.12); g.lineTo(sg * 0.34, hy - 0.62); g.lineTo(sg * 0.08, hy - 0.34); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ff9ec0'; g.beginPath(); g.moveTo(sg * 0.31, hy - 0.2); g.lineTo(sg * 0.31, hy - 0.5); g.lineTo(sg * 0.14, hy - 0.32); g.closePath(); g.fill();
  }
  // head
  ell(g, 0, hy, 0.43, 0.4, orange, true);
  ell(g, 0.13, hy + 0.1, 0.24, 0.17, cream, false);
  // eyes
  const blink = (t % 3.4) < 0.13;
  for (const ex of [0.04, 0.27]) {
    ell(g, ex, hy - 0.05, 0.1, blink ? 0.015 : 0.13, '#fff', true);
    if (!blink) { ell(g, ex + 0.03, hy - 0.04, 0.055, 0.075, '#2a1a0a', false); ell(g, ex + 0.05, hy - 0.08, 0.02, 0.025, '#fff', false); }
  }
  ell(g, 0.36, hy + 0.04, 0.05, 0.04, '#3a2210', false);
  ell(g, 0.17, hy + 0.2, 0.08, 0.05, 'rgba(255,110,130,.55)', false);
  g.beginPath(); g.strokeStyle = '#3a2210'; g.lineWidth = 0.035;
  if (air) { g.ellipse(0.28, hy + 0.17, 0.05, 0.06, 0, 0, TAU); g.fillStyle = '#7a2a2a'; g.fill(); } else { g.arc(0.27, hy + 0.1, 0.07, 0.15, 2.6); }
  g.stroke(); g.lineWidth = 0.055; g.strokeStyle = '#4a2a12';
  // scarf
  const sc = o.girl ? '#ff6aa8' : '#ffd23a';
  ell(g, 0.02, hy + 0.36, 0.3, 0.08, sc, true);
  g.fillStyle = sc; g.beginPath(); g.moveTo(-0.2, hy + 0.34); g.quadraticCurveTo(-0.5 - speed * 0.3, hy + 0.3 + Math.sin(t * 11) * 0.07, -0.55 - speed * 0.35, hy + 0.5 + Math.sin(t * 9) * 0.07); g.quadraticCurveTo(-0.35, hy + 0.5, -0.12, hy + 0.42); g.closePath(); g.fill(); g.stroke();
  if (o.girl) { g.fillStyle = '#ff6aa8'; g.beginPath(); g.moveTo(-0.1, hy - 0.4); g.lineTo(-0.34, hy - 0.52); g.lineTo(-0.34, hy - 0.28); g.closePath(); g.moveTo(-0.1, hy - 0.4); g.lineTo(0.12, hy - 0.52); g.lineTo(0.12, hy - 0.28); g.closePath(); g.fill(); g.stroke(); ell(g, -0.1, hy - 0.4, 0.06, 0.06, '#ffd23a', true); }
  g.restore();
}

/** A walking bug. o: { x, y (screen, bottom centre), s, t, dir, squash (0..1) } */
export function drawBug(g, o) {
  const { s, t } = o;
  g.save(); g.translate(o.x, o.y); g.scale(s, s);
  g.lineWidth = 0.05; g.strokeStyle = '#2a1040'; g.lineJoin = 'round';
  if (o.squash > 0) g.scale(1 + 0.35 * o.squash, 1 - 0.78 * o.squash);
  const step = Math.sin(t * 12);
  ell(g, -0.2, -0.06 - Math.max(0, step) * 0.05, 0.14, 0.08, '#4a2a6a', true);
  ell(g, 0.2, -0.06 - Math.max(0, -step) * 0.05, 0.14, 0.08, '#4a2a6a', true);
  g.fillStyle = '#9a4ad8'; g.beginPath(); g.ellipse(0, -0.12, 0.46, 0.5, 0, Math.PI, 0); g.lineTo(0.46, -0.12); g.lineTo(-0.46, -0.12); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#d8a0f4'; for (const [x, y, r] of [[-0.25, -0.4, 0.07], [0.28, -0.32, 0.06], [0.0, -0.55, 0.05]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  for (const ex of [-0.15, 0.15]) { ell(g, ex, -0.24, 0.1, 0.12, '#fff', true); ell(g, ex + o.dir * 0.03, -0.23, 0.05, 0.065, '#2a1040', false); }
  g.beginPath(); g.moveTo(-0.28, -0.4); g.lineTo(-0.06, -0.34); g.moveTo(0.28, -0.4); g.lineTo(0.06, -0.34); g.stroke();
  g.restore();
}

export function drawMushroom(g, x, y, s, t) {
  // the power-up is a big ripe date (the name is kept for the code that calls it)
  const bob = Math.sin(t * 5) * s * 0.04;
  g.save(); g.translate(x, y - s * 0.45 + bob); g.rotate(Math.sin(t * 3) * 0.12);
  g.fillStyle = 'rgba(255,220,90,.35)'; g.beginPath(); g.arc(0, 0, s * 0.62, 0, TAU); g.fill();
  const gr = g.createLinearGradient(-s * 0.3, 0, s * 0.3, 0); gr.addColorStop(0, '#6a2408'); gr.addColorStop(0.45, '#c05a18'); gr.addColorStop(1, '#7a2c0a');
  g.fillStyle = gr; g.strokeStyle = '#4a1804'; g.lineWidth = s * 0.05; g.beginPath(); g.ellipse(0, s * 0.03, s * 0.3, s * 0.42, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = '#e8b040'; g.beginPath(); g.ellipse(0, -s * 0.37, s * 0.16, s * 0.08, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(-s * 0.11, -s * 0.08, s * 0.06, s * 0.15, 0.2, 0, TAU); g.fill();
  g.restore();
}

export function drawCoin(g, x, y, s, t, ph) {
  const w = Math.abs(Math.cos(t * 4 + ph)) * 0.34 + 0.06;
  g.save(); g.translate(x, y); g.scale(s, s);
  ell(g, 0, 0, w, 0.34, '#ffcf1a', false); g.lineWidth = 0.05; g.strokeStyle = '#b87808'; g.beginPath(); g.ellipse(0, 0, w, 0.34, 0, 0, TAU); g.stroke();
  if (w > 0.18) { ell(g, 0, 0, w * 0.55, 0.2, '#ffe86a', false); }
  g.restore();
}

export function drawPipe(g, P, x, y, s, cap, tall) {
  // x,y: screen top-left of the 2-wide, 1-high piece. Drawn as a ringed palm trunk, the same solid size as before.
  const w = s * 2, tx = x + s * 0.18, tw = w - s * 0.36;
  const gr = g.createLinearGradient(tx, 0, tx + tw, 0); gr.addColorStop(0, '#6a4020'); gr.addColorStop(0.45, '#b07a40'); gr.addColorStop(1, '#5a3418');
  g.fillStyle = gr; g.fillRect(tx, y, tw, s + 1);
  g.strokeStyle = 'rgba(50,28,10,.75)'; g.lineWidth = s * 0.06;
  for (let k = 0; k < 3; k++) { const yy = y + s * (0.18 + k * 0.33); g.beginPath(); g.moveTo(tx, yy); g.quadraticCurveTo(tx + tw / 2, yy + s * 0.16, tx + tw, yy); g.stroke(); }
  g.beginPath(); g.moveTo(tx, y); g.lineTo(tx, y + s); g.moveTo(tx + tw, y); g.lineTo(tx + tw, y + s); g.stroke();
  if (cap) {
    const cx = x + s;
    g.fillStyle = '#2e8a3c'; g.strokeStyle = '#1a5a28'; g.lineWidth = s * 0.04;
    for (const [dx, dy] of [[-1.25, 0.34], [-0.85, -0.05], [-0.3, -0.2], [0.3, -0.2], [0.85, -0.05], [1.25, 0.34]]) {
      g.beginPath(); g.moveTo(cx, y + s * 0.3); g.quadraticCurveTo(cx + dx * s * 0.6, y + (dy - 0.3) * s, cx + dx * s, y + (dy + 0.2) * s); g.quadraticCurveTo(cx + dx * s * 0.55, y + (dy + 0.12) * s, cx, y + s * 0.3); g.fill(); g.stroke();
    }
    g.fillStyle = '#8a3a14'; g.beginPath(); g.ellipse(cx, y + s * 0.3, s * 0.42, s * 0.24, 0, 0, TAU); g.fill();
  }
  void tall; void P; void w;
}

export function drawFlag(g, s, x, topY, groundY, t, hue) {
  // pole at screen x, from topY to groundY
  g.save(); g.strokeStyle = '#e8e8f0'; g.lineWidth = s * 0.12; g.beginPath(); g.moveTo(x, topY); g.lineTo(x, groundY); g.stroke();
  g.strokeStyle = '#8a8aa0'; g.lineWidth = s * 0.03; g.beginPath(); g.moveTo(x + s * 0.04, topY); g.lineTo(x + s * 0.04, groundY); g.stroke();
  g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(x, topY - s * 0.12, s * 0.2, 0, TAU); g.fill(); g.strokeStyle = '#a87808'; g.lineWidth = s * 0.04; g.stroke();
  // a lantern (فانوس) hanging from the post: it glows in the flag's colour
  const lx = x + s * 0.85, ly = topY + s * 0.75 + Math.sin(t * 2.4) * s * 0.07;
  g.strokeStyle = '#8a5a14'; g.lineWidth = s * 0.07; g.beginPath(); g.moveTo(x, topY + s * 0.08); g.lineTo(lx, topY + s * 0.08); g.lineTo(lx, ly - s * 0.5); g.stroke();
  const glow = g.createRadialGradient(lx, ly, 0, lx, ly, s * 1.1); glow.addColorStop(0, 'rgba(255,220,120,.75)'); glow.addColorStop(1, 'rgba(255,220,120,0)');
  g.fillStyle = glow; g.beginPath(); g.arc(lx, ly, s * 1.1, 0, TAU); g.fill();
  g.fillStyle = hue; g.strokeStyle = '#8a5a14'; g.lineWidth = s * 0.06;
  g.beginPath(); g.moveTo(lx - s * 0.2, ly - s * 0.34); g.lineTo(lx + s * 0.2, ly - s * 0.34); g.lineTo(lx + s * 0.38, ly); g.lineTo(lx + s * 0.2, ly + s * 0.36); g.lineTo(lx - s * 0.2, ly + s * 0.36); g.lineTo(lx - s * 0.38, ly); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(lx - s * 0.24, ly - s * 0.36); g.quadraticCurveTo(lx, ly - s * 0.75, lx + s * 0.24, ly - s * 0.36); g.fillStyle = '#d8a028'; g.fill(); g.stroke();
  g.fillStyle = '#fff3c0'; g.beginPath(); g.ellipse(lx, ly, s * 0.13, s * 0.22, 0, 0, TAU); g.fill();
  g.restore();
}

/** A world's signature set-piece, drawn standing on the ground line.
 *  x: screen px of its centre, groundY: screen px of the ground surface, s: tile px.
 *  Pure decoration — never solid, never interactive. */
export function drawLandmark(g, kind, x, groundY, s, t) {
  g.save(); g.translate(x, groundY); g.lineJoin = 'round';
  const stone = '#dcb26a'; const stoneD = '#b8892a';
  if (kind === 'sphinx') {
    g.fillStyle = stone; g.fillRect(-s * 1.7, -s * 0.85, s * 3.1, s * 0.85); // body
    g.fillRect(s * 1.05, -s * 1.9, s * 0.95, s * 1.9); // chest/head block
    g.beginPath(); g.arc(s * 1.52, -s * 2.15, s * 0.52, 0, TAU); g.fill(); // head
    g.fillStyle = stoneD; g.fillRect(s * 1.0, -s * 2.62, s * 1.05, s * 0.22); // headdress band
    g.fillRect(-s * 1.7, -s * 0.3, s * 3.1, s * 0.1);
    g.fillStyle = '#8a5a24'; g.beginPath(); g.arc(s * 1.66, -s * 2.2, s * 0.07, 0, TAU); g.fill(); // eye
    g.fillRect(-s * 2.15, -s * 0.5, s * 0.5, s * 0.5); // front paw hint
  } else if (kind === 'lighthouse') {
    for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#f4f0e6' : '#e8564a'; const w = s * (1.05 - i * 0.09); g.fillRect(-w / 2, -s * (0.75 + i * 0.72), w, s * 0.72); }
    g.fillStyle = '#3a4a5a'; g.fillRect(-s * 0.42, -s * 4.65, s * 0.84, s * 0.3);
    const sw = 0.5 + 0.5 * Math.sin(t * 1.4);
    g.fillStyle = `rgba(255,240,160,${0.25 + 0.3 * sw})`; g.beginPath(); g.moveTo(0, -s * 4.5); g.lineTo(s * 3.4, -s * (4.9 - sw * 0.8)); g.lineTo(s * 3.4, -s * (3.9 - sw * 0.8)); g.closePath(); g.fill();
    g.fillStyle = '#ffe45a'; g.beginPath(); g.arc(0, -s * 4.5, s * 0.2, 0, TAU); g.fill();
    g.fillStyle = '#7a8a96'; g.fillRect(-s * 1.3, -s * 0.18, s * 2.6, s * 0.18); // rocks
  } else if (kind === 'palms') {
    g.fillStyle = '#3ec8b8'; g.beginPath(); g.ellipse(0, -s * 0.1, s * 2.3, s * 0.28, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-s * 0.4, -s * 0.14, s * 1.3, s * 0.13, 0, 0, TAU); g.fill();
    for (const [px, ps] of [[-1.5, 1.15], [0.2, 1.45], [1.6, 1.0]]) {
      g.strokeStyle = '#8a5a24'; g.lineWidth = s * 0.13; g.beginPath(); g.moveTo(px * s, 0); g.quadraticCurveTo(px * s + s * 0.14, -s * 1.2 * ps, px * s + s * 0.34, -s * 2.1 * ps); g.stroke();
      g.strokeStyle = '#38a844'; g.lineWidth = s * 0.09;
      for (let f = 0; f < 6; f++) { const a = Math.PI * (0.08 + f * 0.17); g.beginPath(); g.moveTo(px * s + s * 0.34, -s * 2.1 * ps); g.quadraticCurveTo(px * s + s * 0.34 + Math.cos(a) * s * 0.6, -s * 2.1 * ps - Math.sin(a) * s * 0.5 - s * 0.2, px * s + s * 0.34 + Math.cos(a) * s * 1.0, -s * 2.1 * ps - Math.sin(a) * s * 0.42 + s * 0.24); g.stroke(); }
      g.fillStyle = '#e8a83a'; g.beginPath(); g.arc(px * s + s * 0.42, -s * 1.95 * ps, s * 0.1, 0, TAU); g.arc(px * s + s * 0.2, -s * 1.88 * ps, s * 0.09, 0, TAU); g.fill();
    }
  } else if (kind === 'columns') {
    g.fillStyle = stoneD; g.fillRect(-s * 2.3, -s * 0.22, s * 4.6, s * 0.22); // plinth
    for (const cxo of [-1.7, 0, 1.7]) {
      g.fillStyle = stone; g.fillRect(cxo * s - s * 0.34, -s * 3.1, s * 0.68, s * 2.9);
      g.fillStyle = stoneD; g.fillRect(cxo * s - s * 0.46, -s * 3.42, s * 0.92, s * 0.34);
      g.fillStyle = 'rgba(120,80,20,.3)'; g.fillRect(cxo * s + s * 0.12, -s * 3.1, s * 0.1, s * 2.9);
    }
    g.fillStyle = stone; g.fillRect(-s * 2.3, -s * 3.85, s * 4.6, s * 0.45); // lintel
    g.fillStyle = stoneD; g.beginPath(); g.arc(0, -s * 3.62, s * 0.13, 0, TAU); g.fill();
  } else if (kind === 'tomb') {
    g.fillStyle = '#8a6ab8'; g.beginPath(); g.moveTo(-s * 1.9, 0); g.lineTo(-s * 1.3, -s * 2.6); g.lineTo(s * 1.3, -s * 2.6); g.lineTo(s * 1.9, 0); g.closePath(); g.fill(); // rock face
    g.fillStyle = '#241a48'; g.fillRect(-s * 0.55, -s * 1.7, s * 1.1, s * 1.7); // doorway
    g.fillStyle = '#c8b060'; g.fillRect(-s * 0.72, -s * 1.95, s * 1.44, s * 0.25); // lintel
    g.fillStyle = '#7ae8f0'; g.beginPath(); g.moveTo(-s * 1.5, -s * 2.9); g.lineTo(-s * 1.32, -s * 2.35); g.lineTo(-s * 1.68, -s * 2.35); g.closePath(); g.fill(); // crystal
    g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(-s * 0.55, -s * 1.7, s * 0.2, s * 1.7);
  } else if (kind === 'monastery') {
    g.fillStyle = '#f6f2ea'; g.fillRect(-s * 1.6, -s * 1.7, s * 3.2, s * 1.7);
    g.fillRect(-s * 0.5, -s * 2.5, s * 1.0, s * 0.85);
    g.beginPath(); g.arc(0, -s * 2.5, s * 0.52, Math.PI, 0); g.fill(); // dome
    g.fillStyle = '#c8a83a'; g.fillRect(-s * 0.05, -s * 3.35, s * 0.1, s * 0.35); g.fillRect(-s * 0.17, -s * 3.22, s * 0.34, s * 0.09);
    g.fillStyle = '#3a2a4a'; g.beginPath(); g.moveTo(-s * 0.3, 0); g.lineTo(-s * 0.3, -s * 0.85); g.arc(0, -s * 0.85, s * 0.3, Math.PI, 0); g.lineTo(s * 0.3, 0); g.closePath(); g.fill(); // door
    g.fillStyle = '#ffe9a0'; g.fillRect(-s * 1.15, -s * 1.25, s * 0.34, s * 0.42); g.fillRect(s * 0.81, -s * 1.25, s * 0.34, s * 0.42);
  } else if (kind === 'sail') {
    g.strokeStyle = '#7a4a22'; g.lineWidth = s * 0.07; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -s * 2.3); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -s * 2.3); g.lineTo(s * 1.35, -s * 0.3); g.lineTo(0, -s * 0.3); g.closePath(); g.fill();
    g.fillStyle = '#ffd23a'; g.beginPath(); g.moveTo(0, -s * 2.3); g.lineTo(-s * 0.7, -s * 0.3); g.lineTo(0, -s * 0.3); g.closePath(); g.fill();
    g.fillStyle = '#a8642e'; g.fillRect(-s * 0.95, -s * 0.22, s * 1.9, s * 0.22);
  } else if (kind === 'saqia') {
    g.strokeStyle = '#7a4a22'; g.lineWidth = s * 0.12;
    g.beginPath(); g.moveTo(-s * 0.9, 0); g.lineTo(0, -s * 1.5); g.lineTo(s * 0.9, 0); g.stroke();
    g.strokeStyle = '#a8642e'; g.lineWidth = s * 0.1; g.beginPath(); g.arc(0, -s * 1.5, s * 0.95, 0, TAU); g.stroke();
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + t * 0.25; g.beginPath(); g.moveTo(0, -s * 1.5); g.lineTo(Math.cos(a) * s * 0.95, -s * 1.5 + Math.sin(a) * s * 0.95); g.stroke(); }
    g.fillStyle = '#3ab8d8'; g.beginPath(); g.ellipse(s * 0.2, -s * 0.08, s * 1.5, s * 0.18, 0, 0, TAU); g.fill();
  }
  g.restore();
}

/** The goal: an Egyptian temple gate, two sloping towers round a doorway. */
export function drawCastle(g, P, s, x, groundY, t) {
  const c = P.castle, bw = s * 3.6, bh = s * 2.7;
  g.save(); g.lineWidth = s * 0.06; g.strokeStyle = 'rgba(60,40,30,.6)';
  const slab = (pts, fill) => { g.fillStyle = fill; g.beginPath(); pts.forEach(([px, py], i) => g[i ? 'lineTo' : 'moveTo'](px, py)); g.closePath(); g.fill(); g.stroke(); };
  for (const [a, b] of [[x - s * 0.3, x + s * 1.3], [x + bw - s * 1.3, x + bw + s * 0.3]]) {
    slab([[a, groundY], [a + s * 0.28, groundY - bh - s * 0.7], [b - s * 0.28, groundY - bh - s * 0.7], [b, groundY]], c);
    slab([[a + s * 0.12, groundY - bh - s * 0.7], [a + s * 0.12, groundY - bh - s * 0.95], [b - s * 0.12, groundY - bh - s * 0.95], [b - s * 0.12, groundY - bh - s * 0.7]], '#2a9a90');
    g.fillStyle = 'rgba(120,70,20,.35)';
    for (let k = 0; k < 4; k++) g.fillRect(a + s * 0.5, groundY - bh + s * (0.2 + k * 0.55), s * 0.6, s * 0.14);
  }
  slab([[x + s * 1.15, groundY], [x + s * 1.15, groundY - bh * 0.72], [x + bw - s * 1.15, groundY - bh * 0.72], [x + bw - s * 1.15, groundY]], c);
  slab([[x + s * 1.0, groundY - bh * 0.72], [x + s * 0.9, groundY - bh * 0.72 - s * 0.3], [x + bw - s * 0.9, groundY - bh * 0.72 - s * 0.3], [x + bw - s * 1.0, groundY - bh * 0.72]], '#f0c040');
  g.fillStyle = '#3a2a2a'; g.fillRect(x + bw / 2 - s * 0.42, groundY - s * 1.45, s * 0.84, s * 1.45);
  g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(x + bw / 2, groundY - bh * 0.72 - s * 0.75 + Math.sin(t * 2) * s * 0.06, s * 0.32, 0, TAU); g.fill();
  g.restore();
}

/** Low warm sun, slanting rays, drifting clouds and haze over the whole picture (the cave has only the haze). */
export function drawMood(g, world, W, H, camX, gy, t) {
  g.save();
  if (world !== 'cave') {
    for (let i = 0; i < 4; i++) {
      const x = (((i * 0.31 + t * 0.008 - camX * 0.004) % 1.3 + 1.3) % 1.3 - 0.15) * W;
      const y = H * (0.07 + (i % 3) * 0.07);
      const r = W * (0.1 + (i % 2) * 0.05);
      for (const [dx, dy, k] of [[0, 0, 1], [0.8, 0.15, 0.7], [-0.8, 0.18, 0.65], [0.15, -0.35, 0.65]]) {
        const c = g.createRadialGradient(x + dx * r, y + dy * r, 0, x + dx * r, y + dy * r, r * k);
        c.addColorStop(0, 'rgba(255,246,232,.5)'); c.addColorStop(1, 'rgba(255,246,232,0)');
        g.fillStyle = c; g.fillRect(x + dx * r - r, y + dy * r - r, r * 2, r * 2);
      }
    }
    g.globalCompositeOperation = 'lighter';
    const sun = g.createRadialGradient(W * 0.88, H * 0.16, 0, W * 0.88, H * 0.16, Math.max(W, H) * 0.65);
    sun.addColorStop(0, 'rgba(255,214,140,.5)'); sun.addColorStop(0.12, 'rgba(255,180,100,.2)'); sun.addColorStop(1, 'rgba(255,160,90,0)');
    g.fillStyle = sun; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,214,150,.06)';
    for (let i = 0; i < 5; i++) {
      const a = 1.75 + i * 0.26 + Math.sin(t * 0.25 + i) * 0.04, R = Math.max(W, H);
      g.beginPath(); g.moveTo(W * 0.88, H * 0.16); g.lineTo(W * 0.88 + Math.cos(a) * R, H * 0.16 + Math.sin(a) * R); g.lineTo(W * 0.88 + Math.cos(a + 0.09) * R, H * 0.16 + Math.sin(a + 0.09) * R); g.fill();
    }
    g.globalCompositeOperation = 'source-over';
  }
  // leaves and petals carried by the wind
  for (let i = 0; i < 14; i++) {
    const x = (((i * 0.618 + t * (0.03 + (i % 3) * 0.012) - camX * 0.02) % 1.1) + 1.1) % 1.1 * W - W * 0.05;
    const y = H * (0.18 + ((i * 0.377) % 0.6)) + Math.sin(t * 1.4 + i * 2) * H * 0.025;
    g.fillStyle = world === 'snow' ? 'rgba(255,255,255,.9)' : world === 'cave' ? 'rgba(160,240,255,.7)' : i % 3 ? 'rgba(120,190,70,.85)' : 'rgba(255,150,170,.9)';
    g.beginPath(); g.ellipse(x, y, W * 0.009, W * 0.004, Math.sin(t * 2 + i), 0, TAU); g.fill();
  }
  const haze = g.createLinearGradient(0, gy - H * 0.22, 0, gy);
  haze.addColorStop(0, 'rgba(255,226,196,0)'); haze.addColorStop(1, world === 'cave' ? 'rgba(150,130,230,.22)' : 'rgba(255,226,196,.34)');
  g.fillStyle = haze; g.fillRect(0, gy - H * 0.22, W, H * 0.22);
  g.restore();
}
