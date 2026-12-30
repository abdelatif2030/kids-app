// Moving water that mirrors the sky, and the foam each boat leaves behind.
import * as THREE from 'three';
import { fbm } from '../../cozy_kit/surfaces.js';

function ripples(size) {
  const hi = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) hi[y * size + x] = fbm(x / size, y / size, 6, 4);
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), img = g.createImageData(size, size);
  const at = (x, y) => hi[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const nx = (at(x - 1, y) - at(x + 1, y)) * 5, ny = (at(x, y - 1) - at(x, y + 1)) * 5, l = Math.hypot(nx, ny, 1), k = (y * size + x) * 4;
    img.data[k] = (nx / l) * 127 + 128; img.data[k + 1] = (ny / l) * 127 + 128; img.data[k + 2] = (1 / l) * 127 + 128; img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}

export function makeWater(color, { lite, clear }) {
  const tex = ripples(lite ? 128 : 256);
  tex.repeat.set(160 / 9, 420 / 9);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.12, metalness: clear ? 0.12 : 0.55, emissive: clear ? color : 0x000000, emissiveIntensity: clear ? 0.2 : 0, transparent: !!clear, opacity: clear ? 0.8 : 1, depthWrite: !clear, normalMap: tex, normalScale: new THREE.Vector2(0.55, 0.55), envMapIntensity: clear ? 0.55 : 1.25 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(160, 420).rotateX(-Math.PI / 2), mat);
  mesh.receiveShadow = true;
  mesh.userData.keep = true;
  return {
    mesh,
    /** The sheet follows the boat while its ripples stay put in the world, drifting slowly. */
    update(x, z, time) {
      mesh.position.set(x, 0, z + 120);
      tex.offset.set((x / 9 + time * 0.035) % 1, (-(z + 120) / 9 + time * 0.06) % 1);
    },
    dispose() { tex.dispose(); },
  };
}

function foamTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d'), img = g.createImageData(64, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 64; x++) {
    const u = x / 63, edge = Math.max(0, 1 - Math.abs(Math.abs(u - 0.5) - 0.38) / 0.12), mid = Math.max(0, 1 - Math.abs(u - 0.5) / 0.2) * 0.7;
    const n = fbm(x / 64, y / 128, 9, 3);
    const k = (y * 64 + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = 255;
    img.data[k + 3] = Math.max(0, Math.min(255, (edge * 1.3 + mid) * (n - 0.28) * 640));
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** A widening ribbon of foam along where the stern has been. */
export function makeWake(scene, tint = 0xffffff) {
  const N = 30;
  const pos = new Float32Array(N * 6), uv = new Float32Array(N * 4), col = new Float32Array(N * 8), idx = [];
  for (let i = 0; i < N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 4));
  g.setIndex(idx);
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: tint, map: foamTexture(), transparent: true, depthWrite: false, vertexColors: true, side: THREE.DoubleSide }));
  mesh.frustumCulled = false; mesh.userData.keep = true;
  scene.add(mesh);
  let trail = [];
  return {
    update(x, z, speed, time) {
      if (!trail.length || z - trail[0].z > 0.9) trail.unshift({ x, z });
      trail = trail.slice(0, N - 1);
      const pts = [{ x, z }, ...trail];
      for (let i = 0; i < N; i++) {
        const p = pts[Math.min(i, pts.length - 1)];
        const half = 0.7 + i * 0.27, fade = Math.max(0, 1 - i / (N - 1)) * Math.min(1, speed / 9) * 0.95;
        pos.set([p.x - half, 0.05, p.z, p.x + half, 0.05, p.z], i * 6);
        const v = (p.z - time * 2) / 6;
        uv.set([0, v, 1, v], i * 4);
        col.set([1, 1, 1, fade, 1, 1, 1, fade], i * 8);
      }
      for (const n of ['position', 'uv', 'color']) g.attributes[n].needsUpdate = true;
    },
  };
}
