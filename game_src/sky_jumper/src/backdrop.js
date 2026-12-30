// One 3D backdrop per sky: nine Egyptian places and skies, built from shapes. Everything is in screen pixels:
// x from 0 to Wd, y from the bottom of the screen; R is the shorter side of the screen.
import * as THREE from 'three';
import { mat, box, cyl, ball, cone, group, palm, hash } from '../../cozy_kit/diorama.js';

const TAU = Math.PI * 2;
const flat = (m) => { m.traverse((o) => { o.castShadow = false; }); return m; };
const dome = (p, r, color, y) => { const d = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 8, 0, TAU, 0, Math.PI / 2), mat(color)); d.position.y = y; p.add(d); return d; };
const ring = (p, r, tube, color, arc = TAU) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 48, arc), mat(color)); p.add(m); return m; };
const puff = (p, x, y, z, r, color) => { const g = group(p, x, y, z); for (const [a, b, c] of [[0, 0, 1], [0.9, -0.15, 0.72], [-0.9, -0.2, 0.68], [0.28, 0.45, 0.68]]) ball(g, r * c, color, a * r, b * r, 0).scale.z = 0.6; return g; };

function river(g, Wd, R, color = 0x3a9ad0) {
  box(g, Wd * 1.3, R * 0.11, R * 0.06, color, Wd / 2, R * 0.14, -R * 0.7);
  for (let i = 0; i < 24; i++) box(g, R * 0.05, R * 0.006, R * 0.01, 0xd8f4ff, hash(i) * Wd, R * (0.1 + hash(i + 9) * 0.08), -R * 0.66);
}
function palms(g, Wd, R, n, y = 0.18) {
  for (let i = 0; i < n; i++) { const p = palm(g, 0, 0, R * (0.022 + hash(i + 4) * 0.012), i); p.position.set((i + hash(i)) * Wd / (n - 0.5), R * y, -R * 0.55); }
}
function town(g, Wd, R) {
  river(g, Wd, R); palms(g, Wd, R, 9);
  const walls = [0xffd9a0, 0xffc0a8, 0xbfe0c8, 0xf6e3b4, 0xc9d4f4];
  let x = -R * 0.04; let i = 0;
  while (x < Wd) {
    const w = R * (0.13 + ((i * 7) % 5) * 0.02); const h = R * (0.1 + ((i * 11) % 4) * 0.034);
    const house = group(g, x + w / 2, 0, -R * 0.25 - (i % 2) * R * 0.05);
    box(house, w, h, w * 0.7, walls[i % 5], 0, h / 2, 0);
    box(house, w * 1.06, h * 0.07, w * 0.76, 0xfff4e0, 0, h, 0);
    for (let c = -1; c <= 1; c += 2) for (let r = 0; r < 2; r++) if (h * (0.66 - r * 0.38) > R * 0.02) box(house, w * 0.17, R * 0.028, R * 0.01, 0x5a94c8, c * w * 0.22, h * (0.68 - r * 0.38), w * 0.355);
    if (i % 3 === 0) dome(house, w * 0.3, i % 2 ? 0x3a9ad8 : 0xe8a860, h);
    else if (i % 3 === 1) { cyl(house, w * 0.16, w * 0.14, h * 0.24, 0xb86a3a, w * 0.22, h * 1.14, 0, 10); cyl(house, w * 0.18, w * 0.18, h * 0.04, 0x8a4a2a, w * 0.22, h * 1.27, 0, 10); }
    else for (let k = 0; k < 6; k++) box(house, w * 0.13, h * 0.16, R * 0.008, [0xe8564a, 0xffd23a, 0x3a8ae8][k % 3], -w * 0.38 + k * w * 0.15, h * 1.13, 0).rotation.z = 0.1;
    x += w + R * 0.012; i++;
  }
}

// each builder adds the ground scene to g and returns the things that float in the sky, to be animated
const BUILD = [
  (g, Wd, H, R) => { town(g, Wd, R); return []; },
  (g, Wd, H, R) => { // kites over the neighbourhood
    town(g, Wd, R);
    return [0, 1, 2, 3].map((i) => {
      const k = group(g, Wd * (0.14 + i * 0.25), H * (0.34 + hash(i) * 0.36), -R);
      const s = R * (0.05 + hash(i + 2) * 0.02);
      const d = cone(k, s, s * 1.3, [0xe8564a, 0xffd23a, 0x3ab8a8, 0x9a6ae0][i], 0, s * 0.65, 0, 4); d.scale.z = 0.12;
      const low = cone(k, s, s * 1.1, [0xffd23a, 0xe8564a, 0xffffff, 0xff9a3a][i], 0, -s * 0.55, 0, 4); low.rotation.x = Math.PI; low.scale.z = 0.12;
      for (let j = 0; j < 4; j++) ball(k, s * 0.12, [0xff6a9a, 0x4ab8ff][j % 2], Math.sin(j * 1.7) * s * 0.35, -s * (1.3 + j * 0.45), 0);
      return { o: k, x: k.position.x, y: k.position.y, sway: R * 0.04, spin: 0.22 };
    });
  },
  (g, Wd, H, R) => { // a sea of clouds
    for (let i = 0; i < 26; i++) puff(g, (i % 13) * Wd / 12 + (i > 12 ? Wd / 24 : 0), R * (i > 12 ? 0.05 : 0.14) + hash(i) * R * 0.05, i > 12 ? -R * 0.2 : -R * 0.6, R * (0.08 + hash(i + 3) * 0.05), i > 12 ? 0xffffff : 0xd4e8ff);
    return [0, 1, 2].map((i) => { const p = puff(g, Wd * (0.2 + i * 0.3), H * (0.4 + i * 0.17), -R * 1.6, R * 0.07, 0xffffff); return { o: p, x: p.position.x, y: p.position.y, sway: R * 0.07, spin: 0 }; });
  },
  (g, Wd, H, R) => { // Luxor: temple columns, desert, hot-air balloons
    river(g, Wd, R); palms(g, Wd, R, 6);
    for (let i = 0; i < 12; i++) ball(g, R * 0.16, i % 2 ? 0xe8c47a : 0xdcb468, i * Wd / 11, -R * 0.07, -R * 0.3).scale.set(1.5, 0.8, 0.6);
    const temple = group(g, Wd * 0.5, R * 0.06, -R * 0.2);
    for (let i = -4; i <= 4; i++) { if (!i) continue; cyl(temple, R * 0.02, R * 0.024, R * 0.17, 0xd8b476, i * R * 0.07, R * 0.085, 0, 10); cyl(temple, R * 0.032, R * 0.02, R * 0.03, 0xc89a58, i * R * 0.07, R * 0.185, 0, 10); }
    box(temple, R * 0.62, R * 0.03, R * 0.06, 0xc89a58, 0, R * 0.215, 0);
    return [0, 1, 2].map((i) => {
      const b = group(g, Wd * (0.16 + i * 0.34), H * (0.38 + hash(i + 5) * 0.34), -R * 1.2); const s = R * (0.06 + i * 0.008);
      const skin = [0xe8564a, 0x2ab8a8, 0xff9a3a][i];
      ball(b, s, skin, 0, 0, 0).scale.set(1, 1.15, 1);
      ring(b, s * 0.99, s * 0.09, 0xfff0c8).rotation.x = Math.PI / 2;
      cone(b, s * 0.62, s * 0.6, skin, 0, -s * 1.05, 0, 14).rotation.x = Math.PI;
      for (const x of [-1, 1]) cyl(b, s * 0.02, s * 0.02, s * 0.5, 0x6a4a2a, x * s * 0.22, -s * 1.5, 0, 6);
      box(b, s * 0.55, s * 0.36, s * 0.5, 0xa0682a, 0, -s * 1.85, 0);
      return { o: b, x: b.position.x, y: b.position.y, sway: R * 0.03, spin: 0 };
    });
  },
  (g, Wd, H, R) => { // green hills under a rainbow
    const bow = group(g, Wd * 0.5, R * 0.02, -R * 1.5); const big = Math.min(Wd * 0.48, H * 0.55);
    [0xff5a4a, 0xff9a3a, 0xffd24a, 0x5ac850, 0x4a9ae8, 0x9a5ad8].forEach((c, i) => ring(bow, big - i * R * 0.025, R * 0.012, c, Math.PI));
    for (let i = 0; i < 9; i++) ball(g, R * 0.2, i % 2 ? 0x6ac84e : 0x52b23c, i * Wd / 8, -R * 0.06, -R * (0.35 + (i % 2) * 0.12)).scale.set(1.4, 0.85, 0.5);
    for (let i = 0; i < 12; i++) { const t = group(g, (i + hash(i)) * Wd / 12, R * (0.07 + hash(i + 2) * 0.05), -R * 0.15); cyl(t, R * 0.008, R * 0.01, R * 0.05, 0x8a5a30, 0, R * 0.025, 0, 8); ball(t, R * 0.035, [0x2f9a3a, 0xff8ac0, 0x48b848][i % 3], 0, R * 0.07, 0); }
    return [];
  },
  (g, Wd, H, R) => { // sunset on the Nile: pyramids, a felucca, the big sun
    ball(g, R * 0.11, 0xffd46a, Wd * 0.76, R * 0.42, -R * 2);
    for (const [x, s] of [[0.2, 0.2], [0.36, 0.14], [0.08, 0.1]]) { const p = cone(g, R * s, R * s * 1.15, 0xd8904a, Wd * x, R * (0.16 + s * 0.55), -R * 0.9, 4); p.rotation.y = Math.PI / 4 - 0.25; }
    river(g, Wd, R, 0x2a78b8); palms(g, Wd, R, 7, 0.06);
    const boat = group(g, Wd * 0.62, R * 0.16, -R * 0.3); box(boat, R * 0.17, R * 0.028, R * 0.05, 0x8a4a2a, 0, 0, 0); cyl(boat, R * 0.004, R * 0.004, R * 0.2, 0x5a3a1a, 0, R * 0.1, 0, 6);
    const sail = cone(boat, R * 0.075, R * 0.17, 0xfff6e8, R * 0.035, R * 0.11, 0, 3); sail.scale.z = 0.08;
    return [{ o: boat, x: boat.position.x, y: boat.position.y, sway: R * 0.09, spin: 0 }];
  },
  (g, Wd, H, R) => { // Sinai at night: mountains, tents, a campfire
    for (let i = 0; i < 9; i++) cone(g, R * (0.16 + hash(i) * 0.08), R * (0.24 + hash(i + 3) * 0.16), i % 2 ? 0x8a5a78 : 0x6a4668, i * Wd / 8, R * 0.1, -R * (0.6 + (i % 2) * 0.2), 6);
    for (let i = 0; i < 14; i++) ball(g, R * 0.12, 0xb8865a, i * Wd / 13, -R * 0.06, -R * 0.25).scale.set(1.5, 0.75, 0.6);
    for (const x of [0.2, 0.72]) { const t = cone(g, R * 0.09, R * 0.11, x < 0.5 ? 0xc8443a : 0x3a78c8, Wd * x, R * 0.09, -R * 0.1, 4); t.rotation.y = Math.PI / 4; box(g, R * 0.025, R * 0.045, R * 0.01, 0xffe27a, Wd * x, R * 0.06, 0); }
    const fire = group(g, Wd * 0.45, R * 0.06, 0);
    cone(fire, R * 0.024, R * 0.065, 0xff8a2a, 0, R * 0.02, 0, 8); cone(fire, R * 0.013, R * 0.04, 0xffe24a, 0, R * 0.012, R * 0.02, 8);
    return [{ o: fire, x: fire.position.x, y: fire.position.y, sway: 0, spin: 0, flame: true }];
  },
  (g, Wd, H, R) => { // Aswan under the moon: Nubian houses by the water
    const moon = group(g, Wd * 0.78, H * 0.72, -R * 2); ball(moon, R * 0.1, 0xfff2c0, 0, 0, 0);
    for (const [x, y, s] of [[-0.035, 0.02, 0.022], [0.03, -0.035, 0.016], [0.015, 0.045, 0.012]]) ball(moon, R * s, 0xe0d098, R * x, R * y, R * 0.085).scale.z = 0.3;
    river(g, Wd, R, 0x2a5a9a); palms(g, Wd, R, 8, 0.15);
    let x = R * 0.02; let i = 0;
    while (x < Wd) {
      const w = R * 0.17; const h = R * (0.09 + (i % 3) * 0.022); const house = group(g, x + w / 2, 0, -R * 0.2);
      box(house, w, h, w * 0.6, [0x3a8ad0, 0xf0b040, 0xf4ece0, 0xd86a50][i % 4], 0, h / 2, 0);
      dome(house, w * 0.34, 0xf4ece0, h);
      box(house, w * 0.2, h * 0.5, R * 0.01, 0xffdc7a, 0, h * 0.26, w * 0.31);
      x += w * 1.35; i++;
    }
    return [];
  },
  (g, Wd, H, R) => { // the jumper galaxy: planets and a rocket
    for (let i = 0; i < 9; i++) ball(g, R * 0.17, i % 2 ? 0x8a78b8 : 0x6a5a98, i * Wd / 8, -R * 0.08, -R * 0.3).scale.set(1.4, 0.8, 0.6);
    for (let i = 0; i < 14; i++) ball(g, R * (0.014 + hash(i) * 0.014), 0x51447c, hash(i + 1) * Wd, R * (0.01 + hash(i + 2) * 0.06), -R * 0.05).scale.y = 0.45;
    const out = [[0.18, 0.68, 0.085, 0xd86ac8, true], [0.82, 0.46, 0.055, 0x5ac8e8, false], [0.6, 0.82, 0.035, 0xffa85a, false]].map(([x, y, r, c, hasRing], i) => {
      const p = group(g, Wd * x, H * y, -R * 2); ball(p, R * r, c, 0, 0, 0);
      if (hasRing) { const rg = ring(p, R * r * 1.6, R * r * 0.1, 0xffd24a); rg.rotation.x = 1.25; rg.rotation.y = 0.2; }
      return { o: p, x: p.position.x, y: p.position.y, sway: R * 0.015, spin: 0, turn: 0.3 + i * 0.1 };
    });
    const rk = group(g, Wd * 0.4, H * 0.5, -R); const s = R * 0.03;
    cyl(rk, s, s, s * 3, 0xf4f4fa, 0, 0, 0, 14); cone(rk, s, s * 1.4, 0xe8564a, 0, s * 2.2, 0, 14); ball(rk, s * 0.45, 0x5ab8ff, 0, s * 0.4, s * 0.8);
    for (const x of [-1, 1]) box(rk, s * 0.8, s, s * 0.3, 0xe8564a, x * s * 1.1, -s * 1.2, 0).rotation.z = -x * 0.5;
    cone(rk, s * 0.7, s * 1.6, 0xffa82a, 0, -s * 2.3, 0, 10).rotation.x = Math.PI; rk.rotation.z = -0.7;
    out.push({ o: rk, x: rk.position.x, y: rk.position.y, sway: R * 0.12, spin: 0 });
    return out;
  },
];

export function makeBackdrop(world, Wd, H, R) {
  const root = new THREE.Group(); const ground = group(root, 0, 0, 0);
  const floating = BUILD[Math.max(0, Math.min(BUILD.length - 1, world))](ground, Wd, H, R);
  flat(root); ground.rotation.x = 0.16; ground.position.y = R * 0.045;
  return {
    root,
    anim(t) {
      floating.forEach((f, i) => {
        if (f.flame) { f.o.scale.y = 0.8 + 0.3 * Math.abs(Math.sin(t * 9)); return; }
        f.o.position.x = f.x + Math.sin(t * 0.35 + i * 2) * f.sway; f.o.position.y = f.y + Math.sin(t * 0.8 + i) * R * 0.012;
        if (f.spin) f.o.rotation.z = Math.sin(t * 1.3 + i) * f.spin;
        if (f.turn) f.o.rotation.y = t * f.turn;
      });
    },
  };
}
