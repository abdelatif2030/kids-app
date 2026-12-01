import { walkPose } from './walk.js';
// Placeholder vector parts (capsules) just to check the motion maths; real painted parts replace draw calls.
const spec = { thigh: 70, shin: 70, upperArm: 50, forearm: 50, hipY: 150, groundY: 280, stride: 150, cycleSec: 0.9 };
const cap = (g, x0, y0, x1, y1, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
function draw(g, t, ox) {
  const P = walkPose(spec, t);
  g.save(); g.translate(ox, 0);
  // ground with moving marks (ground scrolls at foot stance speed so planted feet stay fixed to marks)
  const speed = spec.stride / (spec.cycleSec * 0.6); // px per sec while foot on ground
  g.fillStyle = '#9bd36b'; g.fillRect(0, 282, 600, 40); g.fillStyle = '#e25'; for (let i = -1; i < 12; i++) { const x = ((i * 60 - (t * speed) % 60) + 600) % 600; g.fillRect(x, 286, 8, 8); }
  const cx = 300 + P.hx, hy = P.hy;
  // far limbs first (darker), body, near limbs
  const col = ['#5a7bd0', '#7aa0ff'];
  const legs = P.legs.map((l, i) => { const hxp = cx + (i ? 2 : -2); return { hxp, l }; });
  const dark = '#4a68b8';
  const order = [1, 0];
  for (const i of order) { const { hxp, l } = legs[i]; const c = i ? dark : '#7aa0ff'; const kx = hxp + Math.cos(l.th) * spec.thigh, ky = hy + Math.sin(l.th) * spec.thigh; cap(g, hxp, hy, kx, ky, 26, c); cap(g, kx, ky, kx + Math.cos(l.sh) * spec.shin, ky + Math.sin(l.sh) * spec.shin, 22, c); g.fillStyle = c; g.beginPath(); g.ellipse(kx + Math.cos(l.sh) * spec.shin + 10, ky + Math.sin(l.sh) * spec.shin, 22, 10, 0, 0, 7); g.fill(); if (i === 1) { /* far arm */ } }
  g.save(); g.translate(cx, hy - 20); g.rotate(P.lean);
  g.fillStyle = '#8fb4ff'; g.beginPath(); g.ellipse(0, -55, 55, 70, 0, 0, 7); g.fill();
  g.save(); g.translate(0, -120); g.rotate(P.headLag); g.fillStyle = '#9fc2ff'; g.beginPath(); g.arc(0, -25, 45, 0, 7); g.fill(); g.fillStyle = '#222'; g.beginPath(); g.arc(18, -28, 7, 0, 7); g.fill(); g.restore();
  for (const i of [1, 0]) { const a = P.arms[i]; const c = i ? dark : '#7aa0ff'; const sx = 0, sy = -95; const ex = sx + Math.cos(a.upper) * spec.upperArm, ey = sy + Math.sin(a.upper) * spec.upperArm; cap(g, sx, sy, ex, ey, 20, c); cap(g, ex, ey, ex + Math.cos(a.fore) * spec.forearm, ey + Math.sin(a.fore) * spec.forearm, 18, c); }
  g.restore(); g.restore();
}
const FR = 54, C = 6, W = 600, H = 330, FPS = 30;
const cv = document.getElementById('c'); cv.width = W * C; cv.height = H * Math.ceil(FR / C); const g = cv.getContext('2d');
for (let i = 0; i < FR; i++) { const x = (i % C) * W, y = Math.floor(i / C) * H; g.save(); g.beginPath(); g.rect(x, y, W, H); g.clip(); g.translate(x, y); g.fillStyle = '#cfeaff'; g.fillRect(0, 0, W, H); draw(g, i / FPS, 0); g.restore(); }
document.title = 'done';
