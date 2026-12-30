// Mars Farm, the flat layers: the sky behind the 3D island (world3d.js) and the signs, bubbles and effects in front of it.
import { GRID, REGIONS, CROPS, GOODS, HQ, themeForLevel } from './sim.js';
import { EMOJI } from './i18n.js';

export const sp = (G, gx, gy, z = 0) => [G.cw / 2 + ((gx - gy) * 32 - G.cam.x) * G.cam.s, G.vy + ((gx + gy) * 16 - z - G.cam.y) * G.cam.s];
const hash = (x, y) => (((x * 374761393 + y * 668265263) ^ (x * y * 2147483647 + 99)) >>> 0);
const TALL = { home: 1, bakery: 1, dairy: 1, juicer: 1, hq: 1, spaceport: 1 };
export const isTall = (k) => !!TALL[k];

function poly(G, pts, fill, stroke) {
  const g = G.g;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = Math.max(1, G.cam.s); g.stroke(); }
}
function ell(G, cx, cy, rx, ry, fill, stroke, a0 = 0, a1 = 6.2832) {
  const g = G.g; g.beginPath(); g.ellipse(cx, cy, Math.max(0.1, rx), Math.max(0.1, ry), 0, a0, a1);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = Math.max(1, G.cam.s); g.stroke(); }
}
function sky(G, cx, cy, rx, ry, fill) { const g = G.bg; g.beginPath(); g.ellipse(cx, cy, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, 6.2832); g.fillStyle = fill; g.fill(); }
// ---------- the sky, behind the 3D island ----------
function drawSky(G, th) {
  const g = G.bg; const W = G.cw; const H = G.ch;
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, th.sky[0]); gr.addColorStop(0.5, th.sky[1]); gr.addColorStop(0.85, th.sky[2]); gr.addColorStop(1, th.sky[3]);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) {
    const x = (hash(i, 3) % 1000) / 1000 * W; const y = (hash(i, 9) % 1000) / 1000 * H * 0.55;
    g.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(G.clock * 1.3 + i));
    g.fillStyle = '#fff'; g.fillRect(x, y, 1.5 + (i % 3) * 0.6, 1.5 + (i % 3) * 0.6);
  }
  g.globalAlpha = 1;
  const u = G.u;
  // a blue planet with a ring and a small moon
  const px = W * 0.82 - G.cam.x * 0.02; const py = H * 0.13;
  sky(G, px, py, u * 7, u * 7, th.planet); sky(G, px - u * 2, py - u * 2, u * 3, u * 2, 'rgba(255,255,255,.35)');
  sky(G, px + u * 2.5, py + u * 2.5, u * 3.5, u * 3, 'rgba(20,50,140,.35)');
  sky(G, W * 0.15, H * 0.2, u * 2.2, u * 2.2, th.moon); sky(G, W * 0.15 + u * 0.6, H * 0.2 - u * 0.4, u * 0.7, u * 0.7, '#b8a898');
  // far dunes
  for (let k = 0; k < 2; k++) {
    g.fillStyle = k ? th.dune[1] : th.dune[0];
    g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, H * (0.88 - k * 0.04) - Math.sin(x * 0.01 + k * 2 - G.cam.x * 0.002) * u * 3 - Math.sin(x * 0.027 + k) * u * 1.5);
    g.lineTo(W, H); g.closePath(); g.fill();
  }
  // drifting dust
  g.fillStyle = 'rgba(255,220,190,.10)';
  for (let i = 0; i < 6; i++) { const x = ((i * 233 + G.clock * (6 + i * 2)) % (W + 200)) - 100; sky(G, x, H * (0.62 + (i % 3) * 0.1), u * 18, u * 2.5, 'rgba(255,215,190,.10)'); }
}

function bubble(G, gx, gy, z, emoji) {
  const g = G.g; const s = G.cam.s;
  const [x, y0] = sp(G, gx, gy, z); const y = y0 - Math.abs(Math.sin(G.clock * 3 + gx)) * 4 * s;
  ell(G, x, y, 11 * s, 11 * s, 'rgba(255,255,255,.95)', '#a0527a');
  poly(G, [[x - 3 * s, y + 9 * s], [x + 3 * s, y + 9 * s], [x, y + 14 * s]], 'rgba(255,255,255,.95)');
  g.font = `${13 * s}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000';
  g.fillText(emoji, x, y + s);
}

function progress(G, b, z, good) {
  if (!b.q) return;
  const [x, y] = sp(G, b.x + 0.5, b.y + 0.5, z); const s = G.cam.s; const w = 22 * s;
  G.g.fillStyle = 'rgba(0,0,0,.45)'; G.g.fillRect(x - w / 2, y, w, 4 * s);
  G.g.fillStyle = '#7af0b0'; G.g.fillRect(x - w / 2, y, w * Math.min(1, b.t / GOODS[good].time), 4 * s);
}
function drawDrone(G, d) {
  const s = G.cam.s; const g = G.g; const u = Math.min(1, d.t / d.dur); const e = u * u * (3 - 2 * u);
  const [x0, y0] = sp(G, HQ.x + 1, HQ.y + 1, 40);
  const x = x0 + (G.cw + 80 - x0) * e; const y = y0 + (-80 - y0) * e - Math.sin(u * 3.1416) * 30 * s;
  g.strokeStyle = '#555'; g.lineWidth = 1.2 * s; g.beginPath(); g.moveTo(x - 8 * s, y); g.lineTo(x + 8 * s, y); g.stroke();
  for (const dx of [-8, 8]) ell(G, x + dx * s, y - 2 * s, 6 * s, 1.4 * s, `rgba(220,230,255,${0.4 + 0.3 * Math.sin(G.clock * 60)})`);
  ell(G, x, y + 1 * s, 5 * s, 3 * s, '#f0f4ff', '#6a70a0'); ell(G, x, y + 2 * s, 1.6 * s, 1.2 * s, '#ff5a6a');
  g.strokeStyle = '#555'; g.beginPath(); g.moveTo(x, y + 3 * s); g.lineTo(x, y + 8 * s); g.stroke();
  g.fillStyle = '#d8a050'; g.fillRect(x - 4 * s, y + 8 * s, 8 * s, 6 * s); g.strokeStyle = '#7a4a10'; g.strokeRect(x - 4 * s, y + 8 * s, 8 * s, 6 * s);
}
function drawPod(G, p) {
  const s = G.cam.s; const g = G.g; const u = Math.min(1, p.t / 0.9); const [x, y1] = sp(G, p.gx, p.gy, 0); const y = y1 - (1 - u * u) * 220 * s;
  ell(G, x, y + 14 * s * u, 5 * s, 2 * s, 'rgba(50,10,40,.3)');
  ell(G, x, y - 6 * s, 5 * s, 8 * s, '#f4f4fc', '#8a90b0'); ell(G, x, y - 8 * s, 2.4 * s, 2.4 * s, '#5ab0ff');
  if (u < 1) poly(G, [[x - 4 * s, y], [x + 4 * s, y], [x, y + 14 * s]], '#ffb030');
}
function drawLocks(G) {
  const g = G.g; const s = G.cam.s; const c = G.c;
  for (const r of REGIONS) {
    if (c.regions[r.id]) continue;
    const [x, y] = sp(G, r.x + r.w / 2, r.y + r.h / 2, 0);
    const ok = c.level >= r.level; const afford = ok && c.coins >= r.cost;
    const pulse = afford ? 1 + Math.sin(G.clock * 4) * 0.06 : 1;
    const label = ok ? `🔒 ${G.num(r.cost)}🪙` : `🔒⭐${G.num(r.level)}`;
    g.font = `900 ${10 * s * pulse}px Tajawal, system-ui, sans-serif`;
    const w = g.measureText(label).width + 12 * s; const h = 20 * s * pulse;
    g.fillStyle = afford ? '#3fbf6a' : ok ? '#7a5aa8' : '#5a4a68';
    g.strokeStyle = '#fff'; g.lineWidth = 2 * s;
    g.beginPath(); g.roundRect(x - w / 2, y - h / 2 - 6 * s, w, h, 7 * s); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(label, x, y - 6 * s);
  }
}

/** The bubbles and progress bars that float over buildings. */
function signs(G) {
  const c = G.c;
  for (const b of c.blds) {
    if (b.k === 'field') { if (b.crop && b.t >= CROPS[b.crop].time) bubble(G, b.x + 0.5, b.y + 0.5, 30, EMOJI[b.crop]); }
    else if (b.k === 'pen') {
      const milk = b.goats.some((x) => x.s === 'milk'); const hungry = b.goats.some((x) => x.s === 'hungry'); const want = b.goats.some((x) => x.want);
      if (want) bubble(G, b.x + 0.5, b.y + 0.5, 30, '❤️'); else if (milk) bubble(G, b.x + 0.5, b.y + 0.5, 30, '🥛'); else if (hungry && c.inv.wheat + c.inv.corn > 0) bubble(G, b.x + 0.5, b.y + 0.5, 30, EMOJI.wheat);
    } else if (b.k === 'hq') { if (c.orders.some((o) => c.canSend(o))) bubble(G, b.x + 1, b.y + 1, 56, '📦'); }
    else if (c.goodOf(b)) { const good = c.goodOf(b); progress(G, b, 4, good); if (b.out > 0) bubble(G, b.x + 0.5, b.y + 0.5, 46, EMOJI[good]); }
  }
}

export function drawWorld(G) {
  const g = G.g; const c = G.c;
  G.bg.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  drawSky(G, themeForLevel(c.level));
  G.view.draw(G);
  g.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  g.clearRect(0, 0, G.cw, G.ch);
  signs(G);
  drawLocks(G);
  for (const p of G.pods) drawPod(G, p);
  for (const d of G.drones) drawDrone(G, d);
  for (const p of G.parts) { g.globalAlpha = Math.max(0, 1 - p.t / p.life); g.fillStyle = p.col; g.beginPath(); g.arc(p.x, p.y, p.r * G.u * 0.5, 0, 6.3); g.fill(); }
  g.globalAlpha = 1;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${4.2 * G.u}px Tajawal, system-ui, sans-serif`;
  for (const f of G.fx) {
    const [x, y] = sp(G, f.gx, f.gy, 24 + f.t * 30);
    g.globalAlpha = Math.max(0, 1 - f.t); g.lineWidth = G.u * 0.9; g.strokeStyle = 'rgba(60,10,50,.9)'; g.fillStyle = '#fff';
    g.strokeText(f.text, x, y); g.fillText(f.text, x, y);
  }
  g.globalAlpha = 1;
}
