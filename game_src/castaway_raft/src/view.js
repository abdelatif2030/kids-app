// view.js: the raft seen in 3D (owner 2026-12-30, the island film he sent): a moving sea with foam, lush islands with
// palms, sand and a wrecked boat, a log raft that grows, and an animated child on it. The rules stay flat (0..1 across the
// screen): every point is found by casting a ray from the camera to the sea, so what the child taps is exactly what
// the hook reaches. Everything is made in code; the children are the ones already bundled for Cloud Dash.
import * as THREE from 'three';
import { box, cyl, ball, cone, group, mat, palm, hash } from '../../cozy_kit/diorama.js';
import { Child } from '../../cozy_kit/people3d.js';
import { makeSkyDome, makeCine, envFromSky } from '../../cozy_kit/cine.js';
import { mesaGeometry, rockGeometry, strata } from '../../cozy_kit/surfaces.js';

const PITCH = 0.43; // a low chase camera: the sea runs to a real horizon
const FOV = 46;

// Six layers, as in the «six prompts apart» films the owner asked for: 1 noise cliffs, 2 wood and cloth materials,
// 3 a wave shader, 4 a scattering sky with a low sun and haze, 5 clouds and spray, 6 glow and film grading.
const SEA_V = `
uniform float uT, uDrift, uStorm; varying vec3 vW; varying vec3 vN; varying float vH;
void wave(vec2 p, vec2 d, float f, float a, float s, inout float h, inout vec2 g){
  float ph = dot(p, d) * f + uT * s; h += sin(ph) * a; g += d * f * a * cos(ph); }
void main(){
  vec4 w = modelMatrix*vec4(position,1.0);
  vec2 p = w.xz - vec2(0.0, uDrift);
  float h = 0.0; vec2 g = vec2(0.0);
  float k = 1.0 + uStorm * 1.4;
  wave(p, vec2(0.35, 0.94), 0.75, 0.075*k, 1.3, h, g);
  wave(p, vec2(-0.72, 0.69), 1.25, 0.04*k, 1.7, h, g);
  wave(p, vec2(0.96, 0.28), 2.1, 0.022*k, 2.4, h, g);
  wave(p, vec2(-0.2, 0.98), 3.6, 0.011*k, 3.1, h, g);
  w.y += h - 0.06; vH = h / (0.148*k); vN = normalize(vec3(-g.x, 1.0, -g.y)); vW = w.xyz;
  gl_Position = projectionMatrix*viewMatrix*w; }`;
const SEA_F = `
uniform float uT, uDrift, uStorm; uniform vec3 uTop, uDeep, uSkyLow, uSkyHigh, uSun, uSunDir; varying vec3 vW; varying vec3 vN; varying float vH;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec2 p = vW.xz - vec2(0.0, uDrift);
  // small ripples on top of the big waves
  float e = 0.06;
  vec2 q = p*2.6 + vec2(uT*0.5, uT*0.35), q2 = p*5.3 - vec2(uT*0.6, uT*0.2);
  float r0 = n(q) + n(q2)*0.5;
  vec3 N = normalize(vN + vec3(r0 - n(q+vec2(e*2.6,0.0)) - n(q2+vec2(e*5.3,0.0))*0.5, 0.0, r0 - n(q+vec2(0.0,e*2.6)) - n(q2+vec2(0.0,e*5.3))*0.5) * 1.3);
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 4.0);
  vec3 col = mix(uDeep, uTop, clamp(0.45 + vH*0.5 + n(p*0.28 + uT*0.05)*0.35 - 0.2, 0.0, 1.0));
  // light through the wave tops
  col += uTop * vec3(0.5, 1.0, 0.85) * pow(clamp(vH, 0.0, 1.0), 2.0) * 0.35 * (1.0 - uStorm*0.6);
  vec3 R = reflect(-V, N);
  vec3 sky = mix(uSkyLow, uSkyHigh, clamp(R.y*2.2, 0.0, 1.0));
  col = mix(col, sky, clamp(0.08 + fres*0.85, 0.0, 0.9));
  // the sun's glitter road
  float s = max(dot(R, uSunDir), 0.0);
  col += uSun * (pow(s, 260.0)*3.2 + pow(s, 28.0)*0.28) * (1.0 - uStorm*0.85);
  float foam = smoothstep(0.62, 0.98, vH*0.65 + n(p*3.0 + uT*0.4)*0.45) * (0.35 + uStorm*0.5);
  col = mix(col, vec3(0.95,0.98,1.0), foam);
  // haze towards the horizon
  float d = length(vW.xz - cameraPosition.xz);
  col = mix(col, uSkyLow, smoothstep(14.0, 75.0, d));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

// the sky of each stop: a bright morning, a gold afternoon, a red sunset, then the next day; storms are slate
const SKIES = [
  { top: '#2a58a8', mid: '#e89a68', horizon: '#ffd08a', sun: '#ffc25a', sunX: 0.1, sunY: 0.085, cloudColor: '#ffe2c0', clouds: 0.9 },
  { top: '#0f4fa8', mid: '#3f94dc', horizon: '#a6d6f4', sun: '#fff0b8', sunX: -0.2, sunY: 0.13, cloudColor: '#ffffff', clouds: 0.8 },
  { top: '#3a3478', mid: '#e0688a', horizon: '#ffb46a', sun: '#ffa24a', sunX: -0.12, sunY: 0.075, cloudColor: '#ffc0a8', clouds: 1.0 },
];
const STORM_SKY = { top: '#2a3848', mid: '#546678', horizon: '#93a4b4', sun: '#9fb0c0', sunX: 0.2, sunY: 0.2, cloudColor: '#aab8c6', clouds: 1.0 };
export const HORIZON = 0.3; // sea positions 0..1 start this far down the screen; the sky is above
const mapY = (y) => HORIZON + y * (1 - HORIZON);

const grain = (base, dark) => {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256;
  const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 64, 256);
  g.strokeStyle = dark;
  for (let i = 0; i < 46; i++) { g.globalAlpha = 0.18 + hash(i) * 0.4; g.lineWidth = 0.6 + hash(i + 3) * 2.4; const x = hash(i + 7) * 64; g.beginPath(); g.moveTo(x, -4); g.bezierCurveTo(x + 5, 80, x - 6, 170, x + 2, 260); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const soft = () => {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
};

export function makeRaftView(host, before, { base = './', girl = false, lite = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: !lite, powerPreference: 'high-performance' });
  const cv = renderer.domElement;
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  host.insertBefore(cv, before);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = !lite;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 4000);
  const cine = makeCine(renderer, { lite, strength: 0.3, threshold: 1.3, exposure: 0.9, saturation: 1.22, vignette: 0.24, rays: 0.25 });
  const hemi = new THREE.HemisphereLight(0xdff2ff, 0x2a6a80, 1.5);
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.0);
  sun.position.set(-6, 12, 5);
  sun.castShadow = !lite;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 12, bottom: -9 });
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(hemi, sun);

  const uni = { uT: { value: 0 }, uDrift: { value: 0 }, uStorm: { value: 0 }, uTop: { value: new THREE.Color('#2a9ae0') }, uDeep: { value: new THREE.Color('#1a5eb8') }, uSkyLow: { value: new THREE.Color() }, uSkyHigh: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 0.1, -1) } };
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(170, 170, lite ? 130 : 260, lite ? 130 : 260), new THREE.ShaderMaterial({ uniforms: uni, vertexShader: SEA_V, fragmentShader: SEA_F }));
  sea.rotation.x = -Math.PI / 2;
  scene.add(sea);
  // shadows fall on a clear sheet above the sea (the sea's own shader ignores lights)
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.22 }));
  catcher.rotation.x = -Math.PI / 2; catcher.position.y = 0.004; catcher.receiveShadow = true;
  scene.add(catcher);
  // the sky for this stop (rebuilt when it changes), far noise cliffs on both sides and soft clouds
  let sky = null; let skyKey = ''; let env = null;
  const setSky = (i, storm) => {
    const L = storm ? STORM_SKY : SKIES[i % SKIES.length];
    const look = { ...L, sunDir: [L.sunX, L.sunY, -1] };
    if (sky) { scene.remove(sky); sky.geometry.dispose(); sky.material.dispose(); env?.dispose?.(); }
    sky = makeSkyDome(look); scene.add(sky);
    env = envFromSky(renderer, look, 0x1a6a8a); scene.environment = env?.texture ?? env;
    scene.environmentIntensity = 0.35;
    uni.uSkyLow.value.set(L.horizon); uni.uSkyHigh.value.set(L.mid); uni.uSun.value.set(L.sun); uni.uSunDir.value.set(L.sunX, L.sunY, -1).normalize();
    sun.color.set(L.sun).lerp(new THREE.Color(0xffffff), 0.45);
    scene.fog = new THREE.Fog(new THREE.Color(L.horizon), 32, 120);
    cliffMat.color.set(storm ? 0x7a8490 : 0xffffff);
  };
  const rockTex = strata(0xd9b48c, 0x7c5844);
  rockTex.map.repeat.set(3, 1.4); rockTex.normalMap.repeat.set(3, 1.4);
  const cliffMat = new THREE.MeshStandardMaterial({ map: rockTex.map, normalMap: rockTex.normalMap, roughness: 0.95 });
  const green = mat(0x4f9a48, { rough: 1 });
  const cliffs = [];
  for (let i = 0; i < (lite ? 8 : 14); i++) {
    const g = group(scene);
    const h = 1.8 + hash(i * 5 + 1) * 4.2; const r = 1.1 + hash(i * 7 + 2) * 1.5;
    for (let k = 0; k < 2; k++) {
      const geo = mesaGeometry(i * 3 + k, { segs: 30, rings: 14, taper: 0.4, rough: 0.55 });
      const m = new THREE.Mesh(geo, cliffMat);
      const sk = k ? 0.6 : 1;
      m.scale.set(r * sk, h * sk, r * sk); m.position.set(k ? r * 0.9 : 0, -0.2, k ? r * 0.4 : 0); g.add(m);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(r * sk * 0.62, 14, 8), green);
      cap.scale.y = 0.35; cap.position.set(m.position.x, h * sk - 0.25, m.position.z); g.add(cap);
    }
    g.userData = { side: i % 2 ? 1 : -1, k: Math.floor(i / 2) / (lite ? 4 : 7) };
    cliffs.push(g);
  }

  const dot = soft();
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false });
  const ring = (parent, r, w, sx = 1, sz = 1) => {
    const m = new THREE.Mesh(new THREE.RingGeometry(r, r + w, 40), foamMat);
    m.rotation.x = -Math.PI / 2; m.position.y = 0.012; m.scale.set(sx, sz, 1);
    parent.add(m);
    return m;
  };

  // ------------------------------------------------------------- where screen points are on the sea
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2(); const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const at = (nx, ny, out = new THREE.Vector3()) => {
    ray.setFromCamera(ndc.set(nx * 2 - 1, 1 - mapY(ny) * 2), camera);
    ray.ray.intersectPlane(plane, out);
    return out;
  };
  const tmp = new THREE.Vector3();
  const screen = (x, y, z) => { tmp.set(x, y, z).project(camera); return [(tmp.x + 1) / 2, (1 - tmp.y) / 2]; };

  let W = 1; let H = 1; let focus = 0.6;
  const frameCamera = (w, h, dpr, fy) => {
    W = w; H = h; focus = fy;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    // one world unit is one raft tile: the same share of the screen the flat drawing gave it
    const tile = Math.min(w, h) * (h > w ? 0.17 : 0.15);
    const d = h / 2 / Math.tan((FOV * Math.PI) / 360) / tile;
    camera.aspect = w / h;
    camera.position.set(0, Math.sin(PITCH) * d, Math.cos(PITCH) * d);
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(w, h, 0, (0.5 - mapY(fy)) * h, w, h);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  };

  // ------------------------------------------------------------- the raft
  const wood = [['#b9793a', '#5a3410'], ['#a86a30', '#4a2a0c'], ['#c48a46', '#6a4018'], ['#9c622c', '#40240a']].map(([a, b]) => new THREE.MeshStandardMaterial({ map: grain(a, b), roughness: 0.72 }));
  const raft = group(scene);
  const CELLS = [[1, 1], [0, 1], [1, 2], [0, 2], [1, 0], [0, 0], [2, 1], [2, 2], [2, 0]];
  const tiles = CELLS.map(([cx, cz], i) => {
    const t = group(raft, cx - 1.5, 0, cz - 1.5);
    for (let k = 0; k < 4; k++) {
      const log = cyl(t, 0.125, 0.125, 0.99, [0xb9793a, 0xa86a30, 0xc48a46, 0x9c622c][(k + i) % 4], -0.375 + k * 0.25, 0.07, 0, undefined, 14);
      log.material = wood[(k + i) % 4];
      log.rotation.x = Math.PI / 2;
      for (const s of [-1, 1]) { const end = cyl(t, 0.09, 0.09, 0.01, 0xe6b878, -0.375 + k * 0.25, 0.07, s * 0.5, undefined, 10); end.rotation.x = Math.PI / 2; }
    }
    for (const z of [-0.28, 0.28]) box(t, 1.0, 0.05, 0.08, 0xe8d8a0, 0, 0.19, z);
    return t;
  });
  const raftFoam = ring(raft, 1.45, 0.16, 1, 1.05);
  raftFoam.position.set(-0.2, 0.012, -0.2);
  // sail
  const sail = group(raft, -1.25, 0.2, -0.25);
  cyl(sail, 0.05, 0.07, 2.3, 0x6a4424, 0, 1.15, 0);
  const sailGeo = new THREE.PlaneGeometry(1.25, 1.45, 12, 1);
  const cloth = new THREE.Mesh(sailGeo, mat(0xf6ecd4, { side: true, rough: 0.9 }));
  cloth.position.set(0.66, 1.35, 0); cloth.castShadow = true; sail.add(cloth);
  const patch = new THREE.Mesh(new THREE.CircleGeometry(0.24, 20), mat(0xe2503c, { side: true }));
  patch.position.set(0.62, 1.42, 0.2); sail.add(patch);
  for (const y of [0.6, 2.1]) { const boom = cyl(sail, 0.035, 0.035, 1.35, 0x6a4424, 0.65, y, 0); boom.rotation.z = Math.PI / 2; }
  const flag = box(sail, 0.34, 0.2, 0.02, 0xd8352a, 0.18, 2.3, 0);
  // fishing spot
  const rod = group(raft, 1.35, 0.2, 0.25);
  const stick = cyl(rod, 0.025, 0.04, 1.3, 0x7a5030, 0.35, 0.45, 0); stick.rotation.z = -0.85;
  const fishLine = cyl(rod, 0.006, 0.006, 0.9, 0xffffff, 0.85, 0.42, 0);
  const bob = ball(rod, 0.09, 0xe2402c, 0.85, -0.14, 0);
  ring(rod, 0.14, 0.05).position.set(0.85, -0.18, 0);
  box(rod, 0.3, 0.2, 0.3, 0x8a5a30, -0.1, 0.1, 0.4);
  ball(rod, 0.1, 0x8fb8d8, -0.1, 0.22, 0.4).scale.set(1.5, 0.5, 0.8);
  // hut
  const hut = group(raft, 0.45, 0.2, -1.2);
  box(hut, 0.95, 0.62, 0.7, 0xd8a860, 0, 0.31, 0);
  for (let k = -2; k <= 2; k++) box(hut, 0.04, 0.62, 0.02, 0x9a6a34, k * 0.2, 0.31, 0.36);
  box(hut, 0.28, 0.42, 0.03, 0x5a3a1a, 0, 0.21, 0.37);
  const roof = cone(hut, 0.82, 0.55, 0xc9a44c, 0, 0.88, 0, 4); roof.rotation.y = Math.PI / 4; roof.scale.z = 0.8;
  cyl(hut, 0.03, 0.03, 0.2, 0x6a4424, 0, 1.22, 0);
  const lamp = ball(hut, 0.08, 0xffd060, 0.45, 0.62, 0.42, { glow: 0.9 });
  // the child
  const kid = new Child(raft, { base, girl, height: 1.25, coat: girl ? 0xe86a9a : 0xe2503c });
  kid.g.position.set(0.05, 0.2, 0.05);
  // wake: foam left behind as the raft sails up the screen
  const WAKE = lite ? 18 : 40;
  const wake = Array.from({ length: WAKE }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, transparent: true, opacity: 0, depthWrite: false }));
    s.userData = { k: i / WAKE, side: i % 2 ? 1 : -1 };
    scene.add(s);
    return s;
  });

  // ------------------------------------------------------------- things floating by
  const makers = {
    plank: (g) => { const l = cyl(g, 0.11, 0.11, 0.85, 0xc8924a, 0, 0.08, 0); l.rotation.z = Math.PI / 2; for (const s of [-1, 1]) { const e = cyl(g, 0.085, 0.085, 0.01, 0xf0c890, s * 0.43, 0.08, 0); e.rotation.z = Math.PI / 2; } const l2 = cyl(g, 0.07, 0.07, 0.5, 0xa86a30, 0.1, 0.07, 0.2); l2.rotation.z = Math.PI / 2; },
    barrel: (g) => { const b = group(g, 0, 0.18, 0); cyl(b, 0.24, 0.24, 0.56, 0x9a5a2a, 0, 0, 0); cyl(b, 0.29, 0.29, 0.24, 0xaa6832, 0, 0, 0); for (const y of [-0.2, 0.2]) cyl(b, 0.27, 0.27, 0.05, 0x4a4a52, 0, y, 0, { metal: 0.6, rough: 0.4 }); cyl(b, 0.21, 0.21, 0.02, 0xc88a4a, 0, 0.285, 0); b.rotation.z = 0.5; },
    crate: (g) => { const c = group(g, 0, 0.18, 0); box(c, 0.5, 0.5, 0.5, 0xc08840, 0, 0, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) box(c, 0.09, 0.54, 0.09, 0x7a4a1a, x * 0.23, 0, z * 0.23); for (const x of [-1, 1]) { box(c, 0.09, 0.06, 0.54, 0x7a4a1a, x * 0.23, 0.25, 0); box(c, 0.54, 0.06, 0.09, 0x7a4a1a, 0, 0.25, x * 0.23); } const d = box(c, 0.62, 0.03, 0.08, 0x8a5a24, 0, 0.27, 0); d.rotation.y = Math.PI / 4; },
    starfish: (g) => {
      const s = new THREE.Shape();
      for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5; const r = k % 2 ? 0.14 : 0.36; s[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04 }), mat(0xff7aa6, { rough: 0.6 }));
      m.rotation.x = -Math.PI / 2; m.position.y = 0.05; m.castShadow = true; g.add(m);
      for (const x of [-0.07, 0.07]) ball(g, 0.035, 0x3a1a2a, x, 0.17, 0.02);
    },
    bottle: (g) => {
      const b = group(g, 0, 0.15, 0);
      cyl(b, 0.14, 0.14, 0.36, 0x6ad88a, 0, 0, 0, { alpha: 0.82, rough: 0.1, metal: 0.3 });
      cyl(b, 0.05, 0.09, 0.16, 0x6ad88a, 0, 0.26, 0, { alpha: 0.82, rough: 0.1 });
      cyl(b, 0.055, 0.055, 0.07, 0xc8924a, 0, 0.37, 0);
      cyl(b, 0.07, 0.07, 0.2, 0xfff0c0, 0, -0.02, 0);
      b.rotation.z = 0.7;
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0xffd23a, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.scale.setScalar(1.3); glow.position.y = 0.2; g.add(glow); g.userData.glow = glow;
    },
  };
  const floaters = new Map();
  const floater = (kind) => {
    const g = group(scene);
    (makers[kind] || makers.plank)(g);
    ring(g, 0.42, 0.06, 1.15, 0.85);
    g.scale.setScalar(1.12);
    return g;
  };

  // ------------------------------------------------------------- the shark
  const shark = group(scene);
  const body = ball(shark, 0.5, 0x4a5e7c, 0, -0.1, 0); body.scale.set(1.5, 0.42, 0.62);
  const finShape = new THREE.Shape(); finShape.moveTo(-0.28, 0); finShape.quadraticCurveTo(0, 0.62, 0.26, 0.7); finShape.quadraticCurveTo(0.14, 0.3, 0.3, 0);
  const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finShape, { depth: 0.06, bevelEnabled: false }), mat(0x3c4e6c));
  fin.position.set(-0.05, 0.02, -0.03); fin.castShadow = true; shark.add(fin);
  const tailFin = new THREE.Mesh(fin.geometry, fin.material); tailFin.scale.set(0.6, 0.55, 1); tailFin.position.set(-0.85, -0.02, -0.03); shark.add(tailFin);
  const jaw = group(shark, 0.72, 0.04, 0);
  for (let k = -2; k <= 2; k++) cone(jaw, 0.035, 0.1, 0xffffff, -Math.abs(k) * 0.03, 0.06, k * 0.09, 6);
  for (const z of [-0.2, 0.2]) { ball(shark, 0.06, 0xffffff, 0.55, 0.08, z); ball(shark, 0.03, 0x101010, 0.6, 0.09, z * 1.08); }
  ring(shark, 0.75, 0.07, 1.2, 0.75);

  // ------------------------------------------------------------- islands
  const sandMat = mat(0xf2d490, { rough: 1 });
  const lagoon = new THREE.MeshBasicMaterial({ color: 0x66f0dc, transparent: true, opacity: 0.55, depthWrite: false });
  /** A round island of radius r: lagoon, foam, beach, grassy top, palms, bushes, rocks and what its kind adds. */
  function island(kind, r, seed = 1, full = true) {
    const g = new THREE.Group();
    const blob = (radius, y, material, wobble) => {
      const s = new THREE.Shape();
      for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2; const k = radius * (1 + Math.sin(a * 3 + seed) * wobble + Math.sin(a * 5 + seed * 2) * wobble * 0.6); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * k, Math.sin(a) * k); }
      const m = new THREE.Mesh(new THREE.ShapeGeometry(s), material);
      m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; g.add(m);
      return m;
    };
    blob(r * 1.32, 0.008, lagoon, 0.07);
    blob(r * 1.1, 0.016, foamMat, 0.07);
    const rock = kind === 'rock';
    blob(r, 0.05, rock ? mat(0xb0a294, { rough: 1 }) : sandMat, 0.07);
    blob(r * 0.72, 0.11, mat(rock ? 0x8a8478 : 0x58b04a, { rough: 1 }), 0.1);
    blob(r * 0.46, 0.17, mat(rock ? 0x9a948a : 0x74c455, { rough: 1 }), 0.14);
    const n = full ? 9 : 3;
    for (let i = 0; i < n; i++) {
      const a = hash(seed + i * 3) * Math.PI * 2; const d = r * (0.12 + hash(seed + i * 7) * 0.56);
      if (!rock || i % 3 === 0) palm(g, Math.cos(a) * d, Math.sin(a) * d * 0.8, (full ? 0.34 : 0.24) + hash(seed + i) * 0.14, seed + i);
    }
    for (let i = 0; i < n * 2; i++) {
      const a = hash(seed + i * 11) * Math.PI * 2; const d = r * (0.15 + hash(seed + i * 13) * 0.6);
      const b = ball(g, 0.2 + hash(i + seed) * 0.16, [0x2f8a3a, 0x46a43e, 0x62b84a][i % 3], Math.cos(a) * d, 0.2, Math.sin(a) * d);
      b.scale.y = 0.65;
      if (i % 4 === 0) ball(g, 0.07, [0xff5a7a, 0xffd23a, 0xffffff][i % 3], b.position.x, 0.42, b.position.z);
    }
    for (let i = 0; i < (rock ? 16 : 5); i++) {
      const a = hash(seed + i * 17) * Math.PI * 2; const d = r * (rock ? 0.2 + hash(i) * 0.8 : 0.95);
      const s = 0.16 + hash(seed + i * 19) * (rock ? 0.55 : 0.2);
      const st = new THREE.Mesh(rockGeometry(seed + i, 3), cliffMat);
      st.scale.setScalar(s * 1.25);
      st.position.set(Math.cos(a) * d, s * 0.5, Math.sin(a) * d); st.rotation.set(a, a * 2, 0); st.castShadow = true; g.add(st);
    }
    if (!full) return g;
    if (kind === 'coral') for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const c = group(g, Math.cos(a) * r * 1.2, 0, Math.sin(a) * r * 1.2); for (let k = 0; k < 4; k++) { const br = cyl(c, 0.03, 0.06, 0.34, [0xff6a8a, 0xffa24a, 0xc86ae0, 0xff4a5a][i % 4], (k - 1.5) * 0.09, 0.12, (k % 2) * 0.08); br.rotation.z = (k - 1.5) * 0.35; } }
    // the wrecked boat on the beach and the treasure mark
    const wreck = group(g, r * 0.66, 0.1, r * 0.55);
    const hull = ball(wreck, 0.55, 0x6a4424, 0, 0.05, 0); hull.scale.set(1.7, 0.45, 0.62);
    for (let k = -3; k <= 3; k++) box(wreck, 0.07, 0.36 - Math.abs(k) * 0.04, 0.66, 0x8a5a30, k * 0.24, 0.3, 0);
    const mast = cyl(wreck, 0.04, 0.05, 1.3, 0x5a3a1a, 0.2, 0.75, 0); mast.rotation.z = 0.45;
    box(wreck, 0.5, 0.34, 0.02, 0xe8dcc0, -0.12, 1.0, 0);
    wreck.rotation.set(0, -0.6, 0.22);
    for (const s of [-1, 1]) { const x = box(g, 0.75, 0.04, 0.14, 0xd8352a, 0, 0.23, r * 0.3); x.rotation.y = s * Math.PI / 4; }
    if (kind === 'gold') {
      const chest = group(g, -r * 0.3, 0.18, r * 0.42);
      box(chest, 0.6, 0.34, 0.4, 0x8a4a22, 0, 0.17, 0); box(chest, 0.64, 0.07, 0.44, 0xe8b83a, 0, 0.36, 0, { metal: 0.7, rough: 0.3 });
      for (let i = 0; i < 9; i++) ball(chest, 0.08, 0xffd23a, (hash(i) - 0.5) * 0.4, 0.42 + hash(i + 2) * 0.08, (hash(i + 5) - 0.5) * 0.24, { metal: 0.8, rough: 0.25 });
    }
    return g;
  }
  let goal = null; let goalKey = '';
  const islets = [];
  const buildIslets = (seed) => {
    for (const i of islets.splice(0)) scene.remove(i);
    for (let k = 0; k < 4; k++) {
      const i = island(k === 2 ? 'rock' : 'palm', 0.9 + hash(seed + k) * 0.5, seed * 7 + k, false);
      i.userData = { side: k % 2 ? 1 : 0, k: k / 4 };
      scene.add(i); islets.push(i);
    }
  };

  // ------------------------------------------------------------- hook, gulls, fish, dolphin, rain
  const rope = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 16 }, () => new THREE.Vector3())), new THREE.LineBasicMaterial({ color: 0xfff0c8 }));
  rope.frustumCulled = false; scene.add(rope);
  const hook = group(scene);
  const bend = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 8, 18, Math.PI * 1.5), mat(0xd8dde4, { metal: 0.8, rough: 0.3 })); bend.position.y = 0.1; hook.add(bend);
  cyl(hook, 0.03, 0.03, 0.2, 0xd8dde4, 0.12, 0.2, 0, { metal: 0.8, rough: 0.3 });
  const splash = ring(scene, 0.2, 0.05); splash.material = foamMat.clone();
  const gulls = [0, 1, 2].map((i) => {
    const g = group(scene);
    ball(g, 0.12, 0xffffff, 0, 0, 0).scale.set(0.8, 0.7, 1.7);
    const wings = [-1, 1].map((s) => { const w = group(g); box(w, 0.42, 0.02, 0.14, 0xf4f4f4, s * 0.24, 0, 0); box(w, 0.14, 0.022, 0.1, 0x5a6068, s * 0.5, 0, 0); return w; });
    g.userData = { wings, i };
    return g;
  });
  const shadowFish = Array.from({ length: 9 }, (_, i) => {
    const g = group(scene);
    const m = new THREE.MeshBasicMaterial({ color: 0x06305a, transparent: true, opacity: 0.3, depthWrite: false });
    const b = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), m); b.rotation.x = -Math.PI / 2; b.scale.set(1.6, 0.7, 1); g.add(b);
    const t = new THREE.Mesh(new THREE.CircleGeometry(0.1, 3), m); t.rotation.x = -Math.PI / 2; t.position.x = -0.3; g.add(t);
    g.position.y = 0.006; g.userData = { i, tail: t };
    return g;
  });
  const dolphin = group(scene);
  ball(dolphin, 0.3, 0x7a94b8, 0, 0, 0).scale.set(1.9, 0.75, 0.7);
  ball(dolphin, 0.2, 0xdfe8f0, 0.12, -0.08, 0).scale.set(2, 0.6, 0.8);
  const snout = cone(dolphin, 0.08, 0.3, 0x7a94b8, 0.68, 0, 0, 10); snout.rotation.z = -Math.PI / 2;
  const dfin = cone(dolphin, 0.1, 0.3, 0x6a84a8, -0.05, 0.28, 0, 8); dfin.rotation.z = 0.5;
  const dtail = box(dolphin, 0.1, 0.04, 0.42, 0x6a84a8, -0.62, 0, 0);
  const RAIN = lite ? 120 : 320;
  const rainPos = new Float32Array(RAIN * 6);
  const rain = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xdce8f8, transparent: true, opacity: 0.5 }));
  rain.geometry.setAttribute('position', new THREE.BufferAttribute(rainPos, 3)); rain.frustumCulled = false; scene.add(rain);

  let last = 0; let drift = 0; let key = '';
  const P = new THREE.Vector3(); const R = new THREE.Vector3();

  return {
    canvas: cv,
    screen,
    /** v: the voyage (null on the menu); size: {w,h,dpr}; t: the game's clock; look: the stop's sea colours. */
    horizonY: mapY,
    seaY: (sy) => (sy - HORIZON) / (1 - HORIZON),
    frame(v, t, size, look) {
      const dt = Math.min(0.05, Math.max(0, t - last)); last = t;
      const fy = v ? 0.6 : 0.8;
      const k = `${size.w}x${size.h}x${size.dpr}x${fy}`;
      if (k !== key) { key = k; frameCamera(size.w, size.h, size.dpr, fy); }
      const L = v ? v.level : null;
      const storm = L && L.storm ? 1 : 0;
      const sk = `${storm}:${L ? (L.id - 1) % SKIES.length : 2}`;
      if (sk !== skyKey) { skyKey = sk; setSky(L ? L.id - 1 : 2, storm); }
      sky.follow(camera);
      uni.uT.value = t; uni.uStorm.value = storm;
      uni.uTop.value.set(look.sea[0]); uni.uDeep.value.set(look.sea[1]);
      const sailing = !v || v.state === 'sail';
      const speed = !v ? 0.25 : sailing && v.progress < 1 ? 0.55 * v.speed : 0.12;
      drift += speed * dt; uni.uDrift.value = drift;
      hemi.intensity = storm ? 1.1 : 1.5; sun.intensity = storm ? 0.9 : 2.0;
      const flash = storm && Math.sin(t * 0.83) > 0.985 && Math.sin(t * 37) > 0;
      if (flash) hemi.intensity = 3.4;

      // the raft
      const lift = v && v.state === 'landing' ? Math.min(1, v.landT / 2) : 0;
      at(0.5, fy - lift * 0.3, R);
      raft.position.set(R.x, Math.sin(t * 1.6) * 0.035, R.z);
      raft.rotation.set(Math.sin(t * 1.3) * 0.018, 0, Math.sin(t * 1.1) * 0.022 * (storm ? 2.4 : 1));
      const built = v ? v.built : { tile: 6, sail: true, fish: false, hut: false };
      tiles.forEach((m, i) => { m.visible = i < built.tile; });
      sail.visible = !!built.sail; rod.visible = !!built.fish; hut.visible = !!built.hut;
      if (sail.visible) {
        const p = sailGeo.attributes.position;
        for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(((p.getX(i) / 1.25) + 0.5) * Math.PI) * (0.24 + Math.sin(t * 2.4 + p.getY(i)) * 0.05));
        p.needsUpdate = true; sailGeo.computeVertexNormals();
        flag.rotation.y = Math.sin(t * 6) * 0.3;
      }
      if (rod.visible) { bob.position.y = -0.14 + Math.sin(t * 3) * 0.03; fishLine.position.y = 0.42 + Math.sin(t * 3) * 0.015; }
      lamp.scale.setScalar(1 + Math.sin(t * 5) * 0.08);
      const hk = v ? v.hook : null;
      const throwing = hk && hk.phase !== 'idle';
      kid.play(v && (v.state === 'landing' || v.state === 'done') ? 'Cheer' : 'Idle');
      const face = throwing ? Math.atan2(at(hk.tx, hk.ty, P).x - R.x, P.z - R.z) : Math.sin(t * 0.4) * 0.35;
      kid.g.rotation.y += Math.atan2(Math.sin(face - kid.g.rotation.y), Math.cos(face - kid.g.rotation.y)) * Math.min(1, dt * 10);
      kid.update(dt, t);
      for (const s of wake) {
        const u = s.userData; const age = (u.k + t * 0.45) % 1;
        s.position.set(R.x - 0.2 + u.side * (0.9 + age * 1.3) + Math.sin(u.k * 40) * 0.1, 0.05, R.z + 0.9 + age * 3.2);
        s.scale.setScalar(0.25 + age * 0.7);
        s.material.opacity = sailing && speed > 0.2 ? (1 - age) * 0.6 : 0;
      }

      // floating things
      const seen = new Set();
      for (const it of v ? v.items : []) {
        seen.add(it.id);
        let m = floaters.get(it.id);
        if (!m) { m = floater(it.kind); floaters.set(it.id, m); }
        at(it.x, it.y, P);
        m.position.set(P.x, Math.sin(t * 2 + it.ph) * 0.06, P.z);
        m.rotation.set(Math.sin(t * 1.3 + it.ph) * 0.1, it.ph + t * 0.15, Math.sin(t * 1.7 + it.ph) * 0.12);
        if (m.userData.glow) m.userData.glow.scale.setScalar(1.2 + Math.sin(t * 4) * 0.25);
      }
      // the one on the hook comes home with it
      if (hk && hk.item) {
        seen.add(hk.item.id);
        let m = floaters.get(hk.item.id);
        if (!m) { m = floater(hk.item.kind); floaters.set(hk.item.id, m); }
        at(hk.hx, hk.hy, P);
        m.position.set(P.x, 0.1, P.z);
      }
      for (const [id, m] of floaters) if (!seen.has(id)) { scene.remove(m); floaters.delete(id); }

      // hook and rope
      rope.visible = hook.visible = !!throwing;
      splash.visible = !!(throwing && (hk.phase === 'out' || hk.t < 0.12));
      if (throwing) {
        at(hk.hx, hk.hy, P);
        const arc = hk.phase === 'out' ? Math.sin(Math.min(1, hk.t / hk.dur) * Math.PI) * 0.9 : 0.05;
        hook.position.set(P.x, arc, P.z);
        const pos = rope.geometry.attributes.position;
        for (let i = 0; i < 16; i++) {
          const u = i / 15;
          pos.setXYZ(i, R.x + (P.x - R.x) * u, 0.95 + (arc + 0.2 - 0.95) * u + Math.sin(u * Math.PI) * (hk.phase === 'out' ? 0.4 : -0.45) + Math.sin(t * 14 + u * 9) * 0.02, R.z + (P.z - R.z) * u);
        }
        pos.needsUpdate = true;
        splash.position.set(P.x, 0.02, P.z); splash.scale.setScalar(1 + hk.t * 4); splash.material.opacity = Math.max(0, 0.8 - hk.t * 2);
      }

      // shark
      const sh = v ? v.shark : null;
      shark.visible = !!(sh && sh.state !== 'none');
      if (shark.visible) {
        at(sh.x, sh.y, P);
        const dx = P.x - shark.position.x; const dz = P.z - shark.position.z;
        if (dx * dx + dz * dz > 1e-6) shark.rotation.y = Math.atan2(-dz, dx);
        shark.position.set(P.x, Math.sin(t * 4) * 0.04, P.z);
        tailFin.rotation.y = Math.sin(t * 9) * 0.4;
        jaw.visible = sh.state === 'bite';
        jaw.position.y = 0.04 + Math.abs(Math.sin(t * 12)) * 0.1;
      }

      // the island we are sailing to
      const approach = v ? Math.max(0, (v.progress - 0.74) / 0.26) : 0;
      const gk = L ? `${L.id}` : '';
      if (gk !== goalKey) {
        goalKey = gk;
        if (goal) scene.remove(goal);
        goal = L ? island(L.isl, 3.4, L.id * 13 + 5) : null;
        if (goal) scene.add(goal);
        buildIslets((L ? L.id : 0) + 3);
      }
      if (goal) {
        goal.visible = approach > 0;
        const shore = at(0.5, Math.max(-0.02, 0.3 * approach + lift * 0.14 - 0.03 * (1 - approach)), P).z;
        goal.position.set(0, 0, shore - 3.4 - (1 - approach) * 2.5);
      }
      for (const i of islets) {
        const u = i.userData; const run = (u.k + drift * 0.045) % 1;
        at(u.side ? 1.04 : -0.04, run * 1.5 - 0.25, P);
        i.position.set(P.x + (u.side ? 0.35 : -0.35), 0, P.z);
        i.visible = approach < 0.45;
      }

      // the cliffs slide past on both sides, small and hazy at the horizon
      for (const c of cliffs) {
        const u = c.userData; const run = (u.k + drift * 0.012) % 1;
        const z = -46 + run * 40;
        const reach = (size.w / size.h) * (camera.position.z - z) * 0.43;
        c.position.set(u.side * (reach * 0.9 + hash(u.k * 31 + u.side) * 1.6), 0, z);
        c.visible = !goal || !goal.visible || run < 0.6;
      }
      // life around
      for (const g of gulls) {
        const i = g.userData.i;
        const run = (i * 0.41 + t * (0.03 + i * 0.006)) % 1.4 - 0.2;
        at(run, 0.12 + i * 0.22 + Math.sin(t * 0.7 + i) * 0.04, P);
        g.position.set(P.x, 2.1, P.z - 1.4);
        g.rotation.y = Math.PI / 2;
        g.userData.wings.forEach((w, s) => { w.rotation.z = (s ? 1 : -1) * Math.sin(t * 6 + i) * 0.45; });
      }
      for (const f of shadowFish) {
        const i = f.userData.i; const dir = i % 2 ? 1 : -1;
        const x = ((((i * 0.29 + dir * t * 0.018) % 1.2) + 1.2) % 1.2) - 0.1;
        at(x, (i * 0.173 + 0.12 + drift * 0.05) % 1.05, P);
        f.position.set(P.x, 0.006, P.z + Math.sin(t * 1.4 + i) * 0.1);
        f.rotation.y = dir > 0 ? 0 : Math.PI;
        f.userData.tail.position.z = Math.sin(t * 8 + i) * 0.05;
      }
      const leap = (t % 11) / 1.6;
      dolphin.visible = !storm && leap < 1;
      if (dolphin.visible) {
        const turn = Math.floor(t / 11);
        at(turn % 2 ? 0.12 + leap * 0.12 : 0.88 - leap * 0.12, 0.3 + hash(turn) * 0.45, P);
        dolphin.position.set(P.x, Math.sin(leap * Math.PI) * 1.3 - 0.25, P.z);
        dolphin.rotation.set(0, turn % 2 ? 0 : Math.PI, Math.cos(leap * Math.PI) * 0.8);
        dtail.rotation.z = Math.sin(t * 14) * 0.3;
      }
      rain.visible = !!storm;
      if (storm) {
        for (let i = 0; i < RAIN; i++) {
          const x = (hash(i) - 0.5) * 14; const z = (hash(i + 1) - 0.65) * 18;
          const y = 7 - ((t * (11 + hash(i + 2) * 5) + hash(i + 3) * 7) % 7);
          rainPos.set([x, y, z, x + 0.08, y + 0.5, z], i * 6);
        }
        rain.geometry.attributes.position.needsUpdate = true;
      }
      cine.render(scene, camera, { time: t });
    },
    dispose() {
      renderer.dispose();
      renderer.forceContextLoss();
      cv.remove();
    },
  };
}
