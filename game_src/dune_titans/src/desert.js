// The rally's desert: a sky with a low sun, rippled sand, a rutted track, layered red mesas, boulders, marker
// stones and flags, oasis water and palms. One look per leg, so no two legs are alike.
import * as THREE from 'three';
import { makeSkyDome, envFromSky, makeSun } from '../../cozy_kit/cine.js';
import { sand, trackSand, strata, mesaGeometry, rockGeometry } from '../../cozy_kit/surfaces.js';
import { pointAt, HALF_W, WALL } from './track.js';

export const LOOKS = [
  // 1 Siwa -> the Great Sand Sea: golden afternoon
  { top: 0x3f7cc4, mid: 0x9cc4e4, horizon: 0xf2cfa4, sun: 0xffd9a0, sunDir: [-0.35, 0.2, 0.92], lightDir: [-0.55, 0.46, 0.7], sunLight: 0xffd0a0, sunPower: 3.0, hemi: [0xd4e0f4, 0x8a5434, 0.8], clouds: 0.25, cloudColor: 0xffe2c4,
    sand: [0xdca470, 0xb0734a], track: [0xc48a5c, 0x8e5634], rock: [0xc4683c, 0x843a22], mesas: 1, mesaTall: 1, boulders: 1, fog: [130, 760], grade: { tint: 0xfff6ee, saturation: 1.1, strength: 0.4, exposure: 0.92, rays: 0.45, threshold: 1.35 }, flag: 0xd8241a },
  // 2 Sand Sea -> Bahariya: hard noon, big dunes
  { top: 0x2f7fd8, mid: 0x86c4f0, horizon: 0xdcecf4, sun: 0xfff4d8, sunDir: [0.3, 0.75, 0.6], lightDir: [0.35, 0.8, 0.45], sunLight: 0xfff0d8, sunPower: 3.0, hemi: [0xcfe6ff, 0xc09258, 0.85], clouds: 0.45, cloudColor: 0xffffff,
    sand: [0xf4d092, 0xd8a45c], track: [0xe4b878, 0xb8844a], rock: [0xd89a5c, 0xa06036], mesas: 0.35, mesaTall: 0.5, dunes: 1, boulders: 0.5, fog: [120, 700], grade: { tint: 0xfffaf0, saturation: 1.12, strength: 0.4, exposure: 0.92, rays: 0.35 }, flag: 0x1a6ad8 },
  // 3 the White Desert: chalk mushrooms under a pale morning
  { top: 0x5a9ae0, mid: 0xbcd8f4, horizon: 0xf8e0d4, sun: 0xfff0e0, sunDir: [-0.6, 0.3, 0.74], lightDir: [-0.65, 0.5, 0.55], sunLight: 0xffe8d0, sunPower: 2.6, hemi: [0xdce8ff, 0xc0a080, 0.9], clouds: 0.5, cloudColor: 0xfff4ec,
    sand: [0xead2a8, 0xc8a878], track: [0xdcc092, 0xae8e62], rock: [0xfbf6ec, 0xd8ccba], mesas: 0.6, mesaTall: 0.6, chalk: 1, boulders: 1.2, fog: [100, 660], grade: { tint: 0xfdfbff, saturation: 1.02, strength: 0.4, exposure: 0.88, rays: 0.4 }, flag: 0xe85a1a },
  // 4 the Black Desert: dark cone hills, hazy
  { top: 0x6a86a8, mid: 0xc8b49a, horizon: 0xe4cca4, sun: 0xffe4b0, sunDir: [0.55, 0.28, 0.79], lightDir: [0.6, 0.45, 0.6], sunLight: 0xffdcaa, sunPower: 2.8, hemi: [0xe8dcc8, 0x6a5238, 0.85], clouds: 0.35, cloudColor: 0xe8d8c0,
    sand: [0xd0a86c, 0x8a6a44], track: [0xb89060, 0x70543a], rock: [0x4a3c34, 0x1e1a18], mesas: 1.1, mesaTall: 0.8, cones: 1, boulders: 1.6, fog: [70, 540], grade: { tint: 0xfff4e4, saturation: 1.04, strength: 0.45, exposure: 0.95, rays: 0.6 }, flag: 0xf0b414 },
  // 5 Farafra oasis: water, palms, green
  { top: 0x2878c8, mid: 0x7cc8e8, horizon: 0xe8ecd8, sun: 0xfff2d0, sunDir: [-0.45, 0.5, 0.74], lightDir: [-0.5, 0.65, 0.55], sunLight: 0xfff0d0, sunPower: 2.8, hemi: [0xcfeaff, 0x8a8a4a, 0.85], clouds: 0.55, cloudColor: 0xffffff,
    sand: [0xdcb878, 0xa89050], track: [0xc89c64, 0x8c6a3e], rock: [0xc08a5a, 0x7a5034], mesas: 0.5, mesaTall: 0.6, boulders: 0.6, palms: 1, water: 1, fog: [120, 700], grade: { tint: 0xf8fff4, saturation: 1.14, strength: 0.4, exposure: 0.93, rays: 0.35 }, flag: 0x18a05a },
  // 6 the cup in Dakhla: sunset into dusk, lanterns along the road
  { top: 0x1e2a66, mid: 0x9a6a98, horizon: 0xf6a468, sun: 0xff8a3a, sunDir: [-0.2, 0.09, 0.97], lightDir: [-0.45, 0.28, 0.84], sunLight: 0xffb080, sunPower: 2.4, hemi: [0x9aa0e0, 0x5a3a34, 1.2], clouds: 0.5, cloudColor: 0xff9a80, stars: 0.7,
    sand: [0xc4906c, 0x865a44], track: [0xac7c5c, 0x6e4836], rock: [0x94503e, 0x4e2c34], mesas: 1, mesaTall: 1.1, boulders: 0.9, palms: 0.45, lamps: 1, fog: [90, 640], grade: { tint: 0xf6f0ff, saturation: 1.0, strength: 0.65, exposure: 0.98, rays: 0.7 }, flag: 0xd8241a },
];

const rnd = (a, b) => { const n = Math.sin(a * 91.3 + b * 47.9) * 43758.5453; return n - Math.floor(n); };
const CELL = 260;

/** Instances grouped by ground cell, so far and unseen groups cost nothing. items: [x, y, z, sx, sy, sz, ry, shade] */
function scatter(scene, geo, mat, items, cells, shadow) {
  const groups = new Map();
  for (const it of items) {
    const k = `${Math.floor(it[0] / CELL)},${Math.floor(it[2] / CELL)}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(it);
  }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  for (const list of groups.values()) {
    const mesh = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach(([x, y, z, sx, sy, sz, ry, shade], i) => {
      q.setFromAxisAngle(up, ry);
      m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, c.setScalar(shade ?? 1));
    });
    mesh.computeBoundingSphere();
    mesh.castShadow = !!shadow;
    mesh.receiveShadow = true;
    mesh.userData.keep = true;
    scene.add(mesh);
    cells.push(mesh);
  }
}

function palmGeometry(lite) {
  const trunk = new THREE.CylinderGeometry(0.16, 0.3, 6, lite ? 6 : 9, 8);
  const p = trunk.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) + 3;
    const ring = Math.round(y / 0.75) % 2 ? 1.12 : 0.94;
    p.setXYZ(i, p.getX(i) * ring + Math.sin(y * 0.35) * 0.35, y, p.getZ(i) * ring);
  }
  trunk.computeVertexNormals();
  // fronds: a tapered, drooping, ragged blade
  const fronds = [];
  for (let f = 0; f < 9; f++) {
    const g = new THREE.PlaneGeometry(1, 3.4, 4, lite ? 6 : 12);
    const q = g.attributes.position;
    for (let i = 0; i < q.count; i++) {
      const t = q.getY(i) / 3.4 + 0.5;
      const x = q.getX(i);
      const rag = Math.abs(x) > 0.4 && Math.round(t * 12) % 2 ? 0.45 : 1;
      q.setXYZ(i, x * (1.15 - t) * rag, Math.sin(t * 2.3) * 1.1 - t * t * 1.5 - Math.abs(x) * 0.35, t * 3.4);
    }
    g.computeVertexNormals();
    g.rotateY((f / 9) * Math.PI * 2);
    g.translate(Math.sin(6 * 0.35) * 0.35, 6, 0);
    fronds.push(g);
  }
  return { trunk, fronds };
}

function merge(list) {
  let nv = 0, ni = 0;
  for (const g of list) { nv += g.attributes.position.count; ni += g.index.count; }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), I = new Uint32Array(ni);
  let v = 0, k = 0;
  for (const g of list) {
    P.set(g.attributes.position.array, v * 3);
    N.set(g.attributes.normal.array, v * 3);
    for (let i = 0; i < g.index.count; i++) I[k++] = g.index.getX(i) + v;
    v += g.attributes.position.count;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(P, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  out.setIndex(new THREE.BufferAttribute(I, 1));
  return out;
}

/** Builds everything that is desert into `scene`. Returns { look, sky, sun, env, update(camera, time), dispose() }. */
export function buildDesert(renderer, scene, tr, round, { cx, cz, lite }) {
  const look = LOOKS[round % LOOKS.length];
  scene.fog = new THREE.Fog(look.horizon, look.fog[0], look.fog[1]);
  scene.background = new THREE.Color(look.horizon);
  const sky = makeSkyDome(look);
  scene.add(sky);
  const env = envFromSky(renderer, look, look.sand[1]);
  scene.environment = env.texture;
  if ('environmentIntensity' in scene) scene.environmentIntensity = 0.55;
  scene.add(new THREE.HemisphereLight(look.hemi[0], look.hemi[1], look.hemi[2]));
  const sun = makeSun(scene, look, { lite });
  const size = lite ? 256 : 512;

  // the open sand
  const floorTex = sand(look.sand[0], look.sand[1], size);
  for (const t of [floorTex.map, floorTex.normalMap]) t.repeat.set(3000 / 16, 3000 / 16);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ map: floorTex.map, normalMap: floorTex.normalMap, roughness: 0.96, metalness: 0 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(cx, -0.06, cz);
  floor.receiveShadow = true;
  floor.userData.keep = true;
  scene.add(floor);

  // the track
  const rt = trackSand(look.track[0], look.track[1], size);
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= tr.N; i++) {
    const l = pointAt(tr, i, -HALF_W - 1), r = pointAt(tr, i, HALF_W + 1);
    pos.push(l.x, 0.02, l.z, r.x, 0.02, r.z);
    const v = (i * tr.step) / 22;
    uv.push(0, v, 1, v);
    if (i < tr.N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const rg = new THREE.BufferGeometry();
  rg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  rg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  rg.setIndex(idx);
  rg.computeVertexNormals();
  if (rg.attributes.normal.getY(0) < 0) { // wind the triangles the other way if they face down
    for (let k = 0; k < idx.length; k += 3) { const t = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = t; }
    rg.setIndex(idx);
    rg.computeVertexNormals();
  }
  const road = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: rt.map, normalMap: rt.normalMap, roughness: 0.92, metalness: 0, side: THREE.DoubleSide }));
  road.receiveShadow = true;
  road.userData.keep = true;
  scene.add(road);

  // rock: mesas far, boulders near, marker stones on the edge
  const rockTex = strata(look.rock[0], look.rock[1], size);
  const rockMat = new THREE.MeshStandardMaterial({ map: rockTex.map, normalMap: rockTex.normalMap, roughness: 0.95, metalness: 0 });
  const stoneTex = strata(look.rock[0], look.rock[1], 128);
  const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex.map, roughness: 0.95, metalness: 0, flatShading: true });
  const cells = [];
  const samples = [];
  for (let i = 0; i < tr.N; i += 4) { const p = pointAt(tr, i, 0); samples.push(p.x, p.z); }
  const clear = (x, z, r) => {
    const d = (WALL + 4 + r) ** 2;
    for (let i = 0; i < samples.length; i += 2) { const dx = samples[i] - x, dz = samples[i + 1] - z; if (dx * dx + dz * dz < d) return false; }
    return true;
  };

  const variants = [0, 1, 2, 3].map((n) => mesaGeometry(n + round * 7, {
    segs: lite ? 22 : 40, rings: lite ? 9 : 18,
    taper: look.cones ? 0.88 : look.chalk ? (n % 2 ? -0.35 : 0.45) : 0.18 + n * 0.07,
    rough: look.cones ? 0.18 : 0.34,
  }));
  const mesas = [[], [], [], []];
  const step = Math.max(2, Math.round(30 / tr.step));
  for (let i = 0; i < tr.N; i += step) {
    for (const side of [-1, 1]) {
      const a = rnd(i, side + 3);
      if (a > 0.62 * look.mesas) continue;
      const far = WALL + 14 + rnd(i, side + 9) ** 2 * 190;
      const big = far > 60;
      const r = (big ? 14 + rnd(i, side) * 30 : 4 + rnd(i, side) * 7) * (look.chalk ? 0.45 : 1);
      const h = (big ? 18 + rnd(side, i) * 46 : 6 + rnd(side, i) * 12) * look.mesaTall * (look.chalk ? 0.6 : 1);
      const p = pointAt(tr, i, side * (far + r));
      if (!clear(p.x, p.z, r * 1.25)) continue;
      mesas[Math.floor(rnd(i, side + 1) * 4)].push([p.x, -0.6, p.z, r, h, r * (0.7 + rnd(i, 5) * 0.5), a * 20, 0.86 + rnd(i, 7) * 0.24]);
    }
  }
  variants.forEach((g, n) => scatter(scene, g, rockMat, mesas[n], cells, false));

  if (look.dunes) {
    const dg = new THREE.SphereGeometry(1, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    const dunes = [];
    for (let i = 0; i < tr.N; i += step * 2) {
      for (const side of [-1, 1]) {
        const r = 22 + rnd(i, side) * 40;
        const p = pointAt(tr, i, side * (WALL + 30 + r + rnd(side, i) * 90));
        if (clear(p.x, p.z, r)) dunes.push([p.x, -0.3, p.z, r, 4 + rnd(i, 2) * 10, r * 0.55, rnd(i, 4) * 6, 1]);
      }
    }
    scatter(scene, dg, new THREE.MeshStandardMaterial({ color: look.sand[0], roughness: 1 }), dunes, cells, false);
  }

  const rocks = [rockGeometry(1, lite ? 0 : 1), rockGeometry(2, lite ? 0 : 1)];
  const big = [[], []], small = [];
  const nstep = Math.max(1, Math.round(5 / tr.step));
  for (let i = 0; i < tr.N; i += nstep) {
    for (const side of [-1, 1]) {
      // marker stones where the soft wall is
      const s0 = 0.35 + rnd(i, side) * 0.4;
      const p = pointAt(tr, i, side * (WALL + 0.6 + rnd(side, i)));
      small.push([p.x, s0 * 0.3, p.z, s0, s0, s0, i, 0.9 + rnd(i, 3) * 0.3]);
      if (rnd(i + 5, side) < 0.2 * look.boulders) {
        const s1 = 0.6 + rnd(i, side + 2) ** 3 * 4.5;
        const q = pointAt(tr, i, side * (WALL + 3 + s1 + rnd(i, side + 6) * 26));
        if (clear(q.x, q.z, s1 - 2)) big[i % 2].push([q.x, s1 * 0.25, q.z, s1, s1, s1, i * 1.7, 0.85 + rnd(i, 8) * 0.3]);
      }
      // loose pebbles on the sand
      if (rnd(i, side + 11) < 0.35 * look.boulders) {
        const q = pointAt(tr, i, side * (HALF_W + 1.5 + rnd(i, side + 12) * 12));
        small.push([q.x, 0.04, q.z, 0.14, 0.12, 0.18, i * 2.3, 0.8]);
      }
    }
  }
  big.forEach((l, n) => scatter(scene, rocks[n], stoneMat, l, cells, true));
  scatter(scene, rocks[0], stoneMat, small, cells, false);

  if (look.palms) {
    const { trunk, fronds } = palmGeometry(lite);
    const crown = merge(fronds);
    const items = [];
    for (let i = 3; i < tr.N; i += Math.max(2, Math.round(11 / tr.step))) {
      for (const side of [-1, 1]) {
        if (rnd(i, side + 21) > 0.55 * look.palms) continue;
        const s = 0.8 + rnd(i, side + 22) * 0.6;
        const p = pointAt(tr, i, side * (WALL + 3 + rnd(side, i + 23) * 22));
        if (clear(p.x, p.z, -2)) items.push([p.x, 0, p.z, s, s, s, rnd(i, 24) * 6, 1]);
      }
    }
    scatter(scene, trunk, new THREE.MeshStandardMaterial({ color: 0x8a5a34, roughness: 0.95 }), items, cells, true);
    scatter(scene, crown, new THREE.MeshStandardMaterial({ color: 0x3f8a30, roughness: 0.75, side: THREE.DoubleSide, emissive: 0x0c2406 }), items, cells, true);
  }

  if (look.water) {
    const water = new THREE.MeshStandardMaterial({ color: 0x2a7a86, roughness: 0.04, metalness: 0.9, envMapIntensity: 1.6 });
    for (let i = 20; i < tr.N; i += Math.round(150 / tr.step)) {
      const side = rnd(i, 31) > 0.5 ? 1 : -1;
      const p = pointAt(tr, i, side * (WALL + 24));
      if (!clear(p.x, p.z, 12)) continue;
      const pool = new THREE.Mesh(new THREE.CircleGeometry(18, 40), water);
      pool.rotation.x = -Math.PI / 2;
      pool.scale.set(1, 1.8, 1);
      pool.position.set(p.x, 0.01, p.z);
      pool.userData.keep = true;
      scene.add(pool);
      cells.push(pool);
    }
  }

  if (look.lamps) {
    const post = [], glow = [];
    for (let i = 0; i < tr.N; i += Math.round(26 / tr.step)) {
      const side = (i / Math.round(26 / tr.step)) % 2 ? 1 : -1;
      const p = pointAt(tr, i, side * (WALL - 0.6));
      post.push([p.x, 1.6, p.z, 1, 1, 1, 0, 1]);
      glow.push([p.x, 3.35, p.z, 1, 1, 1, 0, 1]);
    }
    scatter(scene, new THREE.CylinderGeometry(0.07, 0.1, 3.2, 6), new THREE.MeshStandardMaterial({ color: 0x4a2a18, roughness: 0.8 }), post, cells, false);
    scatter(scene, new THREE.SphereGeometry(0.32, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffc070, emissive: 0xffa030, emissiveIntensity: 4 }), glow, cells, false);
  }

  return {
    look,
    sky,
    sun,
    env,
    update(camera, player) {
      sky.follow(camera);
      sun.follow(player.x, player.z);
      const reach = look.fog[1] + 60;
      for (const m of cells) {
        const s = m.boundingSphere || m.geometry.boundingSphere;
        const c = m.isInstancedMesh ? s.center : m.position;
        m.visible = Math.hypot(c.x - camera.position.x, c.z - camera.position.z) - (s ? s.radius : 40) < reach;
      }
    },
    dispose() { env.dispose(); },
  };
}
