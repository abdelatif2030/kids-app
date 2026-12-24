// The end-of-set celebration: a short shower of paper confetti and balloons over the whole game. It is only decoration
// (no sound of its own, taps pass through it) and it is skipped when the device asks for reduced motion.
const COLORS = ['#ff5a5a', '#ffc93a', '#4aa8ff', '#6ad86a', '#b06aff', '#ff7ac8'];

export function celebrate(root, pieces = 70, rnd = Math.random) {
  if (!root || typeof document === 'undefined') return null;
  if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  if (!document.getElementById('lk-party-style')) {
    const st = document.createElement('style');
    st.id = 'lk-party-style';
    st.textContent = `.lk-party{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:45}
.lk-party i{position:absolute;top:-6%;width:calc(var(--u)*2.2);height:calc(var(--u)*3.2);border-radius:20%;animation:lk-fall linear forwards}
.lk-party b{position:absolute;bottom:-20%;font-size:calc(var(--u)*11);line-height:1;animation:lk-rise linear forwards}
@keyframes lk-fall{to{transform:translate(var(--dx),118vh) rotate(var(--r))}}
@keyframes lk-rise{to{transform:translate(var(--dx),-140vh)}}`;
    document.head.append(st);
  }
  const box = document.createElement('div');
  box.className = 'lk-party';
  box.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < pieces; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${rnd() * 100}%;background:${COLORS[i % COLORS.length]};animation-duration:${2.2 + rnd() * 1.6}s;animation-delay:${rnd() * 0.7}s;--dx:${(rnd() - 0.5) * 20}vw;--r:${Math.round((rnd() - 0.5) * 900)}deg`;
    box.append(p);
  }
  // balloons rise at the two sides, so the card in the middle stays readable
  for (let i = 0; i < 6; i++) {
    const b = document.createElement('b');
    b.textContent = '🎈';
    b.style.cssText = `left:${i % 2 ? 80 + rnd() * 14 : 2 + rnd() * 14}%;animation-duration:${3 + rnd() * 1.5}s;animation-delay:${rnd() * 0.8}s;--dx:${(rnd() - 0.5) * 8}vw;filter:hue-rotate(${i * 55}deg)`;
    box.append(b);
  }
  root.append(box);
  setTimeout(() => box.remove(), 5600);
  return box;
}
