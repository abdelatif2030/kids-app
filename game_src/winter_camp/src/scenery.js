// The "walk here" arrow and the northern lights ribbons drawn over the screen.
export function drawArrow(g, x, y, p, t) {
  const b = Math.abs(Math.sin(t * 4.5)) * p * 0.45;
  g.save(); g.translate(x, y - b); g.beginPath(); g.moveTo(0, 0); g.lineTo(-p * 0.7, -p * 0.8); g.lineTo(-p * 0.28, -p * 0.8); g.lineTo(-p * 0.28, -p * 1.45); g.lineTo(p * 0.28, -p * 1.45); g.lineTo(p * 0.28, -p * 0.8); g.lineTo(p * 0.7, -p * 0.8); g.closePath();
  g.fillStyle = '#ffd23a'; g.fill(); g.strokeStyle = '#8a5a00'; g.lineJoin = 'round'; g.lineWidth = p * 0.12; g.stroke(); g.restore();
}

export function drawAurora(g, w, h, t) {
  g.save();
  g.globalCompositeOperation = 'screen';
  [['80,255,170', 0.04, 0.5], ['120,140,255', 0.09, 0.8], ['230,100,255', 0.13, 1.1]].forEach(([rgb, at, speed], i) => {
    const band = h * 0.12;
    for (let x = 0; x <= w; x += 14) {
      const y = h * at + Math.sin(x * 0.012 + t * speed + i) * h * 0.035 + Math.sin(x * 0.031 - t * 0.6) * h * 0.012;
      const a = 0.16 + Math.sin(x * 0.05 + t * 2 + i * 2) * 0.07;
      const grad = g.createLinearGradient(0, y, 0, y + band);
      grad.addColorStop(0, `rgba(${rgb},0)`); grad.addColorStop(0.35, `rgba(${rgb},${a})`); grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.fillRect(x, y, 14.5, band);
    }
  });
  g.restore();
}
