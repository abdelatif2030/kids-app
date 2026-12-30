// The night market delivery ride (the owner's film 0617): stalls with striped awnings and fruit on both sides, red
// lanterns strung across, a wet black road and rain; the rider on a teal scooter with a delivery box.
import * as THREE from 'three';

const geo = { box: new THREE.BoxGeometry(1, 1, 1), ball: new THREE.SphereGeometry(0.5, 14, 10), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 18) };
const mats = new Map();
const M = (c, glow = 0, rough = 0.7) => { const k = `${c}|${glow}|${rough}`; if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, emissive: glow ? c : 0, emissiveIntensity: glow, roughness: rough })); return mats.get(k); };
const part = (g, shape, mat, x, y, z, sx, sy, sz) => { const o = new THREE.Mesh(shape, mat); o.position.set(x, y, z); o.scale.set(sx, sy, sz); g.add(o); return o; };

function sign(text, bg) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 96;
  const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 256, 96); x.strokeStyle = '#fff'; x.lineWidth = 6; x.strokeRect(5, 5, 246, 86);
  x.fillStyle = '#fff'; x.font = '900 52px Tajawal, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, 52);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map: t });
}

const NAMES = ['كشري', 'عصير', 'كنافة', 'ذرة', 'فول', 'آيس كريم', 'فطير', 'مانجة'];
const CLOTH = [0xe8342a, 0x14a08a, 0xf0a818, 0x2a62d0, 0xc8308a, 0x38a840];
const FRUIT = [0xff8a1a, 0xf0e030, 0x58c038, 0xe02848, 0xa050c8];

export function makeMarket(scene) {
  const root = new THREE.Group(); scene.add(root);
  const SEG = 14, COUNT = 12;
  const signs = NAMES.map((n, i) => sign(n, ['#b81828', '#0a7a66', '#c8780a', '#24489a'][i % 4]));
  const signGeo = new THREE.PlaneGeometry(2.4, 0.9);
  const segs = [];
  for (let s = 0; s < COUNT; s++) {
    const g = new THREE.Group();
    for (const d of [-1, 1]) {
      for (let k = 0; k < 2; k++) {
        const i = s * 4 + k * 2 + (d > 0 ? 1 : 0), z = k * 7 + 3.5, x = d * 7.6, cloth = CLOTH[i % CLOTH.length];
        part(g, geo.box, M(0x6a3a1c), x, 0.6, z, 2.4, 1.2, 5.6);
        for (let n = 0; n < 24; n++) part(g, geo.ball, M(FRUIT[(i + (n >> 3)) % FRUIT.length], 0.25), x - d * (0.75 - (n % 3) * 0.55), 1.36 + (n % 3) * 0.14, z - 2.4 + (n >> 3) * 2.0 + (n % 8 % 3) * 0.3, 0.42, 0.42, 0.42);
        for (let n = 0; n < 8; n++) { const a = part(g, geo.box, M(n % 2 ? 0xf8efe0 : cloth, 0.22), x - d * 0.55, 3.35, z - 2.45 + n * 0.7, 3.2, 0.1, 0.7); a.rotation.z = d * 0.32; part(g, geo.box, M(n % 2 ? 0xf8efe0 : cloth, 0.22), x - d * 2.05, 2.68, z - 2.45 + n * 0.7, 0.06, 0.36, 0.62); }
        for (const e of [-2.7, 2.7]) part(g, geo.cyl, M(0x3a2a20), x - d * 1.1, 1.8, z + e, 0.14, 3.6, 0.14);
        part(g, geo.ball, M(0xffe0a0, 1.6), x - d * 0.8, 2.75, z, 0.34, 0.34, 0.34); // the bulb over the goods
        const p = new THREE.Mesh(signGeo, signs[i % signs.length]); p.position.set(d * 6.1, 4.35, z); p.rotation.y = d > 0 ? -Math.PI * 0.72 : Math.PI * 0.72; g.add(p);
        if (i % 3 === 0) { // someone shopping
          const sx = d * 5.6, shirt = CLOTH[(i + 2) % CLOTH.length];
          part(g, geo.cyl, M(0x283048), sx, 0.42, z + 1.4, 0.34, 0.84, 0.3); part(g, geo.cyl, M(shirt, 0.15), sx, 1.22, z + 1.4, 0.55, 0.8, 0.42); part(g, geo.ball, M(0xc8885a), sx, 1.88, z + 1.4, 0.46, 0.5, 0.46); part(g, geo.ball, M(0x20140c), sx, 2.02, z + 1.38, 0.48, 0.3, 0.48);
        }
      }
    }
    // a string of red lanterns across the street
    const wire = part(g, geo.box, M(0x14141a), 0, 8.1, 1, 15, 0.03, 0.03); wire.castShadow = false;
    for (let n = -3; n <= 3; n++) {
      const y = 7.7 - (1 - (n * n) / 9) * 0.45;
      part(g, geo.ball, M(0xff3a1a, 0.95), n * 2.1, y, 1, 0.72, 0.86, 0.72); part(g, geo.cyl, M(0xf0b020, 0.5), n * 2.1, y + 0.45, 1, 0.34, 0.1, 0.34); part(g, geo.cyl, M(0xf0b020, 0.5), n * 2.1, y - 0.45, 1, 0.34, 0.1, 0.34); part(g, geo.box, M(0xf0b020, 0.4), n * 2.1, y - 0.68, 1, 0.06, 0.34, 0.06);
    }
    // the wet road shines under them
    for (let n = 0; n < 6; n++) { const q = part(g, geo.box, new THREE.MeshBasicMaterial({ color: n % 2 ? 0xff6a2a : 0xffb060, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false }), -4.4 + ((n * 37 + s * 13) % 90) / 10, 0.04, (n * 2.3 + s) % SEG, 0.22 + (n % 3) * 0.12, 0.01, 3.6); q.renderOrder = 1; }
    root.add(g); segs.push(g);
  }
  const DROPS = 420, pos = new Float32Array(DROPS * 6);
  for (let i = 0; i < DROPS; i++) { const x = Math.random() * 24 - 12, y = Math.random() * 12, z = Math.random() * 50; pos.set([x, y, z, x + 0.05, y + 0.55, z], i * 6); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xaac4ff, transparent: true, opacity: 0.4 }));
  rain.frustumCulled = false; root.add(rain);
  return {
    root,
    update(z, dt) {
      const first = Math.floor((z - 16) / SEG);
      for (let k = 0; k < COUNT; k++) { const n = first + k; segs[((n % COUNT) + COUNT) % COUNT].position.z = n * SEG; }
      rain.position.z = z - 8;
      const p = rg.attributes.position;
      for (let i = 0; i < DROPS; i++) { let y = p.getY(i * 2) - 16 * dt; if (y < 0) y += 12; p.setY(i * 2, y); p.setY(i * 2 + 1, y + 0.55); }
      p.needsUpdate = true;
    },
    dispose() { scene.remove(root); rg.dispose(); signGeo.dispose(); for (const s of signs) { s.map.dispose(); s.dispose(); } },
  };
}

/** The teal delivery scooter, facing +z, with the box behind the seat. */
export function makeScooter() {
  const g = new THREE.Group();
  const teal = M(0x14a090, 0.12, 0.35), red = M(0xd8282a, 0.15, 0.4), black = M(0x141418, 0, 0.6), metal = M(0xd0d4dc, 0, 0.25);
  const wheels = [];
  for (const z of [-0.78, 0.98]) {
    const w = new THREE.Group(); w.position.set(0, 0.34, z);
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.1, 10, 22), black); tyre.rotation.y = Math.PI / 2; w.add(tyre);
    part(w, geo.box, metal, 0, 0, 0, 0.08, 0.36, 0.06); part(w, geo.box, metal, 0, 0, 0, 0.08, 0.06, 0.36);
    g.add(w); wheels.push(w);
  }
  part(g, geo.box, black, 0, 0.36, 0.1, 0.5, 0.1, 1.1); // the floor board
  part(g, geo.ball, teal, 0, 0.66, -0.62, 0.62, 0.66, 1.0); part(g, geo.box, black, 0, 1.03, -0.45, 0.36, 0.13, 0.82); // rear body and seat
  const front = part(g, geo.box, teal, 0, 0.82, 0.78, 0.46, 0.95, 0.16); front.rotation.x = -0.3;
  part(g, geo.ball, teal, 0, 0.55, 0.98, 0.34, 0.3, 0.72);
  part(g, geo.ball, M(0xfff2b0, 2.2), 0, 1.3, 0.78, 0.24, 0.2, 0.16); // head lamp
  part(g, geo.cyl, metal, 0, 1.38, 0.62, 0.07, 0.95, 0.07).rotation.z = Math.PI / 2;
  for (const x of [-0.46, 0.46]) part(g, geo.cyl, black, x, 1.38, 0.62, 0.1, 0.18, 0.1).rotation.z = Math.PI / 2;
  part(g, geo.box, red, 0, 1.35, -1.02, 0.78, 0.6, 0.56); part(g, geo.box, M(0xf8f4ea), 0, 1.69, -1.02, 0.82, 0.09, 0.6); part(g, geo.box, M(0xf8f4ea, 0.3), 0, 1.35, -1.31, 0.4, 0.24, 0.02); // the delivery box
  part(g, geo.box, M(0xff2a2a, 2), 0, 0.82, -1.14, 0.22, 0.09, 0.05);
  g.userData.wheels = wheels;
  return g;
}

export function makeHelmet() {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.29, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), M(0xf8f8f4, 0.08, 0.25)); g.add(shell);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.284, 0.028, 8, 30), M(0x14a090, 0.2)); band.rotation.x = Math.PI / 2; band.position.y = 0.02; g.add(band);
  part(g, geo.box, M(0xd8282a, 0.2), 0, 0.2, -0.04, 0.09, 0.19, 0.36);
  return g;
}

/** What is on the market road: an open drain, a cat sitting in the way, stacked crates, a delivery bag to pick up. */
export function makeMarketThing(kind, id) {
  const g = new THREE.Group();
  if (kind === 'hole') {
    part(g, geo.cyl, M(0x020204, 0, 1), 0, 0.03, 0, 2.3, 0.02, 1.9);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.14, 0.09, 8, 30), M(0x8a8e98)); rim.rotation.x = Math.PI / 2; rim.scale.y = 0.83; rim.position.y = 0.05; g.add(rim);
  } else if (kind === 'cat') {
    const fur = M([0xe89038, 0xf4f0e8, 0x6a6470][id % 3], 0.12), dark = M(0x1a1410);
    part(g, geo.ball, fur, 0, 0.42, 0, 0.66, 0.84, 0.7); part(g, geo.ball, fur, 0, 1.02, -0.12, 0.6, 0.52, 0.54);
    for (const x of [-0.2, 0.2]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 8), fur); ear.position.set(x, 1.34, -0.12); ear.rotation.z = -x * 0.9; g.add(ear); part(g, geo.ball, M(0x8af040, 0.9), x * 0.6, 1.07, -0.38, 0.1, 0.11, 0.05); part(g, geo.ball, dark, x * 0.6, 1.07, -0.405, 0.035, 0.08, 0.03); part(g, geo.ball, fur, x * 0.9, 0.09, -0.3, 0.2, 0.18, 0.28); }
    part(g, geo.ball, M(0xe8807a), 0, 0.96, -0.39, 0.09, 0.06, 0.05);
    const tail = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.08, 8, 18, Math.PI * 1.1), fur); tail.position.set(0.34, 0.45, 0.18); tail.rotation.y = 0.5; g.add(tail);
  } else if (kind === 'crates') {
    for (const [y, x, turn] of [[0.3, -0.42, 0.06], [0.3, 0.46, -0.1], [0.88, 0.02, 0.14]]) {
      const c = new THREE.Group(); c.position.set(x, y, 0); c.rotation.y = turn; g.add(c);
      part(c, geo.box, M(0xc88a3a), 0, 0, 0, 0.82, 0.56, 0.8);
      for (const e of [-0.2, 0.2]) part(c, geo.box, M(0x7a4a1a), 0, e, 0, 0.86, 0.07, 0.84);
      for (let n = 0; n < 4; n++) part(c, geo.ball, M(FRUIT[(id + n) % FRUIT.length], 0.15), -0.2 + (n % 2) * 0.4, 0.32, -0.2 + (n >> 1) * 0.4, 0.28, 0.28, 0.28);
    }
  } else { // the delivery bag
    part(g, geo.box, M(0xfaf4e6, 0.35), 0, 0, 0, 0.66, 0.7, 0.44);
    part(g, geo.box, M(0xd8282a, 0.4), 0, -0.02, 0, 0.68, 0.22, 0.46);
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.035, 8, 16, Math.PI), M(0xd8282a, 0.4)); h.position.y = 0.35; g.add(h);
  }
  return g;
}
