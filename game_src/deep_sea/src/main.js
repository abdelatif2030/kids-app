// «أسماك الأعماق» — Deep Sea Fish. Entry: window.DeepSea.start(container, config, post).
//   config: { lang, age, gender, save, base }   post: { type: 'save', save } | { type: 'exit' }
// A small fish in a 3D sea: drag to swim, tap the red button to dash. Eat creatures smaller than you to grow, keep
// away from bigger predators (a red "!" warns before they lunge). Twelve seas, each with its own look and its own
// mechanic, four stages each (see levels.js). No network, no links, no ads.
import { disposeScene } from '../../cozy_kit/dispose.js';
import { polish } from '../../cozy_kit/polish.js';
import { enSub } from '../../cozy_kit/ui.js';
import { prop } from '../../cozy_kit/props.js';
import { canvasTexture, softDot } from '../../cozy_kit/scenery.js';
import * as THREE from 'three';
import { Sea, LEVELS, SPECIES, BOSSES, normalizeSave, objective, robotSwim, DASH_CD } from './sim.js';
import { makeTower, GIANTS } from './creatures.js';
import { makeSurface, makeItem, GIFTS } from './feast.js';
import { makeGoal, makeHome, makeHazard, makeVent, makeBoss, DragonTail, glow, TREASURE_ICON } from './world.js';
import { mat, basic, makeFish, sandTexture, causticTexture, makeRock, makeArch, makeCoral, makeKelp } from './models.js';
import { Sound } from './audio.js';
import { bakeStatic, skinMerge } from '../../cozy_kit/merge_static.js';
import { setLang, setGirl, getLang, t, num, name } from './i18n.js';
import { CSS, h } from './ui.js';
import { calmShake } from '../../cozy_kit/motion.js';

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
const U = (cm) => cm / 10;
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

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
  reef: { bg: 0x1a9ae0, fog: 0x2596e0, near: 8, far: 70, sand: ['#e8dcc0', '#d8ccaa'], hemi: [0xd8f8ff, 0x4a7a8a, 1.9], sun: 1.3, rock: 0x1c6ec0 },
  kelp: { bg: 0x1f8a8a, fog: 0x1f9684, near: 8, far: 60, sand: ['#c8c0a0', '#b8b090'], hemi: [0xc8f8e8, 0x3a5a4a, 1.7], sun: 1.0, rock: 0x1c7a62 },
  night: { bg: 0x0a1a48, fog: 0x0c2058, near: 7, far: 56, sand: ['#4a5a7a', '#3a4a6a'], hemi: [0x7a9aff, 0x1a2a4a, 1.2], sun: 0.5, rock: 0x3a4a7a },
  wreck: { bg: 0x2a6a5a, fog: 0x2a7a72, near: 7, far: 52, sand: ['#8a8060', '#7a7050'], hemi: [0xa8d8c8, 0x2a3a2a, 1.4], sun: 0.8, rock: 0x35605a },
  abyss: { bg: 0x120830, fog: 0x1a0a40, near: 5, far: 48, sand: ['#3a2a5a', '#2a1a4a'], hemi: [0x8a5ae8, 0x0a0a2a, 0.8], sun: 0.25, rock: 0x3a2a5a },
  coral: { bg: 0x1ab0d8, fog: 0x2ab0dc, near: 8, far: 72, sand: ['#f4d4c0', '#e8b8a8'], hemi: [0xfff0e8, 0x6a8a8a, 2.0], sun: 1.4, rock: 0x6a5ac0 },
  moon: { bg: 0x0a2040, fog: 0x1a3a70, near: 6, far: 58, sand: ['#5a6a8a', '#4a5a7a'], hemi: [0x9abaff, 0x14243a, 1.1], sun: 0.55, rock: 0x2a4a86 },
  lagoon: { bg: 0x20c8c8, fog: 0x35d0cc, near: 8, far: 72, sand: ['#fff0cc', '#f0dcae'], hemi: [0xffffff, 0x7aa898, 2.1], sun: 1.5, rock: 0x2a9a9a },
  nile: { bg: 0x4a8a58, fog: 0x5a9460, near: 7, far: 54, sand: ['#b89a68', '#a88a58'], hemi: [0xf4f8d0, 0x4a4a2a, 1.7], sun: 1.1, rock: 0x7a7050 },
  vents: { bg: 0x401420, fog: 0x581c28, near: 6, far: 56, sand: ['#4a2a28', '#3a1c1c'], hemi: [0xffb090, 0x2a0a14, 1.2], sun: 0.6, rock: 0x4a2a30 },
  heart: { bg: 0x241458, fog: 0x3a2078, near: 6, far: 60, sand: ['#8a6ab8', '#7a58a8'], hemi: [0xffd8ff, 0x24104a, 1.4], sun: 0.7, rock: 0x5a3a9a },
  trench: { bg: 0x061a30, fog: 0x0c2a5c, near: 6, far: 55, sand: ['#3a4a5a', '#2a3a4a'], hemi: [0x5a7ab8, 0x0a1a2a, 0.9], sun: 0.3, rock: 0x16386a },
};

// rock and coral colours of the towers in each sea, and who glides past behind
const TOWERS = {
  reef: [0x7a9aa0, [0xff6a8a, 0xffa83a, 0xb86ae8, 0xffd23a]],
  kelp: [0x5a8a70, [0x8ac83a, 0x3ad8c8, 0xffd23a, 0xff8a3a]],
  trench: [0x2c3c58, [0x6a5ac8, 0x3ac8e8, 0x8a4ac0]],
  night: [0x33447a, [0x7a8aff, 0xff6ad8, 0x5af0d0]],
  wreck: [0x6a5a40, [0xc88a3a, 0x8ac83a, 0xe86a4a]],
  abyss: [0x2c2050, [0xb85aff, 0x5ae8ff, 0xff5a9a]],
  coral: [0xc87a86, [0xff4a7a, 0xffd23a, 0x4ad8c8, 0xff8a3a, 0xc86aff]],
  moon: [0x42587e, [0x9abaff, 0xc8a8ff, 0x6ae8e8]],
  lagoon: [0xd8b878, [0xff8a7a, 0x3ad8c8, 0xffd23a]],
  nile: [0x8a7a50, [0x6ab83a, 0x9ac83a, 0xd8c86a]],
  vents: [0x3a2026, [0xff6a20, 0xffb030, 0xe83a2a]],
  heart: [0x5a3a90, [0xff7ae8, 0x7ae8ff, 0xffe070, 0xa0ff9a]],
};
// top, middle and bottom of the water of each sea
const WATER = {
  reef: ['#5ee0ff', '#1a9ae8', '#0a4aa8'],
  kelp: ['#8af0d0', '#1fa890', '#0a5458'],
  trench: ['#2a78c8', '#0c3270', '#04102c'],
  night: ['#3a5ac8', '#14246e', '#080c34'],
  wreck: ['#7ae0c8', '#2a8a86', '#123c4a'],
  abyss: ['#6a3ac0', '#2a1466', '#0a0424'],
  coral: ['#80f0f0', '#22b4dc', '#1a5ab4'],
  moon: ['#4a86d8', '#1c4488', '#0a1a48'],
  lagoon: ['#a8fff0', '#2ad0d0', '#0e7aa0'],
  nile: ['#c8e88a', '#5a9a5a', '#274a32'],
  vents: ['#a8485a', '#5a1a30', '#1c0610'],
  heart: ['#b878ff', '#4a28a0', '#120838'],
};
const PARADE = [['turtle'], ['dolphins', 'turtle'], ['manta', 'whale'], ['manta', 'turtle'], ['turtle'], ['whale', 'manta'], ['turtle', 'manta', 'dolphins'], ['whale', 'dolphins'], ['turtle'], ['dolphins', 'manta'], ['manta'], ['whale', 'manta', 'turtle', 'dolphins']];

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
    polish(this.renderer);
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.quality.low ? 1.25 : 1.6);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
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
    this.glimmer = new Glow(s, 90, 0.55, 0xd8a8ff);
    this.models = new Map();
    this.warnTags = new Map();
    this.things = new Map();
    this.goalModels = new Map();
    this.dangerModels = new Map();
    this.rivalModels = [];
    this.ventModels = [];
    this.streamPts = new Glow(s, 240, 0.4, 0xeaffff, false, 0.5);
    this.dragon = new DragonTail(s);
    this.bubbleShield = new THREE.Mesh(new THREE.SphereGeometry(0.72, 24, 16), new THREE.MeshPhongMaterial({ color: 0x9ae0ff, transparent: true, opacity: 0.28, shininess: 140, depthWrite: false }));
    this.bubbleShield.visible = false;
    s.add(this.bubbleShield);
  }

  /** Light falling through the water and shoals far behind: both move gently. */
  _depthDecor(g, half, hy, dark, B, rand) {
    const ray = canvasTexture(64, 256, (c, w, h) => {
      for (let x = 0; x < w; x++) {
        const a = Math.pow(Math.sin((x / w) * Math.PI), 2);
        const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, `rgba(215,248,255,${a})`); gr.addColorStop(1, 'rgba(215,248,255,0)');
        c.fillStyle = gr; c.fillRect(x, 0, 1, h);
      }
    });
    this.rays = [];
    for (let i = 0; i < (dark ? 4 : 11); i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2.5 + rand(i) * 5, hy * 3.4 + 14), new THREE.MeshBasicMaterial({ map: ray, transparent: true, opacity: dark ? 0.07 : 0.13, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      m.position.set(-half - 6 + rand(i * 3 + 1) * (half * 2 + 12), hy * 0.35, -5 - rand(i * 7 + 2) * 14);
      m.rotation.z = -0.32 + rand(i + 9) * 0.1;
      m.userData = { x: m.position.x, k: rand(i + 4) * 6 };
      g.add(m); this.rays.push(m);
    }
    const fishTex = canvasTexture(128, 64, (c) => {
      c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(72, 32, 36, 15, 0, 0, 6.29); c.fill();
      c.beginPath(); c.moveTo(42, 32); c.lineTo(14, 16); c.lineTo(14, 48); c.fill();
      softDot(c, 92, 28, 5, '10,30,60', 1);
    });
    const tints = dark ? [0x3a6a9a, 0x5a4a8a] : [0xffc46a, 0x7ad8ff, 0xff8a9a, 0xb8f07a];
    this.shoals = [];
    for (let s = 0; s < 6; s++) {
      const group = new THREE.Group();
      const mat = new THREE.SpriteMaterial({ map: fishTex, color: tints[s % tints.length], transparent: true, opacity: 0.75, depthWrite: false });
      for (let i = 0; i < 9; i++) { const f = new THREE.Sprite(mat); f.scale.set(1.3, 0.65, 1); f.position.set((rand(s * 20 + i) - 0.5) * 8, (rand(s * 31 + i) - 0.5) * 3.4, rand(i + s) * 2); group.add(f); }
      group.position.set(-half - 15 + rand(s * 5) * (half * 2 + 30), -hy + rand(s * 11 + 3) * hy * 2, -9 - rand(s * 13) * 10);
      group.userData = { v: 0.6 + rand(s + 2), y: group.position.y, k: rand(s + 5) * 6 };
      g.add(group); this.shoals.push(group);
    }
  }

  /** Each sea has its own things on the floor, so no two levels look alike. */
  _landmarks(g, index, half, floorY, rand) {
    const SETS = [
      [['coral', 0xe85a8a], ['coral', 0xffa040], ['starfish', 0xff7a4a], ['shell']], // sunlit reef
      [['shell'], ['starfish', 0xffc040], ['anchor'], ['coral', 0x8ac83a]], // kelp forest
      [['columns'], ['chest'], ['anchor'], ['coral', 0x6a5ac8]], // trench
      [['coral', 0x7a8aff], ['shell'], ['starfish', 0xb07aff], ['chest']], // night reef
      [['anchor'], ['chest'], ['columns'], ['anchor'], ['boat', 0x6a4a32]], // sunken ship
      [['columns'], ['statue', 0x6a7a8a], ['obelisk', 0x7a8a9a], ['chest']], // abyss fortress
      [['coral', 0xff4a7a], ['coral', 0xffd23a], ['coral', 0x4ad8c8], ['shell'], ['starfish', 0xff5a5a]], // coral garden
      [['pyramid', 0x4a5a7a], ['statue', 0x8a9ac8], ['columns'], ['shell']], // moonlit trench
      [['boat', 0x8a5a32], ['shell'], ['anchor'], ['obelisk', 0xd8b878], ['statue', 0xc8a868]], // the Nile
      [['shell'], ['starfish', 0xff7a8a], ['coral', 0xffa040], ['starfish', 0x6a8aff], ['chest']], // turquoise lagoon
      [['starfish', 0xff5a2a], ['coral', 0xe83a2a], ['chest']], // volcanoes
      [['columns'], ['pyramid', 0x8a6ac8], ['chest'], ['statue', 0xd8c8ff], ['coral', 0xff7ae8], ['obelisk', 0xc8a8ff]], // heart of the sea
    ];
    const set = SETS[index % SETS.length];
    const count = Math.min(26, 10 + Math.round(half / 8));
    for (let i = 0; i < count; i++) {
      const [name, colour] = set[i % set.length];
      const x = -half - 4 + ((i + rand(i * 9 + 1)) / count) * (half * 2 + 8);
      const big = name === 'pyramid' || name === 'boat' || name === 'statue';
      const back = big || i % 3 === 0;
      prop(name, g, x, back ? -8 - rand(i + 3) * 5 : -3.5 - rand(i + 3) * 2, {
        y: floorY + (back ? 0.6 : 0), turn: (rand(i + 7) - 0.5) * 1.4, size: big ? 0.55 : 0.6 + rand(i + 11) * 0.6, args: colour === undefined ? [] : [colour],
      });
    }
  }

  _swim() {
    const t = performance.now() / 1000;
    this.surface?.wave(t);
    for (const m of this.giants ?? []) {
      const w = m.userData.swim;
      m.position.x += (w.dir * w.v) / 60;
      if (m.position.x * w.dir > this.half + 16) m.position.x = -w.dir * (this.half + 16);
      m.position.y = w.y + Math.sin(t * 0.5 + w.k) * 0.8;
      m.userData.anim?.(t + w.k);
    }
    for (const r of this.rays ?? []) r.position.x = r.userData.x + Math.sin(t * 0.35 + r.userData.k) * 1.6;
    for (const s of this.shoals ?? []) {
      // they swim one way (the fish face right) and come round again
      s.position.x += s.userData.v / 60;
      if (s.position.x > this.half + 22) s.position.x = -this.half - 22;
      s.position.y = s.userData.y + Math.sin(t * 0.8 + s.userData.k) * 0.5;
    }
  }

  _buildSea(index) {
    if (this.seaIndex === index && this.sea) return;
    if (this.sea) { this.scene.remove(this.sea); disposeScene(this.sea); }
    this.seaIndex = index;
    const lv = LEVELS[index];
    const B = BIOME[lv.look || lv.biome];
    this.biome = lv.biome;
    this.sound.setWorld(lv.biome);
    const g = (this.sea = new THREE.Group());
    this.scene.add(g);
    this.scene.background = new THREE.Color(B.bg);
    // clear bright water, lighter towards the surface (as in the real fish games)
    this.water?.dispose();
    this.water = canvasTexture(8, 256, (cx, w, hh) => {
      const gr = cx.createLinearGradient(0, 0, 0, hh);
      WATER[lv.look || lv.biome].forEach((col, i) => gr.addColorStop(i / 2, col));
      cx.fillStyle = gr; cx.fillRect(0, 0, w, hh);
    });
    this.scene.background = this.water;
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
    const darkSea = lv.biome === 'trench';
    if (!darkSea) {
      this.caustic = causticTexture();
      this.caustic.repeat.set((half * 2 + 80) / 14, 5);
      const ca = new THREE.Mesh(new THREE.PlaneGeometry(half * 2 + 80, 70), new THREE.MeshBasicMaterial({ map: this.caustic, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }));
      ca.rotation.x = -Math.PI / 2;
      ca.position.set(0, floorY + 1.2, -20);
      g.add(ca);
    } else this.caustic = null;
    const rand = (k) => ((Math.sin(k * 77.7 + index * 19) * 43758.5453) % 1 + 1) % 1;
    this._depthDecor(g, half, hy, lv.biome === 'trench', B, rand);
    this.surface = makeSurface(half, hy + 0.2, lv.look || lv.biome);
    this._landmarks(g, index, half, -hy - 1.2, rand);
    // coral towers climb into the open water behind the fish
    const [rockColor, corals] = TOWERS[lv.look || lv.biome];
    for (let i = 0, x = -half - 2; x < half + 6; i++, x += 12 + rand(i + 40) * 6) {
      const tall = hy * (0.55 + rand(i * 5 + 2) * 0.95);
      const tower = makeTower(rockColor, corals, tall, i + index * 3);
      tower.position.set(x, floorY - 0.4, -6.5 - rand(i + 41) * 6);
      g.add(tower);
    }
    // the giants that glide past far behind (alive, so they are added after the merging below)
    const crowd = [];
    PARADE[index % PARADE.length].forEach((kind, k) => {
      const count = Math.max(1, Math.round(half / 45));
      for (let i = 0; i < count; i++) {
        const m = GIANTS[kind]();
        const dir = (i + k) % 2 ? -1 : 1;
        m.rotation.y = dir * Math.PI / 2 - dir * 0.25;
        m.position.set(-half + ((i + 0.3 + k * 0.5) / count) * half * 1.7, -hy * 0.55 + ((i * 2 + k) % 4) * hy * 0.36, -12 - k * 3.5 - rand(i + k) * 3);
        m.userData.swim = { dir, v: 1.2 + rand(i * 3 + k) * 0.8, y: m.position.y, k: rand(i + k * 9) * 6 };
        crowd.push(m);
      }
    });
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
    this.kelps = [];
    const kelp = (x, z, h, sc = 1) => { const k = makeKelp(Math.min(h, (hy * 2) / sc)); k.root.position.set(x, floorY, z); k.root.scale.setScalar(sc); this.kelps.push(k); };
    this.streamBands = [];
    const look = lv.look;
    if (look === 'nile') {
      // reeds and papyrus on the banks, water lilies on the surface
      for (let i = 0; i < 80; i++) kelp((rand(i + 600) * 2 - 1) * half, -2 - rand(i + 700) * 12, hy * 0.5 + rand(i + 500) * hy * 0.8, 0.8);
      for (let i = 0; i < half / 3; i++) {
        const x = (rand(i + 900) * 2 - 1) * half;
        const pad = new THREE.Mesh(new THREE.CircleGeometry(0.9 + rand(i) * 0.6, 14, 0.3, 5.7), new THREE.MeshLambertMaterial({ color: 0x3aa84a, side: THREE.DoubleSide }));
        pad.rotation.x = -Math.PI / 2.5; pad.position.set(x, hy + 0.35, -1 - rand(i + 3) * 5); g.add(pad);
        if (i % 3 === 0) for (let k = 0; k < 6; k++) { const pe = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.6, 6), mat(0xff9ac8, 0x401028)); pe.position.set(x + Math.cos(k) * 0.18, hy + 0.75, pad.position.z + Math.sin(k) * 0.18); pe.rotation.set(Math.sin(k) * 0.6, 0, -Math.cos(k) * 0.6); g.add(pe); }
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2 + rand(i + 5) * 4, 4), mat(0x2a7a3a));
        stem.position.set(x, hy + 0.3 - stem.geometry.parameters.height / 2, pad.position.z); g.add(stem);
      }
    } else if (look === 'lagoon') {
      const cols = [0xff6a8a, 0xffa83a, 0xb86ae8, 0x3ad8c8, 0xffd23a];
      for (let i = 0; i < 40; i++) { const c = makeCoral(i % 3, cols[i % cols.length]); c.position.set((rand(i + 100) * 2 - 1) * half, floorY, -1 - rand(i + 200) * 10); c.scale.setScalar(0.6 + rand(i + 400)); g.add(c); }
      for (let i = 0; i < 40; i++) kelp((rand(i + 600) * 2 - 1) * half, -2 - rand(i + 700) * 8, 3 + rand(i) * 3, 0.9);
    } else if (look === 'vents') {
      for (let i = 0; i < half / 2; i++) {
        const x = (rand(i + 100) * 2 - 1) * half, h = 1 + rand(i + 5) * 4, z = -3 - rand(i + 7) * 11;
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.6 + rand(i) * 1.2, h, 7), mat(0x2a1418));
        spire.position.set(x, floorY + h / 2, z); g.add(spire);
        const ember = new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 4), basic([0xff7a20, 0xffb030, 0xff3a20][i % 3]));
        ember.position.set(x, floorY + h + 0.1, z); g.add(ember);
      }
      for (let i = 0; i < 14; i++) { const crack = new THREE.Mesh(new THREE.PlaneGeometry(3 + rand(i) * 6, 0.35), basic(0xff6a20, { fog: false })); crack.rotation.set(-Math.PI / 2, 0, rand(i + 9) * 3); crack.position.set((rand(i + 31) * 2 - 1) * half, floorY + 1.4, -1 - rand(i + 32) * 5); g.add(crack); }
    } else if (look === 'heart') {
      const cols = [0xff7ae8, 0x7ae8ff, 0xffe070, 0xa0ff9a];
      for (let i = 0; i < half; i++) {
        const x = (rand(i + 100) * 2 - 1) * half, h = 1 + rand(i + 5) * 3.5, z = -2 - rand(i + 7) * 12;
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.6, 0), mat(cols[i % 4], cols[i % 4], 0.55));
        gem.scale.set(0.8, h, 0.8); gem.position.set(x, floorY + h * 0.4, z); gem.rotation.z = (rand(i + 11) - 0.5) * 0.7; g.add(gem);
      }
    } else if (lv.biome === 'reef') {
      const cols = [0xff6a8a, 0xffa83a, 0xb86ae8, 0x3ad8c8, 0xffd23a, 0xff4a4a];
      for (let i = 0; i < 70; i++) { const c = makeCoral(i % 3, cols[i % cols.length]); c.position.set((rand(i + 100) * 2 - 1) * half, floorY, -1 - rand(i + 200) * 10); c.rotation.y = rand(i + 300) * 6; c.scale.setScalar(0.8 + rand(i + 400) * 1.2); g.add(c); }
      for (let i = 0; i < 9; i++) kelp((rand(i + 600) * 2 - 1) * half, -3 - rand(i + 700) * 9, hy * 1.2 + rand(i + 500) * hy, 1.2);
      for (let i = 0; i < 2; i++) kelp((rand(i + 650) * 2 - 1) * half, -1.5, hy * 1.5, 1.1); // a few tall kelp just behind the fish, like the video
    } else if (lv.biome === 'kelp') {
      for (let i = 0; i < 55; i++) kelp((rand(i + 600) * 2 - 1) * half, -4 - rand(i + 700) * 16, hy * 1.6 + rand(i + 500) * hy, 1.5);
      for (let i = 0; i < 5; i++) kelp((rand(i + 680) * 2 - 1) * half, -2.5, hy * 1.5, 1.1);
    } else {
      for (let i = 0; i < 40; i++) { const gl = new THREE.Mesh(new THREE.SphereGeometry(0.15, 6, 4), basic([0x5ae8ff, 0xb85aff, 0x5aff8a][i % 3])); gl.position.set((rand(i + 1000) * 2 - 1) * half, floorY + 0.5 + rand(i) * hy * 2, -3 - rand(i + 1100) * 10); g.add(gl); }
    }
    // light rays slanting down from the surface (not in the trench)
    if (lv.biome !== 'trench') {
      for (let i = 0; i < 14; i++) {
        const ray = new THREE.Mesh(new THREE.PlaneGeometry(2.5 + rand(i) * 3, hy * 4), new THREE.MeshBasicMaterial({ color: 0xc8f0ff, transparent: true, opacity: 0.035, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
        ray.position.set((rand(i + 1200) * 2 - 1) * half, hy, -6 - rand(i + 1300) * 10);
        ray.rotation.set(0, 0, 0.35);
        g.add(ray);
      }
    }
    // Draw-call savers (same look): all the kelp of a 30-unit stretch becomes a few SkinnedMeshes (its segments are the
    // bones that sway), and every other still piece of the sea is merged per material and stretch.
    const stretches = new Map();
    for (const k of this.kelps) {
      const c = Math.floor(k.root.position.x / 30);
      let cg = stretches.get(c);
      if (!cg) { cg = new THREE.Group(); cg.userData.bones = []; stretches.set(c, cg); g.add(cg); }
      cg.add(k.root);
      cg.userData.bones.push(...k.segs);
    }
    for (const cg of stretches.values()) skinMerge(cg, cg.userData.bones, [], { cull: true });
    bakeStatic(g, { chunk: 30, axis: 'x' });
    g.add(this.surface.root);
    this.giants = crowd;
    for (const m of crowd) g.add(m);
    // bubble columns rise from the floor (as in the video)
    this.columns = Array.from({ length: Math.round(half / 5) }, (_, i) => ({ x: (rand(i + 1500) * 2 - 1) * half, z: -1 - rand(i + 1600) * 6, t: rand(i) }));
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

  _clear() { this.layer.replaceChildren(); this.hud = null; this.warnTags.clear(); this.nameTags = []; this.arrow = null; this.dark?.remove(); this.dark = null; }
  _saveNow() { this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) }); }
  _mute() {
    const b = h('button', { class: 'ds-sq ds-glass', 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      this.sound.unlock();
      this.sound.setMuted(!this.sound.muted);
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
        h('button', { class: 'ds-btn ghost', onclick: () => this.showLevels() }, t('levels'))),
      this._toastEl(),
    );
  }

  showLevels() {
    this._endLevel();
    this.mode = 'levels';
    this._clear();
    const lvs = LEVELS.map((lv, i) => {
      const locked = lv.id > this.save.unlocked;
      const st = this.save.stars[lv.id] ?? 0;
      const w = WATER[lv.look];
      return h('button', { class: `ds-lv${locked ? ' lock' : ''}`, style: `background:linear-gradient(160deg,${w[0]},${w[1]} 55%,${w[2]})`, onclick: () => { if (locked) { this.sound.play('no'); this.toast(t('locked'), 1.8, '🔒'); return; } this.showIntro(i); } },
        h('span', { class: 'ic' }, locked ? '🔒' : lv.icon),
        h('span', { class: 'nm' }, `${num(lv.id)}. ${name(lv)}`, enSub(lv, getLang())),
        h('span', { class: 'st' }, '⭐'.repeat(st) + '☆'.repeat(3 - st)));
    });
    this.layer.append(
      h('div', { class: 'ds-dim' }, h('div', { class: 'ds-card ds-glass ds-wide' },
        h('h2', {}, t('levels')),
        h('div', { class: 'ds-lvs' }, lvs),
        h('button', { class: 'ds-btn ghost', onclick: () => this.showMenu() }, t('back')))),
      this._toastEl(),
    );
  }

  /** The words of a stage, for the card, the banner and the goal pill. */
  _stageText(st) {
    const n = num(st.n ?? 0);
    switch (st.type) {
      case 'grow': return [t('sGrow'), '🐟'];
      case 'collect': return [t('sCollect', { n, x: t(`item_${st.item}`) }), TREASURE_ICON(st.item)];
      case 'rings': return [t(st.sky ? 'sSkyRings' : 'sRings', { n }), '⭕'];
      case 'hunt': return [t('sHunt', { n, x: name(SPECIES[st.kind]) }), st.kind === 'squid' ? '🦑' : '🎯'];
      case 'light': return [t('sLight', { n }), '🏮'];
      case 'escort': return [t('sEscort', { n }), '🐠'];
      case 'race': return [t('sRace', { n }), '🏁'];
      case 'survive': return [t(`sSurvive_${st.hazard}`), { hunters: '🦈', jelly: '🪼', nets: '🕸️', logs: '🪵', vents: '🌋' }[st.hazard]];
      default: return [t('sBoss', { x: name(BOSSES[st.boss]) }), BOSSES[st.boss].icon];
    }
  }

  /** The level card: everything fits on a phone, big and clear. */
  showIntro(i) {
    this._endLevel();
    this.mode = 'intro';
    this._clear();
    this._buildSea(i);
    const lv = LEVELS[i];
    this.layer.append(
      h('div', { class: 'ds-dim' }, h('div', { class: 'ds-card ds-glass ds-intro' },
        h('div', {}, h('h2', {}, `${lv.icon} ${t('level')} ${num(lv.id)}`), h('h3', {}, name(lv))),
        h('div', { class: 'ds-twist' }, lv.twist[getLang()]),
        h('ol', { class: 'ds-stages' }, lv.stages.map((st) => { const [txt, icon] = this._stageText(st); return h('li', {}, h('i', {}, icon), h('span', {}, txt)); })),
        h('div', { class: 'ds-info star' }, t('starsHow')),
        h('button', { class: 'ds-btn', onclick: () => this.startLevel(i) }, t('start')),
        h('button', { class: 'ds-btn ghost', onclick: () => this.showLevels() }, t('back')))),
      this._toastEl(),
    );
  }

  startLevel(i, stage = 0, pearls = 0) {
    this._endLevel();
    this._buildSea(i);
    this.levelIndex = i;
    this.s = new Sea({ level: i, stage, pearls, easy: this.age <= 4, seed: (Date.now() & 0xffff) + 1 });
    this.mode = 'play';
    this.paused = false;
    this.moved = false;
    this._setPlayer(this.s.evolved);
    this.player.root.visible = true;
    this.sound.setMode('play');
    this._hud();
    this._buildStatics();
    setTimeout(() => this.mode === 'play' && !this.moved && this.toast(t('hint'), 3.5, '👆'), 2800);
    this.camPos.set(0, 6, 12);
  }

  _setPlayer(evolved) {
    const kind = evolved ? 'dragon' : 'player';
    if (this.playerKind === kind) return;
    this.playerKind = kind;
    this.scene.remove(this.player.root);
    this.player = makeFish(kind);
    this.scene.add(this.player.root);
    this.dragon.trail.length = 0;
    this.dragon.group.visible = false;
  }

  /** Things of this sea that stay for the whole dive: currents, vents, the four rivals, the darkness. */
  _buildStatics() {
    const s = this.s;
    for (const v of s.vents) { const m = makeVent(v, this.floorY, this.hy); this.scene.add(m); this.ventModels.push(m); }
    const tex = canvasTexture(256, 64, (c) => {
      const gr = c.createLinearGradient(0, 0, 0, 64);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = gr; c.fillRect(0, 0, 256, 64);
      c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 8; c.lineCap = 'round'; c.lineJoin = 'round';
      for (const x of [60, 190]) { c.beginPath(); c.moveTo(x, 16); c.lineTo(x + 20, 32); c.lineTo(x, 48); c.stroke(); }
    });
    tex.wrapS = THREE.RepeatWrapping;
    for (const st of s.streams) {
      const m = tex.clone(); m.needsUpdate = true; m.repeat.set((s.half * 2) / 16, 1);
      const band = new THREE.Mesh(new THREE.PlaneGeometry(s.half * 2, st.h * 2), new THREE.MeshBasicMaterial({ map: m, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
      band.position.set(0, -st.z, -1.2);
      if (st.v < 0) { band.scale.x = -1; }
      band.userData = { v: st.v };
      this.scene.add(band);
      this.streamBands.push(band);
    }
    for (const r of s.rivals) { const m = makeFish(r.kind); this.scene.add(m.root); this.rivalModels.push(m); }
    if (s.rivals.length) {
      this.nameTags = s.rivals.map((r) => { const e = h('rb-name', { class: 'ds-name' }, name(r)); this.layer.append(e); return e; });
    }
    if (s.level.feature === 'dark' || s.level.feature === 'deep' || s.level.look === 'heart') {
      this.dark = h('div', { class: 'ds-dark' });
      this.root.insertBefore(this.dark, this.layer);
    }
  }

  _endLevel() {
    for (const m of this.models.values()) this.scene.remove(m.root);
    this.models.clear();
    for (const map of [this.things, this.goalModels, this.dangerModels]) { for (const m of map.values()) this.scene.remove(m); map.clear(); }
    for (const m of [...this.ventModels, ...(this.streamBands ?? [])]) this.scene.remove(m);
    this.ventModels.length = 0;
    if (this.streamBands) this.streamBands.length = 0;
    for (const m of this.rivalModels) this.scene.remove(m.root);
    this.rivalModels.length = 0;
    if (this.homeModel) { this.scene.remove(this.homeModel); this.homeModel = null; }
    if (this.bossModel) { this.scene.remove(this.bossModel.root); this.bossModel = null; }
    this.dragon.group.visible = false;
    this.bubbleShield.visible = false;
    this.s = null;
  }

  _hud() {
    this._clear();
    this.hud = {
      lives: h('div', { class: 'ds-lives ds-glass' }),
      pearls: h('span'),
      timer: h('div', { class: 'ds-timer ds-glass' }, '⏱', h('span')),
      dots: h('div', { class: 'ds-dots' }),
      icon: h('span', { class: 'fish' }),
      goalT: h('span'),
      bar: h('i', { style: 'width:0%' }),
      count: h('b'),
      combo: h('div', { class: 'ds-combo' }),
      banner: h('div', { class: 'ds-banner' }),
      score: h('b'),
      feast: h('span'),
      meter: h('i'),
      powers: h('div', { class: 'ds-powers' }),
      board: h('div', { class: 'ds-board ds-glass' }),
      dash: h('button', { class: 'ds-dash', 'aria-label': 'dash', onclick: (e) => { e.stopPropagation(); this._dash(); } }, '💨'),
    };
    this.arrow = h('div', { class: 'ds-arrow' }, h('i', {}, '➤'), h('span'));
    this.layer.append(
      h('div', { class: 'ds-top' }, this.hud.lives, h('div', { class: 'ds-pearls ds-glass' }, '🦪', this.hud.pearls), h('div', { style: 'flex:1' }), this.hud.timer, h('button', { class: 'ds-sq ds-glass', 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '❚❚')),
      h('div', { class: 'ds-goal ds-glass' }, this.hud.icon, h('div', { class: 'txt' }, this.hud.dots, this.hud.goalT, h('div', { class: 'bar' }, this.hud.bar)), this.hud.count),
      h('div', { class: 'ds-score ds-glass' }, h('div', {}, '⭐ ', this.hud.score), this.hud.feast, h('div', { class: 'bar' }, this.hud.meter)),
      this.hud.powers,
      this.hud.board,
      this.hud.combo,
      this.hud.banner,
      this.arrow,
      this.hud.dash,
      this._toastEl(),
    );
    this._hc = {};
  }

  _stageBanner() {
    const el = this.hud?.banner;
    const s = this.s;
    if (!el || !s) return;
    const [txt, icon] = this._stageText(s.stage);
    el.replaceChildren(h('small', {}, t('task', { a: num(s.stageIndex + 1), b: num(s.level.stages.length) })), h('b', {}, icon), h('span', {}, txt));
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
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
    this.toastEl?.classList.remove('show');
    clearTimeout(this._tt);
    this.dark?.remove();
    this.dark = null;
    if (this.arrow) this.arrow.style.display = 'none';
    this.save.best[lv.id] = Math.max(this.save.best[lv.id] ?? 0, Math.round(r.cm));
    if (r.won) {
      this.save.stars[lv.id] = Math.max(this.save.stars[lv.id] ?? 0, r.stars);
      if (lv.id + 1 > this.save.unlocked && i + 1 < LEVELS.length) this.save.unlocked = lv.id + 1;
      this.sound.play('won');
      [0, 1, 2].forEach((k) => k < r.stars && setTimeout(() => this.sound.play('star', k), 700 + k * 280));
    } else this.sound.play('lost');
    this._saveNow();
    const hasNext = r.won && i + 1 < LEVELS.length;
    const main = hasNext ? h('button', { class: 'ds-btn', onclick: () => this.showIntro(i + 1) }, t('next'))
      : r.won ? h('button', { class: 'ds-btn', onclick: () => this.startLevel(i) }, t('again'))
        : h('button', { class: 'ds-btn', onclick: () => this.startLevel(i, r.stage, r.pearls) }, t('carryOn'));
    this.layer.append(h('div', { class: 'ds-dim' }, h('div', { class: 'ds-card ds-glass' },
      h('h2', { style: 'text-align:center' }, r.won ? t(i + 1 === LEVELS.length ? 'wonAll' : 'won') : r.by === 'time' ? t('lostTime') : t('lostBit')),
      h('h3', { style: 'text-align:center' }, `${t('level')} ${num(lv.id)} · ${name(lv)}`),
      r.won ? h('div', { class: 'ds-stars' }, [1, 2, 3].map((k) => h('span', { class: k <= r.stars ? '' : 'off' }, '⭐'))) : null,
      h('div', { class: 'ds-boxes' },
        h('div', {}, h('small', {}, t('points')), h('b', {}, num(r.score))),
        h('div', {}, h('small', {}, t('fishEaten')), h('b', {}, num(r.eaten))),
        h('div', {}, h('small', {}, t('goldPearls')), h('b', {}, `${num(r.pearls)}/${num(3)}`))),
      r.won ? h('div', { class: 'ds-info star', style: 'justify-content:center' }, t('win')) : null,
      main,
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
    if (s.t === 0) this._stageBanner();
    const tick = Math.ceil(s.left);
    for (const e of s.step(dt)) this._event(e, s);
    if (Math.ceil(s.left) !== tick && s.left <= 10 && s.left > 0 && s.state === 'play') this.sound.play('tick');
    if (before === 'play' && s.state !== 'play') setTimeout(() => this.mode === 'play' && this.s === s && this._results(), s.state === 'won' ? 1800 : 1200);
    this._sync(dt, time);
  }

  _event(e, s) {
    const S = this.sound;
    const f = s.fish;
    const L = U(f.cm);
    switch (e.type) {
      case 'stage': this._stageBanner(); break;
      case 'stageDone': S.play('grow'); this._banner(t('stageDone')); this.bubbles.burst(f.x, -f.z, 0.4, 44, 5, 1.2); this.bits.burst(f.x, -f.z, 0.8, 40, 6, 1); break;
      case 'eat': {
        const big = e.cm > f.cm * 0.5;
        S.play(big ? 'bigGulp' : 'gulp', e.combo);
        if (e.combo >= 3 && e.combo % 3 === 0) { this._banner(`${t('combo')} 🐚 ${num(e.combo)}`); S.play('combo'); }
        this.bubbles.burst(e.x, -e.z, 0.4, big ? 18 : 6, 2, 0.8);
        this.bits.burst(e.x, -e.z, 0.4, 6, 2, 0.4);
        this.chomp = 0.25;
        this._pop(`+${num(e.points)}`, f.x, -f.z + L * 0.55, 'ds-plus');
        if (big) this._pop(t('yum'), e.x, -e.z, 'ds-yum');
        break;
      }
      case 'frenzy': S.play('grow'); this._banner(t(['', '', 'feast2', 'feast3', 'feast4'][e.mult])); break;
      case 'goal': S.play('star', Math.min(2, e.n % 3)); this.bits.burst(e.x, -e.z, 0.8, 36, 5, 0.9); this.bubbles.burst(e.x, -e.z, 0.4, 16, 3, 0.8); this._pop(`${num(Math.min(e.n, e.need))}/${num(e.need)}`, e.x, -e.z + 1, 'ds-yum'); break;
      case 'join': S.play('combo'); this.toast(t('follow'), 2, '🏠'); break;
      case 'splash': S.play('dash'); this.bubbles.burst(e.x, this.hy + 0.2, 0.4, 36, 4.5, 0.7); break;
      case 'take': {
        S.play(e.kind === 'pearl' || e.kind === 'fly' || e.kind === 'star' ? 'star' : 'combo', 1);
        this.bits.burst(e.x, -e.z, 0.6, 22, 3, 0.7);
        if (e.points) this._pop(`+${num(e.points)}`, e.x, -e.z + 0.6, 'ds-plus gold');
        const say = { speed: 'gotSpeed', shield: 'gotShield', magnet: 'gotMagnet', life: 'gotLife' }[e.kind];
        if (say) this.toast(t(say), 1.8, GIFTS[e.kind][0]);
        if (e.kind === 'pearl') this.toast(t('gotPearl', { n: num(e.pearls) }), 2, '🦪');
        break;
      }
      case 'dash': S.play('dash'); this.bubbles.burst(f.x, -f.z, 0.4, 14, 3, 0.6); break;
      case 'warn': S.play('warn'); if (!this._warned) { this._warned = true; this.toast(t('warn'), 2, '❗', true); } break;
      case 'lunge': S.play('lunge'); break;
      case 'bitten': S.play('bitten'); this.shake = 0.6; this.toast(t({ hook: 'hitHook', net: 'hitNet', log: 'hitLog', sting: 'hitSting', vent: 'hitVent' }[e.kind] || 'bitten'), 1.6, '💥', true); break;
      case 'bait': S.play('bait'); this.toast(t('bait'), 2.2, '🐟'); break;
      case 'ink': S.play('ink'); this.ink.burst(e.x, -e.z, 0, 16, 1.5, 2); break;
      case 'ventWarn': S.play('ink'); break;
      case 'vent': S.play('lunge'); this.shake = Math.max(this.shake ?? 0, 0.25); break;
      case 'boss': S.play('boss'); S.setMode('boss'); this.shake = 0.6; break;
      case 'dizzy': S.play('combo'); if (!this._dizzyTold) { this._dizzyTold = true; this.toast(t('dizzy'), 2.4, '⭐'); } break;
      case 'bossHit': S.play('bigGulp', 3); S.play('grow'); this.shake = 0.7; this.bits.burst(e.x, -e.z, 1, 50, 7, 1); this._banner(e.hp ? t('hitBoss', { n: num(e.hp) }) : t('beatBoss')); break;
      case 'evolve': this._setPlayer(true); S.play('won'); this._banner(t('evolve')); this.bits.burst(f.x, -f.z, 1, 120, 9, 1.6); this.shake = 0.5; break;
      case 'won': S.play('grow'); this.bubbles.burst(f.x, -f.z, 0.4, 60, 5, 1.4); this.bits.burst(f.x, -f.z, 1, 90, 8, 1.4); break;
      default:
    }
  }

  _pop(text, x, y, cls) {
    const q = this._proj(x, y, 0);
    const p = h('div', { class: cls, style: `left:${q.x}px;top:${q.y}px` }, text);
    this.layer.append(p);
    setTimeout(() => p.remove(), 900);
  }

  _banner(text) {
    const el = this.hud?.combo;
    if (!el) return;
    el.textContent = text;
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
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
    this.dragon.group.visible = s.evolved;
    pl.root.position.set(f.x, -f.z + Math.sin(time * 1.6) * 0.08, 0);
    this.chomp = Math.max(0, (this.chomp ?? 0) - dt);
    const bite = Math.sin((this.chomp / 0.25) * Math.PI);
    pl.root.scale.set(L * (1 + bite * 0.12), L * (1 + bite * 0.2), L * (1 - bite * 0.1));
    this.bubbleShield.visible = s.power.shield > 0 && (s.power.shield > 2 || Math.floor(time * 5) % 2 === 0);
    this.bubbleShield.position.copy(pl.root.position);
    this.bubbleShield.scale.setScalar(L * 1.05);
    if (s.power.speed > 0) this.bubbles.emit(f.x - Math.sin(f.a) * L * 0.6, -f.z, 0.3, 0, 0.4, 0, 0.6);
    const there = new Set();
    for (const it of s.items) {
      there.add(it.id);
      let m = this.things.get(it.id);
      if (!m) { m = makeItem(it.kind); this.scene.add(m); this.things.set(it.id, m); }
      m.position.set(it.x, -it.z + (it.kind === 'pearl' || it.kind === 'fly' ? 0 : Math.sin(it.t * 2) * 0.2) - (it.kind === 'pearl' ? 0.9 : 0), 0.2);
      if (it.kind === 'fly') m.rotation.z = Math.sin(it.t * 2) * 0.3;
      m.userData.anim(time + it.id, it.open);
    }
    for (const [id, m] of this.things) if (!there.has(id)) { this.scene.remove(m); this.things.delete(id); }
    this._orient(pl.root, Math.sin(f.a) * Math.hypot(f.vx, f.vz) + f.vx * 0.001, -f.vz, dt * 8);
    const sp = Math.hypot(f.vx, f.vz);
    pl.tail.rotation.y = Math.sin(time * (8 + sp * 2)) * (0.3 + Math.min(0.4, sp * 0.04));
    pl.root.visible = !(f.invul > 0 && Math.floor(time * 5) % 2 === 0);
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
    for (const [id, m] of this.models) if (!seen.has(id)) { this.scene.remove(m.root); m.root.traverse((o) => { if (o.isSkinnedMesh) o.skeleton.dispose(); if (o.geometry) o.geometry.dispose(); }); this.models.delete(id); const tg = this.warnTags.get(id); if (tg) { tg.remove(); this.warnTags.delete(id); } }
    if (s.evolved) this.dragon.update(pl.root.position.x - Math.sign(Math.sin(f.a)) * L * 0.25, pl.root.position.y, L, time);
    this._syncWorld(dt, time);
    this._ambient(dt, time);
    // camera: straight from the side (like the video), following the fish; it pulls back as the fish grows
    const dist = 10.5 + L * 2.1;
    const halfH = Math.tan((this.camera.fov * Math.PI) / 360) * dist;
    // a wide screen has its pills over the top: look a little above the fish so it stays clear of them
    const lift = this.land ? halfH * 0.24 : 0;
    const cy = Math.max(this.floorY + halfH * 0.75, Math.min(this.hy + (f.air ? 3.5 : 2) - halfH * 0.35 + lift, -f.z + lift + (f.air ? 1 : 0)));
    const cx = f.x;
    const follow = Math.min(1, dt * (f.air ? 10 : 4)); // a jump is quick: keep up with it
    this.camLook.lerp(new THREE.Vector3(cx, cy, 0), follow);
    this.camPos.lerp(new THREE.Vector3(cx, cy + dist * 0.12, dist), follow);
    this.camera.position.copy(this.camPos);
    this.shake = Math.max(0, (this.shake ?? 0) - dt * 2);
    if (this.shake > 0) this.camera.position.add(new THREE.Vector3((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake * 0.5, 0));
    this.camera.lookAt(this.camLook);
    this.scene.fog.near = dist * 0.9;
    this.scene.fog.far = dist + 45;
    this.camera.updateMatrixWorld();
    this._overlay(s);
    this._hudSync(s);
  }

  /** Goals, dangers, the boss, the home anemone, vents, currents and rivals. */
  _syncWorld(dt, time) {
    const s = this.s;
    const keep = (map, list, make, move) => {
      const there = new Set();
      for (const o of list) {
        there.add(o.id);
        let m = map.get(o.id);
        if (!m) { m = make(o); this.scene.add(m); map.set(o.id, m); }
        move(m, o);
      }
      for (const [id, m] of map) if (!there.has(id)) { this.scene.remove(m); map.delete(id); }
    };
    keep(this.goalModels, s.goals, (o) => makeGoal(o.kind), (m, o) => { m.position.set(o.x, -o.z, 0.1); m.userData.anim(time, o); });
    keep(this.dangerModels, s.hazards, (o) => makeHazard(o, this.hy), (m, o) => m.userData.anim(time, o, this.hy));
    s.vents.forEach((v, i) => this.ventModels[i]?.userData.anim(time, v));
    if (s.home && !this.homeModel) { this.homeModel = makeHome(); this.scene.add(this.homeModel); } else if (!s.home && this.homeModel) { this.scene.remove(this.homeModel); this.homeModel = null; }
    if (this.homeModel) { this.homeModel.position.set(s.home.x, -s.home.z - 1.5, -0.6); this.homeModel.userData.anim(time); }
    const b = s.boss;
    if (b) {
      if (!this.bossModel || this.bossModel.kind !== b.kind) {
        if (this.bossModel) this.scene.remove(this.bossModel.root);
        this.bossModel = makeBoss(b.kind);
        this.bossModel.kind = b.kind;
        this.scene.add(this.bossModel.root);
        this.bossModel.root.position.set(b.x, -b.z, 0);
      }
      const m = this.bossModel;
      const size = b.r * (b.kind === 'octopus' ? 2.3 : 2) * (0.75 + 0.25 * (b.hp / b.max));
      m.root.position.set(b.x, -b.z, -0.4);
      m.root.scale.setScalar(size);
      if (b.kind !== 'octopus') this._orient(m.body, b.dir, b.state === 'charge' ? -b.vz * 0.05 : 0, dt * 6);
      m.anim(time, b.state);
    } else if (this.bossModel) { this.scene.remove(this.bossModel.root); this.bossModel = null; }
    s.rivals.forEach((r, i) => {
      const m = this.rivalModels[i];
      if (!m) return;
      m.root.position.set(r.x, -r.z, -0.3);
      m.root.scale.setScalar(Math.max(0.9, U(s.fish.cm) * 0.85));
      this._orient(m.root, Math.sin(r.a), -Math.cos(r.a), dt * 6);
      if (m.tail) m.tail.rotation.y = Math.sin(time * 10 + i) * 0.4;
    });
    const c = this.camLook;
    for (const band of this.streamBands ?? []) band.material.map.offset.x = -time * Math.abs(band.userData.v) / 16;
    for (const st of s.streams) if (Math.random() < dt * 22) this.streamPts.emit(c.x + (Math.random() - 0.5) * 40, -st.z + (Math.random() - 0.5) * st.h * 1.8, -0.5 + Math.random(), st.v, 0, 0, 1.2);
    if (s.flow && Math.random() < dt * 30) this.streamPts.emit(c.x - 10 + (Math.random() - 0.5) * 30, c.y + (Math.random() - 0.5) * 20, -Math.random() * 3, 6, 0, 0, 2);
    this.streamPts.update(dt);
  }

  /** Name tags, the arrow to the goal and the darkness: pieces of the page that follow the sea. */
  _overlay(s) {
    const f = s.fish;
    s.rivals.forEach((r, i) => {
      const e = this.nameTags?.[i];
      if (!e) return;
      const q = this._proj(r.x, -r.z + Math.max(0.9, U(f.cm) * 0.85) * 0.55, 0);
      e.style.transform = `translate(${q.x}px,${q.y}px) translate(-50%,-100%)`;
      e.style.display = q.x > 0 && q.x < this.cw && q.y > this.ch * 0.2 && q.y < this.ch ? '' : 'none';
    });
    const me = this._proj(f.x, -f.z, 0);
    if (this.dark) {
      const deep = s.level.feature === 'deep';
      const amount = deep ? Math.max(0.15, Math.min(0.86, 0.48 + f.z / s.halfY * 0.42)) : s.level.look === 'heart' ? 0.4 : 0.68;
      const r = this.u * (s.level.look === 'heart' ? 38 : 27) * s.light;
      this.dark.style.background = `radial-gradient(circle at ${Math.round(me.x)}px ${Math.round(me.y)}px, rgba(2,4,18,0) ${Math.round(r)}px, rgba(2,4,18,${(amount * 0.65).toFixed(2)}) ${Math.round(r * 1.7)}px, rgba(2,4,18,${amount.toFixed(2)}) ${Math.round(r * 2.8)}px)`;
    }
    if (!this.arrow) return;
    const o = s.state === 'play' ? objective(s) : null;
    let show = false;
    if (o) {
      const q = this._proj(o.x, -o.z, 0);
      const mx = this.u * 9, top = this.u * 34, bottom = this.u * 30;
      const off = q.x < mx || q.x > this.cw - mx || q.y < top || q.y > this.ch - bottom;
      const onGoal = o.kind !== 'food';
      show = off || onGoal;
      if (show) {
        const x = Math.max(mx, Math.min(this.cw - mx, q.x));
        const y = off ? Math.max(top, Math.min(this.ch - bottom, q.y)) : q.y - this.u * 13;
        const ang = off ? Math.atan2(q.y - y || q.y - me.y, q.x - x || q.x - me.x) : Math.PI / 2;
        this.arrow.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
        this.arrow.firstChild.style.transform = `rotate(${ang}rad)`;
        const label = o.kind === 'home' ? '🏠' : o.kind === 'boss' ? (s.boss.state === 'dizzy' ? t('now') : '') : '';
        if (this.arrow.lastChild.textContent !== label) this.arrow.lastChild.textContent = label;
        this.arrow.classList.toggle('food', !onGoal);
      }
    }
    this.arrow.style.display = show ? '' : 'none';
  }

  _ambient(dt, time) {
    if (this.caustic) this.caustic.offset.set(time * 0.015, time * 0.01);
    for (const k of this.kelps) k.segs.forEach((sg, i) => { sg.rotation.z = Math.sin(time * 0.9 + i * 0.5 + k.root.position.x) * 0.1; });
    const c = this.camLook;
    for (const col of this.columns ?? []) {
      col.t += dt;
      if (col.t > 0.35 && Math.abs(col.x - c.x) < 30) { col.t = 0; this.bubbles.emit(col.x + (Math.random() - 0.5) * 0.3, this.floorY + 0.5, col.z, (Math.random() - 0.5) * 0.2, 2.2, 0, (this.hy * 2 + 2) / 2.2); }
    }
    if (Math.random() < dt * 4) this.bubbles.emit(c.x + (Math.random() - 0.5) * 24, this.floorY ?? -10, -Math.random() * 6, 0, 1.6, 0, 8);
    if (Math.random() < dt * 20) this.motes.emit(c.x + (Math.random() - 0.5) * 24, c.y + (Math.random() - 0.5) * 16, -Math.random() * 10, 0.1, 0.05, 0, 5);
    const look = LEVELS[this.seaIndex ?? 0].look;
    if ((look === 'vents' || look === 'heart') && Math.random() < dt * 14) (look === 'vents' ? this.bits : this.glimmer).emit(c.x + (Math.random() - 0.5) * 30, c.y + (Math.random() - 0.65) * 22, -1 - Math.random() * 6, (Math.random() - 0.5) * 0.6, look === 'vents' ? 2 : 0.5, 0, 3.5);
    this.glimmer.update(dt);
    this.bubbles.update(dt, 0.4);
    this.motes.update(dt);
    this.bits.update(dt, -1);
    this.ink.update(dt);
  }

  _hudSync(s) {
    if (!this.hud) return;
    const hc = this._hc;
    const f = s.fish;
    const st = s.stage;
    if (hc.lives !== s.lives) { hc.lives = s.lives; this.hud.lives.replaceChildren(...Array.from({ length: s.maxLives }, (_, i) => h('b', { class: i < s.lives ? '' : 'off' }, '❤️'))); }
    if (hc.pearls !== s.pearls) { hc.pearls = s.pearls; this.hud.pearls.textContent = `${num(s.pearls)}/${num(3)}`; }
    // the clock only shows in the last minute, so a dive is not hurried
    const low = s.left <= 60;
    const tm = low ? fmt(Math.ceil(s.left)) : '';
    if (hc.tm !== tm) { hc.tm = tm; this.hud.timer.style.display = low ? '' : 'none'; this.hud.timer.lastChild.textContent = getLang() === 'en' ? tm : num(tm); this.hud.timer.classList.toggle('low', s.left <= 15); }
    if (hc.stage !== s.stageIndex) {
      hc.stage = s.stageIndex;
      const [txt, icon] = this._stageText(st);
      this.hud.goalT.textContent = txt;
      this.hud.icon.textContent = icon;
      this.hud.dots.replaceChildren(...s.level.stages.map((_, i) => h('u', { class: i < s.stageIndex ? 'done' : i === s.stageIndex ? 'on' : '' })));
    }
    const w = Math.round(Math.max(0, Math.min(1, st.done / st.need)) * 100);
    if (hc.w !== w) { hc.w = w; this.hud.bar.style.width = `${w}%`; }
    const count = st.type === 'grow' ? `${num(Math.round(f.cm))} ${t('cm')}` : st.type === 'survive' ? `${num(Math.ceil(st.need - st.done))} ${t('sec')}` : st.type === 'boss' ? '❤️'.repeat(Math.max(0, st.need - st.done)) : `${num(Math.floor(st.done))}/${num(st.need)}`;
    if (hc.count !== count) { hc.count = count; this.hud.count.textContent = count; this.hud.count.classList.toggle('boss', st.type === 'boss'); }
    const race = st.type === 'race';
    const board = race ? [{ n: st.done, who: t('me'), me: true }, ...s.rivals.map((r) => ({ n: r.n, who: name(r) }))].sort((a, b) => b.n - a.n) : [];
    const key = board.map((r) => `${r.who}${r.n}`).join();
    if (hc.board !== key) { hc.board = key; this.hud.board.style.display = race ? '' : 'none'; this.hud.board.replaceChildren(...board.map((r, i) => h('div', { class: r.me ? 'me' : '' }, h('rb-name', {}, `${num(i + 1)}. ${r.who}`), h('b', {}, num(r.n))))); }
    if (hc.score !== s.score) { hc.score = s.score; this.hud.score.textContent = num(s.score); }
    if (hc.mult !== s.mult) { hc.mult = s.mult; this.hud.feast.textContent = s.mult > 1 ? `${t('feast')} ${'🫧'.repeat(s.mult - 1)}` : t('feast'); this.hud.feast.parentElement.dataset.m = s.mult; }
    this.hud.meter.style.width = `${Math.round(s.meter * 100)}%`;
    const on = Object.entries(s.power).filter(([, v]) => v > 0).map(([k, v]) => `${GIFTS[k][0]} ${num(Math.ceil(v))}`).join('   ');
    if (hc.on !== on) { hc.on = on; this.hud.powers.textContent = on; }
    const cd = Math.round((f.dashCd / DASH_CD) * 100);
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
    this._swim();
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

const api = {
  robot: robotSwim, // for checking the seas by machine
  start(el, config, post) {
    const g = new Game(el, config || {}, post);
    api.last = g;
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.DeepSea = api;
export default api;
