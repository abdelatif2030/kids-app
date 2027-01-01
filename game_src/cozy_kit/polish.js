// One call that lifts any of the plain three.js games to the shared «film» look (owner 2027-01-01: the graphics must
// look professional): soft shadows from the game's own sun, reflections taken from its sky colour, and the glow +
// filmic colour pass of cine.js. Call once after making the renderer: polish(renderer, { lite }).
import * as THREE from 'three';
import { makeCine, envFromSky } from './cine.js';

const GROUND = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

export function polish(renderer, { lite = (globalThis.navigator?.deviceMemory ?? 4) <= 3 || (globalThis.navigator?.hardwareConcurrency ?? 4) <= 4, shadows = true, span = 18, exposure = 1.1, saturation = 1.16, glow = 0.3, env = 0.45 } = {}) {
  const draw = renderer.render.bind(renderer);
  const clear = renderer.getContextAttributes?.()?.alpha; // a see-through canvas keeps its painted page behind it
  const cine = makeCine(renderer, { lite, strength: glow, threshold: 1.2, exposure, saturation, vignette: 0.22, rays: 0 });
  if (shadows) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }
  const seen = new WeakMap(); // scene -> its sun and a frame count
  const ray = new THREE.Ray(), focus = new THREE.Vector3();
  let inside = false;

  const setUp = (scene) => {
    const state = { sun: null, offset: null, frames: 0 };
    scene.traverse((o) => { if (!state.sun && o.isDirectionalLight) state.sun = o; });
    const { sun } = state;
    if (sun && shadows && !sun.castShadow) {
      state.offset = sun.position.clone().sub(sun.target.position).normalize().multiplyScalar(40);
      sun.castShadow = true;
      sun.shadow.mapSize.setScalar(lite ? 1024 : 2048);
      const c = sun.shadow.camera;
      c.left = c.bottom = -span; c.right = c.top = span; c.near = 1; c.far = 120;
      c.updateProjectionMatrix();
      sun.shadow.bias = -0.0006;
      sun.shadow.normalBias = 0.03;
      sun.shadow.radius = 3;
      scene.add(sun.target);
    }
    if (!scene.environment && env > 0) {
      const back = scene.background?.isColor ? scene.background : scene.fog?.color ?? new THREE.Color(0xbfe3ff);
      const top = back.clone().lerp(new THREE.Color(0x3a7ad8), 0.35);
      scene.environment = envFromSky(renderer, { top: top.getHex(), horizon: back.getHex(), sunDir: [-0.5, 0.75, 0.4], sun: 0xfff0c0 }).texture;
      scene.environmentIntensity = env;
    }
    return state;
  };

  /** Things that stand up throw and take the shadow; huge floors and glows only take it. */
  const mark = (scene) => scene.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    const m = Array.isArray(o.material) ? o.material[0] : o.material;
    if (m.isShaderMaterial || m.transparent || m.isMeshBasicMaterial) return;
    o.receiveShadow = true;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    o.castShadow = (o.geometry.boundingSphere?.radius ?? 0) < 9;
  });

  renderer.render = (scene, camera) => {
    if (inside || !camera.isPerspectiveCamera || renderer.getRenderTarget() || !renderer.autoClear) { draw(scene, camera); return; }
    const seeThrough = clear && !scene.background && renderer.getClearAlpha() < 1;
    let state = seen.get(scene);
    if (!state) { state = setUp(scene); seen.set(scene, state); }
    if (shadows && state.frames++ % 40 === 0) mark(scene);
    if (state.offset) {
      // the shadow box follows what the camera is looking at
      camera.getWorldDirection(ray.direction);
      ray.origin.copy(camera.position);
      if (!ray.intersectPlane(GROUND, focus) || focus.distanceTo(camera.position) > 45) focus.copy(camera.position).addScaledVector(ray.direction, 14);
      state.sun.target.position.copy(focus);
      state.sun.position.copy(focus).add(state.offset);
    }
    if (seeThrough) { draw(scene, camera); return; }
    inside = true;
    try { cine.render(scene, camera, { time: performance.now() / 1000 }); } finally { inside = false; }
  };
  return cine;
}
