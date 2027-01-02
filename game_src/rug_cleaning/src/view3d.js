// The cleaning job in 3D over the painted courtyard: a thick rug that shows the dirt, foam that stands up in bubbles,
// solid tools that cast shadows, a ginger cat and flower pots. The camera looks down at a slant with no perspective and
// place() keeps every thing on the same pixel as the flat game, so touching and scrubbing need no change.
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, hash } from '../../cozy_kit/diorama.js';

const TAU = Math.PI * 2;
const PITCH = (60 * Math.PI) / 180;
const SP = Math.sin(PITCH), CP = Math.cos(PITCH);

// ---- the tools: about 1 unit = the working radius, their working point at the origin ----
function beater() {
  const g = new THREE.Group();
  const arm = group(g, 0.1, 0.1, -0.1);
  const paddle = group(arm, 0, 0.25, 0); paddle.rotation.set(0.45, 0, -0.2);
  const cane = mat(0xd8a85a, { rough: 0.6 });
  for (const r of [0.66, 0.44, 0.2]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.07, 8, 32), cane); t.rotation.x = Math.PI / 2; t.castShadow = true; paddle.add(t); }
  for (let i = 0; i < 6; i++) box(paddle, 1.32, 0.05, 0.06, 0xc8964a, 0, 0, 0).rotation.y = (i / 6) * Math.PI;
  const handle = cyl(arm, 0.09, 0.11, 1.5, 0x8a5a2a, 0.95, 0.85, -0.6); handle.rotation.order = 'YXZ'; handle.rotation.y = -0.55; handle.rotation.z = -1.05;
  ball(arm, 0.16, 0x6a4020, 1.6, 1.22, -1.0);
  g.userData.arm = arm;
  return g;
}
function sprayer() {
  const g = new THREE.Group();
  const b = group(g, 0.75, 0.55, -0.55);
  cyl(b, 0.36, 0.4, 1.0, 0xe8f1f8, 0, 0.2, 0, { rough: 0.25 });
  cyl(b, 0.38, 0.38, 0.34, 0xff8a4a, 0, 0.16, 0, { rough: 0.5 });
  ball(b, 0.36, 0xe8f1f8, 0, 0.7, 0, { rough: 0.25 }).scale.y = 0.6;
  cyl(b, 0.14, 0.14, 0.24, 0x3d9be0, 0, 0.96, 0);
  box(b, 0.5, 0.18, 0.22, 0x3d9be0, -0.14, 1.14, 0);
  box(b, 0.1, 0.28, 0.1, 0x2a70b0, -0.22, 0.96, 0).rotation.z = 0.3;
  b.rotation.z = 0.55; b.rotation.y = -0.4;
  return g;
}
function brush() {
  const g = new THREE.Group();
  const spin = group(g, 0, 0.16, 0);
  cyl(spin, 0.84, 0.88, 0.26, 0x3d86c8, 0, 0.18, 0, { rough: 0.35 }, 28);
  for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU; cyl(spin, 0.05, 0.035, 0.22, 0xf2e4b0, Math.cos(a) * 0.72, -0.04, Math.sin(a) * 0.72, undefined, 6); }
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; cyl(spin, 0.05, 0.035, 0.22, 0xe8d490, Math.cos(a) * 0.4, -0.04, Math.sin(a) * 0.4, undefined, 6); }
  for (let i = 0; i < 4; i++) box(spin, 1.3, 0.06, 0.09, 0x2a6aa8, 0, 0.32, 0).rotation.y = (i / 4) * Math.PI;
  ball(spin, 0.22, 0xe8564a, 0, 0.36, 0, { rough: 0.3 });
  const grip = cyl(g, 0.1, 0.1, 1.5, 0x4a4e58, 0.5, 0.95, -0.35); grip.rotation.order = 'YXZ'; grip.rotation.y = -0.6; grip.rotation.z = -0.65;
  g.userData.spin = spin;
  return g;
}
function jet() {
  const g = new THREE.Group();
  const gun = group(g, 0.45, 1.0, -0.55);
  cyl(gun, 0.13, 0.17, 0.9, 0x7a8494, 0, 0, 0, { rough: 0.3, metal: 0.6 });
  cyl(gun, 0.19, 0.19, 0.18, 0xe8564a, 0, -0.46, 0);
  box(gun, 0.2, 0.55, 0.2, 0x3a4252, 0.22, 0.2, 0).rotation.z = -0.5;
  cyl(gun, 0.08, 0.08, 1.4, 0x2fa85a, 0.3, 0.9, -0.2).rotation.z = -0.5;
  gun.rotation.z = -0.4; gun.rotation.x = 0.4;
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.62, 1.05, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x8ad4ff, transparent: true, opacity: 0.45, roughness: 0.1, emissive: 0x2a88c8, emissiveIntensity: 0.4, side: THREE.DoubleSide, depthWrite: false }));
  water.position.set(0.16, 0.44, -0.22); water.rotation.z = -0.28; water.rotation.x = 0.38;
  g.add(water);
  g.userData.water = water;
  return g;
}
function squeegee() {
  const g = new THREE.Group();
  box(g, 0.2, 0.12, 2.04, 0x7ad0e8, -0.08, 0.06, 0, { rough: 0.3 });
  box(g, 0.24, 0.16, 1.96, 0x2f3440, 0.04, 0.2, 0);
  const handle = cyl(g, 0.09, 0.09, 1.9, 0x9a6a38, -0.85, 0.8, 0); handle.rotation.z = 0.95;
  ball(g, 0.16, 0xe8564a, -1.6, 1.35, 0);
  return g;
}
const TOOLS = [beater, sprayer, brush, jet, squeegee];

function cat() {
  const g = new THREE.Group();
  const fur = 0xe8973a;
  ball(g, 0.5, fur, 0, 0.55, 0).scale.set(1.75, 0.95, 0.95);
  for (const x of [-0.5, -0.2, 0.35, 0.62]) ball(g, 0.15, 0xfff0d8, x, 0.12, x > 0 ? 0.24 : -0.2).scale.y = 0.85;
  const head = group(g, 0.95, 1.05, 0.06);
  ball(head, 0.46, fur, 0, 0, 0);
  ball(head, 0.24, 0xfff0d8, 0.12, -0.12, 0.3).scale.set(1.1, 0.75, 0.9);
  ball(head, 0.06, 0xe86a7a, 0.14, -0.05, 0.52);
  const eyes = [];
  for (const x of [-0.08, 0.32]) { const e = group(head, x, 0.08, 0.4); ball(e, 0.07, 0x2a1a08, 0, 0, 0); eyes.push(e); }
  for (const x of [-0.26, 0.26]) cone(head, 0.16, 0.34, fur, x, 0.46, -0.02, 8);
  const tail = group(g, -0.8, 0.65, 0);
  for (let i = 0; i < 6; i++) ball(tail, 0.17 - i * 0.012, i === 5 ? 0xfff0d8 : fur, -i * 0.12, i * 0.17, 0);
  g.userData.tail = tail; g.userData.eyes = eyes;
  return g;
}

function pot(k) {
  const g = new THREE.Group();
  cyl(g, 0.62, 0.44, 0.75, 0xc9683a, 0, 0.38, 0, { rough: 0.8 });
  cyl(g, 0.7, 0.7, 0.16, 0xa8502a, 0, 0.8, 0);
  for (const [x, y, z, r] of [[0, 1.25, 0, 0.6], [-0.38, 1.05, 0.12, 0.42], [0.4, 1.08, 0.08, 0.4]]) ball(g, r, 0x3f8a4a, x, y, z);
  for (let i = 0; i < 9; i++) ball(g, 0.15, i % 2 ? 0xe2394f : 0xf26a7a, (hash(i + k) - 0.5) * 1.3, 1.25 + hash(i * 3 + k) * 0.65, 0.2 + hash(i * 7 + k) * 0.45);
  return g;
}

export function makeRugView() {
  const canvas = document.createElement('canvas');
  canvas.className = 'rc-gl';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfff8ea, 0x9a8060, 1.75));
  const sun = new THREE.DirectionalLight(0xfff0d0, 1.5);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(1024); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.6;
  scene.add(sun, sun.target);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 20000);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ color: 0x4a3010, opacity: 0.28 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  let size = '', W = 1, H = 1;
  /** Put [o] on screen pixel (sx, sy), [h] pixels above the ground. */
  const place = (o, sx, sy, h = 0) => o.position.set(sx, h, (sy + h * CP) / SP);

  // the rug: its picture is painted into one canvas, redrawn only when the dirt, foam or water changes
  const skin = document.createElement('canvas');
  let tex = null, texKey = '';
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness: 0.94 }));
  top.rotation.x = -Math.PI / 2; top.receiveShadow = true; scene.add(top);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x8a2f2a, roughness: 0.95 }));
  slab.castShadow = true; slab.receiveShadow = true; scene.add(slab);

  const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15, emissive: 0x88aacc, emissiveIntensity: 0.28, transparent: true, opacity: 0.92 }), 900);
  bubbles.frustumCulled = false; bubbles.castShadow = true; bubbles.count = 0; scene.add(bubbles);
  const dummy = new THREE.Object3D();
  const white = new THREE.Color(0xffffff), dirty = new THREE.Color(0xb89a78), tone = new THREE.Color();
  let foamKey = '';

  const tools = [];
  const kitty = cat(); scene.add(kitty);
  let pots = [];

  return {
    canvas,
    resize(w, h, dpr) {
      const k = `${w}x${h}x${dpr}`;
      if (k === size) return;
      size = k; W = w; H = h; foamKey = '';
      renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
      cam.left = -w / 2; cam.right = w / 2; cam.top = h / 2; cam.bottom = -h / 2;
      const dist = 6000, cz = h / (2 * SP);
      cam.position.set(w / 2, dist * SP, cz + dist * CP);
      cam.lookAt(w / 2, 0, cz);
      cam.updateProjectionMatrix();
      floor.scale.set(w * 3, (h * 3) / SP, 1); floor.position.set(w / 2, -0.5, cz);
      const span = Math.max(w, h / SP) * 0.75, c = sun.shadow.camera;
      sun.target.position.set(w / 2, 0, cz);
      sun.position.set(w / 2 - span * 0.45, span, cz + span * 0.2);
      c.left = c.bottom = -span; c.right = c.top = span; c.near = 1; c.far = span * 3; c.updateProjectionMatrix();
      for (const p of pots) scene.remove(p);
      pots = [];
      const u = Math.min(Math.min(w, h) / 100, 6.2), wall = u * 20;
      [[0.05, wall + u * 2.6, 2.4], [0.3, wall + u * 2.6, 2.4], [0.7, wall + u * 2.6, 2.4], [0.95, wall + u * 2.6, 2.4], [0.03, h * 0.62, 3], [0.97, h * 0.66, 3]].forEach(([fx, y, s], i) => {
        const p = pot(i * 11); p.scale.setScalar(u * s * 1.5); place(p, w * fx, y); scene.add(p); pots.push(p);
      });
    },
    /**
     * v: {u, rect, rugC, ovC, fm, key, job, peek, shake, stage, tool, clock, cat} — rect null hides the rug,
     * tool = {x, y, r, active, hit, spin, dirx, diry} or null, cat = {x, y, hop, dir} or null.
     */
    draw(v) {
      const { u, rect: R, clock } = v;
      top.visible = slab.visible = !!R;
      if (R) {
        const k = `${v.key}|${v.peek ? 1 : 0}`;
        if (k !== texKey) {
          texKey = k;
          const w = v.rugC.width, h = v.rugC.height;
          if (skin.width !== w || skin.height !== h) { skin.width = w; skin.height = h; tex?.dispose(); tex = null; }
          const g = skin.getContext('2d');
          g.drawImage(v.rugC, 0, 0, w, h);
          if (!v.peek && v.ovC) g.drawImage(v.ovC, 0, 0, w, h);
          if (!v.peek && v.fm) g.drawImage(v.fm, 0, 0, w, h);
          if (!tex) { tex = new THREE.CanvasTexture(skin); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; top.material.map = tex; top.material.bumpMap = tex; top.material.bumpScale = 2.2; top.material.needsUpdate = true; }
          tex.needsUpdate = true;
        }
        const thick = u * 1.5, cx = R.x + R.w / 2, cy = R.y + R.h / 2 + v.shake;
        top.scale.set(R.w, R.h / SP, 1); place(top, cx, cy, thick);
        slab.scale.set(R.w * 0.998, thick, R.h / SP); place(slab, cx, cy, thick / 2 - 0.5);
      }

      // foam stands up in little bubbles
      const j = v.job;
      const fk = j && R && !v.peek ? `${v.key}|${R.x}|${R.w}` : '';
      if (fk !== foamKey) {
        foamKey = fk;
        let n = 0;
        if (fk) {
          const step = Math.max(4, Math.ceil(Math.sqrt((j.cols * j.rows) / 880)));
          const cw = R.w / j.cols, thick = u * 1.5;
          for (let y = step >> 1; y < j.rows; y += step) {
            for (let x = step >> 1; x < j.cols; x += step) {
              const i = y * j.cols + x, f = j.foam[i];
              if (f <= 0.08 || n >= 900) continue;
              const a = hash(i), b = hash(i + 5);
              const rad = cw * step * (0.3 + 0.34 * b) * Math.min(1, f * 1.15);
              place(dummy, R.x + (x + (a - 0.5) * step) * cw, R.y + (y + (b - 0.5) * step) * cw + v.shake, thick + rad * 0.45);
              dummy.scale.set(rad, rad * 0.8, rad); dummy.updateMatrix(); bubbles.setMatrixAt(n, dummy.matrix);
              bubbles.setColorAt(n, tone.copy(white).lerp(dirty, Math.min(1, j.stain[i] * 0.9)));
              n++;
            }
          }
        }
        bubbles.count = n; bubbles.instanceMatrix.needsUpdate = true; if (bubbles.instanceColor) bubbles.instanceColor.needsUpdate = true;
      }

      for (const t of tools) if (t) t.visible = false;
      const p = v.tool;
      if (p) {
        let t = tools[v.stage];
        if (!t) { t = TOOLS[v.stage](); tools[v.stage] = t; scene.add(t); }
        t.visible = true;
        t.scale.setScalar(p.r);
        const lift = p.active ? u * 2.4 : u * 5;
        place(t, p.x, p.y, lift);
        if (v.stage === 0) t.userData.arm.rotation.x = -0.15 + (p.active ? p.hit * -0.55 : -0.35);
        else if (v.stage === 2) t.userData.spin.rotation.y = -p.spin;
        else if (v.stage === 3) { const w = t.userData.water; w.visible = p.active; w.scale.x = w.scale.z = 1 + Math.sin(clock * 40) * 0.08; }
        else if (v.stage === 4) t.rotation.y = -Math.atan2(p.diry, p.dirx);
      }

      const c = v.cat;
      kitty.visible = !!c;
      if (c) {
        kitty.scale.set(u * 3.4 * c.dir, u * 3.4, u * 3.4);
        place(kitty, c.x, c.y, Math.sin(Math.min(1, c.hop) * Math.PI) * u * 4);
        kitty.userData.tail.rotation.x = Math.sin(clock * 2.4) * 0.35;
        const blink = clock % 3.7 < 0.12;
        for (const e of kitty.userData.eyes) e.scale.y = blink ? 0.15 : 1;
      }
      renderer.render(scene, cam);
    },
    dispose() { tex?.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); },
  };
}
