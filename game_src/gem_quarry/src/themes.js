// One look per level: light, colours, what stands on the surface and what floats in the air.
// sky = [top, horizon]; soil/hard/rock = block colours; gem = crystal colour; sun = [colour, strength]; amb = fill light.
const T = (sky, soil, hard, rock, back, gem, sun, amb, land, air, top) => ({ sky, soil, hard, rock, back, gem, sun: sun[0], sunI: sun[1], amb, land, air, top });

export const THEMES = [
  T(['#4aa8ee', '#ffe6b0'], '#e0a95c', '#c9876e', '#6e4a3a', '#6a4428', '#ff4f9a', ['#fff2d6', 2.3], 0.95, 'pylons', 'dust', '#f2cf86'),
  T(['#f08a7a', '#ffd9b0'], '#c9766a', '#e6a0a4', '#6a3a48', '#5a2e34', '#ff3d6e', ['#ffd0b0', 2.2], 0.9, 'hills', 'petal', '#e8a088'),
  T(['#7ac0d8', '#e8f0d8'], '#a8875e', '#b8a08a', '#4e4440', '#473626', '#39d98a', ['#f4fbff', 2.1], 1.0, 'cranes', 'leaf', '#c8b07a'),
  T(['#2f9fd0', '#bff0e0'], '#8a6a44', '#8d9a8a', '#33484a', '#2c3a2c', '#3ad8ff', ['#eaffff', 2.2], 1.0, 'nile', 'bubble', '#6fae3c'),
  T(['#5a88e0', '#ffd27a'], '#d09048', '#b07850', '#5a3a2a', '#5c381c', '#ffc31f', ['#ffe4a8', 2.5], 0.85, 'camp', 'firefly', '#e8b860'),
  T(['#8a6ad8', '#ffd0e8'], '#9a7aa8', '#c0a8d8', '#463a62', '#3a2c50', '#fff07a', ['#f0e0ff', 2.0], 1.0, 'workshop', 'spark', '#c8a8d8'),
  T(['#e86a3a', '#ffd46a'], '#b86a42', '#d88a70', '#5e2e24', '#4e2416', '#48e0c8', ['#ffb060', 2.6], 0.75, 'obelisk', 'ember', '#d89058'),
  T(['#6a90b0', '#d8dce0'], '#8e8478', '#a49c94', '#45423e', '#38332e', '#ff8a30', ['#f0f4ff', 2.1], 0.9, 'cliffs', 'dust', '#a89c88'),
  T(['#1c1448', '#a85ac8'], '#6a4a8e', '#8a6ab0', '#2a1c48', '#241640', '#5affc8', ['#c8a8ff', 1.7], 0.95, 'moon', 'spark', '#8a62b0'),
  T(['#3a2468', '#ff8a4a'], '#a85a3e', '#c8766a', '#4a2430', '#3a1a20', '#ffd84a', ['#ff9a50', 2.3], 0.75, 'statues', 'ember', '#c87848'),
  T(['#080c24', '#2a3a6a'], '#8f8466', '#a89c80', '#3a3830', '#2a2618', '#7ae0ff', ['#9ab0ff', 0.28], 0.14, 'gate', 'firefly', '#a89a70'),
  T(['#68c0f0', '#fff6e0'], '#e6d8b0', '#f2ead2', '#90846a', '#8a7a56', '#ff6a3a', ['#fffaf0', 2.0], 0.9, 'blocks', 'flake', '#f4ead0'),
  T(['#f0a860', '#ffeeb8'], '#d8bc7e', '#e8d6a8', '#7e6a48', '#705a34', '#3a8aff', ['#ffe0a0', 2.4], 0.85, 'pyramids', 'dust', '#eacc8a'),
  T(['#2a6a7a', '#c8e0c0'], '#b8a884', '#d0c4a0', '#5a5442', '#3c3a28', '#c46aff', ['#d8fff0', 1.7], 0.75, 'galleries', 'bubble', '#b8b08a'),
  T(['#04061a', '#382a66'], '#7c6c58', '#968670', '#332c28', '#221c18', '#ff4ad8', ['#b0a0ff', 0.32], 0.16, 'nightpyramids', 'firefly', '#8a7a5a'),
];
