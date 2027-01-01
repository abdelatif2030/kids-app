// What stands beside the roads. Each piece is drawn into the chunk's two meshes: k (solid, lit) and g (things that
// glow: lamps, lit windows, fire). A piece stands on (0,0,0) with its front towards +z (the road).
const pick = (r, list) => list[Math.floor(r() * list.length)];

const WALLS = [0xf6e3c0, 0xffd9b0, 0xbfe0e8, 0xf4b8a8, 0xfff4dc, 0xd8e8c0, 0xe8d0f0];
const ACCENT = [0x2f7ad8, 0xe8455a, 0x2a9a8a, 0xf07a1e, 0x8a3fb0];

function palmAt(k, r, h, leaf, dates) {
  const lean = (r() - 0.5) * 1.2;
  let x = 0;
  let y = 0;
  for (let i = 0; i < 7; i++) {
    const nx = lean * ((i + 1) / 7) ** 2;
    k.cyl(i % 2 ? 0x8a6038 : 0x9c7046, 0.15, 0.2, h / 7 + 0.05, (x + nx) / 2, y + h / 14, 0, { seg: 7, rz: -(nx - x) / (h / 7), sway: i / 16 });
    x = nx;
    y += h / 7;
  }
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + r();
    const len = 2.1 + r() * 0.8;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const mid = [x + c * len * 0.55, y + 0.55, s * len * 0.55];
    const end = [x + c * len, y - 0.45 - r() * 0.5, s * len];
    const w = 0.42;
    const col = i % 3 ? leaf[0] : leaf[1];
    k.tri(col, [x, y, 0, 0.5], [mid[0] - s * w, mid[1] - 0.18, mid[2] + c * w, 0.8], [mid[0], mid[1], mid[2], 0.8]);
    k.tri(col, [x, y, 0, 0.5], [mid[0], mid[1], mid[2], 0.8], [mid[0] + s * w, mid[1] - 0.18, mid[2] - c * w, 0.8]);
    k.tri(col, [mid[0] - s * w, mid[1] - 0.18, mid[2] + c * w, 0.8], [end[0], end[1], end[2], 1.3], [mid[0], mid[1], mid[2], 0.8]);
    k.tri(col, [mid[0], mid[1], mid[2], 0.8], [end[0], end[1], end[2], 1.3], [mid[0] + s * w, mid[1] - 0.18, mid[2] - c * w, 0.8]);
  }
  if (dates) for (let i = 0; i < 4; i++) { const a = i * 1.6 + r(); k.ball(0xc86a1a, 0.18, x + Math.cos(a) * 0.35, y - 0.35, Math.sin(a) * 0.35, { sy: 1.5, sway: 0.5, seg: 8 }); }
  else for (let i = 0; i < 3; i++) k.ball(0x7a4a22, 0.16, x + Math.cos(i * 2.1) * 0.22, y - 0.12, Math.sin(i * 2.1) * 0.22, { sway: 0.5, seg: 8 });
}

/** a window with its sill and shutters; lit ones go to the glowing mesh */
function window_(k, g, r, x, y, z, night, accent) {
  const lit = r() < (night ? 0.7 : 0.12);
  (lit ? g : k).box(lit ? 0xffd27a : 0x3a5a78, 0.72, 0.95, 0.06, x, y, z);
  k.box(0xfff6e8, 0.9, 0.09, 0.18, x, y - 0.53, z + 0.04);
  k.box(0xfff6e8, 0.07, 0.95, 0.05, x, y, z + 0.04);
  for (const s of [-1, 1]) k.box(accent, 0.22, 0.98, 0.07, x + s * 0.52, y, z + 0.01);
}

export const PIECES = {
  palm: (k, g, r) => palmAt(k, r, 4.4 + r() * 2.4, [0x2f9a3a, 0x46b84a], false),
  datePalm: (k, g, r) => palmAt(k, r, 4 + r() * 3, [0x4a8a32, 0x6aa83a], true),
  building(k, g, r, T) {
    const w = 6 + r() * 2.4;
    const floors = 2 + Math.floor(r() * 3);
    const h = floors * 2.5 + 0.8;
    const wall = pick(r, WALLS);
    const accent = pick(r, ACCENT);
    k.box(wall, w, h, 5, 0, h / 2, -2.5);
    k.box(0xfff6e8, w + 0.4, 0.3, 5.4, 0, h + 0.1, -2.5);
    for (let i = 0; i < 3; i++) k.box(wall, 0.5, 0.45, 0.35, -w / 2 + 0.6 + i * (w - 1.2) / 2, h + 0.45, -0.2);
    k.cyl(0xc8ccd4, 0.5, 0.5, 0.9, w * 0.2, h + 0.7, -3, { seg: 10 });
    const cols = w > 7.2 ? 3 : 2;
    for (let f = 1; f < floors; f++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * (w / cols);
        window_(k, g, r, x, f * 2.5 + 1.25, 0.03, T.night || T.lights, accent);
        if ((f + c) % 2 === 0) { // a balcony with its rail and washing or pots
          k.box(0xfff6e8, 1.6, 0.12, 0.75, x, f * 2.5 + 0.55, 0.38);
          k.box(accent, 1.6, 0.07, 0.06, x, f * 2.5 + 1.15, 0.72);
          for (let i = 0; i < 7; i++) k.box(accent, 0.05, 0.55, 0.05, x - 0.72 + i * 0.24, f * 2.5 + 0.86, 0.72);
          if (r() < 0.5) { k.ball(0x3a9a3a, 0.2, x - 0.55, f * 2.5 + 0.9, 0.45, { seg: 8, sway: 0.1 }); k.cyl(0xc8683a, 0.13, 0.1, 0.2, x - 0.55, f * 2.5 + 0.7, 0.45, { seg: 8 }); }
          else for (let i = 0; i < 3; i++) k.box(pick(r, ACCENT), 0.3, 0.4, 0.03, x - 0.35 + i * 0.38, f * 2.5 + 0.8, 0.77, { sway: 0.25 });
        }
      }
    }
    // the shop below, with a striped awning and goods
    (T.night || T.lights ? g : k).box(T.night || T.lights ? 0xffc86a : 0x2a4a66, w - 1.4, 1.5, 0.08, 0, 0.9, 0.04);
    k.box(accent, w - 1.1, 0.4, 0.2, 0, 2.0, 0.1);
    const n = Math.floor((w - 1) / 0.6);
    for (let i = 0; i < n; i++) k.box(i % 2 ? 0xfff6e8 : accent, 0.58, 0.07, 1.25, -((n - 1) * 0.6) / 2 + i * 0.6, 1.68, 0.68, { rx: 0.38 });
    for (let i = 0; i < 4; i++) { k.box(0x9a6a3a, 0.62, 0.38, 0.5, -w / 2 + 1.2 + i * 0.75, 0.19, 0.65); k.ball(pick(r, [0xff8a1e, 0xd8341a, 0x6ac03a, 0xffd23a]), 0.17, -w / 2 + 1.2 + i * 0.75, 0.44, 0.65, { seg: 8, sx: 1.6 }); }
    k.cyl(0x6a7080, 0.05, 0.05, h - 0.2, w / 2 - 0.15, h / 2, 0.08, { seg: 6 });
    if (r() < 0.6) { k.cyl(0xe8e8ec, 0.5, 0.15, 0.12, -w * 0.28, h + 0.75, -1.2, { seg: 12, rx: 0.9 }); k.cyl(0x6a7080, 0.04, 0.04, 0.5, -w * 0.28, h + 0.45, -1.3, { seg: 5 }); }
  },
  whiteHouse(k, g, r, T) {
    const w = 3.4 + r() * 2;
    k.soft(0xfffaf0, w, 2.6, 3.4, 0, 1.3, -1.7, { r: 0.2 });
    if (r() < 0.6) k.dome(0x2f8ad8, 1.25, -w * 0.18, 2.55, -1.8, { sy: 0.85 }); else k.soft(0xfffaf0, w * 0.55, 1.2, 2.4, w * 0.15, 3.1, -1.9, { r: 0.18 });
    k.box(0x2f7ad8, 0.9, 1.6, 0.06, -w * 0.18, 0.8, 0.03);
    window_(k, g, r, w * 0.24, 1.55, 0.03, T.night || T.lights, 0x2f7ad8);
    for (let i = 0; i < 7; i++) k.ball(i % 3 ? 0xe8348a : 0x3a9a3a, 0.24, -w / 2 + r() * 1.1, 2.2 + r() * 0.5, 0.06, { sz: 0.5, seg: 8, sway: 0.1 });
  },
  hut(k, g, r, T) {
    const c = pick(r, [0x6ac4c8, 0xffb86a, 0xf48aa0, 0xa8d878]);
    for (const x of [-1.3, 1.3]) for (const z of [-2.4, -0.4]) k.cyl(0x7a5230, 0.11, 0.11, 0.7, x, 0.35, z, { seg: 6 });
    k.box(0xb8864e, 3.4, 0.16, 2.9, 0, 0.75, -1.3);
    k.box(c, 3, 2, 2.2, 0, 1.83, -1.5);
    for (let i = 0; i < 7; i++) k.box(0xfff6e8, 0.04, 2, 0.04, -1.38 + i * 0.46, 1.83, -0.38);
    for (const s of [-1, 1]) k.box(0xc86a3a, 2.0, 0.14, 2.7, s * 0.82, 3.25, -1.4, { rz: -s * 0.55 });
    window_(k, g, r, 0.6, 1.9, -0.37, T.night || T.lights, 0x2a6a8a);
    k.box(0x5a3a26, 0.75, 1.4, 0.05, -0.65, 1.55, -0.37);
    k.torus(0xe8455a, 0.25, 0.09, 1.45, 1.4, -0.34);
  },
  domeHouse(k, g, r, T) {
    const c = pick(r, [0xe8c088, 0xd8a870, 0xf0d0a0]);
    k.soft(c, 4, 2.4, 3.6, 0, 1.2, -1.8, { r: 0.3 });
    k.dome(c, 1.35, -0.8, 2.3, -1.8);
    k.dome(c, 0.9, 1.15, 2.3, -1.6);
    k.box(0x2a8a9a, 0.85, 1.5, 0.07, -0.7, 0.75, 0.03);
    k.torus(0x2a8a9a, 0.44, 0.09, -0.7, 1.5, 0.04, { arc: Math.PI });
    window_(k, g, r, 1, 1.4, 0.03, T.night || T.lights, 0x2a8a9a);
    for (let i = 0; i < 3; i++) k.ball(0xc8683a, 0.24, 1.5 + i * 0.05, 0.22 + i * 0.01, 0.5 + i * 0.4, { seg: 8 });
  },
  nubian(k, g, r, T) {
    const c = pick(r, [0x2f8ad8, 0xffb21a, 0xe8556a, 0x2ab8a0, 0xfff0d8, 0xf07a2a, 0x8a5ac8]);
    const c2 = pick(r, [0xfff6e8, 0xffd23a, 0x14507a, 0xd8341a]);
    const w = 4.4 + r() * 1.8;
    k.soft(c, w, 2.9, 4, 0, 1.45, -2, { r: 0.25 });
    for (let i = -1; i <= 1; i++) k.dome(0xfff0d8, w / 6, i * w / 3.1, 2.85, -2, { sy: 0.85 });
    k.box(c2, w + 0.06, 0.24, 0.08, 0, 2.7, 0.03);
    const n = Math.floor(w / 0.55);
    for (let i = 0; i < n; i++) { const x = -w / 2 + 0.35 + i * 0.55; k.tri(c2, [x - 0.22, 2.58, 0.06], [x + 0.22, 2.58, 0.06], [x, 2.25, 0.06]); }
    // a painted arched door, round ornaments and two windows
    k.box(0x14507a, 1.05, 1.7, 0.08, 0, 0.85, 0.05);
    k.torus(c2, 0.62, 0.11, 0, 1.7, 0.08, { arc: Math.PI });
    k.box(0xffd23a, 0.08, 0.28, 0.05, 0.28, 0.9, 0.12);
    for (const s of [-1, 1]) {
      window_(k, g, r, s * w * 0.31, 1.35, 0.03, T.night || T.lights, c2);
      k.torus(c2, 0.24, 0.06, s * w * 0.31, 2.17, 0.06);
      k.ball(0xfff6e8, 0.08, s * w * 0.31, 2.17, 0.07, { sz: 0.4 });
    }
  },
  mudHouse(k, g, r, T) {
    const c = pick(r, [0xc8925a, 0xb8824a, 0xd8a468]);
    const towers = 2 + Math.floor(r() * 3);
    for (let i = 0; i < towers; i++) {
      const h = 2.2 + r() * 3.6;
      const x = (i - (towers - 1) / 2) * 2.3;
      k.cyl(c, 0.95, 1.35, h, x, h / 2, -1.6 - r(), { seg: 8 });
      for (let j = 0; j < 4; j++) k.cone(c, 0.24, 0.55, x + Math.cos(j * 1.57) * 0.75, h + 0.2, -2 + Math.sin(j * 1.57) * 0.75, { seg: 5 });
      for (let y = 1.4; y < h - 0.5; y += 1.4) (r() < 0.3 ? g : k).box(r() < 0.3 ? 0xffc870 : 0x4a2c18, 0.34, 0.45, 0.1, x, y, -0.45 - r() * 0.05);
    }
    k.box(c, towers * 2.3, 1.6, 2.2, 0, 0.8, -2.4);
    k.box(0x4a2c18, 0.8, 1.2, 0.08, 0.4, 0.6, -1.27);
  },
  stoneHouse(k, g, r) {
    k.soft(0x9a8a80, 3.4, 2.2, 2.8, 0, 1.1, -1.4, { r: 0.25 });
    k.box(0x6a4a3a, 3.8, 0.18, 3.2, 0, 2.28, -1.4);
    for (let i = 0; i < 22; i++) k.box(pick(r, [0x8a7a72, 0xb0a098]), 0.5, 0.28, 0.08, -1.5 + r() * 3, 0.2 + r() * 1.8, 0.02);
    g.box(0xffc060, 0.6, 0.7, 0.08, 0.7, 1.2, 0.07);
    k.box(0x4a2c18, 0.8, 1.4, 0.08, -0.6, 0.7, 0.07);
  },
  tent(k, g, r) {
    const a = pick(r, ACCENT);
    for (let i = 0; i < 6; i++) {
      const t0 = (i / 6) * Math.PI * 2;
      const t1 = ((i + 1) / 6) * Math.PI * 2;
      k.tri(i % 2 ? 0xfff0d8 : a, [0, 2.5, -1.5], [Math.cos(t0) * 1.9, 0, Math.sin(t0) * 1.9 - 1.5], [Math.cos(t1) * 1.9, 0, Math.sin(t1) * 1.9 - 1.5]);
    }
    g.tri(0xffb050, [0, 1.35, 0.15], [-0.45, 0.02, 0.22], [0.45, 0.02, 0.22]);
    k.cyl(0x7a5230, 0.04, 0.04, 0.8, 0, 2.8, -1.5, { seg: 5 });
    k.tri(0xffd23a, [0, 3.2, -1.5], [0, 2.85, -1.5], [0.55, 3.02, -1.5], 0.4);
  },
  campfire(k, g, r) {
    for (let i = 0; i < 7; i++) k.rock(0x6a6070, 0.22, Math.cos(i * 0.9) * 0.6, 0.08, Math.sin(i * 0.9) * 0.6);
    for (let i = 0; i < 3; i++) k.cyl(0x5a3a22, 0.09, 0.09, 1, 0, 0.16, 0, { rz: Math.PI / 2, ry: i * 1.05, seg: 6 });
    g.cone(0xff7a1a, 0.34, 0.95, 0, 0.62, 0, { seg: 7, sway: 0.25 });
    g.cone(0xffd23a, 0.18, 0.62, 0.05, 0.5, 0.05, { seg: 6, sway: 0.35 });
    for (let i = 0; i < 2; i++) { const s = i ? 1 : -1; k.soft(pick(r, ACCENT), 0.9, 0.35, 0.5, s * 1.35, 0.18, 0, { r: 0.14, ry: s * 0.5 }); }
  },
  lamp(k, g, r, T) {
    k.cyl(0x2a4a5a, 0.07, 0.1, 4.2, 0, 2.1, 0, { seg: 8 });
    k.box(0x2a4a5a, 0.08, 0.08, 1.1, 0, 4.2, 0.5);
    k.cyl(0x2a4a5a, 0.1, 0.24, 0.18, 0, 4.16, 1.05, { seg: 10 });
    (T.night || T.lights ? g : k).ball(0xffe8a8, 0.18, 0, 4.0, 1.05, { sy: 0.7, seg: 8 });
    k.cyl(0x2a4a5a, 0.18, 0.22, 0.3, 0, 0.15, 0, { seg: 8 });
  },
  lanternPost(k, g, r) {
    k.cyl(0x6a4a30, 0.06, 0.08, 2.4, 0, 1.2, 0, { seg: 6 });
    k.box(0x6a4a30, 0.06, 0.06, 0.55, 0, 2.4, 0.22);
    const c = pick(r, [0xffb040, 0xff6a8a, 0x6ad8c0, 0xffd23a]);
    g.ball(c, 0.24, 0, 2.0, 0.46, { sy: 1.3, seg: 8 });
    for (const y of [1.68, 2.32]) k.cyl(0x6a4a30, 0.13, 0.13, 0.08, 0, y, 0.46, { seg: 8 });
  },
  corniche(k) {
    k.box(0xf4ecd8, 0.4, 0.55, 4.1, 0, 0.28, 0, { ry: Math.PI / 2 });
    k.box(0x2f8ac8, 4.05, 0.09, 0.09, 0, 1.08, 0);
    for (let i = 0; i < 4; i++) { k.box(0x2f8ac8, 0.07, 0.55, 0.07, -1.5 + i, 0.8, 0); k.torus(0x2f8ac8, 0.22, 0.03, -1.5 + i, 0.8, 0); }
  },
  fence(k) {
    for (let i = 0; i < 5; i++) k.box(0xc8945a, 0.14, 0.95, 0.14, -1.6 + i * 0.8, 0.47, 0);
    for (const y of [0.42, 0.78]) k.box(0xe0b078, 4.05, 0.11, 0.08, 0, y, 0);
  },
  umbrella(k, g, r) {
    const a = pick(r, ACCENT);
    k.cyl(0xe8e0d0, 0.05, 0.05, 2.3, 0, 1.15, 0, { seg: 6, rz: 0.08 });
    for (let i = 0; i < 8; i++) {
      const t0 = (i / 8) * Math.PI * 2;
      const t1 = ((i + 1) / 8) * Math.PI * 2;
      k.tri(i % 2 ? 0xfff6e8 : a, [-0.1, 2.75, 0, 0.1], [Math.cos(t0) * 1.5 - 0.1, 2.2, Math.sin(t0) * 1.5, 0.15], [Math.cos(t1) * 1.5 - 0.1, 2.2, Math.sin(t1) * 1.5, 0.15]);
    }
    k.soft(pick(r, ACCENT), 0.8, 0.1, 1.7, 1.1, 0.14, 0.3, { r: 0.05, ry: r() });
    k.ball(pick(r, ACCENT), 0.28, -1.1, 0.28, 0.6, { seg: 10 });
  },
  chair(k, g, r) {
    const a = pick(r, ACCENT);
    for (let i = 0; i < 4; i++) k.box(i % 2 ? 0xfff6e8 : a, 0.22, 0.08, 1.2, -0.33 + i * 0.22, 0.42, 0, { rx: -0.25 });
    for (let i = 0; i < 4; i++) k.box(i % 2 ? 0xfff6e8 : a, 0.22, 0.85, 0.08, -0.33 + i * 0.22, 0.85, -0.65, { rx: -0.35 });
    for (const x of [-0.45, 0.45]) { k.box(0xb8864e, 0.07, 0.55, 0.07, x, 0.27, 0.45); k.box(0xb8864e, 0.07, 0.55, 0.07, x, 0.27, -0.45); }
  },
  shells(k, g, r) {
    for (let i = 0; i < 5; i++) k.cone(pick(r, [0xffb8a8, 0xfff0e0, 0xf4d0a0]), 0.17, 0.12, (r() - 0.5) * 2, 0.06, (r() - 0.5) * 2, { seg: 7 });
    if (r() < 0.4) { const c = 0xff7a4a; for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; k.cone(c, 0.1, 0.5, Math.cos(a) * 0.2, 0.07, Math.sin(a) * 0.2, { rz: -Math.PI / 2, ry: -a, seg: 5 }); } }
  },
  rock: (k, g, r, T) => { for (let i = 0; i < 3; i++) k.rock(shade(T.ground[1], 0.72 + r() * 0.28), 0.35 + r() * 0.8, (r() - 0.5) * 2.2, 0.15, (r() - 0.5) * 2.2, { ry: r() * 3 }); },
  bigRock(k, g, r, T) {
    const h = 3 + r() * 5;
    for (let i = 0; i < 4; i++) k.rock(shade(T.ground[1], 0.66 + r() * 0.3), 1.8 + r() * 1.8, (r() - 0.5) * 3, (i / 4) * h * 0.6, (r() - 0.5) * 3, { sy: 0.9 + r() * 0.6, ry: r() * 3 });
  },
  coral(k, g, r) {
    const c = pick(r, [0xff6a7a, 0xffa04a, 0xc86ad8, 0x2ac8b0]);
    k.rock(0xb8745a, 0.9, 0, 0.1, 0, { sy: 0.6 });
    for (let i = 0; i < 7; i++) { const a = r() * 6; const h = 0.5 + r() * 0.9; k.cyl(c, 0.07, 0.13, h, Math.cos(a) * 0.4, 0.35 + h / 2, Math.sin(a) * 0.4, { seg: 6, rz: Math.cos(a) * 0.4, rx: -Math.sin(a) * 0.4 }); k.ball(c, 0.14, Math.cos(a) * (0.4 + h * 0.2), 0.38 + h, Math.sin(a) * (0.4 + h * 0.2), { seg: 8 }); }
  },
  bush(k, g, r) { const c = pick(r, [0x4aa03a, 0x3a8a3a, 0x6ab04a]); for (let i = 0; i < 4; i++) k.ball(c, 0.4 + r() * 0.35, (r() - 0.5), 0.3, (r() - 0.5), { sy: 0.75, seg: 8, sway: 0.1 }); },
  grass(k, g, r, T) {
    const c = T.ground[0] === 0x86c04a ? 0x5aa032 : 0xa8a84a;
    for (let i = 0; i < 14; i++) {
      const x = (r() - 0.5) * 2.4;
      const z = (r() - 0.5) * 2.4;
      const h = 0.25 + r() * 0.5;
      k.tri(c, [x - 0.07, 0, z, 0], [x + 0.07, 0, z, 0], [x + (r() - 0.5) * 0.25, h, z, 0.6]);
    }
  },
  flowers(k, g, r) {
    for (let i = 0; i < 9; i++) {
      const x = (r() - 0.5) * 1.8;
      const z = (r() - 0.5) * 3;
      const c = pick(r, [0xff4a6a, 0xffd23a, 0xffffff, 0xc86ad8, 0xff8a2a]);
      k.tri(0x3a8a32, [x - 0.04, 0, z, 0], [x + 0.04, 0, z, 0], [x, 0.4, z, 0.4]);
      k.ball(c, 0.12, x, 0.44, z, { sy: 0.6, seg: 6, sway: 0.4 });
      k.ball(0xffe27a, 0.045, x, 0.52, z, { seg: 6, sway: 0.4 });
    }
  },
  reeds(k, g, r) {
    for (let i = 0; i < 16; i++) {
      const x = (r() - 0.5) * 2.4;
      const z = (r() - 0.5) * 3;
      const h = 0.9 + r() * 1.1;
      k.tri(0x6a9a3a, [x - 0.07, -0.4, z, 0], [x + 0.07, -0.4, z, 0], [x + (r() - 0.5) * 0.4, h, z, 1]);
      if (i % 4 === 0) k.cyl(0x7a4a22, 0.06, 0.06, 0.34, x, h - 0.1, z, { seg: 6, sway: 0.9 });
    }
  },
  cane(k, g, r) {
    for (let i = 0; i < 9; i++) {
      const x = (r() - 0.5) * 2;
      const z = (r() - 0.5) * 2;
      const h = 1.8 + r();
      k.cyl(0x9ac04a, 0.05, 0.07, h, x, h / 2, z, { seg: 5, sway: (y) => (y > 0 ? 0.6 : 0) });
      for (const s of [-1, 1]) k.tri(0x6ab03a, [x, h * 0.75, z, 0.4], [x + s * 0.7, h * 0.95, z + r() * 0.3, 1], [x + s * 0.2, h * 0.9, z, 0.6]);
    }
  },
  sunflower(k, g, r) {
    for (let i = 0; i < 3; i++) {
      const x = (r() - 0.5) * 1.6;
      const z = (r() - 0.5) * 1.6;
      const h = 0.9 + r() * 0.5;
      k.cyl(0x4a8a2a, 0.04, 0.05, h, x, h / 2, z, { seg: 5, sway: (y) => (y > 0 ? 0.4 : 0) });
      for (let j = 0; j < 9; j++) { const a = (j / 9) * Math.PI * 2; k.ball(0xffc81a, 0.11, x + Math.cos(a) * 0.19, h + Math.sin(a) * 0.19, z + 0.03, { sz: 0.35, seg: 6, sway: 0.4 }); }
      k.ball(0x6a3a1a, 0.15, x, h, z + 0.06, { sz: 0.5, seg: 8, sway: 0.4 });
    }
  },
  bigTree(k, g, r) {
    const h = 2.2 + r() * 1.2;
    k.cyl(0x7a5230, 0.22, 0.34, h, 0, h / 2, 0, { seg: 8 });
    const c = pick(r, [0x3a8a32, 0x4a9a3a, 0x2f7a3a]);
    for (let i = 0; i < 7; i++) k.ball(c, 0.9 + r() * 0.7, (r() - 0.5) * 2.2, h + 0.5 + r() * 1.4, (r() - 0.5) * 2.2, { seg: 9, sway: 0.18 });
    if (r() < 0.4) for (let i = 0; i < 12; i++) k.ball(0xff8a1e, 0.14, (r() - 0.5) * 3.4, h + 0.3 + r() * 1.8, 1 + r() * 0.7, { seg: 6, sway: 0.18 });
  },
  olive(k, g, r) {
    k.cyl(0x8a6a48, 0.18, 0.28, 1.3, 0, 0.65, 0, { seg: 6, rz: (r() - 0.5) * 0.4 });
    for (let i = 0; i < 5; i++) k.ball(0x7a9a5a, 0.55 + r() * 0.35, (r() - 0.5) * 1.3, 1.5 + r() * 0.6, (r() - 0.5) * 1.3, { sy: 0.75, seg: 8, sway: 0.15 });
  },
  haybale(k, g, r) { for (let i = 0; i < 1 + Math.floor(r() * 3); i++) { k.cyl(0xf0c84a, 0.6, 0.6, 1, i * 1.1, 0.6, 0, { seg: 12, rx: Math.PI / 2 }); k.torus(0xc89a2a, 0.58, 0.04, i * 1.1, 0.6, 0.25); } },
  jar(k, g, r) { for (let i = 0; i < 3; i++) { const x = (i - 1) * 0.6; const s = 0.22 + r() * 0.18; k.ball(0xc8784a, s, x, s, r() * 0.4, { sy: 1.25, seg: 10 }); k.cyl(0xc8784a, s * 0.4, s * 0.55, s * 0.7, x, s * 2.3, r() * 0.4, { seg: 8 }); } },
  potStall(k, g, r) {
    for (const x of [-1.5, 1.5]) for (const z of [-0.9, 0.5]) k.cyl(0x8a5a32, 0.07, 0.07, 2.2, x, 1.1, z, { seg: 6 });
    for (let i = 0; i < 6; i++) k.box(i % 2 ? 0x2a9a8a : 0xfff0d8, 0.57, 0.07, 1.9, -1.42 + i * 0.57, 2.28, -0.2, { rx: 0.18 });
    for (const y of [0.55, 1.15]) k.box(0xa87042, 3.1, 0.1, 0.8, 0, y, -0.2);
    for (let i = 0; i < 10; i++) { const x = -1.3 + (i % 5) * 0.65; const y = i < 5 ? 0.85 : 1.43; const c = pick(r, [0xc8683a, 0x2a8a9a, 0x2f6ad8, 0xf0c84a]); k.ball(c, 0.23, x, y, -0.2, { sy: 1.1, seg: 10 }); k.torus(0xfff0d8, 0.22, 0.025, x, y + 0.02, -0.2, { rx: Math.PI / 2 }); }
  },
  stall(k, g, r, T) {
    const a = pick(r, ACCENT);
    k.box(0xa87042, 2.4, 0.9, 1, 0, 0.45, 0);
    for (const x of [-1.15, 1.15]) k.cyl(0x6a4a30, 0.05, 0.05, 2.2, x, 1.3, -0.4, { seg: 6 });
    for (let i = 0; i < 5; i++) k.box(i % 2 ? 0xfff6e8 : a, 0.5, 0.07, 1.4, -1 + i * 0.5, 2.42, -0.05, { rx: 0.22 });
    for (let i = 0; i < 16; i++) k.ball(pick(r, [0xff8a1e, 0xd8341a, 0x6ac03a, 0xffd23a, 0x8a3fb0]), 0.13, -1 + (i % 8) * 0.28, 1.0 + (i > 7 ? 0.14 : 0), i > 7 ? -0.15 : 0.15, { seg: 7 });
    if (T.night || T.lights) for (let i = 0; i < 5; i++) g.ball(0xffd27a, 0.07, -1 + i * 0.5, 2.22, 0.6, { seg: 6 });
  },
  boat(k, g, r, T) {
    const c = pick(r, ACCENT);
    k.soft(c, 1.5, 0.7, 4, 0, -0.75, 0, { r: 0.34, ry: r() * 3 });
    k.soft(0xfff4da, 0.9, 0.55, 1.1, 0, -0.25, 0, { r: 0.18 });
    k.cyl(0x7a5230, 0.06, 0.06, 3.4, 0, 1.2, 0.3, { seg: 6 });
    k.tri(0xfffaf0, [0, 2.9, 0.3], [0, 0, -1.4], [0, 0, 0.25]);
    if (T.night || T.lights) g.ball(0xffd27a, 0.1, 0, 2.95, 0.3, { seg: 6 });
  },
  mast(k, g, r) {
    k.soft(0xfffaf0, 2, 0.9, 5.4, 0, -0.65, 0, { r: 0.4 });
    k.soft(0x2f7ad8, 2.04, 0.18, 5.2, 0, -0.55, 0, { r: 0.08 });
    k.soft(0xfffaf0, 1.4, 0.7, 2, 0, 0.15, 0.4, { r: 0.25 });
    k.cyl(0xe8e8ec, 0.06, 0.08, 6 + r() * 2, 0, 3.2, -0.8, { seg: 6 });
    k.tri(pick(r, [0xff6a4a, 0xfffaf0, 0xffd23a]), [0, 5.6, -0.8], [0, 1.0, -0.8], [0, 1.0, 1.9]);
  },
  crane(k, g) {
    for (const x of [-2, 2]) k.box(0xe8a81a, 0.6, 13, 0.6, x, 5.5, 0);
    k.box(0xe8a81a, 12, 0.8, 0.8, 2, 12.2, 0);
    for (let y = 1; y < 11; y += 2) k.box(0xc88a10, 4.6, 0.18, 0.18, 0, y, 0, { rz: y % 4 === 1 ? 0.4 : -0.4 });
    k.box(0x2a2f3a, 0.08, 4, 0.08, 6, 10, 0);
    k.box(0x2f7ad8, 2.2, 1.2, 1.2, 6, 7.5, 0);
    g.ball(0xff4a3a, 0.22, 2, 13, 0, { seg: 6 });
  },
  bollard(k) { k.cyl(0x2a4a5a, 0.16, 0.2, 0.6, 0, 0.3, 0, { seg: 10 }); k.ball(0xffd23a, 0.17, 0, 0.64, 0, { seg: 8, sy: 0.7 }); },
  flag(k, g, r) {
    k.cyl(0xe8e0d0, 0.05, 0.06, 4, 0, 2, 0, { seg: 6 });
    const c = pick(r, ACCENT);
    k.tri(c, [0, 4, 0, 0], [0, 3.05, 0, 0], [1.5, 3.5, 0.1, 1.1]);
    k.ball(0xffd23a, 0.1, 0, 4.08, 0, { seg: 6 });
  },
  puddle(k, g, r) { k.cyl(0x8aa8c0, 0.7 + r() * 0.8, 0.7 + r() * 0.8, 0.02, 0, 0.03, 0, { seg: 14 }); },
};

/** strings of flags or lanterns over the road, high enough for the camera to pass under (above y 7.5) */
export const ABOVE = {
  bunting(k, g, r) {
    for (const x of [-7.2, 7.2]) k.cyl(0x8a6a48, 0.09, 0.12, 9, x, 4.5, 0, { seg: 7 });
    for (let i = 0; i < 24; i++) {
      const x = -7 + i * 0.6;
      const y = 8.8 - Math.sin((i / 23) * Math.PI) * 0.8;
      k.box(0x6a6a70, 0.62, 0.025, 0.025, x + 0.3, y, 0);
      k.tri(ACCENT[i % 5], [x + 0.08, y, 0, 0], [x + 0.52, y, 0, 0], [x + 0.3, y - 0.6, 0, 0.35]);
    }
  },
  lanternLine(k, g) {
    for (const x of [-7.2, 7.2]) k.cyl(0x8a6a48, 0.09, 0.12, 9.2, x, 4.6, 0, { seg: 7 });
    for (let i = 0; i < 12; i++) {
      const x = -6.6 + i * 1.2;
      const y = 8.9 - Math.sin((i / 11) * Math.PI) * 0.7;
      k.box(0x5a5a60, 1.22, 0.025, 0.025, x, y, 0);
      g.ball([0xff6a6a, 0xffd23a, 0x6ad8c0, 0xffa04a][i % 4], 0.27, x, y - 0.36, 0, { sy: 1.15, seg: 9, sway: 0.2 });
    }
  },
};

export function shade(hex, k) {
  const r = Math.min(255, ((hex >> 16) & 255) * k) | 0;
  const g = Math.min(255, ((hex >> 8) & 255) * k) | 0;
  const b = Math.min(255, (hex & 255) * k) | 0;
  return (r << 16) | (g << 8) | b;
}
