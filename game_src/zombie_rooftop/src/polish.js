// Shared cinematic finish for every three.js game (visual layer only, never touches sim.js).
// Usage: wrap the renderer: this.renderer = polishRenderer(new THREE.WebGLRenderer({...}), { preset: 'warm' }).
// It hooks renderer.render(scene, camera): the frame goes through HDR render -> bloom -> filmic tone map -> colour grade + vignette.
// Add ?nopolish=1 to the URL to see the game without it (used for before/after demo videos).
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';


// Emoji everywhere: bundle Twemoji (colour) as a unicode-range fallback of the game font, so icons render identically on every device.
if (typeof document !== 'undefined' && !document.getElementById('tw-emoji-font')) {
  const st = document.createElement('style'); st.id = 'tw-emoji-font';
  const u = new URL('../../fonts/TwemojiMozilla.ttf', location.href).href;
  const R = 'U+1F000-1FAFF,U+2600-27BF,U+2B00-2BFF,U+2300-23FF,U+FE0F,U+200D,U+2122,U+2139,U+2194-21AA,U+2934-2935,U+3030,U+303D,U+3297,U+3299,U+00A9,U+00AE,U+203C,U+2049,U+25AA-25FE';
  st.textContent = `@font-face{font-family:Tajawal;src:url(${u});unicode-range:${R};font-weight:100 900;font-display:swap}`;
  document.head.appendChild(st);
  // games register their own 'Tajawal' FontFace (no unicode-range) which would shadow the emoji face above: re-add emoji last
  try {
    const origAdd = document.fonts.add.bind(document.fonts);
    document.fonts.add = (f) => {
      const r = origAdd(f);
      if (f && !f.__tw && String(f.family).replace(/["']/g, '') === 'Tajawal') {
        const e = new FontFace('Tajawal', `url(${u})`, { unicodeRange: R, weight: '100 900' });
        e.__tw = 1; e.load().then(() => origAdd(e)).catch(() => {});
      }
      return r;
    };
  } catch (_) { /* old browser */ }
}

// Drawn icons (CSS only) for the emoji every menu/HUD reuses: lock, star, coin. A DOM observer swaps them in, so every game
// gets the same crisp icons on every device with no per-game edits.
if (typeof document !== 'undefined' && !document.getElementById('tw-icons')) {
  const st = document.createElement('style'); st.id = 'tw-icons';
  st.textContent = `.tw-lock{display:inline-block;position:relative;width:.85em;height:.62em;background:linear-gradient(#f2f6fc,#b8c6dc);border-radius:.12em;vertical-align:-.04em;margin:.25em .2em 0}
.tw-lock::before{content:"";position:absolute;left:18%;top:-.42em;width:64%;height:.5em;border:.13em solid #c9d6ea;border-bottom:0;border-radius:.4em .4em 0 0;box-sizing:border-box}
.tw-lock::after{content:"";position:absolute;left:44%;top:.18em;width:12%;height:.22em;background:#5a6a88;border-radius:.1em}
.tw-star{display:inline-block;width:.95em;height:.95em;background:linear-gradient(#ffe680,#ffb300);clip-path:polygon(50% 0,62% 36%,100% 38%,70% 60%,80% 100%,50% 76%,20% 100%,30% 60%,0 38%,38% 36%);vertical-align:-.12em;margin:0 .08em}
.tw-coin{display:inline-block;width:.88em;height:.88em;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff1a8,#f5b400 60%,#c98400);border:.09em solid #b87400;box-sizing:border-box;vertical-align:-.12em;margin:0 .1em;position:relative}
.tw-heart{display:inline-block;width:.9em;height:.82em;background:linear-gradient(#ff8aa0,#e8284a);clip-path:path('M.45em .8em C-.3em .25 .1em -.15em .45em .2em C.8em -.15em 1.2em .25em .45em .8em');vertical-align:-.1em;margin:0 .1em;clip-path:polygon(50% 100%,8% 55%,0 30%,10% 8%,30% 0,50% 18%,70% 0,90% 8%,100% 30%,92% 55%)}
.tw-pause{display:inline-block;width:.8em;height:.8em;vertical-align:-.1em;background:linear-gradient(90deg,#fff 0 36%,transparent 36% 64%,#fff 64% 100%);border-radius:.1em;margin:0 .05em}
.tw-up{display:inline-block;width:.8em;height:.9em;background:linear-gradient(#fff,#d8e8ff);clip-path:polygon(50% 0,100% 50%,66% 50%,66% 100%,34% 100%,34% 50%,0 50%);vertical-align:-.1em;margin:0 .1em}
.tw-flag{display:inline-block;width:.85em;height:.9em;background:linear-gradient(90deg,#fff 0 12%,transparent 12%),linear-gradient(45deg,#222 25%,#fff 25% 50%,#222 50% 75%,#fff 75%);background-size:100% 100%,.3em .3em;clip-path:polygon(0 0,100% 10%,100% 60%,12% 70%,12% 100%,0 100%);vertical-align:-.1em;margin:0 .1em}
.tw-coin::after{content:"";position:absolute;inset:.17em;border:.07em solid rgba(150,90,0,.55);border-radius:50%}
.tw-gun{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Crect x=%223%22 y=%229%22 width=%2215%22 height=%226%22 rx=%222%22 fill=%22%236ad0ff%22/%3E%3Crect x=%2215%22 y=%2210%22 width=%227%22 height=%224%22 rx=%221.5%22 fill=%22%232a7ad8%22/%3E%3Crect x=%226%22 y=%2214%22 width=%225%22 height=%228%22 rx=%222%22 fill=%22%23f2c230%22/%3E%3Ccircle cx=%2220%22 cy=%2212%22 r=%221.2%22 fill=%22%23fff%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-bomb{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Ccircle cx=%2211%22 cy=%2214%22 r=%228%22 fill=%22%232a2a3a%22/%3E%3Ccircle cx=%228%22 cy=%2211%22 r=%222.2%22 fill=%22%236a6a88%22/%3E%3Crect x=%2214%22 y=%222%22 width=%224%22 height=%226%22 rx=%221%22 fill=%22%23b08a50%22 transform=%22rotate%2835 16 5%29%22/%3E%3Ccircle cx=%2220%22 cy=%223%22 r=%222.3%22 fill=%22%23ffb300%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-rocket{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M12 1c4 3 5 8 4 13H8c-1-5 0-10 4-13z%22 fill=%22%23f2f6fc%22/%3E%3Ccircle cx=%2212%22 cy=%228%22 r=%222%22 fill=%22%232a7ad8%22/%3E%3Cpath d=%22M8 11l-4 6 4-1zM16 11l4 6-4-1z%22 fill=%22%23e8327a%22/%3E%3Cpath d=%22M9 15h6l-3 8z%22 fill=%22%23ffb300%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-fire{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cg stroke=%22%23ff6aa8%22 stroke-width=%222.4%22 stroke-linecap=%22round%22%3E%3Cpath d=%22M12 12V3%22/%3E%3Cpath d=%22M12 12l7-6%22/%3E%3Cpath d=%22M12 12L5 6%22/%3E%3Cpath d=%22M12 12l9 1%22/%3E%3Cpath d=%22M12 12L3 13%22/%3E%3C/g%3E%3Ccircle cx=%2212%22 cy=%2213%22 r=%222.5%22 fill=%22%23ffe680%22/%3E%3Cg fill=%22%235ae8ff%22%3E%3Ccircle cx=%2212%22 cy=%223%22 r=%221.8%22/%3E%3Ccircle cx=%2219%22 cy=%226%22 r=%221.8%22/%3E%3Ccircle cx=%225%22 cy=%226%22 r=%221.8%22/%3E%3C/g%3E%3C/svg%3E") center/contain no-repeat}
.tw-shoe{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M2 10h6l3 3h6c3 0 5 2 5 5v2H2z%22 fill=%22%23e8327a%22/%3E%3Cpath d=%22M2 18h20v3H2z%22 fill=%22%23fff%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-bolt{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M13 1L4 14h7l-2 9 11-14h-7z%22 fill=%22%23ffd21a%22 stroke=%22%23c88a00%22 stroke-width=%221%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-vest{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M7 2l5 3 5-3 4 4-3 4v12H6V10L3 6z%22 fill=%22%23ff9a1a%22/%3E%3Cpath d=%22M9 10h6v10H9z%22 fill=%22%23ffd27a%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-magnet{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M4 4h5v9a3 3 0 006 0V4h5v9a8 8 0 01-16 0z%22 fill=%22%23e8327a%22/%3E%3Crect x=%224%22 y=%223%22 width=%225%22 height=%224%22 fill=%22%23dfe6f2%22/%3E%3Crect x=%2215%22 y=%223%22 width=%225%22 height=%224%22 fill=%22%23dfe6f2%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-bulb{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z%22 fill=%22%23ffe680%22/%3E%3Crect x=%228.5%22 y=%2218%22 width=%227%22 height=%222.5%22 rx=%221%22 fill=%22%23b8c6dc%22/%3E%3Crect x=%2210%22 y=%2221%22 width=%224%22 height=%222%22 rx=%221%22 fill=%22%238a9ab8%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-gift{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Crect x=%223%22 y=%229%22 width=%2218%22 height=%2212%22 rx=%222%22 fill=%22%23e8327a%22/%3E%3Crect x=%222%22 y=%226%22 width=%2220%22 height=%225%22 rx=%221.5%22 fill=%22%23ff6aa8%22/%3E%3Crect x=%2210.5%22 y=%226%22 width=%223%22 height=%2215%22 fill=%22%23ffe680%22/%3E%3Cpath d=%22M12 6C8 1 5 4 8 6zM12 6c4-5 7-2 4 0z%22 fill=%22%23ffe680%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-check{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Ccircle cx=%2212%22 cy=%2212%22 r=%2210%22 fill=%22%233aa82a%22/%3E%3Cpath d=%22M6.5 12.5l4 4 7-8%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%223%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-crown{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M2 20V7l5 5 5-9 5 9 5-5v13z%22 fill=%22%23ffc21a%22 stroke=%22%23c88a00%22 stroke-width=%221%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-mute{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M3 9h4l5-4v14l-5-4H3z%22 fill=%22%23fff%22/%3E%3Cpath d=%22M15 9l6 6M21 9l-6 6%22 stroke=%22%23fff%22 stroke-width=%222.4%22 stroke-linecap=%22round%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-spk{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M3 9h4l5-4v14l-5-4H3z%22 fill=%22%23fff%22/%3E%3Cpath d=%22M15 8a5 5 0 010 8M18 5a9 9 0 010 14%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%222.2%22 stroke-linecap=%22round%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-blast{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M12 1l2.5 6.5L21 5l-3 6.5L23 14l-6.5 1.5L18 22l-6-4-6 4 1.5-6.5L1 14l5-2.5L3 5l6.5 2.5z%22 fill=%22%23ff9a1a%22/%3E%3Ccircle cx=%2212%22 cy=%2212%22 r=%223.5%22 fill=%22%23ffe680%22/%3E%3C/svg%3E") center/contain no-repeat}
.tw-arrow{display:inline-block;width:1em;height:1em;vertical-align:-.12em;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M2 9h12V4l8 8-8 8v-5H2z%22 fill=%22%235ae8ff%22/%3E%3C/svg%3E") center/contain no-repeat}
`;
  document.head.appendChild(st);
  const RE = /(\u{1F512}|\u2B50|\u{1FA99}|\u2764|\u23F8|\u2B06|\u{1F3C1}|\u{1F52B}|\u{1F4A3}|\u{1F680}|\u{1F386}|\u{1F45F}|\u{26A1}|\u{1F9BA}|\u{1F9F2}|\u{1F4A1}|\u{1F381}|\u{2705}|\u{1F451}|\u{1F507}|\u{1F50A}|\u{2739}|\u{279C})\uFE0F?/gu;
  const CLS = { '\u{1F512}': 'tw-lock', '\u2B50': 'tw-star', '\u{1FA99}': 'tw-coin', '\u2764': 'tw-heart', '\u23F8': 'tw-pause', '\u2B06': 'tw-up', '\u{1F3C1}': 'tw-flag', '\u{1F52B}': 'tw-gun', '\u{1F4A3}': 'tw-bomb', '\u{1F680}': 'tw-rocket', '\u{1F386}': 'tw-fire', '\u{1F45F}': 'tw-shoe', '\u{26A1}': 'tw-bolt', '\u{1F9BA}': 'tw-vest', '\u{1F9F2}': 'tw-magnet', '\u{1F4A1}': 'tw-bulb', '\u{1F381}': 'tw-gift', '\u{2705}': 'tw-check', '\u{1F451}': 'tw-crown', '\u{1F507}': 'tw-mute', '\u{1F50A}': 'tw-spk', '\u{2739}': 'tw-blast', '\u{279C}': 'tw-arrow' };
  const sweep = () => {
    if (!document.body) return;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const hits = [];
    for (let n = w.nextNode(); n; n = w.nextNode()) { const pt = n.parentNode; if (pt && /^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(pt.nodeName)) continue; RE.lastIndex = 0; if (RE.test(n.nodeValue)) hits.push(n); }
    for (const n of hits) {
      const frag = document.createDocumentFragment(); let last = 0; const t = n.nodeValue; RE.lastIndex = 0; let m;
      while ((m = RE.exec(t))) { if (m.index > last) frag.append(t.slice(last, m.index)); const sp = document.createElement('span'); sp.className = CLS[m[1]]; frag.append(sp); last = m.index + m[0].length; }
      if (last < t.length) frag.append(t.slice(last));
      n.parentNode.replaceChild(frag, n);
    }
  };
  let pend = 0;
  const kick = () => { if (pend) return; pend = setTimeout(() => { pend = 0; sweep(); }, 30); };
  const go = () => { new MutationObserver(kick).observe(document.body, { childList: true, subtree: true, characterData: true }); sweep(); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
}

const PRESETS = {
  // bloom: [strength, radius, threshold]; grade: contrast, saturation, warm(+)/cool(-) tint, vignette
  warm: { bloom: [0.32, 0.55, 0.82], contrast: 1.08, sat: 1.12, tint: 0.05, vig: 0.38, exposure: 1.0 },
  fresh: { bloom: [0.28, 0.5, 0.85], contrast: 1.06, sat: 1.1, tint: -0.015, vig: 0.32, exposure: 1.0 },
  night: { bloom: [0.55, 0.7, 0.7], contrast: 1.12, sat: 1.08, tint: -0.04, vig: 0.5, exposure: 1.05 },
  candy: { bloom: [0.4, 0.6, 0.78], contrast: 1.05, sat: 1.18, tint: 0.02, vig: 0.3, exposure: 1.0 },
  epic: { bloom: [0.38, 0.6, 0.8], contrast: 1.14, sat: 1.1, tint: 0.035, vig: 0.45, exposure: 1.02 },
};

const GradeShader = {
  uniforms: { tDiffuse: { value: null }, contrast: { value: 1.08 }, sat: { value: 1.1 }, tint: { value: 0.04 }, vig: { value: 0.4 }, time: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float contrast, sat, tint, vig, time; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, sat);
      c = (c - 0.5) * contrast + 0.5;
      // split tone: warm highlights, cool-teal shadows
      c += vec3(tint, tint * 0.35, -tint) * smoothstep(0.35, 1.0, l);
      c += vec3(-tint * 0.4, 0.0, tint * 0.5) * (1.0 - smoothstep(0.0, 0.4, l)) * 0.6;
      vec2 d = vUv - 0.5; float v = 1.0 - vig * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      c *= v;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`,
};


// Floating light motes (pollen / sparkle / snow-like) anchored in world space around the camera: adds depth and life to every scene.
const MOTE_COLORS = { warm: 0xfff1c2, fresh: 0xe6f6ff, night: 0xbfd8ff, candy: 0xffd1f0, epic: 0xffe2a8 };
function makeMotes(scene, camera, name, rec) {
  const R = Math.min(60, Math.max(6, (camera.far || 300) * 0.035));
  const N = 110;
  const pos = new Float32Array(N * 3), vel = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = camera.position.x + (Math.random() - 0.5) * 2 * R; pos[i * 3 + 1] = camera.position.y + (Math.random() - 0.5) * R; pos[i * 3 + 2] = camera.position.z + (Math.random() - 0.5) * 2 * R;
    vel[i * 3] = (Math.random() - 0.5) * 0.25; vel[i * 3 + 1] = 0.05 + Math.random() * 0.25; vel[i * 3 + 2] = (Math.random() - 0.5) * 0.25;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
  const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.PointsMaterial({ map: tex, color: MOTE_COLORS[name] || 0xfff1c2, size: R * 0.045, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, sizeAttenuation: true });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 999; pts.name = '__motes';
  scene.add(pts);
  return { pts, pos, vel, R, N };
}
function stepMotes(M, camera, dt) {
  const { pos, vel, R, N } = M;
  for (let i = 0; i < N; i++) {
    for (let a = 0; a < 3; a++) {
      const k = i * 3 + a; pos[k] += vel[k] * dt * (a === 1 ? R * 0.1 : R * 0.12);
      const lim = a === 1 ? R * 0.5 : R; const rel = pos[k] - [camera.position.x, camera.position.y, camera.position.z][a];
      if (rel > lim) pos[k] -= 2 * lim; else if (rel < -lim) pos[k] += 2 * lim;
    }
  }
  M.pts.geometry.attributes.position.needsUpdate = true;
}


// Playing-alongside encouragement voice (clips assets/games/_voice/<id>_<voice>.mp3, silent if missing) + soft tap SFX.
// Moments are detected generically from the page: first touch, periodic praise while playing, idle nudge, win/lose screens appearing.
const CHEERS = { start: 3, good: 6, combo: 2, oops: 4, near: 2, win: 3, lose: 3, idle: 2, overtake: 3, boost: 3, behind: 3, collect: 3, levelup: 3 };
const WIN_RE = /فزت|مبروك|كسبت|فاز|انتصر|أحسنت|برافو|🏆|WIN|Victory|Congrat|You won/i;
const LOSE_RE = /خسر|حاول تاني|حاول مرة|انتهت|معلش|Game over|Try again|Failed/i;

// Sound -> encouragement voice: every game's Sound.play(name) calls this, so real game events (not a timer) trigger the cheer lines.
const SFX_CHEER = { win: 'win', finish: 'win', goal: 'win', arrive: 'win', lose: 'lose', lost: 'lose', crash: 'oops', hit: 'oops', hurt: 'oops', bump: 'oops', splat: 'oops', fall: 'oops', coin: 'collect', star: 'collect', pick: 'collect', crystal: 'collect', power: 'collect', overtake: 'overtake', nitro: 'boost', boost: 'boost', dash: 'boost', combo: 'combo', unlock: 'levelup', lap: 'levelup', wave: 'levelup', miss: 'near', draft: 'near', leap: 'near', go: 'start' };
const _sfxLast = {};
if (typeof window !== 'undefined') window.__cheerSfx = (name) => {
  const kind = SFX_CHEER[name]; if (!kind || !window.__cheer) return;
  const now = performance.now(); const gap = (kind === 'collect' || kind === 'oops') ? 9000 : 4500;
  if (now - (_sfxLast[kind] || -1e9) < gap) return; _sfxLast[kind] = now;
  window.__cheer(kind, kind === 'win' || kind === 'lose' || kind === 'levelup');
};

export function installCheer(root, voice) {
  if (!root || root.__cheer) return; root.__cheer = true;
  const base = new URL('../_voice/', location.href).href;
  const cache = {}; let AC = null, lastSay = 0, lastInput = performance.now(), started = false, playedGood = 0, speaking = false;
  const clip = (id) => { if (!cache[id]) { const a = new Audio(`${base}${id}_${voice}.mp3`); a.preload = 'auto'; a.volume = 0.95; cache[id] = a; } return cache[id]; };
  const say = (kind, force) => {
    const now = performance.now(); if (!force && now - lastSay < 6000) return; if (speaking) return;
    const id = kind + (1 + Math.floor(Math.random() * CHEERS[kind])); const a = clip(id);
    speaking = true; lastSay = now; a.currentTime = 0;
    const done = () => { speaking = false; }; a.onended = done; a.onerror = done;
    const p = a.play(); if (p && p.catch) p.catch(done);
    setTimeout(done, 4000);
  };
  window.__cheer = (kind, force) => { if (CHEERS[kind]) { started = true; say(kind, !!force); } }; // games call this on real events: start good combo oops near win lose idle
  const pop = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(520, AC.currentTime); o.frequency.exponentialRampToValueAtTime(900, AC.currentTime + 0.08); g.gain.setValueAtTime(0.08, AC.currentTime); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + 0.12); o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + 0.13); } catch (e) {} };
  const onInput = () => { lastInput = performance.now(); pop(); if (!started) { started = true; say('start', true); } };
  root.addEventListener('pointerdown', onInput, { passive: true });
  window.addEventListener('keydown', onInput, { passive: true });
  let tx = ''; const mo = new MutationObserver(() => {
    if (!started) return; const t = (root.innerText || '').slice(0, 600); if (t === tx) return; tx = t;
    if (WIN_RE.test(t)) say('win', false); else if (LOSE_RE.test(t)) say('lose', false);
  });
  mo.observe(root, { childList: true, subtree: true });
  setInterval(() => {
    const now = performance.now(); if (!started || document.hidden) return;
    if (now - lastInput > 14000) { say('idle', false); lastInput = now - 4000; }
    else if (now - lastSay > 22000) { playedGood++; say(playedGood % 5 === 0 ? 'combo' : 'good', false); }
  }, 2500);
}

export function polishRenderer(renderer, opts = {}) {
  const q = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
  if (q.has('nopolish')) return renderer;
  const preset = Object.assign({}, PRESETS[q.get('look') || opts.preset || 'warm'] || PRESETS.warm, opts.tune || {});
  const low = q.has('low') || !!opts.low;
  const rec = q.has('rec');
  const origRender = renderer.render.bind(renderer);
  const motes = new WeakMap(); let lastT = performance.now();
  let composer = null, rp = null, bloom = null, grade = null, w = 0, h = 0, pr = 0, busy = false;
  const t0 = performance.now();

  function build(scene, camera) {
    const size = renderer.getSize(new THREE.Vector2());
    w = size.x; h = size.y; pr = renderer.getPixelRatio();
    composer = new EffectComposer(renderer);
    composer.setPixelRatio(pr); composer.setSize(w, h);
    rp = new RenderPass(scene, camera);
    composer.addPass(rp);
    if (!low) {
      bloom = new UnrealBloomPass(new THREE.Vector2(Math.max(2, w >> 1), Math.max(2, h >> 1)), preset.bloom[0], preset.bloom[1], preset.bloom[2]);
      composer.addPass(bloom);
    }
    composer.addPass(new OutputPass());
    grade = new ShaderPass(GradeShader);
    grade.uniforms.contrast.value = preset.contrast; grade.uniforms.sat.value = preset.sat;
    grade.uniforms.tint.value = preset.tint; grade.uniforms.vig.value = preset.vig;
    composer.addPass(grade);
  }

  renderer.render = function (scene, camera) {
    // only the main on-screen frame goes through the composer; render targets / manual layering stay untouched
    if (busy || renderer.getRenderTarget() !== null || renderer.autoClear === false || !scene || !camera || !scene.isScene) return origRender(scene, camera);
    try {
      if (!composer) build(scene, camera);
      const s = renderer.getSize(new THREE.Vector2());
      const p = renderer.getPixelRatio();
      if (s.x !== w || s.y !== h || p !== pr) { w = s.x; h = s.y; pr = p; composer.setPixelRatio(p); composer.setSize(w, h); if (bloom) bloom.resolution.set(Math.max(2, w >> 1), Math.max(2, h >> 1)); }
      rp.scene = scene; rp.camera = camera;
      grade.uniforms.time.value = (performance.now() - t0) / 1000;
      const nowT = performance.now(); const dt = Math.min(0.1, Math.max(0, (nowT - lastT) / 1000)); lastT = nowT;
      if (!q.has('nomotes') && opts.motes !== false) { let M = motes.get(scene); if (!M) { M = makeMotes(scene, camera, q.get('look') || opts.preset || 'warm', rec); motes.set(scene, M); } stepMotes(M, camera, dt); }
      busy = true;
      composer.render();
      busy = false;
    } catch (e) {
      busy = false;
      if (typeof console !== 'undefined') console.warn('[polish] disabled:', e && e.message);
      renderer.render = origRender; // fall back to the plain renderer, game keeps running
      origRender(scene, camera);
    }
  };
  if (!q.has('nocheer') && !rec) setTimeout(() => installCheer(renderer.domElement.parentElement && renderer.domElement.parentElement.parentElement || document.body, q.get('voice') || opts.voice || 'puck'), 0);
  renderer.__polish = { preset, rec };
  return renderer;
}
