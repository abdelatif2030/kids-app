// looks.js — the ground, wood and leaves of each level, so every treetop playground is its own place.
// Order matches the levels. `spots` are flat patches painted on the ground (scenery only).

export const LEVEL_LOOKS = [
  { // 1 the palm courtyard: fresh green
    ground: 0x7cc456, path: 0xc8b078, woodA: 0xc08a52, woodB: 0xb27c46, hub: 0x8a5a30, dark: 0x9a6a3a, rope: 0xe8d4a0, trunk: 0x7a4e2a,
    leaf: 0x3f9a46, leaf2: 0x5cb84c, spots: null,
  },
  { // 2 the oasis bridges: lagoon water all around the sand islands, bamboo wood
    ground: 0x2fb6c8, path: 0xf2d89a, woodA: 0xe2c26a, woodB: 0xd0ac52, hub: 0xa8863a, dark: 0x8a7030, rope: 0x2a7ab8, trunk: 0x9a7038,
    leaf: 0x1f9a6a, leaf2: 0x3cc48a, spots: { colors: [0x6fd8e0, 0xbdf0f2, 0x3f9a46], count: 60, size: 1.1, flat: 0.55 },
  },
  { // 3 the trampolines: a flower meadow, pink blossom and candy-painted wood
    ground: 0xa6dc6e, path: 0xf8d8e4, woodA: 0xfff0e0, woodB: 0xf7a8c4, hub: 0xd8689a, dark: 0xb85a88, rope: 0xffffff, trunk: 0x8a5a6a,
    leaf: 0xf58ab8, leaf2: 0xffb8d4, spots: { colors: [0xffffff, 0xff6fa8, 0xffd23f, 0xb58cff], count: 260, size: 0.28, flat: 1 },
  },
  { // 4 the sand slides: desert sand, red wood, olive crowns
    ground: 0xf0bc68, path: 0xffdc98, woodA: 0xc0603a, woodB: 0xa84c2e, hub: 0x7a3420, dark: 0x6a2e1c, rope: 0xfff0c0, trunk: 0x8a5a2a,
    leaf: 0x8a9a2a, leaf2: 0xb4b83c, spots: { colors: [0xd89848, 0xffe0a0, 0x9a7a4a], count: 130, size: 0.55, flat: 0.5 },
  },
  { // 5 the watchtower: a cool evening, dark wood and autumn leaves
    ground: 0x3f7a6a, path: 0x8a8a9a, woodA: 0x6a4a5a, woodB: 0x583c4e, hub: 0x3a2434, dark: 0x30202c, rope: 0xffc04a, trunk: 0x4a3038,
    leaf: 0xe0661e, leaf2: 0xf2a02a, spots: { colors: [0xf2a02a, 0xe0661e, 0xffd24a], count: 190, size: 0.3, flat: 0.8 },
  },
  { // 6 the oasis cup: festival gold and royal purple under confetti
    ground: 0x58b05a, path: 0xf6d878, woodA: 0xf4c848, woodB: 0xdca82c, hub: 0xa87818, dark: 0x6a3a9a, rope: 0xff5a6a, trunk: 0x6a3a5a,
    leaf: 0x7a48c0, leaf2: 0xa06ae0, spots: { colors: [0xff4a5a, 0x3ab8ff, 0xffd23f, 0xffffff, 0xd86aff], count: 300, size: 0.22, flat: 1 },
  },
];

export const levelLook = (i) => LEVEL_LOOKS[((i % LEVEL_LOOKS.length) + LEVEL_LOOKS.length) % LEVEL_LOOKS.length];
