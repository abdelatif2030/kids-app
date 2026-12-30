// The seven streets of the run, built in code: old houses with shutters and roof edges, shop awnings, lamps, palms,
// bunting, a textured road, a far skyline of our own, and each level its own hour. A 96 m stretch repeats.
import * as THREE from 'three';
import { makeSkyDome, envFromSky } from '../../cozy_kit/cine.js';
import { fbm } from '../../cozy_kit/surfaces.js';
import { rnd, palmGeometry, merge } from '../../cozy_kit/scatter.js';
import { bakeStatic } from '../../cozy_kit/merge_static.js';

export const SPAN = 96;

export const STREETS = {
  // the old town at golden hour: mud-brick and stone, sand on the road
  city: { top: 0x5a86b8, mid: 0xe8c49a, horizon: 0xffd49a, sun: 0xffd08a, sunDir: [-0.2, 0.2, 0.96], lightDir: [-0.55, 0.42, -0.3], sunLight: 0xffc884, sunPower: 3.0, hemi: [0xd8c8e8, 0x8a5a38, 0.85], clouds: 0.35, cloudColor: 0xffe0b8,
    road: ['#c89464', '#a8744c', 'sand'], walk: 0xc09a70, walls: ['#d0a070', '#c08858', '#dcb486', '#b88a64'], trim: 0x8a5a38, skyline: 0xc08a78, grade: { tint: 0xfff0e0, saturation: 1.1, strength: 0.5, exposure: 0.95, rays: 0.8, threshold: 1.2 } },
  // downtown at noon: cream buildings, black asphalt
  downtown: { top: 0x2a6ac8, mid: 0x8ac4ee, horizon: 0xdcecf4, sun: 0xfff4d8, sunDir: [0.3, 0.7, 0.65], lightDir: [0.5, 0.7, -0.2], sunLight: 0xfff0d8, sunPower: 2.8, hemi: [0xd8e8ff, 0x8a8478, 0.9], clouds: 0.45, cloudColor: 0xffffff,
    road: ['#4a4c54', '#34363e', 'lanes'], walk: 0xc8c0b0, walls: ['#e8dcc4', '#d8c8a8', '#c8d0d0', '#e0c0a0'], trim: 0x6a6a72, skyline: 0x8aa0bc, grade: { tint: 0xfffcf6, saturation: 1.08, strength: 0.4, exposure: 0.92, rays: 0.3, threshold: 1.35 } },
  // the souk: painted shops, awnings, strings of lamps, evening
  shops: { top: 0x3a3a82, mid: 0xc87a9a, horizon: 0xffb078, sun: 0xffa860, sunDir: [-0.15, 0.1, 0.98], lightDir: [-0.5, 0.36, -0.3], sunLight: 0xffaa78, sunPower: 2.4, hemi: [0xb8a0e0, 0x7a4a38, 1.1], clouds: 0.4, cloudColor: 0xff9a90, stars: 0.3,
    road: ['#a87860', '#7a5444', 'cobble'], walk: 0x9a7460, walls: ['#d8705a', '#3a9a9a', '#e0a040', '#8a6ab8'], trim: 0x5a3426, skyline: 0x7a4a6a, lamps: 1, grade: { tint: 0xfff0ea, saturation: 1.14, strength: 0.75, exposure: 1.0, rays: 0.7, threshold: 1.15 } },
  // the workshops district in a dusty haze
  industry: { top: 0x8a8a92, mid: 0xc8b49c, horizon: 0xdcc4a4, sun: 0xffe0b0, sunDir: [0.3, 0.35, 0.89], lightDir: [0.55, 0.5, -0.3], sunLight: 0xffd8ac, sunPower: 2.4, hemi: [0xd8d0c8, 0x6a5848, 1.0], clouds: 0.7, cloudColor: 0xd8c4ac,
    road: ['#5a544e', '#403c38', 'lanes'], walk: 0x8a8278, walls: ['#a8765a', '#8a8a86', '#a89468', '#7a8a8a'], trim: 0x4a4440, skyline: 0x9a8474, chimneys: 1, grade: { tint: 0xfff4e8, saturation: 0.98, strength: 0.45, exposure: 0.95, rays: 0.6, threshold: 1.25 } },
  // the desert highway at sunset with the pyramids
  highway: { top: 0x34549c, mid: 0xe89a80, horizon: 0xffc070, sun: 0xffb860, sunDir: [-0.1, 0.12, 0.98], lightDir: [-0.6, 0.34, -0.2], sunLight: 0xffb870, sunPower: 2.9, hemi: [0xc0b0e0, 0x8a5830, 0.9], clouds: 0.3, cloudColor: 0xffc8a0,
    road: ['#46444a', '#2c2a30', 'lanes'], walk: 0xd8a870, open: 1, walls: [], trim: 0x8a8a90, skyline: 0xb0705a, pyramids: 1, grade: { tint: 0xfff0e4, saturation: 1.1, strength: 0.6, exposure: 0.96, rays: 0.85, threshold: 1.2 } },
  // the magic night
  bonus: { top: 0x12084a, mid: 0x4a22a0, horizon: 0xc05ad8, sun: 0xd8a0ff, sunDir: [0.2, 0.3, 0.93], lightDir: [0.4, 0.7, -0.3], sunLight: 0xc8b0ff, sunPower: 1.6, hemi: [0xb890ff, 0x4a2a7a, 1.3], clouds: 0.5, cloudColor: 0x8a4ac8, stars: 1,
    road: ['#3a2a7a', '#22184e', 'cobble'], walk: 0x5a3a9a, walls: ['#6a3ab8', '#2a6ac8', '#c83a8a', '#2a9aa8'], trim: 0xffd23a, skyline: 0x3a1a6a, lamps: 1, lit: 1.8, grade: { tint: 0xf4ecff, saturation: 1.15, strength: 0.95, exposure: 1.05, rays: 0.3, threshold: 1.05 } },
  // the old sand town in the late afternoon: mud-brick walls with pointed crests, striped cloth, blowing sand
  oldtown: { top: 0x8aa0b8, mid: 0xe8c4a0, horizon: 0xeec498, sun: 0xfff0c0, sunDir: [-0.08, 0.16, 0.98], lightDir: [-0.7, 0.34, -0.25], sunLight: 0xffb060, sunPower: 2.7, hemi: [0xe8c8b0, 0x8a4a28, 0.8], clouds: 0.55, cloudColor: 0xe8a878, mud: 1,
    road: ['#d4a070', '#b07c50', 'sand'], walk: 0xc49468, walls: ['#c47a48', '#b0683c', '#d49058', '#9c5a34'], trim: 0x6a3418, skyline: 0xb06a48, grade: { tint: 0xffe8d0, saturation: 0.96, strength: 0.7, exposure: 0.9, rays: 1.0, threshold: 1.1 } },
  // the night market in the rain: purple dusk going to red, lit windows, a wet black road
  market: { top: 0x140c3a, mid: 0x4a1a5a, horizon: 0xc0485a, sun: 0xff9a70, sunDir: [0, 0.05, 1], lightDir: [0.3, 0.8, -0.4], sunLight: 0xb0a0ff, sunPower: 1.3, hemi: [0xffb890, 0x2a1a4a, 1.15], clouds: 0.5, cloudColor: 0x5a2a6a, stars: 1,
    road: ['#3a3450', '#201c34', 'asphalt'], walk: 0x3a2c48, walls: ['#4a2a5a', '#2a3a6a', '#5a2a3a', '#2a4a5a'], trim: 0xc87838, skyline: 0x2a1440, lamps: 1, lit: 1.7, grade: { tint: 0xfff0ea, saturation: 1.18, strength: 0.9, exposure: 1.05, rays: 0.25, threshold: 1.0 } },
  // the flooded temple: open to a dim green sky, black water underfoot
  temple: { top: 0x0a1a1c, mid: 0x1e3a38, horizon: 0x4a6a5c, sun: 0xd8f0e0, sunDir: [0.1, 0.4, 0.9], lightDir: [-0.3, 0.8, -0.3], sunLight: 0xb0d8c8, sunPower: 1.7, hemi: [0x9ac0b0, 0x2a2418, 1.0], clouds: 0.6, cloudColor: 0x2a4a48, open: 1,
    road: ['#16302e', '#0c1c1e', 'asphalt'], walk: 0x122a2a, walls: ['#5a6258', '#4c544c', '#666c5e', '#525a50'], trim: 0x3a6a34, skyline: 0x14302c, lamps: 1, grade: { tint: 0xf2f6e8, saturation: 1.1, strength: 0.95, exposure: 1.08, rays: 0.6, threshold: 0.95 } },
  // the corniche: white houses and the sea
  seaside: { top: 0x1e6fd8, mid: 0x74bcf0, horizon: 0xd8eef4, sun: 0xfff6dc, sunDir: [-0.35, 0.5, 0.8], lightDir: [-0.5, 0.65, -0.2], sunLight: 0xfff2dc, sunPower: 3.0, hemi: [0xd0e8ff, 0xb09060, 0.9], clouds: 0.4, cloudColor: 0xffffff,
    road: ['#c8a878', '#a88a62', 'sand'], walk: 0xe4cc9c, walls: ['#f4f0e4', '#e8e0d0', '#d8e8f0', '#f0dcc0'], trim: 0x2a7ab8, skyline: 0x8ab0c8, sea: 1, grade: { tint: 0xfffcf4, saturation: 1.12, strength: 0.4, exposure: 0.9, rays: 0.3, threshold: 1.4 } },
};

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const css = (hex) => `#${hex.toString(16).padStart(6, '0')}`;

/** A house front: stone courses, windows with shutters, a door and sometimes a shop with a striped awning. */
function facade(wall, trim, lit, variant, mud) {
  const draw = (glow) => (g, w, h) => {
    if (mud) { // plastered mud brick: speckled, small deep windows, bands of triangles
      g.fillStyle = glow ? '#000' : wall; g.fillRect(0, 0, w, h);
      if (glow) return;
      for (let i = 0; i < 900; i++) { const v = rnd(i, variant + 3); g.fillStyle = v < 0.55 ? `rgba(70,25,5,${v * 0.25})` : `rgba(255,220,170,${(v - 0.55) * 0.3})`; g.fillRect(rnd(i, 4) * w, rnd(i, 5) * h, 3 + v * 7, 2 + v * 3); }
      for (const y of [8, 128, 258]) { g.fillStyle = 'rgba(70,28,8,.6)'; for (let x = 4; x < w; x += 22) { g.beginPath(); g.moveTo(x, y + 16); g.lineTo(x + 9, y); g.lineTo(x + 18, y + 16); g.fill(); } g.fillStyle = 'rgba(255,225,180,.35)'; g.fillRect(0, y + 17, w, 4); }
      for (let row = 0; row < 2; row++) for (let col = 0; col < 3; col++) {
        const x = 34 + col * 78, y = 52 + row * 128;
        g.fillStyle = css(trim); g.fillRect(x - 4, y - 4, 40, 50);
        g.fillStyle = '#2a1408'; g.fillRect(x, y, 32, 42);
        g.fillStyle = css(trim); g.fillRect(x + 14, y, 4, 42);
      }
      g.fillStyle = css(trim); g.beginPath(); g.arc(128, h - 62, 32, Math.PI, 0); g.lineTo(160, h); g.lineTo(96, h); g.fill();
      g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(126, h - 90, 4, 90);
      return;
    }
    g.fillStyle = glow ? '#000' : wall;
    g.fillRect(0, 0, w, h);
    if (!glow) for (let y = 0; y < h; y += 14) for (let x = (y / 14) % 2 ? -18 : 0; x < w; x += 36) {
      const v = rnd(x + variant, y);
      g.fillStyle = v < 0.5 ? `rgba(0,0,0,${v * 0.2})` : `rgba(255,255,255,${(v - 0.5) * 0.18})`;
      g.fillRect(x + 1, y + 1, 34, 12);
    }
    for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) {
      const x = 22 + col * 84, y = 26 + row * 92;
      const on = rnd(row + variant * 7, col) < (lit ? 0.6 : 0.12);
      if (glow) { g.fillStyle = on ? '#ffcf80' : '#000'; g.fillRect(x, y, 44, 56); continue; }
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x - 5, y - 7, 54, 70);
      g.fillStyle = css(trim); g.fillRect(x - 3, y - 4, 50, 64);
      g.fillStyle = on ? '#ffd890' : '#28384a'; g.fillRect(x, y, 44, 56);
      g.fillStyle = css(trim); g.fillRect(x + 20, y, 4, 56); g.fillRect(x, y + 26, 44, 4);
      if ((row + col + variant) % 3 === 0) { g.fillStyle = variant % 2 ? '#2a7a6a' : '#3a5a9a'; g.fillRect(x - 16, y, 13, 56); g.fillRect(x + 47, y, 13, 56); }
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x - 6, y + 58, 56, 6);
    }
    if (glow) return;
    const y = h - 90;
    if (variant % 2) { // a shop
      g.fillStyle = '#22262e'; g.fillRect(24, y + 26, 208, 64);
      for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#f4ece0' : ['#d8342a', '#1a8a7a', '#e8a018', '#2a5ab8'][variant % 4]; g.fillRect(14 + i * 25.4, y, 25.4, 30); }
      for (let i = 0; i < 14; i++) { g.fillStyle = ['#e8742a', '#d8d03a', '#5aa83a', '#c83a5a'][i % 4]; g.beginPath(); g.arc(40 + i * 14, y + 78 - (i % 2) * 10, 8, 0, 7); g.fill(); }
    } else { // an arched door
      g.fillStyle = css(trim); g.beginPath(); g.arc(128, y + 30, 36, Math.PI, 0); g.lineTo(164, h); g.lineTo(92, h); g.fill();
      g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(126, y + 4, 4, 86);
    }
  };
  return { map: canvasTex(256, 384, draw(false)), glow: lit ? canvasTex(256, 384, draw(true)) : null };
}

function roadTexture([light, dark, kind]) {
  return canvasTex(256, 512, (g, w, h) => {
    const a = new THREE.Color(light), b = new THREE.Color(dark), c = new THREE.Color();
    const img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w, v = y / h;
      let t = fbm(u, v, 5, 4) + (rnd(x, y) - 0.5) * 0.25;
      if (kind === 'sand') t += Math.sin((v * 26 + fbm(u, v, 3, 2) * 2.4) * Math.PI * 2) * 0.13; // ripples
      c.copy(b).lerp(a, Math.max(0, Math.min(1, t * 1.6 - 0.3))).convertLinearToSRGB();
      const k = (y * w + x) * 4;
      img.data[k] = c.r * 255; img.data[k + 1] = c.g * 255; img.data[k + 2] = c.b * 255; img.data[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    if (kind === 'cobble') { g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 2; for (let y = 0; y < h; y += 24) for (let x = (y / 24) % 2 ? -14 : 0; x < w; x += 30) g.strokeRect(x, y, 28, 22); }
    // the three lanes
    g.fillStyle = kind === 'lanes' ? 'rgba(240,236,220,.9)' : 'rgba(255,244,220,.3)';
    for (const u of [0.365, 0.635]) for (let y = 0; y < h; y += 64) g.fillRect(u * w - 2, y, 4, 30);
  });
}

export function buildStreet(renderer, scene, id, { lite }) {
  const look = STREETS[id];
  const root = new THREE.Group();
  scene.add(root);
  scene.fog = new THREE.Fog(look.horizon, 45, 175);
  scene.background = new THREE.Color(look.horizon);
  const sky = makeSkyDome(look);
  root.add(sky);
  const env = envFromSky(renderer, look, new THREE.Color(look.walk).getHex());
  scene.environment = env.texture;
  scene.environmentIntensity = 0.5;
  root.add(new THREE.HemisphereLight(look.hemi[0], look.hemi[1], look.hemi[2]));
  const sun = new THREE.DirectionalLight(look.sunLight, look.sunPower);
  sun.castShadow = true;
  sun.shadow.mapSize.set(lite ? 1024 : 2048, lite ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 30, bottom: -18, near: 1, far: 140 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  root.add(sun, sun.target);
  const dir = new THREE.Vector3(...look.lightDir).normalize();

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const M = new Map();
  const mat = (color, rough = 0.8, extra) => { const k = `${color}|${rough}|${JSON.stringify(extra || 0)}`; if (!M.has(k)) M.set(k, std({ color, roughness: rough, ...extra })); return M.get(k); };
  const box = new THREE.BoxGeometry(1, 1, 1);
  const chunk = new THREE.Group();
  const put = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.y = ry; chunk.add(o); return o; };

  if (!look.open) {
    const faces = [0, 1, 2, 3].map((v) => {
      const f = facade(look.walls[v], look.trim, look.lit || (look.lamps ? 1 : 0), v, look.mud);
      return std({ map: f.map, roughness: 0.85, ...(f.glow ? { emissiveMap: f.glow, emissive: 0xffffff, emissiveIntensity: look.lit ?? 1.1 } : {}) });
    });
    const front = new THREE.PlaneGeometry(1, 1);
    const crest = { tip: new THREE.ConeGeometry(0.5, 1, 4), beam: new THREE.CylinderGeometry(0.5, 0.5, 1, 8), dish: new THREE.SphereGeometry(0.5, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), fruit: new THREE.SphereGeometry(0.5, 8, 6) };
    for (const d of [-1, 1]) {
      if (look.sea && d === 1) continue; // that side is the sea
      let z = 0, i = 0;
      while (z < SPAN - 1) {
        const w = Math.min(SPAN - z, 8 + Math.round(rnd(i, d + 2) * 5));
        const v = (i + (d > 0 ? 2 : 0)) % 4;
        const hgt = 7 + rnd(i, d + 3) * 6;
        const back = rnd(i, d + 4) * 1.2;
        const x = d * (10.4 + back);
        const body = mat(look.walls[v], 0.9);
        put(box, body, x + d * 3, hgt / 2, z + w / 2, 6, hgt, w - 0.12);
        const face = put(front, faces[v], x - d * 0.02, hgt / 2, z + w / 2, w - 0.12, hgt, 1, -d * Math.PI / 2);
        face.receiveShadow = true;
        put(box, mat(look.trim, 0.8), x + d * 0.1, hgt + 0.15, z + w / 2, 0.5, 0.3, w);
        for (let k = 0.6; k < w - 0.4; k += 1.3) look.mud ? put(crest.tip, body, x + d * 0.15, hgt + 0.75, z + k, 0.8, 1, 1.1, Math.PI / 4) : put(box, body, x + d * 0.15, hgt + 0.6, z + k, 0.45, 0.7, 0.6); // the roof edge
        if (i % 3 === 1) { // a balcony with washing
          put(box, mat(look.trim, 0.8), x - d * 0.55, hgt * 0.55, z + w / 2, 1.1, 0.16, w * 0.55);
          for (let k = 0; k < 4; k++) put(box, mat([0xe85a4a, 0x4a8ae8, 0xf4f0e0, 0x5ab870][k], 0.9), x - d * 1.05, hgt * 0.55 - 0.45, z + w * 0.3 + k * w * 0.13, 0.04, 0.8, w * 0.1);
        }
        if (i % 2 === 0) put(box, mat(0x9aa0a8, 0.4, { metalness: 0.6 }), x + d * 1.5, hgt + 1.0, z + w * 0.7, 1.2, 1.6, 1.2); // a water tank
        // things that stand out of the wall, so it is a house and not a picture of one
        const zc = z + w / 2, wide = w - 0.12, wall = x - d * 0.1;
        const stone = mat(look.mud ? 0xe0b080 : 0xe8e0d0, 0.85), wood = mat(look.trim, 0.8);
        const cols = [-0.33, 0, 0.33], rows = look.mud ? [73, 201] : (v % 2 ? [54, 146] : [54, 146, 238]);
        for (const px of rows) for (const c of cols) {
          const wy = hgt * (1 - px / 384), wz = zc + c * wide, hh = hgt * (look.mud ? 46 : 62) / 768, hw = wide * (look.mud ? 0.085 : 0.105);
          put(box, stone, wall, wy - hh - 0.06, wz, 0.32, 0.1, hw * 2 + 0.18); // sill
          put(box, wood, wall, wy + hh + 0.07, wz, 0.24, 0.13, hw * 2 + 0.14); // lintel
          for (const e of [-1, 1]) put(box, wood, wall, wy, wz + e * (hw + 0.04), 0.16, hh * 2, 0.08);
          if (rnd(i * 7 + px, c * 9 + d) < 0.16) { put(box, mat(0xd8dce0, 0.5), x - d * 0.3, wy - hh - 0.4, wz, 0.45, 0.45, 0.8); put(box, mat(0x3a3e46, 0.6), x - d * 0.54, wy - hh - 0.4, wz, 0.02, 0.3, 0.55); }
        }
        if (v % 2 && !look.mud) { // a striped awning over the shop, with goods under it
          const ay = hgt * 0.215, cloth = [0xd8342a, 0x1a8a7a, 0xe8a018, 0x2a5ab8][v % 4];
          for (let k = 0; k < 9; k++) {
            const az = zc + (k - 4) * wide * 0.098;
            put(box, mat(k % 2 ? 0xf4ece0 : cloth, 0.9), x - d * 0.75, ay, az, 1.6, 0.07, wide * 0.098).rotation.z = d * 0.36;
            put(box, mat(k % 2 ? 0xf4ece0 : cloth, 0.9), x - d * 1.5, ay - 0.42, az, 0.05, 0.26, wide * 0.09);
          }
          for (let k = 0; k < 3; k++) {
            const sz = zc + (k - 1) * wide * 0.26;
            put(box, mat(0x8a5a30, 0.9), x - d * 0.75, 0.35, sz, 0.8, 0.5, wide * 0.2);
            for (let n = 0; n < 6; n++) put(crest.fruit, mat([0xf08020, 0xd8d030, 0x58a838, 0xc83050][(k + i) % 4], 0.6), x - d * 0.75 + d * ((n % 2) - 0.5) * 0.34, 0.72, sz + ((n >> 1) - 1) * wide * 0.055, 0.26, 0.26, 0.26);
          }
        }
        if (look.mud) {
          for (let k = 0.7; k < w - 0.5; k += 1.15) put(crest.beam, mat(0x5a3418, 0.95), x - d * 0.25, hgt - 0.75, z + k, 0.2, 0.75, 0.2).rotation.z = Math.PI / 2; // roof timbers
          if (i % 3 === 0) { // a wooden lattice bay window
            const by = hgt * 0.66;
            put(box, wood, x - d * 0.4, by, zc, 0.6, 1.7, 1.9);
            for (let k = -3; k <= 3; k++) put(box, mat(0x9a5a2c, 0.8), x - d * 0.72, by, zc + k * 0.27, 0.04, 1.55, 0.06);
            for (let k = -2; k <= 2; k++) put(box, mat(0x9a5a2c, 0.8), x - d * 0.73, by + k * 0.33, zc, 0.04, 0.06, 1.75);
            put(box, mat(0x5a2c12, 0.8), x - d * 0.45, by + 0.95, zc, 0.85, 0.18, 2.1);
          }
        }
        if (i % 3 === 2) { // a satellite dish on the roof
          put(box, mat(0x6a6e78, 0.5), x + d * 0.6, hgt + 0.55, z + w * 0.35, 0.08, 1.1, 0.08);
          put(crest.dish, mat(0xe4e6ea, 0.4, { side: THREE.DoubleSide }), x + d * 0.5, hgt + 1.15, z + w * 0.35, 1.2, 0.5, 1.2).rotation.z = d * 1.1;
        }
        put(crest.beam, mat(0x6a6e78, 0.5), x - d * 0.16, hgt / 2, z + 0.2, 0.14, hgt, 0.14); // drain pipe
        put(box, stone, x - d * 0.3, 0.1, zc, 0.7, 0.2, wide * 0.4); // the doorstep
        z += w; i++;
      }
    }
    if (look.sea) {
      put(box, mat(0x0e8aa8, 0.08, { metalness: 0.8 }), 70, -0.9, SPAN / 2, 120, 0.2, SPAN);
      for (let z = 0; z < SPAN; z += 3) put(box, mat(0xf0ece0, 0.6), 9.9, 0.55, z + 1.5, 0.25, 0.14, 3), put(box, mat(0xf0ece0, 0.6), 9.9, 0.25, z + 0.2, 0.2, 0.6, 0.2);
    }
  } else {
    for (const d of [-1, 1]) for (let z = 0; z < SPAN; z += 4) {
      put(box, mat(0xd8dce4, 0.3, { metalness: 0.8 }), d * 7.4, 0.7, z + 2, 0.08, 0.2, 4);
      put(box, mat(0x8a8a90, 0.5, { metalness: 0.6 }), d * 7.4, 0.35, z, 0.12, 0.7, 0.12);
      if (z % 24 === 0) { put(box, mat(0x2a6a4a, 0.6), d * 10, 3.2, z + 8, 3.4, 1.6, 0.15); put(box, mat(0x6a6a72, 0.4, { metalness: 0.7 }), d * 10, 1.4, z + 8, 0.2, 2.8, 0.2); }
    }
  }
  // palms, lamps, crates and cats' corners along the walk
  const palm = palmGeometry(lite);
  const crown = merge(palm.fronds);
  const trunkM = mat(0x7a5236, 0.95), leafM = mat(0x3a7a30, 0.6, { side: THREE.DoubleSide, emissive: 0x0a1c06 });
  for (let z = 6; z < SPAN; z += look.open ? 12 : 24) for (const d of [-1, 1]) {
    const s = 0.8 + rnd(z, d) * 0.35, x = d * (look.open ? 11 + rnd(d, z) * 5 : 8.6);
    const zz = z + (d > 0 ? 11 : 0);
    put(palm.trunk, trunkM, x, 0, zz % SPAN, s, s, s, rnd(z, d + 1) * 6);
    put(crown, leafM, x, 0, zz % SPAN, s, s, s, rnd(z, d + 1) * 6);
  }
  const pole = mat(0x23252e, 0.4, { metalness: 0.7 });
  const bulb = mat(0xffe0a0, 0.3, { emissive: 0xffb850, emissiveIntensity: look.lamps ? 5 : 0.6 });
  const ball = new THREE.SphereGeometry(0.5, 10, 8);
  for (let z = 12; z < SPAN; z += 24) {
    for (const d of [-1, 1]) { put(box, pole, d * 5.6, 2.4, z, 0.14, 4.8, 0.14); put(box, pole, d * 5.2, 4.75, z, 0.9, 0.08, 0.08); put(ball, bulb, d * 4.8, 4.55, z, 0.42, 0.5, 0.42); }
    if (!look.open && z % 48 === 12) for (let k = 0; k <= 20; k++) { // bunting across the street
      const u = k / 20, y = 8.6 - Math.sin(u * Math.PI) * 0.9;
      put(box, mat([0xe8342a, 0xf4f0e0, 0x1a9a6a, 0xffc82a][k % 4], 0.8), -8.6 + u * 17.2, y - 0.22, z + 12, 0.42, 0.42, 0.04).rotation.z = Math.PI / 4;
    }
    if (look.mud && z % 48 === 36) { // wide striped cloths hung high over the sand
      for (const d of [-1, 1]) {
        put(box, pole, d * 2.9, 6.5, z, 5.6, 0.07, 0.07);
        for (let k = 0; k < 6; k++) put(box, mat(k % 2 ? 0xf0e4d0 : 0xa81c24, 0.9), d * 3.2, 6.35 - k * 0.22, z, 3.6, 0.2, 0.05);
      }
    }
  }
  if (!look.open) for (let z = 4; z < SPAN; z += 16) { // wires strung across the street
    const y = 7.4 + rnd(z, 33) * 2.2, tilt = (rnd(z, 34) - 0.5) * 0.12;
    put(box, mat(0x1a1a1e, 0.7), 0, y, z, 20.6, 0.025, 0.025).rotation.z = tilt;
    put(box, mat(0x1a1a1e, 0.7), 0, y - 0.5, z + 2.5, 20.6, 0.02, 0.02, 0.18).rotation.z = -tilt;
  }
  for (let k = 0; k < 22; k++) {
    const d = k % 2 ? 1 : -1, x = d * (6 + rnd(k, 3) * 1.8), z = rnd(k, 5) * SPAN, s = 0.5 + rnd(k, 7) * 0.4;
    if (k % 3 === 0) put(ball, mat(0xb0603a, 0.9), x, s * 0.55, z, s, s * 1.2, s); // a clay pot
    else put(box, mat(0x9a6a38, 0.9), x, s / 2, z, s, s, s, rnd(k, 9));
  }
  chunk.traverse((o) => { if (o.isMesh) { o.receiveShadow = true; o.castShadow = o.geometry !== undefined && o.position.y > 0.3; } });
  bakeStatic(chunk, { chunk: SPAN * 2 });
  const chunks = [chunk, chunk.clone(), chunk.clone()];
  root.add(...chunks);

  // the ground
  const tex = roadTexture(look.road);
  tex.repeat.set(1, 420 / 19);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(9.8, 420).rotateX(-Math.PI / 2), std({ map: tex, roughness: look.lamps ? 0.45 : 0.85, metalness: look.lamps ? 0.25 : 0 }));
  road.receiveShadow = true;
  root.add(road);
  const walks = new THREE.Group();
  for (const d of [-1, 1]) {
    const w = new THREE.Mesh(box, mat(look.walk, 0.95));
    w.position.set(d * 7.6, -0.13, 0); w.scale.set(5.4, 0.3, 420); w.receiveShadow = true;
    const kerb = new THREE.Mesh(box, mat(0xe8e0d0, 0.8));
    kerb.position.set(d * 5.0, 0.02, 0); kerb.scale.set(0.3, 0.16, 420); kerb.receiveShadow = true;
    const beyond = new THREE.Mesh(box, mat(look.sea && d === 1 ? 0x0e8aa8 : look.walk, look.sea && d === 1 ? 0.1 : 1, look.sea && d === 1 ? { metalness: 0.7 } : undefined));
    beyond.position.set(d * 110, -0.6, 0); beyond.scale.set(200, 0.2, 420);
    walks.add(w, kerb, beyond);
  }
  root.add(walks);

  // sand on the wind
  let sand = null;
  if (look.mud) {
    const n = lite ? 260 : 700, p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) p.set([(rnd(i, 91) - 0.5) * 22, rnd(i, 92) ** 2 * 6, rnd(i, 93) * 46], i * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    sand = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffd8a0, size: 0.09, transparent: true, opacity: 0.75, depthWrite: false }));
    sand.frustumCulled = false; root.add(sand);
  }

  // the far skyline: domes, minarets and towers of no particular city, pyramids by the highway
  const far = new THREE.Group();
  const fm = new THREE.MeshBasicMaterial({ color: new THREE.Color(look.skyline).lerp(new THREE.Color(look.horizon), 0.35), fog: false });
  const add = (geo, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) => { const o = new THREE.Mesh(geo, fm); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.y = ry; far.add(o); };
  const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 10), cone = new THREE.ConeGeometry(0.5, 1, 4), dome = new THREE.SphereGeometry(0.5, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  for (let i = 0; i < 26; i++) {
    const x = -190 + i * 15 + rnd(i, 71) * 8, h = 10 + rnd(i, 72) * 26, z = 250 + rnd(i, 73) * 50;
    if (look.pyramids) { if (i % 7 === 3) add(cone, x, h * 1.1, z, h * 4.4, h * 2.2, h * 4.4, Math.PI / 4); continue; }
    if (look.chimneys && i % 3 === 0) { add(cyl, x, h * 0.9, z, 4, h * 1.8, 4); continue; }
    add(box, x, h / 2, z, 11 + rnd(i, 74) * 6, h, 8);
    if (i % 5 === 1) { add(cyl, x, h + 11, z, 3, 26, 3); add(cyl, x, h + 17, z, 5, 1.2, 5); add(cone, x, h + 27, z, 3.4, 7, 3.4); }
    else if (i % 5 === 3) add(dome, x, h, z, 11, 13, 9);
  }
  far.traverse((o) => { o.frustumCulled = false; });
  bakeStatic(far);
  root.add(far);

  return {
    look,
    sky,
    /** zr: where the runner is. */
    update(camera, zr) {
      sky.follow(camera);
      far.position.z = zr;
      const base = Math.floor((zr - 20) / SPAN) * SPAN;
      chunks.forEach((c, i) => { c.position.z = base + i * SPAN; });
      road.position.z = zr + 150;
      tex.offset.y = ((zr + 150) / 19) % 1;
      walks.position.z = zr + 150;
      if (sand) { const t = performance.now() / 1000; sand.position.set(((t * 3) % 6) - 3, 0, zr - 4 - ((t * 5) % 8)); }
      sun.target.position.set(0, 0, zr + 10);
      sun.position.set(dir.x * 60, dir.y * 60, zr + 10 + dir.z * 60);
    },
    dispose() {
      scene.remove(root);
      root.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      env.dispose();
    },
  };
}
