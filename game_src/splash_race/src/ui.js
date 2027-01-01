// Screens over the 3D water: level map, HUD, leg cards, results and the stamp album. Bright water-park style; one unit
// (--u) is 1% of the shorter side, so phones, tablets and big screens look right upright and sideways.
export const CSS = `
.sp-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#0a3a5a;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:#2ab0e0}
.sp-root>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.sp-layer{position:absolute;inset:0;pointer-events:none}
.sp-layer button,.sp-layer .sp-card,.sp-layer .sp-scroll{pointer-events:auto}
.sp-root button{font-family:inherit;cursor:pointer;font-weight:900;color:inherit}
.sp-round{position:absolute;z-index:3;width:calc(var(--u)*12);height:calc(var(--u)*12);min-width:46px;min-height:46px;border-radius:50%;border:calc(var(--u)*.7) solid #fff;background:linear-gradient(180deg,#4ac8f8,#1878d0);color:#fff!important;font-size:calc(var(--u)*5.4);display:flex;align-items:center;justify-content:center;box-shadow:0 calc(var(--u)*.8) 0 #0a4a8a,0 calc(var(--u)*1.4) calc(var(--u)*2) rgba(0,20,60,.35);padding:0}
.sp-round:active{transform:translateY(calc(var(--u)*.5))}
.sp-btn{border:calc(var(--u)*.7) solid #fff;border-radius:999px;background:linear-gradient(180deg,#4ac8f8,#1a7ad8);color:#fff!important;font-size:calc(var(--u)*5);padding:calc(var(--u)*1.6) calc(var(--u)*5);min-height:48px;box-shadow:0 calc(var(--u)*.9) 0 #0a4a8a;text-shadow:0 2px 0 rgba(0,40,80,.5);white-space:nowrap}
.sp-btn.go{background:linear-gradient(180deg,#ffb83a,#ff6a1a);box-shadow:0 calc(var(--u)*.9) 0 #b03a00;font-size:calc(var(--u)*6)}
.sp-btn:active{transform:translateY(calc(var(--u)*.6));box-shadow:0 calc(var(--u)*.3) 0 #0a4a8a}
.sp-row{display:flex;gap:calc(var(--u)*2.4);flex-wrap:wrap;justify-content:center;align-items:center}
.sp-loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;font-weight:900;font-size:calc(var(--u)*6);background:linear-gradient(180deg,#5ad0f8,#0a6ab8)}

/* level map */
.sp-panel{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.6);padding:max(calc(var(--u)*2),env(safe-area-inset-top)) calc(var(--u)*2.4) calc(var(--u)*2)}
.sp-logo{font-size:calc(var(--u)*7.6);font-weight:900;color:#fff;background:linear-gradient(180deg,#1aa0e8,#0a5ab0);border:calc(var(--u)*.8) solid #ffd23a;border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*7);box-shadow:0 calc(var(--u)*1) 0 #063a7a,0 calc(var(--u)*2) calc(var(--u)*3) rgba(0,20,60,.4);text-shadow:0 calc(var(--u)*.6) 0 #063a7a;white-space:nowrap}
.sp-scroll{width:min(100%,calc(var(--u)*175));flex:1;min-height:0;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:calc(var(--u)*1.4);box-sizing:border-box}
.sp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--u)*3)}
.sp-grid.wide{grid-template-columns:repeat(4,minmax(0,1fr))}
.sp-lv{position:relative;display:block;aspect-ratio:1.28;border:calc(var(--u)*.9) solid #fff;border-radius:calc(var(--u)*4.4);overflow:hidden;background:#2a90d0 center/cover no-repeat;padding:0;box-shadow:0 calc(var(--u)*1) 0 #0a4a8a,0 calc(var(--u)*1.6) calc(var(--u)*2.4) rgba(0,20,60,.35)}
.sp-lv.next{border-color:#ffd23a;animation:sp-bob 1.1s ease-in-out infinite}
@keyframes sp-bob{50%{transform:scale(1.035)}}
.sp-lv.lock{filter:grayscale(.85) brightness(.75)}
.sp-lv b{position:absolute;top:calc(var(--u)*1.2);inset-inline-start:calc(var(--u)*1.2);width:calc(var(--u)*9);height:calc(var(--u)*9);border-radius:50%;background:#ffd23a;border:calc(var(--u)*.6) solid #fff;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5);color:#7a3a00}
.sp-lv em{position:absolute;inset-inline:0;bottom:0;background:linear-gradient(180deg,transparent,rgba(4,30,70,.92) 35%);color:#fff;font-style:normal;font-size:calc(var(--u)*4.1);font-weight:900;padding:calc(var(--u)*3.4) calc(var(--u)*1) calc(var(--u)*1);text-shadow:0 2px 2px #000;line-height:1.25}
.sp-lv em span{display:block;color:#ffd23a;font-size:calc(var(--u)*3.8);letter-spacing:.1em;direction:ltr}
.sp-lv i{position:absolute;top:calc(var(--u)*1.2);inset-inline-end:calc(var(--u)*1.2);font-style:normal;font-size:calc(var(--u)*5.4);color:#fff;background:rgba(4,30,70,.72);border-radius:999px;padding:0 calc(var(--u)*1.6);font-weight:900}

/* HUD */
.sp-hudtop{position:absolute;top:max(calc(var(--u)*2),env(safe-area-inset-top));inset-inline:calc(var(--u)*2.4);display:flex;align-items:flex-start;gap:calc(var(--u)*2)}
.sp-place{min-width:calc(var(--u)*15);text-align:center;color:#fff;font-weight:900;font-size:calc(var(--u)*10);line-height:1.1;-webkit-text-stroke:calc(var(--u)*1) #0a3a7a;paint-order:stroke fill;text-shadow:0 calc(var(--u)*.8) 0 #0a3a7a}
.sp-place small{display:block;font-size:calc(var(--u)*3.4)}
.sp-mid{flex:1;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.2);min-width:0}
.sp-legs{display:flex;gap:calc(var(--u)*1.2)}
.sp-legs i{font-style:normal;width:calc(var(--u)*7.4);height:calc(var(--u)*7.4);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*4.2);background:rgba(255,255,255,.55);border:calc(var(--u)*.4) solid #fff}
.sp-legs i.now{background:#ffd23a;transform:scale(1.18)}
.sp-legs i.past{background:#6ae88a}
.sp-prog{position:relative;width:min(100%,calc(var(--u)*80));height:calc(var(--u)*3);border-radius:999px;background:rgba(6,40,90,.5);border:calc(var(--u)*.45) solid #fff;margin-top:calc(var(--u)*1.4)}
.sp-prog i{position:absolute;top:50%;transform:translate(-50%,-50%);font-style:normal;font-size:calc(var(--u)*4.4);filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))}
.sp-prog i.me{font-size:calc(var(--u)*6.6);z-index:2}
.sp-prog::after{content:'🏁';position:absolute;inset-inline-end:calc(var(--u)*-4);top:calc(var(--u)*-2);font-size:calc(var(--u)*4.4)}
.sp-coins{min-width:calc(var(--u)*15);display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*1);background:rgba(6,40,90,.62);border:calc(var(--u)*.45) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*4.6);padding:calc(var(--u)*.6) calc(var(--u)*2)}
.sp-coins.pop{animation:sp-pop .25s}
@keyframes sp-pop{50%{transform:scale(1.25)}}
.sp-cbtn{position:absolute;z-index:2;border-radius:50%;border:calc(var(--u)*.9) solid #fff;color:#fff!important;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;box-shadow:0 calc(var(--u)*1.1) 0 rgba(0,40,90,.6),0 calc(var(--u)*2) calc(var(--u)*3) rgba(0,20,60,.35);padding:0;touch-action:none;text-shadow:0 2px 2px rgba(0,0,0,.45)}
.sp-cbtn span{font-size:calc(var(--u)*9);pointer-events:none}
.sp-cbtn em{font-style:normal;font-size:calc(var(--u)*4.4);pointer-events:none}
.sp-cbtn:active,.sp-cbtn.on{transform:scale(.93)}
.sp-act{width:calc(var(--u)*25);height:calc(var(--u)*25);right:max(calc(var(--u)*3),env(safe-area-inset-right));bottom:max(calc(var(--u)*5),env(safe-area-inset-bottom));background:radial-gradient(circle at 40% 30%,#ffc85a,#ff5a1a)}
.sp-act.ready{animation:sp-ready .5s ease-in-out infinite alternate}
@keyframes sp-ready{to{box-shadow:0 0 0 calc(var(--u)*1.8) rgba(255,225,60,.85),0 0 calc(var(--u)*6) #ffe14a}}
.sp-act .ring{position:absolute;inset:calc(var(--u)*-2.4);border-radius:50%;pointer-events:none;-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - var(--u)*1.7),#000 calc(100% - var(--u)*1.6));mask:radial-gradient(farthest-side,transparent calc(100% - var(--u)*1.7),#000 calc(100% - var(--u)*1.6));background:conic-gradient(#ffe14a var(--m,0%),rgba(255,255,255,.28) 0)}
.sp-pulse{position:absolute;inset:calc(var(--u)*-.6);border-radius:50%;border:calc(var(--u)*1) solid #ffe14a;opacity:0;pointer-events:none}
.sp-pulse.go{animation:sp-pulse var(--b,.6s) ease-in}
@keyframes sp-pulse{0%{transform:scale(1.7);opacity:0}80%{opacity:.9}100%{transform:scale(1);opacity:1}}
.sp-dive{width:calc(var(--u)*18);height:calc(var(--u)*18);right:calc(max(calc(var(--u)*3),env(safe-area-inset-right)) + var(--u)*29);bottom:max(calc(var(--u)*5),env(safe-area-inset-bottom));background:radial-gradient(circle at 40% 30%,#6ad0ff,#1a5ac8)}
.sp-dive span{font-size:calc(var(--u)*6.4)}
.sp-joy{position:absolute;display:none;width:calc(var(--u)*22);height:calc(var(--u)*22);margin:calc(var(--u)*-11) 0 0 calc(var(--u)*-11);border-radius:50%;border:calc(var(--u)*.7) solid rgba(255,255,255,.75);background:rgba(255,255,255,.14);pointer-events:none;box-sizing:border-box}
.sp-joy i{position:absolute;left:50%;top:50%;width:46%;height:46%;margin:-23% 0 0 -23%;border-radius:50%;background:rgba(255,255,255,.88)}
.sp-joy b{position:absolute;inset:0;display:flex;justify-content:space-between;align-items:center;padding:0 calc(var(--u)*1.4);font-size:calc(var(--u)*4.4);color:#fff;direction:ltr}
.sp-air{position:absolute;left:50%;transform:translateX(-50%);top:calc(max(calc(var(--u)*2),env(safe-area-inset-top)) + var(--u)*18);display:flex;gap:calc(var(--u)*1);align-items:center;transition:opacity .3s}
.sp-air i{width:calc(var(--u)*4.4);height:calc(var(--u)*4.4);border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#6ad8ff 60%,#1a8ac8);border:calc(var(--u)*.3) solid #fff}
.sp-air i.off{opacity:.22}
.sp-air.low{animation:sp-blink .4s infinite alternate}
@keyframes sp-blink{to{transform:translateX(-50%) scale(1.25)}}
.sp-grade{position:absolute;left:0;right:0;bottom:46%;text-align:center;font-weight:900;font-size:calc(var(--u)*8.4);-webkit-text-stroke:calc(var(--u)*.9) #0a3a7a;paint-order:stroke fill;opacity:0}
.sp-grade.show{animation:sp-grade .7s ease-out}
@keyframes sp-grade{0%{opacity:0;transform:scale(.5)}25%{opacity:1;transform:scale(1.15)}75%{opacity:1}100%{opacity:0;transform:translateY(calc(var(--u)*-9))}}
.sp-hint,.sp-toast{position:absolute;left:50%;transform:translateX(-50%);max-width:86%;width:max-content;text-align:center;font-weight:900;border-radius:999px;border:calc(var(--u)*.5) solid #fff;padding:calc(var(--u)*1.2) calc(var(--u)*4);font-size:calc(var(--u)*4.4);opacity:0;transition:opacity .25s;pointer-events:none;box-shadow:0 calc(var(--u)*.8) calc(var(--u)*1.6) rgba(0,20,60,.3)}
.sp-hint{bottom:calc(var(--u)*37);background:rgba(255,255,255,.94)}
.sp-toast{top:calc(max(calc(var(--u)*2),env(safe-area-inset-top)) + var(--u)*27);background:linear-gradient(180deg,#ffd23a,#ffa01a);color:#5a2a00}
.sp-hint.show,.sp-toast.show{opacity:1}
.sp-count{position:absolute;left:0;right:0;top:46%;text-align:center;color:#fff;font-weight:900;font-size:calc(var(--u)*24);-webkit-text-stroke:calc(var(--u)*2) #0a3a7a;paint-order:stroke fill;text-shadow:0 calc(var(--u)*1.4) 0 #0a3a7a}
.sp-count:empty{display:none}
.sp-legcard{position:absolute;left:50%;transform:translateX(-50%);top:21%;width:max-content;max-width:88%;text-align:center;background:linear-gradient(180deg,rgba(18,130,215,.95),rgba(8,60,140,.95));border:calc(var(--u)*.8) solid #ffd23a;border-radius:calc(var(--u)*5);color:#fff;font-weight:900;padding:calc(var(--u)*1.6) calc(var(--u)*6);animation:sp-in .45s ease-out}
.sp-legcard small{display:block;font-size:calc(var(--u)*3.8);color:#ffe88a}
.sp-legcard strong{display:block;font-size:calc(var(--u)*8)}
.sp-legcard span{display:block;font-size:calc(var(--u)*4.2)}
@keyframes sp-in{from{transform:translateX(-50%) scale(.4);opacity:0}}
.sp-speed{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-conic-gradient(from 0deg at 50% 45%,rgba(255,255,255,.55) 0 .5deg,transparent .5deg 7deg);-webkit-mask:radial-gradient(ellipse at 50% 45%,transparent 45%,#000 85%);mask:radial-gradient(ellipse at 50% 45%,transparent 45%,#000 85%);animation:sp-spin .35s steps(3) infinite}
@keyframes sp-spin{to{transform:rotate(7deg)}}
.sp-wet{position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 50%,transparent 45%,rgba(10,90,170,.55))}

/* results and pause */
.sp-dim{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(4,30,70,.34);z-index:4}
.sp-dim.low{align-items:flex-end;background:linear-gradient(180deg,transparent 40%,rgba(4,30,70,.55))}
.sp-sheet{pointer-events:auto;touch-action:pan-y;overflow-y:auto;max-height:94%;max-width:94%;min-width:calc(var(--u)*76);box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);background:linear-gradient(180deg,#fff,#dff4ff);border:calc(var(--u)*1.1) solid #2aa8e8;border-radius:calc(var(--u)*6);padding:calc(var(--u)*3) calc(var(--u)*4);box-shadow:0 calc(var(--u)*2) calc(var(--u)*5) rgba(0,20,60,.45);animation:sp-up .4s ease-out;margin-bottom:max(calc(var(--u)*1),env(safe-area-inset-bottom))}
@keyframes sp-up{from{transform:translateY(30%);opacity:0}}
.sp-h{font-size:calc(var(--u)*6.4);font-weight:900;text-align:center}
.sp-table{display:grid;gap:calc(var(--u)*.8);width:100%}
.sp-tr{display:flex;align-items:center;gap:calc(var(--u)*2);background:#fff;border-radius:calc(var(--u)*3);padding:calc(var(--u)*.5) calc(var(--u)*2.4);font-size:calc(var(--u)*4.4);font-weight:900;border:calc(var(--u)*.4) solid #bfe6fa}
.sp-tr.me{background:#ffe58a;border-color:#ffa01a}
.sp-tr span:nth-child(3){flex:1}
.sp-tr .plus{color:#1a9a4a;direction:ltr}
.sp-stars{font-size:calc(var(--u)*11);line-height:1.1}
.sp-stars span{display:inline-block;animation:sp-star .5s ease-out backwards}
.sp-stars span:nth-child(2){animation-delay:.25s}
.sp-stars span:nth-child(3){animation-delay:.5s}
.sp-stars .off{filter:grayscale(1);opacity:.28}
@keyframes sp-star{from{transform:scale(0) rotate(-180deg)}}

/* album */
.sp-album{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--u)*2.4)}
.sp-grid.wide+.none,.sp-album.wide{grid-template-columns:repeat(4,minmax(0,1fr))}
.sp-card{background:#fff;border:calc(var(--u)*.7) solid #2aa8e8;border-radius:calc(var(--u)*4);padding:calc(var(--u)*2);text-align:center;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1)}
.sp-card .ic{font-size:calc(var(--u)*11)}
.sp-card .nm{font-weight:900;font-size:calc(var(--u)*4.4)}
.sp-card .fact{font-size:calc(var(--u)*3.8);font-weight:700;line-height:1.45}
.sp-card .got{color:#1a8a4a;font-weight:900;font-size:calc(var(--u)*3.6)}
.sp-card.lock{filter:grayscale(1);opacity:.75}
.sp-listen{border:0;border-radius:999px;background:#2aa8e8;color:#fff!important;font-size:calc(var(--u)*4);padding:calc(var(--u)*1.2) calc(var(--u)*3);min-height:44px}
.sp-soundpill{position:absolute;z-index:6;left:50%;transform:translateX(-50%);bottom:calc(var(--u)*46);display:none;pointer-events:auto;border:calc(var(--u)*.6) solid #fff;border-radius:999px;background:#ff6a1a;color:#fff!important;font-size:calc(var(--u)*4.6);padding:calc(var(--u)*1.4) calc(var(--u)*4);white-space:nowrap}
`;

export function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) el.append(kid);
  return el;
}
