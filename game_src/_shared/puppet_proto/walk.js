// Walk-cycle puppet: two-bone IK legs (feet plant on the ground, no sliding), arm counter-swing, weight shift, secondary motion.
// Parts are images (or any {draw(g)}) with a joint pivot; spec gives bone lengths in px. Draws into a 2D canvas context.
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;
// two-bone IK in the plane: hip (hx,hy) -> foot (fx,fy), thigh length a, shin length b. Knee bends forward (dir=+1 faces right).
export function ik2(hx, hy, fx, fy, a, b, dir = 1) {
  let dx = fx - hx, dy = fy - hy; let d = Math.hypot(dx, dy); const max = a + b - 0.01; if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  const base = Math.atan2(dy, dx), cosA = (a * a + d * d - b * b) / (2 * a * d), A = Math.acos(Math.min(1, Math.max(-1, cosA)));
  const th = base - dir * A;                       // thigh angle (from +x axis)
  const kx = hx + Math.cos(th) * a, ky = hy + Math.sin(th) * a;
  const sh = Math.atan2(fy - ky, fx - kx);         // shin angle
  return { th, sh, kx, ky };
}
/**
 * Foot path for one leg at phase p in [0,1): stance (foot moves back at ground speed, planted) then swing (foot lifts and moves forward).
 * stride = horizontal travel per cycle for one foot, lift = swing height, duty = fraction of cycle on the ground.
 */
export function footPath(p, stride, lift, duty = 0.6) {
  p = ((p % 1) + 1) % 1;
  if (p < duty) { const u = p / duty; return { x: lerp(stride / 2, -stride / 2, u), lift: 0, ground: true }; }
  const u = (p - duty) / (1 - duty), e = u * u * (3 - 2 * u);
  return { x: lerp(-stride / 2, stride / 2, e), lift: Math.sin(u * Math.PI) * lift, ground: false };
}
/** Pose for time t. spec: {thigh, shin, upperArm, forearm, hipY, groundY, stride, cycleSec}. Returns joint angles + root offsets. */
export function walkPose(spec, t, speedScale = 1) {
  const ph = (t / spec.cycleSec) * speedScale;
  const L = footPath(ph, spec.stride, spec.lift ?? spec.thigh * 0.35), R = footPath(ph + 0.5, spec.stride, spec.lift ?? spec.thigh * 0.35);
  // pelvis: dips at mid stance's opposite (down) and rises at pass; side-to-side weight shift
  const bob = -Math.abs(Math.cos(ph * Math.PI * 2)) * spec.thigh * 0.07 + spec.thigh * 0.035;
  const sway = Math.sin(ph * TAU) * spec.thigh * 0.05;
  const hx = sway, hy = spec.hipY + bob;
  const legs = [L, R].map((f, i) => { const fx = f.x, fy = spec.groundY - f.lift; const r = ik2(hx + (i ? 2 : -2), hy, fx, fy, spec.thigh, spec.shin, 1); return { ...r, fx, fy }; });
  const sw = Math.sin(ph * TAU);
  const arms = [0, 1].map((i) => { const s = i ? sw : -sw; const sh = -0.25 + s * 0.55; const el = 0.55 + Math.max(0, s) * 0.35; return { upper: Math.PI / 2 + sh, fore: Math.PI / 2 + sh + el }; });
  return { legs, arms, hx, hy, lean: 0.05 + Math.abs(sw) * 0.01, headLag: Math.sin(ph * TAU * 2 - 0.9) * 0.04, tail: Math.sin(ph * TAU - 1.2) * 0.35, ph };
}

/** Quadruped walk (fox). Lateral-sequence gait: hind-left, fore-left, hind-right, fore-right at quarter-cycle offsets.
 * spec: {thigh, shin, foot, hipX, shoulderX, hipY, groundY, stride, cycleSec}. Knees of hind legs bend back, elbows of fore legs bend back. */
export function quadPose(spec, t, speedScale = 1) {
  const ph = (t / spec.cycleSec) * speedScale, TAU2 = Math.PI * 2;
  const offs = { hindNear: 0, foreNear: 0.25, hindFar: 0.5, foreFar: 0.75 };
  const out = {};
  const bob = -Math.abs(Math.sin(ph * TAU2 * 2)) * spec.thigh * 0.05, sway = Math.sin(ph * TAU2) * 2;
  const pitch = Math.sin(ph * TAU2 * 2 + 0.6) * 0.025; // body pitch twice per cycle
  for (const k of Object.keys(offs)) {
    const hind = k.startsWith('hind'), f = footPath(ph + offs[k], spec.stride, spec.thigh * 0.3, 0.7);
    const ax = (hind ? spec.hipX : spec.shoulderX) + sway, ay = spec.hipY + bob + (hind ? 0 : -pitch * 40);
    const r = ik2(ax, ay, ax + f.x, spec.groundY - f.lift, spec.thigh, spec.shin, hind ? -1 : 1);
    const footA = Math.max(-0.5, Math.min(0.9, (f.ground ? 0 : -0.5) + (f.ground ? 0 : 0)));
    out[k] = { ax, ay, ...r, fx: ax + f.x, fy: spec.groundY - f.lift, ground: f.ground, footAngle: f.ground ? 0 : 0.6 * Math.sin(Math.PI * 0.5) };
  }
  return { ...out, bodyBob: bob, bodyPitch: pitch, head: Math.sin(ph * TAU2 * 2 - 1.1) * 0.05, tail: Math.sin(ph * TAU2 - 1.4) * 0.28, ph };
}
