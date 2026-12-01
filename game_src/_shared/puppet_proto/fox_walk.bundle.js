// walk.js
var lerp = (a, b, t) => a + (b - a) * t;
var TAU = Math.PI * 2;
function ik2(hx, hy, fx, fy, a, b, dir = 1) {
  let dx = fx - hx, dy = fy - hy;
  let d = Math.hypot(dx, dy);
  const max = a + b - 0.01;
  if (d > max) {
    dx *= max / d;
    dy *= max / d;
    d = max;
  }
  const base = Math.atan2(dy, dx), cosA = (a * a + d * d - b * b) / (2 * a * d), A = Math.acos(Math.min(1, Math.max(-1, cosA)));
  const th = base - dir * A;
  const kx = hx + Math.cos(th) * a, ky = hy + Math.sin(th) * a;
  const sh = Math.atan2(fy - ky, fx - kx);
  return { th, sh, kx, ky };
}
function footPath(p, stride, lift, duty = 0.6) {
  p = (p % 1 + 1) % 1;
  if (p < duty) {
    const u2 = p / duty;
    return { x: lerp(stride / 2, -stride / 2, u2), lift: 0, ground: true };
  }
  const u = (p - duty) / (1 - duty), e = u * u * (3 - 2 * u);
  return { x: lerp(-stride / 2, stride / 2, e), lift: Math.sin(u * Math.PI) * lift, ground: false };
}

// fox_walk.js
var meta = await (await fetch("fox2/meta.json")).json();
var names = ["near_00", "near_01", "near_02", "near_03", "near_04", "near_05", "near_06", "near_07", "near_08", "near_09", "near_10", "far_00", "far_01", "far_02", "far_03", "far_04", "far_05", "far_06", "far_07", "far_08", "far_09"];
var IM = {};
await Promise.all(names.map((n) => new Promise((r) => {
  const i = new Image();
  i.onload = () => {
    IM[n] = i;
    r();
  };
  i.src = `fox2/${n}.png`;
})));
var CFG = { T: 0.82, H: 0.44, TL: 0.66, E: 0.32, L: 0.4, stride: 96, duty: 0.7, cycle: 1.25, ground: 620, startX: -170, W: 1280, H2: 720 };
var sLeg = (n) => CFG.L * Math.sqrt(2700 / (meta[n]?.disc || 2700));
var ang = (n) => Math.atan2(meta[n].ey - meta[n].py, meta[n].ex - meta[n].px);
var len = (n) => Math.hypot(meta[n].ex - meta[n].px, meta[n].ey - meta[n].py) * sLeg(n);
function put(g, n, x, y, rot, s, px, py, flip = false) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.scale(s, s);
  g.drawImage(IM[n], -px, -py);
  g.restore();
}
function leg(g, up, lo, paw, ax, ay, f, dir) {
  const a = len(up), b = len(lo), pawH = (IM[paw].height - meta[paw].py) * sLeg(paw) * 0.9;
  const fx = ax + f.x, fy = CFG.ground - f.lift - pawH / 0.9 + b * 0.38 - 8;
  const r = ik2(ax, ay, fx, fy, a, b, dir);
  const kx = ax + Math.cos(r.th) * a, ky = ay + Math.sin(r.th) * a;
  const ex = kx + Math.cos(r.sh) * b, ey = ky + Math.sin(r.sh) * b;
  const pull = 0.3;
  const pawRot = f.ground ? 0 : -0.35 * Math.sin(Math.PI * f.u);
  put(g, paw, ex - Math.cos(r.sh) * b * 0.38, ey - Math.sin(r.sh) * b * 0.38 - 2, pawRot, sLeg(paw), meta[paw].px, meta[paw].py);
  put(g, lo, kx - Math.cos(r.th) * a * pull, ky - Math.sin(r.th) * a * pull, r.sh - ang(lo), sLeg(lo), meta[lo].px, meta[lo].py);
  put(g, up, ax, ay, r.th - ang(up), sLeg(up), meta[up].px, meta[up].py);
}
function drawFox(g, t, opt = {}) {
  const { stride, duty, cycle } = CFG, v = stride / (duty * cycle);
  const bx = opt.x ?? CFG.startX + v * t;
  const ph = t / cycle, TAU2 = Math.PI * 2;
  const bob = -Math.abs(Math.sin(ph * TAU2 * 2 - 0.4)) * 7 + 3, sway = Math.sin(ph * TAU2) * 3, pitch = Math.sin(ph * TAU2 * 2 + 0.5) * 0.022;
  const k = CFG.T / 0.78, Cx = bx + sway, Cy = CFG.ground - 0.93 * (len("near_05") + len("near_06") + (IM.near_07.height - meta.near_07.py) * sLeg("near_07") * 0.9) + 10 * k + bob;
  const T = CFG.T, Hh = CFG.H;
  const hip = { x: Cx - 70 * T / 0.78, y: Cy + 47 * T / 0.78 }, sho = { x: Cx + 55 * T / 0.78, y: Cy + 35 * T / 0.78 };
  const fp = (o, d = duty) => {
    const p = ((ph + o) % 1 + 1) % 1;
    const r = footPath(p, stride, 38, d);
    r.u = p < d ? 0 : (p - d) / (1 - d);
    return r;
  };
  g.fillStyle = "rgba(40,70,20,0.25)";
  g.beginPath();
  g.ellipse(Cx, CFG.ground + 4, 150, 14, 0, 0, 7);
  g.fill();
  leg(g, "far_03", "far_04", "far_05", hip.x - 8, hip.y, fp(0.5), 1);
  leg(g, "far_00", "far_01", "far_02", sho.x + 8, sho.y, fp(0.75), -1);
  leg(g, "near_08", "near_09", "near_10", hip.x, hip.y, fp(0), 1);
  leg(g, "near_05", "near_06", "near_07", sho.x, sho.y, fp(0.25), -1);
  g.save();
  g.translate(Cx, Cy);
  g.rotate(pitch);
  put(g, "near_04", -118 * T / 0.78, 20 * T / 0.78, -0.15 + Math.sin(ph * TAU2 - 1.3) * 0.28 + 0.1 * Math.sin(ph * TAU2 * 2 - 2), CFG.TL, meta.near_04.px, meta.near_04.py);
  const flex = Math.sin(ph * TAU2 * 2 + 0.9) * 0.035 + Math.sin(ph * TAU2) * 0.02;
  for (const half of [0, 1]) {
    g.save();
    g.beginPath();
    if (half === 0) g.rect(-400, -400, 400 + 14, 800);
    else g.rect(-14, -400, 400, 800);
    g.clip();
    g.rotate(half === 0 ? flex : -flex * 0.6);
    put(g, "near_03", 0, 0, 0, T, 160, 170);
    g.restore();
  }
  const sx = (232 - 160) * T, sy = (32 - 170) * T;
  const nod = Math.sin(ph * TAU2 * 2 - 1.2) * 0.06 + Math.sin(ph * TAU2 + 0.5) * 0.035, look = Math.sin(t * 0.8) * 0.02;
  g.save();
  g.translate(sx, sy + 10);
  g.rotate(nod + look - pitch);
  const hw = IM.near_00.width, hh = IM.near_00.height, hpx = hw * 0.5, hpy = hh * 0.8;
  put(g, "near_01", -hw * Hh * 0.3, -hh * Hh * 0.72, -0.12 + Math.sin(ph * TAU2 * 2 - 1.8) * 0.06 - Math.max(0, Math.sin(t * 0.9)) ** 12 * 0.2, CFG.E, meta.near_01.px, meta.near_01.py);
  put(g, "near_02", hw * Hh * 0.3, -hh * Hh * 0.72, 0.12 - Math.sin(ph * TAU2 * 2 - 1.6) * 0.06 + Math.max(0, Math.sin(t * 0.9 + 0.4)) ** 12 * 0.2, CFG.E, meta.near_02.px, meta.near_02.py);
  put(g, "near_00", 0, 0, 0, Hh, hpx, hpy);
  const bt = t % 3.1, b = bt < 0.14 ? Math.sin(bt / 0.14 * Math.PI) : 0;
  if (b > 0.3) {
    for (const [n, ex] of [["far_06", 0.31], ["far_07", 0.73]]) {
      const w = IM[n].width * Hh * 0.42, h = IM[n].height * Hh * 0.42;
      g.fillStyle = "#ff8a20";
      g.beginPath();
      g.ellipse((ex - 0.54) * hw * Hh, (0.37 - 0.86) * hh * Hh, w * 0.62, h * 1.9, 0, 0, 7);
      g.fill();
      g.drawImage(IM[n], (ex - 0.54) * hw * Hh - w / 2, (0.37 - 0.86) * hh * Hh - h / 2, w, h);
    }
  }
  g.restore();
  g.restore();
}
window.CFG = CFG;
window.drawFox = drawFox;
window.renderFrame = (t) => {
  const c = document.getElementById("c"), g = c.getContext("2d");
  const W = CFG.W, H = CFG.H2;
  const sky = g.createLinearGradient(0, 0, 0, H * 0.7);
  sky.addColorStop(0, "#8fd3ff");
  sky.addColorStop(1, "#e6f7ff");
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#b7e3a0";
  g.beginPath();
  g.moveTo(0, 480);
  for (let x = 0; x <= W; x += 40) g.lineTo(x, 470 - Math.sin(x / 130) * 30);
  g.lineTo(W, H);
  g.lineTo(0, H);
  g.fill();
  g.fillStyle = "#8cd05f";
  g.fillRect(0, CFG.ground - 22, W, H - CFG.ground + 22);
  g.fillStyle = "#74bb4a";
  g.fillRect(0, CFG.ground + 18, W, H);
  for (let x = 20; x < W; x += 70) {
    g.fillStyle = "#5ea23a";
    g.fillRect(x, CFG.ground + 30, 26, 6);
    const c2 = ["#ff6b8b", "#ffd23f", "#fff"][(x / 70 | 0) % 3];
    g.fillStyle = c2;
    g.beginPath();
    g.arc(x + 10, CFG.ground + 60, 6, 0, 7);
    g.fill();
  }
  drawFox(g, t);
  document.title = "rendered " + t.toFixed(3);
};
document.title = "ready";
export {
  CFG,
  drawFox
};
