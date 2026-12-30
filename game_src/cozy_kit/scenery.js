// Shared scenery made in code, so a plain 3D game gets a sky, textured ground, reflections and a soft colour grade
// (owner request 2026-12-30: give the weak games the airplane course's treatment). No files, nothing downloaded.
import * as THREE from 'three';

const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, y, wrap = 0) {
  const ix = Math.floor(x); const iy = Math.floor(y); const fx = x - ix; const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx); const v = fy * fy * (3 - 2 * fy);
  const h = (a, b) => (wrap ? hash(((a % wrap) + wrap) % wrap, ((b % wrap) + wrap) % wrap) : hash(a, b));
  return (h(ix, iy) * (1 - u) + h(ix + 1, iy) * u) * (1 - v) + (h(ix, iy + 1) * (1 - u) + h(ix + 1, iy + 1) * u) * v;
}

export function canvasTexture(w, h, draw) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function softDot(g, x, y, r, rgb, a) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.29); g.fill();
}

/** A grey-scale mottle that repeats cleanly: multiply it over any colour (grass, sand, stone, asphalt). */
export function mottle(repeatX, repeatY = repeatX, { base = 205, vary = 90, speck = 40, stripes = 0 } = {}) {
  const t = canvasTexture(256, 256, (g, s) => {
    const img = g.createImageData(s, s);
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const n = noise(x / 32, y / 32, 8) * 0.6 + noise(x / 8, y / 8, 32) * 0.4;
      let v = base + (n - 0.5) * vary + (hash(x, y) - 0.5) * speck;
      if (stripes) v *= Math.floor((y / s) * stripes) % 2 ? 0.86 : 1.06;
      const k = (y * s + x) * 4; img.data[k] = img.data[k + 1] = img.data[k + 2] = Math.max(0, Math.min(255, v)); img.data[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeatX, repeatY); t.anisotropy = 4;
  return t;
}

/** A sky dome: gradient, painted clouds and an optional glow (sun or moon) in one direction. */
export function sky({ top, horizon, cloud = '#ffffff', clouds = 0.5, sunDir = null, sun = '#fff0c0', stars = 0, radius = 600 }) {
  const tex = canvasTexture(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, top); gr.addColorStop(0.5, horizon); gr.addColorStop(1, horizon);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const rgb = new THREE.Color(cloud).getStyle().replace(/rgb\(|\)/g, '');
    g.save(); g.scale(1, 0.45);
    for (let i = 0; i < Math.round(420 * clouds); i++) {
      const bank = i % 14; // puffs gathered into banks
      const x = (hash(bank, 1) * w + (hash(i, 2) - 0.5) * 190 + w) % w;
      const y = (h * (0.1 + hash(bank, 3) * 0.33) + (hash(i, 4) - 0.5) * 40) / 0.45;
      const r = 16 + hash(i, 5) * 46;
      for (const dx of [-w, 0, w]) softDot(g, x + dx, y, r, rgb, 0.16);
    }
    g.restore();
    for (let i = 0; i < stars; i++) { g.fillStyle = `rgba(255,255,255,${0.35 + hash(i, 7) * 0.6})`; g.fillRect(hash(i, 8) * w, hash(i, 9) * h * 0.42, 1.6, 1.6); }
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 18), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false }));
  m.renderOrder = -10;
  if (sunDir) {
    const map = canvasTexture(128, 128, (g) => { const rgb = new THREE.Color(sun).getStyle().replace(/rgb\(|\)/g, ''); softDot(g, 64, 64, 64, rgb, 0.8); softDot(g, 64, 64, 18, '255,255,255', 1); });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    sp.position.copy(sunDir).normalize().multiplyScalar(radius * 0.93); sp.scale.setScalar(radius * 0.3); m.add(sp);
  }
  return m;
}

/** What shiny surfaces mirror: a small painted sky. */
export function environment(renderer, top, horizon, ground) {
  const tex = canvasTexture(128, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, top); gr.addColorStop(0.48, horizon); gr.addColorStop(0.55, ground); gr.addColorStop(1, ground);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5; i++) softDot(g, hash(i, 1) * w, h * 0.34, 9, '255,255,255', 0.9);
  });
  tex.mapping = THREE.EquirectangularReflectionMapping;
  const pm = new THREE.PMREMGenerator(renderer);
  const out = pm.fromEquirectangular(tex).texture;
  pm.dispose(); tex.dispose();
  return out;
}

/** A soft vignette and tint over the picture, under the game's buttons. Returns the element (remove it to undo). */
export function grade(canvas, { edge = 'rgba(16,10,40,.34)', wash = 'transparent' } = {}) {
  const el = document.createElement('div');
  el.className = 'scenery-grade';
  el.style.cssText = `position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 48%,rgba(0,0,0,0) 52%,${edge} 100%),${wash === 'transparent' ? 'linear-gradient(transparent,transparent)' : wash}`;
  canvas.after(el);
  return el;
}

/** A game often has more levels than landmark sets: later rounds mix two sets, so no two levels look alike. */
export function levelSet(sets, i) {
  const n = sets.length; const base = sets[i % n]; const turn = Math.floor(i / n);
  if (!turn) return base;
  const other = sets[(i + turn + 1) % n];
  return [other[0], ...base.slice(1), other[other.length - 1]];
}

/** The hour of the day changes from level to level: a coloured light over the whole picture. */
const HOURS = [
  null, // the game's own light
  ['rgba(255,170,90,.18)', 'rgba(150,70,160,.10)', 'rgba(60,20,30,.40)'], // evening
  ['rgba(120,200,255,.14)', 'rgba(255,255,255,.02)', 'rgba(10,40,90,.34)'], // clear morning
  ['rgba(255,140,170,.17)', 'rgba(130,100,220,.10)', 'rgba(70,20,80,.38)'], // pink dawn
  ['rgba(30,50,160,.30)', 'rgba(10,10,60,.22)', 'rgba(2,4,24,.55)'], // night
  ['rgba(255,210,70,.16)', 'rgba(255,120,30,.10)', 'rgba(90,40,0,.40)'], // golden afternoon
  ['rgba(60,220,200,.14)', 'rgba(40,90,160,.10)', 'rgba(0,50,60,.36)'], // turquoise
  ['rgba(180,90,255,.18)', 'rgba(255,90,120,.10)', 'rgba(40,0,60,.44)'], // violet sunset
];
export function levelMood(i, base = {}) {
  const hour = HOURS[((i % HOURS.length) + HOURS.length) % HOURS.length];
  return hour ? { wash: `linear-gradient(${hour[0]},${hour[1]})`, edge: hour[2] } : base;
}
