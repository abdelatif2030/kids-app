// made by tools/book_integrate.py from the inline scripts of Muse's player

'use strict';
/* =====================================================================
   كتاب الحكايات — Rehlaty Story Book player
   Data-driven: everything comes from <story>/story.json. A new story is a
   new folder with a new story.json + narration clips. No code changes.
   ===================================================================== */
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const LIB_MODE=!params.has('story'); // no ?story= -> open the library shelf
const STORY_ID=params.get('story')||'s01_thirsty_dog';
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(REDUCED)document.body.classList.add('reduced');
if(params.has('video'))document.body.classList.add('video');
const PORTRAIT=()=>matchMedia('(orientation: portrait)').matches;


/* ============================ ART (SVG, drawn in code) ============================
   The man is ALWAYS drawn from behind / as a simple figure — no face, ever.
   The final page (sky) contains no person at all. */
function sun(x,y,r,rays){return `<g><g class="anim-rays" opacity=".55">${Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return `<line x1="${x+Math.cos(a)*(r+4)}" y1="${y+Math.sin(a)*(r+4)}" x2="${x+Math.cos(a)*(r+15)}" y2="${y+Math.sin(a)*(r+15)}" stroke="#f5a623" stroke-width="5" stroke-linecap="round"/>`}).join('')}</g><circle cx="${x}" cy="${y}" r="${r}" fill="#ffcf4d" stroke="#f5a623" stroke-width="3"/></g>`}
function cloud(x,y,s){return `<g class="anim-cloud" opacity=".92"><g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="15" fill="#fff"/><ellipse cx="-20" cy="4" rx="22" ry="11" fill="#fff"/><ellipse cx="20" cy="4" rx="24" ry="12" fill="#fff"/></g></g>`}
function hills(c1,c2){return `<path d="M0 218 Q90 168 190 205 T400 195 V300 H0 Z" fill="${c1}"/><path d="M0 252 Q110 208 230 242 T400 238 V300 H0 Z" fill="${c2}"/>`}
/* man from behind: robe + wrapped head-cloth, NO face (we see his back) */
function man(x,y,s,pose){
  const robe='#c96f2e',cloth='#f3e2b8',skin='#d99e63';
  let legs='',arms='';
  if(pose==='walk'){legs=`<path d="M-9 96 L-13 118 M9 96 L14 114" stroke="#8a5a24" stroke-width="7" stroke-linecap="round"/>`}
  if(pose==='sit'){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="104" rx="30" ry="9" fill="#a8a29e"/><path d="M-26 40 Q-30 96 -20 104 H22 Q30 92 25 40 Z" fill="${robe}"/><path d="M-25 52 Q-44 74 -34 96" stroke="${robe}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M25 52 Q42 70 36 92" stroke="${robe}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="0" cy="16" r="19" fill="${skin}"/><path d="M-20 12 a20 20 0 0 1 40 0 l0 8 q-20 8 -40 0 Z" fill="${cloth}"/><path d="M13 20 q8 22 2 40 l-10 -3 q4 -20 2 -35 Z" fill="${cloth}"/></g>`}
  if(pose==='kneel'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-24 46 Q-28 92 -34 108 L30 108 Q26 84 22 46 Z" fill="${robe}"/><path d="M22 54 Q44 66 40 88" stroke="${robe}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-22 54 Q-38 72 -30 92" stroke="${robe}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="0" cy="20" r="19" fill="${skin}"/><path d="M-20 16 a20 20 0 0 1 40 0 l0 8 q-20 8 -40 0 Z" fill="${cloth}"/><path d="M13 24 q8 22 2 40 l-10 -3 q4 -20 2 -35 Z" fill="${cloth}"/></g>`}
  arms=`<path d="M-24 50 Q-40 70 -34 92" stroke="${robe}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M24 50 Q40 70 34 92" stroke="${robe}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  if(pose==='carry'){arms=`<path d="M-24 50 Q-42 62 -38 78" stroke="${robe}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M24 50 Q42 62 38 78" stroke="${robe}" stroke-width="11" fill="none" stroke-linecap="round"/>`}
  return `<g transform="translate(${x},${y}) scale(${s})">${legs}<path d="M-25 38 Q-28 84 -24 116 L24 116 Q28 84 25 38 Q0 26 -25 38 Z" fill="${robe}"/>${arms}<circle cx="0" cy="14" r="19" fill="${skin}"/><path d="M-20 10 a20 20 0 0 1 40 0 l0 8 q-20 8 -40 0 Z" fill="${cloth}"/><path d="M13 18 q8 22 2 42 l-10 -3 q4 -22 2 -37 Z" fill="${cloth}"/></g>`}
function dog(x,y,s,happy){
  const fur='#d9a05f',dark='#b57e3e';
  return `<g transform="translate(${x},${y}) scale(${s})">
  <g class="anim-wag"><path d="M30 26 Q52 20 50 2" stroke="${dark}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
  <ellipse cx="0" cy="30" rx="36" ry="24" fill="${fur}"/>
  <path d="M-18 48 l-3 14 M16 48 l3 14" stroke="${dark}" stroke-width="8" stroke-linecap="round"/>
  <circle cx="-34" cy="8" r="19" fill="${fur}"/>
  <path d="M-46 -6 q-8 16 2 24 q10 -4 6 -18 Z" fill="${dark}"/>
  <ellipse cx="-46" cy="16" rx="9" ry="7" fill="${fur}"/><circle cx="-52" cy="13" r="3.4" fill="#5b3a1a"/>
  <circle cx="-38" cy="2" r="3.2" fill="#40260e"/>
  <g class="anim-pant"><path d="M-50 20 q-2 12 4 15 q6 -3 4 -15 Z" fill="#ef7d9b"/></g>
  ${happy?'<path d="M-58 30 q10 6 20 2" stroke="#8a5a24" stroke-width="3" fill="none" stroke-linecap="round"/>':''}</g>`}
function well(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-52 62 V-38 M52 62 V-38" stroke="#8a5a24" stroke-width="9" stroke-linecap="round"/>
  <path d="M-64 -36 H64 L44 -58 H-44 Z" fill="#b5441d"/>
  <line x1="-56" y1="-36" x2="56" y2="-36" stroke="#8a5a24" stroke-width="7"/>
  <g class="anim-sway"><line x1="0" y1="-36" x2="0" y2="16" stroke="#7c5a2e" stroke-width="3.5"/>
  <path d="M-13 16 h26 l-4 20 h-18 Z" fill="#a5712e"/><path d="M-13 16 h26" stroke="#7c4f16" stroke-width="4"/></g>
  <path d="M-58 96 a58 20 0 0 1 116 0 Z" fill="#9c8d7d"/>
  <ellipse cx="0" cy="96" rx="58" ry="19" fill="#8a7a68"/>
  <ellipse cx="0" cy="94" rx="46" ry="14" fill="#3f8fbf"/>
  <ellipse class="anim-spark" cx="-14" cy="92" rx="10" ry="3.4" fill="#bde6ff"/>
  <ellipse class="anim-spark" cx="16" cy="97" rx="7" ry="2.4" fill="#bde6ff" style="animation-delay:1.1s"/>
  <path d="M-58 96 a58 20 0 0 0 116 0" fill="none" stroke="#77685a" stroke-width="4"/></g>`}
function bird(x,y,s){return `<g class="anim-cloud" style="animation-duration:11s"><path d="M${x} ${y} q6 -6 12 0 q6 -6 12 0" stroke="#5b7a99" stroke-width="2.6" fill="none" stroke-linecap="round" transform="scale(${s})"/></g>`}
/* ---- batch-1 scene helpers (nature & animals only; people, when the plan
   allows them at all, are the faceless from-behind man() above) ---- */
function palm(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 110 Q6 40 -4 -16" stroke="#8a5a24" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-4 -14 q-4 10 2 16 M-2 -2 q-6 8 -2 16" stroke="#7a4c1c" stroke-width="3" fill="none"/><g class="anim-sway"><path d="M-4 -16 Q-40 -34 -58 -18 M-4 -16 Q-26 -42 -44 -40 M-4 -16 Q0 -46 16 -50 M-4 -16 Q26 -38 44 -34 M-4 -16 Q34 -22 48 -8" stroke="#4e9b47" stroke-width="7" fill="none" stroke-linecap="round"/></g><circle cx="4" cy="-8" r="6" fill="#b5762e"/><circle cx="-8" cy="-4" r="5" fill="#c98a3a"/></g>`}
function sparks(pts){return pts.map(p=>`<circle class="anim-spark" cx="${p[0]}" cy="${p[1]}" r="${p[2]||3}" fill="${p[3]||'#fff'}" ${p[4]?`style="animation-delay:${p[4]}s"`:''}/>`).join('')}
function leafP(x,y,s,c){return `<path class="anim-leaf" d="M${x} ${y} q${7*s} ${-6*s} ${12*s} 0 q${-5*s} ${8*s} ${-12*s} 0Z" fill="${c||'#7fbf5f'}"/>`}
/* small perched bird: round body, blinking eye, tail flick */
function smallBird(x,y,s,c,delay){return `<g transform="translate(${x},${y}) scale(${s})"><path class="anim-flap" d="M6 4 q14 2 18 12 q-12 2 -18 -4Z" fill="${c}"/><ellipse cx="0" cy="0" rx="13" ry="10" fill="${c}"/><circle cx="-11" cy="-7" r="7.5" fill="${c}"/><path d="M-18 -7 l-7 2 7 3Z" fill="#f5a623"/><g class="anim-blink" ${delay?`style="animation-delay:${delay}s"`:''}><circle cx="-13" cy="-8" r="1.7" fill="#33241a"/></g><path d="M2 9 l-1 6 M-4 9 l-1 6" stroke="#8a5a24" stroke-width="1.8" stroke-linecap="round"/></g>`}
/* the hoopoe: tan body, striped wing, orange crest fan, long thin beak.
   letter=true adds the little rolled letter in its beak. Never a rider. */
function hoopoe(x,y,s,letter){return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M14 6 q20 4 26 18" stroke="#b5762e" stroke-width="5" fill="none" stroke-linecap="round"/>
  <g class="anim-flap"><path d="M-2 -2 q-26 -16 -40 -6 q10 16 34 14 q10 -1 6 -8Z" fill="#4a3728"/><path d="M-8 0 q-14 -8 -24 -6 M-4 4 q-12 -4 -20 -2" stroke="#fff" stroke-width="3.4" fill="none"/></g>
  <ellipse class="anim-breath" cx="0" cy="4" rx="24" ry="16" fill="#e0aa6e"/>
  <circle cx="-22" cy="-8" r="12" fill="#e8b57e"/>
  <g class="anim-sway"><path d="M-26 -18 q-4 -14 4 -20 q3 10 2 16 M-20 -20 q2 -13 10 -16 q1 10 -3 15 M-14 -19 q7 -11 14 -11 q-2 9 -7 13" stroke="#e2701d" stroke-width="4.4" fill="none" stroke-linecap="round"/></g>
  <path d="M-33 -8 L-58 -3 L-33 -1Z" fill="#5b4632"/>
  ${letter?'<g transform="translate(-52,4) rotate(-14)"><rect x="-4" y="-11" width="9" height="22" rx="4" fill="#fff7dd" stroke="#caa25e" stroke-width="1.6"/><path d="M-4 -4 h9 M-4 3 h9" stroke="#e2701d" stroke-width="1.6"/></g>':''}
  <g class="anim-blink"><circle cx="-25" cy="-10" r="2.2" fill="#33241a"/></g>
  <path d="M-4 19 l-2 10 M8 18 l1 10" stroke="#8a5a24" stroke-width="3" stroke-linecap="round"/></g>`}
function ant(x,y,s,leaf){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-6 6 l-5 7 M0 7 v8 M6 6 l5 7" stroke="#5b3a1a" stroke-width="1.7" stroke-linecap="round"/><ellipse cx="8" cy="2" rx="7" ry="5.4" fill="#7a4a21"/><ellipse cx="0" cy="1" rx="4.6" ry="4" fill="#8a5a24"/><circle cx="-7" cy="-1" r="3.6" fill="#7a4a21"/><g class="anim-sway"><path d="M-9 -4 q-4 -6 -8 -7 M-6 -4 q-1 -7 2 -11" stroke="#5b3a1a" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>${leaf?`<path d="M-16 -16 q10 -8 18 -2 q-8 8 -18 2Z" fill="#7fbf5f"/>`:''}</g>`}
/* a soldier of Suleiman's army, ALWAYS from behind like man(): helmet dome
   over the back of the head, a pack on the back, a spear at his side.
   No face is ever visible. */
function soldier(x,y,s,cloth){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-7 62 L-9 84 M7 62 L9 84" stroke="#5b4632" stroke-width="5.4" stroke-linecap="round"/><path d="M24 -32 V64" stroke="#7c4a1e" stroke-width="3.4" stroke-linecap="round"/><path d="M24 -46 L31 -31 L24 -26 L17 -31Z" fill="#c3ccd4"/><path d="M-13 22 Q-15 48 -13 66 L13 66 Q15 48 13 22 Q0 15 -13 22Z" fill="${cloth}"/><path d="M-12 30 Q-19 40 -16 52" stroke="${cloth}" stroke-width="6.4" fill="none" stroke-linecap="round"/><path d="M12 30 Q20 38 17 50" stroke="${cloth}" stroke-width="6.4" fill="none" stroke-linecap="round"/><rect x="-10" y="27" width="20" height="25" rx="9" fill="#8a6a42"/><path d="M-10 34 h20" stroke="#6e4517" stroke-width="2.6"/><circle cx="0" cy="7" r="10.5" fill="#8a5a34"/><path d="M-11 5 a11 11 0 0 1 22 0 l0 3.4 q-11 4.4 -22 0Z" fill="#6e7a86"/></g>`}
function elephant(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})" opacity=".82"><path d="M-14 22 v20 M12 22 v20 M-30 20 v18 M26 18 v18" stroke="#7d8aa0" stroke-width="8" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="42" ry="24" fill="#8b99b0"/><circle cx="-38" cy="-2" r="17" fill="#8b99b0"/><g class="anim-sway"><path d="M-50 4 q-6 18 2 30 q4 6 10 2" stroke="#8b99b0" stroke-width="8" fill="none" stroke-linecap="round"/></g><g class="anim-flap" style="animation-duration:4.6s"><ellipse cx="-26" cy="-2" rx="11" ry="14" fill="#7d8aa0"/></g><path d="M40 0 q10 2 12 10" stroke="#7d8aa0" stroke-width="5" fill="none" stroke-linecap="round"/></g>`}
function camel(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-20 16 v22 M16 16 v22 M-26 14 v22 M24 14 v22" stroke="#b57e3e" stroke-width="6" stroke-linecap="round"/><g class="anim-breath"><ellipse cx="0" cy="2" rx="34" ry="15" fill="#d9a05f"/><ellipse cx="-4" cy="-12" rx="14" ry="9" fill="#d9a05f"/></g><path d="M28 -2 q14 -4 16 -16" stroke="#d9a05f" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="-20" rx="9" ry="6.4" fill="#d9a05f"/><path d="M42 -26 l-2 -8 M49 -25 l2 -8" stroke="#b57e3e" stroke-width="3" stroke-linecap="round"/><g class="anim-wag" style="animation-duration:1.6s"><path d="M-34 0 q-8 10 -4 20" stroke="#b57e3e" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`}
function cow(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-18 16 v20 M14 16 v20 M-24 14 v20 M22 14 v20" stroke="#e8e2d6" stroke-width="6" stroke-linecap="round"/><g class="anim-breath"><ellipse cx="0" cy="2" rx="32" ry="16" fill="#f2ede2"/></g><ellipse cx="-10" cy="-2" rx="11" ry="7" fill="#8a6a4a"/><ellipse cx="12" cy="6" rx="8" ry="5.4" fill="#8a6a4a"/><path d="M28 0 q12 0 14 -10" stroke="#f2ede2" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="-12" rx="8.6" ry="6" fill="#e8c8c0"/><path d="M38 -18 q-6 -6 -10 -4 M50 -18 q6 -6 10 -4" stroke="#d9cfbc" stroke-width="3.4" fill="none" stroke-linecap="round"/><g class="anim-wag" style="animation-duration:1.9s"><path d="M-32 -2 q-8 12 -4 24" stroke="#d9cfbc" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`}
function sheep(x,y,s,bob){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-12 14 v16 M10 14 v16" stroke="#6b5540" stroke-width="5" stroke-linecap="round"/><g class="anim-breath"><ellipse cx="0" cy="0" rx="24" ry="15" fill="#f7f3e8"/><circle cx="-14" cy="-8" r="10" fill="#f7f3e8"/><circle cx="4" cy="-11" r="11" fill="#f7f3e8"/><circle cx="16" cy="-6" r="9" fill="#f7f3e8"/></g><g ${bob?'class="anim-bob" style="animation-duration:2.6s"':''}><ellipse cx="27" cy="2" rx="8" ry="6.4" fill="#8a715a"/><path d="M22 -3 q-5 -5 -9 -3 M31 -4 q4 -6 9 -4" stroke="#8a715a" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>`}
function donkey(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-18 16 v21 M14 16 v21 M-24 14 v21 M22 14 v21" stroke="#9a8d80" stroke-width="6" stroke-linecap="round"/><g class="anim-breath"><ellipse cx="0" cy="2" rx="32" ry="15" fill="#b3a696"/></g><path d="M27 -2 q13 -2 15 -13" stroke="#b3a696" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="45" cy="-17" rx="10" ry="6" fill="#c2b4a4"/><g class="anim-flap" style="animation-duration:5s"><path d="M38 -22 q-3 -14 3 -20 q6 8 3 19Z" fill="#b3a696"/></g><path d="M47 -23 q3 -13 10 -16 q3 9 -3 18Z" fill="#b3a696"/><path d="M30 -14 q8 -8 16 -8" stroke="#6e5f4f" stroke-width="4" fill="none"/><g class="anim-wag" style="animation-duration:2.2s"><path d="M-32 -2 q-9 12 -5 24" stroke="#8a7a68" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`}
/* a sleeper fully covered by a blanket: rounded mound + cloth-covered head
   bump. NO skin, NO face — used for the cave youths and the parents in bed. */
function sleeper(x,y,s,c,breath){return `<g transform="translate(${x},${y}) scale(${s})"><g ${breath?'class="anim-breath"':''}><path d="M-38 16 Q-40 -6 -16 -11 Q-8 -21 3 -20 Q22 -18 30 -7 Q39 2 37 16 Z" fill="${c}"/><path d="M-38 6 Q0 -2 37 5 L37 16 L-38 16Z" fill="${c}" opacity=".72"/><circle cx="-24" cy="-9" r="10" fill="${c}"/><path d="M-34 -12 a10 10 0 0 1 20 0 l0 4 q-10 4 -20 0Z" fill="#f3e2b8"/></g></g>`}
/* a simple open palm (cartoon-simple, like man()): palm + finger capsules */
function palmHand(x,y,s,rot){return `<g transform="translate(${x},${y}) rotate(${rot||0}) scale(${s})"><path d="M-26 34 Q-30 6 -24 -8 L-24 -26 Q-24 -34 -17 -34 Q-11 -34 -11 -26 L-10 -32 Q-9 -41 -3 -41 Q3 -41 3 -32 L4 -27 Q5 -35 11 -35 Q17 -35 16 -26 L15 -10 Q26 -14 29 -4 Q31 5 23 13 Q14 36 -6 38 Q-22 39 -26 34Z" fill="#d99e63"/><path d="M-20 12 Q-6 20 12 12" stroke="#c08a4e" stroke-width="2.4" fill="none"/></g>`}
function kaabaShape(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-46 -58 L46 -58 L54 44 L-54 44Z" fill="#2e2a26"/><path d="M-46 -58 L46 -58 L48 -38 L-48 -38Z" fill="#3a352f"/><rect x="-47" y="-34" width="95" height="9" fill="#d9a83c"/><path d="M-47 -29 h95" stroke="#f5cf6a" stroke-width="2"/><rect x="22" y="-6" width="13" height="34" rx="2" fill="#d9a83c"/><path d="M-54 44 h108" stroke="#8a7a68" stroke-width="4"/></g>`}
function waveBand(y,c,op){return `<path d="M0 ${y} Q50 ${y-13} 100 ${y} T200 ${y} T300 ${y} T400 ${y} V300 H0Z" fill="${c}" opacity="${op}"/>`}
function scene(inner,skyTop,skyBot,id){return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" role="img"><defs><linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skyTop}"/><stop offset="1" stop-color="${skyBot}"/></linearGradient></defs><rect width="400" height="300" fill="url(#sky-${id})"/>${inner}</svg>`}
/* ---- batch-2 scene helpers ---- */
function star5(x,y,r,c,delay){return `<g class="anim-spark" ${delay?`style="animation-delay:${delay}s"`:''}><path d="M${x} ${y-r} L${x+r*.24} ${y-r*.3} L${x+r} ${y-r*.08} L${x+r*.4} ${y+r*.2} L${x+r*.62} ${y+r*.82} L${x} ${y+r*.44} L${x-r*.62} ${y+r*.82} L${x-r*.4} ${y+r*.2} L${x-r} ${y-r*.08} L${x-r*.24} ${y-r*.3}Z" fill="${c||'#ffe9a8'}"/></g>`}
function moon(x,y,r){return `<g><circle class="anim-glow" cx="${x}" cy="${y}" r="${r+12}" fill="#fff7dd" opacity=".3"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fdf3d3"/><circle cx="${x-r*.34}" cy="${y-r*.18}" r="${r*.15}" fill="#eadfc6"/><circle cx="${x+r*.28}" cy="${y+r*.32}" r="${r*.11}" fill="#eadfc6"/></g>`}
function ark(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-80 28 Q0 52 80 28 L64 64 Q0 82 -64 64Z" fill="#8a5a24"/><path d="M-80 28 Q0 52 80 28" stroke="#6e4517" stroke-width="5" fill="none"/><path d="M-72 42 Q0 62 72 42 M-68 54 Q0 72 68 54" stroke="#6e4517" stroke-width="3" fill="none" opacity=".55"/><rect x="-47" y="-18" width="94" height="47" rx="4" fill="#a5712e"/><path d="M-58 -16 L0 -46 L58 -16Z" fill="#7c4a1e"/><rect x="-31" y="-4" width="16" height="25" rx="8" fill="#5b3a1a"/><rect x="15" y="-4" width="16" height="25" rx="8" fill="#5b3a1a"/><rect x="-8" y="-30" width="16" height="18" rx="3" fill="#c98a3a"/></g>`}
function nestB(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-36 4 Q0 26 36 4 Q32 24 0 27 Q-32 24 -36 4Z" fill="#8a5a24"/><path d="M-31 9 Q0 26 31 9 M-25 15 Q0 28 25 15" stroke="#6e4517" stroke-width="2.6" fill="none"/><path d="M-22 0 q7 -7 14 0 M-5 -2 q7 -7 14 0 M12 0 q7 -7 14 0" stroke="#c98a3a" stroke-width="2.4" fill="none"/></g>`}
/* woman from behind (batch 3): long dress + head-covering scarf — we see
   only her back; no face, no hair, ever. Same rule as man(). */
function woman(x,y,s){const dress='#7a6a9a',scarf='#e8dcc0';return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-17 30 Q-24 84 -27 118 L27 118 Q24 84 17 30 Q0 20 -17 30Z" fill="${dress}"/><path d="M-16 52 Q-30 72 -26 94" stroke="${dress}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M16 52 Q30 72 26 94" stroke="${dress}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="0" cy="12" r="17" fill="${scarf}"/><path d="M-17 10 a17 17 0 0 1 34 0 l3 26 q-20 9 -40 0Z" fill="${scarf}"/></g>`}
/* ---- batch-4 scene helpers ---- */
/* the wise owl: perched on a branch, big round eyes, ear tufts. An animal
   character — drawn with eyes like the other birds, never a human face. */
function owl(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-46 34 Q0 44 46 34" stroke="#7a4a21" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M-30 36 l-6 10 M30 36 l6 10" stroke="#7a4a21" stroke-width="4" stroke-linecap="round"/>
  <g class="anim-sway"><ellipse cx="0" cy="0" rx="26" ry="32" fill="#8a6a4a"/>
  <ellipse cx="0" cy="8" rx="17" ry="20" fill="#e8dcc0"/>
  <path d="M-26 -18 q-6 -16 2 -24 q4 10 2 16 M26 -18 q6 -16 -2 -24 q-4 10 -2 16" fill="#8a6a4a"/>
  <circle cx="0" cy="-14" r="19" fill="#8a6a4a"/>
  <g class="anim-blink"><circle cx="-8" cy="-16" r="5" fill="#fff"/><circle cx="8" cy="-16" r="5" fill="#fff"/><circle cx="-8" cy="-16" r="2.4" fill="#33241a"/><circle cx="8" cy="-16" r="2.4" fill="#33241a"/></g>
  <path d="M0 -10 L-4 -2 L4 -2Z" fill="#f5a623"/>
  <path d="M-24 -2 q-8 14 -2 26 M24 -2 q8 14 2 26" stroke="#6e4517" stroke-width="4" fill="none" opacity=".6"/>
  <path d="M-14 28 l-3 8 M-4 30 l-1 8 M6 30 l1 8 M14 28 l3 8" stroke="#f5a623" stroke-width="3.4" stroke-linecap="round"/></g></g>`}
/* a small child seen from behind: hair, shirt/dress, legs. No face, ever.
   girl=true gives a dress + small head-scarf (Layan); else shirt + trousers (Zain). */
function child(x,y,s,shirt,girl){const hair='#4a3220';return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-8 62 L-10 84 M8 62 L10 84" stroke="#5b4632" stroke-width="6" stroke-linecap="round"/>
  ${girl?`<path d="M-14 22 Q-19 56 -21 84 L21 84 Q19 56 14 22 Q0 14 -14 22Z" fill="${shirt}"/><path d="M-13 38 Q-24 52 -21 68" stroke="${shirt}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M13 38 Q24 52 21 68" stroke="${shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>`
  :`<path d="M-15 24 Q-17 52 -15 64 L15 64 Q17 52 15 24 Q0 16 -15 24Z" fill="${shirt}"/><path d="M-14 36 Q-26 50 -22 66" stroke="${shirt}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M14 36 Q26 50 22 66" stroke="${shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>`}
  <circle cx="0" cy="8" r="13" fill="#d99e63"/>
  <path d="M-13 6 a13 13 0 0 1 26 0 l0 5 q-13 6 -26 0Z" fill="${hair}"/>
  ${girl?`<path d="M-13 4 a13 13 0 0 1 26 0 l2 18 q-15 6 -30 0Z" fill="#ef7d9b"/>`:''}</g>`}
const ART={
cover(){return scene(`${sun(322,58,30)}${cloud(80,52,.9)}${cloud(215,34,.6)}${hills('#cde6a5','#a9d18a')}${well(300,150,.92)}${dog(96,196,.95)}${bird(140,70,1)}`,'#aee3ff','#fdf3d3','cover')},
road(){return scene(`${sun(66,60,34)}${cloud(300,44,.7)}${hills('#e8d9a0','#d9bd7f')}<path d="M168 300 Q205 235 196 190 T212 128" stroke="#cbb27f" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M168 300 Q205 235 196 190 T212 128" stroke="#e6d3a3" stroke-width="20" fill="none" stroke-linecap="round"/>${man(196,120,.62,'walk')}<path class="anim-spark" d="M60 150 q6 -14 0 -26 M96 168 q6 -14 0 -26" stroke="#f5a623" stroke-width="4" fill="none" stroke-linecap="round"/>`,'#ffe3a1','#fdf3d3','road')},
thirst(){return scene(`${sun(330,56,36)}${cloud(90,40,.55)}${hills('#ecd9a3','#dec188')}<path d="M30 262 l36 -8 M90 276 l40 -6 M250 268 l38 -8 M320 280 l34 -6" stroke="#b98d4f" stroke-width="4" stroke-linecap="round"/><ellipse cx="212" cy="238" rx="46" ry="12" fill="#a8a29e"/>${man(212,128,1,'sit')}<g transform="translate(292,196)"><path d="M0 8 q26 -12 34 8 q6 20 -10 30 q-22 10 -32 -6 q-8 -20 8 -32Z" fill="#8a5a24"/><rect x="26" y="-2" width="10" height="14" rx="4" fill="#6e4517"/></g>`,'#ffe9b0','#fdf3d3','thirst')},
well(){return scene(`${sun(56,50,28)}${cloud(310,46,.8)}${hills('#cde6a5','#a9d18a')}${well(215,132,1.15)}${man(96,128,.95,'stand')}${bird(300,84,1)}<circle class="anim-spark" cx="238" cy="212" r="4" fill="#7ec3ee"/><circle class="anim-spark" cx="262" cy="196" r="3" fill="#7ec3ee" style="animation-delay:.8s"/>`,'#aee3ff','#fdf3d3','well')},
dog(){return scene(`${sun(352,48,28)}${cloud(80,42,.7)}${hills('#ecd9a3','#dec188')}<g opacity=".55">${well(66,120,.62)}</g><path d="M120 268 l40 -8 M220 278 l42 -6 M300 264 l36 -8" stroke="#b98d4f" stroke-width="4" stroke-linecap="round"/>${dog(212,168,1.5)}`,'#ffe9b0','#fdf3d3','dog')},
thought(){return scene(`${sun(52,52,26)}${cloud(320,40,.65)}${hills('#cde6a5','#a9d18a')}${man(108,132,1,'stand')}${dog(316,196,.9)}<g class="anim-bob"><ellipse cx="212" cy="84" rx="66" ry="42" fill="#ffffff" opacity=".95"/><circle cx="160" cy="116" r="10" fill="#fff" opacity=".95"/><circle cx="142" cy="130" r="6" fill="#fff" opacity=".95"/><path d="M212 52 q16 20 16 32 a16 16 0 1 1 -32 0 q0 -12 16 -32Z" fill="#3f8fbf"/><ellipse cx="206" cy="82" rx="5" ry="3" fill="#bde6ff"/></g>`,'#aee3ff','#fdf3d3','thought')},
shoe(){return scene(`${cloud(84,44,.7)}${cloud(300,34,.55)}${hills('#cde6a5','#a9d18a')}${well(120,124,1.02)}${man(268,140,.92,'kneel')}<g transform="translate(316,196) rotate(24)"><path d="M-6 0 h34 q12 2 12 12 l0 6 H-6 Z" fill="#7c4a1e"/><path d="M-6 0 h10 v-12 h14 v12" fill="#7c4a1e"/></g><path d="M330 214 q2 12 -2 22" stroke="#3f8fbf" stroke-width="5" fill="none" stroke-linecap="round" class="anim-spark"/><ellipse cx="326" cy="242" rx="26" ry="7" fill="#3f8fbf" opacity=".8"/><ellipse class="anim-spark" cx="318" cy="240" rx="9" ry="2.6" fill="#bde6ff"/>`,'#aee3ff','#fdf3d3','shoe')},
drink(){return scene(`${sun(60,52,28)}${cloud(310,42,.75)}${hills('#cde6a5','#a9d18a')}${man(92,138,.9,'kneel')}${dog(238,182,1.25,true)}<g transform="translate(196,238) rotate(10)"><path d="M-6 0 h32 q12 2 12 11 l0 6 H-6 Z" fill="#7c4a1e"/><path d="M-6 0 h9 v-11 h13 v11" fill="#7c4a1e"/><ellipse cx="14" cy="1" rx="15" ry="4" fill="#3f8fbf"/></g><path class="anim-heart" d="M286 128 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/><path class="anim-heart" style="animation-delay:1.6s" d="M318 148 c-3 -6 -13 -6 -13 2 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -8 -10 -8 -13 -2Z" fill="#f5a3ba"/>`,'#aee3ff','#fdf3d3','drink')},
sky(){return scene(`${hills('#7d9b76','#5d7d5a')}<path d="M352 36 a30 30 0 1 0 14 54 a24 24 0 1 1 -14 -54Z" fill="#ffe9a8"/><circle class="anim-spark" cx="60" cy="52" r="3" fill="#fff"/><circle class="anim-spark" cx="130" cy="30" r="2.4" fill="#fff" style="animation-delay:.7s"/><circle class="anim-spark" cx="238" cy="58" r="2.8" fill="#fff" style="animation-delay:1.3s"/><circle class="anim-spark" cx="310" cy="110" r="2.2" fill="#fff" style="animation-delay:.4s"/><g opacity=".92">${well(96,168,.8)}</g>${dog(268,208,.9,true)}`,'#8fb7e8','#f7d9b0','sky')},
ant_valley(){return scene(`${sun(60,54,28)}${cloud(300,40,.8)}${cloud(150,66,.55)}${hills('#cde6a5','#a9d18a')}<path d="M40 300 Q150 240 210 208 T330 150" stroke="#d9bd7f" stroke-width="17" fill="none" stroke-linecap="round"/><g opacity=".8"><path d="M292 128 l10 -18 10 18Z" fill="#b5441d"/><path d="M322 138 l8 -14 8 14Z" fill="#c96f2e"/><path d="M302 110 v-14 M332 124 v-11" stroke="#7a4a1b" stroke-width="2.4"/><path d="M302 96 l12 4 -12 4Z" fill="#3f8fbf"/><path d="M332 113 l10 3 -10 3Z" fill="#e2701d"/></g><g><path d="M60 262 q14 -20 30 0 q-15 7 -30 0Z" fill="#b98d4f"/><circle cx="76" cy="252" r="4.4" fill="#5b3a1a"/><path d="M318 252 q12 -17 26 0 q-13 6 -26 0Z" fill="#b98d4f"/><circle cx="332" cy="243" r="3.8" fill="#5b3a1a"/><path d="M150 282 q11 -15 23 0 q-12 5 -23 0Z" fill="#c49a5c"/><circle cx="162" cy="274" r="3.2" fill="#5b3a1a"/></g><g class="anim-flow">${ant(96,246,1,true)}${ant(126,252,1)}${ant(156,246,1,true)}${ant(186,252,1)}${ant(216,246,1,true)}${ant(246,252,1)}</g>${leafP(320,120,.9)}${leafP(90,90,.7,'#a9d18a')}${sparks([[200,120,2.6],[250,90,2.2,'#fff',.8],[120,160,2.4,'#fff',1.4]])}`,'#aee3ff','#fdf3d3','ant_valley')},
ant_call(){return scene(`${sun(348,50,26)}${cloud(80,40,.6)}${hills('#cde6a5','#a9d18a')}<path d="M-10 268 Q200 236 410 262 V300 H-10Z" fill="#e6d3a3"/><path d="M96 258 q26 -34 56 0 q-28 11 -56 0Z" fill="#b98d4f"/><circle cx="126" cy="240" r="7" fill="#5b3a1a"/><path d="M268 266 q20 -26 44 0 q-22 9 -44 0Z" fill="#c49a5c"/><circle cx="291" cy="252" r="5.4" fill="#5b3a1a"/><ellipse cx="196" cy="238" rx="30" ry="10" fill="#a8a29e"/><g transform="translate(196,196) scale(2.6)"><path d="M-6 6 l-5 7 M0 7 v8 M6 6 l5 7" stroke="#5b3a1a" stroke-width="1.7" stroke-linecap="round"/><ellipse cx="8" cy="2" rx="7" ry="5.4" fill="#7a4a21"/><ellipse cx="0" cy="1" rx="4.6" ry="4" fill="#8a5a24"/><circle cx="-7" cy="-1" r="3.6" fill="#7a4a21"/><g class="anim-sway"><path d="M-9 -4 q-4 -6 -8 -7 M-6 -4 q-1 -7 2 -11" stroke="#5b3a1a" stroke-width="1.4" fill="none" stroke-linecap="round"/></g><path class="anim-flap" d="M-4 -2 q-10 -8 -8 -16" stroke="#7a4a21" stroke-width="2" fill="none" stroke-linecap="round"/></g>${ant(120,246,1.5)}${ant(150,254,1.5,true)}${ant(286,252,1.5)}${ant(316,258,1.5,true)}<path d="M60 120 q40 -34 84 -30 q-16 26 -48 30 q-24 2 -36 0Z" fill="#7fbf5f" opacity=".85"/>${sparks([[250,140,2.6],[90,180,2.2,'#fff',.7],[320,190,2.4,'#fff',1.2]])}`,'#aee3ff','#fdf3d3','ant_call')},
army_march(){return scene(`${sun(64,52,29)}${cloud(306,42,.7)}${hills('#e8d9a0','#d9bd7f')}<path d="M150 274 Q185 226 195 188 T215 118" stroke="#cbb27f" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M150 274 Q185 226 195 188 T215 118" stroke="#e0cda0" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M92 158 v-54 M316 166 v-50" stroke="#7a4a1b" stroke-width="3.4"/><path d="M92 104 l27 7 -27 7Z" fill="#b5441d"/><path d="M316 116 l25 6 -25 6Z" fill="#3f8fbf"/><ellipse cx="176" cy="238" rx="30" ry="6" fill="#d9c8a8" opacity=".55"/><ellipse cx="222" cy="196" rx="24" ry="5" fill="#d9c8a8" opacity=".5"/>${man(208,86,.55,'walk')}${soldier(180,124,.38,'#5b7a99')}${soldier(234,120,.38,'#7a6a9a')}${soldier(158,162,.5,'#4e7a6a')}${soldier(214,156,.5,'#5b7a99')}${soldier(264,164,.48,'#7a6a9a')}${soldier(130,214,.66,'#7a6a9a')}${soldier(196,206,.66,'#4e7a6a')}${soldier(260,216,.64,'#5b7a99')}<path d="M52 268 q11 -15 23 0 q-12 5 -23 0Z" fill="#b98d4f"/><circle cx="64" cy="260" r="3.2" fill="#5b3a1a"/>${ant(96,272,.85)}${ant(330,262,.85,true)}${sparks([[120,120,2.2],[300,110,2,'#fff',.9]])}`,'#ffe3a1','#fdf3d3','army_march')},
ants_home(){return scene(`${sun(58,52,28)}${cloud(308,40,.75)}${cloud(140,64,.5)}${hills('#cde6a5','#a9d18a')}<path d="M0 226 Q200 210 400 224 V300 H0Z" fill="#e6d3a3"/><path d="M40 246 Q110 232 168 240 M232 244 Q300 230 356 240" stroke="#cbb27f" stroke-width="3.4" stroke-dasharray="7 6" fill="none"/><path d="M58 244 q30 -22 60 0 q-30 10 -60 0Z" fill="#b98d4f"/><ellipse cx="88" cy="238" rx="13" ry="6" fill="#4a3a2c"/><path d="M172 256 q34 -26 68 0 q-34 12 -68 0Z" fill="#b98d4f"/><ellipse cx="206" cy="249" rx="16" ry="7.4" fill="#4a3a2c"/><path d="M292 242 q26 -20 52 0 q-26 9 -52 0Z" fill="#c49a5c"/><ellipse cx="318" cy="236" rx="11" ry="5.4" fill="#4a3a2c"/><g transform="translate(52,228) rotate(24)">${ant(0,0,1.05)}</g><g transform="translate(96,222) rotate(14)">${ant(0,0,1.05,true)}</g><g transform="translate(140,232) rotate(10)">${ant(0,0,1.05)}</g><g transform="translate(262,228) rotate(-16)">${ant(0,0,1.05,true)}</g><g transform="translate(300,222) rotate(-8)">${ant(0,0,1.05)}</g><g transform="translate(150,206) scale(1.7)"><path d="M-6 6 l-5 7 M0 7 v8 M6 6 l5 7" stroke="#5b3a1a" stroke-width="1.7" stroke-linecap="round"/><ellipse cx="8" cy="2" rx="7" ry="5.4" fill="#7a4a21"/><ellipse cx="0" cy="1" rx="4.6" ry="4" fill="#8a5a24"/><circle cx="-7" cy="-1" r="3.6" fill="#7a4a21"/><g class="anim-sway"><path d="M-9 -4 q-4 -6 -8 -7 M-6 -4 q-1 -7 2 -11" stroke="#5b3a1a" stroke-width="1.4" fill="none" stroke-linecap="round"/></g></g>${ant(238,262,1)}${ant(356,256,.95)}<path d="M36 218 q3 -13 -1 -22 M368 214 q-3 -12 1 -20" stroke="#4e9b47" stroke-width="4" fill="none" stroke-linecap="round"/>${sparks([[120,150,2.4],[280,140,2.2,'#fff',.8],[200,110,2.4,'#fff',1.3]])}`,'#aee3ff','#fdf3d3','ants_home')},
prophet_back_valley(){return scene(`${sun(70,52,30)}${cloud(310,42,.75)}${cloud(170,80,.5)}<path d="M0 190 Q120 150 240 178 T400 168 V300 H0Z" fill="#d9e8b0"/><path d="M0 236 Q140 200 260 228 T400 220 V300 H0Z" fill="#bcd894"/><path d="M120 300 Q190 252 226 232" stroke="#d9bd7f" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M52 262 q11 -15 23 0 q-12 5 -23 0Z" fill="#b98d4f"/><circle cx="64" cy="254" r="3.2" fill="#5b3a1a"/><path d="M300 246 q10 -13 20 0 q-10 5 -20 0Z" fill="#b98d4f"/><circle cx="310" cy="239" r="2.8" fill="#5b3a1a"/>${ant(120,262,0.9,true)}${ant(142,267,0.9)}${ant(255,252,0.9)}${man(200,108,1.02,'stand')}`,'#aee3ff','#fdf3d3','prophet_back_valley')},
birds_check(){return scene(`${sun(56,50,27)}${cloud(320,38,.6)}${hills('#cde6a5','#a9d18a')}<path d="M286 300 Q282 190 296 108" stroke="#8a5a24" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M294 150 Q240 128 196 134 M296 118 Q340 96 372 100" stroke="#8a5a24" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="300" cy="76" rx="86" ry="46" fill="#6db45e"/><ellipse cx="238" cy="96" rx="46" ry="28" fill="#7fbf5f"/><ellipse cx="356" cy="98" rx="42" ry="26" fill="#5da352"/>${smallBird(238,128,1,'#e2701d')}${smallBird(330,92,0.9,'#3f8fbf',1.2)}${smallBird(282,66,0.85,'#ef7d9b',2.1)}${smallBird(196,130,0.8,'#f5cf6a',.6)}${leafP(150,140,.8)}${leafP(250,180,.65,'#a9d18a')}${man(108,138,.85,'stand')}`,'#aee3ff','#fdf3d3','birds_check')},
hoopoe_return(){return scene(`${sun(64,54,28)}${cloud(316,40,.65)}${hills('#e8d9a0','#d9bd7f')}<g opacity=".92"><path d="M238 218 h124 l-8 -14 h-108Z" fill="#caa25e"/><path d="M252 204 h96 l-6 -13 h-84Z" fill="#dcc084"/><path d="M266 191 h68 l-4 -12 h-60Z" fill="#caa25e"/><rect x="293" y="140" width="14" height="40" fill="#a5672a"/><path d="M262 140 h76 l-10 -20 h-56Z" fill="#b5441d"/><circle cx="300" cy="128" r="5" fill="#f5cf6a" class="anim-glow"/></g>${hoopoe(128,168,1.55)}${sparks([[210,120,2.6],[90,90,2.2,'#fff',.9],[340,180,2.4,'#fff',1.5]])}`,'#ffe3a1','#fdf3d3','hoopoe_return')},
letter_flight(){return scene(`${cloud(70,44,.8)}${cloud(320,60,.6)}${cloud(190,30,.5)}<path d="M0 226 L70 168 L140 222 L215 158 L290 218 L355 172 L400 210 V300 H0Z" fill="#9db8cc"/><path d="M0 262 Q200 238 400 258 V300 H0Z" fill="#3f8fbf"/>${waveBand(268,'#7ec3ee',.5)}${sparks([[80,252,2.6,'#bde6ff'],[210,246,2.2,'#bde6ff',.7],[330,254,2.6,'#bde6ff',1.3]])}<g class="anim-bob">${hoopoe(196,108,1.3,true)}</g>${bird(90,150,1)}${bird(310,120,0.8)}`,'#aee3ff','#e8f6ff','letter_flight')},
ship_sea(){return scene(`${sun(66,56,30)}${cloud(306,42,.75)}<path d="M0 196 Q90 178 190 190 T400 186 V300 H0Z" fill="#7ec3ee"/><path d="M0 226 Q110 208 230 222 T400 218 V300 H0Z" fill="#3f8fbf"/><g opacity=".75"><path d="M286 190 v-16 M306 190 v-20 M326 190 v-15" stroke="#8a5a24" stroke-width="3"/>${palm(352,196,.42)}<path d="M276 190 h64" stroke="#d9bd7f" stroke-width="5"/></g><g class="anim-bob"><path d="M118 218 q60 16 124 0 l-14 30 q-48 10 -96 0Z" fill="#8a5a24"/><path d="M118 218 q60 16 124 0" stroke="#6e4517" stroke-width="4" fill="none"/><line x1="180" y1="214" x2="180" y2="118" stroke="#6e4517" stroke-width="5"/><path d="M180 122 Q226 156 182 200 Q214 158 180 122Z" fill="#fff7dd"/><path d="M176 138 Q140 164 174 198 Q148 166 176 138Z" fill="#f3e2b8"/></g>${sparks([[90,232,2.6,'#bde6ff'],[270,240,2.2,'#bde6ff',.8],[330,226,2.4,'#bde6ff',1.4]])}${bird(120,84,1)}${bird(250,64,.8)}`,'#aee3ff','#fdf3d3','ship_sea')},
sea_gentle_storm(){return scene(`${cloud(110,52,1.1)}${cloud(300,36,.9)}<g stroke="#bcd6ea" stroke-width="3" stroke-linecap="round" opacity=".8"><path class="anim-rain" d="M70 96 l-8 18 M130 84 l-8 18 M330 90 l-8 18 M370 110 l-8 18"/></g><path d="M0 200 Q90 182 190 194 T400 190 V300 H0Z" fill="#6aa8d8"/><path d="M0 232 Q110 212 230 228 T400 224 V300 H0Z" fill="#35709f"/><g class="anim-bob" style="animation-duration:2.2s"><path d="M150 210 q44 12 90 0 l-10 22 q-36 8 -70 0Z" fill="#8a5a24"/><line x1="196" y1="206" x2="196" y2="128" stroke="#6e4517" stroke-width="4.4"/><path d="M196 132 Q230 160 198 192 Q222 160 196 132Z" fill="#fdf3d3"/></g><path d="M40 252 q16 -18 34 -4 q-16 10 -34 4Z M300 262 q16 -18 34 -4 q-16 10 -34 4Z" fill="#e8f6ff" opacity=".85"/>${sparks([[120,246,2.6,'#bde6ff'],[250,256,2.2,'#bde6ff',.9]])}`,'#b9cfe0','#dfeaf2','sea_gentle_storm')},
great_fish(){return scene(`<g class="anim-glow"><path d="M60 0 L118 150 L150 150 L110 0Z" fill="#dff3ff" opacity=".35"/><path d="M210 0 L252 150 L276 150 L244 0Z" fill="#dff3ff" opacity=".28"/></g><path d="M0 262 Q120 244 240 256 T400 250 V300 H0Z" fill="#c9b083"/><path d="M36 268 q4 -26 -4 -40 M366 270 q-4 -24 4 -38" stroke="#4e9b47" stroke-width="6" fill="none" stroke-linecap="round" class="anim-sway"/><g class="anim-swim" style="animation-duration:8s"><path d="M52 148 Q110 84 218 88 Q306 92 344 138 L366 108 Q372 150 362 196 L340 158 Q290 210 200 208 Q104 204 52 148Z" fill="#2c5d84"/><path d="M52 148 Q104 204 200 208 Q290 210 340 158 L348 172 Q292 224 196 220 Q96 216 44 156Z" fill="#35709f"/><circle class="anim-glow" cx="196" cy="150" r="21" fill="#ffcf4d" opacity=".55"/><circle cx="92" cy="128" r="4.4" fill="#dff3ff"/><path d="M60 168 q30 12 60 4" stroke="#dff3ff" stroke-width="3" fill="none" opacity=".6"/></g><g fill="#7ec3ee"><path class="anim-swim" d="M292 226 q10 -7 20 0 q-10 7 -20 0Z"/><path class="anim-swim" style="animation-delay:1s" d="M318 238 q9 -6 18 0 q-9 6 -18 0Z"/><path class="anim-swim" style="animation-delay:2s" d="M272 240 q8 -6 16 0 q-8 6 -16 0Z"/></g><circle class="anim-bub" cx="150" cy="120" r="4" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:1.2s" cx="238" cy="110" r="3" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:2.1s" cx="196" cy="96" r="2.4" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:.6s" cx="120" cy="140" r="2.6" fill="#bde6ff"/>`,'#7ec3ee','#1d4e6e','great_fish')},
shore_gourd(){return scene(`${sun(70,64,30)}${cloud(310,46,.7)}<path d="M0 208 Q120 192 240 202 T400 198 V300 H0Z" fill="#7ec3ee"/><path d="M0 238 Q140 224 400 234 V300 H0Z" fill="#f0dcab"/><path d="M0 240 q30 -8 58 0 M110 250 q30 -8 58 0 M250 244 q30 -8 58 0" stroke="#fff" stroke-width="3.4" fill="none" opacity=".8"/><path d="M236 244 V168 M300 244 V168 M236 176 h64" stroke="#8a5a24" stroke-width="6" stroke-linecap="round"/><g class="anim-sway"><path d="M268 168 q-44 -26 -66 -6 q26 22 66 6Z M268 168 q0 -34 26 -44 q10 28 -26 44Z M268 168 q40 -22 58 2 q-28 18 -58 -2Z" fill="#4e9b47"/></g><ellipse cx="252" cy="196" rx="11" ry="15" fill="#a9c46a"/><ellipse cx="288" cy="204" rx="9" ry="12" fill="#bcd47e"/><path d="M96 252 h84 l-8 14 h-68Z" fill="#b5441d"/><path d="M112 238 q10 -8 20 0 q-4 10 -10 12 q-6 -2 -10 -12Z" fill="#a5712e"/>${palm(52,238,.62)}${sparks([[150,222,2.6,'#bde6ff'],[330,226,2.2,'#bde6ff',1]])}`,'#ffd9a0','#fdf3d3','shore_gourd')},
kaaba(){return scene(`<circle class="anim-glow" cx="200" cy="150" r="86" fill="#ffe9a8" opacity=".5"/><path d="M0 300 V120 L60 84 L104 138 V300Z" fill="#c9a877"/><path d="M400 300 V108 L338 78 L292 140 V300Z" fill="#bb9868"/><path d="M0 300 Q200 262 400 300Z" fill="#e8d9a0"/>${kaabaShape(200,168,1.25)}${bird(96,74,1)}${bird(300,60,.8)}<g opacity=".85"><path d="M66 252 l7 -13 7 13Z" fill="#fff7dd"/><path d="M330 258 l7 -13 7 13Z" fill="#fff7dd"/></g>${sparks([[130,110,2.6],[268,96,2.2,'#fff',.8],[200,66,2.8,'#fff',1.3]])}`,'#ffd9a0','#fdf3d3','kaaba')},
elephants_distant(){return scene(`${sun(330,52,30)}${cloud(90,44,.7)}${hills('#e8d9a0','#d9bd7f')}<path d="M330 226 v-52 M330 196 q-24 -6 -34 -22 M330 192 q22 -10 26 -28" stroke="#8a5a24" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="330" cy="158" rx="30" ry="13" fill="#6db45e"/>${elephant(120,196,.72)}${elephant(238,182,.58)}${elephant(322,206,.5)}${bird(70,90,1)}${bird(180,70,.8)}${sparks([[60,220,2.4,'#ffe9a8'],[210,236,2.2,'#ffe9a8',.9],[350,240,2.4,'#ffe9a8',1.6]])}`,'#ffe3a1','#fdf3d3','elephants_distant')},
birds_flock(){return scene(`${sun(200,58,32)}${cloud(70,110,.7)}${cloud(330,130,.6)}${hills('#a9d18a','#8fbc74')}${bird(60,70,1.1)}${bird(120,50,.9)}${bird(180,84,1.2)}${bird(250,56,1)}${bird(310,80,.9)}${bird(90,120,.8)}${bird(230,116,1.1)}${bird(340,140,.85)}${bird(150,150,.75)}${bird(280,160,.7)}<g class="anim-bob">${smallBird(120,190,.9,'#5b7a99')}</g><g class="anim-bob" style="animation-delay:1.4s">${smallBird(286,196,.85,'#7a5b99')}</g>`,'#aee3ff','#fdf3d3','birds_flock')},
cave_mouth(){return scene(`${sun(60,52,28)}${cloud(316,42,.7)}<path d="M30 300 L96 84 Q200 40 304 84 L370 300Z" fill="#b09a7d"/><path d="M30 300 L96 84 Q150 58 200 54 L200 300Z" fill="#c2ab8a"/><path d="M148 300 V196 Q148 138 200 138 Q252 138 252 196 V300Z" fill="#4a3a2c"/><path d="M162 300 V204 Q162 154 200 154 Q238 154 238 204 V300Z" fill="#5d4a38"/><ellipse cx="200" cy="298" rx="52" ry="8" fill="#8a7a68"/><path d="M120 300 Q170 268 196 252" stroke="#d9bd7f" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="92" cy="238" r="11" fill="#9c8d7d"/><circle cx="316" cy="252" r="14" fill="#9c8d7d"/><path d="M66 262 q4 -18 -2 -30 M340 268 q-4 -16 2 -28" stroke="#4e9b47" stroke-width="5" fill="none" stroke-linecap="round"/>${bird(320,90,1)}`,'#aee3ff','#fdf3d3','cave_mouth')},
cave_sleep(){return scene(`<path d="M-10 300 V60 Q200 -10 410 60 V300Z" fill="#4e4034"/><path d="M-10 300 V110 Q200 40 410 110 V300Z" fill="#5d4a38"/><polygon class="anim-glow" points="330,60 372,60 330,300 236,300" fill="#ffe9a8" opacity=".3"/><ellipse cx="200" cy="292" rx="190" ry="14" fill="#33291f"/>${sleeper(108,238,1.05,'#7a6a9a',true)}${sleeper(196,252,1.05,'#5d7d8a')}${sleeper(282,240,1.05,'#8a6a4a',true)}${dog(352,196,.62)}${sparks([[320,120,2.2,'#ffe9a8'],[292,170,1.8,'#ffe9a8',1.1],[348,96,2,'#ffe9a8',1.8]])}`,'#4e4034','#33291f','cave_sleep')},
city_changed(){return scene(`${sun(70,56,30)}${cloud(316,44,.7)}${hills('#e8d9a0','#d9bd7f')}<g><rect x="36" y="176" width="52" height="62" fill="#e6d3a3"/><path d="M36 176 a26 20 0 0 1 52 0Z" fill="#caa25e"/><rect x="96" y="188" width="44" height="50" fill="#dcc084"/><path d="M96 188 a22 16 0 0 1 44 0Z" fill="#b98d4f"/><rect x="252" y="182" width="48" height="56" fill="#e6d3a3"/><path d="M252 182 a24 18 0 0 1 48 0Z" fill="#caa25e"/><rect x="308" y="192" width="40" height="46" fill="#dcc084"/><rect x="168" y="120" width="17" height="118" fill="#d9c28e"/><path d="M168 120 a8.5 12 0 0 1 17 0Z" fill="#b98d4f"/><rect x="163" y="142" width="27" height="10" rx="4" fill="#caa25e"/><rect x="56" y="200" width="12" height="18" rx="6" fill="#8a5a24"/><rect x="272" y="206" width="12" height="18" rx="6" fill="#8a5a24"/></g><path d="M0 262 Q200 246 400 262 V300 H0Z" fill="#d9bd7f"/>${palm(150,238,.55)}${palm(238,240,.5)}${bird(120,90,1)}${bird(280,76,.85)}`,'#aee3ff','#fdf3d3','city_changed')},
mustard_seed(){return scene(`${cloud(80,44,.6)}${cloud(316,36,.55)}${hills('#cde6a5','#a9d18a')}<circle class="anim-glow" cx="200" cy="168" r="56" fill="#ffe9a8" opacity=".5"/>${palmHand(200,196,1.5)}<circle class="anim-glow" cx="200" cy="156" r="17" fill="none" stroke="#f5a623" stroke-width="2.6"/><circle cx="200" cy="156" r="10" fill="#8a5a24"/><circle cx="196" cy="152" r="3.4" fill="#c98a3a"/><g transform="translate(268,208)"><path d="M0 44 Q2 14 -8 -6" stroke="#4e9b47" stroke-width="4" fill="none"/><path d="M-8 -6 q-16 -4 -20 -18 q16 -2 20 18Z M-6 -10 q2 -16 14 -20 q4 14 -14 20Z" fill="#7fbf5f"/><circle cx="-2" cy="16" r="3.4" fill="#8a5a24"/><circle cx="4" cy="26" r="3" fill="#8a5a24"/></g>${sparks([[160,120,3],[244,108,2.6,'#fff',.8],[200,84,2.8,'#fff',1.4],[128,168,2.2,'#fff',.5]])}${leafP(96,150,.8)}`,'#d9f0c0','#fdf3d3','mustard_seed')},
luqman_teach(){return scene(`${sun(58,50,27)}${cloud(318,40,.65)}${hills('#cde6a5','#a9d18a')}<path d="M120 300 Q126 190 116 104" stroke="#8a5a24" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M118 150 Q170 128 214 134 M117 118 Q74 100 40 106" stroke="#8a5a24" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="118" cy="72" rx="92" ry="44" fill="#6db45e"/><ellipse cx="52" cy="92" rx="44" ry="26" fill="#7fbf5f"/><ellipse cx="182" cy="94" rx="46" ry="27" fill="#5da352"/>${smallBird(168,128,.85,'#e2701d',.5)}${man(168,158,.92,'sit')}${man(248,182,.55,'sit')}${leafP(90,170,.75)}${leafP(300,150,.65,'#a9d18a')}<ellipse cx="205" cy="272" rx="120" ry="12" fill="#8fbc74" opacity=".65"/>`,'#aee3ff','#fdf3d3','luqman_teach')},
donkey_calm(){return scene(`${sun(66,54,30)}${cloud(310,42,.7)}${hills('#a9d18a','#8fbc74')}<path d="M30 236 h340" stroke="#d9c28e" stroke-width="5" stroke-linecap="round"/><path d="M60 236 v-22 M140 236 v-22 M330 236 v-22" stroke="#b98d4f" stroke-width="6" stroke-linecap="round"/>${donkey(196,168,1.25)}<g fill="#ef7d9b"><circle cx="80" cy="252" r="4"/><circle cx="120" cy="264" r="3.4"/><circle cx="300" cy="258" r="4"/><circle cx="336" cy="248" r="3.2"/></g><g fill="#f5cf6a"><circle cx="100" cy="246" r="3"/><circle cx="322" cy="268" r="3"/></g><g class="anim-flap" style="animation-duration:1.8s"><ellipse cx="262" cy="120" rx="7" ry="4" fill="#7ec3ee"/><ellipse cx="276" cy="120" rx="7" ry="4" fill="#aee3ff"/></g>`,'#aee3ff','#fdf3d3','donkey_calm')},
rain_cave(){return scene(`${cloud(120,56,1.15)}${cloud(300,44,1)}<path d="M46 300 L104 104 Q200 62 296 104 L354 300Z" fill="#a08a6e"/><path d="M156 300 V208 Q156 156 200 156 Q244 156 244 208 V300Z" fill="#4a3a2c"/><g stroke="#7ec3ee" stroke-width="3" stroke-linecap="round"><path class="anim-rain" d="M60 120 l-7 16 M110 100 l-7 16 M170 84 l-7 16 M240 84 l-7 16 M300 104 l-7 16 M346 128 l-7 16"/><path class="anim-rain" style="animation-delay:.5s" d="M86 140 l-7 16 M210 110 l-7 16 M272 130 l-7 16 M326 150 l-7 16"/></g><ellipse cx="110" cy="282" rx="34" ry="7" fill="#7ec3ee" opacity=".75"/><ellipse cx="298" cy="288" rx="28" ry="6" fill="#7ec3ee" opacity=".7"/><ellipse class="anim-spark" cx="104" cy="281" rx="12" ry="2.6" fill="#dff3ff"/><path d="M60 268 q4 -16 -2 -28 M344 272 q-4 -14 2 -26" stroke="#4e9b47" stroke-width="5" fill="none" stroke-linecap="round"/>`,'#b9cfe0','#dfeaf2','rain_cave')},
cave_rock(){return scene(`${sun(56,50,26)}${cloud(320,40,.6)}<path d="M36 300 L100 96 Q200 54 300 96 L364 300Z" fill="#b09a7d"/><path d="M150 300 V200 Q150 144 200 144 Q250 144 250 200 V300Z" fill="#4a3a2c"/><path d="M144 240 Q142 192 196 186 Q252 190 256 236 Q258 282 202 292 Q148 288 144 240Z" fill="#9c8d7d"/><path d="M144 240 Q142 192 196 186 Q252 190 256 236 Q258 282 202 292 Q148 288 144 240Z" fill="none" stroke="#77685a" stroke-width="4"/><path d="M158 214 l18 8 l-8 16 l14 12 M238 206 l-10 18 l12 12 M176 272 l20 -6 l18 8 M206 192 l2 20 l-14 12" stroke="#77685a" stroke-width="3.2" fill="none"/><ellipse cx="200" cy="294" rx="58" ry="6" fill="#8a7a68" opacity=".7"/><polygon class="anim-glow" points="252,190 262,196 258,300 246,300" fill="#ffe9a8" opacity=".55"/><path d="M96 274 q4 -16 -2 -28" stroke="#4e9b47" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="316" cy="262" r="10" fill="#9c8d7d"/><circle cx="84" cy="252" r="8" fill="#9c8d7d"/>`,'#aee3ff','#fdf3d3','cave_rock')},
milk_cup(){return scene(`<rect x="286" y="52" width="72" height="88" rx="10" fill="#8fb7e8"/><path d="M322 60 a15 15 0 1 0 6 28 a12 12 0 1 1 -6 -28Z" fill="#ffe9a8"/><circle class="anim-spark" cx="300" cy="76" r="2.2" fill="#fff"/><circle class="anim-spark" cx="342" cy="104" r="1.8" fill="#fff" style="animation-delay:1s"/><rect x="30" y="196" width="216" height="26" rx="9" fill="#8a5a24"/><rect x="38" y="172" width="52" height="28" rx="9" fill="#fff7dd"/>${sleeper(96,182,0.95,'#7a6a9a',true)}${sleeper(182,184,0.95,'#5d7d8a')}<circle class="anim-glow" cx="200" cy="128" r="30" fill="#ffcf4d" opacity=".4"/><g transform="translate(178,128)"><path d="M-24 22 Q-30 -6 -14 -14 L-12 8 Q-12 20 -4 24Z M24 22 Q30 -6 14 -14 L12 8 Q12 20 4 24Z" fill="#d99e63"/><path d="M-15 -16 h30 l-4 30 q-11 6 -22 0Z" fill="#a5712e"/><ellipse cx="0" cy="-16" rx="15" ry="4.6" fill="#fff7dd"/><path d="M-15 -16 h-7 M15 -16 h7" stroke="#7c4f16" stroke-width="4" stroke-linecap="round"/></g>`,'#7a6a9a','#4a3a5e','milk_cup')},
thorn_branch(){return scene(`${sun(70,56,32)}${cloud(312,44,.65)}${hills('#ecd9a3','#dec188')}<path d="M0 236 Q200 218 400 232 V300 H0Z" fill="#e6d3a3"/><g transform="translate(200,238) rotate(-6)"><path d="M-130 6 Q0 -16 130 2" stroke="#7a4a21" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-96 -4 l-8 -18 M-52 -10 l-4 -20 M-6 -12 l2 -21 M42 -10 l8 -19 M88 -4 l12 -17" stroke="#7a4a21" stroke-width="6" stroke-linecap="round"/><path d="M-60 -8 q-18 -14 -30 -10 q8 14 30 10Z M66 -6 q16 -12 28 -8 q-8 12 -28 8Z" fill="#7fbf5f"/></g><g fill="#fff"><circle cx="66" cy="262" r="5"/><circle cx="80" cy="270" r="4"/><circle cx="330" cy="256" r="4.6"/></g><g fill="#f5cf6a"><circle cx="66" cy="262" r="1.8"/><circle cx="330" cy="256" r="1.7"/></g><path class="anim-spark" d="M120 160 q6 -14 0 -26 M286 168 q6 -14 0 -26" stroke="#f5a623" stroke-width="4" fill="none" stroke-linecap="round"/>`,'#ffe9b0','#fdf3d3','thorn_branch')},
valley_camels(){return scene(`${sun(64,54,30)}${cloud(312,42,.7)}${hills('#e8d9a0','#d9bd7f')}${palm(56,226,.6)}${palm(352,218,.52)}${camel(140,190,1.05)}${camel(268,206,.8)}${camel(330,178,.62)}${bird(190,84,1)}${sparks([[100,140,2.4,'#fff'],[300,130,2.2,'#fff',1]])}`,'#ffe3a1','#fdf3d3','valley_camels')},
valley_cows(){return scene(`${sun(336,52,29)}${cloud(84,44,.75)}${hills('#a9d18a','#8fbc74')}${cow(128,192,1.05)}${cow(268,208,.82)}${cow(330,176,.6)}<g fill="#ef7d9b"><circle cx="66" cy="252" r="3.6"/><circle cx="220" cy="262" r="3.2"/><circle cx="356" cy="240" r="3.4"/></g><g fill="#fff"><circle cx="90" cy="262" r="3"/><circle cx="300" cy="252" r="3"/></g>${bird(200,80,.9)}`,'#aee3ff','#fdf3d3','valley_cows')},
valley_sheep(){return scene(`${sun(60,52,28)}${cloud(316,42,.7)}${hills('#a9d18a','#8fbc74')}${sheep(104,200,1.05)}${sheep(206,216,.9,true)}${sheep(300,196,.78)}${sheep(348,224,.62)}<g fill="#f5cf6a"><circle cx="70" cy="256" r="3.2"/><circle cx="250" cy="266" r="3"/><circle cx="330" cy="262" r="3.2"/></g><g fill="#ef7d9b"><circle cx="150" cy="266" r="3.2"/><circle cx="286" cy="248" r="3"/></g>${bird(226,84,.9)}`,'#aee3ff','#fdf3d3','valley_sheep')},
giving_hands(){return scene(`${cloud(84,44,.55)}${cloud(316,38,.5)}${hills('#cde6a5','#a9d18a')}<circle class="anim-glow" cx="200" cy="142" r="60" fill="#ffe9a8" opacity=".55"/>${palmHand(148,84,1.05,158)}${palmHand(238,216,1.15,-14)}<path class="anim-heart" d="M200 118 c-5 -10 -22 -10 -22 2 c0 10 12 15 22 22 c10 -7 22 -12 22 -22 c0 -12 -17 -12 -22 -2Z" fill="#ef7d9b"/><path class="anim-heart" style="animation-delay:1.7s" d="M238 148 c-3 -7 -15 -7 -15 1 c0 7 8 10 15 15 c7 -5 15 -8 15 -15 c0 -8 -12 -8 -15 -1Z" fill="#f5a3ba"/>${sparks([[140,150,3],[262,120,2.6,'#fff',.8],[200,60,2.8,'#fff',1.3],[110,110,2.2,'#fff',.4]])}`,'#ffe3a1','#fdf3d3','giving_hands')},
madinah_house(){return scene(`${sun(64,54,29)}${cloud(314,42,.7)}${hills('#e8d9a0','#d9bd7f')}<g opacity=".55"><path d="M318 208 v-44 a15 15 0 0 1 30 0 v44Z" fill="#dcc084"/><rect x="330" y="118" width="7" height="50" fill="#dcc084"/><path d="M330 118 a3.5 6 0 0 1 7 0Z" fill="#b98d4f"/></g><rect x="96" y="150" width="150" height="104" fill="#fdf6da"/><path d="M88 152 h166 l-14 -24 h-138Z" fill="#b5441d"/><rect x="152" y="188" width="38" height="66" rx="17" fill="#8a5a24"/><rect x="159" y="195" width="24" height="52" rx="12" fill="#a5712e"/><rect x="110" y="168" width="24" height="24" rx="5" fill="#7ec3ee"/><rect x="208" y="168" width="24" height="24" rx="5" fill="#7ec3ee"/><path d="M96 254 h150" stroke="#caa25e" stroke-width="5"/>${palm(286,240,.78)}<path d="M60 282 Q170 262 250 272" stroke="#d9bd7f" stroke-width="9" fill="none" stroke-linecap="round"/>${bird(150,84,1)}${bird(240,66,.8)}`,'#ffe3a1','#fdf3d3','madinah_house')},
boy_errand(){return scene(`${sun(330,52,28)}${cloud(84,42,.65)}${hills('#e8d9a0','#d9bd7f')}<g opacity=".8"><rect x="28" y="160" width="62" height="76" fill="#e6d3a3"/><path d="M28 160 a31 22 0 0 1 62 0Z" fill="#caa25e"/><rect x="312" y="168" width="56" height="68" fill="#dcc084"/><path d="M312 168 a28 20 0 0 1 56 0Z" fill="#b98d4f"/></g><path d="M150 300 Q190 240 200 208 T226 150" stroke="#d9bd7f" stroke-width="20" fill="none" stroke-linecap="round"/>${man(196,128,.48,'walk')}<g opacity=".9"><circle cx="286" cy="196" r="8" fill="#7a9a5b"/><path d="M286 204 v14 M286 210 l-10 6 M286 210 l10 6 M286 218 l-7 12 M286 218 l8 11" stroke="#7a9a5b" stroke-width="4" stroke-linecap="round"/><circle cx="316" cy="200" r="7.4" fill="#5b7a99"/><path d="M316 207 v13 M316 213 l-9 5 M316 213 l9 5 M316 220 l-6 11 M316 220 l7 10" stroke="#5b7a99" stroke-width="3.6" stroke-linecap="round"/><circle cx="262" cy="204" r="7" fill="#b57e3e"/><path d="M262 211 v12 M262 217 l-8 5 M262 217 l8 5 M262 223 l-6 10 M262 223 l6 10" stroke="#b57e3e" stroke-width="3.4" stroke-linecap="round"/><circle class="anim-bob" cx="298" cy="228" r="6" fill="#e2701d"/></g>${palm(120,240,.55)}`,'#ffe3a1','#fdf3d3','boy_errand')},
/* ---- batch 2 scenes ---- */
ark_build(){return scene(`${sun(62,52,29)}${cloud(312,40,.7)}${hills('#e8d9a0','#d9bd7f')}<path d="M120 256 v-58 M280 256 v-58 M94 198 h212" stroke="#7c5a2e" stroke-width="5"/><path d="M106 256 h28 M266 256 h28" stroke="#7c5a2e" stroke-width="5"/>${ark(200,164,1.12)}<path d="M148 234 v22 M252 234 v22" stroke="#6e4517" stroke-width="8"/><rect x="52" y="252" width="52" height="8" rx="3" fill="#a5712e"/><rect x="58" y="242" width="44" height="8" rx="3" fill="#c98a3a"/><rect x="300" y="252" width="48" height="8" rx="3" fill="#a5712e"/>${bird(96,86,1)}${sparks([[150,108,2.2],[262,96,2,'#fff',.9]])}`,'#aee3ff','#fdf3d3','ark_build')},
ark_sail(){return scene(`${cloud(80,44,.75)}${cloud(316,34,.6)}<path d="M0 186 Q90 168 190 180 T400 176 V300 H0Z" fill="#7ec3ee"/><path d="M0 222 Q110 202 230 218 T400 212 V300 H0Z" fill="#3f8fbf"/><g class="anim-bob"><g transform="translate(200,140) scale(.94)"><path d="M-80 28 Q0 52 80 28 L64 64 Q0 82 -64 64Z" fill="#8a5a24"/><path d="M-80 28 Q0 52 80 28" stroke="#6e4517" stroke-width="5" fill="none"/><rect x="-47" y="-18" width="94" height="47" rx="4" fill="#a5712e"/><path d="M-58 -16 L0 -46 L58 -16Z" fill="#7c4a1e"/><rect x="-8" y="-30" width="16" height="18" rx="3" fill="#c98a3a"/></g>${camel(118,146,.3)}${camel(148,150,.27)}${sheep(258,140,.36)}${sheep(288,144,.33,true)}${smallBird(88,116,.8,'#3f8fbf')}${smallBird(316,110,.8,'#e2701d',1)}</g><path d="M30 248 q16 -16 34 -3 q-16 10 -34 3Z M320 258 q16 -16 34 -3 q-16 10 -34 3Z" fill="#e8f6ff" opacity=".85"/>${sparks([[80,228,2.4,'#bde6ff'],[300,238,2.2,'#bde6ff',.8]])}`,'#aee3ff','#e8f6ff','ark_sail')},
ark_rest(){return scene(`${sun(70,56,30)}${cloud(316,44,.65)}<path d="M60 98 A150 150 0 0 1 340 98" stroke="#ef7d9b" stroke-width="7" fill="none" opacity=".6"/><path d="M76 98 A134 134 0 0 1 324 98" stroke="#f5a623" stroke-width="7" fill="none" opacity=".6"/><path d="M92 98 A118 118 0 0 1 308 98" stroke="#7fbf5f" stroke-width="7" fill="none" opacity=".6"/><path d="M0 300 L110 168 Q200 138 290 168 L400 300Z" fill="#8fbc74"/><path d="M0 300 L110 168 Q150 152 200 150 L200 300Z" fill="#a9d18a"/>${ark(200,112,.8)}${camel(118,232,.62)}${sheep(288,240,.6,true)}${smallBird(168,206,.8,'#3f8fbf')}${bird(90,128,1)}${bird(302,112,.85)}`,'#aee3ff','#fdf3d3','ark_rest')},
dawud_valley(){return scene(`${sun(66,54,29)}${cloud(316,40,.65)}<path d="M0 212 L70 108 L140 212Z" fill="#9db8cc"/><path d="M110 212 L200 84 L290 212Z" fill="#7d9dbd"/><path d="M250 212 L330 118 L400 212Z" fill="#9db8cc"/><path d="M62 108 L70 95 L78 108Z M192 84 L200 70 L208 84Z M322 118 L330 105 L338 118Z" fill="#fff"/><path d="M0 236 Q200 214 400 232 V300 H0Z" fill="#a9d18a"/><path d="M0 262 Q200 244 400 260 V300 H0Z" fill="#8fbc74"/><g class="anim-bob">${smallBird(120,122,.85,'#3f8fbf')}</g><g class="anim-bob" style="animation-delay:1.2s">${smallBird(202,98,.9,'#e2701d')}</g><g class="anim-bob" style="animation-delay:2s">${smallBird(284,126,.85,'#ef7d9b')}</g>${bird(80,152,1)}${bird(322,162,.9)}${bird(212,152,.8)}${sparks([[150,182,2.2],[252,172,2,'#fff',.8]])}`,'#aee3ff','#fdf3d3','dawud_valley')},
iron_hands(){return scene(`<circle class="anim-glow" cx="200" cy="148" r="72" fill="#ffcf4d" opacity=".32"/><rect x="30" y="218" width="340" height="20" rx="9" fill="#8a5a24"/><path d="M118 156 Q200 126 282 156 L282 176 Q200 148 118 176Z" fill="#e2701d"/><path d="M118 156 Q200 126 282 156" stroke="#ffb52e" stroke-width="5" fill="none"/><ellipse class="anim-glow" cx="200" cy="150" rx="26" ry="12" fill="#ffd34d" opacity=".8"/>${palmHand(112,198,1.05,56)}${palmHand(288,198,1.05,-56)}${sparks([[160,108,2.6,'#ffd34d'],[244,98,2.2,'#ffd34d',.7],[200,82,2.4,'#ffd34d',1.3]])}`,'#caa25e','#8a5a24','iron_hands')},
hijr_houses(){return scene(`${sun(330,52,29)}${cloud(80,42,.65)}<path d="M0 300 V96 Q200 66 400 96 V300Z" fill="#d9a08a"/><path d="M0 300 V142 Q200 114 400 142 V300Z" fill="#cf8f76"/><path d="M52 254 V170 L84 150 L116 170 V254Z" fill="#e3b096"/><path d="M52 170 L84 150 L116 170" stroke="#b5765e" stroke-width="5" fill="none"/><rect x="72" y="202" width="24" height="52" rx="11" fill="#8a5a44"/><rect x="62" y="180" width="12" height="14" fill="#8a5a44"/><rect x="94" y="180" width="12" height="14" fill="#8a5a44"/><path d="M262 260 V160 L302 136 L342 160 V260Z" fill="#e3b096"/><path d="M262 160 L302 136 L342 160" stroke="#b5765e" stroke-width="5" fill="none"/><rect x="290" y="200" width="26" height="60" rx="12" fill="#8a5a44"/><rect x="272" y="174" width="13" height="15" fill="#8a5a44"/><rect x="318" y="174" width="13" height="15" fill="#8a5a44"/><path d="M0 282 Q200 266 400 282 V300 H0Z" fill="#e6c39a"/>${palm(196,264,.6)}${bird(150,84,1)}`,'#ffe3a1','#fdf3d3','hijr_houses')},
camel_well(){return scene(`${sun(60,52,28)}${cloud(312,44,.7)}${hills('#e8d9a0','#d9bd7f')}${well(118,128,1.02)}${camel(272,178,1.05)}${sparks([[196,222,2.4,'#bde6ff'],[150,242,2,'#bde6ff',.9]])}${bird(224,80,.9)}`,'#aee3ff','#fdf3d3','camel_well')},
camel_meadow(){return scene(`${sun(66,54,30)}${cloud(312,42,.7)}${hills('#cde6a5','#a9d18a')}${camel(200,184,1.2)}<g fill="#ef7d9b"><circle cx="70" cy="256" r="4"/><circle cx="112" cy="268" r="3.4"/><circle cx="316" cy="262" r="4"/><circle cx="348" cy="248" r="3.2"/></g><g fill="#fff"><circle cx="92" cy="264" r="3"/><circle cx="292" cy="252" r="3"/></g><g fill="#f5cf6a"><circle cx="150" cy="272" r="3"/><circle cx="250" cy="270" r="3"/></g>${bird(120,84,1)}${bird(286,72,.85)}`,'#aee3ff','#fdf3d3','camel_meadow')},
nest_branch(){return scene(`${sun(64,54,28)}${cloud(314,42,.65)}${hills('#cde6a5','#a9d18a')}<path d="M-10 150 Q140 120 300 140 T410 130" stroke="#8a5a24" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M212 134 q10 -22 30 -28 M252 136 q16 -16 34 -16" stroke="#8a5a24" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="330" cy="96" rx="52" ry="30" fill="#6db45e"/><ellipse cx="52" cy="104" rx="44" ry="26" fill="#7fbf5f"/>${nestB(196,140,1.15)}<g transform="translate(177,118)">${smallBird(0,0,.52,'#e88a7a')}</g><g transform="translate(215,116)">${smallBird(0,0,.5,'#e88a7a',.8)}</g><g class="anim-bob">${smallBird(196,98,1.05,'#d64541')}</g>${leafP(120,172,.8)}${leafP(286,182,.65,'#a9d18a')}${sparks([[90,202,2.2],[310,212,2,'#fff',.9]])}`,'#ffe3a1','#fdf3d3','nest_branch')},
nest_search(){return scene(`${cloud(90,48,.8)}${cloud(300,38,.6)}${hills('#d9e8b0','#bcd894')}<path d="M-10 152 Q140 122 300 142 T410 132" stroke="#8a5a24" stroke-width="13" fill="none" stroke-linecap="round"/><ellipse cx="52" cy="108" rx="44" ry="26" fill="#7fbf5f"/><ellipse cx="336" cy="100" rx="50" ry="29" fill="#6db45e"/>${nestB(196,142,1.15)}<g class="anim-swim" style="animation-duration:6s">${smallBird(118,86,1,'#d64541')}</g>${bird(300,72,1)}${leafP(150,192,.8)}${leafP(250,212,.7,'#a9d18a')}${leafP(90,232,.6)}`,'#cfe4f7','#fdf3d3','nest_search')},
dream_stars(){return scene(`${moon(332,52,24)}${star5(56,52,11)}${star5(104,36,9,'#fff',.5)}${star5(152,30,10,'#ffe9a8',1)}${star5(200,28,11,'#fff',.3)}${star5(248,34,9,'#ffe9a8',.8)}<circle class="anim-glow" cx="86" cy="130" r="17" fill="#f5a623"/><circle class="anim-glow" cx="128" cy="108" r="15" fill="#7ec3ee" style="animation-delay:.4s"/><circle class="anim-glow" cx="172" cy="96" r="16" fill="#ef7d9b" style="animation-delay:.8s"/><circle class="anim-glow" cx="216" cy="96" r="15" fill="#7fbf5f" style="animation-delay:1.2s"/><circle class="anim-glow" cx="258" cy="108" r="16" fill="#f5cf6a" style="animation-delay:1.6s"/><circle class="anim-glow" cx="298" cy="130" r="15" fill="#b48ede" style="animation-delay:2s"/><g transform="translate(200,200)"><circle cx="0" cy="0" r="26" fill="#ffcf4d"/><circle cx="0" cy="0" r="35" fill="none" stroke="#f5a623" stroke-width="3" opacity=".6"/></g><path d="M0 300 Q200 264 400 294 V300 H0Z" fill="#2c4a6e"/>${sparks([[60,182,2.4,'#fff'],[340,192,2.2,'#fff',.7],[150,232,2,'#fff',1.1],[262,224,2.2,'#fff',1.6]])}`,'#1d3550','#3a5a80','dream_stars')},
night_house(){return scene(`${moon(66,50,22)}${star5(150,36,8)}${star5(238,28,9,'#fff',.6)}${star5(316,44,7,'#ffe9a8',1.1)}${star5(196,66,6,'#fff',1.5)}<path d="M0 254 Q200 234 400 252 V300 H0Z" fill="#33506e"/><rect x="120" y="158" width="140" height="94" fill="#4a5a78"/><path d="M112 160 h156 l-13 -22 h-122Z" fill="#31405a"/><rect x="176" y="198" width="30" height="54" rx="14" fill="#ffcf4d" opacity=".9"/><rect x="136" y="178" width="22" height="22" rx="4" fill="#ffd34d" opacity=".75"/><rect x="222" y="178" width="22" height="22" rx="4" fill="#ffd34d" opacity=".6"/>${palm(318,248,.66)}${man(92,178,.55,'stand')}${sparks([[120,120,2,'#fff'],[282,112,1.8,'#fff',.8],[342,152,2,'#fff',1.3]])}`,'#1d3550','#31456b','night_house')},
stars_duo(){return scene(`${moon(336,48,21)}${star5(70,44,10)}${star5(140,30,8,'#fff',.5)}${star5(210,52,9,'#ffe9a8',1)}${star5(272,32,7,'#fff',1.4)}${star5(110,86,6,'#fff',.9)}<path d="M0 260 Q200 238 400 256 V300 H0Z" fill="#33506e"/>${man(168,134,.98,'stand')}${man(246,172,.6,'stand')}${sparks([[90,152,2,'#fff'],[312,142,1.8,'#fff',.6],[200,112,2,'#fff',1.2]])}`,'#1d3550','#31456b','stars_duo')},
green_field(){return scene(`${sun(64,54,29)}${cloud(314,42,.7)}${hills('#cde6a5','#a9d18a')}<path d="M0 238 Q200 220 400 236 V300 H0Z" fill="#8fbc74"/>${man(118,170,.5,'walk')}${man(168,160,.55,'walk')}${man(224,168,.52,'walk')}${man(276,180,.36,'walk')}<g fill="#ef7d9b"><circle cx="66" cy="262" r="3.6"/><circle cx="330" cy="268" r="3.4"/></g><g fill="#fff"><circle cx="96" cy="276" r="3"/><circle cx="300" cy="256" r="3"/></g>${bird(200,88,1)}`,'#aee3ff','#fdf3d3','green_field')},
well_field(){return scene(`${sun(336,50,27)}${cloud(84,44,.7)}${hills('#cde6a5','#a9d18a')}${well(200,124,1.18)}<g fill="#ef7d9b"><circle cx="70" cy="258" r="3.6"/><circle cx="330" cy="264" r="3.4"/></g><g fill="#f5cf6a"><circle cx="104" cy="270" r="3"/><circle cx="296" cy="252" r="3"/></g>${bird(120,84,1)}`,'#aee3ff','#fdf3d3','well_field')},
nile_caravan(){return scene(`${sun(70,54,30)}${cloud(316,42,.65)}<path d="M0 176 Q140 162 400 172 V300 H0Z" fill="#3f8fbf"/>${waveBand(198,'#7ec3ee',.5)}<path d="M0 300 Q200 252 400 268 V300 H0Z" fill="#e6d3a3"/>${palm(52,240,.62)}${palm(356,232,.55)}${camel(126,220,.92)}${camel(222,228,.8)}${camel(304,226,.68)}${sparks([[90,216,2.2,'#bde6ff'],[332,222,2,'#bde6ff',.9]])}`,'#ffe3a1','#fdf3d3','nile_caravan')},
paradise(){return scene(`${sun(66,54,30)}${cloud(314,42,.65)}${hills('#bfe3a8','#97cc7e')}<path d="M150 300 Q170 246 158 214 Q200 236 246 218 Q236 252 252 300Z" fill="#7ec3ee"/><path d="M158 214 Q200 236 246 218" stroke="#bde6ff" stroke-width="4" fill="none"/><path d="M84 238 V152" stroke="#8a5a24" stroke-width="11" stroke-linecap="round"/><ellipse cx="84" cy="120" rx="56" ry="36" fill="#5da352"/><circle cx="62" cy="128" r="7" fill="#ef7d9b"/><circle cx="96" cy="110" r="7" fill="#e2701d"/><circle cx="106" cy="134" r="6" fill="#ef7d9b"/><path d="M316 244 V160" stroke="#8a5a24" stroke-width="10" stroke-linecap="round"/><ellipse cx="316" cy="130" rx="50" ry="32" fill="#6db45e"/><circle cx="296" cy="136" r="6.4" fill="#f5cf6a"/><circle cx="330" cy="118" r="6.4" fill="#ef7d9b"/>${smallBird(150,122,.85,'#3f8fbf')}${smallBird(258,106,.8,'#e2701d',1)}<g fill="#ef7d9b"><circle cx="120" cy="266" r="3.6"/><circle cx="286" cy="272" r="3.4"/></g><g fill="#fff"><circle cx="176" cy="278" r="3"/><circle cx="238" cy="262" r="3"/></g>${sparks([[200,172,2.4],[110,192,2,'#fff',.8],[300,198,2.2,'#fff',1.4]])}`,'#aee3ff','#eaf7d8','paradise')},
names_light(){return scene(`<g class="anim-glow"><polygon points="200,6 246,150 154,150" fill="#fff3c4" opacity=".5"/><polygon points="60,20 120,150 30,150" fill="#fff3c4" opacity=".3"/><polygon points="340,20 370,150 280,150" fill="#fff3c4" opacity=".3"/></g><path d="M0 254 Q200 236 400 252 V300 H0Z" fill="#97cc7e"/><circle cx="70" cy="178" r="21" fill="#ffcf4d" stroke="#f5a623" stroke-width="3"/><path d="M322 152 a24 24 0 1 0 10 44 a19 19 0 1 1 -10 -44Z" fill="#fdf3d3"/>${star5(140,170,15)}${smallBird(206,170,1.05,'#3f8fbf')}<path d="M262 198 v-26" stroke="#8a5a24" stroke-width="6" stroke-linecap="round"/><ellipse cx="262" cy="160" rx="21" ry="14" fill="#5da352"/><path d="M96 228 q12 -9 24 0 q-12 9 -24 0Z" fill="#7ec3ee"/><path d="M116 228 l10 -6 v12Z" fill="#7ec3ee"/>${sparks([[200,120,2.8],[120,110,2.2,'#fff',.6],[286,104,2.4,'#fff',1.1],[356,192,2,'#fff',1.6]])}`,'#8fb7e8','#eaf7d8','names_light')},
heaven_light(){return scene(`<g class="anim-glow"><polygon points="140,0 260,0 330,300 70,300" fill="#fff3c4" opacity=".4"/><polygon points="185,0 215,0 246,300 154,300" fill="#fff7dd" opacity=".5"/></g>${hills('#bfe3a8','#97cc7e')}<path d="M70 242 V170" stroke="#8a5a24" stroke-width="9" stroke-linecap="round"/><ellipse cx="70" cy="144" rx="44" ry="28" fill="#5da352"/><path d="M332 246 V178" stroke="#8a5a24" stroke-width="9" stroke-linecap="round"/><ellipse cx="332" cy="152" rx="40" ry="25" fill="#6db45e"/>${sparks([[200,90,3],[160,140,2.4,'#fff',.5],[244,120,2.6,'#fff',1],[120,182,2.2,'#fff',1.5],[290,182,2.2,'#fff',.9],[200,202,2.6,'#fff',1.8]])}${bird(110,70,1)}${bird(286,60,.85)}`,'#aee3ff','#fdf3d3','heaven_light')},
paradise_tree(){return scene(`${sun(64,52,28)}${cloud(316,40,.6)}${hills('#bfe3a8','#97cc7e')}<path d="M120 300 Q140 250 132 220 Q200 240 268 222 Q258 254 272 300Z" fill="#7ec3ee" opacity=".85"/><path d="M200 248 V130" stroke="#7a4a21" stroke-width="14" stroke-linecap="round"/><path d="M200 170 q-30 -8 -44 -30 M200 158 q28 -12 40 -34" stroke="#7a4a21" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse class="anim-glow" cx="200" cy="96" rx="76" ry="46" fill="#ffe9a8" opacity=".45"/><ellipse cx="200" cy="98" rx="68" ry="40" fill="#5da352"/><ellipse cx="146" cy="114" rx="36" ry="24" fill="#6db45e"/><ellipse cx="254" cy="114" rx="36" ry="24" fill="#6db45e"/><circle cx="168" cy="104" r="7" fill="#ffd34d"/><circle cx="204" cy="86" r="7.4" fill="#ffd34d"/><circle cx="234" cy="106" r="7" fill="#ffd34d"/><circle cx="188" cy="120" r="6" fill="#ffdf7e"/>${smallBird(110,152,.8,'#e2701d')}${smallBird(292,148,.8,'#3f8fbf',1.1)}<g fill="#ef7d9b"><circle cx="80" cy="262" r="3.6"/><circle cx="326" cy="268" r="3.4"/></g>${sparks([[200,162,2.6],[140,192,2.2,'#fff',.8],[262,188,2.2,'#fff',1.3]])}`,'#aee3ff','#eaf7d8','paradise_tree')},
dua_hands(){return scene(`<circle class="anim-glow" cx="200" cy="96" r="58" fill="#fff3c4" opacity=".55"/><circle cx="200" cy="96" r="34" fill="#ffe9a8"/>${hills('#97cc7e','#7fb069')}${palmHand(158,234,1.35,-16)}${palmHand(242,234,1.35,16)}${sparks([[200,152,2.8],[150,122,2.2,'#fff',.6],[252,118,2.4,'#fff',1.1],[110,182,2,'#fff',1.6],[292,178,2,'#fff',.9]])}`,'#ffd9a0','#eaf7d8','dua_hands')},
new_earth(){return scene(`${sun(200,84,34)}${cloud(76,52,.65)}${cloud(324,66,.55)}<path d="M0 216 Q120 182 240 202 T400 196 V300 H0Z" fill="#bfe3a8"/><path d="M0 254 Q140 224 280 244 T400 240 V300 H0Z" fill="#97cc7e"/><path d="M176 300 Q186 262 178 238 Q204 254 226 242 Q220 268 230 300Z" fill="#7ec3ee"/>${palm(66,244,.58)}${palm(338,238,.52)}${bird(120,122,1)}${bird(262,106,.85)}<g fill="#ef7d9b"><circle cx="120" cy="272" r="3.4"/><circle cx="300" cy="278" r="3.2"/></g><g fill="#fff"><circle cx="160" cy="262" r="3"/><circle cx="262" cy="268" r="3"/></g>`,'#ffd9a0','#eaf7d8','new_earth')},
star_boy(){return scene(`${star5(200,74,26)}<circle class="anim-glow" cx="200" cy="74" r="40" fill="#fff3c4" opacity=".35"/>${star5(70,44,7,'#fff',.6)}${star5(322,40,8,'#fff',1)}${star5(112,96,5,'#fff',1.4)}${star5(292,104,6,'#fff',.4)}<path d="M0 300 Q200 226 400 300Z" fill="#2c4a6e"/>${man(200,180,.72,'stand')}`,'#1d3550','#31456b','star_boy')},
moon_boy(){return scene(`${moon(200,80,40)}${star5(66,52,7,'#fff',.5)}${star5(330,44,8,'#fff',1)}${star5(120,110,5,'#fff',1.3)}${star5(286,118,6,'#fff',.8)}<path d="M0 300 Q200 226 400 300Z" fill="#2c4a6e"/>${man(200,180,.72,'stand')}`,'#1d3550','#31456b','moon_boy')},
sun_boy(){return scene(`${sun(200,84,42)}${cloud(70,60,.6)}${cloud(326,48,.55)}<path d="M0 300 Q200 230 400 300Z" fill="#97cc7e"/>${man(200,182,.72,'stand')}${bird(110,132,1)}${bird(292,122,.85)}`,'#aee3ff','#fdf3d3','sun_boy')},
dawn_all(){return scene(`${sun(296,166,30)}<circle cx="84" cy="64" r="20" fill="#fdf3d3" opacity=".8"/>${star5(180,52,10,'#fff',.7)}${star5(238,84,6,'#fff',1.2)}<path d="M0 300 Q200 232 400 300Z" fill="#5d7d5a"/>${man(200,184,.72,'stand')}${bird(120,142,1)}`,'#8fb7e8','#f7b06a','dawn_all')},
nile_town(){return scene(`${sun(66,54,29)}${cloud(314,42,.65)}<path d="M0 168 Q200 156 400 168 L400 196 Q200 184 0 196Z" fill="#e6d3a3"/><path d="M0 196 Q200 184 400 196 V300 H0Z" fill="#3f8fbf"/>${waveBand(218,'#7ec3ee',.45)}<rect x="42" y="106" width="54" height="60" fill="#e6d3a3"/><path d="M42 106 a27 20 0 0 1 54 0Z" fill="#caa25e"/><rect x="108" y="118" width="44" height="48" fill="#dcc084"/><path d="M108 118 a22 16 0 0 1 44 0Z" fill="#b98d4f"/><rect x="262" y="110" width="50" height="56" fill="#e6d3a3"/><path d="M262 110 a25 18 0 0 1 50 0Z" fill="#caa25e"/><rect x="322" y="122" width="40" height="44" fill="#dcc084"/>${palm(198,170,.6)}${palm(358,162,.5)}<g class="anim-bob"><path d="M120 234 q22 8 46 0 l-6 12 q-18 5 -34 0Z" fill="#8a5a24"/><line x1="143" y1="232" x2="143" y2="208" stroke="#6e4517" stroke-width="3.4"/><path d="M143 210 Q162 224 144 238 Q156 224 143 210Z" fill="#fff7dd"/></g>`,'#ffe3a1','#fdf3d3','nile_town')},
night_walk(){return scene(`${moon(70,52,22)}${star5(180,36,7,'#fff',.5)}${star5(268,58,6,'#fff',1)}${star5(330,34,7,'#fff',1.4)}<path d="M0 258 Q200 240 400 254 V300 H0Z" fill="#33506e"/><path d="M168 300 Q196 264 204 246" stroke="#5a7396" stroke-width="17" fill="none" stroke-linecap="round"/>${palm(52,242,.6)}${palm(348,236,.55)}${man(176,198,.42,'walk')}${man(216,192,.46,'walk')}${man(252,200,.4,'walk')}${sparks([[130,142,1.8,'#fff'],[300,132,1.6,'#fff',.8]])}`,'#1d3550','#31456b','night_walk')},
distant_dust(){return scene(`${sun(64,54,29)}${cloud(314,42,.6)}${hills('#e8d9a0','#d9bd7f')}<ellipse cx="268" cy="198" rx="86" ry="20" fill="#d9c8a8" opacity=".85"/><ellipse cx="240" cy="186" rx="54" ry="15" fill="#e2d2b0" opacity=".85"/><path d="M196 192 v-26 M236 184 v-30 M276 186 v-27 M312 192 v-24" stroke="#8a5a24" stroke-width="3"/><path d="M196 166 l16 5 -16 5Z" fill="#b5441d"/><path d="M236 154 l17 5 -17 5Z" fill="#3f8fbf"/><path d="M276 159 l16 5 -16 5Z" fill="#b5441d"/><path d="M312 168 l15 5 -15 5Z" fill="#7a9a5b"/><path d="M0 264 Q200 250 400 262 V300 H0Z" fill="#d9bd7f"/>${bird(110,90,1)}`,'#ffe3a1','#fdf3d3','distant_dust')},
sea_shore(){return scene(`${cloud(84,44,.7)}${cloud(316,38,.6)}<path d="M0 168 Q120 154 240 164 T400 160 V300 H0Z" fill="#7ec3ee"/><path d="M0 200 Q110 184 230 196 T400 192 V300 H0Z" fill="#3f8fbf"/><path d="M0 254 Q200 242 400 252 V300 H0Z" fill="#f0dcab"/>${man(120,184,.52,'stand')}${man(168,190,.46,'stand')}${man(238,186,.5,'stand')}${man(282,192,.44,'stand')}<path d="M40 238 q14 -12 30 -2 q-14 8 -30 2Z M316 242 q14 -12 30 -2 q-14 8 -30 2Z" fill="#fff" opacity=".85"/>`,'#aee3ff','#e8f6ff','sea_shore')},
musa_staff(){return scene(`${sun(330,54,28)}${cloud(84,42,.65)}<path d="M0 176 Q120 162 240 172 T400 168 V300 H0Z" fill="#7ec3ee"/><path d="M0 208 Q110 192 230 204 T400 200 V300 H0Z" fill="#3f8fbf"/><path d="M0 262 Q200 248 400 260 V300 H0Z" fill="#f0dcab"/><g transform="translate(178,120) scale(1.06)"><path d="M-25 38 Q-28 84 -24 116 L24 116 Q28 84 25 38 Q0 26 -25 38Z" fill="#c96f2e"/><path d="M24 50 Q52 44 66 22" stroke="#c96f2e" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-24 50 Q-40 70 -34 92" stroke="#c96f2e" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="0" cy="14" r="19" fill="#d99e63"/><path d="M-20 10 a20 20 0 0 1 40 0 l0 8 q-20 8 -40 0Z" fill="#f3e2b8"/><path d="M13 18 q8 22 2 42 l-10 -3 q4 -22 2 -37Z" fill="#f3e2b8"/></g><path d="M246 140 L292 216" stroke="#7c4a1e" stroke-width="6" stroke-linecap="round"/>${sparks([[300,180,2.4,'#bde6ff'],[90,222,2.2,'#bde6ff',.8]])}`,'#aee3ff','#fdf3d3','musa_staff')},
sea_path(){return scene(`${sun(72,52,29)}${cloud(320,40,.6)}<path d="M0 300 V120 Q60 96 108 118 L128 300Z" fill="#3f8fbf"/><path d="M0 300 V162 Q50 142 92 158 L106 300Z" fill="#7ec3ee" opacity=".8"/><path d="M400 300 V120 Q340 96 292 118 L272 300Z" fill="#3f8fbf"/><path d="M400 300 V162 Q350 142 308 158 L294 300Z" fill="#7ec3ee" opacity=".8"/><path d="M128 300 L158 170 Q200 158 242 170 L272 300Z" fill="#f0dcab"/><path d="M168 300 L186 202 Q200 196 214 202 L232 300Z" fill="#e6d3a3"/><path d="M20 152 q14 -14 30 -4 M26 192 q14 -14 30 -4 M350 152 q-14 -14 -30 -4 M344 192 q-14 -14 -30 -4" stroke="#e8f6ff" stroke-width="4" fill="none" stroke-linecap="round"/>${man(186,210,.44,'walk')}${man(224,216,.4,'walk')}${sparks([[200,122,2.6],[168,152,2.2,'#fff',.7],[238,142,2.2,'#fff',1.2]])}`,'#aee3ff','#e8f6ff','sea_path')},
safe_shore(){return scene(`${sun(200,78,34)}${cloud(72,54,.6)}${cloud(326,44,.55)}<path d="M0 188 Q140 174 400 184 V254 H0Z" fill="#7ec3ee"/>${waveBand(208,'#3f8fbf',.55)}<path d="M0 254 Q200 238 400 252 V300 H0Z" fill="#bfe3a8"/>${palm(58,250,.58)}${palm(344,244,.52)}${bird(120,122,1)}${bird(272,108,.85)}<g fill="#ef7d9b"><circle cx="130" cy="274" r="3.4"/><circle cx="282" cy="278" r="3.2"/></g><g fill="#fff"><circle cx="176" cy="266" r="3"/><circle cx="238" cy="272" r="3"/></g>`,'#ffd9a0','#fdf3d3','safe_shore')},
/* ---- batch 3 scenes ---- */
egypt_palace(){return scene(`${sun(66,54,29)}${cloud(316,42,.65)}<path d="M0 190 Q200 178 400 190 V300 H0Z" fill="#3f8fbf"/>${waveBand(214,'#7ec3ee',.45)}<rect x="96" y="108" width="208" height="66" fill="#e6d3a3"/><path d="M84 108 h232 l-16 -20 h-200Z" fill="#caa25e"/><path d="M112 174 v-52 M152 174 v-52 M192 174 v-52 M232 174 v-52 M272 174 v-52" stroke="#dcc084" stroke-width="13"/><path d="M104 122 h192 M104 110 h192" stroke="#b98d4f" stroke-width="4"/><rect x="182" y="140" width="36" height="34" rx="16" fill="#8a5a24"/>${palm(52,196,.6)}${palm(352,190,.55)}${bird(150,80,1)}${sparks([[90,230,2.2,'#bde6ff'],[310,238,2,'#bde6ff',.9]])}`,'#ffe3a1','#fdf3d3','egypt_palace')},
palace_door(){return scene(`<rect width="400" height="300" fill="#e8d9b0"/><rect x="150" y="52" width="110" height="196" rx="10" fill="#8a5a24"/><rect x="162" y="64" width="86" height="172" rx="8" fill="#a5712e"/><path d="M205 64 v172 M162 118 h86 M162 182 h86" stroke="#7c4f16" stroke-width="4"/><circle cx="192" cy="152" r="6" fill="#f5cf6a"/><circle cx="218" cy="152" r="6" fill="#f5cf6a"/><path d="M60 70 h44 M60 96 h44 M296 70 h44 M296 96 h44" stroke="#caa25e" stroke-width="6" stroke-linecap="round"/><path d="M0 262 Q200 250 400 260 V300 H0Z" fill="#d9bd7f"/>${man(96,150,.78,'walk')}${sparks([[320,150,2.2],[70,190,2,'#fff',.8]])}`,'#f3e2b8','#e8d9b0','palace_door')},
prison_light(){return scene(`<rect width="400" height="300" fill="#8a7a68"/><polygon class="anim-glow" points="238,52 322,52 372,300 268,300" fill="#ffe9a8" opacity=".35"/><rect x="238" y="40" width="84" height="110" rx="8" fill="#fdf3d3"/><path d="M266 40 v110 M294 40 v110 M238 78 h84 M238 114 h84" stroke="#6e5f4f" stroke-width="6"/><rect x="230" y="32" width="100" height="126" rx="10" fill="none" stroke="#5d4a38" stroke-width="8"/><ellipse cx="150" cy="252" rx="96" ry="14" fill="#b5441d" opacity=".8"/><ellipse cx="150" cy="250" rx="80" ry="10" fill="#c96f2e" opacity=".8"/>${sleeper(120,196,.9,'#5d7d8a',true)}${sparks([[286,180,2.2,'#ffe9a8'],[306,220,2,'#ffe9a8',.9],[262,140,1.8,'#ffe9a8',1.5]])}`,'#8a7a68','#6e5f4f','prison_light')},
prison_dreams(){return scene(`<rect width="400" height="300" fill="#7a6a58"/><polygon class="anim-glow" points="30,40 110,40 150,300 60,300" fill="#ffe9a8" opacity=".25"/>${sleeper(96,206,.95,'#7a6a9a',true)}${sleeper(238,212,.95,'#8a6a4a')}<g class="anim-bob"><ellipse cx="96" cy="96" rx="56" ry="38" fill="#fff" opacity=".92"/><circle cx="52" cy="122" r="8" fill="#fff" opacity=".92"/><path d="M84 62 q4 14 -2 24 M96 60 q6 12 4 24" stroke="#4e9b47" stroke-width="3.4" fill="none"/><circle cx="80" cy="92" r="6" fill="#7a5b99"/><circle cx="94" cy="98" r="6" fill="#7a5b99"/><circle cx="108" cy="92" r="6" fill="#7a5b99"/><circle cx="87" cy="106" r="6" fill="#8a6ab0"/><circle cx="101" cy="106" r="6" fill="#8a6ab0"/></g><g class="anim-bob" style="animation-delay:1.3s"><ellipse cx="262" cy="90" rx="58" ry="38" fill="#fff" opacity=".92"/><circle cx="216" cy="116" r="8" fill="#fff" opacity=".92"/><ellipse cx="252" cy="88" rx="20" ry="10" fill="#d9a05f"/><path d="M240 84 q12 -6 24 0" stroke="#b57e3e" stroke-width="3" fill="none"/>${smallBird(292,74,.62,'#3f8fbf')}${smallBird(306,92,.55,'#e2701d',.7)}</g>${sparks([[170,60,2,'#ffe9a8'],[330,150,1.8,'#ffe9a8',1]])}`,'#7a6a58','#5d4a38','prison_dreams')},
dream_cows(){return scene(`${moon(70,48,20)}${star5(160,34,8)}${star5(250,28,9,'#fff',.6)}${star5(330,52,7,'#ffe9a8',1)}<path d="M0 258 Q200 240 400 254 V300 H0Z" fill="#33506e"/>${cow(96,196,1)}${cow(196,206,.92)}<g opacity=".8">${cow(292,200,.66)}${cow(352,212,.6)}</g><g stroke="#7fbf5f" stroke-width="4" stroke-linecap="round"><path d="M52 252 v-26 M66 252 v-30 M80 252 v-24"/></g><g fill="#a9d18a"><ellipse cx="52" cy="222" rx="4" ry="8"/><ellipse cx="66" cy="218" rx="4" ry="8"/><ellipse cx="80" cy="224" rx="4" ry="8"/></g><g stroke="#c9b083" stroke-width="4" stroke-linecap="round"><path d="M322 256 v-22 M334 256 v-26 M346 256 v-20"/></g><g fill="#d9c8a8"><ellipse cx="322" cy="230" rx="3.4" ry="7"/><ellipse cx="334" cy="226" rx="3.4" ry="7"/><ellipse cx="346" cy="232" rx="3.4" ry="7"/></g>${sparks([[130,120,2,'#fff'],[286,110,1.8,'#fff',.8]])}`,'#1d3550','#31456b','dream_cows')},
grain_stores(){return scene(`${sun(64,52,28)}${cloud(316,40,.65)}${hills('#e8d9a0','#d9bd7f')}<rect x="52" y="140" width="120" height="86" fill="#dcc084"/><path d="M44 142 h136 l-14 -24 h-108Z" fill="#b5441d"/><rect x="96" y="176" width="32" height="50" rx="14" fill="#8a5a24"/><rect x="228" y="140" width="120" height="86" fill="#dcc084"/><path d="M220 142 h136 l-14 -24 h-108Z" fill="#b5441d"/><rect x="272" y="176" width="32" height="50" rx="14" fill="#8a5a24"/><g transform="translate(150,218)"><path d="M0 26 q-12 -16 0 -26 q12 10 0 26Z" fill="#e8c87a"/><path d="M0 26 q-14 -6 -16 -20 q14 2 16 20Z M0 26 q14 -6 16 -20 q-14 2 -16 20Z" fill="#d9b45e"/></g><g transform="translate(196,218)"><path d="M0 26 q-12 -16 0 -26 q12 10 0 26Z" fill="#e8c87a"/><path d="M0 26 q-14 -6 -16 -20 q14 2 16 20Z M0 26 q14 -6 16 -20 q-14 2 -16 20Z" fill="#d9b45e"/></g><ellipse cx="86" cy="248" rx="17" ry="12" fill="#cbb27f"/><path d="M72 242 q14 -8 28 0" stroke="#a5712e" stroke-width="3" fill="none"/><ellipse cx="316" cy="250" rx="15" ry="11" fill="#cbb27f"/><path d="M303 244 q13 -7 26 0" stroke="#a5712e" stroke-width="3" fill="none"/>${bird(200,84,1)}`,'#ffe3a1','#fdf3d3','grain_stores')},
wheat_sacks(){return scene(`${sun(340,50,26)}${cloud(80,42,.6)}${hills('#e8d9a0','#d9bd7f')}<ellipse cx="120" cy="216" rx="42" ry="30" fill="#cbb27f"/><path d="M86 200 q34 -16 68 0" stroke="#a5712e" stroke-width="4" fill="none"/><ellipse cx="212" cy="230" rx="46" ry="32" fill="#d9c28e"/><path d="M174 212 q38 -18 76 0" stroke="#a5712e" stroke-width="4" fill="none"/><ellipse cx="298" cy="214" rx="40" ry="29" fill="#cbb27f"/><path d="M264 198 q34 -15 68 0" stroke="#a5712e" stroke-width="4" fill="none"/><ellipse cx="168" cy="176" rx="34" ry="24" fill="#dcc084"/><path d="M140 162 q28 -13 56 0" stroke="#a5712e" stroke-width="3.4" fill="none"/><g transform="translate(262,150)"><path d="M0 30 q-11 -15 0 -24 q11 9 0 24Z" fill="#e8c87a"/><path d="M0 30 q-13 -5 -15 -18 q13 2 15 18Z M0 30 q13 -5 15 -18 q-13 2 -15 18Z" fill="#d9b45e"/></g><g transform="translate(96,140)"><path d="M0 30 q-11 -15 0 -24 q11 9 0 24Z" fill="#e8c87a"/><path d="M0 30 q-13 -5 -15 -18 q13 2 15 18Z M0 30 q13 -5 15 -18 q-13 2 -15 18Z" fill="#d9b45e"/></g>${sparks([[200,120,2.2],[330,180,2,'#fff',.9]])}`,'#ffe3a1','#fdf3d3','wheat_sacks')},
king_cup(){return scene(`${sun(64,52,27)}${cloud(316,42,.6)}${hills('#e8d9a0','#d9bd7f')}<ellipse cx="118" cy="222" rx="42" ry="30" fill="#cbb27f"/><path d="M84 206 q34 -16 68 0" stroke="#a5712e" stroke-width="4" fill="none"/><ellipse cx="282" cy="226" rx="44" ry="31" fill="#d9c28e"/><path d="M246 208 q36 -17 72 0" stroke="#a5712e" stroke-width="4" fill="none"/><ellipse cx="200" cy="238" rx="52" ry="34" fill="#cbb27f"/><path d="M156 218 q44 -20 88 0" stroke="#a5712e" stroke-width="4.4" fill="none"/><ellipse cx="200" cy="216" rx="40" ry="10" fill="#8a6a42"/><g class="anim-glow"><path d="M186 214 h28 l-4 -22 h-20Z" fill="#f5cf6a"/><rect x="182" y="188" width="36" height="6" rx="3" fill="#d9a83c"/><path d="M210 200 q14 2 10 12 q-2 6 -10 4" stroke="#d9a83c" stroke-width="3.4" fill="none"/></g>${sparks([[200,168,3,'#ffd34d'],[168,188,2.2,'#ffd34d',.7],[236,182,2.4,'#ffd34d',1.2],[120,150,2,'#fff',.5]])}`,'#ffe3a1','#fdf3d3','king_cup')},
brothers_meet(){return scene(`${sun(70,56,29)}${cloud(318,44,.6)}${hills('#e8d9a0','#d9bd7f')}<rect x="238" y="128" width="118" height="100" fill="#dcc084"/><path d="M230 130 h134 l-13 -22 h-108Z" fill="#b5441d"/><rect x="282" y="166" width="30" height="62" rx="13" fill="#8a5a24"/>${man(128,138,.92,'stand')}${man(196,168,.55,'stand')}${sparks([[90,120,2.2],[330,90,2,'#fff',.8]])}`,'#ffe3a1','#fdf3d3','brothers_meet')},
family_reunion(){return scene(`${sun(200,60,34)}${cloud(70,48,.6)}${cloud(330,40,.55)}${hills('#cde6a5','#a9d18a')}${camel(66,196,.66)}${camel(330,190,.6)}${man(150,168,.6,'stand')}${man(196,160,.66,'stand')}${man(244,168,.6,'stand')}${man(222,186,.42,'stand')}${palm(36,238,.55)}${palm(366,232,.5)}<g fill="#ef7d9b"><circle cx="110" cy="262" r="3.4"/><circle cx="296" cy="266" r="3.2"/></g>${bird(120,100,1)}${bird(282,92,.85)}${sparks([[200,120,2.4],[150,140,2,'#fff',.8]])}`,'#ffe3a1','#fdf3d3','family_reunion')},
idols_temple(){return scene(`${sun(330,52,28)}${cloud(84,44,.65)}${hills('#e8d9a0','#d9bd7f')}<rect x="96" y="216" width="208" height="16" rx="4" fill="#b09a7d"/><rect x="116" y="200" width="168" height="16" rx="4" fill="#c2ab8a"/><g fill="#9c8d7d"><path d="M138 200 v-44 a13 13 0 0 1 26 0 v44Z"/><path d="M186 200 v-58 a15 15 0 0 1 30 0 v58Z"/><path d="M240 200 v-44 a13 13 0 0 1 26 0 v44Z"/></g><path d="M0 262 Q200 248 400 260 V300 H0Z" fill="#d9bd7f"/>${bird(140,84,1)}${sparks([[70,180,2.2,'#ffe9a8'],[336,190,2,'#ffe9a8',.9]])}`,'#ffe3a1','#fdf3d3','idols_temple')},
ibrahim_call(){return scene(`${sun(64,54,28)}${cloud(316,42,.6)}${hills('#e8d9a0','#d9bd7f')}<rect x="226" y="188" width="140" height="12" rx="3" fill="#b09a7d"/><g fill="#9c8d7d"><path d="M246 188 v-32 a10 10 0 0 1 20 0 v32Z"/><path d="M282 188 v-42 a11 11 0 0 1 22 0 v42Z"/><path d="M322 188 v-32 a10 10 0 0 1 20 0 v32Z"/></g>${man(128,140,.95,'stand')}<path d="M0 268 Q200 254 400 266 V300 H0Z" fill="#d9bd7f"/>${bird(90,88,1)}`,'#ffe3a1','#fdf3d3','ibrahim_call')},
idols_broken(){return scene(`${cloud(84,44,.7)}${cloud(316,38,.6)}${hills('#e8d9a0','#d9bd7f')}<rect x="86" y="222" width="228" height="14" rx="4" fill="#b09a7d"/><path d="M262 222 v-72 a17 17 0 0 1 34 0 v72Z" fill="#9c8d7d"/><g fill="#a08a6e"><path d="M104 222 l16 -14 10 14Z"/><path d="M140 222 l12 -22 14 22Z"/><path d="M182 222 l18 -10 8 10Z"/><circle cx="228" cy="214" r="9"/></g><path d="M96 236 h208" stroke="#77685a" stroke-width="3.4"/><path d="M0 268 Q200 254 400 266 V300 H0Z" fill="#d9bd7f"/>${sparks([[150,150,2.2],[330,170,2,'#fff',.8]])}${bird(200,80,1)}`,'#ffe3a1','#fdf3d3','idols_broken')},
fire_distant(){return scene(`${cloud(80,44,.6)}${cloud(320,36,.5)}<path d="M0 216 Q120 176 240 200 T400 192 V300 H0Z" fill="#7a6a58"/><path d="M0 252 Q140 224 280 242 T400 238 V300 H0Z" fill="#5d4a38"/><circle class="anim-glow" cx="200" cy="168" r="52" fill="#f5a623" opacity=".35"/><g class="anim-glow"><path d="M200 108 q26 34 20 62 q-3 20 -20 26 q-17 -6 -20 -26 q-6 -28 20 -62Z" fill="#e2701d"/><path d="M200 132 q15 20 12 38 q-2 13 -12 17 q-10 -4 -12 -17 q-3 -18 12 -38Z" fill="#f5a623"/><path d="M200 152 q8 11 6 21 q-1 8 -6 10 q-5 -2 -6 -10 q-2 -10 6 -21Z" fill="#ffdf7e"/></g><path d="M168 200 h64" stroke="#4a3a2c" stroke-width="7" stroke-linecap="round"/><path d="M176 192 l48 12 M224 192 l-48 12" stroke="#4a3a2c" stroke-width="5" stroke-linecap="round"/>${sparks([[168,120,2.4,'#ffd34d'],[232,104,2.2,'#ffd34d',.7],[200,84,2.6,'#ffd34d',1.2],[150,150,2,'#ffd34d',1.6]])}`,'#caa27a','#8a6a4a','fire_distant')},
fire_cool(){return scene(`${sun(72,54,28)}${cloud(318,42,.6)}<path d="M0 240 Q200 220 400 236 V300 H0Z" fill="#97cc7e"/><path d="M0 268 Q200 252 400 264 V300 H0Z" fill="#7fb069"/><circle class="anim-glow" cx="248" cy="160" r="58" fill="#fff3c4" opacity=".55"/><g opacity=".9"><path d="M248 104 q22 30 17 54 q-3 17 -17 22 q-14 -5 -17 -22 q-5 -24 17 -54Z" fill="#ffd34d" opacity=".75"/><path d="M248 128 q12 17 10 32 q-2 11 -10 14 q-8 -3 -10 -14 q-2 -15 10 -32Z" fill="#fff3c4"/></g><g fill="#7fbf5f"><path d="M206 226 q-4 -18 4 -30 q10 12 4 30Z M292 230 q-4 -18 4 -30 q10 12 4 30Z"/></g><g fill="#ef7d9b"><circle cx="196" cy="238" r="4.4"/><circle cx="306" cy="242" r="4.2"/><circle cx="226" cy="248" r="3.8"/></g><g fill="#fff"><circle cx="282" cy="250" r="3.6"/><circle cx="168" cy="246" r="3.4"/></g>${man(112,148,.85,'stand')}${sparks([[248,84,2.6],[200,120,2.2,'#fff',.7],[300,110,2.2,'#fff',1.2]])}`,'#aee3ff','#fdf3d3','fire_cool')},
makkah_valley(){return scene(`${sun(200,56,32)}${cloud(72,50,.6)}${cloud(330,42,.55)}<path d="M0 190 L90 96 L170 190Z" fill="#c2ab8a"/><path d="M230 190 L316 104 L400 190Z" fill="#b09a7d"/><path d="M0 190 Q200 172 400 190 V300 H0Z" fill="#e6d3a3"/><path d="M0 240 Q200 224 400 238 V300 H0Z" fill="#dcc084"/><ellipse cx="200" cy="216" rx="70" ry="10" fill="#d9c28e"/>${bird(110,90,1)}${bird(292,80,.85)}${sparks([[140,160,2.2,'#ffe9a8'],[268,168,2,'#ffe9a8',.8]])}`,'#ffe3a1','#fdf3d3','makkah_valley')},
kaaba_build(){return scene(`${sun(66,54,29)}${cloud(316,42,.6)}${hills('#e8d9a0','#d9bd7f')}<path d="M142 236 v-64 h116 v64Z" fill="#b09a7d"/><path d="M142 196 h116 M142 216 h116 M171 172 v64 M200 172 v64 M229 172 v64" stroke="#8a7a68" stroke-width="3.4"/><path d="M136 174 h128" stroke="#77685a" stroke-width="5"/><ellipse cx="306" cy="228" rx="30" ry="16" fill="#9c8d7d"/><path d="M282 222 q24 -12 48 0" stroke="#77685a" stroke-width="3.4" fill="none"/>${man(96,150,.8,'carry')}${man(196,138,.88,'stand')}<rect x="52" y="238" width="40" height="7" rx="3" fill="#a08a6e"/><rect x="58" y="229" width="30" height="7" rx="3" fill="#b09a7d"/>${bird(300,84,1)}${sparks([[160,110,2.2],[250,100,2,'#fff',.8]])}`,'#ffe3a1','#fdf3d3','kaaba_build')},
safa_marwa(){return scene(`${sun(200,52,30)}${cloud(70,46,.6)}${cloud(332,40,.55)}<path d="M0 236 L96 128 Q130 104 168 128 L196 236Z" fill="#c2ab8a"/><path d="M204 236 L240 138 Q276 112 312 140 L400 236Z" fill="#b09a7d"/><path d="M0 236 Q200 220 400 236 V300 H0Z" fill="#e6d3a3"/><path d="M96 262 Q200 240 304 260" stroke="#d9c28e" stroke-width="12" fill="none" stroke-linecap="round"/>${woman(200,176,.5)}${bird(120,84,1)}${sparks([[150,180,2,'#ffe9a8'],[262,172,1.8,'#ffe9a8',.8]])}`,'#ffe3a1','#fdf3d3','safa_marwa')},
hajar_trust(){return scene(`${sun(320,54,28)}${cloud(80,44,.6)}<path d="M0 200 L110 116 L210 200Z" fill="#c2ab8a"/><path d="M250 200 L330 128 L400 200Z" fill="#b09a7d"/><path d="M0 200 Q200 186 400 200 V300 H0Z" fill="#e6d3a3"/>${man(238,158,.34,'walk')}${woman(120,128,.95)}<g transform="translate(176,238)"><ellipse cx="0" cy="0" rx="16" ry="10" fill="#8a5a24"/><circle cx="-6" cy="-4" r="3.4" fill="#6e4517"/><circle cx="4" cy="-5" r="3.4" fill="#6e4517"/><circle cx="-1" cy="2" r="3.4" fill="#7c4a1e"/></g><g transform="translate(212,246)"><path d="M0 6 q14 -10 20 2 q4 12 -6 18 q-14 6 -20 -4 q-4 -10 6 -16Z" fill="#a5712e"/><rect x="16" y="-2" width="8" height="11" rx="3" fill="#7c4f16"/></g>${bird(90,90,1)}`,'#ffe3a1','#fdf3d3','hajar_trust')},
zamzam_spring(){return scene(`${sun(66,54,29)}${cloud(316,42,.65)}<path d="M0 208 L100 120 L190 208Z" fill="#c2ab8a"/><path d="M230 208 L318 128 L400 208Z" fill="#b09a7d"/><path d="M0 208 Q200 194 400 208 V300 H0Z" fill="#e6d3a3"/><ellipse cx="200" cy="252" rx="86" ry="17" fill="#3f8fbf"/><ellipse class="anim-spark" cx="176" cy="248" rx="22" ry="5" fill="#bde6ff"/><ellipse class="anim-spark" cx="228" cy="256" rx="16" ry="4" fill="#bde6ff" style="animation-delay:1s"/><g stroke="#7ec3ee" stroke-width="5" fill="none" stroke-linecap="round"><path class="anim-spark" d="M200 244 q-4 -22 0 -36"/><path class="anim-spark" style="animation-delay:.5s" d="M186 246 q-12 -18 -10 -32"/><path class="anim-spark" style="animation-delay:1.1s" d="M214 246 q12 -18 10 -32"/></g><circle class="anim-bub" cx="200" cy="238" r="4" fill="#dff3ff"/><circle class="anim-bub" style="animation-delay:1.4s" cx="188" cy="242" r="3" fill="#dff3ff"/><circle cx="120" cy="238" r="9" fill="#9c8d7d"/><circle cx="288" cy="242" r="11" fill="#9c8d7d"/>${bird(140,90,1)}${bird(268,80,.85)}`,'#ffe3a1','#fdf3d3','zamzam_spring')},
makkah_grows(){return scene(`${sun(70,56,29)}${cloud(318,44,.65)}<path d="M0 214 Q200 198 400 212 V300 H0Z" fill="#e6d3a3"/><ellipse cx="118" cy="238" rx="52" ry="12" fill="#3f8fbf"/><ellipse class="anim-spark" cx="104" cy="235" rx="14" ry="3.4" fill="#bde6ff"/><path d="M196 236 l16 -26 16 26Z" fill="#fff7dd"/><path d="M196 236 h32" stroke="#caa25e" stroke-width="3"/><path d="M252 240 l14 -22 14 22Z" fill="#f3e2b8"/><rect x="306" y="200" width="52" height="38" fill="#e6d3a3"/><path d="M306 200 a26 19 0 0 1 52 0Z" fill="#caa25e"/><rect x="324" y="216" width="14" height="22" rx="6" fill="#8a5a24"/>${palm(168,232,.5)}<g class="anim-bob">${bird(110,120,1.1)}${bird(160,100,.9)}${bird(220,116,1)}${bird(272,96,.85)}</g>${sparks([[330,150,2.2],[80,170,2,'#fff',.8]])}`,'#ffe3a1','#fdf3d3','makkah_grows')},
madyan_well(){return scene(`${sun(64,52,28)}${cloud(316,42,.65)}${hills('#cde6a5','#a9d18a')}${well(150,116,1.05)}${palm(316,120,.8)}${palm(52,236,.5)}${sheep(262,208,.72)}${sheep(310,222,.64,true)}${sheep(228,226,.58)}${man(356,158,.4,'stand')}${man(84,190,.34,'stand')}${bird(210,76,1)}${sparks([[196,206,2.2,'#bde6ff'],[120,232,2,'#bde6ff',.8]])}`,'#aee3ff','#fdf3d3','madyan_well')},
two_gardens(){return scene(`${sun(200,50,29)}${cloud(72,44,.6)}${cloud(330,38,.55)}<path d="M0 150 Q200 138 400 150 V300 H0Z" fill="#8fbc74"/><path d="M168 300 Q182 220 172 168 Q200 190 228 170 Q218 224 232 300Z" fill="#3f8fbf"/><path d="M176 168 Q200 190 224 170" stroke="#bde6ff" stroke-width="4" fill="none"/><g stroke="#7a4a21" stroke-width="5" stroke-linecap="round"><path d="M52 236 v-52 M104 242 v-58 M300 240 v-56 M352 234 v-50"/></g><g stroke="#4e9b47" stroke-width="4" fill="none"><path d="M52 190 q26 -14 52 -4 M104 190 q24 -12 46 -2 M300 190 q24 -14 50 -4 M352 190 q22 -10 40 -2"/></g><g fill="#7a5b99"><circle cx="66" cy="200" r="5"/><circle cx="88" cy="206" r="5"/><circle cx="118" cy="198" r="5"/><circle cx="312" cy="202" r="5"/><circle cx="336" cy="196" r="5"/><circle cx="362" cy="204" r="5"/></g>${palm(140,238,.62)}${palm(268,242,.58)}<g fill="#ef7d9b"><circle cx="80" cy="268" r="3.6"/><circle cx="322" cy="272" r="3.4"/></g>${bird(150,92,1)}${bird(258,84,.85)}`,'#aee3ff','#fdf3d3','two_gardens')},
garden_river(){return scene(`${sun(70,54,28)}${cloud(318,42,.6)}${hills('#a9d18a','#8fbc74')}<path d="M120 300 Q150 220 138 160 Q200 190 262 164 Q248 226 268 300Z" fill="#3f8fbf"/><path d="M150 220 q14 8 28 2 M168 258 q14 8 28 2" stroke="#bde6ff" stroke-width="4" fill="none" opacity=".8"/><path d="M52 250 V170" stroke="#7a4a21" stroke-width="7" stroke-linecap="round"/><path d="M52 176 q30 -18 58 -8 M52 196 q26 -12 50 -4" stroke="#4e9b47" stroke-width="5" fill="none"/><g fill="#7a5b99"><circle cx="76" cy="182" r="5.6"/><circle cx="94" cy="190" r="5.6"/><circle cx="84" cy="198" r="5.6"/></g>${palm(330,244,.66)}<g fill="#ef7d9b"><circle cx="90" cy="272" r="3.6"/><circle cx="310" cy="278" r="3.4"/></g><g fill="#fff"><circle cx="200" cy="282" r="3"/></g>${leafP(150,120,.8)}${bird(220,84,1)}`,'#aee3ff','#fdf3d3','garden_river')},
gardens_withered(){return scene(`${cloud(90,46,.75)}${cloud(310,38,.6)}<path d="M0 150 Q200 140 400 150 V300 H0Z" fill="#c9bd8f"/><path d="M168 300 Q182 220 172 168 Q200 190 228 170 Q218 224 232 300Z" fill="#d9c8a8"/><path d="M182 210 q18 8 36 0 M186 252 q16 8 32 0" stroke="#b09a7d" stroke-width="3.4" fill="none"/><g stroke="#8a7a5a" stroke-width="5" stroke-linecap="round"><path d="M52 240 v-48 M104 246 v-52 M300 244 v-50 M352 238 v-44"/></g><g stroke="#a89a68" stroke-width="4" fill="none"><path d="M52 196 q24 12 50 4 M104 200 q22 10 44 2 M300 198 q22 12 48 4 M352 198 q20 10 38 2"/></g><path d="M140 246 v-34 M268 250 v-30" stroke="#b09a7d" stroke-width="6" stroke-linecap="round"/><path d="M140 214 q-14 4 -22 -4 M140 214 q14 4 22 -4 M268 222 q-12 4 -20 -4 M268 222 q12 4 20 -4" stroke="#a89a68" stroke-width="4" fill="none"/>${leafP(120,180,.8,'#c9bd8f')}${leafP(280,160,.7,'#bfae7e')}${sparks([[200,110,2.2,'#fff'],[90,130,2,'#fff',.8]])}`,'#d9cdb2','#e8dfc8','gardens_withered')},
market_shop(){return scene(`${sun(66,54,28)}${cloud(316,42,.65)}${hills('#e8d9a0','#d9bd7f')}<rect x="104" y="138" width="192" height="14" fill="#b5441d"/><path d="M104 138 l14 -22 h164 l14 22Z" fill="#c96f2e"/><path d="M118 152 v74 M282 152 v74" stroke="#8a5a24" stroke-width="7"/><rect x="112" y="226" width="176" height="12" rx="4" fill="#a5712e"/><ellipse cx="146" cy="212" rx="20" ry="14" fill="#cbb27f"/><path d="M130 202 q16 -9 32 0" stroke="#a5712e" stroke-width="3" fill="none"/><ellipse cx="196" cy="216" rx="18" ry="12" fill="#d9c28e"/><circle cx="248" cy="206" r="13" fill="#e2701d"/><circle cx="264" cy="210" r="11" fill="#f5a623"/><g transform="translate(322,168)"><path d="M0 0 v44" stroke="#7c5a2e" stroke-width="4"/><path d="M-20 6 L0 0 L20 6" stroke="#7c5a2e" stroke-width="3" fill="none"/><path d="M-20 6 l-7 12 h14Z" fill="#d9a83c"/><path d="M20 6 l-7 12 h14Z" fill="#d9a83c"/><path d="M-10 44 h20" stroke="#7c5a2e" stroke-width="4" stroke-linecap="round"/></g>${bird(160,84,1)}${sparks([[90,180,2.2],[250,120,2,'#fff',.8]])}`,'#ffe3a1','#fdf3d3','market_shop')},
cloud_land(){return scene(`${sun(72,56,27)}<path d="M0 208 Q200 192 400 206 V300 H0Z" fill="#e6d3a3"/><path d="M0 252 Q200 238 400 250 V300 H0Z" fill="#dcc084"/><path d="M60 232 l30 -5 M180 244 l34 -5 M300 230 l30 -5" stroke="#b98d4f" stroke-width="3.6" stroke-linecap="round"/><g class="anim-cloud"><g transform="translate(212,86) scale(1.5)"><ellipse cx="0" cy="0" rx="34" ry="15" fill="#fff"/><ellipse cx="-20" cy="4" rx="22" ry="11" fill="#fff"/><ellipse cx="20" cy="4" rx="24" ry="12" fill="#fff"/></g></g>${man(120,168,.5,'walk')}${sparks([[300,180,2.2,'#ffe9a8'],[90,150,2,'#ffe9a8',.8]])}`,'#aee3ff','#fdf3d3','cloud_land')},
rain_rocks(){return scene(`${cloud(200,54,1.35)}${cloud(76,40,.6)}<g stroke="#7ec3ee" stroke-width="3" stroke-linecap="round"><path class="anim-rain" d="M150 108 l-7 16 M190 100 l-7 16 M230 108 l-7 16 M268 98 l-7 16"/><path class="anim-rain" style="animation-delay:.5s" d="M170 124 l-7 16 M248 122 l-7 16"/></g><path d="M0 216 Q200 202 400 214 V300 H0Z" fill="#c9bd8f"/><path d="M140 300 Q168 246 158 220 Q200 240 242 222 Q232 250 244 300Z" fill="#3f8fbf"/><path d="M168 252 q14 8 28 2 M172 278 q14 8 28 2" stroke="#bde6ff" stroke-width="4" fill="none" opacity=".85"/><circle cx="96" cy="238" r="17" fill="#9c8d7d"/><circle cx="308" cy="244" r="20" fill="#9c8d7d"/><circle cx="262" cy="228" r="11" fill="#a08a6e"/><circle cx="128" cy="222" r="10" fill="#a08a6e"/>${sparks([[200,262,2.4,'#bde6ff'],[176,238,2,'#bde6ff',.8]])}`,'#b9cfe0','#e8f6ff','rain_rocks')},
garden_farmer(){return scene(`${sun(66,54,29)}${cloud(316,42,.65)}${hills('#a9d18a','#8fbc74')}<path d="M150 300 Q168 236 158 200 Q200 220 242 202 Q232 240 246 300Z" fill="#3f8fbf"/><path d="M166 240 q14 8 28 2" stroke="#bde6ff" stroke-width="4" fill="none" opacity=".85"/><g stroke="#4e9b47" stroke-width="4" stroke-linecap="round"><path d="M66 252 v-30 M96 258 v-34 M300 254 v-32 M330 248 v-28"/></g><g fill="#7fbf5f"><circle cx="66" cy="216" r="7"/><circle cx="96" cy="218" r="7"/><circle cx="300" cy="216" r="7"/><circle cx="330" cy="214" r="7"/></g>${man(196,128,.8,'stand')}<path d="M238 196 L262 240" stroke="#7c4a1e" stroke-width="5" stroke-linecap="round"/><path d="M262 240 l12 10 -14 4 -6 -10Z" fill="#9c8d7d"/>${palm(56,240,.55)}<g fill="#ef7d9b"><circle cx="120" cy="272" r="3.4"/><circle cx="292" cy="276" r="3.2"/></g>${bird(160,88,1)}`,'#aee3ff','#fdf3d3','garden_farmer')},
ride_teach(){return scene(`${sun(330,52,27)}${cloud(80,42,.65)}${hills('#e8d9a0','#d9bd7f')}<g opacity=".8"><rect x="30" y="164" width="56" height="66" fill="#e6d3a3"/><path d="M30 164 a28 20 0 0 1 56 0Z" fill="#caa25e"/><rect x="316" y="170" width="50" height="60" fill="#dcc084"/><path d="M316 170 a25 18 0 0 1 50 0Z" fill="#b98d4f"/></g>${donkey(200,178,1.15)}${man(178,84,.62,'sit')}${man(228,102,.44,'sit')}${palm(120,238,.55)}${bird(180,80,1)}`,'#ffe3a1','#fdf3d3','ride_teach')},
doors_learn(){return scene(`${sun(64,54,28)}${cloud(316,42,.6)}${hills('#e8d9a0','#d9bd7f')}<rect x="52" y="128" width="296" height="112" fill="#fdf6da"/><path d="M44 130 h312 l-12 -22 h-288Z" fill="#b5441d"/><g fill="#8a5a24"><rect x="76" y="168" width="34" height="72" rx="15"/><rect x="140" y="168" width="34" height="72" rx="15"/><rect x="204" y="168" width="34" height="72" rx="15"/><rect x="268" y="168" width="34" height="72" rx="15"/></g><g fill="#a5712e"><rect x="82" y="176" width="22" height="56" rx="10"/><rect x="146" y="176" width="22" height="56" rx="10"/><rect x="210" y="176" width="22" height="56" rx="10"/><rect x="274" y="176" width="22" height="56" rx="10"/></g>${man(330,196,.42,'sit')}${palm(36,238,.5)}${bird(170,80,1)}${sparks([[120,140,2],[280,146,1.8,'#fff',.8]])}`,'#ffe3a1','#fdf3d3','doors_learn')},
/* ---- batch 4 scenes (Zain + Layan + the wise owl; home & daily life) ---- */
owl_tree(){return scene(`${moon(330,52,22)}${star5(70,60,7)}${star5(150,40,5)}${star5(250,80,6)}<path d="M120 300 Q130 190 118 110" stroke="#7a4a21" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M122 160 Q180 140 224 148 M120 130 Q70 110 44 118" stroke="#7a4a21" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="118" cy="78" rx="92" ry="42" fill="#6db45e"/><ellipse cx="52" cy="96" rx="44" ry="26" fill="#7fbf5f"/><ellipse cx="186" cy="92" rx="46" ry="27" fill="#5da352"/>${owl(196,128,1)}${hills('#a9d18a','#8fbc74')}${bird(90,120,1)}${sparks([[260,180,2.4,'#ffe9a8'],[60,200,2,'#fff',.8]])}`,'#aee3ff','#fdf3d3','owl_tree')},
wudu_tap(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#bfe3f0"/><path d="M0 120 h400 M0 180 h400" stroke="#8ec6dd" stroke-width="3" opacity=".6"/><rect x="90" y="150" width="220" height="120" rx="14" fill="#fff7dd"/><ellipse cx="200" cy="158" rx="96" ry="14" fill="#8ec6dd"/><ellipse class="anim-spark" cx="180" cy="156" rx="20" ry="4" fill="#dff3ff"/><path d="M196 60 v34" stroke="#7a9a5b" stroke-width="10" stroke-linecap="round"/><path d="M196 62 h34 q10 0 10 10 v10" stroke="#9c8d7d" stroke-width="9" fill="none" stroke-linecap="round"/><path class="anim-rain" d="M238 84 v62" stroke="#7ec3ee" stroke-width="8" stroke-linecap="round"/><path class="anim-rain" d="M230 88 v44 M246 90 v40" stroke="#7ec3ee" stroke-width="4" stroke-linecap="round"/><ellipse cx="238" cy="150" rx="16" ry="4" fill="#dff3ff"/>${child(150,150,.9,'#3f8fbf')}${child(262,158,.85,'#ef7d9b',true)}${sparks([[120,100,2.4,'#bde6ff'],[300,90,2.2,'#bde6ff',.8]])}`,'#bfe3f0','#e8f6ff','wudu_tap')},
home_interior(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#fdf6da"/><rect x="46" y="52" width="104" height="118" rx="10" fill="#aee3ff"/><path d="M98 52 v118 M46 111 h104" stroke="#fff7dd" stroke-width="7"/><circle class="anim-glow" cx="80" cy="82" r="16" fill="#ffcf4d"/><path d="M0 240 h400" stroke="#caa25e" stroke-width="6"/><rect x="60" y="196" width="280" height="104" rx="12" fill="#ef7d9b" opacity=".35"/><ellipse cx="200" cy="248" rx="130" ry="16" fill="#c96f2e" opacity=".3"/><rect x="248" y="180" width="96" height="60" rx="10" fill="#7fbf5f"/><rect x="248" y="168" width="96" height="14" rx="6" fill="#5da352"/><path d="M296 168 v-22 M296 146 q-14 -8 -24 2 M296 146 q14 -8 24 2" stroke="#4e9b47" stroke-width="4" fill="none"/><g transform="translate(360,220)"><rect x="-12" y="0" width="24" height="20" rx="4" fill="#b5441d"/><path d="M0 0 q-10 -18 0 -30 q10 12 0 30Z" fill="#4e9b47"/></g>${child(150,168,.85,'#3f8fbf')}${child(216,172,.8,'#ef7d9b',true)}${sparks([[300,90,2.2,'#ffe9a8'],[60,200,2,'#fff',.8]])}`,'#fdf6da','#f3e2b8','home_interior')},
mosque_far(){return scene(`${sun(70,56,28)}${cloud(300,44,.7)}${hills('#cde6a5','#a9d18a')}<g><rect x="150" y="150" width="100" height="90" fill="#fdf6da"/><path d="M150 150 a50 38 0 0 1 100 0Z" fill="#3f8fbf"/><rect x="196" y="96" width="8" height="18" fill="#f5a623"/><path d="M200 96 a9 9 0 1 0 6 15 a7 7 0 1 1 -6 -15Z" fill="#f5cf6a"/><rect x="258" y="110" width="16" height="130" fill="#e6d3a3"/><path d="M258 110 a8 10 0 0 1 16 0Z" fill="#b98d4f"/><rect x="172" y="190" width="18" height="50" rx="9" fill="#8a5a24"/><rect x="212" y="190" width="18" height="50" rx="9" fill="#8a5a24"/><path d="M262 140 h8 M262 168 h8" stroke="#8a5a24" stroke-width="3"/></g>${bird(90,90,1)}${bird(320,80,.85)}${sparks([[120,160,2.2,'#fff'],[300,150,2,'#fff',.8]])}`,'#aee3ff','#fdf3d3','mosque_far')},
prayer_rug(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#fdf6da"/><rect x="52" y="56" width="96" height="112" rx="10" fill="#aee3ff"/><path d="M100 56 v112 M52 112 h96" stroke="#fff7dd" stroke-width="6"/><circle class="anim-glow" cx="82" cy="84" r="14" fill="#ffcf4d"/><path d="M0 232 Q200 218 400 232 V300 H0Z" fill="#e6d3a3"/><path d="M110 232 L150 292 L250 292 L290 232Z" fill="#b5441d" stroke="#f5cf6a" stroke-width="3" stroke-linejoin="round"/><path d="M130 232 L160 292 L240 292 L270 232Z" fill="#c96f2e"/><path d="M200 236 q-16 0 -16 16 v10 h32 v-10 q0 -16 -16 -16Z" fill="#f5cf6a" opacity=".85"/><path d="M150 292 L250 292" stroke="#f5cf6a" stroke-width="3"/><path d="M156 292 l-3 8 M176 292 l-3 8 M196 292 l-3 8 M216 292 l-3 8 M236 292 l-3 8" stroke="#f5cf6a" stroke-width="2"/>${man(168,176,.62,'kneel')}${child(240,194,.6,'#3f8fbf')}${sparks([[320,120,2.4,'#ffe9a8'],[60,200,2,'#fff',.8]])}`,'#fdf6da','#f3e2b8','prayer_rug')},
ramadan_crescent(){return scene(`<defs><mask id="cres"><rect width="400" height="300" fill="white"/><circle cx="214" cy="70" r="32" fill="black"/></mask></defs><circle cx="200" cy="80" r="34" fill="#fdf3d3" mask="url(#cres)"/>${star5(70,60,8)}${star5(330,70,7)}${star5(120,130,6)}${star5(290,130,5)}${star5(180,40,5)}<g><path d="M60 0 v52 M340 0 v44" stroke="#8a5a24" stroke-width="3"/><path d="M60 52 l-14 20 h28Z" fill="#f5a623"/><rect x="48" y="72" width="24" height="30" rx="6" fill="#f5cf6a"/><circle class="anim-glow" cx="60" cy="87" r="8" fill="#ffe9a8"/><path d="M340 44 l-12 18 h24Z" fill="#f5a623"/><rect x="330" y="62" width="20" height="26" rx="5" fill="#f5cf6a"/><circle class="anim-glow" cx="340" cy="75" r="7" fill="#ffe9a8"/></g>${hills('#5d7d8a','#4a6a76')}${sparks([[150,200,2.4,'#ffe9a8'],[260,190,2.2,'#ffe9a8',.8],[90,240,2,'#fff',.6]])}`,'#2e3a5e','#7a6a9a','ramadan_crescent')},
iftar_table(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#fdf6da"/><rect x="52" y="56" width="96" height="112" rx="10" fill="#aee3ff"/><path d="M100 56 v112 M52 112 h96" stroke="#fff7dd" stroke-width="6"/><circle class="anim-glow" cx="82" cy="84" r="14" fill="#ffcf4d"/><rect x="70" y="196" width="260" height="16" rx="6" fill="#a5712e"/><rect x="86" y="212" width="10" height="52" fill="#8a5a24"/><rect x="304" y="212" width="10" height="52" fill="#8a5a24"/><ellipse cx="140" cy="192" rx="30" ry="8" fill="#fff7dd"/><circle cx="128" cy="188" r="6" fill="#8a5a24"/><circle cx="144" cy="186" r="6" fill="#7a4a21"/><circle cx="156" cy="189" r="6" fill="#8a5a24"/><ellipse cx="230" cy="192" rx="24" ry="7" fill="#ef7d9b"/><circle cx="280" cy="186" r="9" fill="#f5a623"/><g transform="translate(200,168)"><path d="M-12 10 h24 l-4 16 h-16Z" fill="#3f8fbf"/><rect x="-14" y="6" width="28" height="6" rx="3" fill="#7ec3ee"/></g>${man(120,120,.55,'sit')}${woman(292,124,.55)}${child(176,150,.5,'#3f8fbf')}${child(226,152,.48,'#ef7d9b',true)}${sparks([[330,90,2.2,'#ffe9a8'],[60,200,2,'#fff',.8]])}`,'#fdf6da','#f3e2b8','iftar_table')},
family_table(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#fdf6da"/><rect x="52" y="56" width="96" height="112" rx="10" fill="#aee3ff"/><path d="M100 56 v112 M52 112 h96" stroke="#fff7dd" stroke-width="6"/><circle class="anim-glow" cx="82" cy="84" r="14" fill="#ffcf4d"/><rect x="70" y="196" width="260" height="16" rx="6" fill="#a5712e"/><rect x="86" y="212" width="10" height="52" fill="#8a5a24"/><rect x="304" y="212" width="10" height="52" fill="#8a5a24"/><ellipse cx="140" cy="192" rx="28" ry="8" fill="#fff7dd"/><ellipse cx="150" cy="190" rx="14" ry="4" fill="#f5a623"/><ellipse cx="230" cy="192" rx="26" ry="8" fill="#fff7dd"/><circle cx="230" cy="190" r="7" fill="#e2701d"/><rect x="272" y="172" width="16" height="20" rx="4" fill="#3f8fbf"/><rect x="108" y="174" width="14" height="18" rx="4" fill="#7ec3ee"/>${woman(120,124,.55)}${child(196,148,.52,'#ef7d9b',true)}${child(248,150,.5,'#3f8fbf')}${sparks([[330,90,2.2,'#ffe9a8'],[60,200,2,'#fff',.8]])}`,'#fdf6da','#f3e2b8','family_table')},
egypt_street(){return scene(`${sun(200,54,30)}${cloud(80,44,.7)}${cloud(320,36,.55)}<g opacity=".9"><rect x="16" y="130" width="70" height="110" fill="#e6d3a3"/><path d="M16 130 a35 24 0 0 1 70 0Z" fill="#caa25e"/><rect x="314" y="138" width="70" height="102" fill="#dcc084"/><path d="M314 138 a35 22 0 0 1 70 0Z" fill="#b98d4f"/><rect x="36" y="168" width="14" height="22" rx="6" fill="#8a5a24"/><rect x="334" y="172" width="14" height="22" rx="6" fill="#8a5a24"/></g><path d="M150 300 Q190 240 200 200 T226 140" stroke="#d9bd7f" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M150 300 Q190 240 200 200 T226 140" stroke="#e6d3a3" stroke-width="16" fill="none" stroke-linecap="round"/>${woman(168,132,.6)}${child(216,158,.55,'#3f8fbf')}${man(262,142,.42,'walk')}${palm(110,238,.55)}${palm(300,240,.5)}${bird(140,90,1)}${bird(260,80,.85)}`,'#aee3ff','#fdf3d3','egypt_street')},
broken_vase(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#fdf6da"/><path d="M0 232 Q200 218 400 232 V300 H0Z" fill="#e6d3a3"/><rect x="52" y="56" width="96" height="112" rx="10" fill="#aee3ff"/><path d="M100 56 v112 M52 112 h96" stroke="#fff7dd" stroke-width="6"/><circle cx="120" cy="238" r="16" fill="#ef7d9b"/><path d="M104 238 l32 0 M120 222 l0 32" stroke="#fff" stroke-width="3"/><g transform="translate(260,232)"><path d="M-16 0 l6 -14 8 4 -4 12Z" fill="#3f8fbf"/><path d="M6 -2 l10 -8 6 8 -8 6Z" fill="#3f8fbf"/><path d="M-4 4 l12 -2 2 8 -12 2Z" fill="#3f8fbf"/><path d="M-24 6 l8 -4 4 8 -10 2Z" fill="#3f8fbf"/></g><circle cx="316" cy="246" r="10" fill="#f5a623"/><path d="M306 246 h20 M316 236 v20" stroke="#e2701d" stroke-width="2.4"/>${woman(150,138,.62)}${child(196,158,.58,'#ef7d9b',true)}${sparks([[320,90,2.2,'#ffe9a8'],[60,200,2,'#fff',.8]])}`,'#fdf6da','#f3e2b8','broken_vase')},
market_bags(){return scene(`${sun(70,54,28)}${cloud(310,42,.65)}${hills('#e8d9a0','#d9bd7f')}<rect x="150" y="120" width="100" height="120" fill="#fdf6da"/><path d="M142 122 h116 l-10 -20 h-96Z" fill="#b5441d"/><rect x="182" y="170" width="36" height="70" rx="16" fill="#8a5a24"/><rect x="190" y="178" width="20" height="54" rx="10" fill="#a5712e"/><g transform="translate(120,236)"><path d="M0 0 l-8 -22 h16Z" fill="#d9a83c"/><path d="M-8 -22 q8 -8 16 0" stroke="#8a5a24" stroke-width="3" fill="none"/></g><g transform="translate(290,238)"><path d="M0 0 l-8 -22 h16Z" fill="#c96f2e"/><path d="M-8 -22 q8 -8 16 0" stroke="#8a5a24" stroke-width="3" fill="none"/></g><circle cx="150" cy="240" r="8" fill="#e2701d"/><circle cx="262" cy="244" r="7" fill="#f5a623"/>${woman(196,128,.58)}${child(150,158,.55,'#3f8fbf')}${bird(100,90,1)}${bird(300,80,.85)}`,'#ffe3a1','#fdf3d3','market_bags')},
bedroom_night(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#3a3a5e"/><rect x="52" y="52" width="100" height="110" rx="10" fill="#2e3a5e"/><path d="M102 52 v110 M52 107 h100" stroke="#7a6a9a" stroke-width="6"/><circle cx="82" cy="82" r="18" fill="#fdf3d3"/><circle cx="92" cy="76" r="15" fill="#2e3a5e"/><rect x="40" y="210" width="150" height="60" rx="10" fill="#8a5a24"/><rect x="216" y="210" width="150" height="60" rx="10" fill="#8a5a24"/><rect x="40" y="196" width="150" height="18" rx="8" fill="#fff7dd"/><rect x="216" y="196" width="150" height="18" rx="8" fill="#fff7dd"/>${sleeper(108,196,1,'#7a6a9a',true)}${sleeper(282,198,1,'#5d7d8a')}${star5(200,60,6)}${star5(330,120,5)}${star5(300,50,4)}`,'#3a3a5e','#2e3a5e','bedroom_night')},
morning_window(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#fdf6da"/><rect x="52" y="52" width="110" height="120" rx="10" fill="#aee3ff"/><path d="M107 52 v120 M52 112 h110" stroke="#fff7dd" stroke-width="7"/><g class="anim-glow"><circle cx="88" cy="86" r="22" fill="#ffcf4d"/></g><polygon points="107,112 40,300 190,300" fill="#ffe9a8" opacity=".35"/><rect x="40" y="210" width="150" height="60" rx="10" fill="#8a5a24"/><rect x="216" y="210" width="150" height="60" rx="10" fill="#8a5a24"/><rect x="40" y="196" width="150" height="18" rx="8" fill="#fff7dd"/><rect x="216" y="196" width="150" height="18" rx="8" fill="#fff7dd"/>${child(120,150,.62,'#3f8fbf')}${child(280,152,.6,'#ef7d9b',true)}${sparks([[330,90,2.4,'#ffe9a8'],[250,140,2,'#fff',.8]])}`,'#fdf6da','#f3e2b8','morning_window')},
quran_read(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#fdf6da"/><rect x="52" y="56" width="96" height="112" rx="10" fill="#aee3ff"/><path d="M100 56 v112 M52 112 h96" stroke="#fff7dd" stroke-width="6"/><circle class="anim-glow" cx="82" cy="84" r="14" fill="#ffcf4d"/><circle class="anim-glow" cx="200" cy="150" r="70" fill="#ffe9a8" opacity=".45"/><path d="M0 232 Q200 218 400 232 V300 H0Z" fill="#e6d3a3"/><g transform="translate(200,196)"><path d="M-52 0 L-52 26 L52 26 L52 0 L0 12Z" fill="#8a5a24"/><path d="M-48 -22 Q-24 -30 0 -8 Q24 -30 48 -22 L48 0 L0 12 L-48 0Z" fill="#fff7dd"/><path d="M0 -8 v20" stroke="#caa25e" stroke-width="3"/><path d="M-36 -16 h28 M-36 -8 h28 M12 -16 h28 M12 -8 h28" stroke="#b09a7d" stroke-width="2.4"/></g>${woman(130,140,.6)}${child(268,156,.58,'#ef7d9b',true)}${sparks([[320,90,2.4,'#ffe9a8'],[70,200,2,'#fff',.8]])}`,'#fdf6da','#f3e2b8','quran_read')},
money_box(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#fdf6da"/><path d="M0 232 Q200 218 400 232 V300 H0Z" fill="#e6d3a3"/><rect x="120" y="196" width="160" height="14" rx="6" fill="#a5712e"/><rect x="136" y="210" width="10" height="50" fill="#8a5a24"/><rect x="254" y="210" width="10" height="50" fill="#8a5a24"/><g transform="translate(200,150)"><ellipse cx="0" cy="0" rx="52" ry="40" fill="#ef7d9b"/><ellipse cx="0" cy="-6" rx="40" ry="28" fill="#f5a3ba"/><rect x="-14" y="-44" width="28" height="8" rx="4" fill="#8a5a24"/><circle cx="-34" cy="-18" r="7" fill="#f5a623"/><circle cx="34" cy="-22" r="7" fill="#f5cf6a"/><circle cx="0" cy="-32" r="6" fill="#f5a623"/></g><g class="anim-bob"><circle cx="150" cy="96" r="9" fill="#f5a623"/><circle cx="252" cy="88" r="8" fill="#f5cf6a"/></g>${sparks([[120,120,2.6,'#ffe9a8'],[280,120,2.4,'#ffe9a8',.8],[200,70,2.8,'#fff',1.2]])}${child(90,168,.55,'#3f8fbf')}${child(310,170,.52,'#ef7d9b',true)}`,'#fdf6da','#f3e2b8','money_box')},
egypt_market(){return scene(`${sun(66,54,28)}${cloud(316,42,.65)}${hills('#e8d9a0','#d9bd7f')}<rect x="60" y="138" width="130" height="14" fill="#b5441d"/><path d="M60 138 l12 -20 h116 l12 20Z" fill="#c96f2e"/><path d="M74 152 v74 M176 152 v74" stroke="#8a5a24" stroke-width="7"/><rect x="66" y="226" width="122" height="12" rx="4" fill="#a5712e"/><circle cx="100" cy="206" r="11" fill="#e2701d"/><circle cx="124" cy="210" r="10" fill="#f5a623"/><circle cx="148" cy="206" r="10" fill="#7fbf5f"/><circle cx="168" cy="210" r="9" fill="#ef7d9b"/><rect x="216" y="138" width="130" height="14" fill="#3f8fbf"/><path d="M216 138 l12 -20 h116 l12 20Z" fill="#2c5d84"/><path d="M230 152 v74 M332 152 v74" stroke="#8a5a24" stroke-width="7"/><rect x="222" y="226" width="122" height="12" rx="4" fill="#a5712e"/><ellipse cx="256" cy="210" rx="16" ry="11" fill="#cbb27f"/><ellipse cx="300" cy="212" rx="14" ry="10" fill="#d9c28e"/><circle cx="326" cy="208" r="10" fill="#f5a623"/>${man(200,140,.5,'stand')}${child(120,168,.5,'#3f8fbf')}${bird(180,84,1)}${sparks([[90,120,2.2],[300,100,2,'#fff',.8]])}`,'#ffe3a1','#fdf3d3','egypt_market')},
gift_toy(){return scene(`${cloud(84,44,.55)}${cloud(316,38,.5)}${hills('#cde6a5','#a9d18a')}<circle class="anim-glow" cx="200" cy="142" r="60" fill="#ffe9a8" opacity=".55"/><g transform="translate(200,150)"><circle cx="0" cy="-34" r="16" fill="#4a3220"/><path d="M-16 -38 a16 16 0 0 1 32 0 l0 6 q-16 6 -32 0Z" fill="#4a3220"/><path d="M-4 -50 q6 -8 12 -2 q-4 8 -12 2Z" fill="#ef7d9b"/><path d="M-14 -22 Q-18 6 -20 30 L20 30 Q18 6 14 -22 Q0 -28 -14 -22Z" fill="#ef7d9b"/><path d="M-14 -14 Q-26 0 -22 16" stroke="#ef7d9b" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M14 -14 Q26 0 22 16" stroke="#ef7d9b" stroke-width="8" fill="none" stroke-linecap="round"/></g>${palmHand(120,120,1,150)}${palmHand(286,200,1.1,-16)}<circle cx="110" cy="238" r="13" fill="#3f8fbf"/><path d="M97 238 h26 M110 225 v26" stroke="#fff" stroke-width="3"/>${sparks([[160,110,3],[250,90,2.6,'#fff',.8],[200,60,2.8,'#fff',1.3]])}`,'#ffe3a1','#fdf3d3','gift_toy')},
/* ---- batch-6 scenes (Hud, the Garden, Dhulqarnayn, the Companions) ---- */
wind_cloud(){return scene(`${hills('#e8d9a0','#d9bd7f')}<path d="M0 262 Q200 246 400 260 V300 H0Z" fill="#e6c39a"/><g class="anim-cloud" style="animation-duration:16s"><ellipse cx="150" cy="86" rx="118" ry="40" fill="#7d8aa0"/><ellipse cx="96" cy="102" rx="76" ry="30" fill="#6e7a8c"/><ellipse cx="212" cy="104" rx="84" ry="32" fill="#8794a8"/><ellipse cx="150" cy="64" rx="66" ry="28" fill="#95a2b5"/></g><g stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"><path d="M60 168 q60 -12 120 -4 M40 200 q70 -12 140 -2 M84 232 q56 -10 110 -2"/></g><path d="M322 268 q-4 -34 -22 -50" stroke="#4e9b47" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M300 220 q-26 -12 -40 -2 M302 224 q-20 -20 -36 -20 M304 226 q-8 -24 -22 -30" stroke="#4e9b47" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse class="anim-spark" cx="120" cy="252" rx="26" ry="6" fill="#d9c8a8" opacity=".7"/><ellipse class="anim-spark" cx="238" cy="266" rx="20" ry="5" fill="#d9c8a8" opacity=".6" style="animation-delay:1s"/><rect x="30" y="226" width="34" height="26" fill="#cbb59a"/><path d="M26 226 l21 -12 21 12Z" fill="#a8895f"/><rect x="338" y="230" width="30" height="22" fill="#cbb59a"/><path d="M334 230 l19 -11 19 11Z" fill="#a8895f"/>`,'#cfd8e2','#e8dfc8','wind_cloud')},
dam_wall(){return scene(`${sun(56,50,27)}${cloud(330,40,.6)}<path d="M0 300 L0 96 L110 46 L188 300Z" fill="#9c8468"/><path d="M0 300 L0 96 L110 46 L142 168 L116 300Z" fill="#b09a7d"/><path d="M400 300 L400 96 L290 46 L212 300Z" fill="#9c8468"/><path d="M400 300 L400 96 L290 46 L258 168 L284 300Z" fill="#8a7458"/><path d="M146 172 h108 v128 h-108Z" fill="#6e625a"/><path d="M146 172 h108 v17 h-108Z" fill="#c97b4a"/><path d="M146 214 h108 M146 256 h108" stroke="#574c44" stroke-width="5"/><path d="M182 172 v128 M218 172 v128" stroke="#574c44" stroke-width="5"/><path d="M0 300 Q200 286 400 300 V300 H0Z" fill="#d9c8a8"/>${man(112,198,.5,'stand')}${man(288,202,.46,'stand')}${sparks([[200,118,2.4,'#ffd34d'],[88,150,2,'#fff',.8]])}`,'#aee3ff','#fdf3d3','dam_wall')},
asma_table(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#f7e8c8"/><path d="M0 236 Q200 222 400 236 V300 H0Z" fill="#e0c9a0"/><rect x="86" y="182" width="228" height="13" rx="6" fill="#a5712e"/><path d="M104 195 v52 M296 195 v52" stroke="#8a5a24" stroke-width="9"/><ellipse cx="140" cy="172" rx="30" ry="11" fill="#c96f2e"/><ellipse cx="140" cy="168" rx="24" ry="8" fill="#e8b57e"/><path d="M238 138 q20 6 18 26 q-2 16 -16 22 q-13 -6 -14 -22 q0 -20 12 -26Z" fill="#8a5a34"/><path d="M244 132 q8 -10 16 -2" stroke="#6e4517" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M120 212 q34 -10 62 0 M196 216 q30 -8 56 2" stroke="#b5441d" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M182 208 v14 M252 212 v14" stroke="#8a3a17" stroke-width="5"/>${woman(200,94,.78)}${sparks([[80,90,2.4,'#fff'],[326,80,2.2,'#ffe9a8',.7],[200,50,2.6,'#ffe9a8',1.2]])}`,'#f7e8c8','#fdf3d3','asma_table')},
minaret_dawn(){return scene(`${cloud(70,50,.55)}${cloud(300,36,.45)}<circle class="anim-glow" cx="52" cy="58" r="34" fill="#ffd34d" opacity=".45"/><circle cx="52" cy="58" r="20" fill="#ffcf4d"/><path d="M0 260 Q200 244 400 258 V300 H0Z" fill="#a9c39a"/><rect x="84" y="200" width="150" height="60" fill="#f3e8d2"/><path d="M84 200 a75 46 0 0 1 150 0Z" fill="#7fb3a3"/><path d="M159 152 v-18" stroke="#c9a227" stroke-width="4" stroke-linecap="round"/><circle cx="159" cy="128" r="6" fill="#d9a83c"/><rect x="118" y="222" width="20" height="38" rx="9" fill="#8a5a44"/><rect x="176" y="222" width="20" height="38" rx="9" fill="#8a5a44"/><rect x="264" y="124" width="22" height="136" fill="#f3e8d2"/><rect x="252" y="116" width="46" height="9" rx="4" fill="#d9c8a8"/><rect x="269" y="92" width="12" height="24" fill="#f3e8d2"/><path d="M262 92 L275 62 L288 92Z" fill="#7fb3a3"/><circle cx="275" cy="56" r="4" fill="#d9a83c"/>${man(275,90,.26,'stand')}<rect x="268" y="176" width="14" height="24" rx="7" fill="#ffcf4d" opacity=".85"/>${bird(120,90,1)}${sparks([[200,90,2.2,'#fff'],[340,140,2,'#ffe9a8',.8]])}`,'#ffd9a0','#fdf3d3','minaret_dawn')},
trench_city(){return scene(`${sun(60,52,28)}${cloud(316,42,.65)}<path d="M0 178 Q200 164 400 176 V300 H0Z" fill="#e6c39a"/><rect x="96" y="96" width="208" height="62" fill="#d9c8a8"/><path d="M96 96 v-12 h26 v12 M148 96 v-12 h26 v12 M200 96 v-12 h26 v12 M252 96 v-12 h26 v12" fill="#d9c8a8"/><path d="M186 158 v-30 a14 14 0 0 1 28 0 v30Z" fill="#8a5a44"/><path d="M118 120 h34 M240 120 h34 M118 140 h34 M240 140 h34" stroke="#c4ab84" stroke-width="4"/><path d="M130 92 q6 -18 22 -22 q2 12 -6 20 M268 92 q-6 -18 -22 -22 q-2 12 6 20" stroke="#4e9b47" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M20 232 Q200 208 380 230 L400 300 H0Z" fill="#c49a5c"/><path d="M36 240 Q200 218 364 238" stroke="#a87f45" stroke-width="8" fill="none"/><path d="M52 264 Q200 244 348 262" stroke="#8a6a34" stroke-width="6" fill="none" opacity=".7"/>${man(110,168,.5,'stand')}${man(200,176,.46,'stand')}${man(292,168,.5,'stand')}<ellipse cx="152" cy="238" rx="17" ry="8" fill="#b98d4f"/><ellipse cx="248" cy="242" rx="15" ry="7" fill="#b98d4f"/>${bird(180,70,1)}`,'#aee3ff','#fdf3d3','trench_city')},
mosque_sweep(){return scene(`${sun(64,50,27)}${cloud(316,40,.6)}<path d="M0 236 Q200 224 400 234 V300 H0Z" fill="#efe3c2"/><rect x="120" y="118" width="160" height="86" fill="#f7efdb"/><path d="M120 118 a80 44 0 0 1 160 0Z" fill="#8fc1b0"/><path d="M200 62 v-14" stroke="#c9a227" stroke-width="4" stroke-linecap="round"/><circle cx="200" cy="42" r="6" fill="#d9a83c"/><rect x="106" y="128" width="16" height="76" fill="#f7efdb"/><path d="M98 128 a16 14 0 0 1 32 0Z" fill="#8fc1b0"/><rect x="278" y="128" width="16" height="76" fill="#f7efdb"/><path d="M270 128 a16 14 0 0 1 32 0Z" fill="#8fc1b0"/><rect x="186" y="158" width="28" height="46" rx="13" fill="#8a5a44"/><rect x="140" y="150" width="18" height="22" rx="4" fill="#ffe9a8"/><rect x="242" y="150" width="18" height="22" rx="4" fill="#ffe9a8"/><path d="M60 258 q40 -8 84 0 M250 266 q44 -8 88 0" stroke="#d9c8a8" stroke-width="4" fill="none"/>${woman(158,126,.82)}<path d="M184 198 L220 256" stroke="#8a5a24" stroke-width="5" stroke-linecap="round"/><path d="M220 256 l15 11 M220 256 l5 17 M220 256 l-7 16" stroke="#c9a86a" stroke-width="5" stroke-linecap="round"/>${sparks([[90,90,2.2,'#fff'],[320,96,2,'#ffe9a8',.9],[200,180,2.4,'#fff',1.4]])}`,'#aee3ff','#fdf3d3','mosque_sweep')},
lamp_table(){return scene(`<rect x="0" y="0" width="400" height="300" fill="#2c3a55"/><path d="M0 244 Q200 230 400 242 V300 H0Z" fill="#22304a"/><circle class="anim-glow" cx="200" cy="72" r="54" fill="#ffcf4d" opacity=".28"/><path d="M200 40 v-18" stroke="#8a7a68" stroke-width="4"/><path d="M186 40 h28 l6 30 a22 12 0 0 1 -40 0Z" fill="#f5a623"/><ellipse class="anim-glow" cx="200" cy="62" rx="9" ry="13" fill="#ffe9a8"/><rect x="104" y="196" width="192" height="12" rx="6" fill="#6e5136"/><path d="M120 208 v34 M280 208 v34" stroke="#57402a" stroke-width="8"/><ellipse cx="200" cy="192" rx="34" ry="10" fill="#e8dcc0"/><ellipse cx="200" cy="190" rx="26" ry="7" fill="#e2701d"/><ellipse cx="146" cy="194" rx="17" ry="6" fill="#e8dcc0"/><ellipse cx="254" cy="194" rx="17" ry="6" fill="#e8dcc0"/>${man(200,120,.62,'sit')}${sleeper(76,238,.62,'#5b7a99')}${sleeper(330,242,.55,'#7a6a9a')}${sparks([[120,80,2,'#ffe9a8'],[292,72,1.8,'#ffe9a8',.8],[200,40,2.2,'#fff',1.2]])}`,'#2c3a55','#3a4a6b','lamp_table')}
};


/* ============================ AUDIO (all synthesized) ============================
   Narrator: the recorded mp3 clips only. Music + ambience + SFX: WebAudio
   synthesis, original, no copyrighted material. speechSynthesis is NEVER used. */
const AU={ctx:null,master:null,musicG:null,ambG:null,windG:null,started:false,amb:'calm',
  pluckCache:{},
  init(){ if(this.ctx)return; const C=window.AudioContext||window.webkitAudioContext; if(!C)return;
    this.ctx=new C(); this.master=this.ctx.createGain(); this.master.gain.value=1; this.master.connect(this.ctx.destination);
    this.musicG=this.ctx.createGain(); this.musicG.gain.value=.05; this.musicG.connect(this.master);
    this.ambG=this.ctx.createGain(); this.ambG.gain.value=1; this.ambG.connect(this.master);
    // narrator routed through the graph so mute covers it
    try{ const src=this.ctx.createMediaElementSource($('narrator')); const g=this.ctx.createGain(); g.gain.value=1; src.connect(g); g.connect(this.master);}catch(e){/* element plays directly */}
    this._wind(); this._musicLoop(); this._critters();
  },
  resume(){ if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume(); },
  setMuted(m){ if(this.master)this.master.gain.value=m?0:1; $('narrator').muted=m; },
  duck(on){ if(this.musicG)this.musicG.gain.setTargetAtTime(on?.018:.05,this.ctx.currentTime,.4); },
  _noiseBuf(sec){ const b=this.ctx.createBuffer(1,this.ctx.sampleRate*sec,this.ctx.sampleRate); const d=b.getChannelData(0); for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1; return b; },
  _wind(){ const c=this.ctx; const src=c.createBufferSource(); src.buffer=this._noiseBuf(3); src.loop=true;
    const f=c.createBiquadFilter(); f.type='lowpass'; f.frequency.value=420;
    this.windG=c.createGain(); this.windG.gain.value=.012;
    const lfo=c.createOscillator(); lfo.frequency.value=.08; const lg=c.createGain(); lg.gain.value=.006;
    lfo.connect(lg); lg.connect(this.windG.gain);
    src.connect(f); f.connect(this.windG); this.windG.connect(this.ambG); src.start(); lfo.start(); },
  setAmbience(kind){ this.amb=kind; if(!this.ctx)return;
    const target=kind==='wind'?.05:kind==='well'?.016:.012;
    this.windG.gain.setTargetAtTime(target,this.ctx.currentTime,1.2); },
  _pluck(freq){ // Karplus-Strong plucked string (oud-like)
    if(this.pluckCache[freq])return this.pluckCache[freq];
    const c=this.ctx,sr=c.sampleRate,dur=1.4,N=Math.round(sr/freq),len=Math.floor(sr*dur);
    const buf=c.createBuffer(1,len,sr),out=buf.getChannelData(0),line=new Float32Array(N);
    for(let i=0;i<N;i++)line[i]=Math.random()*2-1;
    let idx=0; for(let i=0;i<len;i++){ const cur=line[idx]; out[i]=cur; const nxt=line[(idx+1)%N]; line[idx]=(cur+nxt)*.5*.996; idx=(idx+1)%N; }
    this.pluckCache[freq]=buf; return buf; },
  _note(freq,when,vol){ const c=this.ctx; const s=c.createBufferSource(); s.buffer=this._pluck(freq);
    const g=c.createGain(); g.gain.value=vol; s.connect(g); g.connect(this.musicG); s.start(when); },
  _musicLoop(){ // gentle original lullaby in D hijaz, sparse and quiet
    const D4=293.66,Eb4=311.13,Fs4=369.99,G4=392,A4=440,Bb4=466.16,C5=523.25,D5=587.33;
    const bars=[[D4,null,Fs4,null,G4,null,Fs4,null],[Eb4,null,D4,null,null,null,A4,null],
                [Bb4,null,A4,null,G4,null,Fs4,null],[Eb4,null,Fs4,null,D4,null,null,null]];
    let bar=0; const step=()=>{ if(!this.ctx)return; const t=this.ctx.currentTime+.1,beat=.62;
      bars[bar%bars.length].forEach((f,i)=>{ if(f)this._note(f,t+i*beat,.5); });
      if(bar%2===0)this._note(bar%4===2?Bb4/2:D4/2,t,.35);
      bar++; this._musicTimer=setTimeout(step,beat*8*1000); };
    step(); },
  _critters(){ const chirp=()=>{ if(this.ctx&&(this.amb==='calm'||this.amb==='wind'||this.amb==='forest')){
      const c=this.ctx,t=c.currentTime,o=c.createOscillator(),g=c.createGain();
      o.type='sine'; const f=2300+Math.random()*700;
      o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*1.3,t+.09);
      o.frequency.exponentialRampToValueAtTime(f*.9,t+.18);
      g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.028,t+.03); g.gain.exponentialRampToValueAtTime(.0001,t+.25);
      o.connect(g); g.connect(this.ambG); o.start(t); o.stop(t+.3); }
    if(this.ctx&&this.amb==='well'){ const c=this.ctx,t=c.currentTime,o=c.createOscillator(),g=c.createGain();
      o.type='sine'; o.frequency.setValueAtTime(880+Math.random()*260,t); o.frequency.exponentialRampToValueAtTime(420,t+.16);
      g.gain.setValueAtTime(.05,t); g.gain.exponentialRampToValueAtTime(.0001,t+.2);
      o.connect(g); g.connect(this.ambG); o.start(t); o.stop(t+.22); }
    this._critterTimer=setTimeout(chirp,2600+Math.random()*4200); }; },
  /* ---- word SFX (90 collection): tiny synthesized sounds that follow the
     story's own sound-words (طق، فووو، بيو...). Kinds come from story.json
     page.sfx entries; volumes stay low under the narration. ---- */
  sfx(kind){ if(!this.ctx||this.muted)return; const c=this.ctx,t=c.currentTime+.01;
    const out=g=>{g.connect(this.musicG);return g};
    const env=(peak,dur)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);return out(g)};
    const tone=(type,f0,f1,peak,dur,when=0)=>{const o=c.createOscillator(),g=env(peak,dur);o.type=type;const tt=t+when;
      o.frequency.setValueAtTime(f0,tt);o.frequency.exponentialRampToValueAtTime(Math.max(f1,1),tt+dur*.8);
      g.gain.cancelScheduledValues(tt);g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(peak,tt+.012);g.gain.exponentialRampToValueAtTime(.0001,tt+dur);
      o.connect(g);o.start(tt);o.stop(tt+dur+.05)};
    const noise=(peak,dur,fType,f0,f1,when=0)=>{const s=c.createBufferSource();s.buffer=this._noiseBuf(dur+.1);
      const f=c.createBiquadFilter();f.type=fType;const tt=t+when;f.frequency.setValueAtTime(f0,tt);if(f1)f.frequency.exponentialRampToValueAtTime(f1,tt+dur);
      const g=c.createGain();g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(peak,tt+.02);g.gain.exponentialRampToValueAtTime(.0001,tt+dur);
      s.connect(f);f.connect(g);g.connect(this.musicG);s.start(tt);s.stop(tt+dur+.05)};
    if(kind==='knock'||kind==='peck'){ tone('sine',kind==='peck'?620:210,90,.20,.09); noise(.10,.05,'highpass',1800,null); }
    else if(kind==='gnaw'){ for(let i=0;i<3;i++){ tone('square',340,180,.07,.06,i*.11); noise(.06,.05,'bandpass',2400,null,i*.11);} }
    else if(kind==='blow'){ noise(.16,.7,'bandpass',500,1500); }
    else if(kind==='splash'){ tone('sine',840,300,.12,.16); noise(.07,.14,'bandpass',2600,900,.02); }
    else if(kind==='chirp'){ tone('sine',2500,3100,.07,.09); tone('sine',2500,3100,.07,.09,.13); }
    else if(kind==='cluck'){ tone('square',520,300,.06,.07); tone('square',520,300,.06,.07,.11); }
    else if(kind==='roar'){ tone('sawtooth',120,70,.16,.55); tone('sawtooth',92,60,.12,.55,.02); noise(.05,.5,'lowpass',300,null); }
    else if(kind==='snore'){ tone('sine',140,90,.10,.4); tone('sine',140,90,.08,.4,.55); }
    else if(kind==='pop'){ noise(.20,.28,'lowpass',900,180); tone('sine',220,60,.14,.25); }
    else if(kind==='drip'){ tone('sine',980,420,.10,.13); }
    else if(kind==='hoot'){ tone('sine',340,300,.09,.22); tone('sine',340,290,.09,.3,.3); }
    else if(kind==='sparkle'){ tone('sine',1560,2100,.06,.18); tone('sine',2090,2600,.05,.22,.09); }
  },
  /* ---- song mode (90 collection): an ORIGINAL code-composed children's
     melody (C-major pentatonic, plucked strings + soft hand-clap ticks),
     composed for this app — not any existing song. Plays under chant pages
     (story.song / page.song) at low volume. ---- */
  songOn:false, _songTimer:null,
  startSong(){ if(!this.ctx||this.songOn)return; this.songOn=true;
    const C5=523.25,D5=587.33,E5=659.25,G5=783.99,A5=880,C6=1046.5,G4=392,A4=440,E4=329.63;
    const mel=[C5,null,E5,null,G5,null,E5,null, A5,null,G5,null,E5,null,D5,null,
               C5,null,E5,null,G5,null,A5,null, G5,null,E5,null,D5,null,null,null,
               C5,null,E5,null,G5,null,E5,null, A5,null,C6,null,A5,null,G5,null,
               E5,null,D5,null,E5,null,G4,null, C5,null,null,null,A4,null,E4,null];
    let i=0; const beat=.30;
    const step=()=>{ if(!this.songOn)return; const t=this.ctx.currentTime+.08;
      for(let k=0;k<4;k++){ const f=mel[(i+k)%mel.length]; if(f)this._note(f,t+k*beat,.34); }
      if(i%8===0)this._note(C5/2,t,.20);
      i+=4; this._songTimer=setTimeout(step,beat*4*1000); };
    step(); },
  stopSong(){ this.songOn=false; if(this._songTimer)clearTimeout(this._songTimer); },
  pageTurn(){ if(!this.ctx)return; const c=this.ctx,t=c.currentTime;
    const s=c.createBufferSource(); s.buffer=this._noiseBuf(.6);
    const f=c.createBiquadFilter(); f.type='bandpass'; f.Q.value=1.1;
    f.frequency.setValueAtTime(480,t); f.frequency.exponentialRampToValueAtTime(1750,t+.34); f.frequency.exponentialRampToValueAtTime(700,t+.55);
    const g=c.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.22,t+.1);
    g.gain.linearRampToValueAtTime(.12,t+.36); g.gain.linearRampToValueAtTime(0,t+.58);
    s.connect(f); f.connect(g); g.connect(this.master); s.start(t); s.stop(t+.6);
    const o=c.createOscillator(),og=c.createGain(); o.type='sine'; o.frequency.value=165;
    og.gain.setValueAtTime(0,t+.4); og.gain.linearRampToValueAtTime(.06,t+.44); og.gain.exponentialRampToValueAtTime(.0001,t+.62);
    o.connect(og); og.connect(this.master); o.start(t+.4); o.stop(t+.65); }
};


/* ============================ PLAYER ============================ */
const S={story:null,page:0,playing:false,muted:false,flipping:false,screen:'cover',
  audioOk:false,silentStart:0,silentFrozen:0,curWord:-2,lastT:0,holdFlip:false,ended:false,artKey:null};
const narr=$('narrator');
const arNum=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);

function pageCount(){return S.story.pages.length}
function curPage(){return S.story.pages[S.page]}

function halfHTML(kind,page,pageIdx){
  if(kind==='text'){
    const spans=page.words.map((w,i)=>`<span class="w" data-i="${i}">${w.w}</span>`).join(' ');
    const titleCls=page.id==='title'?' titleWords':'';
    const no=page.id==='title'?'':`صفحة ${arNum(pageIdx===undefined?S.page:pageIdx)} من ${arNum(pageCount()-1)}`;
    return `<p class="words${titleCls}" id="words">${spans}</p><div class="pageno">${no}</div>`;
  }
  return artHTML(page);
}
/* ---------- narration beats ----------
   A page may define beats: [{at:<word index>, art:<scene id>}, ...].
   The illustration then FOLLOWS the narration: when the spoken word
   reaches a beat, the scene swaps to illustrate what is being said
   (e.g. soldiers appear when the army is mentioned). No beats = the
   page's single `art` scene, as before. */
function beatArtAt(page,wordIdx){
  let art=page.art;
  if(page.beats)for(const b of page.beats){ if(wordIdx>=b.at)art=b.art; else break; }
  return art;
}
function artHTML(page,artKey){
  const art=artKey||beatArtAt(page,0);
  return `<div class="artBox">${artInner(art,ART.cover)}</div>`;
}
/* "img:p01" is a painted picture of the story's own folder (<story>/art/p01.webp); any other key is a drawn scene. */
function artInner(key,fallback){
  if(typeof key==='string'&&key.startsWith('img:'))return `<img src="${STORY_ID}/art/${key.slice(4)}.webp" alt="" style="width:100%;height:100%;object-fit:contain">`;
  return (ART[key]||fallback)();
}
function setArt(page,wordIdx){
  const art=beatArtAt(page,wordIdx);
  if(art===S.artKey)return;
  S.artKey=art;
  $('artHalf').innerHTML=artHTML(page,art);
}
function renderSpread(page){
  $('textHalf').innerHTML=halfHTML('text',page);
  S.artKey=null; setArt(page,0);
  S.curWord=-2; S.lastT=0;
  fitWords();
}
/* ---------- text auto-fit ----------
   The 90-collection pages are longer than the 62's: at desktop sizes the
   CSS font (50px × 1.95 line-height) overflows the text half and the last
   lines get clipped by .half{overflow:hidden} (measured: 38/98 A2 pages).
   Shrink THIS page's font just enough that every line fits — per page, so
   short pages keep the big friendly type. Runs on every page render, on
   resize, and once webfonts land (metrics change with the real font). */
function fitWords(){
  const el=$('words'), half=$('textHalf');
  if(!el||!half)return;
  el.style.fontSize='';
  el.style.lineHeight='';
  const avail=half.clientHeight-36-24; /* half padding 18+18, pageno zone */
  if(avail<=0)return;
  if(el.offsetHeight>avail) el.style.lineHeight='1.6'; /* closer lines first: the letters stay big */
  let guard=0;
  while(el.offsetHeight>avail&&guard<60){
    const fs=parseFloat(getComputedStyle(el).fontSize);
    if(!(fs>16))break;
    el.style.fontSize=(fs-1.5)+'px';
    guard++;
  }
}
let __fitT=null;
window.addEventListener('resize',()=>{ clearTimeout(__fitT); __fitT=setTimeout(()=>{ if(S.screen==='book')fitWords(); },120); });
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{ if(S.screen==='book')fitWords(); });
/* ---------- clocks ---------- */
function pageTime(){
  if(S.audioOk) return narr.currentTime*1000;
  if(S.playing) return performance.now()-S.silentStart;
  return S.silentFrozen;
}
function seekTo(ms){
  if(S.audioOk){ try{narr.currentTime=ms/1000}catch(e){} }
  else{ S.silentFrozen=ms; S.silentStart=performance.now()-ms; }
  S.lastT=ms; updateWords(ms,true);
}
/* ---------- word sync ---------- */
function updateWords(t,force){
  const words=curPage().words, spans=$('textHalf').querySelectorAll('.w');
  if(!spans.length)return;
  let cur=-1;
  for(let i=0;i<words.length;i++){ if(t>=words[i].start)cur=i; else break; }
  if(cur===S.curWord&&!force)return;
  S.curWord=cur;
  setArt(curPage(),Math.max(cur,0));
  spans.forEach((sp,i)=>{ sp.classList.toggle('shown',i<=cur); sp.classList.toggle('now',i===cur); });
  if(window.__book90)__book90.onWord(cur);
}
/* ---------- page loading / playback ---------- */
function loadAudio(page){
  return new Promise(res=>{
    if(!page.audio){ narr.removeAttribute('src'); narr.dataset.src=''; S.audioOk=false; res(false); return } // a page without a clip (some title pages) is timed by the silent clock
    const src=`${STORY_ID}/${S.story.audioDir}/${page.audio}`;
    if(narr.dataset.src===src){res(S.audioOk);return}
    narr.dataset.src=src;
    let done=false; const finish=ok=>{if(!done){done=true;S.audioOk=ok;res(ok)}};
    narr.oncanplay=()=>finish(true);
    narr.onerror=()=>finish(false);
    narr.src=src; narr.load();
    setTimeout(()=>finish(false),2500);
  });
}
async function enterPage(idx,{autoplay=true}={}){
  S.page=idx; S.ended=false;
  renderSpread(curPage());
  AU.setAmbience(curPage().ambience);
  if(window.__book90)__book90.onPage();
  await loadAudio(curPage());
  seekTo(0);
  if(autoplay&&S.playing){ startClock(); } else { pauseClock(); }
}
function startClock(){
  if(S.audioOk){ AU.resume(); narr.play().catch(()=>{}); }
  else{ S.silentStart=performance.now()-S.silentFrozen; }
  AU.duck(true);
}
function pauseClock(){
  if(S.audioOk){ narr.pause(); }
  else{ S.silentFrozen=pageTime(); }
  AU.duck(false);
}
function setPlaying(on){
  S.playing=on;
  $('playIcon').innerHTML=on?'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>':'<path d="M7 4l13 8-13 8z"/>';
  if(S.screen!=='book')return;
  if(on)startClock(); else pauseClock();
}
/* ---------- page turn (real curl: leaf + bend shading + cast shadow) ---------- */
function flipTo(idx,dir){
  if(S.flipping||idx===S.page)return;
  const from=curPage(); S.flipping=true; pauseClock(); AU.pageTurn();
  const done=()=>{ S.flipping=false; enterPage(idx); };
  if(REDUCED||PORTRAIT()){
    $('book').style.transition='opacity .22s'; $('book').style.opacity='0';
    setTimeout(()=>{ $('book').style.opacity='1'; done(); },230); return;
  }
  const book=$('book');
  const leaf=document.createElement('div'); leaf.className='leaf';
  const front=document.createElement('div'); front.className='face front';
  const back=document.createElement('div'); back.className='face back';
  const shadeF=document.createElement('div'); shadeF.className='shade';
  const shadeB=document.createElement('div'); shadeB.className='shade';
  front.appendChild(shadeF); back.appendChild(shadeB); leaf.appendChild(front); leaf.appendChild(back);
  const newPage=S.story.pages[idx];
  if(dir>0){ // next: leaf lifts the ART half (left) over to the TEXT half (right)
    leaf.style.left='0'; leaf.style.transformOrigin='100% 50%';
    front.innerHTML=artHTML(from,S.artKey); front.className='face front half art'; front.style.padding='18px 20px';
    back.innerHTML=halfHTML('text',newPage,idx); back.className='face back half text'; back.style.padding='18px 20px';
    front.style.background='linear-gradient(90deg,#fdeed3 55%,#f5e0ac 100%)';
    back.style.background='linear-gradient(270deg,#fdf6da 60%,#f3dfae 100%)';
    $('artHalf').innerHTML=artHTML(newPage); // revealed as the leaf lifts
  }else{ // prev: leaf lifts the TEXT half (right) back over to the ART half (left)
    leaf.style.right='0'; leaf.style.transformOrigin='0% 50%';
    front.innerHTML=halfHTML('text',from); front.className='face front half text'; front.style.padding='18px 20px';
    back.innerHTML=artHTML(newPage); back.className='face back half art'; back.style.padding='18px 20px';
    front.style.background='linear-gradient(270deg,#fdf6da 60%,#f3dfae 100%)';
    back.style.background='linear-gradient(90deg,#fdeed3 55%,#f5e0ac 100%)';
    $('textHalf').innerHTML=halfHTML('text',newPage);
  }
  book.appendChild(leaf);
  const shadow=$('leafShadow');
  shadow.style.left=dir>0?'50%':'0';
  const DUR=780; let prog=0,last=performance.now();
  const stepFn=now=>{
    const dt=now-last; last=now;
    if(!(S.holdFlip&&prog>=0.5))prog=Math.min(1,prog+dt/DUR);
    const e=prog<.5?2*prog*prog:1-Math.pow(-2*prog+2,2)/2;
    leaf.style.transform=`rotateY(${dir>0?180*e:-180*e}deg)`;
    const sh=Math.sin(e*Math.PI);
    shadeF.style.opacity=sh*.55; shadeB.style.opacity=sh*.35;
    shadeF.style.background='linear-gradient(90deg,rgba(80,45,5,0),rgba(80,45,5,.4))';
    shadow.style.opacity=sh*.75;
    if(prog<1)requestAnimationFrame(stepFn);
    else{ leaf.remove(); shadow.style.opacity='0'; done(); }
  };
  requestAnimationFrame(stepFn);
}
/* ---------- flow ---------- */
narr.addEventListener('ended',()=>{ if(S.screen==='book'&&S.playing&&!S.flipping)onPageEnd(); });
function pageIndexById(id){ return S.story.pages.findIndex(p=>p.id===id); }
function onPageEnd(){
  if(S.ended)return; S.ended=true; pauseClock();
  const pg=curPage();
  if(pg.choice&&window.__book90){ setTimeout(()=>{ if(S.playing)__book90.showChoice(pg); },600); return; }
  if(pg.next){ const t=pageIndexById(pg.next); if(t>-1){ setTimeout(()=>{ if(S.playing)flipTo(t,1); },850); return; } }
  if(S.page<pageCount()-1){ setTimeout(()=>{ if(S.playing)flipTo(S.page+1,1); },850); }
  else setTimeout(()=>{ if(S.playing){ S.screen='end'; $('endScreen').classList.remove('hidden'); AU.setAmbience('calm'); if(window.__book90)__book90.onEnd(); } },1000);
}
function tick(){
  if(S.screen==='book'&&S.playing&&!S.flipping){
    const t=pageTime(); updateWords(t);
    if(t>=curPage().durationMs+350)onPageEnd();
  }
  requestAnimationFrame(tick);
}
/* ---------- controls ---------- */
$('startBtn').onclick=()=>{ AU.init(); AU.resume(); $('coverScreen').classList.add('hidden');
  S.screen='book'; S.playing=true; setPlaying(true); enterPage(0); };
$('againBtn').onclick=()=>{ $('endScreen').classList.add('hidden'); S.screen='book'; S.playing=true; setPlaying(true); enterPage(0); };
$('playBtn').onclick=()=>{ if(S.screen==='book')setPlaying(!S.playing); };
$('nextBtn').onclick=()=>{ if(S.screen!=='book'||S.flipping)return; const pg=curPage();
  if(pg.choice&&window.__book90){ __book90.showChoice(pg); return; }
  if(pg.next){ const t=pageIndexById(pg.next); if(t>-1)flipTo(t,1); return; }
  if(S.page<pageCount()-1)flipTo(S.page+1,1); };
$('prevBtn').onclick=()=>{ if(S.screen==='book'&&!S.flipping&&S.page>0)flipTo(S.page-1,-1); };
$('replayBtn').onclick=()=>{ if(S.screen==='book'&&!S.flipping){ // reload the clip (works even on servers without Range support, where currentTime seeks are ignored)
  delete narr.dataset.src; S.audioOk=false; enterPage(S.page); if(!S.playing)setPlaying(true); } };
$('restartBtn').onclick=()=>{ if(S.screen==='book'&&!S.flipping){ if(S.page===0){seekTo(0); if(!S.playing)setPlaying(true);} else flipTo(0,S.page>0?-1:1); } };
$('muteBtn').onclick=()=>{ S.muted=!S.muted; AU.init(); AU.setMuted(S.muted);
  $('muteIcon').innerHTML=S.muted
    ?'<path d="M3 9v6h4l6 6V3L7 9H3zm14.5 3l4-4-1.8-1.8-4 4-4-4L10 8l4 4-4 4 1.7 1.8 4-4 4 4L21.5 16l-4-4z" transform="scale(0.92) translate(1,1)"/>'
    :'<path d="M3 9v6h4l6 6V3L7 9H3zm13.5 3a3.5 3.5 0 0 0-2-3.15v6.3a3.5 3.5 0 0 0 2-3.15zM14.5 3.9v2.1a5 5 0 0 1 0 11.9v2.1a7 7 0 0 0 0-16z"/>'; };
document.addEventListener('keydown',e=>{
  if(S.screen!=='book')return;
  if(e.code==='Space'){e.preventDefault();setPlaying(!S.playing)}
  if(e.code==='ArrowLeft')$('nextBtn').click();
  if(e.code==='ArrowRight')$('prevBtn').click();
});
/* ---------- library (library.json: sections -> ready stories) ----------
   Stories whose narration has not arrived yet (status != ready) are HIDDEN:
   the app never shows a child a "coming soon" story. Adding a story to the
   shelf = one line in library.json + its story folder. */
const LIB={data:null,section:null};
function libShowSections(){
  LIB.section=null;
  $('libTitle').textContent='مكتبة الحكايات 📚';
  $('libSub').textContent='اختار قسمًا، وبعده اختار حكاية';
  $('libBack').classList.add('hidden');
  const g=$('libGrid'); g.innerHTML='';
  for(const sec of LIB.data.sections){
    const b=document.createElement('button'); b.className='libCard'; b.dataset.section=sec.n;
    b.innerHTML=`<span class="emo">${sec.emoji}</span><span class="nm">${sec.name}</span>`;
    b.onclick=()=>libShowSection(sec);
    g.appendChild(b);
  }
}
function libShowSection(sec){
  LIB.section=sec.n;
  $('libTitle').textContent=sec.name;
  $('libSub').textContent='الحكايات الجاهزة للاستماع والقراءة';
  $('libBack').classList.remove('hidden');
  const g=$('libGrid'); g.innerHTML='';
  const ready=sec.stories.filter(s=>s.status==='ready');
  if(!ready.length){
    g.innerHTML='<div class="libEmpty">هذا الرفّ فارغ الآن 🌿<br>اختار قسمًا آخر مليانًا بالحكايات</div>';
    return;
  }
  for(const st of ready){
    const b=document.createElement('button'); b.className='libCard'; b.dataset.story=st.id;
    b.innerHTML=`<span class="artBox">${ART.cover()}</span><span class="nm">${st.title}</span>`;
    b.onclick=()=>{ location.href=`${location.pathname}?story=${encodeURIComponent(st.id)}`; };
    g.appendChild(b);
  }
}
$('libBack').onclick=()=>libShowSections();
function goLibrary(){
  // inside the app: ask it to close the book (it shows its own picture library); alone in a browser: Muse's shelf
  try { if (window.parent && window.parent !== window) { window.parent.postMessage({ type: 'book-close' }, location.origin); return; } } catch (_) {}
  try { if (window.RehlatyRace && window.RehlatyRace.postMessage) { window.RehlatyRace.postMessage(JSON.stringify({ type: 'book-close' })); return; } } catch (_) {}
  location.href = location.pathname;
}
$('libBtn').onclick=goLibrary;
$('coverLibBtn').onclick=goLibrary;
/* ---------- boot ---------- */
if(LIB_MODE){
  $('coverScreen').classList.add('hidden');
  $('controls').classList.add('hidden');
  $('libraryScreen').classList.remove('hidden');
  S.screen='library';
  fetch('library.json').then(r=>r.json()).then(lib=>{
    LIB.data=lib; libShowSections();
  }).catch(()=>{ $('libSub').textContent='تعذر تحميل المكتبة'; });
}else{
  fetch(`${STORY_ID}/story.json`).then(r=>r.json()).then(story=>{
    S.story=story;
    document.title=`كتاب الحكايات — ${story.title}`;
    $('coverTitle').textContent=story.title;
    $('coverArt').innerHTML=artInner(story.pages[0].art,ART.cover);
    $('endArt').innerHTML=artInner(story.endArt,ART.sky);
    if(story.endText)$('endText').textContent=story.endText;
    renderSpread(story.pages[0]);
  }).catch(()=>{ $('coverTitle').textContent='تعذر تحميل القصة'; });
}
requestAnimationFrame(tick);
/* test hooks (used by the automated review harness) */
window.__book={S,enterPage,flipTo,seekTo,setPlaying,
  state:()=>({screen:S.screen,page:S.page,playing:S.playing,audioOk:S.audioOk,
    curWord:S.curWord,shown:document.querySelectorAll('#textHalf .w.shown').length,
    total:curPage()?curPage().words.length:0}),
  lib:()=>({mode:LIB_MODE,section:LIB.section,
    cards:document.querySelectorAll('#libGrid .libCard').length,
    stories:document.querySelectorAll('#libGrid .libCard[data-story]').length}),
  start:()=>$('startBtn').click(),
  holdFlip:v=>{S.holdFlip=v}};


'use strict';
/* =====================================================================
   90-COLLECTION EXTENSIONS — living animated characters + new scenes.
   Characters are FIXED reusable components (see docs/STORIES_90_CHARACTER_SHEET.md):
   same shapes/colors/expressions in every story. Faces are FRONT-facing
   and expressive — this collection's cast are fictional animals & kids,
   never prophets/companions. Mouths carry data-mouth="<id>"; the player
   adds .talking (mouth opens/closes) exactly while that character's
   quoted words are being spoken (page.talk ranges in story.json).
   ===================================================================== */
window.__book90={
  fired:new Set(),
  onPage(){ this.fired=new Set();
    const pg=curPage(); if(!pg)return;
    const song=!!(pg.song||(S.story&&S.story.song));
    document.body.classList.toggle('songpage',song);
    if(song)AU.startSong(); else AU.stopSong();
    const ov=$('choiceOverlay'); if(ov)ov.classList.add('hidden');
  },
  onEnd(){ AU.stopSong(); },
  onWord(cur){ const pg=curPage(); if(!pg)return;
    const active=new Set();
    if(pg.talk)for(const r of pg.talk){ if(cur>=r.from&&cur<=r.to)active.add(r.who); }
    document.querySelectorAll('#artHalf [data-mouth]').forEach(m=>{
      m.classList.toggle('talking',active.has(m.dataset.mouth)); });
    if(pg.sfx)for(const s of pg.sfx){ const k=s.at+'/'+s.kind;
      if(cur>=s.at&&!this.fired.has(k)){ this.fired.add(k); AU.sfx(s.kind); } }
  },
  showChoice(pg){ const ov=$('choiceOverlay'); if(!ov)return;
    pg.choice.options.forEach((op,i)=>{ const b=$('choiceBtn'+i);
      if(b){ b.textContent=op.label; b.onclick=()=>this.choose(i); } });
    ov.classList.remove('hidden');
    if(params.has('video'))setTimeout(()=>{ if(!ov.classList.contains('hidden'))this.choose(0); },1600);
  },
  choose(i){ const pg=curPage(); $('choiceOverlay').classList.add('hidden');
    const op=pg.choice&&pg.choice.options[i]; if(!op)return;
    const t=pageIndexById(op.goto); if(t>-1)flipTo(t,1); },
  state(){ const tk=[...document.querySelectorAll('#artHalf .mouthG.talking')].map(m=>m.dataset.mouth);
    return {talking:tk, choiceOpen:!$('choiceOverlay').classList.contains('hidden'), song:AU.songOn}; },
};
/* performance guard (Claude's pilot note 2): honor reduced-motion settings, and
   auto-degrade to calm mode if the device sustains < 24 fps while reading. */
(function(){
  const apply=()=>{ if(!document.body)return false;
    if(new URLSearchParams(location.search).has('calm'))document.body.classList.add('calm');
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)document.body.classList.add('calm');
    return true; };
  if(!apply())document.addEventListener('DOMContentLoaded',apply);
  let frames=0,t0=performance.now(),low=0;
  const loop=(t)=>{ if(document.body&&document.body.classList.contains('calm'))return;
    if(!(window.__book&&__book.S.playing)){ frames=0; t0=t; requestAnimationFrame(loop); return; }
    frames++; if(t-t0>=2000){ const fps=frames*1000/(t-t0); frames=0; t0=t;
      if(fps<24){ if(++low>=2){ document.body.classList.add('calm'); return; } } else low=0; }
    requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();

/* ---------- shared face parts ---------- */
function eyeP(cx,cy,r,expr,delay){ if(expr==='sleep')expr='sleepy';
  const d=delay?` style="animation-delay:${delay}s"`:'';
  if(expr==='happy')return `<path d="M${cx-r} ${cy} q${r} ${-r*1.7} ${r*2} 0" stroke="#33241a" stroke-width="${r*.62}" fill="none" stroke-linecap="round"/>`;
  if(expr==='sleepy')return `<path d="M${cx-r} ${cy} q${r} ${r*1.2} ${r*2} 0" stroke="#33241a" stroke-width="${r*.62}" fill="none" stroke-linecap="round"/>`;
  const pr=expr==='surprised'||expr==='scared'?r*.42:r*.58;
  return `<g class="anim-blink"${d}><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*1.12}" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="${pr}" fill="#33241a"/><circle cx="${cx+r*.3}" cy="${cy-r*.34}" r="${r*.2}" fill="#fff"/></g>`;
}
function browsP(x,y,gap,expr,c){
  c=c||'#7a4a1b';
  if(expr==='sad')return `<path d="M${x-gap-8} ${y-3} l15 -5 M${x+gap+8} ${y-3} l-15 -5" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>`;
  if(expr==='surprised'||expr==='scared')return `<path d="M${x-gap-8} ${y-6} q8 -6 16 -2 M${x+gap+8} ${y-6} q-8 -6 -16 -2" stroke="${c}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  if(expr==='angry')return `<path d="M${x-gap-8} ${y-6} l15 5 M${x+gap+8} ${y-6} l-15 5" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`;
  return `<path d="M${x-gap-8} ${y-4} q8 -5 16 -1 M${x+gap+8} ${y-4} q-8 -5 -16 -1" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
}
function mouthP(who,x,y,expr,w){
  w=w||9;
  let inner='';
  if(expr==='sad')inner=`<path d="M${-w} 5 q${w} ${-w*.8} ${w*2} 0" stroke="#8a4a2a" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(${x},${y})"/>`;
  else if(expr==='surprised'||expr==='scared')inner=`<ellipse cx="${x}" cy="${y+2}" rx="${w*.5}" ry="${w*.66}" fill="#7c3a20"/>`;
  else if(expr==='laugh')inner=`<path d="M${-w} 0 q${w} ${w*1.25} ${w*2} 0 Z" fill="#7c3a20" transform="translate(${x},${y})"/><path d="M${-w*.6} ${w*.62} q${w*.6} ${w*.4} ${w*1.2} 0" stroke="#ef7d9b" stroke-width="2.6" fill="none" transform="translate(${x},${y})"/>`;
  else if(expr==='sleepy')inner=`<ellipse cx="${x}" cy="${y+1}" rx="${w*.34}" ry="${w*.42}" fill="#7c3a20"/>`;
  else inner=`<path d="M${-w} 0 q${w} ${w*.85} ${w*2} 0" stroke="#8a4a2a" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(${x},${y})"/>`;
  return `<g class="mouthG" data-mouth="${who}">${inner}</g>`;
}

/* ---------- الأسد سلطان (Sultan the lion) ---------- */
function lionSultan(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', pose=o.pose||'stand', flip=o.flip?-1:1;
  const fur='#eda93f', furD='#d18f27', mane='#c96f2e', maneD='#a85a20', cream='#fdf3d3';
  const head=`
   <g class="anim-ear"><path d="M-26 -20 q-10 -14 2 -20 q10 8 6 18Z" fill="${maneD}"/><circle cx="-22" cy="-24" r="6.5" fill="${fur}"/></g>
   <g class="anim-ear" style="animation-delay:1.7s"><path d="M26 -20 q10 -14 -2 -20 q-10 8 -6 18Z" fill="${maneD}"/><circle cx="22" cy="-24" r="6.5" fill="${fur}"/></g>
   <circle cx="0" cy="0" r="37" fill="${mane}"/>
   ${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<circle cx="${Math.cos(r)*33}" cy="${Math.sin(r)*33}" r="10.5" fill="${a%90?mane:maneD}"/>`}).join('')}
   <circle cx="0" cy="1" r="26.5" fill="${fur}"/>
   ${browsP(0,-13,11,expr,'#8a5a24')}
   ${eyeP(-11,-6,4.6,expr)} ${eyeP(11,-6,4.6,expr,.5)}
   <ellipse cx="0" cy="9" rx="12.5" ry="9" fill="${cream}"/>
   <path d="M-4.6 4.6 h9.2 l-4.6 6Z" fill="#b5441d"/>
   <path d="M0 10.6 v3.4" stroke="#8a4a2a" stroke-width="2.2"/>
   ${mouthP('lion',0,14,expr,8)}
   <circle cx="-7" cy="8" r="1.1" fill="#c98a3a"/><circle cx="7" cy="8" r="1.1" fill="#c98a3a"/><circle cx="-10" cy="11" r="1.1" fill="#c98a3a"/><circle cx="10" cy="11" r="1.1" fill="#c98a3a"/>`;
  if(pose==='lie')return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <g class="anim-wag" style="animation-duration:2.6s"><path d="M52 26 q22 -4 24 -22" stroke="${furD}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="77" cy="2" r="6" fill="${maneD}"/></g>
   <g class="anim-breath"><ellipse cx="6" cy="24" rx="56" ry="21" fill="${fur}"/><ellipse cx="10" cy="30" rx="38" ry="13" fill="${cream}" opacity=".8"/></g>
   <path d="M-38 40 q10 6 22 2 M30 42 q12 4 22 -2" stroke="${furD}" stroke-width="7" fill="none" stroke-linecap="round"/>
   <g transform="translate(-38,16)">${head}</g></g>`;
  const legs=o.walk
    ?`<g class="anim-leg"><path d="M-20 44 v20" stroke="${furD}" stroke-width="9" stroke-linecap="round"/></g><g class="anim-leg2"><path d="M-6 46 v20" stroke="${furD}" stroke-width="9" stroke-linecap="round"/></g><g class="anim-leg2"><path d="M10 46 v20" stroke="${furD}" stroke-width="9" stroke-linecap="round"/></g><g class="anim-leg"><path d="M24 44 v20" stroke="${furD}" stroke-width="9" stroke-linecap="round"/></g>`
    :`<path d="M-20 44 v21 M-6 46 v21 M10 46 v21 M24 44 v21" stroke="${furD}" stroke-width="9" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <g class="anim-wag" style="animation-duration:2.4s"><path d="M34 8 q24 -8 22 -30" stroke="${furD}" stroke-width="6.4" fill="none" stroke-linecap="round"/><circle cx="57" cy="-24" r="6.4" fill="${maneD}"/></g>
   ${legs}
   <g class="anim-breath"><ellipse cx="2" cy="20" rx="40" ry="27" fill="${fur}"/><ellipse cx="4" cy="28" rx="26" ry="17" fill="${cream}" opacity=".85"/></g>
   <g transform="translate(-24,-16)">${head}</g></g>`;
}
/* ---------- الفأر الصغير (the little mouse) ---------- */
function mouse(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, fur='#b9aFA6', furD='#9a8d82', pink='#f5a3ba';
  const legs=o.run
    ?`<g class="anim-legf"><path d="M-8 14 l-4 8" stroke="${furD}" stroke-width="4" stroke-linecap="round"/></g><g class="anim-legf2"><path d="M6 14 l4 8" stroke="${furD}" stroke-width="4" stroke-linecap="round"/></g>`
    :`<path d="M-8 14 l-3 7 M6 14 l3 7" stroke="${furD}" stroke-width="4" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path class="anim-tail" style="animation-duration:2.8s" d="M14 10 q20 4 24 -10" stroke="${pink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
   ${legs}
   <ellipse class="anim-breath" cx="0" cy="4" rx="17" ry="12" fill="${fur}"/>
   <g transform="translate(-13,-6)">
     <g class="anim-ear"><circle cx="-4" cy="-9" r="7" fill="${fur}"/><circle cx="-4" cy="-9" r="3.8" fill="${pink}"/></g>
     <g class="anim-ear" style="animation-delay:1.3s"><circle cx="7" cy="-10" r="7" fill="${fur}"/><circle cx="7" cy="-10" r="3.8" fill="${pink}"/></g>
     <circle cx="0" cy="0" r="11" fill="${fur}"/>
     ${eyeP(-4.4,-2,2.3,expr)} ${eyeP(4.4,-2,2.3,expr,.4)}
     <path d="M-13 3 h-7 M-13 6 l-6 2 M13 3 h7 M13 6 l6 2" stroke="${furD}" stroke-width="1.1" stroke-linecap="round"/>
     <circle cx="0" cy="3.4" r="2.3" fill="#e2701d"/>
     ${mouthP('mouse',0,6.4,expr,3.6)}
     ${o.gnaw?'<rect x="-2.6" y="8.6" width="5.2" height="4.6" rx="1.6" fill="#fff" stroke="#d9cfbc" stroke-width=".7"/>':''}
   </g></g>`;
}
/* ---------- ميمو القط (Memo the cat — locked design: orange/white, green eyes) ---------- */
function memoCat(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const fur='#f59d3c', dark='#d97c22', cream='#fff7ea';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <g class="anim-wag" style="animation-duration:1.8s"><path d="M24 14 q20 -2 22 -24" stroke="${dark}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M40 -6 l7 3 M43 -13 l6 4" stroke="${fur}" stroke-width="4"/></g>
   <path d="M-14 34 v13 M12 34 v13" stroke="${dark}" stroke-width="7.4" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="16" rx="27" ry="20" fill="${fur}"/><ellipse cx="0" cy="22" rx="16" ry="13" fill="${cream}"/></g>
   <g transform="translate(0,-12)">
     <g class="anim-ear"><path d="M-17 -8 l-3 -13 l12 6Z" fill="${fur}"/><path d="M-15.4 -9.4 l-1.6 -7.6 l6.4 3.4Z" fill="#f5a3ba"/></g>
     <g class="anim-ear" style="animation-delay:1.1s"><path d="M17 -8 l3 -13 l-12 6Z" fill="${fur}"/><path d="M15.4 -9.4 l1.6 -7.6 l-6.4 3.4Z" fill="#f5a3ba"/></g>
     <circle cx="0" cy="0" r="17.5" fill="${fur}"/>
     <path d="M-3 -17.5 q3 8 1 12 M4 -17 q4 7 3 11" stroke="${dark}" stroke-width="2.6" fill="none"/>
     <ellipse cx="0" cy="3" rx="9" ry="7" fill="${cream}"/>
     ${eyeP(-7,-3,3.4,expr)} ${eyeP(7,-3,3.4,expr,.45)}
     <g transform="translate(-7,-3)"><ellipse rx="3.4" ry="4" fill="none" stroke="#3f7a3a" stroke-width="1.1" opacity=".55"/></g>
     <g transform="translate(7,-3)"><ellipse rx="3.4" ry="4" fill="none" stroke="#3f7a3a" stroke-width="1.1" opacity=".55"/></g>
     <path d="M-1.8 2.6 h3.6 l-1.8 2.8Z" fill="#ef7d9b"/>
     ${mouthP('memo',0,6.4,expr,4.6)}
     <path d="M-16 4 h-6 M-16 7 l-5 2 M16 4 h6 M16 7 l5 2" stroke="${dark}" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>
   </g></g>`;
}
/* ---------- الأطفال: زين وسلمى وكريم (front-facing kids) ---------- */
function kid(x,y,s,o){
  o=o||{}; const who=o.who||'zain', expr=o.expr||'happy', flip=o.flip?-1:1;
  const skin='#f2c894', skinD='#d99e63';
  const conf={ zain:{hair:'#4a3220',shirt:'#2e9e97',style:'curly',name:'zain'},
               salma:{hair:'#3a2617',shirt:'#ef7d9b',style:'braids',name:'salma'},
               karim:{hair:'#2c2019',shirt:'#5da352',style:'straight',name:'karim'} }[who];
  const hair = conf.style==='curly'
    ?`<circle cx="-11" cy="-24" r="7.5" fill="${conf.hair}"/><circle cx="0" cy="-27" r="8.5" fill="${conf.hair}"/><circle cx="11" cy="-24" r="7.5" fill="${conf.hair}"/><circle cx="-6" cy="-29" r="6.6" fill="${conf.hair}"/><circle cx="6" cy="-29" r="6.6" fill="${conf.hair}"/>`
    : conf.style==='braids'
    ?`<path d="M-16 -14 a16 16 0 0 1 32 0 l0 6 q-16 7 -32 0Z" fill="${conf.hair}"/><path d="M-16 -12 q-4 16 1 30 M16 -12 q4 16 -1 30" stroke="${conf.hair}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-15" cy="20" r="3.4" fill="#e2701d"/><circle cx="15" cy="20" r="3.4" fill="#e2701d"/><path d="M8 -27 q7 -6 12 -1 q-6 5 -12 1Z" fill="#ffd34d"/>`
    :`<path d="M-15 -13 a15 15 0 0 1 30 -2 q-8 -4 -15 -3 q-13 1 -15 5Z" fill="${conf.hair}"/>`;
  const arms=o.wave
    ?`<path d="M-17 12 Q-27 4 -25 -8" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M17 12 Q26 18 24 30" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>`
    :`<path d="M-17 12 Q-25 22 -22 34 M17 12 Q25 22 22 34" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   ${arms}
   <path d="M-16 6 Q-18 34 -15 54 L15 54 Q18 34 16 6 Q0 -2 -16 6Z" fill="${conf.shirt}"/>
   <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>${hair}
   ${browsP(0,-19,6.4,expr,'#5b4632')}
   ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
   <path d="M0 -9.6 q2 2.4 0 4.6" stroke="${skinD}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
   <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
   ${mouthP(conf.name,0,-3.4,expr,5)}</g></g>`;
}
/* ---------- الست زمرد (a kind older lady, fictional) ---------- */
function zumurrud(x,y,s,o){
  o=o||{}; const expr=o.expr||'calm', flip=o.flip?-1:1, skin='#eec39a', dress='#7a6a9a', scarf='#e8dcc0';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-19 8 Q-25 44 -27 76 L27 76 Q25 44 19 8 Q0 0 -19 8Z" fill="${dress}"/>
   <path d="M-18 22 Q-28 36 -24 50 M18 22 Q28 36 24 50" stroke="${dress}" stroke-width="8.6" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-12" r="16" fill="${skin}"/>
   <path d="M-16.6 -13 a16.6 16.6 0 0 1 33.2 0 l2.4 20 q-19 8 -38 0Z" fill="${scarf}"/>
   <circle cx="0" cy="-12" r="13.4" fill="${skin}"/>
   ${browsP(0,-18,6.6,expr,'#6e5a44')}
   ${eyeP(-6.2,-12,3,expr)} ${eyeP(6.2,-12,3,expr,.5)}
   <circle cx="-11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/><circle cx="11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/>
   ${mouthP('zumurrud',0,-2.6,expr==='calm'?'happy':expr,5.2)}</g></g>`;
}
/* ---------- ربانزل (long golden hair; face at the tower window) ---------- */
function rapunzelHead(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', skin='#f7d3a1', hair='#f2b63c';
  return `<g transform="translate(${x},${y}) scale(${s})">
   <circle cx="0" cy="0" r="16" fill="${skin}"/>
   <path d="M-16 -4 a16 16 0 0 1 32 0 l0 -3 q-16 -9 -32 0Z" fill="${hair}"/>
   <path d="M-15 0 q-3 14 1 24 M15 0 q3 14 -1 24" stroke="${hair}" stroke-width="6.4" fill="none" stroke-linecap="round"/>
   <path d="M-6 -15 q3 -4 7 -4 M6 -15 q4 -3 8 0" stroke="#ffd34d" stroke-width="2.6" fill="none"/>
   ${browsP(0,-6,6.6,expr,'#8a5a24')}
   ${eyeP(-6.2,0,3,expr)} ${eyeP(6.2,0,3,expr,.5)}
   <circle cx="-11" cy="6" r="2.9" fill="#f5a3ba" opacity=".7"/><circle cx="11" cy="6" r="2.9" fill="#f5a3ba" opacity=".7"/>
   ${mouthP('rapunzel',0,9.4,expr,5.2)}</g>`;
}
/* ---------- الذئب (the wolf — never scary: soft grey, big ears) ---------- */
function wolf(x,y,s,o){
  o=o||{}; const expr=o.expr||'sly', flip=o.flip?-1:1, fur='#9aa5b1', furD='#7d8896', cream='#eef1f4';
  const mExpr=expr==='sly'?'happy':expr;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <g class="anim-wag" style="animation-duration:3s"><path d="M28 16 q22 0 26 -18" stroke="${furD}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
   <path d="M-16 38 v16 M14 38 v16" stroke="${furD}" stroke-width="8" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="18" rx="31" ry="22" fill="${fur}"/><ellipse cx="2" cy="24" rx="19" ry="14" fill="${cream}"/></g>
   <g transform="translate(-6,-14)">
     <g class="anim-ear"><path d="M-15 -10 l-4 -14 l13 7Z" fill="${fur}"/><path d="M-13.6 -11 l-2 -8 l7 4Z" fill="#c9d2da"/></g>
     <g class="anim-ear" style="animation-delay:1.4s"><path d="M13 -11 l2 -14 l9 11Z" fill="${fur}"/><path d="M13.4 -11.4 l1.4 -8 l5 6.4Z" fill="#c9d2da"/></g>
     <circle cx="0" cy="0" r="16.5" fill="${fur}"/>
     ${browsP(0,-7,6.8,expr,'#5b6672')}
     ${eyeP(-6.4,-1,3,expr)} ${eyeP(6.4,-1,3,expr,.5)}
     <path d="M-4 6 q-2 8 3 11 q6 3 12 -1 l1 -8 q-8 -3 -16 -2Z" fill="${cream}"/>
     <ellipse cx="10.6" cy="6.4" rx="3.6" ry="2.8" fill="#4a3a2c"/>
     ${mouthP('wolf',2,13.4,mExpr,5.4)}
     <path d="M6 15.4 l1.6 3.4 l1.8 -3.2" stroke="#fff" stroke-width="1.6" fill="none"/>
   </g></g>`;
}
/* ---------- الكتاكيت والفرخة (chicks + mother hen) ---------- */
function chick(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', d=o.delay||0;
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M-3 12 l-1 5 M4 12 l1 5" stroke="#e2701d" stroke-width="2.2" stroke-linecap="round"/>
   <g class="anim-flap" style="animation-duration:1.9s;animation-delay:${d}s"><path d="M-9 0 q-8 -3 -9 -10 q8 -2 11 5Z" fill="#f2c63c"/></g>
   <ellipse class="anim-breath" cx="0" cy="2" rx="12.5" ry="10.5" fill="#ffd94d"/>
   <g ${o.peck?'class="anim-peck"':''} style="animation-delay:${d}s">
     <circle cx="-6" cy="-6" r="8" fill="#ffd94d"/>
     <path d="M-6 -13.6 q2 -3.4 4.4 -1 q-2 2.4 -4.4 1Z" fill="#f2c63c"/>
     ${eyeP(-8.6,-7,1.7,expr,d)}
     <g class="mouthG" data-mouth="chick"><path d="M-14.6 -5.4 l-5.4 2 5.4 2.2Z" fill="#e2701d"/><path d="M-14.4 -3.4 l-4.6 2.6 l4.8 .6Z" fill="#c2520a"/></g>
   </g></g>`;
}
function hen(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M16 -2 q14 -12 12 -24 q10 6 8 16 q10 -2 10 6 q-2 12 -16 14Z" fill="#c98a3a"/>
   <path d="M-8 26 l-2 9 M8 26 l2 9" stroke="#e2701d" stroke-width="3.4" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="10" rx="26" ry="19" fill="#f7f0e0"/></g>
   ${o.cover?`<path d="M-24 2 q-16 10 -10 26 q14 4 22 -6Z" fill="#efe3c8"/>`:`<g class="anim-flap" style="animation-duration:2.6s"><path d="M-14 2 q-16 -2 -20 -14 q14 -4 22 6Z" fill="#efe3c8"/></g>`}
   <g transform="translate(-20,-12)">
     <circle cx="0" cy="0" r="11.5" fill="#f7f0e0"/>
     <path d="M-4 -11 q1 -5 5 -5 q3 3 1 6 q4 -3 6 0 q1 4 -3 6" stroke="#e2483d" stroke-width="3" fill="none" stroke-linecap="round"/>
     ${eyeP(-3.4,-1.4,2.2,expr)}
     <g class="mouthG" data-mouth="hen"><path d="M-11 -0.6 l-7.4 2.4 l7.4 2.8Z" fill="#e2701d"/><path d="M-10.8 3 l-6 3 l6.4 .4Z" fill="#c2520a"/></g>
     <path d="M-2 8 q3 4 1 8" stroke="#e2483d" stroke-width="2.6" fill="none" stroke-linecap="round"/>
   </g></g>`;
}
/* ---------- قطرة (Qatra the water drop) ---------- */
function qatra(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', steam=!!o.steam;
  const body=steam?'#bfe6f7':'#57b6e8', edge=steam?'#8fcbe8':'#2f8fc4';
  return `<g transform="translate(${x},${y}) scale(${s})" opacity="${steam?.78:1}">
   <path d="M0 -26 C 10 -10 17 2 17 11 a17 15 0 1 1 -34 0 C -17 2 -10 -10 0 -26Z" fill="${body}" stroke="${edge}" stroke-width="2.4"/>
   <ellipse cx="-6" cy="4" rx="4.6" ry="7.4" fill="#fff" opacity=".5" transform="rotate(-14)"/>
   <path d="M-16 12 q-8 2 -10 8 M16 12 q8 2 10 8" stroke="${edge}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
   ${browsP(0,-6,6,expr,'#1d6a96')}
   ${eyeP(-6.4,0,2.9,expr)} ${eyeP(6.4,0,2.9,expr,.5)}
   <circle cx="-11.4" cy="6.4" r="2.7" fill="#8fd0f2" opacity=".8"/><circle cx="11.4" cy="6.4" r="2.7" fill="#8fd0f2" opacity=".8"/>
   ${mouthP('qatra',0,7.6,expr,4.8)}</g>`;
}
/* ---------- سمكة وخفاش وفراشة ---------- */
function fishC(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <g class="anim-tail" style="animation-duration:1.6s"><path d="M14 0 l14 -9 q2 9 0 18Z" fill="#e2701d"/></g>
   <ellipse class="anim-breath" cx="0" cy="0" rx="17" ry="11.5" fill="#f59d3c"/>
   <path d="M-2 -10.6 q5 -6 10 -1 q-5 3 -10 1Z" fill="#e2701d"/>
   ${eyeP(-8,-2.4,2.5,expr)}
   ${mouthP('fish',-14.6,2.4,expr,3)}
   <path d="M4 -6 q4 6 0 12" stroke="#e2701d" stroke-width="2.2" fill="none"/></g>`;
}
function batC(x,y,s,o){
  o=o||{}; const expr=o.expr||'sad';
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M0 -16 v-7" stroke="#6e5a7a" stroke-width="3"/>
   <g class="anim-flap" style="animation-duration:3.4s"><path d="M-8 2 q-16 -6 -22 4 q7 3 9 8 q4 -5 8 -4 q3 6 7 3Z" fill="#8a7a9a"/></g>
   <g class="anim-flap" style="animation-duration:3.4s;animation-delay:.4s"><path d="M8 2 q16 -6 22 4 q-7 3 -9 8 q-4 -5 -8 -4 q-3 6 -7 3Z" fill="#8a7a9a"/></g>
   <ellipse class="anim-breath" cx="0" cy="4" rx="11" ry="12.5" fill="#a08ab0"/>
   <path d="M-8 -4 l-2 -8 l7 4 M8 -4 l2 -8 l-7 4" stroke="#a08ab0" stroke-width="3.6" fill="none" stroke-linecap="round"/>
   ${eyeP(-4.4,1,2,expr)} ${eyeP(4.4,1,2,expr,.4)}
   ${mouthP('bat',0,8.6,expr,3.4)}
   ${expr==='sad'?'<path class="anim-tear" d="M-9 5 q2.4 3.6 0 6 q-2.4 -2.4 0 -6Z" fill="#7ec3ee"/>':''}</g>`;
}
function butterfly(x,y,c,s){
  return `<g transform="translate(${x},${y}) scale(${s||1})"><g class="anim-flap" style="animation-duration:.9s"><ellipse cx="-6" cy="0" rx="7" ry="4.6" fill="${c}"/></g><g class="anim-flap" style="animation-duration:.9s;animation-delay:.12s"><ellipse cx="6" cy="0" rx="7" ry="4.6" fill="${c}"/></g><ellipse cx="0" cy="0" rx="2" ry="5" fill="#5b4632"/><path d="M-1 -5 q-3 -4 -6 -4 M1 -5 q3 -4 6 -4" stroke="#5b4632" stroke-width="1.1" fill="none"/></g>`;
}


/* ---------- scene helpers for the 90 ---------- */
function bigTree(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-7 120 Q-4 40 0 -6 M7 120 Q5 44 1 -4" stroke="#8a5a24" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M0 30 Q-30 14 -44 20 M1 8 Q26 -8 44 -2" stroke="#8a5a24" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-34" rx="58" ry="40" fill="#5da352"/><ellipse cx="-38" cy="-16" rx="34" ry="24" fill="#6db45e"/><ellipse cx="38" cy="-18" rx="36" ry="25" fill="#4e9b47"/><circle cx="-16" cy="-30" r="4.4" fill="#e2483d"/><circle cx="20" cy="-42" r="4.4" fill="#e2483d"/><circle cx="34" cy="-22" r="3.8" fill="#e2483d"/></g>`}
function tower(x,baseY,h){const w=86,top=baseY-h;return `<g>
  <path d="M${x-w/2} ${baseY} L${x-w/2+7} ${top+26} L${x+w/2-7} ${top+26} L${x+w/2} ${baseY}Z" fill="#d9c8a8"/>
  <path d="M${x-w/2+4} ${baseY-52} h${w-8} M${x-w/2+6} ${baseY-104} h${w-12} M${x-w/2+7} ${baseY-150} h${w-14}" stroke="#bfa87e" stroke-width="3.4"/>
  <path d="M${x-w/2-13} ${top+30} L${x} ${top-16} L${x+w/2+13} ${top+30}Z" fill="#b5441d"/>
  <path d="M${x-19} ${top+62} a19 15 0 0 1 38 0 l0 20 l-38 0Z" fill="#5b4632"/>
  <path d="M${x-19} ${top+62} a19 15 0 0 1 38 0" fill="none" stroke="#8a5a24" stroke-width="4.4"/></g>`}
function towerWin(x,baseY,h){return {x:x, y:baseY-h+62}}
function hairMass(x,y,len,w){return `<path d="M${x-w/2} ${y} q${-w*.3} ${len*.5} ${-w*.16} ${len} l${w*.32} 0 q${-w*.1} ${-len*.5} 0 ${-len}Z" fill="#f2b63c"/><path d="M${x-2} ${y+6} q-4 ${len*.5} -2 ${len-8}" stroke="#d99e2b" stroke-width="3" fill="none"/>`}
function rapunzelFull(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy';
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M-13 4 q-16 40 -10 84 l7 0 q-4 -44 3 -80Z" fill="#f2b63c"/>
   <path d="M-9 40 l-2 26 M9 40 l2 26" stroke="#c98a5a" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-13 12 Q-17 44 -19 66 L19 66 Q17 44 13 12 Q0 5 -13 12Z" fill="#7a9fc9"/>
   <path d="M-12 26 Q-22 36 -20 48 M12 26 Q22 36 20 48" stroke="#7a9fc9" stroke-width="7.4" fill="none" stroke-linecap="round"/>
   <g transform="translate(0,-8)">${rapunzelHead(0,0,1.06,{expr})}</g></g>`;
}
function musicNote(x,y,s,c){return `<g transform="translate(${x},${y}) scale(${s})" opacity=".85"><ellipse cx="0" cy="10" rx="5.4" ry="4" fill="${c||'#7a6a9a'}" transform="rotate(-16)"/><path d="M4.6 9.4 V-9 q6 1 9 5" stroke="${c||'#7a6a9a'}" stroke-width="2.6" fill="none"/></g>`}
function ropeNet(x,y,w,h){let lines='';for(let i=0;i<=5;i++){lines+=`<path d="M${x-w/2+i*w/5} ${y-h/2} l${h*.5} ${h}" stroke="#a5712e" stroke-width="3.6"/>`;lines+=`<path d="M${x-w/2+i*w/5} ${y+h/2} l${h*.5} ${-h}" stroke="#a5712e" stroke-width="3.6"/>`;}
  return `<g>${lines}<rect x="${x-w/2-4}" y="${y-h/2-4}" width="${w+8}" height="${h+8}" rx="10" fill="none" stroke="#8a5a24" stroke-width="5"/></g>`}
function crystal(x,y,s,c){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -18 L9 4 L0 16 L-9 4Z" fill="${c}"/><path d="M0 -18 L3 4 L0 16 L-3 4Z" fill="#fff" opacity=".45"/></g>`}

/* ================= الأسد والفار الصغير ================= */
Object.assign(ART,{
lm_cover(){return scene(`${sun(60,52,28)}${cloud(300,42,.8)}${hills('#cde6a5','#a9d18a')}${bigTree(330,96,.92)}${lionSultan(150,168,1.12,{expr:'proud'})}${mouse(268,238,.95,{expr:'happy'})}${leafP(90,120,.8)}${sparks([[210,90,2.4]])}`,'#aee3ff','#fdf3d3','lm_cover')},
lm_sleep(){return scene(`${sun(56,50,26)}${cloud(306,40,.7)}${hills('#cde6a5','#a9d18a')}${bigTree(120,84,1.05)}${lionSultan(196,196,1.12,{expr:'sleepy',pose:'lie'})}<circle class="anim-bub" cx="128" cy="168" r="5" fill="#bde6ff" opacity=".8"/><circle class="anim-bub" style="animation-delay:1.2s" cx="140" cy="160" r="3.6" fill="#bde6ff" opacity=".8"/><circle class="anim-bub" style="animation-delay:2.3s" cx="118" cy="158" r="2.8" fill="#bde6ff" opacity=".8"/><ellipse cx="322" cy="252" rx="21" ry="8" fill="#8a6a42"/><ellipse cx="322" cy="250" rx="14" ry="5.4" fill="#4a3a2c"/>${mouse(322,232,.62,{expr:'happy'})}`,'#aee3ff','#fdf3d3','lm_sleep')},
lm_run(){return scene(`${cloud(90,42,.7)}${cloud(310,36,.55)}${hills('#cde6a5','#a9d18a')}${bigTree(330,90,.9)}${lionSultan(268,200,1.05,{expr:'sleepy',pose:'lie'})}<g class="anim-stride" style="--stride:128px;--stridedur:3s"><g class="anim-walkbob" style="animation-duration:.3s">${mouse(36,224,.95,{expr:'happy',run:true,flip:true})}</g></g><path d="M30 252 q30 -6 60 0 M120 262 q30 -6 60 0" stroke="#a9d18a" stroke-width="4" fill="none"/>`,'#aee3ff','#fdf3d3','lm_run')},
lm_wake(){return scene(`${sun(348,50,26)}${cloud(80,40,.6)}${hills('#cde6a5','#a9d18a')}${bigTree(96,88,.95)}${lionSultan(168,158,1.18,{expr:'surprised'})}<g class="anim-walkbob" style="animation-duration:.16s">${mouse(292,232,1,{expr:'scared'})}</g>${sparks([[238,120,3,'#e2483d'],[258,100,2.4,'#e2483d',.5]])}`,'#ffe3a1','#fdf3d3','lm_wake')},
lm_sorry(){return scene(`${cloud(90,44,.7)}${cloud(310,38,.55)}${hills('#cde6a5','#a9d18a')}${bigTree(330,92,.9)}${lionSultan(140,160,1.1,{expr:'happy'})}<g transform="rotate(7 268 226)">${mouse(268,226,1,{expr:'sad'})}</g><path class="anim-heart" d="M212 128 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#f5a3ba"/>`,'#aee3ff','#fdf3d3','lm_sorry')},
lm_laugh(){return scene(`${sun(64,52,28)}${cloud(310,42,.7)}${hills('#cde6a5','#a9d18a')}${bigTree(96,90,.92)}${lionSultan(176,156,1.16,{expr:'laugh'})}${mouse(282,230,.95,{expr:'laugh'})}${sparks([[250,110,2.6],[120,140,2.2,'#fff',.8]])}`,'#ffe3a1','#fdf3d3','lm_laugh')},
lm_forgive(){return scene(`${sun(70,54,27)}${cloud(300,44,.65)}${hills('#cde6a5','#a9d18a')}${lionSultan(120,164,1.05,{expr:'happy'})}<g class="anim-stride" style="--stride:74px;--stridedur:4.4s">${mouse(238,234,.9,{expr:'happy',walk:true,flip:true})}</g>${leafP(320,130,.8)}${leafP(70,180,.65,'#a9d18a')}`,'#aee3ff','#fdf3d3','lm_forgive')},
lm_net(){return scene(`${cloud(100,44,.75)}${cloud(300,38,.6)}${hills('#d9e8b0','#bcd894')}${bigTree(70,92,.9)}<g class="anim-walkbob" style="animation-duration:1.1s">${lionSultan(206,158,1.14,{expr:'scared'})}</g>${ropeNet(196,196,168,118)}<path d="M316 236 q20 10 12 26 M86 244 q-16 8 -10 22" stroke="#a5712e" stroke-width="4.4" fill="none"/>`,'#cfe4ef','#fdf3d3','lm_net')},
lm_rescue(){return scene(`${cloud(310,40,.65)}${hills('#d9e8b0','#bcd894')}${lionSultan(282,168,1,{expr:'sad'})}${ropeNet(272,202,142,102)}<g class="anim-stride" style="--stride:120px;--stridedur:2.6s"><g class="anim-walkbob" style="animation-duration:.28s">${mouse(30,230,.95,{expr:'surprised',run:true,flip:true})}</g></g>`,'#cfe4ef','#fdf3d3','lm_rescue')},
lm_gnaw(){return scene(`${hills('#d9e8b0','#bcd894')}<path d="M-6 210 Q200 190 406 208 V300 H-6Z" fill="#e6d3a3"/><path d="M60 96 q120 34 260 8" stroke="#a5712e" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M60 130 q120 34 260 8" stroke="#a5712e" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M196 118 l10 -16 M206 118 l12 14" stroke="#c49a5c" stroke-width="5" fill="none"/><path d="M188 104 q10 -8 20 0 M190 134 q10 8 20 0" stroke="#8a5a24" stroke-width="4" fill="none"/>${mouse(150,128,1.7,{expr:'happy',gnaw:true})}<g transform="translate(330,66) scale(.62)">${lionSultan(0,0,1,{expr:'happy'})}</g><path d="M96 190 q8 10 4 20 M250 200 q8 10 4 20" stroke="#a5712e" stroke-width="4" fill="none"/>`,'#cfe4ef','#fdf3d3','lm_gnaw')},
lm_friends(){return scene(`${sun(62,52,28)}${cloud(306,42,.75)}${hills('#cde6a5','#a9d18a')}${bigTree(336,94,.9)}${lionSultan(158,162,1.12,{expr:'laugh'})}<ellipse cx="262" cy="248" rx="26" ry="9" fill="#a8a29e"/>${mouse(262,208,.95,{expr:'laugh'})}<path d="M84 258 q16 -8 30 0 M300 268 q16 -8 30 0" stroke="#a5712e" stroke-width="4.4" fill="none"/><path class="anim-heart" d="M224 108 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/><path class="anim-heart" style="animation-delay:1.5s" d="M252 132 c-3 -6 -13 -6 -13 2 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -8 -10 -8 -13 -2Z" fill="#f5a3ba"/>`,'#ffe3a1','#fdf3d3','lm_friends')},
lm_end(){return scene(`${hills('#7d9b76','#5d7d5a')}<path d="M60 218 a34 34 0 1 0 20 62 a27 27 0 1 1 -20 -62Z" fill="#ffe9a8"/>${sparks([[150,44,2.6],[250,66,2.2,'#fff',.7],[320,36,2.8,'#fff',1.2],[110,96,2,'#fff',1.6]])}${lionSultan(180,196,1,{expr:'happy',pose:'lie'})}${mouse(268,238,.85,{expr:'happy'})}`,'#8fb7e8','#f7d9b0','lm_end')},

/* ================= الكتاكيت الصغيرة (نشيد) ================= */
ch_cover(){return scene(`${sun(66,54,30)}${cloud(306,44,.75)}${hills('#cde6a5','#a9d18a')}${hen(120,168,1.15,{expr:'happy'})}${chick(206,232,1.05,{})}${chick(244,242,.95,{delay:.6})}${chick(282,230,1.05,{delay:1.1})}${chick(318,244,.9,{delay:1.6})}${chick(168,246,.92,{delay:2})}<circle cx="230" cy="262" r="2.6" fill="#e8c96a"/><circle cx="262" cy="256" r="2.6" fill="#e8c96a"/><circle cx="300" cy="264" r="2.6" fill="#e8c96a"/>${leafP(70,130,.8)}`,'#aee3ff','#fdf3d3','ch_cover')},
ch_morning(){return scene(`${sun(200,120,44)}${cloud(70,40,.6)}${cloud(330,50,.55)}${hills('#e8d9a0','#d9bd7f')}${hen(84,190,1.05,{expr:'happy'})}${chick(160,238,1.1,{})}${chick(206,246,1,{delay:.5})}${chick(250,238,1.1,{delay:1})}${chick(294,246,1,{delay:1.5})}${chick(336,236,1.05,{delay:2})}`,'#ffe9b0','#fdf3d3','ch_morning')},
ch_follow(){return scene(`${cloud(90,42,.7)}${cloud(315,38,.55)}${hills('#cde6a5','#a9d18a')}<path d="M10 262 Q200 238 390 258" stroke="#d9bd7f" stroke-width="13" fill="none" stroke-linecap="round"/><g class="anim-stride" style="--stride:56px;--stridedur:5s"><g class="anim-walkbob" style="animation-duration:.5s">${hen(66,182,1.05,{expr:'happy'})}</g></g><g class="anim-stride" style="--stride:56px;--stridedur:5s;animation-delay:-1.2s"><g class="anim-walkbob" style="animation-duration:.34s">${chick(150,240,.95,{})}</g></g><g class="anim-stride" style="--stride:56px;--stridedur:5s;animation-delay:-2.4s"><g class="anim-walkbob" style="animation-duration:.34s">${chick(196,248,.9,{delay:.7})}</g></g><g class="anim-stride" style="--stride:56px;--stridedur:5s;animation-delay:-3.6s"><g class="anim-walkbob" style="animation-duration:.34s">${chick(242,240,.95,{delay:1.3})}</g></g>`,'#aee3ff','#fdf3d3','ch_follow')},
ch_run(){return scene(`${sun(340,50,26)}${cloud(80,40,.6)}${hills('#cde6a5','#a9d18a')}${hen(52,176,1,{expr:'laugh'})}${[0,1,2,3,4].map(i=>`<g class="anim-stride" style="--stride:44px;--stridedur:${2.6+i*.22}s"><g class="anim-walkbob" style="animation-duration:.3s">${chick(128+i*56,238+(i%2)*10,1,{delay:i*.4})}</g></g>`).join('')}<path d="M110 268 q24 -5 48 0 M220 274 q24 -5 48 0 M320 266 q24 -5 44 0" stroke="#a9d18a" stroke-width="4" fill="none"/>`,'#aee3ff','#fdf3d3','ch_run')},
ch_grain(){return scene(`${sun(60,50,27)}${cloud(310,42,.65)}${hills('#e8d9a0','#d9bd7f')}<ellipse cx="200" cy="252" rx="150" ry="26" fill="#e6d3a3"/>${[0,1,2,3,4,5,6,7].map(i=>`<ellipse cx="${110+i*26}" cy="${244+(i%3)*8}" rx="4.4" ry="3" fill="#e8c96a"/>`).join('')}${hen(70,178,1.02,{expr:'happy'})}${chick(150,232,1.05,{peck:true})}${chick(200,240,1,{peck:true,delay:.9})}${chick(252,232,1.05,{peck:true,delay:1.7})}${chick(302,242,.95,{peck:true,delay:2.4})}`,'#ffe3a1','#fdf3d3','ch_grain')},
ch_drink(){return scene(`${cloud(90,44,.7)}${cloud(312,38,.55)}${hills('#cde6a5','#a9d18a')}<ellipse cx="212" cy="250" rx="118" ry="24" fill="#7ec3ee"/><ellipse class="anim-spark" cx="180" cy="246" rx="16" ry="4" fill="#bde6ff"/><ellipse class="anim-spark" style="animation-delay:1s" cx="248" cy="256" rx="12" ry="3.2" fill="#bde6ff"/>${hen(66,182,1.02,{expr:'happy'})}${chick(140,228,1.02,{peck:true})}${chick(196,236,1,{peck:true,delay:1.2})}${chick(256,228,1.02,{peck:true,delay:2})}${chick(310,238,.94,{peck:true,delay:.6})}`,'#aee3ff','#fdf3d3','ch_drink')},
ch_circle(){return scene(`${sun(200,86,38)}${cloud(66,40,.55)}${cloud(336,46,.5)}${hills('#cde6a5','#a9d18a')}${hen(200,168,.98,{expr:'laugh'})}<g class="anim-spinslow">${[0,1,2,3,4].map(i=>{const a=i*72*Math.PI/180;return chick(200+Math.cos(a)*86,232+Math.sin(a)*16,1,{delay:i*.5})}).join('')}</g>`,'#ffe9b0','#fdf3d3','ch_circle')},
ch_night(){return scene(`${hills('#5d7d5a','#47603f')}<path d="M330 40 a27 27 0 1 0 11 44 a21 21 0 1 1 -11 -44Z" fill="#ffe9a8"/>${sparks([[60,50,2.4],[140,34,2,'#fff',.6],[230,70,2.2,'#fff',1.1],[90,110,1.8,'#fff',1.7]])}${hen(196,176,1.3,{expr:'sleepy',cover:true})}${chick(150,240,.9,{expr:'sleepy'})}${chick(238,244,.9,{expr:'sleepy',delay:1})}${chick(196,250,.85,{expr:'sleepy',delay:2})}`,'#7d9cc4','#c9d6e8','ch_night')},

/* ================= ربانزل في برج النخيل ================= */
rz_cover(){const W=towerWin(215,292,238);return scene(`${sun(58,50,27)}${cloud(320,40,.65)}${palm(52,180,.95)}${palm(356,186,.85)}${hills('#cde6a5','#a9d18a')}${tower(215,292,238)}${hairMass(W.x+13,W.y+8,120,13)}${rapunzelHead(W.x,W.y,1.02,{expr:'happy'})}${bird(120,80,1)}${bird(300,64,.8)}`,'#aee3ff','#fdf3d3','rz_cover')},
rz_tower(){const W=towerWin(215,292,238);return scene(`${sun(64,52,28)}${cloud(316,42,.7)}${palm(48,184,.9)}${palm(360,190,.8)}${hills('#cde6a5','#a9d18a')}${tower(215,292,238)}${hairMass(W.x+13,W.y+8,96,12)}${rapunzelHead(W.x,W.y,1.05,{expr:'happy'})}<path d="M${W.x+16} ${W.y+16} l12 8" stroke="#f7d3a1" stroke-width="4.6" stroke-linecap="round"/><rect x="${W.x+24}" y="${W.y+20}" width="5" height="12" rx="2" fill="#b5441d"/>${musicNote(150,120,.9)}<g class="anim-bob">${musicNote(268,96,.75,'#e2701d')}</g>`,'#aee3ff','#fdf3d3','rz_tower')},
rz_arrive(){const W=towerWin(215,292,238);return scene(`${cloud(80,42,.7)}${cloud(320,38,.55)}${palm(52,184,.92)}${hills('#cde6a5','#a9d18a')}${tower(215,292,238)}${rapunzelHead(W.x,W.y,.98,{expr:'calm'})}${zumurrud(112,196,.92,{expr:'calm'})}<g transform="translate(88,262)"><path d="M-14 0 h28 l-5 13 h-18Z" fill="#a5712e"/><circle cx="-6" cy="-3" r="5" fill="#e2483d"/><circle cx="5" cy="-4" r="5.6" fill="#f59d3c"/><circle cx="0" cy="1" r="4.6" fill="#7fbf5f"/></g>`,'#aee3ff','#fdf3d3','rz_arrive')},
rz_wish(){const W=towerWin(215,292,238);return scene(`${cloud(300,40,.6)}${hills('#cde6a5','#a9d18a')}<path d="M0 252 Q200 236 400 250 V300 H0Z" fill="#7ec3ee"/>${waveBand(262,'#bde6ff',.6)}<g class="anim-bob"><path d="M52 244 q22 6 46 0 l-5 11 q-18 4 -36 0Z" fill="#8a5a24"/><line x1="75" y1="242" x2="75" y2="216" stroke="#6e4517" stroke-width="3"/><path d="M75 218 Q94 232 76 240 Q88 230 75 218Z" fill="#fff7dd"/></g>${tower(292,292,238)}${rapunzelHead(W.x+77,W.y,1,{expr:'sad'})}${hairMass(W.x+90,W.y+8,84,11)}`,'#aee3ff','#e8f6ff','rz_wish')},
rz_karim(){return scene(`${sun(60,52,27)}${cloud(316,42,.65)}${palm(70,176,1)}${palm(150,196,.8)}${palm(340,190,.9)}${hills('#cde6a5','#a9d18a')}${tower(300,292,238)}<g transform="translate(128,168)">${kid(0,0,1.12,{who:'karim',expr:'surprised'})}</g><path d="M104 158 q-10 -4 -12 -14" stroke="#f2c894" stroke-width="6" fill="none" stroke-linecap="round"/>${musicNote(238,120,.85)}<g class="anim-bob">${musicNote(262,150,.7,'#e2701d')}</g>${musicNote(216,96,.65,'#5da352')}`,'#aee3ff','#fdf3d3','rz_karim')},
rz_call(){const W=towerWin(215,292,238);return scene(`${cloud(84,42,.68)}${palm(52,184,.9)}${hills('#cde6a5','#a9d18a')}${tower(215,292,238)}${rapunzelHead(W.x,W.y,1,{expr:'happy'})}${zumurrud(118,192,.95,{expr:'happy'})}<path d="M96 148 q-8 -12 -2 -22 M110 142 q-4 -13 3 -22" stroke="#7a6a9a" stroke-width="3.4" fill="none" stroke-linecap="round" class="anim-spark"/>`,'#aee3ff','#fdf3d3','rz_call')},
rz_hairdown(){const W=towerWin(215,292,238);return scene(`${cloud(84,42,.68)}${palm(356,188,.85)}${hills('#cde6a5','#a9d18a')}${tower(215,292,238)}<g class="anim-hair">${hairMass(W.x+12,W.y+6,196,15)}</g>${rapunzelHead(W.x,W.y,1,{expr:'happy'})}<g class="anim-climb">${zumurrud(243,150,.8,{expr:'happy'})}</g>`,'#aee3ff','#fdf3d3','rz_hairdown')},
rz_climb(){const W=towerWin(215,292,238);return scene(`${sun(58,50,26)}${cloud(320,40,.6)}${palm(52,184,.9)}${hills('#cde6a5','#a9d18a')}${tower(215,292,238)}${hairMass(W.x+12,W.y+6,196,15)}${rapunzelHead(W.x,W.y,1,{expr:'surprised'})}<g class="anim-climb"><g transform="translate(246,168) scale(.92)">${kid(0,0,1,{who:'karim',expr:'scared'})}</g></g>`,'#aee3ff','#fdf3d3','rz_climb')},
rz_meet(){const W=towerWin(200,292,238);return scene(`${cloud(310,40,.6)}${hills('#cde6a5','#a9d18a')}${tower(200,292,238)}<rect x="${W.x-58}" y="${W.y-34}" width="116" height="86" fill="#5b4632"/><rect x="${W.x-52}" y="${W.y-28}" width="104" height="74" fill="#8fb7e8"/>${rapunzelHead(W.x-24,W.y+2,1.3,{expr:'surprised'})}<g transform="translate(${W.x+34},${W.y+16}) scale(1.06)">${kid(0,0,1,{who:'karim',expr:'happy'})}</g>${sparks([[W.x-46,W.y-16,2.6],[W.x+48,W.y-20,2.2,'#fff',.7]])}`,'#aee3ff','#fdf3d3','rz_meet')},
rz_angry(){const W=towerWin(200,292,238);return scene(`${cloud(90,42,.66)}${hills('#cde6a5','#a9d18a')}${tower(200,292,238)}<rect x="${W.x-58}" y="${W.y-34}" width="116" height="86" fill="#5b4632"/><rect x="${W.x-52}" y="${W.y-28}" width="104" height="74" fill="#a8c4de"/>${rapunzelHead(W.x+26,W.y+2,1.24,{expr:'sad'})}<g transform="translate(${W.x-30},${W.y+22}) scale(.92)">${zumurrud(0,0,1,{expr:'sad'})}</g>`,'#cfe4ef','#fdf3d3','rz_angry')},
rz_cry(){const W=towerWin(200,292,238);return scene(`${cloud(310,42,.6)}${hills('#cde6a5','#a9d18a')}${tower(200,292,238)}<rect x="${W.x-58}" y="${W.y-34}" width="116" height="86" fill="#5b4632"/><rect x="${W.x-52}" y="${W.y-28}" width="104" height="74" fill="#a8c4de"/>${rapunzelHead(W.x+24,W.y+2,1.3,{expr:'sad'})}<path class="anim-tear" d="M${W.x+13} ${W.y+12} q3.4 5 0 8.4 q-3.4 -3.4 0 -8.4Z" fill="#7ec3ee"/><g transform="translate(${W.x-32},${W.y+24}) scale(.9)">${zumurrud(0,0,1,{expr:'calm'})}</g>`,'#cfe4ef','#fdf3d3','rz_cry')},
rz_think(){const W=towerWin(215,292,238);return scene(`${cloud(84,44,.66)}${cloud(318,38,.5)}${palm(54,186,.88)}${hills('#cde6a5','#a9d18a')}${tower(215,292,238)}${rapunzelHead(W.x,W.y,.96,{expr:'sad'})}${zumurrud(112,194,.95,{expr:'calm'})}<circle cx="98" cy="196" r="5.4" fill="#eec39a"/><g class="anim-bob"><ellipse cx="76" cy="128" rx="34" ry="22" fill="#fff" opacity=".94"/><circle cx="50" cy="146" r="6" fill="#fff" opacity=".94"/><circle cx="42" cy="156" r="4" fill="#fff" opacity=".94"/><path d="M64 132 v14 M58 146 h13" stroke="#b5441d" stroke-width="3.4"/><circle cx="88" cy="122" r="6" fill="#ffcf4d"/></g>`,'#aee3ff','#fdf3d3','rz_think')},
rz_apology(){const W=towerWin(200,292,238);return scene(`${sun(62,52,27)}${cloud(314,42,.62)}${hills('#cde6a5','#a9d18a')}${tower(200,292,238)}<rect x="${W.x-58}" y="${W.y-34}" width="116" height="86" fill="#5b4632"/><rect x="${W.x-52}" y="${W.y-28}" width="104" height="74" fill="#8fb7e8"/>${rapunzelHead(W.x+24,W.y+2,1.26,{expr:'happy'})}<g transform="translate(${W.x-32},${W.y+24}) scale(.92)">${zumurrud(0,0,1,{expr:'happy'})}</g><path class="anim-heart" d="M${W.x} ${W.y-22} c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`,'#ffe3a1','#fdf3d3','rz_apology')},
rz_descend(){const W=towerWin(215,292,238);return scene(`${sun(66,54,27)}${cloud(318,42,.62)}${palm(52,186,.9)}${palm(358,190,.82)}${hills('#cde6a5','#a9d18a')}${tower(215,292,238)}${hairMass(W.x+12,W.y+6,196,15)}${rapunzelHead(W.x,W.y,.94,{expr:'happy'})}<g class="anim-descend"><g transform="translate(243,96) scale(.78)">${rapunzelFull(0,0,1,{expr:'happy'})}</g></g><g class="anim-descend" style="animation-delay:-2s"><g transform="translate(243,150) scale(.8)">${zumurrud(0,0,1,{expr:'happy'})}</g></g><g transform="translate(140,190)">${kid(0,0,1.02,{who:'karim',expr:'laugh',wave:true})}</g>`,'#ffe3a1','#fdf3d3','rz_descend')},
rz_nile(){return scene(`${sun(62,52,28)}${cloud(312,42,.66)}${hills('#cde6a5','#a9d18a')}<path d="M0 236 Q200 222 400 234 V300 H0Z" fill="#7ec3ee"/>${waveBand(248,'#bde6ff',.65)}<g class="anim-bob"><path d="M96 226 q30 8 62 0 l-7 15 q-24 5 -48 0Z" fill="#8a5a24"/><line x1="127" y1="224" x2="127" y2="192" stroke="#6e4517" stroke-width="3.6"/><path d="M127 194 Q150 210 128 222 Q142 208 127 194Z" fill="#fff7dd"/></g><g class="anim-bob" style="animation-duration:4s"><path d="M262 232 q24 6 50 0 l-6 12 q-19 4 -38 0Z" fill="#a5712e"/><line x1="287" y1="230" x2="287" y2="204" stroke="#6e4517" stroke-width="3"/><path d="M287 206 Q306 218 288 228 Q300 216 287 206Z" fill="#f3e2b8"/></g>${palm(36,176,.92)}${palm(368,182,.85)}<g transform="translate(168,138)">${rapunzelFull(0,0,1.04,{expr:'laugh'})}</g><g transform="translate(238,146)">${kid(0,0,1.04,{who:'karim',expr:'laugh'})}</g><g transform="translate(306,142) scale(.94)">${zumurrud(0,0,1,{expr:'laugh'})}</g>${musicNote(150,110,.8)}<g class="anim-bob">${musicNote(196,88,.66,'#e2701d')}</g>`,'#aee3ff','#e8f6ff','rz_nile')},
rz_end(){return scene(`${hills('#7d9b76','#5d7d5a')}<path d="M0 240 Q200 228 400 238 V300 H0Z" fill="#5d8fc4"/><path d="M338 42 a26 26 0 1 0 10 42 a20 20 0 1 1 -10 -42Z" fill="#ffe9a8"/>${sparks([[70,52,2.4],[170,36,2,'#fff',.6],[250,74,2.2,'#fff',1.1]])}<g transform="translate(140,158) scale(.9)">${rapunzelFull(0,0,1,{expr:'happy'})}</g><g transform="translate(204,164) scale(.92)">${kid(0,0,1,{who:'karim',expr:'happy'})}</g><g transform="translate(262,160) scale(.86)">${zumurrud(0,0,1,{expr:'happy'})}</g>`,'#8fb7e8','#f7d9b0','rz_end')},

/* ================= الماء بتروح فين؟ مع القطرة ================= */
dw_cover(){return scene(`${sun(64,54,29)}${cloud(310,44,.7)}<path d="M0 208 Q100 190 210 202 T400 198 V300 H0Z" fill="#7ec3ee"/><path d="M0 240 Q120 224 240 236 T400 232 V300 H0Z" fill="#3f8fbf"/>${waveBand(246,'#bde6ff',.55)}<g class="anim-bob">${qatra(200,128,1.9,{expr:'laugh'})}</g>${qatra(96,226,.8,{expr:'happy'})}${qatra(312,218,.7,{expr:'happy'})}<path class="anim-dash" d="M286 128 q44 -34 84 -8" stroke="#fff" stroke-width="3.4" stroke-dasharray="8 7" fill="none" marker-end="url(#none)"/><path class="anim-dash" d="M96 108 q-30 -30 -64 -16" stroke="#fff" stroke-width="3.4" stroke-dasharray="8 7" fill="none"/>${sparks([[150,240,2.6,'#bde6ff'],[262,252,2.2,'#bde6ff',.8]])}`,'#aee3ff','#fdf3d3','dw_cover')},
dw_sea(){return scene(`${sun(60,52,27)}${cloud(312,42,.66)}<path d="M0 200 Q100 184 210 196 T400 192 V300 H0Z" fill="#7ec3ee"/><path d="M0 234 Q120 218 240 230 T400 226 V300 H0Z" fill="#3f8fbf"/>${waveBand(240,'#bde6ff',.55)}<g class="anim-bob">${qatra(168,168,1.6,{expr:'laugh'})}</g><g class="anim-swim">${fishC(268,226,.95,{expr:'happy'})}</g>${qatra(96,240,.72,{expr:'happy'})}${qatra(322,246,.66,{expr:'happy'})}<circle class="anim-bub" cx="140" cy="220" r="3.6" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:1.4s" cx="200" cy="228" r="2.8" fill="#bde6ff"/>`,'#aee3ff','#fdf3d3','dw_sea')},
dw_warm(){return scene(`${sun(200,86,46)}${cloud(70,40,.55)}${cloud(332,48,.5)}<path d="M0 216 Q100 200 210 210 T400 206 V300 H0Z" fill="#7ec3ee"/><path d="M0 246 Q120 232 240 242 T400 240 V300 H0Z" fill="#3f8fbf"/><g class="anim-bob">${qatra(200,178,1.55,{expr:'surprised'})}</g>${qatra(104,252,.7,{expr:'happy'})}${qatra(300,256,.66,{expr:'happy'})}<path class="anim-spark" d="M160 128 q4 -12 0 -22 M240 128 q-4 -12 0 -22 M200 118 q0 -13 0 -24" stroke="#f5a623" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,'#ffe9b0','#fdf3d3','dw_warm')},
dw_rise(){return scene(`${sun(72,58,30)}${cloud(316,44,.62)}<path d="M0 240 Q120 226 240 236 T400 234 V300 H0Z" fill="#3f8fbf"/>${waveBand(250,'#bde6ff',.5)}<g class="anim-rise">${qatra(200,216,1.5,{expr:'laugh',steam:true})}</g><g class="anim-rise" style="animation-delay:-3s">${qatra(140,226,1,{expr:'happy',steam:true})}</g><g class="anim-rise" style="animation-delay:-5.2s">${qatra(262,230,.9,{expr:'happy',steam:true})}</g>${qatra(96,262,.7,{expr:'happy'})}${qatra(316,264,.66,{expr:'happy'})}`,'#aee3ff','#fdf3d3','dw_rise')},
dw_cloud(){return scene(`${cloud(200,120,2.6)}${cloud(96,86,1.2)}${cloud(310,80,1.1)}<ellipse cx="200" cy="128" rx="118" ry="44" fill="#fff"/><ellipse cx="128" cy="140" rx="62" ry="30" fill="#fff"/><ellipse cx="272" cy="140" rx="66" ry="32" fill="#fff"/>${qatra(200,116,1.35,{expr:'laugh'})}${qatra(128,132,.8,{expr:'happy'})}${qatra(272,134,.85,{expr:'happy'})}${qatra(164,146,.62,{expr:'happy'})}${qatra(238,148,.62,{expr:'happy'})}${bird(60,220,.9)}${bird(330,230,.8)}`,'#aee3ff','#e8f6ff','dw_cloud')},
dw_grey(){return scene(`<ellipse cx="200" cy="112" rx="126" ry="48" fill="#aeb9c2"/><ellipse cx="124" cy="126" rx="66" ry="32" fill="#aeb9c2"/><ellipse cx="278" cy="126" rx="70" ry="34" fill="#aeb9c2"/><ellipse cx="200" cy="96" rx="80" ry="30" fill="#bcc6cd"/>${qatra(200,104,1.4,{expr:'surprised'})}${qatra(126,120,.82,{expr:'surprised'})}${qatra(276,122,.85,{expr:'happy'})}${hills('#a9bd94','#8fa878')}`,'#b9cfe0','#dfeaf2','dw_grey')},
dw_rain(){return scene(`<ellipse cx="200" cy="84" rx="130" ry="44" fill="#aeb9c2"/><ellipse cx="126" cy="96" rx="68" ry="30" fill="#aeb9c2"/><ellipse cx="280" cy="96" rx="72" ry="32" fill="#aeb9c2"/><g stroke="#7ec3ee" stroke-width="3.2" stroke-linecap="round"><path class="anim-rain" d="M92 140 l-7 20 M150 148 l-7 20 M250 146 l-7 20 M312 140 l-7 20 M196 152 l-7 20"/></g>${hills('#a9bd94','#8fa878')}<g transform="translate(200,168) rotate(6)">${qatra(0,0,1.3,{expr:'laugh'})}</g><g transform="translate(96,238)"><path d="M-22 0 a22 13 0 0 1 44 0Z" fill="#e2483d"/><path d="M0 0 v16" stroke="#8a5a24" stroke-width="3.4"/></g><g transform="translate(306,244)"><path d="M-22 0 a22 13 0 0 1 44 0Z" fill="#3f8fbf"/><path d="M0 0 v16" stroke="#8a5a24" stroke-width="3.4"/></g><ellipse cx="150" cy="272" rx="30" ry="6" fill="#7ec3ee" opacity=".8"/><ellipse cx="262" cy="278" rx="24" ry="5" fill="#7ec3ee" opacity=".8"/>`,'#b9cfe0','#dfeaf2','dw_rain')},
dw_stream(){return scene(`${sun(58,52,26)}${cloud(314,42,.6)}<path d="M0 300 L150 128 L218 190 L300 84 L400 168 V300Z" fill="#b8a888"/><path d="M300 84 L400 168 L400 120 L322 60Z" fill="#cfc0a0"/><path d="M196 178 q-16 44 -6 74 q8 26 -4 48 l26 0 q10 -24 2 -46 q-10 -30 -4 -58Z" fill="#7ec3ee"/><path class="anim-dash" d="M198 190 q-10 34 -2 58" stroke="#bde6ff" stroke-width="3.4" stroke-dasharray="7 8" fill="none"/>${qatra(196,168,1.05,{expr:'laugh'})}${smallBird(96,120,.9,'#3f8fbf')}${leafP(300,220,.8)}${leafP(90,230,.65,'#a9d18a')}`,'#aee3ff','#fdf3d3','dw_stream')},
dw_arrive(){return scene(`${sun(320,54,27)}${cloud(84,44,.66)}<path d="M0 128 Q90 148 120 196 L116 300 H0Z" fill="#c9b995"/><path d="M118 190 Q220 226 400 214 V300 H118Z" fill="#3f8fbf"/><path d="M118 190 Q220 226 400 214" stroke="#7ec3ee" stroke-width="10" fill="none"/>${waveBand(252,'#bde6ff',.5)}<g class="anim-bob">${qatra(226,182,1.4,{expr:'laugh'})}</g>${qatra(316,238,.85,{expr:'happy'})}${qatra(140,252,.8,{expr:'happy'})}<g class="anim-swim">${fishC(330,262,.9,{expr:'happy',flip:true})}</g><path class="anim-heart" d="M286 128 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#f5a3ba"/>`,'#aee3ff','#e8f6ff','dw_arrive')},
dw_cycle(){return scene(`${sun(66,62,30)}<path d="M0 244 Q90 230 170 240 V300 H0Z" fill="#3f8fbf"/>${waveBand(254,'#bde6ff',.55)}<ellipse cx="292" cy="86" rx="76" ry="30" fill="#fff"/><ellipse cx="246" cy="96" rx="44" ry="20" fill="#fff"/><ellipse cx="336" cy="96" rx="46" ry="21" fill="#fff"/><path d="M330 190 L400 244 V300 H268 Q300 240 330 190Z" fill="#b8a888"/><path d="M336 226 q-12 30 -6 52" stroke="#7ec3ee" stroke-width="9" fill="none"/><path class="anim-dash" d="M120 226 q-16 -60 22 -104" stroke="#f5a623" stroke-width="3.6" stroke-dasharray="8 7" fill="none"/><path class="anim-dash" d="M196 84 q40 -14 66 2" stroke="#8fcbe8" stroke-width="3.6" stroke-dasharray="8 7" fill="none"/><path class="anim-dash" d="M310 128 q4 34 -6 62" stroke="#7ec3ee" stroke-width="3.6" stroke-dasharray="8 7" fill="none"/><path class="anim-dash" d="M300 282 q-70 14 -128 -6" stroke="#3f8fbf" stroke-width="3.6" stroke-dasharray="8 7" fill="none"/>${qatra(84,232,1,{expr:'happy'})}<g class="anim-rise" style="animation-duration:9s">${qatra(150,206,.8,{expr:'happy',steam:true})}</g>${qatra(292,80,.85,{expr:'happy'})}<g transform="translate(310,168)">${qatra(0,0,.8,{expr:'happy'})}</g>`,'#aee3ff','#fdf3d3','dw_cycle')},
dw_end(){return scene(`<path d="M0 216 Q120 202 240 212 T400 208 V300 H0Z" fill="#5d8fc4"/>${waveBand(232,'#8fb7e8',.6)}<circle cx="84" cy="66" r="30" fill="#ffb52e"/><path d="M338 40 a24 24 0 1 0 9 38 a18 18 0 1 1 -9 -38Z" fill="#ffe9a8"/>${sparks([[180,44,2.2],[250,60,1.9,'#fff',.7]])}<g class="anim-bob">${qatra(200,168,1.7,{expr:'laugh'})}</g>${qatra(110,244,.75,{expr:'happy'})}${qatra(296,248,.7,{expr:'happy'})}`,'#f7b267','#8fb7e8','dw_end')},

/* ================= اختار نهايتك: الغابة السحرية ================= */
cf_cover(){return scene(`${sun(58,50,26)}${bigTree(66,84,1)}${bigTree(340,80,.92)}${bigTree(200,64,.7)}${hills('#a9d18a','#8fbf77')}<g class="anim-flutter">${butterfly(120,120,'#ef7d9b',1)}</g><g class="anim-flutter" style="animation-delay:-4s">${butterfly(268,100,'#7ec3ee',.9)}</g><g transform="translate(168,158)">${kid(0,0,1.1,{who:'zain',expr:'laugh'})}</g><g transform="translate(228,158)">${kid(0,0,1.1,{who:'salma',expr:'laugh'})}</g>${owl(322,128,.62)}`,'#aee3ff','#fdf3d3','cf_cover')},
cf_enter(){return scene(`${bigTree(52,80,1.02)}${bigTree(352,76,.95)}${bigTree(140,58,.66)}${bigTree(268,54,.6)}${hills('#a9d18a','#8fbf77')}<path d="M150 300 Q190 240 200 200 T216 150" stroke="#d9bd7f" stroke-width="26" fill="none" stroke-linecap="round"/><g class="anim-stride" style="--stride:52px;--stridedur:5.4s"><g transform="translate(158,168)">${kid(0,0,1.08,{who:'zain',expr:'happy'})}</g></g><g class="anim-stride" style="--stride:52px;--stridedur:5.4s;animation-delay:-.5s"><g transform="translate(222,168)">${kid(0,0,1.08,{who:'salma',expr:'happy'})}</g></g><g class="anim-flutter">${butterfly(96,130,'#f5cf6a',.95)}</g>`,'#aee3ff','#fdf3d3','cf_enter')},
cf_song(){return scene(`${bigTree(70,82,1)}${bigTree(336,78,.94)}${hills('#a9d18a','#8fbf77')}${smallBird(120,120,1.1,'#e2701d')}${smallBird(286,108,1,'#3f8fbf',1.1)}${smallBird(200,84,.9,'#ef7d9b',2)}<g class="anim-bob">${musicNote(150,160,1)}</g><g class="anim-bob" style="animation-duration:3.8s">${musicNote(238,178,.85,'#e2701d')}</g><g class="anim-bob" style="animation-duration:4.4s">${musicNote(196,140,.7,'#5da352')}</g><g class="anim-flutter">${butterfly(150,210,'#ef7d9b',1)}</g><g class="anim-flutter" style="animation-delay:-3s">${butterfly(250,226,'#9a6fd0',.9)}</g><g transform="translate(172,196) scale(.94)">${kid(0,0,1,{who:'zain',expr:'laugh'})}</g><g transform="translate(232,196) scale(.94)">${kid(0,0,1,{who:'salma',expr:'laugh'})}</g>`,'#aee3ff','#fdf3d3','cf_song')},
cf_fork(){return scene(`${cloud(90,42,.66)}${bigTree(200,58,1.18)}${hills('#a9d18a','#8fbf77')}<path d="M186 300 Q170 246 128 224 M214 300 Q232 246 276 222" stroke="#d9bd7f" stroke-width="19" fill="none" stroke-linecap="round"/><g transform="translate(128,196)"><rect x="-3" y="0" width="6" height="42" fill="#8a5a24"/><path d="M-34 -16 h68 l10 10 l-10 10 h-68Z" fill="#c98a3a"/><path d="M-24 0 q8 -7 16 0 q8 7 16 0" stroke="#2f6a96" stroke-width="3.6" fill="none"/></g><g transform="translate(276,192)"><rect x="-3" y="0" width="6" height="42" fill="#8a5a24"/><path d="M-34 -16 h68 l10 10 l-10 10 h-68Z" fill="#c98a3a"/>${crystal(0,-6,.62,'#bfe6f7')}</g><g transform="translate(172,206) scale(.9)">${kid(0,0,1,{who:'zain',expr:'surprised'})}</g><g transform="translate(230,206) scale(.9)">${kid(0,0,1,{who:'salma',expr:'surprised'})}</g>`,'#aee3ff','#fdf3d3','cf_fork')},
cf_river(){return scene(`${bigTree(56,82,.95)}${bigTree(352,78,.9)}<path d="M0 218 Q200 200 400 216 V300 H0Z" fill="#cfd8dc"/><path d="M0 218 Q200 200 400 216" stroke="#eef4f6" stroke-width="7" fill="none"/>${sparks([[90,232,2.6,'#fff'],[210,222,2.2,'#fff',.7],[320,236,2.6,'#fff',1.3]])}<g transform="translate(200,238)"><path d="M-40 -6 l34 10 M-12 -14 l10 24 M22 -10 l-8 20" stroke="#8a5a24" stroke-width="6" stroke-linecap="round"/><g class="anim-walkbob" style="animation-duration:1s">${fishC(-2,-16,1.05,{expr:'scared',flip:true})}</g></g><g transform="translate(96,158)">${kid(0,0,1.02,{who:'zain',expr:'surprised'})}</g><g transform="translate(306,158)">${kid(0,0,1.02,{who:'salma',expr:'sad'})}</g>`,'#aee3ff','#e8f6ff','cf_river')},
cf_pearl(){return scene(`${bigTree(56,82,.95)}${bigTree(352,78,.9)}<path d="M0 218 Q200 200 400 216 V300 H0Z" fill="#cfd8dc"/>${waveBand(240,'#eef4f6',.7)}<g class="anim-swim">${fishC(120,246,1,{expr:'laugh',flip:true})}</g><g class="anim-swim" style="animation-delay:-2s">${fishC(286,256,.85,{expr:'happy'})}</g><g transform="translate(168,152)">${kid(0,0,1.04,{who:'zain',expr:'laugh'})}</g><g transform="translate(238,152)">${kid(0,0,1.04,{who:'salma',expr:'laugh'})}</g><circle class="anim-glow" cx="203" cy="196" r="17" fill="#e8f2fa" opacity=".5"/><circle cx="203" cy="196" r="9.5" fill="#f4f9fd" stroke="#cfd8dc" stroke-width="2"/><circle cx="200" cy="193" r="3" fill="#fff"/>${sparks([[176,178,2.4],[230,176,2.2,'#fff',.8]])}`,'#aee3ff','#e8f6ff','cf_pearl')},
cf_cave(){return scene(`${hills('#8fa878','#77975f')}<path d="M96 300 V150 a104 96 0 0 1 208 0 V300Z" fill="#6e5a4a"/><path d="M126 300 V168 a74 68 0 0 1 148 0 V300Z" fill="#3a2f28"/>${crystal(158,238,.9,'#9adbe8')}${crystal(238,252,.7,'#c9a8e8')}${crystal(200,262,.6,'#f5cf6a')}<circle class="anim-spark" cx="158" cy="226" r="3" fill="#fff"/><circle class="anim-spark" style="animation-delay:1s" cx="240" cy="242" r="2.6" fill="#fff"/><g transform="translate(200,128)">${batC(0,0,1.05,{expr:'sad'})}</g><g transform="translate(66,196) scale(.94)">${kid(0,0,1,{who:'zain',expr:'sad'})}</g><g transform="translate(336,196) scale(.94)">${kid(0,0,1,{who:'salma',expr:'surprised'})}</g>`,'#cfe4ef','#fdf3d3','cf_cave')},
cf_crystal(){return scene(`${hills('#8fa878','#77975f')}<path d="M96 300 V150 a104 96 0 0 1 208 0 V300Z" fill="#6e5a4a"/><path d="M126 300 V168 a74 68 0 0 1 148 0 V300Z" fill="#4a3a30"/>${crystal(158,238,.9,'#9adbe8')}${crystal(244,252,.7,'#c9a8e8')}<g transform="translate(178,120)">${batC(0,0,1.2,{expr:'happy'})}</g><g transform="translate(228,138) scale(.78)">${batC(0,0,1,{expr:'laugh'})}</g><circle class="anim-glow" cx="203" cy="212" r="19" fill="#ffd98a" opacity=".5"/><g transform="translate(203,212)">${crystal(0,0,1.05,'#ffd34d')}</g><g transform="translate(76,202) scale(.92)">${kid(0,0,1,{who:'zain',expr:'laugh'})}</g><g transform="translate(330,202) scale(.92)">${kid(0,0,1,{who:'salma',expr:'laugh'})}</g>${sparks([[150,180,2.4],[258,176,2.2,'#fff',.8]])}`,'#cfe4ef','#fdf3d3','cf_crystal')},
cf_owl(){return scene(`${bigTree(70,80,.9)}${bigTree(340,76,.86)}${hills('#a9d18a','#8fbf77')}<path d="M120 118 Q200 100 282 116" stroke="#8a5a24" stroke-width="9" fill="none" stroke-linecap="round"/>${owl(200,84,1.05)}<g transform="translate(158,182)">${kid(0,0,1.06,{who:'zain',expr:'happy'})}</g><g transform="translate(240,182)">${kid(0,0,1.06,{who:'salma',expr:'happy'})}</g><circle class="anim-glow" cx="252" cy="238" r="9" fill="#ffe9a8" opacity=".65"/>`,'#aee3ff','#fdf3d3','cf_owl')},
cf_home(){return scene(`${hills('#7d9b76','#5d7d5a')}<path d="M308 44 a25 25 0 1 0 10 40 a19 19 0 1 1 -10 -40Z" fill="#ffe9a8"/>${sparks([[70,52,2.2],[150,36,1.9,'#fff',.6]])}<g transform="translate(110,168)"><rect x="-62" y="-38" width="124" height="92" rx="5" fill="#e8dcc0"/><path d="M-74 -36 L0 -84 L74 -36Z" fill="#b5441d"/><rect x="-13" y="8" width="26" height="46" fill="#8a5a24"/><rect x="26" y="-16" width="24" height="24" fill="#ffd34d"/><path d="M26 -4 h24 M38 -16 v24" stroke="#caa25e" stroke-width="2.6"/></g>${man(96,168,.8,'stand')}${woman(140,172,.78)}<g transform="translate(238,186) scale(.92)">${kid(0,0,1,{who:'zain',expr:'laugh',wave:true})}</g><g transform="translate(296,186) scale(.92)">${kid(0,0,1,{who:'salma',expr:'laugh'})}</g><circle class="anim-glow" cx="266" cy="240" r="9" fill="#ffe9a8" opacity=".6"/>`,'#8fb7e8','#f7d9b0','cf_home')},
cf_end(){return scene(`${sun(64,54,27)}${bigTree(60,82,.95)}${bigTree(346,80,.9)}${hills('#a9d18a','#8fbf77')}${owl(322,120,.6)}<g transform="translate(164,160)">${kid(0,0,1.12,{who:'zain',expr:'laugh',wave:true})}</g><g transform="translate(238,160)">${kid(0,0,1.12,{who:'salma',expr:'laugh',wave:true})}</g><path class="anim-heart" d="M200 108 c-3.4 -7 -15 -7 -15 1.6 c0 7 8.4 10 15 15 c6.6 -5 15 -8 15 -15 c0 -8.6 -11.6 -8.6 -15 -1.6Z" fill="#ef7d9b"/><g class="anim-flutter">${butterfly(110,110,'#ef7d9b',.95)}</g>`,'#ffe3a1','#fdf3d3','cf_end')}
});

/* ================= A1 PRODUCTION CHARACTERS =================
   Owner's rule (2026-11-28): animals keep REAL anatomy/proportions inside the
   warm style — no chibi distortion. Bodies are side-profile with a turned
   head so mouths (data-mouth) stay readable for talk ranges. */

/* ---- goat mother (ماما معزة): cream coat, curved horns, long ears, beard ---- */
function goatHead(x,y,s,expr,who){
  expr=expr||'happy'; who=who||'goat';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-16 -34 q-14 -16 -4 -30 q10 10 8 24" fill="#D8CBB2" stroke="#B7A67F" stroke-width="2.4"/>
    <path d="M16 -34 q14 -16 4 -30 q-10 10 -8 24" fill="#D8CBB2" stroke="#B7A67F" stroke-width="2.4"/>
    <ellipse cx="-27" cy="-16" rx="13" ry="6.5" fill="#E9DFC8" transform="rotate(38 -27 -16)"/>
    <ellipse cx="27" cy="-16" rx="13" ry="6.5" fill="#E9DFC8" transform="rotate(-38 27 -16)"/>
    <ellipse cx="0" cy="-8" rx="24" ry="27" fill="#F3EAD3"/>
    <ellipse cx="0" cy="12" rx="13.5" ry="10.5" fill="#EADFC2"/>
    <ellipse cx="-4.5" cy="9" rx="2.1" ry="3" fill="#8A6F4D"/><ellipse cx="4.5" cy="9" rx="2.1" ry="3" fill="#8A6F4D"/>
    <path d="M-3 24 q3 7 6 0 q-1 9 -3 12 q-2 -3 -3 -12" fill="#E4D6B4"/>
    ${eyeP(-10,-12,5.2,expr)}${eyeP(10,-12,5.2,expr,.7)}
    ${browsP(0,-24,10,expr,'#8A6F4D')}
    ${mouthP(who,0,17,expr,7)}
  </g>`;
}
function goat(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy';
  const legs=o.walk?`<g class="anim-leg" style="transform-origin:0 0"><rect x="-26" y="16" width="6.5" height="24" rx="3" fill="#E9DFC8"/></g><g class="anim-legf" style="transform-origin:0 0"><rect x="18" y="16" width="6.5" height="24" rx="3" fill="#E9DFC8"/></g>`:`<rect x="-26" y="16" width="6.5" height="24" rx="3" fill="#E9DFC8"/><rect x="18" y="16" width="6.5" height="24" rx="3" fill="#E9DFC8"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M38 -6 q14 -12 12 -26 q8 10 2 22 q-4 9 -14 12z" fill="#E9DFC8"/>
    <g class="anim-breath"><ellipse cx="0" cy="0" rx="42" ry="24" fill="#F3EAD3"/>
    <ellipse cx="8" cy="16" rx="15" ry="7" fill="#EADFC2" opacity=".8"/></g>
    ${legs}
    <g transform="translate(-38 -16)">${goatHead(0,0,1.02,expr,o.who)}</g>
  </g>`;
}
function kidGoat(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M30 -4 q11 -9 10 -20 q6 8 2 17 q-3 7 -12 9z" fill="#F1E7CE"/>
    <g class="${o.hop?'anim-bob':'anim-breath'}"><ellipse cx="0" cy="0" rx="33" ry="18.5" fill="#FBF5E2"/></g>
    <rect x="-20" y="12" width="5.5" height="18" rx="2.6" fill="#F1E7CE"/><rect x="15" y="12" width="5.5" height="18" rx="2.6" fill="#F1E7CE"/>
    <g transform="translate(-30 -12) scale(.78)">
      <path d="M-13 -28 q-9 -12 -2 -22 q7 8 6 18" fill="#E4D6B4" stroke="#C2AE85" stroke-width="2.2"/>
      <path d="M13 -28 q9 -12 2 -22 q-7 8 -6 18" fill="#E4D6B4" stroke="#C2AE85" stroke-width="2.2"/>
      <ellipse cx="-22" cy="-12" rx="11" ry="5.4" fill="#F1E7CE" transform="rotate(38 -22 -12)"/>
      <ellipse cx="22" cy="-12" rx="11" ry="5.4" fill="#F1E7CE" transform="rotate(-38 22 -12)"/>
      <ellipse cx="0" cy="-6" rx="20" ry="22" fill="#FBF5E2"/>
      <ellipse cx="0" cy="10" rx="11" ry="8.6" fill="#F1E7CE"/>
      <ellipse cx="-3.8" cy="7.4" rx="1.8" ry="2.5" fill="#8A6F4D"/><ellipse cx="3.8" cy="7.4" rx="1.8" ry="2.5" fill="#8A6F4D"/>
      ${eyeP(-8.5,-9,5.6,expr)}${eyeP(8.5,-9,5.6,expr,.6)}
      ${mouthP(o.who||'kidgoat',0,14.5,expr,6)}
    </g></g>`;
}
/* ---- rabbit (الأرنب الشاطر): long ears, haunch, cotton tail ---- */
function rabbitHead(x,y,s,expr,who){
  expr=expr||'happy'; who=who||'rabbit';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g class="anim-ear"><path d="M-13 -30 q-7 -26 1 -40 q9 12 5 40z" fill="#C9CDD4" stroke="#A9AEB8" stroke-width="2"/><path d="M-10.5 -34 q-4 -18 0 -30 q5 10 3 30z" fill="#F2A7B8"/></g>
    <path d="M13 -30 q0 -27 9 -38 q6 14 -1 38z" fill="#C9CDD4" stroke="#A9AEB8" stroke-width="2"/><path d="M14.5 -33 q1 -18 6 -28 q3 11 -1 28z" fill="#F2A7B8"/>
    <ellipse cx="0" cy="0" rx="23" ry="20" fill="#D8DBE0"/>
    <ellipse cx="0" cy="9" rx="11.5" ry="8" fill="#EFF0F2"/>
    <path d="M-3.4 5.4 q3.4 -2.8 6.8 0 q-3.4 2.8 -6.8 0" fill="#E88CA0"/>
    <path d="M-21 8 h-13 M-20.4 12 l-12 3 M21 8 h13 M20.4 12 l12 3" stroke="#B9BDC4" stroke-width="1.6" stroke-linecap="round"/>
    ${eyeP(-9,-4,5,expr)}${eyeP(9,-4,5,expr,.65)}
    ${browsP(0,-14,9,expr,'#7d838e')}
    ${mouthP(who,0,13.4,expr,6.4)}
    <rect x="-3.4" y="15.6" width="6.8" height="5" rx="1.6" fill="#fff" stroke="#D5D8DC" stroke-width=".8"/>
  </g>`;
}
function rabbit(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="34" cy="-2" r="8.5" fill="#EFF0F2"/>
    <g class="${o.hop?'anim-bob':'anim-breath'}"><ellipse cx="2" cy="2" rx="34" ry="19" fill="#D8DBE0"/>
    <ellipse cx="20" cy="8" rx="15" ry="11" fill="#C9CDD4"/></g>
    <rect x="-24" y="14" width="6" height="13" rx="3" fill="#C9CDD4"/>
    <ellipse cx="24" cy="24" rx="11" ry="4.6" fill="#C9CDD4"/>
    <g transform="translate(-26 -12)">${rabbitHead(0,0,1.02,expr,o.who)}</g>
  </g>`;
}
/* ---- fox (الثعلب المكار): pointed snout, triangular ears, bushy white-tip tail ---- */
function foxHead(x,y,s,expr,who){
  expr=expr||'happy'; who=who||'fox';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-19 -18 l-4 -20 l15 9z" fill="#E07B39"/><path d="M-16.4 -21 l-2 -11 l8 5z" fill="#8A4B21"/>
    <path d="M19 -18 l4 -20 l-15 9z" fill="#E07B39"/><path d="M16.4 -21 l2 -11 l-8 5z" fill="#8A4B21"/>
    <ellipse cx="0" cy="-4" rx="22" ry="19" fill="#EE8C46"/>
    <path d="M-13 4 q13 16 26 0 l-4 12 q-9 7 -18 0z" fill="#FFF3E2"/>
    <path d="M-9 8 q0 10 9 10 q9 0 9 -10 q-9 -4 -18 0" fill="#F7E3C2"/>
    <ellipse cx="0" cy="7.6" rx="4.6" ry="3.4" fill="#4A3226"/>
    ${eyeP(-9.5,-7,4.8,expr)}${eyeP(9.5,-7,4.8,expr,.7)}
    ${browsP(0,-16,9.5,expr,'#8A4B21')}
    ${mouthP(who,0,14.6,expr,6.2)}
  </g>`;
}
function fox(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="anim-wag" style="transform-origin:-30px 0" d="M30 -2 q34 -14 44 6 q6 14 -6 20 q-22 10 -40 -8z" fill="#E07B39"/>
    <path d="M62 2 q12 -4 14 4 q1 9 -9 13 q-6 -8 -5 -17z" fill="#FFF3E2"/>
    <g class="anim-breath"><ellipse cx="0" cy="2" rx="38" ry="20" fill="#EE8C46"/>
    <ellipse cx="-8" cy="12" rx="19" ry="9" fill="#FFF3E2" opacity=".9"/></g>
    <rect x="-27" y="16" width="6.4" height="17" rx="3" fill="#D96F2E"/><rect x="17" y="16" width="6.4" height="17" rx="3" fill="#D96F2E"/>
    <g transform="translate(-34 -14)">${foxHead(0,0,1.04,expr,o.who)}</g>
  </g>`;
}
/* ---- horse for the كارو (side profile, simple but proportioned) ---- */
function horse(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M28 -18 q26 -8 30 8 q2 12 -8 16 l-16 2 q-8 -12 -6 -24z" fill="#A9743F"/>
    <path d="M52 -26 q6 -12 12 -14 q-2 10 -6 16z" fill="#8A5A24"/>
    <path d="M30 -24 q-6 -14 -2 -24 q8 8 10 20z" fill="#8A5A24"/>
    <ellipse cx="54" cy="-12" rx="3.4" ry="4" fill="#4A3226"/>
    <path d="M62 -2 q5 1 4 5 q-4 3 -8 0 q0 -5 4 -5" fill="#8A5A24"/>
    <g class="anim-breath"><ellipse cx="0" cy="0" rx="40" ry="20" fill="#B9834A"/></g>
    <path d="M-36 -14 q-12 16 -8 34 q8 -4 10 -18 q1 -10 -2 -16z" fill="#8A5A24"/>
    <rect x="-28" y="14" width="7" height="26" rx="3" fill="#A9743F"/><rect x="20" y="14" width="7" height="26" rx="3" fill="#A9743F"/>
    <rect x="-29" y="37" width="9" height="5" rx="2" fill="#5d4126"/><rect x="19" y="37" width="9" height="5" rx="2" fill="#5d4126"/>
  </g>`;
}
/* ---- سندريلا: rags / party variants ---- */
function cinderella(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', party=o.variant==='party';
  const dress=party?'#7FB2E8':'#C9B18C', hair='#6B4226';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-17 6 L17 6 L26 62 L-26 62z" fill="${dress}"/>
    ${party?'<circle cx="-10" cy="26" r="2.2" fill="#fff" opacity=".85"/><circle cx="8" cy="38" r="2.2" fill="#fff" opacity=".85"/><circle cx="0" cy="16" r="1.8" fill="#fff" opacity=".85"/>':'<rect x="-14" y="30" width="12" height="10" rx="2" fill="#B39B72"/>'}
    <rect x="-19" y="10" width="7.5" height="24" rx="3.6" fill="#F2C094" transform="rotate(10 -15 10)"/>
    <rect x="12" y="10" width="7.5" height="24" rx="3.6" fill="#F2C094" transform="rotate(-10 15 10)"/>
    <circle cx="0" cy="-14" r="17.5" fill="#F2C094"/>
    <path d="M-17.5 -16 a17.5 17.5 0 0 1 35 0 l0 -3 a17.5 15 0 0 0 -35 0z" fill="${hair}"/>
    <circle cx="0" cy="-33" r="6.4" fill="${hair}"/>
    ${party?'<path d="M-6 -36 l6 -6 l6 6 l-6 3z" fill="#F2C230"/>':''}
    ${eyeP(-6.4,-14,3.4,expr)}${eyeP(6.4,-14,3.4,expr,.6)}
    ${browsP(0,-21.4,6.4,expr,'#5d3a1a')}
    <circle cx="-10.4" cy="-8.6" r="2.7" fill="#F5A08C" opacity=".75"/><circle cx="10.4" cy="-8.6" r="2.7" fill="#F5A08C" opacity=".75"/>
    ${mouthP(o.who||'cinderella',0,-6.4,expr,4.6)}
  </g>`;
}
/* ---- الست أم الخير: colorful scarf + wand ---- */
function ummKhair(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-16 4 L16 4 L23 60 L-23 60z" fill="#7A5FA0"/>
    <rect x="13" y="8" width="7" height="26" rx="3.4" fill="#F7CFA5" transform="rotate(-24 16 8)"/>
    <line x1="26" y1="-12" x2="36" y2="-30" stroke="#B07C2E" stroke-width="3.4" stroke-linecap="round"/>
    <path class="anim-spark" d="M36 -40 l2.8 6.4 l6.4 2.8 l-6.4 2.8 l-2.8 6.4 l-2.8 -6.4 l-6.4 -2.8 l6.4 -2.8z" fill="#F2C230"/>
    <rect x="-20" y="8" width="7" height="25" rx="3.4" fill="#F7CFA5" transform="rotate(14 -16 8)"/>
    <circle cx="0" cy="-14" r="17" fill="#F7CFA5"/>
    <path d="M-18 -12 a18 18 0 0 1 36 0 l0 12 q-9 -6 -18 -1 q-9 -5 -18 1z" fill="#E86A92"/>
    <circle cx="-13" cy="-24" r="3" fill="#58B368"/><circle cx="2" cy="-30" r="3" fill="#F2C230"/><circle cx="14" cy="-23" r="3" fill="#4FB3E8"/>
    ${eyeP(-6.2,-14,3.3,expr)}${eyeP(6.2,-14,3.3,expr,.6)}
    ${browsP(0,-21.2,6.2,expr,'#7a7a7a')}
    <circle cx="-10.2" cy="-8.4" r="2.6" fill="#F5A08C" opacity=".7"/><circle cx="10.2" cy="-8.4" r="2.6" fill="#F5A08C" opacity=".7"/>
    ${mouthP(o.who||'ummkhair',0,-6.6,expr,4.4)}
  </g>`;
}


/* ================= A1 SCENES: wolf_kids + clever_rabbit ================= */
function cottage(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-52" y="-38" width="104" height="76" rx="6" fill="#F7E3B0"/>
  <path d="M-62 -36 L0 -72 L62 -36z" fill="#C96F5A"/>
  <rect x="-13" y="-2" width="26" height="40" rx="4" fill="#8A5A24"/>
  <circle cx="8" cy="18" r="2.6" fill="#F2C230"/>
  <rect x="-40" y="-24" width="18" height="16" rx="3" fill="#BEE3F5"/><rect x="22" y="-24" width="18" height="16" rx="3" fill="#BEE3F5"/>
  <path d="M-52 38 h104" stroke="#B7A67F" stroke-width="4"/></g>`;
}
function doorScene(inner){ return `<rect width="400" height="300" fill="#F3E3C2"/>
  <rect x="118" y="18" width="164" height="264" rx="10" fill="#A9743F"/>
  <rect x="130" y="30" width="140" height="240" rx="8" fill="#8A5A24"/>
  <circle cx="256" cy="152" r="7" fill="#F2C230"/>${inner||''}`;
}
const ART90_A1_B={
/* ---------- الذئب والجديان (wk_) ---------- */
wk_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(338,120,.9)+cottage(110,196,.92)+goat(196,206,.92)+kidGoat(268,232,.8,{hop:1})+kidGoat(306,238,.72)+kidGoat(150,240,.7), '#aee3ff', '#e8f7ff', 'wk_cover'); },
wk_home(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+goat(120,168,1.15)+kidGoat(216,206,.95)+kidGoat(262,214,.88)+kidGoat(306,208,.92)+kidGoat(344,218,.8)+`<ellipse cx="70" cy="120" rx="26" ry="15" fill="#FFE9A8"/><rect x="66" y="132" width="8" height="20" fill="#B7A67F"/>`, '#f7ecd2', '#f3e6c8', 'wk_home'); },
wk_rules(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+goat(108,170,1.15,{who:'goat'})+kidGoat(224,208,.92)+kidGoat(272,216,.85)+kidGoat(316,210,.9)+`<g transform="translate(352 120)"><rect x="-17" y="-13" width="34" height="26" rx="5" fill="#F2C230"/><path d="M-17 -4 h34" stroke="#D9A41C" stroke-width="3"/></g>`, '#f7ecd2', '#f3e6c8', 'wk_rules'); },
wk_leave(){ return scene(sun(52,44,26)+cloud(310,36,.85)+hills('#BEE8C9','#8FD0A0')+cottage(96,190,.9)+goat(238,222,1,{walk:1})+`<g transform="translate(268 196)"><path d="M-13 0 a13 10 0 0 1 26 0 l-3 12 h-20z" fill="#C96F5A"/><path d="M-13 0 a13 6 0 0 1 26 0" fill="#A34A38"/></g>`+bigTree(356,128,.95), '#aee3ff', '#e8f7ff', 'wk_leave'); },
wk_knock1(){ return scene(hills('#BEE8C9','#8FD0A0')+doorScene(wolf(86,208,1.06,{expr:'angry'}))+`<path d="M196 108 q10 -8 18 0 M204 96 q8 -8 16 -2" stroke="#8A5A24" stroke-width="3.4" fill="none" stroke-linecap="round"/>`, '#aee3ff', '#e8f7ff', 'wk_knock1'); },
wk_refuse(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/>`+doorScene('')+kidGoat(96,216,1,{who:'kidgoat'})+kidGoat(316,224,.9)+`<g font-family="inherit" font-size="15" fill="#8A5A24" font-weight="bold"><text x="150" y="70">لا! لا!</text></g>`, '#f7ecd2', '#f3e6c8', 'wk_refuse'); },
wk_honey(){ return scene(sun(52,44,26)+hills('#F7E3A1','#EBCB7E')+wolf(140,190,1.05)+`<g transform="translate(238 168)"><path d="M-16 0 h32 l-4 34 a6 6 0 0 1 -6 5 h-12 a6 6 0 0 1 -6 -5z" fill="#E8A33D"/><rect x="-18" y="-6" width="36" height="9" rx="4" fill="#B97A1E"/><path class="anim-flow" d="M0 3 q2 12 0 22" stroke="#FFF3D6" stroke-width="3.4" fill="none"/></g>`+bigTree(340,116,.85), '#ffedb8', '#fff8e2', 'wk_honey'); },
wk_knock2(){ return scene(hills('#BEE8C9','#8FD0A0')+doorScene(wolf(86,208,1.06,{expr:'happy'})), '#aee3ff', '#e8f7ff', 'wk_knock2'); },
wk_password(){ return scene(doorScene('')+kidGoat(92,214,1,{who:'kidgoat',expr:'surprise'})+`<g font-size="19" fill="#8A5A24" font-weight="bold"><text x="300" y="80">...</text><text x="182" y="62">؟</text></g>`, '#f7ecd2', '#f3e6c8', 'wk_password'); },
wk_shame(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+cottage(96,190,.9)+wolf(300,214,1,{expr:'sad'})+`<path d="M252 176 q-14 -8 -24 0 M262 162 q-12 -10 -24 -4" stroke="#7FB2E8" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#aee3ff', '#e8f7ff', 'wk_shame'); },
wk_return(){ return scene(sun(52,44,26)+cloud(308,38,.85)+hills('#BEE8C9','#8FD0A0')+cottage(100,192,.9)+goat(226,214,1)+kidGoat(286,238,.85,{hop:1})+kidGoat(322,242,.78)+`<g transform="translate(252 190)"><path d="M-13 0 a13 10 0 0 1 26 0 l-3 12 h-20z" fill="#C96F5A"/><circle cx="-5" cy="-3" r="4.6" fill="#F2C230"/><circle cx="6" cy="-2" r="4.2" fill="#F2C230"/></g>`, '#aee3ff', '#e8f7ff', 'wk_return'); },
wk_safe(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+goat(104,172,1.12)+kidGoat(208,210,.92,{hop:1})+kidGoat(254,218,.85)+kidGoat(298,212,.9)+kidGoat(340,220,.8)+`<g transform="translate(196 128)"><ellipse cx="0" cy="0" rx="30" ry="10" fill="#fff"/><circle cx="-12" cy="-4" r="7" fill="#F2C230"/><circle cx="4" cy="-6" r="8" fill="#F7D774"/><circle cx="16" cy="-3" r="6.4" fill="#F2C230"/></g>`, '#f7ecd2', '#f3e6c8', 'wk_safe'); },
/* ---------- الأرنب الشاطر والثعلب (cr_) ---------- */
cr_cover(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+carrotPatch(60,238)+carrotPatch(150,258)+rabbit(238,196,1.05)+rabbit(318,224,.82,{hop:1})+butterfly(120,120,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'cr_cover'); },
cr_field(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+carrotPatch(52,230)+carrotPatch(120,256)+carrotPatch(300,244)+rabbit(206,192,1.05)+`<g transform="translate(258 176)">${carrotBunch()}</g>`+rabbit(330,228,.8), '#aee3ff', '#e8f7ff', 'cr_field'); },
cr_fox(){ return scene(sun(340,42,26)+hills('#F2D492','#E3BC6B')+fox(180,178,1.18,{expr:'happy'})+bigTree(52,120,.8), '#ffe0ae', '#fff3d6', 'cr_fox'); },
cr_meet(){ return scene(hills('#F2D492','#E3BC6B')+fox(128,180,1.12,{expr:'angry'})+rabbit(288,206,.98,{expr:'scared'})+carrotPatch(196,258), '#ffe0ae', '#fff3d6', 'cr_meet'); },
cr_idea(){ return scene(hills('#F2D492','#E3BC6B')+rabbit(140,196,1.05,{who:'rabbit',expr:'happy'})+fox(292,182,1.1,{expr:'surprise'})+`<g transform="translate(196 108)"><circle cx="0" cy="0" r="11" fill="#FFE9A8"/><path d="M-3 8 v6 M-6 20 h12" stroke="#D9A41C" stroke-width="3" stroke-linecap="round"/></g>`, '#ffe0ae', '#fff3d6', 'cr_idea'); },
cr_count(){ return scene(hills('#F2D492','#E3BC6B')+fox(150,182,1.12,{expr:'sleepy'})+rabbit(306,214,.92)+`<g font-size="16" fill="#8A4B21" font-weight="bold"><text x="66" y="96">واحد... اتنين...</text></g>`, '#ffe0ae', '#fff3d6', 'cr_count'); },
cr_search(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+fox(196,182,1.14,{expr:'surprise'})+`<g font-size="19" fill="#8A4B21" font-weight="bold"><text x="286" y="110">؟</text><text x="96" y="110">؟</text></g>`+carrotPatch(310,252), '#ffe0ae', '#fff3d6', 'cr_search'); },
cr_hide(){ return scene(`<rect width="400" height="300" fill="#8A6A42"/><ellipse cx="200" cy="330" rx="250" ry="120" fill="#6E5233"/>`+rabbit(120,190,1,{who:'rabbit'})+rabbit(216,204,.9)+rabbit(300,194,.94)+`<ellipse cx="200" cy="66" rx="90" ry="26" fill="#BEE3F5" opacity=".28"/>`, '#8a6a42', '#77592f', 'cr_hide'); },
cr_end(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+fox(120,196,.95,{expr:'sad'})+`<g transform="translate(300 226)"><ellipse cx="0" cy="0" rx="42" ry="13" fill="#6E5233"/><ellipse cx="0" cy="-3" rx="34" ry="9" fill="#543E26"/></g>`+rabbit(300,168,.62,{expr:'happy'}), '#ffe0ae', '#fff3d6', 'cr_end'); },
};
function carrotPatch(x,y){ return `<g transform="translate(${x} ${y})">
  <path d="M0 0 q-3 -14 -9 -18 M0 0 q0 -16 4 -21 M0 0 q5 -13 12 -16" stroke="#58B368" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <path d="M-4 2 q4 -3 8 0 l-2 13 a3 3 0 0 1 -6 0z" fill="#F08A2E"/></g>`;
}
function carrotBunch(){ return `<g transform="translate(16 2)"><path d="M0 0 q-3 -14 -9 -18 M0 0 q0 -16 4 -21 M0 0 q5 -13 12 -16" stroke="#58B368" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-4 2 q4 -3 8 0 l-2 13 a3 3 0 0 1 -6 0z" fill="#F08A2E"/></g>`;
}
Object.assign(ART, ART90_A1_B);


/* ================= A1 SCENES: cinderella + rabbit_lion_well ================= */
function alleyHouses(){ return `<g>
  <rect x="6" y="96" width="86" height="130" fill="#F2D5A0"/><rect x="20" y="120" width="22" height="26" fill="#BEE3F5"/><rect x="52" y="160" width="24" height="66" fill="#B98A54"/>
  <rect x="306" y="86" width="90" height="140" fill="#EBCB9E"/><rect x="322" y="112" width="22" height="26" fill="#BEE3F5"/><rect x="330" y="162" width="24" height="64" fill="#B98A54"/>
  <path d="M6 96 L49 66 L92 96z" fill="#C96F5A"/><path d="M306 86 L351 54 L396 86z" fill="#C96F5A"/></g>`;
}
function bunting(){ return `<g stroke-linecap="round">
  <path d="M10 40 Q200 84 390 36" stroke="#B7A67F" stroke-width="2.4" fill="none"/>
  <path d="M60 52 l7 14 l7 -12z" fill="#E86A92"/><path d="M120 62 l7 14 l7 -12z" fill="#58B368"/><path d="M185 66 l7 14 l7 -12z" fill="#F2C230"/><path d="M250 62 l7 14 l7 -12z" fill="#4FB3E8"/><path d="M315 50 l7 14 l7 -12z" fill="#9B7EDE"/></g>`;
}
function slipper(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-26 8 q-2 -14 6 -18 l4 10 q14 -4 22 2 q6 4 2 8 q-16 4 -34 -2z" fill="#BEE3F5" stroke="#7FB2E8" stroke-width="2"/>
  <path d="M-20 -6 l3 -6 M-6 -9 l2 -7 M8 -8 l3 -6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
  <rect x="-27" y="8" width="52" height="4.6" rx="2.2" fill="#7FB2E8"/></g>`;
}
const ART90_A1_C={
/* ---------- سندريلا (cn_) ---------- */
cn_cover(){ return scene(sun(52,44,26)+alleyHouses()+bunting()+cinderella(150,168,1.02)+`<g transform="translate(196 226) rotate(-24)"><rect x="-3" y="-26" width="6" height="34" rx="3" fill="#B98A54"/><path d="M-11 6 q11 -8 22 0 l-3 10 h-16z" fill="#7FB2E8"/></g>`+memoCat(316,238,.8), '#aee3ff', '#e8f7ff', 'cn_cover'); },
cn_work(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="240" width="400" height="60" fill="#D9B98A"/>`+cinderella(120,164,1.05)+`<g transform="translate(162 224) rotate(-24)"><rect x="-3" y="-26" width="6" height="34" rx="3" fill="#B98A54"/><path d="M-11 6 q11 -8 22 0 l-3 10 h-16z" fill="#7FB2E8"/></g>`+kid(268,168,.95,{who:'salma'})+kid(330,172,.92,{who:'zain'})+`<path d="M250 96 q10 -12 22 -2 M292 92 q10 -10 20 -2" stroke="#E86A92" stroke-width="3.4" fill="none"/>`, '#f7ecd2', '#f3e6c8', 'cn_work'); },
cn_fest(){ return scene(sun(52,44,26)+alleyHouses()+bunting()+kid(150,180,.95,{who:'salma'})+kid(216,184,.92,{who:'zain'})+ummKhairSil()+musicNote(96,120,1)+musicNote(330,110,1), '#aee3ff', '#e8f7ff', 'cn_fest'); },
cn_alone(){ return scene(moon(338,46,20)+alleyHouses()+cinderella(190,176,1.02,{expr:'sad'})+`<path class="anim-tear" d="M181 168 q-3 8 0 12 q3 -4 0 -12" fill="#7FB2E8"/>`, '#5f6f9a', '#93a5cc', 'cn_alone'); },
cn_fairy(){ return scene(moon(338,46,20)+alleyHouses()+cinderella(128,176,1.02,{expr:'surprise'})+ummKhair(272,164,1.02)+sparks([[210,110,3]])+sparks([[240,150,3]]), '#5f6f9a', '#93a5cc', 'cn_fairy'); },
cn_dress(){ return scene(moon(52,44,20)+alleyHouses()+cinderella(160,168,1.06,{variant:'party',expr:'surprise'})+ummKhair(292,164,1)+sparks([[120,120,3]])+sparks([[210,96,3]])+sparks([[250,180,3]])+slipper(160,262,1.1), '#6f639f', '#a79bd0', 'cn_dress'); },
cn_ready(){ return scene(moon(52,44,20)+alleyHouses()+cinderella(104,170,1.04,{variant:'party'})+horse(238,158,.92)+`<g transform="translate(316 168)"><rect x="-34" y="-16" width="68" height="40" rx="9" fill="#C96F5A"/><circle cx="-18" cy="28" r="11" fill="#5d4126"/><circle cx="20" cy="28" r="11" fill="#5d4126"/><circle cx="-26" cy="-20" r="5" fill="#E86A92"/><circle cx="0" cy="-24" r="5" fill="#F2C230"/><circle cx="26" cy="-20" r="5" fill="#E86A92"/><rect x="-30" y="-34" width="60" height="16" rx="7" fill="#E8A33D"/></g>`+ummKhair(52,190,.8), '#6f639f', '#a79bd0', 'cn_ready'); },
cn_party(){ return scene(alleyHouses()+bunting()+cinderella(160,166,1.04,{variant:'party'})+kid(248,170,1,{who:'karim'})+musicNote(80,110,1)+musicNote(322,96,1)+musicNote(210,70,1)+`<circle cx="204" cy="238" r="30" fill="#F2C230" opacity=".18"/>`, '#ffe0ae', '#fff3d6', 'cn_party'); },
cn_run(){ return scene(moon(52,44,20)+alleyHouses()+cinderella(140,172,1,{variant:'party',expr:'surprised'})+`<g transform="translate(268 216)"><rect x="-34" y="0" width="68" height="12" rx="4" fill="#B98A54"/><rect x="-28" y="12" width="56" height="10" rx="4" fill="#A9743F"/>${slipper(0,-8,1)}</g>`+`<g font-size="15" fill="#fff" font-weight="bold"><text x="306" y="70">دونج... دونج...</text></g>`, '#5f6f9a', '#93a5cc', 'cn_run'); },
cn_search(){ return scene(sun(340,44,26)+alleyHouses()+kid('karim',140,168,1,{who:'karim'})+slipper(196,196,1.25)+kid('salma',282,176,.92,{expr:'sad'})+kid('zain',338,180,.88,{expr:'sad'}), '#aee3ff', '#e8f7ff', 'cn_search'); },
cn_fit(){ return scene(alleyHouses()+bunting()+cinderella(140,168,1.04,{variant:'party'})+slipper(146,256,1.15)+kid(238,170,1,{who:'karim'})+ummKhair(330,178,.9)+`<path d="M52 120 q6 -14 18 -16 M66 104 q12 -6 20 2" stroke="#E86A92" stroke-width="3.2" fill="none" stroke-linecap="round"/>`, '#ffe0ae', '#fff3d6', 'cn_fit'); },
/* ---------- الأرنب والأسد والبير (rw_) ---------- */
rw_cover(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(56,124,.9)+lionSultan(216,168,1.1,{expr:'angry'})+rabbit(330,232,.8,{expr:'scared'})+butterfly(120,110,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'rw_cover'); },
rw_roar(){ return scene(hills('#F2D492','#E3BC6B')+lionSultan(170,160,1.28,{expr:'angry',who:'lion'})+`<path d="M268 120 q22 -10 34 4 M272 146 q24 -4 32 10" stroke="#C96F5A" stroke-width="4" fill="none" stroke-linecap="round"/>`+rabbit(338,238,.72,{expr:'scared'})+fishC(60,250), '#ffe0ae', '#fff3d6', 'rw_roar'); },
rw_meeting(){ return scene(cloud(200,36,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(200,110,1.15)+rabbit(110,224,.85)+memoCat(168,238,.85)+sheep(248,214,.9)+batC(322,120)+`<g font-size="17" fill="#5d7a4a" font-weight="bold"><text x="86" y="80">هنعمل إيه؟</text></g>`, '#aee3ff', '#e8f7ff', 'rw_meeting'); },
rw_volunteer(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(330,116,.9)+rabbit(180,190,1.05,{who:'rabbit'})+memoCat(96,238,.85,{expr:'surprise'})+sheep(286,222,.88,true), '#aee3ff', '#e8f7ff', 'rw_volunteer'); },
rw_wait(){ return scene(hills('#F2D492','#E3BC6B')+lionSultan(180,166,1.2,{expr:'angry',who:'lion'})+`<path d="M60 262 q14 -8 28 0 q14 8 28 0 M268 268 q14 -8 28 0 q14 8 28 0" stroke="#C9A86A" stroke-width="3.4" fill="none"/>`, '#ffe0ae', '#fff3d6', 'rw_wait'); },
rw_claim(){ return scene(hills('#BEE8C9','#8FD0A0')+rabbit(120,196,1.02,{who:'rabbit'})+lionSultan(272,168,1.14,{expr:'surprise'}), '#aee3ff', '#e8f7ff', 'rw_claim'); },
rw_lionask(){ return scene(hills('#BEE8C9','#8FD0A0')+lionSultan(190,164,1.2,{expr:'angry',who:'lion'})+rabbit(330,230,.78,{expr:'scared'}), '#aee3ff', '#e8f7ff', 'rw_lionask'); },
rw_well(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+well(200,216)+rabbit(104,208,.95,{who:'rabbit'})+lionSultan(316,182,1.05), '#aee3ff', '#e8f7ff', 'rw_well'); },
rw_echo(){ return scene(hills('#BEE8C9','#8FD0A0')+well(200,222)+lionSultan(200,128,1.02,{expr:'angry',who:'lion'})+`<ellipse cx="200" cy="212" rx="34" ry="9" fill="#4FB3E8"/><g transform="translate(200 214) scale(.62)">${lionHeadOnly()}</g>`+`<g font-size="16" fill="#4A7FB5" font-weight="bold"><text x="262" y="170">ررررر!</text></g>`, '#aee3ff', '#e8f7ff', 'rw_echo'); },
rw_splash(){ return scene(hills('#BEE8C9','#8FD0A0')+well(200,222)+`<g transform="translate(200 190)">${lionWet()}</g>`+`<path class="anim-bub" d="M168 176 q-6 -14 0 -22 M200 168 q-4 -16 2 -26 M232 176 q6 -14 0 -22" stroke="#4FB3E8" stroke-width="4" fill="none" stroke-linecap="round"/>`+rabbit(92,214,.9,{expr:'surprise'})+memoCat(316,232,.85), '#aee3ff', '#e8f7ff', 'rw_splash'); },
rw_promise(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+well(120,228)+lionSultan(238,176,1.08,{expr:'sad',who:'lion'})+rabbit(336,224,.9)+`<path d="M150 190 q30 -26 62 -6" stroke="#8A5A24" stroke-width="4" fill="none"/>`, '#aee3ff', '#e8f7ff', 'rw_promise'); },
rw_friends(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+lionSultan(140,176,1.05)+rabbit(238,220,.95,{hop:1})+memoCat(306,238,.88)+sheep(352,220,.8)+butterfly(90,110,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'rw_friends'); },
};
function ummKhairSil(){ return `<g transform="translate(316 168) scale(.9)"><path d="M-14 4 L14 4 L20 52 L-20 52z" fill="#7A5FA0"/><circle cx="0" cy="-12" r="15" fill="#F7CFA5"/><path d="M-16 -10 a16 16 0 0 1 32 0 l0 10 q-8 -5 -16 -1 q-8 -4 -16 1z" fill="#E86A92"/></g>`; }
function well(x,y){ return `<g transform="translate(${x} ${y})">
  <ellipse cx="0" cy="0" rx="46" ry="13" fill="#4FB3E8"/><ellipse cx="0" cy="0" rx="46" ry="13" fill="none" stroke="#8A8F98" stroke-width="7"/>
  <path d="M-46 0 v26 a46 13 0 0 0 92 0 v-26" fill="#A9AEB8"/>
  <path d="M-46 8 a46 13 0 0 0 92 0" fill="none" stroke="#8A8F98" stroke-width="3" opacity=".6"/>
  <rect x="-52" y="-52" width="7" height="52" fill="#8A5A24"/><rect x="45" y="-52" width="7" height="52" fill="#8A5A24"/>
  <path d="M-56 -52 L0 -70 L56 -52z" fill="#C96F5A"/></g>`;
}
function lionHeadOnly(){ return `<g><circle cx="0" cy="0" r="23" fill="#8A5A24" opacity=".55"/><circle cx="0" cy="0" r="16.4" fill="#E8A33D"/><ellipse cx="0" cy="5" rx="8" ry="6" fill="#F7E3B0"/></g>`; }
function lionWet(){ return `<g><ellipse cx="0" cy="10" rx="30" ry="12" fill="#4FB3E8"/>${lionSultan(0,-6,.8,{expr:'surprise'})}<path d="M-24 -22 q-3 8 0 11 q3 -3 0 -11 M24 -22 q-3 8 0 11 q3 -3 0 -11" fill="#4FB3E8"/></g>`; }
Object.assign(ART, ART90_A1_C);


/* ================= A4 PRODUCTION CHARACTERS + SCENES =================
   Owner's rule (2026-11-28): animals keep REAL anatomy/proportions inside the
   warm style — no chibi distortion. Bodies are side-profile with a turned
   head so mouths (data-mouth) stay readable for talk ranges.
   Song pages: main characters are wrapped in dance() — an anim-bob whose
   duration is .6s, i.e. one bounce every 2 melody beats (.30s beat from the
   generated pentatonic song in the player). */

/* ---- small helpers ---- */
function dance(inner){ return `<g class="anim-bob" style="animation-duration:.6s">${inner}</g>`; }
function bubbles(x,y,n){ let s=''; for(let i=0;i<(n||4);i++){ s+=`<circle class="anim-bub" style="animation-delay:${(i*.7).toFixed(1)}s" cx="${x+i*11-((n||4)-1)*5.5}" cy="${y-i*7}" r="${3+(i%3)}" fill="#dff3ff" opacity=".75"/>`; } return s; }
function shellA(x,y,s,c){ c=c||'#f2a7c8'; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 4 a14 13 0 0 1 28 0 q-14 8 -28 0Z" fill="${c}"/><path d="M-14 4 q-7 -12 -2 -18 M-4 4 q-3 -13 2 -19 M6 4 q3 -13 8 -17 M14 4 q7 -10 10 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><path d="M-14 4 a14 13 0 0 1 28 0" fill="none" stroke="#d98aae" stroke-width="2"/></g>`; }
function coralA(x,y,s,c){ c=c||'#ef7d9b'; return `<g transform="translate(${x} ${y}) scale(${s})"><g class="anim-sway"><path d="M0 0 q-4 -22 -14 -30 M0 0 q0 -26 4 -34 M0 0 q6 -20 16 -26 M0 0 q10 -12 18 -14" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/></g><circle cx="-14" cy="-30" r="4" fill="${c}"/><circle cx="4" cy="-34" r="4" fill="${c}"/><circle cx="16" cy="-26" r="4" fill="${c}"/><circle cx="18" cy="-14" r="3.4" fill="${c}"/></g>`; }
function weed(x,y,s,c){ c=c||'#3f9e57'; return `<g transform="translate(${x} ${y}) scale(${s})"><g class="anim-sway"><path d="M0 0 q-8 -20 2 -38 M6 0 q-2 -24 10 -40 M-6 0 q-10 -16 -4 -32" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>`; }
function starfishA(x,y,s,c){ c=c||'#f59d3c'; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -12 L3.5 -3.5 L12 -3.5 L5.6 2.4 L8 11 L0 5.6 L-8 11 L-5.6 2.4 L-12 -3.5 L-3.5 -3.5Z" fill="${c}" stroke="#d97c22" stroke-width="1.6"/><circle cx="0" cy="-2" r="1.6" fill="#fff" opacity=".7"/></g>`; }
function seaSand(){ return `<path d="M0 252 Q120 228 230 248 T400 244 V300 H0Z" fill="#f2dfa8"/><path d="M0 268 Q140 250 260 264 T400 262 V300 H0Z" fill="#e8cd8d"/>`; }
function seaWaves(y,c){ return `<path class="anim-flow" d="M0 ${y} Q50 ${y-7} 100 ${y} T200 ${y} T300 ${y} T400 ${y}" stroke="${c}" stroke-width="3.4" fill="none" opacity=".7"/>`; }
function fenceA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-90 0 h180 M-90 -14 h180" stroke="#b98a54" stroke-width="4" stroke-linecap="round"/><path d="M-80 -22 v30 M-40 -22 v30 M0 -22 v30 M40 -22 v30 M80 -22 v30" stroke="#a5712e" stroke-width="4.4" stroke-linecap="round"/></g>`; }

/* ---- صدفة جنية البحر: girl's upper body + realistic pearly fish tail ---- */
function mermaid(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', skin='#f7cfa5', hair='#2e6f7e';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <g class="anim-tail" style="animation-duration:2.8s"><path d="M-13 2 Q-26 26 -21 52 Q-17 68 -3 70 Q8 64 6 48 Q4 30 13 16 Q17 6 14 2Z" fill="#c9b8e8"/>
   <path d="M-21 52 q-16 2 -20 15 q12 0 18 -7 q4 11 15 9 q-2 -11 2 -17z" fill="#b39ddb"/>
   <path d="M-16 18 q6 4 12 0 M-18 32 q7 4 13 0 M-16 46 q6 4 11 0" stroke="#a78fd0" stroke-width="2.2" fill="none"/></g>
   <g class="anim-breath"><path d="M-15 -26 Q-19 -6 -13 4 L13 4 Q19 -6 15 -26 Q0 -32 -15 -26Z" fill="${skin}"/>
   <path d="M-13 -18 q13 -8 26 0 q-3 8 -13 8 q-10 0 -13 -8Z" fill="#f2a7c8"/>
   <circle cx="-6" cy="-14" r="4.4" fill="#ef7d9b"/><circle cx="6" cy="-14" r="4.4" fill="#ef7d9b"/></g>
   <path d="M-16 -22 q-6 12 -2 26 M16 -22 q6 12 2 26" stroke="${skin}" stroke-width="6" fill="none" stroke-linecap="round"/>
   <g class="anim-look"><circle cx="0" cy="-44" r="16.5" fill="${skin}"/>
   <path d="M-16.5 -46 a16.5 16.5 0 0 1 33 0 l0 4 q-16.5 7 -33 0Z" fill="${hair}"/>
   <path d="M-16 -44 q-5 18 0 34 M16 -44 q5 18 0 34" stroke="${hair}" stroke-width="6" fill="none" stroke-linecap="round"/>
   <circle cx="-13" cy="-56" r="3" fill="#f2a7c8"/><circle cx="4" cy="-60" r="3" fill="#ffe9a8"/><circle cx="14" cy="-55" r="3" fill="#f2a7c8"/>
   ${browsP(0,-50,6.6,expr,'#5b4632')}
   ${eyeP(-6.2,-44,3,expr)} ${eyeP(6.2,-44,3,expr,.5)}
   <circle cx="-11" cy="-38" r="2.8" fill="#f5a3ba" opacity=".7"/><circle cx="11" cy="-38" r="2.8" fill="#f5a3ba" opacity=".7"/>
   ${mouthP('mermaid',0,-36.4,expr,5)}</g></g>`;
}
/* ---- الحوتة الكبيرة: realistic whale, side profile, spout ---- */
function whale(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, body='#7a9cc6', belly='#dbe9f7';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <path class="anim-tail" style="animation-duration:2.2s" d="M44 -6 q20 -16 30 -8 q-6 10 -18 12 q10 2 14 10 q-14 4 -26 -6z" fill="${body}"/>
   <g class="anim-breath"><ellipse cx="0" cy="0" rx="52" ry="26" fill="${body}"/><ellipse cx="-6" cy="12" rx="40" ry="12" fill="${belly}"/></g>
   <path d="M14 14 q10 10 22 8 q-4 8 -14 8 q-8 -4 -8 -16z" fill="${body}"/>
   <path d="M-8 -24 q-3 -8 -10 -10 M-2 -25 q0 -9 -6 -12" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>
   <g class="anim-bub"><circle cx="-12" cy="-40" r="3" fill="#dff3ff"/><circle cx="-4" cy="-48" r="2.4" fill="#dff3ff"/></g>
   ${eyeP(-34,-6,3.4,expr)}
   ${mouthP('whale',-38,8,expr,5.4)}
   <path d="M-44 -2 q-6 4 -2 8" stroke="#5d7ea6" stroke-width="2.2" fill="none"/></g>`;
}
/* ---- الأخطبوط: round head, eight curving arms ---- */
function octopus(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', body='#b678c9', dark='#9658a8';
  const arm=(dx,sw,delay)=>`<g class="anim-sway" style="animation-delay:${delay}s"><path d="M${dx} 8 q${sw} 22 ${dx+sw*.4} 40" stroke="${body}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="${dx+sw*.4}" cy="48" r="2" fill="#fff" opacity=".7"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
   ${arm(-20,-14,0)}${arm(-13,-6,.4)}${arm(-6,-1,.8)}${arm(1,2,1.2)}${arm(8,7,.6)}${arm(15,13,1)}${arm(-24,-20,1.4)}${arm(20,18,.2)}
   <g class="anim-breath"><path d="M-26 10 a26 26 0 0 1 52 0 q-4 8 -26 8 q-22 0 -26 -8Z" fill="${body}"/></g>
   <path d="M-26 10 a26 26 0 0 1 52 0" fill="none" stroke="${dark}" stroke-width="2"/>
   ${browsP(0,-8,8,expr,dark)}
   ${eyeP(-9,-2,3.6,expr)} ${eyeP(9,-2,3.6,expr,.5)}
   <circle cx="-14" cy="6" r="2.6" fill="#ef9ec4" opacity=".8"/><circle cx="14" cy="6" r="2.6" fill="#ef9ec4" opacity=".8"/>
   ${mouthP('octopus',0,8,expr,5)}</g>`;
}
/* ---- السلطعون: walks sideways, two claws, stalk eyes ---- */
function crab(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', body='#e2703d', dark='#b8522a';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <g class="anim-legf"><path d="M-24 6 l-14 4 M-22 12 l-12 8 M24 6 l14 4 M22 12 l12 8" stroke="${dark}" stroke-width="3.4" stroke-linecap="round"/></g>
   <g class="anim-bob" style="animation-duration:1.4s"><path d="M-26 -2 q-14 -10 -20 -2 q-4 8 4 10 q8 0 12 -6z" fill="${body}"/><path d="M-40 -8 q-4 4 0 8" stroke="${dark}" stroke-width="2.4" fill="none"/>
   <path d="M26 -2 q14 -10 20 -2 q4 8 -4 10 q-8 0 -12 -6z" fill="${body}"/><path d="M40 -8 q4 4 0 8" stroke="${dark}" stroke-width="2.4" fill="none"/></g>
   <g class="anim-breath"><ellipse cx="0" cy="4" rx="27" ry="17" fill="${body}"/><ellipse cx="0" cy="10" rx="18" ry="8" fill="#f7b98a" opacity=".8"/></g>
   <path d="M-10 -10 v-8 M10 -10 v-8" stroke="${dark}" stroke-width="2.6" stroke-linecap="round"/>
   ${eyeP(-10,-20,3,expr)} ${eyeP(10,-20,3,expr,.5)}
   ${mouthP('crab',0,8,expr,5)}
   <circle cx="-14" cy="2" r="1.6" fill="${dark}"/><circle cx="14" cy="2" r="1.6" fill="${dark}"/></g>`;
}
/* ---- حيوانات المزرعة بأفواه تتكلم (نِسَب واقعية، جسم جانبي وراس مائلة) ---- */
function farmDog(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', fur='#d9a05f', dark='#b57e3e';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <g class="anim-wag" style="animation-duration:1.8s"><path d="M30 22 Q52 16 50 -2" stroke="${dark}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
   <path d="M-18 44 l-3 14 M16 44 l3 14" stroke="${dark}" stroke-width="8" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="26" rx="36" ry="24" fill="${fur}"/><ellipse cx="4" cy="34" rx="24" ry="13" fill="#f2e2c8" opacity=".85"/></g>
   <g transform="translate(-34 4)"><path d="M-12 -10 q-10 4 -8 18 q8 2 10 -8z" fill="${dark}"/>
   <circle cx="0" cy="0" r="19" fill="${fur}"/>
   <ellipse cx="-14" cy="8" rx="10" ry="7" fill="#f2e2c8"/>
   <circle cx="-22" cy="4" r="3.6" fill="#5b3a1a"/>
   ${eyeP(-4,-6,3.2,expr)} ${eyeP(8,-6,3.2,expr,.5)}
   ${mouthP('dog',-12,12,expr,5)}
   <g class="anim-pant"><path d="M-16 14 q-2 8 3 10 q5 -2 3 -10z" fill="#ef7d9b"/></g></g></g>`;
}
function farmCow(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', fur='#f2ede2', dark='#8a6a4a';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <g class="anim-wag" style="animation-duration:2.2s"><path d="M32 0 q-8 12 -4 24" stroke="#d9cfbc" stroke-width="4" fill="none" stroke-linecap="round"/></g>
   <path d="M-18 16 v20 M14 16 v20 M-24 14 v20 M22 14 v20" stroke="#e8e2d6" stroke-width="6" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="2" rx="34" ry="17" fill="${fur}"/><ellipse cx="-12" cy="-2" rx="11" ry="7" fill="${dark}"/><ellipse cx="12" cy="8" rx="8" ry="5.4" fill="${dark}"/></g>
   <g transform="translate(36 -10)"><path d="M-8 -14 q-4 -10 2 -14 q4 6 2 12z" fill="#f2ede2" stroke="${dark}" stroke-width="1.6"/><path d="M8 -14 q4 -10 -2 -14 q-4 6 -2 12z" fill="#f2ede2" stroke="${dark}" stroke-width="1.6"/>
   <ellipse cx="0" cy="0" rx="13" ry="11" fill="${fur}"/>
   <ellipse cx="0" cy="7" rx="9" ry="6" fill="#e8c8c0"/>
   <ellipse cx="-4" cy="6" rx="1.8" ry="2.4" fill="#8a6a4a"/><ellipse cx="4" cy="6" rx="1.8" ry="2.4" fill="#8a6a4a"/>
   ${eyeP(-6,-4,2.8,expr)} ${eyeP(6,-4,2.8,expr,.5)}
   ${mouthP('cow',0,10,expr,4.6)}</g></g>`;
}
function farmSheep(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M-12 14 v16 M10 14 v16" stroke="#6b5540" stroke-width="5" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="0" rx="26" ry="16" fill="#f7f3e8"/><circle cx="-14" cy="-8" r="10" fill="#f7f3e8"/><circle cx="4" cy="-11" r="11" fill="#f7f3e8"/><circle cx="16" cy="-6" r="9" fill="#f7f3e8"/></g>
   <g transform="translate(28 0)"><ellipse cx="0" cy="0" rx="9" ry="7.4" fill="#8a715a"/>
   <path d="M-6 -5 q-5 -5 -9 -3 M6 -6 q4 -6 9 -4" stroke="#8a715a" stroke-width="3" fill="none" stroke-linecap="round"/>
   ${eyeP(-3.4,-1,2,expr)} ${eyeP(3.4,-1,2,expr,.4)}
   ${mouthP('sheep',0,4.4,expr,3.6)}</g></g>`;
}
function farmDuck(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', body='#f7f0e0', dark='#c98a3a';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M-8 26 l-2 9 M8 26 l2 9" stroke="#e2701d" stroke-width="3.4" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="10" rx="26" ry="19" fill="${body}"/></g>
   <g class="anim-flap" style="animation-duration:2.6s"><path d="M-14 2 q-16 -2 -20 -14 q14 -4 22 6Z" fill="#efe3c8"/></g>
   <path d="M16 -2 q14 -12 12 -24 q10 6 8 16 q10 -2 10 6 q-2 12 -16 14Z" fill="${dark}"/>
   <g transform="translate(-20,-12)"><circle cx="0" cy="0" r="11.5" fill="${body}"/>
   ${eyeP(-3.4,-1.4,2.2,expr)}
   <g class="mouthG" data-mouth="duck"><path d="M-11 -0.6 l-8 2.6 l8 3Z" fill="#e2701d"/><path d="M-10.8 3.4 l-6.4 3 l6.8 .4Z" fill="#c2520a"/></g></g></g>`;
}
function farmDonkey(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', fur='#b3a696';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M-18 16 v21 M14 16 v21 M-24 14 v21 M22 14 v21" stroke="#9a8d80" stroke-width="6" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="2" rx="32" ry="15" fill="${fur}"/></g>
   <path d="M27 -2 q13 -2 15 -13" stroke="${fur}" stroke-width="9" fill="none" stroke-linecap="round"/>
   <g transform="translate(45 -17)"><ellipse cx="0" cy="0" rx="10" ry="6.4" fill="#c2b4a4"/>
   <g class="anim-flap" style="animation-duration:5s"><path d="M-7 -5 q-3 -14 3 -20 q6 8 3 19Z" fill="${fur}"/></g>
   <path d="M2 -6 q3 -13 10 -16 q3 9 -3 18Z" fill="${fur}"/>
   ${eyeP(-3,-1,2.2,expr)}
   ${mouthP('donkey',-2,4.4,expr,3.6)}</g>
   <g class="anim-wag" style="animation-duration:2.2s"><path d="M-32 -2 q-9 12 -5 24" stroke="#8a7a68" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`;
}
function farmHorse(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', fur='#b9834a', dark='#8a5a24';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M28 -18 q26 -8 30 8 q2 12 -8 16 l-16 2 q-8 -12 -6 -24z" fill="#a9743f"/>
   <path d="M52 -26 q6 -12 12 -14 q-2 10 -6 16z" fill="${dark}"/>
   <path d="M30 -24 q-6 -14 -2 -24 q8 8 10 20z" fill="${dark}"/>
   <g class="anim-breath"><ellipse cx="0" cy="0" rx="40" ry="20" fill="${fur}"/></g>
   <path d="M-36 -14 q-12 16 -8 34 q8 -4 10 -18 q1 -10 -2 -16z" fill="${dark}"/>
   <rect x="-28" y="14" width="7" height="26" rx="3" fill="#a9743f"/><rect x="20" y="14" width="7" height="26" rx="3" fill="#a9743f"/>
   <rect x="-29" y="37" width="9" height="5" rx="2" fill="#5d4126"/><rect x="19" y="37" width="9" height="5" rx="2" fill="#5d4126"/>
   <g transform="translate(54 -12)"><ellipse cx="0" cy="0" rx="9" ry="6" fill="#c99a63"/>
   ${eyeP(-2,-3,2.2,expr)}
   ${mouthP('horse',2,3.4,expr,3.4)}</g></g>`;
}
function rooster(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M18 -4 q16 -14 14 -26 q12 6 10 18 q12 -2 12 8 q-2 14 -18 16Z" fill="#8a5a24"/>
   <path d="M-8 26 l-2 9 M8 26 l2 9" stroke="#e2701d" stroke-width="3.4" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="10" rx="25" ry="19" fill="#a5712e"/></g>
   <g class="anim-flap" style="animation-duration:2.4s"><path d="M-14 2 q-16 -2 -20 -14 q14 -4 22 6Z" fill="#c98a3a"/></g>
   <g transform="translate(-20,-12)"><circle cx="0" cy="0" r="11.5" fill="#a5712e"/>
   <path d="M-4 -11 q1 -5 5 -5 q3 3 1 6 q4 -3 6 0 q1 4 -3 6" stroke="#e2483d" stroke-width="3" fill="none" stroke-linecap="round"/>
   ${eyeP(-3.4,-1.4,2.2,expr)}
   <g class="mouthG" data-mouth="rooster"><path d="M-11 -0.6 l-7.4 2.4 l7.4 2.8Z" fill="#e2701d"/><path d="M-10.8 3 l-6 3 l6.4 .4Z" fill="#c2520a"/></g>
   <path d="M-2 8 q3 4 1 8" stroke="#e2483d" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></g>`;
}
function farmElephant(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', fur='#8b99b0', dark='#7d8aa0';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M-14 22 v20 M12 22 v20 M-30 20 v18 M26 18 v18" stroke="${dark}" stroke-width="8" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="4" rx="42" ry="24" fill="${fur}"/></g>
   <g class="anim-sway"><path d="M-50 4 q-6 18 2 30 q4 6 10 2" stroke="${fur}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
   <g transform="translate(-38 -2)"><circle cx="0" cy="0" r="17" fill="${fur}"/>
   <g class="anim-flap" style="animation-duration:4.6s"><ellipse cx="12" cy="0" rx="11" ry="14" fill="${dark}"/></g>
   ${eyeP(-4,-4,2.8,expr)}
   ${mouthP('elephant',-2,10,expr,4.4)}</g>
   <path d="M40 0 q10 2 12 10" stroke="${dark}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
}
function farmMonkey(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', fur='#8a6a42', light='#d9b98a';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path class="anim-tail" style="animation-duration:2.6s" d="M22 16 q22 2 20 -16 q-2 -8 -10 -8" stroke="${fur}" stroke-width="6" fill="none" stroke-linecap="round"/>
   <path d="M-12 30 v12 M10 30 v12" stroke="${fur}" stroke-width="6" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="12" rx="22" ry="18" fill="${fur}"/><ellipse cx="0" cy="18" rx="13" ry="10" fill="${light}"/></g>
   <path d="M-18 2 q-12 4 -14 14 M18 2 q12 4 14 14" stroke="${fur}" stroke-width="6" fill="none" stroke-linecap="round"/>
   <g transform="translate(0,-12)"><circle cx="-14" cy="-2" r="7" fill="${fur}"/><circle cx="-14" cy="-2" r="3.6" fill="${light}"/><circle cx="14" cy="-2" r="7" fill="${fur}"/><circle cx="14" cy="-2" r="3.6" fill="${light}"/>
   <circle cx="0" cy="0" r="15" fill="${fur}"/>
   <ellipse cx="0" cy="4" rx="10" ry="8" fill="${light}"/>
   ${browsP(0,-8,6,expr,'#5d4126')}
   ${eyeP(-6,-4,2.8,expr)} ${eyeP(6,-4,2.8,expr,.5)}
   ${mouthP('monkey',0,7,expr,4.6)}</g></g>`;
}
function songBird(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', c=o.color||'#e2701d';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M2 9 l-1 6 M-4 9 l-1 6" stroke="#8a5a24" stroke-width="1.8" stroke-linecap="round"/>
   <g class="anim-flap" style="animation-duration:1.9s"><path d="M6 4 q14 2 18 12 q-12 2 -18 -4Z" fill="${c}"/></g>
   <ellipse class="anim-breath" cx="0" cy="0" rx="13" ry="10" fill="${c}"/>
   <g transform="translate(-11 -7)"><circle cx="0" cy="0" r="7.5" fill="${c}"/>
   ${eyeP(-2,-1,1.7,expr)}
   <g class="mouthG" data-mouth="bird"><path d="M-7 0 l-5.4 2 5.4 2.2Z" fill="#f5a623"/><path d="M-6.8 2.4 l-4.6 2.4 l4.8 .6Z" fill="#c2520a"/></g></g></g>`;
}
function farmDove(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M2 9 l-1 6 M-4 9 l-1 6" stroke="#c2520a" stroke-width="1.8" stroke-linecap="round"/>
   <g class="anim-flap" style="animation-duration:2.2s"><path d="M6 4 q14 2 18 12 q-12 2 -18 -4Z" fill="#f2ede2"/></g>
   <ellipse class="anim-breath" cx="0" cy="0" rx="13" ry="10" fill="#fff"/>
   <g transform="translate(-11 -7)"><circle cx="0" cy="0" r="7.5" fill="#fff"/>
   ${eyeP(-2,-1,1.7,expr)}
   <g class="mouthG" data-mouth="dove"><path d="M-7 0 l-5 2 5 2Z" fill="#e2701d"/><path d="M-6.8 2.2 l-4.2 2.2 l4.4 .6Z" fill="#c2520a"/></g></g></g>`;
}
function farmFrog(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', body='#58b368', dark='#3f8f4f';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M-16 14 q-10 6 -8 12 M16 14 q10 6 8 12" stroke="${dark}" stroke-width="5" fill="none" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="6" rx="24" ry="14" fill="${body}"/><ellipse cx="0" cy="12" rx="15" ry="7" fill="#cfeecb"/></g>
   <circle cx="-12" cy="-6" r="8" fill="${body}"/><circle cx="12" cy="-6" r="8" fill="${body}"/>
   ${eyeP(-12,-6,3,expr)} ${eyeP(12,-6,3,expr,.5)}
   ${mouthP('frog',0,8,expr,8)}
   <circle cx="-14" cy="4" r="1.8" fill="${dark}"/><circle cx="14" cy="4" r="1.8" fill="${dark}"/></g>`;
}

/* ---- العيلة: ماما وبابا وتيتة وجدو (نفس نمط وشوش الأطفال) ---- */
function parentBase(x,y,s,o,conf){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#f2c894';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-17 12 Q-25 22 -22 34 M17 12 Q25 22 22 34" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>
   <path d="M-16 6 Q-18 34 -15 54 L15 54 Q18 34 16 6 Q0 -2 -16 6Z" fill="${conf.shirt}"/>
   ${conf.dress?`<path d="M-16 40 L-22 62 L22 62 L16 40Z" fill="${conf.shirt}"/>`:''}
   <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>${conf.hair}
   ${browsP(0,-19,6.4,expr,'#5b4632')}
   ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
   <path d="M0 -9.6 q2 2.4 0 4.6" stroke="#d99e63" stroke-width="1.7" fill="none" stroke-linecap="round"/>
   <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
   ${conf.extra||''}
   ${mouthP(conf.who,0,-3.4,expr,5)}</g></g>`;
}
function mamaA(x,y,s,o){
  return parentBase(x,y,s,o,{who:'mama',shirt:'#ef7d9b',dress:true,
    hair:`<path d="M-15 -13 a15 15 0 0 1 30 0 l0 8 q-15 7 -30 0Z" fill="#3a2617"/><path d="M-15 -12 q-4 18 1 32 M15 -12 q4 18 -1 32" stroke="#3a2617" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-14" cy="22" r="3" fill="#ffd34d"/><circle cx="14" cy="22" r="3" fill="#ffd34d"/>`});
}
function babaA(x,y,s,o){
  return parentBase(x,y,s,o,{who:'baba',shirt:'#4f8fd0',
    hair:`<path d="M-15 -13 a15 15 0 0 1 30 -2 q-8 -4 -15 -3 q-13 1 -15 5Z" fill="#2c2019"/>`,
    extra:`<path d="M-6 -6 q6 -3 12 0" stroke="#2c2019" stroke-width="2.6" fill="none" stroke-linecap="round"/>`});
}
function tetaA(x,y,s,o){
  return parentBase(x,y,s,o,{who:'teta',shirt:'#7a6a9a',dress:true,
    hair:`<path d="M-15 -13 a15 15 0 0 1 30 0 l0 4 q-15 6 -30 0Z" fill="#cfc8c2"/><circle cx="0" cy="-28" r="5.5" fill="#cfc8c2"/>`,
    extra:`<circle cx="-6" cy="-13" r="4.6" fill="none" stroke="#5b4632" stroke-width="1.4"/><circle cx="6" cy="-13" r="4.6" fill="none" stroke="#5b4632" stroke-width="1.4"/><path d="M-1.4 -13 h2.8" stroke="#5b4632" stroke-width="1.4"/>`});
}
function gedoA(x,y,s,o){
  return parentBase(x,y,s,o,{who:'gedo',shirt:'#d9c8a8',
    hair:`<path d="M-15 -13 a15 15 0 0 1 30 -2 q-8 -4 -15 -3 q-13 1 -15 5Z" fill="#cfc8c2"/>`,
    extra:`<path d="M-7 -6 q7 -4 14 0" stroke="#cfc8c2" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-6" cy="-13" r="4.6" fill="none" stroke="#5b4632" stroke-width="1.4"/><circle cx="6" cy="-13" r="4.6" fill="none" stroke="#5b4632" stroke-width="1.4"/><path d="M-1.4 -13 h2.8" stroke="#5b4632" stroke-width="1.4"/>`});
}

/* ---- أدوات: حوض وحنفية وصابونة وسرير وفرشة ---- */
function sinkA(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-52" y="-58" width="104" height="10" rx="4" fill="#b98a54"/>
   <path d="M-14 -58 v-16 q0 -8 8 -8 h12 q8 0 8 8" stroke="#8a9aa8" stroke-width="6" fill="none" stroke-linecap="round"/>
   <path d="M14 -74 q10 0 10 8" stroke="#8a9aa8" stroke-width="6" fill="none" stroke-linecap="round"/>
   <path class="anim-flow" d="M24 -66 v22" stroke="#4fb3e8" stroke-width="4" stroke-linecap="round"/>
   <ellipse cx="0" cy="-38" rx="56" ry="16" fill="#e8f4fa" stroke="#8a9aa8" stroke-width="3"/>
   <ellipse cx="0" cy="-38" rx="44" ry="10" fill="#bde6ff"/>
   <path d="M-56 -24 h112 v44 q0 10 -10 10 h-92 q-10 0 -10 -10z" fill="#d9c8a8"/>
   <circle cx="-38" cy="-10" r="4" fill="#fff" opacity=".8"/><circle cx="30" cy="-6" r="3" fill="#fff" opacity=".8"/></g>`;
}
function soapA(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="anim-bob" style="animation-duration:2.4s"><rect x="-20" y="-9" width="40" height="18" rx="9" fill="#f2a7c8" stroke="#d98aae" stroke-width="2"/><ellipse cx="0" cy="-2" rx="12" ry="4" fill="#fff" opacity=".5"/></g>${bubbles(0,-24,3)}</g>`;
}
function towelA(x,y,s,c){
  c=c||'#58b368'; return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="4" fill="#8a5a24"/><path d="M-16 -30 h32 l-3 52 q-13 6 -26 0z" fill="${c}"/><path d="M-16 -18 h32 M-15 -6 h30" stroke="#fff" stroke-width="3" opacity=".6"/></g>`;
}
function bedA(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-70" y="-10" width="140" height="34" rx="8" fill="#8a5a24"/>
   <rect x="-70" y="-34" width="10" height="34" rx="4" fill="#8a5a24"/><rect x="60" y="-34" width="10" height="34" rx="4" fill="#8a5a24"/>
   <rect x="-64" y="-24" width="34" height="16" rx="7" fill="#fff"/>
   <path class="anim-breath" d="M-30 -24 h94 v16 q-47 10 -94 0z" fill="#7fb2e8"/>
   <circle cx="-46" cy="-16" r="4" fill="#f2c230"/><circle cx="20" cy="-14" r="4" fill="#ef7d9b"/></g>`;
}
function brushA(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-20" width="8" height="34" rx="4" fill="#4f8fd0" transform="rotate(-18)"/><ellipse cx="8" cy="-24" rx="9" ry="6" fill="#fff" stroke="#8a9aa8" stroke-width="1.6" transform="rotate(-18 8 -24)"/><circle cx="4" cy="-26" r="1.6" fill="#4fb3e8"/><circle cx="9" cy="-24" r="1.6" fill="#4fb3e8"/><circle cx="13" cy="-21" r="1.6" fill="#4fb3e8"/></g>`;
}
/* ---- بطاقات الأرقام والحروف والألوان ---- */
function numTile(x,y,n,c){
  return `<g transform="translate(${x} ${y})"><rect x="-34" y="-34" width="68" height="68" rx="14" fill="${c}" stroke="#fff" stroke-width="3"/><text x="0" y="18" text-anchor="middle" font-size="44" font-weight="bold" fill="#fff" font-family="inherit">${n}</text></g>`;
}
function colorBall(x,y,r,c){
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}"/><ellipse cx="${-r*.34}" cy="${-r*.36}" rx="${r*.3}" ry="${r*.2}" fill="#fff" opacity=".55" transform="rotate(-24)"/></g>`;
}
function appleA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -14 q4 -8 12 -8" stroke="#58b368" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="14" ry="13" fill="#e2483d"/><path d="M-8 -8 q4 -6 8 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></g>`; }
function orangeA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="13" fill="#f08a2e"/><path d="M0 -13 q4 -6 10 -6" stroke="#58b368" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-4" cy="-4" r="2" fill="#fff" opacity=".5"/></g>`; }
function grapesA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-7" cy="-8" r="5" fill="#9b7ede"/><circle cx="7" cy="-8" r="5" fill="#9b7ede"/><circle cx="0" cy="0" r="5" fill="#8a6fd0"/><circle cx="-7" cy="8" r="5" fill="#9b7ede"/><circle cx="7" cy="8" r="5" fill="#9b7ede"/><path d="M0 -14 q2 -8 8 -10" stroke="#58b368" stroke-width="2.6" fill="none"/></g>`; }
function lemonA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="14" ry="9" fill="#f2d230" transform="rotate(-18)"/><circle cx="-13" cy="-6" r="2.4" fill="#d9b41c"/><circle cx="13" cy="6" r="2.4" fill="#d9b41c"/></g>`; }
function bananaA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -10 q-6 16 6 22 q12 4 16 -6 q-8 2 -14 -4 q-6 -6 -2 -14z" fill="#ffd34d" stroke="#d9a41c" stroke-width="1.6"/></g>`; }
function flowerA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-9" r="5" fill="#ef7d9b"/><circle cx="9" cy="0" r="5" fill="#ef7d9b"/><circle cx="0" cy="9" r="5" fill="#ef7d9b"/><circle cx="-9" cy="0" r="5" fill="#ef7d9b"/><circle cx="0" cy="0" r="5" fill="#f2c230"/><path d="M0 12 v10" stroke="#58b368" stroke-width="3" stroke-linecap="round"/></g>`; }
function cornA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="8" ry="14" fill="#ffd34d"/><path d="M-6 -8 h12 M-7 -2 h14 M-7 4 h14 M-5 10 h10" stroke="#d9a41c" stroke-width="1.6"/><path d="M0 14 v8" stroke="#58b368" stroke-width="3" stroke-linecap="round"/></g>`; }
function pomegA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="13" fill="#c0392b"/><path d="M-5 -12 l2 -6 l3 4 l3 -4 l2 6z" fill="#a93226"/><circle cx="-4" cy="-3" r="2" fill="#fff" opacity=".5"/></g>`; }
function planeA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 2 q16 -8 32 0 l-8 4 h-16z" fill="#4fb3e8"/><path d="M0 -2 l4 -10 4 10z" fill="#2f8fc4"/><path d="M-8 4 l-4 8 8 -2z" fill="#2f8fc4"/></g>`; }
function envelopeA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-10" width="28" height="20" rx="2" fill="#fff" stroke="#c9a86a" stroke-width="2"/><path d="M-14 -10 L0 2 L14 -10" stroke="#c9a86a" stroke-width="2" fill="none"/></g>`; }
function crescentA(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M6 -14 a14 14 0 1 0 6 28 a11 11 0 1 1 -6 -28z" fill="#ffd34d"/></g>`; }
function bearA(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy';
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-13" cy="-14" r="6" fill="#8a5a24"/><circle cx="13" cy="-14" r="6" fill="#8a5a24"/><circle cx="-13" cy="-14" r="3" fill="#d9b98a"/><circle cx="13" cy="-14" r="3" fill="#d9b98a"/><ellipse cx="0" cy="4" rx="20" ry="16" fill="#a5712e"/><ellipse cx="0" cy="0" rx="17" ry="14" fill="#a5712e"/><ellipse cx="0" cy="6" rx="9" ry="6.4" fill="#d9b98a"/>${eyeP(-7,-2,2.6,expr)} ${eyeP(7,-2,2.6,expr,.5)}${mouthP('bear',0,8,expr,4)}</g>`;
}
function giraffeA(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 20 v14 M8 20 v14" stroke="#d9a05f" stroke-width="4" stroke-linecap="round"/><ellipse cx="0" cy="8" rx="14" ry="10" fill="#f2c063"/><path d="M6 -4 q4 -22 10 -30" stroke="#f2c063" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="18" cy="-36" rx="8" ry="6" fill="#f2c063"/><path d="M14 -42 l-2 -6 M20 -42 l2 -6" stroke="#d9a05f" stroke-width="2.6" stroke-linecap="round"/><circle cx="20" cy="-37" r="1.6" fill="#33241a"/><circle cx="0" cy="4" r="2" fill="#b57e3e"/><circle cx="-6" cy="10" r="2" fill="#b57e3e"/><circle cx="8" cy="12" r="2" fill="#b57e3e"/></g>`;
}
function picto(kind,x,y,s){
  s=s||1;
  if(kind==='rabbit') return rabbit(x,y,s,{});
  if(kind==='duck') return farmDuck(x,y,s,{});
  if(kind==='apple') return appleA(x,y,s);
  if(kind==='fox') return fox(x,y,s,{});
  if(kind==='camel') return camel(x,y,s);
  if(kind==='horse') return farmHorse(x,y,s,{});
  if(kind==='sheep') return farmSheep(x,y,s,{});
  if(kind==='bear') return bearA(x,y,s,{});
  if(kind==='corn') return cornA(x,y,s);
  if(kind==='pomeg') return pomegA(x,y,s);
  if(kind==='giraffe') return giraffeA(x,y,s);
  if(kind==='fish') return fishC(x,y,s,{});
  if(kind==='sun') return sun(x,y,13);
  if(kind==='falcon') return songBird(x,y,s,{color:'#8a5a24'});
  if(kind==='frog') return farmFrog(x,y,s,{});
  if(kind==='plane') return planeA(x,y,s);
  if(kind==='envelope') return envelopeA(x,y,s);
  if(kind==='bird') return songBird(x,y,s,{color:'#4fb3e8'});
  if(kind==='crow') return songBird(x,y,s,{color:'#3a3a3a'});
  if(kind==='elephant') return farmElephant(x,y,s,{});
  if(kind==='moon') return moon(x,y,13);
  if(kind==='dog') return farmDog(x,y,s,{});
  if(kind==='lemon') return lemonA(x,y,s);
  if(kind==='banana') return bananaA(x,y,s);
  if(kind==='palm') return palm(x,y,s);
  if(kind==='crescent') return crescentA(x,y,s);
  if(kind==='flower') return flowerA(x,y,s);
  if(kind==='hand') return palmHand(x,y,s,0);
  return '';
}
function letterTile(x,y,L,word,c,kind){
  return `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="92" height="168" rx="12" fill="#fff" stroke="${c}" stroke-width="3"/>
  <text x="46" y="48" text-anchor="middle" font-size="42" font-weight="bold" fill="${c}" font-family="inherit">${L}</text>
  <g transform="translate(46 96)">${picto(kind,0,0,.62)}</g>
  <text x="46" y="152" text-anchor="middle" font-size="14" font-weight="bold" fill="#5b4632" font-family="inherit">${word}</text></g>`;
}
function labelTag(x,y,txt,c){
  return `<g transform="translate(${x} ${y})"><rect x="-58" y="-14" width="116" height="28" rx="14" fill="${c||'#fff'}" stroke="#d9c8a8" stroke-width="2"/><text x="0" y="5" text-anchor="middle" font-size="14" font-weight="bold" fill="#5b4632" font-family="inherit">${txt}</text></g>`;
}

const ART90_A4={
/* ---------- الأسد سلطان وجنية البحر (sm_) ---------- */
sm_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+`<rect y="180" width="400" height="120" fill="#4fb3e8"/><path d="M0 180 Q100 168 200 180 T400 178 V300 H0Z" fill="#7ec3ee"/><rect y="252" width="400" height="48" fill="#f2dfa8"/>`+lionSultan(120,196,1.02)+`<g transform="translate(300 196)">${mermaid(0,0,.92,{expr:'happy'})}</g>`+bubbles(300,140,3)+butterfly(200,90,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'sm_cover'); },
sm_beach(){ return scene(sun(52,44,26)+cloud(310,40,.85)+`<rect y="170" width="400" height="130" fill="#4fb3e8"/><path d="M0 170 Q100 160 200 170 T400 168 V300 H0Z" fill="#7ec3ee"/><rect y="246" width="400" height="54" fill="#f2dfa8"/>`+lionSultan(150,196,1.1,{expr:'scared',who:'lion'})+seaWaves(196,'#bde6ff')+starfishA(320,268,.9), '#aee3ff', '#fdf3d3', 'sm_beach'); },
sm_song(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/><rect y="240" width="400" height="60" fill="#f2dfa8"/>`+seaSand()+weed(60,268,1)+weed(350,272,.9,'#2f8f4f')+coralA(330,268,.9)+`<g transform="translate(200 170)">${mermaid(0,0,1.05,{expr:'happy'})}</g>`+sparks([[150,110,3],[250,100,3],[200,80,3]])+bubbles(200,120,4)+fishC(90,220,.9)+fishC(310,210,.8), '#5db9e8', '#1d6a96', 'sm_song'); },
sm_afraid(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/><path d="M0 200 Q100 190 200 200 T400 198 V300 H0Z" fill="#7ec3ee"/>`+seaSand()+lionSultan(120,200,1.05,{expr:'sad',who:'lion'})+`<g transform="translate(280 180)">${mermaid(0,0,.95,{expr:'happy'})}</g>`+bubbles(280,130,3)+seaWaves(206,'#bde6ff'), '#5db9e8', '#1d6a96', 'sm_afraid'); },
sm_look(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/><path d="M0 200 Q100 190 200 200 T400 198 V300 H0Z" fill="#7ec3ee"/>`+seaSand()+lionSultan(170,196,1.15,{expr:'scared',who:'lion'})+`<ellipse cx="170" cy="252" rx="46" ry="10" fill="#2f8fc4" opacity=".7"/>`+bubbles(120,220,3)+fishC(300,220,.9), '#5db9e8', '#1d6a96', 'sm_look'); },
sm_teach(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/><path d="M0 210 Q100 200 200 210 T400 208 V300 H0Z" fill="#7ec3ee"/>`+seaSand()+weed(50,272,.9)+`<g transform="translate(270 180)">${mermaid(0,0,.95,{expr:'happy'})}</g>`+lionSultan(120,204,1,{walk:true,who:'lion'})+bubbles(200,150,3)+seaWaves(214,'#bde6ff'), '#5db9e8', '#1d6a96', 'sm_teach'); },
sm_splash(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/><path d="M0 210 Q100 200 200 210 T400 208 V300 H0Z" fill="#7ec3ee"/>`+seaSand()+lionSultan(150,200,1.05,{expr:'laugh',who:'lion'})+`<path class="anim-bub" d="M110 170 q-8 -16 0 -26 M150 162 q-4 -16 2 -26 M190 170 q8 -16 0 -26" stroke="#dff3ff" stroke-width="4" fill="none" stroke-linecap="round"/>`+`<g transform="translate(290 190)">${mermaid(0,0,.9,{expr:'laugh'})}</g>`+bubbles(290,140,3), '#5db9e8', '#1d6a96', 'sm_splash'); },
sm_kick(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/><path d="M0 210 Q100 200 200 210 T400 208 V300 H0Z" fill="#7ec3ee"/>`+seaSand()+weed(340,272,.9)+lionSultan(170,196,1.05,{walk:true,who:'lion'})+`<g transform="translate(300 190)">${mermaid(0,0,.9,{expr:'happy'})}</g>`+bubbles(170,160,4)+seaWaves(214,'#bde6ff'), '#5db9e8', '#1d6a96', 'sm_kick'); },
sm_swim(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/><path d="M0 210 Q100 200 200 210 T400 208 V300 H0Z" fill="#7ec3ee"/>`+seaSand()+coralA(50,272,.9)+`<g class="anim-swim">${lionSultan(150,196,1.05,{walk:true,who:'lion'})}</g>`+`<g transform="translate(300 186)">${mermaid(0,0,.95,{expr:'happy'})}</g>`+bubbles(240,150,4)+fishC(80,150,.8), '#5db9e8', '#1d6a96', 'sm_swim'); },
sm_happy(){ return scene(sun(340,44,26)+`<rect y="170" width="400" height="130" fill="#4fb3e8"/><path d="M0 170 Q100 160 200 170 T400 168 V300 H0Z" fill="#7ec3ee"/>`+seaSand()+`<g class="anim-swim">${lionSultan(130,196,1.1,{expr:'laugh',who:'lion'})}</g>`+`<g transform="translate(290 180)">${mermaid(0,0,1,{expr:'laugh'})}</g>`+bubbles(210,140,4)+butterfly(80,90,'#ef7d9b',.9)+starfishA(60,272,.9), '#aee3ff', '#fdf3d3', 'sm_happy'); },
sm_brave(){ return scene(sun(52,44,26)+cloud(300,40,.85)+`<rect y="180" width="400" height="120" fill="#4fb3e8"/><path d="M0 180 Q100 168 200 180 T400 178 V300 H0Z" fill="#7ec3ee"/><rect y="252" width="400" height="48" fill="#f2dfa8"/>`+lionSultan(140,196,1.12,{expr:'happy',who:'lion'})+`<g transform="translate(300 196)">${mermaid(0,0,.95,{expr:'happy'})}</g>`+sparks([[200,110,3],[240,140,3]])+bubbles(300,150,3), '#aee3ff', '#fdf3d3', 'sm_brave'); },
/* ---------- السمكة الصغيرة (sf_) — song ---------- */
sf_cover(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/>`+seaSand()+weed(40,272,1.1)+weed(360,270,1,'#2f8f4f')+coralA(320,270,.9)+starfishA(90,272,.9)+`<g class="anim-swim">${fishC(200,150,1.5,{})}</g>`+bubbles(200,110,5)+fishC(110,190,.8)+fishC(300,200,.75), '#5db9e8', '#1d6a96', 'sf_cover'); },
sf_swim(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/>`+seaSand()+weed(50,272,1)+coralA(340,270,.85)+dance(`<g class="anim-swim">${fishC(200,150,1.4,{})}</g>`)+bubbles(200,110,4)+fishC(100,210,.8)+shellA(300,272,.9), '#5db9e8', '#1d6a96', 'sf_swim'); },
sf_whale(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/>`+seaSand()+weed(40,272,.9)+dance(whale(230,150,1.05,{}))+`<g class="anim-swim">${fishC(90,190,1,{})}</g>`+bubbles(230,100,4)+bubbles(90,160,3), '#5db9e8', '#1d6a96', 'sf_whale'); },
sf_shells(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/>`+seaSand()+shellA(80,262,1.3)+shellA(150,272,1.1,'#9b7ede')+shellA(320,266,1.2,'#ffd34d')+dance(`<g class="anim-spinslow">${fishC(200,150,1.3,{})}</g>`)+bubbles(200,110,4)+starfishA(250,272,.9), '#5db9e8', '#1d6a96', 'sf_shells'); },
sf_octopus(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/>`+seaSand()+weed(350,272,1)+dance(octopus(250,160,1.1,{}))+`<g class="anim-swim">${fishC(100,190,1,{})}</g>`+bubbles(250,110,4)+shellA(90,272,.9)+coralA(60,272,.8,'#f2a7c8'), '#5db9e8', '#1d6a96', 'sf_octopus'); },
sf_bubbles(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/>`+seaSand()+weed(60,272,1)+weed(340,270,.9)+dance(`<g class="anim-swim">${fishC(200,160,1.3,{})}</g>`)+bubbles(120,180,4)+bubbles(200,120,5)+bubbles(290,170,4)+bubbles(160,220,3), '#5db9e8', '#1d6a96', 'sf_bubbles'); },
sf_crab(){ return scene(`<rect width="400" height="300" fill="#4fb3e8"/>`+seaSand()+weed(330,272,.9)+dance(crab(260,240,1.05,{}))+`<g class="anim-swim">${fishC(110,170,1.1,{})}</g>`+shellA(80,272,1)+bubbles(110,140,3)+starfishA(180,274,.85), '#5db9e8', '#1d6a96', 'sf_crab'); },
sf_night(){ return scene(moon(338,46,20)+star5(60,60,7)+star5(140,44,6)+star5(220,70,7)+star5(300,40,5)+`<rect width="400" height="300" fill="#1d4a6e" opacity=".45"/>`+seaSand()+`<g transform="translate(200 220)"><path d="M-40 0 a40 22 0 0 1 80 0 q-40 14 -80 0Z" fill="#f2a7c8"/><path d="M-40 0 a40 22 0 0 1 80 0" fill="none" stroke="#d98aae" stroke-width="2"/></g>`+`<g class="anim-breath">${fishC(200,205,.9,{expr:'sleepy'})}</g>`+bubbles(200,170,3)+weed(60,272,.9,'#2f6f4f')+weed(350,270,.9,'#2f6f4f'), '#2a4a6e', '#16283e', 'sf_night'); },
/* ---------- أغنية الألوان مع ميمو (sc_) — song ---------- */
sc_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+colorBall(90,120,18,'#e2483d')+colorBall(140,96,16,'#f2c230')+colorBall(190,120,18,'#58b368')+colorBall(240,96,16,'#4fb3e8')+colorBall(290,120,18,'#f08a2e')+dance(memoCat(200,210,1.05,{}))+butterfly(330,110,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'sc_cover'); },
sc_intro(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+colorBall(80,120,20,'#e2483d')+colorBall(140,96,18,'#f2c230')+colorBall(330,110,20,'#58b368')+dance(memoCat(200,208,1.1,{expr:'laugh'}))+`<g class="anim-bob" style="animation-duration:.6s">${musicNote(120,150,1)}</g><g class="anim-bob" style="animation-duration:.6s;animation-delay:.3s">${musicNote(290,150,1)}</g>`, '#aee3ff', '#fdf3d3', 'sc_intro'); },
sc_red(){ return scene(sun(52,44,26)+hills('#F7C9C0','#EFA99B')+bigTree(330,120,.9)+dance(appleA(140,120,2.2))+dance(appleA(200,150,1.6))+dance(memoCat(280,214,1.02,{expr:'laugh'}))+`<circle cx="200" cy="120" r="46" fill="#e2483d" opacity=".12"/>`, '#ffe3e0', '#fff1ef', 'sc_red'); },
sc_yellow(){ return scene(sun(200,80,34)+cloud(320,40,.85)+hills('#F7E9B0','#EFD68A')+dance(memoCat(200,214,1.02,{expr:'laugh'}))+`<g class="anim-bob" style="animation-duration:.6s">${sun(90,110,20)}</g>`+butterfly(300,120,'#f2c230',.9)+`<circle cx="200" cy="80" r="52" fill="#f2c230" opacity=".14"/>`, '#fff6d6', '#fffbe8', 'sc_yellow'); },
sc_green(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(140,130,1.1)+bigTree(320,140,.85)+dance(memoCat(210,216,1.02,{expr:'laugh'}))+butterfly(90,100,'#58b368',.9)+`<circle cx="200" cy="140" r="46" fill="#58b368" opacity=".14"/>`, '#e2f5dc', '#f2fbeF', 'sc_green'); },
sc_blue(){ return scene(cloud(80,44,.9)+cloud(300,40,.85)+`<rect y="170" width="400" height="130" fill="#4fb3e8"/><path d="M0 170 Q100 160 200 170 T400 168 V300 H0Z" fill="#7ec3ee"/>`+seaWaves(190,'#bde6ff')+seaSand()+dance(fishC(120,205,1.1,{}))+dance(memoCat(290,238,.95,{expr:'laugh'}))+bubbles(120,175,3), '#ddefee', '#f2fafe', 'sc_blue'); },
sc_orange(){ return scene(sun(340,44,26)+hills('#F7DDB0','#EFC98A')+dance(orangeA(130,120,2))+dance(grapesA(250,120,2))+dance(memoCat(200,216,1.02,{expr:'laugh'}))+`<circle cx="190" cy="120" r="48" fill="#f08a2e" opacity=".13"/>`, '#ffeed6', '#fff8ea', 'sc_orange'); },
sc_all(){ return scene(sun(52,44,26)+cloud(310,40,.85)+hills('#BEE8C9','#8FD0A0')+colorBall(70,120,17,'#e2483d')+colorBall(120,100,15,'#f2c230')+colorBall(170,120,17,'#58b368')+colorBall(330,110,17,'#4fb3e8')+dance(memoCat(240,212,1.08,{expr:'laugh'}))+`<g class="anim-bob" style="animation-duration:.6s">${musicNote(110,160,1)}</g><g class="anim-bob" style="animation-duration:.6s;animation-delay:.3s">${musicNote(320,160,1,'#e2701d')}</g>`+butterfly(300,80,'#9b7ede',.9), '#aee3ff', '#fdf3d3', 'sc_all'); },
/* ---------- أغنية الأرقام (sn_) — song ---------- */
sn_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+numTile(90,110,1,'#e2483d')+numTile(160,90,2,'#f2a623')+numTile(230,110,3,'#58b368')+numTile(300,90,4,'#4fb3e8')+dance(kid(150,210,1,{who:'zain',expr:'laugh'}))+dance(kid(250,214,.95,{who:'salma',expr:'laugh'}))+butterfly(340,140,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'sn_cover'); },
sn_12(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+dance(numTile(140,110,1,'#e2483d'))+dance(numTile(260,110,2,'#4f8fd0'))+dance(kid(140,214,1,{who:'zain',expr:'laugh'}))+dance(kid(260,218,.95,{who:'salma',expr:'laugh'}))+`<g class="anim-bob" style="animation-duration:.6s">${musicNote(200,70,1)}</g>`, '#aee3ff', '#fdf3d3', 'sn_12'); },
sn_34(){ return scene(sun(340,44,26)+hills('#F7E3A1','#EBCB7E')+dance(numTile(140,110,3,'#58b368'))+dance(numTile(260,110,4,'#f08a2e'))+dance(kid(140,214,1,{who:'zain',expr:'laugh'}))+dance(kid(260,218,.95,{who:'karim',expr:'laugh'}))+`<circle cx="200" cy="120" r="40" fill="#f2c230" opacity=".16"/>`, '#ffedb8', '#fff8e2', 'sn_34'); },
sn_56(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+dance(numTile(140,100,5,'#9b7ede'))+dance(numTile(260,100,6,'#e2701d'))+`<g class="anim-bob" style="animation-duration:.6s">${kid(140,214,1,{who:'salma',expr:'laugh'})}</g><g class="anim-bob" style="animation-duration:.6s;animation-delay:.3s">${kid(260,218,.95,{who:'zain',expr:'laugh'})}</g>`, '#aee3ff', '#fdf3d3', 'sn_56'); },
sn_78(){ return scene(sun(340,44,26)+cloud(80,40,.85)+hills('#E3C9F2','#CFA8E8')+`<g class="anim-spinslow">${numTile(140,110,7,'#4fb3e8')}</g><g class="anim-spinslow" style="animation-delay:1s">${numTile(260,110,8,'#ef7d9b')}</g>`+dance(kid(140,214,1,{who:'zain',expr:'laugh'}))+dance(kid(260,218,.95,{who:'salma',expr:'laugh'}))+butterfly(200,70,'#9b7ede',.9), '#f2e8fb', '#fdf6ff', 'sn_78'); },
sn_910(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#F7DDB0','#EFC98A')+dance(numTile(140,110,9,'#e2483d'))+dance(numTile(260,110,10,'#58b368'))+sparks([[140,60,3],[260,60,3],[200,50,3]])+dance(kid(140,214,1,{who:'karim',expr:'laugh'}))+dance(kid(260,218,.95,{who:'salma',expr:'laugh'}))+dance(kid(200,226,.85,{who:'zain',expr:'laugh'})), '#ffeed6', '#fff8ea', 'sn_910'); },
sn_back(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+numTile(60,90,10,'#e2483d')+numTile(120,90,9,'#f2a623')+numTile(180,90,8,'#58b368')+numTile(240,90,7,'#4fb3e8')+numTile(300,90,6,'#9b7ede')+numTile(90,170,5,'#f08a2e')+numTile(150,170,4,'#ef7d9b')+numTile(210,170,3,'#2e9e97')+numTile(270,170,2,'#e2701d')+numTile(330,170,1,'#58b368')+dance(kid(200,238,.9,{who:'zain',expr:'laugh'})), '#aee3ff', '#fdf3d3', 'sn_back'); },
sn_all(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+numTile(52,80,1,'#e2483d')+numTile(102,80,2,'#f2a623')+numTile(152,80,3,'#58b368')+numTile(202,80,4,'#4fb3e8')+numTile(252,80,5,'#9b7ede')+numTile(302,80,6,'#f08a2e')+numTile(352,80,7,'#ef7d9b')+numTile(127,150,8,'#2e9e97')+numTile(202,150,9,'#e2701d')+numTile(277,150,10,'#58b368')+dance(kid(120,226,.9,{who:'salma',expr:'laugh'}))+dance(kid(280,230,.9,{who:'zain',expr:'laugh'})), '#aee3ff', '#fdf3d3', 'sn_all'); },
/* ---------- أغنية الحروف العربي (sl_) — song ---------- */
sl_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+letterTile(24,60,'أ','أرنب','#e2483d','rabbit')+letterTile(124,60,'ب','بطة','#4f8fd0','duck')+letterTile(224,60,'ت','تفاحة','#58b368','apple')+letterTile(324,60,'ث','ثعلب','#f08a2e','fox')+dance(kid(200,240,.8,{who:'zain',expr:'laugh'})), '#aee3ff', '#fdf3d3', 'sl_cover'); },
sl_abt(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+letterTile(8,56,'أ','أرنب','#e2483d','rabbit')+letterTile(106,56,'ب','بطة','#4f8fd0','duck')+letterTile(204,56,'ت','تفاحة','#58b368','apple')+letterTile(302,56,'ث','ثعلب','#f08a2e','fox')+dance(kid(200,240,.8,{who:'zain',expr:'laugh'})), '#aee3ff', '#fdf3d3', 'sl_abt'); },
sl_jhd(){ return scene(sun(340,44,26)+hills('#F7E3A1','#EBCB7E')+letterTile(8,56,'ج','جمل','#f2a623','camel')+letterTile(106,56,'ح','حصان','#8a5a24','horse')+letterTile(204,56,'خ','خروف','#58b368','sheep')+letterTile(302,56,'د','دب','#a5712e','bear')+dance(kid(200,240,.8,{who:'salma',expr:'laugh'})), '#ffedb8', '#fff8e2', 'sl_jhd'); },
sl_drs(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+letterTile(8,56,'ذ','ذرة','#f2c230','corn')+letterTile(106,56,'ر','رمان','#c0392b','pomeg')+letterTile(204,56,'ز','زرافة','#f08a2e','giraffe')+letterTile(302,56,'س','سمكة','#4fb3e8','fish')+dance(kid(200,240,.8,{who:'karim',expr:'laugh'})), '#aee3ff', '#fdf3d3', 'sl_drs'); },
sl_sdt(){ return scene(sun(340,44,26)+cloud(80,40,.85)+hills('#F7DDB0','#EFC98A')+letterTile(8,56,'ش','شمس','#f2a623','sun')+letterTile(106,56,'ص','صقر','#8a5a24','falcon')+letterTile(204,56,'ض','ضفدع','#58b368','frog')+letterTile(302,56,'ط','طيارة','#4f8fd0','plane')+dance(kid(200,240,.8,{who:'zain',expr:'laugh'})), '#ffeed6', '#fff8ea', 'sl_sdt'); },
sl_zgh(){ return scene(sun(52,44,26)+hills('#E3C9F2','#CFA8E8')+letterTile(8,56,'ظ','ظرف','#9b7ede','envelope')+letterTile(106,56,'ع','عصفور','#4fb3e8','bird')+letterTile(204,56,'غ','غراب','#3a3a3a','crow')+letterTile(302,56,'ف','فيل','#8b99b0','elephant')+dance(kid(200,240,.8,{who:'salma',expr:'laugh'})), '#f2e8fb', '#fdf6ff', 'sl_zgh'); },
sl_qklmn(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+`<g transform="translate(8 64) scale(.8)">${letterTile(0,0,'ق','قمر','#f2c230','moon')}</g><g transform="translate(84 64) scale(.8)">${letterTile(0,0,'ك','كلب','#d9a05f','dog')}</g><g transform="translate(160 64) scale(.8)">${letterTile(0,0,'ل','ليمونة','#f2d230','lemon')}</g><g transform="translate(236 64) scale(.8)">${letterTile(0,0,'م','موزة','#ffd34d','banana')}</g><g transform="translate(312 64) scale(.8)">${letterTile(0,0,'ن','نخلة','#58b368','palm')}</g>`+dance(kid(200,240,.8,{who:'zain',expr:'laugh'})), '#aee3ff', '#fdf3d3', 'sl_qklmn'); },
sl_hwy(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#F7C9E8','#EFA8D8')+letterTile(60,56,'هـ','هلال','#f2c230','crescent')+letterTile(154,56,'و','وردة','#ef7d9b','flower')+letterTile(248,56,'ي','يد','#d99e63','hand')+sparks([[200,50,3],[120,60,3],[280,60,3]])+dance(kid(140,240,.85,{who:'salma',expr:'laugh'}))+dance(kid(260,240,.85,{who:'zain',expr:'laugh'})), '#fdeef8', '#fff6fd', 'sl_hwy'); },
/* ---------- أغنية أصوات الحيوانات (sa_) — song ---------- */
sa_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+fenceA(200,240,1)+dance(memoCat(90,220,1,{}))+dance(farmDog(180,224,1,{}))+dance(hen(280,214,1,{}))+dance(chick(340,240,.8,{}))+butterfly(330,90,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'sa_cover'); },
sa_catdog(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+fenceA(200,238,1)+dance(memoCat(120,206,1.1,{expr:'laugh'}))+dance(farmDog(280,214,1.05,{expr:'laugh'}))+`<g class="anim-bob" style="animation-duration:.6s">${musicNote(200,110,1)}</g>`, '#aee3ff', '#fdf3d3', 'sa_catdog'); },
sa_cow(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(60,120,.85)+fenceA(200,240,1)+dance(farmCow(130,196,1.05,{expr:'laugh'}))+dance(farmSheep(290,220,.95,{expr:'laugh'}))+butterfly(320,100,'#9b7ede',.9), '#aee3ff', '#fdf3d3', 'sa_cow'); },
sa_birds(){ return scene(sun(52,44,26)+hills('#F7E3A1','#EBCB7E')+dance(farmDuck(100,210,1.05,{}))+dance(hen(210,204,1.05,{}))+dance(chick(300,232,.9,{hop:1}))+dance(chick(336,238,.8,{}))+sparks([[160,120,3]]), '#ffedb8', '#fff8e2', 'sa_birds'); },
sa_donkey(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+fenceA(200,240,1)+dance(farmDonkey(100,200,1,{}))+dance(farmHorse(220,196,1,{}))+dance(rooster(320,222,.95,{}))+butterfly(80,100,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'sa_donkey'); },
sa_wild(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#F2D492','#E3BC6B')+bigTree(340,116,.9)+dance(lionSultan(120,180,1.05,{expr:'laugh',who:'lion'}))+dance(farmElephant(240,206,1,{}))+dance(farmMonkey(340,222,.9,{expr:'laugh'})), '#ffe0ae', '#fff3d6', 'sa_wild'); },
sa_small(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(200,110,1.1)+dance(songBird(110,120,1.1,{color:'#4fb3e8'}))+dance(farmDove(210,130,1.05,{}))+dance(farmFrog(300,232,1,{expr:'laugh'}))+butterfly(330,90,'#ef7d9b',.9)+sparks([[160,90,3]]), '#aee3ff', '#fdf3d3', 'sa_small'); },
sa_all(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+fenceA(200,246,.9)+dance(memoCat(60,226,.8,{}))+dance(farmDog(120,230,.8,{}))+dance(farmCow(185,220,.8,{}))+dance(hen(250,222,.85,{}))+dance(chick(300,244,.7,{}))+dance(lionSultan(350,214,.62,{who:'lion'}))+dance(farmFrog(30,248,.7,{}))+butterfly(200,80,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'sa_all'); },
/* ---------- أغنية اغسل إيدك (sw_) — song ---------- */
sw_cover(){ return scene(`<rect width="400" height="300" fill="#dff3ff"/><rect y="240" width="400" height="60" fill="#bde6ff"/>`+sinkA(200,190,1)+dance(kid(90,200,1,{who:'zain',expr:'laugh'}))+dance(kid(310,204,.95,{who:'salma',expr:'laugh'}))+soapA(330,120,.9)+bubbles(200,110,4)+towelA(52,120,.9), '#dff3ff', '#eaf7ff', 'sw_cover'); },
sw_intro(){ return scene(`<rect width="400" height="300" fill="#dff3ff"/><rect y="240" width="400" height="60" fill="#bde6ff"/>`+sinkA(200,190,1)+dance(kid(100,202,1,{who:'zain',expr:'laugh'}))+dance(kid(305,206,.95,{who:'salma',expr:'laugh'}))+soapA(200,120,1)+bubbles(200,96,4), '#dff3ff', '#eaf7ff', 'sw_intro'); },
sw_tap(){ return scene(`<rect width="400" height="300" fill="#dff3ff"/><rect y="240" width="400" height="60" fill="#bde6ff"/>`+sinkA(200,180,1.1)+dance(kid(100,206,1,{who:'salma',expr:'surprise'}))+dance(kid(310,206,.9,{who:'zain',expr:'happy'}))+`<path class="anim-flow" d="M224 122 v30" stroke="#4fb3e8" stroke-width="5" stroke-linecap="round"/><circle class="anim-bub" cx="224" cy="160" r="4" fill="#bde6ff"/>`+bubbles(200,120,3), '#dff3ff', '#eaf7ff', 'sw_tap'); },
sw_scrub(){ return scene(`<rect width="400" height="300" fill="#dff3ff"/><rect y="240" width="400" height="60" fill="#bde6ff"/>`+sinkA(200,190,1)+dance(kid(130,202,1,{who:'zain',expr:'laugh'}))+dance(kid(280,206,.95,{who:'salma',expr:'laugh'}))+soapA(200,120,1.1)+bubbles(140,130,3)+bubbles(260,120,3), '#dff3ff', '#eaf7ff', 'sw_scrub'); },
sw_nails(){ return scene(`<rect width="400" height="300" fill="#dff3ff"/><rect y="240" width="400" height="60" fill="#bde6ff"/>`+sinkA(200,190,1)+dance(kid(200,196,1.1,{who:'salma',expr:'happy'}))+bubbles(120,130,3)+bubbles(280,120,3)+soapA(320,130,.9), '#dff3ff', '#eaf7ff', 'sw_nails'); },
sw_rinse(){ return scene(`<rect width="400" height="300" fill="#dff3ff"/><rect y="240" width="400" height="60" fill="#bde6ff"/>`+sinkA(200,180,1.1)+dance(kid(110,206,1,{who:'zain',expr:'laugh'}))+`<path class="anim-flow" d="M224 122 v34" stroke="#4fb3e8" stroke-width="6" stroke-linecap="round"/>`+bubbles(224,170,4)+bubbles(150,130,3), '#dff3ff', '#eaf7ff', 'sw_rinse'); },
sw_dry(){ return scene(`<rect width="400" height="300" fill="#dff3ff"/><rect y="240" width="400" height="60" fill="#bde6ff"/>`+towelA(90,140,1.1)+dance(kid(210,200,1.05,{who:'salma',expr:'laugh'}))+dance(kid(300,206,.95,{who:'zain',expr:'laugh'}))+sinkA(340,210,.7)+bubbles(210,130,3), '#dff3ff', '#eaf7ff', 'sw_dry'); },
sw_clean(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+sparks([[140,100,3],[260,90,3]])+dance(kid(140,206,1.05,{who:'zain',expr:'laugh',wave:true}))+dance(kid(260,210,1,{who:'salma',expr:'laugh',wave:true}))+bubbles(200,120,4)+butterfly(330,110,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'sw_clean'); },
/* ---------- أغنية أجزاء الجسم (sb_) — song ---------- */
sb_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+dance(kid(200,196,1.15,{who:'zain',expr:'laugh',wave:true}))+labelTag(90,110,'راسي','#fff')+labelTag(310,110,'إيدي','#fff')+labelTag(90,240,'رجلي','#fff')+labelTag(310,240,'عيوني','#fff'), '#aee3ff', '#fdf3d3', 'sb_cover'); },
sb_eyes(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+dance(kid(200,196,1.15,{who:'salma',expr:'happy'}))+`<g class="anim-look"><ellipse cx="140" cy="90" rx="16" ry="18" fill="#fff"/><circle cx="140" cy="92" r="7" fill="#33241a"/><ellipse cx="260" cy="90" rx="16" ry="18" fill="#fff"/><circle cx="260" cy="92" r="7" fill="#33241a"/></g>`+labelTag(200,250,'عيوني','#fff'), '#aee3ff', '#fdf3d3', 'sb_eyes'); },
sb_ears(){ return scene(sun(340,44,26)+hills('#F7E3A1','#EBCB7E')+dance(kid(200,196,1.15,{who:'zain',expr:'laugh'}))+flowerA(90,120,1.4)+orangeA(310,120,1.4)+labelTag(200,252,'ودني وأنفي','#fff'), '#ffedb8', '#fff8e2', 'sb_ears'); },
sb_hands(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+dance(kid(200,196,1.15,{who:'salma',expr:'laugh'}))+`<g class="anim-bob" style="animation-duration:.6s">${palmHand(110,150,1,0)}</g><g class="anim-bob" style="animation-duration:.6s;animation-delay:.3s">${palmHand(290,150,1,0)}</g>`+labelTag(200,252,'إيدي بتصقف','#fff'), '#aee3ff', '#fdf3d3', 'sb_hands'); },
sb_legs(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+`<g class="anim-stride" style="--stridedur:2.4s">${kid(200,196,1.1,{who:'zain',expr:'laugh'})}</g>`+`<path d="M60 262 q14 -8 28 0 q14 8 28 0 M240 262 q14 -8 28 0 q14 8 28 0" stroke="#c9a86a" stroke-width="3.4" fill="none"/>`+labelTag(200,80,'رجلي بتجري','#fff'), '#aee3ff', '#fdf3d3', 'sb_legs'); },
sb_belly(){ return scene(sun(340,44,26)+hills('#F7C9C0','#EFA99B')+dance(kid(200,196,1.15,{who:'karim',expr:'laugh'}))+`<circle cx="200" cy="216" r="30" fill="#ef7d9b" opacity=".18"/>`+labelTag(200,80,'بطني بتضحك','#fff'), '#ffe3e0', '#fff1ef', 'sb_belly'); },
sb_dance(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+`<g class="anim-bob" style="animation-duration:.6s">${musicNote(90,110,1)}</g><g class="anim-bob" style="animation-duration:.6s;animation-delay:.3s">${musicNote(310,100,1,'#e2701d')}</g>`+dance(kid(140,206,1.05,{who:'zain',expr:'laugh'}))+dance(kid(260,210,1,{who:'salma',expr:'laugh'}))+butterfly(200,80,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'sb_dance'); },
sb_all(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+dance(kid(200,196,1.15,{who:'zain',expr:'laugh',wave:true}))+labelTag(80,90,'راس','#fff')+labelTag(320,90,'ودان','#fff')+labelTag(80,250,'إيدين','#fff')+labelTag(320,250,'رجلين','#fff')+sparks([[200,60,3]]), '#aee3ff', '#fdf3d3', 'sb_all'); },
/* ---------- أغنية الأسرة (fm_) — song ---------- */
fm_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+dance(mamaA(90,196,1,{}))+dance(babaA(160,192,1.05,{}))+dance(kid(230,214,.95,{who:'zain',expr:'laugh'}))+dance(kid(285,218,.9,{who:'salma',expr:'laugh'}))+dance(tetaA(340,200,.95,{}))+butterfly(200,80,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'fm_cover'); },
fm_mama(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="240" width="400" height="60" fill="#D9B98A"/>`+dance(mamaA(140,186,1.1,{expr:'laugh'}))+dance(kid(260,214,1,{who:'zain',expr:'laugh'}))+`<path d="M170 130 q10 -12 22 -2 M210 126 q10 -10 20 -2" stroke="#E86A92" stroke-width="3.4" fill="none"/>`+sparks([[200,100,3]]), '#f7ecd2', '#f3e6c8', 'fm_mama'); },
fm_baba(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+dance(babaA(150,190,1.1,{expr:'laugh'}))+`<g class="anim-bob" style="animation-duration:.6s">${kid(270,150,.95,{who:'zain',expr:'laugh'})}</g>`+butterfly(320,100,'#4fb3e8',.9)+`<circle cx="270" cy="120" r="34" fill="#4f8fd0" opacity=".12"/>`, '#aee3ff', '#fdf3d3', 'fm_baba'); },
fm_teta(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="240" width="400" height="60" fill="#D9B98A"/>`+dance(tetaA(130,190,1.05,{expr:'happy'}))+dance(kid(260,214,1,{who:'salma',expr:'laugh'}))+`<g transform="translate(200 150)"><ellipse cx="0" cy="0" rx="30" ry="10" fill="#fff"/><circle cx="-12" cy="-4" r="7" fill="#F2C230"/><circle cx="4" cy="-6" r="8" fill="#F7D774"/><circle cx="16" cy="-3" r="6.4" fill="#F2C230"/></g>`+`<path d="M60 100 q10 -10 20 0" stroke="#E86A92" stroke-width="3" fill="none"/>`, '#f7ecd2', '#f3e6c8', 'fm_teta'); },
fm_gedo(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(60,120,.85)+dance(gedoA(150,190,1.05,{expr:'laugh'}))+dance(kid(260,214,1,{who:'zain',expr:'laugh'}))+butterfly(320,110,'#58b368',.9)+`<path d="M60 262 q14 -8 28 0 q14 8 28 0 M240 262 q14 -8 28 0 q14 8 28 0" stroke="#c9a86a" stroke-width="3.4" fill="none"/>`, '#aee3ff', '#fdf3d3', 'fm_gedo'); },
fm_sibs(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+dance(kid(130,206,1.05,{who:'zain',expr:'laugh'}))+dance(kid(270,210,1,{who:'salma',expr:'laugh'}))+`<circle cx="200" cy="120" r="26" fill="#F2C230" opacity=".5"/><circle cx="200" cy="120" r="20" fill="#e2483d" opacity=".55"/>`+butterfly(200,80,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'fm_sibs'); },
fm_big(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+dance(mamaA(70,200,.9,{}))+dance(babaA(130,196,.95,{}))+dance(tetaA(190,200,.9,{}))+dance(gedoA(245,196,.95,{}))+dance(kid(300,222,.85,{who:'zain',expr:'laugh'}))+dance(kid(345,226,.8,{who:'salma',expr:'laugh'}))+`<path d="M40 90 q10 -10 20 0 M330 86 q10 -10 20 0" stroke="#E86A92" stroke-width="3.2" fill="none"/>`, '#aee3ff', '#fdf3d3', 'fm_big'); },
fm_love(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#F7C9C0','#EFA99B')+dance(mamaA(120,196,1,{}))+dance(babaA(190,192,1.05,{}))+dance(kid(260,216,.95,{who:'zain',expr:'laugh'}))+dance(kid(315,220,.9,{who:'salma',expr:'laugh'}))+`<path d="M60 100 q6 -12 18 -14 M74 86 q12 -6 20 2" stroke="#E86A92" stroke-width="3.2" fill="none" stroke-linecap="round"/>`+sparks([[200,70,3],[280,80,3]]), '#ffe3e0', '#fff1ef', 'fm_love'); },
/* ---------- أغنية الصبح والنوم (mn_) — song ---------- */
mn_cover(){ return scene(sun(80,60,26)+moon(330,52,20)+cloud(200,40,.85)+hills('#BEE8C9','#8FD0A0')+dance(kid(200,206,1.05,{who:'zain',expr:'laugh',wave:true}))+star5(300,110,6)+butterfly(120,120,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'mn_cover'); },
mn_morning(){ return scene(sun(200,70,34)+cloud(320,40,.85)+hills('#F7E9B0','#EFD68A')+dance(kid(200,206,1.05,{who:'zain',expr:'laugh',wave:true}))+`<g class="anim-bob" style="animation-duration:.6s">${songBird(110,120,1,{color:'#e2701d'})}</g><g class="anim-bob" style="animation-duration:.6s;animation-delay:.3s">${songBird(300,110,1,{color:'#4fb3e8'})}</g>`, '#fff6d6', '#fffbe8', 'mn_morning'); },
mn_wash(){ return scene(`<rect width="400" height="300" fill="#dff3ff"/><rect y="240" width="400" height="60" fill="#bde6ff"/>`+sinkA(200,190,1)+dance(kid(100,202,1,{who:'zain',expr:'happy'}))+dance(kid(310,206,.9,{who:'salma',expr:'happy'}))+brushA(310,120,1.2)+bubbles(200,120,3)+towelA(60,120,.85,'#ef7d9b'), '#dff3ff', '#eaf7ff', 'mn_wash'); },
mn_breakfast(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+`<g transform="translate(200 210)"><rect x="-70" y="-6" width="140" height="12" rx="6" fill="#b98a54"/><rect x="-64" y="6" width="8" height="34" fill="#8a5a24"/><rect x="56" y="6" width="8" height="34" fill="#8a5a24"/><ellipse cx="-30" cy="-12" rx="16" ry="6" fill="#fff"/><circle cx="30" cy="-14" r="9" fill="#fff" stroke="#d9c8a8" stroke-width="2"/></g>`+dance(kid(110,206,1,{who:'salma',expr:'laugh'}))+dance(songBird(310,110,1,{color:'#e2701d'}))+dance(songBird(340,130,.9,{color:'#4fb3e8'})), '#aee3ff', '#fdf3d3', 'mn_breakfast'); },
mn_play(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+dance(kid(140,206,1.05,{who:'zain',expr:'laugh'}))+dance(kid(260,210,1,{who:'salma',expr:'laugh'}))+`<g transform="translate(200 120)"><rect x="-24" y="-16" width="48" height="32" rx="4" fill="#fff" stroke="#c9a86a" stroke-width="2"/><path d="M-24 -16 L0 4 L24 -16" stroke="#ef7d9b" stroke-width="2.4" fill="none"/><circle cx="-10" cy="6" r="3.4" fill="#4fb3e8"/><circle cx="10" cy="8" r="3.4" fill="#58b368"/></g>`+butterfly(90,100,'#9b7ede',.9), '#aee3ff', '#fdf3d3', 'mn_play'); },
mn_lunch(){ return scene(sun(52,44,26)+hills('#F7E3A1','#EBCB7E')+`<g transform="translate(200 210)"><rect x="-70" y="-6" width="140" height="12" rx="6" fill="#b98a54"/><rect x="-64" y="6" width="8" height="34" fill="#8a5a24"/><rect x="56" y="6" width="8" height="34" fill="#8a5a24"/><ellipse cx="0" cy="-12" rx="22" ry="8" fill="#fff"/><circle cx="-8" cy="-14" r="4" fill="#e2483d"/><circle cx="8" cy="-14" r="4" fill="#58b368"/></g>`+dance(kid(110,206,1,{who:'zain',expr:'happy'}))+dance(kid(300,210,.95,{who:'salma',expr:'happy'}))+`<g transform="translate(320 130)"><rect x="-16" y="-12" width="32" height="24" rx="3" fill="#fff" stroke="#c9a86a" stroke-width="2"/><path d="M-16 -12 h32 M-8 -12 v24" stroke="#c9a86a" stroke-width="1.6"/></g>`, '#ffedb8', '#fff8e2', 'mn_lunch'); },
mn_night(){ return scene(moon(70,52,22)+star5(140,50,6)+star5(220,40,5)+star5(300,60,6)+star5(350,110,5)+`<rect y="230" width="400" height="70" fill="#3a3a5e"/>`+bedA(200,240,1)+dance(mamaA(110,210,.95,{expr:'happy'}))+dance(kid(250,236,.9,{who:'zain',expr:'sleepy'}))+`<g transform="translate(320 140)"><rect x="-14" y="-10" width="28" height="20" rx="3" fill="#fff" stroke="#c9a86a" stroke-width="2"/><path d="M-14 -10 h28 M-7 -10 v20" stroke="#c9a86a" stroke-width="1.6"/></g>`, '#5f6f9a', '#93a5cc', 'mn_night'); },
mn_sleep(){ return scene(moon(330,50,22)+star5(60,60,7)+star5(140,44,6)+star5(220,60,7)+star5(280,36,5)+star5(90,120,5)+`<rect y="230" width="400" height="70" fill="#3a3a5e"/>`+bedA(200,244,1.05)+`<g class="anim-breath">${kid(200,222,.95,{who:'zain',expr:'sleepy'})}</g>`+`<g font-size="15" fill="#bde6ff" font-weight="bold"><text x="300" y="120">زززز</text></g>`, '#2a3a5e', '#4a5a86', 'mn_sleep'); },
};
Object.assign(ART, ART90_A4);


/* ================= A3 SCENES: 10 stories of the 90 =================
   Owner's rule (2026-11-28): animals keep REAL anatomy/proportions inside the
   warm style — no chibi distortion. Bodies are side-profile with a turned
   head so mouths (data-mouth) stay readable for talk ranges.
   Reused from the player: lionSultan, wolf, rabbit, mouse, memoCat, kid
   (zain/salma/karim), elephant/camel/sheep only as background (no mouths),
   man (faceless, from behind), woman, hen, nestB, bigTree, palm, hills,
   scene/sun/cloud/moon/star5/sparks/butterfly/musicNote/waveBand.
   A3-only character names carry the A3 suffix so they never collide with
   ext_a4.js / ext_a8.js helpers (which define mermaid, farmMonkey,
   farmFrog, tetaA, ... under their own names). */

/* ---- ليلى (Layla): girl with a red scarf/hood, pink dress ---- */
function laylaA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', skin='#f2c894';
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
    <path d="M-17 6 L17 6 L25 56 L-25 56z" fill="#ef7d9b"/>
    <path d="M-16 10 Q-24 20 -21 32 M16 10 Q24 20 21 32" stroke="#ef7d9b" stroke-width="7.4" fill="none" stroke-linecap="round"/>
    <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
    <path d="M-16 -12 a16 16 0 0 1 32 0 l0 8 q-16 8 -32 0Z" fill="#e2483d"/>
    <path d="M-16 -12 q-6 6 -4 14 M16 -12 q6 6 4 14" stroke="#c0392b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="0" cy="-27" r="7" fill="#e2483d"/>
    ${browsP(0,-19,6.4,expr,'#5b4632')}
    ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
    <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
    ${mouthP('layla',0,-3.4,expr,5)}</g>
    ${o.basket?`<g transform="translate(26 34)"><path d="M-13 0 h26 l-3 14 a4 4 0 0 1 -4 3 h-12 a4 4 0 0 1 -4 -3z" fill="#b57e3e"/><path d="M-13 0 q13 -12 26 0" stroke="#8a5a24" stroke-width="2.6" fill="none"/><circle cx="-6" cy="-4" r="3.4" fill="#f2c230"/><circle cx="5" cy="-5" r="3" fill="#e8a33d"/></g>`:''}
  </g>`;
}
/* ---- تيتة (Grandma): grey bun, glasses, shawl; bed pose lies her down ---- */
function grandmaA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', skin='#eec39a';
  if(o.pose==='bed') return `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-52" y="-6" width="104" height="18" rx="8" fill="#fff7ea"/>
    <rect x="-52" y="4" width="104" height="14" rx="7" fill="#e2483d"/>
    <g class="anim-breath"><circle cx="0" cy="-14" r="16" fill="${skin}"/>
    <path d="M-16 -14 a16 16 0 0 1 32 0 l0 6 q-16 7 -32 0Z" fill="#d9d9d9"/>
    <circle cx="-13" cy="-26" r="5.5" fill="#d9d9d9"/><circle cx="13" cy="-26" r="5.5" fill="#d9d9d9"/>
    <circle cx="-6" cy="-13" r="4.4" fill="none" stroke="#5b4632" stroke-width="1.6"/><circle cx="6" cy="-13" r="4.4" fill="none" stroke="#5b4632" stroke-width="1.6"/><path d="M-2 -13 h4" stroke="#5b4632" stroke-width="1.6"/>
    ${eyeP(-6,-13,2.6,expr)} ${eyeP(6,-13,2.6,expr,.5)}
    <path d="M-4 -4 q4 3 8 0" stroke="#8a4a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
  </g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-18 8 Q-24 44 -26 72 L26 72 Q24 44 18 8 Q0 0 -18 8Z" fill="#7a6a9a"/>
    <path d="M-18 22 Q-28 36 -24 50 M18 22 Q28 36 24 50" stroke="#7a6a9a" stroke-width="8.6" fill="none" stroke-linecap="round"/>
    <g class="anim-nod"><circle cx="0" cy="-12" r="16" fill="${skin}"/>
    <path d="M-16 -12 a16 16 0 0 1 32 0 l0 8 q-16 7 -32 0Z" fill="#d9d9d9"/>
    <circle cx="-13" cy="-25" r="5.5" fill="#d9d9d9"/><circle cx="13" cy="-25" r="5.5" fill="#d9d9d9"/>
    <circle cx="-6" cy="-12" r="4.4" fill="none" stroke="#5b4632" stroke-width="1.6"/><circle cx="6" cy="-12" r="4.4" fill="none" stroke="#5b4632" stroke-width="1.6"/><path d="M-2 -12 h4" stroke="#5b4632" stroke-width="1.6"/>
    ${browsP(0,-18,6.6,expr,'#6e5a44')}
    ${eyeP(-6,-12,3,expr)} ${eyeP(6,-12,3,expr,.5)}
    <path d="M-4 -3 q4 3.4 8 0" stroke="#8a4a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
  </g>`;
}
/* ---- الحطّاب (Woodsman): bearded, plaid shirt, axe ---- */
function woodsmanA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', skin='#d99e63';
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
    <path d="M-16 6 Q-18 34 -15 54 L15 54 Q18 34 16 6 Q0 -2 -16 6Z" fill="#c96f2e"/>
    <path d="M-16 12 h32 M-16 24 h32 M-16 36 h32" stroke="#a85a20" stroke-width="2.4" opacity=".7"/>
    <path d="M17 12 Q26 18 24 30" stroke="#c96f2e" stroke-width="8" fill="none" stroke-linecap="round"/>
    <g transform="translate(30 4)"><line x1="0" y1="-26" x2="0" y2="26" stroke="#8a5a24" stroke-width="4.4" stroke-linecap="round"/><path d="M0 -26 q14 -4 16 8 q-8 8 -16 2z" fill="#9c8d7d" stroke="#77685a" stroke-width="2"/></g>
    <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
    <path d="M-15 -14 a15 15 0 0 1 30 0 l0 4 q-15 -6 -30 0Z" fill="#8a5a24"/>
    <path d="M-14 -4 q-2 16 14 18 q16 -2 14 -18 q-6 8 -14 8 q-8 0 -14 -8Z" fill="#8a5a24"/>
    ${browsP(0,-19,6.4,expr,'#5b4632')}
    ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
    <path d="M-4 -3 q4 2.6 8 0" stroke="#8a4a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
  </g>`;
}
/* ---- لؤلؤة حورية البحر (Lulu the mermaid): long dark hair, green tail ---- */
function mermaidA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', skin='#f2c894';
  if(o.legs) return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
    <path d="M-16 6 Q-18 34 -15 54 L15 54 Q18 34 16 6 Q0 -2 -16 6Z" fill="#4fb3a8"/>
    <path d="M-16 10 Q-24 20 -21 32 M16 10 Q24 20 21 32" stroke="#4fb3a8" stroke-width="7.4" fill="none" stroke-linecap="round"/>
    <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
    <path d="M-16 -14 a16 16 0 0 1 32 0 l0 5 q-16 -6 -32 0Z" fill="#3a2617"/><path d="M-16 -12 q-5 14 -1 26 M16 -12 q5 14 1 26" stroke="#3a2617" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="-9" cy="-24" r="3" fill="#ef7d9b"/><circle cx="10" cy="-22" r="3" fill="#7ec3ee"/>
    ${browsP(0,-19,6.4,expr,'#5b4632')}
    ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
    <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
    ${mouthP('mermaid',0,-3.4,expr,5)}</g>
  </g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">
    <g class="anim-sway" style="transform-origin:0 20px"><path d="M-12 22 q-14 26 -6 52 q4 14 18 14 q14 0 18 -14 q8 -26 -6 -52z" fill="#2e9e97"/>
    <path d="M-12 34 q12 8 24 0 M-10 48 q10 7 20 0 M-6 62 q6 5 12 0" stroke="#1d7a72" stroke-width="2.4" fill="none" opacity=".8"/>
    <path d="M0 88 q-16 6 -14 20 q10 4 14 -4 q4 8 14 4 q2 -14 -14 -20z" fill="#4fb3a8"/></g>
    <path d="M-16 6 Q-18 26 -14 34 L14 34 Q18 26 16 6 Q0 -2 -16 6Z" fill="#4fb3a8"/>
    <path d="M-8 14 q8 -4 16 0 q-8 5 -16 0Z" fill="#ffd34d"/><circle cx="-6" cy="13" r="2" fill="#ef7d9b"/><circle cx="6" cy="13" r="2" fill="#ef7d9b"/>
    <path d="M-16 10 Q-24 20 -21 32 M16 10 Q24 20 21 32" stroke="#4fb3a8" stroke-width="7.4" fill="none" stroke-linecap="round"/>
    <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
    <path d="M-16 -14 a16 16 0 0 1 32 0 l0 5 q-16 -6 -32 0Z" fill="#3a2617"/><path d="M-16 -12 q-5 14 -1 26 M16 -12 q5 14 1 26" stroke="#3a2617" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="-9" cy="-24" r="3" fill="#ef7d9b"/><circle cx="10" cy="-22" r="3" fill="#7ec3ee"/>
    ${browsP(0,-19,6.4,expr,'#5b4632')}
    ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
    <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
    ${mouthP('mermaid',0,-3.4,expr,5)}</g>
  </g>`;
}
/* ---- الساحرة العجوز (Sea witch): kind old face, purple hood, shell beads ---- */
function witchA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', skin='#d9c8a8';
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-20 8 Q-26 44 -28 76 L28 76 Q26 44 20 8 Q0 0 -20 8Z" fill="#6a4a8a"/>
    <path d="M-19 22 Q-29 36 -25 50 M19 22 Q29 36 25 50" stroke="#6a4a8a" stroke-width="8.6" fill="none" stroke-linecap="round"/>
    <path d="M-12 30 q12 8 24 0" stroke="#ffd34d" stroke-width="2.4" fill="none"/><circle cx="-8" cy="32" r="3" fill="#ef7d9b"/><circle cx="0" cy="35" r="3" fill="#7ec3ee"/><circle cx="8" cy="32" r="3" fill="#ffd34d"/>
    <g class="anim-nod"><circle cx="0" cy="-12" r="16" fill="${skin}"/>
    <path d="M-17 -12 a17 17 0 0 1 34 0 l0 14 q-17 9 -34 0Z" fill="#5b3a7a"/>
    <path d="M-17 -12 q-4 12 0 22 M17 -12 q4 12 0 22" stroke="#d9d9d9" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${browsP(0,-18,6.6,expr,'#6e5a44')}
    ${eyeP(-6,-12,3,expr)} ${eyeP(6,-12,3,expr,.5)}
    <circle cx="-11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".5"/><circle cx="11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".5"/>
    ${mouthP('witch',0,-2.6,expr,5.2)}</g>
    <g transform="translate(30 40)"><line x1="0" y1="-20" x2="0" y2="22" stroke="#8a5a24" stroke-width="3.6" stroke-linecap="round"/><circle cx="0" cy="-26" r="6" fill="#7ec3ee" class="anim-glow"/></g>
  </g>`;
}
/* ---- العملاق (Giant): huge bearded man, brown tunic, belt ---- */
function giantA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', skin='#d99e63';
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-14 52 l-3 16 M14 52 l3 16" stroke="#5b4632" stroke-width="8" stroke-linecap="round"/>
    <path d="M-24 6 Q-28 34 -23 54 L23 54 Q28 34 24 6 Q0 -4 -24 6Z" fill="#8a6a42"/>
    <path d="M-24 30 h48" stroke="#5b4632" stroke-width="6"/><rect x="-6" y="24" width="12" height="12" rx="2" fill="#f2c230"/>
    <path d="M-24 12 Q-34 22 -31 34 M24 12 Q34 22 31 34" stroke="#8a6a42" stroke-width="9" fill="none" stroke-linecap="round"/>
    <g class="anim-look"><circle cx="0" cy="-16" r="19" fill="${skin}"/>
    <path d="M-19 -17 a19 19 0 0 1 38 0 l0 4 q-19 -7 -38 0Z" fill="#6e4517"/>
    <path d="M-17 -5 q-3 20 17 22 q20 -2 17 -22 q-7 10 -17 10 q-10 0 -17 -10Z" fill="#6e4517"/>
    ${browsP(0,-23,8,expr,'#5b4632')}
    ${eyeP(-7.5,-16,3.6,expr)} ${eyeP(7.5,-16,3.6,expr,.5)}
    <path d="M-5 -4 q5 3.4 10 0" stroke="#8a4a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${mouthP('giant',0,9,expr,6.4)}</g>
  </g>`;
}
/* ---- خادم المصباح (Genie): blue, turban with jewel, smoke tail ---- */
function genieA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', skin='#4fb3e8';
  return `<g transform="translate(${x},${y}) scale(${s})">
    <g class="anim-sway" style="transform-origin:0 40px"><path d="M-14 34 q-10 22 0 40 q6 10 14 4 q8 6 14 -4 q10 -18 0 -40z" fill="#bde6ff" opacity=".85"/></g>
    <path d="M-20 4 Q-24 26 -16 38 L16 38 Q24 26 20 4 Q0 -4 -20 4Z" fill="#f2c230"/>
    <path d="M-20 16 h40" stroke="#d9a41c" stroke-width="3"/>
    <path d="M-20 10 Q-30 20 -27 32 M20 10 Q30 20 27 32" stroke="#f2c230" stroke-width="9" fill="none" stroke-linecap="round"/>
    <g class="anim-look"><circle cx="0" cy="-16" r="19" fill="${skin}"/>
    <path d="M-19 -16 a19 19 0 0 1 38 0 l0 6 q-19 -8 -38 0Z" fill="#fff7dd"/>
    <path d="M-6 -30 q6 -8 12 0 q-6 4 -12 0Z" fill="#e2483d"/><circle cx="0" cy="-26" r="3.4" fill="#f2c230"/>
    <path d="M-17 -4 q-3 18 17 20 q20 -2 17 -20 q-7 9 -17 9 q-10 0 -17 -9Z" fill="#fff7dd"/>
    ${browsP(0,-23,8,expr,'#2c4a6e')}
    ${eyeP(-7.5,-16,3.6,expr)} ${eyeP(7.5,-16,3.6,expr,.5)}
    ${mouthP('genie',0,-4,expr,6)}</g>
  </g>`;
}
/* ---- الراجل الشرير / التاجر (Wizard-trader): dark robe, pointed turban ---- */
function wizardA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'sly', skin='#d99e63';
  const mExpr=expr==='sly'?'happy':expr;
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
    <path d="M-18 6 Q-22 34 -18 54 L18 54 Q22 34 18 6 Q0 -2 -18 6Z" fill="#4a3a5e"/>
    <path d="M-18 12 Q-28 22 -25 34 M18 12 Q28 22 25 34" stroke="#4a3a5e" stroke-width="8" fill="none" stroke-linecap="round"/>
    <g transform="translate(28 30)"><line x1="0" y1="-24" x2="0" y2="24" stroke="#8a5a24" stroke-width="3.6" stroke-linecap="round"/><circle cx="0" cy="-28" r="5" fill="#9b7ede" class="anim-glow"/></g>
    <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
    <path d="M-16 -13 a16 16 0 0 1 32 0 l0 5 q-16 -6 -32 0Z" fill="#7a5a9a"/>
    <path d="M-8 -26 q8 -10 16 0 q-8 5 -16 0Z" fill="#7a5a9a"/><circle cx="0" cy="-24" r="2.6" fill="#e2483d"/>
    <path d="M-14 -4 q-2 14 14 16 q16 -2 14 -16 q-6 7 -14 7 q-8 0 -14 -7Z" fill="#d9d9d9"/>
    ${browsP(0,-19,6.4,mExpr,'#5b4632')}
    ${eyeP(-6,-13,2.9,mExpr)} ${eyeP(6,-13,2.9,mExpr,.5)}
    ${mouthP('wizard',0,-3.4,mExpr,5)}</g>
  </g>`;
}

/* ---- الضفدع (Frog): realistic — squat body, long folded hind legs, eyes on top ---- */
function frogA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#58b368', dark='#3f8f57';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
    <g class="anim-breath"><ellipse cx="0" cy="8" rx="30" ry="17" fill="${skin}"/></g>
    <path d="M-26 6 q-14 4 -12 16 q10 6 20 -2 M26 6 q14 4 12 16 q-10 6 -20 -2" stroke="${dark}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-24 20 q-8 4 -4 10 M24 20 q8 4 4 10" stroke="${dark}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M-14 22 l-2 8 M14 22 l2 8" stroke="${dark}" stroke-width="4.6" stroke-linecap="round"/>
    <g transform="translate(-2,-8)">
      <circle cx="-14" cy="-12" r="8.5" fill="${skin}"/><circle cx="14" cy="-12" r="8.5" fill="${skin}"/>
      <ellipse cx="0" cy="0" rx="24" ry="15" fill="${skin}"/>
      ${eyeP(-14,-13,4.6,expr)} ${eyeP(14,-13,4.6,expr,.5)}
      <ellipse cx="0" cy="4" rx="12" ry="7" fill="#a9d18a"/>
      <ellipse cx="-4" cy="2" rx="2" ry="2.6" fill="#3a2617"/><ellipse cx="4" cy="2" rx="2" ry="2.6" fill="#3a2617"/>
      ${mouthP('frog',0,8,expr,9)}
    </g>
  </g>`;
}
/* ---- السلحفاة (Tortoise): domed patterned shell, four sturdy legs ---- */
function tortoiseA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, shell='#8a6a42', skin='#a9c46a';
  const legs=o.walk
    ?`<g class="anim-leg"><path d="M-24 12 v12" stroke="${skin}" stroke-width="7" stroke-linecap="round"/></g><g class="anim-leg2"><path d="M24 12 v12" stroke="${skin}" stroke-width="7" stroke-linecap="round"/></g>`
    :`<path d="M-24 12 v12 M24 12 v12" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
    ${legs}
    <g class="anim-breath"><path d="M-38 14 a38 26 0 0 1 76 0z" fill="${shell}"/>
    <path d="M-38 14 a38 26 0 0 1 76 0" fill="none" stroke="#6e5233" stroke-width="3"/>
    <path d="M-18 -8 q0 10 -4 20 M0 -12 v22 M18 -8 q0 10 4 20 M-26 4 h52" stroke="#6e5233" stroke-width="2.4" fill="none" opacity=".8"/>
    <path d="M-38 14 h76" stroke="#6e5233" stroke-width="3"/></g>
    <g transform="translate(40,-4)">
      <path d="M0 -6 q14 -4 18 6 q2 10 -8 12 q-12 2 -14 -8q0 -8 4 -10z" fill="${skin}"/>
      ${eyeP(8,-2,3,expr)}
      <circle cx="17" cy="4" r="2" fill="#3a2617"/>
      ${mouthP('tortoise',8,9,expr,4)}
    </g>
    <path d="M-40 8 q-8 4 -6 10" stroke="${skin}" stroke-width="5" fill="none" stroke-linecap="round"/>
  </g>`;
}
/* ---- القرد (Monkey): realistic — long arms, curved tail, tan face ---- */
function monkeyA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, fur='#8a6a42', face='#e8c8a0';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
    <g class="anim-wag" style="animation-duration:2.2s"><path d="M26 10 q22 -2 20 -24" stroke="${fur}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <path d="M-12 26 l-2 10 M12 26 l2 10" stroke="${fur}" stroke-width="6.4" stroke-linecap="round"/>
    <g class="anim-breath"><ellipse cx="0" cy="8" rx="24" ry="18" fill="${fur}"/><ellipse cx="0" cy="14" rx="13" ry="10" fill="${face}"/></g>
    <path d="M-20 0 q-10 16 -4 28 M20 0 q10 16 4 28" stroke="${fur}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g transform="translate(-2,-14)">
      <circle cx="-14" cy="-6" r="7" fill="${fur}"/><circle cx="-14" cy="-6" r="3.6" fill="${face}"/>
      <circle cx="14" cy="-6" r="7" fill="${fur}"/><circle cx="14" cy="-6" r="3.6" fill="${face}"/>
      <ellipse cx="0" cy="0" rx="17" ry="16" fill="${fur}"/>
      <ellipse cx="0" cy="4" rx="11.5" ry="10" fill="${face}"/>
      ${browsP(0,-7,7,expr,'#5b4632')}
      ${eyeP(-6.5,-4,3,expr)} ${eyeP(6.5,-4,3,expr,.5)}
      <ellipse cx="0" cy="4" rx="3" ry="2.2" fill="#8a5a24"/>
      ${mouthP('monkey',0,9,expr,5)}
    </g>
  </g>`;
}
/* ---- الطاووس (Peacock): blue body, fanned tail with eye-spots ---- */
function peacockA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  let fan='';
  for(let i=0;i<7;i++){ const a=(-60+i*20)*Math.PI/180, ex=Math.sin(a)*58, ey=-Math.cos(a)*58;
    fan+=`<path d="M0 0 Q${ex*.5} ${ey*.5-8} ${ex} ${ey}" stroke="#2e7d9e" stroke-width="4" fill="none"/><ellipse cx="${ex}" cy="${ey}" rx="7" ry="9" fill="#2e9e97" transform="rotate(${(-60+i*20)} ${ex} ${ey})"/><ellipse cx="${ex}" cy="${ey}" rx="3.6" ry="5" fill="#1d3550" transform="rotate(${(-60+i*20)} ${ex} ${ey})"/>`; }
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
    <g class="anim-sway" style="transform-origin:0 0">${fan}</g>
    <path d="M-10 22 l-2 10 M10 22 l2 10" stroke="#2e7d9e" stroke-width="5" stroke-linecap="round"/>
    <g class="anim-breath"><ellipse cx="0" cy="6" rx="18" ry="16" fill="#2e7d9e"/></g>
    <path d="M0 -8 q-2 -14 4 -24" stroke="#2e7d9e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g transform="translate(4,-32)">
      <circle cx="0" cy="0" r="10" fill="#2e7d9e"/>
      <path d="M-3 -9 q0 -8 3 -10 M3 -9 q0 -8 -3 -10" stroke="#2e7d9e" stroke-width="2.2" fill="none"/><circle cx="0" cy="-19" r="2.6" fill="#2e7d9e"/>
      ${eyeP(-4,-2,2.2,expr)} ${eyeP(4,-2,2.2,expr,.5)}
      <path d="M-8 1 l-6 2 6 2.4Z" fill="#f2c230"/>
      ${mouthP('peacock',0,5.4,expr,3.4)}
    </g>
  </g>`;
}
/* ---- الفيل الصغير (Little elephant): big ears, trunk, face with mouth ---- */
function elephantA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#8b99b0', dark='#7d8aa0';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
    <path d="M-22 22 v20 M-6 24 v20 M10 24 v20 M24 22 v20" stroke="${dark}" stroke-width="8" stroke-linecap="round"/>
    <g class="anim-breath"><ellipse cx="0" cy="4" rx="40" ry="23" fill="${skin}"/></g>
    <g class="anim-wag" style="animation-duration:2.4s"><path d="M40 0 q8 12 4 22" stroke="${dark}" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(-38,-2)">
      <g class="anim-flap" style="animation-duration:4.6s"><ellipse cx="-8" cy="-4" rx="12" ry="15" fill="${dark}"/></g>
      <ellipse cx="10" cy="-2" rx="12" ry="15" fill="${dark}" opacity=".9"/>
      <circle cx="0" cy="0" r="17" fill="${skin}"/>
      <g class="anim-sway"><path d="M-4 8 q-8 16 0 28 q4 6 10 2" stroke="${skin}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
      ${browsP(0,-9,7,expr,'#5b6672')}
      ${eyeP(-7,-4,3,expr)} ${eyeP(7,-4,3,expr,.5)}
      ${mouthP('elephant',2,10,expr,4.6)}
    </g>
  </g>`;
}
/* ---- الجمل (Camel): one hump, long neck, face with mouth ---- */
function camelA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, coat='#d9a05f', dark='#b57e3e';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
    <path d="M-20 16 v22 M16 16 v22 M-26 14 v22 M24 14 v22" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>
    <g class="anim-breath"><ellipse cx="0" cy="2" rx="34" ry="15" fill="${coat}"/><ellipse cx="-4" cy="-12" rx="14" ry="9" fill="${coat}"/></g>
    <g class="anim-wag" style="animation-duration:1.6s"><path d="M-34 0 q-8 10 -4 20" stroke="${dark}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(30,-8)">
      <path d="M0 0 q12 -4 14 -16" stroke="${coat}" stroke-width="9" fill="none" stroke-linecap="round"/>
      <ellipse cx="16" cy="-18" rx="10" ry="7" fill="${coat}"/>
      <path d="M12 -24 l-2 -8 M19 -23 l2 -8" stroke="${dark}" stroke-width="3" stroke-linecap="round"/>
      ${eyeP(14,-20,2.6,expr)}
      <circle cx="24" cy="-16" r="1.6" fill="#3a2617"/>
      ${mouthP('camel',20,-11,expr,3.6)}
    </g>
  </g>`;
}
/* ---- العصفورة الصغيرة (Little bird): round body, wing, tail, mouth ---- */
function birdA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, c=o.color||'#e88a7a';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
    <path d="M2 9 l-1 6 M-4 9 l-1 6" stroke="#8a5a24" stroke-width="1.8" stroke-linecap="round"/>
    <g class="anim-flap" style="animation-duration:1.8s"><path d="M6 4 q14 2 18 12 q-12 2 -18 -4Z" fill="${c}"/></g>
    <ellipse class="anim-breath" cx="0" cy="0" rx="13" ry="10" fill="${c}"/>
    <circle cx="-11" cy="-7" r="7.5" fill="${c}"/>
    <path d="M-18 -7 l-7 2 7 3Z" fill="#f5a623"/>
    ${eyeP(-13,-8,1.7,expr)}
    ${mouthP('bird',-17,-4,expr,2.6)}
  </g>`;
}
/* ---- الدجاجة الذهبية (Golden hen): hen shape, gold feathers, gold egg ---- */
function henGoldA3(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
    <path d="M-8 26 l-2 9 M8 26 l2 9" stroke="#e2701d" stroke-width="3.4" stroke-linecap="round"/>
    <g class="anim-breath"><ellipse cx="0" cy="10" rx="26" ry="19" fill="#f2c230"/></g>
    <g class="anim-flap" style="animation-duration:2.6s"><path d="M-14 2 q-16 -2 -20 -14 q14 -4 22 6Z" fill="#ffd34d"/></g>
    <g transform="translate(-20,-12)">
      <circle cx="0" cy="0" r="11.5" fill="#f2c230"/>
      <path d="M-4 -11 q1 -5 5 -5 q3 3 1 6 q4 -3 6 0 q1 4 -3 6" stroke="#e2483d" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${eyeP(-3.4,-1.4,2.2,expr)}
      <path d="M-11 -0.6 l-7.4 2.4 l7.4 2.8Z" fill="#e2701d"/>
      <path d="M-2 8 q3 4 1 8" stroke="#e2483d" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </g>
    <ellipse cx="26" cy="30" rx="8" ry="10" fill="#ffd34d" stroke="#d9a41c" stroke-width="2"/>
  </g>`;
}
/* ---- props ---- */
function beanstalkA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M0 0 Q-14 -60 6 -120 Q-8 -180 4 -240" stroke="#3f8f57" stroke-width="13" fill="none" stroke-linecap="round"/>
  <path d="M-2 -40 q-26 -6 -30 -26 q24 -4 32 14 M4 -100 q26 -4 30 -24 q-22 -6 -32 12 M-2 -160 q-24 -6 -28 -24 q22 -4 30 12 M6 -210 q24 -4 28 -22 q-20 -6 -30 10" fill="#58b368"/>
  <circle cx="-24" cy="-70" r="5" fill="#ef7d9b"/><circle cx="28" cy="-130" r="5" fill="#ef7d9b"/><circle cx="-20" cy="-190" r="5" fill="#ef7d9b"/>
  </g>`; }
function castleA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-70 0 v-52 h14 v-18 h12 v18 h18 v-30 h14 v30 h18 v-18 h12 v18 h14 v52z" fill="#d9c8a8"/>
  <path d="M-70 -52 h140" stroke="#bfa87e" stroke-width="3"/>
  <rect x="-46" y="-30" width="16" height="20" rx="8" fill="#5b4632"/><rect x="-8" y="-34" width="16" height="24" rx="8" fill="#5b4632"/><rect x="30" y="-30" width="16" height="20" rx="8" fill="#5b4632"/>
  <path d="M-14 0 h28 v-22 a14 11 0 0 0 -28 0z" fill="#8a5a24"/>
  <path d="M-80 -70 q10 -12 20 0 q10 -12 20 0 q10 -12 20 0 q10 -12 20 0 q10 -12 20 0" stroke="#f2c230" stroke-width="3" fill="none"/>
  </g>`; }
function caveA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-90 0 L-52 -84 Q0 -104 52 -84 L90 0Z" fill="#8a7a68"/>
  <path d="M-56 0 V-48 Q-56 -72 0 -72 Q56 -72 56 -48 V0Z" fill="#4a3a2c"/>
  <path d="M-40 0 V-40 Q-40 -56 0 -56 Q40 -56 40 -40 V0Z" fill="#5d4a38"/>
  <path d="M-70 -20 q-8 -10 0 -18 M70 -24 q8 -8 0 -16" stroke="#6db45e" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>`; }
function lampA3(x,y,s,glow){ return `<g transform="translate(${x},${y}) scale(${s})">
  ${glow?`<circle class="anim-glow" cx="0" cy="-14" r="34" fill="#ffd34d" opacity=".4"/>`:''}
  <path d="M-26 0 q-6 -10 4 -14 l4 -8 q2 -6 10 -6 q10 0 12 8 l8 2 q10 2 8 12 q-2 8 -12 8 l-24 2 q-8 -1 -10 -4z" fill="#f2c230" stroke="#d9a41c" stroke-width="2.4"/>
  <path d="M-4 -28 q6 -8 12 0" stroke="#d9a41c" stroke-width="3" fill="none"/>
  <circle cx="26" cy="-8" r="3" fill="#fff" opacity=".7"/>
  </g>`; }
function marketA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="-70" y="-10" width="140" height="46" rx="6" fill="#a5712e"/>
  <path d="M-76 -10 h152 l-10 -26 h-132z" fill="#e2483d"/>
  <path d="M-76 -10 h152 l-10 -26 h-132z" fill="none" stroke="#c0392b" stroke-width="2"/>
  <circle cx="-44" cy="-2" r="8" fill="#e2701d"/><circle cx="-22" cy="-2" r="8" fill="#f2d230"/><circle cx="0" cy="-2" r="8" fill="#e2483d"/><circle cx="22" cy="-2" r="8" fill="#9b7ede"/><circle cx="44" cy="-2" r="8" fill="#58b368"/>
  <rect x="-60" y="14" width="120" height="10" rx="4" fill="#8a5a24"/>
  </g>`; }
function mountainA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-120 0 L-30 -110 L0 -70 L30 -120 L120 0Z" fill="#8a7a68"/>
  <path d="M-30 -110 L0 -70 L-8 -92 L-22 -84Z M30 -120 L58 -84 L44 -92 L30 -120Z" fill="#fff"/>
  <path d="M-120 0 L-30 -110 L0 -70 L30 -120 L120 0" fill="none" stroke="#77685a" stroke-width="3"/>
  </g>`; }
function fireTruckA3(x,y,s,o){
  o=o||{}; const siren=o.siren;
  return `<g transform="translate(${x},${y}) scale(${s})">
  ${siren?`<g class="anim-glow"><circle cx="-58" cy="-42" r="7" fill="#e2483d"/><circle cx="-58" cy="-42" r="12" fill="#e2483d" opacity=".3"/></g><g class="anim-glow" style="animation-delay:.5s"><circle cx="-34" cy="-42" r="7" fill="#4fb3e8"/><circle cx="-34" cy="-42" r="12" fill="#4fb3e8" opacity=".3"/></g>`:''}
  <rect x="-78" y="-34" width="150" height="44" rx="8" fill="#e2483d"/>
  <rect x="-78" y="-34" width="52" height="44" rx="8" fill="#c0392b"/>
  <rect x="-70" y="-26" width="20" height="16" rx="3" fill="#bde6ff"/><rect x="-44" y="-26" width="20" height="16" rx="3" fill="#bde6ff"/>
  <rect x="-58" y="-48" width="24" height="14" rx="4" fill="#f2c230"/>
  <rect x="10" y="-30" width="48" height="12" rx="3" fill="#d9d9d9"/>
  <path d="M-78 -34 h150" stroke="#c0392b" stroke-width="3"/>
  <circle cx="-52" cy="14" r="13" fill="#3a2617"/><circle cx="-52" cy="14" r="6" fill="#d9d9d9"/>
  <circle cx="44" cy="14" r="13" fill="#3a2617"/><circle cx="44" cy="14" r="6" fill="#d9d9d9"/>
  <path d="M72 -10 q16 -4 14 6 q-2 8 -14 6z" fill="#d9d9d9"/>
  </g>`; }
function stationA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="-80" y="-70" width="160" height="110" rx="8" fill="#e2483d"/>
  <path d="M-88 -70 h176 l-12 -22 h-152z" fill="#c0392b"/>
  <rect x="-58" y="-30" width="116" height="70" rx="6" fill="#8a5a24"/>
  <rect x="-48" y="-20" width="96" height="60" rx="4" fill="#5b4632"/>
  <path d="M-48 -20 h96 M0 -20 v60" stroke="#8a5a24" stroke-width="3"/>
  <circle cx="0" cy="-52" r="10" fill="#f2c230"/><path d="M0 -62 v20 M-10 -52 h20" stroke="#c0392b" stroke-width="3"/>
  <rect x="-70" y="-58" width="22" height="16" rx="3" fill="#bde6ff"/><rect x="48" y="-58" width="22" height="16" rx="3" fill="#bde6ff"/>
  </g>`; }
function ovenA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="-56" y="-64" width="112" height="104" rx="10" fill="#d9d9d9"/>
  <rect x="-44" y="-52" width="88" height="56" rx="8" fill="#5b4632"/>
  <rect x="-44" y="-52" width="88" height="56" rx="8" fill="none" stroke="#8a8f98" stroke-width="3"/>
  <circle class="anim-glow" cx="0" cy="-24" r="16" fill="#e2701d" opacity=".7"/>
  <rect x="-20" y="18" width="40" height="10" rx="4" fill="#8a8f98"/>
  <circle cx="-34" cy="23" r="5" fill="#e2483d"/><circle cx="34" cy="23" r="5" fill="#58b368"/>
  </g>`; }
function pizzaA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <circle cx="0" cy="0" r="34" fill="#f2c230" stroke="#d9a41c" stroke-width="3"/>
  <circle cx="0" cy="0" r="27" fill="#e2483d"/>
  <circle cx="-10" cy="-8" r="5" fill="#ffd34d"/><circle cx="10" cy="6" r="5" fill="#ffd34d"/><circle cx="4" cy="-12" r="4" fill="#58b368"/><circle cx="-2" cy="12" r="4" fill="#58b368"/>
  <path d="M0 0 L34 0 A34 34 0 0 0 24 -24Z" fill="#f7e3b0"/>
  </g>`; }
function doughA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <ellipse cx="0" cy="0" rx="34" ry="12" fill="#f7e3b0" stroke="#e8c8a0" stroke-width="2"/>
  <ellipse cx="-12" cy="-3" rx="8" ry="4" fill="#fff7dd"/><ellipse cx="12" cy="2" rx="7" ry="3.6" fill="#fff7dd"/>
  </g>`; }
function rainbowA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-90 0 a90 90 0 0 1 180 0" fill="none" stroke="#e2483d" stroke-width="10"/>
  <path d="M-78 0 a78 78 0 0 1 156 0" fill="none" stroke="#f2a41c" stroke-width="10"/>
  <path d="M-66 0 a66 66 0 0 1 132 0" fill="none" stroke="#f2d230" stroke-width="10"/>
  <path d="M-54 0 a54 54 0 0 1 108 0" fill="none" stroke="#58b368" stroke-width="10"/>
  <path d="M-42 0 a42 42 0 0 1 84 0" fill="none" stroke="#4fb3e8" stroke-width="10"/>
  <path d="M-30 0 a30 30 0 0 1 60 0" fill="none" stroke="#9b7ede" stroke-width="10"/>
  </g>`; }
function bedA3(x,y,s,blanket){ return `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="-70" y="-8" width="140" height="14" rx="6" fill="#8a5a24"/>
  <rect x="-70" y="-40" width="10" height="40" fill="#8a5a24"/><rect x="60" y="-40" width="10" height="40" fill="#8a5a24"/>
  <rect x="-62" y="-16" width="124" height="12" rx="6" fill="${blanket||'#e2483d'}"/>
  <rect x="-62" y="-30" width="30" height="14" rx="6" fill="#fff7ea"/>
  </g>`; }
function basketA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-26 0 h52 l-6 26 a6 6 0 0 1 -6 5 h-28 a6 6 0 0 1 -6 -5z" fill="#b57e3e"/>
  <path d="M-26 0 q26 -22 52 0" stroke="#8a5a24" stroke-width="4" fill="none"/>
  <path d="M-26 8 h52 M-24 18 h48" stroke="#8a5a24" stroke-width="2.4"/>
  <circle cx="-12" cy="-8" r="6" fill="#f2c230"/><circle cx="10" cy="-10" r="6" fill="#e8a33d"/><circle cx="0" cy="-6" r="5" fill="#e2701d"/>
  </g>`; }
function goldBallA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <circle cx="0" cy="0" r="14" fill="#f2c230" stroke="#d9a41c" stroke-width="2.4"/>
  <path d="M-8 -6 q3 -5 8 -3" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>
  <circle class="anim-spark" cx="10" cy="-10" r="2.4" fill="#fff"/>
  </g>`; }
function finishLineA3(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="-4" y="-70" width="8" height="70" fill="#8a5a24"/><rect x="4" y="-70" width="8" height="70" fill="#8a5a24"/>
  <path d="M-4 -70 h120 l-8 12 h-104z" fill="#fff"/>
  <path d="M4 -58 h104 l-8 12 h-88z" fill="#3a2617"/>
  <path d="M12 -46 h88 l-8 12 h-72z" fill="#fff"/>
  <path d="M20 -34 h72 l-8 12 h-56z" fill="#3a2617"/>
  <circle cx="8" cy="-76" r="5" fill="#e2483d"/><circle cx="116" cy="-76" r="5" fill="#e2483d"/>
  </g>`; }
function nileWaterA3(){ return `<path d="M0 208 Q100 192 200 202 T400 198 V300 H0Z" fill="#7ec3ee"/><path d="M0 238 Q110 224 230 236 T400 232 V300 H0Z" fill="#3f8fbf"/><path d="M0 240 q30 -8 58 0 M110 250 q30 -8 58 0 M250 244 q30 -8 58 0" stroke="#fff" stroke-width="3.4" fill="none" opacity=".8"/>`; }
function seaA3(deep){ return `<path d="M0 150 Q100 136 200 146 T400 142 V300 H0Z" fill="${deep?'#2c6a9e':'#4fa8dd'}"/><path d="M0 190 Q110 174 230 188 T400 184 V300 H0Z" fill="${deep?'#1d4e6e':'#35709f'}"/><path d="M0 226 Q120 210 240 222 T400 218 V300 H0Z" fill="${deep?'#163e5c':'#2c6a9e'}"/>`; }

function sultanHelmet(x,y,s,o){ return lionSultan(x,y,s,o)+`<g transform="translate(${x-24*s} ${y-46*s}) scale(${s})"><path d="M-24 -6 a24 20 0 0 1 48 0 l0 4 h-48z" fill="#e2483d"/><rect x="-28" y="-4" width="56" height="6" rx="3" fill="#c0392b"/><circle cx="0" cy="-26" r="4" fill="#f2c230"/></g>`; }
function sultanChef(x,y,s,o){ return lionSultan(x,y,s,o)+`<g transform="translate(${x-24*s} ${y-48*s}) scale(${s})"><ellipse cx="0" cy="-8" rx="22" ry="12" fill="#fff"/><circle cx="-12" cy="-18" r="9" fill="#fff"/><circle cx="0" cy="-22" r="10" fill="#fff"/><circle cx="12" cy="-18" r="9" fill="#fff"/></g>`; }
const ART90_A3={
/* ---------- ليلى والذئب (lw_) ---------- */
lw_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(340,120,.9)+cottage(110,196,.92)+laylaA3(196,196,1,{basket:1})+wolf(300,226,.85,{expr:'sly'})+butterfly(120,110,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'lw_cover'); },
lw_home(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+woman(110,168,1.05)+laylaA3(220,178,1.05,{basket:1})+basketA3(300,236,.9)+`<ellipse cx="70" cy="120" rx="26" ry="15" fill="#FFE9A8"/><rect x="66" y="132" width="8" height="20" fill="#B7A67F"/>`, '#f7ecd2', '#f3e6c8', 'lw_home'); },
lw_forest(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(60,120,.85)+bigTree(350,116,.9)+`<path d="M120 300 Q180 240 200 200 T260 140" stroke="#d9bd7f" stroke-width="16" fill="none" stroke-linecap="round"/>`+laylaA3(150,196,1.02,{basket:1})+wolf(290,206,1,{expr:'sly'})+`<g fill="#ef7d9b"><circle cx="90" cy="252" r="4"/><circle cx="130" cy="266" r="3.4"/><circle cx="330" cy="258" r="4"/></g><g fill="#f5cf6a"><circle cx="110" cy="262" r="3"/><circle cx="250" cy="270" r="3"/></g>`+butterfly(220,120,'#9b7ede',.9), '#aee3ff', '#e8f7ff', 'lw_forest'); },
lw_cottage(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+cottage(140,190,.95)+wolf(280,210,1,{expr:'sly'})+`<g transform="translate(274 172)"><path d="M-16 -10 a16 16 0 0 1 32 0 l0 8 q-16 7 -32 0Z" fill="#e2483d"/></g>`+bigTree(350,120,.85), '#aee3ff', '#e8f7ff', 'lw_cottage'); },
lw_bed(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+bedA3(200,200,1.1,'#e2483d')+`<g transform="translate(200 176)">${wolf(0,0,.85,{expr:'sly'})}</g>`+`<g transform="translate(195 146)"><path d="M-16 -10 a16 16 0 0 1 32 0 l0 8 q-16 7 -32 0Z" fill="#e2483d"/></g>`+laylaA3(330,190,.9,{expr:'surprise'}), '#f7ecd2', '#f3e6c8', 'lw_bed'); },
lw_ears(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+bedA3(200,210,1.15,'#e2483d')+`<g transform="translate(196 186)">${wolf(0,0,.9,{expr:'happy',who:'wolf'})}</g>`+`<g transform="translate(191 152)"><path d="M-16 -10 a16 16 0 0 1 32 0 l0 8 q-16 7 -32 0Z" fill="#e2483d"/></g>`+laylaA3(320,196,.95,{expr:'surprise'})+`<g font-size="19" fill="#8A5A24" font-weight="bold"><text x="60" y="80">؟</text></g>`, '#f7ecd2', '#f3e6c8', 'lw_ears'); },
lw_shout(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/>`+doorScene('')+laylaA3(120,200,1.02,{expr:'surprise',who:'layla'})+wolf(300,214,.95,{expr:'surprise'})+`<g font-size="17" fill="#c0392b" font-weight="bold"><text x="140" y="70">الحقوني!</text></g>`, '#f7ecd2', '#f3e6c8', 'lw_shout'); },
lw_rescue(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+cottage(110,196,.9)+woodsmanA3(210,196,1.02)+wolf(310,214,.9,{expr:'scared',flip:1})+grandmaA3(150,210,.9)+laylaA3(250,226,.85), '#aee3ff', '#e8f7ff', 'lw_rescue'); },
lw_lesson(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+woman(110,168,1.05)+laylaA3(220,178,1.02,{who:'layla'})+grandmaA3(310,182,.92)+`<path class="anim-heart" d="M200 96 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/>`, '#f7ecd2', '#f3e6c8', 'lw_lesson'); },
/* ---------- حورية البحر الصغيرة (mr_) ---------- */
mr_cover(){ return scene(sun(66,56,30)+cloud(306,42,.75)+seaA3(false)+`<path d="M0 252 Q120 236 240 248 T400 244 V300 H0Z" fill="#f0dcab"/>`+`<ellipse cx="200" cy="238" rx="60" ry="12" fill="#9c8d7d"/>`+mermaidA3(200,180,1.05)+fishC(90,240,.9)+fishC(320,250,.8,{flip:1})+bird(120,80,1)+bird(280,64,.85), '#aee3ff', '#e8f6ff', 'mr_cover'); },
mr_sea(){ return scene(seaA3(true)+`<g class="anim-sway"><path d="M40 290 q-6 -26 4 -44 M70 292 q-2 -24 12 -38 M340 292 q6 -26 -4 -44" stroke="#3f9e57" stroke-width="5" fill="none" stroke-linecap="round"/></g>`+`<path d="M300 292 q-10 -20 4 -34 M320 292 q0 -22 14 -30" stroke="#ef7d9b" stroke-width="5" fill="none" stroke-linecap="round"/>`+mermaidA3(180,190,1.1)+fishC(300,220,.9)+fishC(80,240,.8)+`<circle class="anim-bub" cx="150" cy="140" r="4" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:1.2s" cx="240" cy="120" r="3" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:2s" cx="200" cy="100" r="2.4" fill="#bde6ff"/>`+sparks([[90,120,2.6,'#bde6ff'],[320,140,2.2,'#bde6ff',.8]]), '#4fa8dd', '#1d4e6e', 'mr_sea'); },
mr_shore(){ return scene(sun(70,56,30)+cloud(310,44,.7)+seaA3(false)+`<path d="M0 238 Q140 224 400 234 V300 H0Z" fill="#f0dcab"/>`+`<g opacity=".85"><rect x="42" y="106" width="54" height="60" fill="#e6d3a3"/><path d="M42 106 a27 20 0 0 1 54 0Z" fill="#caa25e"/><rect x="108" y="118" width="44" height="48" fill="#dcc084"/><rect x="262" y="110" width="50" height="56" fill="#e6d3a3"/><path d="M262 110 a25 18 0 0 1 50 0Z" fill="#caa25e"/></g>`+mermaidA3(170,200,1.02,{who:'mermaid'})+kid(300,200,.8,{who:'salma'})+kid(340,206,.75,{who:'zain'})+palm(52,240,.6), '#aee3ff', '#e8f6ff', 'mr_shore'); },
mr_storm(){ return scene(cloud(110,52,1.1)+cloud(300,36,.9)+`<g stroke="#bcd6ea" stroke-width="3" stroke-linecap="round" opacity=".8"><path class="anim-rain" d="M70 96 l-8 18 M130 84 l-8 18 M330 90 l-8 18 M370 110 l-8 18"/></g><path d="M0 200 Q90 182 190 194 T400 190 V300 H0Z" fill="#6aa8d8"/><path d="M0 232 Q110 212 230 228 T400 224 V300 H0Z" fill="#35709f"/>`+`<g class="anim-bob" style="animation-duration:2.2s"><path d="M150 210 q44 12 90 0 l-10 22 q-36 8 -70 0Z" fill="#8a5a24"/><line x1="196" y1="206" x2="196" y2="128" stroke="#6e4517" stroke-width="4.4"/><path d="M196 132 Q230 160 198 192 Q222 160 196 132Z" fill="#fdf3d3"/></g>`+mermaidA3(300,220,1)+`<path d="M40 252 q16 -18 34 -4 q-16 10 -34 4Z M300 262 q16 -18 34 -4 q-16 10 -34 4Z" fill="#e8f6ff" opacity=".85"/>`, '#b9cfe0', '#dfeaf2', 'mr_storm'); },
mr_fog(){ return scene(`<rect width="400" height="300" fill="#dfeaf2"/><rect y="238" width="400" height="62" fill="#f0dcab"/>`+`<ellipse cx="200" cy="120" rx="180" ry="60" fill="#fff" opacity=".55"/><ellipse cx="120" cy="90" rx="120" ry="44" fill="#fff" opacity=".45"/>`+mermaidA3(150,200,1)+man(290,170,.62,'stand')+`<g font-size="17" fill="#5b7a99" font-weight="bold"><text x="230" y="110">؟</text></g>`, '#dfeaf2', '#cfe0ea', 'mr_fog'); },
mr_witch(){ return scene(seaA3(true)+caveA3(200,240,1.05)+witchA3(150,210,1.02,{who:'witch'})+mermaidA3(280,214,.95,{who:'mermaid'})+`<circle class="anim-glow" cx="200" cy="150" r="20" fill="#9b7ede" opacity=".5"/>`+sparks([[120,120,2.4,'#bde6ff'],[300,110,2.2,'#bde6ff',.8]]), '#3f6a94', '#1d3550', 'mr_witch'); },
mr_legs(){ return scene(sun(70,56,30)+cloud(310,44,.7)+seaA3(false)+`<path d="M0 238 Q140 224 400 234 V300 H0Z" fill="#f0dcab"/>`+mermaidA3(170,196,1.02,{legs:1,expr:'surprise'})+man(280,168,.62,'stand')+palm(340,240,.6)+`<g font-size="17" fill="#5b7a99" font-weight="bold"><text x="230" y="100">؟</text></g>`, '#aee3ff', '#e8f6ff', 'mr_legs'); },
mr_sad(){ return scene(moon(338,46,20)+`<path d="M0 238 Q140 224 400 234 V300 H0Z" fill="#e8d9a0"/>`+seaA3(true)+`<g opacity=".9"><rect x="42" y="120" width="60" height="70" fill="#e6d3a3"/><path d="M42 120 a30 22 0 0 1 60 0Z" fill="#caa25e"/><rect x="56" y="146" width="16" height="16" fill="#ffd34d" opacity=".85"/></g>`+mermaidA3(170,206,1,{legs:1,expr:'sad'})+man(290,178,.6,'stand')+`<path class="anim-tear" d="M161 192 q-3 8 0 12 q3 -4 0 -12" fill="#7ec3ee"/>`, '#5f6f9a', '#93a5cc', 'mr_sad'); },
mr_rescue(){ return scene(cloud(110,52,1.1)+cloud(300,36,.9)+`<g stroke="#bcd6ea" stroke-width="3" stroke-linecap="round" opacity=".8"><path class="anim-rain" d="M70 96 l-8 18 M330 90 l-8 18"/></g><path d="M0 200 Q90 182 190 194 T400 190 V300 H0Z" fill="#6aa8d8"/><path d="M0 232 Q110 212 230 228 T400 224 V300 H0Z" fill="#35709f"/>`+`<g class="anim-bob" style="animation-duration:2.2s"><path d="M240 200 q44 12 90 0 l-10 22 q-36 8 -70 0Z" fill="#8a5a24"/><line x1="286" y1="196" x2="286" y2="128" stroke="#6e4517" stroke-width="4.4"/><path d="M286 132 Q320 160 288 192 Q312 160 286 132Z" fill="#fdf3d3"/></g>`+mermaidA3(120,220,1)+`<path d="M150 200 q40 -20 90 -10" stroke="#d9a41c" stroke-width="4" fill="none" stroke-dasharray="8 6"/>`, '#b9cfe0', '#dfeaf2', 'mr_rescue'); },
mr_throw(){ return scene(cloud(110,52,1.1)+`<path d="M0 200 Q90 182 190 194 T400 190 V300 H0Z" fill="#6aa8d8"/><path d="M0 232 Q110 212 230 228 T400 224 V300 H0Z" fill="#35709f"/>`+`<g class="anim-bob"><path d="M240 200 q44 12 90 0 l-10 22 q-36 8 -70 0Z" fill="#8a5a24"/></g>`+`<path class="anim-flow" d="M120 180 q80 -40 150 -20" stroke="#d9a41c" stroke-width="5" fill="none"/><circle cx="270" cy="160" r="7" fill="#d9a41c"/>`+mermaidA3(90,220,1.05), '#b9cfe0', '#dfeaf2', 'mr_throw'); },
mr_return(){ return scene(seaA3(false)+`<path d="M0 238 Q140 224 400 234 V300 H0Z" fill="#f0dcab"/>`+sun(70,56,28)+witchA3(140,200,1.02,{who:'witch'})+mermaidA3(280,196,1.05)+sparks([[200,110,3],[240,150,3,'#ffd34d',.6],[160,150,2.6,'#fff',1]])+musicNote(200,90,1), '#aee3ff', '#e8f6ff', 'mr_return'); },
mr_sing(){ return scene(sun(70,56,30)+cloud(310,44,.7)+seaA3(false)+`<path d="M0 238 Q140 224 400 234 V300 H0Z" fill="#f0dcab"/>`+mermaidA3(160,196,1.05)+kid(290,206,.85,{who:'salma'})+kid(340,212,.8,{who:'zain'})+man(240,180,.55,'stand')+musicNote(120,110,1)+musicNote(210,80,1)+musicNote(330,100,1)+fishC(90,250,.8), '#aee3ff', '#e8f6ff', 'mr_sing'); },
/* ---------- جاك وشجرة الفاصوليا (jk_) ---------- */
jk_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+beanstalkA3(330,290,.85)+cottage(90,196,.9)+kid(180,210,.95,{who:'karim'})+cow(250,236,.7)+bird(120,80,1), '#aee3ff', '#e8f7ff', 'jk_cover'); },
jk_home(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+woman(110,168,1.05)+kid(220,180,1,{who:'karim'})+`<g transform="translate(310 220)"><ellipse cx="0" cy="0" rx="26" ry="14" fill="#fff7dd"/><circle cx="-10" cy="-6" r="5" fill="#f2c230"/><circle cx="6" cy="-8" r="5" fill="#e2701d"/></g>`, '#f7ecd2', '#f3e6c8', 'jk_home'); },
jk_beans(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#e8d9a0','#d9bd7f')+`<path d="M120 300 Q180 240 200 200 T260 150" stroke="#d9bd7f" stroke-width="16" fill="none" stroke-linecap="round"/>`+kid(150,200,1,{who:'karim'})+man(280,168,.6,'stand')+cow(330,232,.7)+`<g transform="translate(230 180)"><circle cx="0" cy="0" r="5" fill="#58b368"/><circle cx="10" cy="4" r="5" fill="#3f8f57"/><circle cx="-8" cy="6" r="5" fill="#7fbf5f"/></g>`, '#ffe3a1', '#fdf3d3', 'jk_beans'); },
jk_stalk(){ return scene(cloud(80,60,.9)+cloud(320,50,.8)+`<ellipse cx="200" cy="280" rx="200" ry="40" fill="#a9d18a"/>`+beanstalkA3(200,300,1.15)+`<g class="anim-climb">${kid(200,190,.95,{who:'karim'})}</g>`+bird(90,90,1)+bird(300,80,.85), '#aee3ff', '#e8f7ff', 'jk_stalk'); },
jk_castle(){ return scene(cloud(80,50,.9)+cloud(320,40,.8)+cloud(200,90,.7)+castleA3(200,210,1.05)+henGoldA3(110,240,.9)+`<g class="anim-bob">${kid(300,210,.9,{who:'karim',expr:'surprise'})}</g>`+sparks([[140,120,2.6],[280,100,2.2,'#fff',.8]]), '#aee3ff', '#fdf3d3', 'jk_castle'); },
jk_giant(){ return scene(`<rect width="400" height="300" fill="#8a7a68"/><rect y="238" width="400" height="62" fill="#6e5f4f"/>`+`<rect x="40" y="60" width="320" height="180" rx="10" fill="#5d4a38"/>`+`<g transform="translate(200 190)">${giantA3(0,0,1.5,{expr:'sleep'})}</g>`+`<path d="M250 140 q14 -6 28 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><g font-size="15" fill="#fff" font-weight="bold"><text x="280" y="120">خررر!</text></g>`+henGoldA3(80,232,.85)+kid(330,232,.8,{who:'karim'}), '#8a7a68', '#6e5f4f', 'jk_giant'); },
jk_run(){ return scene(cloud(80,60,.9)+cloud(320,50,.8)+beanstalkA3(200,300,1.15)+`<g class="anim-descend">${kid(170,180,.95,{who:'karim',expr:'surprise'})}</g>`+`<g transform="translate(270 110)">${giantA3(0,0,1.1,{expr:'angry'})}</g>`+henGoldA3(120,260,.8), '#aee3ff', '#e8f7ff', 'jk_run'); },
jk_chop(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+beanstalkA3(200,300,1)+`<g transform="translate(150 220)"><line x1="0" y1="-26" x2="0" y2="26" stroke="#8a5a24" stroke-width="4.4" stroke-linecap="round"/><path d="M0 -26 q14 -4 16 8 q-8 8 -16 2z" fill="#9c8d7d" stroke="#77685a" stroke-width="2"/></g>`+kid(130,210,.95,{who:'karim'})+`<path d="M200 280 l-14 -10 M200 280 l14 -10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`+cow(320,236,.7), '#aee3ff', '#e8f7ff', 'jk_chop'); },
jk_share(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+cottage(80,196,.88)+woman(160,190,.95)+kid(230,206,.95,{who:'karim'})+kid(290,212,.9,{who:'salma'})+kid(340,216,.85,{who:'zain'})+henGoldA3(200,250,.8)+`<ellipse cx="200" cy="252" rx="10" ry="12" fill="#ffd34d" stroke="#d9a41c" stroke-width="2"/>`, '#aee3ff', '#e8f7ff', 'jk_share'); },
/* ---------- علاء الدين والمصباح (al_) ---------- */
al_cover(){ return scene(sun(66,54,30)+cloud(310,42,.7)+hills('#e8d9a0','#d9bd7f')+marketA3(120,210,1)+marketA3(300,220,.9)+kid(200,196,1,{who:'karim'})+lampA3(200,262,.9,1)+genieA3(320,170,.85), '#ffe3a1', '#fdf3d3', 'al_cover'); },
al_market(){ return scene(sun(66,54,30)+hills('#e8d9a0','#d9bd7f')+marketA3(110,200,1.05)+marketA3(300,210,.95)+kid(190,196,1,{who:'karim'})+woman(260,186,.95)+`<g fill="#ef7d9b"><circle cx="70" cy="252" r="3.6"/><circle cx="330" cy="258" r="3.4"/></g>`, '#ffe3a1', '#fdf3d3', 'al_market'); },
al_mountain(){ return scene(sun(330,52,28)+cloud(80,44,.7)+mountainA3(200,260,1.1)+wizardA3(130,210,1,{who:'wizard'})+kid(280,216,.95,{who:'karim',expr:'surprise'})+bird(90,90,1), '#aee3ff', '#e8f6ff', 'al_mountain'); },
al_cave(){ return scene(caveA3(200,250,1.15)+`<g>${crystal(90,200,1,'#e2483d')}${crystal(130,230,1.2,'#4fb3e8')}${crystal(300,210,1,'#f2c230')}${crystal(330,240,1.1,'#9b7ede')}</g>`+lampA3(200,250,1,1)+kid(250,220,.95,{who:'karim',expr:'surprise'})+sparks([[150,140,2.6,'#ffd34d'],[260,120,2.2,'#ffd34d',.8]]), '#4e4034', '#33291f', 'al_cave'); },
al_dark(){ return scene(`<path d="M-10 300 V60 Q200 -10 410 60 V300Z" fill="#4e4034"/><path d="M-10 300 V110 Q200 40 410 110 V300Z" fill="#5d4a38"/><polygon class="anim-glow" points="330,60 372,60 330,300 236,300" fill="#ffe9a8" opacity=".3"/>`+wizardA3(330,190,1,{who:'wizard',expr:'angry'})+kid(150,210,1,{who:'karim',expr:'sad'})+lampA3(210,252,.9,1), '#4e4034', '#33291f', 'al_dark'); },
al_genie(){ return scene(caveA3(200,250,1.1)+`<circle class="anim-glow" cx="200" cy="140" r="70" fill="#bde6ff" opacity=".45"/>`+genieA3(140,180,1.15,{who:'genie'})+kid(290,220,.95,{who:'karim',expr:'surprise'})+lampA3(200,256,1,1)+sparks([[120,100,3],[280,90,2.6,'#fff',.7],[200,70,2.8,'#fff',1.2]]), '#4e4034', '#5d4a6e', 'al_genie'); },
al_home(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+woman(100,170,1.02)+kid(190,182,1,{who:'karim'})+kid(270,190,.92,{who:'salma'})+kid(330,194,.88,{who:'zain'})+`<g transform="translate(140 230)"><ellipse cx="0" cy="0" rx="22" ry="8" fill="#fff7dd"/><circle cx="-8" cy="-4" r="4" fill="#e2701d"/><circle cx="8" cy="-5" r="4" fill="#58b368"/></g>`+lampA3(320,240,.7,1), '#f7ecd2', '#f3e6c8', 'al_home'); },
al_school(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+`<g><rect x="60" y="130" width="120" height="100" rx="8" fill="#f2d5a0"/><path d="M60 130 L120 96 L180 130z" fill="#c96f5a"/><rect x="100" y="170" width="26" height="60" rx="4" fill="#8a5a24"/><rect x="76" y="150" width="18" height="16" fill="#bde6ff"/><rect x="140" y="150" width="18" height="16" fill="#bde6ff"/></g>`+kid(230,190,1,{who:'karim'})+kid(290,206,.9,{who:'salma'})+kid(340,210,.85,{who:'zain'})+`<rect x="206" y="150" width="34" height="24" rx="4" fill="#fff" stroke="#8a5a24" stroke-width="2"/><path d="M212 162 h22 M212 170 h14" stroke="#5b7a99" stroke-width="2"/>`, '#aee3ff', '#e8f7ff', 'al_school'); },
al_trader(){ return scene(sun(66,54,30)+hills('#e8d9a0','#d9bd7f')+marketA3(110,200,1)+marketA3(310,210,.9)+wizardA3(180,196,1,{who:'wizard'})+woman(290,190,.95)+lampA3(240,252,.9,0)+`<g transform="translate(150 150)"><circle cx="0" cy="0" r="8" fill="#f2c230"/><circle cx="14" cy="4" r="7" fill="#e2701d"/></g>`, '#ffe3a1', '#fdf3d3', 'al_trader'); },
al_swap(){ return scene(sun(66,54,30)+hills('#e8d9a0','#d9bd7f')+marketA3(300,210,.95)+kid(150,196,1,{who:'karim'})+wizardA3(260,200,1,{who:'wizard',expr:'surprise'})+lampA3(200,256,1,1)+`<g transform="translate(120 150)"><circle cx="0" cy="0" r="8" fill="#f2c230"/></g>`, '#ffe3a1', '#fdf3d3', 'al_swap'); },
al_wish(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+cottage(90,196,.88)+genieA3(200,170,1.05)+kid(300,210,.9,{who:'karim'})+woman(350,200,.9)+lampA3(250,256,.85,1)+sparks([[150,100,3],[280,90,2.6,'#ffd34d',.7],[200,70,2.8,'#fff',1.2]])+butterfly(120,110,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'al_wish'); },
/* ---------- الأمير الضفدع وبنت النيل (fr_) ---------- */
fr_cover(){ return scene(sun(70,56,30)+cloud(310,44,.7)+nileWaterA3()+palm(52,240,.62)+palm(352,232,.55)+kid(150,190,.95,{who:'salma'})+frogA3(280,232,1)+goldBallA3(210,150,.9), '#ffe3a1', '#fdf3d3', 'fr_cover'); },
fr_nile(){ return scene(sun(70,56,30)+cloud(310,44,.7)+nileWaterA3()+palm(52,240,.62)+palm(352,232,.55)+kid(160,190,1,{who:'salma'})+goldBallA3(280,180,1)+`<path d="M120 252 q14 -10 28 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`, '#ffe3a1', '#fdf3d3', 'fr_nile'); },
fr_ball(){ return scene(sun(70,56,30)+nileWaterA3()+palm(52,240,.62)+kid(150,190,1,{who:'salma',expr:'sad'})+frogA3(280,228,1.05,{who:'frog'})+`<ellipse cx="280" cy="200" rx="30" ry="8" fill="#3f8fbf"/><ellipse cx="280" cy="198" rx="30" ry="8" fill="none" stroke="#2c6a9e" stroke-width="2"/>`+goldBallA3(250,150,.9)+`<path class="anim-tear" d="M141 182 q-3 8 0 12 q3 -4 0 -12" fill="#7ec3ee"/>`, '#ffe3a1', '#fdf3d3', 'fr_ball'); },
fr_fetch(){ return scene(sun(70,56,30)+nileWaterA3()+palm(352,232,.55)+frogA3(180,228,1.05)+goldBallA3(230,180,1)+kid(300,190,1,{who:'salma',expr:'happy'})+`<circle class="anim-bub" cx="200" cy="200" r="4" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:1s" cx="220" cy="210" r="3" fill="#bde6ff"/>`, '#ffe3a1', '#fdf3d3', 'fr_fetch'); },
fr_door(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/>`+doorScene('')+frogA3(120,240,1,{who:'frog'})+kid(300,190,.95,{who:'salma',expr:'surprise'})+man(200,150,.5,'stand')+`<g font-size="16" fill="#8A5A24" font-weight="bold"><text x="150" y="70">طق طق!</text></g>`, '#f7ecd2', '#f3e6c8', 'fr_door'); },
fr_table(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+`<rect x="110" y="180" width="180" height="16" rx="6" fill="#8a5a24"/><rect x="130" y="196" width="10" height="42" fill="#8a5a24"/><rect x="260" y="196" width="10" height="42" fill="#8a5a24"/>`+kid(150,150,.95,{who:'salma'})+frogA3(260,168,1)+`<g transform="translate(200 170)"><ellipse cx="0" cy="0" rx="18" ry="7" fill="#fff7dd"/><circle cx="-6" cy="-3" r="3.4" fill="#e2701d"/><circle cx="7" cy="-4" r="3.4" fill="#58b368"/></g>`+`<circle class="anim-spark" cx="200" cy="140" r="3" fill="#ffd34d"/>`, '#f7ecd2', '#f3e6c8', 'fr_table'); },
fr_friend(){ return scene(`<rect width="400" height="238" fill="#5f6f9a"/>`+moon(338,46,20)+star5(70,44,8)+star5(140,30,7,'#fff',.5)+`<rect y="238" width="400" height="62" fill="#D9B98A"/>`+`<rect x="40" y="150" width="320" height="90" rx="10" fill="#F7ECD2"/>`+kid(150,180,.95,{who:'salma'})+frogA3(270,214,1)+`<path class="anim-heart" d="M200 110 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/>`, '#5f6f9a', '#93a5cc', 'fr_friend'); },
fr_prince(){ return scene(moon(338,46,20)+star5(70,44,8)+star5(140,30,7,'#fff',.5)+star5(250,36,8,'#ffe9a8',1)+`<rect y="238" width="400" height="62" fill="#D9B98A"/>`+sparks([[120,120,3],[280,100,2.6,'#ffd34d',.7],[200,70,2.8,'#fff',1.2]])+kid(160,190,1,{who:'karim'})+`<g transform="translate(160 148)"><path d="M-14 -6 l4 -10 l6 6 l6 -6 l4 10 l-10 5z" fill="#f2c230"/></g>`+kid(290,200,.95,{who:'salma',expr:'surprise'})+frogA3(230,240,.7), '#5f6f9a', '#93a5cc', 'fr_prince'); },
fr_play(){ return scene(sun(70,56,30)+cloud(310,44,.7)+nileWaterA3()+palm(52,240,.62)+palm(352,232,.55)+kid(150,190,1,{who:'salma'})+kid(250,196,.95,{who:'karim'})+goldBallA3(200,150,1)+frogA3(320,236,.85)+butterfly(120,110,'#ef7d9b',.95), '#ffe3a1', '#fdf3d3', 'fr_play'); },
/* ---------- الأرنب والسلحفاة في سباق الغيط (ht_) ---------- */
ht_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+carrotPatch(60,238)+carrotPatch(150,258)+rabbit(180,196,1.05)+tortoiseA3(300,232,.95)+finishLineA3(340,240,.9)+butterfly(120,110,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'ht_cover'); },
ht_field(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+carrotPatch(52,230)+carrotPatch(340,250)+rabbit(170,192,1.08,{who:'rabbit'})+tortoiseA3(300,232,.95)+`<g font-size="16" fill="#5d7a4a" font-weight="bold"><text x="120" y="80">أنا أسرع منك!</text></g>`, '#aee3ff', '#e8f7ff', 'ht_field'); },
ht_start(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+`<path d="M60 250 h280" stroke="#fff" stroke-width="5" stroke-dasharray="12 8"/>`+rabbit(140,206,1.02)+tortoiseA3(230,232,.95,{who:'tortoise'})+`<g font-size="17" fill="#5d7a4a" font-weight="bold"><text x="130" y="80">واحد... اتنين... تلاتة!</text></g>`+bigTree(350,120,.85), '#aee3ff', '#e8f7ff', 'ht_start'); },
ht_race(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+`<path d="M40 250 Q200 230 360 250" stroke="#d9bd7f" stroke-width="14" fill="none" stroke-linecap="round"/>`+`<g class="anim-stride">${rabbit(140,196,1.1,{hop:1})}</g>`+`<path d="M180 190 q10 -6 20 0 M190 200 q10 -6 20 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`+tortoiseA3(300,238,.9,{walk:1})+bigTree(60,120,.8), '#aee3ff', '#e8f7ff', 'ht_race'); },
ht_walk(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+`<path d="M40 252 Q200 236 360 252" stroke="#d9bd7f" stroke-width="12" fill="none" stroke-linecap="round"/>`+tortoiseA3(180,236,1,{walk:1})+leafP(120,180,.9)+leafP(300,170,.7,'#a9d18a')+`<g font-size="15" fill="#5d7a4a" font-weight="bold"><text x="120" y="80">خطوة... وخطوة...</text></g>`, '#aee3ff', '#e8f7ff', 'ht_walk'); },
ht_sleep(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(200,120,1.15)+`<g transform="translate(200 230)">${rabbit(0,0,1,{expr:'sleep'})}</g>`+tortoiseA3(330,240,.85,{walk:1})+`<g font-size="16" fill="#5d7a4a" font-weight="bold"><text x="240" y="120">زززز...</text></g>`, '#aee3ff', '#e8f7ff', 'ht_sleep'); },
ht_pass(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(120,120,.9)+`<g transform="translate(150 230)">${rabbit(0,0,.95,{expr:'sleep'})}</g>`+tortoiseA3(260,236,1,{walk:1})+finishLineA3(350,240,.9), '#aee3ff', '#e8f7ff', 'ht_pass'); },
ht_win(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+finishLineA3(200,240,1)+tortoiseA3(170,238,1)+rabbit(300,206,1,{who:'rabbit',hop:1})+`<g font-size="17" fill="#5d7a4a" font-weight="bold"><text x="120" y="70">ياااي! السلحفاة كسبت!</text></g>`+sparks([[100,120,3,'#ffd34d'],[320,100,2.6,'#ffd34d',.7]])+butterfly(90,110,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'ht_win'); },
/* ---------- الأسد سلطان في المطافي (ff_) ---------- */
ff_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+stationA3(120,200,1)+fireTruckA3(300,230,.85,{siren:1})+sultanHelmet(200,210,1), '#aee3ff', '#e8f7ff', 'ff_cover'); },
ff_station(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+stationA3(140,200,1.05)+fireTruckA3(310,232,.9,{siren:1})+sultanHelmet(210,206,1.02)+`<g font-size="16" fill="#c0392b" font-weight="bold"><text x="240" y="90">نو نو نو!</text></g>`, '#aee3ff', '#e8f7ff', 'ff_station'); },
ff_call(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+stationA3(200,190,.9)+sultanHelmet(140,210,.95,{who:'lion'})+`<g transform="translate(280 150)"><rect x="-14" y="-10" width="28" height="20" rx="4" fill="#e2483d"/><circle cx="0" cy="14" r="6" fill="#e2483d"/><path d="M-14 -10 q14 -12 28 0" stroke="#8a5a24" stroke-width="3" fill="none"/></g>`+`<g font-size="16" fill="#c0392b" font-weight="bold"><text x="230" y="90">رن رن!</text></g>`, '#f7ecd2', '#f3e6c8', 'ff_call'); },
ff_hose(){ return scene(sun(52,44,26)+hills('#e8d9a0','#d9bd7f')+cottage(110,196,.9)+`<g class="anim-glow"><path d="M90 140 q10 -18 24 -8 q12 8 4 22 q-14 10 -26 0 q-6 -8 -2 -14z" fill="#e2701d"/></g>`+sultanHelmet(220,206,1)+`<path class="anim-flow" d="M250 190 q40 -10 70 -30" stroke="#4fb3e8" stroke-width="7" fill="none" stroke-linecap="round"/><circle class="anim-bub" cx="320" cy="160" r="4" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:.8s" cx="330" cy="150" r="3" fill="#bde6ff"/>`+rabbit(340,232,.8,{expr:'surprise'}), '#ffe3a1', '#fdf3d3', 'ff_hose'); },
ff_safe(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+cottage(90,196,.88)+sultanHelmet(200,206,1)+rabbit(280,230,.85)+rabbit(320,236,.78)+rabbit(350,232,.72)+`<path d="M240 180 q20 -10 40 0" stroke="#58b368" stroke-width="3.4" fill="none" stroke-linecap="round"/>`, '#aee3ff', '#e8f7ff', 'ff_safe'); },
ff_out(){ return scene(sun(52,44,26)+hills('#e8d9a0','#d9bd7f')+cottage(110,196,.9)+sultanHelmet(230,206,1)+`<path class="anim-flow" d="M260 190 q40 -8 70 -26" stroke="#4fb3e8" stroke-width="7" fill="none" stroke-linecap="round"/>`+`<g class="anim-cloud" opacity=".7"><ellipse cx="140" cy="120" rx="30" ry="12" fill="#d9d9d9"/><ellipse cx="170" cy="110" rx="24" ry="10" fill="#e8e8e8"/></g>`+rabbit(330,232,.8), '#ffe3a1', '#fdf3d3', 'ff_out'); },
ff_thanks(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+cottage(90,196,.88)+sultanHelmet(200,206,1)+rabbit(290,228,.9,{who:'rabbit'})+rabbit(340,234,.8)+`<path class="anim-heart" d="M250 140 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/>`, '#aee3ff', '#e8f7ff', 'ff_thanks'); },
ff_lesson(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+sultanHelmet(150,206,1.02,{who:'lion'})+rabbit(260,230,.88)+kid(320,206,.9,{who:'salma'})+kid(360,212,.85,{who:'zain'})+`<g font-size="16" fill="#c0392b" font-weight="bold"><text x="200" y="90">النار خطر!</text></g>`, '#aee3ff', '#e8f7ff', 'ff_lesson'); },
/* ---------- الأسد سلطان وبيتزا الحارة (pz_) ---------- */
pz_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+alleyHouses()+sultanChef(180,200,1.05)+pizzaA3(290,230,1)+rabbit(340,236,.8)+memoCat(90,238,.85), '#aee3ff', '#e8f7ff', 'pz_cover'); },
pz_chef(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+sultanChef(160,196,1.05)+`<rect x="230" y="200" width="130" height="14" rx="6" fill="#8a5a24"/><rect x="240" y="214" width="10" height="24" fill="#8a5a24"/><rect x="340" y="214" width="10" height="24" fill="#8a5a24"/>`+doughA3(295,196,1)+`<g transform="translate(250 170)"><circle cx="0" cy="0" r="8" fill="#e2701d"/><circle cx="18" cy="4" r="8" fill="#f2d230"/><circle cx="36" cy="0" r="8" fill="#e2483d"/></g>`, '#f7ecd2', '#f3e6c8', 'pz_chef'); },
pz_dough(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+sultanChef(160,196,1.05,{who:'lion'})+doughA3(290,210,1.3)+`<g font-size="16" fill="#8A5A24" font-weight="bold"><text x="230" y="90">دعك دعك دعك!</text></g>`+rabbit(350,232,.8), '#f7ecd2', '#f3e6c8', 'pz_dough'); },
pz_carrot(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+sultanChef(150,196,1)+rabbit(280,216,.95,{who:'rabbit'})+pizzaA3(230,236,1)+`<g transform="translate(250 220)"><path d="M0 0 q-3 -14 -9 -18 M0 0 q0 -16 4 -21 M0 0 q5 -13 12 -16" stroke="#58B368" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-4 2 q4 -3 8 0 l-2 13 a3 3 0 0 1 -6 0z" fill="#F08A2E"/></g>`, '#f7ecd2', '#f3e6c8', 'pz_carrot'); },
pz_cheese(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+sultanChef(140,196,1)+memoCat(250,224,.95,{who:'memo'})+mouse(320,236,.85,{who:'mouse'})+pizzaA3(200,242,.9)+`<g transform="translate(200 220)"><circle cx="-8" cy="0" r="5" fill="#ffd34d"/><circle cx="8" cy="-4" r="5" fill="#ffe9a8"/><circle cx="0" cy="6" r="4" fill="#ffd34d"/></g>`, '#f7ecd2', '#f3e6c8', 'pz_cheese'); },
pz_oven(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+ovenA3(200,190,1.1)+pizzaA3(200,166,.8)+sultanChef(110,206,.9)+rabbit(300,228,.85)+memoCat(345,234,.8)+`<path d="M150 130 q6 -10 0 -18 M250 130 q-6 -10 0 -18" stroke="#c9a86a" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#f7ecd2', '#f3e6c8', 'pz_oven'); },
pz_ready(){ return scene(`<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/>`+ovenA3(200,190,1.1)+pizzaA3(280,236,1.1)+sultanChef(120,200,1,{who:'lion'})+rabbit(330,230,.85)+`<g font-size="17" fill="#c0392b" font-weight="bold"><text x="240" y="90">دينج!</text></g>`+sparks([[280,200,3,'#ffd34d']]), '#f7ecd2', '#f3e6c8', 'pz_ready'); },
pz_share(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+sultanChef(130,206,1)+rabbit(220,228,.9)+memoCat(280,234,.88)+mouse(330,240,.8)+kid(360,216,.8,{who:'zain'})+pizzaA3(200,252,1)+`<g font-size="16" fill="#8A5A24" font-weight="bold"><text x="120" y="90">مممم حلوة!</text></g>`, '#aee3ff', '#e8f7ff', 'pz_share'); },
/* ---------- الأسد سلطان وتحدي الألوان (cl_) ---------- */
cl_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+rainbowA3(200,150,1)+lionSultan(140,206,1)+rabbit(250,228,.9)+memoCat(310,236,.85)+monkeyA3(350,232,.8)+butterfly(90,110,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'cl_cover'); },
cl_game(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+lionSultan(150,206,1.02,{who:'lion'})+rabbit(260,228,.9)+memoCat(315,236,.85)+monkeyA3(355,232,.8)+`<g font-size="16" fill="#5d7a4a" font-weight="bold"><text x="130" y="80">يلا نلعب لعبة الألوان!</text></g>`, '#aee3ff', '#e8f7ff', 'cl_game'); },
cl_red(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(80,120,.9)+rabbit(180,200,1.05,{who:'rabbit'})+`<g transform="translate(180 198)"><path d="M-14 -6 q14 -6 28 0 l0 8 q-14 6 -28 0z" fill="#e2483d"/></g>`+`<g transform="translate(300 190)"><path d="M0 -14 q4 -8 12 -8" stroke="#58b368" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="20" ry="19" fill="#e2483d"/><path d="M-10 -10 q5 -7 10 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6"/></g>`+`<circle cx="330" cy="240" r="8" fill="#e2483d"/>`, '#aee3ff', '#e8f7ff', 'cl_red'); },
cl_yellow(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+palm(80,240,.6)+memoCat(180,220,.95,{who:'memo'})+`<g transform="translate(180 222)"><path d="M-14 -6 q14 -6 28 0 l0 8 q-14 6 -28 0z" fill="#f2d230"/></g>`+`<g transform="translate(300 200)"><path d="M-14 -12 q-8 20 8 28 q14 5 20 -8 q-10 2 -18 -5 q-8 -8 -2 -18z" fill="#ffd34d" stroke="#d9a41c" stroke-width="2"/></g>`+butterfly(120,110,'#f2d230',.9), '#aee3ff', '#e8f7ff', 'cl_yellow'); },
cl_green(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(200,120,1.1)+monkeyA3(180,200,1.02,{who:'monkey'})+`<g transform="translate(180 198)"><path d="M-14 -6 q14 -6 28 0 l0 8 q-14 6 -28 0z" fill="#58b368"/></g>`+leafP(300,150,1.4)+leafP(330,180,1.1,'#7fbf5f')+`<g transform="translate(300 200)"><path d="M0 0 q-14 -10 -26 -2 q10 14 26 2Z" fill="#58b368"/></g>`, '#aee3ff', '#e8f7ff', 'cl_green'); },
cl_purple(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+elephantA3(180,200,1.05,{who:'elephant'})+`<g transform="translate(180 210)"><path d="M-16 -6 q16 -6 32 0 l0 8 q-16 6 -32 0z" fill="#9b7ede"/></g>`+`<g transform="translate(310 200)"><circle cx="-8" cy="-8" r="7" fill="#9b7ede"/><circle cx="8" cy="-8" r="7" fill="#9b7ede"/><circle cx="0" cy="2" r="7" fill="#8a6fd0"/><circle cx="-8" cy="12" r="7" fill="#9b7ede"/><circle cx="8" cy="12" r="7" fill="#9b7ede"/><path d="M0 -16 q2 -8 10 -10" stroke="#58b368" stroke-width="3" fill="none"/></g>`, '#aee3ff', '#e8f7ff', 'cl_purple'); },
cl_blue(){ return scene(sun(52,44,26)+cloud(300,40,.85)+cloud(120,60,.7)+hills('#BEE8C9','#8FD0A0')+lionSultan(180,206,1.05,{who:'lion'})+`<g transform="translate(180 214)"><path d="M-16 -6 q16 -6 32 0 l0 8 q-16 6 -32 0z" fill="#4fb3e8"/></g>`+`<path d="M260 80 q20 -14 44 -4 q-20 12 -44 4Z" fill="#7ec3ee" opacity=".8"/>`+bird(320,90,1.1), '#aee3ff', '#e8f7ff', 'cl_blue'); },
cl_rainbow(){ return scene(sun(52,44,26)+cloud(320,40,.8)+hills('#BEE8C9','#8FD0A0')+rainbowA3(200,170,1.15)+lionSultan(120,216,1)+rabbit(210,232,.88)+memoCat(270,238,.85)+monkeyA3(320,234,.8)+elephantA3(360,224,.6)+musicNote(90,110,1)+musicNote(330,100,1), '#aee3ff', '#e8f7ff', 'cl_rainbow'); },
/* ---------- العصفورة الصغيرة والحيوانات المغرورة (pa_) ---------- */
pa_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(200,110,1.15)+nestB(196,140,1.15)+birdA3(196,112,1)+camelA3(90,220,.8)+peacockA3(320,210,.85)+monkeyA3(350,240,.75)+lionSultan(140,220,.85), '#aee3ff', '#e8f7ff', 'pa_cover'); },
pa_nest(){ return scene(cloud(80,50,.9)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(200,110,1.15)+nestB(196,140,1.15)+birdA3(196,240,1,{expr:'sad'})+`<g class="anim-cloud"><path d="M60 90 q10 -8 20 0 M300 70 q10 -8 20 0" stroke="#5b7a99" stroke-width="3" fill="none" stroke-linecap="round"/></g>`+leafP(120,180,.9)+leafP(300,200,.7,'#a9d18a'), '#cfe4f7', '#e8f7ff', 'pa_nest'); },
pa_camel(){ return scene(sun(52,44,26)+hills('#e8d9a0','#d9bd7f')+bigTree(200,110,1.1)+nestB(196,140,1)+birdA3(120,236,.95,{who:'bird',expr:'sad'})+camelA3(260,210,1,{who:'camel'})+`<path class="anim-tear" d="M112 228 q-3 8 0 12 q3 -4 0 -12" fill="#7ec3ee"/>`, '#ffe3a1', '#fdf3d3', 'pa_camel'); },
pa_peacock(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(120,110,1)+peacockA3(220,200,1.05,{who:'peacock'})+birdA3(110,238,.95,{who:'bird',expr:'sad'})+sparks([[300,140,2.6,'#9b7ede']]), '#aee3ff', '#e8f7ff', 'pa_peacock'); },
pa_monkey(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(200,110,1.15)+monkeyA3(240,200,1.02,{who:'monkey'})+birdA3(120,238,.95,{who:'bird',expr:'sad'})+`<g transform="translate(300 150)"><circle cx="0" cy="0" r="10" fill="#e2483d"/><circle cx="20" cy="8" r="9" fill="#f2a41c"/><circle cx="-18" cy="10" r="8" fill="#4fb3e8"/></g>`, '#aee3ff', '#e8f7ff', 'pa_monkey'); },
pa_lion(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(200,110,1.15)+nestB(196,140,1.15)+lionSultan(150,214,1.05,{who:'lion'})+birdA3(250,120,.9)+`<path d="M180 180 q20 -14 40 -4" stroke="#8a5a24" stroke-width="3.4" fill="none" stroke-linecap="round"/>`, '#aee3ff', '#e8f7ff', 'pa_lion'); },
pa_meeting(){ return scene(sun(52,44,26)+cloud(200,36,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(200,110,1.1)+lionSultan(150,206,1.05,{who:'lion'})+camelA3(250,220,.8,{expr:'sad'})+peacockA3(320,214,.8,{expr:'sad'})+monkeyA3(360,232,.72,{expr:'sad'})+birdA3(100,120,.85), '#aee3ff', '#e8f7ff', 'pa_meeting'); },
pa_sorry(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(200,110,1.15)+nestB(196,140,1.2)+birdA3(196,112,1)+camelA3(90,224,.78)+peacockA3(320,214,.8)+monkeyA3(355,238,.72)+`<g transform="translate(140 220)"><path d="M0 0 q-8 -10 0 -18 M0 0 q8 -10 0 -18" stroke="#58b368" stroke-width="3" fill="none"/></g>`+sparks([[260,120,2.6,'#ffd34d']]), '#aee3ff', '#e8f7ff', 'pa_sorry'); },
pa_song(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(200,110,1.15)+nestB(196,140,1.15)+birdA3(196,110,1.05)+lionSultan(110,224,.9)+camelA3(200,232,.75)+peacockA3(290,218,.8)+monkeyA3(345,238,.72)+musicNote(120,90,1)+musicNote(280,80,1)+musicNote(340,120,1), '#aee3ff', '#e8f7ff', 'pa_song'); },
};
Object.assign(ART, ART90_A3);


/* ================= A5 PRODUCTION CHARACTERS + SCENES =================
   Section A5 of the 90 stories (g023, g024, g025, g026, g027, g028, g063,
   g064, g074, g079). 97 art ids: 90 page scenes + 7 beat scenes.
   Owner's rule (2026-11-28): animals keep REAL anatomy/proportions inside the
   warm style — no chibi distortion. Bodies are side-profile with a turned
   head so mouths (data-mouth) stay readable for talk ranges. Mouths move
   ONLY inside spoken words: every talking character carries a
   <g class="mouthG" data-mouth="<who>"> (via mouthP or a beak group) whose
   <who> matches the page.talk ranges in story.json.
   Song pages: main characters are wrapped in a5bounce() — an anim-bob whose
   duration is .6s, i.e. one bounce every 2 melody beats (.30s beat from the
   generated pentatonic song in the player).
   REUSED from the player: scene, sun, cloud, moon, hills, sparks, musicNote,
   butterfly, smallBird, bigTree, palm, waveBand, star5, crystal, leafP,
   eyeP, browsP, mouthP, kid, fox, hen, chick, memoCat, dog, man, woman,
   owl, sheep, fishC, sleeper, zumurrud, qatra. */

/* ---- small helpers (A5-local, no name collisions with other sections) ---- */
function a5bounce(inner){ return `<g class="anim-bob" style="animation-duration:.6s">${inner}</g>`; }
function cheeseA5(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-22 10 L22 10 L14 -12 L-14 -12Z" fill="#f2c63c" stroke="#d9a83c" stroke-width="2"/>
  <path d="M-22 10 L22 10 L14 -12 L-14 -12Z" fill="none" stroke="#e8b93a" stroke-width="1"/>
  <circle cx="-8" cy="0" r="3.4" fill="#d9a83c"/><circle cx="6" cy="-4" r="2.6" fill="#d9a83c"/><circle cx="10" cy="4" r="2.2" fill="#d9a83c"/>
  <path d="M-22 10 L-14 -12" stroke="#fff" stroke-width="2" opacity=".5"/></g>`; }
function flowerA5(x,y,s,c){ c=c||'#ef7d9b'; return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 6 v14" stroke="#4e9b47" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M0 14 q-8 -2 -10 -8 q8 -2 10 2Z" fill="#5da352"/>
  ${[0,60,120,180,240,300].map(a=>{ const r=a*Math.PI/180; return `<circle cx="${Math.cos(r)*7}" cy="${-Math.sin(r)*7}" r="4.6" fill="${c}"/>`; }).join('')}
  <circle cx="0" cy="0" r="4" fill="#f2c63c"/></g>`; }
function wheatA5(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 0 v-34" stroke="#c98a3a" stroke-width="2.6" stroke-linecap="round"/>
  ${[-30,-22,-14,-6].map((yy,i)=>`<path d="M0 ${yy} q${i%2?7:-7} -4 ${i%2?10:-10} 2 q${i%2?-7:7} 6 ${i%2?-10:10} -2Z" fill="#e8c96a"/>`).join('')}
  <ellipse cx="0" cy="-38" rx="3.4" ry="7" fill="#e8c96a"/></g>`; }
function breadA5(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="0" rx="26" ry="13" fill="#d99e4a"/>
  <ellipse cx="0" cy="-3" rx="24" ry="11" fill="#e8b96a"/>
  <path d="M-12 -8 q3 -4 6 0 M-2 -10 q3 -4 6 0 M8 -8 q3 -4 6 0" stroke="#b5762e" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`; }
function stickA5(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-70" y="-4" width="140" height="8" rx="4" fill="#a5712e"/>
  <rect x="-70" y="-4" width="140" height="3" rx="1.5" fill="#c49a5c"/></g>`; }
function toyCarA5(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-34 6 q-4 -14 8 -16 l6 -12 q2 -6 10 -6 l14 0 q8 0 10 6 l6 12 q12 2 8 16Z" fill="#e2483d"/>
  <path d="M-24 -8 l4 -10 l22 0 l4 10Z" fill="#bde6ff"/>
  <circle cx="-18" cy="8" r="9" fill="#33241a"/><circle cx="-18" cy="8" r="3.6" fill="#d9d9d9"/>
  <circle cx="18" cy="8" r="9" fill="#33241a"/><circle cx="18" cy="8" r="3.6" fill="#d9d9d9"/>
  <circle cx="-28" cy="-2" r="3" fill="#ffd34d"/><circle cx="28" cy="-2" r="3" fill="#ffd34d"/></g>`; }
/* a plain room interior: warm wall + wooden floor */
function roomA5(wall,floor){ return `<rect width="400" height="300" fill="${wall||'#f7e3c2'}"/><rect y="238" width="400" height="62" fill="${floor||'#d9b98a'}"/>
  <rect x="30" y="60" width="52" height="64" rx="6" fill="#bde6ff" stroke="#fff" stroke-width="4"/><path d="M30 92 h52 M56 60 v64" stroke="#fff" stroke-width="3"/>
  <circle cx="330" cy="70" r="26" fill="#ffd34d"/><circle cx="330" cy="70" r="18" fill="#ffcf4d"/>`; }
function tableA5(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-62" y="-8" width="124" height="10" rx="4" fill="#b98a54"/>
  <rect x="-56" y="2" width="8" height="34" fill="#8a5a24"/><rect x="48" y="2" width="8" height="34" fill="#8a5a24"/></g>`; }
function paintBoxA5(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-26" y="-8" width="52" height="16" rx="3" fill="#fff" stroke="#c9a86a" stroke-width="2"/>
  ${['#e2483d','#f2c63c','#3f8fbf','#58b368','#ef7d9b'].map((c,i)=>`<rect x="${-22+i*10}" y="-5" width="8" height="10" rx="1.5" fill="${c}"/>`).join('')}</g>`; }
function drawingA5(x,y,s,o){ o=o||{}; return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-34" y="-26" width="68" height="52" rx="3" fill="#fff" stroke="#d9cfbc" stroke-width="2"/>
  <circle cx="-18" cy="-14" r="7" fill="#ffd34d"/>
  <path d="M-30 14 q6 -14 12 -16 q4 10 10 12 q6 -8 12 -2 q4 6 2 12Z" fill="#5da352"/>
  <circle cx="18" cy="-8" r="4.6" fill="#ef7d9b"/><circle cx="8" cy="-12" r="4" fill="#9a6fd0"/>
  ${o.stained?`<path d="M-20 -20 q14 10 8 26 q-4 12 4 20" stroke="#e2483d" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><path d="M6 -18 q-10 12 2 22 q8 8 2 20" stroke="#3f8fbf" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/><path d="M-8 2 q12 4 16 12" stroke="#58b368" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`:''}</g>`; }

/* ---- الغراب (the crow): glossy black, strong pointed beak, long tail.
   Side profile, head turned so the beak/mouth reads. Real crow proportions. ---- */
function crow(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const black='#2b2b33', sheen='#3d3d4d', beak='#4a4a55';
  const cheese=o.cheese?`<g transform="translate(-26 4) rotate(8)">${cheeseA5(0,0,.42)}</g>`:'';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <g class="anim-wag" style="animation-duration:2.2s"><path d="M22 -2 q26 2 34 16 q-14 6 -30 -2 q-8 -6 -6 -12Z" fill="${black}"/><path d="M24 0 q22 2 28 12" stroke="${sheen}" stroke-width="3" fill="none"/></g>
   <path d="M-12 16 l-2 9 M8 16 l2 9" stroke="#1d1d24" stroke-width="3" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="0" rx="27" ry="16" fill="${black}"/><ellipse cx="-2" cy="-6" rx="18" ry="9" fill="${sheen}" opacity=".8"/></g>
   <g class="anim-flap" style="animation-duration:3.4s"><path d="M-6 -4 q-16 -12 -26 -6 q8 14 24 14 q6 -2 2 -8Z" fill="${sheen}"/></g>
   <g transform="translate(-22 -10)">
     <circle cx="0" cy="0" r="12.5" fill="${black}"/>
     <path d="M-10 -8 q-4 -4 0 -8 q6 2 6 8Z" fill="${sheen}"/>
     <path d="M-11 0 l-13 3 l13 4Z" fill="${beak}"/>
     <g class="mouthG" data-mouth="crow"><path d="M-11 4 l-12 2 l12 3Z" fill="#5b5b6b"/></g>
     ${cheese}
     ${eyeP(-3,-3,2.6,expr)}
     ${browsP(0,-10,5,expr,'#5b5b6b')}
   </g></g>`;
}
/* ---- السندباد (Sinbad the sailor): white turban, striped sailor shirt, red sash ---- */
function sinbad(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const skin='#e8b57e', shirt='#f7f3e8', stripe='#2e6f9e';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <path d="M-9 54 l-2 14 M9 54 l2 14" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-16 8 Q-24 22 -21 34 M16 8 Q24 22 21 34" stroke="${shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>
   <path d="M-16 6 Q-18 32 -15 56 L15 56 Q18 32 16 6 Q0 -2 -16 6Z" fill="${shirt}"/>
   <path d="M-15 18 h30 M-15 28 h30 M-15 38 h30" stroke="${stripe}" stroke-width="3" fill="none"/>
   <rect x="-16" y="46" width="32" height="7" rx="3" fill="#c0392b"/>
   <g class="anim-look"><circle cx="0" cy="-12" r="15.5" fill="${skin}"/>
   <path d="M-15 -12 a15 15 0 0 1 30 0 l0 4 q-15 7 -30 0Z" fill="#fff7dd"/>
   <path d="M-15 -16 q4 -10 15 -10 q11 0 15 10 q-8 -5 -15 -5 q-7 0 -15 5Z" fill="#fff7dd"/>
   <circle cx="0" cy="-26" r="3.4" fill="#e2483d"/>
   <path d="M-6 -2 q6 4 12 0 q-2 8 -6 8 q-4 0 -6 -8Z" fill="#6b4226"/>
   ${browsP(0,-18,6.4,expr,'#5b4632')}
   ${eyeP(-6,-12,2.9,expr)} ${eyeP(6,-12,2.9,expr,.5)}
   ${mouthP('sinbad',0,-2.6,expr,5)}</g></g>`;
}
/* ---- المركب الشراعي (sailboat) ---- */
function shipA5(x,y,s,o){
  o=o||{}; const tilt=o.tilt||0;
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})">
   <path d="M-58 0 Q0 14 58 0 L44 22 Q0 34 -44 22Z" fill="#8a5a24"/>
   <path d="M-58 0 Q0 14 58 0" stroke="#6e4517" stroke-width="4" fill="none"/>
   <path d="M-40 8 Q0 20 40 8" stroke="#6e4517" stroke-width="2.6" fill="none" opacity=".6"/>
   <line x1="0" y1="0" x2="0" y2="-72" stroke="#6e4517" stroke-width="4.4"/>
   <g class="anim-sway"><path d="M0 -70 L0 -14 L38 -14Z" fill="#fff7dd"/><path d="M0 -70 L0 -14 L38 -14Z" fill="none" stroke="#e8dcc0" stroke-width="2"/>
   <path d="M0 -64 L0 -20 L-26 -20Z" fill="#fdf3d3"/></g>
   <path d="M0 -72 L22 -66 L0 -60Z" fill="#e2483d"/></g>`;
}
/* ---- الحوت النايم (the sleeping whale as an island) ---- */
function whaleA5(x,y,s,o){
  o=o||{}; const move=!!o.move;
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <g class="${move?'anim-bob':''}" style="animation-duration:1.8s">
   <path d="M-120 0 Q-110 -52 -40 -58 Q30 -62 90 -34 Q130 -14 128 0Z" fill="#5b7a99"/>
   <path d="M-120 0 Q-110 -52 -40 -58 Q30 -62 90 -34 Q130 -14 128 0Z" fill="none" stroke="#4a6a88" stroke-width="3"/>
   <path d="M-60 -44 q30 -8 60 0 q-30 8 -60 0Z" fill="#6e8ca6" opacity=".7"/>
   <ellipse cx="96" cy="-18" rx="12" ry="7" fill="#4a6a88"/>
   <g class="anim-blink"><path d="M84 -26 q6 4 12 0" stroke="#2e4a6b" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
   <path d="M-8 -58 q-2 -12 4 -18 M6 -58 q2 -12 8 -16" stroke="#bde6ff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
   <circle cx="-8" cy="-80" r="3" fill="#bde6ff" opacity=".7"/><circle cx="16" cy="-78" r="2.4" fill="#bde6ff" opacity=".7"/>
   </g>
   <path d="M-120 0 Q0 10 128 0 L128 14 Q0 24 -120 14Z" fill="#3f8fbf" opacity=".55"/></g>`;
}
/* ---- الطير العملاق (the roc): huge brown bird, wide wings, strong beak ---- */
function rocBird(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <g class="anim-flap" style="animation-duration:1.6s"><path d="M-6 -6 q-52 -34 -88 -18 q30 22 82 26 q10 -2 6 -8Z" fill="#8a5a24"/></g>
   <g class="anim-flap" style="animation-duration:1.6s;animation-delay:.3s"><path d="M6 -6 q52 -34 88 -18 q-30 22 -82 26 q-10 -2 -6 -8Z" fill="#7a4c1c"/></g>
   <path d="M-14 14 q-6 16 4 26 q10 -6 8 -22Z" fill="#8a5a24"/>
   <g class="anim-breath"><ellipse cx="0" cy="0" rx="34" ry="19" fill="#a5712e"/></g>
   <g transform="translate(-30 -8)">
     <circle cx="0" cy="0" r="14" fill="#a5712e"/>
     <path d="M-12 -2 l-16 4 l16 6Z" fill="#e8c96a"/>
     <path d="M-12 3 l-14 2 l14 4Z" fill="#c98a3a"/>
     ${eyeP(-3,-4,3,expr)}
     ${browsP(0,-11,5.5,expr,'#5b3a1a')}
   </g>
   <path d="M-8 18 l-3 12 M8 18 l3 12" stroke="#e8c96a" stroke-width="4" stroke-linecap="round"/></g>`;
}
/* ---- البيضة الضخمة (the giant egg) ---- */
function eggBigA5(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 -34 C 18 -16 26 2 26 14 a26 22 0 1 1 -52 0 C -26 2 -18 -16 0 -34Z" fill="#fdf3d3" stroke="#e8dcc0" stroke-width="2.4"/>
  <circle cx="-10" cy="4" r="3.4" fill="#d9c8a8"/><circle cx="8" cy="-6" r="2.6" fill="#d9c8a8"/><circle cx="4" cy="14" r="3" fill="#d9c8a8"/><circle cx="-14" cy="16" r="2.2" fill="#d9c8a8"/></g>`; }
function pearlA5(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <circle class="anim-glow" cx="0" cy="0" r="14" fill="#fff" opacity=".4"/>
  <circle cx="0" cy="0" r="9" fill="#f4f9fd" stroke="#cfd8dc" stroke-width="1.6"/>
  <circle cx="-3" cy="-3" r="2.6" fill="#fff"/></g>`; }

/* ---- الأمير السعيد (the Happy Prince statue): gold-leaf statue on a pedestal.
   o.grey=true -> the gold leaf is gone, plain grey stone (hp_grey / late scenes). ---- */
function princeStatue(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', grey=!!o.grey;
  const gold=grey?'#9aa0a8': '#d9a83c', goldD=grey?'#7d838c':'#b5892e', leaf=grey?'#8b9096':'#f2c63c';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-34" y="52" width="68" height="14" rx="3" fill="#8a7a68"/>
   <rect x="-26" y="40" width="52" height="12" rx="3" fill="#a89a86"/>
   <path d="M-13 40 L13 40 L20 -8 L-20 -8Z" fill="${gold}"/>
   <path d="M-20 -8 L20 -8 L16 -22 L-16 -22Z" fill="${goldD}"/>
   <path d="M-16 -22 L-14 -34 L14 -34 L16 -22Z" fill="${gold}"/>
   ${grey?'':`<path d="M-16 -20 L16 -20 M-18 -12 L18 -12 M-18 -4 L18 -4" stroke="${leaf}" stroke-width="2" fill="none" opacity=".7"/>`}
   <g transform="translate(0 -48)">
     <circle cx="0" cy="0" r="15" fill="${gold}"/>
     <path d="M-15 -4 a15 15 0 0 1 30 0 l0 -2 q-15 -8 -30 0Z" fill="${leaf}"/>
     <circle cx="0" cy="-15" r="3.4" fill="#e2483d"/>
     ${grey?`<circle cx="-6" cy="-2" r="2.6" fill="#5b6672"/><circle cx="6" cy="-2" r="2.6" fill="#5b6672"/>`:`${eyeP(-6,-2,2.8,expr)}${eyeP(6,-2,2.8,expr,.5)}`}
     ${browsP(0,-9,5.6,expr,'#8a6a20')}
     ${mouthP('prince',0,7.6,expr,4.6)}
     ${expr==='sad'?`<path class="anim-tear" d="M-9 4 q-2.6 4 0 7 q2.6 -3 0 -7Z" fill="#7ec3ee"/><path class="anim-tear" style="animation-delay:.9s" d="M9 4 q-2.6 4 0 7 q2.6 -3 0 -7Z" fill="#7ec3ee"/>`:''}
   </g>
   <g transform="translate(16 -6) rotate(18)"><rect x="-2.4" y="-30" width="4.8" height="34" rx="2" fill="#8a8f98"/><circle cx="0" cy="-32" r="5" fill="${grey?'#8a8f98':'#e2483d'}"/></g>
   ${grey?'':`<path d="M-12 36 q-6 -4 -4 -10 q6 -2 8 4Z" fill="${leaf}" opacity=".8"/>`}</g>`;
}
/* ---- طائر السنونو (the swallow): steel-blue back, cream belly, forked tail.
   Real swallow proportions — long pointed wings, small beak. ---- */
function swallow(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, fly=!!o.fly;
  const blue='#2e4a6b', blueD='#243a55', cream='#f7f0e0';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   ${fly?`<g class="anim-flutter"><g class="anim-flap" style="animation-duration:.8s"><path d="M-2 -4 q-24 -18 -40 -10 q16 14 36 16 q6 -1 4 -6Z" fill="${blue}"/></g><g class="anim-flap" style="animation-duration:.8s;animation-delay:.15s"><path d="M2 -4 q24 -18 40 -10 q-16 14 -36 16 q-6 -1 -4 -6Z" fill="${blueD}"/></g></g>`
   :`<g class="anim-flap" style="animation-duration:2.6s"><path d="M-2 -4 q-18 -8 -28 -2 q10 10 26 10 q4 -2 2 -8Z" fill="${blue}"/></g>`}
   <g class="anim-wag" style="animation-duration:1.8s"><path d="M14 2 q14 2 18 12 q-4 6 -8 2 q-2 8 -8 8 q-2 -10 -4 -18Z" fill="${blueD}"/></g>
   <path d="M-4 10 l-1 6 M4 10 l1 6" stroke="#8a5a24" stroke-width="1.8" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="0" rx="15" ry="10" fill="${blue}"/><ellipse cx="2" cy="4" rx="10" ry="6" fill="${cream}"/></g>
   <g transform="translate(-12 -4)">
     <circle cx="0" cy="0" r="8" fill="${blue}"/>
     <path d="M-7 -1 l-7 2 l7 3Z" fill="#e2701d"/>
     <g class="mouthG" data-mouth="swallow"><path d="M-7 2 l-6 1.6 l6 1.8Z" fill="#c2520a"/></g>
     <path d="M-2 -6 q3 -3 6 0" stroke="#e2483d" stroke-width="1.6" fill="none"/>
     ${eyeP(-1,-1,1.9,expr)}
   </g></g>`;
}
/* ---- عم جمال النجّار (Geppetto): grey hair + big grey beard, brown apron ---- */
function geppetto(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const skin='#eec39a', apron='#8a5a24', shirt='#7a9fc9';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <path d="M-9 54 l-2 14 M9 54 l2 14" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-16 8 Q-24 22 -21 34 M16 8 Q24 22 21 34" stroke="${shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>
   <path d="M-16 6 Q-18 32 -15 56 L15 56 Q18 32 16 6 Q0 -2 -16 6Z" fill="${apron}"/>
   <path d="M-10 10 h20 l-2 34 h-16Z" fill="#a5712e" opacity=".6"/>
   <g class="anim-look"><circle cx="0" cy="-12" r="15.5" fill="${skin}"/>
   <path d="M-15 -12 a15 15 0 0 1 30 0 l0 2 q-15 6 -30 0Z" fill="#e8e2d6"/>
   <path d="M-14 -18 q4 -8 14 -8 q10 0 14 8 q-7 -4 -14 -4 q-7 0 -14 4Z" fill="#e8e2d6"/>
   <path d="M-10 0 q10 6 20 0 q-2 14 -10 14 q-8 0 -10 -14Z" fill="#e8e2d6"/>
   <path d="M-10 0 q10 6 20 0" stroke="#d9d2c2" stroke-width="1.6" fill="none"/>
   ${browsP(0,-18,6.4,expr,'#8a8a8a')}
   ${eyeP(-6,-12,2.9,expr)} ${eyeP(6,-12,2.9,expr,.5)}
   ${mouthP('geppetto',0,6.4,expr,5)}</g></g>`;
}
/* ---- بينوكيو (Pinocchio): wooden puppet boy, jointed limbs, pointed hat.
   o.nose scales the nose (1 = normal, 2.4 = the long lying nose). ---- */
function pinocchio(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, nose=o.nose||1;
  const wood='#e8b96a', woodD='#c98a3a', jacket='#3f8fbf';
  const noseLen=7*nose;
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <g class="anim-leg"><path d="M-7 40 l-2 12" stroke="${woodD}" stroke-width="5.4" stroke-linecap="round"/></g>
   <g class="anim-leg2"><path d="M7 40 l2 12" stroke="${woodD}" stroke-width="5.4" stroke-linecap="round"/></g>
   <path d="M-16 8 Q-24 20 -21 32 M16 8 Q24 20 21 32" stroke="${wood}" stroke-width="7" fill="none" stroke-linecap="round"/>
   <path d="M-14 4 Q-16 28 -13 44 L13 44 Q16 28 14 4 Q0 -2 -14 4Z" fill="${jacket}"/>
   <circle cx="0" cy="22" r="2.4" fill="#ffd34d"/><circle cx="0" cy="32" r="2.4" fill="#ffd34d"/>
   <g class="anim-look"><circle cx="0" cy="-12" r="14.5" fill="${wood}"/>
   <path d="M-14 -12 a14 14 0 0 1 28 0 l0 2 q-14 6 -28 0Z" fill="${woodD}" opacity=".5"/>
   <path d="M-14 -16 q2 -16 14 -16 q12 0 14 16 q-7 -6 -14 -6 q-7 0 -14 6Z" fill="#5da352"/>
   <path d="M12 -30 q6 -4 10 0 q-4 3 -10 0Z" fill="#e2483d"/>
   <path d="M0 -12 L${noseLen} -10 L0 -7Z" fill="${woodD}"/>
   ${browsP(0,-19,6,expr,'#8a5a24')}
   ${eyeP(-5.6,-12,2.8,expr)} ${eyeP(5.6,-12,2.8,expr,.5)}
   <circle cx="-9.6" cy="-6" r="2.6" fill="#f5a08c" opacity=".7"/><circle cx="9.6" cy="-6" r="2.6" fill="#f5a08c" opacity=".7"/>
   ${mouthP('pinocchio',0,-2.6,expr,4.8)}</g></g>`;
}
/* ---- السلحفاة (the turtle): domed olive shell with scutes, four sturdy legs.
   Real pond-turtle proportions, head out front. ---- */
function turtle(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const shell='#6e8a4a', shellD='#556b38', skin='#8a9a5b';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <path d="M-16 14 l-3 8 M14 14 l3 8" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
   <path d="M-24 12 l-4 8 M24 12 l4 8" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
   <g class="anim-wag" style="animation-duration:2.6s"><path d="M30 2 q12 2 14 8 q-8 4 -14 -2Z" fill="${skin}"/></g>
   <g class="anim-breath"><path d="M-34 14 Q-36 -12 0 -16 Q36 -12 34 14 Q0 20 -34 14Z" fill="${shell}"/>
   <path d="M-20 -12 Q-18 2 -20 12 M0 -15 v28 M20 -12 Q18 2 20 12" stroke="${shellD}" stroke-width="2.4" fill="none"/>
   <path d="M-30 2 Q0 -6 30 2" stroke="${shellD}" stroke-width="2.4" fill="none"/></g>
   <g transform="translate(-36 -4)">
     <ellipse cx="0" cy="0" rx="12" ry="9" fill="${skin}"/>
     <path d="M-10 2 q-6 2 -8 6 q6 2 8 -2Z" fill="${skin}"/>
     ${eyeP(-3,-3,2.6,expr)}
     ${browsP(0,-8,4.6,expr,'#5b6b38')}
     ${mouthP('turtle',-6,4.4,expr,4)}
   </g></g>`;
}
/* ---- البطة (the duck): realistic duck — white-brown body, orange beak/feet. ---- */
function duck(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const body='#f7f0e0', wing='#c9a86a', beak='#e2701d';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <path d="M-8 16 l-2 8 M8 16 l2 8" stroke="${beak}" stroke-width="3.4" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="0" rx="26" ry="15" fill="${body}"/></g>
   <g class="anim-flap" style="animation-duration:2.8s"><path d="M-4 -2 q-16 -8 -24 -2 q8 12 22 10 q6 -2 2 -8Z" fill="${wing}"/></g>
   <path d="M22 0 q10 2 12 10 q-6 6 -12 0Z" fill="${wing}"/>
   <g transform="translate(-24 -8)">
     <circle cx="0" cy="0" r="11" fill="${body}"/>
     <path d="M-9 -1 l-11 2.4 l11 3Z" fill="${beak}"/>
     <g class="mouthG" data-mouth="duck"><path d="M-9 3 l-10 1.8 l10 2.4Z" fill="#c2520a"/></g>
     ${eyeP(-2,-2,2.4,expr)}
     ${browsP(0,-8,4.4,expr,'#8a6a4a')}
   </g></g>`;
}
/* ---- دينا (Dina, Salma's friend): purple dress, dark curls + yellow ribbon.
   Front-facing kid like kid(), her own locked look. ---- */
function dina(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const skin='#f2c894', skinD='#d99e63', hair='#3a2617', dress='#9a6fd0';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-17 12 Q-25 22 -22 34 M17 12 Q25 22 22 34" stroke="${dress}" stroke-width="8" fill="none" stroke-linecap="round"/>
   <path d="M-16 6 Q-18 34 -15 54 L15 54 Q18 34 16 6 Q0 -2 -16 6Z" fill="${dress}"/>
   <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
   <circle cx="-11" cy="-24" r="7" fill="${hair}"/><circle cx="0" cy="-27" r="8" fill="${hair}"/><circle cx="11" cy="-24" r="7" fill="${hair}"/>
   <path d="M6 -29 q7 -5 11 0 q-5 4 -11 0Z" fill="#ffd34d"/>
   ${browsP(0,-19,6.4,expr,'#5b4632')}
   ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
   <path d="M0 -9.6 q2 2.4 0 4.6" stroke="${skinD}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
   <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
   ${mouthP('dina',0,-3.4,expr,5)}</g></g>`;
}
/* ---- ماما (Mama): kind mother, teal dress + cream headscarf, front-facing. ---- */
function mama(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const skin='#eec39a', dress='#2e8a80', scarf='#f3e2b8';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <path d="M-19 8 Q-25 44 -27 76 L27 76 Q25 44 19 8 Q0 0 -19 8Z" fill="${dress}"/>
   <path d="M-18 22 Q-28 36 -24 50 M18 22 Q28 36 24 50" stroke="${dress}" stroke-width="8.6" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-12" r="16" fill="${skin}"/>
   <path d="M-16.6 -13 a16.6 16.6 0 0 1 33.2 0 l2.4 20 q-19 8 -38 0Z" fill="${scarf}"/>
   <circle cx="0" cy="-12" r="13.4" fill="${skin}"/>
   ${browsP(0,-18,6.6,expr,'#6e5a44')}
   ${eyeP(-6.2,-12,3,expr)} ${eyeP(6.2,-12,3,expr,.5)}
   <circle cx="-11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/><circle cx="11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/>
   ${mouthP('mama',0,-2.6,expr==='calm'?'happy':expr,5.2)}</g></g>`;
}

const ART90_A5={
/* ---------- الغراب والثعلب والجبنة (cx_) ---------- */
cx_cover(){ return scene(sun(52,44,26)+cloud(300,40,.8)+hills('#BEE8C9','#8FD0A0')+bigTree(120,90,1.05)+`<path d="M84 150 h120" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>`+crow(150,124,1.05,{cheese:true})+fox(286,216,1,{who:'fox',expr:'happy'})+butterfly(330,110,'#ef7d9b',.9)+cheeseA5(210,252,.8), '#aee3ff', '#e8f7ff', 'cx_cover'); },
cx_tree(){ return scene(sun(340,44,26)+cloud(80,40,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(280,88,1.05)+`<path d="M244 148 h110" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>`+`<g class="anim-flutter" style="animation-duration:5s">${crow(120,120,1,{cheese:true})}</g>`+leafP(200,220,.8)+sparks([[180,90,2.4]]), '#aee3ff', '#e8f7ff', 'cx_tree'); },
cx_perch(){ return scene(sun(60,44,26)+cloud(310,42,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(200,88,1.1)+`<path d="M158 150 h120" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>`+crow(218,124,1.1,{cheese:true,expr:'happy'})+`<path d="M120 260 q30 -8 60 0 M280 266 q30 -8 60 0" stroke="#a9d18a" stroke-width="4" fill="none"/>`, '#aee3ff', '#e8f7ff', 'cx_perch'); },
cx_fox(){ return scene(sun(340,44,26)+cloud(80,40,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(200,88,1.05)+`<path d="M164 148 h104" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>`+crow(216,122,.95,{cheese:true})+fox(200,222,1.1,{who:'fox',expr:'surprised'})+`<path class="anim-tear" d="M232 232 q-3 8 0 12 q3 -4 0 -12" fill="#7ec3ee"/>`, '#aee3ff', '#e8f7ff', 'cx_fox'); },
cx_flatter(){ return scene(sun(60,44,26)+cloud(310,42,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(200,88,1.05)+`<path d="M164 148 h104" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>`+crow(216,122,1,{cheese:true,expr:'happy'})+fox(140,222,1,{who:'fox',expr:'laugh'})+`<path d="M168 190 q10 -12 22 -4 M172 200 q12 -8 20 0" stroke="#ef7d9b" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#ffe3a1', '#fdf3d3', 'cx_flatter'); },
cx_praise(){ return scene(sun(340,44,26)+cloud(80,40,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(200,88,1.05)+`<path d="M164 148 h104" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>`+crow(216,122,1.05,{cheese:true,expr:'laugh'})+fox(140,220,1,{who:'fox',expr:'happy'})+musicNote(96,120,1)+`<g class="anim-bob">${musicNote(300,110,.8,'#e2701d')}</g>`+sparks([[250,90,2.4,'#ffd34d']]), '#aee3ff', '#e8f7ff', 'cx_praise'); },
cx_sing(){ return scene(sun(60,44,26)+cloud(310,42,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(200,88,1.05)+`<path d="M164 148 h104" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>`+crow(216,122,1.05,{expr:'laugh'})+`<g class="anim-descend" style="animation-duration:2.2s">${cheeseA5(216,168,.7)}</g>`+fox(200,224,1,{who:'fox',expr:'laugh'})+musicNote(150,100,1)+musicNote(286,96,.85,'#e2701d'), '#ffe3a1', '#fdf3d3', 'cx_sing'); },
cx_fall(){ return scene(sun(60,44,26)+cloud(310,42,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(200,88,1.05)+`<path d="M164 148 h104" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>`+crow(216,122,1.05,{expr:'surprised'})+cheeseA5(216,212,.8)+fox(200,224,1,{who:'fox',expr:'surprised'})+musicNote(150,100,1), '#ffe3a1', '#fdf3d3', 'cx_fall'); },
cx_run(){ return scene(sun(340,44,26)+cloud(80,40,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(110,88,.95)+`<path d="M74 148 h104" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>`+crow(126,122,.95,{expr:'sad'})+`<g class="anim-stride" style="--stride:90px;--stridedur:2.6s"><g class="anim-walkbob" style="animation-duration:.3s">${fox(220,222,1,{who:'fox',expr:'laugh'})}</g></g>`+cheeseA5(252,196,.7)+`<path d="M240 262 q30 -6 60 0 M300 268 q20 -5 40 0" stroke="#a9d18a" stroke-width="4" fill="none"/>`, '#aee3ff', '#e8f7ff', 'cx_run'); },
cx_lesson(){ return scene(sun(200,70,34)+cloud(80,40,.65)+cloud(320,44,.6)+hills('#BEE8C9','#8FD0A0')+bigTree(90,90,.95)+`<path d="M54 148 h96" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>`+crow(102,122,1,{expr:'happy'})+fox(300,220,.95,{who:'fox',expr:'happy'})+`<ellipse cx="200" cy="130" rx="34" ry="22" fill="#fff" opacity=".94"/><path d="M188 138 q12 -10 24 0 q-12 8 -24 0Z" fill="#ffd34d"/>`+sparks([[250,90,2.4]]), '#ffe3a1', '#fdf3d3', 'cx_lesson'); },
/* ---------- السندباد ورحلة الجزيرة الغريبة (sb_) ---------- */
snd_cover(){ return scene(sun(60,44,26)+cloud(310,40,.7)+`<path d="M0 200 Q100 186 210 196 T400 192 V300 H0Z" fill="#7ec3ee"/><path d="M0 236 Q120 222 240 232 T400 228 V300 H0Z" fill="#3f8fbf"/>`+waveBand(244,'#bde6ff',.55)+shipA5(200,180,1.05)+`<g transform="translate(196 108)">${sinbad(0,0,1,{expr:'laugh'})}</g>`+`<g class="anim-bob">${smallBird(90,80,.9,'#3f8fbf')}</g>`+smallBird(320,70,.85,'#e2701d'), '#aee3ff', '#e8f6ff', 'snd_cover'); },
sb_ship(){ return scene(sun(340,44,26)+cloud(80,40,.65)+`<path d="M0 206 Q100 192 210 202 T400 198 V300 H0Z" fill="#7ec3ee"/><path d="M0 240 Q120 226 240 236 T400 232 V300 H0Z" fill="#3f8fbf"/>`+shipA5(200,186,1.15)+sinbad(150,120,.95,{expr:'happy'})+man(236,118,.85,'stand')+man(268,122,.8,'stand')+`<path class="anim-dash" d="M120 232 q30 -8 60 0 M260 240 q30 -8 60 0" stroke="#fff" stroke-width="3" stroke-dasharray="8 7" fill="none"/>`, '#aee3ff', '#e8f6ff', 'sb_ship'); },
sb_whale(){ return scene(sun(60,44,26)+cloud(310,40,.65)+`<path d="M0 210 Q100 196 210 206 T400 202 V300 H0Z" fill="#7ec3ee"/><path d="M0 246 Q120 232 240 242 T400 238 V300 H0Z" fill="#3f8fbf"/>`+whaleA5(200,196,1.15)+palm(120,120,.7)+palm(290,124,.62)+sinbad(160,148,.9,{expr:'happy'})+man(240,150,.85,'sit')+`<g transform="translate(200 190)"><path d="M-14 0 h28 l-5 12 h-18Z" fill="#a5712e"/><path class="anim-spark" d="M-6 -4 q-3 -12 0 -20 q3 8 6 0 q3 -8 6 2 q-2 10 -6 18Z" fill="#e2701d"/></g>`+shipA5(330,236,.6), '#aee3ff', '#e8f6ff', 'sb_whale'); },
sb_escape(){ return scene(sun(340,44,26)+cloud(80,40,.65)+`<path d="M0 210 Q100 196 210 206 T400 202 V300 H0Z" fill="#7ec3ee"/><path d="M0 246 Q120 232 240 242 T400 238 V300 H0Z" fill="#3f8fbf"/>`+whaleA5(140,204,1.05,{move:true})+`<g class="anim-stride" style="--stride:70px;--stridedur:2.4s"><g class="anim-walkbob" style="animation-duration:.3s">${sinbad(220,150,.95,{expr:'scared'})}</g></g>`+`<g class="anim-stride" style="--stride:70px;--stridedur:2.4s;animation-delay:-.6s"><g class="anim-walkbob" style="animation-duration:.3s">${man(280,152,.85,'walk')}</g></g>`+shipA5(330,232,.7)+sparks([[100,160,3,'#bde6ff'],[160,170,2.4,'#bde6ff',.6]]), '#aee3ff', '#e8f6ff', 'sb_escape'); },
sb_whale_move(){ return scene(sun(340,44,26)+cloud(80,40,.65)+`<path d="M0 210 Q100 196 210 206 T400 202 V300 H0Z" fill="#7ec3ee"/><path d="M0 246 Q120 232 240 242 T400 238 V300 H0Z" fill="#3f8fbf"/>`+whaleA5(180,190,1.3,{move:true})+`<path class="anim-bub" d="M60 220 q-8 -16 0 -26 M320 224 q8 -16 0 -26" stroke="#bde6ff" stroke-width="4" fill="none" stroke-linecap="round"/>`+sinbad(300,150,.95,{expr:'surprised'})+shipA5(330,240,.6)+sparks([[120,150,3,'#fff'],[240,140,2.6,'#fff',.7]]), '#aee3ff', '#e8f6ff', 'sb_whale_move'); },
sb_storm(){ return scene(`<ellipse cx="200" cy="70" rx="150" ry="42" fill="#7d8aa0"/><ellipse cx="110" cy="84" rx="70" ry="28" fill="#7d8aa0"/><ellipse cx="300" cy="84" rx="74" ry="30" fill="#7d8aa0"/><path d="M0 210 Q100 192 210 204 T400 200 V300 H0Z" fill="#3f6a8a"/><path d="M0 246 Q120 230 240 240 T400 236 V300 H0Z" fill="#2e4a6b"/>`+`<g stroke="#bde6ff" stroke-width="3.2" stroke-linecap="round"><path class="anim-rain" d="M90 120 l-7 20 M150 128 l-7 20 M250 126 l-7 20 M312 120 l-7 20 M196 132 l-7 20"/></g>`+shipA5(200,190,1.1,{tilt:-14})+sinbad(150,130,.9,{expr:'scared'})+`<path d="M120 180 q-8 -12 0 -20 M140 182 q-6 -12 2 -20" stroke="#ffe9a8" stroke-width="3.4" fill="none" stroke-linecap="round"/>`, '#8fa5b8', '#c9d6e2', 'sb_storm'); },
sb_egg(){ return scene(sun(60,44,26)+cloud(310,40,.6)+hills('#cde6a5','#a9d18a')+palm(60,180,.9)+palm(350,186,.8)+bigTree(330,120,.8)+eggBigA5(200,220,1.5)+sinbad(120,180,1,{expr:'surprised'})+`<g class="anim-bob" style="animation-duration:3s">${rocBird(280,90,1.1)}</g>`+sparks([[200,140,2.6,'#ffd34d']]), '#aee3ff', '#e8f7ff', 'sb_egg'); },
sb_fly(){ return scene(sun(330,44,26)+cloud(90,40,.6)+`<path d="M0 300 L90 190 L150 240 L230 150 L300 220 L400 170 V300Z" fill="#b8a888"/><path d="M0 300 L90 190 L150 240 L230 150 L300 220 L400 170" stroke="#8a7a5a" stroke-width="3" fill="none"/><path d="M0 240 Q200 224 400 238 V300 H0Z" fill="#7ec3ee"/>`+rocBird(200,96,1.25)+`<g transform="translate(196 128)"><path d="M-4 0 v18 M4 0 v18" stroke="#e8dcc0" stroke-width="3" fill="none"/><g transform="translate(0 26) scale(.72)">${sinbad(0,0,1,{expr:'laugh'})}</g></g>`+smallBird(90,80,.85,'#3f8fbf')+smallBird(320,70,.8,'#e2701d'), '#aee3ff', '#e8f6ff', 'sb_fly'); },
sb_valley(){ return scene(sun(60,44,26)+cloud(310,40,.6)+`<path d="M0 300 L80 180 L160 250 L260 160 L340 230 L400 180 V300Z" fill="#c9b995"/><path d="M0 300 L80 180 L160 250 L260 160 L340 230 L400 180" stroke="#a89a76" stroke-width="3" fill="none"/>`+crystal(120,238,1.1,'#9adbe8')+crystal(200,252,.9,'#c9a8e8')+crystal(280,240,1,'#f5cf6a')+pearlA5(150,258,1)+pearlA5(240,262,.9)+pearlA5(310,256,1.1)+sinbad(180,190,1,{expr:'happy'})+`<g transform="translate(216 226)"><rect x="-14" y="-10" width="28" height="20" rx="4" fill="#c98a3a"/><path d="M-14 -10 h28" stroke="#8a5a24" stroke-width="2.4"/></g>`+sparks([[120,220,2.6,'#fff'],[280,224,2.2,'#fff',.7]]), '#ffe9b0', '#fdf3d3', 'sb_valley'); },
sb_traders(){ return scene(sun(340,44,26)+cloud(80,40,.65)+hills('#e8d9a0','#d9bd7f')+palm(60,180,.9)+camel(280,210,.95)+man(140,170,.9,'stand')+man(196,174,.88,'stand')+sinbad(90,178,1,{expr:'happy'})+pearlA5(160,240,1)+pearlA5(220,246,.9)+`<g transform="translate(240 210)"><rect x="-16" y="-12" width="32" height="24" rx="4" fill="#c98a3a"/><path d="M-16 -12 h32" stroke="#8a5a24" stroke-width="2.4"/></g>`, '#ffe3a1', '#fdf3d3', 'sb_traders'); },
sb_home(){ return scene(roomA5('#f7e3c2','#d9b98a')+`<rect x="30" y="70" width="46" height="56" rx="6" fill="#bde6ff" stroke="#fff" stroke-width="4"/>`+sinbad(120,168,1.05,{expr:'happy'})+kid(216,178,1,{who:'zain',expr:'laugh'})+kid(282,182,.95,{who:'salma',expr:'laugh'})+kid(336,186,.9,{who:'karim',expr:'surprised'})+`<g transform="translate(160 226)"><rect x="-14" y="-10" width="28" height="20" rx="4" fill="#c98a3a"/></g>`+pearlA5(150,250,.9)+pearlA5(186,252,.8), '#f7e3c2', '#f3e6c8', 'sb_home'); },
sb_end(){ return scene(`<path d="M0 240 Q200 226 400 236 V300 H0Z" fill="#5d8fc4"/><circle cx="200" cy="120" r="38" fill="#ffcf4d"/><circle cx="200" cy="120" r="30" fill="#ffd34d"/>`+sparks([[80,60,2.4],[300,50,2.2,'#fff',.6],[150,90,2,'#fff',1.1]])+shipA5(200,210,1)+sinbad(140,168,.95,{expr:'laugh'})+kid(260,182,.9,{who:'zain',expr:'laugh',wave:true})+kid(312,186,.88,{who:'salma',expr:'laugh'})+`<path class="anim-heart" d="M200 70 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#f7b267', '#8fb7e8', 'sb_end'); },

/* ---------- الأمير السعيد وطائر السنونو (hp_) ---------- */
hp_cover(){ return scene(sun(60,44,26)+cloud(310,40,.7)+`<rect x="20" y="110" width="70" height="130" fill="#e8dcc0"/><rect x="310" y="100" width="76" height="140" fill="#e8dcc0"/><path d="M20 110 L55 84 L90 110z" fill="#c96f5a"/><path d="M310 100 L348 74 L386 100z" fill="#c96f5a"/><rect y="238" width="400" height="62" fill="#c9b995"/>`+princeStatue(200,128,1.05,{expr:'happy'})+`<g class="anim-flutter" style="animation-duration:7s">${swallow(120,90,.9,{fly:true})}</g>`+swallow(290,190,.85,{expr:'happy'})+flowerA5(90,250,1)+flowerA5(320,252,.9,'#9a6fd0'), '#aee3ff', '#e8f7ff', 'hp_cover'); },
hp_statue(){ return scene(sun(60,44,26)+cloud(310,40,.7)+`<rect x="16" y="120" width="66" height="120" fill="#e8dcc0"/><rect x="318" y="112" width="70" height="128" fill="#e8dcc0"/><path d="M16 120 L49 96 L82 120z" fill="#c96f5a"/><path d="M318 112 L353 88 L388 112z" fill="#c96f5a"/><rect y="238" width="400" height="62" fill="#c9b995"/>`+princeStatue(200,118,1.35,{expr:'happy'})+smallBird(90,70,.85,'#3f8fbf')+smallBird(320,64,.8,'#e2701d')+sparks([[150,80,2.4,'#ffd34d'],[260,70,2.2,'#ffd34d',.6]]), '#aee3ff', '#e8f7ff', 'hp_statue'); },
hp_swallow(){ return scene(moon(330,44,20)+star5(80,50,6)+star5(150,40,5)+star5(260,60,6)+`<rect x="16" y="120" width="66" height="120" fill="#c9c2b2"/><rect x="318" y="112" width="70" height="128" fill="#c9c2b2"/><rect y="238" width="400" height="62" fill="#a89a86"/>`+princeStatue(200,118,1.3,{expr:'happy'})+swallow(200,232,.95,{expr:'sleepy'})+sparks([[120,110,2,'#fff',.5]]), '#5f6f9a', '#93a5cc', 'hp_swallow'); },
hp_tears(){ return scene(moon(60,44,20)+star5(320,50,6)+`<rect x="16" y="120" width="66" height="120" fill="#c9c2b2"/><rect x="318" y="112" width="70" height="128" fill="#c9c2b2"/><rect y="238" width="400" height="62" fill="#a89a86"/>`+princeStatue(200,118,1.3,{expr:'sad'})+swallow(200,232,1,{expr:'surprised'})+`<path class="anim-tear" d="M176 120 q-3 9 0 14 q3 -5 0 -14" fill="#7ec3ee"/><circle cx="262" cy="200" r="4" fill="#7ec3ee" opacity=".8"/>`, '#5f6f9a', '#93a5cc', 'hp_tears'); },
hp_ruby1(){ return scene(sun(60,44,26)+cloud(310,40,.65)+roomA5('#f3e3c2','#d9b98a')+`<rect x="312" y="28" width="66" height="66" rx="6" fill="#bde6ff" stroke="#fff" stroke-width="4"/><path d="M312 61 h66 M345 28 v66" stroke="#fff" stroke-width="3"/>`+`<g transform="translate(345 70) scale(.36)">${princeStatue(0,0,1,{expr:'happy'})}</g>`+`<rect x="250" y="150" width="120" height="70" rx="8" fill="#8a5a24"/><rect x="250" y="150" width="120" height="14" rx="7" fill="#f7f3e8"/>`+sleeper(310,150,1,'#9a6fd0',true)+woman(120,168,.95)+`<g class="anim-flutter" style="animation-duration:6s">${swallow(210,100,1,{fly:true})}</g><circle cx="214" cy="112" r="5" fill="#e2483d"/>`+flowerA5(60,250,.9), '#ffe3a1', '#fdf3d3', 'hp_ruby1'); },
hp_ruby2(){ return scene(sun(340,44,26)+cloud(80,40,.65)+roomA5('#e8dcc0','#c9b995')+`<rect x="316" y="28" width="66" height="66" rx="6" fill="#bde6ff" stroke="#fff" stroke-width="4"/><path d="M316 61 h66 M349 28 v66" stroke="#fff" stroke-width="3"/>`+`<g transform="translate(349 70) scale(.36)">${princeStatue(0,0,1,{expr:'happy'})}</g>`+tableA5(200,210,1)+`<rect x="176" y="186" width="48" height="14" rx="2" fill="#fff" stroke="#d9cfbc" stroke-width="1.6"/><path d="M182 192 h36 M182 197 h28" stroke="#8a8f98" stroke-width="1.8"/>`+man(110,168,.9,'sit')+`<g class="anim-flutter" style="animation-duration:6s">${swallow(280,100,1,{fly:true})}</g><circle cx="284" cy="112" r="5" fill="#3f8fbf"/>`+`<path d="M330 220 q-8 -10 0 -18 q8 8 0 18" stroke="#e2701d" stroke-width="3" fill="none"/>`, '#ffe3a1', '#fdf3d3', 'hp_ruby2'); },
hp_flower(){ return scene(sun(60,44,26)+cloud(310,40,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(340,120,.85)+kid(150,180,1,{who:'salma',expr:'happy'})+`<g transform="translate(196 232)"><ellipse cx="0" cy="0" rx="22" ry="8" fill="#c98a3a"/><path d="M-22 0 h44 l-6 14 h-32Z" fill="#a5712e"/></g>`+flowerA5(186,222,.9)+flowerA5(200,220,1,'#ffd34d')+flowerA5(212,222,.9,'#9a6fd0')+`<g class="anim-flutter" style="animation-duration:6s">${swallow(280,110,1,{fly:true})}</g><circle cx="284" cy="122" r="5" fill="#3f8fbf"/>`+sparks([[120,100,2.4]]), '#aee3ff', '#e8f7ff', 'hp_flower'); },
hp_gold(){ return scene(sun(60,44,26)+cloud(310,40,.7)+`<rect x="16" y="120" width="66" height="120" fill="#e8dcc0"/><rect x="318" y="112" width="70" height="128" fill="#e8dcc0"/><rect y="238" width="400" height="62" fill="#c9b995"/>`+princeStatue(200,118,1.25,{expr:'happy'})+`<g class="anim-flutter" style="animation-duration:6s">${swallow(110,110,.95,{fly:true})}</g>`+woman(90,190,.85)+man(310,186,.85,'stand')+kid(150,210,.85,{who:'zain',expr:'laugh'})+kid(250,212,.85,{who:'salma',expr:'laugh'})+`<path d="M96 150 q6 -8 12 0 q-6 4 -12 0Z" fill="#f2c63c"/><path d="M300 150 q6 -8 12 0 q-6 4 -12 0Z" fill="#f2c63c"/>`, '#aee3ff', '#e8f7ff', 'hp_gold'); },
hp_grey(){ return scene(sun(60,44,26)+cloud(310,40,.7)+`<rect x="16" y="120" width="66" height="120" fill="#e8dcc0"/><rect x="318" y="112" width="70" height="128" fill="#e8dcc0"/><rect y="238" width="400" height="62" fill="#c9b995"/>`+princeStatue(200,118,1.25,{expr:'happy',grey:true})+swallow(120,120,.95,{fly:true})+woman(90,190,.85)+man(310,186,.85,'stand')+kid(150,210,.85,{who:'zain',expr:'laugh'})+kid(250,212,.85,{who:'salma',expr:'laugh'})+flowerA5(200,252,1), '#aee3ff', '#e8f7ff', 'hp_grey'); },
hp_winter(){ return scene(`<ellipse cx="200" cy="240" rx="200" ry="40" fill="#fff"/><rect y="238" width="400" height="62" fill="#eef2f6"/><rect x="16" y="120" width="66" height="120" fill="#d9dde2"/><rect x="318" y="112" width="70" height="128" fill="#d9dde2"/>`+princeStatue(200,118,1.25,{expr:'sad',grey:true})+swallow(236,208,.95,{expr:'sad'})+`<path d="M150 60 q-4 10 0 18 M220 50 q4 10 0 18 M300 70 q-4 10 0 18" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" class="anim-rain"/>`+star5(80,50,5,'#fff')+star5(330,60,6,'#fff')+sparks([[120,120,2,'#fff',.4],[280,100,2.2,'#fff',1]]), '#b9cfe0', '#dfeaf2', 'hp_winter'); },
hp_spring(){ return scene(sun(60,44,26)+cloud(310,40,.7)+hills('#BEE8C9','#8FD0A0')+`<rect x="16" y="120" width="66" height="120" fill="#e8dcc0"/><rect y="238" width="400" height="62" fill="#a9d18a"/>`+princeStatue(200,118,1.2,{expr:'happy',grey:true})+flowerA5(70,250,1.1)+flowerA5(110,256,.9,'#ffd34d')+flowerA5(300,252,1,'#9a6fd0')+flowerA5(340,256,.9)+woman(90,196,.85)+man(310,190,.85,'stand')+kid(150,214,.85,{who:'zain',expr:'laugh'})+kid(250,216,.85,{who:'salma',expr:'laugh'})+butterfly(200,100,'#ef7d9b',1), '#aee3ff', '#e8f7ff', 'hp_spring'); },
hp_return(){ return scene(sun(340,44,28)+cloud(80,40,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(90,120,.8)+`<rect x="300" y="150" width="60" height="90" fill="#e8dcc0"/><path d="M300 150 L330 130 L360 150z" fill="#c96f5a"/>`+`<g transform="translate(330 96) scale(.5)">${princeStatue(0,0,1,{expr:'happy',grey:true})}</g>`+`<g class="anim-flutter" style="animation-duration:5s">${swallow(180,110,1.3,{fly:true,expr:'happy'})}</g>`+smallBird(90,80,.85,'#3f8fbf')+smallBird(260,70,.8,'#e2701d')+sparks([[200,80,2.4,'#ffd34d']]), '#aee3ff', '#e8f7ff', 'hp_return'); },
/* ---------- بينوكيو الدمية الصغيرة (pn_) ---------- */
pn_cover(){ return scene(roomA5('#f7e3c2','#d9b98a')+tableA5(120,220,.9)+`<rect x="90" y="150" width="60" height="16" rx="3" fill="#a5712e"/><circle cx="100" cy="146" r="5" fill="#e2483d"/><circle cx="140" cy="146" r="5" fill="#3f8fbf"/>`+geppetto(90,168,1.05,{expr:'happy'})+pinocchio(280,176,1.05,{expr:'laugh'})+`<path d="M60 90 q-8 -10 0 -18 M330 80 q8 -10 0 -18" stroke="#e2701d" stroke-width="3" fill="none"/>`+sparks([[200,90,2.6,'#ffd34d']]), '#ffe3a1', '#fdf3d3', 'pn_cover'); },
pn_workshop(){ return scene(roomA5('#f7e3c2','#d9b98a')+tableA5(200,216,1)+`<path d="M160 200 l14 -8 M240 200 l-14 -8" stroke="#8a5a24" stroke-width="4" stroke-linecap="round"/><rect x="186" y="188" width="28" height="12" rx="3" fill="#c98a3a"/>`+geppetto(110,168,1,{expr:'happy'})+`<g class="anim-bob">${pinocchio(280,176,1,{expr:'laugh'})}</g>`+sparks([[280,110,2.6,'#ffd34d'],[200,90,2.2,'#fff',.7]]), '#ffe3a1', '#fdf3d3', 'pn_workshop'); },
pn_school(){ return scene(sun(60,44,26)+cloud(310,40,.7)+`<rect x="270" y="120" width="110" height="120" fill="#f7e3b0"/><path d="M262 120 L325 84 L388 120z" fill="#c96f5a"/><rect x="312" y="180" width="26" height="60" fill="#8a5a24"/><rect x="286" y="140" width="20" height="18" fill="#bde6ff"/><rect x="344" y="140" width="20" height="18" fill="#bde6ff"/>`+hills('#BEE8C9','#8FD0A0')+geppetto(100,172,1,{expr:'happy'})+pinocchio(200,182,1,{expr:'happy'})+`<g transform="translate(196 226)"><rect x="-16" y="-12" width="32" height="24" rx="3" fill="#3f8fbf"/><path d="M-16 -12 h32" stroke="#2e6f9e" stroke-width="2"/></g>`+`<rect x="160" y="200" width="22" height="16" rx="2" fill="#fff" stroke="#d9cfbc" stroke-width="1.6"/>`, '#aee3ff', '#e8f7ff', 'pn_school'); },
pn_theatre(){ return scene(`<rect width="400" height="300" fill="#7a4a5a"/><path d="M40 40 h320 v40 h-320Z" fill="#c96f5a"/><path d="M40 40 q30 90 20 200 M360 40 q-30 90 -20 200" stroke="#e2483d" stroke-width="26" fill="none"/><rect x="90" y="110" width="220" height="130" rx="8" fill="#ffe9b0"/>`+pinocchio(200,170,1.1,{expr:'laugh'})+fox(100,232,.9,{who:'fox',expr:'laugh'})+memoCat(310,232,.85,{expr:'laugh'})+musicNote(150,80,1)+musicNote(250,70,.9,'#e2701d')+sparks([[200,100,2.6,'#ffd34d']]), '#ffe3a1', '#fdf3d3', 'pn_theatre'); },
pn_lie(){ return scene(roomA5('#f7e3c2','#d9b98a')+geppetto(110,168,1,{expr:'surprised'})+pinocchio(260,178,1.05,{expr:'sad',nose:1.6})+`<path d="M150 120 q10 -8 20 0" stroke="#8a5a24" stroke-width="3" fill="none" stroke-linecap="round"/>`+`<ellipse cx="200" cy="110" rx="30" ry="18" fill="#fff" opacity=".94"/><circle cx="186" cy="118" r="4" fill="#fff" opacity=".94"/><path d="M192 112 q8 -6 16 0" stroke="#b5441d" stroke-width="2.6" fill="none"/>`, '#ffe3a1', '#fdf3d3', 'pn_lie'); },
pn_nose(){ return scene(roomA5('#f7e3c2','#d9b98a')+geppetto(110,168,1,{expr:'surprised'})+pinocchio(260,178,1.05,{expr:'surprised',nose:2.6})+`<path d="M150 120 q10 -8 20 0" stroke="#8a5a24" stroke-width="3" fill="none" stroke-linecap="round"/>`+sparks([[300,120,2.6,'#ffd34d']]), '#ffe3a1', '#fdf3d3', 'pn_nose'); },
pn_longnose(){ return scene(roomA5('#f7e3c2','#d9b98a')+geppetto(100,170,1,{expr:'sad'})+pinocchio(250,178,1.05,{expr:'scared',nose:3.4})+`<path d="M330 190 q-10 -6 -16 2" stroke="#8a5a24" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#ffe3a1', '#fdf3d3', 'pn_longnose'); },
pn_sorry(){ return scene(roomA5('#f7e3c2','#d9b98a')+geppetto(120,168,1,{expr:'happy'})+pinocchio(260,178,1,{expr:'sad',nose:1})+`<path class="anim-tear" d="M252 168 q-3 8 0 12 q3 -4 0 -12" fill="#7ec3ee"/>`+`<path class="anim-heart" d="M200 110 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffe3a1', '#fdf3d3', 'pn_sorry'); },
pn_normal(){ return scene(roomA5('#f7e3c2','#d9b98a')+geppetto(120,168,1,{expr:'happy'})+pinocchio(260,178,1,{expr:'laugh',nose:1})+sparks([[260,110,2.6,'#ffd34d'],[200,90,2.2,'#fff',.7]]), '#ffe3a1', '#fdf3d3', 'pn_normal'); },
pn_good(){ return scene(sun(60,44,26)+cloud(310,40,.7)+hills('#BEE8C9','#8FD0A0')+`<rect x="280" y="140" width="100" height="100" fill="#f7e3b0"/><path d="M274 140 L330 110 L386 140z" fill="#c96f5a"/>`+pinocchio(140,182,1,{expr:'happy'})+`<g transform="translate(120 226)"><rect x="-14" y="-10" width="28" height="20" rx="3" fill="#3f8fbf"/></g>`+geppetto(250,176,.95,{expr:'happy'})+tableA5(250,228,.7)+`<rect x="230" y="206" width="40" height="10" rx="2" fill="#c98a3a"/>`+musicNote(200,100,.9), '#aee3ff', '#e8f7ff', 'pn_good'); },
pn_real(){ return scene(sun(200,70,34)+cloud(80,40,.65)+cloud(320,44,.6)+hills('#BEE8C9','#8FD0A0')+bigTree(90,110,.9)+geppetto(140,172,1.05,{expr:'laugh'})+kid(260,182,1.05,{who:'karim',expr:'laugh'})+`<path class="anim-heart" d="M200 110 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`+sparks([[200,80,2.6,'#ffd34d'],[300,100,2.2,'#fff',.7]]), '#ffe3a1', '#fdf3d3', 'pn_real'); },

/* ---------- الدجاجة الحمرا الصغيرة (rh_) ---------- */
rh_cover(){ return scene(sun(60,44,26)+cloud(310,40,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(340,110,.85)+`<path d="M0 252 Q120 232 230 250 T400 246 V300 H0Z" fill="#e8d9a0"/>`+hen(130,180,1.15,{expr:'happy'})+memoCat(230,222,.9,{expr:'happy'})+dog(300,216,.9,true)+duck(90,232,.9,{expr:'happy'})+chick(180,244,.8,{})+wheatA5(360,240,1), '#aee3ff', '#e8f7ff', 'rh_cover'); },
rh_find(){ return scene(sun(340,44,26)+cloud(80,40,.7)+hills('#e8d9a0','#d9bd7f')+`<path d="M0 252 Q120 232 230 250 T400 246 V300 H0Z" fill="#e6d3a3"/>`+wheatA5(80,240,1.1)+wheatA5(120,246,1)+wheatA5(320,242,1.1)+wheatA5(350,248,.9)+hen(200,186,1.15,{expr:'happy'})+`<g class="anim-peck">${chick(250,240,.9,{})}</g>`+`<ellipse cx="170" cy="252" rx="4" ry="3" fill="#e8c96a"/><ellipse cx="180" cy="256" rx="4" ry="3" fill="#e8c96a"/>`, '#ffe3a1', '#fdf3d3', 'rh_find'); },
rh_plant(){ return scene(sun(60,44,26)+cloud(310,40,.7)+hills('#e8d9a0','#d9bd7f')+`<path d="M0 252 Q120 232 230 250 T400 246 V300 H0Z" fill="#e6d3a3"/>`+hen(130,186,1.1,{expr:'happy'})+`<ellipse cx="130" cy="252" rx="4" ry="3" fill="#e8c96a"/><ellipse cx="140" cy="256" rx="4" ry="3" fill="#e8c96a"/>`+memoCat(230,222,.9,{expr:'sad',flip:true})+dog(300,216,.9)+duck(350,232,.85,{expr:'sad'})+`<path d="M210 190 q-8 -8 -16 -4 M330 196 q8 -8 16 -4" stroke="#8a5a24" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#ffe3a1', '#fdf3d3', 'rh_plant'); },
rh_harvest(){ return scene(sun(200,70,32)+cloud(80,40,.6)+cloud(320,44,.55)+`<path d="M0 240 Q120 220 230 238 T400 234 V300 H0Z" fill="#e8c96a"/>`+wheatA5(60,240,1.2)+wheatA5(100,248,1.1)+wheatA5(140,244,1.2)+wheatA5(300,242,1.2)+wheatA5(340,248,1.1)+wheatA5(370,244,1)+hen(200,190,1.15,{expr:'happy'})+`<g transform="translate(240 232)"><ellipse cx="0" cy="0" rx="18" ry="7" fill="#c98a3a"/><path d="M-18 0 h36 l-5 12 h-26Z" fill="#a5712e"/></g>`, '#ffe9b0', '#fdf3d3', 'rh_harvest'); },
rh_mill(){ return scene(sun(60,44,26)+cloud(310,40,.65)+hills('#BEE8C9','#8FD0A0')+`<g transform="translate(290 150)"><rect x="-24" y="-60" width="48" height="120" rx="6" fill="#f7e3b0"/><path d="M-30 -60 L30 -60 L18 -88 L-18 -88Z" fill="#c96f5a"/><g class="anim-spinslow"><path d="M0 -30 L0 -78 M0 -30 L42 -30 M0 -30 L0 18 M0 -30 L-42 -30" stroke="#8a5a24" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="-78" rx="7" ry="12" fill="#e8dcc0"/><ellipse cx="42" cy="-30" rx="12" ry="7" fill="#e8dcc0"/><ellipse cx="0" cy="18" rx="7" ry="12" fill="#e8dcc0"/><ellipse cx="-42" cy="-30" rx="12" ry="7" fill="#e8dcc0"/></g></g>`+hen(120,190,1.1,{expr:'happy'})+`<g transform="translate(170 232)"><ellipse cx="0" cy="0" rx="16" ry="12" fill="#f7f3e8"/><path d="M-16 0 a16 12 0 0 1 32 0Z" fill="#fff" opacity=".8"/></g>`+wheatA5(60,248,1)+wheatA5(360,248,1), '#aee3ff', '#e8f7ff', 'rh_mill'); },
rh_bake(){ return scene(roomA5('#f7e3c2','#d9b98a')+`<g transform="translate(300 190)"><rect x="-34" y="-40" width="68" height="80" rx="8" fill="#a5712e"/><path d="M-20 -24 h40 v34 h-40Z" fill="#5b3a1a"/><path class="anim-spark" d="M-8 -14 q-3 -8 0 -14 q3 6 6 0 q3 -6 6 2 q-2 8 -6 12Z" fill="#e2701d"/></g>`+tableA5(150,216,1)+hen(120,186,1.1,{expr:'happy'})+breadA5(150,200,.9)+`<ellipse cx="150" cy="196" rx="18" ry="8" fill="#f7f3e8"/>`+`<path d="M120 150 q-6 -8 0 -14 M140 148 q-4 -8 2 -14" stroke="#e2701d" stroke-width="2.6" fill="none" stroke-linecap="round"/>`, '#ffe3a1', '#fdf3d3', 'rh_bake'); },
rh_bread(){ return scene(roomA5('#f7e3c2','#d9b98a')+tableA5(200,214,1)+breadA5(200,196,1.3)+`<path d="M180 176 q-6 -10 0 -18 M200 172 q-4 -10 2 -18 M220 176 q-6 -10 0 -18" stroke="#e2701d" stroke-width="2.6" fill="none" stroke-linecap="round" class="anim-spark"/>`+hen(90,190,1.05,{expr:'happy'})+memoCat(290,216,.9,{expr:'surprised'})+dog(340,212,.85)+duck(40,228,.85,{expr:'surprised'})+sparks([[200,150,2.6,'#ffd34d']]), '#ffe3a1', '#fdf3d3', 'rh_bread'); },
rh_share(){ return scene(sun(200,70,32)+cloud(80,40,.65)+cloud(320,44,.6)+hills('#BEE8C9','#8FD0A0')+tableA5(200,232,.9)+breadA5(170,216,.9)+breadA5(230,216,.9)+hen(120,186,1.1,{expr:'laugh'})+memoCat(280,222,.88,{expr:'laugh'})+dog(330,216,.85,true)+duck(60,230,.88,{expr:'laugh'})+`<path class="anim-heart" d="M200 110 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffe3a1', '#fdf3d3', 'rh_share'); },
/* ---------- السلحفاة والبطتين (td_) ---------- */
td_cover(){ return scene(sun(60,44,26)+cloud(310,40,.7)+`<path d="M0 210 Q100 194 210 204 T400 200 V300 H0Z" fill="#7ec3ee"/><path d="M0 244 Q120 230 240 240 T400 236 V300 H0Z" fill="#3f8fbf"/>`+hills('#BEE8C9','#8FD0A0')+turtle(150,196,1.1,{expr:'happy'})+duck(260,180,.95,{expr:'happy'})+duck(320,196,.9,{expr:'laugh'})+`<circle class="anim-bub" cx="120" cy="230" r="3.4" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:1.2s" cx="220" cy="238" r="2.8" fill="#bde6ff"/>`, '#aee3ff', '#e8f6ff', 'td_cover'); },
td_lake(){ return scene(sun(340,44,26)+cloud(80,40,.65)+`<path d="M0 210 Q100 194 210 204 T400 200 V300 H0Z" fill="#7ec3ee"/><path d="M0 244 Q120 230 240 240 T400 236 V300 H0Z" fill="#3f8fbf"/>`+palm(60,170,.85)+turtle(170,200,1.1,{expr:'happy'})+duck(270,182,.95,{expr:'happy'})+duck(330,198,.9,{expr:'happy'})+leafP(120,150,.8)+sparks([[240,140,2.4,'#fff']]), '#aee3ff', '#e8f6ff', 'td_lake'); },
td_dry(){ return scene(sun(200,70,40)+cloud(320,40,.5)+`<path d="M0 220 Q120 204 230 218 T400 214 V300 H0Z" fill="#e6d3a3"/><path d="M0 252 Q120 238 230 250 T400 248 V300 H0Z" fill="#d9bd7f"/>`+`<path d="M60 260 q20 -8 40 0 M180 268 q20 -8 40 0 M300 262 q20 -8 40 0" stroke="#b98d4f" stroke-width="3.4" fill="none"/>`+turtle(150,210,1.05,{expr:'sad'})+duck(260,196,.95,{expr:'sad'})+duck(320,212,.9,{expr:'sad'})+`<path d="M120 150 q-6 -10 0 -16 M280 140 q-4 -10 2 -16" stroke="#f5a623" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#ffe9b0', '#fdf3d3', 'td_dry'); },
td_stick(){ return scene(sun(60,44,26)+cloud(310,40,.65)+hills('#BEE8C9','#8FD0A0')+`<g class="anim-bob" style="animation-duration:2.6s">${stickA5(200,120,1)}${turtle(200,104,1,{expr:'happy'})}${duck(128,96,.9,{expr:'happy'})}${duck(272,96,.9,{expr:'happy',flip:true})}</g>`+palm(60,190,.9)+palm(350,196,.8)+smallBird(320,70,.8,'#e2701d'), '#aee3ff', '#e8f7ff', 'td_stick'); },
td_warn(){ return scene(sun(340,44,26)+cloud(80,40,.65)+hills('#BEE8C9','#8FD0A0')+`<g class="anim-bob" style="animation-duration:2.6s">${stickA5(200,120,1)}${turtle(200,104,1,{expr:'happy'})}${duck(128,96,.9,{expr:'happy'})}${duck(272,96,.9,{expr:'happy',flip:true})}</g>`+`<ellipse cx="200" cy="190" rx="30" ry="18" fill="#fff" opacity=".94"/><circle cx="186" cy="198" r="4" fill="#fff" opacity=".94"/><path d="M192 192 q8 -6 16 0" stroke="#b5441d" stroke-width="2.6" fill="none"/>`+palm(350,196,.8), '#aee3ff', '#e8f7ff', 'td_warn'); },
td_fly(){ return scene(sun(60,44,26)+cloud(310,40,.6)+`<path d="M0 252 Q120 236 230 250 T400 246 V300 H0Z" fill="#7ec3ee"/><path d="M0 252 Q120 236 230 250 T400 246" stroke="#bde6ff" stroke-width="6" fill="none"/>`+`<path d="M0 300 L80 220 L140 260 L220 200 L300 250 L400 210 V300Z" fill="#a9d18a"/>`+palm(90,200,.85)+palm(330,210,.75)+`<g class="anim-flutter" style="animation-duration:6s">${stickA5(200,110,1)}${turtle(200,94,1,{expr:'laugh'})}${duck(128,86,.9,{expr:'happy'})}${duck(272,86,.9,{expr:'happy',flip:true})}</g>`+smallBird(320,70,.8,'#e2701d')+sparks([[200,60,2.4,'#ffd34d']]), '#aee3ff', '#e8f6ff', 'td_fly'); },
td_kids(){ return scene(sun(340,44,26)+cloud(80,40,.65)+hills('#BEE8C9','#8FD0A0')+palm(60,190,.85)+`<g class="anim-flutter" style="animation-duration:6s">${stickA5(200,96,1)}${turtle(200,80,1,{expr:'laugh'})}${duck(128,72,.9,{expr:'happy'})}${duck(272,72,.9,{expr:'happy',flip:true})}</g>`+kid(140,200,1,{who:'zain',expr:'laugh',wave:true})+kid(260,204,.95,{who:'salma',expr:'laugh',wave:true})+kid(320,208,.9,{who:'karim',expr:'surprised'})+`<path d="M120 160 q10 -8 20 0" stroke="#8a5a24" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#aee3ff', '#e8f7ff', 'td_kids'); },
td_fall(){ return scene(sun(60,44,26)+cloud(310,40,.65)+hills('#BEE8C9','#8FD0A0')+palm(350,196,.8)+`<ellipse cx="200" cy="252" rx="110" ry="22" fill="#7ec3ee"/><ellipse class="anim-spark" cx="170" cy="248" rx="14" ry="3.6" fill="#bde6ff"/>`+`<g class="anim-descend" style="animation-duration:2s">${turtle(200,150,1,{expr:'scared'})}</g>`+duck(120,96,.9,{expr:'surprised'})+duck(280,96,.9,{expr:'surprised',flip:true})+kid(90,210,.85,{who:'zain',expr:'surprised'})+kid(310,212,.85,{who:'salma',expr:'surprised'}), '#aee3ff', '#e8f6ff', 'td_fall'); },
td_lake2(){ return scene(sun(60,44,26)+cloud(310,40,.65)+hills('#BEE8C9','#8FD0A0')+palm(350,196,.8)+`<ellipse cx="200" cy="252" rx="110" ry="22" fill="#7ec3ee"/><ellipse class="anim-spark" cx="170" cy="248" rx="14" ry="3.6" fill="#bde6ff"/><ellipse class="anim-spark" style="animation-delay:.8s" cx="230" cy="254" rx="10" ry="3" fill="#bde6ff"/>`+`<circle class="anim-bub" cx="180" cy="230" r="4" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:1s" cx="220" cy="236" r="3" fill="#bde6ff"/>`+turtle(200,238,1,{expr:'happy'})+duck(120,120,.9,{expr:'happy'})+duck(280,120,.9,{expr:'happy',flip:true})+sparks([[200,200,3,'#fff']]), '#aee3ff', '#e8f6ff', 'td_lake2'); },
td_sorry(){ return scene(sun(200,70,32)+cloud(80,40,.65)+cloud(320,44,.6)+`<path d="M0 210 Q100 194 210 204 T400 200 V300 H0Z" fill="#7ec3ee"/><path d="M0 244 Q120 230 240 240 T400 236 V300 H0Z" fill="#3f8fbf"/>`+turtle(150,200,1.05,{expr:'sad'})+duck(260,182,.95,{expr:'happy'})+duck(320,198,.9,{expr:'happy'})+`<path class="anim-heart" d="M220 130 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`+sparks([[120,120,2.4,'#fff']]), '#aee3ff', '#e8f6ff', 'td_sorry'); },

/* ---------- أغنية لو سمحت وشكراً (sp_) — song pages: kids bounce on the beat ---------- */
sp_cover(){ return scene(sun(60,44,26)+cloud(310,40,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(340,110,.85)+a5bounce(kid(130,182,1,{who:'salma',expr:'laugh'}))+a5bounce(kid(230,182,1,{who:'zain',expr:'laugh'}))+a5bounce(mama(320,172,.95,{expr:'laugh'}))+musicNote(90,110,1)+`<g class="anim-bob">${musicNote(200,80,.85,'#e2701d')}</g>`+musicNote(300,90,.8,'#5da352')+`<path class="anim-heart" d="M200 130 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#e8f7ff', 'sp_cover'); },
sp_please(){ return scene(sun(340,44,26)+cloud(80,40,.65)+hills('#BEE8C9','#8FD0A0')+a5bounce(kid(140,182,1.05,{who:'salma',expr:'laugh'}))+a5bounce(mama(280,172,1,{expr:'happy'}))+musicNote(90,110,1)+musicNote(200,80,.85,'#e2701d')+`<ellipse cx="200" cy="130" rx="34" ry="20" fill="#fff" opacity=".94"/><path d="M188 136 q12 -8 24 0" stroke="#e2701d" stroke-width="2.6" fill="none"/>`, '#ffe3a1', '#fdf3d3', 'sp_please'); },
sp_thanks(){ return scene(sun(60,44,26)+cloud(310,40,.7)+hills('#BEE8C9','#8FD0A0')+a5bounce(kid(150,182,1.05,{who:'zain',expr:'laugh'}))+a5bounce(zumurrud(280,176,1,{expr:'laugh'}))+musicNote(90,110,1)+`<g class="anim-bob">${musicNote(220,84,.85,'#e2701d')}</g>`+`<g transform="translate(210 226)"><rect x="-14" y="-10" width="28" height="20" rx="3" fill="#e2483d"/><path d="M-14 -10 h28" stroke="#b5441d" stroke-width="2"/></g>`+`<path class="anim-heart" d="M200 130 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffe3a1', '#fdf3d3', 'sp_thanks'); },
sp_fadlak(){ return scene(sun(340,44,26)+cloud(80,40,.65)+hills('#BEE8C9','#8FD0A0')+a5bounce(kid(140,182,1.05,{who:'salma',expr:'happy'}))+a5bounce(kid(270,186,1,{who:'zain',expr:'happy'}))+tableA5(205,232,.8)+`<g transform="translate(190 214)"><path d="M-8 -10 h16 l-3 20 h-10Z" fill="#bde6ff" stroke="#7ec3ee" stroke-width="2"/></g>`+`<rect x="214" y="206" width="24" height="18" rx="2" fill="#fff" stroke="#d9cfbc" stroke-width="1.6"/>`+musicNote(90,110,1)+musicNote(310,100,.85,'#5da352'), '#aee3ff', '#e8f7ff', 'sp_fadlak'); },
sp_sorry(){ return scene(sun(60,44,26)+cloud(310,40,.7)+hills('#BEE8C9','#8FD0A0')+a5bounce(kid(140,182,1.05,{who:'zain',expr:'sad'}))+a5bounce(kid(270,186,1,{who:'karim',expr:'happy'}))+`<path class="anim-heart" d="M200 130 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`+musicNote(90,110,1)+`<g class="anim-bob">${musicNote(310,100,.85,'#e2701d')}</g>`, '#ffe3a1', '#fdf3d3', 'sp_sorry'); },
sp_greet(){ return scene(sun(340,44,26)+cloud(80,40,.65)+hills('#BEE8C9','#8FD0A0')+bigTree(70,110,.85)+a5bounce(kid(160,182,1,{who:'salma',expr:'laugh',wave:true}))+a5bounce(kid(230,186,1,{who:'zain',expr:'laugh',wave:true}))+man(310,176,.9,'stand')+woman(350,180,.85)+musicNote(110,100,1)+musicNote(280,80,.85,'#e2701d'), '#aee3ff', '#e8f7ff', 'sp_greet'); },
sp_tafaddal(){ return scene(sun(60,44,26)+cloud(310,40,.7)+hills('#BEE8C9','#8FD0A0')+a5bounce(kid(140,182,1.05,{who:'zain',expr:'laugh'}))+a5bounce(kid(270,186,1,{who:'salma',expr:'laugh'}))+toyCarA5(205,232,.85)+musicNote(90,110,1)+`<g class="anim-bob">${musicNote(310,100,.85,'#5da352')}</g>`+`<path class="anim-heart" d="M200 130 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffe3a1', '#fdf3d3', 'sp_tafaddal'); },
sp_all(){ return scene(sun(200,64,34)+cloud(80,40,.65)+cloud(320,44,.6)+hills('#BEE8C9','#8FD0A0')+bigTree(70,110,.85)+a5bounce(kid(140,182,1,{who:'salma',expr:'laugh'}))+a5bounce(kid(210,182,1,{who:'zain',expr:'laugh'}))+a5bounce(kid(280,186,.95,{who:'karim',expr:'laugh'}))+a5bounce(mama(340,176,.9,{expr:'laugh'}))+musicNote(100,100,1)+musicNote(200,76,.9,'#e2701d')+musicNote(300,96,.85,'#5da352')+`<path class="anim-heart" d="M200 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`+butterfly(330,120,'#ef7d9b',.95), '#ffe3a1', '#fdf3d3', 'sp_all'); },
/* ---------- أغنية أيام الأسبوع (sw_) — song pages: kids bounce on the beat ---------- */
swk_cover(){ return scene(sun(200,66,40)+cloud(80,40,.65)+cloud(320,44,.6)+hills('#BEE8C9','#8FD0A0')+a5bounce(kid(140,182,1,{who:'zain',expr:'laugh'}))+a5bounce(kid(240,182,1,{who:'salma',expr:'laugh'}))+musicNote(90,110,1)+musicNote(310,100,.9,'#e2701d')+`${[0,1,2,3,4,5,6].map(i=>`<circle cx="${110+i*30}" cy="252" r="7" fill="${['#e2483d','#f2c63c','#58b368','#3f8fbf','#9a6fd0','#ef7d9b','#e2701d'][i]}"/>`).join('')}`, '#aee3ff', '#e8f7ff', 'swk_cover'); },
sw_sun(){ return scene(sun(200,80,52)+cloud(70,40,.55)+cloud(330,46,.5)+hills('#e8d9a0','#d9bd7f')+a5bounce(kid(140,182,1,{who:'zain',expr:'laugh'}))+a5bounce(kid(250,186,.95,{who:'salma',expr:'laugh'}))+musicNote(90,120,1)+`<g class="anim-bob">${musicNote(300,110,.85,'#e2701d')}</g>`+butterfly(200,130,'#f2c63c',1), '#ffe9b0', '#fdf3d3', 'sw_sun'); },
sw_draw(){ return scene(sun(60,44,26)+cloud(310,40,.65)+hills('#BEE8C9','#8FD0A0')+a5bounce(kid(140,182,1,{who:'zain',expr:'happy'}))+a5bounce(kid(260,186,1,{who:'salma',expr:'happy'}))+tableA5(200,232,.85)+drawingA5(200,214,1)+paintBoxA5(150,216,.9)+paintBoxA5(250,216,.9)+musicNote(90,110,1), '#aee3ff', '#e8f7ff', 'sw_draw'); },
sw_run(){ return scene(sun(340,44,26)+cloud(80,40,.65)+hills('#BEE8C9','#8FD0A0')+bigTree(70,110,.85)+`<g class="anim-stride" style="--stride:60px;--stridedur:2.8s"><g class="anim-walkbob" style="animation-duration:.3s">${kid(140,182,1,{who:'zain',expr:'laugh'})}</g></g>`+`<g class="anim-stride" style="--stride:60px;--stridedur:2.8s;animation-delay:-.8s"><g class="anim-walkbob" style="animation-duration:.3s">${kid(240,186,1,{who:'salma',expr:'laugh'})}</g></g>`+butterfly(320,120,'#ef7d9b',.95)+`<path d="M120 262 q30 -6 60 0 M240 268 q30 -6 60 0" stroke="#a9d18a" stroke-width="4" fill="none"/>`+musicNote(200,90,.9,'#e2701d'), '#aee3ff', '#e8f7ff', 'sw_run'); },
sw_read(){ return scene(sun(60,44,26)+cloud(310,40,.65)+roomA5('#f7e3c2','#d9b98a')+a5bounce(kid(150,182,1,{who:'zain',expr:'happy'}))+a5bounce(kid(260,186,1,{who:'salma',expr:'happy'}))+`<g transform="translate(205 214)"><rect x="-26" y="-14" width="52" height="28" rx="3" fill="#fff" stroke="#c9a86a" stroke-width="2"/><path d="M-26 -14 h52 M0 -14 v28" stroke="#c9a86a" stroke-width="1.6"/><circle cx="-12" cy="0" r="5" fill="#ffd34d"/><circle cx="12" cy="0" r="5" fill="#ef7d9b"/></g>`+musicNote(90,110,1)+musicNote(310,100,.85,'#5da352'), '#ffe3a1', '#fdf3d3', 'sw_read'); },
sw_grandma(){ return scene(sun(340,44,26)+cloud(80,40,.65)+roomA5('#f7e3c2','#d9b98a')+a5bounce(zumurrud(160,176,1.05,{expr:'laugh'}))+a5bounce(kid(250,186,1,{who:'zain',expr:'laugh'}))+a5bounce(kid(310,190,.92,{who:'salma',expr:'laugh'}))+tableA5(120,232,.8)+`<g transform="translate(120 214)"><ellipse cx="0" cy="0" rx="18" ry="7" fill="#fff"/><circle cx="-7" cy="-3" r="3.4" fill="#e2483d"/><circle cx="7" cy="-3" r="3.4" fill="#58b368"/></g>`+`<path class="anim-heart" d="M200 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffe3a1', '#fdf3d3', 'sw_grandma'); },
sw_family(){ return scene(sun(60,44,26)+cloud(310,40,.65)+roomA5('#f7e3c2','#d9b98a')+tableA5(200,226,1.1)+`<ellipse cx="200" cy="206" rx="24" ry="8" fill="#fff"/><circle cx="190" cy="202" r="4" fill="#e2483d"/><circle cx="210" cy="202" r="4" fill="#58b368"/>`+man(110,170,.9,'stand')+woman(160,174,.88)+a5bounce(kid(250,186,1,{who:'zain',expr:'laugh'}))+a5bounce(kid(310,190,.95,{who:'salma',expr:'laugh'}))+musicNote(330,90,.85,'#e2701d'), '#ffe3a1', '#fdf3d3', 'sw_family'); },
sw_garden(){ return scene(sun(200,64,34)+cloud(80,40,.65)+cloud(320,44,.6)+hills('#BEE8C9','#8FD0A0')+bigTree(70,110,.85)+bigTree(340,116,.8)+a5bounce(kid(140,182,1,{who:'zain',expr:'laugh'}))+a5bounce(kid(230,186,1,{who:'salma',expr:'laugh'}))+a5bounce(kid(300,190,.92,{who:'karim',expr:'laugh'}))+flowerA5(100,252,1)+flowerA5(330,254,.9,'#9a6fd0')+butterfly(200,110,'#ef7d9b',1)+`${[0,1,2,3,4,5,6].map(i=>`<circle cx="${110+i*30}" cy="262" r="6" fill="${['#e2483d','#f2c63c','#58b368','#3f8fbf','#9a6fd0','#ef7d9b','#e2701d'][i]}"/>`).join('')}`, '#aee3ff', '#e8f7ff', 'sw_garden'); },
/* ---------- الاعتذار بيصلّح كل حاجة (ap_) ---------- */
ap_cover(){ return scene(roomA5('#f7e3c2','#d9b98a')+tableA5(200,222,1)+drawingA5(200,204,1.1)+kid(110,182,1,{who:'salma',expr:'laugh'})+dina(300,182,1,{expr:'laugh'})+paintBoxA5(150,210,.9)+paintBoxA5(250,210,.9)+`<circle cx="60" cy="70" r="22" fill="#ffd34d"/>`, '#ffe3a1', '#fdf3d3', 'ap_cover'); },
ap_play(){ return scene(roomA5('#f7e3c2','#d9b98a')+tableA5(200,222,1)+drawingA5(200,204,1.1)+kid(110,182,1,{who:'salma',expr:'laugh'})+dina(300,182,1,{expr:'laugh'})+paintBoxA5(150,210,.9)+paintBoxA5(250,210,.9)+flowerA5(60,250,.9), '#ffe3a1', '#fdf3d3', 'ap_play'); },
ap_spill(){ return scene(roomA5('#f7e3c2','#d9b98a')+tableA5(200,222,1)+drawingA5(200,204,1)+`<g class="anim-descend" style="animation-duration:1.6s">${paintBoxA5(200,180,.95)}</g>`+`<g class="anim-stride" style="--stride:40px;--stridedur:2s"><g class="anim-walkbob" style="animation-duration:.3s">${kid(110,182,1,{who:'salma',expr:'laugh'})}</g></g>`+dina(310,182,1,{expr:'surprised'})+`<path d="M150 190 q-8 -6 -14 0" stroke="#e2483d" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#ffe3a1', '#fdf3d3', 'ap_spill'); },
ap_spill2(){ return scene(roomA5('#f7e3c2','#d9b98a')+tableA5(200,222,1)+drawingA5(200,204,1,{stained:true})+paintBoxA5(260,212,.9)+kid(110,182,1,{who:'salma',expr:'surprised'})+dina(310,182,1,{expr:'sad'})+`<path d="M180 196 q-6 8 0 14" stroke="#e2483d" stroke-width="4" fill="none" stroke-linecap="round"/>`, '#ffe3a1', '#fdf3d3', 'ap_spill2'); },
ap_cry(){ return scene(roomA5('#f7e3c2','#d9b98a')+tableA5(200,222,1)+drawingA5(200,204,1,{stained:true})+dina(280,182,1,{expr:'sad'})+`<path class="anim-tear" d="M272 168 q-3 8 0 12 q3 -4 0 -12" fill="#7ec3ee"/><path class="anim-tear" style="animation-delay:.9s" d="M288 168 q-3 8 0 12 q3 -4 0 -12" fill="#7ec3ee"/>`+kid(90,190,.9,{who:'salma',expr:'scared'})+`<path d="M120 150 q10 -8 20 0" stroke="#8a5a24" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#ffe3a1', '#fdf3d3', 'ap_cry'); },
ap_corner(){ return scene(roomA5('#e8dcc0','#c9b995')+`<rect x="290" y="40" width="90" height="198" fill="#d9c8a8"/>`+kid(300,182,.95,{who:'salma',expr:'sad'})+`<path d="M250 120 q-14 10 -10 26 q10 8 20 0 q6 -16 -10 -26Z" fill="#8a5a24" opacity=".25"/>`+`<ellipse cx="200" cy="120" rx="26" ry="16" fill="#fff" opacity=".9"/><circle cx="186" cy="128" r="4" fill="#fff" opacity=".9"/><path d="M192 122 q8 -6 16 0" stroke="#b5441d" stroke-width="2.4" fill="none"/>`+drawingA5(80,230,.8,{stained:true}), '#e8dcc0', '#d9c8a8', 'ap_corner'); },
ap_mama(){ return scene(roomA5('#f7e3c2','#d9b98a')+mama(150,172,1.05,{expr:'happy'})+kid(260,182,1,{who:'salma',expr:'sad'})+`<path class="anim-tear" d="M252 168 q-3 8 0 12 q3 -4 0 -12" fill="#7ec3ee"/>`+`<path class="anim-heart" d="M200 110 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`+flowerA5(330,250,.9), '#ffe3a1', '#fdf3d3', 'ap_mama'); },
ap_sorry(){ return scene(roomA5('#f7e3c2','#d9b98a')+kid(140,182,1,{who:'salma',expr:'sad'})+dina(280,182,1,{expr:'happy'})+`<path class="anim-heart" d="M210 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`+drawingA5(200,240,.9,{stained:true})+paintBoxA5(200,216,.85), '#ffe3a1', '#fdf3d3', 'ap_sorry'); },
ap_redraw(){ return scene(roomA5('#f7e3c2','#d9b98a')+tableA5(200,222,1)+drawingA5(200,204,1.1)+kid(110,182,1,{who:'salma',expr:'laugh'})+dina(300,182,1,{expr:'laugh'})+paintBoxA5(150,210,.9)+paintBoxA5(250,210,.9)+musicNote(330,90,.85,'#e2701d')+sparks([[200,90,2.4,'#ffd34d']]), '#ffe3a1', '#fdf3d3', 'ap_redraw'); },
ap_hang(){ return scene(roomA5('#f7e3c2','#d9b98a')+`<rect x="150" y="60" width="100" height="76" rx="4" fill="#fff" stroke="#c9a86a" stroke-width="3"/><circle cx="180" cy="86" r="10" fill="#ffd34d"/><path d="M170 116 q8 -16 16 -18 q6 10 14 12 q8 -8 16 -2 q6 8 2 16Z" fill="#5da352"/><circle cx="220" cy="92" r="5" fill="#ef7d9b"/><circle cx="200" cy="84" r="4.4" fill="#9a6fd0"/>`+kid(120,190,1,{who:'salma',expr:'laugh'})+dina(280,190,1,{expr:'laugh'})+mama(200,196,.9,{expr:'laugh'})+`<path class="anim-heart" d="M200 160 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffe3a1', '#fdf3d3', 'ap_hang'); },
/* ---------- مشاركة اللعبة (st_) ---------- */
st_cover(){ return scene(sun(60,44,26)+cloud(310,40,.7)+roomA5('#f7e3c2','#d9b98a')+kid(130,182,1,{who:'zain',expr:'laugh'})+kid(280,182,1,{who:'salma',expr:'laugh'})+toyCarA5(205,238,1.1)+`<path class="anim-heart" d="M205 130 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`+musicNote(90,100,.9,'#e2701d'), '#ffe3a1', '#fdf3d3', 'st_cover'); },
st_car(){ return scene(roomA5('#f7e3c2','#d9b98a')+kid(140,182,1.05,{who:'zain',expr:'laugh'})+`<g class="anim-stride" style="--stride:44px;--stridedur:3s">${toyCarA5(240,238,1.05)}</g>`+`<path d="M200 262 q30 -6 60 0" stroke="#c9a86a" stroke-width="4" fill="none"/>`+`<g font-size="15" fill="#e2483d" font-weight="bold"><text x="280" y="200">بيييب!</text></g>`, '#ffe3a1', '#fdf3d3', 'st_car'); },
st_mine(){ return scene(roomA5('#e8dcc0','#c9b995')+`<rect x="290" y="40" width="90" height="198" fill="#d9c8a8"/>`+kid(300,182,.95,{who:'zain',expr:'sad'})+toyCarA5(300,240,.9)+`<path d="M250 150 q-10 -6 -18 2" stroke="#8a5a24" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#e8dcc0', '#d9c8a8', 'st_mine'); },
st_ask(){ return scene(roomA5('#f7e3c2','#d9b98a')+kid(280,182,1,{who:'zain',expr:'sad'})+kid(120,182,1,{who:'salma',expr:'happy'})+toyCarA5(280,240,.9)+`<ellipse cx="200" cy="120" rx="30" ry="18" fill="#fff" opacity=".94"/><circle cx="186" cy="128" r="4" fill="#fff" opacity=".94"/><path d="M192 122 q8 -6 16 0" stroke="#b5441d" stroke-width="2.4" fill="none"/>`, '#ffe3a1', '#fdf3d3', 'st_ask'); },
st_alone(){ return scene(roomA5('#e8dcc0','#c9b995')+kid(90,190,.9,{who:'salma',expr:'sad'})+kid(280,182,1,{who:'zain',expr:'sad'})+toyCarA5(280,240,.9)+`<path d="M140 150 q-10 -6 -18 2 M240 150 q10 -6 18 2" stroke="#8a5a24" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#e8dcc0', '#d9c8a8', 'st_alone'); },
st_call(){ return scene(roomA5('#f7e3c2','#d9b98a')+kid(130,182,1,{who:'zain',expr:'happy',wave:true})+kid(290,186,.95,{who:'salma',expr:'surprised'})+toyCarA5(205,240,1)+`<path d="M160 130 q20 -12 40 0" stroke="#e2701d" stroke-width="3" fill="none" stroke-linecap="round"/>`+sparks([[205,100,2.4,'#ffd34d']]), '#ffe3a1', '#fdf3d3', 'st_call'); },
st_together(){ return scene(roomA5('#f7e3c2','#d9b98a')+kid(130,182,1,{who:'zain',expr:'laugh'})+kid(280,182,1,{who:'salma',expr:'laugh'})+`<g class="anim-stride" style="--stride:36px;--stridedur:3.2s">${toyCarA5(205,240,1)}</g>`+`<g font-size="15" fill="#e2483d" font-weight="bold"><text x="160" y="150">دورك... دوري!</text></g>`+musicNote(330,100,.85,'#e2701d'), '#ffe3a1', '#fdf3d3', 'st_together'); },
st_happy(){ return scene(sun(200,64,32)+roomA5('#f7e3c2','#d9b98a')+kid(130,182,1,{who:'zain',expr:'laugh'})+kid(280,182,1,{who:'salma',expr:'laugh'})+toyCarA5(205,240,1.05)+`<path class="anim-heart" d="M205 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`+`<path class="anim-heart" style="animation-delay:1.2s" d="M250 100 c-2.4 -5 -11 -5 -11 1 c0 5 6 7.6 11 11 c5 -3.4 11 -6 11 -11 c0 -6 -8.6 -6 -11 -1Z" fill="#f5a3ba"/>`+musicNote(90,110,1)+musicNote(320,100,.9,'#5da352'), '#ffe3a1', '#fdf3d3', 'st_happy'); },
};
Object.assign(ART, ART90_A5);


/* ================= A2 PRODUCTION CHARACTERS + SCENES =================
   Wave A2 of the 90 stories (g003, g004, g005, g006, g007, g008, g011,
   g012, g014, g015). Built on the player API in
   game_src/book_stories_90/src/index.html (scene/sun/cloud/moon/star5/
   hills/palm/sparks/leafP/bird/smallBird/butterfly/musicNote/bigTree/
   tower/well/man/woman/child/sleeper/donkey/camel/sheep/cow/dog/owl/
   soldier/cottage/alleyHouses/bunting/slipper/doorScene/horse/goat/
   rabbit/fox/cinderella/ummKhair/zumurrud/kid/lionSultan/mouse/memoCat/
   wolf/chick/hen/fishC/batC/qatra/crystal/ropeNet/hairMass/rapunzelHead/
   rapunzelFull/palmHand/waveBand/eyeP/browsP/mouthP) plus the A1 helpers.
   Merge: paste this whole file into src/index.html before the closing script tag (after
   the A1 blocks) — it only adds ART90_A2 + helpers, no edits elsewhere.
   Owner's rule (2026-11-28): animals keep REAL anatomy/proportions inside
   the warm style — no chibi distortion. Fairy-tale humans here are
   front-facing fictional characters (90-collection rule), never prophets.
   Mouths carry data-mouth="<who>" matching story.json talk ranges, so the
   player animates them ONLY while their words are spoken. */

/* ---- front-facing girl (نورا، جميلة، ياسمين، الأميرة، بياض الثلج، سلمى، سوسو، مرجانة) ----
   o: {who, expr, dress, hair:'braids'|'bun'|'loose'|'long'|'scarf', hairC, skin} */
function girlA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'girl', skin=o.skin||'#F2C094',
    dress=o.dress||'#EF7D9B', hairC=o.hairC||'#4A3220', hair=o.hair||'braids';
  const hairBack = hair==='loose'
    ?`<path d="M-16 -16 a16 16 0 0 1 32 0 l3 22 q-4 6 -8 0 l-2 -14 q-9 5 -18 0 l-2 14 q-4 6 -8 0Z" fill="${hairC}"/>`
    : hair==='long'
    ?`<path d="M-16 -16 a16 16 0 0 1 32 0 l4 34 q-6 8 -12 0 l-2 -22 q-8 4 -16 0 l-2 22 q-6 8 -12 0Z" fill="${hairC}"/>`
    : hair==='scarf'
    ?`<path d="M-17 -14 a17 17 0 0 1 34 0 l2 20 q-19 8 -38 0Z" fill="${hairC}"/>`
    :`<path d="M-16 -16 a16 16 0 0 1 32 0 l0 -2 a16 13 0 0 0 -32 0Z" fill="${hairC}"/>`;
  const hairFront = hair==='braids'
    ?`<path d="M-16 -12 q-5 16 0 30 M16 -12 q5 16 0 30" stroke="${hairC}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-15" cy="19" r="3.2" fill="#E2701D"/><circle cx="15" cy="19" r="3.2" fill="#E2701D"/><path d="M-16 -16 a16 16 0 0 1 32 0 l0 -3 a16 14 0 0 0 -32 0Z" fill="${hairC}"/>`
    : hair==='bun'
    ?`<circle cx="0" cy="-32" r="6.5" fill="${hairC}"/><path d="M-16 -16 a16 16 0 0 1 32 0 l0 -3 a16 14 0 0 0 -32 0Z" fill="${hairC}"/>`
    : hair==='scarf'
    ?`<path d="M-17 -13 a17 17 0 0 1 34 0 l0 3 q-17 7 -34 0Z" fill="${hairC}"/>`
    :`<path d="M-16 -16 a16 16 0 0 1 32 0 l0 -3 a16 14 0 0 0 -32 0Z" fill="${hairC}"/>`;
  const arms = o.wave
    ?`<path d="M-16 12 Q-26 4 -24 -8" stroke="${dress}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-24" cy="-10" r="4" fill="${skin}"/><path d="M16 12 Q24 22 22 34" stroke="${dress}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="22" cy="36" r="4" fill="${skin}"/>`
    :`<path d="M-16 12 Q-24 22 -21 34 M16 12 Q24 22 21 34" stroke="${dress}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-21" cy="36" r="4" fill="${skin}"/><circle cx="21" cy="36" r="4" fill="${skin}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-8 52 l-2 12 M8 52 l2 12" stroke="#5B4632" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="-9" cy="65" rx="6" ry="3.4" fill="#8A5A24"/><ellipse cx="9" cy="65" rx="6" ry="3.4" fill="#8A5A24"/>
    ${arms}
    <path d="M-16 6 L16 6 L25 56 L-25 56Z" fill="${dress}"/>
    <path d="M-16 6 Q0 14 16 6 L16 12 Q0 19 -16 12Z" fill="#fff" opacity=".28"/>
    <g class="anim-look"><circle cx="0" cy="-14" r="16.5" fill="${skin}"/>${hairBack}${hairFront}
    ${browsP(0,-21,6.6,expr,'#5B4632')}
    ${eyeP(-6.4,-14,3.1,expr)} ${eyeP(6.4,-14,3.1,expr,.5)}
    <path d="M0 -10.4 q2 2.4 0 4.4" stroke="#D99E63" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="-11" cy="-7" r="2.8" fill="#F5A3BA" opacity=".65"/><circle cx="11" cy="-7" r="2.8" fill="#F5A3BA" opacity=".65"/>
    ${mouthP(who,0,-3.6,expr,5)}</g></g>`;
}
/* ---- front-facing boy (سالم، كاي، سعد، الأمير، قاسم) ----
   o: {who, expr, shirt, hair:'curly'|'straight'|'cap', skin} */
function boyA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'boy', skin=o.skin||'#F2C094',
    shirt=o.shirt||'#2E9E97', hairC=o.hairC||'#4A3220', hair=o.hair||'curly';
  const hairTop = hair==='curly'
    ?`<circle cx="-11" cy="-24" r="7" fill="${hairC}"/><circle cx="0" cy="-27" r="8" fill="${hairC}"/><circle cx="11" cy="-24" r="7" fill="${hairC}"/><circle cx="-6" cy="-29" r="6.2" fill="${hairC}"/><circle cx="6" cy="-29" r="6.2" fill="${hairC}"/>`
    : hair==='cap'
    ?`<path d="M-16 -14 a16 16 0 0 1 32 0 l0 -3 a16 14 0 0 0 -32 0Z" fill="#C96F2E"/><rect x="-19" y="-17" width="38" height="5" rx="2.4" fill="#8A5A24"/>`
    :`<path d="M-15 -13 a15 15 0 0 1 30 -2 q-8 -4 -15 -3 q-13 1 -15 5Z" fill="${hairC}"/>`;
  const arms = o.wave
    ?`<path d="M-16 12 Q-26 4 -24 -8" stroke="${shirt}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-24" cy="-10" r="4" fill="${skin}"/><path d="M16 12 Q24 22 22 34" stroke="${shirt}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="22" cy="36" r="4" fill="${skin}"/>`
    :`<path d="M-16 12 Q-24 22 -21 34 M16 12 Q24 22 21 34" stroke="${shirt}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-21" cy="36" r="4" fill="${skin}"/><circle cx="21" cy="36" r="4" fill="${skin}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-9 50 l-2 14 M9 50 l2 14" stroke="#5B4632" stroke-width="6.4" stroke-linecap="round"/>
    <ellipse cx="-10" cy="65" rx="6" ry="3.4" fill="#8A5A24"/><ellipse cx="10" cy="65" rx="6" ry="3.4" fill="#8A5A24"/>
    ${arms}
    <path d="M-16 6 Q-18 32 -15 52 L15 52 Q18 32 16 6 Q0 -2 -16 6Z" fill="${shirt}"/>
    <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>${hairTop}
    ${browsP(0,-19,6.4,expr,'#5B4632')}
    ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
    <path d="M0 -9.6 q2 2.4 0 4.6" stroke="#D99E63" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    <circle cx="-10.6" cy="-6.4" r="2.9" fill="#F5A3BA" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#F5A3BA" opacity=".65"/>
    ${mouthP(who,0,-3.4,expr,5)}</g></g>`;
}
/* ---- adult man (السلطان، التاجر، زعيم اللصوص، علي بابا، العملاق، الفلاح، الشاب) ----
   o: {who, expr, robe, beard, crown, turban, hat, skin} */
function manA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'man', skin=o.skin||'#E8B57E',
    robe=o.robe||'#7A6A9A';
  const beard = o.beard
    ?`<path d="M-13 -2 q-2 16 5 24 q5 6 13 0 q7 -8 5 -24 q-6 6 -11 6 q-6 0 -12 -6Z" fill="${o.beardC||'#5B4632'}"/>` : '';
  const headTop = o.crown
    ?`<path d="M-14 -24 l-3 -10 l7 4 l4 -8 l4 8 l7 -4 l-3 10Z" fill="#F2C230" stroke="#D9A41C" stroke-width="1.4"/><circle cx="0" cy="-30" r="2.4" fill="#E2483D"/>`
    : o.turban
    ?`<path d="M-17 -12 a17 17 0 0 1 34 0 l0 4 q-17 7 -34 0Z" fill="${o.turbanC||'#F7F0E0'}"/><path d="M-17 -12 a17 17 0 0 1 34 0" fill="none" stroke="#D9C8A8" stroke-width="2.4"/><circle cx="0" cy="-24" r="3" fill="#E2483D"/>`
    : o.hat
    ?`<path d="M-17 -14 a17 17 0 0 1 34 0 l0 -3 a17 14 0 0 0 -34 0Z" fill="#C9B18C"/><rect x="-21" y="-17" width="42" height="5" rx="2.4" fill="#8A5A24"/>`
    :`<path d="M-16 -13 a16 16 0 0 1 32 0 l0 -3 a16 14 0 0 0 -32 0Z" fill="${o.hairC||'#3A2617'}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-10 56 l-2 10 M10 56 l2 10" stroke="#5B4632" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="-11" cy="67" rx="7" ry="3.6" fill="#5D4126"/><ellipse cx="11" cy="67" rx="7" ry="3.6" fill="#5D4126"/>
    <path d="M-19 10 Q-28 26 -24 44 M19 10 Q28 26 24 44" stroke="${robe}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="-24" cy="46" r="4.4" fill="${skin}"/><circle cx="24" cy="46" r="4.4" fill="${skin}"/>
    <path d="M-19 8 L19 8 L27 62 L-27 62Z" fill="${robe}"/>
    <path d="M-19 8 Q0 16 19 8 L19 15 Q0 22 -19 15Z" fill="#fff" opacity=".22"/>
    ${o.sash?`<path d="M-19 34 h38 l2 8 h-42Z" fill="#F2C230"/>`:''}
    <g class="anim-nod"><circle cx="0" cy="-13" r="17" fill="${skin}"/>${headTop}${beard}
    ${browsP(0,-20,6.8,expr,'#5B4632')}
    ${eyeP(-6.6,-13,3.1,expr)} ${eyeP(6.6,-13,3.1,expr,.5)}
    <path d="M0 -9.6 q2 2.4 0 4.6" stroke="#C08A4E" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    ${mouthP(who,0,-2.6,expr,5.2)}</g></g>`;
}
/* ---- adult woman (الملكة، الخالة، ست الشتا، الأم) ----
   o: {who, expr, dress, scarf, crown, whiteHair, skin} */
function ladyA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'lady', skin=o.skin||'#F2C094',
    dress=o.dress||'#7A6A9A';
  const headTop = o.crown
    ?`<path d="M-13 -23 l-3 -9 l6 3.4 l3.4 -7 l3.4 7 l6 -3.4 l-3 9Z" fill="#F2C230" stroke="#D9A41C" stroke-width="1.4"/>`
    : o.scarf
    ?`<path d="M-17 -13 a17 17 0 0 1 34 0 l2 22 q-19 9 -38 0Z" fill="${o.scarf}"/><path d="M-17 -12 a17 17 0 0 1 34 0 l0 3 q-17 7 -34 0Z" fill="${o.scarf}"/>`
    : o.whiteHair
    ?`<path d="M-16 -14 a16 16 0 0 1 32 0 l0 -3 a16 14 0 0 0 -32 0Z" fill="#E8E2D6"/><circle cx="0" cy="-30" r="6" fill="#E8E2D6"/>`
    :`<path d="M-16 -14 a16 16 0 0 1 32 0 l0 -3 a16 14 0 0 0 -32 0Z" fill="${o.hairC||'#3A2617'}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-19 8 L19 8 L26 62 L-26 62Z" fill="${dress}"/>
    <path d="M-19 8 Q0 15 19 8 L19 14 Q0 20 -19 14Z" fill="#fff" opacity=".22"/>
    <path d="M-18 12 Q-27 26 -23 42 M18 12 Q27 26 23 42" stroke="${dress}" stroke-width="8.6" fill="none" stroke-linecap="round"/>
    <circle cx="-23" cy="44" r="4" fill="${skin}"/><circle cx="23" cy="44" r="4" fill="${skin}"/>
    <g class="anim-nod"><circle cx="0" cy="-13" r="16" fill="${skin}"/>${headTop}
    ${browsP(0,-20,6.6,expr,'#5B4632')}
    ${eyeP(-6.2,-13,3,expr)} ${eyeP(6.2,-13,3,expr,.5)}
    <circle cx="-11" cy="-6.4" r="2.8" fill="#F5A3BA" opacity=".6"/><circle cx="11" cy="-6.4" r="2.8" fill="#F5A3BA" opacity=".6"/>
    ${mouthP(who,0,-3.4,expr,5)}</g></g>`;
}
/* ---- dwarf (قزم من الأقزام السبعة): short, big beard, pointed cap ---- */
function dwarfA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'dwarf', cap=o.cap||'#E2483D';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-7 34 l-2 8 M7 34 l2 8" stroke="#5B4632" stroke-width="5.4" stroke-linecap="round"/>
    <ellipse cx="-8" cy="43" rx="5" ry="2.8" fill="#5D4126"/><ellipse cx="8" cy="43" rx="5" ry="2.8" fill="#5D4126"/>
    <path d="M-14 4 L14 4 L18 36 L-18 36Z" fill="${o.shirt||'#5DA352'}"/>
    <path d="M-14 4 Q0 10 14 4 L14 10 Q0 15 -14 10Z" fill="#fff" opacity=".2"/>
    <path d="M-13 12 Q-20 20 -18 28 M13 12 Q20 20 18 28" stroke="${o.shirt||'#5DA352'}" stroke-width="6.4" fill="none" stroke-linecap="round"/>
    <circle cx="-18" cy="30" r="3.2" fill="#F2C094"/><circle cx="18" cy="30" r="3.2" fill="#F2C094"/>
    <g class="anim-nod"><circle cx="0" cy="-10" r="13.5" fill="#F2C094"/>
    <path d="M-13 -8 a13 13 0 0 1 26 0 l0 -4 a13 12 0 0 0 -26 0Z" fill="#E8E2D6"/>
    <path d="M-12 -16 q-3 -14 3 -22 q8 8 5 20 q-4 -3 -8 -2Z" fill="${cap}"/><circle cx="6" cy="-36" r="3" fill="#F2C230"/>
    <path d="M-11 0 q-2 13 4 19 q5 5 11 0 q6 -6 4 -19 q-5 5 -9 5 q-5 0 -10 -5Z" fill="#E8E2D6"/>
    ${browsP(0,-16,5.4,expr,'#8A8A8A')}
    ${eyeP(-5,-10,2.6,expr)} ${eyeP(5,-10,2.6,expr,.5)}
    ${mouthP(who,0,2,expr,4.2)}</g></g>`;
}

/* ---- the Beast (الوحش): big shaggy standing beast, kind eyes, small horns.
   Realistic bulk: broad chest, long arms, digitigrade-ish legs, mane. ---- */
function beastA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'beast', fur='#8A5A3A', furD='#6E4526', cream='#E8D9C0';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-16 44 l-3 20 M16 44 l3 20" stroke="${furD}" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="-18" cy="66" rx="9" ry="4.4" fill="${furD}"/><ellipse cx="18" cy="66" rx="9" ry="4.4" fill="${furD}"/>
    <g class="anim-breath"><ellipse cx="0" cy="18" rx="36" ry="32" fill="${fur}"/><ellipse cx="0" cy="30" rx="22" ry="20" fill="${cream}" opacity=".9"/></g>
    <path d="M-34 4 Q-48 22 -42 44 M34 4 Q48 22 42 44" stroke="${fur}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <circle cx="-43" cy="46" r="6" fill="${furD}"/><circle cx="43" cy="46" r="6" fill="${furD}"/>
    <g class="anim-wag" style="animation-duration:2.8s"><path d="M34 30 q18 4 16 -14" stroke="${furD}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
    <g class="anim-nod"><circle cx="0" cy="-26" r="26" fill="${furD}"/>
    <circle cx="-22" cy="-34" r="6" fill="${furD}"/><circle cx="22" cy="-34" r="6" fill="${furD}"/>
    <path d="M-24 -44 q-6 -10 2 -16 q6 8 3 15Z" fill="#D9C8A8"/><path d="M24 -44 q6 -10 -2 -16 q-6 8 -3 15Z" fill="#D9C8A8"/>
    <circle cx="0" cy="-24" r="21" fill="${fur}"/>
    <ellipse cx="0" cy="-14" rx="12" ry="9" fill="${cream}"/>
    <path d="M-4 -18 h8 l-4 5Z" fill="#5B4632"/>
    ${browsP(0,-32,10,expr,'#5B4632')}
    ${eyeP(-9,-28,4.4,expr)} ${eyeP(9,-28,4.4,expr,.5)}
    ${mouthP(who,0,-8,expr,7)}</g></g>`;
}
/* ---- Puss in Boots (القط أبو جزمة): slim grey tabby standing on hind legs,
   brown boots, feathered hat, belt + little bag. NOT memoCat (locked design). ---- */
function pussA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'puss', fur='#9AA5B1', dark='#7D8896', cream='#EEF1F4';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g class="anim-wag" style="animation-duration:2s"><path d="M20 34 q22 -2 24 -22" stroke="${dark}" stroke-width="6.4" fill="none" stroke-linecap="round"/></g>
    <path d="M-10 40 l-2 12 M10 40 l2 12" stroke="#8A5A24" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M-14 50 q-4 8 2 10 q10 2 12 -4 q1 -6 -4 -8Z" fill="#8A5A24"/><path d="M14 50 q4 8 -2 10 q-10 2 -12 -4 q-1 -6 4 -8Z" fill="#8A5A24"/>
    <g class="anim-breath"><ellipse cx="0" cy="20" rx="24" ry="26" fill="${fur}"/><ellipse cx="0" cy="28" rx="14" ry="16" fill="${cream}"/></g>
    <path d="M-22 14 q-8 -6 -14 -2 M22 14 q8 -6 14 -2" stroke="${dark}" stroke-width="3" fill="none"/>
    <path d="M-20 30 h40" stroke="#8A5A24" stroke-width="4"/><rect x="-4" y="27" width="8" height="7" rx="1.6" fill="#F2C230"/>
    <g transform="translate(30,32)"><rect x="-7" y="-6" width="14" height="16" rx="3" fill="#C9B18C"/><path d="M-7 -6 h14" stroke="#8A5A24" stroke-width="2.4"/></g>
    <path d="M-20 8 Q-28 18 -24 30 M20 8 Q28 18 24 30" stroke="${fur}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="-24" cy="32" r="4" fill="${cream}"/><circle cx="24" cy="32" r="4" fill="${cream}"/>
    <g class="anim-nod"><circle cx="0" cy="-12" r="16.5" fill="${fur}"/>
    <path d="M-14 -20 l-4 -13 l13 7Z" fill="${fur}"/><path d="M14 -20 l4 -13 l-13 7Z" fill="${fur}"/>
    <path d="M-12 -21 l-2 -7 l6 3.4Z" fill="#F5A3BA"/><path d="M12 -21 l2 -7 l-6 3.4Z" fill="#F5A3BA"/>
    <path d="M-14 -24 q14 -8 28 0 l-2 -6 q-12 -6 -24 0Z" fill="#6E4526"/><ellipse cx="0" cy="-28" rx="17" ry="6" fill="#6E4526"/><path d="M10 -32 q10 -8 14 -2 q-6 6 -12 6Z" fill="#E2701D"/>
    <path d="M-6 -27 q-2 -6 2 -9 M4 -27 q2 -6 -1 -9" stroke="${dark}" stroke-width="2.2" fill="none"/>
    <ellipse cx="0" cy="-2" rx="8.6" ry="6.6" fill="${cream}"/>
    ${eyeP(-7,-12,3.6,expr)} ${eyeP(7,-12,3.6,expr,.5)}
    <g transform="translate(-7,-12)"><ellipse rx="3.6" ry="4.2" fill="none" stroke="#3F7A3A" stroke-width="1" opacity=".5"/></g>
    <g transform="translate(7,-12)"><ellipse rx="3.6" ry="4.2" fill="none" stroke="#3F7A3A" stroke-width="1" opacity=".5"/></g>
    <path d="M-1.8 -4.6 h3.6 l-1.8 2.8Z" fill="#EF7D9B"/>
    ${mouthP(who,0,0,expr,4.6)}
    <path d="M-15 -2 h-6 M-15 1 l-5 2 M15 -2 h6 M15 1 l5 2" stroke="${dark}" stroke-width="1.1" stroke-linecap="round" opacity=".7"/></g></g>`;
}
/* ---- the Ugly Duckling (البطوط الرمادي): real duckling proportions —
   plump side-profile body, head turned to the viewer, short orange beak. ---- */
function ducklingA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'duckling', body=o.body||'#B9BDC4', wing=o.wing||'#9AA5B1';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-10 16 l-2 8 M8 16 l2 8" stroke="#E2701D" stroke-width="3.6" stroke-linecap="round"/>
    <g class="anim-breath"><ellipse cx="0" cy="2" rx="26" ry="15" fill="${body}"/></g>
    <g class="anim-flap" style="animation-duration:3.2s"><ellipse cx="4" cy="0" rx="15" ry="8" fill="${wing}"/></g>
    <path d="M24 -2 q12 -4 14 4 q-6 6 -14 2Z" fill="${wing}"/>
    <g transform="translate(-22,-10)">
      <circle cx="0" cy="0" r="12.5" fill="${body}"/>
      <path d="M-11 -4 l-9 3 9 4Z" fill="#E2701D"/>
      ${eyeP(-4.5,-3,2.8,expr)} ${eyeP(4.5,-3,2.8,expr,.5)}
      ${mouthP(who,0,5.4,expr,4)}
    </g></g>`;
}
/* ---- yellow sibling duckling (إخوات البطوط): same shape, yellow ---- */
function duckYA2(x,y,s,o){
  o=o||{}; return ducklingA2(x,y,s,{expr:o.expr||'happy',who:o.who||'sibling',body:'#FFD93B',wing:'#F2C63C'});
}
/* ---- the Swan (البجعة البيضا): long S-neck, real swan proportions ---- */
function swanA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'swan';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path class="anim-swim" d="M-4 18 q30 6 60 0 q-30 8 -60 0Z" fill="#BDE6FF" opacity=".7"/>
    <g class="anim-breath"><ellipse cx="0" cy="4" rx="32" ry="16" fill="#F7F7F2"/></g>
    <g class="anim-flap" style="animation-duration:4s"><path d="M-6 -4 q-16 -10 -26 -2 q8 12 24 10Z" fill="#E8E8E0"/></g>
    <path d="M28 0 q10 -2 12 6" stroke="#E8E8E0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M-28 0 Q-34 -22 -26 -38 Q-18 -46 -12 -38" stroke="#F7F7F2" stroke-width="11" fill="none" stroke-linecap="round"/>
    <g transform="translate(-14,-42)">
      <ellipse cx="0" cy="0" rx="10" ry="8" fill="#F7F7F2"/>
      <path d="M-9 -1 l-11 3 11 4Z" fill="#E2701D"/><circle cx="-17" cy="0" r="1.8" fill="#4A3226"/>
      ${eyeP(-3,-3,2.6,expr)} ${eyeP(4,-3,2.6,expr,.5)}
      ${mouthP(who,0,4.6,expr,3.8)}
    </g></g>`;
}
/* ---- kind songbird (العصفورة الطيبة): perched, orange breast, talking beak ---- */
function songBirdA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'bird', c=o.c||'#3F8FBF';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-30 22 h60" stroke="#8A5A24" stroke-width="5" stroke-linecap="round"/>
    <path d="M-2 12 l-1 9 M6 12 l1 9" stroke="#8A5A24" stroke-width="2.6" stroke-linecap="round"/>
    <g class="anim-flap" style="animation-duration:2.4s"><path d="M4 0 q14 0 18 10 q-12 3 -18 -3Z" fill="${c}"/></g>
    <ellipse class="anim-breath" cx="0" cy="0" rx="14" ry="11" fill="${c}"/>
    <ellipse cx="2" cy="4" rx="8" ry="6" fill="#F5A623" opacity=".85"/>
    <g transform="translate(-12,-8)">
      <circle cx="0" cy="0" r="8.5" fill="${c}"/>
      <path d="M-8 -1 l-7 2.4 7 3Z" fill="#E2701D"/>
      ${eyeP(-2,-2,2,expr)}
      ${mouthP(who,0,4,expr,3)}
    </g>
    <path d="M12 4 q10 4 12 12" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
}
/* ---- the talking Oven (الفرن): brick arch, fire glow, face on its front ---- */
function ovenA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'oven';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-34" width="92" height="76" rx="8" fill="#B98A54"/>
    <path d="M-46 -26 h92 M-46 -8 h92 M-46 10 h92" stroke="#8A5A24" stroke-width="2.4" opacity=".6"/>
    <rect x="-46" y="-44" width="92" height="12" rx="5" fill="#8A5A24"/>
    <g transform="translate(-28,-50)"><ellipse cx="0" cy="0" rx="12" ry="7" fill="#E8C87A"/><path d="M-10 0 q10 -7 20 0" stroke="#B97A1E" stroke-width="2.4" fill="none"/></g>
    <g transform="translate(26,-50)"><ellipse cx="0" cy="0" rx="11" ry="6.4" fill="#E8C87A"/><path d="M-9 0 q9 -6 18 0" stroke="#B97A1E" stroke-width="2.4" fill="none"/></g>
    <path d="M-26 42 a26 24 0 0 1 52 0Z" fill="#4A3226"/>
    <g class="anim-glow"><path d="M-16 42 q-4 -12 2 -20 q3 8 8 10 q2 -8 8 -12 q4 10 0 22Z" fill="#E2701D"/></g>
    <path d="M-26 42 a26 24 0 0 1 52 0" fill="none" stroke="#6E4526" stroke-width="3.4"/>
    ${browsP(0,-26,11,expr,'#5B4632')}
    ${eyeP(-11,-18,3.6,expr)} ${eyeP(11,-18,3.6,expr,.5)}
    ${mouthP(who,0,-8,expr,6)}</g>`;
}
/* ---- the talking Apple Tree (شجرة التفاح): face on the trunk, red apples ---- */
function treeA2(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'tree';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-9 62 Q-7 20 -4 -18 M9 62 Q7 22 4 -16" stroke="#8A5A24" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M-4 -6 Q-26 -18 -38 -12 M4 -10 Q24 -24 40 -16" stroke="#8A5A24" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g class="anim-sway"><ellipse cx="0" cy="-44" rx="56" ry="36" fill="#5DA352"/><ellipse cx="-36" cy="-28" rx="32" ry="22" fill="#6DB45E"/><ellipse cx="36" cy="-30" rx="34" ry="23" fill="#4E9B47"/></g>
    <circle cx="-24" cy="-44" r="6.4" fill="#E2483D"/><circle cx="18" cy="-56" r="6.4" fill="#E2483D"/><circle cx="34" cy="-38" r="5.6" fill="#E2483D"/><circle cx="-40" cy="-30" r="5.4" fill="#E2483D"/><circle cx="4" cy="-34" r="5.8" fill="#E2483D"/>
    <path class="anim-leaf" d="M-52 -8 q8 -7 14 0 q-6 9 -14 0Z" fill="#7FBF5F"/>
    ${browsP(0,16,9,expr,'#5B4632')}
    ${eyeP(-8,24,3.4,expr)} ${eyeP(8,24,3.4,expr,.5)}
    ${mouthP(who,0,34,expr,5.4)}</g>`;
}
/* ---- the Snow Queen (ملكة الثلج): tall, pale, ice-blue gown + ice crown.
   No talk ranges in her story — static smile, no data-mouth. ---- */
function snowQueenA2(x,y,s,o){
  /* FIX 2026-11-29: was pale-on-pale (gown #BFE6F7 on ice-blue sky/palace —
     the queen was nearly invisible in sq_palace). Deep violet-blue gown +
     gold crown + outlined hair so she reads against ice. */
  o=o||{}; const expr=o.expr||'calm', skin='#F2E6FF', gown='#5B6ABF';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-20 6 L20 6 L30 62 L-30 62Z" fill="${gown}" stroke="#3A4A8A" stroke-width="1.5"/>
    <path d="M-20 6 Q0 14 20 6 L20 14 Q0 21 -20 14Z" fill="#fff" opacity=".75"/>
    <path d="M-14 -30 l-3 -12 l7 5 l4 -10 l4 10 l7 -5 l-3 12Z" fill="#F2C230" stroke="#B97A1E" stroke-width="1.6"/>
    <path d="M-16 30 Q-28 44 -24 58 M16 30 Q28 44 24 58" stroke="${gown}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="-24" cy="60" r="4" fill="${skin}"/><circle cx="24" cy="60" r="4" fill="${skin}"/>
    <g class="anim-nod"><circle cx="0" cy="-14" r="15.5" fill="${skin}"/>
    <path d="M-15 -14 a15 15 0 0 1 30 0 l4 34 q-6 8 -12 0 l-2 -22 q-8 4 -16 0 l-2 22 q-6 8 -12 0Z" fill="#DCE9F7" stroke="#7FB2E8" stroke-width="1.2"/>
    ${browsP(0,-20,6.4,expr,'#7A8AA0')}
    ${eyeP(-6,-14,3,expr)} ${eyeP(6,-14,3,expr,.5)}
    <path d="M-5 -5 q5 4 10 0" stroke="#8A6A9A" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></g>`;
}
/* ---- tiny princess for the crowd of twelve (no mouth — chorus dolls) ---- */
function princessDoll(x,y,s,c){
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-9 4 L9 4 L15 34 L-15 34Z" fill="${c}"/>
    <circle cx="0" cy="-8" r="8.5" fill="#F2C094"/>
    <path d="M-8.5 -8 a8.5 8.5 0 0 1 17 0 l0 -2 a8.5 7.5 0 0 0 -17 0Z" fill="#6B4226"/>
    <circle cx="0" cy="-17.5" r="3.4" fill="#F2C230"/>
    <circle cx="-3.4" cy="-8" r="1.1" fill="#33241A"/><circle cx="3.4" cy="-8" r="1.1" fill="#33241A"/>
    <path d="M-2.6 -3.4 q2.6 2.4 5.2 0" stroke="#8A4A2A" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>`;
}

/* ---- scenery helpers (A2) ---- */
function redShoe(x,y,s,rot){ return `<g transform="translate(${x} ${y}) rotate(${rot||0}) scale(${s})">
  <path d="M-26 4 q-2 -12 8 -14 q22 -2 34 4 q8 5 2 10 q-18 6 -44 0Z" fill="#E2483D"/>
  <path d="M-26 4 q22 4 44 0 l0 4 q-22 4 -44 0Z" fill="#B03A2E"/>
  <circle cx="6" cy="-4" r="3.4" fill="#FFD34D"/><path d="M-18 -8 l-4 -6 M-6 -10 l-2 -7 M8 -9 l2 -6" stroke="#FFD34D" stroke-width="2.2" stroke-linecap="round"/>
  <path class="anim-spark" d="M30 -12 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" fill="#FFD34D"/></g>`; }
function castleA2(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-104" y="-30" width="208" height="92" fill="#E6D3A3"/>
  <path d="M-104 -30 h208 l-12 -16 h-184Z" fill="#CAA25E"/>
  <rect x="-128" y="-88" width="52" height="150" fill="#DCC084"/><path d="M-128 -88 a26 22 0 0 1 52 0Z" fill="#B5441D"/>
  <rect x="76" y="-88" width="52" height="150" fill="#DCC084"/><path d="M76 -88 a26 22 0 0 1 52 0Z" fill="#B5441D"/>
  <rect x="-30" y="-118" width="60" height="180" fill="#E6D3A3"/><path d="M-30 -118 a30 24 0 0 1 60 0Z" fill="#B5441D"/>
  <rect x="-116" y="-52" width="16" height="20" rx="7" fill="#7EC3EE"/><rect x="100" y="-52" width="16" height="20" rx="7" fill="#7EC3EE"/>
  <rect x="-8" y="-70" width="16" height="22" rx="7" fill="#7EC3EE"/><rect x="-52" y="6" width="18" height="22" rx="3" fill="#7EC3EE"/><rect x="34" y="6" width="18" height="22" rx="3" fill="#7EC3EE"/>
  <path d="M-16 62 a16 16 0 0 1 32 0Z" fill="#8A5A24"/><rect x="-16" y="62" width="32" height="0" fill="none"/>
  <path d="M-102 -104 v-22 M102 -104 v-22 M0 -138 v-24" stroke="#8A5A24" stroke-width="3"/>
  <path d="M-102 -126 h20 l-10 10Z M102 -126 h20 l-10 10Z M0 -162 h22 l-11 11Z" fill="#E2483D"/></g>`; }
function icePalace(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-120 62 L-88 -40 L-52 62Z" fill="#BFE6F7"/><path d="M-52 62 L-20 -70 L12 62Z" fill="#DFF3FF"/>
  <path d="M12 62 L52 -44 L92 62Z" fill="#BFE6F7"/><path d="M-88 -40 l-8 -22 M-20 -70 l-8 -24 M52 -44 l-8 -20" stroke="#8FCBE8" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M-28 62 a28 26 0 0 1 56 0Z" fill="#2F6A96"/><path d="M-28 62 a28 26 0 0 1 56 0" fill="none" stroke="#8FCBE8" stroke-width="3"/>
  <rect x="-24" y="30" width="12" height="32" rx="5" fill="#DFF3FF"/><rect x="12" y="30" width="12" height="32" rx="5" fill="#DFF3FF"/>
  <circle class="anim-spark" cx="-60" cy="-10" r="2.6" fill="#fff"/><circle class="anim-spark" cx="30" cy="-20" r="2.2" fill="#fff" style="animation-delay:.8s"/><circle class="anim-spark" cx="70" cy="10" r="2.4" fill="#fff" style="animation-delay:1.4s"/></g>`; }
function caveA2(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-110 62 L-84 -34 Q0 -78 84 -34 L110 62Z" fill="#9C8D7D"/>
  <path d="M-110 62 L-84 -34 Q-40 -58 0 -58 L0 62Z" fill="#B3A696"/>
  <path d="M-52 62 V-6 Q-52 -38 0 -38 Q52 -38 52 -6 V62Z" fill="#3A2F28"/>
  <path d="M-40 62 V0 Q-40 -24 0 -24 Q40 -24 40 0 V62Z" fill="#2C231E"/>
  <circle cx="-76" cy="34" r="9" fill="#8A7A68"/><circle cx="84" cy="44" r="11" fill="#8A7A68"/><circle cx="60" cy="-20" r="7" fill="#B3A696"/>
  <path d="M-96 62 q-4 -16 2 -28 M100 62 q4 -14 -2 -26" stroke="#4E9B47" stroke-width="5" fill="none" stroke-linecap="round"/></g>`; }
function marketStall(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-58 -30 h116 l-10 -22 h-96Z" fill="#E2483D"/><path d="M-58 -30 h116" stroke="#B03A2E" stroke-width="3"/>
  <path d="M-52 -8 v40 M52 -8 v40" stroke="#8A5A24" stroke-width="6" stroke-linecap="round"/>
  <rect x="-56" y="-8" width="112" height="40" rx="5" fill="#A9743F"/>
  <circle cx="-34" cy="-18" r="7" fill="#E2483D"/><circle cx="-14" cy="-18" r="7" fill="#F2C230"/><circle cx="6" cy="-18" r="7" fill="#E2701D"/><circle cx="26" cy="-18" r="7" fill="#7FBF5F"/><circle cx="44" cy="-18" r="7" fill="#EF7D9B"/>
  <path d="M-44 22 q12 -8 24 0 q12 -8 24 0" stroke="#E8C87A" stroke-width="3" fill="none"/></g>`; }
function bridgeA2(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-130 30 Q0 -46 130 30 L130 52 Q0 -24 -130 52Z" fill="#C9B18C"/>
  <path d="M-130 30 Q0 -46 130 30" fill="none" stroke="#8A5A24" stroke-width="4"/>
  <path d="M-110 14 v-14 M-70 -2 v-16 M-30 -12 v-16 M10 -12 v-16 M50 -2 v-16 M90 14 v-14" stroke="#8A5A24" stroke-width="4" stroke-linecap="round"/>
  <path d="M-120 -2 Q0 -44 120 -2" fill="none" stroke="#8A5A24" stroke-width="3"/></g>`; }
function bedTall(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-86" y="34" width="172" height="12" rx="4" fill="#8A5A24"/>
  <rect x="-82" y="44" width="10" height="14" fill="#8A5A24"/><rect x="72" y="44" width="10" height="14" fill="#8A5A24"/>
  <g>${[0,1,2,3,4].map(i=>`<rect x="-80" y="${18-i*7}" width="160" height="8" rx="4" fill="${['#F7E3B0','#E8A3C8','#BFE6F7','#C9E8B0','#F2C230'][i]}"/>`).join('')}</g>
  <rect x="-80" y="-28" width="160" height="12" rx="6" fill="#FFF7DD"/>
  <ellipse cx="-58" cy="-28" rx="18" ry="9" fill="#FFF7DD"/><circle cx="58" cy="-34" r="4" fill="#7FBF5F"/>
  <circle cx="0" cy="-46" r="5" fill="#7FBF5F"/><circle cx="0" cy="-46" r="2" fill="#4E9B47"/></g>`; }
function jarsA2(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <g transform="translate(-64,0)"><path d="M-26 30 q-6 -34 6 -48 q4 -8 20 -8 q16 0 20 8 q12 14 6 48 q-4 14 -26 14 q-22 0 -26 -14Z" fill="#B98A54"/><path d="M-12 -26 h24" stroke="#8A5A24" stroke-width="4"/><path d="M-20 6 q20 8 40 0" stroke="#8A5A24" stroke-width="2.6" fill="none"/></g>
  <g transform="translate(0,-8) scale(1.14)"><path d="M-26 30 q-6 -34 6 -48 q4 -8 20 -8 q16 0 20 8 q12 14 6 48 q-4 14 -26 14 q-22 0 -26 -14Z" fill="#A9743F"/><path d="M-12 -26 h24" stroke="#8A5A24" stroke-width="4"/><path d="M-20 6 q20 8 40 0" stroke="#8A5A24" stroke-width="2.6" fill="none"/></g>
  <g transform="translate(64,0)"><path d="M-26 30 q-6 -34 6 -48 q4 -8 20 -8 q16 0 20 8 q12 14 6 48 q-4 14 -26 14 q-22 0 -26 -14Z" fill="#C9B18C"/><path d="M-12 -26 h24" stroke="#8A5A24" stroke-width="4"/><path d="M-20 6 q20 8 40 0" stroke="#8A5A24" stroke-width="2.6" fill="none"/></g></g>`; }
function carriageA2(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <circle cx="-52" cy="34" r="17" fill="#8A5A24"/><circle cx="-52" cy="34" r="7" fill="#DFF3FF"/>
  <circle cx="52" cy="34" r="17" fill="#8A5A24"/><circle cx="52" cy="34" r="7" fill="#DFF3FF"/>
  <path d="M-58 30 q-4 -40 22 -52 q26 -10 44 4 q14 12 10 30 q-4 14 -20 18 q-44 8 -56 0Z" fill="#F7F7F2"/>
  <path d="M-36 -18 q22 -10 44 4" stroke="#BFE6F7" stroke-width="4" fill="none"/>
  <rect x="-14" y="-6" width="28" height="22" rx="6" fill="#BFE6F7"/><rect x="-10" y="-2" width="20" height="14" rx="4" fill="#DFF3FF"/>
  <path d="M58 18 q22 -4 30 6" stroke="#8A5A24" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle class="anim-spark" cx="-30" cy="-30" r="2.4" fill="#fff"/><circle class="anim-spark" cx="20" cy="-34" r="2" fill="#fff" style="animation-delay:.7s"/></g>`; }
function boatA2(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-52 0 q52 14 104 0 l-10 18 q-42 9 -84 0Z" fill="#8A5A24"/>
  <path d="M-52 0 q52 14 104 0" stroke="#6E4526" stroke-width="4" fill="none"/>
  <line x1="0" y1="-2" x2="0" y2="-52" stroke="#6E4517" stroke-width="4.4"/>
  <path d="M0 -50 Q30 -26 2 -6 Q22 -28 0 -50Z" fill="#FFF7DD"/><path d="M-2 -46 Q-26 -26 -2 -8 Q-18 -28 -2 -46Z" fill="#F3E2B8"/></g>`; }
function carA2(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-52" y="-6" width="104" height="22" rx="10" fill="#E2483D"/>
  <path d="M-34 -6 q0 -22 18 -22 h20 q16 0 18 22Z" fill="#E2483D"/>
  <rect x="-26" y="-24" width="18" height="16" rx="3" fill="#BFE6F7"/><rect x="0" y="-24" width="18" height="16" rx="3" fill="#BFE6F7"/>
  <circle cx="-30" cy="18" r="11" fill="#4A3226"/><circle cx="-30" cy="18" r="4.6" fill="#D9D9D9"/>
  <circle cx="32" cy="18" r="11" fill="#4A3226"/><circle cx="32" cy="18" r="4.6" fill="#D9D9D9"/>
  <circle cx="52" cy="2" r="4" fill="#FFD34D"/></g>`; }
function roseBush(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="-8" rx="42" ry="30" fill="#4E9B47"/><ellipse cx="-28" cy="6" rx="24" ry="18" fill="#5DA352"/><ellipse cx="28" cy="6" rx="24" ry="18" fill="#5DA352"/>
  <circle cx="-18" cy="-18" r="7" fill="#E2483D"/><circle cx="8" cy="-26" r="7" fill="#E2483D"/><circle cx="26" cy="-12" r="6.4" fill="#EF7D9B"/><circle cx="-4" cy="-6" r="6" fill="#E2483D"/><circle cx="-34" cy="2" r="5.4" fill="#EF7D9B"/></g>`; }
function goldPile(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="12" rx="52" ry="12" fill="#C9A86A"/>
  <circle cx="-26" cy="0" r="10" fill="#F2C230" stroke="#D9A41C" stroke-width="2"/><circle cx="0" cy="-8" r="10" fill="#F2C230" stroke="#D9A41C" stroke-width="2"/><circle cx="26" cy="0" r="10" fill="#F2C230" stroke="#D9A41C" stroke-width="2"/>
  <circle cx="-12" cy="-20" r="9" fill="#F2C230" stroke="#D9A41C" stroke-width="2"/><circle cx="12" cy="-18" r="9" fill="#F2C230" stroke="#D9A41C" stroke-width="2"/>
  <circle cx="0" cy="-30" r="8" fill="#F2C230" stroke="#D9A41C" stroke-width="2"/>
  <circle class="anim-spark" cx="-30" cy="-16" r="2.4" fill="#FFF7DD"/><circle class="anim-spark" cx="28" cy="-22" r="2" fill="#FFF7DD" style="animation-delay:.8s"/></g>`; }
function thiefA2(x,y,s,o){
  o=o||{}; return manA2(x,y,s,{who:o.who||'thief',expr:o.expr||'happy',robe:o.robe||'#5B4632',turban:true,turbanC:'#3A2F28',beard:true,beardC:'#2C231E',skin:'#D99E63'});
}

const ART90_A2={
/* ---------- الحذاء الأحمر الراقص (rs_) — نورا + الست عزيزة ---------- */
rs_cover(){ return scene(sun(52,44,26)+alleyHouses()+bunting()+girlA2(170,168,1.06,{who:'nora',expr:'laugh',dress:'#E2483D',hair:'braids'})+redShoe(146,236,1.15,-14)+redShoe(196,238,1.15,10)+musicNote(96,110,1)+musicNote(316,100,1)+butterfly(320,140,'#EF7D9B',.9), '#aee3ff', '#e8f7ff', 'rs_cover'); },
rs_home(){ return scene(sun(52,44,26)+alleyHouses()+girlA2(140,170,1.02,{who:'nora',dress:'#EF7D9B',hair:'braids'})+zumurrud(268,168,.98,{expr:'happy'})+`<g transform="translate(196 246) rotate(-8)"><path d="M-16 0 q-2 -10 6 -12 q14 -2 20 2 q4 4 -2 8 q-12 4 -24 2Z" fill="#8A6A42"/></g>`+butterfly(330,120,'#7EC3EE',.85), '#aee3ff', '#e8f7ff', 'rs_home'); },
rs_market(){ return scene(sun(52,44,26)+alleyHouses()+marketStall(96,190,1)+marketStall(308,196,.92)+girlA2(200,168,1.04,{who:'nora',expr:'surprised',dress:'#EF7D9B',hair:'braids'})+redShoe(200,176,1.3,-6)+sparks([[200,140,3],[160,170,2.2,'#fff',.7],[240,170,2.2,'#fff',1.2]]), '#ffe3a1', '#fdf3d3', 'rs_market'); },
rs_proud(){ return scene(sun(52,44,26)+alleyHouses()+girlA2(200,164,1.08,{who:'nora',expr:'happy',dress:'#EF7D9B',hair:'braids',wave:true})+redShoe(176,234,1.15,-12)+redShoe(224,236,1.15,8)+man(96,180,.72,'stand')+woman(306,182,.7)+sparks([[200,110,2.6]]), '#aee3ff', '#e8f7ff', 'rs_proud'); },
rs_dance(){ return scene(sun(52,44,26)+alleyHouses()+`<g class="anim-walkbob" style="animation-duration:.3s">${girlA2(200,160,1.1,{who:'nora',expr:'surprised',dress:'#EF7D9B',hair:'braids'})}</g>`+redShoe(172,232,1.2,-20)+redShoe(228,234,1.2,14)+musicNote(120,100,1.1)+musicNote(290,90,1)+musicNote(320,150,.8,'#E2701D')+`<path d="M96 240 q10 -8 20 0 M286 244 q10 -8 20 0" stroke="#C9A86A" stroke-width="3.4" fill="none"/>`, '#ffe3a1', '#fdf3d3', 'rs_dance'); },
rs_tired(){ return scene(sun(340,52,26)+cloud(80,44,.65)+bridgeA2(200,252,.9)+palm(52,220,.7)+palm(352,216,.62)+`<g class="anim-walkbob" style="animation-duration:.5s">${girlA2(200,158,1.04,{who:'nora',expr:'sad',dress:'#EF7D9B',hair:'braids'})}</g>`+redShoe(176,232,1.15,-16)+redShoe(224,234,1.15,12)+man(96,196,.6,'stand')+woman(308,198,.58), '#ffe3a1', '#fdf3d3', 'rs_tired'); },
rs_grandma(){ return scene(sun(52,44,26)+alleyHouses()+bigTree(330,110,.8)+girlA2(150,170,1,{who:'nora',expr:'sad',dress:'#EF7D9B',hair:'braids'})+zumurrud(258,168,1,{who:'zumurrud',expr:'happy'})+`<path d="M196 150 q14 -10 28 0" stroke="#8A5A24" stroke-width="3.4" fill="none"/>`, '#aee3ff', '#e8f7ff', 'rs_grandma'); },
rs_rest(){ return scene(sun(330,52,26)+cloud(80,44,.6)+hills('#CDE6A5','#A9D18A')+bigTree(80,120,.9)+girlA2(200,176,.98,{who:'nora',expr:'happy',dress:'#EF7D9B',hair:'braids'})+redShoe(248,248,1,-8)+redShoe(270,250,.9,6)+butterfly(120,120,'#EF7D9B',.9), '#aee3ff', '#fdf3d3', 'rs_rest'); },
rs_give(){ return scene(sun(52,44,26)+alleyHouses()+bunting()+girlA2(140,168,1.04,{who:'nora',expr:'happy',dress:'#EF7D9B',hair:'braids',wave:true})+girlA2(268,178,.88,{who:'girl2',expr:'laugh',dress:'#7FB2E8',hair:'bun'})+redShoe(204,220,1.1,-6)+`<path class="anim-heart" d="M204 128 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#EF7D9B"/>`, '#ffe3a1', '#fdf3d3', 'rs_give'); },
/* ---------- الأميرات الاثنتا عشرة والرقص السري (tp_) ---------- */
tp_cover(){ return scene(sun(62,52,28)+cloud(310,42,.7)+castleA2(200,190,1)+princessDoll(80,238,.9,'#EF7D9B')+princessDoll(120,244,.85,'#7FB2E8')+princessDoll(160,238,.9,'#58B368')+princessDoll(200,244,.85,'#F2C230')+princessDoll(240,238,.9,'#9B7EDE')+princessDoll(280,244,.85,'#E2701D')+princessDoll(320,238,.9,'#4FB3E8')+musicNote(110,110,1)+musicNote(300,100,1), '#aee3ff', '#e8f7ff', 'tp_cover'); },
tp_palace(){ return scene(sun(62,52,28)+castleA2(200,196,.9)+manA2(84,172,1.02,{who:'sultan',robe:'#7A6A9A',crown:true,beard:true})+boyA2(318,182,.98,{who:'salim',shirt:'#5DA352',hair:'straight'})+princessDoll(140,232,.85,'#EF7D9B')+princessDoll(176,238,.8,'#7FB2E8')+princessDoll(212,232,.85,'#58B368')+princessDoll(248,238,.8,'#F2C230'), '#ffe3a1', '#fdf3d3', 'tp_palace'); },
tp_shoes(){ return scene(sun(52,44,26)+cloud(300,40,.65)+hills('#BEE8C9','#8FD0A0')+manA2(120,168,1.06,{who:'sultan',expr:'surprised',robe:'#7A6A9A',crown:true,beard:true})+`<g transform="translate(230 240)"><path d="M-40 0 q-3 -10 5 -12 q16 -2 24 2 q5 4 -2 8 q-14 4 -27 2Z" fill="#8A6A42"/><path d="M10 4 q-3 -10 5 -12 q16 -2 24 2 q5 4 -2 8 q-14 4 -27 2Z" fill="#8A6A42"/><path d="M-14 18 q-2 -8 5 -10 q12 -2 18 2 q4 3 -2 7 q-11 3 -21 1Z" fill="#A9743F"/></g>`+princessDoll(316,228,.85,'#EF7D9B')+princessDoll(348,234,.8,'#7FB2E8'), '#aee3ff', '#e8f7ff', 'tp_shoes'); },
tp_puzzle(){ return scene(sun(52,44,26)+cloud(300,40,.6)+castleA2(200,200,.8)+manA2(130,170,1.04,{who:'sultan',expr:'surprised',robe:'#7A6A9A',crown:true,beard:true})+`<g font-size="22" fill="#8A5A24" font-weight="bold"><text x="300" y="96">؟</text></g>`+princessDoll(250,232,.85,'#EF7D9B')+princessDoll(290,238,.8,'#58B368')+princessDoll(326,232,.85,'#F2C230'), '#ffe3a1', '#fdf3d3', 'tp_puzzle'); },
tp_salim(){ return scene(sun(62,52,28)+cloud(310,42,.7)+hills('#CDE6A5','#A9D18A')+bigTree(90,120,.95)+bigTree(330,110,.85)+boyA2(200,170,1.06,{who:'salim',expr:'happy',shirt:'#5DA352',hair:'straight'})+roseBush(130,232,.8)+roseBush(280,236,.7)+butterfly(150,120,'#EF7D9B',.9)+butterfly(260,100,'#7EC3EE',.85), '#aee3ff', '#fdf3d3', 'tp_salim'); },
tp_cloak(){ return scene(sun(52,44,26)+cloud(300,40,.6)+hills('#E8D9A0','#D9BD7F')+zumurrud(130,170,1.04,{who:'zumurrud',expr:'happy'})+boyA2(268,172,1.02,{who:'salim',expr:'surprised',shirt:'#5DA352',hair:'straight'})+`<g transform="translate(196 150) rotate(8)"><path d="M-30 -18 q30 -12 60 0 l-4 44 q-26 10 -52 0Z" fill="#7A6A9A"/><path d="M-30 -18 q30 -12 60 0" stroke="#5B4A7A" stroke-width="3" fill="none"/></g>`+sparks([[196,110,2.6],[150,150,2,'#fff',.7]]), '#ffe3a1', '#fdf3d3', 'tp_cloak'); },
tp_bed(){ return scene(moon(330,46,20)+star5(70,44,8)+star5(150,30,7,'#fff',.6)+`<rect x="60" y="150" width="280" height="90" rx="10" fill="#8A5A24"/><rect x="70" y="120" width="260" height="40" rx="12" fill="#FFF7DD"/><ellipse cx="110" cy="122" rx="26" ry="12" fill="#FFF7DD"/><ellipse cx="290" cy="122" rx="26" ry="12" fill="#FFF7DD"/>`+sleeper(130,148,.9,'#7A6A9A',true)+sleeper(270,150,.9,'#5D7D8A',true)+`<path d="M196 240 h56 v14 h-56Z" fill="#3A2F28"/><path d="M200 240 v-14 M248 240 v-14" stroke="#6E4526" stroke-width="3"/>`, '#1D3550', '#31456B', 'tp_bed'); },
tp_secret(){ return scene(`<rect width="400" height="300" fill="#3A2F5E"/><path d="M40 300 L160 60 L240 60 L360 300Z" fill="#4A3A6E"/><path d="M120 300 L170 80 L230 80 L280 300Z" fill="#5B4A8A"/>`+`<g fill="#C9A86A">${[0,1,2,3,4,5].map(i=>`<rect x="${140+i*4}" y="${240-i*34}" width="120" height="10" rx="4"/>`).join('')}</g>`+boyA2(200,196,.9,{who:'salim',shirt:'#5DA352',hair:'straight'})+princessDoll(110,220,.85,'#EF7D9B')+princessDoll(292,224,.8,'#7FB2E8')+sparks([[200,80,3],[120,140,2.2,'#fff',.7],[290,130,2.4,'#fff',1.2]]), '#3A2F5E', '#5B4A8A', 'tp_secret'); },
tp_garden(){ return scene(`<rect width="400" height="300" fill="#2C2350"/>`+star5(60,50,9)+star5(340,40,8,'#fff',.6)+star5(200,30,10,'#FFE9A8',1)+bigTree(80,130,1)+bigTree(320,124,.92)+`<g class="anim-glow"><circle cx="80" cy="96" r="30" fill="#FFE9A8" opacity=".3"/><circle cx="320" cy="92" r="30" fill="#FFE9A8" opacity=".3"/></g>`+princessDoll(130,210,.95,'#EF7D9B')+princessDoll(180,220,.9,'#7FB2E8')+princessDoll(230,210,.95,'#58B368')+princessDoll(280,220,.9,'#F2C230')+musicNote(150,120,1.1)+musicNote(250,100,1)+musicNote(200,80,.85,'#E2701D')+sparks([[110,180,2.6],[300,180,2.2,'#fff',.8],[200,150,2.8,'#fff',1.3]]), '#2C2350', '#4A3A6E', 'tp_garden'); },
tp_branch(){ return scene(sun(62,52,28)+cloud(310,42,.7)+castleA2(200,200,.8)+boyA2(150,172,1.04,{who:'salim',expr:'happy',shirt:'#5DA352',hair:'straight',wave:true})+manA2(272,170,1.02,{who:'sultan',expr:'surprised',robe:'#7A6A9A',crown:true,beard:true})+`<g transform="translate(196 150) rotate(-24)"><path d="M0 0 q-6 -22 -2 -40" stroke="#5DA352" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-2" cy="-42" r="4" fill="#FFE9A8" class="anim-glow"/><circle cx="-8" cy="-30" r="3" fill="#FFE9A8"/><circle cx="4" cy="-24" r="3" fill="#FFE9A8"/></g>`, '#ffe3a1', '#fdf3d3', 'tp_branch'); },
tp_party(){ return scene(sun(62,52,28)+castleA2(200,196,.88)+bunting()+princessDoll(80,232,.9,'#EF7D9B')+princessDoll(120,238,.85,'#7FB2E8')+princessDoll(160,232,.9,'#58B368')+princessDoll(200,238,.85,'#F2C230')+princessDoll(240,232,.9,'#9B7EDE')+princessDoll(280,238,.85,'#E2701D')+princessDoll(320,232,.9,'#4FB3E8')+manA2(200,150,0.9,{who:'sultan',robe:'#7A6A9A',crown:true,beard:true})+musicNote(60,100,1)+musicNote(340,90,1)+musicNote(200,70,.9,'#E2701D'), '#ffe3a1', '#fdf3d3', 'tp_party'); },

/* ---------- الجميلة والوحش في قصر القلعة (bb_) ---------- */
bb_cover(){ return scene(sun(62,52,28)+cloud(310,42,.7)+castleA2(200,196,.9)+roseBush(70,232,.9)+roseBush(330,236,.85)+girlA2(140,172,1,{who:'belle',dress:'#7FB2E8',hair:'long'})+beastA2(268,168,1,{who:'beast',expr:'happy'})+`<g transform="translate(128 210) rotate(-8)"><rect x="-12" y="-14" width="24" height="18" rx="3" fill="#FFF7DD" stroke="#CAA25E" stroke-width="2"/><path d="M0 -14 v18" stroke="#CAA25E" stroke-width="2"/></g>`, '#aee3ff', '#e8f7ff', 'bb_cover'); },
bb_home(){ return scene(sun(52,44,26)+alleyHouses()+manA2(110,172,1,{who:'merchant',robe:'#8A6A42',beard:true})+girlA2(200,172,1,{who:'belle',dress:'#7FB2E8',hair:'long'})+girlA2(272,178,.92,{who:'sis1',dress:'#EF7D9B',hair:'bun'})+girlA2(322,182,.88,{who:'sis2',dress:'#58B368',hair:'braids'})+`<g transform="translate(188 214) rotate(-8)"><rect x="-12" y="-14" width="24" height="18" rx="3" fill="#FFF7DD" stroke="#CAA25E" stroke-width="2"/><path d="M0 -14 v18" stroke="#CAA25E" stroke-width="2"/></g>`+roseBush(52,238,.7), '#aee3ff', '#e8f7ff', 'bb_home'); },
bb_rose(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+bigTree(60,116,.9)+roseBush(200,200,1.3)+roseBush(320,232,.8)+manA2(120,172,1,{who:'merchant',expr:'happy',robe:'#8A6A42',beard:true})+sparks([[200,140,3],[240,160,2.2,'#fff',.7]]), '#aee3ff', '#fdf3d3', 'bb_rose'); },
bb_beast(){ return scene(cloud(90,44,.7)+cloud(310,38,.6)+hills('#CDE6A5','#A9D18A')+roseBush(90,238,.8)+beastA2(230,160,1.18,{who:'beast',expr:'angry'})+manA2(110,188,.92,{who:'merchant',expr:'scared',robe:'#8A6A42',beard:true})+sparks([[230,90,2.6,'#E2483D']]), '#ffe3a1', '#fdf3d3', 'bb_beast'); },
bb_farewell(){ return scene(sun(52,44,26)+alleyHouses()+manA2(110,172,1,{who:'merchant',expr:'sad',robe:'#8A6A42',beard:true})+girlA2(200,170,1.02,{who:'belle',expr:'happy',dress:'#7FB2E8',hair:'long'})+beastA2(310,172,.9,{who:'beast',expr:'happy'})+`<path d="M150 150 q20 -10 40 0" stroke="#8A5A24" stroke-width="3" fill="none"/>`, '#aee3ff', '#e8f7ff', 'bb_farewell'); },
bb_welcome(){ return scene(sun(62,52,28)+castleA2(200,200,.85)+beastA2(140,168,1,{who:'beast',expr:'happy'})+girlA2(262,172,1,{who:'belle',expr:'surprised',dress:'#7FB2E8',hair:'long'})+`<g transform="translate(200 120)"><ellipse cx="0" cy="0" rx="34" ry="10" fill="#FFD34D" opacity=".5"/></g>`+musicNote(90,110,1), '#ffe3a1', '#fdf3d3', 'bb_welcome'); },
bb_garden(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+roseBush(80,232,.9)+roseBush(330,236,.85)+girlA2(140,172,1,{who:'belle',dress:'#7FB2E8',hair:'long'})+beastA2(268,168,1,{who:'beast',expr:'happy'})+`<g transform="translate(196 216)"><rect x="-13" y="-15" width="26" height="20" rx="3" fill="#FFF7DD" stroke="#CAA25E" stroke-width="2"/><path d="M0 -15 v20" stroke="#CAA25E" stroke-width="2"/></g>`+butterfly(200,110,'#EF7D9B',.9), '#aee3ff', '#fdf3d3', 'bb_garden'); },
bb_leave(){ return scene(sun(340,52,26)+cloud(80,44,.6)+hills('#E8D9A0','#D9BD7F')+girlA2(140,170,1,{who:'belle',expr:'sad',dress:'#7FB2E8',hair:'long'})+beastA2(272,168,1,{who:'beast',expr:'sad'})+`<g transform="translate(196 240)"><rect x="-12" y="-10" width="24" height="14" rx="3" fill="#C9B18C"/><path d="M-12 -10 h24" stroke="#8A5A24" stroke-width="2.4"/></g>`+bird(200,80,1), '#ffe3a1', '#fdf3d3', 'bb_leave'); },
bb_family(){ return scene(sun(52,44,26)+alleyHouses()+manA2(104,172,1,{who:'merchant',robe:'#8A6A42',beard:true})+girlA2(200,170,1.02,{who:'belle',expr:'laugh',dress:'#7FB2E8',hair:'long'})+girlA2(276,176,.92,{who:'sis1',dress:'#EF7D9B',hair:'bun'})+girlA2(324,180,.88,{who:'sis2',dress:'#58B368',hair:'braids'})+`<path class="anim-heart" d="M200 108 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#EF7D9B"/>`, '#ffe3a1', '#fdf3d3', 'bb_family'); },
bb_sick(){ return scene(moon(330,46,20)+star5(70,44,8)+star5(150,30,7,'#fff',.6)+hills('#CDE6A5','#A9D18A')+roseBush(60,232,.9)+roseBush(340,236,.85)+beastA2(230,196,1,{who:'beast',expr:'sleepy'})+girlA2(130,182,.98,{who:'belle',expr:'sad',dress:'#7FB2E8',hair:'long'})+`<path class="anim-tear" d="M122 172 q-3 8 0 12 q3 -4 0 -12" fill="#7EC3EE"/>`, '#5F6F9A', '#93A5CC', 'bb_sick'); },
bb_prince(){ return scene(sun(62,52,28)+cloud(310,42,.7)+castleA2(200,200,.85)+roseBush(80,236,.85)+roseBush(320,238,.8)+manA2(150,170,1.06,{who:'prince',robe:'#4FB3E8',crown:true})+girlA2(268,172,1,{who:'belle',expr:'laugh',dress:'#7FB2E8',hair:'long'})+sparks([[200,110,3],[120,140,2.4,'#fff',.7],[290,130,2.6,'#fff',1.2]]), '#ffe3a1', '#fdf3d3', 'bb_prince'); },
/* ---------- ملكة الثلج والولد كاي (sq_) ---------- */
sq_cover(){ return scene(sun(62,52,28)+cloud(310,42,.7)+hills('#CDE6A5','#A9D18A')+roseBush(90,232,.9)+roseBush(310,236,.85)+boyA2(160,172,1,{who:'kai',shirt:'#4FB3E8',hair:'straight'})+girlA2(240,172,1,{who:'yasmin',dress:'#EF7D9B',hair:'braids'})+butterfly(200,110,'#EF7D9B',.95), '#aee3ff', '#fdf3d3', 'sq_cover'); },
sq_roof(){ return scene(sun(62,52,28)+cloud(310,42,.65)+`<rect x="30" y="210" width="340" height="60" rx="8" fill="#C9B18C"/><rect x="30" y="210" width="340" height="10" rx="5" fill="#8A5A24"/>`+roseBush(90,206,.85)+roseBush(310,210,.8)+boyA2(170,166,1,{who:'kai',shirt:'#4FB3E8',hair:'straight'})+girlA2(240,166,1,{who:'yasmin',dress:'#EF7D9B',hair:'braids'})+bird(200,80,1), '#aee3ff', '#fdf3d3', 'sq_roof'); },
sq_shard(){ return scene(sun(62,52,28)+cloud(310,42,.6)+hills('#CDE6A5','#A9D18A')+roseBush(90,232,.9)+boyA2(160,170,1,{who:'kai',expr:'surprised',shirt:'#4FB3E8',hair:'straight'})+girlA2(250,172,1,{who:'yasmin',expr:'surprised',dress:'#EF7D9B',hair:'braids'})+`<g class="anim-glow"><path d="M150 110 l8 18 8 -18 -8 -6Z" fill="#BFE6F7"/><path d="M150 110 l-4 8 4 10 4 -10Z" fill="#fff"/></g>`+sparks([[150,110,3],[180,90,2.2,'#fff',.7]]), '#cfe4ef', '#fdf3d3', 'sq_shard'); },
sq_cold(){ return scene(cloud(90,44,.7)+cloud(310,38,.6)+hills('#CDE6A5','#A9D18A')+roseBush(90,232,.9)+boyA2(170,170,1,{who:'kai',expr:'angry',shirt:'#4FB3E8',hair:'straight'})+girlA2(260,172,1,{who:'yasmin',expr:'sad',dress:'#EF7D9B',hair:'braids'})+`<path class="anim-tear" d="M252 168 q-3 8 0 12 q3 -4 0 -12" fill="#7EC3EE"/>`, '#cfe4ef', '#fdf3d3', 'sq_cold'); },
sq_carriage(){ return scene(cloud(80,44,.8)+cloud(310,38,.6)+`<path d="M0 240 Q200 224 400 238 V300 H0Z" fill="#E8F6FF"/>`+carriageA2(200,180,1.15)+snowQueenA2(196,140,1.05,{})+boyA2(300,206,.85,{who:'kai',expr:'sad',shirt:'#F7F7F2',hair:'straight'})+sparks([[120,150,2.6,'#fff'],[300,120,2.2,'#fff',.8]]), '#BFE6F7', '#E8F6FF', 'sq_carriage'); },
sq_search(){ return scene(sun(62,52,28)+cloud(310,42,.65)+`<path d="M0 200 Q200 186 400 198 V300 H0Z" fill="#7EC3EE"/><path d="M0 232 Q200 218 400 230 V300 H0Z" fill="#3F8FBF"/>`+waveBand(244,'#BDE6FF',.5)+boatA2(200,210,1.1)+girlA2(200,168,.98,{who:'yasmin',expr:'happy',dress:'#EF7D9B',hair:'braids',wave:true})+bird(120,90,1)+bird(290,70,.85), '#aee3ff', '#e8f6ff', 'sq_search'); },
sq_bird(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+bigTree(100,110,.95)+songBirdA2(150,120,1.1,{who:'bird',expr:'happy',c:'#E2701D'})+girlA2(250,172,1,{who:'yasmin',dress:'#EF7D9B',hair:'braids'})+leafP(200,180,.8)+sparks([[150,90,2.4]]), '#aee3ff', '#fdf3d3', 'sq_bird'); },
sq_palace(){ return scene(cloud(80,44,.8)+cloud(310,38,.6)+`<path d="M0 240 Q200 226 400 238 V300 H0Z" fill="#DFF3FF"/>`+icePalace(200,170,1.05)+girlA2(110,206,.92,{who:'yasmin',dress:'#EF7D9B',hair:'braids'})+snowQueenA2(300,160,.9,{})+`<g stroke="#BFE6F7" stroke-width="3" stroke-linecap="round"><path class="anim-rain" d="M60 120 l-8 18 M140 100 l-8 18 M320 110 l-8 18"/></g>`, '#BFE6F7', '#E8F6FF', 'sq_palace'); },
sq_hug(){ return scene(cloud(90,44,.7)+`<path d="M0 240 Q200 226 400 238 V300 H0Z" fill="#DFF3FF"/>`+icePalace(200,150,.8)+boyA2(180,196,.95,{who:'kai',expr:'sad',shirt:'#F7F7F2',hair:'straight'})+girlA2(228,194,.95,{who:'yasmin',expr:'happy',dress:'#EF7D9B',hair:'braids'})+`<path class="anim-heart" d="M204 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#EF7D9B"/><path class="anim-tear" d="M236 190 q-3 8 0 12 q3 -4 0 -12" fill="#7EC3EE"/>`, '#BFE6F7', '#E8F6FF', 'sq_hug'); },
sq_wake(){ return scene(sun(62,52,28)+cloud(310,42,.65)+`<path d="M0 240 Q200 226 400 238 V300 H0Z" fill="#DFF3FF"/>`+icePalace(200,150,.75)+boyA2(160,192,1,{who:'kai',expr:'surprised',shirt:'#4FB3E8',hair:'straight'})+girlA2(248,192,1,{who:'yasmin',expr:'laugh',dress:'#EF7D9B',hair:'braids'})+sparks([[200,110,3],[120,150,2.2,'#fff',.7],[290,140,2.4,'#fff',1.2]]), '#aee3ff', '#e8f6ff', 'sq_wake'); },
sq_home(){ return scene(sun(62,52,28)+cloud(310,42,.7)+hills('#CDE6A5','#A9D18A')+roseBush(70,232,1)+roseBush(330,236,.9)+roseBush(200,246,.8)+boyA2(160,172,1,{who:'kai',expr:'laugh',shirt:'#4FB3E8',hair:'straight'})+girlA2(240,172,1,{who:'yasmin',expr:'laugh',dress:'#EF7D9B',hair:'braids'})+butterfly(200,110,'#EF7D9B',.95)+butterfly(120,130,'#7EC3EE',.85), '#aee3ff', '#fdf3d3', 'sq_home'); },

/* ---------- الأميرة وحبة البازلاء (pp_) ---------- */
pp_cover(){ return scene(sun(62,52,28)+cloud(310,42,.7)+castleA2(200,196,.9)+bedTall(200,150,.7)+boyA2(110,178,.95,{who:'prince',shirt:'#4FB3E8',hair:'straight'})+girlA2(292,178,.95,{who:'princess',dress:'#EF7D9B',hair:'long'})+sparks([[200,110,2.6]]), '#aee3ff', '#e8f7ff', 'pp_cover'); },
pp_prince(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+horse(140,196,.95)+boyA2(150,150,1,{who:'prince',shirt:'#4FB3E8',hair:'straight'})+`<g transform="translate(230 226)"><rect x="-14" y="-10" width="28" height="16" rx="3" fill="#C9B18C"/><path d="M-14 -10 h28" stroke="#8A5A24" stroke-width="2.4"/></g>`+bird(300,80,1)+leafP(90,150,.8), '#aee3ff', '#fdf3d3', 'pp_prince'); },
pp_storm(){ return scene(cloud(100,50,1.2)+cloud(300,40,1)+`<g stroke="#BFE6F7" stroke-width="3.2" stroke-linecap="round"><path class="anim-rain" d="M70 96 l-8 18 M130 84 l-8 18 M330 90 l-8 18 M370 110 l-8 18"/><path class="anim-rain" style="animation-delay:.5s" d="M100 130 l-8 18 M250 110 l-8 18 M300 140 l-8 18"/></g>`+castleA2(200,200,.85)+`<path d="M120 90 l-14 26 h12 l-10 22 24 -30 h-12 l10 -18Z" fill="#FFD34D" class="anim-glow"/>`+doorScene('')+girlA2(200,170,.9,{who:'princess',expr:'sad',dress:'#7FB2E8',hair:'loose'}), '#5F6F9A', '#93A5CC', 'pp_storm'); },
pp_wet(){ return scene(moon(330,46,20)+castleA2(200,200,.8)+doorScene('')+manA2(120,178,1,{who:'king',robe:'#7A6A9A',crown:true,beard:true})+girlA2(268,178,.95,{who:'princess',expr:'sad',dress:'#BFE6F7',hair:'loose'})+`<ellipse cx="268" cy="252" rx="30" ry="6" fill="#7EC3EE" opacity=".7"/><path class="anim-tear" d="M260 170 q-3 8 0 12 q3 -4 0 -12" fill="#7EC3EE"/>`, '#5F6F9A', '#93A5CC', 'pp_wet'); },
pp_queen(){ return scene(sun(62,52,28)+castleA2(200,200,.8)+ladyA2(130,172,1,{who:'queen',dress:'#9B7EDE',crown:true})+girlA2(268,176,.95,{who:'princess',dress:'#EF7D9B',hair:'long'})+`<circle cx="200" cy="150" r="6" fill="#7FBF5F"/><circle cx="200" cy="150" r="2.4" fill="#4E9B47"/>`, '#ffe3a1', '#fdf3d3', 'pp_queen'); },
pp_bed(){ return scene(moon(330,46,20)+star5(70,44,8)+star5(150,30,7,'#fff',.6)+castleA2(200,230,.7)+bedTall(200,170,1.15)+`<circle cx="200" cy="96" r="5" fill="#7FBF5F"/>`, '#1D3550', '#31456B', 'pp_bed'); },
pp_morning(){ return scene(sun(200,84,36)+cloud(80,44,.6)+cloud(320,40,.55)+bedTall(140,180,.9)+ladyA2(260,172,1,{who:'queen',dress:'#9B7EDE',crown:true})+girlA2(320,178,.9,{who:'princess',dress:'#EF7D9B',hair:'long'})+bird(200,80,1), '#ffe9b0', '#fdf3d3', 'pp_morning'); },
pp_truth(){ return scene(sun(62,52,28)+cloud(310,42,.65)+castleA2(200,200,.8)+girlA2(130,174,1,{who:'princess',expr:'happy',dress:'#EF7D9B',hair:'long'})+ladyA2(220,172,1,{who:'queen',expr:'happy',dress:'#9B7EDE',crown:true})+boyA2(300,176,.98,{who:'prince',expr:'happy',shirt:'#4FB3E8',hair:'straight'})+`<path class="anim-heart" d="M176 110 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#EF7D9B"/>`, '#ffe3a1', '#fdf3d3', 'pp_truth'); },
pp_friends(){ return scene(sun(62,52,28)+cloud(310,42,.7)+castleA2(200,200,.8)+boyA2(110,178,.95,{who:'prince',expr:'laugh',shirt:'#4FB3E8',hair:'straight'})+girlA2(200,176,1,{who:'princess',expr:'laugh',dress:'#EF7D9B',hair:'long'})+ladyA2(292,176,.98,{who:'queen',expr:'happy',dress:'#9B7EDE',crown:true})+`<g transform="translate(200 240)"><rect x="-16" y="-14" width="32" height="20" rx="4" fill="#BFE6F7" stroke="#8FCBE8" stroke-width="2"/><circle cx="0" cy="-4" r="4" fill="#7FBF5F"/></g>`+butterfly(320,120,'#EF7D9B',.9), '#aee3ff', '#fdf3d3', 'pp_friends'); },
/* ---------- بياض الثلج والأقزام السبعة في الواحة (sw_) ---------- */
sws_cover(){ return scene(sun(62,52,28)+cloud(310,42,.65)+palm(56,190,.9)+palm(350,186,.85)+`<ellipse cx="200" cy="252" rx="120" ry="20" fill="#7EC3EE"/><ellipse cx="200" cy="250" rx="80" ry="12" fill="#BDE6FF"/>`+girlA2(200,168,1.06,{who:'snowwhite',dress:'#E2483D',hair:'long',hairC:'#2C2019'})+dwarfA2(110,220,.85,{cap:'#E2483D'})+dwarfA2(290,222,.85,{cap:'#58B368'})+dwarfA2(150,232,.78,{cap:'#F2C230'})+dwarfA2(252,234,.78,{cap:'#4FB3E8'}), '#aee3ff', '#e8f6ff', 'sws_cover'); },
sw_home(){ return scene(sun(52,44,26)+alleyHouses()+girlA2(150,170,1.02,{who:'snowwhite',dress:'#E2483D',hair:'long',hairC:'#2C2019'})+ladyA2(268,170,1,{who:'auntie',expr:'angry',dress:'#7A6A9A',scarf:'#5B4A7A'})+`<path d="M220 150 q10 -8 20 0" stroke="#8A5A24" stroke-width="3" fill="none"/>`, '#ffe3a1', '#fdf3d3', 'sw_home'); },
sw_oasis(){ return scene(sun(62,52,28)+cloud(310,42,.6)+`<path d="M0 236 Q200 222 400 234 V300 H0Z" fill="#E8D9A0"/>`+palm(60,200,.95)+palm(120,220,.8)+palm(340,196,.9)+palm(290,220,.75)+`<ellipse cx="200" cy="256" rx="90" ry="16" fill="#3F8FBF"/><ellipse cx="200" cy="254" rx="56" ry="9" fill="#7EC3EE"/>`+girlA2(200,178,.98,{who:'snowwhite',dress:'#E2483D',hair:'long',hairC:'#2C2019'})+bird(200,80,1)+sparks([[200,200,2.4,'#BDE6FF']]), '#ffe3a1', '#e8f6ff', 'sw_oasis'); },
sw_cottage(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+palm(60,190,.8)+cottage(200,196,1)+girlA2(130,180,1,{who:'snowwhite',dress:'#E2483D',hair:'long',hairC:'#2C2019'})+dwarfA2(268,224,.85,{who:'dwarf',cap:'#E2483D'})+dwarfA2(308,230,.8,{cap:'#58B368'})+dwarfA2(344,226,.82,{cap:'#F2C230'})+`<g transform="translate(200 258)"><rect x="-30" y="-6" width="60" height="8" rx="3" fill="#8A5A24"/><rect x="-22" y="-14" width="12" height="10" rx="2" fill="#BFE6F7"/><rect x="10" y="-14" width="12" height="10" rx="2" fill="#BFE6F7"/></g>`, '#aee3ff', '#fdf3d3', 'sw_cottage'); },
sw_life(){ return scene(sun(52,44,26)+cottage(200,150,.9)+girlA2(120,176,1,{who:'snowwhite',dress:'#E2483D',hair:'long',hairC:'#2C2019'})+dwarfA2(220,220,.88,{who:'dwarf',cap:'#E2483D'})+dwarfA2(268,226,.84,{cap:'#58B368'})+dwarfA2(312,220,.86,{cap:'#4FB3E8'})+`<g transform="translate(170 232)"><ellipse cx="0" cy="0" rx="16" ry="6" fill="#E8C87A"/><path d="M-12 0 q12 -8 24 0" stroke="#B97A1E" stroke-width="2.4" fill="none"/></g>`+musicNote(90,110,1)+musicNote(330,100,1), '#ffe3a1', '#fdf3d3', 'sw_life'); },
sw_apple(){ return scene(sun(52,44,26)+alleyHouses()+doorScene('')+ladyA2(120,176,1,{who:'auntie',expr:'happy',dress:'#7A6A9A',scarf:'#5B4A7A'})+girlA2(268,176,1,{who:'snowwhite',dress:'#E2483D',hair:'long',hairC:'#2C2019'})+`<g transform="translate(168 220)"><ellipse cx="0" cy="0" rx="20" ry="9" fill="#C9B18C"/><circle cx="-10" cy="-6" r="6" fill="#E2483D"/><circle cx="2" cy="-8" r="6" fill="#E2483D"/><circle cx="12" cy="-5" r="5.4" fill="#E2483D"/></g>`+dwarfA2(330,232,.8,{who:'dwarf',cap:'#E2483D'}), '#aee3ff', '#e8f7ff', 'sw_apple'); },
sw_sleep(){ return scene(moon(330,46,20)+star5(70,44,8)+star5(150,30,7,'#fff',.6)+cottage(200,150,.85)+`<rect x="90" y="180" width="220" height="60" rx="10" fill="#8A5A24"/><rect x="100" y="150" width="200" height="34" rx="12" fill="#FFF7DD"/>`+sleeper(200,168,1.1,'#E2483D',true)+dwarfA2(90,222,.85,{who:'dwarf',expr:'sad',cap:'#E2483D'})+dwarfA2(310,224,.85,{who:'dwarf',expr:'sad',cap:'#58B368'})+`<path class="anim-tear" d="M82 214 q-3 8 0 12 q3 -4 0 -12" fill="#7EC3EE"/>`, '#1D3550', '#31456B', 'sw_sleep'); },
sw_wake(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+carA2(120,220,1)+boyA2(120,168,1,{who:'driver',shirt:'#F2C230',hair:'straight'})+girlA2(240,176,1,{who:'snowwhite',expr:'surprised',dress:'#E2483D',hair:'long',hairC:'#2C2019'})+dwarfA2(310,222,.88,{who:'dwarf',expr:'laugh',cap:'#E2483D'})+dwarfA2(344,226,.82,{expr:'laugh',cap:'#58B368'})+sparks([[240,120,2.6]]), '#aee3ff', '#fdf3d3', 'sw_wake'); },
sw_joy(){ return scene(sun(62,52,28)+cloud(310,42,.7)+palm(56,190,.9)+palm(350,186,.85)+`<ellipse cx="200" cy="252" rx="120" ry="20" fill="#7EC3EE"/>`+girlA2(200,168,1.06,{who:'snowwhite',expr:'laugh',dress:'#E2483D',hair:'long',hairC:'#2C2019'})+dwarfA2(100,222,.88,{expr:'laugh',cap:'#E2483D'})+dwarfA2(150,232,.8,{expr:'laugh',cap:'#58B368'})+dwarfA2(250,232,.8,{expr:'laugh',cap:'#F2C230'})+dwarfA2(300,222,.88,{expr:'laugh',cap:'#4FB3E8'})+butterfly(200,100,'#EF7D9B',.95), '#aee3ff', '#e8f6ff', 'sw_joy'); },

/* ---------- البطة القبيحة (ud_) ---------- */
ud_cover(){ return scene(sun(62,52,28)+cloud(310,42,.7)+`<ellipse cx="200" cy="248" rx="170" ry="26" fill="#7EC3EE"/><ellipse cx="200" cy="246" rx="120" ry="16" fill="#BDE6FF"/>`+`<path d="M40 220 q6 -18 0 -34 M360 216 q-6 -16 0 -30" stroke="#4E9B47" stroke-width="6" fill="none" stroke-linecap="round" class="anim-sway"/>`+duckYA2(150,200,1.15,{who:'mother'})+ducklingA2(240,214,1.05,{who:'duckling',expr:'happy'})+duckYA2(300,224,.85,{who:'sibling'})+duckYA2(330,230,.8,{who:'sibling'})+smallBird(120,90,.9,'#3F8FBF'), '#aee3ff', '#e8f6ff', 'ud_cover'); },
ud_pond(){ return scene(sun(62,52,28)+cloud(310,42,.65)+`<ellipse cx="200" cy="248" rx="170" ry="26" fill="#7EC3EE"/>`+`<path d="M50 230 q6 -20 0 -40 M80 236 q-6 -18 0 -36 M330 230 q6 -20 0 -38 M300 236 q-6 -16 0 -32" stroke="#4E9B47" stroke-width="5" fill="none" stroke-linecap="round"/>`+duckYA2(140,206,1.1,{who:'mother'})+duckYA2(200,222,.9,{who:'sibling'})+duckYA2(240,228,.85,{who:'sibling'})+ducklingA2(300,214,1.05,{who:'duckling',expr:'happy'})+butterfly(200,110,'#EF7D9B',.9), '#aee3ff', '#e8f6ff', 'ud_pond'); },
ud_sad(){ return scene(sun(340,52,26)+cloud(80,44,.6)+`<ellipse cx="200" cy="250" rx="150" ry="22" fill="#7EC3EE"/>`+`<path d="M60 232 q6 -22 0 -44 M90 238 q-6 -20 0 -40 M320 232 q6 -20 0 -40" stroke="#4E9B47" stroke-width="5" fill="none" stroke-linecap="round"/>`+ducklingA2(200,220,1.1,{who:'duckling',expr:'sad'})+duckYA2(110,200,1,{who:'sibling',expr:'happy'})+duckYA2(300,204,.95,{who:'sibling',expr:'happy'})+`<path class="anim-tear" d="M192 210 q-3 8 0 12 q3 -4 0 -12" fill="#7EC3EE"/>`, '#aee3ff', '#e8f6ff', 'ud_sad'); },
ud_wander(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+bigTree(70,110,.9)+rabbit(310,214,.85,{expr:'happy'})+fox(90,210,.9,{expr:'happy'})+ducklingA2(200,222,1.05,{who:'duckling',expr:'sad'})+duckYA2(330,230,.8,{who:'sibling',expr:'happy'})+leafP(150,150,.8), '#aee3ff', '#fdf3d3', 'ud_wander'); },
ud_winter(){ return scene(cloud(90,44,.8)+cloud(310,38,.6)+`<ellipse cx="200" cy="250" rx="170" ry="24" fill="#DFF3FF"/><ellipse cx="200" cy="248" rx="120" ry="14" fill="#fff"/>`+`<path d="M50 230 q6 -20 0 -38 M340 228 q-6 -18 0 -36" stroke="#4E9B47" stroke-width="5" fill="none" stroke-linecap="round"/>`+ducklingA2(200,222,1.05,{who:'duckling',expr:'sad'})+`<g fill="#fff"><circle cx="90" cy="120" r="4"/><circle cx="150" cy="90" r="3.4"/><circle cx="260" cy="100" r="4"/><circle cx="320" cy="140" r="3.2"/></g>`+sparks([[200,150,2.4,'#fff']]), '#BFE6F7', '#E8F6FF', 'ud_winter'); },
ud_farmer(){ return scene(sun(62,52,28)+cloud(310,42,.65)+cottage(120,190,.9)+manA2(250,178,1,{who:'farmer',robe:'#8A6A42',hat:true,beard:true})+ducklingA2(310,226,.95,{who:'duckling',expr:'happy'})+`<g transform="translate(200 240)"><ellipse cx="0" cy="0" rx="18" ry="7" fill="#E8C87A"/></g>`+bird(200,80,1), '#ffe3a1', '#fdf3d3', 'ud_farmer'); },
ud_spring(){ return scene(sun(62,52,28)+cloud(310,42,.7)+`<ellipse cx="200" cy="250" rx="170" ry="26" fill="#7EC3EE"/><ellipse cx="200" cy="248" rx="130" ry="16" fill="#BDE6FF"/>`+`<path d="M50 230 q6 -20 0 -40 M340 228 q-6 -18 0 -36" stroke="#4E9B47" stroke-width="5" fill="none" stroke-linecap="round"/>`+ducklingA2(200,216,1.1,{who:'duckling',expr:'surprised'})+`<g transform="translate(200 252) scale(.8)"><ellipse cx="0" cy="0" rx="26" ry="14" fill="#B9BDC4" opacity=".6"/></g>`+smallBird(120,90,.9,'#E2701D')+butterfly(300,110,'#EF7D9B',.9), '#aee3ff', '#e8f6ff', 'ud_spring'); },
ud_swan(){ return scene(sun(62,52,28)+cloud(310,42,.7)+`<ellipse cx="200" cy="250" rx="170" ry="26" fill="#7EC3EE"/><ellipse cx="200" cy="248" rx="130" ry="16" fill="#BDE6FF"/>`+swanA2(120,216,1,{who:'swan',expr:'happy'})+swanA2(300,222,.9,{who:'swan',expr:'happy'})+swanA2(200,206,1.05,{who:'swan',expr:'laugh'})+smallBird(200,84,.9,'#3F8FBF')+sparks([[200,140,2.6,'#fff']]), '#aee3ff', '#e8f6ff', 'ud_swan'); },
/* ---------- علي بابا والأربعين حرامي (ab_) ---------- */
ab_cover(){ return scene(sun(62,52,28)+cloud(310,42,.65)+caveA2(200,170,1)+goldPile(200,238,.9)+manA2(110,180,1,{who:'alibaba',robe:'#7A6A9A',turban:true,turbanC:'#F7F0E0'})+donkey(310,214,.9)+thiefA2(60,220,.8,{robe:'#5B4632'}), '#ffe3a1', '#fdf3d3', 'ab_cover'); },
ab_wood(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+bigTree(80,110,.95)+bigTree(330,104,.85)+manA2(170,172,1.02,{who:'alibaba',robe:'#7A6A9A',turban:true,turbanC:'#F7F0E0'})+donkey(270,210,.95)+`<g transform="translate(220 236)"><path d="M-16 0 h32 l-4 12 h-24Z" fill="#A5712E"/><path d="M-10 -4 l-4 -8 M0 -6 v-8 M10 -4 l4 -8" stroke="#8A5A24" stroke-width="3.4" stroke-linecap="round"/></g>`, '#aee3ff', '#fdf3d3', 'ab_wood'); },
ab_mountain(){ return scene(sun(62,52,28)+cloud(310,42,.6)+`<path d="M0 240 L120 60 L200 150 L280 60 L400 240Z" fill="#9C8D7D"/><path d="M120 60 L200 150 L280 60 L240 40 L200 80 L160 40Z" fill="#DFF3FF"/>`+thiefA2(120,200,1,{who:'chief',expr:'happy',robe:'#B5441D'})+thiefA2(200,210,.9,{robe:'#5B4632'})+thiefA2(280,204,.92,{robe:'#3F6A4A'})+manA2(340,216,.85,{who:'alibaba',robe:'#7A6A9A',turban:true,turbanC:'#F7F0E0'})+bigTree(40,200,.7), '#aee3ff', '#fdf3d3', 'ab_mountain'); },
ab_cave(){ return scene(`<rect width="400" height="300" fill="#5D4A38"/><polygon class="anim-glow" points="150,0 250,0 300,300 100,300" fill="#FFE9A8" opacity=".3"/>`+goldPile(120,240,1)+goldPile(280,244,.9)+manA2(200,168,1.02,{who:'chief',robe:'#B5441D',turban:true,turbanC:'#3A2F28',beard:true})+manA2(300,196,.9,{who:'alibaba',expr:'surprised',robe:'#7A6A9A',turban:true,turbanC:'#F7F0E0'})+sparks([[200,110,3],[120,180,2.4,'#FFD34D',.7],[290,170,2.2,'#FFD34D',1.2]]), '#5D4A38', '#3A2F28', 'ab_cave'); },
ab_home(){ return scene(sun(52,44,26)+alleyHouses()+manA2(140,172,1.02,{who:'alibaba',expr:'happy',robe:'#7A6A9A',turban:true,turbanC:'#F7F0E0'})+woman(250,176,.95)+child(310,200,.8,'#5DA352',false)+`<g transform="translate(196 236)"><ellipse cx="0" cy="0" rx="16" ry="8" fill="#C9B18C"/><circle cx="-6" cy="-8" r="4" fill="#F2C230"/><circle cx="6" cy="-9" r="4" fill="#F2C230"/></g>`, '#ffe3a1', '#fdf3d3', 'ab_home'); },
ab_qasim(){ return scene(`<rect width="400" height="300" fill="#5D4A38"/><polygon class="anim-glow" points="150,0 250,0 300,300 100,300" fill="#FFE9A8" opacity=".25"/>`+goldPile(120,244,1.05)+goldPile(290,248,.95)+manA2(200,172,1.04,{who:'qasim',expr:'scared',robe:'#B5441D',turban:true,turbanC:'#F7F0E0',beard:true})+sparks([[200,110,2.6]]), '#5D4A38', '#3A2F28', 'ab_qasim'); },
ab_found(){ return scene(sun(62,52,28)+cloud(310,42,.6)+caveA2(200,170,.95)+thiefA2(110,200,1,{who:'chief',robe:'#B5441D'})+thiefA2(180,210,.9,{robe:'#5B4632'})+manA2(300,196,.95,{who:'qasim',expr:'sad',robe:'#B5441D',turban:true,turbanC:'#F7F0E0',beard:true})+goldPile(200,248,.7), '#ffe3a1', '#fdf3d3', 'ab_found'); },
ab_mark(){ return scene(sun(52,44,26)+alleyHouses()+girlA2(130,172,1,{who:'morgana',dress:'#4FB3E8',hair:'scarf',hairC:'#E8DCC0'})+`<g transform="translate(200 150)"><path d="M-14 0 L14 -14 M-14 -14 L14 0" stroke="#FFF7DD" stroke-width="5" stroke-linecap="round"/></g>`+`<g transform="translate(330 140)"><path d="M-10 0 L10 -10 M-10 -10 L10 0" stroke="#FFF7DD" stroke-width="4" stroke-linecap="round"/></g>`+`<g transform="translate(70 150)"><path d="M-10 0 L10 -10 M-10 -10 L10 0" stroke="#FFF7DD" stroke-width="4" stroke-linecap="round"/></g>`+manA2(280,196,.9,{who:'alibaba',robe:'#7A6A9A',turban:true,turbanC:'#F7F0E0'}), '#aee3ff', '#e8f7ff', 'ab_mark'); },
ab_jars(){ return scene(sun(52,44,26)+alleyHouses()+jarsA2(200,200,1)+girlA2(100,190,.95,{who:'morgana',dress:'#4FB3E8',hair:'scarf',hairC:'#E8DCC0'})+thiefA2(320,210,.9,{robe:'#5B4632'})+`<g transform="translate(200 120)"><ellipse cx="0" cy="0" rx="26" ry="8" fill="#FFF7DD" opacity=".9"/><circle cx="-10" cy="-2" r="4" fill="#F2C230"/></g>`, '#ffe3a1', '#fdf3d3', 'ab_jars'); },
ab_guards(){ return scene(sun(62,52,28)+cloud(310,42,.65)+alleyHouses()+soldier(110,180,1.05,'#5B7A99')+soldier(180,186,1,'#4E7A6A')+thiefA2(280,196,1,{who:'chief',expr:'sad',robe:'#B5441D'})+thiefA2(340,204,.9,{expr:'sad',robe:'#5B4632'})+girlA2(60,196,.85,{who:'morgana',dress:'#4FB3E8',hair:'scarf',hairC:'#E8DCC0'}), '#aee3ff', '#e8f7ff', 'ab_guards'); },
ab_give(){ return scene(sun(62,52,28)+cloud(310,42,.7)+alleyHouses()+goldPile(200,246,.8)+manA2(130,172,1,{who:'alibaba',expr:'happy',robe:'#7A6A9A',turban:true,turbanC:'#F7F0E0'})+girlA2(230,178,.95,{who:'morgana',expr:'happy',dress:'#4FB3E8',hair:'scarf',hairC:'#E8DCC0'})+man(300,196,.8,'stand')+woman(340,200,.78)+`<path class="anim-heart" d="M200 110 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#EF7D9B"/>`, '#ffe3a1', '#fdf3d3', 'ab_give'); },

/* ---------- القط أبو جزمة (pb_) ---------- */
pb_cover(){ return scene(sun(62,52,28)+cloud(310,42,.7)+hills('#CDE6A5','#A9D18A')+cottage(110,196,.9)+pussA2(230,176,1.1,{who:'puss',expr:'happy'})+boyA2(310,190,.95,{who:'saad',expr:'happy',shirt:'#5DA352',hair:'straight'})+butterfly(200,110,'#EF7D9B',.9), '#aee3ff', '#fdf3d3', 'pb_cover'); },
pb_saad(){ return scene(sun(52,44,26)+cottage(110,190,.9)+boyA2(200,172,1.04,{who:'saad',expr:'sad',shirt:'#5DA352',hair:'straight'})+pussA2(290,196,.95,{who:'puss',expr:'happy'})+`<path class="anim-tear" d="M192 166 q-3 8 0 12 q3 -4 0 -12" fill="#7EC3EE"/>`, '#ffe3a1', '#fdf3d3', 'pb_saad'); },
pb_boots(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+bigTree(80,116,.9)+pussA2(200,168,1.2,{who:'puss',expr:'happy'})+sparks([[200,100,2.6],[140,140,2.2,'#fff',.7],[260,140,2.2,'#fff',1.2]])+leafP(320,150,.8), '#aee3ff', '#fdf3d3', 'pb_boots'); },
pb_gift(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+bigTree(80,116,.9)+rabbit(140,214,.9,{expr:'happy'})+rabbit(180,224,.8,{expr:'happy'})+pussA2(260,176,1.05,{who:'puss',expr:'happy'})+`<g transform="translate(320 220)"><ellipse cx="0" cy="0" rx="18" ry="8" fill="#E8C87A"/></g>`, '#aee3ff', '#fdf3d3', 'pb_gift'); },
pb_sultan(){ return scene(sun(62,52,28)+castleA2(200,200,.85)+manA2(130,172,1.04,{who:'sultan',expr:'happy',robe:'#7A6A9A',crown:true,beard:true})+pussA2(250,182,1.05,{who:'puss',expr:'happy'})+rabbit(310,232,.8,{expr:'happy'})+sparks([[200,110,2.6]]), '#ffe3a1', '#fdf3d3', 'pb_sultan'); },
pb_well(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+well(200,150)+pussA2(110,196,1,{who:'puss',expr:'happy'})+man(300,196,.8,'stand')+woman(340,200,.76)+`<ellipse cx="200" cy="238" rx="30" ry="6" fill="#BDE6FF" opacity=".0"/>`, '#aee3ff', '#fdf3d3', 'pb_well'); },
pb_giant(){ return scene(sun(62,52,28)+cloud(310,42,.6)+hills('#E8D9A0','#D9BD7F')+manA2(250,150,1.5,{who:'giant',expr:'happy',robe:'#5B4632',beard:true,beardC:'#8A8A8A'})+pussA2(110,200,1,{who:'puss',expr:'happy'})+well(340,230,.7)+`<path d="M120 130 q10 -8 20 0" stroke="#8A5A24" stroke-width="3" fill="none"/>`, '#ffe3a1', '#fdf3d3', 'pb_giant'); },
pb_mouse(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+well(200,150)+`<g class="anim-stride" style="--stride:90px;--stridedur:2.6s"><g class="anim-walkbob" style="animation-duration:.28s">${mouse(80,238,.9,{expr:'scared',run:true})}</g></g>`+pussA2(280,190,1.05,{who:'puss',expr:'laugh'})+sparks([[120,150,2.6],[200,110,2.2,'#fff',.8]]), '#aee3ff', '#fdf3d3', 'pb_mouse'); },
pb_water(){ return scene(sun(62,52,28)+cloud(310,42,.7)+hills('#CDE6A5','#A9D18A')+well(200,150)+`<ellipse cx="200" cy="238" rx="46" ry="10" fill="#7EC3EE"/><ellipse class="anim-spark" cx="180" cy="236" rx="12" ry="3" fill="#BDE6FF"/>`+pussA2(110,200,1,{who:'puss',expr:'laugh'})+boyA2(300,196,.95,{who:'saad',expr:'laugh',shirt:'#5DA352',hair:'straight'})+man(340,206,.7,'stand')+woman(70,206,.68)+butterfly(200,110,'#7EC3EE',.9), '#aee3ff', '#fdf3d3', 'pb_water'); },
/* ---------- الفتاة الكسولة والفتاة المجتهدة (lh_) ---------- */
lh_cover(){ return scene(sun(62,52,28)+cloud(310,42,.7)+cottage(200,170,.95)+well(90,210,.8)+girlA2(150,180,1,{who:'salma',dress:'#58B368',hair:'braids'})+girlA2(280,182,.98,{who:'soso',dress:'#EF7D9B',hair:'bun'})+butterfly(320,120,'#EF7D9B',.9), '#aee3ff', '#e8f7ff', 'lh_cover'); },
lh_sisters(){ return scene(sun(52,44,26)+cottage(200,160,.9)+girlA2(130,176,1,{who:'salma',dress:'#58B368',hair:'braids'})+girlA2(270,178,.98,{who:'soso',expr:'sleepy',dress:'#EF7D9B',hair:'bun'})+`<g transform="translate(90 220)"><ellipse cx="0" cy="0" rx="14" ry="6" fill="#E8C87A"/></g>`+musicNote(200,110,1), '#ffe3a1', '#fdf3d3', 'lh_sisters'); },
lh_well(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+well(200,150)+girlA2(120,180,.98,{who:'salma',dress:'#58B368',hair:'braids'})+`<ellipse cx="200" cy="240" rx="40" ry="10" fill="#3F8FBF"/><ellipse class="anim-spark" cx="186" cy="238" rx="12" ry="3" fill="#BDE6FF"/>`, '#aee3ff', '#fdf3d3', 'lh_well'); },
lh_land(){ return scene(sun(62,52,28)+cloud(310,42,.7)+hills('#BFE3A8','#97CC7E')+bigTree(80,120,.95)+bigTree(320,114,.9)+girlA2(200,172,1.04,{who:'salma',expr:'surprised',dress:'#58B368',hair:'braids'})+butterfly(140,120,'#EF7D9B',.95)+butterfly(260,100,'#7EC3EE',.85)+sparks([[200,110,2.6]]), '#aee3ff', '#eaf7d8', 'lh_land'); },
lh_oven(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#E8D9A0','#D9BD7F')+ovenA2(200,190,1.15,{who:'oven',expr:'happy'})+girlA2(110,182,.98,{who:'salma',dress:'#58B368',hair:'braids'})+`<g transform="translate(300 232)"><ellipse cx="0" cy="0" rx="16" ry="7" fill="#E8C87A"/><path d="M-12 0 q12 -7 24 0" stroke="#B97A1E" stroke-width="2.4" fill="none"/></g>`, '#ffe3a1', '#fdf3d3', 'lh_oven'); },
lh_tree(){ return scene(sun(62,52,28)+cloud(310,42,.65)+hills('#CDE6A5','#A9D18A')+treeA2(200,170,1.15,{who:'tree',expr:'happy'})+girlA2(110,190,.95,{who:'salma',dress:'#58B368',hair:'braids'})+`<g transform="translate(300 240)"><ellipse cx="0" cy="0" rx="18" ry="8" fill="#C9B18C"/><circle cx="-8" cy="-6" r="5.4" fill="#E2483D"/><circle cx="6" cy="-7" r="5.4" fill="#E2483D"/></g>`, '#aee3ff', '#fdf3d3', 'lh_tree'); },
lh_winter(){ return scene(sun(62,52,28)+cloud(310,42,.6)+cottage(200,160,.85)+ladyA2(130,172,1,{who:'mrswinter',expr:'happy',dress:'#7A6A9A',whiteHair:true})+girlA2(270,178,.98,{who:'salma',dress:'#58B368',hair:'braids'})+`<g transform="translate(200 120)"><ellipse cx="-18" cy="0" rx="16" ry="9" fill="#FFF7DD"/><ellipse cx="18" cy="0" rx="16" ry="9" fill="#FFF7DD"/></g>`+`<g fill="#fff"><circle cx="80" cy="100" r="3.4"/><circle cx="150" cy="70" r="3"/><circle cx="260" cy="80" r="3.4"/><circle cx="320" cy="120" r="3"/></g>`, '#cfe4ef', '#fdf3d3', 'lh_winter'); },
lh_gift(){ return scene(sun(62,52,28)+cloud(310,42,.7)+cottage(200,160,.85)+ladyA2(130,172,1,{who:'mrswinter',expr:'happy',dress:'#7A6A9A',whiteHair:true})+girlA2(260,176,1,{who:'salma',expr:'laugh',dress:'#58B368',hair:'braids'})+`<g transform="translate(200 226)"><rect x="-16" y="-14" width="32" height="20" rx="4" fill="#E2483D"/><path d="M-16 -4 h32 M0 -14 v20" stroke="#F2C230" stroke-width="3.4"/><path d="M0 -14 q-8 -8 -12 0 q4 6 12 0 q8 -6 12 0 q-4 8 -12 0Z" fill="#F2C230"/></g>`+`<path class="anim-heart" d="M200 110 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#EF7D9B"/>`, '#ffe3a1', '#fdf3d3', 'lh_gift'); },
lh_lazy(){ return scene(moon(330,46,20)+star5(70,44,8)+cottage(200,170,.9)+ovenA2(110,206,.85,{who:'oven',expr:'sad'})+treeA2(300,180,.8,{who:'tree',expr:'sad'})+girlA2(200,182,.98,{who:'soso',expr:'sleepy',dress:'#EF7D9B',hair:'bun'})+`<g font-size="16" fill="#fff" font-weight="bold"><text x="150" y="96">مش فاضية!</text></g>`, '#1D3550', '#31456B', 'lh_lazy'); },
lh_learn(){ return scene(sun(62,52,28)+cloud(310,42,.7)+hills('#CDE6A5','#A9D18A')+ovenA2(90,206,.9,{who:'oven',expr:'happy'})+treeA2(310,180,.9,{who:'tree',expr:'happy'})+girlA2(160,178,1,{who:'soso',expr:'happy',dress:'#EF7D9B',hair:'bun'})+girlA2(230,178,1,{who:'salma',expr:'happy',dress:'#58B368',hair:'braids'})+`<path class="anim-heart" d="M195 110 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#EF7D9B"/>`, '#aee3ff', '#fdf3d3', 'lh_learn'); },
};
Object.assign(ART, ART90_A2);



/* ================= A6 CHARACTERS =================
   Owner's rule (2026-11-28): animals keep REAL anatomy/proportions inside the
   warm style — no chibi distortion. Bodies are side-profile with a turned
   head so mouths (data-mouth) stay readable for talk ranges.
   Hansel & Gretel are a CALM version: the old lady is gentle, never scary;
   the ghoula is big, funny and lonely — never frightening. */

/* ---- folk kids: hansel / gretel / ali / reem (front-facing kids) ---- */
function folkKid(x,y,s,o){
  o=o||{}; const who=o.who||'hansel', expr=o.expr||'happy', flip=o.flip?-1:1;
  const skin='#f2c894', skinD='#d99e63';
  const conf={
    hansel:{hair:'#6b4226',shirt:'#5da352',dress:false,style:'curly'},
    gretel:{hair:'#e8b53c',shirt:'#7fb2e8',dress:true,style:'braids',ribbon:'#e2483d'},
    ali:{hair:'#2c2019',shirt:'#e2701d',dress:false,style:'hat'},
    reem:{hair:'#3a2617',shirt:'#f2c230',dress:true,style:'braids',ribbon:'#e86a92',crown:true}
  }[who];
  const hair = conf.style==='curly'
    ?`<circle cx="-11" cy="-24" r="7.5" fill="${conf.hair}"/><circle cx="0" cy="-27" r="8.5" fill="${conf.hair}"/><circle cx="11" cy="-24" r="7.5" fill="${conf.hair}"/><circle cx="-6" cy="-29" r="6.6" fill="${conf.hair}"/><circle cx="6" cy="-29" r="6.6" fill="${conf.hair}"/>`
    : conf.style==='braids'
    ?`<path d="M-16 -14 a16 16 0 0 1 32 0 l0 6 q-16 7 -32 0Z" fill="${conf.hair}"/><path d="M-16 -12 q-4 16 1 30 M16 -12 q4 16 -1 30" stroke="${conf.hair}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-15" cy="20" r="3.4" fill="${conf.ribbon}"/><circle cx="15" cy="20" r="3.4" fill="${conf.ribbon}"/>`
    :`<path d="M-15 -13 a15 15 0 0 1 30 -2 q-8 -4 -15 -3 q-13 1 -15 5Z" fill="${conf.hair}"/><ellipse cx="0" cy="-26" rx="17" ry="5" fill="#e8c86a"/><ellipse cx="0" cy="-25" rx="12" ry="4" fill="#d9b95a"/>`;
  const legs = o.walk
    ?`<g class="anim-leg"><path d="M-9 52 l-3 14" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/></g><g class="anim-leg2"><path d="M9 52 l3 14" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/></g>`
    :`<path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>`;
  const body = conf.dress
    ?`<path d="M-16 6 L16 6 L24 54 L-24 54z" fill="${conf.shirt}"/><circle cx="0" cy="26" r="2" fill="#fff" opacity=".7"/><circle cx="-9" cy="38" r="2" fill="#fff" opacity=".7"/><circle cx="9" cy="38" r="2" fill="#fff" opacity=".7"/>`
    :`<path d="M-16 6 Q-18 34 -15 54 L15 54 Q18 34 16 6 Q0 -2 -16 6Z" fill="${conf.shirt}"/>`;
  const arms = o.wave
    ?`<path d="M-17 12 Q-27 4 -25 -8" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M17 12 Q26 18 24 30" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>`
    :`<path d="M-17 12 Q-25 22 -22 34 M17 12 Q25 22 22 34" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   ${legs}${arms}${body}
   <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>${hair}
   ${conf.crown?'<path d="M-8 -28 l3 -6 l3 4 l3 -4 l3 6 l-6 3z" fill="#f2c230" stroke="#d99e2b" stroke-width="1"/>':''}
   ${browsP(0,-19,6.4,expr,'#5b4632')}
   ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
   <path d="M0 -9.6 q2 2.4 0 4.6" stroke="${skinD}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
   <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
   ${mouthP(who,0,-3.4,expr,5)}</g></g>`;
}
/* ---- الشاطر حسن: young man, cream galabeya + brown vest ---- */
function hassanMan(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#eec39a';
  const legs = o.walk
    ?`<g class="anim-leg"><path d="M-8 66 l-3 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/></g><g class="anim-leg2"><path d="M8 66 l3 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/></g>`
    :`<path d="M-8 66 l-2 16 M8 66 l2 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   ${legs}
   <path d="M-19 6 Q-24 44 -26 82 L26 82 Q24 44 19 6 Q0 -2 -19 6Z" fill="#f3e2b8"/>
   <path d="M-12 8 L12 8 L10 44 L-10 44Z" fill="#8a5a24"/>
   <path d="M-18 22 Q-28 36 -24 52 M18 22 Q28 36 24 52" stroke="#f3e2b8" stroke-width="9" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-14" r="16" fill="${skin}"/>
   <path d="M-16 -14 a16 16 0 0 1 32 0 l0 4 q-16 6 -32 0Z" fill="#2c2019"/>
   ${browsP(0,-20,6.6,expr,'#5b4632')}
   ${eyeP(-6.2,-14,3,expr)} ${eyeP(6.2,-14,3,expr,.5)}
   <circle cx="-11" cy="-7" r="2.8" fill="#f5a3ba" opacity=".55"/><circle cx="11" cy="-7" r="2.8" fill="#f5a3ba" opacity=".55"/>
   ${mouthP('hassan',0,-4.6,expr,5.2)}</g></g>`;
}
/* ---- ست الحسن: tall princess, purple dress + gold crown ---- */
function princessSeth(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#f7d3a1';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-10 58 l-2 16 M10 58 l2 16" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-17 6 L17 6 L26 66 L-26 66z" fill="#7a5fa0"/>
   <circle cx="-10" cy="28" r="2.4" fill="#f2c230"/><circle cx="8" cy="40" r="2.4" fill="#f2c230"/><circle cx="0" cy="16" r="2" fill="#f2c230"/>
   <path d="M-17 12 Q-26 22 -23 36 M17 12 Q26 22 23 36" stroke="#7a5fa0" stroke-width="8" fill="none" stroke-linecap="round"/>
   <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
   <path d="M-16 -14 a16 16 0 0 1 32 0 l0 6 q-16 7 -32 0Z" fill="#3a2617"/>
   <path d="M-16 -12 q-3 18 1 34 M16 -12 q3 18 -1 34" stroke="#3a2617" stroke-width="6" fill="none" stroke-linecap="round"/>
   <path d="M-9 -30 l4 -8 l4 5 l4 -5 l4 8 l-8 4z" fill="#f2c230" stroke="#d99e2b" stroke-width="1.2"/>
   ${browsP(0,-19,6.4,expr,'#5b4632')}
   ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
   <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
   ${mouthP('sethassan',0,-3.4,expr,5)}</g></g>`;
}
/* ---- العجوز اللطيفة (Hansel's old lady — CALM: soft, kind, never scary) ---- */
function oldLady(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#eec39a';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-19 8 Q-25 44 -27 76 L27 76 Q25 44 19 8 Q0 0 -19 8Z" fill="#b57e9a"/>
   <path d="M-10 14 L10 14 L8 44 L-8 44Z" fill="#f7ecd2"/>
   <path d="M-18 22 Q-28 36 -24 50 M18 22 Q28 36 24 50" stroke="#b57e9a" stroke-width="8.6" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-12" r="16" fill="${skin}"/>
   <path d="M-16.6 -13 a16.6 16.6 0 0 1 33.2 0 l2.4 18 q-19 8 -38 0Z" fill="#e8dcc0"/>
   <circle cx="0" cy="-26" r="6" fill="#d9d9d9"/>
   <circle cx="0" cy="-12" r="13.4" fill="${skin}"/>
   <circle cx="-6.2" cy="-12" r="5" fill="none" stroke="#8a7a68" stroke-width="1.6"/><circle cx="6.2" cy="-12" r="5" fill="none" stroke="#8a7a68" stroke-width="1.6"/><path d="M-1.2 -12 h2.4" stroke="#8a7a68" stroke-width="1.6"/>
   ${browsP(0,-19,6.6,expr,'#6e5a44')}
   ${eyeP(-6.2,-12,2.6,expr)} ${eyeP(6.2,-12,2.6,expr,.5)}
   <circle cx="-11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/><circle cx="11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/>
   ${mouthP('oldlady',0,-2.6,expr,5.2)}</g></g>`;
}
/* ---- الغولة: big, round, funny and lonely — soft teal, huge tripping scarf ---- */
function ghoula(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#e8b57e';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-14 78 l-3 12 M14 78 l3 12" stroke="#5b4632" stroke-width="9" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="34" rx="46" ry="46" fill="#5da39a"/></g>
   <path d="M-44 20 Q-58 40 -52 62 M44 20 Q58 40 52 62" stroke="#5da39a" stroke-width="13" fill="none" stroke-linecap="round"/>
   <path d="M-46 62 q-6 14 2 22 q10 4 16 -4" stroke="#e86a92" stroke-width="7" fill="none" stroke-linecap="round"/>
   <path d="M46 62 q6 14 -2 22 q-10 4 -16 -4" stroke="#e86a92" stroke-width="7" fill="none" stroke-linecap="round"/>
   <g class="anim-sway"><path d="M-30 -8 q-30 30 -18 62 q6 14 20 10 q10 -8 4 -22 q-8 -22 2 -44Z" fill="#e86a92"/><circle cx="-38" cy="52" r="4" fill="#f2c230"/><circle cx="-30" cy="34" r="4" fill="#fff"/><circle cx="-40" cy="14" r="4" fill="#58b368"/></g>
   <g class="anim-nod"><circle cx="0" cy="-18" r="26" fill="${skin}"/>
   <path d="M-26 -20 a26 26 0 0 1 52 0 l3 22 q-29 12 -58 0Z" fill="#e86a92"/>
   <circle cx="0" cy="-40" r="9" fill="#e86a92"/>
   ${browsP(0,-28,10,expr,'#8a5a24')}
   ${eyeP(-10,-18,4.4,expr)} ${eyeP(10,-18,4.4,expr,.5)}
   <circle cx="-18" cy="-8" r="4.6" fill="#f5a3ba" opacity=".7"/><circle cx="18" cy="-8" r="4.6" fill="#f5a3ba" opacity=".7"/>
   <ellipse cx="0" cy="-6" rx="4" ry="3" fill="#c98a5a"/>
   ${mouthP('ghoula',0,2,expr,9)}</g></g>`;
}

/* ---- جحا: white beard + turban + galabeya ---- */
function juha(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#eec39a';
  const legs = o.walk
    ?`<g class="anim-leg"><path d="M-8 66 l-3 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/></g><g class="anim-leg2"><path d="M8 66 l3 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/></g>`
    :`<path d="M-8 66 l-2 16 M8 66 l2 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   ${legs}
   <path d="M-19 6 Q-24 44 -26 82 L26 82 Q24 44 19 6 Q0 -2 -19 6Z" fill="#a9743f"/>
   <path d="M-18 22 Q-28 36 -24 52 M18 22 Q28 36 24 52" stroke="#a9743f" stroke-width="9" fill="none" stroke-linecap="round"/>
   <path d="M28 30 q10 16 6 34" stroke="#7a4a1b" stroke-width="4" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-14" r="16" fill="${skin}"/>
   <ellipse cx="0" cy="-30" rx="17" ry="8" fill="#f7f0e0"/><ellipse cx="0" cy="-34" rx="12" ry="6" fill="#efe3c8"/>
   <path d="M-14 -2 q14 26 28 0 q-4 22 -14 24 q-10 -2 -14 -24Z" fill="#f7f0e0"/>
   ${browsP(0,-20,6.6,expr,'#8a7a68')}
   ${eyeP(-6.2,-14,3,expr)} ${eyeP(6.2,-14,3,expr,.5)}
   <path d="M-4 -6 q4 3 8 0" stroke="#8a5a24" stroke-width="2" fill="none" stroke-linecap="round"/>
   ${mouthP('juha',0,-4,expr,5)}</g></g>`;
}
/* ---- الحمار: REALISTIC donkey — long ears, proper head/muzzle, hooves ---- */
function donkeyReal(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const fur='#b3a696', dark='#8a7a68', muzzle='#c2b4a4';
  const legs = o.walk
    ?`<g class="anim-leg"><path d="M-20 16 v20" stroke="${dark}" stroke-width="6.4" stroke-linecap="round"/></g><g class="anim-leg2"><path d="M-26 14 v20" stroke="${dark}" stroke-width="6.4" stroke-linecap="round"/></g><g class="anim-leg"><path d="M16 16 v20" stroke="${dark}" stroke-width="6.4" stroke-linecap="round"/></g><g class="anim-leg2"><path d="M22 14 v20" stroke="${dark}" stroke-width="6.4" stroke-linecap="round"/></g>`
    :`<path d="M-20 16 v21 M-26 14 v21 M16 16 v21 M22 14 v21" stroke="${dark}" stroke-width="6.4" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <g class="anim-wag" style="animation-duration:2.2s"><path d="M-34 -2 q-9 12 -5 24" stroke="${dark}" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M-39 22 q-2 5 2 7" stroke="${dark}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
   ${legs}
   <path d="M-28 36 h7 M-21 36 h7 M13 36 h7 M20 36 h7" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="2" rx="34" ry="16" fill="${fur}"/><ellipse cx="0" cy="8" rx="26" ry="9" fill="${muzzle}" opacity=".6"/></g>
   <path d="M-30 -6 q-2 -10 4 -14 M-24 -8 q0 -10 6 -12" stroke="${dark}" stroke-width="4" fill="none" stroke-linecap="round"/>
   <path d="M27 -2 q13 -2 15 -13" stroke="${fur}" stroke-width="9.4" fill="none" stroke-linecap="round"/>
   <g transform="translate(46,-16)">
     <g class="anim-flap" style="animation-duration:5s"><path d="M-8 -8 q-5 -16 1 -24 q8 8 5 22Z" fill="${fur}"/><path d="M-6 -12 q-2 -9 1 -15" stroke="${dark}" stroke-width="2" fill="none"/></g>
     <path d="M2 -10 q3 -15 11 -18 q3 10 -4 20Z" fill="${fur}"/>
     <ellipse cx="0" cy="0" rx="11" ry="8" fill="${fur}"/>
     <ellipse cx="8" cy="2" rx="7" ry="5.4" fill="${muzzle}"/>
     <ellipse cx="13" cy="1" rx="1.8" ry="2.4" fill="#5b4632"/>
     ${eyeP(-2,-4,2.6,expr)}
     <path d="M4 8 q4 2 8 0" stroke="#8a7a68" stroke-width="2" fill="none" stroke-linecap="round"/>
   </g></g>`;
}
/* ---- عصفورة صغيرة (songbird — mouth 'bird') ---- */
function songBirdA6(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const body='#c98a3a', chest='#f7e3b0';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-3 12 l-1 6 M4 12 l1 6" stroke="#8a5a24" stroke-width="2.2" stroke-linecap="round"/>
   <g class="anim-flap" style="animation-duration:2.4s"><path d="M-2 -2 q-18 -8 -24 2 q8 10 22 6Z" fill="${body}"/></g>
   <path d="M10 6 q14 2 16 10 q-10 2 -16 -4Z" fill="${body}"/>
   <ellipse class="anim-breath" cx="0" cy="2" rx="13" ry="10.5" fill="${body}"/>
   <ellipse cx="-2" cy="6" rx="8" ry="6" fill="${chest}"/>
   <g class="anim-peck"><circle cx="-10" cy="-6" r="8" fill="${body}"/>
   <path d="M-17 -7 l-7 2 7 3Z" fill="#e2701d"/>
   ${eyeP(-12,-8,2,expr)}
   <g class="mouthG" data-mouth="bird"><path d="M-17 -5 l-6 1.6 6 1.8Z" fill="#c2520a"/></g></g></g>`;
}
/* ---- العصفورة الحكيمة (wise bird — mouth 'wise', blue-grey + crest) ---- */
function wiseBird(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  const body='#7fa8c9', chest='#fdf3d3';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-3 12 l-1 6 M4 12 l1 6" stroke="#5b4632" stroke-width="2.2" stroke-linecap="round"/>
   <g class="anim-flap" style="animation-duration:2.8s"><path d="M-2 -2 q-18 -8 -24 2 q8 10 22 6Z" fill="${body}"/></g>
   <path d="M10 6 q14 2 16 10 q-10 2 -16 -4Z" fill="#5b7a99"/>
   <ellipse class="anim-breath" cx="0" cy="2" rx="13" ry="10.5" fill="${body}"/>
   <ellipse cx="-2" cy="6" rx="8" ry="6" fill="${chest}"/>
   <g><circle cx="-10" cy="-6" r="8" fill="${body}"/>
   <path d="M-14 -13 q-2 -6 2 -9 q2 4 1 8 M-10 -14 q0 -6 4 -8 q1 4 -1 8" stroke="#5b7a99" stroke-width="2.4" fill="none" stroke-linecap="round"/>
   <path d="M-17 -7 l-7 2 7 3Z" fill="#e2701d"/>
   ${eyeP(-12,-8,2.2,expr)}
   <g class="mouthG" data-mouth="wise"><path d="M-17 -5 l-6 1.6 6 1.8Z" fill="#c2520a"/></g></g></g>`;
}
/* ---- الغراب (realistic crow on a branch — no speech, head tilt + blink) ---- */
function crowBird(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-3 14 l-1 6 M4 14 l1 6" stroke="#3a3a3a" stroke-width="2.4" stroke-linecap="round"/>
   <g class="anim-flap" style="animation-duration:3.2s"><path d="M-2 -2 q-20 -8 -26 2 q9 11 24 6Z" fill="#4a4a4a"/></g>
   <path d="M12 6 q16 2 18 12 q-11 2 -18 -5Z" fill="#333"/>
   <ellipse class="anim-breath" cx="0" cy="2" rx="15" ry="12" fill="#3f3f3f"/>
   <ellipse cx="0" cy="4" rx="10" ry="7" fill="#5a5a5a" opacity=".7"/>
   <g class="anim-look"><circle cx="-11" cy="-7" r="9" fill="#3f3f3f"/>
   <path d="M-19 -8 l-9 2.6 9 3.4Z" fill="#f2c230"/>
   ${eyeP(-13,-9,2.2,expr)}</g></g>`;
}
/* ---- ناس السوق (villagers — one speaker, mouth 'people') ---- */
function crowd(x,y,s,o){
  o=o||{};
  return `<g transform="translate(${x},${y}) scale(${s})">
   <g transform="translate(-52,0) scale(.82)"><circle cx="0" cy="-14" r="14" fill="#eec39a"/><ellipse cx="0" cy="-26" rx="14" ry="6" fill="#f7f0e0"/><path d="M-16 4 Q-18 34 -15 54 L15 54 Q18 34 16 4 Q0 -2 -16 4Z" fill="#7a9fc9"/>${eyeP(-5,-14,2.4,'happy')} ${eyeP(5,-14,2.4,'happy',.4)}<path d="M-4 -6 q4 2 8 0" stroke="#8a5a24" stroke-width="2" fill="none" stroke-linecap="round"/></g>
   <g transform="translate(0,0)"><circle cx="0" cy="-14" r="15.5" fill="#f2c894"/><path d="M-15 -14 a15 15 0 0 1 30 0 l0 4 q-15 6 -30 0Z" fill="#8a5a24"/><path d="M-16 4 Q-18 34 -15 54 L15 54 Q18 34 16 4 Q0 -2 -16 4Z" fill="#e2701d"/>${eyeP(-5.5,-14,2.6,'surprised')} ${eyeP(5.5,-14,2.6,'surprised',.4)}${mouthP('people',0,-5,'surprised',4.6)}</g>
   <g transform="translate(52,0) scale(.82)"><circle cx="0" cy="-14" r="14" fill="#eec39a"/><path d="M-14 -14 a14 14 0 0 1 28 0 l2 16 q-16 7 -32 0Z" fill="#e86a92"/><path d="M-16 4 Q-18 34 -15 54 L15 54 Q18 34 16 4 Q0 -2 -16 4Z" fill="#58b368"/>${eyeP(-5,-14,2.4,'happy')} ${eyeP(5,-14,2.4,'happy',.4)}<path d="M-4 -6 q4 2 8 0" stroke="#8a5a24" stroke-width="2" fill="none" stroke-linecap="round"/></g>
  </g>`;
}
/* ---- ماما (mother — teal scarf + apron, mouth 'mama') ---- */
function mamaChar(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#f7d3a1';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-10 58 l-2 16 M10 58 l2 16" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-17 6 L17 6 L25 66 L-25 66z" fill="#ef7d9b"/>
   <path d="M-11 12 L11 12 L9 46 L-9 46Z" fill="#f7ecd2"/>
   <path d="M-17 12 Q-26 22 -23 36 M17 12 Q26 22 23 36" stroke="#ef7d9b" stroke-width="8" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
   <path d="M-16 -14 a16 16 0 0 1 32 0 l2 18 q-17 7 -34 0Z" fill="#2e9e97"/>
   <circle cx="0" cy="-13" r="13" fill="${skin}"/>
   ${browsP(0,-19,6.4,expr,'#5b4632')}
   ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
   <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
   ${mouthP('mama',0,-3.4,expr,5)}</g></g>`;
}
/* ---- تيتة (grandma — grey bun + glasses + shawl, mouth 'teta') ---- */
function tetaChar(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#eec39a';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-19 8 Q-25 44 -27 76 L27 76 Q25 44 19 8 Q0 0 -19 8Z" fill="#9a6fd0"/>
   <path d="M-18 22 Q-28 36 -24 50 M18 22 Q28 36 24 50" stroke="#9a6fd0" stroke-width="8.6" fill="none" stroke-linecap="round"/>
   <path d="M-22 30 q22 12 44 0" stroke="#7a5fa0" stroke-width="3" fill="none"/>
   <g class="anim-nod"><circle cx="0" cy="-12" r="16" fill="${skin}"/>
   <path d="M-16.6 -13 a16.6 16.6 0 0 1 33.2 0 l2.4 18 q-19 8 -38 0Z" fill="#e8dcc0"/>
   <circle cx="0" cy="-27" r="6.4" fill="#d9d9d9"/>
   <circle cx="0" cy="-12" r="13.4" fill="${skin}"/>
   <circle cx="-6.2" cy="-12" r="5" fill="none" stroke="#8a7a68" stroke-width="1.6"/><circle cx="6.2" cy="-12" r="5" fill="none" stroke="#8a7a68" stroke-width="1.6"/><path d="M-1.2 -12 h2.4" stroke="#8a7a68" stroke-width="1.6"/>
   ${browsP(0,-19,6.6,expr,'#6e5a44')}
   ${eyeP(-6.2,-12,2.6,expr)} ${eyeP(6.2,-12,2.6,expr,.5)}
   <circle cx="-11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/><circle cx="11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/>
   ${mouthP('teta',0,-2.6,expr,5.2)}</g></g>`;
}
/* ---- بابا (father — moustache; o.who 'papa' woodcutter / 'baba' birthday dad) ---- */
function dadChar(x,y,s,o){
  o=o||{}; const who=o.who||'baba', expr=o.expr||'happy', flip=o.flip?-1:1, skin='#eec39a';
  const wood = who==='papa';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-9 58 l-2 16 M9 58 l2 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/>
   <path d="M-19 6 Q-24 44 -26 76 L26 76 Q24 44 19 6 Q0 -2 -19 6Z" fill="${wood?'#8a5a24':'#4f7ec9'}"/>
   ${wood?'<path d="M-14 10 L14 10 L12 40 L-12 40Z" fill="#f3e2b8"/>':''}
   <path d="M-18 22 Q-28 36 -24 52 M18 22 Q28 36 24 52" stroke="${wood?'#8a5a24':'#4f7ec9'}" stroke-width="9" fill="none" stroke-linecap="round"/>
   ${wood?'<g transform="translate(30,26) rotate(24)"><rect x="-3" y="-26" width="6" height="34" rx="3" fill="#7a4a1b"/><path d="M-11 4 q11 -8 22 0 l-3 12 h-16z" fill="#b9c4cc"/></g>':''}
   ${!wood?'<g transform="translate(0,-34)"><path d="M-8 0 l8 -12 l8 12z" fill="#e2701d"/><circle cx="0" cy="-12" r="3" fill="#f2c230"/></g>':''}
   <g class="anim-nod"><circle cx="0" cy="-14" r="16" fill="${skin}"/>
   <path d="M-16 -14 a16 16 0 0 1 32 0 l0 4 q-16 6 -32 0Z" fill="#2c2019"/>
   ${browsP(0,-20,6.6,expr,'#5b4632')}
   ${eyeP(-6.2,-14,3,expr)} ${eyeP(6.2,-14,3,expr,.5)}
   <path d="M-7 -6 q7 -3 14 0 q-2 4 -7 4 q-5 0 -7 -4Z" fill="#4a3220"/>
   ${mouthP(who,0,-1,expr,5.2)}</g></g>`;
}
/* ---- عم سيد بائع البطاطا (cap + moustache + galabeya, mouth 'sayed') ---- */
function sayedChar(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#e8b57e';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-9 58 l-2 16 M9 58 l2 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/>
   <path d="M-19 6 Q-24 44 -26 76 L26 76 Q24 44 19 6 Q0 -2 -19 6Z" fill="#8a5a24"/>
   <path d="M-14 10 L14 10 L12 42 L-12 42Z" fill="#f7ecd2"/>
   <path d="M-18 22 Q-28 36 -24 52 M18 22 Q28 36 24 52" stroke="#8a5a24" stroke-width="9" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-14" r="16" fill="${skin}"/>
   <ellipse cx="0" cy="-26" rx="16" ry="6" fill="#f7f0e0"/><path d="M-16 -26 q16 -8 32 0" stroke="#d9c8a8" stroke-width="2" fill="none"/>
   ${browsP(0,-20,6.6,expr,'#5b4632')}
   ${eyeP(-6.2,-14,3,expr)} ${eyeP(6.2,-14,3,expr,.5)}
   <path d="M-8 -6 q8 -4 16 0 q-2 5 -8 5 q-6 0 -8 -5Z" fill="#7a5a34"/>
   ${mouthP('sayed',0,-1,expr,5.2)}</g></g>`;
}

/* ================= A6 SCENE HELPERS ================= */
function interior(wall,floor){ return `<rect width="400" height="300" fill="${wall}"/><rect y="238" width="400" height="62" fill="${floor}"/>`; }
function egyptHouse(x,y,s,roof){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-56" y="-52" width="112" height="92" fill="#F2D5A0"/>
  <path d="M-62 -50 L0 -84 L62 -50z" fill="${roof||'#C96F5A'}"/>
  <rect x="-13" y="-4" width="26" height="44" rx="4" fill="#4F7EC9"/>
  <circle cx="8" cy="18" r="2.6" fill="#F2C230"/>
  <rect x="-42" y="-32" width="20" height="18" rx="3" fill="#BEE3F5"/><rect x="22" y="-32" width="20" height="18" rx="3" fill="#BEE3F5"/>
  <path d="M-56 40 h112" stroke="#B7A67F" stroke-width="4"/></g>`; }
function gingerHouse(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-58" y="-46" width="116" height="88" rx="8" fill="#C98A3A"/>
  <path d="M-68 -44 L0 -86 L68 -44z" fill="#F7F0E0"/>
  <path d="M-68 -44 L0 -86 L68 -44" fill="none" stroke="#E86A92" stroke-width="5" stroke-linecap="round"/>
  <circle cx="-40" cy="-58" r="6" fill="#E2483D"/><circle cx="-12" cy="-68" r="6" fill="#58B368"/><circle cx="16" cy="-62" r="6" fill="#4FB3E8"/><circle cx="42" cy="-54" r="6" fill="#F2C230"/>
  <rect x="-16" y="2" width="32" height="40" rx="14" fill="#8A5A24"/>
  <circle cx="0" cy="22" r="3" fill="#F2C230"/>
  <circle cx="-40" cy="-24" r="8" fill="#BEE3F5"/><circle cx="40" cy="-24" r="8" fill="#BEE3F5"/>
  <path d="M-48 -32 a8 8 0 0 1 16 0 M32 -32 a8 8 0 0 1 16 0" stroke="#fff" stroke-width="2.4" fill="none"/>
  <circle cx="-48" cy="8" r="5" fill="#E86A92"/><circle cx="48" cy="8" r="5" fill="#58B368"/><circle cx="-52" cy="26" r="5" fill="#F2C230"/><circle cx="52" cy="26" r="5" fill="#E2483D"/>
  <path d="M-58 42 h116" stroke="#A9743F" stroke-width="4"/></g>`; }
function candyCane(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-34" width="10" height="68" rx="5" fill="#fff"/><path d="M-5 -26 h10 M-5 -14 h10 M-5 -2 h10 M-5 10 h10 M-5 22 h10" stroke="#E2483D" stroke-width="4"/><path d="M-5 -34 q0 -12 12 -12 q10 0 10 10" fill="none" stroke="#E2483D" stroke-width="5"/></g>`; }
function potatoCart(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-52" y="-8" width="104" height="26" rx="6" fill="#A9743F"/>
  <rect x="-46" y="-34" width="92" height="28" rx="6" fill="#8A5A24"/>
  <circle cx="-30" cy="26" r="12" fill="#5d4126"/><circle cx="-30" cy="26" r="5" fill="#B7A67F"/>
  <circle cx="30" cy="26" r="12" fill="#5d4126"/><circle cx="30" cy="26" r="5" fill="#B7A67F"/>
  <ellipse cx="-28" cy="-36" rx="10" ry="7" fill="#D9A05F"/><ellipse cx="0" cy="-38" rx="11" ry="7" fill="#C98A3A"/><ellipse cx="28" cy="-36" rx="10" ry="7" fill="#D9A05F"/>
  <path class="anim-bub" d="M-20 -48 q-4 -8 0 -14 M0 -50 q-4 -8 0 -14 M20 -48 q-4 -8 0 -14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M-52 18 h-14 M52 18 h14" stroke="#7a4a1b" stroke-width="5" stroke-linecap="round"/></g>`; }
function gardenBed(x,y,s,stage){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="0" rx="64" ry="12" fill="#8A5A24"/>
  ${stage>=1?'<path d="M-40 -8 q4 -14 0 -22 M-20 -8 q4 -14 0 -22 M0 -8 q4 -14 0 -22 M20 -8 q4 -14 0 -22 M40 -8 q4 -14 0 -22" stroke="#58B368" stroke-width="3.4" fill="none" stroke-linecap="round"/>':''}
  ${stage>=2?'<circle cx="-20" cy="-26" r="6" fill="#E2483D"/><circle cx="8" cy="-30" r="6" fill="#E2483D"/><circle cx="30" cy="-24" r="5" fill="#F2C230"/>':''}
  ${stage===0?'<circle cx="-24" cy="-6" r="4" fill="#D9A05F"/><circle cx="6" cy="-4" r="4" fill="#C98A3A"/><circle cx="30" cy="-7" r="4" fill="#D9A05F"/>':''}</g>`; }
function pillowFort(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-70" y="10" width="50" height="26" rx="9" fill="#EF7D9B" transform="rotate(-8 -45 23)"/>
  <rect x="-16" y="6" width="52" height="28" rx="9" fill="#7FB2E8" transform="rotate(6 10 20)"/>
  <rect x="-58" y="-22" width="52" height="28" rx="9" fill="#F2C230" transform="rotate(-4 -32 -8)"/>
  <rect x="4" y="-26" width="52" height="28" rx="9" fill="#58B368" transform="rotate(5 30 -12)"/>
  <path d="M-76 -18 Q0 -52 76 -18 L70 8 Q0 -26 -70 8Z" fill="#BEE3F5" opacity=".85"/>
  <circle cx="-30" cy="-34" r="3" fill="#E86A92"/><circle cx="24" cy="-38" r="3" fill="#F2C230"/></g>`; }
function caveMouth(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-110 60 L-40 -70 L0 -90 L50 -60 L110 60Z" fill="#9A8D80"/>
  <path d="M-60 -30 L-40 -70 L0 -90 L30 -60 L50 -20" stroke="#8A7A68" stroke-width="4" fill="none"/>
  <path d="M-34 60 a34 40 0 0 1 68 0Z" fill="#4A3226"/>
  <path d="M-22 60 a22 28 0 0 1 44 0Z" fill="#2c2019"/></g>`; }
function nestTree(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-7 120 Q-4 40 0 -6 M7 120 Q5 44 1 -4" stroke="#8a5a24" stroke-width="11" fill="none" stroke-linecap="round"/>
  <ellipse cx="0" cy="-34" rx="58" ry="40" fill="#5da352"/><ellipse cx="-38" cy="-16" rx="34" ry="24" fill="#6db45e"/><ellipse cx="38" cy="-18" rx="36" ry="25" fill="#4e9b47"/>
  <path d="M-34 -52 Q0 -34 34 -52 Q30 -30 0 -26 Q-30 -30 -34 -52Z" fill="#8a5a24"/>
  <path d="M-28 -46 Q0 -32 28 -46 M-22 -40 Q0 -28 22 -40" stroke="#6e4517" stroke-width="2.6" fill="none"/></g>`; }
function fieldRows(){ return `<g><path d="M0 252 Q200 236 400 252 V300 H0Z" fill="#8FD0A0"/><path d="M20 268 q40 -10 80 0 M140 276 q40 -10 80 0 M260 268 q40 -10 80 0" stroke="#5da352" stroke-width="4" fill="none"/></g>`; }
function riverBand(){ return `<g><path d="M0 258 Q100 246 200 258 T400 254 V300 H0Z" fill="#4FB3E8"/><path d="M40 272 q30 -8 60 0 M180 278 q30 -8 60 0 M300 270 q30 -8 60 0" stroke="#BEE3F5" stroke-width="3" fill="none"/></g>`; }
function cakeTable(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-58" y="0" width="116" height="10" rx="4" fill="#A9743F"/><rect x="-48" y="10" width="8" height="34" fill="#8A5A24"/><rect x="40" y="10" width="8" height="34" fill="#8A5A24"/>
  <ellipse cx="0" cy="0" rx="34" ry="7" fill="#E8DCC0"/>
  <path d="M-30 -34 h60 v30 a6 6 0 0 1 -6 6 h-48 a6 6 0 0 1 -6 -6Z" fill="#7A4A21"/>
  <ellipse cx="0" cy="-34" rx="30" ry="8" fill="#B98A54"/>
  <path d="M-30 -30 q6 10 2 18 M-12 -32 q6 10 2 18 M6 -32 q6 10 2 18 M24 -32 q6 10 2 18" stroke="#B98A54" stroke-width="4" fill="none"/>
  <circle cx="-18" cy="-40" r="3.4" fill="#E2483D"/><circle cx="0" cy="-42" r="3.4" fill="#58B368"/><circle cx="18" cy="-40" r="3.4" fill="#F2C230"/></g>`; }
function balloons(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 20 q-14 -26 -8 -44 M0 20 q0 -30 0 -48 M0 20 q14 -26 8 -44" stroke="#8a7a68" stroke-width="2.2" fill="none"/>
  <ellipse cx="-22" cy="-52" rx="13" ry="16" fill="#E2483D"/><ellipse cx="0" cy="-56" rx="13" ry="16" fill="#4FB3E8"/><ellipse cx="22" cy="-52" rx="13" ry="16" fill="#F2C230"/>
  <path d="M-22 -38 l-4 6 4 4 4 -4z M0 -42 l-4 6 4 4 4 -4z M22 -38 l-4 6 4 4 4 -4z" fill="#fff" opacity=".5"/></g>`; }
function antLine(x,y,n){ let out=''; for(let i=0;i<n;i++){ out+=ant(x+i*34,y+(i%2)*6,1.1,i%2===0); } return `<g class="anim-flow">${out}</g>`; }
function wheatPile(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="-14" cy="0" rx="26" ry="10" fill="#E8C86A"/><ellipse cx="14" cy="2" rx="22" ry="9" fill="#B98A54"/>
  <circle cx="-24" cy="-6" r="3" fill="#D9A41C"/><circle cx="-8" cy="-9" r="3" fill="#D9A41C"/><circle cx="6" cy="-7" r="3" fill="#8A6A42"/><circle cx="20" cy="-5" r="3" fill="#8A6A42"/><circle cx="-2" cy="-3" r="3" fill="#D9A41C"/></g>`; }
function palmWithPearl(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 110 Q6 40 -4 -16" stroke="#8a5a24" stroke-width="9" fill="none" stroke-linecap="round"/>
  <g class="anim-sway"><path d="M-4 -16 Q-40 -34 -58 -18 M-4 -16 Q-26 -42 -44 -40 M-4 -16 Q0 -46 16 -50 M-4 -16 Q26 -38 44 -34 M-4 -16 Q34 -22 48 -8" stroke="#4e9b47" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <circle cx="30" cy="-34" r="7" fill="#F7F0E0" stroke="#E8DCC0" stroke-width="1.6"/><circle cx="28" cy="-36" r="2.4" fill="#fff"/></g>`; }
function flowerPatch(x,y){ return `<g transform="translate(${x} ${y})"><g><circle cx="0" cy="-6" r="4" fill="#E86A92"/><circle cx="-5" cy="-2" r="4" fill="#E86A92"/><circle cx="5" cy="-2" r="4" fill="#E86A92"/><circle cx="0" cy="-2" r="3" fill="#F2C230"/></g><g transform="translate(26,6)"><circle cx="0" cy="-6" r="4" fill="#F2C230"/><circle cx="-5" cy="-2" r="4" fill="#F2C230"/><circle cx="5" cy="-2" r="4" fill="#F2C230"/><circle cx="0" cy="-2" r="3" fill="#E2483D"/></g><g transform="translate(-26,8)"><circle cx="0" cy="-6" r="4" fill="#7FB2E8"/><circle cx="-5" cy="-2" r="4" fill="#7FB2E8"/><circle cx="5" cy="-2" r="4" fill="#7FB2E8"/><circle cx="0" cy="-2" r="3" fill="#F2C230"/></g></g>`; }
function pebblePath(){ return `<g>${[[60,262],[110,250],[160,258],[210,246],[260,254],[310,244],[350,252]].map((p,i)=>`<circle class="anim-spark" cx="${p[0]}" cy="${p[1]}" r="5" fill="#F7F0E0" style="animation-delay:${i*.35}s"/>`).join('')}</g>`; }

/* ================= A6 SCENES ================= */
const ART90_A6={
/* ---------- هانسل وجريتل (نسخة هادية) (hg_) ---------- */
hg_cover(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(56,124,.9)+gingerHouse(230,190,1.05)+folkKid(120,196,1,{who:'hansel',wave:1})+folkKid(168,200,.96,{who:'gretel'})+candyCane(330,220,.9)+butterfly(300,90,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'hg_cover'); },
hg_home(){ return scene(interior('#F7ECD2','#D9B98A')+egyptHouse(110,190,.95)+bigTree(330,120,.85)+folkKid(190,196,1,{who:'hansel'})+folkKid(240,200,.96,{who:'gretel'})+dadChar(310,180,1,{who:'papa'}), '#f7ecd2', '#f3e6c8', 'hg_home'); },
hg_woods(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(80,120,1.1)+bigTree(330,110,.95)+bigTree(200,96,.8)+dadChar(280,170,.95,{who:'papa'})+folkKid(120,196,1,{who:'hansel',walk:1})+folkKid(180,202,.95,{who:'gretel',walk:1})+pebblePath(), '#aee3ff', '#e8f7ff', 'hg_woods'); },
hg_house(){ return scene(sun(340,44,26)+cloud(90,40,.7)+hills('#BEE8C9','#8FD0A0')+bigTree(60,120,.9)+gingerHouse(210,186,1.15)+candyCane(120,222,.9)+candyCane(310,224,.85)+folkKid(150,210,1,{who:'hansel',expr:'surprise'})+folkKid(290,214,.95,{who:'gretel',expr:'surprise'})+sparks([[210,100,3],[150,130,2.6,'#fff',.7],[280,120,2.6,'#fff',1.2]]), '#aee3ff', '#e8f7ff', 'hg_house'); },
hg_oldlady(){ return scene(hills('#BEE8C9','#8FD0A0')+gingerHouse(300,180,1)+oldLady(150,180,1.05,{who:'oldlady'})+folkKid(90,214,.95,{who:'hansel'})+folkKid(210,218,.9,{who:'gretel'})+sparks([[150,110,3],[240,90,2.6,'#fff',.8]]), '#ffe0ae', '#fff3d6', 'hg_oldlady'); },
hg_locked(){ return scene(interior('#F3E3C2','#D9B98A')+`<rect x="240" y="56" width="110" height="184" rx="10" fill="#A9743F"/><rect x="252" y="68" width="86" height="160" rx="6" fill="#8A5A24"/><circle cx="326" cy="150" r="6" fill="#F2C230"/>`+oldLady(100,190,1,{who:'oldlady',expr:'happy'})+folkKid(165,206,1,{who:'hansel',expr:'scared'})+folkKid(215,210,.95,{who:'gretel',expr:'scared'}), '#f3e3c2', '#e8d5ae', 'hg_locked'); },
hg_lock(){ return scene(interior('#F3E3C2','#D9B98A')+`<rect x="240" y="56" width="110" height="184" rx="10" fill="#A9743F"/><rect x="252" y="68" width="86" height="160" rx="6" fill="#8A5A24"/><circle cx="326" cy="150" r="9" fill="#F2C230"/><circle cx="326" cy="150" r="15" fill="none" stroke="#F2C230" stroke-width="3"/>`+oldLady(100,190,1,{who:'oldlady'})+folkKid(165,206,1,{who:'hansel',expr:'surprise'})+folkKid(215,210,.95,{who:'gretel',expr:'surprise'}), '#f3e3c2', '#e8d5ae', 'hg_lock'); },
hg_plan(){ return scene(interior('#F7ECD2','#D9B98A')+gingerHouse(320,170,.8)+folkKid(130,196,1.05,{who:'gretel'})+folkKid(210,200,1,{who:'hansel'})+`<g transform="translate(172 108)"><circle cx="0" cy="0" r="13" fill="#F2C230"/><path d="M-3 10 v7 M-7 22 h14" stroke="#D9A41C" stroke-width="3.4" stroke-linecap="round"/></g>`, '#f7ecd2', '#f3e6c8', 'hg_plan'); },
hg_trick(){ return scene(interior('#F3E3C2','#D9B98A')+`<rect x="230" y="60" width="120" height="180" rx="8" fill="#A9743F"/><rect x="242" y="72" width="96" height="156" rx="6" fill="#8A5A24"/><circle cx="330" cy="152" r="6" fill="#F2C230"/>`+oldLady(290,190,.95,{who:'oldlady',expr:'surprise'})+folkKid(110,196,1.05,{who:'gretel'})+folkKid(170,202,1,{who:'hansel'})+`<g font-size="16" fill="#8A5A24" font-weight="bold"><text x="130" y="80" text-anchor="middle">السكر هنا!</text></g>`, '#f3e3c2', '#e8d5ae', 'hg_trick'); },
hg_doorclose(){ return scene(interior('#F3E3C2','#D9B98A')+`<rect x="230" y="60" width="120" height="180" rx="8" fill="#A9743F"/><rect x="242" y="72" width="96" height="156" rx="6" fill="#6E4517"/><circle cx="330" cy="152" r="6" fill="#F2C230"/>`+folkKid(110,196,1.05,{who:'gretel',expr:'happy'})+folkKid(170,202,1,{who:'hansel',expr:'happy'})+`<path d="M300 60 q10 -14 22 -4 M312 44 q12 -8 22 0" stroke="#7FB2E8" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#f3e3c2', '#e8d5ae', 'hg_doorclose'); },
hg_moonpath(){ return scene(moon(330,52,24)+hills('#7d9b76','#5d7d5a')+bigTree(60,120,.9)+pebblePath()+folkKid(150,196,1,{who:'hansel',walk:1})+folkKid(205,202,.95,{who:'gretel',walk:1})+sparks([[80,120,2.6],[300,100,2.4,'#fff',.7],[200,80,2.2,'#fff',1.3]]), '#5f6f9a', '#93a5cc', 'hg_moonpath'); },
hg_pebbles(){ return scene(moon(330,52,24)+hills('#7d9b76','#5d7d5a')+bigTree(60,120,.9)+pebblePath()+`<circle cx="110" cy="250" r="9" fill="#FFF7DD" stroke="#F2C230" stroke-width="2"/><circle cx="210" cy="246" r="9" fill="#FFF7DD" stroke="#F2C230" stroke-width="2"/><circle cx="310" cy="244" r="9" fill="#FFF7DD" stroke="#F2C230" stroke-width="2"/>`+folkKid(150,196,1,{who:'hansel'})+folkKid(205,202,.95,{who:'gretel'}), '#5f6f9a', '#93a5cc', 'hg_pebbles'); },
hg_hug(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+egyptHouse(110,192,.95)+dadChar(230,180,1.05,{who:'papa',expr:'happy'})+folkKid(180,206,1,{who:'hansel',wave:1})+folkKid(290,210,.95,{who:'gretel',wave:1})+`<path class="anim-heart" d="M200 120 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/>`, '#aee3ff', '#e8f7ff', 'hg_hug'); },
hg_lesson(){ return scene(sun(340,44,26)+cloud(90,40,.7)+hills('#BEE8C9','#8FD0A0')+egyptHouse(200,190,1)+folkKid(110,206,1,{who:'hansel'})+folkKid(160,210,.95,{who:'gretel'})+oldLady(300,190,1,{who:'oldlady'})+butterfly(330,100,'#ef7d9b',.95)+flowerPatch(90,252), '#aee3ff', '#e8f7ff', 'hg_lesson'); },
/* ---------- الشاطر حسن وست الحسن (sh_) ---------- */
sh_cover(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+egyptHouse(90,192,.9)+hassanMan(220,176,1.05)+princessSeth(320,180,1)+songBirdA6(180,120,1)+butterfly(120,90,'#58b368',.95), '#aee3ff', '#e8f7ff', 'sh_cover'); },
sh_home(){ return scene(interior('#F7ECD2','#D9B98A')+hassanMan(140,170,1.1)+oldLady(260,180,1,{who:'oldlady'})+`<ellipse cx="320" cy="120" rx="26" ry="15" fill="#FFE9A8"/><rect x="316" y="132" width="8" height="20" fill="#B7A67F"/>`, '#f7ecd2', '#f3e6c8', 'sh_home'); },
sh_palace(){ return scene(sun(340,44,26)+cloud(90,40,.7)+hills('#F2D492','#E3BC6B')+`<g transform="translate(200 190)"><path d="M-80 50 L-70 -30 L-40 -30 L-30 10 L30 10 L40 -30 L70 -30 L80 50Z" fill="#F7E3B0"/><path d="M-70 -30 L-60 -70 L-30 -70 L-20 -30 M40 -30 L50 -70 L80 -70 L70 -30" fill="#C96F5A"/><rect x="-8" y="10" width="16" height="40" fill="#8A5A24"/></g>`+princessSeth(200,150,1.05)+hassanMan(100,196,1)+folkKid(300,206,.9,{who:'ali'}), '#ffe0ae', '#fff3d6', 'sh_palace'); },
sh_farewell(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+egyptHouse(90,192,.9)+hassanMan(210,176,1.05,{wave:1})+oldLady(310,186,1,{who:'oldlady',expr:'happy'})+`<g transform="translate(168 196)"><path d="M-13 0 a13 10 0 0 1 26 0 l-3 12 h-20z" fill="#C96F5A"/><path d="M-13 0 a13 6 0 0 1 26 0" fill="#A34A38"/></g>`, '#aee3ff', '#e8f7ff', 'sh_farewell'); },
sh_ants(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+fieldRows()+hassanMan(120,180,1.05)+antLine(220,250,4)+`<ellipse cx="320" cy="252" rx="30" ry="10" fill="#B98D4F"/>`, '#ffe0ae', '#fff3d6', 'sh_ants'); },
sh_anthelp(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+fieldRows()+hassanMan(120,180,1.05)+antLine(210,246,5)+`<g transform="translate(320 226)"><path d="M-16 -16 q10 -8 18 -2 q-8 8 -18 2Z" fill="#7fbf5f"/></g>`+sparks([[250,180,2.6],[300,200,2.4,'#fff',.8]]), '#ffe0ae', '#fff3d6', 'sh_anthelp'); },
sh_bird(){ return scene(sun(340,44,26)+cloud(90,40,.7)+hills('#BEE8C9','#8FD0A0')+nestTree(300,120,.95)+hassanMan(130,182,1.05)+songBirdA6(240,150,1.1)+`<g class="anim-sway"><path d="M240 170 q-6 10 0 16" stroke="#8a5a24" stroke-width="3" fill="none"/></g>`, '#aee3ff', '#e8f7ff', 'sh_bird'); },
sh_riddle1(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+egyptHouse(320,170,.8)+princessSeth(120,170,1.05)+hassanMan(250,182,1)+`<g transform="translate(185 96)"><circle cx="0" cy="0" r="11" fill="#FFE9A8"/><path d="M-3 8 v6 M-6 20 h12" stroke="#D9A41C" stroke-width="3" stroke-linecap="round"/></g>`, '#ffe0ae', '#fff3d6', 'sh_riddle1'); },
sh_riddle2(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+wheatPile(200,250,1.2)+princessSeth(110,176,1)+hassanMan(300,186,1)+antLine(160,262,3), '#ffe0ae', '#fff3d6', 'sh_riddle2'); },
sh_antsort(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+`<ellipse cx="150" cy="252" rx="30" ry="10" fill="#E8C86A"/><ellipse cx="250" cy="254" rx="26" ry="9" fill="#B98A54"/>`+princessSeth(110,176,1)+hassanMan(310,186,1)+antLine(170,240,5)+antLine(180,268,3), '#ffe0ae', '#fff3d6', 'sh_antsort'); },
sh_riddle3(){ return scene(sun(340,44,26)+cloud(90,40,.7)+hills('#BEE8C9','#8FD0A0')+palmWithPearl(300,140,1)+princessSeth(110,176,1)+hassanMan(200,186,1)+songBirdA6(250,110,1.05), '#aee3ff', '#e8f7ff', 'sh_riddle3'); },
sh_pearl(){ return scene(sun(340,44,26)+cloud(90,40,.7)+hills('#BEE8C9','#8FD0A0')+palmWithPearl(300,140,1)+princessSeth(110,176,1,{expr:'surprise'})+hassanMan(200,186,1,{expr:'happy'})+songBirdA6(250,110,1.05)+sparks([[250,90,3],[200,120,2.6,'#fff',.7],[300,80,2.6,'#fff',1.1]]), '#aee3ff', '#e8f7ff', 'sh_pearl'); },
sh_friends(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+princessSeth(140,176,1.05)+hassanMan(250,182,1)+songBirdA6(90,120,1)+antLine(300,258,3)+flowerPatch(200,258), '#aee3ff', '#e8f7ff', 'sh_friends'); },
sh_garden(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+gardenBed(120,250,1.1,2)+gardenBed(280,252,1,2)+princessSeth(170,180,1)+hassanMan(250,184,1)+folkKid(90,214,.9,{who:'ali'})+folkKid(330,216,.88,{who:'gretel'})+butterfly(200,100,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'sh_garden'); },

/* ---------- حدوتة الغولة وولد الفلاح (gf_) ---------- */
gf_cover(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+caveMouth(300,150,1)+ghoula(200,170,1)+folkKid(110,206,1,{who:'ali',wave:1})+palm(60,150,.9)+flowerPatch(150,258), '#aee3ff', '#e8f7ff', 'gf_cover'); },
gf_field(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+fieldRows()+palm(70,140,1)+palm(340,150,.85)+folkKid(180,196,1,{who:'ali',walk:1})+folkKid(260,204,.9,{who:'gretel'})+dadChar(320,180,.95,{who:'papa'}), '#aee3ff', '#e8f7ff', 'gf_field'); },
gf_kids(){ return scene(sun(340,44,26)+hills('#F2D492','#E3BC6B')+egyptHouse(320,180,.85)+folkKid(110,196,1,{who:'ali'})+folkKid(170,202,.92,{who:'gretel',expr:'scared'})+folkKid(230,206,.9,{who:'hansel',expr:'scared'})+caveMouth(90,140,.5), '#ffe0ae', '#fff3d6', 'gf_kids'); },
gf_mountain(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#E8D9A0','#D9BD7F')+caveMouth(210,140,1.15)+ghoula(310,190,.95)+folkKid(110,206,1,{who:'ali',walk:1})+`<g transform="translate(70 210)"><path d="M-13 0 a13 10 0 0 1 26 0 l-3 12 h-20z" fill="#C96F5A"/></g>`, '#ffe3a1', '#fdf3d3', 'gf_mountain'); },
gf_scarf(){ return scene(hills('#E8D9A0','#D9BD7F')+caveMouth(300,130,.9)+ghoula(180,170,1.1,{expr:'happy'})+folkKid(90,212,.95,{who:'ali'})+`<path d="M120 260 q20 -8 40 0" stroke="#8a7a68" stroke-width="3" fill="none"/>`, '#ffe3a1', '#fdf3d3', 'gf_scarf'); },
gf_share(){ return scene(sun(340,44,26)+hills('#E8D9A0','#D9BD7F')+caveMouth(320,130,.85)+ghoula(200,176,1.05)+folkKid(110,206,1,{who:'ali'})+`<g transform="translate(155 232)"><ellipse cx="0" cy="0" rx="18" ry="6" fill="#E8DCC0"/><ellipse cx="-8" cy="-4" rx="7" ry="4" fill="#C98A3A"/><ellipse cx="8" cy="-4" rx="7" ry="4" fill="#D9A05F"/></g>`, '#ffe3a1', '#fdf3d3', 'gf_share'); },
gf_lonely(){ return scene(moon(330,52,22)+hills('#8FA3B8','#7A8FA8')+caveMouth(280,140,.95)+ghoula(160,176,1.05,{expr:'sad'})+sparks([[90,120,2.4],[200,90,2.2,'#fff',.8],[320,110,2.4,'#fff',1.2]]), '#6f7f9a', '#93a5cc', 'gf_lonely'); },
gf_play(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+fieldRows()+ghoula(250,176,1,{expr:'happy'})+folkKid(110,200,1,{who:'ali',wave:1})+folkKid(160,206,.92,{who:'gretel',wave:1})+folkKid(320,210,.9,{who:'hansel',wave:1})+butterfly(200,100,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'gf_play'); },
gf_friends(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+egyptHouse(90,192,.9)+ghoula(230,176,1)+folkKid(150,206,1,{who:'ali'})+folkKid(310,212,.9,{who:'gretel'})+folkKid(345,214,.88,{who:'hansel'})+flowerPatch(200,258), '#aee3ff', '#e8f7ff', 'gf_friends'); },
/* ---------- جحا والحمار (jd_) ---------- */
jd_cover(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#F2D492','#E3BC6B')+juha(140,180,1.05)+donkeyReal(260,196,1.1)+folkKid(200,214,.9,{who:'ali'})+musicNote(330,110,1)+butterfly(90,100,'#58b368',.95), '#ffe0ae', '#fff3d6', 'jd_cover'); },
jd_road(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+`<path d="M0 300 Q120 250 200 240 T400 250 V300 H0Z" fill="#E8D9A0"/>`+juha(120,180,1.05,{walk:1})+folkKid(180,206,.95,{who:'ali',walk:1})+donkeyReal(280,196,1.1,{walk:1})+palm(350,140,.9)+musicNote(200,110,1), '#ffe0ae', '#fff3d6', 'jd_road'); },
jd_walk(){ return scene(sun(340,44,26)+hills('#F2D492','#E3BC6B')+crowd(300,190,1)+juha(110,182,1.05)+donkeyReal(200,198,1.05)+folkKid(150,214,.9,{who:'ali'}), '#ffe0ae', '#fff3d6', 'jd_walk'); },
jd_ride1(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+crowd(310,190,1)+donkeyReal(170,196,1.1)+`<g transform="translate(170 130)">${juha(0,0,.82)}</g>`+folkKid(250,214,.9,{who:'ali',walk:1}), '#ffe0ae', '#fff3d6', 'jd_ride1'); },
jd_ride2(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+crowd(90,190,1)+donkeyReal(240,196,1.1)+`<g transform="translate(240 130)">${folkKid(0,0,.8,{who:'ali'})}</g>`+juha(330,182,1.05,{walk:1}), '#ffe0ae', '#fff3d6', 'jd_ride2'); },
jd_ride3(){ return scene(sun(340,44,26)+hills('#F2D492','#E3BC6B')+crowd(320,190,1)+donkeyReal(170,198,1.05)+`<g transform="translate(160 128)">${juha(0,0,.8)}</g><g transform="translate(185 126)">${folkKid(0,0,.72,{who:'ali'})}</g>`, '#ffe0ae', '#fff3d6', 'jd_ride3'); },
jd_river(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+riverBand()+juha(120,180,1.05,{expr:'surprise'})+folkKid(170,206,.95,{who:'ali',expr:'surprise'})+donkeyReal(280,190,1.1,{expr:'surprise'})+`<path class="anim-bub" d="M280 240 q-4 -10 0 -16 M300 244 q-4 -10 0 -16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#aee3ff', '#e8f7ff', 'jd_river'); },
jd_splash(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+riverBand()+juha(110,180,1.05,{expr:'surprise'})+folkKid(160,206,.95,{who:'ali',expr:'surprise'})+`<g transform="translate(280 210)"><ellipse cx="0" cy="30" rx="40" ry="12" fill="#4FB3E8"/><path class="anim-bub" d="M-20 20 q-6 -16 0 -28 M0 16 q-4 -18 2 -30 M20 20 q6 -16 0 -28" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="translate(0 -10)">${donkeyReal(0,0,.9,{expr:'surprise'})}</g></g>`, '#aee3ff', '#e8f7ff', 'jd_splash'); },
jd_laugh(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+riverBand()+juha(150,180,1.05,{expr:'laugh'})+folkKid(210,206,1,{who:'ali',expr:'laugh'})+donkeyReal(300,196,1.05)+`<path class="anim-heart" d="M180 120 c-3 -6 -13 -6 -13 2 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -8 -10 -8 -13 -2Z" fill="#ef7d9b"/>`, '#aee3ff', '#e8f7ff', 'jd_laugh'); },
jd_lesson(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+juha(140,180,1.05)+donkeyReal(250,196,1.1)+folkKid(200,212,.92,{who:'ali'})+crowd(330,196,.85)+flowerPatch(90,258), '#aee3ff', '#e8f7ff', 'jd_lesson'); },
/* ---------- بنت السلطان والعصفورة الحكيمة (db_) ---------- */
db_cover(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+nestTree(320,120,.9)+folkKid(130,190,1.05,{who:'reem',wave:1})+wiseBird(250,140,1.1)+flowerPatch(90,256)+flowerPatch(200,262), '#aee3ff', '#e8f7ff', 'db_cover'); },
db_ring(){ return scene(sun(340,44,26)+hills('#F2D492','#E3BC6B')+folkKid(150,186,1.1,{who:'reem'})+`<g transform="translate(200 150)"><circle cx="0" cy="0" r="14" fill="#F2C230" stroke="#D9A41C" stroke-width="3"/><circle cx="0" cy="0" r="6" fill="#F7E3B0"/><path d="M-6 -12 l3 -6 l3 4 l3 -4 l3 6" stroke="#F2C230" stroke-width="2" fill="none"/></g>`+oldLady(290,186,1,{who:'oldlady'})+flowerPatch(90,256), '#ffe0ae', '#fff3d6', 'db_ring'); },
db_lost(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+flowerPatch(120,250)+flowerPatch(260,258)+folkKid(190,190,1.05,{who:'reem',expr:'sad'})+`<path class="anim-tear" d="M182 178 q-3 8 0 12 q3 -4 0 -12" fill="#7FB2E8"/>`+butterfly(320,110,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'db_lost'); },
db_search(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+bigTree(90,120,.95)+bigTree(320,110,.85)+flowerPatch(160,256)+dadChar(200,180,1,{who:'papa'})+folkKid(130,206,.95,{who:'reem',expr:'sad'})+crowd(300,196,.9), '#aee3ff', '#e8f7ff', 'db_search'); },
db_bird(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+nestTree(320,120,.9)+wiseBird(200,150,1.15)+folkKid(120,196,1,{who:'reem',expr:'surprise'})+sparks([[200,110,3],[150,130,2.6,'#fff',.7]]), '#aee3ff', '#e8f7ff', 'db_bird'); },
db_crow(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+nestTree(200,110,1.15)+crowBird(200,66,1.15)+wiseBird(90,150,1)+folkKid(300,196,1,{who:'reem',expr:'surprise'})+`<circle cx="200" cy="52" r="5" fill="#F2C230" stroke="#D9A41C" stroke-width="2"/>`, '#aee3ff', '#e8f7ff', 'db_crow'); },
db_ask(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+nestTree(300,110,1)+crowBird(300,56,1.1)+folkKid(140,192,1.05,{who:'reem'})+`<g transform="translate(200 230)"><ellipse cx="0" cy="0" rx="16" ry="5" fill="#E8DCC0"/><ellipse cx="-7" cy="-3" rx="6" ry="3.6" fill="#C98A3A"/><ellipse cx="7" cy="-3" rx="6" ry="3.6" fill="#D9A05F"/></g>`, '#aee3ff', '#e8f7ff', 'db_ask'); },
db_return(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+nestTree(320,120,.9)+crowBird(320,66,1.05)+wiseBird(90,150,1)+folkKid(180,192,1.05,{who:'reem',expr:'happy'})+`<circle cx="180" cy="140" r="7" fill="#F2C230" stroke="#D9A41C" stroke-width="2"/>`, '#aee3ff', '#e8f7ff', 'db_return'); },
db_happy(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+flowerPatch(110,254)+flowerPatch(280,260)+folkKid(150,190,1.05,{who:'reem',wave:1})+wiseBird(250,140,1.1)+crowBird(320,150,1)+butterfly(90,100,'#ef7d9b',.95)+`<circle cx="150" cy="138" r="7" fill="#F2C230" stroke="#D9A41C" stroke-width="2"/>`, '#aee3ff', '#e8f7ff', 'db_happy'); },
/* ---------- الأسد سلطان يزرع حديقة (sg_) ---------- */
sg_cover(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+gardenBed(120,252,1.1,2)+gardenBed(290,254,1,2)+lionSultan(200,180,1.1)+butterfly(90,100,'#ef7d9b',.95)+butterfly(320,90,'#58b368',.9), '#aee3ff', '#e8f7ff', 'sg_cover'); },
sg_start(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+gardenBed(200,256,1.2,0)+lionSultan(120,182,1.1,{who:'lion'})+`<g transform="translate(300 220)"><path d="M-12 -6 h24 l-3 14 a6 6 0 0 1 -6 5 h-6 a6 6 0 0 1 -6 -5z" fill="#C98A3A"/><rect x="-14" y="-12" width="28" height="7" rx="3" fill="#8A5A24"/></g>`+songBirdA6(330,110,1)+butterfly(90,100,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'sg_start'); },
sg_seed(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+gardenBed(200,256,1.2,0)+lionSultan(120,182,1.1,{who:'lion'})+`<circle cx="200" cy="238" r="6" fill="#D9A05F"/><circle cx="216" cy="242" r="5" fill="#C98A3A"/>`, '#aee3ff', '#e8f7ff', 'sg_seed'); },
sg_water(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+gardenBed(200,256,1.2,0)+lionSultan(120,182,1.1,{who:'lion'})+`<path class="anim-rain" d="M180 200 q-4 12 0 20 M200 196 q-4 12 0 20 M220 200 q-4 12 0 20" stroke="#4FB3E8" stroke-width="3.4" fill="none" stroke-linecap="round"/>`, '#aee3ff', '#e8f7ff', 'sg_water'); },
sg_wait(){ return scene(cloud(120,50,.9)+cloud(300,40,.7)+hills('#BEE8C9','#8FD0A0')+gardenBed(200,256,1.2,0)+lionSultan(130,182,1.1,{who:'lion',expr:'sad'})+`<g font-size="16" fill="#5d7a4a" font-weight="bold"><text x="290" y="120" text-anchor="middle">يوم... اتنين... تلاتة...</text></g>`, '#aee3ff', '#e8f7ff', 'sg_wait'); },
sg_bird(){ return scene(sun(340,44,26)+hills('#BEE8C9','#8FD0A0')+nestTree(320,120,.9)+songBirdA6(320,66,1.1)+lionSultan(140,182,1.1,{who:'lion',expr:'surprise'})+gardenBed(200,256,1.1,0), '#aee3ff', '#e8f7ff', 'sg_bird'); },
sg_sprout(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+gardenBed(200,256,1.2,1)+lionSultan(120,182,1.1,{who:'lion',expr:'surprise'})+`<path class="anim-heart" d="M200 180 c-3 -6 -13 -6 -13 2 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -8 -10 -8 -13 -2Z" fill="#ef7d9b"/>`, '#aee3ff', '#e8f7ff', 'sg_sprout'); },
sg_leaf(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+gardenBed(200,256,1.2,1)+lionSultan(120,182,1.1,{who:'lion',expr:'happy'})+`<g class="anim-sway"><path d="M200 236 q-8 -18 0 -30 q10 8 4 22 q-2 6 -4 8Z" fill="#58B368"/><path d="M200 236 q8 -14 16 -18 q2 12 -8 18Z" fill="#6db45e"/></g>`+sparks([[200,200,3],[150,220,2.6,'#fff',.7]]), '#aee3ff', '#e8f7ff', 'sg_leaf'); },
sg_flower(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+gardenBed(200,256,1.2,2)+lionSultan(110,182,1.1,{who:'lion',expr:'happy'})+butterfly(280,140,'#ef7d9b',1)+butterfly(330,120,'#f2c230',.9)+`<g transform="translate(200 216)"><circle cx="0" cy="-8" r="9" fill="#E2483D"/><circle cx="-9" cy="0" r="9" fill="#E2483D"/><circle cx="9" cy="0" r="9" fill="#E2483D"/><circle cx="0" cy="0" r="6" fill="#F2C230"/></g>`, '#aee3ff', '#e8f7ff', 'sg_flower'); },
sg_party(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#BEE8C9','#8FD0A0')+gardenBed(200,256,1.2,2)+lionSultan(110,182,1.1,{who:'lion',expr:'happy'})+butterfly(280,140,'#ef7d9b',1)+butterfly(330,120,'#f2c230',.9)+`<g transform="translate(200 216)"><circle cx="0" cy="-8" r="9" fill="#E2483D"/><circle cx="-9" cy="0" r="9" fill="#E2483D"/><circle cx="9" cy="0" r="9" fill="#E2483D"/><circle cx="0" cy="0" r="6" fill="#F2C230"/></g>`+musicNote(90,110,1)+musicNote(330,80,1)+sparks([[200,180,3],[260,200,2.6,'#fff',.6]]), '#aee3ff', '#e8f7ff', 'sg_party'); },
sg_share(){ return scene(sun(340,44,26)+cloud(90,40,.7)+hills('#BEE8C9','#8FD0A0')+gardenBed(200,256,1.1,2)+lionSultan(110,182,1.1,{who:'lion'})+rabbit(220,224,.85)+memoCat(290,232,.85)+sheep(340,222,.8)+butterfly(200,100,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'sg_share'); },

/* ---------- زين وسلمى والبيت المقلوب (uh_) ---------- */
uh_cover(){ return scene(interior('#F7ECD2','#D9B98A')+pillowFort(200,190,1.1)+kid(120,196,1,{who:'zain',wave:1})+kid(280,200,.96,{who:'salma',wave:1})+mamaChar(350,190,.9), '#f7ecd2', '#f3e6c8', 'uh_cover'); },
uh_plan(){ return scene(interior('#F7ECD2','#D9B98A')+kid(140,190,1.05,{who:'zain'})+kid(230,194,1,{who:'salma'})+pillowFort(320,220,.8)+`<ellipse cx="80" cy="120" rx="26" ry="15" fill="#FFE9A8"/><rect x="76" y="132" width="8" height="20" fill="#B7A67F"/>`, '#f7ecd2', '#f3e6c8', 'uh_plan'); },
uh_fort(){ return scene(interior('#F7ECD2','#D9B98A')+pillowFort(200,180,1.25)+kid(110,210,.95,{who:'zain'})+kid(290,214,.9,{who:'salma'})+`<rect x="90" y="240" width="46" height="24" rx="8" fill="#EF7D9B"/><rect x="270" y="244" width="46" height="24" rx="8" fill="#7FB2E8"/>`, '#f7ecd2', '#f3e6c8', 'uh_fort'); },
uh_play(){ return scene(interior('#F7ECD2','#D9B98A')+pillowFort(200,190,1.1)+kid(120,196,1,{who:'salma',expr:'laugh'})+kid(280,200,.96,{who:'zain',expr:'laugh'})+`<g class="anim-bob"><rect x="160" y="120" width="34" height="20" rx="8" fill="#EF7D9B"/></g><g class="anim-bob" style="animation-delay:.7s"><rect x="240" y="100" width="34" height="20" rx="8" fill="#7FB2E8"/></g>`, '#f7ecd2', '#f3e6c8', 'uh_play'); },
uh_mess(){ return scene(interior('#F7ECD2','#D9B98A')+`<rect x="60" y="180" width="40" height="60" rx="6" fill="#A9743F" transform="rotate(14 80 210)"/><rect x="300" y="190" width="40" height="60" rx="6" fill="#A9743F" transform="rotate(-12 320 220)"/>`+`<rect x="120" y="248" width="40" height="20" rx="8" fill="#EF7D9B"/><rect x="220" y="254" width="40" height="20" rx="8" fill="#58B368"/><rect x="300" y="246" width="36" height="18" rx="8" fill="#F2C230"/>`+kid(140,190,1,{who:'zain',expr:'laugh'})+kid(240,194,.96,{who:'salma',expr:'laugh'})+`<g font-size="15" fill="#8A5A24" font-weight="bold"><text x="200" y="80" text-anchor="middle">يا سلام! أحلى لعبة!</text></g>`, '#f7ecd2', '#f3e6c8', 'uh_mess'); },
uh_mama(){ return scene(interior('#F7ECD2','#D9B98A')+mamaChar(120,176,1.1)+kid(230,200,1,{who:'zain',expr:'scared'})+kid(300,204,.95,{who:'salma',expr:'scared'})+`<rect x="180" y="248" width="40" height="20" rx="8" fill="#EF7D9B"/><rect x="320" y="250" width="36" height="18" rx="8" fill="#7FB2E8"/>`, '#f7ecd2', '#f3e6c8', 'uh_mama'); },
uh_tidy(){ return scene(interior('#F7ECD2','#D9B98A')+pillowFort(320,220,.8)+mamaChar(110,180,1.05)+kid(200,196,1,{who:'zain'})+kid(260,200,.95,{who:'salma'})+`<rect x="180" y="246" width="40" height="20" rx="8" fill="#58B368"/>`, '#f7ecd2', '#f3e6c8', 'uh_tidy'); },
uh_clean(){ return scene(interior('#F7ECD2','#D9B98A')+`<rect x="80" y="150" width="60" height="90" rx="6" fill="#A9743F"/><rect x="260" y="150" width="60" height="90" rx="6" fill="#A9743F"/>`+kid(170,196,1,{who:'zain',expr:'happy'})+kid(230,200,.96,{who:'salma',expr:'happy'})+mamaChar(320,186,1)+sparks([[200,120,3],[280,100,2.6,'#fff',.7]]), '#f7ecd2', '#f3e6c8', 'uh_clean'); },
uh_juice(){ return scene(interior('#F7ECD2','#D9B98A')+cakeTable(200,210,1)+mamaChar(110,182,1.05)+kid(280,196,1,{who:'zain',wave:1})+kid(330,200,.95,{who:'salma',wave:1})+`<g transform="translate(160 190)"><rect x="-8" y="-14" width="16" height="22" rx="4" fill="#F2A93B"/><path d="M-8 -14 h16" stroke="#D9A41C" stroke-width="3"/></g>`, '#f7ecd2', '#f3e6c8', 'uh_juice'); },
/* ---------- ميمو والكعكة الغايبة (mc_) ---------- */
mc_cover(){ return scene(interior('#F7ECD2','#D9B98A')+cakeTable(200,210,1.1)+memoCat(110,210,1,{expr:'happy'})+kid(300,190,1,{who:'zain'})+kid(350,194,.95,{who:'salma'})+`<g transform="translate(110 150)"><ellipse cx="0" cy="0" rx="18" ry="7" fill="#fff"/><circle cx="-6" cy="-3" r="4" fill="#F2C230"/><circle cx="5" cy="-4" r="4.4" fill="#F7D774"/></g>`, '#f7ecd2', '#f3e6c8', 'mc_cover'); },
mc_cake(){ return scene(interior('#F7ECD2','#D9B98A')+cakeTable(160,210,1.15)+tetaChar(290,182,1.05)+`<g transform="translate(90 110)"><path d="M0 0 q10 -14 22 -10 M12 -4 q12 -4 18 6" stroke="#58B368" stroke-width="3" fill="none"/></g>`+sparks([[160,150,3],[230,180,2.6,'#fff',.7]]), '#f7ecd2', '#f3e6c8', 'mc_cake'); },
mc_gone(){ return scene(interior('#F7ECD2','#D9B98A')+cakeTable(200,210,1.1)+tetaChar(110,182,1.05,{expr:'surprise'})+kid(250,196,1,{who:'zain',expr:'surprise'})+kid(310,200,.95,{who:'salma',expr:'surprise'})+`<g font-size="19" fill="#8A5A24" font-weight="bold"><text x="200" y="80" text-anchor="middle">فين الكعكة؟</text></g>`, '#f7ecd2', '#f3e6c8', 'mc_gone'); },
mc_detective(){ return scene(interior('#F7ECD2','#D9B98A')+memoCat(150,200,1.1)+`<g transform="translate(150 130)"><ellipse cx="0" cy="0" rx="20" ry="9" fill="#8A5A24"/><path d="M-14 -4 q-6 -8 0 -12 M14 -4 q6 -8 0 -12" stroke="#8A5A24" stroke-width="4" fill="none"/></g>`+kid(280,200,.95,{who:'zain'})+kid(330,204,.9,{who:'salma'})+`<circle cx="210" cy="252" r="3.4" fill="#8A6A42"/><circle cx="228" cy="258" r="3" fill="#8A6A42"/><circle cx="246" cy="252" r="3.4" fill="#8A6A42"/>`, '#f7ecd2', '#f3e6c8', 'mc_detective'); },
mc_crumbs(){ return scene(interior('#F7ECD2','#D9B98A')+memoCat(150,200,1.1)+`<g transform="translate(150 130)"><ellipse cx="0" cy="0" rx="20" ry="9" fill="#8A5A24"/><path d="M-14 -4 q-6 -8 0 -12 M14 -4 q6 -8 0 -12" stroke="#8A5A24" stroke-width="4" fill="none"/></g>`+kid(280,200,.95,{who:'zain'})+kid(330,204,.9,{who:'salma'})+`<circle cx="200" cy="248" r="6" fill="#8A6A42"/><circle cx="220" cy="256" r="5.4" fill="#8A6A42"/><circle cx="240" cy="250" r="6" fill="#8A6A42"/><circle cx="260" cy="258" r="5" fill="#8A6A42"/>`+sparks([[220,240,3],[260,250,2.6,'#fff',.6]]), '#f7ecd2', '#f3e6c8', 'mc_crumbs'); },
mc_trail(){ return scene(interior('#F7ECD2','#D9B98A')+`<rect x="250" y="120" width="110" height="120" rx="10" fill="#B98A54"/><rect x="262" y="132" width="86" height="96" rx="8" fill="#8A5A24"/>`+memoCat(120,210,1.05)+kid(200,206,.95,{who:'zain'})+kid(250,210,.9,{who:'salma'})+tetaChar(330,190,.95)+`<circle cx="180" cy="252" r="3.4" fill="#8A6A42"/><circle cx="200" cy="258" r="3" fill="#8A6A42"/><circle cx="220" cy="252" r="3.4" fill="#8A6A42"/>`, '#f7ecd2', '#f3e6c8', 'mc_trail'); },
mc_mice(){ return scene(interior('#F7ECD2','#D9B98A')+`<rect x="250" y="120" width="110" height="120" rx="10" fill="#B98A54"/>`+memoCat(120,210,1.05,{expr:'surprise'})+mouse(280,226,1.1)+mouse(310,232,.95)+mouse(335,228,.85)+`<ellipse cx="300" cy="244" rx="16" ry="6" fill="#B98A54"/>`, '#f7ecd2', '#f3e6c8', 'mc_mice'); },
mc_kind(){ return scene(interior('#F7ECD2','#D9B98A')+tetaChar(130,182,1.05)+mouse(230,228,1)+mouse(260,234,.9)+memoCat(320,212,.95)+kid(90,206,.95,{who:'zain'})+`<ellipse cx="245" cy="244" rx="14" ry="5" fill="#B98A54"/>`, '#f7ecd2', '#f3e6c8', 'mc_kind'); },
mc_sorry(){ return scene(interior('#F7ECD2','#D9B98A')+kid(140,192,1.05,{who:'zain'})+kid(230,196,1,{who:'salma'})+tetaChar(320,186,1)+`<path class="anim-heart" d="M185 130 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/>`, '#f7ecd2', '#f3e6c8', 'mc_sorry'); },
mc_share(){ return scene(interior('#F7ECD2','#D9B98A')+cakeTable(200,210,1.1)+tetaChar(100,182,1)+kid(280,196,.95,{who:'zain'})+kid(330,200,.9,{who:'salma'})+memoCat(150,232,.9)+mouse(250,240,.85)+sparks([[200,150,3],[280,170,2.6,'#fff',.7]]), '#f7ecd2', '#f3e6c8', 'mc_share'); },
/* ---------- يوم عيد ميلاد بابا (pb_) ---------- */
pbd_cover(){ return scene(interior('#F7ECD2','#D9B98A')+balloons(90,110,1)+balloons(320,100,.9)+dadChar(200,180,1.1,{who:'baba'})+kid(120,200,.95,{who:'zain',wave:1})+kid(280,204,.9,{who:'salma',wave:1})+cakeTable(200,250,.9), '#ffe0ae', '#fff3d6', 'pbd_cover'); },
pb_plan(){ return scene(interior('#F7ECD2','#D9B98A')+kid(130,192,1.05,{who:'zain'})+kid(200,196,1,{who:'salma'})+mamaChar(300,186,1)+balloons(80,110,.9)+`<g transform="translate(240 120)"><circle cx="0" cy="0" r="11" fill="#FFE9A8"/><path d="M-3 8 v6 M-6 20 h12" stroke="#D9A41C" stroke-width="3" stroke-linecap="round"/></g>`, '#f7ecd2', '#f3e6c8', 'pb_plan'); },
pb_decor(){ return scene(interior('#F7ECD2','#D9B98A')+`<path d="M10 40 Q200 84 390 36" stroke="#B7A67F" stroke-width="2.4" fill="none"/><path d="M60 52 l7 14 l7 -12z" fill="#E86A92"/><path d="M120 62 l7 14 l7 -12z" fill="#58B368"/><path d="M185 66 l7 14 l7 -12z" fill="#F2C230"/><path d="M250 62 l7 14 l7 -12z" fill="#4FB3E8"/><path d="M315 50 l7 14 l7 -12z" fill="#9B7EDE"/>`+mamaChar(110,182,1.05)+kid(220,196,1,{who:'zain'})+kid(290,200,.95,{who:'salma'})+balloons(340,110,.9), '#f7ecd2', '#f3e6c8', 'pb_decor'); },
pb_balloon(){ return scene(interior('#F7ECD2','#D9B98A')+balloons(120,110,1.1)+kid(200,196,1.05,{who:'zain',expr:'surprise'})+kid(280,200,1,{who:'salma',expr:'surprise'})+memoCat(330,232,.9,{expr:'scared'})+`<g font-size="19" fill="#8A5A24" font-weight="bold"><text x="200" y="80" text-anchor="middle">بوووم!</text></g>`, '#f7ecd2', '#f3e6c8', 'pb_balloon'); },
pb_pop(){ return scene(interior('#F7ECD2','#D9B98A')+balloons(120,110,1.1)+kid(200,196,1.05,{who:'zain',expr:'surprise'})+kid(280,200,1,{who:'salma',expr:'surprise'})+memoCat(330,232,.9,{expr:'scared'})+sparks([[120,60,4,'#E2483D'],[100,80,3,'#F2C230',.4],[140,80,3,'#4FB3E8',.8]]), '#f7ecd2', '#f3e6c8', 'pb_pop'); },
pb_memo(){ return scene(interior('#F7ECD2','#D9B98A')+memoCat(150,210,1.05)+kid(250,196,1,{who:'zain',expr:'laugh'})+kid(310,200,.95,{who:'salma',expr:'laugh'})+`<rect x="90" y="248" width="40" height="20" rx="8" fill="#EF7D9B"/><rect x="200" y="254" width="40" height="20" rx="8" fill="#7FB2E8"/><path d="M10 40 Q200 84 390 36" stroke="#B7A67F" stroke-width="2.4" fill="none"/>`, '#f7ecd2', '#f3e6c8', 'pb_memo'); },
pb_cake(){ return scene(interior('#F7ECD2','#D9B98A')+cakeTable(200,210,1.15)+kid(110,196,1,{who:'salma'})+kid(300,200,.95,{who:'zain'})+`<g transform="translate(200 160)"><path d="M-4 0 v-16 M4 0 v-16" stroke="#F2C230" stroke-width="3" stroke-linecap="round"/><circle class="anim-spark" cx="-4" cy="-20" r="3" fill="#F2A93B"/><circle class="anim-spark" cx="4" cy="-20" r="3" fill="#F2A93B" style="animation-delay:.8s"/></g>`, '#f7ecd2', '#f3e6c8', 'pb_cake'); },
pb_hide(){ return scene(interior('#5F6F9A','#4A5A7A')+`<rect x="60" y="120" width="120" height="120" rx="10" fill="#7A5FA0"/><rect x="220" y="120" width="120" height="120" rx="10" fill="#7A5FA0"/>`+kid(120,190,1,{who:'zain'})+kid(280,194,.95,{who:'salma'})+memoCat(200,232,.9)+moon(340,50,20), '#5f6f9a', '#93a5cc', 'pb_hide'); },
pb_surprise(){ return scene(interior('#F7ECD2','#D9B98A')+balloons(90,110,1)+balloons(320,100,.9)+dadChar(200,176,1.1,{who:'baba',expr:'surprise'})+kid(120,200,.95,{who:'zain',wave:1})+kid(290,204,.9,{who:'salma',wave:1})+cakeTable(200,252,.85)+sparks([[200,120,3],[120,140,2.6,'#fff',.7],[300,130,2.6,'#fff',1.1]]), '#ffe0ae', '#fff3d6', 'pb_surprise'); },
pb_happy(){ return scene(interior('#F7ECD2','#D9B98A')+cakeTable(200,212,1.1)+dadChar(110,180,1.05,{who:'baba'})+kid(280,196,1,{who:'zain',wave:1})+kid(330,200,.95,{who:'salma',wave:1})+mamaChar(60,186,.95)+memoCat(160,236,.85)+`<path class="anim-heart" d="M200 120 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/>`, '#ffe0ae', '#fff3d6', 'pb_happy'); },
/* ---------- بائع البطاطا والقطة الجعانة (pc_) ---------- */
pc_cover(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#F2D492','#E3BC6B')+egyptHouse(70,190,.85)+potatoCart(240,216,1.05)+sayedChar(150,180,1.05)+memoCat(320,232,.9), '#ffe0ae', '#fff3d6', 'pc_cover'); },
pc_cart(){ return scene(sun(340,44,26)+hills('#F2D492','#E3BC6B')+egyptHouse(330,180,.8)+potatoCart(190,216,1.1)+sayedChar(100,182,1.05)+`<g font-size="17" fill="#8A5A24" font-weight="bold"><text x="200" y="90" text-anchor="middle">بطاطا! بطاطا سخنة!</text></g>`, '#ffe0ae', '#fff3d6', 'pc_cart'); },
pc_smell(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+potatoCart(290,216,1)+memoCat(130,220,1,{expr:'happy'})+`<path class="anim-flow" d="M200 200 q-14 -8 -28 -4 M210 214 q-12 -6 -26 -2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`+sparks([[230,180,2.6],[260,190,2.4,'#fff',.7]]), '#ffe0ae', '#fff3d6', 'pc_smell'); },
pc_look(){ return scene(sun(340,44,26)+hills('#F2D492','#E3BC6B')+potatoCart(300,216,.95)+sayedChar(200,182,1)+memoCat(110,222,1.05,{expr:'happy'})+`<g font-size="16" fill="#8A5A24" font-weight="bold"><text x="140" y="90" text-anchor="middle">ميو؟ ميو؟</text></g>`, '#ffe0ae', '#fff3d6', 'pc_look'); },
pc_offer(){ return scene(sun(52,44,26)+hills('#F2D492','#E3BC6B')+potatoCart(280,216,1)+sayedChar(150,182,1.05)+memoCat(230,232,.95)+`<ellipse cx="200" cy="240" rx="14" ry="7" fill="#D9A05F"/><path class="anim-bub" d="M200 230 q-3 -8 0 -12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#ffe0ae', '#fff3d6', 'pc_offer'); },
pc_blow(){ return scene(sun(340,44,26)+hills('#F2D492','#E3BC6B')+potatoCart(300,216,.95)+sayedChar(150,182,1.05)+memoCat(240,228,1)+`<ellipse cx="240" cy="200" rx="12" ry="6" fill="#D9A05F"/><path class="anim-flow" d="M200 190 q-10 -6 -20 -2 M210 200 q-8 -4 -18 -2" stroke="#BEE3F5" stroke-width="3" fill="none" stroke-linecap="round"/>`, '#ffe0ae', '#fff3d6', 'pc_blow'); },
pc_friends(){ return scene(sun(52,44,26)+cloud(306,38,.85)+hills('#F2D492','#E3BC6B')+potatoCart(280,216,1)+sayedChar(150,182,1.05)+memoCat(230,232,1,{expr:'happy'})+`<path class="anim-heart" d="M230 180 c-3 -6 -13 -6 -13 2 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -8 -10 -8 -13 -2Z" fill="#ef7d9b"/>`, '#ffe0ae', '#fff3d6', 'pc_friends'); },
pc_end(){ return scene(sun(340,44,26)+cloud(90,40,.7)+hills('#F2D492','#E3BC6B')+egyptHouse(90,190,.85)+potatoCart(240,216,1)+sayedChar(150,182,1.05)+memoCat(310,232,.95)+butterfly(330,110,'#ef7d9b',.95)+flowerPatch(120,258), '#ffe0ae', '#fff3d6', 'pc_end'); },
};
Object.assign(ART, ART90_A6);



/* ================= A7 PRODUCTION CHARACTERS & SCENES =================
   Owner's rule (2026-11-28): animals keep REAL anatomy/proportions inside the
   warm style — no chibi distortion. Bodies are side-profile with a turned
   head so mouths (data-mouth) stay readable for talk ranges.
   New talkers: baba, mama, yassin, nour, menna, saad, mahmoud, fathi,
   nadiya (guide), teacher (معلمة), zizo (rocket), scribe (statue), puppy, star.
   Adults/kids follow the kid()/boyA8 front-facing pattern; faces use the
   player's eyeP/browsP/mouthP so blinking + talk animation work.
   Scene ids: ls_ (lost shoe) wd_ (who drew) ms_ (supermarket) fs_ (school)
   pc_ (power-cut party) mb_ (microbus) pt_ (pyramid) dm_ (detective memo)
   zo_ (rocket zizo — NOT rz_, that is Rapunzel) mu_ (museum). */

/* ---- generic adult man (front-facing, kid()-style proportions) ---- */
function manA7(x,y,s,o){
  o=o||{}; const who=o.who||'baba', expr=o.expr||'happy', flip=o.flip?-1:1;
  const conf={ baba:{hair:'#3a2a1a',shirt:'#2e7d8a',skin:'#eec39a',cap:0,robe:0},
               saad:{hair:'#e8e2d2',shirt:'#d9c9a3',skin:'#d9a06a',cap:0,robe:1},
               mahmoud:{hair:'#2c2019',shirt:'#8a5a24',skin:'#eec39a',cap:'#5b7a3a',robe:0},
               fathi:{hair:'#2c2019',shirt:'#4f7ec9',skin:'#d9a06a',cap:'#2e5a9e',robe:0} }[who];
  const legs=conf.robe
    ?`<path d="M-22 6 Q-26 40 -24 74 L24 74 Q26 40 22 6 Q0 -2 -22 6Z" fill="${conf.shirt}"/>`
    :`<path d="M-11 54 l-3 18 M11 54 l3 18" stroke="#5b4632" stroke-width="8" stroke-linecap="round"/>
      <path d="M-21 6 Q-24 34 -20 56 L20 56 Q24 34 21 6 Q0 -2 -21 6Z" fill="${conf.shirt}"/>`;
  const cap=conf.cap?`<path d="M-17 -16 a17 17 0 0 1 34 0 l0 -2 a17 15 0 0 0 -34 0Z" fill="${conf.cap}"/><rect x="-19" y="-18" width="38" height="5" rx="2.4" fill="${conf.cap}"/>`:'';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   ${legs}
   <path d="M-21 12 Q-30 24 -27 38 M21 12 Q30 24 27 38" stroke="${conf.shirt}" stroke-width="9" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-14" r="17" fill="${conf.skin}"/>
   <path d="M-17 -14 a17 17 0 0 1 34 0 l0 -3 q-17 -8 -34 0Z" fill="${conf.hair}"/>${cap}
   ${browsP(0,-20,7,expr,'#5b4632')}
   ${eyeP(-6.6,-13,3.2,expr)} ${eyeP(6.6,-13,3.2,expr,.5)}
   <path d="M0 -9.6 q2.2 2.6 0 5" stroke="#c98a5a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
   <path d="M-7 -4.6 q7 -3.4 14 0 q-2 3.4 -7 3.4 q-5 0 -7 -3.4Z" fill="${conf.hair}" opacity=".85"/>
   ${mouthP(who,0,-1,expr,5.2)}</g></g>`;
}
/* ---- generic adult woman (front-facing) ---- */
function womanA7(x,y,s,o){
  o=o||{}; const who=o.who||'mama', expr=o.expr||'happy', flip=o.flip?-1:1;
  const conf={ mama:{hair:'#3a2617',dress:'#ef7d9b',scarf:'#e86a92',skin:'#f2c894',glasses:0,hat:0,vest:0},
               clerk:{hair:'#2c2019',dress:'#58b368',scarf:0,skin:'#eec39a',glasses:0,hat:'#58b368',vest:0},
               teacher:{hair:'#4a3220',dress:'#4f7ec9',scarf:0,skin:'#f2c894',glasses:1,hat:0,vest:0},
               nadiya:{hair:'#3a2617',dress:'#f7f3e8',scarf:0,skin:'#d9a06a',glasses:0,hat:'#d9a41c',vest:'#c9a86a'} }[who];
  const headTop=conf.scarf
    ?`<path d="M-18 -12 a18 18 0 0 1 36 0 l0 14 q-9 -7 -18 -2 q-9 -5 -18 2Z" fill="${conf.scarf}"/><circle cx="-14" cy="-26" r="3" fill="#fff" opacity=".7"/><circle cx="3" cy="-31" r="3" fill="#f2c230"/><circle cx="15" cy="-25" r="3" fill="#58b368"/>`
    : conf.hat
    ?`<path d="M-17 -15 a17 17 0 0 1 34 0 l0 -2 a17 15 0 0 0 -34 0Z" fill="${conf.hat}"/><rect x="-20" y="-17" width="40" height="5" rx="2.4" fill="${conf.hat}"/>`
    :`<path d="M-17 -14 a17 17 0 0 1 34 0 l0 8 q-17 6 -34 0Z" fill="${conf.hair}"/><circle cx="0" cy="-32" r="6" fill="${conf.hair}"/>`;
  const glasses=conf.glasses?`<circle cx="-6.6" cy="-13" r="4.6" fill="none" stroke="#5b4632" stroke-width="1.6"/><circle cx="6.6" cy="-13" r="4.6" fill="none" stroke="#5b4632" stroke-width="1.6"/><path d="M-2 -13 h4" stroke="#5b4632" stroke-width="1.6"/>`:'';
  const vest=conf.vest?`<path d="M-14 8 L-8 40 L8 40 L14 8 L6 4 L0 14 L-6 4Z" fill="${conf.vest}"/>`:'';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <path d="M-19 8 Q-25 44 -27 76 L27 76 Q25 44 19 8 Q0 0 -19 8Z" fill="${conf.dress}"/>${vest}
   <path d="M-18 22 Q-28 36 -24 50 M18 22 Q28 36 24 50" stroke="${conf.dress}" stroke-width="8.6" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-12" r="16" fill="${conf.skin}"/>${headTop}
   ${browsP(0,-18,6.6,expr,'#6e5a44')}
   ${eyeP(-6.2,-12,3,expr)} ${eyeP(6.2,-12,3,expr,.5)}${glasses}
   <circle cx="-11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/><circle cx="11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/>
   ${mouthP(who,0,-2.6,expr,5.2)}</g></g>`;
}
/* ---- new kids: ياسين / نور / منة (kid()-style, front-facing) ---- */
function kidA7(x,y,s,o){
  o=o||{}; const who=o.who||'yassin', expr=o.expr||'happy', flip=o.flip?-1:1;
  const skin='#f2c894', skinD='#d99e63';
  const conf={ yassin:{hair:'#2c2019',shirt:'#4f7ec9',style:'straight'},
               nour:{hair:'#2c2019',shirt:'#f2c230',style:'puffs'},
               menna:{hair:'#3a2617',shirt:'#9b7ede',style:'band'} }[who];
  const hair = conf.style==='puffs'
    ?`<circle cx="-16" cy="-22" r="7" fill="${conf.hair}"/><circle cx="16" cy="-22" r="7" fill="${conf.hair}"/><path d="M-15 -14 a15 15 0 0 1 30 0 l0 -2 q-15 -7 -30 0Z" fill="${conf.hair}"/><circle cx="-16" cy="-29" r="2.6" fill="#ef7d9b"/><circle cx="16" cy="-29" r="2.6" fill="#ef7d9b"/>`
    : conf.style==='band'
    ?`<path d="M-15 -13 a15 15 0 0 1 30 -2 q-8 -4 -15 -3 q-13 1 -15 5Z" fill="${conf.hair}"/><path d="M-14 -20 q14 -8 28 0" stroke="#ef7d9b" stroke-width="3.4" fill="none" stroke-linecap="round"/>`
    :`<path d="M-15 -13 a15 15 0 0 1 30 -2 q-8 -4 -15 -3 q-13 1 -15 5Z" fill="${conf.hair}"/>`;
  const arms=o.wave
    ?`<path d="M-17 12 Q-27 4 -25 -8" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M17 12 Q26 18 24 30" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>`
    :`<path d="M-17 12 Q-25 22 -22 34 M17 12 Q25 22 22 34" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   ${arms}
   <path d="M-16 6 Q-18 34 -15 54 L15 54 Q18 34 16 6 Q0 -2 -16 6Z" fill="${conf.shirt}"/>
   <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>${hair}
   ${browsP(0,-19,6.4,expr,'#5b4632')}
   ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
   <path d="M0 -9.6 q2 2.4 0 4.6" stroke="${skinD}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
   <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
   ${mouthP(who,0,-3.4,expr,5)}</g></g>`;
}

/* ---- زيزو الصاروخ: friendly rocket with a face in its window ---- */
function zizoRocket(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, who=o.who||'zizo';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <g class="anim-bob" style="animation-duration:1.8s">
   <path d="M-16 -6 q-16 8 -14 26 q10 -2 16 -12z" fill="#ef7d9b"/><path d="M16 -6 q16 8 14 26 q-10 -2 -16 -12z" fill="#ef7d9b"/>
   <path d="M-20 34 q20 -10 40 0 l-4 14 q-16 6 -32 0z" fill="#e2701d"/>
   <path d="M-18 -44 q18 -22 36 0 q6 34 -2 62 q-16 8 -32 0 q-8 -28 -2 -62z" fill="#fff" stroke="#d9dee6" stroke-width="2"/>
   <path d="M-18 -44 q18 -22 36 0 q2 12 0 24 q-18 -8 -36 0 q-2 -12 0 -24z" fill="#e2483d"/>
   <circle cx="0" cy="-2" r="13" fill="#bfe6f5" stroke="#7fb2c9" stroke-width="2.6"/>
   ${eyeP(-5,-4,2.6,expr)} ${eyeP(5,-4,2.6,expr,.4)}
   ${mouthP(who,0,3.4,expr,4)}
   <circle cx="-8" cy="26" r="3" fill="#f2c230"/><circle cx="8" cy="26" r="3" fill="#58b368"/>
   </g>
   <g class="anim-flow"><path d="M-6 52 q-3 14 0 22 q3 -8 0 -22z" fill="#f5a623"/><path d="M6 52 q3 14 0 22 q-3 -8 0 -22z" fill="#f08a2e"/></g>
   <circle class="anim-spark" cx="-14" cy="72" r="2.4" fill="#ffd34d"/><circle class="anim-spark" cx="12" cy="78" r="2" fill="#ffd34d" style="animation-delay:.7s"/></g>`;
}
/* ---- تمثال الكاتب المصري: seated scribe, warm stone, gentle smile.
   A statue, not a person — drawn with pride, never scary. ---- */
function scribeStatue(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, who=o.who||'scribe';
  const stone='#d9c9a3', stoneD='#b7a67f', blue='#2e5a9e', gold='#d9a41c';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <ellipse cx="0" cy="66" rx="46" ry="8" fill="#c9b48a" opacity=".7"/>
   <ellipse cx="-18" cy="52" rx="26" ry="12" fill="${stone}"/><ellipse cx="18" cy="52" rx="26" ry="12" fill="${stone}"/>
   <path d="M-24 30 q-6 22 4 30 q20 8 40 0 q10 -8 4 -30 q-24 10 -48 0z" fill="${stone}"/>
   <path d="M-24 44 q24 8 48 0 l-4 12 q-20 6 -40 0z" fill="#fff" stroke="${stoneD}" stroke-width="1.6"/>
   <path d="M-14 26 q14 -6 28 0 l-2 12 q-12 -5 -24 0z" fill="#f7f3e8" stroke="${stoneD}" stroke-width="1.4"/>
   <g class="anim-breath"><path d="M-20 28 q-4 -16 2 -26 q18 -8 36 0 q6 10 2 26 q-20 8 -40 0z" fill="${stone}"/></g>
   <path d="M-16 -6 q-4 -12 2 -20 M16 -6 q4 -12 -2 -20" stroke="${stoneD}" stroke-width="3" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-22" r="17" fill="${stone}"/>
   <path d="M-17 -22 a17 17 0 0 1 34 0 l0 -4 q-4 -12 -17 -12 q-13 0 -17 12z" fill="${blue}"/>
   <path d="M-17 -30 q17 -10 34 0 l-3 -6 q-14 -8 -28 0z" fill="${gold}"/>
   <path d="M-17 -22 l-5 16 q5 2 8 -2 M17 -22 l5 16 q-5 2 -8 -2" fill="${blue}"/>
   ${browsP(0,-28,6.8,expr,'#7a5a24')}
   ${eyeP(-6.4,-22,3,expr)} ${eyeP(6.4,-22,3,expr,.5)}
   <path d="M-2 -18 q2 2 0 4" stroke="#8a6f4d" stroke-width="1.6" fill="none" stroke-linecap="round"/>
   ${mouthP(who,0,-14,expr,4.8)}</g></g>`;
}
/* ---- الجرو الصغير: realistic puppy — side body, turned head (like memoCat).
   Short legs, floppy ears, brown/white, tail always wagging. ---- */
function puppyA7(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, who=o.who||'puppy';
  const fur='#b9834a', dark='#8a5a24', cream='#fff7ea';
  return `<g transform="translate(${x} ${y}) scale(${s*flip},${s})">
   <g class="anim-wag" style="animation-duration:1.6s"><path d="M24 8 q18 -2 20 -20" stroke="${dark}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
   <path d="M-14 26 v12 M10 26 v12" stroke="${dark}" stroke-width="6.4" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="12" rx="26" ry="17" fill="${fur}"/><ellipse cx="0" cy="18" rx="15" ry="10" fill="${cream}"/></g>
   <path d="M-22 2 q-6 -4 -4 -10 q6 -2 8 4z" fill="${cream}"/>
   <g transform="translate(-2,-14)">
     <path d="M-14 -6 q-8 2 -7 12 q1 8 8 8 q2 -10 -1 -20z" fill="${dark}"/>
     <path d="M14 -6 q8 2 7 12 q-1 8 -8 8 q-2 -10 1 -20z" fill="${dark}"/>
     <circle cx="0" cy="0" r="15.5" fill="${fur}"/>
     <ellipse cx="0" cy="6" rx="8" ry="6" fill="${cream}"/>
     <ellipse cx="0" cy="4" rx="3.4" ry="2.6" fill="#4a3226"/>
     ${eyeP(-6.4,-4,3,expr)} ${eyeP(6.4,-4,3,expr,.45)}
     ${mouthP(who,0,9,expr,4.2)}
     <path d="M-14 6 h-5 M-14 9 l-4 2 M14 6 h5 M14 9 l4 2" stroke="${dark}" stroke-width="1" stroke-linecap="round" opacity=".7"/>
   </g></g>`;
}
/* ---- النجم الصغير: little star friend with a face ---- */
function starFriend(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'star';
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <g class="anim-glow"><path d="M0 -16 L4.4 -5 L16 -4.6 L7 3 L10 15 L0 8.6 L-10 15 L-7 3 L-16 -4.6 L-4.4 -5Z" fill="#ffd34d" stroke="#e8a33d" stroke-width="1.6"/></g>
   ${eyeP(-4.4,-2,2.2,expr)} ${eyeP(4.4,-2,2.2,expr,.4)}
   ${mouthP(who,0,4,expr,3.4)}</g>`;
}
/* ---- props ---- */
function pyramidA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 -78 L72 34 L-72 34Z" fill="#e8c97a"/>
  <path d="M0 -78 L72 34 L8 34Z" fill="#d9a441"/>
  <path d="M-52 4 h104 M-38 -24 h76 M-24 -50 h48 M-58 18 h116" stroke="#c98f2e" stroke-width="2" opacity=".55"/>
  <path d="M0 -78 L10 -66 L-4 -62Z" fill="#f2d488"/></g>`;
}
function microbusA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-72 -6 q-6 -34 8 -44 q40 -12 96 -6 q22 4 26 22 l4 28 q0 8 -8 8 l-118 0 q-8 -2 -8 -8z" fill="#f7f7f2" stroke="#c9c9c2" stroke-width="2"/>
  <path d="M-72 -6 h142" stroke="#2e7d8a" stroke-width="7"/>
  <rect x="-62" y="-40" width="26" height="20" rx="4" fill="#bfe6f5"/><rect x="-30" y="-42" width="26" height="22" rx="4" fill="#bfe6f5"/><rect x="10" y="-42" width="26" height="22" rx="4" fill="#bfe6f5"/>
  <path d="M44 -42 h16 q12 4 14 16 l2 8 h-32z" fill="#bfe6f5"/>
  <path d="M-58 8 q14 -12 16 0 q-8 6 -16 0z" fill="#ffd34d" stroke="#e8a33d" stroke-width="1.6"/>
  <circle cx="-44" cy="10" r="11" fill="#4a3226"/><circle cx="-44" cy="10" r="4.6" fill="#c9c9c2"/>
  <circle cx="52" cy="10" r="11" fill="#4a3226"/><circle cx="52" cy="10" r="4.6" fill="#c9c9c2"/>
  <rect x="-58" y="-58" width="34" height="10" rx="3" fill="#f2c230"/></g>`;
}
function shoeA7(x,y,s,c){ c=c||'#e2483d'; return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-16 4 q-2 -8 6 -10 q4 -8 12 -6 q10 2 12 10 q2 8 -4 10 l-22 0 q-4 -1 -4 -4z" fill="${c}"/>
  <rect x="-14" y="4" width="30" height="5" rx="2" fill="#fff" opacity=".85"/>
  <circle cx="-6" cy="-4" r="1.8" fill="#fff"/><circle cx="2" cy="-4" r="1.8" fill="#fff"/></g>`;
}
function ballA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <circle r="13" fill="#e2483d"/><path d="M-13 0 a13 13 0 0 1 26 0 q-13 6 -26 0z" fill="#fff" opacity=".85"/>
  <circle cx="-4" cy="-5" r="2.4" fill="#fff" opacity=".8"/></g>`;
}
function mapA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-24" y="-18" width="48" height="36" rx="3" fill="#f7e3b0" stroke="#c9a86a" stroke-width="2"/>
  <path class="anim-dash" d="M-16 10 q8 -12 14 -4 q6 8 14 -6" stroke="#8a5a24" stroke-width="2.2" fill="none" stroke-dasharray="4 3"/>
  <path d="M12 -8 l3 6 l6 1 l-4 4 l1 6 l-6 -3 l-6 3 l1 -6 l-4 -4 l6 -1z" fill="#e2483d"/>
  <circle cx="-16" cy="10" r="2.6" fill="#2e7d8a"/></g>`;
}
function candleA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-5" y="-8" width="10" height="20" rx="3" fill="#fff7ea" stroke="#d9c9a3" stroke-width="1.4"/>
  <path class="anim-glow" d="M0 -22 q6 8 0 13 q-6 -5 0 -13z" fill="#f5a623"/>
  <circle class="anim-glow" cx="0" cy="-14" r="9" fill="#ffd34d" opacity=".28"/></g>`;
}
function lanternA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-9 -14 h18 M-11 -14 q0 -4 4 -4 h14 q4 0 4 4 M-11 10 q0 6 5 6 h12 q5 0 5 -6z" fill="#d9a41c" stroke="#8a5a24" stroke-width="1.6"/>
  <rect x="-8" y="-10" width="16" height="18" rx="3" fill="#fff3d6"/>
  <circle class="anim-glow" cx="0" cy="-1" r="5" fill="#f5a623"/></g>`;
}
function fountainA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="16" rx="52" ry="12" fill="#c9c9c2"/><ellipse cx="0" cy="13" rx="44" ry="9" fill="#4fb3e8"/>
  <rect x="-6" y="-22" width="12" height="34" rx="4" fill="#b7a67f"/>
  <path class="anim-flow" d="M0 -26 q-16 -4 -20 8 M0 -26 q16 -4 20 8 M0 -26 q0 -8 0 -2" stroke="#4fb3e8" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <circle class="anim-bub" cx="-14" cy="8" r="2.4" fill="#dff3ff"/><circle class="anim-bub" cx="10" cy="10" r="2" fill="#dff3ff" style="animation-delay:.8s"/></g>`;
}
function toyBoxA7(x,y,s,open){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-34" y="-6" width="68" height="34" rx="5" fill="#8a5a24"/><rect x="-34" y="-6" width="68" height="9" rx="4" fill="#a9743f"/>
  ${open?`<rect x="-38" y="-22" width="76" height="16" rx="4" fill="#a9743f" transform="rotate(-8 -38 -14)"/>${shoeA7(6,-16,.8)}${ballA7(-14,-16,.8)}`
        :`<rect x="-34" y="-14" width="68" height="10" rx="4" fill="#a9743f"/>${ballA7(-18,-16,.7)}`}
  <circle cx="0" cy="12" r="3" fill="#f2c230"/></g>`;
}
function shelfA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-46" y="-44" width="92" height="66" rx="4" fill="#e8dcc0"/>
  <rect x="-42" y="-22" width="84" height="5" fill="#c9a86a"/><rect x="-42" y="2" width="84" height="5" fill="#c9a86a"/>
  <rect x="-38" y="-40" width="12" height="16" rx="2" fill="#e2483d"/><rect x="-22" y="-40" width="12" height="16" rx="2" fill="#f2c230"/><rect x="-6" y="-40" width="12" height="16" rx="2" fill="#58b368"/><rect x="10" y="-40" width="12" height="16" rx="2" fill="#4f7ec9"/><rect x="26" y="-40" width="12" height="16" rx="2" fill="#9b7ede"/>
  <rect x="-38" y="-16" width="12" height="16" rx="2" fill="#f08a2e"/><rect x="-22" y="-16" width="12" height="16" rx="2" fill="#ef7d9b"/><rect x="-6" y="-16" width="12" height="16" rx="2" fill="#2e9e97"/><rect x="10" y="-16" width="12" height="16" rx="2" fill="#e2701d"/><rect x="26" y="-16" width="12" height="16" rx="2" fill="#7fb2e8"/>
  <circle cx="-30" cy="16" r="7" fill="#f08a2e"/><circle cx="-8" cy="16" r="7" fill="#e2483d"/><circle cx="14" cy="16" r="7" fill="#58b368"/><circle cx="32" cy="16" r="7" fill="#f2c230"/></g>`;
}
function fishBoxA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-40" y="-6" width="80" height="26" rx="5" fill="#bfe6f5" stroke="#7fb2c9" stroke-width="2"/>
  <ellipse cx="0" cy="-6" rx="40" ry="7" fill="#dff3ff"/>
  ${fishC(-20,-12,.7)}${fishC(6,-14,.6,{flip:1})}${fishC(26,-11,.55)}
  <circle cx="-30" cy="-2" r="2.4" fill="#fff"/><circle cx="10" cy="0" r="2" fill="#fff"/><circle cx="30" cy="2" r="2.6" fill="#fff"/></g>`;
}
function hieroA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})" stroke="#8a5a24" stroke-width="2.2" fill="none" stroke-linecap="round">
  <circle cx="-16" cy="0" r="7"/><circle cx="-16" cy="0" r="2.6" fill="#8a5a24" stroke="none"/>
  <path d="M-4 -8 q5 8 0 16 M4 -8 q5 8 0 16"/>
  <path d="M12 -6 h12 M12 0 h12 M12 6 h12"/></g>`;
}
function shadowPuppet(kind,x,y,s){ const c='#4a3a2c';
  const inner = kind==='rabbit'
    ?`<ellipse cx="0" cy="0" rx="16" ry="13" fill="${c}"/><path d="M-8 -8 q-5 -16 1 -22 q5 8 3 20 M6 -10 q2 -16 8 -20 q3 10 -2 22z" fill="${c}"/>`
    : kind==='bird'
    ?`<path d="M-16 4 q10 -12 20 -4 q8 -8 14 -4 q-8 4 -10 10 q-12 8 -24 -2z" fill="${c}"/><path d="M-16 4 q-6 -4 -12 -2" stroke="${c}" stroke-width="3" fill="none"/>`
    :`<ellipse cx="0" cy="0" rx="18" ry="12" fill="${c}"/><path d="M16 -2 q14 -2 12 8 q-8 2 -12 -4z" fill="${c}"/><circle cx="-12" cy="-6" r="3" fill="${c}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
}

/* ---- background helpers ---- */
function roomBg(wall,floor){ return `<rect width="400" height="300" fill="${wall}"/><rect y="238" width="400" height="62" fill="${floor}"/>`; }
function bedA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-58" y="-34" width="10" height="58" rx="4" fill="#8a5a24"/><rect x="48" y="-34" width="10" height="58" rx="4" fill="#8a5a24"/>
  <rect x="-58" y="-6" width="116" height="30" rx="6" fill="#f7f3e8"/>
  <rect x="-58" y="-6" width="116" height="14" rx="6" fill="#ef7d9b"/>
  <rect x="-52" y="-30" width="26" height="22" rx="6" fill="#fff"/></g>`;
}
function closetA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-34" y="-58" width="68" height="96" rx="5" fill="#a9743f"/><rect x="-34" y="-58" width="68" height="96" rx="5" fill="none" stroke="#8a5a24" stroke-width="2"/>
  <path d="M0 -58 v96" stroke="#8a5a24" stroke-width="3"/><circle cx="-8" cy="0" r="3" fill="#f2c230"/><circle cx="8" cy="0" r="3" fill="#f2c230"/></g>`;
}
function sofaA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-62" y="-26" width="124" height="34" rx="10" fill="#c96f5a"/>
  <rect x="-62" y="-40" width="124" height="22" rx="10" fill="#d9826f"/>
  <rect x="-62" y="-40" width="16" height="48" rx="8" fill="#d9826f"/><rect x="46" y="-40" width="16" height="48" rx="8" fill="#d9826f"/>
  <rect x="-34" y="-38" width="28" height="20" rx="5" fill="#f2c230"/><rect x="8" y="-38" width="28" height="20" rx="5" fill="#58b368"/></g>`;
}
function rugA7(x,y,s,c){ c=c||'#e8a33d'; return `<ellipse cx="${x}" cy="${y}" rx="${62*s}" ry="${13*s}" fill="${c}" opacity=".8"/><ellipse cx="${x}" cy="${y}" rx="${44*s}" ry="${9*s}" fill="#fff" opacity=".25"/>`; }
function windowA7(x,y,s,night){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-26" y="-34" width="52" height="58" rx="6" fill="${night?'#2c3e50':'#bfe6f5'}" stroke="#fff" stroke-width="3"/>
  <path d="M0 -34 v58 M-26 -5 h52" stroke="#fff" stroke-width="3"/>
  ${night?moon(8,-18,7)+`<circle cx="-12" cy="-20" r="1.8" fill="#fff"/><circle cx="12" cy="8" r="1.6" fill="#fff"/>`:sun(-10,-18,9)+cloud(12,10,.4)}</g>`;
}
function tableA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-40" y="-8" width="80" height="8" rx="3" fill="#a9743f"/><rect x="-32" y="0" width="6" height="26" rx="2" fill="#8a5a24"/><rect x="26" y="0" width="6" height="26" rx="2" fill="#8a5a24"/></g>`;
}
function schoolBldg(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-72" y="-72" width="144" height="104" rx="6" fill="#f7e3b0" stroke="#d9c9a3" stroke-width="2"/>
  <path d="M-78 -72 L0 -102 L78 -72z" fill="#c96f5a"/>
  <rect x="-14" y="-4" width="28" height="36" rx="4" fill="#8a5a24"/>
  <rect x="-58" y="-52" width="24" height="20" rx="3" fill="#bfe6f5"/><rect x="-28" y="-52" width="24" height="20" rx="3" fill="#bfe6f5"/><rect x="4" y="-52" width="24" height="20" rx="3" fill="#bfe6f5"/><rect x="34" y="-52" width="24" height="20" rx="3" fill="#bfe6f5"/>
  <rect x="-58" y="-20" width="24" height="20" rx="3" fill="#bfe6f5"/><rect x="34" y="-20" width="24" height="20" rx="3" fill="#bfe6f5"/>
  <path d="M0 -102 v-22" stroke="#8a5a24" stroke-width="3"/><path d="M0 -124 h20 l-5 6 l5 6 h-20z" fill="#e2483d"/>
  <g font-size="15" fill="#8a5a24" font-weight="bold"><text x="-30" y="-30">مدرسة</text></g></g>`;
}
function boardA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-62" y="-34" width="124" height="58" rx="5" fill="#2e7d5a" stroke="#8a5a24" stroke-width="3"/>
  <path d="M-46 -12 q10 -10 20 0 q10 10 20 0 M-46 12 q10 -8 20 0 q10 8 20 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".85"/>
  <circle cx="46" cy="-14" r="7" fill="#f2c230"/><circle cx="46" cy="10" r="5" fill="#ef7d9b"/></g>`;
}
function deskA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-30" y="-6" width="60" height="7" rx="3" fill="#c9a86a"/><rect x="-24" y="1" width="5" height="22" rx="2" fill="#8a5a24"/><rect x="19" y="1" width="5" height="22" rx="2" fill="#8a5a24"/>
  <rect x="-12" y="-16" width="10" height="10" rx="2" fill="#e2483d"/><rect x="2" y="-16" width="10" height="10" rx="2" fill="#4f7ec9"/></g>`;
}
function columnA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-14" y="-96" width="28" height="128" fill="#e8dcc0"/><rect x="-18" y="-102" width="36" height="10" rx="3" fill="#d9c9a3"/><rect x="-18" y="22" width="36" height="10" rx="3" fill="#d9c9a3"/>
  <path d="M-14 -84 h28 M-14 -60 h28 M-14 -36 h28" stroke="#c9b48a" stroke-width="2"/></g>`;
}
function pedestalA7(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-26" y="-34" width="52" height="58" rx="4" fill="#e8dcc0" stroke="#c9b48a" stroke-width="2"/>
  <rect x="-30" y="-40" width="60" height="8" rx="3" fill="#d9c9a3"/></g>`;
}
function buildingA7(x,y,s,c){ c=c||'#f2c9a3'; return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-40" y="-96" width="80" height="128" fill="${c}"/>
  <rect x="-32" y="-84" width="18" height="18" rx="2" fill="#ffd34d"/><rect x="14" y="-84" width="18" height="18" rx="2" fill="#bfe6f5"/>
  <rect x="-32" y="-54" width="18" height="18" rx="2" fill="#bfe6f5"/><rect x="14" y="-54" width="18" height="18" rx="2" fill="#ffd34d"/>
  <rect x="-32" y="-24" width="18" height="18" rx="2" fill="#ffd34d"/><rect x="14" y="-24" width="18" height="18" rx="2" fill="#bfe6f5"/>
  <rect x="-12" y="8" width="24" height="24" rx="3" fill="#8a5a24"/></g>`;
}
function buntingA7(x,y,w){ return `<g><path d="M${x} ${y} q${w/2} 26 ${w} 0" stroke="#8a5a24" stroke-width="2.4" fill="none"/>
  ${[0,1,2,3,4,5].map(i=>{const fx=x+w*i/5, fy=y+Math.sin(i/5*Math.PI)*13+4; const c=['#e2483d','#f2c230','#58b368','#4f7ec9','#ef7d9b','#e2701d'][i]; return `<path d="M${fx-6} ${fy} l6 12 l6 -12z" fill="${c}"/>`}).join('')}</g>`; }
function duneA7(){ return `<path d="M0 236 Q90 206 200 228 T400 224 V300 H0Z" fill="#f2dfa8"/><path d="M0 258 Q130 234 260 254 T400 250 V300 H0Z" fill="#e8cd8d"/>`; }
function starsA7(){ return `<g fill="#fff"><circle cx="40" cy="26" r="1.8"/><circle cx="110" cy="44" r="1.4"/><circle cx="180" cy="22" r="2"/><circle cx="250" cy="52" r="1.5"/><circle cx="320" cy="30" r="1.8"/><circle cx="370" cy="56" r="1.4"/><circle cx="70" cy="70" r="1.3"/><circle cx="210" cy="66" r="1.5"/><circle cx="300" cy="76" r="1.3"/><circle cx="150" cy="86" r="1.2"/></g>`; }
function nightSkyA7(){ return `<rect width="400" height="300" fill="#1d2b4a"/><rect y="238" width="400" height="62" fill="#2c3e50"/>${starsA7()}${moon(330,52,24)}`; }

const ART90_A7={
/* ---------- زين والجزمة الضايعة (ls_) ---------- */
ls_cover(){ return scene(roomBg('#f7ecd2','#d9b98a')+windowA7(330,70,1)+bedA7(110,220,1)+kid(210,196,1,{who:'zain',wave:1})+memoCat(310,226,.9)+shoeA7(160,258,1.2), '#f7ecd2', '#f3e6c8', 'ls_cover'); },
ls_morning(){ return scene(roomBg('#f7ecd2','#d9b98a')+bedA7(96,224,1)+kid(210,192,1.05,{who:'zain',expr:'surprise'})+shoeA7(300,262,1.1)+`<g font-size="15" fill="#8a5a24" font-weight="bold"><text x="252" y="120">؟</text></g>`, '#f7ecd2', '#f3e6c8', 'ls_morning'); },
ls_search(){ return scene(roomBg('#f7ecd2','#d9b98a')+bedA7(90,220,1)+`<g transform="translate(210 120)"><rect x="-30" y="-40" width="60" height="150" rx="8" fill="#a9743f"/><circle cx="24" cy="30" r="4" fill="#f2c230"/></g>`+kid(300,200,1,{who:'zain',expr:'surprise'})+rugA7(200,268,1), '#f7ecd2', '#f3e6c8', 'ls_search'); },
ls_sad(){ return scene(roomBg('#f7ecd2','#d9b98a')+closetA7(80,180,.95)+sofaA7(270,216,.9)+tableA7(170,240,.9)+kid(200,196,1,{who:'zain',expr:'sad'})+`<circle class="anim-tear" cx="196" cy="186" r="2.6" fill="#7fb2e8"/><circle class="anim-tear" cx="206" cy="190" r="2.2" fill="#7fb2e8" style="animation-delay:.6s"/>`, '#f7ecd2', '#f3e6c8', 'ls_sad'); },
ls_memo(){ return scene(roomBg('#f7ecd2','#d9b98a')+toyBoxA7(250,238,1.1)+memoCat(150,224,1,{walk:1})+kid(80,198,1,{who:'zain',expr:'surprise'})+rugA7(200,272,1), '#f7ecd2', '#f3e6c8', 'ls_memo'); },
ls_box(){ return scene(roomBg('#f7ecd2','#d9b98a')+toyBoxA7(240,238,1.15)+kid(110,196,1.05,{who:'zain',expr:'surprise',wave:1})+memoCat(320,228,.9), '#f7ecd2', '#f3e6c8', 'ls_box'); },
ls_open(){ return scene(roomBg('#f7ecd2','#d9b98a')+toyBoxA7(240,238,1.15,1)+kid(110,196,1.05,{who:'zain',expr:'happy',wave:1})+memoCat(320,228,.9)+sparks([[240,200,3],[268,190,2.4],[216,196,2.2]]), '#f7ecd2', '#f3e6c8', 'ls_open'); },
ls_found(){ return scene(roomBg('#f7ecd2','#d9b98a')+kid(170,196,1.05,{who:'zain',expr:'laugh'})+memoCat(268,226,.95)+shoeA7(120,258,1.1)+sparks([[200,140,3],[240,130,2.4],[160,140,2.2]]), '#f7ecd2', '#f3e6c8', 'ls_found'); },
ls_end(){ return scene(roomBg('#f7ecd2','#d9b98a')+toyBoxA7(300,240,1)+kid(170,196,1,{who:'zain'})+memoCat(250,230,.85)+shoeA7(120,262,1)+shoeA7(146,262,1,'#4f7ec9'), '#f7ecd2', '#f3e6c8', 'ls_end'); },
/* ---------- مين رسم على الحيطة؟ (wd_) ---------- */
wd_cover(){ return scene(roomBg('#f7ecd2','#d9b98a')+`<rect x="120" y="60" width="160" height="90" rx="8" fill="#fff" stroke="#d9c9a3" stroke-width="3"/><circle cx="170" cy="92" r="16" fill="#f2c230"/><path d="M150 130 q50 -14 100 0 l-6 14 h-88z" fill="#58b368"/><path d="M200 118 v22 M186 108 l-8 -8 M214 108 l8 -8" stroke="#8a5a24" stroke-width="3" fill="none"/>`+sofaA7(200,236,.9)+kid(90,206,.95,{who:'zain'})+kidA7(320,206,.95,{who:'nour'})+memoCat(250,246,.7), '#f7ecd2', '#f3e6c8', 'wd_cover'); },
wd_found(){ return scene(roomBg('#f7ecd2','#d9b98a')+`<rect x="130" y="56" width="150" height="86" rx="8" fill="#fff" stroke="#d9c9a3" stroke-width="3"/><circle cx="180" cy="88" r="15" fill="#f2c230"/><path d="M160 126 q45 -12 90 0 l-6 12 h-78z" fill="#58b368"/>`+manA7(300,196,1.05,{who:'baba',expr:'surprise'})+kid(110,210,.95,{who:'zain',expr:'scared'}), '#f7ecd2', '#f3e6c8', 'wd_found'); },
wd_deny(){ return scene(roomBg('#f7ecd2','#d9b98a')+manA7(200,192,1.05,{who:'baba'})+kid(90,210,.95,{who:'zain',expr:'scared'})+kid(310,210,.95,{who:'salma',expr:'scared'})+memoCat(250,244,.75,{expr:'sad'}), '#f7ecd2', '#f3e6c8', 'wd_deny'); },
wd_worry(){ return scene(roomBg('#f7ecd2','#d9b98a')+kid(200,196,1.05,{who:'zain',expr:'scared'})+`<g transform="translate(268 120)"><circle cx="0" cy="0" r="13" fill="#e2483d"/><path d="M0 4 q-8 -8 0 -14 q8 6 0 14z" fill="#c92a2a"/></g>`+`<circle cx="188" cy="182" r="3" fill="#f5a08c" opacity=".8"/><circle cx="212" cy="182" r="3" fill="#f5a08c" opacity=".8"/>`, '#f7ecd2', '#f3e6c8', 'wd_worry'); },
wd_hands(){ return scene(roomBg('#f7ecd2','#d9b98a')+manA7(130,196,1.05,{who:'baba'})+kid(290,204,1,{who:'zain',expr:'sad'})+`<g transform="translate(290 236)"><ellipse cx="-14" cy="0" rx="7" ry="5" fill="#e2483d"/><ellipse cx="4" cy="2" rx="6" ry="5" fill="#4f7ec9"/><ellipse cx="18" cy="0" rx="6" ry="5" fill="#f2c230"/></g>`, '#f7ecd2', '#f3e6c8', 'wd_hands'); },
wd_confess(){ return scene(roomBg('#f7ecd2','#d9b98a')+kid(140,200,1,{who:'zain',expr:'sad'})+manA7(290,194,1.05,{who:'baba'})+`<path d="M120 260 q20 8 40 0" stroke="#d9b98a" stroke-width="3" fill="none"/>`, '#f7ecd2', '#f3e6c8', 'wd_confess'); },
wd_forgive(){ return scene(roomBg('#f7ecd2','#d9b98a')+manA7(150,194,1.05,{who:'baba'})+kid(270,204,1,{who:'zain'})+sparks([[210,130,3],[240,120,2.4]]), '#f7ecd2', '#f3e6c8', 'wd_forgive'); },
wd_paint(){ return scene(roomBg('#f7ecd2','#d9b98a')+`<rect x="110" y="200" width="180" height="60" rx="6" fill="#fff" stroke="#d9c9a3" stroke-width="2"/><circle cx="160" cy="228" r="10" fill="#f2c230"/><path d="M190 244 q30 -10 60 0" stroke="#58b368" stroke-width="4" fill="none"/>`+kid(90,206,.9,{who:'zain'})+kid(320,206,.9,{who:'salma'})+manA7(200,150,.95,{who:'baba'})+womanA7(255,160,.9,{who:'mama'}), '#f7ecd2', '#f3e6c8', 'wd_paint'); },
wd_end(){ return scene(roomBg('#f7ecd2','#d9b98a')+manA7(150,194,1.05,{who:'baba'})+kid(260,206,1,{who:'zain',expr:'laugh'})+memoCat(330,240,.8)+sparks([[200,120,3],[240,110,2.4],[170,120,2.2]]), '#f7ecd2', '#f3e6c8', 'wd_end'); },
/* ---------- ميمو في السوبر ماركت (ms_) ---------- */
ms_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+`<rect x="90" y="90" width="220" height="150" rx="8" fill="#f7f3e8" stroke="#d9c9a3" stroke-width="3"/><rect x="150" y="150" width="100" height="90" rx="6" fill="#bfe6f5"/><g font-size="17" fill="#2e7d8a" font-weight="bold"><text x="140" y="128">سوبر ماركت</text></g>`+womanA7(140,196,1,{who:'mama'})+memoCat(250,232,.9), '#aee3ff', '#e8f7ff', 'ms_cover'); },
ms_enter(){ return scene(roomBg('#f7f3e8','#d9c9a3')+shelfA7(110,150,1)+shelfA7(300,150,1)+womanA7(200,180,1,{who:'mama'})+memoCat(280,232,.85), '#f7f3e8', '#efe8d2', 'ms_enter'); },
ms_fish(){ return scene(roomBg('#dff3ff','#bfe6f5')+fishBoxA7(200,210,1.3)+memoCat(110,226,.95,{expr:'surprise'})+sparks([[200,160,2.6],[230,150,2.2],[170,156,2.2]]), '#dff3ff', '#cfe8f5', 'ms_fish'); },
ms_lost(){ return scene(roomBg('#f7f3e8','#d9c9a3')+shelfA7(90,150,1)+shelfA7(200,150,1)+shelfA7(310,150,1)+memoCat(200,230,.9,{expr:'scared'}), '#f7f3e8', '#efe8d2', 'ms_lost'); },
ms_scared(){ return scene(roomBg('#f7f3e8','#d9c9a3')+shelfA7(90,150,1)+shelfA7(310,150,1)+memoCat(200,228,.95,{expr:'scared'})+womanA7(60,190,.9,{who:'clerk',flip:1})+manA7(340,190,.95,{who:'mahmoud',flip:1})+`<circle class="anim-tear" cx="196" cy="216" r="2.4" fill="#7fb2e8"/>`, '#f7f3e8', '#efe8d2', 'ms_scared'); },
ms_think(){ return scene(roomBg('#f7f3e8','#d9c9a3')+`<rect x="240" y="90" width="120" height="110" rx="8" fill="#c9a86a"/><rect x="250" y="100" width="100" height="60" rx="5" fill="#7fb2e8"/><g font-size="14" fill="#fff" font-weight="bold"><text x="262" y="132">كاشير</text></g>`+memoCat(160,228,.95,{expr:'sad'})+womanA7(300,180,1,{who:'clerk'}), '#f7f3e8', '#efe8d2', 'ms_think'); },
ms_help(){ return scene(roomBg('#f7f3e8','#d9c9a3')+womanA7(270,184,1.05,{who:'clerk'})+memoCat(120,230,.95)+`<rect x="240" y="90" width="120" height="110" rx="8" fill="#c9a86a"/>`, '#f7f3e8', '#efe8d2', 'ms_help'); },
ms_reunion(){ return scene(roomBg('#f7f3e8','#d9c9a3')+womanA7(140,188,1.05,{who:'mama',expr:'laugh'})+memoCat(250,230,.95)+sparks([[200,120,3],[240,110,2.4],[160,120,2.2]]), '#f7f3e8', '#efe8d2', 'ms_reunion'); },
ms_end(){ return scene(roomBg('#f7f3e8','#d9c9a3')+shelfA7(200,140,1)+womanA7(140,192,1,{who:'mama'})+memoCat(250,234,.9), '#f7f3e8', '#efe8d2', 'ms_end'); },
/* ---------- يوم المدرسة الأول (fs_) ---------- */
fs_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+schoolBldg(200,190,1)+kid(110,214,1,{who:'salma',wave:1})+womanA7(310,192,1,{who:'mama'})+butterfly(80,110,'#ef7d9b',.9), '#aee3ff', '#e8f7ff', 'fs_cover'); },
fs_ready(){ return scene(roomBg('#f7ecd2','#d9b98a')+bedA7(90,224,1)+kid(220,196,1.05,{who:'salma'})+`<g transform="translate(300 190)"><rect x="-16" y="-24" width="32" height="34" rx="7" fill="#ef7d9b"/><rect x="-16" y="-24" width="32" height="10" rx="5" fill="#e86a92"/><circle cx="0" cy="6" r="4" fill="#f2c230"/></g>`, '#f7ecd2', '#f3e6c8', 'fs_ready'); },
fs_afraid(){ return scene(roomBg('#f7ecd2','#d9b98a')+womanA7(130,190,1.05,{who:'mama'})+kid(280,204,1,{who:'salma',expr:'scared'})+`<g transform="translate(330 130)"><ellipse cx="0" cy="0" rx="14" ry="10" fill="#fff" stroke="#d9c9a3" stroke-width="2"/><path d="M-6 -2 q6 -4 12 0" stroke="#8a5a24" stroke-width="2" fill="none"/></g>`, '#f7ecd2', '#f3e6c8', 'fs_afraid'); },
fs_arrive(){ return scene(sun(52,44,26)+cloud(310,38,.85)+hills('#BEE8C9','#8FD0A0')+schoolBldg(200,196,.95)+kid(90,222,.9,{who:'zain'})+kid(320,222,.9,{who:'salma'})+kidA7(140,226,.85,{who:'yassin'})+butterfly(260,110,'#58b368',.9), '#aee3ff', '#e8f7ff', 'fs_arrive'); },
fs_door(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+schoolBldg(230,196,.95)+womanA7(90,196,1,{who:'mama'})+kid(330,214,1,{who:'salma',expr:'sad'})+`<path d="M120 250 q40 10 90 0" stroke="#d9b98a" stroke-width="3" fill="none"/>`, '#aee3ff', '#e8f7ff', 'fs_door'); },
fs_meet(){ return scene(roomBg('#fdf6e3','#d9b98a')+boardA7(200,110,.95)+deskA7(120,230,.95)+deskA7(290,230,.95)+kid(140,200,.95,{who:'salma',expr:'sad'})+kidA7(270,200,.95,{who:'nour',wave:1}), '#fdf6e3', '#f3e6c8', 'fs_meet'); },
fs_play(){ return scene(roomBg('#fdf6e3','#d9b98a')+`<rect x="120" y="220" width="160" height="36" rx="6" fill="#e8dcc0"/><rect x="140" y="196" width="16" height="16" rx="3" fill="#e2483d"/><rect x="162" y="196" width="16" height="16" rx="3" fill="#f2c230"/><rect x="184" y="196" width="16" height="16" rx="3" fill="#58b368"/><rect x="206" y="196" width="16" height="16" rx="3" fill="#4f7ec9"/>`+kid(110,200,1,{who:'salma',expr:'laugh'})+kidA7(290,200,1,{who:'nour',expr:'laugh'})+musicNote(200,120,1.1)+musicNote(240,96,.9,'#e2701d'), '#fdf6e3', '#f3e6c8', 'fs_play'); },
fs_home(){ return scene(roomBg('#f7ecd2','#d9b98a')+womanA7(130,192,1.05,{who:'mama'})+kid(280,204,1,{who:'salma',expr:'laugh',wave:1})+sparks([[210,120,3],[240,110,2.4]]), '#f7ecd2', '#f3e6c8', 'fs_home'); },
fs_end(){ return scene(roomBg('#f7ecd2','#d9b98a')+womanA7(140,192,1.05,{who:'mama'})+kid(270,204,1,{who:'salma'})+memoCat(330,242,.75), '#f7ecd2', '#f3e6c8', 'fs_end'); },

/* ---------- حفلة الحارة والكهربا اللي قطعت (pc_) ---------- */
pcp_cover(){ return scene(nightSkyA7()+buildingA7(60,210,.9,'#e8b98a')+buildingA7(340,210,.9,'#c9a8d9')+buntingA7(60,60,280)+kid(130,216,.95,{who:'zain',wave:1})+kid(270,216,.95,{who:'salma'})+memoCat(200,240,.8)+`<ellipse cx="200" cy="252" rx="26" ry="12" fill="#c96f5a"/><ellipse cx="200" cy="240" rx="24" ry="10" fill="#f7e3b0"/>`, '#1d2b4a', '#2c3e50', 'pcp_cover'); },
pc_ready(){ return scene(`<rect width="400" height="300" fill="#f2b98a"/><rect y="238" width="400" height="62" fill="#d9a06a"/>`+sun(340,52,24)+buildingA7(50,210,.9)+buildingA7(350,210,.9,'#c9a8d9')+buntingA7(50,70,300)+kid(150,220,.9,{who:'zain'})+kid(250,220,.9,{who:'salma'})+memoCat(310,242,.75), '#f2b98a', '#f7d9a8', 'pc_ready'); },
pc_help(){ return scene(`<rect width="400" height="300" fill="#f2b98a"/><rect y="238" width="400" height="62" fill="#d9a06a"/>`+buntingA7(40,66,320)+kid(120,214,.95,{who:'zain',wave:1})+kid(220,214,.95,{who:'salma',wave:1})+manA7(310,200,1,{who:'saad'})+womanA7(60,206,.95,{who:'mama'})+`<ellipse cx="60" cy="252" rx="20" ry="7" fill="#d9c9a3"/><circle cx="52" cy="246" r="5" fill="#e8c97a"/><circle cx="64" cy="246" r="5" fill="#e8c97a"/>`, '#f2b98a', '#f7d9a8', 'pc_help'); },
pc_dark(){ return scene(nightSkyA7()+buildingA7(60,210,.9,'#6e5a6e')+buildingA7(340,210,.9,'#5a4a6e')+kid(130,216,.95,{who:'zain',expr:'sad'})+kid(270,216,.95,{who:'salma',expr:'sad'})+memoCat(200,242,.8,{expr:'scared'})+`<g font-size="15" fill="#fff" font-weight="bold"><text x="150" y="90">الحفلة خلصت!</text></g>`, '#1d2b4a', '#2c3e50', 'pc_dark'); },
pc_idea(){ return scene(nightSkyA7()+buildingA7(60,210,.9,'#6e5a6e')+buildingA7(340,210,.9,'#5a4a6e')+kid(160,214,1,{who:'zain',wave:1})+kid(270,216,.95,{who:'salma',expr:'surprise'})+lanternA7(110,200,1.1)+candleA7(320,230,1), '#1d2b4a', '#2c3e50', 'pc_idea'); },
pc_candles(){ return scene(nightSkyA7()+buildingA7(60,210,.9)+buildingA7(340,210,.9,'#c9a8d9')+manA7(100,200,1,{who:'baba'})+womanA7(300,204,.95,{who:'mama'})+candleA7(150,230,1.1)+lanternA7(250,200,1.1)+candleA7(200,240,1)+kid(200,226,.8,{who:'zain',expr:'happy'}), '#1d2b4a', '#2c3e50', 'pc_candles'); },
pc_light(){ return scene(nightSkyA7()+buildingA7(60,210,.9)+buildingA7(340,210,.9,'#c9a8d9')+candleA7(90,226,1.2)+lanternA7(160,190,1.2)+candleA7(310,226,1.2)+lanternA7(250,180,1)+kid(130,220,.9,{who:'zain'})+kid(270,220,.9,{who:'salma'})+memoCat(200,244,.8), '#1d2b4a', '#2c3e50', 'pc_light'); },
pc_sing(){ return scene(nightSkyA7()+buildingA7(60,210,.9)+buildingA7(340,210,.9,'#c9a8d9')+manA7(200,196,1.05,{who:'saad',expr:'laugh'})+kid(110,220,.9,{who:'zain',expr:'laugh'})+kid(290,220,.9,{who:'salma',expr:'laugh'})+musicNote(150,120,1.1)+musicNote(250,100,.9,'#e2701d')+musicNote(200,80,1,'#58b368')+lanternA7(330,210,1), '#1d2b4a', '#2c3e50', 'pc_sing'); },
pc_shadow(){ return scene(nightSkyA7()+`<rect x="110" y="60" width="180" height="130" rx="8" fill="#f7f3e8" opacity=".92"/>`+shadowPuppet('rabbit',170,120,1.1)+shadowPuppet('bird',240,100,.9)+shadowPuppet('elephant',215,160,1)+kid(110,220,.9,{who:'salma',wave:1})+kid(290,220,.9,{who:'zain',expr:'laugh'})+candleA7(200,240,1), '#1d2b4a', '#2c3e50', 'pc_shadow'); },
pc_back(){ return scene(nightSkyA7()+buildingA7(60,210,.9)+buildingA7(340,210,.9,'#c9a8d9')+buntingA7(60,60,280)+candleA7(90,232,1)+lanternA7(310,200,1)+kid(140,218,.95,{who:'zain',expr:'laugh'})+kid(260,218,.95,{who:'salma',expr:'laugh'})+memoCat(200,244,.8), '#1d2b4a', '#2c3e50', 'pc_back'); },
pcp_end(){ return scene(nightSkyA7()+buildingA7(60,210,.9)+buildingA7(340,210,.9,'#c9a8d9')+kid(170,214,1.05,{who:'zain',expr:'laugh'})+kid(270,218,.95,{who:'salma'})+lanternA7(120,200,1.1)+candleA7(320,230,1)+sparks([[200,120,3],[240,110,2.4],[160,120,2.2]]), '#1d2b4a', '#2c3e50', 'pcp_end'); },
/* ---------- الميكروباص وحقيبة المدرسة (mb_) ---------- */
mb_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+microbusA7(200,206,1)+kidA7(80,222,.95,{who:'yassin',wave:1})+kid(320,222,.95,{who:'salma'}), '#aee3ff', '#e8f7ff', 'mb_cover'); },
mb_ride(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+microbusA7(190,200,1.05)+kidA7(330,222,.9,{who:'yassin',wave:1})+bigTree(60,150,.8), '#aee3ff', '#e8f7ff', 'mb_ride'); },
mb_forget(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+microbusA7(280,200,1)+kidA7(110,220,1,{who:'yassin',expr:'laugh'})+kid(60,224,.9,{who:'zain',expr:'laugh'})+`<g transform="translate(252 176)"><rect x="-14" y="-20" width="28" height="30" rx="6" fill="#ef7d9b"/><rect x="-14" y="-20" width="28" height="9" rx="4" fill="#e86a92"/></g>`, '#aee3ff', '#e8f7ff', 'mb_forget'); },
mb_school(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+schoolBldg(240,196,.95)+kidA7(100,214,1,{who:'yassin',expr:'scared'})+`<g font-size="15" fill="#8a5a24" font-weight="bold"><text x="150" y="120">؟</text><text x="180" y="110">؟</text></g>`, '#aee3ff', '#e8f7ff', 'mb_school'); },
mb_sister(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+schoolBldg(300,196,.9)+kidA7(110,214,1,{who:'yassin',expr:'sad'})+kid(220,214,1,{who:'salma'})+`<g transform="translate(150 120)"><ellipse cx="0" cy="0" rx="22" ry="14" fill="#fff" stroke="#d9c9a3" stroke-width="2"/><path d="M-8 0 h16" stroke="#8a5a24" stroke-width="2"/></g>`, '#aee3ff', '#e8f7ff', 'mb_sister'); },
mb_clue(){ return scene(sun(340,42,26)+hills('#F2D492','#E3BC6B')+kidA7(200,210,1.05,{who:'yassin'})+`<g transform="translate(290 110)"><ellipse cx="0" cy="0" rx="30" ry="18" fill="#fff" stroke="#d9c9a3" stroke-width="2"/><path d="M-24 -2 q12 -10 14 0 q-7 5 -14 0z" fill="#ffd34d" stroke="#e8a33d" stroke-width="1.6"/><circle cx="14" cy="-2" r="7" fill="#2e5a9e"/></g>`, '#ffe0ae', '#fff3d6', 'mb_clue'); },
mb_station(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+microbusA7(300,206,.9)+manA7(90,200,1,{who:'mahmoud'})+kidA7(170,222,.9,{who:'yassin'})+kid(230,222,.9,{who:'salma'}), '#aee3ff', '#e8f7ff', 'mb_station'); },
mb_mahmoud(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+manA7(130,198,1.05,{who:'mahmoud',wave:1})+kidA7(250,220,.95,{who:'yassin',expr:'happy'})+kid(320,222,.9,{who:'salma'})+microbusA7(200,252,.7), '#aee3ff', '#e8f7ff', 'mb_mahmoud'); },
mb_fathi(){ return scene(roomBg('#f7ecd2','#d9b98a')+`<rect x="150" y="60" width="100" height="150" rx="8" fill="#a9743f"/><circle cx="238" cy="140" r="5" fill="#f2c230"/>`+manA7(280,196,1.05,{who:'fathi',expr:'laugh'})+kidA7(110,214,1,{who:'yassin',expr:'happy'})+`<g transform="translate(180 240)"><rect x="-14" y="-20" width="28" height="30" rx="6" fill="#ef7d9b"/><rect x="-14" y="-20" width="28" height="9" rx="4" fill="#e86a92"/></g>`, '#f7ecd2', '#f3e6c8', 'mb_fathi'); },
mb_thanks(){ return scene(roomBg('#f7ecd2','#d9b98a')+manA7(130,196,1.05,{who:'fathi'})+kidA7(270,214,1,{who:'yassin',expr:'laugh'})+`<rect x="230" y="216" width="34" height="26" rx="3" fill="#fff" stroke="#d9c9a3" stroke-width="2"/><circle cx="247" cy="229" r="8" fill="#f2c230"/>`, '#f7ecd2', '#f3e6c8', 'mb_thanks'); },
mb_end(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+kidA7(150,216,1,{who:'yassin',expr:'laugh'})+kid(260,216,1,{who:'salma'})+`<g transform="translate(200 250)"><rect x="-14" y="-20" width="28" height="30" rx="6" fill="#ef7d9b"/></g>`+sparks([[200,120,3],[240,110,2.4]]), '#aee3ff', '#e8f7ff', 'mb_end'); },
/* ---------- زين وسلمى ولغز الكنز في الهرم (pt_) ---------- */
pt_cover(){ return scene(sun(340,46,30)+duneA7()+pyramidA7(110,210,1.1)+pyramidA7(280,222,.8)+kid(150,222,.95,{who:'zain',wave:1})+kid(250,222,.95,{who:'salma'})+womanA7(330,206,.95,{who:'nadiya'}), '#ffe0ae', '#fff3d6', 'pt_cover'); },
pt_arrive(){ return scene(sun(52,44,26)+duneA7()+pyramidA7(300,214,1)+womanA7(120,204,1,{who:'nadiya',wave:1})+kid(210,224,.95,{who:'zain'})+kid(280,224,.95,{who:'salma'})+kidA7(340,228,.85,{who:'yassin'}), '#ffe0ae', '#fff3d6', 'pt_arrive'); },
pt_maps(){ return scene(sun(52,44,26)+duneA7()+pyramidA7(320,220,.7)+womanA7(110,200,1,{who:'nadiya'})+mapA7(200,190,1.2)+kid(280,222,.95,{who:'zain',expr:'surprise'})+kid(340,226,.85,{who:'salma'}), '#ffe0ae', '#fff3d6', 'pt_maps'); },
pt_riddle1(){ return scene(sun(340,46,28)+duneA7()+pyramidA7(200,196,1.15)+kid(90,224,.95,{who:'zain'})+kid(310,224,.95,{who:'salma',wave:1}), '#ffe0ae', '#fff3d6', 'pt_riddle1'); },
pt_riddle2(){ return scene(sun(52,44,26)+duneA7()+`<ellipse cx="200" cy="252" rx="60" ry="10" fill="#c9a86a"/><ellipse cx="170" cy="248" rx="12" ry="8" fill="#b7a67f"/><ellipse cx="230" cy="254" rx="12" ry="8" fill="#b7a67f"/>`+kid(130,222,.95,{who:'zain'})+kid(280,222,.95,{who:'salma'})+`<rect x="196" y="238" width="14" height="10" rx="2" fill="#fff" transform="rotate(-12 203 243)"/>`, '#ffe0ae', '#fff3d6', 'pt_riddle2'); },
pt_mirror(){ return scene(sun(52,44,26)+duneA7()+pyramidA7(320,222,.7)+kid(140,222,1,{who:'zain'})+kid(260,222,1,{who:'salma'})+`<g transform="translate(200 148)"><circle cx="0" cy="-8" r="18" fill="#bfe6f5" stroke="#7fb2c9" stroke-width="3"/><circle cx="0" cy="-8" r="12" fill="#dff3ff"/><rect x="-3" y="10" width="6" height="18" rx="3" fill="#8a5a24"/></g>`+`<rect x="160" y="196" width="80" height="30" rx="3" fill="#fff" stroke="#c9a86a" stroke-width="2"/>`+hieroA7(200,211,1.2), '#ffe0ae', '#fff3d6', 'pt_mirror'); },
pt_code(){ return scene(sun(52,44,26)+duneA7()+pyramidA7(320,222,.7)+kid(140,222,1,{who:'zain',expr:'laugh'})+kid(260,222,1,{who:'salma',expr:'laugh'})+`<g transform="translate(200 170)"><rect x="-16" y="-24" width="32" height="48" rx="14" fill="#bfe6f5" stroke="#7fb2c9" stroke-width="3"/></g>`+`<g font-size="15" fill="#8a5a24" font-weight="bold"><text x="120" y="120">شوف الشمس</text></g>`+sparks([[200,140,3],[230,130,2.4]]), '#ffe0ae', '#fff3d6', 'pt_code'); },
pt_shadow(){ return scene(sun(340,46,28)+duneA7()+pyramidA7(140,200,1.05)+`<path d="M140 262 L330 236 L330 252 L140 272z" fill="#b7a67f" opacity=".55"/>`+kid(260,222,.95,{who:'salma',wave:1})+kid(320,224,.9,{who:'zain',expr:'surprise'}), '#ffe0ae', '#fff3d6', 'pt_shadow'); },
pt_dig(){ return scene(sun(52,44,26)+duneA7()+pyramidA7(320,224,.65)+kid(120,222,1,{who:'zain'})+kid(220,222,1,{who:'salma'})+`<ellipse cx="300" cy="252" rx="26" ry="8" fill="#c9a86a"/><rect x="288" y="238" width="24" height="12" rx="3" fill="#8a5a24"/>`, '#ffe0ae', '#fff3d6', 'pt_dig'); },
pt_box(){ return scene(sun(52,44,26)+duneA7()+pyramidA7(320,224,.65)+kid(120,222,1,{who:'zain',expr:'surprise'})+kid(220,222,1,{who:'salma',expr:'surprise'})+`<g transform="translate(300 240)"><rect x="-16" y="-12" width="32" height="20" rx="4" fill="#8a5a24"/><rect x="-18" y="-18" width="36" height="8" rx="3" fill="#a9743f"/></g>`+sparks([[300,214,3],[280,220,2.2]]), '#ffe0ae', '#fff3d6', 'pt_box'); },
pt_open(){ return scene(sun(52,44,26)+duneA7()+pyramidA7(330,224,.6)+kid(120,222,1,{who:'zain',expr:'laugh'})+kid(240,222,1,{who:'salma',expr:'laugh'})+`<g transform="translate(180 240)"><rect x="-16" y="-10" width="32" height="18" rx="4" fill="#8a5a24"/><circle cx="-8" cy="2" r="5" fill="#f2c230"/><circle cx="8" cy="2" r="5" fill="#f2c230"/></g>`+`<rect x="120" y="104" width="160" height="30" rx="3" fill="#fff" stroke="#d9c9a3" stroke-width="2"/><g font-size="14" fill="#8a5a24" text-anchor="middle"><text x="200" y="124">الكنز الحقيقي</text></g>`, '#ffe0ae', '#fff3d6', 'pt_open'); },
pt_share(){ return scene(sun(52,44,26)+duneA7()+pyramidA7(320,224,.65)+kid(110,222,.95,{who:'zain'})+kid(200,222,.95,{who:'salma'})+kidA7(290,224,.9,{who:'yassin',wave:1})+kidA7(340,228,.85,{who:'menna'})+mapA7(155,190,1), '#ffe0ae', '#fff3d6', 'pt_share'); },
pt_end(){ return scene(sun(340,46,28)+duneA7()+pyramidA7(120,222,.9)+pyramidA7(300,228,.7)+kid(180,222,1,{who:'zain',expr:'laugh'})+kid(260,222,1,{who:'salma',expr:'laugh'})+sparks([[200,140,3],[240,130,2.4],[160,140,2.2]]), '#ffe0ae', '#fff3d6', 'pt_end'); },
/* ---------- المحقق ميمو ومين خد الكورة (dm_) ---------- */
dm_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(340,120,.9)+memoCat(150,206,1.05)+`<g transform="translate(150 172) scale(1.05)"><path d="M-16 0 a16 10 0 0 1 32 0z" fill="#8a5a24"/><ellipse cx="0" cy="0" rx="21" ry="5" fill="#6e4423"/></g>`+ballA7(260,246,1.1)+kid(320,222,.9,{who:'zain',wave:1}), '#aee3ff', '#e8f7ff', 'dm_cover'); },
dm_case(){ return scene(sun(52,44,26)+hills('#BEE8C9','#8FD0A0')+memoCat(200,206,1.1)+`<g transform="translate(200 170) scale(1.1)"><path d="M-16 0 a16 10 0 0 1 32 0z" fill="#8a5a24"/><ellipse cx="0" cy="0" rx="21" ry="5" fill="#6e4423"/></g>`+`<g transform="translate(280 200)"><circle cx="0" cy="0" r="12" fill="none" stroke="#8a5a24" stroke-width="3.4"/><path d="M9 9 l14 14" stroke="#8a5a24" stroke-width="4" stroke-linecap="round"/></g>`, '#aee3ff', '#e8f7ff', 'dm_case'); },
dm_missing(){ return scene(hills('#BEE8C9','#8FD0A0')+bigTree(60,120,.85)+kid(150,214,1,{who:'zain',expr:'sad'})+kid(260,214,1,{who:'salma',expr:'sad'})+memoCat(340,232,.85)+`<ellipse cx="200" cy="252" rx="30" ry="7" fill="#8FD0A0" opacity=".7"/>`, '#aee3ff', '#e8f7ff', 'dm_missing'); },
dm_clues(){ return scene(hills('#BEE8C9','#8FD0A0')+memoCat(150,210,1)+`<g transform="translate(230 200)"><circle cx="0" cy="0" r="12" fill="none" stroke="#8a5a24" stroke-width="3.4"/><path d="M9 9 l14 14" stroke="#8a5a24" stroke-width="4" stroke-linecap="round"/></g>`+`<g fill="#7fb2e8"><ellipse cx="260" cy="252" rx="7" ry="4.6"/><ellipse cx="282" cy="254" rx="7" ry="4.6"/><ellipse cx="304" cy="252" rx="7" ry="4.6"/><ellipse cx="326" cy="254" rx="7" ry="4.6"/></g>`, '#aee3ff', '#e8f7ff', 'dm_clues'); },
dm_fountain(){ return scene(hills('#BEE8C9','#8FD0A0')+fountainA7(200,210,1.1)+memoCat(90,224,1)+`<g fill="#7fb2e8"><ellipse cx="270" cy="252" rx="7" ry="4.6"/><ellipse cx="292" cy="254" rx="7" ry="4.6"/><ellipse cx="314" cy="252" rx="7" ry="4.6"/></g>`, '#aee3ff', '#e8f7ff', 'dm_fountain'); },
dm_suspect(){ return scene(hills('#BEE8C9','#8FD0A0')+bigTree(340,120,.85)+memoCat(120,210,1,{expr:'sad'})+kid(250,214,1,{who:'zain'})+manA7(330,204,.95,{who:'mahmoud',flip:1})+`<g transform="translate(200 110)"><ellipse cx="0" cy="0" rx="24" ry="14" fill="#fff" stroke="#d9c9a3" stroke-width="2"/><path d="M-10 0 q10 -6 20 0" stroke="#8a5a24" stroke-width="2" fill="none"/></g>`, '#aee3ff', '#e8f7ff', 'dm_suspect'); },
dm_search(){ return scene(hills('#BEE8C9','#8FD0A0')+bigTree(300,120,.95)+memoCat(120,212,1)+`<g transform="translate(200 190)"><circle cx="0" cy="0" r="12" fill="none" stroke="#8a5a24" stroke-width="3.4"/><path d="M9 9 l14 14" stroke="#8a5a24" stroke-width="4" stroke-linecap="round"/></g>`+`<g fill="#7fb2e8"><ellipse cx="230" cy="252" rx="7" ry="4.6"/><ellipse cx="252" cy="254" rx="7" ry="4.6"/></g>`, '#aee3ff', '#e8f7ff', 'dm_search'); },
dm_hear(){ return scene(hills('#BEE8C9','#8FD0A0')+bigTree(300,120,.95)+memoCat(120,212,1,{expr:'surprise'})+puppyA7(280,236,.8)+`<g font-size="15" fill="#8a5a24" font-weight="bold"><text x="220" y="150">هو هو!</text></g>`, '#aee3ff', '#e8f7ff', 'dm_hear'); },
dm_puppy(){ return scene(hills('#BEE8C9','#8FD0A0')+fountainA7(330,220,.8)+puppyA7(200,230,1.05)+ballA7(260,248,1.1)+memoCat(100,224,.95)+kid(320,222,.9,{who:'zain',expr:'happy'}), '#aee3ff', '#e8f7ff', 'dm_puppy'); },
dm_warm(){ return scene(hills('#BEE8C9','#8FD0A0')+`<rect x="120" y="216" width="90" height="40" rx="8" fill="#ef7d9b"/>`+puppyA7(170,224,1)+kid(280,216,1,{who:'zain'})+kid(340,220,.9,{who:'salma'})+memoCat(80,230,.9)+ballA7(250,252,1), '#aee3ff', '#e8f7ff', 'dm_warm'); },
dm_owner(){ return scene(hills('#BEE8C9','#8FD0A0')+bigTree(60,120,.85)+kidA7(150,214,1,{who:'menna',expr:'sad'})+puppyA7(260,232,.95)+memoCat(340,232,.85)+kid(90,222,.9,{who:'zain'}), '#aee3ff', '#e8f7ff', 'dm_owner'); },
dm_end(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+kidA7(120,216,1,{who:'menna',expr:'laugh'})+puppyA7(200,236,.9)+kid(280,216,1,{who:'zain',expr:'laugh'})+kid(340,220,.9,{who:'salma'})+memoCat(60,236,.8)+ballA7(240,254,1)+sparks([[200,120,3],[160,110,2.4]]), '#aee3ff', '#e8f7ff', 'dm_end'); },

/* ---------- رحلة للقمر مع صاروخ زيزو (zo_) ---------- */
zo_cover(){ return scene(`<rect width="400" height="300" fill="#1d2b4a"/>${starsA7()}${moon(330,54,26)}`+zizoRocket(200,150,1)+kid(100,222,.95,{who:'zain',wave:1})+kid(300,222,.95,{who:'salma',wave:1}), '#1d2b4a', '#2c3e50', 'zo_cover'); },
zo_dream(){ return scene(`<rect width="400" height="300" fill="#1d2b4a"/>${starsA7()}${moon(330,54,24)}`+bedA7(120,230,.95)+kid(110,196,.85,{who:'zain',expr:'sleepy'})+kid(180,196,.85,{who:'salma',expr:'sleepy'})+zizoRocket(300,150,.85), '#1d2b4a', '#2c3e50', 'zo_dream'); },
zo_count(){ return scene(`<rect width="400" height="300" fill="#1d2b4a"/>${starsA7()}`+zizoRocket(200,140,1.05)+kid(90,224,.9,{who:'zain'})+kid(310,224,.9,{who:'salma'})+`<g font-size="16" fill="#fff" font-weight="bold"><text x="150" y="60">٥... ٤... ٣... ٢... ١...</text></g>`, '#1d2b4a', '#2c3e50', 'zo_count'); },
zo_stars(){ return scene(`<rect width="400" height="300" fill="#1d2b4a"/>${starsA7()}`+zizoRocket(200,140,1)+kid(100,220,.9,{who:'zain',expr:'surprise'})+kid(300,220,.9,{who:'salma',expr:'surprise'})+cloud(90,90,.7)+cloud(320,80,.6)+sparks([[150,80,2.6],[250,70,2.2],[200,60,2]]), '#1d2b4a', '#2c3e50', 'zo_stars'); },
zo_moon(){ return scene(`<rect width="400" height="300" fill="#1d2b4a"/>${starsA7()}<ellipse cx="200" cy="300" rx="280" ry="70" fill="#d9d9d9"/><ellipse cx="120" cy="272" rx="18" ry="7" fill="#b7b7b7"/><ellipse cx="280" cy="284" rx="22" ry="8" fill="#b7b7b7"/><ellipse cx="200" cy="266" rx="12" ry="5" fill="#b7b7b7"/>`+zizoRocket(330,120,.8)+kid(130,210,1,{who:'zain',expr:'laugh'})+kid(230,214,.95,{who:'salma',expr:'laugh'}), '#1d2b4a', '#2c3e50', 'zo_moon'); },
zo_earth(){ return scene(`<rect width="400" height="300" fill="#0e1424"/>${starsA7()}`+`<g transform="translate(200 130)"><circle r="52" fill="#4f7ec9"/><path d="M-48 -6 q20 -18 34 -4 q-8 14 -20 12 q-12 -2 -14 -8z" fill="#58b368"/><path d="M6 22 q22 -6 30 8 q-14 12 -28 4 q-6 -8 -2 -12z" fill="#58b368"/><path d="M-20 -30 q14 -8 26 2 q-12 10 -26 -2z" fill="#58b368"/><ellipse cx="-18" cy="-18" rx="14" ry="5" fill="#fff" opacity=".7" transform="rotate(-18)"/></g>`+kid(100,226,.9,{who:'zain',expr:'surprise'})+kid(300,226,.9,{who:'salma',expr:'surprise'})+zizoRocket(330,80,.6), '#0e1424', '#1d2b4a', 'zo_earth'); },
zo_planets(){ return scene(`<rect width="400" height="300" fill="#0e1424"/>${starsA7()}`+`<circle cx="80" cy="90" r="22" fill="#e2483d"/><circle cx="320" cy="80" r="18" fill="#58b368"/><circle cx="270" cy="170" r="14" fill="#9b7ede"/><ellipse cx="270" cy="170" rx="26" ry="7" fill="none" stroke="#d9c9a3" stroke-width="2"/>`+starFriend(200,90,1.1)+zizoRocket(110,190,.85)+kid(250,222,.9,{who:'zain',expr:'laugh'})+kid(320,224,.85,{who:'salma',expr:'laugh'}), '#0e1424', '#1d2b4a', 'zo_planets'); },
zo_return(){ return scene(`<rect width="400" height="300" fill="#1d2b4a"/>${starsA7()}${moon(60,54,22)}`+zizoRocket(200,140,1)+kid(100,222,.9,{who:'zain'})+kid(300,222,.9,{who:'salma'})+sparks([[150,90,2.6],[250,80,2.2]]), '#1d2b4a', '#2c3e50', 'zo_return'); },
zo_wake(){ return scene(roomBg('#f7ecd2','#d9b98a')+bedA7(120,224,1)+kid(110,196,.95,{who:'zain',expr:'laugh'})+kid(200,196,.95,{who:'salma',expr:'laugh'})+zizoRocket(320,140,.7)+sun(330,52,20), '#f7ecd2', '#f3e6c8', 'zo_wake'); },
/* ---------- المتحف والتمثال اللي اتحرك (mu_) ---------- */
mu_cover(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(50,190,1)+columnA7(350,190,1)+pedestalA7(200,200,1)+scribeStatue(200,150,.9)+kidA7(110,222,.9,{who:'yassin',wave:1})+kid(300,222,.9,{who:'salma'}), '#e8dcc0', '#d9c9a3', 'mu_cover'); },
mu_trip(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(40,190,1)+columnA7(360,190,1)+womanA7(120,196,1,{who:'teacher'})+kidA7(220,218,.95,{who:'yassin'})+kid(300,220,.9,{who:'salma'})+kidA7(350,224,.85,{who:'nour'}), '#e8dcc0', '#d9c9a3', 'mu_trip'); },
mu_lost(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(60,190,1)+columnA7(340,190,1)+pedestalA7(300,200,.9)+scribeStatue(300,152,.8)+kidA7(130,216,1,{who:'yassin',expr:'scared'})+shoeA7(170,258,1), '#e8dcc0', '#d9c9a3', 'mu_lost'); },
mu_hall(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(50,190,1)+columnA7(350,190,1)+pedestalA7(200,200,1.05)+scribeStatue(200,150,.95,{expr:'sleepy'})+kidA7(90,220,.95,{who:'yassin',expr:'scared'}), '#e8dcc0', '#d9c9a3', 'mu_hall'); },
mu_awake(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(50,190,1)+columnA7(350,190,1)+pedestalA7(200,200,1.05)+scribeStatue(200,150,.95)+kidA7(90,220,.95,{who:'yassin',expr:'surprise'})+sparks([[200,90,3],[230,80,2.4]]), '#e8dcc0', '#d9c9a3', 'mu_awake'); },
mu_smile(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(50,190,1)+columnA7(350,190,1)+pedestalA7(210,200,1.05)+scribeStatue(210,150,.95)+kidA7(90,220,1,{who:'yassin'})+hieroA7(300,120,1), '#e8dcc0', '#d9c9a3', 'mu_smile'); },
mu_name(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(50,190,1)+pedestalA7(210,200,1)+scribeStatue(210,150,.95)+kidA7(100,218,1,{who:'yassin',expr:'surprise'})+`<rect x="290" y="180" width="70" height="46" rx="3" fill="#f7e3b0" stroke="#c9a86a" stroke-width="2"/>`+hieroA7(325,203,.9), '#e8dcc0', '#d9c9a3', 'mu_name'); },
mu_learn(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(50,190,1)+columnA7(350,190,1)+pedestalA7(200,200,1)+scribeStatue(200,150,.9)+kidA7(90,220,.95,{who:'yassin',expr:'laugh'})+pyramidA7(320,240,.55)+`<rect x="280" y="180" width="60" height="40" rx="3" fill="#f7e3b0" stroke="#c9a86a" stroke-width="2"/>`, '#e8dcc0', '#d9c9a3', 'mu_learn'); },
mu_back(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(50,190,1)+columnA7(350,190,1)+pedestalA7(200,200,1)+scribeStatue(200,150,.9,{wave:1})+kidA7(90,220,.95,{who:'yassin',wave:1})+`<path d="M120 250 q40 8 80 0" stroke="#c9b48a" stroke-width="3" fill="none" stroke-dasharray="6 5"/>`, '#e8dcc0', '#d9c9a3', 'mu_back'); },
mu_found(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(50,190,1)+columnA7(350,190,1)+womanA7(130,196,1.05,{who:'teacher'})+kidA7(250,216,1,{who:'yassin',expr:'happy'})+kid(330,222,.9,{who:'salma'}), '#e8dcc0', '#d9c9a3', 'mu_found'); },
mu_sorry(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(60,190,1)+womanA7(300,196,1,{who:'teacher'})+kidA7(130,216,1,{who:'yassin',expr:'sad'})+`<rect x="180" y="200" width="60" height="40" rx="3" fill="#f7e3b0" stroke="#c9a86a" stroke-width="2"/>`+hieroA7(210,220,.8), '#e8dcc0', '#d9c9a3', 'mu_sorry'); },
mu_end(){ return scene(roomBg('#e8dcc0','#c9b48a')+columnA7(50,190,1)+columnA7(350,190,1)+pedestalA7(200,200,1)+scribeStatue(200,150,.9)+kidA7(90,222,.95,{who:'yassin',wave:1})+kid(310,222,.95,{who:'salma',wave:1})+sparks([[200,90,3],[240,80,2.4],[160,80,2.2]]), '#e8dcc0', '#d9c9a3', 'mu_end'); },
};
Object.assign(ART, ART90_A7);



/* ================= A8 PRODUCTION CHARACTERS & SCENES =================
   Owner's rule (2026-11-28): animals keep REAL anatomy/proportions inside
   the warm style — no chibi distortion. Bodies are side-profile with a
   turned head so mouths (data-mouth) stay readable for talk ranges.
   New talkers: beep (robot), omar, mazen, najma (the ship), plant.
   Adults who only speak inside narration stay from-behind (man/woman);
   the two elderly neighbours are gentle front-facing faces, like zumurrud. */

/* ---- بيب the little robot: rounded tin body, antenna, glowing eyes ---- */
function beepBot(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'beep';
  const body=o.color||'#7ec3ee', dark=o.dark||'#4a7fb5';
  const glow=expr==='scared'?'#ff5a4a':(expr==='sad'?'#ffb52e':'#7dff8a');
  const eyeY=-24;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-10 34 h20" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-8" cy="42" r="7" fill="#5b4632"/><circle cx="8" cy="42" r="7" fill="#5b4632"/>
    <circle cx="-8" cy="42" r="3" fill="#8a8f98"/><circle cx="8" cy="42" r="3" fill="#8a8f98"/>
    <path d="M-24 6 q-12 4 -10 14 M24 6 q12 4 10 14" stroke="${dark}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="-34" cy="20" r="4" fill="#f2c63c"/><circle cx="34" cy="20" r="4" fill="#f2c63c"/>
    <g class="anim-breath"><rect x="-26" y="-14" width="52" height="48" rx="14" fill="${body}" stroke="${dark}" stroke-width="2.5"/></g>
    <rect x="-26" y="6" width="52" height="10" fill="${dark}" opacity=".3"/>
    <path d="M0 -14 v-12" stroke="${dark}" stroke-width="3.4" stroke-linecap="round"/>
    <circle class="anim-glow" cx="0" cy="-30" r="6.5" fill="${glow}"/>
    <circle cx="0" cy="-30" r="3.4" fill="#fff" opacity=".75"/>
    <rect x="-20" y="-34" width="40" height="20" rx="9" fill="#2c3e50"/>
    <g class="anim-blink"><circle class="anim-glow" cx="-9" cy="${eyeY}" r="4.6" fill="${glow}"/><circle cx="-9" cy="${eyeY}" r="1.8" fill="#1d2b38"/></g>
    <g class="anim-blink" style="animation-delay:.5s"><circle class="anim-glow" cx="9" cy="${eyeY}" r="4.6" fill="${glow}"/><circle cx="9" cy="${eyeY}" r="1.8" fill="#1d2b38"/></g>
    ${mouthP(who,0,-15,expr,5)}
    <rect x="-4" y="22" width="8" height="6" rx="2" fill="${glow}" opacity=".85"/>
  </g>`;
}
/* ---- عمر / مازن: two more boys in the kid() style (front-facing) ---- */
function boyA8(x,y,s,o){
  o=o||{}; const who=o.who||'omar', expr=o.expr||'happy', flip=o.flip?-1:1;
  const skin='#f2c894', skinD='#d99e63';
  const conf={ omar:{hair:'#2c2019',shirt:'#e2701d',style:'straight'},
               mazen:{hair:'#3a2a1a',shirt:'#4f7ec9',style:'curly'} }[who];
  const hair = conf.style==='curly'
    ?`<circle cx="-11" cy="-24" r="7.5" fill="${conf.hair}"/><circle cx="0" cy="-27" r="8.5" fill="${conf.hair}"/><circle cx="11" cy="-24" r="7.5" fill="${conf.hair}"/><circle cx="-6" cy="-29" r="6.6" fill="${conf.hair}"/><circle cx="6" cy="-29" r="6.6" fill="${conf.hair}"/>`
    :`<path d="M-15 -13 a15 15 0 0 1 30 -2 q-8 -4 -15 -3 q-13 1 -15 5Z" fill="${conf.hair}"/>`;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-17 12 Q-25 22 -22 34 M17 12 Q25 22 22 34" stroke="${conf.shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>
   <path d="M-16 6 Q-18 34 -15 54 L15 54 Q18 34 16 6 Q0 -2 -16 6Z" fill="${conf.shirt}"/>
   <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>${hair}
   ${browsP(0,-19,6.4,expr,'#5b4632')}
   ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
   <path d="M0 -9.6 q2 2.4 0 4.6" stroke="${skinD}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
   <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
   ${mouthP(who,0,-3.4,expr,5)}</g></g>`;
}
/* ---- عم صبري / عم رشاد: kind elderly neighbours, white moustache ---- */
function oldManA8(x,y,s,o){
  o=o||{}; const who=o.who||'sabry', expr=o.expr||'happy', flip=o.flip?-1:1;
  const conf={ sabry:{robe:'#8a6a4a',cap:'#f3e2b8',cane:false},
               rashad:{robe:'#5b7a99',cap:'#e8dcc0',cane:true} }[who];
  const skin='#eec39a';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-9 54 l-2 14 M9 54 l2 14" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-17 10 Q-19 38 -16 56 L16 56 Q19 38 17 10 Q0 2 -17 10Z" fill="${conf.robe}"/>
   ${conf.cane?`<path d="M26 8 q10 2 8 12 v44" stroke="#8a5a24" stroke-width="4" fill="none" stroke-linecap="round"/>`:''}
   <path d="M-17 14 Q-25 24 -22 36 M17 14 Q25 24 22 36" stroke="${conf.robe}" stroke-width="8" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
   <path d="M-15 -13 a15 15 0 0 1 30 0 l0 4 q-15 5 -30 0Z" fill="#fff"/>
   <path d="M-15 -12 q-2 6 0 10 M15 -12 q2 6 0 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
   ${browsP(0,-19,6.4,expr,'#fff')}
   ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
   <ellipse cx="0" cy="-6" rx="7" ry="3.4" fill="#fff"/>
   ${mouthP(who,0,-1.4,expr,5)}</g></g>`;
}
/* ---- نجمة the little spaceship: friendly face on the hull ---- */
function shipNajma(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <g class="anim-bob" style="animation-duration:2.8s">
   <path d="M-34 6 q-16 -8 -12 -20 q10 2 14 10Z" fill="#e2701d"/>
   <path d="M34 6 q16 -8 12 -20 q-10 2 -14 10Z" fill="#e2701d"/>
   <ellipse cx="0" cy="0" rx="52" ry="24" fill="#c9d2da" stroke="#8a8f98" stroke-width="2.5"/>
   <ellipse cx="0" cy="-4" rx="52" ry="24" fill="#e8edf1" opacity=".7"/>
   <path d="M-14 -18 a14 12 0 0 1 28 0 l0 4 h-28Z" fill="#7ec3ee" stroke="#4a7fb5" stroke-width="2.5"/>
   <circle cx="-30" cy="2" r="5" fill="#7ec3ee" stroke="#4a7fb5" stroke-width="2"/>
   <circle cx="30" cy="2" r="5" fill="#7ec3ee" stroke="#4a7fb5" stroke-width="2"/>
   <path d="M-52 4 q-8 4 -6 12 q6 2 10 -4Z" fill="#f2c63c"/>
   <g class="anim-flap" style="animation-duration:1.4s"><path d="M-4 22 q-6 10 0 18 q6 -8 0 -18Z" fill="#f5a623"/></g>
   <g class="anim-flap" style="animation-duration:1.4s;animation-delay:.3s"><path d="M4 22 q-6 10 0 18 q6 -8 0 -18Z" fill="#e2701d"/></g>
   ${eyeP(-12,4,3.2,expr)} ${eyeP(12,4,3.2,expr,.5)}
   ${mouthP('najma',0,12,expr,5.4)}
   <path d="M-38 -14 l6 -6 M38 -14 l-6 -6" stroke="#ffd34d" stroke-width="2.6" stroke-linecap="round"/>
   </g></g>`;
}
/* ---- النبتة العملاقة: drooping when thirsty, blooming when watered ---- */
function plantGiant(x,y,s,o){
  o=o||{}; const expr=o.expr||'sad', bloom=!!o.bloom;
  const stemC=bloom?'#58b368':'#7a9a5a';
  const petal=bloom?'#ef7d9b':'#c9a86a';
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M0 62 q-8 -70 0 -138" stroke="${stemC}" stroke-width="9" fill="none" stroke-linecap="round"/>
   <path class="${bloom?'anim-sway':'anim-sway'}" d="M0 20 q-34 -6 -44 14 q22 12 44 -2Z" fill="${stemC}"/>
   <path d="M0 34 q34 -4 42 16 q-22 10 -42 -4Z" fill="${stemC}"/>
   <path d="M-14 58 q-12 6 -26 2 M14 58 q12 6 26 2" stroke="${stemC}" stroke-width="5" fill="none" stroke-linecap="round"/>
   <g class="anim-breath"><circle cx="0" cy="-84" r="26" fill="${petal}"/><circle cx="-20" cy="-70" r="13" fill="${petal}"/><circle cx="20" cy="-70" r="13" fill="${petal}"/><circle cx="0" cy="-98" r="13" fill="${petal}"/></g>
   <circle cx="0" cy="-80" r="17" fill="#ffd94d"/>
   ${browsP(0,-86,6.6,expr,'#8a6a2a')}
   ${eyeP(-6.4,-80,3,expr)} ${eyeP(6.4,-80,3,expr,.5)}
   ${mouthP('plant',0,-72,expr,5)}
   ${bloom?`<circle class="anim-spark" cx="-30" cy="-100" r="3" fill="#fff"/><circle class="anim-spark" cx="30" cy="-96" r="3" fill="#fff" style="animation-delay:.8s"/><circle cx="-38" cy="-58" r="7" fill="#ef7d9b"/><circle cx="38" cy="-60" r="7" fill="#7ec3ee"/>`:''}
  </g>`;
}
/* ---- القطر المصري: blue loco + cream cars, red stripe ---- */
function trainA8(x,y,s,o){
  o=o||{}; const moving=!!o.moving;
  const car=(cx)=>`<g><rect x="${cx-58}" y="-56" width="116" height="58" rx="8" fill="#f7ead0" stroke="#d9c8a8" stroke-width="2.5"/><rect x="${cx-58}" y="-30" width="116" height="8" fill="#c0392b"/><rect x="${cx-46}" y="-50" width="20" height="18" rx="3" fill="#7ec3ee" stroke="#4a7fb5" stroke-width="2"/><rect x="${cx-12}" y="-50" width="20" height="18" rx="3" fill="#7ec3ee" stroke="#4a7fb5" stroke-width="2"/><rect x="${cx+22}" y="-50" width="20" height="18" rx="3" fill="#7ec3ee" stroke="#4a7fb5" stroke-width="2"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
   ${moving?`<path d="M-190 -20 h-24 M-190 -6 h-30 M196 -20 h24 M196 -6 h30" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>`:''}
   ${car(-108)}${car(8)}
   <g><path d="M62 -58 h66 a16 16 0 0 1 16 16 v26 a10 10 0 0 1 -10 10 h-72Z" fill="#2b6cb0" stroke="#1d4e79" stroke-width="2.5"/>
   <rect x="62" y="-34" width="82" height="8" fill="#c0392b"/>
   <rect x="72" y="-52" width="18" height="16" rx="3" fill="#bde6ff" stroke="#4a7fb5" stroke-width="2"/>
   <rect x="98" y="-52" width="18" height="16" rx="3" fill="#bde6ff" stroke="#4a7fb5" stroke-width="2"/>
   <circle cx="132" cy="-42" r="6" fill="#ffd34d"/>
   <rect x="128" y="-72" width="10" height="16" fill="#1d4e79"/>
   <g class="anim-cloud" style="animation-duration:3s"><circle cx="118" cy="-82" r="8" fill="#fff" opacity=".9"/><circle cx="132" cy="-88" r="6" fill="#fff" opacity=".8"/></g></g>
   <path d="M-180 12 h360" stroke="#5b4632" stroke-width="5" stroke-linecap="round"/>
   ${[-160,-120,-80,-40,0,40,80,120,150].map(cx=>`<circle cx="${cx}" cy="8" r="9" fill="#3a3226"/><circle cx="${cx}" cy="8" r="4" fill="#8a8f98"/>`).join('')}
  </g>`;
}
/* ---- مركب شراعي (felucca) ---- */
function felucca(x,y,s,o){
  o=o||{}; const sail=o.sail||'#fff';
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M0 -78 v78" stroke="#8a5a24" stroke-width="4" stroke-linecap="round"/>
   <path d="M2 -76 q44 20 40 72 q-22 4 -40 -6Z" fill="${sail}" stroke="#d9c8a8" stroke-width="2"/>
   <path d="M-2 -70 q-30 16 -26 60 q14 4 26 -2Z" fill="${sail}" stroke="#d9c8a8" stroke-width="2" opacity=".92"/>
   <path d="M0 -82 l14 6 -14 4Z" fill="#c0392b"/>
   <path d="M-34 0 q34 10 68 0 l-6 14 q-28 8 -56 0Z" fill="#a5712e" stroke="#7c4a1e" stroke-width="2.5"/>
   <path d="M-34 0 q34 10 68 0" stroke="#7c4a1e" stroke-width="3" fill="none"/>
  </g>`;
}
/* ---- small props ---- */
function stationHouse(x,y,s,sign){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-62" y="-52" width="124" height="56" rx="6" fill="#f7e3b0" stroke="#d9c8a8" stroke-width="2.5"/>
   <path d="M-72 -50 L0 -86 L72 -50Z" fill="#c96f5a"/>
   <rect x="-40" y="-38" width="18" height="20" rx="3" fill="#7ec3ee"/><rect x="22" y="-38" width="18" height="20" rx="3" fill="#7ec3ee"/>
   <rect x="-11" y="-14" width="22" height="18" rx="3" fill="#8a5a24"/>
   <g font-family="inherit" font-size="15" fill="#7a4a1b" font-weight="bold" text-anchor="middle"><text x="0" y="-60">${sign||'محطة'}</text></g></g>`;
}
function schoolHouse(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-70" y="-58" width="140" height="62" rx="6" fill="#f7e3b0" stroke="#d9c8a8" stroke-width="2.5"/>
   <path d="M-80 -56 L0 -92 L80 -56Z" fill="#5b7a99"/>
   <rect x="-52" y="-44" width="20" height="22" rx="3" fill="#7ec3ee"/><rect x="-10" y="-44" width="20" height="22" rx="3" fill="#7ec3ee"/><rect x="32" y="-44" width="20" height="22" rx="3" fill="#7ec3ee"/>
   <rect x="-12" y="-16" width="24" height="20" rx="3" fill="#8a5a24"/>
   <path d="M0 -92 v-22" stroke="#8a5a24" stroke-width="3.4"/><path d="M0 -114 l22 7 -22 7Z" fill="#c0392b"/>
   <g font-family="inherit" font-size="15" fill="#7a4a1b" font-weight="bold" text-anchor="middle"><text x="0" y="22">مدرسة</text></g></g>`;
}
function buildingA8(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-58" y="-108" width="116" height="112" fill="#e8cfa8" stroke="#c9a86a" stroke-width="2.5"/>
   <rect x="-46" y="-96" width="18" height="20" rx="3" fill="#7ec3ee"/><rect x="-8" y="-96" width="18" height="20" rx="3" fill="#ffd94d"/><rect x="30" y="-96" width="18" height="20" rx="3" fill="#7ec3ee"/>
   <rect x="-46" y="-62" width="18" height="20" rx="3" fill="#ffd94d"/><rect x="-8" y="-62" width="18" height="20" rx="3" fill="#7ec3ee"/><rect x="30" y="-62" width="18" height="20" rx="3" fill="#7ec3ee"/>
   <rect x="-46" y="-28" width="18" height="20" rx="3" fill="#7ec3ee"/><rect x="-8" y="-28" width="18" height="20" rx="3" fill="#ffd94d"/><rect x="30" y="-28" width="18" height="20" rx="3" fill="#7ec3ee"/>
   <rect x="-12" y="4" width="24" height="0" rx="0" fill="none"/>
   <path d="M-58 -62 h116 M-58 -28 h116" stroke="#c9a86a" stroke-width="2"/>
   <path d="M-40 -96 q14 4 28 0" stroke="#8a5a24" stroke-width="2" fill="none"/><path d="M-40 -92 l4 8 M-30 -92 l-4 8 M-18 -92 l4 8" stroke="#ef7d9b" stroke-width="2" fill="none"/>
   <rect x="-12" y="-2" width="24" height="6" rx="2" fill="#8a5a24"/></g>`;
}
function tentA8(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M-58 0 L0 -62 L58 0Z" fill="#e8a33d" stroke="#c97a1e" stroke-width="2.5"/>
   <path d="M-58 0 L0 -62 L58 0" fill="none" stroke="#c97a1e" stroke-width="2.5"/>
   <path d="M-20 0 L0 -34 L20 0Z" fill="#7a4a21"/>
   <path d="M-38 -22 L-14 -22 M14 -22 L38 -22" stroke="#c97a1e" stroke-width="3"/>
   <path d="M0 -62 v-12" stroke="#8a5a24" stroke-width="3"/><path d="M0 -74 l14 5 -14 5Z" fill="#c0392b"/></g>`;
}
function campfire(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <ellipse cx="-18" cy="8" rx="8" ry="5" fill="#8a8f98"/><ellipse cx="18" cy="8" rx="8" ry="5" fill="#8a8f98"/><ellipse cx="0" cy="10" rx="8" ry="5" fill="#6e757d"/>
   <path d="M-16 6 L16 -6 M16 6 L-16 -6" stroke="#8a5a24" stroke-width="5" stroke-linecap="round"/>
   <g class="anim-glow"><path d="M0 -26 q12 10 8 24 q-8 6 -16 0 q-4 -14 8 -24Z" fill="#f5a623"/></g>
   <path d="M0 -18 q7 6 4 14 q-4 4 -9 0 q-3 -8 5 -14Z" fill="#ffd34d"/>
   <circle class="anim-spark" cx="-14" cy="-24" r="2.4" fill="#ffd34d"/><circle class="anim-spark" cx="12" cy="-30" r="2" fill="#ff9a3d" style="animation-delay:.9s"/></g>`;
}
function benchA8(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-42" y="-16" width="84" height="9" rx="4" fill="#a5712e"/>
   <rect x="-42" y="-2" width="84" height="8" rx="4" fill="#a5712e"/>
   <rect x="-36" y="6" width="6" height="18" fill="#7c4a1e"/><rect x="30" y="6" width="6" height="18" fill="#7c4a1e"/></g>`;
}
function walletProp(x,y,s,open){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   ${open?`<rect x="-22" y="-26" width="44" height="14" rx="3" fill="#58b368" stroke="#3f8f4f" stroke-width="2"/><circle cx="0" cy="-19" r="5" fill="#ffd34d"/>`:''}
   <rect x="-26" y="-14" width="52" height="30" rx="7" fill="#8a5a24" stroke="#5b3a1a" stroke-width="2.5"/>
   <rect x="-26" y="-14" width="52" height="12" rx="6" fill="#a5712e"/>
   <circle cx="16" cy="1" r="4" fill="#ffd34d"/></g>`;
}
function coatChair(x,y,s,lit){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-26" y="-52" width="52" height="52" rx="6" fill="#8a5a24"/>
   <rect x="-26" y="-4" width="52" height="8" rx="3" fill="#a5712e"/>
   <rect x="-22" y="4" width="6" height="26" fill="#7c4a1e"/><rect x="16" y="4" width="6" height="26" fill="#7c4a1e"/>
   <path d="M-18 -52 q-14 -22 -4 -34 q10 -8 16 2 q4 14 -2 32Z" fill="${lit?'#5b7a99':'#3a3f4a'}" opacity=".95"/>
   <path d="M6 -52 q14 -20 6 -32 q-8 -6 -14 4 q-2 14 4 28Z" fill="${lit?'#6e8cb0':'#454b57'}" opacity=".95"/>
   <path d="M-18 -52 q16 -6 28 0" stroke="${lit?'#4a6a8a':'#2c313a'}" stroke-width="5" fill="none"/></g>`;
}
function thoughtBubble(x,y,inner){
  return `<g><ellipse cx="${x}" cy="${y}" rx="62" ry="38" fill="#fff" opacity=".96"/><circle cx="${x-52}" cy="${y+34}" r="9" fill="#fff" opacity=".96"/><circle cx="${x-66}" cy="${y+50}" r="6" fill="#fff" opacity=".96"/><g transform="translate(${x} ${y})">${inner}</g></g>`;
}
function greenLamp(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-16" y="-6" width="32" height="12" rx="5" fill="#3f8f4f"/>
   <circle class="anim-glow" cx="0" cy="0" r="14" fill="#7dff8a" opacity=".5"/>
   <circle cx="0" cy="0" r="7" fill="#b8ff9e"/></g>`;
}
function fountainA8(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <ellipse cx="0" cy="10" rx="34" ry="10" fill="#7ec3ee" stroke="#4a7fb5" stroke-width="2.5"/>
   <path class="anim-bub" d="M0 8 q-4 -14 0 -22 q4 8 0 22Z" fill="#bde6ff"/>
   <path class="anim-bub" style="animation-delay:1.2s" d="M-12 8 q-3 -10 0 -16 q3 6 0 16Z" fill="#bde6ff"/>
   <path class="anim-bub" style="animation-delay:2s" d="M12 8 q-3 -10 0 -16 q3 6 0 16Z" fill="#bde6ff"/>
   <ellipse cx="0" cy="12" rx="34" ry="6" fill="#a8d8f0"/></g>`;
}
function nightStars(){
  return sparks([[40,40,2.6],[90,26,2],[150,50,2.8],[210,30,2.2],[280,44,2.6],[340,30,2],[60,90,2],[120,70,2.4],[250,80,2],[320,90,2.2],[180,90,2],[370,70,2.4]])
   + star5(200,52,7,'#ffe9a8') + star5(90,120,5,'#fff',.7) + star5(310,130,5,'#fff',1.3);
}
function planetBall(x,y,r,c1,c2){
  return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c1}"/><path d="M${x-r*.7} ${y-r*.3} q${r*.7} ${-r*.5} ${r*1.4} 0" stroke="${c2}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><ellipse cx="${x-r*.3}" cy="${y+r*.4}" rx="${r*.4}" ry="${r*.2}" fill="${c2}" opacity=".6"/></g>`;
}
function bedroomA8(wall,floor){
  return `<rect width="400" height="300" fill="${wall}"/><rect y="238" width="400" height="62" fill="${floor}"/><rect x="24" y="40" width="86" height="100" rx="8" fill="#1d2b38" stroke="#8a5a24" stroke-width="5"/><path d="M30 46 h74 M67 40 v100" stroke="#8a5a24" stroke-width="3"/><circle cx="48" cy="66" r="4" fill="#ffe9a8"/><circle cx="88" cy="58" r="3" fill="#fff"/><circle cx="70" cy="86" r="3.4" fill="#ffe9a8"/>`;
}
function bedA8(x,y,s,blanket){
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="-70" y="-34" width="14" height="52" rx="5" fill="#8a5a24"/>
   <rect x="-70" y="-18" width="140" height="34" rx="7" fill="#a5712e"/>
   <rect x="-56" y="-26" width="34" height="16" rx="7" fill="#fff"/>
   <path d="M-22 -18 h92 v34 h-92Z" fill="${blanket||'#7fb2e8'}"/>
   <path d="M-22 -18 h92" stroke="#5b8fc9" stroke-width="3"/></g>`;
}

const ART90_A8={
/* ---------- القطر السريع لأسوان (tr_) ---------- */
tr_cover(){ return scene(sun(52,44,26)+cloud(300,40,.8)+hills('#e8d9a0','#d9bd7f')+palm(36,180,.9)+palm(368,168,.8)+trainA8(200,196,.92)+kid(120,238,.62,{who:'zain',expr:'laugh'})+kid(280,238,.62,{who:'salma',expr:'laugh'}), '#aee3ff', '#fdf3d3', 'tr_cover'); },
tr_board(){ return scene(sun(52,44,26)+cloud(310,38,.7)+stationHouse(96,150,.85,'محطة')+trainA8(238,206,.9)+man(120,196,.72,'walk')+woman(152,196,.72)+kid(196,206,.78,{who:'zain'})+kid(228,206,.78,{who:'salma'}), '#aee3ff', '#fdf3d3', 'tr_board'); },
tr_move(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#e8d9a0','#d9bd7f')+palm(40,190,.9)+trainA8(200,200,1,{moving:1})+sparks([[90,120,2.6],[330,110,2.2,'#fff',.8]]), '#aee3ff', '#fdf3d3', 'tr_move'); },
tr_window(){ return scene(sun(330,46,26)+hills('#a9d18a','#8fbf77')+palm(60,170,1)+palm(330,160,.85)+`<path d="M0 238 Q100 222 200 234 T400 230 V300 H0Z" fill="#3f8fbf"/><path d="M0 252 Q100 240 200 250 T400 248 V300 H0Z" fill="#57b6e8"/>`+camel(200,196,.8)+kid(140,196,.92,{who:'zain'})+kid(258,196,.92,{who:'salma'})+`<rect x="16" y="14" width="368" height="272" rx="14" fill="none" stroke="#8a5a24" stroke-width="7"/>`, '#aee3ff', '#fdf3d3', 'tr_window'); },
tr_nile(){ return scene(sun(60,48,30)+cloud(310,42,.7)+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#3f8fbf"/><path d="M0 238 Q100 226 200 236 T400 232 V300 H0Z" fill="#57b6e8"/>`+felucca(140,180,1.05)+felucca(290,196,.8)+palm(40,180,.9)+palm(360,170,.8)+`<path class="anim-flow" d="M60 250 q14 -6 28 0 M120 262 q14 -6 28 0 M280 256 q14 -6 28 0" stroke="#bde6ff" stroke-width="3.4" fill="none"/>`, '#aee3ff', '#bde6ff', 'tr_nile'); },
tr_station(){ return scene(sun(52,44,26)+stationHouse(80,140,.8,'محطة')+trainA8(250,206,.88)+`<g transform="translate(150 214)"><rect x="-30" y="-8" width="60" height="10" rx="4" fill="#a5712e"/><circle cx="-18" cy="-16" r="7" fill="#e8a33d"/><circle cx="0" cy="-18" r="7" fill="#c0392b"/><circle cx="18" cy="-16" r="7" fill="#f2c63c"/></g>`+man(320,196,.7,'walk')+kid(196,206,.78,{who:'zain'})+kid(228,206,.78,{who:'salma'}), '#ffe0ae', '#fff3d6', 'tr_station'); },
tr_minya(){ return scene(sun(340,44,26)+stationHouse(200,140,.9,'المنيا')+trainA8(200,220,.8)+kid(120,206,.85,{who:'salma'})+`<g transform="translate(148 196) rotate(-8)"><rect x="-12" y="-10" width="24" height="20" rx="3" fill="#fff" stroke="#caa25e" stroke-width="2"/><path d="M-8 -4 h16 M-8 2 h16 M-8 8 h10" stroke="#7a4a1b" stroke-width="2"/></g>`+man(300,196,.72,'walk'), '#aee3ff', '#fdf3d3', 'tr_minya'); },
tr_game(){ return scene(`<rect width="400" height="300" fill="#f7ecd2"/><rect y="238" width="400" height="62" fill="#d9b98a"/>`+kid(130,180,1,{who:'zain',expr:'laugh'})+kid(260,180,1,{who:'salma',expr:'laugh'})+`<g transform="translate(196 130)"><circle cx="0" cy="0" r="14" fill="#c0392b"/><circle cx="-8" cy="-4" r="4" fill="#e2701d"/><circle cx="8" cy="-4" r="4" fill="#e2701d"/></g>`+`<g transform="translate(196 226)"><rect x="-22" y="-8" width="44" height="16" rx="6" fill="#c0392b"/><circle cx="-12" cy="10" r="6" fill="#3a3226"/><circle cx="12" cy="10" r="6" fill="#3a3226"/></g>`+`<g transform="translate(320 220)"><circle cx="0" cy="0" r="10" fill="#e2483d"/><circle cx="14" cy="4" r="9" fill="#e2483d"/><circle cx="-12" cy="5" r="8" fill="#c0392b"/></g>`, '#f7ecd2', '#f3e6c8', 'tr_game'); },
tr_night(){ return scene(moon(330,48,22)+nightStars()+`<rect y="238" width="400" height="62" fill="#3a2f26"/>`+trainA8(200,196,.95)+`<rect x="96" y="152" width="18" height="14" rx="3" fill="#ffd34d"/><rect x="122" y="152" width="18" height="14" rx="3" fill="#ffd34d"/><rect x="240" y="152" width="18" height="14" rx="3" fill="#ffd34d"/>`+woman(120,196,.75)+kid(160,206,.8,{who:'salma',expr:'sleepy'})+kid(300,206,.8,{who:'zain',expr:'sleepy'}), '#1d2b4a', '#3a4a6e', 'tr_night'); },
tr_arrive(){ return scene(sun(200,90,34)+cloud(90,44,.7)+cloud(320,40,.6)+stationHouse(200,150,.9,'أسوان')+trainA8(200,222,.85)+kid(110,210,.8,{who:'zain',expr:'laugh'})+kid(290,210,.8,{who:'salma',expr:'laugh'})+palm(40,190,.85)+palm(360,180,.8), '#ffd98a', '#fff3d6', 'tr_arrive'); },
tr_aswan(){ return scene(sun(60,48,30)+cloud(320,42,.7)+`<path d="M0 200 Q100 186 200 198 T400 194 V300 H0Z" fill="#3f8fbf"/><path d="M0 232 Q100 220 200 230 T400 226 V300 H0Z" fill="#57b6e8"/>`+felucca(120,170,1.15)+felucca(270,186,.9)+felucca(340,150,.6)+palm(40,170,.9)+hills('#e8d9a0','#d9bd7f')+kid(150,206,.85,{who:'zain',expr:'laugh'})+kid(200,206,.85,{who:'salma',expr:'laugh'}), '#aee3ff', '#bde6ff', 'tr_aswan'); },
tr_end(){ return scene(sun(200,120,36)+cloud(90,50,.7)+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#e2701d"/><path d="M0 240 Q100 228 200 238 T400 234 V300 H0Z" fill="#c2520a"/>`+felucca(200,180,1.1)+palm(50,190,.9)+palm(350,180,.85)+man(140,206,.72,'walk')+woman(172,206,.72)+kid(216,214,.78,{who:'zain',expr:'laugh'})+kid(250,214,.78,{who:'salma',expr:'laugh'})+`<path class="anim-heart" d="M300 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffd98a', '#ff9a5a', 'tr_end'); },
/* ---------- سفينة الفضاء (cs_) ---------- */
cs_cover(){ return scene(nightStars()+planetBall(330,70,26,'#e2701d','#c2520a')+planetBall(60,80,18,'#7ec3ee','#4a7fb5')+shipNajma(200,150,1.15)+kid(110,226,.85,{who:'zain',expr:'laugh'})+kid(292,226,.85,{who:'salma',expr:'laugh'}), '#141a3a', '#2c3a6e', 'cs_cover'); },
cs_ship(){ return scene(nightStars()+planetBall(340,240,40,'#4f7ec9','#2b4a7a')+planetBall(70,70,20,'#ef7d9b','#c2520a')+shipNajma(200,140,1.2)+kid(120,226,.8,{who:'zain'})+kid(280,226,.8,{who:'salma'}), '#141a3a', '#2c3a6e', 'cs_ship'); },
cs_stars(){ return scene(nightStars()+planetBall(80,70,24,'#e2701d','#c2520a')+planetBall(330,80,20,'#58b368','#3f8f4f')+planetBall(200,240,34,'#7ec3ee','#4a7fb5')+shipNajma(200,130,1)+kid(140,226,.8,{who:'zain'})+kid(250,226,.8,{who:'salma'}), '#141a3a', '#2c3a6e', 'cs_stars'); },
cs_call(){ return scene(nightStars()+planetBall(90,80,26,'#bde6ff','#7ec3ee')+planetBall(320,80,26,'#8fd0a0','#58b368')+`<g fill="none" stroke="#ffd34d" stroke-width="3" opacity=".85"><path class="anim-spark" d="M90 40 q-14 14 -14 40 q0 26 14 40"/><path class="anim-spark" style="animation-delay:.7s" d="M90 26 q-24 24 -24 54 q0 30 24 54"/><path class="anim-spark" style="animation-delay:1.2s" d="M320 40 q14 14 14 40 q0 26 -14 40"/><path class="anim-spark" style="animation-delay:1.8s" d="M320 26 q24 24 24 54 q0 30 -24 54"/></g>`+shipNajma(200,150,1.05)+kid(150,232,.78,{who:'zain',expr:'surprise'})+kid(240,232,.78,{who:'salma',expr:'surprise'}), '#141a3a', '#2c3a6e', 'cs_call'); },
cs_fork(){ return scene(nightStars()+planetBall(100,150,52,'#bde6ff','#7ec3ee')+planetBall(300,150,52,'#8fd0a0','#58b368')+`<path d="M100 108 q-14 -10 -26 -6 M300 108 q14 -10 26 -6" stroke="#fff" stroke-width="3" fill="none"/>`+shipNajma(200,240,0.9)+`<g font-family="inherit" font-size="15" fill="#fff" font-weight="bold" text-anchor="middle"><text x="100" y="230">كوكب الجليد</text><text x="300" y="230">كوكب الغابة</text></g>`, '#141a3a', '#2c3a6e', 'cs_fork'); },
cs_ice(){ return scene(nightStars()+`<path d="M0 200 Q100 186 200 198 T400 194 V300 H0Z" fill="#dfeef7"/><path d="M0 236 Q100 224 200 234 T400 230 V300 H0Z" fill="#bde6ff"/>`+planetBall(340,60,22,'#e2701d','#c2520a')+beepBot(150,180,.95,{color:'#a8d8f0',dark:'#5a8ab5',expr:'scared'})+kid(260,196,.9,{who:'zain',expr:'sad'})+kid(310,200,.85,{who:'salma',expr:'sad'})+sparks([[80,120,2.6,'#fff'],[200,90,2.2,'#fff',.7],[320,140,2.4,'#fff',1.2]])+`<g font-size="15" fill="#4a7fb5" font-weight="bold"><text x="180" y="80">برد!</text></g>`, '#2c3a6e', '#7fa8c9', 'cs_ice'); },
cs_warm(){ return scene(nightStars()+`<path d="M0 200 Q100 186 200 198 T400 194 V300 H0Z" fill="#dfeef7"/><path d="M0 236 Q100 224 200 234 T400 230 V300 H0Z" fill="#bde6ff"/>`+beepBot(140,180,1,{color:'#a8d8f0',dark:'#5a8ab5',expr:'happy'})+kid(250,196,.9,{who:'zain',expr:'laugh'})+kid(300,200,.85,{who:'salma',expr:'laugh'})+`<g transform="translate(200 120)"><rect x="-24" y="-16" width="48" height="32" rx="5" fill="#fff" stroke="#caa25e" stroke-width="2.5"/><path d="M-16 -8 l6 6 M-4 -10 l8 4 M8 -8 l6 6" stroke="#f2c63c" stroke-width="2.4" fill="none"/><circle cx="-14" cy="8" r="3" fill="#e2701d"/><circle cx="0" cy="8" r="3" fill="#58b368"/><circle cx="14" cy="8" r="3" fill="#7ec3ee"/></g>`+sparks([[90,100,3,'#7dff8a'],[300,90,2.6,'#7dff8a',.8]]), '#2c3a6e', '#7fa8c9', 'cs_warm'); },
cs_jungle(){ return scene(nightStars()+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#58b368"/><path d="M0 242 Q100 230 200 240 T400 236 V300 H0Z" fill="#3f8f4f"/>`+bigTree(60,150,.8)+bigTree(350,140,.85)+plantGiant(200,210,1.1,{expr:'sad'})+kid(110,210,.85,{who:'zain',expr:'sad'})+kid(300,210,.85,{who:'salma',expr:'sad'})+sparks([[90,100,2.6],[320,90,2.2,'#fff',.8]]), '#1d2b4a', '#2c5a3a', 'cs_jungle'); },
cs_bloom(){ return scene(sun(60,50,26)+cloud(320,40,.7)+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#8fd0a0"/><path d="M0 242 Q100 230 200 240 T400 236 V300 H0Z" fill="#58b368"/>`+bigTree(50,150,.8)+bigTree(350,140,.85)+plantGiant(200,210,1.15,{expr:'happy',bloom:true})+kid(100,210,.85,{who:'zain',expr:'laugh'})+kid(300,210,.85,{who:'salma',expr:'laugh'})+`<g transform="translate(150 150)"><path d="M0 0 q6 -10 0 -18 q-6 8 0 18Z" fill="#7ec3ee"/><path d="M10 6 q6 -8 2 -16 q-6 6 -2 16Z" fill="#7ec3ee"/></g>`+sparks([[90,100,3],[320,90,2.6,'#fff',.8],[200,70,2.4,'#fff',1.4]]), '#aee3ff', '#cde6a5', 'cs_bloom'); },
cs_return(){ return scene(nightStars()+planetBall(60,70,20,'#7ec3ee','#4a7fb5')+shipNajma(200,140,1.15,{expr:'happy'})+kid(110,226,.85,{who:'zain',expr:'laugh'})+kid(292,226,.85,{who:'salma',expr:'laugh'})+`<path class="anim-heart" d="M300 110 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#141a3a', '#2c3a6e', 'cs_return'); },
cs_home(){ return scene(nightStars()+`<circle cx="200" cy="330" r="120" fill="#4f7ec9"/><path d="M120 260 q30 -26 60 -8 q26 14 60 -4" stroke="#58b368" stroke-width="10" fill="none" stroke-linecap="round" opacity=".9"/><path d="M140 300 q20 -16 44 -6" stroke="#58b368" stroke-width="8" fill="none" opacity=".8"/>`+shipNajma(200,120,1.05)+kid(120,226,.8,{who:'zain',expr:'laugh'})+kid(280,226,.8,{who:'salma',expr:'laugh'}), '#141a3a', '#2c3a6e', 'cs_home'); },
cs_end(){ return scene(sun(60,50,26)+cloud(320,40,.7)+sparks([[120,80,2.6],[300,70,2.2,'#fff',.8]])+`<circle cx="200" cy="330" r="110" fill="#4f7ec9"/><path d="M130 270 q30 -22 60 -6 q24 12 56 -4" stroke="#58b368" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/>`+shipNajma(200,130,1.1)+kid(110,232,.85,{who:'zain',expr:'laugh'})+kid(292,232,.85,{who:'salma',expr:'laugh'})+`<path class="anim-heart" d="M200 210 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#bde6ff', 'cs_end'); },

/* ---------- الروبوت الصغير الضايع (lr_) ---------- */
lr_cover(){ return scene(sun(52,44,26)+cloud(300,40,.75)+hills('#e8d9a0','#d9bd7f')+buildingA8(80,190,.85)+buildingA8(330,180,.8)+beepBot(200,196,1.05)+boyA8(290,214,.85,{who:'omar',expr:'laugh'})+butterfly(120,110,'#ef7d9b',.95), '#aee3ff', '#fdf3d3', 'lr_cover'); },
lr_lost(){ return scene(sun(340,50,26)+cloud(90,42,.6)+hills('#e8d9a0','#d9bd7f')+buildingA8(70,190,.9)+buildingA8(330,180,.85)+beepBot(200,196,1,{expr:'scared'})+`<ellipse cx="200" cy="248" rx="46" ry="8" fill="#d9c8a8" opacity=".6"/>`, '#ffe0ae', '#fff3d6', 'lr_lost'); },
lr_dark(){ return scene(moon(330,48,20)+nightStars()+buildingA8(80,190,.9)+buildingA8(330,180,.85)+beepBot(200,196,1,{expr:'sad'})+`<g transform="translate(60 150)"><path d="M0 0 v-40" stroke="#5b4632" stroke-width="4"/><circle cx="0" cy="-46" r="8" fill="#ffd34d" opacity=".85"/></g>`, '#2c3a5a', '#5a6a8a', 'lr_dark'); },
lr_meet(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#e8d9a0','#d9bd7f')+buildingA8(70,190,.9)+beepBot(180,196,1,{expr:'surprise'})+boyA8(280,196,1,{who:'omar',expr:'happy'})+`<g font-size="15" fill="#7a4a1b" font-weight="bold"><text x="240" y="110">؟</text></g>`, '#aee3ff', '#fdf3d3', 'lr_meet'); },
lr_clue(){ return scene(sun(52,44,26)+cloud(310,38,.7)+hills('#e8d9a0','#d9bd7f')+buildingA8(330,180,.85)+beepBot(140,196,1)+boyA8(240,196,1,{who:'omar'})+thoughtBubble(200,86,greenLamp(-24,0,.7)+fountainA8(28,8,.7)), '#aee3ff', '#fdf3d3', 'lr_clue'); },
lr_search(){ return scene(sun(340,44,26)+cloud(90,40,.65)+hills('#e8d9a0','#d9bd7f')+buildingA8(70,190,.9)+buildingA8(200,180,.85)+buildingA8(330,190,.9)+beepBot(150,206,.9)+boyA8(220,206,.95,{who:'omar'})+woman(310,196,.8), '#aee3ff', '#fdf3d3', 'lr_search'); },
lr_found(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+buildingA8(90,190,.85)+`<g transform="translate(230 210)"><rect x="-52" y="-52" width="104" height="56" rx="6" fill="#f7e3b0" stroke="#d9c8a8" stroke-width="2.5"/><path d="M-62 -50 L0 -84 L62 -50Z" fill="#c96f5a"/><rect x="-11" y="-14" width="22" height="18" rx="3" fill="#8a5a24"/></g>`+greenLamp(196,150,.9)+fountainA8(280,220,.9)+beepBot(160,206,.95,{expr:'happy'})+boyA8(250,206,.95,{who:'omar',expr:'laugh'})+woman(320,196,.8), '#aee3ff', '#fdf3d3', 'lr_found'); },
lr_home(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+buildingA8(90,190,.85)+`<g transform="translate(250 210)"><rect x="-52" y="-52" width="104" height="56" rx="6" fill="#f7e3b0" stroke="#d9c8a8" stroke-width="2.5"/><path d="M-62 -50 L0 -84 L62 -50Z" fill="#c96f5a"/><rect x="-11" y="-14" width="22" height="18" rx="3" fill="#8a5a24"/></g>`+greenLamp(216,150,.9)+beepBot(150,206,.95,{expr:'happy'})+beepBot(230,206,.95,{who:'beep',color:'#8fd0a0',dark:'#4a8a5a',expr:'happy'})+boyA8(320,206,.9,{who:'omar',expr:'laugh'})+`<path class="anim-heart" d="M190 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#fdf3d3', 'lr_home'); },
lr_glow(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+buildingA8(90,190,.85)+beepBot(200,196,1.1,{expr:'happy'})+`<circle class="anim-glow" cx="200" cy="170" r="46" fill="#7dff8a" opacity=".25"/>`+boyA8(300,206,.9,{who:'omar',expr:'laugh'})+sparks([[120,110,3,'#7dff8a'],[290,100,2.6,'#7dff8a',.8],[200,80,2.4,'#fff',1.4]])+`<path class="anim-heart" d="M140 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#fdf3d3', 'lr_glow'); },
lr_end(){ return scene(sun(52,44,26)+cloud(300,40,.75)+hills('#cde6a5','#a9d18a')+buildingA8(80,190,.85)+buildingA8(330,180,.8)+beepBot(160,206,1,{expr:'happy'})+boyA8(250,206,1,{who:'omar',expr:'laugh'})+butterfly(120,110,'#ef7d9b',.95)+butterfly(300,100,'#7ec3ee',.85)+`<path class="anim-heart" d="M205 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#fdf3d3', 'lr_end'); },
/* ---------- ليلة في الصحراء مع النجوم (ds_) ---------- */
ds_cover(){ return scene(moon(330,48,24)+nightStars()+`<path d="M0 210 Q100 180 200 200 T400 196 V300 H0Z" fill="#d9bd7f"/><path d="M0 246 Q100 224 200 240 T400 236 V300 H0Z" fill="#c9a86a"/>`+tentA8(90,200,.95)+campfire(200,232,.9)+man(270,200,.72,'sit')+woman(310,200,.72)+kid(150,214,.8,{who:'zain'})+kid(180,214,.8,{who:'salma'}), '#1d2b4a', '#3a4a6e', 'ds_cover'); },
ds_arrive(){ return scene(sun(200,110,34)+cloud(90,46,.7)+`<path d="M0 210 Q100 180 200 200 T400 196 V300 H0Z" fill="#e8c98a"/><path d="M0 246 Q100 224 200 240 T400 236 V300 H0Z" fill="#d9bd7f"/>`+man(120,190,.78,'walk')+woman(160,190,.78)+kid(210,206,.82,{who:'zain'})+kid(246,206,.82,{who:'salma'})+camel(330,196,.85), '#ffd98a', '#ff9a5a', 'ds_arrive'); },
ds_fire(){ return scene(moon(60,48,20)+nightStars()+`<path d="M0 210 Q100 180 200 200 T400 196 V300 H0Z" fill="#d9bd7f"/><path d="M0 246 Q100 224 200 240 T400 236 V300 H0Z" fill="#c9a86a"/>`+tentA8(80,196,.9)+campfire(200,236,.95)+man(280,196,.75,'sit')+woman(320,196,.75)+kid(140,214,.8,{who:'zain'})+kid(170,214,.8,{who:'salma'})+`<g transform="translate(240 210)"><ellipse cx="0" cy="0" rx="12" ry="8" fill="#5b4632"/><path d="M-8 -8 q8 -10 16 0" stroke="#8a8f98" stroke-width="2.4" fill="none"/></g>`, '#1d2b4a', '#3a4a6e', 'ds_fire'); },
ds_quiet(){ return scene(moon(330,48,22)+nightStars()+`<path d="M0 210 Q100 180 200 200 T400 196 V300 H0Z" fill="#d9bd7f"/><path d="M0 246 Q100 224 200 240 T400 236 V300 H0Z" fill="#c9a86a"/>`+tentA8(70,200,.85)+campfire(330,236,.8)+man(160,200,.72,'sit')+kid(220,210,.85,{who:'salma'})+kid(260,210,.85,{who:'zain'})+`<g font-size="15" fill="#fff" font-weight="bold"><text x="250" y="120">ششش...</text></g>`, '#1d2b4a', '#3a4a6e', 'ds_quiet'); },
ds_stars(){ return scene(moon(60,48,20)+nightStars()+star5(120,120,8,'#ffe9a8')+star5(250,70,7,'#ffe9a8',.5)+star5(330,140,6,'#fff',1)+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#c9a86a"/>`+man(150,206,.72,'sit')+kid(220,210,.9,{who:'zain',expr:'surprise'})+kid(270,210,.9,{who:'salma',expr:'surprise'}), '#141a3a', '#2c3a6e', 'ds_stars'); },
ds_ancient(){ return scene(moon(330,48,20)+nightStars()+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#c9a86a"/>`+`<g transform="translate(90 210)"><path d="M-44 0 L0 -66 L44 0Z" fill="#d9bd7f" stroke="#c9a86a" stroke-width="2.5"/><path d="M-16 -28 L0 -44 L16 -28Z" fill="#ffd34d" opacity=".8"/></g>`+`<g transform="translate(330 210)"><path d="M-30 0 L0 -52 L30 0Z" fill="#e8c98a" stroke="#c9a86a" stroke-width="2.5"/></g>`+man(200,200,.78,'walk')+kid(260,212,.85,{who:'zain'})+kid(300,212,.85,{who:'salma'}), '#141a3a', '#2c3a6e', 'ds_ancient'); },
ds_bright(){ return scene(moon(60,48,20)+nightStars()+star5(200,70,13,'#ffe9a8')+`<circle class="anim-glow" cx="200" cy="70" r="30" fill="#ffe9a8" opacity=".35"/>`+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#c9a86a"/>`+man(150,206,.72,'sit')+kid(220,210,.9,{who:'zain',expr:'surprise'})+kid(270,210,.9,{who:'salma',expr:'surprise'}), '#141a3a', '#2c3a6e', 'ds_bright'); },
ds_dipper(){ return scene(moon(340,50,18)+nightStars()+`<g stroke="#ffe9a8" stroke-width="2.4" fill="none" opacity=".9"><path d="M110 60 l40 -12 l34 16 l30 -4 M214 60 l26 22 l-38 14"/></g>`+star5(110,60,7,'#ffe9a8')+star5(150,48,7,'#ffe9a8')+star5(184,64,7,'#ffe9a8')+star5(214,60,7,'#ffe9a8')+star5(240,82,7,'#ffe9a8')+star5(202,96,7,'#ffe9a8')+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#c9a86a"/>`+man(150,206,.72,'sit')+kid(230,210,.9,{who:'zain'})+kid(280,210,.9,{who:'salma'}), '#141a3a', '#2c3a6e', 'ds_dipper'); },
ds_north(){ return scene(moon(60,48,18)+nightStars()+star5(200,60,12,'#ffe9a8')+`<circle class="anim-glow" cx="200" cy="60" r="26" fill="#ffe9a8" opacity=".4"/>`+`<g transform="translate(330 90)"><circle cx="0" cy="0" r="20" fill="#fff" stroke="#caa25e" stroke-width="2.5"/><path d="M0 -12 L6 6 L0 2 L-6 6Z" fill="#c0392b"/><text x="-5" y="-24" font-size="13" fill="#fff" font-weight="bold">ش</text></g>`+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#c9a86a"/>`+man(150,206,.72,'sit')+kid(220,210,.9,{who:'salma'})+kid(270,210,.9,{who:'zain'}), '#141a3a', '#2c3a6e', 'ds_north'); },
ds_name(){ return scene(moon(330,48,20)+nightStars()+star5(140,70,8,'#ef7d9b')+star5(260,64,8,'#ffd34d')+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#c9a86a"/>`+kid(140,206,.9,{who:'salma',expr:'laugh'})+kid(250,206,.9,{who:'zain',expr:'laugh'})+man(320,206,.75,'sit')+`<g font-size="14" fill="#ef7d9b" font-weight="bold"><text x="104" y="100">نجمة الورد</text></g><g font-size="14" fill="#ffd34d" font-weight="bold"><text x="224" y="94">نجمة الصحرا</text></g>`, '#141a3a', '#2c3a6e', 'ds_name'); },
ds_sleep(){ return scene(moon(330,48,22)+nightStars()+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#c9a86a"/>`+tentA8(80,200,.85)+campfire(330,240,.6)+sleeper(160,222,.9,'#7fb2e8',true)+sleeper(240,226,.85,'#ef7d9b',true)+woman(310,200,.75)+`<circle class="anim-bub" cx="150" cy="196" r="4" fill="#bde6ff" opacity=".8"/><circle class="anim-bub" style="animation-delay:1.4s" cx="160" cy="188" r="3" fill="#bde6ff" opacity=".8"/>`, '#1d2b4a', '#3a4a6e', 'ds_sleep'); },
ds_dawn(){ return scene(sun(200,100,36)+cloud(90,46,.7)+cloud(320,42,.6)+`<path d="M0 210 Q100 180 200 200 T400 196 V300 H0Z" fill="#e8c98a"/><path d="M0 246 Q100 224 200 240 T400 236 V300 H0Z" fill="#d9bd7f"/>`+tentA8(80,200,.9)+man(200,196,.75,'walk')+woman(240,196,.75)+kid(290,210,.85,{who:'zain',expr:'laugh'})+kid(330,210,.85,{who:'salma',expr:'laugh'})+bird(120,80,1), '#ffd98a', '#ff9a5a', 'ds_dawn'); },

/* ---------- مش بنضحك على حد (nm_) ---------- */
nm_cover(){ return scene(sun(52,44,26)+cloud(300,40,.75)+hills('#cde6a5','#a9d18a')+schoolHouse(200,150,.9)+memoCat(110,210,1,{expr:'happy'})+kid(210,206,.9,{who:'karim',expr:'happy'})+kid(290,206,.9,{who:'zain',expr:'laugh'})+kid(340,210,.85,{who:'salma',expr:'laugh'})+butterfly(120,100,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'nm_cover'); },
nm_school(){ return scene(sun(52,44,26)+cloud(310,38,.7)+hills('#cde6a5','#a9d18a')+schoolHouse(200,148,.92)+memoCat(100,214,1)+kid(200,206,.92,{who:'karim'})+kid(280,206,.9,{who:'zain'})+kid(330,210,.85,{who:'salma'}), '#aee3ff', '#fdf3d3', 'nm_school'); },
nm_laugh(){ return scene(sun(340,44,26)+hills('#cde6a5','#a9d18a')+schoolHouse(200,148,.9)+memoCat(130,206,1,{expr:'laugh'})+kid(230,206,.92,{who:'karim',expr:'sad'})+kid(310,210,.85,{who:'zain',expr:'laugh'})+`<path class="anim-tear" d="M222 190 q2.4 4 0 7 q-2.4 -3 0 -7Z" fill="#7ec3ee"/>`, '#ffe0ae', '#fff3d6', 'nm_laugh'); },
nm_alone(){ return scene(cloud(90,42,.7)+cloud(310,36,.55)+hills('#cde6a5','#a9d18a')+schoolHouse(330,150,.8)+benchA8(150,210,1)+kid(150,172,.95,{who:'karim',expr:'sad'})+`<path d="M120 250 q14 -6 28 0" stroke="#a9d18a" stroke-width="3.4" fill="none"/>`, '#cfe4ef', '#fdf3d3', 'nm_alone'); },
nm_talk(){ return scene(sun(52,44,26)+hills('#cde6a5','#a9d18a')+schoolHouse(330,150,.8)+benchA8(320,220,.85)+kid(320,182,.8,{who:'karim',expr:'sad'})+kid(130,196,.95,{who:'salma'})+memoCat(220,206,1,{expr:'sad'})+`<path d="M150 150 q20 -10 40 0" stroke="#7a4a1b" stroke-width="2.6" fill="none"/>`, '#aee3ff', '#fdf3d3', 'nm_talk'); },
nm_think(){ return scene(cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+schoolHouse(90,150,.8)+memoCat(180,206,1,{expr:'sad'})+thoughtBubble(270,90,kid(0,0,.55,{who:'karim',expr:'sad'}))+`<path d="M210 160 q-10 6 -20 4" stroke="#7a4a1b" stroke-width="2.6" fill="none"/>`, '#cfe4ef', '#fdf3d3', 'nm_think'); },
nm_sorry(){ return scene(sun(52,44,26)+hills('#cde6a5','#a9d18a')+schoolHouse(330,150,.8)+memoCat(150,206,1,{expr:'sad'})+kid(260,200,.95,{who:'karim',expr:'surprise'})+`<path class="anim-heart" d="M205 140 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#fdf3d3', 'nm_sorry'); },
nm_forgive(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+schoolHouse(200,148,.85)+memoCat(130,206,1,{expr:'happy'})+kid(230,200,.95,{who:'karim',expr:'laugh'})+kid(310,206,.9,{who:'salma',expr:'laugh'})+`<path class="anim-heart" d="M180 130 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#fdf3d3', 'nm_forgive'); },
nm_word(){ return scene(sun(52,44,26)+cloud(310,38,.7)+hills('#cde6a5','#a9d18a')+schoolHouse(330,150,.8)+kid(130,200,.95,{who:'karim',expr:'laugh'})+memoCat(230,210,.95,{expr:'laugh'})+kid(310,206,.9,{who:'salma',expr:'laugh'})+musicNote(90,120,1)+musicNote(340,100,1)+`<g font-size="15" fill="#7a4a1b" font-weight="bold"><text x="60" y="180">هههه!</text></g>`, '#aee3ff', '#fdf3d3', 'nm_word'); },
nm_friends(){ return scene(sun(52,44,26)+cloud(300,40,.75)+hills('#cde6a5','#a9d18a')+schoolHouse(200,148,.85)+memoCat(90,214,.95)+kid(170,206,.9,{who:'karim',expr:'laugh'})+kid(240,206,.9,{who:'zain',expr:'laugh'})+kid(300,206,.9,{who:'salma',expr:'laugh'})+butterfly(120,100,'#ef7d9b',.9)+`<path class="anim-heart" d="M200 110 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#fdf3d3', 'nm_friends'); },
nm_end(){ return scene(sun(200,110,32)+cloud(90,46,.7)+hills('#cde6a5','#a9d18a')+schoolHouse(200,150,.85)+memoCat(100,214,1)+kid(180,206,.92,{who:'karim',expr:'laugh'})+kid(250,206,.92,{who:'zain',expr:'laugh'})+kid(310,210,.88,{who:'salma',expr:'laugh'})+sparks([[120,100,2.6],[300,90,2.2,'#fff',.8]]), '#ffd98a', '#fff3d6', 'nm_end'); },
/* ---------- الأمانة ومحفظة الشارع (hw_) ---------- */
hw_cover(){ return scene(sun(52,44,26)+cloud(300,40,.75)+hills('#e8d9a0','#d9bd7f')+buildingA8(80,190,.85)+buildingA8(330,180,.8)+boyA8(200,200,1,{who:'mazen'})+walletProp(280,240,.9)+butterfly(120,110,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'hw_cover'); },
hw_walk(){ return scene(sun(52,44,26)+cloud(310,38,.7)+hills('#e8d9a0','#d9bd7f')+buildingA8(80,190,.85)+schoolHouse(320,160,.75)+boyA8(200,200,1,{who:'mazen'})+`<g transform="translate(222 176)"><rect x="-12" y="-14" width="24" height="28" rx="5" fill="#e2701d"/><rect x="-12" y="-14" width="24" height="8" rx="4" fill="#c2520a"/></g>`, '#aee3ff', '#fdf3d3', 'hw_walk'); },
hw_found(){ return scene(sun(340,44,26)+cloud(90,40,.65)+hills('#e8d9a0','#d9bd7f')+buildingA8(330,180,.8)+boyA8(150,200,1,{who:'mazen',expr:'surprise'})+walletProp(260,238,1.1), '#ffe0ae', '#fff3d6', 'hw_found'); },
hw_tempt(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#e8d9a0','#d9bd7f')+buildingA8(330,180,.8)+boyA8(150,200,1,{who:'mazen',expr:'sad'})+thoughtBubble(270,90,`<g transform="translate(-24 0)"><rect x="-14" y="-10" width="28" height="20" rx="4" fill="#c0392b"/><circle cx="-7" cy="12" r="5" fill="#3a3226"/><circle cx="7" cy="12" r="5" fill="#3a3226"/></g>`+walletProp(30,4,1,true)), '#ffe0ae', '#fff3d6', 'hw_tempt'); },
hw_remember(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#e8d9a0','#d9bd7f')+buildingA8(330,180,.8)+boyA8(150,200,1,{who:'mazen'})+thoughtBubble(270,90,oldManA8(-14,6,.55,{who:'sabry',expr:'happy'})+`<path d="M30 -6 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`), '#aee3ff', '#fdf3d3', 'hw_remember'); },
hw_decide(){ return scene(sun(52,44,26)+cloud(310,38,.7)+hills('#e8d9a0','#d9bd7f')+buildingA8(80,190,.85)+buildingA8(330,180,.8)+boyA8(180,200,1,{who:'mazen',expr:'happy'})+walletProp(216,214,1,true), '#aee3ff', '#fdf3d3', 'hw_decide'); },
hw_knock(){ return scene(sun(340,44,26)+hills('#e8d9a0','#d9bd7f')+`<g transform="translate(200 210)"><rect x="-70" y="-90" width="140" height="94" rx="6" fill="#f7e3b0" stroke="#d9c8a8" stroke-width="2.5"/><path d="M-80 -88 L0 -122 L80 -88Z" fill="#c96f5a"/><rect x="-56" y="-72" width="20" height="22" rx="3" fill="#7ec3ee"/><rect x="36" y="-72" width="20" height="22" rx="3" fill="#7ec3ee"/><rect x="-16" y="-26" width="32" height="30" rx="4" fill="#8a5a24"/><circle cx="10" cy="-10" r="3" fill="#ffd34d"/></g>`+boyA8(120,206,.95,{who:'mazen'})+woman(280,196,.85)+`<g font-size="16" fill="#7a4a1b" font-weight="bold"><text x="230" y="90">تك تك تك</text></g>`, '#aee3ff', '#fdf3d3', 'hw_knock'); },
hw_sabry(){ return scene(sun(52,44,26)+hills('#e8d9a0','#d9bd7f')+`<g transform="translate(200 210)"><rect x="-70" y="-90" width="140" height="94" rx="6" fill="#f7e3b0" stroke="#d9c8a8" stroke-width="2.5"/><path d="M-80 -88 L0 -122 L80 -88Z" fill="#c96f5a"/><rect x="-56" y="-72" width="20" height="22" rx="3" fill="#7ec3ee"/><rect x="36" y="-72" width="20" height="22" rx="3" fill="#7ec3ee"/><rect x="-16" y="-26" width="32" height="30" rx="4" fill="#8a5a24"/><circle cx="10" cy="-10" r="3" fill="#ffd34d"/></g>`+oldManA8(228,202,1,{who:'sabry',expr:'surprise'})+boyA8(110,206,.95,{who:'mazen',expr:'happy'})+walletProp(150,220,1,true)+`<path class="anim-heart" d="M250 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#fdf3d3', 'hw_sabry'); },
hw_gift(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+buildingA8(330,180,.8)+oldManA8(130,200,1,{who:'sabry',expr:'happy'})+boyA8(240,200,1,{who:'mazen',expr:'laugh'})+`<g transform="translate(186 196)"><rect x="-16" y="-14" width="32" height="28" rx="3" fill="#e2701d" stroke="#c2520a" stroke-width="2"/><path d="M-16 0 h32" stroke="#ffd34d" stroke-width="3"/><path d="M0 -14 v28" stroke="#ffd34d" stroke-width="3"/></g>`+`<path class="anim-heart" d="M290 130 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#fdf3d3', 'hw_gift'); },
hw_school(){ return scene(sun(52,44,26)+cloud(310,38,.7)+hills('#cde6a5','#a9d18a')+schoolHouse(200,148,.9)+boyA8(130,206,1,{who:'mazen',expr:'laugh'})+kid(220,206,.92,{who:'zain',expr:'laugh'})+kid(280,206,.92,{who:'salma',expr:'laugh'})+kid(330,210,.85,{who:'karim',expr:'laugh'})+musicNote(90,110,1)+musicNote(340,100,1), '#aee3ff', '#fdf3d3', 'hw_school'); },
hw_end(){ return scene(sun(200,110,32)+cloud(90,46,.7)+hills('#e8d9a0','#d9bd7f')+buildingA8(80,190,.85)+boyA8(180,200,1,{who:'mazen',expr:'laugh'})+oldManA8(280,200,.95,{who:'sabry',expr:'happy'})+`<path class="anim-heart" d="M230 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffd98a', '#fff3d6', 'hw_end'); },
/* ---------- الشجاعة في الضلمة (bd_) ---------- */
bd_cover(){ return scene(bedroomA8('#5f6f9a','#8a6a42')+moon(340,44,18)+bedA8(200,230,1,'#7fb2e8')+kid(150,196,.9,{who:'zain'})+coatChair(320,210,.9)+`<ellipse cx="200" cy="262" rx="120" ry="10" fill="#6e5233" opacity=".5"/>`, '#5f6f9a', '#93a5cc', 'bd_cover'); },
bd_fear(){ return scene(bedroomA8('#5f6f9a','#8a6a42')+moon(340,44,18)+bedA8(200,230,1,'#7fb2e8')+kid(150,196,.9,{who:'zain',expr:'scared'})+coatChair(320,210,.9), '#5f6f9a', '#93a5cc', 'bd_fear'); },
bd_dark(){ return scene(bedroomA8('#2c3550','#3a2f26')+`<rect x="24" y="40" width="86" height="100" rx="8" fill="#141a2e" stroke="#5b4632" stroke-width="5"/><circle cx="48" cy="66" r="4" fill="#ffe9a8"/><circle cx="88" cy="58" r="3" fill="#fff"/>`+bedA8(180,230,.95,'#4a6a8a')+coatChair(320,210,1,false)+kid(140,196,.85,{who:'zain',expr:'scared'})+`<path d="M320 120 q-14 10 -10 30 q12 4 20 -8 q6 -18 -10 -22Z" fill="#141a2e" opacity=".8"/>`, '#2c3550', '#3a4a6e', 'bd_dark'); },
bd_monster(){ return scene(bedroomA8('#2c3550','#3a2f26')+bedA8(170,232,.95,'#4a6a8a')+coatChair(310,210,1,false)+`<path d="M310 60 q-30 20 -22 60 q8 26 34 22 q22 -10 18 -48 q-4 -30 -30 -34Z" fill="#141a2e" opacity=".85"/>`+kid(130,196,.85,{who:'zain',expr:'scared'})+`<g font-size="16" fill="#fff" font-weight="bold"><text x="240" y="90">؟!</text></g>`, '#2c3550', '#3a4a6e', 'bd_monster'); },
bd_mama(){ return scene(bedroomA8('#5f6f9a','#8a6a42')+moon(340,44,18)+bedA8(170,230,.95,'#7fb2e8')+coatChair(320,210,.9)+woman(260,196,.85)+`<path d="M274 166 L322 122 L342 152 L282 186Z" fill="#ffd34d" opacity=".22"/><ellipse cx="318" cy="140" rx="26" ry="16" fill="#ffd34d" opacity=".18"/>`+kid(130,196,.9,{who:'zain',expr:'scared'})+`<g transform="translate(276 168)"><rect x="-8" y="-6" width="16" height="12" rx="4" fill="#ffd34d"/><circle cx="10" cy="0" r="4" fill="#fff"/></g>`, '#5f6f9a', '#93a5cc', 'bd_mama'); },
bd_reveal(){ return scene(bedroomA8('#7a6a9a','#8a6a42')+moon(340,44,18)+bedA8(170,230,.95,'#7fb2e8')+coatChair(310,210,1,true)+woman(250,196,.85)+kid(130,196,.9,{who:'zain',expr:'laugh'})+`<path d="M264 166 L312 122 L332 152 L272 186Z" fill="#ffd34d" opacity=".22"/><ellipse cx="308" cy="140" rx="26" ry="16" fill="#ffd34d" opacity=".18"/>`+`<g font-size="16" fill="#fff" font-weight="bold"><text x="300" y="90">هههه!</text></g>`, '#7a6a9a', '#a79bd0', 'bd_reveal'); },
bd_calm(){ return scene(bedroomA8('#5f6f9a','#8a6a42')+moon(330,44,20)+bedA8(180,230,.95,'#7fb2e8')+woman(280,196,.85)+kid(150,196,.9,{who:'zain',expr:'happy'})+`<path class="anim-heart" d="M210 140 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#5f6f9a', '#93a5cc', 'bd_calm'); },
bd_stars(){ return scene(bedroomA8('#2c3550','#3a2f26')+`<rect x="24" y="30" width="150" height="150" rx="8" fill="#141a3a" stroke="#8a5a24" stroke-width="5"/>`+star5(60,70,6,'#ffe9a8')+star5(110,55,5,'#fff',.6)+star5(140,100,6,'#ffe9a8',1.1)+star5(80,130,5,'#fff',.4)+star5(150,140,4,'#fff',.9)+moon(160,60,14)+bedA8(240,232,.95,'#4a6a8a')+woman(300,200,.8)+kid(200,200,.9,{who:'zain',expr:'happy'}), '#2c3550', '#3a4a6e', 'bd_stars'); },
bd_end(){ return scene(bedroomA8('#ffe0ae','#d9b98a')+sun(60,44,24)+bedA8(200,230,1,'#7fb2e8')+kid(150,190,.95,{who:'zain',expr:'laugh'})+coatChair(320,210,.9,true), '#ffe0ae', '#fff3d6', 'bd_end'); },
/* ---------- مساعدة الجار (hn_) ---------- */
hn_cover(){ return scene(sun(52,44,26)+cloud(300,40,.75)+hills('#e8d9a0','#d9bd7f')+buildingA8(90,190,.95)+buildingA8(320,180,.85)+oldManA8(200,206,1,{who:'rashad',expr:'happy'})+kid(130,214,.85,{who:'zain',expr:'laugh'})+kid(270,214,.85,{who:'salma',expr:'laugh'}), '#aee3ff', '#fdf3d3', 'hn_cover'); },
hn_intro(){ return scene(sun(52,44,26)+cloud(310,38,.7)+hills('#e8d9a0','#d9bd7f')+buildingA8(200,180,1)+oldManA8(200,206,1,{who:'rashad'})+kid(110,214,.85,{who:'zain'})+kid(290,214,.85,{who:'salma'}), '#aee3ff', '#fdf3d3', 'hn_intro'); },
hn_bags(){ return scene(sun(340,44,26)+hills('#e8d9a0','#d9bd7f')+buildingA8(80,190,.85)+`<g transform="translate(280 210)"><rect x="-60" y="-8" width="120" height="12" rx="4" fill="#c9a86a"/><rect x="-60" y="-34" width="120" height="12" rx="4" fill="#d9bd7f"/><rect x="-60" y="-60" width="120" height="12" rx="4" fill="#c9a86a"/></g>`+oldManA8(200,176,.95,{who:'rashad',expr:'sad'})+`<g transform="translate(240 200)"><rect x="-10" y="-12" width="20" height="24" rx="4" fill="#e2701d"/><rect x="14" y="-10" width="18" height="22" rx="4" fill="#58b368"/></g>`+kid(120,214,.85,{who:'zain',expr:'surprise'})+kid(160,214,.85,{who:'salma',expr:'surprise'}), '#ffe0ae', '#fff3d6', 'hn_bags'); },
hn_help(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#e8d9a0','#d9bd7f')+buildingA8(80,190,.85)+`<g transform="translate(300 210)"><rect x="-60" y="-8" width="120" height="12" rx="4" fill="#c9a86a"/><rect x="-60" y="-34" width="120" height="12" rx="4" fill="#d9bd7f"/></g>`+oldManA8(230,196,.95,{who:'rashad',expr:'happy'})+kid(130,206,.9,{who:'zain'})+kid(170,206,.9,{who:'salma'})+`<g transform="translate(150 220)"><rect x="-10" y="-12" width="20" height="24" rx="4" fill="#e2701d"/><rect x="14" y="-10" width="18" height="22" rx="4" fill="#58b368"/></g>`, '#aee3ff', '#fdf3d3', 'hn_help'); },
hn_door(){ return scene(sun(340,44,26)+hills('#e8d9a0','#d9bd7f')+`<g transform="translate(200 210)"><rect x="-70" y="-90" width="140" height="94" rx="6" fill="#f7e3b0" stroke="#d9c8a8" stroke-width="2.5"/><path d="M-80 -88 L0 -122 L80 -88Z" fill="#c96f5a"/><rect x="-56" y="-72" width="20" height="22" rx="3" fill="#7ec3ee"/><rect x="36" y="-72" width="20" height="22" rx="3" fill="#7ec3ee"/><rect x="-16" y="-26" width="32" height="30" rx="4" fill="#8a5a24"/><circle cx="10" cy="-10" r="3" fill="#ffd34d"/></g>`+oldManA8(228,202,1,{who:'rashad',expr:'happy'})+kid(110,206,.9,{who:'zain',expr:'laugh'})+kid(290,206,.9,{who:'salma',expr:'laugh'})+`<g transform="translate(150 222)"><rect x="-10" y="-12" width="20" height="24" rx="4" fill="#e2701d"/><rect x="14" y="-10" width="18" height="22" rx="4" fill="#58b368"/></g>`+`<path class="anim-heart" d="M250 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#fdf3d3', 'hn_door'); },
hn_everyday(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+buildingA8(80,190,.85)+buildingA8(330,180,.8)+oldManA8(200,206,1,{who:'rashad',expr:'happy'})+kid(120,214,.85,{who:'zain',expr:'laugh'})+kid(280,214,.85,{who:'salma',expr:'laugh'})+butterfly(120,110,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'hn_everyday'); },
hn_soup(){ return scene(`<rect width="400" height="300" fill="#f7ecd2"/><rect y="238" width="400" height="62" fill="#d9b98a"/>`+bedA8(235,220,1,'#ef7d9b')+oldManA8(185,192,.88,{who:'rashad',expr:'happy'})+kid(320,196,.9,{who:'zain'})+kid(356,200,.85,{who:'salma'})+`<g transform="translate(268 208)"><ellipse cx="0" cy="0" rx="16" ry="6" fill="#e2701d"/><path class="anim-bub" d="M-6 -4 q-3 -8 0 -12 q3 4 0 12Z" fill="#fff" opacity=".7"/><path class="anim-bub" style="animation-delay:1.2s" d="M6 -4 q-3 -8 0 -12 q3 4 0 12Z" fill="#fff" opacity=".7"/></g>`+`<path class="anim-heart" d="M200 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#f7ecd2', '#f3e6c8', 'hn_soup'); },
hn_happy(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+buildingA8(330,180,.8)+oldManA8(150,200,1,{who:'rashad',expr:'laugh'})+kid(240,206,.92,{who:'zain',expr:'laugh'})+kid(290,206,.92,{who:'salma',expr:'laugh'})+`<g transform="translate(200 226)"><rect x="-16" y="-12" width="32" height="24" rx="3" fill="#fff" stroke="#caa25e" stroke-width="2"/><rect x="-16" y="-12" width="32" height="24" rx="3" fill="none" stroke="#caa25e" stroke-width="2"/><path d="M-8 -6 l4 4 M8 -6 l-4 4" stroke="#e2701d" stroke-width="2"/></g>`+`<path class="anim-heart" d="M200 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#aee3ff', '#fdf3d3', 'hn_happy'); },
hn_end(){ return scene(sun(200,110,32)+cloud(90,46,.7)+hills('#e8d9a0','#d9bd7f')+buildingA8(90,190,.9)+buildingA8(320,180,.85)+oldManA8(200,206,1,{who:'rashad',expr:'happy'})+kid(120,214,.85,{who:'zain',expr:'laugh'})+kid(280,214,.85,{who:'salma',expr:'laugh'})+`<path class="anim-heart" d="M200 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffd98a', '#fff3d6', 'hn_end'); },
};
Object.assign(ART, ART90_A8);


/* ================= A9 PRODUCTION CHARACTERS & SCENES =================
   Owner's rule (2026-11-28): animals keep REAL anatomy/proportions inside
   the warm style — no chibi distortion. Bodies are side-profile with a
   turned head so mouths (data-mouth) stay readable for talk ranges.
   New talkers: baba (dad), geddo (grandpa), teta (grandma), guide (museum
   guide), omar, star, moon, cloud, wind, hen/chick (reused), rabbit
   (reused), memo (cat, reused), dog, duck, bear, mamabear, fish, whale,
   lantern. Adults who never speak stay from-behind (man/woman). */

/* ---- بابا: front-facing dad, short dark hair, moustache, blue shirt ---- */
function dadA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'baba', flip=o.flip?-1:1;
  const skin='#f2c894', skinD='#d99e63', shirt=o.shirt||'#4f7ec9', hair='#2c2019';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-10 58 l-2 16 M10 58 l2 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/>
   <path d="M-18 14 Q-27 24 -24 38 M18 14 Q27 24 24 38" stroke="${shirt}" stroke-width="9" fill="none" stroke-linecap="round"/>
   <path d="M-17 7 Q-19 36 -16 60 L16 60 Q19 36 17 7 Q0 -2 -17 7Z" fill="${shirt}"/>
   <g class="anim-look"><circle cx="0" cy="-14" r="16.5" fill="${skin}"/>
   <path d="M-16.5 -14 a16.5 16.5 0 0 1 33 0 l0 -2 a16.5 15 0 0 0 -33 0Z" fill="${hair}"/>
   <path d="M-7 -4.6 q7 -2.4 14 0" stroke="#5b4632" stroke-width="3" fill="none" stroke-linecap="round"/>
   ${browsP(0,-20,7,expr,'#5b4632')}
   ${eyeP(-6.6,-14,3.1,expr)} ${eyeP(6.6,-14,3.1,expr,.5)}
   <path d="M0 -10.4 q2.2 2.6 0 5" stroke="${skinD}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
   <circle cx="-11.4" cy="-7" r="3" fill="#f5a3ba" opacity=".6"/><circle cx="11.4" cy="-7" r="3" fill="#f5a3ba" opacity=".6"/>
   ${mouthP(who,0,-3.6,expr,5.2)}</g></g>`;
}
/* ---- جدو: white moustache + side hair, glasses, beige galabeya ---- */
function grandpaA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'geddo', flip=o.flip?-1:1;
  const skin='#eec39a', robe=o.robe||'#d9c8a8';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-10 58 l-2 16 M10 58 l2 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/>
   <path d="M-19 8 Q-25 44 -27 76 L27 76 Q25 44 19 8 Q0 0 -19 8Z" fill="${robe}"/>
   <path d="M-18 22 Q-28 36 -24 50 M18 22 Q28 36 24 50" stroke="${robe}" stroke-width="8.6" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-13" r="16" fill="${skin}"/>
   <path d="M-16 -13 a16 16 0 0 1 32 0 l0 5 q-16 5 -32 0Z" fill="#fff"/>
   <path d="M-16 -12 q-3 7 0 12 M16 -12 q3 7 0 12" stroke="#fff" stroke-width="4.4" fill="none" stroke-linecap="round"/>
   ${browsP(0,-19,6.6,expr,'#fff')}
   ${eyeP(-6.2,-13,3,expr)} ${eyeP(6.2,-13,3,expr,.5)}
   <circle cx="-6.2" cy="-13" r="4.6" fill="none" stroke="#8a7a68" stroke-width="1.3"/><circle cx="6.2" cy="-13" r="4.6" fill="none" stroke="#8a7a68" stroke-width="1.3"/><path d="M-1.6 -13 h3.2" stroke="#8a7a68" stroke-width="1.3"/>
   <ellipse cx="0" cy="-6" rx="7.6" ry="3.6" fill="#fff"/>
   ${mouthP(who,0,-1.4,expr,5.2)}</g></g>`;
}
/* ---- تيتة: grey bun, glasses, soft purple dress ---- */
function tetaA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'teta', flip=o.flip?-1:1;
  const skin='#f2c894', dress=o.dress||'#9b7ede', scarf='#e8dcc0';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-19 8 Q-25 44 -27 76 L27 76 Q25 44 19 8 Q0 0 -19 8Z" fill="${dress}"/>
   <path d="M-18 22 Q-28 36 -24 50 M18 22 Q28 36 24 50" stroke="${dress}" stroke-width="8.6" fill="none" stroke-linecap="round"/>
   <g class="anim-nod"><circle cx="0" cy="-12" r="16" fill="${skin}"/>
   <path d="M-16 -14 a16 16 0 0 1 32 0 l0 4 q-16 6 -32 0Z" fill="#e8e2d6"/>
   <circle cx="0" cy="-31" r="7" fill="#e8e2d6"/>
   <circle cx="-6.2" cy="-12" r="4.6" fill="none" stroke="#8a7a68" stroke-width="1.3"/><circle cx="6.2" cy="-12" r="4.6" fill="none" stroke="#8a7a68" stroke-width="1.3"/><path d="M-1.6 -12 h3.2" stroke="#8a7a68" stroke-width="1.3"/>
   ${browsP(0,-18,6.6,expr,'#6e5a44')}
   ${eyeP(-6.2,-12,3,expr)} ${eyeP(6.2,-12,3,expr,.5)}
   <circle cx="-11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/><circle cx="11" cy="-5.6" r="2.8" fill="#f5a3ba" opacity=".55"/>
   ${mouthP(who,0,-2.6,expr,5.2)}</g></g>`;
}
/* ---- المرشد: museum guide, khaki vest + cap + badge ---- */
function guideA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'guide', flip=o.flip?-1:1;
  const skin='#d99e63', vest='#b59a6a', shirt='#f3e2b8';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-10 58 l-2 16 M10 58 l2 16" stroke="#5b4632" stroke-width="7" stroke-linecap="round"/>
   <path d="M-18 14 Q-27 24 -24 38 M18 14 Q27 24 24 38" stroke="${vest}" stroke-width="9" fill="none" stroke-linecap="round"/>
   <path d="M-17 7 Q-19 36 -16 60 L16 60 Q19 36 17 7 Q0 -2 -17 7Z" fill="${shirt}"/>
   <path d="M-17 7 h34 l-3 14 h-28Z" fill="${vest}"/><path d="M0 7 v53" stroke="${vest}" stroke-width="2.4"/>
   <circle cx="10" cy="26" r="3.4" fill="#ffd34d" stroke="#8a6a2a" stroke-width="1.2"/>
   <g class="anim-look"><circle cx="0" cy="-14" r="16" fill="${skin}"/>
   <path d="M-16 -14 a16 16 0 0 1 32 0 l0 3 q-16 4 -32 0Z" fill="${vest}"/>
   <path d="M-18 -12 h36" stroke="${vest}" stroke-width="5" stroke-linecap="round"/>
   ${browsP(0,-20,6.8,expr,'#5b4632')}
   ${eyeP(-6.4,-14,3,expr)} ${eyeP(6.4,-14,3,expr,.5)}
   <path d="M-7 -4.6 q7 -2.4 14 0" stroke="#5b4632" stroke-width="2.6" fill="none" stroke-linecap="round"/>
   ${mouthP(who,0,-3.4,expr,5)}</g></g>`;
}
/* ---- عمر: a fourth boy in the kid() style, orange shirt, straight hair ---- */
function omarKid(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'omar', flip=o.flip?-1:1;
  const skin='#f2c894', skinD='#d99e63', shirt='#e2701d', hair='#2c2019';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-17 12 Q-25 22 -22 34 M17 12 Q25 22 22 34" stroke="${shirt}" stroke-width="8" fill="none" stroke-linecap="round"/>
   <path d="M-16 6 Q-18 34 -15 54 L15 54 Q18 34 16 6 Q0 -2 -16 6Z" fill="${shirt}"/>
   <g class="anim-look"><circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
   <path d="M-15 -13 a15 15 0 0 1 30 -2 q-8 -4 -15 -3 q-13 1 -15 5Z" fill="${hair}"/>
   ${browsP(0,-19,6.4,expr,'#5b4632')}
   ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
   <path d="M0 -9.6 q2 2.4 0 4.6" stroke="${skinD}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
   <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
   ${mouthP(who,0,-3.4,expr,5)}</g></g>`;
}
/* ---- النجمة الصغيرة: five-point star with a kind little face ---- */
function starA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'star', r=26;
  const c=o.color||'#ffe9a8';
  return `<g transform="translate(${x},${y}) scale(${s})"><g class="anim-bob" style="animation-duration:2.6s">
   <path class="anim-glow" d="M0 ${-r} L${r*.24} ${-r*.3} L${r} ${-r*.08} L${r*.4} ${r*.2} L${r*.62} ${r*.82} L0 ${r*.44} L${-r*.62} ${r*.82} L${-r*.4} ${r*.2} L${-r} ${-r*.08} L${-r*.24} ${-r*.3}Z" fill="${c}" stroke="#f5a623" stroke-width="2"/>
   <path d="M${-r*.5} ${r*.55} q4 5 9 3 M${r*.5} ${r*.55} q-4 5 -9 3" stroke="#f5a623" stroke-width="2.2" fill="none" stroke-linecap="round"/>
   ${eyeP(-7,-2,3,expr)} ${eyeP(7,-2,3,expr,.5)}
   <circle cx="-11.6" cy="3" r="2.4" fill="#f5a3ba" opacity=".7"/><circle cx="11.6" cy="3" r="2.4" fill="#f5a3ba" opacity=".7"/>
   ${mouthP(who,0,7,expr,4.6)}</g></g>`;
}
/* ---- القمر الكبير: kind full moon face ---- */
function moonFaceA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'moon', r=30;
  return `<g transform="translate(${x},${y}) scale(${s})">
   <circle class="anim-glow" cx="0" cy="0" r="${r+12}" fill="#fff7dd" opacity=".3"/>
   <circle cx="0" cy="0" r="${r}" fill="#fdf3d3"/>
   <circle cx="${-r*.34}" cy="${-r*.18}" r="${r*.15}" fill="#eadfc6"/><circle cx="${r*.28}" cy="${r*.32}" r="${r*.11}" fill="#eadfc6"/><circle cx="${r*.4}" cy="${-r*.4}" r="${r*.09}" fill="#eadfc6"/>
   ${eyeP(-11,-4,3.4,expr)} ${eyeP(11,-4,3.4,expr,.5)}
   <circle cx="-16" cy="3" r="2.8" fill="#f5a3ba" opacity=".6"/><circle cx="16" cy="3" r="2.8" fill="#f5a3ba" opacity=".6"/>
   ${mouthP(who,0,9,expr,5.4)}</g>`;
}
/* ---- السحابة: soft cloud with a gentle face ---- */
function cloudFaceA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'cloud';
  return `<g transform="translate(${x},${y}) scale(${s})"><g class="anim-cloud">
   <ellipse cx="0" cy="0" rx="36" ry="16" fill="#fff"/><ellipse cx="-22" cy="4" rx="23" ry="12" fill="#fff"/><ellipse cx="22" cy="4" rx="25" ry="13" fill="#fff"/><ellipse cx="0" cy="-10" rx="22" ry="12" fill="#fff"/>
   ${eyeP(-10,-2,3,expr)} ${eyeP(10,-2,3,expr,.5)}
   ${mouthP(who,0,6,expr,4.4)}</g></g>`;
}
/* ---- الريح: a soft swirl with a whispering face ---- */
function windA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'wind';
  return `<g transform="translate(${x},${y}) scale(${s})">
   <g class="anim-flow" fill="none" stroke="#bde6ff" stroke-width="4" stroke-linecap="round">
   <path d="M-52 -8 q26 -12 52 -2 q-20 10 -40 4"/><path d="M-46 10 q22 -10 44 -2 q-18 8 -34 2"/><path d="M-40 26 q18 -8 36 -2 q-14 7 -28 2"/></g>
   <circle cx="34" cy="-6" r="17" fill="#dff3ff"/>
   ${eyeP(28,-8,2.8,expr)} ${eyeP(40,-8,2.8,expr,.5)}
   ${mouthP(who,34,2,expr,4.2)}</g>`;
}
/* ---- الديناصور: realistic-proportioned long-neck herbivore / small biped ----
   Side profile, four column legs (longneck) or two strong legs + long tail
   (small). No chibi: long neck, small head, heavy body, tapering tail. */
function dinoA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, kind=o.kind||'longneck';
  const skin=o.color||'#7a9a5b', dark=o.dark||'#5d7d43', belly='#cfe3b0';
  if(kind==='small'){
    return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
     <g class="anim-wag" style="animation-duration:2.2s"><path d="M22 6 q26 2 34 -12" stroke="${dark}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
     <path d="M-8 14 l-4 12 M6 14 l3 12" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>
     <g class="anim-breath"><ellipse cx="0" cy="2" rx="24" ry="14" fill="${skin}"/><ellipse cx="2" cy="8" rx="15" ry="8" fill="${belly}" opacity=".85"/></g>
     <path d="M-18 -2 q-12 -8 -10 -20 q8 -2 12 8 q2 8 -2 12Z" fill="${skin}"/>
     <circle cx="-24" cy="-22" r="9" fill="${skin}"/>
     ${eyeP(-27,-23,2.2,expr)}
     <path d="M-33 -21 l-5 2 5 2.4Z" fill="#e2701d"/>
     ${mouthP('dino',-24,-16,expr,3)}
     <path d="M-6 8 q-4 6 2 8" stroke="${dark}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  }
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-52 20 v22 M-30 22 v22 M28 22 v22 M48 20 v22" stroke="${dark}" stroke-width="10" stroke-linecap="round"/>
   <g class="anim-wag" style="animation-duration:3s"><path d="M-48 4 q-34 0 -44 -18" stroke="${skin}" stroke-width="12" fill="none" stroke-linecap="round"/></g>
   <g class="anim-breath"><ellipse cx="0" cy="2" rx="52" ry="26" fill="${skin}"/><ellipse cx="4" cy="12" rx="36" ry="15" fill="${belly}" opacity=".8"/></g>
   <path d="M30 -6 q22 -30 30 -52" stroke="${skin}" stroke-width="13" fill="none" stroke-linecap="round"/>
   <g transform="translate(62,-56)">
     <ellipse cx="0" cy="0" rx="13" ry="9" fill="${skin}"/>
     <path d="M-12 -2 q-4 -6 2 -8" stroke="${skin}" stroke-width="5" fill="none" stroke-linecap="round"/>
     ${eyeP(-4,-3,2.4,expr)}
     <ellipse cx="-11" cy="3" rx="1.6" ry="1.2" fill="#5d7d43"/>
     ${mouthP('dino',-8,4,expr,3.4)}
   </g>
   <path d="M-40 -14 q10 -8 22 -2 M-10 -20 q12 -6 24 0" stroke="${dark}" stroke-width="3" fill="none" opacity=".6"/></g>`;
}
/* ---- هيكل ديناصور (museum skeleton — bones only, no face) ---- */
function dinoSkeletonA9(x,y,s,o){
  o=o||{}; const bone='#b59a6a', dark='#8a7a55';
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M-70 30 v44 M-40 32 v44 M34 32 v44 M62 30 v44" stroke="${bone}" stroke-width="6" stroke-linecap="round"/>
   <path d="M-78 -6 q-26 -2 -34 -20" stroke="${bone}" stroke-width="7" fill="none" stroke-linecap="round"/>
   <path d="M-78 -6 q40 -16 84 -8 q30 4 44 -10" stroke="${bone}" stroke-width="7" fill="none" stroke-linecap="round"/>
   <path d="M-30 -4 v-14 M-10 -6 v-16 M10 -6 v-16 M30 -6 v-14 M50 -8 v-12" stroke="${bone}" stroke-width="4" stroke-linecap="round"/>
   <path d="M-80 -26 q-8 -10 2 -14 q8 2 6 10" stroke="${bone}" stroke-width="5" fill="none" stroke-linecap="round"/>
   <circle cx="-84" cy="-30" r="7" fill="${bone}"/><circle cx="-87" cy="-32" r="2" fill="${dark}"/>
   <path d="M44 -16 q20 -22 30 -40" stroke="${bone}" stroke-width="6" fill="none" stroke-linecap="round"/>
   <circle cx="76" cy="-58" r="9" fill="${bone}"/><circle cx="79" cy="-60" r="2" fill="${dark}"/>
   <path d="M-70 20 h140" stroke="${dark}" stroke-width="2.4" stroke-dasharray="5 4"/></g>`;
}
/* ---- الدب الصغير: realistic small brown bear, side profile + turned head ----
   Four sturdy legs, round ears, short muzzle. o.mama = bigger + blue scarf. */
function bearA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'bear', flip=o.flip?-1:1;
  const fur=o.mama?'#6e4a2a':'#8a5a24', furD='#5b3a1a', cream='#e8cfa8';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-24 22 v20 M-10 24 v20 M16 24 v20 M28 22 v20" stroke="${furD}" stroke-width="9" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="4" rx="40" ry="24" fill="${fur}"/><ellipse cx="6" cy="12" rx="24" ry="14" fill="${cream}" opacity=".85"/></g>
   <g class="anim-wag" style="animation-duration:2.6s"><circle cx="40" cy="-2" r="7" fill="${cream}"/></g>
   <g transform="translate(-34,-14)">
     <circle cx="-12" cy="-20" r="8" fill="${fur}"/><circle cx="-12" cy="-20" r="4" fill="${cream}"/>
     <circle cx="12" cy="-20" r="8" fill="${fur}"/><circle cx="12" cy="-20" r="4" fill="${cream}"/>
     <circle cx="0" cy="0" r="21" fill="${fur}"/>
     <ellipse cx="0" cy="8" rx="11" ry="8" fill="${cream}"/>
     <ellipse cx="0" cy="5" rx="4.6" ry="3.4" fill="#4a3226"/>
     ${eyeP(-9,-6,3.6,expr)} ${eyeP(9,-6,3.6,expr,.5)}
     ${browsP(0,-14,9,expr,'#5b3a1a')}
     ${mouthP(who,0,13,expr,5.4)}
   </g>
   ${o.mama?`<path d="M-14 -32 q14 -8 28 0 l-2 10 q-12 -6 -24 0Z" fill="#4f7ec9"/>`:''}</g>`;
}
/* ---- الكلب الصغير: tan dog, floppy ears, wagging tail ---- */
function dogA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'dog', flip=o.flip?-1:1;
  const fur='#d9a05f', furD='#b57e3e', cream='#f3e2b8';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <g class="anim-wag" style="animation-duration:1.6s"><path d="M30 4 q18 -4 20 -20" stroke="${furD}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
   <path d="M-20 18 v18 M-6 20 v18 M14 20 v18 M26 18 v18" stroke="${furD}" stroke-width="6.4" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="4" rx="34" ry="18" fill="${fur}"/><ellipse cx="4" cy="12" rx="20" ry="10" fill="${cream}" opacity=".85"/></g>
   <g transform="translate(-30,-10)">
     <path d="M-12 -8 q-8 2 -8 14 q6 2 8 -6Z" fill="${furD}"/>
     <circle cx="0" cy="0" r="15" fill="${fur}"/>
     <path d="M-8 4 q-4 8 2 11 q6 3 12 -1 l1 -8 q-8 -3 -15 -2Z" fill="${cream}"/>
     <ellipse cx="9" cy="4" rx="3" ry="2.4" fill="#4a3226"/>
     ${eyeP(-5,-4,2.8,expr)} ${eyeP(6,-4,2.8,expr,.5)}
     ${mouthP(who,0,11,expr,4.6)}
   </g></g>`;
}
/* ---- البطة: yellow duckling, side profile, orange beak ---- */
function duckA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'duck', flip=o.flip?-1:1;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-6 14 l-2 6 M6 14 l2 6" stroke="#e2701d" stroke-width="3.4" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="2" rx="22" ry="15" fill="#ffd94d"/></g>
   <g class="anim-flap" style="animation-duration:2.4s"><path d="M-4 0 q-14 -2 -16 -12 q12 -4 18 6Z" fill="#f2c63c"/></g>
   <g transform="translate(-18,-10)">
     <circle cx="0" cy="0" r="12" fill="#ffd94d"/>
     <path d="M-2 -11 q3 -4 6 -1 q-2 3 -6 1Z" fill="#f2c63c"/>
     ${eyeP(-3,-2,2.4,expr)}
     <path d="M-11 0 l-8 2.6 8 3Z" fill="#e2701d"/>
     ${mouthP(who,-8,5,expr,3.4)}
   </g></g>`;
}
/* ---- سمكة النور: silver glowing fish ---- */
function lightFishA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'fish', flip=o.flip?-1:1;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <circle class="anim-glow" cx="0" cy="0" r="26" fill="#bde6ff" opacity=".45"/>
   <g class="anim-tail" style="animation-duration:1.6s"><path d="M14 0 l14 -9 q2 9 0 18Z" fill="#7ec3ee"/></g>
   <ellipse class="anim-breath" cx="0" cy="0" rx="17" ry="11.5" fill="#dfeef7" stroke="#8fcbe8" stroke-width="1.6"/>
   <path d="M-2 -10.6 q5 -6 10 -1 q-5 3 -10 1Z" fill="#7ec3ee"/>
   ${eyeP(-8,-2.4,2.5,expr)}
   ${mouthP(who,-14.6,2.4,expr,3)}
   <path d="M4 -6 q4 6 0 12" stroke="#8fcbe8" stroke-width="2.2" fill="none"/>
   <circle class="anim-spark" cx="6" cy="-6" r="2" fill="#fff"/></g>`;
}
/* ---- الحوت الكبير الهادي: gentle blue whale, singing ---- */
function whaleA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'whale', flip=o.flip?-1:1;
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <g class="anim-bob" style="animation-duration:3.4s">
   <path d="M-70 -6 q70 -30 140 0 q-10 22 -70 24 q-60 -2 -70 -24Z" fill="#5b8fc9"/>
   <path d="M-70 -6 q70 12 140 0 q-10 22 -70 24 q-60 -2 -70 -24Z" fill="#bde6ff" opacity=".9"/>
   <g class="anim-tail" style="animation-duration:2.4s"><path d="M68 -4 q22 -16 26 2 q-14 2 -20 10 q-8 -4 -6 -12Z" fill="#4a7fb5"/></g>
   <path d="M-30 -26 q-6 -12 2 -18 q6 8 2 16Z" fill="#4a7fb5"/>
   <path d="M-58 -14 q-10 -8 -6 -16" stroke="#4a7fb5" stroke-width="5" fill="none" stroke-linecap="round"/>
   <circle class="anim-bub" cx="-40" cy="-34" r="3.4" fill="#bde6ff"/><circle class="anim-bub" style="animation-delay:1s" cx="-30" cy="-42" r="2.6" fill="#bde6ff"/>
   ${eyeP(-48,-8,3,expr)}
   ${mouthP(who,-62,2,expr,4)}
   <path d="M-20 -14 q10 4 20 0 M10 -14 q10 4 20 0" stroke="#4a7fb5" stroke-width="2.4" fill="none"/>
   ${o.sing?`<g font-family="inherit" font-size="15" fill="#bde6ff" font-weight="bold"><text x="-90" y="-30">♪</text><text x="80" y="-34">♪</text></g>`:''}
   </g></g>`;
}
/* ---- الفانوس الصغير: brass lantern with a little face in the glass ---- */
function lanternA9(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', who=o.who||'lantern', lit=o.lit!==false;
  const glow=lit?'#ffd34d':'#d9cfbc';
  return `<g transform="translate(${x},${y}) scale(${s})">
   ${lit?`<circle class="anim-glow" cx="0" cy="0" r="44" fill="#ffd34d" opacity=".3"/>`:''}
   <path d="M-8 -40 q8 -10 16 0" stroke="#8a6a2a" stroke-width="3.4" fill="none" stroke-linecap="round"/>
   <rect x="-14" y="-40" width="28" height="9" rx="3" fill="#b59a3a"/>
   <path d="M-20 -31 L20 -31 L24 34 L-24 34Z" fill="#c9a227" opacity=".92"/>
   <rect x="-15" y="-24" width="30" height="50" rx="4" fill="${lit?'#ffedb0':'#e8e2d0'}"/>
   <path d="M0 -24 v50 M-15 1 h30" stroke="#8a6a2a" stroke-width="2.4"/>
   ${eyeP(-6,4,2.8,expr)} ${eyeP(6,4,2.8,expr,.5)}
   <circle cx="-10.4" cy="10" r="2.2" fill="#f5a3ba" opacity=".6"/><circle cx="10.4" cy="10" r="2.2" fill="#f5a3ba" opacity=".6"/>
   ${mouthP(who,0,12,expr,4.4)}
   <path d="M-24 34 h48" stroke="#8a6a2a" stroke-width="4" stroke-linecap="round"/>
   <path d="M-16 38 h-6 M16 38 h6" stroke="#8a6a2a" stroke-width="4" stroke-linecap="round"/>
   ${lit?`<circle class="anim-spark" cx="-26" cy="-16" r="2.2" fill="#ffd34d"/><circle class="anim-spark" cx="28" cy="10" r="2" fill="#ffd34d" style="animation-delay:.8s"/>`:''}</g>`;
}
/* ---- البيضة: white egg, crack stages 0/1/2 ---- */
function eggA9(x,y,s,o){
  o=o||{}; const crack=o.crack||0;
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M0 -26 C 12 -8 20 6 20 16 a20 18 0 1 1 -40 0 C -20 6 -12 -8 0 -26Z" fill="#fdf6e3" stroke="#e0d3ae" stroke-width="2"/>
   ${crack>=1?`<path d="M-12 -2 l6 -6 l6 7 l6 -7 l5 6" stroke="#b59a6a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`:''}
   ${crack>=2?`<path d="M-10 -4 q10 -8 20 0 q-4 10 -10 10 q-6 0 -10 -10Z" fill="#5b3a1a"/><path d="M-3 -8 l-4 5 8 1Z" fill="#e2701d"/>`:''}</g>`;
}
/* ---- كورة الأرض: day half / night half, rot turns the day side ---- */
function earthBallA9(x,y,r,o){
  o=o||{}; const rot=o.rot||0;
  return `<g transform="translate(${x},${y})">
   <circle r="${r}" fill="#2f6fb5"/>
   <g transform="rotate(${rot})">
   <path d="M0 ${-r} A${r} ${r} 0 0 1 0 ${r} Z" fill="#ffd98a" opacity=".92"/>
   <path d="M0 ${-r} A${r} ${r} 0 0 1 0 ${r} Z" fill="none" stroke="#f5a623" stroke-width="2.5"/>
   <circle cx="${r*.42}" cy="${-r*.3}" r="4" fill="#fff7dd"/><circle cx="${r*.5}" cy="${r*.25}" r="3" fill="#fff7dd"/>
   <path d="M${-r*.55} ${-r*.2} q8 -6 16 0 M${-r*.5} ${r*.35} q7 -5 14 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
   </g>
   <circle cx="0" cy="0" r="${r}" fill="none" stroke="#1d4e79" stroke-width="3"/>
   <ellipse cx="0" cy="${r*.28}" rx="${r*.7}" ry="${r*.16}" fill="#58b368" opacity=".85"/></g>`;
}
/* ---- الكشاف: flashlight + light cone ---- */
function flashlightA9(x,y,s,o){
  o=o||{}; const ang=o.ang||0;
  return `<g transform="translate(${x},${y}) rotate(${ang}) scale(${s})">
   <polygon points="26,-8 150,-34 150,34 26,8" fill="#ffedb0" opacity=".45"/>
   <polygon points="26,-8 150,-34 150,34 26,8" fill="none" stroke="#ffd34d" stroke-width="1.6" opacity=".5"/>
   <rect x="-34" y="-11" width="62" height="22" rx="10" fill="#5b6672"/>
   <rect x="18" y="-14" width="16" height="28" rx="4" fill="#ffd34d"/>
   <circle cx="36" cy="0" r="7" fill="#fff7dd"/>
   <rect x="-26" y="-5" width="18" height="10" rx="4" fill="#c0392b"/></g>`;
}
/* ---- سفينة «حلم»: little wooden dream boat, crescent sail ---- */
function boatA9(x,y,s,o){
  o=o||{}; const sail=o.sail||'#fff7dd';
  return `<g transform="translate(${x},${y}) scale(${s})"><g class="anim-bob" style="animation-duration:3s">
   <path d="M0 -78 v78" stroke="#8a5a24" stroke-width="4" stroke-linecap="round"/>
   <path d="M2 -76 q44 20 40 72 q-22 4 -40 -6Z" fill="${sail}" stroke="#d9c8a8" stroke-width="2"/>
   <path d="M-2 -70 q-30 16 -26 60 q14 4 26 -2Z" fill="${sail}" stroke="#d9c8a8" stroke-width="2" opacity=".92"/>
   <path d="M-14 -76 a15 15 0 1 0 8 26 a12 12 0 1 1 -8 -26Z" fill="#ffe9a8"/>
   <path d="M-34 0 q34 10 68 0 l-6 14 q-28 8 -56 0Z" fill="#a5712e" stroke="#7c4a1e" stroke-width="2.5"/>
   <path d="M-34 0 q34 10 68 0" stroke="#7c4a1e" stroke-width="3" fill="none"/>
   <circle cx="-20" cy="8" r="2.6" fill="#ffd34d"/><circle cx="14" cy="9" r="2.6" fill="#ffd34d"/></g></g>`;
}
/* ---- small room/bed/shop/museum helpers (A9-local, no cross-file deps) ---- */
function nightStarsA9(){
  return sparks([[40,40,2.6],[90,26,2],[150,50,2.8],[210,30,2.2],[280,44,2.6],[340,30,2],[60,90,2],[120,70,2.4],[250,80,2],[320,90,2.2],[180,90,2],[370,70,2.4]])
   + star5(200,52,7,'#ffe9a8') + star5(90,120,5,'#fff',.7) + star5(310,130,5,'#fff',1.3);
}
function roomA9(wall,floor,night){
  return `<rect width="400" height="300" fill="${wall}"/><rect y="238" width="400" height="62" fill="${floor}"/>`
   + `<rect x="24" y="36" width="86" height="100" rx="8" fill="${night?'#1d2b38':'#aee3ff'}" stroke="#8a5a24" stroke-width="5"/><path d="M30 42 h74 M67 36 v100" stroke="#8a5a24" stroke-width="3"/>`
   + (night?`<circle cx="48" cy="62" r="4" fill="#ffe9a8"/><circle cx="88" cy="56" r="3" fill="#fff"/><circle cx="70" cy="84" r="3.4" fill="#ffe9a8"/>`:`<circle cx="52" cy="66" r="12" fill="#ffcf4d"/><circle cx="88" cy="92" r="3" fill="#fff"/>`);
}
function bedA9(x,y,s,blanket){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <rect x="-70" y="-34" width="14" height="52" rx="5" fill="#8a5a24"/>
   <rect x="-70" y="-18" width="140" height="34" rx="7" fill="#a5712e"/>
   <rect x="-56" y="-26" width="34" height="16" rx="7" fill="#fff"/>
   <path d="M-22 -18 h92 v34 h-92Z" fill="${blanket||'#7fb2e8'}"/>
   <path d="M-22 -18 h92" stroke="#5b8fc9" stroke-width="3"/></g>`;
}
function blanketA9(x,y,s,color){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <rect x="-34" y="-20" width="68" height="40" rx="8" fill="${color||'#7fb2e8'}" stroke="#5b8fc9" stroke-width="2"/>
   <path d="M-34 -8 h68 M-34 6 h68" stroke="#fff" stroke-width="3" opacity=".7"/>
   <circle cx="-24" cy="-12" r="3" fill="#ffd34d"/><circle cx="12" cy="-12" r="3" fill="#ef7d9b"/></g>`;
}
function shopA9(x,y,s){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <rect x="-110" y="-90" width="220" height="94" rx="6" fill="#e8cfa8" stroke="#c9a86a" stroke-width="2.5"/>
   <path d="M-120 -88 L0 -122 L120 -88Z" fill="#c96f5a"/>
   <path d="M-110 -88 h220" stroke="#8a5a24" stroke-width="4"/>
   <rect x="-20" y="-30" width="40" height="34" rx="4" fill="#8a5a24"/>
   <circle cx="12" cy="-12" r="3.4" fill="#ffd34d"/>
   <rect x="-88" y="-66" width="34" height="26" rx="3" fill="#ffd34d" opacity=".8"/>
   <rect x="54" y="-66" width="34" height="26" rx="3" fill="#7ec3ee" opacity=".8"/>
   <g font-family="inherit" font-size="14" fill="#7a4a1b" font-weight="bold" text-anchor="middle"><text x="0" y="-96">دكان</text></g></g>`;
}
function museumA9(){
  return `<rect width="400" height="300" fill="#f7ecd2"/><rect y="238" width="400" height="62" fill="#d9b98a"/>`
   + `<rect x="30" y="30" width="26" height="208" fill="#e8dcc0" stroke="#c9a86a" stroke-width="2"/><rect x="344" y="30" width="26" height="208" fill="#e8dcc0" stroke="#c9a86a" stroke-width="2"/>`
   + `<rect x="120" y="40" width="160" height="10" rx="4" fill="#caa25e"/><rect x="150" y="60" width="100" height="56" rx="6" fill="#fff" stroke="#caa25e" stroke-width="2.5"/>`
   + `<g font-family="inherit" font-size="14" fill="#7a4a1b" font-weight="bold" text-anchor="middle"><text x="200" y="84">متحف التاريخ</text><text x="200" y="104">الطبيعي</text></g>`;
}
function pyramidA9(x,y,s){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M-52 0 L0 -78 L52 0Z" fill="#e8c98a" stroke="#c9a86a" stroke-width="2.5"/>
   <path d="M-52 0 L0 -78 L52 0" fill="none" stroke="#c9a86a" stroke-width="2.5"/>
   <path d="M-14 -56 L0 -78 L14 -56Z" fill="#ffd34d" opacity=".85"/>
   <path d="M-26 -26 h52 M-14 -52 h28" stroke="#c9a86a" stroke-width="2"/></g>`;
}
function templeA9(x,y,s){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <rect x="-72" y="-70" width="144" height="14" rx="3" fill="#d9bd7f" stroke="#c9a86a" stroke-width="2"/>
   <rect x="-64" y="-56" width="12" height="56" fill="#e8c98a" stroke="#c9a86a" stroke-width="2"/>
   <rect x="-24" y="-56" width="12" height="56" fill="#e8c98a" stroke="#c9a86a" stroke-width="2"/>
   <rect x="12" y="-56" width="12" height="56" fill="#e8c98a" stroke="#c9a86a" stroke-width="2"/>
   <rect x="52" y="-56" width="12" height="56" fill="#e8c98a" stroke="#c9a86a" stroke-width="2"/>
   <rect x="-72" y="0" width="144" height="8" fill="#d9bd7f"/>
   <path d="M-58 -70 q10 -10 20 0 M-6 -70 q10 -10 20 0 M40 -70 q10 -10 20 0" stroke="#c9a86a" stroke-width="2.4" fill="none"/></g>`;
}
function papyrusScrollA9(x,y,s){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <rect x="-52" y="-26" width="104" height="52" rx="4" fill="#f3e2b8" stroke="#c9a86a" stroke-width="2.5"/>
   <path d="M-44 -14 q8 -8 16 0 M-20 -16 q6 -6 12 0 M4 -14 q8 -8 16 0" stroke="#8a6a2a" stroke-width="2.2" fill="none"/>
   <path d="M-44 4 h88 M-44 12 h64" stroke="#8a6a2a" stroke-width="2"/>
   <circle cx="36" cy="-12" r="5" fill="#58b368"/><path d="M-52 -26 v52 M52 -26 v52" stroke="#a5712e" stroke-width="5"/></g>`;
}
function hieroTabletA9(x,y,s){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <rect x="-46" y="-58" width="92" height="116" rx="6" fill="#d9c8a8" stroke="#b59a6a" stroke-width="2.5"/>
   <circle cx="-24" cy="-36" r="9" fill="#8a6a2a"/><path d="M-24 -45 v18" stroke="#8a6a2a" stroke-width="2.4"/>
   <path d="M12 -44 q10 -8 20 2 q-8 10 -20 -2Z" fill="#8a6a2a"/>
   <path d="M-34 -8 q10 -12 20 0 q-10 12 -20 0Z M-6 -8 l10 -10 10 10 -10 10Z" fill="#8a6a2a"/>
   <path d="M-34 22 q8 -10 16 0 q-8 10 -16 0Z M2 14 l14 8 -14 8Z" fill="#8a6a2a"/>
   <path d="M-34 44 h68" stroke="#8a6a2a" stroke-width="2.4"/></g>`;
}
function reedPenA9(x,y,s){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M-40 -14 L40 -4" stroke="#c9a86a" stroke-width="5" stroke-linecap="round"/>
   <path d="M40 -4 l-12 -3 12 -3Z" fill="#8a5a24"/>
   <ellipse cx="-30" cy="14" rx="14" ry="9" fill="#3a3226"/><ellipse cx="-30" cy="11" rx="10" ry="5" fill="#1d2b38"/>
   <path d="M-30 2 q6 -8 12 -6" stroke="#3a3226" stroke-width="3" fill="none"/></g>`;
}
function sunDialA9(x,y,s){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <ellipse cx="0" cy="8" rx="40" ry="12" fill="#e8cfa8" stroke="#c9a86a" stroke-width="2.5"/>
   <circle cx="0" cy="4" r="26" fill="#f7ecd2" stroke="#8a6a2a" stroke-width="2.5"/>
   <path d="M0 4 L22 -14" stroke="#8a6a2a" stroke-width="4" stroke-linecap="round"/>
   <path d="M-18 -8 l4 4 M18 -8 l-4 4 M0 -18 v4" stroke="#8a6a2a" stroke-width="2.4"/>
   <circle cx="0" cy="4" r="3" fill="#8a6a2a"/></g>`;
}
function woodLockA9(x,y,s){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <rect x="-26" y="-30" width="52" height="56" rx="6" fill="#a5712e" stroke="#7c4a1e" stroke-width="2.5"/>
   <rect x="-26" y="-30" width="52" height="14" rx="6" fill="#c98a3a"/>
   <circle cx="0" cy="6" r="8" fill="#5b3a1a"/><rect x="-3" y="6" width="6" height="16" fill="#5b3a1a"/>
   <path d="M34 -10 v26" stroke="#8a5a24" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="18" r="7" fill="none" stroke="#8a5a24" stroke-width="4"/></g>`;
}
function plowA9(x,y,s){
  return `<g transform="translate(${x},${y}) scale(${s})">
   <path d="M-46 -6 q20 -8 40 0 l-6 12 q-16 4 -30 -2Z" fill="#a5712e" stroke="#7c4a1e" stroke-width="2.5"/>
   <path d="M-46 -6 L-58 16" stroke="#8a5a24" stroke-width="6" stroke-linecap="round"/>
   <path d="M-6 -6 L30 -22" stroke="#8a5a24" stroke-width="5" stroke-linecap="round"/>
   <path d="M-40 10 q20 6 40 0" stroke="#7c4a1e" stroke-width="3" fill="none"/></g>`;
}

const ART90_A9={
/* ---------- ليه الشمس بتغيب؟ (ws_) ---------- */
ws_cover(){ return scene(sun(330,52,30)+cloud(80,44,.8)+`<path d="M0 220 Q100 196 200 208 T400 204 V300 H0Z" fill="#ff9a5a"/><path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#e2701d"/>`+kid(130,206,.95,{who:'salma',expr:'surprise'})+dadA9(260,196,1,{expr:'happy'})+bird(200,80,1), '#ffd98a', '#ff9a5a', 'ws_cover'); },
ws_window(){ return scene(roomA9('#f7e3b0','#d9b98a',false)+`<circle cx="52" cy="66" r="12" fill="#ffcf4d"/>`+kid(150,206,1,{who:'salma'})+`<path d="M150 150 q-6 -12 -2 -20" stroke="#ffd34d" stroke-width="3" fill="none"/>`+dadA9(280,196,1), '#ffe3a1', '#fdf3d3', 'ws_window'); },
ws_flashlight(){ return scene(roomA9('#5b4a68','#3a2f26',true)+flashlightA9(150,150,1,{ang:-8})+earthBallA9(270,180,34,{})+kid(120,206,.9,{who:'salma',expr:'surprise'})+dadA9(320,196,.95), '#3a2f4a', '#5b4a68', 'ws_flashlight'); },
ws_ball(){ return scene(roomA9('#5b4a68','#3a2f26',true)+flashlightA9(120,150,1,{ang:-6})+earthBallA9(240,180,40,{})+kid(180,206,.9,{who:'salma'})+dadA9(320,196,.95), '#3a2f4a', '#5b4a68', 'ws_ball'); },
ws_daynight(){ return scene(roomA9('#5b4a68','#3a2f26',true)+flashlightA9(120,150,1,{ang:-6})+earthBallA9(240,180,40,{})+`<g font-family="inherit" font-size="14" fill="#ffe9a8" font-weight="bold" text-anchor="middle"><text x="212" y="110">نهار</text><text x="272" y="110">ليل</text></g>`+kid(180,206,.9,{who:'salma',expr:'surprise'})+dadA9(320,196,.95), '#3a2f4a', '#5b4a68', 'ws_daynight'); },
ws_spin(){ return scene(roomA9('#5b4a68','#3a2f26',true)+flashlightA9(120,150,1,{ang:-6})+earthBallA9(240,180,40,{rot:0})+`<path d="M240 120 q26 -10 40 6" stroke="#ffd34d" stroke-width="3" fill="none" stroke-linecap="round"/>`+kid(180,206,.9,{who:'salma'})+dadA9(320,196,.95), '#3a2f4a', '#5b4a68', 'ws_spin'); },
ws_spin2(){ return scene(roomA9('#5b4a68','#3a2f26',true)+flashlightA9(120,150,1,{ang:-6})+earthBallA9(240,180,40,{rot:180})+`<path d="M240 120 q26 -10 40 6 M280 132 l-8 -2 2 8" stroke="#ffd34d" stroke-width="3" fill="none" stroke-linecap="round"/>`+kid(180,206,.9,{who:'salma',expr:'surprise'})+dadA9(320,196,.95), '#3a2f4a', '#5b4a68', 'ws_spin2'); },
ws_question(){ return scene(sun(330,52,28)+cloud(80,44,.7)+`<path d="M0 220 Q100 196 200 208 T400 204 V300 H0Z" fill="#ff9a5a"/><path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#e2701d"/>`+earthBallA9(200,150,30,{rot:90})+kid(120,206,.9,{who:'salma',expr:'surprise'})+dadA9(290,196,1,{expr:'laugh'}), '#ffd98a', '#ff9a5a', 'ws_question'); },
ws_wonder(){ return scene(sun(200,110,32)+cloud(90,46,.7)+cloud(320,40,.6)+hills('#e8d9a0','#d9bd7f')+kid(140,206,1,{who:'salma',expr:'laugh'})+dadA9(260,196,1,{expr:'laugh'})+`<path d="M200 130 q-8 -14 -2 -26" stroke="#ffd34d" stroke-width="3" fill="none"/>`+bird(300,80,1), '#ffd98a', '#fff3d6', 'ws_wonder'); },
ws_end(){ return scene(sun(200,120,36)+cloud(90,50,.7)+`<path d="M0 220 Q100 196 200 208 T400 204 V300 H0Z" fill="#ff9a5a"/><path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#e2701d"/>`+kid(140,210,1,{who:'salma',expr:'laugh'})+dadA9(260,200,1,{expr:'laugh'})+sparks([[120,100,2.6],[300,90,2.2,'#fff',.8]])+`<path class="anim-heart" d="M200 130 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffd98a', '#ff9a5a', 'ws_end'); },
/* ---------- من البيضة للكتكوت (ec_) ---------- */
ec_cover(){ return scene(sun(52,44,26)+cloud(300,40,.75)+hills('#cde6a5','#a9d18a')+hen(130,196,1.05)+chick(260,226,.9)+chick(300,232,.8,{delay:.6})+nestB(200,246,1)+butterfly(320,100,'#ef7d9b',.9), '#aee3ff', '#fdf3d3', 'ec_cover'); },
ec_nest(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+nestB(200,240,1.2)+eggA9(200,214,1.1,{})+hen(120,196,1,{expr:'happy'})+sparks([[90,120,2.4],[320,110,2.2,'#fff',.8]]), '#aee3ff', '#fdf3d3', 'ec_nest'); },
ec_wait(){ return scene(sun(340,50,26)+cloud(90,42,.6)+hills('#cde6a5','#a9d18a')+nestB(200,240,1.2)+eggA9(200,214,1.1,{})+hen(120,196,1,{expr:'happy'})+musicNote(90,120,1)+musicNote(320,110,1)+`<g font-size="15" fill="#7a4a1b" font-weight="bold"><text x="150" y="90">كاك كاك كاك</text></g>`, '#ffe0ae', '#fff3d6', 'ec_wait'); },
ec_warm(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+nestB(200,240,1.2)+eggA9(200,214,1.1,{})+hen(130,196,1,{expr:'happy',cover:true})+`<circle class="anim-glow" cx="200" cy="210" r="34" fill="#ffd34d" opacity=".25"/>`, '#aee3ff', '#fdf3d3', 'ec_warm'); },
ec_crack(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+nestB(200,240,1.2)+eggA9(200,214,1.15,{crack:1})+hen(120,196,1,{expr:'surprise'})+`<g font-size="16" fill="#7a4a1b" font-weight="bold"><text x="230" y="150">طق طق!</text></g>`, '#aee3ff', '#fdf3d3', 'ec_crack'); },
ec_cracked(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+nestB(200,240,1.2)+eggA9(200,214,1.15,{crack:2})+hen(120,196,1,{expr:'surprise'})+chick(230,222,.7,{peck:true})+`<g font-size="16" fill="#7a4a1b" font-weight="bold"><text x="230" y="150">طق طق طق!</text></g>`, '#aee3ff', '#fdf3d3', 'ec_cracked'); },
ec_hatch(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+nestB(200,246,1.1)+eggA9(180,224,1,{crack:2})+chick(250,220,1,{expr:'surprise'})+hen(110,196,1,{expr:'laugh'})+sparks([[90,120,2.6],[320,110,2.2,'#fff',.8]]), '#aee3ff', '#fdf3d3', 'ec_hatch'); },
ec_chick(){ return scene(sun(52,44,26)+cloud(300,40,.75)+hills('#cde6a5','#a9d18a')+chick(150,220,1.1,{expr:'laugh'})+chick(210,230,1,{delay:.5})+hen(300,196,1,{expr:'laugh'})+butterfly(120,100,'#7ec3ee',.9)+`<g font-size="15" fill="#7a4a1b" font-weight="bold"><text x="140" y="150">بيو بيو بيو!</text></g>`, '#aee3ff', '#fdf3d3', 'ec_chick'); },
ec_hug(){ return scene(sun(200,110,32)+cloud(90,46,.7)+hills('#cde6a5','#a9d18a')+hen(180,200,1.1,{expr:'happy',cover:true})+chick(210,226,.85)+`<path class="anim-heart" d="M200 130 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffd98a', '#fff3d6', 'ec_hug'); },
/* ---------- الديناصورات القدام (dn_) ---------- */
dn_cover(){ return scene(museumA9()+dinoSkeletonA9(200,180,1.05,{})+kid(110,214,.85,{who:'zain',expr:'surprise'})+kid(300,214,.85,{who:'salma',expr:'surprise'})+guideA9(200,214,.9), '#f7ecd2', '#fdf3d3', 'dn_cover'); },
dn_museum(){ return scene(museumA9()+dinoSkeletonA9(210,176,1.15,{})+kid(110,214,.85,{who:'zain',expr:'surprise'})+kid(310,214,.85,{who:'salma'})+`<g font-size="16" fill="#7a4a1b" font-weight="bold"><text x="150" y="140">واو!</text></g>`, '#f7ecd2', '#fdf3d3', 'dn_museum'); },
dn_when(){ return scene(museumA9()+dinoSkeletonA9(210,176,1)+guideA9(110,206,1)+kid(300,214,.85,{who:'salma',expr:'surprise'})+`<g transform="translate(330 90)"><circle cx="0" cy="0" r="18" fill="#7ec3ee" stroke="#4a7fb5" stroke-width="2"/><path d="M-8 -4 l4 8 8 -6" stroke="#fff" stroke-width="2.4" fill="none"/></g>`, '#f7ecd2', '#fdf3d3', 'dn_when'); },
dn_sizes(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+dinoA9(150,196,1.15,{kind:'longneck'})+dinoA9(320,226,.8,{kind:'small',color:'#c96f5a',dark:'#a85a20'})+guideA9(240,206,.9)+kid(90,214,.8,{who:'zain',expr:'surprise'}), '#aee3ff', '#fdf3d3', 'dn_sizes'); },
dn_food(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+bigTree(80,150,.8)+dinoA9(170,196,1.1,{kind:'longneck'})+`<g transform="translate(320 232)"><ellipse cx="0" cy="0" rx="16" ry="7" fill="#f3ead2"/><circle cx="-8" cy="-6" r="4" fill="#f3ead2"/><circle cx="8" cy="-6" r="4" fill="#f3ead2"/></g>`+guideA9(260,206,.9)+kid(340,214,.8,{who:'salma',expr:'surprise'}), '#aee3ff', '#fdf3d3', 'dn_food'); },
dn_fossils(){ return scene(museumA9()+`<g transform="translate(200 190)"><path d="M-70 20 L70 20 L60 -20 L-60 -20Z" fill="#b09a7d" stroke="#8a7a68" stroke-width="2.5"/><path d="M-40 8 q10 -12 20 0 q-10 8 -20 0Z M10 6 q10 -10 20 0 q-10 8 -20 0Z" fill="#8a7a68"/></g>`+guideA9(110,206,1)+kid(300,214,.85,{who:'zain',expr:'surprise'})+kid(340,216,.8,{who:'salma'}), '#f7ecd2', '#fdf3d3', 'dn_fossils'); },
dn_egg(){ return scene(museumA9()+`<g transform="translate(200 200)"><ellipse cx="0" cy="0" rx="34" ry="26" fill="#d9c8a8" stroke="#b59a6a" stroke-width="2.5"/><path d="M-20 -8 q10 -8 20 0 M-14 10 q8 -6 16 0" stroke="#b59a6a" stroke-width="2.4" fill="none"/></g>`+guideA9(110,206,1)+kid(290,214,.85,{who:'zain'})+kid(330,216,.8,{who:'salma',expr:'laugh'}), '#f7ecd2', '#fdf3d3', 'dn_egg'); },
dn_birds(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+dinoA9(130,216,.75,{kind:'small',color:'#7a9a5b'})+smallBird(280,140,1.1,'#e2701d')+smallBird(330,110,.9,'#3f8fbf',1)+guideA9(220,206,.9)+kid(90,214,.8,{who:'salma',expr:'surprise'}), '#aee3ff', '#fdf3d3', 'dn_birds'); },
dn_gone(){ return scene(moon(60,48,20)+nightStarsA9()+`<circle class="anim-glow" cx="330" cy="60" r="18" fill="#ffd34d" opacity=".5"/><path d="M330 60 q-20 14 -34 26" stroke="#ffd34d" stroke-width="3.4" fill="none" stroke-linecap="round"/>`+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#8a7a68"/>`+dinoA9(140,210,1,{kind:'longneck',color:'#8a8f98',dark:'#6e757d'})+guideA9(300,206,.9)+kid(250,214,.85,{who:'zain',expr:'sad'}), '#141a3a', '#2c3a6e', 'dn_gone'); },
dn_draw(){ return scene(museumA9()+kid(140,206,1,{who:'salma'})+`<g transform="translate(190 190)"><rect x="-26" y="-20" width="52" height="40" rx="4" fill="#fff" stroke="#caa25e" stroke-width="2.5"/><path d="M-14 8 q10 -14 22 -4 q4 8 -4 10 q-10 2 -18 -6Z" fill="#7a9a5b"/><path d="M-16 -2 q8 -10 14 -12" stroke="#7a9a5b" stroke-width="3" fill="none"/></g>`+kid(280,206,1,{who:'zain'})+guideA9(330,206,.9), '#f7ecd2', '#fdf3d3', 'dn_draw'); },
dn_end(){ return scene(sun(200,110,32)+cloud(90,46,.7)+hills('#cde6a5','#a9d18a')+dinoSkeletonA9(200,180,.8,{})+kid(110,214,.9,{who:'zain',expr:'laugh'})+kid(300,214,.9,{who:'salma',expr:'laugh'})+guideA9(200,214,.9,{expr:'laugh'}), '#ffd98a', '#fff3d6', 'dn_end'); },
/* ---------- اختراعات المصريين القدماء (ei_) ---------- */
ei_cover(){ return scene(sun(60,48,30)+cloud(310,42,.7)+pyramidA9(110,230,1.1)+pyramidA9(300,236,.8)+templeA9(200,180,.8)+grandpaA9(200,196,1)+kid(110,214,.85,{who:'zain',expr:'laugh'})+kid(290,214,.85,{who:'salma',expr:'laugh'}), '#ffd98a', '#fff3d6', 'ei_cover'); },
ei_grandpa(){ return scene(moon(330,48,22)+nightStarsA9()+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#c9a86a"/>`+grandpaA9(200,196,1.05)+kid(120,214,.9,{who:'zain'})+kid(290,214,.9,{who:'salma'})+`<circle class="anim-glow" cx="200" cy="120" r="30" fill="#ffd34d" opacity=".3"/>`, '#1d2b4a', '#3a4a6e', 'ei_grandpa'); },
ei_papyrus(){ return scene(sun(52,44,26)+cloud(300,40,.7)+`<path d="M0 200 Q100 186 200 198 T400 194 V300 H0Z" fill="#3f8fbf"/><path d="M0 232 Q100 220 200 230 T400 226 V300 H0Z" fill="#57b6e8"/>`+palm(40,180,.9)+palm(360,170,.8)+papyrusScrollA9(200,180,1.1)+grandpaA9(110,206,1)+kid(300,214,.85,{who:'salma',expr:'surprise'})+`<path d="M60 250 q14 -6 28 0 M280 256 q14 -6 28 0" stroke="#bde6ff" stroke-width="3.4" fill="none"/>`, '#aee3ff', '#bde6ff', 'ei_papyrus'); },
ei_hiero(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#e8d9a0','#d9bd7f')+hieroTabletA9(200,180,1.05)+grandpaA9(110,206,1)+kid(300,214,.85,{who:'zain',expr:'surprise'})+kid(340,216,.8,{who:'salma'}), '#ffe3a1', '#fdf3d3', 'ei_hiero'); },
ei_ink(){ return scene(sun(340,44,26)+cloud(90,42,.6)+hills('#e8d9a0','#d9bd7f')+reedPenA9(200,200,1.1)+papyrusScrollA9(200,240,.8)+grandpaA9(110,206,1)+kid(300,214,.85,{who:'salma'})+`<g transform="translate(260 150)"><rect x="-30" y="-14" width="60" height="28" rx="4" fill="#fff" stroke="#caa25e" stroke-width="2"/><path d="M-22 -6 h44 M-22 2 h36" stroke="#7a4a1b" stroke-width="2"/></g>`, '#ffe3a1', '#fdf3d3', 'ei_ink'); },
ei_calendar(){ return scene(sun(60,48,30)+cloud(310,42,.7)+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#3f8fbf"/><path d="M0 240 Q100 228 200 238 T400 234 V300 H0Z" fill="#57b6e8"/>`+sunDialA9(200,180,1.15)+palm(50,180,.9)+grandpaA9(110,206,1)+kid(300,214,.85,{who:'zain',expr:'surprise'})+`<g font-size="14" fill="#7a4a1b" font-weight="bold"><text x="170" y="110">365 يوم</text></g>`, '#aee3ff', '#bde6ff', 'ei_calendar'); },
ei_lock(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#cde6a5','#a9d18a')+woodLockA9(160,190,1.1)+plowA9(290,220,1)+grandpaA9(110,206,1)+kid(320,214,.85,{who:'salma',expr:'surprise'})+`<g fill="#f5cf6a"><circle cx="90" cy="250" r="3.4"/><circle cx="250" cy="262" r="3"/><circle cx="340" cy="252" r="3.2"/></g>`, '#aee3ff', '#fdf3d3', 'ei_lock'); },
ei_temple(){ return scene(sun(60,48,30)+cloud(310,42,.7)+pyramidA9(100,232,1.15)+pyramidA9(320,238,.85)+templeA9(210,190,.95)+grandpaA9(160,206,.95)+kid(280,214,.85,{who:'zain',expr:'surprise'})+kid(320,216,.8,{who:'salma'}), '#ffd98a', '#fff3d6', 'ei_temple'); },
ei_proud(){ return scene(sun(200,110,32)+cloud(90,46,.7)+pyramidA9(120,232,1)+pyramidA9(300,236,.8)+grandpaA9(200,196,1,{expr:'laugh'})+kid(130,214,.9,{who:'zain',expr:'laugh'})+kid(280,214,.9,{who:'salma',expr:'laugh'})+`<path class="anim-heart" d="M200 120 c-3 -6 -13 -6 -13 1 c0 6 7 9 13 13 c6 -4 13 -7 13 -13 c0 -7 -10 -7 -13 -1Z" fill="#ef7d9b"/>`, '#ffd98a', '#fff3d6', 'ei_proud'); },
ei_write(){ return scene(sun(52,44,26)+cloud(300,40,.7)+hills('#e8d9a0','#d9bd7f')+kid(150,206,1,{who:'zain'})+`<g transform="translate(210 190)"><rect x="-30" y="-20" width="60" height="40" rx="4" fill="#f3e2b8" stroke="#c9a86a" stroke-width="2.5"/><circle cx="-14" cy="-6" r="6" fill="#8a6a2a"/><path d="M4 -12 q8 -6 14 2 q-6 8 -14 -2Z" fill="#8a6a2a"/><path d="M-20 8 h40" stroke="#8a6a2a" stroke-width="2"/></g>`+grandpaA9(300,206,1,{expr:'laugh'})+hieroTabletA9(90,200,.7), '#ffe3a1', '#fdf3d3', 'ei_write'); },
ei_end(){ return scene(sun(200,120,36)+cloud(90,50,.7)+pyramidA9(110,232,1.1)+pyramidA9(300,236,.85)+templeA9(200,190,.8)+grandpaA9(160,206,.95,{expr:'laugh'})+kid(250,214,.9,{who:'zain',expr:'laugh'})+kid(300,214,.9,{who:'salma',expr:'laugh'})+sparks([[120,100,2.6],[320,90,2.2,'#fff',.8]]), '#ffd98a', '#ff9a5a', 'ei_end'); },
/* ---------- نجمة صغيرة بتدور على النوم (ss_) ---------- */
ss_cover(){ return scene(moonFaceA9(330,60,1.1,{})+nightStarsA9()+starA9(150,120,1.15,{})+starA9(90,180,.7,{color:'#fff'})+starA9(250,180,.7,{color:'#fff',delay:0})+cloudFaceA9(200,210,.9,{})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`, '#141a3a', '#2c3a6e', 'ss_cover'); },
ss_awake(){ return scene(moon(330,52,20)+nightStarsA9()+starA9(200,130,1.25,{expr:'happy'})+starA9(90,180,.7,{color:'#fff'})+starA9(310,180,.65,{color:'#fff'})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`, '#141a3a', '#2c3a6e', 'ss_awake'); },
ss_moon(){ return scene(nightStarsA9()+moonFaceA9(280,110,1.25,{})+starA9(120,140,1.1,{})+starA9(80,210,.6,{color:'#fff'})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`, '#141a3a', '#2c3a6e', 'ss_moon'); },
ss_cloud(){ return scene(moon(330,52,18)+nightStarsA9()+cloudFaceA9(260,120,1.15,{})+starA9(120,150,1.1,{expr:'happy'})+starA9(80,220,.6,{color:'#fff'})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`, '#141a3a', '#2c3a6e', 'ss_cloud'); },
ss_wind(){ return scene(moon(60,52,18)+nightStarsA9()+windA9(280,130,1.1,{})+starA9(120,150,1.05,{expr:'sleepy'})+cloudFaceA9(330,210,.8,{expr:'sleepy'})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`, '#141a3a', '#2c3a6e', 'ss_wind'); },
ss_close(){ return scene(moonFaceA9(330,60,1,{expr:'sleepy'})+nightStarsA9()+starA9(200,140,1.2,{expr:'sleepy'})+cloudFaceA9(90,200,.85,{expr:'sleepy'})+windA9(300,200,.8,{})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`, '#141a3a', '#2c3a6e', 'ss_close'); },
ss_watch(){ return scene(moonFaceA9(330,60,1,{expr:'sleepy'})+nightStarsA9()+starA9(200,140,1.1,{expr:'sleepy'})+cloudFaceA9(100,140,.9,{expr:'sleepy'})+windA9(300,200,.8,{})+starA9(80,220,.6,{color:'#fff',expr:'sleepy'})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`, '#141a3a', '#2c3a6e', 'ss_watch'); },
ss_sleep(){ return scene(moonFaceA9(200,90,1.15,{expr:'sleepy'})+nightStarsA9()+starA9(120,160,.9,{expr:'sleepy'})+starA9(290,160,.9,{expr:'sleepy',color:'#fff'})+cloudFaceA9(200,210,.9,{expr:'sleepy'})+`<g font-family="inherit" font-size="15" fill="#fff" font-weight="bold" text-anchor="middle"><text x="200" y="250">تصبحي على خير!</text></g>`, '#141a3a', '#2c3a6e', 'ss_sleep'); },
/* ---------- الأرنب النعسان وأصحابه (sr_) ---------- */
sr_cover(){ return scene(moon(330,48,22)+nightStarsA9()+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#3a4a6e"/>`+rabbit(150,216,1.05,{expr:'sleepy'})+memoCat(280,220,.95,{expr:'sleepy'})+dogA9(90,232,.8,{expr:'sleepy'})+duckA9(340,232,.8,{expr:'sleepy'}), '#1d2b4a', '#3a4a6e', 'sr_cover'); },
sr_yawn(){ return scene(moon(330,48,20)+nightStarsA9()+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#3a4a6e"/>`+rabbit(200,210,1.15,{expr:'sleepy'})+`<g font-size="16" fill="#fff" font-weight="bold"><text x="240" y="140">آآآه...</text></g>`, '#1d2b4a', '#3a4a6e', 'sr_yawn'); },
sr_cat(){ return scene(moon(60,48,20)+nightStarsA9()+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#3a4a6e"/>`+rabbit(140,216,1,{expr:'sleepy'})+memoCat(280,214,1.05,{expr:'sleepy'})+`<g font-size="15" fill="#fff" font-weight="bold"><text x="240" y="140">ميو...</text></g>`, '#1d2b4a', '#3a4a6e', 'sr_cat'); },
sr_dog(){ return scene(moon(330,48,20)+nightStarsA9()+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#3a4a6e"/>`+rabbit(120,216,1,{expr:'sleepy'})+memoCat(200,220,.9,{expr:'sleepy'})+dogA9(300,214,1,{expr:'sleepy'})+`<g font-size="15" fill="#fff" font-weight="bold"><text x="260" y="140">هو هو...</text></g>`, '#1d2b4a', '#3a4a6e', 'sr_dog'); },
sr_duck(){ return scene(moon(60,48,20)+nightStarsA9()+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#3a4a6e"/>`+rabbit(100,216,.95,{expr:'sleepy'})+memoCat(170,220,.85,{expr:'sleepy'})+dogA9(240,220,.85,{expr:'sleepy'})+duckA9(320,216,1,{expr:'sleepy'})+`<g font-size="15" fill="#fff" font-weight="bold"><text x="280" y="140">كواك...</text></g>`, '#1d2b4a', '#3a4a6e', 'sr_duck'); },
sr_all(){ return scene(moon(200,60,20)+nightStarsA9()+`<path d="M0 230 Q100 214 200 226 T400 222 V300 H0Z" fill="#3a4a6e"/>`+rabbit(110,216,1,{expr:'sleepy'})+memoCat(180,220,.9,{expr:'sleepy'})+dogA9(250,220,.9,{expr:'sleepy'})+duckA9(320,220,.9,{expr:'sleepy'})+`<g font-size="15" fill="#fff" font-weight="bold"><text x="150" y="140">آآآه... آآآه...</text></g>`, '#1d2b4a', '#3a4a6e', 'sr_all'); },
sr_blanket(){ return scene(roomA9('#5f6f9a','#8a6a42',true)+moon(60,44,16)+rabbit(120,216,1,{expr:'sleepy'})+memoCat(190,222,.85,{expr:'sleepy'})+dogA9(250,222,.85,{expr:'sleepy'})+duckA9(310,224,.8,{expr:'sleepy'})+rabbit(200,190,1.25,{expr:'happy'})+blanketA9(200,240,1,'#7fb2e8'), '#5f6f9a', '#93a5cc', 'sr_blanket'); },
sr_sleep(){ return scene(roomA9('#2c3550','#3a2f26',true)+moon(60,44,16)+bedA9(200,232,1,'#7fb2e8')+rabbit(150,222,.9,{expr:'sleepy'})+memoCat(230,226,.8,{expr:'sleepy'})+dogA9(290,228,.75,{expr:'sleepy'})+duckA9(330,230,.7,{expr:'sleepy'})+`<circle class="anim-bub" cx="140" cy="196" r="4" fill="#bde6ff" opacity=".8"/><circle class="anim-bub" style="animation-delay:1.4s" cx="150" cy="188" r="3" fill="#bde6ff" opacity=".8"/>`, '#2c3550', '#3a4a6e', 'sr_sleep'); },
/* ---------- الدب الصغير والغطا الدافي (bb_) ---------- */
bbl_cover(){ return scene(roomA9('#5f6f9a','#8a6a42',true)+moon(60,44,16)+bedA9(260,236,.9,'#7fb2e8')+bearA9(130,212,1.05,{expr:'happy'})+blanketA9(130,240,1.05,'#7fb2e8'), '#5f6f9a', '#93a5cc', 'bbl_cover'); },
bb_bed(){ return scene(roomA9('#5f6f9a','#8a6a42',true)+moon(60,44,16)+bedA9(200,232,1,'#7fb2e8')+bearA9(170,212,.95,{expr:'happy'})+blanketA9(200,240,1.1,'#7fb2e8')+`<g font-size="15" fill="#fff" font-weight="bold"><text x="230" y="140">ده غطايا!</text></g>`, '#5f6f9a', '#93a5cc', 'bb_bed'); },
bb_missing(){ return scene(roomA9('#5f6f9a','#8a6a42',true)+moon(60,44,16)+bedA9(200,232,1,'#f3e2b8')+bearA9(140,212,1,{expr:'surprise'})+`<g font-size="16" fill="#fff" font-weight="bold"><text x="220" y="140">فين غطايا؟</text></g>`, '#5f6f9a', '#93a5cc', 'bb_missing'); },
bb_search(){ return scene(roomA9('#5f6f9a','#8a6a42',true)+moon(60,44,16)+`<g transform="translate(52 150)"><rect x="-24" y="-60" width="48" height="150" rx="6" fill="#a5712e" stroke="#7c4a1e" stroke-width="2.5"/><circle cx="14" cy="10" r="3.4" fill="#ffd34d"/></g>`+`<g transform="translate(330 150)"><rect x="-32" y="-64" width="64" height="154" rx="6" fill="#8a5a24" stroke="#5b3a1a" stroke-width="2.5"/><path d="M0 -64 v154" stroke="#5b3a1a" stroke-width="2.4"/><circle cx="-8" cy="0" r="3" fill="#ffd34d"/><circle cx="8" cy="0" r="3" fill="#ffd34d"/></g>`+bedA9(200,236,.85,'#f3e2b8')+bearA9(200,206,.9,{expr:'surprise'})+`<g font-size="15" fill="#fff" font-weight="bold"><text x="240" y="120">مفيش!</text></g>`, '#5f6f9a', '#93a5cc', 'bb_search'); },
bb_sad(){ return scene(roomA9('#5f6f9a','#8a6a42',true)+moon(60,44,16)+bearA9(130,212,1,{expr:'sad'})+`<circle cx="118" cy="204" r="3.2" fill="#7ec3ee"/><circle cx="116" cy="212" r="2.4" fill="#7ec3ee"/>`+bearA9(290,206,1.15,{mama:true,who:'mamabear',expr:'happy'})+`<g font-size="14" fill="#fff" font-weight="bold"><text x="200" y="120">تعالى نلاقيه سوا!</text></g>`, '#5f6f9a', '#93a5cc', 'bb_sad'); },
bb_found(){ return scene(`<rect width="400" height="300" fill="#f7e3b0"/><rect y="238" width="400" height="62" fill="#d9b98a"/>`+`<rect x="24" y="36" width="86" height="100" rx="8" fill="#aee3ff" stroke="#8a5a24" stroke-width="5"/><circle cx="56" cy="70" r="14" fill="#ffcf4d"/><circle cx="88" cy="96" r="3.4" fill="#fff"/>`+`<g transform="translate(210 226)"><rect x="-95" y="-24" width="190" height="48" rx="12" fill="#c96f5a"/><rect x="-95" y="-48" width="190" height="32" rx="12" fill="#d97f6a"/><rect x="-84" y="-44" width="36" height="30" rx="8" fill="#e89a86"/><rect x="48" y="-44" width="36" height="30" rx="8" fill="#e89a86"/><rect x="-14" y="-52" width="10" height="28" rx="4" fill="#8a5a24"/><rect x="4" y="-52" width="10" height="28" rx="4" fill="#8a5a24"/></g>`+blanketA9(210,206,1.1,'#7fb2e8')+bearA9(110,222,.9,{expr:'laugh'})+`<g font-size="16" fill="#7a4a1b" font-weight="bold"><text x="260" y="120">لقيته!</text></g>`, '#f7e3b0', '#fdf3d3', 'bb_found'); },
bb_tuck(){ return scene(roomA9('#2c3550','#3a2f26',true)+moon(60,44,16)+bedA9(200,232,1,'#7fb2e8')+bearA9(180,214,.9,{expr:'sleepy'})+blanketA9(200,240,1.1,'#7fb2e8')+bearA9(310,206,1.1,{mama:true,who:'mamabear',expr:'happy'})+`<g font-size="16" fill="#fff" font-weight="bold"><text x="230" y="120">ششششش</text></g>`, '#2c3550', '#3a4a6e', 'bb_tuck'); },
bb_sleep(){ return scene(roomA9('#2c3550','#3a2f26',true)+moon(60,44,16)+bedA9(200,232,1,'#7fb2e8')+bearA9(180,214,.9,{expr:'sleepy'})+blanketA9(200,240,1.1,'#7fb2e8')+`<circle class="anim-bub" cx="160" cy="186" r="4" fill="#bde6ff" opacity=".8"/><circle class="anim-bub" style="animation-delay:1.4s" cx="172" cy="176" r="3" fill="#bde6ff" opacity=".8"/><circle class="anim-bub" style="animation-delay:2.2s" cx="184" cy="166" r="2.4" fill="#bde6ff" opacity=".8"/>`, '#2c3550', '#3a4a6e', 'bb_sleep'); },
/* ---------- السفينة الصغيرة في بحر الأحلام (db_) ---------- */
drb_cover(){ return scene(moon(330,52,22)+nightStarsA9()+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#2f6fb5"/><path d="M0 240 Q100 228 200 238 T400 234 V300 H0Z" fill="#1d4e79"/>`+boatA9(200,196,1)+omarKid(200,150,.72,{expr:'happy'}), '#141a3a', '#2c3a6e', 'drb_cover'); },
db_sea(){ return scene(moon(330,52,22)+nightStarsA9()+`<ellipse class="anim-glow" cx="330" cy="230" rx="26" ry="8" fill="#fff7dd" opacity=".35"/><path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#2f6fb5"/><path d="M0 240 Q100 228 200 238 T400 234 V300 H0Z" fill="#1d4e79"/>`+boatA9(200,196,1)+omarKid(200,150,.72,{expr:'happy'}), '#141a3a', '#2c3a6e', 'db_sea'); },
db_omar(){ return scene(moon(60,52,20)+nightStarsA9()+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#2f6fb5"/><path d="M0 240 Q100 228 200 238 T400 234 V300 H0Z" fill="#1d4e79"/>`+star5(120,250,6,'#fff',.4)+star5(280,258,5,'#fff',1.1)+star5(200,268,6,'#ffe9a8',.8)+boatA9(200,196,1)+omarKid(200,150,.72,{expr:'laugh'}), '#141a3a', '#2c3a6e', 'db_omar'); },
db_waves(){ return scene(moon(330,52,20)+nightStarsA9()+`<path class="anim-flow" d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#2f6fb5"/><path d="M0 240 Q100 228 200 238 T400 234 V300 H0Z" fill="#1d4e79"/>`+boatA9(200,196,1)+omarKid(200,150,.72,{expr:'happy'})+starA9(90,120,.8,{color:'#fff'})+starA9(310,110,.8,{color:'#fff'})+`<g font-size="15" fill="#fff" font-weight="bold"><text x="230" y="90">شش شش شش</text></g>`, '#141a3a', '#2c3a6e', 'db_waves'); },
db_fish(){ return scene(moon(60,52,20)+nightStarsA9()+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#2f6fb5"/><path d="M0 240 Q100 228 200 238 T400 234 V300 H0Z" fill="#1d4e79"/>`+lightFishA9(120,232,1.15,{expr:'happy'})+boatA9(230,196,.95)+omarKid(230,150,.7,{expr:'laugh'})+`<g font-size="14" fill="#fff" font-weight="bold"><text x="120" y="150">تصبح على خير يا عمر!</text></g>`, '#141a3a', '#2c3a6e', 'db_fish'); },
db_whale(){ return scene(moon(330,52,20)+nightStarsA9()+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#2f6fb5"/><path d="M0 240 Q100 228 200 238 T400 234 V300 H0Z" fill="#1d4e79"/>`+whaleA9(140,238,1,{expr:'happy',sing:true})+boatA9(300,196,.9)+omarKid(300,152,.68,{expr:'happy'})+`<g font-size="15" fill="#bde6ff" font-weight="bold"><text x="200" y="90">أووو أووو</text></g>`, '#141a3a', '#2c3a6e', 'db_whale'); },
db_stars(){ return scene(moon(200,50,20)+nightStarsA9()+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#2f6fb5"/><path d="M0 240 Q100 228 200 238 T400 234 V300 H0Z" fill="#1d4e79"/>`+star5(110,252,6,'#fff',.3)+star5(300,256,5,'#fff',1)+star5(180,268,6,'#ffe9a8',.6)+boatA9(200,196,1)+omarKid(200,150,.72,{expr:'happy'}), '#141a3a', '#2c3a6e', 'db_stars'); },
db_sleep(){ return scene(moonFaceA9(330,60,1,{expr:'sleepy'})+nightStarsA9()+`<path d="M0 210 Q100 196 200 208 T400 204 V300 H0Z" fill="#2f6fb5"/><path d="M0 240 Q100 228 200 238 T400 234 V300 H0Z" fill="#1d4e79"/>`+boatA9(200,196,1)+omarKid(200,150,.72,{expr:'sleepy'})+`<circle class="anim-bub" cx="180" cy="120" r="4" fill="#bde6ff" opacity=".8"/><circle class="anim-bub" style="animation-delay:1.4s" cx="190" cy="110" r="3" fill="#bde6ff" opacity=".8"/>`, '#141a3a', '#2c3a6e', 'db_sleep'); },
db_morning(){ return scene(roomA9('#f7e3b0','#d9b98a',false)+bedA9(200,232,1,'#7fb2e8')+boatA9(230,208,.5)+omarKid(130,212,.85,{expr:'laugh'})+sparks([[300,100,2.6],[90,110,2.2,'#fff',.8]]), '#ffe3a1', '#fdf3d3', 'db_morning'); },
/* ---------- الحلم الجميل مع تيتة (dt_) ---------- */
dt_cover(){ return scene(roomA9('#5f6f9a','#8a6a42',true)+moon(60,44,16)+bedA9(200,232,1,'#9b7ede')+tetaA9(110,206,1,{expr:'happy'})+kid(300,212,.9,{who:'salma',expr:'laugh'})+sparks([[200,90,2.4],[320,80,2,'#fff',.7]]), '#5f6f9a', '#93a5cc', 'dt_cover'); },
dt_pajama(){ return scene(roomA9('#5f6f9a','#8a6a42',true)+moon(60,44,16)+tetaA9(280,206,1,{expr:'happy'})+kid(140,212,1,{who:'salma',expr:'sleepy'})+`<g font-size="14" fill="#fff" font-weight="bold"><text x="150" y="120">احكي لي حدوتة يا تيتة!</text></g>`, '#5f6f9a', '#93a5cc', 'dt_pajama'); },
dt_bed(){ return scene(roomA9('#5f6f9a','#8a6a42',true)+moon(60,44,16)+bedA9(200,232,1,'#9b7ede')+tetaA9(105,206,1,{expr:'happy'})+kid(270,214,.85,{who:'salma',expr:'sleepy'})+blanketA9(250,240,.9,'#9b7ede'), '#5f6f9a', '#93a5cc', 'dt_bed'); },
dt_moon(){ return scene(moonFaceA9(200,104,1.25,{expr:'happy'})+nightStarsA9()+starA9(90,180,.7,{color:'#fff'})+starA9(320,180,.7,{color:'#fff'})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`+tetaA9(110,222,.8,{expr:'happy'})+kid(300,226,.7,{who:'salma',expr:'sleepy'}), '#141a3a', '#2c3a6e', 'dt_moon'); },
dt_stars(){ return scene(moonFaceA9(330,60,1,{expr:'happy'})+nightStarsA9()+starA9(120,130,1.1,{color:'#ef7d9b'})+starA9(200,110,1.15,{color:'#ffd34d'})+starA9(270,150,1,{color:'#7ec3ee'})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`+tetaA9(120,222,.8,{expr:'happy'})+kid(290,226,.7,{who:'salma',expr:'happy'}), '#141a3a', '#2c3a6e', 'dt_stars'); },
dt_cloud(){ return scene(moonFaceA9(330,60,.9,{expr:'happy'})+nightStarsA9()+cloudFaceA9(200,120,1.15,{expr:'happy'})+windA9(110,190,.85,{})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`+tetaA9(120,222,.8,{expr:'happy'})+kid(290,226,.7,{who:'salma',expr:'sleepy'}), '#141a3a', '#2c3a6e', 'dt_cloud'); },
dt_sleepy(){ return scene(roomA9('#2c3550','#3a2f26',true)+moon(60,44,16)+bedA9(200,232,1,'#9b7ede')+tetaA9(105,206,1,{expr:'happy'})+kid(270,214,.85,{who:'salma',expr:'sleepy'})+`<g font-size="16" fill="#fff" font-weight="bold"><text x="230" y="120">وبعدين...</text></g>`, '#2c3550', '#3a4a6e', 'dt_sleepy'); },
dt_dream(){ return scene(moonFaceA9(200,100,1.2,{expr:'sleepy'})+nightStarsA9()+starA9(90,160,.8,{color:'#fff',expr:'sleepy'})+starA9(310,160,.8,{color:'#fff',expr:'sleepy'})+starA9(200,190,.9,{expr:'sleepy'})+`<path d="M0 250 Q100 236 200 246 T400 242 V300 H0Z" fill="#2c4a6e"/>`+bedA9(220,262,.7,'#9b7ede')+kid(220,238,.6,{who:'salma',expr:'sleepy'})+tetaA9(105,224,.75,{expr:'happy'}), '#141a3a', '#2c3a6e', 'dt_dream'); },
dt_end(){ return scene(roomA9('#f7e3b0','#d9b98a',false)+bedA9(200,232,1,'#9b7ede')+tetaA9(110,206,1,{expr:'laugh'})+kid(290,212,.9,{who:'salma',expr:'laugh'})+sparks([[200,90,2.6],[320,100,2.2,'#fff',.8]]), '#ffe3a1', '#fdf3d3', 'dt_end'); },
/* ---------- الفانوس الصغير (ll_) ---------- */
ll_cover(){ return scene(moon(330,48,20)+nightStarsA9()+`<path d="M0 240 Q100 226 200 238 T400 234 V300 H0Z" fill="#5b4a68"/>`+shopA9(200,168,1)+lanternA9(110,206,.85,{lit:true})+lanternA9(300,206,.8,{lit:true})+lanternA9(200,232,.7,{lit:true}), '#1d2b4a', '#3a4a6e', 'll_cover'); },
ll_shop(){ return scene(moon(330,48,20)+nightStarsA9()+`<path d="M0 240 Q100 226 200 238 T400 234 V300 H0Z" fill="#5b4a68"/>`+shopA9(200,168,1)+lanternA9(110,200,.95,{lit:true})+lanternA9(300,200,.95,{lit:true})+lanternA9(200,196,1,{lit:true})+lanternA9(330,238,.6,{lit:false,expr:'sad'}), '#1d2b4a', '#3a4a6e', 'll_shop'); },
ll_sad(){ return scene(moon(60,48,18)+nightStarsA9()+`<path d="M0 240 Q100 226 200 238 T400 234 V300 H0Z" fill="#5b4a68"/>`+shopA9(200,168,.9)+lanternA9(110,196,.9,{lit:true})+lanternA9(200,210,1.15,{lit:false,expr:'sad'})+lanternA9(300,196,.9,{lit:true}), '#1d2b4a', '#3a4a6e', 'll_sad'); },
ll_cat(){ return scene(moon(330,48,20)+nightStarsA9()+`<path d="M0 240 Q100 226 200 238 T400 234 V300 H0Z" fill="#3a3a55"/>`+shopA9(320,168,.8)+memoCat(150,218,1,{expr:'sad'})+`<g font-size="16" fill="#fff" font-weight="bold"><text x="180" y="130">ميو! ميو!</text></g>`, '#1d2b4a', '#3a4a6e', 'll_cat'); },
ll_light(){ return scene(moon(60,48,18)+nightStarsA9()+`<path d="M0 240 Q100 226 200 238 T400 234 V300 H0Z" fill="#5b4a68"/>`+`<polygon points="210,180 380,150 380,260 210,210" fill="#ffedb0" opacity=".4"/>`+shopA9(150,168,.9)+man(120,196,.9)+lanternA9(230,196,1.1,{lit:true,expr:'happy'})+memoCat(330,228,.9,{expr:'happy'}), '#1d2b4a', '#3a4a6e', 'll_light'); },
ll_home(){ return scene(moon(330,48,20)+nightStarsA9()+`<path d="M0 240 Q100 226 200 238 T400 234 V300 H0Z" fill="#5b4a68"/>`+`<g transform="translate(320 180)"><rect x="-44" y="-50" width="88" height="64" rx="4" fill="#e8cfa8" stroke="#c9a86a" stroke-width="2.5"/><path d="M-52 -48 L0 -78 L52 -48Z" fill="#c96f5a"/><rect x="-12" y="-18" width="24" height="32" rx="3" fill="#8a5a24"/><rect x="-34" y="-40" width="20" height="16" rx="3" fill="#ffd34d" opacity=".9"/></g>`+lanternA9(200,196,1,{lit:true,expr:'happy'})+memoCat(110,224,1,{expr:'laugh'}), '#1d2b4a', '#3a4a6e', 'll_home'); },
ll_happy(){ return scene(moon(60,48,20)+nightStarsA9()+`<path d="M0 240 Q100 226 200 238 T400 234 V300 H0Z" fill="#5b4a68"/>`+memoCat(130,220,1,{expr:'laugh'})+memoCat(240,214,1.25,{expr:'happy',flip:true})+lanternA9(340,200,.85,{lit:true,expr:'happy'})+`<g font-size="14" fill="#fff" font-weight="bold"><text x="120" y="120">شكرًا للنور الصغير!</text></g>`, '#1d2b4a', '#3a4a6e', 'll_happy'); },
ll_guide(){ return scene(moon(330,48,20)+nightStarsA9()+`<path d="M0 240 Q100 226 200 238 T400 234 V300 H0Z" fill="#5b4a68"/>`+lanternA9(200,190,1.15,{lit:true,expr:'happy'})+kid(110,214,.9,{who:'zain',expr:'laugh'})+kid(300,214,.9,{who:'salma',expr:'laugh'})+memoCat(250,232,.8,{expr:'happy'}), '#1d2b4a', '#3a4a6e', 'll_guide'); },
ll_end(){ return scene(sun(200,110,32)+cloud(90,46,.7)+cloud(320,40,.6)+`<path d="M0 240 Q100 226 200 238 T400 234 V300 H0Z" fill="#8a6a42"/>`+shopA9(200,168,.9)+lanternA9(200,206,1,{lit:true,expr:'laugh'})+kid(110,216,.9,{who:'zain',expr:'laugh'})+kid(300,216,.9,{who:'salma',expr:'laugh'})+sparks([[120,100,2.6],[320,90,2.2,'#fff',.8]]), '#ffd98a', '#fff3d6', 'll_end'); },
};
Object.assign(ART, ART90_A9);

/* ================= A1 COMPLETION: goldilocks + big_carrot + sultan_doctor =================
   New characters follow the locked sheet rules: real anatomy/proportions
   inside the warm style, blink/breathing idle motion, and mouths that move
   ONLY inside their own talk ranges (mouthP who ids below). */
/* ---------- ذهبية (Goldilocks): little girl, long golden curls, mouth 'goldie' ---------- */
function goldie(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, skin='#f7d3a1', skinD='#d99e63', hair='#f2b63c', hairD='#d99a26', dress='#ef7d9b';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <path d="M-9 52 l-2 15 M9 52 l2 15" stroke="#5b4632" stroke-width="6.4" stroke-linecap="round"/>
   <path d="M-17 12 Q-25 22 -22 34 M17 12 Q25 22 22 34" stroke="${dress}" stroke-width="8" fill="none" stroke-linecap="round"/>
   <path d="M-16 6 Q-19 34 -22 56 L22 56 Q19 34 16 6 Q0 -2 -16 6Z" fill="${dress}"/>
   <path d="M-7 2 q7 5 14 0 l-2 6 q-5 3 -10 0Z" fill="#fff"/>
   <g class="anim-look">
    <path d="M-17 -16 q-5 22 -1 40 M17 -16 q5 22 1 40" stroke="${hair}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="0" cy="-13" r="15.5" fill="${skin}"/>
    <circle cx="-13" cy="-22" r="7" fill="${hair}"/><circle cx="-5" cy="-27" r="7.6" fill="${hair}"/><circle cx="4" cy="-27" r="7.6" fill="${hair}"/><circle cx="12" cy="-22" r="7" fill="${hair}"/><circle cx="-15" cy="-13" r="6" fill="${hair}"/><circle cx="15" cy="-13" r="6" fill="${hair}"/>
    <circle cx="-16" cy="22" r="4.4" fill="${hairD}"/><circle cx="16" cy="22" r="4.4" fill="${hairD}"/>
    <path d="M6 -28 q6 -5 11 0 q-5 4 -11 0Z" fill="#e2483d"/>
    ${browsP(0,-19,6.4,expr,'#8a5a24')}
    ${eyeP(-6,-13,2.9,expr)} ${eyeP(6,-13,2.9,expr,.5)}
    <path d="M0 -9.6 q2 2.4 0 4.6" stroke="${skinD}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    <circle cx="-10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/><circle cx="10.6" cy="-6.4" r="2.9" fill="#f5a3ba" opacity=".65"/>
    ${mouthP('goldie',0,-3.4,expr,5)}
   </g></g>`;
}
/* ---------- الزرافة (talking giraffe, real long-neck proportions, mouth 'giraffe') ---------- */
function giraffeTalk(x,y,s,o){
  o=o||{}; const expr=o.expr||'happy', flip=o.flip?-1:1, coat='#f2c063', dark='#d9a05f', spot='#b57e3e';
  return `<g transform="translate(${x},${y}) scale(${s*flip},${s})">
   <g class="anim-wag" style="animation-duration:2.6s"><path d="M36 -2 q10 10 6 22" stroke="${dark}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="43" cy="21" r="4" fill="${spot}"/></g>
   <path d="M-24 20 v22 M-10 22 v22 M14 22 v22 M26 20 v22" stroke="${dark}" stroke-width="7" stroke-linecap="round"/>
   <g class="anim-breath"><ellipse cx="0" cy="2" rx="38" ry="21" fill="${coat}"/>
   <circle cx="-12" cy="-4" r="5" fill="${spot}"/><circle cx="4" cy="8" r="4.4" fill="${spot}"/><circle cx="18" cy="-6" r="3.8" fill="${spot}"/><circle cx="-22" cy="10" r="3.4" fill="${spot}"/></g>
   <path d="M-22 -8 q-10 -26 -14 -52" stroke="${coat}" stroke-width="14" fill="none" stroke-linecap="round"/>
   <circle cx="-33" cy="-32" r="3.6" fill="${spot}"/><circle cx="-29" cy="-18" r="3" fill="${spot}"/>
   ${o.bandage?`<g transform="translate(-35,-38) rotate(18)"><rect x="-10" y="-7" width="20" height="14" rx="5" fill="#fff" stroke="#d9c8a8" stroke-width="1.6"/><path d="M-10 -2 h20 M-10 3 h20" stroke="#e8dcc0" stroke-width="1.6"/></g>`:''}
   <g transform="translate(-40,-64)">
    <path d="M-2 -6 l-4 -11 M8 -7 l3 -11" stroke="${dark}" stroke-width="3.4" stroke-linecap="round"/><circle cx="-6" cy="-18" r="3.4" fill="${spot}"/><circle cx="11" cy="-18" r="3.4" fill="${spot}"/>
    <path d="M-13 -8 q-7 -3 -9 3 q5 4 9 1Z" fill="${coat}"/>
    <ellipse cx="0" cy="0" rx="13.5" ry="9.5" fill="${coat}"/>
    <ellipse cx="-8" cy="4" rx="7" ry="5.4" fill="#f7e3b0"/>
    <circle cx="-12" cy="3" r="1.7" fill="#4a3226"/>
    ${eyeP(-2,-3,2.9,expr)} ${eyeP(7,-3,2.6,expr,.5)}
    ${mouthP('giraffe',-8,8,expr,3.8)}
   </g></g>`;
}
/* ---------- الأسد سلطان الدكتور: lionSultan + white coat, stethoscope, head mirror, doctor bag ---------- */
function sultanDoctor(x,y,s,o){
  o=o||{};
  return lionSultan(x,y,s,o)+`<g transform="translate(${x},${y}) scale(${s})">
   <path d="M-36 0 Q-40 30 -32 52 L36 52 Q42 28 36 -2 Q18 -10 0 -8 Q-20 -10 -36 0Z" fill="#ffffff" stroke="#d9d9d9" stroke-width="1.6"/>
   <path d="M-4 -8 L0 20 L4 -8 L0 -2Z" fill="#e8f2f8"/>
   <path d="M0 20 v30" stroke="#d9d9d9" stroke-width="2"/>
   <circle cx="17" cy="30" r="8.6" fill="#fff" stroke="#e2483d" stroke-width="2"/><path d="M17 25 v10 M12 30 h10" stroke="#e2483d" stroke-width="3" stroke-linecap="round"/>
   <path d="M-14 -6 q-3 13 3 19 q7 6 15 1" stroke="#5b7a99" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="6" cy="15" r="3.6" fill="#8a9aa8" stroke="#5b7a99" stroke-width="1.6"/>
   <g transform="translate(52,34)"><rect x="-15" y="-11" width="30" height="22" rx="4" fill="#b5441d"/><path d="M-6 -11 v-5 a6 5 0 0 1 12 0 v5" stroke="#8a3a1a" stroke-width="3" fill="none"/><path d="M0 -5 v10 M-5 0 h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
   <g transform="translate(-24,-52)"><rect x="-11" y="-3" width="22" height="5" rx="2.4" fill="#5b7a99"/><circle cx="0" cy="-8" r="6" fill="#e8eef2" stroke="#8a9aa8" stroke-width="2"/><circle cx="0" cy="-8" r="2.2" fill="#8a9aa8"/></g>
  </g>`;
}
/* ---------- bear-family + home props ---------- */
function soupBowl(x,y,s,steam){
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="17" ry="4.6" fill="#8a5a24" opacity=".25"/><path d="M-16 -2 h32 q-2 13 -13 15 h-6 q-11 -2 -13 -15Z" fill="#fff" stroke="#d9c8a8" stroke-width="1.6"/><ellipse cx="0" cy="-2" rx="16" ry="4.6" fill="#f2a541"/><circle cx="-6" cy="-3" r="1.8" fill="#e2701d"/><circle cx="5" cy="-1.6" r="1.5" fill="#e2701d"/>${steam?`<path class="anim-sway" d="M-6 -8 q3 -6 0 -11 M5 -8 q-3 -6 0 -11" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>`:''}</g>`;
}
function bearChair(x,y,s,o){
  o=o||{};
  if(o.broken)return `<g transform="translate(${x} ${y}) scale(${s})"><g transform="rotate(24)"><rect x="-13" y="-6" width="26" height="6" rx="2" fill="#a5712e"/><rect x="-12" y="-34" width="5" height="30" fill="#8a5a24"/><rect x="7" y="-34" width="5" height="18" fill="#8a5a24"/><path d="M7 -18 l7 5" stroke="#8a5a24" stroke-width="4" stroke-linecap="round"/></g><path d="M-12 2 l-3 12 M10 4 l4 10" stroke="#8a5a24" stroke-width="4.4" stroke-linecap="round"/><path d="M-18 16 l10 -4 M14 18 l-8 -5" stroke="#a5712e" stroke-width="3.4" stroke-linecap="round"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-8" width="28" height="6" rx="2" fill="#a5712e"/><rect x="-13" y="-38" width="5.4" height="32" fill="#8a5a24"/><rect x="8" y="-38" width="5.4" height="32" fill="#8a5a24"/><rect x="-13" y="-30" width="26" height="5" fill="#a5712e"/><path d="M-11 -2 v14 M11 -2 v14" stroke="#8a5a24" stroke-width="4.4" stroke-linecap="round"/></g>`;
}
function bearBed(x,y,s,color){
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-26" width="8" height="34" rx="3" fill="#8a5a24"/><rect x="27" y="-16" width="7" height="24" rx="3" fill="#8a5a24"/><rect x="-30" y="-12" width="62" height="9" rx="4" fill="#fff" stroke="#d9c8a8" stroke-width="1.4"/><path d="M-30 -4 h62 v10 q-31 6 -62 0Z" fill="${color}"/><ellipse cx="-22" cy="-13" rx="9" ry="4.6" fill="#fff" stroke="#d9c8a8" stroke-width="1.2"/><path d="M-32 8 v8 M30 8 v8" stroke="#8a5a24" stroke-width="4.4" stroke-linecap="round"/></g>`;
}
function bearRoom(inner){
  return `<rect width="400" height="300" fill="#F7ECD2"/><rect y="238" width="400" height="62" fill="#D9B98A"/><rect x="24" y="34" width="64" height="54" rx="6" fill="#BEE3F5" stroke="#B7A67F" stroke-width="3"/><path d="M24 61 h64 M56 34 v54" stroke="#B7A67F" stroke-width="2.4"/>${inner}`;
}
function giantCarrot(x,y,s,o){
  o=o||{};
  const tops=`<g class="anim-sway"><path d="M0 -34 q-14 -22 -26 -26 M0 -34 q-2 -26 4 -34 M0 -34 q12 -20 24 -24" stroke="#58B368" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-27" cy="-58" rx="9" ry="5" fill="#7fbf5f" transform="rotate(-32 -27 -58)"/><ellipse cx="5" cy="-66" rx="9" ry="5" fill="#7fbf5f" transform="rotate(8 5 -66)"/><ellipse cx="26" cy="-56" rx="9" ry="5" fill="#7fbf5f" transform="rotate(34 26 -56)"/></g>`;
  if(o.out)return `<g transform="translate(${x} ${y}) scale(${s}) rotate(-38)">${tops}<path d="M-17 -36 Q-19 -6 -8 26 Q-3 40 0 46 Q3 40 8 26 Q19 -6 17 -36 Q0 -44 -17 -36Z" fill="#F08A2E"/><path d="M-13 -14 h11 M-9 6 h13 M-4 24 h9" stroke="#D96F2E" stroke-width="3.4" stroke-linecap="round"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="30" ry="7" fill="#8a5a24" opacity=".35"/>${tops}<path d="M-17 -36 Q0 -44 17 -36 Q16 -24 0 -22 Q-16 -24 -17 -36Z" fill="#F08A2E"/><path d="M-11 -31 h9" stroke="#D96F2E" stroke-width="3" stroke-linecap="round"/></g>`;
}
function teaCup(x,y,s){
  return `<g transform="translate(${x} ${y}) scale(${s})"><path class="anim-sway" d="M-3 -14 q3 -6 0 -11 M5 -14 q-3 -6 0 -11" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-11 -12 h22 q-1 12 -9 14 h-4 q-8 -2 -9 -14Z" fill="#fff" stroke="#d9c8a8" stroke-width="1.5"/><ellipse cx="0" cy="-12" rx="11" ry="3.2" fill="#d9a05f"/><path d="M11 -8 q8 1 6 6 q-1 4 -7 3" stroke="#d9c8a8" stroke-width="2.4" fill="none"/></g>`;
}
const ART90_A1_D={
/* ---------- جولديلوكس والدببة التلاتة (gd_) ---------- */
gd_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+cottage(96,198,.9)+goldie(196,192,1.02)+bearA9(308,206,1.02,{who:'bearpapa'})+bearA9(352,222,.6,{who:'bearbaby'})+butterfly(150,110,'#ef7d9b',.95), '#aee3ff', '#e8f7ff', 'gd_cover'); },
gd_forest(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+bigTree(66,110,.85)+bigTree(348,100,.95)+`<g class="anim-walkbob">${goldie(200,188,1.05)}</g>`+butterfly(120,120,'#ef7d9b',.95)+butterfly(268,96,'#7FB2E8',.85)+`<g fill="#ef7d9b"><circle cx="90" cy="256" r="3.6"/><circle cx="310" cy="262" r="3.4"/></g><g fill="#fff"><circle cx="150" cy="268" r="3"/><circle cx="250" cy="258" r="3"/></g>`, '#aee3ff', '#e8f7ff', 'gd_forest'); },
gd_house(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+cottage(238,192,1.18)+goldie(112,202,.98)+`<g font-size="17" fill="#8A5A24" font-weight="bold"><text x="130" y="120">تك تك تك!</text></g>`, '#aee3ff', '#e8f7ff', 'gd_house'); },
gd_enter(){ return scene(bearRoom(`<rect x="150" y="66" width="100" height="172" rx="8" fill="#8A5A24"/><rect x="160" y="76" width="80" height="152" rx="6" fill="#5d3f1c" transform="rotate(-14 240 228)"/><circle cx="168" cy="152" r="5" fill="#F2C230"/>`+goldie(200,196,1.0,{expr:'surprised'})), '#f7ecd2', '#f3e6c8', 'gd_enter'); },
gd_soup(){ return scene(bearRoom(`<rect x="70" y="196" width="260" height="13" rx="6" fill="#8a5a24"/><rect x="86" y="209" width="10" height="29" fill="#8a5a24"/><rect x="304" y="209" width="10" height="29" fill="#8a5a24"/>`+soupBowl(116,192,1.25,1)+soupBowl(200,192,1.0,1)+soupBowl(272,192,.78,1)+goldie(336,182,.92)), '#f7ecd2', '#f3e6c8', 'gd_soup'); },
gd_soup2(){ return scene(bearRoom(`<rect x="70" y="196" width="260" height="13" rx="6" fill="#8a5a24"/><rect x="86" y="209" width="10" height="29" fill="#8a5a24"/><rect x="304" y="209" width="10" height="29" fill="#8a5a24"/>`+soupBowl(116,192,1.25)+soupBowl(200,192,1.0)+goldie(292,182,.95)+soupBowl(272,214,.8,1)), '#f7ecd2', '#f3e6c8', 'gd_soup2'); },
gd_chairs(){ return scene(bearRoom(bearChair(92,206,1.3)+bearChair(196,210,1.05)+bearChair(292,214,.8)+goldie(346,186,.92)), '#f7ecd2', '#f3e6c8', 'gd_chairs'); },
gd_broken(){ return scene(bearRoom(bearChair(84,206,1.3)+bearChair(180,210,1.05)+bearChair(286,220,.85,{broken:true})+goldie(338,184,.95,{expr:'surprised'})), '#f7ecd2', '#f3e6c8', 'gd_broken'); },
gd_beds(){ return scene(`<rect width="400" height="300" fill="#EFE0BC"/><rect y="238" width="400" height="62" fill="#C9A86A"/><rect x="316" y="30" width="58" height="48" rx="6" fill="#8fb7e8" stroke="#B7A67F" stroke-width="3"/><path d="M330 40 a11 11 0 1 0 4 20 a9 9 0 1 1 -4 -20Z" fill="#ffe9a8"/>`+bearBed(84,214,1.25,'#7FB2E8')+bearBed(196,220,1.02,'#EF7D9B')+bearBed(302,226,.82,'#58B368')+`<g transform="translate(288,206)"><circle cx="0" cy="0" r="10" fill="#f7d3a1"/><circle cx="-8" cy="-7" r="5.4" fill="#f2b63c"/><circle cx="0" cy="-10" r="5.8" fill="#f2b63c"/><circle cx="8" cy="-7" r="5.4" fill="#f2b63c"/><path d="M-6 1 q6 4 12 0" stroke="#8a4a2a" stroke-width="2" fill="none" stroke-linecap="round"/></g><g font-size="15" fill="#7a6a9a" font-weight="bold"><text x="322" y="182">زززز</text></g>`, '#efe0bc', '#e6d3a3', 'gd_beds'); },
gd_return(){ return scene(bearRoom(`<rect x="70" y="196" width="200" height="13" rx="6" fill="#8a5a24"/><rect x="86" y="209" width="10" height="29" fill="#8a5a24"/><rect x="244" y="209" width="10" height="29" fill="#8a5a24"/>`+soupBowl(120,192,1.2)+soupBowl(196,192,.95)+bearA9(316,196,1.12,{who:'bearpapa',expr:'surprised'})+bearA9(352,214,.92,{who:'bearmama',mama:true,expr:'surprised'})+bearA9(300,232,.58,{who:'bearbaby',expr:'surprised'})), '#f7ecd2', '#f3e6c8', 'gd_return'); },
gd_sorry(){ return scene(bearRoom(bearChair(300,216,.82)+goldie(140,186,.98,{expr:'sad'})+bearA9(238,200,1.05,{who:'bearpapa'})+bearA9(330,214,.6,{who:'bearbaby',expr:'happy'})+`<path class="anim-heart" d="M196 128 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/>`), '#f7ecd2', '#f3e6c8', 'gd_sorry'); },
/* ---------- الجزرة العملاقة (bc_) ---------- */
bc_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+carrotPatch(56,246)+carrotPatch(330,252)+giantCarrot(212,238,1.05)+gedoA(84,192,1.0)+tetaA(140,198,.95)+kid(302,200,.92,{who:'salma'})+memoCat(348,230,.85), '#aee3ff', '#e8f7ff', 'bc_cover'); },
bc_seed(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+carrotPatch(60,252)+carrotPatch(320,246)+gedoA(150,192,1.02,{who:'gedo'})+giantCarrot(268,246,.4)+`<g transform="translate(196,168) rotate(28)"><path d="M0 0 h20 l4 14 h-28Z" fill="#7ec3ee"/><path d="M10 -8 v8" stroke="#5b7a99" stroke-width="4" stroke-linecap="round"/></g><path class="anim-flow" d="M232 196 q14 16 22 34" stroke="#4fb3e8" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="6 6"/>`, '#aee3ff', '#e8f7ff', 'bc_seed'); },
bc_grown(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+carrotPatch(56,252)+carrotPatch(336,248)+giantCarrot(210,240,1.3)+gedoA(96,192,1.02,{expr:'surprised'})+sparks([[150,120,2.6],[290,110,2.2,'#fff',.8]]), '#aee3ff', '#e8f7ff', 'bc_grown'); },
bc_pull1(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+giantCarrot(140,240,1.25)+`<path d="M168 196 q40 -6 66 8" stroke="#8a5a24" stroke-width="3.4" fill="none" stroke-dasharray="7 5"/>`+gedoA(268,192,1.05,{who:'gedo',expr:'surprised'}), '#aee3ff', '#e8f7ff', 'bc_pull1'); },
bc_pull2(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+giantCarrot(96,240,1.25)+gedoA(196,192,1.02,{who:'gedo'})+tetaA(292,196,.98,{who:'teta'}), '#aee3ff', '#e8f7ff', 'bc_pull2'); },
bc_pull3(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+giantCarrot(72,240,1.2)+gedoA(164,192,1.0,{who:'gedo'})+tetaA(248,196,.95,{who:'teta'})+kid(330,202,.9,{who:'salma'}), '#aee3ff', '#e8f7ff', 'bc_pull3'); },
bc_pull4(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+giantCarrot(56,240,1.2)+gedoA(140,192,.98,{who:'gedo'})+tetaA(216,196,.93,{who:'teta'})+kid(292,202,.88,{who:'salma'})+memoCat(352,232,.85,{who:'memo'}), '#aee3ff', '#e8f7ff', 'bc_pull4'); },
bc_pop(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+giantCarrot(120,190,1.35,{out:true})+`<g class="anim-bob">${gedoA(216,206,1.0,{expr:'laugh'})}</g><g class="anim-bob" style="animation-delay:.4s">${tetaA(282,210,.95,{expr:'laugh'})}</g><g class="anim-bob" style="animation-delay:.8s">${kid(340,214,.9,{who:'salma',expr:'laugh'})}</g>`+memoCat(196,244,.85,{expr:'laugh'})+sparks([[90,110,2.6],[300,100,2.2,'#fff',.8]]), '#aee3ff', '#e8f7ff', 'bc_pop'); },
bc_soup(){ return scene(bearRoom(`<rect x="60" y="200" width="280" height="13" rx="6" fill="#8a5a24"/><rect x="76" y="213" width="10" height="25" fill="#8a5a24"/><rect x="314" y="213" width="10" height="25" fill="#8a5a24"/>`+giantCarrot(200,196,.62,{out:true})+soupBowl(96,196,.85,1)+soupBowl(268,196,.85,1)+tetaA(140,168,.92,{who:'teta'})+gedoA(84,176,.9)+kid(316,180,.88,{who:'salma'})+memoCat(240,232,.8)), '#f7ecd2', '#f3e6c8', 'bc_soup'); },
/* ---------- الأسد سلطان الدكتور (sd_) ---------- */
sd_cover(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+cottage(316,190,.8)+sultanDoctor(140,188,1.08)+rabbit(252,214,.88)+elephantA3(338,202,.72), '#aee3ff', '#e8f7ff', 'sd_cover'); },
sd_intro(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+cottage(90,196,.88)+sultanDoctor(216,186,1.12,{who:'lion'})+sparks([[300,110,2.6],[130,100,2.2,'#fff',.8]]), '#aee3ff', '#e8f7ff', 'sd_intro'); },
sd_rabbit(){ return scene(bearRoom(rabbit(120,204,.98,{who:'rabbit',expr:'sad'})+sultanDoctor(268,182,1.02,{who:'lion'})+`<g transform="translate(196,222)"><path d="M-11 0 h22 l-3 20 h-16Z" fill="#f2c230"/><ellipse cx="0" cy="0" rx="11" ry="3.4" fill="#d9a41c"/><path d="M0 -8 q8 -6 12 0" stroke="#58B368" stroke-width="3" fill="none" stroke-linecap="round"/></g>`), '#f7ecd2', '#f3e6c8', 'sd_rabbit'); },
sd_giraffe(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+giraffeTalk(128,196,1.02,{bandage:true,expr:'sad'})+sultanDoctor(282,188,1.0,{who:'lion'}), '#aee3ff', '#e8f7ff', 'sd_giraffe'); },
sd_elephant(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+elephantA3(128,198,1.02,{expr:'sad'})+sultanDoctor(286,188,1.0,{who:'lion'})+teaCup(216,232,.95), '#aee3ff', '#e8f7ff', 'sd_elephant'); },
sd_thanks(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+sultanDoctor(196,186,1.05)+rabbit(92,216,.88,{who:'rabbit'})+giraffeTalk(316,190,.72)+`<path class="anim-heart" d="M262 120 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/>`, '#aee3ff', '#e8f7ff', 'sd_thanks'); },
sd_sneeze(){ return scene(sun(52,44,26)+cloud(300,40,.85)+hills('#BEE8C9','#8FD0A0')+sultanDoctor(190,186,1.1,{expr:'surprised'})+`<g font-size="19" fill="#c0392b" font-weight="bold"><text x="262" y="110">أتشي!</text></g><path d="M268 150 q14 -4 20 -14 M276 168 q14 2 24 -4" stroke="#7ec3ee" stroke-width="3.4" fill="none" stroke-linecap="round"/>`+rabbit(330,220,.8,{expr:'surprised'}), '#aee3ff', '#e8f7ff', 'sd_sneeze'); },
sd_care(){ return scene(bearRoom(lionSultan(196,196,.98,{pose:'lie',expr:'sleepy'})+`<path d="M138 208 q58 -16 116 0 l-2 24 q-56 12 -112 0Z" fill="#ef7d9b"/><path d="M138 208 q58 -16 116 0" stroke="#e2701d" stroke-width="3" fill="none"/>`+rabbit(84,214,.88)+elephantA3(322,206,.78)+teaCup(150,238,1.0)+`<path class="anim-heart" d="M282 128 c-4 -8 -18 -8 -18 2 c0 8 10 12 18 18 c8 -6 18 -10 18 -18 c0 -10 -14 -10 -18 -2Z" fill="#ef7d9b"/>`), '#f7ecd2', '#f3e6c8', 'sd_care'); },
};
Object.assign(ART, ART90_A1_D);


