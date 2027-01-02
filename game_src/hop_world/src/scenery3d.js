// The land behind the level as a real 3D place seen in perspective: sky, sun, hazy mountains, hills, fields, a river,
// trees, houses, landmarks, drifting clouds and birds. The camera slides along it, so near things pass faster than far
// ones. Everything is repeated along the way (each group wraps by its own period), so it never runs out.
import * as THREE from 'three';
import { makeLandmarks } from './landmarks3d.js';

// one Egyptian landmark comes round every STRIDE units; trees and houses leave that stretch open
const STRIDE = 210; const AHEAD = 10;
// places that sit at the water's edge keep the river clear of boats; halls hide the countryside
const INDOOR = ['tut', 'treasure'];

const hash = (n) => { const v = Math.sin(n * 91.7 + 47.3) * 43758.5453; return v - Math.floor(v); };

const LOOKS = {
  hills: { sky: ['#2f8fe8', '#8fd0ff', '#fff0d0'], fog: '#e4ecdc', land: ['#6cbf4a', '#8fd052', '#e8c878', '#4fa848'], hill: ['#e0bc78', '#d0a860', '#e8c888'], peak: ['#c89860', '#e8c890'], water: '#2a98d0', tree: 'palm', extra: ['house', 'boat'] },
  nile: { sky: ['#2aa0e0', '#90e0f0', '#fff4d8'], fog: '#d8ecea', land: ['#5cbc4c', '#90cc50', '#e0c870', '#3f9e44'], hill: ['#e0bc78', '#d0a860', '#e8c888'], peak: ['#c89860', '#e8c890'], water: '#1f8fc8', tree: 'palm', extra: ['house', 'boat', 'pyramid'] },
  desert: { sky: ['#e8803a', '#ffb868', '#ffe8b8'], fog: '#f4d4a0', land: ['#e8c070', '#f0d088', '#d8a858', '#e0b868'], hill: ['#e4b468', '#d49c50', '#eec480'], peak: ['#b87850', '#e0a870'], water: '#2aa8b8', tree: 'palm', extra: ['pyramid', 'rock'] },
  snow: { sky: ['#3a80d0', '#a0d0f8', '#fff4e4'], fog: '#ecdcd0', land: ['#e0b888', '#d0a070', '#ecc8a0', '#b89068'], hill: ['#c88868', '#b87458', '#d89878'], peak: ['#a86050', '#d8a088'], water: '#48b0d8', tree: 'pine', extra: ['rock'] },
  temple: { sky: ['#d86a4a', '#f8a868', '#fff0c8'], fog: '#f0cca0', land: ['#d8b070', '#e8c888', '#c09858', '#7ca850'], hill: ['#c8985c', '#b48048', '#d8a870'], peak: ['#a86848', '#d89870'], water: '#2a90a8', tree: 'palm', extra: ['pyramid', 'column'] },
  shore: { sky: ['#1f86e0', '#7cc8f8', '#f0fcff'], fog: '#c4e4f4', land: ['#f0dca0', '#f8e8b8', '#e0c888', '#d8bc78'], hill: ['#e8d498', '#d8c080', '#f0dca8'], peak: ['#5878a8', '#a8c0e0'], water: '#1478c8', tree: 'palm', extra: ['sea', 'boat', 'light'] },
  oasis: { sky: ['#2fb0b8', '#98e4d0', '#fffae0'], fog: '#d8f0dc', land: ['#e8c478', '#6cc050', '#f0d08c', '#50a848'], hill: ['#e0b870', '#ecc880', '#d0a458'], peak: ['#b08860', '#e0c090'], water: '#24b0c0', tree: 'palm', extra: ['house', 'boat'] },
  cave: { sky: ['#0a0620', '#241650', '#4a2a78'], fog: '#2a1c50', land: ['#3a2c6a', '#453478', '#30245a', '#4e3a80'], hill: ['#4a3884', '#3a2c6c', '#584494'], peak: ['#241a4a', '#5a48a0'], water: '#2ad0d8', tree: 'crystal', extra: ['stalactite'] },
  hall: { sky: ['#1a0c04', '#5a3010', '#b87830'], fog: '#6a3c14', land: ['#b88848', '#a87838', '#c89858', '#986828'], hill: ['#8a5a28', '#7a4a1c', '#9a6a34'], peak: ['#3a2008', '#6a4018'], water: '#1a8a98', tree: 'palm', extra: [] },
};

/** A cone with uneven sides; colours go from rock to snow towards the top. */
function peakGeo(rock, cap) {
  const g = new THREE.ConeGeometry(1, 1, 11, 6, true);
  const p = g.attributes.position; const colors = []; const a = new THREE.Color(rock); const b = new THREE.Color(cap); const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) + 0.5;
    const k = y > 0.98 ? 1 : 1 + (hash(Math.round(p.getX(i) * 40) + Math.round(p.getZ(i) * 40) * 7 + Math.round(y * 20) * 13) - 0.5) * 0.5;
    p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k);
    c.copy(y > 0.66 + (hash(i * 3) - 0.5) * 0.18 ? b : a).offsetHSL(0, 0, (hash(i) - 0.5) * 0.07);
    colors.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3)); g.computeVertexNormals();
  return g;
}
function lumpGeo(detail, rough) {
  const g = new THREE.IcosahedronGeometry(1, detail); const p = g.attributes.position; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.multiplyScalar(1 + (hash(Math.round(v.x * 31) + Math.round(v.y * 31) * 57 + Math.round(v.z * 31) * 131) - 0.5) * rough);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function makeScenery() {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45.24, 1, 1, 2000);
  camera.position.set(0, 10, 0);
  const hemi = new THREE.HemisphereLight('#ffffff', '#6a7a4a', 1.7);
  const sun = new THREE.DirectionalLight('#fff0cc', 1.9); sun.position.set(-1, 1.2, 0.6);
  scene.add(hemi, sun);

  const marks = makeLandmarks();
  let world = null; let land = null; let items = []; let movers = []; let owned = [];
  const m4 = new THREE.Matrix4(); const q = new THREE.Quaternion(); const e = new THREE.Euler(); const p3 = new THREE.Vector3(); const s3 = new THREE.Vector3();

  const GEO = {
    ball: lumpGeo(2, 0.22), smooth: new THREE.SphereGeometry(1, 16, 12), dome: new THREE.SphereGeometry(1, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(1, 1, 1, 10), trunk: new THREE.CylinderGeometry(0.7, 1, 1, 8),
    cone: new THREE.ConeGeometry(1, 1, 9), pyramid: new THREE.ConeGeometry(1, 1, 4), roof: new THREE.ConeGeometry(0.82, 1, 4), crystal: new THREE.OctahedronGeometry(1),
  };

  function clear() {
    if (!land) return;
    scene.remove(land); owned.forEach((o) => o.dispose()); owned = [];
    land.traverse((o) => { if (o.isInstancedMesh) o.dispose(); });
    land = null; items = []; movers = []; marks.dispose();
  }

  function build(name, place) {
    clear();
    const indoor = INDOOR.includes(place);
    const L = LOOKS[name] || LOOKS.hills;
    if (indoor) name = 'cave';
    land = new THREE.Group(); scene.add(land);
    const own = (x) => { owned.push(x); return x; };
    // the sky with the sun (or the moon's glow in the cave)
    scene.background = own(canvasTex(256, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h * 0.62); g.addColorStop(0, L.sky[0]); g.addColorStop(0.6, L.sky[1]); g.addColorStop(1, L.sky[2]);
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      const s = c.createRadialGradient(w * 0.74, h * 0.14, 2, w * 0.74, h * 0.14, w * 0.34);
      s.addColorStop(0, name === 'cave' ? 'rgba(255,190,90,.8)' : 'rgba(255,255,235,1)'); s.addColorStop(0.1, name === 'cave' ? 'rgba(255,150,50,.4)' : 'rgba(255,244,190,.75)'); s.addColorStop(1, 'rgba(255,230,160,0)');
      c.fillStyle = s; c.fillRect(0, 0, w, h);
    }));
    scene.fog = new THREE.Fog(new THREE.Color(L.fog), 90, 620);
    hemi.color.set(name === 'cave' ? '#ffd8a0' : '#ffffff'); hemi.groundColor.set(L.land[3]);

    // the fields: patches of crops and sand, furrows and paths
    const fields = own(canvasTex(512, 512, (c, w, h) => {
      c.fillStyle = L.land[0]; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) {
        const x = hash(i) * w; const y = hash(i + 70) * h; const pw = 40 + hash(i + 3) * 90; const ph = 30 + hash(i + 5) * 70;
        c.fillStyle = L.land[i % 4]; c.fillRect(x, y, pw, ph); c.fillRect(x - w, y, pw, ph); c.fillRect(x, y - h, pw, ph);
        if (i % 3 === 0) { c.fillStyle = 'rgba(0,0,0,.08)'; for (let k = 6; k < ph; k += 9) c.fillRect(x, y + k, pw, 2.5); }
      }
      for (let i = 0; i < 2600; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,220,.14)' : 'rgba(0,40,0,.1)'; c.fillRect(hash(i * 3) * w, hash(i * 7) * h, 2, 2); }
    }));
    fields.wrapS = fields.wrapT = THREE.RepeatWrapping; fields.repeat.set(16, 8);
    const flat = (w, d, m, z, y = 0) => { const o = new THREE.Mesh(own(new THREE.PlaneGeometry(w, d)), own(m)); o.rotation.x = -Math.PI / 2; o.position.set(0, y, z); land.add(o); return o; };
    const ground = flat(1600, 800, new THREE.MeshLambertMaterial({ map: fields }), -400);
    // the river near by (it shows through the pits), or the open sea
    const ripples = own(canvasTex(256, 128, (c, w, h) => {
      c.fillStyle = L.water; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 130; i++) { c.fillStyle = i % 3 ? 'rgba(255,255,255,.28)' : 'rgba(0,30,90,.18)'; const x = hash(i) * w; const y = hash(i * 5) * h; c.beginPath(); c.ellipse(x, y, 4 + hash(i * 9) * 14, 1.4, 0, 0, 6.3); c.fill(); }
    }));
    ripples.wrapS = ripples.wrapT = THREE.RepeatWrapping; ripples.repeat.set(30, 1);
    const sea = L.extra.includes('sea');
    const river = flat(1600, sea ? 380 : 27, new THREE.MeshStandardMaterial({ map: ripples, roughness: 0.25, metalness: 0.15, emissive: new THREE.Color(L.water), emissiveIntensity: name === 'cave' ? 0.6 : 0.12 }), sea ? -206 : -31, 0.06);
    flat(1600, 2.4, new THREE.MeshLambertMaterial({ color: L.land[2] }), -44.8, 0.09);
    flat(1600, 2.4, new THREE.MeshLambertMaterial({ color: L.land[2] }), -17, 0.09);

    // every scattered thing: one instanced mesh per shape, each part remembering its group's place and period
    const parts = {};
    const part = (geo, color, gx, period, dx, y, z, sx, sy = sx, sz = sx, rz = 0, ry = 0, drift = 0) => { (parts[geo] ||= []).push({ color, gx, period, dx, y, z, sx, sy, sz, rz, ry, drift }); };
    let n = 0; const R = () => hash(n++);

    const open = (gx, P, half) => { const m = (((gx - AHEAD) % STRIDE) + STRIDE) % STRIDE; return P % STRIDE === 0 && (m < half || m > STRIDE - half); };
    const tree = (gx, P, z, s, kind) => {
      if (indoor || open(gx, P, 38)) return;
      if (kind === 'palm') {
        const lean = (R() - 0.5) * 0.25;
        part('trunk', '#9a6a36', gx, P, 0, 3.2 * s, z, 0.42 * s, 6.4 * s, 0.42 * s, lean);
        const tx = -Math.sin(lean) * 3.2 * s;
        for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; part('smooth', k % 2 ? '#3a9a3c' : '#4cb048', gx, P, tx + Math.cos(a) * 1.7 * s, 6.4 * s - 0.35 * s, z + Math.sin(a) * 1.4 * s, 2 * s, 0.18 * s, 0.55 * s, -Math.cos(a) * 0.35, -a); }
        for (const d of [-0.35, 0.35]) part('smooth', '#a8621c', gx, P, tx + d * s, 5.9 * s, z + 0.6 * s, 0.34 * s);
      } else if (kind === 'pine') {
        part('trunk', '#6a4a30', gx, P, 0, 0.8 * s, z, 0.4 * s, 1.6 * s, 0.4 * s);
        for (let k = 0; k < 3; k++) { part('cone', '#2e6a52', gx, P, 0, (2.3 + k * 1.5) * s, z, (2.1 - k * 0.5) * s, 2.4 * s, (2.1 - k * 0.5) * s); part('cone', '#f4fbff', gx, P, 0, (3.0 + k * 1.5) * s, z, (1.2 - k * 0.3) * s, 1.0 * s, (1.2 - k * 0.3) * s); }
      } else if (kind === 'crystal') {
        const col = ['#6ae0ff', '#c88aff', '#ff8ad8', '#8affc0'][Math.floor(R() * 4)];
        for (const [dx, h, a] of [[0, 3.4, 0], [-1.1, 2, 0.4], [1.1, 2.3, -0.35]]) part('crystal', col, gx, P, dx * s, h * 0.6 * s, z, 0.7 * s, h * s, 0.7 * s, a);
      } else {
        part('trunk', '#8a5a34', gx, P, 0, 1.3 * s, z, 0.45 * s, 2.6 * s, 0.45 * s);
        const col = ['#3f9a3a', '#55b040', '#6fbc3a', '#358c46'][Math.floor(R() * 4)];
        part('ball', col, gx, P, 0, 3.9 * s, z, 2.1 * s, 2 * s, 2.1 * s); part('ball', col, gx, P, -1.4 * s, 3.1 * s, z + 0.4, 1.4 * s); part('ball', col, gx, P, 1.5 * s, 3.3 * s, z - 0.3, 1.5 * s);
      }
    };
    // near bank of the far side, then groves further out
    for (let i = 0; i < 38; i++) { const gx = i * 5.4 + R() * 4; tree(gx, 210, -48 - R() * 22, 0.75 + R() * 0.55, L.tree); }
    for (let i = 0; i < 74; i++) { const gx = i * 5.6 + R() * 5; if (sea) tree(gx, 420, -46 - R() * 10, 0.6 + R() * 0.4, L.tree); else tree(gx, 420, -85 - R() * 70, 0.9 + R() * 0.8, L.tree); }
    // bushes, reeds and flowers along the water
    for (let i = 0; i < 70; i++) {
      const gx = i * 3.6 + R() * 3; const z = -46 - R() * 3;
      part('ball', L.hill[i % 3], gx, 252, 0, 0.5, z, 0.9 + R(), 0.6 + R() * 0.6, 0.9);
      if (name !== 'snow' && name !== 'cave' && i % 2) for (let k = 0; k < 4; k++) part('smooth', ['#ff5a8a', '#ffd23a', '#ffffff', '#ff8a3a'][(i + k) % 4], gx, 252, (R() - 0.5) * 2.4, 0.9 + R() * 0.6, z + 1, 0.22);
    }
    // rolling hills behind
    if (!sea) {
      for (let i = 0; i < 16; i++) part('dome', L.hill[i % 3], i * 44 + R() * 20, 704, 0, -1, -190 - R() * 45, 30 + R() * 26, 13 + R() * 17, 24);
      for (let i = 0; i < 13; i++) part('dome', L.hill[(i + 1) % 3], i * 72 + R() * 30, 936, 0, -2, -285 - R() * 55, 52 + R() * 34, 25 + R() * 24, 40);
    }
    // the mountains on the horizon
    const peaks = [];
    for (let i = 0; i < 20; i++) peaks.push({ gx: i * 84 + R() * 40, z: -420 - R() * 90, w: 55 + R() * 55, h: 55 + R() * 75 });
    const peakMesh = new THREE.InstancedMesh(own(peakGeo(L.peak[0], L.peak[1])), own(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })), peaks.length);
    peakMesh.frustumCulled = false; land.add(peakMesh);

    // villages, landmarks and what floats
    for (const kind of L.extra) {
      if (indoor && kind !== 'stalactite') continue;
      if (kind === 'house') for (let i = 0; i < 11; i++) {
        const gx = i * 38 + R() * 14; if (open(gx, 420, 48)) continue; const z = -62 - R() * 28; const s = 1 + R() * 0.5; const wall = name === 'nile' || name === 'oasis' ? ['#f4dcae', '#ffffff', '#f0b878'][i % 3] : ['#fff4e0', '#f4d8b0', '#e8f0f8'][i % 3]; const roof = name === 'snow' ? '#ffffff' : ['#d8543a', '#a8402c', '#3a8aa8'][i % 3];
        part('box', wall, gx, 420, 0, 1.6 * s, z, 4 * s, 3.2 * s, 3.2 * s);
        if (name === 'nile' || name === 'oasis') part('dome', i % 2 ? '#ffffff' : '#3a9ac8', gx, 420, 0, 3.2 * s, z, 1.6 * s, 1.4 * s, 1.6 * s);
        else part('roof', roof, gx, 420, 0, 4.4 * s, z, 3.6 * s, 2.4 * s, 3 * s, 0, Math.PI / 4);
        part('box', '#8a4a24', gx, 420, -0.7 * s, 1 * s, z + 1.62 * s, 0.9 * s, 2 * s, 0.1);
        for (const dx of [0.7, 1.5]) part('box', '#6ac8ff', gx, 420, dx * s - 0.2 * s, 1.9 * s, z + 1.62 * s, 0.6 * s, 0.7 * s, 0.1);
      }
      if (kind === 'pyramid' && place !== 'giza' && place !== 'saqqara') for (let i = 0; i < 7; i++) {
        const gx = i * 108 + R() * 40; const z = -170 - R() * 60; const s = 14 + R() * 12;
        part('pyramid', '#e0ac62', gx, 756, 0, s * 0.45, z, s, s * 0.9, s, 0, Math.PI / 4 + 0.25);
        part('pyramid', '#f4d090', gx, 756, 0, s * 0.81, z + 0.4, s * 0.2, s * 0.18, s * 0.2, 0, Math.PI / 4 + 0.25);
      }
      if (kind === 'column') for (let i = 0; i < 6; i++) {
        const gx = i * 62 + R() * 20; const z = -60 - R() * 14;
        for (let k = 0; k < 4; k++) { part('cyl', '#e8c488', gx, 372, k * 3.4, 3.2, z, 0.8, 6.4, 0.8); part('box', '#d8a868', gx, 372, k * 3.4, 6.7, z, 2.2, 0.7, 2.2); }
        part('box', '#c89050', gx, 372, 5.1, 7.4, z, 13, 0.8, 2.4);
      }
      if (kind === 'rock') for (let i = 0; i < 24; i++) part('ball', ['#c88a50', '#b87840', '#d89a5c'][i % 3], i * 19 + R() * 12, 456, 0, 0.8, -55 - R() * 50, 1.4 + R() * 3, 1 + R() * 3.4, 1.6);
      if (kind === 'stalactite') for (let i = 0; i < 40; i++) { const h = 8 + R() * 22; const z = -60 - R() * 120; part('cone', ['#3a2a6a', '#4a3a80', '#2a1e52'][i % 3], i * 10 + R() * 8, 400, 0, 10 + -z * 0.3 - h / 2, z, 2 + R() * 3, h, 2 + R() * 3, Math.PI); }
      if (kind === 'boat') for (let i = 0; i < 7; i++) {
        const gx = i * 44 + R() * 20; const z = -26 - R() * 13; const v = 0.6 + R() * 1.2;
        part('smooth', '#8a4a24', gx, 308, 0, 0.35, z, 3, 0.8, 1, 0, 0, v);
        part('cyl', '#5a3418', gx, 308, 0, 3.4, z, 0.14, 6, 0.14, 0, 0, v);
        part('cone', i % 2 ? '#ffffff' : '#ffe8c0', gx, 308, 0.9, 3.6, z, 1.9, 5, 0.12, -0.28, 0, v);
      }
      if (kind === 'light') for (let i = 0; i < 3; i++) {
        const gx = i * 190 + 30; const z = -75;
        part('ball', '#8a8a92', gx, 570, 0, 0.6, z, 7, 2.4, 5);
        for (let k = 0; k < 5; k++) part('cyl', k % 2 ? '#e8452a' : '#ffffff', gx, 570, 0, 3 + k * 2.4, z, 1.9 - k * 0.2, 2.4, 1.9 - k * 0.2);
        part('smooth', '#ffe04a', gx, 570, 0, 15.4, z, 1.1); part('cone', '#c8321a', gx, 570, 0, 17.2, z, 1.6, 2, 1.6);
      }
      if (kind === 'mill') for (let i = 0; i < 4; i++) {
        const g = new THREE.Group(); const m = (c) => own(new THREE.MeshLambertMaterial({ color: c }));
        const add = (geo, c, x, y, z, sx, sy, sz, parent = g) => { const o = new THREE.Mesh(GEO[geo], m(c)); o.position.set(x, y, z); o.scale.set(sx, sy, sz); parent.add(o); return o; };
        add('trunk', '#f4e4c8', 0, 5, 0, 3, 10, 3); add('cone', '#b8432c', 0, 11.6, 0, 3, 3.4, 3); add('box', '#7a4020', 0, 1.3, 2.9, 1.4, 2.6, 0.3);
        const sails = new THREE.Group(); sails.position.set(0, 9.4, 3); g.add(sails);
        for (let k = 0; k < 4; k++) { const arm = new THREE.Group(); arm.rotation.z = (k * Math.PI) / 2; sails.add(arm); add('box', '#6a3a1c', 0, 3.6, 0, 0.3, 7.2, 0.2, arm); add('box', '#fff8e8', 0.9, 4.3, 0, 1.5, 5, 0.12, arm); }
        land.add(g); movers.push({ o: g, gx: i * 120 + 40, period: 480, z: -92, y: 0, spin: sails });
      }
    }
    // the level's own Egyptian landmark, standing beyond the river
    const mark = marks.build(place); land.add(mark);
    const flames = []; mark.traverse((o) => { if (o.userData.flame !== undefined) flames.push(o); });
    movers.push({ mark, z: -112, flames });
    // clouds (in the cave: drifting glow motes) and a few birds
    for (let i = 0; i < 16; i++) {
      const gx = i * 55 + R() * 30; const z = -240 - R() * 120; const y = 62 + R() * 62; const s = 5 + R() * 6;
      if (name === 'cave') { part('smooth', ['#ffd868', '#ffa838'][i % 2], gx, 880, 0, y * 0.45, z * 0.4, 0.5, 0.5, 0.5, 0, 0, 3); continue; }
      for (const [dx, dy, r] of [[0, 0, 1.25], [-1.5, -0.25, 0.9], [1.5, -0.2, 1], [0.6, 0.55, 0.8], [-0.7, 0.4, 0.75]]) part('smooth', '#ffffff', gx, 880, dx * s * 1.2, y + dy * s, z, r * s * 1.2, r * s * 0.72, r * s * 0.6, 0, 0, 2.2);
    }
    if (name !== 'cave') for (let i = 0; i < 7; i++) {
      const gx = i * 26 + R() * 12; const y = 34 + R() * 26; const z = -110 - R() * 30;
      for (const s of [-1, 1]) part('box', '#3a3a52', gx, 182, s * 0.62, y, z, 1.4, 0.18, 0.3, s * 0.35, 0, 7);
    }

    const white = new THREE.MeshLambertMaterial({ color: '#ffffff' }); own(white);
    const glow = new THREE.MeshBasicMaterial({ color: '#ffffff' }); own(glow);
    for (const [geo, list] of Object.entries(parts)) {
      const im = new THREE.InstancedMesh(GEO[geo], geo === 'crystal' ? glow : white, list.length);
      im.frustumCulled = false; const c = new THREE.Color();
      list.forEach((it, i) => im.setColorAt(i, c.set(it.color)));
      land.add(im); items.push({ im, list });
    }
    items.push({ peaks, peakMesh });
    movers.push({ flow: ripples, fields, river, ground });
  }

  const wrap = (x, period, cx) => x + Math.round((cx - x) / period) * period;

  return {
    scene, camera,
    draw(v) {
      const { W, H, ts, camX, clock, name, place, horizon } = v;
      if (`${name}|${place}` !== world) { world = `${name}|${place}`; build(name, place); }
      camera.aspect = W / H;
      camera.setViewOffset(W, H, 0, H / 2 - horizon, W, H);
      const f = H * 1.2;
      const cx = (camX * ts * 0.36 * 48) / f; // near trees pass at about a third of the speed of the ground
      camera.position.x = cx;
      for (const it of items) {
        if (it.peakMesh) {
          it.peaks.forEach((k, i) => { m4.compose(p3.set(wrap(k.gx, 1680, cx), k.h / 2 - 3, k.z), q.identity(), s3.set(k.w, k.h, k.w * 0.6)); it.peakMesh.setMatrixAt(i, m4); });
          it.peakMesh.instanceMatrix.needsUpdate = true;
          continue;
        }
        it.list.forEach((k, i) => {
          const gx = wrap(k.gx + k.drift * clock, k.period, cx);
          m4.compose(p3.set(gx + k.dx, k.y + (k.drift && k.z > -50 ? Math.sin(clock * 2 + k.gx) * 0.12 : 0), k.z), q.setFromEuler(e.set(0, k.ry, k.rz)), s3.set(k.sx, k.sy, k.sz));
          it.im.setMatrixAt(i, m4);
        });
        it.im.instanceMatrix.needsUpdate = true;
      }
      for (const mv of movers) {
        if (mv.mark) {
          // shrink it on narrow upright screens so the whole of it is seen
          const fit = Math.min(1.25, Math.max(0.55, (W / H) * 0.75));
          mv.mark.scale.setScalar(fit);
          for (const f of mv.flames) { const k = clock * 11 + f.userData.flame; f.scale.set(1 + Math.sin(k * 1.7) * 0.12, 1 + Math.sin(k) * 0.22 + Math.sin(k * 2.3) * 0.1, 1); f.rotation.z = Math.sin(k * 0.7) * 0.08; }
          mv.mark.position.set(wrap(AHEAD * (W < H ? 0.3 : 1), STRIDE, cx), -1, mv.z);
          continue;
        }
        if (mv.flow) { mv.flow.offset.x = (cx / 1600) * 30 - clock * 0.05; mv.fields.offset.x = (cx / 1600) * 16; mv.river.position.x = cx; mv.ground.position.x = cx; continue; }
        mv.o.position.set(wrap(mv.gx, mv.period, cx), mv.y, mv.z); mv.spin.rotation.z = -clock * 0.8;
      }
    },
    dispose() { clear(); marks.dispose(); Object.values(GEO).forEach((g) => g.dispose()); },
  };
}
