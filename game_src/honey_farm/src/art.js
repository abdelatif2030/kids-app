// The bouncing arrow over where to walk next, drawn on the flat layer above the 3D view.
export function drawArrow(g, x, y, p, t) {
  const b = Math.abs(Math.sin(t * 4.5)) * p * 0.55;
  g.save(); g.translate(x, y - b);
  g.beginPath(); g.moveTo(0, 0); g.lineTo(-p * 0.75, -p * 0.85); g.lineTo(-p * 0.3, -p * 0.85); g.lineTo(-p * 0.3, -p * 1.6); g.lineTo(p * 0.3, -p * 1.6); g.lineTo(p * 0.3, -p * 0.85); g.lineTo(p * 0.75, -p * 0.85); g.closePath();
  g.fillStyle = '#ffd23a'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = p * 0.16; g.lineJoin = 'round'; g.stroke(); g.restore();
}
