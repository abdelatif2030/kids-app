// How each of the twelve roads looks: its hour of the day, its ground on both sides and what stands there.
// Code-drawn only. `left`/`right` name a ground shape (world.js) and a list of scenery [piece, every m, from, to, chance].

const day = (top, mid, horizon, extra = {}) => ({ top, mid, horizon, sun: 0xfff2d0, sunDir: [0.45, 0.62, -0.64], clouds: 0.75, cloudColor: 0xffffff, stars: 0, ...extra });

export const THEMES = {
  alex: {
    sky: day(0x2f7fe0, 0x86c4f4, 0xdcefff), light: 0xfff0d4, power: 2.5, hemi: [0xcfe4ff, 0xa89878, 1.25], fog: [0xcfe6fa, 70, 330], exposure: 1.0,
    water: [0x0b6fa8, 0x35c4cc], road: 'asphalt', edge: 0xf4f0e4, ground: [0xeadcae, 0xc9bda0], backdrop: 'city',
    left: ['sea', [['corniche', 4, 0.9, 1, 1], ['lamp', 30, 1.6, 1.8, 1], ['umbrella', 14, 6, 9, 0.6], ['rock', 9, 11, 15, 0.7]]],
    right: ['town', [['building', 9.5, 8.5, 9.5, 1], ['building', 13, 22, 30, 1], ['palm', 19, 4.2, 4.8, 0.9], ['stall', 31, 5.6, 6, 0.8], ['flowers', 6, 2.2, 3, 0.7], ['lamp', 38, 1.8, 2, 1]]],
    above: ['bunting', 96],
  },
  rasbar: {
    sky: day(0x3a9ae8, 0x9ad4f4, 0xfff0d8, { sunDir: [-0.4, 0.55, -0.7] }), light: 0xffe8c0, power: 2.5, hemi: [0xd8ecff, 0x9aa070, 1.25], fog: [0xe8f0e8, 70, 320], exposure: 1.0,
    water: [0x14809a, 0x5ad0b8], road: 'asphalt', edge: 0xf4f0e4, ground: [0xf0dca8, 0x7cc25a], backdrop: 'low',
    left: ['sea', [['fence', 4, 1.1, 1.2, 1], ['umbrella', 11, 5, 9, 0.85], ['chair', 13, 5, 8, 0.6], ['boat', 44, 24, 34, 0.9]]],
    right: ['river', [['hut', 24, 4.5, 6, 1], ['palm', 9, 3.2, 8, 0.85], ['reeds', 4, 9, 12, 0.9], ['flowers', 5, 1.8, 3, 0.8], ['palm', 11, 34, 44, 0.9], ['hut', 30, 36, 42, 0.8], ['boat', 55, 17, 22, 0.7]]],
    above: ['lanternLine', 130],
  },
  matrouh: {
    sky: day(0x1878e8, 0x6ac4f8, 0xd0f4ff), light: 0xfffaf0, power: 2.8, hemi: [0xd4ecff, 0xd8c8a0, 1.25], fog: [0xd4f0fa, 90, 360], exposure: 0.98,
    water: [0x0a8ac0, 0x52ecd8], road: 'asphalt', edge: 0xfff8e0, ground: [0xfff2cc, 0xf2e2b4], backdrop: 'low',
    left: ['sea', [['rock', 7, 12, 18, 0.8], ['umbrella', 12, 4, 8, 0.8], ['shells', 5, 2, 10, 0.8], ['palm', 31, 2.5, 3.5, 0.8], ['bigRock', 60, 22, 34, 0.9]]],
    right: ['dune', [['whiteHouse', 27, 9, 16, 0.9], ['palm', 13, 3.5, 8, 0.8], ['bush', 6, 2, 12, 0.8], ['grass', 3, 1.5, 9, 0.9], ['bigRock', 40, 30, 50, 0.7]]],
  },
  siwa: {
    sky: day(0x4a8ad8, 0xbcd8e8, 0xffe4b0, { sunDir: [0.55, 0.36, -0.75], sun: 0xffe0a0, clouds: 0.3 }), light: 0xffd898, power: 2.8, hemi: [0xf4e4c8, 0xc89858, 1.15], fog: [0xf6deb0, 60, 330], exposure: 0.98,
    water: null, road: 'dirt', edge: 0xe8c890, ground: [0xe9b466, 0xf2c57c], backdrop: 'dunes',
    left: ['dune', [['datePalm', 7, 4, 12, 0.8], ['mudHouse', 34, 9, 15, 0.9], ['grass', 4, 2, 10, 0.7], ['bigRock', 55, 30, 50, 0.6], ['jar', 23, 2.2, 3, 0.7]]],
    right: ['dune', [['datePalm', 8, 5, 16, 0.75], ['mudHouse', 46, 10, 18, 0.8], ['rock', 8, 2, 12, 0.6], ['olive', 13, 4, 9, 0.7]]],
  },
  portsaid: {
    sky: day(0x2a3a8a, 0x9a6ab8, 0xffb070, { sunDir: [-0.55, 0.16, -0.82], sun: 0xffb060, cloudColor: 0xffd0c0 }), light: 0xffb878, power: 2.1, hemi: [0xb8a8e8, 0x6a5a70, 1.3], fog: [0xe8a080, 70, 330], exposure: 1.05,
    water: [0x24407a, 0xb87898], road: 'asphalt', edge: 0xe8d8c8, ground: [0xc8b090, 0x9a8c88], backdrop: 'city', lights: 1,
    left: ['sea', [['corniche', 4, 0.9, 1, 1], ['lamp', 22, 1.6, 1.8, 1], ['bollard', 7, 2.4, 2.6, 1], ['boat', 34, 24, 40, 0.9], ['crane', 85, 45, 60, 0.9]]],
    right: ['town', [['building', 9.5, 8.5, 9.5, 1], ['building', 14, 23, 32, 1], ['palm', 17, 4.2, 4.8, 0.8], ['stall', 29, 5.6, 6, 0.8], ['lamp', 26, 1.8, 2, 1]]],
    above: ['lanternLine', 70],
  },
  tunis: {
    sky: day(0x3a8ae0, 0xa8d8f0, 0xfff4d0), light: 0xfff0c8, power: 2.6, hemi: [0xe0f0ff, 0x8a9848, 1.2], fog: [0xe4eed0, 70, 320], exposure: 0.98,
    water: [0x1a7a9a, 0x70c8a8], road: 'brick', edge: 0xd8b078, ground: [0x86c04a, 0x74b040], backdrop: 'hills',
    left: ['field', [['cane', 2.4, 5, 14, 0.85], ['sunflower', 2, 2.4, 4.4, 0.75], ['palm', 14, 6, 20, 0.8], ['potStall', 38, 4, 5, 1], ['bigTree', 27, 16, 30, 0.9]]],
    right: ['field', [['domeHouse', 22, 8, 14, 0.9], ['potStall', 33, 3.6, 4.4, 0.9], ['bigTree', 17, 4.5, 20, 0.7], ['flowers', 3, 1.6, 3.4, 0.9], ['haybale', 19, 5, 12, 0.6], ['fence', 4, 1.3, 1.4, 1]]],
    above: ['bunting', 120],
  },
  dahab: {
    sky: day(0x1e6ad0, 0x7ab8f0, 0xffe8cc, { sunDir: [-0.5, 0.45, -0.74], clouds: 0.55 }), light: 0xffe4b8, power: 2.7, hemi: [0xd0e4ff, 0xb08860, 1.15], fog: [0xe8dcd0, 80, 360], exposure: 0.98,
    water: [0x064e96, 0x20b8c8], road: 'asphalt', edge: 0xf0d8a8, ground: [0xe6c084, 0xd2a068], backdrop: 'mountains',
    left: ['sea', [['rock', 8, 9, 14, 0.7], ['flag', 17, 2.4, 3.6, 0.9], ['umbrella', 23, 4, 8, 0.7], ['palm', 19, 3, 5, 0.8]]],
    right: ['cliff', [['rock', 5, 2, 7, 0.8], ['palm', 27, 3, 5, 0.6], ['tent', 41, 4.5, 6, 0.8], ['flag', 31, 1.8, 2.4, 0.8], ['grass', 4, 1.5, 5, 0.6]]],
  },
  sinai: {
    sky: { top: 0x040a24, mid: 0x101e4c, horizon: 0x33467e, sun: 0xaac4ff, sunDir: [0.35, 0.5, -0.8], clouds: 0.15, cloudColor: 0x27355e, stars: 1.4 }, light: 0x9ab8ff, power: 1.3, hemi: [0x6a80c8, 0x30283c, 1.15], fog: [0x1c2a54, 55, 270], exposure: 1.22,
    water: null, road: 'asphalt', edge: 0xb8c4e0, ground: [0x8a7aa0, 0x6a5c84], backdrop: 'mountains', night: 1,
    left: ['cliff', [['rock', 5, 2, 8, 0.8], ['tent', 29, 4, 6, 0.9], ['campfire', 37, 3, 3.6, 0.9], ['olive', 13, 3, 7, 0.6], ['lanternPost', 24, 1.5, 1.7, 1]]],
    right: ['cliff', [['rock', 4, 1.8, 9, 0.8], ['stoneHouse', 47, 5, 8, 0.9], ['lanternPost', 29, 1.5, 1.7, 1], ['campfire', 61, 3, 4, 0.9], ['olive', 17, 3, 7, 0.6]]],
  },
  damietta: {
    sky: { top: 0x47566e, mid: 0x7a8aa0, horizon: 0xa8b4c4, sun: 0x8090a0, sunDir: [0.3, 0.7, -0.6], clouds: 1, cloudColor: 0x5c6878, stars: 0 }, light: 0xc8d4e8, power: 1.2, hemi: [0xc0d0e8, 0x505860, 1.35], fog: [0x98a6b8, 40, 240], exposure: 1.02,
    water: [0x2c4a5c, 0x6a8a98], road: 'wet', edge: 0x9aa4ac, ground: [0x7a8a6a, 0x80848a], backdrop: 'city', rain: 1, lights: 1,
    left: ['town', [['building', 9.5, 8.5, 9.5, 1], ['lamp', 24, 1.6, 1.8, 1], ['bigTree', 23, 4.4, 5, 0.7], ['stall', 37, 5.4, 6, 0.8], ['puddle', 8, 1.2, 2.4, 0.8]]],
    right: ['river', [['fence', 4, 1.1, 1.2, 1], ['reeds', 3.5, 9, 12, 0.9], ['boat', 33, 16, 26, 0.9], ['building', 11, 38, 44, 0.9], ['palm', 13, 3, 7, 0.7], ['lamp', 33, 1.6, 1.8, 1]]],
  },
  aswan: {
    sky: day(0x1a72d8, 0x80c0f0, 0xffe6b8, { sunDir: [0.5, 0.48, -0.72] }), light: 0xffdc9c, power: 2.8, hemi: [0xe8ecff, 0xc09060, 1.15], fog: [0xf4e0bc, 80, 350], exposure: 0.98,
    water: [0x0c5c98, 0x35b0c0], road: 'brick', edge: 0xffd27a, ground: [0xeab872, 0xe4a860], backdrop: 'dunes',
    left: ['sea', [['reeds', 3, 10, 13, 0.9], ['palm', 10, 3.4, 7, 0.9], ['nubian', 20, 5.5, 6.5, 0.8], ['boat', 48, 26, 40, 0.9], ['bigRock', 39, 19, 26, 0.8]]],
    right: ['town', [['nubian', 10.5, 8, 9.5, 1], ['nubian', 16, 19, 28, 0.9], ['jar', 11, 2.4, 3.4, 0.8], ['stall', 27, 5, 5.6, 0.9], ['datePalm', 15, 4, 5.4, 0.8], ['flowers', 7, 2, 3, 0.6]]],
    above: ['bunting', 78],
  },
  hurghada: {
    sky: day(0x0e66d8, 0x5ab4f4, 0xc8ecff, { sunDir: [-0.35, 0.65, -0.68] }), light: 0xfff4e0, power: 2.7, hemi: [0xd0e8ff, 0xa87868, 1.2], fog: [0xc8e4f8, 90, 370], exposure: 0.98,
    water: [0x073a8a, 0x18c0d8], road: 'asphalt', edge: 0xf8f4e8, ground: [0xe8c498, 0xc8825a], backdrop: 'mountains',
    left: ['sea', [['coral', 5, 8, 13, 0.85], ['mast', 13, 16, 24, 0.9], ['flag', 27, 2, 3, 0.9], ['palm', 21, 2.6, 4, 0.8], ['fence', 4, 1.1, 1.2, 1]]],
    right: ['cliff', [['rock', 5, 2, 7, 0.9], ['coral', 11, 2, 6, 0.6], ['whiteHouse', 38, 4.5, 6, 0.8], ['palm', 23, 2.5, 4.5, 0.6]]],
  },
  taba: {
    sky: { top: 0x161850, mid: 0x6a3a8a, horizon: 0xff9a6a, sun: 0xffa070, sunDir: [-0.5, 0.1, -0.86], clouds: 0.5, cloudColor: 0xff9ab0, stars: 0.7 }, light: 0xffa880, power: 1.7, hemi: [0x9a90e0, 0x60405a, 1.3], fog: [0x9a5a8a, 60, 310], exposure: 1.12,
    water: [0x1c2466, 0x9a5a9a], road: 'asphalt', edge: 0xffd8a8, ground: [0xd89a74, 0xa86a60], backdrop: 'mountains', lights: 1,
    left: ['sea', [['lanternPost', 13, 1.6, 1.8, 1], ['palm', 15, 3, 5, 0.9], ['umbrella', 21, 5, 8, 0.7], ['boat', 44, 22, 34, 0.8]]],
    right: ['cliff', [['lanternPost', 16, 1.6, 1.8, 1], ['tent', 31, 4, 6, 0.9], ['palm', 19, 3, 5, 0.7], ['rock', 6, 3, 8, 0.7], ['campfire', 49, 3, 4, 0.9]]],
    above: ['bunting', 60],
  },
};
