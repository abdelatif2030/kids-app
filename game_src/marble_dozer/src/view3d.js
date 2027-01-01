// «جرّافة الكرات» drawn in 3D: a long toy yard in one of twelve worlds, the bulldozer and its child driver, glossy marbles,
// colour pits, marble bridges, giant balls, and the hoopoe foreman cheering. It only draws: the rules stay in sim.js.
// World: x = sim.x - 30, z = sim.y - AH/2 (y is up).
import { disposeScene } from '../../cozy_kit/dispose.js';
import * as THREE from 'three';
import { AW, AH, MR, ZH, ZW, zoneTop } from './sim.js';
import { THEMES } from './themes.js';
import { mat, glowMat, mesh, box, cyl, ball, cone, tex, rnd, kid, cat, hoopoe, bulldozer, barrier, bumper, pin, bigBall, snowman, scenery } from './models.js';
import { makeCine } from '../../cozy_kit/cine.js';
import { bakeStatic } from '../../cozy_kit/merge_static.js';

export { THEMES };
export const RING = [0x2a8ae8, 0xe8323a, 0xf0b010, 0x2fa85a, 0x8a4ad8];
const BALL = [0x2f9bff, 0xff3a4e, 0xffc814, 0x28c254, 0xa458ff];
const X = (x) => x - AW / 2;
const Z = (y) => y - AH / 2;
const CAP = 460;

/** The floor of one zone, painted on a canvas (6 pixels a unit). */
function floorTex(th, k) {
  return tex(360, 480, (g, w, h) => {
    const base = th.zone[k];
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    const blot = (n, a, b, r0, r1) => { for (let i = 0; i < n; i++) dot(rnd(i + k) * w, rnd(i + 9) * h, r0 + rnd(i + 3) * r1, i % 2 ? a : b); };
    const s = th.style;
    if (s === 'gravel' || s === 'sand' || s === 'field' || s === 'leaves') blot(70, 'rgba(255,240,210,.08)', 'rgba(90,50,20,.08)', 12, 34);
    if (s === 'gravel') for (let i = 0; i < 900; i++) { const x = rnd(i + 1) * w, y = rnd(i + 7) * h, r = 0.6 + rnd(i + 13) ** 4 * 4; dot(x + r * 0.4, y + r * 0.5, r, 'rgba(60,35,15,.25)'); dot(x, y, r, i % 3 ? 'rgba(255,238,205,.5)' : 'rgba(120,90,60,.45)'); }
    else if (s === 'sand') { g.strokeStyle = 'rgba(160,110,50,.18)'; g.lineWidth = 3; for (let y = 10; y < h; y += 26) { g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, y + Math.sin(x * 0.045 + y) * 6); g.stroke(); } for (let i = 0; i < 26; i++) dot(rnd(i + 4) * w, rnd(i + 8) * h, 3, i % 2 ? '#fff' : '#ffb0b8'); }
    else if (s === 'field') { for (let x = 6; x < w; x += 30) { g.fillStyle = 'rgba(90,50,10,.16)'; g.fillRect(x, 0, 11, h); for (let y = (x % 60) / 3; y < h; y += 22) { dot(x + 22, y, 3.5, '#7ab83a'); dot(x + 25, y - 3, 2.5, '#9ad84a'); } } }
    else if (s === 'leaves') for (let i = 0; i < 260; i++) { g.save(); g.translate(rnd(i) * w, rnd(i + 5) * h); g.rotate(rnd(i + 11) * 6); g.fillStyle = ['rgba(60,140,50,.6)', 'rgba(110,170,60,.55)', 'rgba(210,140,40,.4)'][i % 3]; g.beginPath(); g.ellipse(0, 0, 3 + rnd(i + 2) * 7, 3, 0, 0, 7); g.fill(); g.restore(); }
    else if (s === 'salt') { g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; for (let i = 0; i < 90; i++) { let x = rnd(i) * w, y = rnd(i + 31) * h; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 5; j++) { x += (rnd(i * 7 + j) - 0.5) * 60; y += (rnd(i * 5 + j + 2) - 0.5) * 60; g.lineTo(x, y); } g.stroke(); } }
    else if (s === 'tiles') { for (let y = 0; y < h; y += 40) for (let x = 0; x < w; x += 40) { if (((x + y) / 40) % 2) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x, y, 40, 40); } g.strokeStyle = 'rgba(200,90,140,.18)'; g.strokeRect(x + 1, y + 1, 38, 38); } for (let i = 0; i < 120; i++) { g.save(); g.translate(rnd(i) * w, rnd(i + 5) * h); g.rotate(rnd(i + 11) * 6); g.fillStyle = ['#ff5a9a', '#3ac0ff', '#ffd23a', '#6ad86a'][i % 4]; g.fillRect(-5, -1.6, 10, 3.2); g.restore(); } }
    else if (s === 'snow') { blot(60, 'rgba(255,255,255,.6)', 'rgba(110,160,220,.1)', 12, 30); for (let i = 0; i < 300; i++) dot(rnd(i + 2) * w, rnd(i + 6) * h, 1.3, '#fff'); }
    else if (s === 'neon') { g.strokeStyle = ['#28f0ff', '#ff3ad0', '#7aff70'][k]; g.globalAlpha = 0.35; g.lineWidth = 2; for (let x = 0; x <= w; x += 36) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 36) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.globalAlpha = 0.9; for (let i = 0; i < 40; i++) dot(Math.round(rnd(i) * 10) * 36, Math.round(rnd(i + 7) * 13) * 36, 3.5, '#fff'); g.globalAlpha = 1; }
    else if (s === 'basalt') { g.strokeStyle = 'rgba(30,14,16,.5)'; g.lineWidth = 3; for (let y = 0; y < h; y += 34) for (let x = (y / 34) % 2 ? -20 : 0; x < w; x += 44) { g.beginPath(); for (let i = 0; i < 7; i++) g.lineTo(x + 22 + Math.cos(i * 1.047) * 24, y + 17 + Math.sin(i * 1.047) * 20); g.stroke(); } for (let i = 0; i < 40; i++) dot(rnd(i) * w, rnd(i + 3) * h, 2, '#ff8a2a'); }
    else if (s === 'moon') { blot(50, 'rgba(255,255,255,.14)', 'rgba(40,40,80,.12)', 6, 24); for (let i = 0; i < 24; i++) { const x = rnd(i + 40) * w, y = rnd(i + 70) * h, r = 7 + rnd(i) * 20; dot(x, y + 2, r, 'rgba(255,255,255,.35)'); dot(x, y - 1, r, 'rgba(70,72,110,.4)'); dot(x, y + 2, r * 0.75, 'rgba(100,102,140,.35)'); } }
    else if (s === 'wood') { for (let x = 0; x < w; x += 45) { g.fillStyle = x % 90 ? 'rgba(255,220,170,.22)' : 'rgba(120,60,20,.12)'; g.fillRect(x, 0, 45, h); g.fillStyle = 'rgba(110,60,20,.4)'; g.fillRect(x, 0, 2, h); for (let y = (x * 7) % 130; y < h; y += 130) g.fillRect(x, y, 45, 2); g.strokeStyle = 'rgba(140,80,30,.22)'; for (let i = 0; i < 4; i++) { g.beginPath(); for (let y = 0; y <= h; y += 20) g.lineTo(x + 8 + i * 10 + Math.sin(y * 0.03 + i + x) * 3, y); g.stroke(); } } }
    else if (s === 'stone') { for (let y = 0; y < h; y += 48) for (let x = (y / 48) % 2 ? -36 : 0; x < w; x += 72) { g.fillStyle = `rgba(${rnd(x + y) > 0.5 ? '255,240,200' : '140,90,30'},.14)`; g.fillRect(x + 2, y + 2, 68, 44); g.strokeStyle = 'rgba(130,85,30,.45)'; g.lineWidth = 3; g.strokeRect(x, y, 72, 48); } g.strokeStyle = 'rgba(26,138,160,.55)'; g.lineWidth = 9; g.strokeRect(14, 14, w - 28, h - 28); }
    // painted lane arrows that lead up the yard, and the zone's number
    g.fillStyle = th.night ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.3)';
    for (const y of [h - 60, h - 190]) { g.beginPath(); g.moveTo(w / 2, y - 24); g.lineTo(w / 2 + 30, y + 12); g.lineTo(w / 2 + 13, y + 12); g.lineTo(w / 2 + 13, y + 34); g.lineTo(w / 2 - 13, y + 34); g.lineTo(w / 2 - 13, y + 12); g.lineTo(w / 2 - 30, y + 12); g.fill(); }
    g.lineWidth = 5; g.strokeStyle = 'rgba(255,255,255,.35)'; g.strokeRect(5, 5, w - 10, h - 10);
  });
}

function marbleKit(kind) {
  let geo = new THREE.SphereGeometry(MR, 14, 10);
  const p = { shininess: 130, specular: 0xffffff };
  const stripes = (draw) => tex(128, 64, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 64); draw(g); });
  if (kind === 'candy') p.map = stripes((g) => { g.fillStyle = '#b8b8c0'; for (let x = -64; x < 128; x += 32) { g.beginPath(); g.moveTo(x, 64); g.lineTo(x + 48, 0); g.lineTo(x + 62, 0); g.lineTo(x + 14, 64); g.fill(); } });
  else if (kind === 'stripe') p.map = stripes((g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#9a9aa4'; g.fillRect(0, 24, 128, 5); g.fillRect(0, 37, 128, 5); });
  else if (kind === 'rock') { geo = new THREE.DodecahedronGeometry(MR * 1.08, 0); p.shininess = 20; p.flatShading = true; p.emissive = 0x2a0a04; }
  else if (kind === 'crystal') { geo = new THREE.IcosahedronGeometry(MR * 1.1, 0); p.flatShading = true; p.emissive = 0x14142a; }
  else if (kind === 'gem') { geo = new THREE.OctahedronGeometry(MR * 1.3, 0); p.flatShading = true; p.emissive = 0x1a1008; }
  else if (kind === 'pearl') { p.shininess = 60; p.emissive = 0x161616; }
  if (kind === 'glow') return { geo, material: new THREE.MeshBasicMaterial({ toneMapped: false }), boost: 1.25 };
  return { geo, material: new THREE.MeshPhongMaterial(p), boost: 1 };
}

const puffTex = () => tex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });

export class View {
  constructor(canvas, { girl = false } = {}) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.r.shadowMap.enabled = true;
    this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.cine = makeCine(this.r, { lite: true, strength: 0.34, exposure: 1.02, saturation: 1.16, vignette: 0.22, rays: 0, threshold: 1.05 });
    this.cam = new THREE.PerspectiveCamera(32, 1, 4, 1200);
    this.scene = new THREE.Scene();
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x886650, 1.2);
    this.sun = new THREE.DirectionalLight(0xfff0d0, 2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    Object.assign(this.sun.shadow.camera, { left: -52, right: 52, top: 60, bottom: -60, near: 10, far: 240 });
    this.sun.shadow.bias = -0.0008; this.sun.shadow.normalBias = 0.05;
    this.lamp = new THREE.PointLight(0xfff0c0, 0, 34, 1.2);
    this.scene.add(this.hemi, this.sun, this.sun.target, this.lamp);
    this.world = new THREE.Group(); this.scene.add(this.world);
    this.dozer = bulldozer({ driver: kid(girl) }); this.dozer.scale.y = 1.15; this.scene.add(this.dozer);
    this.rival = bulldozer({ paint: 0x22c0a8, blade: 0x14a890, driver: cat() }); this.rival.scale.y = 1.15; this.scene.add(this.rival);
    this.bird = hoopoe(); this.bird.scale.setScalar(1.9); this.scene.add(this.bird);
    this.dummy = new THREE.Object3D();
    this.tint = new THREE.Color();
    const puff = puffTex();
    this.dust = Array.from({ length: 110 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; this.scene.add(s); return { s, k: 1 }; });
    this.dustI = 0;
    const star = tex(64, 64, (g) => { g.translate(32, 32); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 13 : 30; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); });
    this.bits = Array.from({ length: 140 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: i % 2 ? star : null, transparent: true, depthWrite: false })); s.visible = false; this.scene.add(s); return { s, k: 1 }; });
    this.bitI = 0;
    const tread = tex(64, 32, (g) => { g.fillStyle = 'rgba(40,20,20,.55)'; for (let x = 4; x < 64; x += 14) g.fillRect(x, 2, 7, 28); });
    const tg = new THREE.PlaneGeometry(1.9, 1.3); tg.rotateX(-Math.PI / 2);
    this.marks = Array.from({ length: 130 }, () => { const m = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ map: tread, transparent: true, depthWrite: false, opacity: 0 })); this.scene.add(m); return m; });
    this.markI = 0; this.markAt = null;
    // the arrow that shows where to go when a child seems lost
    this.arrow = new THREE.Group();
    const am = glowMat(0xffe23a, 1.3);
    const tip = cone(2, 3, am, 0, 0, 0, this.arrow, 14); tip.rotation.x = Math.PI; tip.castShadow = false;
    cyl(0.75, 0.75, 2.6, am, 0, 2.7, 0, this.arrow).castShadow = false;
    this.arrow.visible = false; this.scene.add(this.arrow);
    this.w = 1; this.h = 1; this.rot = false; this.cheer = 0; this.shake = 0;
    this.look = new THREE.Vector3(0, 0, AH / 2 - 30);
  }

  resize(w, h, dpr, rot, topPx) {
    this.w = w; this.h = h; this.rot = rot;
    this.r.setPixelRatio(dpr);
    this.r.setSize(w, h, false);
    const cam = this.cam;
    cam.aspect = w / h;
    const tilt = (rot ? 58 : 60) * (Math.PI / 180);
    this.dir = rot ? new THREE.Vector3(Math.cos(tilt), Math.sin(tilt), 0) : new THREE.Vector3(0, Math.sin(tilt), Math.cos(tilt));
    const t = Math.tan((cam.fov / 2) * (Math.PI / 180));
    const free = Math.max(0.5, (h - topPx) / h);
    // upright: the yard's width fills the screen; sideways: its width fits under the top bar
    this.dist = rot ? 31 / (t * free) : Math.max(27.5 / (t * cam.aspect), 30 / t);
    // move the middle of the picture down, under the top bar
    cam.setViewOffset(w, h, 0, -topPx / 2, w, h);
    cam.updateProjectionMatrix();
  }

  project(x, y, up = 2) {
    const v = new THREE.Vector3(X(x), up, Z(y)).project(this.cam);
    return [(v.x * 0.5 + 0.5) * this.w, (-v.y * 0.5 + 0.5) * this.h];
  }

  _clearWorld() {
    disposeScene(this.world);
    this.world.clear();
    for (const d of this.dust) { d.k = 1; d.s.visible = false; }
    for (const d of this.bits) { d.k = 1; d.s.visible = false; }
    for (const m of this.marks) m.material.opacity = 0;
  }

  /** Build the whole three-zone yard for a game. */
  build(gm) {
    this._clearWorld();
    const th = (this.th = THEMES[(gm.n - 1) % THEMES.length]);
    const w = this.world;
    this.scene.background = new THREE.Color(th.ground);
    this.scene.fog = new THREE.Fog(new THREE.Color(th.ground), this.dist + 70, this.dist + 260);
    this.hemi.color.set(th.sky); this.hemi.groundColor.set(th.low); this.hemi.intensity = th.hemi * 0.72;
    this.sun.color.set(th.sun); this.sun.intensity = th.power * 1.12;
    this.lamp.intensity = th.night ? 60 : 0;
    const still = new THREE.Group();
    const flat = (wx, wz, m, x, y, z, parent = w) => { const q = mesh(new THREE.PlaneGeometry(wx, wz), m, x, y, z, parent); q.rotation.x = -Math.PI / 2; q.castShadow = false; return q; };
    this.flat = flat;
    const groundTex = tex(256, 256, (g) => { g.fillStyle = th.ground; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.07)'; g.beginPath(); g.arc(rnd(i) * 256, rnd(i + 5) * 256, 2 + rnd(i + 2) * 8, 0, 7); g.fill(); } }, [14, 18]);
    flat(620, 760, new THREE.MeshPhongMaterial({ map: groundTex, shininess: 3 }), 0, -0.3, 0);
    for (let k = 0; k < 3; k++) flat(ZW, ZH, new THREE.MeshPhongMaterial({ map: floorTex(th, k), shininess: th.style === 'neon' || th.style === 'tiles' ? 50 : 6 }), 0, 0, Z(zoneTop(k) + ZH / 2));
    // the curb round the whole yard
    const hw = AW / 2 + 1, hh = AH / 2 + 1;
    const blocks = [th.wall[0], th.wall[1]].map((c) => (th.night ? glowMat(c, 1.1) : mat(c, 40)));
    for (const [x1, z1, x2, z2] of [[-hw, -hh, hw, -hh], [-hw, hh, hw, hh], [-hw, -hh, -hw, hh], [hw, -hh, hw, hh]]) {
      const len = Math.hypot(x2 - x1, z2 - z1), count = Math.round(len / 6);
      for (let i = 0; i < count; i++) {
        const f = (i + 0.5) / count;
        const b = box(len / count - 0.25, 1.5, 1.8, blocks[i % 2], x1 + (x2 - x1) * f, 0.75, z1 + (z2 - z1) * f, still);
        b.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      }
    }
    still.add(scenery(th, hw, hh, gm.n));
    // sky over the moon: a blue earth hanging by the yard
    if (th.props === 'moon') { const e = ball(13, mat(0x2a7ae8, 40, { emissive: 0x0a2a5a }), 58, 6, -AH / 2 + 40, still, 24); for (let i = 0; i < 9; i++) ball(4, mat(0x3ab86a, 10), e.position.x + Math.cos(i * 2.3) * 9.8, 6 + Math.sin(i * 1.7) * 8, e.position.z + Math.sin(i * 2.3) * 9.8, still, 10); }
    bakeStatic(still, { cell: 60 });
    w.add(still);

    this.zoneViews = gm.zones.map((zn) => this._buildZone(gm, zn, th));
    this.barriers = gm.barriers.map((b) => this._buildGate(b, th));
    this.wallViews = gm.walls.filter((wl) => wl.barrier === undefined).map((wl) => {
      const len = Math.hypot(wl.x2 - wl.x1, wl.y2 - wl.y1);
      const m = barrier(len, wl.funnel ? 'funnel' : wl.move ? 'move' : 'plain', th);
      m.position.set(X((wl.x1 + wl.x2) / 2), 0, Z((wl.y1 + wl.y2) / 2));
      m.rotation.y = -Math.atan2(wl.y2 - wl.y1, wl.x2 - wl.x1);
      w.add(m);
      return { wl, m, sink: 0 };
    });
    // marbles, and the ones lying in bridges
    const kit = marbleKit(th.marble);
    this.kit = kit;
    const inst = (count) => { const m = new THREE.InstancedMesh(kit.geo, kit.material, count); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; m.setColorAt(0, this.tint.setHex(BALL[0])); m.count = 0; w.add(m); return m; };
    this.balls = inst(CAP);
    this.filled = inst(260);
    this.filledList = [];
    this._makeAir(th);
    // the foreman and the camera start at the far end and fly down to the dozer
    this.birdZone = 0;
    this._placeBird(gm, 0, true);
    this.look.set(0, 0, -AH / 2 + 40);
    this.intro = 2.6;
    this.markAt = null;
    this.cheer = 0;
  }

  _buildGate(b, th) {
    const g = new THREE.Group(); g.position.set(0, 0, Z(b.y1));
    const post = mat(th.wall[1], 60), arm = mat(th.wall[0], 60);
    for (const s of [-1, 1]) { box(2.4, 6.5, 2.4, post, s * (AW / 2 + 1), 3.2, 0, g); ball(1.3, glowMat(0xffe04a, 1.3), s * (AW / 2 + 1), 7.4, 0, g); }
    const leaf = new THREE.Group(); g.add(leaf);
    for (const y of [1, 2.9]) box(AW, 0.8, 0.8, arm, 0, y, 0, leaf);
    for (let x = -AW / 2 + 2; x < AW / 2; x += 4) box(0.7, 3.8, 0.7, post, x, 1.9, 0, leaf);
    box(9, 3.2, 1, mat(0xffd23a, 60), 0, 2.2, 0.2, leaf);
    mesh(new THREE.TorusGeometry(0.75, 0.22, 8, 18, Math.PI), mat(0x5a4a2a, 60), 0, 2.4, 0.9, leaf);
    box(2.1, 1.5, 0.3, mat(0x7a5a2a, 60), 0, 1.7, 0.85, leaf);
    this.world.add(g);
    return { b, g, leaf, k: 0 };
  }

  _buildZone(gm, zn, th) {
    const w = this.world, flat = this.flat;
    const V = { zn, pits: [], ditches: [], balls: [], pins: [], gems: [], bumpers: [], belts: [], fans: [], rings: [], drifts: null };
    const pitView = (h, isRival) => {
      const sides = [40, 3, 5, 4, 4][h.c], turn = h.c === 3 ? Math.PI / 4 : 0;
      const g = new THREE.Group(); g.position.set(X(h.x), 0, Z(h.y)); w.add(g);
      const rimR = h.r * (h.c === 3 ? 1.25 : 1.12);
      const lay = (o) => { o.rotation.set(-Math.PI / 2, 0, turn + Math.PI / 2); o.castShadow = false; return o; };
      lay(mesh(new THREE.CircleGeometry(rimR, sides), new THREE.MeshBasicMaterial({ color: 0x160a1a }), 0, 0.07, 0, g));
      lay(mesh(new THREE.TorusGeometry(rimR, 0.72, 8, sides), mat(RING[h.c], 80), 0, 0.35, 0, g));
      const glow = lay(mesh(new THREE.RingGeometry(rimR * 0.72, rimR * 0.86, sides), new THREE.MeshBasicMaterial({ color: RING[h.c], transparent: true, opacity: 0.8, depthWrite: false }), 0, 0.1, 0, g));
      const heap = lay(mesh(new THREE.CircleGeometry(rimR * 0.68, sides), mat(BALL[h.c], 100), 0, 0.12, 0, g));
      // a flag that shoots up when the pit is full
      const flag = new THREE.Group(); flag.position.set(rimR + 0.6, 0, -rimR * 0.4); g.add(flag);
      cyl(0.18, 0.18, 7, mat(0xffffff, 60), 0, 3.5, 0, flag, 8);
      box(3.4, 2, 0.15, mat(RING[h.c], 40), 1.75, 5.9, 0, flag);
      ball(0.4, mat(0xffd23a, 90), 0, 7.2, 0, flag, 8);
      flag.scale.setScalar(0.001);
      if (isRival) { const sign = ball(0.9, mat(0x9a9aaa), -rimR - 1.4, 1, 0, g); for (const s of [-1, 1]) cone(0.4, 0.7, mat(0x9a9aaa), sign.position.x + s * 0.55, 1.9, 0, g, 4); }
      return { h, g, glow, heap, flag, up: 0 };
    };
    V.pits = zn.pits.map((h) => pitView(h, false));
    if (zn.rival) V.pits.push(pitView(zn.rival, true));
    for (const d of zn.ditches) {
      const lava = th.props === 'volcano', sea = th.props === 'shore' || th.props === 'salt';
      const cx = X(d.x + d.w / 2), cz = Z(d.y + d.h / 2);
      const deep = flat(d.w, d.h, lava ? new THREE.MeshBasicMaterial({ map: tex(128, 32, (g, a, b) => { g.fillStyle = '#ff5a0a'; g.fillRect(0, 0, a, b); for (let i = 0; i < 30; i++) { g.fillStyle = i % 2 ? '#ffb020' : '#c82a0a'; g.beginPath(); g.arc(rnd(i) * a, rnd(i + 2) * b, 2 + rnd(i + 4) * 7, 0, 7); g.fill(); } }, [2, 1]) }) : sea ? mat(0x1a9ac8, 140, { emissive: 0x06384a }) : new THREE.MeshBasicMaterial({ color: th.night ? 0x05030f : 0x2a1612 }), cx, 0.08, cz);
      for (const s of [-1, 1]) box(d.w, 0.5, 0.8, mat(0x5a3a2a, 8), cx, 0.25, cz + s * (d.h / 2), w);
      const planks = new THREE.Group(); planks.position.set(cx, 0, cz); w.add(planks);
      for (let x = -d.w / 2 + 2; x < d.w / 2; x += 4) for (const s of [0]) { const p = box(3.6, 0.45, d.h + 1.2, mat((x / 4) % 2 ? 0xc88a4a : 0xb87a3a, 12), x, 0.32, s, planks); p.userData.at = (x + d.w / 2) / d.w; p.visible = false; }
      // a little sign: a dotted outline showing how full it is
      V.ditches.push({ d, deep, planks, bridge: 0, lava });
    }
    for (const b of zn.balls) {
      const m = bigBall(b.kind); w.add(m);
      const s = new THREE.Group(); s.position.set(X(b.sx), 0, Z(b.sy)); w.add(s);
      const rr = (b.grow || b.r) * 0.9;
      const ring = mesh(new THREE.TorusGeometry(rr, 0.6, 8, 40), glowMat(0xffd23a, 1.2), 0, 0.35, 0, s); ring.rotation.x = Math.PI / 2;
      flat(rr * 1.9, rr * 1.9, new THREE.MeshBasicMaterial({ map: tex(128, 128, (g) => { g.strokeStyle = '#fff'; g.lineWidth = 10; g.setLineDash([18, 12]); g.beginPath(); g.arc(64, 64, 48, 0, 7); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 11 : 26; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.fill(); }), transparent: true, depthWrite: false }), 0, 0.12, 0, s);
      if (b.kind === 'snow') { const man = snowman(); man.position.set(X(b.sx) + rr + 3.2, 0, Z(b.sy) - 2); man.scale.setScalar(0.72); w.add(man); }
      V.balls.push({ b, m, ring });
    }
    V.pins = zn.pins.map((p) => { const m = pin(p.kind); m.position.set(X(p.x), 0, Z(p.y)); w.add(m); return { p, m }; });
    V.gems = zn.gems.map((p, i) => { const m = new THREE.Group(); m.position.set(X(p.x), 2.4, Z(p.y)); w.add(m); mesh(new THREE.OctahedronGeometry(1.15), mat(i % 2 ? 0xff4ac0 : 0x3affd0, 140, { emissive: i % 2 ? 0x8a1060 : 0x0a7a60, flatShading: true }), 0, 0, 0, m).scale.y = 1.4; return { p, m }; });
    V.bumpers = zn.bumpers.map((b, i) => { const m = bumper(th.bumper, b.r, i); m.position.set(X(b.x), 0, Z(b.y)); w.add(m); return { b, m, k: 1 }; });
    for (const b of zn.belts) {
      const t = tex(64, 64, (g) => { g.fillStyle = '#33333e'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#ffd23a'; g.beginPath(); g.moveTo(18, 10); g.lineTo(46, 32); g.lineTo(18, 54); g.lineTo(28, 32); g.fill(); }, [b.w / 5, 1]);
      if (b.dx < 0) { t.center.set(0.5, 0.5); t.rotation = Math.PI; }
      flat(b.w, b.h, new THREE.MeshPhongMaterial({ map: t, shininess: 20 }), X(b.x + b.w / 2), 0.14, Z(b.y + b.h / 2));
      for (const s of [0, 1]) { const roll = cyl(0.65, 0.65, b.h + 0.8, mat(0x9aa4b4, 90), X(b.x + s * b.w), 0.45, Z(b.y + b.h / 2), w, 10); roll.rotation.x = Math.PI / 2; }
      V.belts.push({ t, b });
    }
    for (const q of zn.ice) {
      const ice = flat(q.w, q.h, new THREE.MeshPhongMaterial({ map: tex(128, 128, (g) => { g.fillStyle = '#9ad8ff'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; for (let i = 0; i < 14; i++) { g.beginPath(); const x = rnd(i) * 128, y = rnd(i + 3) * 128; g.moveTo(x, y); g.lineTo(x + 18, y - 22); g.stroke(); } }), shininess: 160, specular: 0xffffff, transparent: true, opacity: 0.85 }), X(q.x + q.w / 2), 0.1, Z(q.y + q.h / 2));
      ice.receiveShadow = true;
    }
    for (const q of zn.mud) {
      flat(q.w, q.h, new THREE.MeshPhongMaterial({ map: tex(128, 128, (g) => { g.fillStyle = '#5a3a20'; g.beginPath(); g.ellipse(64, 64, 63, 60, 0, 0, 7); g.fill(); for (let i = 0; i < 24; i++) { g.fillStyle = i % 2 ? '#4a2c16' : '#74502e'; g.beginPath(); g.arc(22 + rnd(i) * 84, 22 + rnd(i + 5) * 84, 3 + rnd(i + 2) * 9, 0, 7); g.fill(); } }), shininess: 90, transparent: true, depthWrite: false }), X(q.x + q.w / 2), 0.11, Z(q.y + q.h / 2));
    }
    for (const r of zn.ramps) flat(r.w, r.h, new THREE.MeshPhongMaterial({ map: tex(128, 128, (g) => { g.fillStyle = '#8d97a8'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#ffd23a'; for (let y = 8; y < 128; y += 42) { g.beginPath(); g.moveTo(64, y); g.lineTo(112, y + 30); g.lineTo(112, y + 40); g.lineTo(64, y + 12); g.lineTo(16, y + 40); g.lineTo(16, y + 30); g.fill(); } }) }), X(r.x + r.w / 2), 0.16, Z(r.y + r.h / 2));
    for (const gt of zn.gates) {
      const len = gt.x2 - gt.x1, cx = X((gt.x1 + gt.x2) / 2), cz = Z(gt.y);
      for (const x of [gt.x1, gt.x2]) { cyl(0.55, 0.7, 6, mat(0x1ab8d8, 80), X(x), 3, cz, w, 10); ball(0.85, glowMat(0x9af0ff, 1.5), X(x), 6.4, cz, w, 10); }
      const beam = mesh(new THREE.PlaneGeometry(len, 3.2), new THREE.MeshBasicMaterial({ color: 0x6ae8ff, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }), cx, 1.8, cz, w); beam.castShadow = false;
      const sign = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(128, 80, (g) => { g.fillStyle = '#0c5a78'; g.beginPath(); g.roundRect(4, 4, 120, 72, 22); g.fill(); g.lineWidth = 6; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.font = '900 50px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`×${gt.mul}`, 64, 43); }), depthTest: false }));
      sign.scale.set(6.4, 4, 1); sign.position.set(cx, 6.5, cz); w.add(sign);
    }
    for (const p of zn.portals) {
      [[p.ax, p.ay, 0x28f0ff], [p.bx, p.by, 0xff3ad0]].forEach(([x, y, col], side) => {
        const g = new THREE.Group(); g.position.set(X(x), 0, Z(y)); w.add(g);
        const swirl = flat(p.r * 2, p.r * 2, new THREE.MeshBasicMaterial({ map: tex(128, 128, (c) => { c.translate(64, 64); c.strokeStyle = '#fff'; c.lineCap = 'round'; for (let a = 0; a < 4; a++) { c.rotate(Math.PI / 2); c.lineWidth = 9; c.beginPath(); for (let t = 0; t < 1; t += 0.05) c.lineTo(Math.cos(t * 3.4) * (6 + t * 54), Math.sin(t * 3.4) * (6 + t * 54)); c.stroke(); } }), color: col, transparent: true, depthWrite: false }), 0, 0.2, 0, g);
        const ring = mesh(new THREE.TorusGeometry(p.r, 0.55, 8, 32), glowMat(col, side ? 1.3 : 1.5), 0, 0.5, 0, g); ring.rotation.x = Math.PI / 2;
        V.rings.push({ swirl, ring, side });
      });
    }
    for (const f of zn.fans) {
      const streaks = [];
      const st = tex(64, 16, (g) => { const gr = g.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = gr; g.beginPath(); g.roundRect(0, 4, 64, 8, 4); g.fill(); });
      const sm = new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false, opacity: 0.8, side: THREE.DoubleSide, color: th.props === 'shore' ? 0xbff4ff : 0xffffff });
      const n = Math.min(22, Math.round((f.w * f.h) / 60));
      for (let i = 0; i < n; i++) streaks.push({ m: flat(5, 1, sm, 0, 0.9 + rnd(i) * 1.2, 0), x: rnd(i + 2) * f.w, y: f.y + rnd(i + 9) * f.h });
      for (const s of [f.ax < 0 ? 1 : 0, ...(f.per ? [f.ax < 0 ? 0 : 1] : [])]) {
        const fan = new THREE.Group(); fan.position.set(X(f.x + s * f.w) + (s ? 2.6 : -2.6), 0, Z(f.y + f.h / 2)); w.add(fan);
        box(1.4, 2.4, 2, mat(0x6a6a7a, 40), 0, 1.2, 0, fan);
        const rotor = new THREE.Group(); rotor.position.set(s ? -0.9 : 0.9, 3.6, 0); fan.add(rotor);
        const hoop = mesh(new THREE.TorusGeometry(2.1, 0.3, 8, 22), mat(0xe8eef8, 80), 0, 0, 0, rotor); hoop.rotation.y = Math.PI / 2;
        for (let i = 0; i < 3; i++) { const bl = box(0.2, 1.9, 0.75, mat(0x2a8ae8, 60), 0, 0, 0, rotor); bl.geometry.translate(0, 0.95, 0); bl.rotation.x = (i * Math.PI * 2) / 3; }
        V.fans.push({ f, rotor, streaks: [] });
      }
      V.fans.push({ f, rotor: null, streaks });
    }
    if (zn.drifts.length) {
      const col = th.props === 'salt' ? 0xffffff : th.props === 'snow' ? 0xf4faff : 0xe8c888;
      const geo = new THREE.IcosahedronGeometry(2.5, 1);
      const m = new THREE.InstancedMesh(geo, mat(col, 50), zn.drifts.length);
      m.receiveShadow = true; m.castShadow = true; m.frustumCulled = false; w.add(m);
      zn.drifts.forEach((p, i) => this._drift(m, i, p, 1));
      m.instanceMatrix.needsUpdate = true;
      V.drifts = { m, shown: zn.drifts.map(() => 1) };
    }
    return V;
  }

  _drift(m, i, p, k) {
    const d = this.dummy;
    d.position.set(X(p.x), 0.1, Z(p.y)); d.rotation.set(0, rnd(i) * 6, 0);
    d.scale.set(k * (0.9 + rnd(i + 3) * 0.3), k * (0.34 + rnd(i + 5) * 0.2), k * (0.9 + rnd(i + 7) * 0.3));
    d.updateMatrix(); m.setMatrixAt(i, d.matrix);
    d.scale.set(1, 1, 1); d.rotation.set(0, 0, 0);
  }

  _placeBird(gm, k, jump) {
    const top = zoneTop(k);
    const zn = gm.zones[k];
    // in the middle when the pits leave room, otherwise in a corner
    const taken = (x) => zn.pits.some((p) => Math.abs(p.x - x) < 9) || zn.balls.some((b) => Math.abs(b.sx - x) < 11) || (zn.rival && Math.abs(zn.rival.x - x) < 9) || zn.walls.some((w) => w.x1 === w.x2 && Math.abs(w.x1 - x) < 4);
    const x = [5, 55, 30, 42, 18].find((v) => !taken(v)) ?? 4;
    this.birdTo = new THREE.Vector3(X(x), 0, Z(top + 6));
    if (jump) this.bird.position.copy(this.birdTo);
    this.birdZone = k;
  }

  _makeAir(th) {
    const [kind, color] = th.air;
    const n = kind === 'snow' ? 170 : 90;
    const pos = new Float32Array(n * 3), seed = [];
    for (let i = 0; i < n; i++) seed.push([(rnd(i) - 0.5) * 76, rnd(i + 3) * 30 + 2, (rnd(i + 7) - 0.5) * 110, rnd(i + 11)]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const size = { dust: 0.35, snow: 0.8, confetti: 0.8, leaf: 0.85, firefly: 0.9, bubble: 0.9, ember: 0.7, star: 0.6 }[kind];
    const shape = tex(32, 32, (g) => { g.fillStyle = '#fff'; g.beginPath(); if (kind === 'confetti') g.rect(6, 11, 20, 10); else if (kind === 'leaf') g.ellipse(16, 16, 15, 7, 0.6, 0, 7); else g.arc(16, 16, 13, 0, 7); if (kind === 'bubble') { g.lineWidth = 3; g.strokeStyle = '#fff'; g.stroke(); } else g.fill(); });
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: kind === 'firefly' || kind === 'ember' ? new THREE.Color(color).multiplyScalar(2) : color, size, map: shape, transparent: true, depthWrite: false, opacity: kind === 'dust' ? 0.5 : 0.9, sizeAttenuation: true }));
    pts.frustumCulled = false;
    this.world.add(pts);
    this.air = { pts, seed, kind };
  }

  puff(x, y, z, o = {}) {
    const d = this.dust[this.dustI++ % this.dust.length];
    d.k = 0; d.size = o.size ?? 2; d.a = o.a ?? 0.6; d.life = o.life ?? 0.9;
    d.vx = (Math.random() - 0.5) * (o.spread ?? 3); d.vy = o.up ?? 2; d.vz = (Math.random() - 0.5) * (o.spread ?? 3);
    d.s.position.set(x, y, z); d.s.material.color.set(o.color ?? this.th.dust); d.s.visible = true;
  }

  /** Stars and confetti that fly up and fall. */
  burst(x, y, { color, n = 12, power = 14, size = 1.4 } = {}) {
    for (let i = 0; i < n; i++) {
      const b = this.bits[this.bitI++ % this.bits.length];
      const a = Math.random() * Math.PI * 2, s = Math.random() * power * 0.7;
      b.k = 0; b.life = 0.8 + Math.random() * 0.6; b.vx = Math.cos(a) * s; b.vz = Math.sin(a) * s; b.vy = power * (0.6 + Math.random() * 0.8); b.size = size * (0.6 + Math.random());
      b.s.position.set(X(x), 2, Z(y)); b.s.material.color.setHex(color ?? BALL[i % 5]).multiplyScalar(1.25); b.s.material.rotation = Math.random() * 6; b.s.visible = true;
    }
  }

  fx(e, gm) {
    if (e.type === 'score') { this.burst(e.x, e.y, { color: BALL[e.c], n: 5, power: 10 }); this.cheer = Math.max(this.cheer, 0.35); }
    else if (e.type === 'done') { this.burst(e.x, e.y, { n: 34, power: 22, size: 1.8 }); this.cheer = 2; this.shake = 0.4; }
    else if (e.type === 'fill') this.puff(X(e.x), 0.8, Z(e.y), { color: this.th.props === 'volcano' ? 0xff9a2a : this.th.props === 'shore' || this.th.props === 'salt' ? 0xd8f8ff : this.th.dust, size: 2.2, up: 4, spread: 5, life: 0.6 });
    else if (e.type === 'bridge') { for (let x = 6; x < 60; x += 12) this.burst(x, e.y, { n: 10, power: 18 }); this.cheer = 2; this.shake = 0.6; }
    else if (e.type === 'bump') { for (const V of this.zoneViews) for (const b of V.bumpers) if (Math.hypot(b.b.x - e.x, b.b.y - e.y) < 1) b.k = 0; }
    else if (e.type === 'knock') { this.burst(e.x, e.y, { color: e.kind === 'pin' ? 0xffffff : e.kind === 'urn' ? 0xffc214 : 0xd8a050, n: 7, power: 12 }); this.shake = 0.25; }
    else if (e.type === 'seat') { this.burst(e.x, e.y, { n: 44, power: 26, size: 2 }); this.cheer = 2.4; this.shake = 0.8; }
    else if (e.type === 'gem') this.burst(e.x, e.y, { color: 0x7affe0, n: 12, power: 14 });
    else if (e.type === 'sweep') this.puff(X(e.x), 1, Z(e.y), { size: 3, up: 5, spread: 9, a: 0.8, life: 0.6, color: 0xffffff });
    else if (e.type === 'warp' || e.type === 'help') this.burst(e.x, e.y, { color: e.type === 'help' ? BALL[e.c] : 0xff6ae0, n: 4, power: 8 });
    else if (e.type === 'grown') { this.burst(e.x, e.y, { color: 0xffffff, n: 20, power: 16 }); this.cheer = 1.4; }
    else if (e.type === 'zone') { this.cheer = 3; this._placeBird(gm, e.zone); }
    else if (e.type === 'won') { const top = gm.zones[gm.zi].top; for (let i = 0; i < 5; i++) this.burst(8 + i * 11, top + 20 + (i % 2) * 16, { n: 24, power: 30, size: 2 }); this.cheer = 20; }
  }

  /** Where a child should look next: the nearest thing the current job needs. */
  _goal(gm) {
    const zn = gm.zone, D = gm.dz;
    const near = (list) => list.slice().sort((a, b) => Math.hypot(a.x - D.x, a.y - D.y) - Math.hypot(b.x - D.x, b.y - D.y))[0];
    if (D.y > zn.top + ZH) return { x: 30, y: zn.top + ZH - 6 };
    const ballLeft = zn.balls.find((b) => !b.done);
    if (ballLeft) return Math.hypot(ballLeft.x - D.x, ballLeft.y - D.y) > 12 ? ballLeft : { x: ballLeft.sx, y: ballLeft.sy };
    const pit = zn.pits.find((p) => !p.done);
    const ditch = zn.ditches.find((d) => !d.done);
    if (pit || ditch) {
      const ms = gm.marbles.filter((m) => m.zone === zn.k && (!pit || m.c === pit.c));
      const m = near(ms);
      if (m && Math.hypot(m.x - D.x, m.y - D.y) > 11) return m;
      return pit || { x: 30, y: ditch.y + ditch.h / 2 };
    }
    const q = near(zn.drifts.filter((p) => !p.gone));
    if (q) return q;
    return near(zn.pins.filter((p) => !p.down));
  }

  draw(gm, t, dt, { playing = false, lost = false } = {}) {
    if (!gm || !this.zoneViews) return;
    const th = this.th;
    const D = gm.dz;
    const pose = (m, d) => { m.position.x = X(d.x); m.position.z = Z(d.y); m.rotation.y = -d.a; };
    pose(this.dozer, D);
    this.dozer.userData.anim(t, D.speed, dt);
    this.rival.visible = !!gm.rival;
    if (gm.rival) { pose(this.rival, gm.rival); this.rival.userData.anim(t, gm.rival.speed, dt); }
    const c = Math.cos(D.a), s = Math.sin(D.a);
    this._camera(gm, t, dt, playing);
    this.lamp.position.set(X(D.x) + c * 8, 7, Z(D.y) + s * 8);
    // dust, tracks, smoke
    if (D.speed > 4 && dt > 0) {
      if (Math.random() < dt * 20) this.puff(X(D.x) - c * 3 + (Math.random() - 0.5) * 3, 0.6, Z(D.y) - s * 3 + (Math.random() - 0.5) * 3, { size: 2.6, up: 1.6, a: 0.6 });
      if (!this.markAt || Math.hypot(this.markAt.x - D.x, this.markAt.y - D.y) > 1.5) {
        this.markAt = { x: D.x, y: D.y };
        for (const side of [-1, 1]) { const m = this.marks[this.markI++ % this.marks.length]; m.position.set(X(D.x) - c * 1.8 - s * side * 1.9, 0.17, Z(D.y) - s * 1.8 + c * side * 1.9); m.rotation.y = -D.a; m.material.opacity = 0.6; }
      }
    }
    for (const m of this.marks) if (m.material.opacity > 0) m.material.opacity = Math.max(0, m.material.opacity - dt * 0.14);
    if (dt > 0 && Math.random() < dt * (D.speed > 3 ? 8 : 3)) this.puff(X(D.x) + c * 1.2 - s * 0.65, 5.4, Z(D.y) + s * 1.2 + c * 0.65, { color: 0x8a8a92, size: 1.2, up: 4, spread: 1, a: 0.45 });

    // marbles
    const d = this.dummy;
    let n = 0;
    for (const m of gm.marbles) {
      if (n >= CAP) break;
      const roll = (m.x + m.y) / MR;
      d.position.set(X(m.x), MR, Z(m.y));
      if (this.th.marble !== 'glow') d.rotation.set(m.y / MR, roll * 0.3 + m.id, -m.x / MR);
      d.updateMatrix();
      this.balls.setMatrixAt(n, d.matrix);
      this.balls.setColorAt(n, this.tint.setHex(BALL[m.c]).multiplyScalar(this.kit.boost)); n++;
    }
    d.rotation.set(0, 0, 0);
    this.balls.count = n;
    this.balls.instanceMatrix.needsUpdate = true;
    if (this.balls.instanceColor) this.balls.instanceColor.needsUpdate = true;

    let fill = 0;
    for (const V of this.zoneViews) {
      for (const p of V.pits) {
        const k = Math.min(1, p.h.count / p.h.target);
        p.heap.scale.setScalar(Math.max(0.01, Math.sqrt(k)));
        p.heap.position.y = 0.1 + k * 0.5;
        p.glow.scale.setScalar(1 + (p.h.done ? 0 : Math.sin(t * 5 + p.h.x) * 0.12));
        if (p.h.done) p.up = Math.min(1, p.up + dt * 2.2);
        const u = p.up;
        p.flag.scale.setScalar(Math.max(0.001, u + Math.sin(u * Math.PI) * 0.35));
        p.flag.rotation.y = Math.sin(t * 3 + p.h.x) * 0.2;
      }
      for (const v of V.ditches) {
        // the marbles pile up inside the ditch
        const count = Math.min(v.d.count, v.d.need), perRow = Math.max(1, Math.floor((v.d.w - 2) / (MR * 2)));
        const full = Math.ceil((perRow * Math.max(1, Math.floor(v.d.h / (MR * 2)))) );
        for (let i = 0; i < Math.round((count / v.d.need) * full) && fill < 260; i++, fill++) {
          const col = (i * 13) % perRow, row = Math.floor((i * 13) / perRow) % Math.max(1, Math.floor(v.d.h / (MR * 2)));
          d.position.set(X(v.d.x + 1 + MR + col * MR * 2), 0.3 + rnd(i) * 0.4, Z(v.d.y + MR + row * MR * 2 + 0.3));
          d.updateMatrix(); this.filled.setMatrixAt(fill, d.matrix);
          this.filled.setColorAt(fill, this.tint.setHex(BALL[(i * 7) % 5]).multiplyScalar(this.kit.boost));
        }
        if (v.d.done) v.bridge = Math.min(1.4, v.bridge + dt * 1.1);
        for (const p of v.planks.children) { const q = v.bridge - p.userData.at * 0.4; p.visible = q > 0; if (p.visible) p.position.y = 1.3 + Math.max(0, 1 - q * 2.5) * 9; }
        if (v.lava && v.deep.material.map) v.deep.material.map.offset.x = (t * 0.05) % 1;
      }
      for (const v of V.balls) {
        const b = v.b;
        v.m.position.set(X(b.x), b.r * (b.done ? 0.65 : 1), Z(b.y));
        v.m.scale.setScalar(b.r);
        const a = b.dir || 0;
        v.m.userData.spin.setRotationFromAxisAngle(this._axis.set(Math.sin(a), 0, -Math.cos(a)), b.roll || 0);
        v.ring.scale.setScalar(1 + (b.done ? 0 : Math.sin(t * 5) * 0.08));
      }
      for (const v of V.pins) {
        if (!v.p.down) continue;
        const k = v.p.fall;
        v.m.rotation.set(Math.sin(v.p.fa) * k * 1.45, 0, -Math.cos(v.p.fa) * k * 1.45);
        v.m.position.set(X(v.p.x) + Math.cos(v.p.fa) * k * 1.5, Math.sin(k * Math.PI) * 2.5 + k * 0.5, Z(v.p.y) + Math.sin(v.p.fa) * k * 1.5);
        v.m.scale.setScalar(1 - k * 0.25);
      }
      for (const v of V.gems) { v.m.visible = !v.p.got; if (v.m.visible) { v.m.rotation.y = t * 2.4 + v.p.x; v.m.position.y = 2.4 + Math.sin(t * 3 + v.p.x) * 0.5; } }
      for (const v of V.bumpers) { v.k = Math.min(1, v.k + dt * 4); v.m.scale.setScalar(1 + Math.sin(v.k * Math.PI) * 0.25); }
      for (const v of V.belts) v.t.offset.x -= (v.b.speed * dt) / 5;
      for (const v of V.rings) { v.swirl.rotation.z = t * (v.side ? -2.5 : 2.5); v.ring.scale.setScalar(1 + Math.sin(t * 4 + v.side * 3) * 0.06); }
      for (const v of V.fans) {
        const p = gm.fanPower(v.f);
        if (v.rotor) v.rotor.rotation.x += dt * 14 * p;
        for (const st of v.streaks) {
          st.x = (((st.x + v.f.ax * p * dt * 2.4) % v.f.w) + v.f.w) % v.f.w;
          st.m.position.set(X(v.f.x + st.x), st.m.position.y, Z(st.y));
          const sign = Math.sign(v.f.ax * p) || 1;
          st.m.scale.set(sign * Math.max(0.15, Math.abs(p)), 1, 1);
          st.m.visible = Math.abs(p) > 0.15;
        }
      }
      if (V.drifts) {
        let dirty = false;
        V.zn.drifts.forEach((p, i) => { const k = V.drifts.shown[i]; if (p.gone && k > 0) { V.drifts.shown[i] = Math.max(0, k - dt * 5); this._drift(V.drifts.m, i, p, V.drifts.shown[i] || 0.0001); dirty = true; } });
        if (dirty) V.drifts.m.instanceMatrix.needsUpdate = true;
      }
    }
    d.position.set(0, 0, 0);
    this.filled.count = fill;
    this.filled.instanceMatrix.needsUpdate = true;
    if (this.filled.instanceColor) this.filled.instanceColor.needsUpdate = true;

    for (const v of this.barriers) if (v.b.open) { v.k = Math.min(1, v.k + dt * 0.8); v.leaf.position.y = -v.k * 5.5; v.leaf.visible = v.k < 1; }
    for (const v of this.wallViews) {
      if (v.wl.open) { v.sink = Math.min(1, v.sink + dt * 0.9); v.m.position.y = -v.sink * 4; v.m.visible = v.sink < 1; continue; }
      if (v.wl.move) { const g = gm._seg(v.wl); v.m.position.set(X((g.x1 + g.x2) / 2), 0, Z((g.y1 + g.y2) / 2)); if (v.m.userData.log) v.m.userData.log.rotation.x += dt * (g.vx || 0) * 0.4; }
    }
    // the foreman hops to the new zone and cheers
    this.cheer = Math.max(0, this.cheer - dt);
    this.bird.position.lerp(this.birdTo, Math.min(1, dt * 2));
    this.bird.userData.anim(t, this.cheer > 0.4);
    this.bird.rotation.order = 'YXZ';
    this.bird.rotation.x = -0.55; // leans back so the face and crest show from above
    this.bird.rotation.y = this.rot ? Math.PI / 2 + Math.sin(t) * 0.2 : Math.sin(t * 0.8) * 0.25;
    // the helping arrow
    const goal = lost ? this._goal(gm) : null;
    this.arrow.visible = !!goal;
    if (goal) { this.arrow.position.set(X(goal.x), 6 + Math.sin(t * 6) * 0.9, Z(goal.y)); this.arrow.rotation.y = t * 2; }
    this._fx(t, dt);
    this.cine.render(this.scene, this.cam, { time: t });
  }

  _camera(gm, t, dt, playing) {
    const D = gm.dz;
    const L = this.look;
    let tx = 0, tz;
    // show a good stretch of what lies ahead
    if (this.rot) tz = Z(D.y) - this.dist * 0.2;
    else { tx = Math.max(-6, Math.min(6, X(D.x) * 0.5)); tz = Z(D.y) - (this.cam.aspect < 0.8 ? 18 : 10); }
    tz = Math.max(-AH / 2 + (this.rot ? 40 : 30), Math.min(AH / 2 - (this.rot ? 38 : 14), tz));
    if (!playing) { tx = 0; tz = AH / 2 - (this.rot ? 40 : 38) - 0.01; }
    if (this.intro > 0 && playing) this.intro -= dt;
    const k = Math.min(1, dt * (this.intro > 0 ? 1.5 : 4));
    L.x += (tx - L.x) * k; L.z += (tz - L.z) * k;
    this.shake = Math.max(0, this.shake - dt);
    const sh = this.shake * 0.9;
    this.cam.position.copy(L).addScaledVector(this.dir, this.dist);
    this.cam.position.x += Math.sin(t * 67) * sh; this.cam.position.y += Math.sin(t * 83) * sh;
    this.cam.lookAt(L.x + Math.sin(t * 67) * sh, Math.sin(t * 83) * sh, L.z);
    this.cam.updateMatrixWorld();
    this.sun.target.position.set(0, 0, L.z);
    this.sun.position.set(-50, 62, L.z + 22);
  }

  _fx(t, dt) {
    for (const p of this.dust) {
      if (!p.s.visible) continue;
      p.k += dt / p.life;
      if (p.k >= 1) { p.s.visible = false; continue; }
      p.s.position.x += p.vx * dt; p.s.position.y += p.vy * dt; p.s.position.z += p.vz * dt;
      p.s.scale.setScalar(p.size * (0.7 + p.k * 1.4));
      p.s.material.opacity = p.a * (1 - p.k);
    }
    for (const p of this.bits) {
      if (!p.s.visible) continue;
      p.k += dt / p.life;
      if (p.k >= 1) { p.s.visible = false; continue; }
      p.vy -= 34 * dt;
      p.s.position.x += p.vx * dt; p.s.position.y = Math.max(0.4, p.s.position.y + p.vy * dt); p.s.position.z += p.vz * dt;
      p.s.material.rotation += dt * 6;
      p.s.scale.setScalar(p.size * (1 - p.k * 0.5));
      p.s.material.opacity = Math.min(1, (1 - p.k) * 2);
    }
    const A = this.air;
    if (!A) return;
    const a = A.pts.geometry.attributes.position.array;
    const L = this.look;
    A.seed.forEach(([x, y, z, q], i) => {
      let px = x + Math.sin(t * (0.5 + q) + i) * 2, py = y, pz = z;
      if (A.kind === 'snow' || A.kind === 'confetti' || A.kind === 'leaf') py = 32 - ((t * (3 + q * 4) + y) % 32);
      else if (A.kind === 'ember' || A.kind === 'bubble') py = (t * (2 + q * 4) + y) % 30;
      else py = y * 0.6 + Math.sin(t + i) * 1.4;
      if (A.kind === 'star') py = y;
      a[i * 3] = px; a[i * 3 + 1] = py; a[i * 3 + 2] = L.z + pz;
    });
    A.pts.geometry.attributes.position.needsUpdate = true;
  }

  dispose() {
    this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    this.cine.dispose();
    this.r.dispose();
    try { this.r.forceContextLoss(); } catch (_) { /* fine */ }
  }
}
View.prototype._axis = new THREE.Vector3();
