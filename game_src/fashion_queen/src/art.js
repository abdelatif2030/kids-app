// Fashion Queen art: the stylist doll (rotatable, animated), pets, furniture and scenes, all drawn in code with soft gradients to give a
// glossy 3D-cartoon look (canvas 2D with shading, not a polygon engine).
import { ITEMS } from './data.js';

const byId = new Map(ITEMS.map((i) => [i.id, i]));
export const itemOf = (id) => byId.get(id);

const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16; let g = (n >> 8) & 255; let b = n & 255;
  r = Math.max(0, Math.min(255, Math.round(r * k))); g = Math.max(0, Math.min(255, Math.round(g * k))); b = Math.max(0, Math.min(255, Math.round(b * k)));
  return `rgb(${r},${g},${b})`;
};
const grad = (c, x0, y0, x1, y1, col) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, shade(col, 1.18)); g.addColorStop(0.55, col); g.addColorStop(1, shade(col, 0.78)); return g; };

/** look: { skin, hairStyle, hairColor, eye, lips, blush, shadow, lash, nails, outfit: {slot: itemId}, expr } */
export function drawDoll(c, cx, y0, s, look, t, opts = {}) {
  const px = (v) => v * s;
  const turn = opts.turn ?? 0; // -1..1 rotation of the doll
  const sx = Math.cos(turn * Math.PI * 0.5);
  const o = look.outfit || {};
  const get = (slot) => (o[slot] ? byId.get(o[slot]) : null);
  const sway = Math.sin(t * 2) * s * 0.5;
  const walk = opts.walk ? Math.sin(t * 8) : 0;
  c.save(); c.translate(cx + sway * 0.2, y0 + (opts.walk ? Math.abs(Math.sin(t * 8)) * s * -1.2 : 0)); c.scale(sx || 0.05, 1);
  const skin = look.skin || '#ffe0c8';
  const headUp = () => { c.translate(0, px(53)); c.scale(1.3, 1.3); c.translate(0, -px(53)); }; // a storybook head, on the same neck
  // hair back
  c.save(); headUp();
  const hc = look.hairColor || '#7a4a2a';
  c.fillStyle = grad(c, -px(20), 0, px(20), px(80), hc);
  const hs = look.hairStyle || 'long';
  if (hs === 'long' || hs === 'wavy') { c.beginPath(); c.ellipse(0, px(36), px(24), px(42), 0, 0, 6.3); c.fill(); if (hs === 'wavy') for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(px(-22 + k * 8.8), px(72 + (k % 2) * 3), px(5.5), 0, 6.3); c.fill(); } }
  else if (hs === 'curly') { c.beginPath(); c.ellipse(0, px(32), px(28), px(36), 0, 0, 6.3); c.fill(); for (let k = 0; k < 9; k++) { c.beginPath(); c.arc(px(-26 + k * 6.5), px(66 + (k % 2) * 4), px(6.5), 0, 6.3); c.fill(); } }
  else if (hs === 'pony') { c.beginPath(); c.ellipse(px(26), px(46 + walk * 3), px(9), px(26), 0.3 + walk * 0.15, 0, 6.3); c.fill(); }
  else if (hs === 'braid') { for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(px(-3 + (k % 2) * 3), px(56 + k * 6), px(5.2), 0, 6.3); c.fill(); } }
  else if (hs === 'pigtails') { for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * px(24), px(44), px(8), px(22), sd * 0.2, 0, 6.3); c.fill(); } }
  c.restore();
  // arms and legs
  c.fillStyle = grad(c, 0, 0, px(8), 0, skin);
  const arm = (sd) => { c.save(); c.translate(sd * px(21), px(62)); c.rotate(sd * (-(o.dress ? 0.24 : 0.1) + (opts.walk ? walk * 0.35 * sd : 0)) + (opts.wave && sd > 0 ? -2.3 + Math.sin(t * 9) * 0.4 : 0)); c.beginPath(); c.moveTo(-px(4.6), px(2)); c.quadraticCurveTo(0, -px(3), px(4.6), px(2)); c.lineTo(px(2.8), px(42)); c.lineTo(-px(2.8), px(42)); c.closePath(); c.fill(); c.strokeStyle = 'rgba(160,90,60,.35)'; c.lineWidth = px(0.7); c.stroke(); c.beginPath(); c.arc(0, px(45), px(4.2), 0, 6.3); c.fill(); c.stroke(); c.restore(); };
  const drawArms = () => { c.fillStyle = grad(c, 0, 0, px(8), 0, skin); arm(-1); arm(1); }; // called after the clothes: arms and hands stay in front of the dress (owner 2026-11-26)
  const leg = (sd) => { c.save(); c.translate(sd * px(6), px(142)); c.rotate(opts.walk ? -walk * 0.28 * sd : 0); c.beginPath(); c.moveTo(-px(5), 0); c.lineTo(px(5), 0); c.quadraticCurveTo(px(5.4), px(30), px(3), px(56)); c.lineTo(-px(3), px(56)); c.quadraticCurveTo(-px(5.4), px(30), -px(5), 0); c.fill(); c.strokeStyle = 'rgba(160,90,60,.35)'; c.lineWidth = px(0.7); c.stroke(); c.restore(); };
  leg(-1); leg(1);
  // bottom / dress / top
  const dress = get('dress'); const top = get('top'); const bot = get('bottom');
  const cloth = (col, fn) => { c.fillStyle = grad(c, -px(30), px(60), px(30), px(180), col); c.strokeStyle = 'rgba(0,0,0,.14)'; c.lineWidth = px(0.8); c.beginPath(); fn(); c.closePath(); c.fill(); c.stroke(); };
  const bodyTop = (col) => cloth(col, () => { c.moveTo(-px(16), px(58)); c.quadraticCurveTo(0, px(62), px(16), px(58)); c.quadraticCurveTo(px(11), px(80), px(17), px(100)); c.quadraticCurveTo(0, px(104), -px(17), px(100)); c.quadraticCurveTo(-px(11), px(80), -px(16), px(58)); });
  if (dress) {
    const col = dress.color; const st = dress.style;
    cloth(col, () => {
      if (st === 'gown') { c.moveTo(-px(16), px(58)); c.lineTo(px(16), px(58)); c.lineTo(px(19), px(100)); c.lineTo(px(46), px(204)); c.quadraticCurveTo(0, px(218), -px(46), px(204)); c.lineTo(-px(19), px(100)); }
      else if (st === 'ball') { c.moveTo(-px(16), px(58)); c.lineTo(px(16), px(58)); c.lineTo(px(18), px(96)); c.bezierCurveTo(px(70), px(120), px(70), px(190), px(52), px(208)); c.quadraticCurveTo(0, px(222), -px(52), px(208)); c.bezierCurveTo(-px(70), px(190), -px(70), px(120), -px(18), px(96)); }
      else if (st === 'mermaid') { c.moveTo(-px(16), px(58)); c.lineTo(px(16), px(58)); c.lineTo(px(17), px(120)); c.quadraticCurveTo(px(20), px(168), px(40), px(206)); c.quadraticCurveTo(0, px(194), -px(40), px(206)); c.quadraticCurveTo(-px(20), px(168), -px(17), px(120)); }
      else if (st === 'mini' || st === 'sundress') { c.moveTo(-px(16), px(58)); c.lineTo(px(16), px(58)); c.lineTo(px(18), px(100)); c.lineTo(px(30), px(138)); c.lineTo(-px(30), px(138)); c.lineTo(-px(18), px(100)); }
      else if (st === 'galabeya') { c.moveTo(-px(16), px(58)); c.lineTo(px(16), px(58)); c.lineTo(px(19), px(100)); c.lineTo(px(40), px(182)); c.lineTo(-px(40), px(182)); c.lineTo(-px(19), px(100)); }
      else if (st === 'wrap') { c.moveTo(-px(16), px(58)); c.lineTo(px(16), px(58)); c.lineTo(px(18), px(104)); c.lineTo(px(34), px(160)); c.lineTo(-px(34), px(160)); c.lineTo(-px(18), px(104)); }
      else { c.moveTo(-px(16), px(58)); c.lineTo(px(16), px(58)); c.lineTo(px(18), px(100)); c.lineTo(px(38), px(174)); c.lineTo(-px(38), px(174)); c.lineTo(-px(18), px(100)); }
    });
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-px(5), px(80), px(8), px(12), 0, 0, 6.3); c.fill();
    // a soft scoop neckline, thin straps, folds in the skirt, a ribbon sash at the waist and a trimmed hem
    const HEM = { gown: [46, 204], ball: [52, 208], mermaid: [40, 206], mini: [30, 138], sundress: [30, 138], galabeya: [40, 182], wrap: [34, 160], aline: [38, 174] }[st] || [38, 174];
    c.fillStyle = grad(c, 0, px(54), 0, px(66), skin); c.beginPath(); c.ellipse(0, px(57), px(10.5), px(7), 0, 0, Math.PI); c.fill();
    c.strokeStyle = shade(col, 0.8); c.lineWidth = px(1.1); c.beginPath(); c.arc(0, px(58.5), px(10.5), 0.05, Math.PI - 0.05); c.stroke();
    c.lineWidth = px(0.7);
    for (const k of [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75]) {
      c.strokeStyle = k < 0 ? 'rgba(255,255,255,.32)' : 'rgba(0,0,0,.09)';
      c.beginPath(); c.moveTo(k * px(15), px(103)); c.quadraticCurveTo(k * px(HEM[0] * 0.62), px((103 + HEM[1]) / 2), k * px(HEM[0] * 0.95), px(HEM[1] - 3)); c.stroke();
    }
    c.fillStyle = shade(col, 0.82); c.beginPath(); c.roundRect(-px(17.5), px(97), px(35), px(5.5), px(2.5)); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.roundRect(-px(17.5), px(97), px(35), px(1.8), px(1)); c.fill();
    c.fillStyle = shade(col, 0.7); for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(0, px(99.5)); c.quadraticCurveTo(sd * px(8), px(92), sd * px(11), px(100)); c.quadraticCurveTo(sd * px(8), px(106), 0, px(99.5)); c.fill(); }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(0, px(99.5), px(2), 0, 6.3); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = px(1.2); c.setLineDash([px(1.6), px(2.2)]); c.beginPath(); c.moveTo(-px(HEM[0] * 0.95), px(HEM[1] - 2)); c.quadraticCurveTo(0, px(HEM[1] + 11), px(HEM[0] * 0.95), px(HEM[1] - 2)); c.stroke(); c.setLineDash([]);
    c.strokeStyle = shade(col, 0.7); c.lineWidth = px(1.2); c.beginPath(); c.moveTo(-px(16), px(100)); c.lineTo(px(16), px(100)); c.stroke();
    if (st === 'ball' || st === 'gown') { c.fillStyle = 'rgba(255,255,255,.7)'; for (let k = 0; k < 9; k++) { c.beginPath(); c.arc(px(-20 + (k * 11) % 40), px(120 + (k * 17) % 70), px(1.4), 0, 6.3); c.fill(); } }
    if (st === 'galabeya') { // gold embroidery: a V at the chest, two stitched seams and a woven hem band
      c.strokeStyle = '#d8a020'; c.lineWidth = px(1.6); c.beginPath(); c.moveTo(-px(9), px(60)); c.lineTo(0, px(76)); c.lineTo(px(9), px(60)); c.stroke();
      c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(0, px(76), px(2.2), 0, 6.3); c.fill();
      c.strokeStyle = 'rgba(216,160,32,.75)'; c.lineWidth = px(1); c.setLineDash([px(3), px(2.4)]);
      for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * px(10), px(104)); c.quadraticCurveTo(sd * px(16), px(140), sd * px(24), px(178)); c.stroke(); }
      c.setLineDash([]);
      c.fillStyle = 'rgba(216,160,32,.85)'; c.fillRect(-px(38), px(172), px(76), px(5));
      c.fillStyle = 'rgba(255,240,190,.9)'; for (let k = 0; k < 9; k++) { c.beginPath(); c.arc(px(-32 + k * 8), px(174.5), px(1.3), 0, 6.3); c.fill(); }
    }
    if (st === 'sundress') { // a little white waist ribbon and a wavy sea hem
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = px(2.4); c.beginPath(); c.moveTo(-px(29), px(134)); for (let k = 0; k <= 6; k++) c.quadraticCurveTo(px(-29 + k * 9.7 + 4.8), px(134 + (k % 2 ? -3 : 3)), px(-29 + (k + 1) * 9.7), px(134)); c.stroke();
    }
  } else {
    if (bot) {
      const col = bot.color;
      cloth(col, () => { const st = bot.style; if (st === 'skirt') { c.moveTo(-px(17), px(98)); c.lineTo(px(17), px(98)); c.lineTo(px(28), px(134)); c.lineTo(-px(28), px(134)); } else if (st === 'longskirt') { c.moveTo(-px(17), px(98)); c.lineTo(px(17), px(98)); c.lineTo(px(34), px(180)); c.lineTo(-px(34), px(180)); } else if (st === 'pleat') { c.moveTo(-px(17), px(98)); c.lineTo(px(17), px(98)); c.lineTo(px(30), px(140)); c.lineTo(-px(30), px(140)); } else if (st === 'shorts') { c.moveTo(-px(17), px(98)); c.lineTo(px(17), px(98)); c.lineTo(px(19), px(128)); c.lineTo(px(2), px(128)); c.lineTo(0, px(112)); c.lineTo(-px(2), px(128)); c.lineTo(-px(19), px(128)); } else { c.moveTo(-px(17), px(98)); c.lineTo(px(17), px(98)); c.lineTo(px(15), px(196)); c.lineTo(px(2), px(196)); c.lineTo(0, px(120)); c.lineTo(-px(2), px(196)); c.lineTo(-px(15), px(196)); } });
    } else { cloth('#f0c0d0', () => { c.moveTo(-px(17), px(98)); c.lineTo(px(17), px(98)); c.lineTo(px(21), px(128)); c.lineTo(-px(21), px(128)); }); }
    if (top) { bodyTop(top.color); if (top.style === 'hoodie') { c.fillStyle = shade(top.color, 0.85); c.beginPath(); c.ellipse(0, px(58), px(14), px(5), 0, 0, 6.3); c.fill(); } if (top.style === 'sweater') { c.strokeStyle = shade(top.color, 0.75); c.lineWidth = px(0.9); for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-px(16), px(66 + k * 8)); c.lineTo(px(16), px(66 + k * 8)); c.stroke(); } } c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-px(5), px(76), px(7), px(10), 0, 0, 6.3); c.fill(); }
    else bodyTop('#ffd8e8');
  }
  drawArms();
  const sleeve = dress || top || { color: '#ffd8e8' };
  for (const sd of [-1, 1]) { c.fillStyle = grad(c, sd * px(19) - px(8), px(56), sd * px(19) + px(8), px(70), sleeve.color); c.strokeStyle = 'rgba(0,0,0,.14)'; c.lineWidth = px(0.8); c.beginPath(); c.ellipse(sd * px(19), px(63), px(7.6), px(6.6), sd * 0.5, 0, 6.3); c.fill(); c.stroke(); }
  // shoes
  if (!get('shoes')) for (const sd of [-1, 1]) { c.fillStyle = grad(c, 0, px(194), 0, px(204), '#ff8ac0'); c.beginPath(); c.ellipse(sd * px(6.5), px(198) - (opts.walk ? walk * sd * 3 : 0), px(7), px(4.6), 0, 0, 6.3); c.fill(); }
  const sh = get('shoes');
  if (sh) { c.fillStyle = grad(c, 0, px(196), 0, px(210), sh.color); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = px(0.8); for (const sd of [-1, 1]) { c.save(); c.translate(sd * px(6), px(198) - (opts.walk ? walk * sd * 3 : 0)); c.beginPath(); if (sh.style === 'boots') c.roundRect(-px(6), -px(14), px(13), px(24), px(3)); else c.roundRect(-px(7), 0, px(15), px(10), px(4)); c.fill(); c.stroke(); if (sh.style === 'heels' || sh.style === 'crystal') { c.fillStyle = sh.color; c.fillRect(px(3), px(8), px(2.5), px(6)); } c.restore(); } }
  // neck, head
  c.fillStyle = grad(c, 0, px(40), px(8), px(58), skin); c.fillRect(-px(4), px(46), px(8), px(12));
  c.save(); headUp();
  c.fillStyle = grad(c, -px(20), px(10), px(20), px(52), skin); c.beginPath(); c.ellipse(0, px(30), px(20), px(23), 0, 0, 6.3); c.fill();
  c.strokeStyle = 'rgba(160,90,60,.35)'; c.lineWidth = px(0.7); c.stroke();
  // face
  const bl = look.blush; if (bl) { c.fillStyle = bl; c.globalAlpha = 0.5; c.beginPath(); c.ellipse(-px(12), px(38), px(5), px(3.4), 0, 0, 6.3); c.ellipse(px(12), px(38), px(5), px(3.4), 0, 0, 6.3); c.fill(); c.globalAlpha = 1; }
  const shd = look.shadow; if (shd) { c.fillStyle = shd; c.globalAlpha = 0.75; c.beginPath(); c.ellipse(-px(8), px(26.5), px(6.6), px(3.8), 0, 0, 6.3); c.ellipse(px(8), px(26.5), px(6.6), px(3.8), 0, 0, 6.3); c.fill(); c.globalAlpha = 1; }
  c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-px(8.4), px(31), px(6), px(6.4), 0, 0, 6.3); c.ellipse(px(8.4), px(31), px(6), px(6.4), 0, 0, 6.3); c.fill();
  const blink = Math.sin(t * 1.3) > 0.985 || opts.blink;
  const ec = look.eye || '#4a2a1a';
  for (const sd of [-1, 1]) {
    const x = sd * px(8.1);
    if (blink) { c.strokeStyle = '#3a2a2a'; c.lineWidth = px(1.4); c.beginPath(); c.arc(x, px(29), px(4.6), 0.3, Math.PI - 0.3); c.stroke(); continue; }
    c.fillStyle = grad(c, x, px(26), x, px(37), ec); c.beginPath(); c.arc(x, px(31.6), px(4.7), 0, 6.3); c.fill();
    c.fillStyle = '#140a0a'; c.beginPath(); c.arc(x, px(31.8), px(2.5), 0, 6.3); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x + px(1.7), px(29.6), px(1.7), 0, 6.3); c.arc(x - px(1.6), px(34), px(0.8), 0, 6.3); c.fill();
    c.strokeStyle = '#2a1a1a'; c.lineWidth = px(1.3); c.beginPath(); c.ellipse(sd * px(8.4), px(31), px(6), px(6.4), 0, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    c.strokeStyle = shade(hc, 0.75); c.lineWidth = px(1.2); c.beginPath(); c.arc(x, px(27), px(7), Math.PI * 1.28, Math.PI * 1.72); c.stroke();
  }
  c.strokeStyle = '#3a2a3a'; c.lineWidth = px(look.lash === 'glam' ? 1.5 : look.lash === 'long' ? 1.2 : 0.9);
  const lf = look.lash === 'glam' ? 3 : look.lash === 'wing' ? 2 : look.lash === 'long' ? 2 : 1;
  for (const sd of [-1, 1]) { c.beginPath(); for (let k = 0; k < lf; k++) { c.moveTo(sd * px(12.5), px(27 + k * 1.6)); c.lineTo(sd * px(14.5 + k * 0.8), px(25 - k * 1.2)); } c.stroke(); }
  c.strokeStyle = 'rgba(120,70,50,.5)'; c.lineWidth = px(0.8); c.beginPath(); c.moveTo(0, px(34)); c.quadraticCurveTo(px(1.5), px(37), -px(0.5), px(37.5)); c.stroke();
  const lp = look.lips || '#d88a8a'; c.fillStyle = grad(c, 0, px(42), 0, px(49), lp); c.beginPath(); c.moveTo(-px(5), px(44)); c.quadraticCurveTo(0, px(41.5), px(5), px(44)); c.quadraticCurveTo(0, px(opts.smile ? 50 : 48.5), -px(5), px(44)); c.fill();
  // hair front
  c.fillStyle = grad(c, -px(22), px(0), px(22), px(30), hc); c.beginPath(); c.ellipse(0, px(15), px(22), px(13), 0, Math.PI, 0); c.fill(); c.beginPath(); c.ellipse(-px(19), px(26), px(5), px(13), 0.1, 0, 6.3); c.ellipse(px(19), px(26), px(5), px(13), -0.1, 0, 6.3); c.fill();
  if (hs === 'bun') { c.beginPath(); c.arc(0, px(2), px(9), 0, 6.3); c.fill(); }
  if (hs === 'bob') { c.beginPath(); c.roundRect(-px(23), px(14), px(46), px(36), px(14)); c.globalCompositeOperation = 'destination-over'; c.fill(); c.globalCompositeOperation = 'source-over'; }
  c.restore();
  // nails
  if (look.nails) { c.fillStyle = look.nails; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * px(24), px(108), px(2.2), px(1.6), 0, 0, 6.3); c.fill(); } }
  // jewellery and accessories
  const ne = get('neck'); if (ne) { c.strokeStyle = ne.color; c.fillStyle = ne.color; c.lineWidth = px(1.2); if (ne.style === 'collar') { // the broad pharaoh collar: a striped gold band over the shoulders
      c.beginPath(); c.moveTo(-px(15), px(52)); c.quadraticCurveTo(0, px(66), px(15), px(52)); c.lineTo(px(12), px(60)); c.quadraticCurveTo(0, px(71), -px(12), px(60)); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(120,70,0,.55)'; c.lineWidth = px(0.8); for (const k of [-9, -4.5, 0, 4.5, 9]) { c.beginPath(); c.moveTo(px(k), px(54.5)); c.quadraticCurveTo(px(k * 1.05), px(60), px(k * 0.92), px(63.5)); c.stroke(); }
      c.fillStyle = '#e8344a'; c.beginPath(); c.arc(0, px(63), px(2), 0, 6.3); c.fill();
    } else if (ne.style === 'pearls') { for (let k = 0; k < 9; k++) { const a = Math.PI * (0.15 + k * 0.088); c.beginPath(); c.arc(px(Math.cos(a) * 11), px(53 + Math.sin(a) * 7), px(1.6), 0, 6.3); c.fill(); } } else { c.beginPath(); c.arc(0, px(50), px(10), 0.2, Math.PI - 0.2); c.stroke(); c.font = `${px(7)}px system-ui`; c.textAlign = 'center'; if (ne.style === 'heart') c.fillText('💛', 0, px(64)); if (ne.style === 'star') c.fillText('⭐', 0, px(64)); } }
  const ea = get('ears'); c.save(); headUp(); if (ea) { c.fillStyle = ea.color; c.strokeStyle = ea.color; c.lineWidth = px(1); for (const sd of [-1, 1]) { if (ea.style === 'hoops') { c.beginPath(); c.arc(sd * px(20), px(42), px(3), 0, 6.3); c.stroke(); } else if (ea.style === 'drops') { c.beginPath(); c.moveTo(sd * px(20), px(40)); c.lineTo(sd * px(20), px(50)); c.stroke(); c.beginPath(); c.arc(sd * px(20), px(51), px(1.8), 0, 6.3); c.fill(); } else { c.beginPath(); c.arc(sd * px(20), px(41), px(1.8), 0, 6.3); c.fill(); } } }
  c.restore();
  const wr = get('wrist'); if (wr) { c.strokeStyle = wr.color; c.lineWidth = px(2); for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * px(24), px(104), px(4), px(1.5), 0, 0, 6.3); c.stroke(); } }
  const bg = get('bag'); if (bg) { c.fillStyle = grad(c, 0, px(100), 0, px(120), bg.color); c.strokeStyle = shade(bg.color, 0.6); c.lineWidth = px(1); const bx = px(30); c.beginPath(); c.roundRect(bx - px(7), px(104), px(16), px(13), px(3)); c.fill(); c.stroke(); c.beginPath(); c.arc(bx + px(1), px(104), px(6), Math.PI, 0); c.stroke(); }
  c.save(); headUp();
  const hd = get('head'); if (hd) drawHead(c, hd, px);
  const fc = get('face'); if (fc) { c.strokeStyle = fc.color; c.fillStyle = fc.colorName === 'black' ? 'rgba(20,20,30,.85)' : 'rgba(255,120,170,.65)'; c.lineWidth = px(1); for (const sd of [-1, 1]) { c.beginPath(); if (fc.style === 'heartglasses') { c.arc(sd * px(8) - px(2), px(29), px(5), 0, 6.3); } else c.roundRect(sd * px(8) - px(6), px(25), px(12), px(9), px(3)); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(-px(3), px(29)); c.lineTo(px(3), px(29)); c.stroke(); }
  c.restore();
  c.restore();
}

function drawHead(c, it, px) {
  const col = it.color; c.save();
  if (it.style === 'crown') { c.fillStyle = grad(c, 0, px(-6), 0, px(12), col); c.strokeStyle = shade(col, 0.6); c.lineWidth = px(0.8); c.beginPath(); c.moveTo(-px(14), px(12)); c.lineTo(-px(14), px(0)); c.lineTo(-px(7), px(7)); c.lineTo(0, px(-5)); c.lineTo(px(7), px(7)); c.lineTo(px(14), px(0)); c.lineTo(px(14), px(12)); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ff4a7a'; c.beginPath(); c.arc(0, px(8), px(2.2), 0, 6.3); c.fill(); }
  else if (it.style === 'tiara') { c.strokeStyle = col; c.lineWidth = px(1.8); c.beginPath(); c.arc(0, px(14), px(14), Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.fillStyle = '#7ad8ff'; c.beginPath(); c.arc(0, px(0), px(2.4), 0, 6.3); c.fill(); }
  else if (it.style === 'bow') { c.fillStyle = col; c.beginPath(); c.moveTo(px(14), px(8)); c.lineTo(px(26), px(2)); c.lineTo(px(26), px(14)); c.closePath(); c.moveTo(px(14), px(8)); c.lineTo(px(2), px(2)); c.lineTo(px(2), px(14)); c.closePath(); c.fill(); }
  else if (it.style === 'sunhat') { c.fillStyle = '#f0d890'; c.strokeStyle = '#b8984a'; c.beginPath(); c.ellipse(0, px(12), px(34), px(8), 0, 0, 6.3); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0, px(6), px(16), px(10), 0, Math.PI, 0); c.fill(); c.stroke(); c.fillStyle = col; c.fillRect(-px(16), px(6), px(32), px(3)); }
  else if (it.style === 'flowers') { c.font = `${px(9)}px system-ui`; c.textAlign = 'center'; for (const x of [-16, -8, 0, 8, 16]) c.fillText(['🌸', '🌷', '🌹', '🌷', '🌸'][(x + 16) / 8], px(x), px(14 + Math.abs(x) * 0.3)); }
  else if (it.style === 'veil') { c.fillStyle = 'rgba(255,255,255,.55)'; c.strokeStyle = 'rgba(200,200,220,.7)'; c.beginPath(); c.moveTo(-px(8), px(10)); c.quadraticCurveTo(-px(50), px(90), -px(44), px(190)); c.lineTo(px(44), px(190)); c.quadraticCurveTo(px(50), px(90), px(8), px(10)); c.closePath(); c.fill(); c.stroke(); }
  else if (it.style === 'beanie') { c.fillStyle = col; c.beginPath(); c.ellipse(0, px(12), px(22), px(16), 0, Math.PI, 0); c.fill(); c.fillRect(-px(22), px(10), px(44), px(6)); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, px(-4), px(4), 0, 6.3); c.fill(); }
  else if (it.style === 'nemes') { // the striped pharaoh headdress: a band over the brow and two falling side panels
    for (const sd of [-1, 1]) { c.fillStyle = col; c.beginPath(); c.moveTo(sd * px(13), px(2)); c.lineTo(sd * px(24), px(6)); c.lineTo(sd * px(22), px(38)); c.lineTo(sd * px(13), px(34)); c.closePath(); c.fill(); c.fillStyle = 'rgba(30,60,160,.65)'; for (let k = 0; k < 3; k++) c.fillRect(sd > 0 ? px(14.5 + k * 3) : -px(14.5 + k * 3) - px(1.8), px(10 + k * 8), px(1.8), px(6)); }
    c.fillStyle = col; c.fillRect(-px(21), px(-2), px(42), px(7));
    c.fillStyle = 'rgba(30,60,160,.65)'; for (let k = 0; k < 5; k++) c.fillRect(px(-17 + k * 8.5), px(-2), px(3), px(7));
    c.fillStyle = '#e8344a'; c.beginPath(); c.arc(0, px(1.5), px(2.4), 0, 6.3); c.fill();
  }
  c.restore();
}

export function drawPet(c, cx, cy, s, pet, t, st = {}) {
  const base = pet.base; const bounce = Math.sin(t * 4) * s * 0.03 * (st.happy ? 3 : 1);
  c.save(); c.translate(cx, cy + bounce);
  const ell = (x, y, rx, ry, col) => { c.fillStyle = grad(c, x - rx, y - ry, x + rx, y + ry, col); c.beginPath(); c.ellipse(x * s, y * s, rx * s, ry * s, 0, 0, 6.3); c.fill(); };
  c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(0, s * 0.72, s * 0.6, s * 0.12, 0, 0, 6.3); c.fill();
  ell(0, 0.35, 0.55, 0.42, base); // body
  for (const sd of [-1, 1]) ell(sd * 0.3, 0.72, 0.14, 0.1, shade(base, 0.9));
  // ears
  const ear = pet.ear; for (const sd of [-1, 1]) { c.fillStyle = pet.id === 'panda' ? '#222' : shade(base, 0.82); c.beginPath(); if (ear === 'floppy') c.ellipse(sd * s * 0.42, -s * 0.12, s * 0.14, s * 0.3, sd * 0.3, 0, 6.3); else if (ear === 'long') c.ellipse(sd * s * 0.2, -s * 0.78, s * 0.12, s * 0.34, sd * 0.1, 0, 6.3); else if (ear === 'round') c.arc(sd * s * 0.36, -s * 0.38, s * 0.15, 0, 6.3); else { c.moveTo(sd * s * 0.45, -s * 0.2); c.lineTo(sd * s * 0.3, -s * 0.7); c.lineTo(sd * s * 0.1, -s * 0.3); c.closePath(); } c.fill(); }
  ell(0, -0.1, 0.5, 0.45, base); // head
  if (pet.id === 'panda') { c.fillStyle = '#222'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * s * 0.2, -s * 0.12, s * 0.12, s * 0.15, sd * 0.4, 0, 6.3); c.fill(); } }
  if (pet.id === 'pony') { c.fillStyle = '#ff8ac8'; c.beginPath(); c.ellipse(0, -s * 0.5, s * 0.3, s * 0.16, 0, Math.PI, 0); c.fill(); }
  const blink = Math.sin(t * 1.1 + pet.cost) > 0.97;
  c.fillStyle = '#fff'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * s * 0.2, -s * 0.12, s * 0.1, blink ? s * 0.01 : s * 0.12, 0, 0, 6.3); c.fill(); }
  c.fillStyle = '#222'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * s * 0.2, -s * 0.1, blink ? 0.2 : s * 0.06, 0, 6.3); c.fill(); }
  c.fillStyle = '#ff7a9a'; c.beginPath(); c.ellipse(0, s * 0.02, s * 0.06, s * 0.045, 0, 0, 6.3); c.fill();
  c.strokeStyle = '#a04a5a'; c.lineWidth = s * 0.02; c.beginPath(); c.arc(0, s * 0.04, s * (st.sad ? 0.05 : 0.1), st.sad ? Math.PI * 1.1 : 0.15, st.sad ? Math.PI * 1.9 : Math.PI - 0.15); c.stroke();
  if (st.happy) { c.fillStyle = '#ff6a9a'; c.font = `${s * 0.3}px system-ui`; c.textAlign = 'center'; c.fillText('💖', s * 0.5, -s * 0.5 - (t * 40 % s * 0.4)); }
  // outfit
  const o = st.outfit;
  if (o === 'bow') { c.fillStyle = '#ff4a8a'; c.beginPath(); c.moveTo(s * 0.2, -s * 0.5); c.lineTo(s * 0.42, -s * 0.6); c.lineTo(s * 0.42, -s * 0.4); c.closePath(); c.moveTo(s * 0.2, -s * 0.5); c.lineTo(0, -s * 0.6); c.lineTo(0, -s * 0.4); c.closePath(); c.fill(); }
  else if (o === 'hat') { c.fillStyle = '#7a4ad8'; c.beginPath(); c.moveTo(-s * 0.25, -s * 0.5); c.lineTo(0, -s * 0.95); c.lineTo(s * 0.25, -s * 0.5); c.closePath(); c.fill(); }
  else if (o === 'scarf') { c.fillStyle = '#e8344a'; c.fillRect(-s * 0.45, s * 0.2, s * 0.9, s * 0.1); c.fillRect(s * 0.2, s * 0.2, s * 0.1, s * 0.3); }
  else if (o === 'crown') { c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(-s * 0.2, -s * 0.52); c.lineTo(-s * 0.2, -s * 0.7); c.lineTo(-s * 0.1, -s * 0.6); c.lineTo(0, -s * 0.76); c.lineTo(s * 0.1, -s * 0.6); c.lineTo(s * 0.2, -s * 0.7); c.lineTo(s * 0.2, -s * 0.52); c.closePath(); c.fill(); }
  else if (o === 'glasses') { c.strokeStyle = '#222'; c.lineWidth = s * 0.025; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * s * 0.2, -s * 0.1, s * 0.12, 0, 6.3); c.stroke(); } }
  c.restore();
}

/** The painted backdrops (assets/games/fashion_queen/art/bg_<name>.webp), set once by the game after they load; a missing one keeps the code-drawn gradient. */
export const BG_PICS = {};
const BG_NAME = { palace: 'palace', shop: 'studio', studio: 'studio', salon: 'salon', pets: 'pets', house: 'house', runway: 'runway' };

// Director Protocol: every runway theme and every house room gets its OWN code-drawn backdrop identity
// (colour wash + floor tint + motif row) over the shared base scene — no two stages look alike, no new files.
export const THEME_ART = {
  princess: { wash: 'rgba(255,150,210,.30)', floor: 'rgba(176,74,154,.55)', motif: ['👑', '💖', '🏰', '✨'] },
  beach: { wash: 'rgba(80,195,255,.26)', floor: 'rgba(238,196,100,.62)', motif: ['🌴', '☀️', '🐚', '🌊'] },
  wedding: { wash: 'rgba(255,252,245,.34)', floor: 'rgba(228,196,218,.58)', motif: ['💍', '🤍', '🕊️', '🌸'] },
  winter: { wash: 'rgba(165,212,255,.34)', floor: 'rgba(224,242,255,.62)', motif: ['❄️', '⛄', '🌨️', '🧣'] },
  school: { wash: 'rgba(255,218,120,.26)', floor: 'rgba(110,168,88,.48)', motif: ['🎒', '✏️', '📚', '🍎'] },
  royal: { wash: 'rgba(148,88,220,.32)', floor: 'rgba(88,38,140,.58)', motif: ['👑', '⚜️', '💜', '🏰'] },
  casual: { wash: 'rgba(140,228,160,.24)', floor: 'rgba(240,178,92,.48)', motif: ['☀️', '🌈', '🎈', '🌼'] },
  fantasy: { wash: 'rgba(190,140,255,.32)', floor: 'rgba(108,68,200,.52)', motif: ['🦄', '🌟', '🔮', '🦋'] },
};
export const ROOM_ART = {
  bedroom: { wash: 'rgba(148,138,232,.20)', motif: ['🌙', '⭐', '💤'] },
  living: { wash: 'rgba(110,196,138,.16)', motif: ['🛋️', '🌿', '📚'] },
  kitchen: { wash: 'rgba(255,168,88,.18)', motif: ['🍰', '☕', '🍓'] },
  bath: { wash: 'rgba(108,198,255,.20)', motif: ['🫧', '💧', '🐤'] },
  dress: { wash: 'rgba(255,138,200,.18)', motif: ['👗', '👑', '🪞'] },
  garden: { wash: 'rgba(118,218,118,.20)', motif: ['🌷', '🦋', '🌻'] },
};

function themeOverlay(c, W, H, a, t) {
  c.fillStyle = a.wash; c.fillRect(0, 0, W, H);
  c.fillStyle = a.floor; c.beginPath(); c.moveTo(W * 0.38, H * 0.2); c.lineTo(W * 0.62, H * 0.2); c.lineTo(W * 0.92, H); c.lineTo(W * 0.08, H); c.closePath(); c.fill();
  c.font = `${Math.round(H * 0.075)}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 0; i < 8; i++) { c.globalAlpha = 0.85; c.fillText(a.motif[i % a.motif.length], W * (0.07 + i * 0.125), H * (0.055 + 0.02 * Math.sin(t * 1.6 + i * 1.7))); }
  c.globalAlpha = 1; c.textBaseline = 'alphabetic';
}

export function drawStage(c, W, H, kind, t, variant) {
  const pic = BG_PICS[BG_NAME[kind]];
  if (pic) {
    // cover the whole stage with the picture, then a soft veil so the dolls and the panels stay readable
    const k = Math.max(W / pic.naturalWidth, H / pic.naturalHeight); const w = pic.naturalWidth * k; const h = pic.naturalHeight * k;
    c.drawImage(pic, (W - w) / 2, (H - h) / 2, w, h);
    c.fillStyle = 'rgba(255,240,250,.14)'; c.fillRect(0, 0, W, H);
    c.font = '26px system-ui'; c.textAlign = 'center';
    for (let i = 0; i < 6; i++) { c.globalAlpha = 0.55; c.fillText(['✨', '💖', '⭐'][i % 3], W * (0.12 + i * 0.15), H * (0.08 + 0.03 * Math.sin(t * 2 + i))); } c.globalAlpha = 1;
    if (variant && THEME_ART[variant]) themeOverlay(c, W, H, THEME_ART[variant], t);
    return;
  }
  const g = c.createLinearGradient(0, 0, 0, H);
  const pal = { palace: ['#ffd8f0', '#d8a8f0'], studio: ['#ffe4f2', '#f8b8d8'], salon: ['#e8d8ff', '#ffb8d8'], pets: ['#c8f0ff', '#a8e8a0'], house: ['#fff0f8', '#ffd0e8'], runway: ['#2a1a5a', '#6a2a9a'], map: ['#a8e8ff', '#a8f0a8'], shop: ['#fff0c8', '#ffc8e8'], missions: ['#fff3c2', '#ffcf7a'], passport: ['#c2f2e4', '#7ad8bc'] }[kind] || ['#ffd8f0', '#d8a8f0'];
  g.addColorStop(0, pal[0]); g.addColorStop(1, pal[1]); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (kind === 'palace') { c.fillStyle = 'rgba(255,255,255,.55)'; for (const x of [0.12, 0.3, 0.7, 0.88]) { c.fillRect(W * x - 22, H * 0.15, 44, H * 0.4); c.beginPath(); c.moveTo(W * x - 28, H * 0.15); c.lineTo(W * x, H * 0.04); c.lineTo(W * x + 28, H * 0.15); c.fill(); } }
  if (kind === 'map') { // the world map draws its own winding route through the six worlds — never the palace picture
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = Math.max(3, H * 0.008); c.setLineDash([H * 0.03, H * 0.022]); c.beginPath();
    const pts = [0.1, 0.26, 0.42, 0.58, 0.74, 0.9].map((x, i) => [W * x, H * (i % 2 ? 0.62 : 0.34)]);
    c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.quadraticCurveTo(W * (pts[i - 1][0] + pts[i][0]) / 2, H * (i % 2 ? 0.2 : 0.76), pts[i][0], pts[i][1]);
    c.stroke(); c.setLineDash([]);
    c.font = `${Math.round(H * 0.085)}px system-ui`; c.textAlign = 'center';
    ['🏙️', '💄', '🐶', '🏠', '🌟', '🏝️'].forEach((e, i) => { c.fillText(e, pts[i][0], pts[i][1]); });
  }
  if (kind === 'runway') { for (let i = 0; i < 14; i++) { c.fillStyle = `rgba(255,255,255,${0.04 + (i % 3) * 0.03})`; c.beginPath(); c.moveTo(W * (i / 14), 0); c.lineTo(W * (i / 14) + 40, 0); c.lineTo(W * 0.5 + (i - 7) * 8, H); c.closePath(); c.fill(); } c.fillStyle = '#ff8ad8'; c.beginPath(); c.moveTo(W * 0.38, H * 0.2); c.lineTo(W * 0.62, H * 0.2); c.lineTo(W * 0.92, H); c.lineTo(W * 0.08, H); c.closePath(); c.fill(); }
  c.font = '26px system-ui'; c.textAlign = 'center';
  for (let i = 0; i < 9; i++) { c.globalAlpha = 0.6; c.fillText(['✨', '💖', '⭐'][i % 3], W * (0.08 + i * 0.105), H * (0.1 + 0.03 * Math.sin(t * 2 + i))); } c.globalAlpha = 1;
  if (variant && THEME_ART[variant]) themeOverlay(c, W, H, THEME_ART[variant], t);
}

export function drawFurn(c, x, y, s, emoji, color, flip) {
  c.save(); c.translate(x, y); if (flip) c.scale(-1, 1);
  c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(0, s * 0.42, s * 0.42, s * 0.1, 0, 0, 6.3); c.fill();
  if (color) { c.fillStyle = color; c.globalAlpha = 0.5; c.beginPath(); c.arc(0, 0, s * 0.46, 0, 6.3); c.fill(); c.globalAlpha = 1; }
  c.font = `${s * 0.85}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(emoji, 0, 0); c.restore();
}
