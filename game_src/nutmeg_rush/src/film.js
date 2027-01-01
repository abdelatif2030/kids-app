// The match-night film look: real grass blades, floodlight beams in the mist, rain on some nights, camera flashes,
// a stitched ball, a woven net and the slow replay of a goal from behind the net.
import * as THREE from 'three';

const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };
const rnd = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

/** Six-sided panels with stitches, multiplied over whatever colour the chosen ball has. */
export function stitchTexture() {
  const t = new THREE.CanvasTexture(canvas(256, 128, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
    for (let row = 0; row < 6; row++) for (let col = 0; col < 10; col++) {
      const x = col * 26 + (row % 2) * 13, y = row * 23;
      g.strokeStyle = 'rgba(40,40,55,.55)'; g.lineWidth = 1.6; g.beginPath();
      for (let k = 0; k <= 6; k++) { const a = (k / 6) * Math.PI * 2 + Math.PI / 6; g.lineTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14); }
      g.stroke();
      g.strokeStyle = 'rgba(40,40,55,.3)'; g.lineWidth = 0.8; g.setLineDash([1.5, 2]); g.beginPath();
      for (let k = 0; k <= 6; k++) { const a = (k / 6) * Math.PI * 2 + Math.PI / 6; g.lineTo(x + Math.cos(a) * 11.5, y + Math.sin(a) * 11.5); }
      g.stroke(); g.setLineDash([]);
    }
  }));
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}

export function netTexture(cols, rows) {
  const t = new THREE.CanvasTexture(canvas(64, 64, (g) => {
    g.strokeStyle = '#fff'; g.lineWidth = 5;
    g.strokeRect(0, 0, 64, 64); // square meshes, like a real goal
  }));
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(cols, rows); t.anisotropy = 8;
  return t;
}

/** One draw call of standing blades, two shades for the mown stripes. */
export function makeGrass(width, length, count) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-0.05, 0, 0, 0.05, 0, 0, 0.02, 0.2, 0.05], 3));
  geo.setIndex([0, 1, 2, 0, 2, 1]); // both faces lit like the ground: a flipped normal turns blades black
  geo.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  const mesh = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial(), count);
  const d = new THREE.Object3D(), z = [];
  for (let i = 0; i < count; i++) {
    d.position.set((rnd(i) - 0.5) * width, 0.01, -3 + rnd(i + 9000) * length);
    d.rotation.y = rnd(i + 3) * 6.28; d.scale.setScalar(0.7 + rnd(i + 5) * 0.8); d.updateMatrix();
    mesh.setMatrixAt(i, d.matrix); z.push(d.position.z);
  }
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.userData.paint = (a, b) => {
    const A = new THREE.Color(a).multiplyScalar(1.05), B = new THREE.Color(b).multiplyScalar(1.05), c = new THREE.Color();
    for (let i = 0; i < count; i++) mesh.setColorAt(i, c.copy(Math.floor((z[i] + 3) / 6.4) % 2 ? A : B).multiplyScalar(0.85 + rnd(i + 11) * 0.35));
    mesh.instanceColor.needsUpdate = true;
  };
  return mesh;
}

/** Soft cones of light hanging from the four towers. */
export function makeBeams(spots, aim) {
  const g = new THREE.Group();
  const tex = new THREE.CanvasTexture(canvas(8, 128, (c) => { const k = c.createLinearGradient(0, 0, 0, 128); k.addColorStop(0, 'rgba(255,255,255,.9)'); k.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = k; c.fillRect(0, 0, 8, 128); }));
  const mat = new THREE.MeshBasicMaterial({ map: tex, color: 0xaac4ff, transparent: true, opacity: 0.09, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
  const up = new THREE.Vector3(0, 1, 0);
  for (const from of spots) {
    const dir = aim.clone().sub(from), len = dir.length();
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 9, len, 16, 1, true), mat);
    cone.position.copy(from).addScaledVector(dir, 0.5);
    cone.quaternion.setFromUnitVectors(up, dir.clone().negate().normalize());
    g.add(cone);
  }
  return g;
}

export function makeRain(count) {
  const pos = new Float32Array(count * 6);
  for (let i = 0; i < count; i++) pos.set([(rnd(i) - 0.5) * 44, rnd(i + 1) * 22, (rnd(i + 2) - 0.5) * 44], i * 6);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xbcd4ff, transparent: true, opacity: 0.35, depthWrite: false }));
  lines.frustumCulled = false;
  lines.userData.fall = (dt, x, z) => {
    for (let i = 0; i < count; i++) {
      let y = pos[i * 6 + 1] - dt * 24; if (y < 0) y += 22;
      pos[i * 6 + 1] = y; pos[i * 6 + 3] = pos[i * 6] - 0.12; pos[i * 6 + 4] = y + 0.9; pos[i * 6 + 5] = pos[i * 6 + 2];
    }
    lines.position.set(x, 0, z); geo.attributes.position.needsUpdate = true;
  };
  return lines;
}

/** Phone cameras going off in the stands, more of them after a goal. */
export function makeFlashes(scene, tex, people) {
  const pool = [];
  for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0 })); s.scale.setScalar(2.4); scene.add(s); pool.push(s); }
  let k = 0;
  let wait = 0; // never more than 2.5 flashes a second, whatever is happening (photosensitive children)
  return (dt, busy, mirror) => {
    wait -= dt;
    if (people.length && wait <= 0) { wait = busy ? 0.4 : 0.9 + Math.random(); const s = pool[k++ % pool.length], p = people[Math.floor(Math.random() * people.length)]; s.position.set(mirror(p.x), p.y + 0.6, p.z); s.material.opacity = 1; }
    for (const s of pool) if (s.material.opacity > 0) s.material.opacity = Math.max(0, s.material.opacity - dt * 2.5);
  };
}

export const REPLAY_TIME = 3.2;
/** Where the ball is along a shot, k from 0 to 1: the curl goes out and comes back. */
export function shotPoint(shot, k, out) {
  return out.set(shot.x0 + (shot.x1 - shot.x0) * k + Math.sin(k * Math.PI) * shot.curve, 0.55 + Math.sin(k * Math.PI) * 1.1 + k * shot.rise, shot.z0 + (shot.z1 - shot.z0) * k);
}
