// The maze in 3D: a bakery tray on a wooden table, walls of baked bread, cookies and cupcakes, round Sunny and the
// one-eyed bouncing balls. An orthographic camera tipped towards the table is set up so that a point on the table lands
// on the same screen pixel as in the flat drawing, so swipes and the marks drawn on top still line up.
import * as THREE from 'three';
import { polish } from '../../cozy_kit/polish.js';

const PITCH = 60 * Math.PI / 180;
const SIN = Math.sin(PITCH);
const S = 1 / SIN; // screen pixels -> table depth
const hash = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const mats = new Map();
function mat(color, rough = 0.75, glow = 0) {
  const k = `${color}|${rough}|${glow}`;
  let m = mats.get(k);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: rough }); if (glow) { m.emissive = new THREE.Color(color); m.emissiveIntensity = glow; } mats.set(k, m); }
  return m;
}
function rounded(r) {
  const g = new THREE.BoxGeometry(1, 1, 1, 5, 5, 5);
  const p = g.attributes.position; const n = g.attributes.normal; const v = new THREE.Vector3(); const c = new THREE.Vector3(); const k = 0.5 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    c.set(Math.max(-k, Math.min(k, v.x)), Math.max(-k, Math.min(k, v.y)), Math.max(-k, Math.min(k, v.z)));
    v.sub(c).normalize(); n.setXYZ(i, v.x, v.y, v.z); v.multiplyScalar(r).add(c); p.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}
const BLOCK = rounded(0.22);
const SPHERE = new THREE.SphereGeometry(1, 20, 14);
const DISC = new THREE.CylinderGeometry(1, 1, 1, 18);
const CONE = new THREE.ConeGeometry(1, 1, 18);
const RING = new THREE.TorusGeometry(1, 0.28, 10, 28);

function mesh(parent, geo, m, x, y, z, sx, sy = sx, sz = sx) {
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o;
}

function paint(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function sunny() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  mesh(body, SPHERE, mat('#ff8a2a', 0.6), 0, 1, 0, 1);
  for (const s of [-1, 1]) {
    mesh(body, SPHERE, mat('#ff8a2a', 0.6), s * 0.66, 1.8, -0.1, 0.36);
    mesh(body, SPHERE, mat('#ffd0a0', 0.7), s * 0.66, 1.84, 0.16, 0.17);
    mesh(body, SPHERE, mat('#ffffff', 0.25), s * 0.36, 1.46, 0.76, 0.27);
    mesh(body, SPHERE, mat('#241408', 0.2), s * 0.36, 1.52, 1.0, 0.13);
  }
  mesh(body, SPHERE, mat('#ffd9a8', 0.75), 0, 0.72, 0.6, 0.6, 0.46, 0.5);
  const mouth = mesh(body, SPHERE, mat('#7a2410', 0.5), 0, 0.68, 1.06, 0.2, 0.1, 0.08);
  mesh(body, SPHERE, mat('#3a1a10', 0.3), 0, 0.98, 1.08, 0.1, 0.07, 0.07);
  const feet = [-1, 1].map((s) => mesh(g, SPHERE, mat('#c8561a', 0.8), s * 0.46, 0.18, 0.3, 0.32, 0.2, 0.42));
  g.userData = { body, mouth, feet };
  return g;
}

function chaser(color) {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const own = new THREE.MeshStandardMaterial({ color, roughness: 0.35 });
  const skin = [mesh(body, SPHERE, own, 0, 1, 0, 0.92), mesh(body, DISC, own, 0, 2.1, 0, 0.07, 0.6, 0.07), mesh(body, SPHERE, own, 0, 2.44, 0, 0.2)];
  const eye = new THREE.Group(); g.add(eye);
  mesh(eye, SPHERE, mat('#ffffff', 0.2), 0, 1.26, 0.66, 0.48);
  const pupil = mesh(eye, SPHERE, mat('#1a1030', 0.15), 0, 1.3, 1.07, 0.2);
  g.userData = { body, eye, pupil, own, skin };
  return g;
}

function cupcake() {
  const g = new THREE.Group();
  mesh(g, new THREE.CylinderGeometry(1, 0.7, 1, 16), mat('#c86aff', 0.6), 0, 0.5, 0, 0.72);
  for (const [y, r] of [[0.95, 0.86], [1.35, 0.62], [1.7, 0.36]]) mesh(g, SPHERE, mat('#ff9ac8', 0.5, 0.18), 0, y * 0.9, 0, r, r * 0.6, r);
  mesh(g, SPHERE, mat('#ff2a4a', 0.25, 0.25), 0, 1.86, 0, 0.24);
  return g;
}

/** Things lying on the table round the tray, all baked goods and kitchen things. */
function prop(i) {
  const g = new THREE.Group();
  const kind = i % 5;
  if (kind === 0) { // a loaf
    mesh(g, SPHERE, mat('#d8923a'), 0, 0.6, 0, 1.6, 0.8, 0.9);
    for (const x of [-0.6, 0, 0.6]) mesh(g, BLOCK, mat('#f4c878'), x, 1.34, 0, 0.16, 0.12, 0.9).rotation.y = 0.5;
  } else if (kind === 1) { // a ring cake with icing
    mesh(g, RING, mat('#e0a050'), 0, 0.35, 0, 1).rotation.x = Math.PI / 2;
    mesh(g, RING, mat(['#ff7ab0', '#6ad0ff', '#8ae06a'][i % 3], 0.4), 0, 0.52, 0, 0.98, 0.98, 0.8).rotation.x = Math.PI / 2;
  } else if (kind === 2) { // a jar of sweets
    mesh(g, DISC, new THREE.MeshStandardMaterial({ color: '#d8f4ff', roughness: 0.1, transparent: true, opacity: 0.55 }), 0, 1.1, 0, 1, 2.2, 1);
    for (let k = 0; k < 9; k++) mesh(g, SPHERE, mat(['#ff4a6a', '#ffd23a', '#4ac86a', '#6a9aff'][k % 4], 0.3), Math.cos(k * 2.4) * 0.5, 0.3 + k * 0.17, Math.sin(k * 2.4) * 0.5, 0.32);
    mesh(g, DISC, mat('#e83a5a', 0.4), 0, 2.36, 0, 1.08, 0.3, 1.08);
  } else if (kind === 3) { // a rolling pin
    const pin = new THREE.Group(); g.add(pin); pin.position.y = 0.4;
    mesh(pin, DISC, mat('#c89058'), 0, 0, 0, 0.4, 2.8, 0.4).rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) mesh(pin, DISC, mat('#8a5428'), s * 1.75, 0, 0, 0.18, 0.7, 0.18).rotation.z = Math.PI / 2;
  } else { // a croissant
    for (let k = 0; k < 5; k++) { const a = (k - 2) * 0.55; const r = 0.62 - Math.abs(k - 2) * 0.14; mesh(g, SPHERE, mat(k % 2 ? '#e8a44a' : '#d08a34'), Math.sin(a) * 1.4, r * 0.75, Math.cos(a) * 1.4 - 1.1, r, r * 0.75, r); }
  }
  return g;
}

export function makeMazeView(root, before) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  polish(renderer, { exposure: 1.0, saturation: 1.15, glow: 0.12 });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  root.insertBefore(canvas, before);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 20000);
  scene.add(new THREE.HemisphereLight('#fff4e0', '#7a4a3a', 1.35));
  const sun = new THREE.DirectionalLight('#fff0d0', 1.9);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.001; sun.shadow.radius = 3;
  scene.add(sun, sun.target);

  let world = null; let key = '';
  let dots = []; let dotMesh; let chipMesh; let cakes = []; let hero; let balls = []; let rings = [];
  const m4 = new THREE.Matrix4(); const q = new THREE.Quaternion(); const p3 = new THREE.Vector3(); const s3 = new THREE.Vector3();

  function clear() {
    if (!world) return;
    scene.remove(world);
    world.traverse((o) => {
      if (!o.isMesh) return;
      if (o.userData.own) { o.geometry.dispose(); if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
      if (o.isInstancedMesh) o.dispose();
    });
    world = null;
  }

  function build(g, v) {
    clear();
    world = new THREE.Group(); scene.add(world);
    const { W, H, ox, oy, cell, place } = v;
    const [, , top, side, floor] = place;
    const X = (gx) => ox + gx * cell; const Z = (gy) => (oy + gy * cell) * S;
    const bw = g.w * cell; const bh = g.h * cell * S;
    const own = (geo, m) => { const o = new THREE.Mesh(geo, m); o.userData.own = true; o.receiveShadow = true; world.add(o); return o; };

    // the table: wooden planks under everything
    const wood = paint(512, 512, (c) => {
      for (let i = 0; i < 8; i++) {
        c.fillStyle = ['#9a6236', '#8c5830', '#a46c3e', '#94603a'][i % 4]; c.fillRect(0, i * 64, 512, 64);
        c.fillStyle = 'rgba(40,18,6,.55)'; c.fillRect(0, i * 64, 512, 3); c.fillRect((i * 197) % 512, i * 64, 3, 64);
        c.strokeStyle = 'rgba(60,30,10,.22)'; c.lineWidth = 2;
        for (let k = 0; k < 5; k++) { c.beginPath(); const y = i * 64 + 10 + k * 11; c.moveTo(0, y); c.bezierCurveTo(140, y + hash(i * 9 + k) * 16 - 8, 330, y - hash(i + k * 7) * 16 + 8, 512, y); c.stroke(); }
      }
    });
    wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(W / (cell * 12), H * S / (cell * 12));
    const table = own(new THREE.PlaneGeometry(W * 1.4, H * S * 1.4), new THREE.MeshStandardMaterial({ map: wood, roughness: 0.85 }));
    table.rotation.x = -Math.PI / 2; table.position.set(W / 2, -cell * 0.5, H * S / 2);

    // the tray floor, with the flour dusted tiles the walls stand on, and its rim
    const tiles = paint(g.w * 32, g.h * 32, (c, w, h) => {
      c.fillStyle = floor; c.fillRect(0, 0, w, h);
      for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { c.fillStyle = (x + y) % 2 ? 'rgba(255,240,210,.07)' : 'rgba(0,0,0,.1)'; c.fillRect(x * 32, y * 32, 32, 32); }
      for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(255,248,230,${0.05 + hash(i) * 0.12})`; c.beginPath(); c.arc(hash(i + 3) * w, hash(i + 9) * h, 1 + hash(i + 5) * 3, 0, 6.3); c.fill(); }
    });
    const ground = own(new THREE.PlaneGeometry(bw + cell * 0.6, bh + cell * 0.6), new THREE.MeshStandardMaterial({ map: tiles, roughness: 0.9 }));
    ground.rotation.x = -Math.PI / 2; ground.position.set(X(g.w / 2), 0, Z(g.h / 2));
    const rim = (x, z, w, d) => mesh(world, BLOCK, mat('#d89a54', 0.55), x, cell * 0.05, z, w, cell * 0.9, d);
    const t = cell * 0.55;
    rim(X(g.w / 2), Z(0) - t * 0.75, bw + cell * 1.6, t); rim(X(g.w / 2), Z(g.h) + t * 0.75, bw + cell * 1.6, t);
    rim(X(0) - t * 0.75, Z(g.h / 2), t, bh + cell * 1.2); rim(X(g.w) + t * 0.75, Z(g.h / 2), t, bh + cell * 1.2);

    // the walls: one baked bun per cell, joined to its neighbours into long loaves
    const wall = (x, y) => y >= 0 && y < g.h && x >= 0 && x < g.w && g.map[y][x] === '#';
    const parts = [];
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
      if (g.map[y][x] === '-') mesh(world, BLOCK, mat('#ff9ad0', 0.4, 0.3), X(x + 0.5), cell * 0.18, Z(y + 0.5), cell, cell * 0.12, cell * 0.18);
      if (!wall(x, y)) continue;
      parts.push([x + 0.5, y + 0.5, 0.78, 0.78, 1]);
      if (wall(x + 1, y)) parts.push([x + 1, y + 0.5, 0.86, 0.74, 0.96]);
      if (wall(x, y + 1)) parts.push([x + 0.5, y + 1, 0.74, 0.86, 0.96]);
    }
    const layer = (color, h, lift, grow) => {
      const im = new THREE.InstancedMesh(BLOCK, mat('#ffffff', 0.62), parts.length);
      const base = new THREE.Color(color); const c = new THREE.Color();
      parts.forEach(([x, y, w, d, k], i) => {
        m4.compose(p3.set(X(x), lift * cell * k, Z(y)), q.identity(), s3.set((w + grow) * cell, h * cell * k, (d + grow) * cell * S));
        im.setMatrixAt(i, m4); im.setColorAt(i, c.copy(base).offsetHSL(0, 0, (hash(i * 3 + 1) - 0.5) * 0.07));
      });
      im.castShadow = true; im.receiveShadow = true; world.add(im);
    };
    layer(side, 0.42, 0.2, 0.06);
    layer(top, 0.4, 0.46, -0.08);

    // cookies with chocolate chips
    dots = []; cakes = [];
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
      if (g.map[y][x] === '.') dots.push({ x, y, on: true });
      else if (g.map[y][x] === 'o') { const c = cupcake(); c.position.set(X(x + 0.5), 0, Z(y + 0.5)); c.scale.setScalar(cell * 0.46); world.add(c); cakes.push({ x, y, o: c }); }
    }
    dotMesh = new THREE.InstancedMesh(DISC, mat('#f0b862', 0.6, 0.12), Math.max(1, dots.length));
    chipMesh = new THREE.InstancedMesh(SPHERE, mat('#5a2a12', 0.4), Math.max(1, dots.length * 3));
    dotMesh.castShadow = true; world.add(dotMesh, chipMesh);
    dots.forEach((d, i) => putDot(d, i, v));

    rings = (g.portals || []).map((pt) => {
      const r = new THREE.Group(); r.position.set(X(pt.x + 0.5), cell * 0.12, Z(pt.y + 0.5));
      ['#6af0ff', '#ff7ae0', '#ffe04a'].forEach((c, i) => mesh(r, new THREE.TorusGeometry(0.18 + i * 0.16, 0.05, 8, 24, 4.6), mat(c, 0.3, 0.8), 0, i * 0.03, 0, cell).rotation.x = -Math.PI / 2);
      world.add(r); return r;
    });

    hero = sunny(); hero.scale.setScalar(cell * 0.66); world.add(hero);
    balls = g.ghosts.map((gh) => { const b = chaser(gh.color); b.scale.setScalar(cell * 0.6); world.add(b); return b; });

    // baked things on the table either side of the tray
    const side0 = ox - cell * 1.2;
    let n = g.level * 3;
    if (side0 > cell * 2) {
      for (const dir of [0, 1]) for (let i = 0; i < 6; i++) {
        const o = prop(n++); const r = hash(n * 7);
        const px = dir ? X(g.w) + cell * 2.2 + r * (side0 - cell * 2.4) : ox - cell * 2.2 - r * (side0 - cell * 2.4);
        o.position.set(px, -cell * 0.5, (H * (0.2 + i * 0.15 + hash(n) * 0.04)) * S);
        o.scale.setScalar(cell * (1.05 + hash(n + 2) * 0.4)); o.rotation.y = hash(n + 5) * 6.3; world.add(o);
      }
    }

    camera.left = -W / 2; camera.right = W / 2; camera.top = H / 2; camera.bottom = -H / 2; camera.updateProjectionMatrix();
    const target = new THREE.Vector3(W / 2, 0, (H / 2) * S);
    camera.position.set(target.x, target.y + Math.sin(PITCH) * 5000, target.z + Math.cos(PITCH) * 5000); camera.lookAt(target);
    sun.target.position.copy(target); sun.position.set(target.x - W * 0.3, Math.max(W, H), target.z - H * 0.15);
    const half = Math.max(bw, bh) * 0.75;
    Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: Math.max(W, H) * 3 }); sun.shadow.camera.updateProjectionMatrix();
  }

  function putDot(d, i, v) {
    const { ox, oy, cell } = v; const k = d.on ? cell : 0;
    const x = ox + (d.x + 0.5) * cell; const z = (oy + (d.y + 0.5) * cell) * S;
    m4.compose(p3.set(x, cell * 0.1, z), q.identity(), s3.set(k * 0.16, k * 0.1, k * 0.16)); dotMesh.setMatrixAt(i, m4);
    [[-0.06, -0.03], [0.07, 0.02], [-0.01, 0.08]].forEach(([dx, dz], j) => { m4.compose(p3.set(x + dx * cell, cell * 0.16, z + dz * cell), q.identity(), s3.setScalar(k * 0.035)); chipMesh.setMatrixAt(i * 3 + j, m4); });
    dotMesh.instanceMatrix.needsUpdate = true; chipMesh.instanceMatrix.needsUpdate = true;
  }

  const FACE = { d: 0, l: -0.75, r: 0.75, u: 0 };

  return {
    canvas,
    resize(w, h, dpr) { renderer.setPixelRatio(Math.min(dpr, 1.5)); renderer.setSize(w, h, false); key = ''; },
    draw(g, v) {
      const k = `${v.W}x${v.H}|${v.cell}`;
      if (k !== key || g !== this.game || g.round !== this.round) { key = k; this.game = g; this.round = g.round; build(g, v); }
      const { ox, oy, cell, clock } = v;
      const place = (o, cx, cy) => o.position.set(ox + (cx + 0.5) * cell, 0, (oy + (cy + 0.5) * cell) * S);
      dots.forEach((d, i) => { const on = g.map[d.y][d.x] === '.'; if (on !== d.on) { d.on = on; putDot(d, i, v); } });
      cakes.forEach((c, i) => { c.o.visible = g.map[c.y][c.x] === 'o'; c.o.position.y = cell * 0.1 * (1 + Math.sin(clock * 4 + i)); c.o.rotation.y = clock; });
      rings.forEach((r, i) => { r.visible = g.dots > 20; r.rotation.y = clock * (i ? -2.4 : 2.4); });

      const p = g.pm;
      place(hero, p.x, p.y);
      hero.visible = !(g.invuln > 0 && Math.floor(clock * 10) % 2);
      const u = hero.userData; const step = p.moving ? Math.sin(clock * 14) : 0;
      u.body.position.y = Math.abs(step) * 0.22; u.body.rotation.y = FACE[p.dir] || 0; u.body.rotation.x = p.dir === 'u' ? -0.35 : 0;
      u.mouth.scale.y = 0.05 + (p.moving ? Math.abs(Math.sin(clock * 12)) : 0.3) * 0.2;
      u.feet.forEach((f, i) => { f.position.z = 0.3 + step * (i ? -0.35 : 0.35); });

      g.ghosts.forEach((gh, i) => {
        const b = balls[i]; if (!b) return;
        place(b, gh.x, gh.y);
        const scared = g.scared > 0 && !gh.eaten && gh.mode !== 'house';
        const flash = scared && g.scared < 2 && Math.floor(clock * 8) % 2;
        const d = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }[gh.dir] || [0, 0];
        const hop = Math.abs(Math.sin(clock * 7 + i * 1.7));
        b.userData.body.visible = gh.mode !== 'eyes';
        b.userData.body.position.y = hop * 0.3; b.userData.body.scale.set(1 + (1 - hop) * 0.1, 1 - (1 - hop) * 0.1, 1 + (1 - hop) * 0.1);
        b.userData.eye.position.y = hop * 0.3;
        b.userData.pupil.position.set(d[0] * 0.22, 1.3 - d[1] * 0.16, 1.05);
        b.userData.own.color.set(scared ? (flash ? '#ffffff' : '#9aa0b8') : gh.color);
      });
      renderer.render(scene, camera);
    },
    dispose() { clear(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); },
  };
}
