// The water: a living surface with rolling waves, sky reflection, sun glitter, light nets in the shallows, foam along
// the banks and a wake round every swimmer; the under-water sea floor with dancing caustics.
import * as THREE from 'three';

const NOISE = `
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
// a moving net of light, like sun through ripples
float net(vec2 p, float t){
  vec2 q = p + vec2(vn(p*0.9 + t*0.35), vn(p*0.9 - t*0.3 + 7.0))*1.5;
  float a = abs(vn(q*1.3 + t*0.2) - 0.5);
  float b = abs(vn(q*1.3 - t*0.25 + 3.0) - 0.5);
  return pow(1.0 - min(a, b)*2.0, 7.0);
}`;

/** Height of the rolling waves at a point: the same sum in the shader and in the game (so swimmers bob with it). */
export function waveY(x, z, t, amp) {
  return amp * (Math.sin(x * 0.55 + t * 1.7) * 0.5 + Math.sin(z * 0.38 + t * 2.1) * 0.7 + Math.sin((x + z) * 0.9 - t * 2.6) * 0.25);
}

const c3 = (h) => new THREE.Color(h);

/** theme: { deep, shallow, foam, sky: {mid, horizon, sun, sunDir}, fog, fogNear, fogFar, amp, flow, channel } */
export function makeWater(theme, { bendA = 0, bendB = 0, half = 7, lite = false, banks = true } = {}) {
  const uniforms = {
    time: { value: 0 }, amp: { value: theme.amp ?? 0.1 }, flow: { value: theme.flow ?? 0 },
    deep: { value: c3(theme.deep) }, shallow: { value: c3(theme.shallow) }, foam: { value: c3(theme.foam ?? 0xffffff) },
    skyMid: { value: c3(theme.sky.mid) }, skyHor: { value: c3(theme.sky.horizon) }, sunColor: { value: c3(theme.sky.sun) },
    sunDir: { value: new THREE.Vector3(...theme.sky.sunDir).normalize() },
    fogColor: { value: c3(theme.fog) }, fogNear: { value: theme.fogNear }, fogFar: { value: theme.fogFar },
    bend: { value: new THREE.Vector2(bendA, bendB) }, halfW: { value: half }, banks: { value: banks ? 1 : 0 },
    glowAmt: { value: theme.glow ?? 0 },
    wakes: { value: Array.from({ length: 6 }, () => new THREE.Vector3(999, 999, 0)) },
  };
  const m = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      uniform float time, amp; varying vec3 vW; varying vec2 vSlope;
      void main(){
        vec4 w = modelMatrix * vec4(position, 1.0);
        float t = time;
        w.y += amp*(sin(w.x*0.55 + t*1.7)*0.5 + sin(w.z*0.38 + t*2.1)*0.7 + sin((w.x+w.z)*0.9 - t*2.6)*0.25);
        float c = cos((w.x+w.z)*0.9 - t*2.6)*0.225;
        vSlope = amp*vec2(cos(w.x*0.55 + t*1.7)*0.275 + c, cos(w.z*0.38 + t*2.1)*0.266 + c);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      uniform float time, flow, halfW, banks, fogNear, fogFar, glowAmt;
      uniform vec3 deep, shallow, foam, skyMid, skyHor, sunColor, sunDir, fogColor, wakes[6];
      uniform vec2 bend;
      varying vec3 vW; varying vec2 vSlope;
      ${NOISE}
      void main(){
        float s = -vW.z;
        vec2 p = vW.xz + vec2(0.0, -time*flow);
        float e = 0.18;
        vec2 r1 = p*1.25 + vec2(time*0.55, time*0.4);
        vec2 r2 = p*2.9 - vec2(time*0.7, -time*0.5);
        float n0 = vn(r1) + vn(r2)*0.5;
        vec2 grad = vec2(vn(r1+vec2(e,0)) + vn(r2+vec2(e,0))*0.5 - n0, vn(r1+vec2(0,e)) + vn(r2+vec2(0,e))*0.5 - n0) / e;
        vec3 n = normalize(vec3(-(vSlope.x + grad.x*0.11), 1.0, -(vSlope.y + grad.y*0.11)));
        vec3 view = normalize(cameraPosition - vW);
        float cx = bend.x*sin(s/70.0) + bend.y*sin(s/29.0);
        float off = abs(vW.x - cx);
        float edge = smoothstep(halfW - 3.5, halfW + 1.0, off) * banks;
        vec3 col = mix(deep, shallow, clamp(0.28 + edge*0.6 + (vn(p*0.08)-0.5)*0.5, 0.0, 1.0));
        col += shallow * net(p*0.55, time) * (0.22 + edge*0.3);
        vec3 refl = reflect(-view, n);
        vec3 sky = mix(skyHor, skyMid, clamp(refl.y*2.2, 0.0, 1.0));
        float fres = 0.06 + 0.75*pow(1.0 - clamp(dot(view, n), 0.0, 1.0), 4.0);
        col = mix(col, sky, fres);
        float spec = pow(max(dot(refl, sunDir), 0.0), 140.0);
        col += sunColor * (spec*2.4 + step(0.86, vn(p*5.0 + time*1.4))*pow(max(dot(refl, sunDir),0.0), 14.0)*1.3);
        // foam: by the banks, in fast water, and behind every swimmer
        float fn = vn(p*2.2 + vec2(0.0, time*0.8))*0.65 + vn(p*5.5 - time)*0.35;
        float f = banks * smoothstep(halfW + 0.1, halfW + 1.1, off) * smoothstep(0.42, 0.7, fn);
        if (flow > 0.5) f += smoothstep(0.7, 0.82, vn(vec2(vW.x*1.3, (vW.z - time*flow*2.0)*0.22))) * smoothstep(0.35, 0.65, fn) * 0.7;
        for (int i = 0; i < 6; i++) {
          vec3 k = wakes[i];
          if (k.z <= 0.0) continue;
          vec2 d = vW.xz - k.xy;
          float back = max(d.y, 0.0);
          float spread = 0.45 + back*0.28;
          float trail = (1.0 - smoothstep(0.0, 6.5, back)) * step(-0.9, d.y) * smoothstep(spread + 0.35, spread, abs(d.x));
          float vee = smoothstep(0.32, 0.0, abs(abs(d.x) - spread)) * 0.8 + smoothstep(spread, 0.0, abs(d.x)) * 0.55;
          float ring = smoothstep(0.35, 0.0, abs(length(d*vec2(1.0, 0.75)) - 0.75));
          f += k.z * (trail*vee*smoothstep(0.25, 0.62, fn) + ring*smoothstep(0.3, 0.6, fn)*0.8);
        }
        col = mix(col, foam, clamp(f, 0.0, 0.95));
        col += shallow * glowAmt * net(p*0.4, time*0.7) * 1.6;
        float fd = smoothstep(fogNear, fogFar, length(cameraPosition - vW));
        col = mix(col, fogColor, fd);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const geo = new THREE.PlaneGeometry(300, 260, lite ? 110 : 190, lite ? 100 : 170);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, m);
  mesh.frustumCulled = false;
  mesh.userData.dynamic = true;
  mesh.userData.keepMesh = true;
  /** Keeps the sheet under the camera (snapped so the waves do not swim). */
  mesh.follow = (x, z) => mesh.position.set(Math.round(x / 2) * 2, 0, Math.round((z - 95) / 2) * 2);
  mesh.uniforms = uniforms;
  return mesh;
}

/** The surface seen from under the water: a bright rippling ceiling. */
export function makeCeiling(color, light) {
  const m = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, color: { value: c3(color) }, light: { value: c3(light) } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: `
      uniform float time; uniform vec3 color, light; varying vec3 vW;
      ${NOISE}
      void main(){
        float a = net(vW.xz*0.32, time);
        float d = length(cameraPosition - vW);
        vec3 col = mix(color, light, a*0.9 + vn(vW.xz*0.12 + time*0.2)*0.35);
        gl_FragColor = vec4(col, (0.88 - a*0.2) * (1.0 - smoothstep(35.0, 80.0, d)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, side: THREE.DoubleSide, depthWrite: false,
  });
  const geo = new THREE.PlaneGeometry(160, 200);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, m);
  mesh.frustumCulled = false;
  mesh.userData.keepMesh = true;
  mesh.userData.dynamic = true;
  return mesh;
}

/** A sea-floor (or pool-floor) material with caustic light playing over it. */
export function causticMaterial(opts, timeUniform, strength = 0.7) {
  const m = new THREE.MeshStandardMaterial(opts);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.cTime = timeUniform;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCW;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCW = (modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nuniform float cTime; varying vec3 vCW;\n${NOISE}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(0.55, 0.95, 1.0) * net(vCW.xz*0.55, cTime) * ${strength.toFixed(2)};`);
  };
  m.customProgramCacheKey = () => `caustic${strength}`;
  return m;
}
