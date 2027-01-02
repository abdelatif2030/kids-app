// The skaters, goblins, crystals, ice blocks and the rink's boards in 3D, over the painted ice. The camera looks down at a
// slant with no perspective, and ground depth is stretched to make up for the slant, so a point of the rink is drawn on
// exactly the same pixel as the flat game drew it: dragging and aiming need no change. sim.js is untouched.
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group } from '../../cozy_kit/diorama.js';

const TAU = Math.PI * 2;
const PITCH = (52 * Math.PI) / 180;
const SP = Math.sin(PITCH), CP = Math.cos(PITCH);
const SKIN = { grunt: '#6cbf4a', imp: '#9adf58', thrower: '#62b84a', brute: '#4f9a3a', shaman: '#7ac85a', chief: '#58a83a', king: '#3f8a34' };
const TUNIC = { grunt: '#9a6a3a', imp: '#d8603a', thrower: '#3a6ab8', brute: '#6a4a3a', shaman: '#7a3ab8', chief: '#b83a3a', king: '#7a2ab8' };

// Models are 1 unit = the body's radius, standing on y = 0 and looking toward the child (+z).
function eyes(g, y, z, gap, r, white = 0xffffff) {
  const out = [];
  for (const s of [-1, 1]) {
    const e = group(g, s * gap, y, z);
    ball(e, r, white, 0, 0, 0, { rough: 0.35 });
    ball(e, r * 0.55, 0x1b1b2a, 0, 0, r * 0.72, { rough: 0.2 });
    ball(e, r * 0.2, 0xffffff, r * 0.18, r * 0.2, r * 1.2, { glow: 0.6 });
    out.push(e);
  }
  return out;
}

function penguin() {
  const g = new THREE.Group();
  for (const s of [-1, 1]) ball(g, 0.3, 0xff9a2a, s * 0.42, 0.14, 0.34).scale.set(1.1, 0.5, 1.4);
  ball(g, 0.86, 0x2b4a7c, 0, 0.92, 0, { rough: 0.5 }).scale.set(1, 1.08, 0.94);
  ball(g, 0.66, 0xffffff, 0, 0.72, 0.38, { rough: 0.6 }).scale.set(0.94, 1.02, 0.7);
  ball(g, 0.72, 0x2b4a7c, 0, 1.76, 0.02, { rough: 0.5 });
  ball(g, 0.48, 0xffffff, 0, 1.68, 0.38).scale.set(1.15, 0.92, 0.75);
  eyes(g, 1.86, 0.62, 0.25, 0.17);
  cone(g, 0.19, 0.4, 0xff9a2a, 0, 1.6, 0.9, 10).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) {
    const f = ball(g, 0.3, 0x22385e, s * 0.86, 0.98, 0.04); f.scale.set(0.5, 1.7, 0.8); f.rotation.z = s * 0.45;
    ball(g, 0.1, 0xff8aa0, s * 0.5, 1.58, 0.62).scale.z = 0.4;
  }
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.13, 8, 28), mat('#e8384f', { rough: 0.7 }));
  band.rotation.x = Math.PI / 2; band.position.set(0, 2.14, 0); band.castShadow = true; g.add(band);
  ball(g, 0.2, 0xffffff, 0, 2.5, 0);
  return g;
}

function fox() {
  const g = new THREE.Group();
  const tail = group(g, 0.5, 0.7, -0.6);
  ball(tail, 0.42, '#f0802a', 0.2, 0.2, -0.1).scale.set(0.9, 1.5, 0.9); ball(tail, 0.28, 0xffffff, 0.38, 0.78, -0.16);
  tail.rotation.z = -0.35;
  for (const s of [-1, 1]) ball(g, 0.28, 0x4a2a1a, s * 0.36, 0.15, 0.25).scale.set(1.1, 0.6, 1.3);
  ball(g, 0.62, '#f58c32', 0, 0.72, 0).scale.set(1, 1.05, 0.9);
  ball(g, 0.42, 0xfff6ea, 0, 0.66, 0.34).scale.set(1, 1.1, 0.7);
  ball(g, 0.78, '#f58c32', 0, 1.68, 0).scale.set(1.12, 0.94, 1);
  for (const s of [-1, 1]) {
    cone(g, 0.34, 0.76, '#f0802a', s * 0.58, 2.44, -0.05, 8).rotation.z = -s * 0.28;
    cone(g, 0.18, 0.46, 0x4a2a1a, s * 0.57, 2.4, 0.14, 8).rotation.z = -s * 0.28;
    ball(g, 0.36, 0xfff6ea, s * 0.38, 1.48, 0.52).scale.set(1.1, 0.8, 0.8);
  }
  ball(g, 0.3, 0xfff6ea, 0, 1.46, 0.72).scale.set(1, 0.8, 1);
  ball(g, 0.12, 0x2a1a1a, 0, 1.56, 1.0);
  eyes(g, 1.86, 0.68, 0.33, 0.17);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.11, 8, 24), mat('#ffd23a', { rough: 0.5 }));
  collar.rotation.x = Math.PI / 2; collar.position.set(0, 1.08, 0.02); g.add(collar);
  g.userData.tail = tail;
  return g;
}

function bear() {
  const g = new THREE.Group();
  const fur = '#fbf8f3';
  for (const s of [-1, 1]) {
    ball(g, 0.32, fur, s * 0.44, 0.18, 0.24).scale.set(1.1, 0.7, 1.3);
    ball(g, 0.28, fur, s * 0.82, 0.9, 0.08).scale.set(0.8, 1.4, 0.9);
  }
  ball(g, 0.78, fur, 0, 0.82, 0).scale.set(1.05, 1, 0.92);
  ball(g, 0.8, fur, 0, 1.76, 0).scale.set(1.08, 0.94, 1);
  for (const s of [-1, 1]) { ball(g, 0.3, fur, s * 0.62, 2.42, -0.05); ball(g, 0.16, 0xf2a8b8, s * 0.62, 2.42, 0.2); }
  ball(g, 0.4, 0xe8d2b0, 0, 1.52, 0.66).scale.set(1.1, 0.82, 0.8);
  ball(g, 0.14, 0x2a2230, 0, 1.64, 0.99).scale.x = 1.35;
  eyes(g, 1.96, 0.7, 0.3, 0.14);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.1, 8, 28, Math.PI), mat('#3a8ae0', { rough: 0.4 }));
  band.position.set(0, 1.86, 0); g.add(band);
  for (const s of [-1, 1]) ball(g, 0.25, '#3a8ae0', s * 0.9, 1.84, 0).scale.set(0.7, 1.2, 1.1);
  return g;
}

function goblin(type) {
  const g = new THREE.Group();
  const skin = SKIN[type], tunic = TUNIC[type];
  for (const s of [-1, 1]) {
    ball(g, 0.27, 0x4a2a1a, s * 0.38, 0.14, 0.2).scale.set(1.1, 0.65, 1.35);
    ball(g, 0.22, skin, s * 0.72, 0.72, 0.16).scale.set(0.8, 1.3, 0.8);
  }
  cyl(g, 0.4, 0.66, 0.82, tunic, 0, 0.66, 0, undefined, 14);
  if (type === 'brute' || type === 'king' || type === 'chief') { cyl(g, 0.56, 0.58, 0.16, 0x3a2a1a, 0, 0.55, 0, undefined, 14); box(g, 0.22, 0.2, 0.1, 0xffd23a, 0, 0.55, 0.58, { metal: 0.6, rough: 0.3 }); }
  ball(g, 0.8, skin, 0, 1.62, 0, { rough: 0.6 }).scale.set(1.08, 0.94, 1);
  const long = type === 'imp' ? 1.3 : type === 'brute' ? 0.9 : 1;
  for (const s of [-1, 1]) {
    const ear = cone(g, 0.26, 0.82 * long, skin, s * (0.94 + 0.18 * long), 1.8, 0, 8); ear.rotation.z = -s * 1.2; ear.scale.z = 0.45;
    box(g, 0.36, 0.09, 0.12, 0x2a3a14, s * 0.3, 2.04, 0.74).rotation.z = s * 0.36;
  }
  g.userData.eyes = eyes(g, 1.75, 0.66, 0.3, 0.2, 0xfff3a0);
  ball(g, 0.14, '#4a8a30', 0, 1.52, 0.82);
  ball(g, 0.3, 0x2a1408, 0, 1.27, 0.64).scale.set(1.15, 0.4, 0.5);
  for (const s of [-1, 1]) cone(g, 0.07, 0.17, 0xffffff, s * 0.17, 1.33, 0.8, 6);
  if (type === 'grunt') { cyl(g, 0.1, 0.16, 0.85, 0x8a5a2a, 0.98, 0.98, 0.3).rotation.z = -0.45; }
  if (type === 'imp') { for (const s of [-1, 1]) cone(g, 0.12, 0.38, 0xffe8b0, s * 0.35, 2.38, 0, 8).rotation.z = -s * 0.35; }
  if (type === 'thrower') {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.84, 20, 10, 0, TAU, 0, Math.PI * 0.3), mat('#3a6ab8')); cap.position.y = 1.66; g.add(cap);
    ball(g, 0.16, 0xffffff, 0, 2.48, 0);
    ball(g, 0.3, 0xffffff, 0.94, 1.04, 0.36, { rough: 0.5 });
  }
  if (type === 'brute') {
    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 10, 0, TAU, 0, Math.PI * 0.33), mat('#8a8f9a', { metal: 0.7, rough: 0.35 })); helm.position.y = 1.66; helm.castShadow = true; g.add(helm);
    for (const s of [-1, 1]) cone(g, 0.16, 0.6, 0xf2ead0, s * 0.78, 2.4, 0, 8).rotation.z = -s * 0.8;
  }
  if (type === 'shaman') {
    const hood = new THREE.Mesh(new THREE.SphereGeometry(0.92, 20, 12, Math.PI * 0.85, Math.PI * 1.3, 0, Math.PI * 0.72), mat('#7a3ab8', { side: true })); hood.position.set(0, 1.66, -0.03); g.add(hood);
    cyl(g, 0.07, 0.07, 2.2, 0x7a4a1a, 1.08, 1.1, 0.2);
    g.userData.orb = ball(g, 0.24, 0x78ffa0, 1.08, 2.32, 0.2, { glow: 1.1 });
  }
  if (type === 'chief' || type === 'king') {
    const gold = { metal: 0.6, rough: 0.3, glow: 0.12 }, col = type === 'king' ? '#ffd23a' : '#d8b04a';
    cyl(g, 0.46, 0.5, 0.26, col, 0, 2.38, 0, gold);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; cone(g, 0.12, 0.4, col, Math.cos(a) * 0.4, 2.66, Math.sin(a) * 0.4, 8, gold); }
    ball(g, 0.1, 0xe8384f, 0, 2.38, 0.5, { glow: 0.4 });
    ball(g, 0.6, 0xf4f4f8, 0, 1.06, 0.4).scale.set(1.3, 0.34, 0.8);
  }
  return g;
}

const HERO = { penguin, fox, bear };

export function makeRinkView() {
  const canvas = document.createElement('canvas');
  canvas.className = 'ir-gl';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xf2f9ff, 0x7a90b8, 1.55));
  const sun = new THREE.DirectionalLight(0xfff2da, 1.9);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(1024); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.6;
  scene.add(sun, sun.target);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 20000);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ color: 0x1c3a66, opacity: 0.26 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const ice = new THREE.MeshStandardMaterial({ color: 0xcdeeff, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.9 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  const unit = new THREE.BoxGeometry(1, 1, 1);

  let size = '', key = '', sim = null;
  let stage = new THREE.Group(); scene.add(stage);
  const bodies = new Map();
  const shots = [];
  let bulbs = [];
  let W = 1, H = 1;

  const clearStage = () => {
    scene.remove(stage); stage = new THREE.Group(); scene.add(stage); bulbs = [];
    for (const m of bodies.values()) scene.remove(m);
    bodies.clear();
  };
  // screen pixel (x, y) -> point on the ice
  const at = (o, x, y, up = 0) => o.position.set(x, up, y / SP);

  function boards(v) {
    const { ox, oy, RW, RH, sc } = v;
    const w = RW * sc, h = RH * sc, t = sc * 1.5;
    const wall = (x, y, bw, bh, tall) => {
      const wood = box(stage, bw, tall, bh / SP, '#9a5c28', 0, 0, 0, { rough: 0.6 }); at(wood, x, y, tall / 2);
      const cap = box(stage, bw, tall * 0.22, bh / SP * 1.12, '#f4f9ff', 0, 0, 0, { rough: 0.5 }); at(cap, x, y, tall);
    };
    wall(ox + w / 2, oy - t * 0.7, w + t * 3, t, sc * 2.4);
    wall(ox + w / 2, oy + h + t * 0.7, w + t * 3, t, sc * 0.9);
    wall(ox - t * 0.7, oy + h / 2, t, h, sc * 1.7);
    wall(ox + w + t * 0.7, oy + h / 2, t, h, sc * 1.7);
    const colors = [0xff5a6a, 0xffd23a, 0x5ae0ff, 0x8af08a];
    for (let i = 0; i <= 18; i++) {
      for (const [y, tall] of [[oy - t * 0.7, sc * 2.4], [oy + h + t * 0.7, sc * 0.9]]) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(sc * 0.55, 10, 8), new THREE.MeshStandardMaterial({ color: colors[i % 4], emissive: colors[i % 4], emissiveIntensity: 0.9 }));
        at(m, ox + (i / 18) * w, y, tall * 1.2 + sc * 0.4); stage.add(m); bulbs.push([m, i]);
      }
    }
  }

  function crystal() {
    const g = new THREE.Group();
    const m = new THREE.MeshStandardMaterial({ color: 0x6fd0f0, emissive: 0x3ac8ff, emissiveIntensity: 0.18, roughness: 0.06, metalness: 0.2, flatShading: true });
    const add = (r, h, x, z, lean) => {
      const p = group(g, x, 0, z); p.rotation.z = lean;
      const a = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.8, h, 6), m); a.position.y = h / 2; a.castShadow = true;
      const b = new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.1, 6), m); b.position.y = h + r * 0.55; b.castShadow = true;
      p.add(a, b);
    };
    add(0.55, 1.3, 0, -0.1, 0); add(0.32, 0.7, -0.62, 0.22, 0.4); add(0.3, 0.6, 0.6, 0.28, -0.42);
    g.userData.mat = m;
    return g;
  }

  return {
    canvas, CP, SP,
    resize(w, h, dpr) {
      const k = `${w}x${h}x${dpr}`;
      if (k === size) return;
      size = k; W = w; H = h; key = '';
      renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
      cam.left = -w / 2; cam.right = w / 2; cam.top = h / 2; cam.bottom = -h / 2;
      const dist = 6000, cz = h / (2 * SP);
      cam.position.set(w / 2, dist * SP, cz + dist * CP);
      cam.lookAt(w / 2, 0, cz);
      cam.updateProjectionMatrix();
      floor.scale.set(w * 3, h * 3 / SP, 1); floor.position.set(w / 2, 0, cz);
      const span = Math.max(w, h / SP) * 0.75, c = sun.shadow.camera;
      sun.target.position.set(w / 2, 0, cz);
      sun.position.set(w / 2 - span * 0.45, span, cz + span * 0.25);
      c.left = c.bottom = -span; c.right = c.top = span; c.near = 1; c.far = span * 3; c.updateProjectionMatrix();
    },
    /** v: {sim, ox, oy, RW, RH, sc, rot, X, Y, dir, glow, hop, clock, shakeX, shakeY} ; sim is null away from a match. */
    draw(v) {
      const s = v.sim;
      const k = s ? `${v.ox}|${v.oy}|${v.sc}|${v.rot}` : '';
      if (s !== sim || k !== key) {
        clearStage(); sim = s; key = k;
        if (s) {
          boards(v);
          for (const b of s.blocks) {
            const m = new THREE.Mesh(unit, ice); m.castShadow = true; m.receiveShadow = true;
            const pw = (v.rot ? b.hh : b.hw) * 2 * v.sc, ph = (v.rot ? b.hw : b.hh) * 2 * v.sc, tall = v.sc * 2.6;
            m.scale.set(pw, tall, ph / SP); at(m, v.X(b.x, b.y), v.Y(b.x, b.y), tall / 2); stage.add(m);
            const e = new THREE.LineSegments(new THREE.EdgesGeometry(unit), new THREE.LineBasicMaterial({ color: 0x6fa8d0 })); m.add(e);
          }
        }
      }
      if (!s) { renderer.render(scene, cam); return; }
      stage.position.set(v.shakeX, 0, v.shakeY / SP);
      for (const [m, i] of bulbs) m.visible = Math.sin(v.clock * 3 + i * 1.3) > -0.3;

      for (const m of bodies.values()) m.userData.live = false;
      for (const b of s.bodies) {
        if (!b.alive) continue;
        let m = bodies.get(b.id);
        if (!m) { m = b.kind === 'crystal' ? crystal() : b.kind === 'hero' ? HERO[b.type]() : goblin(b.type); bodies.set(b.id, m); scene.add(m); }
        m.userData.live = true;
        const x = v.X(b.x, b.y) + v.shakeX, y = v.Y(b.x, b.y) + v.shakeY;
        const R = b.r * v.sc;
        if (b.kind === 'crystal') {
          const glow = v.glow[b.id] || 0;
          m.scale.setScalar(R * 1.05); at(m, x, y + R * 0.4);
          m.userData.mat.emissiveIntensity = 0.18 + glow * 1.1;
          continue;
        }
        const speed = Math.hypot(b.vx, b.vy);
        const hop = v.hop[b.id] ? Math.sin((1 - v.hop[b.id] / 0.35) * Math.PI) * v.sc * 1.6 : 0;
        const stretch = 1 + Math.min(0.12, speed / 600);
        const scale = R * 1.12;
        at(m, x, y + R * 0.75, hop);
        m.scale.set(scale / stretch, scale * stretch, scale / stretch);
        // turns toward where it is going, otherwise looks at the child
        const [dx, dy] = speed > 3 ? v.dir(b.vx / speed, b.vy / speed) : [0, 1];
        const want = Math.max(-1.1, Math.min(1.1, Math.atan2(dx, Math.abs(dy) + 0.4)));
        m.rotation.order = 'YXZ'; m.rotation.x = -0.34; // leans back so the face shows from above
        m.rotation.y += (want - m.rotation.y) * 0.2;
        m.rotation.z = Math.sin(v.clock * 9 + b.id) * Math.min(0.18, speed / 350) + (b.stun > 0 ? Math.sin(v.clock * 6) * 0.14 : 0);
        if (speed < 1) m.scale.y *= 1 + Math.sin(v.clock * 2.6 + b.id) * 0.018;
        if (m.userData.tail) m.userData.tail.rotation.z = -0.35 + Math.sin(v.clock * 6) * 0.18;
        if (m.userData.orb) m.userData.orb.scale.setScalar(1 + Math.sin(v.clock * 4) * 0.18);
        if (m.userData.eyes) { const blink = Math.sin(v.clock * 1.9 + b.id * 3) > 0.975; for (const e of m.userData.eyes) e.scale.y = blink ? 0.12 : 1; }
      }
      for (const [id, m] of bodies) if (!m.userData.live) { scene.remove(m); bodies.delete(id); }

      s.proj.forEach((p, i) => {
        let m = shots[i];
        if (!m) { m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), snowMat); m.castShadow = true; shots[i] = m; scene.add(m); }
        m.visible = true; m.scale.setScalar(v.sc * 1.05);
        at(m, v.X(p.x, p.y) + v.shakeX, v.Y(p.x, p.y) + v.shakeY + v.sc, v.sc * 2);
      });
      for (let i = s.proj.length; i < shots.length; i++) shots[i].visible = false;
      renderer.render(scene, cam);
    },
    dispose() { clearStage(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); },
  };
}
