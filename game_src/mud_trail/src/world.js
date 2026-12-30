// The six trails, built in code: ground with banks and ruts, a wet or snowy track, puddles that mirror the sky,
// instanced pines, rocks, logs, mountains, rain or snow, and each level its own hour and weather.
import * as THREE from 'three';
import { makeSkyDome, envFromSky, makeSun } from '../../cozy_kit/cine.js';
import { fbm, rockGeometry, mesaGeometry, strata } from '../../cozy_kit/surfaces.js';
import { rnd, scatter, cullCells } from '../../cozy_kit/scatter.js';
import { HALF, centre, height } from './sim.js';

export const LOOKS = [
  // pine forest, golden morning
  { top: 0x5a8ac0, mid: 0xc8c8b8, horizon: 0xe8d4ac, sun: 0xffe0a8, sunDir: [-0.25, 0.3, 0.92], lightDir: [-0.5, 0.55, 0.66], sunLight: 0xffdcae, sunPower: 2.8, hemi: [0xd0dcf0, 0x5a4a30, 0.95], clouds: 0.45, cloudColor: 0xfff0d8,
    mud: [0x9a6a40, 0x5a3a22], bank: [0x6a8a3a, 0x4a5a28], pine: 0x2f5a34, mount: [0x8a8a78, 0x4a5a50], wet: 0.5, fog: [45, 260], grade: { tint: 0xfff4e4, saturation: 1.12, strength: 0.45, exposure: 0.98, rays: 0.8, threshold: 1.2 } },
  // rain valley: grey, glossy, puddles
  { top: 0x3a4654, mid: 0x748290, horizon: 0x9aa6ae, sun: 0xd8e0ea, sunDir: [0.2, 0.5, 0.84], lightDir: [0.3, 0.75, 0.55], sunLight: 0xc8d4e4, sunPower: 1.4, hemi: [0xb8c8dc, 0x3a3428, 1.35], clouds: 0.85, cloudColor: 0xb8c0c8,
    mud: [0x7a5436, 0x3a2616], bank: [0x47653a, 0x2c3c24], pine: 0x24443a, mount: [0x6a7478, 0x3a484c], wet: 1, rain: 1, fog: [30, 200], grade: { tint: 0xeaf2ff, saturation: 0.95, strength: 0.4, exposure: 1.08, rays: 0, threshold: 1.3 } },
  // autumn
  { top: 0x4a78b8, mid: 0xd8b8a0, horizon: 0xf4c488, sun: 0xffc880, sunDir: [0.3, 0.2, 0.93], lightDir: [0.55, 0.42, 0.7], sunLight: 0xffc890, sunPower: 2.8, hemi: [0xd8d0e8, 0x6a4020, 0.95], clouds: 0.4, cloudColor: 0xffd8b0,
    mud: [0xa8704a, 0x6a4028], bank: [0xc87a28, 0x8a4a18], pine: 0xc0621c, mount: [0x9a7058, 0x5a4048], wet: 0.45, fog: [45, 250], grade: { tint: 0xfff0e0, saturation: 1.15, strength: 0.5, exposure: 0.98, rays: 0.8, threshold: 1.2 } },
  // misty mountain
  { top: 0x7a94a8, mid: 0xc0ccd0, horizon: 0xd8dcd8, sun: 0xf4f4e8, sunDir: [-0.3, 0.45, 0.84], lightDir: [-0.4, 0.7, 0.55], sunLight: 0xe8ece8, sunPower: 1.7, hemi: [0xdce8f0, 0x4a4a38, 1.2], clouds: 0.7, cloudColor: 0xf0f4f4,
    mud: [0x7a6a52, 0x44382a], bank: [0x66705a, 0x3c4636], pine: 0x33504a, mount: [0x8a949a, 0x50606a], wet: 0.8, fog: [18, 140], grade: { tint: 0xf4fbff, saturation: 0.92, strength: 0.4, exposure: 1.02, rays: 0.5, threshold: 1.25 } },
  // snow pass
  { top: 0x5a86c4, mid: 0xbcd0e8, horizon: 0xdce8f4, sun: 0xfff4e0, sunDir: [0.3, 0.35, 0.89], lightDir: [0.5, 0.55, 0.66], sunLight: 0xfff0dc, sunPower: 2.2, hemi: [0xc8dcff, 0x8a98b0, 0.9], clouds: 0.5, cloudColor: 0xffffff,
    mud: [0xdce6f2, 0x9aaac4], bank: [0xf4f8ff, 0xc4d2e8], pine: 0x3a5a54, snowCap: 1, mount: [0xf0f6ff, 0x8898b4], wet: 0.25, snow: 1, fog: [30, 220], grade: { tint: 0xf0f6ff, saturation: 1.0, strength: 0.3, exposure: 0.86, rays: 0.45, threshold: 1.45 } },
  // sunset on the snowy peak
  { top: 0x2c3a78, mid: 0xc078a0, horizon: 0xffb070, sun: 0xffa860, sunDir: [-0.15, 0.1, 0.98], lightDir: [-0.5, 0.28, 0.82], sunLight: 0xffa878, sunPower: 2.5, hemi: [0xa8a8f0, 0x6a5060, 1.05], clouds: 0.5, cloudColor: 0xff9a90, stars: 0.4,
    mud: [0xd8cce0, 0x8a80a8], bank: [0xece2f2, 0xaca4cc], pine: 0x2a3c50, snowCap: 1, mount: [0xf4d0d8, 0x6a5a88], wet: 0.3, snow: 0.7, fog: [35, 260], grade: { tint: 0xfff0f4, saturation: 1.08, strength: 0.55, exposure: 0.92, rays: 0.9, threshold: 1.25 } },
  // moonlit forest
  { top: 0x040a1e, mid: 0x12224a, horizon: 0x2a3c68, sun: 0xe8f0ff, sunDir: [-0.2, 0.3, 0.93], lightDir: [-0.45, 0.55, 0.7], sunLight: 0xa8c0ff, sunPower: 1.9, hemi: [0x6a86c8, 0x182030, 1.15], clouds: 0.2, cloudColor: 0x4a5a90, stars: 1,
    mud: [0x6a4a38, 0x2c1c14], bank: [0x2c4a44, 0x182c2c], pine: 0x10262a, mount: [0x3a4a78, 0x161e38], wet: 0.8, fog: [40, 240], grade: { tint: 0xffffff, saturation: 1.08, strength: 0.6, exposure: 1.15, rays: 0.4, threshold: 1.2 } },
  // spring blossom
  { top: 0x4a90e0, mid: 0xa8d4f8, horizon: 0xfbe4ee, sun: 0xfff0d8, sunDir: [-0.2, 0.3, 0.93], lightDir: [-0.45, 0.55, 0.7], sunLight: 0xfff0e0, sunPower: 2.8, hemi: [0xe0e8ff, 0x6a7a48, 1.05], clouds: 0.5, cloudColor: 0xffffff,
    mud: [0xa87850, 0x6a4630], bank: [0x88b848, 0x5a8434], pine: 0xe884a8, mount: [0xa8b0c8, 0x667090], wet: 0.4, fog: [55, 300], grade: { tint: 0xffffff, saturation: 1.15, strength: 0.6, exposure: 0.95, rays: 0.4, threshold: 1.2 } },
  // red rock canyon
  { top: 0x3a78c8, mid: 0xe8b890, horizon: 0xf6c8a0, sun: 0xffe0b0, sunDir: [-0.2, 0.3, 0.93], lightDir: [-0.45, 0.55, 0.7], sunLight: 0xffd8a8, sunPower: 3.0, hemi: [0xe8d0d0, 0x7a3a24, 0.95], clouds: 0.25, cloudColor: 0xffe8d8,
    mud: [0xb8603a, 0x7a3420], bank: [0xc86a3c, 0x8e4024], pine: 0x5a6a34, mount: [0xb85a38, 0x6a2818], wet: 0.2, fog: [60, 330], grade: { tint: 0xffffff, saturation: 1.12, strength: 0.6, exposure: 0.92, rays: 0.4, threshold: 1.2 } },
  // green swamp
  { top: 0x34463a, mid: 0x7a8c68, horizon: 0xa8b488, sun: 0xe8e8b0, sunDir: [-0.2, 0.3, 0.93], lightDir: [-0.45, 0.55, 0.7], sunLight: 0xd8e0b0, sunPower: 1.6, hemi: [0xb8c8a0, 0x28301c, 1.25], clouds: 0.8, cloudColor: 0xb8c4a0,
    mud: [0x5a5230, 0x2c2a16], bank: [0x4a6030, 0x2c3c1c], pine: 0x24381c, mount: [0x6a7860, 0x34422c], wet: 1, fog: [22, 160], grade: { tint: 0xffffff, saturation: 1.05, strength: 0.6, exposure: 1.05, rays: 0.4, threshold: 1.2 } },
  // aurora over the snow
  { top: 0x020818, mid: 0x0c3048, horizon: 0x2c7468, sun: 0xd0f0ff, sunDir: [-0.2, 0.3, 0.93], lightDir: [-0.45, 0.55, 0.7], sunLight: 0xa0f0d8, sunPower: 1.8, hemi: [0x70e0c0, 0x182438, 1.1], clouds: 0.55, cloudColor: 0x30d898, stars: 1, snow: 0.6, snowCap: 1,
    mud: [0xc8d8ee, 0x7c8cb4], bank: [0xdce8fa, 0x98accc], pine: 0x14303a, mount: [0xb8e0e8, 0x2c5068], wet: 0.3, fog: [40, 260], grade: { tint: 0xffffff, saturation: 1.15, strength: 0.6, exposure: 1.0, rays: 0.4, threshold: 1.2 } },
  // blizzard
  { top: 0x6a7888, mid: 0xa8b4c2, horizon: 0xccd6e0, sun: 0xeef0f8, sunDir: [-0.2, 0.3, 0.93], lightDir: [-0.45, 0.55, 0.7], sunLight: 0xdce4f0, sunPower: 1.4, hemi: [0xd8e0ee, 0x5c6678, 1.25], clouds: 0.9, cloudColor: 0xdce2ea, snow: 1.6, snowCap: 1,
    mud: [0xd4dee8, 0x8c9cb4], bank: [0xeef2f8, 0xbcc8da], pine: 0x2c3e48, mount: [0xd8e0ea, 0x7c8898], wet: 0.3, fog: [16, 120], grade: { tint: 0xffffff, saturation: 0.92, strength: 0.6, exposure: 0.92, rays: 0.4, threshold: 1.2 } },
  // summer meadows
  { top: 0x1a6ad8, mid: 0x6ab8f4, horizon: 0xd0ecff, sun: 0xffffe8, sunDir: [-0.2, 0.3, 0.93], lightDir: [-0.45, 0.55, 0.7], sunLight: 0xfff8e8, sunPower: 3.0, hemi: [0xc8e4ff, 0x4a6a28, 1.0], clouds: 0.55, cloudColor: 0xffffff,
    mud: [0xc09058, 0x80582c], bank: [0x6cb03c, 0x3c7c28], pine: 0x1c6434, mount: [0x8aa0a8, 0x4a6468], wet: 0.35, fog: [80, 380], grade: { tint: 0xffffff, saturation: 1.18, strength: 0.6, exposure: 0.92, rays: 0.4, threshold: 1.2 } },
  // violet summit under falling snow
  { top: 0x14082c, mid: 0x5a2a78, horizon: 0xc870a8, sun: 0xffc8e8, sunDir: [-0.2, 0.3, 0.93], lightDir: [-0.45, 0.55, 0.7], sunLight: 0xe0a0ff, sunPower: 1.9, hemi: [0xb080e0, 0x321a44, 1.1], clouds: 0.4, cloudColor: 0xd070b0, stars: 1, snow: 0.8, snowCap: 1,
    mud: [0xc0b0d8, 0x74649a], bank: [0xd8c8ec, 0x9884bc], pine: 0x2a1848, mount: [0xe8c0e0, 0x503870], wet: 0.3, fog: [40, 270], grade: { tint: 0xffffff, saturation: 1.18, strength: 0.6, exposure: 0.94, rays: 0.4, threshold: 1.2 } },
];

function canvasTex(size, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Churned earth or packed snow: colour patches from noise, two tyre ruts when asked, and the normals of the grooves. */
function ground(light, dark, size, ruts, wet = 0) {
  const a = new THREE.Color(light), b = new THREE.Color(dark);
  const hi = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size;
    let h = fbm(u, v, 5, 4) + (rnd(x, y) - 0.5) * 0.16;
    if (ruts) for (const at of [0.33, 0.67]) {
      const d = Math.abs(u - at - (fbm(v, at, 4, 2) - 0.5) * 0.06);
      if (d < 0.075) h -= (1 - d / 0.075) * 0.5 + (Math.sin(v * Math.PI * 40) > 0 ? 0.09 : 0);
    }
    hi[y * size + x] = h;
  }
  const mapCanvas = (put) => canvasTex(size, (g) => {
    const img = g.createImageData(size, size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const k = (y * size + x) * 4;
      const [r, gg, bb] = put(x, y);
      img.data[k] = r; img.data[k + 1] = gg; img.data[k + 2] = bb; img.data[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, false);
  const at = (x, y) => hi[((y + size) % size) * size + ((x + size) % size)];
  const map = mapCanvas((x, y) => {
    const t = Math.max(0, Math.min(1, (at(x, y) - 0.15) * 1.5));
    const c = b.clone().lerp(a, t).convertLinearToSRGB();
    return [c.r * 255, c.g * 255, c.b * 255];
  });
  map.colorSpace = THREE.SRGBColorSpace;
  const normalMap = mapCanvas((x, y) => {
    const nx = (at(x - 1, y) - at(x + 1, y)) * 3, ny = (at(x, y - 1) - at(x, y + 1)) * 3;
    const l = Math.hypot(nx, ny, 1);
    return [(nx / l) * 127 + 128, (ny / l) * 127 + 128, (1 / l) * 127 + 128];
  });
  const roughnessMap = wet ? mapCanvas((x, y) => {
    const puddle = Math.max(0, Math.min(1, (0.46 - at(x, y)) * 5));
    const v = (0.85 - wet * (0.25 + puddle * 0.55)) * 255;
    return [v, v, v];
  }) : null;
  return { map, normalMap, roughnessMap };
}

/** Joins non-indexed pieces, keeping their colours. */
function join(list) {
  const out = new THREE.BufferGeometry();
  for (const name of ['position', 'normal', 'color']) {
    const all = new Float32Array(list.reduce((n, g) => n + g.attributes[name].array.length, 0));
    let at = 0;
    for (const g of list) { all.set(g.attributes[name].array, at); at += g.attributes[name].array.length; }
    out.setAttribute(name, new THREE.BufferAttribute(all, 3));
  }
  for (const g of list) g.dispose();
  return out;
}

/** A fir tree: jagged skirts that get smaller upwards, snow on top when asked. */
function pineGeometry(color, snowCap, lite) {
  const parts = [];
  const green = new THREE.Color(color), white = new THREE.Color(0xf0f6ff), bark = new THREE.Color(0x4a3220);
  const paint = (g, f) => {
    const p = g.attributes.position, col = [];
    for (let i = 0; i < p.count; i++) { const c = f(p.getX(i), p.getY(i), p.getZ(i), i); col.push(c.r, c.g, c.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.deleteAttribute('uv');
    return g;
  };
  const trunk = new THREE.CylinderGeometry(0.16, 0.3, 2.2, 6).toNonIndexed();
  trunk.translate(0, 1.1, 0);
  parts.push(paint(trunk, () => bark));
  const layers = lite ? 4 : 6;
  for (let l = 0; l < layers; l++) {
    const t = l / layers;
    const r = 2.0 * (1 - t * 0.78), h = 2.0 - t * 0.7;
    const seg = lite ? 9 : 14;
    const cone = new THREE.ConeGeometry(r, h, seg, 1, true);
    const p = cone.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) { // ragged hem
      const k = 0.72 + rnd(i % seg, l) * 0.5;
      p.setXYZ(i, p.getX(i) * k, p.getY(i) - rnd(i % seg, l + 9) * 0.35, p.getZ(i) * k);
    }
    cone.computeVertexNormals();
    const g = cone.toNonIndexed();
    g.translate(0, 2.0 + l * (6.2 / layers), 0);
    const base = 2.0 + l * (6.2 / layers);
    parts.push(paint(g, (x, y) => {
      const up = (y - base) / h; // -0.5 hem .. 0.5 tip
      const c = green.clone().multiplyScalar(0.75 + (up + 0.5) * 0.5 + t * 0.2);
      return snowCap ? c.lerp(white, Math.max(0, Math.min(1, up * 1.3 + 0.55))) : c;
    }));
  }
  return join(parts);
}

class Drops {
  constructor(scene, n, rain) {
    this.rain = rain;
    const per = rain ? 2 : 1;
    const pos = new Float32Array(n * per * 3);
    for (let i = 0; i < n; i++) {
      const x = (rnd(i, 1) - 0.5) * 30, y = rnd(i, 2) * 14, z = (rnd(i, 3) - 0.5) * 34;
      if (rain) pos.set([x, y, z, x + 0.04, y - 0.6, z], i * 6); else pos.set([x, y, z], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.group = new THREE.Group();
    for (const dy of [0, 14]) {
      const o = rain
        ? new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xcfdcf0, transparent: true, opacity: 0.4, depthWrite: false }))
        : new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.09, transparent: true, opacity: 0.85, depthWrite: false }));
      o.position.y = dy;
      o.frustumCulled = false;
      this.group.add(o);
    }
    this.group.userData.keep = true;
    scene.add(this.group);
  }

  update(camera, time) {
    const fall = this.rain ? time * 17 : time * 1.6;
    this.group.position.set(camera.position.x + (this.rain ? 0 : Math.sin(time * 0.7)), camera.position.y - 7 - (fall % 14), camera.position.z + 6);
  }
}

export function buildWorld(renderer, scene, trail, { lite }) {
  const level = trail.level;
  const look = LOOKS[trail.index];
  scene.fog = new THREE.Fog(look.horizon, look.fog[0], look.fog[1]);
  scene.background = new THREE.Color(look.horizon);
  const sky = makeSkyDome(look);
  scene.add(sky);
  const env = envFromSky(renderer, look, look.bank[1]);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.6;
  scene.add(new THREE.HemisphereLight(look.hemi[0], look.hemi[1], look.hemi[2]));
  const sun = makeSun(scene, look, { lite, span: 22 });
  const size = lite ? 256 : 512;
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const cells = [];
  const end = level.len + 160;
  // the world is in trail coordinates: x = sideways, z = forward, the middle of the trail winds through it
  const bankHeight = (off, z) => {
    const d = Math.max(0, Math.abs(off) - HALF - 0.6);
    return Math.min(d * 0.55, 5) * (0.4 + fbm(off / 40 + 3, z / 90, 3, 3)) - (d === 0 ? 0 : 0.05);
  };
  const at = (off, z, dy = 0) => new THREE.Vector3(centre(level, z) + off, height(level, z) + bankHeight(off, z) + dy, z);

  const ribbon = (offs, mat, dy, vScale, uScale) => {
    const pos = [], uv = [], idx = [];
    const step = lite ? 3 : 2;
    let rows = 0;
    for (let z = -40; z <= end; z += step, rows++) for (const off of offs) {
      const p = at(off, z, dy);
      pos.push(p.x, p.y, p.z);
      uv.push((off - offs[0]) / uScale, z / vScale);
    }
    const n = offs.length;
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < n - 1; i++) {
      const a = j * n + i, b = a + 1, c = a + n, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    m.userData.keep = true;
    scene.add(m);
    return m;
  };

  const road = ground(look.mud[0], look.mud[1], size, true, look.wet);
  const roadOffs = [-HALF - 0.6, -HALF / 2, 0, HALF / 2, HALF + 0.6];
  ribbon(roadOffs, std({ map: road.map, normalMap: road.normalMap, normalScale: new THREE.Vector2(1.2, 1.2), roughnessMap: road.roughnessMap, roughness: road.roughnessMap ? 1 : 0.85, metalness: look.wet * 0.18, envMapIntensity: 0.6 + look.wet }), 0, 9, HALF * 2 + 1.2);
  const bank = ground(look.bank[0], look.bank[1], size, false, 0);
  const bankMat = std({ map: bank.map, normalMap: bank.normalMap, roughness: 0.95, emissive: look.snow ? 0x1a2438 : 0x000000 });
  const side = [HALF + 0.6, HALF + 2.5, HALF + 5, HALF + 9, HALF + 15, HALF + 26, HALF + 48];
  ribbon(side, bankMat, 0, 8, 8);
  ribbon(side.map((v) => -v).reverse(), bankMat, 0, 8, 8);

  // puddles: they carry the sky
  if (!look.snow || look.snow < 1) {
    const pm = std({ color: look.mid, roughness: 0.03, metalness: 0.95, envMapIntensity: 1.3, transparent: true, opacity: 0.88 });
    const circle = new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2);
    const items = trail.mud.map((m, i) => { const p = at(m.off, m.z, 0.03); return [p.x, p.y, p.z, m.r, 1, m.r * (0.7 + rnd(i, 7) * 0.6), rnd(i, 8) * 3, 1]; });
    scatter(scene, circle, pm, items, cells, false);
  } else {
    const drift = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const items = trail.mud.map((m, i) => { const p = at(m.off, m.z, -0.02); return [p.x, p.y, p.z, m.r, 0.14, m.r, rnd(i, 8) * 3, 1]; });
    scatter(scene, drift, std({ color: 0xf8fbff, roughness: 0.7, emissive: 0x20304a }), items, cells, false);
  }

  // forest
  const pine = pineGeometry(look.pine, look.snowCap, lite);
  const pm = std({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide });
  const trees = [], far = [];
  for (let z = -30; z < end; z += lite ? 4.2 : 3) {
    for (const s of [-1, 1]) {
      const off = s * (HALF + 3.8 + rnd(z, s + 3) * 7);
      if (rnd(z, s + 4) < 0.75) { const k = 0.7 + rnd(z, s + 5) * 0.9; const p = at(off, z + rnd(z, s) * 2, -0.2); trees.push([p.x, p.y, p.z, k, k * (0.85 + rnd(s, z) * 0.45), k, rnd(z, s + 6) * 6, 0.85 + rnd(z, s + 7) * 0.3]); }
      const off2 = s * (HALF + 14 + rnd(z, s + 8) * 26);
      const k = 1 + rnd(z, s + 9);
      const p = at(off2, z + rnd(s, z) * 3, -0.4);
      far.push([p.x, p.y, p.z, k, k, k, rnd(z, s + 10) * 6, 0.8 + rnd(z, s + 11) * 0.3]);
    }
  }
  scatter(scene, pine, pm, trees, cells, true);
  scatter(scene, pineGeometry(look.pine, look.snowCap, true), pm, far, cells, false);

  // stones along the edges, the rocks and logs on the trail
  const stone = rockGeometry(5, 1);
  const rockMat = std({ color: look.snow ? 0xb8c4d8 : 0x8a8078, roughness: 0.8, flatShading: true });
  const stones = [];
  for (let z = -20; z < end; z += 2.4) {
    const s = rnd(z, 31) < 0.5 ? -1 : 1;
    const k = 0.15 + rnd(z, 32) ** 3 * 1.0;
    const p = at(s * (HALF + 0.5 + rnd(z, 33) * 2.5), z, 0);
    stones.push([p.x, p.y, p.z, k, k * 0.7, k, rnd(z, 34) * 6, 1]);
  }
  for (const k of trail.rocks) if (!k.log) { const p = at(k.off, k.z, k.r * 0.35); stones.push([p.x, p.y, p.z, k.r, k.r * 0.8, k.r, k.z, 1]); }
  scatter(scene, stone, rockMat, stones, cells, true);
  const logGeo = new THREE.CylinderGeometry(0.34, 0.38, 3.2, 12).rotateZ(Math.PI / 2);
  const bark = std({ color: 0x5a3a22, roughness: 1 }), cut = std({ color: 0xc89a64, roughness: 0.8 });
  scatter(scene, logGeo, [bark, cut, cut], trail.rocks.filter((k) => k.log).map((k) => { const p = at(k.off, k.z, 0.32); return [p.x, p.y, p.z, 1, 1, 1, 0.12, 1]; }), cells, true);

  // mountains far behind
  const t = strata(look.mount[0], look.mount[1], 256);
  const mm = std({ map: t.map, roughness: 0.95, fog: false, color: new THREE.Color(look.horizon).lerp(new THREE.Color(0xffffff), 0.45) });
  const peaks = new THREE.Group();
  peaks.userData.keep = true;
  for (let i = 0; i < 9; i++) {
    const g = mesaGeometry(i + 2, { segs: 22, rings: 10, taper: 0.96, rough: 0.34 });
    const m = new THREE.Mesh(g, mm);
    const a = -1.3 + (i / 8) * 2.6;
    const h = 60 + rnd(i, 61) * 70;
    m.scale.set(70 + rnd(i, 62) * 50, h, 70);
    m.position.set(Math.sin(a) * 420, -8, Math.cos(a) * 420);
    peaks.add(m);
  }
  if (look.fog[1] > 180) scene.add(peaks); // thick mist hides them

  // camp at the end: an arch, two tents and a fire
  const camp = new THREE.Group();
  camp.userData.keep = true;
  const wood = std({ color: 0x8a5a30, roughness: 0.9 });
  const flag = canvasTex(256, (g) => {
    g.fillStyle = '#ffd23a'; g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#1d2a4a'; g.font = '900 64px Tajawal, sans-serif'; g.textAlign = 'center'; g.fillText('المخيم', 128, 150);
  });
  const z = level.len + 2;
  for (const s of [-1, 1]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 6, 10), wood); post.position.copy(at(s * (HALF + 0.3), z, 3)); camp.add(post); }
  const banner = new THREE.Mesh(new THREE.BoxGeometry(HALF * 2 + 0.6, 1.3, 0.15), std({ color: 0xffd23a, roughness: 0.7 }));
  banner.position.copy(at(0, z, 5.4));
  const word = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.2), std({ map: flag, roughness: 0.7 }));
  word.position.copy(banner.position); word.position.z -= 0.1; word.rotation.y = Math.PI;
  camp.add(banner, word);
  for (const [s, col] of [[-1, 0xe8502a], [1, 0x2a78d8]]) {
    const tent = new THREE.Mesh(new THREE.ConeGeometry(2.2, 2.6, 4), std({ color: col, roughness: 0.8, flatShading: true }));
    tent.position.copy(at(s * (HALF + 3.5), z + 10, 1.2));
    camp.add(tent);
  }
  const fire = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.3, 7), std({ color: 0xff8a20, emissive: 0xff6a10, emissiveIntensity: 3 }));
  fire.position.copy(at(HALF + 1.4, z + 4, 0.7));
  camp.add(fire);
  scene.add(camp);

  // the stars to gather
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.28 : 0.62; shape[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const starGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 1 });
  const starMat = std({ color: 0xffd23a, emissive: 0xffa800, emissiveIntensity: 1.6, metalness: 0.5, roughness: 0.3 });
  const stars = trail.stars.map((st) => { const m = new THREE.Mesh(starGeo, starMat); m.position.copy(at(st.off, st.z, 1.3)); m.userData.keep = true; scene.add(m); return m; });

  const drops = look.rain ? new Drops(scene, lite ? 400 : 1000, true) : look.snow ? new Drops(scene, Math.round((lite ? 500 : 1400) * look.snow), false) : null;

  return {
    look,
    sky,
    stars,
    at,
    update(camera, carPos, time) {
      sky.follow(camera);
      sun.follow(carPos.x, carPos.z);
      sun.target.position.y = carPos.y; // the trail climbs: the shadow box climbs with it
      sun.position.y += carPos.y;
      peaks.position.set(camera.position.x, carPos.y - 6, camera.position.z);
      cullCells(cells, camera, look.fog[1] + 30);
      for (let i = 0; i < stars.length; i++) {
        const got = trail.stars[i].got;
        stars[i].visible = !got && Math.abs(stars[i].position.z - carPos.z) < 150;
        stars[i].rotation.y = time * 2.4 + i;
      }
      drops?.update(camera, time);
    },
    dispose() { env.dispose(); },
  };
}
