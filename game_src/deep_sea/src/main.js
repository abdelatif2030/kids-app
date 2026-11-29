// «بُوري في البحر الأحمر» — Bouri of the Red Sea. Entry: window.DeepSea.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// Bouri the grey mullet in a 3D Red Sea: drag to swim, tap the red button to dash. Eat creatures smaller than you
// to grow, keep away from bigger predators (a red "!" warns before they lunge). No timer and no lives: swim at
// your own pace through Hurghada Reef, Ras Mohammed (hunt squid), the Blue Hole (grow big enough to devour the
// reef shark), Dolphin House, the Great Wreck, Elphinstone, Wadi El Gemal, the Hamata Islands, Abu Nuhas (hunt
// the wreck's treasure), El Gouna (plant a coral garden), Marsa Alam (follow the glowing pearl trail), Ras
// Hankorab (escort the baby turtles) and the Nabq Mangroves (find the hidden baby fish), and collect the reef
// album. No network, no links, no ads.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Sea, LEVELS, SPECIES, EAT, DANGER, normalizeSave, albumEntries, factClipName, escortZone } from './sim.js';
import { mat, basic, ball, makeFish, makeDolphin, sandTexture, causticTexture, makeRock, makeArch, makeCoral, makeTreasure, makeWreck, makeRootArch } from './models.js';
import { Sound } from './audio.js';
import { applyBackdrop } from '../../cozy_kit/art.js';
import { setLang, setGirl, getLang, t, num, name } from './i18n.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';

const SEA_CLIPS = { go: 2, pickup: 2, trick: 2, nitro: 2, charge: 2, near: 2, bump: 2, win: 2, lose: 2 };
import { CSS, h } from './ui.js';

const lowEnd = () => (navigator.deviceMemory ?? 4) <= 3 || (navigator.hardwareConcurrency ?? 4) <= 4;
const webglOk = () => {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch (_) {
    return false;
  }
};
const U = (cm) => cm / 10;

let _dot;
function dotTexture() {
  if (_dot) return _dot;
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0.5)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 32);
  _dot = new THREE.CanvasTexture(c);
  return _dot;
}

class Glow {
  constructor(scene, n, size, color, normal = false, opacity = 1) {
    this.n = n;
    this.pos = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    this.g = new THREE.BufferGeometry();
    this.g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.pts = new THREE.Points(this.g, new THREE.PointsMaterial({ color, size, map: dotTexture(), transparent: true, depthWrite: false, opacity, blending: normal ? THREE.NormalBlending : THREE.AdditiveBlending }));
    this.pts.frustumCulled = false;
    scene.add(this.pts);
    this.i = 0;
    for (let k = 0; k < n; k++) this.pos[k * 3 + 1] = -500;
  }
  emit(x, y, z, vx, vy, vz, life = 0.8) {
    const k = this.i++ % this.n;
    this.pos.set([x, y, z], k * 3);
    this.vel.set([vx, vy, vz], k * 3);
    this.life[k] = life;
  }
  burst(x, y, z, n = 14, power = 3, life = 0.6) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      this.emit(x, y, z, Math.cos(a) * power * Math.random(), Math.random() * power, Math.sin(a) * power * Math.random(), life * (0.6 + Math.random() * 0.6));
    }
  }
  update(dt, rise = 0) {
    for (let k = 0; k < this.n; k++) {
      if (this.life[k] <= 0) continue;
      this.life[k] -= dt;
      this.vel[k * 3 + 1] += rise * dt;
      for (let a = 0; a < 3; a++) this.pos[k * 3 + a] += this.vel[k * 3 + a] * dt;
      if (this.life[k] <= 0) this.pos[k * 3 + 1] = -500;
    }
    this.g.attributes.position.needsUpdate = true;
  }
}

const BIOME = {
  reef: { pic: 'bg_reef', bg: 0x2a9ac8, fog: 0x3aa8c8, near: 8, far: 70, sand: ['#e8dcc0', '#d8ccaa'], hemi: [0xd8f8ff, 0x4a7a8a, 1.9], sun: 1.3, rock: 0x6a9a9a },
  kelp: { pic: 'bg_kelp', bg: 0x1f8a8a, fog: 0x2a8a8a, near: 8, far: 60, sand: ['#c8c0a0', '#b8b090'], hemi: [0xc8f8e8, 0x3a5a4a, 1.7], sun: 1.0, rock: 0x5a8a7a },
  night: { pic: 'bg_night', bg: 0x0a1a48, fog: 0x0c2058, near: 7, far: 56, sand: ['#4a5a7a', '#3a4a6a'], hemi: [0x7a9aff, 0x1a2a4a, 1.2], sun: 0.5, rock: 0x3a4a7a },
  wreck: { pic: 'bg_wreck', bg: 0x2a6a5a, fog: 0x2a6a5a, near: 7, far: 52, sand: ['#8a8060', '#7a7050'], hemi: [0xa8d8c8, 0x2a3a2a, 1.4], sun: 0.8, rock: 0x6a5a3a },
  abyss: { pic: 'bg_abyss', bg: 0x120830, fog: 0x1a0a40, near: 5, far: 48, sand: ['#3a2a5a', '#2a1a4a'], hemi: [0x8a5ae8, 0x0a0a2a, 0.8], sun: 0.25, rock: 0x3a2a5a },
  trench: { pic: 'bg_trench', bg: 0x061a30, fog: 0x08203a, near: 6, far: 55, sand: ['#3a4a5a', '#2a3a4a'], hemi: [0x5a7ab8, 0x0a1a2a, 0.9], sun: 0.3, rock: 0x2a3a4a },
  // Certification Sweep A: stops 7–8 get their OWN palettes (they shared stop 1/2's in 2F). Same shipped
  // plates, but different water, light, sand and rock — plus look-specific dressing in _buildSea below.
  lagoon: { pic: 'bg_reef', bg: 0x2fd8a8, fog: 0x4ad8b0, near: 9, far: 78, sand: ['#f0e6b8', '#e2d498'], hemi: [0xeafff2, 0x5a9a6a, 2.1], sun: 1.55, rock: 0x7aa86a },
  islands: { pic: 'bg_kelp', bg: 0x1a86d8, fog: 0x2a96d8, near: 9, far: 74, sand: ['#eee2bc', '#ddd0a2'], hemi: [0xe8f8ff, 0x4a7a6a, 2.0], sun: 1.45, rock: 0x8a9a7a },
  // Free-development wave: stops 9–13 each get their OWN palette + look dressing (same rule as Sweep A: no two
  // stops share a background). Plates are reused (no new image files); water, light, sand and rock all differ.
  wreckdeep: { pic: 'bg_wreck', bg: 0x14383a, fog: 0x1a4040, near: 7, far: 54, sand: ['#7a6a4a', '#665836'], hemi: [0xa8d8c8, 0x2a2a1a, 1.1], sun: 0.55, rock: 0x5a4a3a },
  garden: { pic: 'bg_reef', bg: 0x2ab8d8, fog: 0x3ac0d8, near: 9, far: 76, sand: ['#f2e4c0', '#e2d2a8'], hemi: [0xf0faff, 0x5a8a7a, 2.0], sun: 1.5, rock: 0x8aa88a },
  nightglow: { pic: 'bg_trench', bg: 0x040a24, fog: 0x060e30, near: 5, far: 46, sand: ['#2a3050', '#1e2440'], hemi: [0x6a8aff, 0x0a1030, 0.9], sun: 0.18, rock: 0x232a4a },
  beach: { pic: 'bg_reef', bg: 0x3ac8d8, fog: 0x4ad0dc, near: 9, far: 80, sand: ['#f6ecc4', '#ecdcae'], hemi: [0xffffff, 0x6a9a7a, 2.2], sun: 1.6, rock: 0x9ab88a },
  mangrove: { pic: 'bg_kelp', bg: 0x1a6a4a, fog: 0x226a4a, near: 8, far: 62, sand: ['#9a8a62', '#877550'], hemi: [0xd8f8d0, 0x2a4a2a, 1.6], sun: 0.9, rock: 0x4a5a3a },
};

class Game {
  constructor(el, config, post) {
    this.el = el;
    this.post = post || (() => {});
    setLang(config.lang);
    setGirl(config.gender === 'girl');
    this.age = Number(config.age) || 5;
    this.save = normalizeSave(config.save);
    this.base = config.base || './';
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: config.gender === 'girl', clips: SEA_CLIPS });
    this.voice.setMuted(this.sound.muted);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    this.quality = { low: lowEnd() };
    if (!document.getElementById('ds-style')) document.head.append(h('style', { id: 'ds-style', text: CSS }));
    this.root = h('div', { class: 'ds-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._unit();
    if (!webglOk()) {
      this.root.append(h('div', { class: 'ds-loading' }, h('div', {}, t('noWebgl'), ' ', h('button', { class: 'ds-btn ghost', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.loading = h('div', { class: 'ds-loading' }, t('loading'));
    this.root.append(this.loading);
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.quality.low, powerPreference: 'high-performance' });
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.quality.low ? 1.25 : 1.6);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    // G1 perf hook (the certification sweeps noted the game never exposed renderer.info): last frame's counts.
    window.__deepSeaPerf = () => ({ calls: this.renderer.info.render.calls, triangles: this.renderer.info.render.triangles });
    this.root.prepend(this.renderer.domElement);
    this.layer = h('div', { class: 'ds-layer' });
    this.root.append(this.layer);
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);
    this.camPos = new THREE.Vector3(0, 4, 8);
    this.camLook = new THREE.Vector3(0, 0, 0);
    this.input = { pointer: null, keys: new Set(), mx: 0, mz: 0 };
    this.mode = 'menu';
    this.paused = false;
    this._bind();
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this.frames = [];
    this.goodWin = 0;
    this.clock = new THREE.Clock();
    this._buildScene();
    this._fonts().then(() => {
      this.loading.remove();
      this._buildSea(0);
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
    this.land = this.cw > this.ch * 1.15;
    this.root.classList.toggle('ds-land', this.land);
  }

  _resize() {
    this._unit();
    if (!this.renderer) return;
    this.renderer.setSize(this.cw, this.ch, false);
    this.camera.aspect = this.cw / this.ch;
    this.camera.fov = this.land ? 48 : 62;
    this.camera.updateProjectionMatrix();
  }

  // ---- the sea --------------------------------------------------------------------------------------------------------

  _buildScene() {
    const s = (this.scene = new THREE.Scene());
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x334455, 1.5);
    s.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xe8f8ff, 1.2);
    this.sun.position.set(-10, 40, 10);
    s.add(this.sun);
    this.player = makeFish('player');
    s.add(this.player.root);
    this.bubbles = new Glow(s, 260, 0.35, 0xe8f8ff, true, 0.75);
    this.motes = new Glow(s, 220, 0.12, 0xd8f0ff, true, 0.6);
    this.bits = new Glow(s, 160, 0.3, 0xffe8a0);
    this.ink = new Glow(s, 120, 3, 0x1a1a2a, true, 0.7);
    this.models = new Map();
    this.warnTags = new Map();
  }

  _buildSea(index) {
    if (this.seaIndex === index && this.sea) return;
    if (this.sea) { this.scene.remove(this.sea); this.sea.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
    this.seaIndex = index;
    const lv = LEVELS[index];
    const B = BIOME[lv.look || lv.biome];
    this.biome = lv.biome;
    this.sound.setWorld(lv.biome);
    const g = (this.sea = new THREE.Group());
    this.scene.add(g);
    this.scene.background = new THREE.Color(B.bg);
    applyBackdrop(THREE, this.scene, this.base, B.pic, () => this.seaIndex === index);
    // the nightglow dive reuses the trench plate, so dim the backdrop itself: Marsa Alam at night must read
    // near-black against the Blue Hole's twilight (every other sea keeps the plate at full strength)
    this.scene.backgroundIntensity = lv.look === 'nightglow' ? 0.35 : 1;
    this.scene.fog = new THREE.Fog(B.fog, 14, 70);
    this.hemi.color.setHex(B.hemi[0]);
    this.hemi.groundColor.setHex(B.hemi[1]);
    this.hemi.intensity = B.hemi[2];
    this.sun.intensity = B.sun;
    this.sun.position.set(-10, 40, 20);
    const half = lv.half;
    const hy = lv.halfY;
    this.hy = hy;
    this.half = half;
    // the sea floor: a sandy slope at the bottom, from the front to far behind
    const floorY = -hy - 1.2;
    this.floorY = floorY;
    const sand = sandTexture(B.sand[0], B.sand[1]);
    sand.repeat.set((half * 2 + 80) / 10, 6);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(half * 2 + 80, 70, 60, 20), new THREE.MeshLambertMaterial({ map: sand }));
    floor.rotation.x = -Math.PI / 2;
    const pos = floor.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const d = pos.getY(i); // after the rotation this is -z (depth)
      pos.setZ(i, Math.sin(x * 0.11) * 0.9 + Math.cos(x * 0.05 + d * 0.2) * 0.8 + Math.max(0, d - 6) * 0.25);
    }
    floor.geometry.computeVertexNormals();
    floor.position.set(0, floorY, -20);
    g.add(floor);
    if (lv.biome !== 'trench') {
      this.caustic = causticTexture();
      this.caustic.repeat.set((half * 2 + 80) / 14, 5);
      const ca = new THREE.Mesh(new THREE.PlaneGeometry(half * 2 + 80, 70), new THREE.MeshBasicMaterial({ map: this.caustic, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }));
      ca.rotation.x = -Math.PI / 2;
      ca.position.set(0, floorY + 1.2, -20);
      g.add(ca);
    } else this.caustic = null;
    const rand = (k) => ((Math.sin(k * 77.7 + index * 19) * 43758.5453) % 1 + 1) % 1;
    // layered rock walls behind (the misty rocky shelves of the video) and rocks on the floor
    for (let row = 0; row < 3; row++) {
      const z = -14 - row * 10;
      for (let x = -half - 20; x < half + 20; x += 9 + rand(row * 50 + x) * 6) {
        const r = makeRock(5 + rand(x + row) * 6, B.rock);
        r.scale.set(1.6, 1.1 + row * 0.5 + rand(x * 3) * 0.6, 1);
        r.position.set(x, floorY + (row === 0 ? 0 : row * 2), z + rand(x) * 4);
        g.add(r);
      }
    }
    for (let i = 0; i < 26; i++) { const r = makeRock(1 + rand(i) * 2.2, B.rock); r.position.set((rand(i + 1) * 2 - 1) * half, floorY, -2 - rand(i + 2) * 8); g.add(r); }
    for (let i = 0; i < 4; i++) { const a = makeArch(B.rock); a.position.set((rand(i + 60) * 2 - 1) * half * 0.8, floorY, -12); g.add(a); }
    // G1: kelp is no longer built as per-segment mesh chains (a tall plant was ~96 draw calls; the kelp
    // seas measured 584–2,515 calls/frame). Plants are collected as descriptors here and built ONCE per
    // sea as two InstancedMeshes (all stems = 1 call, all leaves = 1 call) in _buildKelp() below; the
    // sway math is unchanged — the same chained segment rotations, written into instance matrices.
    this.kelpData = [];
    const kelp = (x, z, h, sc = 1) => { this.kelpData.push({ x, z, h, sc, floorY }); };
    if (lv.biome === 'reef') {
      const cols = [0xff6a8a, 0xffa83a, 0xb86ae8, 0x3ad8c8, 0xffd23a, 0xff4a4a];
      for (let i = 0; i < 70; i++) { const c = makeCoral(i % 3, cols[i % cols.length]); c.position.set((rand(i + 100) * 2 - 1) * half, floorY, -1 - rand(i + 200) * 10); c.rotation.y = rand(i + 300) * 6; c.scale.setScalar(0.8 + rand(i + 400) * 1.2); g.add(c); }
      for (let i = 0; i < 22; i++) kelp((rand(i + 600) * 2 - 1) * half, -3 - rand(i + 700) * 9, hy * 1.2 + rand(i + 500) * hy, 1.2);
      for (let i = 0; i < 6; i++) kelp((rand(i + 650) * 2 - 1) * half, -1.5, hy * 1.5, 1.1); // a few tall kelp just behind the fish, like the video
    } else if (lv.biome === 'kelp') {
      for (let i = 0; i < 70; i++) kelp((rand(i + 600) * 2 - 1) * half, -2 - rand(i + 700) * 18, hy * 1.6 + rand(i + 500) * hy, 1.5);
      for (let i = 0; i < 10; i++) kelp((rand(i + 680) * 2 - 1) * half, -1.5, hy * 1.8, 1.3);
    } else {
      for (let i = 0; i < 40; i++) { const gl = new THREE.Mesh(new THREE.SphereGeometry(0.15, 6, 4), basic([0x5ae8ff, 0xb85aff, 0x5aff8a][i % 3])); gl.position.set((rand(i + 1000) * 2 - 1) * half, floorY + 0.5 + rand(i) * hy * 2, -3 - rand(i + 1100) * 10); g.add(gl); }
    }
    // Certification Sweep A look dressing (build-time only, no per-frame cost): Wadi El Gemal is a seagrass
    // lagoon — dense short grass meadows over the sand; Hamata is an island reef — coral gardens in the kelp.
    if (lv.look === 'lagoon') {
      for (let i = 0; i < 46; i++) kelp((rand(i + 2100) * 2 - 1) * half, -0.8 - rand(i + 2200) * 9, hy * 0.55 + rand(i + 2300) * hy * 0.4, 0.55);
    } else if (lv.look === 'islands') {
      const cols = [0xff8a5a, 0xffd23a, 0x3ad8c8, 0xff6a8a];
      for (let i = 0; i < 30; i++) { const c = makeCoral(i % 3, cols[i % cols.length]); c.position.set((rand(i + 2400) * 2 - 1) * half, floorY, -1 - rand(i + 2500) * 10); c.rotation.y = rand(i + 2600) * 6; c.scale.setScalar(0.9 + rand(i + 2700) * 1.1); g.add(c); }
    }
    // Free-development look dressing (build-time only, zero per-frame cost, zero new image files):
    if (lv.look === 'wreckdeep') {
      // one great tilted wreck lying behind the play lane, with broken cargo scattered around it
      const w = makeWreck(B.rock);
      w.position.set(0, floorY + 0.5, -11);
      w.rotation.y = 0.15;
      g.add(w);
      for (let i = 0; i < 8; i++) { const r = makeRock(1 + rand(i + 3100) * 1.6, B.rock); r.position.set((rand(i + 3200) * 2 - 1) * half, floorY, -3 - rand(i + 3300) * 6); g.add(r); }
    } else if (lv.look === 'garden') {
      // El Gouna is one lush planted garden already: the densest coral dressing of the tour
      const cols = [0xff6a8a, 0xffa83a, 0xb86ae8, 0x3ad8c8, 0xffd23a, 0xff4a4a, 0x5aff8a];
      for (let i = 0; i < 55; i++) { const c = makeCoral(i % 3, cols[i % cols.length]); c.position.set((rand(i + 3400) * 2 - 1) * half, floorY, -1 - rand(i + 3500) * 11); c.rotation.y = rand(i + 3600) * 6; c.scale.setScalar(1 + rand(i + 3700) * 1.3); g.add(c); }
    } else if (lv.look === 'nightglow') {
      // bioluminescent night: extra glow orbs plus a static sparkle field (one Points draw, no per-frame work)
      for (let i = 0; i < 36; i++) { const gl = new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 4), basic([0x5ae8ff, 0x5affc8, 0xb85aff][i % 3])); gl.position.set((rand(i + 3800) * 2 - 1) * half, floorY + 1 + rand(i + 3900) * hy * 1.6, -2 - rand(i + 4000) * 9); g.add(gl); }
      const n = 130;
      const pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { pos[i * 3] = (rand(i + 4100) * 2 - 1) * half; pos[i * 3 + 1] = floorY + 1 + rand(i + 4200) * hy * 2; pos[i * 3 + 2] = -1 - rand(i + 4300) * 8; }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x7affd8, size: 0.32, map: dotTexture(), transparent: true, depthWrite: false, opacity: 0.8, blending: THREE.AdditiveBlending }));
      pts.frustumCulled = false;
      g.add(pts);
    } else if (lv.look === 'beach') {
      // Ras Hankorab shallows: bright seagrass meadows and the turtles' sand-nest mounds along the back
      for (let i = 0; i < 38; i++) kelp((rand(i + 4400) * 2 - 1) * half, -0.8 - rand(i + 4500) * 9, hy * 0.5 + rand(i + 4600) * hy * 0.35, 0.5);
      for (let i = 0; i < 9; i++) { const m = ball(1.1, mat(0xe8d8a8), (rand(i + 4700) * 2 - 1) * half, floorY + 0.2, -7 - rand(i + 4800) * 3, 1.3, 0.45, 1, 10); g.add(m); }
    } else if (lv.look === 'mangrove') {
      // Nabq: a colonnade of mangrove root arches along the floor — the nursery's hiding places
      for (let i = 0; i < 11; i++) { const a = makeRootArch(0x5a4632); a.position.set((rand(i + 4900) * 2 - 1) * half, floorY, -2.5 - rand(i + 5000) * 6); a.rotation.y = rand(i + 5100) * 0.8 - 0.4; a.scale.setScalar(1.1 + rand(i + 5200) * 0.9); g.add(a); }
    }
    // god-rays slanting down from the surface in EVERY world (the aquarium look) — deep worlds (trench/abyss,
    // low sun) get fainter rays via the palette's sun value; static planes, zero per-frame cost
    for (let i = 0; i < 14; i++) {
      const ray = new THREE.Mesh(new THREE.PlaneGeometry(2.5 + rand(i) * 3, hy * 4), new THREE.MeshBasicMaterial({ color: 0xc8f0ff, transparent: true, opacity: 0.025 + B.sun * 0.035, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
      ray.position.set((rand(i + 1200) * 2 - 1) * half, hy, -6 - rand(i + 1300) * 10);
      ray.rotation.set(0, 0, 0.35);
      g.add(ray);
    }
    // bubble columns rise from the floor (as in the video)
    this.columns = Array.from({ length: Math.round(half / 5) }, (_, i) => ({ x: (rand(i + 1500) * 2 - 1) * half, z: -1 - rand(i + 1600) * 6, t: rand(i) }));
    // G1 performance pass: kelp becomes two instanced draws, the static dressing is baked into two
    // merged meshes, and only then do the (animated) dolphins join the sea.
    this._buildKelp(g);
    this._mergeStatics(g);
    this._buildDolphins(g, lv);
  }

  /** G1 kelp instancing. A kelp plant used to be a chain of segment groups with two meshes per segment —
   *  up to ~96 draw calls for one tall plant, thousands per kelp sea. Now every plant is described by the
   *  same chained Object3D skeleton (groups cost no draw calls) and its transforms are written into TWO
   *  InstancedMeshes — all stems in one draw, all leaves in another. The sway itself is byte-identical:
   *  the same per-segment rotation.z the old _ambient applied to the mesh groups. Plants far from the
   *  camera keep their last written pose (they were posed once at build), so the per-frame matrix work
   *  only covers the neighbourhood the child can actually see. */
  _buildKelp(g) {
    this.kelpSys = null;
    const data = this.kelpData || [];
    if (!data.length) return;
    const SEG = 1.4;
    let total = 0;
    const plants = data.map((d) => {
      const n = Math.max(4, Math.round(d.h / SEG));
      const root = new THREE.Object3D();
      root.position.set(d.x, d.floorY, d.z);
      root.scale.setScalar(d.sc);
      const segs = [];
      let parent = root;
      for (let i = 0; i < n; i++) {
        const s = new THREE.Object3D();
        s.position.y = i === 0 ? 0 : SEG;
        parent.add(s);
        segs.push(s);
        parent = s;
      }
      total += n;
      return { root, segs, x: d.x, idx: 0 };
    });
    let at = 0;
    for (const p of plants) { p.idx = at; at += p.segs.length; }
    const stemIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.08, SEG, 5), mat(0x3a8a3a), total);
    const leafIM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 8, 6), mat(0x5aa83a), total);
    for (const im of [stemIM, leafIM]) {
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      im.frustumCulled = false;
      g.add(im);
    }
    const stemLocal = new THREE.Matrix4().makeTranslation(0, SEG / 2, 0);
    const leafLocal = new THREE.Matrix4().compose(
      new THREE.Vector3(0.3, 0.8, 0),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -0.5)),
      new THREE.Vector3(0.9, 0.2, 0.35));
    this.kelpSys = { plants, stemIM, leafIM, stemLocal, leafLocal, tmp: new THREE.Matrix4() };
    this._kelpWrite(0, true);
  }

  _kelpWrite(time, all = false) {
    const ks = this.kelpSys;
    if (!ks) return;
    const cx = this.camLook ? this.camLook.x : 0;
    let wrote = false;
    for (const p of ks.plants) {
      if (!all && Math.abs(p.x - cx) > 70) continue;
      p.segs.forEach((sg, i) => { sg.rotation.z = Math.sin(time * 0.9 + i * 0.5 + p.x) * 0.1; });
      p.root.updateMatrixWorld(true);
      p.segs.forEach((sg, i) => {
        ks.stemIM.setMatrixAt(p.idx + i, ks.tmp.multiplyMatrices(sg.matrixWorld, ks.stemLocal));
        ks.leafIM.setMatrixAt(p.idx + i, ks.tmp.multiplyMatrices(sg.matrixWorld, ks.leafLocal));
      });
      wrote = true;
    }
    if (wrote) {
      ks.stemIM.instanceMatrix.needsUpdate = true;
      ks.leafIM.instanceMatrix.needsUpdate = true;
    }
  }

  /** G1 static merge. The sea's build-time dressing (rocks, arches, corals, glow orbs, the great wreck,
   *  root arches, nest mounds) used to be hundreds of separate one-mesh objects. Everything opaque,
   *  unmapped and non-emissive is baked into TWO meshes — one Lambert vertex-coloured, one Basic
   *  vertex-coloured — with each source material's colour written into a colour attribute. Never touched:
   *  the sand floor (textured), the caustic sheet and god-rays (transparent), particles (Points), the
   *  kelp InstancedMeshes, and anything added later (objectives, dolphins). */
  _mergeStatics(g) {
    const buckets = { lambert: [], basic: [] };
    g.updateMatrixWorld(true);
    g.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh) return;
      const m = o.material;
      if (!m || m.transparent || m.map) return;
      if (m.isMeshLambertMaterial && (!m.emissive || m.emissive.getHex() === 0)) buckets.lambert.push(o);
      else if (m.isMeshBasicMaterial) buckets.basic.push(o);
    });
    const col = new THREE.Color();
    for (const [key, list] of Object.entries(buckets)) {
      if (!list.length) continue;
      const geos = list.map((o) => {
        let geo = o.geometry.clone();
        if (geo.index) geo = geo.toNonIndexed();
        geo.applyMatrix4(o.matrixWorld);
        col.setHex(o.material.color.getHex());
        const n = geo.attributes.position.count;
        const arr = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) arr.set([col.r, col.g, col.b], i * 3);
        geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
        return geo;
      });
      const merged = mergeGeometries(geos, false);
      for (const geo of geos) geo.dispose();
      if (!merged) continue; // merge failed: leave the original meshes exactly as they were
      const mesh = new THREE.Mesh(merged, key === 'lambert'
        ? new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })
        : new THREE.MeshBasicMaterial({ vertexColors: true }));
      g.add(mesh);
      for (const o of list) { if (o.parent) o.parent.remove(o); o.geometry.dispose(); }
    }
  }

  /** G1: Dolphin House (stop 4) finally has dolphins — a pair arcing through the background on a slow
   *  visiting loop, porpoising up and down as they cross. Pure ambient life: no sim state, no interaction,
   *  no save, no voice (they are scenery, like the god-rays). Built AFTER the static merge so their parts
   *  are never baked into the dressing. */
  _buildDolphins(g, lv) {
    this.dolphins = null;
    if (lv.id !== 4) return;
    const pair = [0, 1].map((k) => {
      const d = makeDolphin();
      const sc = k ? 2.1 : 2.6;
      d.root.scale.setScalar(sc);
      g.add(d.root);
      return { root: d.root, tail: d.tail, off: k * 4.5, z: -7 - k * 2.5 };
    });
    this.dolphins = { pair, x: -((this.half || 60) + 24), dir: 1 };
  }

  _dolphinUpdate(dt, time) {
    const D = this.dolphins;
    if (!D) return;
    const span = (this.half || 60) + 24;
    D.x += D.dir * 3.4 * dt;
    if (D.x > span) D.dir = -1;
    if (D.x < -span) D.dir = 1;
    for (const d of D.pair) {
      const x = D.x - D.dir * d.off;
      const y = -1.5 + Math.sin(x * 0.16) * 2.4;
      d.root.position.set(x, y, d.z);
      this._orient(d.root, D.dir, Math.cos(x * 0.16) * 1.1 * D.dir, dt * 5);
      if (d.tail) d.tail.rotation.x = Math.sin(time * 6 + d.off) * 0.35;
      if (Math.random() < dt * 2) this.bubbles.emit(x - D.dir * 2, y - 0.3, d.z + 1, 0, 0.7, 0, 1.4);
    }
  }

  // ---- input --------------------------------------------------------------------------------------------------------

  _bind() {
    const root = this.root;
    for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    root.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('.ds-dim')) return;
      if (this.mode !== 'play' || this.paused) return;
      const r = root.getBoundingClientRect();
      this.input.pointer = e.pointerId;
      this.input.ox = e.clientX - r.left;
      this.input.oy = e.clientY - r.top;
      try { root.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
    });
    root.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.input.pointer) return;
      const r = root.getBoundingClientRect();
      const dx = e.clientX - r.left - this.input.ox;
      const dy = e.clientY - r.top - this.input.oy;
      const l = Math.hypot(dx, dy);
      if (l < this.u * 1.2) { this.input.mx = this.input.mz = 0; return; }
      const k = Math.min(1, l / (this.u * 8)) / l;
      this.input.mx = dx * k;
      this.input.mz = dy * k;
      this.moved = true;
    });
    const up = (e) => { if (e.pointerId === this.input.pointer) { this.input.pointer = null; this.input.mx = this.input.mz = 0; } };
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    root.addEventListener('click', (e) => { if (e.target.closest('button')) this.sound.play('tap'); }, true);
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (e.type === 'keydown') {
        this.input.keys.add(k);
        if (this.mode === 'play' && (k === ' ' || k === 'shift') && !e.repeat) this._dash();
        if (this.mode === 'play' && (k === 'escape' || k === 'p')) this.pause();
      } else this.input.keys.delete(k);
      if (this.mode === 'play' && (k.startsWith('arrow') || k === ' ')) e.preventDefault();
    };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
    this._onVis = () => { if (document.hidden) { if (this.mode === 'play') this.pause(); this.sound.suspend(); } else if (!this.paused) this.sound.resume(); };
    document.addEventListener('visibilitychange', this._onVis);
    this.soundPill = h('button', { class: 'ds-soundpill', onclick: (e) => { e.stopPropagation(); this.sound.unlock(); } }, t('sound'));
    root.append(this.soundPill);
    this._tapped = false;
    root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pill = setInterval(() => { this.soundPill.style.display = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused ? 'block' : 'none'; }, 700);
  }

  // ---- screens ------------------------------------------------------------------------------------------------------

  _clear() { this.layer.replaceChildren(); this.hud = null; this.warnTags.clear(); }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _mute() {
    const b = h('button', { class: 'ds-sq ds-glass', 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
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
  _toastEl() { this.toastEl = h('div', { class: 'ds-toast' }); return this.toastEl; }
  toast(text, secs = 2.2, icon = '🐟', red = false) {
    if (!this.toastEl) return;
    this.toastEl.replaceChildren(h('span', {}, icon), h('span', {}, text));
    this.toastEl.classList.toggle('red', red);
    this.toastEl.classList.add('show');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }

  showMenu() {
    this._endLevel();
    this.mode = 'menu';
    this.paused = false;
    this.sound.setMode('menu');
    this._buildSea(0);
    this._clear();
    this.layer.append(
      h('div', { class: 'ds-top' },
        h('button', { class: 'ds-sq ds-glass', 'aria-label': t('exit'), onclick: () => { this._saveNow(); this.post({ type: 'exit' }); } }, getLang() === 'en' ? '←' : '→'),
        h('div', { style: 'flex:1' }),
        this._mute()),
      h('div', { class: 'ds-logo' }, h('b', {}, t('title')), h('span', {}, t('tagline'))),
      h('div', { class: 'ds-menu' },
        h('button', { class: 'ds-btn', onclick: () => this.showIntro(Math.min(this.save.unlocked, LEVELS.length) - 1) }, t('play')),
        h('button', { class: 'ds-btn ghost', onclick: () => this.showLevels() }, t('levels')),
        h('button', { class: 'ds-btn ghost', onclick: () => this.showAlbum() }, '📖 ', t('album'))),
      this._toastEl(),
    );
  }

  showLevels() {
    this.mode = 'levels';
    this._clear();
    const lvs = LEVELS.map((lv, i) => {
      const locked = lv.id > this.save.unlocked;
      const st = this.save.stars[lv.id] ?? 0;
      return h('button', { class: `ds-lv ${lv.biome}${locked ? ' lock' : ''}`, onclick: () => { if (locked) { this.sound.play('no'); this.toast(t('locked'), 1.8, '🔒'); return; } this.showIntro(i); } },
        h('span', { class: 'n' }, locked ? '🔒' : num(lv.id)),
        h('span', { class: 'nm' }, name(lv), h('small', {}, t('growTo', { n: num(lv.goal) }))),
        h('span', { class: 'st' }, '⭐'.repeat(st) + '☆'.repeat(3 - st)));
    });
    this.layer.append(
      h('div', { class: 'ds-dim' }, h('div', { class: 'ds-card ds-glass' },
        h('h2', {}, t('levels')),
        h('div', { class: 'ds-lvs' }, lvs),
        h('button', { class: 'ds-btn ghost', onclick: () => this.showMenu() }, t('back')))),
      this._toastEl(),
    );
  }

  /** The reef album: one card per stop, featuring a species Bouri meets there. A card opens when its stop is
   * completed (stars > 0, via the pure albumEntries in sim.js); locked cards are silhouettes with a secret line. */
  showAlbum() {
    this.mode = 'album';
    this._clear();
    const en = getLang() === 'en';
    const cards = albumEntries(this.save).map(({ level: lv, unlocked }) => {
      const sp = SPECIES[lv.species];
      return unlocked
        ? h('div', { class: 'ds-acard' },
          h('div', { class: 'ic' }, lv.fish),
          h('div', { class: 'nm' }, name(sp)),
          h('div', { class: 'alt' }, `${name(lv)} · ${en ? sp.ar : sp.en}`),
          h('div', { class: 'fact' }, en ? lv.fact.en : lv.fact.ar),
          h('div', { class: 'st' }, '⭐'.repeat(this.save.stars[lv.id] ?? 0)),
          h('button', {
            class: 'ds-speak', 'aria-label': t('listen'),
            onclick: () => { this.voice.unlock(); this.voice.playClip(factClipName(lv), en ? lv.fact.en : lv.fact.ar); },
          }, '🔊 ', t('listen')))
        : h('div', { class: 'ds-acard lock' },
          h('div', { class: 'ic shadow' }, lv.fish),
          h('div', { class: 'nm' }, '🔒 ؟؟؟'),
          h('div', { class: 'fact' }, t('lockedFact')));
    });
    this.layer.append(
      h('div', { class: 'ds-dim' }, h('div', { class: 'ds-card ds-glass' },
        h('h2', {}, '📖 ', t('album')),
        h('h3', {}, t('albumSub')),
        h('div', { class: 'ds-album' }, cards),
        h('button', { class: 'ds-btn ghost', onclick: () => this.showMenu() }, t('back')))),
      this._toastEl(),
    );
  }

  /** The level card: everything fits on a phone, big and clear (the video's card was cut off). */
  showIntro(i) {
    this.mode = 'intro';
    this._clear();
    this._buildSea(i);
    const lv = LEVELS[i];
    const goal = [t('growTo', { n: num(lv.goal) })];
    if (lv.task) goal.push(t('eatSquid', { n: num(lv.task.n) }));
    if (lv.collect) goal.push(t('findTreasure', { n: num(lv.collect.n) }));
    if (lv.plant) goal.push(t('plantCoral', { n: num(lv.plant.n) }));
    if (lv.trail) goal.push(t('followPearls', { n: num(lv.trail.n) }));
    if (lv.escort) goal.push(t('helpTurtles', { n: num(lv.escort.n) }));
    if (lv.gather) goal.push(t('findFry', { n: num(lv.gather.n) }));
    if (lv.boss) goal.push(t('eatShark'));
    this.layer.append(
      h('div', { class: 'ds-dim' }, h('div', { class: 'ds-card ds-glass' },
        h('div', {}, h('h2', {}, `${t('level')} ${num(lv.id)}`), h('h3', {}, name(lv))),
        h('div', { class: 'ds-row' }, h('div', { class: 'ds-pic' }, lv.boss ? '🦈' : lv.task ? '🦑' : '🐠'), h('div', { class: 'ds-goaltxt' }, goal.join(' '))),
        h('div', { class: 'ds-info' }, '🌊', t('noRush')),
        h('div', { class: 'ds-info star' }, '⭐', t('stars3', { n: num(lv.star3) })),
        h('button', { class: 'ds-btn', onclick: () => this.startLevel(i) }, t('start')),
        h('button', { class: 'ds-btn ghost', onclick: () => this.showMenu() }, t('back')))),
      this._toastEl(),
    );
  }

  startLevel(i) {
    this.voice.say('go');
    this._endLevel();
    this._buildSea(i);
    this.levelIndex = i;
    this.s = new Sea({ level: i, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    this._buildObjectives();
    this.mode = 'play';
    this.paused = false;
    this.moved = false;
    this.player.root.visible = true;
    this.sound.setMode('play');
    this._hud();
    setTimeout(() => this.mode === 'play' && !this.moved && this.toast(t('hint'), 3.5, '👆'), 600);
    this.camPos.set(0, 6, 12);
  }

  _endLevel() {
    for (const m of this.models.values()) this.scene.remove(m.root);
    this.models.clear();
    this.s = null;
  }

  /** Free-dev objective models for the current Sea: built ONCE per level start from the sim's objective
   * points; per frame only transforms/visibility change (no rebuilds). Baby/fry models are drawn larger
   * than life — the same cartoon licence the game already takes with plankton — so a child can see them. */
  _buildObjectives() {
    if (this.objG) {
      if (this.objG.parent) this.objG.parent.remove(this.objG);
      this.objG.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    }
    this.objG = null;
    this.objModels = { pickups: new Map(), spots: new Map(), babies: new Map(), fry: new Map(), pearl: null, zone: null };
    const s = this.s;
    if (!s || !this.sea) return;
    const g = (this.objG = new THREE.Group());
    this.sea.add(g);
    for (const p of s.pickups) {
      const m = makeTreasure();
      m.scale.setScalar(2.2); // oversized on purpose: readable at the far camera distances of a grown Bouri
      m.position.set(p.x, -p.z, -1.6);
      g.add(m);
      this.objModels.pickups.set(p.id, m);
    }
    for (const sp of s.spots) {
      const grp = new THREE.Group();
      grp.scale.setScalar(2);
      grp.position.set(sp.x, -sp.z, -1.6);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.1, 8, 24), new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.85 }));
      grp.add(ring);
      const coral = makeCoral(sp.id % 3, [0xff6a8a, 0xffa83a, 0x3ad8c8][sp.id % 3]);
      coral.position.y = -1.2;
      coral.scale.setScalar(0.15);
      grp.add(coral);
      g.add(grp);
      this.objModels.spots.set(sp.id, { grp, ring, coral });
    }
    if (s.level.trail) {
      const grp = new THREE.Group();
      grp.add(ball(0.85, basic(0x9afff2)));
      grp.add(ball(1.7, basic(0x5ae8ff, { transparent: true, opacity: 0.28, depthWrite: false })));
      g.add(grp);
      this.objModels.pearl = grp;
    }
    for (const fr of s.school) {
      const m = makeFish('fry');
      m.root.scale.setScalar(2.2);
      g.add(m.root);
      this.objModels.fry.set(fr.id, m);
    }
    if (s.level.escort) {
      // a dotted seagrass ring marks the safe meadow (the sim's escortZone for this level)
      const zone = escortZone(s.level);
      const grp = new THREE.Group();
      grp.position.set(zone.x, -zone.z, -2);
      for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; grp.add(ball(0.34, basic(0x5aff8a, { transparent: true, opacity: 0.75 }), Math.cos(a) * 6, Math.sin(a) * 4.2, 0, 1, 1, 1, 8)); }
      g.add(grp);
      this.objModels.zone = grp;
    }
  }

  _syncObjectives(dt, time) {
    const s = this.s;
    if (!s || !this.objG) return;
    const om = this.objModels;
    for (const p of s.pickups) {
      const m = om.pickups.get(p.id);
      if (!m) continue;
      m.visible = !p.got;
      m.position.y = -p.z + Math.sin(time * 2 + p.id) * 0.15;
      m.rotation.y = time * 0.4 + p.id;
    }
    for (const sp of s.spots) {
      const o = om.spots.get(sp.id);
      if (!o) continue;
      o.coral.scale.setScalar(0.15 + sp.prog * 1.15);
      o.ring.material.opacity = sp.done ? 0.22 : 0.6 + Math.sin(time * 3 + sp.id) * 0.25;
    }
    if (om.pearl) {
      const p = s.pearl;
      om.pearl.visible = !!p;
      if (p) {
        om.pearl.position.set(p.x, -p.z + Math.sin(time * 2.4) * 0.2, -1.2);
        om.pearl.scale.setScalar(2 * (1 + Math.sin(time * 4) * 0.15));
      }
    }
    for (const b of s.babies) {
      let m = om.babies.get(b.id);
      if (!m) {
        m = makeFish('turtle');
        m.root.scale.setScalar(3.2);
        this.objG.add(m.root);
        om.babies.set(b.id, m);
      }
      m.root.position.set(b.x, -b.z, -1);
      this._orient(m.root, Math.sin(b.a), -Math.cos(b.a), dt * 6);
    }
    for (const fr of s.school) {
      const m = om.fry.get(fr.id);
      if (!m) continue;
      m.root.position.set(fr.x, -fr.z, fr.found ? -0.9 : -2.2);
      this._orient(m.root, Math.sin(fr.a), -Math.cos(fr.a), dt * 6);
      if (m.tail) m.tail.rotation.y = Math.sin(time * 10 + fr.id) * 0.4;
    }
  }

  _hud() {
    this._clear();
    this.hud = {
      goalT: h('span'),
      bar: h('i', { style: 'width:0%' }),
      cm: h('b'),
      combo: h('div', { class: 'ds-combo' }),
      dash: h('button', { class: 'ds-dash', 'aria-label': 'dash', onclick: (e) => { e.stopPropagation(); this._dash(); } }, '💨'),
    };
    this.layer.append(
      h('div', { class: 'ds-top' }, h('div', { style: 'flex:1' }), h('button', { class: 'ds-sq ds-glass', 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '❚❚')),
      h('div', { class: 'ds-goal ds-glass' }, h('span', { class: 'fish' }, '🐟'), h('div', { class: 'txt' }, this.hud.goalT, h('div', { class: 'bar' }, this.hud.bar)), this.hud.cm),
      this.hud.combo,
      this.hud.dash,
      this._toastEl(),
    );
    this._hc = {};
  }

  _dash() { if (this.s && !this.s.dash()) this.sound.play('no'); }

  pause() {
    if (this.mode !== 'play' || this.paused) return;
    this.paused = true;
    this.input.pointer = null;
    this.input.mx = this.input.mz = 0;
    this.sound.suspend();
    const dim = h('div', { class: 'ds-dim' }, h('div', { class: 'ds-card ds-glass' },
      h('h2', {}, t('paused')),
      h('button', { class: 'ds-btn', onclick: () => { dim.remove(); this.paused = false; this.sound.resume(); this.clock.getDelta(); } }, t('resume')),
      h('button', { class: 'ds-btn ghost', onclick: () => { this.sound.resume(); this.startLevel(this.levelIndex); } }, t('restart')),
      h('button', { class: 'ds-btn ghost', onclick: () => { this.sound.resume(); this.showLevels(); } }, t('levels'))));
    this.layer.append(dim);
  }

  _results() {
    const s = this.s;
    const r = s.result;
    const i = this.levelIndex;
    const lv = LEVELS[i];
    this.mode = 'results';
    this.sound.setMode('menu');
    // every finished swim is a win now (no timer, no lives): record stars/best and unlock the next stop
    this.save.best[lv.id] = Math.max(this.save.best[lv.id] ?? 0, Math.round(r.cm));
    this.save.stars[lv.id] = Math.max(this.save.stars[lv.id] ?? 0, r.stars);
    if (lv.id + 1 > this.save.unlocked && i + 1 < LEVELS.length) this.save.unlocked = lv.id + 1;
    this.sound.play('won');
    this.voice.say('win');
    [0, 1, 2].forEach((k) => k < r.stars && setTimeout(() => this.sound.play('star', k), 700 + k * 280));
    this._saveNow();
    const hasNext = i + 1 < LEVELS.length;
    this.layer.append(h('div', { class: 'ds-dim' }, h('div', { class: 'ds-card ds-glass' },
      h('h2', { style: 'text-align:center;color:#9affe8' }, t('won')),
      h('h3', { style: 'text-align:center' }, `${t('level')} ${num(lv.id)} · ${name(lv)}`),
      h('div', { class: 'ds-stars' }, [1, 2, 3].map((k) => h('span', { class: k <= r.stars ? '' : 'off' }, '⭐'))),
      h('div', { class: 'ds-boxes' },
        h('div', {}, h('small', {}, t('time')), h('b', {}, `${num(r.time)} ${getLang() === 'en' ? 's' : 'ث'}`)),
        h('div', {}, h('small', {}, t('fishEaten')), h('b', {}, num(r.eaten))),
        h('div', {}, h('small', {}, t('finalSize')), h('b', {}, `${num(Math.round(r.cm))} ${t('cm')}`))),
      h('div', { class: 'ds-info star', style: 'justify-content:center' }, t('win')),
      hasNext ? h('button', { class: 'ds-btn', onclick: () => this.showIntro(i + 1) }, t('next')) : h('button', { class: 'ds-btn', onclick: () => this.startLevel(i) }, t('again')),
      h('button', { class: 'ds-btn ghost', onclick: () => this.showLevels() }, t('levels')))));
  }

  // ---- playing ------------------------------------------------------------------------------------------------------

  _playFrame(dt, time) {
    const s = this.s;
    const k = this.input.keys;
    let mx = this.input.mx;
    let mz = this.input.mz;
    if (k.has('arrowleft') || k.has('a')) mx -= 1;
    if (k.has('arrowright') || k.has('d')) mx += 1;
    if (k.has('arrowup') || k.has('w')) mz -= 1;
    if (k.has('arrowdown') || k.has('s')) mz += 1;
    if (mx || mz) this.moved = true;
    s.setMove(mx, mz);
    const before = s.state;
    for (const e of s.step(dt)) this._event(e, s);
    if ((before === 'play' || before === 'boss') && s.state === 'won') setTimeout(() => this.mode === 'play' && this.s === s && this._results(), 1600);
    this._sync(dt, time);
  }

  _event(e, s) {
    const S = this.sound;
    const f = s.fish;
    switch (e.type) {
      case 'eat': {
        const big = e.cm > f.cm * 0.4;
        S.play(big ? 'bigGulp' : 'gulp', e.combo);
        this.voice.say(e.combo >= 3 && e.combo % 3 === 0 ? 'trick' : 'pickup');
        if (e.combo >= 3) { this.hud.combo.textContent = `${t('combo')} ×${num(e.combo)}`; this.hud.combo.classList.remove('pop'); void this.hud.combo.offsetWidth; this.hud.combo.classList.add('pop'); if (e.combo % 3 === 0) S.play('combo'); }
        this.bubbles.burst(e.x, -e.z, 0.4, big ? 18 : 6, 2, 0.8);
        this.bits.burst(e.x, -e.z, 0.4, 6, 2, 0.4);
        const q = this._proj(f.x, -f.z + U(f.cm) * 0.6, 0);
        const p = h('div', { class: 'ds-plus', style: `left:${q.x}px;top:${q.y}px` }, `+${num(Math.max(1, Math.round(e.gain)))} ${t('cm')}`);
        this.layer.append(p);
        setTimeout(() => p.remove(), 800);
        if (e.kind === 'squid' && s.level.task) this.toast(t('squidLeft', { a: num(Math.min(s.squid, s.level.task.n)), b: num(s.level.task.n) }), 1.4, '🦑');
        break;
      }
      case 'dash': S.play('dash'); this.voice.say('nitro'); this.bubbles.burst(f.x, -f.z, 0.4, 14, 3, 0.6); break;
      case 'warn': S.play('warn'); this.voice.say('near'); if (!this._warned) { this._warned = true; this.toast(t('warn'), 2, '❗', true); } break;
      case 'lunge': S.play('lunge'); this.voice.say('near'); break;
      case 'bitten': S.play('bitten'); this.voice.say('bump'); this.shake = 0.5; this.toast(t('bitten'), 1.4, '💥', true); break;
      case 'bait': S.play('bait'); this.voice.say('pickup'); this.toast(t('bait'), 2.2, '🐟'); break;
      case 'ink': S.play('ink'); this.ink.burst(e.x, -e.z, 0, 16, 1.5, 2); break;
      case 'canEat': S.play('combo'); this.voice.say('charge'); this.toast(t('canEat', { x: name(SPECIES[e.kind]) }), 2.4, { plankton: '🟢', shrimp: '🦐', jelly: '🪼', sardine: '🐟', damsel: '🐠', butterfly: '🐠', puffer: '🐡', squid: '🦑', mackerel: '🐟', lantern: '🐟', tuna: '🐟' }[e.kind] || '🐟'); break;
      case 'collect': S.play('star'); this.voice.say('pickup'); this.bits.burst(e.x, -e.z, 0.4, 12, 2, 0.6); this.toast(`${t('gotTreasure')} ${t('treasureTxt', { a: num(e.n), b: num(e.total) })}`, 1.6, '🪙'); break;
      case 'planted': S.play('grow'); this.voice.say('trick'); this.bubbles.burst(e.x, -e.z, 0.4, 14, 2, 0.8); this.toast(`${t('plantedOne')} ${t('coralTxt', { a: num(e.n), b: num(e.total) })}`, 1.6, '🌸'); break;
      case 'pearl': S.play('combo'); this.voice.say('charge'); this.bits.burst(e.x, -e.z, 0.4, 10, 2, 0.6); this.toast(`${t('pearlOne')} ${t('pearlTxt', { a: num(e.n), b: num(e.total) })}`, 1.4, '✨'); break;
      case 'babyJoin': S.play('combo'); this.toast(t('babyJoin'), 1.8, '🐢'); break;
      case 'delivered': S.play('star'); this.voice.say('trick'); this.bubbles.burst(e.x, -e.z, 0.4, 14, 2, 0.8); this.toast(`${t('deliveredOne')} ${t('turtleTxt', { a: num(e.n), b: num(e.total) })}`, 1.8, '🐢'); break;
      case 'fryFound': S.play('gulp'); this.voice.say('pickup'); this.toast(`${t('fryOne')} ${t('fryTxt', { a: num(e.n), b: num(e.total) })}`, 1.4, '🐟'); break;
      case 'boss': S.play('boss'); S.setMode('boss'); this.voice.say('near'); this.toast(t('boss'), 3, '🦈', true); this.shake = 0.6; break;
      case 'won': S.play('grow'); this.voice.say('win'); this.bubbles.burst(f.x, -f.z, 0.4, 60, 5, 1.4); break;
      default:
    }
  }

  _proj(x, y, z) {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    return { x: (v.x * 0.5 + 0.5) * this.cw, y: (-v.y * 0.5 + 0.5) * this.ch, behind: v.z > 1 };
  }

  /** A swimmer seen from the side: turned left or right, nose tipped up or down. */
  _orient(root, vx, vy, k) {
    root.rotation.order = 'YXZ';
    if (Math.abs(vx) > 0.05) root.userData.side = vx >= 0 ? 1 : -1;
    const side = root.userData.side ?? 1;
    const yaw = side * Math.PI / 2;
    const pitch = Math.max(-0.9, Math.min(0.9, Math.atan2(vy, Math.abs(vx) + 0.001)));
    let d = yaw - root.rotation.y;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    root.rotation.y += d * Math.min(1, k);
    root.rotation.x += (-pitch - root.rotation.x) * Math.min(1, k);
  }

  _sync(dt, time) {
    const s = this.s;
    const f = s.fish;
    const L = U(f.cm);
    const pl = this.player;
    pl.root.position.set(f.x, -f.z + Math.sin(time * 1.6) * 0.08, 0);
    pl.root.scale.setScalar(L);
    this._orient(pl.root, Math.sin(f.a) * Math.hypot(f.vx, f.vz) + f.vx * 0.001, -f.vz, dt * 8);
    const sp = Math.hypot(f.vx, f.vz);
    pl.tail.rotation.y = Math.sin(time * (8 + sp * 2)) * (0.3 + Math.min(0.4, sp * 0.04));
    pl.root.visible = !(f.invul > 0 && Math.floor(time * 12) % 2 === 0);
    if (Math.random() < dt * (f.dashT > 0 ? 30 : 2)) this.bubbles.emit(f.x - Math.sin(f.a) * L * 0.5, -f.z + Math.cos(f.a) * L * 0.5, 0.3, 0, 0.8, 0, 1.2);
    const seen = new Set();
    for (const c of s.creatures) {
      seen.add(c.id);
      let m = this.models.get(c.id);
      if (!m) { m = makeFish(c.kind); this.scene.add(m.root); this.models.set(c.id, m); }
      const big = U(c.cm);
      // big fish swim a little further back so they never cover the little player
      m.root.position.set(c.x, -c.z + c.y * 0.2, c.kind === 'jelly' ? -0.5 : -Math.min(3, big * 0.15) + (c.id % 3) * 0.3);
      m.root.scale.setScalar(big);
      if (c.kind === 'jelly') { m.root.rotation.set(0, time * 0.3, 0); if (m.bell) m.bell.scale.y = 1 + Math.sin(time * 3 + c.id) * 0.12; } else this._orient(m.root, Math.sin(c.a), -Math.cos(c.a), dt * 6);
      if (m.tail) m.tail.rotation.y = Math.sin(time * 9 + c.id) * 0.4;
      if (c.kind === 'squid') m.tail.scale.z = 1 + Math.sin(time * 4 + c.id) * 0.25;
      let tag = this.warnTags.get(c.id);
      if (c.warn > 0) {
        if (!tag) { tag = h('div', { class: 'ds-warn' }, '!'); this.layer.append(tag); this.warnTags.set(c.id, tag); }
        const q = this._proj(c.x, -c.z + big * 0.5 + 0.4, 0);
        tag.style.left = `${q.x}px`;
        tag.style.top = `${q.y}px`;
      } else if (tag) { tag.remove(); this.warnTags.delete(c.id); }
    }
    for (const [id, m] of this.models) if (!seen.has(id)) { this.scene.remove(m.root); this.models.delete(id); const tg = this.warnTags.get(id); if (tg) { tg.remove(); this.warnTags.delete(id); } }
    this._syncObjectives(dt, time);
    this._ambient(dt, time);
    // camera: straight from the side (like the video), following the fish; it pulls back as the fish grows
    const dist = (this.land ? 11 : 13) + L * 2.4;
    const halfH = Math.tan((this.camera.fov * Math.PI) / 360) * dist;
    const cy = Math.max(this.floorY + halfH * 0.75, Math.min(this.hy + 2 - halfH * 0.6, -f.z));
    const cx = f.x;
    this.camLook.lerp(new THREE.Vector3(cx, cy, 0), Math.min(1, dt * 4));
    this.camPos.lerp(new THREE.Vector3(cx, cy + dist * 0.12, dist), Math.min(1, dt * 4));
    this.camera.position.copy(this.camPos);
    this.shake = Math.max(0, (this.shake ?? 0) - dt * 2);
    if (this.shake > 0) this.camera.position.add(new THREE.Vector3((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake * 0.5, 0));
    this.camera.lookAt(this.camLook);
    this.scene.fog.near = dist * 0.9;
    this.scene.fog.far = dist + 45;
    this._hudSync(s);
  }

  _ambient(dt, time) {
    if (this.caustic) this.caustic.offset.set(time * 0.015, time * 0.01);
    this._kelpWrite(time);
    this._dolphinUpdate(dt, time);
    const c = this.camLook;
    for (const col of this.columns ?? []) {
      col.t += dt;
      if (col.t > 0.35 && Math.abs(col.x - c.x) < 30) { col.t = 0; this.bubbles.emit(col.x + (Math.random() - 0.5) * 0.3, this.floorY + 0.5, col.z, (Math.random() - 0.5) * 0.2, 2.2, 0, (this.hy * 2 + 2) / 2.2); }
    }
    if (Math.random() < dt * 4) this.bubbles.emit(c.x + (Math.random() - 0.5) * 24, this.floorY ?? -10, -Math.random() * 6, 0, 1.6, 0, 8);
    if (Math.random() < dt * 20) this.motes.emit(c.x + (Math.random() - 0.5) * 24, c.y + (Math.random() - 0.5) * 16, -Math.random() * 10, 0.1, 0.05, 0, 5);
    this.bubbles.update(dt, 0.4);
    this.motes.update(dt);
    this.bits.update(dt, -1);
    this.ink.update(dt);
  }

  _hudSync(s) {
    if (!this.hud) return;
    const hc = this._hc;
    const f = s.fish;
    let goal;
    if (s.state === 'boss') goal = t('boss');
    else {
      const parts = [];
      const lv = s.level;
      if (lv.collect && s.got < lv.collect.n) parts.push(t('treasureTxt', { a: num(s.got), b: num(lv.collect.n) }));
      if (lv.plant && s.planted < lv.plant.n) parts.push(t('coralTxt', { a: num(s.planted), b: num(lv.plant.n) }));
      if (lv.trail && s.pearls < lv.trail.n) parts.push(t('pearlTxt', { a: num(s.pearls), b: num(lv.trail.n) }));
      if (lv.escort && s.delivered < lv.escort.n) parts.push(t('turtleTxt', { a: num(s.delivered), b: num(lv.escort.n) }));
      if (lv.gather && s.found < lv.gather.n) parts.push(t('fryTxt', { a: num(s.found), b: num(lv.gather.n) }));
      parts.push(lv.task && f.cm >= lv.goal ? t('squidLeft', { a: num(s.squid), b: num(lv.task.n) }) : t('growTo', { n: num(lv.goal) }));
      goal = parts.join(' · ');
    }
    if (hc.goal !== goal) { hc.goal = goal; this.hud.goalT.textContent = goal; }
    const w = Math.round(Math.max(0, Math.min(1, (f.cm - s.startCm) / (s.level.goal - s.startCm))) * 100);
    if (hc.w !== w) { hc.w = w; this.hud.bar.style.width = `${w}%`; }
    const cm = `${num(Math.round(f.cm))} ${t('cm')}`;
    if (hc.cm !== cm) { hc.cm = cm; this.hud.cm.textContent = cm; }
    const cd = Math.round((f.dashCd / 2.2) * 100);
    if (hc.cd !== cd) { hc.cd = cd; this.hud.dash.style.setProperty('--cd', cd); }
  }

  // ---- loop ----------------------------------------------------------------------------------------------------------

  _frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const time = this.clock.elapsedTime;
    this._adapt(dt);
    if (this.mode === 'play' && this.s && !this.paused) this._playFrame(dt, time);
    else if (this.mode === 'results' && this.s) this._ambient(dt, time);
    else if (this.mode !== 'play') {
      // menus: the little fish swims back and forth in front of the reef (a side view)
      this._ambient(dt, time);
      const pl = this.player;
      const a = time * 0.35;
      pl.root.visible = true;
      pl.root.position.set(Math.sin(a) * 1.8, -2 + Math.sin(time * 1.3) * 0.4, 0);
      pl.root.scale.setScalar(1.3);
      this._orient(pl.root, Math.cos(a), Math.cos(time * 1.3) * 0.3, dt * 5);
      pl.tail.rotation.y = Math.sin(time * 9) * 0.4;
      this.camPos.lerp(new THREE.Vector3(0, -1, 11), Math.min(1, dt * 1.5));
      this.camLook.lerp(new THREE.Vector3(0, -2, 0), Math.min(1, dt * 1.5));
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(this.camLook);
    }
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
    clearTimeout(this._tt);
    this.sound.dispose();
    this.voice.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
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

void SPECIES; void EAT; void DANGER; void mat;

const api = {
  start(el, config, post) {
    const g = new Game(el, config || {}, post);
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.DeepSea = api;
export default api;
