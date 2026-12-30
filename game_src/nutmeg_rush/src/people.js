// People with real proportions: footballers (and the keeper) with jointed-looking legs, arms, boots and gloves, and a
// low-poly spectator (shoulders, head, two raised or resting arms) repeated through the stands.
import * as THREE from 'three';

const v = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = v(0, 1, 0);

/** A rounded tapered limb from a to b. */
function bone(mat, a, b, r0, r1 = r0) {
  const d = b.clone().sub(a), len = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, 10), mat);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(UP, d.normalize());
  return m;
}
function ball(mat, p, r, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mat);
  m.position.copy(p); m.scale.set(sx, sy, sz);
  return m;
}

/** spread: how far to each side the feet stand. Returns the same joints the old cartoon figure had. */
export function makeAthlete({ mat, shirt, shorts, skin, hair, keeper = false, spread = 0.7 }) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const u = g.userData; u.body = body;
  const S = mat(shirt, keeper ? 0x3a4a00 : 0), P = mat(shorts), K = mat(skin), H = mat(hair), W = mat(0xf4f4f4, 0x222222), B = mat(0x14141a), sock = keeper ? mat(shirt, 0x3a4a00) : W;
  for (const s of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(s * 0.48, 2.55, 0);
    const out = (spread - 0.48) * s;
    const knee = v(out * 0.65, -1.15, 0.22), ankle = v(out, -2.3, 0);
    leg.add(
      bone(P, v(0, 0.05, 0), v(out * 0.38, -0.66, 0.12), 0.33, 0.36),
      bone(K, v(out * 0.36, -0.62, 0.12), knee, 0.2, 0.25), ball(K, knee, 0.21),
      bone(sock, knee.clone().lerp(ankle, 0.12), ankle, 0.14, 0.23),
      ball(B, v(out, -2.42, 0.2), 0.25, 1, 0.55, 1.75),
    );
    body.add(leg); if (s < 0) u.legR = leg; else u.legL = leg;
    const arm = new THREE.Group(); arm.position.set(s * 0.92, 4.02, 0);
    const elbow = v(s * 0.34, -0.82, 0.02), hand = v(s * 0.5, -1.55, 0.3);
    arm.add(ball(S, v(0, -0.02, 0), 0.3), bone(S, v(0, 0, 0), v(s * 0.2, -0.5, 0.01), 0.2, 0.26),
      bone(K, v(s * 0.18, -0.46, 0.01), elbow, 0.14, 0.17), bone(keeper ? S : K, elbow, hand, 0.11, 0.15),
      keeper ? ball(mat(0xf8f8f8, 0x333333), hand, 0.3, 1, 1.25, 0.7) : ball(K, hand, 0.15, 1, 1.2, 0.8));
    body.add(arm); if (s < 0) u.armR = arm; else u.armL = arm;
  }
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.56, 1.6, 14), S); torso.position.set(0, 3.45, 0); torso.scale.z = 0.62;
  body.add(torso, ball(S, v(0, 4.08, 0), 0.86, 1.05, 0.38, 0.62), ball(P, v(0, 2.6, 0), 0.6, 1.08, 0.7, 0.72), bone(K, v(0, 4.2, 0), v(0, 4.6, 0.04), 0.22, 0.2));
  const num = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 0.04), keeper ? B : W); num.position.set(0, 3.6, -0.47); body.add(num);
  const head = new THREE.Group(); head.position.set(0, 4.98, 0.05); body.add(head); u.head = head;
  head.add(ball(K, v(0, 0, 0), 0.46, 0.92, 1.1, 0.96), ball(H, v(0, 0.17, -0.05), 0.48, 0.97, 0.85, 1), ball(K, v(0, -0.02, 0.45), 0.08, 0.8, 1.2, 1));
  for (const s of [-1, 1]) head.add(ball(B, v(s * 0.16, 0.07, 0.42), 0.055), ball(K, v(s * 0.44, 0, 0), 0.1, 0.6, 1, 1), ball(H, v(s * 0.16, 0.19, 0.41), 0.09, 1.2, 0.3, 0.5));
  u.stars = new THREE.Group();
  for (let i = 0; i < 3; i++) u.stars.add(ball(new THREE.MeshBasicMaterial({ color: 0xffe04a }), v(Math.cos(i * 2.1) * 0.9, 0, Math.sin(i * 2.1) * 0.9), 0.18));
  u.stars.position.y = 6.2; u.stars.visible = false; g.add(u.stars);
  u.shadow = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.32 }));
  u.shadow.rotation.x = -Math.PI / 2; u.shadow.position.y = 0.04; u.shadow.scale.set(spread * 3.2, 2.2, 1); g.add(u.shadow);
  return g;
}

function join(parts) {
  const pos = [], nor = [];
  for (const [geo, m] of parts) {
    const gm = geo.index ? geo.toNonIndexed() : geo;
    gm.applyMatrix4(m);
    pos.push(...gm.attributes.position.array); nor.push(...gm.attributes.normal.array);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return out;
}
const at = (x, y, z, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(v(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, rz)), v(sx, sy, sz));

/** The shirt (body and sleeves) and the skin (head and hands) of one spectator; `up` raises the arms. */
export function spectator(up) {
  const arm = () => new THREE.BoxGeometry(0.15, 0.6, 0.16);
  const shirt = join([
    [new THREE.CylinderGeometry(0.36, 0.26, 0.82, 7, 1), at(0, 0, 0, 0, 1, 1, 0.65)],
    ...[-1, 1].map((s) => [arm(), up ? at(s * 0.46, 0.55, 0, -s * 0.45) : at(s * 0.4, -0.02, 0.05, s * 0.18)]),
  ]);
  const skin = join([
    [new THREE.IcosahedronGeometry(0.23, 0), at(0, 0.66, 0, 0, 0.95, 1.12, 0.95)],
    ...[-1, 1].map((s) => [new THREE.OctahedronGeometry(0.11, 0), up ? at(s * 0.6, 0.86, 0) : at(s * 0.46, -0.36, 0.06)]),
  ]);
  return { shirt, skin };
}
