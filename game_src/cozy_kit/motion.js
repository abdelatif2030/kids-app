// «تقليل الحركة»: when the device asks for less motion, the screen does not shake.
// Each game keeps its own `this.shake`; this makes that one value read 0, whatever the game writes to it.
// `?calm` in the address turns it on for testing.
export function calmMotion() {
  try {
    if (/[?&]calm\b/.test(window.location.search)) return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch { return false; }
}

export function calmShake(game, prop = 'shake', calm = calmMotion()) {
  if (calm) Object.defineProperty(game, prop, { get: () => 0, set: () => {}, configurable: true, enumerable: true });
  return calm;
}
