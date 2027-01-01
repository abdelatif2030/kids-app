// Builds the 3D world of one leg: the course itself (water, sky slide or coral sea), its banks and scenery, and every
// obstacle and treasure on it. Everything static is folded into a few instanced meshes so phones keep up.
import * as THREE from 'three';
import { skyMaterial, envFromSky, makeSun } from '../../cozy_kit/cine.js';
import { HALF, TROUGH, FLOOR } from './sim.js';
import * as M from './models.js';
import { THEMES } from './themes.js';
import { makeWater, makeCeiling, causticMaterial, waveY } from './water.js';

export const RIDE_R = 4.8; // radius of the slide's half pipe
const BEND = { swim: [3.2, 1.2], rapids: [7, 2.4], slide: [17, 5], dive: [4, 1.5] };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

const VMAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0, side: THREE.DoubleSide });
const GMAT = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
VMAT.userData.shared = GMAT.userData.shared = true;

/** Folds a model's still parts into at most two vertex-coloured geometries (lit, and glowing). */
function fold(group) {
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const parts = { lit: [], glow: [] };
  const drop = [];
  const dyn = (o) => { for (let p = o; p && p !== group; p = p.parent) if (p.userData.dynamic) return true; return false; };
  group.traverse((o) => {
    if (!o.isMesh || o.userData.keepMesh || dyn(o) || o.material.transparent || o.material.map) return;
    const m = o.material;
    const isGlow = m.emissive && m.emissiveIntensity >= 0.8 && m.emissive.getHex() !== 0;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    if (m.flatShading) g.computeVertexNormals();
    const col = m.color.clone();
    if (isGlow) col.multiplyScalar(1.5);
    else if (m.emissive && m.emissive.getHex()) col.add(m.emissive.clone().multiplyScalar(m.emissiveIntensity * 0.5));
    parts[isGlow ? 'glow' : 'lit'].push({ g, col, flip: o.matrixWorld.determinant() < 0 });
    drop.push(o);
  });
  const merge = (list) => {
    if (!list.length) return null;
    const n = list.reduce((a, p) => a + p.g.attributes.position.count, 0);
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
    let at = 0;
    for (const p of list) {
      pos.set(p.g.attributes.position.array, at * 3);
      nor.set(p.g.attributes.normal.array, at * 3);
      for (let i = 0; i < p.g.attributes.position.count; i++) { col[(at + i) * 3] = p.col.r; col[(at + i) * 3 + 1] = p.col.g; col[(at + i) * 3 + 2] = p.col.b; }
      at += p.g.attributes.position.count;
      p.g.dispose();
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    out.setAttribute('color', new THREE.BufferAttribute(col, 3));
    out.computeBoundingSphere();
    return out;
  };
  for (const o of drop) o.parent.remove(o);
  return { lit: merge(parts.lit), glow: merge(parts.glow) };
}

/** A model as one or two meshes (its moving parts, marked dynamic, stay as they are and are folded on their own). */
function solid(group, shadows = true) {
  const movers = [];
  group.traverse((o) => { if (o !== group && o.userData.dynamic) movers.push(o); });
  for (const mv of movers) {
    const f = fold(mv);
    if (f.lit) { const m = new THREE.Mesh(f.lit, VMAT); m.castShadow = shadows; mv.add(m); }
    if (f.glow) mv.add(new THREE.Mesh(f.glow, GMAT));
  }
  const f = fold(group);
  if (f.lit) { const m = new THREE.Mesh(f.lit, VMAT); m.castShadow = shadows; group.add(m); }
  if (f.glow) group.add(new THREE.Mesh(f.glow, GMAT));
  return group;
}

function noise(x) { return Math.sin(x * 1.7) * 0.5 + Math.sin(x * 0.63 + 2) * 0.35 + Math.sin(x * 3.1 + 5) * 0.15; }

export class World {
  constructor(race, { lite = false, renderer } = {}) {
    this.race = race;
    this.lite = lite;
    this.kind = race.kind;
    this.len = race.len;
    this.theme = THEMES[race.li] ?? THEMES[0];
    [this.bendA, this.bendB] = BEND[this.kind];
    let seed = race.li * 131 + race.legIndex * 17 + 7;
    this.rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    this.scene = new THREE.Scene();
    this.timeU = { value: 0 };
    this.inst = new Map(); // key -> { geo, mat, list: [matrix], shadow }
    this.templates = new Map();
    this.spins = [];
    this.anim = [];
    const s = this.scene;
    const th = this.theme;
    if (this.kind === 'dive') this._buildSea();
    else {
      const look = th.sky;
      s.fog = new THREE.Fog(th.fog, th.fogNear, this.kind === 'slide' ? th.fogFar * 1.7 : th.fogFar);
      s.background = new THREE.Color(th.fog);
      this.sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 18), skyMaterial(look));
      this.sky.renderOrder = -20;
      this.sky.frustumCulled = false;
      s.add(this.sky);
      if (renderer) { this.env = envFromSky(renderer, look); s.environment = this.env.texture; s.environmentIntensity = 0.35; }
      s.add(new THREE.HemisphereLight(th.hemi[0], th.hemi[1], th.hemi[2]));
      this.sun = makeSun(s, { sun: look.sun, sunDir: look.sunDir, lightDir: [look.sunDir[0], Math.max(0.65, look.sunDir[1]), 0.35], sunPower: th.sunPower }, { lite, span: 26 });
      if (this.kind === 'slide') this._buildSlide();
      else this._buildRiver();
    }
    this._buildItems();
    this._flush();
    this.sunDir = this.kind === 'dive' ? null : new THREE.Vector3(...th.sky.sunDir).normalize();
  }

  // ---- the path ------------------------------------------------------------------------------------------------------

  cx(s) { return this.bendA * Math.sin(s / 70) + this.bendB * Math.sin(s / 29); }

  /** The height of the course itself (the slide comes down from the sky to the pool). */
  cy(s) {
    if (this.kind !== 'slide') return 0;
    const L = this.len;
    let y = Math.max(0, L - 6 - s) * 0.17 + 0.25 + Math.sin(s / 38) * 2.2 * clamp((L - s - 20) / 80, 0, 1) * clamp(s / 40, 0, 1);
    for (const j of this.race.course.jumps) if (s > j.s - 8 && s <= j.s + 0.6) y += ((s - j.s + 8) / 8.6) ** 2 * 1.3;
    return y;
  }

  /** Where a point of the course is in the world. x = across, y = above the course. */
  pos(s, x, y = 0, out = new THREE.Vector3()) {
    if (this.kind === 'slide') {
      const th = Math.asin(clamp(x / RIDE_R, -0.99, 0.99));
      return out.set(this.cx(s) + x, this.cy(s) + RIDE_R * (1 - Math.cos(th)) + y, -s);
    }
    return out.set(this.cx(s) + x, this.cy(s) + y, -s);
  }

  bob(x, z, t) { return this.kind === 'swim' || this.kind === 'rapids' ? waveY(x, z, t, this.water?.uniforms.amp.value ?? 0) : 0; }

  // ---- instancing ----------------------------------------------------------------------------------------------------

  _template(name, args) {
    const key = `${name}|${args.join(',')}`;
    let t = this.templates.get(key);
    if (!t) {
      const g = M.makeProp(name, ...args);
      let spin = null;
      if (g.userData.spin) { solid(g); spin = g; t = { key, spin }; } else t = { key, ...fold(g) };
      this.templates.set(key, t);
    }
    return t;
  }

  _put(name, args, x, y, z, { turn = 0, size = 1, shadow = false } = {}) {
    const t = this._template(name, args);
    if (t.spin) {
      const g = t.spin.clone();
      g.position.set(x, y, z); g.rotation.y = turn; g.scale.setScalar(size);
      this.scene.add(g);
      const w = g.children.find((o) => o.userData.dynamic);
      if (w) this.spins.push(w);
      return;
    }
    const mx = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), turn), new THREE.Vector3(size, size, size));
    const chunk = Math.floor(-z / 130);
    for (const [part, mat] of [['lit', VMAT], ['glow', GMAT]]) {
      if (!t[part]) continue;
      const k = `${t.key}|${part}|${chunk}|${shadow ? 1 : 0}`;
      let e = this.inst.get(k);
      if (!e) this.inst.set(k, (e = { geo: t[part], mat, list: [], shadow }));
      e.list.push(mx);
    }
  }

  _flush() {
    for (const e of this.inst.values()) {
      const m = new THREE.InstancedMesh(e.geo, e.mat, e.list.length);
      e.list.forEach((mx, i) => m.setMatrixAt(i, mx));
      m.castShadow = e.shadow && !this.lite;
      m.computeBoundingSphere();
      this.scene.add(m);
    }
    this.inst.clear();
  }

  /** A ribbon along the course: offsets/heights across, coloured per column. */
  _ribbon(cols, s0, s1, ds, mat, bumpy = 0) {
    const nz = Math.ceil((s1 - s0) / ds) + 1;
    const nx = cols.length;
    const pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), idx = [];
    const c = new THREE.Color();
    for (let j = 0; j < nz; j++) {
      const s = s0 + j * ds;
      cols.forEach((k, i) => {
        const p = j * nx + i;
        const n = noise(s * 0.11 + i * 2.3);
        pos[p * 3] = this.cx(s) + k.x;
        pos[p * 3 + 1] = k.y + (k.n ?? 0) * n;
        pos[p * 3 + 2] = -s;
        c.set(k.c).offsetHSL(0, 0, noise(s * 0.23 + i * 5) * bumpy);
        col[p * 3] = c.r; col[p * 3 + 1] = c.g; col[p * 3 + 2] = c.b;
      });
    }
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1;
      idx.push(a, b, d, b, e, d);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    this.scene.add(m);
    return m;
  }

  // ---- swimming and rapids -------------------------------------------------------------------------------------------

  _buildRiver() {
    const s = this.scene;
    const th = this.theme;
    const L = this.len;
    const rapids = this.kind === 'rapids';
    this.water = makeWater({ ...th, fogNear: th.fogNear, fogFar: th.fogFar, flow: rapids ? 4.5 : 0, amp: th.amp * (rapids ? 1.35 : 1) }, { bendA: this.bendA, bendB: this.bendB, half: HALF, lite: this.lite, banks: true });
    s.add(this.water);
    if (th.land) {
      const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide });
      const l = th.land;
      for (const k of [-1, 1]) {
        const cols = [
          { x: k * (HALF + 1.1), y: -0.9, c: l.sand }, { x: k * (HALF + 1.9), y: 0.42, c: l.sand, n: 0.1 }, { x: k * (HALF + 4.2), y: 0.72, c: l.grass, n: 0.18 },
          { x: k * (HALF + 12), y: 0.85, c: l.grass, n: 0.6 }, { x: k * (HALF + 26), y: rapids ? 7 : 2.4, c: l.high, n: 1.8 }, { x: k * (HALF + 70), y: 1, c: l.high, n: 3 },
        ];
        this._ribbon(k < 0 ? cols.reverse() : cols, -40, L + 90, 3.5, mat, 0.05);
      }
    } else {
      // open sea: sandy islets with their own little garden
      for (let z = 20, i = 0; z < L + 60; z += 34, i++) {
        const k = i % 2 ? 1 : -1;
        const x = this.cx(z) + k * (HALF + 13 + this.rnd() * 14);
        this._put('rocks', [th.night ? 0x4a4a80 : 0xf0d8a0], x, -1.1, -z, { size: 2.4, turn: this.rnd() * 6 });
        this._put(th.night ? 'palms' : 'palm', [], x, 0.6, -z, { size: 1.1, turn: this.rnd() * 6 });
      }
    }
    const land = !!th.land;
    // near the water
    for (let z = -6, i = 0; z < L + 50; z += land ? 7 : 19, i++) {
      for (const k of [-1, 1]) {
        const [name, ...args] = th.near[(i * 2 + (k > 0 ? 1 : 0) + ((i / 3) | 0)) % th.near.length];
        const off = HALF + (land ? 3 : 3.4) + this.rnd() * (land ? 3.2 : 2);
        const y = land ? 0.5 : name === 'pylon' || name === 'lantern' ? -0.4 : -0.7;
        this._put(name, args, this.cx(z) + k * off, y, -z - this.rnd() * 4, { size: 0.75 + this.rnd() * 0.35, turn: this.rnd() * 6, shadow: off < HALF + 5 });
      }
    }
    for (let z = 4, i = 0; z < L + 60; z += 21, i++) {
      for (const k of [-1, 1]) {
        const [name, ...args] = th.mid[(i + (k > 0 ? 2 : 0)) % th.mid.length];
        const off = HALF + 12 + this.rnd() * 8;
        const face = ['house', 'temple', 'statue', 'citadel', 'wheel'].includes(name) ? -k * 1.25 : this.rnd() * 6;
        this._put(name, args, this.cx(z + k * 6) + k * off, land ? 0.6 : -0.5, -z - k * 6, { size: name === 'temple' ? 0.8 : 1, turn: face });
      }
    }
    for (let z = 60, i = 0; z < L + 240; z += 62, i++) {
      const k = i % 2 ? 1 : -1;
      const [name, ...args] = th.far[i % th.far.length];
      const size = (name === 'rocks' || name === 'granite' ? th.farScale ?? 4 : name === 'pyramid' ? 2 : 1.2);
      this._put(name, args, this.cx(z) + k * (HALF + 34 + this.rnd() * 14), land ? 0 : -0.6, -z, { size, turn: name === 'rocks' ? this.rnd() * 6 : -k * 0.5 });
    }
    // lane ropes: strings of floats down both sides
    const float = new THREE.SphereGeometry(0.24, 10, 8);
    const n = Math.ceil((L + 40) / 0.75) * 2;
    const ropes = new THREE.InstancedMesh(float, new THREE.MeshStandardMaterial({ roughness: 0.3 }), n);
    const cols = [0xe8342a, 0xffffff, 0xffd23a, 0xffffff];
    const mx = new THREE.Matrix4();
    const col = new THREE.Color();
    let at = 0;
    for (const k of [-1, 1]) for (let z = -10; z < L + 30 && at < n; z += 0.75) {
      mx.makeScale(1, 0.8, 1.35).setPosition(this.cx(z) + k * (HALF + 0.35), 0.1, -z);
      ropes.setMatrixAt(at, mx);
      col.set(cols[Math.floor(z / 4.5 + 40) % cols.length]);
      if (th.night) col.multiplyScalar(1.6);
      ropes.setColorAt(at++, col);
    }
    ropes.count = at;
    ropes.frustumCulled = false;
    s.add(ropes);
    // start blocks and gates
    const start = solid(M.makeGate(HALF * 2 + 1, false, 0x2a8ae8), false);
    start.position.set(this.cx(-1), 0, -1);
    s.add(start);
    this._finishGate(0);
    // bunting across the water now and then
    const flag = new THREE.ConeGeometry(0.32, 0.6, 3);
    const flags = [];
    for (let z = 55; z < L - 30; z += 85) flags.push(z);
    const bunting = new THREE.InstancedMesh(flag, new THREE.MeshBasicMaterial(), flags.length * 22 || 1);
    at = 0;
    for (const z of flags) {
      for (let i = 0; i < 22; i++) {
        const f = i / 21;
        mx.makeRotationX(Math.PI).setPosition(this.cx(z) - HALF - 1.5 + f * (HALF * 2 + 3), 6.4 - Math.sin(f * Math.PI) * 1.1, -z);
        bunting.setMatrixAt(at, mx);
        bunting.setColorAt(at++, col.set([0xff4a6a, 0xffd23a, 0x2ab8e8, 0x8ad83a][i % 4]));
      }
      for (const k of [-1, 1]) this._put('pylon', [], this.cx(z) + k * (HALF + 2.1), 0.2, -z, { size: 1.5 });
    }
    bunting.count = at;
    bunting.frustumCulled = false;
    s.add(bunting);
  }

  _finishGate(y) {
    const L = this.len;
    const gate = solid(M.makeGate(HALF * 2 + 2, true), false);
    gate.position.set(this.cx(L), y, -L);
    this.scene.add(gate);
  }

  // ---- the sky slide -------------------------------------------------------------------------------------------------

  _buildSlide() {
    const th = this.theme;
    const L = this.len;
    const s = this.scene;
    const c = this.race.course;
    const cols = th.slide.map((v) => new THREE.Color(v));
    const white = new THREE.Color(0xffffff);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.05, side: THREE.DoubleSide, emissive: 0x000000 });
    const inGap = (v) => c.jumps.some((j) => v > j.s + 0.5 && v < j.s + j.gap - 0.5);
    const NA = 16, TH = 1.42, ds = 1.5;
    const end = L - 2;
    const build = (s0, s1) => {
      const pos = [], col = [], idx = [];
      let base = 0;
      for (let a = s0; a < s1 - 0.01; a += ds) {
        const b = Math.min(s1, a + ds);
        if (inGap((a + b) / 2)) continue;
        const band = Math.floor(a / 9);
        for (let i = 0; i < NA; i++) {
          const t0 = -TH + (i / NA) * TH * 2, t1 = -TH + ((i + 1) / NA) * TH * 2;
          const mid = Math.abs((t0 + t1) / 2);
          let clr = cols[band % 2 ? 1 : 0];
          if (mid > 1.05) clr = cols[2];
          else if (mid > 0.5 && mid < 0.68) clr = white;
          const lips = c.jumps.some((j) => a >= j.s - 4.5 && a <= j.s + 0.5);
          if (lips) clr = (i + Math.floor(a / 1.5)) % 2 ? white : cols[1];
          for (const [sv, tv] of [[a, t0], [a, t1], [b, t0], [b, t1]]) {
            pos.push(this.cx(sv) + Math.sin(tv) * (RIDE_R + 0.05), this.cy(sv) + (1 - Math.cos(tv)) * RIDE_R - 0.06 - (RIDE_R + 0.05 - RIDE_R) * 0, -sv);
            col.push(clr.r, clr.g, clr.b);
          }
          idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
          base += 4;
        }
      }
      if (!pos.length) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat);
      m.receiveShadow = true;
      s.add(m);
    };
    for (let a = -12; a < end; a += 72) build(a, Math.min(end, a + 72));
    // the round rims, in pieces between the gaps
    const rim = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });
    const pieces = [];
    let from = -12;
    for (const j of c.jumps) { pieces.push([from, j.s + 0.5]); from = j.s + j.gap - 0.5; }
    pieces.push([from, end]);
    for (const [a, b] of pieces) {
      for (let p = a; p < b - 1; p += 90) {
        const q = Math.min(b, p + 90);
        for (const k of [-1, 1]) {
          const pts = [];
          for (let v = p; v < q; v += 3) pts.push(new THREE.Vector3(this.cx(v) + k * Math.sin(TH) * RIDE_R, this.cy(v) + (1 - Math.cos(TH)) * RIDE_R, -v));
          pts.push(new THREE.Vector3(this.cx(q) + k * Math.sin(TH) * RIDE_R, this.cy(q) + (1 - Math.cos(TH)) * RIDE_R, -q));
          if (pts.length > 1) s.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.38, 8), rim));
        }
      }
    }
    // a rushing film of water down the middle
    this.film = new THREE.ShaderMaterial({
      uniforms: { time: this.timeU }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: `uniform float time; varying vec2 vU;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        void main(){ float a = n(vec2(vU.x*14.0, vU.y*0.35 - time*7.0)); float b = n(vec2(vU.x*31.0+4.0, vU.y*0.8 - time*11.0));
          float f = smoothstep(0.55, 0.9, a)*0.6 + smoothstep(0.68, 0.95, b)*0.6; float edge = smoothstep(0.0, 0.35, vU.x)*smoothstep(1.0, 0.65, vU.x);
          gl_FragColor = vec4(mix(vec3(0.35,0.85,1.0), vec3(1.0), f), (0.28 + f*0.55)*edge);
          #include <colorspace_fragment>
        }`,
    });
    for (let a = -12; a < end; a += 60) {
      const pos = [], uv = [], idx = [];
      let base = 0;
      for (let p = a; p < Math.min(end, a + 60) - 0.01; p += 2) {
        const q = p + 2;
        if (inGap(p + 1)) continue;
        for (let i = 0; i < 5; i++) {
          const t0 = -0.55 + i * 0.22, t1 = t0 + 0.22;
          for (const [sv, tv] of [[p, t0], [p, t1], [q, t0], [q, t1]]) {
            pos.push(this.cx(sv) + Math.sin(tv) * RIDE_R, this.cy(sv) + (1 - Math.cos(tv)) * RIDE_R + 0.02, -sv);
            uv.push((tv + 0.55) / 1.1, sv);
          }
          idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
          base += 4;
        }
      }
      if (!pos.length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      s.add(new THREE.Mesh(g, this.film));
    }
    // pillars down to the ground, rainbow hoops over the slide
    const pillar = new THREE.CylinderGeometry(0.7, 1.1, 1, 10);
    const pm = new THREE.MeshStandardMaterial({ color: 0xf4f0ea, roughness: 0.6 });
    for (let p = 20; p < L - 30; p += 44) {
      if (inGap(p)) continue;
      const h = this.cy(p) + 2;
      const m = new THREE.Mesh(pillar, pm);
      m.scale.y = h;
      m.position.set(this.cx(p), h / 2 - 2.2, -p);
      s.add(m);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.3, 8, 18), new THREE.MeshStandardMaterial({ color: th.slide[2], roughness: 0.3 }));
      collar.rotation.x = Math.PI / 2;
      collar.position.set(this.cx(p), this.cy(p) - 0.8, -p);
      s.add(collar);
    }
    const bow = [0xff4a5a, 0xffa020, 0xffd23a, 0x5ad86a, 0x2ab8e8, 0x8a5aff];
    for (let p = 70; p < L - 50; p += 115) {
      if (inGap(p)) continue;
      bow.forEach((cc, i) => {
        const m = new THREE.Mesh(new THREE.TorusGeometry(8.4 - i * 0.38, 0.19, 8, 48, Math.PI), new THREE.MeshBasicMaterial({ color: cc }));
        m.position.set(this.cx(p), this.cy(p) + 0.2, -p);
        s.add(m);
      });
    }
    // the sky around: clouds, balloons and towers; far below, the pool and its islands
    const clouds = [];
    for (let i = 0; i < 6; i++) clouds.push(solid(M.makeCloud(th.night ? 0x4a5090 : i % 2 ? th.sky.horizon : 0xffffff), false));
    for (let p = 10, i = 0; p < L + 60; p += 17, i++) {
      const k = i % 2 ? 1 : -1;
      const g = clouds[i % clouds.length].clone();
      g.position.set(this.cx(p) + k * (26 + this.rnd() * 45), this.cy(p) - 22 + this.rnd() * 32, -p - this.rnd() * 10);
      if (g.position.y < 4) g.position.y = 10 + this.rnd() * 8;
      g.scale.setScalar(0.7 + this.rnd());
      s.add(g);
    }
    for (let p = 45, i = 0; p < L; p += 78, i++) {
      const k = i % 2 ? -1 : 1;
      this._put('balloon', [[0xe8483a, 0x2a8ae8, 0x8a4aff, 0xffa020][i % 4]], this.cx(p) + k * (16 + this.rnd() * 10), this.cy(p) - 12, -p, { size: 0.95 });
    }
    this.water = makeWater({ ...th, fogNear: 90, fogFar: th.fogFar * 1.7 }, { bendA: this.bendA, bendB: this.bendB, half: HALF, lite: true, banks: false });
    s.add(this.water);
    this.water.userData.low = -1.4;
    for (let p = 0, i = 0; p < L + 120; p += 26, i++) {
      const k = i % 2 ? 1 : -1;
      const x = this.cx(p) + k * (12 + this.rnd() * 38);
      this._put('rocks', [th.night ? 0x3a3a70 : 0xf4dca0], x, -2, -p, { size: 4 + this.rnd() * 2, turn: this.rnd() * 6 });
      const [name, ...args] = th.mid[i % th.mid.length];
      this._put(name, args, x, 1.2, -p, { size: 1.5, turn: -k * 0.8 });
    }
    for (let p = 90, i = 0; p < L + 200; p += 95, i++) {
      const [name, ...args] = th.far[i % th.far.length];
      this._put(name, args, this.cx(p) + (i % 2 ? 1 : -1) * (60 + this.rnd() * 20), -1, -p, { size: name === 'rocks' ? 9 : 2.6 });
    }
    // the splash pool at the bottom, with the gate
    for (let i = 0; i < 24; i++) {
      const k = i % 2 ? 1 : -1;
      const p = L - 14 + Math.floor(i / 2) * 5;
      this._put(i % 5 === 0 ? 'umbrella' : i % 3 ? 'palm' : 'bush', i % 5 === 0 ? [0xff4a5a] : [], this.cx(p) + k * 11, -0.2, -p, { turn: i });
    }
    this._finishGate(0);
    const top = solid(M.makeGate(RIDE_R * 2 + 0.6, false, th.slide[1]), false);
    top.position.set(this.cx(-1), this.cy(-1), -1);
    s.add(top);
  }

  // ---- under the water -------------------------------------------------------------------------------------------------

  _buildSea() {
    const s = this.scene;
    const th = this.theme;
    const u = th.under;
    const L = this.len;
    const bg = new THREE.Color(u.bg);
    s.background = bg;
    s.fog = new THREE.Fog(bg, 12, this.lite ? 60 : 72);
    s.add(new THREE.HemisphereLight(u.light, u.bg, u.night ? 2 : 1.9));
    const sun = new THREE.DirectionalLight(u.night ? 0x90b8ff : 0xfff4d8, u.night ? 1.2 : 1.8);
    sun.position.set(-8, 20, 6);
    s.add(sun);
    this.ceiling = makeCeiling(u.bg, u.light);
    this.ceiling.position.y = 0.5;
    s.add(this.ceiling);
    const floorMat = causticMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }, this.timeU, u.night ? 0.35 : 0.65);
    const fc = u.floor;
    this._ribbon([
      { x: -46, y: 1, c: fc, n: 2.4 }, { x: -18, y: FLOOR - 0.2, c: fc, n: 1.6 }, { x: -HALF - 1.5, y: FLOOR - 0.6, c: fc, n: 0.5 }, { x: -3, y: FLOOR - 0.75, c: fc, n: 0.25 },
      { x: 3, y: FLOOR - 0.75, c: fc, n: 0.25 }, { x: HALF + 1.5, y: FLOOR - 0.6, c: fc, n: 0.5 }, { x: 18, y: FLOOR - 0.2, c: fc, n: 1.6 }, { x: 46, y: 1, c: fc, n: 2.4 },
    ], -30, L + 70, 3, floorMat, 0.08);
    // reef walls on both sides
    for (let z = -6, i = 0; z < L + 40; z += 5.5, i++) {
      for (const k of [-1, 1]) {
        let name = u.deco[(i + (k > 0 ? 1 : 0) + ((i / 4) | 0)) % u.deco.length];
        const off = HALF + 2 + this.rnd() * 3.5;
        const big = name === 'column' || name === 'statue' || name === 'mangrove';
        this._put(name, name === 'coral' ? [(i + k + 7) % 6] : name === 'rocks' ? [u.night ? 0x4a4a90 : 0x8aa890] : [], this.cx(z) + k * (big ? off + 3 : off), FLOOR - 0.5, -z - this.rnd() * 3, { size: 0.7 + this.rnd() * 0.65, turn: this.rnd() * 6 });
        if (i % 2 === 0) this._put('searock', [], this.cx(z) + k * (HALF + 8 + this.rnd() * 6), FLOOR - 1, -z, { size: 1.2 + this.rnd() * 1.6, turn: this.rnd() * 6 });
      }
      if (i % 3 === 0) this._put('coral', [i % 6], this.cx(z) + (this.rnd() * 2 - 1) * HALF * 0.8, FLOOR - 0.75, -z, { size: 0.4 + this.rnd() * 0.25, turn: this.rnd() * 6 });
    }
    // swaying sea grass
    const blade = new THREE.PlaneGeometry(0.32, 1, 1, 8);
    blade.translate(0, 0.5, 0);
    const gm = new THREE.MeshStandardMaterial({ color: u.night ? 0x2a8a90 : 0x3aa85a, side: THREE.DoubleSide, roughness: 0.8 });
    gm.onBeforeCompile = (sh) => {
      sh.uniforms.cTime = this.timeU;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float cTime;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph = instanceMatrix[3].x*2.0 + instanceMatrix[3].z;\ntransformed.x += sin(cTime*1.6 + ph + position.y*2.2)*position.y*position.y*0.7;\ntransformed.x *= 1.0 - position.y*position.y*0.15;');
    };
    const blades = new THREE.InstancedMesh(blade, gm, Math.ceil((L + 40) / 2) * 3);
    const mx = new THREE.Matrix4();
    let at = 0;
    for (let z = -10; z < L + 30 && at < blades.count - 3; z += 2) {
      for (let j = 0; j < 3; j++) {
        const k = j === 2 ? (this.rnd() * 2 - 1) * 0.6 : j ? 1 : -1;
        const h = j === 2 ? 0.5 + this.rnd() : 1.6 + this.rnd() * 3.4;
        mx.makeRotationY(this.rnd() * 3).scale(new THREE.Vector3(1, h, 1)).setPosition(this.cx(z) + (j === 2 ? k * HALF : k * (HALF + 0.8 + this.rnd() * 2)), FLOOR - 0.7, -z - this.rnd() * 2);
        blades.setMatrixAt(at++, mx);
      }
    }
    blades.count = at;
    blades.frustumCulled = false;
    s.add(blades);
    // sun rays falling through
    const ray = new THREE.PlaneGeometry(1, 16);
    const rm = new THREE.ShaderMaterial({
      uniforms: { time: this.timeU, color: { value: new THREE.Color(u.light) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vU; varying float vP; void main(){ vU = uv; vP = modelMatrix[3].x; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'uniform float time; uniform vec3 color; varying vec2 vU; varying float vP; void main(){ float e = sin(vU.x*3.14159); float a = e*e*vU.y*vU.y*(0.11 + 0.07*sin(time*0.9 + vP*1.3)); gl_FragColor = vec4(color*a, a);\n#include <colorspace_fragment>\n}',
    });
    this.rays = [];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(ray, rm);
      m.scale.x = 1 + this.rnd() * 2.4;
      m.userData.at = [(this.rnd() * 2 - 1) * 13, i * 6 + 4];
      m.rotation.z = -0.28;
      m.frustumCulled = false;
      s.add(m);
      this.rays.push(m);
    }
    // schools of little fish
    const fish = fold((() => {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), M.mat(0xffffff));
      body.scale.set(0.1, 0.18, 0.34);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.24, 4), M.mat(0xffffff));
      tail.rotation.x = Math.PI / 2;
      tail.position.z = 0.4;
      tail.scale.x = 0.25;
      g.add(body, tail);
      return g;
    })()).lit;
    const colors = [0xffd23a, 0xff7a3a, 0x8ae8ff, 0xff6ab0, 0xc8ff6a];
    const fm = new THREE.MeshStandardMaterial({ roughness: 0.35, emissive: u.night ? 0x2a5a6a : 0x202020 });
    this.fish = new THREE.InstancedMesh(fish, fm, 90);
    this.schools = [];
    const col = new THREE.Color();
    for (let i = 0; i < 90; i++) this.fish.setColorAt(i, col.set(colors[Math.floor(i / 15) % colors.length]));
    for (let i = 0; i < 6; i++) this.schools.push({ s: 20 + i * (L / 6), x: (i % 2 ? 1 : -1) * (4 + this.rnd() * 6), y: -1.8 - this.rnd() * 4, v: (i % 3 === 0 ? -1.5 : 2 + this.rnd() * 2), ph: this.rnd() * 6 });
    this.fish.frustumCulled = false;
    s.add(this.fish);
    // plankton
    const pts = new Float32Array(400 * 3);
    for (let i = 0; i < 400; i++) pts.set([(this.rnd() - 0.5) * 30, FLOOR + this.rnd() * 8.4, -this.rnd() * 60], i * 3);
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    this.plankton = new THREE.Points(pg, new THREE.PointsMaterial({ color: u.light, size: u.night ? 0.16 : 0.09, transparent: true, opacity: 0.75, depthWrite: false }));
    this.plankton.frustumCulled = false;
    s.add(this.plankton);
    for (const z of [-1, L]) {
      const gate = solid(M.makeGate(HALF * 2 - 1, z === L, 0xffa020), false);
      gate.position.set(this.cx(z), FLOOR - 0.6, -z);
      gate.scale.y = 1.15;
      s.add(gate);
    }
    // a big gentle whale shark passing by in the deep
    const whale = new THREE.Group();
    const wb = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), M.mat(0x3a6a90));
    wb.scale.set(2.4, 1.9, 7);
    const belly = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), M.mat(0xd8e8f0));
    belly.scale.set(2.2, 1.4, 6.4);
    belly.position.y = -0.7;
    whale.add(wb, belly);
    for (const k of [-1, 1]) {
      const fin = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), M.mat(0x3a6a90));
      fin.scale.set(2.4, 0.15, 0.9);
      fin.position.set(k * 3.2, -0.5, -1);
      fin.rotation.z = -k * 0.35;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), M.mat(0x0a0a14));
      eye.position.set(k * 1.75, 0.2, -5);
      whale.add(fin, eye);
    }
    const tail = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), M.mat(0x3a6a90));
    tail.scale.set(0.2, 2.4, 1.1);
    tail.position.set(0, 0.4, 7.4);
    whale.add(tail);
    for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 5), M.mat(0xe8f4ff)); const a = this.rnd() * 2.4 - 1.2, z = this.rnd() * 9 - 4.5; const r = Math.sqrt(Math.max(0, 1 - (z / 7) ** 2)); d.position.set(Math.sin(a) * 2.4 * r, Math.cos(a) * 1.9 * r, z); whale.add(d); }
    this.whale = solid(whale, false);
    s.add(this.whale);
  }

  // ---- things on the course --------------------------------------------------------------------------------------------

  _at(obj, s, x, y = 0) { this.pos(s, x, y, obj.position); this.scene.add(obj); return obj; }

  _buildItems() {
    const c = this.race.course;
    const th = this.theme;
    const dive = this.kind === 'dive';
    const slide = this.kind === 'slide';
    const yOn = slide ? 0 : -0.15;
    const cache = new Map();
    const model = (key, make) => { let g = cache.get(key); if (!g) cache.set(key, (g = solid(make()))); return g.clone(); };
    const cols = [0xff5a2a, 0x2ab8c8, 0x8a4ae8, 0xe8342a];
    c.buoys.forEach((b, i) => this._at(model(`b${b.salt ? 's' : i % 4}`, () => M.makeBuoy(cols[i % 4], b.salt)), b.s, b.x, yOn));
    c.rocks.forEach((b, i) => { const m = this._at(model(`r${i % 3}`, () => M.makeRock(th.land ? 0x8a7a70 : 0x5a6a80, i % 3)), b.s, b.x, -0.1); m.scale.setScalar(b.r); m.rotation.y = i * 2; });
    c.boats.forEach((b, i) => { const m = this._at(model(`bt${i % 2}`, () => M.makeBoat(i % 2 ? 0xffd8a0 : 0xffffff, i % 2 ? 0x2a6a8a : 0x8a3a2a)), b.s, b.x, -0.3); m.scale.setScalar(0.8); m.rotation.y = i % 2 ? 0.25 : -0.25; });
    c.ducks.forEach((b) => { const m = this._at(model('duck', M.makeDuckToy), b.s, b.x, 0); m.scale.setScalar(1.05); });
    c.walls.forEach((w) => this._at(solid(M.makeFloatWall(w.x0, w.x1)), w.s, 0, 0));
    c.logs.forEach((w) => this._at(solid(M.makeLog(w.x0, w.x1, w.root)), w.s, 0, 0));
    this.noodles = c.noodles.map((n) => { const g = this._at(solid(M.makeNoodle(n.len)), n.s, n.x, 0); return [n, g.userData.arm]; });
    this.noodles.push(...c.wheels.map((n) => { const g = this._at(solid(M.makeNoodle(n.len, true)), n.s, n.x, 0); return [n, g.userData.arm]; }));
    c.lilies.forEach((b, i) => this._at(model(`l${i % 2}`, () => M.makeLily(i % 2 === 0)), b.s, b.x, 0));
    this.geysers = c.geysers.map((g0) => { const m = this._at(M.makeGeyser(), g0.s, g0.x, 0); return [g0, m.userData.jet]; });
    this.whirls = c.whirls.map((w) => this._at(M.makeWhirl(), w.s, w.x, 0.05));
    for (const f of c.falls) {
      // a foaming step across the river between two rock piles
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, HALF * 2, 12), M.mat(0xffffff, { emissive: 0x90c8e0, emissiveIntensity: 0.5 }));
      bar.rotation.z = Math.PI / 2;
      bar.position.set(this.cx(f.s), -0.1, -f.s);
      bar.scale.y = 1;
      this.scene.add(bar);
      for (const k of [-1, 1]) { const m = this._at(model('fr', () => M.makeRock(th.land ? 0x9a8a80 : 0x5a6a80, 2)), f.s, k * (HALF + 1.6), 0.1); m.scale.setScalar(2.4); m.rotation.y = k; }
    }
    c.boosts.forEach((b) => { const m = this._at(model('boost', M.makeBoostPad), b.s, b.x, slide ? 0.05 : 0.08); if (slide) m.rotation.x = -0.17; });
    for (const d of c.pads) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, d.len, 1, 8), M.mat(0xb8f060, { transparent: true, opacity: 0.85, roughness: 0.15, emissive: 0x408020, emissiveIntensity: 0.4 }));
      const p = m.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) { const sv = d.s + d.len / 2 + p.getY(i); const x = d.x + p.getX(i); const w = this.pos(sv, x, 0.09); p.setXYZ(i, w.x, w.y, w.z); }
      m.geometry.computeVertexNormals();
      m.frustumCulled = false;
      this.scene.add(m);
    }
    this.rings = c.rings.map((r) => { const m = this._at(model('ring', M.makeLifeRing), r.s, r.x, 0.75); return m; });
    this.airRings = c.airRings.map((r) => { const m = this._at(model('hoop', M.makeHoop), r.s, r.x, 5); m.scale.setScalar(1.25); return m; });
    this.hoops = c.hoops.map((h) => this._at(model('hoop', M.makeHoop), h.s, h.x, h.y));
    this.bubbles = c.bubbles.map((b) => this._at(M.makeBubble(), b.s, b.x, b.y));
    this.turtles = c.turtles.map((t) => { const g = M.makeTurtle(1.15); const m = this._at(g, t.s, t.x, t.y); return m; });
    this.jellies = c.jellies.map((j, i) => { const m = this._at(M.makeJelly([0xff7ac8, 0xa07aff, 0x5ae8ff][i % 3]), j.s, j.x, j.y0); return [j, m]; });
    c.pillars.forEach((q, i) => {
      const h = q.top - FLOOR + 0.8;
      const g = new THREE.Group();
      const colr = q.salt ? 0xeef6ff : [0xe8607a, 0x8a5ad8, 0xe8902a, 0x2ab8a0][i % 4];
      const m = new THREE.Mesh(new THREE.CylinderGeometry(q.r * 0.7, q.r * 1.15, h, 10, 4), M.mat(colr, { flatShading: true, emissive: colr, emissiveIntensity: 0.18 }));
      const p = m.geometry.attributes.position;
      for (let k = 0; k < p.count; k++) { const w = 1 + Math.sin(p.getY(k) * 2.4 + i) * 0.17; p.setX(k, p.getX(k) * w); p.setZ(k, p.getZ(k) * w); }
      m.geometry.computeVertexNormals();
      m.position.y = h / 2;
      g.add(m);
      const crown = M.makeProp('coral', (i + 2) % 6);
      crown.position.y = h - 0.4;
      crown.scale.setScalar(q.r * 0.62);
      g.add(crown);
      this._at(solid(g, false), q.s, q.x, FLOOR - 0.8);
    });
    for (const w of c.weeds) {
      // a ring of tall kelp to weave around (only to look at)
      this._put('reeds', [], this.cx(w.s) + w.x, FLOOR - 0.7, -w.s, { size: w.h * 0.55 });
    }
    // shells and pearls
    const n = c.shells.length;
    this.shellMesh = new THREE.InstancedMesh(M.shellGeometry(dive), new THREE.MeshStandardMaterial({ color: dive ? 0xfff4fa : 0xffc23a, roughness: dive ? 0.12 : 0.22, metalness: dive ? 0.25 : 0.55, emissive: dive ? 0xb07ab0 : 0xc07000, emissiveIntensity: 0.55 }), Math.max(1, n));
    this.shellMesh.count = n;
    this.shellMesh.frustumCulled = false;
    this.scene.add(this.shellMesh);
    this.shellPos = c.shells.map((h) => this.pos(h.s, h.x, dive ? h.y : slide ? 0.75 : 0.65 + h.y));
    this.gone = new Set();
  }

  // ---- every frame ------------------------------------------------------------------------------------------------------

  update(dt, t, cam, ps) {
    const c = this.race.course;
    this.timeU.value = t;
    if (this.water) {
      this.water.uniforms.time.value = t;
      this.water.follow(cam.position.x, cam.position.z);
      if (this.water.userData.low) this.water.position.y = this.water.userData.low;
    }
    if (this.sky) this.sky.position.copy(cam.position);
    if (this.sun) this.sun.follow(this.cx(ps), -ps - 6);
    if (this.sun && this.kind === 'slide') { const y = this.cy(ps); this.sun.position.y += y; this.sun.target.position.y = y; }
    for (const w of this.spins) w.rotation.z -= dt * 0.7;
    for (const [n, arm] of this.noodles) arm.rotation.y = -n.a;
    for (const [g, jet] of this.geysers) { const k = g.on ? 1 : 0.12; jet.scale.y += (k - jet.scale.y) * Math.min(1, dt * 8); jet.scale.x = jet.scale.z = 0.5 + jet.scale.y * 0.5 + Math.sin(t * 18) * 0.04; }
    for (const w of this.whirls) w.rotation.y -= dt * 3;
    this.rings.forEach((m, i) => { m.visible = !c.rings[i].got; m.rotation.y = t * 2; });
    this.airRings.forEach((m, i) => { m.visible = !c.airRings[i].got; m.rotation.z = t * 1.4; });
    this.hoops.forEach((m, i) => { const h = c.hoops[i]; const k = h.got ? Math.max(0, m.scale.x - dt * 4) : 1 + Math.sin(t * 5 + i) * 0.05; m.scale.setScalar(k); m.visible = k > 0.02; });
    this.bubbles.forEach((m, i) => { const b = c.bubbles[i]; m.visible = !b.got; const k = 1 + Math.sin(t * 4 + i) * 0.08; m.scale.set(k, 2 - k, k); });
    this.turtles.forEach((m, i) => {
      const tu = c.turtles[i];
      this.pos(tu.s, tu.x, tu.y + Math.sin(t * 1.5) * 0.2, m.position);
      m.userData.flip.forEach((f, k) => { f.rotation.z = Math.sin(t * 4 + (k > 1 ? 1.2 : 0)) * 0.45 * (k % 2 ? 1 : -1); });
    });
    for (const [j, m] of this.jellies) { this.pos(j.s, j.x, j.y, m.position); const k = 1 + Math.sin(t * 3 + j.ph) * 0.14; m.scale.set(k, 2 - k, k); }
    // shells spin where they are
    const mx = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3();
    c.shells.forEach((h, i) => {
      const p = this.shellPos[i];
      if (h.s < ps - 12 || h.s > ps + 90) { if (this.gone.has(i)) return; mx.makeScale(0, 0, 0); this.shellMesh.setMatrixAt(i, mx); return; }
      const k = h.got ? 0 : 1;
      if (h.got) this.gone.add(i);
      q.setFromAxisAngle(up, t * 2.4 + i * 0.5);
      v.set(p.x, p.y + Math.sin(t * 3 + i) * 0.1 + (this.bob(p.x, p.z, t)), p.z);
      mx.compose(v, q, sc.setScalar(k));
      this.shellMesh.setMatrixAt(i, mx);
    });
    this.shellMesh.instanceMatrix.needsUpdate = true;
    if (this.kind === 'dive') this._updateSea(dt, t, ps);
  }

  _updateSea(dt, t, ps) {
    this.ceiling.material.uniforms.time.value = t;
    this.ceiling.position.set(this.cx(ps), 0.5, -ps - 60);
    for (const m of this.rays) {
      const [x, z] = m.userData.at;
      const s = Math.floor((ps - z - 6) / 72 + 1) * 72 + z;
      m.position.set(this.cx(s) + x, -4, -s);
    }
    const mx = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const v = new THREE.Vector3();
    const one = new THREE.Vector3(1, 1, 1);
    this.schools.forEach((sc, k) => {
      sc.s += sc.v * dt;
      if (sc.s < ps - 25) sc.s += 130;
      for (let i = 0; i < 15; i++) {
        const a = i * 2.4 + sc.ph;
        v.set(this.cx(sc.s) + sc.x + Math.cos(a) * (0.6 + (i % 4) * 0.45) + Math.sin(t * 0.8 + k) * 1.5, sc.y + Math.sin(a * 1.7) * 0.9 + Math.sin(t * 2 + i) * 0.12, -sc.s + Math.sin(a) * 2 + (i % 5) * 0.4);
        q.setFromEuler(e.set(0, (sc.v < 0 ? Math.PI : 0) + Math.sin(t * 9 + i) * 0.22, 0));
        mx.compose(v, q, one);
        this.fish.setMatrixAt(k * 15 + i, mx);
      }
    });
    this.fish.instanceMatrix.needsUpdate = true;
    const p = this.plankton.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getZ(i) > -ps + 12) p.setZ(i, p.getZ(i) - 60);
    p.needsUpdate = true;
    this.plankton.position.y = Math.sin(t * 0.6) * 0.2;
    const ws = Math.floor(ps / 190) * 190 + 130 - (ps % 190) * 0.15;
    this.whale.position.set(this.cx(ws) - 19 + Math.sin(t * 0.2) * 3, -4 + Math.sin(t * 0.5) * 0.6, -ws);
    this.whale.rotation.y = 0.5 + Math.sin(t * 1.3) * 0.05;
  }

  dispose() {
    this.scene.traverse((o) => {
      if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
      if (o.isInstancedMesh) o.dispose();
      if (o.isSkinnedMesh && o.skeleton) o.skeleton.dispose();
      if (o.material && o.material.isShaderMaterial) o.material.dispose();
    });
    if (this.env) this.env.dispose();
    if (this.sun?.shadow?.map) this.sun.shadow.map.dispose();
  }
}
