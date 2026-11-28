// Drawn category icons (inline SVG), so tabs look the same on every device with no emoji font.
const P = {
  dress: '<path d="M9 2h6l-1 6 5 14H5l5-14z" fill="#ff7ab8"/><path d="M9 2h6" stroke="#b03070" stroke-width="1.5"/>',
  top: '<path d="M8 3l-5 4 2 4 3-1v11h8V10l3 1 2-4-5-4c-1 2-5 2-8 0z" fill="#9b7cf0"/>',
  bottom: '<path d="M6 3h12l1 19h-6l-1-11-1 11H5z" fill="#5a8ff0"/>',
  shoes: '<path d="M4 6h6v8l9 3v3H4z" fill="#ff5a7a"/><path d="M4 20h15" stroke="#7a1a3a" stroke-width="1.5"/>',
  bag: '<rect x="4" y="9" width="16" height="12" rx="3" fill="#f0a030"/><path d="M8 9a4 4 0 018 0" fill="none" stroke="#8a5410" stroke-width="2"/>',
  neck: '<path d="M5 4c0 12 14 12 14 0" fill="none" stroke="#d8b050" stroke-width="2"/><circle cx="12" cy="16" r="3.4" fill="#ff7ab8"/>',
  ears: '<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z" fill="#ffd23a"/>',
  wrist: '<circle cx="12" cy="12" r="8" fill="none" stroke="#d8b050" stroke-width="3"/><circle cx="12" cy="4.5" r="2.4" fill="#ff7ab8"/>',
  head: '<path d="M3 18l2-11 5 5 2-8 2 8 5-5 2 11z" fill="#ffd23a"/><path d="M3 20h18" stroke="#b08010" stroke-width="2"/>',
  face: '<circle cx="7" cy="13" r="4.5" fill="#222" stroke="#222"/><circle cx="17" cy="13" r="4.5" fill="#222"/><path d="M11 12h2" stroke="#222" stroke-width="2"/>',
};
export function catSvg(slot) { return `<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" style="vertical-align:middle">${P[slot] || P.ears}</svg>`; }
