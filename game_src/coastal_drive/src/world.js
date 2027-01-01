// The 3D world of one road trip: sky, sun and shadows, animated water, a winding hilly road with its ground on both
// sides built in chunks as the van drives, and everything that happens along the way (bays, friends, animals, views,
// bumps, the ferry, the bridge, tunnels, the finish). It only reads the Trip; the rules stay in sim.js.
import * as THREE from 'three';
import { makeSkyDome, makeSun, envFromSky } from '../../cozy_kit/cine.js';
import { Kit, windy, windUniform } from './geo.js';
import { THEMES } from './themes.js';
import { PIECES, ABOVE, shade } from './scenery.js';
import * as M from './models.js';
import { FRIENDS, SUBJECTS, FERRY_LEN, ROAD_HALF, rng } from './sim.js';

const CHUNK = 48;
const STEP = 4;
const WATER_Y = -1.15;
const EDGE = ROAD_HALF + 0.5;

/** ground across one side, from the road's edge outwards: [distance, height, colour index, absolute height?] */
const SHAPES = {
  sea: [[0, -0.03, 2], [1.7, -0.03, 2], [1.8, -0.02, 0], [7, -0.55, 0, 1], [13, -1.0, 0, 1], [20, -2.6, 0, 1]],
  town: [[0, -0.03, 2], [0.5, 0.1, 2], [3.4, 0.1, 2], [3.5, 0.0, 1], [16, 0, 1], [34, 0, 1], [62, 0.5, 1]],
  field: [[0, -0.03, 2], [1.2, -0.04, 0], [6, -0.1, 0], [14, 0.1, 1], [28, 0.5, 0], [44, 1.6, 1], [66, 3, 0]],
  dune: [[0, -0.03, 2], [1.2, -0.04, 0], [5, -0.05, 0], [12, 0.6, 1], [20, 2.4, 0], [32, 1.4, 1], [46, 5, 0], [70, 3, 1]],
  cliff: [[0, -0.03, 2], [1.4, -0.04, 0], [7, 0.25, 0], [10, 2.6, 1], [12, 6, 1], [17, 9, 0], [25, 13, 1], [40, 15, 0]],
  river: [[0, -0.03, 2], [1.2, -0.04, 1], [9, -0.2, 1], [12, -2.2, 0, 1], [30, -2.4, 0, 1], [33, -0.4, 1, 1], [46, 0.3, 1, 1], [68, 2, 0, 1]],
};

const WATER_VERT = 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
const WATER_FRAG = `
uniform vec3 deep, shallow, skyc, sunc, sunDir, fogc; uniform float time, fogNear, fogFar;
varying vec3 vW;
vec2 wave(vec2 p, vec2 d, float f, float s, float a){ float ph = dot(p,d)*f + time*s; return d * f * a * cos(ph); }
float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
void main(){
  vec2 p = vW.xz;
  vec2 g = wave(p, vec2(0.86,0.5), 0.34, 1.3, 0.22) + wave(p, vec2(-0.5,0.86), 0.71, 1.9, 0.09) + wave(p, vec2(0.1,-1.0), 1.7, 2.7, 0.035) + wave(p, vec2(-0.93,-0.36), 3.1, 3.4, 0.016);
  float dist = length(cameraPosition - vW);
  g *= 1.0 - smoothstep(40.0, 220.0, dist) * 0.75;
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 v = normalize(cameraPosition - vW);
  float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  vec3 col = mix(deep, shallow, clamp(0.5 + g.x * 1.6 + g.y, 0.0, 1.0) * 0.75 + 0.1);
  col = mix(col, skyc, fres * 0.65);
  vec3 r = reflect(-v, n);
  col += sunc * (pow(max(dot(r, sunDir), 0.0), 120.0) * 2.2 + pow(max(dot(r, sunDir), 0.0), 14.0) * 0.18);
  vec2 cell = floor(p * 2.2);
  float tw = step(0.985, h21(cell)) * max(0.0, sin(time * 3.0 + h21(cell + 7.0) * 6.28));
  col += sunc * tw * 1.4 * (1.0 - smoothstep(30.0, 160.0, dist));
  col = mix(col, fogc, smoothstep(fogNear, fogFar * 1.5, dist));
  gl_FragColor = vec4(col, 1.0);
}`;

function canvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function roadTexture(style, edge) {
  const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;
  const r = rng(77);
  const t = canvas(256, 512, (g, w, h) => {
    const base = { asphalt: '#5a606c', wet: '#2e3542', dirt: '#c99a5e', brick: '#a8705a' }[style];
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    if (style === 'brick') {
      for (let y = 0; y < h; y += 16) for (let x = -(y / 16 % 2) * 16; x < w; x += 32) {
        g.fillStyle = ['#b8786058', '#8a584a66', '#c8907040', '#9a655060'][Math.floor(r() * 4)];
        g.fillRect(x + 1, y + 1, 30, 14);
      }
    }
    for (let i = 0; i < 5200; i++) {
      g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.11)';
      g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
    }
    if (style === 'dirt') {
      for (const x of [w * 0.2, w * 0.36, w * 0.64, w * 0.8]) { g.fillStyle = 'rgba(110,70,30,.28)'; g.fillRect(x - 7, 0, 14, h); for (let y = 0; y < h; y += 14) { g.fillStyle = 'rgba(90,55,20,.25)'; g.fillRect(x - 7, y, 14, 5); } }
    } else {
      g.fillStyle = 'rgba(0,0,0,.14)';
      for (const x of [w * 0.25, w * 0.75]) g.fillRect(x - 22, 0, 44, h);
      g.fillStyle = hex(edge);
      g.fillRect(7, 0, 6, h);
      g.fillRect(w - 13, 0, 6, h);
      g.fillStyle = style === 'brick' ? hex(edge) : '#ffd84a';
      for (let y = 0; y < h; y += 128) g.fillRect(w / 2 - 3.5, y, 7, 70);
    }
  });
  t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** a floating round sign with a picture on it */
const signCache = new Map();
export function signSprite(icon, color = '#ffffff', size = 1.8) {
  const key = icon + color;
  let tex = signCache.get(key);
  if (!tex) {
    tex = canvas(128, 150, (g) => {
      g.fillStyle = color;
      g.beginPath(); g.arc(64, 60, 56, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(42, 108); g.lineTo(64, 146); g.lineTo(86, 108); g.fill();
      g.lineWidth = 7; g.strokeStyle = 'rgba(20,40,70,.35)';
      g.beginPath(); g.arc(64, 60, 52, 0, Math.PI * 2); g.stroke();
      g.font = '64px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#123';
      g.fillText(icon, 64, 66);
    });
    signCache.set(key, tex);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false, transparent: true, fog: false }));
  s.scale.set(size, size * 1.17, 1);
  s.center.set(0.5, 0);
  return s;
}

function banner(text, bg, w = 512, h = 128) {
  return canvas(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff';
    for (let i = 0; i < w; i += 32) { g.fillRect(i, 0, 16, 10); g.fillRect(i + 16, h - 10, 16, 10); }
    g.font = '900 70px Tajawal, system-ui, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
    g.fillText(text, w / 2, h / 2 + 4);
  });
}

export class World {
  constructor(renderer, scene, trip, { lite = false, arrive = 'وصلنا!', car } = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.trip = trip;
    this.lite = lite;
    const lv = trip.level;
    const T = (this.T = THEMES[lv.theme]);
    this.root = new THREE.Group();
    scene.add(this.root);
    this.time = 0;

    // the road's shape: flat where the ferry and the bridge cross the water
    const flats = [...trip.ferries.map((f) => [f.s - 20, f.s + FERRY_LEN + 20]), ...trip.bridges.map((b) => [b.s - 20, b.s + 20])];
    this.flats = flats;
    const ease = (t) => t * t * (3 - 2 * t);
    const flat = (s) => { let k = 1; for (const [a, b] of flats) k = Math.min(k, ease(Math.max(0, Math.min(1, Math.max(a - s, s - b) / 70)))); return k; };
    this.X = trip.road.x;
    this.Y = (s) => trip.road.y(s) * flat(s);

    this.sky = makeSkyDome(T.sky);
    this.root.add(this.sky);
    this.env = envFromSky(renderer, T.sky, shade(T.ground[0], 0.6));
    scene.environment = this.env.texture;
    scene.background = new THREE.Color(T.fog[0]);
    scene.fog = new THREE.Fog(T.fog[0], T.fog[1], T.fog[2]);
    this.hemi = new THREE.HemisphereLight(T.hemi[0], T.hemi[1], T.hemi[2]);
    this.root.add(this.hemi);
    const sunLook = { ...T.sky, sunLight: T.light, sunPower: T.power, lightDir: [T.sky.sunDir[0] * 0.7 + 0.25, Math.max(0.5, T.sky.sunDir[1]), 0.5] };
    this.sun = makeSun(this.root, sunLook, { lite, span: 30 });
    this.sunDir = new THREE.Vector3(...T.sky.sunDir).normalize();

    // materials of this level
    this.solid = windy(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, envMapIntensity: 0.55 }));
    this.glow = windy(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
    this.glow.color.setScalar(T.night ? 2.2 : T.lights ? 1.9 : 1.05);
    this.ground = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, envMapIntensity: 0.35 });
    this.roadTex = roadTexture(T.road, T.edge);
    this.roadMat = new THREE.MeshStandardMaterial({ map: this.roadTex, roughness: T.road === 'wet' ? 0.13 : 0.86, metalness: T.road === 'wet' ? 0.35 : 0, envMapIntensity: T.road === 'wet' ? 1.6 : 0.4 });

    if (T.water) this._water(T);
    this._backdrop(T);
    this.chunks = new Map();
    this._events(arrive);
    this._coins();
    if (T.rain) this._rain();
    if (lv.wind || T.night) this._motes(lv.wind ? 0xf4d8a0 : 0xffd86a, lv.wind ? 'wind' : 'fly');
    if (T.night || T.lights) this._headlights();
    this.update(0, 0, car);
  }

  // ---- far things ------------------------------------------------------------------------------------------------------

  _water(T) {
    this.waterU = {
      deep: { value: new THREE.Color(T.water[0]) }, shallow: { value: new THREE.Color(T.water[1]) }, skyc: { value: new THREE.Color(T.sky.horizon) },
      sunc: { value: new THREE.Color(T.sky.sun) }, sunDir: { value: new THREE.Vector3(...T.sky.sunDir).normalize() }, fogc: { value: new THREE.Color(T.fog[0]) },
      time: { value: 0 }, fogNear: { value: T.fog[1] }, fogFar: { value: T.fog[2] },
    };
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), new THREE.ShaderMaterial({ vertexShader: WATER_VERT, fragmentShader: WATER_FRAG, uniforms: this.waterU }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = WATER_Y;
    this.water = m;
    this.root.add(m);
  }

  /** mountains, dunes or a city far away; it travels with the camera */
  _backdrop(T) {
    const k = new Kit();
    const g = new Kit();
    const r = rng(this.trip.level.id * 31 + 7);
    const hz = T.sky.horizon;
    const mix = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();
    const sea = !!T.water && T.left[0] === 'sea';
    const kind = T.backdrop;
    for (let i = 0; i < 90; i++) {
      const a = (i / 90) * Math.PI * 2;
      const dist = 340 + r() * 70;
      const x = Math.sin(a) * dist;
      const z = -Math.cos(a) * dist;
      if (sea && x < -40) continue; // open sea
      if (kind === 'mountains') {
        const h = 35 + r() * (T.night ? 100 : 75);
        const near = r() < 0.5;
        k.cone(mix(shade(T.ground[1], near ? 0.6 : 0.75), hz, near ? 0.35 : 0.6), 30 + r() * 40, h, x * (near ? 0.93 : 1.05), h / 2 - 8, z * (near ? 0.93 : 1.05), { seg: 5 + Math.floor(r() * 3), ry: r() * 3 });
      } else if (kind === 'dunes' || kind === 'hills' || kind === 'low') {
        const h = kind === 'low' ? 6 + r() * 10 : 12 + r() * 24;
        k.ball(mix(kind === 'dunes' ? T.ground[r() < 0.5 ? 0 : 1] : 0x4a8a4a, hz, 0.4 + r() * 0.25), 50 + r() * 30, x, -6, z, { sy: h / 60, seg: 12 });
      } else {
        const h = 14 + r() * 42;
        const w = 10 + r() * 16;
        const c = mix([0x6a7a98, 0x8a8aa8, 0x5a6a88][i % 3], hz, 0.45);
        k.box(c, w, h, 8, x, h / 2 - 5, z, { ry: -a });
        if (r() < 0.3) k.dome(c, w * 0.35, x, h - 5, z);
        if (T.night || T.lights) for (let j = 0; j < 14; j++) g.box(0xffd890, 1.1, 1.4, 0.4, x - Math.sin(a) * 5 + Math.cos(a) * (r() - 0.5) * w, r() * (h - 8), z + Math.cos(a) * 5 + Math.sin(a) * (r() - 0.5) * w, { ry: -a });
      }
    }
    // a few soft clouds that move with us
    const far = new THREE.Group();
    const mk = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
    if (!k.empty) far.add(new THREE.Mesh(k.geometry(), mk));
    if (!g.empty) { const m = new THREE.Mesh(g.geometry(), mk.clone()); m.material.color.setScalar(1.7); far.add(m); }
    far.traverse((o) => { o.frustumCulled = false; });
    this.far = far;
    this.root.add(far);
  }

  // ---- the road and its sides, chunk by chunk --------------------------------------------------------------------------

  /** ground height beside the road, at `off` metres from its edge */
  _groundAt(side, s, off) {
    const shape = SHAPES[(side < 0 ? this.T.left : this.T.right)[0]];
    const base = this.Y(s);
    const h = (p) => (p[3] ? p[1] : base + p[1]);
    for (let i = 1; i < shape.length; i++) {
      const [a, b] = [shape[i - 1], shape[i]];
      if (off <= b[0]) return h(a) + (h(b) - h(a)) * Math.max(0, (off - a[0]) / (b[0] - a[0] || 1));
    }
    return h(shape[shape.length - 1]);
  }

  /** true where the road is broken: the water under a ferry or a bridge */
  _gap(s) {
    return this.trip.ferries.some((f) => s > f.s + 3 && s < f.s + FERRY_LEN - 3) || this.trip.bridges.some((b) => Math.abs(s - b.s) < 6);
  }

  _buildChunk(i) {
    const T = this.T;
    const s0 = i * CHUNK;
    const group = new THREE.Group();
    const r = rng((i + 40) * 7919 + this.trip.level.id * 101);
    // ribbons
    const pos = [];
    const col = [];
    const idx = [];
    const rpos = [];
    const ruv = [];
    const ridx = [];
    const c = new THREE.Color();
    const noise = (a, b) => { const n = Math.sin(a * 91.3 + b * 47.9) * 43758.5453; return n - Math.floor(n); };
    const steps = CHUNK / STEP;
    for (const side of [-1, 1]) {
      const shape = SHAPES[(side < 0 ? T.left : T.right)[0]];
      const start = pos.length / 3;
      for (let j = 0; j <= steps; j++) {
        const s = s0 + j * STEP;
        shape.forEach((p, n) => {
          const far = p[0] > 10 ? Math.min(1, (p[0] - 10) / 14) : 0;
          const wob = (noise(Math.floor(s / 8), n) - 0.5) * far * (p[3] ? 0.4 : 2.4);
          const off = EDGE + p[0] + (noise(s, n + side) - 0.5) * (p[0] > 7 ? 1.6 : 0);
          pos.push(this.X(s) + side * off, (p[3] ? p[1] : this.Y(s) + p[1]) + wob, -s);
          const base = p[2] === 2 ? shade(T.edge, 0.86) : T.ground[p[2]];
          c.set(base).multiplyScalar(0.9 + noise(Math.floor(s / 4), n * 3 + side) * 0.2);
          col.push(c.r, c.g, c.b);
        });
      }
      const n = shape.length;
      for (let j = 0; j < steps; j++) {
        if (this._gap(s0 + j * STEP + STEP / 2)) continue;
        for (let q = 0; q < n - 1; q++) {
          const a = start + j * n + q;
          const b = a + n;
          if (side > 0) idx.push(a, a + 1, b, a + 1, b + 1, b); else idx.push(a, b, a + 1, a + 1, b, b + 1);
        }
      }
    }
    for (let j = 0; j <= steps; j++) {
      const s = s0 + j * STEP;
      for (const side of [-1, 1]) {
        rpos.push(this.X(s) + side * EDGE, this.Y(s) + 0.02, -s);
        ruv.push(side < 0 ? 0 : 1, s / 24);
      }
      if (j < steps && !this._gap(s + STEP / 2)) { const a = j * 2; ridx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const mesh = (p, ix, extra, mat) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      g.setAttribute(extra[0], new THREE.Float32BufferAttribute(extra[1], extra[2]));
      g.setIndex(ix);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat);
      m.receiveShadow = true;
      group.add(m);
    };
    if (idx.length) mesh(pos, idx, ['color', col, 3], this.ground);
    if (ridx.length) mesh(rpos, ridx, ['uv', ruv, 2], this.roadMat);

    // scenery
    const k = new Kit();
    const g = new Kit();
    const busy = (s, side) => this.trip.stops.some((st) => !st.done && st.side === side && Math.abs(st.s - s) < 11)
      || this.trip.photos.some((p) => p.viewSide === side && s > p.s - 12 && s < p.s + 7)
      || this.flats.some(([a, b]) => s > a + 8 && s < b - 8) || this.trip.tunnels.some((t) => s > t.s - 8 && s < t.s + t.len + 8);
    for (const side of [-1, 1]) {
      for (const [name, every, from, to, chance] of (side < 0 ? T.left : T.right)[1]) {
        if (this.lite && name === 'grass') continue;
        const first = Math.ceil(s0 / every) * every;
        for (let s = first; s < s0 + CHUNK; s += every) {
          const rr = rng((Math.round(s * 10) + name.length * 131 + (side + 2) * 977 + name.charCodeAt(0) * 53 + every * 3) | 0);
          rr(); rr();
          if (rr() > chance || busy(s, side) || s < -30) continue;
          const off = from + rr() * (to - from);
          const x = this.X(s) + side * (EDGE + off);
          const y = this._groundAt(side, s, off);
          const ry = (side < 0 ? Math.PI / 2 : -Math.PI / 2) + (every < 9 || name === 'building' || name === 'nubian' || name === 'lamp' || name === 'lanternPost' || name === 'stall' || name === 'potStall' ? 0 : (rr() - 0.5) * 0.7);
          k.at(x, y, -s, ry);
          g.at(x, y, -s, ry);
          PIECES[name](k, g, rr, T);
        }
      }
    }
    if (T.above) {
      const [name, every] = T.above;
      for (let s = Math.ceil(s0 / every) * every; s < s0 + CHUNK; s += every) {
        if (s < 40 || busy(s, 0)) continue;
        k.at(this.X(s), this.Y(s), -s);
        g.at(this.X(s), this.Y(s), -s);
        ABOVE[name](k, g, r);
      }
    }
    for (const t of this.trip.tunnels) this._tunnel(k, g, t, s0);
    if (!k.empty) group.add(k.mesh(this.solid));
    if (!g.empty) group.add(g.mesh(this.glow, false));
    return group;
  }

  /** a rock arch over the road with lamps inside */
  _tunnel(k, g, t, s0) {
    for (let s = Math.ceil(Math.max(s0, t.s) / 4) * 4; s < Math.min(s0 + CHUNK, t.s + t.len); s += 4) {
      k.at(this.X(s), this.Y(s), -s);
      g.at(this.X(s), this.Y(s), -s);
      const mouth = s - t.s < 4 || t.s + t.len - s <= 4;
      for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI;
        const x = Math.cos(a) * 9.4;
        const y = Math.sin(a) * 8.2;
        k.box([0xb8785a, 0xa86a50, 0xc8886a][(i + s / 4) % 3 | 0], 3.3, 2.1, 4.15, x, y, 0, { rz: a + Math.PI / 2 });
        if (mouth) { k.rock(0xb8785a, 2.4, x * 1.24, y * 1.24 + 0.4, 0, { sy: 1 }); k.box((i % 2) ? 0xfff0d8 : 0x2f8ad8, 1.9, 0.5, 0.3, x * 0.91, y * 0.91, s - t.s < 4 ? 2.1 : -2.1, { rz: a + Math.PI / 2 }); }
      }
      if (!mouth) for (const a of [0.75, Math.PI - 0.75]) g.ball(0xffd890, 0.3, Math.cos(a) * 8.1, Math.sin(a) * 7, 0, { seg: 8 });
      // painted fish on the walls
      if (!mouth && (s / 4) % 3 === 0) for (const side of [-1, 1]) { const c = [0xffb21a, 0x2ac8d8, 0xff6a8a][(s / 12 | 0) % 3]; g.ball(c, 0.55, side * 7.9, 3, 0, { sx: 0.2, sy: 0.65, seg: 10 }); g.cone(c, 0.35, 0.7, side * 7.9, 3, 0.85, { rx: -Math.PI / 2, seg: 4 }); }
    }
  }

  _dropChunk(g) {
    this.root.remove(g);
    g.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
  }

  // ---- what happens along the way --------------------------------------------------------------------------------------

  _place(obj, s, x, y = 0) {
    obj.position.set(this.X(s) + x, this.Y(s) + y, -s);
    return obj;
  }

  _events(arrive) {
    const trip = this.trip;
    const T = this.T;
    const seaSide = T.left[0] === 'sea' ? -1 : T.right[0] === 'river' ? 1 : 0;
    const add = (o) => { this.root.add(o); return o; };
    const cast = (o) => { o.traverse((m) => { if (m.isMesh) m.castShadow = true; }); return o; };
    const flatBox = (w, d, color, opacity = 1) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: false }));
      m.rotation.x = -Math.PI / 2;
      return m;
    };

    // bays with a friend or a customer
    this.bays = trip.stops.map((st, i) => {
      const g = new THREE.Group();
      const pad = flatBox(3.6, 15, 0x2ad86a, 0.38);
      pad.position.set(st.side * 5.3, 0.07, 0);
      g.add(pad);
      for (const z of [-7.5, 7.5]) { const l = flatBox(3.6, 0.35, 0xffffff); l.position.set(st.side * 5.3, 0.08, z); g.add(l); }
      for (const x of [-1.8, 1.8]) { const l = flatBox(0.28, 15.3, 0xffffff); l.position.set(st.side * 5.3 + x, 0.08, 0); g.add(l); }
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 9, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x7aff9a, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false }));
      beam.position.set(st.side * 5.6, 4.5, -1);
      g.add(beam);
      let who;
      if (st.kind === 'friend') who = M.friend(st.who);
      else {
        who = M.villager(i + 1);
        const table = M.friend(['goat', 'cat', 'rabbit', 'frog', 'turtle', 'duck'][i % 6]);
        table.position.set(st.side * 0.9, 0, -0.9);
        table.scale.setScalar(0.85);
        g.add(table);
        table.userData.rel = true;
      }
      who.position.set(st.side * 7.6, 0, -1);
      if (st.kind === 'friend') who.scale.setScalar(1.75);
      const table = g.children.find((o) => o.userData.rel);
      if (table) { table.position.set(st.side * 8.4, 0, -2.4); table.scale.setScalar(1.4); table.rotation.y = -st.side * 0.5; }
      who.rotation.y = -st.side * 0.5;
      g.add(cast(who));
      const sign = signSprite(st.kind === 'friend' ? FRIENDS[st.who].icon : st.icon, '#ffffff', 2.1);
      sign.position.set(st.side * 7.6, 3, -1);
      g.add(sign);
      const post = signSprite('🅿️', '#2ad86a', 1.5);
      post.position.set(st.side * 8.6, 2.2, 8);
      g.add(post);
      add(g);
      return { st, g, who, sign, beam, pad, s: -1, home: who.position.clone(), jump: 0 };
    });

    // animals crossing on a zebra
    this.beasts = trip.crossings.map((c) => {
      const zebra = new THREE.Group();
      for (let x = -4.6; x <= 4.7; x += 1.3) { const s = flatBox(0.7, 3.4, 0xffffff, 0.85); s.position.set(x, 0.07, 0); zebra.add(s); }
      this._place(add(zebra), c.s, 0);
      const warn = signSprite({ duck: '🦆', goat: '🐐', camel: '🐫', turtle: '🐢' }[c.kind], '#ffd23a', 1.9);
      this._place(add(warn), c.s - 16, -c.from * 7.4, 1.4);
      const a = cast(M.ANIMALS[c.kind]());
      a.scale.setScalar(c.kind === 'camel' ? 1.05 : c.kind === 'turtle' ? 1.35 : 1.15);
      add(a);
      return { c, a };
    });

    // things worth a picture
    this.views = trip.photos.map((p, i) => {
      const wet = p.subject === 'dolphin' || p.subject === 'sailboat' || p.subject === 'felucca';
      const side = wet && seaSide ? seaSide : p.side;
      p.viewSide = side;
      const g = new THREE.Group();
      let obj;
      let off = 11;
      let y = 0;
      if (p.subject === 'dolphin') { obj = M.dolphin(); off = seaSide > 0 ? 17 : 19; y = WATER_Y; }
      else if (p.subject === 'sailboat' || p.subject === 'felucca') { obj = M.sailboat(p.subject === 'felucca'); off = 24; y = WATER_Y; }
      else if (p.subject === 'kite') { obj = M.kite(i); off = 9; y = 7.5; }
      else if (p.subject === 'balloon') { obj = M.balloon(); off = 19; y = 11; }
      else if (p.subject === 'moon') { obj = new THREE.Mesh(new THREE.SphereGeometry(7, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.42, 1.1), fog: false })); off = 30; y = 24; for (const [x, yy, r] of [[-2.4, 1.6, 1.4], [2.2, -1.4, 1.1], [0.4, 3.6, 0.7]]) { const d = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), new THREE.MeshBasicMaterial({ color: 0xd8c890, fog: false })); d.position.set(x, yy, 6.5); d.scale.z = 0.3; obj.add(d); } }
      else if (p.subject === 'camel') { obj = M.camel(); off = 7; obj.rotation.y = -side * 0.9; }
      else if (p.subject === 'flamingo') { obj = new THREE.Group(); for (let j = 0; j < 4; j++) { const f = M.flamingo(); f.position.set((j - 1.5) * 1.3, 0, (j % 2) * 1.2); f.rotation.y = -side * 0.7 + j * 0.4; obj.add(f); } off = 8; const pond = flatBox(8, 7, 0x4ac8d8, 0.9); pond.position.y = 0.06; obj.add(pond); }
      else if (p.subject === 'lighthouse') { obj = this._lighthouse(); off = side === seaSide ? 16 : 12; y = side === seaSide ? WATER_Y : 0; }
      else if (p.subject === 'castle') { obj = this._castle(); off = 7; }
      else if (p.subject === 'fort') { const k = new Kit(); const gk = new Kit(); const r = rng(5); k.at(-3.6, 0, 0, 0, 1.25); gk.at(-3.6, 0, 0, 0, 1.25); PIECES.mudHouse(k, gk, r, T); k.at(3.6, 0, -1, 0, 1.5); gk.at(3.6, 0, -1, 0, 1.5); PIECES.mudHouse(k, gk, r, T); obj = new THREE.Group(); obj.add(k.mesh(this.solid), gk.mesh(this.glow, false)); off = 13; obj.rotation.y = -side * 1.1; }
      else if (p.subject === 'oasis') { const k = new Kit(); const r = rng(9); k.cyl(0x35c8d8, 5.6, 5.6, 0.08, 0, 0.08, 0, { seg: 28 }); k.torus(0xfff8e8, 5.7, 0.35, 0, 0.12, 0, { rx: Math.PI / 2 }); for (let j = 0; j < 7; j++) { const a = (j / 7) * Math.PI * 2; k.at(Math.cos(a) * 6.6, 0, Math.sin(a) * 6.6, a); PIECES.datePalm(k, k, r, T); k.reset(); } obj = k.mesh(this.solid); off = 10; }
      else { const k = new Kit(); k.cyl(0x8a5a32, 0.2, 0.25, 4, -1.6, 2, 0, { seg: 8 }); k.cyl(0x8a5a32, 0.2, 0.25, 4, 1.6, 2, 0, { seg: 8 }); const wheel = new Kit(); wheel.torus(0xa87042, 2.6, 0.16, 0, 0, 0); wheel.torus(0xa87042, 1.4, 0.1, 0, 0, 0); for (let j = 0; j < 12; j++) { const a = (j / 12) * Math.PI * 2; wheel.box(0xc89058, 2.6, 0.12, 0.12, Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0, { rz: a }); wheel.cyl(0x2a8a9a, 0.22, 0.17, 0.4, Math.cos(a) * 2.65, Math.sin(a) * 2.65, 0.2, { seg: 8 }); } k.cyl(0x35c8d8, 3, 3, 0.1, 0, 0.1, 0, { seg: 20 }); obj = new THREE.Group(); obj.add(k.mesh(this.solid)); const w = wheel.mesh(this.solid); w.position.y = 3; obj.add(w); obj.userData.wheel = w; off = 9; obj.rotation.y = -side * 0.9; }
      if (obj.isMesh) obj.castShadow = true; else cast(obj);
      g.add(obj);
      const mark = signSprite('📷', '#4ac2ff', 2.2);
      add(mark);
      add(g);
      return { p, g, obj, mark, side, off, y, phase: i * 1.3 };
    });

    // villagers to greet
    this.people = trip.greets.map((gr, i) => {
      const v = cast(M.villager(i));
      v.scale.setScalar(1.3);
      this._place(add(v), gr.s, gr.side * (EDGE + 1.6), 0.1);
      v.rotation.y = -gr.side * 1.0;
      const bubble = signSprite('👋', '#ffffff', 1.4);
      this._place(add(bubble), gr.s, gr.side * (EDGE + 1.6), 3);
      return { gr, v, bubble, y: v.position.y, cheer: 0 };
    });

    // speed bumps and holes
    for (const b of trip.bumps) {
      const k = new Kit();
      for (let x = -5; x <= 5; x += 1) k.cyl((Math.round(x) & 1) ? 0x22252c : 0xffd23a, 0.24, 0.24, 1.02, x, 0.02, 0, { rz: Math.PI / 2, seg: 10 });
      this._place(add(k.mesh(this.solid)), b.s, 0);
      const warn = signSprite('⚠️', '#ffd23a', 1.5);
      this._place(add(warn), b.s - 14, 6.8, 1.2);
    }
    for (const h of trip.holes) {
      const k = new Kit();
      k.cyl(0x14161c, 1.15, 1.15, 0.04, 0, 0.05, 0, { seg: 14 });
      k.torus(0x8a7a6a, 1.15, 0.13, 0, 0.06, 0, { rx: Math.PI / 2 });
      for (let i = 0; i < 6; i++) k.rock(0x9a8a7a, 0.2, Math.cos(i * 1.1) * 1.3, 0.12, Math.sin(i * 1.1) * 1.3);
      this._place(add(k.mesh(this.solid)), h.s, h.x);
    }
    // soft sand with the tyre tracks to follow
    for (const z of trip.sand) {
      const k = new Kit();
      const r = rng(Math.round(z.s));
      for (let d = 0; d < z.len; d += 2) {
        const y = this.Y(z.s + d) - this.Y(z.s);
        const dx = this.X(z.s + d) - this.X(z.s);
        for (const x of [-EDGE, -3, -1, 1, 3, EDGE]) if (Math.abs(x - z.x) > 2.2) k.rock(r() < 0.5 ? 0xf6cc84 : 0xeab86a, 0.9 + r() * 0.7, dx + x + r(), y - 0.14, -d - r(), { sy: 0.24 });
        for (const x of [-0.9, 0.9]) k.box(0x8a5a28, 0.45, 0.03, 1.2, dx + z.x + x, y + 0.06, -d);
      }
      this._place(add(k.mesh(this.solid)), z.s, 0);
    }

    // the ferry and its two piers
    this.boats = trip.ferries.map((f) => {
      const boat = new THREE.Group();
      const k = new Kit();
      k.soft(0x2f6ad8, 13.4, 1.3, 16, 0, -0.75, 0, { r: 0.6 });
      k.soft(0xfffaf0, 13.5, 0.28, 15.6, 0, -0.14, 0, { r: 0.12 });
      k.box(0xc89058, 11.4, 0.04, 14.4, 0, 0.015, 0);
      for (let x = -5; x <= 5; x += 1.25) k.box(0xa87042, 0.06, 0.05, 14.4, x, 0.02, 0);
      for (const x of [-6.3, 6.3]) {
        k.box(0xfffaf0, 0.12, 0.12, 14.6, x, 1.2, 0);
        for (let z = -7; z <= 7; z += 1.4) k.cyl(0xfffaf0, 0.06, 0.06, 1.2, x, 0.6, z, { seg: 6 });
        for (const z of [-4, 1.5]) { k.torus(0xff5a3a, 0.5, 0.17, x * 0.985, 0.72, z, { ry: Math.PI / 2 }); }
      }
      k.soft(0xfffaf0, 2.6, 3, 3.4, -4.8, 1.5, -5.4, { r: 0.3 });
      k.soft(0x16324a, 2.66, 0.8, 2.6, -4.8, 2.2, -5.4, { r: 0.1 });
      k.soft(0xe8455a, 3, 0.35, 3.8, -4.8, 3.15, -5.4, { r: 0.15 });
      k.cyl(0xe8455a, 0.45, 0.55, 1.7, -4.8, 4.1, -5.8, { seg: 14 });
      k.cyl(0x22252c, 0.47, 0.47, 0.3, -4.8, 5.05, -5.8, { seg: 14 });
      k.cyl(0x8a8f9a, 0.07, 0.07, 5, 5.4, 2.5, -6.4, { seg: 6 });
      for (let i = 0; i < 14; i++) k.tri([0xe8455a, 0xffd23a, 0x2a9a8a, 0x2f7ad8][i % 4], [5.4 - i * 0.72, 4.9 - Math.sin((i / 14) * Math.PI) * 0.5, -6.4], [4.95 - i * 0.72, 4.9 - Math.sin(((i + 0.6) / 14) * Math.PI) * 0.5, -6.4], [5.15 - i * 0.72, 4.35, -6.4], 0.3);
      boat.add(k.mesh(this.solid));
      add(boat);
      for (const [s, dir] of [[f.s, -1], [f.s + FERRY_LEN, 1]]) {
        const p = new Kit();
        for (const x of [-6.6, 6.6]) { p.cyl(0x7a5230, 0.35, 0.35, 3.4, x, -0.4, -dir * 2.2, { seg: 10 }); p.cyl(0xffd23a, 0.42, 0.42, 0.25, x, 1.3, -dir * 2.2, { seg: 10 }); p.cyl(0x8a8f9a, 0.12, 0.12, 4.2, x, 2, dir * 0.5, { seg: 8 }); p.ball(0xff5a3a, 0.3, x, 4.2, dir * 0.5); }
        p.box(0xffd23a, 11.6, 0.06, 0.5, 0, 0.05, dir * 1.2);
        this._place(add(p.mesh(this.solid)), s, 0);
      }
      return { f, boat };
    });

    // bridges that open
    this.bridges = trip.bridges.map((b) => {
      const leaves = [-1, 1].map((dir) => {
        const hinge = new THREE.Group();
        this._place(hinge, b.s + dir * 6.4, 0);
        const k = new Kit();
        k.box(0x9aa0ac, EDGE * 2, 0.35, 6.4, 0, -0.16, -dir * -3.2);
        k.box(0xffd23a, EDGE * 2, 0.06, 0.5, 0, 0.03, dir * 0.5);
        for (const x of [-EDGE, EDGE]) { k.box(0xe8455a, 0.22, 0.9, 6.4, x, 0.45, dir * 3.2); }
        const m = k.mesh(this.solid);
        // the leaf hangs from its hinge towards the middle of the channel
        m.scale.z = 1;
        m.position.z = 0;
        hinge.add(m);
        m.rotation.y = dir > 0 ? Math.PI : 0;
        add(hinge);
        return { hinge, dir };
      });
      const towers = new Kit();
      for (const dir of [-1, 1]) for (const x of [-EDGE - 1.2, EDGE + 1.2]) { towers.soft(0xfff0d8, 1.6, 6, 1.6, x, 1.6, -dir * 7, { r: 0.3 }); towers.cone(0x2f8ad8, 1.3, 1.6, x, 5.4, -dir * 7, { seg: 8 }); towers.ball(0xffd23a, 0.25, x, 6.4, -dir * 7); }
      this._place(add(towers.mesh(this.solid)), b.s, 0);
      const boat = cast(M.sailboat(false));
      boat.rotation.y = Math.PI / 2;
      add(boat);
      const lamp = signSprite('⛵', '#ff6a5a', 2);
      this._place(add(lamp), b.s - 10, -EDGE - 1.2, 6.4);
      return { b, leaves, boat };
    });

    // the arrival arch
    const arch = new THREE.Group();
    const k = new Kit();
    for (const x of [-EDGE - 0.6, EDGE + 0.6]) {
      k.cyl(0xfff0d8, 0.35, 0.45, 7, x, 3.5, 0, { seg: 10 });
      for (let i = 0; i < 9; i++) k.ball([0xe8455a, 0xffd23a, 0x2f7ad8, 0x2ad86a][i % 4], 0.55, x + Math.sin(i * 2.3) * 0.7, 6.4 + (i % 3) * 0.6, Math.cos(i * 2.3) * 0.5, { sy: 1.15 });
    }
    arch.add(k.mesh(this.solid));
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(EDGE * 2 + 0.8, 2.1), new THREE.MeshBasicMaterial({ map: banner(arrive, '#e8455a'), side: THREE.DoubleSide }));
    sign.position.y = 6.2;
    arch.add(sign);
    this.arch = add(arch);

    // luggage that fell off
    this.fallen = new Map();
  }

  _lighthouse() {
    const k = new Kit();
    k.rock(0x9a8a80, 3.4, 0, 0.2, 0, { sy: 0.5 });
    for (let i = 0; i < 6; i++) k.cyl(i % 2 ? 0xe8455a : 0xfffaf0, 1.5 - i * 0.13, 1.63 - i * 0.13, 1.6, 0, 1.8 + i * 1.6, 0, { seg: 16 });
    k.cyl(0x2a2f3a, 1.25, 1.25, 0.25, 0, 11.1, 0, { seg: 16 });
    k.cone(0xe8455a, 1.1, 1.2, 0, 13, 0, { seg: 14 });
    const g = new THREE.Group();
    g.add(k.mesh(this.solid));
    const light = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.2, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.2, 1.2), fog: false }));
    light.position.y = 11.8;
    g.add(light);
    return g;
  }

  _castle() {
    const k = new Kit();
    const c = 0xf0c878;
    k.soft(c, 4.2, 1.3, 3, 0, 0.65, 0, { r: 0.2 });
    for (const [x, z, h] of [[-2, 1.4, 2.4], [2, 1.4, 2.4], [-2, -1.4, 2], [2, -1.4, 2], [0, 0, 3.4]]) {
      k.cyl(c, 0.65, 0.75, h, x, h / 2, z, { seg: 12 });
      k.cone(shade(c, 0.88), 0.75, 0.9, x, h + 0.45, z, { seg: 12 });
      k.cyl(0x7a5230, 0.03, 0.03, 0.8, x, h + 1.2, z, { seg: 5 });
      k.tri(0xe8455a, [x, h + 1.6, z], [x, h + 1.3, z], [x + 0.5, h + 1.45, z], 0.5);
    }
    k.torus(0x8a6a3a, 0.45, 0.1, 0, 0.5, 1.52, { arc: Math.PI });
    const g = new THREE.Group();
    g.add(k.mesh(this.solid));
    return g;
  }

  _coins() {
    const geo = new THREE.CylinderGeometry(0.52, 0.52, 0.14, 18);
    geo.rotateX(Math.PI / 2);
    const m = new THREE.MeshStandardMaterial({ color: 0xffc81a, emissive: 0x9a6400, emissiveIntensity: 0.55, roughness: 0.25, metalness: 0.7 });
    this.coinMesh = new THREE.InstancedMesh(geo, m, 90);
    this.coinMesh.frustumCulled = false;
    this.coinMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.root.add(this.coinMesh);
    this._d = new THREE.Object3D();
  }

  _rain() {
    const n = this.lite ? 500 : 1100;
    const pos = new Float32Array(n * 6);
    const r = rng(3);
    for (let i = 0; i < n; i++) {
      const x = (r() - 0.5) * 60;
      const y = r() * 24;
      const z = (r() - 0.5) * 60;
      pos.set([x, y, z, x + 0.12, y + 0.9, z], i * 6);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xcfe4ff, transparent: true, opacity: 0.45, fog: false }));
    this.rain.frustumCulled = false;
    this.root.add(this.rain);
  }

  _motes(color, kind) {
    const n = 140;
    const pos = new Float32Array(n * 3);
    const r = rng(11);
    for (let i = 0; i < n; i++) pos.set([(r() - 0.5) * 44, r() * 8 + 0.4, (r() - 0.5) * 60], i * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.motes = new THREE.Points(g, new THREE.PointsMaterial({ color: new THREE.Color(color).multiplyScalar(kind === 'fly' ? 2 : 1), size: kind === 'fly' ? 0.13 : 0.18, transparent: true, opacity: 0.85, depthWrite: false }));
    this.motes.frustumCulled = false;
    this.motes.userData.kind = kind;
    this.root.add(this.motes);
  }

  _headlights() {
    const t = canvas(64, 128, (g, w, h) => {
      const grd = g.createRadialGradient(w / 2, h * 0.7, 2, w / 2, h * 0.5, h * 0.55);
      grd.addColorStop(0, 'rgba(255,236,170,.75)');
      grd.addColorStop(1, 'rgba(255,236,170,0)');
      g.fillStyle = grd; g.fillRect(0, 0, w, h);
    });
    this.beam = new THREE.Mesh(new THREE.PlaneGeometry(9, 22), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    this.beam.rotation.order = 'YXZ';
    this.root.add(this.beam);
  }

  // ---- every frame -----------------------------------------------------------------------------------------------------

  update(dt, time, camera) {
    const trip = this.trip;
    const s = trip.p.s;
    this.time += dt;
    const now = this.time;
    windUniform.value = now * (trip.level.wind ? 1.8 + Math.abs(trip.gust) : 1);
    // chunks
    const first = Math.floor((s - 40) / CHUNK);
    const last = first + (this.lite ? 7 : 9);
    let made = 0;
    for (let i = first; i <= last; i++) {
      if (this.chunks.has(i)) continue;
      if (made > 1 && this.chunks.size > 4) break; // spread the work over frames
      const g = this._buildChunk(i);
      this.chunks.set(i, g);
      this.root.add(g);
      made++;
    }
    for (const [i, g] of this.chunks) if (i < first || i > last) { this._dropChunk(g); this.chunks.delete(i); }

    const near = (d) => d > -30 && d < 240;
    for (const b of this.bays) {
      const st = b.st;
      if (b.s !== st.s) { b.s = st.s; this._place(b.g, st.s, 0); }
      b.g.visible = st.s - s > -40 && st.s - s < 260;
      if (!b.g.visible) continue;
      const boarding = trip.hold > 0 && trip.holdStop === st.id;
      b.pad.visible = b.beam.visible = !st.done;
      b.beam.material.opacity = 0.12 + Math.sin(now * 4) * 0.06;
      b.sign.visible = !st.done;
      b.sign.position.y = (st.kind === 'friend' ? 3.4 : 3.2) + Math.sin(now * 3) * 0.2;
      const arm = b.who.userData.arm;
      if (arm) arm.rotation.z = st.done ? 0.2 : Math.sin(now * 8) * 0.55 + 0.3;
      if (st.kind === 'friend') {
        if (boarding) {
          const k = Math.min(1, (2.6 - trip.hold) / 1.5);
          b.who.position.set(b.home.x + (st.side * 2.6 - b.home.x) * k, Math.abs(Math.sin(k * Math.PI * 3)) * 0.8, b.home.z);
          b.who.visible = k < 0.98;
        } else {
          b.who.visible = !st.done;
          b.who.position.set(b.home.x, st.done ? 0 : Math.abs(Math.sin(now * 5)) * 0.18, b.home.z);
        }
      } else b.who.position.y = st.done ? Math.abs(Math.sin(now * 6)) * 0.35 : Math.abs(Math.sin(now * 3)) * 0.1;
    }
    for (const { c, a } of this.beasts) {
      a.visible = c.s - s > -30 && c.s - s < 120;
      if (!a.visible) continue;
      const k = Math.min(1, c.t);
      const x = c.from * 9.5 - c.from * 19 * k;
      const moving = c.started && c.t < 1;
      this._place(a, c.s, x, moving ? Math.abs(Math.sin(now * 9)) * 0.08 : 0);
      a.rotation.y = moving || c.done ? (c.from > 0 ? -Math.PI / 2 : Math.PI / 2) : (c.from > 0 ? -0.7 : 0.7);
      (a.userData.parts || []).forEach((p, i) => { p.rotation.z = moving ? Math.sin(now * 9 + i * 1.4) * 0.1 : 0; });
    }
    const ready = trip.photoReady;
    for (const v of this.views) {
      const p = v.p;
      const d = p.s - s;
      v.g.visible = near(d);
      v.mark.visible = !p.taken && near(d) && d > 0;
      if (!v.g.visible) continue;
      const x = v.side * (EDGE + v.off);
      let y = v.y;
      if (p.subject === 'dolphin') {
        const ph = ((now * 0.55 + v.phase) % 1);
        y = WATER_Y - 1.4 + Math.sin(ph * Math.PI) * 4.4;
        v.obj.rotation.z = Math.cos(ph * Math.PI) * 0.9;
        v.obj.rotation.y = Math.PI / 2 + 0.6 * v.side;
      } else if (p.subject === 'kite') { y += Math.sin(now * 1.7 + v.phase) * 0.7; v.obj.rotation.z = Math.sin(now * 2.3 + v.phase) * 0.2; }
      else if (p.subject === 'balloon') y += Math.sin(now * 0.7 + v.phase) * 0.8;
      else if (p.subject === 'sailboat' || p.subject === 'felucca') { y += Math.sin(now * 1.4) * 0.12; v.obj.rotation.z = Math.sin(now * 1.1) * 0.06; v.obj.rotation.y = 0.6 * -v.side; }
      if (v.obj.userData.wheel) v.obj.userData.wheel.rotation.z = -now * 0.8;
      const ground = p.subject === 'lighthouse' || p.subject === 'castle' || p.subject === 'camel' || p.subject === 'fort' || p.subject === 'oasis' || p.subject === 'flamingo' || p.subject === 'waterwheel';
      if (ground && v.y === 0) y = this._groundAt(v.side, p.s, v.off) - this.Y(p.s);
      // water things stay on the water however high the road climbs
      if (v.y === WATER_Y) v.g.position.set(this.X(p.s) + x, y, -p.s); else this._place(v.g, p.s, x, y);
      const top = p.subject === 'moon' ? 8.5 : p.subject === 'lighthouse' ? 14.5 : p.subject === 'balloon' ? 3.4 : p.subject === 'kite' ? 2.2 : p.subject === 'camel' ? 4.4 : p.subject === 'castle' ? 5.4 : p.subject === 'sailboat' || p.subject === 'felucca' ? 6.8 : 5.4;
      const isReady = ready === p;
      v.mark.position.set(v.g.position.x, (p.subject === 'dolphin' ? 3.4 : v.g.position.y + top) + Math.sin(now * 4) * 0.2, v.g.position.z);
      v.mark.scale.setScalar(isReady ? 2.9 + Math.sin(now * 9) * 0.35 : 1.9);
    }
    for (const q of this.people) {
      const d = q.gr.s - s;
      q.v.visible = near(d);
      q.bubble.visible = near(d) && !q.gr.done;
      if (!q.v.visible) continue;
      q.v.userData.arm.rotation.z = q.gr.done ? Math.sin(now * 12) * 0.7 : Math.sin(now * 5 + q.gr.s) * 0.35;
      q.v.position.y = q.y + (q.cheer > 0 ? Math.abs(Math.sin(now * 10)) * 0.6 : 0);
      q.cheer = Math.max(0, q.cheer - dt);
    }
    for (const { f, boat } of this.boats) {
      const sail = trip.ferry && trip.ferry.from === f.s;
      const at = sail ? s : f.done ? f.s + FERRY_LEN : f.s + 7.6;
      this._place(boat, at, 0, Math.sin(now * 2) * (sail ? 0.06 : 0.02) - 0.03);
      boat.rotation.z = sail ? Math.sin(now * 1.3) * 0.012 : 0;
      boat.visible = f.s - s < 260 && f.s + FERRY_LEN - s > -40;
    }
    for (const { b, leaves, boat } of this.bridges) {
      const o = b.open;
      const up = b.done ? 0 : Math.max(0, Math.min(1, o / 1.5)) * Math.max(0, Math.min(1, (7.5 - o) / 1.5));
      for (const l of leaves) l.hinge.rotation.x = l.dir * up * 1.15;
      boat.visible = b.s - s < 200 && b.s - s > -30;
      const k = b.done ? 1 : Math.min(1, o / 7);
      boat.position.set(this.X(b.s) - 16 + k * 34, WATER_Y, -b.s);
    }
    this._place(this.arch, trip.goal, 0);
    this.arch.visible = trip.goal - s < 300;
    // luggage on the road
    for (const k of trip.dropped) {
      if (this.fallen.has(k)) continue;
      const kit = new Kit();
      M.item(kit, trip.level.cargo.icon);
      const m = kit.mesh(this.solid);
      m.scale.setScalar(1.4);
      this._place(m, k.s, k.x);
      const mark = signSprite('⬇️', '#ffd23a', 1.2);
      mark.position.y = 1.2;
      m.add(mark);
      this.root.add(m);
      this.fallen.set(k, m);
    }
    for (const [k, m] of this.fallen) {
      if (!trip.dropped.includes(k)) { this.root.remove(m); this.fallen.delete(k); } else m.rotation.y = now * 2;
    }
    // coins
    const D = this._d;
    let n = 0;
    for (const c of trip.coinsOnRoad) {
      if (c.taken || c.s < s - 6 || c.s > s + 190 || n >= 90) continue;
      D.position.set(this.X(c.s) + c.x, this.Y(c.s) + 0.95 + Math.sin(now * 4 + c.s) * 0.12, -c.s);
      D.rotation.set(0, now * 3 + c.s * 0.2, 0);
      D.updateMatrix();
      this.coinMesh.setMatrixAt(n++, D.matrix);
    }
    this.coinMesh.count = n;
    this.coinMesh.instanceMatrix.needsUpdate = true;

    this.roadTex.offset.y = 0;
    if (this.waterU) this.waterU.time.value = now;
    if (camera) {
      this.sky.follow(camera);
      this.far.position.set(camera.position.x, 0, camera.position.z);
      if (this.water) this.water.position.set(camera.position.x, WATER_Y, camera.position.z - 300);
      if (this.rain) {
        this.rain.position.set(camera.position.x, camera.position.y - 12, camera.position.z - 18);
        const p = this.rain.geometry.attributes.position;
        for (let i = 0; i < p.count; i += 2) {
          let y = p.getY(i) - dt * 26;
          if (y < 0) y += 24;
          p.setY(i, y); p.setY(i + 1, y + 0.9);
        }
        p.needsUpdate = true;
      }
      if (this.motes) {
        const p = this.motes.geometry.attributes.position;
        const wind = this.motes.userData.kind === 'wind';
        this.motes.position.set(camera.position.x, this.Y(s), -Math.floor(s / 60) * 60 - 20);
        for (let i = 0; i < p.count; i++) {
          if (wind) {
            let x = p.getX(i) + dt * (6 + trip.gust * 16) * (0.5 + (i % 5) / 5);
            if (x > 22) x -= 44; if (x < -22) x += 44;
            p.setX(i, x);
          } else {
            p.setX(i, p.getX(i) + Math.sin(now * 1.5 + i) * dt * 0.5);
            p.setY(i, p.getY(i) + Math.cos(now * 2 + i * 2) * dt * 0.4);
          }
        }
        p.needsUpdate = true;
      }
    }
  }

  /** after the van is placed: its light and the shadow box go with it */
  follow(pos, heading) {
    this.sun.follow(pos.x, pos.z);
    this.sun.position.y += pos.y;
    this.sun.target.position.y = pos.y;
    if (this.beam) {
      this.beam.rotation.set(-Math.PI / 2, heading, 0);
      const ahead = 14;
      const s = this.trip.p.s;
      this.beam.position.set(pos.x - Math.sin(heading) * ahead, this.Y(s + ahead) + 0.18, pos.z - ahead);
      this.beam.rotation.x = -Math.PI / 2 + Math.atan((this.Y(s + ahead + 6) - this.Y(s + ahead - 6)) / 12);
      this.beam.visible = !this.trip.ferry;
    }
  }

  greet(id) { const q = this.people.find((p) => p.gr.id === id); if (q) q.cheer = 2.5; return q?.v.position; }

  dispose() {
    this.scene.remove(this.root);
    this.root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const m = o.material;
      if (m && !m.userData.shared) { if (m.map && ![...signCache.values()].includes(m.map)) m.map.dispose(); m.dispose(); }
    });
    for (const m of [this.solid, this.glow, this.ground, this.roadMat]) m.dispose();
    this.roadTex.dispose();
    this.env.dispose();
    this.scene.environment = null;
  }
}

export { SUBJECTS };
