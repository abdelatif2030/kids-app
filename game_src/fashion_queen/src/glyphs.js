// Drawn icons for the emoji this game paints into the canvas: a pendant has to read at about 7px, so each one is a bold
// silhouette with one flat fill, one highlight and a thin dark outline that survives on pale tiles and dark furniture.
// Every function draws centred on (0,0) with the glyph about s tall, so the caller can translate and scale freely.

const INK = 'rgba(70,30,60,.85)';

function stroke(g, s) { g.lineWidth = Math.max(0.7, s * 0.09); g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); }

export function heartIcon(g, s) {
  const w = s * 0.52, h = s * 0.5;
  g.beginPath();
  g.moveTo(0, h);
  g.bezierCurveTo(-w * 1.5, -h * 0.1, -w * 0.75, -h * 1.15, 0, -h * 0.45);
  g.bezierCurveTo(w * 0.75, -h * 1.15, w * 1.5, -h * 0.1, 0, h);
  g.closePath();
  g.fillStyle = '#e0245e'; g.fill(); stroke(g, s);
  if (s > 14) { g.beginPath(); g.ellipse(-w * 0.42, -h * 0.35, w * 0.22, h * 0.16, -0.5, 0, 6.3); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(); }
}

export function blossomIcon(g, s) {
  const r = s * (s <= 12 ? 0.3 : 0.24);
  if (s <= 12) {
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * (Math.PI * 2 / 5);
      g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, r * 0.72, 0, 6.3); g.fillStyle = '#ff8fc4'; g.fill(); stroke(g, s);
    }
    g.beginPath(); g.arc(0, 0, r * 0.55, 0, 6.3); g.fillStyle = '#ffe066'; g.fill(); stroke(g, s);
    return;
  }
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + i * (Math.PI * 2 / 5);
    g.beginPath(); g.ellipse(Math.cos(a) * r * 1.15, Math.sin(a) * r * 1.15, r * 0.86, r * 0.72, a, 0, 6.3);
    g.fillStyle = '#cfa8f0'; g.fill(); stroke(g, s);
  }
  g.beginPath(); g.arc(0, 0, r * 0.5, 0, 6.3); g.fillStyle = '#ffe066'; g.fill(); stroke(g, s);
}

export function tulipIcon(g, s) {
  const w = s * (s <= 12 ? 0.42 : 0.34), h = s * (s <= 12 ? 0.38 : 0.3);
  if (s <= 12) {
    g.beginPath();
    g.moveTo(-w, -h * 0.9); g.lineTo(-w * 0.75, h); g.lineTo(0, h * 1.3); g.lineTo(w * 0.75, h); g.lineTo(w, -h * 0.9);
    g.lineTo(w * 0.3, -h * 0.3); g.lineTo(0, -h * 0.95); g.lineTo(-w * 0.3, -h * 0.3); g.closePath();
    g.fillStyle = '#ff5f9f'; g.fill(); stroke(g, s); return;
  }
  g.beginPath();
  g.moveTo(-w, -h * 1.1); g.lineTo(-w * 0.7, h * 0.9); g.lineTo(0, h * 1.25); g.lineTo(w * 0.7, h * 0.9); g.lineTo(w, -h * 1.1);
  g.lineTo(w * 0.35, -h * 0.35); g.lineTo(0, -h * 1.05); g.lineTo(-w * 0.35, -h * 0.35); g.closePath();
  g.fillStyle = '#ff6fae'; g.fill(); stroke(g, s);
  g.beginPath(); g.moveTo(0, h * 1.2); g.lineTo(0, h * 2.05); g.lineWidth = Math.max(0.9, s * 0.1); g.strokeStyle = '#2f9e52'; g.stroke();
  g.beginPath(); g.ellipse(-w * 0.75, h * 1.5, w * 0.6, h * 0.26, -0.5, 0, 6.3); g.fillStyle = '#43b862'; g.fill(); stroke(g, s);
}

export function roseIcon(g, s) {
  const r = s * (s <= 12 ? 0.4 : 0.32);
  if (s <= 12) {
    g.beginPath(); g.arc(0, -r * 0.2, r, 0, 6.3); g.fillStyle = '#e83a63'; g.fill(); stroke(g, s);
    g.beginPath(); g.arc(-r * 0.22, -r * 0.42, r * 0.5, 0, 6.3); g.fillStyle = '#ff9ab4'; g.fill();
    g.beginPath(); g.arc(-r * 0.22, -r * 0.42, r * 0.22, 0, 6.3); g.fillStyle = '#c02448'; g.fill();
    return;
  }
  g.beginPath(); g.arc(0, -r * 0.35, r, 0, 6.3); g.fillStyle = '#e83a63'; g.fill(); stroke(g, s);
  g.beginPath(); g.arc(0, -r * 0.35, r * 0.62, 0.6, 5.4); g.lineWidth = Math.max(0.8, s * 0.1); g.strokeStyle = 'rgba(255,255,255,.8)'; g.stroke();
  g.beginPath(); g.arc(0, -r * 0.35, r * 0.3, 1.2, 6.0); g.strokeStyle = INK; g.lineWidth = Math.max(0.7, s * 0.07); g.stroke();
  g.beginPath(); g.moveTo(0, r * 0.6); g.lineTo(0, r * 1.9); g.lineWidth = Math.max(0.9, s * 0.1); g.strokeStyle = '#2f9e52'; g.stroke();
  g.beginPath(); g.ellipse(r * 0.55, r * 1.25, r * 0.55, r * 0.24, 0.5, 0, 6.3); g.fillStyle = '#43b862'; g.fill(); stroke(g, s);
}

export function sparkleIcon(g, s) {
  const r = s * 0.55, w = s * 0.15;
  g.beginPath();
  g.moveTo(0, -r); g.quadraticCurveTo(w, -w, r, 0); g.quadraticCurveTo(w, w, 0, r);
  g.quadraticCurveTo(-w, w, -r, 0); g.quadraticCurveTo(-w, -w, 0, -r); g.closePath();
  g.fillStyle = '#ffe066'; g.fill(); stroke(g, s);
  if (s > 20) { g.beginPath(); g.arc(0, 0, w * 0.55, 0, 6.3); g.fillStyle = '#fff'; g.fill(); }
}

export function soapIcon(g, s) {
  const w = s * (s <= 12 ? 0.42 : 0.46), h = s * (s <= 12 ? 0.4 : 0.3);
  if (s <= 12) {
    g.beginPath(); g.roundRect(-w, -h, w * 2, h * 2, h * 0.7); g.fillStyle = '#a9e2ff'; g.fill(); stroke(g, s);
    g.beginPath(); g.roundRect(-w * 0.72, h * 0.15, w * 1.44, h * 0.55, h * 0.28); g.fillStyle = '#6cc6ee'; g.fill();
    g.beginPath(); g.arc(w * 0.95, -h * 1.15, Math.max(1.1, s * 0.18), 0, 6.3); g.fillStyle = '#fff'; g.fill(); stroke(g, s);
    return;
  }
  g.beginPath(); g.roundRect(-w, -h, w * 2, h * 2, h * 0.55);
  g.fillStyle = '#bfe9ff'; g.fill(); stroke(g, s);
  g.beginPath(); g.roundRect(-w * 0.6, -h * 0.55, w * 1.2, h * 0.45, h * 0.3); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill();
  if (s > 12) {
    for (const [bx, by, br] of [[w * 0.95, -h * 1.25, s * 0.1], [w * 1.25, -h * 0.55, s * 0.07]]) {
      g.beginPath(); g.arc(bx, by, br, 0, 6.3); g.fillStyle = 'rgba(210,245,255,.95)'; g.fill(); stroke(g, s);
    }
  }
}

export function combIcon(g, s) {
  const w = s * (s <= 12 ? 0.46 : 0.42), h = s * (s <= 12 ? 0.2 : 0.16), teeth = s <= 12 ? 2 : 5;
  g.beginPath(); g.roundRect(-w, -h * 2.1, w * 2, h * 1.5, h * 0.6); g.fillStyle = '#9b6bd6'; g.fill(); stroke(g, s);
  for (let i = 0; i < teeth; i++) {
    const x = -w * 0.55 + (i * (w * 1.1)) / (teeth - 1);
    g.beginPath(); g.roundRect(x - h * 0.42, -h * 0.75, h * (s <= 12 ? 0.84 : 0.68), h * (s <= 12 ? 2.5 : 2.9), h * 0.3);
    g.fillStyle = '#9b6bd6'; g.fill(); stroke(g, s);
  }
}

export function dropIcon(g, s) {
  const w = s * 0.3, h = s * 0.42;
  g.beginPath();
  g.moveTo(0, -h * 1.35);
  g.bezierCurveTo(w * 0.95, -h * 0.35, w, h * 0.35, 0, h);
  g.bezierCurveTo(-w, h * 0.35, -w * 0.95, -h * 0.35, 0, -h * 1.35);
  g.closePath();
  g.fillStyle = '#5cc8f0'; g.fill(); stroke(g, s);
  if (s > 14) { g.beginPath(); g.ellipse(-w * 0.32, h * 0.2, w * 0.2, h * 0.28, -0.3, 0, 6.3); g.fillStyle = 'rgba(255,255,255,.8)'; g.fill(); }
}

export const ICONS = { heart: heartIcon, blossom: blossomIcon, tulip: tulipIcon, rose: roseIcon, sparkle: sparkleIcon, soap: soapIcon, comb: combIcon, drop: dropIcon };

/** Draw icon `name` centred on (x,y) with the glyph about s px tall. */
export function drawIcon(g, name, x, y, s) {
  const fn = ICONS[name]; if (!fn) return false;
  g.save(); g.translate(x, y); fn(g, s); g.restore(); return true;
}
