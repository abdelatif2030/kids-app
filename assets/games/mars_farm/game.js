(()=>{function X(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))r==null||r===!1||(s==="class"?n.className=r:s.startsWith("on")?n.addEventListener(s.slice(2).toLowerCase(),r):s==="style"?n.style.cssText=r:n.setAttribute(s,r===!0?"":r));for(let s of e.flat())s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(String(s)));return n}function hl(i){let t="ar",e=!1;return{setLang:n=>{t=n==="en"?"en":"ar"},setGirl:n=>{e=!!n},getLang:()=>t,t:n=>{let s=`${n}_${e?"f":"m"}`,r=i[s]?s:n;return i[r]?i[r][t==="en"?1:0]:n},num:n=>t==="en"?String(n):String(n).replace(/[0-9]/g,s=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[s])}}function ul(i,t,e,n="#ffd23a"){return`
.${i}-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:${e}}
.${i}-root canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.${i}-layer{position:absolute;inset:0;pointer-events:none}
.${i}-layer button,.${i}-layer .${i}-card{pointer-events:auto}
.${i}-top{position:absolute;top:max(calc(var(--u)*2.5),env(safe-area-inset-top));left:calc(var(--u)*3);right:calc(var(--u)*3);display:flex;gap:calc(var(--u)*1.6);direction:ltr;align-items:center;justify-content:space-between}
.${i}-pill{background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.5) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*4);padding:calc(var(--u)*1) calc(var(--u)*3);display:flex;align-items:center;gap:calc(var(--u)*1.4);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4);white-space:nowrap}
.${i}-bar{flex:1;height:calc(var(--u)*2.4);border-radius:99px;background:rgba(0,0,0,.4);border:calc(var(--u)*.35) solid #fff;overflow:hidden;position:relative}
.${i}-bar b{display:block;height:100%;background:linear-gradient(180deg,#7af0d0,#2ab898);border-radius:99px}
.${i}-round{width:calc(var(--u)*10.5);height:calc(var(--u)*10.5);border-radius:50%;font-size:calc(var(--u)*5);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit;background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.5) solid #fff;color:#fff;box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4)}
.${i}-round:active{transform:scale(.94)}
.${i}-hint{position:absolute;left:50%;top:calc(var(--u)*17);transform:translateX(-50%);background:rgba(10,40,60,.78);border:calc(var(--u)*.4) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*3.8);padding:calc(var(--u)*1.2) calc(var(--u)*4);white-space:nowrap;opacity:0;transition:opacity .35s;pointer-events:none;max-width:94%;overflow:hidden;text-overflow:ellipsis}
.${i}-hint.show{opacity:1}
.${i}-dim{position:absolute;inset:0;background:rgba(5,25,40,.55);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*4);box-sizing:border-box;pointer-events:auto}
.${i}-card{background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.7) solid ${n};border-radius:calc(var(--u)*5);padding:calc(var(--u)*3.4) calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);width:calc(var(--u)*80);max-width:100%;max-height:100%;overflow:auto;box-sizing:border-box;color:#fff;box-shadow:0 calc(var(--u)*2) calc(var(--u)*6) rgba(0,10,30,.5)}
.${i}-logo{font-size:calc(var(--u)*10);font-weight:900;color:${n};-webkit-text-stroke:calc(var(--u)*.8) rgba(0,30,50,.9);paint-order:stroke fill;text-align:center;line-height:1.1}
.${i}-title{font-size:calc(var(--u)*8);font-weight:900;color:${n};-webkit-text-stroke:calc(var(--u)*.5) rgba(0,30,50,.8);paint-order:stroke fill;text-align:center;line-height:1.1}
.${i}-small{font-size:calc(var(--u)*3.8);font-weight:700;text-align:center;opacity:.95}
.${i}-stars{font-size:calc(var(--u)*11)}.${i}-stars .off{filter:grayscale(1);opacity:.3}
.${i}-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*5);color:#fff;border:none;border-radius:999px;padding:calc(var(--u)*1.6) calc(var(--u)*6);min-height:calc(var(--u)*11.5);cursor:pointer;background:linear-gradient(180deg,#6ae08a,#2fa85a);box-shadow:0 calc(var(--u)*.9) 0 #1a6a3a,inset 0 calc(var(--u)*.5) 0 rgba(255,255,255,.35);width:100%}
.${i}-btn.alt{background:linear-gradient(180deg,#ff8a6a,#e0502a);box-shadow:0 calc(var(--u)*.9) 0 #902a0a}
.${i}-btn.dark{background:linear-gradient(180deg,#4a9ab8,#2a6a88);box-shadow:0 calc(var(--u)*.9) 0 #0a3a50;font-size:calc(var(--u)*4.2)}
.${i}-btn:active{transform:translateY(calc(var(--u)*.5))}
.${i}-btn:focus-visible,.${i}-round:focus-visible,.${i}-lv:focus-visible,.${i}-bld:focus-visible{outline:calc(var(--u)*.7) solid ${n};outline-offset:calc(var(--u)*.5)}
.${i}-lvs{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.8);width:100%}
.${i}-lv{border:none;font-family:inherit;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.4) calc(var(--u)*.6);color:#fff;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.4);font-size:calc(var(--u)*2.8);background:linear-gradient(180deg,#4ab8d8,#2a78a8);box-shadow:0 calc(var(--u)*.6) 0 #0a3a60;min-height:calc(var(--u)*18)}
.${i}-lv i{font-style:normal;font-size:calc(var(--u)*6.5)}
.${i}-lv.lock{background:linear-gradient(180deg,#b8c4cc,#8a98a4);box-shadow:0 calc(var(--u)*.6) 0 #5a6a78}
.${i}-bot{position:absolute;left:calc(var(--u)*2);right:calc(var(--u)*2);bottom:max(calc(var(--u)*2),env(safe-area-inset-bottom));display:flex;gap:calc(var(--u)*1.6);justify-content:center;direction:ltr;align-items:flex-end}
.${i}-bld{font-family:inherit;font-weight:900;border:calc(var(--u)*.45) solid #fff;border-radius:calc(var(--u)*3);color:#fff;background:linear-gradient(180deg,${t},${e});padding:calc(var(--u)*1) calc(var(--u)*2);min-width:calc(var(--u)*17);font-size:calc(var(--u)*3);display:flex;flex-direction:column;align-items:center;cursor:pointer;gap:calc(var(--u)*.2);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4)}
.${i}-bld i{font-style:normal;font-size:calc(var(--u)*6)}
.${i}-bld.can{background:linear-gradient(180deg,#6ae08a,#2fa85a);animation:${i}pulse 1s infinite}
.${i}-bld.done{opacity:.55;filter:grayscale(.5)}
.${i}-bld small{font-size:calc(var(--u)*2.5);opacity:.95;font-weight:700}
@keyframes ${i}pulse{50%{transform:scale(1.07)}}
@media (orientation:landscape){.${i}-card{width:calc(var(--u)*115);max-width:94vw}.${i}-logo{font-size:calc(var(--u)*8)}.${i}-lvs{grid-template-columns:repeat(8,1fr)}.${i}-lv{min-height:calc(var(--u)*24);font-size:calc(var(--u)*3.2)}}
.${i}-soundpill{position:absolute;left:50%;bottom:calc(var(--u)*22);transform:translateX(-50%);z-index:30;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto}
`}var fs=(i,t,e)=>i<t?t:i>e?e:i;function dl(i){let t=i>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}var Kt=12,Wi=12,Hi=99,uh=2,fl=14,pl=3,dh=2,fh=10,br=4,ke=[{id:0,x:3,y:3,w:6,h:6,cost:0,level:1},{id:1,x:3,y:0,w:6,h:3,cost:60,level:2},{id:2,x:0,y:3,w:3,h:6,cost:120,level:3},{id:3,x:9,y:3,w:3,h:6,cost:180,level:4},{id:4,x:3,y:9,w:6,h:3,cost:260,level:5},{id:5,x:0,y:0,w:3,h:3,cost:340,level:6},{id:6,x:9,y:0,w:3,h:3,cost:420,level:7},{id:7,x:0,y:9,w:3,h:3,cost:500,level:8},{id:8,x:9,y:9,w:3,h:3,cost:600,level:9}],xl=new Int8Array(Kt*Kt).fill(-1);for(let i of ke)for(let t=i.y;t<i.y+i.h;t++)for(let e=i.x;e<i.x+i.w;e++)xl[t*Kt+e]=i.id;var Hn=(i,t)=>i<0||t<0||i>=Kt||t>=Kt?-1:xl[t*Kt+i],Ce={wheat:{time:10,level:1},carrot:{time:15,level:2},corn:{time:20,level:4}},ci={bread:{bld:"bakery",need:{wheat:2},time:12},cheese:{bld:"dairy",need:{milk:2},time:16},juice:{bld:"juicer",need:{carrot:2},time:14}},wn=["wheat","carrot","corn","milk","bread","cheese","juice"],gl={wheat:3,carrot:4,corn:5,milk:6,bread:10,cheese:16,juice:12},ph={wheat:1,carrot:2,corn:4,milk:1,bread:3,cheese:5,juice:6},nn={field:{cost:8,step:0,level:1,w:1,h:1,max:60},pen:{cost:45,step:30,level:1,w:1,h:1,max:6},home:{cost:80,step:40,level:2,w:1,h:1,max:8},bakery:{cost:120,step:0,level:3,w:1,h:1,max:1},dairy:{cost:200,step:0,level:5,w:1,h:1,max:1},juicer:{cost:200,step:0,level:6,w:1,h:1,max:1},spaceport:{cost:900,step:0,level:12,w:2,h:2,max:1}},sn={x:7,y:7,w:2,h:2},ml=50,Al=25,wr=[{tasks:[{k:"harvest",item:"wheat",n:8},{k:"have",b:"field",n:6},{k:"deliver",n:1}],unlock:[]},{tasks:[{k:"harvest",item:"carrot",n:6},{k:"have",b:"home",n:1},{k:"milk",n:3}],unlock:["carrot","home","region:1"]},{tasks:[{k:"have",b:"bakery",n:1},{k:"make",item:"bread",n:4},{k:"deliver",n:3}],unlock:["bakery","region:2"]},{tasks:[{k:"harvest",item:"corn",n:8},{k:"colonists",n:2},{k:"regions",n:3}],unlock:["corn","region:3"]},{tasks:[{k:"have",b:"dairy",n:1},{k:"make",item:"cheese",n:3},{k:"have",b:"pen",n:2}],unlock:["dairy","region:4"]},{tasks:[{k:"have",b:"juicer",n:1},{k:"make",item:"juice",n:4},{k:"colonists",n:4}],unlock:["juicer","region:5"]},{tasks:[{k:"deliver",n:5},{k:"have",b:"home",n:3},{k:"earn",n:250}],unlock:["region:6"]},{tasks:[{k:"regions",n:5},{k:"goats",n:5},{k:"make",item:"bread",n:8}],unlock:["region:7"]},{tasks:[{k:"colonists",n:8},{k:"deliver",n:6},{k:"make",item:"cheese",n:5}],unlock:["region:8"]},{tasks:[{k:"regions",n:7},{k:"make",item:"juice",n:8},{k:"earn",n:500}],unlock:[]},{tasks:[{k:"have",b:"home",n:5},{k:"regions",n:9},{k:"earn",n:700}],unlock:[]},{tasks:[{k:"have",b:"spaceport",n:1},{k:"colonists",n:12},{k:"deliver",n:8}],unlock:["spaceport"]}],Tr=i=>30+20*i,ps=(i,t,e,n)=>typeof i=="number"&&Number.isFinite(i)?fs(i,t,e):n,Ie=(i,t,e,n)=>Math.round(ps(i,t,e,n)),vl=()=>Object.fromEntries(wn.map(i=>[i,0])),Er=()=>({harvest:vl(),make:vl(),deliver:0,milk:0,earn:0}),Gi=class i{constructor(t={}){this.seed=Ie(t.seed,1,1e9,7),this.speed=t.speed||1,this.level=1,this.coins=20,this.inv=Object.fromEntries(wn.map(e=>[e,0])),this.inv.wheat=2,this.regions=ke.map(e=>e.id===0),this.blds=[],this.grid=new Int16Array(Kt*Kt),this.lv=Er(),this.levelReady=!1,this.orders=[],this.orderSeq=0,this.colonists=0,this.arr=0,this.time=0,this.delivered=0,this.won=!1,this.shuttle=null,this.events=[],this.nextId=1,t.save&&t.save.v===1?this._load(t.save):this._fresh(),this.fillOrders(),this._check()}static fromSave(t,e={}){return new i({...e,save:t})}_fresh(){this._place({k:"hq",x:sn.x,y:sn.y,w:2,h:2});for(let[t,e]of[[4,4],[5,4],[4,5],[5,5]])this._place({k:"field",x:t,y:e,w:1,h:1,crop:null,t:0});this._place({k:"pen",x:7,y:4,w:1,h:1,goats:[{s:"hungry",t:0}]})}_place(t){t.id=this.nextId++,this.blds.push(t);for(let e=t.y;e<t.y+t.h;e++)for(let n=t.x;n<t.x+t.w;n++)this.grid[e*Kt+n]=t.id;return t}_load(t){this.level=Ie(t.level,1,Wi,1),this.coins=Ie(t.coins,0,1e7,20);for(let s of wn)this.inv[s]=Ie(t.inv&&t.inv[s],0,Hi,s==="wheat"?2:0);this.regions=ke.map(s=>s.id===0||Array.isArray(t.regions)&&t.regions.includes(s.id)),this.colonists=Ie(t.colonists,0,99,0),this.orderSeq=Ie(t.orderSeq,0,1e9,0),this.delivered=Ie(t.delivered,0,1e7,0),this.won=!!t.won,this.levelReady=!1;let e=t.lv&&typeof t.lv=="object"?t.lv:{};this.lv=Er();for(let s of["deliver","milk","earn"])this.lv[s]=Ie(e[s],0,1e7,0);for(let s of["harvest","make"])if(e[s]&&typeof e[s]=="object")for(let r of wn)this.lv[s][r]=Ie(e[s][r],0,1e7,0);this._place({k:"hq",x:sn.x,y:sn.y,w:2,h:2});let n={};for(let s of Array.isArray(t.blds)?t.blds:[]){if(!s||typeof s!="object"||!nn[s.k])continue;let r=nn[s.k],a=Ie(s.x,-1,Kt,-1),o=Ie(s.y,-1,Kt,-1);if(n[s.k]=(n[s.k]||0)+1,n[s.k]>r.max||!this._footprintFree(a,o,r.w,r.h,!0))continue;let l={k:s.k,x:a,y:o,w:r.w,h:r.h};if(l.k==="field")l.crop=Ce[s.crop]?s.crop:null,l.t=l.crop?ps(s.t,0,999,0):0;else if(l.k==="pen"){l.goats=[];for(let c of(Array.isArray(s.goats)?s.goats:[]).slice(0,pl)){let h=c&&["hungry","eat","milk"].includes(c.s)?c.s:"hungry";l.goats.push({s:h,t:h==="eat"?ps(c.t,0,fl,0):0})}l.goats.length||l.goats.push({s:"hungry",t:0})}else(l.k==="bakery"||l.k==="dairy"||l.k==="juicer")&&(l.q=Ie(s.q,0,br,0),l.t=ps(s.t,0,99,0),l.out=Ie(s.out,0,Hi,0));this._place(l)}for(let s of this.blds)for(let r=s.y;r<s.y+s.h;r++)for(let a=s.x;a<s.x+s.w;a++)this.regions[Hn(a,r)]=!0;if(this.blds.length===1&&this._fresh2(),Array.isArray(t.orders))for(let s of t.orders.slice(0,4)){if(!s||typeof s.need!="object"||!s.need)continue;let r={};for(let a of wn){let o=Ie(s.need[a],0,20,0);o>0&&this.orderable(a)&&(r[a]=o)}Object.keys(r).length&&this.orders.push({id:this.nextId++,need:r,reward:Ie(s.reward,1,99999,10)})}this.won&&(this.shuttle={t:0,done:!0})}_fresh2(){for(let[t,e]of[[4,4],[5,4],[4,5],[5,5]])this._place({k:"field",x:t,y:e,w:1,h:1,crop:null,t:0});this._place({k:"pen",x:7,y:4,w:1,h:1,goats:[{s:"hungry",t:0}]})}toSave(){return{v:1,level:this.level,coins:Math.floor(this.coins),inv:{...this.inv},regions:ke.filter(t=>this.regions[t.id]).map(t=>t.id),blds:this.blds.filter(t=>t.k!=="hq").map(t=>{let e={k:t.k,x:t.x,y:t.y};return t.k==="field"&&(e.crop=t.crop,e.t=Math.round(t.t*10)/10),t.k==="pen"&&(e.goats=t.goats.map(n=>({s:n.s,t:Math.round(n.t*10)/10}))),t.q!==void 0&&(e.q=t.q,e.t=Math.round(t.t*10)/10,e.out=t.out),e}),lv:JSON.parse(JSON.stringify(this.lv)),orders:this.orders.map(t=>({need:{...t.need},reward:t.reward})),orderSeq:this.orderSeq,colonists:this.colonists,delivered:this.delivered,won:this.won}}bldAt(t,e){let n=t>=0&&e>=0&&t<Kt&&e<Kt?this.grid[e*Kt+t]:0;return n&&this.blds.find(s=>s.id===n)||null}count(t){return this.blds.reduce((e,n)=>e+(n.k===t?1:0),0)}goatCount(){return this.blds.reduce((t,e)=>t+(e.k==="pen"?e.goats.length:0),0)}regionsOpen(){return this.regions.filter(Boolean).length}capacity(){return this.count("home")*dh}_footprintFree(t,e,n,s,r=!1){if(t<0||e<0||t+n>Kt||e+s>Kt)return!1;for(let a=e;a<e+s;a++)for(let o=t;o<t+n;o++)if(this.grid[a*Kt+o]||!r&&!this.regions[Hn(o,a)])return!1;return!0}costOf(t){let e=nn[t];return e.cost+e.step*Math.max(0,this.count(t)-(t==="pen"?1:0))}canBuild(t,e,n){let s=nn[t];return s?this.level<s.level?{ok:!1,why:"level",level:s.level}:this.count(t)>=s.max?{ok:!1,why:"max"}:this._footprintFree(e,n,s.w,s.h)?this.coins<this.costOf(t)?{ok:!1,why:"coins",cost:this.costOf(t)}:{ok:!0}:{ok:!1,why:"spot"}:{ok:!1,why:"unknown"}}build(t,e,n){let s=this.canBuild(t,e,n);if(!s.ok)return s;let r=nn[t];this.coins-=this.costOf(t);let a={k:t,x:e,y:n,w:r.w,h:r.h};return t==="field"&&(a.crop=null,a.t=0),t==="pen"&&(a.goats=[{s:"hungry",t:0}]),(t==="bakery"||t==="dairy"||t==="juicer")&&(a.q=0,a.t=0,a.out=0),this._place(a),this.events.push({type:"build",kind:t,x:e,y:n}),this._check(),{ok:!0,b:a}}spots(t){let e=nn[t],n=[];for(let s=0;s<Kt;s++)for(let r=0;r<Kt;r++)this._footprintFree(r,s,e.w,e.h)&&n.push({x:r,y:s});return n}buyGoat(){let t=ml+Al*Math.max(0,this.goatCount()-1),e=this.blds.find(n=>n.k==="pen"&&n.goats.length<pl);return e?this.coins<t?{ok:!1,why:"coins",cost:t}:(this.coins-=t,e.goats.push({s:"hungry",t:0}),this.events.push({type:"goat",x:e.x,y:e.y}),this._check(),{ok:!0}):{ok:!1,why:"pen"}}goatCost(){return ml+Al*Math.max(0,this.goatCount()-1)}unlockRegion(t){let e=ke[t];return!e||this.regions[t]?{ok:!1,why:"open"}:this.level<e.level?{ok:!1,why:"level",level:e.level}:this.coins<e.cost?{ok:!1,why:"coins",cost:e.cost}:(this.coins-=e.cost,this.regions[t]=!0,this.events.push({type:"region",id:t}),this._check(),{ok:!0})}cropReady(t){return!!t.crop&&t.t>=Ce[t.crop].time}plant(t,e){return!t||t.k!=="field"||t.crop||!Ce[e]||this.level<Ce[e].level?!1:(t.crop=e,t.t=0,this.events.push({type:"plant",x:t.x,y:t.y,crop:e}),!0)}harvest(t){if(!t||t.k!=="field"||!this.cropReady(t))return 0;let e=t.crop,n=Math.min(uh,Hi-this.inv[e]);return n<=0?0:(this.inv[e]+=n,this.lv.harvest[e]=(this.lv.harvest[e]||0)+n,t.crop=null,t.t=0,this.events.push({type:"harvest",x:t.x,y:t.y,crop:e,n}),this._check(),n)}plantAll(t){let e=0;for(let n of this.blds)this.plant(n,t)&&e++;return e}harvestAll(){let t=0;for(let e of this.blds)this.harvest(e)&&t++;return t}tapPen(t){let e={milk:0,fed:0,hungryNoFood:!1,busy:!1};for(let n of t.goats)n.s==="milk"&&(n.s="hungry",n.t=0,e.milk++);e.milk&&(this.inv.milk=Math.min(Hi,this.inv.milk+e.milk),this.lv.milk+=e.milk,this.events.push({type:"milk",x:t.x,y:t.y,n:e.milk}));for(let n of t.goats)if(n.s==="hungry"){let s=this.inv.wheat>0?"wheat":this.inv.corn>0?"corn":null;if(!s){e.hungryNoFood=!0;continue}this.inv[s]--,n.s="eat",n.t=0,e.fed++}else n.s==="eat"&&(e.busy=!0);return e.fed&&this.events.push({type:"feed",x:t.x,y:t.y,n:e.fed}),this._check(),e}goodOf(t){return t.k==="bakery"?"bread":t.k==="dairy"?"cheese":t.k==="juicer"?"juice":null}tapFactory(t){let e=this.goodOf(t),n={out:0,loaded:0,missing:null,full:!1};if(!e)return n;if(t.out>0){let r=Math.min(t.out,Hi-this.inv[e]);this.inv[e]+=r,t.out-=r,n.out=r,this.lv.make[e]=(this.lv.make[e]||0)+r,r&&this.events.push({type:"made",x:t.x,y:t.y,good:e,n:r})}let s=ci[e].need;for(;t.q<br;){if(!Object.entries(s).every(([r,a])=>this.inv[r]>=a)){n.missing=Object.keys(s).find(r=>this.inv[r]<s[r]);break}for(let[r,a]of Object.entries(s))this.inv[r]-=a;t.q++,n.loaded++}return!n.loaded&&t.q>=br&&(n.full=!0),n.loaded&&this.events.push({type:"load",x:t.x,y:t.y,good:e,n:n.loaded}),this._check(),n}maxOrders(){return this.level<3?2:this.level<7?3:4}fillOrders(){for(;this.orders.length<this.maxOrders();)this.orders.push(this._makeOrder())}_makeOrder(){let t=dl(this.seed*977+this.orderSeq*7919+13);this.orderSeq++;let e=wn.filter(a=>this.orderable(a)),n=fs(1+(this.level>=4&&t()<.5?1:0)+(this.level>=8?1:0),1,3),s={};for(let a=0;a<n&&e.length;a++){let o=e.splice(Math.floor(t()*e.length),1)[0],l=gl[o]<=6;s[o]=fs(Math.floor(1+t()*(1+this.level/3)),1,4)*(l?2:1)}let r=0;for(let[a,o]of Object.entries(s))r+=gl[a]*o;return{id:this.nextId++,need:s,reward:Math.round(r*(1.25+.02*this.level))}}orderable(t){if(ph[t]>this.level)return!1;let e=ci[t];return!e||this.count(e.bld)>0}canSend(t){return Object.entries(t.need).every(([e,n])=>this.inv[e]>=n)}sendOrder(t){let e=this.orders.findIndex(s=>s.id===t);if(e<0)return{ok:!1,why:"gone"};let n=this.orders[e];if(!this.canSend(n))return{ok:!1,why:"items"};for(let[s,r]of Object.entries(n.need))this.inv[s]-=r;return this.orders.splice(e,1),this.coins+=n.reward,this.lv.earn+=n.reward,this.lv.deliver++,this.delivered++,this.events.push({type:"deliver",reward:n.reward,need:n.need}),this.fillOrders(),this._check(),{ok:!0,reward:n.reward}}taskValue(t){switch(t.k){case"harvest":return this.lv.harvest[t.item]||0;case"make":return this.lv.make[t.item]||0;case"deliver":return this.lv.deliver;case"milk":return this.lv.milk;case"earn":return this.lv.earn;case"have":return this.count(t.b);case"goats":return this.goatCount();case"colonists":return this.colonists;case"regions":return this.regionsOpen();default:return 0}}tasks(){return wr[this.level-1].tasks.map(t=>({...t,v:Math.min(t.n,this.taskValue(t)),done:this.taskValue(t)>=t.n}))}_check(){this.won||this.levelReady||this.tasks().every(t=>t.done)&&(this.levelReady=!0,this.events.push({type:"levelready",level:this.level}))}advance(){return this.levelReady?(this.levelReady=!1,this.coins+=Tr(this.level),this.level>=Wi?(this.won=!0,this.shuttle={t:0,done:!1},this.events.push({type:"shuttle"}),!0):(this.level++,this.lv=Er(),this.fillOrders(),this.events.push({type:"level",level:this.level}),this._check(),!0)):!1}step(t){this.time+=t;for(let e of this.blds)if(e.k==="field")e.crop&&e.t<Ce[e.crop].time&&(e.t+=t*this.speed,e.t>=Ce[e.crop].time&&(e.t=Ce[e.crop].time,this.events.push({type:"ripe",x:e.x,y:e.y,crop:e.crop})));else if(e.k==="pen")for(let n of e.goats)n.s==="eat"&&(n.t+=t,n.t>=fl&&(n.s="milk",n.t=0,this.events.push({type:"milkready",x:e.x,y:e.y})));else if(e.q!==void 0&&e.q>0){let n=this.goodOf(e);e.t+=t,e.t>=ci[n].time&&(e.t-=ci[n].time,e.q--,e.out++,this.events.push({type:"done",x:e.x,y:e.y,good:n}),e.q||(e.t=0))}return this.colonists<this.capacity()?(this.arr+=t,this.arr>=fh&&(this.arr=0,this.colonists++,this.events.push({type:"colonist",n:this.colonists}),this._check())):this.arr=0,this.shuttle&&!this.shuttle.done&&(this.shuttle.t+=t),this._check(),this.drain()}drain(){let t=this.events;return this.events=[],t}};var Vr=i=>!!i&&typeof i=="object"&&i.v===1;var Oo="170";var gh=0,Cl=1,mh=2;var Mc=1,Ah=2,vn=3,Fn=0,Ve=1,Cn=2,Nn=0,Si=1,yl=2,_l=3,Il=4,vh=5,Jn=100,xh=101,Ch=102,yh=103,_h=104,Ih=200,Mh=201,Sh=202,bh=203,ua=204,da=205,Eh=206,wh=207,Th=208,Vh=209,Rh=210,Ph=211,Uh=212,Lh=213,Dh=214,fa=0,pa=1,ga=2,Ti=3,ma=4,Aa=5,va=6,xa=7,Sc=0,Nh=1,Oh=2,On=0,Fh=1,Bh=2,kh=3,qh=4,zh=5,Hh=6,Wh=7;var bc=300,Vi=301,Ri=302,Ca=303,ya=304,gr=306,_a=1e3,ti=1001,Ia=1002,$e=1003,Gh=1004;var gs=1005;var an=1006,Rr=1007;var ei=1008;var Mn=1009,Ec=1010,wc=1011,ns=1012,Fo=1013,ni=1014,yn=1015,ls=1016,Bo=1017,ko=1018,Pi=1020,Tc=35902,Vc=1021,Rc=1022,Qe=1023,Pc=1024,Uc=1025,bi=1026,Ui=1027,Lc=1028,qo=1029,Dc=1030,zo=1031;var Ho=1033,Fs=33776,Bs=33777,ks=33778,qs=33779,Ma=35840,Sa=35841,ba=35842,Ea=35843,wa=36196,Ta=37492,Va=37496,Ra=37808,Pa=37809,Ua=37810,La=37811,Da=37812,Na=37813,Oa=37814,Fa=37815,Ba=37816,ka=37817,qa=37818,za=37819,Ha=37820,Wa=37821,zs=36492,Ga=36494,Xa=36495,Nc=36283,Ya=36284,Za=36285,Ka=36286;var Hs=2300,ja=2301,Pr=2302,Ml=2400,Sl=2401,bl=2402;var Xh=3200,Yh=3201;var Oc=0,Zh=1,Dn="",ze="srgb",Oi="srgb-linear",mr="linear",Jt="srgb";var hi=7680;var El=519,Kh=512,jh=513,Jh=514,Fc=515,Qh=516,$h=517,tu=518,eu=519,wl=35044;var Tl="300 es",_n=2e3,Ws=2001,Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ur=Math.PI/180,Ja=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[i&255]+ye[i>>8&255]+ye[i>>16&255]+ye[i>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function nu(i,t){return(i%t+t)%t}function Lr(i,t,e){return(1-e)*i+e*t}function Xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Te(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],v=s[0],g=s[3],f=s[6],S=s[1],M=s[4],y=s[7],D=s[2],b=s[5],E=s[8];return r[0]=a*v+o*S+l*D,r[3]=a*g+o*M+l*b,r[6]=a*f+o*y+l*E,r[1]=c*v+h*S+u*D,r[4]=c*g+h*M+u*b,r[7]=c*f+h*y+u*E,r[2]=d*v+p*S+m*D,r[5]=d*g+p*M+m*b,r[8]=d*f+p*y+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*u+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Dr.makeScale(t,e)),this}rotate(t){return this.premultiply(Dr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dr=new Lt;function Bc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iu(){let i=Gs("canvas");return i.style.display="block",i}var Vl={};function Ji(i){i in Vl||(Vl[i]=!0,console.warn(i))}function su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ru(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function au(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Gt={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Jt&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Jt&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dn?mr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ei(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rl=[.64,.33,.3,.6,.15,.06],Pl=[.2126,.7152,.0722],Ul=[.3127,.329],Ll=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Gt.define({[Oi]:{primaries:Rl,whitePoint:Ul,transfer:mr,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:Pl,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:Rl,whitePoint:Ul,transfer:Jt,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:Pl,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});var ui,Qa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ui===void 0&&(ui=Gs("canvas")),ui.width=t.width,ui.height=t.height;let n=ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ou=0,Xs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nr(s[a].image)):r.push(Nr(s[a]))}else r=Nr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nr(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lu=0,We=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=an,a=ei,o=Qe,l=Mn,c=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=cs(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _a:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _a:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=bc;We.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(p+1)/2,D=(f+1)/2,b=(h+d)/4,E=(u+v)/4,U=(m+g)/4;return M>y&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=E/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=U/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=E/r,s=U/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends Bn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new We(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends $a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ys=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==m){let g=1-o,f=l*d+c*p+h*m+u*v,S=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let D=Math.sqrt(M),b=Math.atan2(D,f*S);g=Math.sin(g*b)/D,o=Math.sin(o*b)/D}let y=o*S;if(l=l*g+d*y,c=c*g+p*y,h=h*g+m*y,u=u*g+v*y,g===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Or=new L,Nl=new kn,ii=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ke):Ke.fromBufferAttribute(r,a),Ke.applyMatrix4(t.matrixWorld),this.expandByPoint(Ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ms.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ms.copy(n.boundingBox)),ms.applyMatrix4(t.matrixWorld),this.union(ms)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ke),Ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yi),As.subVectors(this.max,Yi),di.subVectors(t.a,Yi),fi.subVectors(t.b,Yi),pi.subVectors(t.c,Yi),Tn.subVectors(fi,di),Vn.subVectors(pi,fi),Wn.subVectors(di,pi);let e=[0,-Tn.z,Tn.y,0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,Tn.z,0,-Tn.x,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,-Tn.y,Tn.x,0,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0];return!Fr(e,di,fi,pi,As)||(e=[1,0,0,0,1,0,0,0,1],!Fr(e,di,fi,pi,As))?!1:(vs.crossVectors(Tn,Vn),e=[vs.x,vs.y,vs.z],Fr(e,di,fi,pi,As))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fn=[new L,new L,new L,new L,new L,new L,new L,new L],Ke=new L,ms=new ii,di=new L,fi=new L,pi=new L,Tn=new L,Vn=new L,Wn=new L,Yi=new L,As=new L,vs=new L,Gn=new L;function Fr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gn.fromArray(i,r);let o=s.x*Math.abs(Gn.x)+s.y*Math.abs(Gn.y)+s.z*Math.abs(Gn.z),l=t.dot(Gn),c=e.dot(Gn),h=n.dot(Gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cu=new ii,Zi=new L,Br=new L,is=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zi.subVectors(t,this.center);let e=Zi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zi.copy(t.center).add(Br)),this.expandByPoint(Zi.copy(t.center).sub(Br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pn=new L,kr=new L,xs=new L,Rn=new L,qr=new L,Cs=new L,zr=new L,eo=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kr.copy(t).add(e).multiplyScalar(.5),xs.copy(e).sub(t).normalize(),Rn.copy(this.origin).sub(kr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xs),o=Rn.dot(this.direction),l=-Rn.dot(xs),c=Rn.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kr).addScaledVector(xs,d),p}intersectSphere(t,e){pn.subVectors(t.center,this.origin);let n=pn.dot(this.direction),s=pn.dot(pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,n,s,r){qr.subVectors(e,t),Cs.subVectors(n,t),zr.crossVectors(qr,Cs);let a=this.direction.dot(zr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,t);let l=o*this.direction.dot(Cs.crossVectors(Rn,Cs));if(l<0)return null;let c=o*this.direction.dot(qr.cross(Rn));if(c<0||l+c>a)return null;let h=-o*Rn.dot(zr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,m,v,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/gi.setFromMatrixColumn(t,0).length(),r=1/gi.setFromMatrixColumn(t,1).length(),a=1/gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,v=c*u;e[0]=d+v*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hu,t,uu)}lookAt(t,e,n){let s=this.elements;return Le.subVectors(t,e),Le.lengthSq()===0&&(Le.z=1),Le.normalize(),Pn.crossVectors(n,Le),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Le.x+=1e-4:Le.z+=1e-4,Le.normalize(),Pn.crossVectors(n,Le)),Pn.normalize(),ys.crossVectors(Le,Pn),s[0]=Pn.x,s[4]=ys.x,s[8]=Le.x,s[1]=Pn.y,s[5]=ys.y,s[9]=Le.y,s[2]=Pn.z,s[6]=ys.z,s[10]=Le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],v=n[6],g=n[10],f=n[14],S=n[3],M=n[7],y=n[11],D=n[15],b=s[0],E=s[4],U=s[8],_=s[12],C=s[1],w=s[5],k=s[9],B=s[13],W=s[2],J=s[6],G=s[10],et=s[14],H=s[3],rt=s[7],ut=s[11],It=s[15];return r[0]=a*b+o*C+l*W+c*H,r[4]=a*E+o*w+l*J+c*rt,r[8]=a*U+o*k+l*G+c*ut,r[12]=a*_+o*B+l*et+c*It,r[1]=h*b+u*C+d*W+p*H,r[5]=h*E+u*w+d*J+p*rt,r[9]=h*U+u*k+d*G+p*ut,r[13]=h*_+u*B+d*et+p*It,r[2]=m*b+v*C+g*W+f*H,r[6]=m*E+v*w+g*J+f*rt,r[10]=m*U+v*k+g*G+f*ut,r[14]=m*_+v*B+g*et+f*It,r[3]=S*b+M*C+y*W+D*H,r[7]=S*E+M*w+y*J+D*rt,r[11]=S*U+M*k+y*G+D*ut,r[15]=S*_+M*B+y*et+D*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],v=t[7],g=t[11],f=t[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+v*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],v=t[13],g=t[14],f=t[15],S=u*g*c-v*d*c+v*l*p-o*g*p-u*l*f+o*d*f,M=m*d*c-h*g*c-m*l*p+a*g*p+h*l*f-a*d*f,y=h*v*c-m*u*c+m*o*p-a*v*p-h*o*f+a*u*f,D=m*u*l-h*v*l-m*o*d+a*v*d+h*o*g-a*u*g,b=e*S+n*M+s*y+r*D;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=S*E,t[1]=(v*d*r-u*g*r-v*s*p+n*g*p+u*s*f-n*d*f)*E,t[2]=(o*g*r-v*l*r+v*s*c-n*g*c-o*s*f+n*l*f)*E,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*E,t[4]=M*E,t[5]=(h*g*r-m*d*r+m*s*p-e*g*p-h*s*f+e*d*f)*E,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*f-e*l*f)*E,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*E,t[8]=y*E,t[9]=(m*u*r-h*v*r-m*n*p+e*v*p+h*n*f-e*u*f)*E,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*f+e*o*f)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*E,t[12]=D*E,t[13]=(h*v*s-m*u*s+m*n*d-e*v*d-h*n*g+e*u*g)*E,t[14]=(m*o*s-a*v*s-m*n*l+e*v*l+a*n*g-e*o*g)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,v=a*h,g=a*u,f=o*u,S=l*c,M=l*h,y=l*u,D=n.x,b=n.y,E=n.z;return s[0]=(1-(v+f))*D,s[1]=(p+y)*D,s[2]=(m-M)*D,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(d+f))*b,s[6]=(g+S)*b,s[7]=0,s[8]=(m+M)*E,s[9]=(g-S)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=gi.set(s[0],s[1],s[2]).length(),a=gi.set(s[4],s[5],s[6]).length(),o=gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],je.copy(this);let c=1/r,h=1/a,u=1/o;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=u,je.elements[9]*=u,je.elements[10]*=u,e.setFromRotationMatrix(je),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=_n){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,m;if(o===_n)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ws)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_n){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,p=(n+s)*h,m,v;if(o===_n)m=(a+r)*u,v=-2*u;else if(o===Ws)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gi=new L,je=new le,hu=new L(0,0,0),uu=new L(1,1,1),Pn=new L,ys=new L,Le=new L,Ol=new le,Fl=new kn,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ol,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},du=0,Bl=new L,mi=new kn,gn=new le,_s=new L,Ki=new L,fu=new L,pu=new kn,kl=new L(1,0,0),ql=new L(0,1,0),zl=new L(0,0,1),Hl={type:"added"},gu={type:"removed"},Ai={type:"childadded",child:null},Hr={type:"childremoved",child:null},be=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new on,n=new kn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Lt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.multiply(mi),this}rotateOnWorldAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.premultiply(mi),this}rotateX(t){return this.rotateOnAxis(kl,t)}rotateY(t){return this.rotateOnAxis(ql,t)}rotateZ(t){return this.rotateOnAxis(zl,t)}translateOnAxis(t,e){return Bl.copy(t).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kl,t)}translateY(t){return this.translateOnAxis(ql,t)}translateZ(t){return this.translateOnAxis(zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_s.copy(t):_s.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Ki,_s,this.up):gn.lookAt(_s,Ki,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),mi.setFromRotationMatrix(gn),this.quaternion.premultiply(mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gu),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,t,fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};be.DEFAULT_UP=new L(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=new L,mn=new L,Wr=new L,An=new L,vi=new L,xi=new L,Wl=new L,Gr=new L,Xr=new L,Yr=new L,Zr=new oe,Kr=new oe,jr=new oe,Qn=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Je.subVectors(t,e),s.cross(Je);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Je.subVectors(s,e),mn.subVectors(n,e),Wr.subVectors(t,e);let a=Je.dot(Je),o=Je.dot(mn),l=Je.dot(Wr),c=mn.dot(mn),h=mn.dot(Wr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zr.setScalar(0),Kr.setScalar(0),jr.setScalar(0),Zr.fromBufferAttribute(t,e),Kr.fromBufferAttribute(t,n),jr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zr,r.x),a.addScaledVector(Kr,r.y),a.addScaledVector(jr,r.z),a}static isFrontFacing(t,e,n,s){return Je.subVectors(n,e),mn.subVectors(t,e),Je.cross(mn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Je.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;vi.subVectors(s,n),xi.subVectors(r,n),Gr.subVectors(t,n);let l=vi.dot(Gr),c=xi.dot(Gr);if(l<=0&&c<=0)return e.copy(n);Xr.subVectors(t,s);let h=vi.dot(Xr),u=xi.dot(Xr);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(vi,a);Yr.subVectors(t,r);let p=vi.dot(Yr),m=xi.dot(Yr);if(m>=0&&p<=m)return e.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(xi,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Wl.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Wl,o);let f=1/(g+v+d);return a=v*f,o=d*f,e.copy(n).addScaledVector(vi,a).addScaledVector(xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Jr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Gt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Gt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Gt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Gt.workingColorSpace){if(t=nu(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jr(a,r,t+1/3),this.g=Jr(a,r,t),this.b=Jr(a,r,t-1/3)}return Gt.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=kc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Gt.fromWorkingColorSpace(_e.copy(this),t),Math.round(Ae(_e.r*255,0,255))*65536+Math.round(Ae(_e.g*255,0,255))*256+Math.round(Ae(_e.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Gt.workingColorSpace){Gt.fromWorkingColorSpace(_e.copy(this),e);let n=_e.r,s=_e.g,r=_e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Gt.workingColorSpace){return Gt.fromWorkingColorSpace(_e.copy(this),e),t.r=_e.r,t.g=_e.g,t.b=_e.b,t}getStyle(t=ze){Gt.fromWorkingColorSpace(_e.copy(this),t);let e=_e.r,n=_e.g,s=_e.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Is);let n=Lr(Un.h,Is.h,e),s=Lr(Un.s,Is.s,e),r=Lr(Un.l,Is.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_e=new zt;zt.NAMES=kc;var mu=0,si=class extends Bn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=cs(),this.name="",this.blending=Si,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=da,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ri=class extends si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ue=new L,Ms=new gt,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wl&&(t.usage=this.usage),t}};var Ks=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var js=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Au=0,qe=new le,Qr=new be,Ci=new L,De=new ii,ji=new ii,ge=new L,ln=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bc(t)?js:Ks)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return Qr.lookAt(t),Qr.updateMatrix(),this.applyMatrix4(Qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];De.setFromBufferAttribute(r),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,De.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,De.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(De.min),this.boundingBox.expandByPoint(De.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(De.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ji.setFromBufferAttribute(o),this.morphTargetsRelative?(ge.addVectors(De.min,ji.min),De.expandByPoint(ge),ge.addVectors(De.max,ji.max),De.expandByPoint(ge)):(De.expandByPoint(ji.min),De.expandByPoint(ji.max))}De.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ge.fromBufferAttribute(o,c),l&&(Ci.fromBufferAttribute(t,c),ge.add(Ci)),s=Math.max(s,n.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new L,l[U]=new L;let c=new L,h=new L,u=new L,d=new gt,p=new gt,m=new gt,v=new L,g=new L;function f(U,_,C){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,_),m.fromBufferAttribute(r,C),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let w=1/(p.x*m.y-m.x*p.y);isFinite(w)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(w),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(w),o[U].add(v),o[_].add(v),o[C].add(v),l[U].add(g),l[_].add(g),l[C].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let U=0,_=S.length;U<_;++U){let C=S[U],w=C.start,k=C.count;for(let B=w,W=w+k;B<W;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new L,y=new L,D=new L,b=new L;function E(U){D.fromBufferAttribute(s,U),b.copy(D);let _=o[U];M.copy(_),M.sub(D.multiplyScalar(D.dot(_))).normalize(),y.crossVectors(b,_);let w=y.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,w)}for(let U=0,_=S.length;U<_;++U){let C=S[U],w=C.start,k=C.count;for(let B=w,W=w+k;B<W;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ge.fromBufferAttribute(t,e),ge.normalize(),t.setXYZ(e,ge.x,ge.y,ge.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gl=new le,Xn=new eo,Ss=new is,Xl=new L,bs=new L,Es=new L,ws=new L,$r=new L,Ts=new L,Yl=new L,Vs=new L,Se=class extends be{constructor(t=new ln,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ts.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&($r.fromBufferAttribute(u,t),a?Ts.addScaledVector($r,h):Ts.addScaledVector($r.sub(e),h))}e.add(Ts)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(r),Xn.copy(t.ray).recast(t.near),!(Ss.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Ss,Xl)===null||Xn.origin.distanceToSquared(Xl)>(t.far-t.near)**2))&&(Gl.copy(r).invert(),Xn.copy(t.ray).applyMatrix4(Gl),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],f=a[g.materialIndex],S=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=S,D=M;y<D;y+=3){let b=o.getX(y),E=o.getX(y+1),U=o.getX(y+2);s=Rs(this,f,t,n,c,h,u,b,E,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let S=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=Rs(this,a,t,n,c,h,u,S,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],f=a[g.materialIndex],S=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=S,D=M;y<D;y+=3){let b=y,E=y+1,U=y+2;s=Rs(this,f,t,n,c,h,u,b,E,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let S=g,M=g+1,y=g+2;s=Rs(this,a,t,n,c,h,u,S,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function vu(i,t,e,n,s,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fn,o),l===null)return null;Vs.copy(o),Vs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vs);return c<e.near||c>e.far?null:{distance:c,point:Vs.clone(),object:i}}function Rs(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,bs),i.getVertexPosition(l,Es),i.getVertexPosition(c,ws);let h=vu(i,t,e,n,bs,Es,ws,Yl);if(h){let u=new L;Qn.getBarycoord(Yl,bs,Es,ws,u),s&&(h.uv=Qn.getInterpolatedAttribute(s,o,l,c,u,new gt)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,o,l,c,u,new gt)),a&&(h.normal=Qn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Qn.getNormal(bs,Es,ws,d.normal),h.face=d,h.barycoord=u}return h}var ss=class i extends ln{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function m(v,g,f,S,M,y,D,b,E,U,_){let C=y/E,w=D/U,k=y/2,B=D/2,W=b/2,J=E+1,G=U+1,et=0,H=0,rt=new L;for(let ut=0;ut<G;ut++){let It=ut*w-B;for(let Ot=0;Ot<J;Ot++){let Qt=Ot*C-k;rt[v]=Qt*S,rt[g]=It*M,rt[f]=W,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[g]=0,rt[f]=b>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Ot/E),u.push(1-ut/U),et+=1}}for(let ut=0;ut<U;ut++)for(let It=0;It<E;It++){let Ot=d+It+J*ut,Qt=d+It+J*(ut+1),Z=d+(It+1)+J*(ut+1),nt=d+(It+1)+J*ut;l.push(Ot,Qt,nt),l.push(Qt,Z,nt),H+=6}o.addGroup(p,H,_),p+=H,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Li(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Me(i){let t={};for(let e=0;e<i.length;e++){let n=Li(i[e]);for(let s in n)t[s]=n[s]}return t}function xu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gt.workingColorSpace}var Cu={clone:Li,merge:Me},yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=xu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Js=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=_n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ln=new L,Zl=new gt,Kl=new gt,Ne=class extends Js{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,Zl,Kl),e.subVectors(Kl,Zl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yi=-90,_i=1,no=class extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(yi,_i,t,e);s.layers=this.layers,this.add(s);let r=new Ne(yi,_i,t,e);r.layers=this.layers,this.add(r);let a=new Ne(yi,_i,t,e);a.layers=this.layers,this.add(a);let o=new Ne(yi,_i,t,e);o.layers=this.layers,this.add(o);let l=new Ne(yi,_i,t,e);l.layers=this.layers,this.add(l);let c=new Ne(yi,_i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Qs=class extends We{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Vi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},io=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qs(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ss(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Nn});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===ei&&(e.minFilter=an),new no(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ta=new L,Iu=new L,Mu=new Lt,xn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ta.subVectors(n,e).cross(Iu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mu.getNormalMatrix(t),s=this.coplanarPoint(ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yn=new is,Ps=new L,rs=class{constructor(t=new xn,e=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],m=s[9],v=s[10],g=s[11],f=s[12],S=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,g-p,y-f).normalize(),n[1].setComponents(l+r,d+c,g+p,y+f).normalize(),n[2].setComponents(l+a,d+h,g+m,y+S).normalize(),n[3].setComponents(l-a,d-h,g-m,y-S).normalize(),n[4].setComponents(l-o,d-u,g-v,y-M).normalize(),e===_n)n[5].setComponents(l+o,d+u,g+v,y+M).normalize();else if(e===Ws)n[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ps.x=s.normal.x>0?t.max.x:t.min.x,Ps.y=s.normal.y>0?t.max.y:t.min.y,Ps.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ps)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Su(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],v=u[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var $s=class i extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],v=[],g=[];for(let f=0;f<h;f++){let S=f*d-a;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-S,0),v.push(0,0,1),g.push(M/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let M=S+c*f,y=S+c*(f+1),D=S+1+c*(f+1),b=S+1+c*f;p.push(M,y,b),p.push(y,D,b)}this.setIndex(p),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eu=`#ifdef USE_ALPHAHASH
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
#endif`,wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ru=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pu=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lu=`#ifdef USE_BATCHING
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
#endif`,Du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ou=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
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
#endif`,ku=`#ifdef USE_BUMPMAP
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ku=`#define PI 3.141592653589793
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
} // validated`,ju=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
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
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Id=`PhysicalMaterial material;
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
#endif`,Md=`struct PhysicalMaterial {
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
}`,Sd=`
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Td=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ld=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dd=`#if defined( USE_POINTS_UV )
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
#endif`,Nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Od=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`#ifdef USE_MORPHTARGETS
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
#endif`,zd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zd=`#ifdef USE_NORMALMAP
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
#endif`,Kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ef=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,of=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uf=`float getShadowMask() {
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
}`,df=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ff=`#ifdef USE_SKINNING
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
#endif`,pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,mf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cf=`#ifdef USE_TRANSMISSION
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
#endif`,yf=`#ifdef USE_TRANSMISSION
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ef=`uniform sampler2D t2D;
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`#include <common>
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
}`,Uf=`#if DEPTH_PACKING == 3200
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
}`,Lf=`#define DISTANCE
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
}`,Df=`#define DISTANCE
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Of=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`uniform float scale;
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
}`,Bf=`uniform vec3 diffuse;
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
}`,kf=`#include <common>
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
}`,qf=`uniform vec3 diffuse;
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
}`,zf=`#define LAMBERT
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
}`,Hf=`#define LAMBERT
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
}`,Wf=`#define MATCAP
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
}`,Gf=`#define MATCAP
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
}`,Xf=`#define NORMAL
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
}`,Yf=`#define NORMAL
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
}`,Zf=`#define PHONG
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
}`,Kf=`#define PHONG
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
}`,jf=`#define STANDARD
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
}`,Jf=`#define STANDARD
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
}`,Qf=`#define TOON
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
}`,$f=`#define TOON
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
}`,tp=`uniform float size;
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
}`,ep=`uniform vec3 diffuse;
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
}`,np=`#include <common>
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
}`,ip=`uniform vec3 color;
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
}`,sp=`uniform float rotation;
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
}`,rp=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:bu,alphahash_pars_fragment:Eu,alphamap_fragment:wu,alphamap_pars_fragment:Tu,alphatest_fragment:Vu,alphatest_pars_fragment:Ru,aomap_fragment:Pu,aomap_pars_fragment:Uu,batching_pars_vertex:Lu,batching_vertex:Du,begin_vertex:Nu,beginnormal_vertex:Ou,bsdfs:Fu,iridescence_fragment:Bu,bumpmap_pars_fragment:ku,clipping_planes_fragment:qu,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:Wu,color_fragment:Gu,color_pars_fragment:Xu,color_pars_vertex:Yu,color_vertex:Zu,common:Ku,cube_uv_reflection_fragment:ju,defaultnormal_vertex:Ju,displacementmap_pars_vertex:Qu,displacementmap_vertex:$u,emissivemap_fragment:td,emissivemap_pars_fragment:ed,colorspace_fragment:nd,colorspace_pars_fragment:id,envmap_fragment:sd,envmap_common_pars_fragment:rd,envmap_pars_fragment:ad,envmap_pars_vertex:od,envmap_physical_pars_fragment:vd,envmap_vertex:ld,fog_vertex:cd,fog_pars_vertex:hd,fog_fragment:ud,fog_pars_fragment:dd,gradientmap_pars_fragment:fd,lightmap_pars_fragment:pd,lights_lambert_fragment:gd,lights_lambert_pars_fragment:md,lights_pars_begin:Ad,lights_toon_fragment:xd,lights_toon_pars_fragment:Cd,lights_phong_fragment:yd,lights_phong_pars_fragment:_d,lights_physical_fragment:Id,lights_physical_pars_fragment:Md,lights_fragment_begin:Sd,lights_fragment_maps:bd,lights_fragment_end:Ed,logdepthbuf_fragment:wd,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:Vd,logdepthbuf_vertex:Rd,map_fragment:Pd,map_pars_fragment:Ud,map_particle_fragment:Ld,map_particle_pars_fragment:Dd,metalnessmap_fragment:Nd,metalnessmap_pars_fragment:Od,morphinstance_vertex:Fd,morphcolor_vertex:Bd,morphnormal_vertex:kd,morphtarget_pars_vertex:qd,morphtarget_vertex:zd,normal_fragment_begin:Hd,normal_fragment_maps:Wd,normal_pars_fragment:Gd,normal_pars_vertex:Xd,normal_vertex:Yd,normalmap_pars_fragment:Zd,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:jd,clearcoat_pars_fragment:Jd,iridescence_pars_fragment:Qd,opaque_fragment:$d,packing:tf,premultiplied_alpha_fragment:ef,project_vertex:nf,dithering_fragment:sf,dithering_pars_fragment:rf,roughnessmap_fragment:af,roughnessmap_pars_fragment:of,shadowmap_pars_fragment:lf,shadowmap_pars_vertex:cf,shadowmap_vertex:hf,shadowmask_pars_fragment:uf,skinbase_vertex:df,skinning_pars_vertex:ff,skinning_vertex:pf,skinnormal_vertex:gf,specularmap_fragment:mf,specularmap_pars_fragment:Af,tonemapping_fragment:vf,tonemapping_pars_fragment:xf,transmission_fragment:Cf,transmission_pars_fragment:yf,uv_pars_fragment:_f,uv_pars_vertex:If,uv_vertex:Mf,worldpos_vertex:Sf,background_vert:bf,background_frag:Ef,backgroundCube_vert:wf,backgroundCube_frag:Tf,cube_vert:Vf,cube_frag:Rf,depth_vert:Pf,depth_frag:Uf,distanceRGBA_vert:Lf,distanceRGBA_frag:Df,equirect_vert:Nf,equirect_frag:Of,linedashed_vert:Ff,linedashed_frag:Bf,meshbasic_vert:kf,meshbasic_frag:qf,meshlambert_vert:zf,meshlambert_frag:Hf,meshmatcap_vert:Wf,meshmatcap_frag:Gf,meshnormal_vert:Xf,meshnormal_frag:Yf,meshphong_vert:Zf,meshphong_frag:Kf,meshphysical_vert:jf,meshphysical_frag:Jf,meshtoon_vert:Qf,meshtoon_frag:$f,points_vert:tp,points_frag:ep,shadow_vert:np,shadow_frag:ip,sprite_vert:sp,sprite_frag:rp},it={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},rn={basic:{uniforms:Me([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Me([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new zt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Me([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Me([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Me([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new zt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Me([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Me([it.points,it.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Me([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Me([it.common,it.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Me([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Me([it.sprite,it.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:Me([it.common,it.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:Me([it.lights,it.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};rn.physical={uniforms:Me([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Us={r:0,b:0,g:0},Zn=new on,ap=new le;function op(i,t,e,n,s,r,a){let o=new zt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function v(S){let M=!1,y=m(S);y===null?f(o,l):y&&y.isColor&&(f(y,1),M=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,M){let y=m(M);y&&(y.isCubeTexture||y.mapping===gr)?(h===void 0&&(h=new Se(new ss(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Li(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zn.copy(M.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(Zn)),h.material.toneMapped=Gt.getTransfer(y.colorSpace)!==Jt,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Se(new $s(2,2),new cn({name:"BackgroundMaterial",uniforms:Li(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Gt.getTransfer(y.colorSpace)!==Jt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,M){S.getRGB(Us,qc(i)),n.buffers.color.setClear(Us.r,Us.g,Us.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:v,addToRenderList:g}}function lp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(C,w,k,B,W){let J=!1,G=u(B,k,w);r!==G&&(r=G,c(r.object)),J=p(C,B,k,W),J&&m(C,B,k,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,y(C,w,k,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,w,k){let B=k.wireframe===!0,W=n[C.id];W===void 0&&(W={},n[C.id]=W);let J=W[w.id];J===void 0&&(J={},W[w.id]=J);let G=J[B];return G===void 0&&(G=d(l()),J[B]=G),G}function d(C){let w=[],k=[],B=[];for(let W=0;W<e;W++)w[W]=0,k[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:k,attributeDivisors:B,object:C,attributes:{},index:null}}function p(C,w,k,B){let W=r.attributes,J=w.attributes,G=0,et=k.getAttributes();for(let H in et)if(et[H].location>=0){let ut=W[H],It=J[H];if(It===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(It=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(It=C.instanceColor)),ut===void 0||ut.attribute!==It||It&&ut.data!==It.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function m(C,w,k,B){let W={},J=w.attributes,G=0,et=k.getAttributes();for(let H in et)if(et[H].location>=0){let ut=J[H];ut===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor));let It={};It.attribute=ut,ut&&ut.data&&(It.data=ut.data),W[H]=It,G++}r.attributes=W,r.attributesNum=G,r.index=B}function v(){let C=r.newAttributes;for(let w=0,k=C.length;w<k;w++)C[w]=0}function g(C){f(C,0)}function f(C,w){let k=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;k[C]=1,B[C]===0&&(i.enableVertexAttribArray(C),B[C]=1),W[C]!==w&&(i.vertexAttribDivisor(C,w),W[C]=w)}function S(){let C=r.newAttributes,w=r.enabledAttributes;for(let k=0,B=w.length;k<B;k++)w[k]!==C[k]&&(i.disableVertexAttribArray(k),w[k]=0)}function M(C,w,k,B,W,J,G){G===!0?i.vertexAttribIPointer(C,w,k,W,J):i.vertexAttribPointer(C,w,k,B,W,J)}function y(C,w,k,B){v();let W=B.attributes,J=k.getAttributes(),G=w.defaultAttributeValues;for(let et in J){let H=J[et];if(H.location>=0){let rt=W[et];if(rt===void 0&&(et==="instanceMatrix"&&C.instanceMatrix&&(rt=C.instanceMatrix),et==="instanceColor"&&C.instanceColor&&(rt=C.instanceColor)),rt!==void 0){let ut=rt.normalized,It=rt.itemSize,Ot=t.get(rt);if(Ot===void 0)continue;let Qt=Ot.buffer,Z=Ot.type,nt=Ot.bytesPerElement,xt=Z===i.INT||Z===i.UNSIGNED_INT||rt.gpuType===Fo;if(rt.isInterleavedBufferAttribute){let at=rt.data,wt=at.stride,Rt=rt.offset;if(at.isInstancedInterleavedBuffer){for(let Ft=0;Ft<H.locationSize;Ft++)f(H.location+Ft,at.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ft=0;Ft<H.locationSize;Ft++)g(H.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let Ft=0;Ft<H.locationSize;Ft++)M(H.location+Ft,It/H.locationSize,Z,ut,wt*nt,(Rt+It/H.locationSize*Ft)*nt,xt)}else{if(rt.isInstancedBufferAttribute){for(let at=0;at<H.locationSize;at++)f(H.location+at,rt.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let at=0;at<H.locationSize;at++)g(H.location+at);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let at=0;at<H.locationSize;at++)M(H.location+at,It/H.locationSize,Z,ut,It*nt,It/H.locationSize*at*nt,xt)}}else if(G!==void 0){let ut=G[et];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(H.location,ut);break;case 3:i.vertexAttrib3fv(H.location,ut);break;case 4:i.vertexAttrib4fv(H.location,ut);break;default:i.vertexAttrib1fv(H.location,ut)}}}}S()}function D(){U();for(let C in n){let w=n[C];for(let k in w){let B=w[k];for(let W in B)h(B[W].object),delete B[W];delete w[k]}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let w=n[C.id];for(let k in w){let B=w[k];for(let W in B)h(B[W].object),delete B[W];delete w[k]}delete n[C.id]}function E(C){for(let w in n){let k=n[w];if(k[C.id]===void 0)continue;let B=k[C.id];for(let W in B)h(B[W].object),delete B[W];delete k[C.id]}}function U(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:_,dispose:D,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function cp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Qe&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let U=E===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==yn&&!U)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:D,maxSamples:b}}function up(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xn,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,M=S*4,y=f.clippingState||null;l.value=y,y=h(m,d,M,p);for(let D=0;D!==M;++D)y[D]=e[D];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let f=p+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,y=p;M!==v;++M,y+=4)a.copy(u[M]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function dp(i){let t=new WeakMap;function e(a,o){return o===Ca?a.mapping=Vi:o===ya&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ca||o===ya)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new io(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Di=class extends Js{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mi=4,jl=[.125,.215,.35,.446,.526,.582],$n=20,ea=new Di,Jl=new zt,na=null,ia=0,sa=0,ra=!1,jn=(1+Math.sqrt(5))/2,Ii=1/jn,Ql=[new L(-jn,Ii,0),new L(jn,Ii,0),new L(-Ii,0,jn),new L(Ii,0,jn),new L(0,jn,-Ii),new L(0,jn,Ii),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],tr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),this._renderer.xr.enabled=ra,t.scissorTest=!1,Ls(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:ls,format:Qe,colorSpace:Oi,depthBuffer:!1},s=$l(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fp(r)),this._blurMaterial=pp(r,t,e)}return s}_compileMaterial(t){let e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,s){let o=new Ne(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Jl),h.toneMapping=On,h.autoClear=!1;let p=new ri({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new Se(new ss,p),v=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(Jl),v=!0);for(let f=0;f<6;f++){let S=f%3;S===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):S===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let M=this._cubeSize;Ls(s,S*M,f>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Vi||t.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ls(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ea)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ql[(s-r-1)%Ql.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Se(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$n-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):$n;g>$n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$n}`);let f=[],S=0;for(let E=0;E<$n;++E){let U=E/v,_=Math.exp(-U*U/2);f.push(_),E===0?S+=_:E<g&&(S+=2*_)}for(let E=0;E<f.length;E++)f[E]=f[E]/S;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let y=this._sizeLods[s],D=3*y*(s>M-Mi?s-M+Mi:0),b=4*(this._cubeSize-y);Ls(e,D,b,3*y,2*y),l.setRenderTarget(e),l.render(u,ea)}};function fp(i){let t=[],e=[],n=[],s=i,r=i-Mi+1+jl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Mi?l=jl[a-i+Mi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,v=3,g=2,f=1,S=new Float32Array(v*m*p),M=new Float32Array(g*m*p),y=new Float32Array(f*m*p);for(let b=0;b<p;b++){let E=b%3*2/3-1,U=b>2?0:-1,_=[E,U,0,E+2/3,U,0,E+2/3,U+1,0,E,U,0,E+2/3,U+1,0,E,U+1,0];S.set(_,v*m*b),M.set(d,g*m*b);let C=[b,b,b,b,b,b];y.set(C,f*m*b)}let D=new ln;D.setAttribute("position",new He(S,v)),D.setAttribute("uv",new He(M,g)),D.setAttribute("faceIndex",new He(y,f)),t.push(D),s>Mi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $l(i,t,e){let n=new Sn(i,t,e);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ls(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function pp(i,t,e){let n=new Float32Array($n),s=new L(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function tc(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function ec(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Wo(){return`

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
	`}function gp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ca||l===ya,h=l===Vi||l===Ri;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new tr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new tr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function mp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ji("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ap(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let v=d.morphAttributes[m];for(let g=0,f=v.length;g<f;g++)t.remove(v[g])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let v=p[m];for(let g=0,f=v.length;g<f;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,m=u.attributes.position,v=0;if(p!==null){let S=p.array;v=p.version;for(let M=0,y=S.length;M<y;M+=3){let D=S[M+0],b=S[M+1],E=S[M+2];d.push(D,b,b,E,E,D)}}else if(m!==void 0){let S=m.array;v=m.version;for(let M=0,y=S.length/3-1;M<y;M+=3){let D=M+0,b=M+1,E=M+2;d.push(D,b,b,E,E,D)}}else return;let g=new(Bc(d)?js:Ks)(d,1);g.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function vp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,d*a,m),e.update(p,n,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,n,1)}function u(d,p,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,m);let f=0;for(let S=0;S<m;S++)f+=p[S]*v[S];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cp(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let _=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;p===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,D=1;y>t.maxTextureSize&&(D=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*D*4*u),E=new Ys(b,y,D,u);E.type=yn,E.needsUpdate=!0;let U=M*4;for(let C=0;C<u;C++){let w=g[C],k=f[C],B=S[C],W=y*D*4*C;for(let J=0;J<w.count;J++){let G=J*U;p===!0&&(s.fromBufferAttribute(w,J),b[W+G+0]=s.x,b[W+G+1]=s.y,b[W+G+2]=s.z,b[W+G+3]=0),m===!0&&(s.fromBufferAttribute(k,J),b[W+G+4]=s.x,b[W+G+5]=s.y,b[W+G+6]=s.z,b[W+G+7]=0),v===!0&&(s.fromBufferAttribute(B,J),b[W+G+8]=s.x,b[W+G+9]=s.y,b[W+G+10]=s.z,b[W+G+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new gt(y,D)},n.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function yp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var er=class extends We{constructor(t,e,n,s,r,a,o,l,c,h=bi){if(h!==bi&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bi&&(n=ni),n===void 0&&h===Ui&&(n=Pi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hc=new We,nc=new er(1,1),Wc=new Ys,Gc=new to,Xc=new Qs,ic=[],sc=[],rc=new Float32Array(16),ac=new Float32Array(9),oc=new Float32Array(4);function Fi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ic[s];if(r===void 0&&(r=new Float32Array(s),ic[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function de(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ar(i,t){let e=sc[t];e===void 0&&(e=new Int32Array(t),sc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _p(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2fv(this.addr,t),fe(e,t)}}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;i.uniform3fv(this.addr,t),fe(e,t)}}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4fv(this.addr,t),fe(e,t)}}function bp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fe(e,t)}else{if(de(e,n))return;oc.set(n),i.uniformMatrix2fv(this.addr,!1,oc),fe(e,n)}}function Ep(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fe(e,t)}else{if(de(e,n))return;ac.set(n),i.uniformMatrix3fv(this.addr,!1,ac),fe(e,n)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fe(e,t)}else{if(de(e,n))return;rc.set(n),i.uniformMatrix4fv(this.addr,!1,rc),fe(e,n)}}function Tp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2iv(this.addr,t),fe(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3iv(this.addr,t),fe(e,t)}}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4iv(this.addr,t),fe(e,t)}}function Up(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2uiv(this.addr,t),fe(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3uiv(this.addr,t),fe(e,t)}}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4uiv(this.addr,t),fe(e,t)}}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nc.compareFunction=Fc,r=nc):r=Hc,e.setTexture2D(t||r,s)}function Fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gc,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xc,s)}function kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wc,s)}function qp(i){switch(i){case 5126:return _p;case 35664:return Ip;case 35665:return Mp;case 35666:return Sp;case 35674:return bp;case 35675:return Ep;case 35676:return wp;case 5124:case 35670:return Tp;case 35667:case 35671:return Vp;case 35668:case 35672:return Rp;case 35669:case 35673:return Pp;case 5125:return Up;case 36294:return Lp;case 36295:return Dp;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Bp;case 36289:case 36303:case 36311:case 36292:return kp}}function zp(i,t){i.uniform1fv(this.addr,t)}function Hp(i,t){let e=Fi(t,this.size,2);i.uniform2fv(this.addr,e)}function Wp(i,t){let e=Fi(t,this.size,3);i.uniform3fv(this.addr,e)}function Gp(i,t){let e=Fi(t,this.size,4);i.uniform4fv(this.addr,e)}function Xp(i,t){let e=Fi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yp(i,t){let e=Fi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zp(i,t){let e=Fi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kp(i,t){i.uniform1iv(this.addr,t)}function jp(i,t){i.uniform2iv(this.addr,t)}function Jp(i,t){i.uniform3iv(this.addr,t)}function Qp(i,t){i.uniform4iv(this.addr,t)}function $p(i,t){i.uniform1uiv(this.addr,t)}function tg(i,t){i.uniform2uiv(this.addr,t)}function eg(i,t){i.uniform3uiv(this.addr,t)}function ng(i,t){i.uniform4uiv(this.addr,t)}function ig(i,t,e){let n=this.cache,s=t.length,r=Ar(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Hc,r[a])}function sg(i,t,e){let n=this.cache,s=t.length,r=Ar(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gc,r[a])}function rg(i,t,e){let n=this.cache,s=t.length,r=Ar(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Xc,r[a])}function ag(i,t,e){let n=this.cache,s=t.length,r=Ar(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wc,r[a])}function og(i){switch(i){case 5126:return zp;case 35664:return Hp;case 35665:return Wp;case 35666:return Gp;case 35674:return Xp;case 35675:return Yp;case 35676:return Zp;case 5124:case 35670:return Kp;case 35667:case 35671:return jp;case 35668:case 35672:return Jp;case 35669:case 35673:return Qp;case 5125:return $p;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}var so=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qp(e.type)}},ro=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=og(e.type)}},ao=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},aa=/(\w+)(\])?(\[|\.)?/g;function lc(i,t){i.seq.push(t),i.map[t.id]=t}function lg(i,t,e){let n=i.name,s=n.length;for(aa.lastIndex=0;;){let r=aa.exec(n),a=aa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lc(e,c===void 0?new so(o,i,t):new ro(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ao(o),lc(e,u)),e=u}}}var wi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);lg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function cc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cg=37297,hg=0;function ug(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var hc=new Lt;function dg(i){Gt._getMatrix(hc,Gt.workingColorSpace,i);let t=`mat3( ${hc.elements.map(e=>e.toFixed(4))} )`;switch(Gt.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ug(i.getShaderSource(t),a)}else return s}function fg(i,t){let e=dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pg(i,t){let e;switch(t){case Fh:e="Linear";break;case Bh:e="Reinhard";break;case kh:e="Cineon";break;case qh:e="ACESFilmic";break;case Hh:e="AgX";break;case Wh:e="Neutral";break;case zh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ds=new L;function gg(){Gt.getLuminanceCoefficients(Ds);let i=Ds.x.toFixed(4),t=Ds.y.toFixed(4),e=Ds.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qi).join(`
`)}function Ag(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Qi(i){return i!==""}function dc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(i){return i.replace(xg,yg)}var Cg=new Map;function yg(i,t){let e=Nt[t];if(e===void 0){let n=Cg.get(t);if(n!==void 0)e=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oo(e)}var _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pc(i){return i.replace(_g,Ig)}function Ig(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Mg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Sg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Ri:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ri:t="ENVMAP_MODE_REFRACTION";break}return t}function Eg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sc:t="ENVMAP_BLENDING_MULTIPLY";break;case Nh:t="ENVMAP_BLENDING_MIX";break;case Oh:t="ENVMAP_BLENDING_ADD";break}return t}function wg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Tg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Mg(e),c=Sg(e),h=bg(e),u=Eg(e),d=wg(e),p=mg(e),m=Ag(r),v=s.createProgram(),g,f,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qi).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qi).join(`
`),f.length>0&&(f+=`
`)):(g=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qi).join(`
`),f=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Nt.tonemapping_pars_fragment:"",e.toneMapping!==On?pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,fg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qi).join(`
`)),a=oo(a),a=dc(a,e),a=fc(a,e),o=oo(o),o=dc(o,e),o=fc(o,e),a=pc(a),o=pc(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=S+g+a,y=S+f+o,D=cc(s,s.VERTEX_SHADER,M),b=cc(s,s.FRAGMENT_SHADER,y);s.attachShader(v,D),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(w){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(D).trim(),W=s.getShaderInfoLog(b).trim(),J=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,b);else{let et=uc(s,D,"vertex"),H=uc(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+et+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||W==="")&&(G=!1);G&&(w.diagnostics={runnable:J,programLog:k,vertexShader:{log:B,prefix:g},fragmentShader:{log:W,prefix:f}})}s.deleteShader(D),s.deleteShader(b),U=new wi(s,v),_=vg(s,v)}let U;this.getUniforms=function(){return U===void 0&&E(this),U};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,cg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=b,this}var Vg=0,lo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new co(t),e.set(t,n)),n}},co=class{constructor(t){this.id=Vg++,this.code=t,this.usedTimes=0}};function Rg(i,t,e,n,s,r,a){let o=new Zs,l=new lo,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,C,w,k,B){let W=k.fog,J=B.geometry,G=_.isMeshStandardMaterial?k.environment:null,et=(_.isMeshStandardMaterial?e:t).get(_.envMap||G),H=et&&et.mapping===gr?et.image.height:null,rt=m[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let ut=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,It=ut!==void 0?ut.length:0,Ot=0;J.morphAttributes.position!==void 0&&(Ot=1),J.morphAttributes.normal!==void 0&&(Ot=2),J.morphAttributes.color!==void 0&&(Ot=3);let Qt,Z,nt,xt;if(rt){let jt=rn[rt];Qt=jt.vertexShader,Z=jt.fragmentShader}else Qt=_.vertexShader,Z=_.fragmentShader,l.update(_),nt=l.getVertexShaderID(_),xt=l.getFragmentShaderID(_);let at=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Rt=B.isInstancedMesh===!0,Ft=B.isBatchedMesh===!0,re=!!_.map,Ht=!!_.matcap,he=!!et,P=!!_.aoMap,Fe=!!_.lightMap,Bt=!!_.bumpMap,kt=!!_.normalMap,St=!!_.displacementMap,ee=!!_.emissiveMap,Mt=!!_.metalnessMap,I=!!_.roughnessMap,A=_.anisotropy>0,N=_.clearcoat>0,K=_.dispersion>0,Q=_.iridescence>0,Y=_.sheen>0,Ct=_.transmission>0,ot=A&&!!_.anisotropyMap,dt=N&&!!_.clearcoatMap,Wt=N&&!!_.clearcoatNormalMap,$=N&&!!_.clearcoatRoughnessMap,ft=Q&&!!_.iridescenceMap,bt=Q&&!!_.iridescenceThicknessMap,Tt=Y&&!!_.sheenColorMap,pt=Y&&!!_.sheenRoughnessMap,qt=!!_.specularMap,Dt=!!_.specularColorMap,$t=!!_.specularIntensityMap,T=Ct&&!!_.transmissionMap,st=Ct&&!!_.thicknessMap,z=!!_.gradientMap,j=!!_.alphaMap,ht=_.alphaTest>0,lt=!!_.alphaHash,Pt=!!_.extensions,ae=On;_.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ae=i.toneMapping);let xe={shaderID:rt,shaderType:_.type,shaderName:_.name,vertexShader:Qt,fragmentShader:Z,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:xt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Ft,batchingColor:Ft&&B._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&B.instanceColor!==null,instancingMorph:Rt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Oi,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:Ht,envMap:he,envMapMode:he&&et.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:Fe,bumpMap:Bt,normalMap:kt,displacementMap:d&&St,emissiveMap:ee,normalMapObjectSpace:kt&&_.normalMapType===Zh,normalMapTangentSpace:kt&&_.normalMapType===Oc,metalnessMap:Mt,roughnessMap:I,anisotropy:A,anisotropyMap:ot,clearcoat:N,clearcoatMap:dt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:$,dispersion:K,iridescence:Q,iridescenceMap:ft,iridescenceThicknessMap:bt,sheen:Y,sheenColorMap:Tt,sheenRoughnessMap:pt,specularMap:qt,specularColorMap:Dt,specularIntensityMap:$t,transmission:Ct,transmissionMap:T,thicknessMap:st,gradientMap:z,opaque:_.transparent===!1&&_.blending===Si&&_.alphaToCoverage===!1,alphaMap:j,alphaTest:ht,alphaHash:lt,combine:_.combine,mapUv:re&&v(_.map.channel),aoMapUv:P&&v(_.aoMap.channel),lightMapUv:Fe&&v(_.lightMap.channel),bumpMapUv:Bt&&v(_.bumpMap.channel),normalMapUv:kt&&v(_.normalMap.channel),displacementMapUv:St&&v(_.displacementMap.channel),emissiveMapUv:ee&&v(_.emissiveMap.channel),metalnessMapUv:Mt&&v(_.metalnessMap.channel),roughnessMapUv:I&&v(_.roughnessMap.channel),anisotropyMapUv:ot&&v(_.anisotropyMap.channel),clearcoatMapUv:dt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(_.sheenRoughnessMap.channel),specularMapUv:qt&&v(_.specularMap.channel),specularColorMapUv:Dt&&v(_.specularColorMap.channel),specularIntensityMapUv:$t&&v(_.specularIntensityMap.channel),transmissionMapUv:T&&v(_.transmissionMap.channel),thicknessMapUv:st&&v(_.thicknessMap.channel),alphaMapUv:j&&v(_.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(kt||A),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!J.attributes.uv&&(re||j),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:B.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Ot,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&Gt.getTransfer(_.map.colorSpace)===Jt,decodeVideoTextureEmissive:ee&&_.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(_.emissiveMap.colorSpace)===Jt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Cn,flipSided:_.side===Ve,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&_.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function f(_){let C=[];if(_.shaderID?C.push(_.shaderID):(C.push(_.customVertexShaderID),C.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)C.push(w),C.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(S(C,_),M(C,_),C.push(i.outputColorSpace)),C.push(_.customProgramCacheKey),C.join()}function S(_,C){_.push(C.precision),_.push(C.outputColorSpace),_.push(C.envMapMode),_.push(C.envMapCubeUVHeight),_.push(C.mapUv),_.push(C.alphaMapUv),_.push(C.lightMapUv),_.push(C.aoMapUv),_.push(C.bumpMapUv),_.push(C.normalMapUv),_.push(C.displacementMapUv),_.push(C.emissiveMapUv),_.push(C.metalnessMapUv),_.push(C.roughnessMapUv),_.push(C.anisotropyMapUv),_.push(C.clearcoatMapUv),_.push(C.clearcoatNormalMapUv),_.push(C.clearcoatRoughnessMapUv),_.push(C.iridescenceMapUv),_.push(C.iridescenceThicknessMapUv),_.push(C.sheenColorMapUv),_.push(C.sheenRoughnessMapUv),_.push(C.specularMapUv),_.push(C.specularColorMapUv),_.push(C.specularIntensityMapUv),_.push(C.transmissionMapUv),_.push(C.thicknessMapUv),_.push(C.combine),_.push(C.fogExp2),_.push(C.sizeAttenuation),_.push(C.morphTargetsCount),_.push(C.morphAttributeCount),_.push(C.numDirLights),_.push(C.numPointLights),_.push(C.numSpotLights),_.push(C.numSpotLightMaps),_.push(C.numHemiLights),_.push(C.numRectAreaLights),_.push(C.numDirLightShadows),_.push(C.numPointLightShadows),_.push(C.numSpotLightShadows),_.push(C.numSpotLightShadowsWithMaps),_.push(C.numLightProbes),_.push(C.shadowMapType),_.push(C.toneMapping),_.push(C.numClippingPlanes),_.push(C.numClipIntersection),_.push(C.depthPacking)}function M(_,C){o.disableAll(),C.supportsVertexTextures&&o.enable(0),C.instancing&&o.enable(1),C.instancingColor&&o.enable(2),C.instancingMorph&&o.enable(3),C.matcap&&o.enable(4),C.envMap&&o.enable(5),C.normalMapObjectSpace&&o.enable(6),C.normalMapTangentSpace&&o.enable(7),C.clearcoat&&o.enable(8),C.iridescence&&o.enable(9),C.alphaTest&&o.enable(10),C.vertexColors&&o.enable(11),C.vertexAlphas&&o.enable(12),C.vertexUv1s&&o.enable(13),C.vertexUv2s&&o.enable(14),C.vertexUv3s&&o.enable(15),C.vertexTangents&&o.enable(16),C.anisotropy&&o.enable(17),C.alphaHash&&o.enable(18),C.batching&&o.enable(19),C.dispersion&&o.enable(20),C.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reverseDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let C=m[_.type],w;if(C){let k=rn[C];w=Cu.clone(k.uniforms)}else w=_.uniforms;return w}function D(_,C){let w;for(let k=0,B=h.length;k<B;k++){let W=h[k];if(W.cacheKey===C){w=W,++w.usedTimes;break}}return w===void 0&&(w=new Tg(i,C,_,r),h.push(w)),w}function b(_){if(--_.usedTimes===0){let C=h.indexOf(_);h[C]=h[h.length-1],h.pop(),_.destroy()}}function E(_){l.remove(_)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:D,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:U}}function Pg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ug(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ac(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,m,v,g){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=v,f.group=g),t++,f}function o(u,d,p,m,v,g){let f=a(u,d,p,m,v,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,m,v,g){let f=a(u,d,p,m,v,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Ug),n.length>1&&n.sort(d||mc),s.length>1&&s.sort(d||mc)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Lg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ac,i.set(n,[a])):s>=r.length?(a=new Ac,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new zt};break;case"SpotLight":e={position:new L,direction:new L,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Ng(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Og=0;function Fg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bg(i){let t=new Dg,e=Ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new le,a=new le;function o(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,S=0,M=0,y=0,D=0,b=0,E=0;c.sort(Fg);for(let _=0,C=c.length;_<C;_++){let w=c[_],k=w.color,B=w.intensity,W=w.distance,J=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=k.r*B,u+=k.g*B,d+=k.b*B;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],B);E++}else if(w.isDirectionalLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let et=w.shadow,H=e.get(w);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=w.shadow.matrix,S++}n.directional[p]=G,p++}else if(w.isSpotLight){let G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(k).multiplyScalar(B),G.distance=W,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[v]=G;let et=w.shadow;if(w.map&&(n.spotLightMap[D]=w.map,D++,et.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[v]=et.matrix,w.castShadow){let H=e.get(w);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=J,y++}v++}else if(w.isRectAreaLight){let G=t.get(w);G.color.copy(k).multiplyScalar(B),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=G,g++}else if(w.isPointLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let et=w.shadow,H=e.get(w);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,H.shadowCameraNear=et.camera.near,H.shadowCameraFar=et.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=w.shadow.matrix,M++}n.point[m]=G,m++}else if(w.isHemisphereLight){let G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(B),G.groundColor.copy(w.groundColor).multiplyScalar(B),n.hemi[f]=G,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==p||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==g||U.hemiLength!==f||U.numDirectionalShadows!==S||U.numPointShadows!==M||U.numSpotShadows!==y||U.numSpotMaps!==D||U.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+D-b,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,U.directionalLength=p,U.pointLength=m,U.spotLength=v,U.rectAreaLength=g,U.hemiLength=f,U.numDirectionalShadows=S,U.numPointShadows=M,U.numSpotShadows=y,U.numSpotMaps=D,U.numLightProbes=E,n.version=Og++)}function l(c,h){let u=0,d=0,p=0,m=0,v=0,g=h.matrixWorldInverse;for(let f=0,S=c.length;f<S;f++){let M=c[f];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function vc(i){let t=new Bg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function kg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vc(i),t.set(s,[o])):r>=a.length?(o=new vc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ho=class extends si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uo=class extends si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`;function Hg(i,t,e){let n=new rs,s=new gt,r=new gt,a=new oe,o=new ho({depthPacking:Yh}),l=new uo,c={},h=e.maxTextureSize,u={[Fn]:Ve,[Ve]:Fn,[Cn]:Cn},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:qg,fragmentShader:zg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ln;m.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Se(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let f=this.type;this.render=function(b,E,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let _=i.getRenderTarget(),C=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Nn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=f!==vn&&this.type===vn,W=f===vn&&this.type!==vn;for(let J=0,G=b.length;J<G;J++){let et=b[J],H=et.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let rt=H.getFrameExtents();if(s.multiply(rt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,H.mapSize.y=r.y)),H.map===null||B===!0||W===!0){let It=this.type!==vn?{minFilter:$e,magFilter:$e}:{};H.map!==null&&H.map.dispose(),H.map=new Sn(s.x,s.y,It),H.map.texture.name=et.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ut=H.getViewportCount();for(let It=0;It<ut;It++){let Ot=H.getViewport(It);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),k.viewport(a),H.updateMatrices(et,It),n=H.getFrustum(),y(E,U,H.camera,et,this.type)}H.isPointLightShadow!==!0&&this.type===vn&&S(H,U),H.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(_,C,w)};function S(b,E){let U=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Sn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,U,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,U,p,v,null)}function M(b,E,U,_){let C=null,w=U.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)C=w;else if(C=U.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let k=C.uuid,B=E.uuid,W=c[k];W===void 0&&(W={},c[k]=W);let J=W[B];J===void 0&&(J=C.clone(),W[B]=J,E.addEventListener("dispose",D)),C=J}if(C.visible=E.visible,C.wireframe=E.wireframe,_===vn?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:u[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,U.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=U}return C}function y(b,E,U,_,C){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===vn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,b.matrixWorld);let B=t.update(b),W=b.material;if(Array.isArray(W)){let J=B.groups;for(let G=0,et=J.length;G<et;G++){let H=J[G],rt=W[H.materialIndex];if(rt&&rt.visible){let ut=M(b,rt,_,C);b.onBeforeShadow(i,b,E,U,B,ut,H),i.renderBufferDirect(U,null,B,ut,b,H),b.onAfterShadow(i,b,E,U,B,ut,H)}}}else if(W.visible){let J=M(b,W,_,C);b.onBeforeShadow(i,b,E,U,B,J,null),i.renderBufferDirect(U,null,B,J,b,null),b.onAfterShadow(i,b,E,U,B,J,null)}}let k=b.children;for(let B=0,W=k.length;B<W;B++)y(k[B],E,U,_,C)}function D(b){b.target.removeEventListener("dispose",D);for(let U in c){let _=c[U],C=b.target.uuid;C in _&&(_[C].dispose(),delete _[C])}}}var Wg={[fa]:pa,[ga]:va,[ma]:xa,[Ti]:Aa,[pa]:fa,[va]:ga,[xa]:ma,[Aa]:Ti};function Gg(i,t){function e(){let T=!1,st=new oe,z=null,j=new oe(0,0,0,0);return{setMask:function(ht){z!==ht&&!T&&(i.colorMask(ht,ht,ht,ht),z=ht)},setLocked:function(ht){T=ht},setClear:function(ht,lt,Pt,ae,xe){xe===!0&&(ht*=ae,lt*=ae,Pt*=ae),st.set(ht,lt,Pt,ae),j.equals(st)===!1&&(i.clearColor(ht,lt,Pt,ae),j.copy(st))},reset:function(){T=!1,z=null,j.set(-1,0,0,0)}}}function n(){let T=!1,st=!1,z=null,j=null,ht=null;return{setReversed:function(lt){if(st!==lt){let Pt=t.get("EXT_clip_control");st?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);let ae=ht;ht=null,this.setClear(ae)}st=lt},getReversed:function(){return st},setTest:function(lt){lt?at(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(lt){z!==lt&&!T&&(i.depthMask(lt),z=lt)},setFunc:function(lt){if(st&&(lt=Wg[lt]),j!==lt){switch(lt){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case Ti:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=lt}},setLocked:function(lt){T=lt},setClear:function(lt){ht!==lt&&(st&&(lt=1-lt),i.clearDepth(lt),ht=lt)},reset:function(){T=!1,z=null,j=null,ht=null,st=!1}}}function s(){let T=!1,st=null,z=null,j=null,ht=null,lt=null,Pt=null,ae=null,xe=null;return{setTest:function(jt){T||(jt?at(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(jt){st!==jt&&!T&&(i.stencilMask(jt),st=jt)},setFunc:function(jt,Ye,un){(z!==jt||j!==Ye||ht!==un)&&(i.stencilFunc(jt,Ye,un),z=jt,j=Ye,ht=un)},setOp:function(jt,Ye,un){(lt!==jt||Pt!==Ye||ae!==un)&&(i.stencilOp(jt,Ye,un),lt=jt,Pt=Ye,ae=un)},setLocked:function(jt){T=jt},setClear:function(jt){xe!==jt&&(i.clearStencil(jt),xe=jt)},reset:function(){T=!1,st=null,z=null,j=null,ht=null,lt=null,Pt=null,ae=null,xe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,v=!1,g=null,f=null,S=null,M=null,y=null,D=null,b=null,E=new zt(0,0,0),U=0,_=!1,C=null,w=null,k=null,B=null,W=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=et>=1):H.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=et>=2);let rt=null,ut={},It=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Qt=new oe().fromArray(It),Z=new oe().fromArray(Ot);function nt(T,st,z,j){let ht=new Uint8Array(4),lt=i.createTexture();i.bindTexture(T,lt),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<z;Pt++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(st+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return lt}let xt={};xt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Ti),Bt(!1),kt(Cl),at(i.CULL_FACE),P(Nn);function at(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function wt(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function Rt(T,st){return u[T]!==st?(i.bindFramebuffer(T,st),u[T]=st,T===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),T===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Ft(T,st){let z=p,j=!1;if(T){z=d.get(st),z===void 0&&(z=[],d.set(st,z));let ht=T.textures;if(z.length!==ht.length||z[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Pt=ht.length;lt<Pt;lt++)z[lt]=i.COLOR_ATTACHMENT0+lt;z.length=ht.length,j=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,j=!0);j&&i.drawBuffers(z)}function re(T){return m!==T?(i.useProgram(T),m=T,!0):!1}let Ht={[Jn]:i.FUNC_ADD,[xh]:i.FUNC_SUBTRACT,[Ch]:i.FUNC_REVERSE_SUBTRACT};Ht[yh]=i.MIN,Ht[_h]=i.MAX;let he={[Ih]:i.ZERO,[Mh]:i.ONE,[Sh]:i.SRC_COLOR,[ua]:i.SRC_ALPHA,[Rh]:i.SRC_ALPHA_SATURATE,[Th]:i.DST_COLOR,[Eh]:i.DST_ALPHA,[bh]:i.ONE_MINUS_SRC_COLOR,[da]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[wh]:i.ONE_MINUS_DST_ALPHA,[Ph]:i.CONSTANT_COLOR,[Uh]:i.ONE_MINUS_CONSTANT_COLOR,[Lh]:i.CONSTANT_ALPHA,[Dh]:i.ONE_MINUS_CONSTANT_ALPHA};function P(T,st,z,j,ht,lt,Pt,ae,xe,jt){if(T===Nn){v===!0&&(wt(i.BLEND),v=!1);return}if(v===!1&&(at(i.BLEND),v=!0),T!==vh){if(T!==g||jt!==_){if((f!==Jn||y!==Jn)&&(i.blendEquation(i.FUNC_ADD),f=Jn,y=Jn),jt)switch(T){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yl:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}S=null,M=null,D=null,b=null,E.set(0,0,0),U=0,g=T,_=jt}return}ht=ht||st,lt=lt||z,Pt=Pt||j,(st!==f||ht!==y)&&(i.blendEquationSeparate(Ht[st],Ht[ht]),f=st,y=ht),(z!==S||j!==M||lt!==D||Pt!==b)&&(i.blendFuncSeparate(he[z],he[j],he[lt],he[Pt]),S=z,M=j,D=lt,b=Pt),(ae.equals(E)===!1||xe!==U)&&(i.blendColor(ae.r,ae.g,ae.b,xe),E.copy(ae),U=xe),g=T,_=!1}function Fe(T,st){T.side===Cn?wt(i.CULL_FACE):at(i.CULL_FACE);let z=T.side===Ve;st&&(z=!z),Bt(z),T.blending===Si&&T.transparent===!1?P(Nn):P(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let j=T.stencilWrite;o.setTest(j),j&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ee(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(T){C!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),C=T)}function kt(T){T!==gh?(at(i.CULL_FACE),T!==w&&(T===Cl?i.cullFace(i.BACK):T===mh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),w=T}function St(T){T!==k&&(G&&i.lineWidth(T),k=T)}function ee(T,st,z){T?(at(i.POLYGON_OFFSET_FILL),(B!==st||W!==z)&&(i.polygonOffset(st,z),B=st,W=z)):wt(i.POLYGON_OFFSET_FILL)}function Mt(T){T?at(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function I(T){T===void 0&&(T=i.TEXTURE0+J-1),rt!==T&&(i.activeTexture(T),rt=T)}function A(T,st,z){z===void 0&&(rt===null?z=i.TEXTURE0+J-1:z=rt);let j=ut[z];j===void 0&&(j={type:void 0,texture:void 0},ut[z]=j),(j.type!==T||j.texture!==st)&&(rt!==z&&(i.activeTexture(z),rt=z),i.bindTexture(T,st||xt[T]),j.type=T,j.texture=st)}function N(){let T=ut[rt];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Wt(){try{i.texStorage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function $(){try{i.texStorage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ft(){try{i.texImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function bt(){try{i.texImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Tt(T){Qt.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),Qt.copy(T))}function pt(T){Z.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),Z.copy(T))}function qt(T,st){let z=c.get(st);z===void 0&&(z=new WeakMap,c.set(st,z));let j=z.get(T);j===void 0&&(j=i.getUniformBlockIndex(st,T.name),z.set(T,j))}function Dt(T,st){let j=c.get(st).get(T);l.get(st)!==j&&(i.uniformBlockBinding(st,j,T.__bindingPointIndex),l.set(st,j))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,ut={},u={},d=new WeakMap,p=[],m=null,v=!1,g=null,f=null,S=null,M=null,y=null,D=null,b=null,E=new zt(0,0,0),U=0,_=!1,C=null,w=null,k=null,B=null,W=null,Qt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:wt,bindFramebuffer:Rt,drawBuffers:Ft,useProgram:re,setBlending:P,setMaterial:Fe,setFlipSided:Bt,setCullFace:kt,setLineWidth:St,setPolygonOffset:ee,setScissorTest:Mt,activeTexture:I,bindTexture:A,unbindTexture:N,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:ft,texImage3D:bt,updateUBOMapping:qt,uniformBlockBinding:Dt,texStorage2D:Wt,texStorage3D:$,texSubImage2D:Y,texSubImage3D:Ct,compressedTexSubImage2D:ot,compressedTexSubImage3D:dt,scissor:Tt,viewport:pt,reset:$t}}function xc(i,t,e,n){let s=Xg(n);switch(e){case Vc:return i*t;case Pc:return i*t;case Uc:return i*t*2;case Lc:return i*t/s.components*s.byteLength;case qo:return i*t/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case zo:return i*t*2/s.components*s.byteLength;case Rc:return i*t*3/s.components*s.byteLength;case Qe:return i*t*4/s.components*s.byteLength;case Ho:return i*t*4/s.components*s.byteLength;case Fs:case Bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ks:case qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:case Ea:return Math.max(i,16)*Math.max(t,8)/4;case Ma:case ba:return Math.max(i,8)*Math.max(t,8)/2;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zs:case Ga:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nc:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Za:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xg(i){switch(i){case Mn:case Ec:return{byteLength:1,components:1};case ns:case wc:case ls:return{byteLength:2,components:1};case Bo:case ko:return{byteLength:2,components:4};case ni:case Fo:case yn:return{byteLength:4,components:1};case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Yg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return p?new OffscreenCanvas(I,A):Gs("canvas")}function v(I,A,N){let K=1,Q=Mt(I);if((Q.width>N||Q.height>N)&&(K=N/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let Y=Math.floor(K*Q.width),Ct=Math.floor(K*Q.height);u===void 0&&(u=m(Y,Ct));let ot=A?m(Y,Ct):u;return ot.width=Y,ot.height=Ct,ot.getContext("2d").drawImage(I,0,0,Y,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Ct+")."),ot}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function g(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,N,K,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=A;if(A===i.RED&&(N===i.FLOAT&&(Y=i.R32F),N===i.HALF_FLOAT&&(Y=i.R16F),N===i.UNSIGNED_BYTE&&(Y=i.R8)),A===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.R8UI),N===i.UNSIGNED_SHORT&&(Y=i.R16UI),N===i.UNSIGNED_INT&&(Y=i.R32UI),N===i.BYTE&&(Y=i.R8I),N===i.SHORT&&(Y=i.R16I),N===i.INT&&(Y=i.R32I)),A===i.RG&&(N===i.FLOAT&&(Y=i.RG32F),N===i.HALF_FLOAT&&(Y=i.RG16F),N===i.UNSIGNED_BYTE&&(Y=i.RG8)),A===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RG8UI),N===i.UNSIGNED_SHORT&&(Y=i.RG16UI),N===i.UNSIGNED_INT&&(Y=i.RG32UI),N===i.BYTE&&(Y=i.RG8I),N===i.SHORT&&(Y=i.RG16I),N===i.INT&&(Y=i.RG32I)),A===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),N===i.UNSIGNED_INT&&(Y=i.RGB32UI),N===i.BYTE&&(Y=i.RGB8I),N===i.SHORT&&(Y=i.RGB16I),N===i.INT&&(Y=i.RGB32I)),A===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),N===i.UNSIGNED_INT&&(Y=i.RGBA32UI),N===i.BYTE&&(Y=i.RGBA8I),N===i.SHORT&&(Y=i.RGBA16I),N===i.INT&&(Y=i.RGBA32I)),A===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),A===i.RGBA){let Ct=Q?mr:Gt.getTransfer(K);N===i.FLOAT&&(Y=i.RGBA32F),N===i.HALF_FLOAT&&(Y=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Y=Ct===Jt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(I,A){let N;return I?A===null||A===ni||A===Pi?N=i.DEPTH24_STENCIL8:A===yn?N=i.DEPTH32F_STENCIL8:A===ns&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ni||A===Pi?N=i.DEPTH_COMPONENT24:A===yn?N=i.DEPTH_COMPONENT32F:A===ns&&(N=i.DEPTH_COMPONENT16),N}function D(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==$e&&I.minFilter!==an?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function b(I){let A=I.target;A.removeEventListener("dispose",b),U(A),A.isVideoTexture&&h.delete(A)}function E(I){let A=I.target;A.removeEventListener("dispose",E),C(A)}function U(I){let A=n.get(I);if(A.__webglInit===void 0)return;let N=I.source,K=d.get(N);if(K){let Q=K[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(I),Object.keys(K).length===0&&d.delete(N)}n.remove(I)}function _(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let N=I.source,K=d.get(N);delete K[A.__cacheKey],a.memory.textures--}function C(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let Q=0;Q<A.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let N=I.textures;for(let K=0,Q=N.length;K<Q;K++){let Y=n.get(N[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(N[K])}n.remove(I)}let w=0;function k(){w=0}function B(){let I=w;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),w+=1,I}function W(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function J(I,A){let N=n.get(I);if(I.isVideoTexture&&St(I),I.isRenderTargetTexture===!1&&I.version>0&&N.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(N,I,A);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+A)}function G(I,A){let N=n.get(I);if(I.version>0&&N.__version!==I.version){Z(N,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+A)}function et(I,A){let N=n.get(I);if(I.version>0&&N.__version!==I.version){Z(N,I,A);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+A)}function H(I,A){let N=n.get(I);if(I.version>0&&N.__version!==I.version){nt(N,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+A)}let rt={[_a]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},ut={[$e]:i.NEAREST,[Gh]:i.NEAREST_MIPMAP_NEAREST,[gs]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Rr]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},It={[Kh]:i.NEVER,[eu]:i.ALWAYS,[jh]:i.LESS,[Fc]:i.LEQUAL,[Jh]:i.EQUAL,[tu]:i.GEQUAL,[Qh]:i.GREATER,[$h]:i.NOTEQUAL};function Ot(I,A){if(A.type===yn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===an||A.magFilter===Rr||A.magFilter===gs||A.magFilter===ei||A.minFilter===an||A.minFilter===Rr||A.minFilter===gs||A.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,rt[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,rt[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,rt[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ut[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ut[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,It[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$e||A.minFilter!==gs&&A.minFilter!==ei||A.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Qt(I,A){let N=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",b));let K=A.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let Y=W(A);if(Y!==I.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Q[Y].usedTimes++;let Ct=Q[I.__cacheKey];Ct!==void 0&&(Q[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&_(A)),I.__cacheKey=Y,I.__webglTexture=Q[Y].texture}return N}function Z(I,A,N){let K=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=i.TEXTURE_3D);let Q=Qt(I,A),Y=A.source;e.bindTexture(K,I.__webglTexture,i.TEXTURE0+N);let Ct=n.get(Y);if(Y.version!==Ct.__version||Q===!0){e.activeTexture(i.TEXTURE0+N);let ot=Gt.getPrimaries(Gt.workingColorSpace),dt=A.colorSpace===Dn?null:Gt.getPrimaries(A.colorSpace),Wt=A.colorSpace===Dn||ot===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let $=v(A.image,!1,s.maxTextureSize);$=ee(A,$);let ft=r.convert(A.format,A.colorSpace),bt=r.convert(A.type),Tt=M(A.internalFormat,ft,bt,A.colorSpace,A.isVideoTexture);Ot(K,A);let pt,qt=A.mipmaps,Dt=A.isVideoTexture!==!0,$t=Ct.__version===void 0||Q===!0,T=Y.dataReady,st=D(A,$);if(A.isDepthTexture)Tt=y(A.format===Ui,A.type),$t&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,Tt,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,Tt,$.width,$.height,0,ft,bt,null));else if(A.isDataTexture)if(qt.length>0){Dt&&$t&&e.texStorage2D(i.TEXTURE_2D,st,Tt,qt[0].width,qt[0].height);for(let z=0,j=qt.length;z<j;z++)pt=qt[z],Dt?T&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,pt.width,pt.height,ft,bt,pt.data):e.texImage2D(i.TEXTURE_2D,z,Tt,pt.width,pt.height,0,ft,bt,pt.data);A.generateMipmaps=!1}else Dt?($t&&e.texStorage2D(i.TEXTURE_2D,st,Tt,$.width,$.height),T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$.width,$.height,ft,bt,$.data)):e.texImage2D(i.TEXTURE_2D,0,Tt,$.width,$.height,0,ft,bt,$.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Dt&&$t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,Tt,qt[0].width,qt[0].height,$.depth);for(let z=0,j=qt.length;z<j;z++)if(pt=qt[z],A.format!==Qe)if(ft!==null)if(Dt){if(T)if(A.layerUpdates.size>0){let ht=xc(pt.width,pt.height,A.format,A.type);for(let lt of A.layerUpdates){let Pt=pt.data.subarray(lt*ht/pt.data.BYTES_PER_ELEMENT,(lt+1)*ht/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,lt,pt.width,pt.height,1,ft,Pt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,pt.width,pt.height,$.depth,ft,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,Tt,pt.width,pt.height,$.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?T&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,pt.width,pt.height,$.depth,ft,bt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,z,Tt,pt.width,pt.height,$.depth,0,ft,bt,pt.data)}else{Dt&&$t&&e.texStorage2D(i.TEXTURE_2D,st,Tt,qt[0].width,qt[0].height);for(let z=0,j=qt.length;z<j;z++)pt=qt[z],A.format!==Qe?ft!==null?Dt?T&&e.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,z,Tt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?T&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,pt.width,pt.height,ft,bt,pt.data):e.texImage2D(i.TEXTURE_2D,z,Tt,pt.width,pt.height,0,ft,bt,pt.data)}else if(A.isDataArrayTexture)if(Dt){if($t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,Tt,$.width,$.height,$.depth),T)if(A.layerUpdates.size>0){let z=xc($.width,$.height,A.format,A.type);for(let j of A.layerUpdates){let ht=$.data.subarray(j*z/$.data.BYTES_PER_ELEMENT,(j+1)*z/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,$.width,$.height,1,ft,bt,ht)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ft,bt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,$.width,$.height,$.depth,0,ft,bt,$.data);else if(A.isData3DTexture)Dt?($t&&e.texStorage3D(i.TEXTURE_3D,st,Tt,$.width,$.height,$.depth),T&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ft,bt,$.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,$.width,$.height,$.depth,0,ft,bt,$.data);else if(A.isFramebufferTexture){if($t)if(Dt)e.texStorage2D(i.TEXTURE_2D,st,Tt,$.width,$.height);else{let z=$.width,j=$.height;for(let ht=0;ht<st;ht++)e.texImage2D(i.TEXTURE_2D,ht,Tt,z,j,0,ft,bt,null),z>>=1,j>>=1}}else if(qt.length>0){if(Dt&&$t){let z=Mt(qt[0]);e.texStorage2D(i.TEXTURE_2D,st,Tt,z.width,z.height)}for(let z=0,j=qt.length;z<j;z++)pt=qt[z],Dt?T&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,ft,bt,pt):e.texImage2D(i.TEXTURE_2D,z,Tt,ft,bt,pt);A.generateMipmaps=!1}else if(Dt){if($t){let z=Mt($);e.texStorage2D(i.TEXTURE_2D,st,Tt,z.width,z.height)}T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,bt,$)}else e.texImage2D(i.TEXTURE_2D,0,Tt,ft,bt,$);g(A)&&f(K),Ct.__version=Y.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function nt(I,A,N){if(A.image.length!==6)return;let K=Qt(I,A),Q=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+N);let Y=n.get(Q);if(Q.version!==Y.__version||K===!0){e.activeTexture(i.TEXTURE0+N);let Ct=Gt.getPrimaries(Gt.workingColorSpace),ot=A.colorSpace===Dn?null:Gt.getPrimaries(A.colorSpace),dt=A.colorSpace===Dn||Ct===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Wt=A.isCompressedTexture||A.image[0].isCompressedTexture,$=A.image[0]&&A.image[0].isDataTexture,ft=[];for(let j=0;j<6;j++)!Wt&&!$?ft[j]=v(A.image[j],!0,s.maxCubemapSize):ft[j]=$?A.image[j].image:A.image[j],ft[j]=ee(A,ft[j]);let bt=ft[0],Tt=r.convert(A.format,A.colorSpace),pt=r.convert(A.type),qt=M(A.internalFormat,Tt,pt,A.colorSpace),Dt=A.isVideoTexture!==!0,$t=Y.__version===void 0||K===!0,T=Q.dataReady,st=D(A,bt);Ot(i.TEXTURE_CUBE_MAP,A);let z;if(Wt){Dt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,st,qt,bt.width,bt.height);for(let j=0;j<6;j++){z=ft[j].mipmaps;for(let ht=0;ht<z.length;ht++){let lt=z[ht];A.format!==Qe?Tt!==null?Dt?T&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,0,0,lt.width,lt.height,Tt,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,qt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,0,0,lt.width,lt.height,Tt,pt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,qt,lt.width,lt.height,0,Tt,pt,lt.data)}}}else{if(z=A.mipmaps,Dt&&$t){z.length>0&&st++;let j=Mt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,st,qt,j.width,j.height)}for(let j=0;j<6;j++)if($){Dt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft[j].width,ft[j].height,Tt,pt,ft[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,ft[j].width,ft[j].height,0,Tt,pt,ft[j].data);for(let ht=0;ht<z.length;ht++){let Pt=z[ht].image[j].image;Dt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,0,0,Pt.width,Pt.height,Tt,pt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,qt,Pt.width,Pt.height,0,Tt,pt,Pt.data)}}else{Dt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Tt,pt,ft[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,Tt,pt,ft[j]);for(let ht=0;ht<z.length;ht++){let lt=z[ht];Dt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,0,0,Tt,pt,lt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,qt,Tt,pt,lt.image[j])}}}g(A)&&f(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function xt(I,A,N,K,Q,Y){let Ct=r.convert(N.format,N.colorSpace),ot=r.convert(N.type),dt=M(N.internalFormat,Ct,ot,N.colorSpace),Wt=n.get(A),$=n.get(N);if($.__renderTarget=A,!Wt.__hasExternalTextures){let ft=Math.max(1,A.width>>Y),bt=Math.max(1,A.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,dt,ft,bt,A.depth,0,Ct,ot,null):e.texImage2D(Q,Y,dt,ft,bt,0,Ct,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),kt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,$.__webglTexture,0,Bt(A)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,$.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(I,A,N){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let K=A.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=y(A.stencilBuffer,Q),Ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Bt(A);kt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Y,A.width,A.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Y,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Y,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,I)}else{let K=A.textures;for(let Q=0;Q<K.length;Q++){let Y=K[Q],Ct=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),dt=M(Y.internalFormat,Ct,ot,Y.colorSpace),Wt=Bt(A);N&&kt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,dt,A.width,A.height):kt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,dt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,dt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),J(A.depthTexture,0);let Q=K.__webglTexture,Y=Bt(A);if(A.depthTexture.format===bi)kt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(A.depthTexture.format===Ui)kt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Rt(I){let A=n.get(I),N=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=K}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");wt(A.__webglFramebuffer,I)}else if(N){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=i.createRenderbuffer(),at(A.__webglDepthbuffer[K],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),at(A.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(I,A,N){let K=n.get(I);A!==void 0&&xt(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Rt(I)}function re(I){let A=I.texture,N=n.get(I),K=n.get(A);I.addEventListener("dispose",E);let Q=I.textures,Y=I.isWebGLCubeRenderTarget===!0,Ct=Q.length>1;if(Ct||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=A.version,a.memory.textures++),Y){N.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(A.mipmaps&&A.mipmaps.length>0){N.__webglFramebuffer[ot]=[];for(let dt=0;dt<A.mipmaps.length;dt++)N.__webglFramebuffer[ot][dt]=i.createFramebuffer()}else N.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){N.__webglFramebuffer=[];for(let ot=0;ot<A.mipmaps.length;ot++)N.__webglFramebuffer[ot]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ot=0,dt=Q.length;ot<dt;ot++){let Wt=n.get(Q[ot]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&kt(I)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){let dt=Q[ot];N.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ot]);let Wt=r.convert(dt.format,dt.colorSpace),$=r.convert(dt.type),ft=M(dt.internalFormat,Wt,$,dt.colorSpace,I.isXRRenderTarget===!0),bt=Bt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,ft,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,N.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),at(N.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,A);for(let ot=0;ot<6;ot++)if(A.mipmaps&&A.mipmaps.length>0)for(let dt=0;dt<A.mipmaps.length;dt++)xt(N.__webglFramebuffer[ot][dt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt);else xt(N.__webglFramebuffer[ot],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(A)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ot=0,dt=Q.length;ot<dt;ot++){let Wt=Q[ot],$=n.get(Wt);e.bindTexture(i.TEXTURE_2D,$.__webglTexture),Ot(i.TEXTURE_2D,Wt),xt(N.__webglFramebuffer,I,Wt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),g(Wt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,K.__webglTexture),Ot(ot,A),A.mipmaps&&A.mipmaps.length>0)for(let dt=0;dt<A.mipmaps.length;dt++)xt(N.__webglFramebuffer[dt],I,A,i.COLOR_ATTACHMENT0,ot,dt);else xt(N.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ot,0);g(A)&&f(ot),e.unbindTexture()}I.depthBuffer&&Rt(I)}function Ht(I){let A=I.textures;for(let N=0,K=A.length;N<K;N++){let Q=A[N];if(g(Q)){let Y=S(I),Ct=n.get(Q).__webglTexture;e.bindTexture(Y,Ct),f(Y),e.unbindTexture()}}}let he=[],P=[];function Fe(I){if(I.samples>0){if(kt(I)===!1){let A=I.textures,N=I.width,K=I.height,Q=i.COLOR_BUFFER_BIT,Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(I),ot=A.length>1;if(ot)for(let dt=0;dt<A.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let dt=0;dt<A.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[dt]);let Wt=n.get(A[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,N,K,0,0,N,K,Q,i.NEAREST),l===!0&&(he.length=0,P.length=0,he.push(i.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(he.push(Y),P.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let dt=0;dt<A.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[dt]);let Wt=n.get(A[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Bt(I){return Math.min(s.maxSamples,I.samples)}function kt(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function St(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ee(I,A){let N=I.colorSpace,K=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||N!==Oi&&N!==Dn&&(Gt.getTransfer(N)===Jt?(K!==Qe||Q!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),A}function Mt(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=H,this.rebindTextures=Ft,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=kt}function Zg(i,t){function e(n,s=Dn){let r,a=Gt.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.BYTE;if(n===wc)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===Fo)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===Vc)return i.ALPHA;if(n===Rc)return i.RGB;if(n===Qe)return i.RGBA;if(n===Pc)return i.LUMINANCE;if(n===Uc)return i.LUMINANCE_ALPHA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===Dc)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===Ho)return i.RGBA_INTEGER;if(n===Fs||n===Bs||n===ks||n===qs)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===Sa||n===ba||n===Ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ta||n===Va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Ta)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ra||n===Pa||n===Ua||n===La||n===Da||n===Na||n===Oa||n===Fa||n===Ba||n===ka||n===qa||n===za||n===Ha||n===Wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ra)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zs||n===Ga||n===Xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zs)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Ya||n===Za||n===Ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fo=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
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

}`,po=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new We,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:jg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},go=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,v=new po,g=e.getContextAttributes(),f=null,S=null,M=[],y=[],D=new gt,b=null,E=new Ne;E.viewport=new oe;let U=new Ne;U.viewport=new oe;let _=[E,U],C=new fo,w=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=M[Z];return nt===void 0&&(nt=new $i,M[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=M[Z];return nt===void 0&&(nt=new $i,M[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=M[Z];return nt===void 0&&(nt=new $i,M[Z]=nt),nt.getHandSpace()};function B(Z){let nt=y.indexOf(Z.inputSource);if(nt===-1)return;let xt=M[nt];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||a),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let Z=0;Z<M.length;Z++){let nt=y[Z];nt!==null&&(y[Z]=null,M[Z].disconnect(nt))}w=null,k=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,S=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Sn(p.framebufferWidth,p.framebufferHeight,{format:Qe,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,xt=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Ui:bi,xt=g.stencil?Pi:ni);let wt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Sn(d.textureWidth,d.textureHeight,{format:Qe,type:Mn,depthTexture:new er(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(Z){for(let nt=0;nt<Z.removed.length;nt++){let xt=Z.removed[nt],at=y.indexOf(xt);at>=0&&(y[at]=null,M[at].disconnect(xt))}for(let nt=0;nt<Z.added.length;nt++){let xt=Z.added[nt],at=y.indexOf(xt);if(at===-1){for(let Rt=0;Rt<M.length;Rt++)if(Rt>=y.length){y.push(xt),at=Rt;break}else if(y[Rt]===null){y[Rt]=xt,at=Rt;break}if(at===-1)break}let wt=M[at];wt&&wt.connect(xt)}}let G=new L,et=new L;function H(Z,nt,xt){G.setFromMatrixPosition(nt.matrixWorld),et.setFromMatrixPosition(xt.matrixWorld);let at=G.distanceTo(et),wt=nt.projectionMatrix.elements,Rt=xt.projectionMatrix.elements,Ft=wt[14]/(wt[10]-1),re=wt[14]/(wt[10]+1),Ht=(wt[9]+1)/wt[5],he=(wt[9]-1)/wt[5],P=(wt[8]-1)/wt[0],Fe=(Rt[8]+1)/Rt[0],Bt=Ft*P,kt=Ft*Fe,St=at/(-P+Fe),ee=St*-P;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ee),Z.translateZ(St),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),wt[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Mt=Ft+St,I=re+St,A=Bt-ee,N=kt+(at-ee),K=Ht*re/I*Mt,Q=he*re/I*Mt;Z.projectionMatrix.makePerspective(A,N,K,Q,Mt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let nt=Z.near,xt=Z.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),C.near=U.near=E.near=nt,C.far=U.far=E.far=xt,(w!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),w=C.near,k=C.far),E.layers.mask=Z.layers.mask|2,U.layers.mask=Z.layers.mask|4,C.layers.mask=E.layers.mask|U.layers.mask;let at=Z.parent,wt=C.cameras;rt(C,at);for(let Rt=0;Rt<wt.length;Rt++)rt(wt[Rt],at);wt.length===2?H(C,E,U):C.projectionMatrix.copy(E.projectionMatrix),ut(Z,C,at)};function ut(Z,nt,xt){xt===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ja*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(C)};let It=null;function Ot(Z,nt){if(h=nt.getViewerPose(c||a),m=nt,h!==null){let xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let at=!1;xt.length!==C.cameras.length&&(C.cameras.length=0,at=!0);for(let Rt=0;Rt<xt.length;Rt++){let Ft=xt[Rt],re=null;if(p!==null)re=p.getViewport(Ft);else{let he=u.getViewSubImage(d,Ft);re=he.viewport,Rt===0&&(t.setRenderTargetTextures(S,he.colorTexture,d.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(S))}let Ht=_[Rt];Ht===void 0&&(Ht=new Ne,Ht.layers.enable(Rt),Ht.viewport=new oe,_[Rt]=Ht),Ht.matrix.fromArray(Ft.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Ft.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(re.x,re.y,re.width,re.height),Rt===0&&(C.matrix.copy(Ht.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),at===!0&&C.cameras.push(Ht)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let Rt=u.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,s.renderState)}}for(let xt=0;xt<M.length;xt++){let at=y[xt],wt=M[xt];at!==null&&wt!==void 0&&wt.update(at,nt,c||a)}It&&It(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let Qt=new zc;Qt.setAnimationLoop(Ot),this.setAnimationLoop=function(Z){It=Z},this.dispose=function(){}}},Kn=new on,Qg=new le;function $g(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,qc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,S,M,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),v(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,S,M):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ve&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ve&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let S=t.get(f),M=S.envMap,y=S.envMapRotation;M&&(g.envMap.value=M,Kn.copy(y),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),g.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(Kn)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,S,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*S,g.scale.value=M*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,S){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ve&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let S=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tm(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let y=M.program;n.uniformBlockBinding(S,y)}function c(S,M){let y=s[S.id];y===void 0&&(m(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",g));let D=M.program;n.updateUBOMapping(S,D);let b=t.render.frame;r[S.id]!==b&&(d(S),r[S.id]=b)}function h(S){let M=u();S.__bindingPointIndex=M;let y=i.createBuffer(),D=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let M=s[S.id],y=S.uniforms,D=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,E=y.length;b<E;b++){let U=Array.isArray(y[b])?y[b]:[y[b]];for(let _=0,C=U.length;_<C;_++){let w=U[_];if(p(w,b,_,D)===!0){let k=w.__offset,B=Array.isArray(w.value)?w.value:[w.value],W=0;for(let J=0;J<B.length;J++){let G=B[J],et=v(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,k+W,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,W),W+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,M,y,D){let b=S.value,E=M+"_"+y;if(D[E]===void 0)return typeof b=="number"||typeof b=="boolean"?D[E]=b:D[E]=b.clone(),!0;{let U=D[E];if(typeof b=="number"||typeof b=="boolean"){if(U!==b)return D[E]=b,!0}else if(U.equals(b)===!1)return U.copy(b),!0}return!1}function m(S){let M=S.uniforms,y=0,D=16;for(let E=0,U=M.length;E<U;E++){let _=Array.isArray(M[E])?M[E]:[M[E]];for(let C=0,w=_.length;C<w;C++){let k=_[C],B=Array.isArray(k.value)?k.value:[k.value];for(let W=0,J=B.length;W<J;W++){let G=B[W],et=v(G),H=y%D,rt=H%et.boundary,ut=H+rt;y+=rt,ut!==0&&D-ut<et.storage&&(y+=D-ut),k.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=et.storage}}}let b=y%D;return b>0&&(y+=D-b),S.__size=y,S.__cache={},this}function v(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var nr=class{constructor(t={}){let{canvas:e=iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,f=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=On,this.toneMappingExposure=1;let y=this,D=!1,b=0,E=0,U=null,_=-1,C=null,w=new oe,k=new oe,B=null,W=new zt(0),J=0,G=e.width,et=e.height,H=1,rt=null,ut=null,It=new oe(0,0,G,et),Ot=new oe(0,0,G,et),Qt=!1,Z=new rs,nt=!1,xt=!1,at=new le,wt=new le,Rt=new L,Ft=new oe,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function he(){return U===null?H:1}let P=n;function Fe(x,V){return e.getContext(x,V)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oo}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),P===null){let V="webgl2";if(P=Fe(V,x),P===null)throw Fe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Bt,kt,St,ee,Mt,I,A,N,K,Q,Y,Ct,ot,dt,Wt,$,ft,bt,Tt,pt,qt,Dt,$t,T;function st(){Bt=new mp(P),Bt.init(),Dt=new Zg(P,Bt),kt=new hp(P,Bt,t,Dt),St=new Gg(P,Bt),kt.reverseDepthBuffer&&d&&St.buffers.depth.setReversed(!0),ee=new xp(P),Mt=new Pg,I=new Yg(P,Bt,St,Mt,kt,Dt,ee),A=new dp(y),N=new gp(y),K=new Su(P),$t=new lp(P,K),Q=new Ap(P,K,ee,$t),Y=new yp(P,Q,K,ee),Tt=new Cp(P,kt,I),$=new up(Mt),Ct=new Rg(y,A,N,Bt,kt,$t,$),ot=new $g(y,Mt),dt=new Lg,Wt=new kg(Bt),bt=new op(y,A,N,St,Y,p,l),ft=new Hg(y,Y,kt),T=new tm(P,ee,kt,St),pt=new cp(P,Bt,ee),qt=new vp(P,Bt,ee),ee.programs=Ct.programs,y.capabilities=kt,y.extensions=Bt,y.properties=Mt,y.renderLists=dt,y.shadowMap=ft,y.state=St,y.info=ee}st();let z=new go(y,P);this.xr=z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let x=Bt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Bt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(x){x!==void 0&&(H=x,this.setSize(G,et,!1))},this.getSize=function(x){return x.set(G,et)},this.setSize=function(x,V,O=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=x,et=V,e.width=Math.floor(x*H),e.height=Math.floor(V*H),O===!0&&(e.style.width=x+"px",e.style.height=V+"px"),this.setViewport(0,0,x,V)},this.getDrawingBufferSize=function(x){return x.set(G*H,et*H).floor()},this.setDrawingBufferSize=function(x,V,O){G=x,et=V,H=O,e.width=Math.floor(x*O),e.height=Math.floor(V*O),this.setViewport(0,0,x,V)},this.getCurrentViewport=function(x){return x.copy(w)},this.getViewport=function(x){return x.copy(It)},this.setViewport=function(x,V,O,F){x.isVector4?It.set(x.x,x.y,x.z,x.w):It.set(x,V,O,F),St.viewport(w.copy(It).multiplyScalar(H).round())},this.getScissor=function(x){return x.copy(Ot)},this.setScissor=function(x,V,O,F){x.isVector4?Ot.set(x.x,x.y,x.z,x.w):Ot.set(x,V,O,F),St.scissor(k.copy(Ot).multiplyScalar(H).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(x){St.setScissorTest(Qt=x)},this.setOpaqueSort=function(x){rt=x},this.setTransparentSort=function(x){ut=x},this.getClearColor=function(x){return x.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(x=!0,V=!0,O=!0){let F=0;if(x){let R=!1;if(U!==null){let tt=U.texture.format;R=tt===Ho||tt===zo||tt===qo}if(R){let tt=U.texture.type,ct=tt===Mn||tt===ni||tt===ns||tt===Pi||tt===Bo||tt===ko,mt=bt.getClearColor(),At=bt.getClearAlpha(),Vt=mt.r,Ut=mt.g,vt=mt.b;ct?(m[0]=Vt,m[1]=Ut,m[2]=vt,m[3]=At,P.clearBufferuiv(P.COLOR,0,m)):(v[0]=Vt,v[1]=Ut,v[2]=vt,v[3]=At,P.clearBufferiv(P.COLOR,0,v))}else F|=P.COLOR_BUFFER_BIT}V&&(F|=P.DEPTH_BUFFER_BIT),O&&(F|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),dt.dispose(),Wt.dispose(),Mt.dispose(),A.dispose(),N.dispose(),Y.dispose(),$t.dispose(),T.dispose(),Ct.dispose(),z.dispose(),z.removeEventListener("sessionstart",nl),z.removeEventListener("sessionend",il),zn.stop()};function j(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let x=ee.autoReset,V=ft.enabled,O=ft.autoUpdate,F=ft.needsUpdate,R=ft.type;st(),ee.autoReset=x,ft.enabled=V,ft.autoUpdate=O,ft.needsUpdate=F,ft.type=R}function lt(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Pt(x){let V=x.target;V.removeEventListener("dispose",Pt),ae(V)}function ae(x){xe(x),Mt.remove(x)}function xe(x){let V=Mt.get(x).programs;V!==void 0&&(V.forEach(function(O){Ct.releaseProgram(O)}),x.isShaderMaterial&&Ct.releaseShaderCache(x))}this.renderBufferDirect=function(x,V,O,F,R,tt){V===null&&(V=re);let ct=R.isMesh&&R.matrixWorld.determinant()<0,mt=lh(x,V,O,F,R);St.setMaterial(F,ct);let At=O.index,Vt=1;if(F.wireframe===!0){if(At=Q.getWireframeAttribute(O),At===void 0)return;Vt=2}let Ut=O.drawRange,vt=O.attributes.position,Xt=Ut.start*Vt,te=(Ut.start+Ut.count)*Vt;tt!==null&&(Xt=Math.max(Xt,tt.start*Vt),te=Math.min(te,(tt.start+tt.count)*Vt)),At!==null?(Xt=Math.max(Xt,0),te=Math.min(te,At.count)):vt!=null&&(Xt=Math.max(Xt,0),te=Math.min(te,vt.count));let ne=te-Xt;if(ne<0||ne===1/0)return;$t.setup(R,F,mt,O,At);let we,Yt=pt;if(At!==null&&(we=K.get(At),Yt=qt,Yt.setIndex(we)),R.isMesh)F.wireframe===!0?(St.setLineWidth(F.wireframeLinewidth*he()),Yt.setMode(P.LINES)):Yt.setMode(P.TRIANGLES);else if(R.isLine){let yt=F.linewidth;yt===void 0&&(yt=1),St.setLineWidth(yt*he()),R.isLineSegments?Yt.setMode(P.LINES):R.isLineLoop?Yt.setMode(P.LINE_LOOP):Yt.setMode(P.LINE_STRIP)}else R.isPoints?Yt.setMode(P.POINTS):R.isSprite&&Yt.setMode(P.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)Yt.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let yt=R._multiDrawStarts,dn=R._multiDrawCounts,Zt=R._multiDrawCount,Ze=At?K.get(At).bytesPerElement:1,li=Mt.get(F).currentProgram.getUniforms();for(let Ue=0;Ue<Zt;Ue++)li.setValue(P,"_gl_DrawID",Ue),Yt.render(yt[Ue]/Ze,dn[Ue])}else if(R.isInstancedMesh)Yt.renderInstances(Xt,ne,R.count);else if(O.isInstancedBufferGeometry){let yt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,dn=Math.min(O.instanceCount,yt);Yt.renderInstances(Xt,ne,dn)}else Yt.render(Xt,ne)};function jt(x,V,O){x.transparent===!0&&x.side===Cn&&x.forceSinglePass===!1?(x.side=Ve,x.needsUpdate=!0,ds(x,V,O),x.side=Fn,x.needsUpdate=!0,ds(x,V,O),x.side=Cn):ds(x,V,O)}this.compile=function(x,V,O=null){O===null&&(O=x),f=Wt.get(O),f.init(V),M.push(f),O.traverseVisible(function(R){R.isLight&&R.layers.test(V.layers)&&(f.pushLight(R),R.castShadow&&f.pushShadow(R))}),x!==O&&x.traverseVisible(function(R){R.isLight&&R.layers.test(V.layers)&&(f.pushLight(R),R.castShadow&&f.pushShadow(R))}),f.setupLights();let F=new Set;return x.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let tt=R.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){let mt=tt[ct];jt(mt,O,R),F.add(mt)}else jt(tt,O,R),F.add(tt)}),M.pop(),f=null,F},this.compileAsync=function(x,V,O=null){let F=this.compile(x,V,O);return new Promise(R=>{function tt(){if(F.forEach(function(ct){Mt.get(ct).currentProgram.isReady()&&F.delete(ct)}),F.size===0){R(x);return}setTimeout(tt,10)}Bt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Ye=null;function un(x){Ye&&Ye(x)}function nl(){zn.stop()}function il(){zn.start()}let zn=new zc;zn.setAnimationLoop(un),typeof self!="undefined"&&zn.setContext(self),this.setAnimationLoop=function(x){Ye=x,z.setAnimationLoop(x),x===null?zn.stop():zn.start()},z.addEventListener("sessionstart",nl),z.addEventListener("sessionend",il),this.render=function(x,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(V),V=z.getCamera()),x.isScene===!0&&x.onBeforeRender(y,x,V,U),f=Wt.get(x,M.length),f.init(V),M.push(f),wt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Z.setFromProjectionMatrix(wt),xt=this.localClippingEnabled,nt=$.init(this.clippingPlanes,xt),g=dt.get(x,S.length),g.init(),S.push(g),z.enabled===!0&&z.isPresenting===!0){let tt=y.xr.getDepthSensingMesh();tt!==null&&Sr(tt,V,-1/0,y.sortObjects)}Sr(x,V,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(rt,ut),Ht=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Ht&&bt.addToRenderList(g,x),this.info.render.frame++,nt===!0&&$.beginShadows();let O=f.state.shadowsArray;ft.render(O,x,V),nt===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=g.opaque,R=g.transmissive;if(f.setupLights(),V.isArrayCamera){let tt=V.cameras;if(R.length>0)for(let ct=0,mt=tt.length;ct<mt;ct++){let At=tt[ct];rl(F,R,x,At)}Ht&&bt.render(x);for(let ct=0,mt=tt.length;ct<mt;ct++){let At=tt[ct];sl(g,x,At,At.viewport)}}else R.length>0&&rl(F,R,x,V),Ht&&bt.render(x),sl(g,x,V);U!==null&&(I.updateMultisampleRenderTarget(U),I.updateRenderTargetMipmap(U)),x.isScene===!0&&x.onAfterRender(y,x,V),$t.resetDefaultState(),_=-1,C=null,M.pop(),M.length>0?(f=M[M.length-1],nt===!0&&$.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Sr(x,V,O,F){if(x.visible===!1)return;if(x.layers.test(V.layers)){if(x.isGroup)O=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(V);else if(x.isLight)f.pushLight(x),x.castShadow&&f.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Z.intersectsSprite(x)){F&&Ft.setFromMatrixPosition(x.matrixWorld).applyMatrix4(wt);let ct=Y.update(x),mt=x.material;mt.visible&&g.push(x,ct,mt,O,Ft.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Z.intersectsObject(x))){let ct=Y.update(x),mt=x.material;if(F&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ft.copy(x.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ft.copy(ct.boundingSphere.center)),Ft.applyMatrix4(x.matrixWorld).applyMatrix4(wt)),Array.isArray(mt)){let At=ct.groups;for(let Vt=0,Ut=At.length;Vt<Ut;Vt++){let vt=At[Vt],Xt=mt[vt.materialIndex];Xt&&Xt.visible&&g.push(x,ct,Xt,O,Ft.z,vt)}}else mt.visible&&g.push(x,ct,mt,O,Ft.z,null)}}let tt=x.children;for(let ct=0,mt=tt.length;ct<mt;ct++)Sr(tt[ct],V,O,F)}function sl(x,V,O,F){let R=x.opaque,tt=x.transmissive,ct=x.transparent;f.setupLightsView(O),nt===!0&&$.setGlobalState(y.clippingPlanes,O),F&&St.viewport(w.copy(F)),R.length>0&&us(R,V,O),tt.length>0&&us(tt,V,O),ct.length>0&&us(ct,V,O),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function rl(x,V,O,F){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[F.id]===void 0&&(f.state.transmissionRenderTarget[F.id]=new Sn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?ls:Mn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Gt.workingColorSpace}));let tt=f.state.transmissionRenderTarget[F.id],ct=F.viewport||w;tt.setSize(ct.z,ct.w);let mt=y.getRenderTarget();y.setRenderTarget(tt),y.getClearColor(W),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),Ht&&bt.render(O);let At=y.toneMapping;y.toneMapping=On;let Vt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),f.setupLightsView(F),nt===!0&&$.setGlobalState(y.clippingPlanes,F),us(x,O,F),I.updateMultisampleRenderTarget(tt),I.updateRenderTargetMipmap(tt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let vt=0,Xt=V.length;vt<Xt;vt++){let te=V[vt],ne=te.object,we=te.geometry,Yt=te.material,yt=te.group;if(Yt.side===Cn&&ne.layers.test(F.layers)){let dn=Yt.side;Yt.side=Ve,Yt.needsUpdate=!0,al(ne,O,F,we,Yt,yt),Yt.side=dn,Yt.needsUpdate=!0,Ut=!0}}Ut===!0&&(I.updateMultisampleRenderTarget(tt),I.updateRenderTargetMipmap(tt))}y.setRenderTarget(mt),y.setClearColor(W,J),Vt!==void 0&&(F.viewport=Vt),y.toneMapping=At}function us(x,V,O){let F=V.isScene===!0?V.overrideMaterial:null;for(let R=0,tt=x.length;R<tt;R++){let ct=x[R],mt=ct.object,At=ct.geometry,Vt=F===null?ct.material:F,Ut=ct.group;mt.layers.test(O.layers)&&al(mt,V,O,At,Vt,Ut)}}function al(x,V,O,F,R,tt){x.onBeforeRender(y,V,O,F,R,tt),x.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),R.onBeforeRender(y,V,O,F,x,tt),R.transparent===!0&&R.side===Cn&&R.forceSinglePass===!1?(R.side=Ve,R.needsUpdate=!0,y.renderBufferDirect(O,V,F,R,x,tt),R.side=Fn,R.needsUpdate=!0,y.renderBufferDirect(O,V,F,R,x,tt),R.side=Cn):y.renderBufferDirect(O,V,F,R,x,tt),x.onAfterRender(y,V,O,F,R,tt)}function ds(x,V,O){V.isScene!==!0&&(V=re);let F=Mt.get(x),R=f.state.lights,tt=f.state.shadowsArray,ct=R.state.version,mt=Ct.getParameters(x,R.state,tt,V,O),At=Ct.getProgramCacheKey(mt),Vt=F.programs;F.environment=x.isMeshStandardMaterial?V.environment:null,F.fog=V.fog,F.envMap=(x.isMeshStandardMaterial?N:A).get(x.envMap||F.environment),F.envMapRotation=F.environment!==null&&x.envMap===null?V.environmentRotation:x.envMapRotation,Vt===void 0&&(x.addEventListener("dispose",Pt),Vt=new Map,F.programs=Vt);let Ut=Vt.get(At);if(Ut!==void 0){if(F.currentProgram===Ut&&F.lightsStateVersion===ct)return ll(x,mt),Ut}else mt.uniforms=Ct.getUniforms(x),x.onBeforeCompile(mt,y),Ut=Ct.acquireProgram(mt,At),Vt.set(At,Ut),F.uniforms=mt.uniforms;let vt=F.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(vt.clippingPlanes=$.uniform),ll(x,mt),F.needsLights=hh(x),F.lightsStateVersion=ct,F.needsLights&&(vt.ambientLightColor.value=R.state.ambient,vt.lightProbe.value=R.state.probe,vt.directionalLights.value=R.state.directional,vt.directionalLightShadows.value=R.state.directionalShadow,vt.spotLights.value=R.state.spot,vt.spotLightShadows.value=R.state.spotShadow,vt.rectAreaLights.value=R.state.rectArea,vt.ltc_1.value=R.state.rectAreaLTC1,vt.ltc_2.value=R.state.rectAreaLTC2,vt.pointLights.value=R.state.point,vt.pointLightShadows.value=R.state.pointShadow,vt.hemisphereLights.value=R.state.hemi,vt.directionalShadowMap.value=R.state.directionalShadowMap,vt.directionalShadowMatrix.value=R.state.directionalShadowMatrix,vt.spotShadowMap.value=R.state.spotShadowMap,vt.spotLightMatrix.value=R.state.spotLightMatrix,vt.spotLightMap.value=R.state.spotLightMap,vt.pointShadowMap.value=R.state.pointShadowMap,vt.pointShadowMatrix.value=R.state.pointShadowMatrix),F.currentProgram=Ut,F.uniformsList=null,Ut}function ol(x){if(x.uniformsList===null){let V=x.currentProgram.getUniforms();x.uniformsList=wi.seqWithValue(V.seq,x.uniforms)}return x.uniformsList}function ll(x,V){let O=Mt.get(x);O.outputColorSpace=V.outputColorSpace,O.batching=V.batching,O.batchingColor=V.batchingColor,O.instancing=V.instancing,O.instancingColor=V.instancingColor,O.instancingMorph=V.instancingMorph,O.skinning=V.skinning,O.morphTargets=V.morphTargets,O.morphNormals=V.morphNormals,O.morphColors=V.morphColors,O.morphTargetsCount=V.morphTargetsCount,O.numClippingPlanes=V.numClippingPlanes,O.numIntersection=V.numClipIntersection,O.vertexAlphas=V.vertexAlphas,O.vertexTangents=V.vertexTangents,O.toneMapping=V.toneMapping}function lh(x,V,O,F,R){V.isScene!==!0&&(V=re),I.resetTextureUnits();let tt=V.fog,ct=F.isMeshStandardMaterial?V.environment:null,mt=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Oi,At=(F.isMeshStandardMaterial?N:A).get(F.envMap||ct),Vt=F.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ut=!!O.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),vt=!!O.morphAttributes.position,Xt=!!O.morphAttributes.normal,te=!!O.morphAttributes.color,ne=On;F.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ne=y.toneMapping);let we=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Yt=we!==void 0?we.length:0,yt=Mt.get(F),dn=f.state.lights;if(nt===!0&&(xt===!0||x!==C)){let Be=x===C&&F.id===_;$.setState(F,x,Be)}let Zt=!1;F.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==dn.state.version||yt.outputColorSpace!==mt||R.isBatchedMesh&&yt.batching===!1||!R.isBatchedMesh&&yt.batching===!0||R.isBatchedMesh&&yt.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&yt.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&yt.instancing===!1||!R.isInstancedMesh&&yt.instancing===!0||R.isSkinnedMesh&&yt.skinning===!1||!R.isSkinnedMesh&&yt.skinning===!0||R.isInstancedMesh&&yt.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&yt.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&yt.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&yt.instancingMorph===!1&&R.morphTexture!==null||yt.envMap!==At||F.fog===!0&&yt.fog!==tt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==$.numPlanes||yt.numIntersection!==$.numIntersection)||yt.vertexAlphas!==Vt||yt.vertexTangents!==Ut||yt.morphTargets!==vt||yt.morphNormals!==Xt||yt.morphColors!==te||yt.toneMapping!==ne||yt.morphTargetsCount!==Yt)&&(Zt=!0):(Zt=!0,yt.__version=F.version);let Ze=yt.currentProgram;Zt===!0&&(Ze=ds(F,V,R));let li=!1,Ue=!1,qi=!1,ie=Ze.getUniforms(),en=yt.uniforms;if(St.useProgram(Ze.program)&&(li=!0,Ue=!0,qi=!0),F.id!==_&&(_=F.id,Ue=!0),li||C!==x){St.buffers.depth.getReversed()?(at.copy(x.projectionMatrix),ru(at),au(at),ie.setValue(P,"projectionMatrix",at)):ie.setValue(P,"projectionMatrix",x.projectionMatrix),ie.setValue(P,"viewMatrix",x.matrixWorldInverse);let bn=ie.map.cameraPosition;bn!==void 0&&bn.setValue(P,Rt.setFromMatrixPosition(x.matrixWorld)),kt.logarithmicDepthBuffer&&ie.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ie.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),C!==x&&(C=x,Ue=!0,qi=!0)}if(R.isSkinnedMesh){ie.setOptional(P,R,"bindMatrix"),ie.setOptional(P,R,"bindMatrixInverse");let Be=R.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ie.setValue(P,"boneTexture",Be.boneTexture,I))}R.isBatchedMesh&&(ie.setOptional(P,R,"batchingTexture"),ie.setValue(P,"batchingTexture",R._matricesTexture,I),ie.setOptional(P,R,"batchingIdTexture"),ie.setValue(P,"batchingIdTexture",R._indirectTexture,I),ie.setOptional(P,R,"batchingColorTexture"),R._colorsTexture!==null&&ie.setValue(P,"batchingColorTexture",R._colorsTexture,I));let zi=O.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Tt.update(R,O,Ze),(Ue||yt.receiveShadow!==R.receiveShadow)&&(yt.receiveShadow=R.receiveShadow,ie.setValue(P,"receiveShadow",R.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(en.envMap.value=At,en.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&V.environment!==null&&(en.envMapIntensity.value=V.environmentIntensity),Ue&&(ie.setValue(P,"toneMappingExposure",y.toneMappingExposure),yt.needsLights&&ch(en,qi),tt&&F.fog===!0&&ot.refreshFogUniforms(en,tt),ot.refreshMaterialUniforms(en,F,H,et,f.state.transmissionRenderTarget[x.id]),wi.upload(P,ol(yt),en,I)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(wi.upload(P,ol(yt),en,I),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ie.setValue(P,"center",R.center),ie.setValue(P,"modelViewMatrix",R.modelViewMatrix),ie.setValue(P,"normalMatrix",R.normalMatrix),ie.setValue(P,"modelMatrix",R.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let Be=F.uniformsGroups;for(let bn=0,En=Be.length;bn<En;bn++){let cl=Be[bn];T.update(cl,Ze),T.bind(cl,Ze)}}return Ze}function ch(x,V){x.ambientLightColor.needsUpdate=V,x.lightProbe.needsUpdate=V,x.directionalLights.needsUpdate=V,x.directionalLightShadows.needsUpdate=V,x.pointLights.needsUpdate=V,x.pointLightShadows.needsUpdate=V,x.spotLights.needsUpdate=V,x.spotLightShadows.needsUpdate=V,x.rectAreaLights.needsUpdate=V,x.hemisphereLights.needsUpdate=V}function hh(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(x,V,O){Mt.get(x.texture).__webglTexture=V,Mt.get(x.depthTexture).__webglTexture=O;let F=Mt.get(x);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=O===void 0,F.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,V){let O=Mt.get(x);O.__webglFramebuffer=V,O.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(x,V=0,O=0){U=x,b=V,E=O;let F=!0,R=null,tt=!1,ct=!1;if(x){let At=Mt.get(x);if(At.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(P.FRAMEBUFFER,null),F=!1;else if(At.__webglFramebuffer===void 0)I.setupRenderTarget(x);else if(At.__hasExternalTextures)I.rebindTextures(x,Mt.get(x.texture).__webglTexture,Mt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let vt=x.depthTexture;if(At.__boundDepthTexture!==vt){if(vt!==null&&Mt.has(vt)&&(x.width!==vt.image.width||x.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(x)}}let Vt=x.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(ct=!0);let Ut=Mt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ut[V])?R=Ut[V][O]:R=Ut[V],tt=!0):x.samples>0&&I.useMultisampledRTT(x)===!1?R=Mt.get(x).__webglMultisampledFramebuffer:Array.isArray(Ut)?R=Ut[O]:R=Ut,w.copy(x.viewport),k.copy(x.scissor),B=x.scissorTest}else w.copy(It).multiplyScalar(H).floor(),k.copy(Ot).multiplyScalar(H).floor(),B=Qt;if(St.bindFramebuffer(P.FRAMEBUFFER,R)&&F&&St.drawBuffers(x,R),St.viewport(w),St.scissor(k),St.setScissorTest(B),tt){let At=Mt.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,O)}else if(ct){let At=Mt.get(x.texture),Vt=V||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,At.__webglTexture,O||0,Vt)}_=-1},this.readRenderTargetPixels=function(x,V,O,F,R,tt,ct){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Mt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(mt=mt[ct]),mt){St.bindFramebuffer(P.FRAMEBUFFER,mt);try{let At=x.texture,Vt=At.format,Ut=At.type;if(!kt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=x.width-F&&O>=0&&O<=x.height-R&&P.readPixels(V,O,F,R,Dt.convert(Vt),Dt.convert(Ut),tt)}finally{let At=U!==null?Mt.get(U).__webglFramebuffer:null;St.bindFramebuffer(P.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(x,V,O,F,R,tt,ct){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Mt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(mt=mt[ct]),mt){let At=x.texture,Vt=At.format,Ut=At.type;if(!kt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=x.width-F&&O>=0&&O<=x.height-R){St.bindFramebuffer(P.FRAMEBUFFER,mt);let vt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,vt),P.bufferData(P.PIXEL_PACK_BUFFER,tt.byteLength,P.STREAM_READ),P.readPixels(V,O,F,R,Dt.convert(Vt),Dt.convert(Ut),0);let Xt=U!==null?Mt.get(U).__webglFramebuffer:null;St.bindFramebuffer(P.FRAMEBUFFER,Xt);let te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await su(P,te,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,vt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,tt),P.deleteBuffer(vt),P.deleteSync(te),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,V=null,O=0){x.isTexture!==!0&&(Ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,x=arguments[1]);let F=Math.pow(2,-O),R=Math.floor(x.image.width*F),tt=Math.floor(x.image.height*F),ct=V!==null?V.x:0,mt=V!==null?V.y:0;I.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,O,0,0,ct,mt,R,tt),St.unbindTexture()},this.copyTextureToTexture=function(x,V,O=null,F=null,R=0){x.isTexture!==!0&&(Ji("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,x=arguments[1],V=arguments[2],R=arguments[3]||0,O=null);let tt,ct,mt,At,Vt,Ut,vt,Xt,te,ne=x.isCompressedTexture?x.mipmaps[R]:x.image;O!==null?(tt=O.max.x-O.min.x,ct=O.max.y-O.min.y,mt=O.isBox3?O.max.z-O.min.z:1,At=O.min.x,Vt=O.min.y,Ut=O.isBox3?O.min.z:0):(tt=ne.width,ct=ne.height,mt=ne.depth||1,At=0,Vt=0,Ut=0),F!==null?(vt=F.x,Xt=F.y,te=F.z):(vt=0,Xt=0,te=0);let we=Dt.convert(V.format),Yt=Dt.convert(V.type),yt;V.isData3DTexture?(I.setTexture3D(V,0),yt=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),yt=P.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),yt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let dn=P.getParameter(P.UNPACK_ROW_LENGTH),Zt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ze=P.getParameter(P.UNPACK_SKIP_PIXELS),li=P.getParameter(P.UNPACK_SKIP_ROWS),Ue=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ne.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ne.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,At),P.pixelStorei(P.UNPACK_SKIP_ROWS,Vt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ut);let qi=x.isDataArrayTexture||x.isData3DTexture,ie=V.isDataArrayTexture||V.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let en=Mt.get(x),zi=Mt.get(V),Be=Mt.get(en.__renderTarget),bn=Mt.get(zi.__renderTarget);St.bindFramebuffer(P.READ_FRAMEBUFFER,Be.__webglFramebuffer),St.bindFramebuffer(P.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let En=0;En<mt;En++)qi&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(x).__webglTexture,R,Ut+En),x.isDepthTexture?(ie&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(V).__webglTexture,R,te+En),P.blitFramebuffer(At,Vt,tt,ct,vt,Xt,tt,ct,P.DEPTH_BUFFER_BIT,P.NEAREST)):ie?P.copyTexSubImage3D(yt,R,vt,Xt,te+En,At,Vt,tt,ct):P.copyTexSubImage2D(yt,R,vt,Xt,te+En,At,Vt,tt,ct);St.bindFramebuffer(P.READ_FRAMEBUFFER,null),St.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ie?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(yt,R,vt,Xt,te,tt,ct,mt,we,Yt,ne.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(yt,R,vt,Xt,te,tt,ct,mt,we,ne.data):P.texSubImage3D(yt,R,vt,Xt,te,tt,ct,mt,we,Yt,ne):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,R,vt,Xt,tt,ct,we,Yt,ne.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,R,vt,Xt,ne.width,ne.height,we,ne.data):P.texSubImage2D(P.TEXTURE_2D,R,vt,Xt,tt,ct,we,Yt,ne);P.pixelStorei(P.UNPACK_ROW_LENGTH,dn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Zt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,li),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ue),R===0&&V.generateMipmaps&&P.generateMipmap(yt),St.unbindTexture()},this.copyTextureToTexture3D=function(x,V,O=null,F=null,R=0){return x.isTexture!==!0&&(Ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,F=arguments[1]||null,x=arguments[2],V=arguments[3],R=arguments[4]||0),Ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,V,O,F,R)},this.initRenderTarget=function(x){Mt.get(x).__webglFramebuffer===void 0&&I.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?I.setTextureCube(x,0):x.isData3DTexture?I.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?I.setTexture2DArray(x,0):I.setTexture2D(x,0),St.unbindTexture()},this.resetState=function(){b=0,E=0,U=null,St.reset(),$t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Gt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Gt._getUnpackColorSpace()}};var ir=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ge=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,l=new le;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},as=class extends Ge{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mo=class extends as{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Go(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ns=new L,oa=new Go,la=new Go,ca=new Go,Ao=class extends Ge{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ns.subVectors(s[0],s[1]).add(s[0]),c=Ns);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ns.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ns),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),oa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),la.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),ca.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),la.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ca.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(oa.calc(l),la.calc(l),ca.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function em(i,t){let e=1-i;return e*e*t}function nm(i,t){return 2*(1-i)*i*t}function im(i,t){return i*i*t}function ts(i,t,e,n){return em(i,t)+nm(i,e)+im(i,n)}function sm(i,t){let e=1-i;return e*e*e*t}function rm(i,t){let e=1-i;return 3*e*e*i*t}function am(i,t){return 3*(1-i)*i*i*t}function om(i,t){return i*i*i*t}function es(i,t,e,n,s){return sm(i,t)+rm(i,e)+am(i,n)+om(i,s)}var sr=class extends Ge{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(es(t,s.x,r.x,a.x,o.x),es(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends Ge{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(es(t,s.x,r.x,a.x,o.x),es(t,s.y,r.y,a.y,o.y),es(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rr=class extends Ge{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Ge{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ar=class extends Ge{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ts(t,s.x,r.x,a.x),ts(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Ge{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ts(t,s.x,r.x,a.x),ts(t,s.y,r.y,a.y),ts(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends Ge{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Cc(o,l.x,c.x,h.x,u.x),Cc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:Ao,CubicBezierCurve:sr,CubicBezierCurve3:vo,EllipseCurve:as,LineCurve:rr,LineCurve3:xo,QuadraticBezierCurve:ar,QuadraticBezierCurve3:Co,SplineCurve:or}),yo=class extends Ge{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yc[s.type]().fromJSON(s))}return this}},_o=class extends yo{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new rr(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ar(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new sr(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new or(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new as(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Io=class i extends ln{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new gt,p=new L,m=new L,v=new L,g=0,f=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,p.x=f*1,p.y=-g,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let S=0;S<=e;S++){let M=n+S*h*s,y=Math.sin(M),D=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*D,a.push(u.x,u.y,u.z),d.x=S/e,d.y=b/(t.length-1),o.push(d.x,d.y);let E=l[3*b+0]*y,U=l[3*b+1],_=l[3*b+0]*D;c.push(E,U,_)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){let y=M+S*t.length,D=y,b=y+t.length,E=y+t.length+1,U=y+1;r.push(D,b,U),r.push(E,U,b)}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("uv",new me(o,2)),this.setAttribute("normal",new me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},lr=class i extends Io{constructor(t=1,e=1,n=4,s=8){let r=new _o;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var Mo=class i extends ln{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,v=[],g=n/2,f=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(p,2));function S(){let y=new L,D=new L,b=0,E=(e-t)/n;for(let U=0;U<=r;U++){let _=[],C=U/r,w=C*(e-t)+t;for(let k=0;k<=s;k++){let B=k/s,W=B*l+o,J=Math.sin(W),G=Math.cos(W);D.x=w*J,D.y=-C*n+g,D.z=w*G,u.push(D.x,D.y,D.z),y.set(J,E,G).normalize(),d.push(y.x,y.y,y.z),p.push(B,1-C),_.push(m++)}v.push(_)}for(let U=0;U<s;U++)for(let _=0;_<r;_++){let C=v[_][U],w=v[_+1][U],k=v[_+1][U+1],B=v[_][U+1];(t>0||_!==0)&&(h.push(C,w,B),b+=3),(e>0||_!==r-1)&&(h.push(w,k,B),b+=3)}c.addGroup(f,b,0),f+=b}function M(y){let D=m,b=new gt,E=new L,U=0,_=y===!0?t:e,C=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*C,0),d.push(0,C,0),p.push(.5,.5),m++;let w=m;for(let k=0;k<=s;k++){let W=k/s*l+o,J=Math.cos(W),G=Math.sin(W);E.x=_*G,E.y=g*C,E.z=_*J,u.push(E.x,E.y,E.z),d.push(0,C,0),b.x=J*.5+.5,b.y=G*.5*C+.5,p.push(b.x,b.y),m++}for(let k=0;k<s;k++){let B=D+k,W=w+k;y===!0?h.push(W,W+1,B):h.push(W+1,W,B),U+=3}c.addGroup(f,U,y===!0?1:2),f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cr=class i extends Mo{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var hr=class i extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,p=[],m=[],v=[],g=[];for(let f=0;f<=n;f++){let S=[],M=f/n,y=0;f===0&&a===0?y=.5/e:f===n&&l===Math.PI&&(y=-.5/e);for(let D=0;D<=e;D++){let b=D/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+M*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(b+y,1-M),S.push(c++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let M=h[f][S+1],y=h[f][S],D=h[f+1][S],b=h[f+1][S+1];(f!==0||a>0)&&p.push(M,y,b),(f!==n-1||l<Math.PI)&&p.push(y,D,b)}this.setIndex(p),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ur=class extends si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Os(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},So=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sl:r=t,o=2*e-n;break;case bl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sl:a=t,l=2*n-e;break;case bl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,f=-d*g+2*d*v-d*m,S=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,M=(-1-p)*g+(1.5+p)*v+.5*m,y=p*g-p*v;for(let D=0;D!==o;++D)r[D]=f*a[h+D]+S*a[c+D]+M*a[l+D]+y*a[u+D];return r}},bo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Eo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new So(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Pr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Pr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&lm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=ja;var ai=class extends tn{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Hs;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends tn{};wo.prototype.ValueTypeName="color";var To=class extends tn{};To.prototype.ValueTypeName="number";var Vo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends tn{InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends tn{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Hs;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends tn{};Ro.prototype.ValueTypeName="vector";var Po=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},cm=new Po,Uo=class{constructor(t){this.manager=t!==void 0?t:cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},pr=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ha=new le,_c=new L,Ic=new L,Lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;_c.setFromMatrixPosition(t.matrixWorld),e.position.copy(_c),Ic.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ic),e.updateMatrixWorld(),ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Do=class extends Lo{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new Do}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xo="\\[\\]\\.:\\/",hm=new RegExp("["+Xo+"]","g"),Yo="[^"+Xo+"]",um="[^"+Xo.replace("\\.","")+"]",dm=/((?:WC+[\/:])*)/.source.replace("WC",Yo),fm=/(WCOD+)?/.source.replace("WCOD",um),pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yo),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yo),mm=new RegExp("^"+dm+fm+pm+gm+"$"),Am=["material","materials","bones","map"],No=class{constructor(t,e,n){let s=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(t){let e=mm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=No;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ym=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oo}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oo);var xr=256,vr=null,qn=new Map,Re=(i,t={})=>new ur({color:i,roughness:.5,metalness:.04,...t}),xm=new hr(1,28,18),pe=(i,t,e,n,s,r,a)=>{let o=new Se(xm,a);return o.position.set(i,t,e),o.scale.set(n,s,r),o},Zo=(i,t,e)=>new Se(new lr(i,Math.max(.01,t-2*i),6,12),e);function Cm(){if(vr)return vr;let i=document.createElement("canvas");i.width=i.height=xr;let t=new nr({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setClearColor(0,0),t.setSize(xr,xr,!1);let e=new ir;e.add(new pr(16767168,6961754,1.4));let n=new os(16773344,2.3);n.position.set(-3,5,6),e.add(n);let s=new os(16751210,1);s.position.set(4,2,-3),e.add(s);let r=new Di(-2.2,2.2,4,-.4,.1,40);return r.position.set(0,2.6,10),r.lookAt(0,1.8,0),vr={cv:i,r:t,scene:e,cam:r},vr}function Yc(i){let{cv:t,r:e,scene:n,cam:s}=Cm();n.add(i),e.render(n,s),n.remove(i);let r=document.createElement("canvas");return r.width=r.height=xr,r.getContext("2d").drawImage(t,0,0),r}function Zc(i,t){let e="a"+i+t;if(qn.has(e))return qn.get(e);let n=new Oe,s=Re(i,{roughness:.4}),r=Re("#f4f6fc"),a=Math.sin(t*Math.PI/3);n.add(pe(0,1.6,0,.7,.8,.5,s)),n.add(pe(-0,1.7,-.5,.45,.6,.25,Re("#c8ccdc",{metalness:.4})));for(let l of[-1,1]){let c=new Oe;c.position.set(l*.3,.95,0),c.rotation.x=a*l*.7;let h=Zo(.22,.95,r);h.position.y=-.4,c.add(h),c.add(pe(0,-.95,.12,.26,.15,.36,Re("#4a4a62"))),n.add(c);let u=new Oe;u.position.set(l*.78,2,0),u.rotation.z=l*.25,u.rotation.x=-a*l*.6;let d=Zo(.17,.9,r);d.position.y=-.4,u.add(d),u.add(pe(0,-.9,0,.2,.2,.2,Re("#ffc83a"))),n.add(u)}let o=new Oe;return o.position.set(0,2.85,0),n.add(o),o.add(pe(0,0,0,.8,.78,.76,r)),o.add(pe(0,0,.3,.62,.5,.5,Re("#5ab0ff",{roughness:.05,metalness:.3}))),o.add(pe(-.2,.15,.7,.14,.09,.05,new ri({color:"#fff"}))),o.add(pe(0,.88,0,.08,.3,.08,Re("#e8402a"))),o.add(pe(0,1.2,0,.14,.14,.14,Re("#ff5a3a",{emissive:"#ff3a1a",emissiveIntensity:.8}))),n.rotation.y=.35,qn.set(e,Yc(n)),qn.get(e)}function Kc(i,t){let e="g"+i+t;if(qn.has(e))return qn.get(e);let n=new Oe,s=Re("#f6efe4",{roughness:.9}),r=Re("#8a6a50");n.add(pe(0,1.3,0,1.35,.8,.7,s));for(let[o,l]of[[-.8,.3],[-.8,-.3],[.8,.3],[.8,-.3]]){let c=Zo(.11,.9,r);c.position.set(o,.5,l),c.rotation.z=Math.sin(t+o)*.2,n.add(c)}let a=new Oe;a.position.set(1.4,1.9,0),a.rotation.z=i==="eat"?-.9:0,n.add(a),a.add(pe(0,0,0,.6,.55,.5,s)),a.add(pe(.5,-.1,0,.32,.26,.3,Re("#f0c8c0"))),a.add(pe(.78,-.08,0,.1,.08,.1,Re("#e8908a")));for(let o of[-1,1]){a.add(pe(.25,.1,o*.38,.1,.12,.06,Re("#222"))),a.add(pe(.2,.1,o*.4,.04,.05,.03,new ri({color:"#fff"})));let l=new Se(new cr(.14,.7,10),r);l.position.set(-.1,.65,o*.28),l.rotation.z=.4,a.add(l);let c=pe(-.3,.1,o*.55,.4,.12,.2,s);a.add(c)}return a.add(pe(.3,-.5,0,.1,.25,.1,s)),n.add(pe(-1.45,1.55,0,.3,.1,.1,s)),i==="milk"&&n.add(pe(0,1,0,.45,.3,.75,Re("#bfe8ff"))),n.rotation.y=-.35,qn.set(e,Yc(n)),qn.get(e)}var ym={title:["\u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0645\u0631\u064A\u062E","Mars Farm"],play:["\u064A\u0644\u0627 \u0646\u0628\u062F\u0623","Start"],cont:["\u0643\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628","Continue"],newgame:["\u0627\u0628\u062F\u0623 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644","New game"],sure:["\u0645\u062A\u0623\u0643\u062F\u061F \u062F\u0648\u0633 \u062A\u0627\u0646\u064A","Sure? Tap again"],exit:["\u062E\u0631\u0648\u062C","Exit"],menu:["\u0627\u0644\u0642\u0627\u0626\u0645\u0629","Menu"],close:["\u062A\u0645\u0627\u0645","OK"],back:["\u0631\u062C\u0648\u0639","Back"],how:["\u0627\u0632\u0631\u0639 \u0648\u062D\u0635\u0651\u062F\u060C \u0627\u0639\u0645\u0644 \u0639\u064A\u0634 \u0648\u062C\u0628\u0646\u0629 \u0648\u0639\u0635\u064A\u0631\u060C \u0627\u0628\u0639\u062A \u0637\u0644\u0628\u0627\u062A \u0628\u0627\u0644\u062F\u0631\u0648\u0646\u060C \u0648\u0627\u0628\u0646\u064A \u0645\u0633\u062A\u0639\u0645\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0631\u064A\u062E!","Plant and harvest, bake bread, make cheese and juice, send drone orders and build a colony on Mars!"],how2:["\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u062D\u0627\u062C\u0629 \u0639\u0634\u0627\u0646 \u062A\u0634\u062A\u063A\u0644 \u0628\u064A\u0647\u0627. \u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0639\u0634\u0627\u0646 \u062A\u062A\u062D\u0631\u0643.","Tap things to work with them. Drag the screen to look around."],sound:["\u{1F50A} \u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A","\u{1F50A} Tap here for sound"],wheat:["\u0642\u0645\u062D","Wheat"],carrot:["\u062C\u0632\u0631","Carrots"],corn:["\u062F\u0631\u0647","Corn"],milk:["\u0644\u0628\u0646","Milk"],bread:["\u0639\u064A\u0634","Bread"],cheese:["\u062C\u0628\u0646\u0629","Cheese"],juice:["\u0639\u0635\u064A\u0631","Juice"],field:["\u062D\u0642\u0644","Field"],pen:["\u062D\u0638\u064A\u0631\u0629","Goat pen"],home:["\u0628\u064A\u062A","Home"],bakery:["\u0645\u062E\u0628\u0632","Bakery"],dairy:["\u0645\u0635\u0646\u0639 \u0627\u0644\u062C\u0628\u0646\u0629","Dairy"],juicer:["\u0645\u0639\u0635\u0631\u0629","Juicer"],spaceport:["\u0645\u062D\u0637\u0629 \u0627\u0644\u0641\u0636\u0627\u0621","Spaceport"],goat:["\u0645\u0639\u0632\u0629","Goat"],hq:["\u0627\u0644\u0645\u0631\u0643\u0632","HQ"],harvestAll:["\u062D\u0635\u0627\u062F","Harvest"],plantAll:["\u0632\u0631\u0639","Plant"],build:["\u0628\u0646\u0627\u0621","Build"],orders:["\u0637\u0644\u0628\u0627\u062A","Orders"],tasks:["\u0645\u0647\u0627\u0645","Tasks"],level:["\u0645\u0633\u062A\u0648\u0649","Level"],colonists:["\u0645\u0633\u062A\u0639\u0645\u0631\u064A\u0646","Colonists"],coins:["\u0641\u0644\u0648\u0633","Coins"],buildTitle:["\u0625\u064A\u0647 \u062A\u0628\u0646\u064A\u061F","What to build?"],ordersTitle:["\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062F\u0631\u0648\u0646","Drone orders"],tasksTitle:["\u0645\u0647\u0627\u0645 \u0627\u0644\u0645\u0633\u062A\u0648\u0649","Level tasks"],send:["\u0627\u0628\u0639\u062A \u0627\u0644\u062F\u0631\u0648\u0646 \u{1F681}","Send drone \u{1F681}"],need:["\u0646\u0627\u0642\u0635 \u062D\u0627\u062C\u0627\u062A","Missing items"],reward:["\u0627\u0644\u0645\u0643\u0627\u0641\u0623\u0629","Reward"],owned:["\u0639\u0646\u062F\u0643","Owned"],lockedLevel:["\u0645\u0633\u062A\u0648\u0649","Level"],placeHint:["\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0645\u0643\u0627\u0646 \u0641\u0627\u0636\u064A \u0639\u0634\u0627\u0646 \u062A\u0628\u0646\u064A","Tap an empty spot to build"],done:["\u062E\u0644\u0627\u0635","Done"],cancel:["\u0625\u0644\u063A\u0627\u0621","Cancel"],openRegion:["\u0627\u0641\u062A\u062D \u0645\u0646\u0637\u0642\u0629 \u062C\u062F\u064A\u062F\u0629","Open a new area"],open:["\u0627\u0641\u062A\u062D","Open"],regionAt:["\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0628\u062A\u062A\u0641\u062A\u062D \u0641\u064A \u0645\u0633\u062A\u0648\u0649","This area opens at level"],needCoins:["\u0645\u062D\u062A\u0627\u062C \u0641\u0644\u0648\u0633 \u0623\u0643\u062A\u0631","Not enough coins"],needSpot:["\u0627\u0644\u0645\u0643\u0627\u0646 \u0645\u0634 \u0645\u0646\u0627\u0633\u0628","Not a good spot"],needLevel:["\u0644\u0633\u0647 \u0628\u062F\u0631\u064A\u060C \u0645\u062D\u062A\u0627\u062C \u0645\u0633\u062A\u0648\u0649","Not yet, needs level"],needPen:["\u0627\u0628\u0646\u064A \u062D\u0638\u064A\u0631\u0629 \u0627\u0644\u0623\u0648\u0644","Build a goat pen first"],maxed:["\u0648\u0635\u0644\u062A \u0644\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649","You have the maximum"],noFood:["\u0627\u0644\u0645\u0627\u0639\u0632 \u0639\u0627\u064A\u0632\u0629 \u0642\u0645\u062D! \u{1F33E}","The goats need wheat! \u{1F33E}"],goatsBusy:["\u0627\u0644\u0645\u0627\u0639\u0632 \u0628\u062A\u0627\u0643\u0644\u060C \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629","Goats are eating, wait a bit"],needItem:["\u0645\u062D\u062A\u0627\u062C","Needs"],growing:["\u0644\u0633\u0647 \u0628\u064A\u0643\u0628\u0631...","Still growing..."],pickCrop:["\u0627\u062E\u062A\u0627\u0631 \u0645\u062D\u0635\u0648\u0644 \u0645\u0646 \u062A\u062D\u062A","Pick a crop below"],lockedCrop:["\u0628\u064A\u062A\u0641\u062A\u062D \u0641\u064A \u0645\u0633\u062A\u0648\u0649","Opens at level"],nothing:["\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u062A\u062A\u062D\u0635\u062F","Nothing to harvest"],nofields:["\u0645\u0641\u064A\u0634 \u062D\u0642\u0648\u0644 \u0641\u0627\u0636\u064A\u0629","No empty fields"],levelDone:["\u062E\u0644\u0651\u0635\u062A \u0627\u0644\u0645\u0633\u062A\u0648\u0649","Level complete"],newIn:["\u062C\u062F\u064A\u062F \u0641\u064A \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062C\u0627\u064A","New in the next level"],bonus:["\u0647\u062F\u064A\u0629","Bonus"],nextLevel:["\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062C\u0627\u064A","Next level"],allDone:["\u0643\u0644 \u0627\u0644\u0645\u0647\u0627\u0645 \u062E\u0644\u0635\u062A! \u{1F389}","All tasks done! \u{1F389}"],shuttleBtn:["\u{1F680} \u0627\u0633\u062A\u0642\u0628\u0644 \u0627\u0644\u0645\u0631\u0643\u0628\u0629 \u0627\u0644\u0623\u0648\u0644\u0649","\u{1F680} Welcome the first shuttle"],finalTitle:["\u0627\u0644\u0645\u0633\u062A\u0639\u0645\u0631\u0629 \u062C\u0627\u0647\u0632\u0629!","The colony is ready!"],finalText:["\u0645\u062D\u0637\u0629 \u0627\u0644\u0641\u0636\u0627\u0621 \u062E\u0644\u0635\u062A \u0648\u0627\u0644\u0645\u0631\u0643\u0628\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0639\u0644\u0649 \u0648\u0634\u0643 \u062A\u0648\u0635\u0644.","The spaceport is built and the first shuttle is about to land."],welcome:["\u0648\u0635\u0644\u062A \u0623\u0648\u0644 \u0645\u0631\u0643\u0628\u0629! \u{1F680}","The first shuttle has landed! \u{1F680}"],welcomeText:["\u0645\u0633\u062A\u0639\u0645\u0631\u0629 \u0627\u0644\u0645\u0631\u064A\u062E \u0628\u0642\u062A \u0628\u064A\u062A \u0644\u0646\u0627\u0633 \u0643\u062A\u064A\u0631 \u0628\u0641\u0636\u0644\u0643.","Thanks to you, the Mars colony is now a home for many people."],keep:["\u0643\u0645\u0651\u0644 \u0627\u0644\u0639\u0628","Keep playing"],hqTip:["\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0645\u0631\u0643\u0632 \u0639\u0634\u0627\u0646 \u062A\u0628\u0639\u062A \u0627\u0644\u0637\u0644\u0628\u0627\u062A","Tap the HQ to send orders"],tutPlant:["\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u062D\u0642\u0644 \u0641\u0627\u0636\u064A \u0639\u0634\u0627\u0646 \u062A\u0632\u0631\u0639 \u0642\u0645\u062D \u{1F33E}","Tap an empty field to plant wheat \u{1F33E}"],tutRipe:["\u0627\u0644\u0645\u062D\u0635\u0648\u0644 \u062C\u0627\u0647\u0632! \u0627\u0636\u063A\u0637 \u0639\u0644\u064A\u0647 \u0639\u0634\u0627\u0646 \u062A\u062D\u0635\u062F\u0647","The crop is ripe! Tap it to harvest"],tutOrder:["\u0639\u0646\u062F\u0643 \u0637\u0644\u0628 \u062C\u0627\u0647\u0632! \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0645\u0631\u0643\u0632 \u{1F4E6}","An order is ready! Tap the HQ \u{1F4E6}"],tutGoat:["\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u062D\u0638\u064A\u0631\u0629 \u0639\u0634\u0627\u0646 \u062A\u0623\u0643\u0644 \u0627\u0644\u0645\u0627\u0639\u0632","Tap the pen to feed the goats"],full:["\u0643\u0627\u0645\u0644","Full"],free:["\u0628\u0628\u0644\u0627\u0634","Free"],homeInfo:["\u0645\u0633\u062A\u0639\u0645\u0631\u064A\u0646","colonists"],win_m:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0648\u0631!","Well done!"],win_f:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0631\u0629!","Well done!"],recenter:["\u0648\u0633\u0651\u0637 \u0627\u0644\u0634\u0627\u0634\u0629","Center view"]},q=hl(ym),jc=[["\u0623\u0648\u0644 \u062D\u0642\u0644","First field"],["\u062C\u0632\u0631 \u0648\u0628\u064A\u0648\u062A","Carrots and homes"],["\u0627\u0644\u0645\u062E\u0628\u0632","The bakery"],["\u062F\u0631\u0647 \u0648\u062C\u064A\u0631\u0627\u0646","Corn and neighbours"],["\u0627\u0644\u062C\u0628\u0646\u0629","Cheese"],["\u0627\u0644\u0639\u0635\u064A\u0631","Juice"],["\u062A\u062C\u0627\u0631\u0629 \u0627\u0644\u062F\u0631\u0648\u0646","Drone trade"],["\u0645\u0632\u0631\u0639\u0629 \u0623\u0643\u0628\u0631","A bigger farm"],["\u0645\u062F\u064A\u0646\u0629 \u0635\u063A\u064A\u0631\u0629","A small town"],["\u0643\u0644 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A","All the products"],["\u0643\u0644 \u0627\u0644\u0623\u0631\u0636","All the land"],["\u0645\u062D\u0637\u0629 \u0627\u0644\u0641\u0636\u0627\u0621","The spaceport"]],Ko=[["\u0627\u0644\u0648\u0633\u0637","Centre"],["\u0627\u0644\u0634\u0645\u0627\u0644","North"],["\u0627\u0644\u063A\u0631\u0628","West"],["\u0627\u0644\u0634\u0631\u0642","East"],["\u0627\u0644\u062C\u0646\u0648\u0628","South"],["\u0634\u0645\u0627\u0644 \u063A\u0631\u0628","North-west"],["\u0634\u0645\u0627\u0644 \u0634\u0631\u0642","North-east"],["\u062C\u0646\u0648\u0628 \u063A\u0631\u0628","South-west"],["\u062C\u0646\u0648\u0628 \u0634\u0631\u0642","South-east"]],Ee={wheat:"\u{1F33E}",carrot:"\u{1F955}",corn:"\u{1F33D}",milk:"\u{1F95B}",bread:"\u{1F35E}",cheese:"\u{1F9C0}",juice:"\u{1F9C3}",field:"\u{1F331}",pen:"\u{1F410}",home:"\u{1F3E0}",bakery:"\u{1F956}",dairy:"\u{1F9C0}",juicer:"\u{1F9C3}",spaceport:"\u{1F680}",goat:"\u{1F410}",hq:"\u{1F4E1}"},Xe=i=>q.t(i),Cr=i=>i[q.getLang()==="en"?1:0];function Jc(i){let t=q.getLang()==="en",e=q.num(i.n);switch(i.k){case"harvest":return t?`Harvest ${e} ${Xe(i.item)}`:`\u0627\u062D\u0635\u062F ${e} ${Xe(i.item)}`;case"make":return t?`Make ${e} ${Xe(i.item)}`:`\u0627\u0639\u0645\u0644 ${e} ${Xe(i.item)}`;case"deliver":return t?`Deliver ${e} order${i.n>1?"s":""}`:`\u0633\u0644\u0651\u0645 ${e} ${i.n>2&&i.n<11?"\u0637\u0644\u0628\u0627\u062A":"\u0637\u0644\u0628"}`;case"milk":return t?`Collect ${e} milk`:`\u0627\u062C\u0645\u0639 ${e} \u0644\u0628\u0646`;case"earn":return t?`Earn ${e} \u{1FA99} from orders`:`\u0627\u0643\u0633\u0628 ${e} \u{1FA99} \u0645\u0646 \u0627\u0644\u0637\u0644\u0628\u0627\u062A`;case"have":return t?`Build: ${Xe(i.b)} \xD7${e}`:`\u0627\u0628\u0646\u064A: ${Xe(i.b)} \xD7${e}`;case"goats":return t?`Have ${e} goats`:`\u062E\u0644\u0651\u064A \u0639\u0646\u062F\u0643 ${e} \u0645\u0627\u0639\u0632`;case"colonists":return t?`Welcome ${e} colonists`:`\u0627\u0633\u062A\u0642\u0628\u0644 ${e} \u0645\u0633\u062A\u0639\u0645\u0631\u064A\u0646`;case"regions":return t?`Open ${e} areas`:`\u0627\u0641\u062A\u062D ${e} \u0645\u0646\u0627\u0637\u0642`;default:return""}}function Qc(i){return i.startsWith("region:")?`\u{1F5FA}\uFE0F ${q.getLang()==="en"?"New area":"\u0645\u0646\u0637\u0642\u0629 \u062C\u062F\u064A\u062F\u0629"}: ${Cr(Ko[Number(i.slice(7))])}`:`${Ee[i]||"\u2728"} ${Xe(i)}`}var yr=!1,_t=(i,t,e,n=0)=>[i.cw/2+((t-e)*32-i.cam.x)*i.cam.s,i.vy+((t+e)*16-n-i.cam.y)*i.cam.s],Qo=(i,t)=>(i*374761393+t*668265263^i*t*2147483647+99)>>>0,_m={home:1,bakery:1,dairy:1,juicer:1,hq:1,spaceport:1},$c=i=>!!_m[i];function ve(i,t,e,n){let s=i.g;s.beginPath(),t.forEach(([r,a],o)=>o?s.lineTo(r,a):s.moveTo(r,a)),s.closePath(),e&&(s.fillStyle=e,s.fill()),n&&(s.strokeStyle=n,s.lineWidth=Math.max(1,i.cam.s),s.stroke())}var Bi=(i,t,e,n,s,r,a,o)=>ve(i,[_t(i,t,e,r),_t(i,t+n,e,r),_t(i,t+n,e+s,r),_t(i,t,e+s,r)],a,o),jo="rgba(50,10,30,.35)";function hn(i,t,e,n,s,r,a,o,l,c){ve(i,[_t(i,t,e+s,r),_t(i,t+n,e+s,r),_t(i,t+n,e+s,a),_t(i,t,e+s,a)],l,jo),ve(i,[_t(i,t+n,e+s,r),_t(i,t+n,e,r),_t(i,t+n,e,a),_t(i,t+n,e+s,a)],c,jo),ve(i,[_t(i,t,e,a),_t(i,t+n,e,a),_t(i,t+n,e+s,a),_t(i,t,e+s,a)],o,jo)}var _r=(i,t,e,n,s,r,a,o,l)=>ve(i,[_t(i,t+s,e+n,a),_t(i,t+r,e+n,a),_t(i,t+r,e+n,o),_t(i,t+s,e+n,o)],l);function Et(i,t,e,n,s,r,a,o=0,l=6.2832){let c=i.g;c.beginPath(),c.ellipse(t,e,Math.max(.1,n),Math.max(.1,s),0,o,l),r&&(c.fillStyle=r,c.fill()),a&&(c.strokeStyle=a,c.lineWidth=Math.max(1,i.cam.s),c.stroke())}var Ir=(i,t,e,n,s)=>Bi(i,t+.1,e+.12,n,s,0,"rgba(50,10,40,.28)");function Im(i){let t=i.g,e=i.cw,n=i.ch,s=t.createLinearGradient(0,0,0,n);s.addColorStop(0,"#1d1450"),s.addColorStop(.5,"#7b3a90"),s.addColorStop(.85,"#ff8f6e"),s.addColorStop(1,"#ffc27a"),t.fillStyle=s,t.fillRect(0,0,e,n);for(let l=0;l<70;l++){let c=Qo(l,3)%1e3/1e3*e,h=Qo(l,9)%1e3/1e3*n*.55;t.globalAlpha=.4+.5*Math.abs(Math.sin(i.clock*1.3+l)),t.fillStyle="#fff",t.fillRect(c,h,1.5+l%3*.6,1.5+l%3*.6)}t.globalAlpha=1;let r=i.u,a=e*.82-i.cam.x*.02,o=n*.13;Et(i,a,o,r*7,r*7,"#4fa8ff"),Et(i,a-r*2,o-r*2,r*3,r*2,"rgba(255,255,255,.35)"),Et(i,a+r*2.5,o+r*2.5,r*3.5,r*3,"rgba(20,50,140,.35)"),Et(i,e*.15,n*.2,r*2.2,r*2.2,"#d9c7b8"),Et(i,e*.15+r*.6,n*.2-r*.4,r*.7,r*.7,"#b8a898");for(let l=0;l<2;l++){t.fillStyle=l?"#c9505a":"#a8405e",t.beginPath(),t.moveTo(0,n);for(let c=0;c<=e+20;c+=20)t.lineTo(c,n*(.88-l*.04)-Math.sin(c*.01+l*2-i.cam.x*.002)*r*3-Math.sin(c*.027+l)*r*1.5);t.lineTo(e,n),t.closePath(),t.fill()}t.fillStyle="rgba(255,220,190,.10)";for(let l=0;l<6;l++){let c=(l*233+i.clock*(6+l*2))%(e+200)-100;Et(i,c,n*(.62+l%3*.1),r*18,r*2.5,"rgba(255,215,190,.10)")}}function Mm(i){let t=(n,s,r)=>_t(i,n,s,r),e=Kt;ve(i,[t(0,e,0),t(e,e,0),t(e,0,0),t(e/2,e/2,-150)],"#4a1c34"),ve(i,[t(0,e,0),t(e,e,0),t(e/2,e/2,-150)],"#6e2a3c"),ve(i,[t(e,e,0),t(e,0,0),t(e/2,e/2,-150)],"#852f3c"),ve(i,[t(0,e,0),t(e,e,0),t(e,e,22),t(0,e,22)],"#8a3322"),ve(i,[t(e,e,0),t(e,0,0),t(e,0,22),t(e,e,22)],"#a64229")}function Sm(i){let t=i.c,e=i.cam.s;for(let n=0;n<Kt*2-1;n++)for(let s=0;s<Kt;s++){let r=n-s;if(r<0||r>=Kt)continue;let a=t.regions[Hn(r,s)],o=Qo(r,s),l;if(a?l=(r+s)%2?"#e2794b":"#da7045":l=(r+s)%2?"#b5897e":"#ad8176",a&&o%5===0&&(l="#e8845a"),Bi(i,r,s,1,1,0,l,a?"rgba(120,40,20,.22)":"rgba(70,40,50,.25)"),a){if(o%11===0&&!t.bldAt(r,s)){let[c,h]=_t(i,r+.5,s+.5,0);Et(i,c,h,3*e,1.5*e,"#b85a38")}}else if(Bi(i,r,s,1,1,0,"rgba(50,25,60,.22)"),o%3===0){let[c,h]=_t(i,r+.5,s+.5,0);Et(i,c,h-3*e,10*e,6*e,"#8c6a68"),Et(i,c-2*e,h-6*e,7*e,4*e,"#a58583")}else if(o%7===1){let[c,h]=_t(i,r+.5,s+.5,0);Et(i,c,h,14*e,7*e,"rgba(60,30,40,.35)"),Et(i,c,h-e,11*e,5*e,"rgba(0,0,0,.12)")}}}function bm(i,t,e,n,s){let r=i.g,a=i.cam.s;if(n<.3){r.strokeStyle="#6dc84a",r.lineWidth=1.6*a,r.beginPath(),r.moveTo(t,e),r.lineTo(t-2*a,e-5*a),r.moveTo(t,e),r.lineTo(t+2*a,e-5*a),r.stroke();return}let o=(6+16*n)*a,l=n>=1;r.strokeStyle=l?"#d8b43a":"#8ad04a",r.lineWidth=1.6*a,r.beginPath(),r.moveTo(t,e),r.lineTo(t+s,e-o),r.stroke(),Et(i,t+s,e-o,2.4*a,4.6*a,l?"#ffd84a":"#b8e060","#a8841e"),n>.6&&(r.strokeStyle=l?"#e8b830":"#8ad04a",r.beginPath(),r.moveTo(t,e-o*.4),r.lineTo(t-4*a,e-o*.8),r.stroke())}function Em(i,t,e,n){let s=i.g,r=i.cam.s,a=n>=1;s.strokeStyle="#4cc060",s.lineWidth=1.7*r;let o=(4+8*n)*r;s.beginPath(),s.moveTo(t,e),s.lineTo(t-4*r,e-o),s.moveTo(t,e),s.lineTo(t,e-o*1.2),s.moveTo(t,e),s.lineTo(t+4*r,e-o),s.stroke(),n>.5&&Et(i,t,e+r,(2+2*n)*r,(1.5+1.2*n)*r,a?"#ff8a1e":"#e8a050")}function wm(i,t,e,n,s){let r=i.g,a=i.cam.s,o=n>=1,l=(8+24*n)*a;r.strokeStyle="#4faa3a",r.lineWidth=2.6*a,r.beginPath(),r.moveTo(t,e),r.lineTo(t+s*.6,e-l),r.stroke(),r.strokeStyle="#6cc84a",r.lineWidth=1.8*a,r.beginPath(),r.moveTo(t,e-l*.4),r.lineTo(t-7*a,e-l*.65),r.moveTo(t,e-l*.55),r.lineTo(t+7*a,e-l*.8),r.stroke(),n>.7&&Et(i,t+2*a,e-l*.55,2.6*a,5*a,o?"#ffd23a":"#d8e070","#8a7a1a")}var Tm=[[.3,.3],[.7,.3],[.3,.7],[.7,.7]];function Vm(i,t){Bi(i,t.x+.05,t.y+.05,.9,.9,0,"#7e3d28","#5a2a1c");let e=i.g;e.strokeStyle="rgba(70,25,15,.55)",e.lineWidth=i.cam.s;for(let s of[.3,.7]){let r=_t(i,t.x+.1,t.y+s,0),a=_t(i,t.x+.9,t.y+s,0);e.beginPath(),e.moveTo(...r),e.lineTo(...a),e.stroke()}if(!t.crop)return;let n=Math.min(1,t.t/Ce[t.crop].time);Tm.forEach(([s,r],a)=>{let[o,l]=_t(i,t.x+s,t.y+r,0),c=Math.sin(i.clock*2+a+t.x)*1.5*i.cam.s*(n>=1?1.6:.6);t.crop==="wheat"?bm(i,o,l,n,c):t.crop==="carrot"?Em(i,o,l,n):wm(i,o,l,n,c)}),n>=1&&hs(i,t.x+.5,t.y+.5,30,Ee[t.crop])}function hs(i,t,e,n,s){let r=i.g,a=i.cam.s,[o,l]=_t(i,t,e,n),c=l-Math.abs(Math.sin(i.clock*3+t))*4*a;Et(i,o,c,11*a,11*a,"rgba(255,255,255,.95)","#a0527a"),ve(i,[[o-3*a,c+9*a],[o+3*a,c+9*a],[o,c+14*a]],"rgba(255,255,255,.95)"),r.font=`${13*a}px system-ui, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillStyle="#000",r.fillText(s,o,c+a)}function Rm(i,t,e,n,s,r){let a=i.cam.s,o=i.g;if(o.save(),o.translate(t,e-r),o.scale(n,1),Et(i,0,1*a,7*a,2.4*a,"rgba(50,10,40,.25)"),!yr)try{let l=30*a;o.drawImage(Kc(s==="eat"?"eat":s==="milk"?"milk":"n",Math.floor(i.clock*4)%6),-l/2,1.5*a-l*.91,l,l),o.restore();return}catch{yr=!0}o.strokeStyle="#6a5040",o.lineWidth=1.5*a;for(let l of[-4,-1.5,2,4.5])o.beginPath(),o.moveTo(l*a,-3*a),o.lineTo(l*a,0),o.stroke();Et(i,0,-6*a,7*a,4.6*a,"#f6efe4","#a89888"),Et(i,6.4*a,-10*a,3.2*a,3*a,"#f6efe4","#a89888"),o.strokeStyle="#8a6a50",o.lineWidth=1.2*a,o.beginPath(),o.moveTo(5.6*a,-12.4*a),o.quadraticCurveTo(4*a,-16*a,6*a,-16*a),o.moveTo(7.2*a,-12.4*a),o.quadraticCurveTo(8.4*a,-16*a,10*a,-15*a),o.stroke(),Et(i,7.8*a,-9.6*a,1.1*a,.9*a,"#e8a0a0"),Et(i,6.6*a,-10.8*a,.6*a,.6*a,"#222"),o.strokeStyle="#f6efe4",o.lineWidth=2*a,o.beginPath(),o.moveTo(-6.5*a,-7*a),o.lineTo(-9*a,-9*a),o.stroke(),s==="milk"&&Et(i,0,-7*a,2*a,1.4*a,"#bfe8ff"),o.restore()}function Pm(i,t){let e=i.cam.s;Bi(i,t.x+.02,t.y+.02,.96,.96,0,"#cfa95a","#9a7a3a");let n=(u,d)=>{let p=_t(i,u,d,0),m=_t(i,u,d,9);i.g.strokeStyle="#8a5a30",i.g.lineWidth=2.4*e,i.g.beginPath(),i.g.moveTo(...p),i.g.lineTo(...m),i.g.stroke()},s=(u,d,p,m)=>{for(let v of[4,8]){let g=_t(i,u,d,v),f=_t(i,p,m,v);i.g.strokeStyle="#b07a46",i.g.lineWidth=1.6*e,i.g.beginPath(),i.g.moveTo(...g),i.g.lineTo(...f),i.g.stroke()}},r=t.x+.04,a=t.y+.04,o=t.x+.96,l=t.y+.96;n(r,a),n(o,a),s(r,a,o,a),s(r,a,r,l),hn(i,t.x+.1,t.y+.1,.34,.34,0,11,"#e8884a","#d8d8e8","#aab0c8"),t.goats.forEach((u,d)=>{let p=i.clock*.6+d*2.1,m=t.x+.55+Math.cos(p)*.18+(d-1)*.12,v=t.y+.62+Math.sin(p*1.3)*.14,[g,f]=_t(i,m,v,0);Rm(i,g,f,Math.cos(p)>0?1:-1,u.s,u.s==="eat"?Math.abs(Math.sin(i.clock*8))*1.2*e:0)}),n(r,l),n(o,l),s(r,l,o,l),s(o,a,o,l);let c=t.goats.some(u=>u.s==="milk"),h=t.goats.some(u=>u.s==="hungry");c?hs(i,t.x+.5,t.y+.5,30,"\u{1F95B}"):h&&i.c.inv.wheat+i.c.inv.corn>0&&hs(i,t.x+.5,t.y+.5,30,Ee.wheat)}function Jo(i,t,e,n){if(!n)return;let s=i.cam.s;for(let r=0;r<3;r++){let a=(i.clock*.7+r/3)%1;Et(i,t+Math.sin(a*6+r)*3*s,e-a*22*s,(3+a*5)*s,(3+a*5)*s,`rgba(255,255,255,${.55*(1-a)})`)}}function Um(i,t,e,n){if(!t.q)return;let[s,r]=_t(i,t.x+.5,t.y+.5,e),a=i.cam.s,o=22*a;i.g.fillStyle="rgba(0,0,0,.45)",i.g.fillRect(s-o/2,r,o,4*a),i.g.fillStyle="#7af0b0",i.g.fillRect(s-o/2,r,o*Math.min(1,t.t/ci[n].time),4*a)}function Lm(i,t){let e=i.cam.s,n=i.g,s=t.x,r=t.y;Ir(i,s+.05,r+.05,.9,.9);let a=i.c.goodOf(t),o=t.q>0,[l,c]=_t(i,s+.5,r+.5,0);if(t.k==="bakery"){hn(i,s+.1,r+.1,.8,.8,0,18,"#f0b070","#d8844a","#b8683a"),hn(i,s+.04,r+.04,.92,.92,18,22,"#a04a30","#8a3a28","#70301f"),_r(i,s+.1,r+.1,.8,.12,.45,2,12,"#5a2a1a"),_r(i,s+.1,r+.1,.8,.55,.78,6,14,o?"#ffe28a":"#9acbe8"),hn(i,s+.65,r+.15,.16,.16,22,36,"#8a8a98","#6a6a7a","#555566");let[h,u]=_t(i,s+.73,r+.23,36);Jo(i,h,u,o),Et(i,l-6*e,c-22*e,6*e,4*e,"#f6d8a0","#a06a30")}else if(t.k==="dairy")hn(i,s+.08,r+.08,.84,.84,0,6,"#9aa0b8","#7a8098","#666c84"),Et(i,l,c-8*e,16*e,7.5*e,"#9eaac8"),n.fillStyle="#d8e2f4",n.fillRect(l-16*e,c-28*e,32*e,20*e),n.fillStyle="#b4c2e0",n.fillRect(l+4*e,c-28*e,12*e,20*e),n.fillStyle=o?"#ffe070":"#7ab8e8",n.fillRect(l-16*e,c-20*e,32*e,5*e),Et(i,l,c-28*e,16*e,7.5*e,"#eef4ff","#9aa8c8"),Et(i,l-4*e,c-29*e,6*e,2.6*e,"#ffd24a"),n.strokeStyle="#8a98b8",n.lineWidth=2.6*e,n.beginPath(),n.moveTo(l+15*e,c-14*e),n.lineTo(l+24*e,c-6*e),n.stroke(),Jo(i,l,c-30*e,o);else{hn(i,s+.1,r+.1,.8,.8,0,6,"#f0a050","#d88030","#b86a28");for(let h of[-12,12])n.strokeStyle="#8a5a20",n.lineWidth=2.4*e,n.beginPath(),n.moveTo(l+h*e,c-4*e),n.lineTo(l+h*.6*e,c-14*e),n.stroke();Et(i,l,c-26*e,16*e,16*e,"#ff9a2a","#b8601a"),Et(i,l-5*e,c-31*e,5*e,4*e,"rgba(255,255,255,.5)"),n.fillStyle=o?"#ffe9a0":"#ffd070",n.fillRect(l-10*e,c-28*e,20*e,6*e),Et(i,l,c-42*e,5*e,2.4*e,"#8a5a20"),n.strokeStyle="#8a5a20",n.lineWidth=2.4*e,n.beginPath(),n.moveTo(l+15*e,c-20*e),n.lineTo(l+26*e,c-10*e),n.stroke(),Jo(i,l,c-44*e,o)}Um(i,t,4,a),t.out>0&&hs(i,s+.5,r+.5,46,Ee[a])}function Dm(i,t){let e=i.cam.s,n=i.g,[s,r]=_t(i,t.x+.5,t.y+.5,0);Ir(i,t.x+.05,t.y+.05,.9,.9),Et(i,s,r-4*e,18*e,9*e,"#c4cee8"),n.fillStyle="#e8eefc",n.fillRect(s-18*e,r-14*e,36*e,10*e),Et(i,s,r-14*e,18*e,9*e,"#c4cee8");let a=n.createLinearGradient(0,r-38*e,0,r-14*e);a.addColorStop(0,"#f2f8ff"),a.addColorStop(1,"#8fc4ff"),n.beginPath(),n.ellipse(s,r-14*e,17*e,22*e,0,Math.PI,0),n.closePath(),n.fillStyle=a,n.fill(),n.strokeStyle="#7a9ac8",n.lineWidth=e,n.stroke(),n.fillStyle="rgba(255,255,255,.55)",n.beginPath(),n.ellipse(s-6*e,r-26*e,3*e,7*e,.5,0,6.3),n.fill(),n.fillStyle="#ffd86a",n.fillRect(s-4*e,r-22*e,8*e,8*e),n.fillStyle="#d88a2a",n.fillRect(s-4*e,r-22*e,8*e,2*e),n.strokeStyle="#8a8aa0",n.lineWidth=1.4*e,n.beginPath(),n.moveTo(s+8*e,r-34*e),n.lineTo(s+8*e,r-46*e),n.stroke(),Et(i,s+8*e,r-47*e,2*e,2*e,Math.sin(i.clock*4+t.x)>0?"#ff5a5a":"#8a2a2a")}function Nm(i,t){let e=i.cam.s,n=i.g;Ir(i,t.x,t.y,2,2),hn(i,t.x+.15,t.y+.15,1.7,1.7,0,16,"#e0d8f0","#b8aed0","#9a90b8"),hn(i,t.x+.5,t.y+.5,1,1,16,26,"#f4f0fc","#c8c0e0","#aca2c8"),_r(i,t.x+.15,t.y+.15,1.7,.3,1.4,4,12,"#4a7ac0"),_r(i,t.x+.5,t.y+.5,1,.2,.8,18,24,"#ffe28a"),ve(i,[_t(i,t.x+1.9,t.y+.2,8),_t(i,t.x+2.6,t.y+.2,12),_t(i,t.x+2.6,t.y+1.2,12),_t(i,t.x+1.9,t.y+1.2,8)],"#3a6ad0","#c8d8ff");let[s,r]=_t(i,t.x+1,t.y+1,30);n.strokeStyle="#8a8aa0",n.lineWidth=2*e,n.beginPath(),n.moveTo(s,r+4*e),n.lineTo(s,r-8*e),n.stroke(),n.save(),n.translate(s,r-10*e),n.rotate(-.5+Math.sin(i.clock)*.3),Et(i,0,0,10*e,4*e,"#f0f0fa","#8a8aa0"),n.restore();let[a,o]=_t(i,t.x+1,t.y+2.35,0);Et(i,a,o,18*e,9*e,"#585872","#fff"),i.g.fillStyle="#ffd23a",i.g.font=`900 ${10*e}px sans-serif`,i.g.textAlign="center",i.g.textBaseline="middle",i.g.fillText("H",a,o),n.strokeStyle="#ccc",n.lineWidth=1.5*e,n.beginPath(),n.moveTo(s-20*e,r+20*e),n.lineTo(s-20*e,r-20*e),n.stroke(),ve(i,[[s-20*e,r-20*e],[s-8*e,r-16*e],[s-20*e,r-12*e]],"#ff4a5a"),i.c.orders.some(l=>i.c.canSend(l))&&hs(i,t.x+1,t.y+1,56,"\u{1F4E6}")}function th(i,t,e,n,s){let r=i.g,a=n*i.cam.s;if(s)for(let o=0;o<3;o++){let l=(26+Math.sin(i.clock*30+o)*8-o*6)*a;ve(i,[[t-(10-o*3)*a,e],[t+(10-o*3)*a,e],[t,e+l]],["#ff7a1a","#ffc83a","#fff6c0"][o])}ve(i,[[t-12*a,e-14*a],[t-26*a,e+2*a],[t-12*a,e-2*a]],"#e8404a"),ve(i,[[t+12*a,e-14*a],[t+26*a,e+2*a],[t+12*a,e-2*a]],"#e8404a"),r.beginPath(),r.moveTo(t-12*a,e),r.lineTo(t-12*a,e-46*a),r.quadraticCurveTo(t,e-76*a,t+12*a,e-46*a),r.lineTo(t+12*a,e),r.closePath(),r.fillStyle="#f4f6fc",r.fill(),r.strokeStyle="#8a90b0",r.lineWidth=a,r.stroke(),r.beginPath(),r.moveTo(t-9*a,e-54*a),r.quadraticCurveTo(t,e-74*a,t+9*a,e-54*a),r.closePath(),r.fillStyle="#e8404a",r.fill(),Et(i,t,e-36*a,5*a,5*a,"#6ab8ff","#4a6a98"),Et(i,t,e-22*a,4*a,4*a,"#6ab8ff","#4a6a98"),r.fillStyle="#d0d4e4",r.fillRect(t-12*a,e-8*a,24*a,8*a)}function Om(i,t){let e=i.cam.s,n=i.g;Ir(i,t.x,t.y,2,2),hn(i,t.x+.05,t.y+.05,1.9,1.9,0,4,"#8a86a6","#605c80","#4c4870");let[s,r]=_t(i,t.x+1,t.y+1,4);Et(i,s,r,26*e,13*e,"#6e6a8c","#ffe08a");for(let l=0;l<12;l++){let c=l/12*6.283;Et(i,s+Math.cos(c)*26*e,r+Math.sin(c)*13*e,1.6*e,1.6*e,Math.sin(i.clock*5+l)>0?"#ffd23a":"#8a6a1a")}hn(i,t.x+.1,t.y+.1,.34,.34,4,44,"#f4f2fa","#c8c4dc","#aaa6c4");let[a,o]=_t(i,t.x+.27,t.y+.27,48);Et(i,a,o,3*e,3*e,Math.sin(i.clock*4)>0?"#ff4a4a":"#7a2020"),i.c.won&&(!i.cel||i.cel.t>5.4)&&th(i,s,r-2*e,.9,!1)}function Fm(i,t){let e=i.cam.s,n=i.g,[s,r]=_t(i,t.gx,t.gy,0),a=Math.abs(Math.sin(t.ph))*1.5*e;if(Et(i,s,r,4*e,1.6*e,"rgba(50,10,40,.3)"),!yr)try{let o=30*e;n.drawImage(Zc(t.col,Math.floor(t.ph*1.5)%6),s-o/2,r-o*.91+1*e,o,o);return}catch{yr=!0}n.fillStyle=t.col,n.fillRect(s-2.6*e,r-9*e-a,5.2*e,7*e),n.fillStyle="#4a4a62",n.fillRect(s-2.6*e,r-3*e-a*.5,2*e,3*e),n.fillRect(s+.6*e,r-3*e-a*.5,2*e,3*e),Et(i,s,r-12*e-a,3.6*e,3.6*e,"#f4f6fc","#8a90b0"),Et(i,s+.6*e,r-12*e-a,2.2*e,1.8*e,"#5ab0ff")}function Bm(i,t){let e=i.cam.s,n=i.g,s=Math.min(1,t.t/t.dur),r=s*s*(3-2*s),[a,o]=_t(i,sn.x+1,sn.y+1,40),l=a+(i.cw+80-a)*r,c=o+(-80-o)*r-Math.sin(s*3.1416)*30*e;n.strokeStyle="#555",n.lineWidth=1.2*e,n.beginPath(),n.moveTo(l-8*e,c),n.lineTo(l+8*e,c),n.stroke();for(let h of[-8,8])Et(i,l+h*e,c-2*e,6*e,1.4*e,`rgba(220,230,255,${.4+.3*Math.sin(i.clock*60)})`);Et(i,l,c+1*e,5*e,3*e,"#f0f4ff","#6a70a0"),Et(i,l,c+2*e,1.6*e,1.2*e,"#ff5a6a"),n.strokeStyle="#555",n.beginPath(),n.moveTo(l,c+3*e),n.lineTo(l,c+8*e),n.stroke(),n.fillStyle="#d8a050",n.fillRect(l-4*e,c+8*e,8*e,6*e),n.strokeStyle="#7a4a10",n.strokeRect(l-4*e,c+8*e,8*e,6*e)}function km(i,t){let e=i.cam.s,n=i.g,s=Math.min(1,t.t/.9),[r,a]=_t(i,t.gx,t.gy,0),o=a-(1-s*s)*220*e;Et(i,r,o+14*e*s,5*e,2*e,"rgba(50,10,40,.3)"),Et(i,r,o-6*e,5*e,8*e,"#f4f4fc","#8a90b0"),Et(i,r,o-8*e,2.4*e,2.4*e,"#5ab0ff"),s<1&&ve(i,[[r-4*e,o],[r+4*e,o],[r,o+14*e]],"#ffb030")}function qm(i){let t=i.g,e=i.cam.s,n=i.c;for(let s of ke){if(n.regions[s.id])continue;let[r,a]=_t(i,s.x+s.w/2,s.y+s.h/2,0),o=n.level>=s.level,l=o&&n.coins>=s.cost,c=l?1+Math.sin(i.clock*4)*.06:1,h=o?`\u{1F512} ${i.num(s.cost)}\u{1FA99}`:`\u{1F512}\u2B50${i.num(s.level)}`;t.font=`900 ${10*e*c}px Tajawal, system-ui, sans-serif`;let u=t.measureText(h).width+12*e,d=20*e*c;t.fillStyle=l?"#3fbf6a":o?"#7a5aa8":"#5a4a68",t.strokeStyle="#fff",t.lineWidth=2*e,t.beginPath(),t.roundRect(r-u/2,a-d/2-6*e,u,d,7*e),t.fill(),t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.fillText(h,r,a-6*e)}}function eh(i){let t=i.g,e=i.c,n=i.cam.s;if(t.setTransform(i.dpr,0,0,i.dpr,0,0),Im(i),Mm(i),Sm(i),i.placing)for(let r of i.spotsCache||[])Bi(i,r.x,r.y,i.placeW,i.placeW,0,`rgba(80,255,140,${.28+.15*Math.sin(i.clock*5)})`,"rgba(255,255,255,.6)");let s=[];for(let r of e.blds)s.push({d:r.x+r.w+r.y+r.h,f:()=>({field:Vm,pen:Pm,home:Dm,hq:Nm,spaceport:Om}[r.k]||Lm)(i,r)});for(let r of i.walkers)s.push({d:r.gx+r.gy+.6,f:()=>Fm(i,r)});s.sort((r,a)=>r.d-a.d);for(let r of s)r.f();qm(i);for(let r of i.pods)km(i,r);for(let r of i.drones)Bm(i,r);if(i.cel){let r=e.blds.find(a=>a.k==="spaceport");if(r){let[a,o]=_t(i,r.x+1,r.y+1,4),l=i.cel.t;if(l<5.4){let c=Math.min(1,l/5),h=1-(1-c)*(1-c);th(i,a,o-2*n-(1-h)*i.ch*.9,.9,!0)}}}for(let r of i.parts)t.globalAlpha=Math.max(0,1-r.t/r.life),t.fillStyle=r.col,t.beginPath(),t.arc(r.x,r.y,r.r*i.u*.5,0,6.3),t.fill();t.globalAlpha=1,t.textAlign="center",t.textBaseline="middle",t.font=`900 ${4.2*i.u}px Tajawal, system-ui, sans-serif`;for(let r of i.fx){let[a,o]=_t(i,r.gx,r.gy,24+r.t*30);t.globalAlpha=Math.max(0,1-r.t),t.lineWidth=i.u*.9,t.strokeStyle="rgba(60,10,50,.9)",t.fillStyle="#fff",t.strokeText(r.text,a,o),t.fillText(r.text,a,o)}t.globalAlpha=1}function nh(i,t,e={}){let n=i.prototype.play,s=i.prototype.unlock;function r(a){if(!(a._smp||!a.ctx)){a._smp={};for(let[o,l]of Object.entries(t))try{let c=atob(l.split(",")[1]),h=new Uint8Array(c.length);for(let d=0;d<c.length;d++)h[d]=c.charCodeAt(d);let u=a.ctx.decodeAudioData(h.buffer,d=>{a._smp[o]=d},()=>{});u&&u.catch&&u.catch(()=>{})}catch{}}}s&&(i.prototype.unlock=function(...a){let o=s.apply(this,a);return r(this),o}),i.prototype.play=function(a,o){let l=this.ctx;if(l&&l.state==="running"&&!this.muted&&this.on!==!1){r(this);let c=this._smp&&this._smp[a];if(c){let h=l.createBufferSource(),u=l.createGain();h.buffer=c,u.gain.value=e[a]||.8,h.connect(u),u.connect(this.sfx||this.master||l.destination),h.start(l.currentTime+.005);return}}return n.call(this,a,o)}}function ih(i,{gain:t=.5,file:e="music.mp3"}={}){let n=i.prototype.unlock,s=i.prototype.setTune;function r(a){if(a._song||!a.ctx)return;a._song="loading";let o;try{o=new URL(e,document.baseURI).href}catch{return}let l=a.ctx;fetch(o).then(c=>c.ok?c.arrayBuffer():Promise.reject()).then(c=>l.decodeAudioData(c)).then(c=>{if(a.ctx!==l)return;let h=l.createBufferSource(),u=l.createGain();h.buffer=c,h.loop=!0,u.gain.value=t,h.connect(u),u.connect(a.master||l.destination),h.start(),a._song=h,a.music&&a.music.gain&&(a.music.gain.value=0),s&&s.call(a,null)}).catch(()=>{a._song=null})}i.prototype.unlock=function(...a){let o=n?n.apply(this,a):void 0;return r(this),o},s&&(i.prototype.setTune=function(a){if(!this._song)return s.call(this,a)})}var sh={plant:"data:audio/mpeg;base64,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",harvest:"data:audio/mpeg;base64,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",drone:"data:audio/mpeg;base64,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JlyytwKvWXFZdqUkEhnPJBoaEbaMpg2b7mZ0EokUVFuyZ3AlXpfX03INPkP/+zjEdgAK4KM9YLDAwWEfaHDUiXDrZGZQEBzNoNoEyNeSS6wrJehbLCKNmt3WCArO6tMSJBJEcJeOnDbF6fzRd9hkJSYpuXy1bmx1fXHoq6YOrsSJz/8kFAG1NZ3Y+mOUoWtC4aeFBymr8VLPcWvdcgTGJIku8qg+4zQvJTAr07x+Z6ECC7EUMxXcoQDbpz4PA67zYkmF63PahhbuBbuvS3EA9WcIB0FHVVcxKjTnbfKkwc/KJEHdRMipsswskJAuByiAXAZq0BGZLjElr78bIC/2sQYFyiT/+zjEf4AKnNVBhhxyAVeQKPxWGLxnqeAIyMELdGnKhKGvmO5CgzPD6vyRrt0XvKzWS60++1VTRbl7nYiOU8S7HpRONbHb/xMOCFTLOSxthV0FNBR6g2Zc4sGpIWSglIzrzydY96Due6Xi+rzKAIGeheMVMJfSiXYS794SJkkqZfbO1mlsRaZrvHnL/rTlkcxuXM5W5wpmJqKGDNHzVouiyB8+FKCSHUAqDnRkf//7f4SMZh+SYqqxTaWEI8m8ws4ZNTmtO1K9fxs18sN9prw6tGGBCj0qwTT/+zjEi4AKzK01A7EMgVUYZiCzDiiQMVCqZWUzaEv/B8gzy0p3jmJQ6y+ZAlFl+uhyFuuUh36rl7vGwApKCmTwSQMTKvzuHjp3N52xGt9RFSEmacjYXKDZQPnWN8E42M3CRpW7kJNbepSrP5pQUNUmgmgeY9EjaRWZ6xUUbM7d3/szJ1YqKf/ZpWFihISQlvAVYGRqiRqKtvilDxUWof/xTrbxT+jo+L/1inW3WKf/9AFFFUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjElwAIiNsrIwR6QSaWo0T0jLhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEsYAKLL8iQyTUQKOAImgQjABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",build:"data:audio/mpeg;base64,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YGEFpieEKCNWHv5k6bB+gVOCymiy9Z/zLdzVTECaCZQLDWuHUiNjQmCMpPn/+zjE64MMXSsSDJhpgVgWI0mEjCmb9VJFoe1CiUGANsUiwGUWBQ2oQFmAItwYJInAUMlaKkoexEkgtAAJGuB7aDpo3qMe8FPtyTyaBQQ9qd6nGgs94I0/h5s6fVsxeTe5RrlPVO1/3mr19UzptG2Z33M25nG97/pk1JUPThd3Ydso6Ld+m0ra7VrKKniHy9aC0pzF4nLbIakofQxgRiZRMnQ7CUIIZME4pi0MGxl7WqaGOQMEDcpEMaZcajBaSAiEs8cNhMuIWzxzM+d3brOvEozX7N7vaI//+zjE8IMMIS0aTAyrwZ0losmDILl5oX+V8P9/3v7n84Katx+xcWglrd5XnG49SVpuH8s716XVXJuZUin0yItwtAoQTcmnRa2uGh52O2VHd4y6jazM2fJjT6Rx599ePFWbfzEO8U1L4Yd/gpPHY3tFCgKTU+clh2V2v77vt72fyh3c0qKsbr+1SUr1ttu12/2ulgaAAAljsJTFRMqnp13xEoSW4MRXWy8FEZzAi5px9xaoQd0o3D9XBEASMW4Zy+sYy3quu9C1CuAHKiVO7MshiKP/T2xpRZD/+zjE7YMLtPUULKRhgbYlYkWUmBFG9RAuWoBEaR/pVXjPLdvGVz9JSPm1inZK/8uZs4kzUjUqtwzKbHOZ9/n2P+ZbV+8nzciOtNl9umrZ0tXCmy7V////////+jjG5yX6n5RVsTecvJBQq0KAVv+CIDLkAGB2bNiwIOBgEFJc0iRsiASOUcSqAQEK1VSqiToNB0sDSwVcCp0RB0sHYKwVdPKDsq4SunlB2uJXcO8SnYdUDUq4SnYdUDW4q7nvxFDvW5VMQU1FMy4xMDBVVVVVVVVVVVVVVVX/+zjE6QMLcL8YLCRhiYuaooKyYAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE6wAWcR8/uYwAAScHnMeMMABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",levelup:"data:audio/mpeg;base64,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rZJ0PQ+xOEHQKxcOmpmmXy4xUSdFdJVFbJJa/b/k2cLZcWeN1m5cmhTO9LMUSzFFgCqyhQFS2ZtmZuqtCgISBpdQNFToKnSwdLB2diV2o98tUe5Xz35FQd4l/yrpFQd4ld/KnYNKBpVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE7QOMWNkUDCS2gX6YosqY8ABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE7QAV6XUq2YgACNwFXIuGMABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",goat:"data:audio/mpeg;base64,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"};var zm="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",Pe=null,$o=!1;function rh(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function ah(){rh(),$o=!0;try{if(Pe||(Pe=document.createElement("audio"),Pe.src=zm,Pe.loop=!0,Pe.preload="auto",Pe.setAttribute("playsinline",""),Pe.setAttribute("webkit-playsinline",""),Pe.setAttribute("x-webkit-airplay","deny"),Pe.volume=.01,Pe.addEventListener("pause",()=>{$o&&!document.hidden&&setTimeout(()=>$o&&Pe.paused&&Pe.play().catch(()=>{}),300)})),Pe.paused){let i=Pe.play();i&&i.catch&&i.catch(()=>{})}}catch{}}function oh(i,t){rh();try{i.addEventListener("statechange",()=>{i.state==="interrupted"&&!t()&&!document.hidden&&i.resume().catch(()=>{})})}catch{}}var ce=i=>440*Math.pow(2,(i-69)/12),Mr=class{constructor(){this.ctx=null,this.muted=!1,this.tune=null,this.bed=null}unlock(){if(ah(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;oh(e,()=>!1),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n).connect(e.destination);let s=Math.floor(e.sampleRate*1.7),r=e.createBuffer(2,s,e.sampleRate);for(let c=0;c<2;c++){let h=r.getChannelData(c);for(let u=0;u<s;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/s,2.6)}let a=e.createConvolver();a.buffer=r,this.rev=e.createGain(),this.rev.gain.value=.22,this.rev.connect(a).connect(this.master),this.music=e.createGain(),this.music.gain.value=.35,this.music.connect(this.master),this.music.connect(this.rev),this.sfx=e.createGain(),this.sfx.gain.value=.85,this.sfx.connect(this.master),this.sfx.connect(this.rev);let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;this.noiseBuf=o,this.nextBeat=0,this._timer=setInterval(()=>this._schedule(),40),this.bedName&&this.setBed(this.bedName)}if(this.ctx.state!=="running"){try{let t=this.ctx.createBufferSource();t.buffer=this.ctx.createBuffer(1,1,this.ctx.sampleRate),t.connect(this.ctx.destination),t.start(0)}catch{}try{let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA");t.volume=.01,t.play().catch(()=>{})}catch{}this.ctx.resume()}}get on(){return!!this.ctx&&this.ctx.state==="running"}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}dispose(){if(clearInterval(this._timer),this.setBed(null),this.ctx)try{this.ctx.close()}catch{}this.ctx=null}tone(t,e,n,s,r,a=this.sfx,o=.005){let l=this.ctx;if(!l)return;let c=l.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(r,n+o),c.gain.exponentialRampToValueAtTime(1e-4,n+s);let h=c;if(t==="sawtooth"||t==="square"){let d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.min(9e3,e*6+800),d.Q.value=.7,c.connect(d),h=d}h.connect(a);let u=t==="sine"?[0]:[-6,6];for(let d of u){let p=l.createOscillator();p.type=t,p.frequency.value=e,p.detune.value=d,p.connect(c),p.start(n),p.stop(n+s+.05)}}noise(t,e,n,s="lowpass",r=1e3,a=1,o=this.sfx,l){let c=this.ctx;if(!c)return;let h=c.createBufferSource();h.buffer=this.noiseBuf;let u=c.createBiquadFilter();u.type=s,u.frequency.setValueAtTime(r,t),l&&u.frequency.exponentialRampToValueAtTime(l,t+e),u.Q.value=a;let d=c.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(n,t+Math.min(.03,e/3)),d.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u).connect(d).connect(o),h.start(t,Math.random()),h.stop(t+e+.05)}slide(t,e,n,s,r,a,o=this.sfx){let l=this.ctx;if(!l)return;let c=l.createOscillator();c.type=t,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(n,s+r);let h=l.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.exponentialRampToValueAtTime(a,s+.02),h.gain.exponentialRampToValueAtTime(1e-4,s+r),c.connect(h).connect(o),c.start(s),c.stop(s+r+.05)}setBed(t){this.bedName=t;let e=this.ctx;if(!e)return;if(this.bed){let l=this.bed;l.g.gain.setTargetAtTime(1e-4,e.currentTime,.2),setTimeout(()=>{try{l.s.stop(),l.lfo.stop()}catch{}},900),this.bed=null}if(!t)return;let n=e.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;let s=e.createBiquadFilter();s.type=t==="wind"?"bandpass":"lowpass",s.frequency.value=t==="wind"?420:520,s.Q.value=t==="wind"?1.4:.6;let r=e.createGain();r.gain.value=1e-4;let a=e.createOscillator();a.frequency.value=t==="wind"?.12:.17;let o=e.createGain();o.gain.value=t==="wind"?.03:.045,a.connect(o).connect(r.gain),n.connect(s).connect(r).connect(this.sfx),n.start(),a.start(),r.gain.setTargetAtTime(t==="wind"?.06:.07,e.currentTime,.5),this.bed={s:n,g:r,lfo:a,f:s}}setTune(t){this.tune=t,this.nextBeat=0,this.loopStart=null}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||!this.tune||this.muted)return;let e=this.tune,n=60/e.tempo;this.loopStart==null&&(this.loopStart=t.currentTime+.1);let s=t.currentTime+.25;for(;this.loopStart+this.nextBeat*n<s;){let r=this.nextBeat%e.beats,a=this.loopStart+this.nextBeat*n;if(a<t.currentTime-.5){this.loopStart=t.currentTime+.1,this.nextBeat=0;break}for(let[o,l,c]of e.notes)Math.abs(o-r)<1e-6&&this.tone(e.wave||"triangle",ce(l),a,c*n*1.4,e.vol||.12,this.music,.01);e.groove!==!1&&!e.noGroove&&this._groove(e,r,a,n),this.nextBeat+=.5}}_groove(t,e,n,s){let r=Math.min(.2,(t.vol||.1)*1.3),a=c=>Math.abs(e-c)<1e-6,o=Math.abs(e-Math.round(e))<1e-6,l=e%4;o&&(l===0||l===2&&t.tempo>=100)&&(this.slide("sine",150,42,n,.17,r*1.9,this.music),this.noise(n,.02,r*.5,"lowpass",900,1,this.music)),o&&(l===1||l===3)&&t.tempo>=100&&this.noise(n,.12,r*.9,"bandpass",1800,.8,this.music),o||this.noise(n,.04,r*.45,"highpass",7e3,1,this.music),(a(0)||o&&l===0&&e%8===0)&&this.tone("sine",55,n,s*1.6,r*1.1,this.music,.02)}};var ki=class extends Mr{play(t){typeof window!="undefined"&&window.__cheerSfx&&window.__cheerSfx(t);let e=this.ctx;if(!e||e.state!=="running"||this.muted)return;let n=e.currentTime;switch(t){case"tap":this.tone("sine",640,n,.05,.07);break;case"select":this.tone("triangle",ce(76),n,.08,.07);break;case"plant":this.slide("sine",300,560,n,.12,.09),this.noise(n,.06,.03,"lowpass",600);break;case"harvest":this.tone("triangle",ce(76),n,.1,.1),this.tone("triangle",ce(83),n+.07,.14,.1);break;case"ripe":this.tone("sine",ce(93),n,.25,.04);break;case"coin":this.tone("square",ce(88),n,.07,.05),this.tone("square",ce(95),n+.07,.14,.05);break;case"milk":this.slide("triangle",520,380,n,.18,.08),this.slide("triangle",400,520,n+.16,.16,.07);break;case"feed":this.noise(n,.09,.07,"bandpass",1800,2),this.noise(n+.12,.09,.06,"bandpass",1500,2);break;case"load":this.tone("square",ce(48),n,.09,.07),this.tone("square",ce(55),n+.09,.1,.06);break;case"done":this.tone("sine",ce(84),n,.35,.1),this.tone("sine",ce(91),n+.1,.4,.09);break;case"build":this.noise(n,.12,.12,"lowpass",400),[0,4,7,12].forEach((s,r)=>this.tone("triangle",ce(64+s),n+.1+r*.06,.2,.1));break;case"region":[0,4,7,11,14].forEach((s,r)=>this.tone("triangle",ce(67+s),n+r*.07,.3,.11)),this.noise(n,.4,.05,"highpass",3e3);break;case"drone":this.slide("sawtooth",260,880,n,.9,.035),this.noise(n,.9,.04,"bandpass",2400,1.5,this.sfx,5e3);break;case"goat":this.tone("triangle",ce(74),n,.1,.1),this.tone("triangle",ce(70),n+.1,.12,.1);break;case"colonist":this.tone("triangle",ce(79),n,.1,.09),this.tone("triangle",ce(86),n+.09,.2,.09),this.slide("sine",900,250,n,.4,.03);break;case"levelup":[0,4,7,12,16,19,24].forEach((s,r)=>this.tone("triangle",ce(67+s),n+r*.09,.5,.13));break;case"ready":[0,7,12].forEach((s,r)=>this.tone("triangle",ce(72+s),n+r*.08,.3,.1));break;case"err":this.slide("square",240,150,n,.16,.05);break;case"rumble":this.noise(n,4.6,.22,"lowpass",160,1,this.sfx,1400),this.slide("sawtooth",70,150,n,4.6,.05);break;case"land":this.noise(n,.7,.2,"lowpass",500,1,this.sfx,90);break;case"firework":this.slide("sine",500,1800,n,.25,.05),this.noise(n+.25,.35,.1,"highpass",1200),this.tone("triangle",ce(84+Math.floor(Math.random()*12)),n+.25,.3,.07);break;case"win":[0,4,7,12,16,19,24,28].forEach((s,r)=>this.tone("triangle",ce(67+s),n+r*.12,.9,.14));break;default:break}}setMode(t){if(!t){this.setBed(null),this.setTune(null);return}this.setBed("wind"),this.setTune({tempo:112,beats:16,wave:"triangle",vol:.075,notes:[[0,72,1],[1,76,1],[2,79,1],[3,76,1],[4,74,1],[5,77,1],[6,81,2],[8,72,1],[9,79,1],[10,76,1],[11,74,1],[12,71,1],[13,74,1],[14,79,2],[0,48,2],[4,53,2],[8,48,2],[12,55,2]]})}};nh(ki,sh);ih(ki);var Hm=`
.mf-root{background:#3a1d3f}
.mf-pill{font-size:calc(var(--u)*3.6);padding:calc(var(--u)*.8) calc(var(--u)*2.2)}
.mf-pill.btn{cursor:pointer;pointer-events:auto;font-family:inherit}
.mf-hint{top:calc(var(--u)*25)}
.mf-inv{position:absolute;top:calc(var(--u)*15.5);left:calc(var(--u)*2);right:calc(var(--u)*2);display:flex;flex-wrap:wrap;gap:calc(var(--u)*1);justify-content:center;direction:ltr;pointer-events:none}
.mf-chip{background:rgba(40,16,40,.62);border:calc(var(--u)*.3) solid rgba(255,255,255,.7);border-radius:999px;padding:calc(var(--u)*.3) calc(var(--u)*1.6);font-weight:900;font-size:calc(var(--u)*3.3);display:flex;gap:calc(var(--u)*.6);align-items:center}
.mf-dock{position:absolute;left:calc(var(--u)*2);right:calc(var(--u)*2);bottom:max(calc(var(--u)*2),env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:calc(var(--u)*1.2);pointer-events:none}
.mf-rowb{display:flex;gap:calc(var(--u)*1.2);justify-content:center;direction:ltr}
.mf-rowb .mf-bld{flex:1;max-width:calc(var(--u)*24);min-width:0;padding:calc(var(--u)*.8) calc(var(--u)*.6)}
.mf-rowb.big .mf-bld{max-width:calc(var(--u)*31)}
.mf-bld{position:relative;pointer-events:auto}
.mf-bld.sel{outline:calc(var(--u)*.7) solid #ffe08a;box-shadow:0 0 calc(var(--u)*2.5) #ffe08a}
.mf-badge{position:absolute;top:calc(var(--u)*-1);right:calc(var(--u)*-.6);min-width:calc(var(--u)*5);height:calc(var(--u)*5);background:#ff3d5a;border:calc(var(--u)*.4) solid #fff;border-radius:999px;font-size:calc(var(--u)*2.9);display:flex;align-items:center;justify-content:center;padding:0 calc(var(--u)*.8);box-sizing:border-box}
.mf-fab{position:absolute;left:calc(var(--u)*3);top:calc(var(--u)*25);width:calc(var(--u)*9);height:calc(var(--u)*9);font-size:calc(var(--u)*4.4)}
.mf-layer.cel .mf-dock,.mf-layer.cel .mf-inv,.mf-layer.cel .mf-fab{display:none}
.mf-list{display:flex;flex-direction:column;gap:calc(var(--u)*1.4);width:100%}
.mf-item{display:flex;align-items:center;gap:calc(var(--u)*2);background:rgba(255,255,255,.15);border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.4) calc(var(--u)*2);font-weight:900;font-size:calc(var(--u)*3.8);width:100%;box-sizing:border-box}
.mf-item.dim{opacity:.55}
.mf-item .grow{flex:1;min-width:0}
.mf-item i{font-style:normal;font-size:calc(var(--u)*7)}
.mf-item small{display:block;font-size:calc(var(--u)*2.9);opacity:.9;font-weight:700}
.mf-mini{font-family:inherit;font-weight:900;font-size:calc(var(--u)*3.6);color:#fff;border:none;border-radius:999px;padding:calc(var(--u)*1.2) calc(var(--u)*3);cursor:pointer;background:linear-gradient(180deg,#6ae08a,#2fa85a);box-shadow:0 calc(var(--u)*.6) 0 #1a6a3a;min-height:calc(var(--u)*9)}
.mf-mini.off{background:linear-gradient(180deg,#9a8aa8,#6a5a78);box-shadow:0 calc(var(--u)*.6) 0 #3a2a48}
.mf-need{display:inline-flex;gap:calc(var(--u)*.4);align-items:center;background:rgba(0,0,0,.25);border-radius:999px;padding:0 calc(var(--u)*1.2);margin:calc(var(--u)*.3);font-size:calc(var(--u)*3.4)}
.mf-need.ok{background:rgba(60,200,100,.5)}
.mf-prog{height:calc(var(--u)*1.6);background:rgba(0,0,0,.35);border-radius:99px;overflow:hidden;margin-top:calc(var(--u)*.6)}
.mf-prog b{display:block;height:100%;background:linear-gradient(180deg,#7af0d0,#2ab898)}
.mf-dim{z-index:5}
.mf-land .mf-dock{inset:0;bottom:0;left:0;right:0}
.mf-land .mf-rowb{position:absolute;flex-direction:column;top:calc(var(--u)*17);bottom:calc(var(--u)*2);justify-content:center;gap:calc(var(--u)*1);width:calc(var(--u)*21)}
.mf-land .mf-rowb:first-child{right:calc(var(--u)*2)}
.mf-land .mf-rowb:last-child{left:calc(var(--u)*2)}
.mf-land .mf-rowb .mf-bld,.mf-land .mf-rowb.big .mf-bld{flex:none;max-width:none;width:100%;flex-direction:row;justify-content:center;gap:calc(var(--u)*1);min-height:calc(var(--u)*9.5);padding:calc(var(--u)*.4) calc(var(--u)*1)}
.mf-land .mf-bld i{font-size:calc(var(--u)*5)}
.mf-land .mf-fab{top:calc(var(--u)*17);left:calc(var(--u)*25)}
`,tl=class{constructor(t,e,n){this.el=t,this.post=n||(()=>{}),q.setLang(e.lang),q.setGirl(e.gender==="girl"),this.num=q.num,this.lvLabel=q.t("level"),this.rawSave=e.save,this.base=e.base||"./",this.sound=new ki,this.easy=Number(e.age)>0&&Number(e.age)<=4,this.c=new Gi({save:Vr(e.save)?e.save:null,seed:(Date.now()&1048575)+1,speed:this.easy?1.3:1}),document.getElementById("mf-style")||document.head.append(X("style",{id:"mf-style"},ul("mf","#ff8a4a","#a8381a","#ffe08a")+Hm)),this.root=X("div",{class:"mf-root",dir:q.getLang()==="en"?"ltr":"rtl"}),t.append(this.root),this.cv=X("canvas"),this.root.append(this.cv),this.g=this.cv.getContext("2d"),this.layer=X("div",{class:"mf-layer"}),this.root.append(this.layer),this.mode="menu",this.clock=0,this.fx=[],this.drones=[],this.pods=[],this.parts=[],this.walkers=[],this.cam={x:0,y:200,s:1},this.camT=null,this.userCam=!1,this.ptrs=new Map,this.selCrop="wheat",this.placing=null,this.placeW=1,this.spotsCache=[],this.dirty=!1,this.saveT=0,this.hintT=8,this.hintGap=0,this.idle=0,this.ripeT=0,this.cel=null,this.sizeKey="",this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this._bind(),this.last=performance.now(),this._fonts().then(()=>{this._refit(!0),this.showMenu(),this._loop()})}async _fonts(){try{let t=new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"});await Promise.race([t.load().then(e=>document.fonts.add(e)),new Promise(e=>setTimeout(e,900))])}catch{}}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.cv.width=Math.round(this.cw*this.dpr),this.cv.height=Math.round(this.ch*this.dpr),this.u=Math.min(this.cw,this.ch)/100,this.root.style.setProperty("--u",`${Math.min(this.u,6.2)}px`),this.uu=Math.min(this.u,6.2),this.land=this.cw/this.ch>1.25,this.root.classList.toggle("mf-land",this.land),this.c&&this._refit(!1)}_refit(t){let e=this.c,n=1e9,s=-1e9,r=1e9,a=-1e9;for(let d of ke)if(e.regions[d.id])for(let[p,m]of[[d.x,d.y],[d.x+d.w,d.y],[d.x+d.w,d.y+d.h],[d.x,d.y+d.h]]){let v=(p-m)*32,g=(p+m)*16;n=Math.min(n,v),s=Math.max(s,v),r=Math.min(r,g-50),a=Math.max(a,g+20)}let o=this.land?this.uu*17:this.uu*27,l=this.land?this.uu*3:this.uu*30,c=this.land?this.cw-this.uu*46:this.cw*.96,h=Math.max(60,this.ch-o-l),u=Math.max(.45,Math.min(2.2,Math.min(c/(s-n+40),h/(a-r+20))));this.vy=o+h/2,this.camT={x:(n+s)/2,y:(r+a)/2,s:u},this.userCam=!1,(t||!this.cam.s)&&(this.cam={...this.camT})}_unproject(t,e){let n=(t-this.cw/2)/this.cam.s+this.cam.x,s=(e-this.vy)/this.cam.s+this.cam.y;return[(s/16+n/32)/2,(s/16-n/32)/2]}_pick(t,e){let[n,s]=this._unproject(t,e),r=Math.floor(n),a=Math.floor(s);for(let[o,l]of[[2,!0],[1,!1],[0,!1]]){let c=this.c.bldAt(r+o,a+o);if(c&&(o===0||$c(c.k)&&(o===1||c.w===2)))return{x:r+o,y:a+o,b:c}}return{x:r,y:a,b:null}}_bind(){let t=()=>this.sound.unlock();for(let s of["pointerdown","pointerup","touchend","click","keydown"])this.root.addEventListener(s,t,{capture:!0,passive:!0});let e=this.cv;e.addEventListener("pointerdown",s=>{if(e.setPointerCapture(s.pointerId),this.ptrs.set(s.pointerId,{x:s.clientX,y:s.clientY,x0:s.clientX,y0:s.clientY,t:performance.now(),moved:!1}),this.ptrs.size===2){let[r,a]=[...this.ptrs.values()];this.pinch={d:Math.hypot(r.x-a.x,r.y-a.y),s:this.cam.s};for(let o of this.ptrs.values())o.moved=!0}}),e.addEventListener("pointermove",s=>{let r=this.ptrs.get(s.pointerId);if(!r)return;let a=s.clientX-r.x,o=s.clientY-r.y;if(r.x=s.clientX,r.y=s.clientY,this.ptrs.size===2&&this.pinch){let[l,c]=[...this.ptrs.values()],h=Math.hypot(l.x-c.x,l.y-c.y);this.cam.s=Math.max(.35,Math.min(3,this.pinch.s*h/Math.max(1,this.pinch.d))),this.userCam=!0;return}!r.moved&&Math.hypot(r.x-r.x0,r.y-r.y0)>9&&(r.moved=!0),r.moved&&(this.cam.x-=a/this.cam.s,this.cam.y-=o/this.cam.s,this.userCam=!0,this._clampCam())});let n=s=>{let r=this.ptrs.get(s.pointerId);if(this.ptrs.delete(s.pointerId),this.ptrs.size<2&&(this.pinch=null),r&&!r.moved&&performance.now()-r.t<700&&s.type==="pointerup"){let a=e.getBoundingClientRect();this._tap(s.clientX-a.left,s.clientY-a.top)}};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("wheel",s=>{s.preventDefault(),this.cam.s=Math.max(.35,Math.min(3,this.cam.s*(s.deltaY<0?1.1:.9))),this.userCam=!0},{passive:!1}),this._onVis=()=>{document.hidden?(this.sound.suspend(),this._save(!0)):this.sound.resume()},document.addEventListener("visibilitychange",this._onVis)}_clampCam(){this.cam.x=Math.max(-Kt*32,Math.min(Kt*32,this.cam.x)),this.cam.y=Math.max(-40,Math.min(Kt*32+40,this.cam.y))}_say(t,e=2300){this.hintEl||(this.hintEl=X("div",{class:"mf-hint"}),this.layer.append(this.hintEl)),this.hintEl.textContent=t,this.hintEl.classList.add("show"),clearTimeout(this._hintTo),this._hintTo=setTimeout(()=>this.hintEl.classList.remove("show"),e)}_modal(t,{dismiss:e=!0,onClose:n}={}){this._closeModal();let s=X("div",{class:"mf-dim",onclick:r=>{e&&r.target===s&&this._closeModal()}},t);return this.modalEl=s,this.modalClose=n,this.layer.append(s),s}_closeModal(){if(this.modalEl){this.modalEl.remove(),this.modalEl=null,this.refreshPanel=null;let t=this.modalClose;this.modalClose=null,t&&t()}}_chips(t,e){return Object.entries(t).map(([n,s])=>X("span",{class:`mf-need${e&&e[n]>=s?" ok":""}`},Ee[n],e?`${q.num(Math.min(e[n],s))}/${q.num(s)}`:`\xD7${q.num(s)}`))}showMenu(){this._closeModal(),this._endPlacing(),this.mode="menu",this.sound.setMode(!1),this.layer.replaceChildren(),this.layer.className="mf-layer",this.hintEl=null;let t=Vr(this.rawSave)||this.c.level>1||this.c.count("field")>4||this.started,e=!1,n=X("button",{class:"mf-btn dark",onclick:()=>{if(t&&!e){e=!0,n.textContent=q.t("sure"),this.sound.play("err");return}this._newGame()}},q.t("newgame"));this._modalMenu=X("div",{class:"mf-dim"},X("div",{class:"mf-card"},X("div",{class:"mf-logo"},q.t("title")),X("div",{class:"mf-small"},q.t("how")),X("div",{class:"mf-small"},q.t("how2")),this.c.won?X("div",{class:"mf-small"},"\u{1F3C6} "+q.t("welcome")):X("div",{class:"mf-small"},`\u2B50 ${q.t("level")} ${q.num(this.c.level)}`),X("button",{class:"mf-btn",onclick:()=>{this.sound.play("tap"),this.start()}},t?q.t("cont"):q.t("play")),t?n:null,X("button",{class:"mf-btn dark",onclick:()=>{this._save(!0),this.post({type:"exit"})}},q.t("exit")))),this.layer.append(this._modalMenu),this._soundPill()}_newGame(){this.c=new Gi({seed:(Date.now()&1048575)+1,speed:this.easy?1.3:1}),this.rawSave=null,this.walkers=[],this.drones=[],this.pods=[],this.fx=[],this.cel=null,this._refit(!0),this._save(!0),this.start()}_soundPill(){let t=X("button",{class:"mf-soundpill",onclick:()=>this.sound.unlock()},q.t("sound"));this.layer.append(t);let e=()=>{this.root.isConnected&&(t.style.display=!this.sound.ctx||this.sound.on||this.sound.muted?"none":"block",setTimeout(e,600))};e()}start(){this.mode="play",this.started=!0,this._closeModal(),this.layer.replaceChildren(),this.layer.className="mf-layer",this.hintEl=null,this.sound.setMode(!0),this._buildHud(),this._refit(!1),this._syncWalkers(!0),this.c.levelReady&&this._levelReady(),this.hintT=6}_buildHud(){let t=this.c;this.coinEl=X("span"),this.lvEl=X("span"),this.colEl=X("span"),this.invEl=X("div",{class:"mf-inv"});let e=X("button",{class:"mf-round","aria-label":q.t("menu"),onclick:()=>{this._save(!0),this.showMenu()}},"\u2630");this.layer.append(X("div",{class:"mf-top"},e,X("div",{class:"mf-pill"},this.coinEl),X("button",{class:"mf-pill btn",onclick:()=>this.showTasks()},this.lvEl),X("div",{class:"mf-pill"},this.colEl)),this.invEl,X("button",{class:"mf-round mf-fab","aria-label":q.t("recenter"),onclick:()=>{this._refit(!1),this.sound.play("tap")}},"\u{1F3AF}")),this.cropBtns={};let n=X("div",{class:"mf-rowb"});for(let r of Object.keys(Ce)){let a=X("small"),o=X("button",{class:"mf-bld",onclick:()=>this._selectCrop(r)},X("i",{},Ee[r]),X("span",{},Xe(r)),a);this.cropBtns[r]={b:o,lock:a},n.append(o)}n.append(X("button",{class:"mf-bld",onclick:()=>this._harvestAll()},X("i",{},"\u{1F9FA}"),X("span",{},q.t("harvestAll"))),X("button",{class:"mf-bld",onclick:()=>this._plantAll()},X("i",{},"\u{1F331}"),X("span",{},q.t("plantAll")))),this.ordBadge=X("div",{class:"mf-badge"}),this.taskBadge=X("div",{class:"mf-badge"});let s=X("div",{class:"mf-rowb big"},X("button",{class:"mf-bld",onclick:()=>this.showBuild()},X("i",{},"\u{1F3D7}\uFE0F"),X("span",{},q.t("build"))),X("button",{class:"mf-bld",onclick:()=>this.showOrders()},X("i",{},"\u{1F4E6}"),X("span",{},q.t("orders")),this.ordBadge),X("button",{class:"mf-bld",onclick:()=>this.showTasks()},X("i",{},"\u{1F4CB}"),X("span",{},q.t("tasks")),this.taskBadge));this.dock=X("div",{class:"mf-dock"},n,s),this.layer.append(this.dock),this._soundPill(),this.hudKey=""}_hud(){let t=this.c,e=t.tasks(),n=e.filter(a=>a.done).length,s=JSON.stringify([t.coins,t.level,t.colonists,t.capacity(),t.inv,this.selCrop,e.length,n,t.orders.map(a=>t.canSend(a)),t.won]);if(s===this.hudKey)return;this.hudKey=s,this.coinEl.textContent=`\u{1FA99} ${q.num(Math.floor(t.coins))}`,this.lvEl.textContent=t.won?`\u{1F3C6} ${q.num(t.level)}`:`\u2B50 ${q.num(t.level)}`,this.colEl.textContent=`\u{1F468}\u200D\u{1F680} ${q.num(t.colonists)}/${q.num(t.capacity())}`,this.invEl.replaceChildren(...wn.filter(a=>t.inv[a]>0||t.orderable(a)).map(a=>X("div",{class:"mf-chip"},Ee[a],q.num(t.inv[a]))));for(let[a,o]of Object.entries(this.cropBtns)){let l=t.level>=Ce[a].level;o.b.classList.toggle("sel",l&&this.selCrop===a),o.b.classList.toggle("done",!l),o.lock.textContent=l?"":`\u{1F512} ${q.num(Ce[a].level)}`}let r=t.orders.filter(a=>t.canSend(a)).length;this.ordBadge.style.display=r?"flex":"none",this.ordBadge.textContent=q.num(r),this.taskBadge.style.display=t.won?"none":"flex",this.taskBadge.textContent=`${q.num(n)}/${q.num(e.length)}`,this.refreshPanel&&this.refreshPanel()}_selectCrop(t){if(this.c.level<Ce[t].level){this.sound.play("err"),this._say(`${q.t("lockedCrop")} ${q.num(Ce[t].level)}`);return}this.selCrop=t,this.sound.play("select"),this.hudKey=""}_harvestAll(){this.c.harvestAll()||(this._say(q.t("nothing")),this.sound.play("err")),this._dirty()}_plantAll(){this.c.plantAll(this.selCrop)||(this._say(q.t("nofields")),this.sound.play("err")),this._dirty()}_dirty(){this.dirty=!0,this.idle=0}_tap(t,e){if(this.mode!=="play"||this.modalEl)return;this.idle=0;let n=this.c,s=this._pick(t,e);if(this.placing){this._place(s.x,s.y);return}let r=s.b;if(!r){let a=Hn(s.x,s.y);a>=0&&!n.regions[a]?this._regionDialog(a):this.sound.play("tap");return}switch(r.k){case"field":r.crop&&n.cropReady(r)?n.harvest(r):r.crop?(this.sound.play("tap"),this._say(q.t("growing"),1200)):n.plant(r,this.selCrop)||(this.sound.play("err"),this._say(q.t("lockedCrop")+" "+q.num(Ce[this.selCrop].level)));break;case"pen":{let a=n.tapPen(r);!a.milk&&!a.fed?(this.sound.play("err"),this._say(a.hungryNoFood?q.t("noFood"):q.t("goatsBusy"))):a.hungryNoFood&&this._say(q.t("noFood"));break}case"bakery":case"dairy":case"juicer":{let a=n.tapFactory(r);!a.out&&!a.loaded&&(this.sound.play("err"),this._say(a.missing?`${q.t("needItem")} ${Ee[a.missing]} ${Xe(a.missing)}`:q.t("growing"),1800));break}case"hq":this.showOrders();break;case"home":this.sound.play("tap"),this._say(`\u{1F3E0} ${q.num(Math.min(n.colonists,99))} ${q.t("colonists")}`,1500);break;case"spaceport":this.sound.play("tap"),this._say(n.won?"\u{1F680} "+q.t("welcome"):"\u{1F680}",1800);break;default:break}this._dirty()}_place(t,e){let n=this.placing,s=this.c.build(n,t,e);if(s.ok){n!=="field"&&this._endPlacing(),this._dirty();return}this.sound.play("err"),this._say(s.why==="coins"?`${q.t("needCoins")} (\u{1FA99} ${q.num(s.cost)})`:s.why==="level"?`${q.t("needLevel")} ${q.num(s.level)}`:s.why==="max"?q.t("maxed"):q.t("needSpot"))}_beginPlacing(t){this._closeModal(),this.placing=t,this.placeW=nn[t].w,this._spots(),this.dock.style.display="none",this.placeBar=X("div",{class:"mf-dock"},X("div",{class:"mf-rowb"},X("button",{class:"mf-btn alt",style:"width:auto;flex:1;max-width:calc(var(--u)*40)",onclick:()=>this._endPlacing()},q.t("cancel")),X("button",{class:"mf-btn",style:"width:auto;flex:1;max-width:calc(var(--u)*40)",onclick:()=>this._endPlacing()},q.t("done")))),this.layer.append(this.placeBar),this._say(`${Ee[t]} ${q.t("placeHint")}`,3500)}_spots(){this.spotsCache=this.placing?this.c.spots(this.placing):[]}_endPlacing(){this.placing=null,this.spotsCache=[],this.placeBar&&(this.placeBar.remove(),this.placeBar=null),this.dock&&(this.dock.style.display="")}_regionDialog(t){let e=ke[t],n=this.c;if(n.level<e.level){this.sound.play("err"),this._say(`${q.t("regionAt")} ${q.num(e.level)}`);return}let s=n.coins>=e.cost;this._modal(X("div",{class:"mf-card"},X("div",{class:"mf-title"},`\u{1F5FA}\uFE0F ${Cr(Ko[t])}`),X("div",{class:"mf-small"},q.t("openRegion")),X("div",{class:"mf-pill"},`\u{1FA99} ${q.num(e.cost)}`),X("button",{class:`mf-btn${s?"":" dark"}`,onclick:()=>{n.unlockRegion(t).ok?(this._closeModal(),this._dirty()):(this.sound.play("err"),this._say(q.t("needCoins")))}},q.t("open")),X("button",{class:"mf-btn dark",onclick:()=>this._closeModal()},q.t("cancel"))))}showBuild(){if(this.mode!=="play")return;let t=this.c,e=()=>{let r=X("div",{class:"mf-list"});for(let l of Object.keys(nn)){let c=nn[l],h=t.costOf(l),u=t.level<c.level,d=t.count(l)>=c.max,p=!u&&!d&&t.coins>=h;r.append(X("div",{class:`mf-item${u||d?" dim":""}`},X("i",{},Ee[l]),X("div",{class:"grow"},Xe(l),X("small",{},u?`\u{1F512} ${q.t("lockedLevel")} ${q.num(c.level)}`:`${q.t("owned")}: ${q.num(t.count(l))}`)),d?X("span",{},"\u2713"):X("button",{class:`mf-mini${p?"":" off"}`,onclick:()=>{u?(this.sound.play("err"),this._say(`${q.t("needLevel")} ${q.num(c.level)}`)):p?this._beginPlacing(l):(this.sound.play("err"),this._say(q.t("needCoins")))}},`\u{1FA99} ${q.num(h)}`)))}let a=t.goatCost(),o=t.level<1;return r.append(X("div",{class:"mf-item"},X("i",{},"\u{1F410}"),X("div",{class:"grow"},Xe("goat"),X("small",{},`${q.t("owned")}: ${q.num(t.goatCount())}`)),X("button",{class:`mf-mini${t.coins>=a&&!o?"":" off"}`,onclick:()=>{let l=t.buyGoat();l.ok?(this._dirty(),this.refreshPanel&&this.refreshPanel()):(this.sound.play("err"),this._say(l.why==="pen"?q.t("needPen"):q.t("needCoins")))}},`\u{1FA99} ${q.num(a)}`))),r},n=X("div",{class:"mf-card"}),s=()=>n.replaceChildren(X("div",{class:"mf-title"},"\u{1F3D7}\uFE0F "+q.t("buildTitle")),e(),X("button",{class:"mf-btn dark",onclick:()=>this._closeModal()},q.t("close")));s(),this._modal(n),this.refreshPanel=s}showOrders(){if(this.mode!=="play")return;let t=this.c,e=X("div",{class:"mf-card"}),n=()=>{let s=X("div",{class:"mf-list"});for(let r of t.orders){let a=t.canSend(r);s.append(X("div",{class:"mf-item"},X("i",{},"\u{1F4E6}"),X("div",{class:"grow"},this._chips(r.need,t.inv),X("small",{},`${q.t("reward")}: \u{1FA99} ${q.num(r.reward)}`)),X("button",{class:`mf-mini${a?"":" off"}`,onclick:()=>this._send(r.id)},a?q.t("send"):q.t("need"))))}e.replaceChildren(X("div",{class:"mf-title"},"\u{1F4E6} "+q.t("ordersTitle")),s,X("button",{class:"mf-btn dark",onclick:()=>this._closeModal()},q.t("close")))};n(),this._modal(e),this.refreshPanel=n}_send(t){if(!this.c.sendOrder(t).ok){this.sound.play("err"),this._say(q.t("need"));return}this._closeModal(),this._dirty()}showTasks(){if(this.mode!=="play")return;let t=this.c,e=X("div",{class:"mf-card"}),n=()=>{if(t.won){e.replaceChildren(X("div",{class:"mf-title"},"\u{1F3C6} "+q.t("allDone")),X("div",{class:"mf-small"},q.t("welcomeText")),X("button",{class:"mf-btn dark",onclick:()=>this._closeModal()},q.t("close")));return}let s=X("div",{class:"mf-list"});for(let r of t.tasks())s.append(X("div",{class:`mf-item${r.done?" dim":""}`},X("i",{},r.done?"\u2705":"\u{1F3AF}"),X("div",{class:"grow"},Jc(r),X("div",{class:"mf-prog"},X("b",{style:`width:${Math.round(r.v/r.n*100)}%`}))),X("span",{},`${q.num(r.v)}/${q.num(r.n)}`)));e.replaceChildren(X("div",{class:"mf-title"},`\u2B50 ${q.t("level")} ${q.num(t.level)}`),X("div",{class:"mf-small"},Cr(jc[t.level-1])),s,X("button",{class:"mf-btn dark",onclick:()=>this._closeModal()},q.t("close")))};n(),this._modal(e),this.refreshPanel=n}_levelReady(){if(this.modalEl&&this.modalEl!==this._modalMenu&&this.levelModal)return;let t=this.c,e=t.level>=Wi;this.sound.play("ready");let n=wr[Math.min(t.level,Wi-1)],s=X("div",{class:"mf-card"},X("div",{class:"mf-title"},e?`\u{1F389} ${q.t("finalTitle")}`:`\u{1F389} ${q.t("levelDone")} ${q.num(t.level)}`),X("div",{class:"mf-small"},q.t(t.gender==="girl"?"win_f":"win_m")),e?X("div",{class:"mf-small"},q.t("finalText")):X("div",{class:"mf-small"},`${q.t("newIn")}:`),e?null:X("div",{class:"mf-list"},(n.unlock.length?n.unlock:[]).map(r=>X("div",{class:"mf-item"},Qc(r)))),X("div",{class:"mf-pill"},`${q.t("bonus")}: \u{1FA99} ${q.num(Tr(t.level))}`),X("button",{class:"mf-btn",onclick:()=>{this.levelModal=!1,this._closeModal(),t.advance(),this._dirty()}},e?q.t("shuttleBtn"):`${q.t("nextLevel")} ${q.num(t.level+1)}`));this.levelModal=!0,this._modal(s,{dismiss:!1})}_win(){this._modal(X("div",{class:"mf-card"},X("div",{class:"mf-title"},"\u{1F680} "+q.t("welcome")),X("div",{class:"mf-small"},q.t("welcomeText")),X("div",{class:"mf-pill"},`\u{1F468}\u200D\u{1F680} ${q.num(this.c.colonists)}`),X("button",{class:"mf-btn",onclick:()=>{this._closeModal(),this.cel=null,this.layer.classList.remove("cel"),this._refit(!1),this._save(!0)}},q.t("keep")),X("button",{class:"mf-btn dark",onclick:()=>{this._closeModal(),this.cel=null,this.layer.classList.remove("cel"),this._save(!0),this.showMenu()}},q.t("menu"))),{dismiss:!1})}_loop(){let t=e=>{if(!this.root.isConnected)return;let n=Math.min(.05,(e-this.last)/1e3);this.last=e,this.clock+=n,this.mode==="play"&&this._update(n),this._anim(n),eh(this),this.raf=requestAnimationFrame(t)};this.raf=requestAnimationFrame(t)}_fxAt(t,e,n){this.fx.push({gx:t+.5,gy:e+.5,t:0,text:n})}_burst(t,e,n,s){for(let r=0;r<n;r++){let a=Math.random()*6.283,o=40+Math.random()*160;this.parts.push({x:t,y:e,vx:Math.cos(a)*o,vy:Math.sin(a)*o-40,col:s[r%s.length],t:0,life:.9+Math.random()*.6,r:.6+Math.random()*.8})}}_update(t){let e=this.c;for(let n of e.step(t))this._event(n);this.idle+=t,this.saveT+=t,this.dirty&&this.saveT>3&&this._save(!1),this.saveT>15&&this._save(!1),this._hud(),this.placing&&this._spots(),this.hintT-=t,this.hintT<=0&&this.idle>6&&!this.modalEl&&!this.placing&&(this.hintT=14,e.blds.some(s=>s.k==="field"&&e.cropReady(s))?this._say(q.t("tutRipe"),3500):e.orders.some(s=>e.canSend(s))?this._say(q.t("tutOrder"),3500):e.blds.some(s=>s.k==="field"&&!s.crop)&&e.level<3?this._say(q.t("tutPlant"),3500):e.blds.some(s=>s.k==="pen"&&s.goats.some(r=>r.s==="hungry"))&&e.inv.wheat>0&&e.level<4&&this._say(q.t("tutGoat"),3500))}_event(t){let e=this.sound,n=this.c;switch(t.type){case"plant":e.play("plant");break;case"harvest":e.play("harvest"),this._fxAt(t.x,t.y,`+${q.num(t.n)} ${Ee[t.crop]}`);break;case"ripe":this.clock-this.ripeT>.7&&(this.ripeT=this.clock,e.play("ripe"));break;case"milk":e.play("milk"),this._fxAt(t.x,t.y,`+${q.num(t.n)} \u{1F95B}`);break;case"feed":e.play("feed");break;case"milkready":e.play("goat");break;case"load":e.play("load");break;case"made":e.play("harvest"),this._fxAt(t.x,t.y,`+${q.num(t.n)} ${Ee[t.good]}`);break;case"done":e.play("done");break;case"goat":e.play("goat"),this._fxAt(t.x,t.y,"\u{1F410} +1");break;case"build":e.play("build"),this._fxAt(t.x,t.y,Ee[t.kind]),this._burst(..._t(this,t.x+.5,t.y+.5,6),14,["#ffe08a","#fff","#ff9a5a"]),(t.kind==="home"||t.kind==="field")&&(this.hudKey="");break;case"region":e.play("region"),this._refit(!1);{let s=ke[t.id];this._burst(..._t(this,s.x+s.w/2,s.y+s.h/2,6),30,["#ffe08a","#7af0b0","#fff","#ff8aa8"])}break;case"deliver":e.play("drone"),setTimeout(()=>e.play("coin"),800),this.drones.push({t:0,dur:2.2,reward:t.reward}),setTimeout(()=>this.fx.push({gx:sn.x+1,gy:sn.y+1,t:0,text:`+${q.num(t.reward)} \u{1FA99}`}),900);break;case"colonist":e.play("colonist");{let s=n.blds.filter(a=>a.k==="home"),r=s[(t.n-1)%Math.max(1,s.length)];r&&this.pods.push({gx:r.x+.5,gy:r.y+1.4,t:0})}break;case"levelready":this._levelReady();break;case"level":e.play("levelup"),this._refit(!1),this._burst(this.cw/2,this.ch/3,40,["#ffe08a","#7af0b0","#fff","#ff8aa8"]),this.hudKey="";break;case"shuttle":this._startCelebration();break;default:break}this._dirty()}_startCelebration(){let t=this.c.blds.find(e=>e.k==="spaceport");this.cel={t:0,fw:0,fin:!1},this.layer.classList.add("cel"),this.sound.play("rumble"),this._endPlacing(),t&&(this.camT={x:(t.x+1-(t.y+1))*32,y:(t.x+1+(t.y+1))*16-20,s:Math.min(2.2,this.camT.s*1.5)}),this.userCam=!1}_syncWalkers(t){let e=Math.min(this.c.colonists,10),n=()=>{for(let s=0;s<40;s++){let r=Math.floor(Math.random()*Kt),a=Math.floor(Math.random()*Kt);if(this.c.regions[Hn(r,a)]&&!this.c.bldAt(r,a))return[r+.5,a+.5]}return[5.5,6.5]};for(;this.walkers.length<e;){let[s,r]=n();this.walkers.push({gx:s,gy:r,tx:s,ty:r,ph:Math.random()*6,wait:Math.random()*2,col:["#ff7a5a","#5ab0ff","#ffd23a","#7ae08a","#c88aff"][this.walkers.length%5],free:n})}this.walkerWant=e}_anim(t){let e=this.cam.s;if(this.camT&&!this.userCam){let n=Math.min(1,t*4);this.cam.x+=(this.camT.x-this.cam.x)*n,this.cam.y+=(this.camT.y-this.cam.y)*n,this.cam.s+=(this.camT.s-this.cam.s)*n}this.mode==="play"&&this._syncWalkers(!1);for(let n of this.walkers){if(n.wait-=t,n.wait>0)continue;let s=n.tx-n.gx,r=n.ty-n.gy,a=Math.hypot(s,r);if(a<.05){let[o,l]=n.free();n.tx=o,n.ty=l,n.wait=1+Math.random()*3}else{let o=Math.min(a,t*.7);n.gx+=s/a*o,n.gy+=r/a*o,n.ph+=t*10}}for(let n of this.fx)n.t+=t*.8;this.fx=this.fx.filter(n=>n.t<1);for(let n of this.drones)n.t+=t;this.drones=this.drones.filter(n=>n.t<n.dur);for(let n of this.pods)n.t+=t;this.pods=this.pods.filter(n=>n.t<1.4);for(let n of this.parts)n.t+=t,n.x+=n.vx*t,n.y+=n.vy*t,n.vy+=220*t;if(this.parts=this.parts.filter(n=>n.t<n.life),this.cel){let n=this.cel,s=n.t;if(n.t+=t,s<5.4&&n.t>=5.4){this.sound.play("land");let r=this.c.blds.find(a=>a.k==="spaceport");r&&this._burst(..._t(this,r.x+1,r.y+1,4),36,["#f6e8d8","#e8b898","#fff"])}if(n.t>5.6&&(n.fw-=t,n.fw<=0)){n.fw=.45,this.sound.play("firework");let r=this.cw*(.15+Math.random()*.7),a=this.ch*(.12+Math.random()*.3),o=[["#ffe08a","#fff"],["#ff8aa8","#ffd0e0"],["#7af0b0","#d0fff0"],["#8ac8ff","#fff"]][Math.floor(Math.random()*4)];this._burst(r,a,36,o)}n.t>8&&!n.fin&&(n.fin=!0,this.sound.play("win"),this._win())}}_save(t){!t&&!this.dirty&&this.saveT<15||(this.dirty=!1,this.saveT=0,this.rawSave=this.c.toSave(),this.post({type:"save",save:this.rawSave}))}pause(){this.sound.suspend(),this._save(!0)}dispose(){this._save(!0),cancelAnimationFrame(this.raf),this.sound.dispose(),this.ro&&this.ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),this.root.remove()}},el={start(i,t,e){let n=new tl(i,t||{},e);return el.last=n,{dispose:()=>n.dispose(),pause:()=>n.pause()}}};window.MarsFarm=el;var AA=el;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
