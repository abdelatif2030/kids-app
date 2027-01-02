// Screens and dashboard of the road trip. The buttons and panels take the app's painted skin (skin.css).
export const CSS = `
.cd-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:#1a4a6a}
.cd-root>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.cd-layer{position:absolute;inset:0;pointer-events:none}
.cd-layer button,.cd-layer .cd-panel{pointer-events:auto}
.cd-loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5);font-weight:900;color:#ffd23a;background:linear-gradient(#2a8ad8,#123a5a)}
.cd-pill{display:inline-flex;align-items:center;gap:calc(var(--u)*1.4);background:rgba(12,40,72,.82);border:calc(var(--u)*.35) solid rgba(255,255,255,.55);border-radius:999px;padding:calc(var(--u)*.7) calc(var(--u)*2.4);font-weight:900;font-size:calc(var(--u)*4);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,0,0,.25);white-space:nowrap}
.cd-coin{display:inline-block;width:calc(var(--u)*4);height:calc(var(--u)*4);border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff0a8,#f5b72c 60%,#b8780a);box-shadow:inset 0 0 0 calc(var(--u)*.4) #c98a14;vertical-align:middle}
.cd-sq{position:absolute;width:max(44px,calc(var(--u)*11));height:max(44px,calc(var(--u)*11));border-radius:50%;border:none;background:rgba(12,40,72,.85);color:#fff;font-size:calc(var(--u)*4.6);font-weight:900;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit}
.cd-topr{position:absolute;top:max(calc(var(--u)*2),env(safe-area-inset-top));right:calc(var(--u)*2.4);display:flex;gap:calc(var(--u)*1.4);align-items:center;direction:ltr}
.cd-topr .cd-sq{position:static}
.cd-tasks{position:absolute;top:max(calc(var(--u)*2),env(safe-area-inset-top));left:calc(var(--u)*2.4);display:flex;flex-direction:column;align-items:flex-start;gap:calc(var(--u)*1);direction:ltr}
.cd-tasks .cd-pill{font-size:calc(var(--u)*3.6);padding:calc(var(--u)*.4) calc(var(--u)*2)}
.cd-melt{width:calc(var(--u)*13);height:calc(var(--u)*2);border-radius:9px;background:rgba(255,255,255,.3);overflow:hidden}
.cd-melt i{display:block;height:100%;background:linear-gradient(90deg,#ff8ab0,#ffe0f0)}
.cd-route{position:absolute;left:50%;transform:translateX(-50%);top:calc(max(calc(var(--u)*2),env(safe-area-inset-top)) + var(--u)*14);width:min(calc(var(--u)*70),70%);height:calc(var(--u)*2.4);border-radius:99px;background:rgba(12,40,72,.75);border:calc(var(--u)*.35) solid rgba(255,255,255,.6);direction:ltr}
.cd-land .cd-route{top:calc(max(calc(var(--u)*2),env(safe-area-inset-top)) + var(--u)*2.6);width:calc(var(--u)*62)}
.cd-route i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#2ad86a,#ffd23a)}
.cd-route b{position:absolute;top:50%;transform:translate(-50%,-50%);font-size:calc(var(--u)*4);font-weight:400;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}
.cd-route b.van{font-size:calc(var(--u)*6);transform:translate(-50%,-55%) scaleX(-1)}
.cd-route b.done{opacity:.35;filter:grayscale(1)}
.cd-next{position:absolute;left:50%;transform:translateX(-50%);top:calc(max(calc(var(--u)*2),env(safe-area-inset-top)) + var(--u)*19);display:none;align-items:center;gap:calc(var(--u)*2);background:rgba(255,255,255,.95);color:#123a5a;border-radius:calc(var(--u)*3);padding:calc(var(--u)*.8) calc(var(--u)*2.6);font-weight:900;font-size:calc(var(--u)*4);box-shadow:0 calc(var(--u)*1) calc(var(--u)*2.4) rgba(0,0,0,.3);white-space:nowrap}
.cd-land .cd-next{top:calc(max(calc(var(--u)*2),env(safe-area-inset-top)) + var(--u)*8)}
.cd-next.show{display:flex}
.cd-next.now{background:#2ad86a;color:#062;animation:cdPulse .7s ease-in-out infinite}
@keyframes cdPulse{50%{margin-top:calc(var(--u)*.8)}}
.cd-round{position:absolute;border:calc(var(--u)*.7) solid #fff;border-radius:50%;width:max(64px,calc(var(--u)*21));height:max(64px,calc(var(--u)*21));color:#fff;font-family:inherit;font-weight:900;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 calc(var(--u)*1.2) 0 rgba(0,0,0,.28),0 calc(var(--u)*1.6) calc(var(--u)*3) rgba(0,0,0,.3);touch-action:none;pointer-events:auto}
.cd-round i{font-style:normal;font-size:calc(var(--u)*8.6);line-height:1.05}
.cd-round span{font-size:calc(var(--u)*3.2);text-shadow:0 2px 0 rgba(0,0,0,.35)}
.cd-round:active,.cd-round.held{transform:translateY(calc(var(--u)*1));box-shadow:0 calc(var(--u)*.3) 0 rgba(0,0,0,.3)}
.cd-brake{right:calc(var(--u)*3);bottom:max(calc(var(--u)*4),env(safe-area-inset-bottom));background:radial-gradient(circle at 35% 30%,#ff8a7a,#e0303a 65%,#a8101e)}
.cd-horn{left:calc(var(--u)*3);bottom:max(calc(var(--u)*4),env(safe-area-inset-bottom));background:radial-gradient(circle at 35% 30%,#ffe27a,#f5a81c 65%,#c07808)}
.cd-cam{right:calc(var(--u)*3);bottom:calc(max(calc(var(--u)*4),env(safe-area-inset-bottom)) + var(--u)*25);width:max(56px,calc(var(--u)*18));height:max(56px,calc(var(--u)*18));background:radial-gradient(circle at 35% 30%,#8ac8f8,#2f7ad8 65%,#1a4a9a);opacity:.65}
.cd-cam.ready{opacity:1;animation:cdBeat .55s ease-in-out infinite}
.cd-land .cd-cam{right:calc(var(--u)*27);bottom:max(calc(var(--u)*4),env(safe-area-inset-bottom))}
@keyframes cdBeat{50%{transform:scale(1.13)}}
.cd-count{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);font-size:calc(var(--u)*24);font-weight:900;color:#ffd23a;-webkit-text-stroke:calc(var(--u)*1.4) #12305a;paint-order:stroke fill;pointer-events:none;white-space:nowrap;opacity:0}
.cd-count.pop{animation:cdCount .95s ease-out forwards}
@keyframes cdCount{from{transform:translate(-50%,-50%) scale(1.6);opacity:0}20%{opacity:1;transform:translate(-50%,-50%) scale(1)}80%{opacity:1}to{opacity:0;transform:translate(-50%,-50%) scale(.9)}}
.cd-toast{position:absolute;left:50%;top:32%;transform:translate(-50%,-50%) scale(.9);background:rgba(12,40,72,.9);border:calc(var(--u)*.35) solid #ffd23a;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.4) calc(var(--u)*3.4);font-weight:900;font-size:calc(var(--u)*4.2);text-align:center;width:max-content;max-width:min(calc(var(--u)*86),90%);opacity:0;transition:opacity .25s,transform .25s;pointer-events:none}
.cd-toast.show{opacity:1;transform:translate(-50%,-50%) scale(1)}
.cd-pop{position:absolute;font-weight:900;font-size:calc(var(--u)*6);color:#ffd23a;-webkit-text-stroke:calc(var(--u)*.8) #12305a;paint-order:stroke fill;pointer-events:none;white-space:nowrap;animation:cdUp 1.1s ease-out forwards;transform:translate(-50%,-50%)}
@keyframes cdUp{from{transform:translate(-50%,-30%) scale(.6);opacity:0}20%{opacity:1;transform:translate(-50%,-70%) scale(1.15)}to{transform:translate(-50%,-220%) scale(1);opacity:0}}
.cd-flash{position:absolute;inset:0;background:#fff;pointer-events:none;animation:cdFlash .45s ease-out forwards}
@keyframes cdFlash{from{opacity:.65}to{opacity:0}}
.cd-shot{position:absolute;left:calc(var(--u)*5);top:46%;background:#fff;color:#123a5a;padding:calc(var(--u)*1.4) calc(var(--u)*1.4) calc(var(--u)*1);border-radius:calc(var(--u)*1.2);text-align:center;font-weight:900;font-size:calc(var(--u)*3.2);box-shadow:0 calc(var(--u)*1.6) calc(var(--u)*4) rgba(0,0,0,.45);animation:cdShot 2.4s ease-out forwards;pointer-events:none;width:calc(var(--u)*30)}
.cd-shot .pic{height:calc(var(--u)*20);border-radius:calc(var(--u)*.8);background:linear-gradient(#6ac4f8 0 62%,#f6d89a 62%);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*12)}
@keyframes cdShot{from{transform:rotate(-18deg) scale(1.7);opacity:0}14%{opacity:1;transform:rotate(-7deg) scale(1)}85%{opacity:1;transform:rotate(-7deg)}to{opacity:0;transform:rotate(-12deg) translateY(calc(var(--u)*12))}}
.cd-conf{position:absolute;top:-4%;width:calc(var(--u)*2);height:calc(var(--u)*3.2);pointer-events:none;animation:cdFall linear forwards}
@keyframes cdFall{to{transform:translateY(112vh) rotate(720deg)}}
.cd-dim{position:absolute;inset:0;background:rgba(6,24,46,.55);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*2.5);box-sizing:border-box;pointer-events:auto}
.cd-panel{background:linear-gradient(180deg,#2a6ab0,#123a68);border:calc(var(--u)*.5) solid #9ad0ff;border-radius:calc(var(--u)*4);box-shadow:0 calc(var(--u)*2) calc(var(--u)*6) rgba(0,0,0,.4);padding:calc(var(--u)*3.6);display:flex;flex-direction:column;align-items:stretch;gap:calc(var(--u)*2);width:calc(var(--u)*86);max-width:100%;max-height:100%;overflow:auto;box-sizing:border-box;touch-action:pan-y}
.cd-panel h2{margin:0;text-align:center;font-size:calc(var(--u)*6.6);font-weight:900}
.cd-sub{text-align:center;font-weight:900;font-size:calc(var(--u)*3.6);opacity:.95}
.cd-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*5);color:#fff;border:none;border-radius:calc(var(--u)*2.4);padding:calc(var(--u)*1.6) calc(var(--u)*4);min-height:max(48px,calc(var(--u)*13));cursor:pointer;background:linear-gradient(180deg,#ffb347,#ff7a1a);box-shadow:0 calc(var(--u)*.7) 0 #b84a00}
.cd-btn.dark{background:linear-gradient(180deg,#3a8ad8,#1a5aa8);box-shadow:0 calc(var(--u)*.6) 0 #0e3a6a;font-size:calc(var(--u)*4.2)}
.cd-btn[disabled]{filter:grayscale(1);opacity:.65}
.cd-btn:focus-visible,.cd-sq:focus-visible,.cd-level:focus-visible,.cd-round:focus-visible{outline:calc(var(--u)*.6) solid #ffd23a;outline-offset:calc(var(--u)*.5)}
.cd-logo{position:absolute;left:0;right:0;top:calc(max(calc(var(--u)*3),env(safe-area-inset-top)) + var(--u)*11);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.4);pointer-events:none;text-align:center}
.cd-logo .a{font-size:calc(var(--u)*11);font-weight:900;color:#ffd23a}
.cd-logo .tag{font-size:calc(var(--u)*3.6);font-weight:900;border-radius:99px;padding:calc(var(--u)*.4) calc(var(--u)*3)}
.cd-menu{position:absolute;left:50%;transform:translateX(-50%);bottom:max(calc(var(--u)*5),env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:calc(var(--u)*1.8);width:calc(var(--u)*62);text-align:center;font-weight:900;font-size:calc(var(--u)*3.6)}
.cd-menu .row{display:flex;gap:calc(var(--u)*1.8)}
.cd-menu .row .cd-btn{flex:1;min-width:0;padding-left:calc(var(--u)*1);padding-right:calc(var(--u)*1)}
.cd-land .cd-logo{right:auto;left:calc(var(--u)*6);align-items:flex-start;top:calc(var(--u)*18)}
.cd-land .cd-menu{left:auto;right:calc(var(--u)*5);transform:none;bottom:50%;translate:0 50%}
.cd-map{position:absolute;inset:0;display:flex;flex-direction:column;gap:calc(var(--u)*1.4);padding:calc(var(--u)*2);box-sizing:border-box;background:linear-gradient(180deg,#1a78c8,#0e4a7a 70%,#d8b878);pointer-events:auto}
.cd-head{display:flex;align-items:center;gap:calc(var(--u)*2);font-weight:900;direction:ltr}
.cd-head h3,.cd-head .cd-pill{direction:rtl}
.cd-head h3{margin:0;flex:1;font-size:calc(var(--u)*5.4);text-align:center}
.cd-head .cd-sq{position:static!important;flex:none}
.cd-scroll{flex:1;overflow:auto;min-height:0;touch-action:pan-y;display:flex;flex-direction:column;gap:calc(var(--u)*2);padding:calc(var(--u)*.6)}
.cd-world{font-weight:900;font-size:calc(var(--u)*4);display:flex;justify-content:space-between;align-items:center;gap:calc(var(--u)*2)}
.cd-lvrow{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*27),1fr));gap:calc(var(--u)*1.6)}
.cd-level{font-family:inherit;color:#fff;font-weight:900;border:calc(var(--u)*.55) solid rgba(255,255,255,.65);border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.2) calc(var(--u)*.8);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.4);cursor:pointer;min-height:calc(var(--u)*25);text-shadow:0 2px 4px rgba(0,0,0,.65);position:relative}
.cd-level i{font-style:normal;font-size:calc(var(--u)*8);line-height:1.1}
.cd-level span{font-size:calc(var(--u)*3.3);line-height:1.25}
.cd-level small{font-size:calc(var(--u)*3.6);color:#ffd23a}
.cd-level.on{border-color:#ffd23a;box-shadow:0 0 0 calc(var(--u)*.7) #ffd23a}
.cd-level.lock{filter:saturate(.35) brightness(.75)}
.cd-detail{display:flex;align-items:center;gap:calc(var(--u)*2);background:rgba(8,30,56,.88);border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.6) calc(var(--u)*2.4);font-weight:900}
.cd-detail>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:calc(var(--u)*.6)}
.cd-detail b{font-size:calc(var(--u)*4.2)}
.cd-detail .g{font-size:calc(var(--u)*3.2);color:#ffe8a8}
.cd-stars3{display:flex;justify-content:space-around;text-align:center;gap:calc(var(--u)*1)}
.cd-stars3 div{display:flex;flex-direction:column;align-items:center;font-size:calc(var(--u)*2.8);font-weight:900;flex:1}
.cd-stars3 b{font-size:calc(var(--u)*13);color:#ffd23a;line-height:1;text-shadow:0 calc(var(--u)*.8) 0 #a86a00;animation:cdStar .6s ease-out backwards}
.cd-stars3 div:nth-child(2) b{animation-delay:.3s}.cd-stars3 div:nth-child(3) b{animation-delay:.6s}
.cd-stars3 b.off{color:#0e2a4a;text-shadow:none}
@keyframes cdStar{from{transform:scale(0) rotate(-90deg)}70%{transform:scale(1.35)}}
.cd-rows{display:flex;flex-direction:column;gap:calc(var(--u)*.8);font-weight:900;font-size:calc(var(--u)*3.6)}
.cd-rows div{display:flex;justify-content:space-between;background:rgba(255,255,255,.12);border-radius:calc(var(--u)*1.6);padding:calc(var(--u)*.6) calc(var(--u)*2)}
.cd-rows .tot{background:#ffd23a;color:#123a68}
.cd-sheet{position:absolute;left:50%;transform:translateX(-50%);bottom:max(calc(var(--u)*2),env(safe-area-inset-bottom));width:min(calc(var(--u)*94),96%);max-height:52%;overflow:auto;background:rgba(8,30,56,.9);border-radius:calc(var(--u)*3);padding:calc(var(--u)*2);box-sizing:border-box;display:flex;flex-direction:column;gap:calc(var(--u)*1.4);pointer-events:auto;touch-action:pan-y}
.cd-land .cd-sheet{left:auto;right:calc(var(--u)*2);transform:none;width:calc(var(--u)*80);top:calc(var(--u)*18);max-height:none}
.cd-up{display:flex;align-items:center;gap:calc(var(--u)*2);font-weight:900}
.cd-up .ic{font-size:calc(var(--u)*6)}
.cd-up .nm{flex:1;display:flex;flex-direction:column;font-size:calc(var(--u)*3.4)}
.cd-up .nm span{font-size:calc(var(--u)*2.7);opacity:.8}
.cd-up .pips{display:flex;gap:calc(var(--u)*.8)}
.cd-up .pips i{width:calc(var(--u)*3);height:calc(var(--u)*1.2);border-radius:9px;background:rgba(255,255,255,.25)}
.cd-up .pips i.on{background:#ffd23a}
.cd-up .cd-btn{width:calc(var(--u)*22);font-size:calc(var(--u)*3.6);padding:0}
.cd-arrow{position:absolute;top:34%;width:max(48px,calc(var(--u)*13));height:max(48px,calc(var(--u)*13));border-radius:50%;border:calc(var(--u)*.5) solid #fff;background:#ff8a1a;color:#fff;font-size:calc(var(--u)*7);font-weight:900;cursor:pointer;pointer-events:auto;direction:ltr}
.cd-land .cd-arrow{top:46%}
.cd-carname{position:absolute;left:0;right:0;top:calc(max(calc(var(--u)*3),env(safe-area-inset-top)) + var(--u)*13);text-align:center;font-weight:900;font-size:calc(var(--u)*5.4);text-shadow:0 2px 6px rgba(0,0,0,.6);pointer-events:none}
.cd-land .cd-carname{right:calc(var(--u)*80)}
.cd-album{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*25),1fr));gap:calc(var(--u)*2)}
.cd-photo{background:#fff;color:#123a5a;border-radius:calc(var(--u)*1.4);padding:calc(var(--u)*1.2);text-align:center;font-weight:900;font-size:calc(var(--u)*3)}
.cd-photo .pic{height:calc(var(--u)*17);border-radius:calc(var(--u)*.8);background:linear-gradient(#6ac4f8 0 62%,#f6d89a 62%);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*10)}
.cd-photo.no .pic{background:#c8d4e0}
.cd-soundpill{position:absolute;left:50%;top:60%;transform:translateX(-50%);display:none;border:none;border-radius:99px;background:#ffd23a;color:#123a68;font-family:inherit;font-weight:900;font-size:calc(var(--u)*3.6);padding:calc(var(--u)*2) calc(var(--u)*4);z-index:5}
@media (prefers-reduced-motion:reduce){.cd-round,.cd-next.now,.cd-cam.ready{animation:none!important}.cd-conf{display:none}}
`;

export function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v !== false && v !== null && v !== undefined) e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) e.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return e;
}
