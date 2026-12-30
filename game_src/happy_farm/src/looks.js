// looks.js — each farm has its own ground, yard, barn, fence and trees, so no two farms look alike.
// Order matches LEVELS in data.js. Scenery only: nothing here changes the field, the rocks or the animals.

export const FARM_LOOKS = [
  { // the classic green farm
    grass: '#6cc04a', speck: ['rgba(80,160,50,0.6)', 'rgba(140,215,90,0.6)', 'rgba(255,255,255,0.5)'], blade: 0x4a9a32,
    flowers: [0xffffff, 0xffd23f, 0xff7eb6, 0xff6b4a, 0xb58cff],
    yard: { kind: 'dirt', a: '#b08a5a', b: '#9a764a', c: '#c8a474' }, barn: 0xd9363e, door: 0xb52a31, roof: 0x5a4a42, fence: 0xffffff, leaf: null,
  },
  { // golden harvest: straw meadow, cobbled yard, blue barn
    grass: '#c9b84a', speck: ['rgba(170,140,30,0.6)', 'rgba(240,215,110,0.6)', 'rgba(255,250,200,0.5)'], blade: 0xb89a2a,
    flowers: [0xff6b4a, 0xe8383a, 0xffffff, 0xffa52a],
    yard: { kind: 'cobble', a: '#8f8a80', b: '#b9b2a4', c: '#d3ccbc' }, barn: 0x2f74c0, door: 0x245c9a, roof: 0x8a3a2a, fence: 0x9a6a3a, leaf: 0x9ab83a,
  },
  { // by the canal: deep wet green, a wooden boardwalk, white barn with a blue roof
    grass: '#2f9e74', speck: ['rgba(20,110,80,0.6)', 'rgba(90,200,150,0.55)', 'rgba(220,255,240,0.4)'], blade: 0x1f7a52,
    flowers: [0xffffff, 0x9ad8ff, 0xfff27a],
    yard: { kind: 'planks', a: '#a8723e', b: '#c08a52', c: '#7a4e2a' }, barn: 0xf2ead8, door: 0x2a7ab8, roof: 0x2a6aa8, fence: 0x3a8ac8, leaf: 0x1f8a5a,
  },
  { // blossom spring: pale lawn covered in petals, pink trees, purple barn
    grass: '#9ed66a', speck: ['rgba(255,150,200,0.75)', 'rgba(255,205,230,0.8)', 'rgba(255,255,255,0.7)'], blade: 0x6cb83a,
    flowers: [0xff7eb6, 0xffb0d8, 0xffffff, 0xd88cff],
    yard: { kind: 'tiles', a: '#f4dcc8', b: '#e8a8b8', c: '#fff4e8' }, barn: 0x8a52b8, door: 0x6e3c9a, roof: 0x4a2a6a, fence: 0xffc4dc, leaf: 0xff8ab8,
  },
  { // desert oasis: sand, a stone yard and a mud-brick barn
    grass: '#f6bc55', speck: ['rgba(190,150,90,0.55)', 'rgba(250,225,170,0.7)', 'rgba(120,150,60,0.35)'], blade: 0x8a9a3a,
    flowers: [0xe8863a, 0xd8d060],
    yard: { kind: 'flags', a: '#d89858', b: '#eeb470', c: '#9a6438' }, barn: 0xc8874a, door: 0x2a8a8a, roof: 0x9a5a30, fence: 0x7a4e2a, leaf: 0x3f9a3a,
  },
  { // autumn: orange fields, a red-brick yard
    grass: '#cf8f38', speck: ['rgba(170,80,20,0.65)', 'rgba(250,180,60,0.65)', 'rgba(150,50,20,0.55)'], blade: 0xa8641e,
    flowers: [0xd83a20, 0xffc02a, 0x9a3a1a],
    yard: { kind: 'bricks', a: '#b0503a', b: '#c8684a', c: '#e8cfae' }, barn: 0x7a3a22, door: 0x5a2a18, roof: 0x2f5a3a, fence: 0x6a3a20, leaf: 0xe8701e,
  },
  { // flower meadow: fresh mint grass, herringbone yard, green barn, yellow fence
    grass: '#62c890', speck: ['rgba(255,235,90,0.8)', 'rgba(255,255,255,0.85)', 'rgba(255,130,120,0.7)'], blade: 0x2f9a62,
    flowers: [0xffd23f, 0xff4a6a, 0xffffff, 0x6a9aff, 0xff9a2a],
    yard: { kind: 'herring', a: '#d8a050', b: '#b87838', c: '#f0c880' }, barn: 0x2f9a5a, door: 0x1f7a44, roof: 0xd8a02a, fence: 0xffd23f, leaf: 0x3aaa4a,
  },
  { // the festival farm: dark lawn sprinkled with confetti, a star-tiled yard, teal barn
    grass: '#3f8f3a', speck: ['rgba(255,80,80,0.8)', 'rgba(255,215,70,0.85)', 'rgba(90,190,255,0.8)'], blade: 0x2a6a2a,
    flowers: [0xff3a5a, 0xffd23f, 0x3ab8ff, 0xffffff],
    yard: { kind: 'star', a: '#2a8a9a', b: '#f4e2b0', c: '#e8583a' }, barn: 0x14909a, door: 0x0e6a74, roof: 0xc83a4a, fence: 0xff5a5a, leaf: 0x2f8a2f,
  },
  { // winter: snow on the ground, pine-dark trees, a red cabin barn
    grass: '#e6eef4', speck: ['rgba(190,210,230,0.8)', 'rgba(255,255,255,0.9)', 'rgba(150,175,200,0.5)'], blade: 0x9ab4c4,
    flowers: [0xffffff, 0xd8ecff], yard: { kind: 'cobble', a: '#aeb8c2', b: '#cdd6de', c: '#eef3f7' }, barn: 0xb83030, door: 0x7a2020, roof: 0xf4f8fb, fence: 0x8a5a30, leaf: 0x2f6a52,
  },
  { // Nubian sunset: warm sand, painted mud-brick barn
    grass: '#d99a4e', speck: ['rgba(160,100,40,0.6)', 'rgba(250,200,120,0.65)', 'rgba(110,130,50,0.4)'], blade: 0x8a8a2a,
    flowers: [0xff6a2a, 0xffd23f], yard: { kind: 'flags', a: '#b8703a', b: '#d08a4a', c: '#7a4424' }, barn: 0x2a9ad8, door: 0xf2c230, roof: 0xf4f0e4, fence: 0x2a7ab8, leaf: 0x4a8a2a,
  },
  { // moonlit night: deep green-blue ground, warm lanterns
    grass: '#3a6a58', speck: ['rgba(20,50,50,0.7)', 'rgba(90,140,110,0.5)', 'rgba(220,240,255,0.35)'], blade: 0x2a5a4a,
    flowers: [0xfff2a0, 0xbfe0ff], yard: { kind: 'planks', a: '#6a4a3a', b: '#7e5a44', c: '#3e2a20' }, barn: 0x8a3040, door: 0x5a1c2a, roof: 0x2a2a4a, fence: 0xc8b890, leaf: 0x2a5a48,
  },
  { // rain by the coast: wet dark green, puddles, white barn with a red roof
    grass: '#4f8a62', speck: ['rgba(30,70,50,0.65)', 'rgba(150,190,200,0.55)', 'rgba(230,245,255,0.4)'], blade: 0x2f6a44,
    flowers: [0xffffff, 0x9ad8ff, 0xffd23f], yard: { kind: 'tiles', a: '#8a9aa4', b: '#a8b8c0', c: '#6a7a84' }, barn: 0xe8ecef, door: 0x2a5a8a, roof: 0xb8383a, fence: 0x3a6a8a, leaf: 0x2f7a3a,
  },
  { // sunrise over the great circle: fresh lime grass, sandstone yard, sky-blue barn
    grass: '#86b54a', speck: ['rgba(80,110,30,0.6)', 'rgba(220,235,120,0.55)', 'rgba(255,250,200,0.4)'], blade: 0x5f9a2e,
    flowers: [0xff8a5a, 0xffffff, 0xffd23f], yard: { kind: 'star', a: '#d8b070', b: '#f0cf90', c: '#a86a30' }, barn: 0x4aa8d8, door: 0xf6f0e0, roof: 0x2a5a8a, fence: 0xf6f0e0, leaf: 0x4a9a3a,
  },
  { // the New Valley oasis: sandy green, mud-brick yard, turquoise doors
    grass: '#b8a256', speck: ['rgba(120,100,40,0.6)', 'rgba(230,210,130,0.55)', 'rgba(120,150,60,0.5)'], blade: 0x8a8a34,
    flowers: [0xe85a8a, 0xffd23f, 0xffffff], yard: { kind: 'herring', a: '#c07a48', b: '#d89a62', c: '#8a5230' }, barn: 0xe8cfa0, door: 0x2ac0b0, roof: 0xc0663a, fence: 0x8a5a30, leaf: 0x3a8a44,
  },
  { // high summer stripes: deep grass, red-brick yard, white barn
    grass: '#4f9e3c', speck: ['rgba(30,90,25,0.65)', 'rgba(150,220,90,0.5)', 'rgba(255,240,160,0.4)'], blade: 0x358a2a,
    flowers: [0xff4a6a, 0x9ad8ff, 0xffffff], yard: { kind: 'bricks', a: '#b8503a', b: '#d06848', c: '#e8d8c0' }, barn: 0xf4efe4, door: 0xb8383a, roof: 0x2f7a5a, fence: 0xffffff, leaf: 0x2f8a34,
  },
  { // festival: golden meadow, plank stage yard, purple barn with a yellow roof
    grass: '#9aae3e', speck: ['rgba(110,110,20,0.6)', 'rgba(250,220,90,0.6)', 'rgba(255,120,120,0.3)'], blade: 0x7a9026,
    flowers: [0xff5ab0, 0x7a5aff, 0xffd23f, 0x3ad0ff], yard: { kind: 'planks', a: '#c88a50', b: '#b8763e', c: '#7a4a24' }, barn: 0x7a4ab8, door: 0xffd23f, roof: 0xe8a81e, fence: 0xd84a5a, leaf: 0x5a9a2a,
  },
];

/** Sky, sun and weather of each farm (same order): no two share a time of day and weather. */
export const SKIES = [
  { top: '#3f86d6', mid: '#7ab6ec', low: '#f6e8cf', sun: 0xffe6b4, power: 2.1, fill: 1.35 }, // clear afternoon
  { top: '#d8842c', mid: '#f2b45a', low: '#ffe8b0', sun: 0xffc060, power: 2.3, fill: 1.2, fly: 'chaff' }, // golden hour
  { top: '#2a6aa8', mid: '#6ac0c8', low: '#e0f4ea', sun: 0xf0fff4, power: 1.7, fill: 1.5 }, // fresh canal morning
  { top: '#8a6ac8', mid: '#e8a8d0', low: '#fff0f4', sun: 0xffe0ec, power: 1.8, fill: 1.55, fly: 'petals' }, // blossom spring
  { top: '#2f8ad8', mid: '#9ad0f0', low: '#ffdc9a', sun: 0xfff0c0, power: 2.7, fill: 1.3 }, // desert noon
  { top: '#6a5a8a', mid: '#d88a5a', low: '#f8cf98', sun: 0xff9a50, power: 1.9, fill: 1.2, fly: 'leaves' }, // autumn evening
  { top: '#4a9ae8', mid: '#a8dcf8', low: '#f4fbe8', sun: 0xffffff, power: 2.0, fill: 1.5 }, // bright spring day
  { top: '#3a2a78', mid: '#d8609a', low: '#ffc890', sun: 0xffa0a0, power: 1.8, fill: 1.3, fly: 'confetti' }, // festival dusk
  { top: '#8aa4bc', mid: '#c4d4e2', low: '#eef3f8', sun: 0xeaf2ff, power: 1.3, fill: 1.55, fly: 'snow' },
  { top: '#4a2a6a', mid: '#e8603a', low: '#ffc24a', sun: 0xff7a30, power: 2.2, fill: 1.0 },
  { top: '#050a20', mid: '#14285a', low: '#2a4a7a', sun: 0x9ab8ff, power: 0.9, fill: 0.85, night: true },
  { top: '#3a4a5a', mid: '#6a7c8c', low: '#aebcc4', sun: 0xcad8e8, power: 1.1, fill: 1.35, fly: 'rain' },
  { top: '#5a7ac8', mid: '#f0a890', low: '#ffe6c0', sun: 0xffc89a, power: 2.0, fill: 1.35, fly: 'petals' }, // pink sunrise
  { top: '#1a78b8', mid: '#58c8d8', low: '#f8e4b0', sun: 0xfff6d8, power: 2.6, fill: 1.25 }, // oasis noon
  { top: '#2a5ab8', mid: '#6aa8f0', low: '#d8f0ff', sun: 0xfffbe8, power: 2.3, fill: 1.4, fly: 'chaff' }, // high summer
  { top: '#141048', mid: '#6a2a8a', low: '#ff8a5a', sun: 0xffb080, power: 1.6, fill: 1.3, fly: 'confetti', night: true }, // festival evening
];
export const farmSky = (i) => SKIES[((i % SKIES.length) + SKIES.length) % SKIES.length];

export const farmLook = (i) => FARM_LOOKS[((i % FARM_LOOKS.length) + FARM_LOOKS.length) % FARM_LOOKS.length];

/** Paints the round yard by the barn. */
export function paintYard(g, S, { kind, a, b, c }) {
  g.fillStyle = a;
  g.fillRect(0, 0, S, S);
  const rnd = (i) => { const s = Math.sin(i * 91.7) * 43758.5453; return s - Math.floor(s); };
  const cell = S / 12;
  if (kind === 'dirt') {
    for (let i = 0; i < 1600; i++) { g.fillStyle = rnd(i) < 0.5 ? b : c; g.fillRect(rnd(i + 1) * S, rnd(i + 2) * S, 5, 4); }
  } else if (kind === 'cobble') {
    for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) {
      g.fillStyle = rnd(y * 13 + x) < 0.5 ? b : c;
      g.beginPath(); g.ellipse((x + (y % 2) / 2) * cell, y * cell, cell * 0.43, cell * 0.38, 0, 0, 7); g.fill();
    }
  } else if (kind === 'planks') {
    for (let y = 0; y < 12; y++) {
      g.fillStyle = y % 2 ? b : a; g.fillRect(0, y * cell, S, cell);
      g.fillStyle = c; g.fillRect(0, y * cell, S, 5); g.fillRect(rnd(y) * S, y * cell, 6, cell);
    }
  } else if (kind === 'tiles' || kind === 'flags') {
    for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) {
      g.fillStyle = kind === 'tiles' ? ((x + y) % 2 ? b : c) : (rnd(y * 12 + x) < 0.5 ? b : a);
      const j = kind === 'flags' ? rnd(x * 7 + y) * 10 : 0;
      g.fillRect(x * cell + 3 + j / 2, y * cell + 3, cell - 6 - j, cell - 6 - j / 2);
    }
  } else if (kind === 'bricks') {
    const bh = cell / 2;
    for (let y = 0; y < 24; y++) for (let x = -1; x < 12; x++) {
      g.fillStyle = c; g.fillRect((x + (y % 2) / 2) * cell, y * bh, cell, bh);
      g.fillStyle = rnd(y * 13 + x) < 0.5 ? a : b; g.fillRect((x + (y % 2) / 2) * cell + 3, y * bh + 3, cell - 6, bh - 6);
    }
  } else if (kind === 'herring') {
    g.fillStyle = c; g.fillRect(0, 0, S, S);
    const u = S / 16;
    for (let y = -2; y < 18; y++) for (let x = -2; x < 18; x++) {
      const m = (((x + y) % 4) + 4) % 4;
      if (m === 0) { g.fillStyle = a; g.fillRect(x * u + 2, y * u + 2, u * 2 - 4, u - 4); }
      if (m === 2) { g.fillStyle = b; g.fillRect(x * u + 2, y * u + 2, u - 4, u * 2 - 4); }
    }
  } else { // a big star in rings of tiles
    const m = S / 2;
    for (let i = 6; i >= 1; i--) { g.fillStyle = i % 2 ? a : b; g.beginPath(); g.arc(m, m, (m * i) / 6, 0, 7); g.fill(); }
    g.fillStyle = c; g.beginPath();
    for (let i = 0; i < 16; i++) { const r = i % 2 ? m * 0.32 : m * 0.82; const t = (i / 16) * Math.PI * 2; g.lineTo(m + Math.cos(t) * r, m + Math.sin(t) * r); }
    g.fill();
  }
  // a darker rim so the yard reads as a place
  g.strokeStyle = 'rgba(60,35,15,.35)'; g.lineWidth = S * 0.035;
  g.beginPath(); g.arc(S / 2, S / 2, S / 2 - S * 0.018, 0, 7); g.stroke();
}
