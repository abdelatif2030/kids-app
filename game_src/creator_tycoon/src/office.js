// The 3D office of «مبدع الذكاء»: a boy or girl typing at a desk, monitors that show what was just made, a bin for the silly ones,
// the boss who walks in when a client leaves, and a room that gets better with every promotion. Drawing only.
import * as THREE from 'three';

const LOOKS = [
  { wall: '#3a4478', floor: 0x5a4a6a, sky: ['#0a1038', '#2a3a7a'], night: true, screens: 1, deco: 'notes' },
  { wall: '#5a78b8', floor: 0x9a7050, sky: ['#ff9a6a', '#ffd9a0'], screens: 1, deco: 'frames' },
  { wall: '#3aa0a0', floor: 0xb08858, sky: ['#7ac8ff', '#d8f0ff'], screens: 2, deco: 'frames' },
  { wall: '#e0a858', floor: 0x8a5a40, sky: ['#5ab4ff', '#bfe6ff'], screens: 2, deco: 'trophy' },
  { wall: '#a85a78', floor: 0x6a3a30, sky: ['#ff7a5a', '#ffc070'], screens: 3, deco: 'trophy' },
  { wall: '#2a2a60', floor: 0x3a2a50, sky: ['#060a2a', '#5a2a7a'], night: true, screens: 3, deco: 'trophy' },
];

const rnd = (k) => ((Math.sin(k * 91.7) * 43758.5453) % 1 + 1) % 1;
const mat = (color, shininess = 14) => new THREE.MeshPhongMaterial({ color, shininess, specular: shininess > 30 ? 0x888888 : 0x151515 });
function mesh(geo, m, x, y, z, parent) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; }
const box = (w, h, d, m, x, y, z, p) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
const cyl = (rt, rb, h, m, x, y, z, p, seg = 16) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z, p);
const ball = (r, m, x, y, z, p) => mesh(new THREE.SphereGeometry(r, 20, 14), m, x, y, z, p);

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Cairo through the window: sky, pyramids, the tower and lit buildings. */
function skyline(look) {
  return canvasTex(512, 320, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, look.sky[0]); gr.addColorStop(1, look.sky[1]);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = look.night ? '#fff8d0' : '#fff2a0'; g.beginPath(); g.arc(420, 60, 30, 0, 7); g.fill();
    if (look.night) for (let i = 0; i < 60; i++) { g.fillRect(rnd(i) * w, rnd(i + 7) * 180, 3, 3); }
    g.fillStyle = look.night ? '#2a2450' : '#d8a060';
    for (const [x, s] of [[90, 90], [170, 60]]) { g.beginPath(); g.moveTo(x - s, 250); g.lineTo(x, 250 - s); g.lineTo(x + s, 250); g.fill(); }
    g.fillStyle = look.night ? '#1a1c40' : '#7a6a8a';
    g.fillRect(300, 70, 12, 200); g.fillRect(290, 90, 32, 26); g.fillRect(304, 40, 4, 34);
    for (let i = 0; i < 11; i++) {
      const bw = 34 + rnd(i) * 26, bh = 50 + rnd(i + 3) * 100, x = i * 50 - 8;
      if (x > 260 && x < 330) continue;
      g.fillStyle = look.night ? '#161838' : (i % 2 ? '#9a86a8' : '#b09ab0'); g.fillRect(x, h - bh, bw, bh);
      g.fillStyle = look.night ? '#ffd86a' : '#fff6d8';
      for (let y = h - bh + 8; y < h - 8; y += 16) for (let wx = x + 6; wx < x + bw - 8; wx += 12) if (rnd(wx * 3 + y) > 0.45) g.fillRect(wx, y, 6, 8);
    }
  });
}

export class Office {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.r.shadowMap.enabled = true;
    this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.cam = new THREE.PerspectiveCamera(34, 1, 0.5, 80);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x10163a);
    this.scene.add(new THREE.HemisphereLight(0xfff6ea, 0x6a5070, 1.7));
    const sun = new THREE.DirectionalLight(0xffe8c8, 1.7);
    sun.position.set(-4, 8, 6);
    sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 8, bottom: -4, near: 1, far: 26 });
    this.scene.add(sun);
    const lamp = new THREE.PointLight(0xffc070, 7, 5, 2); lamp.position.set(-1.75, 2.1, 0.3); this.scene.add(lamp);
    const glow = new THREE.PointLight(0x80c8ff, 4, 4, 2); glow.position.set(-0.4, 2, 0.5); this.scene.add(glow);
    this.room = new THREE.Group(); this.scene.add(this.room);
    this.screenCv = document.createElement('canvas'); this.screenCv.width = 256; this.screenCv.height = 160;
    this.screenTex = new THREE.CanvasTexture(this.screenCv); this.screenTex.colorSpace = THREE.SRGBColorSpace;
    this.screenM = new THREE.MeshBasicMaterial({ map: this.screenTex });
    this.papers = [];
    this.pops = [];
    this.t = 0; this.typeT = 0; this.cheerT = 0; this.sadT = 0; this.bossOn = false; this.bossK = 0;
    this.rank = -1; this.girl = false;
    this.screen('idle');
  }

  resize(w, h, dpr) {
    if (w < 2 || h < 2) return;
    this.r.setPixelRatio(dpr);
    this.r.setSize(w, h, false);
    const a = w / h;
    this.cam.aspect = a;
    this.cam.updateProjectionMatrix();
    const tan = Math.tan((this.cam.fov * Math.PI) / 360);
    const d = Math.max(4.2 / (2 * tan), 6.2 / (2 * tan * a));
    // a corner seen from a little to one side and above, like a doll's house
    this.cam.position.set(d * 0.24, 2.1 + d * 0.3, d * 0.93 + 0.4);
    this.cam.lookAt(0, 1.55, 0);
  }

  setLook(rank, girl) {
    if (rank === this.rank && girl === this.girl) return;
    this.rank = rank; this.girl = girl;
    const L = LOOKS[Math.min(rank, LOOKS.length - 1)];
    this.room.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== this.screenM) { o.material.map?.dispose(); o.material.dispose(); } });
    this.room.clear();
    this.papers = [];
    this.pops = [];
    this.bulbs = []; this.cat = null;
    const R = this.room;
    box(16, 0.2, 9, mat(L.floor, 10), 0, -0.1, 1, R);
    box(16, 9, 0.2, mat(L.wall, 6), 0, 4.4, -2.2, R);
    box(16, 0.25, 0.1, mat(0xffffff), 0, 0.12, -2.06, R);
    // window on Cairo
    box(3.5, 2.3, 0.08, mat(0xf4ead8), 0.9, 3, -2.08, R);
    mesh(new THREE.PlaneGeometry(3.3, 2.1), new THREE.MeshBasicMaterial({ map: skyline(L) }), 0.9, 3, -2.02, R);
    box(0.08, 2.1, 0.05, mat(0xf4ead8), 0.9, 3, -1.99, R);
    this._deco(L);
    // rug
    const rug = cyl(2.3, 2.3, 0.04, mat(rank >= 3 ? 0xc83a4a : 0x3a6ac8), 0.2, 0.02, 0.5, R, 32); rug.scale.z = 0.6;
    this._desk(L);
    this._person(girl);
    // bin for the silly ones
    const bin = new THREE.Group(); bin.position.set(-2.55, 0, 1); R.add(bin);
    cyl(0.42, 0.32, 0.9, mat(0x9aa4b8, 80), 0, 0.45, 0, bin);
    cyl(0.46, 0.46, 0.1, mat(0xffc82a, 60), 0, 0.93, 0, bin);
    for (let i = 0; i < 3; i++) ball(0.13, mat(0xf4f4f8), (i - 1) * 0.18, 1.02 + rnd(i) * 0.06, rnd(i + 2) * 0.2 - 0.1, bin);
    this.binPos = new THREE.Vector3(-2.55, 1.1, 1);
    this.boss = this._boss();
    this.boss.visible = false; this.bossK = 0;
    this._cosy(L);
    this.room.traverse((o) => { if (o.isMesh && o.material.type !== 'MeshBasicMaterial') { o.castShadow = true; o.receiveShadow = true; } });
  }

  /** The things that make it a room someone lives in: a side wall, planks, fairy lights, shelves, a camera, a sleeping cat. */
  _cosy(L) {
    const R = this.room;
    const wall = new THREE.Color(L.wall).multiplyScalar(0.82).getHex();
    box(0.2, 9, 9, mat(wall, 6), -4.1, 4.4, 2, R);
    box(0.1, 0.25, 9, mat(0xffffff), -3.98, 0.12, 2, R);
    const seam = mat(new THREE.Color(L.floor).multiplyScalar(0.72).getHex(), 6);
    for (let z = -1.8; z < 5; z += 0.62) box(16, 0.012, 0.022, seam, 0, 0.004, z, R);
    for (let i = 0; i < 34; i++) box(0.022, 0.012, 0.6, seam, -4 + rnd(i) * 8, 0.005, -1.5 + (i % 11) * 0.62, R);
    // a string of little lights along the top of the wall
    const cols = [0xffd24a, 0xff7aa8, 0x7ad8ff, 0x9af08a];
    for (let i = 0; i < 17; i++) {
      const x = -3.9 + i * 0.47, y = 4.5 - Math.abs(Math.sin(i * 0.78)) * 0.22;
      const b = mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: cols[i % 4] }), x, y, -2.02, R);
      this.bulbs.push(b);
      const wire = box(0.47, 0.012, 0.012, mat(0x2a2030), x + 0.23, y + 0.06, -2.05, R); wire.rotation.z = (i % 2 ? 1 : -1) * 0.12;
    }
    // shelves of books on the side wall
    for (let s = 0; s < 2; s++) {
      const y = 2.35 + s * 0.85;
      box(0.42, 0.08, 1.9, mat(0x8a5a36, 30), -3.8, y, -0.7, R);
      for (let i = 0; i < 9; i++) {
        const h = 0.32 + rnd(i + s * 13) * 0.22;
        box(0.26, h, 0.11 + rnd(i * 5 + s) * 0.05, mat([0xe8505a, 0x2fa8d8, 0xffc23a, 0x58b868, 0x9a68d8][(i + s * 2) % 5], 20), -3.8, y + 0.04 + h / 2, -1.5 + i * 0.19, R);
      }
    }
    // a wall clock
    const face = cyl(0.3, 0.3, 0.06, mat(0xffffff, 40), -0.95, 4.0 - 0.15, -2.06, R, 24); face.rotation.x = Math.PI / 2;
    mesh(new THREE.TorusGeometry(0.31, 0.04, 8, 28), mat(0x2a2030, 60), -0.95, 3.85, -2.03, R);
    box(0.035, 0.2, 0.02, mat(0x2a2030), -0.95, 3.93, -2.01, R); box(0.15, 0.035, 0.02, mat(0x2a2030), -0.89, 3.85, -2.01, R);
    // camera on a tripod
    const c = new THREE.Group(); c.position.set(-2.75, 0, -0.6); c.rotation.y = 0.7; R.add(c);
    for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; const leg = cyl(0.025, 0.025, 1.6, mat(0x3a3e4a, 60), Math.cos(a) * 0.22, 0.76, Math.sin(a) * 0.22, c, 8); leg.rotation.z = Math.cos(a) * 0.28; leg.rotation.x = -Math.sin(a) * 0.28; }
    box(0.5, 0.32, 0.28, mat(0x24262e, 70), 0, 1.66, 0, c);
    const lens = cyl(0.12, 0.13, 0.22, mat(0x101218, 120), 0.04, 1.66, 0.24, c); lens.rotation.x = Math.PI / 2;
    ball(0.035, mat(0xff3a3a, 60), -0.17, 1.86, 0.08, c);
    // beanbag and a sleeping cat
    ball(0.6, mat(0xe86a4a, 10), 3.1, 0.28, 1.0, R).scale.set(1, 0.55, 0.9);
    const cat = new THREE.Group(); cat.position.set(3.05, 0.7, 1.05); R.add(cat);
    const fur = mat(0xf0a040, 10);
    ball(0.28, fur, 0, 0, 0, cat).scale.set(1.25, 0.72, 0.95);
    ball(0.17, fur, -0.3, 0.04, 0.12, cat);
    for (const k of [-1, 1]) mesh(new THREE.ConeGeometry(0.06, 0.12, 6), fur, -0.3 + k * 0.09, 0.2, 0.12, cat);
    mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 16, Math.PI * 1.1), fur, 0.1, -0.06, 0.18, cat).rotation.x = Math.PI / 2;
    this.cat = cat;
    // crayons and a sketch pad on the floor
    box(0.7, 0.03, 0.5, mat(0xffffff), 0.5, 0.06, 1.75, R).rotation.y = 0.3;
    for (let i = 0; i < 5; i++) { const cr = cyl(0.035, 0.035, 0.34, mat(cols[i % 4], 40), 1.05 + i * 0.09, 0.08, 1.75 + rnd(i) * 0.2, R, 8); cr.rotation.x = Math.PI / 2; cr.rotation.z = (rnd(i + 2) - 0.5) * 0.6; }
  }

  /** A finished piece leaps out of the screen with gold coins round it. */
  _burst() {
    const gold = mat(0xffc81e, 110);
    for (let i = 0; i < 9; i++) {
      const o = i === 0 ? new THREE.Mesh(new THREE.OctahedronGeometry(0.26), mat(0x6ae0ff, 120)) : new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 16), gold);
      o.position.set(-0.6, 2.15, 0.15); this.room.add(o);
      const a = (i / 8) * Math.PI * 2;
      this.pops.push({ o, k: 0, v: i === 0 ? new THREE.Vector3(0, 2.6, 0.6) : new THREE.Vector3(Math.cos(a) * 1.5, 2 + rnd(i) * 1.4, Math.sin(a) * 0.5 + 0.6) });
    }
  }

  _deco(L) {
    const R = this.room;
    if (L.deco === 'notes') {
      const c = [0xffb0d0, 0xffe88a, 0x8ad8ff, 0xa8f0a0];
      for (let i = 0; i < 8; i++) { const n = box(0.32, 0.32, 0.02, mat(c[i % 4]), -2.9 + (i % 4) * 0.45, 2.5 + Math.floor(i / 4) * 0.45, -2.07, R); n.rotation.z = (rnd(i) - 0.5) * 0.4; }
      return;
    }
    for (let i = 0; i < 2; i++) {
      box(0.85, 1, 0.05, mat(0x3a2a20), -2.5 + i * 1.05, 3.1, -2.07, R);
      const pic = canvasTex(96, 112, (g) => {
        g.fillStyle = i ? '#1a2a5a' : '#8ad0ff'; g.fillRect(0, 0, 96, 112);
        g.fillStyle = i ? '#ffe04a' : '#e8b050';
        if (i) { g.font = '64px sans-serif'; g.textAlign = 'center'; g.fillText('★', 48, 80); } else { g.beginPath(); g.moveTo(8, 96); g.lineTo(48, 30); g.lineTo(88, 96); g.fill(); }
      });
      mesh(new THREE.PlaneGeometry(0.74, 0.88), new THREE.MeshBasicMaterial({ map: pic }), -2.5 + i * 1.05, 3.1, -2.03, R);
    }
    if (L.deco === 'trophy') {
      box(1.6, 0.1, 0.4, mat(0x6a4a30), -2, 2.1, -1.9, R);
      for (let i = 0; i < 3; i++) { const x = -2.5 + i * 0.5; cyl(0.1, 0.14, 0.1, mat(0x3a2a20), x, 2.2, -1.9, R); cyl(0.16, 0.06, 0.28, mat(0xffc81e, 110), x, 2.39, -1.9, R); }
    }
    // a tall plant
    const p = new THREE.Group(); p.position.set(3.05, 0, -1.3); R.add(p);
    cyl(0.3, 0.22, 0.6, mat(0xd86a3a), 0, 0.3, 0, p);
    for (let i = 0; i < 9; i++) { const l = ball(0.3, mat(0x2f9a48, 30), Math.cos(i * 2.4) * 0.28, 0.85 + i * 0.14, Math.sin(i * 2.4) * 0.28, p); l.scale.set(1.1, 0.45, 0.7); l.rotation.y = i; }
  }

  _desk(L) {
    const d = new THREE.Group(); d.position.set(-0.5, 0, 0); this.room.add(d);
    const wood = mat(this.rank >= 3 ? 0x7a4a2a : 0xc8965a, 40);
    box(3.1, 0.14, 1.25, wood, 0, 1.28, 0, d);
    for (const x of [-1.42, 1.42]) box(0.14, 1.22, 1.05, wood, x, 0.61, 0, d);
    const n = L.screens;
    const spots = n === 1 ? [[-0.35, 0.18]] : n === 2 ? [[-0.82, 0.28], [0.32, -0.06]] : [[-1.12, 0.45], [-0.12, 0], [0.9, -0.3]];
    const w = n === 1 ? 1.5 : n === 2 ? 1.08 : 0.92, h = w * 0.63;
    for (const [x, ry] of spots) {
      const m = new THREE.Group(); m.position.set(x, 1.35, -0.28); m.rotation.y = ry; d.add(m);
      cyl(0.24, 0.3, 0.05, mat(0x22242e, 70), 0, 0.03, 0, m);
      box(0.1, 0.3, 0.08, mat(0x22242e, 70), 0, 0.18, -0.03, m);
      box(w + 0.1, h + 0.1, 0.09, mat(0x1a1c26, 90), 0, 0.32 + h / 2, 0, m);
      mesh(new THREE.PlaneGeometry(w, h), this.screenM, 0, 0.32 + h / 2, 0.052, m);
    }
    box(0.95, 0.05, 0.36, mat(0x2a2e3c, 60), 0.72, 1.38, 0.32, d);
    for (let i = 0; i < 18; i++) box(0.085, 0.03, 0.07, mat(0xd8dcf0), 0.38 + (i % 6) * 0.13, 1.42, 0.22 + Math.floor(i / 6) * 0.1, d);
    cyl(0.12, 0.1, 0.24, mat(0xe8503a, 60), -1.25, 1.47, 0.36, d);
    mesh(new THREE.TorusGeometry(0.07, 0.022, 8, 16), mat(0xe8503a, 60), -1.37, 1.47, 0.36, d);
    // desk lamp
    cyl(0.14, 0.16, 0.05, mat(0xffc82a, 70), -1.32, 1.38, -0.2, d);
    const stem = cyl(0.03, 0.03, 0.7, mat(0xffc82a, 70), -1.32, 1.73, -0.2, d, 8); stem.rotation.z = 0.15;
    const shade = cyl(0.08, 0.2, 0.22, mat(0xffc82a, 70), -1.36, 2.1, -0.16, d); shade.rotation.z = -0.5;
  }

  _head(skin, hair, girl, phones) {
    const head = new THREE.Group();
    ball(0.42, skin, 0, 0, 0, head);
    const top = ball(0.45, hair, 0, 0.09, -0.07, head); top.scale.set(1, 0.92, 0.98);
    for (let i = 0; i < 9; i++) ball(0.13, hair, -0.3 + (i % 5) * 0.15, 0.36 - Math.abs((i % 5) - 2) * 0.04 + (i > 4 ? 0.07 : 0), 0.2 - (i > 4 ? 0.2 : 0), head);
    if (girl) {
      for (const k of [-1, 1]) { const lock = ball(0.2, hair, k * 0.38, -0.25, -0.1, head); lock.scale.set(0.8, 1.9, 0.9); }
      for (const k of [-1, 1]) { const bow = ball(0.11, mat(0xff5a9a, 50), 0.2 + k * 0.1, 0.5, 0.08, head); bow.scale.set(1.3, 0.8, 0.6); }
    }
    for (const k of [-1, 1]) {
      const e = ball(0.085, mat(0xffffff, 60), k * 0.15, 0.02, 0.37, head); e.scale.z = 0.6;
      ball(0.048, mat(0x2a1a10, 90), k * 0.15, 0.015, 0.43, head);
      const brow = box(0.14, 0.035, 0.03, hair, k * 0.15, 0.15, 0.4, head); brow.rotation.z = -k * 0.08;
      const cheek = ball(0.07, mat(0xf08a7a), k * 0.26, -0.11, 0.33, head); cheek.scale.z = 0.35;
    }
    ball(0.06, skin, 0, -0.07, 0.43, head);
    const mouth = mesh(new THREE.TorusGeometry(0.1, 0.025, 8, 14, Math.PI), mat(0x9a3a30), 0, -0.16, 0.39, head); mouth.rotation.z = Math.PI;
    if (phones) {
      const band = mesh(new THREE.TorusGeometry(0.49, 0.045, 8, 24, Math.PI), mat(0x20c0b0, 60), 0, 0.06, -0.02, head); band.rotation.z = 0;
      for (const k of [-1, 1]) { const cup = cyl(0.15, 0.15, 0.13, mat(0x20c0b0, 60), k * 0.47, 0, 0, head); cup.rotation.z = Math.PI / 2; }
    }
    return { head, mouth };
  }

  _person(girl) {
    const p = new THREE.Group(); p.position.set(1.55, 0, 0.75); p.rotation.y = -0.6; this.room.add(p);
    const skin = mat(0xe8b088, 18), hair = mat(girl ? 0x2a1810 : 0x4a2a18, 30), shirt = mat(girl ? 0x8a4ac8 : 0x1a9a70, 16), jeans = mat(0x3a5a9a), shoe = mat(0xf4f4f8, 40);
    // chair
    const seat = mat(0x2a3048, 40);
    box(0.95, 0.14, 0.85, seat, 0, 0.78, 0, p);
    box(0.85, 1.1, 0.14, seat, 0, 1.4, -0.46, p);
    cyl(0.07, 0.07, 0.7, mat(0x8a90a0, 90), 0, 0.38, 0, p, 8);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const leg = box(0.55, 0.06, 0.09, mat(0x3a3e50, 60), Math.cos(a) * 0.26, 0.08, Math.sin(a) * 0.26, p); leg.rotation.y = -a; }
    for (const k of [-1, 1]) {
      const thigh = cyl(0.15, 0.14, 0.62, jeans, k * 0.2, 0.93, 0.28, p, 12); thigh.rotation.x = Math.PI / 2;
      cyl(0.13, 0.11, 0.7, jeans, k * 0.2, 0.58, 0.6, p, 12);
      const s = ball(0.15, shoe, k * 0.2, 0.19, 0.7, p); s.scale.set(1, 0.7, 1.6);
    }
    const body = new THREE.Group(); body.position.set(0, 0.92, 0); p.add(body);
    const chest = cyl(0.3, 0.37, 0.72, shirt, 0, 0.4, 0, body, 18); chest.scale.z = 0.75;
    ball(0.3, shirt, 0, 0.74, 0, body).scale.set(1, 0.6, 0.76);
    cyl(0.1, 0.11, 0.14, skin, 0, 0.92, 0, body, 10);
    const { head, mouth } = this._head(skin, hair, girl, true);
    head.position.set(0, 1.32, 0.02); body.add(head);
    const arms = [-1, 1].map((k) => {
      const a = new THREE.Group(); a.position.set(k * 0.34, 0.68, 0); body.add(a);
      cyl(0.11, 0.09, 0.45, shirt, 0, -0.2, 0.02, a, 10);
      const fore = new THREE.Group(); fore.position.set(0, -0.42, 0.02); a.add(fore);
      const f = cyl(0.085, 0.075, 0.5, shirt, 0, 0, 0.24, fore, 10); f.rotation.x = Math.PI / 2;
      ball(0.095, skin, 0, 0, 0.54, fore);
      return { a, fore, k };
    });
    this.me = { p, body, head, mouth, arms };
  }

  _boss() {
    const g = new THREE.Group(); this.room.add(g);
    const skin = mat(0xd89a74, 18), hair = mat(0x241410, 30), suit = mat(0x2a2e6a, 30);
    for (const k of [-1, 1]) { cyl(0.11, 0.09, 0.85, mat(0x20243a), k * 0.15, 0.45, 0, g, 10); ball(0.12, mat(0xd83a4a, 60), k * 0.15, 0.07, 0.07, g).scale.set(1, 0.6, 1.5); }
    const t = cyl(0.27, 0.34, 0.95, suit, 0, 1.33, 0, g); t.scale.z = 0.72;
    box(0.14, 0.4, 0.04, mat(0xffffff), 0, 1.6, 0.21, g);
    for (const k of [-1, 1]) { const a = cyl(0.09, 0.08, 0.75, suit, k * 0.36, 1.35, 0.04, g, 10); a.rotation.z = k * 0.16; ball(0.09, skin, k * 0.43, 0.95, 0.04, g); }
    const { head } = this._head(skin, hair, false, false);
    head.position.set(0, 2.2, 0);
    ball(0.24, hair, 0, 0.45, -0.18, head);
    for (const k of [-1, 1]) mesh(new THREE.TorusGeometry(0.11, 0.018, 8, 18), mat(0xffc81e, 100), k * 0.15, 0.02, 0.45, head);
    g.add(head);
    return g;
  }

  /** What the monitors show: 'idle' | 'gen' | 'photo' | 'video' | 'game' | 'slop', optionally with a finished picture. */
  screen(state, img) {
    this.scr = state; this.scrImg = img || null; this.scrT = 0;
    this._paint();
  }

  _paint() {
    const g = this.screenCv.getContext('2d'), W = 256, H = 160, s = this.scr, t = this.scrT || 0;
    g.fillStyle = '#101a48'; g.fillRect(0, 0, W, H);
    if (this.scrImg && s !== 'gen') { g.drawImage(this.scrImg, 0, 0, W, H); }
    else if (s === 'gen') {
      g.fillStyle = '#ffffff22'; g.fillRect(28, 70, 200, 20);
      g.fillStyle = '#2ad05a'; g.fillRect(28, 70, Math.min(1, t / 0.65) * 200, 20);
      for (let i = 0; i < 12; i++) { g.fillStyle = ['#ffe04a', '#ff6a9a', '#6ad8ff'][i % 3]; g.fillRect((rnd(i) * W + t * 90) % W, rnd(i + 5) * H, 7, 7); }
    } else if (s === 'photo') {
      g.fillStyle = '#8ad0ff'; g.fillRect(0, 0, W, H); g.fillStyle = '#ffe04a'; g.beginPath(); g.arc(200, 40, 22, 0, 7); g.fill();
      g.fillStyle = '#e8b050'; g.beginPath(); g.moveTo(30, 130); g.lineTo(100, 45); g.lineTo(170, 130); g.fill(); g.fillStyle = '#4ab060'; g.fillRect(0, 126, W, 34);
    } else if (s === 'video') {
      g.fillStyle = '#e8507a'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(102, 45); g.lineTo(170, 80); g.lineTo(102, 115); g.fill(); g.fillRect(16, 140, 180, 7);
    } else if (s === 'game') {
      g.fillStyle = '#3a2a7a'; g.fillRect(0, 0, W, H); g.fillStyle = '#4ad06a'; g.fillRect(0, 124, W, 36);
      g.fillStyle = '#ffb02a'; g.fillRect(60, 92, 30, 32); for (let i = 0; i < 4; i++) { g.fillStyle = '#ffe04a'; g.beginPath(); g.arc(110 + i * 34, 80 - (i % 2) * 22, 9, 0, 7); g.fill(); }
    } else if (s === 'slop') {
      g.fillStyle = '#b8b0a0'; g.fillRect(0, 0, W, H); g.strokeStyle = '#4a4038'; g.lineWidth = 8;
      for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(30 + rnd(i) * 200, 20 + rnd(i + 8) * 120, 10 + rnd(i + 2) * 30, i, i + 4); g.stroke(); }
    } else {
      // idle: a little editor with blinking lines of work
      g.fillStyle = '#2a3cc8'; g.fillRect(0, 0, W, 22);
      for (let i = 0; i < 7; i++) { g.fillStyle = ['#6ad8ff', '#ffe04a', '#ff9ac0', '#8af0a0'][i % 4]; g.fillRect(16 + (i % 3) * 14, 36 + i * 17, 60 + ((i * 47 + Math.floor(t * 4) * 23) % 130), 8); }
    }
    this.screenTex.needsUpdate = true;
  }

  /** A burst of typing; then the result makes them cheer or slump. */
  type() { this.typeT = 0.65; this.cheerT = 0; this.sadT = 0; }
  cheer() { this.cheerT = 1.1; this._burst(); }
  sad() {
    this.sadT = 1.1;
    const p = mesh(new THREE.DodecahedronGeometry(0.2, 0), mat(0xf4f4f8), 0, 0, 0, this.room);
    this.papers.push({ p, k: 0, from: new THREE.Vector3(-0.6, 2.2, 0.3) });
  }

  draw(dt) {
    if (!this.me) return;
    this.t += dt;
    const t = this.t, m = this.me;
    this.typeT = Math.max(0, this.typeT - dt); this.cheerT = Math.max(0, this.cheerT - dt); this.sadT = Math.max(0, this.sadT - dt);
    const fast = this.typeT > 0;
    for (const a of m.arms) {
      const tap = Math.sin(t * (fast ? 30 : 6) + a.k * 1.6) * (fast ? 0.16 : 0.05);
      if (this.cheerT > 0) { a.a.rotation.set(-0.15, 0, a.k * (2.5 + Math.sin(t * 14) * 0.18)); a.fore.rotation.set(-0.5, 0, 0); }
      else { a.a.rotation.set(-0.35, 0, a.k * 0.05); a.fore.rotation.set(0.25 + tap, -a.k * 0.18, 0); }
    }
    m.body.position.y = 0.92 + Math.sin(t * 2.2) * 0.012 + (this.cheerT > 0 ? Math.abs(Math.sin(t * 9)) * 0.14 : 0);
    m.head.rotation.x = this.sadT > 0 ? 0.35 : Math.sin(t * 1.4) * 0.04;
    m.head.rotation.y = this.cheerT > 0 ? 0.35 : fast ? Math.sin(t * 8) * 0.08 : 0.12 + Math.sin(t * 0.7) * 0.18;
    m.mouth.rotation.z = this.sadT > 0 ? 0 : Math.PI;
    this.bossK += ((this.bossOn ? 1 : 0) - this.bossK) * Math.min(1, dt * 4);
    this.boss.visible = this.bossK > 0.02;
    this.boss.position.set(-5 + this.bossK * 2.55 + 0.1, Math.abs(Math.sin(t * 9)) * 0.05 * (1 - this.bossK), 0.2);
    this.boss.rotation.y = 0.5;
    for (let i = this.papers.length - 1; i >= 0; i--) {
      const q = this.papers[i];
      q.k += dt * 1.5;
      q.p.position.lerpVectors(q.from, this.binPos, Math.min(1, q.k));
      q.p.position.y += Math.sin(Math.min(1, q.k) * Math.PI) * 1.2;
      q.p.rotation.x += dt * 9; q.p.rotation.z += dt * 7;
      if (q.k >= 1) { this.room.remove(q.p); q.p.geometry.dispose(); q.p.material.dispose(); this.papers.splice(i, 1); }
    }
    for (let i = this.pops.length - 1; i >= 0; i--) {
      const q = this.pops[i];
      q.k += dt; q.v.y -= 6 * dt; q.o.position.addScaledVector(q.v, dt);
      q.o.rotation.x += dt * 7; q.o.rotation.y += dt * 4;
      q.o.scale.setScalar(Math.min(1, (1.1 - q.k) * 3));
      if (q.k >= 1.1) { this.room.remove(q.o); q.o.geometry.dispose(); this.pops.splice(i, 1); }
    }
    for (let i = 0; i < (this.bulbs?.length || 0); i++) this.bulbs[i].scale.setScalar(1 + Math.sin(t * 2.4 + i * 1.3) * 0.22);
    if (this.cat) this.cat.scale.y = 1 + Math.sin(t * 1.7) * 0.05;
    this.scrT += dt;
    if ((this.scr === 'idle' || this.scr === 'gen') && (this.paintT = (this.paintT || 0) + dt) > 0.08) { this.paintT = 0; this._paint(); }
    this.r.render(this.scene, this.cam);
  }

  dispose() {
    this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    this.screenTex.dispose();
    this.r.dispose();
    try { this.r.forceContextLoss(); } catch (_) { /* fine */ }
  }
}
