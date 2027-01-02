// The 3D farm: grass, field soil, swaying crops (one instanced draw per crop kind), stubble, rocks, fence, trees,
// house, pond, windmill, barn, the unloading grate, the pen and the animals.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CELL } from './data.js';
import { farmLook, farmSky, paintYard } from './looks.js';
import { mat, makeBarn, makeGrate, makeArrow, makeRock, makeTree, makeAnimal, makeHouse, makeWindmill, makeHayBale, cropGeometry, stubbleGeometry, treeGeometry, vegMaterial, tuftGeometry } from './models.js';

function grassTexture(look) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = look.grass;
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 46; i++) {
    const x = 30 + Math.random() * 196, y = 30 + Math.random() * 196, r = 10 + Math.random() * 26;
    const soft = g.createRadialGradient(x, y, 0, x, y, r);
    soft.addColorStop(0, i % 2 ? 'rgba(255,240,150,.16)' : 'rgba(30,80,20,.18)'); soft.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = soft; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 1400; i++) {
    const v = Math.random();
    g.fillStyle = v < 0.5 ? look.speck[0] : v < 0.85 ? look.speck[1] : look.speck[2];
    g.fillRect(Math.random() * 256, Math.random() * 256, 2, v < 0.97 ? 3 : 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function soilTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#b8864f';
  g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 8) {
    g.fillStyle = 'rgba(120,80,40,0.35)';
    g.fillRect(0, y, 128, 3);
  }
  for (let i = 0; i < 300; i++) {
    g.fillStyle = Math.random() < 0.5 ? 'rgba(90,60,30,0.4)' : 'rgba(220,180,120,0.4)';
    g.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Where the animal yards stand: two behind the back fence, one on each side. */
export function paddockSpots(W, D) {
  return [
    { kind: 'cows', x: -W * 0.5, z: -D - 6, w: 11, d: 7 },
    { kind: 'sheep', x: W * 0.45, z: -D - 6, w: 11, d: 7 },
    { kind: 'hens', x: W + 5.5, z: -D * 0.2, w: 8, d: 8 },
    { kind: 'sheep', x: -W - 5.5, z: -D * 0.25, w: 8, d: 8 },
  ];
}

/** Blue overhead, warm haze at the horizon, a soft sun. */
function skyDome(sky) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, sky.top); grad.addColorStop(0.36, sky.mid); grad.addColorStop(0.5, sky.low); grad.addColorStop(1, sky.low);
  g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
  // thin wispy clouds, or stars at night
  for (let i = 0; sky.night && i < 260; i++) { g.fillStyle = `rgba(255,255,240,${0.4 + Math.random() * 0.6})`; const r = Math.random() < 0.08 ? 2.4 : 1.2; g.fillRect(Math.random() * 512, Math.random() * 240, r, r); }
  for (let i = 0; !sky.night && i < 90; i++) {
    const x = Math.random() * 512, y = 120 + Math.random() * 105, r = 8 + Math.random() * 30;
    const soft = g.createRadialGradient(0, 0, 0, 0, 0, r); soft.addColorStop(0, 'rgba(255,255,255,.5)'); soft.addColorStop(1, 'rgba(255,255,255,0)');
    g.save(); g.translate(x, y); g.scale(2.2, 0.45); g.fillStyle = soft; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.SphereGeometry(220, 32, 20), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }));
  m.renderOrder = -10;
  return m;
}

/** The countryside around the farm: a patchwork of ploughed, golden and green fields with furrows. */
function countryTexture(look) {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d');
  g.fillStyle = look.grass; g.fillRect(0, 0, 1024, 1024);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tones = [['#d9b04a', '#b98f2e'], ['#8fae45', '#73933a'], ['#a9764a', '#8c5f38'], [look.grass, 'rgba(0,0,0,.18)'], ['#c8b85a', '#a89a3e'], ['#6f9a48', '#5a8238']];
  for (let y = 0; y < 1024; y += 96) for (let x = 0; x < 1024;) {
    const w = 90 + Math.floor(rnd() * 130), [a, b] = tones[Math.floor(rnd() * tones.length)];
    g.fillStyle = a; g.fillRect(x, y, w, 96);
    g.fillStyle = b; const across = rnd() < 0.5;
    for (let k = 4; k < (across ? 96 : w); k += 8) across ? g.fillRect(x, y + k, w, 3) : g.fillRect(x + k, y, 3, 96);
    g.strokeStyle = 'rgba(60,90,30,.75)'; g.lineWidth = 5; g.strokeRect(x, y, w, 96);
    x += w;
  }
  for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,220,.12)' : 'rgba(30,50,10,.14)'; g.fillRect(rnd() * 1024, rnd() * 1024, 3, 3); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** A crop material that sways a little in the wind (bending more at the top). */
function swayMaterial(uniforms) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = uniforms.uTime;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       #ifdef USE_INSTANCING
         float ph = instanceMatrix[3].x * 0.45 + instanceMatrix[3].z * 0.3;
         float bend = position.y * position.y * 0.06;
         transformed.x += sin(uTime * 1.6 + ph) * bend;
         transformed.z += cos(uTime * 1.3 + ph) * bend * 0.6;
       #endif`,
    );
  };
  return m;
}

export class FarmWorld {
  constructor(scene, farm, quality, look = farmLook(0), sky = farmSky(0)) {
    this.look = look;
    this.scene = scene;
    this.farm = farm;
    this.root = new THREE.Group();
    scene.add(this.root);
    const lv = farm.level;
    this.sky = sky;
    const haze = new THREE.Color(sky.low);
    scene.background = haze;
    scene.fog = new THREE.Fog(haze, sky.fly === 'rain' || sky.fly === 'snow' ? 34 : 55, sky.fly === 'rain' || sky.fly === 'snow' ? 140 : 190);
    this.root.add(new THREE.HemisphereLight(sky.night ? 0x8aa8e8 : 0xe8f2ff, 0x6f7f3a, sky.fill));
    const sun = new THREE.DirectionalLight(sky.sun, sky.power);
    sun.position.set(-14, 20, 10);
    this.root.add(sun, sun.target);
    if (!quality.low) {
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      const s = sun.shadow.camera; s.left = s.bottom = -22; s.right = s.top = 22; s.near = 1; s.far = 80;
      sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.04;
    }
    this.sun = sun;
    this.root.add(skyDome(sky));
    const country = new THREE.Mesh(new THREE.PlaneGeometry(440, 440), new THREE.MeshLambertMaterial({ map: countryTexture(look) }));
    country.rotation.x = -Math.PI / 2; country.position.y = -0.08;
    this.root.add(country);

    // grass, a bit larger than the farm so the edges never show
    const grassT = grassTexture(look);
    grassT.repeat.set(lv.w / 4 + 10, lv.d / 4 + 10);
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(lv.w + 40, lv.d + 40), new THREE.MeshLambertMaterial({ map: grassT }));
    grass.rotation.x = -Math.PI / 2;
    this.root.add(grass);

    // field soil and a dirt patch by the barn
    const soilT = soilTexture();
    for (const [fx, fz, fw, fd, , shape] of lv.fields) {
      const t = soilT.clone();
      t.needsUpdate = true;
      t.repeat.set(fw / 3, fd / 3);
      const p = new THREE.Mesh(shape === 'round' ? new THREE.CircleGeometry(0.5, 56).scale(fw + 0.9, fd + 0.9, 1) : new THREE.PlaneGeometry(fw + 0.6, fd + 0.6), new THREE.MeshLambertMaterial({ map: t }));
      p.rotation.x = -Math.PI / 2;
      p.position.set(fx + fw / 2, 0.02, fz + fd / 2);
      this.root.add(p);
    }
    const yardCanvas = document.createElement('canvas');
    yardCanvas.width = yardCanvas.height = 512;
    paintYard(yardCanvas.getContext('2d'), 512, look.yard);
    const yardT = new THREE.CanvasTexture(yardCanvas);
    yardT.colorSpace = THREE.SRGBColorSpace;
    yardT.anisotropy = 4;
    const yard = new THREE.Mesh(new THREE.CircleGeometry(7.5, 40), new THREE.MeshLambertMaterial({ map: yardT }));
    yard.rotation.x = -Math.PI / 2;
    yard.position.set(farm.pad.x - 2, 0.015, farm.pad.z);
    this.root.add(yard);

    this._sky(farm, look, quality);

    // crops: one instanced mesh per kind, plus stubble that appears where a crop was cut
    this.uniforms = { uTime: { value: 0 } };
    this.crops = {};
    const counts = {};
    for (const c of farm.cells) counts[c.crop] = (counts[c.crop] ?? 0) + 1;
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    this.cellIndex = new Int32Array(farm.cells.length);
    this.baseMatrix = [];
    for (const kind of Object.keys(counts)) {
      const mesh = new THREE.InstancedMesh(cropGeometry(kind), swayMaterial(this.uniforms), counts[kind]);
      mesh.frustumCulled = false;
      this.crops[kind] = { mesh, n: 0 };
      this.root.add(mesh);
    }
    const stubble = new THREE.InstancedMesh(stubbleGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true }), farm.cells.length);
    stubble.frustumCulled = false;
    this.stubble = stubble;
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    farm.cells.forEach((c, i) => {
      const k = this.crops[c.crop];
      const r = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      q.setFromAxisAngle(up, r * Math.PI * 2);
      const s = 0.85 + Math.abs(r) * 0.3;
      m4.compose(new THREE.Vector3(c.x + (r - 0.5) * 0.12, 0, c.z + ((r * 7) % 1 - 0.5) * 0.12), q, new THREE.Vector3(s, s, s));
      k.mesh.setMatrixAt(k.n, m4);
      this.cellIndex[i] = k.n;
      this.baseMatrix.push(m4.clone());
      k.n++;
      stubble.setMatrixAt(i, zero);
    });
    this.root.add(stubble);
    this.falling = []; // crops being cut: a quick, juicy squash-and-tumble

    // rocks
    for (const r of farm.rocks) {
      const o = makeRock();
      o.position.set(r.x, 0, r.z);
      o.rotation.y = r.x * 1.3;
      this.root.add(o);
    }

    // white fence around the farm (one instanced draw for posts, one for rails)
    const posts = [];
    const rails = [];
    const W = lv.w / 2;
    const D = lv.d / 2;
    const add = (x0, z0, x1, z1) => {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const n = Math.ceil(len / 2.5);
      for (let i = 0; i <= n; i++) posts.push([x0 + ((x1 - x0) * i) / n, z0 + ((z1 - z0) * i) / n]);
      for (let i = 0; i < n; i++) {
        const xa = x0 + ((x1 - x0) * i) / n;
        const za = z0 + ((z1 - z0) * i) / n;
        const xb = x0 + ((x1 - x0) * (i + 1)) / n;
        const zb = z0 + ((z1 - z0) * (i + 1)) / n;
        rails.push([(xa + xb) / 2, (za + zb) / 2, Math.hypot(xb - xa, zb - za), Math.atan2(zb - za, xb - xa)]);
      }
    };
    add(-W, -D, W, -D);
    add(-W, D, W, D);
    add(-W, -D, -W, D);
    add(W, -D, W, D);
    const pg = new THREE.BoxGeometry(0.18, 1.1, 0.18);
    pg.translate(0, 0.55, 0);
    const pm = new THREE.InstancedMesh(pg, mat(look.fence), posts.length);
    posts.forEach(([x, z], i) => pm.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x, 0, z)));
    this.root.add(pm);
    const rg = new THREE.BoxGeometry(1, 0.1, 0.08);
    const rm = new THREE.InstancedMesh(rg, mat(look.fence), rails.length * 2);
    rails.forEach(([x, z, len, a], i) => {
      for (const [k, y] of [[0, 0.5], [1, 0.9]]) {
        rm.setMatrixAt(i * 2 + k, new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(up, -a), new THREE.Vector3(len, 1, 1)));
      }
    });
    this.root.add(rm);

    // trees outside the fence, a pond, the house and a windmill
    const treeCount = quality.low ? 16 : 34;
    const form = sky.fly === 'snow' ? 'pine' : look.grass === '#f6bc55' || look.grass === '#d99a4e' ? 'palm' : 'oak';
    this.treeForm = form;
    for (let i = 0; i < treeCount; i++) {
      const a = (i / treeCount) * Math.PI * 2;
      const rx = (W + 4 + (i % 3) * 3) * Math.cos(a);
      const rz = (D + 4 + (i % 4) * 2.5) * Math.sin(a);
      const t = makeTree(0.9 + (i % 3) * 0.25, look.leaf, form);
      t.position.set(rx, 0, rz);
      if (paddockSpots(W, D).some((p) => Math.abs(rx - p.x) < p.w / 2 + 1.5 && Math.abs(rz - p.z) < p.d / 2 + 1.5)) continue;
      this.root.add(t);
    }
    const pond = new THREE.Mesh(new THREE.CircleGeometry(3, 28), new THREE.MeshLambertMaterial({ color: 0x4fb3e8, emissive: 0x1a5a8a, emissiveIntensity: 0.3 }));
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(W - 5, 0.03, -D + 5);
    pond.scale.set(1.4, 1, 1);
    this.root.add(pond);
    // far country behind the back fence: soft hills and fair-weather clouds (the low camera sees the horizon)
    const hillMats = [0x7fbf62, 0x93c96c, 0x6fae66].map((c) => new THREE.MeshLambertMaterial({ color: c }));
    // hedgerow trees between the far fields (two instanced draws)
    const n = quality.low ? 90 : 220;
    const far = new THREE.InstancedMesh(treeGeometry(form, look.leaf ?? (form === 'pine' ? 0x2f5a44 : 0x3f7a30)), vegMaterial, n);
    const tm = new THREE.Matrix4(), tq = new THREE.Quaternion(), tc = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const row = i % 5, x = ((i * 37.7) % 180) - 90 + (row % 2) * 2, z = -D - 17 - row * 9 - ((i * 13.3) % 4);
      const k = 0.8 + ((i * 7) % 5) * 0.18;
      tq.setFromAxisAngle(up, i * 2.3);
      far.setMatrixAt(i, tm.compose(new THREE.Vector3(x, 0, z), tq, new THREE.Vector3(k, k, k)));
      far.setColorAt(i, tc.setHex([0xffffff, 0xd8e8c8, 0xf2ffd8, 0xc8d8b8][i % 4]));
    }
    this.root.add(far);
    for (let i = 0; i < 11; i++) {
      const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), hillMats[i % 3]);
      hill.scale.set(11 + (i % 3) * 4, 3.5 + ((i * 7) % 4) * 1.4, 7);
      hill.position.set((i - 5) * 16, -0.2, -D - 70 - (i % 2) * 14);
      this.root.add(hill);
    }
    const cloudMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(sky.low).lerp(new THREE.Color(0xffffff), sky.night ? 0 : 0.6), fog: false });
    const puff = new THREE.SphereGeometry(1, 10, 8);
    for (let i = 0; i < 6; i++) {
      const cloud = new THREE.Group();
      for (const [x, y, r] of [[-1.6, 0, 1.1], [0, 0.5, 1.6], [1.7, 0, 1.2]]) { const b = new THREE.Mesh(puff, cloudMat); b.position.set(x, y, 0); b.scale.set(r, r * 0.7, r * 0.7); cloud.add(b); }
      cloud.position.set((i - 2.5) * 22, 17 + (i % 3) * 3, -D - 90);
      this.root.add(cloud);
    }
    if (sky.night) this._night(W, D);
    if (sky.fly) this._weather(sky.fly, quality);
    const house = makeHouse();
    house.position.set(-W - 5, 0, D - 8);
    house.rotation.y = Math.PI / 2;
    this.root.add(house);
    this.windmill = makeWindmill();
    this.windmill.position.set(W + 6, 0, D - 10);
    this.windmill.rotation.y = -0.2;
    this.root.add(this.windmill);

    this._paddocks(W, D, look);
    this._meadow(W, D, quality);

    // barn, grate and the arrow over it
    const barn = makeBarn(look);
    barn.position.set(farm.barn.x, 0, farm.barn.z);
    this.root.add(barn);
    this.root.add(Object.assign(makeGrate(farm.pad.w, farm.pad.d), {}).translateX(farm.pad.x).translateZ(farm.pad.z));
    this.arrow = makeArrow();
    this.arrow.position.set(farm.pad.x, 1.5, farm.pad.z);
    this.arrow.visible = false;
    this.root.add(this.arrow);
    // product stacks next to the barn grow as the harvest is sold
    this.stacks = new THREE.Group();
    this.stacks.position.set(farm.barn.x + 4.6, 0, farm.barn.z + 3.6);
    this.root.add(this.stacks);

    // the pen
    if (farm.pen) {
      const p = farm.pen;
      const wood = mat(0xa0602d);
      const parts = [];
      const plank = (x0, z0, x1, z1) => {
        const len = Math.hypot(x1 - x0, z1 - z0);
        for (const y of [0.4, 0.8]) {
          const g = new THREE.BoxGeometry(len, 0.12, 0.1);
          g.rotateY(-Math.atan2(z1 - z0, x1 - x0));
          g.translate((x0 + x1) / 2, y, (z0 + z1) / 2);
          parts.push(g);
        }
        const n = Math.ceil(len / 1.5);
        for (let i = 0; i <= n; i++) {
          const g = new THREE.BoxGeometry(0.14, 1.0, 0.14);
          g.translate(x0 + ((x1 - x0) * i) / n, 0.5, z0 + ((z1 - z0) * i) / n);
          parts.push(g);
        }
      };
      // an open gate on the top side (towards the fields)
      const gate = Math.min(3, p.w / 2);
      plank(p.x, p.z, p.x + (p.w - gate) / 2, p.z);
      plank(p.x + (p.w + gate) / 2, p.z, p.x + p.w, p.z);
      plank(p.x, p.z + p.d, p.x + p.w, p.z + p.d);
      plank(p.x, p.z, p.x, p.z + p.d);
      plank(p.x + p.w, p.z, p.x + p.w, p.z + p.d);
      this.root.add(new THREE.Mesh(mergeGeometries(parts), wood));
      const hay = new THREE.Mesh(new THREE.CircleGeometry(Math.min(p.w, p.d) * 0.4, 20), mat(0xe8c25a));
      hay.rotation.x = -Math.PI / 2;
      hay.position.set(p.x + p.w / 2, 0.03, p.z + p.d / 2);
      this.root.add(hay);
      this.penSign = { x: p.x + p.w / 2, z: p.z - 0.5 };
    }
    this.animals = farm.animals.map((a) => {
      const o = makeAnimal(a.kind);
      this.root.add(o);
      return o;
    });
    if (!quality.low) this._shadows();
  }

  /** Animal yards around the farm: cows and calves, sheep and lambs, hens and chicks; ducks on the pond. */
  _paddocks(W, D, look) {
    const wood = mat(look.fence), trough = mat(0x7a5030), water = mat(0x5ab8e8, 0x1a5a8a, 0.35), straw = mat(0xd9b860);
    const boxAt = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); this.root.add(o); return o; };
    this.roamers = [];
    let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (const p of paddockSpots(W, D)) {
      const x0 = p.x - p.w / 2, x1 = p.x + p.w / 2, z0 = p.z - p.d / 2, z1 = p.z + p.d / 2;
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.d), new THREE.MeshLambertMaterial({ color: p.kind === 'hens' ? 0xc8a868 : 0x9a8a52 }));
      ground.rotation.x = -Math.PI / 2; ground.position.set(p.x, 0.012, p.z); this.root.add(ground);
      for (const y of [0.45, 0.85]) { for (const z of [z0, z1]) boxAt(p.w, 0.09, 0.08, wood, p.x, y, z); for (const x of [x0, x1]) boxAt(0.08, 0.09, p.d, wood, x, y, p.z); }
      for (let x = x0; x <= x1 + 0.01; x += p.w / 5) for (const z of [z0, z1]) boxAt(0.15, 1.05, 0.15, wood, x, 0.52, z);
      for (let z = z0 + p.d / 3; z < z1 - 0.1; z += p.d / 3) for (const x of [x0, x1]) boxAt(0.15, 1.05, 0.15, wood, x, 0.52, z);
      // water trough, hay and a little shelter with a pitched roof
      boxAt(1.6, 0.35, 0.6, trough, x0 + 1.3, 0.2, z1 - 0.8); boxAt(1.4, 0.05, 0.42, water, x0 + 1.3, 0.38, z1 - 0.8);
      const bale = makeHayBale(); bale.position.set(x1 - 0.9, 0, z0 + 0.9); this.root.add(bale);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) boxAt(0.14, 1.5, 0.14, trough, x0 + 1.5 + sx * 0.9, 0.75, z0 + 1.2 + sz * 0.6);
      for (const side of [-1, 1]) { const r = boxAt(2.3, 0.1, 0.95, mat(look.roof), x0 + 1.5, 1.68, z0 + 1.2 + side * 0.42); r.rotation.x = side * 0.42; }
      const bed = boxAt(1.8, 0.08, 1.2, straw, x0 + 1.5, 0.05, z0 + 1.2); bed.rotation.y = 0.15;
      const [kind, big, small] = { cows: ['cow', 2, 2], sheep: ['sheep', 3, 3], hens: ['chicken', 4, 6] }[p.kind];
      for (let i = 0; i < big + small; i++) {
        const o = makeAnimal(kind);
        o.scale.setScalar((kind === 'chicken' ? 1.8 : 1.5) * (i >= big ? 0.6 : 1));
        this.root.add(o);
        this.roamers.push({ o, cx: p.x + (rnd() - 0.5) * (p.w - 4), cz: p.z + (rnd() - 0.5) * (p.d - 3), r: 0.5 + rnd() * 1.1, w: (0.18 + rnd() * 0.25) * (i >= big ? 1.5 : 1), ph: rnd() * 6.3 });
      }
    }
    // ducks paddling on the pond
    const white = mat(0xfff8e8, 0x443c20, 0.3), bill = mat(0xff9a20);
    this.ducks = Array.from({ length: 4 }, (_, i) => {
      const d = new THREE.Group();
      const part = (r, m, x, y, sx = 1, sy = 1, sz = 1) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), m); b.position.set(x, y, 0); b.scale.set(sx, sy, sz); d.add(b); };
      part(0.3, white, 0, 0.17, 1.35, 0.8, 1); part(0.16, white, 0.34, 0.45); part(0.08, bill, 0.5, 0.43, 1.5, 0.55, 1.1); part(0.12, white, -0.38, 0.27, 1.3, 0.6, 0.6);
      for (const sz of [-0.1, 0.1]) { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 5), mat(0x202020)); eye.position.set(0.42, 0.5, sz); d.add(eye); }
      if (i > 1) d.scale.setScalar(0.62);
      this.root.add(d);
      return { o: d, cx: W - 5, cz: -D + 5, r: 0.9 + i * 0.55, ph: i * 1.7, w: 0.25 - i * 0.03 };
    });
    this._roam(0);
  }

  /** Everyone ambles: a slow loop with pauses to graze (head down). */
  _roam(time) {
    for (const a of this.roamers || []) {
      const t = time * a.w + a.ph, step = t + Math.sin(t * 2) * 0.45; // speeds up and nearly stops
      const x = a.cx + Math.cos(step) * a.r, z = a.cz + Math.sin(step) * a.r * 0.7;
      const moving = 1 + Math.cos(t * 2) * 0.9;
      a.o.position.set(x, Math.abs(Math.sin(time * 6 + a.ph)) * 0.05 * moving, z);
      a.o.rotation.y = -Math.atan2(Math.cos(step) * 0.7, -Math.sin(step));
      a.o.rotation.z = moving < 0.5 ? -0.16 : 0;
    }
    for (const d of this.ducks || []) {
      const t = time * d.w + d.ph;
      d.o.position.set(d.cx + Math.cos(t) * d.r * 1.4, 0.02 + Math.sin(time * 2 + d.ph) * 0.02, d.cz + Math.sin(t) * d.r);
      d.o.rotation.y = -Math.atan2(Math.cos(t), -Math.sin(t) * 1.4);
    }
  }

  /** Moon and glowing lanterns along the fence. */
  _night(W, D) {
    const moon = new THREE.Mesh(new THREE.SphereGeometry(4, 20, 14), new THREE.MeshBasicMaterial({ color: 0xfff6d0, fog: false }));
    moon.position.set(22, 30, -D - 95);
    const pts = [];
    for (let x = -W; x <= W; x += 6) pts.push(x, 1.45, -D, x, 1.45, D);
    for (let z = -D + 6; z < D; z += 6) pts.push(-W, 1.45, z, W, 1.45, z);
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const r = g.createRadialGradient(32, 32, 1, 32, 32, 32); r.addColorStop(0, 'rgba(255,250,210,1)'); r.addColorStop(0.25, 'rgba(255,190,80,.75)'); r.addColorStop(1, 'rgba(255,150,40,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const lamps = new THREE.Points(geo, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), size: 2.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.root.add(moon, lamps);
  }

  /** Falling snow, rain, petals, leaves, confetti or chaff: one draw call, recycled around the tractor. */
  _weather(kind, quality) {
    const n = (quality.low ? 0.5 : 1) * (kind === 'rain' ? 900 : kind === 'snow' ? 600 : 160) | 0;
    const rain = kind === 'rain';
    const pos = new Float32Array(n * (rain ? 6 : 3));
    const seed = Array.from({ length: n }, () => [(Math.random() - 0.5) * 40, Math.random() * 14, (Math.random() - 0.5) * 40]);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const colors = { snow: 0xffffff, petals: 0xff9ac8, leaves: 0xe8701e, confetti: 0xffd23a, chaff: 0xffe28a };
    const obj = rain
      ? new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xcfe4ff, transparent: true, opacity: 0.55 }))
      : new THREE.Points(geo, new THREE.PointsMaterial({ color: colors[kind], size: kind === 'snow' ? 0.16 : 0.22 }));
    obj.frustumCulled = false;
    this.root.add(obj);
    this.weather = { geo, pos, seed, rain, speed: rain ? 16 : kind === 'snow' ? 1.6 : 1.1, t: 0 };
  }

  fall(dt, cx, cz) {
    const w = this.weather;
    if (!w) return;
    w.t += dt;
    w.seed.forEach(([x, y, z], i) => {
      const h = ((y - w.t * w.speed) % 14 + 14) % 14;
      const sway = w.rain ? 0 : Math.sin(w.t * 1.3 + i) * 0.5;
      if (w.rain) w.pos.set([cx + x, h, cz + z, cx + x + 0.08, h + 0.7, cz + z], i * 6);
      else w.pos.set([cx + x + sway, h, cz + z], i * 3);
    });
    w.geo.attributes.position.needsUpdate = true;
  }

  /** Solid things cast, the ground receives. Crops only receive: casting thousands would be slow on phones. */
  _shadows() {
    this.root.traverse((o) => {
      if (!o.isMesh) return;
      const geo = o.geometry.type;
      if (geo === 'PlaneGeometry' || geo === 'CircleGeometry') o.receiveShadow = true;
      else if (o.material.side !== THREE.BackSide && !o.material.isMeshBasicMaterial && !o.isInstancedMesh) o.castShadow = o.receiveShadow = true;
    });
  }

  /** Meadow life: grass tufts and flowers off the fields, hay bales beyond the fence (all scenery, nothing to bump into). */
  _meadow(W, D, quality) {
    const farm = this.farm;
    const onField = (x, z) => farm.level.fields.some(([fx, fz, fw, fd]) => x > fx - 0.8 && x < fx + fw + 0.8 && z > fz - 0.8 && z < fz + fd + 0.8);
    const busy = (x, z) => onField(x, z) || Math.hypot(x - farm.pad.x + 2, z - farm.pad.z) < 8.2 || Math.hypot((x - W + 5) / 1.4, z + D - 5) < 3.6;
    let seed = farm.cells.length + 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const spots = (n) => {
      const out = [];
      for (let k = 0; k < n * 4 && out.length < n; k++) {
        const x = (rnd() - 0.5) * (W * 2 + 16);
        const z = (rnd() - 0.5) * (D * 2 + 16);
        if (!busy(x, z)) out.push([x, z, 0.7 + rnd() * 0.6]);
      }
      return out;
    };
    const up = new THREE.Vector3(0, 1, 0);
    const scatter = (geo, material, list, y, colors) => {
      const mesh = new THREE.InstancedMesh(geo, material, list.length);
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const col = new THREE.Color();
      list.forEach(([x, z, s], i) => {
        q.setFromAxisAngle(up, x * 3 + z);
        mesh.setMatrixAt(i, m4.compose(new THREE.Vector3(x, y * s, z), q, new THREE.Vector3(s, s, s)));
        if (colors) mesh.setColorAt(i, col.setHex(colors[i % colors.length]));
      });
      this.root.add(mesh);
    };
    const n = quality.low ? 120 : 320;
    // a thick, swaying meadow (one draw call)
    const grassMat = swayMaterial(this.uniforms);
    grassMat.side = THREE.DoubleSide;
    scatter(tuftGeometry(this.look.blade), grassMat, spots(quality.low ? 900 : 3200), 0);
    // flowers grow in little clumps of three
    const heads = [];
    for (const [x, z, s] of spots(n / 3)) heads.push([x, z, s], [x + 0.35, z + 0.15, s * 0.8], [x + 0.08, z + 0.38, s * 0.7]);
    scatter(new THREE.SphereGeometry(0.13, 7, 5).scale(1, 0.6, 1), new THREE.MeshLambertMaterial({ color: 0xffffff }), heads, 0.2, this.look.flowers);
    for (let i = 0; i < (quality.low ? 5 : 10); i++) {
      const bale = makeHayBale();
      const side = i % 2 ? 1 : -1;
      bale.position.set(side * (W + 1.6 + (i % 3) * 0.5), 0, -D + 3 + ((i * 7.3) % Math.max(1, D * 2 - 6)));
      bale.rotation.y = i * 1.1;
      this.root.add(bale);
    }
  }

  /** Starts the cut animation for these cells. */
  /** Soft cloud shadows sliding over the land, and butterflies over the crops (not at night or in bad weather). */
  _sky(farm, look, quality) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const blob = g.createRadialGradient(64, 64, 8, 64, 64, 64);
    blob.addColorStop(0, 'rgba(20,34,60,1)');
    blob.addColorStop(1, 'rgba(20,34,60,0)');
    g.fillStyle = blob;
    g.fillRect(0, 0, 128, 128);
    const map = new THREE.CanvasTexture(c);
    const shade = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0.16, depthWrite: false });
    this.span = Math.max(farm.w, farm.d) * 0.8;
    this.clouds = [0, 1, 2].map((k) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(22 + k * 6, 14 + k * 3), shade);
      m.rotation.x = -Math.PI / 2;
      m.position.set((k - 1) * this.span * 0.7, 1.25, (k * 13) % 30 - 15);
      m.renderOrder = 3;
      this.root.add(m);
      return m;
    });
    const wing = new THREE.PlaneGeometry(0.2, 0.26);
    wing.translate(0.1, 0, 0);
    wing.rotateX(-Math.PI / 2);
    this.flies = Array.from({ length: quality?.low ? 5 : 12 }, (_, k) => {
      const m = new THREE.MeshBasicMaterial({ color: [0xffffff, 0xffd23a, 0xff8a3a, 0x8ad0ff][k % 4], side: THREE.DoubleSide });
      const b = new THREE.Group();
      const a = new THREE.Mesh(wing, m), d = new THREE.Mesh(wing, m);
      d.scale.x = -1;
      b.add(a, d);
      b.userData = { x: ((k * 37) % 100 / 100 - 0.5) * farm.w * 0.8, z: ((k * 61) % 100 / 100 - 0.5) * farm.d * 0.8, k };
      this.root.add(b);
      return b;
    });
  }

  _drift(dt, time) {
    for (const m of this.clouds || []) {
      m.position.x += dt * 1.4;
      if (m.position.x > this.span) m.position.x = -this.span;
    }
    for (const b of this.flies || []) {
      b.visible = !this.weather; // no butterflies in rain, snow or under the night glow
      const { x, z, k } = b.userData, t = time * 0.5 + k * 2.1;
      b.position.set(x + Math.sin(t) * 2.4 + Math.sin(t * 2.3) * 0.7, 1.3 + Math.sin(t * 3) * 0.35, z + Math.cos(t * 0.8) * 2.4);
      b.rotation.y = t;
      const flap = Math.sin(time * 14 + k) * 1.1;
      b.children[0].rotation.z = flap;
      b.children[1].rotation.z = -flap;
    }
  }

  cut(cellIdxs) {
    for (const i of cellIdxs) this.falling.push({ i, t: 0 });
  }

  update(dt, time) {
    this.uniforms.uTime.value = time;
    this._drift(dt, time);
    this._roam(time);
    if (this.windmill) this.windmill.userData.blades.rotation.z = time * 0.6;
    // juicy cut: the crop squashes down and tips over, then becomes stubble
    if (this.falling.length) {
      const m = new THREE.Matrix4();
      const tip = new THREE.Matrix4();
      const dirty = new Set();
      this.falling = this.falling.filter((f) => {
        f.t += dt;
        const c = this.farm.cells[f.i];
        const k = this.crops[c.crop];
        const p = Math.min(1, f.t / 0.22);
        if (p >= 1) {
          k.mesh.setMatrixAt(this.cellIndex[f.i], m.makeScale(0, 0, 0));
          const s = 0.9 + ((f.i * 7) % 5) * 0.05;
          this.stubble.setMatrixAt(f.i, m.compose(new THREE.Vector3(c.x, 0, c.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), f.i), new THREE.Vector3(s, s, s)));
          this.stubble.instanceMatrix.needsUpdate = true;
        } else {
          tip.makeRotationZ(p * 1.2).premultiply(new THREE.Matrix4().makeScale(1 + p * 0.3, 1 - p * 0.85, 1 + p * 0.3));
          m.multiplyMatrices(this.baseMatrix[f.i], tip);
          k.mesh.setMatrixAt(this.cellIndex[f.i], m);
        }
        dirty.add(k.mesh);
        return p < 1;
      });
      for (const mesh of dirty) mesh.instanceMatrix.needsUpdate = true;
    }
    // animals
    this.farm.animals.forEach((a, i) => {
      const o = this.animals[i];
      o.position.set(a.x, Math.abs(Math.sin(time * 6 + i)) * (Math.hypot(a.vx, a.vz) > 0.3 ? 0.08 : 0), a.z);
      o.rotation.y = -a.heading;
    });
    // the arrow bounces over the grate while the trailer is full
    this.arrow.visible = this.farm.full;
    this.arrow.position.y = 1.5 + Math.abs(Math.sin(time * 4)) * 0.7;
  }

  dispose() {
    this.scene.remove(this.root);
    this.root.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
  }
}
