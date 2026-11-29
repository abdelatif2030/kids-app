(()=>{var ce=.016666666666666666,on={w:.5,h:1.3,cy:.65},On={v0:11.2,g:38,holdG:.4,cutG:1.8,holdMax:.27,coyote:.09,buffer:.12},Mr={y:3,r:1.2},rl=2,uh=2,Oi=40,dh=12.5,fh=6,ln=7,ds=[{id:"ghost",price:0},{id:"pumpkin",price:25},{id:"witch",price:40},{id:"robot",price:60},{id:"cat",price:80},{id:"mummy",price:100},{id:"dino",price:130},{id:"bat",price:160}];function fs(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}var ph=[{len:300,speed:6,boss:4,hedges:[],gap:[6,9],combo:0,mix:{friendly:6,grumpy:1,pit:3,sprinkler:2,rest:1}},{len:380,speed:6.3,boss:5,hedges:[.62],gap:[6,9],combo:.15,mix:{friendly:6,grumpy:2,pit:3,sprinkler:3,dog:2,rest:1}},{len:450,speed:6.6,boss:6,hedges:[.42,.75],gap:[5.5,8.5],combo:.25,mix:{friendly:6,grumpy:3,pit:3,sprinkler:3,dog:2,jack:2,rest:1}},{len:520,speed:6.9,boss:7,hedges:[.35,.62,.85],gap:[5.5,8],combo:.3,mix:{friendly:6,grumpy:3,pit:3,sprinkler:3,dog:2,jack:3,rest:1}},{len:600,speed:7.2,boss:8,hedges:[.3,.55,.8],gap:[5,8],combo:.35,mix:{friendly:6,grumpy:4,pit:3,sprinkler:3,dog:3,jack:3,rest:1}},{len:680,speed:7.5,boss:9,hedges:[.25,.5,.72,.88],gap:[5,7.5],combo:.4,mix:{friendly:6,grumpy:4,pit:3,sprinkler:4,dog:3,jack:3,rest:1}},{len:760,speed:7.8,boss:10,hedges:[.2,.42,.62,.8,.9],gap:[5,7],combo:.45,mix:{friendly:6,grumpy:5,pit:3,sprinkler:4,dog:3,jack:4,rest:1}}],al=n=>n>0&&n<=3;function Sr(n,t){let e=(t+n.phase)%2.6;return e<1.3?"off":e<1.8?"warn":"on"}function ol(n,t){switch(n.type){case"pit":return{x0:n.x,x1:n.x+n.w,top:.45};case"sprinkler":return Sr(n,t)==="on"?{x0:n.x-1,x1:n.x+1,top:1.6}:{x0:n.x-.25,x1:n.x+.25,top:.7};case"dog":return{x0:n.x,x1:n.x+n.w,top:.7};default:return{x0:n.x,x1:n.x+n.w,top:.7}}}function Er(n,t=!1){n=Math.max(1,Math.min(ln,n|0));let e=ph[n-1],i=fs(n*7919+13),s={n,len:e.len,speed:e.speed*(t?.88:1),boss:e.boss,theme:n-1,porches:[],hazards:[],hedges:[],candies:[],floats:[],potential:rl,par:{two:0,three:0}},r=0,a=(A,b)=>A+Math.floor(i()*(b-A+1)),o=(A,b)=>A+i()*(b-A),l=(A,b)=>s.candies.push({x:+A.toFixed(2),y:+b.toFixed(2),got:!1}),c=(A,b,_,w)=>{for(let T=0;T<w;T++){let I=w===1?.5:T/(w-1);l(A+(b-A)*I,.5+_*Math.sin(Math.PI*I))}},h=(A,b,_,w)=>{for(let T=0;T<w;T++)l(A+(b-A)*T/Math.max(1,w-1),_)},u=A=>{s.hazards.push({id:r++,hit:!1,passed:!1,on:!1,gone:0,v:0,phase:0,loss:1,...A})},d=Object.entries(e.mix),p=d.reduce((A,[,b])=>A+b,0),x=()=>{let A=i()*p;for(let[b,_]of d)if(A-=_,A<=0)return b;return"rest"},g=e.hedges.map(A=>Math.round(e.len*A)),m=e.len-26,f=22,M="",S=0;for(;f<m;){if(g.length&&f+6>=g[0]){let _=Math.max(f+6,g[0]),w=Math.max(3,Math.min(22,Math.round(s.potential*.5)));s.hedges.push({id:r++,x:_,need:w,push:0,broken:!1}),h(_-6,_-2,.5,4),g.shift(),f=_+5+o(e.gap[0],e.gap[1]),M="hedge";continue}let A=x();A===M&&A!=="friendly"&&A!=="rest"&&(A="friendly"),A==="friendly"&&M==="friendly"&&i()<.4&&(A="rest");let b=f+5;if(A==="friendly"){let _=a(3,5),w=b;i()<e.combo&&(u({type:"pit",x:b-6.5,w:1.2}),c(b-7.2,b-5.3,.9,3)),s.porches.push({id:r++,x:w,kind:"friendly",kids:_,style:S++%4,rung:!1}),s.potential+=_,c(w-3,w+2.5,2.1,6),f=w+4+o(e.gap[0],e.gap[1])}else if(A==="grumpy")s.porches.push({id:r++,x:b,kind:"grumpy",kids:0,style:S++%4,rung:!1}),c(b-1.8,b+1.8,1.9,5),f=b+4+o(e.gap[0],e.gap[1]);else if(A==="pit"){let _=n>=2&&i()<.5,w=_?2.6:1.2;u({type:"pit",x:b,w}),c(b-.6,b+w+.6,_?1.7:1,_?5:3),f=b+w+3+o(e.gap[0],e.gap[1])}else if(A==="sprinkler")u({type:"sprinkler",x:b,w:.5,phase:o(0,2.6)}),c(b-1.4,b+1.4,1.7,5),f=b+3.5+o(e.gap[0],e.gap[1]);else if(A==="dog"){let _=f+14;u({type:"dog",x:_,w:1,v:3+.2*n,loss:2}),h(_-4,_-1,.5,4),f=_+1+o(e.gap[0],e.gap[1])}else if(A==="jack"){let _=f+14;u({type:"jack",x:_,w:1.1,v:4+.2*n,loss:2}),h(_-4,_-1,.5,4),f=_+1+o(e.gap[0],e.gap[1])}else{if(h(b-2,b+4,.5,6),i()<.55){let _=a(4,6);s.floats.push({id:r++,x:+(b+1.5).toFixed(2),y:3.2,kids:_,got:!1}),c(b-1.2,b+1.5,2.6,4)}f=b+6+o(e.gap[0]*.5,e.gap[1]*.5)}M=A}return s.par.two=Math.ceil(s.potential*.45),s.par.three=Math.ceil(s.potential*.75),s}function zi(n,t){let e=Math.floor(n/3),i=n%3,s=Math.max(1,Math.ceil(t/3)),r=Math.min(.75,3.6/Math.max(1,s-1));return{dx:1+e*r+(i===1?.3:i===2?.15:0),lane:i}}function ps(n){let t=n&&typeof n=="object"?n:{},e=(o,l,c,h)=>(o=Math.floor(Number(o)),Number.isFinite(o)?Math.max(l,Math.min(c,o)):h),i=ds.map(o=>o.id),s=Array.isArray(t.owned)?t.owned.filter((o,l,c)=>i.includes(o)&&c.indexOf(o)===l):[];s.includes("ghost")||s.unshift("ghost");let r={},a=t.stars&&typeof t.stars=="object"?t.stars:{};for(let o=1;o<=ln;o++){let l=e(a[o],0,3,0);l&&(r[o]=l)}return{unlocked:e(t.unlocked,1,ln,1),stars:r,candy:e(t.candy,0,1e7,0),owned:s,equipped:s.includes(t.equipped)?t.equipped:"ghost",muted:!!t.muted,plays:e(t.plays,0,1e7,0)}}function ll(n,t,e){let i=ps(n);return i.unlocked=Math.max(i.unlocked,Math.min(ln,t+1)),i.stars[t]=Math.max(i.stars[t]||0,e.stars),i.candy+=e.earned,i.plays+=1,i}function cl(n,t){let e=ps(n),i=ds.find(s=>s.id===t);return!i||e.owned.includes(t)||e.candy<i.price?null:(e.candy-=i.price,e.owned.push(t),e.equipped=t,e)}var br=480,ki=class n{constructor({level:t=1,easy:e=!1,seed:i=1,data:s=null,startKids:r=rl}={}){this.easy=!!e,this.L=structuredClone(s||Er(t,e)),this.level=this.L.n,this.rs=i*2654435761+this.level*97>>>0||1,this.t=0,this.tick=0,this.acc=0,this.state="run",this.hero={x:0,y:0,vy:0,ground:!0,hold:0,jumping:!1,coyote:0,buf:0,prev:!1,invuln:0,stumble:0},this.kids=[],this.serial=0;for(let a=0;a<r;a++)this.kids.push({c:this.serial++,born:-9,from:0});this.candy=0,this.strays=[],this.returning=[],this.blocked=null,this.pushT=0,this.boss=null,this.stats={rings:0,scares:0,hits:0,recollected:0,hedges:0,dodged:0,floats:0,perfect:0},this.trail=new Float32Array(br),this.result=null}get speed(){return this.L.speed}get arenaX(){return this.L.len-fh}progress(){return Math.min(1,this.hero.x/this.arenaX)}rand(){let t=this.rs;return t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,this.rs=t,t/4294967296}clone(){let t=Object.create(n.prototype);return Object.assign(t,structuredClone({...this})),t}kidY(t,e=this.kids.length){let i=Math.round(zi(t,e).dx/this.speed/ce);return i>this.tick?0:this.trail[(this.tick-i)%br]}step(t,e={}){let i=[];for(this.acc+=Math.min(t,.1);this.acc>=ce-1e-9;)this.acc-=ce,this.state!=="won"?this._tick(!!e.held,i):this.t+=ce;return i}_lose(t,e,i,s){let r=Math.min(this.kids.length,this.easy?Math.min(t,1):t),a=this.kids.splice(this.kids.length-r,r);return{lost:r,gone:a}}_tick(t,e){let i=this.hero,s=this.L;this.t+=ce,this.tick++,t&&!i.prev&&(i.buf=On.buffer),i.prev=t,i.buf=Math.max(0,i.buf-ce),i.coyote=i.ground?On.coyote:Math.max(0,i.coyote-ce),i.buf>0&&(i.ground||i.coyote>0)&&(i.vy=On.v0,i.ground=!1,i.jumping=!0,i.hold=0,i.coyote=0,i.buf=0,e.push({type:"jump"}));let r=On.g;if(i.vy>0&&i.jumping&&(t?i.hold<On.holdMax&&(r*=On.holdG,i.hold+=ce):r*=On.cutG),i.vy-=r*ce,i.y+=i.vy*ce,i.y<=0&&i.vy<=0&&(!i.ground&&i.vy<-3&&e.push({type:"land"}),i.y=0,i.vy=0,i.ground=!0,i.jumping=!1),i.invuln=Math.max(0,i.invuln-ce),i.stumble=Math.max(0,i.stumble-ce),this.state==="run"){let a=this.speed*(i.stumble>0?.55:1);this.blocked=null;for(let o of s.hedges)if(!o.broken&&i.x+on.w/2+a*ce>=o.x){this.kids.length>=o.need?(o.broken=!0,this.stats.hedges++,e.push({type:"hedgeBreak",x:o.x,need:o.need})):(this.blocked=o,a=0,i.x=Math.min(i.x,o.x-on.w/2-.1),o.push+=ce*Math.max(.17,this.kids.length/o.need*.45),this.pushT-=ce,this.pushT<=0&&(this.pushT=.5,e.push({type:"hedgePush",x:o.x,need:o.need})),o.push>=1&&(o.broken=!0,this.stats.hedges++,e.push({type:"hedgeBreak",x:o.x,need:o.need,slow:!0})));break}i.x+=a*ce,i.x>=this.arenaX&&(i.x=this.arenaX,this.state="boss",this._initBoss(e))}this.trail[this.tick%br]=i.y;for(let a of s.hazards)(a.type==="dog"||a.type==="jack")&&!a.passed&&(!a.on&&a.x-i.x<dh&&(a.on=!0,e.push({type:"wake",kind:a.type,x:a.x})),a.on&&(a.x-=a.v*ce)),!a.passed&&a.x+a.w<i.x-.8&&(a.passed=!0,(a.type==="dog"||a.type==="jack")&&(a.removed=!0),a.hit||this.stats.dodged++);if(s.hazards.some(a=>a.removed)&&(s.hazards=s.hazards.filter(a=>!a.removed)),this.state==="run"&&i.invuln<=0)for(let a of s.hazards){if(a.hit||Math.abs(a.x-i.x)>6)continue;let o=ol(a,this.t);if(i.x+on.w/2>o.x0&&i.x-on.w/2<o.x1&&i.y<o.top){this._hit(a,e);break}}for(let a of s.porches){if(a.rung||Math.abs(a.x-i.x)>2.5)continue;let o=a.x-i.x,l=Mr.y-(i.y+on.cy);if(a.kind==="friendly"){let c=o*o+l*l<Mr.r*Mr.r;if(c||Math.abs(o)<.6&&i.y<1.4){a.rung=!0,this.stats.rings++;let h=Math.min(a.kids+(c?uh:0),Oi-this.kids.length);for(let u=0;u<h;u++)this.kids.push({c:this.serial++,born:this.t,from:a.x});e.push({type:"ring",kind:"friendly",n:h,x:a.x,id:a.id,high:c})}}else if(Math.abs(o)<.6&&i.y<.6){a.rung=!0,this.stats.scares++;let{lost:c}=this._lose(3);e.push({type:"ring",kind:"grumpy",lost:c,x:a.x,id:a.id})}else o<-.9&&(a.rung=!0,this.stats.dodged++,e.push({type:"skip",x:a.x,id:a.id}))}for(let a of s.floats||[]){if(a.got||Math.abs(a.x-i.x)>2)continue;let o=a.x-i.x,l=a.y-(i.y+on.cy);if(o*o+l*l<1.3*1.3){a.got=!0,this.stats.floats++;let c=Math.min(a.kids,Oi-this.kids.length);for(let h=0;h<c;h++)this.kids.push({c:this.serial++,born:this.t,from:a.x});e.push({type:"float",n:c,x:a.x,y:a.y})}}for(let a of s.hazards)a.type!=="pit"||a.perfect||a.w<1||i.x>=a.x+a.w/2&&i.x<a.x+a.w/2+.3&&(a.perfect=!0,i.y>1.1&&!a.hit&&(this.candy+=5,this.stats.perfect++,e.push({type:"perfect",x:a.x+a.w/2,y:i.y})));for(let a of s.candies){if(a.got||Math.abs(a.x-i.x)>1.2)continue;let o=a.x-i.x,l=a.y-(i.y+on.cy);o*o+l*l<.8&&(a.got=!0,this.candy++,e.push({type:"candy",x:a.x,y:a.y}))}for(let a of this.strays)!a.done&&Math.abs(a.x-i.x)<.8&&i.y<1&&this.kids.length<Oi?(a.done=!0,this.kids.push({c:a.c,born:this.t,from:a.x}),this.stats.recollected++,e.push({type:"recollect",x:a.x})):!a.done&&a.x<i.x-4&&(a.done=!0,e.push({type:"strayGone",x:a.x}));this.strays=this.strays.filter(a=>!a.done);for(let a of this.returning)a.t-=ce,a.t<=0&&this.kids.length<Oi&&(this.kids.push({c:a.c,born:this.t,from:i.x-4}),a.done=!0,e.push({type:"return"}));this.returning=this.returning.filter(a=>!a.done),this.state==="boss"&&this._bossTick(e)}_hit(t,e){let i=this.hero;t.hit=!0,this.stats.hits++;let{lost:s,gone:r}=this._lose(t.loss);r.slice(0,4).forEach((a,o)=>{let l=i.x+3.6+o*2;for(let c=0;c<8&&this.L.hazards.some(u=>u.type==="pit"&&l>u.x-.9&&l<u.x+u.w+.9);c++)l+=.8;this.strays.push({x:l,c:a.c,done:!1})}),i.invuln=this.easy?1.9:1.4,i.stumble=.35,i.vy=5.5,i.ground=!1,i.jumping=!1,e.push({type:"hit",kind:t.type,lost:s,x:t.x})}_bossScale(){return Math.max(.8,1-.04*(this.level-1))*(this.easy?1.2:1)}_initBoss(t){this.boss={x:this.L.len+2.2,hp:this.L.boss,hpMax:this.L.boss,t:0,cool:2,dizzy:0,attack:null,last:"",phase:1,deflate:0,defeated:!1},t.push({type:"bossStart"})}_bossTick(t){let e=this.boss,i=this.hero;if(e.t+=ce,e.defeated){e.deflate+=ce,e.deflate>1.8&&this._win(t);return}e.dizzy=Math.max(0,e.dizzy-ce);let s=e.hp/e.hpMax,r=s>.66?1:s>.34?2:3;r!==e.phase&&(e.phase=r,t.push({type:"bossPhase",phase:r}));let a=e.attack;if(!a){if(e.cool-=ce,e.cool<=0&&e.dizzy<=0){let l=r===1?["roll"]:r===2?["roll","stomp"]:["roll","stomp","swat"],c=l[Math.floor(this.rand()*l.length)];c===e.last&&l.length>1&&this.rand()<.6&&(c=l[(l.indexOf(c)+1)%l.length]);let h=this._bossScale(),u={roll:[1*h,1],stomp:[1.15*h,this.easy?.35:.45],swat:[1*h,this.easy?.4:.55]}[c];a=e.attack={type:c,t:0,tele:u[0],active:u[1],hit:!1,px:e.x-1.6,speed:this.easy?6.5:8.5},e.last=c,t.push({type:"bossTele",attack:c,tele:a.tele})}return}if(a.t+=ce,a.t>=a.tele&&!a.hit&&i.invuln<=0){let l=!1;if(a.type==="roll"?(a.px=e.x-1.6-a.speed*(a.t-a.tele),l=Math.abs(a.px-i.x)<.55+on.w/2&&i.y<.75):a.type==="stomp"?l=a.t<a.tele+a.active&&i.y<.55:l=a.t<a.tele+a.active&&i.y+on.h>1.45,l){a.hit=!0,this.stats.hits++;let{lost:c,gone:h}=this._lose(2);h.forEach(u=>this.returning.push({t:2.2,c:u.c,done:!1})),i.invuln=1.1,i.stumble=.3,t.push({type:"hit",kind:"boss"+a.type,lost:c,x:i.x})}}else a.type==="roll"&&a.t>=a.tele&&(a.px=e.x-1.6-a.speed*(a.t-a.tele));let o=a.type==="roll"?a.tele+(e.x-1.6-(i.x-2))/a.speed:a.tele+a.active;if(a.t>=o&&(e.attack=null,e.cool=(.9+this.rand()*.5)*this._bossScale(),!a.hit)){let l=Math.min(3,1+Math.floor(this.kids.length/12));e.hp=Math.max(0,e.hp-l),e.dizzy=.9,this.stats.dodged++,t.push({type:"bossHit",dmg:l,hp:e.hp}),e.hp<=0&&(e.defeated=!0,t.push({type:"bossDown"}))}}_win(t){this.state="won";let e=this.L,i=this.kids.length,s=1+(i>=e.par.two?1:0)+(i>=e.par.three?1:0);this.result={stars:s,kids:i,candy:this.candy,earned:this.candy+s*4,time:+this.t.toFixed(1)},t.push({type:"won",...this.result})}};function hl(n,t){let e=(n||"./").replace(/\/?$/,"/");return Promise.all(t.map(i=>new Promise(s=>{let r=new Image,a=!1,o=l=>{a||(a=!0,s([i,l]))};r.onload=()=>o(r.naturalWidth>0?r:null),r.onerror=()=>o(null),setTimeout(()=>o(null),6e3),r.src=`${e}art/${i}.webp`}))).then(i=>Object.fromEntries(i))}var Po="170";var mh=0,ul=1,gh=2;var mc=1,Ah=2,pn=3,Un=0,Ee=1,Ke=2,Pn=0,_i=1,dl=2,fl=3,pl=4,xh=5,Kn=100,yh=101,Ch=102,vh=103,_h=104,Ih=200,Mh=201,bh=202,Sh=203,la=204,ca=205,Eh=206,wh=207,Th=208,qh=209,Rh=210,Ph=211,Lh=212,Uh=213,Dh=214,ha=0,ua=1,da=2,Si=3,fa=4,pa=5,ma=6,ga=7,gc=0,Nh=1,Fh=2,Ln=0,Bh=1,Vh=2,Oh=3,kh=4,zh=5,Hh=6,Gh=7;var Ac=300,Ei=301,wi=302,Aa=303,xa=304,pr=306,ya=1e3,Jn=1001,Ca=1002,je=1003,Wh=1004;var ms=1005;var en=1006,wr=1007;var Qn=1008;var yn=1009,xc=1010,yc=1011,$i=1012,Lo=1013,$n=1014,gn=1015,as=1016,Uo=1017,Do=1018,Ti=1020,Cc=35902,vc=1021,_c=1022,Ze=1023,Ic=1024,Mc=1025,Ii=1026,qi=1027,bc=1028,No=1029,Sc=1030,Fo=1031;var Bo=1033,Bs=33776,Vs=33777,Os=33778,ks=33779,va=35840,_a=35841,Ia=35842,Ma=35843,ba=36196,Sa=37492,Ea=37496,wa=37808,Ta=37809,qa=37810,Ra=37811,Pa=37812,La=37813,Ua=37814,Da=37815,Na=37816,Fa=37817,Ba=37818,Va=37819,Oa=37820,ka=37821,zs=36492,za=36494,Ha=36495,Ec=36283,Ga=36284,Wa=36285,Xa=36286;var Hs=2300,Ya=2301,Tr=2302,ml=2400,gl=2401,Al=2402;var Xh=3200,Yh=3201;var wc=0,Kh=1,Rn="",Ve="srgb",Di="srgb-linear",mr="linear",Jt="srgb";var oi=7680;var xl=519,Zh=512,jh=513,Jh=514,Tc=515,Qh=516,$h=517,tu=518,eu=519,yl=35044;var Cl="300 es",An=2e3,Gs=2001,Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qr=Math.PI/180,Ka=180/Math.PI;function os(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ve[n&255]+ve[n>>8&255]+ve[n>>16&255]+ve[n>>24&255]+"-"+ve[t&255]+ve[t>>8&255]+"-"+ve[t>>16&15|64]+ve[t>>24&255]+"-"+ve[e&63|128]+ve[e>>8&255]+"-"+ve[e>>16&255]+ve[e>>24&255]+ve[i&255]+ve[i>>8&255]+ve[i>>16&255]+ve[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function nu(n,t){return(n%t+t)%t}function Rr(n,t,e){return(1-e)*n+e*t}function Hi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Se(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],x=i[8],g=s[0],m=s[3],f=s[6],M=s[1],S=s[4],A=s[7],b=s[2],_=s[5],w=s[8];return r[0]=a*g+o*M+l*b,r[3]=a*m+o*S+l*_,r[6]=a*f+o*A+l*w,r[1]=c*g+h*M+u*b,r[4]=c*m+h*S+u*_,r[7]=c*f+h*A+u*w,r[2]=d*g+p*M+x*b,r[5]=d*m+p*S+x*_,r[8]=d*f+p*A+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,x=e*u+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Pr.makeScale(t,e)),this}rotate(t){return this.premultiply(Pr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pr=new Ut;function qc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function iu(){let n=Ws("canvas");return n.style.display="block",n}var vl={};function Ki(n){n in vl||(vl[n]=!0,console.warn(n))}function su(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function ru(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function au(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Wt={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Jt&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Jt&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Rn?mr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function xn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _l=[.64,.33,.3,.6,.15,.06],Il=[.2126,.7152,.0722],Ml=[.3127,.329],bl=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[Di]:{primaries:_l,whitePoint:Ml,transfer:mr,toXYZ:bl,fromXYZ:Sl,luminanceCoefficients:Il,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:_l,whitePoint:Ml,transfer:Jt,toXYZ:bl,fromXYZ:Sl,luminanceCoefficients:Il,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});var li,Za=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{li===void 0&&(li=Ws("canvas")),li.width=t.width,li.height=t.height;let i=li.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ou=0,Xs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lr(s[a].image)):r.push(Lr(s[a]))}else r=Lr(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lr(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lu=0,ke=class n extends Dn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Jn,s=Jn,r=en,a=Qn,o=Ze,l=yn,c=n.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=os(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Ac;ke.DEFAULT_ANISOTROPY=1;var ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],x=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,A=(p+1)/2,b=(f+1)/2,_=(h+d)/4,w=(u+g)/4,T=(x+m)/4;return S>A&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=_/i,r=w/i):A>b?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=_/s,r=T/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=w/r,s=T/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-g)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends Dn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ke(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ys=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],x=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==d||c!==p||h!==x){let m=1-o,f=l*d+c*p+h*x+u*g,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let b=Math.sqrt(S),_=Math.atan2(b,f*M);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b}let A=o*M;if(l=l*m+d*A,c=c*m+p*A,h=h*m+x*A,u=u*m+g*A,m===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*p-c*d,t[e+1]=l*x+h*d+c*u-o*p,t[e+2]=c*x+h*p+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"YZX":this._x=d*h*u+c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u-d*p*x;break;case"XZY":this._x=d*h*u-c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ur.copy(this).projectOnVector(t),this.sub(Ur)}reflect(t){return this.sub(Ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ur=new U,El=new Nn,ti=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,We):We.fromBufferAttribute(r,a),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gs.copy(i.boundingBox)),gs.applyMatrix4(t.matrixWorld),this.union(gs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gi),As.subVectors(this.max,Gi),ci.subVectors(t.a,Gi),hi.subVectors(t.b,Gi),ui.subVectors(t.c,Gi),bn.subVectors(hi,ci),Sn.subVectors(ui,hi),kn.subVectors(ci,ui);let e=[0,-bn.z,bn.y,0,-Sn.z,Sn.y,0,-kn.z,kn.y,bn.z,0,-bn.x,Sn.z,0,-Sn.x,kn.z,0,-kn.x,-bn.y,bn.x,0,-Sn.y,Sn.x,0,-kn.y,kn.x,0];return!Dr(e,ci,hi,ui,As)||(e=[1,0,0,0,1,0,0,0,1],!Dr(e,ci,hi,ui,As))?!1:(xs.crossVectors(bn,Sn),e=[xs.x,xs.y,xs.z],Dr(e,ci,hi,ui,As))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},cn=[new U,new U,new U,new U,new U,new U,new U,new U],We=new U,gs=new ti,ci=new U,hi=new U,ui=new U,bn=new U,Sn=new U,kn=new U,Gi=new U,As=new U,xs=new U,zn=new U;function Dr(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zn.fromArray(n,r);let o=s.x*Math.abs(zn.x)+s.y*Math.abs(zn.y)+s.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),h=i.dot(zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cu=new ti,Wi=new U,Nr=new U,ts=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wi.subVectors(t,this.center);let e=Wi.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Wi,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wi.copy(t.center).add(Nr)),this.expandByPoint(Wi.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hn=new U,Fr=new U,ys=new U,En=new U,Br=new U,Cs=new U,Vr=new U,Qa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fr.copy(t).add(e).multiplyScalar(.5),ys.copy(e).sub(t).normalize(),En.copy(this.origin).sub(Fr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ys),o=En.dot(this.direction),l=-En.dot(ys),c=En.lengthSq(),h=Math.abs(1-a*a),u,d,p,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fr).addScaledVector(ys,d),p}intersectSphere(t,e){hn.subVectors(t.center,this.origin);let i=hn.dot(this.direction),s=hn.dot(hn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,i,s,r){Br.subVectors(e,t),Cs.subVectors(i,t),Vr.crossVectors(Br,Cs);let a=this.direction.dot(Vr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;En.subVectors(this.origin,t);let l=o*this.direction.dot(Cs.crossVectors(En,Cs));if(l<0)return null;let c=o*this.direction.dot(Br.cross(En));if(c<0||l+c>a)return null;let h=-o*En.dot(Vr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,x,g,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,x,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/di.setFromMatrixColumn(t,0).length(),r=1/di.setFromMatrixColumn(t,1).length(),a=1/di.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,x=c*h,g=c*u;e[0]=d+g*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,x=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=x*c-p,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hu,t,uu)}lookAt(t,e,i){let s=this.elements;return Re.subVectors(t,e),Re.lengthSq()===0&&(Re.z=1),Re.normalize(),wn.crossVectors(i,Re),wn.lengthSq()===0&&(Math.abs(i.z)===1?Re.x+=1e-4:Re.z+=1e-4,Re.normalize(),wn.crossVectors(i,Re)),wn.normalize(),vs.crossVectors(Re,wn),s[0]=wn.x,s[4]=vs.x,s[8]=Re.x,s[1]=wn.y,s[5]=vs.y,s[9]=Re.y,s[2]=wn.z,s[6]=vs.z,s[10]=Re.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],x=i[2],g=i[6],m=i[10],f=i[14],M=i[3],S=i[7],A=i[11],b=i[15],_=s[0],w=s[4],T=s[8],I=s[12],v=s[1],q=s[5],O=s[9],V=s[13],H=s[2],Z=s[6],G=s[10],$=s[14],z=s[3],it=s[7],ht=s[11],It=s[15];return r[0]=a*_+o*v+l*H+c*z,r[4]=a*w+o*q+l*Z+c*it,r[8]=a*T+o*O+l*G+c*ht,r[12]=a*I+o*V+l*$+c*It,r[1]=h*_+u*v+d*H+p*z,r[5]=h*w+u*q+d*Z+p*it,r[9]=h*T+u*O+d*G+p*ht,r[13]=h*I+u*V+d*$+p*It,r[2]=x*_+g*v+m*H+f*z,r[6]=x*w+g*q+m*Z+f*it,r[10]=x*T+g*O+m*G+f*ht,r[14]=x*I+g*V+m*$+f*It,r[3]=M*_+S*v+A*H+b*z,r[7]=M*w+S*q+A*Z+b*it,r[11]=M*T+S*O+A*G+b*ht,r[15]=M*I+S*V+A*$+b*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],x=t[3],g=t[7],m=t[11],f=t[15];return x*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+g*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],x=t[12],g=t[13],m=t[14],f=t[15],M=u*m*c-g*d*c+g*l*p-o*m*p-u*l*f+o*d*f,S=x*d*c-h*m*c-x*l*p+a*m*p+h*l*f-a*d*f,A=h*g*c-x*u*c+x*o*p-a*g*p-h*o*f+a*u*f,b=x*u*l-h*g*l-x*o*d+a*g*d+h*o*m-a*u*m,_=e*M+i*S+s*A+r*b;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/_;return t[0]=M*w,t[1]=(g*d*r-u*m*r-g*s*p+i*m*p+u*s*f-i*d*f)*w,t[2]=(o*m*r-g*l*r+g*s*c-i*m*c-o*s*f+i*l*f)*w,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*w,t[4]=S*w,t[5]=(h*m*r-x*d*r+x*s*p-e*m*p-h*s*f+e*d*f)*w,t[6]=(x*l*r-a*m*r-x*s*c+e*m*c+a*s*f-e*l*f)*w,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*w,t[8]=A*w,t[9]=(x*u*r-h*g*r-x*i*p+e*g*p+h*i*f-e*u*f)*w,t[10]=(a*g*r-x*o*r+x*i*c-e*g*c-a*i*f+e*o*f)*w,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*w,t[12]=b*w,t[13]=(h*g*s-x*u*s+x*i*d-e*g*d-h*i*m+e*u*m)*w,t[14]=(x*o*s-a*g*s-x*i*l+e*g*l+a*i*m-e*o*m)*w,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,x=r*u,g=a*h,m=a*u,f=o*u,M=l*c,S=l*h,A=l*u,b=i.x,_=i.y,w=i.z;return s[0]=(1-(g+f))*b,s[1]=(p+A)*b,s[2]=(x-S)*b,s[3]=0,s[4]=(p-A)*_,s[5]=(1-(d+f))*_,s[6]=(m+M)*_,s[7]=0,s[8]=(x+S)*w,s[9]=(m-M)*w,s[10]=(1-(d+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=di.set(s[0],s[1],s[2]).length(),a=di.set(s[4],s[5],s[6]).length(),o=di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xe.copy(this);let c=1/r,h=1/a,u=1/o;return Xe.elements[0]*=c,Xe.elements[1]*=c,Xe.elements[2]*=c,Xe.elements[4]*=h,Xe.elements[5]*=h,Xe.elements[6]*=h,Xe.elements[8]*=u,Xe.elements[9]*=u,Xe.elements[10]*=u,e.setFromRotationMatrix(Xe),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=An){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(o===An)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Gs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=An){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,p=(i+s)*h,x,g;if(o===An)x=(a+r)*u,g=-2*u;else if(o===Gs)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},di=new U,Xe=new de,hu=new U(0,0,0),uu=new U(1,1,1),wn=new U,vs=new U,Re=new U,wl=new de,Tl=new Nn,nn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},du=0,ql=new U,fi=new Nn,un=new de,_s=new U,Xi=new U,fu=new U,pu=new Nn,Rl=new U(1,0,0),Pl=new U(0,1,0),Ll=new U(0,0,1),Ul={type:"added"},mu={type:"removed"},pi={type:"childadded",child:null},Or={type:"childremoved",child:null},Me=class n extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new nn,i=new Nn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Ut}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.multiply(fi),this}rotateOnWorldAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.premultiply(fi),this}rotateX(t){return this.rotateOnAxis(Rl,t)}rotateY(t){return this.rotateOnAxis(Pl,t)}rotateZ(t){return this.rotateOnAxis(Ll,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rl,t)}translateY(t){return this.translateOnAxis(Pl,t)}translateZ(t){return this.translateOnAxis(Ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_s.copy(t):_s.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Xi,_s,this.up):un.lookAt(_s,Xi,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),fi.setFromRotationMatrix(un),this.quaternion.premultiply(fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ul),pi.child=t,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mu),Or.child=t,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ul),pi.child=t,this.dispatchEvent(pi),pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,t,fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Me.DEFAULT_UP=new U(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ye=new U,dn=new U,kr=new U,fn=new U,mi=new U,gi=new U,Dl=new U,zr=new U,Hr=new U,Gr=new U,Wr=new ue,Xr=new ue,Yr=new ue,Zn=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ye.subVectors(t,e),s.cross(Ye);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ye.subVectors(s,e),dn.subVectors(i,e),kr.subVectors(t,e);let a=Ye.dot(Ye),o=Ye.dot(dn),l=Ye.dot(kr),c=dn.dot(dn),h=dn.dot(kr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fn.x),l.addScaledVector(a,fn.y),l.addScaledVector(o,fn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Wr.setScalar(0),Xr.setScalar(0),Yr.setScalar(0),Wr.fromBufferAttribute(t,e),Xr.fromBufferAttribute(t,i),Yr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wr,r.x),a.addScaledVector(Xr,r.y),a.addScaledVector(Yr,r.z),a}static isFrontFacing(t,e,i,s){return Ye.subVectors(i,e),dn.subVectors(t,e),Ye.cross(dn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ye.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Ye.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;mi.subVectors(s,i),gi.subVectors(r,i),zr.subVectors(t,i);let l=mi.dot(zr),c=gi.dot(zr);if(l<=0&&c<=0)return e.copy(i);Hr.subVectors(t,s);let h=mi.dot(Hr),u=gi.dot(Hr);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(mi,a);Gr.subVectors(t,r);let p=mi.dot(Gr),x=gi.dot(Gr);if(x>=0&&p<=x)return e.copy(r);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(gi,o);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Dl.subVectors(r,s),o=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Dl,o);let f=1/(m+g+d);return a=g*f,o=d*f,e.copy(i).addScaledVector(mi,a).addScaledVector(gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Kr(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Wt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Wt.workingColorSpace){if(t=nu(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Kr(a,r,t+1/3),this.g=Kr(a,r,t),this.b=Kr(a,r,t-1/3)}return Wt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let i=Rc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Wt.fromWorkingColorSpace(_e.copy(this),t),Math.round(ye(_e.r*255,0,255))*65536+Math.round(ye(_e.g*255,0,255))*256+Math.round(ye(_e.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(_e.copy(this),e);let i=_e.r,s=_e.g,r=_e.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(_e.copy(this),e),t.r=_e.r,t.g=_e.g,t.b=_e.b,t}getStyle(t=Ve){Wt.fromWorkingColorSpace(_e.copy(this),t);let e=_e.r,i=_e.g,s=_e.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(Is);let i=Rr(Tn.h,Is.h,e),s=Rr(Tn.s,Is.s,e),r=Rr(Tn.l,Is.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_e=new zt;zt.NAMES=Rc;var gu=0,ei=class extends Dn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=os(),this.name="",this.blending=_i,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(i.blending=this.blending),this.side!==Un&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==la&&(i.blendSrc=this.blendSrc),this.blendDst!==ca&&(i.blendDst=this.blendDst),this.blendEquation!==Kn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zs=class extends ei{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new U,Ms=new pt,Oe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yl,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yl&&(t.usage=this.usage),t}};var js=class extends Oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Js=class extends Oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pe=class extends Oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Au=0,Be=new de,Zr=new Me,Ai=new U,Pe=new ti,Yi=new ti,xe=new U,Je=class n extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qc(t)?Js:js)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ut().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Be.makeRotationFromQuaternion(t),this.applyMatrix4(Be),this}rotateX(t){return Be.makeRotationX(t),this.applyMatrix4(Be),this}rotateY(t){return Be.makeRotationY(t),this.applyMatrix4(Be),this}rotateZ(t){return Be.makeRotationZ(t),this.applyMatrix4(Be),this}translate(t,e,i){return Be.makeTranslation(t,e,i),this.applyMatrix4(Be),this}scale(t,e,i){return Be.makeScale(t,e,i),this.applyMatrix4(Be),this}lookAt(t){return Zr.lookAt(t),Zr.updateMatrix(),this.applyMatrix4(Zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pe.setFromBufferAttribute(r),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,Pe.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,Pe.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(Pe.min),this.boundingBox.expandByPoint(Pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Pe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(xe.addVectors(Pe.min,Yi.min),Pe.expandByPoint(xe),xe.addVectors(Pe.max,Yi.max),Pe.expandByPoint(xe)):(Pe.expandByPoint(Yi.min),Pe.expandByPoint(Yi.max))}Pe.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xe.fromBufferAttribute(o,c),l&&(Ai.fromBufferAttribute(t,c),xe.add(Ai)),s=Math.max(s,i.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new U,l[T]=new U;let c=new U,h=new U,u=new U,d=new pt,p=new pt,x=new pt,g=new U,m=new U;function f(T,I,v){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),x.sub(d);let q=1/(p.x*x.y-x.x*p.y);isFinite(q)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(q),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(q),o[T].add(g),o[I].add(g),o[v].add(g),l[T].add(m),l[I].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,I=M.length;T<I;++T){let v=M[T],q=v.start,O=v.count;for(let V=q,H=q+O;V<H;V+=3)f(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let S=new U,A=new U,b=new U,_=new U;function w(T){b.fromBufferAttribute(s,T),_.copy(b);let I=o[T];S.copy(I),S.sub(b.multiplyScalar(b.dot(I))).normalize(),A.crossVectors(_,I);let q=A.dot(l[T])<0?-1:1;a.setXYZW(T,S.x,S.y,S.z,q)}for(let T=0,I=M.length;T<I;++T){let v=M[T],q=v.start,O=v.count;for(let V=q,H=q+O;V<H;V+=3)w(t.getX(V+0)),w(t.getX(V+1)),w(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*h;for(let f=0;f<h;f++)d[x++]=c[p++]}return new Oe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nl=new de,Hn=new Qa,bs=new ts,Fl=new U,Ss=new U,Es=new U,ws=new U,jr=new U,Ts=new U,Bl=new U,qs=new U,Yt=class extends Me{constructor(t=new Je,e=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ts.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(jr.fromBufferAttribute(u,t),a?Ts.addScaledVector(jr,h):Ts.addScaledVector(jr.sub(e),h))}e.add(Ts)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bs.copy(i.boundingSphere),bs.applyMatrix4(r),Hn.copy(t.ray).recast(t.near),!(bs.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(bs,Fl)===null||Hn.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Nl.copy(r).invert(),Hn.copy(t.ray).applyMatrix4(Nl),!(i.boundingBox!==null&&Hn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let A=M,b=S;A<b;A+=3){let _=o.getX(A),w=o.getX(A+1),T=o.getX(A+2);s=Rs(this,f,t,i,c,h,u,_,w,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let M=o.getX(m),S=o.getX(m+1),A=o.getX(m+2);s=Rs(this,a,t,i,c,h,u,M,S,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let A=M,b=S;A<b;A+=3){let _=A,w=A+1,T=A+2;s=Rs(this,f,t,i,c,h,u,_,w,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let M=m,S=m+1,A=m+2;s=Rs(this,a,t,i,c,h,u,M,S,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function xu(n,t,e,i,s,r,a,o){let l;if(t.side===Ee?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Un,o),l===null)return null;qs.copy(o),qs.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qs);return c<e.near||c>e.far?null:{distance:c,point:qs.clone(),object:n}}function Rs(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ss),n.getVertexPosition(l,Es),n.getVertexPosition(c,ws);let h=xu(n,t,e,i,Ss,Es,ws,Bl);if(h){let u=new U;Zn.getBarycoord(Bl,Ss,Es,ws,u),s&&(h.uv=Zn.getInterpolatedAttribute(s,o,l,c,u,new pt)),r&&(h.uv1=Zn.getInterpolatedAttribute(r,o,l,c,u,new pt)),a&&(h.normal=Zn.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Zn.getNormal(Ss,Es,ws,d.normal),h.face=d,h.barycoord=u}return h}var Fn=class n extends Je{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function x(g,m,f,M,S,A,b,_,w,T,I){let v=A/w,q=b/T,O=A/2,V=b/2,H=_/2,Z=w+1,G=T+1,$=0,z=0,it=new U;for(let ht=0;ht<G;ht++){let It=ht*q-V;for(let Ft=0;Ft<Z;Ft++){let Qt=Ft*v-O;it[g]=Qt*M,it[m]=It*S,it[f]=H,c.push(it.x,it.y,it.z),it[g]=0,it[m]=0,it[f]=_>0?1:-1,h.push(it.x,it.y,it.z),u.push(Ft/w),u.push(1-ht/T),$+=1}}for(let ht=0;ht<T;ht++)for(let It=0;It<w;It++){let Ft=d+It+Z*ht,Qt=d+It+Z*(ht+1),X=d+(It+1)+Z*(ht+1),tt=d+(It+1)+Z*ht;l.push(Ft,Qt,tt),l.push(Qt,X,tt),z+=6}o.addGroup(p,z,I),p+=z,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ri(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ie(n){let t={};for(let e=0;e<n.length;e++){let i=Ri(n[e]);for(let s in i)t[s]=i[s]}return t}function yu(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var Cu={clone:Ri,merge:Ie},vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends ei{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ri(t.uniforms),this.uniformsGroups=yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Qs=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=An}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qn=new U,Vl=new pt,Ol=new pt,Le=class extends Qs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Vl,Ol),e.subVectors(Ol,Vl)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xi=-90,yi=1,$a=class extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(xi,yi,t,e);s.layers=this.layers,this.add(s);let r=new Le(xi,yi,t,e);r.layers=this.layers,this.add(r);let a=new Le(xi,yi,t,e);a.layers=this.layers,this.add(a);let o=new Le(xi,yi,t,e);o.layers=this.layers,this.add(o);let l=new Le(xi,yi,t,e);l.layers=this.layers,this.add(l);let c=new Le(xi,yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},$s=class extends ke{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ei,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},to=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $s(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Ri(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ee,blending:Pn});r.uniforms.tEquirect.value=e;let a=new Yt(s,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=en),new $a(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Jr=new U,Iu=new U,Mu=new Ut,mn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Jr.subVectors(i,e).cross(Iu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Jr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Mu.getNormalMatrix(t),s=this.coplanarPoint(Jr).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gn=new ts,Ps=new U,es=class{constructor(t=new mn,e=new mn,i=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=An){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],g=s[10],m=s[11],f=s[12],M=s[13],S=s[14],A=s[15];if(i[0].setComponents(l-r,d-c,m-p,A-f).normalize(),i[1].setComponents(l+r,d+c,m+p,A+f).normalize(),i[2].setComponents(l+a,d+h,m+x,A+M).normalize(),i[3].setComponents(l-a,d-h,m-x,A-M).normalize(),i[4].setComponents(l-o,d-u,m-g,A-S).normalize(),e===An)i[5].setComponents(l+o,d+u,m+g,A+S).normalize();else if(e===Gs)i[5].setComponents(o,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){return Gn.center.set(0,0,0),Gn.radius=.7071067811865476,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ps.x=s.normal.x>0?t.max.x:t.min.x,Ps.y=s.normal.y>0?t.max.y:t.min.y,Ps.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ps)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lc(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function bu(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var tr=class n extends Je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],x=[],g=[],m=[];for(let f=0;f<h;f++){let M=f*d-a;for(let S=0;S<c;S++){let A=S*u-r;x.push(A,-M,0),g.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let S=M+c*f,A=M+c*(f+1),b=M+1+c*(f+1),_=M+1+c*f;p.push(S,A,_),p.push(A,b,_)}this.setIndex(p),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Su=`#ifdef USE_ALPHAHASH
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
#endif`,qu=`#ifdef USE_ALPHATEST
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
#endif`,Lu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uu=`#ifdef USE_BATCHING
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
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ou=`#ifdef USE_BUMPMAP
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zu=`#define PI 3.141592653589793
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
#endif`,md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,yd=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vd=`BlinnPhongMaterial material;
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
}`,bd=`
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#ifdef USE_LOGDEPTHBUF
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
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kd=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,Gd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wd=`#ifndef FLAT_SHADED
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
#endif`,Kd=`#ifdef USE_NORMALMAP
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
#endif`,Zd=`#ifdef USE_CLEARCOAT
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
#endif`,mf=`#ifdef USE_SKINNING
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
#endif`,gf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yf=`#ifndef saturate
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
#endif`,vf=`#ifdef USE_TRANSMISSION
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
#endif`,bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sf=`varying vec2 vUv;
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
}`,qf=`varying vec3 vWorldDirection;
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
}`,Lf=`#if DEPTH_PACKING == 3200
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
}`,Uf=`#define DISTANCE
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
}`,Ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bf=`uniform float scale;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,Of=`#include <common>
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
}`,kf=`uniform vec3 diffuse;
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
}`,Gf=`#define MATCAP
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
}`,Wf=`#define MATCAP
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
}`,Kf=`#define PHONG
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
}`,Zf=`#define PHONG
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
}`,Nt={alphahash_fragment:Su,alphahash_pars_fragment:Eu,alphamap_fragment:wu,alphamap_pars_fragment:Tu,alphatest_fragment:qu,alphatest_pars_fragment:Ru,aomap_fragment:Pu,aomap_pars_fragment:Lu,batching_pars_vertex:Uu,batching_vertex:Du,begin_vertex:Nu,beginnormal_vertex:Fu,bsdfs:Bu,iridescence_fragment:Vu,bumpmap_pars_fragment:Ou,clipping_planes_fragment:ku,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:Gu,color_fragment:Wu,color_pars_fragment:Xu,color_pars_vertex:Yu,color_vertex:Ku,common:Zu,cube_uv_reflection_fragment:ju,defaultnormal_vertex:Ju,displacementmap_pars_vertex:Qu,displacementmap_vertex:$u,emissivemap_fragment:td,emissivemap_pars_fragment:ed,colorspace_fragment:nd,colorspace_pars_fragment:id,envmap_fragment:sd,envmap_common_pars_fragment:rd,envmap_pars_fragment:ad,envmap_pars_vertex:od,envmap_physical_pars_fragment:xd,envmap_vertex:ld,fog_vertex:cd,fog_pars_vertex:hd,fog_fragment:ud,fog_pars_fragment:dd,gradientmap_pars_fragment:fd,lightmap_pars_fragment:pd,lights_lambert_fragment:md,lights_lambert_pars_fragment:gd,lights_pars_begin:Ad,lights_toon_fragment:yd,lights_toon_pars_fragment:Cd,lights_phong_fragment:vd,lights_phong_pars_fragment:_d,lights_physical_fragment:Id,lights_physical_pars_fragment:Md,lights_fragment_begin:bd,lights_fragment_maps:Sd,lights_fragment_end:Ed,logdepthbuf_fragment:wd,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:qd,logdepthbuf_vertex:Rd,map_fragment:Pd,map_pars_fragment:Ld,map_particle_fragment:Ud,map_particle_pars_fragment:Dd,metalnessmap_fragment:Nd,metalnessmap_pars_fragment:Fd,morphinstance_vertex:Bd,morphcolor_vertex:Vd,morphnormal_vertex:Od,morphtarget_pars_vertex:kd,morphtarget_vertex:zd,normal_fragment_begin:Hd,normal_fragment_maps:Gd,normal_pars_fragment:Wd,normal_pars_vertex:Xd,normal_vertex:Yd,normalmap_pars_fragment:Kd,clearcoat_normal_fragment_begin:Zd,clearcoat_normal_fragment_maps:jd,clearcoat_pars_fragment:Jd,iridescence_pars_fragment:Qd,opaque_fragment:$d,packing:tf,premultiplied_alpha_fragment:ef,project_vertex:nf,dithering_fragment:sf,dithering_pars_fragment:rf,roughnessmap_fragment:af,roughnessmap_pars_fragment:of,shadowmap_pars_fragment:lf,shadowmap_pars_vertex:cf,shadowmap_vertex:hf,shadowmask_pars_fragment:uf,skinbase_vertex:df,skinning_pars_vertex:ff,skinning_vertex:pf,skinnormal_vertex:mf,specularmap_fragment:gf,specularmap_pars_fragment:Af,tonemapping_fragment:xf,tonemapping_pars_fragment:yf,transmission_fragment:Cf,transmission_pars_fragment:vf,uv_pars_fragment:_f,uv_pars_vertex:If,uv_vertex:Mf,worldpos_vertex:bf,background_vert:Sf,background_frag:Ef,backgroundCube_vert:wf,backgroundCube_frag:Tf,cube_vert:qf,cube_frag:Rf,depth_vert:Pf,depth_frag:Lf,distanceRGBA_vert:Uf,distanceRGBA_frag:Df,equirect_vert:Nf,equirect_frag:Ff,linedashed_vert:Bf,linedashed_frag:Vf,meshbasic_vert:Of,meshbasic_frag:kf,meshlambert_vert:zf,meshlambert_frag:Hf,meshmatcap_vert:Gf,meshmatcap_frag:Wf,meshnormal_vert:Xf,meshnormal_frag:Yf,meshphong_vert:Kf,meshphong_frag:Zf,meshphysical_vert:jf,meshphysical_frag:Jf,meshtoon_vert:Qf,meshtoon_frag:$f,points_vert:tp,points_frag:ep,shadow_vert:np,shadow_frag:ip,sprite_vert:sp,sprite_frag:rp},et={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},tn={basic:{uniforms:Ie([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Ie([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new zt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Ie([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Ie([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Ie([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new zt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Ie([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Ie([et.points,et.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Ie([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Ie([et.common,et.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Ie([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Ie([et.sprite,et.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:Ie([et.common,et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:Ie([et.lights,et.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};tn.physical={uniforms:Ie([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Ls={r:0,b:0,g:0},Wn=new nn,ap=new de;function op(n,t,e,i,s,r,a){let o=new zt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function x(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function g(M){let S=!1,A=x(M);A===null?f(o,l):A&&A.isColor&&(f(A,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,S){let A=x(S);A&&(A.isCubeTexture||A.mapping===pr)?(h===void 0&&(h=new Yt(new Fn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ri(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,_,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wn.copy(S.backgroundRotation),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(Wn)),h.material.toneMapped=Wt.getTransfer(A.colorSpace)!==Jt,(u!==A||d!==A.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Yt(new tr(2,2),new sn({name:"BackgroundMaterial",uniforms:Ri(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(A.colorSpace)!==Jt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,S){M.getRGB(Ls,Pc(n)),i.buffers.color.setClear(Ls.r,Ls.g,Ls.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:g,addToRenderList:m}}function lp(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(v,q,O,V,H){let Z=!1,G=u(V,O,q);r!==G&&(r=G,c(r.object)),Z=p(v,V,O,H),Z&&x(v,V,O,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,A(v,q,O,V),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,q,O){let V=O.wireframe===!0,H=i[v.id];H===void 0&&(H={},i[v.id]=H);let Z=H[q.id];Z===void 0&&(Z={},H[q.id]=Z);let G=Z[V];return G===void 0&&(G=d(l()),Z[V]=G),G}function d(v){let q=[],O=[],V=[];for(let H=0;H<e;H++)q[H]=0,O[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:O,attributeDivisors:V,object:v,attributes:{},index:null}}function p(v,q,O,V){let H=r.attributes,Z=q.attributes,G=0,$=O.getAttributes();for(let z in $)if($[z].location>=0){let ht=H[z],It=Z[z];if(It===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(It=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(It=v.instanceColor)),ht===void 0||ht.attribute!==It||It&&ht.data!==It.data)return!0;G++}return r.attributesNum!==G||r.index!==V}function x(v,q,O,V){let H={},Z=q.attributes,G=0,$=O.getAttributes();for(let z in $)if($[z].location>=0){let ht=Z[z];ht===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor));let It={};It.attribute=ht,ht&&ht.data&&(It.data=ht.data),H[z]=It,G++}r.attributes=H,r.attributesNum=G,r.index=V}function g(){let v=r.newAttributes;for(let q=0,O=v.length;q<O;q++)v[q]=0}function m(v){f(v,0)}function f(v,q){let O=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;O[v]=1,V[v]===0&&(n.enableVertexAttribArray(v),V[v]=1),H[v]!==q&&(n.vertexAttribDivisor(v,q),H[v]=q)}function M(){let v=r.newAttributes,q=r.enabledAttributes;for(let O=0,V=q.length;O<V;O++)q[O]!==v[O]&&(n.disableVertexAttribArray(O),q[O]=0)}function S(v,q,O,V,H,Z,G){G===!0?n.vertexAttribIPointer(v,q,O,H,Z):n.vertexAttribPointer(v,q,O,V,H,Z)}function A(v,q,O,V){g();let H=V.attributes,Z=O.getAttributes(),G=q.defaultAttributeValues;for(let $ in Z){let z=Z[$];if(z.location>=0){let it=H[$];if(it===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),it!==void 0){let ht=it.normalized,It=it.itemSize,Ft=t.get(it);if(Ft===void 0)continue;let Qt=Ft.buffer,X=Ft.type,tt=Ft.bytesPerElement,yt=X===n.INT||X===n.UNSIGNED_INT||it.gpuType===Lo;if(it.isInterleavedBufferAttribute){let st=it.data,wt=st.stride,Rt=it.offset;if(st.isInstancedInterleavedBuffer){for(let Bt=0;Bt<z.locationSize;Bt++)f(z.location+Bt,st.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Bt=0;Bt<z.locationSize;Bt++)m(z.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let Bt=0;Bt<z.locationSize;Bt++)S(z.location+Bt,It/z.locationSize,X,ht,wt*tt,(Rt+It/z.locationSize*Bt)*tt,yt)}else{if(it.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)f(z.location+st,it.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let st=0;st<z.locationSize;st++)m(z.location+st);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let st=0;st<z.locationSize;st++)S(z.location+st,It/z.locationSize,X,ht,It*tt,It/z.locationSize*st*tt,yt)}}else if(G!==void 0){let ht=G[$];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(z.location,ht);break;case 3:n.vertexAttrib3fv(z.location,ht);break;case 4:n.vertexAttrib4fv(z.location,ht);break;default:n.vertexAttrib1fv(z.location,ht)}}}}M()}function b(){T();for(let v in i){let q=i[v];for(let O in q){let V=q[O];for(let H in V)h(V[H].object),delete V[H];delete q[O]}delete i[v]}}function _(v){if(i[v.id]===void 0)return;let q=i[v.id];for(let O in q){let V=q[O];for(let H in V)h(V[H].object),delete V[H];delete q[O]}delete i[v.id]}function w(v){for(let q in i){let O=i[q];if(O[v.id]===void 0)continue;let V=O[v.id];for(let H in V)h(V[H].object),delete V[H];delete O[v.id]}}function T(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function cp(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hp(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Ze&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let T=w===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==yn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==gn&&!T)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:A,vertexTextures:b,maxSamples:_}}function up(n){let t=this,e=null,i=0,s=!1,r=!1,a=new mn,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,S=M*4,A=f.clippingState||null;l.value=A,A=h(x,d,S,p);for(let b=0;b!==S;++b)A[b]=e[b];f.clippingState=A,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let f=p+g*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,A=p;S!==g;++S,A+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function dp(n){let t=new WeakMap;function e(a,o){return o===Aa?a.mapping=Ei:o===xa&&(a.mapping=wi),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Aa||o===xa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new to(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Pi=class extends Qs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vi=4,kl=[.125,.215,.35,.446,.526,.582],jn=20,Qr=new Pi,zl=new zt,$r=null,ta=0,ea=0,na=!1,Yn=(1+Math.sqrt(5))/2,Ci=1/Yn,Hl=[new U(-Yn,Ci,0),new U(Yn,Ci,0),new U(-Ci,0,Yn),new U(Ci,0,Yn),new U(0,Yn,-Ci),new U(0,Yn,Ci),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],er=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){$r=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($r,ta,ea),this._renderer.xr.enabled=na,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ei||t.mapping===wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$r=this._renderer.getRenderTarget(),ta=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:as,format:Ze,colorSpace:Di,depthBuffer:!1},s=Gl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fp(r)),this._blurMaterial=pp(r,t,e)}return s}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Qr)}_sceneToCubeUV(t,e,i,s){let o=new Le(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(zl),h.toneMapping=Ln,h.autoClear=!1;let p=new Zs({name:"PMREM.Background",side:Ee,depthWrite:!1,depthTest:!1}),x=new Yt(new Fn,p),g=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(zl),g=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let S=this._cubeSize;Us(s,M*S,f>2?S:0,S,S),h.setRenderTarget(s),g&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ei||t.mapping===wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Us(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Qr)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hl[(s-r-1)%Hl.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Yt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*jn-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):jn;m>jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${jn}`);let f=[],M=0;for(let w=0;w<jn;++w){let T=w/g,I=Math.exp(-T*T/2);f.push(I),w===0?M+=I:w<m&&(M+=2*I)}for(let w=0;w<f.length;w++)f[w]=f[w]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=x,d.mipInt.value=S-i;let A=this._sizeLods[s],b=3*A*(s>S-vi?s-S+vi:0),_=4*(this._cubeSize-A);Us(e,b,_,3*A,2*A),l.setRenderTarget(e),l.render(u,Qr)}};function fp(n){let t=[],e=[],i=[],s=n,r=n-vi+1+kl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-vi?l=kl[a-n+vi-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,f=1,M=new Float32Array(g*x*p),S=new Float32Array(m*x*p),A=new Float32Array(f*x*p);for(let _=0;_<p;_++){let w=_%3*2/3-1,T=_>2?0:-1,I=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];M.set(I,g*x*_),S.set(d,m*x*_);let v=[_,_,_,_,_,_];A.set(v,f*x*_)}let b=new Je;b.setAttribute("position",new Oe(M,g)),b.setAttribute("uv",new Oe(S,m)),b.setAttribute("faceIndex",new Oe(A,f)),t.push(b),s>vi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gl(n,t,e){let i=new Cn(n,t,e);return i.texture.mapping=pr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Us(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function pp(n,t,e){let i=new Float32Array(jn),s=new U(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vo(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Wl(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vo(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Xl(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Vo(){return`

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
	`}function mp(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Aa||l===xa,h=l===Ei||l===wi;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new er(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new er(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function gp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ki("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ap(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let g=p[x];for(let m=0,f=g.length;m<f;m++)t.update(g[m],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let M=p.array;g=p.version;for(let S=0,A=M.length;S<A;S+=3){let b=M[S+0],_=M[S+1],w=M[S+2];d.push(b,_,_,w,w,b)}}else if(x!==void 0){let M=x.array;g=x.version;for(let S=0,A=M.length/3-1;S<A;S+=3){let b=S+0,_=S+1,w=S+2;d.push(b,_,_,w,w,b)}}else return;let m=new(qc(d)?Js:js)(d,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function xp(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,d*a,x),e.update(p,i,x))}function h(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];e.update(m,i,1)}function u(d,p,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,g,0,x);let f=0;for(let M=0;M<x;M++)f+=p[M]*g[M];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yp(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Cp(n,t,e){let i=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;p===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let A=o.attributes.position.count*S,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let _=new Float32Array(A*b*4*u),w=new Ys(_,A,b,u);w.type=gn,w.needsUpdate=!0;let T=S*4;for(let v=0;v<u;v++){let q=m[v],O=f[v],V=M[v],H=A*b*4*v;for(let Z=0;Z<q.count;Z++){let G=Z*T;p===!0&&(s.fromBufferAttribute(q,Z),_[H+G+0]=s.x,_[H+G+1]=s.y,_[H+G+2]=s.z,_[H+G+3]=0),x===!0&&(s.fromBufferAttribute(O,Z),_[H+G+4]=s.x,_[H+G+5]=s.y,_[H+G+6]=s.z,_[H+G+7]=0),g===!0&&(s.fromBufferAttribute(V,Z),_[H+G+8]=s.x,_[H+G+9]=s.y,_[H+G+10]=s.z,_[H+G+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new pt(A,b)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function vp(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var nr=class extends ke{constructor(t,e,i,s,r,a,o,l,c,h=Ii){if(h!==Ii&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ii&&(i=$n),i===void 0&&h===qi&&(i=Ti),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Uc=new ke,Yl=new nr(1,1),Dc=new Ys,Nc=new Ja,Fc=new $s,Kl=[],Zl=[],jl=new Float32Array(16),Jl=new Float32Array(9),Ql=new Float32Array(4);function Ni(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Kl[s];if(r===void 0&&(r=new Float32Array(s),Kl[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ae(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gr(n,t){let e=Zl[t];e===void 0&&(e=new Int32Array(t),Zl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _p(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ip(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;n.uniform2fv(this.addr,t),Ae(e,t)}}function Mp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;n.uniform3fv(this.addr,t),Ae(e,t)}}function bp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;n.uniform4fv(this.addr,t),Ae(e,t)}}function Sp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(ge(e,i))return;Ql.set(i),n.uniformMatrix2fv(this.addr,!1,Ql),Ae(e,i)}}function Ep(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(ge(e,i))return;Jl.set(i),n.uniformMatrix3fv(this.addr,!1,Jl),Ae(e,i)}}function wp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(ge(e,i))return;jl.set(i),n.uniformMatrix4fv(this.addr,!1,jl),Ae(e,i)}}function Tp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;n.uniform2iv(this.addr,t),Ae(e,t)}}function Rp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;n.uniform3iv(this.addr,t),Ae(e,t)}}function Pp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;n.uniform4iv(this.addr,t),Ae(e,t)}}function Lp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Up(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;n.uniform2uiv(this.addr,t),Ae(e,t)}}function Dp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;n.uniform3uiv(this.addr,t),Ae(e,t)}}function Np(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;n.uniform4uiv(this.addr,t),Ae(e,t)}}function Fp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Yl.compareFunction=Tc,r=Yl):r=Uc,e.setTexture2D(t||r,s)}function Bp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nc,s)}function Vp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Fc,s)}function Op(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dc,s)}function kp(n){switch(n){case 5126:return _p;case 35664:return Ip;case 35665:return Mp;case 35666:return bp;case 35674:return Sp;case 35675:return Ep;case 35676:return wp;case 5124:case 35670:return Tp;case 35667:case 35671:return qp;case 35668:case 35672:return Rp;case 35669:case 35673:return Pp;case 5125:return Lp;case 36294:return Up;case 36295:return Dp;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Fp;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return Vp;case 36289:case 36303:case 36311:case 36292:return Op}}function zp(n,t){n.uniform1fv(this.addr,t)}function Hp(n,t){let e=Ni(t,this.size,2);n.uniform2fv(this.addr,e)}function Gp(n,t){let e=Ni(t,this.size,3);n.uniform3fv(this.addr,e)}function Wp(n,t){let e=Ni(t,this.size,4);n.uniform4fv(this.addr,e)}function Xp(n,t){let e=Ni(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Yp(n,t){let e=Ni(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Kp(n,t){let e=Ni(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Zp(n,t){n.uniform1iv(this.addr,t)}function jp(n,t){n.uniform2iv(this.addr,t)}function Jp(n,t){n.uniform3iv(this.addr,t)}function Qp(n,t){n.uniform4iv(this.addr,t)}function $p(n,t){n.uniform1uiv(this.addr,t)}function tm(n,t){n.uniform2uiv(this.addr,t)}function em(n,t){n.uniform3uiv(this.addr,t)}function nm(n,t){n.uniform4uiv(this.addr,t)}function im(n,t,e){let i=this.cache,s=t.length,r=gr(e,s);ge(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Uc,r[a])}function sm(n,t,e){let i=this.cache,s=t.length,r=gr(e,s);ge(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nc,r[a])}function rm(n,t,e){let i=this.cache,s=t.length,r=gr(e,s);ge(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Fc,r[a])}function am(n,t,e){let i=this.cache,s=t.length,r=gr(e,s);ge(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dc,r[a])}function om(n){switch(n){case 5126:return zp;case 35664:return Hp;case 35665:return Gp;case 35666:return Wp;case 35674:return Xp;case 35675:return Yp;case 35676:return Kp;case 5124:case 35670:return Zp;case 35667:case 35671:return jp;case 35668:case 35672:return Jp;case 35669:case 35673:return Qp;case 5125:return $p;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}var eo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=kp(e.type)}},no=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=om(e.type)}},io=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ia=/(\w+)(\])?(\[|\.)?/g;function $l(n,t){n.seq.push(t),n.map[t.id]=t}function lm(n,t,e){let i=n.name,s=i.length;for(ia.lastIndex=0;;){let r=ia.exec(i),a=ia.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$l(e,c===void 0?new eo(o,n,t):new no(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new io(o),$l(e,u)),e=u}}}var bi=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);lm(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function tc(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cm=37297,hm=0;function um(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ec=new Ut;function dm(n){Wt._getMatrix(ec,Wt.workingColorSpace,n);let t=`mat3( ${ec.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(n)){case mr:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nc(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+um(n.getShaderSource(t),a)}else return s}function fm(n,t){let e=dm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pm(n,t){let e;switch(t){case Bh:e="Linear";break;case Vh:e="Reinhard";break;case Oh:e="Cineon";break;case kh:e="ACESFilmic";break;case Hh:e="AgX";break;case Gh:e="Neutral";break;case zh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ds=new U;function mm(){Wt.getLuminanceCoefficients(Ds);let n=Ds.x.toFixed(4),t=Ds.y.toFixed(4),e=Ds.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function Am(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xm(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Zi(n){return n!==""}function ic(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function so(n){return n.replace(ym,vm)}var Cm=new Map;function vm(n,t){let e=Nt[t];if(e===void 0){let i=Cm.get(t);if(i!==void 0)e=Nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return so(e)}var _m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(n){return n.replace(_m,Im)}function Im(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ac(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Mm(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===mc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pn&&(t="SHADOWMAP_TYPE_VSM"),t}function bm(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ei:case wi:t="ENVMAP_TYPE_CUBE";break;case pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sm(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wi:t="ENVMAP_MODE_REFRACTION";break}return t}function Em(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gc:t="ENVMAP_BLENDING_MULTIPLY";break;case Nh:t="ENVMAP_BLENDING_MIX";break;case Fh:t="ENVMAP_BLENDING_ADD";break}return t}function wm(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Tm(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Mm(e),c=bm(e),h=Sm(e),u=Em(e),d=wm(e),p=gm(e),x=Am(r),g=s.createProgram(),m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zi).join(`
`),f.length>0&&(f+=`
`)):(m=[ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),f=[ac(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Nt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?pm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,fm("linearToOutputTexel",e.outputColorSpace),mm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=so(a),a=ic(a,e),a=sc(a,e),o=so(o),o=ic(o,e),o=sc(o,e),a=rc(a),o=rc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=M+m+a,A=M+f+o,b=tc(s,s.VERTEX_SHADER,S),_=tc(s,s.FRAGMENT_SHADER,A);s.attachShader(g,b),s.attachShader(g,_),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(q){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(g).trim(),V=s.getShaderInfoLog(b).trim(),H=s.getShaderInfoLog(_).trim(),Z=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,_);else{let $=nc(s,b,"vertex"),z=nc(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+O+`
`+$+`
`+z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||H==="")&&(G=!1);G&&(q.diagnostics={runnable:Z,programLog:O,vertexShader:{log:V,prefix:m},fragmentShader:{log:H,prefix:f}})}s.deleteShader(b),s.deleteShader(_),T=new bi(s,g),I=xm(s,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let I;this.getAttributes=function(){return I===void 0&&w(this),I};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(g,cm)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=_,this}var qm=0,ro=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ao(t),e.set(t,i)),i}},ao=class{constructor(t){this.id=qm++,this.code=t,this.usedTimes=0}};function Rm(n,t,e,i,s,r,a){let o=new Ks,l=new ro,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(I){return c.add(I),I===0?"uv":`uv${I}`}function m(I,v,q,O,V){let H=O.fog,Z=V.geometry,G=I.isMeshStandardMaterial?O.environment:null,$=(I.isMeshStandardMaterial?e:t).get(I.envMap||G),z=$&&$.mapping===pr?$.image.height:null,it=x[I.type];I.precision!==null&&(p=s.getMaxPrecision(I.precision),p!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",p,"instead."));let ht=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,It=ht!==void 0?ht.length:0,Ft=0;Z.morphAttributes.position!==void 0&&(Ft=1),Z.morphAttributes.normal!==void 0&&(Ft=2),Z.morphAttributes.color!==void 0&&(Ft=3);let Qt,X,tt,yt;if(it){let jt=tn[it];Qt=jt.vertexShader,X=jt.fragmentShader}else Qt=I.vertexShader,X=I.fragmentShader,l.update(I),tt=l.getVertexShaderID(I),yt=l.getFragmentShaderID(I);let st=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Rt=V.isInstancedMesh===!0,Bt=V.isBatchedMesh===!0,le=!!I.map,Ht=!!I.matcap,fe=!!$,D=!!I.aoMap,Ne=!!I.lightMap,Vt=!!I.bumpMap,Ot=!!I.normalMap,bt=!!I.displacementMap,ee=!!I.emissiveMap,Mt=!!I.metalnessMap,E=!!I.roughnessMap,y=I.anisotropy>0,N=I.clearcoat>0,Y=I.dispersion>0,j=I.iridescence>0,W=I.sheen>0,Ct=I.transmission>0,rt=y&&!!I.anisotropyMap,ut=N&&!!I.clearcoatMap,Gt=N&&!!I.clearcoatNormalMap,J=N&&!!I.clearcoatRoughnessMap,dt=j&&!!I.iridescenceMap,St=j&&!!I.iridescenceThicknessMap,Tt=W&&!!I.sheenColorMap,ft=W&&!!I.sheenRoughnessMap,kt=!!I.specularMap,Dt=!!I.specularColorMap,$t=!!I.specularIntensityMap,R=Ct&&!!I.transmissionMap,nt=Ct&&!!I.thicknessMap,k=!!I.gradientMap,K=!!I.alphaMap,lt=I.alphaTest>0,at=!!I.alphaHash,Pt=!!I.extensions,he=Ln;I.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(he=n.toneMapping);let Ce={shaderID:it,shaderType:I.type,shaderName:I.name,vertexShader:Qt,fragmentShader:X,defines:I.defines,customVertexShaderID:tt,customFragmentShaderID:yt,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:p,batching:Bt,batchingColor:Bt&&V._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&V.instanceColor!==null,instancingMorph:Rt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Di,alphaToCoverage:!!I.alphaToCoverage,map:le,matcap:Ht,envMap:fe,envMapMode:fe&&$.mapping,envMapCubeUVHeight:z,aoMap:D,lightMap:Ne,bumpMap:Vt,normalMap:Ot,displacementMap:d&&bt,emissiveMap:ee,normalMapObjectSpace:Ot&&I.normalMapType===Kh,normalMapTangentSpace:Ot&&I.normalMapType===wc,metalnessMap:Mt,roughnessMap:E,anisotropy:y,anisotropyMap:rt,clearcoat:N,clearcoatMap:ut,clearcoatNormalMap:Gt,clearcoatRoughnessMap:J,dispersion:Y,iridescence:j,iridescenceMap:dt,iridescenceThicknessMap:St,sheen:W,sheenColorMap:Tt,sheenRoughnessMap:ft,specularMap:kt,specularColorMap:Dt,specularIntensityMap:$t,transmission:Ct,transmissionMap:R,thicknessMap:nt,gradientMap:k,opaque:I.transparent===!1&&I.blending===_i&&I.alphaToCoverage===!1,alphaMap:K,alphaTest:lt,alphaHash:at,combine:I.combine,mapUv:le&&g(I.map.channel),aoMapUv:D&&g(I.aoMap.channel),lightMapUv:Ne&&g(I.lightMap.channel),bumpMapUv:Vt&&g(I.bumpMap.channel),normalMapUv:Ot&&g(I.normalMap.channel),displacementMapUv:bt&&g(I.displacementMap.channel),emissiveMapUv:ee&&g(I.emissiveMap.channel),metalnessMapUv:Mt&&g(I.metalnessMap.channel),roughnessMapUv:E&&g(I.roughnessMap.channel),anisotropyMapUv:rt&&g(I.anisotropyMap.channel),clearcoatMapUv:ut&&g(I.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&g(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&g(I.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&g(I.iridescenceMap.channel),iridescenceThicknessMapUv:St&&g(I.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&g(I.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(I.sheenRoughnessMap.channel),specularMapUv:kt&&g(I.specularMap.channel),specularColorMapUv:Dt&&g(I.specularColorMap.channel),specularIntensityMapUv:$t&&g(I.specularIntensityMap.channel),transmissionMapUv:R&&g(I.transmissionMap.channel),thicknessMapUv:nt&&g(I.thicknessMap.channel),alphaMapUv:K&&g(I.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ot||y),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(le||K),fog:!!H,useFog:I.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:V.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Ft,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:I.dithering,shadowMapEnabled:n.shadowMap.enabled&&q.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:le&&I.map.isVideoTexture===!0&&Wt.getTransfer(I.map.colorSpace)===Jt,decodeVideoTextureEmissive:ee&&I.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(I.emissiveMap.colorSpace)===Jt,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===Ke,flipSided:I.side===Ee,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Pt&&I.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&I.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function f(I){let v=[];if(I.shaderID?v.push(I.shaderID):(v.push(I.customVertexShaderID),v.push(I.customFragmentShaderID)),I.defines!==void 0)for(let q in I.defines)v.push(q),v.push(I.defines[q]);return I.isRawShaderMaterial===!1&&(M(v,I),S(v,I),v.push(n.outputColorSpace)),v.push(I.customProgramCacheKey),v.join()}function M(I,v){I.push(v.precision),I.push(v.outputColorSpace),I.push(v.envMapMode),I.push(v.envMapCubeUVHeight),I.push(v.mapUv),I.push(v.alphaMapUv),I.push(v.lightMapUv),I.push(v.aoMapUv),I.push(v.bumpMapUv),I.push(v.normalMapUv),I.push(v.displacementMapUv),I.push(v.emissiveMapUv),I.push(v.metalnessMapUv),I.push(v.roughnessMapUv),I.push(v.anisotropyMapUv),I.push(v.clearcoatMapUv),I.push(v.clearcoatNormalMapUv),I.push(v.clearcoatRoughnessMapUv),I.push(v.iridescenceMapUv),I.push(v.iridescenceThicknessMapUv),I.push(v.sheenColorMapUv),I.push(v.sheenRoughnessMapUv),I.push(v.specularMapUv),I.push(v.specularColorMapUv),I.push(v.specularIntensityMapUv),I.push(v.transmissionMapUv),I.push(v.thicknessMapUv),I.push(v.combine),I.push(v.fogExp2),I.push(v.sizeAttenuation),I.push(v.morphTargetsCount),I.push(v.morphAttributeCount),I.push(v.numDirLights),I.push(v.numPointLights),I.push(v.numSpotLights),I.push(v.numSpotLightMaps),I.push(v.numHemiLights),I.push(v.numRectAreaLights),I.push(v.numDirLightShadows),I.push(v.numPointLightShadows),I.push(v.numSpotLightShadows),I.push(v.numSpotLightShadowsWithMaps),I.push(v.numLightProbes),I.push(v.shadowMapType),I.push(v.toneMapping),I.push(v.numClippingPlanes),I.push(v.numClipIntersection),I.push(v.depthPacking)}function S(I,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),I.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),I.push(o.mask)}function A(I){let v=x[I.type],q;if(v){let O=tn[v];q=Cu.clone(O.uniforms)}else q=I.uniforms;return q}function b(I,v){let q;for(let O=0,V=h.length;O<V;O++){let H=h[O];if(H.cacheKey===v){q=H,++q.usedTimes;break}}return q===void 0&&(q=new Tm(n,v,I,r),h.push(q)),q}function _(I){if(--I.usedTimes===0){let v=h.indexOf(I);h[v]=h[h.length-1],h.pop(),I.destroy()}}function w(I){l.remove(I)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:A,acquireProgram:b,releaseProgram:_,releaseShaderCache:w,programs:h,dispose:T}}function Pm(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Lm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function oc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lc(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,p,x,g,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,x,g,m){let f=a(u,d,p,x,g,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,x,g,m){let f=a(u,d,p,x,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Lm),i.length>1&&i.sort(d||oc),s.length>1&&s.sort(d||oc)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Um(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new lc,n.set(i,[a])):s>=r.length?(a=new lc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Dm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new zt};break;case"SpotLight":e={position:new U,direction:new U,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Nm(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Fm=0;function Bm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Vm(n){let t=new Dm,e=Nm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new de,a=new de;function o(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,x=0,g=0,m=0,f=0,M=0,S=0,A=0,b=0,_=0,w=0;c.sort(Bm);for(let I=0,v=c.length;I<v;I++){let q=c[I],O=q.color,V=q.intensity,H=q.distance,Z=q.shadow&&q.shadow.map?q.shadow.map.texture:null;if(q.isAmbientLight)h+=O.r*V,u+=O.g*V,d+=O.b*V;else if(q.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(q.sh.coefficients[G],V);w++}else if(q.isDirectionalLight){let G=t.get(q);if(G.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let $=q.shadow,z=e.get(q);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=q.shadow.matrix,M++}i.directional[p]=G,p++}else if(q.isSpotLight){let G=t.get(q);G.position.setFromMatrixPosition(q.matrixWorld),G.color.copy(O).multiplyScalar(V),G.distance=H,G.coneCos=Math.cos(q.angle),G.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),G.decay=q.decay,i.spot[g]=G;let $=q.shadow;if(q.map&&(i.spotLightMap[b]=q.map,b++,$.updateMatrices(q),q.castShadow&&_++),i.spotLightMatrix[g]=$.matrix,q.castShadow){let z=e.get(q);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.spotShadow[g]=z,i.spotShadowMap[g]=Z,A++}g++}else if(q.isRectAreaLight){let G=t.get(q);G.color.copy(O).multiplyScalar(V),G.halfWidth.set(q.width*.5,0,0),G.halfHeight.set(0,q.height*.5,0),i.rectArea[m]=G,m++}else if(q.isPointLight){let G=t.get(q);if(G.color.copy(q.color).multiplyScalar(q.intensity),G.distance=q.distance,G.decay=q.decay,q.castShadow){let $=q.shadow,z=e.get(q);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,i.pointShadow[x]=z,i.pointShadowMap[x]=Z,i.pointShadowMatrix[x]=q.shadow.matrix,S++}i.point[x]=G,x++}else if(q.isHemisphereLight){let G=t.get(q);G.skyColor.copy(q.color).multiplyScalar(V),G.groundColor.copy(q.groundColor).multiplyScalar(V),i.hemi[f]=G,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==p||T.pointLength!==x||T.spotLength!==g||T.rectAreaLength!==m||T.hemiLength!==f||T.numDirectionalShadows!==M||T.numPointShadows!==S||T.numSpotShadows!==A||T.numSpotMaps!==b||T.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=A+b-_,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=w,T.directionalLength=p,T.pointLength=x,T.spotLength=g,T.rectAreaLength=m,T.hemiLength=f,T.numDirectionalShadows=M,T.numPointShadows=S,T.numSpotShadows=A,T.numSpotMaps=b,T.numLightProbes=w,i.version=Fm++)}function l(c,h){let u=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let S=c[f];if(S.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(S.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function cc(n){let t=new Vm(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Om(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cc(n),t.set(s,[o])):r>=a.length?(o=new cc(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var oo=class extends ei{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lo=class extends ei{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zm=`uniform sampler2D shadow_pass;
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
}`;function Hm(n,t,e){let i=new es,s=new pt,r=new pt,a=new ue,o=new oo({depthPacking:Yh}),l=new lo,c={},h=e.maxTextureSize,u={[Un]:Ee,[Ee]:Un,[Ke]:Ke},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:km,fragmentShader:zm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Je;x.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Yt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let f=this.type;this.render=function(_,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let I=n.getRenderTarget(),v=n.getActiveCubeFace(),q=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Pn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=f!==pn&&this.type===pn,H=f===pn&&this.type!==pn;for(let Z=0,G=_.length;Z<G;Z++){let $=_[Z],z=$.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let it=z.getFrameExtents();if(s.multiply(it),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,z.mapSize.y=r.y)),z.map===null||V===!0||H===!0){let It=this.type!==pn?{minFilter:je,magFilter:je}:{};z.map!==null&&z.map.dispose(),z.map=new Cn(s.x,s.y,It),z.map.texture.name=$.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ht=z.getViewportCount();for(let It=0;It<ht;It++){let Ft=z.getViewport(It);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),O.viewport(a),z.updateMatrices($,It),i=z.getFrustum(),A(w,T,z.camera,$,this.type)}z.isPointLightShadow!==!0&&this.type===pn&&M(z,T),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(I,v,q)};function M(_,w){let T=t.update(g);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Cn(s.x,s.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(w,null,T,d,g,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(w,null,T,p,g,null)}function S(_,w,T,I){let v=null,q=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(q!==void 0)v=q;else if(v=T.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let O=v.uuid,V=w.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let Z=H[V];Z===void 0&&(Z=v.clone(),H[V]=Z,w.addEventListener("dispose",b)),v=Z}if(v.visible=w.visible,v.wireframe=w.wireframe,I===pn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=n.properties.get(v);O.light=T}return v}function A(_,w,T,I,v){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&v===pn)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);let V=t.update(_),H=_.material;if(Array.isArray(H)){let Z=V.groups;for(let G=0,$=Z.length;G<$;G++){let z=Z[G],it=H[z.materialIndex];if(it&&it.visible){let ht=S(_,it,I,v);_.onBeforeShadow(n,_,w,T,V,ht,z),n.renderBufferDirect(T,null,V,ht,_,z),_.onAfterShadow(n,_,w,T,V,ht,z)}}}else if(H.visible){let Z=S(_,H,I,v);_.onBeforeShadow(n,_,w,T,V,Z,null),n.renderBufferDirect(T,null,V,Z,_,null),_.onAfterShadow(n,_,w,T,V,Z,null)}}let O=_.children;for(let V=0,H=O.length;V<H;V++)A(O[V],w,T,I,v)}function b(_){_.target.removeEventListener("dispose",b);for(let T in c){let I=c[T],v=_.target.uuid;v in I&&(I[v].dispose(),delete I[v])}}}var Gm={[ha]:ua,[da]:ma,[fa]:ga,[Si]:pa,[ua]:ha,[ma]:da,[ga]:fa,[pa]:Si};function Wm(n,t){function e(){let R=!1,nt=new ue,k=null,K=new ue(0,0,0,0);return{setMask:function(lt){k!==lt&&!R&&(n.colorMask(lt,lt,lt,lt),k=lt)},setLocked:function(lt){R=lt},setClear:function(lt,at,Pt,he,Ce){Ce===!0&&(lt*=he,at*=he,Pt*=he),nt.set(lt,at,Pt,he),K.equals(nt)===!1&&(n.clearColor(lt,at,Pt,he),K.copy(nt))},reset:function(){R=!1,k=null,K.set(-1,0,0,0)}}}function i(){let R=!1,nt=!1,k=null,K=null,lt=null;return{setReversed:function(at){if(nt!==at){let Pt=t.get("EXT_clip_control");nt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);let he=lt;lt=null,this.setClear(he)}nt=at},getReversed:function(){return nt},setTest:function(at){at?st(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(at){k!==at&&!R&&(n.depthMask(at),k=at)},setFunc:function(at){if(nt&&(at=Gm[at]),K!==at){switch(at){case ha:n.depthFunc(n.NEVER);break;case ua:n.depthFunc(n.ALWAYS);break;case da:n.depthFunc(n.LESS);break;case Si:n.depthFunc(n.LEQUAL);break;case fa:n.depthFunc(n.EQUAL);break;case pa:n.depthFunc(n.GEQUAL);break;case ma:n.depthFunc(n.GREATER);break;case ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=at}},setLocked:function(at){R=at},setClear:function(at){lt!==at&&(nt&&(at=1-at),n.clearDepth(at),lt=at)},reset:function(){R=!1,k=null,K=null,lt=null,nt=!1}}}function s(){let R=!1,nt=null,k=null,K=null,lt=null,at=null,Pt=null,he=null,Ce=null;return{setTest:function(jt){R||(jt?st(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(jt){nt!==jt&&!R&&(n.stencilMask(jt),nt=jt)},setFunc:function(jt,He,rn){(k!==jt||K!==He||lt!==rn)&&(n.stencilFunc(jt,He,rn),k=jt,K=He,lt=rn)},setOp:function(jt,He,rn){(at!==jt||Pt!==He||he!==rn)&&(n.stencilOp(jt,He,rn),at=jt,Pt=He,he=rn)},setLocked:function(jt){R=jt},setClear:function(jt){Ce!==jt&&(n.clearStencil(jt),Ce=jt)},reset:function(){R=!1,nt=null,k=null,K=null,lt=null,at=null,Pt=null,he=null,Ce=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,M=null,S=null,A=null,b=null,_=null,w=new zt(0,0,0),T=0,I=!1,v=null,q=null,O=null,V=null,H=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=$>=1):z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=$>=2);let it=null,ht={},It=n.getParameter(n.SCISSOR_BOX),Ft=n.getParameter(n.VIEWPORT),Qt=new ue().fromArray(It),X=new ue().fromArray(Ft);function tt(R,nt,k,K){let lt=new Uint8Array(4),at=n.createTexture();n.bindTexture(R,at),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<k;Pt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(nt+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return at}let yt={};yt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(n.DEPTH_TEST),a.setFunc(Si),Vt(!1),Ot(ul),st(n.CULL_FACE),D(Pn);function st(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function wt(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function Rt(R,nt){return u[R]!==nt?(n.bindFramebuffer(R,nt),u[R]=nt,R===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=nt),R===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function Bt(R,nt){let k=p,K=!1;if(R){k=d.get(nt),k===void 0&&(k=[],d.set(nt,k));let lt=R.textures;if(k.length!==lt.length||k[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Pt=lt.length;at<Pt;at++)k[at]=n.COLOR_ATTACHMENT0+at;k.length=lt.length,K=!0}}else k[0]!==n.BACK&&(k[0]=n.BACK,K=!0);K&&n.drawBuffers(k)}function le(R){return x!==R?(n.useProgram(R),x=R,!0):!1}let Ht={[Kn]:n.FUNC_ADD,[yh]:n.FUNC_SUBTRACT,[Ch]:n.FUNC_REVERSE_SUBTRACT};Ht[vh]=n.MIN,Ht[_h]=n.MAX;let fe={[Ih]:n.ZERO,[Mh]:n.ONE,[bh]:n.SRC_COLOR,[la]:n.SRC_ALPHA,[Rh]:n.SRC_ALPHA_SATURATE,[Th]:n.DST_COLOR,[Eh]:n.DST_ALPHA,[Sh]:n.ONE_MINUS_SRC_COLOR,[ca]:n.ONE_MINUS_SRC_ALPHA,[qh]:n.ONE_MINUS_DST_COLOR,[wh]:n.ONE_MINUS_DST_ALPHA,[Ph]:n.CONSTANT_COLOR,[Lh]:n.ONE_MINUS_CONSTANT_COLOR,[Uh]:n.CONSTANT_ALPHA,[Dh]:n.ONE_MINUS_CONSTANT_ALPHA};function D(R,nt,k,K,lt,at,Pt,he,Ce,jt){if(R===Pn){g===!0&&(wt(n.BLEND),g=!1);return}if(g===!1&&(st(n.BLEND),g=!0),R!==xh){if(R!==m||jt!==I){if((f!==Kn||A!==Kn)&&(n.blendEquation(n.FUNC_ADD),f=Kn,A=Kn),jt)switch(R){case _i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dl:n.blendFunc(n.ONE,n.ONE);break;case fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case _i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}M=null,S=null,b=null,_=null,w.set(0,0,0),T=0,m=R,I=jt}return}lt=lt||nt,at=at||k,Pt=Pt||K,(nt!==f||lt!==A)&&(n.blendEquationSeparate(Ht[nt],Ht[lt]),f=nt,A=lt),(k!==M||K!==S||at!==b||Pt!==_)&&(n.blendFuncSeparate(fe[k],fe[K],fe[at],fe[Pt]),M=k,S=K,b=at,_=Pt),(he.equals(w)===!1||Ce!==T)&&(n.blendColor(he.r,he.g,he.b,Ce),w.copy(he),T=Ce),m=R,I=!1}function Ne(R,nt){R.side===Ke?wt(n.CULL_FACE):st(n.CULL_FACE);let k=R.side===Ee;nt&&(k=!k),Vt(k),R.blending===_i&&R.transparent===!1?D(Pn):D(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let K=R.stencilWrite;o.setTest(K),K&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ee(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(R){v!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),v=R)}function Ot(R){R!==mh?(st(n.CULL_FACE),R!==q&&(R===ul?n.cullFace(n.BACK):R===gh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),q=R}function bt(R){R!==O&&(G&&n.lineWidth(R),O=R)}function ee(R,nt,k){R?(st(n.POLYGON_OFFSET_FILL),(V!==nt||H!==k)&&(n.polygonOffset(nt,k),V=nt,H=k)):wt(n.POLYGON_OFFSET_FILL)}function Mt(R){R?st(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function E(R){R===void 0&&(R=n.TEXTURE0+Z-1),it!==R&&(n.activeTexture(R),it=R)}function y(R,nt,k){k===void 0&&(it===null?k=n.TEXTURE0+Z-1:k=it);let K=ht[k];K===void 0&&(K={type:void 0,texture:void 0},ht[k]=K),(K.type!==R||K.texture!==nt)&&(it!==k&&(n.activeTexture(k),it=k),n.bindTexture(R,nt||yt[R]),K.type=R,K.texture=nt)}function N(){let R=ht[it];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function W(){try{n.texSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ct(){try{n.texSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Gt(){try{n.texStorage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{n.texStorage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function St(){try{n.texImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Tt(R){Qt.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),Qt.copy(R))}function ft(R){X.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),X.copy(R))}function kt(R,nt){let k=c.get(nt);k===void 0&&(k=new WeakMap,c.set(nt,k));let K=k.get(R);K===void 0&&(K=n.getUniformBlockIndex(nt,R.name),k.set(R,K))}function Dt(R,nt){let K=c.get(nt).get(R);l.get(nt)!==K&&(n.uniformBlockBinding(nt,K,R.__bindingPointIndex),l.set(nt,K))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},it=null,ht={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,M=null,S=null,A=null,b=null,_=null,w=new zt(0,0,0),T=0,I=!1,v=null,q=null,O=null,V=null,H=null,Qt.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:wt,bindFramebuffer:Rt,drawBuffers:Bt,useProgram:le,setBlending:D,setMaterial:Ne,setFlipSided:Vt,setCullFace:Ot,setLineWidth:bt,setPolygonOffset:ee,setScissorTest:Mt,activeTexture:E,bindTexture:y,unbindTexture:N,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:dt,texImage3D:St,updateUBOMapping:kt,uniformBlockBinding:Dt,texStorage2D:Gt,texStorage3D:J,texSubImage2D:W,texSubImage3D:Ct,compressedTexSubImage2D:rt,compressedTexSubImage3D:ut,scissor:Tt,viewport:ft,reset:$t}}function hc(n,t,e,i){let s=Xm(i);switch(e){case vc:return n*t;case Ic:return n*t;case Mc:return n*t*2;case bc:return n*t/s.components*s.byteLength;case No:return n*t/s.components*s.byteLength;case Sc:return n*t*2/s.components*s.byteLength;case Fo:return n*t*2/s.components*s.byteLength;case _c:return n*t*3/s.components*s.byteLength;case Ze:return n*t*4/s.components*s.byteLength;case Bo:return n*t*4/s.components*s.byteLength;case Bs:case Vs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Os:case ks:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _a:case Ma:return Math.max(n,16)*Math.max(t,8)/4;case va:case Ia:return Math.max(n,8)*Math.max(t,8)/2;case ba:case Sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zs:case za:case Ha:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ec:case Ga:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wa:case Xa:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(n){switch(n){case yn:case xc:return{byteLength:1,components:1};case $i:case yc:case as:return{byteLength:2,components:1};case Uo:case Do:return{byteLength:2,components:4};case $n:case Lo:case gn:return{byteLength:4,components:1};case Cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ym(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,y){return p?new OffscreenCanvas(E,y):Ws("canvas")}function g(E,y,N){let Y=1,j=Mt(E);if((j.width>N||j.height>N)&&(Y=N/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let W=Math.floor(Y*j.width),Ct=Math.floor(Y*j.height);u===void 0&&(u=x(W,Ct));let rt=y?x(W,Ct):u;return rt.width=W,rt.height=Ct,rt.getContext("2d").drawImage(E,0,0,W,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+W+"x"+Ct+")."),rt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){n.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,y,N,Y,j=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let W=y;if(y===n.RED&&(N===n.FLOAT&&(W=n.R32F),N===n.HALF_FLOAT&&(W=n.R16F),N===n.UNSIGNED_BYTE&&(W=n.R8)),y===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(W=n.R8UI),N===n.UNSIGNED_SHORT&&(W=n.R16UI),N===n.UNSIGNED_INT&&(W=n.R32UI),N===n.BYTE&&(W=n.R8I),N===n.SHORT&&(W=n.R16I),N===n.INT&&(W=n.R32I)),y===n.RG&&(N===n.FLOAT&&(W=n.RG32F),N===n.HALF_FLOAT&&(W=n.RG16F),N===n.UNSIGNED_BYTE&&(W=n.RG8)),y===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(W=n.RG8UI),N===n.UNSIGNED_SHORT&&(W=n.RG16UI),N===n.UNSIGNED_INT&&(W=n.RG32UI),N===n.BYTE&&(W=n.RG8I),N===n.SHORT&&(W=n.RG16I),N===n.INT&&(W=n.RG32I)),y===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(W=n.RGB8UI),N===n.UNSIGNED_SHORT&&(W=n.RGB16UI),N===n.UNSIGNED_INT&&(W=n.RGB32UI),N===n.BYTE&&(W=n.RGB8I),N===n.SHORT&&(W=n.RGB16I),N===n.INT&&(W=n.RGB32I)),y===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),N===n.UNSIGNED_INT&&(W=n.RGBA32UI),N===n.BYTE&&(W=n.RGBA8I),N===n.SHORT&&(W=n.RGBA16I),N===n.INT&&(W=n.RGBA32I)),y===n.RGB&&N===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),y===n.RGBA){let Ct=j?mr:Wt.getTransfer(Y);N===n.FLOAT&&(W=n.RGBA32F),N===n.HALF_FLOAT&&(W=n.RGBA16F),N===n.UNSIGNED_BYTE&&(W=Ct===Jt?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function A(E,y){let N;return E?y===null||y===$n||y===Ti?N=n.DEPTH24_STENCIL8:y===gn?N=n.DEPTH32F_STENCIL8:y===$i&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===$n||y===Ti?N=n.DEPTH_COMPONENT24:y===gn?N=n.DEPTH_COMPONENT32F:y===$i&&(N=n.DEPTH_COMPONENT16),N}function b(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==je&&E.minFilter!==en?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function _(E){let y=E.target;y.removeEventListener("dispose",_),T(y),y.isVideoTexture&&h.delete(y)}function w(E){let y=E.target;y.removeEventListener("dispose",w),v(y)}function T(E){let y=i.get(E);if(y.__webglInit===void 0)return;let N=E.source,Y=d.get(N);if(Y){let j=Y[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&I(E),Object.keys(Y).length===0&&d.delete(N)}i.remove(E)}function I(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let N=E.source,Y=d.get(N);delete Y[y.__cacheKey],a.memory.textures--}function v(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let j=0;j<y.__webglFramebuffer[Y].length;j++)n.deleteFramebuffer(y.__webglFramebuffer[Y][j]);else n.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)n.deleteFramebuffer(y.__webglFramebuffer[Y]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let N=E.textures;for(let Y=0,j=N.length;Y<j;Y++){let W=i.get(N[Y]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove(N[Y])}i.remove(E)}let q=0;function O(){q=0}function V(){let E=q;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function H(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Z(E,y){let N=i.get(E);if(E.isVideoTexture&&bt(E),E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(N,E,y);return}}e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+y)}function G(E,y){let N=i.get(E);if(E.version>0&&N.__version!==E.version){X(N,E,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+y)}function $(E,y){let N=i.get(E);if(E.version>0&&N.__version!==E.version){X(N,E,y);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+y)}function z(E,y){let N=i.get(E);if(E.version>0&&N.__version!==E.version){tt(N,E,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+y)}let it={[ya]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[Ca]:n.MIRRORED_REPEAT},ht={[je]:n.NEAREST,[Wh]:n.NEAREST_MIPMAP_NEAREST,[ms]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[wr]:n.LINEAR_MIPMAP_NEAREST,[Qn]:n.LINEAR_MIPMAP_LINEAR},It={[Zh]:n.NEVER,[eu]:n.ALWAYS,[jh]:n.LESS,[Tc]:n.LEQUAL,[Jh]:n.EQUAL,[tu]:n.GEQUAL,[Qh]:n.GREATER,[$h]:n.NOTEQUAL};function Ft(E,y){if(y.type===gn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===en||y.magFilter===wr||y.magFilter===ms||y.magFilter===Qn||y.minFilter===en||y.minFilter===wr||y.minFilter===ms||y.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,it[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,it[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,it[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ht[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ht[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,It[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===je||y.minFilter!==ms&&y.minFilter!==Qn||y.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Qt(E,y){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",_));let Y=y.source,j=d.get(Y);j===void 0&&(j={},d.set(Y,j));let W=H(y);if(W!==E.__cacheKey){j[W]===void 0&&(j[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,N=!0),j[W].usedTimes++;let Ct=j[E.__cacheKey];Ct!==void 0&&(j[E.__cacheKey].usedTimes--,Ct.usedTimes===0&&I(y)),E.__cacheKey=W,E.__webglTexture=j[W].texture}return N}function X(E,y,N){let Y=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=n.TEXTURE_3D);let j=Qt(E,y),W=y.source;e.bindTexture(Y,E.__webglTexture,n.TEXTURE0+N);let Ct=i.get(W);if(W.version!==Ct.__version||j===!0){e.activeTexture(n.TEXTURE0+N);let rt=Wt.getPrimaries(Wt.workingColorSpace),ut=y.colorSpace===Rn?null:Wt.getPrimaries(y.colorSpace),Gt=y.colorSpace===Rn||rt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let J=g(y.image,!1,s.maxTextureSize);J=ee(y,J);let dt=r.convert(y.format,y.colorSpace),St=r.convert(y.type),Tt=S(y.internalFormat,dt,St,y.colorSpace,y.isVideoTexture);Ft(Y,y);let ft,kt=y.mipmaps,Dt=y.isVideoTexture!==!0,$t=Ct.__version===void 0||j===!0,R=W.dataReady,nt=b(y,J);if(y.isDepthTexture)Tt=A(y.format===qi,y.type),$t&&(Dt?e.texStorage2D(n.TEXTURE_2D,1,Tt,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,Tt,J.width,J.height,0,dt,St,null));else if(y.isDataTexture)if(kt.length>0){Dt&&$t&&e.texStorage2D(n.TEXTURE_2D,nt,Tt,kt[0].width,kt[0].height);for(let k=0,K=kt.length;k<K;k++)ft=kt[k],Dt?R&&e.texSubImage2D(n.TEXTURE_2D,k,0,0,ft.width,ft.height,dt,St,ft.data):e.texImage2D(n.TEXTURE_2D,k,Tt,ft.width,ft.height,0,dt,St,ft.data);y.generateMipmaps=!1}else Dt?($t&&e.texStorage2D(n.TEXTURE_2D,nt,Tt,J.width,J.height),R&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,J.width,J.height,dt,St,J.data)):e.texImage2D(n.TEXTURE_2D,0,Tt,J.width,J.height,0,dt,St,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Dt&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Tt,kt[0].width,kt[0].height,J.depth);for(let k=0,K=kt.length;k<K;k++)if(ft=kt[k],y.format!==Ze)if(dt!==null)if(Dt){if(R)if(y.layerUpdates.size>0){let lt=hc(ft.width,ft.height,y.format,y.type);for(let at of y.layerUpdates){let Pt=ft.data.subarray(at*lt/ft.data.BYTES_PER_ELEMENT,(at+1)*lt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,k,0,0,at,ft.width,ft.height,1,dt,Pt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,k,0,0,0,ft.width,ft.height,J.depth,dt,ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,k,Tt,ft.width,ft.height,J.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?R&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,k,0,0,0,ft.width,ft.height,J.depth,dt,St,ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,k,Tt,ft.width,ft.height,J.depth,0,dt,St,ft.data)}else{Dt&&$t&&e.texStorage2D(n.TEXTURE_2D,nt,Tt,kt[0].width,kt[0].height);for(let k=0,K=kt.length;k<K;k++)ft=kt[k],y.format!==Ze?dt!==null?Dt?R&&e.compressedTexSubImage2D(n.TEXTURE_2D,k,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(n.TEXTURE_2D,k,Tt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?R&&e.texSubImage2D(n.TEXTURE_2D,k,0,0,ft.width,ft.height,dt,St,ft.data):e.texImage2D(n.TEXTURE_2D,k,Tt,ft.width,ft.height,0,dt,St,ft.data)}else if(y.isDataArrayTexture)if(Dt){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Tt,J.width,J.height,J.depth),R)if(y.layerUpdates.size>0){let k=hc(J.width,J.height,y.format,y.type);for(let K of y.layerUpdates){let lt=J.data.subarray(K*k/J.data.BYTES_PER_ELEMENT,(K+1)*k/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,J.width,J.height,1,dt,St,lt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,St,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,J.width,J.height,J.depth,0,dt,St,J.data);else if(y.isData3DTexture)Dt?($t&&e.texStorage3D(n.TEXTURE_3D,nt,Tt,J.width,J.height,J.depth),R&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,St,J.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,J.width,J.height,J.depth,0,dt,St,J.data);else if(y.isFramebufferTexture){if($t)if(Dt)e.texStorage2D(n.TEXTURE_2D,nt,Tt,J.width,J.height);else{let k=J.width,K=J.height;for(let lt=0;lt<nt;lt++)e.texImage2D(n.TEXTURE_2D,lt,Tt,k,K,0,dt,St,null),k>>=1,K>>=1}}else if(kt.length>0){if(Dt&&$t){let k=Mt(kt[0]);e.texStorage2D(n.TEXTURE_2D,nt,Tt,k.width,k.height)}for(let k=0,K=kt.length;k<K;k++)ft=kt[k],Dt?R&&e.texSubImage2D(n.TEXTURE_2D,k,0,0,dt,St,ft):e.texImage2D(n.TEXTURE_2D,k,Tt,dt,St,ft);y.generateMipmaps=!1}else if(Dt){if($t){let k=Mt(J);e.texStorage2D(n.TEXTURE_2D,nt,Tt,k.width,k.height)}R&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,St,J)}else e.texImage2D(n.TEXTURE_2D,0,Tt,dt,St,J);m(y)&&f(Y),Ct.__version=W.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function tt(E,y,N){if(y.image.length!==6)return;let Y=Qt(E,y),j=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+N);let W=i.get(j);if(j.version!==W.__version||Y===!0){e.activeTexture(n.TEXTURE0+N);let Ct=Wt.getPrimaries(Wt.workingColorSpace),rt=y.colorSpace===Rn?null:Wt.getPrimaries(y.colorSpace),ut=y.colorSpace===Rn||Ct===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Gt=y.isCompressedTexture||y.image[0].isCompressedTexture,J=y.image[0]&&y.image[0].isDataTexture,dt=[];for(let K=0;K<6;K++)!Gt&&!J?dt[K]=g(y.image[K],!0,s.maxCubemapSize):dt[K]=J?y.image[K].image:y.image[K],dt[K]=ee(y,dt[K]);let St=dt[0],Tt=r.convert(y.format,y.colorSpace),ft=r.convert(y.type),kt=S(y.internalFormat,Tt,ft,y.colorSpace),Dt=y.isVideoTexture!==!0,$t=W.__version===void 0||Y===!0,R=j.dataReady,nt=b(y,St);Ft(n.TEXTURE_CUBE_MAP,y);let k;if(Gt){Dt&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,nt,kt,St.width,St.height);for(let K=0;K<6;K++){k=dt[K].mipmaps;for(let lt=0;lt<k.length;lt++){let at=k[lt];y.format!==Ze?Tt!==null?Dt?R&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,0,0,at.width,at.height,Tt,at.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,kt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,0,0,at.width,at.height,Tt,ft,at.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt,kt,at.width,at.height,0,Tt,ft,at.data)}}}else{if(k=y.mipmaps,Dt&&$t){k.length>0&&nt++;let K=Mt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,nt,kt,K.width,K.height)}for(let K=0;K<6;K++)if(J){Dt?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,dt[K].width,dt[K].height,Tt,ft,dt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,kt,dt[K].width,dt[K].height,0,Tt,ft,dt[K].data);for(let lt=0;lt<k.length;lt++){let Pt=k[lt].image[K].image;Dt?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,0,0,Pt.width,Pt.height,Tt,ft,Pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,kt,Pt.width,Pt.height,0,Tt,ft,Pt.data)}}else{Dt?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Tt,ft,dt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,kt,Tt,ft,dt[K]);for(let lt=0;lt<k.length;lt++){let at=k[lt];Dt?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,0,0,Tt,ft,at.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt+1,kt,Tt,ft,at.image[K])}}}m(y)&&f(n.TEXTURE_CUBE_MAP),W.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function yt(E,y,N,Y,j,W){let Ct=r.convert(N.format,N.colorSpace),rt=r.convert(N.type),ut=S(N.internalFormat,Ct,rt,N.colorSpace),Gt=i.get(y),J=i.get(N);if(J.__renderTarget=y,!Gt.__hasExternalTextures){let dt=Math.max(1,y.width>>W),St=Math.max(1,y.height>>W);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,W,ut,dt,St,y.depth,0,Ct,rt,null):e.texImage2D(j,W,ut,dt,St,0,Ct,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Ot(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,j,J.__webglTexture,0,Vt(y)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,j,J.__webglTexture,W),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(E,y,N){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let Y=y.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,W=A(y.stencilBuffer,j),Ct=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=Vt(y);Ot(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,W,y.width,y.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,W,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,W,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,E)}else{let Y=y.textures;for(let j=0;j<Y.length;j++){let W=Y[j],Ct=r.convert(W.format,W.colorSpace),rt=r.convert(W.type),ut=S(W.internalFormat,Ct,rt,W.colorSpace),Gt=Vt(y);N&&Ot(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,ut,y.width,y.height):Ot(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt,ut,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ut,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let j=Y.__webglTexture,W=Vt(y);if(y.depthTexture.format===Ii)Ot(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(y.depthTexture.format===qi)Ot(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Rt(E){let y=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=Y}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");wt(y.__webglFramebuffer,E)}else if(N){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=n.createRenderbuffer(),st(y.__webglDepthbuffer[Y],E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,W)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),st(y.__webglDepthbuffer,E,!1);else{let Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,j)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(E,y,N){let Y=i.get(E);y!==void 0&&yt(Y.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Rt(E)}function le(E){let y=E.texture,N=i.get(E),Y=i.get(y);E.addEventListener("dispose",w);let j=E.textures,W=E.isWebGLCubeRenderTarget===!0,Ct=j.length>1;if(Ct||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=y.version,a.memory.textures++),W){N.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[rt]=[];for(let ut=0;ut<y.mipmaps.length;ut++)N.__webglFramebuffer[rt][ut]=n.createFramebuffer()}else N.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let rt=0;rt<y.mipmaps.length;rt++)N.__webglFramebuffer[rt]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let rt=0,ut=j.length;rt<ut;rt++){let Gt=i.get(j[rt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&Ot(E)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let rt=0;rt<j.length;rt++){let ut=j[rt];N.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[rt]);let Gt=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),dt=S(ut.internalFormat,Gt,J,ut.colorSpace,E.isXRRenderTarget===!0),St=Vt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,St,dt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,N.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),st(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,y);for(let rt=0;rt<6;rt++)if(y.mipmaps&&y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)yt(N.__webglFramebuffer[rt][ut],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ut);else yt(N.__webglFramebuffer[rt],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(y)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let rt=0,ut=j.length;rt<ut;rt++){let Gt=j[rt],J=i.get(Gt);e.bindTexture(n.TEXTURE_2D,J.__webglTexture),Ft(n.TEXTURE_2D,Gt),yt(N.__webglFramebuffer,E,Gt,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,0),m(Gt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(rt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Ft(rt,y),y.mipmaps&&y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)yt(N.__webglFramebuffer[ut],E,y,n.COLOR_ATTACHMENT0,rt,ut);else yt(N.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,rt,0);m(y)&&f(rt),e.unbindTexture()}E.depthBuffer&&Rt(E)}function Ht(E){let y=E.textures;for(let N=0,Y=y.length;N<Y;N++){let j=y[N];if(m(j)){let W=M(E),Ct=i.get(j).__webglTexture;e.bindTexture(W,Ct),f(W),e.unbindTexture()}}}let fe=[],D=[];function Ne(E){if(E.samples>0){if(Ot(E)===!1){let y=E.textures,N=E.width,Y=E.height,j=n.COLOR_BUFFER_BIT,W=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(E),rt=y.length>1;if(rt)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[ut]);let Gt=i.get(y[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,N,Y,0,0,N,Y,j,n.NEAREST),l===!0&&(fe.length=0,D.length=0,fe.push(n.COLOR_ATTACHMENT0+ut),E.depthBuffer&&E.resolveDepthBuffer===!1&&(fe.push(W),D.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[ut]);let Gt=i.get(y[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Vt(E){return Math.min(s.maxSamples,E.samples)}function Ot(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function bt(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function ee(E,y){let N=E.colorSpace,Y=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==Di&&N!==Rn&&(Wt.getTransfer(N)===Jt?(Y!==Ze||j!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}function Mt(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=z,this.rebindTextures=Bt,this.setupRenderTarget=le,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ot}function Km(n,t){function e(i,s=Rn){let r,a=Wt.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===Uo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Do)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xc)return n.BYTE;if(i===yc)return n.SHORT;if(i===$i)return n.UNSIGNED_SHORT;if(i===Lo)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===gn)return n.FLOAT;if(i===as)return n.HALF_FLOAT;if(i===vc)return n.ALPHA;if(i===_c)return n.RGB;if(i===Ze)return n.RGBA;if(i===Ic)return n.LUMINANCE;if(i===Mc)return n.LUMINANCE_ALPHA;if(i===Ii)return n.DEPTH_COMPONENT;if(i===qi)return n.DEPTH_STENCIL;if(i===bc)return n.RED;if(i===No)return n.RED_INTEGER;if(i===Sc)return n.RG;if(i===Fo)return n.RG_INTEGER;if(i===Bo)return n.RGBA_INTEGER;if(i===Bs||i===Vs||i===Os||i===ks)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Os)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===va||i===_a||i===Ia||i===Ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ba||i===Sa||i===Ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ba||i===Sa)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ea)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wa||i===Ta||i===qa||i===Ra||i===Pa||i===La||i===Ua||i===Da||i===Na||i===Fa||i===Ba||i===Va||i===Oa||i===ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ta)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ra)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===La)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ua)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Da)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Na)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ba)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Va)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ka)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zs||i===za||i===Ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zs)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===Ga||i===Wa||i===Xa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zs)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ti?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var co=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ue=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jm=`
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

}`,ho=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new sn({vertexShader:jm,fragmentShader:Jm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uo=class extends Dn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,x=null,g=new ho,m=e.getContextAttributes(),f=null,M=null,S=[],A=[],b=new pt,_=null,w=new Le;w.viewport=new ue;let T=new Le;T.viewport=new ue;let I=[w,T],v=new co,q=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=S[X];return tt===void 0&&(tt=new ji,S[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=S[X];return tt===void 0&&(tt=new ji,S[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=S[X];return tt===void 0&&(tt=new ji,S[X]=tt),tt.getHandSpace()};function V(X){let tt=A.indexOf(X.inputSource);if(tt===-1)return;let yt=S[tt];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||a),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let X=0;X<S.length;X++){let tt=A[X];tt!==null&&(A[X]=null,S[X].disconnect(tt))}q=null,O=null,g.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,M=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Cn(p.framebufferWidth,p.framebufferHeight,{format:Ze,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,yt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?qi:Ii,yt=m.stencil?Ti:$n);let wt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Cn(d.textureWidth,d.textureHeight,{format:Ze,type:yn,depthTexture:new nr(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(X){for(let tt=0;tt<X.removed.length;tt++){let yt=X.removed[tt],st=A.indexOf(yt);st>=0&&(A[st]=null,S[st].disconnect(yt))}for(let tt=0;tt<X.added.length;tt++){let yt=X.added[tt],st=A.indexOf(yt);if(st===-1){for(let Rt=0;Rt<S.length;Rt++)if(Rt>=A.length){A.push(yt),st=Rt;break}else if(A[Rt]===null){A[Rt]=yt,st=Rt;break}if(st===-1)break}let wt=S[st];wt&&wt.connect(yt)}}let G=new U,$=new U;function z(X,tt,yt){G.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(yt.matrixWorld);let st=G.distanceTo($),wt=tt.projectionMatrix.elements,Rt=yt.projectionMatrix.elements,Bt=wt[14]/(wt[10]-1),le=wt[14]/(wt[10]+1),Ht=(wt[9]+1)/wt[5],fe=(wt[9]-1)/wt[5],D=(wt[8]-1)/wt[0],Ne=(Rt[8]+1)/Rt[0],Vt=Bt*D,Ot=Bt*Ne,bt=st/(-D+Ne),ee=bt*-D;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ee),X.translateZ(bt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),wt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Mt=Bt+bt,E=le+bt,y=Vt-ee,N=Ot+(st-ee),Y=Ht*le/E*Mt,j=fe*le/E*Mt;X.projectionMatrix.makePerspective(y,N,Y,j,Mt,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,yt=X.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),v.near=T.near=w.near=tt,v.far=T.far=w.far=yt,(q!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),q=v.near,O=v.far),w.layers.mask=X.layers.mask|2,T.layers.mask=X.layers.mask|4,v.layers.mask=w.layers.mask|T.layers.mask;let st=X.parent,wt=v.cameras;it(v,st);for(let Rt=0;Rt<wt.length;Rt++)it(wt[Rt],st);wt.length===2?z(v,w,T):v.projectionMatrix.copy(w.projectionMatrix),ht(X,v,st)};function ht(X,tt,yt){yt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ka*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let It=null;function Ft(X,tt){if(h=tt.getViewerPose(c||a),x=tt,h!==null){let yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let st=!1;yt.length!==v.cameras.length&&(v.cameras.length=0,st=!0);for(let Rt=0;Rt<yt.length;Rt++){let Bt=yt[Rt],le=null;if(p!==null)le=p.getViewport(Bt);else{let fe=u.getViewSubImage(d,Bt);le=fe.viewport,Rt===0&&(t.setRenderTargetTextures(M,fe.colorTexture,d.ignoreDepthValues?void 0:fe.depthStencilTexture),t.setRenderTarget(M))}let Ht=I[Rt];Ht===void 0&&(Ht=new Le,Ht.layers.enable(Rt),Ht.viewport=new ue,I[Rt]=Ht),Ht.matrix.fromArray(Bt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Bt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(le.x,le.y,le.width,le.height),Rt===0&&(v.matrix.copy(Ht.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),st===!0&&v.cameras.push(Ht)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let Rt=u.getDepthInformation(yt[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(t,Rt,s.renderState)}}for(let yt=0;yt<S.length;yt++){let st=A[yt],wt=S[yt];st!==null&&wt!==void 0&&wt.update(st,tt,c||a)}It&&It(X,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),x=null}let Qt=new Lc;Qt.setAnimationLoop(Ft),this.setAnimationLoop=function(X){It=X},this.dispose=function(){}}},Xn=new nn,Qm=new de;function $m(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Pc(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,S,A){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,A)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ee&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ee&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=t.get(f),S=M.envMap,A=M.envMapRotation;S&&(m.envMap.value=S,Xn.copy(A),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),m.envMapRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(Xn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ee&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tg(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let A=S.program;i.uniformBlockBinding(M,A)}function c(M,S){let A=s[M.id];A===void 0&&(x(M),A=h(M),s[M.id]=A,M.addEventListener("dispose",m));let b=S.program;i.updateUBOMapping(M,b);let _=t.render.frame;r[M.id]!==_&&(d(M),r[M.id]=_)}function h(M){let S=u();M.__bindingPointIndex=S;let A=n.createBuffer(),b=M.__size,_=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,A),A}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=s[M.id],A=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let _=0,w=A.length;_<w;_++){let T=Array.isArray(A[_])?A[_]:[A[_]];for(let I=0,v=T.length;I<v;I++){let q=T[I];if(p(q,_,I,b)===!0){let O=q.__offset,V=Array.isArray(q.value)?q.value:[q.value],H=0;for(let Z=0;Z<V.length;Z++){let G=V[Z],$=g(G);typeof G=="number"||typeof G=="boolean"?(q.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,O+H,q.__data)):G.isMatrix3?(q.__data[0]=G.elements[0],q.__data[1]=G.elements[1],q.__data[2]=G.elements[2],q.__data[3]=0,q.__data[4]=G.elements[3],q.__data[5]=G.elements[4],q.__data[6]=G.elements[5],q.__data[7]=0,q.__data[8]=G.elements[6],q.__data[9]=G.elements[7],q.__data[10]=G.elements[8],q.__data[11]=0):(G.toArray(q.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,q.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,S,A,b){let _=M.value,w=S+"_"+A;if(b[w]===void 0)return typeof _=="number"||typeof _=="boolean"?b[w]=_:b[w]=_.clone(),!0;{let T=b[w];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return b[w]=_,!0}else if(T.equals(_)===!1)return T.copy(_),!0}return!1}function x(M){let S=M.uniforms,A=0,b=16;for(let w=0,T=S.length;w<T;w++){let I=Array.isArray(S[w])?S[w]:[S[w]];for(let v=0,q=I.length;v<q;v++){let O=I[v],V=Array.isArray(O.value)?O.value:[O.value];for(let H=0,Z=V.length;H<Z;H++){let G=V[H],$=g(G),z=A%b,it=z%$.boundary,ht=z+it;A+=it,ht!==0&&b-ht<$.storage&&(A+=b-ht),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=A,A+=$.storage}}}let _=A%b;return _>0&&(A+=b-_),M.__size=A,M.__cache={},this}function g(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let A=a.indexOf(S.__bindingPointIndex);a.splice(A,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ir=class{constructor(t={}){let{canvas:e=iu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=Ln,this.toneMappingExposure=1;let A=this,b=!1,_=0,w=0,T=null,I=-1,v=null,q=new ue,O=new ue,V=null,H=new zt(0),Z=0,G=e.width,$=e.height,z=1,it=null,ht=null,It=new ue(0,0,G,$),Ft=new ue(0,0,G,$),Qt=!1,X=new es,tt=!1,yt=!1,st=new de,wt=new de,Rt=new U,Bt=new ue,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function fe(){return T===null?z:1}let D=i;function Ne(C,P){return e.getContext(C,P)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Po}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",at,!1),D===null){let P="webgl2";if(D=Ne(P,C),D===null)throw Ne(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Vt,Ot,bt,ee,Mt,E,y,N,Y,j,W,Ct,rt,ut,Gt,J,dt,St,Tt,ft,kt,Dt,$t,R;function nt(){Vt=new gp(D),Vt.init(),Dt=new Km(D,Vt),Ot=new hp(D,Vt,t,Dt),bt=new Wm(D,Vt),Ot.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),ee=new yp(D),Mt=new Pm,E=new Ym(D,Vt,bt,Mt,Ot,Dt,ee),y=new dp(A),N=new mp(A),Y=new bu(D),$t=new lp(D,Y),j=new Ap(D,Y,ee,$t),W=new vp(D,j,Y,ee),Tt=new Cp(D,Ot,E),J=new up(Mt),Ct=new Rm(A,y,N,Vt,Ot,$t,J),rt=new $m(A,Mt),ut=new Um,Gt=new Om(Vt),St=new op(A,y,N,bt,W,p,l),dt=new Hm(A,W,Ot),R=new tg(D,ee,Ot,bt),ft=new cp(D,Vt,ee),kt=new xp(D,Vt,ee),ee.programs=Ct.programs,A.capabilities=Ot,A.extensions=Vt,A.properties=Mt,A.renderLists=ut,A.shadowMap=dt,A.state=bt,A.info=ee}nt();let k=new uo(A,D);this.xr=k,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Vt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Vt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(G,$,!1))},this.getSize=function(C){return C.set(G,$)},this.setSize=function(C,P,F=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,$=P,e.width=Math.floor(C*z),e.height=Math.floor(P*z),F===!0&&(e.style.width=C+"px",e.style.height=P+"px"),this.setViewport(0,0,C,P)},this.getDrawingBufferSize=function(C){return C.set(G*z,$*z).floor()},this.setDrawingBufferSize=function(C,P,F){G=C,$=P,z=F,e.width=Math.floor(C*F),e.height=Math.floor(P*F),this.setViewport(0,0,C,P)},this.getCurrentViewport=function(C){return C.copy(q)},this.getViewport=function(C){return C.copy(It)},this.setViewport=function(C,P,F,B){C.isVector4?It.set(C.x,C.y,C.z,C.w):It.set(C,P,F,B),bt.viewport(q.copy(It).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(Ft)},this.setScissor=function(C,P,F,B){C.isVector4?Ft.set(C.x,C.y,C.z,C.w):Ft.set(C,P,F,B),bt.scissor(O.copy(Ft).multiplyScalar(z).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(C){bt.setScissorTest(Qt=C)},this.setOpaqueSort=function(C){it=C},this.setTransparentSort=function(C){ht=C},this.getClearColor=function(C){return C.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(C=!0,P=!0,F=!0){let B=0;if(C){let L=!1;if(T!==null){let Q=T.texture.format;L=Q===Bo||Q===Fo||Q===No}if(L){let Q=T.texture.type,ot=Q===yn||Q===$n||Q===$i||Q===Ti||Q===Uo||Q===Do,gt=St.getClearColor(),At=St.getClearAlpha(),qt=gt.r,Lt=gt.g,xt=gt.b;ot?(x[0]=qt,x[1]=Lt,x[2]=xt,x[3]=At,D.clearBufferuiv(D.COLOR,0,x)):(g[0]=qt,g[1]=Lt,g[2]=xt,g[3]=At,D.clearBufferiv(D.COLOR,0,g))}else B|=D.COLOR_BUFFER_BIT}P&&(B|=D.DEPTH_BUFFER_BIT),F&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ut.dispose(),Gt.dispose(),Mt.dispose(),y.dispose(),N.dispose(),W.dispose(),$t.dispose(),R.dispose(),Ct.dispose(),k.dispose(),k.removeEventListener("sessionstart",Jo),k.removeEventListener("sessionend",Qo),Vn.stop()};function K(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=ee.autoReset,P=dt.enabled,F=dt.autoUpdate,B=dt.needsUpdate,L=dt.type;nt(),ee.autoReset=C,dt.enabled=P,dt.autoUpdate=F,dt.needsUpdate=B,dt.type=L}function at(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Pt(C){let P=C.target;P.removeEventListener("dispose",Pt),he(P)}function he(C){Ce(C),Mt.remove(C)}function Ce(C){let P=Mt.get(C).programs;P!==void 0&&(P.forEach(function(F){Ct.releaseProgram(F)}),C.isShaderMaterial&&Ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,P,F,B,L,Q){P===null&&(P=le);let ot=L.isMesh&&L.matrixWorld.determinant()<0,gt=lh(C,P,F,B,L);bt.setMaterial(B,ot);let At=F.index,qt=1;if(B.wireframe===!0){if(At=j.getWireframeAttribute(F),At===void 0)return;qt=2}let Lt=F.drawRange,xt=F.attributes.position,Xt=Lt.start*qt,te=(Lt.start+Lt.count)*qt;Q!==null&&(Xt=Math.max(Xt,Q.start*qt),te=Math.min(te,(Q.start+Q.count)*qt)),At!==null?(Xt=Math.max(Xt,0),te=Math.min(te,At.count)):xt!=null&&(Xt=Math.max(Xt,0),te=Math.min(te,xt.count));let ne=te-Xt;if(ne<0||ne===1/0)return;$t.setup(L,B,gt,F,At);let be,Kt=ft;if(At!==null&&(be=Y.get(At),Kt=kt,Kt.setIndex(be)),L.isMesh)B.wireframe===!0?(bt.setLineWidth(B.wireframeLinewidth*fe()),Kt.setMode(D.LINES)):Kt.setMode(D.TRIANGLES);else if(L.isLine){let vt=B.linewidth;vt===void 0&&(vt=1),bt.setLineWidth(vt*fe()),L.isLineSegments?Kt.setMode(D.LINES):L.isLineLoop?Kt.setMode(D.LINE_LOOP):Kt.setMode(D.LINE_STRIP)}else L.isPoints?Kt.setMode(D.POINTS):L.isSprite&&Kt.setMode(D.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Kt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let vt=L._multiDrawStarts,an=L._multiDrawCounts,Zt=L._multiDrawCount,Ge=At?Y.get(At).bytesPerElement:1,ai=Mt.get(B).currentProgram.getUniforms();for(let qe=0;qe<Zt;qe++)ai.setValue(D,"_gl_DrawID",qe),Kt.render(vt[qe]/Ge,an[qe])}else if(L.isInstancedMesh)Kt.renderInstances(Xt,ne,L.count);else if(F.isInstancedBufferGeometry){let vt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,an=Math.min(F.instanceCount,vt);Kt.renderInstances(Xt,ne,an)}else Kt.render(Xt,ne)};function jt(C,P,F){C.transparent===!0&&C.side===Ke&&C.forceSinglePass===!1?(C.side=Ee,C.needsUpdate=!0,us(C,P,F),C.side=Un,C.needsUpdate=!0,us(C,P,F),C.side=Ke):us(C,P,F)}this.compile=function(C,P,F=null){F===null&&(F=C),f=Gt.get(F),f.init(P),S.push(f),F.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(f.pushLight(L),L.castShadow&&f.pushShadow(L))}),C!==F&&C.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(f.pushLight(L),L.castShadow&&f.pushShadow(L))}),f.setupLights();let B=new Set;return C.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let Q=L.material;if(Q)if(Array.isArray(Q))for(let ot=0;ot<Q.length;ot++){let gt=Q[ot];jt(gt,F,L),B.add(gt)}else jt(Q,F,L),B.add(Q)}),S.pop(),f=null,B},this.compileAsync=function(C,P,F=null){let B=this.compile(C,P,F);return new Promise(L=>{function Q(){if(B.forEach(function(ot){Mt.get(ot).currentProgram.isReady()&&B.delete(ot)}),B.size===0){L(C);return}setTimeout(Q,10)}Vt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let He=null;function rn(C){He&&He(C)}function Jo(){Vn.stop()}function Qo(){Vn.start()}let Vn=new Lc;Vn.setAnimationLoop(rn),typeof self!="undefined"&&Vn.setContext(self),this.setAnimationLoop=function(C){He=C,k.setAnimationLoop(C),C===null?Vn.stop():Vn.start()},k.addEventListener("sessionstart",Jo),k.addEventListener("sessionend",Qo),this.render=function(C,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(P),P=k.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,P,T),f=Gt.get(C,S.length),f.init(P),S.push(f),wt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),X.setFromProjectionMatrix(wt),yt=this.localClippingEnabled,tt=J.init(this.clippingPlanes,yt),m=ut.get(C,M.length),m.init(),M.push(m),k.enabled===!0&&k.isPresenting===!0){let Q=A.xr.getDepthSensingMesh();Q!==null&&Ir(Q,P,-1/0,A.sortObjects)}Ir(C,P,0,A.sortObjects),m.finish(),A.sortObjects===!0&&m.sort(it,ht),Ht=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Ht&&St.addToRenderList(m,C),this.info.render.frame++,tt===!0&&J.beginShadows();let F=f.state.shadowsArray;dt.render(F,C,P),tt===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,L=m.transmissive;if(f.setupLights(),P.isArrayCamera){let Q=P.cameras;if(L.length>0)for(let ot=0,gt=Q.length;ot<gt;ot++){let At=Q[ot];tl(B,L,C,At)}Ht&&St.render(C);for(let ot=0,gt=Q.length;ot<gt;ot++){let At=Q[ot];$o(m,C,At,At.viewport)}}else L.length>0&&tl(B,L,C,P),Ht&&St.render(C),$o(m,C,P);T!==null&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(A,C,P),$t.resetDefaultState(),I=-1,v=null,S.pop(),S.length>0?(f=S[S.length-1],tt===!0&&J.setGlobalState(A.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ir(C,P,F,B){if(C.visible===!1)return;if(C.layers.test(P.layers)){if(C.isGroup)F=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(P);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){B&&Bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(wt);let ot=W.update(C),gt=C.material;gt.visible&&m.push(C,ot,gt,F,Bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let ot=W.update(C),gt=C.material;if(B&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Bt.copy(C.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Bt.copy(ot.boundingSphere.center)),Bt.applyMatrix4(C.matrixWorld).applyMatrix4(wt)),Array.isArray(gt)){let At=ot.groups;for(let qt=0,Lt=At.length;qt<Lt;qt++){let xt=At[qt],Xt=gt[xt.materialIndex];Xt&&Xt.visible&&m.push(C,ot,Xt,F,Bt.z,xt)}}else gt.visible&&m.push(C,ot,gt,F,Bt.z,null)}}let Q=C.children;for(let ot=0,gt=Q.length;ot<gt;ot++)Ir(Q[ot],P,F,B)}function $o(C,P,F,B){let L=C.opaque,Q=C.transmissive,ot=C.transparent;f.setupLightsView(F),tt===!0&&J.setGlobalState(A.clippingPlanes,F),B&&bt.viewport(q.copy(B)),L.length>0&&hs(L,P,F),Q.length>0&&hs(Q,P,F),ot.length>0&&hs(ot,P,F),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function tl(C,P,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[B.id]===void 0&&(f.state.transmissionRenderTarget[B.id]=new Cn(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?as:yn,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let Q=f.state.transmissionRenderTarget[B.id],ot=B.viewport||q;Q.setSize(ot.z,ot.w);let gt=A.getRenderTarget();A.setRenderTarget(Q),A.getClearColor(H),Z=A.getClearAlpha(),Z<1&&A.setClearColor(16777215,.5),A.clear(),Ht&&St.render(F);let At=A.toneMapping;A.toneMapping=Ln;let qt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),f.setupLightsView(B),tt===!0&&J.setGlobalState(A.clippingPlanes,B),hs(C,F,B),E.updateMultisampleRenderTarget(Q),E.updateRenderTargetMipmap(Q),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let xt=0,Xt=P.length;xt<Xt;xt++){let te=P[xt],ne=te.object,be=te.geometry,Kt=te.material,vt=te.group;if(Kt.side===Ke&&ne.layers.test(B.layers)){let an=Kt.side;Kt.side=Ee,Kt.needsUpdate=!0,el(ne,F,B,be,Kt,vt),Kt.side=an,Kt.needsUpdate=!0,Lt=!0}}Lt===!0&&(E.updateMultisampleRenderTarget(Q),E.updateRenderTargetMipmap(Q))}A.setRenderTarget(gt),A.setClearColor(H,Z),qt!==void 0&&(B.viewport=qt),A.toneMapping=At}function hs(C,P,F){let B=P.isScene===!0?P.overrideMaterial:null;for(let L=0,Q=C.length;L<Q;L++){let ot=C[L],gt=ot.object,At=ot.geometry,qt=B===null?ot.material:B,Lt=ot.group;gt.layers.test(F.layers)&&el(gt,P,F,At,qt,Lt)}}function el(C,P,F,B,L,Q){C.onBeforeRender(A,P,F,B,L,Q),C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),L.onBeforeRender(A,P,F,B,C,Q),L.transparent===!0&&L.side===Ke&&L.forceSinglePass===!1?(L.side=Ee,L.needsUpdate=!0,A.renderBufferDirect(F,P,B,L,C,Q),L.side=Un,L.needsUpdate=!0,A.renderBufferDirect(F,P,B,L,C,Q),L.side=Ke):A.renderBufferDirect(F,P,B,L,C,Q),C.onAfterRender(A,P,F,B,L,Q)}function us(C,P,F){P.isScene!==!0&&(P=le);let B=Mt.get(C),L=f.state.lights,Q=f.state.shadowsArray,ot=L.state.version,gt=Ct.getParameters(C,L.state,Q,P,F),At=Ct.getProgramCacheKey(gt),qt=B.programs;B.environment=C.isMeshStandardMaterial?P.environment:null,B.fog=P.fog,B.envMap=(C.isMeshStandardMaterial?N:y).get(C.envMap||B.environment),B.envMapRotation=B.environment!==null&&C.envMap===null?P.environmentRotation:C.envMapRotation,qt===void 0&&(C.addEventListener("dispose",Pt),qt=new Map,B.programs=qt);let Lt=qt.get(At);if(Lt!==void 0){if(B.currentProgram===Lt&&B.lightsStateVersion===ot)return il(C,gt),Lt}else gt.uniforms=Ct.getUniforms(C),C.onBeforeCompile(gt,A),Lt=Ct.acquireProgram(gt,At),qt.set(At,Lt),B.uniforms=gt.uniforms;let xt=B.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(xt.clippingPlanes=J.uniform),il(C,gt),B.needsLights=hh(C),B.lightsStateVersion=ot,B.needsLights&&(xt.ambientLightColor.value=L.state.ambient,xt.lightProbe.value=L.state.probe,xt.directionalLights.value=L.state.directional,xt.directionalLightShadows.value=L.state.directionalShadow,xt.spotLights.value=L.state.spot,xt.spotLightShadows.value=L.state.spotShadow,xt.rectAreaLights.value=L.state.rectArea,xt.ltc_1.value=L.state.rectAreaLTC1,xt.ltc_2.value=L.state.rectAreaLTC2,xt.pointLights.value=L.state.point,xt.pointLightShadows.value=L.state.pointShadow,xt.hemisphereLights.value=L.state.hemi,xt.directionalShadowMap.value=L.state.directionalShadowMap,xt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,xt.spotShadowMap.value=L.state.spotShadowMap,xt.spotLightMatrix.value=L.state.spotLightMatrix,xt.spotLightMap.value=L.state.spotLightMap,xt.pointShadowMap.value=L.state.pointShadowMap,xt.pointShadowMatrix.value=L.state.pointShadowMatrix),B.currentProgram=Lt,B.uniformsList=null,Lt}function nl(C){if(C.uniformsList===null){let P=C.currentProgram.getUniforms();C.uniformsList=bi.seqWithValue(P.seq,C.uniforms)}return C.uniformsList}function il(C,P){let F=Mt.get(C);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function lh(C,P,F,B,L){P.isScene!==!0&&(P=le),E.resetTextureUnits();let Q=P.fog,ot=B.isMeshStandardMaterial?P.environment:null,gt=T===null?A.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Di,At=(B.isMeshStandardMaterial?N:y).get(B.envMap||ot),qt=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Lt=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),xt=!!F.morphAttributes.position,Xt=!!F.morphAttributes.normal,te=!!F.morphAttributes.color,ne=Ln;B.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ne=A.toneMapping);let be=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Kt=be!==void 0?be.length:0,vt=Mt.get(B),an=f.state.lights;if(tt===!0&&(yt===!0||C!==v)){let Fe=C===v&&B.id===I;J.setState(B,C,Fe)}let Zt=!1;B.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==an.state.version||vt.outputColorSpace!==gt||L.isBatchedMesh&&vt.batching===!1||!L.isBatchedMesh&&vt.batching===!0||L.isBatchedMesh&&vt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&vt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&vt.instancing===!1||!L.isInstancedMesh&&vt.instancing===!0||L.isSkinnedMesh&&vt.skinning===!1||!L.isSkinnedMesh&&vt.skinning===!0||L.isInstancedMesh&&vt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&vt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&vt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&vt.instancingMorph===!1&&L.morphTexture!==null||vt.envMap!==At||B.fog===!0&&vt.fog!==Q||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==J.numPlanes||vt.numIntersection!==J.numIntersection)||vt.vertexAlphas!==qt||vt.vertexTangents!==Lt||vt.morphTargets!==xt||vt.morphNormals!==Xt||vt.morphColors!==te||vt.toneMapping!==ne||vt.morphTargetsCount!==Kt)&&(Zt=!0):(Zt=!0,vt.__version=B.version);let Ge=vt.currentProgram;Zt===!0&&(Ge=us(B,P,L));let ai=!1,qe=!1,Bi=!1,ie=Ge.getUniforms(),$e=vt.uniforms;if(bt.useProgram(Ge.program)&&(ai=!0,qe=!0,Bi=!0),B.id!==I&&(I=B.id,qe=!0),ai||v!==C){bt.buffers.depth.getReversed()?(st.copy(C.projectionMatrix),ru(st),au(st),ie.setValue(D,"projectionMatrix",st)):ie.setValue(D,"projectionMatrix",C.projectionMatrix),ie.setValue(D,"viewMatrix",C.matrixWorldInverse);let In=ie.map.cameraPosition;In!==void 0&&In.setValue(D,Rt.setFromMatrixPosition(C.matrixWorld)),Ot.logarithmicDepthBuffer&&ie.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ie.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,qe=!0,Bi=!0)}if(L.isSkinnedMesh){ie.setOptional(D,L,"bindMatrix"),ie.setOptional(D,L,"bindMatrixInverse");let Fe=L.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ie.setValue(D,"boneTexture",Fe.boneTexture,E))}L.isBatchedMesh&&(ie.setOptional(D,L,"batchingTexture"),ie.setValue(D,"batchingTexture",L._matricesTexture,E),ie.setOptional(D,L,"batchingIdTexture"),ie.setValue(D,"batchingIdTexture",L._indirectTexture,E),ie.setOptional(D,L,"batchingColorTexture"),L._colorsTexture!==null&&ie.setValue(D,"batchingColorTexture",L._colorsTexture,E));let Vi=F.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&Tt.update(L,F,Ge),(qe||vt.receiveShadow!==L.receiveShadow)&&(vt.receiveShadow=L.receiveShadow,ie.setValue(D,"receiveShadow",L.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&($e.envMap.value=At,$e.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&P.environment!==null&&($e.envMapIntensity.value=P.environmentIntensity),qe&&(ie.setValue(D,"toneMappingExposure",A.toneMappingExposure),vt.needsLights&&ch($e,Bi),Q&&B.fog===!0&&rt.refreshFogUniforms($e,Q),rt.refreshMaterialUniforms($e,B,z,$,f.state.transmissionRenderTarget[C.id]),bi.upload(D,nl(vt),$e,E)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(bi.upload(D,nl(vt),$e,E),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ie.setValue(D,"center",L.center),ie.setValue(D,"modelViewMatrix",L.modelViewMatrix),ie.setValue(D,"normalMatrix",L.normalMatrix),ie.setValue(D,"modelMatrix",L.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Fe=B.uniformsGroups;for(let In=0,Mn=Fe.length;In<Mn;In++){let sl=Fe[In];R.update(sl,Ge),R.bind(sl,Ge)}}return Ge}function ch(C,P){C.ambientLightColor.needsUpdate=P,C.lightProbe.needsUpdate=P,C.directionalLights.needsUpdate=P,C.directionalLightShadows.needsUpdate=P,C.pointLights.needsUpdate=P,C.pointLightShadows.needsUpdate=P,C.spotLights.needsUpdate=P,C.spotLightShadows.needsUpdate=P,C.rectAreaLights.needsUpdate=P,C.hemisphereLights.needsUpdate=P}function hh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,P,F){Mt.get(C.texture).__webglTexture=P,Mt.get(C.depthTexture).__webglTexture=F;let B=Mt.get(C);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,P){let F=Mt.get(C);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(C,P=0,F=0){T=C,_=P,w=F;let B=!0,L=null,Q=!1,ot=!1;if(C){let At=Mt.get(C);if(At.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),B=!1;else if(At.__webglFramebuffer===void 0)E.setupRenderTarget(C);else if(At.__hasExternalTextures)E.rebindTextures(C,Mt.get(C.texture).__webglTexture,Mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let xt=C.depthTexture;if(At.__boundDepthTexture!==xt){if(xt!==null&&Mt.has(xt)&&(C.width!==xt.image.width||C.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(C)}}let qt=C.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(ot=!0);let Lt=Mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Lt[P])?L=Lt[P][F]:L=Lt[P],Q=!0):C.samples>0&&E.useMultisampledRTT(C)===!1?L=Mt.get(C).__webglMultisampledFramebuffer:Array.isArray(Lt)?L=Lt[F]:L=Lt,q.copy(C.viewport),O.copy(C.scissor),V=C.scissorTest}else q.copy(It).multiplyScalar(z).floor(),O.copy(Ft).multiplyScalar(z).floor(),V=Qt;if(bt.bindFramebuffer(D.FRAMEBUFFER,L)&&B&&bt.drawBuffers(C,L),bt.viewport(q),bt.scissor(O),bt.setScissorTest(V),Q){let At=Mt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,At.__webglTexture,F)}else if(ot){let At=Mt.get(C.texture),qt=P||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.__webglTexture,F||0,qt)}I=-1},this.readRenderTargetPixels=function(C,P,F,B,L,Q,ot){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ot!==void 0&&(gt=gt[ot]),gt){bt.bindFramebuffer(D.FRAMEBUFFER,gt);try{let At=C.texture,qt=At.format,Lt=At.type;if(!Ot.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=C.width-B&&F>=0&&F<=C.height-L&&D.readPixels(P,F,B,L,Dt.convert(qt),Dt.convert(Lt),Q)}finally{let At=T!==null?Mt.get(T).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(C,P,F,B,L,Q,ot){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ot!==void 0&&(gt=gt[ot]),gt){let At=C.texture,qt=At.format,Lt=At.type;if(!Ot.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=C.width-B&&F>=0&&F<=C.height-L){bt.bindFramebuffer(D.FRAMEBUFFER,gt);let xt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,xt),D.bufferData(D.PIXEL_PACK_BUFFER,Q.byteLength,D.STREAM_READ),D.readPixels(P,F,B,L,Dt.convert(qt),Dt.convert(Lt),0);let Xt=T!==null?Mt.get(T).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Xt);let te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await su(D,te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,xt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Q),D.deleteBuffer(xt),D.deleteSync(te),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,P=null,F=0){C.isTexture!==!0&&(Ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,C=arguments[1]);let B=Math.pow(2,-F),L=Math.floor(C.image.width*B),Q=Math.floor(C.image.height*B),ot=P!==null?P.x:0,gt=P!==null?P.y:0;E.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,F,0,0,ot,gt,L,Q),bt.unbindTexture()},this.copyTextureToTexture=function(C,P,F=null,B=null,L=0){C.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1],P=arguments[2],L=arguments[3]||0,F=null);let Q,ot,gt,At,qt,Lt,xt,Xt,te,ne=C.isCompressedTexture?C.mipmaps[L]:C.image;F!==null?(Q=F.max.x-F.min.x,ot=F.max.y-F.min.y,gt=F.isBox3?F.max.z-F.min.z:1,At=F.min.x,qt=F.min.y,Lt=F.isBox3?F.min.z:0):(Q=ne.width,ot=ne.height,gt=ne.depth||1,At=0,qt=0,Lt=0),B!==null?(xt=B.x,Xt=B.y,te=B.z):(xt=0,Xt=0,te=0);let be=Dt.convert(P.format),Kt=Dt.convert(P.type),vt;P.isData3DTexture?(E.setTexture3D(P,0),vt=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(E.setTexture2DArray(P,0),vt=D.TEXTURE_2D_ARRAY):(E.setTexture2D(P,0),vt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let an=D.getParameter(D.UNPACK_ROW_LENGTH),Zt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ge=D.getParameter(D.UNPACK_SKIP_PIXELS),ai=D.getParameter(D.UNPACK_SKIP_ROWS),qe=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ne.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ne.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,At),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Lt);let Bi=C.isDataArrayTexture||C.isData3DTexture,ie=P.isDataArrayTexture||P.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let $e=Mt.get(C),Vi=Mt.get(P),Fe=Mt.get($e.__renderTarget),In=Mt.get(Vi.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,Fe.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Mn=0;Mn<gt;Mn++)Bi&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(C).__webglTexture,L,Lt+Mn),C.isDepthTexture?(ie&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(P).__webglTexture,L,te+Mn),D.blitFramebuffer(At,qt,Q,ot,xt,Xt,Q,ot,D.DEPTH_BUFFER_BIT,D.NEAREST)):ie?D.copyTexSubImage3D(vt,L,xt,Xt,te+Mn,At,qt,Q,ot):D.copyTexSubImage2D(vt,L,xt,Xt,te+Mn,At,qt,Q,ot);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ie?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(vt,L,xt,Xt,te,Q,ot,gt,be,Kt,ne.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(vt,L,xt,Xt,te,Q,ot,gt,be,ne.data):D.texSubImage3D(vt,L,xt,Xt,te,Q,ot,gt,be,Kt,ne):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,L,xt,Xt,Q,ot,be,Kt,ne.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,L,xt,Xt,ne.width,ne.height,be,ne.data):D.texSubImage2D(D.TEXTURE_2D,L,xt,Xt,Q,ot,be,Kt,ne);D.pixelStorei(D.UNPACK_ROW_LENGTH,an),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Zt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),D.pixelStorei(D.UNPACK_SKIP_ROWS,ai),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qe),L===0&&P.generateMipmaps&&D.generateMipmap(vt),bt.unbindTexture()},this.copyTextureToTexture3D=function(C,P,F=null,B=null,L=0){return C.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,B=arguments[1]||null,C=arguments[2],P=arguments[3],L=arguments[4]||0),Ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,P,F,B,L)},this.initRenderTarget=function(C){Mt.get(C).__webglFramebuffer===void 0&&E.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?E.setTextureCube(C,0):C.isData3DTexture?E.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?E.setTexture2DArray(C,0):E.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){_=0,w=0,T=null,bt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var sr=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ze=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new U,s=[],r=[],a=[],o=new U,l=new de;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ye(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ns=class extends ze{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fo=class extends ns{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oo(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ns=new U,sa=new Oo,ra=new Oo,aa=new Oo,po=class extends ze{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ns.subVectors(s[0],s[1]).add(s[0]),c=Ns);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ns.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ns),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),sa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,g,m),ra.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,g,m),aa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(sa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ra.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),aa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(sa.calc(l),ra.calc(l),aa.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uc(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function eg(n,t){let e=1-n;return e*e*t}function ng(n,t){return 2*(1-n)*n*t}function ig(n,t){return n*n*t}function Ji(n,t,e,i){return eg(n,t)+ng(n,e)+ig(n,i)}function sg(n,t){let e=1-n;return e*e*e*t}function rg(n,t){let e=1-n;return 3*e*e*n*t}function ag(n,t){return 3*(1-n)*n*n*t}function og(n,t){return n*n*n*t}function Qi(n,t,e,i,s){return sg(n,t)+rg(n,e)+ag(n,i)+og(n,s)}var rr=class extends ze{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qi(t,s.x,r.x,a.x,o.x),Qi(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends ze{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qi(t,s.x,r.x,a.x,o.x),Qi(t,s.y,r.y,a.y,o.y),Qi(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ar=class extends ze{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends ze{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends ze{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ji(t,s.x,r.x,a.x),Ji(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends ze{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ji(t,s.x,r.x,a.x),Ji(t,s.y,r.y,a.y),Ji(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lr=class extends ze{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(uc(o,l.x,c.x,h.x,u.x),uc(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},dc=Object.freeze({__proto__:null,ArcCurve:fo,CatmullRomCurve3:po,CubicBezierCurve:rr,CubicBezierCurve3:mo,EllipseCurve:ns,LineCurve:ar,LineCurve3:go,QuadraticBezierCurve:or,QuadraticBezierCurve3:Ao,SplineCurve:lr}),xo=class extends ze{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new dc[s.type]().fromJSON(s))}return this}},yo=class extends xo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ar(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new or(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new rr(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new lr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ns(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},is=class n extends Je{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new U,d=new pt,p=new U,x=new U,g=new U,m=0,f=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(x)}for(let M=0;M<=e;M++){let S=i+M*h*s,A=Math.sin(S),b=Math.cos(S);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*A,u.y=t[_].y,u.z=t[_].x*b,a.push(u.x,u.y,u.z),d.x=M/e,d.y=_/(t.length-1),o.push(d.x,d.y);let w=l[3*_+0]*A,T=l[3*_+1],I=l[3*_+0]*b;c.push(w,T,I)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let A=S+M*t.length,b=A,_=A+t.length,w=A+t.length+1,T=A+1;r.push(b,_,T),r.push(w,T,_)}this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("uv",new pe(o,2)),this.setAttribute("normal",new pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},cr=class n extends is{constructor(t=1,e=1,i=4,s=8){let r=new yo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}};var vn=class n extends Je{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,g=[],m=i/2,f=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(p,2));function M(){let A=new U,b=new U,_=0,w=(e-t)/i;for(let T=0;T<=r;T++){let I=[],v=T/r,q=v*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,H=V*l+o,Z=Math.sin(H),G=Math.cos(H);b.x=q*Z,b.y=-v*i+m,b.z=q*G,u.push(b.x,b.y,b.z),A.set(Z,w,G).normalize(),d.push(A.x,A.y,A.z),p.push(V,1-v),I.push(x++)}g.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let v=g[I][T],q=g[I+1][T],O=g[I+1][T+1],V=g[I][T+1];(t>0||I!==0)&&(h.push(v,q,V),_+=3),(e>0||I!==r-1)&&(h.push(q,O,V),_+=3)}c.addGroup(f,_,0),f+=_}function S(A){let b=x,_=new pt,w=new U,T=0,I=A===!0?t:e,v=A===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),x++;let q=x;for(let O=0;O<=s;O++){let H=O/s*l+o,Z=Math.cos(H),G=Math.sin(H);w.x=I*G,w.y=m*v,w.z=I*Z,u.push(w.x,w.y,w.z),d.push(0,v,0),_.x=Z*.5+.5,_.y=G*.5*v+.5,p.push(_.x,_.y),x++}for(let O=0;O<s;O++){let V=b+O,H=q+O;A===!0?h.push(H,H+1,V):h.push(H+1,H,V),T+=3}c.addGroup(f,T,A===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Li=class n extends vn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ss=class n extends Je{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,p=[],x=[],g=[],m=[];for(let f=0;f<=i;f++){let M=[],S=f/i,A=0;f===0&&a===0?A=.5/e:f===i&&l===Math.PI&&(A=-.5/e);for(let b=0;b<=e;b++){let _=b/e;u.x=-t*Math.cos(s+_*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+_*r)*Math.sin(a+S*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(_+A,1-S),M.push(c++)}h.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){let S=h[f][M+1],A=h[f][M],b=h[f+1][M],_=h[f+1][M+1];(f!==0||a>0)&&p.push(S,A,_),(f!==i-1||l<Math.PI)&&p.push(A,b,_)}this.setIndex(p),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bn=class n extends Je{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let g=x/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let g=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,M=(s+1)*p+x;a.push(g,m,M),a.push(m,f,M)}this.setIndex(a),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var hr=class extends ei{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fs(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function lg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ui=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends Ui{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gl:r=t,o=2*e-i;break;case Al:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gl:a=t,l=2*i-e;break;case Al:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),g=x*x,m=g*x,f=-d*m+2*d*g-d*x,M=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,S=(-1-p)*m+(1.5+p)*g+.5*x,A=p*m-p*g;for(let b=0;b!==o;++b)r[b]=f*a[h+b]+M*a[c+b]+S*a[l+b]+A*a[u+b];return r}},vo=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},_o=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qe=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Co(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case Tr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Tr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&lg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Tr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=Ya;var ni=class extends Qe{constructor(t,e,i){super(t,e,i)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Hs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Qe{};Io.prototype.ValueTypeName="color";var Mo=class extends Qe{};Mo.prototype.ValueTypeName="number";var bo=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ur=class extends Qe{InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Qe{constructor(t,e,i){super(t,e,i)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Hs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Qe{};So.prototype.ValueTypeName="vector";var Eo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},cg=new Eo,wo=class{constructor(t){this.manager=t!==void 0?t:cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fr=class extends dr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oa=new de,fc=new U,pc=new U,To=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(fc),pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pc),e.updateMatrixWorld(),oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qo=class extends To{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new qo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ko="\\[\\]\\.:\\/",hg=new RegExp("["+ko+"]","g"),zo="[^"+ko+"]",ug="[^"+ko.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",zo),fg=/(WCOD+)?/.source.replace("WCOD",ug),pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zo),mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zo),gg=new RegExp("^"+dg+fg+pg+mg+"$"),Ag=["material","materials","bones","map"],Ro=class{constructor(t,e,i){let s=i||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hg,"")}static parseTrackName(t){let e=gg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ag.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=Ro;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ng=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Po}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Po);var yg={ghost:[["#ffffff","#d8d8ee"],["#d8f0ff","#a8c8e8"],["#ffe0f0","#e8b0d0"]],pumpkin:[["#ff8a20","#c85a10"],["#ffa030","#d86a18"],["#f07018","#b04a0c"]],witch:[["#7a3ab8","#4a2078"],["#2a8a7a","#1a5a50"],["#c84a8a","#8a2a5a"]],robot:[["#b8c4d0","#78889a"],["#d8b078","#a8784a"],["#6aa8e0","#3a78b0"]],cat:[["#3a3048","#241c30"],["#f09a3a","#c8681a"],["#b8b8c8","#8a8a9c"]],mummy:[["#f4ecd0","#c8bc98"],["#e8e0f0","#b8b0c8"],["#f0e4c0","#c0b088"]],dino:[["#58c060","#2a8a38"],["#48b8d0","#2a7a98"],["#e86aa0","#b03a70"]],bat:[["#5a3a88","#3a2060"],["#3a3a58","#22223a"],["#8a3a78","#5a2050"]]},Bc=["#f6cfae","#d9a074","#9a6a46"],Ho=200,Go=270,Ar=null,Vc=new Map,re=(n,t={})=>new hr({color:n,roughness:.5,metalness:.02,...t}),Cg=new ss(1,28,18),De=(n,t,e,i,s,r,a)=>{let o=new Yt(Cg,a);return o.position.set(n,t,e),o.scale.set(i,s,r),o},ls=(n,t,e)=>new Yt(new cr(n,Math.max(.01,t-2*n),6,12),e),_n=(n,t,e,i,s,r,a=0)=>{let o=new Yt(new Li(i,s,18),r);return o.position.set(n,t,e),o.rotation.z=a,o};function vg(){if(Ar)return Ar;let n=document.createElement("canvas");n.width=Ho,n.height=Go;let t=new ir({canvas:n,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setClearColor(0,0),t.setSize(Ho,Go,!1);let e=new sr;e.add(new fr(16771280,4864618,1.3));let i=new rs(16773336,2);i.position.set(-2,4,6),e.add(i);let s=new rs(11049727,1.1);s.position.set(3,2,-3),e.add(s);let r=new Pi(-2.5,2.5,6.55,-.2,.1,30);return r.position.set(0,0,10),Ar={cv:n,r:t,scene:e,cam:r},Ar}function _g(n,t,e){let[i,s]=yg[n][t%3],r=new Ue,a=new Ue;r.add(a);let o=re(Bc[t%3],{emissive:Bc[t%3],emissiveIntensity:.1}),l=re(i,{roughness:.6}),c=re(s,{roughness:.6}),h=re("#2a1a3a",{roughness:.3}),u=e===2,d=u?0:e===0?1:-1,p=u?.15:e===1?.12:0;a.position.y=p;let x=n==="ghost"?"#5a4a6a":n==="robot"||n==="dino"?s:"#3a2a4a";for(let A of[-1,1]){let b=new Ue;b.position.set(A*.35,1.55,0),b.rotation.z=u?A<0?.9:-.3:d*A*.55;let _=ls(.22,1.5,re(x));_.position.y=-.7,b.add(_),b.add(De(.12,-1.45,.12,.38,.22,.5,re("#3a2a2a"))),a.add(b)}if(n!=="ghost"&&n!=="pumpkin"){let A=ls(.8,2,n==="robot"?re(i,{metalness:.6,roughness:.3}):l);A.position.y=2.5,A.scale.set(1,1,.85),a.add(A)}for(let A of[-1,1]){let b=new Ue;b.position.set(A*.95,3.1,0),b.rotation.z=u?A*-2.4:A*.3-d*A*.6;let _=ls(.2,1.3,n==="ghost"?l:n==="pumpkin"?c:l);_.position.y=-.55,b.add(_),b.add(De(0,-1.2,0,.26,.26,.26,o)),a.add(b)}let m=new Ue;m.position.set(0,4.55,0),a.add(m),m.add(De(0,0,0,1.15,1.08,1.08,o));for(let A of[-1,1]){let b=new Ue;b.position.set(A*.42,.05,.98),b.add(De(0,0,0,.2,.26,.1,re("#fff",{roughness:.2}))),b.add(De(.03,-.02,.06,.12,.16,.07,h)),m.add(b),m.add(De(A*.7,-.3,.85,.2,.12,.06,re("#ff8a8a",{transparent:!0,opacity:.55})))}let f=new Yt(new Bn(.24,.05,6,14,Math.PI*.8),re("#c04050"));f.position.set(0,-.35,1.04),f.rotation.z=Math.PI*1.1,m.add(f);let M=re(["#3a2616","#1a1a1a","#8a4a1a"][t%3]),S=new Yt(new ss(1,24,12,0,Math.PI*2,0,1.3),M);if(S.scale.set(1.2,1.12,1.12),S.position.y=.08,m.add(S),n==="ghost"){m.remove(S);let A=new Yt(new is([[.1,6.2],[1.5,5.9],[1.8,4.2],[2,2],[2.35,.5],[2.2,.15],[1.2,.35],[.4,.1],[0,.3]].map(([b,_])=>new pt(b,_)),36),re(i,{side:Ke,roughness:.7}));A.scale.z=.8,A.position.y=0,r.add(A),m.visible=!1;for(let b of[-1,1])r.add(De(b*.55,4.7,1.3,.28,.4,.2,h));r.add(De(0,3.7,1.35,.25,.3,.2,h)),t===1&&r.add(_n(0,6.4,0,.7,.7,re("#ffd24a",{metalness:.6})))}else if(n==="pumpkin"){m.visible=!1;let A=De(0,3.3,0,2.2,1.9,1.9,l);a.add(A);for(let w=-2;w<=2;w++){let T=new Yt(new Bn(1,.05,6,24),c);T.scale.set(2.2*Math.cos(w*.38),1.9,1.9*Math.cos(w*.38)),T.rotation.y=Math.PI/2+w*.38,T.position.y=3.3,a.add(T)}let b=new Yt(new vn(.2,.3,.8,8),re("#3a7a2a"));b.position.set(0,5.35,0),a.add(b);for(let w of[-1,1]){let T=_n(w*.7,3.8,1.8,.35,.6,re("#ffe27a",{emissive:"#ffb020",emissiveIntensity:.8}));a.add(T)}let _=new Yt(new Bn(.8,.12,6,16,Math.PI),re("#ffe27a",{emissive:"#ffb020",emissiveIntensity:.8}));_.position.set(0,3,1.85),_.rotation.z=Math.PI,a.add(_)}else if(n==="witch"){let A=new Yt(new Li(1.5,2.2,24),c);A.position.y=1.9,a.add(A),m.add(new Yt(new vn(1.8,1.8,.12,24),h)),m.children[m.children.length-1].position.y=.85;let b=_n(.1,2.2,0,1,2.2,re("#2a1a3a"));m.add(b);let _=new Yt(new vn(1.02,1.04,.3,24),re("#ffb020"));_.position.y=1.05,m.add(_)}else if(n==="robot"){m.remove(S);let A=new Yt(new Fn(2.3,2,2),re(i,{metalness:.6,roughness:.3}));m.add(A);let b=new Yt(new Fn(1.7,1,.1),re("#1a2a3a"));b.position.set(0,.1,1.02),m.add(b);for(let w of[-1,1])m.add(De(w*.5,.15,1.1,.22,.22,.1,re("#7af0ff",{emissive:"#7af0ff",emissiveIntensity:1})));let _=new Yt(new vn(.05,.05,.9,6),c);_.position.y=1.4,m.add(_),m.add(De(0,1.9,0,.2,.2,.2,re("#ff4a4a",{emissive:"#ff4a4a",emissiveIntensity:.8}))),m.children.slice(0,1).forEach(w=>w.visible=!1)}else if(n==="cat"){m.add(_n(-.75,1.1,0,.45,.9,l,.3),_n(.75,1.1,0,.45,.9,l,-.3));let A=ls(.18,2.2,l);A.position.set(-1.1,2,-.4),A.rotation.z=.7,a.add(A);for(let b of[-1,1])for(let _ of[-1,1]){let w=new Yt(new vn(.015,.015,.9,4),re("#fff"));w.position.set(b*.9,-.2+_*.15,.9),w.rotation.z=Math.PI/2+_*.2,m.add(w)}}else if(n==="mummy"){for(let b=0;b<5;b++){let _=new Yt(new Bn(.82,.12,6,24),re(b%2?i:s));_.position.y=1.7+b*.45,_.rotation.x=Math.PI/2+b%2*.15,_.scale.y=.85,a.add(_)}let A=new Yt(new Bn(1.1,.1,6,24),l);A.position.y=.55,A.rotation.x=Math.PI/2,m.add(A)}else if(n==="dino"){m.add(De(0,.35,-.1,1.28,1,1.15,l));for(let b=0;b<4;b++)m.add(_n(0,1.2-b*.1,-.5-b*.3,.28,.6,c,0));for(let b=0;b<4;b++)a.add(_n(0,4-b*.7,-.9,.3,.6,c,0));let A=ls(.3,2,l);A.position.set(-1.1,1.8,-.3),A.rotation.z=.9,a.add(A)}else if(n==="bat"){m.add(De(0,.35,-.1,1.28,1,1.15,l)),m.add(_n(-.7,1.35,0,.35,.8,l,.3),_n(.7,1.35,0,.35,.8,l,-.3));for(let A of[-1,1]){let b=new Yt(new Li(1.6,.1,3),c);b.position.set(A*1.6,3.3,-.7),b.rotation.set(Math.PI/2,0,A*1.2+(u?A*.4:0)),b.scale.set(1,1,1.4),a.add(b)}}return r.rotation.y=.5,r.rotation.x=.04,r}function Oc(n,t,e){let i=`${n}|${t%3}|${e}`,s=Vc.get(i);if(s)return s;let{cv:r,r:a,scene:o,cam:l}=vg(),c=_g(n,t,e);return o.add(c),a.render(o,l),o.remove(c),s=document.createElement("canvas"),s.width=Ho,s.height=Go,s.getContext("2d").drawImage(r,0,0),Vc.set(i,s),s}var xr=[{id:"lane",skyTop:"#2a1650",skyMid:"#8a3a72",skyBot:"#ffa24a",moon:"#fff0b0",hill:"#3a1d4e",hill2:"#51285a",wall:["#e8a05a","#c86a4a","#f0c070","#b85a6a"],roof:["#6a2a4a","#4a2a5a"],ground:"#4a3040",walk:"#a88a78",leaf:["#e8742a","#f0a030","#c8402a"],fog:0,tree:"#2c1840",prop:"pumpkin"},{id:"park",skyTop:"#10243e",skyMid:"#2a5a78",skyBot:"#8ac0b8",moon:"#e8f4ff",hill:"#1a3a4a",hill2:"#25505a",wall:["#8ab0c8","#a0c0b0","#c0b8d8","#88a8b8"],roof:["#34506a","#3a4a6a"],ground:"#2a3a4a",walk:"#8aa0a8",leaf:["#b8d070","#e8c850","#90b060"],fog:.5,tree:"#143040",prop:"lamp"},{id:"mansion",skyTop:"#1c1038",skyMid:"#4a2a78",skyBot:"#b86ad0",moon:"#f4e8ff",hill:"#2a1a44",hill2:"#3a2058",wall:["#a898d8","#c8a0e0","#8a88c8","#d8b0d0"],roof:["#2a1a50","#3a2060"],ground:"#34224a",walk:"#9a88b0",leaf:["#c880f0","#f0a0e0","#9a70d8"],fog:.25,tree:"#20123a",prop:"fence"},{id:"farm",skyTop:"#2a1a30",skyMid:"#a04a3a",skyBot:"#ffc060",moon:"#ffe0a0",hill:"#4a2a28",hill2:"#6a3a28",wall:["#d8a060","#b86a40","#e8c878","#a8683a"],roof:["#7a3a28","#5a3020"],ground:"#4a3424",walk:"#b09068",leaf:["#e8b030","#d87820","#f0d060"],fog:.1,tree:"#3a2218",prop:"hay"},{id:"hill",skyTop:"#241454",skyMid:"#d85a8a",skyBot:"#ffd070",moon:"#fffbd0",hill:"#6a2a60",hill2:"#e8902a",wall:["#ffd0a0","#ffb0b0","#fff0b0","#ffc078"],roof:["#8a2a6a","#e87a2a"],ground:"#5a2a50",walk:"#d8a890",leaf:["#ffe060","#ff9a30","#fff0d0"],fog:0,tree:"#4a1a50",prop:"candy"},{id:"bridge",skyTop:"#06203a",skyMid:"#0a5a78",skyBot:"#48c0b0",moon:"#e0fff0",hill:"#0a3248",hill2:"#0c4a5a",wall:["#78d0c0","#88b0e0","#a8e0d0","#68a8c8"],roof:["#14486a","#1a5a70"],ground:"#143a50",walk:"#7ab0b8",leaf:["#78f0d0","#c0f0a0","#60d0e0"],fog:.35,tree:"#0a2a3a",prop:"lantern"},{id:"parade",skyTop:"#0a0a3a",skyMid:"#3a2a8a",skyBot:"#e86ab0",moon:"#fff8e0",hill:"#1a1050",hill2:"#2a1a70",wall:["#ff9ac0","#ffd070","#8ad0ff","#c0a0ff"],roof:["#3a1a80","#5a2a90"],ground:"#2a1a58",walk:"#b090c8",leaf:["#ff70b0","#ffd860","#80d8ff"],fog:0,tree:"#1a0e48",prop:"bunting"}],ct="#2a1a3a",ri={};function Hc(n){ri=n||{}}function oe(n,t,e,i,s,r){n.beginPath(),n.roundRect(t,e,i,s,r)}function _t(n,t,e,i,s,r,a){n.beginPath(),n.ellipse(t,e,i,s,0,0,6.2832),r&&(n.fillStyle=r,n.fill()),a&&(n.strokeStyle=a,n.lineWidth=3,n.stroke())}function ae(n,t,e=3){n.fillStyle=t,n.fill(),n.strokeStyle=ct,n.lineWidth=e,n.lineJoin="round",n.stroke()}var cs=["#f4c9a0","#d79a6a","#a8704a"],Ig={ghost:[["#ffffff","#d8d8ee"],["#d8f0ff","#a8c8e8"],["#ffe0f0","#e8b0d0"]],pumpkin:[["#ff8a20","#c85a10"],["#ffa030","#d86a18"],["#f07018","#b04a0c"]],witch:[["#7a3ab8","#4a2078"],["#2a8a7a","#1a5a50"],["#c84a8a","#8a2a5a"]],robot:[["#b8c4d0","#78889a"],["#d8b078","#a8784a"],["#6aa8e0","#3a78b0"]],cat:[["#3a3048","#241c30"],["#f09a3a","#c8681a"],["#b8b8c8","#8a8a9c"]],mummy:[["#f4ecd0","#c8bc98"],["#e8e0f0","#b8b0c8"],["#f0e4c0","#c0b088"]],dino:[["#58c060","#2a8a38"],["#48b8d0","#2a7a98"],["#e86aa0","#b03a70"]],bat:[["#5a3a88","#3a2060"],["#3a3a58","#22223a"],["#8a3a78","#5a2050"]]};function kc(n,t,e,i){_t(n,50,44,19,18,cs[t%3],ct),n.fillStyle=ct,_t(n,43,43,2.4,3,ct),_t(n,57,43,2.4,3,ct),n.fillStyle="#ff9a9a",n.globalAlpha=.5,_t(n,38,51,4,2.5,"#ff7a8a"),_t(n,62,51,4,2.5,"#ff7a8a"),n.globalAlpha=1,n.strokeStyle=ct,n.lineWidth=2,n.beginPath(),n.arc(50,50,5,.2,2.9),n.stroke()}function si(n,t,e="#3a2a4a"){let i=t===2?0:t===0?5:-5;n.fillStyle=e,n.strokeStyle=ct,n.lineWidth=3,oe(n,36-i*.4,106,14,12+(t===2?-3:0),5),n.fill(),n.stroke(),oe(n,52+i*.4,106,14,12+(t===2?-3:0),5),n.fill(),n.stroke()}function Mg(n,t){let e=84+(t===0?2:0);n.strokeStyle=ct,n.lineWidth=2.5,n.beginPath(),n.arc(76,e-2,8,Math.PI,0),n.stroke(),n.beginPath(),n.moveTo(68,e),n.lineTo(84,e),n.lineTo(81,e+15),n.lineTo(71,e+15),n.closePath(),ae(n,"#ff8a20",2.5),n.fillStyle="#3a2a1a",n.fillRect(72,e+5,3,3),n.fillRect(77,e+5,3,3);for(let i=0;i<3;i++)_t(n,71+i*5,e,3.2,3.2,["#ff4a6a","#4ad0ff","#ffe04a"][i],ct)}function bg(n,t,e,i){let[s,r]=Ig[t][e%3];n.save();let a=i===2||i===0?0:1.5;if(n.translate(0,a),t==="ghost"){si(n,i,"#5a4a6a"),n.beginPath(),n.moveTo(24,112),n.bezierCurveTo(18,70,24,26,50,24),n.bezierCurveTo(76,26,82,70,76,112);for(let o=0;o<5;o++)n.quadraticCurveTo(72-o*11-5,120-o%2*2,76-(o+1)*10.4,112+(o%2?0:2));n.closePath(),ae(n,s),n.fillStyle=r,n.globalAlpha=.5,n.beginPath(),n.ellipse(34,80,8,24,.1,0,6.3),n.fill(),n.globalAlpha=1,_t(n,41,48,4,6,"#2a1a3a"),_t(n,59,48,4,6,"#2a1a3a"),_t(n,50,60,3.4,4,"#2a1a3a"),e===2&&_t(n,50,26,6,4,"#ff6a9a",ct),e===1&&(n.fillStyle="#ffd24a",n.beginPath(),n.moveTo(40,26),n.lineTo(44,14),n.lineTo(50,22),n.lineTo(56,14),n.lineTo(60,26),n.closePath(),ae(n,"#ffd24a",2))}else if(t==="pumpkin"){si(n,i,"#3a5a2a"),kc(n,e,i),_t(n,50,82,31,28,s,ct),n.strokeStyle=r,n.lineWidth=3;for(let o of[-15,-7,7,15])n.beginPath(),n.ellipse(50,82,Math.abs(o)+2,27,0,-1.4,1.4),n.stroke();n.fillStyle="#ffe04a",n.beginPath(),n.moveTo(38,74),n.lineTo(46,74),n.lineTo(42,66),n.closePath(),n.fill(),n.beginPath(),n.moveTo(54,74),n.lineTo(62,74),n.lineTo(58,66),n.closePath(),n.fill(),n.beginPath(),n.moveTo(38,86);for(let o=0;o<6;o++)n.lineTo(38+o*4.8,86+(o%2?6:0));n.lineTo(62,92),n.lineTo(38,92),n.fill(),n.beginPath(),n.moveTo(46,28),n.quadraticCurveTo(48,12,56,14),n.lineTo(55,22),n.quadraticCurveTo(52,22,52,30),n.closePath(),ae(n,"#4aa840",2.5),_t(n,63,24,8,4,"#6ad050",ct)}else if(t==="witch")si(n,i,"#2a1a2a"),n.beginPath(),n.moveTo(38,62),n.lineTo(62,62),n.lineTo(76,112),n.lineTo(24,112),n.closePath(),ae(n,s),n.fillStyle=r,n.fillRect(31,100,38,5),_t(n,30,44,7,12,"#e8742a",ct),_t(n,70,44,7,12,"#e8742a",ct),kc(n,e,i),_t(n,50,28,32,6,r,ct),n.beginPath(),n.moveTo(34,28),n.quadraticCurveTo(44,12,50,-6),n.quadraticCurveTo(56,12,66,28),n.closePath(),ae(n,s),n.fillStyle="#ffd24a",n.fillRect(40,20,20,5),n.strokeStyle=ct,n.lineWidth=1.5,n.strokeRect(40,20,20,5);else if(t==="robot"){n.fillStyle="#6a7a8a",n.strokeStyle=ct,n.lineWidth=3,oe(n,36,92,10,26,3),n.fill(),n.stroke(),oe(n,54,92,10,26,3),n.fill(),n.stroke(),oe(n,30,98+(i===2?-3:0),20,18,5),ae(n,"#3a3a4a"),oe(n,50,98+(i===2?-3:0),20,18,5),ae(n,"#3a3a4a"),oe(n,26,56,48,46,6),ae(n,s),n.fillStyle=r,n.fillRect(26,78,48,4);for(let o=0;o<3;o++)_t(n,36+o*11,68,3.5,3.5,["#ff4a4a","#ffe04a","#4aff8a"][o],ct);oe(n,34,86,32,10,3),ae(n,"#2a3a4a"),n.fillStyle="#6aff9a",n.fillRect(38,89,12+(i===0?6:0),4),oe(n,28,10,44,42,8),ae(n,s),oe(n,33,18,34,26,5),ae(n,cs[e%3],2.5),_t(n,43,30,2.4,3,ct),_t(n,57,30,2.4,3,ct),n.strokeStyle=ct,n.lineWidth=2,n.beginPath(),n.arc(50,34,5,.2,2.9),n.stroke(),n.strokeStyle=ct,n.lineWidth=3,n.beginPath(),n.moveTo(50,10),n.lineTo(50,-2),n.stroke(),_t(n,50,-4,5,5,"#ff4a6a",ct),n.fillStyle="#e8d8a8",n.fillRect(44,54,12,5)}else if(t==="cat"){n.strokeStyle=s,n.lineWidth=8,n.lineCap="round",n.beginPath(),n.moveTo(30,100),n.quadraticCurveTo(10,90+(i===0?6:0),14,66),n.stroke(),n.strokeStyle=ct,n.lineWidth=2,n.stroke(),n.strokeStyle=s,n.lineWidth=6,n.stroke(),si(n,i,r),oe(n,28,60,44,52,18),ae(n,s),_t(n,50,92,12,14,r==="#241c30"?"#4a4058":"#f8ecd8",ct),n.beginPath(),n.moveTo(30,36),n.lineTo(32,12),n.lineTo(46,28),n.closePath(),ae(n,s),n.beginPath(),n.moveTo(70,36),n.lineTo(68,12),n.lineTo(54,28),n.closePath(),ae(n,s),n.fillStyle="#ff9aaa",n.beginPath(),n.moveTo(34,28),n.lineTo(34,19),n.lineTo(41,26),n.fill(),n.beginPath(),n.moveTo(66,28),n.lineTo(66,19),n.lineTo(59,26),n.fill(),_t(n,50,44,22,20,s,ct),_t(n,50,46,15,14,cs[e%3],ct),_t(n,44,44,2.2,3,ct),_t(n,56,44,2.2,3,ct),_t(n,50,49,2.5,1.8,"#ff6a8a"),n.strokeStyle=ct,n.lineWidth=1.2;for(let o of[-1,1])n.beginPath(),n.moveTo(50+o*6,50),n.lineTo(50+o*17,47),n.moveTo(50+o*6,52),n.lineTo(50+o*17,54),n.stroke()}else if(t==="mummy"){si(n,i,"#8a7a5a"),oe(n,28,58,44,54,16),ae(n,s),n.strokeStyle=r,n.lineWidth=3;for(let o=0;o<6;o++)n.beginPath(),n.moveTo(28,66+o*8),n.lineTo(72,70+o*8-o%2*5),n.stroke();_t(n,50,42,21,20,s,ct),n.strokeStyle=r,n.lineWidth=3;for(let o=0;o<4;o++)n.beginPath(),n.moveTo(30,32+o*7),n.lineTo(70,36+o*7-o%2*4),n.stroke();oe(n,34,38,32,10,5),ae(n,"#2a1a3a",1.5),_t(n,43,43,3.4,3.4,"#fff"),_t(n,57,43,3.4,3.4,"#fff"),_t(n,44,44,1.6,1.8,ct),_t(n,58,44,1.6,1.8,ct),n.strokeStyle=s,n.lineWidth=4,n.beginPath(),n.moveTo(28,72),n.quadraticCurveTo(14,80+(i===0?5:0),18,96),n.stroke()}else if(t==="dino"){n.strokeStyle=ct,n.lineWidth=11,n.lineCap="round",n.beginPath(),n.moveTo(30,104),n.quadraticCurveTo(8,104,6+(i===0?0:4),80),n.stroke(),n.strokeStyle=s,n.lineWidth=7,n.stroke(),si(n,i,r),oe(n,28,60,44,52,18),ae(n,s),_t(n,50,94,12,14,"#f4f0b0",ct);for(let o=0;o<4;o++)n.beginPath(),n.moveTo(26,68+o*10),n.lineTo(18,72+o*10),n.lineTo(26,76+o*10),n.closePath(),ae(n,"#ffd24a",2);_t(n,50,42,24,22,s,ct);for(let o=0;o<3;o++)n.beginPath(),n.moveTo(40+o*10,22),n.lineTo(44+o*10,10),n.lineTo(48+o*10,22),n.closePath(),ae(n,"#ffd24a",2);_t(n,40,22,6,6,s,ct),_t(n,60,22,6,6,s,ct),_t(n,40,22,2.5,2.5,"#fff"),_t(n,60,22,2.5,2.5,"#fff"),_t(n,50,46,15,14,cs[e%3],ct),_t(n,44,44,2.2,3,ct),_t(n,56,44,2.2,3,ct),n.strokeStyle=ct,n.lineWidth=2,n.beginPath(),n.arc(50,49,5,.2,2.9),n.stroke(),n.fillStyle="#fff";for(let o=0;o<4;o++)n.beginPath(),n.moveTo(34+o*10.5,58),n.lineTo(38+o*10.5,64),n.lineTo(42+o*10.5,58),n.fill()}else if(t==="bat"){let o=i===0?8:i===1?0:14;for(let l of[-1,1])n.beginPath(),n.moveTo(50+l*14,66),n.quadraticCurveTo(50+l*44,44-o,50+l*48,70-o*.5),n.quadraticCurveTo(50+l*38,68,50+l*34,84),n.quadraticCurveTo(50+l*28,74,50+l*22,88),n.quadraticCurveTo(50+l*18,80,50+l*12,96),n.closePath(),ae(n,r);si(n,i,"#2a1a3a"),oe(n,32,60,36,50,16),ae(n,s),n.beginPath(),n.moveTo(32,36),n.lineTo(34,10),n.lineTo(46,26),n.closePath(),ae(n,s),n.beginPath(),n.moveTo(68,36),n.lineTo(66,10),n.lineTo(54,26),n.closePath(),ae(n,s),_t(n,50,44,21,19,s,ct),_t(n,50,47,14,13,cs[e%3],ct),_t(n,45,45,2.2,3,ct),_t(n,55,45,2.2,3,ct),n.fillStyle="#fff",n.beginPath(),n.moveTo(45,52),n.lineTo(47,57),n.lineTo(49,52),n.fill(),n.beginPath(),n.moveTo(51,52),n.lineTo(53,57),n.lineTo(55,52),n.fill()}Mg(n,i),n.restore()}var zc=!1,Wo=new Map;function Yo(n,t,e){let i=`${n}|${t%3}|${e}`,s=Wo.get(i);if(!s&&!zc)try{return s=Oc(n,t,e),Wo.set(i,s),s}catch{zc=!0}if(!s){s=document.createElement("canvas"),s.width=200,s.height=270;let r=s.getContext("2d");r.scale(2,2),r.translate(0,18),bg(r,n,t%3,e),Wo.set(i,s)}return s}function yr(n,t,e,i,s,r,a,o=!1,l=0){let c=Yo(t,e,i),h=a/125;n.save(),n.translate(s,r),l&&n.rotate(l),o&&n.scale(-1,1),n.drawImage(c,-50*h,-136*h+0,100*h,135*h),n.restore()}function Gc(n,t,e,i,s,r,a,o){let l=t.kind==="friendly",c=r.wall[t.style%4],h=r.roof[t.style%2],u=6.4*s,d=4.6*s,p=i-.2*s-d,x=e-u/2;n.fillStyle=h,n.strokeStyle=ct,n.lineWidth=s*.1,n.lineJoin="round",n.beginPath(),n.moveTo(x-.5*s,p+.1*s),n.lineTo(e,p-2.1*s),n.lineTo(x+u+.5*s,p+.1*s),n.closePath(),n.fill(),n.stroke(),oe(n,x+u*.68,p-2.2*s,.9*s,1.6*s,s*.1),n.fillStyle="#6a4a58",n.fill(),n.stroke(),oe(n,x,p,u,d,s*.15),n.fillStyle=c,n.fill(),n.stroke(),n.fillStyle="rgba(0,0,0,.12)",n.fillRect(x+s*.05,i-1.2*s,u-s*.1,1*s);for(let A of[-1,1]){let b=e+A*2.15*s-.7*s,_=p+1*s;oe(n,b,_,1.4*s,1.7*s,s*.3),n.fillStyle=l?"#ffd860":"#4a6a88",n.fill(),n.stroke(),l&&(n.fillStyle="rgba(255,250,200,.8)",n.fillRect(b+s*.1,_+s*.1,s*.5,s*.5)),n.beginPath(),n.moveTo(b+.7*s,_),n.lineTo(b+.7*s,_+1.7*s),n.moveTo(b,_+.85*s),n.lineTo(b+1.4*s,_+.85*s),n.stroke(),l||(n.fillStyle="#2a2a48",n.beginPath(),n.moveTo(b-.1*s,_-.1*s),n.lineTo(b+.75*s,_+(A<0?.55:.2)*s),n.lineTo(b+.75*s,_+(A<0?.2:.55)*s),n.lineTo(b+1.5*s,_-.1*s),n.closePath(),n.fill())}let g=1.5*s,m=2.5*s,f=t.rung&&l;if(n.beginPath(),n.moveTo(e-g/2,i-.2*s),n.lineTo(e-g/2,i-m+.6*s),n.arc(e,i-m+.6*s,g/2,Math.PI,0),n.lineTo(e+g/2,i-.2*s),n.closePath(),n.fillStyle=f?"#fff0a0":l?"#c8602a":"#4a3a5a",n.fill(),n.stroke(),f){let A=n.createRadialGradient(e,i-s,0,e,i-s,3*s);A.addColorStop(0,"rgba(255,240,150,.7)"),A.addColorStop(1,"rgba(255,240,150,0)"),n.fillStyle=A,n.fillRect(e-3*s,i-4*s,6*s,4*s)}else n.fillStyle="#ffd24a",n.beginPath(),n.arc(e+g*.28,i-1.1*s,s*.12,0,6.3),n.fill();if(l?(n.strokeStyle="#3a8a3a",n.lineWidth=s*.25,n.beginPath(),n.arc(e,i-m+.55*s,.4*s,0,6.3),n.stroke(),n.fillStyle="#ff5a4a",n.beginPath(),n.arc(e+.35*s,i-m+.35*s,s*.12,0,6.3),n.fill()):(n.fillStyle="#fff",n.beginPath(),n.arc(e,i-m+.45*s,.5*s,0,6.3),n.fill(),n.strokeStyle="#d83a3a",n.lineWidth=s*.14,n.stroke(),n.beginPath(),n.moveTo(e-.35*s,i-m+.1*s),n.lineTo(e+.35*s,i-m+.8*s),n.stroke()),n.fillStyle=l?"#e8603a":"#5a5a78",n.strokeStyle=ct,n.lineWidth=s*.1,n.beginPath(),n.moveTo(e-1.5*s,p+d*.42),n.lineTo(e+1.5*s,p+d*.42),n.lineTo(e+1.9*s,p+d*.42+.5*s),n.lineTo(e-1.9*s,p+d*.42+.5*s),n.closePath(),n.fill(),n.stroke(),l)for(let A=0;A<5;A++)n.fillStyle=["#ffd24a","#ff6a8a","#7ad0ff","#9aff8a","#ff9a4a"][A],n.beginPath(),n.moveTo(e-1.8*s+A*.9*s,p+d*.42+.5*s),n.lineTo(e-1.4*s+A*.9*s,p+d*.42+.5*s),n.lineTo(e-1.6*s+A*.9*s,p+d*.42+1*s),n.fill();if(oe(n,e-1.3*s,i-.35*s,2.6*s,.35*s,s*.05),n.fillStyle="#b8a8a0",n.fill(),n.stroke(),l)for(let A of[-1,1])_t(n,e+A*1.9*s,i-.5*s,.55*s,.45*s,"#ff8a20",ct),n.fillStyle="#ffe04a",n.fillRect(e+A*1.9*s-.2*s,i-.6*s,.12*s,.12*s),n.fillRect(e+A*1.9*s+.1*s,i-.6*s,.12*s,.12*s);else{n.strokeStyle="rgba(255,255,255,.7)",n.lineWidth=s*.05;for(let A=0;A<4;A++)n.beginPath(),n.moveTo(x+.1*s,p+.15*s),n.lineTo(x+(.9+A*.35)*s,p+(.1+A*.4)*s),n.stroke()}let M=l?"rgba(255,210,100,":"rgba(120,150,255,",S=n.createRadialGradient(e,p+d*.42,0,e,p+d*.42,4.5*s);if(S.addColorStop(0,M+(l?.4:.22)+")"),S.addColorStop(1,M+"0)"),n.fillStyle=S,n.fillRect(e-4.5*s,p-s,9*s,d+2*s),!t.rung){let A=i-3*s+Math.sin(a*3+t.x)*.12*s,b=l?"#7aff9a":"#ff6a6a";n.strokeStyle=b,n.lineWidth=s*.14,n.globalAlpha=.45+.35*Math.sin(a*4+t.x),n.beginPath(),n.arc(e,A,1.05*s,0,6.3),n.stroke(),n.globalAlpha=1,n.fillStyle=l?"#ffd24a":"#9a9aa8",n.strokeStyle=ct,n.lineWidth=s*.1,n.beginPath(),n.moveTo(e-.5*s,A+.4*s),n.quadraticCurveTo(e-.5*s,A-.5*s,e,A-.55*s),n.quadraticCurveTo(e+.5*s,A-.5*s,e+.5*s,A+.4*s),n.closePath(),n.fill(),n.stroke(),_t(n,e,A+.5*s,.15*s,.15*s,"#6a4a1a"),l?o&&(n.fillStyle="#fff",n.font=`900 ${.9*s}px system-ui`,n.textAlign="center",n.fillText("\u2191",e,A-1.2*s)):(n.strokeStyle="#d83a3a",n.lineWidth=s*.16,n.beginPath(),n.moveTo(e-.3*s,A-.25*s),n.lineTo(e+.3*s,A+.25*s),n.moveTo(e+.3*s,A-.25*s),n.lineTo(e-.3*s,A+.25*s),n.stroke())}}function Wc(n,t,e,i,s,r,a){let o=t,l=s*i;oe(n,o,e-.1*i,l,.55*i,i*.25),n.fillStyle=a.leaf[2],n.fill(),n.strokeStyle=ct,n.lineWidth=i*.08,n.stroke();for(let c=0;c<Math.ceil(s*3);c++){let h=o+(c*.37+.2)%1*l,u=e+.1*i-c*7%4*.12*i;n.fillStyle=a.leaf[c%3],n.beginPath(),n.ellipse(h,u,.28*i,.15*i,c,0,6.3),n.fill()}n.fillStyle="rgba(255,255,255,.8)";for(let c=0;c<2;c++){let h=r*2+c*3+t;n.beginPath(),n.arc(o+l/2+Math.cos(h)*.5*i,e-.5*i-(r*1.5+c)%1*.7*i,.06*i,0,6.3),n.fill()}}function Xc(n,t,e,i,s,r){if(n.fillStyle="#6a8aa8",n.strokeStyle=ct,n.lineWidth=i*.08,oe(n,t-.2*i,e-.65*i,.4*i,.65*i,i*.08),n.fill(),n.stroke(),_t(n,t,e-.7*i,.3*i,.15*i,"#ffd24a",ct),s==="warn"){n.fillStyle="rgba(160,220,255,.8)";for(let a=0;a<4;a++){let o=r*14+a*1.6;n.beginPath(),n.arc(t+Math.sin(o)*.3*i,e-.9*i-o*.4%1*.5*i,.07*i,0,6.3),n.fill()}}if(s==="on"){n.strokeStyle="rgba(150,215,255,.9)",n.lineWidth=i*.14,n.lineCap="round";for(let a=-3;a<=3;a++)n.beginPath(),n.moveTo(t,e-.75*i),n.quadraticCurveTo(t+a*.45*i,e-(2.1-Math.abs(a)*.12)*i,t+a*.85*i*.55+a*.1*i,e-.15*i),n.stroke();n.fillStyle="rgba(190,235,255,.35)",n.beginPath(),n.ellipse(t,e-.5*i,1.3*i,1*i,0,Math.PI,0),n.fill()}}function Yc(n,t,e,i,s,r){let a=r?Math.sin(s*18):0,o=i;if(n.save(),n.translate(t+.5*o,e),n.scale(-1,1),ri.dog){let l=1.9*o,c=l*ri.dog.naturalHeight/ri.dog.naturalWidth;n.scale(-1,1),n.translate(.3*o,-Math.abs(a)*.06*o),n.drawImage(ri.dog,-l/2,-c,l,c),n.restore(),r&&(n.fillStyle="#ffe04a",n.font=`900 ${i*.9}px system-ui`,n.textAlign="center",n.fillText("!",t+.4*i,e-1.6*i));return}n.strokeStyle=ct,n.lineWidth=o*.08,n.lineJoin="round",oe(n,-.5*o,-.9*o+Math.abs(a)*.05*o,1.2*o,.6*o,.3*o),n.fillStyle="#c8905a",n.fill(),n.stroke();for(let[l,c]of[[-.35,1],[-.05,-1],[.3,1],[.55,-1]])oe(n,l*o+c*a*.12*o,-.4*o,.16*o,.4*o,.07*o),n.fillStyle="#a8703a",n.fill(),n.stroke();_t(n,.78*o,-.95*o,.32*o,.28*o,"#d8a06a",ct),_t(n,1*o,-.85*o,.15*o,.12*o,"#3a2a1a"),_t(n,.82*o,-1.02*o,.05*o,.06*o,ct),n.beginPath(),n.moveTo(.6*o,-1.15*o),n.lineTo(.5*o,-.7*o-Math.abs(a)*.1*o),n.lineTo(.75*o,-1*o),n.closePath(),n.fillStyle="#7a4a22",n.fill(),n.stroke(),n.strokeStyle="#c8905a",n.lineWidth=o*.12,n.lineCap="round",n.beginPath(),n.moveTo(-.5*o,-.7*o),n.quadraticCurveTo(-.9*o,-1*o-a*.2*o,-.8*o,-1.2*o),n.stroke(),n.restore(),r&&(n.fillStyle="#ffe04a",n.font=`900 ${i*.9}px system-ui`,n.textAlign="center",n.fillText("!",t+.4*i,e-1.6*i))}function Cr(n,t,e,i,s,r=1.1,a=!0){let o=r*i*.5+.05*i;if(n.save(),n.translate(t+r*i/2,e-o),n.rotate(-s*5),ri.jack){n.drawImage(ri.jack,-o*1.05,-o*1.05,o*2.1,o*2.1),n.restore();return}_t(n,0,0,o,o*.95,"#ff8a20",ct),n.strokeStyle="#c85a10",n.lineWidth=i*.08;for(let l of[-.5,0,.5])n.beginPath(),n.ellipse(0,0,Math.abs(l)*o+o*.15,o*.93,0,-1.3,1.3),n.stroke();n.fillStyle="#ffe04a",n.beginPath(),n.moveTo(-o*.5,-o*.1),n.lineTo(-o*.15,-o*.1),n.lineTo(-o*.32,-o*.45),n.fill(),n.beginPath(),n.moveTo(o*.5,-o*.1),n.lineTo(o*.15,-o*.1),n.lineTo(o*.32,-o*.45),n.fill(),n.fillRect(-o*.4,o*.2,o*.8,o*.18),n.fillStyle="#4aa840",n.fillRect(-o*.08,-o*1.1,o*.16,o*.3),n.restore()}function Kc(n,t,e,i,s,r,a){let o=1.6*s,l=4.2*s,c=t.push>0?Math.sin(a*40)*s*.06*Math.min(1,t.push*3):0;n.save(),n.translate(c,0),n.fillStyle="#2f8a3a",n.strokeStyle=ct,n.lineWidth=s*.1;for(let d=0;d<6;d++)_t(n,e+o/2+(d%2-.5)*.3*s,i-.5*s-d*.68*s,.95*s,.55*s,d%2?"#38a046":"#2a7a34",ct);n.fillStyle="#ff6a8a";for(let d=0;d<6;d++)n.beginPath(),n.arc(e+.3*s+d*7%5*.25*s,i-.7*s-d*.62*s,.1*s,0,6.3),n.fill();n.restore();let h=e+o/2,u=i-l-.9*s;oe(n,h-1.1*s,u-.55*s,2.2*s,1.1*s,s*.3),n.fillStyle=r>=t.need?"#4ad07a":"#ffd24a",n.fill(),n.strokeStyle=ct,n.lineWidth=s*.1,n.stroke(),n.fillStyle="#2a1a3a",n.font=`900 ${.7*s}px Tajawal, system-ui`,n.textAlign="center",n.textBaseline="middle",n.fillText(`${t.need}`,h,u+s*.02),n.textBaseline="alphabetic"}function Zc(n,t,e,i,s,r,a,o){let l=t.defeated?Math.min(1,t.deflate/1.6):0,c=Math.sin(r*2)*.05+(t.dizzy>0?Math.sin(r*30)*.08:0),h=1-l*.55,u=i-(3.3-l*1.5)*s;n.save(),n.translate(e,0),n.strokeStyle=ct,n.lineJoin="round",n.lineCap="round",n.lineWidth=s*.07,n.strokeStyle="#d8d0c0";for(let f of[-1,1])n.beginPath(),n.moveTo(f*2*s,u+1.5*s),n.lineTo(f*4.2*s,i),n.stroke(),n.fillStyle="#c85a3a",n.fillRect(f*4.2*s-.12*s,i-.3*s,.24*s,.3*s);let d=["#ff8a20","#2a1a3a"];[[-1,0],[-1,1],[-1,2],[-1,3],[1,0],[1,1],[1,2],[1,3]].forEach(([f,M],S)=>{let A=f*(1.4+M*.3)*s,b=u+(.6+M*.25)*s,_=f*(3.4+M*.7)*s,w=u-(.8-M*.55)*s,T=f*(4.6+M*.95)*s,I=i,v=Math.sin(r*2+S)*.1*s;if(w+=v,l&&(w=i-.7*s,_*=.8),a&&f<0&&M===0){let q=a.t<a.tele?a.t/a.tele:1;if(a.type==="stomp"){let O=o-e;T=a.t<a.tele?O+0:O,_=(T+A)/2-.6*s,w=a.t<a.tele?u-(3.2+0)*s+q*.5*s:i-1.2*s,I=a.t<a.tele?u-(3.8-.3)*s:i,a.t<a.tele&&(T=O+1*s)}if(a.type==="swat"){let O=a.t>=a.tele;T=O?-5.5*s-(a.t-a.tele)/a.active*2*s:-2.6*s,I=i-(O?2.3:3.6)*s,_=(T+A)/2,w=I-1.2*s}}n.strokeStyle=ct,n.lineWidth=s*.95,n.beginPath(),n.moveTo(A,b),n.quadraticCurveTo(_,w,T,I),n.stroke(),n.strokeStyle=d[S%2],n.lineWidth=s*.72,n.beginPath(),n.moveTo(A,b),n.quadraticCurveTo(_,w,T,I),n.stroke(),n.strokeStyle="rgba(255,255,255,.35)",n.lineWidth=s*.16,n.beginPath(),n.moveTo(A,b-.2*s),n.quadraticCurveTo(_,w-.2*s,T,I-.2*s),n.stroke()}),n.save(),n.translate(0,u),n.scale(1+c*.5+l*.3,h*(1-c*.4)),n.rotate(c*.3);let x=n.createRadialGradient(-.8*s,-1*s,.2*s,0,0,3*s);x.addColorStop(0,"#6a3a98"),x.addColorStop(1,"#2a1a4a"),_t(n,0,0,2.7*s,2.4*s,x,ct),n.lineWidth=s*.12,n.stroke(),n.fillStyle="#ff8a20",n.globalAlpha=.9,n.beginPath(),n.ellipse(0,1*s,1.5*s,.7*s,0,0,6.3),n.fill(),n.globalAlpha=1,n.strokeStyle="rgba(255,255,255,.5)",n.lineWidth=s*.14,n.beginPath(),n.arc(-.6*s,-.7*s,1.7*s,3.6,4.5),n.stroke();let g=Math.max(-1,Math.min(1,(o-e)/(8*s))),m=[[-1.2,-.55,.72],[0,-.85,.82],[1.2,-.55,.72]];for(let[f,M,S]of m){_t(n,f*s,M*s,S*s,S*s*1.05,"#fff",ct);let A=S*.42;_t(n,(f+g*S*.35)*s,(M+.05)*s,A*s,A*s,l?"#aaa":"#1a1a2a")}n.strokeStyle=ct,n.lineWidth=s*.12,n.beginPath(),n.arc(0,.5*s,1.2*s,.25,2.9-(t.dizzy>0,0)),n.stroke(),n.fillStyle="#fff";for(let f=0;f<4;f++)n.beginPath(),n.moveTo(-.9*s+f*.6*s,1.35*s),n.lineTo(-.7*s+f*.6*s,1.65*s),n.lineTo(-.5*s+f*.6*s,1.35*s),n.fill();n.restore(),a&&a.type==="roll"&&a.t<a.tele&&Cr(n,-.6*s,u-3.4*s+2.4*s*(a.t/a.tele)*0+1.4*s*(a.t/a.tele),s,r,1.3),n.restore(),n.fillStyle="#6a6a78",n.fillRect(e+3.4*s,i-.6*s,1.2*s,.6*s)}function Xo(n,t,e,i,s,r){if(n.fillStyle=s,r==="pine"){for(let a=0;a<3;a++)n.beginPath(),n.moveTo(t-i*(.5-a*.1),e-i*(.6+a*.6)+i*.5),n.lineTo(t,e-i*(1.4+a*.6)),n.lineTo(t+i*(.5-a*.1),e-i*(.6+a*.6)+i*.5),n.fill();n.fillRect(t-i*.08,e-i*.6,i*.16,i*.6)}else n.fillRect(t-i*.07,e-i*1,i*.14,i*1),n.beginPath(),n.arc(t,e-i*1.4,i*.62,0,6.3),n.fill(),n.beginPath(),n.arc(t-i*.4,e-i*1.1,i*.4,0,6.3),n.fill(),n.beginPath(),n.arc(t+i*.4,e-i*1.15,i*.42,0,6.3),n.fill()}function vr(n,t,e,i,s){let r=t==="lane"?36:t==="mid"?40:48,a=12,o=document.createElement("canvas");o.width=Math.ceil(r*e*i),o.height=Math.ceil(a*e*i);let l=o.getContext("2d");l.scale(i,i);let c=a*e,h=fs(s*131+(t==="far"?1:t==="mid"?2:3)),u=r*e;if(t==="far"){l.fillStyle=n.hill,l.beginPath(),l.moveTo(0,c);for(let d=0;d<=u;d+=6)l.lineTo(d,c-e*(3.2+1.6*Math.sin(d/u*6.2832*2)+.7*Math.sin(d/u*6.2832*5)));l.lineTo(u,c),l.closePath(),l.fill();for(let d=0;d<9;d++)Xo(l,(d/9+.04)*u,c-e*2.2,e*(1.2+h()*.9),n.tree,d%2?"pine":"round");if(n.id==="mansion"){l.fillStyle=n.tree;let d=u*.5;l.fillRect(d-3*e,c-7*e,6*e,5*e),l.beginPath(),l.moveTo(d-3.4*e,c-7*e),l.lineTo(d,c-10*e),l.lineTo(d+3.4*e,c-7*e),l.fill(),l.fillRect(d-4*e,c-9*e,1.2*e,7*e),l.fillStyle="#ffd860",l.fillRect(d-1*e,c-5.6*e,.6*e,.9*e),l.fillRect(d+1*e,c-5.6*e,.6*e,.9*e)}}else if(t==="mid"){l.fillStyle=n.hill2,l.beginPath(),l.moveTo(0,c);for(let d=0;d<=u;d+=6)l.lineTo(d,c-e*(1.2+.7*Math.sin(d/u*6.2832*3)));l.lineTo(u,c),l.closePath(),l.fill();for(let d=0;d<6;d++){let p=(d+.5)*(u/6),x=e*(3.4+h()*1.4),g=e*(2.8+h()*1.6);l.fillStyle=n.tree,l.fillRect(p-x/2,c-g-e*.6,x,g+e*.6),l.beginPath(),l.moveTo(p-x/2-e*.3,c-g-e*.6),l.lineTo(p,c-g-e*1.9),l.lineTo(p+x/2+e*.3,c-g-e*.6),l.closePath(),l.fill(),l.fillStyle="#ffd860";for(let m=0;m<2;m++)h()<.8&&l.fillRect(p-x*.28+m*x*.34,c-g+e*.2,e*.5,e*.7);d%2===0&&Xo(l,p+x*.7,c,e*1.4,n.tree,"round")}if(n.prop==="hay")for(let d=0;d<5;d++)l.fillStyle="#c89a3a",l.beginPath(),l.ellipse((d+.3)*u/5,c-e*.5,e*.9,e*.6,0,0,6.3),l.fill();if(n.prop==="lantern"||n.prop==="bunting"){l.strokeStyle="rgba(255,255,255,.4)",l.lineWidth=e*.06,l.beginPath(),l.moveTo(0,c-e*6),l.quadraticCurveTo(u/2,c-e*4.2,u,c-e*6),l.stroke();for(let d=1;d<12;d++){let p=d/12,x=p*u,g=c-e*(6-1.8*Math.sin(p*Math.PI));l.fillStyle=["#ff9a4a","#ffd24a","#ff6aa0","#7ad0ff"][d%4],l.beginPath(),l.arc(x,g+e*.4,e*.28,0,6.3),l.fill()}}}else{let d=c-e*.2;l.fillStyle=n.ground,l.fillRect(0,d-e*1,u,e*1),l.strokeStyle=ct,l.lineWidth=e*.05;for(let p=.4*e;p<u;p+=.7*e)l.fillStyle=n.prop==="fence"?"#2a2038":"#e8dcc8",l.beginPath(),l.moveTo(p,d),l.lineTo(p,d-1.1*e),l.lineTo(p+.2*e,d-1.3*e),l.lineTo(p+.4*e,d-1.1*e),l.lineTo(p+.4*e,d),l.closePath(),l.fill(),l.stroke();l.fillStyle=n.prop==="fence"?"#2a2038":"#d8ccb8",l.fillRect(0,d-.85*e,u,.14*e),l.fillRect(0,d-.4*e,u,.14*e);for(let p=0;p<4;p++){let x=(p+.3)*u/4+h()*e*2;_t(l,x,d-.5*e,.9*e,.7*e,"#2a7a36",ct)}for(let p=0;p<6;p++){let x=(p+.5)*u/6+(h()-.5)*e;_t(l,x,d-.3*e,.4*e,.33*e,"#ff8a20",ct),l.fillStyle="#ffe04a",l.fillRect(x-.14*e,d-.38*e,.1*e,.1*e),l.fillRect(x+.05*e,d-.38*e,.1*e,.1*e)}for(let p=0;p<3;p++){let x=(p+.7)*u/3;l.fillStyle="#2a2a3a",l.fillRect(x-.07*e,d-3.4*e,.14*e,3.4*e),l.fillStyle="#ffe49a",l.beginPath(),l.arc(x,d-3.6*e,.32*e,0,6.3),l.fill();let g=l.createRadialGradient(x,d-3.6*e,0,x,d-3.6*e,3*e);g.addColorStop(0,"rgba(255,220,130,.5)"),g.addColorStop(1,"rgba(255,220,130,0)"),l.fillStyle=g,l.fillRect(x-3*e,d-6.6*e,6*e,6*e)}for(let p=0;p<3;p++)Xo(l,(p+.15)*u/3,d-e*.5,e*1.6,n.tree,"round")}return{canvas:o,w:r,h:a}}function jc(n,t,e,i){let s=document.createElement("canvas");s.width=Math.ceil(t*i),s.height=Math.ceil(e*i);let r=s.getContext("2d");r.scale(i,i);let a=r.createLinearGradient(0,0,0,e);a.addColorStop(0,n.skyTop),a.addColorStop(.55,n.skyMid),a.addColorStop(1,n.skyBot),r.fillStyle=a,r.fillRect(0,0,t,e);let o=fs(77);for(let l=0;l<60;l++){r.fillStyle=`rgba(255,255,255,${.25+o()*.6})`;let c=.6+o()*1.6;r.beginPath(),r.arc(o()*t,o()*e*.5,c,0,6.3),r.fill()}return s}function Jc(n,t,e,i,s){let r=n.createRadialGradient(t,e,i*.5,t,e,i*3);r.addColorStop(0,"rgba(255,240,190,.45)"),r.addColorStop(1,"rgba(255,240,190,0)"),n.fillStyle=r,n.fillRect(t-i*3,e-i*3,i*6,i*6),n.fillStyle=s.moon,n.beginPath(),n.arc(t,e,i,0,6.3),n.fill(),n.fillStyle="rgba(160,140,170,.35)";for(let[a,o,l]of[[-.3,-.2,.22],[.25,.1,.16],[-.1,.4,.12]])n.beginPath(),n.arc(t+a*i,e+o*i,l*i,0,6.3),n.fill()}function Qc(n,t,e,i,s,r){n.save(),n.translate(t,e),n.rotate(s),n.fillStyle=r,n.beginPath(),n.moveTo(0,-i),n.quadraticCurveTo(i*.8,-i*.2,0,i),n.quadraticCurveTo(-i*.8,-i*.2,0,-i),n.fill(),n.restore()}function $c(n,t,e,i,s,r,a,o,l,c){let h=n.createRadialGradient(t+i*1.8,e,0,t+i*1.8,e,i*4.2);h.addColorStop(0,"rgba(255,200,110,.35)"),h.addColorStop(1,"rgba(255,200,110,0)"),n.fillStyle=h,n.fillRect(t-i*3,e-i*3,i*10,i*4),yr(n,s,r,a,t,e,1.9*i,!1,o)}function th(n,t,e={}){let i=n.prototype.play,s=n.prototype.unlock;function r(a){if(!(a._smp||!a.ctx)){a._smp={};for(let[o,l]of Object.entries(t))try{let c=atob(l.split(",")[1]),h=new Uint8Array(c.length);for(let d=0;d<c.length;d++)h[d]=c.charCodeAt(d);let u=a.ctx.decodeAudioData(h.buffer,d=>{a._smp[o]=d},()=>{});u&&u.catch&&u.catch(()=>{})}catch{}}}s&&(n.prototype.unlock=function(...a){let o=s.apply(this,a);return r(this),o}),n.prototype.play=function(a,o){let l=this.ctx;if(l&&l.state==="running"&&!this.muted&&this.on!==!1){r(this);let c=this._smp&&this._smp[a];if(c){let h=l.createBufferSource(),u=l.createGain();h.buffer=c,u.gain.value=e[a]||.8,h.connect(u),u.connect(this.sfx||this.master||l.destination),h.start(l.currentTime+.005);return}}return i.call(this,a,o)}}function eh(n,{gain:t=.5,file:e="music.mp3"}={}){let i=n.prototype.unlock,s=n.prototype.setTune;function r(a){if(a._song||!a.ctx)return;a._song="loading";let o;try{o=new URL(e,document.baseURI).href}catch{return}let l=a.ctx;fetch(o).then(c=>c.ok?c.arrayBuffer():Promise.reject()).then(c=>l.decodeAudioData(c)).then(c=>{if(a.ctx!==l)return;let h=l.createBufferSource(),u=l.createGain();h.buffer=c,h.loop=!0,u.gain.value=t,h.connect(u),u.connect(a.master||l.destination),h.start(),a._song=h,a.music&&a.music.gain&&(a.music.gain.value=0),s&&s.call(a,null)}).catch(()=>{a._song=null})}n.prototype.unlock=function(...a){let o=i?i.apply(this,a):void 0;return r(this),o},s&&(n.prototype.setTune=function(a){if(!this._song)return s.call(this,a)})}var nh={bell:"data:audio/mpeg;base64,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qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+zjE7QAN/NMSLmUsQiSeJbT0j4Cqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+zjEwAPIeF0oQaRlAAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",candy:"data:audio/mpeg;base64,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",scare:"data:audio/mpeg;base64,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qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+zjE1YAKNL8eNZMAAn4zJice0ACqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+zjEvgPJyDkmXGGAAAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",cheer:"data:audio/mpeg;base64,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",boing:"data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+zjAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAA8AAA2AACAgICAgIDAwMDAwMDBAQEBAQEBQUFBQUFBQYGBgYGBgYHBwcHBwcICAgICAgICQkJCQkJCQoKCgoKCgsLCwsLCwsMDAwMDAwMDQ0NDQ0NDg4ODg4ODg8PDw8PDw8P///////wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkBUAAAAAAAAANgIogDfsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+zjEAAAG9BFq9DGAIgMVrjcfgAIBSTabcDucCAAAAAA4Jw+oH34kOVAgD4flwcBAECgIA+D5+U/yjv//RBAEAwD7///f0KBB2D+ggSQAiU4nJLLbdLZLGwAhQaTQQ3nWI+9EdGKC4T4nhchQZFZEksqljSn+Ze4sltM3eC0Jace8612Uxme+hrvfuQyupNdyx5jXu//2qS7z/q6pqsZvVe6/u8dTH/+8asVjYBsBoFRCUY8zWHJk8sOhR1NbW7yYRJnrBy2FQaEIK9/9qmkAlHLXdYkwkFr/+zjEBQAMOU1xvPaAMXyqLTWHnabJ2hFIdCP4NPZ1EiCnVrjCJDhMpEKTR6gUELJSIHURVNQWSSkXSSMj76unWsuGutdtmsm9PujUdLp5MTk2Wz/zE6tFbfrUvR0V9Xtv0VbGj//6v/zxxP5UlAMtK2WxpATW/aqrFV03MOdeZYw8SNb5DGNHx5vmhhRttxcDyi6ZBfa7XTNVyIjNEk1VIT2CJdX2ejXMV9CSXLmLAkXevfnmc3/fbXohfTUx9Gx5yX/p9qO2vciy9FEAAJq5HEkLU5MFU1X/+zjEBgALbJ9TTL0NEZoprDWDFo7ERggqdnkVJFWIdQzyW5RRQUkfKO29jnifkCZq5SAvntVy1zSjJAjSknf8TQc2v1WzfCczXw0yXbgix10XMB5i1xgAraUM5xPS/+/tgX99aIAQMttujaAj8m0gW+XOJSj6Y83jMFQ894IrhhI22zjqH6upvGMOzO/DEbQchNZwDO0CpNFTMYb2q7KV7mZ61E1RRUgqUrP92iLDH/6d/zSLMExExt7oVwiARhbS6/29PMJuFTvYKgAA7ciaIAgm7MlQiPD/+zjEBoALyRVPTQxUsY4p6zWRnq4YxBZidILIr6bxiZMVtYpHPZfiziU26y8c/4zqXd2+3RRtzQ5glFjHDlky3B0+//0DGABZqlRy3ZCIYZH7/V9L22MUbSYrdRlhxnPu/rjGkfuQQIRblusjQCi8N3U21Is+iYx+lXD9Kk6lzQUKT9nPjtWt3G7ZY4PzZ78Z1qrSq8cug0bIqEBQMsWhSqfD/9jRQBzwR5gvKc7Lf/z+iNCKcatHms6u9/eOhllStP//3ZCQw8imQYBadlu1rADcWz5rZX3/+zjEBwALxO9ZrA0TMZYcZUntjSmriVgxo2t43dRBB66kTXSqO5Yevn2UlYRnXDFwCIjSkdbS/QdWjEEdVUQlC6EjHV6g5gyYRgtVHNyvrfst/8fK+tIME9T2uSeas7YUlXPhNZ1YABARDBbAIZCYEAkZgnAgDoFYBBWMAsUEBSdmEICGbMEEiSZPQAYlBQcYCPAtSRzdpH1SE+76yy6EstXpbb3T0rmTPcjA9GYEzZND715vLYuXSfBNRRr2T59//U7S9I1H8Ju1lQAAD/9ACToSuYMbHpr/+zjEBoJMLKMvLPUjoXuVZeXdjSw0HRQEKAYwBM04gfgylJcMBhJ0wWLlG1m6dphMJI8ASmDo3Grg+rwHPmesI5+T1HtNas90V6j3zvw/jlavUXT1e9y5X55tclihA7QIk4dU1tJfaf1gnf4JAgwOAtOsdAQyXOMIAtKUaAgzRao4hEkz0PUMEBycgRmcgqViW5iBCFgGR0zIVmVZVGXZiMv3GZVzEKZTjMJQYhQImj0IKS2RseUZOjZNCIYlCSDs+yszyWw5etVVkAAKxNhhAiOZ2cZzsfr/+zjEB4MLrKMoTHDD0ZcTZEneDWBeBcwgFlH+mEbdEpgQFJqmKTAcNMRmABII+qDF3k6HtZ8BQNN2JSSCkw7NrXS7/5iell/M3afZzc/uezVvye37Y6RuwaTC8LhNCuSe64Lk0AAIDsaAwqAKMhIYMj2dCgkYrgSYjBwYYhCZuvkfuguYgCOYTBwwDzMClOsO02iUUfk51joT2nuek46T1OW9l61TX7BCWRz5DdWRagO9SGV4nOSHuT2A6MCpkSlLHN9On/////QqTkQAAQ9h1lK8BGOzaQP/+zjEBwNKZJEsbmjK6VQIJIXNYYrCE+TBVACFQ2Z2dpxhrHcWKAsyMOWNniM+fHgLsyF2WeOHL+xo0ErHs4/X/dufERnz74NRaEtOb4x97r/SkKY9S/aPjc4+AV1uyo+MCAy/Fj7KvDjOhIIQEPAMkWBkDKm6TeBgMWRKoQy8Q4lE14ti9LCyqYemwSOQHclVHZPCeEy7QOGCsaEXGkNFCSAokul45jRRSy7tt//1VR6ACJv3DjboqGAQgAEMdXQ4YEi/QyMzAg6MfhYyDVjR6pB5wkyyFlb/+zjEFANKSJMiTmRswUMTJMnNjPVAOVFgaeHLt2fphkqmo7R9+3vb/1CmX5M9dUCE4Emkm2fg4YCQXJDEJTqb1wL+bDlzQyYHFxneJGlAiAowgJbkl6YOjHB9B9t6ApdkjvK7R+LZGRjRiwA1x5avz1bO54ugiQfzYi5ch0OhoTDxRdMiLSladAkYPfr38fseQAYVZhiIum2JLgwSIjnQuDjGECpdrNnBMFhwwqLjhYyFjQIiEwWSujBgFEIVxO3T/lfqzrFtessIuQrLahmERFYSoP+z9iD/+zjEJANKZJsiTmBugUIM48XMJch15XwzO+n/99//9Dngcd31lLdVwXvCpSONlEOiyaTUpW5LMBGFzLjROVGgXOJjKALBQ7IJE1VxxhTV9nj0Da7/fxpK9/7KBONJrAKzQLJWljXVezyX6nlYau9HYnAguGnzTtjrLp4Ghkyg1T4aNEjNvk6ZpfqfrdzNYo64XNtOU9lF6aGYnGmyvOpZSUmOqyRUHmfe20DCjx4aBFcjh94LpRPXql6Of19l9yuy/XR9xUI5DLk7h1kjFWOCMHGkg3LdPnT/+zjEM4MKbFkeLm0pQTgQZAm2Cgj0Vn5gOVzrERCGmIgBnL0PDkFLmK8zg5B2YItTYoIOIAAYhG3URcrtPpdgzk0Coz9N3q//b/s/R+v9VQAAIUbRcgHYMgGySNQVKoOYdDA5Aj+NWpRrxdt4DEQhGAAwNEX3HkUcXUxd8UCSbE0UEyw8FaIpNbqae+9P2/9bvb6afX//sAAABghOqilMabCpUDgJM0ABJkKIc5ck1WBgRlOpSzFlU1RGHR/2u9RuL12PXICFZlPb23Uusk06veXUuiTWzVT/+zjERAII+FkpQu1lQT4K4028GZDOrflrPK8l3/9Xb/19sgeVBAHKTdM9Ubf1di+m1U1MENDS5A/0cNKDkz4ci7dZ60/q8BAGZUIkY1OjJKSKbyiAYKm04utQaSVtsylHc6r7tXZ6/9VH+3/vbesFA8JNsB5JGAs+8lIBRlxiyqdlXm5lK3pRPtohKC7BRoy0uHQSNFFAe3sc+igM3PMJcQ79dHPq+y/V2evdsW6wp9yKKbkWFsluXGqdqwMvqmgOFK4YUWSMrmEYla8bAOCs8RM8wTpKQiD/+zjEWYMJQE0cTeRsgRMHI4idpNjn4614+v++Ju3q/78qb2V7XyXCB/R3eqn/2///f3I/USQAQGBAABKOKwq+dFE2Ko7gRA08u7DRKIP+DlDbo1Gh0HwCwJ0HUILJLODQFzjjFBFEc1BWZjIEwVCKlIixeupN3E7jNkmQQwJwojmjKlIixFq73yDk2Wy4YuV5iTJFTIvF4xNW3+qXEEzNNM0QZFSSS0WUkkuyN66umm5ogAz5wBlYdKuqRs8+CADE4IAmH245iDCbEKRx2g2QMp5D5ByiGmT/+zjEc4AIdJseVaQAAkGh5I8xEAC8OYgxclgCgAgPFqFb1q1WrVrtZYGgaeEwVDSwVPQaBq6sFTx1QNHi0S///5H/7ip3p87EUGlMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEawPJGETkHPYAAAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",win:"data:audio/mpeg;base64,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gFp9GgUZBZrg6or0vWMd1oK5/7hK+1zn08qV8e/zyQNmTk1EWW3hGRFp6jbDox6re5X91wrt+qYdvuS1Gx1K966UgEWFAmGDhQxZHOJZcMD/+zjE7QMLLUccR5i0waWf4kjzDtigckQpzwZVowUkSp2rXJYU1bw4z43gdwvljWW9TPj+Sj0kbnQTNqERVgcILVgwmVFM6OpRkHB50oIV7ecGdRlvJ6xQizldQF7sY0w3UTDtN2PbqktPlBtTrqSwJlpP+/OUWJLVEclwiemDqmR/FRoFR3wPJ3SDKOeoO+FPZvh9zxSYpnmFEnrSMy/HBJZEOG5Ajopu2FNBH/EZn2qjaak06/n2IlWqHZ5Ss+iVS2/Ri9U2/Hk9zJ9LjCkCISxKgtSWKQn/+zjE7QMMfNkSJ5j0kYcX4sjHmkjYrhNUoWR3oYh6afI05xN0xl81FsdK9RpRdMpRqIyR/npp0r04aBhiHk2EYG+bJbw4xVgaAGuqnjcc4+DtWnTc4HXItGhXfcKv9sjA4rWMlEp1yo0tpbdMJMZTPhSBrgfwzcsrJdj8vfpGpEhfmohzyW5ErwnI8uOLeI42dP2Mn+XT8hsLCTGudJIWv///gCI/tFhRVGrHjESQu5ejgjJQW8wDHLohKrmT6IQw/yaCFp4ginYzYO8thxFIegp4vgVBfSX/+zjE64AIZKEnIrByYeyh4YTzItHrZzkLFkLAIuNsLwkoh49IaYkhd08hhzqRFikPgOD2btCIS34V6Ysk8kCKB8eBuYHBVCsOKpz98/KiV4sEsUoYeUgFlG0gQPWgecimUsyI8h/7IlmGf/9//O4BxFpJ+pxIg8ycBekBg5HGJFonInJEcokeEljTt7yUkKWCwSef5w7SKBKyOmonJEVEgeJDyMqCQlIkyQVAQlEpEkzwWIjERQC1FSRFHvd/86//+qpMQU1FMy4xMDCqqqqqqqqqqqqqqqr/+zjE7YMJeVceRIxL4kuu4YTzD4mqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+zjE34ATmPE7J7DaeSYNZMhjGOCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo="};var Sg="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",we=null,Ko=!1;function ih(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function sh(){ih(),Ko=!0;try{if(we||(we=document.createElement("audio"),we.src=Sg,we.loop=!0,we.preload="auto",we.setAttribute("playsinline",""),we.setAttribute("webkit-playsinline",""),we.setAttribute("x-webkit-airplay","deny"),we.volume=.01,we.addEventListener("pause",()=>{Ko&&!document.hidden&&setTimeout(()=>Ko&&we.paused&&we.play().catch(()=>{}),300)})),we.paused){let n=we.play();n&&n.catch&&n.catch(()=>{})}}catch{}}function rh(n,t){ih();try{n.addEventListener("statechange",()=>{n.state==="interrupted"&&!t()&&!document.hidden&&n.resume().catch(()=>{})})}catch{}}var Te=n=>440*Math.pow(2,(n-69)/12),_r=class{constructor(){this.ctx=null,this.muted=!1,this.tune=null,this.bed=null}unlock(){if(sh(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;rh(e,()=>!1),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,this.master.connect(i).connect(e.destination);let s=Math.floor(e.sampleRate*1.7),r=e.createBuffer(2,s,e.sampleRate);for(let c=0;c<2;c++){let h=r.getChannelData(c);for(let u=0;u<s;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/s,2.6)}let a=e.createConvolver();a.buffer=r,this.rev=e.createGain(),this.rev.gain.value=.22,this.rev.connect(a).connect(this.master),this.music=e.createGain(),this.music.gain.value=.35,this.music.connect(this.master),this.music.connect(this.rev),this.sfx=e.createGain(),this.sfx.gain.value=.85,this.sfx.connect(this.master),this.sfx.connect(this.rev);let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;this.noiseBuf=o,this.nextBeat=0,this._timer=setInterval(()=>this._schedule(),40),this.bedName&&this.setBed(this.bedName)}if(this.ctx.state!=="running"){try{let t=this.ctx.createBufferSource();t.buffer=this.ctx.createBuffer(1,1,this.ctx.sampleRate),t.connect(this.ctx.destination),t.start(0)}catch{}try{let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA");t.volume=.01,t.play().catch(()=>{})}catch{}this.ctx.resume()}}get on(){return!!this.ctx&&this.ctx.state==="running"}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}dispose(){if(clearInterval(this._timer),this.setBed(null),this.ctx)try{this.ctx.close()}catch{}this.ctx=null}tone(t,e,i,s,r,a=this.sfx,o=.005){let l=this.ctx;if(!l)return;let c=l.createGain();c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(r,i+o),c.gain.exponentialRampToValueAtTime(1e-4,i+s);let h=c;if(t==="sawtooth"||t==="square"){let d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.min(9e3,e*6+800),d.Q.value=.7,c.connect(d),h=d}h.connect(a);let u=t==="sine"?[0]:[-6,6];for(let d of u){let p=l.createOscillator();p.type=t,p.frequency.value=e,p.detune.value=d,p.connect(c),p.start(i),p.stop(i+s+.05)}}noise(t,e,i,s="lowpass",r=1e3,a=1,o=this.sfx,l){let c=this.ctx;if(!c)return;let h=c.createBufferSource();h.buffer=this.noiseBuf;let u=c.createBiquadFilter();u.type=s,u.frequency.setValueAtTime(r,t),l&&u.frequency.exponentialRampToValueAtTime(l,t+e),u.Q.value=a;let d=c.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(i,t+Math.min(.03,e/3)),d.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u).connect(d).connect(o),h.start(t,Math.random()),h.stop(t+e+.05)}slide(t,e,i,s,r,a,o=this.sfx){let l=this.ctx;if(!l)return;let c=l.createOscillator();c.type=t,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(i,s+r);let h=l.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.exponentialRampToValueAtTime(a,s+.02),h.gain.exponentialRampToValueAtTime(1e-4,s+r),c.connect(h).connect(o),c.start(s),c.stop(s+r+.05)}setBed(t){this.bedName=t;let e=this.ctx;if(!e)return;if(this.bed){let l=this.bed;l.g.gain.setTargetAtTime(1e-4,e.currentTime,.2),setTimeout(()=>{try{l.s.stop(),l.lfo.stop()}catch{}},900),this.bed=null}if(!t)return;let i=e.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;let s=e.createBiquadFilter();s.type=t==="wind"?"bandpass":"lowpass",s.frequency.value=t==="wind"?420:520,s.Q.value=t==="wind"?1.4:.6;let r=e.createGain();r.gain.value=1e-4;let a=e.createOscillator();a.frequency.value=t==="wind"?.12:.17;let o=e.createGain();o.gain.value=t==="wind"?.03:.045,a.connect(o).connect(r.gain),i.connect(s).connect(r).connect(this.sfx),i.start(),a.start(),r.gain.setTargetAtTime(t==="wind"?.06:.07,e.currentTime,.5),this.bed={s:i,g:r,lfo:a,f:s}}setTune(t){this.tune=t,this.nextBeat=0,this.loopStart=null}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||!this.tune||this.muted)return;let e=this.tune,i=60/e.tempo;this.loopStart==null&&(this.loopStart=t.currentTime+.1);let s=t.currentTime+.25;for(;this.loopStart+this.nextBeat*i<s;){let r=this.nextBeat%e.beats,a=this.loopStart+this.nextBeat*i;if(a<t.currentTime-.5){this.loopStart=t.currentTime+.1,this.nextBeat=0;break}for(let[o,l,c]of e.notes)Math.abs(o-r)<1e-6&&this.tone(e.wave||"triangle",Te(l),a,c*i*1.4,e.vol||.12,this.music,.01);e.groove!==!1&&!e.noGroove&&this._groove(e,r,a,i),this.nextBeat+=.5}}_groove(t,e,i,s){let r=Math.min(.2,(t.vol||.1)*1.3),a=c=>Math.abs(e-c)<1e-6,o=Math.abs(e-Math.round(e))<1e-6,l=e%4;o&&(l===0||l===2&&t.tempo>=100)&&(this.slide("sine",150,42,i,.17,r*1.9,this.music),this.noise(i,.02,r*.5,"lowpass",900,1,this.music)),o&&(l===1||l===3)&&t.tempo>=100&&this.noise(i,.12,r*.9,"bandpass",1800,.8,this.music),o||this.noise(i,.04,r*.45,"highpass",7e3,1,this.music),(a(0)||o&&l===0&&e%8===0)&&this.tone("sine",55,i,s*1.6,r*1.1,this.music,.02)}};var Eg=[[0,74,1],[1,77,.5],[1.5,74,.5],[2,72,1],[3,69,1],[4,70,1],[5,74,.5],[5.5,70,.5],[6,69,1],[7,65,1],[8,74,1],[9,77,.5],[9.5,81,.5],[10,80,1],[11,77,1],[12,76,.5],[12.5,74,.5],[13,73,1],[14,74,2]],wg=[[0,50,1],[2,57,1],[4,46,1],[6,53,1],[8,50,1],[10,57,1],[12,45,1],[14,50,1]],Tg=[[0,62,.5],[.5,62,.5],[1,65,1],[2,62,.5],[2.5,62,.5],[3,68,1],[4,67,.5],[4.5,65,.5],[5,62,1],[6,61,2],[8,62,.5],[8.5,62,.5],[9,65,1],[10,70,.5],[10.5,68,.5],[11,65,1],[12,64,1],[13,61,1],[14,62,2],[0,38,1],[2,38,1],[4,36,1],[6,37,1],[8,38,1],[10,41,1],[12,40,1],[14,37,1]],Fi=class extends _r{play(t,e=0){typeof window!="undefined"&&window.__cheerSfx&&window.__cheerSfx(t);let i=this.ctx;if(!i||i.state!=="running"||this.muted)return;let s=i.currentTime;switch(t){case"jump":this.slide("sine",330,700,s,.13,.08);break;case"land":this.noise(s,.08,.06,"lowpass",400);break;case"candy":this.tone("sine",Te(88+e%4),s,.1,.07),this.tone("sine",Te(95+e%4),s+.06,.14,.06);break;case"bell":for(let[r,a]of[[Te(76),0],[Te(72),.34]])this.tone("sine",r,s+a,.9,.16,this.sfx,.004),this.tone("sine",r*2.76,s+a,.4,.05,this.sfx,.004),this.tone("triangle",r*4.1,s+a,.15,.02,this.sfx,.004);break;case"join":[0,4,7].forEach((r,a)=>this.tone("triangle",Te(79+r),s+.25+a*.07,.14,.09)),this.slide("sine",300,520,s+.2,.3,.05);break;case"scare":this.slide("square",1500,500,s,.18,.05),this.slide("square",1700,600,s+.2,.18,.04);break;case"hit":this.slide("triangle",320,110,s,.22,.14),this.noise(s,.12,.08,"lowpass",700);break;case"recollect":this.tone("triangle",Te(84),s,.08,.08),this.tone("triangle",Te(91),s+.07,.12,.08);break;case"push":this.tone("triangle",Te(36),s,.16,.2),this.noise(s,.1,.06,"lowpass",300);break;case"break":this.noise(s,.5,.2,"highpass",1800,1,this.sfx,400),[0,4,7,12].forEach((r,a)=>this.tone("triangle",Te(72+r),s+a*.07,.25,.1));break;case"wake":this.slide("sawtooth",500,330,s,.1,.05),this.slide("sawtooth",520,340,s+.15,.1,.05);break;case"warn":this.slide("sine",140,260,s,.35,.1);break;case"boing":this.slide("sine",180,600,s,.22,.12),this.slide("sine",600,220,s+.2,.25,.08);break;case"cheer":[0,4,7,12].forEach((r,a)=>this.tone("triangle",Te(76+r),s+a*.06,.2,.1));break;case"deflate":this.noise(s,1.5,.12,"bandpass",1800,2,this.sfx,200),this.slide("sine",500,90,s,1.5,.08);break;case"win":[0,4,7,12,16,19,24].forEach((r,a)=>this.tone("triangle",Te(72+r),s+a*.1,.6,.14));break;case"oops":this.slide("sawtooth",300,200,s,.3,.05),this.slide("sawtooth",280,140,s+.3,.5,.05);break;case"buy":[0,4,7,12].forEach((r,a)=>this.tone("triangle",Te(72+r),s+a*.06,.25,.12));break;case"tap":this.tone("sine",640,s,.05,.07);break;default:break}}setMode(t){if(!t){this.setBed(null),this.setTune(null);return}this.setBed("wind"),t==="boss"?this.setTune({tempo:136,beats:16,wave:"square",vol:.05,notes:Tg}):this.setTune({tempo:112,beats:16,wave:"triangle",vol:.09,notes:[...Eg,...wg]})}};th(Fi,nh);eh(Fi);function Et(n,t={},...e){let i=document.createElement(n);for(let[s,r]of Object.entries(t))r==null||r===!1||(s==="class"?i.className=r:s.startsWith("on")?i.addEventListener(s.slice(2).toLowerCase(),r):s==="style"?i.style.cssText=r:i.setAttribute(s,r===!0?"":r));for(let s of e.flat())s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}function ah(n){let t="ar",e=!1;return{setLang:i=>{t=i==="en"?"en":"ar"},setGirl:i=>{e=!!i},getLang:()=>t,t:i=>{let s=`${i}_${e?"f":"m"}`,r=n[s]?s:i;return n[r]?n[r][t==="en"?1:0]:i},num:i=>t==="en"?String(i):String(i).replace(/[0-9]/g,s=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[s])}}function oh(n,t,e,i="#ffd23a"){return`
.${n}-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:${e}}
.${n}-root canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.${n}-layer{position:absolute;inset:0;pointer-events:none}
.${n}-layer button,.${n}-layer .${n}-card{pointer-events:auto}
.${n}-top{position:absolute;top:max(calc(var(--u)*2.5),env(safe-area-inset-top));left:calc(var(--u)*3);right:calc(var(--u)*3);display:flex;gap:calc(var(--u)*1.6);direction:ltr;align-items:center;justify-content:space-between}
.${n}-pill{background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.5) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*4);padding:calc(var(--u)*1) calc(var(--u)*3);display:flex;align-items:center;gap:calc(var(--u)*1.4);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4);white-space:nowrap}
.${n}-bar{flex:1;height:calc(var(--u)*2.4);border-radius:99px;background:rgba(0,0,0,.4);border:calc(var(--u)*.35) solid #fff;overflow:hidden;position:relative}
.${n}-bar b{display:block;height:100%;background:linear-gradient(180deg,#7af0d0,#2ab898);border-radius:99px}
.${n}-round{width:calc(var(--u)*10.5);height:calc(var(--u)*10.5);border-radius:50%;font-size:calc(var(--u)*5);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit;background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.5) solid #fff;color:#fff;box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4)}
.${n}-round:active{transform:scale(.94)}
.${n}-hint{position:absolute;left:50%;top:calc(var(--u)*17);transform:translateX(-50%);background:rgba(10,40,60,.78);border:calc(var(--u)*.4) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*3.8);padding:calc(var(--u)*1.2) calc(var(--u)*4);white-space:nowrap;opacity:0;transition:opacity .35s;pointer-events:none;max-width:94%;overflow:hidden;text-overflow:ellipsis}
.${n}-hint.show{opacity:1}
.${n}-dim{position:absolute;inset:0;background:rgba(5,25,40,.55);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*4);box-sizing:border-box;pointer-events:auto}
.${n}-card{background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.7) solid ${i};border-radius:calc(var(--u)*5);padding:calc(var(--u)*3.4) calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);width:calc(var(--u)*80);max-width:100%;max-height:100%;overflow:auto;box-sizing:border-box;color:#fff;box-shadow:0 calc(var(--u)*2) calc(var(--u)*6) rgba(0,10,30,.5)}
.${n}-logo{font-size:calc(var(--u)*10);font-weight:900;color:${i};-webkit-text-stroke:calc(var(--u)*.8) rgba(0,30,50,.9);paint-order:stroke fill;text-align:center;line-height:1.1}
.${n}-title{font-size:calc(var(--u)*8);font-weight:900;color:${i};-webkit-text-stroke:calc(var(--u)*.5) rgba(0,30,50,.8);paint-order:stroke fill;text-align:center;line-height:1.1}
.${n}-small{font-size:calc(var(--u)*3.8);font-weight:700;text-align:center;opacity:.95}
.${n}-stars{font-size:calc(var(--u)*11)}.${n}-stars .off{filter:grayscale(1);opacity:.3}
.${n}-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*5);color:#fff;border:none;border-radius:999px;padding:calc(var(--u)*1.6) calc(var(--u)*6);min-height:calc(var(--u)*11.5);cursor:pointer;background:linear-gradient(180deg,#6ae08a,#2fa85a);box-shadow:0 calc(var(--u)*.9) 0 #1a6a3a,inset 0 calc(var(--u)*.5) 0 rgba(255,255,255,.35);width:100%}
.${n}-btn.alt{background:linear-gradient(180deg,#ff8a6a,#e0502a);box-shadow:0 calc(var(--u)*.9) 0 #902a0a}
.${n}-btn.dark{background:linear-gradient(180deg,#4a9ab8,#2a6a88);box-shadow:0 calc(var(--u)*.9) 0 #0a3a50;font-size:calc(var(--u)*4.2)}
.${n}-btn:active{transform:translateY(calc(var(--u)*.5))}
.${n}-btn:focus-visible,.${n}-round:focus-visible,.${n}-lv:focus-visible,.${n}-bld:focus-visible{outline:calc(var(--u)*.7) solid ${i};outline-offset:calc(var(--u)*.5)}
.${n}-lvs{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.8);width:100%}
.${n}-lv{border:none;font-family:inherit;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.4) calc(var(--u)*.6);color:#fff;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.4);font-size:calc(var(--u)*2.8);background:linear-gradient(180deg,#4ab8d8,#2a78a8);box-shadow:0 calc(var(--u)*.6) 0 #0a3a60;min-height:calc(var(--u)*18)}
.${n}-lv i{font-style:normal;font-size:calc(var(--u)*6.5)}
.${n}-lv.lock{background:linear-gradient(180deg,#b8c4cc,#8a98a4);box-shadow:0 calc(var(--u)*.6) 0 #5a6a78}
.${n}-bot{position:absolute;left:calc(var(--u)*2);right:calc(var(--u)*2);bottom:max(calc(var(--u)*2),env(safe-area-inset-bottom));display:flex;gap:calc(var(--u)*1.6);justify-content:center;direction:ltr;align-items:flex-end}
.${n}-bld{font-family:inherit;font-weight:900;border:calc(var(--u)*.45) solid #fff;border-radius:calc(var(--u)*3);color:#fff;background:linear-gradient(180deg,${t},${e});padding:calc(var(--u)*1) calc(var(--u)*2);min-width:calc(var(--u)*17);font-size:calc(var(--u)*3);display:flex;flex-direction:column;align-items:center;cursor:pointer;gap:calc(var(--u)*.2);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4)}
.${n}-bld i{font-style:normal;font-size:calc(var(--u)*6)}
.${n}-bld.can{background:linear-gradient(180deg,#6ae08a,#2fa85a);animation:${n}pulse 1s infinite}
.${n}-bld.done{opacity:.55;filter:grayscale(.5)}
.${n}-bld small{font-size:calc(var(--u)*2.5);opacity:.95;font-weight:700}
@keyframes ${n}pulse{50%{transform:scale(1.07)}}
@media (orientation:landscape){.${n}-card{width:calc(var(--u)*115);max-width:94vw}.${n}-logo{font-size:calc(var(--u)*8)}.${n}-lvs{grid-template-columns:repeat(8,1fr)}.${n}-lv{min-height:calc(var(--u)*24);font-size:calc(var(--u)*3.2)}}
.${n}-soundpill{position:absolute;left:50%;bottom:calc(var(--u)*22);transform:translateX(-50%);z-index:30;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto}
`}var qg=[["\u0632\u0642\u0627\u0642 \u0627\u0644\u064A\u0642\u0637\u064A\u0646","Pumpkin Lane"],["\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0636\u0628\u0627\u0628\u064A\u0629","Foggy Park"],["\u0627\u0644\u0642\u0635\u0631 \u0627\u0644\u0648\u062F\u0648\u062F","Friendly Mansion"],["\u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0642\u0634","Haystack Farm"],["\u062A\u0644\u0651\u0629 \u062D\u0644\u0648\u0649 \u0627\u0644\u0630\u0631\u0629","Candy-Corn Hill"],["\u062C\u0633\u0631 \u0627\u0644\u0641\u0648\u0627\u0646\u064A\u0633","Lantern Bridge"],["\u0645\u0648\u0643\u0628 \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644","Midnight Parade"]],Rg={ghost:["\u0634\u0628\u062D \u0627\u0644\u0645\u0644\u0627\u064A\u0629","Sheet ghost"],pumpkin:["\u0628\u062F\u0644\u0629 \u064A\u0642\u0637\u064A\u0646\u0629","Pumpkin suit"],witch:["\u0633\u0627\u062D\u0631\u0629 \u0635\u063A\u064A\u0631\u0629","Little witch"],robot:["\u0631\u0648\u0628\u0648\u062A \u0643\u0631\u062A\u0648\u0646","Cardboard robot"],cat:["\u0642\u0637\u0629","Kitty"],mummy:["\u0645\u0648\u0645\u064A\u0627\u0621 \u0644\u0637\u064A\u0641\u0629","Friendly mummy"],dino:["\u062F\u064A\u0646\u0627\u0635\u0648\u0631","Dino"],bat:["\u062E\u0641\u0651\u0627\u0634","Bat"]},Pg={title:["\u062D\u0644\u0627\u0648\u0629 \u0648\u0644\u0627 \u0645\u0642\u0644\u0628","Trick or Treat"],sub:["\u0642\u064F\u062F \u0634\u0644\u0651\u0629 \u0627\u0644\u0623\u0637\u0641\u0627\u0644 \u0641\u064A \u0634\u0627\u0631\u0639 \u0627\u0644\u0647\u0627\u0644\u0648\u064A\u0646!","Lead the trick-or-treat crowd!"],play:["\u064A\u0644\u0627 \u0646\u0644\u0639\u0628","PLAY"],levels:["\u0627\u0644\u0634\u0648\u0627\u0631\u0639","STREETS"],costumes:["\u0627\u0644\u0623\u0632\u064A\u0627\u0621","COSTUMES"],settings:["\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A","SETTINGS"],exit:["\u062E\u0631\u0648\u062C","Exit"],back:["\u0631\u062C\u0648\u0639","Back"],resume:["\u0643\u0645\u0651\u0644","Resume"],restart:["\u0645\u0646 \u0627\u0644\u0623\u0648\u0644","Restart"],menu:["\u0627\u0644\u0642\u0627\u0626\u0645\u0629","Menu"],next:["\u0627\u0644\u0634\u0627\u0631\u0639 \u0627\u0644\u062A\u0627\u0644\u064A","Next street"],again:["\u0627\u0644\u0639\u0628 \u062A\u0627\u0646\u064A","Play again"],sound:["\u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A","Tap here for sound"],soundOn:["\u0627\u0644\u0635\u0648\u062A","Sound"],lang:["\u0627\u0644\u0644\u063A\u0629","Language"],on:["\u0634\u063A\u0651\u0627\u0644","On"],off:["\u0645\u0642\u0641\u0648\u0644","Off"],paused:["\u0627\u0633\u062A\u0631\u0627\u062D\u0629","Paused"],won:["\u062E\u0644\u0651\u0635\u0646\u0627 \u0627\u0644\u0634\u0627\u0631\u0639!","Street done!"],kids:["\u0627\u0644\u0623\u0637\u0641\u0627\u0644","Kids"],candy:["\u062D\u0644\u0627\u0648\u0629","Candy"],earned:["\u0643\u0633\u0628\u062A","Earned"],hintJump:["\u062F\u0648\u0633 \u0644\u0644\u0646\u0637\u060C \u0648\u0643\u0645\u0651\u0644 \u062F\u0648\u0633 \u0644\u0646\u0637\u0651\u0629 \u0623\u0639\u0644\u0649","Tap to jump, hold to jump higher"],hintHedge:["\u0627\u0644\u0633\u0648\u0631 \u0645\u062D\u062A\u0627\u062C \u0623\u0637\u0641\u0627\u0644 \u0643\u062A\u064A\u0631!","The hedge needs a big crowd!"],hintBoss:["\u0627\u0644\u0639\u0646\u0643\u0628\u0648\u062A \u0627\u0644\u0645\u0646\u0641\u0648\u062E! \u0627\u0633\u062A\u0646\u0649 \u0627\u0644\u062A\u062D\u0630\u064A\u0631 \u0648\u0627\u0646\u0637","The inflatable spider! Watch the warning"],tRoll:["\u0627\u0646\u0637 \u0641\u0648\u0642 \u0627\u0644\u064A\u0642\u0637\u064A\u0646\u0629!","Hop the pumpkin!"],tStomp:["\u0627\u0646\u0637 \u0639\u0627\u0644\u064A \u0648\u0643\u0645\u0651\u0644 \u062F\u0648\u0633!","Jump high and hold!"],tSwat:["\u0627\u0633\u062A\u0646\u0649 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636!","Stay on the ground!"],hintBell:["\u0627\u062C\u0631\u064A \u0642\u062F\u0651\u0627\u0645 \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u062F\u0627\u0641\u064A\u0629 \u0639\u0634\u0627\u0646 \u0627\u0644\u062C\u0631\u0633 \u064A\u0631\u0646\u0651: \u0623\u0637\u0641\u0627\u0644 \u0623\u0643\u062A\u0631!","Run past doors to ring the bell: more kids!"],hintGrumpy:["\u0627\u0644\u0628\u064A\u062A \u0627\u0644\u0632\u0639\u0644\u0627\u0646\u061F \u0627\u0646\u0637 \u0645\u0646 \u0641\u0648\u0642\u0647!","Grumpy house? Jump over it!"],hintHold:["\u0643\u0645\u0651\u0644 \u062F\u0648\u0633 \u0644\u0646\u0637\u0651\u0629 \u0623\u0639\u0644\u0649","Hold for a bigger jump"],hintFloat:["\u0643\u0645\u0651\u0644 \u062F\u0648\u0633 \u0648\u0637\u064A\u0631 \u0645\u0646 \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0637\u0627\u064A\u0631\u0629","Hold to fly through floating doors"],hintPit:["\u0627\u0646\u0637 \u0641\u064A \u0646\u0635 \u0627\u0644\u062D\u0641\u0631\u0629 \u0639\u0634\u0627\u0646 \u062A\u0627\u062E\u062F \xAB\u0645\u0645\u062A\u0627\u0632!\xBB","Jump in the middle of a pit for a Perfect"],perfect:["\u0645\u0645\u062A\u0627\u0632!","Perfect!"],buy:["\u0627\u0634\u062A\u0631\u064A","Buy"],wear:["\u0627\u0644\u0628\u0633","Wear"],worn:["\u0644\u0627\u0628\u0633\u0647 +","Wearing +"],locked:["\u0645\u0642\u0641\u0648\u0644","Locked"],street:["\u0634\u0627\u0631\u0639","Street"],win_m:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0648\u0631!","Well done!"],win_f:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0631\u0629!","Well done!"],sizeMsg:["\u0623\u0646\u062A \u0642\u062F\u062A","You led"],hold:["\u0627\u0636\u063A\u0637 \u0645\u0637\u0648\u0651\u0644\u0627\u064B","hold"]},mt=ah(Pg),Zo=class{constructor(t,e,i){this.el=t,this.post=i||(()=>{}),this.base=e.base||"./",mt.setLang(e.lang),mt.setGirl(e.gender==="girl"),this.easy=al(e.age),this.save=ps(e.save),this.sound=new Fi,this.sound.muted=!!this.save.muted,document.getElementById("tt-style")||document.head.append(Et("style",{id:"tt-style"},oh("tt","#ff9a3a","#7a2a8a","#ffd24a")+Lg)),this.root=Et("div",{class:"tt-root",dir:mt.getLang()==="en"?"ltr":"rtl"}),t.append(this.root),this.cv=Et("canvas"),this.root.append(this.cv),this.g=this.cv.getContext("2d"),this.layer=Et("div",{class:"tt-layer"}),this.root.append(this.layer),this.mode="menu",this.clock=0,this.fx=[],this.parts=[],this.held=!1,this.menuLevel=1,this.hinted={},this.leaves=Array.from({length:22},(s,r)=>({x:r*.137%1,y:r*.291%1,s:.5+r%5*.2,r,v:.05+r%4*.03})),this.kidStamp=new Map,this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this.pics={},hl(this.base,[...xr.map(s=>"houses_"+s.id),"dog"]).then(s=>{this.pics=s,Hc(s)}),this._bind(),this.last=performance.now(),this._fonts().then(()=>{this.showMenu(),this._loop()})}async _fonts(){try{let t=new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"});await Promise.race([t.load().then(e=>document.fonts.add(e)),new Promise(e=>setTimeout(e,900))])}catch{}}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.cv.width=Math.round(this.cw*this.dpr),this.cv.height=Math.round(this.ch*this.dpr),this.u=Math.min(this.ch/9.6,this.cw/17.5),this.gy=this.ch>this.cw?this.ch*.77:this.ch*.5+9.6*this.u*.3,this.hx=this.cw*.26,this.root.style.setProperty("--u",`${Math.min(Math.min(this.cw,this.ch)/100,6.2)}px`),this.tiles=null,this.skyKey="",clearTimeout(this._rt)}_ensureArt(){let t=xr[this.themeIdx||0],e=`${this.themeIdx}|${this.cw}|${this.ch}`;if(this.tiles&&this.tilesKey===e)return;let i=this.u,s=this.dpr;this.tiles={far:vr(t,"far",i,s,this.themeIdx),mid:vr(t,"mid",i,s,this.themeIdx),lane:vr(t,"lane",i,s,this.themeIdx)},this.sky=jc(t,this.cw,this.ch,s),this.tilesKey=e,this.fog=this._fogSprite(t)}_fogSprite(t){if(!t.fog)return null;let e=document.createElement("canvas");e.width=512,e.height=128;let i=e.getContext("2d");for(let s=0;s<9;s++){let r=i.createRadialGradient(40+s*54,64,0,40+s*54,64,70);r.addColorStop(0,`rgba(235,240,255,${t.fog*.45})`),r.addColorStop(1,"rgba(235,240,255,0)"),i.fillStyle=r,i.fillRect(0,0,512,128)}return e}_bind(){let t=()=>this.sound.unlock();for(let i of["pointerdown","pointerup","touchend","click","keydown"])this.root.addEventListener(i,t,{capture:!0,passive:!0});this.cv.addEventListener("pointerdown",i=>{i.preventDefault(),this.held=!0,this.pid=i.pointerId;try{this.cv.setPointerCapture(i.pointerId)}catch{}});let e=()=>{this.held=!1};this.cv.addEventListener("pointerup",e),this.cv.addEventListener("pointercancel",e),this.cv.addEventListener("lostpointercapture",e),this._onKey=i=>{let s=i.key;(s===" "||s==="ArrowUp"||s==="w"||s==="W")&&(this.mode==="play"&&i.preventDefault(),this.held=i.type==="keydown"),i.type==="keydown"&&(s==="Escape"||s==="p")&&this.mode==="play"&&this.pauseGame()},window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKey),this._onVis=()=>{document.hidden?(this.sound.suspend(),this.mode==="play"&&this.pauseGame()):this.sound.resume()},document.addEventListener("visibilitychange",this._onVis)}_soundPill(){let t=Et("button",{class:"tt-soundpill",onclick:()=>this.sound.unlock()},mt.t("sound"));this.layer.append(t);let e=()=>{this.root.isConnected&&(t.style.display=!this.sound.ctx||this.sound.on||this.sound.muted?"none":"block",setTimeout(e,600))};e()}btn(t,e,i=""){return Et("button",{class:`tt-btn ${i}`,onclick:()=>{this.sound.play("tap"),e()}},t)}card(...t){return Et("div",{class:"tt-dim"},Et("div",{class:"tt-card"},...t))}_attract(t){this.menuLevel=t,this.themeIdx=t-1;let e=Er(t);e.hazards=[],e.hedges=[],this.sim=new ki({level:t,data:e,startKids:7}),this.sim.hero.x=6}showMenu(){this.mode="menu",this.layer.replaceChildren(),this.sound.setMode(!1),(!this.sim||this.sim.state!=="run")&&this._attract(this.menuLevel);let t=Math.min(this.save.unlocked,ln);this.layer.append(this.card(Et("div",{class:"tt-logo"},mt.t("title")),Et("div",{class:"tt-small"},mt.t("sub")),this.btn(`${mt.t("play")} \xB7 ${mt.t("street")} ${mt.num(t)}`,()=>this.startLevel(t)),this.btn(mt.t("levels"),()=>this.showLevels(),"dark"),this.btn(`${mt.t("costumes")}`,()=>this.showShop(),"dark"),this.btn(mt.t("settings"),()=>this.showSettings(),"dark"),this.btn(mt.t("exit"),()=>this.post({type:"exit"}),"alt"))),this._soundPill()}showLevels(){this.layer.replaceChildren();let t=Et("div",{class:"tt-lvs"});for(let e=1;e<=ln;e++){let i=e<=this.save.unlocked,s=this.save.stars[e]||0;t.append(Et("button",{class:`tt-lv ${i?"":"lock"}`,onclick:()=>{i&&(this.sound.play("tap"),this.startLevel(e))}},Et("i",{},i?["","","","","","",""][e-1]:""),Et("span",{},mt.num(e)),Et("b",{},"".repeat(s)+"".repeat(i?3-s:0))))}this.layer.append(this.card(Et("div",{class:"tt-title"},mt.t("levels")),t,Et("div",{class:"tt-small"},qg.map((e,i)=>`${mt.num(i+1)} ${e[mt.getLang()==="en"?1:0]}`).join(" \xB7 ")),this.btn(mt.t("back"),()=>this.showMenu(),"dark"))),this._soundPill()}showShop(){this.layer.replaceChildren();let t=Et("div",{class:"tt-shop"});for(let e of ds){let i=this.save.owned.includes(e.id),s=this.save.equipped===e.id,r=Et("canvas",{width:100,height:135});r.getContext("2d").drawImage(Yo(e.id,0,0),0,0,100,135);let a=this.save.candy>=e.price,o=Et("button",{class:`tt-item ${s?"worn":""} ${!i&&a?"can":""}`,onclick:()=>this._shopTap(e)},r,Et("span",{},Rg[e.id][mt.getLang()==="en"?1:0]),Et("small",{},s?mt.t("worn"):i?mt.t("wear"):`${mt.num(e.price)}`));t.append(o)}this.layer.append(this.card(Et("div",{class:"tt-title"},mt.t("costumes")),Et("div",{class:"tt-pill"},`${mt.num(this.save.candy)}`),t,this.btn(mt.t("back"),()=>this.showMenu(),"dark"))),this._soundPill()}_shopTap(t){if(this.save.owned.includes(t.id))this.save.equipped=t.id,this.sound.play("tap");else{let e=cl(this.save,t.id);if(!e){this.sound.play("oops");return}this.save=e,this.sound.play("buy")}this.post({type:"save",save:this.save}),this.showShop()}showSettings(){this.layer.replaceChildren();let t=mt.getLang()==="en";this.layer.append(this.card(Et("div",{class:"tt-title"},mt.t("settings")),this.btn(`${mt.t("soundOn")}: ${this.save.muted?mt.t("off"):mt.t("on")}`,()=>{this.save.muted=!this.save.muted,this.sound.setMuted(this.save.muted),this.post({type:"save",save:this.save}),this.showSettings()}),this.btn(`${mt.t("lang")}: ${t?"English":"\u0627\u0644\u0639\u0631\u0628\u064A\u0629"}`,()=>{mt.setLang(t?"ar":"en"),this.root.setAttribute("dir",t?"rtl":"ltr"),this.showSettings()}),this.btn(mt.t("back"),()=>this.showMenu(),"dark")))}startLevel(t){this.level=t,this.themeIdx=t-1,this.sim=new ki({level:t,easy:this.easy,seed:(Date.now()&4095)+1}),this.mode="play",this.fx=[],this.parts=[],this.held=!1,this.sound.setMode("play"),this.won=!1,this.layer.replaceChildren(),this.crowdEl=Et("span",{},""),this.candyEl=Et("span",{},""),this.barEl=Et("b",{style:"width:0%"}),this.hintEl=Et("div",{class:"tt-hint"},""),this.crowdEl.className="tt-num",this.candyEl.className="tt-num",this.kidMark=Et("i",{class:"tt-mark"},""),this.layer.append(Et("div",{class:"tt-hud"},Et("div",{class:"tt-row"},Et("div",{class:"tt-paper tt-kids"},Et("i",{class:"tt-ico o"},""),this.crowdEl),Et("div",{class:"tt-paper tt-cand"},Et("i",{class:"tt-ico p"},""),this.candyEl),Et("button",{class:"tt-pause","aria-label":mt.t("paused"),onclick:()=>this.pauseGame()},"")),Et("div",{class:"tt-paper tt-prog"},Et("div",{class:"tt-track"},this.barEl,this.kidMark),Et("i",{class:"tt-ico d"},""))),this.hintEl),this._soundPill(),this.hint(mt.t("hintJump"),4.5),this.hinted={}}hint(t,e=3){this.hintEl.textContent=t,this.hintEl.classList.add("show"),clearTimeout(this._ht),this._ht=setTimeout(()=>this.hintEl.classList.remove("show"),e*1e3)}pauseGame(){this.mode==="play"&&(this.mode="paused",this.held=!1,this.sound.suspend(),this.layer.append(this.card(Et("div",{class:"tt-title"},mt.t("paused")),this.btn(mt.t("resume"),()=>{this.mode="play",this.sound.resume(),this.layer.querySelector(".tt-dim").remove()}),this.btn(mt.t("restart"),()=>{this.sound.resume(),this.startLevel(this.level)},"dark"),this.btn(mt.t("menu"),()=>{this.sound.resume(),this.showMenu()},"alt"))))}pause(){this.sound.suspend(),this.mode==="play"&&this.pauseGame()}_events(t){let e=this.sim,i=this.u;for(let s of t)switch(s.type){case"jump":this.sound.play("jump");break;case"land":this.sound.play("land");break;case"candy":this.sound.play("candy",e.candy),this._pop(s.x,s.y,["#ffd24a","#ff6a9a"],4);break;case"ring":s.kind==="friendly"?(this.sound.play("bell"),this.sound.play("join"),this.fx.push({x:s.x,y:s.high?3.6:2.4,t:0,text:`+${s.n}`,col:"#7aff9a"}),this._pop(s.x,s.high?2.8:1.6,["#ffd24a","#7aff9a","#fff"],14)):(this.sound.play("bell"),this.sound.play("scare"),this.fx.push({x:s.x,y:3.6,t:0,text:`-${s.lost}`,col:"#ff7a7a"}),this._pop(s.x,2.5,["#ff7a7a"],8));break;case"hit":this.sound.play("hit"),this.fx.push({x:e.hero.x,y:2.4,t:0,text:s.lost?`-${s.lost}`:"!",col:"#ff9a7a"});break;case"float":this.sound.play("bell"),this.sound.play("join"),this.fx.push({x:s.x,y:s.y+.6,t:0,text:`+${s.n}`,col:"#7aff9a"}),this._pop(s.x,s.y,["#ff7ab0","#ffd24a","#fff"],16);break;case"perfect":this.sound.play("cheer"),this.fx.push({x:s.x,y:s.y+1,t:0,text:mt.t("perfect"),col:"#ffd24a",big:!0}),this._pop(s.x,s.y,["#ffd24a","#fff"],14);break;case"recollect":this.sound.play("recollect"),this.fx.push({x:s.x,y:2,t:0,text:"+1",col:"#7aff9a"});break;case"return":this.sound.play("recollect");break;case"hedgePush":this.sound.play("push");break;case"hedgeBreak":this.sound.play("break"),this._pop(s.x+.8,1.5,["#38a046","#2a7a34","#ff6a8a"],26);break;case"wake":this.sound.play("wake");break;case"bossStart":this.sound.setMode("boss"),this.hint(mt.t("hintBoss"),3.5);break;case"bossTele":this.sound.play("warn"),this.hint(mt.t(s.attack==="roll"?"tRoll":s.attack==="stomp"?"tStomp":"tSwat"),s.tele+.6);break;case"bossHit":this.sound.play("boing"),this.sound.play("cheer"),this._pop(e.boss.x-1,3.5,["#ffd24a","#ff6a9a","#7ad0ff"],24);break;case"bossDown":this.sound.play("deflate");break;case"won":this._won(s);break;default:break}}_pop(t,e,i,s){for(let r=0;r<s&&this.parts.length<160;r++){let a=Math.random()*6.28,o=2+Math.random()*4;this.parts.push({x:t,y:e,vx:Math.cos(a)*o,vy:Math.sin(a)*o+2,t:0,life:.8+Math.random()*.5,col:i[r%i.length],s:.12+Math.random()*.12})}}_won(t){if(this.won)return;this.won=!0,this.mode="result",this.sound.setMode(!1),this.sound.play("win"),this.save=ll(this.save,this.level,t),this.post({type:"save",save:this.save}),this.layer.replaceChildren();let e=this.level<ln;this.layer.append(this.card(Et("div",{class:"tt-title"},mt.t("won")),Et("div",{class:"tt-stars"},...[1,2,3].map(i=>Et("span",{class:i<=t.stars?"":"off"},""))),Et("div",{class:"tt-small"},mt.t("win_"+(mt.t("win_f")===mt.t("win_m"),"m"))),Et("div",{class:"tt-pill"},`${mt.num(t.kids)}`),Et("div",{class:"tt-pill"},`${mt.t("earned")}${mt.num(t.earned)}`),e?this.btn(mt.t("next"),()=>this.startLevel(this.level+1)):null,this.btn(mt.t("again"),()=>this.startLevel(this.level),e?"dark":""),this.btn(mt.t("menu"),()=>this.showMenu(),"dark"))),this._soundPill()}_loop(){let t=e=>{if(!this.root.isConnected)return;let i=Math.min(.05,(e-this.last)/1e3);this.last=e,this.clock+=i;try{this._tick(i),this._draw()}catch(s){this._err||(this._err=!0,console.error(s))}this.raf=requestAnimationFrame(t)};this.raf=requestAnimationFrame(t)}_tick(t){let e=this.sim;if(e){if(this.mode==="play"||this.mode==="result"){let i=e.step(t,{held:this.held&&this.mode==="play"});i.length&&this._events(i),this.mode==="play"&&this._hud()}else this.mode==="menu"&&(e.step(t,{}),(e.state!=="run"||e.hero.x>e.L.len-40)&&this._attract(this.menuLevel%ln+1));for(let i of this.fx)i.t+=t;this.fx=this.fx.filter(i=>i.t<1.1);for(let i of this.parts)i.t+=t,i.vy-=12*t,i.x+=i.vx*t,i.y+=i.vy*t;this.parts=this.parts.filter(i=>i.t<i.life)}}_hud(){let t=this.sim;this.crowdEl.textContent=mt.num(t.kids.length),this.candyEl.textContent=mt.num(t.candy);let e=t.boss?t.boss.hp/t.boss.hpMax*100:t.progress()*100;this.barEl.style.width=`${e}%`,this.barEl.style.background=t.boss?"linear-gradient(180deg,#ff9a6a,#e0502a)":"",this.kidMark&&(this.kidMark.style.left=`${e}%`);let i=t.hero.x;!this.hinted.bell&&t.L.porches.some(s=>s.kind==="friendly"&&!s.rung&&s.x-i>3&&s.x-i<9)?(this.hinted.bell=1,this.hint(mt.t("hintBell"),3.5)):!this.hinted.grumpy&&t.L.porches.some(s=>s.kind==="grumpy"&&!s.rung&&s.x-i>3&&s.x-i<9)?(this.hinted.grumpy=1,this.hint(mt.t("hintGrumpy"),3.5)):!this.hinted.pit&&t.L.hazards.some(s=>s.type==="pit"&&s.w>1&&!s.passed&&s.x-i>3&&s.x-i<10)?(this.hinted.pit=1,this.hint(mt.t("hintPit"),3.5)):!this.hinted.float&&(t.L.floats||[]).some(s=>!s.got&&s.x-i>3&&s.x-i<10)?(this.hinted.float=1,this.hint(mt.t("hintFloat"),3.5)):!this.hinted.hold&&t.stats.rings+t.stats.dodged>=1&&t.L.hazards.some(s=>(s.type==="dog"||s.type==="jack"||s.type==="pit"&&s.w>2)&&!s.passed&&s.x-i>3&&s.x-i<12)?(this.hinted.hold=1,this.hint(mt.t("hintHold"),3.5)):!this.hinted.hedge&&t.L.hedges.some(s=>!s.broken&&s.x-i>2&&s.x-i<10)&&(this.hinted.hedge=1,this.hint(mt.t("hintHedge"),3.5))}_tile(t,e,i,s,r){let a=e.w*this.u,o=(s*i*this.u%a+a)%a;for(let l=-o;l<this.cw;l+=a)t.drawImage(e.canvas,l,r,a,e.h*this.u)}_costumeFor(t){let e=this.save.owned;return e[t.c%e.length]}_draw(){let t=this.g,e=this.sim;if(!e)return;this._ensureArt();let i=this.u,s=this.gy,r=this.cw,a=this.ch,o=xr[this.themeIdx||0],l=e.hero;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.direction="ltr",t.drawImage(this.sky,0,0,r,a);let c=l.x,h=g=>this.hx+(g-c)*i,u=this.pics&&this.pics["houses_"+o.id];if(u){let g=Math.round(s*.68+.6*i),m=u.naturalHeight*.8,f=Math.round(g*u.naturalWidth/m),M=`${o.id}|${f}|${g}`;if(this.bgKey!==M){let b=document.createElement("canvas");b.width=f,b.height=g;let _=b.getContext("2d");_.drawImage(u,0,0,u.naturalWidth,m,0,0,f,g),_.globalCompositeOperation="destination-out";let w=_.createLinearGradient(0,0,0,g*.38);w.addColorStop(0,"rgba(0,0,0,1)"),w.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=w,_.fillRect(0,0,f,g*.38),this.bgCv=b,this.bgKey=M}let S=s+.6*i-g,A=(c*i*.2%(f*2)+f*2)%(f*2);for(let b=0;b*f-A<r;b++){let _=b*f-A;_+f<0||(b%2?(t.save(),t.translate(_+f,S),t.scale(-1,1),t.drawImage(this.bgCv,0,0),t.restore()):t.drawImage(this.bgCv,_,S))}}else Jc(t,r*.78-c*i*.01%r,s-7.4*i,i*.9,o),this._tile(t,this.tiles.far,.12,c,s-12*i),this._tile(t,this.tiles.mid,.38,c,s-12*i);t.fillStyle=o.ground,t.fillRect(0,s-1.2*i,r,a-s+1.2*i),this._tile(t,this.tiles.lane,1,c,s-12*i);for(let g of e.L.porches){let m=h(g.x);m<-5*i||m>r+5*i||Gc(t,g,m,s,i,o,this.clock,g.x-c<8&&g.x-c>0)}for(let g of e.L.floats||[]){if(g.got)continue;let m=h(g.x);m<-3*i||m>r+3*i||this._floatDoor(t,m,s-g.y*i+Math.sin(this.clock*2+g.x)*i*.12,i)}t.fillStyle=o.walk,t.fillRect(0,s-.25*i,r,1.2*i),t.fillStyle="rgba(0,0,0,.15)";let d=2.6*i;for(let g=-(c*i%d);g<r;g+=d)t.fillRect(g,s-.25*i,i*.06,1.2*i);t.fillStyle="#6a6a7a",t.fillRect(0,s+.95*i,r,.3*i);let p=t.createLinearGradient(0,s+1.25*i,0,a);p.addColorStop(0,"#2c2640"),p.addColorStop(1,"#1c1830"),t.fillStyle=p,t.fillRect(0,s+1.25*i,r,a),t.fillStyle="rgba(255,230,160,.55)";let x=4*i;for(let g=-(c*i%(x*2));g<r;g+=x*2)t.fillRect(g,s+2.6*i,x,i*.18);for(let g of e.L.candies){if(g.got)continue;let m=h(g.x);if(m<-i||m>r+i)continue;let f=s-g.y*i+Math.sin(this.clock*4+g.x)*i*.05;this._candy(t,m,f,i,g.x)}for(let g of e.L.hedges){if(g.broken)continue;let m=h(g.x);m>-3*i&&m<r+3*i&&Kc(t,g,m,s,i,e.kids.length,this.clock)}for(let g of e.L.hazards){let m=h(g.x);m<-4*i||m>r+4*i||(g.type==="pit"?Wc(t,m,s,i,g.w,this.clock,o):g.type==="sprinkler"&&Xc(t,m,s,i,Sr(g,e.t),this.clock))}for(let g of e.strays)yr(t,this._costumeFor({c:g.c}),g.c,Math.floor(this.clock*6)%2,h(g.x),s,2*i,!0,Math.sin(this.clock*8)*.1);this._crowd(t,e,h,i,s);for(let g of e.L.hazards){let m=h(g.x);m<-4*i||m>r+4*i||(g.type==="dog"?Yc(t,m,s,i,this.clock,g.on):g.type==="jack"&&Cr(t,m,s,i,this.clock,g.w))}e.boss&&this._boss(t,e,h,i,s),t.textAlign="center",t.font=`900 ${i*.9}px Tajawal, system-ui`,t.lineJoin="round";for(let g of this.fx){t.globalAlpha=Math.min(1,1.1-g.t),t.fillStyle=g.col,t.strokeStyle="rgba(30,10,50,.9)",t.lineWidth=i*.18;let m=h(g.x),f=s-(g.y+g.t*1.2)*i,M=g.big?g.text:g.text+"";g.big&&(t.font=`900 ${i*1.3}px Tajawal, system-ui`),t.strokeText(M,m,f),t.fillText(M,m,f),t.font=`900 ${i*.9}px Tajawal, system-ui`}t.globalAlpha=1;for(let g of this.parts)t.globalAlpha=Math.max(0,1-g.t/g.life),t.fillStyle=g.col,t.fillRect(h(g.x),s-g.y*i,g.s*i,g.s*i);if(t.globalAlpha=1,this.fog){let g=512*(i/30);for(let m=0;m<2;m++){let f=(this.clock*14*(m+1)+c*i*.5)%g;t.globalAlpha=.7-m*.25;for(let M=-f;M<r;M+=g)t.drawImage(this.fog,M,s-(2.2+m*1.3)*i,g,g/4)}t.globalAlpha=1}for(let g of this.leaves){let m=((g.x*r-this.clock*g.v*r*.4-c*i*.9*g.s)%r+r)%r,f=(g.y+this.clock*g.v)%1*a;Qc(t,m,f,i*.22*g.s*1.6,g.r+this.clock*g.s,o.leaf[(g.r|0)%3])}if(!this.vig||this.vigKey!==`${r}x${a}`){let g=document.createElement("canvas");g.width=Math.ceil(r/2),g.height=Math.ceil(a/2);let m=g.getContext("2d"),f=m.createRadialGradient(g.width/2,g.height/2,Math.min(g.width,g.height)*.4,g.width/2,g.height/2,Math.max(g.width,g.height)*.75);f.addColorStop(0,"rgba(10,0,30,0)"),f.addColorStop(1,"rgba(10,0,30,.5)"),m.fillStyle=f,m.fillRect(0,0,g.width,g.height),this.vig=g,this.vigKey=`${r}x${a}`}t.drawImage(this.vig,0,0,r,a)}_floatDoor(t,e,i,s){t.save(),t.translate(e,i),t.lineJoin="round",t.strokeStyle="#2a1a3a",t.lineWidth=s*.07;for(let[r,a]of[[-.55,"#ff7ab0"],[0,"#ffd24a"],[.55,"#7ad0ff"]])t.beginPath(),t.moveTo(r*s,-.2*s),t.lineTo(r*.5*s,-1.1*s),t.stroke(),t.fillStyle=a,t.beginPath(),t.ellipse(r*s,-1.45*s,.3*s,.38*s,0,0,6.3),t.fill(),t.stroke();t.fillStyle="#e04a7a",t.beginPath(),t.roundRect(-.5*s,-.5*s,1*s,1.5*s,.12*s),t.fill(),t.stroke(),t.fillStyle="#ffe9a0",t.beginPath(),t.roundRect(-.32*s,-.34*s,.64*s,.5*s,.1*s),t.fill(),t.fillStyle="#ffd24a",t.beginPath(),t.arc(.28*s,.5*s,.09*s,0,6.3),t.fill(),t.stroke(),t.restore()}_candy(t,e,i,s,r){let a=["#ff4a8a","#4ad0ff","#ffd24a","#7aff8a"][Math.abs(Math.floor(r*3))%4];t.save(),t.translate(e,i),t.rotate(Math.sin(this.clock*3+r)*.4),t.fillStyle=a,t.strokeStyle="#2a1a3a",t.lineWidth=s*.06,t.beginPath(),t.moveTo(-.33*s,0),t.lineTo(-.52*s,-.2*s),t.lineTo(-.52*s,.2*s),t.closePath(),t.fill(),t.stroke(),t.beginPath(),t.moveTo(.33*s,0),t.lineTo(.52*s,-.2*s),t.lineTo(.52*s,.2*s),t.closePath(),t.fill(),t.stroke(),t.beginPath(),t.arc(0,0,.3*s,0,6.3),t.fill(),t.stroke(),t.strokeStyle="rgba(255,255,255,.7)",t.beginPath(),t.arc(0,0,.18*s,3.6,5),t.stroke(),t.restore()}_crowd(t,e,i,s,r){let a=e.kids.length,o=e.hero,l=[];for(let u=0;u<a;u++)l.push(u);l.sort((u,d)=>zi(d,a).lane-zi(u,a).lane||d-u);let c=this.save.equipped;for(let u of l){let d=e.kids[u],p=zi(u,a),x=o.x-p.dx,g=e.kidY(u,a),m=e.t-d.born;if(m<.7){let S=m/.7;x=d.from+(x-d.from)*S,g=Math.sin(S*Math.PI)*1.4}let f=1-p.lane*.06,M=g>.05?2:Math.floor(this.clock*11+u)%2;yr(t,this._costumeFor(d),d.c,M,i(x),r-g*s-p.lane*.2*s,2.3*s*f,!1,g>.05?-.08:0)}if(!(o.invuln>0&&Math.floor(this.clock*14)%2===0)){let u=o.y,d=u>.05?2:Math.floor(this.clock*12)%2,p=u>.05?1+Math.min(.1,Math.abs(o.vy)*.01):1;t.save(),t.translate(i(o.x),r-u*s),t.scale(1/p,p),t.translate(-i(o.x),-(r-u*s)),$c(t,i(o.x),r-u*s,s,c,0,d,u>.05?-.05:0,!0,this.clock),t.restore()}{let u=i(o.x-.8),d=r-2.35*s,p=mt.num(a);t.save(),t.font=`900 ${s*.85}px Tajawal, system-ui`,t.textAlign="left";let x=t.measureText(p).width+s*1.5;t.fillStyle="rgba(40,16,70,.92)",t.strokeStyle="#ffb040",t.lineWidth=s*.1,t.beginPath(),t.roundRect(u-x/2,d-s*.55,x,s*1.1,s*.55),t.fill(),t.stroke(),t.fillStyle="#fff",t.textBaseline="middle",t.fillText("",u-x/2+s*.3,d),t.fillText(p,u-x/2+s*1.2,d+s*.02),t.restore()}t.fillStyle="rgba(0,0,0,.25)",t.beginPath(),t.ellipse(i(o.x),r+.05*s,.7*s*(1-Math.min(.5,o.y*.15)),.14*s,0,0,6.3),t.fill()}_boss(t,e,i,s,r){let a=e.boss,o=a.attack,l=e.hero;if(Zc(t,a,i(a.x),r,s,this.clock,o,i(l.x)),!!o){if(o.type==="roll"&&o.t>=o.tele&&Cr(t,i(o.px)-.5*s,r,s,this.clock,1.1),o.type==="stomp"){let c=Math.min(1,o.t/o.tele),h=o.t>=o.tele;t.fillStyle=h?"rgba(255,60,60,.5)":`rgba(255,90,90,${.15+.35*c})`,t.beginPath(),t.ellipse(i(l.x),r+.1*s,(1+(h?.4:.9*(1-c)))*s,.3*s,0,0,6.3),t.fill(),h||(t.fillStyle="#ffd24a",t.font=`900 ${1.4*s}px system-ui`,t.textAlign="center",t.fillText("!",i(l.x),r-4.4*s+Math.sin(this.clock*20)*.1*s))}o.type==="swat"&&o.t<o.tele&&(t.fillStyle="#ffd24a",t.font=`900 ${1.4*s}px system-ui`,t.textAlign="center",t.fillText("!",i(l.x),r-4.4*s+Math.sin(this.clock*20)*.1*s)),o.type==="roll"&&o.t<o.tele&&(t.fillStyle="#ffd24a",t.font=`900 ${1.4*s}px system-ui`,t.textAlign="center",t.fillText("!",i(l.x)+3*s,r-1.6*s+Math.sin(this.clock*20)*.1*s))}}dispose(){cancelAnimationFrame(this.raf),this.sound.dispose(),this.ro&&this.ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKey),this.root.remove()}},Lg=`
.tt-root{background:#1b1030;touch-action:none}
.tt-btn{border-radius:calc(var(--u)*2.4) calc(var(--u)*3.4) calc(var(--u)*2.2) calc(var(--u)*3.6)!important;background:linear-gradient(180deg,#ffb04a,#ec7a1c)!important;box-shadow:calc(var(--u)*.5) calc(var(--u)*.8) 0 #7a3a0a!important;border:calc(var(--u)*.3) dashed rgba(255,255,255,.75)!important;transform:rotate(-.6deg)}
.tt-btn:nth-child(even){transform:rotate(.7deg)}.tt-btn:active{transform:translateY(calc(var(--u)*.5)) rotate(0)}
.tt-btn.dark{background:linear-gradient(180deg,#8a5ac8,#5a3098)!important;box-shadow:calc(var(--u)*.5) calc(var(--u)*.8) 0 #2a1058!important}
.tt-btn.alt{background:linear-gradient(180deg,#e8605a,#b02a3a)!important;box-shadow:calc(var(--u)*.5) calc(var(--u)*.8) 0 #5a0a1a!important}
.tt-card{border-radius:calc(var(--u)*3) calc(var(--u)*5) calc(var(--u)*3.4) calc(var(--u)*4.6);background:linear-gradient(180deg,#4a2878,#241048);box-shadow:calc(var(--u)*1) calc(var(--u)*1.4) 0 rgba(0,0,0,.4),inset 0 0 0 calc(var(--u)*.35) rgba(255,255,255,.14)}
.tt-dim{background:rgba(15,5,35,.6)}
.tt-hud{position:absolute;top:max(calc(var(--u)*1.6),env(safe-area-inset-top));left:calc(var(--u)*3);right:calc(var(--u)*3);display:flex;flex-direction:column;gap:calc(var(--u)*2.6);direction:ltr;pointer-events:none}
.tt-row{display:flex;gap:calc(var(--u)*2);align-items:center}
.tt-paper{background:#f3ecdc;color:#2a1a3a;font-weight:900;box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.2) rgba(0,0,0,.4);clip-path:polygon(0 8%,4% 0,10% 6%,17% 0,26% 5%,35% 0,45% 6%,55% 0,65% 5%,76% 0,86% 6%,94% 0,100% 7%,98% 40%,100% 62%,97% 100%,90% 94%,80% 100%,70% 95%,60% 100%,50% 94%,40% 100%,30% 95%,20% 100%,10% 94%,3% 100%,0 70%,2% 40%);display:flex;align-items:center}
.tt-kids,.tt-cand{padding:calc(var(--u)*1.2) calc(var(--u)*3) calc(var(--u)*1.2) calc(var(--u)*1.6);gap:calc(var(--u)*1.6);font-size:calc(var(--u)*6.4);min-width:calc(var(--u)*22)}
.tt-kids{min-width:calc(var(--u)*30)}.tt-cand{min-width:calc(var(--u)*22);opacity:.96}
.tt-num{line-height:1}
.tt-ico{width:calc(var(--u)*8.6);height:calc(var(--u)*8.6);border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:calc(var(--u)*4.4);flex:none}
.tt-ico.o{background:#ee7a1c;color:#2a1a3a}.tt-ico.p{background:#9a4ab8}.tt-ico.d{background:#2a1a30;color:#ee9a3a}
.tt-ico::after{content:"";width:46%;height:46%;border-radius:50% 50% 38% 38%;background:#fff3d8;box-shadow:inset -3px -3px 0 rgba(0,0,0,.18)}.tt-ico.d::after{border-radius:2px 2px 0 0;clip-path:polygon(50% 0,100% 45%,100% 100%,0 100%,0 45%);background:#ee9a3a}.tt-mark:empty::after{content:"";display:block;width:70%;height:70%;border-radius:50%;background:#fff3d8;margin:15%}
.tt-pause{margin-left:auto;pointer-events:auto;width:calc(var(--u)*13);height:calc(var(--u)*13);border-radius:50%;background:#22182a;color:#fff;border:calc(var(--u)*.9) solid #ee7a1c;font-size:calc(var(--u)*5);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit}
.tt-prog{padding:calc(var(--u)*2.2) calc(var(--u)*2.4);gap:calc(var(--u)*2)}
.tt-track{flex:1;height:calc(var(--u)*3);background:#2a1f33;border-radius:99px;position:relative}
.tt-track b{display:block;height:100%;border-radius:99px;background:#ee7a1c!important}
.tt-mark{position:absolute;top:50%;width:calc(var(--u)*8);height:calc(var(--u)*8);margin:calc(var(--u)*-4) 0 0 calc(var(--u)*-4);border-radius:50%;background:#7a3a98;border:calc(var(--u)*.5) solid #f3ecdc;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:calc(var(--u)*4.4)}
.tt-hint{top:calc(var(--u)*34)!important;background:#f3ecdc!important;color:#2a1a3a!important;border:0!important;border-radius:calc(var(--u)*1)!important;white-space:normal!important;text-align:center;font-size:calc(var(--u)*5.6)!important;line-height:1.25;width:78%;padding:calc(var(--u)*3) calc(var(--u)*4)!important;clip-path:polygon(0 4%,6% 0,15% 3%,30% 0,45% 3%,60% 0,75% 3%,90% 0,100% 4%,98% 50%,100% 96%,88% 100%,70% 97%,50% 100%,30% 97%,12% 100%,0 96%,2% 50%);box-shadow:none}
.tt-card .tt-btn{font-size:calc(var(--u)*4.4);min-height:calc(var(--u)*10.4)}
.tt-shop{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.4);width:100%}
.tt-item{font-family:inherit;border:calc(var(--u)*.3) dashed rgba(255,255,255,.6);border-radius:calc(var(--u)*2.4);background:rgba(255,255,255,.1);color:#fff;font-weight:900;padding:calc(var(--u)*.8);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.2);font-size:calc(var(--u)*2.6)}
.tt-item canvas{position:static!important;inset:auto!important;width:auto!important;height:calc(var(--u)*14)!important}.tt-item small{font-size:calc(var(--u)*2.6)}
.tt-item.can{background:rgba(106,224,138,.28)}.tt-item.worn{background:rgba(255,210,74,.3);border-style:solid}
.tt-item:focus-visible{outline:calc(var(--u)*.7) solid #ffd24a}
@media (orientation:portrait){.tt-shop{grid-template-columns:repeat(2,1fr)}.tt-lvs{grid-template-columns:repeat(3,1fr)!important}}
`,jo={start(n,t,e){let i=new Zo(n,t||{},e);return jo.last=i,{dispose:()=>i.dispose(),pause:()=>i.pause()}}};window.TrickOrTreat=jo;var i0=jo;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
