// walk.js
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

// fox_walk3.js
var meta = await (await fetch("fox3/meta.json")).json();
var names = ["torso", "nf_up", "nf_lo", "nf_paw", "nh_up", "nh_lo", "nh_paw", "ff_up", "ff_lo", "ff_paw", "fh_up", "fh_lo", "fh_paw", "head_n", "head_s"];
var IM = {};
await Promise.all(names.map((n) => new Promise((r) => {
  const i = new Image();
  i.onload = () => {
    IM[n] = i;
    r();
  };
  i.src = `fox3/${n}.png`;
})));
for (const n of ["head_n", "head_s"]) {
  const im = IM[n], c = document.createElement("canvas");
  c.width = im.width;
  c.height = im.height;
  const x = c.getContext("2d");
  x.drawImage(im, 0, 0);
  x.globalCompositeOperation = "destination-out";
  const gr = x.createLinearGradient(0, im.height - 110, 0, im.height);
  gr.addColorStop(0, "rgba(0,0,0,0)");
  gr.addColorStop(1, "rgba(0,0,0,0.95)");
  x.fillStyle = gr;
  x.fillRect(0, im.height - 110, im.width, 110);
  IM[n] = c;
}
for (const n of ["nf_up", "nh_up", "ff_up", "fh_up"]) {
  const im = IM[n], c = document.createElement("canvas");
  c.width = im.width;
  c.height = im.height;
  const x = c.getContext("2d");
  x.drawImage(im, 0, 0);
  x.globalCompositeOperation = "destination-out";
  const gr = x.createLinearGradient(0, 0, 0, im.height * 0.14);
  gr.addColorStop(0, "rgba(0,0,0,0.9)");
  gr.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = gr;
  x.fillRect(0, 0, im.width, im.height * 0.14);
  IM[n] = c;
}
var EAR = (() => {
  const im = IM.head_n, c = document.createElement("canvas");
  c.width = 470;
  c.height = 620;
  const x = c.getContext("2d");
  x.filter = "brightness(0.74) saturate(1.05)";
  x.drawImage(im, 0, 0);
  return c;
})();
var TAILIMG = await new Promise((r) => {
  const i = new Image();
  i.onload = () => r(i);
  i.src = "fox3/tail.png";
});
var meta2 = await (await fetch("fox2/meta.json")).json();
var CFG = { SC: 1.15, stride: 104, duty: 0.7, cycle: 1.1, ground: 620, startX: -250, W: 1280, H2: 720, lift: 26, bend: 0.92 };
var ang = (n) => Math.atan2(meta[n].ey - meta[n].py, meta[n].ex - meta[n].px);
var alen = (n) => Math.hypot(meta[n].ex - meta[n].px, meta[n].ey - meta[n].py);
function put(g, img, x, y, rot, s, px, py) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.scale(s, s);
  g.drawImage(img, -px, -py);
  g.restore();
}
function reach(p, s) {
  return (alen(p + "_up") + alen(p + "_lo") + (meta[p + "_paw"].h - meta[p + "_paw"].py)) * s;
}
var SW = 0;
function leg(g, p, s, ax, ay, f, dir, far = false) {
  const up = p + "_up", lo = p + "_lo", paw = p + "_paw";
  const a = alen(up) * s, b = alen(lo) * s, below = (meta[paw].h - meta[paw].py) * s;
  const fx = ax - SW + f.x + (far ? p === "fh" ? -14 : 12 : 0), fy = CFG.ground - (far ? 7 : 0) - f.lift - (f.heel || 0) - below * (far ? 0.9 : 1);
  const r = ik2(ax, ay, fx, fy, a, b, dir);
  const kx = ax + Math.cos(r.th) * a, ky = ay + Math.sin(r.th) * a;
  const ex = kx + Math.cos(r.sh) * b, ey = ky + Math.sin(r.sh) * b;
  const pawRot = f.rot;
  (window.__feet ||= {})[p + (far ? "F" : "N")] = { x: ex, y: ey, ground: f.ground, u: f.u, roll: f.u > 0.72 };
  put(g, IM[paw], ex, ey, pawRot, s * (far ? 0.9 : 1), meta[paw].px, meta[paw].py);
  put(g, IM[lo], kx, ky, r.sh - ang(lo), s, meta[lo].px, meta[lo].py);
  put(g, IM[up], ax, ay, r.th - ang(up), s, meta[up].px, meta[up].py);
}
function drawFox(g, t, opt = {}) {
  const { stride, duty, cycle } = CFG, v = stride / (duty * cycle), SC = CFG.SC;
  const St = 0.2 * SC, Sh = St * 0.62, TS = St * 1.7, mt = meta.torso;
  const bx = opt.x ?? CFG.startX + v * t, ph = t / cycle, TAU2 = Math.PI * 2;
  const sH = 0.31 * SC, tl = (px, py) => [(px - mt.w / 2) * St, (py - mt.h / 2) * St];
  const hipL = tl(...mt.hip), shoL = tl(...mt.shoulder), neckL = tl(...mt.neck), tailL = tl(...mt.tail);
  const hindR = reach("nh", sH);
  const sF = (hindR * CFG.bend + (hipL[1] - shoL[1])) / CFG.bend / reach("nf", 1);
  const bob = -Math.cos(8 * Math.PI * (ph - 0.1)) * 2.6 * SC - Math.cos(4 * Math.PI * (ph - 0.1)) * 1.6 * SC, sway = Math.sin(ph * TAU2) * 1.2 * SC, pitch = 0.035 + Math.sin(ph * TAU2 * 2 - 0.2) * 0.02;
  const Cx = bx + sway, Cy = CFG.ground - hindR * CFG.bend - hipL[1] + bob;
  const hip = { x: Cx + hipL[0], y: Cy + hipL[1] }, sho = { x: Cx + shoL[0], y: Cy + shoL[1] };
  SW = sway;
  const L0 = CFG.lift * SC / 1.25;
  const fp = (o, d = duty) => {
    const p = ((ph + o) % 1 + 1) % 1, sm = (x) => x * x * (3 - 2 * x);
    if (p < d) {
      const u2 = p / d;
      let rot = 0, heel = 0;
      if (u2 < 0.12) rot = -0.22 * Math.sin(Math.PI * u2 / 0.12);
      if (u2 > 0.72) {
        const k2 = (u2 - 0.72) / 0.28;
        rot = 0.45 * k2 * k2;
        heel = 7 * SC * k2 * k2;
      }
      return { x: stride / 2 - stride * u2, lift: 0, heel, ground: true, u: u2, rot };
    }
    const u = (p - d) / (1 - d), e = sm(u), k = u < 0.4 ? 0 : sm((u - 0.4) / 0.6);
    return { x: -stride / 2 + stride * e, lift: Math.sin(Math.PI * Math.pow(u, 0.75)) * L0, heel: 0, ground: false, u, rot: u < 0.4 ? 0.45 * (1 - u / 0.4) : -0.3 * Math.sin(Math.PI * (u - 0.4) / 0.6) };
  };
  g.fillStyle = "rgba(40,70,20,0.25)";
  g.beginPath();
  g.ellipse(Cx, CFG.ground + 4, 130 * SC / 1.25, 11, 0, 0, 7);
  g.fill();
  leg(g, "fh", sH, hip.x - 6 * SC, hip.y, fp(0.5), 1, true);
  leg(g, "ff", sF, sho.x + 6 * SC, sho.y, fp(0.75), -1, true);
  g.save();
  g.translate(Cx, Cy);
  g.rotate(pitch);
  put(g, TAILIMG, tailL[0] + 50 * St, tailL[1] - 20 * St, 0.25 + Math.sin(ph * TAU2 - 1.3) * 0.22 + 0.12 * Math.sin(ph * TAU2 * 2 - 2.6) - 3 * (pitch - 0.035), St * 0.62, meta.tail.px, meta.tail.py);
  const flex = Math.sin(ph * TAU2 * 2 + 0.9) * 0.03 + Math.sin(ph * TAU2) * 0.02;
  for (const half of [0, 1]) {
    g.save();
    g.beginPath();
    if (half === 0) g.rect(-800, -800, 800 + 20, 1600);
    else g.rect(-20, -800, 1600, 1600);
    g.clip();
    g.rotate(half === 0 ? flex : -flex * 0.6);
    put(g, IM.torso, 0, 0, 0, St, mt.w / 2, mt.h / 2);
    g.restore();
  }
  g.restore();
  leg(g, "nh", sH, hip.x, hip.y, fp(0), 1);
  leg(g, "nf", sF, sho.x, sho.y, fp(0.25), -1);
  g.save();
  g.translate(Cx, Cy);
  g.rotate(pitch);
  g.translate(neckL[0], neckL[1] + 50 * St);
  const nod = Math.sin(ph * TAU2 * 2 - 1.2) * 0.05 + Math.sin(ph * TAU2 + 0.5) * 0.03;
  g.rotate(nod - pitch * 0.8 - 0.01 * Math.sin(ph * TAU2 * 2 - 2.4));
  const open = opt.open ?? Math.sin(t * 1.3) > 0.85 ? "head_s" : "head_n";
  const bt = t % 3.1, bl = bt < 0.14;
  {
    const hm = meta[open];
    g.save();
    g.scale(Sh, Sh);
    g.translate(-hm.px, -hm.py);
    g.translate(300 + 60, 580);
    g.rotate(0.2 + Math.sin(ph * TAU2 * 2 - 2.4) * 0.09 + Math.sin(ph * TAU2 * 4 - 3) * 0.03 - Math.max(0, Math.sin(t * 0.9 + 0.4)) ** 12 * 0.2);
    g.translate(-300, -580);
    g.drawImage(EAR, 0, 0);
    g.restore();
  }
  put(g, IM[open], 0, 0, 0, Sh, meta[open].px, meta[open].py);
  if (bl) {
    g.fillStyle = "#ff8a20";
    g.beginPath();
    g.ellipse((735 - 414) * Sh, (1150 - 50 - 590) * -1 * 0 + (-(1150 - 50) + 520) * Sh, 40 * Sh, 55 * Sh, 0, 0, 7);
    g.fill();
  }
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
