// Real 3D tower rooms under the 2D sprite layer. The camera looks straight at the tower front, so the z=0 plane maps 1:1 to screen pixels
// (hero, foes, taps stay exact) and every room is a lit open box with real depth: stone back wall with an arched window, wooden floor slab, side pillars, ceiling beam.
import * as THREE from 'three';

function wallTex(T) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = T.brick; g.fillRect(0, 0, 768, 256);
  const bh = 256 / 7; let sd = 5; const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  for (let r = 0; r < 7; r++) for (let bx = -((r % 2) * bh * 1.4); bx < 768; bx += bh * 2.8) {
    g.fillStyle = `rgba(${R() < 0.5 ? '255,255,255' : '0,0,0'},${0.03 + R() * 0.08})`; g.fillRect(bx + 2, r * bh + 2, bh * 2.8 - 4, bh - 4);
  }
  g.strokeStyle = T.brick2; g.lineWidth = 3;
  for (let r = 0; r < 7; r++) { g.beginPath(); g.moveTo(0, r * bh); g.lineTo(768, r * bh); g.stroke(); const off = (r % 2) * bh * 1.4; for (let bx = off; bx < 768; bx += bh * 2.8) { g.beginPath(); g.moveTo(bx, r * bh); g.lineTo(bx, (r + 1) * bh); g.stroke(); } }
  const wx = 384, wy = 108, wr = 52;
  const sg = g.createLinearGradient(0, wy - wr, 0, wy + 80); sg.addColorStop(0, T.sky[0]); sg.addColorStop(0.6, T.sky[1]); sg.addColorStop(1, T.sky[2]);
  g.fillStyle = sg; g.beginPath(); g.moveTo(wx - wr, wy + 80); g.lineTo(wx - wr, wy); g.arc(wx, wy, wr, Math.PI, 0); g.lineTo(wx + wr, wy + 80); g.closePath(); g.fill();
  g.lineWidth = 9; g.strokeStyle = T.wood; g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(wx, wy - wr); g.lineTo(wx, wy + 80); g.moveTo(wx - wr, wy + 14); g.lineTo(wx + wr, wy + 14); g.stroke();
  const vg = g.createRadialGradient(384, 128, 60, 384, 128, 420); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = vg; g.fillRect(0, 0, 768, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function woodTex(T) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 64; const g = c.getContext('2d'); g.fillStyle = T.wood; g.fillRect(0, 0, 512, 64);
  g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 3; for (let x = 0; x < 512; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 64); g.stroke(); }
  g.fillStyle = 'rgba(255,220,170,.18)'; for (let y = 8; y < 64; y += 16) g.fillRect(0, y, 512, 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class Tower3D {
  constructor(parent) {
    this.cv = document.createElement('canvas'); this.cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    parent.append(this.cv);
    this.r = new THREE.WebGLRenderer({ canvas: this.cv, alpha: true, antialias: true }); this.r.setClearColor(0, 0);
    this.r.outputColorSpace = THREE.SRGBColorSpace; this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.5;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(30, 1, 10, 6000);
    this.scene.add(new THREE.HemisphereLight(0xfff0e0, 0x6a4a6a, 1.0));
    const sun = new THREE.DirectionalLight(0xffe8c8, 1.2); sun.position.set(-300, 400, 700); this.scene.add(sun);
    this.pool = []; this.lights = []; this.themes = {}; this.theme = null;
    { const n = 90, pos = new Float32Array(n * 3); this.mSeed = Array.from({ length: n }, () => [Math.random(), Math.random(), Math.random()]);
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      this.motes = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffe2a0, size: 4, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending })); this.motes.frustumCulled = false; this.scene.add(this.motes); }
    for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(0xffb060, 0, 600, 1.6); this.scene.add(l); this.lights.push(l); }
  }
  _tex(theme, T) { if (!this.themes[theme]) this.themes[theme] = { wall: wallTex(T), wood: woodTex(T), T }; return this.themes[theme]; }
  _room() {
    const grp = new THREE.Group(); const m = (geo, mat) => { const o = new THREE.Mesh(geo, mat); grp.add(o); return o; };
    const o = { grp };
    o.back = m(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness: 0.9 }));
    o.floor = m(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.7 }));
    o.ceil = m(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.8 }));
    o.sl = m(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.95 }));
    o.sr = m(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.95 }));
    this.scene.add(grp); return o;
  }
  resize(cw, ch, dpr) {
    this.cw = cw; this.ch = ch; this.r.setPixelRatio(dpr); this.r.setSize(cw, ch, false);
    this.D = 1100; this.cam.aspect = cw / ch; this.cam.fov = 2 * Math.atan(ch / 2 / this.D) * 180 / Math.PI; this.cam.updateProjectionMatrix();
    this.cam.position.set(cw / 2, -ch / 2, this.D); this.cam.lookAt(cw / 2, -ch / 2, 0);
  }
  clear() { this.motes.visible = false; for (const o of this.pool) o.grp.visible = false; for (const l of this.lights) l.intensity = 0; this.r.clear(); }
  /** rooms: [{top, x, w, h, theme, T, hero}] in screen pixels */
  render(rooms, time) {
    while (this.pool.length < rooms.length) this.pool.push(this._room());
    let li = 0;
    this.pool.forEach((o, i) => {
      const r = rooms[i]; if (!r) { o.grp.visible = false; return; }
      o.grp.visible = true; const tx = this._tex(r.theme, r.T); const d = r.h * 0.9;
      o.grp.position.set(r.x, -r.top, 0);
      o.back.material.map = tx.wall; o.back.material.emissive.set(0xffffff); o.back.material.emissiveMap = tx.wall; o.back.material.emissiveIntensity = 0.45; o.back.material.needsUpdate = true; o.back.scale.set(r.w, r.h, 1); o.back.position.set(r.w / 2, -r.h / 2, -d);
      o.floor.material.map = tx.wood; o.floor.material.emissive.set(0x442200); o.floor.material.needsUpdate = true; o.floor.scale.set(r.w, r.h * 0.1, d); o.floor.position.set(r.w / 2, -r.h * 0.95, -d / 2);
      o.ceil.material.color.set(tx.T.wood); o.ceil.scale.set(r.w, r.h * 0.05, d); o.ceil.position.set(r.w / 2, -r.h * 0.025, -d / 2);
      for (const [mesh, px] of [[o.sl, -r.h * 0.03], [o.sr, r.w + r.h * 0.03]]) { mesh.material.color.set(tx.T.brick2); mesh.scale.set(r.h * 0.06, r.h, d); mesh.position.set(px, -r.h / 2, -d / 2); }
      if (li < this.lights.length && r.hero) { const l = this.lights[li++]; l.color.set(tx.T.glow); l.intensity = 2.4 + Math.sin(time * 9) * 0.2; l.distance = r.w * 1.2; l.position.set(r.x + r.w * 0.5, -r.top - r.h * 0.45, r.h * 0.5); }
    });
    for (; li < this.lights.length; li++) this.lights[li].intensity = 0;
    { const h = rooms.find((r) => r.hero) || rooms[0]; const p = this.motes.geometry.attributes.position.array; this.motes.visible = !!h;
      if (h) for (let i = 0; i < this.mSeed.length; i++) { const q = this.mSeed[i]; p[i * 3] = h.x + ((q[0] + Math.sin(time * 0.3 + i) * 0.03 + 1) % 1) * h.w; p[i * 3 + 1] = -h.top - (((q[1] + time * (0.02 + q[2] * 0.04)) % 1) * 0.85 + 0.05) * h.h; p[i * 3 + 2] = -q[2] * h.h * 0.8; }
      this.motes.geometry.attributes.position.needsUpdate = true; }
    this.r.render(this.scene, this.cam);
  }
}
