// The six rivers, built in code: banks, papyrus that glows against the sun, palms, granite, a sand canyon, lanterns,
// the pyramids for the cup, floating rocks and logs, stars and the finish arch. Each level its own hour.
import * as THREE from 'three';
import { makeSkyDome, envFromSky, makeSun } from '../../cozy_kit/cine.js';
import { fbm, rockGeometry, mesaGeometry, strata } from '../../cozy_kit/surfaces.js';
import { rnd, scatter, cullCells, palmGeometry, merge } from '../../cozy_kit/scatter.js';
import { makeWater } from './water.js';
import { HALF, centre } from './sim.js';

export const LOOKS = [
  // the canyon: red layered cliffs, clear green water over sand, shrubs and a bright sky (the reference film)
  { top: 0x2f74c8, mid: 0x86bcec, horizon: 0x9cc8f4, sun: 0xfff0d8, sunDir: [-0.3, 0.5, 0.8], lightDir: [-0.5, 0.65, 0.4], sunLight: 0xfff0dc, sunPower: 2.9, hemi: [0xcce0fc, 0x8a5a38, 0.95], clouds: 0.6, cloudColor: 0xffffff,
    water: 0x067866, clear: 1, shrubs: 1, bank: [0xd89a60, 0xf0dca8], walls: [0xc8784a, 0x7a3c26], palms: 0.1, fog: [80, 340], grade: { tint: 0xfffaf2, saturation: 1.18, strength: 0.35, exposure: 0.92, rays: 0.3, threshold: 1.35 } },
  // the Nile and its palms, clear morning
  { top: 0x2a78d0, mid: 0x8cc8f0, horizon: 0xdceef4, sun: 0xfff4d8, sunDir: [0.3, 0.45, 0.84], lightDir: [0.5, 0.65, 0.3], sunLight: 0xfff0d8, sunPower: 3.0, hemi: [0xd0e8ff, 0x6a7a40, 1.0], clouds: 0.45, cloudColor: 0xffffff,
    water: 0x1a5a7a, bank: [0x4a8a3a, 0xc8b078], reeds: 0.3, palms: 1, huts: 1, fog: [70, 320], grade: { tint: 0xfffaf0, saturation: 1.12, strength: 0.4, exposure: 0.92, rays: 0.3, threshold: 1.35 } },
  // Aswan: granite, deep blue water, white sails
  { top: 0x2464b8, mid: 0x86b4dc, horizon: 0xf4d8b0, sun: 0xffe0b0, sunDir: [-0.35, 0.28, 0.9], lightDir: [-0.6, 0.55, 0.5], sunLight: 0xffdcb0, sunPower: 3.0, hemi: [0xc8dcff, 0x8a6a40, 0.9], clouds: 0.25, cloudColor: 0xfff0e0,
    water: 0x123e66, bank: [0xd8a860, 0xb07c48], granite: 1, palms: 0.35, sails: 1, fog: [70, 330], grade: { tint: 0xfff4e8, saturation: 1.12, strength: 0.45, exposure: 0.92, rays: 0.6, threshold: 1.3 } },
  // papyrus marsh, golden afternoon
  { reed: 0xd8bc70, glow: 0x4a3408, top: 0x7a98b0, mid: 0xc4bca4, horizon: 0xecd8a8, sun: 0xffd890, sunDir: [-0.2, 0.2, 0.96], lightDir: [-0.5, 0.5, 0.7], sunLight: 0xffd49a, sunPower: 2.8, hemi: [0xd8dcf0, 0x5a5a30, 0.95], clouds: 0.4, cloudColor: 0xffecc8,
    water: 0x5a6660, bank: [0x8a7c3c, 0x9a8450], reeds: 1, palms: 0.3, fog: [50, 280], grade: { tint: 0xfff2dc, saturation: 1.1, strength: 0.55, exposure: 0.98, rays: 0.9, threshold: 1.2 } },
  // a lantern night
  { top: 0x060c2a, mid: 0x1a2a5a, horizon: 0x4a4a7a, sun: 0xd8e4ff, sunDir: [-0.2, 0.4, 0.9], lightDir: [-0.4, 0.75, 0.4], sunLight: 0x90a8e8, sunPower: 1.3, hemi: [0x6a80c8, 0x2a2438, 1.2], clouds: 0.3, cloudColor: 0x3a4a7a, stars: 1,
    water: 0x0a1a3a, bank: [0x243a2a, 0x3a3428], reeds: 0.35, palms: 0.7, huts: 1, lanterns: 1, fog: [40, 240], grade: { tint: 0xeef0ff, saturation: 1.1, strength: 0.95, exposure: 1.1, rays: 0, threshold: 0.95 } },
  // the cup, sunset by the pyramids
  { top: 0x2c3a80, mid: 0xd07888, horizon: 0xffb060, sun: 0xffa050, sunDir: [-0.12, 0.1, 0.98], lightDir: [-0.5, 0.34, 0.8], sunLight: 0xffaa70, sunPower: 2.7, hemi: [0xb8a8e8, 0x6a5040, 1.0], clouds: 0.5, cloudColor: 0xff9a88, stars: 0.3,
    water: 0x1a3a5a, bank: [0x5a7a34, 0xc08a50], reeds: 0.25, palms: 0.8, pyramids: 1, sails: 1, fog: [60, 340], grade: { tint: 0xfff0ea, saturation: 1.12, strength: 0.65, exposure: 0.95, rays: 0.95, threshold: 1.2 } },
  // a misty dawn in the reeds
  { reed: 0xc8c4a0, glow: 0x2a2818, top: 0x8a9ab8, mid: 0xc8c8d0, horizon: 0xe8e0dc, sun: 0xfff0d8, sunDir: [0.15, 0.14, 0.97], lightDir: [0.4, 0.45, 0.7], sunLight: 0xffe8d8, sunPower: 1.7, hemi: [0xe0e4f0, 0x6a6a58, 1.2], clouds: 0.7, cloudColor: 0xf4ecec,
    water: 0x7a8488, bank: [0x7a8458, 0x9a9070], reeds: 1, palms: 0.25, fog: [16, 140], grade: { tint: 0xf6f4ff, saturation: 0.95, strength: 0.7, exposure: 0.92, rays: 0.6, threshold: 1.35 } },
  // the green delta, fields and villages
  { reed: 0x88b848, glow: 0x14280a, top: 0x1a70d0, mid: 0x78bcf0, horizon: 0xd0ecfc, sun: 0xfffce8, sunDir: [-0.35, 0.55, 0.75], lightDir: [-0.5, 0.7, 0.3], sunLight: 0xfff6e4, sunPower: 3.0, hemi: [0xc8e4ff, 0x4a7a28, 1.0], clouds: 0.6, cloudColor: 0xffffff,
    water: 0x2a6a68, bank: [0x3a9a34, 0x7aa848], reeds: 0.5, palms: 0.8, huts: 1, fog: [90, 380], grade: { tint: 0xfcfff6, saturation: 1.18, strength: 0.35, exposure: 0.9, rays: 0.25, threshold: 1.4 } },
  // noon on the wide Nile, white sails
  { top: 0x0e5cc8, mid: 0x4aa4ee, horizon: 0xbce4f8, sun: 0xffffff, sunDir: [0.2, 0.75, 0.62], lightDir: [0.35, 0.85, 0.2], sunLight: 0xffffff, sunPower: 3.1, hemi: [0xc0e0ff, 0x9a8a60, 1.0], clouds: 0.35, cloudColor: 0xffffff,
    water: 0x0c5a9a, bank: [0x5a9a3a, 0xe0c488], reeds: 0.15, palms: 1, sails: 1, granite: 1, fog: [100, 420], grade: { tint: 0xf8fcff, saturation: 1.2, strength: 0.3, exposure: 0.86, rays: 0.2, threshold: 1.45 } },
  // before the storm
  { reed: 0x8a9468, glow: 0x14180a, top: 0x3a4454, mid: 0x68747e, horizon: 0x9aa4a4, sun: 0xd8e0e8, sunDir: [-0.3, 0.3, 0.9], lightDir: [-0.45, 0.6, 0.5], sunLight: 0xc8d4e0, sunPower: 1.3, hemi: [0xb8c4d0, 0x3a4438, 1.2], clouds: 0.95, cloudColor: 0x8a94a0,
    water: 0x2a3a40, bank: [0x3a5030, 0x6a6448], reeds: 0.8, palms: 0.6, fog: [30, 220], grade: { tint: 0xeef4f8, saturation: 0.9, strength: 0.4, exposure: 1.0, rays: 0, threshold: 1.3 } },
  // a red evening in the granite
  { top: 0x3a2a6a, mid: 0xc85060, horizon: 0xff8a48, sun: 0xff7a40, sunDir: [0.18, 0.08, 0.98], lightDir: [0.5, 0.3, 0.8], sunLight: 0xff8a58, sunPower: 2.8, hemi: [0xc090c0, 0x6a3a30, 1.0], clouds: 0.55, cloudColor: 0xff7058,
    water: 0x401a3a, bank: [0xa85a40, 0x8a4434], granite: 1, palms: 0.5, sails: 1, fog: [60, 320], grade: { tint: 0xfff0ea, saturation: 1.18, strength: 0.75, exposure: 0.92, rays: 1.0, threshold: 1.15 } },
  // the moulid: a festival night on the water
  { reed: 0x6a78a0, top: 0x12062a, mid: 0x38145a, horizon: 0x8a2a6a, sun: 0xffc0e8, sunDir: [0.25, 0.35, 0.9], lightDir: [0.4, 0.7, 0.4], sunLight: 0xd090ff, sunPower: 1.5, hemi: [0x9a68d8, 0x281438, 1.2], clouds: 0.3, cloudColor: 0x9a3a8a, stars: 1,
    water: 0x1a0a34, bank: [0x2a2040, 0x3a2440], reeds: 0.3, palms: 0.9, huts: 1, lanterns: 1, sails: 1, pyramids: 1, fog: [50, 300], grade: { tint: 0xfff0ff, saturation: 1.18, strength: 1.0, exposure: 1.05, rays: 0, threshold: 0.95 } },
  // emerald lagoon: green-blue water over pale sand, green hills of rock
  { top: 0x1c6ad0, mid: 0x78c0f4, horizon: 0xcfeafc, sun: 0xfffaea, sunDir: [-0.25, 0.65, 0.72], lightDir: [-0.45, 0.75, 0.3], sunLight: 0xfff6e8, sunPower: 3.0, hemi: [0xc8e8ff, 0x7a6a40, 1.0], clouds: 0.55, cloudColor: 0xffffff,
    water: 0x078a72, clear: 1, shrubs: 1, bank: [0xc89458, 0xf6e6b4], walls: [0xc89060, 0x8a5030], palms: 0.35, arches: 1, buoys: 1, fog: [90, 380], grade: { tint: 0xfbfff8, saturation: 1.2, strength: 0.35, exposure: 0.9, rays: 0.25, threshold: 1.4 } },
  // rock arches: deeper red, long shadows
  { top: 0x2a60b0, mid: 0x86b0e4, horizon: 0xf0d0a8, sun: 0xffe0b0, sunDir: [-0.4, 0.32, 0.86], lightDir: [-0.6, 0.55, 0.45], sunLight: 0xffd8a8, sunPower: 3.0, hemi: [0xc0d4f8, 0x8a4a30, 0.95], clouds: 0.5, cloudColor: 0xfff0e4,
    water: 0x065a58, clear: 1, shrubs: 1, bank: [0xc87a50, 0xe8c890], walls: [0xc86840, 0x6a2c1c], palms: 0.1, arches: 2, buoys: 1, fog: [70, 320], grade: { tint: 0xfff4ea, saturation: 1.18, strength: 0.45, exposure: 0.92, rays: 0.7, threshold: 1.28 } },
  // golden gorge at the end of the day
  { top: 0x3a4a9a, mid: 0xe09870, horizon: 0xffc878, sun: 0xffb050, sunDir: [-0.15, 0.16, 0.97], lightDir: [-0.5, 0.4, 0.75], sunLight: 0xffb870, sunPower: 2.9, hemi: [0xc0b0e8, 0x7a5030, 1.0], clouds: 0.55, cloudColor: 0xffb090,
    water: 0x105850, clear: 1, shrubs: 1, bank: [0xd08a48, 0xf0c880], walls: [0xe09050, 0x8a3a20], palms: 0.25, arches: 1, buoys: 1, fog: [60, 330], grade: { tint: 0xfff0e2, saturation: 1.15, strength: 0.65, exposure: 0.93, rays: 0.95, threshold: 1.2 } },
  // coral narrows: bright noon, turquoise
  { top: 0x0a58c8, mid: 0x48aef4, horizon: 0xc0ecfc, sun: 0xffffff, sunDir: [0.2, 0.75, 0.62], lightDir: [0.35, 0.85, 0.2], sunLight: 0xffffff, sunPower: 3.1, hemi: [0xc0e4ff, 0x9a6a48, 1.0], clouds: 0.4, cloudColor: 0xffffff,
    water: 0x057a9a, clear: 1, shrubs: 1, coral: 1, bank: [0xe0a070, 0xfaeccc], walls: [0xe8a070, 0x9a4a40], palms: 0.3, arches: 2, buoys: 1, fog: [100, 420], grade: { tint: 0xf8fdff, saturation: 1.22, strength: 0.3, exposure: 0.86, rays: 0.2, threshold: 1.45 } },
];

/** Sunlight rippling on a sandy bed: a soft net of bright lines. */
function sandTexture(sand) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = `#${sand.toString(16).padStart(6, '0')}`; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(255,255,240,.55)'; g.lineWidth = 3;
  for (let i = 0; i < 90; i++) {
    const x = rnd(i, 71) * 256, y = rnd(i, 72) * 256, r = 14 + rnd(i, 73) * 20;
    for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) {
      g.beginPath();
      for (let k = 0; k <= 7; k++) { const a = (k / 7) * 6.283, q = r * (0.7 + rnd(i, k % 7) * 0.6); g[k ? 'lineTo' : 'moveTo'](x + dx + Math.cos(a) * q, y + dy + Math.sin(a) * q); }
      g.stroke();
    }
  }
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(70,60,40,.35)'; g.beginPath(); g.ellipse(rnd(i, 81) * 256, rnd(i, 82) * 256, 4 + rnd(i, 83) * 12, 3 + rnd(i, 84) * 8, i, 0, 6.3); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** A papyrus clump: thin stems with feathery heads, one geometry. */
function papyrus(lite) {
  const parts = [];
  for (let i = 0; i < (lite ? 5 : 8); i++) {
    const h = 2.4 + rnd(i, 1) * 2.2, x = (rnd(i, 2) - 0.5) * 1.3, z = (rnd(i, 3) - 0.5) * 1.3, lean = (rnd(i, 4) - 0.5) * 0.35;
    const stem = new THREE.CylinderGeometry(0.018, 0.045, h, 4, 1, true).translate(0, h / 2, 0).rotateZ(lean).translate(x, 0, z);
    parts.push(stem);
    const tx = x - Math.sin(lean) * h, ty = Math.cos(lean) * h;
    for (let f = 0; f < (lite ? 5 : 8); f++) {
      const blade = new THREE.ConeGeometry(0.035, 0.6, 3, 1, true).translate(0, 0.3, 0).rotateZ(0.5 + rnd(i, f) * 0.7).rotateY((f / (lite ? 5 : 8)) * 6.28).translate(tx, ty, z);
      parts.push(blade);
    }
  }
  return merge(parts);
}

export function buildWorld(renderer, scene, river, { lite }) {
  const level = river.level;
  const look = LOOKS[river.index];
  scene.fog = new THREE.Fog(look.horizon, look.fog[0], look.fog[1]);
  scene.background = new THREE.Color(look.horizon);
  const sky = makeSkyDome(look);
  scene.add(sky);
  const env = envFromSky(renderer, look, look.water);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.7;
  scene.add(new THREE.HemisphereLight(look.hemi[0], look.hemi[1], look.hemi[2]));
  const sun = makeSun(scene, look, { lite, span: 20 });
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const cells = [];
  const end = level.len + 200;
  const water = makeWater(look.water, { lite, clear: look.clear });
  scene.add(water.mesh);
  const at = (off, z, y = 0) => new THREE.Vector3(centre(level, z) + off, y, z);

  // the two banks, rising from under the water
  const EDGE = HALF + 2.2;
  const low = new THREE.Color(look.bank[1]), high = new THREE.Color(look.bank[0]), c = new THREE.Color();
  const bankMat = std({ vertexColors: true, roughness: 0.95 });
  for (const s of [-1, 1]) {
    const offs = [EDGE - 0.8, EDGE + 0.6, EDGE + 3, EDGE + 8, EDGE + 18, EDGE + 40, EDGE + 75];
    const pos = [], col = [], idx = [];
    let rows = 0;
    for (let z = -40; z <= end; z += lite ? 4 : 2.5, rows++) offs.forEach((off, i) => {
      const y = i === 0 ? -0.4 : Math.min(5, (off - EDGE) * 0.14) * (0.3 + fbm((s * off) / 40 + 5, z / 80, 3, 3)) + 0.15;
      pos.push(centre(level, z) + s * off, y, z);
      c.copy(low).lerp(high, Math.min(1, Math.max(0, (i - 1) / 2 + (fbm(off / 9, z / 17, 5, 3) - 0.5) * 1.6)));
      col.push(c.r, c.g, c.b);
    });
    const n = offs.length;
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < n - 1; i++) {
      const a = j * n + i, b = a + 1, d = a + n, e = d + 1;
      if (s > 0) idx.push(a, d, b, b, d, e); else idx.push(a, b, d, b, e, d);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, bankMat); m.receiveShadow = true; m.userData.keep = true; scene.add(m);
  }

  if (look.reeds) { // thick walls of papyrus at the water's edge; they glow a little, as if the sun came through
    const geo = papyrus(lite);
    const mat = std({ color: look.reed || 0xb8c060, roughness: 0.8, side: THREE.DoubleSide, emissive: look.stars === 1 ? 0x101c10 : look.glow || 0x3a3408 });
    const items = [];
    for (let z = -30; z < end; z += (lite ? 2.0 : 1.3) / look.reeds) for (const s of [-1, 1]) {
      const off = s * (EDGE - 0.6 + rnd(z, s + 3) * 4.5), k = 0.8 + rnd(z, s + 5) * 0.8;
      items.push([centre(level, z) + off, -0.1, z + rnd(s, z) * 1.5, k, k, k, rnd(z, s + 6) * 6, 0.75 + rnd(z, s + 7) * 0.45]);
    }
    scatter(scene, geo, mat, items, cells, !lite);
  }
  if (look.palms) {
    const palm = palmGeometry(lite), crown = merge(palm.fronds), trunks = [];
    for (let z = -20; z < end; z += 9 / look.palms) for (const s of [-1, 1]) {
      if (rnd(z, s + 20) > 0.8) continue;
      const off = s * (EDGE + 3 + rnd(z, s + 21) * 14), k = 0.8 + rnd(z, s + 22) * 0.55;
      trunks.push([centre(level, z) + off, 0.4, z + rnd(s, z) * 4, k, k, k, rnd(z, s + 23) * 6, 0.85 + rnd(z, s + 24) * 0.3]);
    }
    scatter(scene, palm.trunk, std({ color: 0x8a623c, roughness: 0.95 }), trunks, cells, true);
    scatter(scene, crown, std({ color: 0x3f8a34, roughness: 0.6, side: THREE.DoubleSide, emissive: 0x0c2008 }), trunks, cells, true);
  }
  if (look.huts) { // white and ochre village houses
    const items = [];
    for (let z = 20; z < end; z += 26) { const s = rnd(z, 40) < 0.5 ? -1 : 1; const off = s * (EDGE + 12 + rnd(z, 41) * 10); items.push([centre(level, z) + off, 2.6, z, 5 + rnd(z, 42) * 3, 4, 5, rnd(z, 43), 0.8 + rnd(z, 44) * 0.4]); }
    scatter(scene, new THREE.BoxGeometry(1, 1, 1), std({ color: 0xe8d4ac, roughness: 0.9 }), items, cells, false);
    scatter(scene, new THREE.SphereGeometry(0.4, 14, 8, 0, 6.3, 0, 1.57), std({ color: 0xc8704a, roughness: 0.8 }), items.map(([x, y, z, sx, sy, sz, ry, sh]) => [x, y + sy / 2, z, sx, sx * 0.7, sz, ry, sh]), cells, false);
  }
  const stone = rockGeometry(5, 1);
  const rockMat = std({ color: look.granite ? 0x8a6a5c : look.walls ? 0xa85a34 : 0x6a6a5a, roughness: 0.55, flatShading: true });
  const stones = [];
  for (let z = -20; z < end; z += look.granite ? 3 : 7) {
    const s = rnd(z, 31) < 0.5 ? -1 : 1;
    const k = look.granite ? 0.7 + rnd(z, 32) ** 2 * 3.2 : 0.3 + rnd(z, 32) ** 3 * 1.2;
    stones.push([centre(level, z) + s * (EDGE + 0.2 + rnd(z, 33) * 3), 0.1, z, k, k * 0.75, k, rnd(z, 34) * 6, 0.85 + rnd(z, 35) * 0.3]);
  }
  for (const k of river.rocks) if (!k.log) stones.push([centre(level, k.z) + k.off, 0.15, k.z, k.r, k.r * 0.85, k.r, k.z, 1]);
  scatter(scene, stone, rockMat, stones, cells, true);
  const logGeo = new THREE.CylinderGeometry(0.34, 0.4, 3.4, 12).rotateZ(Math.PI / 2);
  const bark = std({ color: 0x5a3a22, roughness: 0.8 }), cut = std({ color: 0xc89a64, roughness: 0.7 });
  scatter(scene, logGeo, [bark, cut, cut], river.rocks.filter((k) => k.log).map((k) => [centre(level, k.z) + k.off, 0.14, k.z, 1, 1, 1, 0.1, 1]), cells, true);

  if (look.walls) { // tall layered cliffs close by
    const t = strata(look.walls[0], look.walls[1], 256);
    const mat = std({ map: t.map, roughness: 0.9 });
    for (let v = 0; v < 3; v++) {
      const items = [];
      for (let z = -30 + v * 7; z < end; z += 21) for (const s of [-1, 1]) {
        const h = 14 + rnd(z, s + v) * 20;
        items.push([centre(level, z) + s * (EDGE + 20 + rnd(z, s) * 6), -1, z, 16, h, 16, rnd(s, z) * 6, 0.85 + rnd(z, s + 2) * 0.3]);
      }
      scatter(scene, mesaGeometry(v + 2, { segs: 14, rings: 7, taper: 0.55, rough: 0.25 }), mat, items, cells, false);
    }
  }
  if (look.clear) { // the bed shows through the shallows
    const bed = sandTexture(look.bank[1]);
    bed.repeat.set(3, (end + 60) / 9);
    const sand = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2 + 7, end + 60, 1, Math.ceil((end + 60) / 6)).rotateX(-Math.PI / 2).translate(0, -0.9, (end - 60) / 2 + 10), std({ color: 0xb8c8b0, map: bed, roughness: 1, emissive: 0x141004, emissiveMap: bed }));
    const p = sand.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + centre(level, p.getZ(i)));
    sand.geometry.computeVertexNormals();
    sand.userData.keep = true;
    scene.add(sand);
  }
  if (look.walls) { // bushes and little trees along the tops of the near rocks, as in the film
    const items = [];
    for (let z = -30; z < end; z += lite ? 4 : 2.4) for (const s of [-1, 1]) {
      const r = 0.7 + rnd(z, s + 60) * 1.5;
      items.push([centre(level, z) + s * (EDGE + 11 + rnd(z, s + 61) * 6), 2.2 + rnd(z, s + 62) * 6.5, z + rnd(s, z) * 2, r, r * 0.75, r, rnd(z, 63) * 6, 0.75 + rnd(z, s + 64) * 0.55]);
    }
    scatter(scene, new THREE.IcosahedronGeometry(1, 1), std({ color: 0x4c7c2e, roughness: 0.95, flatShading: true }), items, cells, false);
  }
  if (look.arches) { // natural stone arches spanning the water: the boat races under them
    const t = strata(look.walls[0], look.walls[1], 256);
    const mat = std({ map: t.map, roughness: 0.92 });
    const geo = new THREE.TorusGeometry(HALF + 4.2, 1.9, 7, 22, Math.PI);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + (fbm(p.getX(i) / 3, p.getY(i) / 3, 8, 3) - 0.5) * 2.2, p.getY(i) + (fbm(p.getY(i) / 3, p.getZ(i) / 3, 9, 3) - 0.5) * 2.2, p.getZ(i) + (fbm(p.getZ(i), p.getX(i) / 4, 10, 3) - 0.5) * 1.6);
    geo.computeVertexNormals();
    for (let z = 190; z < level.len - 80; z += 420 / look.arches) {
      const m = new THREE.Mesh(geo, mat); m.position.copy(at(0, z, -0.6)); m.scale.set(1, 1.05, 1.6); m.castShadow = true; m.userData.keep = true; scene.add(m);
    }
  }
  if (look.buoys !== 0 && look.walls) { // red-and-white race buoys marking the lane
    const red = [], white = [];
    for (let z = 30; z < level.len; z += 34) {
      const s = Math.round(z / 34) % 2 ? 1 : -1, x = centre(level, z) + s * (HALF + 0.5);
      red.push([x, 0.35, z, 1, 1, 1, 0, 1], [x, 1.07, z, 0.7, 0.7, 0.7, 0, 1]); white.push([x, 0.75, z, 0.85, 1, 0.85, 0, 1]);
    }
    scatter(scene, new THREE.CylinderGeometry(0.34, 0.42, 0.5, 12), std({ color: 0xe0362a, roughness: 0.45, emissive: 0x300800 }), red, cells, false);
    scatter(scene, new THREE.CylinderGeometry(0.3, 0.34, 0.32, 12), std({ color: 0xf8f4ea, roughness: 0.45 }), white, cells, false);
  }
  if (look.coral) { // bright coral heads under the clear water
    for (const [v, color] of [[0, 0xe86a7a], [1, 0xf0a040], [2, 0x9a68d0]]) {
      const items = [];
      for (let z = v * 4; z < end; z += 13) { const x = centre(level, z) + (rnd(z, 90 + v) - 0.5) * HALF * 2, k = 0.35 + rnd(z, 93 + v) * 0.6; items.push([x, -0.7, z, k, k * 0.6, k, rnd(z, 95) * 6, 1]); }
      scatter(scene, new THREE.IcosahedronGeometry(1, 0), std({ color, roughness: 0.7, flatShading: true, emissive: color, emissiveIntensity: 0.18 }), items, cells, false);
    }
  }
  if (look.shrubs) { // green bushes on the sand and at the foot of the cliffs
    const items = [];
    for (let z = -30; z < end; z += lite ? 5 : 3) for (const s of [-1, 1]) {
      const off = EDGE + 0.8 + rnd(z, s + 7) * 8, r = 0.35 + rnd(s + 9, z) * 0.9;
      items.push([centre(level, z) + s * off, Math.min(2.4, (off - EDGE) * 0.2) + r * 0.3, z + rnd(z, 11) * 3, r, r * 0.8, r, rnd(z, s) * 6, 0.7 + rnd(z, s + 13) * 0.6]);
    }
    scatter(scene, new THREE.IcosahedronGeometry(1, 1), std({ color: 0x4f8a34, roughness: 0.9, flatShading: true }), items, cells, false);
  }
  if (look.sails) { // feluccas moored along the banks
    const sail = new THREE.BufferGeometry();
    sail.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.6, -1.6, 0, 7.5, 0.4, 0, 1.1, 2.6], 3));
    sail.computeVertexNormals();
    const items = [];
    for (let z = 60; z < end; z += 90) { const s = rnd(z, 50) < 0.5 ? -1 : 1; items.push([centre(level, z) + s * (EDGE - 0.4), 0, z, 1, 1, 1, s * 0.3, 1]); }
    scatter(scene, sail, std({ color: 0xfaf4e4, roughness: 0.8, side: THREE.DoubleSide, emissive: 0x302820 }), items, cells, false);
    scatter(scene, new THREE.SphereGeometry(1, 10, 6).scale(0.9, 0.5, 2.8), std({ color: 0x7a4a2a, roughness: 0.8 }), items.map(([x, , z, , , , ry]) => [x, 0.25, z, 1, 1, 1, ry, 1]), cells, false);
  }
  if (look.lanterns) {
    const items = [], posts = [];
    for (let z = 0; z < end; z += 9) for (const s of [-1, 1]) { const x = centre(level, z) + s * (HALF + 1.2); items.push([x, 1.5, z, 1, 1.3, 1, 0, 1]); posts.push([x, 0.7, z, 1, 1, 1, 0, 1]); }
    scatter(scene, new THREE.SphereGeometry(0.28, 10, 8), std({ color: 0xffd890, emissive: 0xffa030, emissiveIntensity: 5 }), items, cells, false);
    scatter(scene, new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6), std({ color: 0x3a2a1a }), posts, cells, false);
  }
  const far = new THREE.Group(); far.userData.keep = true; scene.add(far);
  if (look.pyramids) {
    const mat = std({ color: 0xc08a58, roughness: 0.95, fog: false });
    for (const [x, z, h] of [[-120, 380, 95], [-30, 430, 70], [110, 400, 55]]) { const p = new THREE.Mesh(new THREE.ConeGeometry(h * 0.85, h, 4), mat); p.position.set(x, h / 2 - 4, z); p.rotation.y = Math.PI / 4; far.add(p); }
  }

  // the finish arch
  const z = level.len + 3;
  const wood = std({ color: 0x8a5a30, roughness: 0.9 });
  for (const s of [-1, 1]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 7, 10), wood); post.position.copy(at(s * (HALF + 0.8), z, 3)); post.userData.keep = true; scene.add(post); }
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 96;
  const g2 = cv.getContext('2d');
  for (let i = 0; i < 1024 / 24; i++) for (let j = 0; j < 4; j++) { g2.fillStyle = (i + j) % 2 ? '#111' : '#fff'; g2.fillRect(i * 24, j * 24, 24, 24); }
  g2.fillStyle = '#ffd23a'; g2.fillRect(312, 0, 400, 96); g2.fillStyle = '#1d2a4a'; g2.font = '900 62px Tajawal, sans-serif'; g2.textAlign = 'center'; g2.fillText('خط النهاية', 512, 70);
  const flag = new THREE.CanvasTexture(cv); flag.colorSpace = THREE.SRGBColorSpace;
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2 + 1.6, 1.4), new THREE.MeshBasicMaterial({ map: flag, side: THREE.DoubleSide }));
  banner.position.copy(at(0, z, 5.8)); banner.rotation.y = Math.PI; banner.userData.keep = true; scene.add(banner);

  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.34 : 0.75; shape[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const starGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 1 });
  const starMat = std({ color: 0xffd23a, emissive: 0xffa800, emissiveIntensity: 1.6, metalness: 0.5, roughness: 0.3 });
  const stars = river.stars.map((st) => { const m = new THREE.Mesh(starGeo, starMat); m.position.copy(at(st.off, st.z, 1.3)); m.userData.keep = true; scene.add(m); return m; });

  return {
    look,
    sky,
    update(camera, pos, time) {
      sky.follow(camera);
      sun.follow(pos.x, pos.z);
      water.update(pos.x, pos.z, time);
      far.position.z = pos.z * 0.9;
      far.position.x = camera.position.x;
      cullCells(cells, camera, look.fog[1] + 30);
      for (let i = 0; i < stars.length; i++) {
        stars[i].visible = !river.stars[i].got && Math.abs(stars[i].position.z - pos.z) < 160;
        stars[i].rotation.y = time * 2.4 + i;
      }
    },
    dispose() { env.dispose(); water.dispose(); },
  };
}
