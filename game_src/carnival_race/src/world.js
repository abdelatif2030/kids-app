// The carnival at sunset: sky, water, the glowing road, barriers with bulbs, arches, tunnels, rides and fireworks.
// Static things are merged into a few meshes per material so phones draw them quickly.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mat, glow, glowSprite, glowTexture, ticketTexture, makeHammer, makeSwingBoat, makeTeacup } from './models.js';

/** Many soft glows in one draw: additive points that shrink with distance. */
export function glowPoints(positions, colors, size, opacity = 0.9, map = glowTexture()) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const m = new THREE.PointsMaterial({ size, map, vertexColors: true, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  const pts = new THREE.Points(g, m);
  pts.frustumCulled = false;
  return pts;
}

/** Bakes every mesh under `root` into one mesh per material (sprites are kept as they are). */
export function mergeByMaterial(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map();
  const keep = [];
  root.traverse((o) => {
    if (o.isMesh && !o.userData.noMerge) {
      const g = o.geometry.index ? o.geometry.clone() : o.geometry.clone();
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
      if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
      if (!buckets.has(o.material)) buckets.set(o.material, []);
      buckets.get(o.material).push(g);
    } else if (o.isSprite || (o.isMesh && o.userData.noMerge)) {
      keep.push(o);
    }
  });
  const out = new THREE.Group();
  out.position.copy(root.position);
  out.quaternion.copy(root.quaternion);
  out.scale.copy(root.scale);
  for (const [m, gs] of buckets) {
    const merged = mergeGeometries(gs, false);
    if (merged) out.add(new THREE.Mesh(merged, m));
  }
  for (const k of keep) {
    const w = new THREE.Vector3();
    k.getWorldPosition(w);
    w.applyMatrix4(inv);
    k.removeFromParent();
    k.position.copy(w);
    out.add(k);
  }
  return out;
}

function at(o, x, y, z) {
  o.position.set(x, y, z);
  return o;
}

// ---- Sky ------------------------------------------------------------------------------------------------------

export const SKY = { top: new THREE.Color(0x1d1250), mid: new THREE.Color(0x7b2f8f), horizon: new THREE.Color(0xff9a6b), fog: new THREE.Color(0x8a3f8f) };

// Certification Sweep A: per-track sky/fog/pano variation (code-drawn only, no new image files).
// All 9 tracks shared one sunset sky, and tracks 7-9 reuse pano1/2/3 (also tracks 1-3's skies), so
// several tracks read as the same place. Each track now gets its own sky gradient, fog colour and
// pano tint. One row per track, in TRACKS order; a test pins all 9 triples distinct.
export const TRACK_VARIANTS = [
  { top: 0x1d1250, mid: 0x7b2f8f, horizon: 0xff9a6b, fog: 0x8a3f8f, panoTint: 0xffffff, weather: 'clear' },
  { top: 0x2a1a6a, mid: 0x9a3a7a, horizon: 0xffb36b, fog: 0x9a4a8f, panoTint: 0xffd8f0, weather: 'clear' },
  { top: 0x0a1038, mid: 0x2a3a8f, horizon: 0xff9a8a, fog: 0x3a3a8f, panoTint: 0xc8d8ff, weather: 'stars' },
  { top: 0x3a1a5a, mid: 0xc25a7a, horizon: 0xffd8a0, fog: 0xa85a7a, panoTint: 0xffe0d0, weather: 'clear' },
  { top: 0x0a2a4a, mid: 0x1a7a8a, horizon: 0xffc98a, fog: 0x2a7a8a, panoTint: 0xd0fff0, weather: 'rain' },
  { top: 0x2a4a7a, mid: 0x7ab0d8, horizon: 0xfff0d8, fog: 0x8ab0d8, panoTint: 0xeaf6ff, weather: 'snow' },
  { top: 0x2a0a3a, mid: 0xa82a4a, horizon: 0xffb34a, fog: 0xa83a5a, panoTint: 0xffd8a8, weather: 'petals' },
  { top: 0x1a2a5a, mid: 0xc27a2a, horizon: 0xffe0a0, fog: 0xc28a4a, panoTint: 0xfff0c8, weather: 'clear' },
  { top: 0x0a3a6a, mid: 0x2a9ac2, horizon: 0xffd8b0, fog: 0x3a9ac2, panoTint: 0xd8f8ff, weather: 'rain' },
  { top: 0x3a1a2a, mid: 0xd8963a, horizon: 0xffe0a0, fog: 0xd8a05a, panoTint: 0xfff0c8, weather: 'clear' },
  { top: 0x08243e, mid: 0x1c5a8a, horizon: 0xffca8a, fog: 0x2a5a8a, panoTint: 0xcfe8ff, weather: 'rain' },
  { top: 0x140a2e, mid: 0x3a1a7a, horizon: 0xff9ad0, fog: 0x2a1a5a, panoTint: 0xffd6f4, weather: 'stars' },
  { top: 0x3a2a0a, mid: 0xd8942a, horizon: 0xffe6a8, fog: 0xc88a3a, panoTint: 0xfff2cc, weather: 'clear' },
  { top: 0x0a1a2e, mid: 0x2a2a7a, horizon: 0xffb0c0, fog: 0x3a2a6a, panoTint: 0xffd0e0, weather: 'petals' },
];

export function makeSky() {
  const g = new THREE.Group();
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { top: { value: SKY.top }, mid: { value: SKY.mid }, horizon: { value: SKY.horizon } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 vP; uniform vec3 top; uniform vec3 mid; uniform vec3 horizon;
      void main(){ float h = vP.y; vec3 c = h > 0.18 ? mix(mid, top, smoothstep(0.18, 0.75, h)) : mix(horizon, mid, smoothstep(-0.05, 0.18, h));
        gl_FragColor = vec4(c, 1.0); }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), m);
  dome.renderOrder = -10;
  g.add(dome);
  // sun sinking at the horizon, and the moon already up
  const sun = glowSprite(0xffb36b, 260, 0.9);
  sun.position.set(-300, 40, 700);
  sun.material.fog = false;
  g.add(sun);
  const sunCore = glowSprite(0xfff3bf, 90, 1);
  sunCore.position.copy(sun.position);
  sunCore.material.fog = false;
  g.add(sunCore);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(26, 32), new THREE.MeshBasicMaterial({ color: 0xfff6e0, fog: false }));
  moon.position.set(250, 330, 650);
  moon.lookAt(0, 0, 0);
  g.add(moon);
  // stars
  const n = 500;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const y = 0.25 + Math.random() * 0.75;
    const r = Math.sqrt(1 - y * y);
    pos.set([Math.cos(a) * r * 850, y * 850, Math.sin(a) * r * 850], i * 3);
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.85 })));
  return g;
}

// ---- Road -----------------------------------------------------------------------------------------------------

function roadTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 256, 0);
  grd.addColorStop(0, '#3a2470');
  grd.addColorStop(0.5, '#2a1a58');
  grd.addColorStop(1, '#3a2470');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  // tiny sparkles like a wet, shiny pier at dusk
  for (let i = 0; i < 260; i++) {
    g.fillStyle = `rgba(255,${150 + Math.random() * 100},${200 + Math.random() * 55},${Math.random() * 0.35})`;
    g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  // edge lines and the dashed centre line, painted into the texture (no overlapping surfaces)
  g.fillStyle = '#ffd6f5';
  g.fillRect(6, 0, 6, 256);
  g.fillRect(244, 0, 6, 256);
  g.fillStyle = 'rgba(255,255,255,0.55)';
  g.fillRect(124, 0, 8, 120);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.ClampToEdgeWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/** A strip following the track: columns are offsets (x, h) across it, rows go along s. */
function stripGeometry(track, cols, vScale, every = 1) {
  const rows = Math.ceil(track.count / every);
  const pos = [];
  const nor = [];
  const uv = [];
  const idx = [];
  const P = new THREE.Vector3();
  const R = new THREE.Vector3();
  const U = new THREE.Vector3();
  for (let r = 0; r <= rows; r++) {
    const s = (r / rows) * track.length;
    track.point(s, P);
    track.rightAt(s, R);
    track.upAt(s, U);
    cols.forEach(([x, h, n], c) => {
      pos.push(P.x + R.x * x + U.x * h, P.y + R.y * x + U.y * h, P.z + R.z * x + U.z * h);
      const N = n === 'up' ? U : n === 'right' ? R : R.clone().negate();
      nor.push(N.x, N.y, N.z);
      uv.push(c / (cols.length - 1), s / vScale);
    });
  }
  const C = cols.length;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < C - 1; c++) {
      const a = r * C + c;
      const b = a + C;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

function makeRoad(track) {
  const g = new THREE.Group();
  const w = track.width / 2;
  const road = new THREE.Mesh(
    stripGeometry(track, [[-w, 0, 'up'], [w, 0, 'up']], 14),
    new THREE.MeshLambertMaterial({ map: roadTexture(), side: THREE.DoubleSide, emissive: 0x2a1250, emissiveIntensity: 0.6 }),
  );
  g.add(road);
  // soft cushion walls on both sides, with a glowing rail on top
  const wallM = new THREE.MeshLambertMaterial({ color: 0xc2255c, emissive: 0x5c0f3a, side: THREE.DoubleSide });
  for (const sx of [-1, 1]) {
    const x = sx * (w + 0.15);
    g.add(new THREE.Mesh(stripGeometry(track, [[x, -0.2, sx > 0 ? 'left' : 'right'], [x, 0.75, sx > 0 ? 'left' : 'right']], 4, 2), wallM));
    g.add(new THREE.Mesh(stripGeometry(track, [[x - 0.25, 0.8, 'up'], [x + 0.25, 0.8, 'up']], 4, 2), glow(sx > 0 ? 0xff8cc6 : 0xffd43b)));
  }
  // bulbs every 3 m along both rails
  const step = 3;
  const n = Math.floor(track.length / step);
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), n * 2);
  const m = new THREE.Matrix4();
  const p = new THREE.Vector3();
  const colors = [new THREE.Color(0xfff3bf), new THREE.Color(0xff8cc6), new THREE.Color(0x74c0fc)];
  for (let i = 0; i < n; i++) {
    for (const [k, sx] of [[0, -1], [1, 1]]) {
      track.world(i * step, sx * (w + 0.15), 1.05, p);
      m.makeTranslation(p.x, p.y, p.z);
      bulbs.setMatrixAt(i * 2 + k, m);
      bulbs.setColorAt(i * 2 + k, colors[i % 3]);
    }
  }
  g.add(bulbs);
  // ROUND 3 item 3 (deepened): additive glow halos around every bulb — a cheap bloom/neon feel, one instanced draw.
  const halos = new THREE.InstancedMesh(new THREE.SphereGeometry(0.55, 8, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false }), n * 2);
  for (let i = 0; i < n; i++) {
    for (const [k, sx] of [[0, -1], [1, 1]]) {
      track.world(i * step, sx * (w + 0.15), 1.05, p);
      m.makeTranslation(p.x, p.y, p.z);
      halos.setMatrixAt(i * 2 + k, m);
      halos.setColorAt(i * 2 + k, colors[i % 3]);
    }
  }
  g.add(halos);
  // pier posts down into the water where the road is flat enough
  const postGeos = [];
  for (let s = 0; s < track.length; s += 18) {
    if (track.upAt(s).y < 0.9) continue;
    for (const sx of [-1, 1]) {
      track.world(s, sx * (w - 0.5), 0, p);
      const hgt = p.y + 9;
      if (hgt < 1) continue;
      const c = new THREE.CylinderGeometry(0.45, 0.6, hgt, 8);
      c.translate(p.x, p.y - hgt / 2, p.z);
      postGeos.push(c);
    }
  }
  if (postGeos.length) g.add(new THREE.Mesh(mergeGeometries(postGeos), mat(0x4b2d7f)));
  return g;
}

// ---- Arches, tunnels, ramps -----------------------------------------------------------------------------------

function signTexture(text, sub) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const g = c.getContext('2d');
  g.fillStyle = '#3b1f7a';
  g.beginPath();
  g.roundRect(6, 6, 500, 148, 26);
  g.fill();
  g.lineWidth = 8;
  g.strokeStyle = '#ffd43b';
  g.stroke();
  for (let i = 0; i < 18; i++) {
    g.fillStyle = i % 2 ? '#ff8cc6' : '#fff3bf';
    g.beginPath();
    g.arc(30 + i * 26.5, 18, 5, 0, Math.PI * 2);
    g.arc(30 + i * 26.5, 142, 5, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#ffe066';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 64px Tajawal, sans-serif';
  g.fillText(text, 256, sub ? 70 : 82);
  if (sub) {
    g.font = '700 30px Tajawal, sans-serif';
    g.fillStyle = '#ffffff';
    g.fillText(sub, 256, 120);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function placeOnTrack(obj, track, s, x = 0, h = 0) {
  const p = track.world(s, x, h);
  const t = track.tangent(s);
  const u = track.upAt(s);
  const r = new THREE.Vector3().crossVectors(u, t);
  obj.position.copy(p);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(r, u, t));
  return obj;
}

function makeStartArch(track, labels) {
  const w = track.width / 2 + 1.5;
  const g = new THREE.Group();
  const tower = mat(0x5f3dc4, 0x5f3dc4, 0.2);
  for (const sx of [-1, 1]) {
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(1.6, 9, 1.6), tower), sx * w, 4.5, 0));
    g.add(at(new THREE.Mesh(new THREE.ConeGeometry(1.3, 2, 4), mat(0xff6b6b)), sx * w, 10, 0));
  }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(w * 2 + 1.6, 4.4), new THREE.MeshBasicMaterial({ map: signTexture(labels.start, labels.sub), side: THREE.DoubleSide }));
  sign.position.set(0, 9.6, 0);
  sign.rotation.y = Math.PI; // readable when driving towards it
  sign.userData.noMerge = true;
  g.add(sign);
  // G2 moulid dressing: fanous strings sag between the gate towers, and crossed
  // tahtib sticks frame both sides of the start line.
  g.add(makeLanternString(w, 10.6, 1.0, 11, -1.6));
  g.add(makeLanternString(w, 10.6, 1.0, 11, 1.6));
  for (const sx of [-1, 1]) {
    const tx = makeTahtibX();
    tx.position.set(sx * (w + 1.6), 0, 3.4);
    g.add(tx);
  }
  // checkered line on the road
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 16;
  const x = c.getContext('2d');
  for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) {
    x.fillStyle = (i + j) % 2 ? '#ffffff' : '#222222';
    x.fillRect(i * 8, j * 8, 8, 8);
  }
  const ct = new THREE.CanvasTexture(c);
  ct.magFilter = THREE.NearestFilter;
  const line = new THREE.Mesh(new THREE.PlaneGeometry(track.width, 1.4), new THREE.MeshBasicMaterial({ map: ct, polygonOffset: true, polygonOffsetFactor: -2 }));
  line.rotation.x = -Math.PI / 2;
  line.position.y = 0.02;
  line.userData.noMerge = true;
  g.add(line);
  return placeOnTrack(g, track, 0);
}

// ---- Moulid dressing (G2 free-dev): fanous lanterns and a tahtib gate ----------------
// The funfair is a moulid (Phase 2D anchor): strings of glowing fanous lanterns sag
// over the start gate and across the track, and crossed tahtib sticks frame the gate.
// Everything is plain geometry — mergeByMaterial bakes it into a few draws.

const FANOUS_COLS = [0xffd43b, 0xff8cc6, 0x74c0fc, 0x69db7c, 0xff922b];

/** One hanging fanous lantern; the hanging point is the local origin, lantern below. */
function makeFanous(color, brass) {
  const g = new THREE.Group();
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.3, 5), brass), 0, -0.15, 0));
  g.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.15, 6), brass), 0, -0.37, 0));
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.32, 6), glow(color)), 0, -0.6, 0));
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 5), brass), 0, -0.8, 0));
  return g;
}

/** A sagging rope (parabola) with fanous lanterns hanging along it, from (-hx, y) to (hx, y). */
function makeLanternString(hx, y, sag, n, z) {
  const g = new THREE.Group();
  const brass = mat(0x8a6a2a);
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const x = -hx + (i / 16) * hx * 2;
    pts.push(new THREE.Vector3(x, y - sag * (1 - (x / hx) ** 2), z));
  }
  const rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.035, 5), mat(0x2a1a3a));
  g.add(rope);
  for (let i = 0; i < n; i++) {
    const x = -hx + ((i + 0.5) / n) * hx * 2;
    const f = makeFanous(FANOUS_COLS[i % FANOUS_COLS.length], brass);
    f.position.set(x, y - sag * (1 - (x / hx) ** 2), z);
    f.scale.setScalar(1.25);
    g.add(f);
  }
  return g;
}

/** A tahtib frame: two long crossed sticks (an X) with coloured bands, ~7 m tall. */
function makeTahtibX() {
  const g = new THREE.Group();
  const wood = mat(0x9a6a3a);
  for (const s of [-1, 1]) {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 7.6, 7), wood);
    stick.position.set(s * 1.05, 3.4, 0);
    stick.rotation.z = s * 0.31;
    g.add(stick);
    for (let k = 0; k < 3; k++) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.22, 7), glow(FANOUS_COLS[k % FANOUS_COLS.length]));
      band.position.set(s * (1.05 - (k - 1) * 0.62), 3.4 + (k - 1) * 2.0, 0);
      band.rotation.z = s * 0.31;
      g.add(band);
    }
  }
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), glow(0xffd43b));
  knot.position.set(0, 3.4, 0);
  g.add(knot);
  return g;
}

/** A lantern string spanning the whole track at distance s, on two slim poles. */
function makeTrackLanternString(track, s) {
  const g = new THREE.Group();
  const hx = track.width / 2 + 1.2;
  const pole = mat(0x3b1f7a);
  for (const sx of [-1, 1]) {
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 8.6, 7), pole), sx * hx, 4.3, 0));
    g.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.7, 6), glow(0xffd43b)), sx * hx, 8.9, 0));
  }
  g.add(makeLanternString(hx, 8.4, 1.15, 9, 0));
  return placeOnTrack(g, track, s);
}

function makeBalloonArch(track, s) {
  const g = new THREE.Group();
  const R = track.width / 2 + 2.5;
  const cols = [0xff6b6b, 0xffd43b, 0x74c0fc, 0xb197fc, 0xff8cc6, 0x69db7c];
  const geos = new Map();
  for (let i = 0; i <= 26; i++) {
    const a = (i / 26) * Math.PI;
    const color = cols[i % cols.length];
    for (const off of [-0.6, 0.6]) {
      const sg = new THREE.SphereGeometry(1.05, 12, 10);
      sg.translate(Math.cos(a) * R, Math.sin(a) * R * 0.95, off);
      if (!geos.has(color)) geos.set(color, []);
      geos.get(color).push(sg);
    }
  }
  for (const [c, gs] of geos) g.add(new THREE.Mesh(mergeGeometries(gs), mat(c, c, 0.25)));
  return placeOnTrack(g, track, s);
}

function makeTunnel(track, a, b) {
  const g = new THREE.Group();
  const cols = [0xff8cc6, 0xb197fc, 0x74c0fc, 0xffd43b];
  const ringGeo = new THREE.TorusGeometry(track.width / 2 + 1.4, 0.35, 6, 28, Math.PI * 1.15);
  ringGeo.rotateZ(-Math.PI * 0.075);
  const byColor = cols.map(() => []);
  const tmp = new THREE.Object3D();
  let i = 0;
  for (let s = a; s <= b; s += 4, i++) {
    placeOnTrack(tmp, track, s, 0, 0.2);
    tmp.updateMatrix();
    byColor[i % cols.length].push(ringGeo.clone().applyMatrix4(tmp.matrix));
  }
  byColor.forEach((gs, k) => gs.length && g.add(new THREE.Mesh(mergeGeometries(gs), glow(cols[k]))));
  // a see-through tube skin following the road, in one piece
  const skinGeo = new THREE.CylinderGeometry(track.width / 2 + 1.3, track.width / 2 + 1.3, 2.05, 20, 1, true, Math.PI * 0.42, Math.PI * 1.16);
  skinGeo.rotateX(Math.PI / 2);
  const pieces = [];
  for (let s = a; s < b; s += 2) {
    placeOnTrack(tmp, track, s + 1, 0, 0.2);
    tmp.updateMatrix();
    pieces.push(skinGeo.clone().applyMatrix4(tmp.matrix));
  }
  g.add(new THREE.Mesh(mergeGeometries(pieces), new THREE.MeshBasicMaterial({ color: 0x9775fa, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })));
  return g;
}

function makeRamp(track, s) {
  const g = new THREE.Group();
  const w = track.width * 0.62;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(6, 0);
  shape.lineTo(6, 1.3);
  shape.lineTo(0, 0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false });
  geo.translate(-6, 0, -w / 2);
  geo.rotateY(-Math.PI / 2);
  const ramp = new THREE.Mesh(geo, mat(0xffd43b, 0xff922b, 0.35));
  g.add(ramp);
  // chevrons glow on the ramp
  for (let i = 0; i < 3; i++) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.08, 0.35), glow(0xff4d8d));
    c.position.set(0, 0.25 + i * 0.4, -4.6 + i * 1.8);
    c.rotation.x = -0.21;
    g.add(c);
  }
  return placeOnTrack(g, track, s);
}

/** A spring "boing" pad (A.5): a glowing green bouncy pad lying on the road with bright rings and an upward pulse. */
function makeSpringPad(track, s, x) {
  const g = new THREE.Group();
  // the pad itself: a soft green disc that reads as a trampoline
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.14, 22), mat(0x37b24d, 0x51cf66, 0.55));
  disc.position.y = 0.1;
  g.add(disc);
  // bright glowing rings that make it pop against the road
  for (const r of [1.85, 1.15, 0.5]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 6, 26), glow(0xd3f9c2));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.2;
    g.add(ring);
  }
  // chevrons pointing up, so a child knows it bounces you
  for (let i = 0; i < 3; i++) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(1.5 - i * 0.25, 0.07, 0.28), glow(0xffffff));
    c.position.set(0, 0.24, 0.35 - i * 0.42);
    g.add(c);
  }
  // a soft glow hovering over the pad
  const halo = glowSprite(0x8ce99a, 4.4, 0.5);
  halo.position.y = 1.1;
  g.add(halo);
  g.userData.halo = halo;
  return placeOnTrack(g, track, s, x, 0);
}

/** A rainbow boost pad (A.5): a glowing pad with rainbow rings, for a long sparkly forward boost. */
function makeRainbowPad(track, s, x) {
  const g = new THREE.Group();
  const cols = [0xff5c8a, 0xffa94d, 0xffe066, 0x69db7c, 0x4dabf7, 0xb197fc];
  // a dark base so the rainbow rings read clearly on any road colour
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.12, 24), mat(0x2b2350));
  base.position.y = 0.08;
  g.add(base);
  // concentric rainbow rings
  cols.forEach((col, i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.9 - i * 0.28, 0.11, 6, 28), glow(col));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.2 + i * 0.005;
    g.add(ring);
  });
  // a soft rainbow halo hovering above the pad
  const halo = glowSprite(0xffe066, 4.6, 0.5);
  halo.position.y = 1.2;
  g.add(halo);
  g.userData.halo = halo;
  return placeOnTrack(g, track, s, x, 0);
}

/** A real rainbow shortcut (ROUND 2 1a): a rainbow arch gate + a glowing "rainbow road" of stepping stones over the skipped stretch. */
function makeRainbowShortcut(track, s, x, len) {
  const g = new THREE.Group();
  const cols = [0xff5c8a, 0xffa94d, 0xffe066, 0x69db7c, 0x4dabf7, 0xb197fc];
  const gate = new THREE.Group();
  const halfW = track.width * 0.42;
  for (let i = 0; i < cols.length; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(halfW - i * 0.5, 0.22, 6, 28, Math.PI), glow(cols[i]));
    gate.add(ring);
  }
  placeOnTrack(gate, track, s, x, 0);
  g.add(gate);
  // the rainbow road: glowing stepping stones along the skipped stretch
  const pos = [];
  const col = [];
  for (let d = 3; d <= len; d += 3) {
    const p = track.world(track.wrap(s + d), x * 0.5, 0.5);
    pos.push(p.x, p.y, p.z);
    const c = new THREE.Color(cols[Math.floor(d / 3) % cols.length]);
    col.push(c.r, c.g, c.b);
  }
  if (pos.length) g.add(glowPoints(pos, col, 2.2, 0.85));
  return g;
}

// ---- Scenery --------------------------------------------------------------------------------------------------

function stripedTexture(a, b, n = 8) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 8;
  const g = c.getContext('2d');
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? a : b;
    g.fillRect((i * 128) / n, 0, 128 / n + 1, 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const tentMats = [
  ['#ff6b6b', '#fff5f5'],
  ['#845ef7', '#fff3bf'],
  ['#ffa94d', '#ffffff'],
  ['#4dabf7', '#fff0f6'],
].map(([a, b]) => new THREE.MeshLambertMaterial({ map: stripedTexture(a, b), emissive: 0x331144 }));

function makeTent(i) {
  const g = new THREE.Group();
  const m = tentMats[i % tentMats.length];
  const r = 5 + (i % 3);
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 4, 16, 1, true), m), 0, 2, 0));
  g.add(at(new THREE.Mesh(new THREE.ConeGeometry(r * 1.08, 4.5, 16), m), 0, 6.2, 0));
  g.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.6, 6), mat(0xffd43b)), 0, 9.2, 0));
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2;
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 4), glow(k % 2 ? 0xfff3bf : 0xff8cc6)), Math.cos(a) * r * 1.02, 4.1, Math.sin(a) * r * 1.02));
  }
  return mergeByMaterial(g);
}

function makeFerrisWheel() {
  const g = new THREE.Group();
  const R = 18;
  const legM = mat(0x5f3dc4, 0x3b1f7a, 0.4);
  for (const sz of [-1.5, 1.5]) for (const sx of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, R + 4, 6), legM);
    leg.position.set(sx * 5, (R + 4) / 2, sz);
    leg.rotation.z = sx * 0.27;
    g.add(leg);
  }
  const wheel = new THREE.Group();
  wheel.position.y = R + 3;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.35, 6, 48), glow(0xff8cc6));
  wheel.add(rim);
  const rim2 = new THREE.Mesh(new THREE.TorusGeometry(R * 0.55, 0.25, 6, 36), glow(0xffd43b));
  wheel.add(rim2);
  const spokes = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const sp = new THREE.CylinderGeometry(0.12, 0.12, R, 4);
    sp.translate(0, R / 2, 0);
    sp.rotateZ(a);
    spokes.push(sp);
  }
  wheel.add(new THREE.Mesh(mergeGeometries(spokes), glow(0x74c0fc)));
  const cabCols = [0xff6b6b, 0xffd43b, 0x69db7c, 0x4dabf7, 0xb197fc, 0xff922b];
  const cabins = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const c = new THREE.Mesh(new THREE.SphereGeometry(1.3, 10, 8), mat(cabCols[i % 6], cabCols[i % 6], 0.35));
    c.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
    wheel.add(c);
    cabins.push(c);
  }
  const legs = mergeByMaterial(g);
  const turning = mergeByMaterial(wheel);
  const out = new THREE.Group();
  out.add(legs, turning);
  out.userData = { wheel: turning };
  return out;
}

function makeLampPost() {
  const g = new THREE.Group();
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 7, 6), mat(0x3b1f7a)), 0, 3.5, 0));
  g.add(at(new THREE.Mesh(new THREE.ConeGeometry(1.2, 0.8, 8), mat(0xff6b6b, 0xff6b6b, 0.3)), 0, 7.4, 0));
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), glow(0xfff3bf)), 0, 6.9, 0));
  return g;
}

function farFromTrack(track, x, z, min) {
  const p = new THREE.Vector3();
  for (let s = 0; s < track.length; s += 6) {
    track.point(s, p);
    if ((p.x - x) ** 2 + (p.z - z) ** 2 < min * min) return false;
  }
  return true;
}

function bounds(track) {
  const b = new THREE.Box3();
  const p = new THREE.Vector3();
  for (let s = 0; s < track.length; s += 5) b.expandByPoint(track.point(s, p));
  return b;
}

// ---- Fireworks ------------------------------------------------------------------------------------------------

class Fireworks {
  constructor(scene, center, radius) {
    this.center = center;
    this.radius = radius;
    this.bursts = [];
    this.timer = 1;
    const n = 70;
    for (let i = 0; i < 5; i++) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      const m = new THREE.PointsMaterial({ size: 1.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: null, fog: false });
      const pts = new THREE.Points(g, m);
      pts.visible = false;
      pts.frustumCulled = false;
      scene.add(pts);
      this.bursts.push({ pts, vel: new Float32Array(n * 3), life: 0, n });
    }
  }
  spawn(color) {
    const b = this.bursts.find((x) => x.life <= 0);
    if (!b) return;
    const a = Math.random() * Math.PI * 2;
    const c = new THREE.Vector3(this.center.x + Math.cos(a) * this.radius, 70 + Math.random() * 50, this.center.z + Math.sin(a) * this.radius);
    const pos = b.pts.geometry.attributes.position.array;
    for (let i = 0; i < b.n; i++) {
      const u = Math.random() * 2 - 1;
      const t = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const sp = 14 + Math.random() * 4;
      b.vel.set([Math.cos(t) * r * sp, u * sp, Math.sin(t) * r * sp], i * 3);
      pos.set([c.x, c.y, c.z], i * 3);
    }
    b.pts.material.color.set(color ?? [0xff8cc6, 0xffd43b, 0x74c0fc, 0x69db7c, 0xb197fc][Math.floor(Math.random() * 5)]);
    b.pts.material.opacity = 1;
    b.pts.visible = true;
    b.life = 1.8;
    if (this.onSpawn) this.onSpawn();
  }
  update(dt, rate = 1) {
    this.timer -= dt * rate;
    if (this.timer <= 0) {
      this.spawn();
      this.timer = 0.9 + Math.random() * 1.6;
    }
    for (const b of this.bursts) {
      if (b.life <= 0) continue;
      b.life -= dt;
      const pos = b.pts.geometry.attributes.position.array;
      for (let i = 0; i < b.n * 3; i++) {
        pos[i] += b.vel[i] * dt;
        b.vel[i] *= 1 - dt * 1.2;
      }
      for (let i = 0; i < b.n; i++) b.vel[i * 3 + 1] -= 6 * dt;
      b.pts.geometry.attributes.position.needsUpdate = true;
      b.pts.material.opacity = Math.max(0, b.life / 1.8);
      if (b.life <= 0) b.pts.visible = false;
    }
  }
}

// ---- Living set dressing (Phase 2): a cheering crowd, per-track weather, birds, a carousel, water sheen --------

const CROWD_COLS = [0xff6b6b, 0xffd43b, 0x74c0fc, 0x69db7c, 0xb197fc, 0xff8cc6, 0xffa94d];

/** One round little person (body + head in a single geometry) so a whole crowd is one instanced draw. */
function personGeometry() {
  const body = new THREE.CapsuleGeometry(0.32, 0.66, 4, 8);
  body.translate(0, 0.72, 0);
  const head = new THREE.SphereGeometry(0.3, 8, 6);
  head.translate(0, 1.45, 0);
  return mergeGeometries([body, head]);
}

/** A crowd lining both sides of the track: sways gently, and the people the player is passing jump and cheer. */
class Crowd {
  constructor(track, quality) {
    const maxN = quality && quality.low ? 70 : 150;
    this.mesh = new THREE.InstancedMesh(personGeometry(), new THREE.MeshLambertMaterial(), maxN);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.items = [];
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    const one = new THREE.Vector3(1, 1, 1);
    const step = Math.max(4, track.length / (maxN + 1));
    let placed = 0;
    for (let s = 3; s < track.length && placed < maxN; s += step) {
      if (track.upAt(s).y < 0.9) continue; // skip the upside-down loop section
      const side = placed % 2 ? 1 : -1;
      const off = side * (track.width / 2 + 2.6 + (placed % 3) * 1.2);
      const p = track.world(s, off, 0);
      const tan = track.tangent(s);
      const yaw = Math.atan2(tan.x, tan.z) + (side > 0 ? -Math.PI / 2 : Math.PI / 2);
      q.setFromAxisAngle(up, yaw);
      m.compose(p, q, one);
      this.mesh.setMatrixAt(placed, m);
      this.mesh.setColorAt(placed, new THREE.Color(CROWD_COLS[placed % CROWD_COLS.length]));
      this.items.push({ p: p.clone(), q: q.clone(), s, phase: Math.random() * Math.PI * 2 });
      placed++;
    }
    this.mesh.count = placed;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    this._m = new THREE.Matrix4();
    this._pos = new THREE.Vector3();
    this._sc = new THREE.Vector3();
    this.time = 0;
  }

  update(dt, playerS, track, reduceMotion) {
    if (!this.items.length) return;
    this.time += dt;
    const t = this.time;
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      let ds = track.wrap(it.s - playerS);
      if (ds > track.length / 2) ds -= track.length;
      const near = Math.abs(ds) < 22;
      const amp = reduceMotion ? 0 : near ? 0.5 : 0.08;
      const bob = Math.abs(Math.sin(t * 3 + it.phase)) * amp;
      // ROUND 4 item 1: nearby pedestrians jump and wave as the child drives past (ROUND 6: bigger, more noticeable)
      const jump = (!reduceMotion && near) ? Math.max(0, Math.sin(t * 5 + it.phase)) * 1.0 : 0;
      const sc = reduceMotion ? 1 : near ? 1.25 : 1;
      this._pos.set(it.p.x, it.p.y + bob + jump, it.p.z);
      this._sc.set(sc, sc, sc);
      this._m.compose(this._pos, it.q, this._sc);
      this.mesh.setMatrixAt(i, this._m);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** Weather particles (rain / snow / petals) kept centred on the camera so it always surrounds the player. */
class Weather {
  constructor(kind, center, radius, quality) {
    this.kind = kind;
    this.ok = !!kind && kind !== 'clear' && kind !== 'stars';
    if (!this.ok) return;
    const low = !!(quality && quality.low);
    const n = this.kind === 'snow' ? (low ? 160 : 340) : this.kind === 'petals' ? (low ? 140 : 300) : (low ? 260 : 520);
    this.n = n;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() * 2 - 1) * radius;
      pos[i * 3 + 1] = Math.random() * 60;
      pos[i * 3 + 2] = (Math.random() * 2 - 1) * radius;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const col = this.kind === 'snow' ? 0xffffff : this.kind === 'petals' ? 0xffb8dc : 0xaecbff;
    let size = this.kind === 'snow' ? 1.5 : this.kind === 'petals' ? 1.3 : 1.0;
    let opacity = this.kind === 'petals' ? 0.85 : this.kind === 'rain' ? 0.55 : 0.75;
    const m = new THREE.PointsMaterial({ color: col, size, transparent: true, opacity, depthWrite: false });
    this.pts = new THREE.Points(g, m);
    this.pts.frustumCulled = false;
    this.radius = radius;
    this.pts.position.copy(center);
    this.time = 0;
  }

  update(dt, camPos) {
    if (!this.ok) return;
    this.time += dt;
    this.pts.position.set(camPos.x, 0, camPos.z);
    const arr = this.pts.geometry.attributes.position.array;
    const fall = this.kind === 'snow' ? 3.2 : this.kind === 'petals' ? 1.8 : 24;
    const drift = this.kind === 'snow' ? 0.7 : this.kind === 'petals' ? 1.3 : 0.25;
    const t = this.time;
    for (let i = 0; i < this.n; i++) {
      const o = i * 3;
      arr[o + 1] -= fall * dt;
      arr[o] += Math.sin(t * 1.3 + i) * drift * dt;
      if (arr[o + 1] < -2) {
        arr[o + 1] = 60;
        arr[o] = (Math.random() * 2 - 1) * this.radius;
        arr[o + 2] = (Math.random() * 2 - 1) * this.radius;
      }
    }
    this.pts.geometry.attributes.position.needsUpdate = true;
  }
}

/** A few birds circling high over the funfair. */
function makeBirds(center) {
  const g = new THREE.Group();
  const wingM = mat(0x2b2350);
  const birds = [];
  const count = 3;
  for (let i = 0; i < count; i++) {
    const b = new THREE.Group();
    b.add(new THREE.Mesh(new THREE.SphereGeometry(0.34, 6, 4), wingM));
    const wings = [];
    for (const sx of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.07, 0.3), wingM);
      w.position.set(sx * 0.5, 0, 0);
      b.add(w);
      wings.push(w);
    }
    g.add(b);
    birds.push({ b, wings, phase: (i / count) * Math.PI * 2, r: 46 + i * 10, h: 46 + i * 7, sp: 0.32 + i * 0.05 });
  }
  g.userData = { birds, center: center.clone() };
  return g;
}

/** A spinning carousel (horses on poles) — one more ride that really turns. */
export function makeCarousel() {
  const g = new THREE.Group();
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(11, 12, 2, 24), mat(0xffd43b, 0x6b3a00, 0.2)), 0, 1, 0));
  g.add(at(new THREE.Mesh(new THREE.ConeGeometry(12.5, 6, 24), mat(0xff6b6b, 0x6b0000, 0.2)), 0, 9, 0));
  const turning = new THREE.Group();
  turning.position.y = 2;
  const poleM = mat(0xffffff);
  const cols = [0xff8cc6, 0x74c0fc, 0xffd43b, 0x69db7c, 0xb197fc, 0xffa94d];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 8, 6), poleM);
    pole.position.set(Math.cos(a) * 9, 4, Math.sin(a) * 9);
    turning.add(pole);
    const horse = new THREE.Mesh(new THREE.SphereGeometry(0.8, 10, 8), mat(cols[i % 6], cols[i % 6], 0.2));
    horse.position.set(Math.cos(a) * 9, 1.2, Math.sin(a) * 9);
    turning.add(horse);
  }
  g.add(turning);
  g.userData.turn = turning;
  return g;
}

/** A dancing-crowd stage set piece (A.10): a lit little bandstand with bobbing dancers — pure decoration, far from the road. */
function makeDanceStage() {
  const g = new THREE.Group();
  // stage deck + a glowing dance floor
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(10, 11, 2, 24), mat(0x5f3dc4, 0x3a1a6e, 0.15)), 0, 1, 0));
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 8.2, 0.3, 24), glow(0xff8cc6));
  floor.position.y = 2.15;
  g.add(floor);
  // canopy poles + striped roof
  const poleM = mat(0xf1f3f5);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 11, 6), poleM), Math.cos(a) * 9, 7.5, Math.sin(a) * 9));
  }
  g.add(at(new THREE.Mesh(new THREE.ConeGeometry(12, 5, 24), mat(0xff6b6b, 0x6b0000, 0.2)), 0, 13, 0));
  // string lights round the canopy top
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.add(at(glowSprite(i % 2 ? 0xffe066 : 0xff8cc6, 1.5, 0.9), Math.cos(a) * 10, 10, Math.sin(a) * 10));
  }
  // dancers bobbing on the floor
  const cols = [0xff8cc6, 0x74c0fc, 0xffd43b, 0x69db7c, 0xb197fc, 0xffa94d, 0x63e6be, 0xff6b6b];
  const dancers = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const d = new THREE.Group();
    d.position.set(Math.cos(a) * 6, 2.3, Math.sin(a) * 6);
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.5, 1.2, 4, 8), mat(cols[i % cols.length]));
    body.position.y = 1.0;
    d.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), mat(0xffe0bd));
    head.position.y = 2.2;
    d.add(head);
    g.add(d);
    dancers.push({ d, phase: a });
  }
  g.userData.dancers = dancers;
  return g;
}

/** A soft moving ripple sheen just above the water — "simple waves" for almost no cost. */
function makeWaterSheen() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.strokeStyle = 'rgba(255,220,255,0.55)';
  g.lineWidth = 2;
  for (let y = 0; y < 128; y += 9) {
    g.beginPath();
    for (let x = 0; x <= 128; x += 8) {
      const yy = y + Math.sin((x / 128) * Math.PI * 2 + y) * 3;
      x === 0 ? g.moveTo(x, yy) : g.lineTo(x, yy);
    }
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(48, 48);
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), m);
  p.rotation.x = -Math.PI / 2;
  p.position.y = -8.8;
  return p;
}

// ---- The whole world ------------------------------------------------------------------------------------------

/** ROUND 2 item 7: a flag/banner — a pole with a cloth of vertical strips that flutters in the wind.
 *  Each strip is translated so it pivots from the pole side; update() waves them (still under reduce-motion). */
function makeFlag(color) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 8, 6), mat(0xdddddd));
  pole.position.y = 4;
  g.add(pole);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), glow(0xffd43b));
  finial.position.y = 8.1;
  g.add(finial);
  const strips = [];
  const n = 6, wEach = 0.55, h = 2.6;
  for (let i = 0; i < n; i++) {
    const geo = new THREE.PlaneGeometry(wEach, h);
    geo.translate(wEach / 2, 0, 0); // pivot from the pole side so it flutters like cloth
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: i % 2 ? 0xfff3bf : color, side: THREE.DoubleSide }));
    m.position.set(0.25 + i * wEach, 7.5 - h / 2, 0);
    m.userData.phase = i * 0.5;
    strips.push(m);
    g.add(m);
  }
  g.userData.strips = strips;
  return g;
}

/** Invented set piece: a cheerful bunch of floating balloons on a little post (code-drawn, bobbing). Kids love them. */
function makeBalloonBunch() {
  const g = new THREE.Group();
  const cols = [0xff5c8a, 0xffd43b, 0x74c0fc, 0x69db7c, 0xb197fc];
  const balloons = [];
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.4, 6), mat(0x4b2d7f));
  post.position.y = 0.7; g.add(post);
  for (let i = 0; i < 5; i++) {
    const bx = (i - 2) * 0.7, by = 4.2 + (i % 2) * 0.8, bz = ((i % 3) - 1) * 0.5;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 10), glow(cols[i % cols.length]));
    b.scale.set(1, 1.15, 1);
    b.position.set(bx, by, bz);
    b.userData = { bx, by, bz, phase: i * 0.9 };
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, by - 0.2, 3), mat(0xffffff));
    str.position.set(bx * 0.5, (by + 0.2) / 2, bz * 0.5);
    g.add(str, b);
    balloons.push(b);
  }
  g.userData.balloons = balloons;
  return g;
}

/** ROUND 3 item 3: a cheap wet-ground reflection band down the road for the rainy track (additive sheen,
 *  no files, no shadow passes). Pulses gently in update() — stilled under reduce-motion. */
function makeWetSheen(track) {
  const w = (track.width / 2) * 0.92;
  const geo = stripGeometry(track, [[-w, 0.03, 'up'], [w, 0.03, 'up']], 14);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xc4e6ff, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false }));
  mesh.userData.wet = true;
  return mesh;
}

/** ROUND 5: settled snow — white snow-banks along both road shoulders on the snow track (2 draws, code-drawn,
 *  no files). Follows the road's up direction so it also works on the track's loop. */
function makeSnowGround(track) {
  const g = new THREE.Group();
  const w = track.width / 2;
  const snowMat = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0xbfd8ff, emissiveIntensity: 0.22 });
  for (const sx of [-1, 1]) {
    const geo = stripGeometry(track, [[sx * w, 0.05, 'up'], [sx * (w + 5.5), 0.12, 'up']], 16);
    g.add(new THREE.Mesh(geo, snowMat));
  }
  g.userData.snowGround = true;
  return g;
}

/** ROUND 5: neon signage along the road on the night track (code-drawn glowing sign boards, no files). */
function makeNeon(track, quality) {
  const g = new THREE.Group();
  const low = !!(quality && quality.low);
  const n = low ? 4 : 7;
  const cols = [0xff4fd8, 0x4dabf7, 0xffd43b, 0x51cf66];
  for (let i = 0; i < n; i++) {
    const s = ((i + 0.5) / n) * track.length;
    if (track.upAt(s).y < 0.9) continue; // skip the loop / steeply banked bits
    const side = i % 2 ? 1 : -1;
    const x = side * (track.width / 2 + 3.2);
    const sign = new THREE.Group();
    sign.add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.2, 2.6), mat(0x2b2350)));
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.6, 2.0), glow(cols[i % cols.length]));
    face.position.x = 0.16;
    sign.add(face);
    sign.position.copy(track.world(s, x, 0));
    sign.position.y += 3.4;
    const look = track.world(s, 0, 0);
    look.y += 3.4;
    sign.lookAt(look);
    g.add(sign);
  }
  g.userData.neon = true;
  return g;
}

/** ROUND 3 item 4: one recognisable far landmark per track (code-drawn silhouette, visible on the horizon). */
export const LANDMARKS = {
  pier: 'lighthouse', pier2: 'lighthouse',
  lanterns: 'arch', lanterns2: 'arch',
  stars: 'tent', moulid: 'tent',
  stars2: 'rocket', luxor: 'pyramid', matrouh: 'sandcastle', oasis: 'palm',
  nilebridge: 'bridge', carousel: 'carousel', pyramids: 'pyramid', alley: 'arch',
};

function makeLandmark(trackId) {
  const type = LANDMARKS[trackId];
  if (!type) return null;
  const g = new THREE.Group();
  if (type === 'lighthouse') {
    for (let i = 0; i < 5; i++) g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(2.6 - i * 0.3, 2.9 - i * 0.3, 6, 12), mat(i % 2 ? 0xffffff : 0xff6b6b)), 0, 3 + i * 6, 0));
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 2.4, 10), mat(0xffd43b, 0xffd43b, 0.3)), 0, 33, 0));
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.7, 8, 6), glow(0xfff3bf)), 0, 34.6, 0));
  } else if (type === 'arch') {
    for (const sx of [-1, 1]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(2, 22, 2), mat(0x8a5a00)), sx * 7, 11, 0));
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(18, 3, 2.4), mat(0x8a5a00)), 0, 23, 0));
    for (let i = -3; i <= 3; i++) g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.6, 8, 6), glow(i % 2 ? 0xffd43b : 0xff8cc6)), i * 2.2, 20.5, 1));
  } else if (type === 'tent') {
    g.add(at(new THREE.Mesh(new THREE.ConeGeometry(12, 12, 16), mat(0xff6b6b, 0xffb8dc, 0.25)), 0, 6, 0));
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 4, 16), mat(0xffd43b)), 0, 1, 0));
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.8, 8, 6), glow(0xfff3bf)), 0, 12.6, 0));
  } else if (type === 'pyramid') {
    g.add(at(new THREE.Mesh(new THREE.ConeGeometry(16, 20, 4), mat(0xffc94d, 0xff922b, 0.2)), 0, 10, 0));
    g.add(at(new THREE.Mesh(new THREE.ConeGeometry(9, 12, 4), mat(0xf59f00, 0xff922b, 0.2)), 18, 6, 6));
  } else if (type === 'rocket') {
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(2, 2.6, 20, 12), mat(0xdddddd)), 0, 10, 0));
    g.add(at(new THREE.Mesh(new THREE.ConeGeometry(2.2, 6, 12), mat(0xff4d4d)), 0, 23, 0));
    for (const sx of [-2.6, 2.6]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(1, 6, 1), mat(0xff4d4d)), sx, 4, 0));
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.9, 8, 6), glow(0x74c0fc)), 0, 15, 0));
  } else if (type === 'sandcastle') {
    for (const sx of [-6, 0, 6]) g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.8, 10, 8), mat(0xf5d6a0, 0xcaa86a, 0.15)), sx, 5, 0));
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(18, 6, 6), mat(0xf5d6a0, 0xcaa86a, 0.15)), 0, 3, 0));
    for (const sx of [-6, 0, 6]) g.add(at(new THREE.Mesh(new THREE.ConeGeometry(2.6, 3, 8), mat(0xf5d6a0)), sx, 11.5, 0));
  } else if (type === 'palm') {
    for (const [px, pz] of [[0, 0], [6, 3], [-5, 4], [2, -5]]) {
      g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.9, 16, 7), mat(0x8a5a00)), px, 8, pz));
      for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; g.add(at(new THREE.Mesh(new THREE.ConeGeometry(1.4, 5, 6), mat(0x2f9e44)), px + Math.cos(a) * 2.6, 16, pz + Math.sin(a) * 2.6)); }
    }
  } else if (type === 'bridge') {
    for (const sx of [-14, 14]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(3, 20, 3), mat(0x9aa7b0)), sx, 10, 0));
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(34, 2.4, 6), mat(0xb0b8c0)), 0, 18, 0));
    for (let i = -2; i <= 2; i++) g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), glow(0xfff3bf)), i * 6, 16.5, 1.6));
  } else if (type === 'carousel') {
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 14, 8), mat(0xffd43b)), 0, 7, 0));
    g.add(at(new THREE.Mesh(new THREE.ConeGeometry(10, 6, 16), mat(0xff6b6b, 0xffb8dc, 0.25)), 0, 15, 0));
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.6, 8, 6), glow(k % 2 ? 0x74c0fc : 0xff8cc6)), Math.cos(a) * 9, 12.5, Math.sin(a) * 9)); }
  }
  g.userData.landmark = type;
  return g;
}

/** Invented (child-visible): a big striped hot-air balloon that drifts slowly across the sky. */
function makeHotAirBalloon() {
  const g = new THREE.Group();
  const env = new THREE.Mesh(new THREE.SphereGeometry(6, 16, 14), mat(0xff5c8a, 0xffb8dc, 0.25));
  env.scale.set(1, 1.15, 1); env.position.y = 14; g.add(env);
  for (let k = 0; k < 6; k++) { const s = new THREE.Mesh(new THREE.TorusGeometry(6.05, 0.35, 6, 20, Math.PI), mat(k % 2 ? 0xffd43b : 0xffffff)); s.position.y = 14; s.rotation.y = (k / 6) * Math.PI * 2; g.add(s); }
  g.add(at(new THREE.Mesh(new THREE.BoxGeometry(3, 2.2, 3), mat(0x8a5a00)), 0, 5, 0));
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4, 4), mat(0x3b1f7a)); rope.position.set(sx * 1.2, 8, sz * 1.2); g.add(rope); }
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), glow(0xfff3bf)), 0, 6.6, 0));
  return g;
}

/** Invented (child-visible): a black/white checkered finish line painted flat across the road at s = 0. */
function makeFinishLine(track) {
  const g = new THREE.Group();
  const w = track.width / 2 - 0.3, cells = 8, cw = (w * 2) / cells, depth = 1.4;
  const p = new THREE.Vector3();
  for (let j = 0; j < 2; j++) {
    for (let i = 0; i < cells; i++) {
      const x = -w + cw * (i + 0.5);
      track.world(j * depth - depth / 2, x, 0.06, p);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(cw * 0.96, depth * 0.96), mat((i + j) % 2 ? 0x101018 : 0xf5f5f5));
      q.position.copy(p);
      q.rotation.x = -Math.PI / 2;
      g.add(q);
    }
  }
  g.userData.finishLine = true;
  return g;
}

/** ROUND 4 item 1: a balloon vendor — a little person holding a bunch of balloons. */
function makeVendor() {
  const g = new THREE.Group();
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 2.4, 8), mat(0xffa94d)), 0, 1.2, 0));
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), mat(0xffd7a8)), 0, 2.9, 0));
  const bun = makeBalloonBunch(); bun.scale.setScalar(0.5); bun.position.set(0.6, 2.2, 0); g.add(bun);
  return g;
}

/** ROUND 4 item 1: a tiny toy train (engine + two carriages) that shuttles across the fair. */
function makeTrain() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 3), mat(0xff6b6b)); body.position.y = 1.6; g.add(body);
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 2, 8), mat(0x333333)), -1.6, 3.6, 0));
  g.add(at(new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.4, 2.8), mat(0xffd43b)), 2, 1.4, 0));
  for (let k = 0; k < 2; k++) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(4, 2.2, 2.6), mat(0x74c0fc)), -6 - k * 5, 1.2, 0));
  for (const [wx] of [[-2], [2], [-7], [-11]]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.4, 10), mat(0x222222)); wh.rotation.x = Math.PI / 2; wh.position.set(wx, 0.7, 1.2); g.add(wh); }
  return g;
}

/** ROUND 4 item 1: a little boat drifting on the water. */
function makeBoat() {
  const g = new THREE.Group();
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 2.4, 1.2, 4), mat(0x8a5a00)), 0, 0.3, 0));
  g.add(at(new THREE.Mesh(new THREE.BoxGeometry(2.4, 1, 3.6), mat(0xd9a066)), 0, 0.7, 0));
  g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3, 4), mat(0xffffff)), 0, 2.6, 0));
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), glow(0xfff3bf)), 0, 3.6, 0));
  return g;
}

/** ROUND 4 item 2: fireflies that glow at night (additive points, drifting softly). */
function makeFireflies(center) {
  const n = 40;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() * 2 - 1) * 60; pos[i * 3 + 1] = 0.5 + Math.random() * 6; pos[i * 3 + 2] = (Math.random() * 2 - 1) * 60; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color: 0xd9f99d, size: 0.7, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
  const pts = new THREE.Points(g, m);
  pts.position.copy(center);
  pts.frustumCulled = false;
  pts.visible = false;
  pts.userData.n = n;
  pts.userData.base = pos.slice();
  return pts;
}

/** Invented (child-visible): a finish-line marshal waving a checkered flag. */
function makeMarshal() {
  const g = new THREE.Group();
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 2.2, 8), mat(0x2b6cb0)), 0, 1.1, 0));
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), mat(0xffd7a8)), 0, 2.6, 0));
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 5), mat(0x888888)), 0.5, 2.2, 0));
  const flag = new THREE.Group();
  flag.position.set(0.5, 3.3, 0);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) {
    const q = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ color: (i + j) % 2 ? 0x101018 : 0xffffff, side: THREE.DoubleSide }));
    q.position.set(i * 0.34 - 0.66, -j * 0.34 + 0.17, 0);
    flag.add(q);
  }
  g.add(flag);
  g.userData.flag = flag;
  return g;
}

/** Invented (child-visible): a little duck that swims on the water and hops when the child honks. */
function makeDuck() {
  const g = new THREE.Group();
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), mat(0xffd43b)), 0, 0.4, 0));
  g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), mat(0xffd43b)), 0.4, 0.8, 0));
  g.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.35, 6), mat(0xff922b)), 0.7, 0.78, 0));
  return g;
}

/** Invented (child-visible): a little roadside marching band that sways along the fair. */
function makeBand() {
  const g = new THREE.Group();
  const cols = [0xff6b6b, 0x74c0fc, 0x69db7c, 0xffd43b];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Group();
    m.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 2, 8), mat(cols[i])), 0, 1, 0));
    m.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.4, 8, 6), mat(0xffd7a8)), 0, 2.3, 0));
    m.position.set(i * 2.2, 0, 0);
    g.add(m);
  }
  return g;
}

export class World {
  constructor(scene, track, race, labels, quality) {
    this.scene = scene;
    this.track = track;
    this.race = race;
    this.root = new THREE.Group();
    scene.add(this.root);
    // per-track sky/fog variant (Sweep A); labels.variant is the track index
    const variant = TRACK_VARIANTS[labels.variant ?? 0] || TRACK_VARIANTS[0];
    this.variant = variant;
    scene.fog = new THREE.Fog(variant.fog, 70, 420);
    scene.background = new THREE.Color(variant.mid);
    const hemi = new THREE.HemisphereLight(0xffc2e8, 0x2a1650, 1.6);
    this.root.add(hemi);
    const sun = new THREE.DirectionalLight(0xffd0a0, 1.3);
    sun.position.set(-1, 0.6, 1.5);
    this.root.add(sun);
    // keep refs so a slow day/night cycle (relax / free roam) can tint the sky and lights (extra #3)
    this._scene = scene; this._hemi = hemi; this._sun = sun; this._dayNight = 0;

    this.sky = makeSky();
    this.sky.traverse((o) => { o.renderOrder = -20; });
    // tint the sky dome's gradient for this track (the dome is the sky group's first child)
    const dome = this.sky.children.find((o) => o.material && o.material.uniforms && o.material.uniforms.top);
    if (dome) {
      dome.material.uniforms.top.value.set(variant.top);
      dome.material.uniforms.mid.value.set(variant.mid);
      dome.material.uniforms.horizon.value.set(variant.horizon);
    }
    this._dome = dome;
    this.root.add(this.sky);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshLambertMaterial({ color: 0x2b1660, emissive: 0x3a1a6e, emissiveIntensity: 0.6 }));
    water.rotation.x = -Math.PI / 2;
    water.position.y = -9;
    this.root.add(water);
    // a soft moving ripple sheen over the water = simple waves (cheap, additive, no geometry displacement)
    this.sheen = makeWaterSheen();
    this.root.add(this.sheen);

    this.root.add(makeRoad(track));
    // Invented (child-visible): a checkered start/finish line on the road
    this.root.add(makeFinishLine(track));
    // and a marshal waving a checkered flag beside the line (skipped on the low tier)
    this.marshal = null;
    if (!(quality && quality.low)) {
      this.marshal = makeMarshal();
      const mp = track.world(2.5, -(track.width / 2 + 2.4), 0);
      this.marshal.position.copy(mp);
      this.marshal.lookAt(mp.x, mp.y, mp.z + 1);
      this.root.add(this.marshal);
    }
    // ROUND 3 item 3: the rainy track gets a glossy wet-ground reflection band (cheap additive sheen)
    if (variant.weather === 'rain') { this.wetSheen = makeWetSheen(track); this.root.add(this.wetSheen); }
    // ROUND 5: the snow track gets settled snow-banks along the shoulders
    if (variant.weather === 'snow') { this.snowGround = makeSnowGround(track); this.root.add(this.snowGround); }
    // ROUND 5: neon signage along the road on the night track
    if (variant.weather === 'stars') { this.neon = makeNeon(track, quality); this.root.add(this.neon); }
    this.root.add(mergeByMaterial(makeStartArch(track, labels)));
    // G2 moulid dressing: fanous strings across the track at three points of every
    // lap (skipped inside tunnels and on the loop, like the lamp posts below).
    const lanterns = new THREE.Group();
    for (const f of [0.22, 0.47, 0.72]) {
      const s = f * track.length;
      if (track.upAt(s).y < 0.9 || race.inTunnel(s)) continue;
      lanterns.add(makeTrackLanternString(track, s));
    }
    if (lanterns.children.length) this.root.add(mergeByMaterial(lanterns));
    for (const f of track.def.arches) this.root.add(makeBalloonArch(track, f * track.length));
    for (const [a, b] of race.tunnels) this.root.add(makeTunnel(track, a, b));
    for (const r of race.ramps) this.root.add(mergeByMaterial(makeRamp(track, r.s)));
    // Spring "boing" pads (A.5): glowing green bounce pads, animated in update().
    this.springObjs = [];
    for (const sp of race.springs || []) {
      const pad = makeSpringPad(track, sp.s, sp.x);
      this.root.add(pad);
      this.springObjs.push(pad.userData.halo);
    }
    // Rainbow boost pads (A.5): rainbow-ringed pads, animated in update().
    this.rainbowObjs = [];
    for (const rb of race.rainbow || []) {
      const pad = makeRainbowPad(track, rb.s, rb.x);
      this.root.add(pad);
      this.rainbowObjs.push(pad.userData.halo);
    }
    // Real rainbow shortcut (ROUND 2 1a): a rainbow arch gate + a rainbow road of stepping stones over the skipped stretch.
    for (const sc of race.shortcuts || []) this.root.add(makeRainbowShortcut(track, sc.s, sc.x, sc.len));

    // lamp posts just outside the barriers
    const lampSrc = makeLampPost();
    const lamps = new THREE.Group();
    const lampGlow = [];
    const lampCol = [];
    for (let s = 10; s < track.length; s += 26) {
      if (track.upAt(s).y < 0.9 || race.inTunnel(s)) continue;
      const side = (Math.floor(s / 26) % 2) * 2 - 1;
      const l = lampSrc.clone();
      const p = track.world(s, side * (track.width / 2 + 1.6), 0);
      l.position.copy(p);
      lamps.add(l);
      lampGlow.push(p.x, p.y + 6.9, p.z);
      lampCol.push(1, 0.85, 0.66);
    }
    this.root.add(mergeByMaterial(lamps));
    if (lampGlow.length) this.root.add(glowPoints(lampGlow, lampCol, 4.5, 0.85));

    // rides and tents around the track
    const box = bounds(track);
    const c = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const R = Math.max(size.x, size.z) / 2;
    if (labels.base && labels.pano !== undefined) { // the level's painted backdrop: a mirrored ring around the whole funfair
      const tex = new THREE.TextureLoader().load(`${labels.base}art/pano${labels.pano + 1}.webp`, undefined, undefined, () => { ring.visible = false; });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.MirroredRepeatWrapping;
      tex.repeat.set(2, 0.66);
      tex.offset.set(0, 0.34);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(R + 330, R + 330, 300, 48, 1, true), new THREE.MeshBasicMaterial({ map: tex, color: variant.panoTint, side: THREE.BackSide, fog: false, depthWrite: false }));
      ring.position.set(c.x, 120, c.z);
      ring.renderOrder = -10;
      this.root.add(ring);
    }
    this.wheels = [];
    const nWheels = quality.low ? 2 : 3;
    let placed = 0;
    for (let k = 0; k < 40 && placed < nWheels; k++) {
      const a = (k / 40) * Math.PI * 2 * 3.1;
      const d = R + 45 + (k % 3) * 25;
      const x = c.x + Math.cos(a) * d;
      const z = c.z + Math.sin(a) * d;
      if (!farFromTrack(track, x, z, 40)) continue;
      const w = makeFerrisWheel();
      w.position.set(x, -9, z);
      w.lookAt(c.x, -9, c.z);
      this.root.add(w);
      this.wheels.push(w);
      placed++;
    }
    let tents = 0;
    const tentGroup = new THREE.Group();
    const maxTents = quality.low ? 8 : 14;
    for (let k = 0; k < 200 && tents < maxTents; k++) {
      const a = Math.random() * Math.PI * 2;
      const d = R * (0.3 + Math.random() * 1.1);
      const x = c.x + Math.cos(a) * d;
      const z = c.z + Math.sin(a) * d;
      if (!farFromTrack(track, x, z, track.width / 2 + 10)) continue;
      const t = makeTent(tents);
      t.position.set(x, -9 + 0.01, z);
      // a little island deck under each tent
      const deck = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 1, 16), mat(0x5c3a9e));
      deck.position.set(x, -9, z);
      tentGroup.add(deck);
      t.position.y = -8.5;
      tentGroup.add(t);
      tents++;
    }
    this.root.add(mergeByMaterial(tentGroup));

    // Phase 2: a living world — a cheering crowd, per-track weather, birds and a carousel.
    this.crowd = new Crowd(track, quality);
    this.root.add(this.crowd.mesh);
    this.weather = new Weather(variant.weather, c, Math.max(60, R * 0.8), quality);
    if (this.weather.ok) this.root.add(this.weather.pts);
    this.birds = makeBirds(c);
    this.root.add(this.birds);
    this.carousels = [];
    const nCar = quality && quality.low ? 0 : 1;
    let cplaced = 0;
    for (let k = 0; k < 60 && cplaced < nCar; k++) {
      const a = (k / 60) * Math.PI * 2 * 1.7;
      const d = R + 30 + (k % 3) * 22;
      const x = c.x + Math.cos(a) * d;
      const z = c.z + Math.sin(a) * d;
      if (!farFromTrack(track, x, z, 34)) continue;
      const car = makeCarousel();
      car.position.set(x, -9, z);
      this.root.add(car);
      this.carousels.push(car);
      cplaced++;
    }

    // A dancing-crowd stage (A.10): a lit bandstand set piece far from the road, with bobbing dancers. Skipped on the low tier.
    this.danceStages = [];
    const nStage = quality && quality.low ? 0 : 1;
    let stPlaced = 0;
    for (let k = 0; k < 80 && stPlaced < nStage; k++) {
      const a = (k / 80) * Math.PI * 2 * 1.3 + 1.2;
      const d = R + 70 + (k % 3) * 20;
      const x = c.x + Math.cos(a) * d;
      const z = c.z + Math.sin(a) * d;
      if (!farFromTrack(track, x, z, 46)) continue;
      const st = makeDanceStage();
      st.position.set(x, -9, z);
      st.lookAt(c.x, -9, c.z);
      this.root.add(st);
      this.danceStages.push(st);
      stPlaced++;
    }

    // Waving flags/banners around the fairground (ROUND 2 item 7): code-drawn poles + fluttering cloth,
    // placed well off the racing line. Skipped entirely on the low performance tier so the 30 fps floor holds.
    this.flags = [];
    const nFlag = quality && quality.low ? 0 : 7;
    let fplaced = 0;
    const flagCols = [0xff5c8a, 0xffd43b, 0x74c0fc, 0x69db7c, 0xb197fc];
    for (let k = 0; k < 90 && fplaced < nFlag; k++) {
      const a = (k / 90) * Math.PI * 2 * 1.1 + 0.4;
      const d = R + 16 + (k % 4) * 8;
      const x = c.x + Math.cos(a) * d;
      const z = c.z + Math.sin(a) * d;
      if (!farFromTrack(track, x, z, 22)) continue;
      const fl = makeFlag(flagCols[fplaced % flagCols.length]);
      fl.position.set(x, -9, z);
      fl.lookAt(c.x, -9, c.z);
      fl.userData.phase = fplaced * 1.7;
      this.root.add(fl);
      this.flags.push(fl);
      fplaced++;
    }

    // Invented set piece: floating balloon bunches around the fairground (bobbing), skipped on the low tier.
    this.balloonBunches = [];
    const nBB = quality && quality.low ? 0 : 5;
    let bbplaced = 0;
    for (let k = 0; k < 70 && bbplaced < nBB; k++) {
      const a = (k / 70) * Math.PI * 2 * 1.3 + 2.1;
      const d = R + 22 + (k % 3) * 10;
      const x = c.x + Math.cos(a) * d;
      const z = c.z + Math.sin(a) * d;
      if (!farFromTrack(track, x, z, 24)) continue;
      const bb = makeBalloonBunch();
      bb.position.set(x, -9, z);
      bb.userData.phase = bbplaced * 2.3;
      this.root.add(bb);
      this.balloonBunches.push(bb);
      bbplaced++;
    }

    // ROUND 3 item 4: a distinct far landmark on the horizon for this track (skipped on the low tier).
    this.landmark = null;
    if (!(quality && quality.low) && LANDMARKS[track.def.id]) {
      const lm = makeLandmark(track.def.id);
      for (let k = 0; k < 40 && lm && !this.landmark; k++) {
        const a = (k / 40) * Math.PI * 2 + 0.7;
        const D = R + 95 + (k % 3) * 25;
        const x = c.x + Math.cos(a) * D;
        const z = c.z + Math.sin(a) * D;
        if (!farFromTrack(track, x, z, 72)) continue;
        lm.position.set(x, -9, z);
        lm.lookAt(c.x, -9, c.z);
        this.root.add(lm);
        this.landmark = lm;
      }
    }

    // Invented (child-visible): a big hot-air balloon drifting slowly across the sky (skipped on the low tier)
    this.hotAir = null;
    if (!(quality && quality.low)) {
      const hb = makeHotAirBalloon();
      hb.userData.base = new THREE.Vector3(c.x + 55, 30, c.z - 70);
      hb.position.copy(hb.userData.base);
      this.root.add(hb);
      this.hotAir = hb;
    }

    // ROUND 4 item 1: world life — balloon vendors, a shuttling little train and a drifting boat (skipped on the low tier)
    this.vendors = [];
    this.train = null; this.boat = null;
    if (!(quality && quality.low)) {
      for (const [k, a] of [[0, 0.6], [1, 3.4]]) {
        const v = makeVendor();
        const D = R + 18;
        v.position.set(c.x + Math.cos(a) * D, -9, c.z + Math.sin(a) * D);
        v.lookAt(c.x, -9, c.z);
        this.root.add(v); this.vendors.push(v);
      }
      this.train = makeTrain();
      this.train.position.set(c.x - 70, -8.6, c.z + R + 16);
      this.train.userData.bx = this.train.position.x;
      this.root.add(this.train);
      this.boat = makeBoat();
      this.boat.position.set(c.x + R + 26, -8.4, c.z - 40);
      this.boat.userData.bz = this.boat.position.z;
      this.root.add(this.boat);
    }

    // Invented (child-visible): little ducks on the water that hop when the child honks
    this.ducks = [];
    this.duckHop = 0;
    if (!(quality && quality.low)) {
      for (let k = 0; k < 5; k++) {
        const d = makeDuck();
        const a = (k / 5) * Math.PI * 2 + 1.1;
        const D = R + 40 + (k % 2) * 20;
        d.position.set(c.x + Math.cos(a) * D, -8.6, c.z + Math.sin(a) * D);
        d.userData.by = -8.6; d.userData.phase = k * 1.3;
        this.root.add(d); this.ducks.push(d);
      }
    }

    // Invented (child-visible): a roadside marching band that sways along (skipped on the low tier)
    this.band = null;
    if (!(quality && quality.low)) {
      this.band = makeBand();
      const a = 2.0, D = R + 34;
      this.band.position.set(c.x + Math.cos(a) * D, -9, c.z + Math.sin(a) * D);
      this.band.lookAt(c.x, -9, c.z);
      this.band.userData.bx = this.band.position.x;
      this.root.add(this.band);
    }

    // ROUND 4 item 2: fireflies that glow once it is dark (created unless the low tier)
    this.fireflies = null;
    if (!(quality && quality.low)) { this.fireflies = makeFireflies(c); this.root.add(this.fireflies); }

    // hazards
    this.hazardObjs = race.hazards.map((h) => {
      if (h.type === 'teacups') {
        const cups = [0xff8cc6, 0x74c0fc, 0xffd43b].map((col) => makeTeacup(col));
        for (const cup of cups) this.root.add(cup);
        // a round, glowing ride floor painted on the road
        const floor = new THREE.Mesh(new THREE.CircleGeometry(track.width * 0.48, 36), new THREE.MeshBasicMaterial({ color: 0xffd6f5, transparent: true, opacity: 0.18, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
        placeOnTrack(floor, track, h.s, 0, 0.03);
        floor.rotateX(-Math.PI / 2);
        this.root.add(floor);
        return { h, cups };
      }
      const obj = h.type === 'boat' ? makeSwingBoat(track.width) : makeHammer(track.width);
      placeOnTrack(obj, track, h.s);
      this.root.add(obj);
      return { h, obj };
    });

    // pickups: all item boxes in two instanced draws, glows and tickets as points
    const nb = race.boxes.length;
    this.boxMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), mat(0x845ef7, 0x845ef7, 0.5), nb);
    const rib = mergeGeometries([new THREE.BoxGeometry(1.17, 0.24, 0.24), new THREE.BoxGeometry(0.24, 0.24, 1.17), new THREE.BoxGeometry(0.24, 1.17, 0.24)]);
    this.ribMesh = new THREE.InstancedMesh(rib, glow(0xffd43b), nb);
    this.boxMesh.frustumCulled = false;
    this.ribMesh.frustumCulled = false;
    this.boxBase = race.boxes.map((bx) => {
      const o = placeOnTrack(new THREE.Object3D(), track, bx.s, bx.x, 1.2);
      o.updateMatrix();
      return o.matrix.clone();
    });
    this.root.add(this.boxMesh, this.ribMesh);
    const bp = [];
    const bc = [];
    for (const m of this.boxBase) {
      const v = new THREE.Vector3().setFromMatrixPosition(m);
      bp.push(v.x, v.y, v.z);
      bc.push(0.7, 0.6, 1);
    }
    this.boxGlow = glowPoints(bp, bc, 3.2, 0.8);
    this.root.add(this.boxGlow);
    const tp = [];
    const tc = [];
    const hc = [];
    this.ticketBase = race.tickets.map((tk) => {
      const v = track.world(tk.s, tk.x, 1.1);
      tp.push(v.x, v.y, v.z);
      tc.push(1, 1, 1);
      hc.push(1, 0.83, 0.23);
      return { v, up: track.upAt(tk.s) };
    });
    this.ticketHalo = glowPoints(tp.slice(), hc, 2.6, 0.5);
    this.ticketPts = glowPoints(tp, tc, 1.7, 1, ticketTexture());
    this.ticketPts.material.blending = THREE.NormalBlending;
    this.ticketPts.material.alphaTest = 0.3;
    this.ticketPts.material.depthWrite = true;
    this.root.add(this.ticketHalo, this.ticketPts);

    // Secrets to find (extra #2): a golden ticket (bright gold) and a hidden mascot (pink sparkle) per track.
    this.goldenObjs = (race.goldens || []).map((g) => {
      const v = track.world(g.s, g.x, 1.5);
      const sp = glowSprite(0xffd43b, 4.2, 0.95); sp.position.copy(v);
      this.root.add(sp); return { sp, base: v.clone() };
    });
    this.mascotObjs = (race.mascots || []).map((mk) => {
      const v = track.world(mk.s, mk.x, 1.5);
      const sp = glowSprite(0xff8cc6, 3.6, 0.95); sp.position.copy(v);
      this.root.add(sp); return { sp, base: v.clone() };
    });
    // Interactive funfair spots (extra #4): bell (gold), fountain (blue), bubbles (pink) — soft glowing waypoints.
    this.funObjs = (race.fun || []).map((z) => {
      const v = track.world(z.s, z.x, 1.2);
      const col = z.kind === 'bell' ? 0xffd43b : z.kind === 'fountain' ? 0x74c0fc : 0xff8cc6;
      const sp = glowSprite(col, 3.2, 0.85); sp.position.copy(v);
      this.root.add(sp); return { sp, base: v.clone() };
    });

    this.fireworks = new Fireworks(this.root, c, R + 60);
    this.time = 0;
  }

  /** Slow day→dusk→night cycle for relax/free-roam (extra #3). k in [0,1): 0 golden day, ~0.5 dusk, ~0.95 night. Gentle, no flicker. */
  setDayNight(k) {
    if (!this._hemi || !this._scene) return;
    const night = Math.max(0, Math.min(1, (k - 0.35) / 0.6));
    this._dayNight = night;
    this._hemi.intensity = 1.6 - night * 0.9;
    if (this._sun) this._sun.intensity = 1.3 - night * 1.05;
    try {
      this._hemi.color.lerpColors(new THREE.Color(0xffc2e8), new THREE.Color(0x3a2a6a), night);
      if (this._scene.fog) this._scene.fog.color.lerpColors(new THREE.Color(this.variant.fog), new THREE.Color(0x0a0620), night);
      if (this._dome) this._dome.material.uniforms.mid.value.lerpColors(new THREE.Color(this.variant.mid), new THREE.Color(0x0a0a2e), night);
    } catch (_) { /* unexpected material shape: skip tint */ }
  }

  /** Invented (child-visible): ducks hop for a moment when the child honks the horn. */
  reactDucks() { this.duckHop = 0.8; }

  update(dt, camera, reduceMotion) {
    this.time += dt;
    const t = this.time;
    for (const w of this.wheels) w.userData.wheel.rotation.z = t * 0.12;
    for (const ho of this.hazardObjs) {
      if (ho.cups) {
        this.race.teacups(ho.h).forEach((p, i) => {
          placeOnTrack(ho.cups[i], this.track, p.s, p.x, 0);
          ho.cups[i].rotateY(t * 2.4 + i);
        });
      } else {
        // the swing puts the heavy end exactly where the simulation checks for hits (track x = -local x)
        const L = ho.h.type === 'boat' ? 11.4 : 8.8;
        const x = this.race._hazardX(ho.h);
        ho.obj.userData.pivot.rotation.z = Math.asin(Math.max(-1, Math.min(1, -x / L)));
      }
    }
    // quality loop (ROUND 2 item 12): reuse one scratch pool instead of allocating matrices/vectors every frame
    const U = (this._upd ||= { spin: new THREE.Matrix4(), rot: new THREE.Matrix4(), euler: new THREE.Euler(0.6, 0, 0.6), hidden: new THREE.Matrix4().makeScale(0, 0, 0), m: new THREE.Matrix4(), v: new THREE.Vector3() });
    const spin = U.spin.makeRotationY(t * 2).multiply(U.rot.makeRotationFromEuler(U.euler));
    const hidden = U.hidden;
    const m = U.m;
    const v = U.v;
    const gp = this.boxGlow.geometry.attributes.position;
    this.race.boxes.forEach((bx, i) => {
      if (bx.live) m.multiplyMatrices(this.boxBase[i], spin);
      else m.copy(hidden);
      this.boxMesh.setMatrixAt(i, m);
      this.ribMesh.setMatrixAt(i, m);
      v.setFromMatrixPosition(this.boxBase[i]);
      gp.setXYZ(i, v.x, bx.live ? v.y : -999, v.z);
    });
    this.boxMesh.instanceMatrix.needsUpdate = true;
    this.ribMesh.instanceMatrix.needsUpdate = true;
    gp.needsUpdate = true;
    const tp = this.ticketPts.geometry.attributes.position;
    const hp = this.ticketHalo.geometry.attributes.position;
    this.race.tickets.forEach((tk, i) => {
      const { v: base, up } = this.ticketBase[i];
      const bob = Math.sin(t * 3 + tk.s) * 0.15;
      if (tk.live) {
        tp.setXYZ(i, base.x + up.x * bob, base.y + up.y * bob, base.z + up.z * bob);
        hp.setXYZ(i, base.x, base.y, base.z);
      } else {
        tp.setXYZ(i, 0, -999, 0);
        hp.setXYZ(i, 0, -999, 0);
      }
    });
    tp.needsUpdate = true;
    hp.needsUpdate = true;
    (this.race.goldens || []).forEach((g, i) => { const o = this.goldenObjs[i]; if (!o) return; o.sp.visible = g.live; if (g.live) o.sp.position.y = o.base.y + Math.sin(t * 3 + i) * 0.25; });
    (this.race.mascots || []).forEach((mk, i) => { const o = this.mascotObjs[i]; if (!o) return; o.sp.visible = mk.live; if (mk.live) o.sp.position.y = o.base.y + Math.sin(t * 2.5 + i) * 0.3; });
    (this.race.fun || []).forEach((f, i) => { const o = this.funObjs[i]; if (o) o.sp.position.y = o.base.y + Math.sin(t * 2 + i) * 0.15; });
    // spring pads: the halo breathes so the pad reads as "bounce here"
    (this.springObjs || []).forEach((h, i) => { if (!h) return; const k = 0.5 + 0.5 * Math.sin(t * 3 + i); h.material.opacity = 0.35 + 0.3 * k; h.scale.setScalar(3.6 + 1.2 * k); });
    // rainbow pads: a brighter, faster sparkle to invite the boost
    (this.rainbowObjs || []).forEach((h, i) => { if (!h) return; const k = 0.5 + 0.5 * Math.sin(t * 5 + i); h.material.opacity = 0.4 + 0.35 * k; h.scale.setScalar(3.8 + 1.6 * k); });
    this.fireworks.update(dt);
    // ---- living world animation ----
    if (this.crowd) this.crowd.update(dt, this.race.player.s, this.track, !!reduceMotion);
    if (this.weather && this.weather.ok && camera) this.weather.update(dt, camera.position);
    if (this.sheen) { const tex = this.sheen.material.map; tex.offset.y += dt * 0.015; tex.offset.x += dt * 0.006; }
    // wet-ground reflection shimmer on the rainy track (stilled under reduce-motion)
    if (this.wetSheen) this.wetSheen.material.opacity = reduceMotion ? 0.14 : 0.12 + 0.05 * Math.sin(t * 2);
    for (const car of this.carousels || []) car.userData.turn.rotation.y = t * 0.5;
    // dancing-crowd stage: dancers bob and sway (still under reduce-motion? tiny motion, kept gentle)
    for (const st of this.danceStages || []) {
      for (const { d, phase } of st.userData.dancers) {
        d.position.y = 2.3 + (reduceMotion ? 0 : Math.abs(Math.sin(t * 4 + phase)) * 0.5);
        d.rotation.y = reduceMotion ? 0 : Math.sin(t * 2 + phase) * 0.5;
      }
    }
    // waving flags/banners: each cloth strip flutters from the pole (still under reduce-motion)
    for (const fl of this.flags || []) {
      const strips = fl.userData.strips || [];
      const phase = fl.userData.phase || 0;
      for (let i = 0; i < strips.length; i++) {
        strips[i].rotation.x = reduceMotion ? 0 : Math.sin(t * 2.6 + phase + i * 0.7) * 0.3;
        strips[i].rotation.z = reduceMotion ? 0 : Math.cos(t * 2.0 + phase + i * 0.5) * 0.08;
      }
      fl.rotation.z = reduceMotion ? 0 : Math.sin(t * 1.3 + phase) * 0.04;
    }
    // floating balloon bunches bob gently (still under reduce-motion)
    for (const bb of this.balloonBunches || []) {
      const phase = bb.userData.phase || 0;
      for (const b of bb.userData.balloons) {
        const u = b.userData;
        b.position.y = u.by + (reduceMotion ? 0 : Math.sin(t * 1.6 + phase + u.phase) * 0.25);
        b.position.x = u.bx + (reduceMotion ? 0 : Math.sin(t * 1.1 + phase + u.phase) * 0.12);
      }
    }
    // hot-air balloon drifts across the sky (still under reduce-motion)
    if (this.hotAir) {
      const b = this.hotAir.userData.base;
      if (reduceMotion) this.hotAir.position.copy(b);
      else {
        this.hotAir.position.x = b.x + Math.sin(t * 0.06) * 40;
        this.hotAir.position.z = b.z + Math.cos(t * 0.05) * 30;
        this.hotAir.position.y = b.y + Math.sin(t * 0.2) * 2;
      }
    }
    // ROUND 4 item 1: the little train shuttles and the boat drifts (still under reduce-motion)
    if (this.train) this.train.position.x = this.train.userData.bx + (reduceMotion ? 0 : Math.sin(t * 0.12) * 70);
    if (this.boat) this.boat.position.z = this.boat.userData.bz + (reduceMotion ? 0 : Math.sin(t * 0.03) * 55);
    // ROUND 4 item 2: fireflies appear at night and drift (stilled under reduce-motion)
    if (this.marshal) this.marshal.userData.flag.rotation.z = reduceMotion ? 0.3 : 0.3 + Math.sin(t * 6) * 0.5; // marshal waves the flag
    // ducks hop for a moment after a honk (stilled under reduce-motion)
    if (this.duckHop > 0) this.duckHop -= dt;
    if (this.ducks.length) for (const d of this.ducks) { const hop = (this.duckHop > 0 && !reduceMotion) ? Math.abs(Math.sin((0.8 - this.duckHop) * 20 + d.userData.phase)) * 1.2 : 0; d.position.y = d.userData.by + hop; }
    if (this.fireflies) {
      this.fireflies.visible = (this._dayNight || 0) > 0.35;
      if (this.fireflies.visible && !reduceMotion) {
        const arr = this.fireflies.geometry.attributes.position.array;
        const base = this.fireflies.userData.base;
        for (let i = 0; i < this.fireflies.userData.n; i++) {
          const o = i * 3;
          arr[o] = base[o] + Math.sin(t * 0.8 + i) * 1.5;
          arr[o + 1] = base[o + 1] + Math.sin(t * 1.3 + i * 1.7) * 0.8;
          arr[o + 2] = base[o + 2] + Math.cos(t * 0.7 + i) * 1.5;
        }
        this.fireflies.geometry.attributes.position.needsUpdate = true;
      }
    }
    // the roadside band sways along (still under reduce-motion)
    if (this.band) {
      this.band.position.x = this.band.userData.bx + (reduceMotion ? 0 : Math.sin(t * 0.4) * 6);
      this.band.children.forEach((m, i) => { m.position.y = reduceMotion ? 0 : Math.abs(Math.sin(t * 3 + i)) * 0.2; });
    }
    if (this.birds) {
      const bd = this.birds.userData;
      for (const b of bd.birds) {
        const a = t * b.sp + b.phase;
        b.b.position.set(bd.center.x + Math.cos(a) * b.r, b.h, bd.center.z + Math.sin(a) * b.r);
        b.b.rotation.y = -a;
        if (!reduceMotion) {
          const flap = Math.sin(t * 9 + b.phase) * 0.5;
          b.wings[0].rotation.z = flap;
          b.wings[1].rotation.z = -flap;
        }
      }
    }
  }

  dispose() {
    this.scene.remove(this.root);
    this.root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
  }
}
