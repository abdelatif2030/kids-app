// The look of each reef, as plain data (no drawing here, so the tests can check that no two reefs look alike).
// `floor` names the painter in worlds.js, `fog` is the far water, `card` the two colours of the reef's map card.
export const THEMES = {
  shallows: { floor: 'sand', fog: '#4fc0ea', hemi: ['#f4fdff', '#6a9ab0'], light: 2.0, sun: '#fff4d0', caustic: 0.14, card: ['#6fe0f0', '#f6d98a'], icon: '🪸' },
  lagoon: { floor: 'lagoon', fog: '#37c9b8', hemi: ['#ffffff', '#4a9a90'], light: 2.0, sun: '#fffbe8', caustic: 0.2, card: ['#57e0c0', '#2f9ad0'], icon: '🏝️' },
  garden: { floor: 'garden', fog: '#3a78d8', hemi: ['#fff0f8', '#5a4a90'], light: 1.9, sun: '#ffe8f0', caustic: 0.1, card: ['#ff8ab8', '#8a5ae0'], icon: '🌺' },
  canyon: { floor: 'canyon', fog: '#d89a4a', hemi: ['#fff2d0', '#8a5a30'], light: 1.9, sun: '#ffd890', caustic: 0.1, card: ['#ffc060', '#c06a2a'], icon: '🏜️' },
  bluehole: { floor: 'abyss', fog: '#123a8a', hemi: ['#cfe4ff', '#1a2a60'], light: 1.8, sun: '#a8c8ff', caustic: 0.07, card: ['#3a7ae0', '#0a1a5a'], icon: '🔵' },
  wreck: { floor: 'wreck', fog: '#4a6a6a', hemi: ['#e8f4e0', '#3a4a40'], light: 1.8, sun: '#ffe8b0', caustic: 0.1, card: ['#8a9a7a', '#5a3a24'], icon: '⚓' },
  night: { floor: 'night', fog: '#060c26', hemi: ['#7a90d0', '#0a0a20'], light: 1.6, sun: '#b0c0ff', caustic: 0.03, card: ['#2a2a6a', '#05071a'], icon: '🌙' },
  kelp: { floor: 'meadow', fog: '#3a9a5a', hemi: ['#f0ffd8', '#2a5a30'], light: 1.9, sun: '#fff8c0', caustic: 0.16, card: ['#9ae05a', '#1f7a4a'], icon: '🌿' },
  crystal: { floor: 'ice', fog: '#8ac8f8', hemi: ['#ffffff', '#6a80c8'], light: 1.75, sun: '#e8f4ff', caustic: 0.06, card: ['#d8f4ff', '#6a8ae0'], icon: '💎' },
  lighthouse: { floor: 'tiles', fog: '#14506a', hemi: ['#d0f0f0', '#123040'], light: 1.55, sun: '#ffe8a8', caustic: 0.07, card: ['#2a8a9a', '#0a2a40'], icon: '🗼' },
};
