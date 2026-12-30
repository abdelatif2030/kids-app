// Screens on top of the 3D farm: HUD, farm map, tool shed, results. Warm wood-and-cream style; one unit = 1% of the
// shorter side of the container, so phones, tablets and big screens all look right.
export const CSS = `
.hf-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#5a3a1a;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:#9fdcff}
.hf-root>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.hf-layer{position:absolute;inset:0;pointer-events:none}
.hf-layer button,.hf-layer .hf-card{pointer-events:auto}
.hf-pill{display:inline-flex;align-items:center;gap:calc(var(--u)*1.2);background:#fff7e6;border:calc(var(--u)*.5) solid #c98a3a;border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*2.6);font-weight:900;font-size:calc(var(--u)*4.4);box-shadow:0 calc(var(--u)*.6) 0 #a8692a}
.hf-coin{display:inline-block;width:calc(var(--u)*4.2);height:calc(var(--u)*4.2);border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffe58a,#f5b72c 60%,#c98a14);border:calc(var(--u)*.35) solid #a8692a;box-sizing:border-box}
.hf-round{position:absolute;width:calc(var(--u)*11);height:calc(var(--u)*11);border-radius:calc(var(--u)*3);border:calc(var(--u)*.5) solid #c98a3a;background:#fff7e6;color:#5a3a1a;font-size:calc(var(--u)*5);font-weight:900;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 calc(var(--u)*.6) 0 #a8692a;padding:0;font-family:inherit}
.hf-top{position:absolute;top:max(calc(var(--u)*2.4),env(safe-area-inset-top));inset-inline:calc(var(--u)*16);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.2)}
.hf-sign{background:linear-gradient(180deg,#e0a35c,#c27a35);color:#fff;font-weight:900;font-size:calc(var(--u)*3.8);border-radius:calc(var(--u)*1.6);padding:calc(var(--u)*.4) calc(var(--u)*3);border:calc(var(--u)*.4) solid #8a4f1d;text-shadow:0 2px 0 #8a4f1d}
.hf-bar{position:relative;width:100%;max-width:calc(var(--u)*80);height:calc(var(--u)*6);background:#fff7e6;border:calc(var(--u)*.6) solid #c98a3a;border-radius:999px;overflow:hidden;box-shadow:0 calc(var(--u)*.6) 0 #a8692a}
.hf-bar i{position:absolute;inset-block:0;inset-inline-start:0;background:linear-gradient(180deg,#ffd75e,#f2a51e);transition:width .25s}
.hf-bar b{position:absolute;inset-inline-end:calc(var(--u)*2);top:50%;transform:translateY(-50%);font-size:calc(var(--u)*3.8);color:#5a3a1a}
.hf-bar s{position:absolute;inset-inline-start:calc(var(--u)*1.6);top:50%;transform:translateY(-50%);font-size:calc(var(--u)*3.8);text-decoration:none}
.hf-label{position:absolute;transform:translate(-50%,-100%);background:#fff7e6;border:calc(var(--u)*.35) solid #c98a3a;border-radius:calc(var(--u)*1.2);padding:0 calc(var(--u)*1.4);font-weight:900;font-size:calc(var(--u)*3.2);white-space:nowrap;pointer-events:none}
.hf-label.full{background:#ffd75e;animation:hfPulse .5s infinite alternate}
@keyframes hfPulse{to{transform:translate(-50%,-100%) scale(1.12)}}
.hf-toast{position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);background:rgba(255,247,230,.95);border:calc(var(--u)*.5) solid #c98a3a;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.6) calc(var(--u)*4);font-weight:900;font-size:calc(var(--u)*4.6);text-align:center;width:max-content;max-width:88%;white-space:normal;opacity:0;transition:opacity .25s;pointer-events:none;box-shadow:0 calc(var(--u)*.8) 0 #a8692a}
.hf-toast.show{opacity:1}
.hf-joy{position:absolute;width:calc(var(--u)*24);height:calc(var(--u)*24);margin:calc(var(--u)*-12) 0 0 calc(var(--u)*-12);border-radius:50%;border:calc(var(--u)*.8) solid rgba(255,255,255,.7);background:rgba(255,255,255,.15);pointer-events:none;display:none}
.hf-joy i{position:absolute;left:50%;top:50%;width:calc(var(--u)*10);height:calc(var(--u)*10);margin:calc(var(--u)*-5) 0 0 calc(var(--u)*-5);border-radius:50%;background:rgba(255,255,255,.85)}
.hf-float{position:absolute;font-weight:900;font-size:calc(var(--u)*4.6);color:#f2a51e;text-shadow:0 2px 0 #fff,0 0 6px #fff;pointer-events:none;animation:hfUp 1s ease-out forwards}
@keyframes hfUp{to{transform:translateY(calc(var(--u)*-12));opacity:0}}
.hf-dim{position:absolute;inset:0;background:rgba(40,25,10,.35);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*3);box-sizing:border-box}
.hf-panel{background:#fff7e6;border:calc(var(--u)*.8) solid #c98a3a;border-radius:calc(var(--u)*4);box-shadow:0 calc(var(--u)*1.2) 0 #a8692a,0 calc(var(--u)*2) calc(var(--u)*6) rgba(0,0,0,.3);padding:calc(var(--u)*2) calc(var(--u)*4);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1);max-width:100%;max-height:100%;overflow:auto;box-sizing:border-box;pointer-events:auto}
.hf-title{font-size:calc(var(--u)*6);font-weight:900;color:#c2552a;text-align:center;line-height:1.1}
.hf-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.4);color:#fff;border:none;border-radius:calc(var(--u)*2.6);padding:calc(var(--u)*1.8) calc(var(--u)*5);min-height:calc(var(--u)*9);cursor:pointer;background:linear-gradient(180deg,#5ccf5a,#33a333);box-shadow:0 calc(var(--u)*.8) 0 #1f7a1f;display:inline-flex;align-items:center;gap:calc(var(--u)*1.2);justify-content:center}
.hf-btn.wood{background:linear-gradient(180deg,#e0a35c,#c27a35);box-shadow:0 calc(var(--u)*.8) 0 #8a4f1d}
.hf-btn[disabled]{background:#c9c4bb;box-shadow:0 calc(var(--u)*.8) 0 #9a958c}
.hf-btn:active{transform:translateY(calc(var(--u)*.5))}
.hf-btn:focus-visible,.hf-node:focus-visible,.hf-round:focus-visible{outline:calc(var(--u)*.7) solid #2f6fd8;outline-offset:calc(var(--u)*.5)}
.hf-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--u)*2)}
.hf-land .hf-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
.hf-card{background:#fff;border:calc(var(--u)*.5) solid #e0c9a3;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.8);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.8);text-align:center}
.hf-card .ic{font-size:calc(var(--u)*8)}
.hf-card .nm{font-weight:900;font-size:calc(var(--u)*4.4)}
.hf-card .sb{font-size:calc(var(--u)*3);opacity:.8}
.hf-card .pips{display:flex;gap:calc(var(--u)*.6)}
.hf-card .pip{width:calc(var(--u)*3);height:calc(var(--u)*1.4);border-radius:9px;background:#e0c9a3}
.hf-card .pip.on{background:#f2a51e}
.hf-card .st{font-weight:900;font-size:calc(var(--u)*3.2)}
.hf-land .hf-top{flex-direction:row;justify-content:center;align-items:center;gap:calc(var(--u)*2);top:max(calc(var(--u)*1.4),env(safe-area-inset-top))}
.hf-land .hf-top .hf-bar{width:calc(var(--u)*46);height:calc(var(--u)*5.4)}
.hf-land .hf-top .hf-pill{font-size:calc(var(--u)*3.6)!important;padding:calc(var(--u)*.3) calc(var(--u)*2)}
.hf-land .hf-top .hf-sign{font-size:calc(var(--u)*3.4);white-space:nowrap}
.hf-land .hf-round{width:calc(var(--u)*10);height:calc(var(--u)*10)}
.hf-land .hf-map{grid-template-columns:repeat(8,calc(var(--u)*14))}
.hf-land .hf-map .hf-node{width:calc(var(--u)*13);height:calc(var(--u)*13);font-size:calc(var(--u)*5)}
.hf-land .hf-next{margin-top:calc(var(--u)*3);flex-direction:row;gap:calc(var(--u)*2)}
.hf-sign{display:flex;flex-direction:column;align-items:center;line-height:1.2}
.hf-sign small{font-size:calc(var(--u)*3);font-weight:900;white-space:nowrap}
.hf-sign small.en{font-size:calc(var(--u)*3);font-weight:900;color:#fff}
.hf-next span[dir=ltr],.hf-banner span[dir=ltr]{font-size:1em!important;font-weight:900!important;opacity:1!important}
.hf-next{display:flex;flex-direction:column;align-items:center;margin-top:calc(var(--u)*3.6);font-weight:900;line-height:1.25}
.hf-next b{font-size:calc(var(--u)*4)}
.hf-next span{font-size:calc(var(--u)*3.2);opacity:.75}
.hf-banner{position:absolute;left:50%;top:54%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;width:max-content;max-width:90%;text-align:center;background:rgba(255,247,230,.94);border:calc(var(--u)*.6) solid #c98a3a;border-radius:calc(var(--u)*4);padding:calc(var(--u)*1.6) calc(var(--u)*5);box-shadow:0 calc(var(--u)*.8) 0 #a8692a;pointer-events:none;animation:hfBanner 2.8s ease forwards}
.hf-banner b{font-size:calc(var(--u)*6);font-weight:900}
.hf-banner span{font-size:calc(var(--u)*4);font-weight:800;color:#8a4f1d}
@keyframes hfBanner{0%{opacity:0;scale:.8}12%{opacity:1;scale:1}80%{opacity:1}100%{opacity:0;visibility:hidden}}
.hf-panel{overflow-x:hidden}
.hf-garage{width:min(96%,calc(var(--u)*170));scrollbar-width:thin;scrollbar-color:#c98a3a transparent}
.hf-map{display:grid;grid-template-columns:repeat(4,calc(var(--u)*17));gap:calc(var(--u)*2.4) calc(var(--u)*3);justify-content:center}
.hf-node{width:calc(var(--u)*17);height:calc(var(--u)*17);border-radius:50%;border:calc(var(--u)*.8) solid #fff;background:radial-gradient(circle at 40% 35%,#e9b46a,#b8742e);color:#fff;font-family:inherit;font-weight:900;font-size:calc(var(--u)*6.4);cursor:pointer;box-shadow:0 calc(var(--u)*.8) 0 #8a4f1d;position:relative;display:flex;align-items:center;justify-content:center;text-shadow:0 2px 0 #8a4f1d}
.hf-node.lock{background:radial-gradient(circle at 40% 35%,#e2e2e2,#a8a8a8);box-shadow:0 calc(var(--u)*.8) 0 #7a7a7a}
.hf-node.next{animation:hfPulse2 .8s infinite alternate}
@keyframes hfPulse2{to{transform:scale(1.08)}}
.hf-node .stars{position:absolute;bottom:calc(var(--u)*-4.4);left:50%;transform:translateX(-50%);font-size:calc(var(--u)*3);white-space:nowrap;text-shadow:none}
.hf-logo{font-size:calc(var(--u)*9);font-weight:900;color:#fff;-webkit-text-stroke:calc(var(--u)*.5) #8a4f1d;paint-order:stroke fill;text-shadow:0 calc(var(--u)*.8) 0 #8a4f1d;text-align:center}
.hf-loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5);font-weight:900;color:#f2a51e;background:#bfe8ff}
.hf-stars{font-size:calc(var(--u)*6);letter-spacing:calc(var(--u)*1)}
.hf-stars .off{filter:grayscale(1);opacity:.4}
.hf-made{display:flex;gap:calc(var(--u)*2);flex-wrap:wrap;justify-content:center}
.hf-made div{background:#fff;border:calc(var(--u)*.4) solid #e0c9a3;border-radius:calc(var(--u)*2);padding:calc(var(--u)*1) calc(var(--u)*2);text-align:center;font-weight:900}
.hf-made b{display:block;font-size:calc(var(--u)*4.6)}
.hf-made span{font-size:calc(var(--u)*2.8)}
.hf-soundpill{position:absolute;left:50%;bottom:calc(var(--u)*16);transform:translateX(-50%);z-index:30;min-height:44px;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto}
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
