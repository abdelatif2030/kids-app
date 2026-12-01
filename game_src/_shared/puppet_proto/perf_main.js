import { loadParts, drawFox } from './puppet.js';
const P = await loadParts('fox', ['tail', 'body', 'head', 'ear_l', 'ear_r']);
const c = document.createElement('canvas'); c.width = 374; c.height = 400; const g = c.getContext('2d');
const t0 = performance.now(); for (let i = 0; i < 600; i++) { g.clearRect(0, 0, 374, 400); drawFox(g, P, i / 60, { hop: (i % 120) / 80 }); }
document.body.textContent = 'PERF ms/frame=' + ((performance.now() - t0) / 600).toFixed(3);
