// A first-time hint that needs no reading: when the child waits without touching, a hand hops over EVERY place that can be
// tapped (never only the right one, so it does not give the answer away), then goes away. Sooner the first time, later after.

export const HINT = { first: 6, later: 14, hop: 1.1, turns: 2 };

export const hintState = () => ({ idle: 0, shown: 0 });

/**
 * [dt] seconds passed with [count] places to tap: which place the hand is on now, or -1 for no hand. Changes [s].
 * After [turns] passes over all the places it rests, and comes back only after the longer wait.
 */
export function hintStep(s, dt, count, o = HINT) {
  if (!count) { s.idle = 0; return -1; }
  s.idle += dt;
  const wait = s.shown ? o.later : o.first;
  if (s.idle < wait) return -1;
  const step = Math.floor((s.idle - wait) / o.hop);
  if (step >= count * o.turns) { s.idle = 0; s.shown++; return -1; }
  return step % count;
}

/**
 * Watches [root]; [points]() gives [{x, y}] (0 to 1 of the root) for what may be tapped right now, or [] when the game is
 * not waiting for the child. Returns a function that stops it.
 */
export function idleHint(root, points, opts = HINT) {
  if (!root || typeof document === 'undefined') return () => {};
  if (!document.getElementById('lk-hint-style')) {
    const st = document.createElement('style');
    st.id = 'lk-hint-style';
    st.textContent = `.lk-hint{position:absolute;font-size:calc(var(--u)*11);line-height:1;pointer-events:none;z-index:40;transform:translate(-40%,-5%);transition:left .35s,top .35s,opacity .25s;filter:drop-shadow(0 calc(var(--u)*.6) calc(var(--u)*.8) rgba(30,20,70,.45))}
.lk-hint b{display:block;font-weight:400;animation:lk-poke .55s ease-in-out infinite alternate}
@keyframes lk-poke{to{transform:translateY(calc(var(--u)*-2.4)) scale(1.08)}}`;
    document.head.append(st);
  }
  const s = hintState();
  let el = null;
  const hide = () => { if (el) { el.remove(); el = null; } };
  const touched = () => { s.idle = 0; hide(); };
  root.addEventListener('pointerdown', touched, true);
  window.addEventListener('keydown', touched);
  const timer = setInterval(() => {
    if (document.hidden) return;
    // a card over the game (title, pause, the end) is not a moment for the hand
    const list = root.querySelector('.lk-dim') ? [] : points() || [];
    const i = hintStep(s, 0.25, list.length, opts);
    if (i < 0 || !list[i]) { hide(); return; }
    if (!el) {
      el = document.createElement('div');
      el.className = 'lk-hint';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<b>👆</b>';
      root.append(el);
    }
    el.style.left = `${list[i].x * 100}%`;
    el.style.top = `${list[i].y * 100}%`;
  }, 250);
  return () => {
    clearInterval(timer);
    root.removeEventListener('pointerdown', touched, true);
    window.removeEventListener('keydown', touched);
    hide();
  };
}

/** Where 3D things are on the screen (0 to 1), leaving out what is hidden or outside the picture. */
export function screenPoints(camera, objects, Vector3) {
  const out = [];
  for (const o of objects) {
    if (!o) continue;
    let p = o, visible = true;
    // a hit area may itself be invisible (only for tapping); what counts is that the thing carrying it is shown
    if (!o.isVector3) while ((p = p.parent)) if (!p.visible) visible = false;
    if (!visible) continue;
    const v = (o.isVector3 ? o.clone() : o.getWorldPosition(new Vector3())).project(camera);
    if (Math.abs(v.x) > 0.96 || Math.abs(v.y) > 0.96) continue;
    out.push({ x: (v.x + 1) / 2, y: (1 - v.y) / 2 });
  }
  return out;
}
