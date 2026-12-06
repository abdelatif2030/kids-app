// Real 3D stylist doll: built from the same look/outfit data as the old drawing, lit, rotatable by any angle, rendered offscreen and
// blitted onto the 2D stage canvas (so every screen that paints a doll gets a true 3D doll without touching its layout).
import * as THREE from 'three';
import { ITEMS } from './data.js';

const byId = new Map(ITEMS.map((i) => [i.id, i]));
const Y = (v) => -v; // doll art units: y grows downward from the head top
const SW = 420, SH = 690, UW = 140, UH = 230; // render size and the doll-unit window drawn into it

const mat = (col, o = {}) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.55, metalness: 0.02, ...o });
function mesh(geo, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) { const o = new THREE.Mesh(geo, m); o.position.set(x, Y(y), z); o.scale.set(sx, sy, sz); return o; }
const sph = new THREE.SphereGeometry(1, 28, 20);
const cylG = new THREE.CylinderGeometry(1, 1, 1, 24);
const lathe = (pts, col, seg = 36, o = {}) => { const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, Y(y))), seg); const m = mat(col, { side: THREE.DoubleSide, roughness: 0.45, ...o }); const me = new THREE.Mesh(g, m); me.scale.z = 0.78; return me; };
const capsule = (len, r, col, o = {}) => { const g = new THREE.CapsuleGeometry(r, Math.max(0.1, len - 2 * r), 8, 16); const me = new THREE.Mesh(g, mat(col, o)); return me; };

function buildDoll(look) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body); root.userData.body = body;
  const o = look.outfit || {}; const get = (slot) => (o[slot] ? byId.get(o[slot]) : null);
  const skin = look.skin || '#ffe0c8'; const hc = look.hairColor || '#7a4a2a'; const hs = look.hairStyle || 'long';
  const skinM = mat(skin, { roughness: 0.62, emissive: skin, emissiveIntensity: 0.12 }); const hairM = mat(hc, { roughness: 0.38, metalness: 0.08 });
  // hair back
  if (hs === 'long' || hs === 'wavy') { body.add(mesh(sph, hairM, 0, 40, -7, 25, 44, 17)); }
  else if (hs === 'curly') { for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; body.add(mesh(sph, hairM, Math.cos(a) * 21, 34 + Math.sin(a * 2) * 5 + (k % 2) * 14, -5 + Math.sin(a) * 6, 9, 9, 9)); } body.add(mesh(sph, hairM, 0, 32, -6, 25, 36, 16)); }
  else if (hs === 'pony') { const p = capsule(46, 7, hc, { roughness: 0.4 }); p.position.set(26, Y(52), -6); p.rotation.z = -0.35; body.add(p); body.userData.pony = p; body.add(mesh(sph, hairM, 0, 30, -6, 22, 26, 17)); }
  else if (hs === 'braid') { for (let k = 0; k < 8; k++) body.add(mesh(sph, hairM, -3 + (k % 2) * 4, 54 + k * 6.5, -9, 5.5, 5.5, 5.5)); body.add(mesh(sph, hairM, 0, 30, -6, 22, 26, 17)); }
  else if (hs === 'pigtails') { for (const sd of [-1, 1]) { const p = capsule(40, 7, hc, { roughness: 0.4 }); p.position.set(sd * 25, Y(54), -2); p.rotation.z = sd * 0.15; body.add(p); } body.add(mesh(sph, hairM, 0, 30, -6, 22, 26, 17)); }
  else if (hs === 'bob') { body.add(mesh(sph, hairM, 0, 38, -4, 25, 28, 21)); }
  else body.add(mesh(sph, hairM, 0, 30, -6, 22, 26, 17));
  // limbs
  const armL = new THREE.Group(), armR = new THREE.Group(); const arms = [armL, armR]; armL.position.set(-21, Y(62), 0); armR.position.set(21, Y(62), 0);
  for (const a of arms) { const c = capsule(46, 4.4, skin, { roughness: 0.62 }); c.position.y = -23; a.add(c); const hd = new THREE.Mesh(sph, mat(skin, { roughness: 0.6, emissive: skin, emissiveIntensity: 0.12 })); hd.scale.set(4.8, 5.6, 4); hd.position.y = -47; a.add(hd); body.add(a); }
  body.userData.armL = armL; body.userData.armR = armR;
  const legL = new THREE.Group(), legR = new THREE.Group(); legL.position.set(-6, Y(142), 0); legR.position.set(6, Y(142), 0);
  for (const l of [legL, legR]) { const c = capsule(58, 4.8, skin, { roughness: 0.62 }); c.position.y = -28; l.add(c); body.add(l); }
  body.userData.legL = legL; body.userData.legR = legR;
  // hips, torso, neck
  body.add(mesh(cylG, skinM, 0, 113, 0, 17, 32, 11)); body.add(mesh(cylG, skinM, 0, 79, 0, 16.5, 44, 10.5)); body.add(mesh(cylG, skinM, 0, 52, 0, 4.2, 14, 4.2));
  // clothes
  const dress = get('dress'), top = get('top'), bot = get('bottom');
  const sleeve = (len, col) => { for (const a of arms) { const c = capsule(len, 5.2, col, { roughness: 0.6 }); c.position.y = -len / 2 + 2; a.add(c); } };
  if (dress) {
    const col = dress.color; const st = dress.style; let pts;
    if (st === 'gown') pts = [[0.1, 56], [16, 58], [16.5, 80], [16, 100], [24, 140], [46, 204], [30, 214], [0.1, 214]];
    else if (st === 'ball') pts = [[0.1, 56], [16, 58], [16.5, 80], [16, 100], [38, 118], [66, 160], [58, 200], [52, 210], [0.1, 210]];
    else if (st === 'mermaid') pts = [[0.1, 56], [16, 58], [17, 90], [16, 120], [19, 160], [26, 190], [40, 208], [0.1, 208]];
    else if (st === 'mini') pts = [[0.1, 56], [16, 58], [16.5, 80], [16, 100], [30, 138], [0.1, 138]];
    else if (st === 'wrap') pts = [[0.1, 56], [16, 58], [16.5, 80], [17, 104], [34, 160], [0.1, 160]];
    else pts = [[0.1, 56], [16, 58], [16.5, 80], [16, 100], [38, 174], [0.1, 174]];
    body.add(lathe(pts, col, 48));
    sleeve(14, col);
  } else {
    if (bot) {
      const col = bot.color, st = bot.style;
      if (st === 'skirt') body.add(lathe([[0.1, 96], [17, 98], [28, 134], [0.1, 134]], col));
      else if (st === 'longskirt') body.add(lathe([[0.1, 96], [17, 98], [24, 150], [34, 196], [0.1, 196]], col));
      else if (st === 'pleat') body.add(lathe([[0.1, 96], [17, 98], [29, 132], [0.1, 132]], col, 14, { flatShading: true }));
      else { const len = st === 'shorts' ? 34 : 98; const leg = (sd) => { const c = mesh(cylG, mat(col, { roughness: 0.7 }), sd * 6.2, 98 + len / 2, 0, 6.3, len, 6.3); body.add(c); }; leg(-1); leg(1); body.add(mesh(cylG, mat(col, { roughness: 0.7 }), 0, 108, 0, 17.3, 22, 11.6)); }
    } else body.add(mesh(cylG, mat('#f0c0d0'), 0, 112, 0, 17.4, 26, 11.6));
    if (top) {
      const col = top.color, st = top.style; const bottomY = st === 'crop' ? 84 : 100;
      body.add(lathe([[0.1, 56], [17, 58], [17.5, 80], [16.8, bottomY], [0.1, bottomY]], col, 36));
      if (st === 'tee') sleeve(16, col); else if (st === 'hoodie' || st === 'sweater') sleeve(40, col); else if (st === 'blouse') sleeve(24, col);
      if (st === 'hoodie') body.add(mesh(sph, mat(col), 0, 58, -4, 14, 5, 9));
    } else body.add(lathe([[0.1, 56], [17, 58], [16.5, 80], [16, 100], [0.1, 100]], '#ffd8e8'));
  }
  // shoes
  const sh = get('shoes'); if (sh) for (const sd of [-1, 1]) {
    const fm = mat(sh.color, { roughness: 0.3, metalness: sh.style === 'crystal' ? 0.4 : 0.05 }); const f = mesh(sph, fm, sd * 6, 202, 3, 6, 3.4, 9.5); body.add(f);
    if (sh.style === 'boots') body.add(mesh(cylG, fm, sd * 6, 184, 0, 5.8, 30, 5.8));
    if (sh.style === 'heels') body.add(mesh(cylG, fm, sd * 6, 204, -5, 1.2, 8, 1.2));
  }
  // head
  body.add(mesh(sph, skinM, 0, 30, 0, 20, 23, 19));
  const eyeW = mat('#ffffff', { roughness: 0.2 }); const eyeC = mat(look.eye || '#4a2a1a', { roughness: 0.2 }); const pup = mat('#111');
  const eyes = []; for (const sd of [-1, 1]) { const g = new THREE.Group(); g.position.set(sd * 8.5, Y(31), 16.6);
    const w = new THREE.Mesh(sph, eyeW); w.scale.set(6.6, 6.8, 1.8); const ir = new THREE.Mesh(sph, eyeC); ir.scale.set(4.6, 4.9, 1); ir.position.z = 1.1; const p = new THREE.Mesh(sph, pup); p.scale.set(2.5, 2.7, 1); p.position.z = 1.7;
    const hl = new THREE.Mesh(sph, mat('#fff', { emissive: 0xffffff })); hl.scale.set(1, 1, 0.5); hl.position.set(1.2, 1.4, 2.1); g.add(w, ir, p, hl); body.add(g); eyes.push(g); }
  body.userData.eyes = eyes;
  const lf = look.lash === 'glam' ? 3 : look.lash === 'wing' ? 2 : look.lash === 'long' ? 2 : 1;
  for (const sd of [-1, 1]) for (let k = 0; k < lf; k++) { const l = mesh(cylG, mat('#2a1a2a'), sd * (13 + k * 0.9), 27 - k * 1.3, 15.4 - k * 0.7, 0.35, 3.4, 0.35); l.rotation.z = sd * (0.9 + k * 0.4); body.add(l); }
  if (look.shadow) for (const sd of [-1, 1]) { const m = mesh(sph, mat(look.shadow, { transparent: true, opacity: 0.8 }), sd * 8, 25.5, 16.6, 6.6, 3.2, 1); body.add(m); }
  if (look.blush) for (const sd of [-1, 1]) { const m = mesh(sph, mat(look.blush, { transparent: true, opacity: 0.55 }), sd * 12.5, 38, 15.8, 4.8, 3.2, 1.4); body.add(m); }
  body.add(mesh(sph, skinM, 0, 36, 18.8, 1.8, 2.1, 1.8));
  { const sm = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.95, 8, 20, Math.PI * 0.75), mat(look.lips || '#e0607a', { roughness: 0.25 })); sm.position.set(0, Y(43), 17.2); sm.rotation.z = Math.PI * 1.125; body.add(sm); }
  // hair front: a cap above the brow plus side locks
  const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 18, 0, Math.PI * 2, 0, 1.22), hairM); cap.scale.set(21.5, 24.5, 20.6); cap.position.set(0, Y(30), -0.5); body.add(cap);
  for (const sd of [-1, 1]) body.add(mesh(sph, hairM, sd * 19.5, 27, 2, 4.2, 12, 10));
  if (hs === 'bun') body.add(mesh(sph, hairM, 0, 2, -2, 9, 9, 9));
  // jewellery and accessories
  // NECKLACE (option A, round 2): the doll has no neck, so the chain hangs from the dress's top edge
  // as an ellipse in perspective - dipping at the front, climbing at the sides - and the pendant hangs
  // below it with a soft contact shadow so it reads as weight on the fabric rather than a sticker.
  const ne = get('neck'); if (ne) {
    const m = mat(ne.color, { metalness: 0.5, roughness: 0.25 });
    const R = 16.5, TH = 1.15;
    const px3 = (th) => Math.sin(th) * R, pz3 = (th) => Math.cos(th) * R, py3 = (th) => 66 - 8 * (1 - Math.cos(th));
    if (ne.style === 'choker') {
      const t = new THREE.Mesh(new THREE.TorusGeometry(R, 1.15, 8, 44), m); t.position.set(0, Y(59), 0); t.rotation.x = Math.PI / 2; body.add(t);
      // a charm at the front centre: a band alone reads as dress trim, something hanging off it does not
      const sh = new THREE.Mesh(new THREE.CircleGeometry(2.2, 18), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.2, depthWrite: false }));
      sh.position.set(0, Y(65.4), R + 0.05); sh.scale.set(1, 0.55, 1); body.add(sh);
      body.add(mesh(cylG, m, 0, 62.2, R + 0.15, 0.16, 3.0, 0.16));
      body.add(mesh(sph, m, 0, 65, R + 0.4, 1.7, 1.7, 1.0));
    } else {
      const bead = ne.style === 'pearls' ? mat('#fff', { roughness: 0.15 }) : m;
      for (let k = -8; k <= 8; k++) { const th = (k / 8) * TH; const b = new THREE.Mesh(new THREE.SphereGeometry(ne.style === 'pearls' ? 1.5 : 0.85, 10, 8), bead); b.position.set(px3(th), Y(py3(th)), pz3(th)); body.add(b); }
      const py = 71.5, pz = R + 0.4;
      const sh = new THREE.Mesh(new THREE.CircleGeometry(2.6, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false }));
      sh.position.set(0, Y(py + 1.6), R + 0.05); sh.scale.set(1, 0.55, 1); body.add(sh);
      body.add(mesh(cylG, m, 0, py - 3.4, pz - 0.3, 0.18, 3.2, 0.18));
      if (ne.style === 'heart') { const h = mesh(sph, m, 0, py, pz, 1.9, 1.7, 0.9); body.add(h); }
      else if (ne.style === 'star') { const st = new THREE.Mesh(new THREE.OctahedronGeometry(1.9, 0), m); st.position.set(0, Y(py), pz); body.add(st); }
      else body.add(mesh(sph, m, 0, py, pz, 1.9, 1.9, 1.0));
    }
  }
  const ea = get('ears'); if (ea) { const m = mat(ea.color, { metalness: 0.6, roughness: 0.2 }); for (const sd of [-1, 1]) { if (ea.style === 'hoops') { const t = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.5, 6, 16), m); t.position.set(sd * 20, Y(36), 0); t.rotation.y = Math.PI / 2; body.add(t); } else if (ea.style === 'drops') { body.add(mesh(cylG, m, sd * 20, 40, 0, 0.5, 9, 0.5)); body.add(mesh(sph, m, sd * 20, 46, 0, 1.8, 1.8, 1.8)); } else body.add(mesh(sph, m, sd * 20, 36, 0, 1.6, 1.6, 1.6)); } }
  const wr = get('wrist'); if (wr) { const m = mat(wr.color, { metalness: 0.6, roughness: 0.25 }); for (const a of arms) { const t = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.9, 8, 18), m); t.position.y = -40; t.rotation.x = Math.PI / 2; a.add(t); } }
  const bg = get('bag'); if (bg) { const b = mesh(new THREE.BoxGeometry(1, 1, 1), mat(bg.color, { roughness: 0.35 }), 0, 0, 0, 12, bg.style === 'tote' || bg.style === 'backpack' ? 16 : 10, 5); b.position.set(0, -46, 5); armR.add(b); if (bg.style === 'backpack') { b.position.set(0, -60, -14); b.scale.set(20, 26, 8); armR.remove(b); body.add(b); b.position.set(0, Y(80), -12); } }
  const hd = get('head'); if (hd) { const m = mat(hd.color, { metalness: 0.5, roughness: 0.25 });
    if (hd.style === 'crown') { for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(2.6, 9, 8), m); const a = (k / 5) * Math.PI * 2; c.position.set(Math.cos(a) * 8, Y(0), Math.sin(a) * 6); body.add(c); } body.add(mesh(cylG, m, 0, 3, 0, 9.2, 5, 7.4)); }
    else if (hd.style === 'tiara') { const t = new THREE.Mesh(new THREE.TorusGeometry(15, 1.3, 8, 28, Math.PI * 0.7), m); t.position.set(0, Y(16), 4); t.rotation.z = Math.PI * 0.15; body.add(t); body.add(mesh(sph, mat('#7ad8ff', { emissive: 0x2288aa }), 0, 4, 12, 2.6, 2.6, 2.2)); }
    else if (hd.style === 'bow') { for (const sd of [-1, 1]) { const w = mesh(sph, m, 18 + sd * 7, 6, 4, 6.5, 4.2, 3); w.rotation.z = sd * 0.5; body.add(w); } body.add(mesh(sph, m, 18, 6, 4, 2.4, 2.4, 2.4)); }
    else if (hd.style === 'sunhat') { body.add(mesh(cylG, mat('#f0d890'), 0, 7, 0, 36, 2, 33)); body.add(mesh(cylG, mat('#f0d890'), 0, 0, 0, 16, 14, 15)); body.add(mesh(cylG, m, 0, 5, 0, 16.4, 3, 15.4)); }
    else if (hd.style === 'flowers') { ['#ff8ac8', '#ffd23a', '#ff5a7a', '#fff', '#ff8ac8'].forEach((c, k) => body.add(mesh(sph, mat(c), -14 + k * 7, 6 - Math.sin(k * 0.8 + 0.4) * 2, 8, 3.2, 3.2, 3.2))); body.add(mesh(sph, mat('#ffd23a'), 0, 4, 10, 2, 2, 2)); }
    else if (hd.style === 'veil') { const v = new THREE.Mesh(new THREE.PlaneGeometry(40, 110), mat('#ffffff', { transparent: true, opacity: 0.45, side: THREE.DoubleSide })); v.position.set(0, Y(66), -14); body.add(v); }
    else if (hd.style === 'beanie') { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, 1.55), m); b.scale.set(22.5, 18, 21.5); b.position.set(0, Y(14), 0); body.add(b); body.add(mesh(sph, mat('#fff'), 0, -4, 0, 5, 5, 5)); }
  }
  const fc = get('face'); if (fc) { const glass = fc.colorName === 'black' ? '#141420' : '#ff78aa'; for (const sd of [-1, 1]) { const t = new THREE.Mesh(new THREE.TorusGeometry(6.4, 0.9, 8, 24), mat(fc.color)); t.position.set(sd * 8, Y(30), 19.6); body.add(t); const l = mesh(sph, mat(glass, { transparent: true, opacity: 0.78, roughness: 0.1 }), sd * 8, 30, 19.3, 6.2, 6.2, 0.8); body.add(l); } body.add(mesh(cylG, mat(fc.color), 0, 29, 19.6, 0.8, 3, 0.8)); }
  return root;
}

let R = null;
function ensure() {
  if (R) return R;
  const cv = document.createElement('canvas'); cv.width = SW; cv.height = SH;
  const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.setSize(SW, SH, false);
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xfff4ee, 0xb89ac8, 1.15));
  const key = new THREE.DirectionalLight(0xffffff, 1.9); key.position.set(-70, 60, 160); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffc8f0, 1.1); rim.position.set(90, 40, -120); scene.add(rim);
  const cam = new THREE.OrthographicCamera(-UW / 2, UW / 2, 0, -UH, 1, 1000); cam.position.set(0, 0, 400); cam.lookAt(0, 0, 0);
  R = { r, cv, scene, cam, cache: new Map() };
  return R;
}

/** Paint the 3D doll into canvas [c]: head top at y0, one doll unit = s pixels, centred on cx. Same signature idea as drawDoll. */
export function paintDoll3D(c, cx, y0, s, look, t, o = {}) {
  const R2 = ensure();
  const key = JSON.stringify([look.skin, look.hairStyle, look.hairColor, look.eye, look.lips, look.blush, look.shadow, look.lash, look.outfit]);
  let d = R2.cache.get(key);
  if (!d) { if (R2.cache.size > 8) { const k0 = R2.cache.keys().next().value; const old = R2.cache.get(k0); R2.scene.remove(old); R2.cache.delete(k0); } d = buildDoll(look); R2.scene.add(d); R2.cache.set(key, d); }
  for (const g of R2.cache.values()) g.visible = g === d;
  const b = d.userData.body; const walk = o.walk ? Math.sin(t * 8) : 0;
  d.rotation.y = o.angle || 0;
  b.position.y = (o.walk ? Math.abs(Math.sin(t * 8)) * 1.2 : 0) + Math.sin(t * 2) * 0.35; b.rotation.z = Math.sin(t * 2) * 0.01;
  b.userData.armL.rotation.z = -(0.12 + (o.walk ? -walk * 0.35 : 0)); b.userData.armR.rotation.z = 0.12 + (o.walk ? walk * 0.35 : 0);
  if (o.wave) b.userData.armR.rotation.z = 2.3 - Math.sin(t * 9) * 0.4;
  b.userData.legL.rotation.x = o.walk ? walk * 0.28 : 0; b.userData.legR.rotation.x = o.walk ? -walk * 0.28 : 0;
  if (b.userData.pony) b.userData.pony.rotation.z = -0.35 - (o.walk ? walk * 0.15 : Math.sin(t * 2) * 0.04);
  const blink = Math.sin(t * 1.3) > 0.985 || o.blink; for (const e of b.userData.eyes) e.scale.y = blink ? 0.12 : 1;
  R2.r.render(R2.scene, R2.cam);
  c.drawImage(R2.cv, cx - (UW / 2) * s, y0 - 1 * s, UW * s, UH * s);
}
