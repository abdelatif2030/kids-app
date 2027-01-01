// Moving water for the three.js games (owner 2027-01-01, the «six prompts apart» films): real waves, sky reflection,
// a sun glitter road, foam on the crests and haze to the horizon. water.update(time, camera) once a frame.
import * as THREE from 'three';

const VERT = `
uniform float uT, uAmp; varying vec3 vW; varying vec3 vN; varying float vH;
void wave(vec2 p, vec2 d, float f, float a, float s, inout float h, inout vec2 g){
  float ph = dot(p, d) * f + uT * s; h += sin(ph) * a; g += d * f * a * cos(ph); }
void main(){
  vec4 w = modelMatrix*vec4(position,1.0);
  float h = 0.0; vec2 g = vec2(0.0);
  wave(w.xz, vec2(0.35, 0.94), 0.75, 0.075*uAmp, 1.3, h, g);
  wave(w.xz, vec2(-0.72, 0.69), 1.25, 0.04*uAmp, 1.7, h, g);
  wave(w.xz, vec2(0.96, 0.28), 2.1, 0.022*uAmp, 2.4, h, g);
  w.y += h; vH = h / (0.137*uAmp + 0.001); vN = normalize(vec3(-g.x, 1.0, -g.y)); vW = w.xyz;
  gl_Position = projectionMatrix*viewMatrix*w; }`;
const FRAG = `
uniform float uT, uFar; uniform vec3 uColor, uLow, uHigh, uSun, uSunDir; varying vec3 vW; varying vec3 vN; varying float vH;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x), mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec2 p = vW.xz; float e = 0.16;
  vec2 q = p*2.2 + vec2(uT*0.5, uT*0.35);
  float r0 = n(q);
  vec3 N = normalize(vN + vec3(r0 - n(q+vec2(e,0.0)), 0.0, r0 - n(q+vec2(0.0,e))) * 1.6);
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 4.0);
  vec3 col = uColor * (0.72 + clamp(vH, -1.0, 1.0)*0.22 + n(p*0.3 + uT*0.05)*0.4);
  col += uColor * vec3(0.4, 1.0, 0.8) * pow(clamp(vH, 0.0, 1.0), 2.0) * 0.4;
  vec3 R = reflect(-V, N);
  col = mix(col, mix(uLow, uHigh, clamp(R.y*2.2, 0.0, 1.0)), clamp(0.1 + fres*0.8, 0.0, 0.85));
  float s = max(dot(R, uSunDir), 0.0);
  col += uSun * (pow(s, 220.0)*2.6 + pow(s, 26.0)*0.25);
  col = mix(col, vec3(0.95,0.98,1.0), smoothstep(0.72, 1.05, vH*0.6 + n(p*3.0 + uT*0.4)*0.5) * 0.4);
  col = mix(col, uLow, smoothstep(uFar*0.35, uFar, length(vW.xz - cameraPosition.xz)));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

/** look: { color, low (horizon), high, sun, sunDir:[x,y,z] }. */
export function makeWater(width, depth, look, { segX = 40, segZ = 300, amp = 1, far = 120 } = {}) {
  const uniforms = {
    uT: { value: 0 }, uAmp: { value: amp }, uFar: { value: far },
    uColor: { value: new THREE.Color(look.color) }, uLow: { value: new THREE.Color(look.low) }, uHigh: { value: new THREE.Color(look.high) },
    uSun: { value: new THREE.Color(look.sun) }, uSunDir: { value: new THREE.Vector3(...look.sunDir).normalize() },
  };
  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG }));
  m.userData.keep = true;
  m.userData.dynamic = true;
  m.update = (t) => { uniforms.uT.value = t; };
  return m;
}
