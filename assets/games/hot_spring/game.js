(()=>{function Et(s,t={},...e){let n=document.createElement(s);for(let[i,r]of Object.entries(t))r==null||r===!1||(i==="class"?n.className=r:i.startsWith("on")?n.addEventListener(i.slice(2).toLowerCase(),r):i==="style"?n.style.cssText=r:n.setAttribute(i,r===!0?"":r));for(let i of e.flat())i!=null&&i!==!1&&n.append(i.nodeType?i:document.createTextNode(String(i)));return n}function Yo(s){let t="ar",e=!1;return{setLang:n=>{t=n==="en"?"en":"ar"},setGirl:n=>{e=!!n},getLang:()=>t,t:n=>{let i=`${n}_${e?"f":"m"}`,r=s[i]?i:n;return s[r]?s[r][t==="en"?1:0]:n},num:n=>t==="en"?String(n):String(n).replace(/[0-9]/g,i=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[i])}}function Zo(s,t,e,n="#ffd23a"){return`
.${s}-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:${e}}
.${s}-root canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.${s}-layer{position:absolute;inset:0;pointer-events:none}
.${s}-layer button,.${s}-layer .${s}-card{pointer-events:auto}
.${s}-top{position:absolute;top:max(calc(var(--u)*2.5),env(safe-area-inset-top));left:calc(var(--u)*3);right:calc(var(--u)*3);display:flex;gap:calc(var(--u)*1.6);direction:ltr;align-items:center;justify-content:space-between}
.${s}-pill{background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.5) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*4);padding:calc(var(--u)*1) calc(var(--u)*3);display:flex;align-items:center;gap:calc(var(--u)*1.4);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4);white-space:nowrap}
.${s}-bar{flex:1;height:calc(var(--u)*2.4);border-radius:99px;background:rgba(0,0,0,.4);border:calc(var(--u)*.35) solid #fff;overflow:hidden;position:relative}
.${s}-bar b{display:block;height:100%;background:linear-gradient(180deg,#7af0d0,#2ab898);border-radius:99px}
.${s}-round{width:calc(var(--u)*10.5);height:calc(var(--u)*10.5);border-radius:50%;font-size:calc(var(--u)*5);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit;background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.5) solid #fff;color:#fff;box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4)}
.${s}-round:active{transform:scale(.94)}
.${s}-hint{position:absolute;left:50%;top:calc(var(--u)*17);transform:translateX(-50%);background:rgba(10,40,60,.78);border:calc(var(--u)*.4) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*3.8);padding:calc(var(--u)*1.2) calc(var(--u)*4);white-space:nowrap;opacity:0;transition:opacity .35s;pointer-events:none;max-width:94%;overflow:hidden;text-overflow:ellipsis}
.${s}-hint.show{opacity:1}
.${s}-dim{position:absolute;inset:0;background:rgba(5,25,40,.55);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*4);box-sizing:border-box;pointer-events:auto}
.${s}-card{background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.7) solid ${n};border-radius:calc(var(--u)*5);padding:calc(var(--u)*3.4) calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);width:calc(var(--u)*80);max-width:100%;max-height:100%;overflow:auto;box-sizing:border-box;color:#fff;box-shadow:0 calc(var(--u)*2) calc(var(--u)*6) rgba(0,10,30,.5)}
.${s}-logo{font-size:calc(var(--u)*10);font-weight:900;color:${n};-webkit-text-stroke:calc(var(--u)*.8) rgba(0,30,50,.9);paint-order:stroke fill;text-align:center;line-height:1.1}
.${s}-title{font-size:calc(var(--u)*8);font-weight:900;color:${n};-webkit-text-stroke:calc(var(--u)*.5) rgba(0,30,50,.8);paint-order:stroke fill;text-align:center;line-height:1.1}
.${s}-small{font-size:calc(var(--u)*3.8);font-weight:700;text-align:center;opacity:.95}
.${s}-stars{font-size:calc(var(--u)*11)}.${s}-stars .off{filter:grayscale(1);opacity:.3}
.${s}-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*5);color:#fff;border:none;border-radius:999px;padding:calc(var(--u)*1.6) calc(var(--u)*6);min-height:calc(var(--u)*11.5);cursor:pointer;background:linear-gradient(180deg,#6ae08a,#2fa85a);box-shadow:0 calc(var(--u)*.9) 0 #1a6a3a,inset 0 calc(var(--u)*.5) 0 rgba(255,255,255,.35);width:100%}
.${s}-btn.alt{background:linear-gradient(180deg,#ff8a6a,#e0502a);box-shadow:0 calc(var(--u)*.9) 0 #902a0a}
.${s}-btn.dark{background:linear-gradient(180deg,#4a9ab8,#2a6a88);box-shadow:0 calc(var(--u)*.9) 0 #0a3a50;font-size:calc(var(--u)*4.2)}
.${s}-btn:active{transform:translateY(calc(var(--u)*.5))}
.${s}-btn:focus-visible,.${s}-round:focus-visible,.${s}-lv:focus-visible,.${s}-bld:focus-visible{outline:calc(var(--u)*.7) solid ${n};outline-offset:calc(var(--u)*.5)}
.${s}-lvs{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.8);width:100%}
.${s}-lv{border:none;font-family:inherit;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.4) calc(var(--u)*.6);color:#fff;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.4);font-size:calc(var(--u)*2.8);background:linear-gradient(180deg,#4ab8d8,#2a78a8);box-shadow:0 calc(var(--u)*.6) 0 #0a3a60;min-height:calc(var(--u)*18)}
.${s}-lv i{font-style:normal;font-size:calc(var(--u)*6.5)}
.${s}-lv.lock{background:linear-gradient(180deg,#b8c4cc,#8a98a4);box-shadow:0 calc(var(--u)*.6) 0 #5a6a78}
.${s}-bot{position:absolute;left:calc(var(--u)*2);right:calc(var(--u)*2);bottom:max(calc(var(--u)*2),env(safe-area-inset-bottom));display:flex;gap:calc(var(--u)*1.6);justify-content:center;direction:ltr;align-items:flex-end}
.${s}-bld{font-family:inherit;font-weight:900;border:calc(var(--u)*.45) solid #fff;border-radius:calc(var(--u)*3);color:#fff;background:linear-gradient(180deg,${t},${e});padding:calc(var(--u)*1) calc(var(--u)*2);min-width:calc(var(--u)*17);font-size:calc(var(--u)*3);display:flex;flex-direction:column;align-items:center;cursor:pointer;gap:calc(var(--u)*.2);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4)}
.${s}-bld i{font-style:normal;font-size:calc(var(--u)*6)}
.${s}-bld.can{background:linear-gradient(180deg,#6ae08a,#2fa85a);animation:${s}pulse 1s infinite}
.${s}-bld.done{opacity:.55;filter:grayscale(.5)}
.${s}-bld small{font-size:calc(var(--u)*2.5);opacity:.95;font-weight:700}
@keyframes ${s}pulse{50%{transform:scale(1.07)}}
@media (orientation:landscape){.${s}-card{width:calc(var(--u)*115);max-width:94vw}.${s}-logo{font-size:calc(var(--u)*8)}.${s}-lvs{grid-template-columns:repeat(8,1fr)}.${s}-lv{min-height:calc(var(--u)*24);font-size:calc(var(--u)*3.2)}}
.${s}-soundpill{position:absolute;left:50%;bottom:calc(var(--u)*22);transform:translateX(-50%);z-index:30;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto}
`}var ss=(s,t,e)=>s<t?t:s>e?e:s;function Ko(s){let t=s>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}var he={w:56,h:40},wt={x:28,y:19,r:4.8},rn={x:28,y:39},pr=[{x:13,y:17,pad:{x:14.5,y:21}},{x:16,y:30,pad:{x:17.5,y:33.5}}],Le={x:44,y:14,door:{x:41.5,y:18}},Li=Array.from({length:10},(s,t)=>{let e=Math.PI*.62+t/10*Math.PI*2;return{x:wt.x+Math.cos(e)*24,y:wt.y+Math.sin(e)*17}}),$n=[2,4,7,11,16,22,29,37,46,56],Pi=Array.from({length:6},(s,t)=>({x:23+t%3*4.2,y:28+Math.floor(t/3)*2.6})),Xc=[-2.55,-.6,2.6,.55,-1.57,1.57,3.14,0],fr=[6,10,16],jo=[1,.6],gr=8,Qo=.06,mr=[{id:"teahouse",cost:12,x:44,y:20,ico:"\u{1F375}"},{id:"stack",cost:18,x:22,y:24.5,ico:"\u{1F392}"},{id:"speed",cost:28,x:9.5,y:23.5,ico:"\u2699\uFE0F"},{id:"mill2",cost:40,x:21.5,y:34,ico:"\u{1FA9A}"},{id:"seats",cost:55,x:35,y:25.5,ico:"\u2668\uFE0F"},{id:"stack2",cost:75,x:22,y:24.5,ico:"\u{1F392}"},{id:"helper",cost:95,x:35.5,y:11,ico:"\u{1F98A}"},{id:"seats2",cost:115,x:35,y:25.5,ico:"\u2668\uFE0F"}],Yc=2.3,Jo=["person","monkey","bear","person","person","monkey"],Ui=class{constructor(t={}){var e;this.rand=Ko((e=t.seed)!=null?e:7),this.easy=!!t.easy,this.me={x:24,y:23,vx:0,vy:0,face:1,stack:0,near:null},this.stackMax=fr[0],this.millPeriod=jo[0],this.mills=[{...pr[0],tray:3,t:0,work:0}],this.heat=.6,this.coins=0,this.coinsTotal=0,this.thawed=0,this.lit=0,this.up=0,this.teahouse=!1,this.seatCount=4,this.seats=Xc.map(n=>({x:wt.x+Math.cos(n)*3.3,y:wt.y+Math.sin(n)*2.7,a:n,guest:null})),this.guests=[],this.piles=[],this.helper=null,this.nextId=1,this.spawnT=1.5,this.time=0,this.pickT=0,this.dropT=0,this.state="play",this.glowT=0,this.events=[]}get nextUpgrade(){return mr[this.up]||null}get soaking(){return this.guests.filter(t=>t.state==="soak").length}get waiting(){return this.guests.filter(t=>t.state==="wait"||t.state==="in").length}get gap(){return Math.max(2.6,6.2-.32*this.lit)}_buy(){let t=this.nextUpgrade;if(!t||this.coins<t.cost)return!1;switch(this.coins-=t.cost,this.up+=1,t.id){case"teahouse":this.teahouse=!0;break;case"stack":this.stackMax=fr[1];break;case"stack2":this.stackMax=fr[2];break;case"speed":this.millPeriod=jo[1];break;case"mill2":this.mills.push({...pr[1],tray:2,t:0,work:0});break;case"seats":this.seatCount=6;break;case"seats2":this.seatCount=8;break;case"helper":this.helper={x:30,y:24,bag:0,mode:"seek",face:1,mill:null,t:0};break;default:break}return this.events.push({type:"buy",id:t.id,x:t.x,y:t.y}),!0}_pile(t,e,n){let i=this.piles.find(r=>Math.hypot(r.x-t,r.y-e)<1.2);i?i.n+=n:this.piles.push({x:t,y:e,n,t:0})}step(t,e={dx:0,dy:0}){if(this.events=[],this.state==="done")return this.events;this.time+=t;let n=this.me,i=Math.hypot(e.dx,e.dy),r=Math.max(4.4,6.4-n.stack*.12);i>.05?(n.vx=e.dx/Math.max(1,i)*r,n.vy=e.dy/Math.max(1,i)*r,Math.abs(e.dx)>.1&&(n.face=Math.sign(e.dx))):(n.vx=0,n.vy=0),n.x=ss(n.x+n.vx*t,1.5,he.w-1.5),n.y=ss(n.y+n.vy*t,1.5,he.h-1.5);let o=n.x-wt.x,a=n.y-wt.y,l=Math.hypot(o,a);l<wt.r-.6&&(n.x=wt.x+o/(l||1)*(wt.r-.6),n.y=wt.y+a/(l||1)*(wt.r-.6)),this._mills(t),this._drop(t),this._heat(t),this._guests(t),this._coins(t),this._helper(t);let c=this.nextUpgrade;for(c&&Math.hypot(n.x-c.x,n.y-c.y)<Yc&&this._buy();this.lit<$n.length&&this.thawed>=$n[this.lit];)this.lit+=1,this.events.push({type:"lantern",i:this.lit-1});return this.state==="play"&&this.lit>=$n.length&&(this.state="glow",this.glowT=0,this.events.push({type:"glow"})),this.state==="glow"&&(this.glowT+=t,this.glowT>3.5&&(this.state="done",this.events.push({type:"done"}))),this.events}_mills(t){let e=this.me;e.near=null;for(let n of this.mills){let r=Math.hypot(e.x-n.pad.x,e.y-n.pad.y)<2.6;if(r&&(e.near=n),n.work=r?1:0,n.tray<gr?(n.t+=t*(r?1.7:1),n.t>=this.millPeriod&&(n.t=0,n.tray+=1,this.events.push({type:"cut",x:n.x,y:n.y}))):n.t=0,r&&e.stack<this.stackMax&&n.tray>0)for(this.pickT+=t;this.pickT>=.07&&n.tray>0&&e.stack<this.stackMax;)this.pickT-=.07,n.tray-=1,e.stack+=1,this.events.push({type:"pick",x:n.pad.x,y:n.pad.y})}e.near||(this.pickT=0)}_drop(t){let e=this.me;if(Math.hypot(e.x-wt.x,e.y-wt.y)<wt.r+1.5&&e.stack>0)for(this.dropT+=t;this.dropT>=.09&&e.stack>0;)this.dropT-=.09,e.stack-=1,this.heat=Math.min(1,this.heat+Qo),this.events.push({type:"drop",x:e.x,y:e.y});else this.dropT=0}_heat(t){let e=this.easy?.6:1;this.heat=ss(this.heat-(.018+.011*this.soaking)*e*t,0,1)}_guests(t){if(this.spawnT-=t,this.spawnT<=0&&this.state==="play")if(this.waiting<Pi.length){let r=Jo[Math.floor(this.rand()*Jo.length)];this.guests.push({id:this.nextId++,kind:r,hue:Math.floor(this.rand()*6),x:rn.x+(this.rand()-.5)*3,y:rn.y+1,frost:1,state:"in",seat:null,qi:0,t:0,face:1,tx:0,ty:0}),this.events.push({type:"arrive"}),this.spawnT=this.gap*(.85+this.rand()*.3)}else this.spawnT=.5;let e=[];for(let r=0;r<this.seatCount;r++)this.seats[r].guest||e.push(this.seats[r]);this.guests.filter(r=>r.state==="in"||r.state==="wait").sort((r,o)=>r.id-o.id).forEach((r,o)=>{if(e.length>0){let a=e.shift();a.guest=r.id,r.seat=a,r.state="toSeat",r.tx=a.x,r.ty=a.y}else r.qi=o,r.tx=Pi[Math.min(o,Pi.length-1)].x,r.ty=Pi[Math.min(o,Pi.length-1)].y});let i=this.easy?1.25:1;for(let r of this.guests){let o=(a,l,c=3.4)=>{let u=Math.hypot(a-r.x,l-r.y);if(u>.05){let h=Math.min(u,c*t);r.x+=(a-r.x)/u*h,r.y+=(l-r.y)/u*h,Math.abs(a-r.x)>.05&&(r.face=Math.sign(a-r.x))}return u};switch(r.state){case"in":case"wait":o(r.tx,r.ty)<.3&&(r.state="wait");break;case"toSeat":o(r.tx,r.ty,3.6)<.25&&(r.state="soak",this.events.push({type:"splash",x:r.x,y:r.y}));break;case"soak":{if(r.frost-=t*(.04+.26*this.heat)*i,r.frost<=0){r.frost=0,this.thawed+=1;let a=Math.atan2(r.seat.y-wt.y,r.seat.x-wt.x);this._pile(wt.x+Math.cos(a)*(wt.r+1.7),wt.y+Math.sin(a)*(wt.r+1.3),3),this.events.push({type:"thaw",x:r.x,y:r.y}),r.seat.guest=null,r.seat=null,r.state=this.teahouse?"toTea":"leave",r.tx=Le.door.x,r.ty=Le.door.y}break}case"toTea":if(!this.teahouse){r.state="leave";break}o(r.tx,r.ty)<.3&&(r.state="tea",r.t=0);break;case"tea":r.t+=t,r.t>3&&(this._pile(Le.door.x+.8,Le.door.y+2.2,3),this.events.push({type:"tea",x:r.x,y:r.y}),r.state="leave");break;case"leave":o(rn.x,rn.y+1.2,3.8)<.3&&(r.state="gone");break;default:break}}this.guests=this.guests.filter(r=>r.state!=="gone")}_coins(t){let e=this.me;for(let n of this.piles)n.t+=t;for(let n=this.piles.length-1;n>=0;n--){let i=this.piles[n];Math.hypot(e.x-i.x,e.y-i.y)<1.9&&(this.coins+=i.n,this.coinsTotal+=i.n,this.events.push({type:"coin",n:i.n,x:i.x,y:i.y}),this.piles.splice(n,1))}}_helper(t){let e=this.helper;if(!e)return;let n=(i,r)=>{let o=Math.hypot(i-e.x,r-e.y);if(o>.01){let a=Math.min(o,4.6*t);e.x+=(i-e.x)/o*a,e.y+=(r-e.y)/o*a,Math.abs(i-e.x)>.05&&(e.face=Math.sign(i-e.x))}return o};if(e.mode==="carry"){if(n(wt.x+.5,wt.y+wt.r+1.2)<.6){for(e.t+=t;e.t>=.12&&e.bag>0;)e.t-=.12,e.bag-=1,this.heat=Math.min(1,this.heat+Qo),this.events.push({type:"drop",x:e.x,y:e.y});e.bag<=0&&(e.mode="seek",e.mill=null)}return}if(!e.mill||e.mill.tray<1){e.mill=null;let i=0;for(let r of this.mills)r!==this.me.near&&r.tray>i&&(i=r.tray,e.mill=r)}if(e.mill){if(n(e.mill.pad.x+.8,e.mill.pad.y)<.7){for(e.t+=t;e.t>=.1&&e.mill.tray>0&&e.bag<4;)e.t-=.1,e.mill.tray-=1,e.bag+=1;(e.bag>=4||e.mill.tray<=0)&&(e.bag>0&&(e.mode="carry"),e.t=0)}}else e.bag>0?e.mode="carry":n(26,26)}};function $o(s){let t=s&&typeof s=="object"?s:{},e=Number(t.bestTime);return{bestTime:Number.isFinite(e)&&e>0?Math.floor(e):0,finished:Math.max(0,Math.floor(Number(t.finished))||0),guests:Math.max(0,Math.floor(Number(t.guests))||0),muted:!!t.muted}}function tl(s,t,e={}){let n=s.prototype.play,i=s.prototype.unlock;function r(o){if(!(o._smp||!o.ctx)){o._smp={};for(let[a,l]of Object.entries(t))try{let c=atob(l.split(",")[1]),u=new Uint8Array(c.length);for(let d=0;d<c.length;d++)u[d]=c.charCodeAt(d);let h=o.ctx.decodeAudioData(u.buffer,d=>{o._smp[a]=d},()=>{});h&&h.catch&&h.catch(()=>{})}catch{}}}i&&(s.prototype.unlock=function(...o){let a=i.apply(this,o);return r(this),a}),s.prototype.play=function(o,a){let l=this.ctx;if(l&&l.state==="running"&&!this.muted&&this.on!==!1){r(this);let c=this._smp&&this._smp[o];if(c){let u=l.createBufferSource(),h=l.createGain();u.buffer=c,h.gain.value=e[o]||.8,u.connect(h),h.connect(this.sfx||this.master||l.destination),u.start(l.currentTime+.005);return}}return n.call(this,o,a)}}function el(s,{gain:t=.5,file:e="music.mp3"}={}){let n=s.prototype.unlock,i=s.prototype.setTune;function r(o){if(o._song||!o.ctx)return;o._song="loading";let a;try{a=new URL(e,document.baseURI).href}catch{return}let l=o.ctx;fetch(a).then(c=>c.ok?c.arrayBuffer():Promise.reject()).then(c=>l.decodeAudioData(c)).then(c=>{if(o.ctx!==l)return;let u=l.createBufferSource(),h=l.createGain();u.buffer=c,u.loop=!0,h.gain.value=t,u.connect(h),h.connect(o.master||l.destination),u.start(),o._song=u,o.music&&o.music.gain&&(o.music.gain.value=0),i&&i.call(o,null)}).catch(()=>{o._song=null})}s.prototype.unlock=function(...o){let a=n?n.apply(this,o):void 0;return r(this),a},i&&(s.prototype.setTune=function(o){if(!this._song)return i.call(this,o)})}var nl={splash:"data:audio/mpeg;base64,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",tea:"data:audio/mpeg;base64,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",lantern:"data:audio/mpeg;base64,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",cut:"data:audio/mpeg;base64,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c9KLF9AAgBAVbg/ifCGHB7s0BEkBnh6xloPg2oMrs/5d0zvBPdu/7qis1tD/k0dbVtkO7AlFK7RdFWuQWhB8WlTQd79VKzyzNxOa61gogN0KKQDyzJcYVMEZAq9g3RlMyrI9NHnynLCONVNHmeGlgGx+dFhVT/Rluy39o7b1V7TMGtfX20IyLNcu+kxBTUUzLjEwMKqqqqr/+zjEloOJ0NMQB5iswS2aYkTzCOCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqBlUIQTonHogwpNEkXgVAJEJAVg8i7IjNafUihP/xdKv2p9P6v//9FUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEqwAI9NUZJhRGgPeNo8w0jChVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEsgPE7B8QQIzAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",glow:"data:audio/mpeg;base64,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",win:"data:audio/mpeg;base64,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"};var Zc="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",Se=null,Ar=!1;function il(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function sl(){il(),Ar=!0;try{if(Se||(Se=document.createElement("audio"),Se.src=Zc,Se.loop=!0,Se.preload="auto",Se.setAttribute("playsinline",""),Se.setAttribute("webkit-playsinline",""),Se.setAttribute("x-webkit-airplay","deny"),Se.volume=.01,Se.addEventListener("pause",()=>{Ar&&!document.hidden&&setTimeout(()=>Ar&&Se.paused&&Se.play().catch(()=>{}),300)})),Se.paused){let s=Se.play();s&&s.catch&&s.catch(()=>{})}}catch{}}function rl(s,t){il();try{s.addEventListener("statechange",()=>{s.state==="interrupted"&&!t()&&!document.hidden&&s.resume().catch(()=>{})})}catch{}}var ye=s=>440*Math.pow(2,(s-69)/12),rs=class{constructor(){this.ctx=null,this.muted=!1,this.tune=null,this.bed=null}unlock(){if(sl(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;rl(e,()=>!1),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n).connect(e.destination);let i=Math.floor(e.sampleRate*1.7),r=e.createBuffer(2,i,e.sampleRate);for(let c=0;c<2;c++){let u=r.getChannelData(c);for(let h=0;h<i;h++)u[h]=(Math.random()*2-1)*Math.pow(1-h/i,2.6)}let o=e.createConvolver();o.buffer=r,this.rev=e.createGain(),this.rev.gain.value=.22,this.rev.connect(o).connect(this.master),this.music=e.createGain(),this.music.gain.value=.35,this.music.connect(this.master),this.music.connect(this.rev),this.sfx=e.createGain(),this.sfx.gain.value=.85,this.sfx.connect(this.master),this.sfx.connect(this.rev);let a=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=a.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;this.noiseBuf=a,this.nextBeat=0,this._timer=setInterval(()=>this._schedule(),40),this.bedName&&this.setBed(this.bedName)}if(this.ctx.state!=="running"){try{let t=this.ctx.createBufferSource();t.buffer=this.ctx.createBuffer(1,1,this.ctx.sampleRate),t.connect(this.ctx.destination),t.start(0)}catch{}try{let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA");t.volume=.01,t.play().catch(()=>{})}catch{}this.ctx.resume()}}get on(){return!!this.ctx&&this.ctx.state==="running"}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}dispose(){if(clearInterval(this._timer),this.setBed(null),this.ctx)try{this.ctx.close()}catch{}this.ctx=null}tone(t,e,n,i,r,o=this.sfx,a=.005){let l=this.ctx;if(!l)return;let c=l.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(r,n+a),c.gain.exponentialRampToValueAtTime(1e-4,n+i);let u=c;if(t==="sawtooth"||t==="square"){let d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.min(9e3,e*6+800),d.Q.value=.7,c.connect(d),u=d}u.connect(o);let h=t==="sine"?[0]:[-6,6];for(let d of h){let p=l.createOscillator();p.type=t,p.frequency.value=e,p.detune.value=d,p.connect(c),p.start(n),p.stop(n+i+.05)}}noise(t,e,n,i="lowpass",r=1e3,o=1,a=this.sfx,l){let c=this.ctx;if(!c)return;let u=c.createBufferSource();u.buffer=this.noiseBuf;let h=c.createBiquadFilter();h.type=i,h.frequency.setValueAtTime(r,t),l&&h.frequency.exponentialRampToValueAtTime(l,t+e),h.Q.value=o;let d=c.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(n,t+Math.min(.03,e/3)),d.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(h).connect(d).connect(a),u.start(t,Math.random()),u.stop(t+e+.05)}slide(t,e,n,i,r,o,a=this.sfx){let l=this.ctx;if(!l)return;let c=l.createOscillator();c.type=t,c.frequency.setValueAtTime(e,i),c.frequency.exponentialRampToValueAtTime(n,i+r);let u=l.createGain();u.gain.setValueAtTime(1e-4,i),u.gain.exponentialRampToValueAtTime(o,i+.02),u.gain.exponentialRampToValueAtTime(1e-4,i+r),c.connect(u).connect(a),c.start(i),c.stop(i+r+.05)}setBed(t){this.bedName=t;let e=this.ctx;if(!e)return;if(this.bed){let l=this.bed;l.g.gain.setTargetAtTime(1e-4,e.currentTime,.2),setTimeout(()=>{try{l.s.stop(),l.lfo.stop()}catch{}},900),this.bed=null}if(!t)return;let n=e.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;let i=e.createBiquadFilter();i.type=t==="wind"?"bandpass":"lowpass",i.frequency.value=t==="wind"?420:520,i.Q.value=t==="wind"?1.4:.6;let r=e.createGain();r.gain.value=1e-4;let o=e.createOscillator();o.frequency.value=t==="wind"?.12:.17;let a=e.createGain();a.gain.value=t==="wind"?.03:.045,o.connect(a).connect(r.gain),n.connect(i).connect(r).connect(this.sfx),n.start(),o.start(),r.gain.setTargetAtTime(t==="wind"?.06:.07,e.currentTime,.5),this.bed={s:n,g:r,lfo:o,f:i}}setTune(t){this.tune=t,this.nextBeat=0,this.loopStart=null}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||!this.tune||this.muted)return;let e=this.tune,n=60/e.tempo;this.loopStart==null&&(this.loopStart=t.currentTime+.1);let i=t.currentTime+.25;for(;this.loopStart+this.nextBeat*n<i;){let r=this.nextBeat%e.beats,o=this.loopStart+this.nextBeat*n;if(o<t.currentTime-.5){this.loopStart=t.currentTime+.1,this.nextBeat=0;break}for(let[a,l,c]of e.notes)Math.abs(a-r)<1e-6&&this.tone(e.wave||"triangle",ye(l),o,c*n*1.4,e.vol||.12,this.music,.01);e.groove!==!1&&!e.noGroove&&this._groove(e,r,o,n),this.nextBeat+=.5}}_groove(t,e,n,i){let r=Math.min(.2,(t.vol||.1)*1.3),o=c=>Math.abs(e-c)<1e-6,a=Math.abs(e-Math.round(e))<1e-6,l=e%4;a&&(l===0||l===2&&t.tempo>=100)&&(this.slide("sine",150,42,n,.17,r*1.9,this.music),this.noise(n,.02,r*.5,"lowpass",900,1,this.music)),a&&(l===1||l===3)&&t.tempo>=100&&this.noise(n,.12,r*.9,"bandpass",1800,.8,this.music),a||this.noise(n,.04,r*.45,"highpass",7e3,1,this.music),(o(0)||a&&l===0&&e%8===0)&&this.tone("sine",55,n,i*1.6,r*1.1,this.music,.02)}};var Kc={tempo:66,beats:16,wave:"sine",vol:.12,notes:[[0,69,1.5],[2,72,1],[3,76,2],[6,74,1],[7,72,1],[8,69,2],[10,67,1],[11,69,2],[14,72,1.5],[0,45,4],[4,50,4],[8,52,4],[12,45,4],[4,81,.5],[12,84,.5]]},ti=class extends rs{play(t){typeof window!="undefined"&&window.__cheerSfx&&window.__cheerSfx(t);let e=this.ctx;if(!e||e.state!=="running"||this.muted)return;let n=e.currentTime;switch(t){case"cut":this.noise(n,.05,.1,"bandpass",1500,4),this.tone("triangle",330+Math.random()*60,n,.07,.05);break;case"pick":this.tone("triangle",ye(76+Math.floor(Math.random()*4)*2),n,.1,.07);break;case"drop":this.noise(n,.2,.09,"lowpass",900,1,void 0,300),this.tone("sine",180,n,.12,.09),this.tone("sine",ye(84),n+.05,.14,.04);break;case"splash":this.noise(n,.35,.12,"bandpass",1100,1.2,void 0,400),this.tone("sine",260,n,.2,.06),this.tone("sine",380,n+.07,.2,.05);break;case"thaw":[0,4,7,12].forEach((i,r)=>this.tone("triangle",ye(74+i),n+r*.07,.3,.1)),this.noise(n,.5,.06,"highpass",3500,.8);break;case"coin":this.tone("square",ye(88),n,.07,.05),this.tone("square",ye(95),n+.07,.16,.05);break;case"tea":this.tone("sine",ye(79),n,.3,.09),this.tone("sine",ye(83),n+.1,.4,.07);break;case"buy":[0,4,7,11,12].forEach((i,r)=>this.tone("triangle",ye(67+i),n+r*.08,.4,.12));break;case"arrive":this.tone("sine",ye(72),n,.15,.05),this.tone("sine",ye(67),n+.12,.2,.05);break;case"lantern":[0,7,12,16].forEach((i,r)=>this.tone("sine",ye(79+i),n+r*.11,.9,.11)),this.noise(n,.4,.05,"highpass",4500,.7);break;case"glow":for(let i=0;i<12;i++)this.tone("sine",ye(72+[0,4,7,12][i%4]+Math.floor(i/4)*5),n+i*.12,.8,.09);break;case"win":[0,4,7,12,16,19,24].forEach((i,r)=>this.tone("triangle",ye(67+i),n+r*.1,.6,.13));break;case"tap":this.tone("sine",640,n,.06,.08);break;default:break}}setMode(t){t==="off"?(this.setBed(null),this.setTune(null)):(this.setBed("wind"),this.setTune(Kc))}};tl(ti,nl);el(ti);var jc={title:["\u064A\u0646\u0627\u0628\u064A\u0639 \u0627\u0644\u0642\u0631\u064A\u0629","Hot Spring Village"],play:["\u064A\u0644\u0627 \u0646\u0628\u062F\u0623","Start"],how:["\u0627\u0633\u062D\u0628 \u0625\u0635\u0628\u0639\u0643 \u0639\u0634\u0627\u0646 \u062A\u0645\u0634\u064A: \u0647\u0627\u062A \u0634\u0631\u0627\u0626\u062D \u0627\u0644\u0632\u0646\u062C\u0628\u064A\u0644 \u0645\u0646 \u0627\u0644\u0645\u0637\u062D\u0646\u0629 \u0648\u062D\u0637\u0647\u0627 \u0641\u064A \u0627\u0644\u064A\u0646\u0628\u0648\u0639 \u0639\u0634\u0627\u0646 \u0627\u0644\u0645\u064A\u0651\u0629 \u062A\u0641\u0636\u0644 \u0633\u062E\u0646\u0629","Drag to walk: bring ginger slices from the mill to the spring to keep the water hot"],goal:["\u0636\u0648\u0651\u064A \u0643\u0644 \u0641\u0648\u0627\u0646\u064A\u0633 \u0627\u0644\u0648\u0627\u062F\u064A!","Light every lantern of the valley!"],exit:["\u062E\u0631\u0648\u062C","Exit"],menu:["\u0627\u0644\u0642\u0627\u0626\u0645\u0629","Menu"],paused:["\u0627\u0633\u062A\u0631\u0627\u062D\u0629","Paused"],resume:["\u0643\u0645\u0651\u0644","Continue"],again:["\u0627\u0644\u0639\u0628 \u062A\u0627\u0646\u064A","Play again"],mill:["\u0631\u0648\u062D \u0644\u0644\u0645\u0637\u062D\u0646\u0629 \u0639\u0634\u0627\u0646 \u062A\u0627\u062E\u062F \u0634\u0631\u0627\u0626\u062D \u0632\u0646\u062C\u0628\u064A\u0644","Go to the mill to pick up ginger slices"],toSpring:["\u0648\u0635\u0651\u0644 \u0627\u0644\u0634\u0631\u0627\u0626\u062D \u0644\u0644\u064A\u0646\u0628\u0648\u0639 ","Take the slices to the spring "],cooling:["\u0627\u0644\u064A\u0646\u0628\u0648\u0639 \u0628\u064A\u0628\u0631\u062F! \u0647\u0627\u062A \u0634\u0631\u0627\u0626\u062D","The spring is cooling! Bring slices"],coins:["\u0627\u062C\u0645\u0639 \u0627\u0644\u0639\u0645\u0644\u0627\u062A \u0627\u0644\u0644\u064A \u0633\u0627\u0628\u0647\u0627 \u0627\u0644\u0636\u064A\u0648\u0641","Pick up the coins the guests left"],pad:["\u0642\u0641 \u0639\u0644\u0649 \u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0645\u0636\u064A\u0621 \u0639\u0634\u0627\u0646 \u062A\u0634\u062A\u0631\u064A","Stand on the glowing spot to buy"],need:["\u0645\u062D\u062A\u0627\u062C \u0639\u0645\u0644\u0627\u062A \u0623\u0643\u062A\u0631","Need more coins"],guestIn:["\u0636\u064A\u0641 \u062C\u062F\u064A\u062F \u0648\u0635\u0644 \u0645\u062A\u062C\u0645\u062F ","A frozen guest arrived "],lantern:["\u0641\u0627\u0646\u0648\u0633 \u062C\u062F\u064A\u062F \u0627\u062A\u0646\u0648\u0651\u0631! ","A new lantern is lit! "],bought:["\u0627\u062A\u0641\u062A\u062D","Opened"],glow:["\u0627\u0644\u0648\u0627\u062F\u064A \u0643\u0644\u0647 \u062F\u0641\u064A! ","The whole valley is warm! "],done:["\u0627\u0644\u0648\u0627\u062F\u064A \u062F\u0641\u064A!","The valley is warm!"],doneText:["\u0646\u0648\u0631\u062A \u0643\u0644 \u0627\u0644\u0641\u0648\u0627\u0646\u064A\u0633 \u0648\u0633\u062E\u0651\u0646\u062A \u0627\u0644\u064A\u0646\u0627\u0628\u064A\u0639. \u0627\u0644\u0636\u064A\u0648\u0641 \u0633\u0639\u062F\u0627\u0621!","Every lantern is lit and the springs are warm. The guests are happy!"],guests:["\u0636\u064A\u0648\u0641 \u0627\u062A\u062F\u0641\u0648\u0627","Guests warmed"],time:["\u0627\u0644\u0648\u0642\u062A","Time"],best:["\u0623\u0633\u0631\u0639 \u0648\u0642\u062A","Best time"],stack:["\u0634\u0631\u0627\u0626\u062D","Slices"],teahouse:["\u0628\u064A\u062A \u0627\u0644\u0634\u0627\u064A","Tea house"],stack1:["\u0634\u0646\u0637\u0629 \u0623\u0643\u0628\u0631","Bigger pack"],stack2:["\u0634\u0646\u0637\u0629 \u0623\u0643\u0628\u0631 \u0643\u0645\u0627\u0646","Even bigger pack"],speed:["\u0645\u0637\u062D\u0646\u0629 \u0623\u0633\u0631\u0639","Faster mill"],mill2:["\u0645\u0637\u062D\u0646\u0629 \u062A\u0627\u0646\u064A\u0629","Second mill"],seats:["\u0623\u0645\u0627\u0643\u0646 \u0623\u0643\u062A\u0631 \u0641\u064A \u0627\u0644\u064A\u0646\u0628\u0648\u0639","More seats in the spring"],seats2:["\u0623\u0645\u0627\u0643\u0646 \u0623\u0643\u062A\u0631 \u0643\u0645\u0627\u0646","Even more seats"],helper:["\u062B\u0639\u0644\u0628 \u0645\u0633\u0627\u0639\u062F","Helper fox"],win_m:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0648\u0631! ","Well done! "],win_f:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0631\u0629! ","Well done! "],sound:[" \u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A"," Tap here for sound"],min:["\u062F","m"],sec:["\u062B","s"]},{setLang:al,setGirl:ol,getLang:ll,t:Wt,num:He}=Yo(jc);var Mo="170";var Qc=0,cl=1,Jc=2;var fc=1,$c=2,un=3,Rn=0,we=1,fn=2,wn=0,mi=1,hl=2,ul=3,dl=4,th=5,kn=100,eh=101,nh=102,ih=103,sh=104,rh=200,ah=201,oh=202,lh=203,Jr=204,$r=205,ch=206,hh=207,uh=208,dh=209,fh=210,ph=211,gh=212,mh=213,Ah=214,ta=0,ea=1,na=2,Ci=3,ia=4,sa=5,ra=6,aa=7,pc=0,xh=1,yh=2,Tn=0,Ch=1,vh=2,_h=3,Ih=4,Mh=5,Sh=6,bh=7;var gc=300,vi=301,_i=302,oa=303,la=304,ar=306,ca=1e3,Wn=1001,ha=1002,Ze=1003,Eh=1004;var as=1005;var Je=1006,xr=1007;var Xn=1008;var An=1009,mc=1010,Ac=1011,Xi=1012,So=1013,Yn=1014,pn=1015,Ji=1016,bo=1017,Eo=1018,Ii=1020,xc=35902,yc=1021,Cc=1022,Ye=1023,vc=1024,_c=1025,Ai=1026,Mi=1027,Ic=1028,wo=1029,Mc=1030,To=1031;var Ro=1033,Ts=33776,Rs=33777,qs=33778,Vs=33779,ua=35840,da=35841,fa=35842,pa=35843,ga=36196,ma=37492,Aa=37496,xa=37808,ya=37809,Ca=37810,va=37811,_a=37812,Ia=37813,Ma=37814,Sa=37815,ba=37816,Ea=37817,wa=37818,Ta=37819,Ra=37820,qa=37821,Ps=36492,Va=36494,Pa=36495,Sc=36283,Ua=36284,La=36285,Da=36286;var Us=2300,Na=2301,yr=2302,fl=2400,pl=2401,gl=2402;var wh=3200,Th=3201;var bc=0,Rh=1,En="",Ne="srgb",Ti="srgb-linear",or="linear",Kt="srgb";var ei=7680;var ml=519,qh=512,Vh=513,Ph=514,Ec=515,Uh=516,Lh=517,Dh=518,Nh=519,Al=35044;var xl="300 es",gn=2e3,Ls=2001,qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cr=Math.PI/180,Fa=180/Math.PI;function $i(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[s&255]+Ae[s>>8&255]+Ae[s>>16&255]+Ae[s>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function Fh(s,t){return(s%t+t)%t}function vr(s,t,e){return(1-e)*s+e*t}function Di(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function be(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ft=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],m=n[8],A=i[0],g=i[3],f=i[6],M=i[1],S=i[4],v=i[7],L=i[2],b=i[5],E=i[8];return r[0]=o*A+a*M+l*L,r[3]=o*g+a*S+l*b,r[6]=o*f+a*v+l*E,r[1]=c*A+u*M+h*L,r[4]=c*g+u*S+h*b,r[7]=c*f+u*v+h*E,r[2]=d*A+p*M+m*L,r[5]=d*g+p*S+m*b,r[8]=d*f+p*v+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,m=e*h+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return t[0]=h*A,t[1]=(i*c-u*n)*A,t[2]=(a*n-i*o)*A,t[3]=d*A,t[4]=(u*e-i*l)*A,t[5]=(i*r-a*e)*A,t[6]=p*A,t[7]=(n*l-c*e)*A,t[8]=(o*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_r.makeScale(t,e)),this}rotate(t){return this.premultiply(_r.makeRotation(-t)),this}translate(t,e){return this.premultiply(_r.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_r=new Vt;function wc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ds(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bh(){let s=Ds("canvas");return s.style.display="block",s}var yl={};function Oi(s){s in yl||(yl[s]=!0,console.warn(s))}function zh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Oh(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function kh(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ht={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Kt&&(s.r=mn(s.r),s.g=mn(s.g),s.b=mn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Kt&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===En?or:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Cl=[.64,.33,.3,.6,.15,.06],vl=[.2126,.7152,.0722],_l=[.3127,.329],Il=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ml=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ht.define({[Ti]:{primaries:Cl,whitePoint:_l,transfer:or,toXYZ:Il,fromXYZ:Ml,luminanceCoefficients:vl,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Cl,whitePoint:_l,transfer:Kt,toXYZ:Il,fromXYZ:Ml,luminanceCoefficients:vl,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});var ni,Ba=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ni===void 0&&(ni=Ds("canvas")),ni.width=t.width,ni.height=t.height;let n=ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=mn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mn(e[n]/255)*255):e[n]=mn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hh=0,Ns=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ir(i[o].image)):r.push(Ir(i[o]))}else r=Ir(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ir(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Ba.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gh=0,Be=class s extends qn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Wn,i=Wn,r=Je,o=Xn,a=Ye,l=An,c=s.DEFAULT_ANISOTROPY,u=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=$i(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ca:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ca:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=gc;Be.DEFAULT_ANISOTROPY=1;var re=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],m=l[9],A=l[2],g=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-A)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+A)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(p+1)/2,L=(f+1)/2,b=(u+d)/4,E=(h+A)/4,P=(m+g)/4;return S>v&&S>L?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=b/n,r=E/n):v>L?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=P/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=E/r,i=P/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(h-A)*(h-A)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(h-A)/M,this.z=(d-u)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ns(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fs=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],p=r[o+1],m=r[o+2],A=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=A;return}if(h!==A||l!==d||c!==p||u!==m){let g=1-a,f=l*d+c*p+u*m+h*A,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let L=Math.sqrt(S),b=Math.atan2(L,f*M);g=Math.sin(g*b)/L,a=Math.sin(a*b)/L}let v=a*M;if(l=l*g+d*v,c=c*g+p*v,u=u*g+m*v,h=h*g+A*v,g===1-a){let L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*p-c*d,t[e+1]=l*m+u*d+c*h-a*p,t[e+2]=c*m+u*p+a*d-l*h,t[e+3]=u*m-a*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),p=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h-d*p*m;break;case"YXZ":this._x=d*u*h+c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h+d*p*m;break;case"ZXY":this._x=d*u*h-c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h-d*p*m;break;case"ZYX":this._x=d*u*h-c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h+d*p*m;break;case"YZX":this._x=d*u*h+c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h-d*p*m;break;case"XZY":this._x=d*u*h-c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mr.copy(this).projectOnVector(t),this.sub(Mr)}reflect(t){return this.sub(Mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mr=new U,Sl=new Vn,Zn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ge.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ge.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ge.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ge):Ge.fromBufferAttribute(r,o),Ge.applyMatrix4(t.matrixWorld),this.expandByPoint(Ge);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),os.copy(n.boundingBox)),os.applyMatrix4(t.matrixWorld),this.union(os)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ge),Ge.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ni),ls.subVectors(this.max,Ni),ii.subVectors(t.a,Ni),si.subVectors(t.b,Ni),ri.subVectors(t.c,Ni),vn.subVectors(si,ii),_n.subVectors(ri,si),Ln.subVectors(ii,ri);let e=[0,-vn.z,vn.y,0,-_n.z,_n.y,0,-Ln.z,Ln.y,vn.z,0,-vn.x,_n.z,0,-_n.x,Ln.z,0,-Ln.x,-vn.y,vn.x,0,-_n.y,_n.x,0,-Ln.y,Ln.x,0];return!Sr(e,ii,si,ri,ls)||(e=[1,0,0,0,1,0,0,0,1],!Sr(e,ii,si,ri,ls))?!1:(cs.crossVectors(vn,_n),e=[cs.x,cs.y,cs.z],Sr(e,ii,si,ri,ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ge).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ge).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},an=[new U,new U,new U,new U,new U,new U,new U,new U],Ge=new U,os=new Zn,ii=new U,si=new U,ri=new U,vn=new U,_n=new U,Ln=new U,Ni=new U,ls=new U,cs=new U,Dn=new U;function Sr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Dn.fromArray(s,r);let a=i.x*Math.abs(Dn.x)+i.y*Math.abs(Dn.y)+i.z*Math.abs(Dn.z),l=t.dot(Dn),c=e.dot(Dn),u=n.dot(Dn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Wh=new Zn,Fi=new U,br=new U,Yi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fi.subVectors(t,this.center);let e=Fi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fi.copy(t.center).add(br)),this.expandByPoint(Fi.copy(t.center).sub(br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},on=new U,Er=new U,hs=new U,In=new U,wr=new U,us=new U,Tr=new U,ka=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Er.copy(t).add(e).multiplyScalar(.5),hs.copy(e).sub(t).normalize(),In.copy(this.origin).sub(Er);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hs),a=In.dot(this.direction),l=-In.dot(hs),c=In.lengthSq(),u=Math.abs(1-o*o),h,d,p,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let A=1/u;h*=A,d*=A,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Er).addScaledVector(hs,d),p}intersectSphere(t,e){on.subVectors(t.center,this.origin);let n=on.dot(this.direction),i=on.dot(on)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,n,i,r){wr.subVectors(e,t),us.subVectors(n,t),Tr.crossVectors(wr,us);let o=this.direction.dot(Tr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;In.subVectors(this.origin,t);let l=a*this.direction.dot(us.crossVectors(In,us));if(l<0)return null;let c=a*this.direction.dot(wr.cross(In));if(c<0||l+c>o)return null;let u=-a*In.dot(Tr);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class s{constructor(t,e,n,i,r,o,a,l,c,u,h,d,p,m,A,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,h,d,p,m,A,g)}set(t,e,n,i,r,o,a,l,c,u,h,d,p,m,A,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=m,f[11]=A,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ai.setFromMatrixColumn(t,0).length(),r=1/ai.setFromMatrixColumn(t,1).length(),o=1/ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,p=o*h,m=a*u,A=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+m*c,e[5]=d-A*c,e[9]=-a*l,e[2]=A-d*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,m=c*u,A=c*h;e[0]=d+A*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-m,e[6]=A+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,m=c*u,A=c*h;e[0]=d-A*a,e[4]=-o*h,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*u,e[9]=A-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,p=o*h,m=a*u,A=a*h;e[0]=l*u,e[4]=m*c-p,e[8]=d*c+A,e[1]=l*h,e[5]=A*c+d,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,m=a*l,A=a*c;e[0]=l*u,e[4]=A-d*h,e[8]=m*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+m,e[10]=d-A*h}else if(t.order==="XZY"){let d=o*l,p=o*c,m=a*l,A=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+A,e[5]=o*u,e[9]=p*h-m,e[2]=m*h-p,e[6]=a*u,e[10]=A*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xh,t,Yh)}lookAt(t,e,n){let i=this.elements;return Re.subVectors(t,e),Re.lengthSq()===0&&(Re.z=1),Re.normalize(),Mn.crossVectors(n,Re),Mn.lengthSq()===0&&(Math.abs(n.z)===1?Re.x+=1e-4:Re.z+=1e-4,Re.normalize(),Mn.crossVectors(n,Re)),Mn.normalize(),ds.crossVectors(Re,Mn),i[0]=Mn.x,i[4]=ds.x,i[8]=Re.x,i[1]=Mn.y,i[5]=ds.y,i[9]=Re.y,i[2]=Mn.z,i[6]=ds.z,i[10]=Re.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],m=n[2],A=n[6],g=n[10],f=n[14],M=n[3],S=n[7],v=n[11],L=n[15],b=i[0],E=i[4],P=i[8],_=i[12],C=i[1],w=i[5],z=i[9],B=i[13],H=i[2],K=i[6],G=i[10],$=i[14],k=i[3],it=i[7],ct=i[11],Ct=i[15];return r[0]=o*b+a*C+l*H+c*k,r[4]=o*E+a*w+l*K+c*it,r[8]=o*P+a*z+l*G+c*ct,r[12]=o*_+a*B+l*$+c*Ct,r[1]=u*b+h*C+d*H+p*k,r[5]=u*E+h*w+d*K+p*it,r[9]=u*P+h*z+d*G+p*ct,r[13]=u*_+h*B+d*$+p*Ct,r[2]=m*b+A*C+g*H+f*k,r[6]=m*E+A*w+g*K+f*it,r[10]=m*P+A*z+g*G+f*ct,r[14]=m*_+A*B+g*$+f*Ct,r[3]=M*b+S*C+v*H+L*k,r[7]=M*E+S*w+v*K+L*it,r[11]=M*P+S*z+v*G+L*ct,r[15]=M*_+S*B+v*$+L*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],m=t[3],A=t[7],g=t[11],f=t[15];return m*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*p-n*l*p)+A*(+e*l*p-e*c*d+r*o*d-i*o*p+i*c*u-r*l*u)+g*(+e*c*h-e*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+f*(-i*a*u-e*l*h+e*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],m=t[12],A=t[13],g=t[14],f=t[15],M=h*g*c-A*d*c+A*l*p-a*g*p-h*l*f+a*d*f,S=m*d*c-u*g*c-m*l*p+o*g*p+u*l*f-o*d*f,v=u*A*c-m*h*c+m*a*p-o*A*p-u*a*f+o*h*f,L=m*h*l-u*A*l-m*a*d+o*A*d+u*a*g-o*h*g,b=e*M+n*S+i*v+r*L;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=M*E,t[1]=(A*d*r-h*g*r-A*i*p+n*g*p+h*i*f-n*d*f)*E,t[2]=(a*g*r-A*l*r+A*i*c-n*g*c-a*i*f+n*l*f)*E,t[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*p-n*l*p)*E,t[4]=S*E,t[5]=(u*g*r-m*d*r+m*i*p-e*g*p-u*i*f+e*d*f)*E,t[6]=(m*l*r-o*g*r-m*i*c+e*g*c+o*i*f-e*l*f)*E,t[7]=(o*d*r-u*l*r+u*i*c-e*d*c-o*i*p+e*l*p)*E,t[8]=v*E,t[9]=(m*h*r-u*A*r-m*n*p+e*A*p+u*n*f-e*h*f)*E,t[10]=(o*A*r-m*a*r+m*n*c-e*A*c-o*n*f+e*a*f)*E,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*p-e*a*p)*E,t[12]=L*E,t[13]=(u*A*i-m*h*i+m*n*d-e*A*d-u*n*g+e*h*g)*E,t[14]=(m*a*i-o*A*i-m*n*l+e*A*l+o*n*g-e*a*g)*E,t[15]=(o*h*i-u*a*i+u*n*l-e*h*l-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,m=r*h,A=o*u,g=o*h,f=a*h,M=l*c,S=l*u,v=l*h,L=n.x,b=n.y,E=n.z;return i[0]=(1-(A+f))*L,i[1]=(p+v)*L,i[2]=(m-S)*L,i[3]=0,i[4]=(p-v)*b,i[5]=(1-(d+f))*b,i[6]=(g+M)*b,i[7]=0,i[8]=(m+S)*E,i[9]=(g-M)*E,i[10]=(1-(d+A))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ai.set(i[0],i[1],i[2]).length(),o=ai.set(i[4],i[5],i[6]).length(),a=ai.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],We.copy(this);let c=1/r,u=1/o,h=1/a;return We.elements[0]*=c,We.elements[1]*=c,We.elements[2]*=c,We.elements[4]*=u,We.elements[5]*=u,We.elements[6]*=u,We.elements[8]*=h,We.elements[9]*=h,We.elements[10]*=h,e.setFromRotationMatrix(We),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=gn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(a===gn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ls)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=gn){let l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(o-r),d=(e+t)*c,p=(n+i)*u,m,A;if(a===gn)m=(o+r)*h,A=-2*h;else if(a===Ls)m=r*h,A=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=A,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ai=new U,We=new ae,Xh=new U(0,0,0),Yh=new U(1,1,1),Mn=new U,ds=new U,Re=new U,bl=new ae,El=new Vn,$e=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return El.setFromEuler(this),this.setFromQuaternion(El,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$e.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zh=0,wl=new U,oi=new Vn,ln=new ae,fs=new U,Bi=new U,Kh=new U,jh=new Vn,Tl=new U(1,0,0),Rl=new U(0,1,0),ql=new U(0,0,1),Vl={type:"added"},Qh={type:"removed"},li={type:"childadded",child:null},Rr={type:"childremoved",child:null},_e=class s extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new $e,n=new Vn,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new Vt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.multiply(oi),this}rotateOnWorldAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.premultiply(oi),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(Rl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return wl.copy(t).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(Rl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fs.copy(t):fs.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Bi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Bi,fs,this.up):ln.lookAt(fs,Bi,this.up),this.quaternion.setFromRotationMatrix(ln),i&&(ln.extractRotation(i.matrixWorld),oi.setFromRotationMatrix(ln),this.quaternion.premultiply(oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vl),li.child=t,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qh),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vl),li.child=t,this.dispatchEvent(li),li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,t,Kh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};_e.DEFAULT_UP=new U(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=new U,cn=new U,qr=new U,hn=new U,ci=new U,hi=new U,Pl=new U,Vr=new U,Pr=new U,Ur=new U,Lr=new re,Dr=new re,Nr=new re,Hn=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Xe.subVectors(t,e),i.cross(Xe);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Xe.subVectors(i,e),cn.subVectors(n,e),qr.subVectors(t,e);let o=Xe.dot(Xe),a=Xe.dot(cn),l=Xe.dot(qr),c=cn.dot(cn),u=cn.dot(qr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hn.x),l.addScaledVector(o,hn.y),l.addScaledVector(a,hn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Lr.setScalar(0),Dr.setScalar(0),Nr.setScalar(0),Lr.fromBufferAttribute(t,e),Dr.fromBufferAttribute(t,n),Nr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Lr,r.x),o.addScaledVector(Dr,r.y),o.addScaledVector(Nr,r.z),o}static isFrontFacing(t,e,n,i){return Xe.subVectors(n,e),cn.subVectors(t,e),Xe.cross(cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xe.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Xe.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ci.subVectors(i,n),hi.subVectors(r,n),Vr.subVectors(t,n);let l=ci.dot(Vr),c=hi.dot(Vr);if(l<=0&&c<=0)return e.copy(n);Pr.subVectors(t,i);let u=ci.dot(Pr),h=hi.dot(Pr);if(u>=0&&h<=u)return e.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ci,o);Ur.subVectors(t,r);let p=ci.dot(Ur),m=hi.dot(Ur);if(m>=0&&p<=m)return e.copy(r);let A=p*c-l*m;if(A<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(hi,a);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return Pl.subVectors(r,i),a=(h-u)/(h-u+(p-m)),e.copy(i).addScaledVector(Pl,a);let f=1/(g+A+d);return o=A*f,a=d*f,e.copy(n).addScaledVector(ci,o).addScaledVector(hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Fr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Ht.workingColorSpace){if(t=Fh(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fr(o,r,t+1/3),this.g=Fr(o,r,t),this.b=Fr(o,r,t-1/3)}return Ht.toWorkingColorSpace(this,i),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=Tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mn(t.r),this.g=mn(t.g),this.b=mn(t.b),this}copyLinearToSRGB(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Ht.fromWorkingColorSpace(xe.copy(this),t),Math.round(ge(xe.r*255,0,255))*65536+Math.round(ge(xe.g*255,0,255))*256+Math.round(ge(xe.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.fromWorkingColorSpace(xe.copy(this),e);let n=xe.r,i=xe.g,r=xe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(xe.copy(this),e),t.r=xe.r,t.g=xe.g,t.b=xe.b,t}getStyle(t=Ne){Ht.fromWorkingColorSpace(xe.copy(this),t);let e=xe.r,n=xe.g,i=xe.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(ps);let n=vr(Sn.h,ps.h,e),i=vr(Sn.s,ps.s,e),r=vr(Sn.l,ps.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xe=new zt;zt.NAMES=Tc;var Jh=0,Kn=class extends qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=$i(),this.name="",this.blending=mi,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=$r,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ei,this.stencilZFail=ei,this.stencilZPass=ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Si=class extends Kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var le=new U,gs=new ft,Fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gs.fromBufferAttribute(this,e),gs.applyMatrix3(t),this.setXY(e,gs.x,gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix3(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix4(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyNormalMatrix(t),this.setXYZ(e,le.x,le.y,le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.transformDirection(t),this.setXYZ(e,le.x,le.y,le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),i=be(i,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Al&&(t.usage=this.usage),t}};var zs=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Os=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},$h=0,De=new ae,Br=new _e,ui=new U,qe=new Zn,zi=new Zn,fe=new U,tn=class s extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wc(t)?Os:zs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return De.makeRotationFromQuaternion(t),this.applyMatrix4(De),this}rotateX(t){return De.makeRotationX(t),this.applyMatrix4(De),this}rotateY(t){return De.makeRotationY(t),this.applyMatrix4(De),this}rotateZ(t){return De.makeRotationZ(t),this.applyMatrix4(De),this}translate(t,e,n){return De.makeTranslation(t,e,n),this.applyMatrix4(De),this}scale(t,e,n){return De.makeScale(t,e,n),this.applyMatrix4(De),this}lookAt(t){return Br.lookAt(t),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ui).negate(),this.translate(ui.x,ui.y,ui.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(fe.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(fe),fe.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(fe)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zi.setFromBufferAttribute(a),this.morphTargetsRelative?(fe.addVectors(qe.min,zi.min),qe.expandByPoint(fe),fe.addVectors(qe.max,zi.max),qe.expandByPoint(fe)):(qe.expandByPoint(zi.min),qe.expandByPoint(zi.max))}qe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)fe.fromBufferAttribute(a,c),l&&(ui.fromBufferAttribute(t,c),fe.add(ui)),i=Math.max(i,n.distanceToSquared(fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;let c=new U,u=new U,h=new U,d=new ft,p=new ft,m=new ft,A=new U,g=new U;function f(P,_,C){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,C),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,_),m.fromBufferAttribute(r,C),u.sub(c),h.sub(c),p.sub(d),m.sub(d);let w=1/(p.x*m.y-m.x*p.y);isFinite(w)&&(A.copy(u).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(w),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(w),a[P].add(A),a[_].add(A),a[C].add(A),l[P].add(g),l[_].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,_=M.length;P<_;++P){let C=M[P],w=C.start,z=C.count;for(let B=w,H=w+z;B<H;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new U,v=new U,L=new U,b=new U;function E(P){L.fromBufferAttribute(i,P),b.copy(L);let _=a[P];S.copy(_),S.sub(L.multiplyScalar(L.dot(_))).normalize(),v.crossVectors(b,_);let w=v.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,w)}for(let P=0,_=M.length;P<_;++P){let C=M[P],w=C.start,z=C.count;for(let B=w,H=w+z;B<H;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),A=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,A),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fe.fromBufferAttribute(t,e),fe.normalize(),t.setXYZ(e,fe.x,fe.y,fe.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,m=0;for(let A=0,g=l.length;A<g;A++){a.isInterleavedBufferAttribute?p=l[A]*a.data.stride+a.offset:p=l[A]*u;for(let f=0;f<u;f++)d[m++]=c[p++]}return new Fe(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ul=new ae,Nn=new ka,ms=new Yi,Ll=new U,As=new U,xs=new U,ys=new U,zr=new U,Cs=new U,Dl=new U,vs=new U,ve=class extends _e{constructor(t=new tn,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Cs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(zr.fromBufferAttribute(h,t),o?Cs.addScaledVector(zr,u):Cs.addScaledVector(zr.sub(e),u))}e.add(Cs)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(r),Nn.copy(t.ray).recast(t.near),!(ms.containsPoint(Nn.origin)===!1&&(Nn.intersectSphere(ms,Ll)===null||Nn.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Ul.copy(r).invert(),Nn.copy(t.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&Nn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Nn)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,A=d.length;m<A;m++){let g=d[m],f=o[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=M,L=S;v<L;v+=3){let b=a.getX(v),E=a.getX(v+1),P=a.getX(v+2);i=_s(this,f,t,n,c,u,h,b,E,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),A=Math.min(a.count,p.start+p.count);for(let g=m,f=A;g<f;g+=3){let M=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);i=_s(this,o,t,n,c,u,h,M,S,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,A=d.length;m<A;m++){let g=d[m],f=o[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=M,L=S;v<L;v+=3){let b=v,E=v+1,P=v+2;i=_s(this,f,t,n,c,u,h,b,E,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),A=Math.min(l.count,p.start+p.count);for(let g=m,f=A;g<f;g+=3){let M=g,S=g+1,v=g+2;i=_s(this,o,t,n,c,u,h,M,S,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function tu(s,t,e,n,i,r,o,a){let l;if(t.side===we?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Rn,a),l===null)return null;vs.copy(a),vs.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(vs);return c<e.near||c>e.far?null:{distance:c,point:vs.clone(),object:s}}function _s(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,As),s.getVertexPosition(l,xs),s.getVertexPosition(c,ys);let u=tu(s,t,e,n,As,xs,ys,Dl);if(u){let h=new U;Hn.getBarycoord(Dl,As,xs,ys,h),i&&(u.uv=Hn.getInterpolatedAttribute(i,a,l,c,h,new ft)),r&&(u.uv1=Hn.getInterpolatedAttribute(r,a,l,c,h,new ft)),o&&(u.normal=Hn.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Hn.getNormal(As,xs,ys,d.normal),u.face=d,u.barycoord=h}return u}var Zi=class s extends tn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(h,2));function m(A,g,f,M,S,v,L,b,E,P,_){let C=v/E,w=L/P,z=v/2,B=L/2,H=b/2,K=E+1,G=P+1,$=0,k=0,it=new U;for(let ct=0;ct<G;ct++){let Ct=ct*w-B;for(let Lt=0;Lt<K;Lt++){let jt=Lt*C-z;it[A]=jt*M,it[g]=Ct*S,it[f]=H,c.push(it.x,it.y,it.z),it[A]=0,it[g]=0,it[f]=b>0?1:-1,u.push(it.x,it.y,it.z),h.push(Lt/E),h.push(1-ct/P),$+=1}}for(let ct=0;ct<P;ct++)for(let Ct=0;Ct<E;Ct++){let Lt=d+Ct+K*ct,jt=d+Ct+K*(ct+1),X=d+(Ct+1)+K*(ct+1),tt=d+(Ct+1)+K*ct;l.push(Lt,jt,tt),l.push(jt,X,tt),k+=6}a.addGroup(p,k,_),p+=k,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ce(s){let t={};for(let e=0;e<s.length;e++){let n=bi(s[e]);for(let i in n)t[i]=n[i]}return t}function eu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var nu={clone:bi,merge:Ce},iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iu,this.fragmentShader=su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bi(t.uniforms),this.uniformsGroups=eu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ks=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bn=new U,Nl=new ft,Fl=new ft,Ve=class extends ks{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bn.x,bn.y).multiplyScalar(-t/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bn.x,bn.y).multiplyScalar(-t/bn.z)}getViewSize(t,e){return this.getViewBounds(t,Nl,Fl),e.subVectors(Fl,Nl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},di=-90,fi=1,Ha=class extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ve(di,fi,t,e);i.layers=this.layers,this.add(i);let r=new Ve(di,fi,t,e);r.layers=this.layers,this.add(r);let o=new Ve(di,fi,t,e);o.layers=this.layers,this.add(o);let a=new Ve(di,fi,t,e);a.layers=this.layers,this.add(a);let l=new Ve(di,fi,t,e);l.layers=this.layers,this.add(l);let c=new Ve(di,fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=A,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Hs=class extends Be{constructor(t,e,n,i,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:vi,super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ga=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Hs(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Zi(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:we,blending:wn});r.uniforms.tEquirect.value=e;let o=new ve(i,r),a=e.minFilter;return e.minFilter===Xn&&(e.minFilter=Je),new Ha(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Or=new U,ru=new U,au=new Vt,dn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Or.subVectors(n,e).cross(ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Or),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||au.getNormalMatrix(t),i=this.coplanarPoint(Or).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fn=new Yi,Is=new U,Ki=class{constructor(t=new dn,e=new dn,n=new dn,i=new dn,r=new dn,o=new dn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],p=i[8],m=i[9],A=i[10],g=i[11],f=i[12],M=i[13],S=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,g-p,v-f).normalize(),n[1].setComponents(l+r,d+c,g+p,v+f).normalize(),n[2].setComponents(l+o,d+u,g+m,v+M).normalize(),n[3].setComponents(l-o,d-u,g-m,v-M).normalize(),n[4].setComponents(l-a,d-h,g-A,v-S).normalize(),e===gn)n[5].setComponents(l+a,d+h,g+A,v+S).normalize();else if(e===Ls)n[5].setComponents(a,h,A,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){return Fn.center.set(0,0,0),Fn.radius=.7071067811865476,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Is.x=i.normal.x>0?t.max.x:t.min.x,Is.y=i.normal.y>0?t.max.y:t.min.y,Is.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Is)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qc(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ou(s){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){let m=h[d],A=h[p];A.start<=m.start+m.count+1?m.count=Math.max(m.count,A.start+A.count-m.start):(++d,h[d]=A)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let A=h[p];s.bufferSubData(c,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Gs=class s extends tn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,d=e/l,p=[],m=[],A=[],g=[];for(let f=0;f<u;f++){let M=f*d-o;for(let S=0;S<c;S++){let v=S*h-r;m.push(v,-M,0),A.push(0,0,1),g.push(S/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let S=M+c*f,v=M+c*(f+1),L=M+1+c*(f+1),b=M+1+c*f;p.push(S,v,b),p.push(v,L,b)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(A,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},lu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_u=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ru=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,qu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Vu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Uu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ou=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ku=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ku=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ju=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ju=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$u=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,td=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ed=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,id=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ad=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,od=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ld=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ud=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ad=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Id=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ud=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ld=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Nd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Gd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$d=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ef=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,of=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ff=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Af=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_f=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,If=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ef=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Tf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Pf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Df=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Nf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ff=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Of=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ut={alphahash_fragment:lu,alphahash_pars_fragment:cu,alphamap_fragment:hu,alphamap_pars_fragment:uu,alphatest_fragment:du,alphatest_pars_fragment:fu,aomap_fragment:pu,aomap_pars_fragment:gu,batching_pars_vertex:mu,batching_vertex:Au,begin_vertex:xu,beginnormal_vertex:yu,bsdfs:Cu,iridescence_fragment:vu,bumpmap_pars_fragment:_u,clipping_planes_fragment:Iu,clipping_planes_pars_fragment:Mu,clipping_planes_pars_vertex:Su,clipping_planes_vertex:bu,color_fragment:Eu,color_pars_fragment:wu,color_pars_vertex:Tu,color_vertex:Ru,common:qu,cube_uv_reflection_fragment:Vu,defaultnormal_vertex:Pu,displacementmap_pars_vertex:Uu,displacementmap_vertex:Lu,emissivemap_fragment:Du,emissivemap_pars_fragment:Nu,colorspace_fragment:Fu,colorspace_pars_fragment:Bu,envmap_fragment:zu,envmap_common_pars_fragment:Ou,envmap_pars_fragment:ku,envmap_pars_vertex:Hu,envmap_physical_pars_fragment:td,envmap_vertex:Gu,fog_vertex:Wu,fog_pars_vertex:Xu,fog_fragment:Yu,fog_pars_fragment:Zu,gradientmap_pars_fragment:Ku,lightmap_pars_fragment:ju,lights_lambert_fragment:Qu,lights_lambert_pars_fragment:Ju,lights_pars_begin:$u,lights_toon_fragment:ed,lights_toon_pars_fragment:nd,lights_phong_fragment:id,lights_phong_pars_fragment:sd,lights_physical_fragment:rd,lights_physical_pars_fragment:ad,lights_fragment_begin:od,lights_fragment_maps:ld,lights_fragment_end:cd,logdepthbuf_fragment:hd,logdepthbuf_pars_fragment:ud,logdepthbuf_pars_vertex:dd,logdepthbuf_vertex:fd,map_fragment:pd,map_pars_fragment:gd,map_particle_fragment:md,map_particle_pars_fragment:Ad,metalnessmap_fragment:xd,metalnessmap_pars_fragment:yd,morphinstance_vertex:Cd,morphcolor_vertex:vd,morphnormal_vertex:_d,morphtarget_pars_vertex:Id,morphtarget_vertex:Md,normal_fragment_begin:Sd,normal_fragment_maps:bd,normal_pars_fragment:Ed,normal_pars_vertex:wd,normal_vertex:Td,normalmap_pars_fragment:Rd,clearcoat_normal_fragment_begin:qd,clearcoat_normal_fragment_maps:Vd,clearcoat_pars_fragment:Pd,iridescence_pars_fragment:Ud,opaque_fragment:Ld,packing:Dd,premultiplied_alpha_fragment:Nd,project_vertex:Fd,dithering_fragment:Bd,dithering_pars_fragment:zd,roughnessmap_fragment:Od,roughnessmap_pars_fragment:kd,shadowmap_pars_fragment:Hd,shadowmap_pars_vertex:Gd,shadowmap_vertex:Wd,shadowmask_pars_fragment:Xd,skinbase_vertex:Yd,skinning_pars_vertex:Zd,skinning_vertex:Kd,skinnormal_vertex:jd,specularmap_fragment:Qd,specularmap_pars_fragment:Jd,tonemapping_fragment:$d,tonemapping_pars_fragment:tf,transmission_fragment:ef,transmission_pars_fragment:nf,uv_pars_fragment:sf,uv_pars_vertex:rf,uv_vertex:af,worldpos_vertex:of,background_vert:lf,background_frag:cf,backgroundCube_vert:hf,backgroundCube_frag:uf,cube_vert:df,cube_frag:ff,depth_vert:pf,depth_frag:gf,distanceRGBA_vert:mf,distanceRGBA_frag:Af,equirect_vert:xf,equirect_frag:yf,linedashed_vert:Cf,linedashed_frag:vf,meshbasic_vert:_f,meshbasic_frag:If,meshlambert_vert:Mf,meshlambert_frag:Sf,meshmatcap_vert:bf,meshmatcap_frag:Ef,meshnormal_vert:wf,meshnormal_frag:Tf,meshphong_vert:Rf,meshphong_frag:qf,meshphysical_vert:Vf,meshphysical_frag:Pf,meshtoon_vert:Uf,meshtoon_frag:Lf,points_vert:Df,points_frag:Nf,shadow_vert:Ff,shadow_frag:Bf,sprite_vert:zf,sprite_frag:Of},et={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Qe={basic:{uniforms:Ce([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Ce([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new zt(0)}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Ce([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Ce([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Ce([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new zt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Ce([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Ce([et.points,et.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Ce([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Ce([et.common,et.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Ce([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Ce([et.sprite,et.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distanceRGBA:{uniforms:Ce([et.common,et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distanceRGBA_vert,fragmentShader:Ut.distanceRGBA_frag},shadow:{uniforms:Ce([et.lights,et.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};Qe.physical={uniforms:Ce([Qe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var Ms={r:0,b:0,g:0},Bn=new $e,kf=new ae;function Hf(s,t,e,n,i,r,o){let a=new zt(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function m(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function A(M){let S=!1,v=m(M);v===null?f(a,l):v&&v.isColor&&(f(v,1),S=!0);let L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,S){let v=m(S);v&&(v.isCubeTexture||v.mapping===ar)?(u===void 0&&(u=new ve(new Zi(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:bi(Qe.backgroundCube.uniforms),vertexShader:Qe.backgroundCube.vertexShader,fragmentShader:Qe.backgroundCube.fragmentShader,side:we,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Bn.copy(S.backgroundRotation),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kf.makeRotationFromEuler(Bn)),u.material.toneMapped=Ht.getTransfer(v.colorSpace)!==Kt,(h!==v||d!==v.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,p=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ve(new Gs(2,2),new en({name:"BackgroundMaterial",uniforms:bi(Qe.background.uniforms),vertexShader:Qe.background.vertexShader,fragmentShader:Qe.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(v.colorSpace)!==Kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,p=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,S){M.getRGB(Ms,Rc(s)),n.buffers.color.setClear(Ms.r,Ms.g,Ms.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),l=S,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(a,l)},render:A,addToRenderList:g}}function Gf(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(C,w,z,B,H){let K=!1,G=h(B,z,w);r!==G&&(r=G,c(r.object)),K=p(C,B,z,H),K&&m(C,B,z,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(C,w,z,B),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function u(C){return s.deleteVertexArray(C)}function h(C,w,z){let B=z.wireframe===!0,H=n[C.id];H===void 0&&(H={},n[C.id]=H);let K=H[w.id];K===void 0&&(K={},H[w.id]=K);let G=K[B];return G===void 0&&(G=d(l()),K[B]=G),G}function d(C){let w=[],z=[],B=[];for(let H=0;H<e;H++)w[H]=0,z[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:z,attributeDivisors:B,object:C,attributes:{},index:null}}function p(C,w,z,B){let H=r.attributes,K=w.attributes,G=0,$=z.getAttributes();for(let k in $)if($[k].location>=0){let ct=H[k],Ct=K[k];if(Ct===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(Ct=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(Ct=C.instanceColor)),ct===void 0||ct.attribute!==Ct||Ct&&ct.data!==Ct.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function m(C,w,z,B){let H={},K=w.attributes,G=0,$=z.getAttributes();for(let k in $)if($[k].location>=0){let ct=K[k];ct===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor));let Ct={};Ct.attribute=ct,ct&&ct.data&&(Ct.data=ct.data),H[k]=Ct,G++}r.attributes=H,r.attributesNum=G,r.index=B}function A(){let C=r.newAttributes;for(let w=0,z=C.length;w<z;w++)C[w]=0}function g(C){f(C,0)}function f(C,w){let z=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;z[C]=1,B[C]===0&&(s.enableVertexAttribArray(C),B[C]=1),H[C]!==w&&(s.vertexAttribDivisor(C,w),H[C]=w)}function M(){let C=r.newAttributes,w=r.enabledAttributes;for(let z=0,B=w.length;z<B;z++)w[z]!==C[z]&&(s.disableVertexAttribArray(z),w[z]=0)}function S(C,w,z,B,H,K,G){G===!0?s.vertexAttribIPointer(C,w,z,H,K):s.vertexAttribPointer(C,w,z,B,H,K)}function v(C,w,z,B){A();let H=B.attributes,K=z.getAttributes(),G=w.defaultAttributeValues;for(let $ in K){let k=K[$];if(k.location>=0){let it=H[$];if(it===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),it!==void 0){let ct=it.normalized,Ct=it.itemSize,Lt=t.get(it);if(Lt===void 0)continue;let jt=Lt.buffer,X=Lt.type,tt=Lt.bytesPerElement,At=X===s.INT||X===s.UNSIGNED_INT||it.gpuType===So;if(it.isInterleavedBufferAttribute){let st=it.data,Mt=st.stride,Tt=it.offset;if(st.isInstancedInterleavedBuffer){for(let Dt=0;Dt<k.locationSize;Dt++)f(k.location+Dt,st.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Dt=0;Dt<k.locationSize;Dt++)g(k.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let Dt=0;Dt<k.locationSize;Dt++)S(k.location+Dt,Ct/k.locationSize,X,ct,Mt*tt,(Tt+Ct/k.locationSize*Dt)*tt,At)}else{if(it.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)f(k.location+st,it.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let st=0;st<k.locationSize;st++)g(k.location+st);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let st=0;st<k.locationSize;st++)S(k.location+st,Ct/k.locationSize,X,ct,Ct*tt,Ct/k.locationSize*st*tt,At)}}else if(G!==void 0){let ct=G[$];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(k.location,ct);break;case 3:s.vertexAttrib3fv(k.location,ct);break;case 4:s.vertexAttrib4fv(k.location,ct);break;default:s.vertexAttrib1fv(k.location,ct)}}}}M()}function L(){P();for(let C in n){let w=n[C];for(let z in w){let B=w[z];for(let H in B)u(B[H].object),delete B[H];delete w[z]}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let w=n[C.id];for(let z in w){let B=w[z];for(let H in B)u(B[H].object),delete B[H];delete w[z]}delete n[C.id]}function E(C){for(let w in n){let z=n[w];if(z[C.id]===void 0)continue;let B=z[C.id];for(let H in B)u(B[H].object),delete B[H];delete z[C.id]}}function P(){_(),o=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:L,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:A,enableAttribute:g,disableUnusedAttributes:M}}function Wf(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let m=0;m<h;m++)p+=u[m];e.update(p,n,1)}function l(c,u,h,d){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let A=0;A<h;A++)m+=u[A]*d[A];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xf(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Ye&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==An&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==pn&&!P)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:A,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:L,maxSamples:b}}function Yf(s){let t=this,e=null,n=0,i=!1,r=!1,o=new dn,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,A=h.clipIntersection,g=h.clipShadows,f=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):c();else{let M=r?0:n,S=M*4,v=f.clippingState||null;l.value=v,v=u(m,d,S,p);for(let L=0;L!==S;++L)v[L]=e[L];f.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,m){let A=h!==null?h.length:0,g=null;if(A!==0){if(g=l.value,m!==!0||g===null){let f=p+A*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,v=p;S!==A;++S,v+=4)o.copy(h[S]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}function Zf(s){let t=new WeakMap;function e(o,a){return a===oa?o.mapping=vi:a===la&&(o.mapping=_i),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===oa||a===la)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ga(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ei=class extends ks{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gi=4,Bl=[.125,.215,.35,.446,.526,.582],Gn=20,kr=new Ei,zl=new zt,Hr=null,Gr=0,Wr=0,Xr=!1,On=(1+Math.sqrt(5))/2,pi=1/On,Ol=[new U(-On,pi,0),new U(On,pi,0),new U(-pi,0,On),new U(pi,0,On),new U(0,On,-pi),new U(0,On,pi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ws=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Hr=this._renderer.getRenderTarget(),Gr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hr,Gr,Wr),this._renderer.xr.enabled=Xr,t.scissorTest=!1,Ss(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vi||t.mapping===_i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hr=this._renderer.getRenderTarget(),Gr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Ji,format:Ye,colorSpace:Ti,depthBuffer:!1},i=kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kf(r)),this._blurMaterial=jf(r,t,e)}return i}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,kr)}_sceneToCubeUV(t,e,n,i){let a=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(zl),u.toneMapping=Tn,u.autoClear=!1;let p=new Si({name:"PMREM.Background",side:we,depthWrite:!1,depthTest:!1}),m=new ve(new Zi,p),A=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,A=!0):(p.color.copy(zl),A=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):M===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let S=this._cubeSize;Ss(i,M*S,f>2?S:0,S,S),u.setRenderTarget(i),A&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===vi||t.mapping===_i;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hl());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ss(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,kr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ol[(i-r-1)%Ol.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ve(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Gn-1),A=r/m,g=isFinite(r)?1+Math.floor(u*A):Gn;g>Gn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gn}`);let f=[],M=0;for(let E=0;E<Gn;++E){let P=E/A,_=Math.exp(-P*P/2);f.push(_),E===0?M+=_:E<g&&(M+=2*_)}for(let E=0;E<f.length;E++)f[E]=f[E]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-n;let v=this._sizeLods[i],L=3*v*(i>S-gi?i-S+gi:0),b=4*(this._cubeSize-v);Ss(e,L,b,3*v,2*v),l.setRenderTarget(e),l.render(h,kr)}};function Kf(s){let t=[],e=[],n=[],i=s,r=s-gi+1+Bl.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-gi?l=Bl[o-s+gi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,m=6,A=3,g=2,f=1,M=new Float32Array(A*m*p),S=new Float32Array(g*m*p),v=new Float32Array(f*m*p);for(let b=0;b<p;b++){let E=b%3*2/3-1,P=b>2?0:-1,_=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];M.set(_,A*m*b),S.set(d,g*m*b);let C=[b,b,b,b,b,b];v.set(C,f*m*b)}let L=new tn;L.setAttribute("position",new Fe(M,A)),L.setAttribute("uv",new Fe(S,g)),L.setAttribute("faceIndex",new Fe(v,f)),t.push(L),i>gi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kl(s,t,e){let n=new xn(s,t,e);return n.texture.mapping=ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ss(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function jf(s,t,e){let n=new Float32Array(Gn),i=new U(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Gn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Hl(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Gl(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function qo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qf(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===oa||l===la,u=l===vi||l===_i;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ws(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&i(p)?(e===null&&(e=new Ws(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Jf(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Oi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $f(s,t,e,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let A=d.morphAttributes[m];for(let g=0,f=A.length;g<f;g++)t.remove(A[g])}d.removeEventListener("dispose",o),delete i[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER);let p=h.morphAttributes;for(let m in p){let A=p[m];for(let g=0,f=A.length;g<f;g++)t.update(A[g],s.ARRAY_BUFFER)}}function c(h){let d=[],p=h.index,m=h.attributes.position,A=0;if(p!==null){let M=p.array;A=p.version;for(let S=0,v=M.length;S<v;S+=3){let L=M[S+0],b=M[S+1],E=M[S+2];d.push(L,b,b,E,E,L)}}else if(m!==void 0){let M=m.array;A=m.version;for(let S=0,v=M.length/3-1;S<v;S+=3){let L=S+0,b=S+1,E=S+2;d.push(L,b,b,E,E,L)}}else return;let g=new(wc(d)?Os:zs)(d,1);g.version=A;let f=r.get(h);f&&t.remove(f),r.set(h,g)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function tp(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,m){m!==0&&(s.drawElementsInstanced(n,p,r,d*o,m),e.update(p,n,m))}function u(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,n,1)}function h(d,p,m,A){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],A[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,A,0,m);let f=0;for(let M=0;M<m;M++)f+=p[M]*A[M];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ep(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function np(s,t,e){let n=new WeakMap,i=new re;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let _=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),A===!0&&(S=3);let v=a.attributes.position.count*S,L=1;v>t.maxTextureSize&&(L=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*L*4*h),E=new Fs(b,v,L,h);E.type=pn,E.needsUpdate=!0;let P=S*4;for(let C=0;C<h;C++){let w=g[C],z=f[C],B=M[C],H=v*L*4*C;for(let K=0;K<w.count;K++){let G=K*P;p===!0&&(i.fromBufferAttribute(w,K),b[H+G+0]=i.x,b[H+G+1]=i.y,b[H+G+2]=i.z,b[H+G+3]=0),m===!0&&(i.fromBufferAttribute(z,K),b[H+G+4]=i.x,b[H+G+5]=i.y,b[H+G+6]=i.z,b[H+G+7]=0),A===!0&&(i.fromBufferAttribute(B,K),b[H+G+8]=i.x,b[H+G+9]=i.y,b[H+G+10]=i.z,b[H+G+11]=B.itemSize===4?i.w:1)}}d={count:h,texture:E,size:new ft(v,L)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let A=0;A<c.length;A++)p+=c[A];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function ip(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Xs=class extends Be{constructor(t,e,n,i,r,o,a,l,c,u=Ai){if(u!==Ai&&u!==Mi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ai&&(n=Yn),n===void 0&&u===Mi&&(n=Ii),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ze,this.minFilter=l!==void 0?l:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vc=new Be,Wl=new Xs(1,1),Pc=new Fs,Uc=new Oa,Lc=new Hs,Xl=[],Yl=[],Zl=new Float32Array(16),Kl=new Float32Array(9),jl=new Float32Array(4);function Ri(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Xl[i];if(r===void 0&&(r=new Float32Array(i),Xl[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function de(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function lr(s,t){let e=Yl[t];e===void 0&&(e=new Int32Array(t),Yl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function sp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;s.uniform2fv(this.addr,t),de(e,t)}}function ap(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ue(e,t))return;s.uniform3fv(this.addr,t),de(e,t)}}function op(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;s.uniform4fv(this.addr,t),de(e,t)}}function lp(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),de(e,t)}else{if(ue(e,n))return;jl.set(n),s.uniformMatrix2fv(this.addr,!1,jl),de(e,n)}}function cp(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),de(e,t)}else{if(ue(e,n))return;Kl.set(n),s.uniformMatrix3fv(this.addr,!1,Kl),de(e,n)}}function hp(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),de(e,t)}else{if(ue(e,n))return;Zl.set(n),s.uniformMatrix4fv(this.addr,!1,Zl),de(e,n)}}function up(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function dp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;s.uniform2iv(this.addr,t),de(e,t)}}function fp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;s.uniform3iv(this.addr,t),de(e,t)}}function pp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;s.uniform4iv(this.addr,t),de(e,t)}}function gp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function mp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;s.uniform2uiv(this.addr,t),de(e,t)}}function Ap(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;s.uniform3uiv(this.addr,t),de(e,t)}}function xp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;s.uniform4uiv(this.addr,t),de(e,t)}}function yp(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Wl.compareFunction=Ec,r=Wl):r=Vc,e.setTexture2D(t||r,i)}function Cp(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Uc,i)}function vp(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Lc,i)}function _p(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Pc,i)}function Ip(s){switch(s){case 5126:return sp;case 35664:return rp;case 35665:return ap;case 35666:return op;case 35674:return lp;case 35675:return cp;case 35676:return hp;case 5124:case 35670:return up;case 35667:case 35671:return dp;case 35668:case 35672:return fp;case 35669:case 35673:return pp;case 5125:return gp;case 36294:return mp;case 36295:return Ap;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return _p}}function Mp(s,t){s.uniform1fv(this.addr,t)}function Sp(s,t){let e=Ri(t,this.size,2);s.uniform2fv(this.addr,e)}function bp(s,t){let e=Ri(t,this.size,3);s.uniform3fv(this.addr,e)}function Ep(s,t){let e=Ri(t,this.size,4);s.uniform4fv(this.addr,e)}function wp(s,t){let e=Ri(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Tp(s,t){let e=Ri(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Rp(s,t){let e=Ri(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qp(s,t){s.uniform1iv(this.addr,t)}function Vp(s,t){s.uniform2iv(this.addr,t)}function Pp(s,t){s.uniform3iv(this.addr,t)}function Up(s,t){s.uniform4iv(this.addr,t)}function Lp(s,t){s.uniform1uiv(this.addr,t)}function Dp(s,t){s.uniform2uiv(this.addr,t)}function Np(s,t){s.uniform3uiv(this.addr,t)}function Fp(s,t){s.uniform4uiv(this.addr,t)}function Bp(s,t,e){let n=this.cache,i=t.length,r=lr(e,i);ue(n,r)||(s.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Vc,r[o])}function zp(s,t,e){let n=this.cache,i=t.length,r=lr(e,i);ue(n,r)||(s.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Uc,r[o])}function Op(s,t,e){let n=this.cache,i=t.length,r=lr(e,i);ue(n,r)||(s.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Lc,r[o])}function kp(s,t,e){let n=this.cache,i=t.length,r=lr(e,i);ue(n,r)||(s.uniform1iv(this.addr,r),de(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Pc,r[o])}function Hp(s){switch(s){case 5126:return Mp;case 35664:return Sp;case 35665:return bp;case 35666:return Ep;case 35674:return wp;case 35675:return Tp;case 35676:return Rp;case 5124:case 35670:return qp;case 35667:case 35671:return Vp;case 35668:case 35672:return Pp;case 35669:case 35673:return Up;case 5125:return Lp;case 36294:return Dp;case 36295:return Np;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return kp}}var Wa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ip(e.type)}},Xa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hp(e.type)}},Ya=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Yr=/(\w+)(\])?(\[|\.)?/g;function Ql(s,t){s.seq.push(t),s.map[t.id]=t}function Gp(s,t,e){let n=s.name,i=n.length;for(Yr.lastIndex=0;;){let r=Yr.exec(n),o=Yr.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ql(e,c===void 0?new Wa(a,s,t):new Xa(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Ya(a),Ql(e,h)),e=h}}}var yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Gp(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Jl(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Wp=37297,Xp=0;function Yp(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $l=new Vt;function Zp(s){Ht._getMatrix($l,Ht.workingColorSpace,s);let t=`mat3( ${$l.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(s)){case or:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function tc(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Yp(s.getShaderSource(t),o)}else return i}function Kp(s,t){let e=Zp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jp(s,t){let e;switch(t){case Ch:e="Linear";break;case vh:e="Reinhard";break;case _h:e="Cineon";break;case Ih:e="ACESFilmic";break;case Sh:e="AgX";break;case bh:e="Neutral";break;case Mh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bs=new U;function Qp(){Ht.getLuminanceCoefficients(bs);let s=bs.x.toFixed(4),t=bs.y.toFixed(4),e=bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ki).join(`
`)}function $p(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ki(s){return s!==""}function ec(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Za(s){return s.replace(eg,ig)}var ng=new Map;function ig(s,t){let e=Ut[t];if(e===void 0){let n=ng.get(t);if(n!==void 0)e=Ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Za(e)}var sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(s){return s.replace(sg,rg)}function rg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ag(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function og(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case vi:case _i:t="ENVMAP_TYPE_CUBE";break;case ar:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case _i:t="ENVMAP_MODE_REFRACTION";break}return t}function cg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case xh:t="ENVMAP_BLENDING_MIX";break;case yh:t="ENVMAP_BLENDING_ADD";break}return t}function hg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ug(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ag(e),c=og(e),u=lg(e),h=cg(e),d=hg(e),p=Jp(e),m=$p(r),A=i.createProgram(),g,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ki).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ki).join(`
`),f.length>0&&(f+=`
`)):(g=[sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ki).join(`
`),f=[sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?Ut.tonemapping_pars_fragment:"",e.toneMapping!==Tn?jp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,Kp("linearToOutputTexel",e.outputColorSpace),Qp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ki).join(`
`)),o=Za(o),o=ec(o,e),o=nc(o,e),a=Za(a),a=ec(a,e),a=nc(a,e),o=ic(o),a=ic(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=M+g+o,v=M+f+a,L=Jl(i,i.VERTEX_SHADER,S),b=Jl(i,i.FRAGMENT_SHADER,v);i.attachShader(A,L),i.attachShader(A,b),e.index0AttributeName!==void 0?i.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(A,0,"position"),i.linkProgram(A);function E(w){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(A).trim(),B=i.getShaderInfoLog(L).trim(),H=i.getShaderInfoLog(b).trim(),K=!0,G=!0;if(i.getProgramParameter(A,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,A,L,b);else{let $=tc(i,L,"vertex"),k=tc(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(A,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+$+`
`+k)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||H==="")&&(G=!1);G&&(w.diagnostics={runnable:K,programLog:z,vertexShader:{log:B,prefix:g},fragmentShader:{log:H,prefix:f}})}i.deleteShader(L),i.deleteShader(b),P=new yi(i,A),_=tg(i,A)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(A,Wp)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xp++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=L,this.fragmentShader=b,this}var dg=0,Ka=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ja(t),e.set(t,n)),n}},ja=class{constructor(t){this.id=dg++,this.code=t,this.usedTimes=0}};function fg(s,t,e,n,i,r,o){let a=new Bs,l=new Ka,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,C,w,z,B){let H=z.fog,K=B.geometry,G=_.isMeshStandardMaterial?z.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||G),k=$&&$.mapping===ar?$.image.height:null,it=m[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ct=ct!==void 0?ct.length:0,Lt=0;K.morphAttributes.position!==void 0&&(Lt=1),K.morphAttributes.normal!==void 0&&(Lt=2),K.morphAttributes.color!==void 0&&(Lt=3);let jt,X,tt,At;if(it){let Zt=Qe[it];jt=Zt.vertexShader,X=Zt.fragmentShader}else jt=_.vertexShader,X=_.fragmentShader,l.update(_),tt=l.getVertexShaderID(_),At=l.getFragmentShaderID(_);let st=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Tt=B.isInstancedMesh===!0,Dt=B.isBatchedMesh===!0,ie=!!_.map,Ot=!!_.matcap,oe=!!$,V=!!_.aoMap,Pe=!!_.lightMap,Nt=!!_.bumpMap,Ft=!!_.normalMap,_t=!!_.displacementMap,$t=!!_.emissiveMap,vt=!!_.metalnessMap,I=!!_.roughnessMap,x=_.anisotropy>0,D=_.clearcoat>0,Y=_.dispersion>0,j=_.iridescence>0,W=_.sheen>0,xt=_.transmission>0,rt=x&&!!_.anisotropyMap,ht=D&&!!_.clearcoatMap,kt=D&&!!_.clearcoatNormalMap,Q=D&&!!_.clearcoatRoughnessMap,ut=j&&!!_.iridescenceMap,It=j&&!!_.iridescenceThicknessMap,St=W&&!!_.sheenColorMap,dt=W&&!!_.sheenRoughnessMap,Bt=!!_.specularMap,Pt=!!_.specularColorMap,Qt=!!_.specularIntensityMap,T=xt&&!!_.transmissionMap,nt=xt&&!!_.thicknessMap,O=!!_.gradientMap,Z=!!_.alphaMap,lt=_.alphaTest>0,at=!!_.alphaHash,Rt=!!_.extensions,se=Tn;_.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(se=s.toneMapping);let me={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:jt,fragmentShader:X,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Dt,batchingColor:Dt&&B._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&B.instanceColor!==null,instancingMorph:Tt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ti,alphaToCoverage:!!_.alphaToCoverage,map:ie,matcap:Ot,envMap:oe,envMapMode:oe&&$.mapping,envMapCubeUVHeight:k,aoMap:V,lightMap:Pe,bumpMap:Nt,normalMap:Ft,displacementMap:d&&_t,emissiveMap:$t,normalMapObjectSpace:Ft&&_.normalMapType===Rh,normalMapTangentSpace:Ft&&_.normalMapType===bc,metalnessMap:vt,roughnessMap:I,anisotropy:x,anisotropyMap:rt,clearcoat:D,clearcoatMap:ht,clearcoatNormalMap:kt,clearcoatRoughnessMap:Q,dispersion:Y,iridescence:j,iridescenceMap:ut,iridescenceThicknessMap:It,sheen:W,sheenColorMap:St,sheenRoughnessMap:dt,specularMap:Bt,specularColorMap:Pt,specularIntensityMap:Qt,transmission:xt,transmissionMap:T,thicknessMap:nt,gradientMap:O,opaque:_.transparent===!1&&_.blending===mi&&_.alphaToCoverage===!1,alphaMap:Z,alphaTest:lt,alphaHash:at,combine:_.combine,mapUv:ie&&A(_.map.channel),aoMapUv:V&&A(_.aoMap.channel),lightMapUv:Pe&&A(_.lightMap.channel),bumpMapUv:Nt&&A(_.bumpMap.channel),normalMapUv:Ft&&A(_.normalMap.channel),displacementMapUv:_t&&A(_.displacementMap.channel),emissiveMapUv:$t&&A(_.emissiveMap.channel),metalnessMapUv:vt&&A(_.metalnessMap.channel),roughnessMapUv:I&&A(_.roughnessMap.channel),anisotropyMapUv:rt&&A(_.anisotropyMap.channel),clearcoatMapUv:ht&&A(_.clearcoatMap.channel),clearcoatNormalMapUv:kt&&A(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&A(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&A(_.iridescenceMap.channel),iridescenceThicknessMapUv:It&&A(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&A(_.sheenColorMap.channel),sheenRoughnessMapUv:dt&&A(_.sheenRoughnessMap.channel),specularMapUv:Bt&&A(_.specularMap.channel),specularColorMapUv:Pt&&A(_.specularColorMap.channel),specularIntensityMapUv:Qt&&A(_.specularIntensityMap.channel),transmissionMapUv:T&&A(_.transmissionMap.channel),thicknessMapUv:nt&&A(_.thicknessMap.channel),alphaMapUv:Z&&A(_.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ft||x),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(ie||Z),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Lt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:ie&&_.map.isVideoTexture===!0&&Ht.getTransfer(_.map.colorSpace)===Kt,decodeVideoTextureEmissive:$t&&_.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(_.emissiveMap.colorSpace)===Kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===we,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Rt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&_.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function f(_){let C=[];if(_.shaderID?C.push(_.shaderID):(C.push(_.customVertexShaderID),C.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)C.push(w),C.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(M(C,_),S(C,_),C.push(s.outputColorSpace)),C.push(_.customProgramCacheKey),C.join()}function M(_,C){_.push(C.precision),_.push(C.outputColorSpace),_.push(C.envMapMode),_.push(C.envMapCubeUVHeight),_.push(C.mapUv),_.push(C.alphaMapUv),_.push(C.lightMapUv),_.push(C.aoMapUv),_.push(C.bumpMapUv),_.push(C.normalMapUv),_.push(C.displacementMapUv),_.push(C.emissiveMapUv),_.push(C.metalnessMapUv),_.push(C.roughnessMapUv),_.push(C.anisotropyMapUv),_.push(C.clearcoatMapUv),_.push(C.clearcoatNormalMapUv),_.push(C.clearcoatRoughnessMapUv),_.push(C.iridescenceMapUv),_.push(C.iridescenceThicknessMapUv),_.push(C.sheenColorMapUv),_.push(C.sheenRoughnessMapUv),_.push(C.specularMapUv),_.push(C.specularColorMapUv),_.push(C.specularIntensityMapUv),_.push(C.transmissionMapUv),_.push(C.thicknessMapUv),_.push(C.combine),_.push(C.fogExp2),_.push(C.sizeAttenuation),_.push(C.morphTargetsCount),_.push(C.morphAttributeCount),_.push(C.numDirLights),_.push(C.numPointLights),_.push(C.numSpotLights),_.push(C.numSpotLightMaps),_.push(C.numHemiLights),_.push(C.numRectAreaLights),_.push(C.numDirLightShadows),_.push(C.numPointLightShadows),_.push(C.numSpotLightShadows),_.push(C.numSpotLightShadowsWithMaps),_.push(C.numLightProbes),_.push(C.shadowMapType),_.push(C.toneMapping),_.push(C.numClippingPlanes),_.push(C.numClipIntersection),_.push(C.depthPacking)}function S(_,C){a.disableAll(),C.supportsVertexTextures&&a.enable(0),C.instancing&&a.enable(1),C.instancingColor&&a.enable(2),C.instancingMorph&&a.enable(3),C.matcap&&a.enable(4),C.envMap&&a.enable(5),C.normalMapObjectSpace&&a.enable(6),C.normalMapTangentSpace&&a.enable(7),C.clearcoat&&a.enable(8),C.iridescence&&a.enable(9),C.alphaTest&&a.enable(10),C.vertexColors&&a.enable(11),C.vertexAlphas&&a.enable(12),C.vertexUv1s&&a.enable(13),C.vertexUv2s&&a.enable(14),C.vertexUv3s&&a.enable(15),C.vertexTangents&&a.enable(16),C.anisotropy&&a.enable(17),C.alphaHash&&a.enable(18),C.batching&&a.enable(19),C.dispersion&&a.enable(20),C.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reverseDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let C=m[_.type],w;if(C){let z=Qe[C];w=nu.clone(z.uniforms)}else w=_.uniforms;return w}function L(_,C){let w;for(let z=0,B=u.length;z<B;z++){let H=u[z];if(H.cacheKey===C){w=H,++w.usedTimes;break}}return w===void 0&&(w=new ug(s,C,_,r),u.push(w)),w}function b(_){if(--_.usedTimes===0){let C=u.indexOf(_);u[C]=u[u.length-1],u.pop(),_.destroy()}}function E(_){l.remove(_)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:L,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:P}}function pg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function gg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function rc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ac(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,d,p,m,A,g){let f=s[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:m,renderOrder:h.renderOrder,z:A,group:g},s[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=h.renderOrder,f.z=A,f.group=g),t++,f}function a(h,d,p,m,A,g){let f=o(h,d,p,m,A,g);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(h,d,p,m,A,g){let f=o(h,d,p,m,A,g);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(h,d){e.length>1&&e.sort(h||gg),n.length>1&&n.sort(d||rc),i.length>1&&i.sort(d||rc)}function u(){for(let h=t,d=s.length;h<d;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function mg(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new ac,s.set(n,[o])):i>=r.length?(o=new ac,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ag(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new zt};break;case"SpotLight":e={position:new U,direction:new U,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function xg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var yg=0;function Cg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function vg(s){let t=new Ag,e=xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new ae,o=new ae;function a(c){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,m=0,A=0,g=0,f=0,M=0,S=0,v=0,L=0,b=0,E=0;c.sort(Cg);for(let _=0,C=c.length;_<C;_++){let w=c[_],z=w.color,B=w.intensity,H=w.distance,K=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=z.r*B,h+=z.g*B,d+=z.b*B;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],B);E++}else if(w.isDirectionalLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let $=w.shadow,k=e.get(w);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=w.shadow.matrix,M++}n.directional[p]=G,p++}else if(w.isSpotLight){let G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(z).multiplyScalar(B),G.distance=H,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[A]=G;let $=w.shadow;if(w.map&&(n.spotLightMap[L]=w.map,L++,$.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[A]=$.matrix,w.castShadow){let k=e.get(w);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.spotShadow[A]=k,n.spotShadowMap[A]=K,v++}A++}else if(w.isRectAreaLight){let G=t.get(w);G.color.copy(z).multiplyScalar(B),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=G,g++}else if(w.isPointLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let $=w.shadow,k=e.get(w);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=w.shadow.matrix,S++}n.point[m]=G,m++}else if(w.isHemisphereLight){let G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(B),G.groundColor.copy(w.groundColor).multiplyScalar(B),n.hemi[f]=G,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==m||P.spotLength!==A||P.rectAreaLength!==g||P.hemiLength!==f||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==v||P.numSpotMaps!==L||P.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=A,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+L-b,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,P.directionalLength=p,P.pointLength=m,P.spotLength=A,P.rectAreaLength=g,P.hemiLength=f,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=v,P.numSpotMaps=L,P.numLightProbes=E,n.version=yg++)}function l(c,u){let h=0,d=0,p=0,m=0,A=0,g=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let S=c[f];if(S.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),h++}else if(S.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let v=n.hemi[A];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),A++}}}return{setup:a,setupView:l,state:n}}function oc(s){let t=new vg(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _g(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new oc(s),t.set(i,[a])):r>=o.length?(a=new oc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qa=class extends Kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends Kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Sg(s,t,e){let n=new Ki,i=new ft,r=new ft,o=new re,a=new Qa({depthPacking:Th}),l=new Ja,c={},u=e.maxTextureSize,h={[Rn]:we,[we]:Rn,[fn]:fn},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Ig,fragmentShader:Mg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new ve(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let f=this.type;this.render=function(b,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let _=s.getRenderTarget(),C=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),z=s.state;z.setBlending(wn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let B=f!==un&&this.type===un,H=f===un&&this.type!==un;for(let K=0,G=b.length;K<G;K++){let $=b[K],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let it=k.getFrameExtents();if(i.multiply(it),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/it.x),i.x=r.x*it.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/it.y),i.y=r.y*it.y,k.mapSize.y=r.y)),k.map===null||B===!0||H===!0){let Ct=this.type!==un?{minFilter:Ze,magFilter:Ze}:{};k.map!==null&&k.map.dispose(),k.map=new xn(i.x,i.y,Ct),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let ct=k.getViewportCount();for(let Ct=0;Ct<ct;Ct++){let Lt=k.getViewport(Ct);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),z.viewport(o),k.updateMatrices($,Ct),n=k.getFrustum(),v(E,P,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===un&&M(k,P),k.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(_,C,w)};function M(b,E){let P=t.update(A);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new xn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,P,d,A,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,P,p,A,null)}function S(b,E,P,_){let C=null,w=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)C=w;else if(C=P.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let z=C.uuid,B=E.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let K=H[B];K===void 0&&(K=C.clone(),H[B]=K,E.addEventListener("dispose",L)),C=K}if(C.visible=E.visible,C.wireframe=E.wireframe,_===un?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:h[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,P.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=s.properties.get(C);z.light=P}return C}function v(b,E,P,_,C){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===un)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let B=t.update(b),H=b.material;if(Array.isArray(H)){let K=B.groups;for(let G=0,$=K.length;G<$;G++){let k=K[G],it=H[k.materialIndex];if(it&&it.visible){let ct=S(b,it,_,C);b.onBeforeShadow(s,b,E,P,B,ct,k),s.renderBufferDirect(P,null,B,ct,b,k),b.onAfterShadow(s,b,E,P,B,ct,k)}}}else if(H.visible){let K=S(b,H,_,C);b.onBeforeShadow(s,b,E,P,B,K,null),s.renderBufferDirect(P,null,B,K,b,null),b.onAfterShadow(s,b,E,P,B,K,null)}}let z=b.children;for(let B=0,H=z.length;B<H;B++)v(z[B],E,P,_,C)}function L(b){b.target.removeEventListener("dispose",L);for(let P in c){let _=c[P],C=b.target.uuid;C in _&&(_[C].dispose(),delete _[C])}}}var bg={[ta]:ea,[na]:ra,[ia]:aa,[Ci]:sa,[ea]:ta,[ra]:na,[aa]:ia,[sa]:Ci};function Eg(s,t){function e(){let T=!1,nt=new re,O=null,Z=new re(0,0,0,0);return{setMask:function(lt){O!==lt&&!T&&(s.colorMask(lt,lt,lt,lt),O=lt)},setLocked:function(lt){T=lt},setClear:function(lt,at,Rt,se,me){me===!0&&(lt*=se,at*=se,Rt*=se),nt.set(lt,at,Rt,se),Z.equals(nt)===!1&&(s.clearColor(lt,at,Rt,se),Z.copy(nt))},reset:function(){T=!1,O=null,Z.set(-1,0,0,0)}}}function n(){let T=!1,nt=!1,O=null,Z=null,lt=null;return{setReversed:function(at){if(nt!==at){let Rt=t.get("EXT_clip_control");nt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);let se=lt;lt=null,this.setClear(se)}nt=at},getReversed:function(){return nt},setTest:function(at){at?st(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(at){O!==at&&!T&&(s.depthMask(at),O=at)},setFunc:function(at){if(nt&&(at=bg[at]),Z!==at){switch(at){case ta:s.depthFunc(s.NEVER);break;case ea:s.depthFunc(s.ALWAYS);break;case na:s.depthFunc(s.LESS);break;case Ci:s.depthFunc(s.LEQUAL);break;case ia:s.depthFunc(s.EQUAL);break;case sa:s.depthFunc(s.GEQUAL);break;case ra:s.depthFunc(s.GREATER);break;case aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=at}},setLocked:function(at){T=at},setClear:function(at){lt!==at&&(nt&&(at=1-at),s.clearDepth(at),lt=at)},reset:function(){T=!1,O=null,Z=null,lt=null,nt=!1}}}function i(){let T=!1,nt=null,O=null,Z=null,lt=null,at=null,Rt=null,se=null,me=null;return{setTest:function(Zt){T||(Zt?st(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(Zt){nt!==Zt&&!T&&(s.stencilMask(Zt),nt=Zt)},setFunc:function(Zt,Oe,nn){(O!==Zt||Z!==Oe||lt!==nn)&&(s.stencilFunc(Zt,Oe,nn),O=Zt,Z=Oe,lt=nn)},setOp:function(Zt,Oe,nn){(at!==Zt||Rt!==Oe||se!==nn)&&(s.stencilOp(Zt,Oe,nn),at=Zt,Rt=Oe,se=nn)},setLocked:function(Zt){T=Zt},setClear:function(Zt){me!==Zt&&(s.clearStencil(Zt),me=Zt)},reset:function(){T=!1,nt=null,O=null,Z=null,lt=null,at=null,Rt=null,se=null,me=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],m=null,A=!1,g=null,f=null,M=null,S=null,v=null,L=null,b=null,E=new zt(0,0,0),P=0,_=!1,C=null,w=null,z=null,B=null,H=null,K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=$>=2);let it=null,ct={},Ct=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),jt=new re().fromArray(Ct),X=new re().fromArray(Lt);function tt(T,nt,O,Z){let lt=new Uint8Array(4),at=s.createTexture();s.bindTexture(T,at),s.texParameteri(T,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(T,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Rt=0;Rt<O;Rt++)T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(nt+Rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return at}let At={};At[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(s.DEPTH_TEST),o.setFunc(Ci),Nt(!1),Ft(cl),st(s.CULL_FACE),V(wn);function st(T){u[T]!==!0&&(s.enable(T),u[T]=!0)}function Mt(T){u[T]!==!1&&(s.disable(T),u[T]=!1)}function Tt(T,nt){return h[T]!==nt?(s.bindFramebuffer(T,nt),h[T]=nt,T===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=nt),T===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function Dt(T,nt){let O=p,Z=!1;if(T){O=d.get(nt),O===void 0&&(O=[],d.set(nt,O));let lt=T.textures;if(O.length!==lt.length||O[0]!==s.COLOR_ATTACHMENT0){for(let at=0,Rt=lt.length;at<Rt;at++)O[at]=s.COLOR_ATTACHMENT0+at;O.length=lt.length,Z=!0}}else O[0]!==s.BACK&&(O[0]=s.BACK,Z=!0);Z&&s.drawBuffers(O)}function ie(T){return m!==T?(s.useProgram(T),m=T,!0):!1}let Ot={[kn]:s.FUNC_ADD,[eh]:s.FUNC_SUBTRACT,[nh]:s.FUNC_REVERSE_SUBTRACT};Ot[ih]=s.MIN,Ot[sh]=s.MAX;let oe={[rh]:s.ZERO,[ah]:s.ONE,[oh]:s.SRC_COLOR,[Jr]:s.SRC_ALPHA,[fh]:s.SRC_ALPHA_SATURATE,[uh]:s.DST_COLOR,[ch]:s.DST_ALPHA,[lh]:s.ONE_MINUS_SRC_COLOR,[$r]:s.ONE_MINUS_SRC_ALPHA,[dh]:s.ONE_MINUS_DST_COLOR,[hh]:s.ONE_MINUS_DST_ALPHA,[ph]:s.CONSTANT_COLOR,[gh]:s.ONE_MINUS_CONSTANT_COLOR,[mh]:s.CONSTANT_ALPHA,[Ah]:s.ONE_MINUS_CONSTANT_ALPHA};function V(T,nt,O,Z,lt,at,Rt,se,me,Zt){if(T===wn){A===!0&&(Mt(s.BLEND),A=!1);return}if(A===!1&&(st(s.BLEND),A=!0),T!==th){if(T!==g||Zt!==_){if((f!==kn||v!==kn)&&(s.blendEquation(s.FUNC_ADD),f=kn,v=kn),Zt)switch(T){case mi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hl:s.blendFunc(s.ONE,s.ONE);break;case ul:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case mi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ul:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}M=null,S=null,L=null,b=null,E.set(0,0,0),P=0,g=T,_=Zt}return}lt=lt||nt,at=at||O,Rt=Rt||Z,(nt!==f||lt!==v)&&(s.blendEquationSeparate(Ot[nt],Ot[lt]),f=nt,v=lt),(O!==M||Z!==S||at!==L||Rt!==b)&&(s.blendFuncSeparate(oe[O],oe[Z],oe[at],oe[Rt]),M=O,S=Z,L=at,b=Rt),(se.equals(E)===!1||me!==P)&&(s.blendColor(se.r,se.g,se.b,me),E.copy(se),P=me),g=T,_=!1}function Pe(T,nt){T.side===fn?Mt(s.CULL_FACE):st(s.CULL_FACE);let O=T.side===we;nt&&(O=!O),Nt(O),T.blending===mi&&T.transparent===!1?V(wn):V(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let Z=T.stencilWrite;a.setTest(Z),Z&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),$t(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(T){C!==T&&(T?s.frontFace(s.CW):s.frontFace(s.CCW),C=T)}function Ft(T){T!==Qc?(st(s.CULL_FACE),T!==w&&(T===cl?s.cullFace(s.BACK):T===Jc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),w=T}function _t(T){T!==z&&(G&&s.lineWidth(T),z=T)}function $t(T,nt,O){T?(st(s.POLYGON_OFFSET_FILL),(B!==nt||H!==O)&&(s.polygonOffset(nt,O),B=nt,H=O)):Mt(s.POLYGON_OFFSET_FILL)}function vt(T){T?st(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function I(T){T===void 0&&(T=s.TEXTURE0+K-1),it!==T&&(s.activeTexture(T),it=T)}function x(T,nt,O){O===void 0&&(it===null?O=s.TEXTURE0+K-1:O=it);let Z=ct[O];Z===void 0&&(Z={type:void 0,texture:void 0},ct[O]=Z),(Z.type!==T||Z.texture!==nt)&&(it!==O&&(s.activeTexture(O),it=O),s.bindTexture(T,nt||At[T]),Z.type=T,Z.texture=nt)}function D(){let T=ct[it];T!==void 0&&T.type!==void 0&&(s.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function W(){try{s.texSubImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function rt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ht(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function kt(){try{s.texStorage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ut(){try{s.texImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function It(){try{s.texImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function St(T){jt.equals(T)===!1&&(s.scissor(T.x,T.y,T.z,T.w),jt.copy(T))}function dt(T){X.equals(T)===!1&&(s.viewport(T.x,T.y,T.z,T.w),X.copy(T))}function Bt(T,nt){let O=c.get(nt);O===void 0&&(O=new WeakMap,c.set(nt,O));let Z=O.get(T);Z===void 0&&(Z=s.getUniformBlockIndex(nt,T.name),O.set(T,Z))}function Pt(T,nt){let Z=c.get(nt).get(T);l.get(nt)!==Z&&(s.uniformBlockBinding(nt,Z,T.__bindingPointIndex),l.set(nt,Z))}function Qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},it=null,ct={},h={},d=new WeakMap,p=[],m=null,A=!1,g=null,f=null,M=null,S=null,v=null,L=null,b=null,E=new zt(0,0,0),P=0,_=!1,C=null,w=null,z=null,B=null,H=null,jt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Mt,bindFramebuffer:Tt,drawBuffers:Dt,useProgram:ie,setBlending:V,setMaterial:Pe,setFlipSided:Nt,setCullFace:Ft,setLineWidth:_t,setPolygonOffset:$t,setScissorTest:vt,activeTexture:I,bindTexture:x,unbindTexture:D,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:ut,texImage3D:It,updateUBOMapping:Bt,uniformBlockBinding:Pt,texStorage2D:kt,texStorage3D:Q,texSubImage2D:W,texSubImage3D:xt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:St,viewport:dt,reset:Qt}}function lc(s,t,e,n){let i=wg(n);switch(e){case yc:return s*t;case vc:return s*t;case _c:return s*t*2;case Ic:return s*t/i.components*i.byteLength;case wo:return s*t/i.components*i.byteLength;case Mc:return s*t*2/i.components*i.byteLength;case To:return s*t*2/i.components*i.byteLength;case Cc:return s*t*3/i.components*i.byteLength;case Ye:return s*t*4/i.components*i.byteLength;case Ro:return s*t*4/i.components*i.byteLength;case Ts:case Rs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qs:case Vs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case da:case pa:return Math.max(s,16)*Math.max(t,8)/4;case ua:case fa:return Math.max(s,8)*Math.max(t,8)/2;case ga:case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case va:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _a:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ps:case Va:case Pa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Sc:case Ua:return Math.ceil(s/4)*Math.ceil(t/4)*8;case La:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wg(s){switch(s){case An:case mc:return{byteLength:1,components:1};case Xi:case Ac:case Ji:return{byteLength:2,components:1};case bo:case Eo:return{byteLength:2,components:4};case Yn:case So:case pn:return{byteLength:4,components:1};case xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Tg(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,x){return p?new OffscreenCanvas(I,x):Ds("canvas")}function A(I,x,D){let Y=1,j=vt(I);if((j.width>D||j.height>D)&&(Y=D/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let W=Math.floor(Y*j.width),xt=Math.floor(Y*j.height);h===void 0&&(h=m(W,xt));let rt=x?m(W,xt):h;return rt.width=W,rt.height=xt,rt.getContext("2d").drawImage(I,0,0,W,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+W+"x"+xt+")."),rt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function g(I){return I.generateMipmaps}function f(I){s.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(I,x,D,Y,j=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let W=x;if(x===s.RED&&(D===s.FLOAT&&(W=s.R32F),D===s.HALF_FLOAT&&(W=s.R16F),D===s.UNSIGNED_BYTE&&(W=s.R8)),x===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&(W=s.R8UI),D===s.UNSIGNED_SHORT&&(W=s.R16UI),D===s.UNSIGNED_INT&&(W=s.R32UI),D===s.BYTE&&(W=s.R8I),D===s.SHORT&&(W=s.R16I),D===s.INT&&(W=s.R32I)),x===s.RG&&(D===s.FLOAT&&(W=s.RG32F),D===s.HALF_FLOAT&&(W=s.RG16F),D===s.UNSIGNED_BYTE&&(W=s.RG8)),x===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&(W=s.RG8UI),D===s.UNSIGNED_SHORT&&(W=s.RG16UI),D===s.UNSIGNED_INT&&(W=s.RG32UI),D===s.BYTE&&(W=s.RG8I),D===s.SHORT&&(W=s.RG16I),D===s.INT&&(W=s.RG32I)),x===s.RGB_INTEGER&&(D===s.UNSIGNED_BYTE&&(W=s.RGB8UI),D===s.UNSIGNED_SHORT&&(W=s.RGB16UI),D===s.UNSIGNED_INT&&(W=s.RGB32UI),D===s.BYTE&&(W=s.RGB8I),D===s.SHORT&&(W=s.RGB16I),D===s.INT&&(W=s.RGB32I)),x===s.RGBA_INTEGER&&(D===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),D===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),D===s.UNSIGNED_INT&&(W=s.RGBA32UI),D===s.BYTE&&(W=s.RGBA8I),D===s.SHORT&&(W=s.RGBA16I),D===s.INT&&(W=s.RGBA32I)),x===s.RGB&&D===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),x===s.RGBA){let xt=j?or:Ht.getTransfer(Y);D===s.FLOAT&&(W=s.RGBA32F),D===s.HALF_FLOAT&&(W=s.RGBA16F),D===s.UNSIGNED_BYTE&&(W=xt===Kt?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function v(I,x){let D;return I?x===null||x===Yn||x===Ii?D=s.DEPTH24_STENCIL8:x===pn?D=s.DEPTH32F_STENCIL8:x===Xi&&(D=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Yn||x===Ii?D=s.DEPTH_COMPONENT24:x===pn?D=s.DEPTH_COMPONENT32F:x===Xi&&(D=s.DEPTH_COMPONENT16),D}function L(I,x){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ze&&I.minFilter!==Je?Math.log2(Math.max(x.width,x.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?x.mipmaps.length:1}function b(I){let x=I.target;x.removeEventListener("dispose",b),P(x),x.isVideoTexture&&u.delete(x)}function E(I){let x=I.target;x.removeEventListener("dispose",E),C(x)}function P(I){let x=n.get(I);if(x.__webglInit===void 0)return;let D=I.source,Y=d.get(D);if(Y){let j=Y[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&_(I),Object.keys(Y).length===0&&d.delete(D)}n.remove(I)}function _(I){let x=n.get(I);s.deleteTexture(x.__webglTexture);let D=I.source,Y=d.get(D);delete Y[x.__cacheKey],o.memory.textures--}function C(I){let x=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let j=0;j<x.__webglFramebuffer[Y].length;j++)s.deleteFramebuffer(x.__webglFramebuffer[Y][j]);else s.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)s.deleteFramebuffer(x.__webglFramebuffer[Y]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let D=I.textures;for(let Y=0,j=D.length;Y<j;Y++){let W=n.get(D[Y]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(D[Y])}n.remove(I)}let w=0;function z(){w=0}function B(){let I=w;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),w+=1,I}function H(I){let x=[];return x.push(I.wrapS),x.push(I.wrapT),x.push(I.wrapR||0),x.push(I.magFilter),x.push(I.minFilter),x.push(I.anisotropy),x.push(I.internalFormat),x.push(I.format),x.push(I.type),x.push(I.generateMipmaps),x.push(I.premultiplyAlpha),x.push(I.flipY),x.push(I.unpackAlignment),x.push(I.colorSpace),x.join()}function K(I,x){let D=n.get(I);if(I.isVideoTexture&&_t(I),I.isRenderTargetTexture===!1&&I.version>0&&D.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(D,I,x);return}}e.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+x)}function G(I,x){let D=n.get(I);if(I.version>0&&D.__version!==I.version){X(D,I,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+x)}function $(I,x){let D=n.get(I);if(I.version>0&&D.__version!==I.version){X(D,I,x);return}e.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+x)}function k(I,x){let D=n.get(I);if(I.version>0&&D.__version!==I.version){tt(D,I,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+x)}let it={[ca]:s.REPEAT,[Wn]:s.CLAMP_TO_EDGE,[ha]:s.MIRRORED_REPEAT},ct={[Ze]:s.NEAREST,[Eh]:s.NEAREST_MIPMAP_NEAREST,[as]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[xr]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},Ct={[qh]:s.NEVER,[Nh]:s.ALWAYS,[Vh]:s.LESS,[Ec]:s.LEQUAL,[Ph]:s.EQUAL,[Dh]:s.GEQUAL,[Uh]:s.GREATER,[Lh]:s.NOTEQUAL};function Lt(I,x){if(x.type===pn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Je||x.magFilter===xr||x.magFilter===as||x.magFilter===Xn||x.minFilter===Je||x.minFilter===xr||x.minFilter===as||x.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,it[x.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,it[x.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,it[x.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ct[x.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Ct[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ze||x.minFilter!==as&&x.minFilter!==Xn||x.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function jt(I,x){let D=!1;I.__webglInit===void 0&&(I.__webglInit=!0,x.addEventListener("dispose",b));let Y=x.source,j=d.get(Y);j===void 0&&(j={},d.set(Y,j));let W=H(x);if(W!==I.__cacheKey){j[W]===void 0&&(j[W]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,D=!0),j[W].usedTimes++;let xt=j[I.__cacheKey];xt!==void 0&&(j[I.__cacheKey].usedTimes--,xt.usedTimes===0&&_(x)),I.__cacheKey=W,I.__webglTexture=j[W].texture}return D}function X(I,x,D){let Y=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=s.TEXTURE_3D);let j=jt(I,x),W=x.source;e.bindTexture(Y,I.__webglTexture,s.TEXTURE0+D);let xt=n.get(W);if(W.version!==xt.__version||j===!0){e.activeTexture(s.TEXTURE0+D);let rt=Ht.getPrimaries(Ht.workingColorSpace),ht=x.colorSpace===En?null:Ht.getPrimaries(x.colorSpace),kt=x.colorSpace===En||rt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Q=A(x.image,!1,i.maxTextureSize);Q=$t(x,Q);let ut=r.convert(x.format,x.colorSpace),It=r.convert(x.type),St=S(x.internalFormat,ut,It,x.colorSpace,x.isVideoTexture);Lt(Y,x);let dt,Bt=x.mipmaps,Pt=x.isVideoTexture!==!0,Qt=xt.__version===void 0||j===!0,T=W.dataReady,nt=L(x,Q);if(x.isDepthTexture)St=v(x.format===Mi,x.type),Qt&&(Pt?e.texStorage2D(s.TEXTURE_2D,1,St,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,St,Q.width,Q.height,0,ut,It,null));else if(x.isDataTexture)if(Bt.length>0){Pt&&Qt&&e.texStorage2D(s.TEXTURE_2D,nt,St,Bt[0].width,Bt[0].height);for(let O=0,Z=Bt.length;O<Z;O++)dt=Bt[O],Pt?T&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,dt.width,dt.height,ut,It,dt.data):e.texImage2D(s.TEXTURE_2D,O,St,dt.width,dt.height,0,ut,It,dt.data);x.generateMipmaps=!1}else Pt?(Qt&&e.texStorage2D(s.TEXTURE_2D,nt,St,Q.width,Q.height),T&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,ut,It,Q.data)):e.texImage2D(s.TEXTURE_2D,0,St,Q.width,Q.height,0,ut,It,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Pt&&Qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,St,Bt[0].width,Bt[0].height,Q.depth);for(let O=0,Z=Bt.length;O<Z;O++)if(dt=Bt[O],x.format!==Ye)if(ut!==null)if(Pt){if(T)if(x.layerUpdates.size>0){let lt=lc(dt.width,dt.height,x.format,x.type);for(let at of x.layerUpdates){let Rt=dt.data.subarray(at*lt/dt.data.BYTES_PER_ELEMENT,(at+1)*lt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,at,dt.width,dt.height,1,ut,Rt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,dt.width,dt.height,Q.depth,ut,dt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,O,St,dt.width,dt.height,Q.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?T&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,dt.width,dt.height,Q.depth,ut,It,dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,O,St,dt.width,dt.height,Q.depth,0,ut,It,dt.data)}else{Pt&&Qt&&e.texStorage2D(s.TEXTURE_2D,nt,St,Bt[0].width,Bt[0].height);for(let O=0,Z=Bt.length;O<Z;O++)dt=Bt[O],x.format!==Ye?ut!==null?Pt?T&&e.compressedTexSubImage2D(s.TEXTURE_2D,O,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(s.TEXTURE_2D,O,St,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?T&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,dt.width,dt.height,ut,It,dt.data):e.texImage2D(s.TEXTURE_2D,O,St,dt.width,dt.height,0,ut,It,dt.data)}else if(x.isDataArrayTexture)if(Pt){if(Qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,St,Q.width,Q.height,Q.depth),T)if(x.layerUpdates.size>0){let O=lc(Q.width,Q.height,x.format,x.type);for(let Z of x.layerUpdates){let lt=Q.data.subarray(Z*O/Q.data.BYTES_PER_ELEMENT,(Z+1)*O/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,Q.width,Q.height,1,ut,It,lt)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,It,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,St,Q.width,Q.height,Q.depth,0,ut,It,Q.data);else if(x.isData3DTexture)Pt?(Qt&&e.texStorage3D(s.TEXTURE_3D,nt,St,Q.width,Q.height,Q.depth),T&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,It,Q.data)):e.texImage3D(s.TEXTURE_3D,0,St,Q.width,Q.height,Q.depth,0,ut,It,Q.data);else if(x.isFramebufferTexture){if(Qt)if(Pt)e.texStorage2D(s.TEXTURE_2D,nt,St,Q.width,Q.height);else{let O=Q.width,Z=Q.height;for(let lt=0;lt<nt;lt++)e.texImage2D(s.TEXTURE_2D,lt,St,O,Z,0,ut,It,null),O>>=1,Z>>=1}}else if(Bt.length>0){if(Pt&&Qt){let O=vt(Bt[0]);e.texStorage2D(s.TEXTURE_2D,nt,St,O.width,O.height)}for(let O=0,Z=Bt.length;O<Z;O++)dt=Bt[O],Pt?T&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,ut,It,dt):e.texImage2D(s.TEXTURE_2D,O,St,ut,It,dt);x.generateMipmaps=!1}else if(Pt){if(Qt){let O=vt(Q);e.texStorage2D(s.TEXTURE_2D,nt,St,O.width,O.height)}T&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,It,Q)}else e.texImage2D(s.TEXTURE_2D,0,St,ut,It,Q);g(x)&&f(Y),xt.__version=W.version,x.onUpdate&&x.onUpdate(x)}I.__version=x.version}function tt(I,x,D){if(x.image.length!==6)return;let Y=jt(I,x),j=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+D);let W=n.get(j);if(j.version!==W.__version||Y===!0){e.activeTexture(s.TEXTURE0+D);let xt=Ht.getPrimaries(Ht.workingColorSpace),rt=x.colorSpace===En?null:Ht.getPrimaries(x.colorSpace),ht=x.colorSpace===En||xt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let kt=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,ut=[];for(let Z=0;Z<6;Z++)!kt&&!Q?ut[Z]=A(x.image[Z],!0,i.maxCubemapSize):ut[Z]=Q?x.image[Z].image:x.image[Z],ut[Z]=$t(x,ut[Z]);let It=ut[0],St=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),Bt=S(x.internalFormat,St,dt,x.colorSpace),Pt=x.isVideoTexture!==!0,Qt=W.__version===void 0||Y===!0,T=j.dataReady,nt=L(x,It);Lt(s.TEXTURE_CUBE_MAP,x);let O;if(kt){Pt&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Bt,It.width,It.height);for(let Z=0;Z<6;Z++){O=ut[Z].mipmaps;for(let lt=0;lt<O.length;lt++){let at=O[lt];x.format!==Ye?St!==null?Pt?T&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,0,0,at.width,at.height,St,at.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,Bt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,0,0,at.width,at.height,St,dt,at.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,Bt,at.width,at.height,0,St,dt,at.data)}}}else{if(O=x.mipmaps,Pt&&Qt){O.length>0&&nt++;let Z=vt(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Bt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(Q){Pt?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ut[Z].width,ut[Z].height,St,dt,ut[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Bt,ut[Z].width,ut[Z].height,0,St,dt,ut[Z].data);for(let lt=0;lt<O.length;lt++){let Rt=O[lt].image[Z].image;Pt?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,0,0,Rt.width,Rt.height,St,dt,Rt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,Bt,Rt.width,Rt.height,0,St,dt,Rt.data)}}else{Pt?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,St,dt,ut[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Bt,St,dt,ut[Z]);for(let lt=0;lt<O.length;lt++){let at=O[lt];Pt?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,0,0,St,dt,at.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,Bt,St,dt,at.image[Z])}}}g(x)&&f(s.TEXTURE_CUBE_MAP),W.__version=j.version,x.onUpdate&&x.onUpdate(x)}I.__version=x.version}function At(I,x,D,Y,j,W){let xt=r.convert(D.format,D.colorSpace),rt=r.convert(D.type),ht=S(D.internalFormat,xt,rt,D.colorSpace),kt=n.get(x),Q=n.get(D);if(Q.__renderTarget=x,!kt.__hasExternalTextures){let ut=Math.max(1,x.width>>W),It=Math.max(1,x.height>>W);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,W,ht,ut,It,x.depth,0,xt,rt,null):e.texImage2D(j,W,ht,ut,It,0,xt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),Ft(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,j,Q.__webglTexture,0,Nt(x)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,j,Q.__webglTexture,W),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(I,x,D){if(s.bindRenderbuffer(s.RENDERBUFFER,I),x.depthBuffer){let Y=x.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,W=v(x.stencilBuffer,j),xt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=Nt(x);Ft(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,W,x.width,x.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,W,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,W,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,I)}else{let Y=x.textures;for(let j=0;j<Y.length;j++){let W=Y[j],xt=r.convert(W.format,W.colorSpace),rt=r.convert(W.type),ht=S(W.internalFormat,xt,rt,W.colorSpace),kt=Nt(x);D&&Ft(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,ht,x.width,x.height):Ft(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,kt,ht,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ht,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Mt(I,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);let j=Y.__webglTexture,W=Nt(x);if(x.depthTexture.format===Ai)Ft(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(x.depthTexture.format===Mi)Ft(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Tt(I){let x=n.get(I),D=I.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=Y}if(I.depthTexture&&!x.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Mt(x.__webglFramebuffer,I)}else if(D){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=s.createRenderbuffer(),st(x.__webglDepthbuffer[Y],I,!1);else{let j=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,W)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),st(x.__webglDepthbuffer,I,!1);else{let Y=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,j)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(I,x,D){let Y=n.get(I);x!==void 0&&At(Y.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&Tt(I)}function ie(I){let x=I.texture,D=n.get(I),Y=n.get(x);I.addEventListener("dispose",E);let j=I.textures,W=I.isWebGLCubeRenderTarget===!0,xt=j.length>1;if(xt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=x.version,o.memory.textures++),W){D.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[rt]=[];for(let ht=0;ht<x.mipmaps.length;ht++)D.__webglFramebuffer[rt][ht]=s.createFramebuffer()}else D.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)D.__webglFramebuffer[rt]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(xt)for(let rt=0,ht=j.length;rt<ht;rt++){let kt=n.get(j[rt]);kt.__webglTexture===void 0&&(kt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Ft(I)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let rt=0;rt<j.length;rt++){let ht=j[rt];D.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[rt]);let kt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),ut=S(ht.internalFormat,kt,Q,ht.colorSpace,I.isXRRenderTarget===!0),It=Nt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,It,ut,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,D.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),st(D.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,x);for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)At(D.__webglFramebuffer[rt][ht],I,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else At(D.__webglFramebuffer[rt],I,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);g(x)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let rt=0,ht=j.length;rt<ht;rt++){let kt=j[rt],Q=n.get(kt);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture),Lt(s.TEXTURE_2D,kt),At(D.__webglFramebuffer,I,kt,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,0),g(kt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Lt(rt,x),x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)At(D.__webglFramebuffer[ht],I,x,s.COLOR_ATTACHMENT0,rt,ht);else At(D.__webglFramebuffer,I,x,s.COLOR_ATTACHMENT0,rt,0);g(x)&&f(rt),e.unbindTexture()}I.depthBuffer&&Tt(I)}function Ot(I){let x=I.textures;for(let D=0,Y=x.length;D<Y;D++){let j=x[D];if(g(j)){let W=M(I),xt=n.get(j).__webglTexture;e.bindTexture(W,xt),f(W),e.unbindTexture()}}}let oe=[],V=[];function Pe(I){if(I.samples>0){if(Ft(I)===!1){let x=I.textures,D=I.width,Y=I.height,j=s.COLOR_BUFFER_BIT,W=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(I),rt=x.length>1;if(rt)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ht]);let kt=n.get(x[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,kt,0)}s.blitFramebuffer(0,0,D,Y,0,0,D,Y,j,s.NEAREST),l===!0&&(oe.length=0,V.length=0,oe.push(s.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.resolveDepthBuffer===!1&&(oe.push(W),V.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ht]);let kt=n.get(x[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let x=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Nt(I){return Math.min(i.maxSamples,I.samples)}function Ft(I){let x=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function _t(I){let x=o.render.frame;u.get(I)!==x&&(u.set(I,x),I.update())}function $t(I,x){let D=I.colorSpace,Y=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||D!==Ti&&D!==En&&(Ht.getTransfer(D)===Kt?(Y!==Ye||j!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),x}function vt(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=Dt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Ft}function Rg(s,t){function e(n,i=En){let r,o=Ht.getTransfer(i);if(n===An)return s.UNSIGNED_BYTE;if(n===bo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return s.BYTE;if(n===Ac)return s.SHORT;if(n===Xi)return s.UNSIGNED_SHORT;if(n===So)return s.INT;if(n===Yn)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===Ji)return s.HALF_FLOAT;if(n===yc)return s.ALPHA;if(n===Cc)return s.RGB;if(n===Ye)return s.RGBA;if(n===vc)return s.LUMINANCE;if(n===_c)return s.LUMINANCE_ALPHA;if(n===Ai)return s.DEPTH_COMPONENT;if(n===Mi)return s.DEPTH_STENCIL;if(n===Ic)return s.RED;if(n===wo)return s.RED_INTEGER;if(n===Mc)return s.RG;if(n===To)return s.RG_INTEGER;if(n===Ro)return s.RGBA_INTEGER;if(n===Ts||n===Rs||n===qs||n===Vs)if(o===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ts)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ts)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===ma||n===Aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ga||n===ma)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xa||n===ya||n===Ca||n===va||n===_a||n===Ia||n===Ma||n===Sa||n===ba||n===Ea||n===wa||n===Ta||n===Ra||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xa)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ca)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ps||n===Va||n===Pa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ps)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===Ua||n===La||n===Da)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ps)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ii?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var $a=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ee=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},Hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,n),f=this._getHandJoint(c,A);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,to=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Be,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new en({vertexShader:Vg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eo=class extends qn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,m=null,A=new to,g=e.getContextAttributes(),f=null,M=null,S=[],v=[],L=new ft,b=null,E=new Ve;E.viewport=new re;let P=new Ve;P.viewport=new re;let _=[E,P],C=new $a,w=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=S[X];return tt===void 0&&(tt=new Hi,S[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=S[X];return tt===void 0&&(tt=new Hi,S[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=S[X];return tt===void 0&&(tt=new Hi,S[X]=tt),tt.getHandSpace()};function B(X){let tt=v.indexOf(X.inputSource);if(tt===-1)return;let At=S[tt];At!==void 0&&(At.update(X.inputSource,X.frame,c||o),At.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",K);for(let X=0;X<S.length;X++){let tt=v[X];tt!==null&&(v[X]=null,S[X].disconnect(tt))}w=null,z=null,A.reset(),t.setRenderTarget(f),p=null,d=null,h=null,i=null,M=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",H),i.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){let tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new xn(p.framebufferWidth,p.framebufferHeight,{format:Ye,type:An,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,At=null,st=null;g.depth&&(st=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?Mi:Ai,At=g.stencil?Ii:Yn);let Mt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer(Mt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new xn(d.textureWidth,d.textureHeight,{format:Ye,type:An,depthTexture:new Xs(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function K(X){for(let tt=0;tt<X.removed.length;tt++){let At=X.removed[tt],st=v.indexOf(At);st>=0&&(v[st]=null,S[st].disconnect(At))}for(let tt=0;tt<X.added.length;tt++){let At=X.added[tt],st=v.indexOf(At);if(st===-1){for(let Tt=0;Tt<S.length;Tt++)if(Tt>=v.length){v.push(At),st=Tt;break}else if(v[Tt]===null){v[Tt]=At,st=Tt;break}if(st===-1)break}let Mt=S[st];Mt&&Mt.connect(At)}}let G=new U,$=new U;function k(X,tt,At){G.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(At.matrixWorld);let st=G.distanceTo($),Mt=tt.projectionMatrix.elements,Tt=At.projectionMatrix.elements,Dt=Mt[14]/(Mt[10]-1),ie=Mt[14]/(Mt[10]+1),Ot=(Mt[9]+1)/Mt[5],oe=(Mt[9]-1)/Mt[5],V=(Mt[8]-1)/Mt[0],Pe=(Tt[8]+1)/Tt[0],Nt=Dt*V,Ft=Dt*Pe,_t=st/(-V+Pe),$t=_t*-V;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX($t),X.translateZ(_t),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Mt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let vt=Dt+_t,I=ie+_t,x=Nt-$t,D=Ft+(st-$t),Y=Ot*ie/I*vt,j=oe*ie/I*vt;X.projectionMatrix.makePerspective(x,D,Y,j,vt,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let tt=X.near,At=X.far;A.texture!==null&&(A.depthNear>0&&(tt=A.depthNear),A.depthFar>0&&(At=A.depthFar)),C.near=P.near=E.near=tt,C.far=P.far=E.far=At,(w!==C.near||z!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),w=C.near,z=C.far),E.layers.mask=X.layers.mask|2,P.layers.mask=X.layers.mask|4,C.layers.mask=E.layers.mask|P.layers.mask;let st=X.parent,Mt=C.cameras;it(C,st);for(let Tt=0;Tt<Mt.length;Tt++)it(Mt[Tt],st);Mt.length===2?k(C,E,P):C.projectionMatrix.copy(E.projectionMatrix),ct(X,C,st)};function ct(X,tt,At){At===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(At.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Fa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(C)};let Ct=null;function Lt(X,tt){if(u=tt.getViewerPose(c||o),m=tt,u!==null){let At=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let st=!1;At.length!==C.cameras.length&&(C.cameras.length=0,st=!0);for(let Tt=0;Tt<At.length;Tt++){let Dt=At[Tt],ie=null;if(p!==null)ie=p.getViewport(Dt);else{let oe=h.getViewSubImage(d,Dt);ie=oe.viewport,Tt===0&&(t.setRenderTargetTextures(M,oe.colorTexture,d.ignoreDepthValues?void 0:oe.depthStencilTexture),t.setRenderTarget(M))}let Ot=_[Tt];Ot===void 0&&(Ot=new Ve,Ot.layers.enable(Tt),Ot.viewport=new re,_[Tt]=Ot),Ot.matrix.fromArray(Dt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Dt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(ie.x,ie.y,ie.width,ie.height),Tt===0&&(C.matrix.copy(Ot.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),st===!0&&C.cameras.push(Ot)}let Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let Tt=h.getDepthInformation(At[0]);Tt&&Tt.isValid&&Tt.texture&&A.init(t,Tt,i.renderState)}}for(let At=0;At<S.length;At++){let st=v[At],Mt=S[At];st!==null&&Mt!==void 0&&Mt.update(st,tt,c||o)}Ct&&Ct(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}let jt=new qc;jt.setAnimationLoop(Lt),this.setAnimationLoop=function(X){Ct=X},this.dispose=function(){}}},zn=new $e,Ug=new ae;function Lg(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Rc(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,M,S,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),h(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),A(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,M,S):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===we&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===we&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let M=t.get(f),S=M.envMap,v=M.envMapRotation;S&&(g.envMap.value=S,zn.copy(v),zn.x*=-1,zn.y*=-1,zn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),g.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(zn)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,M,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=S*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===we&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function A(g,f){let M=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Dg(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let v=S.program;n.uniformBlockBinding(M,v)}function c(M,S){let v=i[M.id];v===void 0&&(m(M),v=u(M),i[M.id]=v,M.addEventListener("dispose",g));let L=S.program;n.updateUBOMapping(M,L);let b=t.render.frame;r[M.id]!==b&&(d(M),r[M.id]=b)}function u(M){let S=h();M.__bindingPointIndex=S;let v=s.createBuffer(),L=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,L,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,v),v}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=i[M.id],v=M.uniforms,L=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,E=v.length;b<E;b++){let P=Array.isArray(v[b])?v[b]:[v[b]];for(let _=0,C=P.length;_<C;_++){let w=P[_];if(p(w,b,_,L)===!0){let z=w.__offset,B=Array.isArray(w.value)?w.value:[w.value],H=0;for(let K=0;K<B.length;K++){let G=B[K],$=A(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,z+H,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,S,v,L){let b=M.value,E=S+"_"+v;if(L[E]===void 0)return typeof b=="number"||typeof b=="boolean"?L[E]=b:L[E]=b.clone(),!0;{let P=L[E];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return L[E]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function m(M){let S=M.uniforms,v=0,L=16;for(let E=0,P=S.length;E<P;E++){let _=Array.isArray(S[E])?S[E]:[S[E]];for(let C=0,w=_.length;C<w;C++){let z=_[C],B=Array.isArray(z.value)?z.value:[z.value];for(let H=0,K=B.length;H<K;H++){let G=B[H],$=A(G),k=v%L,it=k%$.boundary,ct=k+it;v+=it,ct!==0&&L-ct<$.storage&&(v+=L-ct),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=$.storage}}}let b=v%L;return b>0&&(v+=L-b),M.__size=v,M.__cache={},this}function A(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){let S=M.target;S.removeEventListener("dispose",g);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function f(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}var Ys=class{constructor(t={}){let{canvas:e=Bh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),A=new Int32Array(4),g=null,f=null,M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Tn,this.toneMappingExposure=1;let v=this,L=!1,b=0,E=0,P=null,_=-1,C=null,w=new re,z=new re,B=null,H=new zt(0),K=0,G=e.width,$=e.height,k=1,it=null,ct=null,Ct=new re(0,0,G,$),Lt=new re(0,0,G,$),jt=!1,X=new Ki,tt=!1,At=!1,st=new ae,Mt=new ae,Tt=new U,Dt=new re,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function oe(){return P===null?k:1}let V=n;function Pe(y,R){return e.getContext(y,R)}try{let y={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mo}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",at,!1),V===null){let R="webgl2";if(V=Pe(R,y),V===null)throw Pe(R)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Nt,Ft,_t,$t,vt,I,x,D,Y,j,W,xt,rt,ht,kt,Q,ut,It,St,dt,Bt,Pt,Qt,T;function nt(){Nt=new Jf(V),Nt.init(),Pt=new Rg(V,Nt),Ft=new Xf(V,Nt,t,Pt),_t=new Eg(V,Nt),Ft.reverseDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),$t=new ep(V),vt=new pg,I=new Tg(V,Nt,_t,vt,Ft,Pt,$t),x=new Zf(v),D=new Qf(v),Y=new ou(V),Qt=new Gf(V,Y),j=new $f(V,Y,$t,Qt),W=new ip(V,j,Y,$t),St=new np(V,Ft,I),Q=new Yf(vt),xt=new fg(v,x,D,Nt,Ft,Qt,Q),rt=new Lg(v,vt),ht=new mg,kt=new _g(Nt),It=new Hf(v,x,D,_t,W,p,l),ut=new Sg(v,W,Ft),T=new Dg(V,$t,Ft,_t),dt=new Wf(V,Nt,$t),Bt=new tp(V,Nt,$t),$t.programs=xt.programs,v.capabilities=Ft,v.extensions=Nt,v.properties=vt,v.renderLists=ht,v.shadowMap=ut,v.state=_t,v.info=$t}nt();let O=new eo(v,V);this.xr=O,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let y=Nt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Nt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(y){y!==void 0&&(k=y,this.setSize(G,$,!1))},this.getSize=function(y){return y.set(G,$)},this.setSize=function(y,R,N=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=y,$=R,e.width=Math.floor(y*k),e.height=Math.floor(R*k),N===!0&&(e.style.width=y+"px",e.style.height=R+"px"),this.setViewport(0,0,y,R)},this.getDrawingBufferSize=function(y){return y.set(G*k,$*k).floor()},this.setDrawingBufferSize=function(y,R,N){G=y,$=R,k=N,e.width=Math.floor(y*N),e.height=Math.floor(R*N),this.setViewport(0,0,y,R)},this.getCurrentViewport=function(y){return y.copy(w)},this.getViewport=function(y){return y.copy(Ct)},this.setViewport=function(y,R,N,F){y.isVector4?Ct.set(y.x,y.y,y.z,y.w):Ct.set(y,R,N,F),_t.viewport(w.copy(Ct).multiplyScalar(k).round())},this.getScissor=function(y){return y.copy(Lt)},this.setScissor=function(y,R,N,F){y.isVector4?Lt.set(y.x,y.y,y.z,y.w):Lt.set(y,R,N,F),_t.scissor(z.copy(Lt).multiplyScalar(k).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(y){_t.setScissorTest(jt=y)},this.setOpaqueSort=function(y){it=y},this.setTransparentSort=function(y){ct=y},this.getClearColor=function(y){return y.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(y=!0,R=!0,N=!0){let F=0;if(y){let q=!1;if(P!==null){let J=P.texture.format;q=J===Ro||J===To||J===wo}if(q){let J=P.texture.type,ot=J===An||J===Yn||J===Xi||J===Ii||J===bo||J===Eo,pt=It.getClearColor(),gt=It.getClearAlpha(),bt=pt.r,qt=pt.g,mt=pt.b;ot?(m[0]=bt,m[1]=qt,m[2]=mt,m[3]=gt,V.clearBufferuiv(V.COLOR,0,m)):(A[0]=bt,A[1]=qt,A[2]=mt,A[3]=gt,V.clearBufferiv(V.COLOR,0,A))}else F|=V.COLOR_BUFFER_BIT}R&&(F|=V.DEPTH_BUFFER_BIT),N&&(F|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),kt.dispose(),vt.dispose(),x.dispose(),D.dispose(),W.dispose(),Qt.dispose(),T.dispose(),xt.dispose(),O.dispose(),O.removeEventListener("sessionstart",Bo),O.removeEventListener("sessionend",zo),Un.stop()};function Z(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let y=$t.autoReset,R=ut.enabled,N=ut.autoUpdate,F=ut.needsUpdate,q=ut.type;nt(),$t.autoReset=y,ut.enabled=R,ut.autoUpdate=N,ut.needsUpdate=F,ut.type=q}function at(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Rt(y){let R=y.target;R.removeEventListener("dispose",Rt),se(R)}function se(y){me(y),vt.remove(y)}function me(y){let R=vt.get(y).programs;R!==void 0&&(R.forEach(function(N){xt.releaseProgram(N)}),y.isShaderMaterial&&xt.releaseShaderCache(y))}this.renderBufferDirect=function(y,R,N,F,q,J){R===null&&(R=ie);let ot=q.isMesh&&q.matrixWorld.determinant()<0,pt=Hc(y,R,N,F,q);_t.setMaterial(F,ot);let gt=N.index,bt=1;if(F.wireframe===!0){if(gt=j.getWireframeAttribute(N),gt===void 0)return;bt=2}let qt=N.drawRange,mt=N.attributes.position,Gt=qt.start*bt,Jt=(qt.start+qt.count)*bt;J!==null&&(Gt=Math.max(Gt,J.start*bt),Jt=Math.min(Jt,(J.start+J.count)*bt)),gt!==null?(Gt=Math.max(Gt,0),Jt=Math.min(Jt,gt.count)):mt!=null&&(Gt=Math.max(Gt,0),Jt=Math.min(Jt,mt.count));let te=Jt-Gt;if(te<0||te===1/0)return;Qt.setup(q,F,pt,N,gt);let Me,Xt=dt;if(gt!==null&&(Me=Y.get(gt),Xt=Bt,Xt.setIndex(Me)),q.isMesh)F.wireframe===!0?(_t.setLineWidth(F.wireframeLinewidth*oe()),Xt.setMode(V.LINES)):Xt.setMode(V.TRIANGLES);else if(q.isLine){let yt=F.linewidth;yt===void 0&&(yt=1),_t.setLineWidth(yt*oe()),q.isLineSegments?Xt.setMode(V.LINES):q.isLineLoop?Xt.setMode(V.LINE_LOOP):Xt.setMode(V.LINE_STRIP)}else q.isPoints?Xt.setMode(V.POINTS):q.isSprite&&Xt.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Xt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))Xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let yt=q._multiDrawStarts,sn=q._multiDrawCounts,Yt=q._multiDrawCount,ke=gt?Y.get(gt).bytesPerElement:1,Jn=vt.get(F).currentProgram.getUniforms();for(let Te=0;Te<Yt;Te++)Jn.setValue(V,"_gl_DrawID",Te),Xt.render(yt[Te]/ke,sn[Te])}else if(q.isInstancedMesh)Xt.renderInstances(Gt,te,q.count);else if(N.isInstancedBufferGeometry){let yt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,sn=Math.min(N.instanceCount,yt);Xt.renderInstances(Gt,te,sn)}else Xt.render(Gt,te)};function Zt(y,R,N){y.transparent===!0&&y.side===fn&&y.forceSinglePass===!1?(y.side=we,y.needsUpdate=!0,is(y,R,N),y.side=Rn,y.needsUpdate=!0,is(y,R,N),y.side=fn):is(y,R,N)}this.compile=function(y,R,N=null){N===null&&(N=y),f=kt.get(N),f.init(R),S.push(f),N.traverseVisible(function(q){q.isLight&&q.layers.test(R.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),y!==N&&y.traverseVisible(function(q){q.isLight&&q.layers.test(R.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();let F=new Set;return y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let J=q.material;if(J)if(Array.isArray(J))for(let ot=0;ot<J.length;ot++){let pt=J[ot];Zt(pt,N,q),F.add(pt)}else Zt(J,N,q),F.add(J)}),S.pop(),f=null,F},this.compileAsync=function(y,R,N=null){let F=this.compile(y,R,N);return new Promise(q=>{function J(){if(F.forEach(function(ot){vt.get(ot).currentProgram.isReady()&&F.delete(ot)}),F.size===0){q(y);return}setTimeout(J,10)}Nt.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Oe=null;function nn(y){Oe&&Oe(y)}function Bo(){Un.stop()}function zo(){Un.start()}let Un=new qc;Un.setAnimationLoop(nn),typeof self!="undefined"&&Un.setContext(self),this.setAnimationLoop=function(y){Oe=y,O.setAnimationLoop(y),y===null?Un.stop():Un.start()},O.addEventListener("sessionstart",Bo),O.addEventListener("sessionend",zo),this.render=function(y,R){if(R!==void 0&&R.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(R),R=O.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,R,P),f=kt.get(y,S.length),f.init(R),S.push(f),Mt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),X.setFromProjectionMatrix(Mt),At=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,At),g=ht.get(y,M.length),g.init(),M.push(g),O.enabled===!0&&O.isPresenting===!0){let J=v.xr.getDepthSensingMesh();J!==null&&dr(J,R,-1/0,v.sortObjects)}dr(y,R,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(it,ct),Ot=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,Ot&&It.addToRenderList(g,y),this.info.render.frame++,tt===!0&&Q.beginShadows();let N=f.state.shadowsArray;ut.render(N,y,R),tt===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=g.opaque,q=g.transmissive;if(f.setupLights(),R.isArrayCamera){let J=R.cameras;if(q.length>0)for(let ot=0,pt=J.length;ot<pt;ot++){let gt=J[ot];ko(F,q,y,gt)}Ot&&It.render(y);for(let ot=0,pt=J.length;ot<pt;ot++){let gt=J[ot];Oo(g,y,gt,gt.viewport)}}else q.length>0&&ko(F,q,y,R),Ot&&It.render(y),Oo(g,y,R);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(v,y,R),Qt.resetDefaultState(),_=-1,C=null,S.pop(),S.length>0?(f=S[S.length-1],tt===!0&&Q.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function dr(y,R,N,F){if(y.visible===!1)return;if(y.layers.test(R.layers)){if(y.isGroup)N=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(R);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||X.intersectsSprite(y)){F&&Dt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Mt);let ot=W.update(y),pt=y.material;pt.visible&&g.push(y,ot,pt,N,Dt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||X.intersectsObject(y))){let ot=W.update(y),pt=y.material;if(F&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Dt.copy(y.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Dt.copy(ot.boundingSphere.center)),Dt.applyMatrix4(y.matrixWorld).applyMatrix4(Mt)),Array.isArray(pt)){let gt=ot.groups;for(let bt=0,qt=gt.length;bt<qt;bt++){let mt=gt[bt],Gt=pt[mt.materialIndex];Gt&&Gt.visible&&g.push(y,ot,Gt,N,Dt.z,mt)}}else pt.visible&&g.push(y,ot,pt,N,Dt.z,null)}}let J=y.children;for(let ot=0,pt=J.length;ot<pt;ot++)dr(J[ot],R,N,F)}function Oo(y,R,N,F){let q=y.opaque,J=y.transmissive,ot=y.transparent;f.setupLightsView(N),tt===!0&&Q.setGlobalState(v.clippingPlanes,N),F&&_t.viewport(w.copy(F)),q.length>0&&ns(q,R,N),J.length>0&&ns(J,R,N),ot.length>0&&ns(ot,R,N),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function ko(y,R,N,F){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[F.id]===void 0&&(f.state.transmissionRenderTarget[F.id]=new xn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Ji:An,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));let J=f.state.transmissionRenderTarget[F.id],ot=F.viewport||w;J.setSize(ot.z,ot.w);let pt=v.getRenderTarget();v.setRenderTarget(J),v.getClearColor(H),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),Ot&&It.render(N);let gt=v.toneMapping;v.toneMapping=Tn;let bt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),f.setupLightsView(F),tt===!0&&Q.setGlobalState(v.clippingPlanes,F),ns(y,N,F),I.updateMultisampleRenderTarget(J),I.updateRenderTargetMipmap(J),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let mt=0,Gt=R.length;mt<Gt;mt++){let Jt=R[mt],te=Jt.object,Me=Jt.geometry,Xt=Jt.material,yt=Jt.group;if(Xt.side===fn&&te.layers.test(F.layers)){let sn=Xt.side;Xt.side=we,Xt.needsUpdate=!0,Ho(te,N,F,Me,Xt,yt),Xt.side=sn,Xt.needsUpdate=!0,qt=!0}}qt===!0&&(I.updateMultisampleRenderTarget(J),I.updateRenderTargetMipmap(J))}v.setRenderTarget(pt),v.setClearColor(H,K),bt!==void 0&&(F.viewport=bt),v.toneMapping=gt}function ns(y,R,N){let F=R.isScene===!0?R.overrideMaterial:null;for(let q=0,J=y.length;q<J;q++){let ot=y[q],pt=ot.object,gt=ot.geometry,bt=F===null?ot.material:F,qt=ot.group;pt.layers.test(N.layers)&&Ho(pt,R,N,gt,bt,qt)}}function Ho(y,R,N,F,q,J){y.onBeforeRender(v,R,N,F,q,J),y.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(v,R,N,F,y,J),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=we,q.needsUpdate=!0,v.renderBufferDirect(N,R,F,q,y,J),q.side=Rn,q.needsUpdate=!0,v.renderBufferDirect(N,R,F,q,y,J),q.side=fn):v.renderBufferDirect(N,R,F,q,y,J),y.onAfterRender(v,R,N,F,q,J)}function is(y,R,N){R.isScene!==!0&&(R=ie);let F=vt.get(y),q=f.state.lights,J=f.state.shadowsArray,ot=q.state.version,pt=xt.getParameters(y,q.state,J,R,N),gt=xt.getProgramCacheKey(pt),bt=F.programs;F.environment=y.isMeshStandardMaterial?R.environment:null,F.fog=R.fog,F.envMap=(y.isMeshStandardMaterial?D:x).get(y.envMap||F.environment),F.envMapRotation=F.environment!==null&&y.envMap===null?R.environmentRotation:y.envMapRotation,bt===void 0&&(y.addEventListener("dispose",Rt),bt=new Map,F.programs=bt);let qt=bt.get(gt);if(qt!==void 0){if(F.currentProgram===qt&&F.lightsStateVersion===ot)return Wo(y,pt),qt}else pt.uniforms=xt.getUniforms(y),y.onBeforeCompile(pt,v),qt=xt.acquireProgram(pt,gt),bt.set(gt,qt),F.uniforms=pt.uniforms;let mt=F.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(mt.clippingPlanes=Q.uniform),Wo(y,pt),F.needsLights=Wc(y),F.lightsStateVersion=ot,F.needsLights&&(mt.ambientLightColor.value=q.state.ambient,mt.lightProbe.value=q.state.probe,mt.directionalLights.value=q.state.directional,mt.directionalLightShadows.value=q.state.directionalShadow,mt.spotLights.value=q.state.spot,mt.spotLightShadows.value=q.state.spotShadow,mt.rectAreaLights.value=q.state.rectArea,mt.ltc_1.value=q.state.rectAreaLTC1,mt.ltc_2.value=q.state.rectAreaLTC2,mt.pointLights.value=q.state.point,mt.pointLightShadows.value=q.state.pointShadow,mt.hemisphereLights.value=q.state.hemi,mt.directionalShadowMap.value=q.state.directionalShadowMap,mt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,mt.spotShadowMap.value=q.state.spotShadowMap,mt.spotLightMatrix.value=q.state.spotLightMatrix,mt.spotLightMap.value=q.state.spotLightMap,mt.pointShadowMap.value=q.state.pointShadowMap,mt.pointShadowMatrix.value=q.state.pointShadowMatrix),F.currentProgram=qt,F.uniformsList=null,qt}function Go(y){if(y.uniformsList===null){let R=y.currentProgram.getUniforms();y.uniformsList=yi.seqWithValue(R.seq,y.uniforms)}return y.uniformsList}function Wo(y,R){let N=vt.get(y);N.outputColorSpace=R.outputColorSpace,N.batching=R.batching,N.batchingColor=R.batchingColor,N.instancing=R.instancing,N.instancingColor=R.instancingColor,N.instancingMorph=R.instancingMorph,N.skinning=R.skinning,N.morphTargets=R.morphTargets,N.morphNormals=R.morphNormals,N.morphColors=R.morphColors,N.morphTargetsCount=R.morphTargetsCount,N.numClippingPlanes=R.numClippingPlanes,N.numIntersection=R.numClipIntersection,N.vertexAlphas=R.vertexAlphas,N.vertexTangents=R.vertexTangents,N.toneMapping=R.toneMapping}function Hc(y,R,N,F,q){R.isScene!==!0&&(R=ie),I.resetTextureUnits();let J=R.fog,ot=F.isMeshStandardMaterial?R.environment:null,pt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ti,gt=(F.isMeshStandardMaterial?D:x).get(F.envMap||ot),bt=F.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,qt=!!N.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),mt=!!N.morphAttributes.position,Gt=!!N.morphAttributes.normal,Jt=!!N.morphAttributes.color,te=Tn;F.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(te=v.toneMapping);let Me=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Xt=Me!==void 0?Me.length:0,yt=vt.get(F),sn=f.state.lights;if(tt===!0&&(At===!0||y!==C)){let Ue=y===C&&F.id===_;Q.setState(F,y,Ue)}let Yt=!1;F.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==sn.state.version||yt.outputColorSpace!==pt||q.isBatchedMesh&&yt.batching===!1||!q.isBatchedMesh&&yt.batching===!0||q.isBatchedMesh&&yt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&yt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&yt.instancing===!1||!q.isInstancedMesh&&yt.instancing===!0||q.isSkinnedMesh&&yt.skinning===!1||!q.isSkinnedMesh&&yt.skinning===!0||q.isInstancedMesh&&yt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&yt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&yt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&yt.instancingMorph===!1&&q.morphTexture!==null||yt.envMap!==gt||F.fog===!0&&yt.fog!==J||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Q.numPlanes||yt.numIntersection!==Q.numIntersection)||yt.vertexAlphas!==bt||yt.vertexTangents!==qt||yt.morphTargets!==mt||yt.morphNormals!==Gt||yt.morphColors!==Jt||yt.toneMapping!==te||yt.morphTargetsCount!==Xt)&&(Yt=!0):(Yt=!0,yt.__version=F.version);let ke=yt.currentProgram;Yt===!0&&(ke=is(F,R,q));let Jn=!1,Te=!1,qi=!1,ee=ke.getUniforms(),je=yt.uniforms;if(_t.useProgram(ke.program)&&(Jn=!0,Te=!0,qi=!0),F.id!==_&&(_=F.id,Te=!0),Jn||C!==y){_t.buffers.depth.getReversed()?(st.copy(y.projectionMatrix),Oh(st),kh(st),ee.setValue(V,"projectionMatrix",st)):ee.setValue(V,"projectionMatrix",y.projectionMatrix),ee.setValue(V,"viewMatrix",y.matrixWorldInverse);let yn=ee.map.cameraPosition;yn!==void 0&&yn.setValue(V,Tt.setFromMatrixPosition(y.matrixWorld)),Ft.logarithmicDepthBuffer&&ee.setValue(V,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ee.setValue(V,"isOrthographic",y.isOrthographicCamera===!0),C!==y&&(C=y,Te=!0,qi=!0)}if(q.isSkinnedMesh){ee.setOptional(V,q,"bindMatrix"),ee.setOptional(V,q,"bindMatrixInverse");let Ue=q.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),ee.setValue(V,"boneTexture",Ue.boneTexture,I))}q.isBatchedMesh&&(ee.setOptional(V,q,"batchingTexture"),ee.setValue(V,"batchingTexture",q._matricesTexture,I),ee.setOptional(V,q,"batchingIdTexture"),ee.setValue(V,"batchingIdTexture",q._indirectTexture,I),ee.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&ee.setValue(V,"batchingColorTexture",q._colorsTexture,I));let Vi=N.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&St.update(q,N,ke),(Te||yt.receiveShadow!==q.receiveShadow)&&(yt.receiveShadow=q.receiveShadow,ee.setValue(V,"receiveShadow",q.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(je.envMap.value=gt,je.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&R.environment!==null&&(je.envMapIntensity.value=R.environmentIntensity),Te&&(ee.setValue(V,"toneMappingExposure",v.toneMappingExposure),yt.needsLights&&Gc(je,qi),J&&F.fog===!0&&rt.refreshFogUniforms(je,J),rt.refreshMaterialUniforms(je,F,k,$,f.state.transmissionRenderTarget[y.id]),yi.upload(V,Go(yt),je,I)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(yi.upload(V,Go(yt),je,I),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ee.setValue(V,"center",q.center),ee.setValue(V,"modelViewMatrix",q.modelViewMatrix),ee.setValue(V,"normalMatrix",q.normalMatrix),ee.setValue(V,"modelMatrix",q.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let Ue=F.uniformsGroups;for(let yn=0,Cn=Ue.length;yn<Cn;yn++){let Xo=Ue[yn];T.update(Xo,ke),T.bind(Xo,ke)}}return ke}function Gc(y,R){y.ambientLightColor.needsUpdate=R,y.lightProbe.needsUpdate=R,y.directionalLights.needsUpdate=R,y.directionalLightShadows.needsUpdate=R,y.pointLights.needsUpdate=R,y.pointLightShadows.needsUpdate=R,y.spotLights.needsUpdate=R,y.spotLightShadows.needsUpdate=R,y.rectAreaLights.needsUpdate=R,y.hemisphereLights.needsUpdate=R}function Wc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,R,N){vt.get(y.texture).__webglTexture=R,vt.get(y.depthTexture).__webglTexture=N;let F=vt.get(y);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=N===void 0,F.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,R){let N=vt.get(y);N.__webglFramebuffer=R,N.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(y,R=0,N=0){P=y,b=R,E=N;let F=!0,q=null,J=!1,ot=!1;if(y){let gt=vt.get(y);if(gt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(V.FRAMEBUFFER,null),F=!1;else if(gt.__webglFramebuffer===void 0)I.setupRenderTarget(y);else if(gt.__hasExternalTextures)I.rebindTextures(y,vt.get(y.texture).__webglTexture,vt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let mt=y.depthTexture;if(gt.__boundDepthTexture!==mt){if(mt!==null&&vt.has(mt)&&(y.width!==mt.image.width||y.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(y)}}let bt=y.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ot=!0);let qt=vt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(qt[R])?q=qt[R][N]:q=qt[R],J=!0):y.samples>0&&I.useMultisampledRTT(y)===!1?q=vt.get(y).__webglMultisampledFramebuffer:Array.isArray(qt)?q=qt[N]:q=qt,w.copy(y.viewport),z.copy(y.scissor),B=y.scissorTest}else w.copy(Ct).multiplyScalar(k).floor(),z.copy(Lt).multiplyScalar(k).floor(),B=jt;if(_t.bindFramebuffer(V.FRAMEBUFFER,q)&&F&&_t.drawBuffers(y,q),_t.viewport(w),_t.scissor(z),_t.setScissorTest(B),J){let gt=vt.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+R,gt.__webglTexture,N)}else if(ot){let gt=vt.get(y.texture),bt=R||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,gt.__webglTexture,N||0,bt)}_=-1},this.readRenderTargetPixels=function(y,R,N,F,q,J,ot){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ot!==void 0&&(pt=pt[ot]),pt){_t.bindFramebuffer(V.FRAMEBUFFER,pt);try{let gt=y.texture,bt=gt.format,qt=gt.type;if(!Ft.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=y.width-F&&N>=0&&N<=y.height-q&&V.readPixels(R,N,F,q,Pt.convert(bt),Pt.convert(qt),J)}finally{let gt=P!==null?vt.get(P).__webglFramebuffer:null;_t.bindFramebuffer(V.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(y,R,N,F,q,J,ot){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ot!==void 0&&(pt=pt[ot]),pt){let gt=y.texture,bt=gt.format,qt=gt.type;if(!Ft.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(R>=0&&R<=y.width-F&&N>=0&&N<=y.height-q){_t.bindFramebuffer(V.FRAMEBUFFER,pt);let mt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,mt),V.bufferData(V.PIXEL_PACK_BUFFER,J.byteLength,V.STREAM_READ),V.readPixels(R,N,F,q,Pt.convert(bt),Pt.convert(qt),0);let Gt=P!==null?vt.get(P).__webglFramebuffer:null;_t.bindFramebuffer(V.FRAMEBUFFER,Gt);let Jt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await zh(V,Jt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,mt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,J),V.deleteBuffer(mt),V.deleteSync(Jt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,R=null,N=0){y.isTexture!==!0&&(Oi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),R=arguments[0]||null,y=arguments[1]);let F=Math.pow(2,-N),q=Math.floor(y.image.width*F),J=Math.floor(y.image.height*F),ot=R!==null?R.x:0,pt=R!==null?R.y:0;I.setTexture2D(y,0),V.copyTexSubImage2D(V.TEXTURE_2D,N,0,0,ot,pt,q,J),_t.unbindTexture()},this.copyTextureToTexture=function(y,R,N=null,F=null,q=0){y.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,y=arguments[1],R=arguments[2],q=arguments[3]||0,N=null);let J,ot,pt,gt,bt,qt,mt,Gt,Jt,te=y.isCompressedTexture?y.mipmaps[q]:y.image;N!==null?(J=N.max.x-N.min.x,ot=N.max.y-N.min.y,pt=N.isBox3?N.max.z-N.min.z:1,gt=N.min.x,bt=N.min.y,qt=N.isBox3?N.min.z:0):(J=te.width,ot=te.height,pt=te.depth||1,gt=0,bt=0,qt=0),F!==null?(mt=F.x,Gt=F.y,Jt=F.z):(mt=0,Gt=0,Jt=0);let Me=Pt.convert(R.format),Xt=Pt.convert(R.type),yt;R.isData3DTexture?(I.setTexture3D(R,0),yt=V.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(I.setTexture2DArray(R,0),yt=V.TEXTURE_2D_ARRAY):(I.setTexture2D(R,0),yt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,R.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,R.unpackAlignment);let sn=V.getParameter(V.UNPACK_ROW_LENGTH),Yt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ke=V.getParameter(V.UNPACK_SKIP_PIXELS),Jn=V.getParameter(V.UNPACK_SKIP_ROWS),Te=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,te.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,te.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,gt),V.pixelStorei(V.UNPACK_SKIP_ROWS,bt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,qt);let qi=y.isDataArrayTexture||y.isData3DTexture,ee=R.isDataArrayTexture||R.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let je=vt.get(y),Vi=vt.get(R),Ue=vt.get(je.__renderTarget),yn=vt.get(Vi.__renderTarget);_t.bindFramebuffer(V.READ_FRAMEBUFFER,Ue.__webglFramebuffer),_t.bindFramebuffer(V.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let Cn=0;Cn<pt;Cn++)qi&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,vt.get(y).__webglTexture,q,qt+Cn),y.isDepthTexture?(ee&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,vt.get(R).__webglTexture,q,Jt+Cn),V.blitFramebuffer(gt,bt,J,ot,mt,Gt,J,ot,V.DEPTH_BUFFER_BIT,V.NEAREST)):ee?V.copyTexSubImage3D(yt,q,mt,Gt,Jt+Cn,gt,bt,J,ot):V.copyTexSubImage2D(yt,q,mt,Gt,Jt+Cn,gt,bt,J,ot);_t.bindFramebuffer(V.READ_FRAMEBUFFER,null),_t.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ee?y.isDataTexture||y.isData3DTexture?V.texSubImage3D(yt,q,mt,Gt,Jt,J,ot,pt,Me,Xt,te.data):R.isCompressedArrayTexture?V.compressedTexSubImage3D(yt,q,mt,Gt,Jt,J,ot,pt,Me,te.data):V.texSubImage3D(yt,q,mt,Gt,Jt,J,ot,pt,Me,Xt,te):y.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,q,mt,Gt,J,ot,Me,Xt,te.data):y.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,q,mt,Gt,te.width,te.height,Me,te.data):V.texSubImage2D(V.TEXTURE_2D,q,mt,Gt,J,ot,Me,Xt,te);V.pixelStorei(V.UNPACK_ROW_LENGTH,sn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Yt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ke),V.pixelStorei(V.UNPACK_SKIP_ROWS,Jn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Te),q===0&&R.generateMipmaps&&V.generateMipmap(yt),_t.unbindTexture()},this.copyTextureToTexture3D=function(y,R,N=null,F=null,q=0){return y.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,F=arguments[1]||null,y=arguments[2],R=arguments[3],q=arguments[4]||0),Oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,R,N,F,q)},this.initRenderTarget=function(y){vt.get(y).__webglFramebuffer===void 0&&I.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?I.setTextureCube(y,0):y.isData3DTexture?I.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?I.setTexture2DArray(y,0):I.setTexture2D(y,0),_t.unbindTexture()},this.resetState=function(){b=0,E=0,P=null,_t.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var Zs=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ze=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,p=(o-u)/d;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ft:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,i=[],r=[],o=[],a=new U,l=new ae;for(let p=0;p<=t;p++){let m=p/t;i[p]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ge(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(ge(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ji=class extends ze{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},no=class extends ji{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vo(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,i(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Es=new U,Zr=new Vo,Kr=new Vo,jr=new Vo,io=class extends ze{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Es.subVectors(i[0],i[1]).add(i[0]),c=Es);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Es.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Es),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),A=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);A<1e-4&&(A=1),m<1e-4&&(m=A),g<1e-4&&(g=A),Zr.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,A,g),Kr.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,A,g),jr.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,A,g)}else this.curveType==="catmullrom"&&(Zr.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Kr.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),jr.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Zr.calc(l),Kr.calc(l),jr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cc(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Ng(s,t){let e=1-s;return e*e*t}function Fg(s,t){return 2*(1-s)*s*t}function Bg(s,t){return s*s*t}function Gi(s,t,e,n){return Ng(s,t)+Fg(s,e)+Bg(s,n)}function zg(s,t){let e=1-s;return e*e*e*t}function Og(s,t){let e=1-s;return 3*e*e*s*t}function kg(s,t){return 3*(1-s)*s*s*t}function Hg(s,t){return s*s*s*t}function Wi(s,t,e,n,i){return zg(s,t)+Og(s,e)+kg(s,n)+Hg(s,i)}var Ks=class extends ze{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wi(t,i.x,r.x,o.x,a.x),Wi(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends ze{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wi(t,i.x,r.x,o.x,a.x),Wi(t,i.y,r.y,o.y,a.y),Wi(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},js=class extends ze{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends ze{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qs=class extends ze{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Gi(t,i.x,r.x,o.x),Gi(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends ze{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Gi(t,i.x,r.x,o.x),Gi(t,i.y,r.y,o.y),Gi(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends ze{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(cc(a,l.x,c.x,u.x,h.x),cc(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ft().fromArray(i))}return this}},hc=Object.freeze({__proto__:null,ArcCurve:no,CatmullRomCurve3:io,CubicBezierCurve:Ks,CubicBezierCurve3:so,EllipseCurve:ji,LineCurve:js,LineCurve3:ro,QuadraticBezierCurve:Qs,QuadraticBezierCurve3:ao,SplineCurve:Js}),oo=class extends ze{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new hc[i.type]().fromJSON(i))}return this}},lo=class extends oo{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new js(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Qs(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ks(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Js(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new ji(t,e,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},co=class s extends tn{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ge(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new U,d=new ft,p=new U,m=new U,A=new U,g=0,f=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-g,p.z=f*0,A.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(A.x,A.y,A.z);break;default:g=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=A.x,p.y+=A.y,p.z+=A.z,p.normalize(),l.push(p.x,p.y,p.z),A.copy(m)}for(let M=0;M<=e;M++){let S=n+M*u*i,v=Math.sin(S),L=Math.cos(S);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*v,h.y=t[b].y,h.z=t[b].x*L,o.push(h.x,h.y,h.z),d.x=M/e,d.y=b/(t.length-1),a.push(d.x,d.y);let E=l[3*b+0]*v,P=l[3*b+1],_=l[3*b+0]*L;c.push(E,P,_)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let v=S+M*t.length,L=v,b=v+t.length,E=v+t.length+1,P=v+1;r.push(L,b,P),r.push(E,P,b)}this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("uv",new pe(a,2)),this.setAttribute("normal",new pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},$s=class s extends co{constructor(t=1,e=1,n=4,i=8){let r=new lo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}};var ho=class s extends tn{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],p=[],m=0,A=[],g=n/2,f=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(p,2));function M(){let v=new U,L=new U,b=0,E=(e-t)/n;for(let P=0;P<=r;P++){let _=[],C=P/r,w=C*(e-t)+t;for(let z=0;z<=i;z++){let B=z/i,H=B*l+a,K=Math.sin(H),G=Math.cos(H);L.x=w*K,L.y=-C*n+g,L.z=w*G,h.push(L.x,L.y,L.z),v.set(K,E,G).normalize(),d.push(v.x,v.y,v.z),p.push(B,1-C),_.push(m++)}A.push(_)}for(let P=0;P<i;P++)for(let _=0;_<r;_++){let C=A[_][P],w=A[_+1][P],z=A[_+1][P+1],B=A[_][P+1];(t>0||_!==0)&&(u.push(C,w,B),b+=3),(e>0||_!==r-1)&&(u.push(w,z,B),b+=3)}c.addGroup(f,b,0),f+=b}function S(v){let L=m,b=new ft,E=new U,P=0,_=v===!0?t:e,C=v===!0?1:-1;for(let z=1;z<=i;z++)h.push(0,g*C,0),d.push(0,C,0),p.push(.5,.5),m++;let w=m;for(let z=0;z<=i;z++){let H=z/i*l+a,K=Math.cos(H),G=Math.sin(H);E.x=_*G,E.y=g*C,E.z=_*K,h.push(E.x,E.y,E.z),d.push(0,C,0),b.x=K*.5+.5,b.y=G*.5*C+.5,p.push(b.x,b.y),m++}for(let z=0;z<i;z++){let B=L+z,H=w+z;v===!0?u.push(H,H+1,B):u.push(H+1,H,B),P+=3}c.addGroup(f,P,v===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tr=class s extends ho{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var er=class s extends tn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,d=new U,p=[],m=[],A=[],g=[];for(let f=0;f<=n;f++){let M=[],S=f/n,v=0;f===0&&o===0?v=.5/e:f===n&&l===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){let b=L/e;h.x=-t*Math.cos(i+b*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(i+b*r)*Math.sin(o+S*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),A.push(d.x,d.y,d.z),g.push(b+v,1-S),M.push(c++)}u.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){let S=u[f][M+1],v=u[f][M],L=u[f+1][M],b=u[f+1][M+1];(f!==0||o>0)&&p.push(S,v,b),(f!==n-1||l<Math.PI)&&p.push(v,L,b)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(A,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nr=class extends Kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ws(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Gg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var wi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uo=class extends wi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case pl:r=t,a=2*e-n;break;case gl:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pl:o=t,l=2*n-e;break;case gl:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(i-e),A=m*m,g=A*m,f=-d*g+2*d*A-d*m,M=(1+d)*g+(-1.5-2*d)*A+(-.5+d)*m+1,S=(-1-p)*g+(1.5+p)*A+.5*m,v=p*g-p*A;for(let L=0;L!==a;++L)r[L]=f*o[u+L]+M*o[c+L]+S*o[l+L]+v*o[h+L];return r}},fo=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},po=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ke=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Us:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case yr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return yr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Gg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let m=0;m!==n;++m){let A=e[h+m];if(A!==e[d+m]||A!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=Na;var jn=class extends Ke{constructor(t,e,n){super(t,e,n)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Us;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Ke{};go.prototype.ValueTypeName="color";var mo=class extends Ke{};mo.prototype.ValueTypeName="number";var Ao=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ir=class extends Ke{InterpolantFactoryMethodLinear(t){return new Ao(this.times,this.values,this.getValueSize(),t)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Ke{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Us;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Ke{};xo.prototype.ValueTypeName="vector";var yo=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null}}},Wg=new yo,Co=class{constructor(t){this.manager=t!==void 0?t:Wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},rr=class extends sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Qr=new ae,uc=new U,dc=new U,vo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;uc.setFromMatrixPosition(t.matrixWorld),e.position.copy(uc),dc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dc),e.updateMatrixWorld(),Qr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _o=class extends vo{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new _o}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Po="\\[\\]\\.:\\/",Xg=new RegExp("["+Po+"]","g"),Uo="[^"+Po+"]",Yg="[^"+Po.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",Uo),Kg=/(WCOD+)?/.source.replace("WCOD",Yg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uo),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uo),Jg=new RegExp("^"+Zg+Kg+jg+Qg+"$"),$g=["material","materials","bones","map"],Io=class{constructor(t,e,n){let i=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=Jg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);$g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=Io;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cm=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mo}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mo);var hr=256,cr=null,Pn=new Map,Ie=(s,t={})=>new nr({color:s,roughness:.6,metalness:.02,...t}),em=new er(1,28,18),ce=(s,t,e,n,i,r,o)=>{let a=new ve(em,o);return a.position.set(s,t,e),a.scale.set(n,i,r),a},Lo=(s,t,e)=>new ve(new $s(s,Math.max(.01,t-2*s),6,12),e);function nm(){if(cr)return cr;let s=document.createElement("canvas");s.width=s.height=hr;let t=new Ys({canvas:s,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setClearColor(0,0),t.setSize(hr,hr,!1);let e=new Zs;e.add(new rr(15267071,9083064,1.5));let n=new Qi(16774376,2.2);n.position.set(-3,6,6),e.add(n);let i=new Qi(16765088,1);i.position.set(4,2,-3),e.add(i);let r=new Ei(-2.4,2.4,2.4,-2.4,.1,40);return r.position.set(0,2.8,10),r.lookAt(0,2,0),cr={cv:s,r:t,scene:e,cam:r},cr}function Dc(s){let{cv:t,r:e,scene:n,cam:i}=nm();n.add(s),e.render(n,i),n.remove(s);let r=document.createElement("canvas");return r.width=r.height=hr,r.getContext("2d").drawImage(t,0,0),r}function Nc(s){let t="g"+s;if(Pn.has(t))return Pn.get(t);let e=new Ee,n=Ie("#e9a23a"),i=Ie("#f2c9a0",{emissive:"#f2c9a0",emissiveIntensity:.08}),r=Ie("#fff",{roughness:.9}),o=Math.sin(s*Math.PI/3);e.add(ce(0,1.7,0,.8,.95,.6,n)),e.add(ce(0,1.45,0,.82,.1,.62,r));for(let l of[-1,1]){let c=new Ee;c.position.set(l*.32,1.05,0),c.rotation.x=o*l*.7;let u=Lo(.23,1,Ie("#2a4a6a"));u.position.y=-.45,c.add(u),c.add(ce(0,-1,.14,.28,.17,.4,Ie("#5a3a20"))),e.add(c);let h=new Ee;h.position.set(l*.95,2.35,0),h.rotation.z=l*.25,h.rotation.x=-o*l*.6;let d=Lo(.2,.95,Ie("#fff0d8"));d.position.y=-.4,h.add(d),h.add(ce(0,-.95,0,.23,.23,.23,i)),e.add(h)}let a=new Ee;a.position.set(0,3.1,0),e.add(a),a.add(ce(0,0,0,.62,.6,.58,i));for(let l of[-1,1]){let c=new Ee;c.position.set(l*.24,.02,.5),c.add(ce(0,0,0,.13,.17,.07,Ie("#fff"))),c.add(ce(0,0,.04,.07,.09,.05,Ie("#241608"))),a.add(c),a.add(ce(l*.38,-.14,.42,.12,.08,.06,Ie("#ff9a8a")))}return a.add(ce(0,.35,0,.7,.45,.66,Ie("#3a9a8a"))),a.add(ce(0,.22,0,.72,.14,.68,r)),a.add(ce(0,.85,0,.2,.2,.2,r)),e.rotation.y=.4,Pn.set(t,Dc(e)),Pn.get(t)}function Fc(s){let t="f"+s;if(Pn.has(t))return Pn.get(t);let e=new Ee,n=Ie("#e8863a"),i=Ie("#fff",{roughness:.9}),r=Math.sin(s*Math.PI/3);e.add(ce(0,1.2,0,1.05,.7,.6,n)),e.add(ce(0,1.05,.2,.7,.45,.5,i));for(let[l,c]of[[-.6,.3],[-.6,-.3],[.6,.3],[.6,-.3]]){let u=Lo(.11,.8,Ie("#3a2418"));u.position.set(l,.5,c),u.rotation.z=r*(l>0?1:-1)*.35,e.add(u)}let o=ce(-1.25,1.5,0,.8,.28,.3,n);o.rotation.z=.7,e.add(o),e.add(ce(-1.75,1.85,0,.3,.2,.25,i));let a=new Ee;a.position.set(1.15,1.85,0),e.add(a),a.add(ce(0,0,0,.6,.55,.55,n)),a.add(ce(.5,-.15,0,.42,.28,.3,i)),a.add(ce(.9,-.05,0,.1,.08,.1,Ie("#222")));for(let l of[-1,1]){let c=new ve(new tr(.2,.6,12),n);c.position.set(-.05,.62,l*.3),a.add(c),a.add(ce(.28,.12,l*.45,.1,.13,.06,Ie("#222"))),a.add(ce(.25,.16,l*.49,.035,.04,.02,new Si({color:"#fff"})))}return e.rotation.y=-.3,Pn.set(t,Dc(e)),Pn.get(t)}var im=Zo("hs","#e0803a","#a8431f","#ffe08a")+`
.hs-slice{display:inline-block;width:calc(var(--u)*3.6);height:calc(var(--u)*3.6);border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff3b8,#f2c250 65%,#c98a2a);border:calc(var(--u)*.35) solid #fff}
.hs-heat{justify-content:center!important;display:flex;gap:calc(var(--u)*1.2);align-items:center;font-size:calc(var(--u)*4.6);direction:ltr}
.hs-heat .hs-bar{max-width:calc(var(--u)*34);flex:0 1 calc(var(--u)*34)}
.hs-heat .hs-bar b{background:linear-gradient(90deg,#6ad8ff,#ffd070,#ff7a3a)}
.hs-root{background:#9fc6e8}
`,Bc=["#e0503a","#3a8ae0","#e0a83a","#9a4ad0","#3ab87a","#e06aa8"],zc={teahouse:"teahouse",stack:"stack1",stack2:"stack2",speed:"speed",mill2:"mill2",seats:"seats",seats2:"seats2",helper:"helper"},Do={},ur=!1;function Oc(s){if(!Do[s]){let t=parseInt(s.slice(1),16);Do[s]=[t>>16&255,t>>8&255,t&255]}return Do[s]}function ts(s,t,e){let n=Oc(s),i=Oc(t),r=Math.max(0,Math.min(1,e));return`rgb(${Math.round(n[0]+(i[0]-n[0])*r)},${Math.round(n[1]+(i[1]-n[1])*r)},${Math.round(n[2]+(i[2]-n[2])*r)})`}var kc=s=>`\u200E${He(Math.floor(s/60))}:${He(String(Math.floor(s%60)).padStart(2,"0"))}`;function sm(){let s=12345,t=()=>(s=s*1664525+1013904223>>>0,s/4294967296),e=[],n=he.w,i=he.h;for(let l=0;l<130;l++){let c=-10+t()*(n+20),u=-3+t()*(i+14);c>2.5&&c<n-2.5&&u>2&&u<i-1||Math.abs(c-rn.x)<3&&u>i-6||e.push({x:c,y:u,s:.9+t()*.7})}let r=Array.from({length:36},()=>({x:t()*n,y:t()*i,w:1.6+t()*2.2})),o=Array.from({length:9},(l,c)=>({x:[4.5,51.5,7,49,33,39,4,52,20][c],y:[10,28,36,5,33,3.5,22,20,5][c],s:.5+t()*.5})),a=Array.from({length:16},(l,c)=>({a:c/16*Math.PI*2+t()*.2,s:.55+t()*.3}));return{pines:e,drifts:r,rocks:o,stones:a}}var es=sm(),rm=[[-6,9,8],[2,12,10],[11,8,7],[19,13,11],[29,9,8],[37,12,10],[46,9,8],[55,13,11],[63,8,7]],No=class{constructor(t,e,n){this.el=t,this.post=n||(()=>{}),al(e.lang),ol(e.gender==="girl"),this.age=Number(e.age)||5,this.save=$o(e.save),this.base=e.base||"./",this._bg=null;{let i=new Image;i.onload=()=>{this._bg=i},i.src=`${this.base}poster.webp`}this.sound=new ti,this.sound.muted=!!this.save.muted,document.getElementById("hs-style")||document.head.append(Et("style",{id:"hs-style"},im)),this.root=Et("div",{class:"hs-root",dir:ll()==="en"?"ltr":"rtl"}),t.append(this.root),this.cv=Et("canvas"),this.root.append(this.cv),this.g=this.cv.getContext("2d"),this.layer=Et("div",{class:"hs-layer"}),this.root.append(this.layer),this.mode="menu",this.clock=0,this.keys=new Set,this.joy=null,this.flakes=Array.from({length:60},()=>({x:Math.random(),y:Math.random(),s:.5+Math.random()})),this.steam=[],this.sparks=[],this.fx=[],this.c=null,this._demo(),this.cam={x:wt.x,y:wt.y},this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this._bind(),this.last=performance.now(),this._fonts().then(()=>{this.root.isConnected&&(this.showMenu(),this._loop())})}async _fonts(){try{let t=new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"});await Promise.race([t.load().then(e=>document.fonts.add(e)),new Promise(e=>setTimeout(e,900))])}catch{}}_demo(){this.demo=new Ui({seed:21}),this.demo.lit=5,this.demo.thawed=0,this.demo.teahouse=!0,this.demo.up=mr.length,this.demo.me.x=8,this.demo.me.y=36}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.cv.width=Math.round(this.cw*this.dpr),this.cv.height=Math.round(this.ch*this.dpr),this.u=Math.min(this.cw,this.ch)/100,this.pm=Math.min(this.cw,this.ch)/21,this.root.style.setProperty("--u",`${this.u}px`)}_bind(){let t=()=>this.sound.unlock();for(let n of["pointerdown","pointerup","touchend","click","keydown"])this.root.addEventListener(n,t,{capture:!0,passive:!0});this.cv.addEventListener("pointerdown",n=>{this.mode==="play"&&(this.cv.setPointerCapture(n.pointerId),this.joy={id:n.pointerId,x0:n.clientX,y0:n.clientY,x:n.clientX,y:n.clientY})}),this.cv.addEventListener("pointermove",n=>{this.joy&&this.joy.id===n.pointerId&&(this.joy.x=n.clientX,this.joy.y=n.clientY)});let e=n=>{this.joy&&this.joy.id===n.pointerId&&(this.joy=null)};this.cv.addEventListener("pointerup",e),this.cv.addEventListener("pointercancel",e),this._onKey=n=>{n.type==="keydown"?this.keys.add(n.key.toLowerCase()):this.keys.delete(n.key.toLowerCase())},window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKey),this._onVis=()=>{document.hidden?this.sound.suspend():this.sound.resume()},document.addEventListener("visibilitychange",this._onVis)}_input(){let t=0,e=0;if(this.joy){let i=this.u*9;t=(this.joy.x-this.joy.x0)/i,e=(this.joy.y-this.joy.y0)/i;let r=Math.hypot(t,e);r>1&&(t/=r,e/=r)}let n=this.keys;return(n.has("arrowleft")||n.has("a"))&&(t-=1),(n.has("arrowright")||n.has("d"))&&(t+=1),(n.has("arrowup")||n.has("w"))&&(e-=1),(n.has("arrowdown")||n.has("s"))&&(e+=1),{dx:t,dy:e}}_clear(){this.layer.replaceChildren()}_soundPill(){let t=Et("button",{class:"hs-soundpill",onclick:()=>this.sound.unlock()},Wt("sound"));this.layer.append(t);let e=()=>{this.root.isConnected&&(t.style.display=!this.sound.ctx||this.sound.on||this.sound.muted?"none":"block",setTimeout(e,600))};e()}hint(t,e=3200){this.hintEl&&(this.hintEl.textContent=t,this.hintEl.classList.add("show"),clearTimeout(this._ht),this._ht=setTimeout(()=>this.hintEl&&this.hintEl.classList.remove("show"),e))}showMenu(){this.mode="menu",this.paused=!1,this.c=null,this._clear(),this._demo(),this.sound.setMode("menu");let t=this.save.bestTime?` ${Wt("best")}: ${kc(this.save.bestTime)}`:"";this.layer.append(Et("div",{class:"hs-dim"},Et("div",{class:"hs-card"},Et("div",{class:"hs-logo"},Wt("title")),Et("div",{class:"hs-small"},Wt("goal")),Et("div",{class:"hs-small"},Wt("how")),t?Et("div",{class:"hs-small"},t):null,Et("button",{class:"hs-btn",onclick:()=>{this.sound.play("tap"),this.start()}},Wt("play")),Et("button",{class:"hs-btn dark",onclick:()=>this.post({type:"exit"})},Wt("exit"))))),this._soundPill()}start(){this.c=new Ui({easy:this.age<=4,seed:(Date.now()&65535)+1}),this.mode="play",this.paused=!1,this.fx=[],this.steam=[],this.sparks=[],this.cam={x:this.c.me.x,y:this.c.me.y},this._clear(),this.sound.setMode("play"),this.coinEl=Et("span",{}," 0"),this.stackEl=Et("span",{},""),this.lampEl=Et("span",{}," 0/10"),this.heatBar=Et("b",{style:"width:60%"});let t=Et("button",{class:"hs-round","aria-label":Wt("menu"),onclick:()=>this.showMenu()},"\u2261"),e=Et("button",{class:"hs-round","aria-label":Wt("paused"),onclick:()=>this.togglePause()},"II"),n=Et("span",{class:"hs-slice"}),i=Et("div",{class:"hs-top"},t,Et("div",{class:"hs-pill"},this.coinEl),Et("div",{class:"hs-pill"},n,this.stackEl),Et("div",{class:"hs-pill"},this.lampEl),e),r=Et("div",{class:"hs-top hs-heat",style:"top:calc(var(--u)*15.5)"},Et("span",{},""),Et("div",{class:"hs-bar"},this.heatBar),Et("span",{},""));this.hintEl=Et("div",{class:"hs-hint",style:"top:calc(var(--u)*23)"}),this.layer.append(i,r,this.hintEl),this._soundPill(),this.hint(Wt("mill"),5e3),this.said={}}togglePause(){this.mode==="play"&&(this.paused=!this.paused,this.paused?(this.pauseEl=Et("div",{class:"hs-dim"},Et("div",{class:"hs-card"},Et("div",{class:"hs-title"},Wt("paused")),Et("button",{class:"hs-btn",onclick:()=>this.togglePause()},Wt("resume")),Et("button",{class:"hs-btn dark",onclick:()=>this.showMenu()},Wt("menu")))),this.layer.append(this.pauseEl)):this.pauseEl&&this.pauseEl.remove())}_result(){let t=this.c,e=Math.round(t.time);this.save.bestTime=this.save.bestTime?Math.min(this.save.bestTime,e):e,this.save.finished+=1,this.save.guests+=t.thawed,this.post({type:"save",save:this.save}),this.sound.play("win"),this.layer.append(Et("div",{class:"hs-dim"},Et("div",{class:"hs-card"},Et("div",{class:"hs-title"}," ",Wt("done")),Et("div",{class:"hs-small"},Wt("doneText")),Et("div",{class:"hs-pill"},` ${Wt("guests")}: ${He(t.thawed)}`),Et("div",{class:"hs-pill"},` ${Wt("time")}: ${kc(e)}`),Et("div",{class:"hs-small"},Wt("win")),Et("button",{class:"hs-btn",onclick:()=>{this._clear(),this.start()}},Wt("again")),Et("button",{class:"hs-btn dark",onclick:()=>this.showMenu()},Wt("menu")))))}_loop(){let t=e=>{if(!this.root.isConnected)return;let n=Math.min(.05,(e-this.last)/1e3);this.last=e,this.clock+=n,this.mode==="play"&&!this.paused?this._update(n):this.mode==="menu"&&(this.demo.heat=.85,this.demo.step(n),this._particles(this.demo,n),this._camTo(this.demo,n,!0)),this._draw(),this.raf=requestAnimationFrame(t)};this.raf=requestAnimationFrame(t)}_camTo(t,e,n){let i=this.cw/2/this.pm,r=this.ch/2/this.pm,o=n?wt.x+2:t.me.x,a=n?wt.y+3:t.me.y,l=2.5;he.w+2*l<=i*2?o=he.w/2:o=Math.max(i-l,Math.min(he.w-i+l,o)),he.h+2*l<=r*2?a=he.h/2:a=Math.max(r-l,Math.min(he.h-r+l,a));let c=Math.min(1,e*5);this.cam.x+=(o-this.cam.x)*c,this.cam.y+=(a-this.cam.y)*c}_target(t){let e=t.nextUpgrade;if(e&&t.coins>=e.cost)return{x:e.x,y:e.y};let n=t.me;if(n.stack>=Math.min(t.stackMax,4)||n.stack>0&&t.heat<.5)return{x:wt.x,y:wt.y+wt.r+1};if(t.piles.length){let i=null,r=1e9;for(let o of t.piles){let a=Math.hypot(o.x-n.x,o.y-n.y);a<r&&(r=a,i=o)}if(r<14&&(n.stack>=1||t.heat>.5))return i}if(n.stack<t.stackMax){let i=t.mills[0],r=-9;for(let o of t.mills){let a=o.tray-Math.hypot(o.pad.x-n.x,o.pad.y-n.y)*.12;a>r&&(r=a,i=o)}return i.pad}return{x:wt.x,y:wt.y+wt.r+1}}_update(t){let e=this.c;for(let i of e.step(t,this._input()))switch(i.type){case"cut":Math.hypot(i.x-e.me.x,i.y-e.me.y)<14&&this.sound.play("cut");break;case"pick":this.sound.play("pick");break;case"drop":this.sound.play("drop"),this.fx.push({x:i.x,y:i.y-1.2,text:"",t:0,life:.8}),this._burst(wt.x,wt.y,2);break;case"splash":this.sound.play("splash");break;case"arrive":this.sound.play("arrive"),this.said.guest||(this.said.guest=1,this.hint(Wt("guestIn"),3e3));break;case"thaw":this.sound.play("thaw"),this.fx.push({x:i.x,y:i.y-1.8,text:"",t:0,life:1.2}),this._burst(i.x,i.y,6);break;case"coin":this.sound.play("coin"),this.fx.push({x:i.x,y:i.y-1,text:`+${He(i.n)}`,t:0,life:1});break;case"tea":this.sound.play("tea"),this.fx.push({x:i.x,y:i.y-1.6,text:"",t:0,life:1});break;case"buy":this.sound.play("buy"),this.hint(`${Wt("bought")}: ${Wt(zc[i.id])}`,3200),this.fx.push({x:i.x,y:i.y-1.5,text:"",t:0,life:1.2}),this._burst(i.x,i.y,10);break;case"lantern":this.sound.play("lantern"),this.hint(Wt("lantern"),3200),this._burst(Li[i.i].x,Li[i.i].y,8);break;case"glow":this.sound.play("glow"),this.hint(Wt("glow"),4e3);break;case"done":this._result();break;default:break}this._particles(e,t);let n=e.nextUpgrade;this.coinEl.textContent=` ${He(e.coins)}`,this.stackEl.textContent=`${He(e.me.stack)}/${He(e.stackMax)}`,this.lampEl.textContent=` ${He(e.lit)}/${He($n.length)}`,this.heatBar.style.width=`${Math.round(e.heat*100)}%`,e.heat<.28&&e.me.stack===0&&!this.said.cool&&(this.said.cool=1,this.hint(Wt("cooling"),3500),setTimeout(()=>{this.said.cool=0},3e4)),e.me.stack>=Math.min(e.stackMax,4)&&!this.said.spring&&e.heat<.9&&(this.said.spring=1,this.hint(Wt("toSpring"),3500),setTimeout(()=>{this.said.spring=0},2e4)),e.piles.length&&e.piles[0].t>4&&!this.said.coins&&e.coinsTotal===0&&(this.said.coins=1,this.hint(Wt("coins"),3500)),n&&e.coins>=n.cost&&!this.said["pad"+e.up]&&(this.said["pad"+e.up]=1,this.hint(`${n.ico} ${Wt("pad")}`,3500)),this._camTo(e,t,!1)}_burst(t,e,n){for(let i=0;i<n;i++)this.sparks.push({x:t+(Math.random()-.5)*1.5,y:e-.6,vx:(Math.random()-.5)*3,vy:-1.5-Math.random()*2,t:0,life:.7+Math.random()*.5,c:["#ffe08a","#fff","#ffb36a"][i%3]})}_particles(t,e){Math.random()<e*(3+t.heat*26)&&this.steam.push({x:wt.x+(Math.random()-.5)*wt.r*1.6,y:wt.y+(Math.random()-.5)*wt.r*1.2,t:0,life:1.6+Math.random()*1.4,s:.5+Math.random()*.7,vx:(Math.random()-.5)*.4}),this.steam.length>90&&this.steam.splice(0,20);for(let n of this.steam)n.t+=e;this.steam=this.steam.filter(n=>n.t<n.life);for(let n of this.sparks)n.t+=e,n.x+=n.vx*e,n.y+=n.vy*e,n.vy+=4*e;this.sparks=this.sparks.filter(n=>n.t<n.life),t.state!=="play"&&Math.random()<e*14&&this.sparks.push({x:4+Math.random()*48,y:36,vx:(Math.random()-.5)*.6,vy:-2.2-Math.random()*1.5,t:0,life:3.4,c:"#ffcf70",lift:1});for(let n of this.sparks)n.lift&&(n.vy-=3.9*e);for(let n of this.fx)n.t+=e;this.fx=this.fx.filter(n=>n.t<n.life)}_sx(t){return this.cw/2+(t-this.cam.x)*this.pm}_sy(t){return this.ch/2+(t-this.cam.y)*this.pm}_txt(t,e,n,i,r="#fff",o="rgba(60,30,10,.9)"){let a=this.g;a.font=`900 ${i}px Tajawal, system-ui, sans-serif`,a.textAlign="center",a.lineWidth=i*.2,a.strokeStyle=o,a.lineJoin="round",a.strokeText(t,e,n),a.fillStyle=r,a.fillText(t,e,n)}_draw(){let t=this.g;t.setTransform(this.dpr,0,0,this.dpr,0,0);let e=this.mode==="menu"||!this.c?this.demo:this.c,n=this.cw,i=this.ch,r=this.pm,o=t.createLinearGradient(0,0,0,i);if(o.addColorStop(0,"#8fb2dc"),o.addColorStop(1,"#cfe4f6"),t.fillStyle=o,t.fillRect(0,0,n,i),this._bg){let h=this._bg,d=Math.max(n/h.width,i/h.height),p=h.width*d,m=h.height*d;t.drawImage(h,(n-p)/2,(i-m)/2,p,m),t.fillStyle="rgba(226,240,251,.2)",t.fillRect(0,0,n,i)}this._mountains(t);let a=this._sy(0);t.fillStyle="rgba(224,236,247,.3)",t.fillRect(0,Math.max(0,a-r*.5),n,i),t.fillStyle="rgba(244,249,253,.34)",t.beginPath(),t.roundRect(this._sx(0),this._sy(0),he.w*r,he.h*r,r*1.5),t.fill();{let h=this._sx(0),d=this._sy(0),p=he.w*r,m=he.h*r,A=t.createLinearGradient(h,d,h+p*.6,d+m);A.addColorStop(0,"rgba(255,240,215,.55)"),A.addColorStop(.5,"rgba(255,255,255,0)"),A.addColorStop(1,"rgba(120,150,210,.35)"),t.fillStyle=A,t.beginPath(),t.roundRect(h,d,p,m,r*1.5),t.fill(),t.strokeStyle="rgba(150,175,210,.35)",t.lineWidth=r*.12;for(let g=0;g<26;g++){let f=h+g*17.3%he.w*r,M=d+(g*9.1+4)%he.h*r;t.beginPath(),t.moveTo(f-r*1.2,M),t.quadraticCurveTo(f,M-r*.5,f+r*1.2,M),t.stroke()}for(let g=0;g<70;g++){let f=h+g*13.7%he.w*r,M=d+(g*7.9+2)%he.h*r,S=.4+.6*Math.abs(Math.sin(this.clock*1.6+g));t.fillStyle=`rgba(255,255,255,${.5*S})`,t.fillRect(f-r*.05,M-r*.18,r*.1,r*.36),t.fillRect(f-r*.18,M-r*.05,r*.36,r*.1)}}t.fillStyle="rgba(170,200,228,.4)";for(let h of es.drifts)t.beginPath(),t.ellipse(this._sx(h.x),this._sy(h.y),r*h.w,r*h.w*.34,0,0,6.3),t.fill();t.fillStyle="rgba(255,255,255,.7)";for(let h of es.drifts)t.beginPath(),t.ellipse(this._sx(h.x),this._sy(h.y)-r*h.w*.08,r*h.w*.86,r*h.w*.24,0,0,6.3),t.fill();this._paths(t),this._spring(t,e),this._pad(t,e),this._teahouseSpot(t,e);let l=[];for(let h of es.pines)l.push({y:h.y,f:()=>this._pine(t,h.x,h.y,h.s)});for(let h of es.rocks)l.push({y:h.y,f:()=>this._rock(t,h)});Li.forEach((h,d)=>l.push({y:h.y,f:()=>this._lantern(t,h,d<e.lit,d)}));for(let h of e.mills)l.push({y:h.y+1.5,f:()=>this._mill(t,h,e)});e.teahouse&&l.push({y:Le.y+2,f:()=>this._tea(t)});for(let h of e.piles)l.push({y:h.y,f:()=>this._coinPile(t,h)});for(let h of e.guests)l.push({y:h.y,f:()=>this._guest(t,h,e)});e.helper&&l.push({y:e.helper.y,f:()=>this._fox(t,e.helper)}),this.mode!=="menu"&&l.push({y:e.me.y+.01,f:()=>this._person(t,e)}),l.sort((h,d)=>h.y-d.y);for(let h of l)h.f();this._steam(t),this.mode==="play"&&!this.paused&&e.state==="play"&&this._arrow(t,e);for(let h of this.fx){let d=h.t/h.life;t.globalAlpha=1-d*d,this._txt(h.text,this._sx(h.x),this._sy(h.y)-d*r*2,this.u*4.4)}t.globalAlpha=1;for(let h of this.sparks)t.globalAlpha=Math.max(0,1-h.t/h.life),t.fillStyle=h.c,t.beginPath(),t.arc(this._sx(h.x),this._sy(h.y),this.u*(h.lift?.9:.55),0,6.3),t.fill();t.globalAlpha=1;let u=.24*(1-e.lit/$n.length)+0;t.fillStyle=`rgba(38,58,130,${u})`,t.fillRect(0,0,n,i),t.globalCompositeOperation="source-over",Li.forEach((h,d)=>{if(d>=e.lit)return;let p=this._sx(h.x),m=this._sy(h.y-1.4);if(p<-r*8||p>n+r*8||m<-r*8||m>i+r*8)return;let A=r*(5.5+Math.sin(this.clock*3+d)*.3),g=t.createRadialGradient(p,m,0,p,m,A);g.addColorStop(0,"rgba(255,160,60,.30)"),g.addColorStop(1,"rgba(255,170,70,0)"),t.fillStyle=g,t.beginPath(),t.arc(p,m,A,0,6.3),t.fill()}),t.globalCompositeOperation="source-over",e.state!=="play"&&(t.fillStyle=`rgba(255,214,120,${Math.min(.28,(e.glowT||0)*.1)})`,t.fillRect(0,0,n,i)),t.fillStyle="rgba(255,255,255,.75)";for(let h of this.flakes)h.y=(h.y+(.045+h.s*.04)*.016)%1,h.x=(h.x+3e-4*h.s+1)%1,t.beginPath(),t.arc(h.x*n,h.y*i,this.u*(.25+h.s*.25),0,6.3),t.fill();if(this.joy&&this.mode==="play"){let h=this.cv.getBoundingClientRect();t.strokeStyle="rgba(255,255,255,.7)",t.lineWidth=this.u*.6,t.beginPath(),t.arc(this.joy.x0-h.left,this.joy.y0-h.top,this.u*9,0,6.3),t.stroke(),t.fillStyle="rgba(255,255,255,.5)",t.beginPath(),t.arc(this.joy.x-h.left,this.joy.y-h.top,this.u*3.2,0,6.3),t.fill()}}_mountains(t){let e=this.pm,n=this._sy(0)+e*.3;if(n<-e*2)return;let i=.55,r=this.cw/2-this.cam.x*e*i;for(let o=0;o<2;o++){let a=o===0?1:.7;t.fillStyle=o===0?"#9fb8da":"#b6cde8";for(let[l,c,u]of rm){let h=(o===0?r:this.cw/2-this.cam.x*e*.4)+(l+(o?4:0))*e*i*1.4,d=c*e*a*1.1,p=u*e*.9;t.beginPath(),t.moveTo(h-p,n),t.lineTo(h,n-d),t.lineTo(h+p,n),t.closePath(),t.fill(),t.fillStyle="#fff",t.beginPath(),t.moveTo(h-p*.38,n-d*.62),t.lineTo(h,n-d),t.lineTo(h+p*.38,n-d*.62),t.lineTo(h+p*.14,n-d*.7),t.lineTo(h,n-d*.6),t.lineTo(h-p*.14,n-d*.7),t.closePath(),t.fill(),t.fillStyle=o===0?"#9fb8da":"#b6cde8"}}}_paths(t){let e=this.pm;t.lineCap="round",t.lineJoin="round";let n=(r,o,a)=>{t.strokeStyle=a,t.lineWidth=o*e,t.beginPath(),r.forEach(([l,c],u)=>u?t.lineTo(this._sx(l),this._sy(c)):t.moveTo(this._sx(l),this._sy(c))),t.stroke()},i=[[[rn.x,rn.y+1],[rn.x,31],[26,26],[23,22]],[[23,22],[18,21.5],[14.5,21]],[[24,29],[19,32],[17.5,33.5]],[[34,21],[38,19],[41.5,18]]];for(let r of i)n(r,3,"#d9d3c4");for(let r of i)n(r,2.4,"#ece7da")}_spring(t,e){let n=this.pm,i=this._sx(wt.x),r=this._sy(wt.y),o=wt.r*n;if(i<-o*2||i>this.cw+o*2||r<-o*2||r>this.ch+o*2)return;let a=e.heat,l=t.createRadialGradient(i,r,o*.8,i,r,o*(1.5+a*.7));l.addColorStop(0,`rgba(255,190,120,${.08+a*.28})`),l.addColorStop(1,"rgba(255,190,120,0)"),t.fillStyle=l,t.beginPath(),t.arc(i,r,o*2.4,0,6.3),t.fill(),t.fillStyle="#7e8da0",t.beginPath(),t.arc(i,r,o*1.12,0,6.3),t.fill();for(let u of es.stones){let h=i+Math.cos(u.a)*o*1.02,d=r+Math.sin(u.a)*o*1.02;t.fillStyle="#a6b4c4",t.beginPath(),t.ellipse(h,d,n*u.s*.95,n*u.s*.7,u.a,0,6.3),t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(h,d-n*.18,n*u.s*.6,n*u.s*.25,0,0,6.3),t.fill()}let c=t.createRadialGradient(i,r-o*.2,o*.1,i,r,o);c.addColorStop(0,ts("#a9c4d8","#9ff3e6",a)),c.addColorStop(1,ts("#6f93b4","#2fb9cf",a)),t.fillStyle=c,t.beginPath(),t.arc(i,r,o,0,6.3),t.fill(),t.strokeStyle=`rgba(255,255,255,${.3+a*.3})`,t.lineWidth=n*.12;for(let u=0;u<3;u++){let h=(this.clock*.35+u/3)%1;t.globalAlpha=(1-h)*.8,t.beginPath(),t.ellipse(i,r,o*(.25+h*.7),o*(.25+h*.7)*.9,0,0,6.3),t.stroke()}if(t.globalAlpha=1,a<.45){t.fillStyle=`rgba(235,248,255,${(.45-a)*1.6})`;for(let u=0;u<5;u++){let h=u*1.3+.4;t.beginPath(),t.ellipse(i+Math.cos(h)*o*.55,r+Math.sin(h)*o*.5,n*.7,n*.38,h,0,6.3),t.fill()}}t.lineCap="round",t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=n*.35,t.beginPath(),t.arc(i,r,o*1.2,0,6.3),t.stroke(),t.strokeStyle=ts("#7fd0ff","#ff8a3a",a),t.lineWidth=n*.3,t.beginPath(),t.arc(i,r,o*1.2,-Math.PI/2,-Math.PI/2+a*6.283),t.stroke(),this.mode==="play"&&this._txt("",i,r+o*1.55+n*.4,n*1.1,"#fff","rgba(30,60,90,.7)")}_pad(t,e){let n=e.nextUpgrade;if(!n||e.state!=="play")return;let i=this.pm,r=this._sx(n.x),o=this._sy(n.y),a=e.coins>=n.cost,l=.5+.5*Math.sin(this.clock*4);t.fillStyle=a?`rgba(120,255,160,${.28+l*.2})`:`rgba(255,230,120,${.2+l*.12})`,t.beginPath(),t.arc(r,o,2.3*i,0,6.3),t.fill(),t.setLineDash([i*.5,i*.4]),t.strokeStyle=a?"#3ad070":"#ffd23a",t.lineWidth=i*.18,t.beginPath(),t.arc(r,o,2.3*i,0,6.3),t.stroke(),t.setLineDash([]),this._txt(n.ico,r,o+i*.5,i*1.8,"#fff","rgba(40,20,0,.6)"),this._txt(Wt(zc[n.id]),r,o-i*2.7,i*.9),this._txt(` ${He(n.cost)}`,r,o+i*2.15+.4*i,i*1,a?"#c8ffd8":"#ffe9a0")}_teahouseSpot(t,e){if(e.teahouse)return;let n=this.pm,i=this._sx(Le.x),r=this._sy(Le.y);t.save(),t.globalAlpha=.28,this._teaBody(t,i,r,n),t.restore()}_tea(t){this._teaBody(t,this._sx(Le.x),this._sy(Le.y),this.pm);let e=this._sx(Le.x),n=this._sy(Le.y),i=this.pm;for(let r of[-3.2,3.4])t.fillStyle="#9a6a3a",t.beginPath(),t.ellipse(e+r*i,n+i*4.2,i*.9,i*.4,0,0,6.3),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(e+r*i,n+i*3.95,i*.22,0,6.3),t.fill()}_teaBody(t,e,n,i){t.fillStyle="#f1e4cc",t.strokeStyle="#6a4222",t.lineWidth=i*.12,t.fillRect(e-i*3.4,n-i*1.4,i*6.8,i*3.6),t.strokeRect(e-i*3.4,n-i*1.4,i*6.8,i*3.6),t.fillStyle="#7a4a26";for(let r of[-3.4,-1.1,1.1,3.4])t.fillRect(e+r*i-i*.14,n-i*1.4,i*.28,i*3.6);t.fillStyle="#3a6ab0",t.fillRect(e-i*1,n-i*.4,i*2,i*1.1),t.fillStyle="#fff",t.fillRect(e-i*.12,n-i*.4,i*.24,i*1.1),t.fillStyle="#c8453a",t.beginPath(),t.moveTo(e-i*4.6,n-i*1.2),t.quadraticCurveTo(e-i*2.4,n-i*1.9,e-i*1.8,n-i*3.4),t.lineTo(e+i*1.8,n-i*3.4),t.quadraticCurveTo(e+i*2.4,n-i*1.9,e+i*4.6,n-i*1.2),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.moveTo(e-i*1.8,n-i*3.4),t.lineTo(e+i*1.8,n-i*3.4),t.lineTo(e+i*2.6,n-i*2.4),t.quadraticCurveTo(e,n-i*2.9,e-i*2.6,n-i*2.4),t.closePath(),t.fill(),t.fillStyle="#ffb347",t.beginPath(),t.ellipse(e+i*2.7,n+i*.3,i*.35,i*.5,0,0,6.3),t.fill(),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.arc(e-i*2.3,n-i*.4,i*.55,0,6.3),t.fill(),t.fillStyle="#7a4a26",t.fillRect(e-i*2.55,n-i*.4,i*.5,i*.35)}_pine(t,e,n,i){let r=this._sx(e),o=this._sy(n);if(r<-90||o<-90||r>this.cw+90||o>this.ch+90)return;let a=this.pm*2.6*i;t.fillStyle="rgba(40,70,110,.16)",t.beginPath(),t.ellipse(r,o+a*.05,a*.5,a*.15,0,0,6.3),t.fill(),t.fillStyle="#6a4a2a",t.fillRect(r-a*.04,o-a*.2,a*.08,a*.25);let l=["#2f7a5a","#3a8a62","#46a06c"];for(let c=0;c<3;c++){let u=a*(.45-c*.1),h=o-a*.15-c*a*.3;t.fillStyle=l[c],t.beginPath(),t.moveTo(r-u,h),t.lineTo(r,h-a*.45),t.lineTo(r+u,h),t.closePath(),t.fill(),t.fillStyle="#fff",t.beginPath(),t.moveTo(r-u*.55,h-a*.2),t.lineTo(r,h-a*.45),t.lineTo(r+u*.55,h-a*.2),t.quadraticCurveTo(r,h-a*.1,r-u*.55,h-a*.2),t.fill()}}_rock(t,e){let n=this._sx(e.x),i=this._sy(e.y),r=this.pm*e.s*1.6;n<-60||i<-60||n>this.cw+60||i>this.ch+60||(t.fillStyle="#8a98aa",t.beginPath(),t.ellipse(n,i-r*.2,r*.6,r*.4,0,0,6.3),t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(n,i-r*.4,r*.45,r*.2,0,0,6.3),t.fill())}_lantern(t,e,n,i){let r=this._sx(e.x),o=this._sy(e.y),a=this.pm;if(r<-60||o<-100||r>this.cw+60||o>this.ch+100)return;t.fillStyle="rgba(40,70,110,.16)",t.beginPath(),t.ellipse(r,o,a*.5,a*.16,0,0,6.3),t.fill(),t.fillStyle="#6a4222",t.fillRect(r-a*.08,o-a*2.2,a*.16,a*2.2),t.fillRect(r-a*.5,o-a*2.2,a*.9,a*.12);let l=Math.sin(this.clock*1.6+i)*a*.06,c=r+a*.35+l,u=o-a*1.7;t.strokeStyle="#4a2a10",t.lineWidth=a*.05,t.beginPath(),t.moveTo(r+a*.35,o-a*2.14),t.lineTo(c,u-a*.36),t.stroke(),t.fillStyle=n?"#ffc25a":"#b9a98e",t.strokeStyle=n?"#a8541a":"#6a5a46",t.lineWidth=a*.07,t.beginPath(),t.ellipse(c,u,a*.36,a*.5,0,0,6.3),t.fill(),t.stroke(),n&&(t.fillStyle="#fff2b0",t.beginPath(),t.ellipse(c,u,a*.17,a*.28,0,0,6.3),t.fill()),t.fillStyle="#4a2a10",t.fillRect(c-a*.2,u-a*.56,a*.4,a*.1),t.fillRect(c-a*.2,u+a*.46,a*.4,a*.1),n||(t.fillStyle="#fff",t.beginPath(),t.ellipse(c,u-a*.52,a*.24,a*.1,0,0,6.3),t.fill())}_mill(t,e,n){let i=this.pm,r=this._sx(e.x),o=this._sy(e.y);if(r<-i*8||o<-i*8||r>this.cw+i*8||o>this.ch+i*8)return;t.fillStyle="rgba(40,70,110,.18)",t.beginPath(),t.ellipse(r,o+i*1.9,i*3.2,i*.7,0,0,6.3),t.fill(),t.fillStyle="#b98650",t.strokeStyle="#6a4222",t.lineWidth=i*.12,t.fillRect(r-i*2.4,o-i*1.2,i*4.8,i*3.1),t.strokeRect(r-i*2.4,o-i*1.2,i*4.8,i*3.1);for(let A=1;A<4;A++)t.beginPath(),t.moveTo(r-i*2.4,o-i*1.2+A*i*.78),t.lineTo(r+i*2.4,o-i*1.2+A*i*.78),t.stroke();t.fillStyle="#4a6a9a",t.beginPath(),t.moveTo(r-i*3,o-i*1.1),t.lineTo(r-i*1.6,o-i*2.8),t.lineTo(r+i*1.6,o-i*2.8),t.lineTo(r+i*3,o-i*1.1),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.moveTo(r-i*1.6,o-i*2.8),t.lineTo(r+i*1.6,o-i*2.8),t.lineTo(r+i*2.2,o-i*2.1),t.quadraticCurveTo(r,o-i*2.4,r-i*2.2,o-i*2.1),t.fill();let a=this.clock*(e.work?14:4)+e.x,l=r,c=o+i*.4;t.fillStyle="#dfe5ec",t.strokeStyle="#7a8694",t.lineWidth=i*.1,t.beginPath(),t.arc(l,c,i*.95,0,6.3),t.fill(),t.stroke(),t.strokeStyle="#98a4b2";for(let A=0;A<8;A++){let g=a+A*Math.PI/4;t.beginPath(),t.moveTo(l,c),t.lineTo(l+Math.cos(g)*i*.95,c+Math.sin(g)*i*.95),t.stroke()}t.fillStyle="#7a8694",t.beginPath(),t.arc(l,c,i*.18,0,6.3),t.fill();let u=r-i*3.4,h=o+i*1.2;t.fillStyle="#c8a05a",t.beginPath(),t.ellipse(u,h+i*.4,i*.9,i*.5,0,0,6.3),t.fill(),t.fillStyle="#e8c07a";for(let A=0;A<5;A++)t.beginPath(),t.ellipse(u+(A-2)*i*.28,h+Math.sin(A*2)*i*.12,i*.28,i*.17,A,0,6.3),t.fill();t.strokeStyle="#a07a3a",t.lineWidth=i*.06;for(let A=0;A<5;A++)t.beginPath(),t.ellipse(u+(A-2)*i*.28,h+Math.sin(A*2)*i*.12,i*.28,i*.17,A,0,6.3),t.stroke();let d=this._sx(e.pad.x),p=this._sy(e.pad.y),m=n.me&&n.me.near===e;t.setLineDash([i*.4,i*.35]),t.strokeStyle=m?"#3ad070":"rgba(255,200,90,.9)",t.lineWidth=i*.14,t.beginPath(),t.arc(d,p,2.2*i,0,6.3),t.stroke(),t.setLineDash([]),t.fillStyle="#9a6a3a",t.strokeStyle="#5a3a18",t.lineWidth=i*.1,t.beginPath(),t.roundRect(d-i*1.5,p-i*.75,i*3,i*1.5,i*.25),t.fill(),t.stroke();for(let A=0;A<e.tray;A++){let g=A%4,f=Math.floor(A/4);this._slice(t,d-i*1+g*i*.66,p-i*.28+f*i*.5,i*.3)}e.tray>=gr&&this._txt("",d,p-i*1.2,i*.9,"#fff","rgba(20,90,40,.9)")}_slice(t,e,n,i){t.fillStyle="#f4d27a",t.strokeStyle="#c4862a",t.lineWidth=i*.28,t.beginPath(),t.ellipse(e,n,i*1.1,i*.82,0,0,6.3),t.fill(),t.stroke(),t.fillStyle="#fff0b8",t.beginPath(),t.ellipse(e-i*.2,n-i*.1,i*.4,i*.28,0,0,6.3),t.fill()}_coinPile(t,e){let n=this._sx(e.x),i=this._sy(e.y),r=this.pm;if(n<-40||i<-40||n>this.cw+40||i>this.ch+40)return;let o=Math.sin(this.clock*4+e.x)*r*.08,a=Math.min(4,1+Math.floor(e.n/3));t.fillStyle="rgba(40,70,110,.2)",t.beginPath(),t.ellipse(n,i+r*.1,r*.55,r*.2,0,0,6.3),t.fill();for(let c=0;c<a;c++){let u=n+(c%2?r*.22:-r*.18),h=i-c*r*.2+o;t.fillStyle="#ffd23a",t.strokeStyle="#b8820a",t.lineWidth=r*.06,t.beginPath(),t.ellipse(u,h,r*.42,r*.24,0,0,6.3),t.fill(),t.stroke(),t.fillStyle="#fff3a8",t.beginPath(),t.ellipse(u-r*.08,h-r*.03,r*.17,r*.08,0,0,6.3),t.fill()}let l=.5+.5*Math.sin(this.clock*6+e.y);t.fillStyle=`rgba(255,255,255,${l})`,t.beginPath(),t.arc(n+r*.35,i-r*.7+o,r*.07,0,6.3),t.fill()}_steam(t){let e=this.pm;for(let n of this.steam){let i=n.t/n.life,r=this._sx(n.x+n.vx*n.t*2),o=this._sy(n.y)-i*e*4.2;t.fillStyle=`rgba(255,255,255,${(1-i)*.32})`,t.beginPath(),t.arc(r,o,e*n.s*(.5+i*.9),0,6.3),t.fill()}}_arrow(t,e){let n=this._target(e),i=e.me;if(Math.hypot(n.x-i.x,n.y-i.y)<5)return;let o=Math.atan2(n.y-i.y,n.x-i.x),a=this.pm,l=this._sx(i.x)+Math.cos(o)*a*3.1,c=this._sy(i.y)-a*.9+Math.sin(o)*a*3.1+Math.sin(this.clock*6)*a*.1;t.save(),t.translate(l,c),t.rotate(o),t.fillStyle="rgba(255,255,255,.9)",t.strokeStyle="rgba(40,70,120,.85)",t.lineWidth=a*.1,t.beginPath(),t.moveTo(a*.55,0),t.lineTo(-a*.3,-a*.42),t.lineTo(-a*.1,0),t.lineTo(-a*.3,a*.42),t.closePath(),t.fill(),t.stroke(),t.restore()}_person(t,e){let n=e.me,i=this._sx(n.x),r=this._sy(n.y),o=this.pm,a=n.vx||n.vy,l=Math.abs(Math.sin(this.clock*10))*(a?o*.1:0);t.save(),t.translate(i,r-l),t.scale(n.face||1,1),t.fillStyle="rgba(40,70,110,.22)",t.beginPath(),t.ellipse(0,l,o*.55,o*.18,0,0,6.3),t.fill();let c=Math.min(.16,1.5/e.stackMax);for(let u=0;u<n.stack;u++){let h=-o*.5-u*o*c;t.fillStyle=u%2?"#f0cc6a":"#f6da86",t.strokeStyle="#c4862a",t.lineWidth=o*.05,t.beginPath(),t.ellipse(-o*.66,h,o*.36,o*.13,0,0,6.3),t.fill(),t.stroke()}if(n.stack>0&&(t.strokeStyle="#8a5a2a",t.lineWidth=o*.06,t.beginPath(),t.moveTo(-o*.4,-o*.9),t.lineTo(-o*.55,-o*.5),t.moveTo(-o*.4,-o*.5),t.lineTo(-o*.2,-o*.4),t.stroke()),!ur)try{let u=o*5.2;t.drawImage(Nc(a?Math.floor(this.clock*9)%6:0),-u/2,o*.05-u*.91+0,u,u),t.restore();return}catch{ur=!0}t.fillStyle="#2a4a6a",t.fillRect(-o*.3,-o*.3,o*.22,o*.35),t.fillRect(o*.08,-o*.3,o*.22,o*.35),t.fillStyle="#e9a23a",t.beginPath(),t.roundRect(-o*.45,-o*1,o*.9,o*.8,o*.2),t.fill(),t.fillStyle="#fff",t.fillRect(-o*.45,-o*.62,o*.9,o*.08),t.fillStyle="#f2c9a0",t.beginPath(),t.arc(0,-o*1.3,o*.38,0,6.3),t.fill(),t.fillStyle="#2a1a0a",t.beginPath(),t.arc(o*.12,-o*1.3,o*.05,0,6.3),t.fill(),t.fillStyle="rgba(255,120,120,.5)",t.beginPath(),t.arc(o*.24,-o*1.2,o*.08,0,6.3),t.fill(),t.fillStyle="#3a9a8a",t.beginPath(),t.arc(0,-o*1.5,o*.42,Math.PI,0),t.fill(),t.fillStyle="#fff",t.fillRect(-o*.42,-o*1.52,o*.84,o*.13),t.beginPath(),t.arc(0,-o*1.96,o*.11,0,6.3),t.fill(),t.restore()}_fox(t,e){let n=this._sx(e.x),i=this._sy(e.y),r=this.pm*.9;if(t.save(),t.translate(n,i),t.scale(e.face||1,1),t.fillStyle="rgba(40,70,110,.2)",t.beginPath(),t.ellipse(0,0,r*.55,r*.17,0,0,6.3),t.fill(),!ur)try{let o=r*3.6;t.drawImage(Fc(e.vx||e.vy?Math.floor(this.clock*9)%6:0),-o/2,r*.05-o*.91,o,o);for(let a=0;a<e.bag;a++)t.fillStyle="#f4d27a",t.strokeStyle="#c4862a",t.lineWidth=r*.05,t.beginPath(),t.ellipse(-r*.05,-r*.9-a*r*.1,r*.28,r*.1,0,0,6.3),t.fill(),t.stroke();t.restore();return}catch{ur=!0}t.fillStyle="#e8863a",t.beginPath(),t.ellipse(-r*.55,-r*.5,r*.5,r*.2,-.5,0,6.3),t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(-r*.9,-r*.72,r*.17,r*.12,-.5,0,6.3),t.fill(),t.fillStyle="#e8863a",t.beginPath(),t.ellipse(0,-r*.45,r*.42,r*.3,0,0,6.3),t.fill(),t.beginPath(),t.arc(r*.35,-r*.8,r*.3,0,6.3),t.fill(),t.beginPath(),t.moveTo(r*.18,-r*1),t.lineTo(r*.2,-r*1.38),t.lineTo(r*.4,-r*1.05),t.fill(),t.beginPath(),t.moveTo(r*.4,-r*1.05),t.lineTo(r*.55,-r*1.38),t.lineTo(r*.6,-r*.95),t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(r*.5,-r*.72,r*.17,r*.12,0,0,6.3),t.fill(),t.fillStyle="#2a1a0a",t.beginPath(),t.arc(r*.42,-r*.85,r*.04,0,6.3),t.fill(),t.beginPath(),t.arc(r*.62,-r*.74,r*.05,0,6.3),t.fill();for(let o=0;o<e.bag;o++)t.fillStyle="#f4d27a",t.strokeStyle="#c4862a",t.lineWidth=r*.05,t.beginPath(),t.ellipse(-r*.05,-r*.78-o*r*.1,r*.28,r*.1,0,0,6.3),t.fill(),t.stroke();t.restore()}_guest(t,e,n){let i=this.pm,r=this._sx(e.x),o=this._sy(e.y);if(r<-i*3||o<-i*4||r>this.cw+i*3||o>this.ch+i*4)return;let a=i*.95,l=e.state==="soak",c=e.state==="in"||e.state==="toSeat"||e.state==="toTea"||e.state==="leave",u=e.frost,h=!c&&!l&&u>.2?Math.sin(this.clock*34+e.id)*a*.035*u:0,d=c?Math.abs(Math.sin(this.clock*9+e.id))*a*.09:0;t.save(),t.translate(r+h,o-d),t.scale(e.face||1,1),l||(t.fillStyle="rgba(40,70,110,.2)",t.beginPath(),t.ellipse(0,d,a*.5,a*.16,0,0,6.3),t.fill()),l&&(t.save(),t.beginPath(),t.rect(-a,-a*3,a*2,a*2.4),t.clip());let p="#bfe6ff",m=M=>ts(M,p,u*.7),A=u<.35,g=Bc[e.hue%Bc.length];e.kind==="monkey"?(t.strokeStyle=m("#8a5a3a"),t.lineWidth=a*.14,t.lineCap="round",t.beginPath(),t.moveTo(-a*.3,-a*.4),t.quadraticCurveTo(-a*.95,-a*.5,-a*.8,-a*1.1),t.stroke(),t.fillStyle=m("#8a5a3a"),t.beginPath(),t.ellipse(0,-a*.6,a*.4,a*.45,0,0,6.3),t.fill(),t.beginPath(),t.arc(-a*.36,-a*1.3,a*.18,0,6.3),t.arc(a*.36,-a*1.3,a*.18,0,6.3),t.fill(),t.beginPath(),t.arc(0,-a*1.22,a*.38,0,6.3),t.fill(),t.fillStyle=m("#f0c8a8"),t.beginPath(),t.ellipse(0,-a*1.12,a*.26,a*.22,0,0,6.3),t.fill(),t.fillStyle="#e8908a",t.beginPath(),t.arc(-a*.36,-a*1.3,a*.09,0,6.3),t.arc(a*.36,-a*1.3,a*.09,0,6.3),t.fill()):e.kind==="bear"?(t.fillStyle=m("#c8935a"),t.beginPath(),t.ellipse(0,-a*.6,a*.45,a*.46,0,0,6.3),t.fill(),t.beginPath(),t.arc(-a*.32,-a*1.5,a*.15,0,6.3),t.arc(a*.32,-a*1.5,a*.15,0,6.3),t.fill(),t.beginPath(),t.arc(0,-a*1.25,a*.4,0,6.3),t.fill(),t.fillStyle=m("#f0d8b0"),t.beginPath(),t.ellipse(0,-a*1.1,a*.2,a*.15,0,0,6.3),t.fill(),t.fillStyle="#3a2210",t.beginPath(),t.ellipse(0,-a*1.17,a*.07,a*.045,0,0,6.3),t.fill()):(t.fillStyle=m("#2a4a6a"),t.fillRect(-a*.28,-a*.3,a*.2,a*.32),t.fillRect(a*.08,-a*.3,a*.2,a*.32),t.fillStyle=m(g),t.beginPath(),t.roundRect(-a*.42,-a*1,a*.84,a*.78,a*.2),t.fill(),t.fillStyle=m("#f2c9a0"),t.beginPath(),t.arc(0,-a*1.3,a*.36,0,6.3),t.fill(),t.fillStyle=m("#4a2f1a"),t.beginPath(),t.arc(0,-a*1.4,a*.38,Math.PI,0),t.fill(),e.id%2&&(t.beginPath(),t.arc(0,-a*1.8,a*.14,0,6.3),t.fill()),t.fillStyle=m("#fff"),t.fillRect(-a*.4,-a*1.02,a*.8,a*.13));let f=e.kind==="person"?-a*1.3:e.kind==="monkey"?-a*1.25:-a*1.28;if(t.strokeStyle="#2a1a0a",t.fillStyle="#2a1a0a",t.lineWidth=a*.05,t.lineCap="round",l||u>.6?(t.beginPath(),t.arc(a*.13,f,a*.06,.1,Math.PI-.1),t.stroke(),t.beginPath(),t.arc(-a*.13,f,a*.06,.1,Math.PI-.1),t.stroke()):(t.beginPath(),t.arc(a*.13,f,a*.05,0,6.3),t.arc(-a*.13,f,a*.05,0,6.3),t.fill()),t.beginPath(),t.arc(0,f+a*.16,a*.08,.2,Math.PI-.2,!A),t.stroke(),A&&(t.fillStyle="rgba(255,110,120,.55)",t.beginPath(),t.arc(a*.24,f+a*.1,a*.07,0,6.3),t.arc(-a*.24,f+a*.1,a*.07,0,6.3),t.fill()),l&&e.kind==="person"&&(t.fillStyle="#fff",t.beginPath(),t.roundRect(-a*.3,-a*1.78,a*.6,a*.2,a*.08),t.fill()),u>.25){t.fillStyle=`rgba(255,255,255,${Math.min(1,u*1.3)})`,t.beginPath(),t.ellipse(0,-a*1.62,a*.34,a*.12,0,0,6.3),t.fill(),t.fillStyle=`rgba(190,235,255,${Math.min(.95,u*1.2)})`,t.strokeStyle="#7ab8e0",t.lineWidth=a*.03;for(let[M,S,v]of[[-.45,-1.1,.16],[.45,-.8,.14],[.3,-1.65,.12],[-.3,-.6,.12]])t.beginPath(),t.moveTo(a*M,a*(S-v)),t.lineTo(a*(M+v*.7),a*S),t.lineTo(a*M,a*(S+v)),t.lineTo(a*(M-v*.7),a*S),t.closePath(),t.fill(),t.stroke()}if(e.state==="tea"&&(t.fillStyle="#fff",t.strokeStyle="#6a4222",t.lineWidth=a*.05,t.beginPath(),t.arc(a*.4,-a*.55,a*.14,0,Math.PI),t.fill(),t.stroke()),l){t.restore();let M=ts("#7fa8c8","#35bdd0",n.heat);t.fillStyle=M,t.globalAlpha=.92,t.beginPath(),t.ellipse(0,-a*.58,a*.72,a*.22,0,0,6.3),t.fill(),t.globalAlpha=1,t.strokeStyle="rgba(255,255,255,.7)",t.lineWidth=a*.04,t.beginPath(),t.ellipse(0,-a*.58,a*(.72+.1*Math.sin(this.clock*3+e.id)),a*.22,0,0,6.3),t.stroke()}t.restore(),e.state==="wait"&&u>.5&&this._txt("",r,o-i*2.4+Math.sin(this.clock*3+e.id)*i*.1,i*.7,"#fff","rgba(40,90,150,.8)")}pause(){this.sound.suspend(),this.mode==="play"&&!this.paused&&this.togglePause()}dispose(){cancelAnimationFrame(this.raf),clearTimeout(this._ht),this.sound.dispose(),this.ro&&this.ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKey),this.root.remove()}},Fo={start(s,t,e){let n=new No(s,t||{},e);return Fo.last=n,{dispose:()=>n.dispose(),pause:()=>n.pause()}}};window.HotSpring=Fo;var Em=Fo;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
