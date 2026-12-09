// Stereo placement helpers (depth backlog A.11/x11): pure math so the panning/falloff rules can be unit-tested without Web Audio.
// `lateral` is the sound's signed side offset from the listener, +right / -left, in the same units as the track.

/** Map a lateral offset to a stereo pan in [-1, 1] (−1 full left, +1 full right), clamped. */
export function panFor(lateral, maxLateral = 12) {
  const m = maxLateral > 0 ? maxLateral : 1;
  const t = Math.max(-1, Math.min(1, (Number(lateral) || 0) / m));
  return Math.round(t * 100) / 100;
}

/** Distance attenuation: full volume up close, easing down to `min` far away (never silent, so nothing is missed). */
export function gainForDistance(distance, opts = {}) {
  const near = opts.near ?? 4;
  const far = opts.far ?? 70;
  const min = opts.min ?? Math.max(0, Math.min(1, opts.min ?? 0.12));
  const d = Math.max(0, Number(distance) || 0);
  if (d <= near) return 1;
  if (d >= far) return Math.round(min * 100) / 100;
  const k = (d - near) / (far - near);
  return Math.round((1 - (1 - min) * k) * 100) / 100;
}
