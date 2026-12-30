// The motorbike cup's six places, built in code: a sky and sun for each hour, a glossy road that mirrors the sky,
// lamp posts with light strings and their streaks on the wet road, palms, lit seafront buildings, water, mountains,
// pyramids, temple columns and rain. One look per round.
import * as THREE from 'three';
import { makeSkyDome, envFromSky, makeSun } from '../../cozy_kit/cine.js';
import { sand, strata, mesaGeometry, fbm } from '../../cozy_kit/surfaces.js';
import { rnd, scatter, palmGeometry, merge, cullCells } from '../../cozy_kit/scatter.js';
import { pointAt, HALF_W, WALL } from './track.js';

export const LOOKS = [
  // 1 Alexandria corniche at sunset: wet road, lamp strings, lit seafront, the sea
  { top: 0x46509c, mid: 0xe88aa0, horizon: 0xffc884, sun: 0xffc070, sunDir: [-0.25, 0.14, 0.96], lightDir: [-0.45, 0.34, 0.82], sunLight: 0xffb878, sunPower: 2.6, hemi: [0xb8a8e0, 0x6a4a40, 1.0], clouds: 0.55, cloudColor: 0xffc0a8,
    ground: 0x9a8a7a, water: 0x2a5a7a, wet: 0.85, lamps: 1, palms: 1, city: 1, sea: 1, fog: [110, 640], grade: { tint: 0xfff2ea, saturation: 1.1, strength: 0.7, exposure: 0.98, rays: 0.75, threshold: 1.2 } },
  // 2 the Red Sea coast at noon: turquoise water, red mountains, white resorts
  { top: 0x1e6fd8, mid: 0x74bcf0, horizon: 0xd8eef4, sun: 0xfff6dc, sunDir: [0.3, 0.72, 0.62], lightDir: [0.4, 0.75, 0.5], sunLight: 0xfff2dc, sunPower: 3.0, hemi: [0xd0e8ff, 0xb08a60, 0.85], clouds: 0.4, cloudColor: 0xffffff,
    ground: 0xe4c490, water: 0x0e9ab0, wet: 0, palms: 0.8, city: 0.35, sea: 1, mountains: [0xc4704a, 0x843c28], fog: [140, 700], grade: { tint: 0xfffcf4, saturation: 1.14, strength: 0.4, exposure: 0.92, rays: 0.35, threshold: 1.35 } },
  // 3 the Nile bridges at blue hour: the city lit on the water, strings of lamps
  { top: 0x0e1c4e, mid: 0x3a4a92, horizon: 0xd87a70, sun: 0xff9a70, sunDir: [0.4, 0.07, 0.92], lightDir: [0.4, 0.4, 0.82], sunLight: 0xa8b4ff, sunPower: 1.5, hemi: [0x8a9ae8, 0x3a3048, 1.25], clouds: 0.4, cloudColor: 0x9a6a90, stars: 0.6,
    ground: 0x4a4a58, water: 0x14284a, wet: 0.7, lamps: 1.3, palms: 0.5, city: 1.5, sea: 1, lit: 2.4, fog: [90, 620], grade: { tint: 0xeef0ff, saturation: 1.12, strength: 0.85, exposure: 1.05, rays: 0.4, threshold: 1.1 } },
  // 4 the Giza plateau in gold light: pyramids
  { top: 0x3f7cc4, mid: 0xa8c8e0, horizon: 0xf4d0a0, sun: 0xffd9a0, sunDir: [-0.4, 0.24, 0.88], lightDir: [-0.55, 0.46, 0.7], sunLight: 0xffcc94, sunPower: 3.0, hemi: [0xd4dcf0, 0x9a6a40, 0.8], clouds: 0.25, cloudColor: 0xffe8cc,
    ground: 0xdcaa70, sand: [0xdca870, 0xb07c48], wet: 0, palms: 0.35, pyramids: 1, fog: [140, 820], grade: { tint: 0xfff6ec, saturation: 1.1, strength: 0.45, exposure: 0.93, rays: 0.6, threshold: 1.3 } },
  // 5 the Luxor temple road at dusk: columns, obelisks, lanterns
  { top: 0x2a2a6a, mid: 0xa8689a, horizon: 0xf8a870, sun: 0xff9a50, sunDir: [-0.2, 0.1, 0.97], lightDir: [-0.45, 0.3, 0.84], sunLight: 0xffb080, sunPower: 2.3, hemi: [0xa8a0e0, 0x6a4430, 1.15], clouds: 0.45, cloudColor: 0xff9a88, stars: 0.5,
    ground: 0xb8845c, sand: [0xbc8a64, 0x825a40], wet: 0, lamps: 1, palms: 1, columns: 1, fog: [100, 680], grade: { tint: 0xfaf0ff, saturation: 1.05, strength: 0.75, exposure: 1.0, rays: 0.7, threshold: 1.15 } },
  // 6 the Grand Museum cup: a rainy night, neon, a mirror road
  { top: 0x050a1c, mid: 0x122040, horizon: 0x34486a, sun: 0x8ab0ff, sunDir: [0.2, 0.35, 0.9], lightDir: [0.3, 0.7, 0.65], sunLight: 0x9ab4ff, sunPower: 1.2, hemi: [0x8aa0d8, 0x2a2430, 1.2], clouds: 0.6, cloudColor: 0x3a4a70,
    ground: 0x2a2e3a, wet: 1, lamps: 1.4, palms: 0.5, city: 1.6, neon: 1, rain: 1, pyramids: 0.4, lit: 1.35, fog: [60, 480], grade: { tint: 0xeaf0ff, saturation: 1.12, strength: 0.5, exposure: 1.08, rays: 0, threshold: 1.05 } },
  // 7 the volcano valley: a storm sky, black peaks, rivers of lava, rain and rising sparks
  { top: 0x14161e, mid: 0x39343c, horizon: 0x8a4a38, sun: 0xff8a40, sunDir: [0.1, 0.1, 0.98], lightDir: [-0.35, 0.6, 0.72], sunLight: 0xc8d0e8, sunPower: 2.0, hemi: [0x9aa4c0, 0x6a2a18, 1.35], clouds: 0.9, cloudColor: 0x565058,
    ground: 0x14141a, wet: 1, palms: 0, lava: 1, rain: 1, mountains: [0x34303a, 0x121016], fog: [120, 760], grade: { tint: 0xfff0ec, saturation: 1.1, strength: 1.0, exposure: 1.05, rays: 0.3, threshold: 1.0 } },
];

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Asphalt with lane lines, and a roughness map with puddles when wet. */
function roadSurface(wet, size) {
  const W = size, H = size * 2;
  const map = canvasTex(W, H, (g) => {
    const img = g.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const n = fbm(x / W, y / H, 8, 4), grain = rnd(x, y);
      const v = 54 + n * 30 + (grain - 0.5) * 30 - wet * 14;
      const k = (y * W + x) * 4;
      img.data[k] = v; img.data[k + 1] = v + 2; img.data[k + 2] = v + 7; img.data[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    g.fillStyle = '#e8e6da';
    for (const u of [0.035, 0.965]) g.fillRect(u * W - 2, 0, 5, H);
    for (const u of [0.355, 0.645]) for (let y = 0; y < H; y += H / 4) g.fillRect(u * W - 2, y, 5, H / 8);
  });
  const rough = canvasTex(W / 2, H / 2, (g, w, h) => {
    const img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const puddle = Math.max(0, Math.min(1, (fbm(x / w, y / h, 4, 4) - 0.5) * 7));
      const v = wet ? (0.34 * (1 - wet * puddle) + 0.025) * 255 : 215 + rnd(x, y) * 30;
      const k = (y * w + x) * 4;
      img.data[k] = img.data[k + 1] = img.data[k + 2] = v; img.data[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, false);
  return { map, rough };
}

/** A facade with rows of windows; `lit` of them glow. */
function facade(wall, lit, neon) {
  const draw = (glow) => (g, w, h) => {
    g.fillStyle = glow ? '#000' : wall;
    g.fillRect(0, 0, w, h);
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 5; col++) {
        const on = rnd(row * 3 + wall.length, col * 7 + 1) < lit;
        const x = 8 + col * 24, y = 10 + row * 29;
        g.fillStyle = glow ? (on ? ['#ffd890', '#ffe8b8', '#ffc870', '#bcd8ff'][(row + col) % 4] : '#000') : (on ? '#ffe4a8' : '#3a4c66');
        g.fillRect(x, y, 15, 19);
        if (!glow) { g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x - 2, y + 19, 19, 3); }
      }
    }
    g.fillStyle = glow ? (neon || '#000') : (neon || '#c05a40');
    g.fillRect(6, h - 22, w - 12, 9);
  };
  return { map: canvasTex(128, 256, draw(false)), glow: canvasTex(128, 256, draw(true)) };
}

export function buildCoast(renderer, scene, tr, round, { cx, cz, lite, sideOut, tint }) {
  const base = LOOKS[round % LOOKS.length];
  // a rematch is the same place at another hour
  const look = tint ? { ...base, mid: tint.sky, horizon: tint.fog, top: new THREE.Color(tint.sky).multiplyScalar(0.55).getHex(), sunLight: tint.sun, sun: tint.sun, stars: 0.5, cloudColor: tint.fog } : base;
  scene.fog = new THREE.Fog(look.horizon, look.fog[0], look.fog[1]);
  scene.background = new THREE.Color(look.horizon);
  const sky = makeSkyDome(look);
  scene.add(sky);
  const env = envFromSky(renderer, look, look.ground);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.65;
  scene.add(new THREE.HemisphereLight(look.hemi[0], look.hemi[1], look.hemi[2]));
  const sun = makeSun(scene, look, { lite, span: 26 });
  const size = lite ? 256 : 512;
  const cells = [];
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const keep = (m) => { m.userData.keep = true; m.receiveShadow = true; scene.add(m); return m; };
  const flat = (geo, mat, y, x = cx, z = cz) => { const m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); return keep(m); };

  if (look.sand) {
    const t = sand(look.sand[0], look.sand[1], size);
    for (const tx of [t.map, t.normalMap]) tx.repeat.set(3000 / 16, 3000 / 16);
    flat(new THREE.PlaneGeometry(3000, 3000), std({ map: t.map, normalMap: t.normalMap, roughness: 0.95 }), -0.06);
  } else {
    if (look.lava) {
      // molten rock: a black crust split by glowing rivers
      const lavaTex = canvasTex(512, 512, (g) => {
        g.fillStyle = '#170d0c'; g.fillRect(0, 0, 512, 512);
        g.lineCap = 'round';
        for (let k = 0; k < 46; k++) {
          let x = rnd(k, 61) * 512, y = rnd(k, 62) * 512, a = rnd(k, 63) * 6.3;
          const pts = [[x, y]];
          for (let n = 0; n < 8; n++) { a += (rnd(k, n + 64) - 0.5) * 1.6; x += Math.cos(a) * 24; y += Math.sin(a) * 24; pts.push([x, y]); }
          for (const [w, c] of [[16, 'rgba(150,30,5,.55)'], [7, '#ff5a0a'], [2.5, '#ffd24a']]) {
            g.strokeStyle = c; g.lineWidth = w * (0.5 + rnd(k, 75)); g.beginPath();
            pts.forEach(([px, py], n) => g[n ? 'lineTo' : 'moveTo'](px, py)); g.stroke();
          }
        }
      });
      lavaTex.wrapS = lavaTex.wrapT = THREE.RepeatWrapping;
      lavaTex.repeat.set(3000 / 90, 3000 / 90);
      flat(new THREE.PlaneGeometry(3000, 3000), std({ map: lavaTex, emissiveMap: lavaTex, emissive: 0xffffff, emissiveIntensity: 1.5, roughness: 0.9 }), -0.5);
    } else flat(new THREE.PlaneGeometry(3000, 3000), std({ color: look.water ?? 0x1a5a80, roughness: 0.06, metalness: 0.85 }), -0.5); // open water
    if (!look.sea && !look.lava) flat(new THREE.CircleGeometry(390, 72), std({ color: look.ground, roughness: look.wet ? 0.35 : 0.9, metalness: look.wet ? 0.3 : 0 }), -0.08);
  }

  // the road
  const rs = roadSurface(look.wet, size);
  const strip = (a, b, y, vScale) => {
    const pos = [], uv = [], idx = [];
    for (let i = 0; i <= tr.N; i++) {
      const l = pointAt(tr, i, a), r = pointAt(tr, i, b);
      pos.push(l.x, y, l.z, r.x, y, r.z);
      uv.push(0, (i * tr.step) / vScale, 1, (i * tr.step) / vScale);
      if (i < tr.N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    if (g.attributes.normal.getY(0) < 0) {
      for (let k = 0; k < idx.length; k += 3) { const t = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = t; }
      g.setIndex(idx);
      g.computeVertexNormals();
    }
    return g;
  };
  const roadMesh = keep(new THREE.Mesh(strip(-HALF_W, HALF_W, 0.02, 14), std({ map: rs.map, roughnessMap: rs.rough, roughness: 1, metalness: look.wet ? 0.55 : 0.05, envMapIntensity: look.wet ? 1.8 : 0.6 })));
  // kerbs and pavements
  const kerb = canvasTex(32, 64, (g) => { g.fillStyle = '#d8241a'; g.fillRect(0, 0, 32, 32); g.fillStyle = '#f4f2ea'; g.fillRect(0, 32, 32, 32); });
  const pave = canvasTex(128, 128, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const v = 150 + rnd(x, y) * 50; g.fillStyle = `rgb(${v},${v * 0.92},${v * 0.84})`; g.fillRect(x * 32, y * 32, 31, 31); } });
  for (const [a, b] of [[HALF_W, HALF_W + 0.9], [-HALF_W - 0.9, -HALF_W]]) keep(new THREE.Mesh(strip(a, b, 0.035, 4), std({ map: kerb, roughness: 0.6 })));
  for (const [a, b] of [[HALF_W + 0.9, WALL + 3], [-WALL - 3, -HALF_W - 0.9]]) keep(new THREE.Mesh(strip(a, b, 0.012, 3.5), std({ map: pave, roughness: look.wet ? 0.3 : 0.9, metalness: look.wet ? 0.3 : 0 })));
  // beside the sea the land is only a promenade: the water shows on both sides of the circuit
  if (look.sea) {
    const land = std({ color: look.ground, roughness: look.wet ? 0.35 : 0.9, metalness: look.wet ? 0.3 : 0 });
    for (const [a, b] of sideOut > 0 ? [[WALL + 3, WALL + 8], [-WALL - 40, -WALL - 3]] : [[WALL + 3, WALL + 40], [-WALL - 8, -WALL - 3]]) keep(new THREE.Mesh(strip(a, b, -0.03, 10), land));
  }
  // a low guard rail where the soft barrier is
  const railMat = std({ color: 0xd8dce4, roughness: 0.25, metalness: 0.9 });
  const rail = [], posts = [];
  for (let i = 0; i < tr.N; i += Math.max(1, Math.round(3 / tr.step))) {
    for (const side of [-1, 1]) {
      const p = pointAt(tr, i, side * (WALL + 0.3));
      rail.push([p.x, 0.66, p.z, 1, 1, 3.2, p.a, 1]);
      posts.push([p.x, 0.33, p.z, 1, 1, 1, p.a, 1]);
    }
  }
  scatter(scene, new THREE.BoxGeometry(0.07, 0.16, 1), railMat, rail, cells, false);
  scatter(scene, new THREE.BoxGeometry(0.09, 0.66, 0.09), railMat, posts, cells, false);

  const samples = [];
  for (let i = 0; i < tr.N; i += 4) { const p = pointAt(tr, i, 0); samples.push(p.x, p.z); }
  const clear = (x, z, r) => {
    const d = (WALL + 3 + r) ** 2;
    for (let i = 0; i < samples.length; i += 2) { const dx = samples[i] - x, dz = samples[i + 1] - z; if (dx * dx + dz * dz < d) return false; }
    return true;
  };
  const every = (m) => Math.max(1, Math.round(m / tr.step));

  if (look.lamps) {
    const post = [], arm = [], glow = [], bulbs = [], streaks = [];
    const gap = every(24 / Math.min(1.3, look.lamps));
    for (let i = 0; i < tr.N; i += gap) {
      const side = Math.round(i / gap) % 2 ? 1 : -1;
      const p = pointAt(tr, i, side * (WALL + 1.2));
      const q = pointAt(tr, i, side * (WALL - 0.3));
      post.push([p.x, 2.6, p.z, 1, 1, 1, p.a, 1]);
      arm.push([(p.x + q.x) / 2, 5.15, (p.z + q.z) / 2, 1.6, 1, 1, p.a, 1]);
      glow.push([q.x, 5.0, q.z, 1, 1, 1, 0, 1]);
      if (look.wet) { const r = pointAt(tr, i, side * (HALF_W - 1.6)); streaks.push([r.x, 0.045, r.z, 1, 1, 1, r.a, 1]); }
    }
    // a string of little bulbs sagging across the road
    for (let i = gap >> 1; i < tr.N; i += gap * 2) {
      for (let k = 0; k <= 16; k++) {
        const u = k / 16;
        const p = pointAt(tr, i, (u * 2 - 1) * (WALL + 1.2));
        bulbs.push([p.x, 5.3 - Math.sin(u * Math.PI) * 1.0, p.z, 1, 1, 1, 0, 1]);
      }
    }
    scatter(scene, new THREE.CylinderGeometry(0.07, 0.12, 5.2, 8), std({ color: 0x23252e, roughness: 0.4, metalness: 0.8 }), post, cells, false);
    scatter(scene, new THREE.BoxGeometry(1, 0.08, 0.08), std({ color: 0x23252e, roughness: 0.4, metalness: 0.8 }), arm, cells, false);
    scatter(scene, new THREE.SphereGeometry(0.24, 12, 10), std({ color: 0xffe0a0, emissive: 0xffb850, emissiveIntensity: 5 }), glow, cells, false);
    scatter(scene, new THREE.SphereGeometry(0.075, 6, 5), std({ color: 0xffd890, emissive: 0xffc060, emissiveIntensity: 4 }), bulbs, cells, false);
    if (streaks.length) {
      const st = canvasTex(32, 128, (g, w, h) => {
        const grd = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
        grd.addColorStop(0, 'rgba(255,200,120,1)'); grd.addColorStop(1, 'rgba(255,160,60,0)');
        g.translate(w / 2, h / 2); g.scale(1, h / w); g.translate(-w / 2, -h / 2);
        g.fillStyle = grd; g.fillRect(0, 0, w, w * 4);
      });
      const sg = new THREE.PlaneGeometry(1.3, 9).rotateX(-Math.PI / 2);
      scatter(scene, sg, new THREE.MeshBasicMaterial({ map: st, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.4 }), streaks, cells, false);
    }
  }

  if (look.palms) {
    const { trunk, fronds } = palmGeometry(lite);
    const crown = merge(fronds);
    const items = [];
    for (let i = 3; i < tr.N; i += every(look.sea ? 9 : 13)) {
      for (const side of [-1, 1]) {
        if (rnd(i, side + 21) > 0.62 * look.palms) continue;
        const s = 0.95 + rnd(i, side + 22) * 0.45;
        const p = pointAt(tr, i, side * (WALL + 2.2 + rnd(side, i) * 2.5));
        items.push([p.x, 0, p.z, s, s, s, rnd(i, 24) * 6, 1]);
      }
    }
    scatter(scene, trunk, std({ color: 0x7a5236, roughness: 0.95 }), items, cells, true);
    scatter(scene, crown, std({ color: 0x2f7a30, roughness: 0.6, side: THREE.DoubleSide, emissive: 0x08200a }), items, cells, true);
  }

  if (look.city) {
    const walls = ['#e8d4b4', '#c8d0da', '#d8a890', '#b8c4a8', '#e0c8d0'];
    const neon = look.neon ? ['#ff3aa8', '#2ae8ff', '#ffd23a', '#6aff7a', '#b06aff'] : [];
    const lit = look.lit ? 0.65 : 0.4;
    const protos = walls.map((w, n) => {
      const f = facade(w, lit, neon[n]);
      const h = 14 + (n % 3) * 6;
      const g = new THREE.BoxGeometry(12, h, 10);
      g.translate(0, h / 2, 0);
      const side = std({ map: f.map, emissiveMap: f.glow, emissive: 0xffffff, emissiveIntensity: look.lit ?? 1.1, roughness: 0.75 });
      const roof = std({ color: 0x6a5a50, roughness: 0.9 });
      return { g, mats: [side, side, roof, roof, side, side], items: [] };
    });
    for (let i = 0; i < tr.N; i += every(15)) {
      for (const side of [sideOut, -sideOut]) {
        if (side === sideOut && look.sea) continue; // that side looks over the water
        if (rnd(i, side + 41) > 0.8 * look.city) continue;
        const far = WALL + 13 + rnd(i, side + 42) * 22;
        const p = pointAt(tr, i, side * far);
        if (!clear(p.x, p.z, 6)) continue;
        const s = 0.8 + rnd(side, i + 43) * 0.45;
        protos[Math.floor(rnd(i, side + 44) * 5)].items.push([p.x, 0, p.z, 1, s, 1, p.a + Math.PI / 2, 1]);
      }
    }
    for (const q of protos) scatter(scene, q.g, q.mats, q.items, cells, false);
    if (look.neon) { // shop signs in Arabic along the barriers, and their colour smeared on the wet road
      const SIGNS = [['كشري التحرير', '#ff4a8a'], ['عصير قصب', '#5aff7a'], ['فول وطعمية', '#ffd23a'], ['قهوة البلد', '#4ad8ff'], ['مكتبة النور', '#c88aff'], ['حلواني مصر', '#ff8a3a']];
      const plane = new THREE.PlaneGeometry(7, 2);
      const soft = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
      const signs = SIGNS.map(() => []); const smears = SIGNS.map(() => []);
      for (let i = 6, k = 0; i < tr.N; i += every(22), k++) {
        const side = k % 2 ? 1 : -1;
        const p = pointAt(tr, i, side * (WALL + 3.2));
        const r = pointAt(tr, i, side * (HALF_W - 1.8));
        signs[k % SIGNS.length].push([p.x, 3.4, p.z, 1, 1, 1, p.a + Math.PI + side * 0.9, 1]);
        smears[k % SIGNS.length].push([r.x, 0.05, r.z, 1, 1, 1, r.a, 1]);
      }
      SIGNS.forEach(([name, color], n) => {
        const t = canvasTex(512, 144, (g, w, h) => {
          g.fillStyle = '#120c22'; g.fillRect(0, 0, w, h);
          g.strokeStyle = color; g.lineWidth = 9; g.strokeRect(9, 9, w - 18, h - 18);
          g.fillStyle = color; g.shadowColor = color; g.shadowBlur = 22;
          g.font = "900 70px Tajawal, 'Segoe UI', sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
          g.fillText(name, w / 2, h / 2 + 4);
        });
        scatter(scene, plane, new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }), signs[n], cells, false);
        scatter(scene, new THREE.PlaneGeometry(2.4, 10).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: soft, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.32 }), smears[n], cells, false);
      });
    }
  }

  if (look.mountains) {
    const t = strata(look.mountains[0], look.mountains[1], size);
    const mm = std({ map: t.map, normalMap: t.normalMap, roughness: 0.95 });
    const variants = [0, 1, 2].map((n) => mesaGeometry(n + 3, { segs: lite ? 22 : 36, rings: lite ? 9 : 16, taper: 0.8, rough: 0.3 }));
    const items = [[], [], []];
    for (let i = 0; i < tr.N; i += every(34)) {
      const r = 30 + rnd(i, 51) * 50;
      const p = pointAt(tr, i, -sideOut * (WALL + 40 + r + rnd(i, 52) * 120));
      if (clear(p.x, p.z, r * 1.2)) items[i % 3].push([p.x, -1, p.z, r, 25 + rnd(i, 53) * 45, r, i, 0.9 + rnd(i, 54) * 0.2]);
    }
    for (let k = 0; k < 16; k++) { // the range beyond the circuit, all the way round
      const a = (k / 16) * Math.PI * 2;
      const r = 60 + rnd(k, 55) * 50;
      items[k % 3].push([cx + Math.cos(a) * 430, -1, cz + Math.sin(a) * 430, r, 60 + rnd(k, 56) * 60, r, k, 1]);
    }
    variants.forEach((g, n) => scatter(scene, g, mm, items[n], cells, false));
  }

  if (look.pyramids) {
    const t = strata(0xe0bc84, 0xb08650, size);
    for (const tx of [t.map, t.normalMap]) tx.repeat.set(4, 8);
    const pm = std({ map: t.map, normalMap: t.normalMap, roughness: 0.95, flatShading: true });
    [[0.4, 330, 150], [1.5, 380, 115], [2.5, 400, 85], [4.3, 350, 130], [5.4, 390, 95]].slice(0, look.pyramids < 1 ? 3 : 5).forEach(([a, r, h]) => {
      const m = new THREE.Mesh(new THREE.ConeGeometry(h * 0.92, h, 4, 1), pm);
      m.position.set(cx + Math.cos(a) * r, h / 2 - 1, cz + Math.sin(a) * r);
      m.userData.keep = true;
      scene.add(m);
    });
  }

  if (look.pyramids >= 1) { // one more pair straight ahead of the start, where the child is looking
    const p = pointAt(tr, 0, 0);
    const pm = new THREE.MeshStandardMaterial({ color: 0xc89a64, roughness: 0.95, flatShading: true });
    for (const [side, far, h] of [[-90, 520, 130], [110, 600, 95]]) {
      const x = p.x + Math.sin(p.a) * far + Math.cos(p.a) * side, z = p.z + Math.cos(p.a) * far - Math.sin(p.a) * side;
      if (!clear(x, z, h)) continue;
      const m = new THREE.Mesh(new THREE.ConeGeometry(h * 0.92, h, 4, 1), pm);
      m.position.set(x, h / 2 - 1, z);
      m.userData.keep = true;
      scene.add(m);
    }
  }

  let embers = null;
  if (look.lava) {
    // the burning mountain straight ahead of the start: a truncated cone, glowing crater, lava running down it
    const p = pointAt(tr, 0, 0);
    const x = cx + Math.sin(p.a) * 660, z = cz + Math.cos(p.a) * 660;
    const rock = new THREE.MeshBasicMaterial({ color: 0x241a1e, fog: false }); // a black shape against the glow
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(46, 260, 190, 18, 5), rock);
    cone.position.set(x, 92, z); cone.userData.keep = true; scene.add(cone);
    const fire = new THREE.MeshBasicMaterial({ color: 0xff6a14, fog: false });
    const crater = new THREE.Mesh(new THREE.CylinderGeometry(44, 46, 6, 18), fire);
    crater.position.set(x, 189, z); crater.userData.keep = true; scene.add(crater);
    for (let k = 0; k < 9; k++) { // thin crooked streams, each running down the slope in short turns
      let a = k * 0.72 + 0.3, from = 0;
      const to = 0.35 + rnd(k, 81) * 0.6;
      const at = (t, ang) => new THREE.Vector3(x + Math.sin(ang) * (47 + 214 * t), 187 - 190 * t, z + Math.cos(ang) * (47 + 214 * t));
      let top = at(0, a);
      for (let n = 1; n <= 6; n++) {
        from = (to * n) / 6; a += (rnd(k, n + 82) - 0.5) * 0.22;
        const end = at(from, a), r = 2.6 - n * 0.3;
        const run = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.3, top.distanceTo(end), 4), fire);
        run.position.copy(top).lerp(end, 0.5);
        run.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().sub(end).normalize());
        run.userData.keep = true; scene.add(run);
        top = end;
      }
    }
    const glowTex = canvasTex(128, 128, (g) => { const k = g.createRadialGradient(64, 64, 4, 64, 64, 64); k.addColorStop(0, 'rgba(255,170,70,1)'); k.addColorStop(1, 'rgba(255,60,0,0)'); g.fillStyle = k; g.fillRect(0, 0, 128, 128); });
    for (const [s, y] of [[300, 215], [200, 270], [150, 330]]) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0.75 }));
      sp.position.set(x, y, z); sp.scale.set(s, s * 0.8, 1); sp.userData.keep = true; scene.add(sp);
    }
    const n = lite ? 140 : 340, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) pos.set([(rnd(i, 91) - 0.5) * 44, rnd(i, 92) * 11, (rnd(i, 93) - 0.5) * 60], i * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    embers = new THREE.Group(); embers.userData.keep = true;
    for (const dy of [0, 11]) { const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xff9a30, size: 0.14, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); pts.position.y = dy - 11; pts.frustumCulled = false; embers.add(pts); }
    scene.add(embers);
  }

  if (look.columns) {
    const t = strata(0xe8c490, 0xb4885a, 256);
    const stone = std({ map: t.map, normalMap: t.normalMap, roughness: 0.9 });
    const col = [], cap = [], obelisk = [];
    for (let i = 0; i < tr.N; i += every(11)) {
      for (const side of [-1, 1]) {
        const block = Math.floor((i * tr.step) / 160) % 2; // rows of columns, then a stretch of obelisks
        const p = pointAt(tr, i, side * (WALL + 6));
        if (!clear(p.x, p.z, 1)) continue;
        if (block === 0) { col.push([p.x, 3.6, p.z, 1, 1, 1, rnd(i, side) * 6, 1]); cap.push([p.x, 7.55, p.z, 1, 1, 1, p.a, 1]); }
        else if (i % every(33) < every(11)) obelisk.push([p.x, 5.5, p.z, 1, 1, 1, p.a + Math.PI / 4, 1]);
      }
    }
    scatter(scene, new THREE.CylinderGeometry(0.85, 1.05, 7.2, 14, 4), stone, col, cells, true);
    scatter(scene, new THREE.CylinderGeometry(1.35, 0.85, 0.8, 14), stone, cap, cells, false);
    scatter(scene, new THREE.CylinderGeometry(0.35, 0.95, 11, 4), stone, obelisk, cells, true);
  }

  let rain = null;
  if (look.rain) {
    const n = lite ? 350 : 900;
    const pos = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) {
      const x = (rnd(i, 1) - 0.5) * 34, y = rnd(i, 2) * 16, z = (rnd(i, 3) - 0.5) * 34;
      pos.set([x, y, z, x + 0.03, y - 0.55, z], i * 6);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    rain = new THREE.Group();
    for (const dy of [0, 16]) {
      const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xaac4ff, transparent: true, opacity: 0.42, depthWrite: false }));
      l.position.y = dy;
      l.frustumCulled = false;
      rain.add(l);
    }
    rain.userData.keep = true;
    scene.add(rain);
  }

  // wet nights: the road really mirrors what stands beside it (an upside-down twin under a see-through road)
  if (look.wet > 0.4 && !lite) {
    const twins = new THREE.Group(); twins.scale.y = -1;
    for (const o of [...scene.children]) {
      if (o.isMesh && o.rotation.x < -1.5 && o.position.y < 0) { o.material.depthWrite = false; o.renderOrder = -5; continue; }
      if (!o.isInstancedMesh) continue;
      o.geometry.computeBoundingBox();
      if (o.geometry.boundingBox.max.y < 0.2) continue; // flat decals stay where they are
      const twin = o.clone();
      twin.frustumCulled = false; twin.castShadow = false; twin.receiveShadow = false;
      twins.add(twin);
    }
    scene.add(twins);
    roadMesh.material.transparent = true;
    roadMesh.material.opacity = 0.72;
    roadMesh.renderOrder = -1;
  }

  return {
    look,
    sky,
    sun,
    update(camera, player, time) {
      sky.follow(camera);
      sun.follow(player.x, player.z);
      cullCells(cells, camera, look.fog[1] + 60);
      if (rain) rain.position.set(camera.position.x, -((time * 17) % 16), camera.position.z);
      if (embers) embers.position.set(camera.position.x, (time * 1.6) % 11, camera.position.z);
    },
    dispose() { env.dispose(); },
  };
}
