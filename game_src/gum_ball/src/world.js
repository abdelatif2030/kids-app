// Draws one world: its sky and light, its ground, its things (one instanced mesh per kind), a far backdrop made of the
// world's own biggest things, and something in the air (snow, bubbles, stars, petals).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeSkyDome, makeSun, envFromSky } from '../../cozy_kit/cine.js';
import { prop } from '../../cozy_kit/props.js';
import { THINGS, buildLevel } from './sim.js';
import { kindGeometry, vcMat, tileTexture } from './models.js';
import './models_worlds.js';

const canvasTex = (size, draw, repeat) => {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.repeat.set(repeat, repeat);
  return t;
};
const noise = (g, n, colors, count, r0, r1) => {
  for (let i = 0; i < count; i++) {
    g.fillStyle = colors[i % colors.length];
    const x = Math.random() * n; const y = Math.random() * n; const r = r0 + Math.random() * (r1 - r0);
    for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) { g.beginPath(); g.arc(x + dx, y + dy, r, 0, 6.29); g.fill(); }
  }
};

function groundTexture(look, half) {
  const [a, b, c] = look.ground;
  const rep = Math.round(half / 7);
  if (look.tile === 'check') return tileRepeat(a, b, c, rep * 1.6);
  if (look.tile === 'wood') {
    return canvasTex(256, (g, n) => {
      for (let i = 0; i < 8; i++) {
        g.fillStyle = i % 2 ? a : b; g.fillRect(0, i * 32, n, 32);
        g.fillStyle = c; g.fillRect(0, i * 32, n, 2); g.fillRect((i * 97) % n, i * 32, 2, 32);
        g.strokeStyle = 'rgba(90,50,20,.18)'; g.lineWidth = 1.5;
        for (let k = 0; k < 3; k++) { g.beginPath(); const y = i * 32 + 6 + k * 9; g.moveTo(0, y); g.bezierCurveTo(80, y + 4, 170, y - 4, n, y); g.stroke(); }
      }
    }, rep);
  }
  if (look.tile === 'field') return canvasTex(256, (g, n) => { g.fillStyle = a; g.fillRect(0, 0, n, n); noise(g, n, [b, c, '#92d060'], 500, 1, 5); noise(g, n, ['#fff6a0', '#ffffff'], 26, 1, 2.4); }, rep);
  return canvasTex(256, (g, n) => {
    g.fillStyle = a; g.fillRect(0, 0, n, n); noise(g, n, [b, c], 380, 1, 4);
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 3;
    for (let y = 20; y < n; y += 52) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(n * 0.3, y - 14, n * 0.7, y + 14, n, y); g.stroke(); }
  }, rep);
}
const tileRepeat = (a, b, c, r) => { const t = tileTexture(a, b, c, 4); t.repeat.set(r, r); return t; };

function flat(geo, color, y, opts = {}) {
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color, ...opts }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  m.receiveShadow = true;
  return m;
}

/** How big a thing is drawn: the crumbs a little bigger than they count, so a child can make them out. */
export const seen = (th) => (th.s < 0.5 ? th.s * 1.4 : th.s);

export function buildWorld(level, renderer, lite) {
  const look = level.look;
  const H = level.half;
  const scene = new THREE.Scene();
  const night = level.id === 'space';
  const under = level.id === 'sea';
  const skyLook = { top: look.sky[0], mid: look.sky[1], horizon: look.sky[2], sun: night ? 0x8ab0ff : 0xfff0d0, sunDir: [-0.45, 0.62, -0.5], lightDir: [-0.55, 0.78, 0.35], sunPower: night ? 1.5 : under ? 1.3 : 1.55, clouds: night || under || level.id === 'toys' ? 0 : 0.5, stars: night ? 1 : 0 };
  const sky = makeSkyDome(skyLook);
  scene.add(sky);
  scene.fog = new THREE.Fog(look.fog, under ? 45 : 90, under ? 220 : night ? 520 : 430);
  scene.environment = envFromSky(renderer, skyLook, new THREE.Color(look.ground[0]).getHex());
  scene.environmentIntensity = 0.3;
  scene.add(new THREE.HemisphereLight(under ? 0xbff4ff : 0xffffff, new THREE.Color(look.ground[2]).getHex(), night ? 1.1 : 0.92));
  const sun = makeSun(scene, skyLook, { lite, span: 30, shadows: true });

  // ---- ground
  const size = H * 2 + 240;
  const g0 = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshLambertMaterial({ map: level.id === 'city' ? null : groundTexture(look, size / 2), color: level.id === 'city' ? 0x55585e : 0xffffff }));
  g0.rotation.x = -Math.PI / 2;
  g0.receiveShadow = true;
  scene.add(g0);
  if (level.id === 'city') cityStreets(scene, look);
  else if (level.id === 'toys') {
    const mat = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), new THREE.MeshLambertMaterial({ map: playMat() }));
    mat.rotation.x = -Math.PI / 2; mat.position.y = 0.03; mat.receiveShadow = true; scene.add(mat);
    for (const [x, z, c] of [[-52, -30, 0x5a8ac8], [48, 40, 0xc86a72], [44, -52, 0x5aa070]]) { const rug = flat(new THREE.PlaneGeometry(30, 22), c, 0.035); rug.position.x = x; rug.position.z = z; const edge = flat(new THREE.PlaneGeometry(33, 25), 0xf2e2bc, 0.02); edge.position.x = x; edge.position.z = z; scene.add(edge, rug); }
    for (const [x, z, w, d] of [[0, -H - 4, H * 2 + 16, 4], [0, H + 4, H * 2 + 16, 4], [-H - 4, 0, 4, H * 2 + 16], [H + 4, 0, 4, H * 2 + 16]]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 60, d), new THREE.MeshLambertMaterial({ color: 0x9ad0e8 }));
      wall.position.set(x, 30, z); scene.add(wall);
    }
    for (const x of [-45, 30]) { // windows with the sky behind
      const win = new THREE.Mesh(new THREE.PlaneGeometry(28, 24), new THREE.MeshBasicMaterial({ color: 0xd8f4ff, fog: false })); win.position.set(x, 26, -H - 1.8); scene.add(win);
      for (const [w, h] of [[30, 1.6], [1.6, 26]]) { const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.8), new THREE.MeshLambertMaterial({ color: 0xffffff })); bar.position.set(x, 26, -H - 1.4); scene.add(bar); }
    }
  } else if (level.id === 'farm') {
    for (let i = -4; i <= 4; i++) for (const s of [-1, 1]) { const plot = flat(new THREE.PlaneGeometry(26, 7), i % 2 ? 0x9a6a3a : 0xc89a4a, 0.04); plot.position.x = s * 34; plot.position.z = i * 18; scene.add(plot); }
    const lane = flat(new THREE.PlaneGeometry(9, H * 2), 0xd8b078, 0.05); scene.add(lane);
  } else if (level.id === 'beach') {
    const sea = flat(new THREE.PlaneGeometry(size * 2, 300), 0x22b8d8, 0.12); sea.position.z = -H - 150 + 6; scene.add(sea);
    for (let i = 0; i < 3; i++) { const foam = flat(new THREE.PlaneGeometry(size, 1.6 - i * 0.4), 0xffffff, 0.14); foam.position.z = -H + 8 + i * 5; scene.add(foam); }
  } else {
    // a winding path from the start, to give the eye somewhere to go
    const spot = new THREE.CircleGeometry(2.6, 20);
    const spots = [];
    for (let i = 0; i < 150; i++) { const a = i * 0.16; const r = 5 + i * H * 0.0048; spots.push(spot.clone().rotateX(-Math.PI / 2).translate(Math.cos(a) * r, 0.04 + (i % 2) * 0.004, Math.sin(a) * r)); }
    const path = new THREE.Mesh(mergeGeometries(spots), new THREE.MeshLambertMaterial({ color: look.path, transparent: true, opacity: 0.32, depthWrite: false }));
    path.receiveShadow = true; scene.add(path);
  }

  // ---- things
  const things = buildLevel(level.id);
  const inst = new Map();
  const byKind = new Map();
  for (const th of things) { if (!byKind.has(th.kind)) byKind.set(th.kind, []); byKind.get(th.kind).push(th); }
  const M = new THREE.Matrix4();
  for (const [kind, list] of byKind) {
    const mesh = new THREE.InstancedMesh(kindGeometry(kind), vcMat, list.length);
    mesh.castShadow = !lite || THINGS[kind].g > 0;
    mesh.receiveShadow = false;
    list.forEach((th, i) => {
      th.slot = i; th.x0 = th.x; th.z0 = th.z;
      const v = seen(th);
      M.compose(new THREE.Vector3(th.x, 0, th.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, th.a, 0)), new THREE.Vector3(v, v, v));
      mesh.setMatrixAt(i, M);
    });
    mesh.frustumCulled = false;
    scene.add(mesh);
    inst.set(kind, mesh);
  }

  // a soft shade under every thing, so even the crumbs stand off the floor
  const shades = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, map: dot(), transparent: true, opacity: 0.55, depthWrite: false }), things.length);
  const shade = (th, on) => {
    const k = on ? seen(th) * 1.5 : 0;
    shades.setMatrixAt(th.shade, M.compose(new THREE.Vector3(th.x0, 0.09, th.z0), new THREE.Quaternion(), new THREE.Vector3(k, 1, k)));
    shades.instanceMatrix.needsUpdate = true;
  };
  things.forEach((th, i) => { th.shade = i; shade(th, true); });
  shades.frustumCulled = false; shades.renderOrder = 1; scene.add(shades);

  // ---- far backdrop: the world's own giants, even bigger, beyond the edge
  const walls = [];
  if (level.id === 'city') {
    const bb = [0xff5ab8, 0x5ae8ff, 0xffd23a, 0x8a5aff, 0x5aff8a];
    for (let i = 0; i < 14; i++) {
      const side = i % 2 ? 1 : -1;
      const hgt = 26 + (i % 4) * 10;
      const b = new THREE.Mesh(new THREE.BoxGeometry(12, hgt, 12), new THREE.MeshLambertMaterial({ color: [0x3a7ad8, 0xe8c87a, 0xd86a8a, 0x6ac8e8][i % 4] }));
      b.position.set(side * 22, hgt / 2, -70 + Math.floor(i / 2) * 13);
      b.castShadow = true; scene.add(b);
      const board = new THREE.Mesh(new THREE.PlaneGeometry(9, 7), new THREE.MeshBasicMaterial({ color: bb[i % 5] }));
      board.position.set(side * 15.9, hgt * 0.55, b.position.z);
      board.rotation.y = -side * Math.PI / 2;
      scene.add(board);
      walls.push({ x: b.position.x, z: b.position.z, r: 6.5, s: hgt });
    }
  }
  if (level.id !== 'toys') {
    const giants = level.id === 'city' ? ['tower', 'office', 'house'] : level.id === 'beach' ? ['hotel', 'palm', 'hotel'] : [...level.slots[4], ...level.slots[3]];
    for (let k = 0; k < 36; k++) {
      const a = (k / 36) * Math.PI * 2;
      const kind = giants[k % giants.length];
      const m = new THREE.Mesh(kindGeometry(kind), vcMat);
      const far = H + 22 + (k % 3) * 12;
      if (level.id === 'beach' && Math.sin(a) < -0.5) continue; // the open sea
      m.position.set(Math.cos(a) * far, 0, Math.sin(a) * far);
      m.scale.setScalar((THINGS[kind].s > 12 ? 1.4 : 3) * THINGS[kind].s);
      m.rotation.y = -a - Math.PI / 2;
      scene.add(m);
    }
  } else {
    for (let k = 0; k < 14; k++) { // giant toys along the walls
      const a = (k / 14) * Math.PI * 2; const m = new THREE.Mesh(kindGeometry(['shelf', 'wardrobe', 'dollhouse', 'toycastle'][k % 4]), vcMat);
      const e = H - 1; const x = Math.max(-e, Math.min(e, Math.cos(a) * H * 1.4)); const z = Math.max(-e, Math.min(e, Math.sin(a) * H * 1.4));
      m.position.set(x * 1.04, 0, z * 1.04); m.scale.setScalar(17); m.rotation.y = -a - Math.PI / 2; scene.add(m);
    }
  }
  const lift = { candy: ['balloon', 0xff6ab0], farm: ['balloon', 0xe8483a], fair: ['balloon', 0xffd23a], city: ['balloon', 0x3a9ae8], desert: ['balloon', 0xe8a83a], beach: ['balloon', 0x2ac0d8] }[level.id];
  if (lift) for (let k = 0; k < 5; k++) { const a = k * 1.3 - 2.4; prop(lift[0], scene, Math.cos(a) * H * 0.9, Math.sin(a) * H * 0.9, { size: 2.2, args: [lift[1]] }); }

  // ---- in the air
  const air = { snow: [0xffffff, 0.5, -2.4], sea: [0xcff6ff, 0.45, 2.2], space: [0xffe8a0, 0.35, 0.3], candy: [0xffb8e8, 0.4, -1.1], fair: [0xffe27a, 0.35, 0.8], farm: [0xfff4a8, 0.28, 0.5], desert: [0xffe0a8, 0.22, -0.3], toys: [0xffffff, 0.2, 0.3] }[level.id];
  let dust = null;
  if (air) {
    const N = lite ? 160 : 420;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) pos.set([(Math.random() - 0.5) * 70, Math.random() * 28, (Math.random() - 0.5) * 70], i * 3);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: air[0], size: air[1], map: dot(), transparent: true, depthWrite: false }));
    pts.frustumCulled = false; scene.add(pts);
    dust = {
      update(dt, x, z, k) {
        pts.position.set(x, 0, z); pts.scale.setScalar(k); pts.material.size = air[1] * k;
        for (let i = 0; i < N; i++) { let y = pos[i * 3 + 1] + air[2] * dt; if (y < 0) y += 28; if (y > 28) y -= 28; pos[i * 3 + 1] = y; pos[i * 3] += Math.sin(y + i) * dt * 0.4; }
        geo.attributes.position.needsUpdate = true;
      },
    };
  }
  return { level, scene, sky, sun, things, inst, shade, walls, dust, sunDir: new THREE.Vector3(...skyLook.sunDir).normalize() };
}

function cityStreets(scene, look) {
  const HALF = 230; const BLOCK = 46; const ROAD = 14;
  const pave = tileTexture('#cfcac2', '#c4bfb6', '#a8a39a', 4);
  pave.repeat.set(8, 8);
  const blocks = [];
  for (let bx = -5; bx <= 4; bx++) for (let bz = -5; bz <= 4; bz++) {
    const g = new THREE.PlaneGeometry(BLOCK - ROAD, BLOCK - ROAD);
    g.rotateX(-Math.PI / 2);
    g.translate(bx * BLOCK + ROAD + (BLOCK - ROAD) / 2, 0.03, bz * BLOCK + ROAD + (BLOCK - ROAD) / 2);
    blocks.push(g);
  }
  const lines = [];
  for (let k = -5; k <= 5; k++) {
    const c = k * BLOCK + ROAD / 2;
    for (let v = -HALF; v < HALF; v += 6) {
      lines.push(new THREE.PlaneGeometry(0.35, 3).rotateX(-Math.PI / 2).translate(c, 0.02, v));
      lines.push(new THREE.PlaneGeometry(3, 0.35).rotateX(-Math.PI / 2).translate(v, 0.02, c));
    }
  }
  const pm = new THREE.Mesh(mergeGeometries(blocks), new THREE.MeshLambertMaterial({ map: pave }));
  pm.receiveShadow = true;
  scene.add(pm, new THREE.Mesh(mergeGeometries(lines), new THREE.MeshBasicMaterial({ color: look.path })));
  const plazaTex = tileTexture(...look.ground, 4);
  plazaTex.repeat.set(10, 32);
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(30, 96), new THREE.MeshLambertMaterial({ map: plazaTex }));
  plaza.rotation.x = -Math.PI / 2; plaza.position.set(0, 0.05, -25); plaza.receiveShadow = true;
  scene.add(plaza);
  for (let i = 0; i < 6; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(12, 0.4 * (i + 1), 1.2), new THREE.MeshLambertMaterial({ color: 0xd82a3a })); st.position.set(0, 0.2 * (i + 1), -72 - i * 1.2); scene.add(st); }
}

/** The toy room's play mat: streets, a pond, little gardens and roofs, as on a child's real rug. */
function playMat() {
  const t = canvasTex(1024, (g, n) => {
    g.fillStyle = '#7cbf5a'; g.fillRect(0, 0, n, n); noise(g, n, ['#74b552', '#86c862'], 500, 2, 7);
    const road = (x, y, w, h) => { g.fillStyle = '#6d6f7a'; g.fillRect(x, y, w, h); g.strokeStyle = '#f4f1e6'; g.lineWidth = 6; g.setLineDash([26, 22]); g.beginPath(); if (w > h) { g.moveTo(x, y + h / 2); g.lineTo(x + w, y + h / 2); } else { g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); } g.stroke(); g.setLineDash([]); };
    road(0, 150, n, 96); road(0, 770, n, 96); road(150, 0, 96, n); road(770, 0, 96, n); road(150, 464, 716, 96);
    const pond = (x, y, rx, ry) => { g.fillStyle = '#e8d49a'; g.beginPath(); g.ellipse(x, y, rx + 16, ry + 16, 0, 0, 6.29); g.fill(); g.fillStyle = '#4aaee0'; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.29); g.fill(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 5; for (let i = -1; i < 2; i++) { g.beginPath(); g.arc(x + i * 46, y + i * 18, 22, 0.4, 2.7); g.stroke(); } };
    pond(420, 345, 120, 70);
    const house = (x, y, wall, roof) => { g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x + 10, y + 12, 110, 96); g.fillStyle = wall; g.fillRect(x, y + 36, 110, 70); g.fillStyle = roof; g.beginPath(); g.moveTo(x - 12, y + 44); g.lineTo(x + 55, y - 8); g.lineTo(x + 122, y + 44); g.fill(); g.fillStyle = '#7a4a2a'; g.fillRect(x + 44, y + 66, 24, 40); g.fillStyle = '#bfe6ff'; g.fillRect(x + 12, y + 56, 22, 22); g.fillRect(x + 78, y + 56, 22, 22); };
    house(610, 290, '#f6e3b8', '#d8543a'); house(300, 610, '#f3c9d2', '#7a5ac8'); house(560, 620, '#cfe4f6', '#2a8a8a'); house(20, 290, '#ffe08a', '#c8482a'); house(890, 600, '#f6e3b8', '#3a78c8');
    for (const [x, y] of [[60, 60], [330, 70], [520, 60], [680, 90], [940, 70], [70, 620], [450, 690], [710, 700], [930, 350], [330, 940], [620, 950], [930, 940], [70, 940], [700, 320], [280, 320]]) { g.fillStyle = 'rgba(0,0,0,.16)'; g.beginPath(); g.arc(x + 8, y + 9, 30, 0, 6.29); g.fill(); g.fillStyle = '#3e8a3a'; g.beginPath(); g.arc(x, y, 30, 0, 6.29); g.fill(); g.fillStyle = '#5aae4a'; g.beginPath(); g.arc(x - 8, y - 8, 17, 0, 6.29); g.fill(); }
    g.strokeStyle = '#f2e2bc'; g.lineWidth = 34; g.strokeRect(17, 17, n - 34, n - 34); g.strokeStyle = '#d8543a'; g.lineWidth = 8; g.strokeRect(36, 36, n - 72, n - 72);
  }, 1);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

let _dot;
export function dot() {
  if (_dot) return _dot;
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 32);
  _dot = new THREE.CanvasTexture(c);
  return _dot;
}
