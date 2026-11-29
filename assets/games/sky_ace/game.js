(()=>{function _o(i){let t=i>>>0||1;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var jn=(i,t,e)=>i<t?t:i>e?e:i,nr={scout:{r:5,hp:2,score:100,coins:1,fire:"aim1"},black:{r:5.5,hp:4,score:200,coins:2,fire:"spread3"},drone:{r:5,hp:3,score:150,coins:2,fire:"aim1"},bomber:{r:9,hp:12,score:500,coins:5,fire:"ring"}};var Qn={dmg:{max:5,cost:[40,90,160,260,400]},rate:{max:5,cost:[40,90,160,260,400]},hp:{max:5,cost:[30,70,130,210,320]},magnet:{max:5,cost:[30,60,110,180,280]},bomb:{max:5,cost:[50,100,170,270,420]}},Ki=[{id:"sunny",cost:0},{id:"berry",cost:120},{id:"mint",cost:160},{id:"sky",cost:200},{id:"gold",cost:400}],xc=["blimp","ufo","fortress","blimp","ufo","fortress","blimp","fortress"];function yc(i){let t=jn(i,1,8)-1;return{n:t+1,hpMul:1+.14*t,bspeed:34+3.2*t,waves:6+t+1,interval:5.6-.25*t,fireEvery:Math.max(1.9,3.6-.22*t),fireChance:Math.min(.85,.3+.08*t),vy:22+1.6*t,bossHp:80+36*t,boss:xc[t]}}function Cc(i,t=1){let e=yc(i),n=_o(e.n*977+t*31),s=[],r=["line","v"];e.n>=2&&r.push("sine","hover"),e.n>=3&&r.push("twins"),e.n>=4&&r.push("bomber");let a=["double","x2","shield","magnet","bomb","heal"],o=0;for(let l=0;l<e.waves;l++){let c=2+l*e.interval,h=l===0?"line":r[Math.floor(n()*r.length)];l===e.waves-1&&e.n>=3&&(h="hover");let u=e.n>=3&&n()<.35+.05*e.n?"black":"scout",f=l%2===1?o===0?"double":a[Math.floor(n()*a.length)]:null;f&&o++;let g=m=>{let p=l>0&&n()<e.fireChance;s.push({t:c,type:m.type||u,x0:m.x0,y0:m.y0,vy:m.vy||e.vy,amp:m.amp||0,freq:m.freq||1.2,ph:m.ph||0,mode:m.mode||"down",stopY:m.stopY||.2,stay:m.stay||6,fireEvery:p?e.fireEvery*(.9+n()*.3):0,fireStart:1.4+n()*1.2,drop:null})},A=s.length;if(h==="line"){let m=3+(e.n>3?1:0)+(e.n>6?1:0);for(let p=0;p<m;p++)g({x0:50+(p-(m-1)/2)*18,y0:-8})}else if(h==="v")for(let p=0;p<5;p++)g({x0:50+(p-2)*14,y0:-8-Math.abs(p-2)*7});else if(h==="sine"){let m=4+(e.n>5?1:0),p=25+n()*50;for(let d=0;d<m;d++)g({x0:p,y0:-8-d*10,amp:22,freq:1.1,ph:0})}else if(h==="hover"){let m=3+(e.n>4?1:0);for(let p=0;p<m;p++)g({type:"drone",x0:50+(p-(m-1)/2)*24,y0:-8,mode:"hover",stopY:.17+p%2*.07,amp:10,freq:.9,ph:p,vy:30})}else h==="twins"?(g({x0:25,y0:-8,amp:12,ph:0}),g({x0:75,y0:-8,amp:12,ph:Math.PI}),g({x0:25,y0:-22,amp:12,ph:0}),g({x0:75,y0:-22,amp:12,ph:Math.PI})):h==="bomber"&&(g({type:"bomber",x0:50,y0:-12,vy:13,amp:20,freq:.6}),g({type:"scout",x0:20,y0:-10}),g({type:"scout",x0:80,y0:-10}));f&&(s[A].drop=f)}return{sp:e,spawns:s,lastT:2+(e.waves-1)*e.interval}}function vc(i){return{blimp:{r:17},ufo:{r:16},fortress:{r:19}}[i]}function ji(i){let t=i&&typeof i=="object"?i:{},e=(c,h,u,f)=>(c=Number(c),Number.isFinite(c)?Math.min(u,Math.max(h,Math.floor(c))):f),n={},s={},r=0;for(let c=1;c<=8;c++)n[c]=e(t.stars&&t.stars[c],0,3,0),s[c]=e(t.best&&t.best[c],0,99999999,0),n[c]>0&&(r=c);let a={};for(let c of Object.keys(Qn))a[c]=e(t.up&&t.up[c],0,Qn[c].max,0);let o=["sunny"];if(Array.isArray(t.owned))for(let c of t.owned)Ki.some(h=>h.id===c)&&!o.includes(c)&&o.push(c);let l=o.includes(t.skin)?t.skin:"sunny";return{coins:e(t.coins,0,9999999,0),stars:n,best:s,unlocked:Math.max(e(t.unlocked,1,8,1),Math.min(8,r+1)),up:a,owned:o,skin:l,muted:!!t.muted,tutorial:!!t.tutorial,lang:t.lang==="en"?"en":t.lang==="ar"?"ar":null}}function ir(i,t){let e=Qn[t],n=i.up[t];return n>=e.max?null:e.cost[n]}function Io(i,t){let e=ir(i,t);return e===null||i.coins<e?null:{...i,coins:i.coins-e,up:{...i.up,[t]:i.up[t]+1}}}function Mo(i,t){let e=Ki.find(n=>n.id===t);return!e||i.owned.includes(t)||i.coins<e.cost?null:{...i,coins:i.coins-e.cost,owned:[...i.owned,t],skin:t}}function _c(i){return i>=.7?3:i>=.35?2:1}function bo(i,t,e){let n=ji(i);return n.coins+=e.coins|0,e.won&&(n.stars[t]=Math.max(n.stars[t],e.stars),n.best[t]=Math.max(n.best[t],e.score|0),n.unlocked=Math.min(8,Math.max(n.unlocked,t+1))),n}function So(i){let t=i.up;return{dmg:1+.25*t.dmg,fireInt:.22-.018*t.rate,maxHp:100+12*t.hp,magnet:14+6*t.magnet,bombCd:14-1.2*t.bomb}}var Vi=class{constructor(t={}){this.stage=jn(t.stage||1,1,8),this.H=t.H||200,this.easy=!!t.easy,this.save=ji(t.save),this.st=So(this.save);let e=Cc(this.stage,t.seed||1);this.sp=e.sp,this.spawns=e.spawns,this.lastT=e.lastT,this.si=0,this.rnd=_o((t.seed||1)*7919+this.stage),this.bs=this.sp.bspeed*(this.easy?.8:1),this.time=0,this.nid=1,this.state="play",this.ev=[],this.p={x:50,y:this.H-30,vx:0,hp:this.st.maxHp,maxHp:this.st.maxHp,inv:1,fireT:.3,double:0,shield:0,shieldHits:0,magnet:0,x2:0,bombCd:0,bombInv:0},this.enemies=[],this.ebul=[],this.pbul=[],this.caps=[],this.coins=[],this.boss=null,this.score=0,this.coinsGot=0,this.kills=0,this.bossAt=null,this.clearT=0,this.loseT=0,this.result=null,this.bombs=0}get mult(){return this.p.x2>0?2:1}setH(t){this.H=t,this.p.y=jn(this.p.y,t*.38,t-12)}_e(t,e={}){this.ev.push({type:t,...e})}addScore(t){let e=this.mult;return this.score+=t*e,t*e}step(t,e={}){this.ev=[];let n=t;for(;n>1e-9;){let s=Math.min(n,.016666666666666666);this._step(s,e),n-=s,e={...e,bomb:!1}}return this.ev}_step(t,e){var a,o;if(this.state==="clear"||this.state==="lose")return;this.time+=t;let n=this.p,s=this.H;if(this.state==="play"||this.state==="clearing"){if(this.state==="play"||this.state==="clearing"){let l=jn((a=e.tx)!=null?a:n.x,6,94),c=jn((o=e.ty)!=null?o:n.y,s*.38,s-12),h=l-n.x,u=c-n.y,f=Math.hypot(h,u),g=Math.min(f,140*t),A=n.x;f>1e-6&&(n.x+=h/f*g,n.y+=u/f*g),n.vx=(n.x-A)/t}n.inv=Math.max(0,n.inv-t),n.bombInv=Math.max(0,n.bombInv-t);for(let l of["double","shield","magnet","x2"])n[l]=Math.max(0,n[l]-t);if(n.shield<=0&&(n.shieldHits=0),n.bombCd=Math.max(0,n.bombCd-t),e.bomb&&this.useBomb(),n.fireT-=t,n.fireT<=0&&this.state==="play"){n.fireT+=this.st.fireInt,n.fireT<0&&(n.fireT=this.st.fireInt);let l=this.st.dmg;this.pbul.push({x:n.x-2.2,y:n.y-6,vx:0,vy:-170,dmg:l},{x:n.x+2.2,y:n.y-6,vx:0,vy:-170,dmg:l}),n.double>0&&this.pbul.push({x:n.x-4,y:n.y-4,vx:-16,vy:-165,dmg:l},{x:n.x+4,y:n.y-4,vx:16,vy:-165,dmg:l}),this._e("shot")}}if(this.state==="play"){for(;this.si<this.spawns.length&&this.spawns[this.si].t<=this.time;)this._spawn(this.spawns[this.si++]);!this.boss&&!this.bossAt&&this.si>=this.spawns.length&&(this.enemies.length===0||this.time>this.lastT+16)&&(this.bossAt=this.time+1.5),!this.boss&&this.bossAt&&this.time>=this.bossAt&&this._spawnBoss()}for(let l of this.enemies)this._moveEnemy(l,t);for(let l of this.enemies)this.state==="play"&&this._enemyFire(l,t);this.boss&&(this._moveBoss(this.boss,t),this.state==="play"&&this._bossAI(this.boss,t)),this.enemies=this.enemies.filter(l=>l.hp>0&&l.y<this.H+14);for(let l of this.pbul)l.x+=l.vx*t,l.y+=l.vy*t;for(let l of this.pbul){if(l.dead)continue;for(let h of this.enemies){if(h.hp<=0)continue;let u=h.r+1.6;if((l.x-h.x)**2+(l.y-h.y)**2<u*u&&h.y>-4){l.dead=!0,this._hurt(h,l.dmg);break}}let c=this.boss;if(!l.dead&&c&&c.hp>0&&c.y>-8){let h=c.r+1.6;(l.x-c.x)**2+(l.y-c.y)**2<h*h&&(l.dead=!0,this._hurtBoss(c,l.dmg))}}this.pbul=this.pbul.filter(l=>!l.dead&&l.y>-10&&l.x>-10&&l.x<110);for(let l of this.ebul)l.x+=l.vx*t,l.y+=l.vy*t,l.age+=t;if(this.state!=="lose")for(let l of this.ebul)l.dead||n.inv>0||n.bombInv>0||(l.x-n.x)**2+(l.y-n.y)**2<(l.r+2.8)**2&&(l.dead=!0,this._damagePlayer(this.easy?6:10,"bullet",l.age));if(this.ebul=this.ebul.filter(l=>!l.dead&&l.y<s+10&&l.y>-20&&l.x>-10&&l.x<110),this.state==="play"&&n.inv<=0&&n.bombInv<=0){for(let c of this.enemies)if(c.hp>0&&c.y>0&&(c.x-n.x)**2+(c.y-n.y)**2<(c.r+4)**2){this._damagePlayer(this.easy?9:15,"ram",99),c.hp=0,this._kill(c,!0);break}let l=this.boss;n.inv<=0&&l&&l.hp>0&&(l.x-n.x)**2+(l.y-n.y)**2<(l.r*.8+3)**2&&this._damagePlayer(this.easy?9:15,"ram",99)}for(let l of this.caps)l.age+=t,l.y+=18*t,l.x+=Math.sin(l.age*2)*6*t;for(let l of this.caps)!l.dead&&(l.x-n.x)**2+(l.y-n.y)**2<8*8&&(l.dead=!0,this._power(l.kind));this.caps=this.caps.filter(l=>!l.dead&&l.y<s+10);let r=this.state==="clearing"?999:n.magnet>0?55:this.st.magnet;for(let l of this.coins){l.age+=t;let c=Math.hypot(n.x-l.x,n.y-l.y);if(c<r){let h=90+(r>100?100:0);l.x+=(n.x-l.x)/(c||1)*h*t,l.y+=(n.y-l.y)/(c||1)*h*t}else l.y+=22*t;if(c<6.5){l.dead=!0,this.coinsGot+=l.v;let h=this.addScore(10);this._e("coin",{x:l.x,y:l.y,score:h})}}this.coins=this.coins.filter(l=>!l.dead&&l.y<s+10),this.state==="clearing"&&(this.clearT-=t,this.clearT<=0&&this._finish(!0)),this.state==="losing"&&(this.loseT-=t,this.loseT<=0&&this._finish(!1))}_finish(t){let e=this.p.hp/this.p.maxHp;this.state=t?"clear":"lose",this.result={won:t,stars:t?_c(e):0,score:this.score,coins:this.coinsGot,hpFrac:Math.max(0,e),kills:this.kills},this._e(t?"stageClear":"lose",this.result)}useBomb(){let t=this.p;if(t.bombCd>0||this.state!=="play")return!1;t.bombCd=this.st.bombCd,t.bombInv=.6,this.bombs++;let e=this.ebul.length;this.ebul=[];for(let n of this.enemies)n.y>-6&&this._hurt(n,12);return this.boss&&this.boss.hp>0&&this.boss.y>-8&&(this.boss.charge=0,this.boss.pending=null,this._hurtBoss(this.boss,30)),this.addScore(5*e),this._e("bomb",{x:t.x,y:t.y,cleared:e}),!0}_power(t){let e=this.p;t==="double"?e.double=10:t==="shield"?(e.shield=9,e.shieldHits=3):t==="magnet"?e.magnet=10:t==="x2"?e.x2=10:t==="bomb"?e.bombCd=0:t==="heal"&&(e.hp=Math.min(e.maxHp,e.hp+30)),this._e("power",{kind:t,x:e.x,y:e.y})}_damagePlayer(t,e,n){let s=this.p;if(s.shield>0&&s.shieldHits>0){s.shieldHits--,s.shieldHits<=0&&(s.shield=0),s.inv=.5,this._e("shield",{x:s.x,y:s.y});return}s.hp-=t,s.inv=1,this._e("hit",{src:e,age:n,dmg:t,x:s.x,y:s.y}),s.hp<=0&&(s.hp=0,this.state="losing",this.loseT=1.6,this.ebul=[],this._e("down",{x:s.x,y:s.y}))}_spawn(t){let e=nr[t.type],n={id:this.nid++,type:t.type,x:t.x0,y:t.y0,vx:0,vy:0,r:e.r,hp:e.hp*this.sp.hpMul,maxHp:e.hp*this.sp.hpMul,age:0,s:t,charge:0,lock:null,next:t.fireEvery?t.fireStart:1e9,warnAt:0,flash:0,drop:t.drop};this.enemies.push(n)}_posOf(t,e){let n=t.s,s=n.x0+n.amp*Math.sin(n.freq*e+n.ph),r;if(n.mode==="hover"){let a=n.stopY*this.H,o=Math.max(0,(a-n.y0)/n.vy);e<o?r=n.y0+n.vy*e:e<o+n.stay?r=a+2*Math.sin(e*2):r=a+30*(e-o-n.stay)}else r=n.y0+n.vy*e;return{x:jn(s,4,96),y:r}}_moveEnemy(t,e){let n=t.x,s=t.y;t.age+=e;let r=this._posOf(t,t.age);t.x=r.x,t.y=r.y,t.vx=(t.x-n)/e,t.vy=(t.y-s)/e,t.flash=Math.max(0,t.flash-e)}_hurt(t,e){t.hp-=e,t.flash=.1,t.hp<=0&&this._kill(t,!1)}_kill(t,e){let n=nr[t.type];this.kills++;let s=this.addScore(n.score);this._e("kill",{x:t.x,y:t.y,kind:t.type,score:s,chute:this.rnd()<.5,ram:e});for(let r=0;r<n.coins;r++)this.coins.push({x:t.x+(this.rnd()-.5)*8,y:t.y+(this.rnd()-.5)*6,v:2,age:0});t.drop&&this.caps.push({x:t.x,y:t.y,kind:t.drop,age:0}),t.hp=0,t.charge=0}_bullet(t,e,n,s,r=2.2){this.ebul.length>160||this.ebul.push({x:t,y:e,vx:Math.sin(n)*s,vy:Math.cos(n)*s,r,age:0})}_enemyFire(t,e){if(!t.s.fireEvery||t.hp<=0)return;let n=this.p,s=nr[t.type];if(t.charge>0){if(t.charge-=e,t.charge<=.25&&!t.lock&&(t.lock={x:n.x,y:n.y}),t.charge<=0){let r=this.time-t.warnAt,a=t.lock||{x:n.x,y:n.y},o=Math.atan2(a.x-t.x,a.y-t.y),l=this.bs*(t.type==="drone"?.85:1);if(s.fire==="aim1")this._bullet(t.x,t.y+t.r,o,l);else if(s.fire==="spread3")for(let c of[-.22,0,.22])this._bullet(t.x,t.y+t.r,o+c,l*.95);else for(let c=0;c<7;c++)this._bullet(t.x,t.y+t.r,-1.2+c*.4,l*.8,2.6);this._e("fire",{id:t.id,lead:r}),t.lock=null,t.next=t.age+t.s.fireEvery*(this.easy?1.5:1)}return}t.age>=t.next&&t.y>4&&t.y<n.y-28&&this.state==="play"&&(t.charge=.65+.02,t.warnAt=this.time,t.lock=null,this._e("warn",{id:t.id,x:t.x,y:t.y}))}_spawnBoss(){let t=this.sp.boss,e=vc(t),n=this.sp.bossHp*(this.easy?.8:1);this.boss={kind:t,x:50,y:-30,vx:0,r:e.r,hp:n,maxHp:n,phase:0,age:0,cd:3,charge:0,pending:null,lock:null,inv:0,flash:0,gap:50,warnAt:0,entered:!1},this._e("boss",{kind:t})}_moveBoss(t,e){t.age+=e,t.flash=Math.max(0,t.flash-e),t.inv=Math.max(0,t.inv-e);let n=this.H*.25,s=t.x;t.y<n?t.y+=14*e:t.entered=!0,t.hp>0&&(t.x=50+28*Math.sin(t.age*(.45+.04*this.stage))),t.vx=(t.x-s)/e}_hurtBoss(t,e){if(t.inv>0||t.hp<=0||!t.entered)return;if(t.hp-=e,t.flash=.08,this._e("bossHit",{x:t.x,y:t.y}),t.hp<=0){t.hp=0,this._bossDown(t);return}let n=t.hp/t.maxHp,s=n<.33?2:n<.66?1:0;s>t.phase&&(t.phase=s,t.inv=1,t.charge=0,t.pending=null,t.cd=2,this.ebul=[],this._e("bossPhase",{phase:s}))}_bossDown(t){this.ebul=[],this.enemies.forEach(e=>{e.hp>0&&(e.hp=0)}),this.addScore(5e3),this.kills++;for(let e=0;e<25;e++)this.coins.push({x:t.x+(this.rnd()-.5)*30,y:t.y+(this.rnd()-.5)*16,v:2,age:0});this._e("bossDown",{x:t.x,y:t.y}),this.state="clearing",this.clearT=2.8,this.p.inv=99}_bossAI(t,e){if(!t.entered||t.hp<=0||t.inv>.5)return;let n=this.p;if(t.charge>0){t.charge-=e,t.charge<=.25&&!t.lock&&(t.lock={x:n.x,y:n.y}),t.charge<=0&&this._bossFire(t);return}if(t.cd-=e,t.cd>0)return;let s=[["aim3"],["aim3","ring","summon"],["aim3","curtain","ring"]],r=s[t.phase][Math.floor(this.rnd()*s[t.phase].length)];t.pending=r,t.charge=(r==="curtain"?1.1:.65)+.02,t.warnAt=this.time,t.lock=null,t.gap=20+this.rnd()*60,this._e("warn",{id:0,x:t.x,y:t.y,boss:r,gap:t.gap})}_bossFire(t){let e=t.pending,n=this.time-t.warnAt,s=this.bs*.9,r=t.lock||this.p,a=Math.atan2(r.x-t.x,r.y-t.y),o=t.y+t.r*.6;if(e==="aim3")for(let l of[-.25,0,.25])this._bullet(t.x,o,a+l,s,2.6);else if(e==="ring")for(let l=0;l<12;l++)this._bullet(t.x,o,-1.45+l*(2.9/11),s*.8,2.6);else if(e==="curtain"){for(let l=4;l<=96;l+=8)if(Math.abs(l-t.gap)>15)this._bullet(l,o,0,s*.75,2.6);else if(e==="summon")for(let c=0;c<2;c++)this.spawns.splice(this.si,0,{t:this.time,type:"drone",x0:t.x+(c?22:-22),y0:t.y,vy:30,amp:8,freq:1,ph:c,mode:"hover",stopY:.32,stay:5,fireEvery:this.sp.fireEvery*1.3,fireStart:2,drop:null})}this._e("fire",{id:0,lead:n,boss:e}),t.pending=null,t.lock=null,t.cd=Math.max(1.2,[2.6,2.2,1.8][t.phase]-this.stage*.08)*(this.easy?1.5:1)}};function Eo(i){let t=i.p,e=i.H;if(i.state!=="play"&&i.state!=="clearing")return{tx:t.x,ty:t.y};let n=[e-24,e-44,e-64],s=i.ebul.filter(u=>u.y>t.y-100&&u.y<t.y+20),r=i.enemies.filter(u=>u.hp>0&&u.y>t.y-100).map(u=>({x:u.x,y:u.y,vx:u.vx,vy:u.vy,r:u.r}));i.boss&&i.boss.hp>0&&r.push({x:i.boss.x,y:i.boss.y,vx:i.boss.vx,vy:0,r:i.boss.r*.8});let a=50,o=-1e9;for(let u of i.enemies)u.hp>0&&u.y>0&&u.y<t.y-5&&u.y>o&&(o=u.y,a=u.x);i.boss&&i.boss.hp>0&&(a=i.boss.x);let l=i.caps.find(u=>u.y>e*.3&&u.y<e-10);l&&(a=l.x),i.state==="play"&&i.p.bombCd<=0&&(s.length>14||i.boss&&i.boss.entered&&i.p.hp<i.p.maxHp*.6)&&i.useBomb();let c=null,h=[.08,.18,.28,.4,.52,.66,.8];for(let u=6;u<=94;u+=3)for(let f of n){let g=Math.hypot(u-t.x,f-t.y),A=0;for(let m of h){let p=g>0?Math.min(1,140*m/g):1,d=t.x+(u-t.x)*p,b=t.y+(f-t.y)*p;for(let M of s){let v=M.x+M.vx*m,D=M.y+M.vy*m,S=(d-v)**2+(b-D)**2;S<100?A+=400:S<169&&(A+=40)}for(let M of r){let v=M.x+M.vx*m,D=M.y+M.vy*m,S=M.r+7;(d-v)**2+(b-D)**2<S*S&&(A+=300)}}A+=Math.abs(u-a)*.35+Math.abs(f-(e-30))*.1+g*.05,(!c||A<c.cost)&&(c={cx:u,cy:f,cost:A})}return{tx:c.cx,ty:c.cy}}function wo(i,t,e={}){let n=i.prototype.play,s=i.prototype.unlock;function r(a){if(!(a._smp||!a.ctx)){a._smp={};for(let[o,l]of Object.entries(t))try{let c=atob(l.split(",")[1]),h=new Uint8Array(c.length);for(let f=0;f<c.length;f++)h[f]=c.charCodeAt(f);let u=a.ctx.decodeAudioData(h.buffer,f=>{a._smp[o]=f},()=>{});u&&u.catch&&u.catch(()=>{})}catch{}}}s&&(i.prototype.unlock=function(...a){let o=s.apply(this,a);return r(this),o}),i.prototype.play=function(a,o){let l=this.ctx;if(l&&l.state==="running"&&!this.muted&&this.on!==!1){r(this);let c=this._smp&&this._smp[a];if(c){let h=l.createBufferSource(),u=l.createGain();h.buffer=c,u.gain.value=e[a]||.8,h.connect(u),u.connect(this.sfx||this.master||l.destination),h.start(l.currentTime+.005);return}}return n.call(this,a,o)}}function To(i,{gain:t=.5,file:e="music.mp3"}={}){let n=i.prototype.unlock,s=i.prototype.setTune;function r(a){if(a._song||!a.ctx)return;a._song="loading";let o;try{o=new URL(e,document.baseURI).href}catch{return}let l=a.ctx;fetch(o).then(c=>c.ok?c.arrayBuffer():Promise.reject()).then(c=>l.decodeAudioData(c)).then(c=>{if(a.ctx!==l)return;let h=l.createBufferSource(),u=l.createGain();h.buffer=c,h.loop=!0,u.gain.value=t,h.connect(u),u.connect(a.master||l.destination),h.start(),a._song=h,a.music&&a.music.gain&&(a.music.gain.value=0),s&&s.call(a,null)}).catch(()=>{a._song=null})}i.prototype.unlock=function(...a){let o=n?n.apply(this,a):void 0;return r(this),o},s&&(i.prototype.setTune=function(a){if(!this._song)return s.call(this,a)})}var Vo={shot:"data:audio/mpeg;base64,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",hit:"data:audio/mpeg;base64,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78J753/NKhu063jOCZ7gnAEPiMvYX8OBYU4bUXe4SOY8aOqFhYoRQ63AAgivzRo5wsK5dFj31bKoaQOEIAAQgAEGAAsEc6gCwvqNYdi0BvH8nX+wYg9bIrqRDIbYTNeLtvQmm4SumrvBpngl12rvKnXnrn7Lqj2cYg3DwYlcf1cW/ve+74NdhWmRSRKofBevcQn3g699/43/+zjElQAGiGstR4RD4SqaYoT0jPD9w2SlHcznEzHewnz6DFewn1vumv///j1f7i33mzzFKU9XtrWzX+0LP+da1j+n/1//q+7zSRLU1nv//Wv/9oRK9QDFg4BAIK2ZnvMzONVbMx//9UozFGZjoCAtQoCJKAQEQYCAjwKnQVBXs+VBUO4UPcFfz0FbZY9/LHlPgrDX4ikZU6VVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEtwAJ7IMadJMAAnCxpFse8ABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEooPIaHTqXGGAAAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",bomb:"data:audio/mpeg;base64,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Aw2OBoZFgSBYLjgaIVB11jBQg4CCc6TA0FBYTVWcmprDUE4kMRCWKNArAEz8YLEQka/6GP6yIxsVIhL/jyTPSEselUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE6wMN8RUQR6RrwjUdJAzzD4FVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEwgPI8G0YRKRhQAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",power:"data:audio/mpeg;base64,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",boss:"data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+zjAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAACMAAB5gAA4OFRUVHBwcIyMjKioqMTExODhAQEBHR0dOTk5VVVVcXFxjY2NqanFxcXh4eICAgIeHh46OjpWVlZyco6OjqqqqsbGxuLi4wMDAx8fHzs7V1dXc3Nzj4+Pq6urx8fH4+Pj//wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkBUAAAAAAAAAeYDEIHg8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+zjEAAAJgF9qVBGAAWuLr8MekAAAGYBGNkACKYxjkB3P677v+ieif9dwAABAEAQBN6wfB8EAQqBMHwfB8HwQBDLn8HwQBB0uH/5Q5qB+CAIVg+D8H36PlwfB8ufggGAfKVaG0lBqML1ctnhqRaYFp6+oQDaNyAYaHkCJ6NZGimzjLCeGkU12omhpaEg80AmTKFqMCw5phSBAQ2AQTW6etZkRUiBbB7Yq5i2SQ0aJigsO6JVRtDcNSghFFAF0YpMzAARIhAESywBOBbLQBMBxPH4exqqYAuL/+zjEDgAOJWN5/PaACX+cb7j0DhjWBcXAlSgsLkJTKwW5JAuDJzAlUZ1LK0HUlrQ0+hVMEqA9y7QN6ppTmabVqVegtFnY2mfT0mv6216DoVvdfquz1J6n7o3tu+3bZLRqZJs+lil2hFoeiZnqQxgYt6QCIpQx017mOF0I4H2nmuMCYMbEAc7j4AVrCc1hoBt5Prk7hDrLEb9fD/T9AalscRjrflua0E2aitQwCdQ3eRvM7+XwLEnAkd1i/ig5xS2RUEvXYioRq1upNIeVZlRG3GiCBta2OUT/+zjEBwAMOLmX56xtcXycL/zzjog9CBBQLhtl1B3vaZDi7AoEtYE4ytIS7ERp4JB6WJXoReU+xreT6J/FSh18WW6kQdez07S7iVo4wMtCd2sMreJ4rfOzwxofOkhweX/6rVqh8JmhRiSK0dFYSIlRtAgEdXkYEs2SkNhOx+peZcCVi6J1P5EJm5gWtZMzds3YQNM4iEt9TtF9wLi+DFH35T6VplDJXbpxcIddPIz5m5eQo2Nh2AFkEOQ4xBiZQ5SQBZ6LpiyZJRCRYTMAAFUEJo3vZmtV/NP/+zjECAAMsKt3zDEOgYgRbzmEjeDlUjqw2XsIeW1cXL/hwq1sP3bHBGmT/oYIWk7xANtBl9N9+ojWWLfDZbcJf/y0u1SXi9pgqJEmGidJsbRUg5D4gpKpLhxQLDq0DDw+qmYMvqFjcgpOgUlWBiAAElACZu65IhJp4VpqR43RveStWpzPuOf7Ap0xs11A0/nWrKCnKjnUFOUUz1vv9BR4x1yriZRR0AgNjpR4ePNLuLFD0KdTVCQ44EhIQeFQ8Hw2k6GB6PT6lN6mI9qlFKMZQyECWmQHj0n/+zjEBYAMJFt9x7zDyXSWr7mGCWgBlCddj3vtIBVw4A4ZpCeJb6KWLAUHokN5YVrg38b3W1powDoPzwBUjw1ztPHR9hjqg84cU3/6fbVX/Z0MfF0ct++Oqpfi8ThMf///Ov6dvWmvv/6+TYnbnRmZHLUoIw9rkwh6ysgINIraqCKT/2DO1wimEJyL5ANZ8K7eOL2lMY5h9mU+DLis3ei47UbEtVpXgyIQS1qnSgzq2NS8U3GhaSUNJvaTclQQePFaNG+pX5R6+pUk1BNFMg6aVCtl9nqQhmT/+zjEB4AMYLt7zDynwZIlcHz1iXCqZX9TZnIy6RKailCcluN2DozomEmovlXbyp3HS4jfa1ZARUV6NmxI0J6dcmr7YvQ2pqM8axSfY64lIrtnSc8VKCpQHSh4P3Jvv3JOqaydAF5VBegkxGdlQQ2lkbQEQ28DdCQK1AY2QsUOwfDtDwEdMDR6TesxnzKs0agHpzUy9EqEHeYeb05WxLQi3wWCLqhgdW5agsdnBPQuWytXTVFd9femuhmJSKfI5S7IHpeEZ3JDCDS+V3Du9Wj2TZZiC3WRFAj/+zjEBQAL5LGL7DzjoX0WL/2EieipxZSP4hzEj94PUmZsGagrpJlzBODEpHNJ5bNdgqZYvYGvHakcrSs4OZGbait5zGD1kZDzblUxjXTabwjJrOJkFHibRCWFSLTxULAv+/twFcuJj7r1imwqsogDdcQIChGFsmMEeYCrS79hrKo+YzV6Ckr5fwv+Wh+fhRfeWMeiS8NXpBllowl/bttTVEYYjS+U7m5GR7kZBRLNBpNHw4c2+ubF3Z0+LKiV6pR4PFJC3K7IrR3qI6SUZSAGvgAEpEXIuAH/+zjEBwAKtJ9/x5hwgVYL9Dz8GUb1EGdMmT0D3vBhrdyQHHdOt1WC/yIzJSyhe68QaQSChDBqdLhj8r0YzCyMc7wyyYYuGVAMuKEW3L+0Uq6DIodUsy5zt339blKsw7QqIjkjZSAW1clWM5SBJhAZmsnk8UeEaPZwCTs0hBuJ30Sbo1Etv/1ZuudigIRQEhODai5hdofeCA0oQShiCOvos0SH6k4nepVFwoK1ksmYiTf1VVtntUMQBq+oHs0r4IKo15SpHoIgseJLDB5EVTQzvQiwMFekrmz/+zjEEoEKxFuFzDBqQUSO8DmDDdD62XI0CMMDIFWkwoRB0PMaxFznBaTEgEHJuFD/on2HdNuPqeoatENvTn81yAoYRTu0FLxKisoCePIUuYwqe3CSF00I871pZlSpTQMPokSVpspE9hJDFI3uxHSFPeUzXM3IYLNNtMmyKZMtSmxjB5ux3YlkUtFHio1NDXM/t28aFtqbFTldRzcgABWQB688ykkHIVGV8zLcmaWdOk19/4fYbSWeiRqbucLTo64UOAgiHpUOFDQYEU2LvIsHmr5a7tulTe7/+zjEIAAKqEmByGDBgVoQcDjzDdATZxyhVp5cAKuYXr+2n6yJGLNQqKMLV1VVCARaogLGeYl5AQGgLEl2mAYa37HaMUx9c0F31yh6p3AoIUjYuMOACM2r/Ucm1NyIMwwTFWOKQqwLbM0JhcTPdJGTr2xqp1+4LtSe2//+t7mXm7krSjXFRRkWjBUXPYn8UTk21T8JEp0KioYxCHOMVIYkPdLhiS7+SSE4YDfRxD9GzFP2MTq+UqHzUb2/6Eaxkt/VASPb5X3fXv///////+fOg9GsW6hobdP/+zjEK4AKeXmDx6xOiU+hr3mFlaBBiJAFARY+NvLpfA0ZWHWTP2TNOgd4ZCuX6oJIGPlgvE08HAGedhB36h9+QV8IvyCPUTbxX0bqJt0+61y/0qVe526P5m40hKVhn9/p6UfeoNJdb2W1dTrKSIAJiYNbo+KVsEa9NQf6JDGioIP3WVLY+zskgytOMDgRnqNmaB9zhAHoAPzkNoUU9CFb/v638xneW6EVWr9liBzHJu0wO22P///58XJTxBiOsoaqpEJXgE1KSPUjMy/RxpW7w8L/CTAvjx3/+zjEOQAK3OGJ7DBH4VUb8DmHjLhjYwzh/zhHZ1l+dbj5B1+AApuIf8RviMx7iobvDykY/7+ykRX9Cel/CpWZ+Ce8Z3bbl2xYn//+QZ6m1Xl8iWqIea62AALDWm4o3RwgdLmALTb9TlIcKh5fzhri5+jGjSnFYlR7hFP0OM4sV6BAa+lW1y92JjyZlp/IpyF+kKSERPXGW0y5rCtE1bVFqRfuRjxoFzQ1fqArVZ3K1E7bUIfmlLwgelgYF9FDALemy0ByP0hNJz0JLRuzN3plEAS+UuK2iL//+zjERAAKYMmv57ByMVqQ8DmGDTBeKFw4iNjAbjhRMy0etp5i+Usxu+mVdqqt+z6qEgF98R96S2xqIlQkW5AizStutowChbqMzZhKB1EbVRrMtgVW4wIAu2xUJR9+ldi8649uMFLnbdDTkfQuQ6Z3K0lubfr+jVcrC1WRGEFKDJUu5Xcs193//U6Hz1NTCSDPG/gBq7HgaAdeEyvAo1MCZAGa3isGzyd4Mp5sOuzB7LLuMGkX4k3w9D0HogeADsLUyhprlEoYULNSMOOYxY69BQ/7Mdur7N7/+zjEUIAKiMuBzDBJgUyKMHj1sNjQxlzTD6X1VnuIRTMmS5GSCMsn62FDynuNlRql12oo48vKD+Jp5Fh5ioHwTdkiBW3j/THrndQ5s6Ph2ztzYcUtF575yqQW1lFI50qORESCKUnKYIGyAeVV0rlNuvaroMyFAUGULCQ7s6MrbjaJBQW1OMke3lthg0mvedMuXCe6WjA/ILKC3hqqE8DmlGgSh/Oth5dxvsPon4h+n6ivJ/oJv1pR8ik9Sd2HgkljwkQcpRt6NR1rOtioDu3KzMXhyKNaxXf/+zjEXgALpL2D7CxNAXWYs72Gjd6ImImHbW61pgixf00QiL3jdGX/WVTUw3pfYGVC+xBCTFfkjDaKymCW+zZLGYINbR5r0QM55x9D/Ey0UqHAg6Dx6gVQIEg8SCg4EWMeWG3MJELBjwz9tbSH9H1MVrAp+hvzSVlV/xBRDP1HCJu9NgaFzJRdius1l454FBBOYIi80BcfWvIPbJW3yj2mH8u4BlyRgYZ66yylxfzNlzM69M72CjDhli9kVOxos8hBni7Gk3kxW6LZvyZLQo1EbSM1FkYn06X/+zjEYgAMCIWp7CRysX8YL/GFjeA1WIxxAgnJVsDIny+oOiLgKabFlJ24DmIbG+TXtdiHXJOXQrcQTvQXy1oVW88XUNPsv1Jv/DzlyCeyIIFJCO/W5ZOc2piqcbFqFoxY8YGIAGBEoyLXWsbOpH8t2qXPVolRs8iKsK6ojNqJEEEyMMWlr95tka4LaTAzFdBKg18ypNmzANxm7wolC8YRNGJdqdCrZb662ucfTfWkB7520Lh2hxRJFKhDZAQuj09MxVPRyN9bU3V697qRpCNc7L2nCKQlqnb/+zjEY4AMzMN/7DxJwaQjcr2HiT6nfb2GTAu5MqoSdtJ1QRR6QAsNbF1Ju8awbBBhD2EjntgkhjVXIti31wz090aygJm1AeXT/AcHdltw/lryWbWl0jZHudld6S0HMCF4mQKgcCzyQ0EWldB8ueKMuOSsWE9dP1/20O6hFVolZAMJRkpARGvNw8uvD9Nw5IZq10SqFgZZj+CgZxOacFwGHx4jkdHyxKo89WzdBS44eDqHLgdyUgiXEQ+ISHO0TmHRqCq6yyZAGiCBwqfHgFpiyuKpeQeLnAb/+zjEXQALsKV9x6BSwYAO7/z2HcDnqBiqJ0brKKFY4CJr0EYsNMEP3UMc8aNQsLcKy68UmZWCM+ReWxkDWVuuDC95DXvr26isIacex21agraU9FBtVS76Uk0ZjrsD1E0ikFufF8+h3H/qJ5ZsT96v/y3FbFtuYQl2CeNpMQNO0yUBUCBO05ooJ4ixWvo4Iyl/s158CnuqAp8XndwBL6eNXlNcK+Yr+d+F8Houz4ld2Q5qC7FPIMyl0FpR8rbbaHyPSk1bZM+6dGuM4UWbuLvS1ug8xh6AgGX/+zjEX4AMgON7h6xNSXqjLzD1ieCjjjCtAs6hAABAIDptYuyahGernM7iYJatxCKxbPi5mUj5wH45yg1RqBiVFNDNj6kwwih+mjbZiMhhphDIOKGAwl2yxjHqrkCxEAgIwcNIEimgFlijDd3SSMXKZeYpUT33eQQZQAHjGqXclt8m0oFIQI48VDjVLkGaG8oJoUJXxgN7pzK2TyT3JS+05p3iXyWCRC0HRzw+C6MMBJz7thxdaiCWaXMUywsTWGX0UW4+7reSqQtKaE7qYyAIsAAlJ7i6hl3/+zjEX4ALVK95h6xMwV2O77DzocCSAKFjDQlAw0eRZ7rJgeUXMvtrXf7n7uDrK9gIEQbFJcGlBwLpF2PFqWGgGLCpdKEiMSGLZQAyMcSxK5FLWWvh7/7yikSu9NJquOiEQhL/KAsJzmCP6qU0ME4LvRgnG/OAQa6oIZik8KOTbuc76dJ4lHMAjAGo4OFjodDYFQ4ccOJFmmwq0fIoTUbwCpkupQVUgSm56mmj/V3014uYTaonODojMAQWVAdHczNH65sTFCQCQwmYE+xLBR0SJFH2q9A5VVL/+zjEaAAKnFd/h7BFwVoKMHkHmChBUnb9pyNrd1s0hVpfMn3r2ssqq2/0c9XfdmlGWMZSDYX25l6nJ+Z//pVMHFpDaExdRhpABWqcIoYWP8Po1xQn1dFGpX9dF/UBjFEwBPYkQh+Cp3+R2CgPrACwE4Ath0gNAZuLQBQhzaHTRZzO2sm9Q0kITiFI6rP6//FiJgiWEoMrJix2dCEFasQVkSNAhE3BXjcbm4b7nap/DCOCb+Cya/hNojwoBS6YhMwwcWfqfGsOqRkWta8OEUuUiNoreX0Obdn/+zjEc4AKYOOBx6RJgUwJMHmHmDB62Sy7ry6JW0n1Buxdbf//65k2dL6zbOYiyVgxks5NoSC4w8XW00REBLCGoFmmPpqEjjyBFf5xYAIegYWEKbK56hmLUjRF23tqVBKgmKETTdH9ohTWNcM/L1oS9K67f//9lU1VJzejcZMAWYQHTM4rprEeHuhRBDsoeoLRvb/o/RJ0LPZO2DynLKCDFcyHo6/g6vmlv4c1La4dNqttKye6alb5jIgVj41AVCIbAKQiumuSrsup///xj9yghEZYVlQt1FL/+zjEggBKfRWDx4xTAUEQsHmDDdAgHjUcCyZKs9JlZMMgMbjSMmH2GqUHJQIwGNUaH7AyZaTa5kCI/aiTzsNSOhgssS0yI0FgqzQyONMas0kqltWVI5OVGWs+VriXIyXU9RZds5G22ynAD1kPOGyTIgQSQSk0N3NAW43YkuYiXKHRVEMsxwFFdMzlYPMbzdS+odf5fQ3oyh0MgLJVPxLh13g1Ep07krzwlyrmsETxUY/Sgi2kkeAACMn1raRIB5IEKlElep7jICjTiQvJZv85dYcVeuZSNmj/+zjEkQAK0L1/x6BRAVQSbvz0jDz0UaPs7Hc5GAYQJFLFZVLoOlpmcGv62VlLvpTahdK1Si0I1UdBm7PYdmao6iPp2+o6QnbtveoAABO2NyIkAHpwKmAYBKRlz6w2ARhBRyBZpz4YnBguWwNDTtJCzWhbkcodbVG8Y+eCW4ZlMg8UVb5kNy/p8734/z9i8+38bknmRKMsJljIpXRqcumju1Pe0lEiAVp4GAyAWgqvxINQudHRY2kLkDto0kM7T62RcKKyD9IdcExX6DciFGZiJ27HcyydRlP/+zjEnIAKkLtvqRij8VumJ/XUlHycyikiH7tt3hdH//WyH+XF+/ZYo2pgJ89dp7tVFQAFqibihANEwCdJ1ujfsRh11JRIaN6aEDle0UXsrzSk2ey4gxRD8D1zz8zMaGYiaTxVIGWfBOcP9h8p8hbUt+Wffx8oft8fO2pWlEHHuQ66rwY5zT+ukACKzf6XVsAH9gav91Y+8ZCKhCAc5LtlEWQa/Rn4qi7A6ukD8g8YRGLaAjWOq0b2uJgNLKQME+aqroQrLK0iIrGL6N6n6IR56lTPMvc0jjf/+zjEqAIK1P89rphloUsgJqnmDHigz7Fsv83VAEn+akAP0AVMBQaGTExlbX0afHK0pgiVRrdPUDAheGLCsZzNwyjQf2pZsgIocpEN9nRFSORsQ8OyFVikvM2WZ3zgn4f3rHeHnCcI2hFuIy1A3ORigAAU2pG2yQAdjA+YBgoVgFKnQhRTRMhNRKtolnIkG9CcxszNYTiRxXQEh6gYg4l0Vlo20+DPAxGsds612NKs/KORuVyh+C/bOH76kXxc2PcbgOYCY+f1qgBq2oBrIAbhACwCBJEgDkr/+zjEtIAK0R01TxhqwVgf5/XGDH3YsX5qrqhl43ZIIiWFjTukWy0lYeUq+e+3lV8plTCvhr0xOpJBz2BI7xkWrEKjH1ZN0dbbit220FNId3a52kpUac0uLdn/u/6gtUacwGZgQgSk4FL33iTuwCyaMvrTT+UnaxXjb3wv7svjfWTyrq40zEVrwz7KmeLZ1n+X84pTPuJCcyhB4G558HrZowaLGD0Wkp0vS9U7Xp/XT/7KmA1rgKTAEARLnmkzAVHHuVVjseaI/VFVin08qRaMROKzsR5TCC//+zjEv4AKiQEzLuBhYVugprXUjKzG5jpgqC5cVMgkcaJQVNlgeSVKGyVrhg5qzFu561mTYnQxrkYsu/K/6qe79B66mA9KA8wJApHtSuJSCBH/jkw6W0YGuCE5Cs3EbXZHygs6xk7JgpOREmFPjKtLEcemlXqTR7Mjp8uj6mxbiAqkKdFlzKOy7//9dQQU5JLbJECQB0IuZwLSFkQ4YEWMWolKjJZjX+K++5PqFGBSUTm1FOsArQBFhBA0WeBQWFIeKjThcZqaWerSmfxzNFvp7f/d/1gD/vf/+zjEywJLEP8ozyRLgVATJRnsGChD1gAkUGFmBICUD0Z1oEjDZcYa6DlIe0tyu/16gzWjQm2qnjmZTI0/UoZokFB3Z1VgtI1JpsjlS04TVjj3ksH//GpmfiM0GTL0OV3WapzudLB0Qu3eiRUAKibRRBokArkQID0CgAq1X1g53ITKGcy+iR7U1MjheOyPvtKGzP68oBUVVYLvRtIkKJp6HpvkVJkdZuCwig5i0TBGWcUmlLxmnZSNlJz7nzud8/vYreyXzJzRJfh9bqh+1crRC6B34lc9f+r/+zjE1gIKRGEkL2BhgSkbZVnRiXA3iA7wAAeMACigGDEkMoZaYRCaAIMkoRmR0fCcpo8WF1Lmz170xpQtohB87NH+GxgSNVW/JsPBeNGEoIZyDi2sgiiSXpLWkWbMWirhqunqtY5jVr7WnY+nNOz+mcTb129rJMRt28eO9x/3FKVt3SsjNJvWQ9iEEDAEXNWevV+bC/rdLAGGV7eOqyxJy8p8/zI4QAuYVY7WuBi9pmytK9Q4iDYQO6OhDjFpBhFLkrpFOcoy2mO4bTlqGfDP5whrMXG3197/+zjE6QAJFF83riTAIWedJNnUjXDNvzZxtxeiaWxVfZesagMPSA3EgXLIqHs2ULrs6l8ZsRXGXZSgdO8FS1huev+veBL7zvrP7Vub58u1PhkFwBN0UXppyk5pKlVj6KRzsHaTpx9H17YJxt4k0OVT23ejuV9q63qaThpAw6CAsiB8uwnM01+YDbVJMK1kGUaCZCG1Ej7HI21ydZyPbmcJ6jD+x0LpXXmZPXxwHj9/bYWIYH1wA49ICuT9oSDxY6Z6sQ1787f6dsFWifGscuvftu/LDkL9M/L/+zjE+QINgP8g7yTLgcOmIsHmIPhnL2iDxqlbgiD5pR+KEwfHAgmobgChdGkuQkkEcqAk7pNtdpGQDEVYz2w+7EbnYtAjsLBryTBX86tBK6R8qF+RwFY5IB2JKCJBXTUbqShKUHcYsN6HhXLpKcKZ0TT5g/PzAvtFQOxqHURw7DoRR3HQumSl+zZcL5WMUaxDWq1mn5gXTIsHCGvPEr54esmYimcNHghoYLQ3EyAs4OQLSQuoLNJTuJIJoRqk4L9KGAMAAcn/VVvhGCt+2cIyOqpMQU1FMy7/+zjE7AML2TMgTqBPwWAd44nTCbgxMDCqqqoAAVqVvgJh7Eh8JOuTilohUBAUkBSISAwsBcWApEYTCRpnYAhcBEn/x6Qklo9ITASAqAmaQmZOv/4CFTLf2DPmmf0CtUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE8gAPbOkcTqWHwnulJ/WGGf1VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEwAPIbBkxJiTAAAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",shield:"data:audio/mpeg;base64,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"};var Ic="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",_e=null,sr=!1;function Ro(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function Po(){Ro(),sr=!0;try{if(_e||(_e=document.createElement("audio"),_e.src=Ic,_e.loop=!0,_e.preload="auto",_e.setAttribute("playsinline",""),_e.setAttribute("webkit-playsinline",""),_e.setAttribute("x-webkit-airplay","deny"),_e.volume=.01,_e.addEventListener("pause",()=>{sr&&!document.hidden&&setTimeout(()=>sr&&_e.paused&&_e.play().catch(()=>{}),300)})),_e.paused){let i=_e.play();i&&i.catch&&i.catch(()=>{})}}catch{}}function Lo(i,t){Ro();try{i.addEventListener("statechange",()=>{i.state==="interrupted"&&!t()&&!document.hidden&&i.resume().catch(()=>{})})}catch{}}var Ie=i=>440*Math.pow(2,(i-69)/12),Qi=class{constructor(){this.ctx=null,this.muted=!1,this.tune=null,this.bed=null}unlock(){if(Po(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;Lo(e,()=>!1),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n).connect(e.destination);let s=Math.floor(e.sampleRate*1.7),r=e.createBuffer(2,s,e.sampleRate);for(let c=0;c<2;c++){let h=r.getChannelData(c);for(let u=0;u<s;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/s,2.6)}let a=e.createConvolver();a.buffer=r,this.rev=e.createGain(),this.rev.gain.value=.22,this.rev.connect(a).connect(this.master),this.music=e.createGain(),this.music.gain.value=.35,this.music.connect(this.master),this.music.connect(this.rev),this.sfx=e.createGain(),this.sfx.gain.value=.85,this.sfx.connect(this.master),this.sfx.connect(this.rev);let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;this.noiseBuf=o,this.nextBeat=0,this._timer=setInterval(()=>this._schedule(),40),this.bedName&&this.setBed(this.bedName)}if(this.ctx.state!=="running"){try{let t=this.ctx.createBufferSource();t.buffer=this.ctx.createBuffer(1,1,this.ctx.sampleRate),t.connect(this.ctx.destination),t.start(0)}catch{}try{let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA");t.volume=.01,t.play().catch(()=>{})}catch{}this.ctx.resume()}}get on(){return!!this.ctx&&this.ctx.state==="running"}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}dispose(){if(clearInterval(this._timer),this.setBed(null),this.ctx)try{this.ctx.close()}catch{}this.ctx=null}tone(t,e,n,s,r,a=this.sfx,o=.005){let l=this.ctx;if(!l)return;let c=l.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(r,n+o),c.gain.exponentialRampToValueAtTime(1e-4,n+s);let h=c;if(t==="sawtooth"||t==="square"){let f=l.createBiquadFilter();f.type="lowpass",f.frequency.value=Math.min(9e3,e*6+800),f.Q.value=.7,c.connect(f),h=f}h.connect(a);let u=t==="sine"?[0]:[-6,6];for(let f of u){let g=l.createOscillator();g.type=t,g.frequency.value=e,g.detune.value=f,g.connect(c),g.start(n),g.stop(n+s+.05)}}noise(t,e,n,s="lowpass",r=1e3,a=1,o=this.sfx,l){let c=this.ctx;if(!c)return;let h=c.createBufferSource();h.buffer=this.noiseBuf;let u=c.createBiquadFilter();u.type=s,u.frequency.setValueAtTime(r,t),l&&u.frequency.exponentialRampToValueAtTime(l,t+e),u.Q.value=a;let f=c.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.exponentialRampToValueAtTime(n,t+Math.min(.03,e/3)),f.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u).connect(f).connect(o),h.start(t,Math.random()),h.stop(t+e+.05)}slide(t,e,n,s,r,a,o=this.sfx){let l=this.ctx;if(!l)return;let c=l.createOscillator();c.type=t,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(n,s+r);let h=l.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.exponentialRampToValueAtTime(a,s+.02),h.gain.exponentialRampToValueAtTime(1e-4,s+r),c.connect(h).connect(o),c.start(s),c.stop(s+r+.05)}setBed(t){this.bedName=t;let e=this.ctx;if(!e)return;if(this.bed){let l=this.bed;l.g.gain.setTargetAtTime(1e-4,e.currentTime,.2),setTimeout(()=>{try{l.s.stop(),l.lfo.stop()}catch{}},900),this.bed=null}if(!t)return;let n=e.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;let s=e.createBiquadFilter();s.type=t==="wind"?"bandpass":"lowpass",s.frequency.value=t==="wind"?420:520,s.Q.value=t==="wind"?1.4:.6;let r=e.createGain();r.gain.value=1e-4;let a=e.createOscillator();a.frequency.value=t==="wind"?.12:.17;let o=e.createGain();o.gain.value=t==="wind"?.03:.045,a.connect(o).connect(r.gain),n.connect(s).connect(r).connect(this.sfx),n.start(),a.start(),r.gain.setTargetAtTime(t==="wind"?.06:.07,e.currentTime,.5),this.bed={s:n,g:r,lfo:a,f:s}}setTune(t){this.tune=t,this.nextBeat=0,this.loopStart=null}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||!this.tune||this.muted)return;let e=this.tune,n=60/e.tempo;this.loopStart==null&&(this.loopStart=t.currentTime+.1);let s=t.currentTime+.25;for(;this.loopStart+this.nextBeat*n<s;){let r=this.nextBeat%e.beats,a=this.loopStart+this.nextBeat*n;if(a<t.currentTime-.5){this.loopStart=t.currentTime+.1,this.nextBeat=0;break}for(let[o,l,c]of e.notes)Math.abs(o-r)<1e-6&&this.tone(e.wave||"triangle",Ie(l),a,c*n*1.4,e.vol||.12,this.music,.01);e.groove!==!1&&!e.noGroove&&this._groove(e,r,a,n),this.nextBeat+=.5}}_groove(t,e,n,s){let r=Math.min(.2,(t.vol||.1)*1.3),a=c=>Math.abs(e-c)<1e-6,o=Math.abs(e-Math.round(e))<1e-6,l=e%4;o&&(l===0||l===2&&t.tempo>=100)&&(this.slide("sine",150,42,n,.17,r*1.9,this.music),this.noise(n,.02,r*.5,"lowpass",900,1,this.music)),o&&(l===1||l===3)&&t.tempo>=100&&this.noise(n,.12,r*.9,"bandpass",1800,.8,this.music),o||this.noise(n,.04,r*.45,"highpass",7e3,1,this.music),(a(0)||o&&l===0&&e%8===0)&&this.tone("sine",55,n,s*1.6,r*1.1,this.music,.02)}};var Mc={tempo:132,beats:16,wave:"triangle",vol:.07,notes:[[0,72,.5],[.5,76,.5],[1,79,1],[2,77,.5],[2.5,76,.5],[3,74,1],[4,72,.5],[4.5,76,.5],[5,79,1],[6,81,1],[7,79,1],[8,77,.5],[8.5,81,.5],[9,84,1],[10,81,.5],[10.5,79,.5],[11,77,1],[12,76,.5],[12.5,74,.5],[13,72,1],[14,74,1],[15,67,1],[0,48,1],[2,55,1],[4,48,1],[6,55,1],[8,53,1],[10,60,1],[12,55,1],[14,43,1],[1,52,.5],[5,52,.5],[9,57,.5],[13,52,.5]]},bc={tempo:150,beats:16,wave:"sawtooth",vol:.045,notes:[[0,69,.5],[.5,69,.5],[1,72,1],[2,71,.5],[2.5,69,.5],[3,67,1],[4,69,.5],[4.5,69,.5],[5,76,1],[6,75,1],[7,72,1],[8,65,.5],[8.5,65,.5],[9,69,1],[10,68,.5],[10.5,65,.5],[11,64,1],[12,62,.5],[12.5,64,.5],[13,65,1],[14,68,1],[15,64,1],[0,45,1],[2,45,1],[4,45,1],[6,52,1],[8,41,1],[10,41,1],[12,43,1],[14,40,1]]},Sc={tempo:112,beats:16,wave:"triangle",vol:.06,notes:[[0,67,1],[1,72,1],[2,76,2],[4,74,1],[5,71,1],[6,67,2],[8,65,1],[9,69,1],[10,72,2],[12,71,1],[13,67,1],[14,62,2],[0,48,2],[4,43,2],[8,41,2],[12,43,2]]},Zn=class extends Qi{constructor(){super(),this.last={},this.eng=null}gate(t,e){let n=performance.now();return this.last[t]&&n-this.last[t]<e?!1:(this.last[t]=n,!0)}play(t){typeof window!="undefined"&&window.__cheerSfx&&window.__cheerSfx(t);let e=this.ctx;if(!e||e.state!=="running"||this.muted)return;let n=e.currentTime;switch(t){case"shot":this.gate("shot",90)&&this.tone("square",Ie(88),n,.04,.018);break;case"warn":this.gate("warn",160)&&(this.tone("sine",Ie(84),n,.09,.05),this.tone("sine",Ie(84),n+.14,.09,.05));break;case"efire":this.gate("efire",80)&&this.slide("triangle",520,260,n,.14,.05);break;case"hit":this.noise(n,.22,.2,"lowpass",1400,1,this.sfx,200),this.slide("sawtooth",220,70,n,.25,.1);break;case"shield":this.tone("triangle",Ie(84),n,.2,.08),this.tone("triangle",Ie(91),n+.05,.2,.06);break;case"pop":this.gate("pop",40)&&(this.noise(n,.16,.1,"bandpass",1800,1.5,this.sfx,400),this.slide("square",520,180,n,.14,.05));break;case"coin":this.gate("coin",50)&&(this.tone("square",Ie(83),n,.06,.04),this.tone("square",Ie(90),n+.06,.12,.04));break;case"power":[0,4,7,12,16].forEach((s,r)=>this.tone("triangle",Ie(72+s),n+r*.05,.2,.1));break;case"bomb":this.noise(n,.9,.4,"lowpass",2500,.8,this.sfx,60),this.slide("sawtooth",200,30,n,.8,.2);break;case"bosshit":this.gate("bh",120)&&this.tone("square",Ie(55),n,.05,.05);break;case"boss":[0,.35,.7].forEach((s,r)=>this.slide("sawtooth",110-r*12,70-r*8,n+s,.34,.14));break;case"phase":this.slide("sawtooth",90,300,n,.5,.12),this.noise(n,.4,.15,"lowpass",900);break;case"win":[0,4,7,12,16,19,24].forEach((s,r)=>this.tone("triangle",Ie(72+s),n+r*.1,.55,.14));break;case"lose":[0,-3,-7,-12].forEach((s,r)=>this.tone("triangle",Ie(67+s),n+r*.22,.5,.12));break;case"tap":this.tone("sine",640,n,.05,.07);break;case"buy":[0,4,7,12].forEach((s,r)=>this.tone("triangle",Ie(72+s),n+r*.06,.25,.12));break;default:break}}engine(t){let e=this.ctx;if(!t||!e){if(this.eng){let l=this.eng;this.eng=null;try{l.g.gain.setTargetAtTime(1e-4,e.currentTime,.1),setTimeout(()=>{try{l.o.stop(),l.l.stop()}catch{}},500)}catch{}}return}if(this.eng)return;let n=e.createOscillator();n.type="sawtooth",n.frequency.value=64;let s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=380;let r=e.createGain();r.gain.value=1e-4;let a=e.createOscillator();a.frequency.value=24;let o=e.createGain();o.gain.value=.012,a.connect(o).connect(r.gain),n.connect(s).connect(r).connect(this.sfx),n.start(),a.start(),r.gain.setTargetAtTime(.03,e.currentTime,.3),this.eng={o:n,g:r,l:a}}setMode(t){if(this.mode=t,!t){this.setTune(null),this.engine(!1);return}this.setTune(t==="boss"?bc:t==="play"?Mc:Sc),this.engine(t==="play"||t==="boss")}};wo(Zn,Vo);To(Zn);var Za="170";var Ec=0,Do=1,wc=2;var Nl=1,Tc=2,an=3,En=0,Se=1,ln=2,bn=0,pi=1,Uo=2,No=3,Fo=4,Vc=5,Bn=100,Rc=101,Pc=102,Lc=103,Dc=104,Uc=200,Nc=201,Fc=202,Bc=203,Nr=204,Fr=205,Oc=206,zc=207,kc=208,qc=209,Hc=210,Gc=211,Wc=212,Xc=213,Yc=214,Br=0,Or=1,zr=2,xi=3,kr=4,qr=5,Hr=6,Gr=7,Fl=0,Jc=1,Kc=2,Sn=0,jc=1,Qc=2,Zc=3,$c=4,th=5,eh=6,nh=7;var Bl=300,yi=301,Ci=302,Wr=303,Xr=304,Xs=306,Yr=1e3,kn=1001,Jr=1002,He=1003,ih=1004;var Zi=1005;var Je=1006,rr=1007;var qn=1008;var fn=1009,Ol=1010,zl=1011,Oi=1012,$a=1013,Hn=1014,cn=1015,Gi=1016,to=1017,eo=1018,vi=1020,kl=35902,ql=1021,Hl=1022,qe=1023,Gl=1024,Wl=1025,gi=1026,_i=1027,Xl=1028,no=1029,Yl=1030,io=1031;var so=1033,Cs=33776,vs=33777,_s=33778,Is=33779,Kr=35840,jr=35841,Qr=35842,Zr=35843,$r=36196,ta=37492,ea=37496,na=37808,ia=37809,sa=37810,ra=37811,aa=37812,oa=37813,la=37814,ca=37815,ha=37816,ua=37817,fa=37818,da=37819,pa=37820,ga=37821,Ms=36492,ma=36494,Aa=36495,Jl=36283,xa=36284,ya=36285,Ca=36286;var bs=2300,va=2301,ar=2302,Bo=2400,Oo=2401,zo=2402;var sh=3200,rh=3201;var Kl=0,ah=1,In="",De="srgb",Si="srgb-linear",Ys="linear",Kt="srgb";var $n=7680;var ko=519,oh=512,lh=513,ch=514,jl=515,hh=516,uh=517,fh=518,dh=519,qo=35044;var Ho="300 es",hn=2e3,Ss=2001,wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},de=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var or=Math.PI/180,_a=180/Math.PI;function Wi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(de[i&255]+de[i>>8&255]+de[i>>16&255]+de[i>>24&255]+"-"+de[t&255]+de[t>>8&255]+"-"+de[t>>16&15|64]+de[t>>24&255]+"-"+de[e&63|128]+de[e>>8&255]+"-"+de[e>>16&255]+de[e>>24&255]+de[n&255]+de[n>>8&255]+de[n>>16&255]+de[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function ph(i,t){return(i%t+t)%t}function lr(i,t,e){return(1-e)*i+e*t}function Ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],g=n[5],A=n[8],m=s[0],p=s[3],d=s[6],b=s[1],M=s[4],v=s[7],D=s[2],S=s[5],E=s[8];return r[0]=a*m+o*b+l*D,r[3]=a*p+o*M+l*S,r[6]=a*d+o*v+l*E,r[1]=c*m+h*b+u*D,r[4]=c*p+h*M+u*S,r[7]=c*d+h*v+u*E,r[2]=f*m+g*b+A*D,r[5]=f*p+g*M+A*S,r[8]=f*d+g*v+A*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,g=c*r-a*l,A=e*u+n*f+s*g;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/A;return t[0]=u*m,t[1]=(s*c-h*n)*m,t[2]=(o*n-s*a)*m,t[3]=f*m,t[4]=(h*e-s*l)*m,t[5]=(s*r-o*e)*m,t[6]=g*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(cr.makeScale(t,e)),this}rotate(t){return this.premultiply(cr.makeRotation(-t)),this}translate(t,e){return this.premultiply(cr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cr=new Pt;function Ql(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gh(){let i=Es("canvas");return i.style.display="block",i}var Go={};function Ni(i){i in Go||(Go[i]=!0,console.warn(i))}function mh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ah(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ht={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Kt&&(i.r=un(i.r),i.g=un(i.g),i.b=un(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Kt&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===In?Ys:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wo=[.64,.33,.3,.6,.15,.06],Xo=[.2126,.7152,.0722],Yo=[.3127,.329],Jo=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ko=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ht.define({[Si]:{primaries:Wo,whitePoint:Yo,transfer:Ys,toXYZ:Jo,fromXYZ:Ko,luminanceCoefficients:Xo,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:Wo,whitePoint:Yo,transfer:Kt,toXYZ:Jo,fromXYZ:Ko,luminanceCoefficients:Xo,outputColorSpaceConfig:{drawingBufferColorSpace:De}}});var ti,Ia=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ti===void 0&&(ti=Es("canvas")),ti.width=t.width,ti.height=t.height;let n=ti.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ti}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Es("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(un(e[n]/255)*255):e[n]=un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yh=0,ws=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hr(s[a].image)):r.push(hr(s[a]))}else r=hr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hr(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ch=0,Ne=class i extends wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kn,s=kn,r=Je,a=qn,o=qe,l=fn,c=i.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Wi(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yr:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yr:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Bl;Ne.DEFAULT_ANISOTROPY=1;var re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],g=l[5],A=l[9],m=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(A-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(A+p)<.1&&Math.abs(c+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(g+1)/2,D=(d+1)/2,S=(h+f)/4,E=(u+m)/4,L=(A+p)/4;return M>v&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=E/n):v>D?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=E/r,s=L/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-A)*(p-A)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-A)/b,this.y=(u-m)/b,this.z=(f-h)/b,this.w=Math.acos((c+g+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends wn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ne(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ws(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ts=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],g=r[a+1],A=r[a+2],m=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=g,t[e+2]=A,t[e+3]=m;return}if(u!==m||l!==f||c!==g||h!==A){let p=1-o,d=l*f+c*g+h*A+u*m,b=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let D=Math.sqrt(M),S=Math.atan2(D,d*b);p=Math.sin(p*S)/D,o=Math.sin(o*S)/D}let v=o*b;if(l=l*p+f*v,c=c*p+g*v,h=h*p+A*v,u=u*p+m*v,p===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],g=r[a+2],A=r[a+3];return t[e]=o*A+h*u+l*g-c*f,t[e+1]=l*A+h*f+c*u-o*g,t[e+2]=c*A+h*g+o*f-l*u,t[e+3]=h*A-o*u-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),g=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*g*A,this._y=c*g*u-f*h*A,this._z=c*h*A+f*g*u,this._w=c*h*u-f*g*A;break;case"YXZ":this._x=f*h*u+c*g*A,this._y=c*g*u-f*h*A,this._z=c*h*A-f*g*u,this._w=c*h*u+f*g*A;break;case"ZXY":this._x=f*h*u-c*g*A,this._y=c*g*u+f*h*A,this._z=c*h*A+f*g*u,this._w=c*h*u-f*g*A;break;case"ZYX":this._x=f*h*u-c*g*A,this._y=c*g*u+f*h*A,this._z=c*h*A-f*g*u,this._w=c*h*u+f*g*A;break;case"YZX":this._x=f*h*u+c*g*A,this._y=c*g*u+f*h*A,this._z=c*h*A-f*g*u,this._w=c*h*u-f*g*A;break;case"XZY":this._x=f*h*u-c*g*A,this._y=c*g*u-f*h*A,this._z=c*h*A+f*g*u,this._w=c*h*u+f*g*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>u){let g=2*Math.sqrt(1+n-o-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>u){let g=2*Math.sqrt(1+o-n-u);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let g=1-e;return this._w=g*a+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ur.copy(this).projectOnVector(t),this.sub(ur)}reflect(t){return this.sub(ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ur=new N,jo=new Tn,Gn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Oe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oe):Oe.fromBufferAttribute(r,a),Oe.applyMatrix4(t.matrixWorld),this.expandByPoint(Oe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$i.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$i.copy(n.boundingBox)),$i.applyMatrix4(t.matrixWorld),this.union($i)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oe),Oe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pi),ts.subVectors(this.max,Pi),ei.subVectors(t.a,Pi),ni.subVectors(t.b,Pi),ii.subVectors(t.c,Pi),An.subVectors(ni,ei),xn.subVectors(ii,ni),Rn.subVectors(ei,ii);let e=[0,-An.z,An.y,0,-xn.z,xn.y,0,-Rn.z,Rn.y,An.z,0,-An.x,xn.z,0,-xn.x,Rn.z,0,-Rn.x,-An.y,An.x,0,-xn.y,xn.x,0,-Rn.y,Rn.x,0];return!fr(e,ei,ni,ii,ts)||(e=[1,0,0,0,1,0,0,0,1],!fr(e,ei,ni,ii,ts))?!1:(es.crossVectors(An,xn),e=[es.x,es.y,es.z],fr(e,ei,ni,ii,ts))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},tn=[new N,new N,new N,new N,new N,new N,new N,new N],Oe=new N,$i=new Gn,ei=new N,ni=new N,ii=new N,An=new N,xn=new N,Rn=new N,Pi=new N,ts=new N,es=new N,Pn=new N;function fr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pn.fromArray(i,r);let o=s.x*Math.abs(Pn.x)+s.y*Math.abs(Pn.y)+s.z*Math.abs(Pn.z),l=t.dot(Pn),c=e.dot(Pn),h=n.dot(Pn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vh=new Gn,Li=new N,dr=new N,zi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Li.subVectors(t,this.center);let e=Li.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Li,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Li.copy(t.center).add(dr)),this.expandByPoint(Li.copy(t.center).sub(dr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},en=new N,pr=new N,ns=new N,yn=new N,gr=new N,is=new N,mr=new N,Sa=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,en)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=en.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(en.copy(this.origin).addScaledVector(this.direction,e),en.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pr.copy(t).add(e).multiplyScalar(.5),ns.copy(e).sub(t).normalize(),yn.copy(this.origin).sub(pr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ns),o=yn.dot(this.direction),l=-yn.dot(ns),c=yn.lengthSq(),h=Math.abs(1-a*a),u,f,g,A;if(h>0)if(u=a*l-o,f=a*o-l,A=r*h,u>=0)if(f>=-A)if(f<=A){let m=1/h;u*=m,f*=m,g=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),g=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),g=-u*u+f*(f+2*l)+c;else f<=-A?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+f*(f+2*l)+c):f<=A?(u=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),g=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pr).addScaledVector(ns,f),g}intersectSphere(t,e){en.subVectors(t.center,this.origin);let n=en.dot(this.direction),s=en.dot(en)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,en)!==null}intersectTriangle(t,e,n,s,r){gr.subVectors(e,t),is.subVectors(n,t),mr.crossVectors(gr,is);let a=this.direction.dot(mr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yn.subVectors(this.origin,t);let l=o*this.direction.dot(is.crossVectors(yn,is));if(l<0)return null;let c=o*this.direction.dot(gr.cross(yn));if(c<0||l+c>a)return null;let h=-o*yn.dot(mr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,g,A,m,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,g,A,m,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,g,A,m,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=g,d[7]=A,d[11]=m,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/si.setFromMatrixColumn(t,0).length(),r=1/si.setFromMatrixColumn(t,1).length(),a=1/si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,g=a*u,A=o*h,m=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=g+A*c,e[5]=f-m*c,e[9]=-o*l,e[2]=m-f*c,e[6]=A+g*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,g=l*u,A=c*h,m=c*u;e[0]=f+m*o,e[4]=A*o-g,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=g*o-A,e[6]=m+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,g=l*u,A=c*h,m=c*u;e[0]=f-m*o,e[4]=-a*u,e[8]=A+g*o,e[1]=g+A*o,e[5]=a*h,e[9]=m-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,g=a*u,A=o*h,m=o*u;e[0]=l*h,e[4]=A*c-g,e[8]=f*c+m,e[1]=l*u,e[5]=m*c+f,e[9]=g*c-A,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,g=a*c,A=o*l,m=o*c;e[0]=l*h,e[4]=m-f*u,e[8]=A*u+g,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*u+A,e[10]=f-m*u}else if(t.order==="XZY"){let f=a*l,g=a*c,A=o*l,m=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+m,e[5]=a*h,e[9]=g*u-A,e[2]=A*u-g,e[6]=o*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_h,t,Ih)}lookAt(t,e,n){let s=this.elements;return we.subVectors(t,e),we.lengthSq()===0&&(we.z=1),we.normalize(),Cn.crossVectors(n,we),Cn.lengthSq()===0&&(Math.abs(n.z)===1?we.x+=1e-4:we.z+=1e-4,we.normalize(),Cn.crossVectors(n,we)),Cn.normalize(),ss.crossVectors(we,Cn),s[0]=Cn.x,s[4]=ss.x,s[8]=we.x,s[1]=Cn.y,s[5]=ss.y,s[9]=we.y,s[2]=Cn.z,s[6]=ss.z,s[10]=we.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],g=n[13],A=n[2],m=n[6],p=n[10],d=n[14],b=n[3],M=n[7],v=n[11],D=n[15],S=s[0],E=s[4],L=s[8],_=s[12],C=s[1],w=s[5],z=s[9],O=s[13],H=s[2],K=s[6],G=s[10],$=s[14],q=s[3],it=s[7],ct=s[11],vt=s[15];return r[0]=a*S+o*C+l*H+c*q,r[4]=a*E+o*w+l*K+c*it,r[8]=a*L+o*z+l*G+c*ct,r[12]=a*_+o*O+l*$+c*vt,r[1]=h*S+u*C+f*H+g*q,r[5]=h*E+u*w+f*K+g*it,r[9]=h*L+u*z+f*G+g*ct,r[13]=h*_+u*O+f*$+g*vt,r[2]=A*S+m*C+p*H+d*q,r[6]=A*E+m*w+p*K+d*it,r[10]=A*L+m*z+p*G+d*ct,r[14]=A*_+m*O+p*$+d*vt,r[3]=b*S+M*C+v*H+D*q,r[7]=b*E+M*w+v*K+D*it,r[11]=b*L+M*z+v*G+D*ct,r[15]=b*_+M*O+v*$+D*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],g=t[14],A=t[3],m=t[7],p=t[11],d=t[15];return A*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*g-n*l*g)+m*(+e*l*g-e*c*f+r*a*f-s*a*g+s*c*h-r*l*h)+p*(+e*c*u-e*o*g-r*a*u+n*a*g+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],g=t[11],A=t[12],m=t[13],p=t[14],d=t[15],b=u*p*c-m*f*c+m*l*g-o*p*g-u*l*d+o*f*d,M=A*f*c-h*p*c-A*l*g+a*p*g+h*l*d-a*f*d,v=h*m*c-A*u*c+A*o*g-a*m*g-h*o*d+a*u*d,D=A*u*l-h*m*l-A*o*f+a*m*f+h*o*p-a*u*p,S=e*b+n*M+s*v+r*D;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=b*E,t[1]=(m*f*r-u*p*r-m*s*g+n*p*g+u*s*d-n*f*d)*E,t[2]=(o*p*r-m*l*r+m*s*c-n*p*c-o*s*d+n*l*d)*E,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*g-n*l*g)*E,t[4]=M*E,t[5]=(h*p*r-A*f*r+A*s*g-e*p*g-h*s*d+e*f*d)*E,t[6]=(A*l*r-a*p*r-A*s*c+e*p*c+a*s*d-e*l*d)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*g+e*l*g)*E,t[8]=v*E,t[9]=(A*u*r-h*m*r-A*n*g+e*m*g+h*n*d-e*u*d)*E,t[10]=(a*m*r-A*o*r+A*n*c-e*m*c-a*n*d+e*o*d)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*g-e*o*g)*E,t[12]=D*E,t[13]=(h*m*s-A*u*s+A*n*f-e*m*f-h*n*p+e*u*p)*E,t[14]=(A*o*s-a*m*s-A*n*l+e*m*l+a*n*p-e*o*p)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,g=r*h,A=r*u,m=a*h,p=a*u,d=o*u,b=l*c,M=l*h,v=l*u,D=n.x,S=n.y,E=n.z;return s[0]=(1-(m+d))*D,s[1]=(g+v)*D,s[2]=(A-M)*D,s[3]=0,s[4]=(g-v)*S,s[5]=(1-(f+d))*S,s[6]=(p+b)*S,s[7]=0,s[8]=(A+M)*E,s[9]=(p-b)*E,s[10]=(1-(f+m))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=si.set(s[0],s[1],s[2]).length(),a=si.set(s[4],s[5],s[6]).length(),o=si.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ze.copy(this);let c=1/r,h=1/a,u=1/o;return ze.elements[0]*=c,ze.elements[1]*=c,ze.elements[2]*=c,ze.elements[4]*=h,ze.elements[5]*=h,ze.elements[6]*=h,ze.elements[8]*=u,ze.elements[9]*=u,ze.elements[10]*=u,e.setFromRotationMatrix(ze),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=hn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,A;if(o===hn)g=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Ss)g=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,g=(n+s)*h,A,m;if(o===hn)A=(a+r)*u,m=-2*u;else if(o===Ss)A=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=m,l[14]=-A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},si=new N,ze=new oe,_h=new N(0,0,0),Ih=new N(1,1,1),Cn=new N,ss=new N,we=new N,Qo=new oe,Zo=new Tn,Ke=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zo.setFromEuler(this),this.setFromQuaternion(Zo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mh=0,$o=new N,ri=new Tn,nn=new oe,rs=new N,Di=new N,bh=new N,Sh=new Tn,tl=new N(1,0,0),el=new N(0,1,0),nl=new N(0,0,1),il={type:"added"},Eh={type:"removed"},ai={type:"childadded",child:null},Ar={type:"childremoved",child:null},Ce=class i extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Ke,n=new Tn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Pt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ri.setFromAxisAngle(t,e),this.quaternion.multiply(ri),this}rotateOnWorldAxis(t,e){return ri.setFromAxisAngle(t,e),this.quaternion.premultiply(ri),this}rotateX(t){return this.rotateOnAxis(tl,t)}rotateY(t){return this.rotateOnAxis(el,t)}rotateZ(t){return this.rotateOnAxis(nl,t)}translateOnAxis(t,e){return $o.copy(t).applyQuaternion(this.quaternion),this.position.add($o.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tl,t)}translateY(t){return this.translateOnAxis(el,t)}translateZ(t){return this.translateOnAxis(nl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rs.copy(t):rs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(Di,rs,this.up):nn.lookAt(rs,Di,this.up),this.quaternion.setFromRotationMatrix(nn),s&&(nn.extractRotation(s.matrixWorld),ri.setFromRotationMatrix(nn),this.quaternion.premultiply(ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(il),ai.child=t,this.dispatchEvent(ai),ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eh),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(il),ai.child=t,this.dispatchEvent(ai),ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Di,t,bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Di,Sh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),g=a(t.animations),A=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new N(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=new N,sn=new N,xr=new N,rn=new N,oi=new N,li=new N,sl=new N,yr=new N,Cr=new N,vr=new N,_r=new re,Ir=new re,Mr=new re,On=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ke.subVectors(t,e),s.cross(ke);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ke.subVectors(s,e),sn.subVectors(n,e),xr.subVectors(t,e);let a=ke.dot(ke),o=ke.dot(sn),l=ke.dot(xr),c=sn.dot(sn),h=sn.dot(xr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,g=(c*l-o*h)*f,A=(a*h-o*l)*f;return r.set(1-g-A,A,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rn.x),l.addScaledVector(a,rn.y),l.addScaledVector(o,rn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _r.setScalar(0),Ir.setScalar(0),Mr.setScalar(0),_r.fromBufferAttribute(t,e),Ir.fromBufferAttribute(t,n),Mr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_r,r.x),a.addScaledVector(Ir,r.y),a.addScaledVector(Mr,r.z),a}static isFrontFacing(t,e,n,s){return ke.subVectors(n,e),sn.subVectors(t,e),ke.cross(sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ke.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),ke.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;oi.subVectors(s,n),li.subVectors(r,n),yr.subVectors(t,n);let l=oi.dot(yr),c=li.dot(yr);if(l<=0&&c<=0)return e.copy(n);Cr.subVectors(t,s);let h=oi.dot(Cr),u=li.dot(Cr);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(oi,a);vr.subVectors(t,r);let g=oi.dot(vr),A=li.dot(vr);if(A>=0&&g<=A)return e.copy(r);let m=g*c-l*A;if(m<=0&&c>=0&&A<=0)return o=c/(c-A),e.copy(n).addScaledVector(li,o);let p=h*A-g*u;if(p<=0&&u-h>=0&&g-A>=0)return sl.subVectors(r,s),o=(u-h)/(u-h+(g-A)),e.copy(s).addScaledVector(sl,o);let d=1/(p+m+f);return a=m*d,o=f*d,e.copy(n).addScaledVector(oi,a).addScaledVector(li,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},as={h:0,s:0,l:0};function br(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ht.workingColorSpace){if(t=ph(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=br(a,r,t+1/3),this.g=br(a,r,t),this.b=br(a,r,t-1/3)}return Ht.toWorkingColorSpace(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=Zl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}copyLinearToSRGB(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Ht.fromWorkingColorSpace(pe.copy(this),t),Math.round(be(pe.r*255,0,255))*65536+Math.round(be(pe.g*255,0,255))*256+Math.round(be(pe.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.fromWorkingColorSpace(pe.copy(this),e);let n=pe.r,s=pe.g,r=pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(pe.copy(this),e),t.r=pe.r,t.g=pe.g,t.b=pe.b,t}getStyle(t=De){Ht.fromWorkingColorSpace(pe.copy(this),t);let e=pe.r,n=pe.g,s=pe.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vn),this.setHSL(vn.h+t,vn.s+e,vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vn),t.getHSL(as);let n=lr(vn.h,as.h,e),s=lr(vn.s,as.s,e),r=lr(vn.l,as.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pe=new zt;zt.NAMES=Zl;var wh=0,Wn=class extends wn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Wi(),this.name="",this.blending=pi,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Fr,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ko,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Fr&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ko&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rs=class extends Wn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var le=new N,os=new Wt,Ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qo,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.applyMatrix3(t),this.setXY(e,os.x,os.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix3(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix4(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyNormalMatrix(t),this.setXYZ(e,le.x,le.y,le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.transformDirection(t),this.setXYZ(e,le.x,le.y,le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qo&&(t.usage=this.usage),t}};var Ps=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ls=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},Th=0,Le=new oe,Sr=new Ce,ci=new N,Te=new Gn,Ui=new Gn,ue=new N,pn=class i extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ql(t)?Ls:Ps)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Le.makeRotationFromQuaternion(t),this.applyMatrix4(Le),this}rotateX(t){return Le.makeRotationX(t),this.applyMatrix4(Le),this}rotateY(t){return Le.makeRotationY(t),this.applyMatrix4(Le),this}rotateZ(t){return Le.makeRotationZ(t),this.applyMatrix4(Le),this}translate(t,e,n){return Le.makeTranslation(t,e,n),this.applyMatrix4(Le),this}scale(t,e,n){return Le.makeScale(t,e,n),this.applyMatrix4(Le),this}lookAt(t){return Sr.lookAt(t),Sr.updateMatrix(),this.applyMatrix4(Sr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ci).negate(),this.translate(ci.x,ci.y,ci.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Te.setFromBufferAttribute(r),this.morphTargetsRelative?(ue.addVectors(this.boundingBox.min,Te.min),this.boundingBox.expandByPoint(ue),ue.addVectors(this.boundingBox.max,Te.max),this.boundingBox.expandByPoint(ue)):(this.boundingBox.expandByPoint(Te.min),this.boundingBox.expandByPoint(Te.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Te.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ui.setFromBufferAttribute(o),this.morphTargetsRelative?(ue.addVectors(Te.min,Ui.min),Te.expandByPoint(ue),ue.addVectors(Te.max,Ui.max),Te.expandByPoint(ue)):(Te.expandByPoint(Ui.min),Te.expandByPoint(Ui.max))}Te.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ue.fromBufferAttribute(o,c),l&&(ci.fromBufferAttribute(t,c),ue.add(ci)),s=Math.max(s,n.distanceToSquared(ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new N,l[L]=new N;let c=new N,h=new N,u=new N,f=new Wt,g=new Wt,A=new Wt,m=new N,p=new N;function d(L,_,C){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,C),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,_),A.fromBufferAttribute(r,C),h.sub(c),u.sub(c),g.sub(f),A.sub(f);let w=1/(g.x*A.y-A.x*g.y);isFinite(w)&&(m.copy(h).multiplyScalar(A.y).addScaledVector(u,-g.y).multiplyScalar(w),p.copy(u).multiplyScalar(g.x).addScaledVector(h,-A.x).multiplyScalar(w),o[L].add(m),o[_].add(m),o[C].add(m),l[L].add(p),l[_].add(p),l[C].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,_=b.length;L<_;++L){let C=b[L],w=C.start,z=C.count;for(let O=w,H=w+z;O<H;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new N,v=new N,D=new N,S=new N;function E(L){D.fromBufferAttribute(s,L),S.copy(D);let _=o[L];M.copy(_),M.sub(D.multiplyScalar(D.dot(_))).normalize(),v.crossVectors(S,_);let w=v.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,w)}for(let L=0,_=b.length;L<_;++L){let C=b[L],w=C.start,z=C.count;for(let O=w,H=w+z;O<H;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,g=t.count;f<g;f+=3){let A=t.getX(f+0),m=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,A),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ue.fromBufferAttribute(t,e),ue.normalize(),t.setXYZ(e,ue.x,ue.y,ue.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),g=0,A=0;for(let m=0,p=l.length;m<p;m++){o.isInterleavedBufferAttribute?g=l[m]*o.data.stride+o.offset:g=l[m]*h;for(let d=0;d<h;d++)f[A++]=c[g++]}return new Ue(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],g=t(f,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let g=c[u];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,g=u.length;f<g;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rl=new oe,Ln=new Sa,ls=new zi,al=new N,cs=new N,hs=new N,us=new N,Er=new N,fs=new N,ol=new N,ds=new N,ge=class extends Ce{constructor(t=new pn,e=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){fs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Er.fromBufferAttribute(u,t),a?fs.addScaledVector(Er,h):fs.addScaledVector(Er.sub(e),h))}e.add(fs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(r),Ln.copy(t.ray).recast(t.near),!(ls.containsPoint(Ln.origin)===!1&&(Ln.intersectSphere(ls,al)===null||Ln.origin.distanceToSquared(al)>(t.far-t.near)**2))&&(rl.copy(r).invert(),Ln.copy(t.ray).applyMatrix4(rl),!(n.boundingBox!==null&&Ln.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ln)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,m=f.length;A<m;A++){let p=f[A],d=a[p.materialIndex],b=Math.max(p.start,g.start),M=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let v=b,D=M;v<D;v+=3){let S=o.getX(v),E=o.getX(v+1),L=o.getX(v+2);s=ps(this,d,t,n,c,h,u,S,E,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let A=Math.max(0,g.start),m=Math.min(o.count,g.start+g.count);for(let p=A,d=m;p<d;p+=3){let b=o.getX(p),M=o.getX(p+1),v=o.getX(p+2);s=ps(this,a,t,n,c,h,u,b,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,m=f.length;A<m;A++){let p=f[A],d=a[p.materialIndex],b=Math.max(p.start,g.start),M=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let v=b,D=M;v<D;v+=3){let S=v,E=v+1,L=v+2;s=ps(this,d,t,n,c,h,u,S,E,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let A=Math.max(0,g.start),m=Math.min(l.count,g.start+g.count);for(let p=A,d=m;p<d;p+=3){let b=p,M=p+1,v=p+2;s=ps(this,a,t,n,c,h,u,b,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Vh(i,t,e,n,s,r,a,o){let l;if(t.side===Se?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===En,o),l===null)return null;ds.copy(o),ds.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ds);return c<e.near||c>e.far?null:{distance:c,point:ds.clone(),object:i}}function ps(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,cs),i.getVertexPosition(l,hs),i.getVertexPosition(c,us);let h=Vh(i,t,e,n,cs,hs,us,ol);if(h){let u=new N;On.getBarycoord(ol,cs,hs,us,u),s&&(h.uv=On.getInterpolatedAttribute(s,o,l,c,u,new Wt)),r&&(h.uv1=On.getInterpolatedAttribute(r,o,l,c,u,new Wt)),a&&(h.normal=On.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};On.getNormal(cs,hs,us,f.normal),h.face=f,h.barycoord=u}return h}var Xn=class i extends pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,g=0;A("z","y","x",-1,-1,n,e,t,a,r,0),A("z","y","x",1,-1,n,e,-t,a,r,1),A("x","z","y",1,1,t,n,e,s,a,2),A("x","z","y",1,-1,t,n,-e,s,a,3),A("x","y","z",1,-1,t,e,n,s,r,4),A("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function A(m,p,d,b,M,v,D,S,E,L,_){let C=v/E,w=D/L,z=v/2,O=D/2,H=S/2,K=E+1,G=L+1,$=0,q=0,it=new N;for(let ct=0;ct<G;ct++){let vt=ct*w-O;for(let Ut=0;Ut<K;Ut++){let jt=Ut*C-z;it[m]=jt*b,it[p]=vt*M,it[d]=H,c.push(it.x,it.y,it.z),it[m]=0,it[p]=0,it[d]=S>0?1:-1,h.push(it.x,it.y,it.z),u.push(Ut/E),u.push(1-ct/L),$+=1}}for(let ct=0;ct<L;ct++)for(let vt=0;vt<E;vt++){let Ut=f+vt+K*ct,jt=f+vt+K*(ct+1),X=f+(vt+1)+K*(ct+1),tt=f+(vt+1)+K*ct;l.push(Ut,jt,tt),l.push(jt,X,tt),q+=6}o.addGroup(g,q,_),g+=q,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ii(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xe(i){let t={};for(let e=0;e<i.length;e++){let n=Ii(i[e]);for(let s in n)t[s]=n[s]}return t}function Rh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $l(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var Ph={clone:Ii,merge:xe},Lh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Wn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lh,this.fragmentShader=Dh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Rh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ds=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_n=new N,ll=new Wt,cl=new Wt,Ve=class extends Ds{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_n.x,_n.y).multiplyScalar(-t/_n.z),_n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_n.x,_n.y).multiplyScalar(-t/_n.z)}getViewSize(t,e){return this.getViewBounds(t,ll,cl),e.subVectors(cl,ll)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hi=-90,ui=1,Ea=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(hi,ui,t,e);s.layers=this.layers,this.add(s);let r=new Ve(hi,ui,t,e);r.layers=this.layers,this.add(r);let a=new Ve(hi,ui,t,e);a.layers=this.layers,this.add(a);let o=new Ve(hi,ui,t,e);o.layers=this.layers,this.add(o);let l=new Ve(hi,ui,t,e);l.layers=this.layers,this.add(l);let c=new Ve(hi,ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,g),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},Us=class extends Ne{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:yi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Us(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:bn});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===qn&&(e.minFilter=Je),new Ea(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},wr=new N,Uh=new N,Nh=new Pt,on=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wr.subVectors(n,e).cross(Uh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nh.getNormalMatrix(t),s=this.coplanarPoint(wr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dn=new zi,gs=new N,ki=class{constructor(t=new on,e=new on,n=new on,s=new on,r=new on,a=new on){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],g=s[8],A=s[9],m=s[10],p=s[11],d=s[12],b=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,p-g,v-d).normalize(),n[1].setComponents(l+r,f+c,p+g,v+d).normalize(),n[2].setComponents(l+a,f+h,p+A,v+b).normalize(),n[3].setComponents(l-a,f-h,p-A,v-b).normalize(),n[4].setComponents(l-o,f-u,p-m,v-M).normalize(),e===hn)n[5].setComponents(l+o,f+u,p+m,v+M).normalize();else if(e===Ss)n[5].setComponents(o,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dn)}intersectsSprite(t){return Dn.center.set(0,0,0),Dn.radius=.7071067811865476,Dn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gs.x=s.normal.x>0?t.max.x:t.min.x,gs.y=s.normal.y>0?t.max.y:t.min.y,gs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fh(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((g,A)=>g.start-A.start);let f=0;for(let g=1;g<u.length;g++){let A=u[f],m=u[g];m.start<=A.start+A.count+1?A.count=Math.max(A.count,m.start+m.count-A.start):(++f,u[f]=m)}u.length=f+1;for(let g=0,A=u.length;g<A;g++){let m=u[g];i.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ns=class i extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,g=[],A=[],m=[],p=[];for(let d=0;d<h;d++){let b=d*f-a;for(let M=0;M<c;M++){let v=M*u-r;A.push(v,-b,0),m.push(0,0,1),p.push(M/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){let M=b+c*d,v=b+c*(d+1),D=b+1+c*(d+1),S=b+1+c*d;g.push(M,v,S),g.push(v,D,S)}this.setIndex(g),this.setAttribute("position",new ye(A,3)),this.setAttribute("normal",new ye(m,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Bh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oh=`#ifdef USE_ALPHAHASH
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
#endif`,zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gh=`#ifdef USE_AOMAP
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
#endif`,Wh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xh=`#ifdef USE_BATCHING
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
#endif`,Yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qh=`#ifdef USE_IRIDESCENCE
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
#endif`,Zh=`#ifdef USE_BUMPMAP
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
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,au=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ou=`#define PI 3.141592653589793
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
} // validated`,lu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cu=`vec3 transformedNormal = objectNormal;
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
#endif`,hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,du=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",gu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xu=`#ifdef USE_ENVMAP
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
#endif`,yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bu=`#ifdef USE_GRADIENTMAP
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
}`,Su=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tu=`uniform bool receiveShadow;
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
#endif`,Vu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uu=`PhysicalMaterial material;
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
#endif`,Nu=`struct PhysicalMaterial {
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
}`,Fu=`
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
#endif`,Bu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ou=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ku=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yu=`#if defined( USE_POINTS_UV )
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
#endif`,Ju=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ku=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ju=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$u=`#ifdef USE_MORPHTARGETS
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
#endif`,tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,of=`#ifdef USE_NORMALMAP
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
#endif`,lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,df=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,If=`float getShadowMask() {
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
}`,Mf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bf=`#ifdef USE_SKINNING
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
#endif`,Sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ef=`#ifdef USE_SKINNING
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
#endif`,wf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pf=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#ifdef USE_TRANSMISSION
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Of=`uniform sampler2D t2D;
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`#include <common>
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
}`,Wf=`#if DEPTH_PACKING == 3200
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
}`,Xf=`#define DISTANCE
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
}`,Yf=`#define DISTANCE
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
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,Zf=`#include <common>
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
}`,$f=`uniform vec3 diffuse;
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
}`,td=`#define LAMBERT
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
}`,ed=`#define LAMBERT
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
}`,nd=`#define MATCAP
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
}`,id=`#define MATCAP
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
}`,sd=`#define NORMAL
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
}`,rd=`#define NORMAL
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
}`,ad=`#define PHONG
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
}`,od=`#define PHONG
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
}`,ld=`#define STANDARD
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
}`,cd=`#define STANDARD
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
}`,hd=`#define TOON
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
}`,ud=`#define TOON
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
}`,fd=`uniform float size;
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
}`,dd=`uniform vec3 diffuse;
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
}`,pd=`#include <common>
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
}`,gd=`uniform vec3 color;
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
}`,md=`uniform float rotation;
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
}`,Ad=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:Bh,alphahash_pars_fragment:Oh,alphamap_fragment:zh,alphamap_pars_fragment:kh,alphatest_fragment:qh,alphatest_pars_fragment:Hh,aomap_fragment:Gh,aomap_pars_fragment:Wh,batching_pars_vertex:Xh,batching_vertex:Yh,begin_vertex:Jh,beginnormal_vertex:Kh,bsdfs:jh,iridescence_fragment:Qh,bumpmap_pars_fragment:Zh,clipping_planes_fragment:$h,clipping_planes_pars_fragment:tu,clipping_planes_pars_vertex:eu,clipping_planes_vertex:nu,color_fragment:iu,color_pars_fragment:su,color_pars_vertex:ru,color_vertex:au,common:ou,cube_uv_reflection_fragment:lu,defaultnormal_vertex:cu,displacementmap_pars_vertex:hu,displacementmap_vertex:uu,emissivemap_fragment:fu,emissivemap_pars_fragment:du,colorspace_fragment:pu,colorspace_pars_fragment:gu,envmap_fragment:mu,envmap_common_pars_fragment:Au,envmap_pars_fragment:xu,envmap_pars_vertex:yu,envmap_physical_pars_fragment:Vu,envmap_vertex:Cu,fog_vertex:vu,fog_pars_vertex:_u,fog_fragment:Iu,fog_pars_fragment:Mu,gradientmap_pars_fragment:bu,lightmap_pars_fragment:Su,lights_lambert_fragment:Eu,lights_lambert_pars_fragment:wu,lights_pars_begin:Tu,lights_toon_fragment:Ru,lights_toon_pars_fragment:Pu,lights_phong_fragment:Lu,lights_phong_pars_fragment:Du,lights_physical_fragment:Uu,lights_physical_pars_fragment:Nu,lights_fragment_begin:Fu,lights_fragment_maps:Bu,lights_fragment_end:Ou,logdepthbuf_fragment:zu,logdepthbuf_pars_fragment:ku,logdepthbuf_pars_vertex:qu,logdepthbuf_vertex:Hu,map_fragment:Gu,map_pars_fragment:Wu,map_particle_fragment:Xu,map_particle_pars_fragment:Yu,metalnessmap_fragment:Ju,metalnessmap_pars_fragment:Ku,morphinstance_vertex:ju,morphcolor_vertex:Qu,morphnormal_vertex:Zu,morphtarget_pars_vertex:$u,morphtarget_vertex:tf,normal_fragment_begin:ef,normal_fragment_maps:nf,normal_pars_fragment:sf,normal_pars_vertex:rf,normal_vertex:af,normalmap_pars_fragment:of,clearcoat_normal_fragment_begin:lf,clearcoat_normal_fragment_maps:cf,clearcoat_pars_fragment:hf,iridescence_pars_fragment:uf,opaque_fragment:ff,packing:df,premultiplied_alpha_fragment:pf,project_vertex:gf,dithering_fragment:mf,dithering_pars_fragment:Af,roughnessmap_fragment:xf,roughnessmap_pars_fragment:yf,shadowmap_pars_fragment:Cf,shadowmap_pars_vertex:vf,shadowmap_vertex:_f,shadowmask_pars_fragment:If,skinbase_vertex:Mf,skinning_pars_vertex:bf,skinning_vertex:Sf,skinnormal_vertex:Ef,specularmap_fragment:wf,specularmap_pars_fragment:Tf,tonemapping_fragment:Vf,tonemapping_pars_fragment:Rf,transmission_fragment:Pf,transmission_pars_fragment:Lf,uv_pars_fragment:Df,uv_pars_vertex:Uf,uv_vertex:Nf,worldpos_vertex:Ff,background_vert:Bf,background_frag:Of,backgroundCube_vert:zf,backgroundCube_frag:kf,cube_vert:qf,cube_frag:Hf,depth_vert:Gf,depth_frag:Wf,distanceRGBA_vert:Xf,distanceRGBA_frag:Yf,equirect_vert:Jf,equirect_frag:Kf,linedashed_vert:jf,linedashed_frag:Qf,meshbasic_vert:Zf,meshbasic_frag:$f,meshlambert_vert:td,meshlambert_frag:ed,meshmatcap_vert:nd,meshmatcap_frag:id,meshnormal_vert:sd,meshnormal_frag:rd,meshphong_vert:ad,meshphong_frag:od,meshphysical_vert:ld,meshphysical_frag:cd,meshtoon_vert:hd,meshtoon_frag:ud,points_vert:fd,points_frag:dd,shadow_vert:pd,shadow_frag:gd,sprite_vert:md,sprite_frag:Ad},et={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Ye={basic:{uniforms:xe([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:xe([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new zt(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:xe([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:xe([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:xe([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new zt(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:xe([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:xe([et.points,et.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:xe([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:xe([et.common,et.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:xe([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:xe([et.sprite,et.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:xe([et.common,et.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:xe([et.lights,et.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};Ye.physical={uniforms:xe([Ye.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var ms={r:0,b:0,g:0},Un=new Ke,xd=new oe;function yd(i,t,e,n,s,r,a){let o=new zt(0),l=r===!0?0:1,c,h,u=null,f=0,g=null;function A(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function m(b){let M=!1,v=A(b);v===null?d(o,l):v&&v.isColor&&(d(v,1),M=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(b,M){let v=A(M);v&&(v.isCubeTexture||v.mapping===Xs)?(h===void 0&&(h=new ge(new Xn(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Ii(Ye.backgroundCube.uniforms),vertexShader:Ye.backgroundCube.vertexShader,fragmentShader:Ye.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Un.copy(M.backgroundRotation),Un.x*=-1,Un.y*=-1,Un.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Un.y*=-1,Un.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xd.makeRotationFromEuler(Un)),h.material.toneMapped=Ht.getTransfer(v.colorSpace)!==Kt,(u!==v||f!==v.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,g=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ge(new Ns(2,2),new je({name:"BackgroundMaterial",uniforms:Ii(Ye.background.uniforms),vertexShader:Ye.background.vertexShader,fragmentShader:Ye.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(v.colorSpace)!==Kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,g=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,M){b.getRGB(ms,$l(i)),n.buffers.color.setClear(ms.r,ms.g,ms.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(o,l)},render:m,addToRenderList:p}}function Cd(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,w,z,O,H){let K=!1,G=u(O,z,w);r!==G&&(r=G,c(r.object)),K=g(C,O,z,H),K&&A(C,O,z,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(C,w,z,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,w,z){let O=z.wireframe===!0,H=n[C.id];H===void 0&&(H={},n[C.id]=H);let K=H[w.id];K===void 0&&(K={},H[w.id]=K);let G=K[O];return G===void 0&&(G=f(l()),K[O]=G),G}function f(C){let w=[],z=[],O=[];for(let H=0;H<e;H++)w[H]=0,z[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:z,attributeDivisors:O,object:C,attributes:{},index:null}}function g(C,w,z,O){let H=r.attributes,K=w.attributes,G=0,$=z.getAttributes();for(let q in $)if($[q].location>=0){let ct=H[q],vt=K[q];if(vt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),ct===void 0||ct.attribute!==vt||vt&&ct.data!==vt.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function A(C,w,z,O){let H={},K=w.attributes,G=0,$=z.getAttributes();for(let q in $)if($[q].location>=0){let ct=K[q];ct===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor));let vt={};vt.attribute=ct,ct&&ct.data&&(vt.data=ct.data),H[q]=vt,G++}r.attributes=H,r.attributesNum=G,r.index=O}function m(){let C=r.newAttributes;for(let w=0,z=C.length;w<z;w++)C[w]=0}function p(C){d(C,0)}function d(C,w){let z=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;z[C]=1,O[C]===0&&(i.enableVertexAttribArray(C),O[C]=1),H[C]!==w&&(i.vertexAttribDivisor(C,w),H[C]=w)}function b(){let C=r.newAttributes,w=r.enabledAttributes;for(let z=0,O=w.length;z<O;z++)w[z]!==C[z]&&(i.disableVertexAttribArray(z),w[z]=0)}function M(C,w,z,O,H,K,G){G===!0?i.vertexAttribIPointer(C,w,z,H,K):i.vertexAttribPointer(C,w,z,O,H,K)}function v(C,w,z,O){m();let H=O.attributes,K=z.getAttributes(),G=w.defaultAttributeValues;for(let $ in K){let q=K[$];if(q.location>=0){let it=H[$];if(it===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),it!==void 0){let ct=it.normalized,vt=it.itemSize,Ut=t.get(it);if(Ut===void 0)continue;let jt=Ut.buffer,X=Ut.type,tt=Ut.bytesPerElement,At=X===i.INT||X===i.UNSIGNED_INT||it.gpuType===$a;if(it.isInterleavedBufferAttribute){let st=it.data,bt=st.stride,Tt=it.offset;if(st.isInstancedInterleavedBuffer){for(let Nt=0;Nt<q.locationSize;Nt++)d(q.location+Nt,st.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Nt=0;Nt<q.locationSize;Nt++)p(q.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Nt=0;Nt<q.locationSize;Nt++)M(q.location+Nt,vt/q.locationSize,X,ct,bt*tt,(Tt+vt/q.locationSize*Nt)*tt,At)}else{if(it.isInstancedBufferAttribute){for(let st=0;st<q.locationSize;st++)d(q.location+st,it.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let st=0;st<q.locationSize;st++)p(q.location+st);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let st=0;st<q.locationSize;st++)M(q.location+st,vt/q.locationSize,X,ct,vt*tt,vt/q.locationSize*st*tt,At)}}else if(G!==void 0){let ct=G[$];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(q.location,ct);break;case 3:i.vertexAttrib3fv(q.location,ct);break;case 4:i.vertexAttrib4fv(q.location,ct);break;default:i.vertexAttrib1fv(q.location,ct)}}}}b()}function D(){L();for(let C in n){let w=n[C];for(let z in w){let O=w[z];for(let H in O)h(O[H].object),delete O[H];delete w[z]}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let w=n[C.id];for(let z in w){let O=w[z];for(let H in O)h(O[H].object),delete O[H];delete w[z]}delete n[C.id]}function E(C){for(let w in n){let z=n[w];if(z[C.id]===void 0)continue;let O=z[C.id];for(let H in O)h(O[H].object),delete O[H];delete z[C.id]}}function L(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:_,dispose:D,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:p,disableUnusedAttributes:b}}function vd(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let g=0;for(let A=0;A<u;A++)g+=h[A];e.update(g,n,1)}function l(c,h,u,f){if(u===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let A=0;A<c.length;A++)a(c[A],h[A],f[A]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let A=0;for(let m=0;m<u;m++)A+=h[m]*f[m];e.update(A,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _d(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==qe&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let L=E===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==cn&&!L)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=A>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:A,maxTextureSize:m,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:D,maxSamples:S}}function Id(i){let t=this,e=null,n=0,s=!1,r=!1,a=new on,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let g=u.length!==0||f||n!==0||s;return s=f,n=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,g){let A=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||A===null||A.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,M=b*4,v=d.clippingState||null;l.value=v,v=h(A,f,M,g);for(let D=0;D!==M;++D)v[D]=e[D];d.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,g,A){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=l.value,A!==!0||p===null){let d=g+m*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,v=g;M!==m;++M,v+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}function Md(i){let t=new WeakMap;function e(a,o){return o===Wr?a.mapping=yi:o===Xr&&(a.mapping=Ci),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wr||o===Xr)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wa(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mi=class extends Ds{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},di=4,hl=[.125,.215,.35,.446,.526,.582],zn=20,Tr=new Mi,ul=new zt,Vr=null,Rr=0,Pr=0,Lr=!1,Fn=(1+Math.sqrt(5))/2,fi=1/Fn,fl=[new N(-Fn,fi,0),new N(Fn,fi,0),new N(-fi,0,Fn),new N(fi,0,Fn),new N(0,Fn,-fi),new N(0,Fn,fi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Fs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vr=this._renderer.getRenderTarget(),Rr=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),Lr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr,Rr,Pr),this._renderer.xr.enabled=Lr,t.scissorTest=!1,As(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yi||t.mapping===Ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget(),Rr=this._renderer.getActiveCubeFace(),Pr=this._renderer.getActiveMipmapLevel(),Lr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Gi,format:qe,colorSpace:Si,depthBuffer:!1},s=dl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bd(r)),this._blurMaterial=Sd(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,Tr)}_sceneToCubeUV(t,e,n,s){let o=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ul),h.toneMapping=Sn,h.autoClear=!1;let g=new Rs({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),A=new ge(new Xn,g),m=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(ul),m=!0);for(let d=0;d<6;d++){let b=d%3;b===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):b===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let M=this._cubeSize;As(s,b*M,d>2?M:0,M,M),h.setRenderTarget(s),m&&h.render(A,o),h.render(t,o)}A.geometry.dispose(),A.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===yi||t.mapping===Ci;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;As(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Tr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fl[(s-r-1)%fl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[s],c),f=c.uniforms,g=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*zn-1),m=r/A,p=isFinite(r)?1+Math.floor(h*m):zn;p>zn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zn}`);let d=[],b=0;for(let E=0;E<zn;++E){let L=E/m,_=Math.exp(-L*L/2);d.push(_),E===0?b+=_:E<p&&(b+=2*_)}for(let E=0;E<d.length;E++)d[E]=d[E]/b;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=A,f.mipInt.value=M-n;let v=this._sizeLods[s],D=3*v*(s>M-di?s-M+di:0),S=4*(this._cubeSize-v);As(e,D,S,3*v,2*v),l.setRenderTarget(e),l.render(u,Tr)}};function bd(i){let t=[],e=[],n=[],s=i,r=i-di+1+hl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-di?l=hl[a-i+di-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],g=6,A=6,m=3,p=2,d=1,b=new Float32Array(m*A*g),M=new Float32Array(p*A*g),v=new Float32Array(d*A*g);for(let S=0;S<g;S++){let E=S%3*2/3-1,L=S>2?0:-1,_=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];b.set(_,m*A*S),M.set(f,p*A*S);let C=[S,S,S,S,S,S];v.set(C,d*A*S)}let D=new pn;D.setAttribute("position",new Ue(b,m)),D.setAttribute("uv",new Ue(M,p)),D.setAttribute("faceIndex",new Ue(v,d)),t.push(D),s>di&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dl(i,t,e){let n=new dn(i,t,e);return n.texture.mapping=Xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function As(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sd(i,t,e){let n=new Float32Array(zn),s=new N(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ro(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function pl(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ro(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function gl(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function ro(){return`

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
	`}function Ed(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Wr||l===Xr,h=l===yi||l===Ci;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Fs(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let g=o.image;return c&&g&&g.height>0||h&&g&&s(g)?(e===null&&(e=new Fs(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function wd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ni("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Td(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let A in f.attributes)t.remove(f.attributes[A]);for(let A in f.morphAttributes){let m=f.morphAttributes[A];for(let p=0,d=m.length;p<d;p++)t.remove(m[p])}f.removeEventListener("dispose",a),delete s[f.id];let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let A in f)t.update(f[A],i.ARRAY_BUFFER);let g=u.morphAttributes;for(let A in g){let m=g[A];for(let p=0,d=m.length;p<d;p++)t.update(m[p],i.ARRAY_BUFFER)}}function c(u){let f=[],g=u.index,A=u.attributes.position,m=0;if(g!==null){let b=g.array;m=g.version;for(let M=0,v=b.length;M<v;M+=3){let D=b[M+0],S=b[M+1],E=b[M+2];f.push(D,S,S,E,E,D)}}else if(A!==void 0){let b=A.array;m=A.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let D=M+0,S=M+1,E=M+2;f.push(D,S,S,E,E,D)}}else return;let p=new(Ql(f)?Ls:Ps)(f,1);p.version=m;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let g=u.index;g!==null&&f.version<g.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Vd(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,g){i.drawElements(n,g,r,f*a),e.update(g,n,1)}function c(f,g,A){A!==0&&(i.drawElementsInstanced(n,g,r,f*a,A),e.update(g,n,A))}function h(f,g,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,f,0,A);let p=0;for(let d=0;d<A;d++)p+=g[d];e.update(p,n,1)}function u(f,g,A,m){if(A===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/a,g[d],m[d]);else{p.multiDrawElementsInstancedWEBGL(n,g,0,r,f,0,m,0,A);let d=0;for(let b=0;b<A;b++)d+=g[b]*m[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pd(i,t,e){let n=new WeakMap,s=new re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let _=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;g===!0&&(M=1),A===!0&&(M=2),m===!0&&(M=3);let v=o.attributes.position.count*M,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*D*4*u),E=new Ts(S,v,D,u);E.type=cn,E.needsUpdate=!0;let L=M*4;for(let C=0;C<u;C++){let w=p[C],z=d[C],O=b[C],H=v*D*4*C;for(let K=0;K<w.count;K++){let G=K*L;g===!0&&(s.fromBufferAttribute(w,K),S[H+G+0]=s.x,S[H+G+1]=s.y,S[H+G+2]=s.z,S[H+G+3]=0),A===!0&&(s.fromBufferAttribute(z,K),S[H+G+4]=s.x,S[H+G+5]=s.y,S[H+G+6]=s.z,S[H+G+7]=0),m===!0&&(s.fromBufferAttribute(O,K),S[H+G+8]=s.x,S[H+G+9]=s.y,S[H+G+10]=s.z,S[H+G+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Wt(v,D)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];let A=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",A),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ld(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Bs=class extends Ne{constructor(t,e,n,s,r,a,o,l,c,h=gi){if(h!==gi&&h!==_i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gi&&(n=Hn),n===void 0&&h===_i&&(n=vi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ec=new Ne,ml=new Bs(1,1),nc=new Ts,ic=new ba,sc=new Us,Al=[],xl=[],yl=new Float32Array(16),Cl=new Float32Array(9),vl=new Float32Array(4);function Ei(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Al[s];if(r===void 0&&(r=new Float32Array(s),Al[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function he(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Js(i,t){let e=xl[t];e===void 0&&(e=new Int32Array(t),xl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ud(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2fv(this.addr,t),he(e,t)}}function Nd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ce(e,t))return;i.uniform3fv(this.addr,t),he(e,t)}}function Fd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4fv(this.addr,t),he(e,t)}}function Bd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),he(e,t)}else{if(ce(e,n))return;vl.set(n),i.uniformMatrix2fv(this.addr,!1,vl),he(e,n)}}function Od(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),he(e,t)}else{if(ce(e,n))return;Cl.set(n),i.uniformMatrix3fv(this.addr,!1,Cl),he(e,n)}}function zd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),he(e,t)}else{if(ce(e,n))return;yl.set(n),i.uniformMatrix4fv(this.addr,!1,yl),he(e,n)}}function kd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2iv(this.addr,t),he(e,t)}}function Hd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;i.uniform3iv(this.addr,t),he(e,t)}}function Gd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4iv(this.addr,t),he(e,t)}}function Wd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2uiv(this.addr,t),he(e,t)}}function Yd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;i.uniform3uiv(this.addr,t),he(e,t)}}function Jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4uiv(this.addr,t),he(e,t)}}function Kd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ml.compareFunction=jl,r=ml):r=ec,e.setTexture2D(t||r,s)}function jd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ic,s)}function Qd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sc,s)}function Zd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nc,s)}function $d(i){switch(i){case 5126:return Dd;case 35664:return Ud;case 35665:return Nd;case 35666:return Fd;case 35674:return Bd;case 35675:return Od;case 35676:return zd;case 5124:case 35670:return kd;case 35667:case 35671:return qd;case 35668:case 35672:return Hd;case 35669:case 35673:return Gd;case 5125:return Wd;case 36294:return Xd;case 36295:return Yd;case 36296:return Jd;case 35678:case 36198:case 36298:case 36306:case 35682:return Kd;case 35679:case 36299:case 36307:return jd;case 35680:case 36300:case 36308:case 36293:return Qd;case 36289:case 36303:case 36311:case 36292:return Zd}}function tp(i,t){i.uniform1fv(this.addr,t)}function ep(i,t){let e=Ei(t,this.size,2);i.uniform2fv(this.addr,e)}function np(i,t){let e=Ei(t,this.size,3);i.uniform3fv(this.addr,e)}function ip(i,t){let e=Ei(t,this.size,4);i.uniform4fv(this.addr,e)}function sp(i,t){let e=Ei(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rp(i,t){let e=Ei(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ap(i,t){let e=Ei(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function op(i,t){i.uniform1iv(this.addr,t)}function lp(i,t){i.uniform2iv(this.addr,t)}function cp(i,t){i.uniform3iv(this.addr,t)}function hp(i,t){i.uniform4iv(this.addr,t)}function up(i,t){i.uniform1uiv(this.addr,t)}function fp(i,t){i.uniform2uiv(this.addr,t)}function dp(i,t){i.uniform3uiv(this.addr,t)}function pp(i,t){i.uniform4uiv(this.addr,t)}function gp(i,t,e){let n=this.cache,s=t.length,r=Js(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ec,r[a])}function mp(i,t,e){let n=this.cache,s=t.length,r=Js(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ic,r[a])}function Ap(i,t,e){let n=this.cache,s=t.length,r=Js(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||sc,r[a])}function xp(i,t,e){let n=this.cache,s=t.length,r=Js(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nc,r[a])}function yp(i){switch(i){case 5126:return tp;case 35664:return ep;case 35665:return np;case 35666:return ip;case 35674:return sp;case 35675:return rp;case 35676:return ap;case 5124:case 35670:return op;case 35667:case 35671:return lp;case 35668:case 35672:return cp;case 35669:case 35673:return hp;case 5125:return up;case 36294:return fp;case 36295:return dp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return mp;case 35680:case 36300:case 36308:case 36293:return Ap;case 36289:case 36303:case 36311:case 36292:return xp}}var Ta=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$d(e.type)}},Va=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yp(e.type)}},Ra=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Dr=/(\w+)(\])?(\[|\.)?/g;function _l(i,t){i.seq.push(t),i.map[t.id]=t}function Cp(i,t,e){let n=i.name,s=n.length;for(Dr.lastIndex=0;;){let r=Dr.exec(n),a=Dr.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_l(e,c===void 0?new Ta(o,i,t):new Va(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ra(o),_l(e,u)),e=u}}}var Ai=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Cp(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Il(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vp=37297,_p=0;function Ip(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ml=new Pt;function Mp(i){Ht._getMatrix(Ml,Ht.workingColorSpace,i);let t=`mat3( ${Ml.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(i)){case Ys:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ip(i.getShaderSource(t),a)}else return s}function bp(i,t){let e=Mp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sp(i,t){let e;switch(t){case jc:e="Linear";break;case Qc:e="Reinhard";break;case Zc:e="Cineon";break;case $c:e="ACESFilmic";break;case eh:e="AgX";break;case nh:e="Neutral";break;case th:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xs=new N;function Ep(){Ht.getLuminanceCoefficients(xs);let i=xs.x.toFixed(4),t=xs.y.toFixed(4),e=xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fi).join(`
`)}function Tp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Fi(i){return i!==""}function Sl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function El(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(i){return i.replace(Rp,Lp)}var Pp=new Map;function Lp(i,t){let e=Dt[t];if(e===void 0){let n=Pp.get(t);if(n!==void 0)e=Dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pa(e)}var Dp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(i){return i.replace(Dp,Up)}function Up(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Np(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===an&&(t="SHADOWMAP_TYPE_VSM"),t}function Fp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yi:case Ci:t="ENVMAP_TYPE_CUBE";break;case Xs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ci:t="ENVMAP_MODE_REFRACTION";break}return t}function Op(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fl:t="ENVMAP_BLENDING_MULTIPLY";break;case Jc:t="ENVMAP_BLENDING_MIX";break;case Kc:t="ENVMAP_BLENDING_ADD";break}return t}function zp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function kp(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Np(e),c=Fp(e),h=Bp(e),u=Op(e),f=zp(e),g=wp(e),A=Tp(r),m=s.createProgram(),p,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Fi).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Fi).join(`
`),d.length>0&&(d+=`
`)):(p=[Tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fi).join(`
`),d=[Tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Dt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?Sp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,bp("linearToOutputTexel",e.outputColorSpace),Ep(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fi).join(`
`)),a=Pa(a),a=Sl(a,e),a=El(a,e),o=Pa(o),o=Sl(o,e),o=El(o,e),a=wl(a),o=wl(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=b+p+a,v=b+d+o,D=Il(s,s.VERTEX_SHADER,M),S=Il(s,s.FRAGMENT_SHADER,v);s.attachShader(m,D),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(w){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(m).trim(),O=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(S).trim(),K=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,D,S);else{let $=bl(s,D,"vertex"),q=bl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+$+`
`+q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||H==="")&&(G=!1);G&&(w.diagnostics={runnable:K,programLog:z,vertexShader:{log:O,prefix:p},fragmentShader:{log:H,prefix:d}})}s.deleteShader(D),s.deleteShader(S),L=new Ai(s,m),_=Vp(s,m)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,vp)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_p++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=D,this.fragmentShader=S,this}var qp=0,La=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Da(t),e.set(t,n)),n}},Da=class{constructor(t){this.id=qp++,this.code=t,this.usedTimes=0}};function Hp(i,t,e,n,s,r,a){let o=new Vs,l=new La,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,C,w,z,O){let H=z.fog,K=O.geometry,G=_.isMeshStandardMaterial?z.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||G),q=$&&$.mapping===Xs?$.image.height:null,it=A[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,vt=ct!==void 0?ct.length:0,Ut=0;K.morphAttributes.position!==void 0&&(Ut=1),K.morphAttributes.normal!==void 0&&(Ut=2),K.morphAttributes.color!==void 0&&(Ut=3);let jt,X,tt,At;if(it){let Jt=Ye[it];jt=Jt.vertexShader,X=Jt.fragmentShader}else jt=_.vertexShader,X=_.fragmentShader,l.update(_),tt=l.getVertexShaderID(_),At=l.getFragmentShaderID(_);let st=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Tt=O.isInstancedMesh===!0,Nt=O.isBatchedMesh===!0,ie=!!_.map,kt=!!_.matcap,ae=!!$,P=!!_.aoMap,Re=!!_.lightMap,Ft=!!_.bumpMap,Bt=!!_.normalMap,It=!!_.displacementMap,$t=!!_.emissiveMap,_t=!!_.metalnessMap,I=!!_.roughnessMap,x=_.anisotropy>0,U=_.clearcoat>0,Y=_.dispersion>0,j=_.iridescence>0,W=_.sheen>0,xt=_.transmission>0,rt=x&&!!_.anisotropyMap,ht=U&&!!_.clearcoatMap,qt=U&&!!_.clearcoatNormalMap,Q=U&&!!_.clearcoatRoughnessMap,ut=j&&!!_.iridescenceMap,Mt=j&&!!_.iridescenceThicknessMap,St=W&&!!_.sheenColorMap,ft=W&&!!_.sheenRoughnessMap,Ot=!!_.specularMap,Lt=!!_.specularColorMap,Qt=!!_.specularIntensityMap,T=xt&&!!_.transmissionMap,nt=xt&&!!_.thicknessMap,k=!!_.gradientMap,J=!!_.alphaMap,lt=_.alphaTest>0,at=!!_.alphaHash,Vt=!!_.extensions,se=Sn;_.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(se=i.toneMapping);let fe={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:jt,fragmentShader:X,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:Nt,batchingColor:Nt&&O._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&O.instanceColor!==null,instancingMorph:Tt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Si,alphaToCoverage:!!_.alphaToCoverage,map:ie,matcap:kt,envMap:ae,envMapMode:ae&&$.mapping,envMapCubeUVHeight:q,aoMap:P,lightMap:Re,bumpMap:Ft,normalMap:Bt,displacementMap:f&&It,emissiveMap:$t,normalMapObjectSpace:Bt&&_.normalMapType===ah,normalMapTangentSpace:Bt&&_.normalMapType===Kl,metalnessMap:_t,roughnessMap:I,anisotropy:x,anisotropyMap:rt,clearcoat:U,clearcoatMap:ht,clearcoatNormalMap:qt,clearcoatRoughnessMap:Q,dispersion:Y,iridescence:j,iridescenceMap:ut,iridescenceThicknessMap:Mt,sheen:W,sheenColorMap:St,sheenRoughnessMap:ft,specularMap:Ot,specularColorMap:Lt,specularIntensityMap:Qt,transmission:xt,transmissionMap:T,thicknessMap:nt,gradientMap:k,opaque:_.transparent===!1&&_.blending===pi&&_.alphaToCoverage===!1,alphaMap:J,alphaTest:lt,alphaHash:at,combine:_.combine,mapUv:ie&&m(_.map.channel),aoMapUv:P&&m(_.aoMap.channel),lightMapUv:Re&&m(_.lightMap.channel),bumpMapUv:Ft&&m(_.bumpMap.channel),normalMapUv:Bt&&m(_.normalMap.channel),displacementMapUv:It&&m(_.displacementMap.channel),emissiveMapUv:$t&&m(_.emissiveMap.channel),metalnessMapUv:_t&&m(_.metalnessMap.channel),roughnessMapUv:I&&m(_.roughnessMap.channel),anisotropyMapUv:rt&&m(_.anisotropyMap.channel),clearcoatMapUv:ht&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:qt&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&m(_.sheenRoughnessMap.channel),specularMapUv:Ot&&m(_.specularMap.channel),specularColorMapUv:Lt&&m(_.specularColorMap.channel),specularIntensityMapUv:Qt&&m(_.specularIntensityMap.channel),transmissionMapUv:T&&m(_.transmissionMap.channel),thicknessMapUv:nt&&m(_.thicknessMap.channel),alphaMapUv:J&&m(_.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Bt||x),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(ie||J),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ut,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:ie&&_.map.isVideoTexture===!0&&Ht.getTransfer(_.map.colorSpace)===Kt,decodeVideoTextureEmissive:$t&&_.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(_.emissiveMap.colorSpace)===Kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===Se,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Vt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&_.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function d(_){let C=[];if(_.shaderID?C.push(_.shaderID):(C.push(_.customVertexShaderID),C.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)C.push(w),C.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(b(C,_),M(C,_),C.push(i.outputColorSpace)),C.push(_.customProgramCacheKey),C.join()}function b(_,C){_.push(C.precision),_.push(C.outputColorSpace),_.push(C.envMapMode),_.push(C.envMapCubeUVHeight),_.push(C.mapUv),_.push(C.alphaMapUv),_.push(C.lightMapUv),_.push(C.aoMapUv),_.push(C.bumpMapUv),_.push(C.normalMapUv),_.push(C.displacementMapUv),_.push(C.emissiveMapUv),_.push(C.metalnessMapUv),_.push(C.roughnessMapUv),_.push(C.anisotropyMapUv),_.push(C.clearcoatMapUv),_.push(C.clearcoatNormalMapUv),_.push(C.clearcoatRoughnessMapUv),_.push(C.iridescenceMapUv),_.push(C.iridescenceThicknessMapUv),_.push(C.sheenColorMapUv),_.push(C.sheenRoughnessMapUv),_.push(C.specularMapUv),_.push(C.specularColorMapUv),_.push(C.specularIntensityMapUv),_.push(C.transmissionMapUv),_.push(C.thicknessMapUv),_.push(C.combine),_.push(C.fogExp2),_.push(C.sizeAttenuation),_.push(C.morphTargetsCount),_.push(C.morphAttributeCount),_.push(C.numDirLights),_.push(C.numPointLights),_.push(C.numSpotLights),_.push(C.numSpotLightMaps),_.push(C.numHemiLights),_.push(C.numRectAreaLights),_.push(C.numDirLightShadows),_.push(C.numPointLightShadows),_.push(C.numSpotLightShadows),_.push(C.numSpotLightShadowsWithMaps),_.push(C.numLightProbes),_.push(C.shadowMapType),_.push(C.toneMapping),_.push(C.numClippingPlanes),_.push(C.numClipIntersection),_.push(C.depthPacking)}function M(_,C){o.disableAll(),C.supportsVertexTextures&&o.enable(0),C.instancing&&o.enable(1),C.instancingColor&&o.enable(2),C.instancingMorph&&o.enable(3),C.matcap&&o.enable(4),C.envMap&&o.enable(5),C.normalMapObjectSpace&&o.enable(6),C.normalMapTangentSpace&&o.enable(7),C.clearcoat&&o.enable(8),C.iridescence&&o.enable(9),C.alphaTest&&o.enable(10),C.vertexColors&&o.enable(11),C.vertexAlphas&&o.enable(12),C.vertexUv1s&&o.enable(13),C.vertexUv2s&&o.enable(14),C.vertexUv3s&&o.enable(15),C.vertexTangents&&o.enable(16),C.anisotropy&&o.enable(17),C.alphaHash&&o.enable(18),C.batching&&o.enable(19),C.dispersion&&o.enable(20),C.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reverseDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),_.push(o.mask)}function v(_){let C=A[_.type],w;if(C){let z=Ye[C];w=Ph.clone(z.uniforms)}else w=_.uniforms;return w}function D(_,C){let w;for(let z=0,O=h.length;z<O;z++){let H=h[z];if(H.cacheKey===C){w=H,++w.usedTimes;break}}return w===void 0&&(w=new kp(i,C,_,r),h.push(w)),w}function S(_){if(--_.usedTimes===0){let C=h.indexOf(_);h[C]=h[h.length-1],h.pop(),_.destroy()}}function E(_){l.remove(_)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:v,acquireProgram:D,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:L}}function Gp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,g,A,m,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:g,groupOrder:A,renderOrder:u.renderOrder,z:m,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=g,d.groupOrder=A,d.renderOrder=u.renderOrder,d.z=m,d.group=p),t++,d}function o(u,f,g,A,m,p){let d=a(u,f,g,A,m,p);g.transmission>0?n.push(d):g.transparent===!0?s.push(d):e.push(d)}function l(u,f,g,A,m,p){let d=a(u,f,g,A,m,p);g.transmission>0?n.unshift(d):g.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||Wp),n.length>1&&n.sort(f||Vl),s.length>1&&s.sort(f||Vl)}function h(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Xp(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Rl,i.set(n,[a])):s>=r.length?(a=new Rl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new zt};break;case"SpotLight":e={position:new N,direction:new N,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Jp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kp=0;function jp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qp(i){let t=new Yp,e=Jp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new oe,a=new oe;function o(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let g=0,A=0,m=0,p=0,d=0,b=0,M=0,v=0,D=0,S=0,E=0;c.sort(jp);for(let _=0,C=c.length;_<C;_++){let w=c[_],z=w.color,O=w.intensity,H=w.distance,K=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=z.r*O,u+=z.g*O,f+=z.b*O;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],O);E++}else if(w.isDirectionalLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let $=w.shadow,q=e.get(w);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=w.shadow.matrix,b++}n.directional[g]=G,g++}else if(w.isSpotLight){let G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(z).multiplyScalar(O),G.distance=H,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[m]=G;let $=w.shadow;if(w.map&&(n.spotLightMap[D]=w.map,D++,$.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[m]=$.matrix,w.castShadow){let q=e.get(w);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.spotShadow[m]=q,n.spotShadowMap[m]=K,v++}m++}else if(w.isRectAreaLight){let G=t.get(w);G.color.copy(z).multiplyScalar(O),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=G,p++}else if(w.isPointLight){let G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let $=w.shadow,q=e.get(w);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,n.pointShadow[A]=q,n.pointShadowMap[A]=K,n.pointShadowMatrix[A]=w.shadow.matrix,M++}n.point[A]=G,A++}else if(w.isHemisphereLight){let G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(O),G.groundColor.copy(w.groundColor).multiplyScalar(O),n.hemi[d]=G,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==g||L.pointLength!==A||L.spotLength!==m||L.rectAreaLength!==p||L.hemiLength!==d||L.numDirectionalShadows!==b||L.numPointShadows!==M||L.numSpotShadows!==v||L.numSpotMaps!==D||L.numLightProbes!==E)&&(n.directional.length=g,n.spot.length=m,n.rectArea.length=p,n.point.length=A,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+D-S,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,L.directionalLength=g,L.pointLength=A,L.spotLength=m,L.rectAreaLength=p,L.hemiLength=d,L.numDirectionalShadows=b,L.numPointShadows=M,L.numSpotShadows=v,L.numSpotMaps=D,L.numLightProbes=E,n.version=Kp++)}function l(c,h){let u=0,f=0,g=0,A=0,m=0,p=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let M=c[d];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(M.isSpotLight){let v=n.spot[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let v=n.rectArea[A];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),A++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Pl(i){let t=new Qp(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Zp(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pl(i),t.set(s,[o])):r>=a.length?(o=new Pl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ua=class extends Wn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends Wn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$p=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tg=`uniform sampler2D shadow_pass;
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
}`;function eg(i,t,e){let n=new ki,s=new Wt,r=new Wt,a=new re,o=new Ua({depthPacking:rh}),l=new Na,c={},h=e.maxTextureSize,u={[En]:Se,[Se]:En,[ln]:ln},f=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:$p,fragmentShader:tg}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let A=new pn;A.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ge(A,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let d=this.type;this.render=function(S,E,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let _=i.getRenderTarget(),C=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),z=i.state;z.setBlending(bn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=d!==an&&this.type===an,H=d===an&&this.type!==an;for(let K=0,G=S.length;K<G;K++){let $=S[K],q=$.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let it=q.getFrameExtents();if(s.multiply(it),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,q.mapSize.y=r.y)),q.map===null||O===!0||H===!0){let vt=this.type!==an?{minFilter:He,magFilter:He}:{};q.map!==null&&q.map.dispose(),q.map=new dn(s.x,s.y,vt),q.map.texture.name=$.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ct=q.getViewportCount();for(let vt=0;vt<ct;vt++){let Ut=q.getViewport(vt);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),z.viewport(a),q.updateMatrices($,vt),n=q.getFrustum(),v(E,L,q.camera,$,this.type)}q.isPointLightShadow!==!0&&this.type===an&&b(q,L),q.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(_,C,w)};function b(S,E){let L=t.update(m);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new dn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,L,f,m,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value=S.mapSize,g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,L,g,m,null)}function M(S,E,L,_){let C=null,w=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)C=w;else if(C=L.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let z=C.uuid,O=E.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let K=H[O];K===void 0&&(K=C.clone(),H[O]=K,E.addEventListener("dispose",D)),C=K}if(C.visible=E.visible,C.wireframe=E.wireframe,_===an?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:u[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,L.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=L}return C}function v(S,E,L,_,C){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===an)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let O=t.update(S),H=S.material;if(Array.isArray(H)){let K=O.groups;for(let G=0,$=K.length;G<$;G++){let q=K[G],it=H[q.materialIndex];if(it&&it.visible){let ct=M(S,it,_,C);S.onBeforeShadow(i,S,E,L,O,ct,q),i.renderBufferDirect(L,null,O,ct,S,q),S.onAfterShadow(i,S,E,L,O,ct,q)}}}else if(H.visible){let K=M(S,H,_,C);S.onBeforeShadow(i,S,E,L,O,K,null),i.renderBufferDirect(L,null,O,K,S,null),S.onAfterShadow(i,S,E,L,O,K,null)}}let z=S.children;for(let O=0,H=z.length;O<H;O++)v(z[O],E,L,_,C)}function D(S){S.target.removeEventListener("dispose",D);for(let L in c){let _=c[L],C=S.target.uuid;C in _&&(_[C].dispose(),delete _[C])}}}var ng={[Br]:Or,[zr]:Hr,[kr]:Gr,[xi]:qr,[Or]:Br,[Hr]:zr,[Gr]:kr,[qr]:xi};function ig(i,t){function e(){let T=!1,nt=new re,k=null,J=new re(0,0,0,0);return{setMask:function(lt){k!==lt&&!T&&(i.colorMask(lt,lt,lt,lt),k=lt)},setLocked:function(lt){T=lt},setClear:function(lt,at,Vt,se,fe){fe===!0&&(lt*=se,at*=se,Vt*=se),nt.set(lt,at,Vt,se),J.equals(nt)===!1&&(i.clearColor(lt,at,Vt,se),J.copy(nt))},reset:function(){T=!1,k=null,J.set(-1,0,0,0)}}}function n(){let T=!1,nt=!1,k=null,J=null,lt=null;return{setReversed:function(at){if(nt!==at){let Vt=t.get("EXT_clip_control");nt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let se=lt;lt=null,this.setClear(se)}nt=at},getReversed:function(){return nt},setTest:function(at){at?st(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(at){k!==at&&!T&&(i.depthMask(at),k=at)},setFunc:function(at){if(nt&&(at=ng[at]),J!==at){switch(at){case Br:i.depthFunc(i.NEVER);break;case Or:i.depthFunc(i.ALWAYS);break;case zr:i.depthFunc(i.LESS);break;case xi:i.depthFunc(i.LEQUAL);break;case kr:i.depthFunc(i.EQUAL);break;case qr:i.depthFunc(i.GEQUAL);break;case Hr:i.depthFunc(i.GREATER);break;case Gr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=at}},setLocked:function(at){T=at},setClear:function(at){lt!==at&&(nt&&(at=1-at),i.clearDepth(at),lt=at)},reset:function(){T=!1,k=null,J=null,lt=null,nt=!1}}}function s(){let T=!1,nt=null,k=null,J=null,lt=null,at=null,Vt=null,se=null,fe=null;return{setTest:function(Jt){T||(Jt?st(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(Jt){nt!==Jt&&!T&&(i.stencilMask(Jt),nt=Jt)},setFunc:function(Jt,Fe,Ze){(k!==Jt||J!==Fe||lt!==Ze)&&(i.stencilFunc(Jt,Fe,Ze),k=Jt,J=Fe,lt=Ze)},setOp:function(Jt,Fe,Ze){(at!==Jt||Vt!==Fe||se!==Ze)&&(i.stencilOp(Jt,Fe,Ze),at=Jt,Vt=Fe,se=Ze)},setLocked:function(Jt){T=Jt},setClear:function(Jt){fe!==Jt&&(i.clearStencil(Jt),fe=Jt)},reset:function(){T=!1,nt=null,k=null,J=null,lt=null,at=null,Vt=null,se=null,fe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,g=[],A=null,m=!1,p=null,d=null,b=null,M=null,v=null,D=null,S=null,E=new zt(0,0,0),L=0,_=!1,C=null,w=null,z=null,O=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=$>=2);let it=null,ct={},vt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),jt=new re().fromArray(vt),X=new re().fromArray(Ut);function tt(T,nt,k,J){let lt=new Uint8Array(4),at=i.createTexture();i.bindTexture(T,at),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<k;Vt++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(nt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return at}let At={};At[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(xi),Ft(!1),Bt(Do),st(i.CULL_FACE),P(bn);function st(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function bt(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function Tt(T,nt){return u[T]!==nt?(i.bindFramebuffer(T,nt),u[T]=nt,T===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),T===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Nt(T,nt){let k=g,J=!1;if(T){k=f.get(nt),k===void 0&&(k=[],f.set(nt,k));let lt=T.textures;if(k.length!==lt.length||k[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Vt=lt.length;at<Vt;at++)k[at]=i.COLOR_ATTACHMENT0+at;k.length=lt.length,J=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,J=!0);J&&i.drawBuffers(k)}function ie(T){return A!==T?(i.useProgram(T),A=T,!0):!1}let kt={[Bn]:i.FUNC_ADD,[Rc]:i.FUNC_SUBTRACT,[Pc]:i.FUNC_REVERSE_SUBTRACT};kt[Lc]=i.MIN,kt[Dc]=i.MAX;let ae={[Uc]:i.ZERO,[Nc]:i.ONE,[Fc]:i.SRC_COLOR,[Nr]:i.SRC_ALPHA,[Hc]:i.SRC_ALPHA_SATURATE,[kc]:i.DST_COLOR,[Oc]:i.DST_ALPHA,[Bc]:i.ONE_MINUS_SRC_COLOR,[Fr]:i.ONE_MINUS_SRC_ALPHA,[qc]:i.ONE_MINUS_DST_COLOR,[zc]:i.ONE_MINUS_DST_ALPHA,[Gc]:i.CONSTANT_COLOR,[Wc]:i.ONE_MINUS_CONSTANT_COLOR,[Xc]:i.CONSTANT_ALPHA,[Yc]:i.ONE_MINUS_CONSTANT_ALPHA};function P(T,nt,k,J,lt,at,Vt,se,fe,Jt){if(T===bn){m===!0&&(bt(i.BLEND),m=!1);return}if(m===!1&&(st(i.BLEND),m=!0),T!==Vc){if(T!==p||Jt!==_){if((d!==Bn||v!==Bn)&&(i.blendEquation(i.FUNC_ADD),d=Bn,v=Bn),Jt)switch(T){case pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.ONE,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}b=null,M=null,D=null,S=null,E.set(0,0,0),L=0,p=T,_=Jt}return}lt=lt||nt,at=at||k,Vt=Vt||J,(nt!==d||lt!==v)&&(i.blendEquationSeparate(kt[nt],kt[lt]),d=nt,v=lt),(k!==b||J!==M||at!==D||Vt!==S)&&(i.blendFuncSeparate(ae[k],ae[J],ae[at],ae[Vt]),b=k,M=J,D=at,S=Vt),(se.equals(E)===!1||fe!==L)&&(i.blendColor(se.r,se.g,se.b,fe),E.copy(se),L=fe),p=T,_=!1}function Re(T,nt){T.side===ln?bt(i.CULL_FACE):st(i.CULL_FACE);let k=T.side===Se;nt&&(k=!k),Ft(k),T.blending===pi&&T.transparent===!1?P(bn):P(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let J=T.stencilWrite;o.setTest(J),J&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),$t(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(T){C!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),C=T)}function Bt(T){T!==Ec?(st(i.CULL_FACE),T!==w&&(T===Do?i.cullFace(i.BACK):T===wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),w=T}function It(T){T!==z&&(G&&i.lineWidth(T),z=T)}function $t(T,nt,k){T?(st(i.POLYGON_OFFSET_FILL),(O!==nt||H!==k)&&(i.polygonOffset(nt,k),O=nt,H=k)):bt(i.POLYGON_OFFSET_FILL)}function _t(T){T?st(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function I(T){T===void 0&&(T=i.TEXTURE0+K-1),it!==T&&(i.activeTexture(T),it=T)}function x(T,nt,k){k===void 0&&(it===null?k=i.TEXTURE0+K-1:k=it);let J=ct[k];J===void 0&&(J={type:void 0,texture:void 0},ct[k]=J),(J.type!==T||J.texture!==nt)&&(it!==k&&(i.activeTexture(k),it=k),i.bindTexture(T,nt||At[T]),J.type=T,J.texture=nt)}function U(){let T=ct[it];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function W(){try{i.texSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function xt(){try{i.texSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Mt(){try{i.texImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function St(T){jt.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),jt.copy(T))}function ft(T){X.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),X.copy(T))}function Ot(T,nt){let k=c.get(nt);k===void 0&&(k=new WeakMap,c.set(nt,k));let J=k.get(T);J===void 0&&(J=i.getUniformBlockIndex(nt,T.name),k.set(T,J))}function Lt(T,nt){let J=c.get(nt).get(T);l.get(nt)!==J&&(i.uniformBlockBinding(nt,J,T.__bindingPointIndex),l.set(nt,J))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,ct={},u={},f=new WeakMap,g=[],A=null,m=!1,p=null,d=null,b=null,M=null,v=null,D=null,S=null,E=new zt(0,0,0),L=0,_=!1,C=null,w=null,z=null,O=null,H=null,jt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:bt,bindFramebuffer:Tt,drawBuffers:Nt,useProgram:ie,setBlending:P,setMaterial:Re,setFlipSided:Ft,setCullFace:Bt,setLineWidth:It,setPolygonOffset:$t,setScissorTest:_t,activeTexture:I,bindTexture:x,unbindTexture:U,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:ut,texImage3D:Mt,updateUBOMapping:Ot,uniformBlockBinding:Lt,texStorage2D:qt,texStorage3D:Q,texSubImage2D:W,texSubImage3D:xt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:St,viewport:ft,reset:Qt}}function Ll(i,t,e,n){let s=sg(n);switch(e){case ql:return i*t;case Gl:return i*t;case Wl:return i*t*2;case Xl:return i*t/s.components*s.byteLength;case no:return i*t/s.components*s.byteLength;case Yl:return i*t*2/s.components*s.byteLength;case io:return i*t*2/s.components*s.byteLength;case Hl:return i*t*3/s.components*s.byteLength;case qe:return i*t*4/s.components*s.byteLength;case so:return i*t*4/s.components*s.byteLength;case Cs:case vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _s:case Is:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jr:case Zr:return Math.max(i,16)*Math.max(t,8)/4;case Kr:case Qr:return Math.max(i,8)*Math.max(t,8)/2;case $r:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ms:case ma:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jl:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(i){switch(i){case fn:case Ol:return{byteLength:1,components:1};case Oi:case zl:case Gi:return{byteLength:2,components:1};case to:case eo:return{byteLength:2,components:4};case Hn:case $a:case cn:return{byteLength:4,components:1};case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function rg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(I,x){return g?new OffscreenCanvas(I,x):Es("canvas")}function m(I,x,U){let Y=1,j=_t(I);if((j.width>U||j.height>U)&&(Y=U/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let W=Math.floor(Y*j.width),xt=Math.floor(Y*j.height);u===void 0&&(u=A(W,xt));let rt=x?A(W,xt):u;return rt.width=W,rt.height=xt,rt.getContext("2d").drawImage(I,0,0,W,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+W+"x"+xt+")."),rt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function p(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,x,U,Y,j=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let W=x;if(x===i.RED&&(U===i.FLOAT&&(W=i.R32F),U===i.HALF_FLOAT&&(W=i.R16F),U===i.UNSIGNED_BYTE&&(W=i.R8)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.R8UI),U===i.UNSIGNED_SHORT&&(W=i.R16UI),U===i.UNSIGNED_INT&&(W=i.R32UI),U===i.BYTE&&(W=i.R8I),U===i.SHORT&&(W=i.R16I),U===i.INT&&(W=i.R32I)),x===i.RG&&(U===i.FLOAT&&(W=i.RG32F),U===i.HALF_FLOAT&&(W=i.RG16F),U===i.UNSIGNED_BYTE&&(W=i.RG8)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RG8UI),U===i.UNSIGNED_SHORT&&(W=i.RG16UI),U===i.UNSIGNED_INT&&(W=i.RG32UI),U===i.BYTE&&(W=i.RG8I),U===i.SHORT&&(W=i.RG16I),U===i.INT&&(W=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGB8UI),U===i.UNSIGNED_SHORT&&(W=i.RGB16UI),U===i.UNSIGNED_INT&&(W=i.RGB32UI),U===i.BYTE&&(W=i.RGB8I),U===i.SHORT&&(W=i.RGB16I),U===i.INT&&(W=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),U===i.UNSIGNED_INT&&(W=i.RGBA32UI),U===i.BYTE&&(W=i.RGBA8I),U===i.SHORT&&(W=i.RGBA16I),U===i.INT&&(W=i.RGBA32I)),x===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),x===i.RGBA){let xt=j?Ys:Ht.getTransfer(Y);U===i.FLOAT&&(W=i.RGBA32F),U===i.HALF_FLOAT&&(W=i.RGBA16F),U===i.UNSIGNED_BYTE&&(W=xt===Kt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function v(I,x){let U;return I?x===null||x===Hn||x===vi?U=i.DEPTH24_STENCIL8:x===cn?U=i.DEPTH32F_STENCIL8:x===Oi&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Hn||x===vi?U=i.DEPTH_COMPONENT24:x===cn?U=i.DEPTH_COMPONENT32F:x===Oi&&(U=i.DEPTH_COMPONENT16),U}function D(I,x){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==He&&I.minFilter!==Je?Math.log2(Math.max(x.width,x.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?x.mipmaps.length:1}function S(I){let x=I.target;x.removeEventListener("dispose",S),L(x),x.isVideoTexture&&h.delete(x)}function E(I){let x=I.target;x.removeEventListener("dispose",E),C(x)}function L(I){let x=n.get(I);if(x.__webglInit===void 0)return;let U=I.source,Y=f.get(U);if(Y){let j=Y[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&_(I),Object.keys(Y).length===0&&f.delete(U)}n.remove(I)}function _(I){let x=n.get(I);i.deleteTexture(x.__webglTexture);let U=I.source,Y=f.get(U);delete Y[x.__cacheKey],a.memory.textures--}function C(I){let x=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let j=0;j<x.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(x.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let U=I.textures;for(let Y=0,j=U.length;Y<j;Y++){let W=n.get(U[Y]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(U[Y])}n.remove(I)}let w=0;function z(){w=0}function O(){let I=w;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),w+=1,I}function H(I){let x=[];return x.push(I.wrapS),x.push(I.wrapT),x.push(I.wrapR||0),x.push(I.magFilter),x.push(I.minFilter),x.push(I.anisotropy),x.push(I.internalFormat),x.push(I.format),x.push(I.type),x.push(I.generateMipmaps),x.push(I.premultiplyAlpha),x.push(I.flipY),x.push(I.unpackAlignment),x.push(I.colorSpace),x.join()}function K(I,x){let U=n.get(I);if(I.isVideoTexture&&It(I),I.isRenderTargetTexture===!1&&I.version>0&&U.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(U,I,x);return}}e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function G(I,x){let U=n.get(I);if(I.version>0&&U.__version!==I.version){X(U,I,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function $(I,x){let U=n.get(I);if(I.version>0&&U.__version!==I.version){X(U,I,x);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function q(I,x){let U=n.get(I);if(I.version>0&&U.__version!==I.version){tt(U,I,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}let it={[Yr]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},ct={[He]:i.NEAREST,[ih]:i.NEAREST_MIPMAP_NEAREST,[Zi]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[rr]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},vt={[oh]:i.NEVER,[dh]:i.ALWAYS,[lh]:i.LESS,[jl]:i.LEQUAL,[ch]:i.EQUAL,[fh]:i.GEQUAL,[hh]:i.GREATER,[uh]:i.NOTEQUAL};function Ut(I,x){if(x.type===cn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Je||x.magFilter===rr||x.magFilter===Zi||x.magFilter===qn||x.minFilter===Je||x.minFilter===rr||x.minFilter===Zi||x.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,it[x.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,it[x.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,it[x.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ct[x.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,vt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===He||x.minFilter!==Zi&&x.minFilter!==qn||x.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function jt(I,x){let U=!1;I.__webglInit===void 0&&(I.__webglInit=!0,x.addEventListener("dispose",S));let Y=x.source,j=f.get(Y);j===void 0&&(j={},f.set(Y,j));let W=H(x);if(W!==I.__cacheKey){j[W]===void 0&&(j[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),j[W].usedTimes++;let xt=j[I.__cacheKey];xt!==void 0&&(j[I.__cacheKey].usedTimes--,xt.usedTimes===0&&_(x)),I.__cacheKey=W,I.__webglTexture=j[W].texture}return U}function X(I,x,U){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let j=jt(I,x),W=x.source;e.bindTexture(Y,I.__webglTexture,i.TEXTURE0+U);let xt=n.get(W);if(W.version!==xt.__version||j===!0){e.activeTexture(i.TEXTURE0+U);let rt=Ht.getPrimaries(Ht.workingColorSpace),ht=x.colorSpace===In?null:Ht.getPrimaries(x.colorSpace),qt=x.colorSpace===In||rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Q=m(x.image,!1,s.maxTextureSize);Q=$t(x,Q);let ut=r.convert(x.format,x.colorSpace),Mt=r.convert(x.type),St=M(x.internalFormat,ut,Mt,x.colorSpace,x.isVideoTexture);Ut(Y,x);let ft,Ot=x.mipmaps,Lt=x.isVideoTexture!==!0,Qt=xt.__version===void 0||j===!0,T=W.dataReady,nt=D(x,Q);if(x.isDepthTexture)St=v(x.format===_i,x.type),Qt&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,St,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,St,Q.width,Q.height,0,ut,Mt,null));else if(x.isDataTexture)if(Ot.length>0){Lt&&Qt&&e.texStorage2D(i.TEXTURE_2D,nt,St,Ot[0].width,Ot[0].height);for(let k=0,J=Ot.length;k<J;k++)ft=Ot[k],Lt?T&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,ft.width,ft.height,ut,Mt,ft.data):e.texImage2D(i.TEXTURE_2D,k,St,ft.width,ft.height,0,ut,Mt,ft.data);x.generateMipmaps=!1}else Lt?(Qt&&e.texStorage2D(i.TEXTURE_2D,nt,St,Q.width,Q.height),T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,ut,Mt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,St,Q.width,Q.height,0,ut,Mt,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Lt&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,St,Ot[0].width,Ot[0].height,Q.depth);for(let k=0,J=Ot.length;k<J;k++)if(ft=Ot[k],x.format!==qe)if(ut!==null)if(Lt){if(T)if(x.layerUpdates.size>0){let lt=Ll(ft.width,ft.height,x.format,x.type);for(let at of x.layerUpdates){let Vt=ft.data.subarray(at*lt/ft.data.BYTES_PER_ELEMENT,(at+1)*lt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,at,ft.width,ft.height,1,ut,Vt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,ft.width,ft.height,Q.depth,ut,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,St,ft.width,ft.height,Q.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?T&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,ft.width,ft.height,Q.depth,ut,Mt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,k,St,ft.width,ft.height,Q.depth,0,ut,Mt,ft.data)}else{Lt&&Qt&&e.texStorage2D(i.TEXTURE_2D,nt,St,Ot[0].width,Ot[0].height);for(let k=0,J=Ot.length;k<J;k++)ft=Ot[k],x.format!==qe?ut!==null?Lt?T&&e.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,ft.width,ft.height,ut,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,k,St,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?T&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,ft.width,ft.height,ut,Mt,ft.data):e.texImage2D(i.TEXTURE_2D,k,St,ft.width,ft.height,0,ut,Mt,ft.data)}else if(x.isDataArrayTexture)if(Lt){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,St,Q.width,Q.height,Q.depth),T)if(x.layerUpdates.size>0){let k=Ll(Q.width,Q.height,x.format,x.type);for(let J of x.layerUpdates){let lt=Q.data.subarray(J*k/Q.data.BYTES_PER_ELEMENT,(J+1)*k/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,Q.width,Q.height,1,ut,Mt,lt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,Mt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,Q.width,Q.height,Q.depth,0,ut,Mt,Q.data);else if(x.isData3DTexture)Lt?(Qt&&e.texStorage3D(i.TEXTURE_3D,nt,St,Q.width,Q.height,Q.depth),T&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,Mt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,St,Q.width,Q.height,Q.depth,0,ut,Mt,Q.data);else if(x.isFramebufferTexture){if(Qt)if(Lt)e.texStorage2D(i.TEXTURE_2D,nt,St,Q.width,Q.height);else{let k=Q.width,J=Q.height;for(let lt=0;lt<nt;lt++)e.texImage2D(i.TEXTURE_2D,lt,St,k,J,0,ut,Mt,null),k>>=1,J>>=1}}else if(Ot.length>0){if(Lt&&Qt){let k=_t(Ot[0]);e.texStorage2D(i.TEXTURE_2D,nt,St,k.width,k.height)}for(let k=0,J=Ot.length;k<J;k++)ft=Ot[k],Lt?T&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,ut,Mt,ft):e.texImage2D(i.TEXTURE_2D,k,St,ut,Mt,ft);x.generateMipmaps=!1}else if(Lt){if(Qt){let k=_t(Q);e.texStorage2D(i.TEXTURE_2D,nt,St,k.width,k.height)}T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Mt,Q)}else e.texImage2D(i.TEXTURE_2D,0,St,ut,Mt,Q);p(x)&&d(Y),xt.__version=W.version,x.onUpdate&&x.onUpdate(x)}I.__version=x.version}function tt(I,x,U){if(x.image.length!==6)return;let Y=jt(I,x),j=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+U);let W=n.get(j);if(j.version!==W.__version||Y===!0){e.activeTexture(i.TEXTURE0+U);let xt=Ht.getPrimaries(Ht.workingColorSpace),rt=x.colorSpace===In?null:Ht.getPrimaries(x.colorSpace),ht=x.colorSpace===In||xt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let qt=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,ut=[];for(let J=0;J<6;J++)!qt&&!Q?ut[J]=m(x.image[J],!0,s.maxCubemapSize):ut[J]=Q?x.image[J].image:x.image[J],ut[J]=$t(x,ut[J]);let Mt=ut[0],St=r.convert(x.format,x.colorSpace),ft=r.convert(x.type),Ot=M(x.internalFormat,St,ft,x.colorSpace),Lt=x.isVideoTexture!==!0,Qt=W.__version===void 0||Y===!0,T=j.dataReady,nt=D(x,Mt);Ut(i.TEXTURE_CUBE_MAP,x);let k;if(qt){Lt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ot,Mt.width,Mt.height);for(let J=0;J<6;J++){k=ut[J].mipmaps;for(let lt=0;lt<k.length;lt++){let at=k[lt];x.format!==qe?St!==null?Lt?T&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,0,0,at.width,at.height,St,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,Ot,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,0,0,at.width,at.height,St,ft,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt,Ot,at.width,at.height,0,St,ft,at.data)}}}else{if(k=x.mipmaps,Lt&&Qt){k.length>0&&nt++;let J=_t(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ot,J.width,J.height)}for(let J=0;J<6;J++)if(Q){Lt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ut[J].width,ut[J].height,St,ft,ut[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ot,ut[J].width,ut[J].height,0,St,ft,ut[J].data);for(let lt=0;lt<k.length;lt++){let Vt=k[lt].image[J].image;Lt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,0,0,Vt.width,Vt.height,St,ft,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,Ot,Vt.width,Vt.height,0,St,ft,Vt.data)}}else{Lt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,St,ft,ut[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ot,St,ft,ut[J]);for(let lt=0;lt<k.length;lt++){let at=k[lt];Lt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,0,0,St,ft,at.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,lt+1,Ot,St,ft,at.image[J])}}}p(x)&&d(i.TEXTURE_CUBE_MAP),W.__version=j.version,x.onUpdate&&x.onUpdate(x)}I.__version=x.version}function At(I,x,U,Y,j,W){let xt=r.convert(U.format,U.colorSpace),rt=r.convert(U.type),ht=M(U.internalFormat,xt,rt,U.colorSpace),qt=n.get(x),Q=n.get(U);if(Q.__renderTarget=x,!qt.__hasExternalTextures){let ut=Math.max(1,x.width>>W),Mt=Math.max(1,x.height>>W);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,W,ht,ut,Mt,x.depth,0,xt,rt,null):e.texImage2D(j,W,ht,ut,Mt,0,xt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Bt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,Q.__webglTexture,0,Ft(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,Q.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(I,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,I),x.depthBuffer){let Y=x.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,W=v(x.stencilBuffer,j),xt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=Ft(x);Bt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,W,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,I)}else{let Y=x.textures;for(let j=0;j<Y.length;j++){let W=Y[j],xt=r.convert(W.format,W.colorSpace),rt=r.convert(W.type),ht=M(W.internalFormat,xt,rt,W.colorSpace),qt=Ft(x);U&&Bt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,ht,x.width,x.height):Bt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,ht,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ht,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(I,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);let j=Y.__webglTexture,W=Ft(x);if(x.depthTexture.format===gi)Bt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(x.depthTexture.format===_i)Bt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Tt(I){let x=n.get(I),U=I.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=Y}if(I.depthTexture&&!x.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");bt(x.__webglFramebuffer,I)}else if(U){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),st(x.__webglDepthbuffer[Y],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,W)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),st(x.__webglDepthbuffer,I,!1);else{let Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(I,x,U){let Y=n.get(I);x!==void 0&&At(Y.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Tt(I)}function ie(I){let x=I.texture,U=n.get(I),Y=n.get(x);I.addEventListener("dispose",E);let j=I.textures,W=I.isWebGLCubeRenderTarget===!0,xt=j.length>1;if(xt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),W){U.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer[rt]=[];for(let ht=0;ht<x.mipmaps.length;ht++)U.__webglFramebuffer[rt][ht]=i.createFramebuffer()}else U.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)U.__webglFramebuffer[rt]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(xt)for(let rt=0,ht=j.length;rt<ht;rt++){let qt=n.get(j[rt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Bt(I)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let rt=0;rt<j.length;rt++){let ht=j[rt];U.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[rt]);let qt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),ut=M(ht.internalFormat,qt,Q,ht.colorSpace,I.isXRRenderTarget===!0),Mt=Ft(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,ut,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,U.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),st(U.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,x);for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)At(U.__webglFramebuffer[rt][ht],I,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else At(U.__webglFramebuffer[rt],I,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);p(x)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let rt=0,ht=j.length;rt<ht;rt++){let qt=j[rt],Q=n.get(qt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Ut(i.TEXTURE_2D,qt),At(U.__webglFramebuffer,I,qt,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),p(qt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Ut(rt,x),x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)At(U.__webglFramebuffer[ht],I,x,i.COLOR_ATTACHMENT0,rt,ht);else At(U.__webglFramebuffer,I,x,i.COLOR_ATTACHMENT0,rt,0);p(x)&&d(rt),e.unbindTexture()}I.depthBuffer&&Tt(I)}function kt(I){let x=I.textures;for(let U=0,Y=x.length;U<Y;U++){let j=x[U];if(p(j)){let W=b(I),xt=n.get(j).__webglTexture;e.bindTexture(W,xt),d(W),e.unbindTexture()}}}let ae=[],P=[];function Re(I){if(I.samples>0){if(Bt(I)===!1){let x=I.textures,U=I.width,Y=I.height,j=i.COLOR_BUFFER_BIT,W=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(I),rt=x.length>1;if(rt)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ht]);let qt=n.get(x[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,U,Y,0,0,U,Y,j,i.NEAREST),l===!0&&(ae.length=0,P.length=0,ae.push(i.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ae.push(W),P.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ht]);let qt=n.get(x[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let x=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ft(I){return Math.min(s.maxSamples,I.samples)}function Bt(I){let x=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function It(I){let x=a.render.frame;h.get(I)!==x&&(h.set(I,x),I.update())}function $t(I,x){let U=I.colorSpace,Y=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||U!==Si&&U!==In&&(Ht.getTransfer(U)===Kt?(Y!==qe||j!==fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),x}function _t(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=q,this.rebindTextures=Nt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Bt}function ag(i,t){function e(n,s=In){let r,a=Ht.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ol)return i.BYTE;if(n===zl)return i.SHORT;if(n===Oi)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===Hl)return i.RGB;if(n===qe)return i.RGBA;if(n===Gl)return i.LUMINANCE;if(n===Wl)return i.LUMINANCE_ALPHA;if(n===gi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===Xl)return i.RED;if(n===no)return i.RED_INTEGER;if(n===Yl)return i.RG;if(n===io)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===Cs||n===vs||n===_s||n===Is)if(a===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===jr||n===Qr||n===Zr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$r||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$r||n===ta)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ea)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===na)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ia)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ra)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ua)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===da)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ga)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ms||n===ma||n===Aa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ms)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===xa||n===ya||n===Ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ms)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fa=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Mn=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},og={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),d=this._getHandJoint(c,m);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),g=.02,A=.005;c.inputState.pinching&&f>g+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(og)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cg=`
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

}`,Ba=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:lg,fragmentShader:cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oa=class extends wn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,g=null,A=null,m=new Ba,p=e.getContextAttributes(),d=null,b=null,M=[],v=[],D=new Wt,S=null,E=new Ve;E.viewport=new re;let L=new Ve;L.viewport=new re;let _=[E,L],C=new Fa,w=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=M[X];return tt===void 0&&(tt=new Bi,M[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=M[X];return tt===void 0&&(tt=new Bi,M[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=M[X];return tt===void 0&&(tt=new Bi,M[X]=tt),tt.getHandSpace()};function O(X){let tt=v.indexOf(X.inputSource);if(tt===-1)return;let At=M[tt];At!==void 0&&(At.update(X.inputSource,X.frame,c||a),At.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let X=0;X<M.length;X++){let tt=v[X];tt!==null&&(v[X]=null,M[X].disconnect(tt))}w=null,z=null,m.reset(),t.setRenderTarget(d),g=null,f=null,u=null,s=null,b=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return u},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new dn(g.framebufferWidth,g.framebufferHeight,{format:qe,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,At=null,st=null;p.depth&&(st=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?_i:gi,At=p.stencil?vi:Hn);let bt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new dn(f.textureWidth,f.textureHeight,{format:qe,type:fn,depthTexture:new Bs(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(X){for(let tt=0;tt<X.removed.length;tt++){let At=X.removed[tt],st=v.indexOf(At);st>=0&&(v[st]=null,M[st].disconnect(At))}for(let tt=0;tt<X.added.length;tt++){let At=X.added[tt],st=v.indexOf(At);if(st===-1){for(let Tt=0;Tt<M.length;Tt++)if(Tt>=v.length){v.push(At),st=Tt;break}else if(v[Tt]===null){v[Tt]=At,st=Tt;break}if(st===-1)break}let bt=M[st];bt&&bt.connect(At)}}let G=new N,$=new N;function q(X,tt,At){G.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(At.matrixWorld);let st=G.distanceTo($),bt=tt.projectionMatrix.elements,Tt=At.projectionMatrix.elements,Nt=bt[14]/(bt[10]-1),ie=bt[14]/(bt[10]+1),kt=(bt[9]+1)/bt[5],ae=(bt[9]-1)/bt[5],P=(bt[8]-1)/bt[0],Re=(Tt[8]+1)/Tt[0],Ft=Nt*P,Bt=Nt*Re,It=st/(-P+Re),$t=It*-P;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX($t),X.translateZ(It),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),bt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let _t=Nt+It,I=ie+It,x=Ft-$t,U=Bt+(st-$t),Y=kt*ie/I*_t,j=ae*ie/I*_t;X.projectionMatrix.makePerspective(x,U,Y,j,_t,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,At=X.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),C.near=L.near=E.near=tt,C.far=L.far=E.far=At,(w!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),w=C.near,z=C.far),E.layers.mask=X.layers.mask|2,L.layers.mask=X.layers.mask|4,C.layers.mask=E.layers.mask|L.layers.mask;let st=X.parent,bt=C.cameras;it(C,st);for(let Tt=0;Tt<bt.length;Tt++)it(bt[Tt],st);bt.length===2?q(C,E,L):C.projectionMatrix.copy(E.projectionMatrix),ct(X,C,st)};function ct(X,tt,At){At===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(At.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=_a*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)};let vt=null;function Ut(X,tt){if(h=tt.getViewerPose(c||a),A=tt,h!==null){let At=h.views;g!==null&&(t.setRenderTargetFramebuffer(b,g.framebuffer),t.setRenderTarget(b));let st=!1;At.length!==C.cameras.length&&(C.cameras.length=0,st=!0);for(let Tt=0;Tt<At.length;Tt++){let Nt=At[Tt],ie=null;if(g!==null)ie=g.getViewport(Nt);else{let ae=u.getViewSubImage(f,Nt);ie=ae.viewport,Tt===0&&(t.setRenderTargetTextures(b,ae.colorTexture,f.ignoreDepthValues?void 0:ae.depthStencilTexture),t.setRenderTarget(b))}let kt=_[Tt];kt===void 0&&(kt=new Ve,kt.layers.enable(Tt),kt.viewport=new re,_[Tt]=kt),kt.matrix.fromArray(Nt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Nt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ie.x,ie.y,ie.width,ie.height),Tt===0&&(C.matrix.copy(kt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),st===!0&&C.cameras.push(kt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Tt=u.getDepthInformation(At[0]);Tt&&Tt.isValid&&Tt.texture&&m.init(t,Tt,s.renderState)}}for(let At=0;At<M.length;At++){let st=v[At],bt=M[At];st!==null&&bt!==void 0&&bt.update(st,tt,c||a)}vt&&vt(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),A=null}let jt=new tc;jt.setAnimationLoop(Ut),this.setAnimationLoop=function(X){vt=X},this.dispose=function(){}}},Nn=new Ke,hg=new oe;function ug(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,$l(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,b,M,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&g(p,d,v)):d.isMeshMatcapMaterial?(r(p,d),A(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),m(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,b,M):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Se&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Se&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let b=t.get(d),M=b.envMap,v=b.envMapRotation;M&&(p.envMap.value=M,Nn.copy(v),Nn.x*=-1,Nn.y*=-1,Nn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Nn.y*=-1,Nn.z*=-1),p.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(Nn)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,b,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*b,p.scale.value=M*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function g(p,d,b){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Se&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,d){d.matcap&&(p.matcap.value=d.matcap)}function m(p,d){let b=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let v=M.program;n.uniformBlockBinding(b,v)}function c(b,M){let v=s[b.id];v===void 0&&(A(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",p));let D=M.program;n.updateUBOMapping(b,D);let S=t.render.frame;r[b.id]!==S&&(f(b),r[b.id]=S)}function h(b){let M=u();b.__bindingPointIndex=M;let v=i.createBuffer(),D=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,D,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],v=b.uniforms,D=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,E=v.length;S<E;S++){let L=Array.isArray(v[S])?v[S]:[v[S]];for(let _=0,C=L.length;_<C;_++){let w=L[_];if(g(w,S,_,D)===!0){let z=w.__offset,O=Array.isArray(w.value)?w.value:[w.value],H=0;for(let K=0;K<O.length;K++){let G=O[K],$=m(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,z+H,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(b,M,v,D){let S=b.value,E=M+"_"+v;if(D[E]===void 0)return typeof S=="number"||typeof S=="boolean"?D[E]=S:D[E]=S.clone(),!0;{let L=D[E];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return D[E]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function A(b){let M=b.uniforms,v=0,D=16;for(let E=0,L=M.length;E<L;E++){let _=Array.isArray(M[E])?M[E]:[M[E]];for(let C=0,w=_.length;C<w;C++){let z=_[C],O=Array.isArray(z.value)?z.value:[z.value];for(let H=0,K=O.length;H<K;H++){let G=O[H],$=m(G),q=v%D,it=q%$.boundary,ct=q+it;v+=it,ct!==0&&D-ct<$.storage&&(v+=D-ct),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=$.storage}}}let S=v%D;return S>0&&(v+=D-S),b.__size=v,b.__cache={},this}function m(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function p(b){let M=b.target;M.removeEventListener("dispose",p);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Os=class{constructor(t={}){let{canvas:e=gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let A=new Uint32Array(4),m=new Int32Array(4),p=null,d=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=Sn,this.toneMappingExposure=1;let v=this,D=!1,S=0,E=0,L=null,_=-1,C=null,w=new re,z=new re,O=null,H=new zt(0),K=0,G=e.width,$=e.height,q=1,it=null,ct=null,vt=new re(0,0,G,$),Ut=new re(0,0,G,$),jt=!1,X=new ki,tt=!1,At=!1,st=new oe,bt=new oe,Tt=new N,Nt=new re,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function ae(){return L===null?q:1}let P=n;function Re(y,V){return e.getContext(y,V)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Za}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",at,!1),P===null){let V="webgl2";if(P=Re(V,y),P===null)throw Re(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ft,Bt,It,$t,_t,I,x,U,Y,j,W,xt,rt,ht,qt,Q,ut,Mt,St,ft,Ot,Lt,Qt,T;function nt(){Ft=new wd(P),Ft.init(),Lt=new ag(P,Ft),Bt=new _d(P,Ft,t,Lt),It=new ig(P,Ft),Bt.reverseDepthBuffer&&f&&It.buffers.depth.setReversed(!0),$t=new Rd(P),_t=new Gp,I=new rg(P,Ft,It,_t,Bt,Lt,$t),x=new Md(v),U=new Ed(v),Y=new Fh(P),Qt=new Cd(P,Y),j=new Td(P,Y,$t,Qt),W=new Ld(P,j,Y,$t),St=new Pd(P,Bt,I),Q=new Id(_t),xt=new Hp(v,x,U,Ft,Bt,Qt,Q),rt=new ug(v,_t),ht=new Xp,qt=new Zp(Ft),Mt=new yd(v,x,U,It,W,g,l),ut=new eg(v,W,Bt),T=new fg(P,$t,Bt,It),ft=new vd(P,Ft,$t),Ot=new Vd(P,Ft,$t),$t.programs=xt.programs,v.capabilities=Bt,v.extensions=Ft,v.properties=_t,v.renderLists=ht,v.shadowMap=ut,v.state=It,v.info=$t}nt();let k=new Oa(v,P);this.xr=k,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=Ft.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ft.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(y){y!==void 0&&(q=y,this.setSize(G,$,!1))},this.getSize=function(y){return y.set(G,$)},this.setSize=function(y,V,F=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=y,$=V,e.width=Math.floor(y*q),e.height=Math.floor(V*q),F===!0&&(e.style.width=y+"px",e.style.height=V+"px"),this.setViewport(0,0,y,V)},this.getDrawingBufferSize=function(y){return y.set(G*q,$*q).floor()},this.setDrawingBufferSize=function(y,V,F){G=y,$=V,q=F,e.width=Math.floor(y*F),e.height=Math.floor(V*F),this.setViewport(0,0,y,V)},this.getCurrentViewport=function(y){return y.copy(w)},this.getViewport=function(y){return y.copy(vt)},this.setViewport=function(y,V,F,B){y.isVector4?vt.set(y.x,y.y,y.z,y.w):vt.set(y,V,F,B),It.viewport(w.copy(vt).multiplyScalar(q).round())},this.getScissor=function(y){return y.copy(Ut)},this.setScissor=function(y,V,F,B){y.isVector4?Ut.set(y.x,y.y,y.z,y.w):Ut.set(y,V,F,B),It.scissor(z.copy(Ut).multiplyScalar(q).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(y){It.setScissorTest(jt=y)},this.setOpaqueSort=function(y){it=y},this.setTransparentSort=function(y){ct=y},this.getClearColor=function(y){return y.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(y=!0,V=!0,F=!0){let B=0;if(y){let R=!1;if(L!==null){let Z=L.texture.format;R=Z===so||Z===io||Z===no}if(R){let Z=L.texture.type,ot=Z===fn||Z===Hn||Z===Oi||Z===vi||Z===to||Z===eo,pt=Mt.getClearColor(),gt=Mt.getClearAlpha(),wt=pt.r,Rt=pt.g,mt=pt.b;ot?(A[0]=wt,A[1]=Rt,A[2]=mt,A[3]=gt,P.clearBufferuiv(P.COLOR,0,A)):(m[0]=wt,m[1]=Rt,m[2]=mt,m[3]=gt,P.clearBufferiv(P.COLOR,0,m))}else B|=P.COLOR_BUFFER_BIT}V&&(B|=P.DEPTH_BUFFER_BIT),F&&(B|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),qt.dispose(),_t.dispose(),x.dispose(),U.dispose(),W.dispose(),Qt.dispose(),T.dispose(),xt.dispose(),k.dispose(),k.removeEventListener("sessionstart",po),k.removeEventListener("sessionend",go),Vn.stop()};function J(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let y=$t.autoReset,V=ut.enabled,F=ut.autoUpdate,B=ut.needsUpdate,R=ut.type;nt(),$t.autoReset=y,ut.enabled=V,ut.autoUpdate=F,ut.needsUpdate=B,ut.type=R}function at(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Vt(y){let V=y.target;V.removeEventListener("dispose",Vt),se(V)}function se(y){fe(y),_t.remove(y)}function fe(y){let V=_t.get(y).programs;V!==void 0&&(V.forEach(function(F){xt.releaseProgram(F)}),y.isShaderMaterial&&xt.releaseShaderCache(y))}this.renderBufferDirect=function(y,V,F,B,R,Z){V===null&&(V=ie);let ot=R.isMesh&&R.matrixWorld.determinant()<0,pt=gc(y,V,F,B,R);It.setMaterial(B,ot);let gt=F.index,wt=1;if(B.wireframe===!0){if(gt=j.getWireframeAttribute(F),gt===void 0)return;wt=2}let Rt=F.drawRange,mt=F.attributes.position,Gt=Rt.start*wt,Zt=(Rt.start+Rt.count)*wt;Z!==null&&(Gt=Math.max(Gt,Z.start*wt),Zt=Math.min(Zt,(Z.start+Z.count)*wt)),gt!==null?(Gt=Math.max(Gt,0),Zt=Math.min(Zt,gt.count)):mt!=null&&(Gt=Math.max(Gt,0),Zt=Math.min(Zt,mt.count));let te=Zt-Gt;if(te<0||te===1/0)return;Qt.setup(R,B,pt,F,gt);let ve,Xt=ft;if(gt!==null&&(ve=Y.get(gt),Xt=Ot,Xt.setIndex(ve)),R.isMesh)B.wireframe===!0?(It.setLineWidth(B.wireframeLinewidth*ae()),Xt.setMode(P.LINES)):Xt.setMode(P.TRIANGLES);else if(R.isLine){let yt=B.linewidth;yt===void 0&&(yt=1),It.setLineWidth(yt*ae()),R.isLineSegments?Xt.setMode(P.LINES):R.isLineLoop?Xt.setMode(P.LINE_LOOP):Xt.setMode(P.LINE_STRIP)}else R.isPoints?Xt.setMode(P.POINTS):R.isSprite&&Xt.setMode(P.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)Xt.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))Xt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let yt=R._multiDrawStarts,$e=R._multiDrawCounts,Yt=R._multiDrawCount,Be=gt?Y.get(gt).bytesPerElement:1,Kn=_t.get(B).currentProgram.getUniforms();for(let Ee=0;Ee<Yt;Ee++)Kn.setValue(P,"_gl_DrawID",Ee),Xt.render(yt[Ee]/Be,$e[Ee])}else if(R.isInstancedMesh)Xt.renderInstances(Gt,te,R.count);else if(F.isInstancedBufferGeometry){let yt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,$e=Math.min(F.instanceCount,yt);Xt.renderInstances(Gt,te,$e)}else Xt.render(Gt,te)};function Jt(y,V,F){y.transparent===!0&&y.side===ln&&y.forceSinglePass===!1?(y.side=Se,y.needsUpdate=!0,Ji(y,V,F),y.side=En,y.needsUpdate=!0,Ji(y,V,F),y.side=ln):Ji(y,V,F)}this.compile=function(y,V,F=null){F===null&&(F=y),d=qt.get(F),d.init(V),M.push(d),F.traverseVisible(function(R){R.isLight&&R.layers.test(V.layers)&&(d.pushLight(R),R.castShadow&&d.pushShadow(R))}),y!==F&&y.traverseVisible(function(R){R.isLight&&R.layers.test(V.layers)&&(d.pushLight(R),R.castShadow&&d.pushShadow(R))}),d.setupLights();let B=new Set;return y.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let Z=R.material;if(Z)if(Array.isArray(Z))for(let ot=0;ot<Z.length;ot++){let pt=Z[ot];Jt(pt,F,R),B.add(pt)}else Jt(Z,F,R),B.add(Z)}),M.pop(),d=null,B},this.compileAsync=function(y,V,F=null){let B=this.compile(y,V,F);return new Promise(R=>{function Z(){if(B.forEach(function(ot){_t.get(ot).currentProgram.isReady()&&B.delete(ot)}),B.size===0){R(y);return}setTimeout(Z,10)}Ft.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let Fe=null;function Ze(y){Fe&&Fe(y)}function po(){Vn.stop()}function go(){Vn.start()}let Vn=new tc;Vn.setAnimationLoop(Ze),typeof self!="undefined"&&Vn.setContext(self),this.setAnimationLoop=function(y){Fe=y,k.setAnimationLoop(y),y===null?Vn.stop():Vn.start()},k.addEventListener("sessionstart",po),k.addEventListener("sessionend",go),this.render=function(y,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(V),V=k.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,V,L),d=qt.get(y,M.length),d.init(V),M.push(d),bt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X.setFromProjectionMatrix(bt),At=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,At),p=ht.get(y,b.length),p.init(),b.push(p),k.enabled===!0&&k.isPresenting===!0){let Z=v.xr.getDepthSensingMesh();Z!==null&&er(Z,V,-1/0,v.sortObjects)}er(y,V,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(it,ct),kt=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,kt&&Mt.addToRenderList(p,y),this.info.render.frame++,tt===!0&&Q.beginShadows();let F=d.state.shadowsArray;ut.render(F,y,V),tt===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=p.opaque,R=p.transmissive;if(d.setupLights(),V.isArrayCamera){let Z=V.cameras;if(R.length>0)for(let ot=0,pt=Z.length;ot<pt;ot++){let gt=Z[ot];Ao(B,R,y,gt)}kt&&Mt.render(y);for(let ot=0,pt=Z.length;ot<pt;ot++){let gt=Z[ot];mo(p,y,gt,gt.viewport)}}else R.length>0&&Ao(B,R,y,V),kt&&Mt.render(y),mo(p,y,V);L!==null&&(I.updateMultisampleRenderTarget(L),I.updateRenderTargetMipmap(L)),y.isScene===!0&&y.onAfterRender(v,y,V),Qt.resetDefaultState(),_=-1,C=null,M.pop(),M.length>0?(d=M[M.length-1],tt===!0&&Q.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function er(y,V,F,B){if(y.visible===!1)return;if(y.layers.test(V.layers)){if(y.isGroup)F=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(V);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||X.intersectsSprite(y)){B&&Nt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(bt);let ot=W.update(y),pt=y.material;pt.visible&&p.push(y,ot,pt,F,Nt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||X.intersectsObject(y))){let ot=W.update(y),pt=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Nt.copy(y.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Nt.copy(ot.boundingSphere.center)),Nt.applyMatrix4(y.matrixWorld).applyMatrix4(bt)),Array.isArray(pt)){let gt=ot.groups;for(let wt=0,Rt=gt.length;wt<Rt;wt++){let mt=gt[wt],Gt=pt[mt.materialIndex];Gt&&Gt.visible&&p.push(y,ot,Gt,F,Nt.z,mt)}}else pt.visible&&p.push(y,ot,pt,F,Nt.z,null)}}let Z=y.children;for(let ot=0,pt=Z.length;ot<pt;ot++)er(Z[ot],V,F,B)}function mo(y,V,F,B){let R=y.opaque,Z=y.transmissive,ot=y.transparent;d.setupLightsView(F),tt===!0&&Q.setGlobalState(v.clippingPlanes,F),B&&It.viewport(w.copy(B)),R.length>0&&Yi(R,V,F),Z.length>0&&Yi(Z,V,F),ot.length>0&&Yi(ot,V,F),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Ao(y,V,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[B.id]===void 0&&(d.state.transmissionRenderTarget[B.id]=new dn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?Gi:fn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));let Z=d.state.transmissionRenderTarget[B.id],ot=B.viewport||w;Z.setSize(ot.z,ot.w);let pt=v.getRenderTarget();v.setRenderTarget(Z),v.getClearColor(H),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),kt&&Mt.render(F);let gt=v.toneMapping;v.toneMapping=Sn;let wt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),d.setupLightsView(B),tt===!0&&Q.setGlobalState(v.clippingPlanes,B),Yi(y,F,B),I.updateMultisampleRenderTarget(Z),I.updateRenderTargetMipmap(Z),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let mt=0,Gt=V.length;mt<Gt;mt++){let Zt=V[mt],te=Zt.object,ve=Zt.geometry,Xt=Zt.material,yt=Zt.group;if(Xt.side===ln&&te.layers.test(B.layers)){let $e=Xt.side;Xt.side=Se,Xt.needsUpdate=!0,xo(te,F,B,ve,Xt,yt),Xt.side=$e,Xt.needsUpdate=!0,Rt=!0}}Rt===!0&&(I.updateMultisampleRenderTarget(Z),I.updateRenderTargetMipmap(Z))}v.setRenderTarget(pt),v.setClearColor(H,K),wt!==void 0&&(B.viewport=wt),v.toneMapping=gt}function Yi(y,V,F){let B=V.isScene===!0?V.overrideMaterial:null;for(let R=0,Z=y.length;R<Z;R++){let ot=y[R],pt=ot.object,gt=ot.geometry,wt=B===null?ot.material:B,Rt=ot.group;pt.layers.test(F.layers)&&xo(pt,V,F,gt,wt,Rt)}}function xo(y,V,F,B,R,Z){y.onBeforeRender(v,V,F,B,R,Z),y.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),R.onBeforeRender(v,V,F,B,y,Z),R.transparent===!0&&R.side===ln&&R.forceSinglePass===!1?(R.side=Se,R.needsUpdate=!0,v.renderBufferDirect(F,V,B,R,y,Z),R.side=En,R.needsUpdate=!0,v.renderBufferDirect(F,V,B,R,y,Z),R.side=ln):v.renderBufferDirect(F,V,B,R,y,Z),y.onAfterRender(v,V,F,B,R,Z)}function Ji(y,V,F){V.isScene!==!0&&(V=ie);let B=_t.get(y),R=d.state.lights,Z=d.state.shadowsArray,ot=R.state.version,pt=xt.getParameters(y,R.state,Z,V,F),gt=xt.getProgramCacheKey(pt),wt=B.programs;B.environment=y.isMeshStandardMaterial?V.environment:null,B.fog=V.fog,B.envMap=(y.isMeshStandardMaterial?U:x).get(y.envMap||B.environment),B.envMapRotation=B.environment!==null&&y.envMap===null?V.environmentRotation:y.envMapRotation,wt===void 0&&(y.addEventListener("dispose",Vt),wt=new Map,B.programs=wt);let Rt=wt.get(gt);if(Rt!==void 0){if(B.currentProgram===Rt&&B.lightsStateVersion===ot)return Co(y,pt),Rt}else pt.uniforms=xt.getUniforms(y),y.onBeforeCompile(pt,v),Rt=xt.acquireProgram(pt,gt),wt.set(gt,Rt),B.uniforms=pt.uniforms;let mt=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(mt.clippingPlanes=Q.uniform),Co(y,pt),B.needsLights=Ac(y),B.lightsStateVersion=ot,B.needsLights&&(mt.ambientLightColor.value=R.state.ambient,mt.lightProbe.value=R.state.probe,mt.directionalLights.value=R.state.directional,mt.directionalLightShadows.value=R.state.directionalShadow,mt.spotLights.value=R.state.spot,mt.spotLightShadows.value=R.state.spotShadow,mt.rectAreaLights.value=R.state.rectArea,mt.ltc_1.value=R.state.rectAreaLTC1,mt.ltc_2.value=R.state.rectAreaLTC2,mt.pointLights.value=R.state.point,mt.pointLightShadows.value=R.state.pointShadow,mt.hemisphereLights.value=R.state.hemi,mt.directionalShadowMap.value=R.state.directionalShadowMap,mt.directionalShadowMatrix.value=R.state.directionalShadowMatrix,mt.spotShadowMap.value=R.state.spotShadowMap,mt.spotLightMatrix.value=R.state.spotLightMatrix,mt.spotLightMap.value=R.state.spotLightMap,mt.pointShadowMap.value=R.state.pointShadowMap,mt.pointShadowMatrix.value=R.state.pointShadowMatrix),B.currentProgram=Rt,B.uniformsList=null,Rt}function yo(y){if(y.uniformsList===null){let V=y.currentProgram.getUniforms();y.uniformsList=Ai.seqWithValue(V.seq,y.uniforms)}return y.uniformsList}function Co(y,V){let F=_t.get(y);F.outputColorSpace=V.outputColorSpace,F.batching=V.batching,F.batchingColor=V.batchingColor,F.instancing=V.instancing,F.instancingColor=V.instancingColor,F.instancingMorph=V.instancingMorph,F.skinning=V.skinning,F.morphTargets=V.morphTargets,F.morphNormals=V.morphNormals,F.morphColors=V.morphColors,F.morphTargetsCount=V.morphTargetsCount,F.numClippingPlanes=V.numClippingPlanes,F.numIntersection=V.numClipIntersection,F.vertexAlphas=V.vertexAlphas,F.vertexTangents=V.vertexTangents,F.toneMapping=V.toneMapping}function gc(y,V,F,B,R){V.isScene!==!0&&(V=ie),I.resetTextureUnits();let Z=V.fog,ot=B.isMeshStandardMaterial?V.environment:null,pt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Si,gt=(B.isMeshStandardMaterial?U:x).get(B.envMap||ot),wt=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Rt=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),mt=!!F.morphAttributes.position,Gt=!!F.morphAttributes.normal,Zt=!!F.morphAttributes.color,te=Sn;B.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(te=v.toneMapping);let ve=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Xt=ve!==void 0?ve.length:0,yt=_t.get(B),$e=d.state.lights;if(tt===!0&&(At===!0||y!==C)){let Pe=y===C&&B.id===_;Q.setState(B,y,Pe)}let Yt=!1;B.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==$e.state.version||yt.outputColorSpace!==pt||R.isBatchedMesh&&yt.batching===!1||!R.isBatchedMesh&&yt.batching===!0||R.isBatchedMesh&&yt.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&yt.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&yt.instancing===!1||!R.isInstancedMesh&&yt.instancing===!0||R.isSkinnedMesh&&yt.skinning===!1||!R.isSkinnedMesh&&yt.skinning===!0||R.isInstancedMesh&&yt.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&yt.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&yt.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&yt.instancingMorph===!1&&R.morphTexture!==null||yt.envMap!==gt||B.fog===!0&&yt.fog!==Z||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Q.numPlanes||yt.numIntersection!==Q.numIntersection)||yt.vertexAlphas!==wt||yt.vertexTangents!==Rt||yt.morphTargets!==mt||yt.morphNormals!==Gt||yt.morphColors!==Zt||yt.toneMapping!==te||yt.morphTargetsCount!==Xt)&&(Yt=!0):(Yt=!0,yt.__version=B.version);let Be=yt.currentProgram;Yt===!0&&(Be=Ji(B,V,R));let Kn=!1,Ee=!1,wi=!1,ee=Be.getUniforms(),Xe=yt.uniforms;if(It.useProgram(Be.program)&&(Kn=!0,Ee=!0,wi=!0),B.id!==_&&(_=B.id,Ee=!0),Kn||C!==y){It.buffers.depth.getReversed()?(st.copy(y.projectionMatrix),Ah(st),xh(st),ee.setValue(P,"projectionMatrix",st)):ee.setValue(P,"projectionMatrix",y.projectionMatrix),ee.setValue(P,"viewMatrix",y.matrixWorldInverse);let gn=ee.map.cameraPosition;gn!==void 0&&gn.setValue(P,Tt.setFromMatrixPosition(y.matrixWorld)),Bt.logarithmicDepthBuffer&&ee.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ee.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),C!==y&&(C=y,Ee=!0,wi=!0)}if(R.isSkinnedMesh){ee.setOptional(P,R,"bindMatrix"),ee.setOptional(P,R,"bindMatrixInverse");let Pe=R.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ee.setValue(P,"boneTexture",Pe.boneTexture,I))}R.isBatchedMesh&&(ee.setOptional(P,R,"batchingTexture"),ee.setValue(P,"batchingTexture",R._matricesTexture,I),ee.setOptional(P,R,"batchingIdTexture"),ee.setValue(P,"batchingIdTexture",R._indirectTexture,I),ee.setOptional(P,R,"batchingColorTexture"),R._colorsTexture!==null&&ee.setValue(P,"batchingColorTexture",R._colorsTexture,I));let Ti=F.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&St.update(R,F,Be),(Ee||yt.receiveShadow!==R.receiveShadow)&&(yt.receiveShadow=R.receiveShadow,ee.setValue(P,"receiveShadow",R.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Xe.envMap.value=gt,Xe.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&V.environment!==null&&(Xe.envMapIntensity.value=V.environmentIntensity),Ee&&(ee.setValue(P,"toneMappingExposure",v.toneMappingExposure),yt.needsLights&&mc(Xe,wi),Z&&B.fog===!0&&rt.refreshFogUniforms(Xe,Z),rt.refreshMaterialUniforms(Xe,B,q,$,d.state.transmissionRenderTarget[y.id]),Ai.upload(P,yo(yt),Xe,I)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ai.upload(P,yo(yt),Xe,I),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ee.setValue(P,"center",R.center),ee.setValue(P,"modelViewMatrix",R.modelViewMatrix),ee.setValue(P,"normalMatrix",R.normalMatrix),ee.setValue(P,"modelMatrix",R.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Pe=B.uniformsGroups;for(let gn=0,mn=Pe.length;gn<mn;gn++){let vo=Pe[gn];T.update(vo,Be),T.bind(vo,Be)}}return Be}function mc(y,V){y.ambientLightColor.needsUpdate=V,y.lightProbe.needsUpdate=V,y.directionalLights.needsUpdate=V,y.directionalLightShadows.needsUpdate=V,y.pointLights.needsUpdate=V,y.pointLightShadows.needsUpdate=V,y.spotLights.needsUpdate=V,y.spotLightShadows.needsUpdate=V,y.rectAreaLights.needsUpdate=V,y.hemisphereLights.needsUpdate=V}function Ac(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,V,F){_t.get(y.texture).__webglTexture=V,_t.get(y.depthTexture).__webglTexture=F;let B=_t.get(y);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,V){let F=_t.get(y);F.__webglFramebuffer=V,F.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(y,V=0,F=0){L=y,S=V,E=F;let B=!0,R=null,Z=!1,ot=!1;if(y){let gt=_t.get(y);if(gt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(P.FRAMEBUFFER,null),B=!1;else if(gt.__webglFramebuffer===void 0)I.setupRenderTarget(y);else if(gt.__hasExternalTextures)I.rebindTextures(y,_t.get(y.texture).__webglTexture,_t.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let mt=y.depthTexture;if(gt.__boundDepthTexture!==mt){if(mt!==null&&_t.has(mt)&&(y.width!==mt.image.width||y.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(y)}}let wt=y.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(ot=!0);let Rt=_t.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Rt[V])?R=Rt[V][F]:R=Rt[V],Z=!0):y.samples>0&&I.useMultisampledRTT(y)===!1?R=_t.get(y).__webglMultisampledFramebuffer:Array.isArray(Rt)?R=Rt[F]:R=Rt,w.copy(y.viewport),z.copy(y.scissor),O=y.scissorTest}else w.copy(vt).multiplyScalar(q).floor(),z.copy(Ut).multiplyScalar(q).floor(),O=jt;if(It.bindFramebuffer(P.FRAMEBUFFER,R)&&B&&It.drawBuffers(y,R),It.viewport(w),It.scissor(z),It.setScissorTest(O),Z){let gt=_t.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,gt.__webglTexture,F)}else if(ot){let gt=_t.get(y.texture),wt=V||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.__webglTexture,F||0,wt)}_=-1},this.readRenderTargetPixels=function(y,V,F,B,R,Z,ot){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=_t.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ot!==void 0&&(pt=pt[ot]),pt){It.bindFramebuffer(P.FRAMEBUFFER,pt);try{let gt=y.texture,wt=gt.format,Rt=gt.type;if(!Bt.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=y.width-B&&F>=0&&F<=y.height-R&&P.readPixels(V,F,B,R,Lt.convert(wt),Lt.convert(Rt),Z)}finally{let gt=L!==null?_t.get(L).__webglFramebuffer:null;It.bindFramebuffer(P.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(y,V,F,B,R,Z,ot){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=_t.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ot!==void 0&&(pt=pt[ot]),pt){let gt=y.texture,wt=gt.format,Rt=gt.type;if(!Bt.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=y.width-B&&F>=0&&F<=y.height-R){It.bindFramebuffer(P.FRAMEBUFFER,pt);let mt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,mt),P.bufferData(P.PIXEL_PACK_BUFFER,Z.byteLength,P.STREAM_READ),P.readPixels(V,F,B,R,Lt.convert(wt),Lt.convert(Rt),0);let Gt=L!==null?_t.get(L).__webglFramebuffer:null;It.bindFramebuffer(P.FRAMEBUFFER,Gt);let Zt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await mh(P,Zt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,mt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Z),P.deleteBuffer(mt),P.deleteSync(Zt),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,V=null,F=0){y.isTexture!==!0&&(Ni("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,y=arguments[1]);let B=Math.pow(2,-F),R=Math.floor(y.image.width*B),Z=Math.floor(y.image.height*B),ot=V!==null?V.x:0,pt=V!==null?V.y:0;I.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,F,0,0,ot,pt,R,Z),It.unbindTexture()},this.copyTextureToTexture=function(y,V,F=null,B=null,R=0){y.isTexture!==!0&&(Ni("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,y=arguments[1],V=arguments[2],R=arguments[3]||0,F=null);let Z,ot,pt,gt,wt,Rt,mt,Gt,Zt,te=y.isCompressedTexture?y.mipmaps[R]:y.image;F!==null?(Z=F.max.x-F.min.x,ot=F.max.y-F.min.y,pt=F.isBox3?F.max.z-F.min.z:1,gt=F.min.x,wt=F.min.y,Rt=F.isBox3?F.min.z:0):(Z=te.width,ot=te.height,pt=te.depth||1,gt=0,wt=0,Rt=0),B!==null?(mt=B.x,Gt=B.y,Zt=B.z):(mt=0,Gt=0,Zt=0);let ve=Lt.convert(V.format),Xt=Lt.convert(V.type),yt;V.isData3DTexture?(I.setTexture3D(V,0),yt=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),yt=P.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),yt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let $e=P.getParameter(P.UNPACK_ROW_LENGTH),Yt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Be=P.getParameter(P.UNPACK_SKIP_PIXELS),Kn=P.getParameter(P.UNPACK_SKIP_ROWS),Ee=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,te.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,te.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,gt),P.pixelStorei(P.UNPACK_SKIP_ROWS,wt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rt);let wi=y.isDataArrayTexture||y.isData3DTexture,ee=V.isDataArrayTexture||V.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let Xe=_t.get(y),Ti=_t.get(V),Pe=_t.get(Xe.__renderTarget),gn=_t.get(Ti.__renderTarget);It.bindFramebuffer(P.READ_FRAMEBUFFER,Pe.__webglFramebuffer),It.bindFramebuffer(P.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let mn=0;mn<pt;mn++)wi&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.get(y).__webglTexture,R,Rt+mn),y.isDepthTexture?(ee&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.get(V).__webglTexture,R,Zt+mn),P.blitFramebuffer(gt,wt,Z,ot,mt,Gt,Z,ot,P.DEPTH_BUFFER_BIT,P.NEAREST)):ee?P.copyTexSubImage3D(yt,R,mt,Gt,Zt+mn,gt,wt,Z,ot):P.copyTexSubImage2D(yt,R,mt,Gt,Zt+mn,gt,wt,Z,ot);It.bindFramebuffer(P.READ_FRAMEBUFFER,null),It.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ee?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(yt,R,mt,Gt,Zt,Z,ot,pt,ve,Xt,te.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(yt,R,mt,Gt,Zt,Z,ot,pt,ve,te.data):P.texSubImage3D(yt,R,mt,Gt,Zt,Z,ot,pt,ve,Xt,te):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,R,mt,Gt,Z,ot,ve,Xt,te.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,R,mt,Gt,te.width,te.height,ve,te.data):P.texSubImage2D(P.TEXTURE_2D,R,mt,Gt,Z,ot,ve,Xt,te);P.pixelStorei(P.UNPACK_ROW_LENGTH,$e),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Yt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Be),P.pixelStorei(P.UNPACK_SKIP_ROWS,Kn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ee),R===0&&V.generateMipmaps&&P.generateMipmap(yt),It.unbindTexture()},this.copyTextureToTexture3D=function(y,V,F=null,B=null,R=0){return y.isTexture!==!0&&(Ni("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,B=arguments[1]||null,y=arguments[2],V=arguments[3],R=arguments[4]||0),Ni('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,V,F,B,R)},this.initRenderTarget=function(y){_t.get(y).__webglFramebuffer===void 0&&I.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?I.setTextureCube(y,0):y.isData3DTexture?I.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?I.setTexture2DArray(y,0):I.setTexture2D(y,0),It.unbindTexture()},this.resetState=function(){S=0,E=0,L=null,It.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var zs=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qi=class i extends pn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],g=[],A=0,m=[],p=n/2,d=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(g,2));function b(){let v=new N,D=new N,S=0,E=(e-t)/n;for(let L=0;L<=r;L++){let _=[],C=L/r,w=C*(e-t)+t;for(let z=0;z<=s;z++){let O=z/s,H=O*l+o,K=Math.sin(H),G=Math.cos(H);D.x=w*K,D.y=-C*n+p,D.z=w*G,u.push(D.x,D.y,D.z),v.set(K,E,G).normalize(),f.push(v.x,v.y,v.z),g.push(O,1-C),_.push(A++)}m.push(_)}for(let L=0;L<s;L++)for(let _=0;_<r;_++){let C=m[_][L],w=m[_+1][L],z=m[_+1][L+1],O=m[_][L+1];(t>0||_!==0)&&(h.push(C,w,O),S+=3),(e>0||_!==r-1)&&(h.push(w,z,O),S+=3)}c.addGroup(d,S,0),d+=S}function M(v){let D=A,S=new Wt,E=new N,L=0,_=v===!0?t:e,C=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*C,0),f.push(0,C,0),g.push(.5,.5),A++;let w=A;for(let z=0;z<=s;z++){let H=z/s*l+o,K=Math.cos(H),G=Math.sin(H);E.x=_*G,E.y=p*C,E.z=_*K,u.push(E.x,E.y,E.z),f.push(0,C,0),S.x=K*.5+.5,S.y=G*.5*C+.5,g.push(S.x,S.y),A++}for(let z=0;z<s;z++){let O=D+z,H=w+z;v===!0?h.push(H,H+1,O):h.push(H+1,H,O),L+=3}c.addGroup(d,L,v===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ks=class i extends pn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,f=new N,g=[],A=[],m=[],p=[];for(let d=0;d<=n;d++){let b=[],M=d/n,v=0;d===0&&a===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){let S=D/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+M*o),A.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),p.push(S+v,1-M),b.push(c++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let M=h[d][b+1],v=h[d][b],D=h[d+1][b],S=h[d+1][b+1];(d!==0||a>0)&&g.push(M,v,S),(d!==n-1||l<Math.PI)&&g.push(v,D,S)}this.setIndex(g),this.setAttribute("position",new ye(A,3)),this.setAttribute("normal",new ye(m,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qs=class extends Wn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ys(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},za=class extends bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bo,endingEnd:Bo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oo:r=t,o=2*e-n;break;case zo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oo:a=t,l=2*n-e;break;case zo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,g=this._weightNext,A=(n-e)/(s-e),m=A*A,p=m*A,d=-f*p+2*f*m-f*A,b=(1+f)*p+(-1.5-2*f)*m+(-.5+f)*A+1,M=(-1-g)*p+(1.5+g)*m+.5*A,v=g*p-g*m;for(let D=0;D!==o;++D)r[D]=d*a[h+D]+b*a[c+D]+M*a[l+D]+v*a[u+D];return r}},ka=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},qa=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ge=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new za(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case bs:e=this.InterpolantFactoryMethodDiscrete;break;case va:e=this.InterpolantFactoryMethodLinear;break;case ar:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return ar}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ar,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,g=u+n;for(let A=0;A!==n;++A){let m=e[u+A];if(m!==e[f+A]||m!==e[g+A]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let g=0;g!==n;++g)e[f+g]=e[u+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ge.prototype.TimeBufferType=Float32Array;Ge.prototype.ValueBufferType=Float32Array;Ge.prototype.DefaultInterpolation=va;var Yn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=bs;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Ge{};Ha.prototype.ValueTypeName="color";var Ga=class extends Ge{};Ga.prototype.ValueTypeName="number";var Wa=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Hs=class extends Ge{InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=bs;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Ge{};Xa.prototype.ValueTypeName="vector";var Ya=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let g=c[u],A=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return A}return null}}},pg=new Ya,Ja=class{constructor(t){this.manager=t!==void 0?t:pg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ws=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ur=new oe,Dl=new N,Ul=new N,Ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dl),Ul.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ul),e.updateMatrixWorld(),Ur.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ur),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ur)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ja=class extends Ka{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hi=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new ja}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ao="\\[\\]\\.:\\/",gg=new RegExp("["+ao+"]","g"),oo="[^"+ao+"]",mg="[^"+ao.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",oo),xg=/(WCOD+)?/.source.replace("WCOD",mg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oo),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oo),vg=new RegExp("^"+Ag+xg+yg+Cg+"$"),_g=["material","materials","bones","map"],Qa=class{constructor(t,e,n){let s=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(t){let e=vg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=Qa;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zg=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Za}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Za);var js=256,Ks=null,lo=new Map,me=(i,t={})=>new qs({color:i,roughness:.38,metalness:.08,...t}),Mg=new ks(1,28,18),Ae=(i,t,e,n,s,r,a)=>{let o=new ge(Mg,a);return o.position.set(i,t,e),o.scale.set(n,s,r),o};function bg(){if(Ks)return Ks;let i=document.createElement("canvas");i.width=i.height=js;let t=new Os({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setClearColor(0,0),t.setSize(js,js,!1);let e=new zs;e.add(new Ws(14676735,5925512,1.4));let n=new Hi(16773848,2.4);n.position.set(-6,14,6),e.add(n);let s=new Hi(11196671,.9);s.position.set(8,4,-8),e.add(s);let r=new Mi(-15,15,15,-15,.1,80);return r.position.set(0,22,13),r.lookAt(0,0,0),Ks={cv:i,r:t,scene:e,cam:r},Ks}function Sg(i){let t=new Mn,[e,n]=i.body,[s,r]=i.wing,a=me(e),o=me(s),l=me(r),c=me(i.acc),h=Ae(0,0,0,3.8,3.4,9.2,a);t.add(h);let u=Ae(0,-.9,.5,3.5,2.4,8.2,me(n));t.add(u);let f=i.bigWing?13:11;for(let d of[-1,1]){let b=Ae(d*f*.55,-.4,.8,f*.5,.75,3.1,o);b.rotation.z=d*-.06,b.rotation.y=d*.1,t.add(b);let M=Ae(d*(f-.8),-.2,1.4,1.4,.8,2.2,c);t.add(M);let v=Ae(d*4.2,.3,8,3.3,.5,1.7,l);t.add(v)}let g=Ae(0,2.2,8.2,.5,2.6,2,l);if(t.add(g),i.stripe){let d=new ge(new qi(3.85,3.85,1.2,28),me(i.stripe));d.rotation.x=Math.PI/2,d.scale.set(1,1,.88),d.position.z=3.6,t.add(d)}let A=Ae(0,2,-.6,2.9,2,3,me("#9ad8ff",{transparent:!0,opacity:.45,roughness:.05}));t.add(A);let m=me(i.enemy?"#c8d0d8":"#ffd2a8",{emissive:i.enemy?"#667":"#ffd2a8",emissiveIntensity:.1});t.add(Ae(0,2.2,-.6,1.55,1.5,1.5,m)),t.add(Ae(0,2.9,-.5,1.7,1,1.6,me(i.enemy?"#2a2a34":i.girl?"#8a3a1a":"#6a3a1a")));for(let d of[-1,1])t.add(Ae(d*.7,2.6,-1.9,.6,.6,.35,me(i.enemy?"#ffcf3a":"#aee8ff"))),t.add(Ae(d*.7,2.6,-2.1,.25,.25,.2,me("#fff")));t.add(Ae(0,1.8,-2.1,.55,.3,.3,me("#c05060"))),i.girl&&!i.enemy&&(t.add(Ae(1.6,3.6,-.4,.7,.7,.7,me("#ff6aa8"))),t.add(Ae(-1.6,3.6,-.4,.7,.7,.7,me("#ff6aa8")))),t.add(Ae(0,.1,-8.6,2,2,1.8,c));let p=i.twin?[-6,6]:[0];for(let d of p){let b=i.twin?-3:-9.9,M=Ae(d,.1,b,.8,.8,.8,c);t.add(M);let v=new ge(new Xn(12,.3,.9),me("#33283e",{transparent:!0,opacity:.55}));v.position.set(d,.1,b-.3),v.rotation.y=(i.pf||0)*.9,t.add(v);let D=new ge(new qi(6,6,.1,28),me("#fff",{transparent:!0,opacity:.18}));D.rotation.x=Math.PI/2-0,D.position.set(d,.1,b-.3),D.rotation.set(Math.PI/2,0,0),t.add(D)}return t}function rc(i){let t=Math.floor((i.t||0)*12)%3,e=[i.body,i.wing,i.acc,i.stripe,i.bigWing,i.twin,i.enemy,i.girl,t].join("|");if(!lo.has(e)){let{cv:n,r:s,scene:r,cam:a}=bg(),o=Sg({...i,pf:t});r.add(o),s.render(r,a),r.remove(o);let l=document.createElement("canvas");l.width=l.height=js,l.getContext("2d").drawImage(n,0,0),lo.set(e,l)}return lo.get(e)}var ac=!1,Et=Math.PI*2,Qs={sunny:{body:["#ffe27a","#f59a1f"],wing:["#ffd23a","#e07a10"],acc:"#e8402a"},berry:{body:["#ff9ac8","#d83a8a"],wing:["#ff7ab8","#b82a78"],acc:"#fff"},mint:{body:["#8af0cc","#2aa888"],wing:["#6ae8b8","#1a8868"],acc:"#fff3a0"},sky:{body:["#9ad4ff","#3a88e0"],wing:["#7ac0ff","#2a68c0"],acc:"#ffd23a"},gold:{body:["#fff4b0","#e0a020"],wing:["#ffe070","#c88010"],acc:"#fff"}},co=[{top:"#5fb8ff",bot:"#d8f2ff",cloud:"#ffffff",isle:"#8ad860",rock:"#a88868"},{top:"#7ac8ff",bot:"#ffeef8",cloud:"#ffffff",isle:"#7ae0a8",rock:"#b09080"},{top:"#ff9a6a",bot:"#ffe8a8",cloud:"#fff4e8",isle:"#b8d860",rock:"#a88060"},{top:"#1a2a6a",bot:"#6a5ab0",cloud:"#c8c0f0",isle:"#5ab8a0",rock:"#6a6088"},{top:"#e86ab8",bot:"#ffd0e8",cloud:"#fff0f8",isle:"#ffb0d0",rock:"#c88aa8"},{top:"#8ac8f0",bot:"#f0fbff",cloud:"#ffffff",isle:"#e8f4ff",rock:"#9ab0c8"},{top:"#f0a838",bot:"#fff0b8",cloud:"#fff8e0",isle:"#d8c060",rock:"#b08850"},{top:"#3a2a8a",bot:"#e86ab0",cloud:"#ffd0f0",isle:"#8a6ad0",rock:"#5a4a88"}];function Qe(i,t,e,n,s,r,a){let o=i.createLinearGradient(t,e,n,s);return o.addColorStop(0,r),o.addColorStop(1,a),o}function We(i,t,e,n,s,r,a,o=!0){i.beginPath(),i.roundRect(t,e,n,s,r),i.fillStyle=a,i.fill(),o&&i.stroke()}function oc(i,t,e,n){i.beginPath();for(let s=0;s<8;s++){let r=s*Math.PI/4,a=s%2?n*.35:n;i.lineTo(t+Math.sin(r)*a,e-Math.cos(r)*a)}i.closePath(),i.fill()}function lc(i){let t=i>>>0||1,e=()=>(t=t*1664525+1013904223>>>0,t/4294967296),n=[];for(let r=0;r<3;r++)for(let a=0;a<7;a++)n.push({l:r,x:-20+e()*140,y:e()*260,sc:.7+e()*.9+r*.3,k:e()});let s=[];for(let r=0;r<4;r++)s.push({x:8+e()*84,y:r*70+e()*30,sc:.8+e()*.8,tree:e()<.7,fall:e()<.4});return{clouds:n,isles:s}}function cc(i,t,e,n,s,r,a){let o=co[e%co.length];if(i.fillStyle=Qe(i,0,0,0,a,o.top,o.bot),i.fillRect(s,0,r-s,a),e%8===3||e%8===7){i.fillStyle="rgba(255,255,255,.8)";for(let c=0;c<30;c++)i.fillRect(s+c*53.7%(r-s),(c*37.3+n*.5*(.3+c%3*.2))%a,.5,.5)}let l=a+60;for(let c of t.isles){let h=(c.y+n*.45)%(l+40)-40,u=c.x,f=c.sc;i.save(),i.translate(u,h),i.scale(f,f),i.fillStyle=o.rock,i.beginPath(),i.moveTo(-13,0),i.quadraticCurveTo(-8,16,0,22),i.quadraticCurveTo(8,16,13,0),i.closePath(),i.fill(),c.fall&&(i.fillStyle="rgba(200,240,255,.75)",i.fillRect(-1.5,8,3,30)),i.fillStyle=o.isle,i.beginPath(),i.ellipse(0,0,14,4.5,0,0,Et),i.fill(),i.fillStyle="rgba(255,255,255,.25)",i.beginPath(),i.ellipse(-3,-1,7,1.6,0,0,Et),i.fill(),c.tree&&(i.fillStyle="#7a4a2a",i.fillRect(3,-7,1.6,6),i.fillStyle="#3aa850",i.beginPath(),i.arc(3.8,-9,3.6,0,Et),i.arc(1.6,-7.5,2.6,0,Et),i.arc(6,-7.5,2.6,0,Et),i.fill()),i.restore()}for(let c of t.clouds){let h=[.25,.7,1.3][c.l],u=(c.y+n*h)%(l+40)-40,f=[.5,.75,.95][c.l];i.globalAlpha=f,i.fillStyle=o.cloud;let g=c.sc*3.4;i.beginPath(),i.ellipse(c.x,u,g*2.4,g*.8,0,0,Et),i.ellipse(c.x-g*.9,u-g*.5,g,g*.8,0,0,Et),i.ellipse(c.x+g*.5,u-g*.8,g*1.2,g*.95,0,0,Et),i.fill()}i.globalAlpha=1}function Zs(i,t){if(i.save(),i.translate(t.x,t.y),i.rotate((t.rot||0)+(t.tilt||0)),i.scale(t.s,t.s),t.alpha!=null&&(i.globalAlpha=t.alpha),!ac)try{i.fillStyle="rgba(0,0,0,.16)",i.beginPath(),i.ellipse(2,4,9,4,0,0,Et),i.fill(),i.drawImage(rc(t),-15,-15,30,30),i.restore();return}catch{ac=!0}i.lineJoin="round",i.strokeStyle="rgba(40,20,60,.8)",i.lineWidth=.45;let[e,n]=t.body,[s,r]=t.wing,a=t.t||0;We(i,-5.2,5.2,10.4,2.8,1.3,Qe(i,-5,0,5,0,s,r)),t.bigWing?We(i,-13,-3.4,26,5.6,2.6,Qe(i,0,-3,0,3,s,r)):We(i,-11,-3.2,22,5.2,2.4,Qe(i,0,-3,0,3,s,r)),i.fillStyle=t.acc;for(let l of[-1,1])i.beginPath(),i.arc(l*(t.bigWing?10:8),-.6,1.5,0,Et),i.fill(),i.fillStyle="rgba(255,255,255,.7)",i.beginPath(),i.arc(l*(t.bigWing?10:8),-.6,.6,0,Et),i.fill(),i.fillStyle=t.acc;i.beginPath(),i.ellipse(0,0,3.8,8.8,0,0,Et),i.fillStyle=Qe(i,-3.8,0,3.8,0,e,n),i.fill(),i.stroke(),t.stripe&&(i.fillStyle=t.stripe,i.fillRect(-3.6,3.6,7.2,1.2),i.fillRect(-3.4,5.4,6.8,.9)),i.fillStyle="rgba(255,255,255,.4)",i.beginPath(),i.ellipse(-1.5,-2.5,.8,4,0,0,Et),i.fill(),i.fillStyle="#3a2a4a",i.beginPath(),i.ellipse(0,-.6,2.7,3.2,0,0,Et),i.fill(),i.fillStyle=t.enemy?"#c8d0d8":"#ffd2a8",i.beginPath(),i.arc(0,-.8,1.95,0,Et),i.fill(),i.stroke(),i.fillStyle=t.enemy?"#2a2a34":"#6a3a1a",i.beginPath(),i.arc(0,-1.1,2,Math.PI,Et),i.fill(),i.fillStyle="#222",i.fillRect(-2.2,-1.6,4.4,.9);for(let l of[-1,1])i.fillStyle=t.enemy?"#ffcf3a":"#aee8ff",i.beginPath(),i.arc(l*1,-1.2,.85,0,Et),i.fill(),i.stroke(),i.fillStyle="#fff",i.beginPath(),i.arc(l*1-.25,-1.45,.25,0,Et),i.fill();t.girl&&!t.enemy&&(i.fillStyle="#ff6aa8",i.beginPath(),i.arc(1.9,-2.5,.8,0,Et),i.arc(2.9,-2.1,.8,0,Et),i.fill()),t.enemy?(i.strokeStyle="#222",i.lineWidth=.35,i.beginPath(),i.moveTo(-2,-2.1),i.lineTo(-.3,-1.6),i.moveTo(2,-2.1),i.lineTo(.3,-1.6),i.stroke(),i.lineWidth=.45,i.strokeStyle="rgba(40,20,60,.8)"):(i.fillStyle="#e8402a",i.beginPath(),i.moveTo(-1.2,1),i.lineTo(1.2,1),i.lineTo(1.2+Math.sin(a*9)*.9,4.2),i.lineTo(-.2+Math.sin(a*9+1)*.9,3.6),i.closePath(),i.fill()),i.fillStyle=t.acc,i.beginPath(),i.arc(0,-8.8,1.5,0,Et),i.fill(),i.stroke();let o=t.twin?[-6,6]:[0];for(let l of o){let c=t.twin?-4.2:-9.8;i.fillStyle="rgba(255,255,255,.28)",i.beginPath(),i.ellipse(l,c,7,1.3,0,0,Et),i.fill(),i.fillStyle="rgba(40,30,50,.55)",i.beginPath(),i.ellipse(l,c,Math.max(.6,7*Math.abs(Math.cos(a*28+l))),.55,0,0,Et),i.fill()}i.restore()}function hc(i,t,e,n,s,r,a){i.save(),i.translate(t,e),i.scale(n,n),i.lineJoin="round",i.strokeStyle="rgba(30,20,60,.8)",i.lineWidth=.45,r&&(i.fillStyle="rgba(255,90,90,.35)",i.beginPath(),i.moveTo(-3,2),i.lineTo(3,2),i.lineTo(6,14),i.lineTo(-6,14),i.fill()),i.fillStyle=Qe(i,0,-3,0,4,"#e8e8f8","#7a7a9a"),i.beginPath(),i.ellipse(0,.5,9,3.4,0,0,Et),i.fill(),i.stroke(),i.fillStyle="rgba(120,230,255,.9)",i.beginPath(),i.ellipse(0,-1.2,4.6,4,0,Math.PI,Et),i.fill(),i.stroke(),i.fillStyle="#7a3ad8",i.beginPath(),i.arc(0,-2,1.7,0,Et),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(-.5,-2.4,.55,0,Et),i.fill();for(let o=0;o<5;o++)i.fillStyle=(Math.floor(s*6)+o)%2?"#ff5a8a":"#ffe14a",i.beginPath(),i.arc(-6+o*3,1.4+Math.abs(o-2)*-.3,.7,0,Et),i.fill();a>0&&(i.fillStyle="rgba(255,255,255,.6)",i.beginPath(),i.ellipse(0,0,9,4,0,0,Et),i.fill()),i.restore()}function uc(i,t,e,n){i.save(),i.translate(t.x,t.y);let s=t.r;i.lineJoin="round",i.strokeStyle="rgba(30,15,50,.85)",i.lineWidth=.7;let r=t.phase;if(t.kind==="fortress"){i.fillStyle=Qe(i,0,s*.4,0,s*1.6,"#8a6a58","#4a3a48"),i.beginPath(),i.moveTo(-s,s*.3),i.lineTo(s,s*.3),i.lineTo(s*.5,s*1.5),i.lineTo(0,s*1.7),i.lineTo(-s*.5,s*1.5),i.closePath(),i.fill(),i.stroke(),We(i,-s*1.2,-s*.35,s*2.4,s*.8,2,Qe(i,0,-s*.35,0,s*.45,n[0],n[1]));for(let a of[-1,1])We(i,a*s*1.05-3,-s*.8,6,s*.6,2,"#6a5a78"),i.fillStyle="#ffd23a",i.beginPath(),i.moveTo(a*s*1.05,-s*.8),i.lineTo(a*s*1.05+6,-s*.95),i.lineTo(a*s*1.05,-s*1.1),i.fill(),We(i,a*s*.85-2,s*.35,4,s*.55,1.5,"#3a3a4a");We(i,-s*.45,-s*.8,s*.9,s*.6,3,Qe(i,0,-s*.8,0,-s*.2,"#e8e0f0","#9a90b0"));for(let a=-1;a<=1;a++)i.fillStyle=Math.sin(e*4+a)>0?"#ffe880":"#8a7a50",i.fillRect(a*s*.28-1.2,-s*.1,2.4,3);We(i,-2.2,s*.3,4.4,s*.75,2,"#3a3a4a");for(let a of[-1,1])i.fillStyle="rgba(255,255,255,.35)",i.beginPath(),i.ellipse(a*(s*1.28),-s*.05,1.2,Math.max(1,7*Math.abs(Math.cos(e*26))),0,0,Et),i.fill()}else if(t.kind==="blimp"){i.save(),i.beginPath(),i.ellipse(0,0,s*1.35,s*.75,0,0,Et),i.clip(),i.fillStyle=n[0],i.fillRect(-s*1.5,-s,s*3,s*2),i.fillStyle=n[1];for(let a=-4;a<=4;a+=2)i.fillRect(a*s*.3,-s,s*.3,s*2);i.fillStyle="rgba(255,255,255,.3)",i.beginPath(),i.ellipse(-s*.3,-s*.35,s*.9,s*.2,0,0,Et),i.fill(),i.restore(),i.beginPath(),i.ellipse(0,0,s*1.35,s*.75,0,0,Et),i.stroke(),i.fillStyle=n[1];for(let a of[-1,1])i.beginPath(),i.moveTo(a*s*1.1,-s*.2),i.lineTo(a*s*1.6,-s*.8),i.lineTo(a*s*1.45,s*.1),i.closePath(),i.fill(),i.stroke();We(i,-s*.55,s*.7,s*1.1,s*.5,3,"#6a4a3a"),i.fillStyle="#9ad8ff";for(let a=-1;a<=1;a++)i.fillRect(a*s*.3-1.5,s*.82,3,3);We(i,-2,s*1.15,4,s*.6,2,"#3a3a4a"),i.fillStyle="rgba(255,255,255,.35)",i.beginPath(),i.ellipse(0,s*.95,1.1,Math.max(1,6*Math.abs(Math.cos(e*26))),0,0,Et),i.fill()}else{i.fillStyle=Qe(i,0,-s*.3,0,s*.5,"#f0f0ff","#7a7a9a"),i.beginPath(),i.ellipse(0,0,s*1.45,s*.5,0,0,Et),i.fill(),i.stroke(),i.fillStyle="rgba(120,230,255,.92)",i.beginPath(),i.ellipse(0,-s*.1,s*.75,s*.7,0,Math.PI,Et),i.fill(),i.stroke(),i.fillStyle=n[0],i.beginPath(),i.arc(0,-s*.35,s*.28,0,Et),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(-s*.08,-s*.45,s*.09,0,Et),i.arc(s*.1,-s*.45,s*.09,0,Et),i.fill(),i.fillStyle="#222",i.beginPath(),i.arc(-s*.07,-s*.44,s*.04,0,Et),i.arc(s*.11,-s*.44,s*.04,0,Et),i.fill();for(let a=0;a<9;a++)i.fillStyle=(Math.floor(e*5)+a)%2?n[1]:"#ffe14a",i.beginPath(),i.arc(-s*1.1+a*s*.275,s*.12+Math.sin(a/8*Math.PI)*-s*.05,1.1,0,Et),i.fill();We(i,-2.5,s*.35,5,s*.5,2,"#3a3a5a")}if(r>0){i.fillStyle="rgba(80,80,80,.35)";for(let a=0;a<r*2;a++)i.beginPath(),i.arc(Math.sin(e*2+a*2)*s*.5+(a-1)*3,-s*.6-(e*10+a*5)%8,1.6,0,Et),i.fill()}t.flash>0&&(i.fillStyle="rgba(255,255,255,.5)",i.beginPath(),i.ellipse(0,0,s*1.3,s*.7,0,0,Et),i.fill()),t.inv>0&&(i.strokeStyle="rgba(160,255,255,.9)",i.lineWidth=1.2,i.beginPath(),i.ellipse(0,0,s*1.5,s*1,0,0,Et),i.stroke()),i.restore()}function Ct(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))r==null||r===!1||(s==="class"?n.className=r:s.startsWith("on")?n.addEventListener(s.slice(2).toLowerCase(),r):s==="style"?n.style.cssText=r:n.setAttribute(s,r===!0?"":r));for(let s of e.flat())s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(String(s)));return n}function fc(i){let t="ar",e=!1;return{setLang:n=>{t=n==="en"?"en":"ar"},setGirl:n=>{e=!!n},getLang:()=>t,t:n=>{let s=`${n}_${e?"f":"m"}`,r=i[s]?s:n;return i[r]?i[r][t==="en"?1:0]:n},num:n=>t==="en"?String(n):String(n).replace(/[0-9]/g,s=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[s])}}function dc(i,t,e,n="#ffd23a"){return`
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
`}var Eg={title:["\u0637\u064A\u0627\u0631 \u0627\u0644\u0633\u062D\u0627\u0628","Sky Ace"],play:["\u0627\u0644\u0639\u0628","PLAY"],stages:["\u0627\u0644\u0645\u0631\u0627\u062D\u0644","STAGES"],hangar:["\u0627\u0644\u0648\u0631\u0634\u0629","HANGAR"],settings:["\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A","SETTINGS"],exit:["\u062E\u0631\u0648\u062C","Exit"],menu:["\u0627\u0644\u0642\u0627\u0626\u0645\u0629","Menu"],back:["\u0631\u062C\u0648\u0639","Back"],resume:["\u0643\u0645\u0651\u0644","Resume"],again:["\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A","Try again"],next:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062C\u0627\u064A\u0629","Next stage"],demo:["\u062A\u062C\u0631\u0628\u0629 \u2014 \u062F\u0648\u0633 \u0639\u0634\u0627\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629","DEMO \u2014 TAP FOR MENU"],paused:["\u0648\u0642\u0641\u0629","Paused"],sound:[" \u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A"," Tap here for sound"],how:["\u0627\u0633\u062D\u0628 \u0625\u0635\u0628\u0639\u0643 \u0644\u062A\u062D\u0631\u064A\u0643 \u0627\u0644\u0637\u064A\u0627\u0631\u0629 \u2014 \u0628\u062A\u0636\u0631\u0628 \u0644\u0648\u062D\u062F\u0647\u0627!","Drag to fly \u2014 it shoots by itself!"],bomb:["\u0642\u0646\u0628\u0644\u0629","FIRE"],win_m:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0648\u0631!","Well done!"],win_f:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0631\u0629!","Well done!"],lose:["\u0627\u0644\u0637\u064A\u0627\u0631\u0629 \u0627\u062A\u0639\u0628\u062A\u060C \u062D\u0627\u0648\u0644 \u062A\u0627\u0646\u064A!","Your plane needs a rest. Try again!"],score:["\u0627\u0644\u0646\u0642\u0627\u0637","Score"],coins:["\u0627\u0644\u0639\u0645\u0644\u0627\u062A","Coins"],best:["\u0623\u0641\u0636\u0644","Best"],warn:["\u062A\u062D\u0630\u064A\u0631! \u0632\u0639\u064A\u0645 \u0642\u0627\u062F\u0645","WARNING! Boss incoming"],phase:["\u0627\u0644\u0632\u0639\u064A\u0645 \u063A\u0636\u0628\u0627\u0646!","The boss is angry!"],sndOn:["\u0627\u0644\u0635\u0648\u062A: \u0634\u063A\u0627\u0644","Sound: on"],sndOff:["\u0627\u0644\u0635\u0648\u062A: \u0645\u0642\u0641\u0648\u0644","Sound: off"],lang:["English","\u0627\u0644\u0639\u0631\u0628\u064A\u0629"],stage:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629","Stage"],locked:["\u0645\u0642\u0641\u0648\u0644\u0629","Locked"],max:["\u0623\u0642\u0635\u0649","MAX"],owned:["\u0639\u0646\u062F\u0643","Owned"],use:["\u0627\u0633\u062A\u062E\u062F\u0645","Use"],up_dmg:["\u0642\u0648\u0629 \u0627\u0644\u0646\u0627\u0631","Fire power"],up_rate:["\u0633\u0631\u0639\u0629 \u0627\u0644\u0646\u0627\u0631","Fire rate"],up_hp:["\u0635\u062D\u0629 \u0627\u0644\u0637\u064A\u0627\u0631\u0629","Health"],up_magnet:["\u0645\u063A\u0646\u0627\u0637\u064A\u0633 \u0627\u0644\u0639\u0645\u0644\u0627\u062A","Coin magnet"],up_bomb:["\u0627\u0644\u0642\u0646\u0628\u0644\u0629 \u0623\u0633\u0631\u0639","Faster bomb"],skin:["\u0627\u0644\u0623\u0644\u0648\u0627\u0646","Skins"],sk_sunny:["\u0634\u0645\u0633","Sunny"],sk_berry:["\u062A\u0648\u062A","Berry"],sk_mint:["\u0646\u0639\u0646\u0627\u0639","Mint"],sk_sky:["\u0633\u0645\u0627\u0621","Sky"],sk_gold:["\u0630\u0647\u0628","Gold"],p_double:["\u0646\u0627\u0631 \u0645\u0632\u062F\u0648\u062C\u0629!","Double shot!"],p_shield:["\u062F\u0631\u0639!","Shield!"],p_magnet:["\u0645\u063A\u0646\u0627\u0637\u064A\u0633!","Magnet!"],p_bomb:["\u0627\u0644\u0642\u0646\u0628\u0644\u0629 \u062C\u0627\u0647\u0632\u0629!","Bomb ready!"],p_x2:["\u0646\u0642\u0627\u0637 \xD7\u0662!","Score X2!"],p_heal:["\u0635\u062D\u0629 +\u0663\u0660","Health +30"],n1:["\u0627\u0644\u0645\u0631\u062C \u0627\u0644\u0623\u0632\u0631\u0642","Blue Meadow"],n2:["\u062C\u0632\u0631 \u0627\u0644\u063A\u064A\u0648\u0645","Cloud Isles"],n3:["\u063A\u0631\u0648\u0628 \u0627\u0644\u0634\u0645\u0633","Sunset Run"],n4:["\u0644\u064A\u0644 \u0627\u0644\u0646\u062C\u0648\u0645","Starry Night"],n5:["\u0639\u0627\u0635\u0641\u0629 \u0648\u0631\u062F\u064A\u0629","Candy Storm"],n6:["\u0642\u0645\u0645 \u0627\u0644\u062B\u0644\u062C","Snowy Peaks"],n7:["\u0628\u062D\u0631 \u0627\u0644\u0630\u0647\u0628","Golden Sea"],n8:["\u0642\u0644\u0639\u0629 \u0627\u0644\u0633\u0645\u0627\u0621","Sky Castle"]},dt=fc(Eg),Xi=(i,t,e)=>i<t?t:i>e?e:i,wg={dmg:"",rate:"\u26A1",hp:"\u2764",magnet:"",bomb:""},pc={double:"\u26A1",shield:"",magnet:"",bomb:"",x2:"X2",heal:"\u2764"},tr={double:"#ffb020",shield:"#4ab8ff",magnet:"#e85a5a",bomb:"#555",x2:"#b84aff",heal:"#ff5a8a"},Tg=[["#e8403a","#fff0e0"],["#a84aff","#ff6ad0"],["#7a8aa8","#c8d4e8"],["#e8803a","#fff0b0"],["#3ab8a8","#a0ffe0"],["#8a9ab8","#e8f4ff"],["#e8b030","#fff4b0"],["#6a4ac8","#ff8ad0"]],uo=class{constructor(t,e,n){this.el=t,this.post=n||(()=>{}),this.save=ji(e.save),dt.setLang(this.save.lang||e.lang),dt.setGirl(e.gender==="girl"),this.girl=e.gender==="girl",this.easy=Number(e.age||5)<=3,this.base=e.base||"./",this.sound=new Zn,this.sound.muted=!!this.save.muted,document.getElementById("sa-style")||document.head.append(Ct("style",{id:"sa-style"},dc("sa","#3a98f0","#1a52b8","#ffe14a")+`
.sa-root{background:#8fd0ff}
.sa-hud2{position:absolute;top:calc(var(--u)*15.5);left:calc(var(--u)*3);right:calc(var(--u)*3);display:flex;gap:calc(var(--u)*1.4);direction:ltr;align-items:center;pointer-events:none}
.sa-chip{background:rgba(10,30,70,.55);border:calc(var(--u)*.35) solid #fff;border-radius:999px;font-weight:900;font-size:calc(var(--u)*3.4);padding:calc(var(--u)*.5) calc(var(--u)*2.2);white-space:nowrap}
.sa-hp{flex:1;height:calc(var(--u)*4.4);border-radius:99px;background:rgba(0,0,0,.45);border:calc(var(--u)*.4) solid #fff;position:relative;overflow:hidden}
.sa-hp b{position:absolute;inset:0 auto 0 0;background:linear-gradient(180deg,#8af07a,#2ab84a);border-radius:99px}
.sa-hp span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:calc(var(--u)*3.2);text-shadow:0 0 3px #000,0 0 3px #000}
.sa-boss{position:absolute;top:calc(var(--u)*24);left:calc(var(--u)*8);right:calc(var(--u)*8);height:calc(var(--u)*2.6);border-radius:99px;background:rgba(0,0,0,.5);border:calc(var(--u)*.35) solid #fff;overflow:hidden;display:none}
.sa-boss b{display:block;height:100%;background:linear-gradient(180deg,#ff7a7a,#d02a2a)}
.sa-bomb{position:absolute;right:calc(var(--u)*4);bottom:max(calc(var(--u)*6),env(safe-area-inset-bottom));width:calc(var(--u)*21);height:calc(var(--u)*21);border-radius:50%;border:none;padding:0;cursor:pointer;pointer-events:auto;background:conic-gradient(#fff calc(var(--p,100)*1%),rgba(20,40,80,.6) 0);box-shadow:0 calc(var(--u)*.8) calc(var(--u)*2) rgba(0,20,40,.5);font-family:inherit;display:flex;align-items:center;justify-content:center}
.sa-bomb i{width:82%;height:82%;border-radius:50%;background:linear-gradient(180deg,#ff8a5a,#d83a1a);display:flex;flex-direction:column;align-items:center;justify-content:center;font-style:normal;font-size:calc(var(--u)*8);color:#fff;line-height:1;filter:saturate(.35) brightness(.8)}
.sa-bomb i small{font-size:calc(var(--u)*3);font-weight:900}
.sa-bomb i::before{content:"";display:block;width:34%;height:34%;border-radius:50%;background:#222;box-shadow:inset -3px -3px 0 #666;margin-bottom:3%}.sa-pill::before,.sa-chip::before{content:"";display:inline-block;width:.85em;height:.85em;border-radius:50%;background:radial-gradient(#ffe88a,#e8a820);border:2px solid #a86a00;box-sizing:border-box;vertical-align:-.1em;margin-inline-end:.35em}
.sa-bomb.ready i{filter:none;animation:sapulse .9s infinite}
@keyframes sapulse{50%{transform:scale(1.08)}}
.sa-flash{position:absolute;inset:0;background:#f33;opacity:0;pointer-events:none;transition:opacity .25s}
.sa-banner{position:absolute;left:0;right:0;top:34%;text-align:center;font-weight:900;font-size:calc(var(--u)*7);color:#fff;-webkit-text-stroke:calc(var(--u)*.8) #a01818;paint-order:stroke fill;opacity:0;pointer-events:none;transition:opacity .3s}
.sa-banner.show{opacity:1}
.sa-hand{position:absolute;left:50%;bottom:22%;font-size:calc(var(--u)*12);transform:translateX(-50%);animation:sahand 1.6s infinite;pointer-events:none}
@keyframes sahand{0%{transform:translate(-50%,0)}50%{transform:translate(-20%,-30%)}100%{transform:translate(-50%,0)}}
.sa-row{display:flex;align-items:center;gap:calc(var(--u)*2);width:100%;background:rgba(255,255,255,.14);border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.2) calc(var(--u)*2);box-sizing:border-box;font-weight:900;font-size:calc(var(--u)*3.6)}
.sa-row .nm{flex:1}.sa-row .pips{letter-spacing:calc(var(--u)*.3);font-size:calc(var(--u)*3)}
.sa-row .sa-btn{width:auto;min-height:calc(var(--u)*8);font-size:calc(var(--u)*3.4);padding:calc(var(--u)*.6) calc(var(--u)*3)}
.sa-sk{display:flex;gap:calc(var(--u)*1.6);flex-wrap:wrap;justify-content:center}
.sa-sk button{font-family:inherit;font-weight:900;font-size:calc(var(--u)*3);color:#fff;border:calc(var(--u)*.5) solid #fff;border-radius:calc(var(--u)*3);padding:calc(var(--u)*.8) calc(var(--u)*2);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.3)}
.sa-sk button.on{outline:calc(var(--u)*.7) solid #ffe14a}
.sa-demo{position:absolute;left:50%;top:calc(var(--u)*3);transform:translateX(-50%);font-weight:900;font-size:calc(var(--u)*3.4);color:#fff;background:rgba(10,30,70,.5);border-radius:99px;padding:calc(var(--u)*.6) calc(var(--u)*3);animation:sapulse 1.4s infinite;white-space:nowrap;pointer-events:none}
.sa-card .sa-lvs{grid-template-columns:repeat(4,1fr)}
`)),this.root=Ct("div",{class:"sa-root",dir:dt.getLang()==="en"?"ltr":"rtl"}),t.append(this.root),this.cv=Ct("canvas"),this.root.append(this.cv),this.g=this.cv.getContext("2d"),this.layer=Ct("div",{class:"sa-layer"}),this.root.append(this.layer),this.sc=lc(11),this.scroll=0,this.clock=0,this.fx=[],this.keys=new Set,this.mode="menu",this.seed=5,this.shake=0,this.tgt={x:50,y:160},this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this._bind(),this._newDemo(),this.last=performance.now(),this._fonts().then(()=>{this.showMenu(),this._loop()})}async _fonts(){try{let t=new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"});await Promise.race([t.load().then(e=>document.fonts.add(e)),new Promise(e=>setTimeout(e,900))])}catch{}}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.cv.width=Math.round(this.cw*this.dpr),this.cv.height=Math.round(this.ch*this.dpr),this.s=Math.min(this.cw/100,this.ch/150),this.H=Xi(this.ch/this.s,150,220),this.ox=(this.cw-100*this.s)/2,this.u=Math.min(this.cw,this.ch)/100,this.root.style.setProperty("--u",`${Math.min(this.u,6.2)}px`)}_newDemo(){this.seed++,this.demo=new Vi({stage:1+this.seed%4,seed:this.seed,H:this.H||200}),this.f=this.demo}_bind(){let t=()=>{this.sound.unlock(),this.sound.ctx&&this.sound.mode&&!this.sound.eng&&this.sound.setMode(this.sound.mode)};for(let n of["pointerdown","pointerup","touchend","click","keydown"])this.root.addEventListener(n,t,{capture:!0,passive:!0});this.cv.addEventListener("pointerdown",n=>{this.mode==="play"&&(this.cv.setPointerCapture(n.pointerId),this.drag={id:n.pointerId,px:n.clientX,py:n.clientY,x0:this.f.p.x,y0:this.f.p.y},this.tgt={x:this.f.p.x,y:this.f.p.y},this.moved=this.moved||0)}),this.cv.addEventListener("pointermove",n=>{let s=this.drag;s&&s.id===n.pointerId&&(this.tgt={x:s.x0+(n.clientX-s.px)/this.s*1.35,y:s.y0+(n.clientY-s.py)/this.s*1.35},this.moved=(this.moved||0)+1)});let e=n=>{this.drag&&this.drag.id===n.pointerId&&(this.drag=null)};this.cv.addEventListener("pointerup",e),this.cv.addEventListener("pointercancel",e),this._onKey=n=>{let s=n.key.toLowerCase();n.type==="keydown"?(this.keys.add(s),(s===" "||s==="b")&&this.mode==="play"&&(this._bomb(),n.preventDefault()),(s==="p"||s==="escape")&&this.mode==="play"&&this.showPause()):this.keys.delete(s)},window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKey),this._onVis=()=>{document.hidden?(this.sound.suspend(),this.mode==="play"&&this.showPause()):this.sound.resume()},document.addEventListener("visibilitychange",this._onVis)}say(t,e=2200){this.hint&&(this.hint.textContent=t,this.hint.classList.add("show"),clearTimeout(this._ht),this._ht=setTimeout(()=>this.hint&&this.hint.classList.remove("show"),e))}_soundPill(){let t=Ct("button",{class:"sa-soundpill",onclick:()=>this.sound.unlock()},dt.t("sound"));this.layer.append(t);let e=()=>{this.root.isConnected&&(t.style.display=!this.sound.ctx||this.sound.on||this.sound.muted?"none":"block",setTimeout(e,600))};e()}_persist(){this.post({type:"save",save:this.save})}_btn(t,e,n=""){return Ct("button",{class:`sa-btn ${n}`,onclick:()=>{this.sound.play("tap"),e()}},t)}_stageName(t){return dt.t(`n${t}`)}_screen(t,...e){this.mode=t,this.layer.replaceChildren(),this.hint=null,this.layer.append(...e),this._soundPill()}_card(t,...e){return Ct("div",{class:"sa-dim"},Ct("div",{class:"sa-card"},t?Ct("div",{class:"sa-title"},t):null,...e))}showMenu(){this.sound.setMode("menu"),(!this.demo||this.demo.state!=="play")&&this._newDemo(),this.f=this.demo,this.preview=!1,this._screen("menu",Ct("div",{class:"sa-demo"},dt.t("demo")),this._card(null,Ct("div",{class:"sa-logo"},dt.t("title")),this._btn(`\u25B6 ${dt.t("play")}`,()=>this.startStage(Math.min(this.save.unlocked,8))),this._btn(dt.t("stages"),()=>this.showStages(),"dark"),this._btn(dt.t("hangar"),()=>this.showHangar(),"dark"),this._btn(dt.t("settings"),()=>this.showSettings(),"dark"),this._btn(dt.t("exit"),()=>this.post({type:"exit"}),"alt")))}showStages(){let t=Ct("div",{class:"sa-lvs"});for(let e=1;e<=8;e++){let n=e<=this.save.unlocked,s=this.save.stars[e],r=Ct("button",{class:`sa-lv ${n?"":"lock"}`,disabled:!n,onclick:()=>{this.sound.play("tap"),this.startStage(e)}},Ct("i",{},n?dt.num(e):""),Ct("span",{},n?"\u2605".repeat(s)+"\u2606".repeat(3-s):dt.t("locked")));t.append(r)}this._screen("menu",this._card(dt.t("stages"),t,this._btn(dt.t("back"),()=>this.showMenu(),"dark")))}showHangar(){this.preview=!0,this.sound.setMode("menu");let t=Ct("div",{style:"display:flex;flex-direction:column;gap:calc(var(--u)*1.2);width:100%"}),e=Ct("div",{class:"sa-pill"},` ${dt.num(this.save.coins)}`);for(let s of Object.keys(Qn)){let r=ir(this.save,s),a=this.save.up[s],o=r===null?Ct("span",{},dt.t("max")):Ct("button",{class:"sa-btn",disabled:this.save.coins<r,style:this.save.coins<r?"opacity:.5":"",onclick:()=>{let l=Io(this.save,s);l&&(this.save=l,this.sound.play("buy"),this._persist(),this.showHangar())}},` ${dt.num(r)}`);t.append(Ct("div",{class:"sa-row"},Ct("span",{},wg[s]),Ct("span",{class:"nm"},dt.t(`up_${s}`)),Ct("span",{class:"pips"},"\u25CF".repeat(a)+"\u25CB".repeat(Qn[s].max-a)),o))}let n=Ct("div",{class:"sa-sk"});for(let s of Ki){let r=this.save.owned.includes(s.id),a=Qs[s.id].body;n.append(Ct("button",{class:this.save.skin===s.id?"on":"",style:`background:linear-gradient(180deg,${a[0]},${a[1]});${!r&&this.save.coins<s.cost?"opacity:.55":""}`,onclick:()=>{if(r){this.save={...this.save,skin:s.id},this._persist(),this.sound.play("tap"),this.showHangar();return}let o=Mo(this.save,s.id);o&&(this.save=o,this.sound.play("buy"),this._persist(),this.showHangar())}},dt.t(`sk_${s.id}`),Ct("small",{},r?this.save.skin===s.id?"\u2713":dt.t("use"):` ${dt.num(s.cost)}`)))}this._screen("hangar",Ct("div",{class:"sa-dim",style:"align-items:flex-end"},Ct("div",{class:"sa-card",style:"max-height:78%"},Ct("div",{class:"sa-title"},dt.t("hangar")),e,t,Ct("div",{class:"sa-small"},dt.t("skin")),n,this._btn(dt.t("back"),()=>{this.preview=!1,this.showMenu()},"dark"))))}showSettings(){let t=this._btn(this.save.muted?dt.t("sndOff"):dt.t("sndOn"),()=>{this.save={...this.save,muted:!this.save.muted},this.sound.setMuted(this.save.muted),this._persist(),this.showSettings()},"dark"),e=this._btn(dt.t("lang"),()=>{let n=dt.getLang()==="en"?"ar":"en";dt.setLang(n),this.save={...this.save,lang:n},this.root.setAttribute("dir",n==="en"?"ltr":"rtl"),this._persist(),this.showSettings()},"dark");this._screen("menu",this._card(dt.t("settings"),t,e,this._btn(dt.t("back"),()=>this.showMenu())))}startStage(t){this.preview=!1,this.stageN=t,this.f=new Vi({stage:t,seed:this.seed+=3,save:this.save,H:this.H,easy:this.easy}),this.tgt={x:50,y:this.f.p.y},this.fx=[],this.moved=0,this.mode="play",this.t0=this.clock,this.bossWarned=!1,this.sound.setMode("play"),this.hpEl=Ct("b",{style:"width:100%"}),this.hpTx=Ct("span",{style:"direction:ltr"},"100%"),this.scEl=Ct("div",{class:"sa-pill"},"0"),this.coinEl=Ct("div",{class:"sa-chip"}," 0"),this.x2El=Ct("div",{class:"sa-chip",style:"display:none;background:#8a2ad0"},"X2"),this.pwEl=Ct("div",{class:"sa-chip",style:"display:none"},""),this.bossEl=Ct("div",{class:"sa-boss"},Ct("b",{style:"width:100%"})),this.bombEl=Ct("button",{class:"sa-bomb","aria-label":dt.t("bomb")},Ct("i",{},"",Ct("small",{},dt.t("bomb")))),this.bombEl.addEventListener("pointerdown",n=>{n.stopPropagation(),this._bomb()}),this.flashEl=Ct("div",{class:"sa-flash"}),this.banner=Ct("div",{class:"sa-banner"}),this.hint=Ct("div",{class:"sa-hint",style:"top:calc(var(--u)*30)"});let e=Ct("button",{class:"sa-round","aria-label":dt.t("paused"),onclick:()=>this.showPause()},"\u275A\u275A");this.layer.replaceChildren(this.flashEl,Ct("div",{class:"sa-top"},e,Ct("div",{class:"sa-hp"},this.hpEl,this.hpTx),this.scEl),Ct("div",{class:"sa-hud2"},this.coinEl,this.x2El,this.pwEl),this.bossEl,this.banner,this.hint,this.bombEl),this.save.tutorial?this.hand=null:(this.hand=Ct("div",{class:"sa-hand"},""),this.layer.append(this.hand),this.say(dt.t("how"),6e3)),this.say(`${dt.t("stage")} ${dt.num(t)} \u2014 ${this._stageName(t)}`,2400),this._soundPill()}_bomb(){this.mode==="play"&&this.f.useBomb()&&this._events([{type:"bomb",x:this.f.p.x,y:this.f.p.y}],!0)}showPause(){this.mode==="play"&&(this.mode="pause",this.sound.setMode(null),this.layer.append(this._card(dt.t("paused"),this._btn(dt.t("resume"),()=>{this.layer.lastChild.remove(),this.mode="play",this.sound.setMode(this.f.boss?"boss":"play")}),this._btn(dt.t("again"),()=>this.startStage(this.stageN),"dark"),this._btn(dt.t("menu"),()=>this.showMenu(),"alt"))),this.layer.lastChild.id="sa-pause")}showResult(t){this.mode="result",this.sound.setMode(null),this.sound.play(t.won?"win":"lose");let e=this.save;this.save=bo({...this.save,tutorial:!0},this.stageN,t),this._persist();let n=Ct("div",{class:"sa-stars"});for(let r=0;r<3;r++)n.append(Ct("span",{class:r<t.stars?"":"off"},"\u2B50"));let s=t.won&&this.stageN<8?this._btn(dt.t("next"),()=>this.startStage(this.stageN+1)):null;this.layer.append(this._card(t.won?dt.t("win"):dt.t("lose"),t.won?n:null,Ct("div",{class:"sa-pill"},`${dt.t("score")}: ${dt.num(t.score)}`),Ct("div",{class:"sa-pill"},` +${dt.num(t.coins)}`),t.won&&t.score>e.best[this.stageN]?Ct("div",{class:"sa-small"},` ${dt.t("best")}!`):null,s,this._btn(dt.t("again"),()=>this.startStage(this.stageN),s?"dark":""),this._btn(dt.t("hangar"),()=>this.showHangar(),"dark"),this._btn(dt.t("menu"),()=>this.showMenu(),"alt")))}_loop(){let t=e=>{if(!this.root.isConnected)return;let n=Math.min(.05,(e-this.last)/1e3);this.last=e,this.clock+=n,this.mode!=="pause"&&(this.scroll+=n*(this.mode==="play"?34:22)),this.mode==="play"?this._update(n):this.mode!=="pause"&&this.mode!=="result"&&!this.preview&&this._updateDemo(n),this._fxStep(this.mode==="pause"?0:n),this._draw(),this.raf=requestAnimationFrame(t)};this.raf=requestAnimationFrame(t)}_updateDemo(t){let e=this.demo;if(!e)return;if(e.state!=="play"&&e.state!=="clearing"){this._newDemo();return}e.setH(this.H);let n=e.step(t,Eo(e));for(let s of n)this._fxEvent(s)}_update(t){let e=this.f;e.setH(this.H);let n=this.keys,s=110*t;if(n.size){let a=0,o=0;(n.has("arrowleft")||n.has("a"))&&(a-=1),(n.has("arrowright")||n.has("d"))&&(a+=1),(n.has("arrowup")||n.has("w"))&&(o-=1),(n.has("arrowdown")||n.has("s"))&&(o+=1),(a||o)&&(this.tgt={x:Xi(e.p.x+a*30,6,94),y:Xi(e.p.y+o*30,e.H*.38,e.H-12)},this.moved=(this.moved||0)+1)}let r=e.step(t,{tx:this.tgt.x,ty:this.tgt.y});this._events(r),this._hud(),this.hand&&this.moved>8&&(this.hand.remove(),this.hand=null,this.save={...this.save,tutorial:!0},this._persist())}_events(t,e){for(let n of t)switch(this._fxEvent(n),n.type){case"shot":this.sound.play("shot");break;case"warn":this.sound.play("warn");break;case"fire":this.sound.play("efire");break;case"hit":this.sound.play("hit"),this.shake=.35,this.flashEl.style.opacity="0.35",setTimeout(()=>{this.flashEl.style.opacity="0"},120);break;case"shield":this.sound.play("shield");break;case"kill":this.sound.play("pop");break;case"coin":this.sound.play("coin");break;case"power":this.sound.play("power"),this.say(dt.t(`p_${n.kind}`),1400);break;case"bomb":this.sound.play("bomb"),this.flashEl.style.background="#fff",this.flashEl.style.opacity="0.8",setTimeout(()=>{this.flashEl.style.opacity="0",setTimeout(()=>{this.flashEl.style.background="#f33"},300)},90),this.shake=.5;break;case"bossHit":this.sound.play("bosshit");break;case"boss":this.sound.play("boss"),this.sound.setMode("boss"),this._banner(dt.t("warn"),2600);break;case"bossPhase":this.sound.play("phase"),this._banner(dt.t("phase"),1800);break;case"bossDown":this.sound.play("bomb"),this.shake=.6;break;case"down":this.sound.play("hit");break;case"stageClear":case"lose":this.showResult(n);break;default:break}}_banner(t,e){this.banner.textContent=t,this.banner.classList.add("show"),setTimeout(()=>this.banner.classList.remove("show"),e)}_hud(){let t=this.f,e=t.p,n=Math.max(0,Math.round(e.hp/e.maxHp*100));n!==this._pct&&(this._pct=n,this.hpEl.style.width=`${n}%`,this.hpEl.style.background=n>55?"linear-gradient(180deg,#8af07a,#2ab84a)":n>28?"linear-gradient(180deg,#ffe05a,#e0a010)":"linear-gradient(180deg,#ff8a7a,#d02a2a)",this.hpTx.textContent=`${dt.num(n)}%`),t.score!==this._sc&&(this._sc=t.score,this.scEl.textContent=`\u2B50 ${dt.num(t.score)}`),t.coinsGot!==this._co&&(this._co=t.coinsGot,this.coinEl.textContent=` ${dt.num(t.coinsGot)}`);let s=e.x2>0;this.x2El.style.display=s?"":"none",s&&(this.x2El.textContent=`X2 ${dt.num(Math.ceil(e.x2))}`);let r=[["double",e.double],["shield",e.shield],["magnet",e.magnet]].filter(h=>h[1]>0).map(h=>`${pc[h[0]]} ${dt.num(Math.ceil(h[1]))}`).join("  ");this.pwEl.style.display=r?"":"none",r!==this._pw&&(this._pw=r,this.pwEl.textContent=r);let a=this.f.st.bombCd,o=e.bombCd<=0,l=o?100:Math.round((1-e.bombCd/a)*100);this.bombEl.style.setProperty("--p",l),this.bombEl.classList.toggle("ready",o);let c=t.boss;c&&c.hp>0?(this.bossEl.style.display="block",this.bossEl.firstChild.style.width=`${c.hp/c.maxHp*100}%`):this.bossEl.style.display="none"}_fxEvent(t){let e=this.fx;if(e.length>260)return;let n=(s,r,a,o,l=30,c=.7)=>{for(let h=0;h<a;h++){let u=Math.random()*6.28,f=(.3+Math.random())*l;e.push({k:"spark",x:s,y:r,vx:Math.cos(u)*f,vy:Math.sin(u)*f,t:0,life:c*(.6+Math.random()*.6),c:o[h%o.length],r:1+Math.random()*1.6})}};switch(t.type){case"kill":e.push({k:"puff",x:t.x,y:t.y,t:0,life:.5,r:t.kind==="bomber"?12:7}),n(t.x,t.y,12,["#ffe14a","#fff","#ff9a3a","#7ae0ff"],38),e.push({k:"text",x:t.x,y:t.y-3,t:0,life:.8,text:`+${t.score}`,c:"#fff"}),t.chute&&e.push({k:"chute",x:t.x,y:t.y,t:0,life:3.2,ph:t.x});break;case"hit":e.push({k:"text",x:t.x,y:t.y-6,t:0,life:.8,text:`-${t.dmg}`,c:"#ff7a7a"}),n(t.x,t.y,8,["#ff7a7a","#fff"],28,.5);break;case"shield":e.push({k:"ring",x:t.x,y:t.y,t:0,life:.4,r:14,c:"#7ad0ff"});break;case"coin":n(t.x,t.y,3,["#ffe14a"],16,.3);break;case"power":e.push({k:"ring",x:t.x,y:t.y,t:0,life:.5,r:18,c:tr[t.kind]}),e.push({k:"text",x:t.x,y:t.y-10,t:0,life:1.1,text:dt.t(`p_${t.kind}`),c:"#fff",big:1}),n(t.x,t.y,14,["#fff",tr[t.kind]],34);break;case"bomb":e.push({k:"ring",x:t.x,y:t.y,t:0,life:.8,r:130,c:"#fff"},{k:"ring",x:t.x,y:t.y,t:0,life:.6,r:90,c:"#ffd23a"});break;case"bossHit":Math.random()<.4&&n(t.x+(Math.random()-.5)*20,t.y+8,2,["#fff","#ffe14a"],24,.3);break;case"bossDown":for(let s=0;s<6;s++)e.push({k:"puff",x:t.x+(Math.random()-.5)*30,y:t.y+(Math.random()-.5)*14,t:-s*.15,life:.7,r:12});n(t.x,t.y,50,["#ffe14a","#fff","#ff9a3a","#7ae0ff","#ff7ad0"],60,1.2);break;case"down":e.push({k:"puff",x:t.x,y:t.y,t:0,life:.6,r:9}),n(t.x,t.y,16,["#ffe14a","#fff"],36),e.push({k:"chute",x:t.x,y:t.y,t:0,life:3,ph:1});break;default:break}}_fxStep(t){for(let e of this.fx)e.t+=t,e.k==="spark"&&(e.x+=e.vx*t,e.y+=e.vy*t,e.vy+=40*t);this.fx=this.fx.filter(e=>e.t<e.life),this.shake=Math.max(0,this.shake-t)}_draw(){let t=this.g,e=this.s,n=this.dpr,s=this.f;t.setTransform(n*e,0,0,n*e,n*this.ox,0);let r=-this.ox/e,a=100+this.ox/e,o=this.mode==="menu"||this.mode==="hangar"?this.demo?this.demo.stage-1:0:s?s.stage-1:0;cc(t,this.sc,o,this.scroll,r,a,this.ch/e);let l=this.shake>0?this.shake*2.5:0;l&&t.translate((Math.random()-.5)*l,(Math.random()-.5)*l);let c=Qs[this.save.skin]||Qs.sunny;if(this.preview){Zs(t,{x:50,y:this.H*.2,s:3.2,...c,t:this.clock,tilt:Math.sin(this.clock*1.4)*.12,girl:this.girl}),this._fxDraw(t);return}if(!s)return;let h=this.clock,u=s===this.demo&&this.mode!=="play";for(let m of s.caps)t.fillStyle=tr[m.kind],t.globalAlpha=.3,t.beginPath(),t.arc(m.x,m.y,8+Math.sin(h*6)*.8,0,6.3),t.fill(),t.globalAlpha=1,t.fillStyle=tr[m.kind],t.strokeStyle="#fff",t.lineWidth=.8,t.beginPath(),t.arc(m.x,m.y,5.2,0,6.3),t.fill(),t.stroke(),t.fillStyle="#fff",t.font=`900 ${m.kind==="x2"?4.4:5}px Tajawal, system-ui`,t.textAlign="center",t.textBaseline="middle",t.fillText(pc[m.kind],m.x,m.y+.3);for(let m of s.coins){let p=Math.abs(Math.cos(h*6+m.x));t.fillStyle="#ffcf2a",t.strokeStyle="#a86a00",t.lineWidth=.5,t.beginPath(),t.ellipse(m.x,m.y,2.8*Math.max(.25,p),2.8,0,0,6.3),t.fill(),t.stroke(),t.fillStyle="#fff2a0",t.beginPath(),t.ellipse(m.x,m.y,1.4*Math.max(.25,p),1.4,0,0,6.3),t.fill()}let f=s.boss;if(f&&f.hp>0&&f.charge>0&&f.pending==="curtain")for(let m=4;m<=96;m+=8){let p=Math.abs(m-f.gap)<=15;t.fillStyle=p?"rgba(80,255,120,.22)":"rgba(255,60,60,.16)",t.fillRect(m-4,f.y,8,s.H)}let g=(m,p,d)=>{let b=m.lock,M=b?b.x:s.p.x,v=b?b.y:s.p.y;t.strokeStyle=b?"rgba(255,60,60,.8)":"rgba(255,255,255,.4)",t.lineWidth=b?.9:.5,t.setLineDash([2,2.4]),t.beginPath(),t.moveTo(p,d),t.lineTo(p+(M-p)*1.4,d+(v-d)*1.4),t.stroke(),t.setLineDash([])};for(let m of s.enemies)if(!(m.hp<=0)){if(m.charge>0){g(m,m.x,m.y+m.r);let p=1-m.charge/.67;t.fillStyle=`rgba(255,70,70,${.25+p*.5})`,t.beginPath(),t.arc(m.x,m.y+m.r,3+p*5,0,6.3),t.fill(),t.fillStyle="#ffdc3a",t.strokeStyle="#a01818",t.lineWidth=.5,t.beginPath(),t.moveTo(m.x,m.y-m.r-9),t.lineTo(m.x+3.4,m.y-m.r-3),t.lineTo(m.x-3.4,m.y-m.r-3),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#a01818",t.font="900 3px Tajawal, system-ui",t.fillText("!",m.x,m.y-m.r-5)}if(m.type==="drone")hc(t,m.x,m.y,1,h+m.id,m.charge>0,m.flash);else{let p=m.type==="black"?{body:["#6a6a78","#2a2a34"],wing:["#5a5a68","#22222c"],acc:"#ffcf3a",stripe:"#ffcf3a"}:{body:["#ff7a6a","#c82a2a"],wing:["#ff6a5a","#a81a1a"],acc:"#fff",stripe:"#fff"};Zs(t,{x:m.x,y:m.y,s:m.type==="bomber"?2.1:1.15,rot:Math.PI,tilt:Xi(-m.vx/120,-.3,.3),enemy:!0,t:h+m.id,twin:m.type==="bomber",bigWing:m.type==="bomber",...m.type==="bomber"?{body:["#9ab07a","#5a7a4a"],wing:["#8aa070","#4a6a3a"],acc:"#ffcf3a",stripe:"#e84a3a"}:p}),m.flash>0&&(t.fillStyle="rgba(255,255,255,.6)",t.beginPath(),t.ellipse(m.x,m.y,m.r*.9,m.r,0,0,6.3),t.fill())}}if(f&&f.hp>0){if(f.charge>0){g(f,f.x,f.y+f.r);let m=1-f.charge/.67;t.fillStyle=`rgba(255,70,70,${.25+Math.min(1,m)*.5})`,t.beginPath(),t.arc(f.x,f.y+f.r*.9,4+Math.min(1,m)*7,0,6.3),t.fill(),t.fillStyle="#ffdc3a",t.strokeStyle="#a01818",t.lineWidth=.6,t.beginPath(),t.moveTo(f.x,f.y-f.r-14),t.lineTo(f.x+5,f.y-f.r-5),t.lineTo(f.x-5,f.y-f.r-5),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#a01818",t.font="900 4.4px Tajawal, system-ui",t.fillText("!",f.x,f.y-f.r-8)}uc(t,f,h,Tg[(s.stage-1)%8])}for(let m of s.pbul)t.save(),t.shadowColor="#ffe27a",t.shadowBlur=7,t.fillStyle="rgba(255,240,140,.55)",t.fillRect(m.x-2,m.y-5,4,10),t.fillStyle="#fff",t.beginPath(),t.roundRect(m.x-1.2,m.y-4,2.4,8,1.2),t.fill(),t.restore();for(let m of s.ebul){let p=1+Math.sin(h*14+m.x)*.1;t.fillStyle="rgba(255,70,120,.35)",t.beginPath(),t.arc(m.x,m.y,m.r*1.7*p,0,6.3),t.fill(),t.fillStyle="#ff4a7a",t.strokeStyle="#fff",t.lineWidth=.45,t.beginPath(),t.arc(m.x,m.y,m.r*p,0,6.3),t.fill(),t.stroke(),t.fillStyle="#fff",t.beginPath(),t.arc(m.x-.4,m.y-.4,m.r*.35,0,6.3),t.fill()}let A=s.p;if(s.state!=="losing"&&s.state!=="lose"){let m=A.inv>0&&A.inv<50&&Math.floor(h*14)%2===0;t.save(),t.shadowColor="rgba(255,230,120,.95)",t.shadowBlur=9;for(let p=1;p<=5;p++)t.globalAlpha=.16*(6-p)/5*(m?.4:1),t.fillStyle="#ffd86a",t.beginPath(),t.ellipse(A.x,A.y+8+p*3.2,2.6-p*.3,3.4,0,0,6.3),t.fill();t.globalAlpha=1,Zs(t,{x:A.x,y:A.y,s:1.5,...c,t:h,tilt:Xi(A.vx/140,-1,1)*.28,alpha:m?.4:1,girl:this.girl}),t.restore(),A.shield>0&&(t.strokeStyle=`rgba(120,210,255,${.6+Math.sin(h*8)*.2})`,t.fillStyle="rgba(120,210,255,.18)",t.lineWidth=1,t.beginPath(),t.arc(A.x,A.y,13,0,6.3),t.fill(),t.stroke()),A.x2>0&&(t.fillStyle="#d88aff",t.font="900 4px Tajawal, system-ui",t.textAlign="center",t.fillText("X2",A.x,A.y+14))}this._fxDraw(t)}_fxDraw(t){t.textAlign="center",t.textBaseline="middle";for(let e of this.fx){if(e.t<0)continue;let n=e.t/e.life;if(e.k==="spark")t.globalAlpha=1-n,t.fillStyle=e.c,oc(t,e.x,e.y,e.r*(1.4-n*.6));else if(e.k==="puff")t.globalAlpha=(1-n)*.8,t.fillStyle="#fff",t.beginPath(),t.arc(e.x,e.y,e.r*(.5+n),0,6.3),t.fill(),t.globalAlpha=(1-n)*.6,t.fillStyle="#ffd23a",t.beginPath(),t.arc(e.x,e.y,e.r*(.3+n*.6),0,6.3),t.fill();else if(e.k==="ring")t.globalAlpha=1-n,t.strokeStyle=e.c,t.lineWidth=2*(1-n)+.5,t.beginPath(),t.arc(e.x,e.y,e.r*(.15+n*.85),0,6.3),t.stroke();else if(e.k==="text"){t.globalAlpha=1-n*n,t.font=`900 ${e.big?5.2:3.6}px Tajawal, system-ui`,t.lineWidth=.9,t.strokeStyle="rgba(30,20,60,.9)",t.fillStyle=e.c;let s=e.y-n*10;t.strokeText(e.text,e.x,s),t.fillText(e.text,e.x,s)}else if(e.k==="chute"){let s=e.y+e.t*14,r=e.x+Math.sin(e.t*2+e.ph)*5;t.globalAlpha=n>.8?(1-n)*5:1,t.fillStyle="#ff7aa8",t.beginPath(),t.arc(r,s-6,4.5,Math.PI,0),t.fill(),t.strokeStyle="#fff",t.lineWidth=.3,t.beginPath(),t.moveTo(r-4.5,s-6),t.lineTo(r,s),t.moveTo(r+4.5,s-6),t.lineTo(r,s),t.stroke(),t.fillStyle="#ffd2a8",t.beginPath(),t.arc(r,s+.8,1.2,0,6.3),t.fill(),t.fillStyle="#4a8ae8",t.fillRect(r-.9,s+2,1.8,2)}}t.globalAlpha=1}pause(){this.sound.suspend(),this.mode==="play"&&this.showPause()}dispose(){cancelAnimationFrame(this.raf),this.sound.dispose(),this.ro&&this.ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKey),this.root.remove()}},fo={start(i,t,e){let n=new uo(i,t||{},e);return fo.last=n,{dispose:()=>n.dispose(),pause:()=>n.pause()}}};window.SkyAce=fo;var Kg=fo;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
