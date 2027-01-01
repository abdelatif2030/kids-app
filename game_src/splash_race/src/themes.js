// The look of each of the twelve waters: sky and sun, water colours, the banks, what stands on them, the sea floor.
const sky = (top, mid, horizon, sun, sunDir, extra = {}) => ({ top, mid, horizon, sun, sunDir, clouds: 0.75, cloudColor: 0xffffff, stars: 0, ...extra });
const T = (o) => ({ amp: 0.11, fogNear: 60, fogFar: 240, sunPower: 2.1, hemi: [0xdff2ff, 0x6a8a70, 1.15], exposure: 0.98, saturation: 1.14, glow: 0, ...o });

export const THEMES = [
  // 1 Nile pool: bright morning, water park
  T({ sky: sky(0x1a6fe0, 0x58b4f4, 0xd8f4ff, 0xfff0c0, [0.35, 0.42, -0.6]), deep: 0x0a72b8, shallow: 0x35d8d8, fog: 0xcdeeff,
    land: { sand: 0xf4e2b0, grass: 0x6cc850, high: 0x4aa84a }, near: [['umbrella', 0xff4a5a], ['palm'], ['flowers'], ['umbrella', 0x2a9ae8], ['bush'], ['reeds']],
    mid: [['tower', 0x2ab8c8], ['palms'], ['tent', 0xffb020], ['tower', 0xff7a2a], ['boat', 0xffffff, 0x2a7ab8]], far: [['pyramid'], ['balloon', 0xe8483a], ['pyramid']], slide: [0xffd23a, 0xff4a8a, 0x2ab8c8],
    under: { bg: 0x1890c0, floor: 0x9ad8d8, light: 0xbfffff, deco: ['coral', 'rocks', 'flowers'] } }),
  // 2 Faiyum: green oasis with water wheels
  T({ sky: sky(0x1878c8, 0x74c4e8, 0xe8f8d8, 0xfff4c8, [-0.4, 0.5, -0.55]), deep: 0x0d7a66, shallow: 0x58dc9a, fog: 0xd6efd0,
    land: { sand: 0xd8c080, grass: 0x58b838, high: 0x2f8a30 }, near: [['reeds'], ['palm'], ['flowers'], ['bush'], ['palms'], ['rocks', 0xc8b080]],
    mid: [['wheel'], ['palms'], ['house', 0xe8a83a], ['wheel'], ['palm']], far: [['rocks', 0xd8b878], ['balloon', 0x8ad83a]], slide: [0x8ad83a, 0xffd23a, 0x2a9a6a],
    under: { bg: 0x0f7a6a, floor: 0x8ac880, light: 0xc8ffd8, deco: ['rocks', 'flowers', 'amphora'] } }),
  // 3 Qarun: golden afternoon, flamingos
  T({ sky: sky(0x5a7ac8, 0xf0b878, 0xffe8b0, 0xffd070, [0.15, 0.24, -0.85], { cloudColor: 0xffe0c0 }), deep: 0x1c6a88, shallow: 0x7ac8a0, fog: 0xf6d8a8, sunPower: 2.4, hemi: [0xffe8c8, 0x8a6a48, 1.05],
    land: { sand: 0xe8c078, grass: 0xc8b048, high: 0x8a8a38 }, near: [['reeds'], ['flamingo'], ['reeds'], ['rocks', 0xc89860], ['flowers']],
    mid: [['flamingo'], ['palms'], ['boat', 0xfff0d0, 0x7a4a26], ['house', 0xd87a3a], ['flamingo']], far: [['rocks', 0xd8a060], ['palm']], slide: [0xff9a2a, 0xffd23a, 0xe8548a],
    under: { bg: 0x2a7a78, floor: 0xc8b878, light: 0xfff0b8, deco: ['rocks', 'amphora', 'coral'] } }),
  // 4 Moses Springs: desert canyon
  T({ sky: sky(0x0a5ab8, 0x50a8e8, 0xffe4b8, 0xfff0c0, [-0.5, 0.65, -0.35], { clouds: 0.35 }), deep: 0x07688a, shallow: 0x2ad8b8, fog: 0xf4dcb0, sunPower: 2.5,
    land: { sand: 0xf0c880, grass: 0xe8b468, high: 0xc88a4a }, near: [['rocks', 0xd89a60], ['palm'], ['bush'], ['rocks', 0xc88050], ['tent', 0xe8483a]],
    mid: [['palms'], ['rocks', 0xd08a50], ['tent', 0x2a7ae8], ['palms']], far: [['rocks', 0xd89058], ['pyramid'], ['rocks', 0xb8784a]], slide: [0xe8842a, 0xfff0d0, 0x2ab8a8], farScale: 3.4,
    under: { bg: 0x0a6a78, floor: 0xd8a868, light: 0xffe8b0, deco: ['rocks', 'rocks', 'amphora'] } }),
  // 5 Aswan: Nubian sunset
  T({ sky: sky(0x3a3a8a, 0xe8688a, 0xffc070, 0xff9a3a, [-0.12, 0.13, -0.9], { cloudColor: 0xff9ab0 }), deep: 0x1c4a80, shallow: 0x3aa8a8, fog: 0xf0a078, sunPower: 2.4, hemi: [0xffc8b0, 0x6a4a58, 1.15],
    land: { sand: 0xf0b070, grass: 0x6aa040, high: 0xc07a50 }, near: [['granite'], ['palm'], ['bush'], ['granite'], ['reeds']],
    mid: [['house', 0x2a8ae8], ['house', 0xffd23a], ['boat', 0xffffff, 0x8a3a2a], ['house', 0xe8548a], ['palms']], far: [['temple'], ['obelisk'], ['granite']], slide: [0x2a8ae8, 0xffd23a, 0xe8548a],
    under: { bg: 0x2a5a80, floor: 0xd89878, light: 0xffc8a0, deco: ['granite', 'amphora', 'column'] } }),
  // 6 Red Sea: open water over the reef
  T({ sky: sky(0x0868d8, 0x3aa8f8, 0xd0f0ff, 0xfff4d0, [0.5, 0.55, -0.45]), deep: 0x0a52a8, shallow: 0x18c8e0, fog: 0xc0e8ff, amp: 0.18,
    land: null, near: [['searock'], ['coral', 1], ['pylon']], mid: [['boat', 0xffffff, 0xc8483a], ['palms'], ['umbrella', 0x2ab8c8]], far: [['rocks', 0xc89870], ['boat', 0xffd23a, 0x2a4a8a]], slide: [0xff5a6a, 0x2ab8c8, 0xfff0f0],
    under: { bg: 0x0a66b0, floor: 0xe8d8a8, light: 0xbfefff, deco: ['coral', 'coral', 'searock', 'coral'] } }),
  // 7 Alexandria: windy Mediterranean with lighthouse and citadel
  T({ sky: sky(0x2a62b8, 0x86b8e0, 0xeef6fa, 0xfff8e0, [-0.3, 0.38, -0.7], { clouds: 1 }), deep: 0x0a4270, shallow: 0x2a98b8, fog: 0xd8e8f0, amp: 0.3,
    land: null, near: [['pylon'], ['searock'], ['pylon']], mid: [['boat', 0xffffff, 0x2a6ae8], ['searock'], ['boat', 0xffd23a, 0xe8342a]], far: [['lighthouse'], ['citadel'], ['house', 0xf8f0e0]], slide: [0x2a6ae8, 0xffffff, 0xe8342a],
    under: { bg: 0x1a5a88, floor: 0xb8c8a8, light: 0xd8f0ff, deco: ['amphora', 'column', 'searock', 'rocks'] } }),
  // 8 Siwa: salt lakes
  T({ sky: sky(0x2888d8, 0x8ad8e8, 0xfff0e0, 0xffffff, [0.25, 0.7, -0.35], { clouds: 0.45 }), deep: 0x089aa0, shallow: 0x8af8e0, fog: 0xeaf6f0, sunPower: 1.9, exposure: 0.92,
    land: { sand: 0xffffff, grass: 0xf0e4d8, high: 0xe0a870 }, near: [['crystals'], ['palm'], ['crystals'], ['rocks', 0xf4ecdc]],
    mid: [['palms'], ['house', 0xd8a060], ['crystals'], ['palms']], far: [['rocks', 0xe0a060], ['citadel'], ['rocks', 0xd89858]], slide: [0x2ae8d8, 0xffffff, 0xff8a5a], farScale: 2.4,
    under: { bg: 0x18a8a8, floor: 0xf4fcff, light: 0xffffff, deco: ['crystals', 'crystals', 'rocks'] } }),
  // 9 Luxor: misty sunrise, temples and balloons
  T({ sky: sky(0x5878c8, 0xc8a8e0, 0xffd8b0, 0xffb860, [0.28, 0.15, -0.88], { cloudColor: 0xffd0d8 }), deep: 0x18566a, shallow: 0x58b890, fog: 0xf0c8b8, sunPower: 2.2, hemi: [0xffd8e0, 0x6a6048, 1.15],
    land: { sand: 0xd8b070, grass: 0x58a848, high: 0xb89858 }, near: [['palm'], ['reeds'], ['column'], ['flowers'], ['palms']],
    mid: [['temple'], ['obelisk'], ['boat', 0xffffff, 0x2a6a5a], ['column'], ['statue']], far: [['balloon', 0xe8483a], ['balloon', 0x2a8ae8], ['temple'], ['balloon', 0xffa020]], slide: [0xffd23a, 0x2a8a9a, 0xe86a3a],
    under: { bg: 0x1a6a68, floor: 0xc8a870, light: 0xffe0b0, deco: ['sunken', 'amphora', 'column'] } }),
  // 10 Ras Mohammed: mangroves and the richest reef
  T({ sky: sky(0x0a78c8, 0x48c8e8, 0xd8fff0, 0xfff8d0, [-0.45, 0.48, -0.55]), deep: 0x065a8a, shallow: 0x28e0c8, fog: 0xc8f4ec,
    land: { sand: 0xf8e0b8, grass: 0xe8c890, high: 0xb89070 }, near: [['mangrove'], ['mangrove'], ['bush'], ['rocks', 0xc89878]],
    mid: [['mangrove'], ['flamingo'], ['mangrove'], ['searock']], far: [['rocks', 0xc08868], ['rocks', 0xa87058]], slide: [0x18d8b8, 0xff7a5a, 0xffe04a], farScale: 3,
    under: { bg: 0x0878a0, floor: 0xf0d8b0, light: 0xd0fff8, deco: ['coral', 'coral', 'coral', 'searock', 'mangrove'] } }),
  // 11 Lake Nasser: starry dusk before Abu Simbel
  T({ sky: sky(0x101650, 0x4a3a90, 0xf08868, 0xffa860, [-0.2, 0.1, -0.9], { stars: 0.8, clouds: 0.4, cloudColor: 0x9a6ab0 }), deep: 0x141e5a, shallow: 0x28608a, fog: 0x8a5a88, sunPower: 1.7, hemi: [0xa8a8ff, 0x58384a, 1.25], glow: 0.05,
    land: { sand: 0xe0a070, grass: 0xc07a58, high: 0x8a4a48 }, near: [['rocks', 0xc88060], ['lantern', 0xffb030], ['palm'], ['granite']],
    mid: [['statue'], ['statue'], ['obelisk'], ['temple']], far: [['pyramid'], ['rocks', 0x9a5a50]], slide: [0x8a5aff, 0xffb030, 0x2ae8d8], farScale: 2,
    under: { bg: 0x202a70, floor: 0x9a7890, light: 0xc0a0ff, deco: ['sunken', 'column', 'amphora', 'statue'] } }),
  // 12 Hurghada night final: lanterns, party boats, fireworks and glowing water
  T({ sky: sky(0x02041a, 0x0a1448, 0x2a3a8a, 0xbfd0ff, [0.3, 0.35, -0.8], { stars: 1.3, clouds: 0.25, cloudColor: 0x303a70 }), deep: 0x061448, shallow: 0x1260a0, fog: 0x182860, sunPower: 1.5, hemi: [0x90a8ff, 0x403068, 1.5], glow: 0.35, exposure: 1.05, night: true,
    land: null, near: [['lantern', 0xff4a8a], ['lantern', 0x4ae8ff], ['lantern', 0xffd23a]], mid: [['partyboat'], ['palms'], ['partyboat'], ['tower', 0x8a4aff]], far: [['lighthouse'], ['partyboat']], slide: [0xff3a9a, 0x2a1a6a, 0x2ae8ff],
    under: { bg: 0x081858, floor: 0x3a4a90, light: 0x60e0ff, deco: ['coral', 'coral', 'searock'], night: true } }),
];
