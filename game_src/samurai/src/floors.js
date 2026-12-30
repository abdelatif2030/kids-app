// floors.js — the arena floor of every stage: its own stone, tile pattern and painted emblem, plus the ground around it.
// Egyptian motifs only (sun, lotus, scarab, stars, eye of Horus, falcon wings), painted on a canvas.

export const FLOORS = [
  // 1 courtyard: warm sandstone, teal ring, the sun disc
  { stone: [178, 152, 112], grout: '#8a7458', tiles: 'brick', emblem: 'sun', ring: '#1f8a8a', main: '#e8a83a', light: '#fff3c8', around: 0xdfb87c },
  // 2 hypostyle hall: red granite, blue ring, lotus
  { stone: [172, 98, 82], grout: '#6a3a32', tiles: 'rings', emblem: 'lotus', ring: '#1c4f9c', main: '#f2c14a', light: '#fff0d8', around: 0x9a5a44 },
  // 3 temple roof at dawn: white limestone, rose ring, scarab
  { stone: [214, 204, 186], grout: '#a89a82', tiles: 'big', emblem: 'scarab', ring: '#c04a62', main: '#1f6a9a', light: '#f8d878', around: 0xd8b498 },
  // 4 courtyard at night: blue basalt, gold ring, a full moon and stars
  { stone: [74, 82, 112], grout: '#262c48', tiles: 'wedges', emblem: 'moon', ring: '#d8a82a', main: '#e8e8ff', light: '#fff8d0', around: 0x343a5a },
  // 5 torchlit hall: dark stone, red ring, the eye of Horus
  { stone: [104, 80, 66], grout: '#3a2a22', tiles: 'hex', emblem: 'eye', ring: '#a8302a', main: '#f0b83a', light: '#ffe6b0', around: 0x6a4630 },
  // 6 roof at sunrise: yellow limestone, green ring, the many-rayed sun
  { stone: [222, 186, 96], grout: '#a8822e', tiles: 'diamond', emblem: 'aten', ring: '#2a7a3a', main: '#d8562a', light: '#fff6c0', around: 0xe8c878 },
  // 7 Philae island: green-blue stone, papyrus
  { stone: [128, 168, 152], grout: '#4a7268', tiles: 'rings', emblem: 'papyrus', ring: '#1a5a8a', main: '#2f8a3a', light: '#f4e8b0', around: 0xd8b878 },
  // 8 Edfu at sunset: terracotta, turquoise ring, falcon wings
  { stone: [184, 104, 62], grout: '#70381e', tiles: 'herring', emblem: 'wings', ring: '#1fa0a0', main: '#f2c85a', light: '#fff0c8', around: 0xb8743e },
  // 9 Abu Simbel finale: pale gold and royal blue, the great star
  { stone: [232, 206, 140], grout: '#b08a3a', tiles: 'checker', emblem: 'star', ring: '#1f3f9a', main: '#1f3f9a', light: '#ffd24a', around: 0xd8a860 },
];

export const floorLook = (i) => FLOORS[((i % FLOORS.length) + FLOORS.length) % FLOORS.length];

const TAU = Math.PI * 2;

function tiles(g, look, night) {
  const [r, gg, b] = look.stone;
  const dim = night ? 0.78 : 1;
  const fill = (k) => { const s = ((k % 5) + 5) % 5; g.fillStyle = `rgb(${Math.round((r + s * 6) * dim)},${Math.round((gg + s * 6) * dim)},${Math.round((b + s * 6) * dim)})`; };
  g.fillStyle = look.grout;
  g.fillRect(0, 0, 1024, 1024);
  const poly = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
  if (look.tiles === 'brick' || look.tiles === 'big') {
    const s = look.tiles === 'big' ? 128 : 64;
    for (let y = 0; y < 1024 / s; y++) for (let x = -1; x < 1024 / s; x++) { fill(x * 7 + y * 13); g.fillRect(x * s + (y % 2 ? s / 2 : 0) + 3, y * s + 3, s - 6, s - 6); }
  } else if (look.tiles === 'rings' || look.tiles === 'wedges') {
    const step = look.tiles === 'rings' ? 64 : 170;
    for (let ri = 0; ri < 512; ri += step) {
      const n = look.tiles === 'wedges' ? 16 : Math.max(8, Math.round((TAU * (ri + step / 2)) / 90));
      for (let k = 0; k < n; k++) {
        const a0 = (k / n) * TAU + ri * 0.01; const a1 = a0 + TAU / n - 0.012;
        fill(k * 3 + ri / step);
        g.beginPath(); g.arc(512, 512, ri + step - 5, a0, a1); g.arc(512, 512, ri, a1, a0, true); g.closePath(); g.fill();
      }
    }
  } else if (look.tiles === 'hex') {
    const R = 46; const w = Math.sqrt(3) * R;
    for (let y = 0; y < 17; y++) for (let x = 0; x < 15; x++) {
      const cx = x * w + (y % 2 ? w / 2 : 0); const cy = y * R * 1.5;
      fill(x * 5 + y * 3);
      poly([0, 1, 2, 3, 4, 5].map((k) => [cx + Math.sin((k / 6) * TAU) * (R - 3), cy + Math.cos((k / 6) * TAU) * (R - 3)]));
    }
  } else if (look.tiles === 'diamond') {
    const s = 96;
    for (let y = -1; y < 23; y++) for (let x = -1; x < 12; x++) {
      const cx = x * s + (y % 2 ? s / 2 : 0); const cy = y * (s / 2);
      fill(x * 3 + y * 7);
      poly([[cx, cy - s / 2 + 4], [cx + s / 2 - 4, cy], [cx, cy + s / 2 - 4], [cx - s / 2 + 4, cy]]);
    }
  } else if (look.tiles === 'herring') {
    const u = 48;
    for (let y = -2; y < 23; y++) for (let x = -2; x < 23; x++) {
      const m = (((x + y) % 4) + 4) % 4;
      if (m === 0) { fill(x + y * 3); g.fillRect(x * u + 2, y * u + 2, u * 2 - 4, u - 4); }
      if (m === 2) { fill(x * 3 + y); g.fillRect(x * u + 2, y * u + 2, u - 4, u * 2 - 4); }
    }
  } else { // checker
    for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) { fill((x + y) % 2 ? 4 : 0); if (!((x + y) % 2)) g.fillStyle = look.grout; g.fillRect(x * 86 + 2, y * 86 + 2, 82, 82); }
  }
}

/** A petal or ray pointing outwards from the middle. */
function spoke(g, angle, r0, r1, half, color, round = false) {
  g.save(); g.translate(512, 512); g.rotate(angle); g.fillStyle = color; g.beginPath();
  g.moveTo(-half, -r0);
  if (round) { g.quadraticCurveTo(-half * 1.5, -(r0 + r1) / 2, 0, -r1); g.quadraticCurveTo(half * 1.5, -(r0 + r1) / 2, half, -r0); } else { g.lineTo(0, -r1); g.lineTo(half, -r0); }
  g.closePath(); g.fill(); g.restore();
}

function disc(g, r, color, x = 512, y = 512) { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }

function emblem(g, look) {
  const { main, light, ring } = look;
  const kind = look.emblem;
  if (kind === 'sun' || kind === 'aten') {
    const n = kind === 'sun' ? 12 : 28;
    for (let i = 0; i < n; i++) spoke(g, (i / n) * TAU, 120, kind === 'sun' ? 215 : i % 2 ? 190 : 235, kind === 'sun' ? 26 : 15, main);
    disc(g, 118, main); disc(g, 100, light); disc(g, 58, main);
  } else if (kind === 'lotus' || kind === 'papyrus') {
    const n = kind === 'lotus' ? 8 : 10;
    for (let i = 0; i < n; i++) spoke(g, (i / n) * TAU + TAU / n / 2, 60, 190, 48, light, true);
    for (let i = 0; i < n; i++) spoke(g, (i / n) * TAU, 50, kind === 'lotus' ? 230 : 225, kind === 'lotus' ? 38 : 14, main, true);
    if (kind === 'papyrus') for (let i = 0; i < n; i++) { const a = (i / n) * TAU; disc(g, 24, main, 512 + Math.sin(a) * 205, 512 - Math.cos(a) * 205); }
    disc(g, 72, ring); disc(g, 46, light);
  } else if (kind === 'scarab') {
    disc(g, 200, light);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) spoke(g, s * (0.95 + i * 0.22), 60, 190 - i * 8, 17, i % 2 ? ring : main, true);
    g.fillStyle = main; g.beginPath(); g.ellipse(512, 540, 72, 100, 0, 0, TAU); g.fill();
    disc(g, 46, main, 512, 432); disc(g, 40, ring, 512, 350);
    g.strokeStyle = light; g.lineWidth = 10; g.beginPath(); g.moveTo(512, 462); g.lineTo(512, 636); g.moveTo(448, 486); g.lineTo(576, 486); g.stroke();
  } else if (kind === 'moon') {
    disc(g, 205, ring); disc(g, 182, '#232a4c');
    disc(g, 112, light); // a full moon with its craters
    for (const [x, y, r] of [[478, 478, 24], [548, 534, 30], [488, 566, 14], [556, 456, 11]]) disc(g, r, '#c9c4ae', x, y);
    for (const [x, y, s] of [[640, 420, 26], [600, 640, 18], [380, 380, 16], [662, 540, 12], [420, 660, 12]]) {
      g.fillStyle = main; g.beginPath();
      for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.34 : s; const a = (i / 8) * TAU; g.lineTo(x + Math.sin(a) * r, y - Math.cos(a) * r); }
      g.fill();
    }
  } else if (kind === 'eye') {
    disc(g, 205, light);
    g.strokeStyle = '#3a2418'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.lineWidth = 30; g.beginPath(); g.moveTo(350, 490); g.quadraticCurveTo(512, 370, 675, 490); g.stroke(); // lid
    g.lineWidth = 20; g.beginPath(); g.moveTo(350, 490); g.quadraticCurveTo(512, 596, 675, 490); g.stroke();
    g.lineWidth = 30; g.beginPath(); g.moveTo(345, 425); g.quadraticCurveTo(512, 320, 690, 420); g.stroke(); // brow
    g.lineWidth = 24; g.beginPath(); g.moveTo(520, 565); g.lineTo(500, 675); g.moveTo(560, 555); g.quadraticCurveTo(600, 670, 668, 640); g.stroke();
    disc(g, 52, main, 512, 486); disc(g, 30, '#2a1a10', 512, 486); disc(g, 10, '#fff', 524, 472);
  } else if (kind === 'wings') {
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) {
      g.save(); g.translate(512 + s * 60, 500 + i * 5); g.rotate(s * (-0.5 + i * 0.17));
      g.fillStyle = [main, ring, light][i % 3];
      g.beginPath(); g.ellipse(s * (95 - i * 4), 0, 112 - i * 5, 19, 0, 0, TAU); g.fill(); g.restore();
    }
    disc(g, 76, main); disc(g, 56, '#d8482a');
  } else { // the great eight-pointed star
    disc(g, 230, light);
    for (const [n, r, half, color, turn] of [[8, 225, 52, main, 0], [8, 165, 40, '#c8482a', TAU / 16]]) for (let i = 0; i < n; i++) spoke(g, (i / n) * TAU + turn, 20, r, half, color);
    disc(g, 62, light); disc(g, 34, main);
  }
}

export function paintFloor(g, look, night) {
  tiles(g, look, night);
  g.strokeStyle = look.ring;
  g.lineWidth = 26;
  g.beginPath(); g.arc(512, 512, 255, 0, TAU); g.stroke();
  g.strokeStyle = look.main;
  g.lineWidth = 8;
  g.beginPath(); g.arc(512, 512, 285, 0, TAU); g.stroke();
  // a border band near the wall, so the edge of the arena differs too
  g.strokeStyle = look.ring;
  g.lineWidth = 34;
  g.beginPath(); g.arc(512, 512, 488, 0, TAU); g.stroke();
  for (let i = 0; i < 48; i++) disc(g, 10, look.light, 512 + Math.sin((i / 48) * TAU) * 488, 512 - Math.cos((i / 48) * TAU) * 488);
  emblem(g, look);
}
