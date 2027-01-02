// The level in 3D: the same tiles and rules, drawn as solid blocks with grass on top, ringed palm trunks, spinning coins
// and round figures. An orthographic camera looks down a little, set so that the front face of every tile lands on the
// same screen pixels as the flat drawing; the painted sky, water, landmarks and effects stay on the flat canvases.
import * as THREE from 'three';
import { polish } from '../../cozy_kit/polish.js';
import { makeScenery } from './scenery3d.js';

const PITCH = 16 * Math.PI / 180;
const COS = Math.cos(PITCH); const SIN = Math.sin(PITCH);
const DEPTH = 1.5; // tiles
const hash = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const SOLID = (c) => c === '#' || c === 'B' || c === '?' || c === 'U' || c === 'P';

const mats = new Map();
const mat = (color, rough = 0.75, glow = 0) => {
  const k = `${color}|${rough}|${glow}`;
  let m = mats.get(k);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: rough }); if (glow) { m.emissive = new THREE.Color(color); m.emissiveIntensity = glow; } mats.set(k, m); }
  return m;
};
const BOX = new THREE.BoxGeometry(1, 1, 1);
const BALL = new THREE.SphereGeometry(1, 18, 12);
const DISC = new THREE.CylinderGeometry(1, 1, 1, 20).rotateX(Math.PI / 2);
const TRUNK = new THREE.CylinderGeometry(1, 1, 1, 16);
const CONE = new THREE.ConeGeometry(1, 1, 10);
const put = (parent, geo, m, x, y, z, sx, sy = sx, sz = sx) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); parent.add(o); return o; };

/** A cat explorer, one tile high: feet at 0, looking to +x. */
function hero() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const orange = mat('#ff9a3c', 0.65, 0.08); const cream = mat('#ffeccc', 0.7, 0.08);
  put(body, BALL, orange, 0, 0.3, 0, 0.27, 0.26, 0.24);
  put(body, BALL, cream, 0.08, 0.28, 0.14, 0.17, 0.18, 0.13);
  const head = new THREE.Group(); head.position.set(0.02, 0.72, 0); head.rotation.y = 0.5; body.add(head);
  put(head, BALL, orange, 0, 0, 0, 0.4, 0.36, 0.34);
  put(head, BALL, cream, 0, -0.1, 0.25, 0.22, 0.15, 0.13);
  put(head, BALL, mat('#7a2a1a'), 0, -0.06, 0.38, 0.05, 0.035, 0.03);
  for (const s of [-1, 1]) {
    put(head, CONE, orange, s * 0.25, 0.36, 0, 0.14, 0.28, 0.1).rotation.z = -s * 0.35;
    put(head, CONE, mat('#ff9ec0'), s * 0.25, 0.34, 0.06, 0.07, 0.18, 0.05).rotation.z = -s * 0.35;
    put(head, BALL, mat('#ffffff', 0.25), s * 0.13, 0.04, 0.29, 0.095, 0.12, 0.06);
    put(head, BALL, mat('#241408', 0.2), s * 0.13, 0.035, 0.345, 0.052, 0.072, 0.03);
    put(head, BALL, mat('#ffffff', 0.1, 0.8), s * 0.13 + 0.02, 0.07, 0.375, 0.016);
  }
  const tail = new THREE.Group(); tail.position.set(-0.22, 0.28, 0); body.add(tail);
  put(tail, BALL, orange, -0.14, 0.08, 0, 0.2, 0.09, 0.09).rotation.z = -0.7;
  put(tail, BALL, mat('#ffffff'), -0.27, 0.2, 0, 0.09);
  const feet = [-1, 1].map((s) => put(g, BALL, mat('#3a78d8', 0.5), s * 0.16, 0.08, 0.06, 0.14, 0.09, 0.17));
  const scarf = put(body, BALL, mat('#ff4a8a', 0.6), 0.02, 0.46, 0.02, 0.25, 0.07, 0.24);
  g.userData = { body, tail, feet, head, scarf };
  return g;
}

function bug() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  put(body, new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#9a4ad8', 0.35), 0, 0.1, 0, 0.46, 0.5, 0.4);
  put(body, BALL, mat('#6a2aa8'), 0, 0.12, 0, 0.45, 0.07, 0.39);
  for (const [x, y, z] of [[-0.26, 0.42, 0.22], [0.27, 0.34, 0.27], [0.02, 0.57, 0.1]]) put(body, BALL, mat('#e0b0fa', 0.4), x, y, z, 0.07);
  for (const s of [-1, 1]) { put(body, BALL, mat('#ffffff', 0.25), s * 0.15, 0.27, 0.37, 0.1, 0.12, 0.06); put(body, BALL, mat('#2a1040', 0.2), s * 0.15, 0.26, 0.43, 0.052, 0.065, 0.03); }
  const feet = [-1, 1].map((s) => put(g, BALL, mat('#4a2a6a'), s * 0.2, 0.06, 0.16, 0.14, 0.08, 0.15));
  g.userData = { body, feet };
  return g;
}

function date() {
  const g = new THREE.Group();
  put(g, BALL, mat('#a84a14', 0.3, 0.2), 0, 0.45, 0, 0.3, 0.42, 0.28);
  put(g, BALL, mat('#e8b040'), 0, 0.86, 0, 0.16, 0.08, 0.15);
  return g;
}

export function makeHopView(root, before) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  polish(renderer, { exposure: 1.0, saturation: 1.12, glow: 0.08 });
  renderer.autoClear = false;
  const scenery = makeScenery();
  root.insertBefore(canvas, before);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 20000);
  scene.add(new THREE.HemisphereLight('#ffffff', '#8a6a5a', 1.5));
  const sun = new THREE.DirectionalLight('#fff2d8', 1.5); sun.position.set(-0.5, 1, 0.8); scene.add(sun);

  let kit = null; let kitKey = null; let W = 1; let H = 1;
  const m4 = new THREE.Matrix4(); const q = new THREE.Quaternion(); const p3 = new THREE.Vector3(); const s3 = new THREE.Vector3(); const Z = new THREE.Vector3(0, 0, 1); const Y = new THREE.Vector3(0, 1, 0);

  function tex(src) { const t = new THREE.CanvasTexture(src); t.colorSpace = THREE.SRGBColorSpace; return t; }
  function inst(geo, material, n) { const im = new THREE.InstancedMesh(geo, material, n); im.frustumCulled = false; im.count = 0; kit.group.add(im); return im; }

  function build(sprites, P) {
    if (kit) { scene.remove(kit.group); kit.textures.forEach((t) => t.dispose()); kit.own.forEach((m) => m.dispose()); kit.group.traverse((o) => { if (o.isInstancedMesh) o.dispose(); }); }
    kit = { group: new THREE.Group(), textures: [], own: [] };
    scene.add(kit.group);
    const face = (src, side, top) => {
      const t = tex(src); kit.textures.push(t);
      const front = new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.12 }); kit.own.push(front);
      return [mat(side), mat(side), mat(top), mat(side), front, mat(side)];
    };
    const N = 900;
    kit.tops = inst(BOX, face(sprites.top, P.dirtD, P.top), N);
    kit.dirt = sprites.dirts.map((d) => inst(BOX, face(d, P.dirtD, P.dirt), N));
    kit.brick = inst(BOX, face(sprites.brick, P.brickD, P.brick), 120);
    kit.q = inst(BOX, face(sprites.q, '#14847c', '#48d8c8'), 60);
    kit.used = inst(BOX, face(sprites.used, '#6e5a3c', '#b09a78'), 60);
    kit.lip = inst(BOX, mat(P.top, 0.9, 0.05), N);
    kit.tuft = inst(CONE, mat(P.topD, 0.9), N);
    kit.bloom = inst(BALL, mat('#ff7ab0', 0.6, 0.25), 300);
    kit.trunk = inst(TRUNK, mat('#9a6a34', 0.85), 60);
    kit.ring = inst(TRUNK, mat('#5a3418', 0.85), 180);
    kit.leaf = inst(BALL, mat('#2e9a44', 0.7, 0.08), 360);
    kit.nuts = inst(BALL, mat('#8a3a14', 0.5), 180);
    kit.coin = inst(DISC, mat('#ffcf1a', 0.3, 0.35), 200);
    kit.coinIn = inst(DISC, mat('#fff08a', 0.3, 0.4), 200);
    kit.shadow = inst(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), (() => { const m = new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.22, depthWrite: false }); kit.own.push(m); return m; })(), 60);
    kit.bush = inst(BALL, mat(P.topD, 0.85, 0.04), 240);
    kit.hero = hero(); kit.group.add(kit.hero);
    kit.bugs = []; kit.dates = [];
  }

  // the temple gate, the flag and the world's landmark keep their painted art, stood up inside the level
  const boards = [];
  function board(i, ts, wTiles, hTiles) {
    let b = boards[i]; const key = `${Math.round(ts)}|${wTiles}x${hTiles}`;
    if (!b) { b = { canvas: document.createElement('canvas'), mesh: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.05, toneMapped: false })), key: '' }; boards[i] = b; scene.add(b.mesh); }
    if (b.key !== key) {
      b.key = key; b.canvas.width = Math.ceil(wTiles * ts); b.canvas.height = Math.ceil(hTiles * ts);
      if (b.tex) b.tex.dispose();
      b.tex = new THREE.CanvasTexture(b.canvas); b.tex.colorSpace = THREE.SRGBColorSpace; b.mesh.material.map = b.tex; b.mesh.material.needsUpdate = true;
    }
    return b;
  }
  function billboards(v, X, Yp, stand) {
    const { w, ts, camX, vw } = v;
    const z = -ts * (DEPTH * 0.86);
    const show = (i, tx, wTiles, hTiles, paint) => {
      const seen = tx + wTiles > camX - 1 && tx < camX + vw + 1;
      if (boards[i]) boards[i].mesh.visible = seen;
      if (!seen) return;
      const b = board(i, ts, wTiles, hTiles); const g = b.canvas.getContext('2d');
      g.clearRect(0, 0, b.canvas.width, b.canvas.height); paint(g, b.canvas.width, b.canvas.height);
      b.tex.needsUpdate = true; b.mesh.visible = true;
      b.mesh.scale.set(b.canvas.width, b.canvas.height / COS, 1);
      b.mesh.position.set(X(tx) + b.canvas.width / 2, Yp(12) - stand(z) + b.canvas.height / COS / 2, z);
    };
    show(0, w.flagX + 0.6, 6, 6, (g, cw, ch) => v.paint.castle(g, ts * 1.1, ch));
    show(1, w.flagX - 0.6, 3, 8, (g, cw, ch) => v.paint.flag(g, ts * 1.1, ch - ts * 7, ch));
    if (w.landmark) show(2, w.landmark.x - 3, 6, 7, (g, cw, ch) => v.paint.landmark(g, ts * 3, ch));
    else if (boards[2]) boards[2].mesh.visible = false;
  }

  const add = (im, x, y, z, sx, sy, sz, angle = 0, axis = Z) => {
    if (im.count >= im.instanceMatrix.count) return;
    m4.compose(p3.set(x, y, z), q.setFromAxisAngle(axis, angle), s3.set(sx, sy, sz)); im.setMatrixAt(im.count++, m4);
  };

  return {
    canvas,
    resize(w, h, dpr) {
      W = w; H = h;
      renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
      camera.left = -w / 2; camera.right = w / 2; camera.top = h / 2; camera.bottom = -h / 2; camera.updateProjectionMatrix();
      const target = new THREE.Vector3(w / 2, -(h / 2) / COS, 0);
      camera.position.set(target.x, target.y + SIN * 6000, target.z + COS * 6000); camera.lookAt(target);
    },
    draw(v) {
      const { w, ts, camX, camY, x0, x1, y0, y1, clock, sprites, P } = v;
      if (sprites !== kitKey) { kitKey = sprites; build(sprites, P); }
      // world tiles -> scene units: X right, Y up (screen height pre-stretched for the pitch), Z towards the eye
      const X = (tx) => (tx - camX) * ts; const Yp = (ty) => -((ty - camY) * ts) / COS;
      const th = ts / COS; const D = DEPTH * ts;
      // a point standing in the middle of the ground's depth sits this much higher on screen; push it back down
      const stand = (z) => (z * SIN) / COS;
      kit.group.children.forEach((o) => { if (o.isInstancedMesh) o.count = 0; });
      const grid = w.grid;
      const block = (im, tx, ty, lift = 0, depth = D) => add(im, X(tx + 0.5), Yp(ty + 0.5) + lift, -depth / 2, ts + 0.6, th + 0.6, depth);
      for (let ty = y0; ty <= y1; ty++) {
        for (let tx = x0; tx <= x1; tx++) {
          const c = grid[ty][tx];
          if (c === ' ' || c === 'F') continue;
          if (c === '#') {
            const above = ty > 0 ? grid[ty - 1][tx] : ' ';
            if (SOLID(above)) { block(kit.dirt[(tx * 5 + ty * 3) % 4], tx, ty); continue; }
            block(kit.tops, tx, ty);
            add(kit.lip, X(tx + 0.5), Yp(ty) - th * 0.07, -D / 2 + ts * 0.04, ts + 1, th * 0.18, D + ts * 0.08);
            for (let k = 0; k < 3; k++) {
              const r = hash(tx * 7 + k * 13 + ty);
              if (r < 0.45) continue;
              const x = X(tx + 0.15 + k * 0.33 + r * 0.1); const z = -D * (0.62 + r * 0.33);
              add(kit.tuft, x, Yp(ty) + th * 0.1, z, ts * 0.09, ts * (0.18 + r * 0.16), ts * 0.09, Math.sin(clock * 2 + tx + k) * 0.18);
              if (r > 0.9) add(kit.bloom, x, Yp(ty) + th * 0.28, z, ts * 0.09, ts * 0.09, ts * 0.09);
            }
            if (hash(tx * 3 + 1) > 0.78) for (const [dx, s] of [[0.2, 0.34], [0.55, 0.46], [0.85, 0.28]]) add(kit.bush, X(tx + dx), Yp(ty) + th * s * 0.5, -D * 1.02, ts * s, ts * s, ts * s * 0.6);
          } else if (c === 'B' || c === '?' || c === 'U') {
            const bump = v.bumps.get(`${tx},${ty}`);
            const lift = bump !== undefined && clock - bump < 0.25 ? Math.sin(((clock - bump) / 0.25) * Math.PI) * ts * 0.3 : 0;
            block(c === 'B' ? kit.brick : c === '?' ? kit.q : kit.used, tx, ty, lift, ts);
          } else if (c === 'c') {
            const spin = clock * 4 + tx * 0.7; const y = Yp(ty + 0.5) - stand(-ts * 0.5);
            add(kit.coin, X(tx + 0.5), y, -ts * 0.5, ts * 0.33, th * 0.33, ts * 0.1, spin, Y);
            add(kit.coinIn, X(tx + 0.5), y, -ts * 0.5, ts * 0.18, th * 0.18, ts * 0.13, spin, Y);
          } else if (c === 'P') {
            if (tx > 0 && grid[ty][tx - 1] === 'P') continue;
            const cx = X(tx + 1); const z = -ts * 0.8; const r = ts * 0.66;
            add(kit.trunk, cx, Yp(ty + 0.5), z, r, th + 1, r);
            for (let k = 0; k < 3; k++) add(kit.ring, cx, Yp(ty + 0.18 + k * 0.33), z, r * 1.08, th * 0.07, r * 1.08);
            if (!(ty > 0 && grid[ty - 1][tx] === 'P')) {
              const yt = Yp(ty) - th * 0.12;
              [[-1.0, 0.0, 0.35], [1.0, 0.0, -0.35], [-0.72, -0.1, 0.15], [0.72, -0.1, -0.15], [-0.4, 0.45, -0.6], [0.4, 0.45, 0.6]].forEach(([dx, dz, a]) => add(kit.leaf, cx + dx * ts * 0.75, yt - Math.abs(dx) * th * 0.06, z + dz * ts, ts * 0.62, th * 0.12, ts * 0.24, a));
              for (const dx of [-0.25, 0.22]) add(kit.nuts, cx + dx * ts, yt - th * 0.12, z + ts * 0.5, ts * 0.14, ts * 0.18, ts * 0.14);
            }
          }
        }
        }
      // the earth under the level, down to the bottom of the screen
      const rows = Math.ceil((H - (w.H - camY) * ts) / ts) + 1;
      for (let tx = x0; tx <= x1; tx++) if (grid[w.H - 1][tx] === '#') for (let k = 0; k < rows; k++) block(kit.dirt[Math.abs(tx * 7 + k * 3) % 4], tx, w.H + k);
      kit.group.children.forEach((o) => { if (o.isInstancedMesh) o.instanceMatrix.needsUpdate = true; });

      const standing = -ts * 0.45;
      const place = (o, tx, ty) => { o.position.set(X(tx), Yp(ty) - stand(standing), standing); };
      const shade = (tx, ty, r) => { // on the first ground under the figure
        const col = Math.floor(tx); if (col < 0 || col >= w.len) return;
        for (let gy = Math.max(0, Math.floor(ty)); gy < w.H; gy++) if (SOLID(grid[gy][col])) { add(kit.shadow, X(tx), Yp(gy) - stand(standing) + 1.5, standing, ts * r, 1, ts * r * 0.8); kit.shadow.instanceMatrix.needsUpdate = true; return; }
      };

      const p = w.p; const h = kit.hero;
      h.visible = v.playing;
      let used = 0; let ate = 0;
      if (v.playing) {
        const hx = p.x + p.w / 2;
        const hop = w.state === 'won' ? Math.abs(Math.sin(clock * 8)) * 0.3 : 0;
        place(h, hx, p.y + p.h - hop);
        shade(hx, p.y + p.h, 0.34);
        const speed = w.state === 'won' ? 0 : Math.min(1, Math.abs(p.vx) / 6.2); const air = !p.ground; const ph = clock * 16;
        const k = air ? Math.min(1, Math.abs(p.vy) / 16) : 0; const sq = v.squash;
        const s = ts * Math.max(1, p.h / 0.95) * 0.98;
        h.scale.set(s * (1 - 0.12 * k + 0.26 * sq), s * (1 + 0.16 * k - 0.3 * sq), s);
        h.rotation.y = p.face < 0 ? Math.PI : 0;
        const u = h.userData;
        u.head.rotation.y = p.face < 0 ? -0.5 : 0.5;
        u.body.position.y = !air && speed > 0.1 ? Math.abs(Math.sin(ph)) * 0.07 : 0;
        u.tail.rotation.z = Math.sin(clock * (air ? 12 : 7)) * 0.25;
        u.feet.forEach((f, i) => { const sg = i ? 1 : -1; f.position.set(sg * 0.16 + (speed > 0.1 && !air ? Math.sin(ph + i * Math.PI) * 0.16 * speed : 0), air ? 0.18 : 0.08 + (speed > 0.1 ? Math.max(0, Math.cos(ph + i * Math.PI)) * 0.12 : 0), 0.06); });
        u.scarf.material = mat(v.girl ? '#ff4a8a' : '#2ab8e0', 0.6);
        h.visible = !(p.inv > 0 && Math.floor(clock * 14) % 2 === 0);

        for (const e of w.enemies) {
          const age = e.dead ? w.time - (e.deadAt || 0) : 0;
          if (age > 0.6 || e.x < camX - 2 || e.x > camX + v.vw + 2) continue;
          let b = kit.bugs[used]; if (!b) { b = bug(); kit.bugs.push(b); kit.group.add(b); }
          used++;
          b.visible = true; place(b, e.x + 0.45, e.y + 1);
          const squash = e.dead ? 1 : 0;
          b.scale.set(ts * (1 + 0.35 * squash), ts * (1 - 0.78 * squash), ts);
          b.rotation.y = e.vx < 0 ? -0.45 : 0.45;
          b.userData.feet.forEach((f, i) => { f.position.y = 0.06 + Math.max(0, Math.sin(clock * 12) * (i ? -1 : 1)) * 0.07; });
          if (!e.dead) shade(e.x + 0.45, e.y + 1, 0.4);
        }
        for (const m of w.mush) {
          if (m.taken) continue;
          let d = kit.dates[ate]; if (!d) { d = date(); kit.dates.push(d); kit.group.add(d); }
          ate++;
          d.visible = true; place(d, m.x + 0.45, m.y + 1); d.scale.setScalar(ts); d.rotation.z = Math.sin(clock * 3) * 0.12; d.position.y += Math.sin(clock * 5) * ts * 0.04;
        }
      }
      for (let i = used; i < kit.bugs.length; i++) kit.bugs[i].visible = false;
      for (let i = ate; i < kit.dates.length; i++) kit.dates[i].visible = false;
      billboards(v, X, Yp, stand);
      // the land far behind, then the level over it
      scenery.draw({ W, H, ts, camX, clock, name: v.look, place: v.place, horizon: Math.max(H * 0.2, (12 - camY) * ts - H * 0.27) });
      renderer.clear(); renderer.render(scenery.scene, scenery.camera); renderer.clearDepth(); renderer.render(scene, camera);
    },
    dispose() { scenery.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); },
  };
}
