// «عاصفة إسكندرية» — Alexandria Storm GP. Entry: window.RainCircuit.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A Grand Prix along Alexandria's Corniche in a winter storm that grows every round: the road is wet, the
// puddles shine (and really do steal grip — see wetAt in track.js), the rain thickens and the fog closes in.
// The car accelerates by itself; drag (or hold a side) to steer, brake early on the wet road, ride in a
// slipstream and fire nitro to overtake. No crashes: barriers are soft. No network, no links, no ads, no tracking.
import { enSub } from '../../cozy_kit/ui.js';
import { prop } from '../../cozy_kit/props.js';
import { sky as skyDome, mottle, environment, grade } from '../../cozy_kit/scenery.js';
import { freeTree } from '../../cozy_kit/free3d.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Race, ROUNDS, RIDERS, LAPS, normalizeSave } from './sim.js';
import { mergeStatic } from './merge.js';
import { pointAt, wetAt, nearest, lateral, HALF_W, WALL } from './track.js';
import { polish } from '../../cozy_kit/polish.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { loadSprites, makeBillboardVehicle, loadGLBs, makeModelVehicle } from '../../cozy_kit/art.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';

const RAIN_CLIPS = { go: 2, nitro: 3, overtake: 3, bump: 3, draft: 2, lap: 2, win: 2, lose: 2, count: 1 };
import { mat, makeCar, makePalm, makeStand, makeGantry, makeChevron, makeMountain, roadTexture, makeClouds, meshTexture } from './models.js';
import { Sound } from './audio.js';
import { setLang, setGirl, getLang, t, num, name } from './i18n.js';
import { CSS, CSS2, CSS3, h } from './ui.js';
import { calmShake } from '../../cozy_kit/motion.js';
import { makeGtCar } from '../../cozy_kit/gt_car.js';

/** The rounded sports car in the shape the race expects (it replaced the boxy kit cars). */
function gtRacer(color) {
  const gt = makeGtCar({ color });
  const flames = new THREE.Group();
  const fire = new THREE.MeshBasicMaterial({ color: 0x4ab0ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  for (const x of [-0.52, 0.52]) {
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.9, 10), fire);
    f.rotation.x = -Math.PI / 2; f.position.set(x, 0.4, -2.7); flames.add(f);
  }
  flames.visible = false;
  gt.lean.add(flames);
  return { root: gt.root, lean: gt.lean, gt, flames, rider: new THREE.Group(), front: new THREE.Group(), back: new THREE.Group() };
}

const lowEnd = () => (navigator.deviceMemory ?? 4) <= 3 || (navigator.hardwareConcurrency ?? 4) <= 4;
const webglOk = () => {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    gl?.getExtension('WEBGL_lose_context')?.loseContext(); // this probe must not stay alive: phones allow only a few
    return !!gl;
  } catch (_) {
    return false;
  }
};
const helmetDot = (c) => `<i style="display:inline-block;width:1em;height:1em;border-radius:50%;background:#${c.toString(16).padStart(6, '0')};border:2px solid #fff;vertical-align:middle"></i>`;
const COLORS = [0xe8342a, 0x2a7ae8, 0x2ab85a, 0x8a3ae8];
const GEARS = [0, 13, 23, 32, 41, 50, 99];
const hex = (c) => `#${c.toString(16).padStart(6, '0')}`;

let _dot;
function dotTexture() {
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

class Puffs {
  constructor(scene, n, size, color) {
    this.n = n;
    this.pos = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    this.g = new THREE.BufferGeometry();
    this.g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.pts = new THREE.Points(this.g, new THREE.PointsMaterial({ color, size, map: dotTexture(), transparent: true, opacity: 0.7, depthWrite: false }));
    this.pts.frustumCulled = false;
    scene.add(this.pts);
    this.i = 0;
    for (let k = 0; k < n; k++) this.pos[k * 3 + 1] = -50;
  }
  emit(x, y, z, vx, vy, vz, life = 0.6) {
    const k = this.i++ % this.n;
    this.pos.set([x, y, z], k * 3);
    this.vel.set([vx, vy, vz], k * 3);
    this.life[k] = life;
  }
  update(dt) {
    for (let k = 0; k < this.n; k++) {
      if (this.life[k] <= 0) continue;
      this.life[k] -= dt;
      for (let a = 0; a < 3; a++) this.pos[k * 3 + a] += this.vel[k * 3 + a] * dt;
      if (this.life[k] <= 0) this.pos[k * 3 + 1] = -50;
    }
    this.g.attributes.position.needsUpdate = true;
  }
}

class Game {
  constructor(el, config, post) {
    calmShake(this);
    this.el = el;
    this.post = post || (() => {});
    setLang(config.lang);
    setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: config.gender === 'girl', clips: RAIN_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    this.quality = { low: lowEnd() };
    if (!document.getElementById('mr-style')) document.head.append(h('style', { id: 'mr-style', text: CSS + CSS2 + CSS3 }));
    this.root = h('div', { class: 'mr-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._unit();
    if (!webglOk()) {
      this.root.append(h('div', { class: 'mr-loading' }, h('div', {}, t('noWebgl'), ' ', h('button', { class: 'mr-btn2', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.loading = h('div', { class: 'mr-loading' }, t('loading'));
    this.root.append(this.loading);
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.quality.low, powerPreference: 'high-performance' });
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.quality.low ? 1.25 : 1.5);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    polish(this.renderer, { lite: this.quality.low, exposure: 1.0, saturation: 1.14, glow: 0.42, span: 24 }); // lamps glow, colours graded like a film
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.root.prepend(this.renderer.domElement);
    this.layer = h('div', { class: 'mr-layer' });
    this.speedlines = h('div', { class: 'mr-speedlines' });
    this.root.append(this.speedlines, this.layer);
    this.camera = new THREE.PerspectiveCamera(62, 1, 0.3, 1500);
    this.input = { pointer: null, ox: 0, x: 0, t0: 0, moved: false, steer: 0, brake: false, nitro: false, keys: new Set() };
    this.mode = 'menu';
    this.paused = false;
    this._bind();
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this.frames = [];
    this.goodWin = 0;
    this.clock = new THREE.Clock();
    this.pics = null; this.glbs = null;
    Promise.all([this._fonts(), loadGLBs(GLTFLoader, this.base, ['race', 'race-future']).then((g) => { this.glbs = g; }), loadSprites(THREE, this.base, ['car_01','car_02','car_03','car_04','car_05','car_06','car_07','car_08','car_09','car_10','car_11','car_12']).then((sp) => { this.pics = sp; })]).then(() => {
      this.loading.remove();
      this.showMenu();
      this.renderer.setAnimationLoop(() => this._frame());
    });
  }

  async _fonts() {
    try {
      const faces = [
        new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }),
        new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-Bold.ttf)`, { weight: '700' }),
      ];
      await Promise.race([Promise.all(faces.map((f) => f.load().then((ff) => document.fonts.add(ff)))), new Promise((r) => setTimeout(r, 900))]);
    } catch (_) { /* system font */ }
  }

  _unit() {
    const r = this.el.getBoundingClientRect();
    this.cw = r.width || window.innerWidth;
    this.ch = r.height || window.innerHeight;
    this.u = Math.min(this.cw, this.ch) / 100;
    this.root.style.setProperty('--u', `${this.u}px`);
    this.root.classList.toggle('mr-land', this.cw > this.ch * 1.15);
  }

  _resize() {
    this._unit();
    if (!this.renderer) return;
    this.renderer.setSize(this.cw, this.ch, false);
    this.camera.aspect = this.cw / this.ch;
    this.baseFov = this.cw < this.ch ? 72 : 58;
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
  }

  // ---- the circuit ----------------------------------------------------------------------------------------------

  /** The level's painted backdrop (art/pano<N>.webp, the owner's picture): a mirrored ring around the circuit. Null when the picture is missing. */
  _panorama(roundIndex, cx, cz) {
    this._panoTex = this._panoTex || {};
    if (ROUNDS[roundIndex] && ROUNDS[roundIndex].night) return null; // the night rounds have no painted backdrop: a dark sky and fog instead
    let tex = this._panoTex[roundIndex];
    if (tex === undefined) {
      tex = this._panoTex[roundIndex] = new THREE.TextureLoader().load(`${this.base}art/pano${roundIndex + 1}.webp`, undefined, undefined, () => { this._panoTex[roundIndex] = null; });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.MirroredRepeatWrapping;
      tex.repeat.set(2, 0.66);
      tex.offset.set(0, 0.34);
    }
    if (!tex) return null;
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(780, 780, 330, 48, 1, true), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false }));
    // a storm sky: the painted backdrop darkens and cools as the rain of the round grows
    const storm = Math.min(1, ROUNDS[roundIndex]?.rain ?? 0.5);
    cyl.material.color.setRGB(1 - 0.5 * storm, 1 - 0.46 * storm, 1 - 0.34 * storm);
    cyl.position.set(cx, 150, cz);
    cyl.renderOrder = -10;
    return cyl;
  }

  /** Each round is another part of Alexandria: its own landmarks beside the road. */
  _landmarks(s, tr, round, rd, sideOut) {
    const lit = !!(rd.night || rd.sunset);
    const SETS = [
      [['train'], ['house', 0xe8b878, lit], ['house', 0xc8d8e8, lit], ['palm']], // Sidi Gaber station
      [['tram'], ['house', 0xf0d0a0, lit], ['tower', 0xd8c8a8, lit], ['palm']], // Raml station
      [['house', 0xd89a6a, lit], ['tower', 0xe0d0b0, lit], ['flags'], ['house', 0x9ac8c0, lit]], // El Mansheya
      [['bridge'], ['boat', 0x2a7ab8], ['balloon', 0xe8483a], ['palm']], // Stanley bridge
      [['palace'], ['palm'], ['palm'], ['pool'], ['tent', 0x3a9ae8]], // Montazah
      [['citadel', lit], ['boat', 0xc8483a], ['flags'], ['palm']], // Qaitbey
      [['lighthouse'], ['boat', 0x3a8a6a], ['house', 0xc8b090, true], ['flags']], // Bahary by night
      [['lighthouse'], ['citadel', true], ['windmill'], ['boat', 0x2a5a8a]], // storm final
    ];
    const set = SETS[round % SETS.length];
    const big = new Set(['bridge', 'palace', 'citadel', 'lighthouse', 'train']);
    const every = Math.max(22, Math.floor(tr.N / 34));
    let k = 0;
    for (let i = 70; i < tr.N - 8; i += every, k++) {
      const [name, ...args] = set[k % set.length];
      const side = k % 3 === 2 ? -sideOut : sideOut;
      const off = WALL + (big.has(name) ? 24 : 9) + (k % 2) * 5;
      const p = pointAt(tr, i, side * off);
      // never on top of another stretch of the road
      let clear = true;
      for (let j = 0; j < tr.N; j += 4) if (Math.hypot(tr.xs[j] - p.x, tr.zs[j] - p.z) < off - 3) { clear = false; break; }
      if (!clear) continue;
      prop(name, s, p.x, p.z, { turn: p.a + (side > 0 ? -Math.PI / 2 : Math.PI / 2), size: 1.35, args });
    }
  }

  _buildWorld(roundIndex) {
    freeTree(this.scene);
    const rd = ROUNDS[roundIndex];
    this.race = new Race({ round: roundIndex, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    this.voice.say('count');
    const tr = this.race.track;
    const s = (this.scene = new THREE.Scene());
    const sky = rd.night ? 0x161d30 : rd.sunset ? 0x8a98a8 : 0x9aa8b8;
    s.background = new THREE.Color(sky);
    s.fog = new THREE.Fog(rd.night ? 0x222c44 : rd.sunset ? 0xa8b4c0 : 0xb4bec8, 90, 430 - 180 * (rd.rain ?? 0.5));
    s.add(new THREE.HemisphereLight(rd.night ? 0x8aa0d0 : rd.sunset ? 0xffe0c0 : 0xf4fbff, rd.night ? 0x22304a : 0x4a6a4a, rd.night ? 0.95 : rd.sunset ? 1.1 : 1.3));
    const sun = new THREE.DirectionalLight(rd.night ? 0x9ab4ff : rd.sunset ? 0xffb070 : 0xfff4dc, rd.night ? 0.9 : rd.sunset ? 1.6 : 1.5);
    sun.position.set(-120, 200, 80);
    s.add(sun);
    const look = rd.night ? ['#0b1030', '#3c4a78', '#8c9cc8'] : rd.sunset ? ['#46508a', '#f0a878', '#ffd8c0'] : ['#44689a', '#b4c6da', '#ffffff'];
    this.skyMesh = skyDome({ top: look[0], horizon: look[1], cloud: look[2], clouds: 0.5 + (rd.rain ?? 0.5) * 0.5, stars: rd.night ? 140 : 0, sunDir: rd.night || rd.sunset ? new THREE.Vector3(-0.5, 0.16, -0.85) : null, sun: rd.night ? '#c8d8ff' : '#ffb060' });
    s.add(this.skyMesh);
    this.env?.dispose();
    this.env = environment(this.renderer, look[0], look[1], '#2a3038');
    this.gradeEl?.remove();
    this.gradeEl = grade(this.renderer.domElement, { wash: rd.sunset ? 'linear-gradient(rgba(90,70,160,.10),rgba(255,140,60,.10))' : 'linear-gradient(rgba(40,70,140,.14),rgba(40,70,120,.04))' });
    // centre of the circuit, the land, the beach and the sea around it
    let cx = 0;
    let cz = 0;
    for (let i = 0; i < tr.N; i++) { cx += tr.xs[i]; cz += tr.zs[i]; }
    cx /= tr.N;
    cz /= tr.N;
    this.center = { x: cx, z: cz };
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ color: 0x1f5c74, metalness: 0.6, roughness: 0.22, envMap: this.env }));
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(cx, -0.4, cz);
    s.add(sea);
    const beach = new THREE.Mesh(new THREE.CircleGeometry(380, 64), new THREE.MeshLambertMaterial({ color: 0xc8ac7c, map: mottle(40) }));
    beach.rotation.x = -Math.PI / 2;
    beach.position.set(cx, -0.2, cz);
    s.add(beach);
    const grass = new THREE.Mesh(new THREE.CircleGeometry(350, 64), new THREE.MeshLambertMaterial({ color: rd.night ? 0x35583a : rd.sunset ? 0x5a9a48 : 0x66ac58, map: mottle(60, 60, { vary: 130, stripes: 4 }) }));
    grass.rotation.x = -Math.PI / 2;
    grass.position.set(cx, -0.1, cz);
    s.add(grass);
    // the road
    const tex = roadTexture();
    const pos = [];
    const uv = [];
    const idx = [];
    for (let i = 0; i <= tr.N; i++) {
      const l = pointAt(tr, i, -HALF_W);
      const r = pointAt(tr, i, HALF_W);
      pos.push(l.x, 0.02, l.z, r.x, 0.02, r.z);
      const v = (i * tr.step) / 11;
      uv.push(0, v, 1, v);
      if (i < tr.N) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    }
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    rg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    rg.setIndex(idx);
    rg.computeVertexNormals();
    // wet asphalt: it mirrors the sky, more the harder it rains
    this.ground = [sea, beach, grass];
    this.roadMesh = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, metalness: 0.25 + 0.35 * (rd.rain ?? 0.5), roughness: 0.42 - 0.2 * (rd.rain ?? 0.5), envMap: this.env, envMapIntensity: 1.1 }));
    this.roadMesh.renderOrder = -1; // its own draw: the merge must leave it alone
    s.add(this.roadMesh);
    // the puddles are VISIBLE: flat shining ellipses on the road wherever the wet profile dips
    {
      const pudMat = new THREE.MeshStandardMaterial({ color: 0x9fc4e8, transparent: true, opacity: 0.55, depthWrite: false, metalness: 0.9, roughness: 0.06, envMap: this.env });
      const pudGeo = new THREE.CircleGeometry(1, 20);
      let run = 0;
      for (let i = 0; i < tr.N; i++) {
        if (wetAt(tr, i) < 0.8) { run++; continue; }
        if (run >= 6) {
          const mid = i - Math.floor(run / 2);
          const pp = pointAt(tr, mid, ((mid * 7) % 5 - 2) * 1.1);
          const pud = new THREE.Mesh(pudGeo, pudMat);
          pud.rotation.x = -Math.PI / 2;
          pud.rotation.z = pp.a;
          pud.scale.set(2.6 + (mid % 3), (run * tr.step) / 2.2, 1);
          pud.position.set(pp.x, 0.035, pp.z);
          s.add(pud);
        }
        run = 0;
      }
    }
    // red and white curbs, and soft barriers
    s.add(this._band(tr, HALF_W, HALF_W + 1.3, 0.04, [0xe8342a, 0xffffff], 2));
    s.add(this._band(tr, -HALF_W - 1.3, -HALF_W, 0.04, [0xe8342a, 0xffffff], 2));
    s.add(this._wall(tr, WALL));
    s.add(this._wall(tr, -WALL));
    // the start line, gantry and the stands along the main straight
    const sl = new THREE.Mesh(new THREE.PlaneGeometry(HALF_W * 2, 2.4), new THREE.MeshLambertMaterial({ map: this._checker() }));
    const p0 = pointAt(tr, 0, 0);
    sl.rotation.x = -Math.PI / 2;
    sl.rotation.z = p0.a;
    sl.position.set(p0.x, 0.05, p0.z);
    s.add(sl);
    const gantry = makeGantry(HALF_W * 2 + 2);
    gantry.root.position.set(p0.x, 0, p0.z);
    gantry.root.rotation.y = p0.a;
    s.add(gantry.root);
    this.lights = gantry.lights;
    // outside of the circuit on the straight = away from the centre
    const ps = pointAt(tr, 30, 1);
    const sideOut = Math.hypot(ps.x - cx, ps.z - cz) > Math.hypot(tr.xs[30] - cx, tr.zs[30] - cz) ? 1 : -1;
    this.stands = [];
    for (const [i0, len] of [[12, 44], [40, 44]]) {
      const st = makeStand(len);
      const p = pointAt(tr, i0, sideOut * (WALL + 3));
      st.position.set(p.x, 0, p.z);
      st.rotation.y = p.a + (sideOut > 0 ? Math.PI / 2 : -Math.PI / 2); // the rows climb away from the road
      s.add(st);
      this.stands.push(st);
    }
    this.standRange = [5, 60];
    this._landmarks(s, tr, roundIndex, rd, sideOut);
    // chevrons at the sharp corners, on the outside
    let last = -99;
    for (let i = 0; i < tr.N; i++) {
      const c = tr.curv[i];
      if (Math.abs(c) > 0.022 && i - last > 25) {
        last = i;
        const k = (i - 12 + tr.N) % tr.N;
        const out = c > 0 ? 1 : -1; // turning left: outside is right
        const p = pointAt(tr, k, out * (WALL + 1.2));
        const ch = makeChevron();
        ch.position.set(p.x, 0, p.z);
        ch.rotation.y = p.a + Math.PI;
        ch.scale.x = c > 0 ? -1 : 1;
        s.add(ch);
      }
    }
    // palms (two instanced draws), mountain islands, a lighthouse
    this._palms(tr, sideOut, rd.rain ?? 0.5);
    const pano = this._panorama(roundIndex, cx, cz);
    if (pano) s.add(pano);
    for (let i = 0; i < 9 && !pano; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.3;
      const m = makeMountain(60 + (i % 3) * 25, 80 + (i % 4) * 30, [0x3a6a4a, 0x4a7a52, 0x2f5a42][i % 3]);
      m.position.set(cx + Math.cos(a) * (520 + (i % 2) * 90), -0.4, cz + Math.sin(a) * (520 + (i % 2) * 90));
      s.add(m);
    }
    if (!pano && !rd.night) s.add(makeClouds(14, cx, cz));
    if (rd.night) this._nightLamps(s, tr);
    s.environment = this.env; // the paint of the cars mirrors the sky
    // see-through catch fences in front of the crowd and the trees
    const mt = meshTexture();
    for (const side of [-1, 1]) {
      const pos = [];
      const uv = [];
      for (let i = 0; i <= tr.N; i++) {
        const p = pointAt(tr, i, side * (WALL + 0.5));
        pos.push(p.x, 0.9, p.z, p.x, 3.4, p.z);
        uv.push((i * tr.step) / 2.5, 0, (i * tr.step) / 2.5, 1);
      }
      const idx = [];
      for (let i = 0; i < tr.N; i++) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
      const fg = new THREE.BufferGeometry();
      fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      fg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      fg.setIndex(idx);
      mt.repeat.set(1, 2.5);
      s.add(new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ map: mt, color: 0x767e8a, transparent: true, opacity: 0.6, alphaTest: 0.2, side: THREE.DoubleSide })));
      for (let i = 0; i < tr.N; i += 6) {
        const p = pointAt(tr, i, side * (WALL + 0.5));
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 5), mat(0x6a6e78));
        post.position.set(p.x, 2.1, p.z);
        s.add(post);
      }
    }
    // bake the static scenery into a few merged meshes (draw-call saver, see merge.js)
    if (this.heli) this.heli.userData.keep = true;
    for (const pk of this.pickups || []) pk.m.userData.keep = true;
    this.fogFar = 430 - 180 * (rd.rain ?? 0.5);
    this.merged = mergeStatic(s, { cell: 300, keepMaterials: new Set(this.lights.map((l) => l.material)) });
    // the riders
    this.bikes = this.race.riders.map((r, k) => {
      const b = gtRacer(k === 0 ? COLORS[this.save.color] : r.color);
      s.add(b.root);
      this._lights(b.root, k === 0);
      return b;
    });
    this._reflect(s);
    this.dust = new Puffs(s, 140, 0.9, 0xc8b48a);
    this.sparks = new Puffs(s, 80, 0.35, 0xffd060);
    this.spray = new Puffs(s, this.quality.low ? 90 : 260, 0.85, 0xdde8f4); // water thrown up by the back wheels
    this.spray.pts.material.opacity = 0.34;
    this.cam = null;
    this._minimapPath();
  }

  /** Headlight beams and pools of light on the wet road, and the red of the tail lamps smeared behind the car. */
  _lights(root, mine) {
    const map = dotTexture();
    const glow = (color, opacity, w, l, z) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), new THREE.MeshBasicMaterial({ color, map, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
      m.rotation.x = -Math.PI / 2;
      m.position.set(0, 0.07, z);
      root.add(m);
    };
    glow(0xff3020, 0.55, 2.0, 5.2, -3.6);
    glow(0xfff0c0, mine ? 0.34 : 0.26, 3.6, 9, 6.2);
    if (this.quality.low) return;
    const beam = new THREE.ConeGeometry(0.9, 5, 14, 1, true);
    beam.rotateX(-Math.PI / 2); // the tip sits at the lamp, the wide end down the road
    const mat2 = new THREE.MeshBasicMaterial({ color: 0xfff2c8, transparent: true, opacity: mine ? 0.07 : 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    for (const x of [-0.6, 0.6]) {
      const m = new THREE.Mesh(beam, mat2);
      m.position.set(x, 0.7, 4.3);
      root.add(m);
    }
  }

  /** A coloured band along the track between two side distances (curbs). */
  _band(tr, a, b, y, colors, every) {
    const pos = [];
    const col = [];
    const c = colors.map((x) => new THREE.Color(x));
    for (let i = 0; i < tr.N; i++) {
      const p1 = pointAt(tr, i, a);
      const p2 = pointAt(tr, i, b);
      const p3 = pointAt(tr, i + 1, a);
      const p4 = pointAt(tr, i + 1, b);
      pos.push(p1.x, y, p1.z, p3.x, y, p3.z, p2.x, y, p2.z, p2.x, y, p2.z, p3.x, y, p3.z, p4.x, y, p4.z);
      const cc = c[Math.floor(i / every) % c.length];
      for (let k = 0; k < 6; k++) col.push(cc.r, cc.g, cc.b);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    return new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  }

  _wall(tr, side) {
    const pos = [];
    const col = [];
    const red = new THREE.Color(0xe8342a);
    const white = new THREE.Color(0xf4f4f4);
    for (let i = 0; i < tr.N; i++) {
      const p = pointAt(tr, i, side);
      const q = pointAt(tr, i + 1, side);
      pos.push(p.x, 0, p.z, q.x, 0, q.z, p.x, 0.9, p.z, p.x, 0.9, p.z, q.x, 0, q.z, q.x, 0.9, q.z);
      const cc = Math.floor(i / 3) % 2 ? red : white;
      for (let k = 0; k < 6; k++) col.push(cc.r, cc.g, cc.b);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    return new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  }

  _checker() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 48;
    const g = c.getContext('2d');
    for (let y = 0; y < 3; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 2 ? '#111' : '#fff'; g.fillRect(x * 16, y * 16, 16, 16); }
    return new THREE.CanvasTexture(c);
  }

  /** The wet road mirrors the cars: an upside-down twin of each under a see-through road. */
  _reflect(s) {
    this.twins = [];
    if (this.quality.low) return;
    const group = new THREE.Group();
    group.scale.y = -1;
    s.add(group);
    for (const g of this.ground) { g.material.depthWrite = false; g.renderOrder = -5; }
    this.roadMesh.material.transparent = true;
    this.roadMesh.material.opacity = 0.74;
    for (const b of this.bikes) {
      const twin = b.root.clone(true);
      group.add(twin);
      this.twins.push([b.root, twin]);
    }
  }

  /** Night rounds: lamps down both sides and their warm light smeared along the wet road. */
  _nightLamps(s, tr) {
    const pole = new THREE.CylinderGeometry(0.08, 0.12, 6, 6);
    const bulb = new THREE.SphereGeometry(0.34, 10, 8);
    const dark = mat(0x2a2e3a);
    const light = new THREE.MeshBasicMaterial({ color: 0xffe2a8, toneMapped: false });
    const halo = new THREE.SpriteMaterial({ map: dotTexture(), color: 0xffc468, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending });
    const smear = new THREE.MeshBasicMaterial({ map: dotTexture(), color: 0xffb860, transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending });
    const flat = new THREE.PlaneGeometry(2.6, 14).rotateX(-Math.PI / 2);
    for (let i = 0; i < tr.N; i += 9) {
      const side = (i / 9) % 2 ? 1 : -1;
      const p = pointAt(tr, i, side * (WALL + 1.4));
      const post = new THREE.Mesh(pole, dark);
      post.position.set(p.x, 3, p.z);
      const b = new THREE.Mesh(bulb, light);
      b.position.set(p.x, 6.1, p.z);
      const glow = new THREE.Sprite(halo);
      glow.position.copy(b.position);
      glow.scale.setScalar(4.4);
      const q = pointAt(tr, i, side * (HALF_W - 1.6));
      const st = new THREE.Mesh(flat, smear);
      st.position.set(q.x, 0.05, q.z);
      st.rotation.y = q.a;
      st.renderOrder = 1;
      s.add(post, b, glow, st);
    }
  }

  _palms(tr, sideOut, rainLvl = 0.5) {
    // palms along the road, soft green hills beyond, glowing blue pickups, rain
    const s = this.scene;
    const palm = makePalm(1);
    for (let i = 0; i < tr.N; i += 10) {
      for (const side of [-1, 1]) {
        if (side === sideOut && i > 2 && i < 66) continue;
        if ((i * 7 + side) % 3 === 0) continue;
        const p = pointAt(tr, i, side * (WALL + 4 + ((i * 13) % 8)));
        const pl = palm.clone();
        pl.position.set(p.x, 0, p.z);
        pl.rotation.y = i * 1.7;
        pl.scale.setScalar(0.9 + ((i * 7) % 5) * 0.12);
        s.add(pl);
      }
    }
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      const radius = 46 + (i % 4) * 14;
      const d = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8), mat(i % 2 ? 0x3f7a4a : 0x2f6a3a));
      d.scale.y = 0.5;
      let hx = this.center.x + Math.cos(a) * (360 + (i % 3) * 40);
      let hz = this.center.z + Math.sin(a) * (360 + (i % 3) * 40);
      // keep the hills clear of the road: a hill whose surface crowds the track fills the
      // chase camera at the start line and hides the grid (reversed rounds — D1, 2026-11-30)
      let nx = hx, nz = hz, nd = Infinity;
      for (let k = 0; k < tr.N; k += 4) { const dx = hx - tr.xs[k], dz = hz - tr.zs[k], dd = dx * dx + dz * dz; if (dd < nd) { nd = dd; nx = tr.xs[k]; nz = tr.zs[k]; } }
      nd = Math.sqrt(nd);
      if (nd - radius < 60 && nd > 0.01) { const push = (radius + 60) / nd; hx = nx + (hx - nx) * push; hz = nz + (hz - nz) * push; }
      d.position.set(hx, -8, hz);
      s.add(d);
    }
    this.pickups = [];
    for (let i = 25; i < tr.N; i += 55) {
      const p = pointAt(tr, i, ((i / 55) % 3 - 1) * 3.2);
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.8), new THREE.MeshBasicMaterial({ color: 0x4ab8ff }));
      m.position.set(p.x, 1.3, p.z);
      s.add(m);
      this.pickups.push({ m, x: p.x, z: p.z, on: true });
    }
    // falling streaks, thicker in the harder rounds
    const n = Math.round((this.quality.low ? 350 : 900) * (0.45 + 0.55 * rainLvl));
    const rp = new Float32Array(n * 6);
    for (let k = 0; k < n; k++) {
      const x = (Math.random() - 0.5) * 44, y = Math.random() * 22, z = (Math.random() - 0.5) * 44;
      rp.set([x, y, z, x, y + 0.75, z], k * 6);
    }
    this.rainG = new THREE.BufferGeometry();
    this.rainG.setAttribute('position', new THREE.BufferAttribute(rp, 3));
    this.rain = new THREE.LineSegments(this.rainG, new THREE.LineBasicMaterial({ color: 0xe4eefc, transparent: true, opacity: 0.3 + 0.25 * rainLvl, depthWrite: false }));
    this.rain.frustumCulled = false;
    s.add(this.rain);
  }

  _minimapPath() {
    const tr = this.race.track;
    let x0 = Infinity; let x1 = -Infinity; let z0 = Infinity; let z1 = -Infinity;
    for (let i = 0; i < tr.N; i++) { x0 = Math.min(x0, tr.xs[i]); x1 = Math.max(x1, tr.xs[i]); z0 = Math.min(z0, tr.zs[i]); z1 = Math.max(z1, tr.zs[i]); }
    const S = 200;
    const sc = (S * 0.72) / Math.max(x1 - x0, z1 - z0);
    this.mm = { sc, ox: S / 2 - ((x0 + x1) / 2) * sc, oz: S / 2 - ((z0 + z1) / 2) * sc, S };
    const c = document.createElement('canvas');
    c.width = c.height = S;
    const g = c.getContext('2d');
    g.strokeStyle = '#fff';
    g.lineWidth = 7;
    g.lineJoin = 'round';
    g.beginPath();
    for (let i = 0; i <= tr.N; i++) {
      const k = i % tr.N;
      const x = this.mm.ox + tr.xs[k] * sc;
      const y = this.mm.oz + tr.zs[k] * sc;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.stroke();
    this.mmPath = c;
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      if (this.mode !== 'race' || this.paused || this.input.pointer !== null) return;
      const inp = this.input;
      inp.pointer = e.pointerId;
      inp.ox = inp.x = e.clientX;
      inp.t0 = performance.now();
      inp.moved = false;
      try { root.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
    });
    root.addEventListener('pointermove', (e) => {
      const inp = this.input;
      if (e.pointerId !== inp.pointer) return;
      inp.x = e.clientX;
      if (Math.abs(inp.x - inp.ox) > this.u * 2) inp.moved = true;
    });
    const up = (e) => { if (e.pointerId === this.input.pointer) { this.input.pointer = null; this.input.steer = 0; } };
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    root.addEventListener('click', (e) => { if (e.target.closest('button') && !e.target.closest('.mr-cbtn')) this.sound.play('tap'); }, true);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (e.type === 'keydown') {
        this.input.keys.add(k);
        if (this.mode === 'race' && (k === 'escape' || k === 'p')) this.pause();
        if (this.mode === 'race' && (k === ' ' || k === 'n' || k === 'shift') && !e.repeat) { this.input.nitro = true; e.preventDefault(); }
      } else this.input.keys.delete(k);
      if (this.mode === 'race' && (k.startsWith('arrow') || k === ' ')) e.preventDefault();
    };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => {
      if (document.hidden) { if (this.mode === 'race') this.pause(); this.sound.suspend(); } else if (!this.paused) this.sound.resume();
    };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'mr-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    this._tapped = false;
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => {
      this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused ? 'block' : 'none';
    }, 700);
  }

  _readInput() {
    const inp = this.input;
    const k = inp.keys;
    let steer = 0;
    if (inp.pointer !== null) {
      if (inp.moved) steer = (inp.x - inp.ox) / (this.u * 14);
      else if (performance.now() - inp.t0 > 120) steer = inp.ox < this.cw / 2 ? -0.85 : 0.85; // holding a side
    }
    if (k.has('arrowleft') || k.has('a')) steer = -1;
    if (k.has('arrowright') || k.has('d')) steer = 1;
    steer = Math.max(-1, Math.min(1, steer));
    inp.steer = steer;
    const brake = inp.brake || k.has('arrowdown') || k.has('s');
    const nitro = inp.nitro;
    inp.nitro = false;
    return { steer, brake, nitro };
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _mute(style) {
    const b = h('button', { class: 'mr-round', style, 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      this.sound.unlock();
      this.sound.setMuted(!this.sound.muted);
      this.voice.setMuted(this.sound.muted);
      this.save.muted = this.sound.muted;
      this._saveNow();
      b.textContent = this.sound.muted ? '🔇' : '🔊';
    });
    return b;
  }
  _toastEl() {
    this.toastEl = h('div', { class: 'mr-toast' });
    return this.toastEl;
  }
  toast(text, secs = 1.6) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }
  _topLeft() { return 'top:max(calc(var(--u)*2.4),env(safe-area-inset-top));inset-inline-start:calc(var(--u)*3)'; }

  showMenu() {
    this.mode = 'menu';
    this.paused = false;
    this.sound.engines(false);
    this.sound.setMode('menu');
    this.speedlines.style.opacity = '0';
    if (!this.scene || this.roundIndex !== this.save.unlocked - 1) { this.roundIndex = this.save.unlocked - 1; this._buildWorld(this.roundIndex); }
    this._clear();
    const nodes = ROUNDS.map((rd, i) => {
      const locked = i + 1 > this.save.unlocked;
      const stars = this.save.stars[rd.id] ?? 0;
      return h('button', {
        class: `mr-node${locked ? ' lock' : ''}${i + 1 === this.save.unlocked ? ' next' : ''}`,
        'aria-label': `${t('round')} ${rd.id} ${name(rd)}`,
        title: name(rd),
        onclick: () => {
          if (locked) { this.sound.play('no'); this.toast(t('locked')); return; }
          this.startRace(i);
        },
      }, locked ? '🔒' : num(rd.id), h('span', { class: 'stars' }, locked ? '' : '⭐'.repeat(stars) + '☆'.repeat(3 - stars)));
    });
    const colors = COLORS.map((c, i) => h('button', {
      class: `mr-col${this.save.color === i ? ' on' : ''}`, style: `background:${hex(c)}`, 'aria-label': t('bike'),
      onclick: () => { this.save.color = i; this._saveNow(); this._buildWorld(this.roundIndex); this.showMenu(); },
    }));
    this.layer.append(
      h('button', { class: 'mr-round', style: this._topLeft(), 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, getLang() === 'en' ? '←' : '→'),
      h('div', { class: 'mr-dim', style: 'background:none;align-items:flex-end' },
        h('div', { class: 'mr-panel' },
          h('div', { class: 'mr-logo' }, '🏎️ ', t('title')),
          h('div', { class: 'mr-map' }, nodes),
          h('div', { style: 'display:flex;align-items:center;gap:calc(var(--u)*2);font-weight:900' }, t('bike'), h('div', { class: 'mr-colors' }, colors)),
          h('button', { class: 'mr-btn2 mr-big', onclick: () => this.startRace(this.save.unlocked - 1) }, '▶ ', t('race')))),
      this._mute(`bottom:max(calc(var(--u)*3),env(safe-area-inset-bottom));inset-inline-end:calc(var(--u)*3)`),
      this._toastEl(),
    );
  }

  startRace(i) {
    this.roundIndex = i;
    this._buildWorld(i);
    this.mode = 'race';
    this.paused = false;
    this.sound.setMode('race');
    this.sound.engines(true);
    this._hud();
    this.lastGear = 1;
    this.crowdLap = -1;
  }

  _hud() {
    this._clear();
    const mini = h('canvas', { class: 'mr-mini', width: 200, height: 200 });
    this.hud = {
      pos: h('div', { class: 'mr-pos' }, h('b', {}, num(6)), h('span', {}, `/${num(6)}`)),
      lap: h('div', { class: 'mr-lap' }, ''),
      board: h('div', { class: 'mr-board' }),
      time: h('div', { class: 'mr-time' }, '0:00.0'),
      mini,
      speedo: h('div', { class: 'mr-speedo' }, h('b', {}, num(0)), h('span', {}, t('kmh')), h('i', {}, num(1))),
      brake: h('button', { class: 'mr-cbtn mr-brake', 'aria-label': t('brake') }, h('b', {}, '✋'), h('span', {}, t('brake'))),
      nitro: h('button', { class: 'mr-cbtn mr-nitro', 'aria-label': t('nitro') }, h('b', {}, '⚡'), h('span', {}, t('nitro'))),
      steer: h('div', { class: 'mr-steer' }, h('i')),
      lights: h('div', { class: 'mr-lights' }, [0, 1, 2, 3, 4].map(() => h('i'))),
      tag: h('div', { class: 'mr-tag' }),
      title: h('div', { class: 'mr-titlecard' }, h('b', {}, name(ROUNDS[this.roundIndex]), enSub(ROUNDS[this.roundIndex], getLang())), h('span', {}, `${t('round')} ${num(ROUNDS[this.roundIndex].id)} · ${ROUNDS[this.roundIndex].sunset ? t('evening') : t('morning')}`), h('i')),
    };
    this.mmCtx = mini.getContext('2d');
    const b = this.hud.brake;
    b.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this.input.brake = true; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (_) { /* fine */ } });
    const off = () => { this.input.brake = false; b.classList.remove('on'); };
    b.addEventListener('pointerup', off);
    b.addEventListener('pointercancel', off);
    this.hud.nitro.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this.input.nitro = true; });
    this.layer.append(
      h('button', { class: 'mr-round', style: this._topLeft(), 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '⏸'),
      this.hud.pos, this.hud.lap, this.hud.board, this.hud.time, this.hud.mini, this.hud.speedo,
      this.hud.steer, this.hud.brake, this.hud.nitro, this.hud.lights, this.hud.tag, this.hud.title,
      this._mute(`top:max(calc(var(--u)*2.4),env(safe-area-inset-top));inset-inline-end:calc(var(--u)*3)`),
      this._toastEl(),
    );
    this._hc = {};
    setTimeout(() => this.mode === 'race' && this.toast(t('how'), 3.5), 300);
  }

  _tag(text, secs = 1.2, red = false) {
    this.hud.tag.textContent = text;
    this.hud.tag.style.color = red ? '#ff3a2a' : '#fff';
    this.hud.tag.classList.add('show');
    clearTimeout(this._tagT);
    this._tagT = setTimeout(() => this.hud && this.hud.tag.classList.remove('show'), secs * 1000);
  }

  pause() {
    if (this.mode !== 'race' || this.paused) return;
    this.paused = true;
    this.input.pointer = null;
    this.input.brake = false;
    this.sound.suspend();
    const dim = h('div', { class: 'mr-dim' }, h('div', { class: 'mr-panel' },
      h('div', { class: 'mr-title' }, t('paused')),
      h('button', { class: 'mr-btn2', onclick: () => { dim.remove(); this.paused = false; this.sound.resume(); } }, '▶ ', t('resume')),
      h('button', { class: 'mr-btn2 wood', onclick: () => { this.sound.resume(); this.startRace(this.roundIndex); } }, '↻ ', t('restart')),
      h('button', { class: 'mr-btn2 wood', onclick: () => { this.sound.resume(); this.showMenu(); } }, t('menu'))));
    this.layer.append(dim);
  }

  _results() {
    const race = this.race;
    const r = race.result;
    const i = this.roundIndex;
    this.mode = 'results';
    this.sound.setMode('menu');
    const id = ROUNDS[i].id;
    this.save.stars[id] = Math.max(this.save.stars[id] ?? 0, r.stars);
    if (r.place <= 3 && i + 2 > this.save.unlocked && i + 1 < ROUNDS.length) this.save.unlocked = i + 2;
    if (!this.save.best[id] || r.time < this.save.best[id]) this.save.best[id] = Math.round(r.time * 10) / 10;
    this._saveNow();
    this.sound.play(r.place === 1 ? 'win' : 'finish');
    this.voice.say(r.place === 1 ? 'win' : 'lose');
    const top = race.order.slice(0, 3);
    const podium = [top[1], top[0], top[2]].map((rr, k) => rr && h('div', {},
      (() => { const e = h('span', { class: 'f' }); e.innerHTML = helmetDot(rr.helmet); return e; })(),
      h('span', {}, rr.isPlayer ? t('you') : name(rr)),
      h('div', { class: 'st', style: `height:calc(var(--u)*${[9, 13, 6][k]});background:${['#c0c4cc', '#ffcf3a', '#d08a4a'][k]}` }, num([2, 1, 3][k]))));
    const hasNext = r.place <= 3 && i + 1 < ROUNDS.length;
    const dim = h('div', { class: 'mr-dim' }, h('div', { class: 'mr-panel' },
      h('div', { class: 'mr-title' }, r.place === 1 ? t('win') : r.place <= 3 ? t('podium') : t('finish')),
      h('div', { class: 'mr-podium' }, podium),
      h('div', { class: 'mr-stars' }, [1, 2, 3].map((k) => h('span', { class: k <= r.stars ? '' : 'off' }, '⭐'))),
      h('div', { class: 'mr-stat' }, h('span', {}, '🏁 ', t('place'), ' ', num(r.place)), h('span', {}, '⏱ ', this._fmt(r.time))),
      h('div', { style: 'display:flex;gap:calc(var(--u)*2);flex-wrap:wrap;justify-content:center' },
        hasNext ? h('button', { class: 'mr-btn2', onclick: () => this.startRace(i + 1) }, t('next'), ' ▶') : null,
        h('button', { class: hasNext ? 'mr-btn2 wood' : 'mr-btn2', onclick: () => this.startRace(i) }, '↻ ', t('again')),
        h('button', { class: 'mr-btn2 wood', onclick: () => this.showMenu() }, t('menu')))));
    for (const k of ['brake', 'nitro', 'steer']) this.hud[k].remove();
    this.layer.append(dim);
  }

  _fmt(s) {
    const m = Math.floor(s / 60);
    const sec = (s % 60).toFixed(1).padStart(4, '0');
    return num(`${m}:${sec}`);
  }

  // ---- racing -------------------------------------------------------------------------------------------------------

  _raceFrame(dt, time) {
    const race = this.race;
    const input = this._readInput();
    const before = race.player.place;
    const events = race.step(dt, input);
    const p = race.player;
    for (const e of events) {
      switch (e.type) {
        case 'light': this.sound.play('light'); this.lights.forEach((l, k) => l.material.color.set(k < e.n ? 0xff2a2a : 0x4a1010)); [...this.hud.lights.children].forEach((l, k) => l.classList.toggle('on', k < e.n)); break;
        case 'go':
          this.sound.play('go');
          this.voice.say('go');
          this.lights.forEach((l) => l.material.color.set(0x3aff6a));
          this.hud.lights.classList.add('go');
          [...this.hud.lights.children].forEach((l) => l.classList.add('on'));
          setTimeout(() => this.hud && this.hud.lights.remove(), 900);
          this.hud.title.remove();
          this._tag(t('go'), 0.8);
          break;
        case 'nitro': if (e.id === 0) { this.sound.play('nitro'); this.voice.say('nitro'); this._tag(t('boost'), 0.9); } break;
        case 'draft': this.sound.play('draft'); this.voice.say('draft'); this._tag(t('draft'), 1); break;
        case 'bump': this.sound.play('bump'); this.shake = 0.3; break;
        case 'wall': if (e.id === 0) { this.sound.play('wall'); this.voice.say('bump'); this.shake = 0.45; for (let k = 0; k < 12; k++) this.sparks.emit(e.x, 0.6, e.z, (Math.random() - 0.5) * 6, Math.random() * 4, (Math.random() - 0.5) * 6, 0.5); } break;
        case 'grass': if (e.id === 0) this.sound.play('grass'); break;
        case 'crash':
          if (e.id === 0) { this.sound.play('crash'); this.voice.say('bump'); this.shake = 0.8; this._tag(t('crash'), 1.4, true); }
          for (let k = 0; k < 18; k++) this.sparks.emit(e.x, 0.5, e.z, (Math.random() - 0.5) * 8, Math.random() * 5, (Math.random() - 0.5) * 8, 0.6);
          break;
        case 'recover': if (e.id === 0) this.sound.play('lap'); break;
        case 'lap': if (e.id === 0) { this.sound.play('lap'); this.voice.say('lap'); this._tag(e.lap === LAPS ? t('lastLap') : `${t('lap')} ${num(e.lap)}`, 1.4); } break;
        case 'cross': if (e.id === 0) this.sound.play('crowd'); break;
        case 'overtake': if (e.place < before) { this.sound.play('overtake'); this.voice.say('overtake'); if (Math.random() < 0.5) this._tag(t('overtake'), 0.8); } break;
        case 'finish': setTimeout(() => this.mode === 'race' && this._results(), 1500); break;
        default:
      }
    }
    if (p.place > before && race.state === 'race') this.sound.play('lost');
    // the crowd cheers once a lap as you pass the stands
    const lapNow = Math.floor(Math.max(0, p.prog) / race.length);
    if (p.i > this.standRange[0] && p.i < this.standRange[1] && this.crowdLap !== lapNow && race.state === 'race' && p.prog > 30) { this.crowdLap = lapNow; this.sound.play('crowd'); }
    // engine: gear and rpm from the speed
    let gear = 1;
    while (gear < 6 && p.v > GEARS[gear]) gear++;
    const lo = GEARS[gear - 1];
    const hi = GEARS[gear];
    const throttle = race.state === 'lights' ? 0.25 + 0.25 * Math.max(0, Math.sin(time * 6)) : input.brake ? 0 : Math.max(0.2, 1 - p.v / (p.vmax * 1.05)) + (p.boost > 0 ? 0.4 : 0);
    const rpm = race.state === 'lights' ? 2500 + throttle * 6000 : 3500 + Math.min(1, (p.v - lo) / (hi - lo)) * 8500;
    if (gear !== this.lastGear && race.state === 'race') { if (gear > this.lastGear) this.sound.play('shift'); this.lastGear = gear; }
    let near = null;
    for (const r of race.riders) {
      if (r === p) continue;
      const d = Math.hypot(r.x - p.x, r.z - p.z);
      if (!near || d < near.dist) {
        let g = 1;
        while (g < 6 && r.v > GEARS[g]) g++;
        near = { dist: d, rpm: 3500 + Math.min(1, (r.v - GEARS[g - 1]) / (GEARS[g] - GEARS[g - 1])) * 8500 };
      }
    }
    this.sound.engineUpdate(rpm, Math.min(1, throttle), p.v, p.boost > 0, p.skid ?? 0, near);
    this.gear = gear;
    this._sync(dt, time);
  }

  _sync(dt, time) {
    const race = this.race;
    const tr = race.track;
    race.riders.forEach((r, k) => {
      const b = this.bikes[k];
      b.root.position.set(r.x, 0, r.z);
      b.root.rotation.y = r.h;
      // a car does not fall over like a bike: it rolls a little in the bend and spins round in a bump
      const lean = -r.lean * 0.12;
      b.lean.rotation.y = r.crashT > 0 ? b.lean.rotation.y + dt * 9 * (k % 2 ? 1 : -1) : b.lean.rotation.y * Math.max(0, 1 - dt * 10);
      b.gt.spin(r.v, dt, -r.lean * 0.3);
      b.lean.rotation.z += (lean - b.lean.rotation.z) * Math.min(1, dt * (r.crashT > 0 ? 6 : 8));
      b.rider.position.y = r.crashT > 0 ? 0.55 : 1.08;
      b.rider.rotation.z = r.crashT > 0 ? Math.sin(time * 9) * 0.6 : 0;
      const spin = r.v * dt / 0.36;
      b.front.rotation.x += spin;
      b.back.rotation.x += spin;
      b.flames.visible = r.boost > 0;
      if (r.boost > 0) b.flames.scale.setScalar(0.8 + Math.random() * 0.5);
      if (b.pic) b.setState(r.crashT > 0 ? 'crash' : 'c');
      if (r.off && r.v > 8 && Math.random() < 0.6) this.dust.emit(r.x - Math.sin(r.h) * 1, 0.4, r.z - Math.cos(r.h) * 1, (Math.random() - 0.5) * 2, 1.5, (Math.random() - 0.5) * 2, 0.6);
      if (r.v > 14 && Math.random() < r.v / 70) {
        const bx = -Math.sin(r.h), bz = -Math.cos(r.h), side = Math.random() < 0.5 ? -0.8 : 0.8;
        this.spray.emit(r.x + bx * 2 - bz * side, 0.3, r.z + bz * 2 + bx * side, bx * r.v * 0.18 + (Math.random() - 0.5), 1 + Math.random() * 1.6, bz * r.v * 0.18 + (Math.random() - 0.5), 0.45);
      }
    });
    for (const [src, twin] of this.twins || []) {
      twin.position.copy(src.position); twin.rotation.copy(src.rotation);
      twin.children[0].rotation.set(src.children[0].rotation.x, src.children[0].rotation.y, src.children[0].rotation.z);
    }
    if (this.rain) {
      const rp = this.rainG.attributes.position;
      const lean = -Math.min(1.5, race.player.v * 0.028), lx = Math.sin(race.player.h) * lean, lz = Math.cos(race.player.h) * lean;
      for (let k = 0; k < rp.count; k += 2) {
        let y = rp.getY(k) - dt * 26;
        if (y < 0) y += 22;
        rp.setY(k, y);
        rp.setXYZ(k + 1, rp.getX(k) + lx, y + 1.1, rp.getZ(k) + lz);
      }
      rp.needsUpdate = true;
      this.rain.position.set(race.player.x, 0, race.player.z);
    }
    for (const pk of this.pickups || []) {
      if (!pk.on) continue;
      pk.m.rotation.y += dt * 3;
      if (Math.hypot(race.player.x - pk.x, race.player.z - pk.z) < 3.2) {
        pk.on = false;
        pk.m.visible = false;
        race.player.nitro = Math.min(1, (race.player.nitro || 0) + 0.4);
        setTimeout(() => { pk.on = true; pk.m.visible = true; }, 25000);
      }
    }
    this.dust.update(dt);
    this.spray.update(dt);
    this.sparks.update(dt);
    // the crowd jumps
    for (const st of this.stands) {
      const c = st.userData.crowd;
      const base = st.userData.base;
      const m = new THREE.Matrix4();
      for (let i = 0; i < base.length; i += 1) {
        const b = base[i];
        m.makeTranslation(b.x, b.y + Math.max(0, Math.sin(time * 9 + i * 1.7)) * 0.25, b.z);
        c.setMatrixAt(i, m);
      }
      c.instanceMatrix.needsUpdate = true;
    }
    // chase camera
    const p = race.player;
    const fx = Math.sin(p.h);
    const fz = Math.cos(p.h);
    const portrait = this.cw < this.ch;
    const back = portrait ? 6.6 : 5.6;
    const up = portrait ? 3.0 : 2.4;
    const want = new THREE.Vector3(p.x - fx * back, up, p.z - fz * back);
    if (!this.cam) this.cam = want.clone();
    this.cam.lerp(want, Math.min(1, dt * 6));
    const tr0 = race.track;
    this._camI = nearest(tr0, this.cam.x, this.cam.z, this._camI ?? -1);
    const off = lateral(tr0, this._camI, this.cam.x, this.cam.z), lim = WALL - 1.6;
    if (Math.abs(off) > lim) {
      const q = pointAt(tr0, this._camI, Math.sign(off) * lim), c0 = pointAt(tr0, this._camI, off);
      this.cam.x += q.x - c0.x;
      this.cam.z += q.z - c0.z;
    }
    this.shake = Math.max(0, (this.shake ?? 0) - dt * 2);
    const sh = this.shake * 0.25;
    this.camera.position.set(this.cam.x + (Math.random() - 0.5) * sh, this.cam.y + (Math.random() - 0.5) * sh, this.cam.z);
    this.camera.lookAt(p.x + fx * 6, 1.1, p.z + fz * 6);
    this.camera.rotateZ(this.bikes[0].lean.rotation.z * 0.18);
    const fov = this.baseFov + Math.min(10, p.v * 0.12) + (p.boost > 0 ? 6 : 0);
    if (Math.abs(this.camera.fov - fov) > 0.1) { this.camera.fov += (fov - this.camera.fov) * Math.min(1, dt * 3); this.camera.updateProjectionMatrix(); }
    this.speedlines.style.opacity = p.boost > 0 ? '1' : p.draft > 0.5 ? '0.5' : '0';
    if (this.mode === 'race') this._hudSync();
    void tr;
  }

  _hudSync() {
    const race = this.race;
    const p = race.player;
    const hc = this._hc;
    if (hc.place !== p.place) {
      const up = hc.place && p.place < hc.place;
      hc.place = p.place;
      this.hud.pos.firstChild.textContent = num(p.place);
      this.hud.pos.classList.toggle('up', !!up);
    }
    const lap = race.lap;
    if (hc.lap !== lap) { hc.lap = lap; this.hud.lap.textContent = `${t('lap')} ${num(lap)}/${num(LAPS)}`; }
    const tt = Math.floor(race.time * 10);
    if (hc.t !== tt) { hc.t = tt; this.hud.time.textContent = this._fmt(race.time); }
    const kmh = Math.round(p.v * 3.6);
    if (hc.kmh !== kmh) { hc.kmh = kmh; this.hud.speedo.firstChild.textContent = num(kmh); }
    if (hc.gear !== this.gear) { hc.gear = this.gear; this.hud.speedo.lastChild.textContent = num(this.gear); }
    this.hud.speedo.classList.toggle('boost', p.boost > 0);
    const n = Math.round(p.nitro * 100);
    if (hc.n !== n) { hc.n = n; this.hud.nitro.style.setProperty('--n', `${n}%`); this.hud.nitro.classList.toggle('ready', p.nitro >= 0.3 && p.boost <= 0); }
    this.hud.steer.firstChild.style.transform = `translateX(${this.input.steer * this.u * 17}px)`;
    // the board: the rider ahead, you, the rider behind
    if (!hc.boardT || race.time - hc.boardT > 0.3) {
      hc.boardT = race.time;
      const o = race.order;
      const k = o.indexOf(p);
      const rows = [o[k - 1], p, o[k + 1]].filter(Boolean);
      this.hud.board.replaceChildren(...rows.map((r) => {
        const gap = r === p ? '' : `${r.prog > p.prog ? '-' : '+'}${num((Math.abs(r.prog - p.prog) / Math.max(15, p.v)).toFixed(1))}`;
        return h('div', { class: r === p ? 'me' : '' }, h('span', {}, num(r.place)), h('i', { style: `background:${hex(r === p ? COLORS[this.save.color] : r.color)}` }), (() => { const e = h('span', {}); e.innerHTML = `${helmetDot(r.helmet)} `; e.append(r === p ? t('you') : name(r)); return e; })(), h('em', {}, gap));
      }));
    }
    // minimap
    const g = this.mmCtx;
    const mm = this.mm;
    g.clearRect(0, 0, mm.S, mm.S);
    g.drawImage(this.mmPath, 0, 0);
    for (const r of [...race.riders].reverse()) {
      g.fillStyle = r === p ? '#ffd23a' : hex(r.color);
      g.beginPath();
      g.arc(mm.ox + r.x * mm.sc, mm.oz + r.z * mm.sc, r === p ? 9 : 6, 0, Math.PI * 2);
      g.fill();
      if (r === p) { g.strokeStyle = '#000'; g.lineWidth = 2; g.stroke(); }
    }
  }

  // ---- loop ----------------------------------------------------------------------------------------------------------

  _frame() {
    const dt = Math.min(this.clock.getDelta(), 0.1);
    const time = this.clock.elapsedTime;
    this._adapt(dt);
    if (!this.scene) return;
    if (this.mode === 'race' && !this.paused) this._raceFrame(dt, time);
    else if (this.mode === 'results') {
      for (const r of this.race.riders) this.race._coast(r, dt);
      this._sync(dt, time);
    } else if (this.mode === 'menu') {
      // a slow orbit around the bikes on the grid
      const p = this.race.player;
      this._sync(dt, time);
      const a = time * 0.25;
      this.camera.position.set(p.x + Math.sin(a) * 7, 2.6, p.z + Math.cos(a) * 7);
      this.camera.lookAt(p.x, 1, p.z);
    }
    if (this.merged) this.merged.update(this.camera.position.x, this.camera.position.z, this.fogFar);
    this.skyMesh?.position.copy(this.camera.position);
    this.renderer.render(this.scene, this.camera);
  }

  _adapt(dt) {
    this.frames.push(dt);
    if (this.frames.length < 90) return;
    const avg = this.frames.reduce((a, b) => a + b, 0) / this.frames.length;
    this.frames.length = 0;
    if (avg > 1 / 40 && this.pr > 0.75) {
      this.pr = Math.max(0.75, this.pr - 0.25);
      this.renderer.setPixelRatio(this.pr);
      this._resize();
      this.goodWin = 0;
    } else if (avg < 1 / 57 && this.pr < this.maxPR && ++this.goodWin >= 4) {
      this.pr = Math.min(this.maxPR, this.pr + 0.25);
      this.renderer.setPixelRatio(this.pr);
      this._resize();
      this.goodWin = 0;
    }
  }

  dispose() {
    clearInterval(this._pill);
    this.sound.dispose();
    this.voice.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      freeTree(this.scene);
      this.renderer.dispose();
      try { this.renderer.forceContextLoss(); } catch (_) { /* fine */ }
    }
    if (this.ro) this.ro.disconnect();
    window.removeEventListener('keydown', this._onKey);
    window.removeEventListener('keyup', this._onKey);
    document.removeEventListener('visibilitychange', this._onVis);
    this.root.remove();
  }
}

void RIDERS;

const api = {
  start(el, config, post) {
    const g = new Game(el, config || {}, post);
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.RainCircuit = api;
export default api;
