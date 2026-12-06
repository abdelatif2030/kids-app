// «جرّافة الكرات» real 3D arena: a three.js scene (toy mat, wooden arena, 3D walls, holes, bumpers, belts, ramps, gates,
// instanced glossy marbles and a modelled bulldozer). The rules live in sim.js (x right, y DOWN); here world (x, y) -> three (x, 0, y).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const TAU = Math.PI * 2;
export const MARBLE = [['#6ad0ff', '#1a78e8'], ['#ff7a8a', '#d8283a'], ['#ffe86a', '#e8a810'], ['#7ae88a', '#1a9a3a'], ['#c89aff', '#7a3ad8']];
const RING = ['#2a8ae8', '#e8323a', '#f0b010', '#2fa85a', '#8a4ad8'];
const BORDER = ['#ff6a8a', '#ffa84a', '#5ac8ff', '#ffe05a', '#7ae88a', '#b08aff'];
const MAXM = 330;

const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.05, ...o });
const canvasTex = (w, h, draw, rep) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
};

/** Outline of a hole's shape (the picture's circle, triangle, star, square, diamond) as [x, zOffset] points. */
function shapePts(k, r) {
  const P = [];
  if (k === 0) for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; P.push([Math.cos(a) * r, Math.sin(a) * r]); }
  else if (k === 1) P.push([0, -r], [r * 0.95, r * 0.7], [-r * 0.95, r * 0.7]);
  else if (k === 2) for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 ? r * 0.5 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  else if (k === 3) P.push([-r * 0.82, -r * 0.82], [r * 0.82, -r * 0.82], [r * 0.82, r * 0.82], [-r * 0.82, r * 0.82]);
  else P.push([0, -r], [r, 0], [0, r], [-r, 0]);
  return P;
}
// a Shape lives in XY and is laid flat with rotateX(-PI/2): shape y -> world -z, so use -zOffset
const mkShape = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, z], i) => (i ? s.lineTo(x, -z) : s.moveTo(x, -z))); s.closePath(); return s; };
const mkPath = (pts) => { const s = new THREE.Path(); pts.forEach(([x, z], i) => (i ? s.lineTo(x, -z) : s.moveTo(x, -z))); s.closePath(); return s; };

export class Arena3D {
  constructor(canvas, AW, AH, MR) {
    this.AW = AW; this.AH = AH; this.MR = MR;
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.r.setClearColor('#f0dcff');
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog('#ecd6ff', 200, 520);
    this.camera = new THREE.PerspectiveCamera(36, 1, 5, 900);
    this.scene.add(new THREE.HemisphereLight(0xfff4e8, 0x9a7ac8, 1.5));
    const key = new THREE.DirectionalLight(0xfff0d8, 2.5); key.position.set(AW / 2 - 40, 90, AH / 2 + 40); key.target.position.set(AW / 2, 0, AH / 2);
    key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.05;
    const sc = key.shadow.camera; sc.left = -62; sc.right = 62; sc.top = 62; sc.bottom = -62; sc.near = 10; sc.far = 260;
    this.scene.add(key, key.target);
    const rim = new THREE.DirectionalLight(0xbfa0ff, 0.7); rim.position.set(AW + 40, 30, -30); this.scene.add(rim);
    this._buildStatic();
    this.level = new THREE.Group(); this.scene.add(this.level);
    this._buildMarbles();
    this._buildDozer();
    // decorative spectator: bottom-left corner of the arena, off the dozer lane and clear of the marble spawns and the hint bar
    this.kid = this._buildKid(); this.kid.scale.setScalar(1.4); this.kid.position.set(7.2, 0, AH - 7.5); this.kid.rotation.y = 0.18; this.scene.add(this.kid);
    this.dist = 120; this.time = 0; this.wheel = 0; this.tracks = [];
    this.w = 1; this.h = 1;
  }

  // ---- static set: the toy mat, the wooden arena and the coloured border blocks ---------------------------------------
  _buildStatic() {
    const { AW, AH } = this;
    const matTex = canvasTex(1024, 1024, (g, W) => {
      const T = W / 4; const cols = ['#ffd8ea', '#d8ecff', '#fff3c4', '#d8ffe4', '#ead8ff', '#ffe0c8'];
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
        const x = i * T, y = j * T; g.fillStyle = cols[(i + j * 2) % cols.length]; g.fillRect(x, y, T, T);
        const lg = g.createLinearGradient(x, y, x + T, y + T); lg.addColorStop(0, 'rgba(255,255,255,.5)'); lg.addColorStop(0.5, 'rgba(255,255,255,0)'); lg.addColorStop(1, 'rgba(90,60,140,.22)');
        g.fillStyle = lg; g.fillRect(x, y, T, T);
        g.strokeStyle = 'rgba(120,80,160,.3)'; g.lineWidth = 6; g.strokeRect(x + 3, y + 3, T - 6, T - 6);
        g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.strokeRect(x + T * 0.06, y + T * 0.06, T * 0.88, T * 0.88);
        g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); const cx = x + T / 2, cy = y + T / 2, rr = T * 0.2, k = (i * 3 + j) % 4;
        if (k === 0) g.arc(cx, cy, rr, 0, TAU); else if (k === 1) g.rect(cx - rr, cy - rr, rr * 2, rr * 2);
        else if (k === 2) { g.moveTo(cx, cy - rr); g.lineTo(cx + rr, cy + rr); g.lineTo(cx - rr, cy + rr); g.closePath(); }
        else for (let q = 0; q < 10; q++) { const a = -Math.PI / 2 + (q * Math.PI) / 5; const r2 = q % 2 ? rr * 0.45 : rr; g.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); }
        g.fill();
      }
    }, [7, 7]);
    const mp = new THREE.Mesh(new THREE.PlaneGeometry(520, 520), new THREE.MeshStandardMaterial({ map: matTex, roughness: 0.95 }));
    mp.rotation.x = -Math.PI / 2; mp.position.set(AW / 2, -2.2, AH / 2); mp.receiveShadow = true; this.scene.add(mp);
    // the wooden arena floor
    const wood = canvasTex(512, 512, (g, W) => {
      g.fillStyle = '#f2d8a8'; g.fillRect(0, 0, W, W);
      for (let i = 0; i < 8; i++) { const x = (W / 8) * i; g.fillStyle = i % 2 ? 'rgba(170,120,60,.16)' : 'rgba(255,240,210,.3)'; g.fillRect(x, 0, W / 8, W); g.fillStyle = 'rgba(120,80,40,.35)'; g.fillRect(x, 0, 3, W); }
      for (let i = 0; i < 120; i++) { g.strokeStyle = `rgba(150,100,50,${0.05 + Math.random() * 0.08})`; g.lineWidth = 1 + Math.random(); const x = Math.random() * W; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (Math.random() - 0.5) * 6, W); g.stroke(); }
    }, [AW / 20, AH / 20]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(AW, AH), new THREE.MeshStandardMaterial({ map: wood, roughness: 0.6 }));
    fl.rotation.x = -Math.PI / 2; fl.position.set(AW / 2, 0, AH / 2); fl.receiveShadow = true; this.scene.add(fl);
    const base = new THREE.Mesh(new RoundedBoxGeometry(AW + 7, 2.4, AH + 7, 3, 1), mat('#b07a40', { roughness: 0.7 }));
    base.position.set(AW / 2, -1.25, AH / 2); base.receiveShadow = true; this.scene.add(base);
    // coloured border blocks
    const blk = new RoundedBoxGeometry(1, 1, 1, 3, 0.18); const mats = BORDER.map((c) => mat(c, { roughness: 0.35 }));
    const add = (x, z, sx, sz, i) => { const m = new THREE.Mesh(blk, mats[i % mats.length]); m.scale.set(sx, 3.2, sz); m.position.set(x, 1.6, z); m.castShadow = m.receiveShadow = true; this.scene.add(m); };
    const t = 2.4; let i = 0;
    for (let n = 0, L = AW / 10; n < 10; n++) { add(L * (n + 0.5), -t / 2, L - 0.15, t, i); add(L * (n + 0.5), AH + t / 2, L - 0.15, t, i + 2); i++; }
    for (let n = 0, L = AH / 14; n < 14; n++) { add(-t / 2, L * (n + 0.5), t, L - 0.15, i); add(AW + t / 2, L * (n + 0.5), t, L - 0.15, i + 3); i++; }
    add(-t / 2, -t / 2, t, t, 1); add(AW + t / 2, -t / 2, t, t, 2); add(-t / 2, AH + t / 2, t, t, 3); add(AW + t / 2, AH + t / 2, t, t, 4);
  }

  // ---- marbles (instanced, one mesh per colour) and tread marks --------------------------------------------------------
  _buildMarbles() {
    const g = new THREE.SphereGeometry(this.MR, 22, 16);
    this.marbles = MARBLE.map(([c0, c1]) => {
      const m = new THREE.InstancedMesh(g, new THREE.MeshPhysicalMaterial({ color: c1, emissive: c0, emissiveIntensity: 0.28, roughness: 0.14, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 }), MAXM);
      m.castShadow = true; m.count = 0; m.frustumCulled = false; this.scene.add(m); return m;
    });
    const tg = new THREE.PlaneGeometry(0.8, 1.5); tg.rotateX(-Math.PI / 2);
    this.treads = new THREE.InstancedMesh(tg, new THREE.MeshBasicMaterial({ color: '#6a4a30', transparent: true, opacity: 0.35, depthWrite: false }), 360);
    this.treads.count = 0; this.treads.frustumCulled = false; this.scene.add(this.treads);
    this._m4 = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._v = new THREE.Vector3(); this._s = new THREE.Vector3(1, 1, 1); this._e = new THREE.Euler();
  }

  // ---- the bulldozer: tracks with moving cleats, cab with a driver, blade, beacon ---------------------------------------
  _buildDozer() {
    const grp = new THREE.Group(); const body = new THREE.Group(); grp.add(body); // forward is +x, width along z
    const yel = mat('#ffd23a', { roughness: 0.3 }), yel2 = mat('#e8a820', { roughness: 0.4 }), dk = mat('#2a2a3a', { roughness: 0.8 }), steel = mat('#aab0c8', { metalness: 0.5, roughness: 0.3 });
    const rb = (w, h, d, m, x, y, z, rad = 0.25) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, rad), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; body.add(o); return o; };
    this.cleatTex = canvasTex(128, 64, (g, W, H) => { g.fillStyle = '#34344a'; g.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) { g.fillStyle = '#585872'; g.fillRect(i * 16 + 2, 4, 9, H - 8); } }, [1, 1]);
    this.cleatTex.wrapS = THREE.RepeatWrapping; this.cleatTex.repeat.set(2.2, 1);
    const trackM = new THREE.MeshStandardMaterial({ map: this.cleatTex, roughness: 0.85 });
    this.wheels = [];
    for (const s of [-1, 1]) {
      rb(5.4, 1.5, 1.35, trackM, 0, 0.85, s * 1.65, 0.6);
      for (const wx of [-2.2, 0, 2.2]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.42, 16), steel); w.rotation.x = Math.PI / 2; w.position.set(wx, 0.85, s * 1.65); w.castShadow = true; body.add(w); this.wheels.push(w);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.5, 10), yel); hub.rotation.x = Math.PI / 2; hub.position.copy(w.position); body.add(hub);
      }
    }
    rb(4.4, 1.2, 2.6, yel, -0.1, 1.55, 0, 0.35); // chassis
    rb(4.5, 0.25, 2.7, yel2, -0.1, 0.95, 0, 0.1);
    rb(2.2, 0.9, 2.2, yel, -0.9, 2.5, 0, 0.3); // cab base
    // cab frame with glass
    const glass = mat('#9adfff', { roughness: 0.05, transparent: true, opacity: 0.55, metalness: 0.1 });
    rb(1.9, 1.35, 2.0, glass, -0.95, 3.45, 0, 0.12);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) rb(0.18, 1.5, 0.18, yel, -0.95 + sx * 0.95, 3.45, sz * 1.0, 0.05);
    rb(2.5, 0.2, 2.5, yel, -0.95, 4.25, 0, 0.1); // roof
    // the driver
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 20, 14), mat('#f2c9a0')); head.position.set(-0.85, 3.45, 0); head.castShadow = true; body.add(head);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 10, 0, TAU, 0, Math.PI * 0.5), mat('#e8402a')); cap.position.set(-0.85, 3.55, 0); body.add(cap);
    for (const sz of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), mat('#222')); e.position.set(-0.45, 3.5, sz * 0.17); body.add(e); }
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 0.7, 12), mat('#3a7ae8')); torso.position.set(-0.9, 2.95, 0); body.add(torso);
    // beacon and exhaust
    this.beacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), new THREE.MeshStandardMaterial({ color: '#ff5a3a', emissive: '#ff3a1a', emissiveIntensity: 1 })); this.beacon.position.set(-0.95, 4.65, 0); body.add(this.beacon);
    const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 1.2, 10), dk); ex.position.set(1.0, 2.8, 0.75); body.add(ex);
    // engine hood and the blade on its arms
    rb(1.7, 0.9, 2.2, yel, 1.25, 2.4, 0, 0.3);
    for (const s of [-1, 1]) { const arm = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.32, 0.32), mat('#6a7088', { metalness: 0.5 })); arm.position.set(3.0, 1.0, s * 2.7); arm.castShadow = true; body.add(arm); }
    const blade = new THREE.Mesh(new RoundedBoxGeometry(0.8, 2.2, 7.4, 3, 0.3), steel); blade.position.set(4.35, 1.4, 0); blade.rotation.z = 0.12; blade.castShadow = true; body.add(blade);
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new RoundedBoxGeometry(1.5, 2.4, 0.35, 3, 0.12), yel2); w.position.set(4.1, 1.45, s * 3.65); w.castShadow = true; body.add(w); }
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 7.2), mat('#dfe4f2', { metalness: 0.6, roughness: 0.2 })); edge.position.set(4.7, 0.35, 0); body.add(edge);
    this.dozer = grp; this.dozerBody = body; this.scene.add(grp);
  }

  // ---- the kid: same code-built technique and palette as the props (card colours: yellow hat, red shirt, blue apron) --------
  _buildKid() {
    const g = new THREE.Group();
    const skin = mat('#f2c9a0', { roughness: 0.6 }), shirt = mat('#e8402a', { roughness: 0.5 }), apron = mat('#3a7ae8', { roughness: 0.45 }),
      hat = mat('#ffd23a', { roughness: 0.35 }), boot = mat('#ffcf3a', { roughness: 0.4 }), dark = mat('#2a2a3a'), white = mat('#ffffff'), glove = mat('#5ad0e8');
    const add = (geo, m, x, y, z, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.z = rz; o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
    for (const s of [-1, 1]) {
      add(new RoundedBoxGeometry(0.56, 0.38, 0.86, 3, 0.17), boot, 0.06, 0.19, s * 0.28);
      add(new THREE.CylinderGeometry(0.19, 0.22, 0.66, 10), mat('#3a4a6a'), 0, 0.66, s * 0.26);
    }
    add(new RoundedBoxGeometry(1.08, 1.2, 0.82, 3, 0.3), shirt, 0, 1.6, 0);
    add(new RoundedBoxGeometry(0.9, 1.0, 0.88, 3, 0.24), apron, 0.03, 1.52, 0);
    for (const s of [-1, 1]) {
      add(new THREE.CylinderGeometry(0.16, 0.16, 0.92, 10), shirt, s * 0.66, 1.72, 0, s * 0.3);
      add(new THREE.SphereGeometry(0.21, 12, 10), glove, s * 0.84, 1.24, 0);
    }
    add(new THREE.SphereGeometry(0.63, 24, 18), skin, 0, 2.52, 0);
    add(new THREE.CylinderGeometry(0.58, 0.58, 0.1, 24), hat, 0, 3.02, 0);
    add(new THREE.SphereGeometry(0.5, 20, 12, 0, TAU, 0, Math.PI * 0.55), hat, 0, 2.98, 0);
    for (const s of [-1, 1]) {
      add(new THREE.SphereGeometry(0.115, 12, 10), dark, s * 0.22, 2.58, 0.55);
      add(new THREE.SphereGeometry(0.042, 8, 8), white, s * 0.19, 2.64, 0.64);
    }
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.045, 8, 18, Math.PI), dark);
    smile.position.set(0, 2.3, 0.56); smile.rotation.z = Math.PI; g.add(smile);
    return g;
  }

  // ---- per level: walls, holes, bumpers, belts, ramps, gates ---------------------------------------------------------------
  setLevel(def) {
    for (const c of [...this.level.children]) { this.level.remove(c); c.traverse((o) => { if (o.geometry && !o.userData.shared) o.geometry.dispose(); }); }
    this.walls = []; this.bumpers = []; this.belts = []; this.holes = []; this.gates = []; this.tracks = [];
    if (!def) return;
    const L = this.level;
    const rbg = new RoundedBoxGeometry(1, 1, 1, 3, 0.2); rbg.userData = { shared: false };
    // holes
    def.holes.forEach((hl, i) => {
      const grp = new THREE.Group(); grp.position.set(hl.x, 0, hl.y);
      const outer = mkShape(shapePts(hl.c, hl.r * 1.18)); outer.holes.push(mkPath(shapePts(hl.c, hl.r * 0.9)));
      const rimG = new THREE.ExtrudeGeometry(outer, { depth: 0.9, bevelEnabled: true, bevelSize: 0.18, bevelThickness: 0.18, bevelSegments: 2 }); rimG.rotateX(-Math.PI / 2);
      const rim = new THREE.Mesh(rimG, mat(RING[hl.c], { roughness: 0.3 })); rim.castShadow = rim.receiveShadow = true; grp.add(rim);
      const inG = new THREE.ShapeGeometry(mkShape(shapePts(hl.c, hl.r * 0.95))); inG.rotateX(-Math.PI / 2);
      const inner = new THREE.Mesh(inG, new THREE.MeshBasicMaterial({ color: '#1a1030' })); inner.position.y = 0.06; grp.add(inner);
      const glG = new THREE.ShapeGeometry(mkShape(shapePts(hl.c, hl.r * 0.55))); glG.rotateX(-Math.PI / 2);
      const glow = new THREE.Mesh(glG, new THREE.MeshBasicMaterial({ color: RING[hl.c], transparent: true, opacity: 0.3 })); glow.position.y = 0.08; grp.add(glow);
      L.add(grp); this.holes.push({ grp, glow, i });
    });
    // walls (funnel guides blue, moving ones orange, others purple)
    for (const w of def.walls) {
      const col = w.funnel ? '#4aa8f0' : w.move ? '#ff9a3a' : '#a86af0';
      const grp = new THREE.Group();
      const bar = new THREE.Mesh(rbg, mat(col, { roughness: 0.3 })); bar.castShadow = bar.receiveShadow = true; grp.add(bar);
      const top = new THREE.Mesh(new THREE.BoxGeometry(1, 0.12, 0.3), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5 })); grp.add(top);
      const caps = [-1, 1].map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 2.4, 14), mat(col, { roughness: 0.3 })); c.castShadow = true; grp.add(c); return c; });
      L.add(grp); this.walls.push({ w, grp, bar, top, caps });
    }
    // bumpers
    for (const b of def.bumpers) {
      const grp = new THREE.Group(); grp.position.set(b.x, 0, b.y);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(b.r, b.r * 1.08, 2.2, 28), mat('#ff6a9a', { roughness: 0.25 })); cyl.position.y = 1.1; cyl.castShadow = cyl.receiveShadow = true; grp.add(cyl);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(b.r * 0.95, 0.28, 10, 30), mat('#ffffff')); ring.rotation.x = Math.PI / 2; ring.position.y = 2.2; grp.add(ring);
      const sp = []; for (let q = 0; q < 10; q++) { const a = -Math.PI / 2 + (q * Math.PI) / 5; const rr = (q % 2 ? 0.35 : 0.72) * b.r; sp.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
      const starG = new THREE.ShapeGeometry(mkShape(sp)); starG.rotateX(-Math.PI / 2); const star = new THREE.Mesh(starG, new THREE.MeshBasicMaterial({ color: '#fff' })); star.position.y = 2.24; grp.add(star);
      L.add(grp); this.bumpers.push({ b, grp, k: 0 });
    }
    // belts with moving chevrons
    for (const b of def.belts) {
      const tex = canvasTex(128, 128, (g, W) => { g.fillStyle = '#4a4a6a'; g.fillRect(0, 0, W, W); g.strokeStyle = '#ffd23a'; g.lineWidth = 16; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); if (b.dx > 0) { g.moveTo(34, 20); g.lineTo(88, 64); g.lineTo(34, 108); } else { g.moveTo(94, 20); g.lineTo(40, 64); g.lineTo(94, 108); } g.stroke(); }, [b.w / 6, 1]);
      const top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 });
      const slab = new THREE.Mesh(new THREE.BoxGeometry(b.w, 0.5, b.h), [mat('#2a2a3a'), mat('#2a2a3a'), top, mat('#2a2a3a'), mat('#2a2a3a'), mat('#2a2a3a')]);
      slab.position.set(b.x + b.w / 2, 0.25, b.y + b.h / 2); slab.castShadow = slab.receiveShadow = true; L.add(slab);
      for (const s of [-1, 1]) { const rail = new THREE.Mesh(new THREE.BoxGeometry(b.w, 0.5, 0.45), mat('#ffd23a')); rail.position.set(b.x + b.w / 2, 0.6, b.y + b.h / 2 + s * (b.h / 2 - 0.2)); rail.castShadow = true; L.add(rail); }
      this.belts.push({ b, tex });
    }
    // ramps: a wedge rising toward the far (top) end, with red arrows on the slope
    for (const r of def.ramps) {
      const d = r.h, rise = 1.9;
      const sh = new THREE.Shape(); sh.moveTo(-d / 2, 0); sh.lineTo(d / 2, 0); sh.lineTo(d / 2, rise); sh.lineTo(-d / 2, 0.15); sh.closePath();
      const g = new THREE.ExtrudeGeometry(sh, { depth: r.w, bevelEnabled: false }); g.rotateY(Math.PI / 2);
      const wedge = new THREE.Mesh(g, mat('#ffd86a', { roughness: 0.4 })); wedge.position.set(r.x, 0, r.y + d / 2); wedge.castShadow = wedge.receiveShadow = true; L.add(wedge);
      const ang = Math.atan2(rise - 0.15, d);
      const arrows = new THREE.Group(); arrows.position.set(r.x + r.w / 2, 0.15 + (rise - 0.15) / 2 + 0.06, r.y + d / 2); arrows.rotation.x = -ang;
      for (let q = -1; q <= 1; q++) { const a = new THREE.Shape(); a.moveTo(0, -1.6); a.lineTo(1.7, 0.7); a.lineTo(0.8, 0.9); a.lineTo(0, -0.4); a.lineTo(-0.8, 0.9); a.lineTo(-1.7, 0.7); a.closePath(); const ag = new THREE.ShapeGeometry(a); ag.rotateX(-Math.PI / 2); const am = new THREE.Mesh(ag, new THREE.MeshBasicMaterial({ color: '#e8503a' })); am.position.set(0, 0, q * (d * 0.28)); am.scale.setScalar(Math.min(1, r.w / 9)); arrows.add(am); }
      L.add(arrows);
    }
    // multiplier gates: two posts, a glowing curtain and the ×N label
    for (const gt of def.gates) {
      const grp = new THREE.Group(); const len = Math.hypot(gt.x2 - gt.x1, gt.y2 - gt.y1);
      for (const [px, pz] of [[gt.x1, gt.y1], [gt.x2, gt.y2]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.05, 3.4, 16), mat('#4ad0e8', { roughness: 0.25 })); p.position.set(px, 1.7, pz); p.castShadow = true; grp.add(p); const cap = new THREE.Mesh(new THREE.SphereGeometry(1.0, 14, 10), new THREE.MeshStandardMaterial({ color: '#b8f4ff', emissive: '#4ad0e8', emissiveIntensity: 0.9 })); cap.position.set(px, 3.5, pz); grp.add(cap); }
      const cur = new THREE.Mesh(new THREE.PlaneGeometry(len, 2.6), new THREE.MeshBasicMaterial({ color: '#7ae8ff', transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false }));
      cur.position.set((gt.x1 + gt.x2) / 2, 1.6, (gt.y1 + gt.y2) / 2); cur.rotation.y = -Math.atan2(gt.y2 - gt.y1, gt.x2 - gt.x1); grp.add(cur);
      const lab = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(256, 128, (g, W, H) => { g.font = '900 96px Tajawal, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 14; g.strokeStyle = '#1a6a8a'; g.strokeText(`×${gt.mul}`, W / 2, H / 2); g.fillStyle = '#fff'; g.fillText(`×${gt.mul}`, W / 2, H / 2); }), transparent: true, depthWrite: false }));
      lab.position.set((gt.x1 + gt.x2) / 2, 5.4, (gt.y1 + gt.y2) / 2); lab.scale.set(7, 3.5, 1); grp.add(lab);
      L.add(grp); this.gates.push({ grp, cur });
    }
  }

  // ---- camera: fit the whole arena in the area under the HUD, tilted like a toy table --------------------------------------
  resize(w, h, dpr) {
    this.w = w; this.h = h; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false);
    const cam = this.camera; cam.aspect = w / h; cam.clearViewOffset();
    const land = w > h; const el = ((land ? 54 : 60) * Math.PI) / 180;
    const topFrac = land ? 0.2 : 0.21, botFrac = 0.015;
    const tgt = new THREE.Vector3(this.AW / 2, 0, this.AH / 2 + 2);
    const pts = []; for (const [x, z] of [[-3, -3], [this.AW + 3, -3], [-3, this.AH + 3], [this.AW + 3, this.AH + 3]]) { pts.push(new THREE.Vector3(x, 0, z), new THREE.Vector3(x, 3.4, z)); }
    const bandLo = -1 + 2 * botFrac, bandHi = 1 - 2 * topFrac;
    let lo = 0, hi = 0, d = 40;
    for (; d < 700; d += 1.5) {
      cam.position.set(tgt.x, tgt.y + Math.sin(el) * d, tgt.z + Math.cos(el) * d); cam.lookAt(tgt); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const p of pts) { const q = p.clone().project(cam); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); }
      lo = y0; hi = y1;
      if (x1 - x0 <= (land ? 1.28 : 1.94) && (land || y1 - y0 <= bandHi - bandLo)) break;
    }
    this.dist = d; this.el = el; this.follow = land; this.tz = tgt.z; this.tx = tgt.x;
    const shiftNdc = land ? -0.14 : (bandLo + bandHi) / 2 - (lo + hi) / 2;
    if (Math.abs(shiftNdc) > 1e-4) cam.setViewOffset(w, h, 0, (shiftNdc * h) / 2, w, h);
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }

  /** world (x, y) -> screen pixels (for floating texts and sparks). */
  project(x, y, z = 1.5) { const v = new THREE.Vector3(x, z, y).project(this.camera); return [((v.x + 1) / 2) * this.w, ((1 - v.y) / 2) * this.h]; }

  /** score sparks: small glowing stars that pop up from a hole and fall back, living in the scene */
  spark(x, y, c = 0) {
    if (!this.sp) { this.sp = []; this.spFree = []; this.spGeo = new THREE.OctahedronGeometry(0.55, 0); }
    for (let i = 0; i < 7 && this.sp.length < 80; i++) {
      let m = this.spFree.pop(); if (!m) { m = new THREE.Mesh(this.spGeo, new THREE.MeshStandardMaterial({ color: '#ffd23a', emissive: '#ff9a00', emissiveIntensity: 0.9, transparent: true })); this.scene.add(m); }
      const a = Math.random() * 6.283, v = 5 + Math.random() * 6; m.material.color.setHSL(0.1 + ((c * 0.07) % 0.12), 1, 0.6); m.position.set(x, 1.5, y); m.visible = true;
      this.sp.push({ m, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 9 + Math.random() * 7, t: 0 });
    }
  }
  bump(x, y) { for (const b of this.bumpers) if (Math.hypot(b.b.x - x, b.b.y - y) < b.b.r + 3) b.k = 1; }

  // ---- per frame ------------------------------------------------------------------------------------------------------------
  update(gm, dz, time, dt, tracks) {
    this.time = time;
    // walls
    for (const o of this.walls) {
      const s = gm ? gm._seg(o.w) : o.w; const dx = s.x2 - s.x1, dz2 = s.y2 - s.y1, len = Math.hypot(dx, dz2) || 0.01;
      o.grp.position.set((s.x1 + s.x2) / 2, 0, (s.y1 + s.y2) / 2); o.grp.rotation.y = -Math.atan2(dz2, dx);
      o.bar.scale.set(len, 2.4, 1.9); o.bar.position.y = 1.2; o.top.scale.x = len; o.top.position.y = 2.42;
      o.caps[0].position.set(-len / 2, 1.2, 0); o.caps[1].position.set(len / 2, 1.2, 0);
    }
    for (const b of this.bumpers) { b.k = Math.max(0, b.k - dt * 4); const sc = 1 + 0.16 * Math.sin(b.k * Math.PI); b.grp.scale.set(sc, 1 + (sc - 1) * 0.6, sc); }
    for (const b of this.belts) b.tex.offset.x -= (b.b.dx * b.b.speed * dt) / 6;
    for (const h of this.holes) h.glow.material.opacity = 0.22 + 0.1 * Math.sin(time * 3 + h.i);
    // marbles
    const cnt = [0, 0, 0, 0, 0]; const m4 = this._m4;
    if (gm) for (const m of gm.marbles) {
      const mesh = this.marbles[m.c]; const k = cnt[m.c]++; if (k >= MAXM) continue;
      m4.makeTranslation(m.x, this.MR, m.y); mesh.setMatrixAt(k, m4);
    }
    this.marbles.forEach((mesh, i) => { mesh.count = Math.min(cnt[i], MAXM); mesh.instanceMatrix.needsUpdate = true; });
    // dozer
    const D = dz || { x: this.AW / 2, y: this.AH * 0.72, a: -Math.PI / 2, speed: 0 };
    this.dozer.position.set(D.x - Math.cos(D.a) * 0.4, 0, D.y - Math.sin(D.a) * 0.4); this.dozer.rotation.y = -D.a;
    const sp = D.speed || 0; this.wheel += sp * dt; this.cleatTex.offset.x = (this.cleatTex.offset.x - sp * dt * 0.09) % 1;
    for (const w of this.wheels) w.rotation.z = -this.wheel * 0.9;
    this.dozerBody.position.y = Math.sin(time * 28) * 0.025 * Math.min(1, sp / 6);
    this.beacon.material.emissiveIntensity = 0.5 + 0.5 * Math.abs(Math.sin(time * 6));
    // tread marks
    const tr = tracks || []; let n = 0; const q = this._q, v = this._v, s = this._s, e = this._e;
    for (const t of tr) for (const side of [-1, 1]) {
      if (n >= 360) break; e.set(0, -t.a + Math.PI / 2, 0); q.setFromEuler(e);
      v.set(t.x - Math.sin(t.a) * side * 1.65, 0.03, t.y + Math.cos(t.a) * side * 1.65); s.set(1, 1, 1); m4.compose(v, q, s); this.treads.setMatrixAt(n++, m4);
    }
    this.treads.count = n; this.treads.instanceMatrix.needsUpdate = true;
    if (this.follow) {
      const want = Math.max(this.AH * 0.4, Math.min(this.AH * 0.7, D.y * 0.6 + 6));
      this.tz += (want - this.tz) * Math.min(1, dt * 3);
      const cam = this.camera; cam.position.set(this.tx, Math.sin(this.el) * this.dist, this.tz + Math.cos(this.el) * this.dist); cam.lookAt(this.tx, 0, this.tz); cam.updateMatrixWorld();
    }
    if (this.sp) for (let i = this.sp.length - 1; i >= 0; i--) {
      const P = this.sp[i]; P.t += dt; if (P.t > 0.8) { P.m.visible = false; this.spFree.push(P.m); this.sp.splice(i, 1); continue; }
      P.vy -= 30 * dt; P.m.position.x += P.vx * dt; P.m.position.z += P.vz * dt; P.m.position.y = Math.max(0.3, P.m.position.y + P.vy * dt);
      P.m.rotation.y += dt * 8; P.m.rotation.x += dt * 5; P.m.material.opacity = 1 - (P.t / 0.8) ** 2; P.m.scale.setScalar(1 - 0.4 * (P.t / 0.8));
    }
    this.r.render(this.scene, this.camera);
  }

  dispose() { this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); }); }); this.r.dispose(); }
}
