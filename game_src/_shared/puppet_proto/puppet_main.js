import { loadParts, drawFox } from './puppet.js';
const FR = 48, FPS = 24, C = 6; const cw = 420, ch = 460;
const P = await loadParts('fox', ['tail', 'body', 'head', 'ear_l', 'ear_r']);
const before = new Image(); before.src = '../../../assets/games/fox_family/art/fox.webp'; await new Promise((r) => (before.onload = r));
const cv = document.getElementById('c'); cv.width = cw * C * 2; cv.height = ch * Math.ceil(FR / C); const g = cv.getContext('2d');
for (let i = 0; i < FR; i++) {
  const t = i / FPS, x = (i % C) * cw * 2, y = Math.floor(i / C) * ch;
  g.fillStyle = '#cfeaff'; g.fillRect(x, y, cw * 2, ch);
  // before: static sprite, only a plain bounce
  g.save(); g.translate(x + 20, y + 30); g.drawImage(before, 0, Math.abs(Math.sin(t * 2)) * -8); g.restore();
  g.save(); g.translate(x + cw + 20, y + 30); const hop = (t % 2) / 0.9; drawFox(g, P, t, { hop: hop < 1 ? hop : 0 }); g.restore();
}
document.title = 'done';
