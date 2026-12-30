// The richer look of the first course (owner request, 2026-12-30): craggy mountains, textured rock, a moving sea,
// a warm low sun with haze, soft clouds to fly through and speed lines. Everything is still made in code.
import * as THREE from 'three';

export const SUN_DIR = new THREE.Vector3(-0.42, 0.2, -0.88).normalize();

// ---- one theme per course -----------------------------------------------------------------------------------------------
// sky: [top, middle, horizon, glow]; land: 'sea' | 'sand' | 'green'; rocks: [shore, green, rock, gullies, crest or null]
const DEFAULT_ROCKS = [0xd9c294, 0x557f3c, 0x9a948e, 0x5c5a5c, 0xffffff];
export const THEMES = [
  { // 1 Cairo airport: golden sunset over the sea
    sky: [0x4a4f9a, 0xf08a5a, 0xffd08a, 0xfff0c0], sun: [-0.42, 0.2, -0.88], sunColor: '255,190,120', light: [0xffa85a, 2.6], hemi: 0x2a8ab0, fog: 0xeaa274, far: 660, pano: 0xffb27a,
    land: 'sea', water: [0x0b4a66, 0xffbe78, 0x6a6ab0, 0xffc870], rocks: DEFAULT_ROCKS, height: 1, snow: true, clouds: ['190,110,110', '255,214,170', 70], wash: ['rgba(60,16,52,.38)', 'rgba(70,60,160,.12)', 'rgba(255,140,70,.08)'],
    spire: [0x9a948e, 0xf6f8ff], bridge: 0xc0452f, marks: [['tower', 0xd8d8e0], ['house', 0xe8e0d0], ['flags'], ['balloon', 0xe8483a]] },
  { // 2 New capital: clear blue morning over pale sand and white towers
    sky: [0x2a6ac8, 0x7ab8f0, 0xdcefff, 0xffffff], sun: [0.5, 0.55, -0.67], sunColor: '255,250,220', light: [0xfff4dc, 2.2], hemi: 0x9a8a5a, fog: 0xcfe4f6, far: 760, pano: 0xffffff,
    land: 'sand', ground: 0xe4c896, rocks: [0xe8d0a0, 0xc8a870, 0xc09a68, 0x8a6a48, null], height: 0.55, snow: false, clouds: ['170,200,235', '255,255,255', 46], wash: ['rgba(20,50,100,.26)', 'rgba(120,180,255,.06)', 'rgba(255,255,255,.02)'],
    spire: [0xc09a68, 0xf0dcb0], bridge: 0x3a78c8, marks: [['skyscraper', 0xd8e4f0], ['skyscraper', 0x9ab8d8], ['obelisk', 0xe0d8c8], ['flags'], ['skyscraper', 0xe8e0d0]] },
  { // 3 Alexandria library: bright Mediterranean noon
    sky: [0x1a5ab8, 0x4aa8e8, 0xbfeaff, 0xffffff], sun: [0.2, 0.7, -0.68], sunColor: '255,255,230', light: [0xffffff, 2.1], hemi: 0x2a8ab0, fog: 0xb8e2f6, far: 780, pano: 0xf4fbff,
    land: 'sea', water: [0x046a9a, 0xbfeaff, 0x2a7ad0, 0xffffff], rocks: [0xf0dcb0, 0x4a9a44, 0xd8c8a8, 0x9a8a72, null], height: 0.45, snow: false, clouds: ['150,195,235', '255,255,255', 56], wash: ['rgba(0,40,90,.26)', 'rgba(80,190,255,.08)', 'rgba(255,255,255,0)'],
    spire: [0xd8c8a8, 0xffffff], bridge: 0xf0f0f0, marks: [['lighthouse'], ['boat', 0x2a7ab8], ['house', 0xf8f4ea], ['citadel'], ['boat', 0xc8483a], ['house', 0xd8ecf8]] },
  { // 4 Montaza: pink dawn over palace gardens
    sky: [0x6a5ab8, 0xf0a0c0, 0xffe0d0, 0xfff4e8], sun: [-0.75, 0.16, -0.64], sunColor: '255,180,200', light: [0xffc8c0, 2.1], hemi: 0x6aa888, fog: 0xf4c8d0, far: 640, pano: 0xffd4dc,
    land: 'sea', water: [0x1a6a7a, 0xffd0d0, 0x8a78c8, 0xfff0e0], rocks: [0xf4dcb8, 0x3f9a4a, 0x5a9a58, 0x3a6a42, null], height: 0.6, snow: false, clouds: ['220,150,190', '255,232,236', 80], wash: ['rgba(90,30,90,.3)', 'rgba(180,120,220,.1)', 'rgba(255,190,200,.08)'],
    spire: [0x8a9a78, 0xffd8e0], bridge: 0xd86a8a, marks: [['palace'], ['palm'], ['palm'], ['balloon', 0xff7ab0], ['pool'], ['boat', 0x9a5ae8]] },
  { // 5 Baron palace: a moonlit night with lit windows
    sky: [0x060a24, 0x1a2458, 0x4a4a8a, 0x9ab0ff], sun: [-0.3, 0.42, -0.86], sunColor: '190,210,255', light: [0x9ab4ff, 1.7], hemi: 0x2a4a5a, fog: 0x2c3466, far: 620, pano: 0x7a86c0, stars: 900,
    land: 'green', ground: 0x2c5a40, rocks: [0x6a6a8a, 0x2a5a48, 0x4a4e70, 0x2a2c48, 0xc8d4ff], height: 0.75, snow: true, clouds: ['60,70,130', '150,165,220', 40], wash: ['rgba(2,4,20,.5)', 'rgba(60,80,200,.12)', 'rgba(20,20,60,.06)'],
    spire: [0x4a4e70, 0xc8d4ff], bridge: 0x8a6ae8, marks: [['palace', true], ['house', 0xe8c8a0, true], ['tower', 0xd8c8a8, true], ['torch'], ['house', 0xc8b0d8, true]] },
  { // 6 Luxor: a hot orange afternoon in the desert, balloons over the temples
    sky: [0x3a78b8, 0xf0b060, 0xffe4a8, 0xfff8d0], sun: [0.7, 0.28, -0.66], sunColor: '255,220,140', light: [0xffd080, 2.5], hemi: 0x9a7a4a, fog: 0xf0cc8a, far: 680, pano: 0xffe0b0,
    land: 'sand', ground: 0xdcae66, rocks: [0xe8c888, 0xb8924a, 0xc8945a, 0x8a5a34, null], height: 0.7, snow: false, clouds: ['220,170,120', '255,238,205', 30], wash: ['rgba(90,40,0,.34)', 'rgba(255,190,80,.08)', 'rgba(255,160,60,.06)'],
    spire: [0xc8945a, 0xf4d8a0], bridge: 0x8a5a32, marks: [['pyramid'], ['obelisk'], ['statue'], ['balloon', 0xe8483a], ['columns'], ['palm'], ['balloon', 0x3a9ae8]] },
  { // 7 Aswan and the Nile: a calm blue evening, pink granite and feluccas
    sky: [0x24346a, 0x5a8ac8, 0xf8c8a0, 0xffe8c8], sun: [-0.85, 0.22, -0.48], sunColor: '255,200,150', light: [0xffcca0, 2.2], hemi: 0x3a7a6a, fog: 0x9ab4d0, far: 700, pano: 0xd8d0e8,
    land: 'sea', water: [0x0a3a5a, 0xf0c0a0, 0x3a5aa0, 0xffd8a8], rocks: [0xe0c48c, 0x3a8a44, 0xb8827a, 0x6a4a50, null], height: 0.5, snow: false, clouds: ['90,110,170', '245,215,215', 40], wash: ['rgba(10,20,60,.36)', 'rgba(70,110,200,.1)', 'rgba(255,180,120,.05)'],
    spire: [0xb8827a, 0xf0d0c0], bridge: 0xe0b060, marks: [['boat', 0xf0e8d8], ['palm'], ['boat', 0x2a8a8a], ['house', 0xe8b878], ['columns'], ['palm']] },
  { // 8 Abu Simbel: a red and violet sunset, red rock giants
    sky: [0x2a1a5a, 0xc83a6a, 0xffa050, 0xffe0a0], sun: [0.35, 0.12, -0.93], sunColor: '255,120,90', light: [0xff8a5a, 2.6], hemi: 0x6a4a6a, fog: 0xc8707a, far: 640, pano: 0xff9a80,
    land: 'sand', ground: 0xc07a4c, rocks: [0xd89a68, 0xa85a38, 0xb0603e, 0x5a2a34, null], height: 1.15, snow: false, clouds: ['90,40,100', '255,160,130', 60], wash: ['rgba(40,0,50,.44)', 'rgba(130,40,160,.12)', 'rgba(255,90,60,.08)'],
    spire: [0xb0603e, 0xffc890], bridge: 0x5a3a7a, marks: [['statue'], ['statue'], ['pyramid', 0xc07a4c], ['obelisk'], ['torch'], ['tent', 0x9a5ae8]] },
  { // 9 Hurghada and the Red Sea: turquoise water over coral, white sand islands
    sky: [0x0a6ac8, 0x38c0e8, 0xd8fff4, 0xffffff], sun: [-0.2, 0.62, -0.76], sunColor: '255,255,220', light: [0xfffaf0, 2.3], hemi: 0x2ab0a8, fog: 0xbff0ee, far: 800, pano: 0xe8fffa,
    land: 'sea', water: [0x00909a, 0xd8fff4, 0x18a8d8, 0xffffff], rocks: [0xfff0c8, 0x58b858, 0xe8a878, 0xb06a58, null], height: 0.34, snow: false, clouds: ['140,210,230', '255,255,255', 44], wash: ['rgba(0,60,90,.24)', 'rgba(60,240,220,.06)', 'rgba(255,255,255,0)'],
    spire: [0xe8a878, 0xfff0d8], bridge: 0xff8a2a, marks: [['boat', 0xff8a2a], ['coral', 0xff5a8a], ['tent', 0xffd23a], ['palm'], ['boat', 0x2a6ae8], ['coral', 0xffa040], ['lighthouse']] },
  { // 10 Wadi El Rayan: a soft green afternoon, two lakes and waterfalls between golden hills
    sky: [0x2a7aa8, 0x8ac8c0, 0xf8ecb0, 0xfffbe0], sun: [0.6, 0.45, -0.66], sunColor: '255,240,170', light: [0xffe8b0, 2.3], hemi: 0x6a9a4a, fog: 0xdce4b0, far: 720, pano: 0xf4f0c8,
    land: 'sea', water: [0x1a6a5a, 0xe8f0c0, 0x4a9a8a, 0xfff8d0], rocks: [0xecd49a, 0x6aa83a, 0xd0a860, 0x8a6a3a, null], height: 0.6, snow: false, clouds: ['170,190,150', '255,250,224', 52], wash: ['rgba(40,60,0,.3)', 'rgba(170,220,90,.08)', 'rgba(255,230,140,.05)'],
    spire: [0xd0a860, 0xf8e8b8], bridge: 0x4a8a3a, marks: [['waterfall'], ['palm'], ['boat', 0xe8c83a], ['waterfall'], ['windmill'], ['tent', 0x3a9a5a], ['palm']] },
  { // 11 Suez Canal: a silver morning, giant container ships and the great bridge
    sky: [0x3a5a80, 0x8aa8c4, 0xe0e8ee, 0xffffff], sun: [-0.55, 0.36, -0.75], sunColor: '255,245,225', light: [0xf0f4ff, 2.2], hemi: 0x4a7a8a, fog: 0xc4d0dc, far: 700, pano: 0xe0e8f0,
    land: 'sea', water: [0x1a4a60, 0xd8e4ec, 0x4a7a9a, 0xffffff], rocks: [0xe4cc98, 0xb8a060, 0xc0a478, 0x7a6448, null], height: 0.22, snow: false, clouds: ['140,160,185', '244,248,252', 76], wash: ['rgba(20,35,60,.32)', 'rgba(140,170,210,.08)', 'rgba(255,255,255,.03)'],
    spire: [0x8a8e98, 0xe8ecf0], bridge: 0xe8e4d8, marks: [['ship', 0xc8483a], ['ship', 0x2a5a9a], ['lighthouse'], ['ship', 0x3a8a5a], ['bridge'], ['flags'], ['tower', 0xd8d4c8]] },
  { // 12 Siwa: an amber sunset over palm groves, salt pools and the old mud town
    sky: [0x5a3a78, 0xe87848, 0xffc070, 0xffe8b0], sun: [0.78, 0.14, -0.61], sunColor: '255,160,90', light: [0xffa860, 2.6], hemi: 0x8a6a3a, fog: 0xe89a68, far: 640, pano: 0xffb888,
    land: 'sand', ground: 0xd8a064, rocks: [0xf0d8b0, 0x4a8a34, 0xc88a50, 0x7a4a2a, null], height: 0.42, snow: false, clouds: ['150,80,90', '255,200,150', 34], wash: ['rgba(70,20,30,.4)', 'rgba(220,90,70,.1)', 'rgba(255,150,60,.08)'],
    spire: [0xc08050, 0xf8d8a8], bridge: 0x9a5a30, marks: [['palm'], ['pool'], ['citadel'], ['palm'], ['house', 0xd09860], ['pool'], ['palm'], ['house', 0xc88850]] },
  { // 13 White Desert: a lilac twilight, white chalk mushrooms on pale sand, early stars
    sky: [0x1c1c54, 0x6a5aa8, 0xd8b0d0, 0xf8e0e8], sun: [-0.68, 0.2, -0.7], sunColor: '230,200,255', light: [0xd8ccff, 2.1], hemi: 0x7a6a8a, fog: 0xb8a8d0, far: 700, pano: 0xc8b8e8, stars: 420,
    land: 'sand', ground: 0xe8dcd0, rocks: [0xf8f4ec, 0xe8e0d0, 0xffffff, 0xc8c0d0, null], height: 0.4, snow: false, clouds: ['110,90,160', '232,208,240', 30], wash: ['rgba(30,20,70,.38)', 'rgba(150,120,230,.1)', 'rgba(255,200,220,.06)'],
    spire: [0xe0d8d0, 0xffffff], bridge: 0x8a7ac0, marks: [['mushroom'], ['mushroom'], ['tent', 0xe8783a], ['mushroom'], ['mushroom'], ['torch'], ['mushroom']] },
  { // 14 Saint Catherine: sunrise between towering red granite peaks
    sky: [0x34508a, 0xd89098, 0xffc898, 0xfff0d0], sun: [0.45, 0.2, -0.87], sunColor: '255,200,150', light: [0xffc090, 2.4], hemi: 0x6a5a5a, fog: 0xd8a898, far: 660, pano: 0xffc8b0,
    land: 'sand', ground: 0xa8805c, rocks: [0xc8a078, 0x8a7a44, 0xa0644c, 0x5a3830, 0xf8ece8], height: 1.6, snow: true, clouds: ['130,100,130', '255,216,200', 84], wash: ['rgba(50,20,40,.34)', 'rgba(200,110,110,.08)', 'rgba(255,180,120,.07)'],
    spire: [0xa0644c, 0xf0c0a0], bridge: 0x7a4a3a, marks: [['citadel'], ['house', 0xe0c8a0], ['palm'], ['tent', 0x3a7ad8], ['columns'], ['flags']] },
  { // 15 Sharm El Sheikh: deep turquoise at golden hour, reefs, yachts and a lighthouse
    sky: [0x123a8a, 0x1a9ab8, 0xffc890, 0xfff0c8], sun: [-0.35, 0.24, -0.9], sunColor: '255,210,140', light: [0xffd8a0, 2.4], hemi: 0x1a8a8a, fog: 0x8ac8c4, far: 720, pano: 0xffe0c0,
    land: 'sea', water: [0x005a78, 0xffd8a8, 0x0a9ab0, 0xfff0d0], rocks: [0xf8e0b0, 0x2a9a68, 0xc87858, 0x8a4a48, null], height: 0.75, snow: false, clouds: ['60,120,150', '255,224,190', 48], wash: ['rgba(0,35,70,.34)', 'rgba(40,200,200,.08)', 'rgba(255,190,100,.08)'],
    spire: [0xc87858, 0xffd8b0], bridge: 0x18a0a8, marks: [['coral', 0xff5a8a], ['boat', 0xffffff], ['lighthouse'], ['coral', 0x9a6ae8], ['palm'], ['boat', 0xff5a5a], ['tent', 0x18b8c8], ['palace']] },
];

// ---- noise ------------------------------------------------------------------------------------------------------------

const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const ix = Math.floor(x); const iy = Math.floor(y); const fx = x - ix; const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx); const v = fy * fy * (3 - 2 * fy);
  return (hash(ix, iy) * (1 - u) + hash(ix + 1, iy) * u) * (1 - v) + (hash(ix, iy + 1) * (1 - u) + hash(ix + 1, iy + 1) * u) * v;
}
/** Sharp crests, like weathered rock: 0..1. */
export function ridged(x, y) {
  let sum = 0; let amp = 0.55; let f = 1;
  for (let i = 0; i < 4; i++) { sum += amp * (1 - Math.abs(noise(x * f, y * f) * 2 - 1)); amp *= 0.5; f *= 2.1; }
  return Math.min(1, sum);
}

// ---- mountains --------------------------------------------------------------------------------------------------------

/** A mountain of radius about 1 and height about 1, coloured by height: sand, green, warm rock, pale crest. */
export function mountainGeometry(seed, segs = 40, rings = 16, snow = true, pal = DEFAULT_ROCKS) {
  const pos = []; const col = []; const uv = []; const idx = [];
  const c = new THREE.Color();
  const [sand, green, rock, dark, crest] = pal.map((v) => new THREE.Color(v ?? 0xffffff));
  for (let j = 0; j <= rings; j++) {
    const t = j / rings; // 0 at the summit, 1 at the foot
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a); const sa = Math.sin(a); // noise on the circle, so the seam closes
      const wide = 0.8 + 0.5 * ridged(ca * 1.7 + seed, sa * 1.7 + t * 1.3);
      const gully = ridged(ca * 5.5 + seed * 1.7 + t * 0.9, sa * 5.5 - seed); // water-worn channels from the summit down
      const r = t * wide * (1 + (gully - 0.6) * 0.34);
      const n = ridged(ca * t * 4 + seed * 3.1, sa * t * 4 + seed);
      const h = j === rings ? -0.02 : Math.max(0, Math.pow(1 - t, 1.25) * (0.5 + 0.7 * n + (gully - 0.6) * 0.5 * Math.min(1, t * 3)));
      pos.push(ca * r, h, sa * r);
      uv.push((i / segs) * 6, h * 3);
      const tint = noise(ca * 5 + seed, h * 9);
      if (h < 0.05) c.copy(sand);
      else if (h < 0.2 + tint * 0.14) c.copy(green).multiplyScalar(0.85 + tint * 0.3);
      else if (snow && h > 0.66 - gully * 0.22 + noise(ca * 9, sa * 9 + seed) * 0.2) c.copy(crest); // snow lies in the channels
      else c.copy(rock).lerp(dark, noise(ca * 14 + seed, sa * 14 + h * 3)); // dark gullies running down
      col.push(c.r, c.g, c.b);
    }
  }
  const at = (i, j) => j * (segs + 1) + i;
  for (let j = 0; j < rings; j++) for (let i = 0; i < segs; i++) idx.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function canvas(size, draw) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  draw(cv.getContext('2d'), size);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

let rockTex = null;
export function rockMaterial() {
  const tex = rockTex || (rockTex = canvas(256, (g, s) => {
    const img = g.createImageData(s, s);
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const v = 150 + ridged(x / 22, y / 9) * 105 + (hash(x, y) - 0.5) * 30;
      const k = (y * s + x) * 4; img.data[k] = img.data[k + 1] = img.data[k + 2] = Math.max(0, Math.min(255, v)); img.data[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }));
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return new THREE.MeshLambertMaterial({ map: tex, vertexColors: true, flatShading: true });
}

/** A few different mountains shared by all their copies (instanced, so phones stay smooth). */
export function mountainSet(low, pal, snow = true) {
  const geos = [1, 2, 3, 4].map((s) => mountainGeometry(s * 7.3, low ? 24 : 40, low ? 10 : 16, snow, pal));
  const mat = rockMaterial();
  return (I, x, z, r, h, rand) => {
    const k = Math.floor(rand() * geos.length);
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * 6.28), new THREE.Vector3(r, h, r));
    I.add(`crag${k}`, geos[k], mat, m);
  };
}

/** Small green islets for the sea: the same rock, no snow. */
export function isletSet(pal) {
  const geos = [5, 6].map((s) => mountainGeometry(s * 7.3, 16, 6, false, pal));
  const mat = rockMaterial();
  return (I, x, z, r, h, rand) => {
    const k = Math.floor(rand() * geos.length);
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * 6.28), new THREE.Vector3(r, h, r));
    I.add(`islet${k}`, geos[k], mat, m);
  };
}

/** Gives the code-built pillars and arches the same rock. */
export function rockPillar(group, color = 0x9a948e) {
  const rock = rockMaterial();
  rock.vertexColors = false; rock.color.set(color);
  group.traverse((o) => { if (o.isMesh && o.material.color?.getHex() !== 0x3aa84a) o.material = rock; });
}

const HOUSE = { wall: new THREE.BoxGeometry(1, 1, 1), roof: new THREE.ConeGeometry(0.85, 0.6, 4).rotateY(Math.PI / 4), mat: new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }) };
/** A few little houses with red roofs on the shore. */
export function houses(I, x, z, rand) {
  for (let k = 0; k < 3; k++) {
    const s = 2.2 + rand() * 1.4; const px = x + (rand() - 0.5) * 14; const pz = z + (rand() - 0.5) * 14; const turn = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * 6.28);
    const at = (y, sy) => new THREE.Matrix4().compose(new THREE.Vector3(px, y, pz), turn, new THREE.Vector3(s, sy, s));
    I.add('house', HOUSE.wall, HOUSE.mat, at(s * 0.4, s * 0.8), rand() < 0.5 ? 0xf2e6d0 : 0xe0b890);
    I.add('roof', HOUSE.roof, HOUSE.mat, at(s * 1.1, s), rand() < 0.6 ? 0xb8402e : 0x7a3a30);
  }
}

// ---- a glossy toy jet --------------------------------------------------------------------------------------------------

/** What the metal mirrors: a small painted sky (blue above, warm horizon, dark sea). */
export function skyEnvironment(renderer) {
  const tex = canvas(256, (g, s) => {
    const gr = g.createLinearGradient(0, 0, 0, s);
    gr.addColorStop(0, '#4f7ec4'); gr.addColorStop(0.45, '#ffe6c8'); gr.addColorStop(0.52, '#c98d6a'); gr.addColorStop(1, '#14384a');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    soft(g, s * 0.7, s * 0.32, 30, '255,255,255', 1);
  });
  tex.mapping = THREE.EquirectangularReflectionMapping;
  const pm = new THREE.PMREMGenerator(renderer);
  const out = pm.fromEquirectangular(tex).texture;
  pm.dispose(); tex.dispose();
  return out;
}

export const metal = (color, env, extra) => new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.3, envMap: env, envMapIntensity: 1.1, ...extra });

/** Gives an existing code-built plane the same shine. */
export function shine(model, env) {
  const made = new Map();
  model.root.traverse((o) => {
    const m = o.material;
    if (!o.isMesh || !m?.isMeshLambertMaterial || m.transparent) return;
    if (!made.has(m)) made.set(m, metal(m.color.getHex(), env, { emissive: m.emissive.getHex(), emissiveIntensity: m.emissiveIntensity }));
    o.material = made.get(m);
  });
  return model;
}

/** Grey paint with panel lines, a few rivets and light wear. */
function panelTexture() {
  const t = canvas(256, (g, s) => {
    g.fillStyle = '#8d9aad'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${hash(i, 2) < 0.5 ? '40,48,64' : '220,228,240'},0.08)`; g.fillRect(hash(i, 3) * s, hash(i, 4) * s, 6 + hash(i, 5) * 34, 4 + hash(i, 6) * 18); }
    g.strokeStyle = 'rgba(30,38,54,0.55)'; g.lineWidth = 1.5;
    for (let k = 24; k < s; k += 46) { g.beginPath(); g.moveTo(0, k); g.lineTo(s, k + 6); g.stroke(); g.beginPath(); g.moveTo(k, 0); g.lineTo(k - 10, s); g.stroke(); }
    g.fillStyle = 'rgba(30,38,54,0.6)';
    for (let i = 0; i < 130; i++) g.fillRect((i * 19) % s, 26 + 46 * (i % 5), 1.6, 1.6);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** The player's plane on the rich course: a sleek grey jet with red tips and twin engines. No weapons. */
export function toyJet(env, { paint: hull = 0xffffff, wing = 0xf4f7ff, dark: trim = 0x4a5468, tip = 0xd8262a } = {}) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const paint = panelTexture();
  const grey = metal(hull, env, { map: paint, metalness: 0.2, roughness: 0.38, emissive: 0x2a3040 }); const wingPaint = metal(wing, env, { map: paint.clone(), metalness: 0.2, roughness: 0.38, emissive: 0x2a3040 });
  wingPaint.map.repeat.set(0.45, 0.45); wingPaint.map.needsUpdate = true;
  const dark = metal(trim, env, { roughness: 0.45 }); const red = metal(tip, env); const black = metal(0x14161c, env, { roughness: 0.6 });
  const glass = metal(0xffc46a, env, { metalness: 0.95, roughness: 0.05 });
  const add = (geo, mat, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); body.add(o); return o; };
  const lathe = (pts, n = 24) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n).rotateX(Math.PI / 2);
  // fuselage (nose towards -z), a spine and the canopy
  add(lathe([[0.001, -3.5], [0.14, -3.0], [0.3, -2.3], [0.46, -1.3], [0.52, 0], [0.5, 1.0], [0.4, 1.9], [0.001, 2.0]]), grey).scale.set(1.05, 0.78, 1);
  add(new THREE.SphereGeometry(0.36, 18, 14), glass, 0, 0.36, -1.45).scale.set(0.82, 0.8, 2.5);
  add(new THREE.SphereGeometry(0.34, 14, 10), dark, 0, 0.27, -0.2).scale.set(0.8, 0.55, 3.4);
  const flat = (points, depth, mat) => {
    const sh = new THREE.Shape(); points.forEach(([x, z], i) => (i ? sh.lineTo(x, z) : sh.moveTo(x, z)));
    const o = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 1 }).rotateX(Math.PI / 2), mat);
    body.add(o); return o;
  };
  for (const s of [-1, 1]) {
    // strake, wing, wing-tip rail and the red tip
    flat([[0.35 * s, -2.1], [0.95 * s, -0.55], [0.4 * s, -0.4]], 0.06, dark).position.y = 0.04;
    flat([[0.35 * s, -0.7], [2.85 * s, 0.85], [2.85 * s, 1.35], [0.9 * s, 1.3], [0.35 * s, 1.45]], 0.07, wingPaint).position.y = 0.02;
    flat([[2.3 * s, 0.53], [2.83 * s, 0.87], [2.83 * s, 1.32], [2.3 * s, 1.32]], 0.02, red).position.y = 0.075;
    add(new THREE.CylinderGeometry(0.07, 0.07, 1.25, 10).rotateX(Math.PI / 2), dark, 2.9 * s, 0, 0.95);
    add(new THREE.ConeGeometry(0.07, 0.28, 10).rotateX(-Math.PI / 2), red, 2.9 * s, 0, 0.2);
    // air intake under the strake
    add(new THREE.BoxGeometry(0.34, 0.34, 1.5), dark, 0.55 * s, -0.16, -0.35);
    add(new THREE.BoxGeometry(0.28, 0.27, 0.06), black, 0.55 * s, -0.16, -1.11);
    // tailplane
    flat([[0.55 * s, 1.55], [1.65 * s, 2.45], [1.65 * s, 2.75], [0.55 * s, 2.6]], 0.05, wingPaint).position.y = -0.02;
    // tall canted fin with a red top
    const fin = new THREE.Group(); fin.position.set(0.42 * s, 0.22, 1.0); fin.rotation.z = -0.32 * s; body.add(fin);
    const blade = (pts, mat) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); const o = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false }).rotateY(-Math.PI / 2), mat); o.position.x = 0.03; fin.add(o); return o; };
    blade([[0, 0], [1.2, 0], [1.34, 1.0], [0.9, 1.0]], wingPaint);
    blade([[0.9, 1.0], [1.34, 1.0], [1.4, 1.38], [1.18, 1.38]], red);
    // engine: housing, ringed nozzle and the hot core
    add(lathe([[0.3, -0.9], [0.33, 0.2], [0.3, 0.7]], 18), grey, 0.33 * s, -0.03, 1.5);
    add(new THREE.CylinderGeometry(0.22, 0.3, 0.5, 18, 1, true).rotateX(Math.PI / 2), black, 0.33 * s, -0.03, 2.45);
    add(new THREE.TorusGeometry(0.29, 0.035, 8, 20), dark, 0.33 * s, -0.03, 2.22);
    add(new THREE.CircleGeometry(0.21, 18), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }), 0.33 * s, -0.03, 2.55);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvas(64, (g) => { soft(g, 32, 32, 32, '255,140,50', 0.9); soft(g, 32, 32, 11, '255,240,200', 1); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(1.25); halo.position.set(0.33 * s, -0.03, 2.75); body.add(halo);
    add(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: s < 0 ? 0xff3a3a : 0x3aff7a }), 2.9 * s, 0, 1.6);
    // tail badge (our own: a sun and two bands) and a band on each wing
    const badge = new THREE.Group(); badge.position.set(0.42 * s + 0.36 * s, 0.98, 1.95); badge.rotation.z = -0.32 * s; body.add(badge);
    const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(0.17, 16), new THREE.MeshBasicMaterial({ color: 0xffd23a, side: THREE.DoubleSide }));
    sunDisc.rotation.y = Math.PI / 2; sunDisc.position.x = 0.05 * s; badge.add(sunDisc);
    for (const [dy, colour] of [[-0.26, 0xffffff], [-0.38, 0x1a8a5a]]) { const band = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.08, 0.62), new THREE.MeshBasicMaterial({ color: colour })); band.position.set(0.05 * s, dy, 0); badge.add(band); }
    add(new THREE.BoxGeometry(0.16, 0.02, 0.62), new THREE.MeshBasicMaterial({ color: 0xffffff }), 1.75 * s, 0.11, 0.9);
  }
  // the boost flame behind both engines
  const flame = new THREE.Group();
  const fire = new THREE.MeshBasicMaterial({ color: 0xffa23a, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending });
  const blue = fire.clone(); blue.color.set(0x8ac8ff);
  for (const s of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.24, 2.4, 14).rotateX(Math.PI / 2), fire); c.position.set(0.33 * s, -0.03, 1.2); flame.add(c);
    const d = new THREE.Mesh(new THREE.ConeGeometry(0.13, 1.1, 12).rotateX(Math.PI / 2), blue); d.position.set(0.33 * s, -0.03, 0.55); flame.add(d);
  }
  flame.position.z = 2.55; flame.visible = false; body.add(flame);
  return { root, body, prop: null, flame, kind: 'jet' };
}

/** Thin white streams from the wing tips, drawn where the plane has just been. */
export function wingTrails() {
  const n = 7; // short: a long one looks like a string tied to the wing
  const make = () => {
    const pos = new Float32Array(n * 3); const col = new Float32Array(n * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const line = new THREE.Line(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    line.frustumCulled = false;
    return { line, pos, col, pts: [] };
  };
  const tips = [make(), make()];
  const group = new THREE.Group(); tips.forEach((t) => group.add(t.line));
  const v = new THREE.Vector3();
  group.userData.step = (model, strength) => {
    model.root.updateMatrixWorld(true);
    tips.forEach((t, k) => {
      v.set((k ? 1 : -1) * 2.9, 0, 1.6).applyMatrix4(model.body.matrixWorld);
      if (t.pts.length && t.pts[0].distanceTo(v) > 40) t.pts.length = 0; // a restart jumps: no line across the map
      t.pts.unshift(v.clone()); if (t.pts.length > n) t.pts.pop();
      for (let i = 0; i < n; i++) {
        const p = t.pts[Math.min(i, t.pts.length - 1)];
        t.pos.set([p.x, p.y, p.z], i * 3);
        const a = strength * (1 - i / (n - 1));
        t.col.set([a, a * 0.95, a * 0.88], i * 3);
      }
      t.line.geometry.attributes.position.needsUpdate = true; t.line.geometry.attributes.color.needsUpdate = true;
    });
  };
  return group;
}

// ---- golden evening ----------------------------------------------------------------------------------------------------

/** A golden sky: deep violet-blue above, molten gold at the horizon, around the sun. */
export function themedSky(theme, sunDir) {
  const g = new THREE.SphereGeometry(900, 32, 20);
  const [top, mid, low, glow] = theme.sky.map((v) => new THREE.Color(v));
  const pos = g.attributes.position; const col = new Float32Array(pos.count * 3); const c = new THREE.Color(); const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    if (v.y > 0.2) c.copy(mid).lerp(top, Math.min(1, (v.y - 0.2) / 0.5)); else c.copy(low).lerp(mid, Math.max(0, v.y / 0.2));
    c.lerp(glow, Math.pow(Math.max(0, v.dot(sunDir)), 8));
    c.toArray(col, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const sky = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  if (theme.stars) {
    const at = new Float32Array(theme.stars * 3);
    for (let i = 0; i < theme.stars; i++) { const a = hash(i, 11) * 6.283; const y = 0.08 + hash(i, 12) * 0.9; const r = Math.sqrt(1 - y * y); at.set([Math.cos(a) * r * 850, y * 850, Math.sin(a) * r * 850], i * 3); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(at, 3));
    sky.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, depthWrite: false })));
  }
  return sky;
}

// ---- obstacles and islands ---------------------------------------------------------------------------------------------

/** A rough rock spire in place of the smooth pillar; the same height and about the same width (it is what the plane bumps). */
export function rockSpire(height, [rockColor, tip] = [0x9a948e, 0xf6f8ff]) {
  const g = new THREE.CylinderGeometry(1.5, 2.9, height, 14, 18);
  const pos = g.attributes.position; const col = new Float32Array(pos.count * 3); const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i); const y = pos.getY(i); const z = pos.getZ(i); const a = Math.atan2(z, x);
    const k = 0.78 + 0.42 * ridged(Math.cos(a) * 2.2 + y * 0.16, Math.sin(a) * 2.2 - y * 0.11);
    pos.setXYZ(i, x * k, y, z * k);
    const h = y / height + 0.5;
    c.set(h > 0.9 ? tip : h < 0.12 ? 0x557f3c : rockColor).multiplyScalar(0.8 + 0.3 * noise(a * 3, y * 0.5));
    c.toArray(col, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  const o = new THREE.Mesh(g, rockMaterial()); o.position.y = height / 2;
  const group = new THREE.Group(); group.add(o);
  return group;
}

/** A red suspension bridge (deck of the given width at the group's height, legs reaching down \`drop\`). */
export function suspensionBridge(width, drop, env, color = 0xc0452f) {
  const g = new THREE.Group();
  const red = metal(color, env, { metalness: 0.35, roughness: 0.45 }); const deck = metal(0x4a4a55, env, { roughness: 0.7 });
  const box = (w, h, d, mat, x, y, z = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); o.position.set(x, y, z); g.add(o); return o; };
  box(width, 1.0, 4.6, deck, 0, 0.6);
  for (const z of [-2.35, 2.35]) box(width, 0.5, 0.25, red, 0, 1.25, z);
  const half = width / 2 - 1.2; const top = 11;
  for (const s of [-1, 1]) {
    for (const z of [-2.2, 2.2]) box(0.9, drop + top + 4, 0.9, red, s * half, top / 2 - drop / 2 - 2, z);
    for (const y of [top, top * 0.62]) box(1.0, 0.7, 5.0, red, s * half, y);
  }
  for (const z of [-2.2, 2.2]) {
    const sag = (x) => 2.2 + (top - 2.2) * (x / half) ** 2;
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => { const x = -half + (i / 12) * half * 2; return new THREE.Vector3(x, sag(x), z); }));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.16, 6), red));
    for (let x = -half + 3; x < half - 1; x += 3) box(0.1, sag(x) - 1, 0.1, deck, x, (sag(x) + 1) / 2, z);
  }
  return g;
}

// ---- the sea ----------------------------------------------------------------------------------------------------------

const WATER_VERT = `
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const WATER_FRAG = `
uniform float time, fogNear, fogFar;
uniform vec3 deep, skyLow, skyHigh, sunColor, sunDir, fogColor;
varying vec3 vW;
float hsh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hsh(i), hsh(i + vec2(1, 0)), f.x), mix(hsh(i + vec2(0, 1)), hsh(i + vec2(1, 1)), f.x), f.y); }
vec2 wave(vec2 p, vec2 d, float k, float speed, float a) { return d * cos(dot(p, d) * k + time * speed) * a * k; }
uniform float opacity;
void main() {
  // bend the waves with slow noise, so they do not run in straight stripes
  vec2 p = vW.xz + 22.0 * vec2(vn(vW.xz * 0.045 + time * 0.08), vn(vW.xz * 0.045 + 7.3 - time * 0.06));
  float dist = length(cameraPosition - vW);
  vec2 s = wave(p, vec2(0.8, 0.6), 0.11, 1.3, 0.55) + wave(p, vec2(-0.5, 0.87), 0.23, 1.9, 0.28)
         + wave(p, vec2(0.98, -0.2), 0.47, 2.6, 0.13) + wave(p, vec2(-0.87, -0.5), 0.93, 3.4, 0.06);
  s *= 1.0 / (1.0 + dist * 0.007); // calmer far away, so it does not sparkle into noise
  vec3 n = normalize(vec3(-s.x, 1.0, -s.y));
  vec3 v = normalize(cameraPosition - vW);
  vec3 r = reflect(-v, n);
  float fresnel = 0.08 + 0.92 * pow(1.0 - max(dot(n, v), 0.0), 4.0);
  vec3 sky = mix(skyLow, skyHigh, clamp(r.y * 2.2, 0.0, 1.0));
  vec3 col = mix(deep, sky, fresnel);
  col += sunColor * pow(max(dot(r, sunDir), 0.0), 120.0) * 2.4;
  col = mix(col, fogColor, smoothstep(fogNear, fogFar, dist));
  gl_FragColor = vec4(col, opacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function makeWater(fog, [deep, low, high, shine_] = [0x0b4a66, 0xffbe78, 0x6a6ab0, 0xffc870]) {
  const c = (v) => ({ value: new THREE.Color(v) });
  const mat = new THREE.ShaderMaterial({
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
    transparent: true,
    depthWrite: false,
    uniforms: { opacity: { value: 0.74 }, time: { value: 0 }, fogNear: { value: fog.near }, fogFar: { value: fog.far }, fogColor: { value: fog.color.clone() }, deep: c(deep), skyLow: c(low), skyHigh: c(high), sunColor: c(shine_), sunDir: { value: SUN_DIR.clone() } },
  });
  return new THREE.Mesh(new THREE.CircleGeometry(1400, 48).rotateX(-Math.PI / 2), mat);
}

// ---- sun glow, clouds -------------------------------------------------------------------------------------------------

const soft = (g, x, y, r, rgb, a) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.29); g.fill();
};

export function sunGlow(rgb = '255,190,120') {
  const map = canvas(256, (g) => { soft(g, 128, 128, 128, rgb, 0.85); soft(g, 128, 128, 46, '255,244,214', 1); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  s.scale.setScalar(520);
  return s;
}

/** Soft puffs: some beside the course to fly past and through, the rest far off. */
export function addClouds(scene, track, length, rand, low, [under, top, count] = ['190,110,110', '255,214,170', 70]) {
  const maps = [0, 1, 2].map((k) => canvas(256, (g) => {
    for (let i = 0; i < 26; i++) {
      const x = 50 + hash(i, k) * 156; const y = 108 + hash(k + 3, i) * 52 - (1 - Math.abs(x - 128) / 90) * 26;
      const r = 24 + hash(i, k + 9) * 30;
      soft(g, x, y + 10, r, under, 0.45); soft(g, x, y, r, top, 0.55);
    }
  }));
  const mats = maps.map((map) => new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, opacity: 0.9 }));
  const n = low ? Math.round(count * 0.45) : count;
  for (let k = 0; k < n; k++) {
    const f = track.frame(rand() * length);
    const near = k % 3 === 0;
    const off = (near ? 8 + rand() * 24 : 60 + rand() * 170) * (rand() < 0.5 ? -1 : 1);
    const sp = new THREE.Sprite(mats[k % 3]);
    const size = near ? 22 + rand() * 18 : 60 + rand() * 80;
    sp.scale.set(size, size * 0.6, 1);
    sp.position.set(f.p[0] + f.r[0] * off, f.p[1] + (near ? rand() * 14 - 4 : 20 + rand() * 70), f.p[2] + f.r[2] * off);
    scene.add(sp);
  }
}

// ---- speed ------------------------------------------------------------------------------------------------------------

/** Streaks rushing past, hung on the camera; stronger with boost. */
export function speedLines(low) {
  const n = low ? 30 : 56;
  const pos = new Float32Array(n * 6);
  const items = Array.from({ length: n }, (_, i) => ({ a: hash(i, 1) * 6.28, r: 3.2 + hash(i, 2) * 6, z: -hash(i, 3) * 40 }));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.LineBasicMaterial({ color: 0xfff2dc, transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false, blending: THREE.AdditiveBlending });
  const lines = new THREE.LineSegments(g, mat); lines.frustumCulled = false;
  lines.userData.step = (dt, boost, moving) => {
    mat.opacity += ((!moving ? 0 : boost ? 0.55 : 0.14) - mat.opacity) * Math.min(1, dt * 5);
    items.forEach((s, i) => {
      s.z += dt * (boost ? 110 : 60);
      if (s.z > -4) s.z -= 40;
      const x = Math.cos(s.a) * s.r; const y = Math.sin(s.a) * s.r * 0.7;
      pos.set([x, y, s.z, x, y, s.z - (boost ? 6 : 2.5)], i * 6);
    });
    g.attributes.position.needsUpdate = true;
  };
  return lines;
}
