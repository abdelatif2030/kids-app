// Real animated cartoon children for the top-down games: the KayKit figures (CC0) already bundled with Cloud Dash, shared so
// nothing is added to the app. Until the file arrives (or if it cannot be read) a figure made in code stands in its place.
import * as THREE from 'three';
import { GLTFLoader } from '../cloud_dash/node_modules/three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from '../cloud_dash/node_modules/three/examples/jsm/utils/SkeletonUtils.js';
import { person, walk as stepFigure } from './diorama.js';

const loaded = {};
const waiting = { boy: [], girl: [] };

function load(kind, base) {
  if (kind in loaded) return;
  loaded[kind] = null;
  new GLTFLoader().load(`${base}../cloud_dash/models/${kind}.glb`, (gltf) => {
    const size = new THREE.Box3().setFromObject(gltf.scene);
    loaded[kind] = { scene: gltf.scene, clips: gltf.animations, height: Math.max(0.5, size.max.y - size.min.y) };
    for (const f of waiting[kind].splice(0)) f();
  }, undefined, () => {});
}

/** A child in the world. `play(name)`: Idle, Running_A, Cheer, Jump_Idle, Hit_A. `tint` colours the clothes. */
export class Child {
  constructor(parent, { base = './', girl = false, tint = 0xffffff, height = 2.6, coat = 0xe9902a, skin = 0xf0c090, dress, figure } = {}) {
    this.g = new THREE.Group();
    if (parent) parent.add(this.g);
    this.body = new THREE.Group();
    this.g.add(this.body);
    this.stand = person(this.body, { robe: coat, girl, skin, hat: girl ? 'scarf' : 'cap', hatColor: 0x2a9a8a });
    this.head = this.stand.userData.head;
    this.name = 'Idle';
    this.opts = { tint, height, dress };
    const kind = figure || (girl ? 'girl' : 'boy'); // figure: borrow the other body
    load(kind, base);
    if (loaded[kind]) this._dress(loaded[kind]); else waiting[kind].push(() => this._dress(loaded[kind]));
  }

  _dress(src) {
    const { tint, height, dress } = this.opts;
    const model = cloneSkinned(src.scene);
    model.scale.setScalar(height / src.height);
    const own = new Map();
    let head = null;
    model.traverse((o) => {
      if (o.isBone && !head && /^head$/i.test(o.name)) head = o;
      if (!o.isMesh) return;
      if (/_Hat$|Cape/.test(o.name)) { o.visible = false; return; } // the wizard's hat hides the face from above
      o.frustumCulled = false; // a moving skeleton leaves its first bounds
      o.castShadow = true;
      let m = own.get(o.material);
      if (!m) { m = o.material.clone(); m.color.set(tint); if (m.map) { m.emissive = new THREE.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = 0.12; } own.set(o.material, m); }
      o.material = m;
    });
    this.body.remove(this.stand);
    this.body.add(model);
    this.stand = null;
    this.mixer = new THREE.AnimationMixer(model);
    this.actions = {};
    for (const c of src.clips) this.actions[c.name] = this.mixer.clipAction(c);
    this.head = head || model;
    if (dress) dress(this, head ? height / src.height : 1);
    const want = this.name; this.name = null; this.play(want);
    this.mixer.update(Math.random());
  }

  play(name) {
    if (this.name === name) return;
    if (!this.actions) { this.name = name; return; }
    const next = this.actions[name];
    if (!next) return;
    next.reset().fadeIn(0.18).play();
    if (this.name && this.actions[this.name]) this.actions[this.name].fadeOut(0.18);
    this.name = name;
  }

  update(dt, t) {
    if (this.mixer) this.mixer.update(dt);
    else if (this.stand) stepFigure(this.stand, t, this.name === 'Running_A');
  }
}
