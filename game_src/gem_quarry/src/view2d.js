// Flat drawing of the same quarry for a phone without WebGL: coloured tiles and simple signs, same taps.
import { T, W } from './sim.js';

const SIGN = { [T.GEM]: '💎', [T.VEIN]: '🔮', [T.BARREL]: '🧨', [T.CAGE]: '🪲', [T.STONE]: '🟦', [T.SOCKET]: '⬜', [T.MIRROR]: '🪞', [T.EYE]: '🔆', [T.WHEEL]: '⚙️', [T.SOURCE]: '⛲', [T.LANTERN]: '🏮', [T.LAVA]: '🌋', [T.GEODE]: '🔷', [T.CHEST]: '🎁', [T.DOOR]: '🚪', [T.BOULDER]: '🪨' };

export function makeFlatView(host, before) {
  const cv = document.createElement('canvas');
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  host.insertBefore(cv, before);
  const g = cv.getContext('2d');
  let w = 1; let h = 1; let dpr = 1; let s = 30; let camY = 0; let th = null; let glints = [];
  const ox = () => (w - W * s) / 2;
  const project = (x, y) => [ox() + (x + 0.5) * s, h * 0.5 + (y - camY) * s];
  return {
    canvas: cv,
    setLevel(q, theme) { th = theme; camY = q.hero.y; },
    resize(W2, H2, d) { w = W2; h = H2; dpr = d; cv.width = Math.round(w * d); cv.height = Math.round(h * d); s = Math.min(w / (W + 0.4), h / 10); },
    project,
    pick(px, py) { return [Math.floor((px - ox()) / s), Math.round((py - h * 0.5) / s + camY)]; },
    glints: () => glints,
    draw(q, t, dt) {
      if (!th) return;
      camY += (q.hero.y - camY) * Math.min(1, dt * 4);
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = th.back; g.fillRect(0, 0, w, h);
      g.textAlign = 'center'; g.textBaseline = 'middle'; glints = [];
      for (let y = Math.floor(camY - h / s / 2) - 1; y <= camY + h / s / 2 + 1; y++) {
        if (y < 0) { g.fillStyle = th.sky[0]; g.fillRect(0, h * 0.5 + (y - camY - 0.5) * s, w, s + 1); continue; }
        if (y >= q.H) continue;
        for (let x = 0; x < W; x++) {
          const i = q.I(x, y); const c = q.g[i]; const [px, py] = project(x, y);
          const fill = c === T.E ? (q.wet[i] ? '#38b8f0' : null) : c === T.HARD ? th.hard : c === T.ROCK ? th.rock : c === T.BLACK ? '#241a36' : th.soil;
          if (fill) { g.fillStyle = fill; g.fillRect(px - s / 2 + 1, py - s / 2 + 1, s - 2, s - 2); }
          if (SIGN[c]) { g.font = `${s * 0.7}px system-ui`; g.fillText(SIGN[c], px, py); if (c === T.GEM) glints.push(i); }
          if (q.scarab.has(i)) { g.font = `${s * 0.5}px system-ui`; g.fillText('✨', px, py); }
        }
      }
      const [hx, hy] = project(q.hero.x, q.hero.y); g.font = `${s * 0.9}px system-ui`; g.fillText('🐭', hx, hy);
    },
    dispose() { cv.remove(); },
  };
}
