// Egypt behind the levels: the pyramids and the Sphinx, Ramses II at Abu Simbel, Tutankhamun's golden mask, the High
// Dam and the rest, built from code: carved stone blocks, painted hieroglyphs, striped royal headdresses.
// Each builder returns a group standing on y = 0, about 40 units high at most, facing +z (the player).
import * as THREE from 'three';
import { bakeStatic } from '../../cozy_kit/merge_static.js';

const hash = (n) => { const v = Math.sin(n * 53.3 + 17.9) * 43758.5453; return v - Math.floor(v); };

export function makeLandmarks() {
  const mats = new Map(); const texs = [];

  function canvasTex(key, w, h, draw, rx = 1, ry = 1) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4; texs.push(t); return t;
  }
  const speckle = (g, w, h, n) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? 'rgba(255,240,200,.16)' : 'rgba(90,50,10,.13)'; g.fillRect(hash(i) * w, hash(i + 999) * h, 1 + hash(i * 3) * 3, 1 + hash(i * 5) * 2); } };
  /** Courses of stone blocks with worn edges. */
  const blocks = (base) => (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const rows = 8; const bh = h / rows;
    for (let r = 0; r < rows; r++) {
      const bw = w / 6; const off = (r % 2) * bw * 0.5;
      for (let i = -1; i < 7; i++) {
        const v = hash(r * 31 + i * 7);
        g.fillStyle = v > 0.5 ? `rgba(255,235,190,${(v - 0.5) * 0.4})` : `rgba(100,55,10,${(0.5 - v) * 0.3})`;
        g.fillRect(i * bw + off + 1, r * bh + 1, bw - 2, bh - 2);
        g.fillStyle = 'rgba(70,40,10,.45)'; g.fillRect(i * bw + off, r * bh, 1.6, bh);
      }
      g.fillStyle = 'rgba(70,40,10,.5)'; g.fillRect(0, r * bh, w, 2.2);
      g.fillStyle = 'rgba(255,245,210,.35)'; g.fillRect(0, r * bh + 2.2, w, 1.4);
    }
    speckle(g, w, h, 900);
  };
  /** Columns of carved and painted signs: eye, bird, ankh, sun, water, reed, scarab, cartouche. */
  const glyphs = (base, paint) => (g, w, h) => {
    blocks(base)(g, w, h);
    const cols = 6; const cw = w / cols; const s = cw * 0.34;
    const inks = paint ? ['#1c5a8a', '#b0421c', '#1e7a62', '#5a2a10'] : ['#7a4a1c'];
    for (let c = 0; c < cols; c++) {
      g.fillStyle = 'rgba(90,50,10,.55)'; g.fillRect(c * cw, 0, 2.5, h);
      for (let r = 0, y = cw * 0.55; y < h - s; r++, y += cw * 0.82) {
        const x = c * cw + cw / 2; const k = Math.floor(hash(c * 17 + r * 5) * 8);
        g.strokeStyle = g.fillStyle = inks[Math.floor(hash(c + r * 11) * inks.length)]; g.lineWidth = s * 0.17; g.lineCap = 'round'; g.beginPath();
        if (k === 0) { g.ellipse(x, y, s, s * 0.45, 0, 0, 6.3); g.stroke(); g.beginPath(); g.arc(x, y, s * 0.24, 0, 6.3); g.fill(); g.beginPath(); g.moveTo(x - s * 0.3, y + s * 0.5); g.lineTo(x - s * 0.5, y + s); g.stroke(); }
        else if (k === 1) { g.ellipse(x, y + s * 0.2, s * 0.75, s * 0.42, -0.3, 0, 6.3); g.fill(); g.beginPath(); g.arc(x + s * 0.55, y - s * 0.35, s * 0.3, 0, 6.3); g.fill(); g.beginPath(); g.moveTo(x, y + s * 0.5); g.lineTo(x, y + s); g.lineTo(x + s * 0.4, y + s); g.stroke(); }
        else if (k === 2) { g.ellipse(x, y - s * 0.45, s * 0.38, s * 0.5, 0, 0, 6.3); g.stroke(); g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + s); g.moveTo(x - s * 0.7, y + s * 0.15); g.lineTo(x + s * 0.7, y + s * 0.15); g.stroke(); }
        else if (k === 3) { g.arc(x, y, s * 0.6, 0, 6.3); g.stroke(); g.beginPath(); g.arc(x, y, s * 0.18, 0, 6.3); g.fill(); }
        else if (k === 4) { for (const d of [-0.4, 0.1, 0.6]) { g.moveTo(x - s, y + d * s); for (let i = 1; i <= 6; i++) g.lineTo(x - s + (i / 3) * s, y + d * s - (i % 2) * s * 0.28); } g.stroke(); }
        else if (k === 5) { g.moveTo(x, y + s); g.lineTo(x, y - s * 0.7); g.stroke(); g.beginPath(); g.ellipse(x + s * 0.25, y - s * 0.4, s * 0.22, s * 0.6, 0.35, 0, 6.3); g.fill(); }
        else if (k === 6) { g.ellipse(x, y, s * 0.5, s * 0.65, 0, 0, 6.3); g.fill(); for (const d of [-1, 1]) { g.beginPath(); g.moveTo(x + d * s * 0.4, y - s * 0.3); g.lineTo(x + d * s, y - s * 0.7); g.moveTo(x + d * s * 0.4, y + s * 0.3); g.lineTo(x + d * s, y + s * 0.7); g.stroke(); } }
        else { g.roundRect(x - s * 0.6, y - s * 0.75, s * 1.2, s * 1.5, s * 0.55); g.stroke(); g.beginPath(); g.arc(x, y - s * 0.25, s * 0.2, 0, 6.3); g.fill(); g.fillRect(x - s * 0.3, y + s * 0.15, s * 0.6, s * 0.16); }
      }
    }
  };
  const stripes = (a, b, n) => (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(0, (i * h) / n, w, h / n + 1); } };

  const plain = (color, rough = 0.85, metal = 0, glow = 0) => {
    const k = `${color}|${rough}|${metal}|${glow}`; let m = mats.get(k);
    if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }); if (glow) { m.emissive = new THREE.Color(color); m.emissiveIntensity = glow; } mats.set(k, m); }
    return m;
  };
  const textured = (key, draw, rx = 1, ry = 1, w = 256, h = 256) => {
    const k = `t|${key}|${rx}|${ry}`; let m = mats.get(k);
    if (!m) { m = new THREE.MeshStandardMaterial({ map: canvasTex(key, w, h, draw, rx, ry), roughness: 0.9 }); mats.set(k, m); }
    return m;
  };
  const stone = (c, rx = 2, ry = 2) => textured(`stone${c}`, blocks(c), rx, ry);
  const carved = (c, rx = 1, ry = 1, paint = true) => textured(`carved${c}${paint}`, glyphs(c, paint), rx, ry);
  const nemes = () => textured('nemes', stripes('#1f4f9a', '#f0b830', 14), 1, 1, 64, 256);
  const gold = () => plain('#f4b822', 0.32, 0.55, 0.16);

  // ---- shapes ----
  const GEO = {
    box: new THREE.BoxGeometry(1, 1, 1), ball: new THREE.SphereGeometry(1, 24, 18), cyl: new THREE.CylinderGeometry(1, 1, 1, 18), taper: new THREE.CylinderGeometry(0.72, 1, 1, 18),
    cone: new THREE.ConeGeometry(1, 1, 16), pyr: new THREE.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(Math.PI / 4), cap: new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    flare: new THREE.CylinderGeometry(1, 0.55, 1, 16), rock: new THREE.IcosahedronGeometry(1, 2), torus: new THREE.TorusGeometry(1, 0.14, 8, 28),
  };
  { const p = GEO.rock.attributes.position; const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + (hash(Math.round(v.x * 29) + Math.round(v.y * 29) * 61 + Math.round(v.z * 29) * 127) - 0.5) * 0.3); p.setXYZ(i, v.x, v.y, v.z); } GEO.rock.computeVertexNormals(); }
  /** A box whose top is narrower than its foot (pylons, walls, thrones). */
  const slopes = new Map();
  const slope = (k, kz = k) => {
    const key = `${k}|${kz}`; let g = slopes.get(key);
    if (!g) { g = new THREE.BoxGeometry(1, 1, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * kz); } g.computeVertexNormals(); slopes.set(key, g); }
    return g;
  };
  /** A flat shape with depth, from points [x, y]. */
  const plates = new Map();
  const plate = (key, pts, depth) => {
    let g = plates.get(key);
    if (!g) {
      const s = new THREE.Shape(); pts.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y));
      g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 2 }); g.translate(0, 0, -depth / 2);
      const uv = g.attributes.uv; const p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) * 0.4 + 0.5, p.getY(i) * 0.4 + 0.5);
      plates.set(key, g);
    }
    return g;
  };
  const put = (parent, geo, m, x, y, z, sx = 1, sy = sx, sz = sx) => { const o = new THREE.Mesh(typeof geo === 'string' ? GEO[geo] : geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); parent.add(o); return o; };
  const sub = (parent, x, y, z, s = 1, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.y = ry; parent.add(g); return g; };

  /** A pharaoh's head, about 2 wide and 2.4 high, centred on the face. crown: 'nemes' | 'double' */
  function head(g, skin, headdress, crown, beard) {
    put(g, 'ball', skin, 0, 0, 0, 0.72, 0.92, 0.62);
    // the headdress: a wide cloth behind the face with two lappets on the chest
    put(g, plate('hood', [[-1.5, -1.0], [-0.95, 0.25], [-0.82, 0.85], [-0.45, 1.2], [0, 1.3], [0.45, 1.2], [0.82, 0.85], [0.95, 0.25], [1.5, -1.0], [0.75, -0.9], [0, -0.75], [-0.75, -0.9]], 0.45), headdress, 0, 0, -0.32);
    for (const s of [-1, 1]) {
      put(g, plate('lappet', [[-0.3, -0.9], [0.3, -0.9], [0.24, 0.75], [-0.24, 0.75]], 0.22), headdress, s * 0.75, -1.05, 0.12).rotation.z = s * 0.1;
      put(g, 'ball', plain('#f4ecd8', 0.4), s * 0.27, 0.12, 0.53, 0.18, 0.09, 0.07);
      put(g, 'ball', plain('#17100a', 0.2), s * 0.27, 0.12, 0.6, 0.08, 0.08, 0.04);
      put(g, 'box', plain('#16304a'), s * 0.31, 0.25, 0.58, 0.42, 0.055, 0.06).rotation.z = -s * 0.08;
      put(g, 'box', plain('#16304a'), s * 0.54, 0.09, 0.51, 0.22, 0.05, 0.06);
      put(g, 'ball', skin, s * 0.72, 0.02, 0.02, 0.1, 0.22, 0.08);
    }
    put(g, 'box', headdress, 0, 0.72, 0.4, 1.35, 0.3, 0.3);
    put(g, slope(0.4, 0.6), skin, 0, -0.08, 0.62, 0.24, 0.42, 0.2);
    put(g, 'ball', plain('#a8542c', 0.5), 0, -0.44, 0.52, 0.24, 0.07, 0.1);
    if (beard) put(g, slope(1.6, 1.3), textured('beard', stripes('#16304a', '#e0a820', 10), 1, 1, 32, 128), 0, -1.22, 0.38, 0.22, 0.75, 0.22);
    // the cobra on the brow
    put(g, 'taper', gold(), 0, 0.98, 0.52, 0.09, 0.42, 0.09); put(g, 'ball', gold(), 0, 1.22, 0.6, 0.15, 0.19, 0.08);
    if (crown === 'double') { put(g, 'taper', plain('#c8442a'), 0, 1.65, -0.15, 0.78, 0.8, 0.6); put(g, 'flare', plain('#f8f0dc'), 0, 2.35, -0.15, 0.22, 1.1, 0.22).rotation.z = Math.PI; put(g, 'ball', plain('#f8f0dc'), 0, 2.95, -0.15, 0.28); }
  }

  /** A seated king about 20 high (the colossi of Abu Simbel). */
  function colossus(parent, x, z, s, m, crown = 'double') {
    const g = sub(parent, x, 0, z, s);
    put(g, 'box', m, 0, 1, 0.4, 7, 2, 7);
    put(g, 'box', m, 0, 5.2, -1.9, 6.6, 6.6, 2.6);
    for (const d of [-1, 1]) {
      put(g, 'taper', m, d * 1.35, 4.5, 2.3, 1.1, 5.2, 1.1);
      put(g, 'box', m, d * 1.35, 2.35, 3.1, 1.7, 0.8, 2.2);
      put(g, 'cyl', m, d * 1.35, 7.4, 0.6, 1.15, 4, 1.15).rotation.x = Math.PI / 2;
      put(g, 'taper', m, d * 2.65, 10, -0.6, 0.75, 4.8, 0.75).rotation.z = d * 0.14;
      put(g, 'cyl', m, d * 2.5, 7.9, 0.9, 0.55, 3.4, 0.55).rotation.x = Math.PI / 2 - 0.12;
      put(g, 'ball', m, d * 2.4, 12, -0.7, 1.15, 0.9, 1);
      put(g, 'box', plain('#f0b830', 0.4, 0.4, 0.1), d * 2.65, 10.6, 0.15, 1.45, 0.35, 0.3);
    }
    put(g, 'box', carved('#d8a868', 1, 1), 0, 7.9, 1, 2.2, 0.5, 4);
    put(g, slope(1.5, 1), m, 0, 10, -0.9, 2.9, 4.6, 2);
    put(g, 'torus', textured('collar', stripes('#1f4f9a', '#f0b830', 6), 8, 1, 32, 64), 0, 12.25, 0.25, 1.35, 0.9, 1.6);
    head(sub(g, 0, 14.4, -0.3, 1.75), m, nemes(), crown, true);
    return g;
  }

  /** A standing guardian in dark wood and gold. */
  function guardian(parent, x, z, s, face) {
    const g = sub(parent, x, 0, z, s, face);
    const dark = plain('#241a14', 0.5, 0.2);
    put(g, 'box', stone('#c89858'), 0, 1, 0, 4.4, 2, 4.4);
    for (const d of [-1, 1]) { put(g, 'taper', dark, d * 0.7, 4.6, 0, 0.6, 5.2, 0.6); put(g, 'taper', dark, d * 1.75, 10, 0.2, 0.42, 4.4, 0.42).rotation.z = d * 0.2; }
    put(g, slope(0.6, 0.8), gold(), 0, 7.4, 0, 2.9, 3.2, 1.6);
    put(g, slope(1.55, 1), dark, 0, 10.6, 0, 1.8, 3.4, 1.2);
    put(g, 'torus', gold(), 0, 11.9, 0.25, 0.95, 0.65, 1.4);
    put(g, 'cyl', gold(), 2.5, 8.2, 0.6, 0.18, 12.4, 0.18); put(g, 'ball', gold(), 2.5, 14.6, 0.6, 0.6);
    head(sub(g, 0, 14.1, 0, 1.35), dark, gold(), 'nemes', false);
  }

  /** The golden mask. */
  function mask(parent, x, y, z, s) {
    const g = sub(parent, x, y, z, s);
    const face = plain('#f8c83a', 0.28, 0.5, 0.2);
    head(g, face, nemes(), 'nemes', true);
    for (let i = 0; i < 4; i++) {
      const band = put(g, 'torus', plain(['#f0b830', '#1f4f9a', '#1e8a72', '#b8442a'][i], 0.4, 0.3, 0.14), 0, -1.38 - i * 0.2, -0.05 - i * 0.02, 0.92 + i * 0.2, 0.5 + i * 0.1, 0.9);
      band.rotation.x = -0.15;
    }
    put(g, slope(0.72, 0.9), face, 0, -2.15, -0.25, 2.9, 1.1, 0.6);
    put(g, 'ball', plain('#f4ecd8', 0.3), -0.18, 0.99, 0.64, 0.07);
    return g;
  }

  function column(g, x, z, h, r) {
    put(g, 'cyl', carved('#e4c088', 2, 1), x, h / 2, z, r, h, r);
    put(g, 'flare', textured('lotus', stripes('#1e7a62', '#e4b860', 5), 1, 1, 32, 64), x, h + r * 0.9, z, r * 1.75, r * 1.8, r * 1.75);
    put(g, 'box', stone('#d8a868', 1, 1), x, h + r * 2.1, z, r * 2.6, r * 0.6, r * 2.6);
    put(g, 'cyl', plain('#1f4f9a'), x, h * 0.86, z, r * 1.06, r * 0.3, r * 1.06);
    put(g, 'cyl', plain('#b8442a'), x, h * 0.8, z, r * 1.06, r * 0.22, r * 1.06);
  }
  function pylon(g, x, z, w, h, sand) {
    put(g, slope(0.74, 0.7), carved(sand, 2, 2), x, h / 2, z, w, h, 5);
    put(g, slope(1.14, 1.14), stone('#d8a868', 3, 1), x, h + 0.9, z, w * 0.76, 1.8, 3.8);
    for (const dx of [-w * 0.18, w * 0.18]) { put(g, 'cyl', plain('#6a3a1c'), x + dx, h * 0.62, z + 2.6, 0.22, h * 0.95, 0.22); put(g, plate('flag', [[0, 0], [2.4, -0.4], [0, -1.2]], 0.1), plain('#c8442a', 0.6, 0, 0.15), x + dx + 0.2, h * 1.12, z + 2.6, 1); }
  }
  function obelisk(g, x, z, h) {
    put(g, 'box', stone('#c89858', 1, 1), x, 1, z, h * 0.17, 2, h * 0.17);
    put(g, slope(0.62), carved('#e8b880', 1, 2, false), x, 2 + h / 2, z, h * 0.1, h, h * 0.1);
    put(g, 'pyr', gold(), x, 2 + h + h * 0.05, z, h * 0.063, h * 0.1, h * 0.063);
  }
  /** A lying ram or lion on a plinth (processional avenues). */
  function resting(parent, x, z, s, m, king) {
    const g = sub(parent, x, 0, z, s);
    put(g, 'box', stone('#c89858', 1, 1), 0, 0.5, 0, 3.4, 1, 6);
    put(g, 'ball', m, 0, 2, -0.4, 1.3, 1.15, 2.6);
    for (const d of [-1, 1]) { put(g, 'ball', m, d * 0.95, 1.7, -1.9, 0.75, 0.95, 1.1); put(g, 'box', m, d * 0.7, 1.35, 2, 0.6, 0.7, 2); }
    put(g, slope(0.7, 0.8), m, 0, 2.9, 1.2, 1.8, 2.2, 1.4);
    if (king) head(sub(g, 0, 4.4, 1.6, 1.15), m, nemes(), 'nemes', false);
    else { put(g, 'ball', m, 0, 4.1, 1.8, 0.75, 0.85, 1); put(g, 'ball', m, 0, 3.7, 2.7, 0.4, 0.45, 0.6); for (const d of [-1, 1]) put(g, 'torus', plain('#8a6a3c'), d * 0.8, 4.3, 1.5, 0.6, 0.6, 1.6).rotation.y = Math.PI / 2; }
  }
  function pyramid(g, x, z, b, h, c = '#e0b068') {
    put(g, 'pyr', textured(`pyr${c}`, blocks(c), 5, 3), x, h / 2, z, b, h, b).rotation.y = 0.3;
    put(g, 'pyr', plain('#f8e4b4'), x, h * 0.91, z, b * 0.185, h * 0.18, b * 0.185).rotation.y = 0.3;
  }
  function palm(g, x, z, s, lean = 0) {
    put(g, 'taper', textured('palmbark', stripes('#7a5028', '#a87840', 10), 1, 1, 16, 128), x, 3.4 * s, z, 0.4 * s, 6.8 * s, 0.4 * s).rotation.z = lean;
    const tx = x - Math.sin(lean) * 3.4 * s;
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; const o = put(g, 'ball', plain(k % 2 ? '#2e8a34' : '#48a83c'), tx + Math.cos(a) * 1.8 * s, 6.5 * s, z + Math.sin(a) * 1.4 * s, 2.1 * s, 0.16 * s, 0.5 * s); o.rotation.set(0, -a, -0.38); }
    put(g, 'ball', plain('#a8621c'), tx, 6.2 * s, z + 0.4 * s, 0.5 * s);
  }
  function merlons(g, m, x0, x1, y, z) { for (let x = x0; x <= x1 + 0.01; x += 1.7) put(g, 'box', m, x, y, z, 0.9, 1.1, 0.9); }
  function minaret(g, x, z, h, m) {
    put(g, 'cyl', m, x, h * 0.35, z, 1.1, h * 0.7, 1.1); put(g, 'cyl', m, x, h * 0.72, z, 1.7, 0.6, 1.7); put(g, 'cyl', m, x, h * 0.86, z, 0.8, h * 0.28, 0.8);
    put(g, 'cone', plain('#7a8aa8', 0.5, 0.3), x, h * 1.08, z, 1, h * 0.17, 1); put(g, 'ball', gold(), x, h * 1.19, z, 0.35);
  }

  /** A bronze bowl of fire on a stand; the flames flicker (the scenery moves them). */
  function brazier(g, x, z, s = 1) {
    const b = sub(g, x, 0, z, s);
    put(b, 'taper', plain('#6a4418', 0.5, 0.5), 0, 2.2, 0, 0.5, 4.4, 0.5);
    put(b, 'flare', gold(), 0, 5, 0, 1.6, 1.4, 1.6);
    const fire = sub(b, 0, 6.6, 0); fire.userData.dynamic = true; fire.userData.flame = x + z;
    put(fire, 'cone', plain('#ff7a18', 0.6, 0, 0.9), 0, 0.2, 0, 1.25, 2.6, 1.25);
    put(fire, 'cone', plain('#ffd23a', 0.6, 0, 1), 0.2, -0.1, 0.5, 0.75, 1.9, 0.75);
    put(fire, 'ball', plain('#fff4b0', 0.6, 0, 1), 0, -0.6, 0.7, 0.45);
  }

  const B = {
    giza(g) {
      pyramid(g, 5, -20, 34, 28); pyramid(g, -27, -30, 28, 23, '#d8a860'); pyramid(g, 34, -8, 17, 13, '#e8bc78');
      const sand = stone('#d8a458', 2, 1);
      const s = sub(g, -12, 0, 6, 1.15, 0.32);
      put(s, 'box', sand, 0, 1, 0, 9, 2, 19);
      put(s, 'ball', sand, 0, 5, -3.5, 3.7, 3.5, 7);
      for (const d of [-1, 1]) { put(s, 'ball', sand, d * 3, 4.2, -7, 2, 2.6, 3); put(s, 'box', sand, d * 2.3, 2.9, 5, 2, 1.8, 8.5); put(s, 'ball', sand, d * 2.3, 2.8, 9.2, 1.1, 1, 1); }
      put(s, slope(0.62, 0.8), sand, 0, 7, 2, 6, 6.4, 4.6);
      head(sub(s, 0, 12.4, 2.9, 2.5), plain('#d89858', 0.9), textured('sphinxnemes', stripes('#c8863c', '#ecc078', 12), 1, 1, 32, 256), 'nemes', false);
    },
    saqqara(g) {
      for (let i = 0; i < 6; i++) put(g, slope(0.93), stone(i % 2 ? '#dcae6c' : '#d0a060', 6 - i, 1), 0, 2.4 + i * 4.6, -18, 34 - i * 5, 4.8, 24 - i * 3.6);
      const wall = stone('#ecd0a0', 5, 1);
      for (const x of [-22, 22]) { put(g, 'box', wall, x, 3.5, 0, 16, 7, 2); for (let i = -3; i <= 3; i++) put(g, 'box', wall, x + i * 2.2, 3.5, 1.2, 0.9, 7, 0.6); }
      for (let i = 0; i < 6; i++) column(g, -10 + i * 4, 3, 7, 0.9);
    },
    abusimbel(g) {
      const rock = stone('#d09454', 3, 2);
      put(g, 'rock', rock, -20, 4, -16, 22, 26, 10); put(g, 'rock', rock, 20, 4, -16, 22, 27, 10); put(g, 'rock', rock, 0, 8, -20, 28, 30, 10);
      put(g, slope(0.86, 0.6), carved('#e0aa68', 5, 2), 0, 14, -8, 46, 28, 6);
      put(g, slope(1.06, 1.1), stone('#c8884c', 8, 1), 0, 29, -8, 41, 2.4, 4.5);
      for (let i = -8; i <= 8; i++) { put(g, 'ball', plain('#e8b878'), i * 2.2, 31.2, -8, 0.8, 1.1, 0.8); }
      put(g, 'box', plain('#2a160a'), 0, 4.6, -4.6, 4.2, 9.2, 0.6);
      put(g, 'box', stone('#c8884c', 1, 1), 0, 9.8, -4.4, 6.4, 1.4, 1.2);
      for (const x of [-16.5, -6.8, 6.8, 16.5]) colossus(g, x, -2.5, 1.18, stone('#e4b070', 1, 2));
      palm(g, -29, 6, 1.5, 0.1); palm(g, 29, 7, 1.4, -0.1);
      brazier(g, -11.7, 6, 1.1); brazier(g, 11.7, 6, 1.1);
    },
    karnak(g) {
      for (const x of [-15, 15]) pylon(g, x, -12, 20, 22, '#e0b478');
      put(g, 'box', stone('#c89858', 2, 1), 0, 14, -12, 10, 3, 4);
      obelisk(g, -9, 1, 26); obelisk(g, 9, 1, 26);
      brazier(g, -4.5, 7, 1.1); brazier(g, 4.5, 7, 1.1);
      for (let i = 0; i < 4; i++) { column(g, -29 - i * 4.6, -6, 11, 1.4); column(g, 29 + i * 4.6, -6, 11, 1.4); }
      for (let i = 0; i < 3; i++) { resting(g, -16 - i * 7, 10, 1, stone('#d8a868', 1, 1), false); resting(g, 16 + i * 7, 10, 1, stone('#d8a868', 1, 1), false); }
      colossus(g, -3.8, -8, 0.55, stone('#b87858', 1, 1), 'nemes'); colossus(g, 3.8, -8, 0.55, stone('#b87858', 1, 1), 'nemes');
    },
    edfu(g) {
      for (const x of [-12.5, 12.5]) pylon(g, x, -8, 19, 27, '#e8c088');
      put(g, 'box', carved('#d8a868', 1, 1), 0, 8, -8, 7, 16, 4);
      put(g, 'box', plain('#2a160a'), 0, 4, -5.8, 4, 8, 0.4);
      put(g, 'ball', gold(), 0, 18, -5.5, 1.2, 1.2, 0.5);
      for (const d of [-1, 1]) { put(g, plate('wing', [[0, 0], [7, 1.6], [7.4, 0.4], [1, -1.1]], 0.3), textured('wing', stripes('#1f4f9a', '#f0b830', 5), 1, 1, 32, 64), 0, 18, -5.7, 1).scale.x = d; }
      brazier(g, -23, 5, 1.3); brazier(g, 23, 5, 1.3);
      // the falcon of Horus by the gate
      for (const x of [-4.6, 4.6]) {
        const dark = plain('#5a4a42', 0.4, 0.2);
        put(g, 'box', stone('#c89858', 1, 1), x, 1, 0, 3, 2, 3);
        put(g, 'ball', dark, x, 5, -0.2, 1.4, 2.8, 1.4); put(g, 'ball', dark, x, 8.3, 0.2, 1.05, 1.1, 1.1);
        put(g, 'cone', gold(), x, 8, 1.5, 0.35, 1.1, 0.35).rotation.x = Math.PI / 2 + 0.5;
        put(g, 'taper', plain('#c8442a'), x, 10, 0, 0.9, 1.7, 0.9);
        for (const d of [-1, 1]) put(g, 'ball', plain('#f8f0dc'), x + d * 0.45, 8.6, 1.15, 0.2);
      }
      for (let i = 0; i < 4; i++) { column(g, -26 - i * 4.4, -2, 10, 1.3); column(g, 26 + i * 4.4, -2, 10, 1.3); }
    },
    tut(g) {
      const wall = carved('#c8923c', 5, 2);
      put(g, 'box', wall, 0, 16, -16, 70, 34, 2);
      put(g, 'box', stone('#8a5a2c', 8, 1), 0, 34, -15, 74, 3, 4);
      for (const x of [-34, -22, 22, 34]) column(g, x, -8, 24, 2);
      put(g, slope(0.8), stone('#a87838', 2, 1), 0, 4, -4, 16, 8, 8);
      put(g, 'box', gold(), 0, 8.5, -4, 13.5, 1, 7);
      mask(g, 0, 18, -3, 4.2);
      brazier(g, -7.5, 5, 1.2); brazier(g, 7.5, 5, 1.2); brazier(g, -18.5, 3, 1.4); brazier(g, 18.5, 3, 1.4);
      guardian(g, -13.5, 0, 1.05, 0.25); guardian(g, 13.5, 0, 1.05, -0.25);
      for (const x of [-27, -24, 25, 28]) { put(g, 'taper', textured('jar', stripes('#f4ecd8', '#d8b878', 6), 1, 1, 32, 64), x, 2, 6, 1.4, 4, 1.4); put(g, 'ball', plain('#241a14'), x, 4.6, 6, 1, 0.9, 1); }
    },
    treasure(g) {
      put(g, 'box', carved('#b87c30', 5, 2), 0, 15, -18, 70, 32, 2);
      brazier(g, -17, 4, 1.5); brazier(g, 17, 4, 1.5); brazier(g, -27, 3, 1.5); brazier(g, 27, 3, 1.5);
      // the golden coffin, lying on lion legs
      const s = sub(g, 0, 0, -2);
      for (const x of [-11, 11]) { put(s, 'box', gold(), x, 2.4, 0, 2, 4.8, 4); put(s, 'ball', gold(), x * 1.14, 5.4, 0, 1.4); }
      put(s, 'box', gold(), 0, 5, 0, 26, 1.2, 6);
      put(s, 'ball', textured('coffin', stripes('#1f4f9a', '#f4bc2a', 16), 6, 1, 32, 256), 1.5, 7.6, 0, 11, 2.2, 3);
      head(sub(s, -10.5, 9, 0.5, 2), plain('#f8c83a', 0.28, 0.5, 0.2), nemes(), 'nemes', true);
      for (let i = 0; i < 60; i++) put(g, i % 5 ? 'ball' : 'box', i % 7 ? gold() : plain(i % 2 ? '#c82a4a' : '#1e8a9a', 0.2, 0.3, 0.3), (hash(i) - 0.5) * 56, 0.4 + hash(i * 3) * 0.6, 7 + hash(i * 7) * 4, 0.5 + hash(i * 11) * 0.5);
      for (const x of [-22, 22]) colossus(g, x, -10, 1, plain('#f0b830', 0.35, 0.5, 0.1), 'nemes');
      for (const x of [-32, 32]) guardian(g, x, -4, 1.1, x > 0 ? -0.3 : 0.3);
    },
    dam(g) {
      const wall = stone('#c8ac84', 12, 2);
      put(g, slope(0.94, 0.25), wall, 0, 7, -16, 96, 14, 18);
      put(g, 'box', stone('#e8dcc0', 16, 1), 0, 14.4, -16, 92, 0.9, 5);
      for (let i = -14; i <= 14; i++) put(g, 'box', plain('#8a8a92', 0.5, 0.4), i * 3.2, 16, -14, 0.3, 2.4, 0.3);
      for (const x of [-22, -14, -6, 2]) {
        put(g, 'box', plain('#5a4a3a'), x, 7, -9, 5, 6, 3);
        const fall = put(g, slope(0.6, 0.5), textured('foam', stripes('#eafaff', '#a8def4', 9), 1, 1, 32, 128), x, 3.6, -5, 4.4, 7.2, 7); fall.rotation.x = -0.05;
        for (let k = 0; k < 6; k++) put(g, 'rock', plain('#f4fcff', 0.6, 0, 0.25), x + (hash(k + x) - 0.5) * 6, 0.6, 0 + hash(k * 7 + x) * 2.5, 1.2, 0.9, 1.2);
      }
      // the lotus-flower monument of friendship
      const m = stone('#f0e6d0', 1, 4);
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        const petal = sub(g, 24 + Math.cos(a) * 3.4, 14, -16 + Math.sin(a) * 3.4, 1, -a);
        put(petal, slope(0.35, 0.5), m, 0, 11, 0, 1.6, 22, 4).rotation.z = -0.07;
        put(petal, 'ball', m, 1, 22.4, 0, 0.7, 1.6, 1.4).rotation.z = -0.5;
      }
      put(g, 'torus', m, 24, 31, -16, 4.6, 4.6, 6).rotation.x = Math.PI / 2;
      // power towers
      const steel = plain('#7a828c', 0.4, 0.6);
      for (const x of [-42, -34]) { for (const d of [-1, 1]) put(g, 'cyl', steel, x + d * 1.4, 22, -20, 0.22, 17, 0.22).rotation.z = d * 0.14; for (const y of [24, 28.6]) put(g, 'box', steel, x, y, -20, 5, 0.25, 0.25); }
      // the Egyptian flag
      put(g, 'cyl', steel, -2, 20, -15, 0.25, 11, 0.25);
      ['#ce1126', '#ffffff', '#222222'].forEach((c, i) => put(g, 'box', plain(c, 0.7, 0, 0.15), 1, 24.8 - i * 1.2, -15, 5.6, 1.2, 0.2));
      put(g, 'ball', gold(), 1, 23.6, -14.8, 0.45, 0.5, 0.2);
    },
    philae(g) {
      for (let i = 0; i < 9; i++) put(g, 'rock', stone('#8a7060', 1, 1), -28 + i * 7, 0.4, -4 + (i % 2) * 5, 6, 2.4, 6);
      for (const x of [-12, 4]) pylon(g, x, -12, 14, 18, '#e0b878');
      put(g, 'box', carved('#d8a868'), -4, 6, -12, 4, 10, 3);
      for (let i = 0; i < 7; i++) column(g, -30 + i * 3.8, -2, 7.5, 0.85);
      put(g, 'box', stone('#e0b878', 5, 1), -18.6, 10.6, -2, 26, 1.2, 3);
      for (let i = 0; i < 4; i++) { column(g, 16 + i * 4.4, -3, 10, 1.1); column(g, 16 + i * 4.4, -11, 10, 1.1); }
      put(g, slope(1.1), carved('#e0b878', 6, 1), 22.6, 14, -7, 18, 2.6, 11);
      obelisk(g, 12, 4, 14); palm(g, 36, 2, 1.4, -0.12); palm(g, -36, 0, 1.6, 0.14);
    },
    valley(g) {
      const m = stone('#c89060', 1, 2);
      colossus(g, -9, -2, 1.3, m, 'nemes'); colossus(g, 9, -2, 1.3, m, 'nemes');
      for (let i = 0; i < 16; i++) palm(g, -46 + i * 6.2 + hash(i) * 3, -16 - hash(i * 3) * 8, 1.2 + hash(i * 5) * 0.7, (hash(i * 7) - 0.5) * 0.3);
      for (const x of [-30, -24, 26, 32, 38]) { put(g, 'box', stone('#e8c090', 1, 1), x, 2.4, -6, 5, 4.8, 5); put(g, 'cap', plain(x % 4 ? '#f8f0dc' : '#3a9ac8'), x, 4.8, -6, 2, 2, 2); put(g, 'box', plain('#5a3418'), x, 1.4, -3.4, 1.4, 2.8, 0.3); }
      for (const x of [-20, 19]) { const s = sub(g, x, 0, 14); put(s, 'ball', plain('#8a4a24'), 0, 0.8, 0, 4, 1, 1.2); put(s, 'cyl', plain('#5a3418'), 0, 5, 0, 0.18, 9, 0.18); put(s, plate('sail', [[0, 0], [0.4, 9], [5, 1]], 0.15), plain('#fff8e8', 0.8, 0, 0.12), 0.2, 2, 0, 1); }
    },
    white(g) {
      const chalk = plain('#f8f4e8', 0.75, 0, 0.14);
      const mush = (x, z, s) => { put(g, 'taper', chalk, x, 3 * s, z, 2 * s, 6 * s, 2 * s); put(g, 'rock', chalk, x, 7.4 * s, z, 4.6 * s, 2.7 * s, 3.6 * s); put(g, 'rock', chalk, x + 1.4 * s, 8.6 * s, z, 2.6 * s, 1.8 * s, 2.4 * s); };
      mush(-22, -4, 1.7); mush(-6, -14, 1.2); mush(9, -2, 2.1); mush(27, -10, 1.4); mush(39, 2, 0.9); mush(-38, -10, 1.1);
      for (let i = 0; i < 5; i++) put(g, 'pyr', chalk, -44 + i * 22 + hash(i) * 8, 7, -28, 16, 14 + hash(i * 3) * 8, 16);
      // a camel resting in the sand
      const c = sub(g, -12, 0, 12, 1.2, 0.5); const tan = plain('#c89050');
      put(c, 'ball', tan, 0, 3.2, 0, 2.6, 1.4, 1.3); put(c, 'ball', tan, -0.2, 4.4, 0, 1.1, 1.1, 0.9);
      for (const x of [-1.6, 1.6]) for (const z of [-0.7, 0.7]) put(c, 'taper', tan, x, 1.4, z, 0.3, 2.8, 0.3);
      put(c, 'taper', tan, 2.6, 4.4, 0, 0.5, 2.8, 0.5).rotation.z = -0.55; put(c, 'ball', tan, 3.7, 5.7, 0, 0.9, 0.55, 0.55);
      put(c, 'box', textured('saddle', stripes('#c82a3a', '#1f4f9a', 6), 1, 1, 32, 64), -0.2, 4.3, 0, 2.2, 0.9, 2.5);
    },
    catherine(g) {
      const peak = stone('#b87058', 4, 4);
      put(g, 'cone', peak, -12, 17, -30, 30, 36, 20); put(g, 'cone', peak, 18, 13, -34, 26, 28, 18); put(g, 'cone', peak, 40, 9, -26, 18, 20, 14);
      const m = stone('#e0bc8c', 6, 2);
      put(g, 'box', m, 0, 5, -4, 34, 10, 10); merlons(g, m, -16.4, 16.4, 10.5, 0.6);
      for (const x of [-18, 18]) { put(g, 'box', m, x, 6.5, -4, 6, 13, 7); merlons(g, m, x - 2.4, x + 2.4, 13.5, -0.8); }
      put(g, 'box', stone('#d8a878', 1, 2), 6, 13, -5, 5, 10, 5); put(g, 'pyr', plain('#a8503c'), 6, 20.5, -5, 7, 5, 7);
      put(g, 'box', plain('#3a2010'), 0, 2.6, 1.15, 3.4, 5.2, 0.3);
      for (const x of [-11, -6, 11]) put(g, 'box', plain('#3a2010'), x, 6.4, 1.15, 1.2, 1.8, 0.3);
      for (const x of [-28, -25, 26]) { put(g, 'taper', plain('#6a4a30'), x, 2, 4, 0.5, 4, 0.5); put(g, 'cone', plain('#2e6a3a'), x, 7.5, 4, 1.8, 9, 1.8); }
    },
    qaitbay(g) {
      const m = stone('#e8cc98', 5, 2);
      for (let i = 0; i < 12; i++) put(g, 'rock', plain('#8a8078'), -33 + i * 6, 0.6, 4 + (i % 2) * 2, 3.8, 2.2, 3);
      put(g, 'box', m, 0, 5, -8, 48, 8, 14); merlons(g, m, -23, 23, 9.6, -1.4);
      put(g, 'box', m, 0, 15, -10, 20, 13, 12); merlons(g, m, -9.4, 9.4, 22, -4.4);
      for (const x of [-24, -11, 11, 24]) { const top = Math.abs(x) > 12 ? 13 : 24; put(g, 'cyl', m, x, top / 2, x * x > 144 ? -2 : -4.5, 3, top, 3); put(g, 'cap', plain('#d8b070'), x, top, x * x > 144 ? -2 : -4.5, 3.2, 3, 3.2); }
      put(g, 'box', plain('#3a2010'), 0, 4, -0.9, 4, 6, 0.3);
      for (const x of [-6, 0, 6]) put(g, 'box', plain('#3a2010'), x, 16, -3.9, 1.6, 3, 0.3);
      put(g, 'cyl', plain('#6a6a72'), 0, 26, -10, 0.2, 8, 0.2);
      ['#ce1126', '#ffffff', '#222222'].forEach((c, i) => put(g, 'box', plain(c, 0.7, 0, 0.15), 2.2, 29.4 - i * 0.9, -10, 4.2, 0.9, 0.2));
    },
    siwa(g) {
      const mud = stone('#c8925c', 1, 1);
      put(g, 'rock', stone('#a87448', 3, 3), 0, -2, -18, 30, 14, 14);
      for (let i = 0; i < 44; i++) {
        const x = (hash(i) - 0.5) * 46; const lift = Math.max(0, 12 - Math.abs(x) * 0.48) * (0.5 + hash(i * 3) * 0.5);
        const h = 4 + hash(i * 5) * 8; const w = 3 + hash(i * 7) * 3;
        put(g, slope(0.82), mud, x, lift + h / 2, -12 + hash(i * 9) * 8, w, h, w);
        put(g, 'box', plain('#4a2a14'), x, lift + h * 0.62, -12 + hash(i * 9) * 8 + w * 0.5, w * 0.24, w * 0.4, 0.4);
      }
      for (let i = 0; i < 18; i++) palm(g, -46 + i * 5.4, 2 + hash(i) * 5, 1 + hash(i * 3) * 0.6, (hash(i * 7) - 0.5) * 0.3);
    },
    citadel(g) {
      const m = stone('#e4c490', 8, 2);
      put(g, 'rock', stone('#b08858', 4, 2), 0, -3, -16, 44, 12, 14);
      put(g, 'box', m, 0, 11, -12, 56, 7, 8); merlons(g, m, -27, 27, 15, -8.2);
      for (const x of [-28, -14, 14, 28]) { put(g, 'cyl', m, x, 11, -9, 3.4, 12, 3.4); merlons(g, m, x - 2, x + 2, 17.6, -7); }
      const white = stone('#f4e8d0', 3, 2); const dome = plain('#9aa8bc', 0.35, 0.5);
      put(g, 'box', white, 0, 19, -16, 18, 10, 10);
      put(g, 'cap', dome, 0, 24, -16, 7.4, 8, 7.4);
      for (const x of [-8, 8]) { put(g, 'cap', dome, x, 24, -12.5, 3.2, 3.6, 3.2); put(g, 'cap', dome, x * 0.5, 24, -10.5, 2, 2.2, 2); }
      put(g, 'ball', gold(), 0, 33, -16, 0.6);
      minaret(g, -12.5, -12, 38, white); minaret(g, 12.5, -12, 38, white);
    },
    suez(g) {
      const ship = (x, z, s, hull) => {
        const o = sub(g, x, 0, z, s);
        put(o, slope(1.16, 1), plain(hull, 0.5), 0, 2.2, 0, 26, 4, 6);
        put(o, 'box', plain('#f4f4f4', 0.6), 0, 4.6, 0, 29.6, 0.8, 6.4);
        for (let i = 0; i < 18; i++) put(o, 'box', plain(['#d84a2a', '#2a7ac8', '#2a9a5a', '#e8a82a', '#7a4ac8'][Math.floor(hash(i + x) * 5)], 0.6), -11 + (i % 6) * 3.6, 6.2 + Math.floor(i / 6) * 2.1, 0, 3.4, 2, 5.4);
        put(o, 'box', plain('#f4f4f4', 0.5), 11.6, 9.5, 0, 3.6, 9, 5.4); put(o, 'box', plain('#1a4a6a', 0.2, 0.4), 11.6, 13, 0, 3.8, 1.2, 5.6);
        put(o, 'cyl', plain('#c8321a'), 12.2, 15.5, 0, 1, 3, 1);
      };
      ship(-18, -2, 1.1, '#a8321c'); ship(24, -16, 0.85, '#1a3a6a');
      // the bridge of peace over the canal
      const m = stone('#e8dcc4', 1, 4);
      for (const x of [-32, 32]) { put(g, slope(0.6), m, x, 19, -30, 4, 38, 4); put(g, 'pyr', gold(), x, 39.6, -30, 3, 3.4, 3); }
      put(g, 'box', plain('#b8b0a0'), 0, 22, -30, 100, 1.4, 4);
      for (const x of [-32, 32]) for (let i = 1; i <= 5; i++) for (const d of [-1, 1]) { const dx = d * i * 5.6; const len = Math.hypot(dx, 15); put(g, 'cyl', plain('#f4f4f4'), x + dx / 2, 30, -30, 0.14, len, 0.14).rotation.z = Math.atan2(dx, 15); }
    },
  };

  return {
    build(id) {
      const g = new THREE.Group();
      (B[id] || B.giza)(g);
      bakeStatic(g);
      return g;
    },
    dispose() {
      texs.forEach((t) => t.dispose()); mats.forEach((m) => m.dispose()); mats.clear(); texs.length = 0;
    },
  };
}
