import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
// «سباق الملاهي» — the Carnival race. Entry point: window.CarnivalRace.start(container, config, post).
//   config: { lang: 'ar'|'en', age: 1..6, save: {...} | null, base: url of this folder }
//   post(message): { type: 'save', save } after every change, { type: 'exit' } when the child leaves.
// No network, no links, no ads, no tracking. Everything is drawn from shapes in code.
import * as THREE from 'three';
import { RACERS, TRAITS, UPGRADES, TRACKS, MAX_LEVEL, upgradeCost, normalizeSave, applyResult, buyUpgrade, buyRacer, difficultyFlags, STICKERS, awardSticker, PLACE_TICKETS, placeStars, CUP_POINTS, rivalHornNote, TRACK_STORIES, PAINTS, HATS, TRAILS, HORNS, HEADLIGHTS, DECALS, cosmeticList, buyCosmetic } from './data.js';
import { panFor, gainForDistance } from './spatial.js';
import { TrackPath } from './track.js';
import { Race, StuckWatcher } from './race.js';
import { World, makeSky, makeCarousel, mergeByMaterial } from './world.js';
import { loadSprites, makeBillboardVehicle, loadGLBs } from '../../cozy_kit/art.js';
import { VoiceCoach } from '../../cozy_kit/voice.js';

const CARNIVAL_CLIPS = { go: 2, nitro: 3, overtake: 2, bump: 3, trick: 2, pickup: 2, lap: 2, win: 2, lose: 2, count: 1 };
import { makeGlbKart, makeBumperCar, makeShieldBubble, glowSprite, makePodium, glow, groundShadow, groundGlow, makeHat, makeWheelTrail, mat, makeHeadlight, headlightKind, makeDecal } from './models.js';
import { Roam, ROAM_CHALLENGES, ROAM_HALF } from './roam.js';
import { setLang, getLang, t, num, name, ordinal } from './i18n.js';
import { CSS, h, ANIMAL_EMOJI, ITEM_EMOJI, TRACK_EMOJI, TRACK_BG } from './ui.js';
import { Sound } from './audio.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const damp = (k, dt) => 1 - Math.exp(-k * dt);

function webglOk() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch (_) {
    return false;
  }
}

function lowEndDevice() {
  const mem = navigator.deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency ?? 4;
  return mem <= 3 || cores <= 4;
}

class Game {
  constructor(el, config, post) {
    this.el = el;
    this.post = post || (() => {});
    setLang(config.lang);
    this.age = Number(config.age) || 5;
    this.easy = config.easy ?? this.age <= 3;
    this.save = normalizeSave(config.save);
    this.sound = new Sound();
    this.sound.muted = !!this.save.muted;
    this.sound.setVolume({ quiet: 0.55, normal: 1, loud: 1.25 }[this.save.volume] ?? 1);
    this.base = config.base || './';
    this.voice = new VoiceCoach({ base: this.base, lang: getLang(), girl: config.gender === 'girl', clips: CARNIVAL_CLIPS });
    this.voiceOn = this.save.voiceOn !== false; // ROUND 5: spoken lines can be silenced without muting all sound
    this.voice.setMuted(this.sound.muted || !this.voiceOn);
    this._voiceArm = () => this.voice.unlock();
    document.addEventListener('pointerdown', this._voiceArm, true);
    this.quality = { low: lowEndDevice() };
    // Reduced motion: honour the device "reduce motion" setting, the host config, AND a parent override saved
    // with this profile. Body lean, camera sway, zoom pulses and flicker go still for these users.
    this._configReduce = !!config.reduceMotion;
    this._osReduce = () => {
      try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) { return false; }
    };
    this.reduceMotion = !!this.save.reduceMotion || this._configReduce || this._osReduce();
    try {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      const onChange = (ev) => { this.reduceMotion = !!this.save.reduceMotion || this._configReduce || ev.matches; };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    } catch (_) { /* very old browsers: keep the default */ }
    // Camera view for parents: 'chase' (default, low and close) or 'high' (higher and further back).
    // A parent can switch it from the menu gear and the choice is remembered with this profile.
    this.cameraView = (this.save.cameraView || config.cameraView) === 'high' ? 'high' : 'chase';
    this.bigText = !!this.save.bigText; // accessibility: larger menu/HUD text
    // Controls (extra #10): auto-steer defaults on for the youngest (age <= 3) unless explicitly turned off.
    this.autoSteer = this.save.autoSteer === true || (this.save.autoSteer !== false && this.age <= 3);
    this.bigButtons = !!this.save.bigButtons;
    this.leftHanded = !!this.save.leftHanded;
    // Phase 4: race modes (single race / cup / time trial / party), ghost recording and playback state.
    this.raceMode = 'race';
    this.cup = null;
    this._ghostRec = null;
    this._ghostData = null;
    this._ghostIdx = 0;
    this.ghostObj = null;
    this._tutorialShown = false;
    this._bumpCount = 0; // bumps this race (bumper-party pays tickets for these)

    if (!document.getElementById('cr-style')) document.head.append(h('style', { id: 'cr-style', text: CSS }));
    this.root = h('div', { class: 'cr-root', dir: getLang() === 'en' ? 'ltr' : 'rtl' });
    el.append(this.root);
    this._sizeUnit();

    if (!webglOk()) {
      this.root.append(h('div', { class: 'cr-loading' }, h('div', { class: 'cr-col' }, t('noWebgl'), h('button', { class: 'cr-btn', onclick: () => this.post({ type: 'exit' }) }, t('exit')))));
      return;
    }
    this.loading = h('div', { class: 'cr-loading' }, t('loading'));
    this.root.append(this.loading);

    this.renderer = new THREE.WebGLRenderer({ antialias: !this.quality.low, powerPreference: 'high-performance' });
    this.maxPR = Math.min(window.devicePixelRatio || 1, this.quality.low ? 1.25 : 1.5);
    this.pr = this.maxPR;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.root.prepend(this.renderer.domElement);
    this.layer = h('div', { class: 'cr-layer' });
    this.root.append(this.layer);

    this.camera = new THREE.PerspectiveCamera(60, 1, 0.3, 2000);
    this.camera2 = new THREE.PerspectiveCamera(60, 1, 0.3, 2000); // second split-screen view (two-player)
    this.splitTwo = true; // two-player renders split-screen; a single shared view is the fallback on weird sizes
    this.mode = 'loading';
    this.input = { throttle: 0, steer: 0, item: false, keys: new Set(), pointer: null, btnSteer: 0 };
    this.input2 = { btnSteer: 0, pointer: null, x0: 0, x: 0, keys: new Set() }; // second player's steering (two-player)
    this._bindInput();

    // If the browser still keeps the sound off after a tap, show a clear button to switch it on.
    this.soundPill = document.createElement('button');
    this.soundPill.setAttribute('style', 'position:absolute;left:50%;bottom:calc(var(--u)*16);transform:translateX(-50%);z-index:30;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto');
    this.soundPill.textContent = getLang() === 'en' ? '🔊 Tap here for sound' : '🔊 دوس هنا عشان الصوت';
    this.soundPill.addEventListener('click', (e) => {
      e.stopPropagation();
      this.sound.unlock();
    });
    this.root.append(this.soundPill);
    this._tapped = false;
    this.root.addEventListener('pointerup', () => { this._tapped = true; }, true);
    this._pillTimer = setInterval(() => {
      const show = this._tapped && !this.sound.muted && !this.sound.on && !document.hidden && !this.paused;
      this.soundPill.style.display = show ? 'block' : 'none';
    }, 700);
    this._resize();
    this.ro = new ResizeObserver(() => this._resize());
    this.ro.observe(el);
    this._onVis = () => {
      if (document.hidden) {
        if (this.mode === 'race') this.pause();
        this.sound.suspend();
      } else if (!this.paused) this.sound.resume();
    };
    document.addEventListener('visibilitychange', this._onVis);

    this.frameTimes = [];
    this.goodWindows = 0;
    this.clock = new THREE.Clock();
    this.pics = null; this.glbs = null;
    Promise.all([this._loadFonts(), loadGLBs(GLTFLoader, this.base, ['kart-oobi', 'kart-oodi', 'kart-ooli', 'kart-oopi', 'kart-oozi']).then((g) => { this.glbs = g; }), loadSprites(THREE, this.base, ['bumper_mouse', 'bumper_bunny', 'bumper_cat', 'bumper_bear', 'bumper_fox', 'bumper_panda']).then((sp) => { this.pics = sp; })]).then(() => {
      this._buildShowcase();
      this.loading.remove();
      this.showMenu();
      // One bad frame (a lost GL context, a resize race, low memory) must not freeze the game: log it and keep going.
      let frameErrors = 0;
      this.renderer.setAnimationLoop(() => {
        try { this._frame(); } catch (err) { if (frameErrors++ < 3) { try { console.error('carnival_race frame error', err); } catch (_) { /* no console */ } } }
      });
    });
  }

  // ---- setup --------------------------------------------------------------------------------------------------

  async _loadFonts() {
    try {
      const faces = [
        new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`, { weight: '900' }),
        new FontFace('Tajawal', `url(${this.base}../../fonts/Tajawal-Bold.ttf)`, { weight: '700' }),
      ];
      await Promise.race([Promise.all(faces.map((f) => f.load().then((ff) => document.fonts.add(ff)))), new Promise((r) => setTimeout(r, 900))]);
    } catch (_) {
      // the system font is fine
    }
  }

  _sizeUnit() {
    const r = this.el.getBoundingClientRect();
    const w = r.width || window.innerWidth;
    const hh = r.height || window.innerHeight;
    this.root.style.setProperty('--u', `${Math.min(w, hh) / 100}px`);
    this.root.classList.toggle('cr-land', w > hh * 1.15);
    this.root.classList.toggle('cr-big', !!this.bigText);
    return [w, hh];
  }

  _resize() {
    const [w0, hh0] = this._sizeUnit();
    if (!this.renderer) return;
    const w = Math.max(1, w0), hh = Math.max(1, hh0); // guard a zero-size container (never divide by 0)
    this.renderer.setSize(w, hh, false);
    this.camera.aspect = w / hh;
    this.camera2.aspect = w / hh; // corrected to half-width each frame when split
    this.baseFov = w < hh ? 70 : 56; // portrait phones need a wider view
    this.camera.fov = this.baseFov;
    this.camera2.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
    this.camera2.updateProjectionMatrix();
  }

  _buildShowcase() {
    const s = new THREE.Scene();
    s.add(makeSky());
    s.fog = new THREE.Fog(0x8a3f8f, 60, 600);
    s.add(new THREE.HemisphereLight(0xffc2e8, 0x2a1650, 1.8));
    const sun = new THREE.DirectionalLight(0xffe0c0, 1.6);
    sun.position.set(3, 6, 5);
    s.add(sun);
    // a round stage with glowing rings
    const stage = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 0.6, 48), new THREE.MeshLambertMaterial({ color: 0x3b1f7a, emissive: 0x24104d }));
    stage.position.y = -0.3;
    s.add(stage);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.25, 0.12, 8, 64), glow(0xff5c8a));
    ring.rotation.x = Math.PI / 2;
    s.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.08, 8, 64), glow(0x74c0fc));
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = 0.02;
    s.add(ring2);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(400, 32), new THREE.MeshLambertMaterial({ color: 0x2b1660, emissive: 0x3a1a6e, emissiveIntensity: 0.6 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.6;
    s.add(floor);
    // carnival lights in the distance
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const sp = glowSprite([0xffd43b, 0xff8cc6, 0x74c0fc][i % 3], 2.5, 0.9);
      sp.position.set(Math.cos(a) * 60, 2 + (i % 5) * 1.5, Math.sin(a) * 60);
      s.add(sp);
    }
    this.turntable = new THREE.Group();
    s.add(this.turntable);
    this.podium = makePodium();
    this.podium.visible = false;
    s.add(this.podium);
    this.showcase = s;
    this.carCache = new Map();
  }

  _carModel(racerId) {
    const r = RACERS.find((x) => x.id === racerId) ?? RACERS[0];
    // the painted bumper car (animal driver seen from behind) when its picture is there; it always faces the camera
    const KART = { raccoon: 'kart-oobi', bunny: 'kart-oodi', cat: 'kart-ooli', bear: 'kart-oopi', fox: 'kart-oozi', panda: 'kart-oobi' }[r.id];
    if (this.glbs && this.glbs[KART]) return makeGlbKart(THREE, this.glbs[KART], r, 2.7); // real 3D kart with the animal's head (Kenney, CC0)
    const key = { raccoon: 'bumper_mouse', bunny: 'bumper_bunny', cat: 'bumper_cat', bear: 'bumper_bear', fox: 'bumper_fox', panda: 'bumper_panda' }[r.id];
    const pic = this.pics && this.pics[key];
    if (pic) { const v = makeBillboardVehicle(THREE, { c: pic }, 2.5); return v.root; }
    return mergeByMaterial(makeBumperCar(r));
  }

  /** Apply the child's chosen paint / hat / wheel-trail to a built car model (purely cosmetic, nothing to buy). */
  _applyLook(m) {
    const look = this.save.look || {};
    const paint = PAINTS.find((p) => p.id === look.paint);
    if (paint && paint.color != null) {
      const ug = groundGlow(paint.color, 4.4);
      ug.position.y = 0.075;
      m.add(ug);
    }
    const trail = TRAILS.find((x) => x.id === look.trail);
    if (trail && trail.color != null) m.add(makeWheelTrail(trail.color));
    const hat = HATS.find((x) => x.id === look.hat);
    if (hat && hat.id !== 'none') {
      try {
        const bb = new THREE.Box3().setFromObject(m);
        if (!bb.isEmpty()) {
          const g = makeHat(hat.id);
          g.position.set((bb.min.x + bb.max.x) / 2, bb.max.y + 0.02, (bb.min.z + bb.max.z) / 2);
          m.add(g);
          m.userData.hat = g; // ROUND 4 item 4b: keep the hat so it can wobble
        }
      } catch (_) { /* bbox unavailable: skip the hat rather than break the car */ }
    }
    // A.2/x5: draw the chosen headlight shape (star / square) on the model; 'round' keeps the built-in headlights
    const hl = headlightKind(look.headlight);
    if (hl) m.add(makeHeadlight(hl));
    // ROUND 5: draw the chosen decal (stripes / dots / star) on top of the car (A.2 decals)
    if (look.decal && look.decal !== 'none') {
      try {
        const bb2 = new THREE.Box3().setFromObject(m);
        if (!bb2.isEmpty()) {
          const dg = makeDecal(look.decal);
          dg.position.set((bb2.min.x + bb2.max.x) / 2, bb2.max.y + 0.01, (bb2.min.z + bb2.max.z) / 2);
          m.add(dg);
        }
      } catch (_) { /* bbox unavailable: skip the decal rather than break the car */ }
    }
  }

  // ---- menu ---------------------------------------------------------------------------------------------------

  _clearLayer() {
    this.layer.replaceChildren();
  }

  _muteBtn() {
    const b = h('button', { class: 'cr-round', 'aria-label': 'sound' }, this.sound.muted ? '🔇' : '🔊');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      this.sound.unlock();
      this.sound.setMuted(!this.sound.muted);
      this.voice.setMuted(this.sound.muted || !this.voiceOn);
      this.save.muted = this.sound.muted;
      this._saveNow();
      b.textContent = this.sound.muted ? '🔇' : '🔊';
    });
    return b;
  }

  _tickets() {
    return h('div', { class: 'cr-pill', 'aria-label': 'tickets' }, h('span', { class: 'tk' }), num(this.save.tickets));
  }

  /** The track a single tap on the big Play button starts: the next one not yet finished, else the last unlocked.
   *  Lets a child who cannot read the track cards still start a race with one obvious button (bar §6.1). */
  _playNextIndex() {
    for (let i = 0; i < this.save.unlocked && i < TRACKS.length; i++) {
      if (!this.save.best[TRACKS[i].id]) return i;
    }
    return Math.max(0, Math.min(this.save.unlocked - 1, TRACKS.length - 1));
  }

  _saveNow() {
    this.post({ type: 'save', save: JSON.parse(JSON.stringify(this.save)) });
  }

  /** The gear on the menu: opens the small parent settings panel (camera view and a forced reduce-motion). */
  _settingsBtn() {
    return h('button', { class: 'cr-round', 'aria-label': t('settings'), onclick: (e) => { e.stopPropagation(); this.sound.unlock(); this._openSettings(); } }, '⚙️');
  }

  _openSettings() {
    this._clearLayer();
    const chip = (label, on, onPick) => h('button', { class: `cr-btn${on ? ' gold' : ''}`, style: 'min-width:calc(var(--u)*22)', onclick: onPick }, label);
    const camRow = h('div', { class: 'cr-row', style: 'justify-content:space-between;gap:calc(var(--u)*2)' },
      h('span', { class: 'cr-sub', style: 'margin:0' }, t('camera')),
      chip(t('camChase'), this.cameraView === 'chase', () => { this.cameraView = 'chase'; this.save.cameraView = 'chase'; this._saveNow(); this._openSettings(); }),
      chip(t('camHigh'), this.cameraView === 'high', () => { this.cameraView = 'high'; this.save.cameraView = 'high'; this._saveNow(); this._openSettings(); }),
    );
    const reduceNow = !!(this.save.reduceMotion || this._configReduce);
    const motRow = h('div', { class: 'cr-row', style: 'justify-content:space-between;gap:calc(var(--u)*2)' },
      h('span', { class: 'cr-sub', style: 'margin:0' }, t('motion')),
      chip(t('motionNormal'), !reduceNow, () => { this.save.reduceMotion = false; this.reduceMotion = this._configReduce || this._osReduce(); this._saveNow(); this._openSettings(); }),
      chip(t('motionLess'), reduceNow, () => { this.save.reduceMotion = true; this.reduceMotion = true; this._saveNow(); this._openSettings(); }),
    );
    // Difficulty for the grown-up: easy / normal / challenge. Normal keeps the gentle age rule (age 3 = easy).
    const diffNow = this.save.difficulty || 'normal';
    const diffBtn = (v, label) => chip(label, diffNow === v, () => { this.save.difficulty = v; this._saveNow(); this._openSettings(); });
    const diffRow = h('div', { class: 'cr-row', style: 'justify-content:space-between;gap:calc(var(--u)*2)' },
      h('span', { class: 'cr-sub', style: 'margin:0' }, t('difficulty')),
      diffBtn('easy', t('diffEasy')), diffBtn('normal', t('diffNormal')), diffBtn('challenge', t('diffChallenge')),
    );
    const tutRow = h('div', { class: 'cr-row', style: 'justify-content:center' },
      h('button', { class: 'cr-btn small', onclick: () => { this.save.tutorialDone = false; this._saveNow(); this.toast('🎬 ' + t('tutorialReset'), 1.6); } }, '🎬 ', t('tutorialReset')),
    );
    const infoRow = h('div', { class: 'cr-row', style: 'justify-content:center' },
      h('button', { class: 'cr-btn small blue', onclick: () => this.showParentInfo() }, 'ℹ️ ', t('parentInfo')),
    );
    // Accessibility: a bigger-text switch (enlarges the words; the layout stays).
    const sizeRow = h('div', { class: 'cr-row', style: 'justify-content:space-between;gap:calc(var(--u)*2)' },
      h('span', { class: 'cr-sub', style: 'margin:0' }, t('bigText')),
      chip('Aa+', this.bigText, () => { this.bigText = true; this.save.bigText = true; this._saveNow(); this._sizeUnit(); this._openSettings(); }),
      chip('Aa', !this.bigText, () => { this.bigText = false; this.save.bigText = false; this._saveNow(); this._sizeUnit(); this._openSettings(); }),
    );
    // Sound volume and steering help for the grown-up.
    const volNow = this.save.volume || 'normal';
    const volBtn = (v, label) => chip(label, volNow === v, () => { this.save.volume = v; this._saveNow(); this.sound.setVolume({ quiet: 0.55, normal: 1, loud: 1.25 }[v] ?? 1); this._openSettings(); });
    const volRow = h('div', { class: 'cr-row', style: 'justify-content:space-between;gap:calc(var(--u)*2)' },
      h('span', { class: 'cr-sub', style: 'margin:0' }, t('volume')),
      volBtn('quiet', t('volQuiet')), volBtn('normal', t('volNormal')), volBtn('loud', t('volLoud')));
    const steerNow = this.save.steerAssist || 'full';
    const steerBtn = (v, label) => chip(label, steerNow === v, () => { this.save.steerAssist = v; this._saveNow(); this._openSettings(); });
    const steerRow = h('div', { class: 'cr-row', style: 'justify-content:space-between;gap:calc(var(--u)*2)' },
      h('span', { class: 'cr-sub', style: 'margin:0' }, t('steerAssist')),
      steerBtn('full', t('steerFull')), steerBtn('light', t('steerLight')));
    // Controls (extra #10): auto-steer, big buttons, left-handed layout.
    const autoRow = h('div', { class: 'cr-row', style: 'justify-content:space-between;gap:calc(var(--u)*2)' },
      h('span', { class: 'cr-sub', style: 'margin:0' }, t('autoSteer')),
      chip(t('on'), this.autoSteer, () => { this.autoSteer = true; this.save.autoSteer = true; this._saveNow(); this._openSettings(); }),
      chip(t('off'), !this.autoSteer, () => { this.autoSteer = false; this.save.autoSteer = false; this._saveNow(); this._openSettings(); }));
    const bigRow = h('div', { class: 'cr-row', style: 'justify-content:space-between;gap:calc(var(--u)*2)' },
      h('span', { class: 'cr-sub', style: 'margin:0' }, t('bigButtons')),
      chip(t('on'), this.bigButtons, () => { this.bigButtons = true; this.save.bigButtons = true; this._saveNow(); this._openSettings(); }),
      chip(t('off'), !this.bigButtons, () => { this.bigButtons = false; this.save.bigButtons = false; this._saveNow(); this._openSettings(); }));
    const leftRow = h('div', { class: 'cr-row', style: 'justify-content:space-between;gap:calc(var(--u)*2)' },
      h('span', { class: 'cr-sub', style: 'margin:0' }, t('leftHanded')),
      chip(t('on'), this.leftHanded, () => { this.leftHanded = true; this.save.leftHanded = true; this._saveNow(); this._openSettings(); }),
      chip(t('off'), !this.leftHanded, () => { this.leftHanded = false; this.save.leftHanded = false; this._saveNow(); this._openSettings(); }));
    const voiceRow = h('div', { class: 'cr-row', style: 'justify-content:space-between;gap:calc(var(--u)*2)' },
      h('span', { class: 'cr-sub', style: 'margin:0' }, t('voiceLines')),
      chip(t('on'), this.voiceOn, () => { this.voiceOn = true; this.save.voiceOn = true; this.voice.setMuted(this.sound.muted); this._saveNow(); this._openSettings(); }),
      chip(t('off'), !this.voiceOn, () => { this.voiceOn = false; this.save.voiceOn = false; this.voice.setMuted(true); this._saveNow(); this._openSettings(); }));
    const panel = h('div', { class: 'cr-center', style: 'gap:calc(var(--u)*3)' },
      h('div', { class: 'cr-title', style: 'font-size:calc(var(--u)*6)' }, t('settings')),
      h('div', { style: 'display:flex;flex-direction:column;gap:calc(var(--u)*3);background:rgba(29,18,80,.66);border-radius:calc(var(--u)*3);padding:calc(var(--u)*4) calc(var(--u)*4);max-height:72vh;overflow:auto' }, camRow, motRow, diffRow, sizeRow, volRow, steerRow, autoRow, bigRow, leftRow, voiceRow, infoRow, tutRow),
      h('button', { class: 'cr-btn gold', onclick: () => this.showMenu() }, t('close')),
    );
    this.layer.append(h('div', { class: 'cr-safe' },
      h('div', { class: 'cr-top' }, h('button', { class: 'cr-round', 'aria-label': t('back'), onclick: () => this.showMenu() }, getLang() === 'en' ? '←' : '→')),
      panel), this._toastEl());
  }

  _showOnTurntable(racerId) {
    this.turntable.clear();
    const car = this._carModel(racerId);
    this._applyLook(car);
    car.scale.setScalar(1.6);
    this.turntable.add(car);
    this._ttCar = car;
    // ROUND 3 item 6: two little headlights that blink like a happy car (wobble + blink in _showcaseFrame)
    this._ttLights = [];
    for (const sx of [-1, 1]) {
      const l = glowSprite(0xfff3bf, 1.2, 0.9);
      l.position.set(sx * 0.6, 0.5, 1.3);
      car.add(l);
      this._ttLights.push(l);
    }
    this.podium.visible = false;
    this.turntable.visible = true;
  }

  showMenu() {
    this._endRace();
    this.mode = 'menu';
    this.sound.setMode('menu');
    this._showOnTurntable(this.save.selected);
    this._clearLayer();
    const safe = h('div', { class: 'cr-safe' });
    safe.append(
      h('div', { class: 'cr-top' },
        h('button', { class: 'cr-round', 'aria-label': t('exit'), onclick: () => this.post({ type: 'exit' }) }, getLang() === 'en' ? '←' : '→'),
        h('div', { class: 'cr-row' }, this._settingsBtn(), this._muteBtn(), this._tickets())),
    );
    const tracks = TRACKS.map((tr, i) => {
      const locked = i + 1 > this.save.unlocked;
      const best = this.save.best[tr.id];
      return h('button', {
        class: `cr-track${locked ? ' locked' : ''}`,
        style: `background:${TRACK_BG[tr.id]}`,
        'aria-label': name(tr),
        onclick: () => {
          if (!locked) return this.startRace(i);
          this.sound.play('locked');
          this.toast(this.easy ? t('unlockHintEasy') : t('unlockHint'), 2.6);
        },
      },
      h('div', { class: 'ic' }, TRACK_EMOJI[tr.id]),
      h('div', { class: 'nm' }, name(tr)),
      h('div', { class: 'bs' }, best ? `🏅 ${t('best')}: ${ordinal(best)}` : '★'.repeat(tr.difficulty + 1)),
      locked ? h('div', { class: 'lock' }, '🔒') : null);
    });
    safe.append(
      h('div', { class: 'cr-center', style: 'justify-content:flex-start;padding-top:calc(var(--u)*13)' },
        h('div', { class: 'cr-title' }, t('title')),
        h('div', { class: 'cr-sub' }, t('pickTrack')),
        h('div', { class: 'cr-tracks' }, tracks),
        h('div', { style: 'display:flex;gap:calc(var(--u)*2);justify-content:center;flex-wrap:wrap;margin-top:calc(var(--u)*2)' },
          h('button', { class: 'cr-btn small gold', onclick: () => this.startMode('cup') }, '🏆 ', t('cup')),
          h('button', { class: 'cr-btn small blue', onclick: () => this.startMode('trial') }, '⏱️ ', t('trial')),
          h('button', { class: 'cr-btn small blue', onclick: () => this.startMode('party') }, '🎉 ', t('party')),
          h('button', { class: 'cr-btn small blue', onclick: () => this.startMode('relax') }, '🚗 ', t('relax')),
          h('button', { class: 'cr-btn small blue', onclick: () => this.startMode('roam') }, '🗺️ ', t('roam')),
          h('button', { class: 'cr-btn small blue', onclick: () => this.startMode('two') }, '👫 ', t('two')),
          h('button', { class: 'cr-btn small blue', onclick: () => this.startMode('freeroam') }, '🏞️ ', t('freeroam')),
          h('button', { class: 'cr-btn small', onclick: () => this.startMode('follow') }, '🧸 ', t('follow')),
          h('button', { class: 'cr-btn small blue', onclick: () => this.startMode('mirror') }, '🪞 ', t('mirror')),
          h('button', { class: 'cr-btn small blue', onclick: () => this.startMode('parade') }, '🎪 ', t('parade')),
          h('button', { class: 'cr-btn small', onclick: () => this.showStickers() }, '⭐ ', t('stickers'), this.save.stickers && this.save.stickers.length ? ` ${num(this.save.stickers.length)}/${num(STICKERS.length)}` : ''),
          h('button', { class: 'cr-btn small', onclick: () => this.showAlbum() }, '📸 ', t('album')),
        ),
      ),
      // One big Play button + a picture-and-word "how to drive" strip, so a pre-reader can start on their own.
      h('div', { class: 'cr-bottom', style: 'justify-content:center;align-items:center;flex-wrap:nowrap;bottom:calc(var(--u)*1.6)' },
        h('button', { class: 'cr-btn blue', onclick: () => this.showGarage() }, '🛠️ ', t('garage')),
        h('button', { class: 'cr-btn gold cr-play', 'aria-label': t('race'), onclick: () => this.startRace(this._playNextIndex()) }, '🏁 ', t('race')),
        h('div', { class: 'cr-howto' }, h('span', { class: 'hand' }, this.easy ? '👉' : '👆'), this.easy ? t('holdEasy') : t('hold'))),
    );
    this.layer.append(safe, this._toastEl());
    if (!this.save.tutorialDone) this._showTutorial();
  }

  /** First-time picture tutorial (shown once, skippable; never again after done). */
  _showTutorial() {
    const card = h('div', { class: 'cr-safe', style: 'position:absolute;inset:0;z-index:40;background:rgba(20,10,50,.72);display:flex;align-items:center;justify-content:center' },
      h('div', { class: 'cr-col', style: 'gap:calc(var(--u)*3);background:linear-gradient(180deg,#3b1f7a,#7b2f8f);border-radius:calc(var(--u)*4);padding:calc(var(--u)*5);max-width:calc(var(--u)*90);text-align:center;box-shadow:0 calc(var(--u)*2) calc(var(--u)*8) rgba(0,0,0,.5)' },
        h('div', { class: 'cr-title', style: 'font-size:calc(var(--u)*7)' }, t('tutorialTitle')),
        h('div', { style: 'font-size:calc(var(--u)*11);line-height:1.1' }, '👉 🏎️ 💨'),
        h('div', { class: 'cr-sub', style: 'margin:0;font-size:calc(var(--u)*4)' }, this.easy ? t('holdEasy') : t('hold')),
        h('div', { class: 'cr-row', style: 'justify-content:center;gap:calc(var(--u)*3)' },
          h('button', { class: 'cr-btn gold', onclick: () => { this.save.tutorialDone = true; this._saveNow(); this._voiceSay('go'); this.startRace(this._playNextIndex()); } }, '🏁 ', t('tutorialStart')),
          h('button', { class: 'cr-btn small', onclick: () => { this.save.tutorialDone = true; this._saveNow(); } }, t('tutorialSkip')),
        ),
      ),
    );
    this.layer.append(card);
  }

  /** Start one of the optional calm modes: 'cup' (3 tracks, points), 'trial' (time + ghost), 'party' (bump fun). */
  startMode(mode) {
    const unlocked = Math.max(1, this.save.unlocked);
    const firstIdx = this._playNextIndex();
    if (mode === 'cup') {
      const tracks = [];
      for (let i = 0; i < TRACKS.length && tracks.length < 3; i++) if (i < unlocked) tracks.push(i);
      while (tracks.length < 3) tracks.push(tracks[tracks.length - 1] ?? 0);
      this.cup = { tracks, race: 0, points: 0 };
      this.startRace(tracks[0], 'cup');
    } else if (mode === 'trial') {
      this.startRace(firstIdx, 'trial');
    } else if (mode === 'relax') {
      this.startRace(firstIdx, 'relax');
    } else if (mode === 'roam') {
      this.startRace(firstIdx, 'roam');
    } else if (mode === 'two') {
      this.startRace(firstIdx, 'two');
    } else if (mode === 'freeroam') {
      this.startRoam();
    } else if (mode === 'follow') {
      this.startRace(firstIdx, 'follow');
    } else if (mode === 'mirror') {
      this.startRace(firstIdx, 'mirror');
    } else if (mode === 'parade') {
      this.startRace(firstIdx, 'parade');
    } else {
      this.startRace(firstIdx, 'party');
    }
  }

  // ---- true free-roam (ROUND 2 1b): open plaza, tickets, 5 mini-challenges, minimap ------------------------------
  startRoam() {
    this._endRace();
    const roam = new Roam({ seed: (Date.now() % 100000) });
    const scene = new THREE.Scene();
    scene.add(makeSky());
    scene.fog = new THREE.Fog(0x8a3f8f, 120, 460);
    scene.add(new THREE.HemisphereLight(0xffe0f0, 0x4a3a7a, 1.25));
    const sun = new THREE.DirectionalLight(0xfff0d0, 1.0); sun.position.set(60, 90, 40); scene.add(sun);
    const ground = new THREE.Mesh(new THREE.CircleGeometry(roam.half, 56), mat(0x4b3f8f));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; scene.add(ground);
    const carpet = new THREE.Mesh(new THREE.CircleGeometry(roam.half * 0.72, 48), mat(0x6a59d6, 0x6a59d6, 0.12));
    carpet.rotation.x = -Math.PI / 2; carpet.position.y = 0.01; scene.add(carpet);
    for (const r of roam.rides) { const c = makeCarousel(); c.position.set(r.x, 0, r.z); c.scale.setScalar(1.05); scene.add(c); r.obj = c; }
    const bell = new THREE.Group();
    { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 6, 8), mat(0x8a5a3a)); post.position.y = 3; bell.add(post);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 10), glow(0xffd43b)); dome.position.y = 6; dome.scale.set(1, 0.9, 1); bell.add(dome); }
    bell.position.set(roam.bell.x, 0, roam.bell.z); scene.add(bell); roam.bell.obj = bell;
    roam.golden.obj = glowSprite(0xffd43b, 8, 0.95); roam.golden.obj.position.set(roam.golden.x, 1.8, roam.golden.z); scene.add(roam.golden.obj);
    // ROUND 4 item 5: a treasure sparkle trail that leads the child toward the golden ticket
    roam.trail = [];
    for (let i = 1; i <= 10; i++) { const f = i / 11; const sp = glowSprite(0xffe066, 2.4, 0.9); sp.position.set(roam.golden.x * f, 1.2, roam.golden.z * f); scene.add(sp); roam.trail.push(sp); }
    roam.tickets.forEach((t) => { t.obj = glowSprite(0xffe066, 3, 0.9); t.obj.position.set(t.x, 1.2, t.z); scene.add(t.obj); });
    roam.balloons.forEach((b) => { b.obj = glowSprite(0xff8cc6, 3.6, 0.95); b.obj.position.set(b.x, 3.2, b.z); scene.add(b.obj); });
    roam.parade.objs = [0, 1, 2, 3].map(() => { const s = glowSprite(0xffa94d, 3, 0.9); scene.add(s); return s; });
    const m = this._carModel(this.save.selected); this._applyLook(m); scene.add(m); roam.obj = m;
    roam.scene = scene;
    this.roam = roam;
    this.mode = 'freeroam';
    this.sound.setMode('menu'); this.sound.engine(false);
    this._buildRoamHud();
    this._placeRoamCamera(1);
  }

  _buildRoamHud() {
    this._clearLayer();
    const safe = h('div', { class: 'cr-safe' });
    this.roamHud = {};
    this.roamHud.tickets = h('span', {}, num(0));
    safe.append(h('div', { class: 'cr-top' },
      h('div', { class: 'cr-pill' }, h('span', { class: 'tk' }), this.roamHud.tickets),
      h('div', { class: 'cr-row' }, this._muteBtn(),
        h('button', { class: 'cr-round', 'aria-label': t('exit'), onclick: (e) => { e.stopPropagation(); this.showMenu(); } }, getLang() === 'en' ? '←' : '→'))));
    this.roamHud.chips = {};
    safe.append(h('div', { class: 'cr-row', style: 'margin-top:calc(var(--u)*10);gap:calc(var(--u)*1.4);flex-wrap:wrap;justify-content:center' },
      ROAM_CHALLENGES.map((c) => { const el = h('div', { class: 'cr-pill', style: 'font-size:calc(var(--u)*3.2);opacity:.6' }, `${c.emoji} ${name(c)}`); this.roamHud.chips[c.id] = el; return el; })));
    const cv = document.createElement('canvas'); cv.width = 130; cv.height = 130;
    cv.setAttribute('style', 'position:absolute;right:calc(var(--u)*3);bottom:calc(var(--u)*3);width:calc(var(--u)*22);height:calc(var(--u)*22);border-radius:calc(var(--u)*2);border:calc(var(--u)*.6) solid #fff;background:rgba(29,18,80,.85);z-index:16');
    safe.append(cv);
    this.roamHud.map = cv; this.roamHud.ctx = cv.getContext('2d');
    this.layer.append(safe, this._toastEl());
  }

  _placeRoamCamera() {
    const p = this.roam.player;
    const back = 12 + Math.min(1, p.v / 16) * 3;
    this.camera.position.set(p.x - Math.sin(p.heading) * back, 11, p.z - Math.cos(p.heading) * back);
    this.camera.up.set(0, 1, 0);
    this.camera.lookAt(p.x, 1.2, p.z);
    if (Math.abs(this.camera.fov - 60) > 0.1) { this.camera.fov = 60; this.camera.updateProjectionMatrix(); }
  }

  _roamFrame(dt) {
    const ctl = this._readInput();
    const evs = this.roam.step(dt, { throttle: ctl.throttle, steer: ctl.steer });
    const S = this.sound;
    for (const e of evs) {
      if (e.type === 'ticket') { S.play('ticket', e.total); this.toast('🎫 +1', 0.7); }
      else if (e.type === 'pop') { S.play('bubbles'); this.toast('🎈', 0.6); }
      else if (e.type === 'visit') { S.play('bell'); this.toast('🎡', 0.8); }
      else if (e.type === 'bell') { S.play('bell'); S.cheer(); this.toast('🔔', 1); }
      else if (e.type === 'golden') { S.play('win'); this._confetti(); this.toast('🎫 ×10', 1.4); }
    }
    const r = this.roam;
    r.obj.position.set(r.player.x, 0, r.player.z);
    r.obj.rotation.y = r.player.heading;
    for (const t of r.tickets) if (t.obj) t.obj.visible = t.live;
    for (const b of r.balloons) if (b.obj) { b.obj.visible = b.live; if (b.live) b.obj.position.y = 3.2 + Math.sin(performance.now() / 400 + b.x) * 0.3; }
    for (const rd of r.rides) if (rd.obj && rd.obj.userData.turn) rd.obj.userData.turn.rotation.y += dt * 0.5;
    if (r.golden.obj) r.golden.obj.visible = !r.golden.found;
    // ROUND 4 item 5: the treasure trail sparkles toward the ticket (calm under reduce-motion)
    if (r.trail) { const tn = performance.now() / 300; r.trail.forEach((sp, i) => { sp.visible = !r.golden.found; sp.material.opacity = this.reduceMotion ? 0.8 : 0.4 + 0.55 * Math.max(0, Math.sin(tn - i * 0.6)); }); }
    if (r.parade.objs) r.parade.objs.forEach((o, i) => { o.position.set(r.parade.x - Math.sin(r.parade.t + i) * 3, 2 + i * 0.1, r.parade.z - Math.cos(r.parade.t + i) * 3); });
    this._placeRoamCamera();
    this._updateRoamHud();
  }

  _updateRoamHud() {
    if (!this.roamHud) return;
    this.roamHud.tickets.textContent = num(this.roam.collected);
    for (const c of ROAM_CHALLENGES) {
      const el = this.roamHud.chips[c.id];
      if (!el) continue;
      const done = !!this.roam.ch[c.id];
      el.style.opacity = done ? '1' : '0.6';
      el.textContent = `${done ? '✅' : c.emoji} ${name(c)}`;
    }
    this._drawRoamMinimap();
  }

  _drawRoamMinimap() {
    const cv = this.roamHud && this.roamHud.map;
    const ctx = this.roamHud && this.roamHud.ctx;
    if (!cv || !ctx) return;
    const mm = this.roam.minimap();
    const W = cv.width, H = cv.height;
    const X = (n) => Math.round(n * W), Z = (n) => Math.round((1 - n) * H);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#ffe066';
    for (const t of mm.tickets) ctx.fillRect(X(t.x) - 1, Z(t.z) - 1, 2, 2);
    ctx.fillStyle = '#ff8cc6';
    for (const b of mm.balloons) { ctx.beginPath(); ctx.arc(X(b.x), Z(b.z), 2, 0, Math.PI * 2); ctx.fill(); }
    for (const r of mm.rides) { ctx.fillStyle = r.seen ? '#69db7c' : '#adb5bd'; ctx.fillRect(X(r.x) - 3, Z(r.z) - 3, 6, 6); }
    ctx.fillStyle = '#ffa94d'; ctx.beginPath(); ctx.arc(X(mm.parade.x), Z(mm.parade.z), 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = mm.bell.done ? '#69db7c' : '#ffd43b'; ctx.beginPath(); ctx.arc(X(mm.bell.x), Z(mm.bell.z), 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = mm.golden.done ? '#69db7c' : '#ffd43b'; ctx.fillRect(X(mm.golden.x) - 4, Z(mm.golden.z) - 4, 8, 8);
    const px = X(mm.player.x), pz = Z(mm.player.z);
    ctx.save(); ctx.translate(px, pz); ctx.rotate(-mm.player.h); ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(3, 4); ctx.lineTo(-3, 4); ctx.closePath(); ctx.fill(); ctx.restore();
  }

  _renderRoam() { if (this.roam) this.renderer.render(this.roam.scene, this.camera); }

  /** Award one or more "fun first" stickers; save + a small toast for the first new one. Never takes any away. */
  _awardStickers(ids) {
    let gotFirst = null;
    for (const id of ids) if (awardSticker(this.save, id)) { if (!gotFirst) gotFirst = STICKERS.find((x) => x.id === id); }
    if (gotFirst) { this._saveNow(); this.toast(`🎉 ${t('newSticker')}`, 1.5); }
  }

  /** The sticker album: every "fun first" as a picture, locked ones shown as a question mark. Pictures first, no reading needed. */
  showStickers() {
    this.mode = 'stickers';
    this.sound.setMode('menu');
    this._showOnTurntable(this.save.selected);
    this._clearLayer();
    const owned = new Set(this.save.stickers || []);
    const cells = STICKERS.map((s) => {
      const has = owned.has(s.id);
      return h('div', { class: 'cr-sticker', style: `display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*1);width:calc(var(--u)*24);min-height:calc(var(--u)*28);padding:calc(var(--u)*2);border-radius:calc(var(--u)*3);background:${has ? 'linear-gradient(180deg,#3b1f7a,#7b2f8f)' : 'rgba(29,18,80,.45)'};box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);opacity:${has ? '1' : '.6'}` },
        h('div', { style: `font-size:calc(var(--u)*10);line-height:1.1;filter:${has ? 'none' : 'grayscale(1)'}` }, has ? s.emoji : '❓'),
        h('div', { style: 'font-size:calc(var(--u)*3.2);font-weight:900;text-align:center;min-height:calc(var(--u)*4)' }, has ? name(s) : ''),
      );
    });
    const safe = h('div', { class: 'cr-safe' },
      h('div', { class: 'cr-top' },
        h('button', { class: 'cr-round', 'aria-label': t('back'), onclick: () => this.showMenu() }, getLang() === 'en' ? '←' : '→'),
        h('div', { class: 'cr-title', style: 'font-size:calc(var(--u)*7)' }, t('stickers')),
        this._tickets()),
      h('div', { style: 'display:flex;flex-wrap:wrap;gap:calc(var(--u)*2);justify-content:center;align-content:flex-start;max-width:calc(var(--u)*92);margin:auto;overflow:auto' }, cells));
    this.layer.append(safe, this._toastEl());
  }

  /** Record a small "moment" (extra #7) — a drawn snapshot, device only, no camera/upload. Newest first, capped at 40. */
  _addMoment(kind) {
    const id = TRACKS[this.trackIndex] ? TRACKS[this.trackIndex].id : '';
    const now = Date.now();
    const list = this.save.moments || (this.save.moments = []);
    const last = list[0];
    if (last && last.kind === kind && last.track === id && now - last.at < 5000) return; // no spam
    list.unshift({ kind, track: id, at: now });
    if (list.length > 40) list.length = 40;
    this._saveNow();
  }

  /** The moments album: picture cards of tricks, funny bumps and finds, kept on this device only. */
  showAlbum() {
    this.mode = 'album';
    this.sound.setMode('menu');
    this._showOnTurntable(this.save.selected);
    this._clearLayer();
    const EMO = { trick: '🎈', bump: '💥', golden: '🎫', secret: '🔮', spring: '🟢', rainbow: '🌈', shortcut: '🌈' };
    const CAP = { trick: 'حركة جامدة!', bump: 'بووم!', golden: 'تذكرة دهبية!', secret: 'لقيت السرّ!', spring: 'نطّة عالية!', rainbow: 'انطلاقة قوس قزح!', shortcut: 'طريق قوس قزح!' };
    const list = this.save.moments || [];
    let body;
    if (!list.length) {
      body = h('div', { class: 'cr-sub', style: 'margin:auto' }, t('noMoments'));
    } else {
      body = h('div', { style: 'display:flex;flex-wrap:wrap;gap:calc(var(--u)*2);justify-content:center;align-content:flex-start;max-width:calc(var(--u)*92);margin:auto;overflow:auto' },
        list.map((m) => {
          const tr = TRACKS.find((x) => x.id === m.track);
          return h('div', { style: 'display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1);width:calc(var(--u)*24);padding:calc(var(--u)*2);background:linear-gradient(180deg,#3b1f7a,#7b2f8f);border-radius:calc(var(--u)*3);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4)' },
            h('div', { style: 'font-size:calc(var(--u)*9);line-height:1' }, EMO[m.kind] || '✨'),
            h('div', { style: 'font-size:calc(var(--u)*3.2);font-weight:900;text-align:center' }, CAP[m.kind] || ''),
            tr ? h('div', { style: 'font-size:calc(var(--u)*2.6);opacity:.9' }, name(tr)) : null);
        }));
    }
    const countsLine = h('div', { class: 'cr-sub', style: 'margin:calc(var(--u)*1) 0' },
      `🔮 ${num((this.save.secrets || []).length)}/${num(TRACKS.length)}   🎫 ${num((this.save.goldens || []).length)}/${num(TRACKS.length)}`);
    const safe = h('div', { class: 'cr-safe' },
      h('div', { class: 'cr-top' },
        h('button', { class: 'cr-round', 'aria-label': t('back'), onclick: () => this.showMenu() }, getLang() === 'en' ? '←' : '→'),
        h('div', { class: 'cr-title', style: 'font-size:calc(var(--u)*7)' }, t('album'))),
      countsLine,
      body);
    this.layer.append(safe, this._toastEl());
  }

  /** A little finish fireworks show (extra invention): a short volley of bursts; off for reduce-motion. */
  _fireworksShow() {
    if (this.reduceMotion) return;
    let n = 0;
    const iv = setInterval(() => {
      if (!this.r || !this.r.world || !this.r.world.fireworks) { clearInterval(iv); return; }
      try { this.r.world.fireworks.spawn(); } catch (_) { clearInterval(iv); return; }
      if (++n >= 6) clearInterval(iv);
    }, 260);
  }

  /** A short, gentle confetti burst on the results screen (skipped for reduce-motion users). */
  _confetti() {
    if (this.reduceMotion || !this.root) return;
    const cols = ['#ffd43b', '#ff8cc6', '#74c0fc', '#69db7c', '#b197fc', '#ffa94d'];
    const wrap = h('div', { style: 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:35' });
    const H = this.root.clientHeight || 400;
    const pieces = this.quality && this.quality.low ? 16 : 36; // fewer confetti pieces on the low tier (30 fps floor)
    for (let i = 0; i < pieces; i++) {
      const p = h('span', { style: `position:absolute;top:-8%;left:${Math.random() * 100}%;width:calc(var(--u)*2.2);height:calc(var(--u)*2.2);background:${cols[i % cols.length]};border-radius:${Math.random() < 0.5 ? '50%' : '20%'};opacity:.95;transform:translateY(0) rotate(0deg);transition:transform 2.1s ease-in,opacity 2.1s ease-in` });
      wrap.append(p);
      requestAnimationFrame(() => { p.style.transform = `translateY(${H * 0.95}px) rotate(${Math.random() * 720 - 360}deg)`; p.style.opacity = '0'; });
    }
    this.layer.append(wrap);
    setTimeout(() => wrap.remove(), 2300);
  }

  /** ROUND 5: two confetti cannons fire from the bottom corners at the finish (skipped for reduce-motion). */
  _confettiCannons() {
    if (this.reduceMotion || !this.root) return;
    const cols = ['#ffd43b', '#ff8cc6', '#74c0fc', '#69db7c', '#b197fc', '#ffa94d'];
    const wrap = h('div', { style: 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:36' });
    const W = this.root.clientWidth || 400, H = this.root.clientHeight || 400;
    const n = this.quality && this.quality.low ? 12 : 24;
    for (const side of [0, 1]) {
      for (let i = 0; i < n; i++) {
        const p = h('span', { style: `position:absolute;bottom:-6%;${side ? 'right' : 'left'}:0;width:calc(var(--u)*2.4);height:calc(var(--u)*2.4);background:${cols[i % cols.length]};border-radius:${Math.random() < 0.5 ? '50%' : '20%'};opacity:.95;transform:translate(0,0) rotate(0deg);transition:transform 1.6s ease-out,opacity 1.6s ease-out` });
        wrap.append(p);
        const dx = (side ? -1 : 1) * W * (0.15 + Math.random() * 0.5) + (Math.random() - 0.5) * W * 0.2;
        const dy = -H * (0.3 + Math.random() * 0.55);
        requestAnimationFrame(() => { p.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.random() * 720 - 360}deg)`; p.style.opacity = '0'; });
      }
    }
    this.layer.append(wrap);
    setTimeout(() => wrap.remove(), 1800);
  }

  /** ROUND 6 item 4: a soft sparkle on the garage/turntable preview (skipped for reduce-motion). */
  _ttSparkle() {
    if (this.reduceMotion || !this.root) return;
    const wrap = h('div', { style: 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:33' });
    const W = this.root.clientWidth || 400, H = this.root.clientHeight || 400;
    const cx = W / 2, cy = H * 0.42;
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * Math.PI * 2, r = 20 + Math.random() * 44;
      const s = h('span', { style: `position:absolute;left:${cx}px;top:${cy}px;font-size:calc(var(--u)*3);opacity:1;transform:translate(-50%,-50%);transition:transform .7s ease-out,opacity .7s ease-out` }, '✨');
      wrap.append(s);
      requestAnimationFrame(() => { s.style.transform = `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r}px))`; s.style.opacity = '0'; });
    }
    this.layer.append(wrap);
    setTimeout(() => wrap.remove(), 800);
  }

  /** ROUND 4 invented: a burst of balloons floats up from the bottom at GO (skipped for reduce-motion). */
  _balloonRelease() {
    if (this.reduceMotion || !this.root) return;
    const wrap = h('div', { style: 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:35' });
    const H = this.root.clientHeight || 400;
    for (let i = 0; i < 10; i++) {
      const x = 8 + Math.random() * 84;
      const s = h('span', { style: `position:absolute;left:${x}%;bottom:-10%;font-size:calc(var(--u)*${5 + Math.random() * 4});opacity:.95;transition:transform 1.8s ease-out,opacity 1.8s ease-out` }, ['🎈', '🎈', '🎈', '🎉', '⭐'][i % 5]);
      wrap.append(s);
      requestAnimationFrame(() => { s.style.transform = `translateY(-${H * 1.1}px)`; s.style.opacity = '0'; });
    }
    this.layer.append(wrap);
    setTimeout(() => wrap.remove(), 1900);
  }

  /** ROUND 3 item 1: a small, quick star-burst near the child's car on a bumper contact (skipped for reduce-motion). */
  _bumpPuff(power = 0.5) {
    if (this.reduceMotion || !this.root) return;
    const wrap = h('div', { style: 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:34' });
    const n = 6 + Math.round(power * 10);
    const W = this.root.clientWidth || 400, H = this.root.clientHeight || 400;
    const cx = W / 2, cy = H * 0.62;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
      const r = 24 + Math.random() * 40 * (0.6 + power);
      const s = h('span', { style: `position:absolute;left:${cx}px;top:${cy}px;font-size:calc(var(--u)*${3 + Math.random() * 2});opacity:1;transform:translate(-50%,-50%);transition:transform .5s ease-out,opacity .5s ease-out` }, ['✨', '⭐', '💥', '🎉'][i % 4]);
      wrap.append(s);
      requestAnimationFrame(() => { s.style.transform = `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r}px))`; s.style.opacity = '0'; });
    }
    this.layer.append(wrap);
    setTimeout(() => wrap.remove(), 650);
  }

  /** ROUND 4 item 5: a quick burst of golden tickets on a bumper-party bump (skipped for reduce-motion). */
  _ticketBurst() {
    if (this.reduceMotion || !this.root) return;
    const wrap = h('div', { style: 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:34' });
    const W = this.root.clientWidth || 400, H = this.root.clientHeight || 400;
    const cx = W / 2, cy = H * 0.62;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = 30 + Math.random() * 40;
      const s = h('span', { style: `position:absolute;left:${cx}px;top:${cy}px;font-size:calc(var(--u)*4);opacity:1;transform:translate(-50%,-50%);transition:transform .55s ease-out,opacity .55s ease-out` }, '🎫');
      wrap.append(s);
      requestAnimationFrame(() => { s.style.transform = `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r}px))`; s.style.opacity = '0'; });
    }
    this.layer.append(wrap);
    setTimeout(() => wrap.remove(), 650);
  }

  /** ROUND 5: a quick water splash when the child drives into a puddle (skipped for reduce-motion). */
  _splash() {
    if (this.reduceMotion || !this.root) return;
    const wrap = h('div', { style: 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:34' });
    const W = this.root.clientWidth || 400, H = this.root.clientHeight || 400;
    const cx = W / 2, cy = H * 0.64;
    const n = this.quality && this.quality.low ? 6 : 12;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2;
      const r = 26 + Math.random() * 46;
      const s = h('span', { style: `position:absolute;left:${cx}px;top:${cy}px;font-size:calc(var(--u)*${3 + Math.random() * 2});opacity:1;transform:translate(-50%,-50%);transition:transform .5s ease-out,opacity .5s ease-out` }, ['💧', '💧', '🫧'][i % 3]);
      wrap.append(s);
      requestAnimationFrame(() => { s.style.transform = `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r}px))`; s.style.opacity = '0'; });
    }
    this.layer.append(wrap);
    setTimeout(() => wrap.remove(), 650);
  }

  // ---- garage -------------------------------------------------------------------------------------------------

  showGarage(previewId) {
    this.mode = 'garage';
    this.sound.setMode('menu');
    const sel = previewId ?? this.save.selected;
    this._showOnTurntable(sel);
    this._clearLayer();
    const racer = RACERS.find((r) => r.id === sel);
    const owned = this.save.owned.includes(sel);
    const trait = TRAITS[racer.trait];
    const safe = h('div', { class: 'cr-safe' });
    safe.append(
      h('div', { class: 'cr-top' },
        h('button', { class: 'cr-round', 'aria-label': t('back'), onclick: () => this.showMenu() }, getLang() === 'en' ? '←' : '→'),
        h('div', { class: 'cr-title', style: 'font-size:calc(var(--u)*7)' }, t('garage')),
        this._tickets()),
    );
    const racers = h('div', { class: 'cr-racers' }, RACERS.map((r) => {
      const has = this.save.owned.includes(r.id);
      return h('button', { class: `cr-racer${r.id === sel ? ' sel' : ''}${has ? '' : ' lock'}`, 'aria-label': name(r), onclick: () => this.showGarage(r.id) },
        ANIMAL_EMOJI[r.animal], has ? null : h('span', { class: 'pr' }, '🎟️', num(r.price)));
    }));
    let action;
    if (owned) {
      action = this.save.selected === sel
        ? h('button', { class: 'cr-btn gold', onclick: () => this.showMenu() }, '🏁 ', t('race'))
        : h('button', { class: 'cr-btn', onclick: () => { this.save.selected = sel; this._saveNow(); this.showGarage(sel); } }, t('choose'));
    } else {
      const can = this.save.tickets >= racer.price;
      action = h('button', {
        class: 'cr-btn gold', disabled: !can,
        onclick: () => {
          if (buyRacer(this.save, sel)) {
            this.sound.play('buy');
            this._saveNow();
            this.showGarage(sel);
            this.toast('🎉', 1.2);
          }
        },
      }, '🔓 ', t('buy'), ` 🎟️${num(racer.price)}`);
      if (!can) action.title = t('needMore');
    }
    const ups = UPGRADES.map((u) => {
      const lvl = this.save.upgrades[u.id];
      const cost = upgradeCost(lvl);
      const maxed = lvl >= MAX_LEVEL;
      return h('div', { class: 'cr-up' },
        h('div', { class: 'nm' }, `${u.icon} ${t(u.id)}`),
        h('div', { class: 'pips' }, Array.from({ length: MAX_LEVEL }, (_, i) => h('span', { class: `pip${i < lvl ? ' on' : ''}` }))),
        h('button', {
          class: 'cr-btn small', disabled: maxed || this.save.tickets < cost,
          'aria-label': `${t(u.id)} +1`,
          onclick: () => { if (buyUpgrade(this.save, u.id)) { this.sound.play('buy'); this._saveNow(); this.showGarage(sel); } },
        }, maxed ? t('max') : `🎟️${num(cost)}`));
    });
    safe.append(h('div', { class: 'cr-garage' },
      h('div', { class: 'cr-col' },
        h('div', { class: 'cr-name' }, name(racer)),
        h('div', { class: 'cr-trait' }, name(trait)),
        racers,
        action,
        h('button', { class: 'cr-btn small', onclick: () => this.showLook() }, '🎨 ', t('myLook'))),
      h('div', { class: 'cr-col' }, ups),
    ));
    this.layer.append(safe, this._toastEl());
  }

  /** "My look" (A.2/x5): choose paint / hat / wheel-trail / horn for the child's car. All free, purely cosmetic. */
  showLook() {
    this.mode = 'look';
    this.sound.setMode('menu');
    this._clearLayer();
    if (!this.save.look) this.save.look = { paint: 'default', hat: 'none', trail: 'none', horn: 'classic', headlight: 'round', decal: 'none' };
    if (!this.save.cosmetics) this.save.cosmetics = { paint: ['default'], hat: ['none'], trail: ['none'], horn: ['classic'], headlight: ['round'], decal: ['none'] };
    const look = this.save.look, own = this.save.cosmetics;
    // A shop, not a text list: each item is a picture/swatch button; unowned items show a ticket price and are bought with earned tickets.
    const pick = (list, key, render) => h('div', { class: 'cr-row', style: 'flex-wrap:wrap;gap:calc(var(--u)*1.2)' }, list.map((it) => {
      const sel = look[key] === it.id;
      const owned = (own[key] || []).includes(it.id);
      const price = it.price || 0;
      return h('button', {
        class: `cr-btn small${sel ? ' gold' : owned ? '' : ' blue'}`,
        'aria-pressed': sel ? 'true' : 'false',
        disabled: !owned && this.save.tickets < price,
        onclick: () => {
          if (!owned) { if (!buyCosmetic(this.save, key, it.id)) { this.sound.play('locked'); return; } this.sound.play('buy'); }
          look[key] = it.id;
          this._saveNow();
          this._showOnTurntable(this.save.selected);
          if (key === 'horn') this._honkPlayer();
          this.showLook();
        },
      }, render(it), owned ? '' : ` 🎟️${num(price)}`);
    }));
    const swatch = (it) => {
      const dot = it.color != null ? h('span', { style: `display:inline-block;width:calc(var(--u)*4);height:calc(var(--u)*4);border-radius:50%;background:#${it.color.toString(16).padStart(6, '0')};border:calc(var(--u)*.4) solid #fff;margin-inline-end:calc(var(--u)*1)` }) : null;
      return h('span', { style: 'display:inline-flex;align-items:center' }, dot, name(it));
    };
    this._showOnTurntable(this.save.selected);
    this._ttSparkle(); // ROUND 6 item 4: sparkle on the turntable preview
    const safe = h('div', { class: 'cr-safe' },
      h('div', { class: 'cr-top' },
        h('button', { class: 'cr-round', 'aria-label': t('back'), onclick: () => this.showGarage() }, getLang() === 'en' ? '←' : '→'),
        h('div', { class: 'cr-title', style: 'font-size:calc(var(--u)*7)' }, t('myLook')),
        this._tickets()),
      h('div', { class: 'cr-col', style: 'margin-top:calc(var(--u)*14);gap:calc(var(--u)*1.8);max-height:calc(100% - var(--u)*24);overflow:auto' },
        h('div', { class: 'cr-sub', style: 'margin:0' }, t('paint')), pick(PAINTS, 'paint', swatch),
        h('div', { class: 'cr-sub', style: 'margin:0' }, t('hat')), pick(HATS, 'hat', (it) => `${it.emoji} ${name(it)}`),
        h('div', { class: 'cr-sub', style: 'margin:0' }, t('trail')), pick(TRAILS, 'trail', swatch),
        h('div', { class: 'cr-sub', style: 'margin:0' }, t('horn')), pick(HORNS, 'horn', (it) => `📯 ${name(it)}`),
        h('div', { class: 'cr-sub', style: 'margin:0' }, t('headlight')), pick(HEADLIGHTS, 'headlight', (it) => `${it.emoji} ${name(it)}`),
        h('div', { class: 'cr-sub', style: 'margin:0' }, t('decal')), pick(DECALS, 'decal', (it) => `${name(it)}`)));
    this.layer.append(safe, this._toastEl());
  }

  /** A.7: a short parent information card (kid-safety, how tickets/progress work, controls). Read-only; nothing leaves the device. */
  showParentInfo() {
    this.mode = 'menu';
    this.sound.setMode('menu');
    this._clearLayer();
    const line = (k) => h('div', { class: 'cr-sub', style: 'margin:0;text-align:start;max-width:calc(var(--u)*78);line-height:1.5' }, t(k));
    const panel = h('div', { class: 'cr-center', style: 'gap:calc(var(--u)*3)' },
      h('div', { class: 'cr-title', style: 'font-size:calc(var(--u)*6)' }, t('parentInfo')),
      h('div', { style: 'display:flex;flex-direction:column;gap:calc(var(--u)*2.4);background:rgba(29,18,80,.66);border-radius:calc(var(--u)*3);padding:calc(var(--u)*4);max-height:72vh;overflow:auto;max-width:calc(100% - var(--u)*6)' },
        line('piSafe'), line('piTickets'), line('piProgress'), line('piControls')),
      h('button', { class: 'cr-btn gold', onclick: () => this.showMenu() }, t('close')),
    );
    this.layer.append(h('div', { class: 'cr-safe' },
      h('div', { class: 'cr-top' }, h('button', { class: 'cr-round', 'aria-label': t('back'), onclick: () => this.showMenu() }, getLang() === 'en' ? '←' : '→')),
      panel), this._toastEl());
  }

  // ---- race ---------------------------------------------------------------------------------------------------

  startRace(index, mode = 'race') {
    this._endRace();
    this.trackIndex = index;
    this.raceMode = mode;
    this._bumpCount = 0;
    const def = TRACKS[index];
    const track = new TrackPath(def);
    const df = difficultyFlags(this.save, this.easy);
    this._raceEasy = df.easy;
    const solo = mode === 'relax' || mode === 'roam';
    const two = mode === 'two';
    const laps = mode === 'trial' || mode === 'party' ? 1 : (mode === 'relax' || mode === 'roam') ? 99 : undefined;
    const p2Id = two ? (this.save.owned.find((id) => id !== this.save.selected) || 'bunny') : undefined;
    // ROUND 3 item 7: is this the child's very first race? (no finishes yet) -> gentle rivals, a guaranteed first win.
    const firstEver = mode === 'race' && !(this.save.stickers && this.save.stickers.length) && Object.keys(this.save.best || {}).length === 0;
    const race = new Race(track, {
      racerId: this.save.selected,
      upgrades: this.save.upgrades,
      easy: df.easy,
      difficulty: def.difficulty + df.rivalBoost,
      assist: this.save.steerAssist,
      solo,
      twoPlayer: two,
      p2RacerId: p2Id,
      follow: mode === 'follow',
      mirror: mode === 'mirror',
      parade: mode === 'parade',
      firstRace: firstEver,
      seed: (Date.now() % 100000) + index,
      ...(laps ? { laps } : {}),
    });
    const scene = new THREE.Scene();
    // Backdrop panoramas: only pano1..pano6 exist as art, so later tracks reuse them in turn
    // (Phase 2F tracks 7-9 ride under pano1/2/3 skies) instead of asking for files that do not exist.
    const world = new World(scene, track, race, { start: t('title'), sub: name(def), base: this.base, pano: index % 6, variant: index }, this.quality);
    const carObjs = race.cars.map((c) => {
      const m = this._carModel(c.racer.id);
      // a soft round contact shadow so the car reads as sitting on the road (cheap fake shadow)
      const shadow = groundShadow(3.6);
      shadow.position.y = 0.05;
      m.add(shadow);
      const shield = makeShieldBubble();
      shield.visible = false;
      m.add(shield);
      const flame = glowSprite(0xff922b, 2.4, 0.95);
      flame.position.set(0, 0.7, -1.7);
      flame.visible = false;
      m.add(flame);
      const sparks = [-1, 1].map((sx) => {
        const sp = glowSprite(0x4dabf7, 1.2, 1);
        sp.position.set(sx * 0.9, 0.3, -1.1);
        sp.visible = false;
        m.add(sp);
        return sp;
      });
      // The child always knows which car is theirs: a soft gold ring under the player's bumper so the hero
      // stands out from the busy carnival and the rivals at phone size (bar §6.4: main object clearly brighter).
      let marker = null;
      if (c.isPlayer) {
        marker = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.13, 10, 40), glow(0xffe066));
        marker.rotation.x = Math.PI / 2;
        marker.position.y = 0.18;
        m.add(marker);
        this._applyLook(m); // paint / hat / wheel-trail chosen by the child
      } else if (c.isP2) {
        // the second human player gets a blue ring so both children can tell their car apart
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.13, 10, 40), glow(0x4dabf7));
        ring2.rotation.x = Math.PI / 2;
        ring2.position.y = 0.18;
        m.add(ring2);
      }
      scene.add(m);
      return { c, m, shield, flame, sparks, marker };
    });
    const blast = new THREE.Mesh(new THREE.TorusGeometry(1, 0.25, 8, 40), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    blast.visible = false;
    scene.add(blast);
    // Phase 4: ghost (time-trial) — replay the saved best line as a translucent car.
    this._ghostRec = [];
    this._ghostIdx = 0;
    this._ghostData = mode === 'trial' && Array.isArray(this.save.ghost[def.id]) && this.save.ghost[def.id].length > 4 ? this.save.ghost[def.id] : null;
    this.ghostObj = null;
    if (this._ghostData) {
      const gm = this._carModel(this.save.selected);
      gm.traverse((o) => {
        if (o.isMesh && o.material) {
          o.material = o.material.clone();
          o.material.transparent = true;
          o.material.opacity = 0.35;
          o.material.depthWrite = false;
        }
      });
      scene.add(gm);
      this.ghostObj = { m: gm };
    }
    this.r = { track, race, scene, world, carObjs, blast, blastT: 0, camPos: null, camUp: new THREE.Vector3(0, 1, 0), camPos2: null, camUp2: new THREE.Vector3(0, 1, 0), finishT: -1, lastToastBump: 0 };
    // Tutorial 2.0 (round 2): a gentle hint appears only if the child is stuck for ~5 s; hides the moment they move.
    this.stuck = new StuckWatcher({ threshold: 2, after: 5, cooldown: 8 });
    this.mode = 'race';
    this.paused = false;
    this.sound.setMode(solo ? 'menu' : 'race'); // relax drive keeps the calm music bed, no race tune
    this.sound.setCarColour(this.save.look && this.save.look.paint); // ROUND 4 item 6: melody follows the car colour
    this.sound.setTrack(index);
    world.fireworks.onSpawn = () => this.sound.play('firework');
    this._buildHud();
    this._placeCamera(1);
    // Extra backlog #1: a tiny picture-bubble story before a single race (a soft goal, no pressure).
    this._storyPaused = false;
    if (mode === 'race') {
      const st = TRACK_STORIES[def.id];
      if (st) this._showStoryCard(st);
    }
  }

  /** Show the track's little story as a picture bubble; the race waits (soft-paused) until the child taps Play. */
  _showStoryCard(story) {
    this._storyPaused = true;
    const card = h('div', { class: 'cr-safe', style: 'position:absolute;inset:0;z-index:45;display:flex;align-items:center;justify-content:center;background:rgba(20,10,50,.55)' },
      h('div', { class: 'cr-col', style: 'gap:calc(var(--u)*3);background:linear-gradient(180deg,#3b1f7a,#7b2f8f);border-radius:calc(var(--u)*4);padding:calc(var(--u)*5);max-width:calc(var(--u)*80);text-align:center;box-shadow:0 calc(var(--u)*2) calc(var(--u)*8) rgba(0,0,0,.5)' },
        h('div', { style: 'font-size:calc(var(--u)*16);line-height:1' }, story.emoji),
        h('div', { class: 'cr-sub', style: 'font-size:calc(var(--u)*5);color:#fff;margin:0' }, name(story)),
        h('button', { class: 'cr-btn gold', onclick: () => { card.remove(); this._storyPaused = false; this.sound.unlock(); this._voiceSay('go'); } }, '🏁 ', t('tutorialStart')),
      ),
    );
    this.layer.append(card);
  }

  _endRace() {
    if (this.roam) {
      try { this.roam.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); } catch (_) { /* fine */ }
      this.roam = null; this.roamHud = null;
    }
    if (!this.r) return;
    this.r.world.dispose();
    this.r.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    this.r = null;
  }

  _buildHud() {
    this._clearLayer();
    const safe = h('div', { class: 'cr-safe' });
    this.hud = {};
    this.hud.tickets = h('span', {}, num(0));
    this.hud.lap = h('div', { class: 'cr-pill cr-lap' }, `${t('lap')} ${num(1)}/${num(this.r.race.laps)}`);
    safe.append(h('div', { class: 'cr-top' },
      h('div', { class: 'cr-pill' }, h('span', { class: 'tk' }), this.hud.tickets),
      h('div', { class: 'cr-row' }, this._muteBtn(),
        h('button', { class: 'cr-round', 'aria-label': t('paused'), onclick: (e) => { e.stopPropagation(); this.pause(); } }, '⏸'))));
    safe.append(this.hud.lap);
    if (this.raceMode === 'roam') this.hud.lap.style.display = 'none'; // free roam: no lap pressure
    // progress bar: everyone's place on the lap, the finish flag on top
    const prog = h('div', { class: 'cr-prog' }, h('div', { class: 'flag' }, '🏁'));
    this.hud.dots = this.r.race.cars.map((c) => {
      const d = h('div', { class: `dot${c.isPlayer ? ' me' : ''}` }, ANIMAL_EMOJI[c.racer.animal]);
      prog.append(d);
      return d;
    });
    safe.append(prog);
    this.hud.placeNum = h('b', {}, num(this.r.race.cars.length));
    this.hud.item = h('button', { class: 'cr-item', 'aria-label': 'item', onpointerdown: (e) => { e.stopPropagation(); e.preventDefault(); this.input.item = true; } });
    this.hud.horn = h('button', { class: 'cr-round', 'aria-label': t('horn'), style: 'width:calc(var(--u)*12);height:calc(var(--u)*12);font-size:calc(var(--u)*6);background:#e8590c', onpointerdown: (e) => { e.stopPropagation(); e.preventDefault(); this._honkPlayer(); } }, '📯');
    safe.append(h('div', { class: 'cr-bottom' },
      h('div', { class: 'cr-place' }, this.hud.placeNum, h('i', {}, `/${num(this.r.race.cars.length)}`)),
      h('div', { style: 'display:flex;align-items:center;gap:calc(var(--u)*2)' }, this.hud.horn, this.hud.item)));
    // ROUND 4 item 3: a little boost meter under the HUD (fills by clean driving + bumping friends)
    this.hud.boostFill = h('div', { style: 'height:100%;width:0%;background:linear-gradient(90deg,#74c0fc,#ffd43b);transition:width .12s' });
    safe.append(h('div', { id: 'cr-boost', style: 'position:absolute;left:50%;bottom:calc(var(--u)*13.5);transform:translateX(-50%);width:calc(var(--u)*34);height:calc(var(--u)*3);background:rgba(29,18,80,.6);border:calc(var(--u)*.4) solid #fff;border-radius:calc(var(--u)*1.5);overflow:hidden;z-index:11' }, this.hud.boostFill));
    this.hud.count = h('div', { class: 'cr-count' });
    this.hud.hint = h('div', { class: 'cr-hint' }, h('span', { class: 'hand' }, '👆'), this.easy ? t('holdEasy') : t('hold'));
    safe.append(this.hud.count, this.hud.hint);
    // Big on-screen steer buttons (extra #10), swapped for left-handed children.
    if (this.bigButtons) {
      const mkBtn = (dir, label) => h('button', {
        class: 'cr-round',
        'aria-label': dir < 0 ? 'left' : 'right',
        style: `position:absolute;bottom:calc(var(--u)*26);${dir < 0 ? (this.leftHanded ? 'right' : 'left') : (this.leftHanded ? 'left' : 'right')}:calc(var(--u)*3);width:calc(var(--u)*15);height:calc(var(--u)*15);font-size:calc(var(--u)*7);z-index:20`,
        onpointerdown: (e) => { e.stopPropagation(); e.preventDefault(); this.input.btnSteer = dir; },
        onpointerup: () => { this.input.btnSteer = 0; },
        onpointercancel: () => { this.input.btnSteer = 0; },
        onpointerleave: () => { this.input.btnSteer = 0; },
      }, label);
      safe.append(mkBtn(-1, '◀'), mkBtn(1, '▶'));
    }
    // Two-player (B.2): split-screen divider, two labels, a second little HUD (P2) and on-screen steer buttons.
    if (this.raceMode === 'two') {
      safe.append(h('div', { style: 'position:absolute;top:0;bottom:0;left:50%;width:calc(var(--u)*0.4);background:rgba(255,255,255,.65);z-index:15;pointer-events:none' }));
      safe.append(h('div', { class: 'cr-sub', style: 'position:absolute;top:calc(var(--u)*2);left:calc(var(--u)*3);z-index:16;pointer-events:none' }, '🏎️ P1'));
      safe.append(h('div', { class: 'cr-sub', style: 'position:absolute;top:calc(var(--u)*2);left:calc(50% + var(--u)*3);z-index:16;pointer-events:none' }, '👫 P2'));
      this.hud2 = { lap: h('span', {}, ''), place: h('span', {}, '') };
      safe.append(h('div', { class: 'cr-pill', style: 'position:absolute;top:calc(var(--u)*7);right:calc(var(--u)*3);z-index:16;pointer-events:none;font-size:calc(var(--u)*3.6)' }, '🏁 ', this.hud2.lap, ' · ', this.hud2.place));
      const mk2 = (dir, label, left) => h('button', {
        class: 'cr-round',
        'aria-label': dir < 0 ? 'player 2 left' : 'player 2 right',
        style: `position:absolute;bottom:calc(var(--u)*3);left:calc(var(--u)*${left});width:calc(var(--u)*14);height:calc(var(--u)*14);font-size:calc(var(--u)*6);background:#1c7ed6;z-index:20`,
        onpointerdown: (e) => { e.stopPropagation(); e.preventDefault(); this.input2.btnSteer = dir; },
        onpointerup: () => { this.input2.btnSteer = 0; },
        onpointercancel: () => { this.input2.btnSteer = 0; },
        onpointerleave: () => { this.input2.btnSteer = 0; },
      }, label);
      safe.append(mk2(-1, '◀', 2), mk2(1, '▶', 18));
    }
    this.layer.append(safe, this._toastEl());
    this._hudCache = {};
  }

  _toastEl() {
    this.toastEl = h('div', { class: 'cr-toast' });
    return this.toastEl;
  }

  toast(text, secs = 1.2) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.remove('show');
    void this.toastEl.offsetWidth;
    this.toastEl.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => this.toastEl && this.toastEl.classList.remove('show'), secs * 1000);
  }

  /** The child's own horn (A.2/x5): a friendly beep at the pitch they chose in «شكلي». Small cooldown so it cannot spam. */
  _honkPlayer() {
    if (this._hornCd && Date.now() - this._hornCd < 300) return;
    this._hornCd = Date.now();
    try { this.sound.unlock(); } catch (_) {}
    const id = (this.save.look && this.save.look.horn) || 'classic';
    const horn = HORNS.find((h) => h.id === id) || HORNS[0];
    this.sound.hornBeep(horn.note);
    // ROUND 4 invented: ducks hop when the child honks
    if (this.r && this.r.world && this.r.world.reactDucks) { this.r.world.reactDucks(); this.toast('📯 🦆', 0.6); }
    else this.toast('📯', 0.5);
  }

  pause() {
    if (this.mode !== 'race' || this.paused) return;
    this.paused = true;
    this.input.pointer = null;
    if (this.input2) { this.input2.pointer = null; this.input2.btnSteer = 0; }
    this.sound.engine(false);
    this.sound.suspend();
    const dim = h('div', { class: 'cr-dim' }, h('div', { class: 'cr-panel' },
      h('div', { class: 'cr-title', style: 'font-size:calc(var(--u)*8)' }, t('paused')),
      h('button', { class: 'cr-btn gold', onclick: () => { dim.remove(); this.paused = false; this.sound.resume(); } }, '▶ ', t('resume')),
      h('button', { class: 'cr-btn blue', onclick: () => { this.sound.resume(); this.startRace(this.trackIndex, this.raceMode); } }, '↻ ', t('restart')),
      h('button', { class: 'cr-btn', onclick: () => { this.sound.resume(); this.showMenu(); } }, t('quit'))));
    this.layer.append(dim);
  }

  _bindInput() {
    const root = this.root;
    root.addEventListener('pointerdown', () => this.sound.unlock(), true);

    // Phones only allow sound to start from a finished tap (finger lifted) or a key press — not from the moment a
    // finger touches the screen. Try on every one of these until the sound is running.
    for (const ev of ['pointerup', 'touchend', 'click', 'keydown']) {
      root.addEventListener(ev, () => this.sound.unlock(), { capture: true, passive: true });
    }
    root.addEventListener('click', (e) => { if (e.target.closest('button')) this.sound.play('tap'); }, true);
    const onDown = (e) => {
      if (e.target.closest('button')) return;
      if ((this.mode !== 'race' && this.mode !== 'freeroam') || this.paused) return;
      // Two-player: two simple control zones — the left half of the screen drives P1, the right half drives P2.
      let inp = this.input;
      if (this.raceMode === 'two') inp = e.clientX < (this.root.clientWidth || window.innerWidth) / 2 ? this.input : this.input2;
      if (inp.pointer !== null) return;
      inp.pointer = e.pointerId;
      inp.x0 = e.clientX;
      inp.x = e.clientX;
      try { root.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
    };
    const onMove = (e) => {
      if (e.pointerId === this.input.pointer) this.input.x = e.clientX;
      else if (e.pointerId === this.input2.pointer) this.input2.x = e.clientX;
    };
    const onUp = (e) => {
      if (e.pointerId === this.input.pointer) this.input.pointer = null;
      else if (e.pointerId === this.input2.pointer) this.input2.pointer = null;
    };
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    root.addEventListener('contextmenu', (e) => e.preventDefault());
    this._onKey = (e) => {
      this.sound.unlock();
      const k = e.key.toLowerCase();
      if (e.type === 'keydown') {
        if (this.mode === 'race' && (k === 'escape' || k === 'p')) this.pause();
        if (k === ' ' || k === 'enter' || k === 'x') this.input.item = this.mode === 'race';
        this.input.keys.add(k);
      } else this.input.keys.delete(k);
      if (this.mode === 'race' && ['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' '].includes(k)) e.preventDefault();
    };
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKey);
  }

  _readInput() {
    const i = this.input;
    const unit = parseFloat(this.root.style.getPropertyValue('--u')) || 4;
    let throttle = 0;
    let steer = 0;
    if (i.pointer !== null) {
      throttle = 1;
      const max = unit * 13;
      let d = i.x - i.x0;
      // keep the "centre" close so turning back is quick
      if (Math.abs(d) > max) {
        i.x0 = i.x - Math.sign(d) * max;
        d = Math.sign(d) * max;
      }
      steer = d / max;
    }
    const k = i.keys;
    if (k.has('arrowup') || k.has('w')) throttle = 1;
    if (k.has('arrowleft') || k.has('a')) steer = -1;
    if (k.has('arrowright') || k.has('d')) steer = 1;
    const item = i.item;
    i.item = false;
    // big on-screen buttons override; then gentle auto-steer for the youngest when nothing is touched
    if (i.btnSteer) steer = i.btnSteer;
    if (this.autoSteer && this.raceMode !== 'two' && !i.pointer && !i.btnSteer && Math.abs(steer) < 0.05 && this.r && this.r.race) {
      const c = this.r.race.player;
      steer = clamp(this.r.track.curvature(c.s + 6) * 18 - c.x / (this.r.track.width * 1.6), -1, 1);
    }
    return { throttle, steer: clamp(steer, -1, 1), item, trick: 0 };
  }

  /** Second player (two-player): right-half drag zone, J/L keys, or on-screen P2 ◀ ▶ — auto-throttle. */
  _readInput2() {
    const i2 = this.input2 || (this.input2 = { btnSteer: 0, pointer: null, x0: 0, x: 0, keys: new Set() });
    const unit = parseFloat(this.root.style.getPropertyValue('--u')) || 4;
    let steer = i2.btnSteer || 0;
    if (i2.pointer !== null) {
      const max = unit * 13;
      let d = i2.x - i2.x0;
      if (Math.abs(d) > max) { i2.x0 = i2.x - Math.sign(d) * max; d = Math.sign(d) * max; }
      steer = d / max;
    }
    const k = this.input.keys;
    if (k.has('j')) steer = -1;
    if (k.has('l')) steer = 1;
    return { throttle: 1, steer: clamp(steer, -1, 1), item: false, trick: 0 };
  }

  // ---- per frame ----------------------------------------------------------------------------------------------

  _frame() {
    const dt = Math.min(this.clock.getDelta(), 0.1);
    this._adapt(dt);
    if (this.mode === 'race' && this.r && !this.paused) this._raceFrame(dt); // may end the race (results)
    if (this.mode === 'freeroam' && this.roam && !this.paused) this._roamFrame(dt);
    if (this.mode === 'race' && this.r) {
      this._renderRace();
    } else if (this.mode === 'freeroam' && this.roam) {
      this._renderRoam();
    } else if (this.showcase) {
      this._showcaseFrame(dt);
      this.renderer.render(this.showcase, this.camera);
    }
  }

  /** Render the race. Two-player draws split-screen: left viewport = P1, right = P2, each its own camera. */
  _renderRace() {
    const r = this.r;
    const gl = this.renderer;
    if (this.raceMode === 'two' && this.splitTwo && r.race.p2car) {
      const size = gl.getSize(new THREE.Vector2());
      const w = Math.max(2, size.x), h = Math.max(2, size.y);
      const half = Math.floor(w / 2);
      this.camera.aspect = half / h; this.camera.updateProjectionMatrix();
      this.camera2.aspect = (w - half) / h; this.camera2.updateProjectionMatrix();
      gl.setScissorTest(true);
      gl.setViewport(0, 0, half, h); gl.setScissor(0, 0, half, h); gl.render(r.scene, this.camera);
      gl.setViewport(half, 0, w - half, h); gl.setScissor(half, 0, w - half, h); gl.render(r.scene, this.camera2);
      gl.setScissorTest(false);
      gl.setViewport(0, 0, w, h); gl.setScissor(0, 0, w, h);
    } else {
      gl.render(r.scene, this.camera);
    }
  }

  _adapt(dt) {
    // keep it smooth on slower phones: lower the resolution a step when frames are slow
    this.frameTimes.push(dt);
    if (this.frameTimes.length < 90) return;
    const avg = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;
    this.frameTimes.length = 0;
    if (avg > 1 / 42 && this.pr > 0.75) {
      this.pr = Math.max(0.75, this.pr - 0.25);
      this.renderer.setPixelRatio(this.pr);
      this._resize();
      this.goodWindows = 0;
    } else if (avg < 1 / 57 && this.pr < this.maxPR) {
      if (++this.goodWindows >= 4) {
        this.pr = Math.min(this.maxPR, this.pr + 0.25);
        this.renderer.setPixelRatio(this.pr);
        this._resize();
        this.goodWindows = 0;
      }
    }
  }

  _showcaseFrame(dt) {
    const tt = this.clock.elapsedTime;
    if (!this.reduceMotion) this.turntable.rotation.y += dt * 0.6;
    // ROUND 3 item 6: a funny idle — the car on the turntable wobbles and blinks its headlights (off for reduce-motion)
    if (this._ttCar) {
      if (this.reduceMotion) {
        this._ttCar.rotation.z = 0;
        for (const l of this._ttLights || []) l.visible = true;
      } else {
        this._ttCar.rotation.z = Math.sin(tt * 1.6) * 0.05;
        this._ttCar.position.y = Math.abs(Math.sin(tt * 1.6)) * 0.06;
        this._ttCar.scale.setScalar(1.6 + Math.abs(Math.sin(tt * 3)) * 0.05); // a happy little dance
        const th = this._ttCar.userData && this._ttCar.userData.hat;
        if (th) th.rotation.z = Math.sin(tt * 2.4) * 0.18; // ROUND 4 item 4b: hat wobbles on the turntable
        const blink = Math.sin(tt * 2.4) > 0.55;
        for (const l of this._ttLights || []) l.visible = blink;
      }
    }
    const portrait = this.camera.aspect < 1;
    if (this.mode === 'results' && this.podium.visible) {
      const a = this.reduceMotion ? 0 : Math.sin(tt * 0.3) * 0.35;
      this.camera.position.set(Math.sin(a) * 15, 6.5, Math.cos(a) * 15 + (portrait ? 4 : 0));
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(0, 2.6, 0);
      // ROUND 4 item 4: the podium cars bob and cheer (stilled under reduce-motion)
      for (const o of this.podium.children) {
        if (!o.userData.isCar) continue;
        if (o.userData.baseY == null) o.userData.baseY = o.position.y;
        o.position.y = o.userData.baseY + (this.reduceMotion ? 0 : Math.abs(Math.sin(tt * 3 + o.position.x)) * 0.3);
      }
    } else if (this.mode === 'menu' && !this.reduceMotion) {
      // A living title: the camera drifts in a slow circle around the funfair stage (still for reduce-motion users).
      const a = tt * 0.18;
      const d = portrait ? 12 : 9.5;
      this.camera.position.set(Math.sin(a) * d, 3.2 + Math.sin(tt * 0.5) * 0.4, Math.cos(a) * d);
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(0, portrait ? 0.2 : 1.2, 0);
    } else {
      const d = portrait ? 12 : this.mode === 'garage' ? 15 : 9.5;
      this.camera.position.set(0, 3.2, d);
      this.camera.up.set(0, 1, 0);
      // garage: the car sits higher on the screen, above the panels
      // garage: the car sits high on the screen, above the panels (centred between them on wide screens)
      this.camera.lookAt(0, this.mode === 'garage' ? (portrait ? -1.6 : -0.6) : (portrait ? 0.2 : 1.2), 0);
    }
  }

  _raceFrame(dt) {
    const r = this.r;
    const race = r.race;
    if (this._storyPaused) { // the story bubble is up: hold the race still, keep the scene alive
      r.world.update(dt, this.camera, this.reduceMotion);
      this._placeCars(dt);
      this._placeCamera(dt);
      this._updateHud();
      return;
    }
    const ctl = this._readInput();
    const ctl2 = this.raceMode === 'two' ? this._readInput2() : null;
    race.step(dt, ctl, ctl2);
    // Tutorial 2.0: show a hint only when the child has been stuck ~5 s (never during the countdown); hide it when they move.
    if (race.phase === 'race' && !race.player.finished) {
      const act = this.stuck.step(dt, race.player.v);
      if (act === 'show') this.toast(`${t('stuckHint')} 👆`, 2.4);
    }
    if (race.phase !== 'countdown' && this.hud.hint && (ctl.throttle > 0 || Math.abs(ctl.steer) > 0.2 || race.time > 6)) {
      this.hud.hint.remove();
      this.hud.hint = null;
    }
    for (const e of race.events) this._onEvent(e);
    if (race.phase === 'race' && this.raceMode !== 'relax') {
      this.sound.engine(true);
      this.sound.engineUpdate(race.player.v, race.player.boost > 0, race.player.airborne);
      // ROUND 3 item 5: tyre sound follows the ground — wet (rain/puddle), sand (beach track), else dry
      const pp = race.player;
      const onWet = (race.puddles || []).some(([a, b]) => pp.s >= a && pp.s <= b);
      const ground = onWet ? 'wet' : (TRACKS[this.trackIndex] && TRACKS[this.trackIndex].id === 'matrouh' ? 'sand' : 'dry');
      this.sound.tyre(pp.slip, ground);
    } else if (this.raceMode === 'relax') {
      this.sound.engine(false); // a calm, quiet relax drive
    }
    r.world.update(dt, this.camera, this.reduceMotion);
    if (this.raceMode === 'relax' || this.raceMode === 'roam') r.world.setDayNight((race.time % 180) / 180); // slow day→dusk→night (extra #3)
    this._placeCars(dt);
    this._placeCamera(dt);
    // Phase 4: record the player's line (ghost) and replay the saved best in a time trial.
    if (this._ghostRec && race.phase === 'race') {
      const p = race.player;
      const last = this._ghostRec[this._ghostRec.length - 1];
      if (!last || race.time - last.t >= 0.033) this._ghostRec.push({ t: +race.time.toFixed(3), s: +p.s.toFixed(3), x: +p.x.toFixed(3), h: +p.h.toFixed(3) });
    }
    if (this.ghostObj && this._ghostData) this._driveGhost(race.time);
    this._updateHud();
    if (r.blast.visible) {
      r.blastT += dt;
      const k = r.blastT / 0.5;
      r.blast.scale.setScalar(1 + k * 14);
      r.blast.material.opacity = 1 - k;
      if (k >= 1) r.blast.visible = false;
    }
    // Invented (child-visible): driving under a balloon arch pops a little star-burst + a soft pop (off for reduce-motion)
    if (race.phase === 'race') {
      const s = race.player.s, L = r.track.length;
      const prevS = r._archPrev != null ? r._archPrev : s;
      for (const f of (r.track.def && r.track.def.arches) || []) {
        const pos = f * L;
        if (prevS <= pos && s > pos && s - prevS < L * 0.5) {
          if (!this.reduceMotion) { this._bumpPuff(0.8); this.sound.play('bubbles'); }
        }
      }
      r._archPrev = s;
    }
    if (r.finishT >= 0) {
      r.finishT += dt;
      if (r.finishT > 2.4) this.showResults();
    }
  }

  /** Speak an Egyptian-Arabic line, ducking the music/ambience so it is heard clearly. */
  _voiceSay(key) { this.sound.duck(1.2); this.voice.say(key); }

  _onEvent(e) {
    const r = this.r;
    const me = r.race.player.id;
    this._sfx(e, me);
    switch (e.type) {
      case 'count':
        if (e.n >= 3) this._voiceSay('count');
        this.hud.count.textContent = num(e.n);
        break;
      case 'go':
        this._voiceSay('go');
        this.hud.count.classList.add('word');
        this.hud.count.textContent = t('go');
        setTimeout(() => this.hud && this.hud.count && (this.hud.count.textContent = ''), 700);
        if (!this.reduceMotion) this._balloonRelease(); // ROUND 4 invented: balloons rise at GO
        this.sound.introJingle(); // ROUND 6 item 6: per-track intro jingle at GO
        break;
      case 'perfectStart':
        // ROUND 4 item 3: a rocket start when the child holds the pedal at "go"
        this.toast(t('perfectStart'), 1.4);
        this.sound.play('boost');
        this.sound.swell();
        if (!this.reduceMotion) this._confetti();
        break;
      case 'lap':
        this._voiceSay('lap');
        this._awardStickers(['first_lap']);
        this.toast(e.lap === r.race.laps ? t('lastLap') : `${t('lap')} ${num(e.lap)}`, 1.4);
        break;
      case 'lead':
        this._voiceSay('overtake');
        this.toast(t('lead'), 1.2);
        this.sound.crowdRoar(); // ROUND 6 item 6: crowd roar swell
        break;
      case 'boost':
        this._voiceSay('nitro');
        break;
      case 'ticket':
        if (e.car === me) this._voiceSay('pickup');
        break;
      case 'spin':
        if (e.car === me) { this._voiceSay('bump'); this.toast(t('oops'), 0.9); }
        break;
      case 'wallHelp':
        // ROUND 5: a gentle one-time cue when the child keeps scraping a wall (the adaptive help is quietly on)
        this.toast(t('wallHelp'), 1.6);
        break;
      case 'puddleSplash':
        // ROUND 5: a little water splash when the child drives into a puddle
        this.sound.play('bubbles');
        this._splash();
        break;
      case 'shieldPop':
        if (e.car === me) this.toast(t('shielded'), 1);
        break;
      case 'trick':
        if (e.car === me) { this._voiceSay('trick'); this.toast(t('trick'), 1); this._addMoment('trick'); }
        break;
      case 'driftBoost':
        if (e.car === me && e.tier >= 2) { this._voiceSay('nitro'); this.toast(t('drift'), 0.8); }
        break;
      case 'spring':
        this.toast(t('spring'), 0.9);
        this._addMoment('spring');
        this._confetti();
        break;
      case 'rainbow':
        this.toast(t('rainbow'), 1);
        this._addMoment('rainbow');
        this._confetti();
        break;
      case 'shortcut':
        this.toast(t('shortcut'), 1.1);
        this._addMoment('shortcut');
        this._confetti();
        break;
      case 'bump':
        this._bumpCount += 1;
        this._awardStickers(['first_bump']);
        this._addMoment('bump');
        // ROUND 3 item 1: make the rebound visible — camera nudge + a star puff (both off for reduce-motion)
        if (!this.reduceMotion) {
          this._shakeT = 0.22;
          this._shakeAmp = Math.min(0.5, 0.14 + (e.power || 0) * 0.02);
          this._bumpPuff(Math.min(1, (e.power || 0) / 10));
          if (this.raceMode === 'party') this._ticketBurst(); // ROUND 4 item 5: bumper-party ticket bursts
        }
        if (r.race.time - r.lastToastBump > 4) {
          r.lastToastBump = r.race.time;
          // a named rival gives a friendly reaction (text/emoji only — no new voice lines)
          const otherId = e.a === me ? e.b : e.a;
          const rr = RACERS.find((x) => x.id === otherId);
          this.toast(rr ? `${name(rr)} ${['💥', '😄', '🎈', '😆'][this._bumpCount % 4]}` : t('bump'), 0.8);
        }
        break;
      case 'blast': {
        const c = r.race.cars[e.car];
        r.blast.position.copy(r.track.world(c.s, c.x, 0.6));
        r.blast.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), r.track.upAt(c.s));
        r.blast.visible = true;
        r.blastT = 0;
        break;
      }
      case 'finish':
        this.toast(t('finish'), 2);
        r.finishT = 0;
        r.result = e;
        this._fireworksShow();
        this.sound.crowdRoar(); // ROUND 6 item 6: crowd roar at the finish
        if (!this.reduceMotion) this._confettiCannons(); // ROUND 5: corner confetti cannons at the finish
        if (!this.reduceMotion) this._photoFlash(); // ROUND 3 item 2: snapshot flash at the line
        break;
      case 'golden': {
        const gid = TRACKS[this.trackIndex].id;
        this.toast('🎫 ×10', 1.4);
        this._awardStickers(['first_golden']);
        this._addMoment('golden');
        if (!this.save.goldens.includes(gid)) { this.save.goldens.push(gid); this._saveNow(); }
        break;
      }
      case 'mascot': {
        const mid = TRACKS[this.trackIndex].id;
        this.toast('🔮 ' + t('newSticker'), 1.6);
        this._awardStickers(['first_secret']);
        this._addMoment('secret');
        if (!this.save.secrets.includes(mid)) { this.save.secrets.push(mid); this._saveNow(); }
        this.sound.play('win');
        break;
      }
      case 'cheerZone':
        this._awardStickers(['first_cheer']);
        this.sound.play('giggle');
        break;
      case 'magnet':
        if (e.car === me) this._awardStickers(['first_magnet']);
        break;
      case 'rivalHello': {
        const hr = RACERS.find((x) => x.id === e.car);
        if (hr) this.toast(`${name(hr)} 👋`, 1.2);
        // x11: the honk comes from the rival's side — pan it left/right and fade it with distance so the ear can place it.
        const rc = r.race.cars.find((c) => c.id === e.car);
        const pc = r.race.player;
        if (rc && pc) {
          this.sound.playAt('honk', { pan: panFor(rc.x - pc.x, 12), gain: gainForDistance(Math.abs(rc.progress - pc.progress), { near: 2, far: 20, min: 0.45 }), arg: rivalHornNote(e.car) });
        } else this.sound.play('honk', rivalHornNote(e.car));
        break;
      }
      case 'rivalCheer': {
        // Rival personality 2.0: a rival the child just passed applauds them (friendly, no penalty).
        const cr = RACERS.find((x) => x.id === e.car);
        if (cr) this.toast(`${name(cr)} 👏`, 1.2);
        this.sound.cheer();
        this.sound.swell(); // ROUND 3 item 5: a little music swell on an overtake
        break;
      }
      case 'fun': {
        const k = e.kind;
        const pc = r.race.player;
        // ROUND 2 item 8: the sound comes from the side of the track the spot sits on — pan it left/right so the
        // child's ear can place the bell/splash/bubbles. Spots fire when the car is on them, so only the lateral
        // offset drives the pan (distance gain stays near 1).
        let spot = null, best = Infinity;
        const L = r.track.length;
        for (const f of r.race.fun || []) {
          if (f.kind !== k) continue;
          const raw = Math.abs(f.s - pc.s);
          const dd = Math.min(raw, L - raw);
          if (dd < best) { best = dd; spot = f; }
        }
        const play = (name) => (spot ? this.sound.playAt(name, { pan: panFor(spot.x - pc.x, 8) }) : this.sound.play(name));
        if (k === 'bell') { this.toast('🔔', 1); play('bell'); }
        else if (k === 'fountain') { this.toast('💦', 1); play('splash'); }
        else { this.toast('🫧', 1); play('bubbles'); this.sound.cheer(); }
        break;
      }
      default:
    }
  }

  _sfx(e, me) {
    const S = this.sound;
    const mine = e.car === undefined || e.car === me;
    switch (e.type) {
      case 'count': S.play('count'); break;
      case 'go': S.play('go'); break;
      case 'ticket': S.play('ticket', e.total); break;
      case 'item': S.play('item'); break;
      case 'rocket': if (mine) S.play('rocket'); break;
      case 'boost': S.play('boost'); break;
      case 'shield': if (mine) S.play('shield'); break;
      case 'magnet': if (mine) S.play('magnet'); break;
      case 'shieldPop': if (mine) S.play('shieldPop'); break;
      case 'blast': {
        // everybody hears a blast that is close to the player
        const c = this.r.race.cars[e.car];
        if (Math.abs(c.progress - this.r.race.player.progress) < 30) S.play('blast');
        break;
      }
      case 'bump': S.play('bump'); break;
      case 'spin': if (mine) S.play('spin'); break;
      case 'wall': if (mine) S.play('wall'); break;
      case 'jump': if (mine) S.play('jump'); break;
      case 'spring': if (mine) S.play('spring'); break;
      case 'rainbow': if (mine) S.play('rainbow'); break;
      case 'shortcut': if (mine) S.play('shortcut'); break;
      case 'land': if (mine) { S.play('land'); S.play('creak'); } break;
      case 'cheerZone': S.cheer(); break;
      case 'trick': if (mine) S.play('trick'); break;
      case 'driftTier': if (mine) S.play('driftTier', e.tier); break;
      case 'lap': S.play(e.lap === this.r.race.laps ? 'lastLap' : 'lap'); if (e.lap === this.r.race.laps) { S.setBright(true); this.toast(t('lastLapBanner'), 1.6); this._fireworksShow(); } break;
      case 'lead': S.play('lead'); S.cheer(); S.swell(); if (!this.reduceMotion) this._confetti(); break;
      case 'finish': S.engine(false); S.play('finish'); S.cheer(); break;
      default:
    }
  }

  _placeCars(dt) {
    const r = this.r;
    const tr = r.track;
    // Performance round 3 (ROUND 2 item 9): scratch objects reused every frame — no per-frame allocations in the hot loop.
    const sc = this._scratch || (this._scratch = { tv: new THREE.Vector3(), uv: new THREE.Vector3(), rv: new THREE.Vector3(), basis: new THREE.Matrix4(), q: new THREE.Quaternion(), axis: new THREE.Vector3(0, 1, 0), euler: new THREE.Euler(), v: new THREE.Vector3() });
    const { tv, uv, rv, basis, q, axis, euler } = sc;
    const tt = r.race.time;
    for (const o of r.carObjs) {
      const c = o.c;
      tr.world(c.s, c.x, c.h, o.m.position);
      tr.tangent(c.s, tv);
      tr.upAt(c.s, uv);
      rv.crossVectors(uv, tv);
      basis.makeBasis(rv, uv, tv);
      o.m.quaternion.setFromRotationMatrix(basis);
      q.setFromAxisAngle(axis, -c.yaw + c.spinAngle + (this.reduceMotion ? 0 : c.kick * 0.06));
      o.m.quaternion.multiply(q);
      // suspension: lean into turns (roll), dip and rock (pitch), hop after a landing or a bump
      // (held still for reduce-motion users, who get a steady car)
      const m = this.reduceMotion ? 0 : 1;
      if (m > 0) {
        euler.set(-c.pitch * m, 0, -c.roll * m);
        q.setFromEuler(euler);
        o.m.quaternion.multiply(q);
        o.m.position.addScaledVector(uv, c.bounce * m);
      }
      // a little bounce while driving, a squash after a bump, a tilt in the air (bounce off for reduce-motion)
      const bob = this.reduceMotion ? 0 : Math.sin(tt * 18 + c.id) * 0.04 * Math.min(1, c.v / 10);
      o.m.position.addScaledVector(uv, bob);
      const sq = 1 + c.bump * 0.22; // ROUND 3 item 1: a clearly-visible squash/stretch on a bumper contact
      o.m.scale.set(sq, 1 / sq, sq);
      // ROUND 4 item 4b: the little hat wobbles as the car drives (and on bumps)
      const hat = o.m.userData && o.m.userData.hat;
      if (hat) hat.rotation.z = this.reduceMotion ? 0 : Math.sin(tt * 12 + c.id) * 0.12 * Math.min(1, c.v / 12) + c.kick * 0.06;
      if (c.airborne) o.m.rotateX(-Math.min(0.35, c.vh * 0.03));
      o.shield.visible = c.shield > 0;
      o.flame.visible = c.boost > 0;
      if (o.flame.visible) {
        const f = this.reduceMotion ? 2.2 : 1.8 + Math.random() * 1.2;
        o.flame.scale.set(f, f, f);
      }
      const tier = c.drift > 0 ? (c.drift > 2.4 ? 3 : c.drift > 1.4 ? 2 : c.drift > 0.7 ? 1 : 0) : 0;
      for (const sp of o.sparks) {
        sp.visible = tier > 0;
        if (sp.visible) {
          sp.material.color.set([0, 0x4dabf7, 0xff922b, 0xff4fd8][tier]);
          const s = this.reduceMotion ? 1.1 : 0.8 + Math.random() * 0.8;
          sp.scale.set(s, s, s);
        }
      }
    }
  }

  _placeCamera(dt) {
    const r = this.r;
    if (this.raceMode === 'two' && r.race.p2car) { this._placeCameraTwo(dt); return; }
    if (r.finishT >= 0) { this._photoFinishCamera(dt); return; } // ROUND 3 item 2: photo-finish slow orbit
    if (r.race.phase === 'countdown') { this._startSweepCamera(dt); return; } // ROUND 4 item 4: start-line camera sweep
    const tr = r.track;
    const c = r.race.player;
    const high = this.cameraView === 'high';
    const m = this.reduceMotion ? 0 : 1; // reduce-motion: a calm, steady chase with no sway or speed zoom
    // speed-based pull-back: the faster (or boosting) the car, the further and a little higher the camera sits
    const speedK = Math.min(1, c.v / 30) + (c.boost > 0 ? 0.25 : 0);
    const back = (high ? 10.5 : 7.6) + speedK * 2.4 * m;
    const height = (high ? 7.6 : 4.7) + speedK * 0.5 * m;
    // look-ahead on turns: the camera aims into the bend and slides a little to the outside of it
    const bend = Math.max(-1, Math.min(1, tr.curvature(c.s + 10) * 30)) * m;
    const want = tr.world(c.s - back, c.x * 0.7 - bend * 0.9, height + c.h * 0.6);
    const look = tr.world(c.s + 11, c.x * 0.5 + bend * 2.2, 0.9 + c.h * 0.7);
    const up = tr.upAt(c.s);
    if (!r.camPos || dt >= 1) {
      r.camPos = want.clone();
      r.camUp.copy(up);
    } else {
      r.camPos.lerp(want, damp(7, dt));
      r.camUp.lerp(up, damp(5, dt)).normalize();
    }
    this.camera.position.copy(r.camPos);
    // ROUND 3 item 1: a short, gentle camera nudge on a bumper contact (skipped for reduce-motion)
    if (this._shakeT > 0) {
      this._shakeT -= dt;
      const k = Math.max(0, this._shakeT / 0.22) * (this._shakeAmp || 0.2);
      this.camera.position.x += (Math.random() * 2 - 1) * k;
      this.camera.position.y += (Math.random() * 2 - 1) * k * 0.6;
      this.camera.position.z += (Math.random() * 2 - 1) * k;
    }
    this.camera.up.copy(r.camUp);
    this.camera.lookAt(look);
    // a rival right behind the player would fill the screen: hide any car that comes too close to the camera
    for (const o of r.carObjs) {
      if (!o.c.isPlayer) o.m.visible = o.m.position.distanceToSquared(r.camPos) > 3.6 * 3.6;
    }
    // speed/boost zoom pulse — skipped for reduce-motion users (bar §6.8)
    const fov = this.reduceMotion ? this.baseFov : this.baseFov + (c.boost > 0 ? 8 : 0) + Math.min(6, c.v * 0.12);
    if (Math.abs(this.camera.fov - fov) > 0.05) {
      this.camera.fov += (fov - this.camera.fov) * damp(4, dt);
      this.camera.updateProjectionMatrix();
    }
  }

  /** ROUND 3 item 2: a "photo finish" — a slow, gentle orbit around the child's car at the line (still under reduce-motion). */
  _photoFinishCamera(dt) {
    const r = this.r;
    const p = r.race.player;
    const tr = r.track;
    const base = tr.world(p.s, p.x, 0.9);
    const tv = tr.tangent(p.s);
    const up = tr.upAt(p.s);
    const right = new THREE.Vector3().crossVectors(up, tv).normalize();
    const ang = 0.6 + (this.reduceMotion ? 0 : r.finishT * 0.5);
    const rad = 9;
    const want = base.clone()
      .addScaledVector(right, Math.cos(ang) * rad)
      .addScaledVector(tv, Math.sin(ang) * rad)
      .add(new THREE.Vector3(0, 5.2, 0));
    this.camera.position.lerp(want, this.reduceMotion ? 1 : damp(4, dt));
    this.camera.up.copy(up);
    this.camera.lookAt(base);
    const k = Math.min(1, r.finishT / 2.4);
    const fov = this.baseFov - (this.reduceMotion ? 0 : 5 * k);
    if (Math.abs(this.camera.fov - fov) > 0.05) { this.camera.fov += (fov - this.camera.fov) * damp(3, dt); this.camera.updateProjectionMatrix(); }
  }

  /** A quick soft white flash at the finish line (skipped for reduce-motion). */
  _photoFlash() {
    if (!this.root) return;
    const f = h('div', { style: 'position:absolute;inset:0;background:#fff;opacity:.75;pointer-events:none;z-index:60;transition:opacity .4s ease-out' });
    this.root.append(f);
    requestAnimationFrame(() => { f.style.opacity = '0'; });
    setTimeout(() => f.remove(), 520);
  }

  /** ROUND 4 item 4: a start-line camera sweep during the countdown that settles behind the car by GO (still for reduce-motion). */
  _startSweepCamera(dt) {
    const r = this.r;
    const p = r.race.player;
    const tr = r.track;
    const k = 1 - Math.min(1, Math.max(0, r.race.countdown) / 3.2); // 0 at start -> 1 at GO
    const base = tr.world(p.s, p.x, 0.9);
    const tv = tr.tangent(p.s);
    const up = tr.upAt(p.s);
    const right = new THREE.Vector3().crossVectors(up, tv).normalize();
    const ang = (this.reduceMotion ? 0.3 : (1 - k) * 1.2 + 0.3);
    const rad = 14 - k * 4;
    const want = base.clone()
      .addScaledVector(right, Math.cos(ang) * rad)
      .addScaledVector(tv, Math.sin(ang) * rad)
      .add(new THREE.Vector3(0, 6 - k, 0));
    this.camera.position.lerp(want, this.reduceMotion ? 1 : damp(5, dt));
    this.camera.up.copy(up);
    this.camera.lookAt(base);
  }

  /** One chase camera following a car (used by both split-screen halves). */
  _chaseInto(cam, r, c, posKey, upKey, dt) {
    const tr = r.track;
    const high = this.cameraView === 'high';
    const m = this.reduceMotion ? 0 : 1;
    const speedK = Math.min(1, c.v / 30) + (c.boost > 0 ? 0.25 : 0);
    const back = (high ? 10.5 : 7.6) + speedK * 2.4 * m;
    const height = (high ? 7.6 : 4.7) + speedK * 0.5 * m;
    const bend = Math.max(-1, Math.min(1, tr.curvature(c.s + 10) * 30)) * m;
    const want = tr.world(c.s - back, c.x * 0.7 - bend * 0.9, height + c.h * 0.6);
    const look = tr.world(c.s + 11, c.x * 0.5 + bend * 2.2, 0.9 + c.h * 0.7);
    const up = tr.upAt(c.s);
    if (!r[posKey] || dt >= 1) { r[posKey] = want.clone(); r[upKey].copy(up); }
    else { r[posKey].lerp(want, damp(7, dt)); r[upKey].lerp(up, damp(5, dt)).normalize(); }
    cam.position.copy(r[posKey]);
    cam.up.copy(r[upKey]);
    cam.lookAt(look);
    const fov = this.reduceMotion ? this.baseFov : this.baseFov + (c.boost > 0 ? 8 : 0) + Math.min(6, c.v * 0.12);
    if (Math.abs(cam.fov - fov) > 0.05) { cam.fov += (fov - cam.fov) * damp(4, dt); cam.updateProjectionMatrix(); }
  }

  /** Two-player: place BOTH split-screen cameras — left view follows P1, right view follows P2. */
  _placeCameraTwo(dt) {
    const r = this.r;
    this._chaseInto(this.camera, r, r.race.player, 'camPos', 'camUp', dt);
    this._chaseInto(this.camera2, r, r.race.p2car, 'camPos2', 'camUp2', dt);
    for (const o of r.carObjs) {
      const d1 = o.m.position.distanceToSquared(this.camera.position);
      const d2 = o.m.position.distanceToSquared(this.camera2.position);
      o.m.visible = Math.min(d1, d2) > 3.6 * 3.6;
    }
  }

  _driveGhost(tt) {
    const data = this._ghostData;
    if (!data || !data.length) return;
    let i = this._ghostIdx || 0;
    while (i < data.length - 1 && data[i + 1].t <= tt) i++;
    this._ghostIdx = i;
    const a = data[i];
    const b = data[Math.min(i + 1, data.length - 1)];
    const k = b.t > a.t ? Math.max(0, Math.min(1, (tt - a.t) / (b.t - a.t))) : 0;
    const s = a.s + (b.s - a.s) * k;
    const x = a.x + (b.x - a.x) * k;
    const h = a.h + (b.h - a.h) * k;
    const tr = this.r.track;
    tr.world(s, x, h, this.ghostObj.m.position);
    const tv = tr.tangent(s);
    const up = tr.upAt(s);
    const sc = this._scratch || (this._scratch = { tv: new THREE.Vector3(), uv: new THREE.Vector3(), rv: new THREE.Vector3(), basis: new THREE.Matrix4(), q: new THREE.Quaternion(), axis: new THREE.Vector3(0, 1, 0), euler: new THREE.Euler(), v: new THREE.Vector3() });
    sc.rv.crossVectors(up, tv);
    this.ghostObj.m.quaternion.setFromRotationMatrix(sc.basis.makeBasis(sc.rv, up, tv));
  }

  _updateHud() {
    const race = this.r.race;
    const p = race.player;
    const hc = this._hudCache;
    if (hc.tk !== p.collected) {
      hc.tk = p.collected;
      this.hud.tickets.textContent = num(p.collected);
    }
    if (hc.place !== p.place) {
      hc.place = p.place;
      this.hud.placeNum.textContent = num(p.place || 6);
    }
    // ROUND 4 item 3: reflect the boost meter
    if (hc.boost !== p.boostCharge) {
      hc.boost = p.boostCharge;
      if (this.hud.boostFill) this.hud.boostFill.style.width = `${Math.round((p.boostCharge || 0) * 100)}%`;
    }
    const lap = clamp(p.lap + 1, 1, race.laps);
    if (hc.lap !== lap) {
      hc.lap = lap;
      this.hud.lap.textContent = `${t('lap')} ${num(lap)}/${num(race.laps)}`;
    }
    if (hc.item !== p.item) {
      hc.item = p.item;
      this.hud.item.textContent = p.item ? ITEM_EMOJI[p.item] : '';
      this.hud.item.classList.toggle('full', !!p.item);
      if (p.item) this.hud.item.append(h('span', { class: 'lbl' }, t('tapItem')));
    }
    const total = race.laps * race.track.length;
    race.cars.forEach((c, i) => {
      const f = clamp(c.progress / total, 0, 1);
      this.hud.dots[i].style.top = `${(1 - f) * 100}%`;
    });
    // two-player: the second little HUD (right half) tracks P2 independently
    if (this.hud2 && race.p2car) {
      const p2 = race.p2car;
      this.hud2.lap.textContent = `${t('lap')} ${num(clamp(p2.lap + 1, 1, race.laps))}/${num(race.laps)}`;
      this.hud2.place.textContent = ordinal(p2.place || race.cars.length);
    }
  }

  // ---- results ------------------------------------------------------------------------------------------------

  showResults() {
    const r = this.r;
    const race = r.race;
    const place = r.result.place;
    const mode = this.raceMode;
    const trackIndex = this.trackIndex;
    const trackId = TRACKS[trackIndex].id;
    const time = r.result.time || 0;
    // ---- record the result: tickets & stars. Opening new tracks happens only in a normal single race. ----
    let won, starCount, unlockedNext = false;
    if (mode === 'race') {
      const out = applyResult(this.save, trackIndex, place, r.result.collected, this.easy);
      won = out.won; starCount = out.stars; unlockedNext = out.unlockedNext;
    } else {
      won = PLACE_TICKETS[place - 1] + r.result.collected;
      starCount = placeStars(place);
      this.save.best[trackId] = Math.min(this.save.best[trackId] ?? 6, place);
      if (mode === 'party') won += Math.min(60, (this._bumpCount || 0) * 2); // bumps pay in the bumper party
      this.save.tickets += won;
    }
    // ---- gentle "fun first" stickers ----
    const got = [];
    const give = (id) => { if (awardSticker(this.save, id)) got.push(id); };
    let trialBest = false, cupPts = 0, cupDone = false;
    if (mode === 'trial') {
      const tt = Math.round(time * 100) / 100;
      if (!this.save.trialBest[trackId] || tt < this.save.trialBest[trackId]) {
        this.save.trialBest[trackId] = tt; trialBest = true;
        if (this._ghostRec && this._ghostRec.length > 4) this.save.ghost[trackId] = this._ghostRec.slice(0, 6000);
      }
      give('first_trial');
    }
    if (mode === 'cup') {
      cupPts = CUP_POINTS[place - 1] ?? 0;
      if (this.cup) { this.cup.points += cupPts; this.cup.race += 1; cupDone = this.cup.race >= this.cup.tracks.length; }
      if (cupDone) this.save.cupBest.cup = Math.max(this.save.cupBest.cup || 0, this.cup ? this.cup.points : 0);
      give('first_cup');
    }
    if (mode === 'party') give('first_party');
    give('first_finish'); if (place <= 3) give('first_podium'); if (place === 1) give('first_win');
    const firstWin = got.includes('first_win'); // the very first time this child ever wins a race
    this._saveNow();
    const order = [...race.cars].sort((a, b) => a.place - b.place).slice(0, 3);
    // ROUND 6 item 3: rival win/lose reactions + a little celebration on the results podium (emoji only, no 3D faces)
    const rivalsRow = h('div', { class: 'cr-sub', style: 'margin:0;display:flex;gap:calc(var(--u)*1.4);justify-content:center;flex-wrap:wrap' },
      order.map((c, i) => h('span', {}, `${name(c.racer)} ${i === 0 ? '🥳' : '👏'}`)));
    this._endRace();
    this.mode = 'results';
    this.sound.engine(false);
    this.sound.setMode('menu');
    if (place === 1 || mode !== 'race') this.sound.play('win');
    this._voiceSay(place === 1 || mode !== 'race' ? 'win' : 'lose');
    // the podium with the top three
    this.turntable.visible = false;
    this.podium.visible = true;
    for (const old of this.podium.children.filter((o) => o.userData.isCar)) this.podium.remove(old);
    const { heights, xs } = this.podium.userData;
    order.forEach((c, i) => {
      const m = this._carModel(c.racer.id);
      m.userData.isCar = true;
      m.position.set(xs[i], heights[i], 0);
      m.rotation.y = -xs[i] * 0.08;
      this.podium.add(m);
    });
    this._clearLayer();
    this._confetti();
    if (firstWin) setTimeout(() => this._confetti(), 420); // a little extra sparkle for a first-ever win
    // title by mode
    let title;
    if (mode === 'trial') title = t('trial');
    else if (mode === 'cup') title = cupDone ? t('cupDone') : t('cup');
    else if (mode === 'party') title = t('partyWin');
    else if (mode === 'follow') title = t('followDone');
    else if (mode === 'mirror') title = t('mirrorDone');
    else if (mode === 'parade') title = t('paradeDone');
    else if (mode === 'two') title = t('followDone'); // friendly: nobody wins or loses
    else title = place <= 3 ? `${t('place')} ${ordinal(place)}!` : t('greatRace');
    const starRow = h('div', { class: 'cr-stars' }, [1, 2, 3].map((k) => h('span', { class: k <= starCount ? '' : 'off' }, '⭐')));
    const wonEl = h('span', {}, num(0));
    // one extra line of mode information under the stars
    let info = null;
    if (mode === 'trial') {
      info = h('div', { class: 'cr-sub', style: 'margin:0' },
        `⏱️ ${t('yourTime')}: ${num(Math.round(time * 10) / 10)} ${t('seconds')}${this.save.trialBest[trackId] ? ` · ${t('bestTime')}: ${num(this.save.trialBest[trackId])}` : ''}`,
        trialBest ? h('div', { style: 'color:#ffe066;font-weight:900' }, '🎉 ', t('newBest')) : null);
    } else if (mode === 'cup') {
      info = h('div', { class: 'cr-sub', style: 'margin:0' }, `🏆 ${t('cupPoints')}: ${num(cupPts)} → ${num(this.cup ? this.cup.points : cupPts)}`);
    } else if (mode === 'party') {
      info = h('div', { class: 'cr-sub', style: 'margin:0' }, `💥 ${t('partyBumps')}: ${num(this._bumpCount || 0)}`);
    } else if (unlockedNext) {
      info = h('div', { class: 'cr-sub', style: 'color:#ffe066;font-weight:900' }, '🎉 ', t('newTrack'));
    }
    // newly earned stickers (pictures, no reading needed)
    let stickerRow = null;
    if (got.length) {
      stickerRow = h('div', { style: 'display:flex;gap:calc(var(--u)*2);justify-content:center;flex-wrap:wrap;margin-top:calc(var(--u)*1)' },
        got.map((id) => { const s = STICKERS.find((x) => x.id === id); return s ? h('div', { style: 'display:flex;flex-direction:column;align-items:center;font-size:calc(var(--u)*3)' }, h('div', { style: 'font-size:calc(var(--u)*8)' }, s.emoji), h('div', { style: 'font-weight:900' }, name(s))) : null; }));
    }
    // action buttons by mode
    const hasNext = trackIndex + 1 < TRACKS.length && this.save.unlocked > trackIndex + 1;
    let btns;
    if (mode === 'cup' && !cupDone && this.cup) {
      btns = [h('button', { class: 'cr-btn gold', onclick: () => this.startRace(this.cup.tracks[this.cup.race], 'cup') }, '🏁 ', t('nextCup')),
        h('button', { class: 'cr-btn small blue', onclick: () => this.showMenu() }, t('menu'))];
    } else if (mode === 'cup') {
      btns = [h('button', { class: 'cr-btn gold', onclick: () => this.showMenu() }, t('menu')),
        h('button', { class: 'cr-btn small blue', onclick: () => this.startMode('cup') }, '↻ ', t('retry'))];
    } else if (mode === 'trial') {
      btns = [h('button', { class: 'cr-btn gold', onclick: () => this.startRace(trackIndex, 'trial') }, '↻ ', t('retry')),
        h('button', { class: 'cr-btn small blue', onclick: () => this.showMenu() }, t('menu'))];
    } else if (mode === 'party') {
      btns = [h('button', { class: 'cr-btn gold', onclick: () => this.startRace(trackIndex, 'party') }, '↻ ', t('retry')),
        h('button', { class: 'cr-btn small blue', onclick: () => this.showMenu() }, t('menu'))];
    } else if (mode === 'follow') {
      btns = [h('button', { class: 'cr-btn gold', onclick: () => this.startRace(trackIndex, 'follow') }, '↻ ', t('retry')),
        h('button', { class: 'cr-btn small blue', onclick: () => this.showMenu() }, t('menu'))];
    } else if (mode === 'two') {
      btns = [h('button', { class: 'cr-btn gold', onclick: () => this.startRace(trackIndex, 'two') }, '↻ ', t('retry')),
        h('button', { class: 'cr-btn small blue', onclick: () => this.showMenu() }, t('menu'))];
    } else {
      btns = [hasNext ? h('button', { class: 'cr-btn gold', onclick: () => this.startRace(trackIndex + 1) }, t('nextRace'), ' ▶') : null,
        h('button', { class: 'cr-btn blue', onclick: () => this.startRace(trackIndex) }, '↻ ', t('retry')),
        h('button', { class: 'cr-btn', onclick: () => this.showGarage() }, '🛠️ ', t('garage')),
        h('button', { class: 'cr-btn small blue', onclick: () => this.showMenu() }, t('menu'))].filter(Boolean);
    }
    const safe = h('div', { class: 'cr-safe' },
      h('div', { class: 'cr-top', style: 'justify-content:center' },
        h('div', { class: 'cr-col', style: 'gap:calc(var(--u)*1)' },
          firstWin ? h('div', { class: 'cr-title', style: 'font-size:calc(var(--u)*6.2);color:#ffe066;text-shadow:0 0 calc(var(--u)*3) #ff922b' }, t('firstWin')) : null,
          h('div', { class: 'cr-title' }, title),
          starRow, info, stickerRow, rivalsRow,
          h('div', { style: 'font-size:calc(var(--u)*7);letter-spacing:calc(var(--u)*2);margin-top:calc(var(--u)*1)' }, '🙌 ✋ 🎉'),
          h('div', { class: 'cr-sub', style: 'margin:0;color:#ffe066;font-weight:900' }, t('sillyCheer')))),
      h('div', { class: 'cr-bottom', style: 'justify-content:center' },
        h('div', { class: 'cr-col' },
          h('div', { class: 'cr-pill', style: 'font-size:calc(var(--u)*5.4)' }, h('span', { class: 'tk' }), '+', wonEl),
          h('div', { class: 'cr-row' }, btns))));
    this.layer.append(safe, this._toastEl());
    if (got.length) this.toast(`🎉 ${t('newSticker')}`, 1.6);
    // count the tickets up
    let shown = 0;
    const tick = () => {
      if (this.mode !== 'results') return;
      shown = Math.min(won, shown + Math.max(1, Math.round(won / 25)));
      wonEl.textContent = num(shown);
      if (shown < won) setTimeout(tick, 40);
    };
    setTimeout(tick, 300);
  }

  dispose() {
    clearInterval(this._pillTimer);
    this.sound.dispose();
    this.voice.dispose();
    document.removeEventListener('pointerdown', this._voiceArm, true);
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      this._endRace();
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
    api.last = g; // for checking speed from the browser console
    return { dispose: () => g.dispose(), pause: () => g.pause() };
  },
};
window.CarnivalRace = api;
export default api;
