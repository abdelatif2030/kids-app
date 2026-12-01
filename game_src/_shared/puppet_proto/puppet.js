// 2D puppet rig: pivoted image parts with code-driven secondary motion. Works on any canvas (2D games) or as a texture (three.js billboard).
export async function loadParts(base, names) {
  const o = {}; await Promise.all(names.map((n) => new Promise((r) => { const i = new Image(); i.onload = () => { o[n] = i; r(); }; i.src = `${base}/${n}.png`; }))); return o;
}
const ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));
// draw a part rotated/scaled about a pivot (in source px), offset by (dx,dy)
function put(g, img, px, py, { rot = 0, sx = 1, sy = 1, dx = 0, dy = 0 } = {}) {
  g.save(); g.translate(px + dx, py + dy); g.rotate(rot); g.scale(sx, sy); g.drawImage(img, -px, -py); g.restore();
}
// tail drawn as vertical-ish strips so it can wave like a real tail (sine bend along its length)
function tail(g, img, t, amp) {
  const W = img.width, H = img.height, base = { x: 120, y: 290 }; const strips = 24;
  for (let i = 0; i < strips; i++) {
    const x0 = Math.floor(i * W / strips), w = Math.ceil(W / strips) + 1;
    const far = 1 - (x0 + w / 2) / base.x; // 0 at base, 1 at tip
    const f = Math.max(0, far);
    const dy = Math.sin(t * 3.1 - f * 2.4) * amp * f * f * 26, dyr = Math.sin(t * 3.1 - f * 2.4) * amp * f * 0.22;
    g.save(); g.translate(x0, 0); g.translate(0, dy - dyr * 20); g.drawImage(img, x0, 0, w, H, 0, 0, w, H); g.restore();
  }
}
/** Fox rig. t = seconds, st = {hop, cheer}. Returns nothing, draws into g (source px space 374x400). */
export function drawFox(g, P, t, st = {}) {
  const k = st.hop ?? 0;                                    // 0..1 hop phase
  const breathe = Math.sin(t * 2.6), sway = Math.sin(t * 1.4);
  const air = Math.sin(k * Math.PI);                        // height of hop
  const squash = k <= 0 ? 0 : (k < 0.15 ? k / 0.15 : (k > 0.85 ? (k - 0.85) / 0.15 : 0)); // crouch before, land after
  const stretch = air * 0.1, sy = 1 + breathe * 0.012 - squash * 0.1 + stretch, sx = 1 - breathe * 0.006 + squash * 0.07 - stretch * 0.5;
  const dy = -air * 70;
  g.save(); g.translate(0, dy);
  // tail (behind)
  g.save(); g.translate(0, 0); tail(g, P.tail, t + 0.3, 1 + air * 0.8); g.restore();
  // body pivots at its base so squash keeps feet planted
  const bx = 250, by = 395;
  g.save(); g.translate(bx, by); g.rotate(sway * 0.008); g.scale(sx, sy); g.translate(-bx, -by); g.drawImage(P.body, 0, 0); g.restore();
  // head: bobs with a one-beat delay (follow-through), tilts, looks around
  const dl = Math.sin(t * 2.6 - 0.7), look = Math.sin(t * 0.9) * 0.035, hdy = dl * 2.5 - squash * 10 + air * 3;
  const hp = { x: 250, y: 205 }, hrot = look + sway * 0.012 - air * 0.05 + squash * 0.04;
  // ears: flick on their own, lagging the head
  const flick = Math.max(0, Math.sin(t * 0.7) ** 9) * 0.16;
  g.save(); g.translate(0, hdy);
  g.save(); g.translate(hp.x, hp.y); g.rotate(hrot); g.translate(-hp.x, -hp.y);
  put(g, P.ear_l, 195, 100, { rot: -flick * 1.2 + Math.sin(t * 2.6 - 1.2) * 0.03 + air * 0.12 });
  put(g, P.ear_r, 320, 95, { rot: flick + Math.sin(t * 2.6 - 1.0) * 0.03 - air * 0.12 });
  g.drawImage(P.head, 0, 0);
  // blink: periodic lids closing from the top, with a smile-line
  const bt = (t % 3.2); const b = bt < 0.16 ? Math.sin(bt / 0.16 * Math.PI) : 0;
  if (b > 0.02) for (const [ex, ey, r] of [[234, 131, 27], [320, 127, 24]]) {
    g.save(); g.beginPath(); g.ellipse(ex, ey, r + 1, r + 1, 0, 0, 7); g.clip();
    g.fillStyle = '#fe8218'; g.fillRect(ex - r - 2, ey - r - 2, 2 * r + 4, (2 * r + 4) * b * 0.92);
    g.strokeStyle = '#6b2a0c'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - r, ey - r + 2 * r * b * 0.92); g.quadraticCurveTo(ex, ey - r + 2 * r * b * 0.92 + 5, ex + r, ey - r + 2 * r * b * 0.92); g.stroke(); g.restore(); }
  g.restore(); g.restore();
  g.restore();
}
