// «تنظيف السجاد» real 3D courtyard: a thick rug with fringe lying on limestone tiles in front of a whitewashed wall with an arch,
// windows, geranium pots and a drain, lit by the sun with shadows. The rug is a mesh textured with the game's own canvases
// (pattern, dirt mask, foam), and the five tools are modelled 3D objects that follow the finger. The rules stay in logic.js.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const TAU = Math.PI * 2;
const WR = 44; // rug width (the cols direction) in world units
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, metalness: 0.02, ...o });
const tex = (cv, rep) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
const cnv = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; };
const shadowy = (o) => { o.castShadow = true; o.receiveShadow = true; return o; };

export class Yard3D {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap; this.r.setClearColor('#e6d6b0');
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog('#e8dcc0', 150, 420);
    this.camera = new THREE.PerspectiveCamera(34, 1, 4, 700);
    this.scene.add(new THREE.HemisphereLight(0xfff6e0, 0xb59a70, 1.55));
    const sun = new THREE.DirectionalLight(0xfff0cc, 2.6); sun.position.set(-34, 60, 24); sun.target.position.set(0, 0, 0); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06;
    const sc = sun.shadow.camera; sc.left = -60; sc.right = 60; sc.top = 60; sc.bottom = -60; sc.near = 10; sc.far = 200;
    this.scene.add(sun, sun.target);
    this.rugGroup = new THREE.Group(); this.scene.add(this.rugGroup);
    this.rug = null; this.w = 1; this.h = 1; this.cols = 144; this.rows = 92; this.Dr = (WR * 92) / 144;
    this._ray = new THREE.Raycaster(); this._plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.6);
    this._buildYard(); this._buildTools();
    this.kid = this._buildKid(); this.kid.position.set(24.2, 0, 4.5); this.kid.rotation.y = -Math.PI / 2; this.scene.add(this.kid);
    this.rect = { x: 0, y: 0, w: 100, h: 60 };
  }

  // ---- the courtyard --------------------------------------------------------------------------------------------------
  _buildYard() {
    const floorT = tex(cnv(512, 512, (g, W) => {
      const rnd = (() => { let s = 5; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
      g.fillStyle = '#e4d3ab'; g.fillRect(0, 0, W, W);
      const n = 4, T = W / n;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const x = i * T, y = j * T; g.fillStyle = `rgba(${rnd() < 0.5 ? '255,248,228' : '140,105,60'},${0.06 + rnd() * 0.1})`; g.fillRect(x, y, T, T);
        for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(120,90,50,${rnd() * 0.12})`; g.fillRect(x + rnd() * T, y + rnd() * T, 2 + rnd() * 3, 2); }
        g.strokeStyle = 'rgba(120,92,52,.55)'; g.lineWidth = 5; g.strokeRect(x + 2, y + 2, T - 4, T - 4);
      }
    }), [14, 14]);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.9 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; this.scene.add(floor);
    this.yard = new THREE.Group(); this.scene.add(this.yard);
  }

  /** wall, arch, windows, pots and drain, placed around a rug of depth Dr */
  _placeYard(Dr) {
    const Y = this.yard; for (const c of [...Y.children]) Y.remove(c);
    const wz = -Dr / 2 - 15, wallH = 30, W = 190;
    const wall = shadowy(new THREE.Mesh(new THREE.BoxGeometry(W, wallH, 2.4), mat('#fbf4e4', { roughness: 0.9 }))); wall.position.set(0, wallH / 2, wz); Y.add(wall);
    const skirt = shadowy(new THREE.Mesh(new THREE.BoxGeometry(W, 3.2, 2.8), mat('#2d6db5', { roughness: 0.5 }))); skirt.position.set(0, 1.6, wz + 0.2); Y.add(skirt);
    const skirt2 = new THREE.Mesh(new THREE.BoxGeometry(W, 0.7, 3.0), mat('#1e4f8a')); skirt2.position.set(0, 3.4, wz + 0.25); Y.add(skirt2);
    // the arch door
    const arch = new THREE.Shape(); arch.moveTo(-6.5, 0); arch.lineTo(-6.5, 11); arch.absarc(0, 11, 6.5, Math.PI, 0, true); arch.lineTo(6.5, 0); arch.closePath();
    const door = new THREE.Mesh(new THREE.ExtrudeGeometry(arch, { depth: 0.8, bevelEnabled: false }), mat('#3d7fc4', { roughness: 0.5 })); door.position.set(0, 0, wz + 1.2); door.castShadow = true; Y.add(door);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 10), mat('#e9b44c', { metalness: 0.6, roughness: 0.3 })); knob.position.set(4.2, 8.5, wz + 2.2); Y.add(knob);
    // windows with shutters
    for (const sx of [-1, 1]) {
      const wx = sx * 34;
      const fr = shadowy(new THREE.Mesh(new RoundedBoxGeometry(11.5, 12.5, 1, 2, 0.2), mat('#d8ccb0'))); fr.position.set(wx, 17, wz + 1.4); Y.add(fr);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 10.6), new THREE.MeshStandardMaterial({ color: '#9fd4ea', roughness: 0.1, metalness: 0.2, emissive: '#6ab0d8', emissiveIntensity: 0.25 })); gl.position.set(wx, 17, wz + 1.95); Y.add(gl);
      for (const s2 of [-1, 1]) { const sh = shadowy(new THREE.Mesh(new RoundedBoxGeometry(2.8, 12.5, 0.6, 2, 0.15), mat('#2d6db5'))); sh.position.set(wx + s2 * 7.4, 17, wz + 1.7); Y.add(sh); }
    }
    // geranium pots
    const pot = (x, z, s) => {
      const g = new THREE.Group(); g.position.set(x, 0, z);
      const p = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(s * 0.85, s * 0.6, s * 1.3, 18), mat('#c9683a', { roughness: 0.7 }))); p.position.y = s * 0.65; g.add(p);
      const rim = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(s * 0.95, s * 0.95, s * 0.28, 18), mat('#a8502a'))); rim.position.y = s * 1.4; g.add(rim);
      const bush = shadowy(new THREE.Mesh(new THREE.SphereGeometry(s * 0.95, 16, 12), mat('#3f8a4a', { roughness: 0.9 }))); bush.position.y = s * 1.9; bush.scale.y = 0.8; g.add(bush);
      for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + i, r = s * (0.3 + 0.5 * ((i * 37) % 10) / 10); const f = new THREE.Mesh(new THREE.SphereGeometry(s * 0.22, 8, 6), mat(i % 2 ? '#e2394f' : '#f26a7a')); f.position.set(Math.cos(a) * r, s * (2.2 + 0.2 * ((i * 13) % 5) / 5), Math.sin(a) * r); g.add(f); }
      Y.add(g);
    };
    for (const px of [-52, -18, 18, 52]) pot(px, wz + 3.2, 2.4);
    { const wg = new THREE.Group(); const WS = 0.62; for (const c of [...Y.children]) { c.position.z -= wz; wg.add(c); } wg.scale.setScalar(WS); wg.position.set(0, 0, -Dr / 2 - 8.5); Y.add(wg); this.wallZ = wg.position.z; this.wallS = WS; }
    pot(-WR / 2 - 14, Dr * 0.18, 3.2); pot(WR / 2 + 14, Dr * 0.2, 3.2);
    // the drain in front of the rug
    const dz = Dr / 2 + 13;
    const drain = new THREE.Mesh(new THREE.BoxGeometry(WR * 1.7, 0.4, 3.2), mat('#6b6f78', { metalness: 0.5, roughness: 0.4 })); drain.position.set(0, 0.2, dz); drain.receiveShadow = true; Y.add(drain);
    for (let i = 0; i < 36; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.2, 2.2), mat('#23262e')); b.position.set(-WR * 0.82 + i * ((WR * 1.64) / 35), 0.42, dz); Y.add(b); }
  }

  // ---- the rug ---------------------------------------------------------------------------------------------------------------
  /** rugC = pattern canvas, ovC = dirt overlay, fm = foam; cols x rows is the job grid. Pass null overlays for a plain rug (menu). */
  setRug(rugC, ovC, fm, cols, rows) {
    for (const c of [...this.rugGroup.children]) { this.rugGroup.remove(c); c.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
    this.cols = cols; this.rows = rows; const Wr = WR, Dr = (WR * rows) / cols; this.Dr = Dr;
    const rugT = tex(rugC); const th = 0.9;
    const side = mat('#7a5a3a', { roughness: 1 });
    const top = new THREE.MeshStandardMaterial({ map: rugT, roughness: 0.96, bumpMap: rugT, bumpScale: 1.6 });
    const slab = shadowy(new RoundedBoxGeometry(Wr, th, Dr, 3, 0.18)); // thick rug body
    const body = new THREE.Mesh(slab, side); body.position.y = th / 2; this.rugGroup.add(shadowy(body));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(Wr - 0.1, Dr - 0.1), top); face.rotation.x = -Math.PI / 2; face.position.y = th + 0.01; face.receiveShadow = true; this.rugGroup.add(face);
    this.topY = th + 0.01; this._plane.constant = -this.topY;
    this.layers = [];
    const layer = (cv, y, o = {}) => { if (!cv) return null; const t = tex(cv); const m = new THREE.Mesh(new THREE.PlaneGeometry(Wr - 0.1, Dr - 0.1), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, ...o })); m.rotation.x = -Math.PI / 2; m.position.y = y; this.rugGroup.add(m); return { m, t }; };
    this.ov = layer(ovC, this.topY + 0.02); this.foam = layer(fm, this.topY + 0.05);
    // fringe on the two short ends
    const alongX = Wr >= Dr; const n = 70; const sg = new THREE.BoxGeometry(alongX ? 2.2 : 0.22, 0.14, alongX ? 0.22 : 2.2);
    const fr = new THREE.InstancedMesh(sg, mat('#f6efdc', { roughness: 0.9 }), n * 2); const m4 = new THREE.Matrix4(); let k = 0;
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const f = (i + 0.5) / n - 0.5; const jitter = ((i * 7919) % 100) / 100 - 0.5; if (alongX) m4.makeTranslation(s * (Wr / 2 + 1.0 + jitter * 0.3), 0.3, f * (Dr - 1)); else m4.makeTranslation(f * (Wr - 1), 0.3, s * (Dr / 2 + 1.0 + jitter * 0.3)); fr.setMatrixAt(k++, m4); }
    fr.castShadow = true; fr.receiveShadow = true; this.rugGroup.add(fr);
    this._placeYard(Dr);
    this.layout();
  }
  setLayers(peek, anyFoam) { if (this.ov) this.ov.m.visible = !peek; if (this.foam) this.foam.m.visible = !peek && !!anyFoam; }
  refresh() { if (this.ov) this.ov.t.needsUpdate = true; if (this.foam) this.foam.t.needsUpdate = true; }


  // ---- the kid: the hero art's child (yellow sun hat, red shirt, blue apron), built from code with the tools' outlined style ----
  _buildKid() {
    const g = new THREE.Group();
    const INK = '#3b2616';
    const gl = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12, ...o });
    const part = (geo, material, hull = 1.07) => { const grp = new THREE.Group(); grp.add(shadowy(new THREE.Mesh(geo, material))); const o = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide })); o.scale.setScalar(hull); grp.add(o); return grp; };
    const add = (geo, m, x, y, z, hull = 1.07) => { const o = part(geo, m, hull); o.position.set(x, y, z); g.add(o); return o; };
    const skin = gl('#f2c9a0', { roughness: 0.6 }), shirt = gl('#e8402a', { roughness: 0.5 }), apron = gl('#3a7ae8', { roughness: 0.45 }),
      hat = gl('#ffd23a', { roughness: 0.35 }), boot = gl('#ffcf3a', { roughness: 0.4 }), dark = gl('#2a2a3a'), white = gl('#ffffff'), glove = gl('#5ad0e8');
    for (const s2 of [-1, 1]) {
      add(new RoundedBoxGeometry(0.56, 0.38, 0.86, 3, 0.17), boot, 0.06, 0.19, s2 * 0.28);
      add(new THREE.CylinderGeometry(0.19, 0.22, 0.66, 10), gl('#3a4a6a'), 0, 0.66, s2 * 0.26);
    }
    add(new RoundedBoxGeometry(1.08, 1.2, 0.82, 3, 0.3), shirt, 0, 1.6, 0);
    add(new RoundedBoxGeometry(0.9, 1.0, 0.88, 3, 0.24), apron, 0.03, 1.52, 0);
    for (const s2 of [-1, 1]) {
      add(new THREE.CylinderGeometry(0.16, 0.16, 0.92, 10), shirt, s2 * 0.66, 1.72, 0, 1.05).rotation.z = s2 * 0.3;
      add(new THREE.SphereGeometry(0.21, 12, 10), glove, s2 * 0.84, 1.24, 0);
    }
    add(new THREE.SphereGeometry(0.63, 24, 18), skin, 0, 2.52, 0, 1.05);
    add(new THREE.CylinderGeometry(0.54, 0.54, 0.1, 24), hat, 0, 3.02, 0);
    add(new THREE.SphereGeometry(0.47, 20, 12, 0, TAU, 0, Math.PI * 0.55), hat, 0, 2.98, 0);
    for (const s2 of [-1, 1]) {
      add(new THREE.SphereGeometry(0.115, 12, 10), dark, s2 * 0.22, 2.58, 0.49, 1.02);
      add(new THREE.SphereGeometry(0.042, 8, 8), white, s2 * 0.19, 2.64, 0.58, 1.02);
    }
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.045, 8, 18, Math.PI), dark);
    smile.position.set(0, 2.3, 0.56); smile.rotation.z = Math.PI; g.add(smile);
    g.scale.setScalar(1.5);
    return g;
  }

  // ---- the tools ------------------------------------------------------------------------------------------------------------
  _buildTools() {
    const T = this.tools = {};
    const gl = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.32, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12, ...o });
    const INK = '#3b2616';
    // a prop part with a dark cartoon outline (inverted hull), sharing one transform
    const part = (geo, material, hull = 1.07) => {
      const g = new THREE.Group(); const m = shadowy(new THREE.Mesh(geo, material)); g.add(m);
      const o = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide })); o.scale.setScalar(hull); g.add(o); return g;
    };
    const lathe = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
    const face = (w, h, kind) => cnv(256, Math.round(256 * h / w), (g, W, H) => {
      if (kind === 'bottle') { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.fillStyle = '#bfe6ff'; for (const [x, y, r] of [[40, 40, 22], [210, 60, 16], [60, 210, 14], [215, 215, 24], [128, 232, 10]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } }
      g.fillStyle = '#2a1a10'; for (const x of [88, 168]) { g.beginPath(); g.ellipse(x, H * 0.42, 17, 24, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 5, H * 0.42 - 8, 7, 0, TAU); g.fill(); g.fillStyle = '#2a1a10'; }
      g.strokeStyle = '#2a1a10'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.arc(128, H * 0.55, 34, 0.2, Math.PI - 0.2); g.stroke();
      g.fillStyle = 'rgba(255,110,130,.55)'; for (const x of [52, 204]) { g.beginPath(); g.ellipse(x, H * 0.6, 17, 11, 0, 0, TAU); g.fill(); }
    });
    // 0 carpet beater: glossy red wicker paddle with a flowing wooden handle
    { const g = new THREE.Group(); const head = new THREE.Group(); head.rotation.x = Math.PI / 2;
      head.add(part(new THREE.TorusGeometry(2.6, 0.42, 14, 40), gl('#e0453a')));
      const weave = canvasWeave(); const disc = shadowy(new THREE.Mesh(new THREE.CircleGeometry(2.6, 36), new THREE.MeshStandardMaterial({ map: weave, side: THREE.DoubleSide, roughness: 0.7 }))); head.add(disc);
      for (const a of [0, 1]) { const w = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 5.3, 10), gl('#f2c230'))); w.rotation.z = a ? Math.PI / 2 : 0; head.add(w); }
      g.add(head);
      const h = part(lathe([[0.01, 0], [0.42, 0.1], [0.34, 1.2], [0.4, 4.2], [0.62, 4.9], [0.7, 5.6], [0.5, 6.2], [0.01, 6.3]], 18), gl('#f09a2e'), 1.12); h.position.set(0, 0.2, -2.5); h.rotation.x = -1.0 + Math.PI / 2 - Math.PI / 2; h.rotation.x = -1.15; h.position.set(0, 0.6, -2.9); g.add(h);
      const bow = part(new THREE.TorusGeometry(0.75, 0.22, 10, 20), gl('#2fb870'), 1.1); bow.position.set(0, 1.5, -3.4); g.add(bow);
      T.beat = g; }
    // 1 foam sprayer: smiling glossy bottle
    { const g = new THREE.Group(); const fT = new THREE.CanvasTexture(face(256, 256, 'bottle')); fT.colorSpace = THREE.SRGBColorSpace;
      const body = part(lathe([[0.01, 0], [1.5, 0.05], [1.85, 0.6], [1.9, 3.1], [1.5, 4.2], [0.9, 4.7], [0.8, 5.2], [0.01, 5.2]], 32), gl('#35a7f0', { roughness: 0.2 }), 1.06); g.add(body);
      const lab = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(1.93, 1.93, 2.7, 32, 1, true, -0.95, 1.9), new THREE.MeshStandardMaterial({ map: fT, roughness: 0.4 }))); lab.position.y = 1.9; lab.rotation.y = Math.PI / 2; g.add(lab);
      const cap = part(lathe([[0.01, 0], [1.1, 0], [1.1, 0.7], [0.7, 1.0], [0.01, 1.0]], 24), gl('#ffffff'), 1.09); cap.position.y = 5.1; g.add(cap);
      const hd = part(new RoundedBoxGeometry(3.4, 1.3, 1.5, 3, 0.55), gl('#ff5d8f'), 1.08); hd.position.set(0.6, 6.4, 0); g.add(hd);
      const nz = part(lathe([[0.01, 0], [0.5, 0], [0.45, 1.3], [0.7, 1.5], [0.01, 1.5]], 14), gl('#ffffff'), 1.1); nz.rotation.z = -Math.PI / 2; nz.position.set(2.0, 6.4, 0); g.add(nz);
      const tr = part(new RoundedBoxGeometry(0.5, 1.8, 0.7, 2, 0.2), gl('#ffd23a'), 1.1); tr.position.set(1.1, 4.9, 0); tr.rotation.z = 0.35; g.add(tr);
      g.scale.setScalar(0.95); T.foam = g; }
    // 2 scrub brush: round wooden back, colourful bristle tufts, green knob
    { const g = new THREE.Group(); const sp = new THREE.Group(); g.add(sp);
      const back = part(lathe([[0.01, 0.95], [2.1, 0.95], [2.75, 1.25], [2.75, 1.85], [2.1, 2.2], [0.01, 2.2]], 36), gl('#f0a23a'), 1.05); sp.add(back);
      const tuftGeo = new THREE.CylinderGeometry(0.2, 0.17, 1.2, 8); const cols = ['#ff5d8f', '#35a7f0', '#ffd23a', '#2fb870'];
      const tm = new THREE.InstancedMesh(tuftGeo, new THREE.MeshStandardMaterial({ roughness: 0.8 }), 61); let n = 0; const d = new THREE.Object3D();
      for (let ring = 0; ring < 4; ring++) { const cnt = ring === 0 ? 1 : ring * 6 + 4, R = ring * 0.62; for (let i = 0; i < cnt && n < 61; i++) { const a = (i / cnt) * TAU; d.position.set(Math.cos(a) * R, 0.4, Math.sin(a) * R); d.updateMatrix(); tm.setMatrixAt(n, d.matrix); tm.setColorAt(n, new THREE.Color(cols[(ring + i) % 4])); n++; } }
      tm.count = n; tm.castShadow = true; sp.add(tm);
      const kn = part(new THREE.SphereGeometry(1.0, 20, 14), gl('#2fb870'), 1.1); kn.position.y = 3.0; kn.scale.y = 0.85; sp.add(kn);
      const st = part(new THREE.CylinderGeometry(0.28, 0.4, 0.8, 10), gl('#d8913a'), 1.15); st.position.y = 2.4; sp.add(st);
      g.userData.spin = sp; T.brush = g; }
    // 3 water jet: chunky toy nozzle with coiled hose and spray cone
    { const g = new THREE.Group(); const ang = Math.PI / 2 - 0.9; const holder = new THREE.Group(); holder.position.set(0.6, 2.6, 0); holder.rotation.z = ang - Math.PI / 2 + Math.PI; g.add(holder);
      const bodyG = part(lathe([[0.01, 0], [0.55, 0], [0.9, 0.5], [1.15, 1.6], [1.15, 3.6], [0.9, 4.2], [0.01, 4.2]], 24), gl('#35a7f0', { roughness: 0.25 }), 1.07); bodyG.position.y = 0.6; holder.add(bodyG);
      const tip = part(lathe([[0.01, 0], [0.5, 0], [0.62, 0.4], [0.8, 0.9], [0.01, 0.9]], 20), gl('#ffd23a'), 1.1); holder.add(tip);
      const band = part(new THREE.TorusGeometry(1.18, 0.17, 8, 24), gl('#ffffff'), 1.1); band.rotation.x = Math.PI / 2; band.position.y = 2.6; holder.add(band);
      const trig = part(new RoundedBoxGeometry(0.5, 1.6, 0.7, 2, 0.2), gl('#ff5d8f'), 1.1); trig.position.set(1.3, 1.9, 0); trig.rotation.z = 0.25; holder.add(trig);
      const hose = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 4.7, 0), new THREE.Vector3(0.3, 6.5, 0.8), new THREE.Vector3(-1.2, 8.2, 1.4), new THREE.Vector3(0.4, 10, 0.6), new THREE.Vector3(2.2, 11.5, 0)]);
      const hs = part(new THREE.TubeGeometry(hose, 36, 0.48, 10), gl('#2fb870'), 1.14); holder.add(hs);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.7, 3.2, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#8ad4ff', transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })); cone.position.set(0, 1.55, 0); g.add(cone); g.userData.cone = cone; T.jet = g; }
    // 4 squeegee: rounded yellow bar, rubber blade, curved blue grip
    { const g = new THREE.Group();
      const bar = part(new RoundedBoxGeometry(1.1, 1.1, 8, 3, 0.45), gl('#ffd23a', { roughness: 0.25 }), 1.08); bar.position.set(0, 1.5, 0); g.add(bar);
      const bl = shadowy(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.9, 7.8), new THREE.MeshStandardMaterial({ color: '#2a2a36', roughness: 0.6 }))); bl.position.set(0, 0.55, 0); g.add(bl);
      const arc = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 2.0, 0), new THREE.Vector3(-0.4, 2.8, 0), new THREE.Vector3(-1.3, 3.8, 0), new THREE.Vector3(-2.4, 4.4, 0)]);
      const hd = part(new THREE.TubeGeometry(arc, 24, 0.4, 10), gl('#35a7f0'), 1.14); g.add(hd);
      const grip = part(new THREE.SphereGeometry(0.9, 16, 12), gl('#ff5d8f'), 1.1); grip.position.set(-2.6, 4.5, 0); grip.scale.set(1.4, 0.9, 0.9); g.add(grip);
      T.squeegee = g; }
    for (const k of Object.keys(T)) { T[k].visible = false; this.scene.add(T[k]); }
    this.splash = null;
  }

  // ---- camera: fit the rug in the free area between the HUD and the tool tray ------------------------------------------
  /** avail = { top, bot, left, right } in px. */
  resize(w, h, dpr, avail) {
    this.w = w; this.h = h; this.avail = avail; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.layout();
  }

  layout() {
    const { w, h, avail: a } = this; if (!a) return; const cam = this.camera; cam.aspect = w / h; cam.clearViewOffset();
    const Dr = this.Dr; const land = w > h * 1.05; const el = ((land ? 46 : 58) * Math.PI) / 180; const tgt = new THREE.Vector3(0, 0.5, 0);
    const xLo = -1 + (2 * a.left) / w, xHi = 1 - (2 * a.right) / w, yHi = 1 - (2 * a.top) / h, yLo = -1 + (2 * a.bot) / h;
    const pts = []; const hx = WR / 2 + 3, hz = Dr / 2 + 3; for (const sx of [-1, 1]) for (const sz of [-1, 1]) pts.push(new THREE.Vector3(sx * hx, 0, sz * hz), new THREE.Vector3(sx * hx, 1.4, sz * hz));
    { const wy = land ? 9 : 13, wzp = this.wallZ !== undefined ? this.wallZ : -Dr / 2 - 8.5; for (const sx of [-1, 1]) pts.push(new THREE.Vector3(sx * hx * 0.6, wy, wzp)); }
    let d = 30, bx0 = 0, bx1 = 0, by0 = 0, by1 = 0;
    for (; d < 600; d += 1) {
      cam.position.set(tgt.x, Math.sin(el) * d, tgt.z + Math.cos(el) * d); cam.lookAt(tgt); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
      bx0 = 9; bx1 = -9; by0 = 9; by1 = -9; for (const p of pts) { const q = p.clone().project(cam); bx0 = Math.min(bx0, q.x); bx1 = Math.max(bx1, q.x); by0 = Math.min(by0, q.y); by1 = Math.max(by1, q.y); }
      if (bx1 - bx0 <= xHi - xLo && by1 - by0 <= yHi - yLo) break;
    }
    const sx = (xLo + xHi) / 2 - (bx0 + bx1) / 2, sy = (yLo + yHi) / 2 - (by0 + by1) / 2;
    cam.setViewOffset(w, h, (-sx * w) / 2, (sy * h) / 2, w, h); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    // the rug's screen rect (for pixel sizes): corners of the top face; w = width at the middle
    const P = (x, z) => this.toScreen(new THREE.Vector3(x, this.topY || 1, z));
    const tl = P(-WR / 2, -Dr / 2), tr = P(WR / 2, -Dr / 2), bl = P(-WR / 2, Dr / 2), br = P(WR / 2, Dr / 2);
    const ml = P(-WR / 2, 0), mr = P(WR / 2, 0);
    const x0 = Math.min(tl[0], bl[0]), x1 = Math.max(tr[0], br[0]), y0 = Math.min(tl[1], tr[1]), y1 = Math.max(bl[1], br[1]);
    this.rect = { x: x0, y: y0, w: mr[0] - ml[0], h: y1 - y0, bx: x0, bw: x1 - x0 };
  }
  toScreen(v) { const q = v.clone().project(this.camera); return [((q.x + 1) / 2) * this.w, ((1 - q.y) / 2) * this.h]; }

  /** screen px -> rug cell coordinates (floats, may lie outside the rug) */
  cellAt(px, py) {
    this._ray.setFromCamera(new THREE.Vector2((px / this.w) * 2 - 1, -(py / this.h) * 2 + 1), this.camera);
    const hit = new THREE.Vector3(); if (!this._ray.ray.intersectPlane(this._plane, hit)) return { x: 0, y: 0, wx: 0, wz: 0 };
    return { x: (hit.x / WR + 0.5) * this.cols, y: (hit.z / this.Dr + 0.5) * this.rows, wx: hit.x, wz: hit.z };
  }
  worldRadius(cells) { return cells * (WR / this.cols); }

  // ---- per frame ------------------------------------------------------------------------------------------------------------

  // ---- 3D particles (dust, foam, drops, sparks) living in the scene ---------------------------------------------------------
  _initParts() {
    this.pp = []; this.ppFree = []; this.ppGeo = { s: new THREE.SphereGeometry(1, 10, 8), b: new THREE.BoxGeometry(1, 1, 1) };
    this.ppCol = { dust: '#cdb890', foam: '#ffffff', drop: '#8ad4ff', spark: '#ffd23a' }; this.ppT = 0;
  }
  emit(kind, wx, wz) {
    if (!this.pp) this._initParts(); if (this.pp.length > 190) return;
    const a = Math.random() * TAU, r = Math.random(); let m = this.ppFree.pop();
    if (!m) { m = new THREE.Mesh(this.ppGeo.s, new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.5 })); m.castShadow = true; this.scene.add(m); }
    m.geometry = kind === 'spark' ? this.ppGeo.b : this.ppGeo.s; m.material.color.set(this.ppCol[kind]); m.material.emissive.set(kind === 'spark' ? '#ffb000' : kind === 'drop' ? '#2a6a9a' : '#000000');
    const P = { m, kind, t: 0, max: 0.8, vx: 0, vy: 0, vz: 0, s: 0.6, g: 26 };
    if (kind === 'dust') { P.vx = Math.cos(a) * 7; P.vz = Math.sin(a) * 5; P.vy = 6 + r * 8; P.max = 0.9 + r * 0.5; P.s = 0.9 + r * 1.2; P.g = 4; }
    else if (kind === 'foam') { P.vx = Math.cos(a) * 5; P.vz = Math.sin(a) * 4; P.vy = 3 + r * 6; P.max = 0.7 + r * 0.5; P.s = 0.5 + r * 0.8; P.g = 10; }
    else if (kind === 'drop') { P.vx = Math.cos(a) * 12; P.vz = Math.sin(a) * 9; P.vy = 6 + r * 9; P.max = 0.55; P.s = 0.35 + r * 0.4; }
    else { P.vx = Math.cos(a) * 14; P.vz = Math.sin(a) * 10; P.vy = 8 + r * 10; P.max = 1; P.s = 0.4 + r * 0.4; }
    m.position.set(wx, this.topY + 0.5, wz); m.visible = true; P.m = m; this.pp.push(P);
  }
  clearParts() { if (!this.pp) return; for (const P of this.pp) { P.m.visible = false; this.ppFree.push(P.m); } this.pp.length = 0; }
  _stepParts(time) {
    if (!this.pp) return; const dt = Math.min(0.05, Math.max(0, time - this.ppT)); this.ppT = time;
    for (let i = this.pp.length - 1; i >= 0; i--) {
      const P = this.pp[i]; P.t += dt; if (P.t >= P.max) { P.m.visible = false; this.ppFree.push(P.m); this.pp.splice(i, 1); continue; }
      P.vy -= P.g * dt; const m = P.m; m.position.x += P.vx * dt; m.position.z += P.vz * dt; m.position.y = Math.max(this.topY + 0.1, m.position.y + P.vy * dt);
      const k = P.t / P.max; m.material.opacity = P.kind === 'dust' ? 0.75 * (1 - k) : 1 - k * k; m.scale.setScalar(P.s * (P.kind === 'dust' ? 1 + k * 1.6 : 1 - k * 0.3)); m.rotation.y += dt * 5;
    }
  }

  /** tool = { kind: 'beat'|'foam'|'brush'|'jet'|'squeegee' | null, px, py, active, hit, spin, dirx, diry, radiusCells } */
  render(tool, time, shake = 0) {
    for (const k of Object.keys(this.tools)) this.tools[k].visible = false;
    if (tool && tool.kind) {
      const g = this.tools[tool.kind]; const c = this.cellAt(tool.px, tool.py); const wr = this.worldRadius(tool.radiusCells || 10);
      const s = Math.max(0.9, Math.min(2.4, wr / 2.4)); g.visible = true; g.scale.setScalar(s); const y0 = this.topY;
      g.position.set(c.wx, y0, c.wz); g.rotation.set(0, 0, 0);
      const bob = tool.active ? 0 : Math.sin(time * 3) * 0.25;
      if (tool.kind === 'beat') { const lift = (tool.hit > 0 ? 0 : 0) + (1 - tool.hit) * 2.4 * s; g.position.y = y0 + 0.5 * s + lift + bob; g.rotation.x = -0.35 * (1 - tool.hit); g.rotation.z = 0; }
      else if (tool.kind === 'foam') { g.position.y = y0 + 1.2 * s + bob; g.rotation.y = -0.6; g.rotation.z = tool.active ? -0.12 : 0; }
      else if (tool.kind === 'brush') { g.position.y = y0 + (tool.active ? 0.05 : 1.0 * s) + bob * 0.5; g.userData.spin.rotation.y = tool.spin; }
      else if (tool.kind === 'jet') { g.position.y = y0 + 1.1 * s + bob * 0.4; g.rotation.y = -0.4; g.userData.cone.visible = !!tool.active; g.userData.cone.scale.set(1 + 0.2 * Math.sin(time * 40), 1, 1 + 0.2 * Math.cos(time * 37)); }
      else if (tool.kind === 'squeegee') { g.position.y = y0 + (tool.active ? 0.02 : 0.9 * s) + bob * 0.4; g.rotation.y = -Math.atan2(tool.diry || 0, tool.dirx || 1); }
    }
    this._stepParts(time); this.rugGroup.position.x = shake; this.r.render(this.scene, this.camera);
  }

  dispose() { this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); }); }); this.r.dispose(); }
}

function canvasWeave() {
  const t = tex(cnv(128, 128, (g, W) => { g.fillStyle = '#c99a50'; g.fillRect(0, 0, W, W); g.strokeStyle = '#8a5a20'; g.lineWidth = 4; for (let i = -W; i < W * 2; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + W, W); g.stroke(); g.beginPath(); g.moveTo(i + W, 0); g.lineTo(i, W); g.stroke(); } }));
  return t;
}
function bristleTex() {
  const t = tex(cnv(128, 64, (g, W, H) => { g.fillStyle = '#f2d9a0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 160; i++) { g.fillStyle = i % 3 ? '#caa060' : '#fff0c8'; g.fillRect((i * 37) % W, (i * 53) % H, 3, 7); } }));
  return t;
}
