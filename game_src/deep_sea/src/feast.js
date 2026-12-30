// The "real fish game" parts of «أسماك الأعماق»: the top of the sea with its sky (to jump into), the gifts in the water,
// the butterflies over it, and the little pictures of the food ladder at the top of the screen.
import * as THREE from 'three';
import { canvasTexture } from '../../cozy_kit/scenery.js';
import { makeFish } from './models.js';

const rnd = (k) => ((Math.sin(k * 91.7) * 43758.5453) % 1 + 1) % 1;

/** One stretch of the shore seen from the water: sky, sun or moon, clouds, land and boats of that sea. */
function skyPicture(look) {
  const dark = look === 'night' || look === 'abyss' || look === 'moon' || look === 'trench';
  return canvasTexture(1024, 512, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h);
    const cols = dark ? ['#0a1640', '#2a3a7a', '#5a5a9a'] : look === 'wreck' || look === 'coral' ? ['#3a8ae0', '#ffc890', '#ffe0b0'] : ['#1a86e8', '#7ad0ff', '#d8f6ff'];
    cols.forEach((col, i) => gr.addColorStop(i / 2, col));
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    const disc = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
    if (dark) { for (let i = 0; i < 90; i++) disc(rnd(i) * w, rnd(i + 7) * h * 0.7, 1 + rnd(i + 3) * 2, '#fff'); disc(780, 300, 44, '#fff6c8'); disc(800, 288, 40, '#2a3a7a'); }
    else { disc(780, 290, 74, 'rgba(255,240,160,.4)'); disc(780, 290, 46, '#fff2a0'); }
    for (let i = 0; i < 7; i++) {
      const x = 60 + rnd(i + 20) * (w - 120), y = 180 + rnd(i + 30) * 190;
      for (let k = 0; k < 5; k++) disc(x + (k - 2) * 30, y - (k === 2 ? 16 : k % 2 ? 8 : 0), 24 + (k === 2 ? 14 : 0), dark ? 'rgba(160,170,220,.28)' : 'rgba(255,255,255,.92)');
    }
    // the shore of Egypt behind the sea
    const land = dark ? '#141c3a' : '#d8a868';
    c.fillStyle = land; c.beginPath(); c.moveTo(0, h);
    const peaks = look === 'kelp' ? [492, 470, 484, 462, 488, 476, 492] : look === 'reef' || look === 'moon' ? [486, 430, 470, 412, 466, 446, 486] : [486, 466, 472, 454, 478, 468, 486];
    peaks.forEach((y, i) => c.lineTo((i / (peaks.length - 1)) * w, y));
    c.lineTo(w, h); c.fill();
    const palm = (x) => { c.strokeStyle = dark ? '#0c1228' : '#8a5a2a'; c.lineWidth = 9; c.beginPath(); c.moveTo(x, 500); c.quadraticCurveTo(x + 14, 450, x + 6, 408); c.stroke(); c.fillStyle = dark ? '#0c2028' : '#2a9a4a'; for (let k = 0; k < 6; k++) { c.save(); c.translate(x + 6, 408); c.rotate((k / 6) * 6.28); c.beginPath(); c.ellipse(22, 0, 26, 7, 0.25, 0, 7); c.fill(); c.restore(); } };
    for (const x of [90, 150, 610, 940]) palm(x);
    // a felucca with its tall sail
    const boat = (x, s) => { c.fillStyle = dark ? '#30406a' : '#fff'; c.beginPath(); c.moveTo(x, 492); c.lineTo(x, 492 - 150 * s); c.quadraticCurveTo(x + 70 * s, 492 - 60 * s, x + 64 * s, 484); c.fill(); c.fillStyle = dark ? '#201830' : '#b0502a'; c.beginPath(); c.moveTo(x - 46 * s, 490); c.quadraticCurveTo(x, 522, x + 80 * s, 490); c.fill(); };
    boat(360, 1); boat(850, 0.66);
    if (look === 'abyss') { c.fillStyle = dark ? '#d8c8a0' : '#f0e0c0'; c.fillRect(480, 340, 44, 160); c.fillRect(470, 326, 64, 18); disc(502, 310, 18, '#ffd23a'); }
    if (look === 'night') for (let i = 0; i < 26; i++) { c.fillStyle = '#ffd86a'; c.fillRect(200 + i * 26, 458 + rnd(i) * 26, 8, 10); }
  });
}

/** The line where the sea ends: sky above it and a shining, moving surface. Returns { root, wave(t) }. */
export function makeSurface(half, y, look) {
  const root = new THREE.Group();
  const width = half * 2 + 150;
  const tex = skyPicture(look);
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(width / 44, 1);
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(width, 22), new THREE.MeshBasicMaterial({ map: tex, fog: false }));
  sky.position.set(0, y + 11, -13);
  root.add(sky);
  const above = new THREE.Mesh(new THREE.PlaneGeometry(width, 40), new THREE.MeshBasicMaterial({ color: look === 'night' || look === 'abyss' || look === 'moon' || look === 'trench' ? 0x0a1640 : 0x1a86e8, fog: false }));
  above.position.set(0, y + 42, -13);
  root.add(above);
  const ribbon = (z, thick, color, opacity) => {
    const geo = new THREE.PlaneGeometry(width, thick, Math.round(width / 1.2), 1);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, fog: false, depthWrite: false }));
    m.position.set(0, y, z);
    root.add(m);
    return { geo, thick, base: Float32Array.from(geo.attributes.position.array) };
  };
  const lines = [ribbon(-12.8, 1.6, 0x7ae0ff, 0.85), ribbon(0.6, 0.22, 0xffffff, 0.75), ribbon(-4, 0.5, 0xbff2ff, 0.35)];
  return {
    root,
    wave(t) {
      lines.forEach((l, k) => {
        const p = l.geo.attributes.position;
        for (let i = 0; i < p.count; i++) p.array[i * 3 + 1] = l.base[i * 3 + 1] + Math.sin(l.base[i * 3] * (0.55 + k * 0.2) + t * (2.2 + k)) * 0.22;
        p.needsUpdate = true;
      });
    },
  };
}

const faces = new Map();
function emojiTexture(icon, ring) {
  const k = `${icon}${ring}`;
  if (!faces.has(k)) faces.set(k, canvasTexture(128, 128, (c) => {
    const gr = c.createRadialGradient(64, 64, 20, 64, 64, 62);
    gr.addColorStop(0, 'rgba(255,255,255,.15)'); gr.addColorStop(0.82, 'rgba(200,240,255,.35)'); gr.addColorStop(1, ring);
    c.fillStyle = gr; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(42, 34, 17, 9, -0.6, 0, 7); c.fill();
    c.font = '64px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(icon, 64, 70);
  }));
  return faces.get(k);
}

export const GIFTS = { star: ['⭐', '#ffd23a'], speed: ['⚡', '#ffe86a'], shield: ['🛡️', '#6ab8ff'], magnet: ['🧲', '#ff7ac8'], life: ['❤️', '#ff6a6a'] };

/** A gift, a clam with a pearl, or a butterfly. `userData.anim(t, open)` moves it. */
export function makeItem(kind) {
  const g = new THREE.Group();
  if (GIFTS[kind]) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTexture(...GIFTS[kind]), transparent: true, depthWrite: false }));
    s.scale.setScalar(1.7);
    g.add(s);
    g.userData.anim = (t) => { s.scale.setScalar(1.7 + Math.sin(t * 4) * 0.12); };
    return g;
  }
  if (kind === 'pearl') {
    const shell = new THREE.MeshPhongMaterial({ color: 0xff9ab8, shininess: 60, side: THREE.DoubleSide });
    const half = () => new THREE.Mesh(new THREE.SphereGeometry(0.9, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), shell);
    const bottom = half(); bottom.rotation.x = Math.PI; bottom.position.y = 0.5; bottom.scale.set(1, 0.75, 0.8); g.add(bottom);
    const lid = new THREE.Group(); lid.position.set(0, 0.08, -0.55);
    const top = half(); top.position.set(0, -0.45, 0.55); top.scale.set(1, 0.75, 0.8); lid.add(top); g.add(lid);
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), new THREE.MeshPhongMaterial({ color: 0xffffff, emissive: 0x9aa8c8, shininess: 120 }));
    pearl.position.set(0, 0.3, 0.1); g.add(pearl);
    g.userData.anim = (t, open) => { g.userData.o = (g.userData.o ?? 0) + ((open ? 1 : 0) - (g.userData.o ?? 0)) * 0.15; lid.rotation.x = -g.userData.o * 1.15; };
    return g;
  }
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.15, 0.75, 0.95, 0.75, 0.75, 0.1);
  shape.bezierCurveTo(0.95, -0.45, 0.25, -0.55, 0, 0);
  const col = [0xff8a2a, 0xffd23a, 0xff5aa8, 0x9a7aff][Math.floor(Math.random() * 4)];
  const wings = [-1, 1].map((s) => {
    const w = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, fog: false }));
    w.scale.x = s; g.add(w);
    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.13, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, fog: false }));
    dot.position.set(0.45, 0.2, 0.01); w.add(dot);
    return w;
  });
  const bodyMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.45, 3, 8), new THREE.MeshBasicMaterial({ color: 0x2a1a2a, fog: false }));
  g.add(bodyMesh);
  g.userData.anim = (t) => wings.forEach((w, i) => { w.rotation.y = (i ? -1 : 1) * Math.abs(Math.sin(t * 11)) * 1.1; });
  return g;
}

/** A small picture of each creature, made once from its own model, for the food ladder. */
export function drawIcons(kinds) {
  const out = {};
  let r;
  try {
    r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(120, 90, false);
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x88aacc, 2.4));
    const cam = new THREE.PerspectiveCamera(30, 4 / 3, 0.1, 50);
    for (const kind of kinds) {
      const m = makeFish(kind);
      m.root.rotation.y = Math.PI / 2 - 0.25;
      scene.add(m.root);
      m.root.updateMatrixWorld(true);
      const far = kind === 'barracuda' || kind === 'shark' ? 3.6 : kind === 'jelly' ? 4.2 : 2.6;
      cam.position.set(0, kind === 'jelly' ? -0.3 : 0, far);
      cam.lookAt(0, kind === 'jelly' ? -0.3 : 0, 0);
      r.render(scene, cam);
      out[kind] = r.domElement.toDataURL();
      scene.remove(m.root);
    }
  } catch (_) { /* the ladder shows without pictures */ }
  if (r) { r.dispose(); try { r.forceContextLoss(); } catch (_) { /* fine */ } }
  return out;
}
