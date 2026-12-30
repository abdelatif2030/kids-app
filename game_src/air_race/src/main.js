// «سباق الطائرات الجوي» — Airplane Racing. Entry: window.AirRace.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// Two laps of an aerial course above tropical islands, lagoons and green cliffs (and a mountain pass), through
// floating rings, under bridges and around rock pillars, against three rival planes. Drag to steer, rings charge the
// boost. No network, no links, no ads, no tracking. Everything drawn and played from code.
import { PLANE_CHOICES, planeChoice, choosePlane } from './planes.js';
import { prop } from '../../cozy_kit/props.js';
import { mottle } from '../../cozy_kit/scenery.js';
import { freeTree } from '../../cozy_kit/free3d.js';
import { bakeStatic } from '../../cozy_kit/merge_static.js';
import { mountainSet, isletSet, rockPillar, houses, makeWater, sunGlow, wingTrails, themedSky, THEMES, rockSpire, suspensionBridge, shine, skyEnvironment, addClouds, speedLines } from './rich.js';
import * as THREE from 'three';
import { Race, COURSES, LAPS, KMH, TUBE_X, normalizeSave, postcards } from './sim.js';
import { loadSprites, makeBillboardVehicle } from '../../cozy_kit/art.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';

const AIR_CLIPS = { go: 2, nitro: 3, pickup: 2, bump: 3, lap: 2, win: 2, lose: 2, count: 1 };
// Egyptian lines only (Instinct, 2026-12-30): one for each place and each plane.
const AIR_CLIPS_AR = { ...AIR_CLIPS, ...Object.fromEntries([...COURSES.map((c) => `place_${c.id}`), ...PLANE_CHOICES.map((p) => `plane_${p.id}`)].map((k) => [k, 1])) };
import { makePlane, makeRing, ringGeometry, Instancer, palm, pine, island, cliff, mountain, cloud, makeBridge, makePillar, makeArch, makeSky, makeSun } from './models.js';
import { Sound } from './audio.js';
import { setLang, setGirl, getLang, t, num, name, clock } from './i18n.js';
import { CSS, h } from './ui.js';
import { calmShake, calmMotion } from '../../cozy_kit/motion.js';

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
const rng = (seed) => { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; }; };
const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const FOG = { lagoon: 0xbfe6fa, glacier: 0xc8dcf0, sunset: 0xffc8a0, desert: 0xf2ddb0 };
// Certification Sweep C: per-course backdrop grade (code-only, the owner's paintings are
// never touched). The 9 courses share 5 panorama paintings and 3 worlds, so before this
// table the sky, fog and sea/sand were keyed by WORLD only: courses 3/4/7/9 were all the
// same lagoon, 2/6 the same desert, 1/5/8 the same sunset, and the reused paintings
// (6=pano2, 7=pano4, 8=pano5, 9=pano3) made the southern stops near-duplicates of their
// donors. Every course now gets its own fog colour, sky tint, pano tint and ground tint;
// a test in test/backdrop.test.js pins all 9 (fog, skyTint, panoTint, groundTint) distinct
// and every reused pano graded away from its donor. One row per course, in course order.
const COURSE_LOOK = [
  { fog: 0xffc8a0, skyTint: 0xffffff, panoTint: 0xffffff, groundTint: 0xffffff }, // 1 Cairo Airport — sunset, as painted
  { fog: 0xf2ddb0, skyTint: 0xf4f8ff, panoTint: 0xffffff, groundTint: 0xffffff }, // 2 New Capital — desert noon, cooler sky
  { fog: 0xbfe6fa, skyTint: 0xffffff, panoTint: 0xffffff, groundTint: 0xffffff }, // 3 Alex Library — lagoon morning, as painted
  { fog: 0xa8ecd8, skyTint: 0xd8fff2, panoTint: 0xeafffa, groundTint: 0xc8f0e0 }, // 4 Montaza — lagoon midday, greener sea
  { fog: 0xffb070, skyTint: 0xffd9b0, panoTint: 0xffe2c0, groundTint: 0xffe8d8 }, // 5 Baron Palace — deep gold sunset
  { fog: 0xe8b060, skyTint: 0xffe0b0, panoTint: 0xffd9a0, groundTint: 0xf0d9a0 }, // 6 Luxor — desert golden hour (pano2 graded away from 2)
  { fog: 0xc8e8c0, skyTint: 0xe8ffd8, panoTint: 0xf2ffe8, groundTint: 0xd8f0c8 }, // 7 Aswan — Nile dawn green (pano4 graded away from 4)
  { fog: 0xd8a0c8, skyTint: 0xe0c0ff, panoTint: 0xf0d0ff, groundTint: 0xd8c8e8 }, // 8 Abu Simbel — violet dusk (pano5 graded away from 5)
  { fog: 0x9adcf8, skyTint: 0xc0e8ff, panoTint: 0xd8f4ff, groundTint: 0xa8e0f8 }, // 9 Hurghada — vivid Red Sea azure (pano3 graded away from 3)
  { fog: 0xd8e8c0, skyTint: 0xfff8e0, panoTint: 0xf0f8d8, groundTint: 0xd0e8b0 }, // 10 Wadi El Rayan
  { fog: 0xb8c8d8, skyTint: 0xd8e4f0, panoTint: 0xd0dce8, groundTint: 0xc0d0d8 }, // 11 Suez Canal
  { fog: 0xf0a870, skyTint: 0xffd0a0, panoTint: 0xffc890, groundTint: 0xf0c890 }, // 12 Siwa
  { fog: 0xc8c0e8, skyTint: 0xd8d0ff, panoTint: 0xe0d8ff, groundTint: 0xe8e8f8 }, // 13 White Desert
  { fog: 0xe8c0b0, skyTint: 0xffd8c8, panoTint: 0xf8d0c0, groundTint: 0xd8b8a0 }, // 14 Saint Catherine
  { fog: 0x60c8d0, skyTint: 0xa0f0e8, panoTint: 0xb8f8f0, groundTint: 0x90e0d8 }, // 15 Sharm
];
const RIVAL_COLORS = { jet: '#2a6ad8', racer: '#ffffff', biplane: '#ffc21a' };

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
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: config.gender === 'girl', clips: getLang() === 'en' ? AIR_CLIPS : AIR_CLIPS_AR });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    // lite: any touch device (an iPhone reports no memory size, so it used to get the full desktop picture and lag)
    const low = lowEnd();
    this.quality = { low, lite: low || !!globalThis.matchMedia?.('(pointer: coarse)').matches };
    if (!document.getElementById('ar-style')) document.head.append(h('style', { id: 'ar-style', text: CSS }));
    this.root = h('div', { class: 'ar-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._unit();
    if (!webglOk()) {
      this.root.append(h('div', { class: 'ar-loading' }, h('div', {}, t('noWebgl'), ' ', h('button', { class: 'ar-cbtn', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.loading = h('div', { class: 'ar-loading' }, t('loading'));
    this.root.append(this.loading);
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.quality.low, powerPreference: 'high-performance' });
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.quality.low ? 1.25 : this.quality.lite ? 1.4 : 1.5);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.root.prepend(this.renderer.domElement);
    this.layer = h('div', { class: 'ar-layer' });
    this.root.append(this.layer);
    this.camera = new THREE.PerspectiveCamera(66, 1, 0.5, 2000);
    this.drag = null;
    this.keys = new Set();
    this.mode = 'menu';
    this.paused = false;
    this._bind();
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this.frames = [];
    this.goodWin = 0;
    this.clock = new THREE.Clock();
    this.planePics = null;
    Promise.all([this._fonts(), loadSprites(THREE, this.base, ['plane_01', 'plane_02', 'plane_03', 'plane_04', 'plane_09']).then((sp) => { this.planePics = sp; })]).then(() => {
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
  }

  _resize() {
    this._unit();
    if (!this.renderer) return;
    this.renderer.setSize(this.cw, this.ch, false);
    this.camera.aspect = this.cw / this.ch;
    this.baseFov = this.cw < this.ch ? 74 : 62;
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
  }

  // ---- a course -----------------------------------------------------------------------------------------------------

  _basis(f) {
    // object x = right, y = up, z = backwards (so its nose, -z, points along the course)
    return new THREE.Matrix4().makeBasis(V(f.r), V(f.u), V(f.t).negate());
  }

  /** A second, upside-down copy under the see-through sea: cheap reflections of mountains, houses and trees. */
  _mirror(s, meshes) {
    for (const src of meshes) {
      if (!src.isInstancedMesh) continue;
      const copy = new THREE.InstancedMesh(src.geometry, src.material, src.count);
      copy.instanceMatrix = src.instanceMatrix;
      if (src.instanceColor) copy.instanceColor = src.instanceColor;
      copy.scale.y = -1;
      copy.frustumCulled = false;
      s.add(copy);
    }
  }

  /** The place's own landmarks, large, beside the course: on an islet at sea, on the ground inland. */
  _landmarks(s, th, tr, length, islet, I, clear, rand) {
    const count = this.quality.low ? 16 : 26;
    const base = new Instancer();
    for (let k = 0; k < count; k++) {
      const f = tr.frame(((k + 0.5) / count) * length);
      const side = k % 2 ? 1 : -1;
      const [name, ...args] = th.marks[k % th.marks.length];
      const small = name === 'palm' || name === 'torch' || name === 'coral';
      const size = name === 'balloon' ? 1.6 : small ? 3 : name === 'palace' || name === 'citadel' || name === 'pyramid' || name === 'skyscraper' ? 2.6 : 3.2;
      for (let off = 36 + rand() * 18; off < 200; off += 18) {
        const x = f.p[0] + f.r[0] * off * side; const z = f.p[2] + f.r[2] * off * side;
        if (!clear(x, z, 12, 55)) continue;
        const floats = name === 'boat' || name === 'ship' || name === 'balloon';
        const y = th.land === 'sea' && !floats ? 3.2 : 0;
        if (th.land === 'sea' && !floats) islet(base, x, z, 26, 4.5, rand);
        prop(name, s, x, z, { y, turn: Math.atan2(f.r[0], f.r[2]) * 1 + (side > 0 ? Math.PI : 0), size, args });
        break;
      }
    }
    base.build(s);
  }

  _build(i) {
    freeTree(this.scene);
    this.courseIndex = i;
    const c = COURSES[i];
    const race = (this.race = new Race({ course: i, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 3 }));
    const tr = race.track;
    const world = c.world;
    this.sound.setWorld(world);
    const s = (this.scene = new THREE.Scene());
    const look = COURSE_LOOK[i] || COURSE_LOOK[0]; // Sweep C per-course grade
    const rich = (this.rich = true); // every course has the richer look, each with its own theme
    const th = THEMES[i] || THEMES[0];
    this.sunDir = new THREE.Vector3(...th.sun).normalize();
    s.fog = new THREE.Fog(look.fog, 160, 760);
    if (rich) { s.fog.color.set(th.fog); s.fog.near = 100; s.fog.far = th.far; } // the theme's haze
    this.speedLines?.removeFromParent();
    this.speedLines = null;
    this.gradeEl?.remove();
    this.gradeEl = null;
    if (rich) {
      this.speedLines = speedLines(this.quality.low);
      this.camera.add(this.speedLines);
      s.add(this.camera);
      this.gradeEl = h('div', { style: `position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,${th.wash[0]} 100%),linear-gradient(${th.wash[1]},${th.wash[2]})` });
      this.renderer.domElement.after(this.gradeEl);
      this.renderer.domElement.style.filter = this.quality.lite ? '' : 'contrast(1.08) saturate(1.14)';
      this.blurEl?.remove();
      this.blurEl = null;
      if (!calmMotion()) {
        const mask = 'radial-gradient(ellipse at 50% 55%,transparent 42%,#000 92%)';
        this.blurEl = h('div', { style: `position:absolute;inset:0;pointer-events:none;display:none;${this.quality.lite ? 'background:radial-gradient(ellipse at 50% 55%,rgba(255,255,255,0) 45%,rgba(215,240,255,.45) 100%)' : `backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);mask-image:${mask};-webkit-mask-image:${mask}`}` });
        this.renderer.domElement.after(this.blurEl);
      }
    }
    const skyMesh = rich ? themedSky(th, this.sunDir) : makeSky(world);
    skyMesh.material.color.set(look.skyTint); // multiplies the vertex-colour gradient
    s.add(skyMesh);
    { // the course's own painted backdrop (art/pano<N>.webp, N = the course's pano field — each painting
      // depicts that course's real landmark: airport, New Capital, Alex Library, Montaza, Baron Palace)
      const tex = new THREE.TextureLoader().load(`${this.base}art/pano${c.pano}.webp`, () => { ring.visible = true; });
      tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.MirroredRepeatWrapping; tex.repeat.set(2, 0.66); tex.offset.set(0, 0.34);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(800, 800, 560, 48, 1, true), new THREE.MeshBasicMaterial({ map: tex, color: look.panoTint, side: THREE.BackSide, fog: false }));
      ring.visible = false; ring.renderOrder = -9; if (rich) ring.material.color.set(th.pano); // the painted horizon takes the theme's light this.panoMesh = ring; s.add(ring);
    }
    this.sun = rich ? sunGlow(th.sunColor) : makeSun(world);
    s.add(this.sun);
    s.add(new THREE.HemisphereLight(0xffffff, rich ? th.hemi : world === 'glacier' ? 0x4a6a3a : world === 'desert' ? 0x9a8a5a : 0x2a8ab0, 1.6));
    const light = new THREE.DirectionalLight(world === 'sunset' ? 0xffd2a0 : 0xfff6e0, 1.9);
    light.position.set(-300, 400, 200);
    if (rich) { light.color.set(th.light[0]); light.intensity = th.light[1]; light.position.copy(this.sunDir).multiplyScalar(400).setY(Math.max(150, this.sunDir.y * 500)); }
    s.add(light);
    // the ground: sea for the coastal courses, sand for the desert capital, green valleys for the mountain pass
    const groundCol = new THREE.Color(world === 'glacier' ? 0x4f8f3f : world === 'desert' ? 0xdcbc7f : world === 'sunset' ? 0x2a86b8 : 0x18a6d6).multiply(new THREE.Color(look.groundTint));
    const ground = new THREE.Mesh(new THREE.CircleGeometry(1400, 48).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: groundCol }));
    this.water = world !== 'glacier' ? ground : null;
    this.sea = null;
    if (rich) {
      ground.geometry.dispose(); ground.material.dispose();
      if (th.land === 'sea') { this.sea = this.water = makeWater(s.fog, th.water); s.add(this.sea); }
      else {
        const land = new THREE.Mesh(new THREE.CircleGeometry(1400, 48).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: th.ground, map: mottle(90, 90, { base: 220, vary: th.land === 'sand' ? 70 : 120, speck: 40 }) }));
        this.water = null; s.add(land);
      }
    } else s.add(ground);
    // scenery around the course (instanced so phones stay smooth)
    const I = new Instancer();
    const rand = rng(c.id * 97 + 5);
    const samples = [];
    for (let d = 0; d < race.length; d += 16) samples.push(tr.frame(d).p);
    const clear = (x, z, r, top) => {
      for (const p of samples) {
        if (top < p[1] - 12) continue; // well below the flight path
        if (Math.hypot(p[0] - x, p[2] - z) < r + TUBE_X + 8) return false;
      }
      return true;
    };
    const crag = rich ? mountainSet(this.quality.lite, th.rocks, th.snow) : null;
    const islet = rich ? isletSet(th.rocks) : null;
    const sides = Math.ceil(race.length / 26);
    for (let k = 0; k < sides; k++) {
      const d = (k / sides) * race.length;
      const f = tr.frame(d);
      for (const side of [-1, 1]) {
        const off = 30 + rand() * 110;
        const x = f.p[0] + f.r[0] * off * side;
        const z = f.p[2] + f.r[2] * off * side;
        if (rich) {
          const tall = rand() < 0.5;
          const r = tall ? 24 + rand() * 30 : 14 + rand() * 20;
          const hgt = (tall ? 45 + rand() * 75 : 8 + rand() * 16) * th.height;
          if (clear(x, z, r * 1.15, hgt)) { crag(I, x, z, r, hgt, rand); if (rand() < 0.3) houses(I, x - f.r[0] * side * r * 1.05, z - f.r[2] * side * r * 1.05, rand); }
          else if (clear(x, z, 8, 10)) { islet(I, x, z, 9, 5, rand); for (let n = 0; n < 3; n++) palm(I, x + (rand() - 0.5) * 9, 1.5, z + (rand() - 0.5) * 9, 1.2 + rand(), rand() * 6); }
        } else if (world === 'glacier') {
          const r = 25 + rand() * 45;
          const hgt = 60 + rand() * 120;
          if (clear(x, z, r * 0.7, hgt)) mountain(I, x, z, r, hgt, rand);
          else if (clear(x, z, 3, 12)) for (let n = 0; n < 4; n++) pine(I, x + (rand() - 0.5) * 20, 0, z + (rand() - 0.5) * 20, 2 + rand() * 1.5, rand() < 0.3);
        } else {
          const tall = rand() < 0.45;
          const r = tall ? 9 + rand() * 9 : 14 + rand() * 22;
          const hgt = tall ? 30 + rand() * 45 : 5 + rand() * 9;
          if (clear(x, z, r, hgt)) {
            if (tall) cliff(I, x, z, r, hgt, world, rand);
            else {
              island(I, x, z, r, hgt, world);
              for (let n = 0; n < 3 + rand() * 4; n++) { const a = rand() * 6.28; palm(I, x + Math.cos(a) * r * 0.6, hgt * 0.6, z + Math.sin(a) * r * 0.6, 1.4 + rand(), a); }
            }
          }
        }
      }
      // islands or pines right under the course too
      if (k % 2 === 0) {
        const x = f.p[0] + (rand() - 0.5) * 30;
        const z = f.p[2] + (rand() - 0.5) * 30;
        if (world === 'glacier') for (let n = 0; n < 3; n++) pine(I, x + (rand() - 0.5) * 16, 0, z + (rand() - 0.5) * 16, 2 + rand(), false);
        else if (rand() < 0.6) { if (rich) islet(I, x, z, 7 + rand() * 8, 3 + rand() * 4, rand); else island(I, x, z, 10 + rand() * 12, 3 + rand() * 4, world); palm(I, x, 3, z, 1.6, rand() * 6); }
      }
    }
    // far ring of mountains / islands on the horizon
    for (let k = 0; k < 40; k++) {
      const a = (k / 40) * Math.PI * 2 + rand() * 0.1;
      const d = 900 + rand() * 250;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      if (rich) { const r = 90 + rand() * 80; if (clear(x * 0.75, z * 0.75, r, 150)) crag(I, x * 0.75, z * 0.75, r, (110 + rand() * 110) * th.height, rand); }
      else if (world === 'glacier') mountain(I, x, z, 80 + rand() * 80, 160 + rand() * 180, rand);
      else cliff(I, x, z, 30 + rand() * 30, 40 + rand() * 60, world, rand);
    }
    if (rich) addClouds(s, tr, race.length, rand, this.quality.lite, th.clouds);
    if (rich) this._landmarks(s, th, tr, race.length, islet, I, clear, rng(c.id * 31 + 2));
    else for (let k = 0; k < 60; k++) {
      const f = tr.frame(rand() * race.length);
      const side = rand() < 0.5 ? -1 : 1;
      const off = 40 + rand() * 160;
      cloud(I, f.p[0] + f.r[0] * off * side, f.p[1] + 10 + rand() * 60, f.p[2] + f.r[2] * off * side, 2 + rand() * 3, rand);
    }
    if (world === 'glacier') {
      // a canyon of rock walls with dashed lights, like the video
      if (race.canyon) {
        const wallG = new THREE.CylinderGeometry(0.85, 1, 1, 7);
        const wallM = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
        const dashG = new THREE.BoxGeometry(0.4, 0.4, 2.4);
        const dashM = new THREE.MeshBasicMaterial({ color: 0xffffff });
        for (let d = race.canyon[0]; d < race.canyon[1]; d += 7) {
          const f = tr.frame(d);
          for (const side of [-1, 1]) {
            const x = f.p[0] + f.r[0] * side * 16;
            const z = f.p[2] + f.r[2] * side * 16;
            I.add('wall', wallG, wallM, new THREE.Matrix4().compose(new THREE.Vector3(x, (f.p[1] + 26) / 2, z), new THREE.Quaternion(), new THREE.Vector3(9, f.p[1] + 26, 9)), 0x6a707c);
            const lx = f.p[0] + f.r[0] * side * 8.6;
            const lz = f.p[2] + f.r[2] * side * 8.6;
            I.add('dash', dashG, dashM, new THREE.Matrix4().compose(new THREE.Vector3(lx, f.p[1] + 1, lz), new THREE.Quaternion().setFromRotationMatrix(this._basis(f)), new THREE.Vector3(1, 1, 1)), 0xffe07a);
          }
        }
      }
    }
    const before = s.children.length;
    I.build(s);
    if (rich && th.land === 'sea' && !this.quality.lite) this._mirror(s, s.children.slice(before)); // the shore in the water
    // the course pieces
    const built = new THREE.Group(); // bridges, spires and arches: merged below into a few draws
    for (const o of race.obstacles) {
      const f = tr.frame(o.s);
      if (o.kind === 'bridge') {
        const bottom = o.y - o.half;
        const p = tr.pos(o.s, 0, bottom);
        const g = rich ? suspensionBridge((TUBE_X + 6) * 2, p[1], this.env, th.bridge) : makeBridge(world, (TUBE_X + 6) * 2, p[1]);
        g.position.set(p[0], p[1], p[2]);
        g.quaternion.setFromRotationMatrix(this._basis(f));
        built.add(g);
      } else if (o.kind === 'pillar') {
        const p = tr.pos(o.s, o.x, 0);
        const g = rich ? rockSpire(p[1] + 22 + (o.s % 7) * 2, th.spire) : makePillar(world, p[1] + 22 + (o.s % 7) * 2);
        g.position.set(p[0], 0, p[2]);
        built.add(g);
      } else {
        const p = tr.pos(o.s, o.x, o.y);
        const g = makeArch(world, o.inner, p[1]);
        if (rich) rockPillar(g, th.spire[0]);
        g.position.set(p[0], p[1], p[2]);
        g.quaternion.setFromRotationMatrix(this._basis(f));
        built.add(g);
      }
    }
    bakeStatic(built, { chunk: 260, axis: 'x' });
    s.add(built);
    // rings
    const geoN = ringGeometry(world, false, 4.6);
    const geoG = ringGeometry(world, true, 4.6);
    this.ringModels = race.rings.map((g) => {
      const m = makeRing(g.golden ? geoG : geoN);
      const p = tr.pos(g.s, g.x, g.y);
      m.position.set(p[0], p[1], p[2]);
      m.quaternion.setFromRotationMatrix(this._basis(tr.frame(g.s)));
      s.add(m);
      return m;
    });
    // the dashed guide to the next ring
    this.guide = [];
    const dashG = new THREE.BoxGeometry(0.22, 0.22, 1.6);
    const dashM = new THREE.MeshBasicMaterial({ color: 0xffe07a, transparent: true, opacity: 0.9 });
    for (let k = 0; k < 14; k++) { const d = new THREE.Mesh(dashG, dashM); s.add(d); this.guide.push(d); }
    // planes
    this.env?.dispose();
    this.env = this.rich ? skyEnvironment(this.renderer) : null;
    this.planeModels = race.planes.map((p) => {
      const P = this.rich ? null : this.planePics; // the rich course flies real 3D planes, shining in the evening sun
      const key = { player: 'plane_01', racer: 'plane_02', jet: 'plane_09', biplane: 'plane_03' }[p.id] || 'plane_04';
      let m;
      if (P && P[key]) {
        // the painted plane (seen from behind), always facing the camera
        m = makeBillboardVehicle(THREE, { c: P[key] }, 3.6);
        m.body = { rotation: { set() {} } }; m.prop = null; m.flame = { visible: false, scale: { set() {}, setScalar() {} } };
      } else if (this.rich) m = p.id === 'player' ? choosePlane(this.save.plane, this.env) : shine(makePlane(p.id), this.env);
      else m = makePlane(p.id);
      if (this.rich) m.root.scale.setScalar(p.id === 'player' ? 1.6 : 1.25); // drawn larger than the flat pictures needed
      s.add(m.root);
      return m;
    });
    this.trails = this.rich ? wingTrails() : null;
    if (this.trails) s.add(this.trails);
    this.flyby = race.planes.map(() => 0);
    this.cam = null;
    this.camUp = new THREE.Vector3(0, 1, 0);
    this._mapPath();
  }

  _mapPath() {
    const tr = this.race.track;
    const pts = [];
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (let d = 0; d < this.race.length; d += 20) { const p = tr.frame(d).p; pts.push(p); minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minZ = Math.min(minZ, p[2]); maxZ = Math.max(maxZ, p[2]); }
    const sc = 74 / Math.max(maxX - minX, maxZ - minZ);
    const cx = (minX + maxX) / 2;
    const cz = (minZ + maxZ) / 2;
    this.map = { to: (p) => [50 + (p[0] - cx) * sc, 50 + (p[2] - cz) * sc], pts };
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      if (this.mode !== 'play' || this.paused) return;
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
      try { root.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
    });
    root.addEventListener('pointermove', (e) => {
      if (!this.drag || e.pointerId !== this.drag.id) return;
      this.drag.dx = e.clientX - this.drag.x;
      this.drag.dy = e.clientY - this.drag.y;
    });
    const up = (e) => { if (this.drag && e.pointerId === this.drag.id) this.drag = null; };
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    root.addEventListener('click', (e) => { if (e.target.closest('button') && !e.target.closest('.ar-boost')) this.sound.play('tap'); }, true);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (e.type === 'keydown') {
        if (this.mode === 'play' && (k === ' ' || k === 'shift' || k === 'b')) { this._boost(); e.preventDefault(); }
        if (k === 'escape' || k === 'p') this.pause();
        if (k.startsWith('arrow') || 'wasd'.includes(k)) { this.keys.add(k); e.preventDefault(); }
      } else this.keys.delete(k);
    };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => {
      if (document.hidden) { if (this.mode === 'play') this.pause(); this.sound.suspend(); } else if (!this.paused) this.sound.resume();
    };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'ar-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    this._tapped = false;
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => {
      this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused ? 'block' : 'none';
    }, 700);
  }

  _steer() {
    let x = 0;
    let y = 0;
    if (this.drag) {
      const k = this.u * 13;
      x = this.drag.dx / k;
      y = -this.drag.dy / k;
    }
    const K = this.keys;
    if (K.has('arrowleft') || K.has('a')) x -= 1;
    if (K.has('arrowright') || K.has('d')) x += 1;
    if (K.has('arrowup') || K.has('w')) y += 1;
    if (K.has('arrowdown') || K.has('s')) y -= 1;
    this.race.setSteer(x, y);
  }

  _boost() {
    if (this.mode !== 'play' || this.paused || !this.race) return;
    if (!this.race.boost()) { if (this.race.state === 'race' && this.race.player.boost <= 0) this.sound.play('no'); }
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _mute(style) {
    const b = h('button', { class: 'ar-round ar-mute', style, 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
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
  _toastEl() { this.toastEl = h('div', { class: 'ar-toast' }); return this.toastEl; }
  toast(text, secs = 1.6) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }
  _corner() { return 'top:max(calc(var(--u)*2),env(safe-area-inset-top));inset-inline-start:calc(var(--u)*3)'; }

  showMenu() {
    this.mode = 'menu';
    this.paused = false;
    this.sound.setMode('menu');
    this._build(Math.min(this.save.unlocked, COURSES.length) - 1);
    this._clear();
    const list = COURSES.map((c, i) => {
      const locked = i + 1 > this.save.unlocked;
      const stars = this.save.stars[c.id] ?? 0;
      return h('button', {
        class: `ar-course${locked ? ' lock' : ''}${i + 1 === this.save.unlocked ? ' next' : ''}`, 'aria-label': name(c),
        onclick: () => { if (locked) { this.sound.play('no'); this.toast(t('locked')); return; } this.startCourse(i); },
      },
      h('span', { class: 'no' }, String(c.id).padStart(2, '0')),
      h('span', { class: 'nm' }, h('b', {}, name(c)), h('span', {}, locked ? '🔒' : '★'.repeat(stars) + '☆'.repeat(3 - stars))),
      this.save.best[c.id] ? h('span', { class: 'lp' }, `⏱ ${clock(this.save.best[c.id])}`) : null,
      h('span', { class: 'lp' }, t('laps')));
    });
    const cardsGot = postcards(this.save).filter((e) => e.got).length;
    this.layer.append(
      h('button', { class: 'ar-round', style: this._corner(), 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, getLang() === 'en' ? '←' : '→'),
      h('div', { class: 'ar-dim', style: 'background:rgba(8,14,30,.25)' },
        h('div', { class: 'ar-card' },
          h('h2', { class: 'ar-big' }, '✈️ ', t('title')),
          h('div', { class: 'ar-courses' }, list),
          h('div', { class: 'ar-duo' }, this._planeButton(),
            h('button', { class: 'ar-cbtn alt', onclick: () => this.showPostcards() }, '✉️ ', t('postcards'), ' ', num(cardsGot), '/', num(COURSES.length))),
          h('button', { class: 'ar-cbtn', onclick: () => this.startCourse(Math.min(this.save.unlocked, COURSES.length) - 1) }, '▶ ', t('play')))),
      this._toastEl(),
      this._mute('top:max(calc(var(--u)*2),env(safe-area-inset-top));inset-inline-end:calc(var(--u)*3)'),
    );
    // nine courses scroll on a phone: start the list where the child is
    const box = this.layer.querySelector('.ar-courses'), next = box && box.querySelector('.ar-course.next');
    if (next) box.scrollTop += Math.max(0, next.getBoundingClientRect().bottom - box.getBoundingClientRect().bottom);
  }

  /** Postcard album: one card per stop on the tour, derived from the save (postcards()). An earned card shows
   *  the stop's own panorama painting, its name and a true one-line fact; a card not yet earned stays a
   *  silhouette secret. Read-only — nothing new is stored. */
  showPostcards() {
    this.mode = 'postcards';
    this._clear();
    const en = getLang() === 'en';
    const cards = postcards(this.save).map((e) => {
      const c = e.course;
      const pic = h('img', { class: `ar-cardpic${e.got ? '' : ' lock'}`, src: `${this.base}art/pano${c.pano}.webp`, alt: '' });
      if (!e.got) return h('div', { class: 'ar-postcard lock' }, pic,
        h('div', { class: 'pc-nm' }, '✉️ ', '؟؟؟'),
        h('div', { class: 'pc-fact' }, t('cardLocked')));
      return h('div', { class: 'ar-postcard' }, pic,
        h('div', { class: 'pc-nm' }, name(c), ' ', h('span', { class: 'pc-stars' }, '★'.repeat(e.stars) + '☆'.repeat(3 - e.stars))),
        h('div', { class: 'pc-fact' }, en ? e.fact.en : e.fact.ar));
    });
    this.layer.append(
      h('div', { class: 'ar-dim', style: 'background:rgba(8,14,30,.45)' },
        h('div', { class: 'ar-card wide' },
          h('h2', {}, '✉️ ', t('postcards')),
          h('div', { class: 'ar-sub' }, t('postcardsSub')),
          h('div', { class: 'ar-postcards' }, cards),
          h('button', { class: 'ar-cbtn alt', onclick: () => this.showMenu() }, t('menu')))),
      this._toastEl(),
    );
  }

  /** The child's plane: its picture on the menu button. A picture of each plane is drawn once with the game's own renderer. */
  _planePics() { return this.planePhotos || (this.planePhotos = this._photographPlanes()); }

  _planeButton() {
    const en = getLang() === 'en';
    const chosen = planeChoice(this.save.plane);
    const p = PLANE_CHOICES.find((x) => x.id === chosen);
    const pic = this._planePics()[chosen];
    return h('button', { class: 'ar-cbtn alt ar-myplane', 'aria-label': en ? `Choose your plane: ${p.en}` : `اختار طيارتك: ${p.ar}`, onclick: () => this.showPlanes() },
      pic ? h('img', { src: pic, alt: '' }) : '✈️', en ? 'My plane' : 'طيارتي');
  }

  /** Its own screen, so the list of courses keeps its room. */
  showPlanes() {
    this.mode = 'postcards';
    this._clear();
    const en = getLang() === 'en';
    const pics = this._planePics();
    const chosen = planeChoice(this.save.plane);
    this.layer.append(
      h('div', { class: 'ar-dim', style: 'background:rgba(8,14,30,.4)' },
        h('div', { class: 'ar-card' },
          h('h2', { class: 'ar-big' }, en ? 'Choose your plane' : 'اختار طيارتك'),
          h('div', { class: 'ar-planes' }, PLANE_CHOICES.map((p) => h('button', {
            class: `ar-plane${p.id === chosen ? ' on' : ''}`, 'data-plane': p.id, 'aria-label': en ? p.en : p.ar, 'aria-pressed': p.id === chosen ? 'true' : 'false',
            onclick: () => { this.save.plane = p.id; this._saveNow(); this.sound.play('tap'); if (!en) this.voice.playClip(`plane_${p.id}_1`); this.showMenu(); },
          }, pics[p.id] ? h('img', { src: pics[p.id], alt: '' }) : '✈️', h('span', {}, en ? p.en : p.ar)))),
      )),
      this._toastEl(),
    );
  }

  _photographPlanes() {
    const out = {};
    if (!this.renderer) return out;
    try {
      const env = skyEnvironment(this.renderer);
      const size = new THREE.Vector2(); this.renderer.getSize(size);
      this.renderer.setSize(200, 132, false);
      const cam = new THREE.PerspectiveCamera(36, 200 / 132, 0.1, 100);
      cam.position.set(5.6, 4.2, -6.4); cam.lookAt(0, 0, 0.1);
      for (const p of PLANE_CHOICES) {
        const scene = new THREE.Scene(); scene.background = new THREE.Color(0x8fd0f4);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x4a6a9a, 1.8));
        const sun = new THREE.DirectionalLight(0xfff2d8, 2); sun.position.set(4, 8, -3); scene.add(sun);
        const m = choosePlane(p.id, env); scene.add(m.root);
        this.renderer.render(scene, cam);
        out[p.id] = this.renderer.domElement.toDataURL('image/png');
        freeTree(scene);
      }
      this.renderer.setSize(size.x, size.y, false);
      env.dispose();
    } catch (_) { /* the buttons then show an icon instead */ }
    return out;
  }

  startCourse(i) {
    this._build(i);
    this.mode = 'play';
    this.paused = false;
    this.drag = null;
    this.sound.setMode('play');
    this._hud();
    this.voice.say(`place_${COURSES[i].id}`);
  }

  _hud() {
    this._clear();
    const mapCanvas = h('canvas', { width: 200, height: 200 });
    this.hud = {
      pos: h('div', { class: 'n' }),
      lap: h('div', { class: 'ar-chip' }),
      timer: h('div', { class: 'ar-timer' }, clock(0)),
      speed: h('b', {}, num(0)),
      boost: h('button', { class: 'ar-boost', 'aria-label': t('boost') }, h('i', {}, '»'), t('boost')),
      hint: h('div', { class: 'ar-hint' }, t('steer')),
      count: h('div', { class: 'ar-count ar-big' }),
      map: mapCanvas,
      mapCtx: mapCanvas.getContext('2d'),
    };
    this.hud.boost.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this._boost(); });
    this.layer.append(
      h('button', { class: 'ar-round', style: 'top:max(calc(var(--u)*2),env(safe-area-inset-top));right:calc(var(--u)*3)', 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, 'II'),
      h('div', { class: 'ar-pos ar-big' }, this.hud.pos, this.hud.lap),
      this.hud.timer,
      this._mute(),
      h('div', { class: 'ar-mapwrap' }, mapCanvas),
      h('div', { class: 'ar-speed ar-big' }, this.hud.speed, h('span', {}, t('kmh')), this.hud.alt = h('span', { class: 'ar-alt' })),
      this.hud.boost,
      this.hud.hint,
      this.hud.count,
      this._toastEl(),
    );
    this._hc = {};
    this.hintT = 6;
    this.mapT = 0;
  }

  pause() {
    if (this.mode !== 'play' || this.paused) return;
    this.paused = true;
    this.drag = null;
    this.sound.suspend();
    const dim = h('div', { class: 'ar-dim' }, h('div', { class: 'ar-card' },
      h('h2', {}, t('paused')),
      h('button', { class: 'ar-cbtn', onclick: () => { dim.remove(); this.paused = false; this.sound.resume(); } }, '▶ ', t('resume')),
      h('button', { class: 'ar-cbtn alt', onclick: () => { this.sound.resume(); this.startCourse(this.courseIndex); } }, '↻ ', t('restart')),
      h('button', { class: 'ar-cbtn alt', onclick: () => { this.sound.resume(); this.showMenu(); } }, t('menu'))));
    this.layer.append(dim);
  }

  _results() {
    const r = this.race.result;
    const i = this.courseIndex;
    const c = COURSES[i];
    this.mode = 'results';
    this.voice.say(r.place === 1 ? 'win' : 'lose');
    const firstFinish = this.save.stars[c.id] === undefined; // this finish earns the stop's postcard
    this.save.stars[c.id] = Math.max(this.save.stars[c.id] ?? 0, r.stars);
    if (!this.save.best[c.id] || r.time < this.save.best[c.id]) this.save.best[c.id] = Math.round(r.time * 100) / 100;
    if (i + 2 > this.save.unlocked && i + 1 < COURSES.length) this.save.unlocked = i + 2;
    this._saveNow();
    const got = [r.stars >= 1, r.place <= 2, r.place === 1];
    got.forEach((g, k) => { if (g) setTimeout(() => this.sound.play('star', k), 300 + k * 250); });
    const last = i + 1 >= COURSES.length;
    const dim = h('div', { class: 'ar-dim' }, h('div', { class: 'ar-card' },
      h('div', { class: 'ar-medal' }, ['🥇', '🥈', '🥉', '🏅'][r.place - 1]),
      h('h2', {}, last ? t('allDone') : t('finish')),
      h('div', { style: 'font-weight:900;font-size:calc(var(--u)*3.6);text-align:center' }, `${t('place')} ${num(r.place)}   ⏱ ${clock(r.time)}   ⭕ ${num(r.rings)}/${num(r.of)}`),
      h('div', { class: 'ar-row3' }, ['s1', 's2', 's3'].map((k, n) => h('div', { class: got[n] ? '' : 'off' }, h('b', {}, '⭐'), t(k)))),
      firstFinish ? h('div', { class: 'ar-newcard' }, '✉️ ', t('cardNew'), ' ', name(c), '!') : null,
      h('div', { style: 'display:flex;gap:calc(var(--u)*2);flex-wrap:wrap;justify-content:center' },
        !last ? h('button', { class: 'ar-cbtn', onclick: () => this.startCourse(i + 1) }, t('next'), ' ▶') : h('button', { class: 'ar-cbtn', onclick: () => this.startCourse(0) }, '▶ ', t('playAgain')),
        h('button', { class: 'ar-cbtn alt', onclick: () => this.startCourse(i) }, '↻ ', t('again')),
        h('button', { class: 'ar-cbtn alt', onclick: () => this.showMenu() }, t('menu')))));
    this.layer.append(dim);
  }

  _pop(text) {
    const tag = h('div', { class: 'ar-pop', style: `left:50%;top:44%` }, text);
    this.layer.append(tag);
    setTimeout(() => tag.remove(), 900);
  }

  _count(text) {
    const c = this.hud.count;
    c.textContent = text;
    c.classList.remove('pop');
    void c.offsetWidth;
    c.classList.add('pop');
  }

  // ---- playing ------------------------------------------------------------------------------------------------------

  _playFrame(dt, time) {
    const race = this.race;
    this._steer();
    const events = race.step(dt);
    for (const e of events) {
      switch (e.type) {
        case 'count': this.sound.play('count'); if (e.n >= 3) this.voice.say('count'); this._count(num(e.n)); break;
        case 'go': this.sound.play('go'); this.voice.say('go'); this._count(t('go')); break;
        case 'ring':
          this.sound.play('ring', e);
          this.voice.say('pickup');
          if (e.full) this.sound.play('full');
          this.ringModels[e.k].userData.flash = 0.45;
          if (e.golden) this._pop('+ ⚡');
          if (e.full && !this.toldBoost) { this.toldBoost = true; this.toast(t('boostNow'), 2.4); }
          break;
        case 'miss': this.sound.play('miss'); break;
        case 'boost': this.sound.play('boost'); this.voice.say('nitro'); break;
        case 'bump': this.sound.play('bump'); this.voice.say('bump'); this.shake = 0.6; this._pop(t('bump')); break;
        case 'edge': if (!this._edgeT || time - this._edgeT > 0.6) { this.sound.play('edge'); this._edgeT = time; } break;
        case 'lap': this.sound.play('lap'); this.voice.say('lap'); this.toast(t('lapNow'), 2); break;
        case 'finish':
          this.sound.play('finish');
          this._count('🏁');
          setTimeout(() => this.mode === 'play' && this._results(), 2200);
          break;
        default:
      }
    }
    // a rival zooming past makes a fly-by
    const me = race.progress(race.player);
    race.planes.forEach((p, k) => {
      if (k === 0) return;
      const d = race.progress(p) - me;
      const side = Math.sign(d);
      if (this.flyby[k] && side !== this.flyby[k] && Math.abs(d) < 15 && race.state === 'race') this.sound.play('flyby');
      this.flyby[k] = side;
    });
    // the first tips fade after a while
    if (race.state === 'race') {
      this.hintT -= dt;
      if (this.hintT < 0 && this.hintT > -dt * 1.5) this.hud.hint.textContent = t('rings');
      this.hud.hint.style.opacity = this.hintT > -6 ? 1 : 0;
    }
    this._sync(dt, time);
    this._hudUpdate(dt);
  }

  _hudUpdate(dt) {
    const race = this.race;
    const p = race.player;
    const hc = this._hc;
    const place = race.place;
    if (hc.place !== place) { hc.place = place; this.hud.pos.innerHTML = ''; this.hud.pos.append(num(place), h('small', {}, `/${num(race.planes.length)}`)); }
    const lap = Math.min(LAPS, p.lap + 1);
    if (hc.lap !== lap) { hc.lap = lap; this.hud.lap.textContent = `${t('lap')} ${num(lap)}/${num(LAPS)}`; }
    if (race.state !== 'done') this.hud.timer.textContent = clock(race.state === 'count' ? 0 : race.time - race.startT);
    const kmh = Math.round(p.speed * KMH);
    const alt = Math.max(0, Math.round(this.race.track.pos(p.s, p.x, p.y)[1]));
    if (hc.alt !== alt && this.hud.alt) { hc.alt = alt; this.hud.alt.textContent = `⛰ ${num(alt)} ${t('metres')}`; }
    if (hc.kmh !== kmh) { hc.kmh = kmh; this.hud.speed.textContent = num(kmh); }
    const pct = Math.round(p.charge * 100);
    const cls = p.boost > 0 ? 'ar-boost on' : p.charge >= 0.3 ? 'ar-boost ready' : 'ar-boost';
    if (hc.pct !== pct || hc.cls !== cls) { hc.pct = pct; hc.cls = cls; this.hud.boost.style.setProperty('--p', pct); this.hud.boost.className = cls; }
    this.mapT -= dt;
    if (this.mapT <= 0) { this.mapT = 0.1; this._drawMap(); }
  }

  _drawMap() {
    const g = this.hud.mapCtx;
    const { to, pts } = this.map;
    g.clearRect(0, 0, 200, 200);
    g.save();
    g.scale(2, 2);
    g.lineWidth = 3.4;
    g.strokeStyle = 'rgba(255,255,255,.9)';
    g.beginPath();
    pts.forEach((p, i) => { const [x, y] = to(p); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    g.closePath();
    g.stroke();
    const dot = (p, color, r) => { const [x, y] = to(this.race.track.frame(p.s).p); g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = '#1c2a4a'; g.lineWidth = 1; g.stroke(); };
    this.race.planes.forEach((p, k) => { if (k) dot(p, RIVAL_COLORS[p.id], 3.4); });
    dot(this.race.player, '#e8322a', 4.6);
    g.restore();
  }

  _sync(dt, time) {
    const race = this.race;
    const tr = race.track;
    race.planes.forEach((p, k) => {
      const m = this.planeModels[k];
      const pos = tr.pos(p.s, p.x, p.y);
      m.root.position.set(pos[0], pos[1], pos[2]);
      m.root.quaternion.setFromRotationMatrix(this._basis(tr.frame(p.s)));
      const wob = p.bump > 0 ? Math.sin(time * 28) * 0.35 : 0;
      m.body.rotation.set(Math.max(-0.5, Math.min(0.5, p.vy * 0.035)), -p.vx * 0.02, p.bank * 1.1 + wob);
      if (m.prop) { m.prop.rotation.z += dt * (20 + p.speed * 0.9); m.prop.userData.disc.material.opacity = p.speed > 5 ? 0.22 : 0.05; }
      m.flame.visible = p.boost > 0;
      if (m.flame.visible) m.flame.scale.set(1, 1, 0.8 + Math.random() * 0.5);
    });
    // rings: the next one glows; a ring just flown through pops
    const next = race.nextRing().k;
    this.ringModels.forEach((m, k) => {
      const ud = m.userData;
      const isNext = k === next && race.state !== 'done';
      ud.glow.visible = isNext || ud.flash > 0;
      ud.m.emissiveIntensity = isNext ? 0.35 + Math.sin(time * 6) * 0.15 : 0.12;
      if (ud.flash > 0) { ud.flash = Math.max(0, ud.flash - dt); m.scale.setScalar(1 + (0.45 - ud.flash) * 0.8); ud.glow.material.opacity = ud.flash; } else { m.scale.setScalar(1); ud.glow.material.opacity = 0.25; }
    });
    // dashed guide from the plane to the next ring (and on to the one after)
    const pl = race.player;
    const g1 = race.nextRing();
    const g2 = race.rings[(g1.k + 1) % race.rings.length];
    const L = race.length;
    const d1 = (g1.s - pl.s + L) % L;
    const show = race.state !== 'done';
    this.guide.forEach((d, k) => {
      const f = (k + 1) / (this.guide.length + 1);
      const along = f * (d1 + 40);
      let s;
      let x;
      let y;
      if (along < d1) { const a = along / d1; s = pl.s + along; x = pl.x + (g1.x - pl.x) * a; y = pl.y + (g1.y - pl.y) * a; } else { const a = (along - d1) / ((g2.s - g1.s + L) % L || 1); s = pl.s + along; x = g1.x + (g2.x - g1.x) * a; y = g1.y + (g2.y - g1.y) * a; }
      const pos = tr.pos(s, x, y - 1.6);
      d.position.set(pos[0], pos[1], pos[2]);
      d.quaternion.setFromRotationMatrix(this._basis(tr.frame(s)));
      d.visible = show && along > 6;
    });
    // camera: behind and above the player's plane, leaning a little into turns
    const portrait = this.cw < this.ch;
    const back = this.rich ? (portrait ? 12.5 : 9.4) : portrait ? 15 : 12.5; // close behind, as in the video
    const lift = this.rich ? (portrait ? 3.8 : 2.8) : portrait ? 4.6 : 3.8;
    const want = V(tr.pos(pl.s - back, pl.x * 0.8, pl.y * 0.8 + lift));
    const look = V(tr.pos(pl.s + 16, pl.x * 0.9, pl.y * 0.9 + 0.8));
    if (this.mode === 'menu') {
      const a = time * 0.25;
      const f = tr.frame(pl.s);
      want.copy(V(tr.pos(pl.s, Math.sin(a) * 9 - 6, 9 + Math.sin(a * 0.7) * 2))).addScaledVector(V(f.t), -15 - Math.cos(a) * 4); // behind the start, never inside a parked rival
      look.copy(V(tr.pos(pl.s + 10, 0, 0)));
    }
    if (!this.cam) { this.cam = want.clone(); this.look = look.clone(); }
    this.cam.lerp(want, Math.min(1, dt * 6));
    this.look.lerp(look, Math.min(1, dt * 8));
    this.shake = Math.max(0, (this.shake ?? 0) - dt * 1.5);
    const sh = this.shake * 0.6;
    this.camera.position.set(this.cam.x + (Math.random() - 0.5) * sh, this.cam.y + (Math.random() - 0.5) * sh, this.cam.z);
    const f = tr.frame(pl.s);
    const upv = V(f.u).applyAxisAngle(V(f.t), -pl.bank * (this.rich && !calmMotion() ? 0.6 : 0.25)); // the world tips with the turn
    this.camUp.lerp(upv, Math.min(1, dt * 4));
    this.camera.up.copy(this.camUp);
    this.camera.lookAt(this.look);
    const fov = this.baseFov + (pl.boost > 0 ? 10 : 0) + Math.min(6, pl.speed / 20);
    if (Math.abs(this.camera.fov - fov) > 0.05) { this.camera.fov += (fov - this.camera.fov) * Math.min(1, dt * 3); this.camera.updateProjectionMatrix(); }
    // the sun stays far away in the sky behind the course
    if (this.panoMesh) this.panoMesh.position.set(this.camera.position.x, this.camera.position.y + 40, this.camera.position.z);
    this.sun.position.copy(this.camera.position).add((this.rich ? this.sunDir.clone() : new THREE.Vector3(-0.5, 0.45, -0.6).normalize()).multiplyScalar(this.rich ? 760 : 820));
    this.sun.lookAt(this.camera.position);
    // engine sound follows the speed
    this.sound.engine(pl.speed * KMH, pl.boost > 0, true);
  }

  // ---- loop ----------------------------------------------------------------------------------------------------------

  _frame() {
    const dt = Math.min(this.clock.getDelta(), 0.1);
    const time = this.clock.elapsedTime;
    this._adapt(dt);
    if (!this.race) return;
    if (this.mode === 'play' && !this.paused) this._playFrame(dt, time);
    else if (this.mode === 'results') { this.race.step(dt); this._sync(dt, time); } else if (this.mode === 'menu' || this.mode === 'postcards') {
      // parked in the menu: idle engines, slow orbit
      this.race.player.speed = 0;
      this._sync(dt, time);
      this.sound.engine(120, false, true);
    }
    if (this.sea) this.sea.material.uniforms.time.value = time;
    if (this.blurEl) { const fast = this.mode === 'play' && !this.paused && this.race.player.boost > 0; this.blurEl.style.display = fast ? 'block' : 'none'; }
    this.trails?.userData.step(this.planeModels[this.race.planes.findIndex((p) => p.id === 'player')], this.race.player.boost > 0 ? 0.6 : 0.2);
    this.speedLines?.userData.step(dt, this.race.player.boost > 0, this.mode === 'play' && !this.paused);
    this.renderer.render(this.scene, this.camera);
  }

  _adapt(dt) {
    this.frames.push(dt);
    if (this.frames.length < 45) return; // react within a second or two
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
      if (this.scene) this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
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

const api = {
  start(el, config, post) {
    const g = new Game(el, config || {}, post);
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.AirRace = api;
export default api;
