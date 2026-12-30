// The "film" look shared by the three.js games: a sky dome with a sun, reflections taken from that sky, one soft
// shadow that follows the player, and a last pass with glow (bloom), sun rays, filmic tone mapping and a light colour
// grade. No add-ons, so it builds through the shared-three shim. `lite` (phones) keeps the glow small and drops the rays.
import * as THREE from 'three';

const c3 = (hex) => new THREE.Color(hex);

const SKY_VERT = 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }';
const SKY_FRAG = `
uniform vec3 top, mid, horizon, sunColor, sunDir, cloudColor; uniform float clouds, stars;
varying vec3 vD;
float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec3 d = normalize(vD);
  float h = max(d.y, 0.0);
  vec3 col = mix(horizon, mid, smoothstep(0.0, 0.09, h));
  col = mix(col, top, smoothstep(0.07, 0.42, h));
  float s = max(dot(d, sunDir), 0.0);
  col += sunColor * (pow(s, 8.0) * 0.28 + pow(s, 90.0) * 0.7 + smoothstep(0.9990, 0.9996, s) * 7.0);
  if (clouds > 0.0 && d.y > 0.01) {
    vec2 p = d.xz / (d.y + 0.14) * 1.5;
    float n = vn(p) * 0.55 + vn(p * 2.3) * 0.3 + vn(p * 5.1) * 0.15;
    float m = smoothstep(0.52, 0.82, n) * clouds * smoothstep(0.01, 0.12, d.y);
    col = mix(col, cloudColor + sunColor * pow(s, 6.0) * 0.6, m);
  }
  if (stars > 0.0 && d.y > 0.05) {
    vec2 g = floor(d.xz / (d.y + 0.2) * 160.0);
    col += vec3(step(0.996, h21(g))) * stars * smoothstep(0.05, 0.3, d.y);
  }
  gl_FragColor = vec4(col, 1.0);
}`;

/** look: { top, mid, horizon, sun, sunDir:[x,y,z], clouds, cloudColor, stars } (hex colours) */
export function skyMaterial(look) {
  return new THREE.ShaderMaterial({
    vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: c3(look.top) }, mid: { value: c3(look.mid) }, horizon: { value: c3(look.horizon) },
      sunColor: { value: c3(look.sun) }, sunDir: { value: new THREE.Vector3(...look.sunDir).normalize() },
      clouds: { value: look.clouds || 0 }, cloudColor: { value: c3(look.cloudColor || 0xffffff) }, stars: { value: look.stars || 0 },
    },
  });
}

/** The sky that follows the camera (call `sky.follow(camera)` every frame). */
export function makeSkyDome(look) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 18), skyMaterial(look));
  m.renderOrder = -20;
  m.frustumCulled = false;
  m.userData.keep = true;
  m.userData.dynamic = true;
  m.follow = (cam) => m.position.copy(cam.position);
  return m;
}

/** Reflections for paint, chrome, glass and water: a small environment map of the sky above a ground colour. */
export function envFromSky(renderer, look, ground = 0x8a6a48) {
  const pm = new THREE.PMREMGenerator(renderer);
  const s = new THREE.Scene();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 18), skyMaterial(look));
  const floor = new THREE.Mesh(new THREE.CircleGeometry(48, 24), new THREE.MeshBasicMaterial({ color: ground }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2;
  s.add(sky, floor);
  const rt = pm.fromScene(s, 0.02);
  sky.geometry.dispose(); sky.material.dispose(); floor.geometry.dispose(); floor.material.dispose();
  pm.dispose();
  return rt;
}

/** One sun with a soft shadow in a box around the player (call `sun.follow(x, z)` every frame). */
export function makeSun(scene, look, { lite = false, span = 34, shadows = true } = {}) {
  const sun = new THREE.DirectionalLight(look.sunLight ?? look.sun, look.sunPower ?? 2.4);
  const dir = new THREE.Vector3(...(look.lightDir || look.sunDir)).normalize();
  if (shadows) {
    sun.castShadow = true;
    const n = lite ? 1024 : 2048;
    sun.shadow.mapSize.set(n, n);
    const c = sun.shadow.camera;
    c.left = c.bottom = -span; c.right = c.top = span; c.near = 1; c.far = 220;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.03;
    sun.shadow.radius = 3;
  }
  scene.add(sun, sun.target);
  const texel = (span * 2) / (lite ? 1024 : 2048);
  sun.follow = (x, z) => {
    const px = Math.round(x / texel) * texel, pz = Math.round(z / texel) * texel; // no shimmering edges
    sun.target.position.set(px, 0, pz);
    sun.position.set(px + dir.x * 90, dir.y * 90, pz + dir.z * 90);
  };
  sun.follow(0, 0);
  return sun;
}

const QUAD_VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const BRIGHT = `
uniform sampler2D tex; uniform float threshold; varying vec2 vUv;
void main(){ vec3 c = texture2D(tex, vUv).rgb; float l = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(min(c * smoothstep(threshold, threshold + 0.6, l), vec3(6.0)), 1.0); }`;
const BLUR = `
uniform sampler2D tex; uniform vec2 step_; varying vec2 vUv;
void main(){
  vec3 c = texture2D(tex, vUv).rgb * 0.227;
  c += (texture2D(tex, vUv + step_ * 1.385).rgb + texture2D(tex, vUv - step_ * 1.385).rgb) * 0.316;
  c += (texture2D(tex, vUv + step_ * 3.231).rgb + texture2D(tex, vUv - step_ * 3.231).rgb) * 0.070;
  gl_FragColor = vec4(c, 1.0);
}`;
const FINAL = `
uniform sampler2D tex, glow, glow2; uniform float strength, exposure, saturation, vignette, rays, blur, time;
uniform vec3 tint; uniform vec2 sunUV; varying vec2 vUv;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec3 c = texture2D(tex, vUv).rgb;
  vec2 d = vUv - vec2(0.5);
  if (blur > 0.001) { // speed blur at the edges only, the car in the middle stays sharp
    float k = blur * smoothstep(0.12, 0.6, dot(d, d) * 2.0);
    vec3 s = c;
    for (int i = 1; i < 5; i++) s += texture2D(tex, vUv - d * k * float(i) * 0.035).rgb;
    c = s / 5.0;
  }
  c += (texture2D(glow, vUv).rgb * 0.7 + texture2D(glow2, vUv).rgb) * strength;
  if (rays > 0.001) {
    vec2 st = (sunUV - vUv) / 14.0; vec2 p = vUv; float w = 1.0; vec3 r = vec3(0.0);
    for (int i = 0; i < 14; i++) { p += st; r += texture2D(glow, p).rgb * w; w *= 0.88; }
    c += r * rays * 0.11;
  }
  c = aces(c * exposure * tint);
  float g = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(g), c, saturation);
  c *= 1.0 - vignette * smoothstep(0.18, 0.75, dot(d, d));
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c += (fract(sin(dot(vUv * 91.7 + time, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}`;

/** The last pass. cine.render(scene, camera, {sunDir, blur, time}) instead of renderer.render. */
export function makeCine(renderer, { lite = false, strength = 0.55, exposure = 1, saturation = 1.08, vignette = 0.28, rays = 0.6, threshold = 1.15, tint = 0xffffff } = {}) {
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  const quadScene = new THREE.Scene();
  quadScene.add(quad);
  const sm = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: QUAD_VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
  const bright = sm(BRIGHT, { tex: { value: null }, threshold: { value: threshold } });
  const blurM = sm(BLUR, { tex: { value: null }, step_: { value: new THREE.Vector2() } });
  const fin = sm(FINAL, {
    tex: { value: null }, glow: { value: null }, glow2: { value: null }, strength: { value: strength }, exposure: { value: exposure },
    saturation: { value: saturation }, vignette: { value: vignette }, rays: { value: 0 }, blur: { value: 0 }, time: { value: 0 },
    tint: { value: c3(tint) }, sunUV: { value: new THREE.Vector2(0.5, 0.8) },
  });
  const rt = (samples) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples, depthBuffer: samples > 0 });
  const main = rt(lite ? 2 : 4);
  const a = rt(0), b = rt(0), a2 = rt(0), b2 = rt(0);
  const size = new THREE.Vector2();
  let w = 0, h = 0;
  const fit = () => {
    renderer.getDrawingBufferSize(size);
    if (size.x === w && size.y === h) return;
    w = size.x; h = size.y;
    main.setSize(w, h);
    const q = lite ? 6 : 4;
    a.setSize(Math.max(2, w / q | 0), Math.max(2, h / q | 0)); b.setSize(a.width, a.height);
    a2.setSize(Math.max(2, a.width / 2 | 0), Math.max(2, a.height / 2 | 0)); b2.setSize(a2.width, a2.height);
  };
  const pass = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(quadScene, quadCam); };
  const blur = (src, tmp, dst) => {
    blurM.uniforms.tex.value = src.texture; blurM.uniforms.step_.value.set(1 / tmp.width, 0); pass(blurM, tmp);
    blurM.uniforms.tex.value = tmp.texture; blurM.uniforms.step_.value.set(0, 1 / dst.height); pass(blurM, dst);
  };
  const sunPos = new THREE.Vector3();
  const fwd = new THREE.Vector3();
  return {
    uniforms: fin.uniforms,
    render(scene, camera, { sunDir = null, blur: speed = 0, time = 0 } = {}) {
      fit();
      renderer.setRenderTarget(main);
      renderer.render(scene, camera);
      bright.uniforms.tex.value = main.texture;
      pass(bright, a);
      blur(a, b, a);
      blurM.uniforms.tex.value = a.texture; blurM.uniforms.step_.value.set(0, 0); pass(blurM, a2);
      blur(a2, b2, a2);
      let ray = 0;
      if (!lite && sunDir && rays > 0) {
        camera.getWorldDirection(fwd);
        const facing = fwd.dot(sunPos.copy(sunDir));
        if (facing > 0.2) {
          sunPos.multiplyScalar(1000).add(camera.position).project(camera);
          fin.uniforms.sunUV.value.set(sunPos.x * 0.5 + 0.5, sunPos.y * 0.5 + 0.5);
          ray = rays * Math.min(1, (facing - 0.2) * 2);
        }
      }
      fin.uniforms.tex.value = main.texture;
      fin.uniforms.glow.value = a.texture;
      fin.uniforms.glow2.value = a2.texture;
      fin.uniforms.rays.value = ray;
      fin.uniforms.blur.value = lite ? speed * 0.6 : speed;
      fin.uniforms.time.value = time % 10;
      pass(fin, null);
    },
    dispose() { for (const t of [main, a, b, a2, b2]) t.dispose(); quad.geometry.dispose(); for (const m of [bright, blurM, fin]) m.dispose(); },
  };
}
