// Screens on top of the 3D shop: the map of twelve shops, the shop's door, the HUD and the results. Warm wood and
// cream; one unit = 1% of the shorter side of the container, so phones, tablets and big screens all look right.
export const CSS = `
.pp-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#5a3a1a;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:#ffd9a8}
.pp-root>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.pp-layer{position:absolute;inset:0;pointer-events:none}
.pp-layer button{pointer-events:auto}
.pp-ico{width:calc(var(--u)*8);height:calc(var(--u)*8);object-fit:contain;vertical-align:middle}
.pp-pills{display:flex;gap:calc(var(--u)*1.6)}
.pp-pill{display:inline-flex;align-items:center;gap:calc(var(--u)*1.2);background:#fff7e6;border:calc(var(--u)*.5) solid #c98a3a;border-radius:999px;padding:calc(var(--u)*.4) calc(var(--u)*2.4);font-weight:900;font-size:calc(var(--u)*4.4);box-shadow:0 calc(var(--u)*.6) 0 #a8692a}
.pp-coin{display:inline-block;width:calc(var(--u)*4.4);height:calc(var(--u)*4.4)}
.pp-round{position:absolute;width:max(44px,calc(var(--u)*11));height:max(44px,calc(var(--u)*11));border-radius:calc(var(--u)*3);border:calc(var(--u)*.5) solid #c98a3a;background:#fff7e6;color:#5a3a1a;font-size:calc(var(--u)*5);font-weight:900;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 calc(var(--u)*.6) 0 #a8692a;padding:0;font-family:inherit;z-index:5}
.pp-top{position:absolute;top:max(calc(var(--u)*2.4),env(safe-area-inset-top));inset-inline:calc(var(--u)*16);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.6)}
.pp-bar{position:relative;width:100%;max-width:calc(var(--u)*64);height:calc(var(--u)*5.6);background:#fff7e6;border:calc(var(--u)*.6) solid #c98a3a;border-radius:999px;overflow:hidden;box-shadow:0 calc(var(--u)*.6) 0 #a8692a}
.pp-bar i{position:absolute;inset-block:0;inset-inline-start:0;background:linear-gradient(180deg,#ffd75e,#f2a51e);transition:width .35s}
.pp-bar span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*1);font-size:calc(var(--u)*3.8);font-weight:900}
.pp-toast{position:absolute;left:50%;top:74%;transform:translate(-50%,-50%);background:rgba(255,247,230,.96);border:calc(var(--u)*.5) solid #c98a3a;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.6) calc(var(--u)*4);font-weight:900;font-size:calc(var(--u)*4.4);text-align:center;width:max-content;max-width:86%;opacity:0;transition:opacity .25s;pointer-events:none;box-shadow:0 calc(var(--u)*.8) 0 #a8692a;z-index:20}
.pp-toast.show{opacity:1}
.pp-joy{position:absolute;width:calc(var(--u)*24);height:calc(var(--u)*24);margin:calc(var(--u)*-12) 0 0 calc(var(--u)*-12);border-radius:50%;border:calc(var(--u)*.8) solid rgba(255,255,255,.75);background:rgba(255,255,255,.16);pointer-events:none;display:none;z-index:3}
.pp-joy i{position:absolute;left:50%;top:50%;width:calc(var(--u)*10);height:calc(var(--u)*10);margin:calc(var(--u)*-5) 0 0 calc(var(--u)*-5);border-radius:50%;background:rgba(255,255,255,.9)}
.pp-float{position:absolute;font-weight:900;font-size:calc(var(--u)*6);color:#f29a10;text-shadow:0 2px 0 #fff,0 0 6px #fff,0 0 10px #fff;pointer-events:none;animation:ppUp 1s ease-out forwards}
@keyframes ppUp{to{transform:translateY(calc(var(--u)*-14));opacity:0}}
.pp-padlbl{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;font-weight:900;pointer-events:none;text-shadow:0 2px 0 #fff,0 0 6px #fff;text-align:center}
.pp-padlbl .ic{font-size:calc(var(--u)*6.4);line-height:1.1}
.pp-padlbl .c{display:inline-flex;align-items:center;gap:calc(var(--u)*.8);font-size:calc(var(--u)*4);background:#fff7e6;border:calc(var(--u)*.35) solid #c98a3a;border-radius:999px;padding:0 calc(var(--u)*1.6)}
.pp-padlbl .n{font-size:calc(var(--u)*2.9);line-height:1.25;white-space:nowrap}
.pp-bubble,.pp-need{position:absolute;transform:translate(-50%,-100%);display:flex;gap:calc(var(--u)*1.4);align-items:center;background:#fff;border:calc(var(--u)*.45) solid #e0a35c;border-radius:calc(var(--u)*2.6);padding:calc(var(--u)*.2) calc(var(--u)*1.4);font-weight:900;font-size:calc(var(--u)*4);white-space:nowrap;pointer-events:none}
.pp-bubble:after{content:'';position:absolute;left:50%;bottom:calc(var(--u)*-1.9);margin-left:calc(var(--u)*-1);border:calc(var(--u)*1) solid transparent;border-top-color:#e0a35c}
.pp-bubble span,.pp-need span{display:inline-flex;align-items:center;gap:calc(var(--u)*.4)}
.pp-need{background:rgba(255,247,230,.92);border-color:#b89878;font-size:calc(var(--u)*3.2)}
.pp-need .pp-ico{width:calc(var(--u)*5);height:calc(var(--u)*5)}
.pp-bubble.full{background:#ffd75e;animation:ppPulse .5s infinite alternate}
@keyframes ppPulse{to{transform:translate(-50%,-100%) scale(1.12)}}
.pp-hint{position:absolute;left:50%;bottom:max(calc(var(--u)*4),env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:calc(var(--u)*1.4);background:rgba(255,247,230,.95);border:calc(var(--u)*.5) solid #c98a3a;border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*4);min-height:calc(var(--u)*9);font-weight:900;font-size:calc(var(--u)*4.2);width:max-content;max-width:90%;pointer-events:none;box-shadow:0 calc(var(--u)*.6) 0 #a8692a;transition:opacity .3s}
.pp-land .pp-top{flex-direction:row;justify-content:center;align-items:center}
.pp-land .pp-bar{max-width:calc(var(--u)*46)}
.pp-land .pp-toast{top:70%}
.pp-land .pp-hint{font-size:calc(var(--u)*3.8);bottom:max(calc(var(--u)*2),env(safe-area-inset-bottom))}
.pp-dim{position:absolute;inset:0;background:rgba(40,25,10,.4);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*3);box-sizing:border-box;z-index:10;pointer-events:auto}
.pp-dim.clear{background:linear-gradient(rgba(40,25,10,0) 30%,rgba(40,25,10,.35));align-items:flex-end;padding-bottom:max(calc(var(--u)*4),env(safe-area-inset-bottom))}
.pp-land .pp-dim.clear{align-items:center;justify-content:flex-end}
.pp-panel{background:#fff7e6;border:calc(var(--u)*.8) solid #c98a3a;border-radius:calc(var(--u)*5);box-shadow:0 calc(var(--u)*1.2) 0 #a8692a,0 calc(var(--u)*2) calc(var(--u)*6) rgba(0,0,0,.3);padding:calc(var(--u)*3) calc(var(--u)*4);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.8);max-width:100%;max-height:100%;overflow:auto;box-sizing:border-box;text-align:center;scrollbar-width:none;animation:ppIn .35s cubic-bezier(.2,1.5,.4,1)}
.pp-panel::-webkit-scrollbar{display:none}
.pp-panel.pp-plain{background:#fff7e6 !important;border:calc(var(--u)*.8) solid #c98a3a !important;box-shadow:0 calc(var(--u)*1.2) 0 #a8692a,0 calc(var(--u)*2) calc(var(--u)*6) rgba(0,0,0,.3) !important;padding:calc(var(--u)*3) calc(var(--u)*4) !important}
.pp-land .pp-panel{max-width:58%;padding:calc(var(--u)*2.4) calc(var(--u)*4);gap:calc(var(--u)*1.2)}
@keyframes ppIn{from{transform:scale(.7);opacity:0}}
.pp-no{font-weight:900;font-size:calc(var(--u)*3.4);color:#a8692a}
.pp-title{font-size:calc(var(--u)*6.6);font-weight:900;color:#c2552a;line-height:1.15}
.pp-recipe{display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*1.4);font-size:calc(var(--u)*6);background:#fff;border:calc(var(--u)*.4) solid #e0c9a3;border-radius:calc(var(--u)*3);padding:calc(var(--u)*.8) calc(var(--u)*2.4);direction:inherit;flex-wrap:wrap}
.pp-recipe .pp-ico{width:calc(var(--u)*11);height:calc(var(--u)*11)}
.pp-recipe .pp-ico.big{width:calc(var(--u)*15);height:calc(var(--u)*15)}
.pp-how{font-weight:900;font-size:calc(var(--u)*4)}
.pp-goal{font-weight:700;font-size:calc(var(--u)*3.4)}
.pp-row{display:flex;gap:calc(var(--u)*2);flex-wrap:wrap;justify-content:center}
.pp-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.4);color:#fff;border:calc(var(--u)*.5) solid #fff;border-radius:999px;padding:calc(var(--u)*1) calc(var(--u)*5);min-height:max(44px,calc(var(--u)*11));cursor:pointer;background:linear-gradient(180deg,#6fdc5c,#2f9e30);box-shadow:0 calc(var(--u)*.8) 0 #1f7a1f;display:inline-flex;align-items:center;gap:calc(var(--u)*1.2);justify-content:center;text-shadow:0 2px 0 rgba(0,0,0,.3)}
.pp-btn.wood{background:linear-gradient(180deg,#e8ac66,#b86e2e);box-shadow:0 calc(var(--u)*.8) 0 #8a4f1d}
.pp-btn:active{transform:translateY(calc(var(--u)*.5))}
.pp-btn:focus-visible,.pp-shop:focus-visible,.pp-round:focus-visible,.pp-chef:focus-visible{outline:calc(var(--u)*.7) solid #2f6fd8;outline-offset:calc(var(--u)*.5)}
.pp-big{font-size:calc(var(--u)*5.6);padding:calc(var(--u)*1.6) calc(var(--u)*8)}
.pp-map{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);padding:max(calc(var(--u)*2.4),env(safe-area-inset-top)) calc(var(--u)*3) calc(var(--u)*3);box-sizing:border-box;overflow-y:auto;pointer-events:auto;touch-action:pan-y;background:linear-gradient(rgba(60,30,10,.45),rgba(60,30,10,.2));scrollbar-width:none}
.pp-map::-webkit-scrollbar{display:none}
.pp-logo{font-size:calc(var(--u)*8);font-weight:900;color:#fff;-webkit-text-stroke:calc(var(--u)*1) #8a4f1d;paint-order:stroke fill;text-shadow:0 calc(var(--u)*.9) 0 #6a3a10;text-align:center;line-height:1.2;padding:0 calc(var(--u)*14)}
.pp-chefs{display:flex;gap:calc(var(--u)*2)}
.pp-chef{font-family:inherit;font-weight:900;font-size:calc(var(--u)*3.8);display:flex;align-items:center;gap:calc(var(--u)*1);min-height:max(44px,calc(var(--u)*10));background:#fff7e6;border:calc(var(--u)*.6) solid #e0c9a3;border-radius:999px;padding:0 calc(var(--u)*3);cursor:pointer;color:#5a3a1a}
.pp-chef .f{font-size:calc(var(--u)*6)}
.pp-chef.on{border-color:#f2a51e;background:#ffe58a;box-shadow:0 0 0 calc(var(--u)*.6) #fff}
.pp-shops{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(var(--u)*2.6);width:100%;max-width:calc(var(--u)*130);margin-block:auto}
.pp-land .pp-shops{grid-template-columns:repeat(6,minmax(0,1fr));max-width:calc(var(--u)*190);gap:calc(var(--u)*2)}
.pp-shop{position:relative;font-family:inherit;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:calc(var(--u)*.6);min-width:0;border:calc(var(--u)*.8) solid #fff;border-radius:calc(var(--u)*4);padding:calc(var(--u)*1.2) calc(var(--u)*.8);cursor:pointer;box-shadow:0 calc(var(--u)*1) 0 rgba(90,50,10,.75);color:#5a3a1a;font-weight:900}
.pp-shop .no{position:absolute;top:calc(var(--u)*-1);inset-inline-start:calc(var(--u)*-1);width:calc(var(--u)*7);height:calc(var(--u)*7);border-radius:50%;background:#f2a51e;color:#fff;border:calc(var(--u)*.5) solid #fff;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*3.8)}
.pp-shop .art{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:calc(var(--u)*.4);height:calc(var(--u)*14)}
.pp-shop .art .e{font-size:calc(var(--u)*9);line-height:1.2}
.pp-shop .art .pp-ico{width:calc(var(--u)*13);height:calc(var(--u)*13);filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))}
.pp-shop .art .lk{font-size:calc(var(--u)*8)}
.pp-shop .nm{background:rgba(255,247,230,.94);border-radius:calc(var(--u)*2);padding:calc(var(--u)*.4) calc(var(--u)*1);font-size:calc(var(--u)*3.3);line-height:1.3;width:100%;box-sizing:border-box;min-height:calc(var(--u)*9);display:flex;flex-direction:column;align-items:center;justify-content:center}
.pp-shop .st{display:flex;gap:calc(var(--u)*.6);font-size:calc(var(--u)*4.6);line-height:1}
.pp-shop .st i{font-style:normal;color:rgba(90,58,26,.35);text-shadow:0 1px 0 #fff}
.pp-shop .st i.on{color:#ffb800;text-shadow:0 2px 0 #8a4f1d}
.pp-shop.lock{filter:grayscale(.85) brightness(.82)}
.pp-shop.next{animation:ppNext .9s infinite alternate}
@keyframes ppNext{to{transform:translateY(calc(var(--u)*-1.4))}}
.pp-stars{display:flex;gap:calc(var(--u)*2);font-size:calc(var(--u)*13);color:#ffb800;text-shadow:0 calc(var(--u)*.7) 0 #8a4f1d;line-height:1}
.pp-stars span{display:inline-block;animation:ppStar .5s cubic-bezier(.2,2,.4,1) backwards}
@keyframes ppStar{from{transform:scale(0) rotate(-140deg)}}
.pp-confetti{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.pp-confetti i{position:absolute;top:-4%;width:calc(var(--u)*2);height:calc(var(--u)*3);border-radius:2px;animation:ppFall linear infinite}
@keyframes ppFall{to{transform:translateY(108vh) rotate(720deg)}}
.pp-loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5);font-weight:900;color:#c2552a;background:#ffe8c0;z-index:30}
.pp-soundpill{position:absolute;left:50%;bottom:calc(var(--u)*18);transform:translateX(-50%);z-index:30;min-height:44px;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto}
`;

export function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style') e.style.cssText = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
}
